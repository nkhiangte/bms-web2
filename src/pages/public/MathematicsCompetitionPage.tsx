import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, Sigma } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

const MathematicsCompetitionPage: React.FC = () => {
    const records = [
        { year: '2023', items: ['Paumuansanga (S/o B. Zamtinkhupa) – 1st Prize'] },
        { year: '2022', items: ['Esther Tingbiakmuani (D/o Z. L. Thanga) – 1st Prize', 'C. Lalrosanga – Consolation Prize'] },
        { year: '2019', items: ['Thangbiakmuani (D/o K. Langkapa) – Centre Prize'] },
        { year: '2016', items: ['Runrempuia (S/o P. Lalhmingthanga) – Consolation Prize'] },
    ];

    return (
        <PublicPageShell
            eyebrow="Science & Mathematics"
            title="State-Level Mathematics Competition"
            subtitle="Organized annually by the Mizoram Mathematics Society (MMS) in collaboration with MISTIC."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Science & Maths', to: '/achievements/science' },
                { label: 'Mathematics Competition' },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10 sm:py-14 space-y-10">
                <div>
                    <Link to="/achievements/science" className="inline-flex items-center gap-2 text-sm font-bold text-[#142B49] hover:text-[#8C6D3B] transition-colors">
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to Science &amp; Maths Achievements</span>
                    </Link>
                </div>

                <article className="bg-white border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 rounded-2xl shadow-sm space-y-8">
                    <div className="space-y-4 text-[#252A32]/85 leading-relaxed text-base sm:text-lg">
                        <p>At Bethel Mission School, we take great pride in the achievements of our students in state-wide competitions. The State-Level Mathematics Competition is organized annually by the Mizoram Mathematics Society (MMS) in collaboration with the Mizoram Science, Technology &amp; Innovation Council (MISTIC).</p>
                        <p>This competition gives students from Classes V, VIII, X, and XII the opportunity to showcase their mathematical skills. Over the years, our students have consistently brought honor to the school.</p>
                    </div>

                    <section className="pt-6 border-t border-[#C5A46D]/40">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">
                            <Sigma className="w-4 h-4" aria-hidden="true" />
                            <span>Prize Winners</span>
                        </div>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49] mb-6">Our Achievements</h2>
                        <div className="space-y-4">
                            {records.map(rec => (
                                <div key={rec.year} className="bg-[#F8F6F0] border border-[#142B49]/10 border-l-4 border-l-[#C5A46D] rounded-r-xl p-5 sm:p-6">
                                    <h3 className="font-serif-editorial font-bold text-xl text-[#142B49] font-tabular">
                                        {rec.year} – State-Level Mathematics Competition
                                    </h3>
                                    <ul className="mt-3 space-y-1.5 text-[#252A32]/85">
                                        {rec.items.map(item => (
                                            <li key={item} className="flex items-start gap-2.5">
                                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C5A46D] flex-shrink-0" aria-hidden="true" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </article>

                <section className="bg-[#142B49] text-white rounded-2xl p-7 sm:p-10 border border-[#C5A46D]/45 shadow-md">
                    <h2 className="font-serif-editorial text-2xl font-bold text-white mb-3">Inspiring Excellence</h2>
                    <p className="text-[#F8F6F0]/86 leading-relaxed">
                        These achievements reflect the hard work, discipline, and passion of our students, as well as the dedication of our teachers in nurturing mathematical talents.
                    </p>
                </section>
            </div>
        </PublicPageShell>
    );
};

export default MathematicsCompetitionPage;
