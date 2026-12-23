import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

const Lightbox: React.FC<{ images: { src: string; alt: string }[]; index: number; onClose: () => void; onNav: (i: number) => void }> = ({ images, index, onClose, onNav }) => {
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNav(Math.min(index + 1, images.length - 1));
            if (e.key === 'ArrowLeft') onNav(Math.max(index - 1, 0));
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [index, images.length, onClose, onNav]);

    const img = images[index];
    if (!img) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={img.alt || 'INSPIRE Award photo viewer'}
            className="fixed inset-0 bg-[#0E2038]/95 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close image viewer"
                    className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-[#142B49]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
                >
                    &times;
                </button>
                <img
                    src={img.src}
                    alt={img.alt}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                    className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-[#C5A46D]/45"
                />
                {index > 0 && (
                    <button
                        type="button"
                        onClick={() => onNav(index - 1)}
                        aria-label="Previous image"
                        className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#142B49]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
                    >
                        &lsaquo;
                    </button>
                )}
                {index < images.length - 1 && (
                    <button
                        type="button"
                        onClick={() => onNav(index + 1)}
                        aria-label="Next image"
                        className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#142B49]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
                    >
                        &rsaquo;
                    </button>
                )}
                <p className="font-tabular text-[#D3B683] text-sm mt-3">{index + 1} / {images.length}</p>
            </div>
        </div>
    );
};

const InspireAwardPage: React.FC = () => {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const inspireImages = [
        { src: 'https://i.ibb.co/4RQczTjb/511184389-1141633194662722-4900955725830066556-n.jpg', alt: 'Inspire Award Manak photo 1' },
        { src: 'https://i.ibb.co/wNdTrN1Y/514321355-24293614526929588-1390587138641001551-n.jpg', alt: 'Inspire Award Manak photo 2' },
        { src: 'https://i.ibb.co/b5v8Hxvp/514372881-24293595740264800-8462211473640291659-n.jpg', alt: 'Inspire Award Manak photo 3' },
        { src: 'https://i.ibb.co/mVwyFSgJ/494758587-1100608388765203-5290716023143196073-n.jpg', alt: 'Inspire Award Manak photo 4' },
        { src: 'https://i.ibb.co/s9scMZyH/509441634-1141633191329389-7367666819097111066-n.jpg', alt: 'Inspire Award Manak photo 5' },
        { src: 'https://i.ibb.co/3yVTYJYk/474992910-1025250816300961-1770585234026191097-n.jpg', alt: 'Inspire Award Manak photo 6' },
    ];

    const records = [
        { year: '2012', text: 'Lalhmangaihzuali won 1st Prize at the state level and represented Mizoram at the National Exhibition, New Delhi.' },
        { year: '2015', text: 'Lalramengmawia won 2nd Prize at the state level and participated at the National Exhibition, New Delhi.' },
        { year: '2020', text: 'Lalruatpuia Hrahsel was selected for the National Level, but the exhibition was cancelled due to Covid-19.' },
        { year: '2021', text: 'J. Malsawma won 2nd Prize and presented at the National Exhibition, New Delhi.' },
        { year: '2024', text: 'Paul K. Lalhruaitluanga won 2nd Prize at the state level.' },
    ];

    return (
        <>
            <PublicPageShell
                eyebrow="Science & Mathematics"
                title="INSPIRE Award MANAK"
                subtitle="Recognitions from the national programme for inspiring scientific talent — active since 2011."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Achievements', to: '/achievements' },
                    { label: 'Science & Maths', to: '/achievements/science' },
                    { label: 'INSPIRE Award' },
                ]}
                heroTone="navy"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10 sm:py-14 space-y-12">
                    <div>
                        <Link to="/achievements/science" className="inline-flex items-center gap-2 text-sm font-bold text-[#142B49] hover:text-[#8C6D3B] transition-colors">
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to Science &amp; Maths Achievements</span>
                        </Link>
                    </div>

                    <article className="bg-white border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 rounded-2xl shadow-sm space-y-6">
                        <p className="text-[#252A32]/85 leading-relaxed text-base sm:text-lg">
                            Since <span className="font-tabular font-semibold">2011</span>, our school has actively participated in the INSPIRE Award MANAK programme (
                            <a href="https://www.inspireawards-dst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#8C6D3B] hover:text-[#142B49] underline font-semibold inline-flex items-center gap-0.5">
                                Learn more <ExternalLink className="w-3.5 h-3.5 inline" aria-hidden="true" />
                            </a>
                            ). This platform has given our students the opportunity to present innovative projects at both state and national levels.
                        </p>
                        <ol className="space-y-3 border-l-2 border-[#C5A46D]/60 pl-5 sm:pl-7">
                            {records.map(r => (
                                <li key={r.year} className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                    <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                    <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">{r.year}</strong>– {r.text}
                                </li>
                            ))}
                        </ol>
                    </article>

                    <section className="pt-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49]">Achievements in Pictures</h2>
                            <span className="font-tabular text-xs font-bold uppercase tracking-wider text-[#8C6D3B]">{inspireImages.length} photos</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {inspireImages.map((img, i) => (
                                <button
                                    key={img.src}
                                    type="button"
                                    onClick={() => setLightboxIndex(i)}
                                    aria-label={`View ${img.alt}`}
                                    className="aspect-square cursor-pointer group bg-white rounded-xl overflow-hidden border border-[#142B49]/12 hover:border-[#C5A46D] shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
                                >
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                        decoding="async"
                                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                    />
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </PublicPageShell>
            {lightboxIndex !== null && (
                <Lightbox images={inspireImages} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNav={setLightboxIndex} />
            )}
        </>
    );
};

export default InspireAwardPage;
