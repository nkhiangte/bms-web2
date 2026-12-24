import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Leaf, Award, FlaskConical, ArrowRight, Compass } from 'lucide-react';
import { User } from '@/types';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

interface StudentLifePageProps { user: User | null; }

const GeneralActivityCard: React.FC<{ id: string; title: string; description: string; link?: string; user: User | null }> = ({ id, title, description, link, user }) => (
    <article className="p-7 bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col h-full">
        <h2 className="font-serif-editorial text-2xl font-bold text-[#2A3445]">
            <EditableContent id={`${id}_title`} defaultContent={title} type="text" user={user} />
        </h2>
        <div className="mt-3 text-[#252A32]/82 flex-grow leading-relaxed">
            <EditableContent id={`${id}_desc`} defaultContent={description} type="textarea" user={user} />
        </div>
        {link && (
            <Link
                to={link}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6D3B] hover:text-[#2A3445] transition-colors self-start"
            >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
        )}
    </article>
);

const ClubSection: React.FC<{ id: string; icon: React.ReactNode; title: string; defaultContent: string; link?: string; user: User | null }> = ({ id, icon, title, defaultContent, link, user }) => (
    <article className="p-6 sm:p-8 bg-white border border-[#2A3445]/12 rounded-xl hover:border-[#C5A46D] shadow-sm transition-colors flex flex-col sm:flex-row gap-5 items-start">
        <div className="w-12 h-12 rounded-lg bg-[#F8F6F0] border border-[#C5A46D]/45 flex items-center justify-center text-[#2A3445] flex-shrink-0">
            {icon}
        </div>
        <div className="flex-grow min-w-0">
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#2A3445]">
                <EditableContent id={`${id}_title`} defaultContent={title} type="text" user={user} />
            </h3>
            <div className="mt-2.5 text-[#252A32]/82 space-y-3 leading-relaxed">
                <EditableContent id={`${id}_content`} defaultContent={defaultContent} type="textarea" user={user} />
            </div>
            {link && (
                <Link
                    to={link}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6D3B] hover:text-[#2A3445] transition-colors"
                >
                    <span>Explore Program</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
            )}
        </div>
    </article>
);

const StudentLifePage: React.FC<StudentLifePageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Holistic Growth"
            title={<EditableContent id="student_life_title" defaultContent="Student Life" type="text" user={user} />}
            subtitle={<EditableContent id="student_life_subtitle" defaultContent="Learning Beyond the Classroom" type="text" user={user} />}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Student Life' },
            ]}
            heroTone="navy"
            heroBackdrop={
                <EditableContent
                    id="student_life_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Student Life"
                />
            }
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-14 sm:space-y-16">
                <section>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <GeneralActivityCard
                            id="sl_sports"
                            title="Sports"
                            description="Football, Basketball, Volleyball, and Athletics programs to promote physical fitness and teamwork."
                            link="/achievements/sports"
                            user={user}
                        />
                        <GeneralActivityCard
                            id="sl_arts"
                            title="Arts & Culture"
                            description="Clubs for music, dance, drama, and visual arts to nurture creativity."
                            link="/arts-culture"
                            user={user}
                        />
                        <GeneralActivityCard
                            id="sl_community"
                            title="Community Service"
                            description="Instilling a sense of social responsibility through various outreach programs."
                            user={user}
                        />
                    </div>
                </section>

                <section className="pt-10 border-t border-[#C5A46D]/40">
                    <div className="max-w-2xl mb-8">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">
                            <Compass className="w-4 h-4" aria-hidden="true" />
                            <span>Co-Curricular Programs</span>
                        </div>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                            <EditableContent id="sl_clubs_heading" defaultContent="Clubs & Societies" type="text" user={user} />
                        </h2>
                    </div>
                    <div className="space-y-5">
                        <ClubSection
                            id="club_eco"
                            icon={<Leaf className="w-6 h-6" aria-hidden="true" />}
                            title="Eco Club"
                            link="/eco-club"
                            user={user}
                            defaultContent="Our Eco Club inspires students to care for the planet through tree plantation drives, clean-up campaigns, waste-reduction projects, and awareness rallies."
                        />
                        <ClubSection
                            id="club_ncc"
                            icon={<Award className="w-6 h-6" aria-hidden="true" />}
                            title="NCC (National Cadet Corps)"
                            link="/ncc"
                            user={user}
                            defaultContent="The NCC program instills discipline, leadership, and a spirit of national service in our students. Cadets participate in training camps, drills, and community activities."
                        />
                        <ClubSection
                            id="club_science"
                            icon={<FlaskConical className="w-6 h-6" aria-hidden="true" />}
                            title="Science Club"
                            link="/achievements/science"
                            user={user}
                            defaultContent="Our Science Club nurtures curiosity, creativity, and innovation. Over the years, it has built a proud record of achievements at district, state, and national platforms."
                        />
                    </div>
                </section>
            </div>
        </PublicPageShell>
    );
};

export default StudentLifePage;
