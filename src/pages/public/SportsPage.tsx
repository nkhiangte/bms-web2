import React, { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const Lightbox: React.FC<{ src: string; alt: string; caption?: string; onClose: () => void }> = ({ src, alt, caption, onClose }) => {
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={alt || 'Sports photo viewer'}
            className="fixed inset-0 bg-[#0E2038]/95 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="absolute top-4 right-5 w-11 h-11 rounded-full bg-[#142B49]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
            >
                &times;
            </button>
            <div className="flex flex-col items-center max-w-[90vw] max-h-[90vh]" onClick={e => e.stopPropagation()}>
                <img
                    src={src}
                    alt={alt}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                    className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-[#C5A46D]/45"
                />
                {caption && <p className="text-[#F8F6F0]/88 text-sm mt-4 text-center">{caption}</p>}
            </div>
        </div>
    );
};

const SportsPage: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; caption: string } | null>(null);

    const sportsImages = [
        { src: "https://i.ibb.co/5XTrLbwh/basketball.jpg", alt: "Basketball team with trophy", caption: "Champion of District Middle School Basketball Tournament 2024" },
        { src: "https://i.ibb.co/n8fnmNhH/72697182-2681155108602175-1363499533471842304-n.jpg", alt: "Middle School District RYFS winner", caption: "Middle School District RYFS winner" },
        { src: "https://i.ibb.co/XfxCBgmf/472918646-1015291717296871-2380144409877056095-n.jpg", alt: "Lalthanpuia with his gold medal", caption: "Lalthanpuia with his gold medal" },
    ];

    const honors = [
        { year: '2024', text: 'Our Middle School team was crowned District Inter-Middle School Basketball Champion, organized by the Champhai Basketball Association.' },
        { year: '2022', text: 'Our student Lalthanpuia won the Gold Medal in Shotput at the State School Games.' },
        { year: '2019', text: 'Our Middle School football team won the District Reliance Foundation Youth Sports (RFYS).' },
    ];

    return (
        <>
            <PublicPageShell
                eyebrow="Athletics & Teamwork"
                title="Sports"
                subtitle="Building discipline, resilience, teamwork, and sportsmanship on the court and field."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Achievements', to: '/achievements' },
                    { label: 'Sports' },
                ]}
                heroTone="navy"
                heroImageSrc="/assets/school/campus.jpg"
                heroImageAlt="Bethel Mission School campus"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-12 sm:space-y-14">
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <article className="lg:col-span-7 bg-white border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] rounded-2xl p-7 sm:p-9 shadow-sm space-y-5 text-[#252A32]/85 leading-relaxed">
                            <p>At our school, we believe that education is not complete without a strong focus on physical well-being. Since its inception, the school has actively encouraged students to participate in sports and games, recognizing their role in building discipline, teamwork, and a healthy lifestyle.</p>
                            <p>One of the most anticipated events of the year is the Annual Sports Week, where students compete with enthusiasm and sportsmanship. Students proudly represent their houses – Blue, Green, Yellow, and Red – in a spirit of friendly rivalry.</p>
                            <p>The school campus is equipped with a basketball court and a volleyball court, while a community football field lies just 300 meters away, ensuring easy access for training and matches.</p>
                            <p className="pt-2 text-[#142B49] font-medium">Sports at our school are more than just competitions – they instill confidence, teach resilience, and nurture the spirit of unity and perseverance among our students.</p>
                        </article>

                        <aside className="lg:col-span-5 bg-[#142B49] text-white rounded-2xl p-7 sm:p-8 border border-[#C5A46D]/45 shadow-md">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C5A46D] mb-2">
                                <Trophy className="w-4 h-4" aria-hidden="true" />
                                <span>Championship Record</span>
                            </div>
                            <h2 className="font-serif-editorial text-2xl font-bold text-white mb-6">
                                Proud Achievements
                            </h2>
                            <ul className="space-y-5">
                                {honors.map(h => (
                                    <li key={h.year} className="border-l-2 border-[#C5A46D] pl-4">
                                        <span className="font-serif-editorial font-tabular text-lg font-bold text-[#D3B683] block">{h.year}</span>
                                        <p className="text-sm text-[#F8F6F0]/86 leading-relaxed mt-0.5">{h.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    </section>

                    <section className="pt-6 border-t border-[#C5A46D]/40">
                        <div className="mb-8">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-1.5">Photographic Record</p>
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49]">
                                Achievements in Pictures
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            {sportsImages.map((img, i) => (
                                <figure key={img.src} className={i === 0 ? 'md:col-span-2' : ''}>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedImage(img)}
                                        aria-label={`View photo: ${img.alt}`}
                                        className="w-full text-left cursor-pointer group block overflow-hidden rounded-xl shadow-sm hover:shadow-md border border-[#142B49]/15 bg-[#142B49] focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
                                    >
                                        <img
                                            src={img.src}
                                            alt={img.alt}
                                            loading="lazy"
                                            decoding="async"
                                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                            className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    </button>
                                    <figcaption className="mt-2.5 text-center text-sm text-[#252A32]/75 italic">{img.caption}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </section>
                </div>
            </PublicPageShell>
            {selectedImage && (
                <Lightbox
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    caption={selectedImage.caption}
                    onClose={() => setSelectedImage(null)}
                />
            )}
        </>
    );
};

export default SportsPage;
