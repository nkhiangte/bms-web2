import React, { useState, useEffect, useRef } from 'react';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';
import { db } from '@/firebaseConfig';
import { uploadToImgBB, resizeImage, shouldHideTitle } from '@/utils';
import { SpinnerIcon, TrashIcon, CheckIcon, XIcon, PlusIcon } from '@/components/Icons';

interface NccPageProps { user: User | null; }
interface GalleryImage { id: string; title: string; caption: string; imageSrc: string; }
interface UploadItem { file: File; preview: string; title: string; caption: string; status: 'pending' | 'uploading' | 'done' | 'error'; }

const GALLERY_ID = 'ncc_gallery';

const NccPage: React.FC<NccPageProps> = ({ user }) => {
    const isAdmin = user?.role === 'admin' || user?.role === 'user';
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [isLoadingImages, setIsLoadingImages] = useState(true);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [isAdding, setIsAdding] = useState(false);
    const [uploadItems, setUploadItems] = useState<UploadItem[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState('');
    const [editCaption, setEditCaption] = useState('');
    const [isSavingEdit, setIsSavingEdit] = useState(false);

    useEffect(() => {
        const unsub = db.collection('website_content').doc(GALLERY_ID).onSnapshot(
            doc => { setImages(doc.exists ? (doc.data()?.items || []) : []); setIsLoadingImages(false); },
            () => setIsLoadingImages(false)
        );
        return () => unsub();
    }, []);

    useEffect(() => {
        if (lightboxIndex === null) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowRight') setLightboxIndex(i => i !== null ? Math.min(i + 1, images.length - 1) : null);
            if (e.key === 'ArrowLeft') setLightboxIndex(i => i !== null ? Math.max(i - 1, 0) : null);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [lightboxIndex, images.length]);

    const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []) as File[];
        setUploadItems(prev => [...prev, ...files.map(file => ({ file: file as File, preview: URL.createObjectURL(file), title: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), caption: '', status: 'pending' as const }))]);
    };

    const handleUploadAll = async () => {
        if (!uploadItems.some(i => i.status === 'pending')) return;
        setIsUploading(true);
        const newImages = [...images];
        for (let i = 0; i < uploadItems.length; i++) {
            if (uploadItems[i].status !== 'pending') continue;
            setUploadProgress(`Uploading ${i + 1} of ${uploadItems.length}...`);
            setUploadItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'uploading' } : it));
            try {
                const resized = await resizeImage(uploadItems[i].file, 1200, 1200, 0.9);
                const url = await uploadToImgBB(resized);
                newImages.push({ id: `${Date.now()}_${i}`, title: uploadItems[i].title || 'Untitled', caption: uploadItems[i].caption || '', imageSrc: url });
                setUploadItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'done' } : it));
            } catch { setUploadItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'error' } : it)); }
        }
        await db.collection('website_content').doc(GALLERY_ID).set({ items: newImages }, { merge: true });
        setUploadProgress(''); setIsUploading(false);
        setTimeout(() => { setUploadItems(prev => prev.filter(i => i.status === 'error')); setIsAdding(false); }, 800);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Remove this image?')) return;
        await db.collection('website_content').doc(GALLERY_ID).set({ items: images.filter(i => i.id !== id) }, { merge: true });
    };

    const handleStartEdit = (img: GalleryImage) => { setEditingId(img.id); setEditTitle(img.title); setEditCaption(img.caption); };
    const handleSaveEdit = async () => {
        if (!editingId) return;
        setIsSavingEdit(true);
        try {
            await db.collection('website_content').doc(GALLERY_ID).set({ items: images.map(img => img.id === editingId ? { ...img, title: editTitle, caption: editCaption } : img) }, { merge: true });
            setEditingId(null);
        } catch { alert('Failed to save.'); } finally { setIsSavingEdit(false); }
    };

    const pendingCount = uploadItems.filter(i => i.status === 'pending').length;

    return (
        <>
            {/* Lightbox */}
            {lightboxIndex !== null && images[lightboxIndex] && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={images[lightboxIndex].title || 'NCC gallery viewer'}
                    className="fixed inset-0 bg-[#2A3445]/95 z-50 flex items-center justify-center p-4"
                    onClick={() => setLightboxIndex(null)}
                >
                    <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
                        <button
                            type="button"
                            onClick={() => setLightboxIndex(null)}
                            aria-label="Close image viewer"
                            className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                        >
                            &times;
                        </button>
                        <img
                            src={images[lightboxIndex].imageSrc}
                            alt={images[lightboxIndex].title}
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                            className="max-h-[80vh] max-w-full object-contain rounded-xl shadow-2xl border border-[#C5A46D]/45"
                        />
                        {((images[lightboxIndex].title && !shouldHideTitle(images[lightboxIndex].title)) || images[lightboxIndex].caption) && (
                            <div className="mt-4 text-center">
                                {images[lightboxIndex].title && !shouldHideTitle(images[lightboxIndex].title) && <p className="font-serif-editorial text-white font-bold text-lg">{images[lightboxIndex].title}</p>}
                                {images[lightboxIndex].caption && <p className="text-[#F8F6F0]/80 text-sm mt-1">{images[lightboxIndex].caption}</p>}
                            </div>
                        )}
                        {lightboxIndex > 0 && (
                            <button
                                type="button"
                                aria-label="Previous image"
                                onClick={() => setLightboxIndex(i => i! - 1)}
                                className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                            >
                                &lsaquo;
                            </button>
                        )}
                        {lightboxIndex < images.length - 1 && (
                            <button
                                type="button"
                                aria-label="Next image"
                                onClick={() => setLightboxIndex(i => i! + 1)}
                                className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                            >
                                &rsaquo;
                            </button>
                        )}
                        <p className="text-[#D3B683] text-sm mt-3 font-tabular">{lightboxIndex + 1} / {images.length}</p>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {editingId && (() => {
                const img = images.find(i => i.id === editingId);
                if (!img) return null;
                return (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Edit image details"
                        className="fixed inset-0 bg-[#2A3445]/90 z-50 flex items-center justify-center p-4"
                        onClick={() => setEditingId(null)}
                    >
                        <div className="bg-white border border-[#2A3445]/15 border-t-4 border-t-[#C5A46D] rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden" onClick={e => e.stopPropagation()}>
                            <div className="bg-[#2A3445] flex items-center justify-center" style={{ maxHeight: '40vh' }}>
                                <img src={img.imageSrc} alt={img.title} className="max-h-64 max-w-full object-contain" />
                            </div>
                            <div className="p-6 space-y-4">
                                <h3 className="font-serif-editorial text-xl font-bold text-[#2A3445]">Edit Image Details</h3>
                                <div>
                                    <label className="block text-sm font-semibold text-[#2A3445] mb-1">Title</label>
                                    <input
                                        type="text"
                                        value={editTitle}
                                        onChange={e => setEditTitle(e.target.value)}
                                        className="w-full bg-[#F8F6F0] border border-[#2A3445]/20 rounded-lg px-3 py-2 text-sm text-[#252A32] focus:outline-none focus:border-[#C5A46D]"
                                        autoFocus
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#2A3445] mb-1">Caption</label>
                                    <textarea
                                        value={editCaption}
                                        onChange={e => setEditCaption(e.target.value)}
                                        className="w-full bg-[#F8F6F0] border border-[#2A3445]/20 rounded-lg px-3 py-2 text-sm text-[#252A32] focus:outline-none focus:border-[#C5A46D] resize-none"
                                        rows={3}
                                    />
                                </div>
                                <div className="flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setEditingId(null)}
                                        className="px-4 py-2 text-sm font-semibold border border-[#2A3445]/25 text-[#2A3445] rounded-lg hover:bg-[#F8F6F0]"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSaveEdit}
                                        disabled={isSavingEdit}
                                        className="flex items-center gap-2 bg-[#C5A46D] text-[#2A3445] px-5 py-2 rounded-lg text-sm font-bold hover:bg-[#D3B683] disabled:opacity-50"
                                    >
                                        {isSavingEdit ? <SpinnerIcon className="w-4 h-4" /> : <CheckIcon className="w-4 h-4" />} Save
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })()}

            <PublicPageShell
                eyebrow="Discipline & Leadership"
                title={<EditableContent id="ncc_title" defaultContent="National Cadet Corps (NCC)" type="text" user={user} />}
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Student Life', to: '/student-life' },
                    { label: 'NCC' },
                ]}
                heroTone="navy"
                heroBackdrop={
                    <EditableContent
                        id="ncc_hero_bg"
                        defaultContent="/assets/school/campus.jpg"
                        type="image"
                        user={user}
                        className="w-full h-full object-cover"
                        imgAlt="National Cadet Corps"
                    />
                }
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-12">
                    <article className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] rounded-2xl p-7 sm:p-10 md:p-12 shadow-sm max-w-4xl">
                        <div className="space-y-5 text-base sm:text-[17px] text-[#252A32]/85 leading-relaxed">
                            <EditableContent
                                id="ncc_content_p1"
                                defaultContent="The National Cadet Corps (NCC) in our school serves as a platform for students who wish to cultivate discipline, leadership, and a spirit of service to the nation. Introduced in 2021, the NCC has become a preliminary training ground for young minds who aspire to contribute to society and the country with dedication and responsibility."
                                type="textarea"
                                user={user}
                            />
                            <EditableContent
                                id="ncc_content_p2"
                                defaultContent="Since its establishment, the unit has successfully organized and participated in two training camps – in 2023 and 2025. These camps provided cadets with rigorous physical training, drills, and lessons in teamwork, all of which are essential qualities for shaping future leaders."
                                type="textarea"
                                user={user}
                            />
                            <EditableContent
                                id="ncc_content_p3"
                                defaultContent="Our cadets have consistently excelled and brought recognition to the school. In the 2023 training camp, Pausawmdawngzela was awarded the title of Best Junior Cadet. In 2025, Thanglianzauva received the same honor."
                                type="textarea"
                                user={user}
                            />
                            <EditableContent
                                id="ncc_content_p4"
                                defaultContent="The school remains committed to supporting and strengthening the NCC program, seeing it not just as an extracurricular activity, but as a foundation for nurturing responsible citizens and inspiring future leaders."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </article>

                    {/* Gallery Section */}
                    <section className="pt-8 border-t border-[#C5A46D]/40">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                                <EditableContent id="ncc_gallery_title" defaultContent="NCC in Pictures" type="text" user={user} />
                            </h2>
                            {isAdmin && (
                                <button
                                    type="button"
                                    onClick={() => { setIsAdding(!isAdding); setUploadItems([]); }}
                                    className="flex items-center gap-2 bg-[#2A3445] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#2A3445] transition-colors shadow-sm"
                                >
                                    <PlusIcon className="w-4 h-4 text-[#C5A46D]" /> Add Images
                                </button>
                            )}
                        </div>

                        {/* Upload Panel */}
                        {isAdmin && isAdding && (
                            <div className="bg-white border border-[#C5A46D]/60 rounded-xl p-5 mb-6 shadow-sm">
                                <h3 className="font-serif-editorial font-bold text-[#2A3445] mb-3 text-lg">Upload Images</h3>
                                <div
                                    className="border-2 border-dashed border-[#2A3445]/25 rounded-lg p-5 text-center cursor-pointer hover:bg-[#F8F6F0] transition-colors mb-4"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <p className="text-[#2A3445] font-semibold text-sm">Click to select images</p>
                                    <p className="text-[#252A32]/65 text-xs mt-1">Hold Ctrl/Shift to select multiple</p>
                                    <input type="file" ref={fileInputRef} accept="image/*" multiple onChange={handleFilesChange} className="hidden" />
                                </div>
                                {uploadItems.length > 0 && (
                                    <div className="space-y-2 mb-4 max-h-56 overflow-y-auto">
                                        {uploadItems.map((item, i) => (
                                            <div key={i} className={`flex items-center gap-3 p-2 rounded-lg border text-sm ${item.status === 'done' ? 'bg-[#F8F6F0] border-[#C5A46D]' : item.status === 'error' ? 'bg-white border-[#8C6D3B]' : item.status === 'uploading' ? 'bg-[#F8F6F0] border-[#2A3445]' : 'bg-white border-[#2A3445]/15'}`}>
                                                <img src={item.preview} alt="" className="w-10 h-10 object-cover rounded flex-shrink-0" />
                                                <div className="flex-1 flex flex-col gap-1 min-w-0">
                                                    <input type="text" value={item.title} onChange={e => setUploadItems(prev => prev.map((it, idx) => idx === i ? { ...it, title: e.target.value } : it))} className="w-full bg-[#F8F6F0] border border-[#2A3445]/20 rounded px-2 py-1 text-xs text-[#2A3445] focus:outline-none" disabled={item.status !== 'pending'} placeholder="Title" />
                                                    <input type="text" value={item.caption} onChange={e => setUploadItems(prev => prev.map((it, idx) => idx === i ? { ...it, caption: e.target.value } : it))} className="w-full bg-[#F8F6F0] border border-[#2A3445]/20 rounded px-2 py-1 text-xs text-[#2A3445] focus:outline-none" disabled={item.status !== 'pending'} placeholder="Caption (optional)" />
                                                </div>
                                                <div className="w-16 text-center flex-shrink-0 text-xs font-semibold">
                                                    {item.status === 'pending' && <span className="text-[#2A3445]">Ready</span>}
                                                    {item.status === 'uploading' && <SpinnerIcon className="w-4 h-4 text-[#2A3445] mx-auto" />}
                                                    {item.status === 'done' && <span className="text-[#8C6D3B]">Done</span>}
                                                    {item.status === 'error' && <span className="text-[#2A3445]">Failed</span>}
                                                </div>
                                                {item.status === 'pending' && (
                                                    <button type="button" aria-label="Remove pending upload" onClick={() => setUploadItems(prev => prev.filter((_, idx) => idx !== i))} className="text-[#252A32]/70 hover:text-[#8C6D3B] flex-shrink-0">
                                                        <XIcon className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-[#252A32]/70 font-tabular">{pendingCount} image(s) ready</span>
                                    <div className="flex gap-2">
                                        <button type="button" onClick={() => { setIsAdding(false); setUploadItems([]); }} className="px-3 py-1.5 text-sm font-semibold border border-[#2A3445]/25 text-[#2A3445] rounded-lg hover:bg-[#F8F6F0]" disabled={isUploading}>Cancel</button>
                                        <button type="button" onClick={handleUploadAll} className="flex items-center gap-2 bg-[#C5A46D] text-[#2A3445] px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-[#D3B683] disabled:opacity-50" disabled={isUploading || pendingCount === 0}>
                                            {isUploading ? <SpinnerIcon className="w-4 h-4" /> : <CheckIcon className="w-4 h-4" />}
                                            {isUploading ? uploadProgress : `Upload ${pendingCount} image(s)`}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Image Grid */}
                        {isLoadingImages ? (
                            <div className="flex justify-center py-12"><SpinnerIcon className="w-8 h-8 text-[#C5A46D]" /></div>
                        ) : images.length === 0 ? (
                            <div className="text-center py-14 border border-dashed border-[#C5A46D]/60 bg-white rounded-xl text-[#252A32]/75">
                                <p className="font-semibold text-[#2A3445]">No photos yet.</p>
                                {isAdmin && <p className="text-sm mt-1">Click &quot;Add Images&quot; above to upload.</p>}
                            </div>
                        ) : (
                            <>
                                <p className="text-xs text-[#8C6D3B] font-semibold uppercase tracking-wider mb-4 font-tabular">{images.length} photo{images.length !== 1 ? 's' : ''}</p>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {images.map((img, idx) => (
                                        <div
                                            key={img.id}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setLightboxIndex(idx); } }}
                                            className="relative aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer group border border-[#2A3445]/12 bg-white transition-all"
                                            onClick={() => setLightboxIndex(idx)}
                                        >
                                            <img
                                                src={img.imageSrc}
                                                alt={img.title}
                                                loading="lazy"
                                                decoding="async"
                                                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            {((img.title && !shouldHideTitle(img.title)) || img.caption) && (
                                                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#2A3445]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                                    {img.title && !shouldHideTitle(img.title) && <p className="text-white text-sm font-semibold truncate">{img.title}</p>}
                                                    {img.caption && <p className="text-[#F8F6F0]/80 text-xs truncate">{img.caption}</p>}
                                                </div>
                                            )}
                                            {isAdmin && (
                                                <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                                                    <button
                                                        type="button"
                                                        aria-label="Edit image details"
                                                        onClick={() => handleStartEdit(img)}
                                                        className="bg-[#2A3445] border border-[#C5A46D] text-[#D3B683] p-1.5 rounded-full hover:bg-[#2A3445] shadow"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        aria-label="Delete image"
                                                        onClick={() => handleDelete(img.id)}
                                                        className="bg-[#8C6D3B] text-white p-1.5 rounded-full hover:bg-[#2A3445] shadow"
                                                    >
                                                        <TrashIcon className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </section>
                </div>
            </PublicPageShell>
        </>
    );
};

export default NccPage;
