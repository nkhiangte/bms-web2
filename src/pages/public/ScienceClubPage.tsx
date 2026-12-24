import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowRight, Award, Compass, FlaskConical, Lightbulb, Microscope, Sigma } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

const SubPageCard: React.FC<{ icon: React.ReactNode; title: string; description: string; link: string }> = ({ icon, title, description, link }) => (
    <Link
        to={link}
        className="group bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] hover:border-[#C5A46D] p-6 sm:p-7 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
    >
        <div>
            <div className="w-12 h-12 rounded-lg bg-[#F8F6F0] border border-[#C5A46D]/45 flex items-center justify-center text-[#2A3445] group-hover:text-[#8C6D3B] transition-colors mb-5">
                {icon}
            </div>
            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#2A3445] group-hover:text-[#8C6D3B] transition-colors">
                {title}
            </h2>
            <p className="mt-2.5 text-[#252A32]/78 text-sm sm:text-base leading-relaxed">{description}</p>
        </div>
        <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8C6D3B] group-hover:text-[#2A3445] transition-colors">
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </div>
    </Link>
);

const ScienceClubPage: React.FC = () => {
    const achievements = [
        { title: "SLSMEE", description: "State Level Science, Mathematics & Environment Exhibition achievements.", link: "/achievements/science/slsmee", icon: <FlaskConical className="w-6 h-6" aria-hidden="true" /> },
        { title: "INSPIRE Award MANAK", description: "Recognitions from the national programme for inspiring scientific talent.", link: "/achievements/science/inspire-award", icon: <Lightbulb className="w-6 h-6" aria-hidden="true" /> },
        { title: "National Children's Science Congress", description: "Success stories from the NCSC platform for young scientists.", link: "/achievements/science/ncsc", icon: <Microscope className="w-6 h-6" aria-hidden="true" /> },
        { title: "Science Tours", description: "Educational tours and participation in national science festivals.", link: "/achievements/science/science-tour", icon: <Compass className="w-6 h-6" aria-hidden="true" /> },
        { title: "Incentive Awards", description: "Awards for proficiency in Science & Maths in board exams.", link: "/achievements/science/incentive-awards", icon: <Award className="w-6 h-6" aria-hidden="true" /> },
        { title: "Mathematics Competition", description: "Success in the State-Level Mathematics Competition organized by MMS.", link: "/achievements/science/mathematics-competition", icon: <Sigma className="w-6 h-6" aria-hidden="true" /> },
    ];

    return (
        <PublicPageShell
            eyebrow="STEM Excellence"
            title="Achievements in Science & Mathematics"
            subtitle="Explore our students' remarkable achievements in various science and mathematics competitions and programs."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Science & Maths' },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                    {achievements.map(a => (
                        <SubPageCard key={a.title} icon={a.icon} title={a.title} description={a.description} link={a.link} />
                    ))}
                </div>
                <div className="text-center pt-8 border-t border-[#C5A46D]/40">
                    <Link
                        to="/gallery"
                        state={{ initialPath: ['By Event/Occasion', 'Science Fair'] }}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 bg-[#2A3445] hover:bg-[#2A3445] text-white font-bold text-sm sm:text-base rounded-lg shadow-sm border-b-2 border-[#C5A46D] transition-colors"
                    >
                        <span>View Science Gallery</span>
                        <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </PublicPageShell>
    );
};

export default ScienceClubPage;
