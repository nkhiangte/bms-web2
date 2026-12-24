import React, { useState, useEffect, useMemo } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, Home, Edit, Plus, Trash2, RefreshCw, Loader2 } from 'lucide-react';
import { ROUTINE_DAYS, PERIOD_LABELS, PERIOD_TIMES } from '@/constants';
import { ExamRoutine, DailyRoutine, User, ClassRoutine } from '@/types';
import ExamRoutineModal from '@/components/ExamRoutineModal';
import ClassRoutineModal from '@/components/ClassRoutineModal';
import PublicPageShell from '@/components/PublicPageShell';
import { timetableData } from '@/timetableData';

const { Link, useLocation } = ReactRouterDOM as any;

const days = ROUTINE_DAYS;
const periods = PERIOD_LABELS;
const periodTimes = PERIOD_TIMES;

const teacherColors: Record<string, string> = {
    'Isaac': 'bg-[#2A3445] text-white',
    'Lynda': 'bg-[#2A3445] text-[#F8F6F0]',
    'Lalremruati': 'bg-[#F8F6F0] text-[#2A3445]',
    'Judith': 'bg-[#EFE8D6] text-[#2A3445]',
    'Sharon': 'bg-[#2A3445] text-[#D3B683]',
    'Nelson': 'bg-[#C5A46D]/25 text-[#2A3445]',
    'Lalhruaimawii': 'bg-white text-[#2A3445]',
    'PS Lala': 'bg-[#2A3445] text-white',
    'Lala': 'bg-[#2A3445] text-white',
    'Lalrinliani': 'bg-[#2A3445] text-[#F8F6F0]',
    'Lalchhuanawma': 'bg-[#E8E2D2] text-[#2A3445]',
    'Saichhingpuii': 'bg-[#F8F6F0] text-[#252A32]',
    'Malsawmi': 'bg-[#2A3445] text-[#D3B683]',
    'default': 'bg-[#F8F6F0] text-[#2A3445]',
};

const getTeacherColor = (teacher: string | null) => {
    if (!teacher) return teacherColors.default;
    const key = Object.keys(teacherColors).find(k => teacher.includes(k));
    return key ? teacherColors[key] : teacherColors.default;
};

const parseSubject = (subjectString: string) => {
    if (!subjectString) return { subject: '', teacher: null };
    const match = subjectString.match(/(.+?)\s*\((.+?)\)/);
    if (match) return { subject: match[1].trim(), teacher: match[2].trim() };
    return { subject: subjectString.trim(), teacher: null };
};

interface RoutinePageProps {
    examSchedules?: ExamRoutine[];
    classSchedules?: Record<string, DailyRoutine>;
    user?: User | null;
    onSaveExamRoutine?: (routine: Omit<ExamRoutine, 'id'>, id?: string) => Promise<boolean>;
    onDeleteExamRoutine?: (routine: ExamRoutine) => void;
    onUpdateClassRoutine?: (day: string, routine: DailyRoutine) => Promise<void>;
}

const RoutinePage: React.FC<RoutinePageProps> = ({
    examSchedules = [],
    classSchedules = {},
    user,
    onSaveExamRoutine,
    onDeleteExamRoutine,
    onUpdateClassRoutine,
}) => {
    const location = useLocation();
    const parentGradeFilter = location.state?.grade;

    const [activeDay, setActiveDay] = useState(days[0]);
    const [activeTab, setActiveTab] = useState('class');
    const [isExamModalOpen, setIsExamModalOpen] = useState(false);
    const [editingExamRoutine, setEditingExamRoutine] = useState<ExamRoutine | null>(null);
    const [isClassModalOpen, setIsClassModalOpen] = useState(false);
    const [isInitializing, setIsInitializing] = useState(false);

    useEffect(() => {
        if (parentGradeFilter) setActiveTab('class');
    }, [parentGradeFilter]);

    useEffect(() => {
        const today = new Date().getDay();
        const todayKey = days[today - 1];
        if (todayKey) setActiveDay(todayKey);
    }, []);

    const routineForDay: DailyRoutine = useMemo(() => {
        const dailySchedule =
            classSchedules[activeDay] && classSchedules[activeDay].length > 0
                ? classSchedules[activeDay]
                : timetableData[activeDay] || [];

        const cleaned = dailySchedule.filter((cr: ClassRoutine) => cr.class !== 'Class III' && cr.class !== 'III');

        if (user?.role === 'parent' && parentGradeFilter) {
            return cleaned.filter((cr: ClassRoutine) => cr.class === parentGradeFilter);
        }
        return cleaned;
    }, [classSchedules, activeDay, user, parentGradeFilter]);

    const isAdmin = user?.role === 'admin';

    const allTeachers = useMemo(() => {
        const s = new Set<string>();
        Object.values(classSchedules).forEach((dr: any) => {
            if (Array.isArray(dr)) {
                dr.forEach((cr: ClassRoutine) =>
                    cr.periods.forEach(p => {
                        const { teacher } = parseSubject(p.subject);
                        if (teacher) s.add(teacher);
                    })
                );
            }
        });
        return Array.from(s).sort();
    }, [classSchedules]);

    const offTeachersByPeriod = useMemo(() => {
        if (!routineForDay || routineForDay.length === 0) return [];
        return Array.from({ length: periods.length }, (_, i) => {
            const busy = new Set<string>();
            routineForDay.forEach(cr => {
                const { teacher } = parseSubject(cr.periods[i]?.subject);
                if (teacher) busy.add(teacher);
            });
            return allTeachers.filter(t => !busy.has(t));
        });
    }, [allTeachers, routineForDay]);

    const handleInitializeDefaults = async () => {
        if (!onUpdateClassRoutine) return;
        if (!window.confirm('This will overwrite existing class routines with default data. Are you sure?')) return;
        setIsInitializing(true);
        try {
            await Promise.all(Object.entries(timetableData).map(([day, routine]) => onUpdateClassRoutine(day, routine)));
            alert('Class routines initialized successfully.');
        } catch (error) {
            console.error('Initialization failed:', error);
            alert('Failed to initialize routines.');
        } finally {
            setIsInitializing(false);
        }
    };

    const ExamRoutineSection = () => (
        <div className="space-y-10">
            {isAdmin && onSaveExamRoutine && (
                <div className="flex justify-center">
                    <button
                        type="button"
                        onClick={() => {
                            setEditingExamRoutine(null);
                            setIsExamModalOpen(true);
                        }}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2A3445] hover:bg-[#2A3445] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                        <Plus className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                        <span>Add New Exam Routine</span>
                    </button>
                </div>
            )}
            {examSchedules.length === 0 ? (
                <p className="text-center text-[#252A32]/60 italic py-10">No exam schedules available at the moment.</p>
            ) : (
                examSchedules.map(routine => (
                    <div key={routine.id} className="relative group">
                        <div className="flex justify-center items-center gap-3 mb-4">
                            <h2 className="font-serif-editorial text-2xl font-bold text-[#2A3445] text-center">
                                {routine.title}
                            </h2>
                            {isAdmin && (
                                <div className="flex gap-1.5 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingExamRoutine(routine);
                                            setIsExamModalOpen(true);
                                        }}
                                        aria-label={`Edit ${routine.title}`}
                                        className="p-2 text-[#2A3445]/70 hover:bg-[#F8F6F0] rounded-full cursor-pointer"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    {onDeleteExamRoutine && (
                                        <button
                                            type="button"
                                            onClick={() => onDeleteExamRoutine(routine)}
                                            aria-label={`Delete ${routine.title}`}
                                            className="p-2 text-[#8C6D3B] hover:bg-[#F8F6F0] rounded-full cursor-pointer"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="overflow-x-auto border border-[#2A3445]/15 rounded-xl shadow-sm">
                            <table className="min-w-full divide-y divide-[#2A3445]/10">
                                <thead className="bg-[#2A3445]">
                                    <tr>
                                        {['Date', 'Day', 'Morning', 'Afternoon'].map(h => (
                                            <th
                                                key={h}
                                                className="px-4 py-3 text-left text-xs font-semibold text-[#D3B683] uppercase tracking-wider whitespace-nowrap"
                                            >
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-[#2A3445]/10">
                                    {routine.exams.map((exam, i) => (
                                        <tr key={i} className="hover:bg-[#F8F6F0]/70 transition-colors">
                                            <td className="px-4 py-3 whitespace-nowrap text-xs sm:text-sm text-[#252A32]/85 font-tabular">
                                                {exam.date}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-xs sm:text-sm text-[#252A32]/85">
                                                {exam.day}
                                            </td>
                                            <td className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#2A3445] whitespace-normal break-words max-w-[160px] sm:max-w-none">
                                                {exam.morning || '—'}
                                            </td>
                                            <td className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#2A3445] whitespace-normal break-words max-w-[160px] sm:max-w-none">
                                                {exam.afternoon || '—'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))
            )}
        </div>
    );

    const ClassRoutineSection = () => (
        <>
            <div className="mb-6 flex flex-col sm:flex-row flex-wrap justify-center gap-3 items-center">
                <div className="flex flex-wrap justify-center gap-2">
                    {days.map(day => (
                        <button
                            key={day}
                            type="button"
                            onClick={() => setActiveDay(day)}
                            className={`px-4 min-h-[40px] py-1.5 rounded-lg font-semibold text-xs sm:text-sm transition-colors cursor-pointer ${
                                activeDay === day
                                    ? 'bg-[#2A3445] text-[#D3B683] border border-[#2A3445]'
                                    : 'bg-[#F8F6F0] text-[#2A3445] border border-[#2A3445]/15 hover:border-[#C5A46D]'
                            }`}
                        >
                            {day.charAt(0).toUpperCase() + day.slice(1).toLowerCase()}
                        </button>
                    ))}
                </div>
                {isAdmin && onUpdateClassRoutine && (
                    <div className="flex flex-wrap justify-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsClassModalOpen(true)}
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#2A3445]/25 text-xs font-semibold text-[#2A3445] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
                        >
                            <Edit className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Edit {activeDay}</span>
                        </button>
                        <button
                            type="button"
                            onClick={handleInitializeDefaults}
                            disabled={isInitializing}
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#C5A46D] bg-[#F8F6F0] text-[#8C6D3B] hover:bg-[#2A3445] hover:text-[#D3B683] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                        >
                            {isInitializing ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                            ) : (
                                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>Reset to 2026-27 Schedule</span>
                        </button>
                    </div>
                )}
            </div>

            <div className="overflow-x-auto border border-[#2A3445]/15 rounded-xl shadow-sm relative">
                <table className="min-w-full divide-y divide-[#2A3445]/12">
                    <thead className="bg-[#2A3445]">
                        <tr>
                            <th className="sticky left-0 top-0 bg-[#2A3445] z-20 px-4 py-3 text-left text-xs font-semibold text-[#D3B683] uppercase tracking-wider align-middle border-r border-white/15 min-w-[84px]">
                                Class
                            </th>
                            {periodTimes.slice(0, 4).map((time, i) => (
                                <th key={`h${i}`} className="px-3 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider align-middle min-w-[106px]">
                                    <div className="font-bold text-sm">{periods[i]}</div>
                                    <div className="font-medium text-white/65 font-tabular">{time.label}</div>
                                </th>
                            ))}
                            <th className="px-1 py-3 text-center text-xs font-semibold text-[#D3B683] uppercase tracking-wider bg-[#2A3445] align-middle">
                                LUNCH
                            </th>
                            {periodTimes.slice(4, 7).map((time, i) => (
                                <th key={`h${i + 4}`} className="px-3 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider align-middle min-w-[106px]">
                                    <div className="font-bold text-sm">{periods[i + 4]}</div>
                                    <div className="font-medium text-white/65 font-tabular">{time.label}</div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-[#2A3445]/10">
                        {routineForDay.length > 0 ? (
                            routineForDay.map((cr, rowIndex) => (
                                <tr key={cr.class}>
                                    <td className="sticky left-0 z-10 bg-[#2A3445] px-4 py-2.5 font-bold text-[#D3B683] text-center whitespace-nowrap border-r border-white/15 text-sm">
                                        {cr.class}
                                    </td>
                                    {cr.periods.slice(0, 4).map((period, i) => {
                                        const { subject, teacher } = parseSubject(period.subject);
                                        return (
                                            <td key={i} className={`p-2.5 text-center align-top border-l border-[#2A3445]/10 ${getTeacherColor(teacher)}`}>
                                                <div className="font-semibold text-sm">{subject || '-'}</div>
                                                <div className="text-xs font-medium opacity-80">{teacher}</div>
                                            </td>
                                        );
                                    })}
                                    {rowIndex === 0 && (
                                        <td
                                            rowSpan={routineForDay.length + 1}
                                            className="px-1 text-center font-semibold text-[#8C6D3B] uppercase tracking-wider bg-[#F8F6F0] align-middle border-l border-r border-[#2A3445]/12 w-8 p-0 text-xs"
                                        >
                                            <div className="h-full flex items-center justify-center" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                                                LUNCH (12:00 - 01:00 PM)
                                            </div>
                                        </td>
                                    )}
                                    {cr.periods.slice(4, 7).map((period, i) => {
                                        const { subject, teacher } = parseSubject(period.subject);
                                        return (
                                            <td key={i + 4} className={`p-2.5 text-center align-top border-l border-[#2A3445]/10 ${getTeacherColor(teacher)}`}>
                                                <div className="font-semibold text-sm">{subject || '-'}</div>
                                                <div className="text-xs font-medium opacity-80">{teacher}</div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={10} className="text-center py-8 text-[#252A32]/60">
                                    {user ? 'No schedule available for this day.' : 'No schedule available.'}
                                </td>
                            </tr>
                        )}
                        {user?.role !== 'parent' && (
                            <tr className="bg-[#F8F6F0]">
                                <td className="sticky left-0 z-10 bg-[#2A3445] px-4 py-2.5 font-semibold text-[#D3B683] text-center align-middle border-r border-white/15 text-xs">
                                    Off Teachers
                                </td>
                                {offTeachersByPeriod.slice(0, 4).map((t, i) => (
                                    <td key={`off${i}`} className="p-2.5 text-center align-middle border-l border-[#2A3445]/10 text-xs text-[#252A32]/75">
                                        {t.length > 0 ? t.join(', ') : 'None'}
                                    </td>
                                ))}
                                {offTeachersByPeriod.slice(4, 7).map((t, i) => (
                                    <td key={`off${i + 4}`} className="p-2.5 text-center align-middle border-l border-[#2A3445]/10 text-xs text-[#252A32]/75">
                                        {t.length > 0 ? t.join(', ') : 'None'}
                                    </td>
                                ))}
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );

    return (
        <PublicPageShell
            eyebrow="Academic Timetable"
            title="Schedules & Routines"
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Academics', to: '/academics' },
                { label: 'Routine' },
            ]}
            heroTone="navy"
            heroAlign="left"
            containerClassName="max-w-7xl"
        >
            <section className="py-10 sm:py-14 bg-[#F8F6F0]">
                <div className="container mx-auto px-3 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="bg-white border border-[#2A3445]/12 rounded-2xl shadow-sm p-4 sm:p-7 overflow-hidden">
                        <div className="mb-5 flex justify-between items-center">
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

                        <div className="mb-7 flex flex-col sm:flex-row justify-center border-b border-[#2A3445]/12">
                            <button
                                type="button"
                                onClick={() => setActiveTab('class')}
                                className={`px-6 py-3 font-serif-editorial font-bold text-lg transition-colors text-center cursor-pointer ${
                                    activeTab === 'class'
                                        ? 'border-b-2 border-[#C5A46D] text-[#2A3445]'
                                        : 'text-[#252A32]/55 hover:text-[#2A3445]'
                                }`}
                            >
                                Class Routine
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('exam')}
                                className={`px-6 py-3 font-serif-editorial font-bold text-lg transition-colors text-center cursor-pointer ${
                                    activeTab === 'exam'
                                        ? 'border-b-2 border-[#C5A46D] text-[#2A3445]'
                                        : 'text-[#252A32]/55 hover:text-[#2A3445]'
                                }`}
                            >
                                Exam Routine
                            </button>
                        </div>

                        {activeTab === 'class' ? <ClassRoutineSection /> : <ExamRoutineSection />}
                    </div>
                </div>
            </section>

            {isAdmin && onSaveExamRoutine && (
                <ExamRoutineModal
                    isOpen={isExamModalOpen}
                    onClose={() => setIsExamModalOpen(false)}
                    onSave={onSaveExamRoutine}
                    initialData={editingExamRoutine}
                />
            )}
            {isAdmin && onUpdateClassRoutine && (
                <ClassRoutineModal
                    isOpen={isClassModalOpen}
                    onClose={() => setIsClassModalOpen(false)}
                    onSave={async (day, routine) => {
                        await onUpdateClassRoutine(day, routine);
                        setIsClassModalOpen(false);
                    }}
                    day={activeDay}
                    currentRoutine={routineForDay}
                />
            )}
        </PublicPageShell>
    );
};

export default RoutinePage;
