import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Grade, GradeDefinition } from '@/types';
import { GRADES_LIST } from '@/constants';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

interface CurriculumPageProps {
    gradeDefinitions: Record<Grade, GradeDefinition>;
}

const CurriculumPage: React.FC<CurriculumPageProps> = ({ gradeDefinitions }) => {
    return (
        <PublicPageShell
            eyebrow="Nursery to Class X · MBSE Syllabus"
            title="Our Curriculum"
            subtitle="A comprehensive list of subjects offered from Nursery to Class X, following the syllabus prescribed by the Mizoram Board of School Education (MBSE)."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Academics', to: '/academics' },
                { label: 'Curriculum' },
            ]}
            heroTone="ivory"
            heroAlign="left"
        >
            <section className="py-14 sm:py-20 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {GRADES_LIST.map(grade => {
                            const gradeDef = gradeDefinitions[grade];
                            return (
                                <article
                                    key={grade}
                                    className="bg-white border border-[#2A3445]/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-[#C5A46D] transition-colors"
                                >
                                    <div>
                                        <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#C5A46D]/45">
                                            <h2 className="font-serif-editorial text-2xl font-bold text-[#2A3445]">
                                                {grade}
                                            </h2>
                                            <span className="font-tabular text-xs font-semibold text-[#8C6D3B]">
                                                {gradeDef?.subjects?.length || 0} subjects
                                            </span>
                                        </div>
                                        {Array.isArray(gradeDef?.subjects) && gradeDef.subjects.length > 0 ? (
                                            <ul className="space-y-2">
                                                {gradeDef.subjects.map(subject => (
                                                    <li key={subject.name} className="flex items-center text-[#252A32]/90 text-sm">
                                                        <span className="w-1.5 h-1.5 bg-[#C5A46D] rounded-full mr-3 flex-shrink-0" />
                                                        <span>{subject.name}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-[#252A32]/55 italic text-sm">Curriculum details coming soon.</p>
                                        )}
                                    </div>
                                    <div className="mt-6 pt-3.5 border-t border-[#2A3445]/10">
                                        <Link
                                            to={`/syllabus/${encodeURIComponent(grade)}`}
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2A3445] hover:text-[#8C6D3B] transition-colors"
                                        >
                                            <span>View {grade} Syllabus</span>
                                            <ChevronRight className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default CurriculumPage;
