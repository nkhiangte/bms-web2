import React, { useState, useEffect } from 'react';
import { BookOpen, FlaskConical, ExternalLink, Maximize2, GraduationCap } from 'lucide-react';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface GalleryImage { src: string; alt: string; }

const playgroundGallery: GalleryImage[] = [
    { src: '/assets/school/campus.jpg', alt: 'School campus and playground' },
];

const Lightbox: React.FC<{ images: GalleryImage[]; startIndex: number; onClose: () => void }> = ({ images, startIndex, onClose }) => {
    const [currentIndex, setCurrentIndex] = useState(startIndex);
    const goToPrev = (e: React.MouseEvent) => { e.stopPropagation(); setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1)); };
    const goToNext = (e: React.MouseEvent) => { e.stopPropagation(); setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1)); };
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') setCurrentIndex(p => (p === 0 ? images.length - 1 : p - 1));
            else if (e.key === 'ArrowRight') setCurrentIndex(p => (p === images.length - 1 ? 0 : p + 1));
            else if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [images.length, onClose]);
    if (!images.length) return null;
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={images[currentIndex].alt || 'Facility image gallery'}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E2038]/95"
            onClick={onClose}
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="absolute top-4 right-5 w-11 h-11 rounded-full bg-[#142B49]/90 border border-[#C5A46D]/50 text-2xl text-white hover:text-[#D3B683] flex items-center justify-center transition-colors"
            >
                &times;
            </button>
            {images.length > 1 && (
                <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl w-11 h-11 rounded-full flex items-center justify-center bg-[#142B49] border border-[#C5A46D]/50 text-white hover:text-[#D3B683] transition-colors"
                >
                    &#8249;
                </button>
            )}
            <img
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-2xl border border-[#C5A46D]/40"
                onClick={e => e.stopPropagation()}
            />
            {images.length > 1 && (
                <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl w-11 h-11 rounded-full flex items-center justify-center bg-[#142B49] border border-[#C5A46D]/50 text-white hover:text-[#D3B683] transition-colors"
                >
                    &#8250;
                </button>
            )}
            {images.length > 1 && (
                <div className="font-tabular absolute bottom-5 left-1/2 -translate-x-1/2 text-xs px-3.5 py-1 rounded-full bg-[#142B49] border border-[#C5A46D]/40 text-white">
                    {currentIndex + 1} / {images.length}
                </div>
            )}
        </div>
    );
};

interface FacilitiesPageProps { user: User | null; }

const FacilitiesPage: React.FC<FacilitiesPageProps> = ({ user }) => {
    const [lightboxConfig, setLightboxConfig] = useState<{ images: GalleryImage[]; startIndex: number } | null>(null);

    return (
        <PublicPageShell
            eyebrow="Campus & Environment"
            title={<EditableContent id="facilities_title" defaultContent="Our Facilities" type="text" user={user} />}
            subtitle={<EditableContent id="facilities_subtitle" defaultContent="A Safe and Stimulating Environment for Learning" type="text" user={user} />}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Facilities' },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 sm:py-16 space-y-12 sm:space-y-16">
                {/* Editorial Location Feature */}
                <section className="relative rounded-2xl overflow-hidden shadow-md border border-[#142B49]/15 min-h-[340px] md:min-h-[420px] flex items-end">
                    <div className="absolute inset-0">
                        <EditableContent
                            id="facility_location_bg"
                            defaultContent="/assets/school/campus.jpg"
                            type="image"
                            user={user}
                            className="w-full h-full object-cover"
                            imgAlt="Location"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E2038]/92 via-[#142B49]/65 to-[#142B49]/25 pointer-events-none" />
                    </div>
                    <div className="relative z-10 p-6 sm:p-10 md:p-12 max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5A46D] mb-2.5">
                            <EditableContent id="facility_location_title" defaultContent="Location & Environment" type="text" user={user} />
                        </p>
                        <div className="text-base sm:text-lg leading-relaxed text-[#F8F6F0]/95">
                            <EditableContent
                                id="facility_location_desc"
                                defaultContent="Our school enjoys a serene location, cut off from the hustle and bustle of town and surrounded by a green environment. Despite its peaceful setting, it is easily accessible, located just half a kilometer from the main road."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </div>
                </section>

                {/* Learning Spaces Editorial Row */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    <article className="bg-white rounded-xl border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] p-7 sm:p-8 shadow-sm">
                        <div className="w-11 h-11 rounded-lg bg-[#F8F6F0] border border-[#C5A46D]/40 flex items-center justify-center text-[#142B49] mb-5">
                            <GraduationCap className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h2 className="font-serif-editorial text-2xl font-bold text-[#142B49]">
                            <EditableContent id="facility_classrooms_title" defaultContent="Spacious Classrooms" type="text" user={user} />
                        </h2>
                        <div className="mt-3 text-[#252A32]/82 leading-relaxed">
                            <EditableContent
                                id="facility_classrooms_desc"
                                defaultContent="Well-ventilated and equipped with modern teaching aids."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </article>

                    <article className="bg-white rounded-xl border border-[#142B49]/12 border-t-4 border-t-[#142B49] p-7 sm:p-8 shadow-sm">
                        <div className="w-11 h-11 rounded-lg bg-[#F8F6F0] border border-[#C5A46D]/40 flex items-center justify-center text-[#142B49] mb-5">
                            <FlaskConical className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h2 className="font-serif-editorial text-2xl font-bold text-[#142B49]">
                            <EditableContent id="facility_labs_title" defaultContent="Science Laboratories" type="text" user={user} />
                        </h2>
                        <div className="mt-3 text-[#252A32]/82 leading-relaxed">
                            <EditableContent
                                id="facility_labs_desc"
                                defaultContent="Fully equipped labs for Physics, Chemistry, and Biology."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </article>
                </section>

                {/* Photography-Led Featured Facilities */}
                <section className="space-y-8">
                    <article className="bg-white rounded-2xl border border-[#142B49]/12 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                        <div className="lg:col-span-7 h-64 sm:h-80 lg:h-auto overflow-hidden bg-[#142B49]">
                            <EditableContent
                                id="facility_library_img"
                                defaultContent="/assets/school/campus.jpg"
                                type="image"
                                user={user}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B] mb-2">
                                <BookOpen className="w-4 h-4" aria-hidden="true" />
                                <span>Reading &amp; Study</span>
                            </div>
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49]">
                                <EditableContent id="facility_library_title" defaultContent="Library" type="text" user={user} />
                            </h2>
                            <div className="mt-3 text-[#252A32]/82 leading-relaxed">
                                <EditableContent
                                    id="facility_library_desc"
                                    defaultContent="A vast collection of books, journals, and digital resources."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                            <a
                                href="https://www.facebook.com/share/v/1B6wYVQz8H/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-lg bg-[#142B49] hover:bg-[#1C3B63] text-white text-sm font-semibold transition-colors"
                            >
                                <span>Watch Video Tour</span>
                                <ExternalLink className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                            </a>
                        </div>
                    </article>

                    <article className="bg-white rounded-2xl border border-[#142B49]/12 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                        <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center order-2 lg:order-1">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B] mb-2">
                                Athletics &amp; Assembly
                            </p>
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49]">
                                <EditableContent id="facility_playground_title" defaultContent="Playground" type="text" user={user} />
                            </h2>
                            <div className="mt-3 text-[#252A32]/82 leading-relaxed">
                                <EditableContent
                                    id="facility_playground_desc"
                                    defaultContent="Our multi-use ground features a basketball court, volleyball court, and play equipment."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                            <button
                                type="button"
                                onClick={() => setLightboxConfig({ images: playgroundGallery, startIndex: 0 })}
                                className="mt-6 inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-lg border border-[#142B49]/25 hover:border-[#C5A46D] text-[#142B49] hover:text-[#8C6D3B] text-sm font-semibold transition-colors"
                            >
                                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                                <span>View Campus Photo</span>
                            </button>
                        </div>
                        <button
                            type="button"
                            onClick={() => setLightboxConfig({ images: playgroundGallery, startIndex: 0 })}
                            aria-label="Open playground photo gallery"
                            className="lg:col-span-7 h-64 sm:h-80 lg:h-auto overflow-hidden relative cursor-pointer group bg-[#142B49] order-1 lg:order-2 text-left"
                        >
                            <EditableContent
                                id="facility_playground_img"
                                defaultContent="/assets/school/campus.jpg"
                                type="image"
                                user={user}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-[#0E2038]/85 text-[#F8F6F0] border border-[#C5A46D]/50 pointer-events-none">
                                <Maximize2 className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                                Click to View Gallery
                            </span>
                        </button>
                    </article>
                </section>
            </div>

            {lightboxConfig && (
                <Lightbox images={lightboxConfig.images} startIndex={lightboxConfig.startIndex} onClose={() => setLightboxConfig(null)} />
            )}
        </PublicPageShell>
    );
};

export default FacilitiesPage;
