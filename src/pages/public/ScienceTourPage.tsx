import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, Compass, ExternalLink } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

const ScienceTourPage: React.FC = () => {
    const tours = [
        {
            year: '2024',
            title: 'Indian International Science Festival, IIT Guwahati',
            detail: 'A group of 20 Class IX students accompanied by 3 teachers proudly represented our school at IIT Guwahati.',
        },
        {
            year: '2023',
            title: 'Indian International Science Festival, Faridabad',
            detail: 'Our school was represented by one teacher and student Pausawmdawngzela, gaining valuable exposure at national level.',
        },
        {
            year: '2021',
            title: 'North East Science Tour, Guwahati',
            detail: 'Two students, Chingliansangi and Lalhmangaihi, were selected for this enriching NE tour.',
        },
        {
            year: '2017',
            title: 'North East Science Tour, Guwahati',
            detail: 'Students Lalzikpuii Hrahsel and Lalruatlawmi joined the NE tour organized by SCERT, Mizoram.',
        },
    ];

    return (
        <PublicPageShell
            eyebrow="Science & Mathematics"
            title="Science Tour"
            subtitle="Educational tours and participation in national science festivals."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Science & Maths', to: '/achievements/science' },
                { label: 'Science Tour' },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10 sm:py-14 space-y-10">
                <div>
                    <Link to="/achievements/science" className="inline-flex items-center gap-2 text-sm font-bold text-[#2A3445] hover:text-[#8C6D3B] transition-colors">
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to Science &amp; Maths Achievements</span>
                    </Link>
                </div>

                <article className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 rounded-2xl shadow-sm space-y-8">
                    <p className="text-[#252A32]/85 leading-relaxed text-base sm:text-lg">
                        At Bethel Mission School, the pursuit of excellence in Science has always been a proud hallmark of our academic journey. Thanks to our students&apos; consistent achievements, our school has been selected multiple times for Science Tours organized by{' '}
                        <a href="https://scert.mizoram.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#8C6D3B] hover:text-[#2A3445] underline font-semibold inline-flex items-center gap-0.5">
                            SCERT, Mizoram <ExternalLink className="w-3.5 h-3.5 inline" aria-hidden="true" />
                        </a>{' '}
                        and{' '}
                        <a href="https://mistic.mizoram.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#8C6D3B] hover:text-[#2A3445] underline font-semibold inline-flex items-center gap-0.5">
                            MISTIC, Mizoram <ExternalLink className="w-3.5 h-3.5 inline" aria-hidden="true" />
                        </a>
                        .
                    </p>

                    <section className="pt-6 border-t border-[#C5A46D]/40">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">
                            <Compass className="w-4 h-4" aria-hidden="true" />
                            <span>Expedition Archive</span>
                        </div>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445] mb-6">
                            Science Tour Highlights
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {tours.map(tour => (
                                <div key={`${tour.year}-${tour.title}`} className="bg-[#F8F6F0] border border-[#2A3445]/10 border-l-4 border-l-[#C5A46D] rounded-r-xl p-5 sm:p-6">
                                    <span className="font-tabular text-xs font-bold uppercase tracking-[0.14em] text-[#8C6D3B]">{tour.year}</span>
                                    <h3 className="font-serif-editorial text-lg font-bold text-[#2A3445] mt-1">{tour.title}</h3>
                                    <p className="text-sm text-[#252A32]/82 leading-relaxed mt-2">{tour.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </article>

                <section className="bg-[#2A3445] text-white rounded-2xl p-7 sm:p-10 border border-[#C5A46D]/45 shadow-md space-y-4">
                    <h2 className="font-serif-editorial text-2xl font-bold text-white">Inspiring Young Minds</h2>
                    <p className="text-[#F8F6F0]/86 leading-relaxed">
                        These tours are life-changing experiences that broaden horizons, spark curiosity, and encourage our students to dream big. Our students return inspired to contribute meaningfully to Science and Technology.
                    </p>
                    <p className="text-[#F8F6F0]/86 leading-relaxed">
                        At Bethel Mission School, we continue to celebrate these milestones with pride, confident that the seeds planted during these journeys will grow into the innovations of tomorrow.
                    </p>
                </section>
            </div>
        </PublicPageShell>
    );
};

export default ScienceTourPage;
