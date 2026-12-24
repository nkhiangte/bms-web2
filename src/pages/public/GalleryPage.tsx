import React, { useState, useMemo, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronRight, Folder, Play } from 'lucide-react';
import { FolderIcon, SpinnerIcon } from '@/components/Icons';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';
import { shouldHideTitle } from '@/utils';
import { db } from '@/firebaseConfig';

const { useNavigate, useParams } = ReactRouterDOM as any;

interface GalleryItem { id: string; title: string; caption: string; imageSrc?: string; type?: 'image' | 'video'; videoUrl?: string; }
interface GalleryFolder { name: string; thumbnail?: string; subfolders?: GalleryFolder[]; }

const FOLDERS_DOC_ID = 'gallery_folders';
const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pathToId = (path: string[]) => `gallery_${path.map(p => p.toLowerCase().replace(/[^a-z0-9]/g, '_')).join('_')}`;
const getYouTubeId = (url: string): string | null => {
    const patterns = [/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/, /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/];
    for (const pattern of patterns) { const match = url.match(pattern); if (match) return match[1]; }
    return null;
};

const DEFAULT_FOLDERS: GalleryFolder[] = [
    { name: 'By Event/Occasion', subfolders: [{ name: 'Annual Day' }, { name: 'Sports Day' }, { name: 'Science Fair', subfolders: [{ name: 'Science Exhibition' }, { name: 'Science Congress' }, { name: 'Inspire Award Manak' }] }, { name: 'Independence Day' }, { name: 'Teachers Day' }, { name: 'Cultural Programs' }, { name: 'Competitions' }, { name: 'Field Trips', subfolders: [{ name: 'Eco-Club' }] }] },
    { name: 'By Year', subfolders: [{ name: '2025 Events' }, { name: '2024 Events' }, { name: '2023 Events' }] },
    { name: 'By Category', subfolders: [{ name: 'Students', subfolders: [{ name: 'Nursery' }, { name: 'Kindergarten' }, { name: 'Class I' }, { name: 'Class II' }, { name: 'Class III' }, { name: 'Class IV' }, { name: 'Class V' }, { name: 'Class VI' }, { name: 'Class VII' }, { name: 'Class VIII' }, { name: 'Class IX' }, { name: 'Class X' }] }, { name: 'Campus & Infrastructure' }, { name: 'Classrooms' }, { name: 'Achievements' }, { name: 'Activities' }, { name: 'Alumni' }] }
];

const VideoModal: React.FC<{ videoId: string; title: string; onClose: () => void }> = ({ videoId, title, onClose }) => {
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Video player'}
            className="fixed inset-0 bg-[#2A3445]/95 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="relative w-full max-w-4xl" onClick={e => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close video"
                    className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                >
                    &times;
                </button>
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                        className="absolute inset-0 w-full h-full rounded-xl border border-[#C5A46D]/45 bg-black"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                        title={title || 'Gallery video'}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
                {title && <p className="font-serif-editorial text-white font-bold text-lg text-center mt-4">{title}</p>}
            </div>
        </div>
    );
};

const ImageLightbox: React.FC<{ images: GalleryItem[]; index: number; onClose: () => void; onNav: (i: number) => void }> = ({ images, index, onClose, onNav }) => {
    const img = images[index];
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNav(Math.min(index + 1, images.length - 1));
            if (e.key === 'ArrowLeft') onNav(Math.max(index - 1, 0));
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [index, images.length, onClose, onNav]);
    if (!img) return null;
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={img.title || 'Photo archive viewer'}
            className="fixed inset-0 bg-[#2A3445]/95 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close image"
                    className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                >
                    &times;
                </button>
                <img
                    src={img.imageSrc}
                    alt={img.title}
                    decoding="async"
                    className="max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl border border-[#C5A46D]/40"
                    referrerPolicy="no-referrer"
                />
                {((img.title && !shouldHideTitle(img.title)) || img.caption) && (
                    <div className="mt-4 text-center max-w-2xl">
                        {img.title && !shouldHideTitle(img.title) && <p className="font-serif-editorial text-white font-bold text-lg">{img.title}</p>}
                        {img.caption && <p className="text-[#F8F6F0]/80 text-sm mt-1">{img.caption}</p>}
                    </div>
                )}
                {index > 0 && (
                    <button
                        type="button"
                        onClick={() => onNav(index - 1)}
                        aria-label="Previous image"
                        className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                    >
                        &lsaquo;
                    </button>
                )}
                {index < images.length - 1 && (
                    <button
                        type="button"
                        onClick={() => onNav(index + 1)}
                        aria-label="Next image"
                        className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white hover:text-[#D3B683] text-2xl flex items-center justify-center transition-colors"
                    >
                        &rsaquo;
                    </button>
                )}
                <p className="font-tabular text-[#D3B683] text-sm mt-3">{index + 1} / {images.length}</p>
            </div>
        </div>
    );
};

interface GalleryPageProps { user: User | null; }

const GalleryPage: React.FC<GalleryPageProps> = () => {
    const navigate = useNavigate();
    const params = useParams();
    const slugPath: string = (params['*'] || '').replace(/^\/+|\/+$/g, '');
    const [folderTree, setFolderTree] = useState<GalleryFolder[]>(DEFAULT_FOLDERS);
    const [folderTreeLoading, setFolderTreeLoading] = useState(true);
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [itemsLoading, setItemsLoading] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
    const [activeVideoTitle, setActiveVideoTitle] = useState('');
    const [folderThumbs, setFolderThumbs] = useState<Record<string, string>>({});

    useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [slugPath]);

    useEffect(() => {
        const unsub = db.collection('website_content').doc(FOLDERS_DOC_ID).onSnapshot(
            doc => { if (doc.exists && doc.data()?.folders) setFolderTree(doc.data()!.folders); setFolderTreeLoading(false); },
            () => setFolderTreeLoading(false)
        );
        return () => unsub();
    }, []);

    const currentPath: string[] = useMemo(() => {
        if (!slugPath || folderTreeLoading) return [];
        const slugs = slugPath.split('/').filter(Boolean);
        const result: string[] = [];
        let level = folderTree;
        for (const slug of slugs) {
            const found = level.find(f => toSlug(f.name) === slug);
            if (!found) break;
            result.push(found.name);
            level = found.subfolders || [];
        }
        return result;
    }, [slugPath, folderTree, folderTreeLoading]);

    const currentSubfolders = useMemo(() => {
        if (currentPath.length === 0) return folderTree;
        let level = folderTree;
        for (const name of currentPath) {
            const found = level.find(f => f.name === name);
            if (!found) return [];
            level = found.subfolders || [];
        }
        return level;
    }, [currentPath, folderTree]);

    const isLeafNode = currentPath.length > 0 && currentSubfolders.length === 0;
    const navigateTo = (folderName: string) => { const newSlug = [...currentPath, folderName].map(toSlug).join('/'); navigate(`/gallery/${newSlug}`); };
    const navigateToBreadcrumb = (index: number) => { if (index < 0) navigate('/gallery'); else navigate(`/gallery/${currentPath.slice(0, index + 1).map(toSlug).join('/')}`); };

    useEffect(() => {
        if (!isLeafNode) { setItems([]); return; }
        const id = pathToId(currentPath);
        setItemsLoading(true);
        const unsub = db.collection('website_content').doc(id).onSnapshot(
            doc => { setItems(doc.exists ? (doc.data()?.items || []) : []); setItemsLoading(false); },
            () => setItemsLoading(false)
        );
        return () => unsub();
    }, [isLeafNode, currentPath.join('/')]);

    useEffect(() => {
        const findThumbRecursive = async (path: string[], subfolders: GalleryFolder[]): Promise<string | null> => {
            const id = pathToId(path);
            try {
                const doc = await db.collection('website_content').doc(id).get();
                const folderItems: GalleryItem[] = doc.exists ? (doc.data()?.items || []) : [];
                const imageItem = folderItems.find(i => i.type !== 'video' && i.imageSrc);
                if (imageItem?.imageSrc) return imageItem.imageSrc;
            } catch {}
            for (const sub of subfolders) { const result = await findThumbRecursive([...path, sub.name], sub.subfolders || []); if (result) return result; }
            return null;
        };
        currentSubfolders.forEach(async folder => {
            const path = [...currentPath, folder.name];
            const thumb = await findThumbRecursive(path, folder.subfolders || []);
            if (thumb) setFolderThumbs(prev => ({ ...prev, [folder.name]: thumb }));
        });
    }, [currentSubfolders]);

    const imageItems = items.filter(i => i.type !== 'video');
    const handleItemClick = (item: GalleryItem) => {
        if (item.type === 'video' && item.videoUrl) {
            const ytId = getYouTubeId(item.videoUrl);
            if (ytId) { setActiveVideoId(ytId); setActiveVideoTitle(item.title); }
        } else {
            const imageIdx = imageItems.findIndex(i => i.id === item.id);
            if (imageIdx !== -1) setLightboxIndex(imageIdx);
        }
    };

    const currentHeading = currentPath.length > 0 ? currentPath[currentPath.length - 1] : 'School Gallery';

    return (
        <>
            {activeVideoId && <VideoModal videoId={activeVideoId} title={activeVideoTitle} onClose={() => setActiveVideoId(null)} />}
            {lightboxIndex !== null && <ImageLightbox images={imageItems} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNav={setLightboxIndex} />}
            <PublicPageShell
                eyebrow="Photographic Archive"
                title={currentHeading}
                subtitle="Browse photos and videos by event, year, or category"
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Gallery', to: currentPath.length > 0 ? '/gallery' : undefined },
                ]}
                heroTone="navy"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-10 sm:py-14">
                    {/* Interactive Archive Path Breadcrumbs */}
                    <nav
                        aria-label="Gallery folder path"
                        className="mb-8 px-4 py-3 bg-white rounded-xl border border-[#2A3445]/12 shadow-sm flex items-center flex-wrap gap-1.5 text-sm font-semibold text-[#252A32]/75"
                    >
                        <button
                            type="button"
                            onClick={() => navigateToBreadcrumb(-1)}
                            className={`hover:text-[#8C6D3B] transition-colors ${currentPath.length === 0 ? 'text-[#2A3445]' : ''}`}
                        >
                            All Albums
                        </button>
                        {currentPath.map((folder, index) => (
                            <React.Fragment key={folder}>
                                <ChevronRight className="w-4 h-4 text-[#C5A46D] flex-shrink-0" aria-hidden="true" />
                                <button
                                    type="button"
                                    onClick={() => navigateToBreadcrumb(index)}
                                    className={`hover:text-[#8C6D3B] transition-colors ${index === currentPath.length - 1 ? 'text-[#8C6D3B] font-bold' : ''}`}
                                >
                                    {folder}
                                </button>
                            </React.Fragment>
                        ))}
                    </nav>

                    {folderTreeLoading ? (
                        <div className="flex justify-center py-20"><SpinnerIcon className="w-10 h-10 text-[#C5A46D]" /></div>
                    ) : !isLeafNode ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
                            {currentSubfolders.map(folder => {
                                const thumb = folderThumbs[folder.name] || folder.thumbnail;
                                const hasSubfolders = folder.subfolders && folder.subfolders.length > 0;
                                return (
                                    <button
                                        key={folder.name}
                                        type="button"
                                        onClick={() => navigateTo(folder.name)}
                                        className="text-left bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-[#2A3445]/12 hover:border-[#C5A46D] transition-all group flex flex-col focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
                                    >
                                        <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#2A3445]">
                                            {thumb ? (
                                                <img
                                                    src={thumb}
                                                    alt={folder.name}
                                                    loading="lazy"
                                                    decoding="async"
                                                    referrerPolicy="no-referrer"
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#2A3445] to-[#2A3445] flex items-center justify-center">
                                                    <Folder className="w-12 h-12 text-[#C5A46D]/60" aria-hidden="true" />
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#2A3445]/45 via-transparent to-transparent pointer-events-none" />
                                        </div>
                                        <div className="p-4 sm:p-5 flex items-center justify-between gap-3 border-t-2 border-t-[#C5A46D]/70 w-full">
                                            <div className="min-w-0">
                                                <h2 className="font-serif-editorial font-bold text-lg text-[#2A3445] group-hover:text-[#8C6D3B] transition-colors truncate">
                                                    {folder.name}
                                                </h2>
                                                <p className="text-xs text-[#252A32]/60 mt-0.5 font-tabular">
                                                    {hasSubfolders
                                                        ? `${folder.subfolders!.length} subfolder${folder.subfolders!.length !== 1 ? 's' : ''}`
                                                        : 'Open album'}
                                                </p>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-[#C5A46D] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    ) : (
                        itemsLoading ? (
                            <div className="flex justify-center py-20"><SpinnerIcon className="w-10 h-10 text-[#C5A46D]" /></div>
                        ) : items.length === 0 ? (
                            <div className="text-center py-24 border border-dashed border-[#C5A46D]/60 rounded-xl bg-white">
                                <FolderIcon className="w-12 h-12 text-[#C5A46D]/70 mx-auto mb-3" />
                                <p className="font-serif-editorial text-xl text-[#2A3445] font-bold">No photos or videos in this folder yet.</p>
                                <p className="text-[#252A32]/65 text-sm mt-1.5">Check back soon!</p>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center justify-between mb-5">
                                    <p className="font-tabular text-xs font-bold uppercase tracking-[0.14em] text-[#8C6D3B]">
                                        {items.length} item{items.length !== 1 ? 's' : ''} in archive
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                                    {items.map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => handleItemClick(item)}
                                            aria-label={item.title || (item.type === 'video' ? 'Play video' : 'View photo')}
                                            className="aspect-square relative rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer group border border-[#2A3445]/12 hover:border-[#C5A46D] transition-all bg-[#2A3445] text-left focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
                                        >
                                            <img
                                                src={item.imageSrc}
                                                alt={item.title}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                referrerPolicy="no-referrer"
                                            />
                                            {item.type === 'video' ? (
                                                <div className="absolute inset-0 flex items-center justify-center bg-[#2A3445]/40 group-hover:bg-[#2A3445]/55 transition-colors duration-300">
                                                    <div className="w-14 h-14 rounded-full bg-[#C5A46D] text-[#2A3445] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                                        <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="absolute inset-0 bg-[#2A3445]/0 group-hover:bg-[#2A3445]/30 transition-colors duration-300" />
                                            )}
                                            {((item.title && !shouldHideTitle(item.title)) || item.caption) && (
                                                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#2A3445]/92 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                                    {item.title && !shouldHideTitle(item.title) && <p className="text-white text-sm font-semibold truncate">{item.title}</p>}
                                                    {item.caption && <p className="text-[#F8F6F0]/80 text-xs truncate">{item.caption}</p>}
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )
                    )}
                </div>
            </PublicPageShell>
        </>
    );
};

export default GalleryPage;
