import React, { useState, useEffect, useRef } from 'react';
import { db } from '@/firebaseConfig';
import { User } from '@/types';
import { PlusIcon, TrashIcon, SpinnerIcon, CheckIcon } from './Icons';
import { uploadToImgBB, resizeImage, shouldHideTitle } from '@/utils';

export interface GridItem {
    id: string;
    title: string;
    caption: string;
    imageSrc: string;
}

interface DynamicImageGridProps {
    id: string;
    user: User | null;
    displayType?: 'card' | 'grid';
    defaultItems?: GridItem[];
}

const DynamicImageGrid: React.FC<DynamicImageGridProps> = ({ id, user, displayType = 'card', defaultItems = [] }) => {
    const [items, setItems] = useState<GridItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [lightboxImage, setLightboxImage] = useState<GridItem | null>(null);

    const isAdmin = !!user && user.role === 'admin';

    const [newItemTitle, setNewItemTitle] = useState('');
    const [newItemCaption, setNewItemCaption] = useState('');
    const [newItemImage, setNewItemImage] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const unsubscribe = db.collection('website_content').doc(id).onSnapshot((doc) => {
            if (doc.exists) {
                const data = doc.data();
                if (data && data.items) {
                    setItems(data.items);
                } else {
                    setItems([]);
                }
            } else {
                setItems(defaultItems);
            }
            setIsLoading(false);
        }, (error) => {
            console.error("Error fetching grid items:", error);
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, [id, defaultItems]);

    useEffect(() => {
        if (!lightboxImage) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightboxImage(null);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [lightboxImage]);

    const handleAddItem = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newItemImage) {
            alert("Image is required.");
            return;
        }

        setIsUploading(true);
        try {
            const resized = await resizeImage(newItemImage, 1024, 1024, 0.9);
            const url = await uploadToImgBB(resized);

            const newItem: GridItem = {
                id: Date.now().toString(),
                title: newItemTitle || 'Untitled',
                caption: newItemCaption,
                imageSrc: url
            };

            const updatedItems = [...items, newItem];
            await db.collection('website_content').doc(id).set({ items: updatedItems }, { merge: true });

            setNewItemTitle('');
            setNewItemCaption('');
            setNewItemImage(null);
            setIsAdding(false);
        } catch (error) {
            console.error("Failed to add item:", error);
            alert("Failed to upload image or save item.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDeleteItem = async (itemId: string) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;

        try {
            const updatedItems = items.filter(i => i.id !== itemId);
            await db.collection('website_content').doc(id).set({ items: updatedItems }, { merge: true });
        } catch (error) {
            console.error("Failed to delete item:", error);
        }
    };

    return (
        <div className="space-y-8">
            {isAdmin && (
                <div className="flex justify-end">
                    {!isAdding ? (
                        <button
                            type="button"
                            onClick={() => setIsAdding(true)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2A3445] hover:bg-[#2A3445] text-white text-sm font-semibold transition-colors shadow-sm"
                        >
                            <PlusIcon className="w-4 h-4 text-[#C5A46D]" /> Add New Item
                        </button>
                    ) : (
                        <div className="bg-white p-6 rounded-xl shadow-md border border-[#2A3445]/15 border-t-4 border-t-[#C5A46D] w-full max-w-lg mx-auto">
                            <h3 className="font-serif-editorial font-bold text-xl mb-4 text-[#2A3445]">Add New Image</h3>
                            <form onSubmit={handleAddItem} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-[#2A3445]">Image</label>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={e => setNewItemImage(e.target.files?.[0] || null)}
                                        className="mt-1 block w-full text-sm text-[#252A32]/80 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#F8F6F0] file:text-[#2A3445] hover:file:bg-[#C5A46D]/25"
                                        accept="image/*"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#2A3445]">Title / Alt Text</label>
                                    <input
                                        type="text"
                                        value={newItemTitle}
                                        onChange={e => setNewItemTitle(e.target.value)}
                                        className="form-input w-full mt-1 border-[#2A3445]/20 focus:border-[#C5A46D]"
                                        placeholder="e.g. Science Lab"
                                    />
                                </div>
                                {displayType === 'card' && (
                                    <div>
                                        <label className="block text-sm font-semibold text-[#2A3445]">Caption/Description</label>
                                        <textarea
                                            value={newItemCaption}
                                            onChange={e => setNewItemCaption(e.target.value)}
                                            className="form-textarea w-full mt-1 border-[#2A3445]/20 focus:border-[#C5A46D]"
                                            placeholder="Brief description..."
                                            rows={2}
                                        />
                                    </div>
                                )}
                                <div className="flex justify-end gap-2 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setIsAdding(false)}
                                        className="px-4 py-2 rounded-lg border border-[#2A3445]/25 text-[#2A3445] text-sm font-semibold hover:bg-[#F8F6F0] transition-colors"
                                        disabled={isUploading}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C5A46D] hover:bg-[#D3B683] text-[#2A3445] text-sm font-bold transition-colors disabled:opacity-60"
                                        disabled={isUploading}
                                    >
                                        {isUploading ? <SpinnerIcon className="w-4 h-4" /> : <CheckIcon className="w-4 h-4" />}
                                        {isUploading ? 'Uploading...' : 'Save Item'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            )}

            {isLoading ? (
                <div className="flex justify-center p-12">
                    <SpinnerIcon className="w-8 h-8 text-[#C5A46D]" />
                </div>
            ) : items.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-[#C5A46D]/60 rounded-xl bg-white">
                    <p className="text-[#252A32]/70 text-sm font-medium">No items added yet.</p>
                </div>
            ) : (
                <div className={`grid gap-6 ${displayType === 'card' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'}`}>
                    {items.map(item => (
                        <div
                            key={item.id}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setLightboxImage(item); } }}
                            className={`${
                                displayType === 'card'
                                    ? 'bg-white border border-[#2A3445]/12 rounded-xl shadow-sm hover:shadow-md flex flex-col transition-all'
                                    : 'rounded-xl border border-[#2A3445]/12 shadow-sm hover:shadow-md aspect-square bg-white transition-all'
                            } overflow-hidden relative group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A46D]`}
                            onClick={() => setLightboxImage(item)}
                        >
                            {displayType === 'card' ? (
                                <>
                                    <div className="relative h-56 overflow-hidden bg-[#2A3445]">
                                        <img
                                            src={item.imageSrc}
                                            alt={item.title}
                                            loading="lazy"
                                            decoding="async"
                                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5 flex-grow flex flex-col border-t-2 border-t-[#C5A46D]/70">
                                        {item.title && !shouldHideTitle(item.title) && (<h3 className="font-serif-editorial text-lg font-bold text-[#2A3445]">{item.title}</h3>)}
                                        {item.caption && (
                                            <p className="mt-1.5 text-sm text-[#252A32]/75 leading-relaxed">{item.caption}</p>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <div className="relative h-full w-full bg-[#2A3445]">
                                    <img
                                        src={item.imageSrc}
                                        alt={item.title}
                                        loading="lazy"
                                        decoding="async"
                                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-[#2A3445]/0 group-hover:bg-[#2A3445]/30 transition-colors" />
                                    {((item.title && !shouldHideTitle(item.title)) || item.caption) && (
                                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#2A3445]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                            {item.title && !shouldHideTitle(item.title) && <p className="text-white text-sm font-semibold truncate">{item.title}</p>}
                                            {item.caption && <p className="text-white/80 text-xs truncate">{item.caption}</p>}
                                        </div>
                                    )}
                                </div>
                            )}

                            {isAdmin && (
                                <button
                                    type="button"
                                    aria-label="Delete item"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteItem(item.id);
                                    }}
                                    className="absolute top-2.5 right-2.5 bg-[#2A3445] border border-[#C5A46D] text-[#D3B683] p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-[#C5A46D] hover:text-[#2A3445] z-10"
                                    title="Delete Item"
                                >
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {lightboxImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxImage.title || 'Image viewer'}
                    className="fixed inset-0 bg-[#2A3445]/95 z-50 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setLightboxImage(null)}
                >
                    <button
                        type="button"
                        aria-label="Close image viewer"
                        className="absolute top-4 right-5 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
                        onClick={() => setLightboxImage(null)}
                    >
                        &times;
                    </button>
                    <div className="max-w-[90vw] max-h-[90vh] flex flex-col items-center">
                        <img
                            src={lightboxImage.imageSrc}
                            alt={lightboxImage.title}
                            className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl border border-[#C5A46D]/40"
                            onClick={e => e.stopPropagation()}
                        />
                        {((lightboxImage.title && !shouldHideTitle(lightboxImage.title)) || lightboxImage.caption) && (
                            <div className="text-center text-white mt-4 max-w-2xl" onClick={e => e.stopPropagation()}>
                                {lightboxImage.title && !shouldHideTitle(lightboxImage.title) && <h3 className="font-serif-editorial text-xl font-bold">{lightboxImage.title}</h3>}
                                {lightboxImage.caption && <p className="text-[#F8F6F0]/80 text-sm mt-1">{lightboxImage.caption}</p>}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DynamicImageGrid;