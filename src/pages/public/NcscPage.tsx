import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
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
            aria-label={img.alt || 'NCSC photo viewer'}
            className="fixed inset-0 bg-[#2A3445]/95 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close image viewer"
                    className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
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
                        className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
                    >
                        &lsaquo;
                    </button>
                )}
                {index < images.length - 1 && (
                    <button
                        type="button"
                        onClick={() => onNav(index + 1)}
                        aria-label="Next image"
                        className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2A3445]/90 border border-[#C5A46D]/50 text-white text-2xl flex items-center justify-center hover:text-[#D3B683] transition-colors"
                    >
                        &rsaquo;
                    </button>
                )}
                <p className="font-tabular text-[#D3B683] text-sm mt-3">{index + 1} / {images.length}</p>
            </div>
        </div>
    );
};

const NcscPage: React.FC = () => {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const ncscImages = [
        'https://i.ibb.co/gbZSsDzP/515223941-24291994003758307-393621482748103493-n.jpg',
        'https://i.ibb.co/rR7Bx14K/515246164-10162776949751928-1985770073446807228-n.jpg',
        'https://i.ibb.co/s9hXhF4Q/515438443-10162780562481928-2459845752212302508-n.jpg',
        'https://i.ibb.co/5XPKMKZV/515503702-10162780562101928-5950071808391612573-n.jpg',
        'https://i.ibb.co/LzJgw5gH/515512561-24309982068626167-4944475833958490180-n.jpg',
        'https://i.ibb.co/whzxkh8g/515569932-10162780562611928-991674172130101053-n.jpg',
        'https://i.ibb.co/ymZXVvmD/518154716-10162834558566928-8065201215402155111-n.jpg',
        'https://i.ibb.co/Q7dQnwrq/518301896-10162834558556928-3569681775274891163-n.jpg',
        'https://i.ibb.co/HT5FJNR2/43823274-2082001785184180-8729620071065845760-n.jpg',
        'https://i.ibb.co/CKTLrBpD/49242663-10156563532346928-4125074315508973568-n.jpg',
        'https://i.ibb.co/1GGW9N6T/155517860-10158732566506928-5342967571712318670-n.jpg',
        'https://i.ibb.co/5pGLXFn/468268910-10161775723426928-2496725236831747593-n.jpg',
        'https://i.ibb.co/k6XL3xhz/468731825-10161871318756928-7943691516154849628-n.jpg',
        'https://i.ibb.co/tTXC4QWV/470189993-10162017409671928-3911441204160861156-n.jpg',
        'https://i.ibb.co/CTSRHM7/471989292-10162062483741928-1098968700965491660-n.jpg',
        'https://i.ibb.co/0pD4YVmX/494743505-10162482041481928-1214925901997431985-n.jpg',
        'https://i.ibb.co/GQznnNRh/508855611-10162714320096928-3115130264557838080-n.jpg',
        'https://i.ibb.co/4n0k0J9W/514949967-24322776687346705-6043877798367325580-n.jpg',
    ].map((src, idx) => ({ src, alt: `Science Congress photo ${idx + 1}` }));

    const records = [
        { year: '2012–2013', text: 'Students won 1st Prizes at the District Level and advanced to the State Level.' },
        { year: '2014', text: 'H. Lalrinchhani won 1st Prize at the District Level and was selected for the National Level, Bengaluru.' },
        { year: '2015', text: 'C. Lalrindiki represented Mizoram at the National Level, Chandigarh.' },
        { year: '2016', text: 'Lalhunthari presented at the National Level, Baramati (Pune).' },
        { year: '2017', text: 'Lalzikpuii Hrahsel won 1st Prize at the District Level.' },
        { year: '2018', text: 'Lalruatlawmi was selected for the National Level, Bhubaneswar.' },
        { year: '2019–2022', text: 'Students participated actively at the State Level.' },
        { year: '2023', text: 'J. Malsawmzuali won 1st Prize at the District Level and was selected for the National Level.' },
    ];

    return (
        <>
            <PublicPageShell
                eyebrow="Science & Mathematics"
                title="National Children's Science Congress"
                subtitle="Organized by the Department of Science & Technology — showcasing young scientific minds."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Achievements', to: '/achievements' },
                    { label: 'Science & Maths', to: '/achievements/science' },
                    { label: 'NCSC' },
                ]}
                heroTone="navy"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10 sm:py-14 space-y-12">
                    <div>
                        <Link to="/achievements/science" className="inline-flex items-center gap-2 text-sm font-bold text-[#2A3445] hover:text-[#8C6D3B] transition-colors">
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to Science &amp; Maths Achievements</span>
                        </Link>
                    </div>

                    <article className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 rounded-2xl shadow-sm space-y-6">
                        <p className="text-[#252A32]/85 leading-relaxed text-base sm:text-lg">
                            The Children&apos;s Science Congress, organized by the Department of Science &amp; Technology, has been another platform where our students consistently shine.
                        </p>
                        <ol className="space-y-3 border-l-2 border-[#C5A46D]/60 pl-5 sm:pl-7">
                            {records.map(r => (
                                <li key={r.year} className="relative bg-[#F8F6F0] rounded-lg p-4 border border-[#2A3445]/10 text-[#252A32]/85 leading-relaxed">
                                    <span className="absolute -left-[29px] sm:-left-[37px] top-5 w-3 h-3 rounded-full bg-[#C5A46D] border-2 border-white" aria-hidden="true" />
                                    <strong className="font-serif-editorial text-[#2A3445] font-tabular text-lg mr-2">{r.year}</strong>– {r.text}
                                </li>
                            ))}
                        </ol>
                    </article>

                    <section className="pt-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">Achievements in Pictures</h2>
                            <span className="font-tabular text-xs font-bold uppercase tracking-wider text-[#8C6D3B]">{ncscImages.length} photos</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                            {ncscImages.map((img, i) => (
                                <button
                                    key={img.src}
                                    type="button"
                                    onClick={() => setLightboxIndex(i)}
                                    aria-label={`View ${img.alt}`}
                                    className="aspect-square cursor-pointer group bg-white rounded-xl overflow-hidden border border-[#2A3445]/12 hover:border-[#C5A46D] shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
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
                <Lightbox images={ncscImages} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNav={setLightboxIndex} />
            )}
        </>
    );
};

export default NcscPage;
