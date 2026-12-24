import React from 'react';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface HistoryPageProps {
    user: User | null;
}

interface TimelineMilestone {
    period: string;
    titleId: string;
    defaultTitle: string;
    contentId: string;
    defaultContent: string;
}

const MILESTONES: TimelineMilestone[] = [
    {
        period: '1996',
        titleId: 'history_foundation_title',
        defaultTitle: 'Foundation and Recognition (1996)',
        contentId: 'history_foundation_content',
        defaultContent: 'The school was established in 1996 by (L) R. Vanhnuaithanga near the PWD complex in Bethel Veng, Champhai. From its inception, it functioned as a private unaided co-educational school.',
    },
    {
        period: '2001',
        titleId: 'history_leadership_title',
        defaultTitle: 'Change in Leadership (2001)',
        contentId: 'history_leadership_content',
        defaultContent: 'In 2001, the proprietorship of the school changed hands, and Mrs. K. Malsawmdawngi became the new principal and owner.',
    },
    {
        period: '2005–2008',
        titleId: 'history_expansion_title',
        defaultTitle: 'Expansion to High School and Relocation (2005–2008)',
        contentId: 'history_expansion_content',
        defaultContent: "The year 2005 brought a major milestone with the introduction of Class VIII, laying the foundation for the school's high school section.",
    },
    {
        period: '2015–Present',
        titleId: 'history_growth_title',
        defaultTitle: 'Infrastructure Growth (2015–Present)',
        contentId: 'history_growth_content',
        defaultContent: 'With student numbers steadily increasing, the administration took active steps to expand infrastructure. In March 2015, construction began to extend the school building.',
    },
    {
        period: 'Legacy',
        titleId: 'history_legacy_title',
        defaultTitle: 'Legacy',
        contentId: 'history_legacy_content',
        defaultContent: 'From its modest beginnings near the PWD complex to its present standing as a recognized private unaided high school, Bethel Mission School has been a cornerstone of education in Champhai for nearly three decades.',
    },
];

const HistoryPage: React.FC<HistoryPageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Since 1996 · Champhai, Mizoram"
            title={
                <EditableContent
                    id="history_title"
                    defaultContent="History of Bethel Mission School"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="history_intro"
                    defaultContent="Bethel Mission School, situated in Bethel Veng, Champhai, Mizoram, is a private unaided co-educational institution that has grown from humble beginnings into a recognized high school with a strong legacy of nurturing young learners."
                    type="textarea"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'History' },
            ]}
            heroTone="navy"
            heroAlign="left"
            heroBackdrop={
                <EditableContent
                    id="history_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Bethel Mission School Campus"
                />
            }
        >
            <section className="py-16 sm:py-20 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                            Chronicle
                        </p>
                        <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-[#2A3445]">
                            Our Journey Through the Years
                        </h2>
                        <div className="mt-4 h-[2px] w-14 bg-[#C5A46D]" />
                    </div>

                    <div className="relative">
                        <div
                            aria-hidden="true"
                            className="absolute left-3 sm:left-[8.75rem] top-2 bottom-2 w-px bg-[#C5A46D]/60"
                        />

                        <ol className="space-y-8 sm:space-y-10">
                            {MILESTONES.map((milestone, index) => (
                                <li
                                    key={milestone.titleId}
                                    className="relative grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-3 sm:gap-10 pl-10 sm:pl-0"
                                >
                                    <div className="sm:text-right sm:pt-5">
                                        <span className="font-serif-editorial text-sm sm:text-base font-bold text-[#8C6D3B] font-tabular">
                                            {milestone.period}
                                        </span>
                                    </div>

                                    <span
                                        aria-hidden="true"
                                        className={`absolute left-[7px] sm:left-[calc(8.75rem-5px)] top-1.5 sm:top-6 w-[11px] h-[11px] rounded-full border-2 border-[#C5A46D] ${
                                            index === MILESTONES.length - 1 ? 'bg-[#C5A46D]' : 'bg-[#F8F6F0]'
                                        }`}
                                    />

                                    <article className="bg-white border border-[#2A3445]/10 rounded-xl p-6 sm:p-7 shadow-sm">
                                        <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#2A3445]">
                                            <EditableContent
                                                id={milestone.titleId}
                                                defaultContent={milestone.defaultTitle}
                                                type="text"
                                                user={user}
                                            />
                                        </h3>
                                        <div className="mt-3 text-sm sm:text-base leading-relaxed text-[#252A32]/85">
                                            <EditableContent
                                                id={milestone.contentId}
                                                defaultContent={milestone.defaultContent}
                                                type="textarea"
                                                user={user}
                                            />
                                        </div>
                                    </article>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default HistoryPage;
