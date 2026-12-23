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
            aria-label={img.alt || 'SLSMEE photo viewer'}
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

const SlsmeePage: React.FC = () => {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const slsmeeImages = [
        'https://i.ibb.co/wJgWfX6/science-lab.jpg',
        'https://i.ibb.co/PZQWjnSw/513908221-24296131616677879-6351230232773483387-n.jpg',
        'https://i.ibb.co/hxs5HZkg/514531788-24296131393344568-2198525709277279617-n.jpg',
        'https://i.ibb.co/MDHGVk98/515288958-24296131586677882-6482541779742828754-n.jpg',
        'https://i.ibb.co/4g8vs7WT/82365382-2885695514814799-2974900507639808000-n.jpg',
        'https://i.ibb.co/whzxkh8g/82382633-2885695498148134-4845767534265237504-n.jpg',
        'https://i.ibb.co/zhPpFsrV/82469687-2885695048148179-1340365598370037760-n.jpg',
        'https://i.ibb.co/PfT51zh/82747208-2885695434814807-6273726259037995008-n.jpg',
        'https://i.ibb.co/HLPfWzv1/83063680-2885695028148181-1408408686476394496-n.jpg',
        'https://i.ibb.co/kV3Pgcm0/83551238-2885695264814824-1483087417450692608-n.jpg',
        'https://i.ibb.co/sp9jKKfM/472763465-1012448840914492-4576499978317823426-n.jpg',
        'https://i.ibb.co/67F3PL7Y/472787086-1012448884247821-5086531350531673060-n.jpg',
        'https://i.ibb.co/B5LqqzkF/472789339-1012448834247826-4896396285884982823-n.jpg',
        'https://i.ibb.co/RpCP2rQR/484024136-1059203859572323-361806768226200750-n.jpg',
        'https://i.ibb.co/Rp21YDVp/486554010-1071003088392400-3077242666718941925-n.jpg',
        'https://i.ibb.co/FkGDQzSQ/scf.jpg',
        'https://i.ibb.co/YBvNNktr/487351624-1071003008392408-7745277044986580374-n.jpg',
        'https://i.ibb.co/ccnpZkwX/495015908-1100608392098536-6482439324117342875-n.jpg',
        'https://i.ibb.co/Pzw3KnFQ/511058197-1141633201329388-4248602465406784120-n.jpg',
        'https://i.ibb.co/7JTMXNkx/513070738-24296131426677898-8876353783963498086-n.jpg',
        'https://i.ibb.co/SwJs3prt/515491676-24325519250405782-8117117242357659744-n.jpg',
        'https://i.ibb.co/jPCJ4VR2/515652627-24325519513739089-8070440370248861293-n.jpg',
        'https://i.ibb.co/wNdTrN1Y/514321355-24293614526929588-1390587138641001551-n.jpg',
        'https://i.ibb.co/HLwXyYmZ/514321849-24323008767323497-3271600711330002798-n.jpg',
        'https://i.ibb.co/0Rm6n0xP/514326823-24294659990158375-4829408242396113050-n.jpg',
        'https://i.ibb.co/x8RXYkQX/514373461-24294660123491695-5305558488763545236-n.jpg',
        'https://i.ibb.co/PGhpKNNv/515008876-24325519613739079-230914487716669804-n.jpg',
        'https://i.ibb.co/cKrKrWkw/515396969-24323008997323474-2379869968809350831-n.jpg',
    ].map((src, idx) => ({ src, alt: `Science Exhibition photo ${idx + 1}` }));

    return (
        <>
            <PublicPageShell
                eyebrow="Science & Mathematics"
                title="State Level Science Mathematics & Environment Exhibition (SLSMEE)"
                subtitle="Organized by SCERT — participating since 2006."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Achievements', to: '/achievements' },
                    { label: 'Science & Maths', to: '/achievements/science' },
                    { label: 'SLSMEE' },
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
                            Participation in the SLSMEE organized by SCERT began in <span className="font-tabular font-semibold">2006</span>, and since then, our students have created an inspiring legacy.
                        </p>
                        <ol className="space-y-3 border-l-2 border-[#C5A46D]/60 pl-5 sm:pl-7">
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2006</strong>– First participation.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2014</strong>– Lalrinchhani (Class IX) won 3rd Prize, and showcased her project at the{' '}
                                <a href="https://bitm.gov.in/science-fair/" target="_blank" rel="noopener noreferrer" className="text-[#8C6D3B] hover:text-[#142B49] underline font-semibold inline-flex items-center gap-0.5">
                                    Eastern India Science Fair <ExternalLink className="w-3.5 h-3.5 inline" aria-hidden="true" />
                                </a>{' '}
                                2015 at BITM, Kolkata.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2015</strong>– Runrempuia and Vanlalfeli (both Class IX) won 1st Prizes; all three represented Mizoram at BITM, Kolkata.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2016</strong>– Joar Vanlalchhanhimi won 1st Prize, earning a place at{' '}
                                <a href="https://ncert.nic.in/jn-national-science-exhibition.php?ln=en" target="_blank" rel="noopener noreferrer" className="text-[#8C6D3B] hover:text-[#142B49] underline font-semibold inline-flex items-center gap-0.5">
                                    JNSMEE 2017 <ExternalLink className="w-3.5 h-3.5 inline" aria-hidden="true" />
                                </a>{' '}
                                in Bhopal.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2017</strong>– C.L. Kimteii and R. Lalrinmawii won prizes and presented at BITM, Kolkata 2018.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2018</strong>– Zenngoluni won 1st Prize and Dosiamliana won 2nd Prize, both advancing to BITM, Kolkata 2019.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2019</strong>– Four students represented the state at the Eastern India Science Fair 2020, BITM, Kolkata.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2022</strong>– Laldinpuii won 1st Prize in the Mathematics category.
                            </li>
                            <li className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#142B49]/10 text-[#252A32]/85 leading-relaxed">
                                <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                <strong className="font-serif-editorial text-[#142B49] font-tabular text-lg mr-2">2024</strong>– Lawmgsangzuali Hmar and Lalruatkima represented the state at the NE India Science Fair, National Science Centre, Guwahati.
                            </li>
                        </ol>
                    </article>

                    <section className="pt-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49]">Achievements in Pictures</h2>
                            <span className="font-tabular text-xs font-bold uppercase tracking-wider text-[#8C6D3B]">{slsmeeImages.length} photos</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                            {slsmeeImages.map((img, i) => (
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
                <Lightbox images={slsmeeImages} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNav={setLightboxIndex} />
            )}
        </>
    );
};

export default SlsmeePage;
