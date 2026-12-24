import React, { useMemo } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { BookOpen, ArrowLeft, Home } from 'lucide-react';
import { Syllabus, GradeDefinition, Grade, SyllabusTopic } from '@/types';
import { normalizeSubjectName } from '@/utils';
import PublicPageShell from '@/components/PublicPageShell';

const { useParams, Link } = ReactRouterDOM as any;

interface SyllabusPageProps {
    syllabus: Syllabus[];
    gradeDefinitions: Record<Grade, GradeDefinition>;
}

type SyllabusData = {
    topics: SyllabusTopic[];
    statusCounts: Partial<Record<SyllabusTopic['status'], number>>;
};

const SyllabusPage: React.FC<SyllabusPageProps> = ({ syllabus, gradeDefinitions }) => {
    const { grade } = useParams() as { grade: string };
    const decodedGrade = grade ? (decodeURIComponent(grade) as Grade) : undefined;

    const subjectsForGrade = useMemo(() => {
        if (!decodedGrade) return [];
        return gradeDefinitions[decodedGrade]?.subjects || [];
    }, [decodedGrade, gradeDefinitions]);

    const syllabusBySubject = useMemo<Record<string, SyllabusData>>(() => {
        const gradeSyllabus = syllabus.filter(s => s.grade === decodedGrade);
        const result: Record<string, SyllabusData> = {};
        subjectsForGrade.forEach(subjectDef => {
            const normDefName = normalizeSubjectName(subjectDef.name);
            const subjectSyllabus = gradeSyllabus.find(s => normalizeSubjectName(s.subject) === normDefName);
            const topics = subjectSyllabus?.topics || [];
            const statusCounts = topics.reduce((acc, topic) => {
                acc[topic.status] = (acc[topic.status] || 0) + 1;
                return acc;
            }, {} as Partial<Record<SyllabusTopic['status'], number>>);
            result[subjectDef.name] = { topics, statusCounts };
        });
        return result;
    }, [decodedGrade, syllabus, subjectsForGrade]);

    if (!decodedGrade) {
        return (
            <PublicPageShell
                eyebrow="Academic Session Syllabus"
                title="Invalid Grade"
                subtitle="Please return to the academics page and choose a valid class."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Academics', to: '/academics' },
                ]}
                heroTone="ivory"
                heroAlign="center"
            >
                <div className="py-12" />
            </PublicPageShell>
        );
    }

    return (
        <PublicPageShell
            eyebrow="Academic Session Syllabus"
            title={`Syllabus for ${decodedGrade}`}
            subtitle="Track the curriculum progress for each subject."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Academics', to: '/academics' },
                { label: decodedGrade },
            ]}
            heroTone="navy"
            heroAlign="left"
            containerClassName="max-w-4xl"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="mb-7 flex justify-between items-center">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#2A3445] hover:text-[#8C6D3B] transition-colors cursor-pointer"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back</span>
                        </button>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#252A32]/75 hover:text-[#2A3445] transition-colors"
                        >
                            <Home className="w-4 h-4" aria-hidden="true" />
                            <span>Home</span>
                        </Link>
                    </div>

                    <div className="space-y-6">
                        {Object.entries(syllabusBySubject).map(([subject, data]) => {
                            const { topics, statusCounts } = data as SyllabusData;
                            const totalTopics = topics.length;
                            const completed = statusCounts['Completed'] || 0;
                            const progress = totalTopics > 0 ? Math.round((completed / totalTopics) * 100) : 0;

                            return (
                                <article
                                    key={subject}
                                    className="bg-white border border-[#2A3445]/12 p-6 sm:p-7 rounded-2xl shadow-sm"
                                >
                                    <h2 className="font-serif-editorial text-2xl font-bold text-[#2A3445] flex items-center gap-3">
                                        <BookOpen className="w-5 h-5 text-[#C5A46D] flex-shrink-0" aria-hidden="true" />
                                        <span>{subject}</span>
                                    </h2>
                                    <div className="mt-4">
                                        <div className="flex justify-between items-center text-xs sm:text-sm font-semibold mb-1.5">
                                            <span className="text-[#252A32]/70">Progress</span>
                                            <span className="font-tabular text-[#8C6D3B]">{progress}% Complete</span>
                                        </div>
                                        <div className="w-full bg-[#F8F6F0] rounded-full h-2.5 border border-[#2A3445]/10 overflow-hidden">
                                            <div
                                                className="bg-[#C5A46D] h-2.5 rounded-full transition-all"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                        <div className="font-tabular text-xs text-[#252A32]/60 mt-1.5 text-right">
                                            {completed} of {totalTopics} topics completed
                                        </div>
                                    </div>
                                    <div className="mt-5 space-y-2">
                                        {topics.length > 0 ? (
                                            topics.map((topic, index) => {
                                                const isCompleted = topic.status === 'Completed';
                                                const isInProgress = topic.status === 'In Progress';
                                                const statusColor = isCompleted
                                                    ? 'text-[#8C6D3B]'
                                                    : isInProgress
                                                    ? 'text-[#2A3445]'
                                                    : 'text-[#252A32]/50';
                                                const dotColor = isCompleted
                                                    ? 'bg-[#C5A46D]'
                                                    : isInProgress
                                                    ? 'bg-[#2A3445]'
                                                    : 'bg-[#2A3445]/20';
                                                return (
                                                    <div
                                                        key={index}
                                                        className="flex items-center gap-3 px-3.5 py-2.5 bg-[#F8F6F0] border border-[#2A3445]/8 rounded-lg"
                                                    >
                                                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} />
                                                        <span className="flex-grow text-[#252A32] text-sm">{topic.name}</span>
                                                        <span className={`text-xs font-semibold flex-shrink-0 ${statusColor}`}>
                                                            {topic.status}
                                                        </span>
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <p className="text-[#252A32]/55 italic text-sm">
                                                No topics added for this subject.
                                            </p>
                                        )}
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

export default SyllabusPage;
