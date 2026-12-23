import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

const IncentiveAwardsPage: React.FC = () => {
    const recipients = [
        ['2008', 'Pauzamuana'],
        ['2012', 'R. Lalengkima'],
        ['2013', 'R. Zosiamliana'],
        ['2017', 'Runrempuia'],
        ['2018', 'Lalengkima & Isaac Lalthangliana'],
    ];

    const photos = [
        ['https://i.ibb.co/r22r1VfT/Gemini-Generated-Image-f4ew1wf4ew1wf4ew.png', 'Award recipients with their certificates.'],
        ['https://i.ibb.co/Y4YHDc2b/44574692-2098266203557738-1647032795949694976-n.jpg', 'Students being presented with awards.'],
        ['https://i.ibb.co/dwW1x30s/44571551-2098266250224400-5501968928559071232-n.jpg', 'Another moment from the award presentation.'],
    ];

    return (
        <PublicPageShell
            eyebrow="Science & Mathematics"
            title="Incentive Cash Awards"
            subtitle="Initiated in 2007 for outstanding proficiency in Science and Mathematics in the MBSE HSLC Examination."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Science & Maths', to: '/achievements/science' },
                { label: 'Incentive Awards' },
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

                <article className="bg-white border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 rounded-2xl shadow-sm space-y-8">
                    <p className="text-[#252A32]/85 leading-relaxed text-base sm:text-lg">
                        To foster a spirit of excellence, the Science Club initiated an Incentive Cash Award in <span className="font-tabular font-semibold">2007</span> for students who demonstrate outstanding proficiency in Science and Mathematics in the MBSE HSLC Examination. This award is funded through contributions from club members and patrons who believe in encouraging scientific talent.
                    </p>

                    <div className="overflow-x-auto rounded-xl border border-[#142B49]/15">
                        <table className="min-w-full divide-y divide-[#142B49]/10 text-sm sm:text-base">
                            <thead className="bg-[#142B49]">
                                <tr>
                                    <th scope="col" className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#D3B683] w-32">Year</th>
                                    <th scope="col" className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-white">Student(s)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#142B49]/10 bg-white">
                                {recipients.map(([y, s], i) => (
                                    <tr key={y} className={i % 2 === 0 ? 'bg-white hover:bg-[#F8F6F0]' : 'bg-[#F8F6F0]/60 hover:bg-[#F8F6F0]'}>
                                        <td className="px-5 py-3.5 font-serif-editorial font-bold text-[#142B49] font-tabular">{y}</td>
                                        <td className="px-5 py-3.5 text-[#252A32]/88 font-medium">{s}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </article>

                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {photos.map(([src, cap]) => (
                        <figure key={src} className="bg-white rounded-xl overflow-hidden border border-[#142B49]/12 shadow-sm">
                            <div className="aspect-video overflow-hidden bg-[#142B49]">
                                <img
                                    src={src}
                                    alt={cap}
                                    loading="lazy"
                                    decoding="async"
                                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <figcaption className="p-3.5 text-center text-xs sm:text-sm text-[#252A32]/75 italic">{cap}</figcaption>
                        </figure>
                    ))}
                </section>
            </div>
        </PublicPageShell>
    );
};

export default IncentiveAwardsPage;
