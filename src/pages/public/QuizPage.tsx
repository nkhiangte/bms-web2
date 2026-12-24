import React from 'react';
import { Award, HelpCircle } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const QuizPage: React.FC = () => {
    return (
        <PublicPageShell
            eyebrow="Knowledge & Inquiry"
            title="Quiz Club"
            subtitle="Igniting Minds, Fostering Curiosity"
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Quiz' },
            ]}
            heroTone="navy"
            heroImageSrc="/assets/school/campus.jpg"
            heroImageAlt="Bethel Mission School campus"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-12">
                <section className="max-w-3xl text-base sm:text-lg text-[#252A32]/85 leading-relaxed">
                    <p>The Quiz Club at Bethel Mission School is a vibrant hub for students who have a thirst for knowledge and a competitive spirit. Our mission is to encourage students to look beyond their textbooks, explore the world of general knowledge, and develop critical thinking and quick recall skills.</p>
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <article className="lg:col-span-7 bg-white border border-[#2A3445]/12 border-l-4 border-l-[#C5A46D] rounded-r-xl p-7 sm:p-9 shadow-sm">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">
                            <HelpCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Program Structure</span>
                        </div>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445] mb-5">
                            Our Activities
                        </h2>
                        <ul className="space-y-4 text-[#252A32]/85 leading-relaxed">
                            <li className="pb-3.5 border-b border-[#2A3445]/10">
                                <strong className="text-[#2A3445]">Weekly Quizzes:</strong> Regular informal quizzes on current affairs, science, history, and literature.
                            </li>
                            <li className="pb-3.5 border-b border-[#2A3445]/10">
                                <strong className="text-[#2A3445]">Inter-House Competitions:</strong> Annual quiz competition where students represent their houses.
                            </li>
                            <li className="pb-3.5 border-b border-[#2A3445]/10">
                                <strong className="text-[#2A3445]">Specialized Workshops:</strong> Sessions on effective quizzing techniques and memory skills.
                            </li>
                            <li>
                                <strong className="text-[#2A3445]">External Competitions:</strong> We actively train students for inter-school, district, and state-level quiz competitions.
                            </li>
                        </ul>
                    </article>

                    <aside className="lg:col-span-5 bg-[#2A3445] text-white rounded-xl p-7 sm:p-8 border border-[#C5A46D]/45 shadow-md">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C5A46D] mb-2">
                            <Award className="w-4 h-4" aria-hidden="true" />
                            <span>Honours Roll</span>
                        </div>
                        <h2 className="font-serif-editorial text-2xl font-bold text-white mb-5">
                            Achievements
                        </h2>
                        <ul className="space-y-4 text-sm sm:text-base text-[#F8F6F0]/88 leading-relaxed">
                            <li className="border-l-2 border-[#C5A46D] pl-4">
                                <strong className="text-white">Winners</strong> of the District Level Inter-School Quiz Competition (<span className="font-tabular text-[#D3B683] font-semibold">2023</span>).
                            </li>
                            <li className="border-l-2 border-[#C5A46D] pl-4">
                                <strong className="text-white">Runners-up</strong> at the State Level General Knowledge Olympiad (<span className="font-tabular text-[#D3B683] font-semibold">2022</span>).
                            </li>
                            <li className="border-l-2 border-[#C5A46D] pl-4">
                                Consistent participation in various regional quiz events.
                            </li>
                        </ul>
                    </aside>
                </section>

                <section className="pt-8 border-t border-[#C5A46D]/40">
                    <div className="mb-8">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-1.5">Photographic Record</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                            Club Moments
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                        <figure>
                            <div className="overflow-hidden rounded-xl shadow-sm border border-[#2A3445]/15 bg-[#2A3445]">
                                <img
                                    src="https://i.ibb.co/3zd8xXQ/quiz-1.jpg"
                                    alt="A student concentrating during a quiz"
                                    loading="lazy"
                                    decoding="async"
                                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                    className="w-full h-auto object-cover aspect-video"
                                />
                            </div>
                            <figcaption className="mt-2.5 text-center text-sm text-[#252A32]/75 italic">Deep in thought during a challenging round.</figcaption>
                        </figure>
                        <figure>
                            <div className="overflow-hidden rounded-xl shadow-sm border border-[#2A3445]/15 bg-[#2A3445]">
                                <img
                                    src="https://i.ibb.co/N7B2S8M/quiz-2.jpg"
                                    alt="Students celebrating a quiz victory"
                                    loading="lazy"
                                    decoding="async"
                                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                                    className="w-full h-auto object-cover aspect-video"
                                />
                            </div>
                            <figcaption className="mt-2.5 text-center text-sm text-[#252A32]/75 italic">The thrill of victory after a successful answer.</figcaption>
                        </figure>
                    </div>
                </section>
            </div>
        </PublicPageShell>
    );
};

export default QuizPage;
