import React, { useEffect, useMemo, useState } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowRight, Award, FlaskConical, GraduationCap, Medal, Trophy, HelpCircle } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { db } from '@/firebaseConfig';
import { HSLCResultSummary } from '@/types';

const { Link } = ReactRouterDOM as any;

interface Achievement {
    id: string;
    title: string;
    description: string;
    year: string;
    category: 'Academic' | 'Sports' | 'Science & Maths' | 'Quiz' | 'Other';
    studentName: string;
    imageUrl?: string;
}

const STATIC_HSLC_SUMMARY: Pick<HSLCResultSummary, 'year' | 'appeared' | 'passed' | 'passPercentage' | 'distinction'>[] = [
    { year: 2025, appeared: 41, passed: 38, passPercentage: '92.68%', distinction: 9 },
    { year: 2024, appeared: 37, passed: 36, passPercentage: '97.30%', distinction: 17 },
    { year: 2023, appeared: 46, passed: 43, passPercentage: '93.48%', distinction: 11 },
    { year: 2022, appeared: 42, passed: 42, passPercentage: '100%', distinction: 17 },
    { year: 2021, appeared: 34, passed: 34, passPercentage: '100%', distinction: 21 },
    { year: 2020, appeared: 38, passed: 37, passPercentage: '97.37%', distinction: 8 },
    { year: 2019, appeared: 30, passed: 30, passPercentage: '100%', distinction: 14 },
    { year: 2018, appeared: 33, passed: 33, passPercentage: '100%', distinction: 25 },
    { year: 2017, appeared: 45, passed: 44, passPercentage: '97.78%', distinction: 17 },
    { year: 2016, appeared: 21, passed: 21, passPercentage: '100%', distinction: 6 },
    { year: 2015, appeared: 28, passed: 28, passPercentage: '100%', distinction: 8 },
    { year: 2014, appeared: 30, passed: 30, passPercentage: '100%', distinction: 3 },
    { year: 2013, appeared: 20, passed: 20, passPercentage: '100%', distinction: 4 },
    { year: 2012, appeared: 11, passed: 11, passPercentage: '100%', distinction: 6 },
    { year: 2011, appeared: 11, passed: 11, passPercentage: '100%', distinction: 0 },
    { year: 2010, appeared: 10, passed: 10, passPercentage: '100%', distinction: 3 },
    { year: 2009, appeared: 14, passed: 14, passPercentage: '100%', distinction: 4 },
    { year: 2008, appeared: 6, passed: 6, passPercentage: '100%', distinction: 2 },
];

const CATEGORY_ORDER = ['Academic', 'Science & Maths', 'Sports', 'Quiz', 'Other'];

const DisciplineCard: React.FC<{
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
}> = ({ icon, title, description, link }) => (
    <Link
        to={link}
        className="group bg-white hover:bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] hover:border-[#C5A46D] rounded-xl p-6 shadow-sm hover:shadow-md flex flex-col justify-between transition-all"
    >
        <div>
            <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 bg-[#F8F6F0] border border-[#C5A46D]/45 text-[#2A3445] group-hover:text-[#8C6D3B] transition-colors">
                {icon}
            </div>
            <h3 className="font-serif-editorial text-xl font-bold mb-2 text-[#2A3445] group-hover:text-[#8C6D3B] transition-colors">
                {title}
            </h3>
            <p className="text-sm leading-relaxed text-[#252A32]/78">{description}</p>
        </div>
        <div className="mt-5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-[#8C6D3B] group-hover:text-[#2A3445] transition-colors">
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </div>
    </Link>
);

const AchievementCard: React.FC<{ item: Achievement }> = ({ item }) => {
    const [imgFailed, setImgFailed] = useState(false);
    const hasValidImage = Boolean(
        item.imageUrl &&
        !imgFailed &&
        !item.imageUrl.includes('placeholder')
    );

    return (
        <article className="bg-white rounded-xl border border-[#2A3445]/12 border-t-2 border-t-[#C5A46D] shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            {hasValidImage && (
                <div className="aspect-[4/3] overflow-hidden bg-[#2A3445] relative">
                    <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                    />
                </div>
            )}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-2.5 text-xs">
                    <span className="font-bold uppercase tracking-[0.12em] text-[#8C6D3B]">
                        {item.category}
                    </span>
                    <span className="font-tabular text-[#2A3445]/65 font-bold">{item.year}</span>
                </div>
                <h3 className="font-serif-editorial font-bold text-[#2A3445] text-lg leading-snug mb-1.5">
                    {item.title}
                </h3>
                {item.studentName && (
                    <p className="text-sm text-[#8C6D3B] font-semibold mb-2">{item.studentName}</p>
                )}
                {item.description && (
                    <p className="text-sm text-[#252A32]/78 leading-relaxed flex-1">{item.description}</p>
                )}
            </div>
        </article>
    );
};

const AchievementsPage: React.FC = () => {
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [hslcResults, setHslcResults] = useState(STATIC_HSLC_SUMMARY);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState<string>('All');

    useEffect(() => {
        const unsub = db.collection('achievements')
            .orderBy('year', 'desc')
            .onSnapshot(
                snap => {
                    setAchievements(snap.docs.map(d => ({ id: d.id, ...d.data() } as Achievement)));
                    setLoading(false);
                },
                err => {
                    console.error('Achievements load error:', err);
                    setLoading(false);
                }
            );
        return () => unsub();
    }, []);

    useEffect(() => {
        const unsub = db.collection('hslc_results')
            .orderBy('year', 'desc')
            .onSnapshot(
                snap => {
                    const live = snap.docs.map(d => d.data() as HSLCResultSummary);
                    const merged = [...live];
                    STATIC_HSLC_SUMMARY.forEach(sr => {
                        if (!merged.some(m => m.year === sr.year)) {
                            merged.push(sr as HSLCResultSummary);
                        }
                    });
                    setHslcResults(merged.sort((a, b) => b.year - a.year));
                },
                () => setHslcResults(STATIC_HSLC_SUMMARY)
            );
        return () => unsub();
    }, []);

    const hslcMetrics = useMemo(() => {
        const totalAppeared = hslcResults.reduce((acc, r) => acc + (Number(r.appeared) || 0), 0);
        const totalPassed = hslcResults.reduce((acc, r) => acc + (Number(r.passed) || 0), 0);
        const totalDistinctions = hslcResults.reduce((acc, r) => acc + (Number(r.distinction) || 0), 0);
        const hundredPercentYears = hslcResults.filter(
            r => r.passPercentage === '100%' || (r.appeared > 0 && r.passed >= r.appeared)
        ).length;
        const overallPassRate = totalAppeared > 0 ? `${((totalPassed / totalAppeared) * 100).toFixed(1)}%` : '98.2%';
        const latestDistinctionYear = hslcResults.find(r => (Number(r.distinction) || 0) > 0)?.year || 2025;

        return {
            totalDistinctions,
            hundredPercentYears,
            overallPassRate,
            latestDistinctionYear,
        };
    }, [hslcResults]);

    const categories = ['All', ...CATEGORY_ORDER.filter(cat =>
        achievements.some(a => a.category === cat)
    )];

    const filtered = activeCategory === 'All'
        ? achievements
        : achievements.filter(a => a.category === activeCategory);

    const grouped = CATEGORY_ORDER.reduce((acc, cat) => {
        const items = achievements.filter(a => a.category === cat);
        if (items.length > 0) acc[cat] = items;
        return acc;
    }, {} as Record<string, Achievement[]>);

    return (
        <PublicPageShell
            eyebrow="Our Students & Legacy"
            title="Achievements"
            subtitle="Led by two decades of MBSE HSLC board excellence and State Merit Rank honours, alongside STEM, sports, and quiz achievements."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements' },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-16 sm:space-y-20">
                {/* Flagship Academic Record + Discipline Cards */}
                <section className="space-y-7">
                    <div className="bg-[#2A3445] border border-[#C5A46D]/60 border-t-4 border-t-[#C5A46D] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md text-white">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-white/15">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5A46D]">
                                    Flagship Record &middot; Mizoram Board of School Education
                                </p>
                                <h2 className="font-serif-editorial mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                                    Academic Achievements &amp; HSLC Distinctions
                                </h2>
                                <p className="mt-3 text-sm sm:text-base text-[#F8F6F0]/82 leading-relaxed">
                                    Explore complete year-by-year MBSE HSLC board performance (2008&ndash;Present), State Top-10 Merit Rankers, and subject distinction honour rolls.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3 flex-shrink-0">
                                <Link
                                    to="/achievements/academic"
                                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#C5A46D] hover:bg-[#D3B683] text-[#2A3445] font-bold text-sm rounded-lg transition-colors whitespace-nowrap"
                                >
                                    <span>Full HSLC Record</span>
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                                <Link
                                    to={`/achievements/academic/distinction-holders/${hslcMetrics.latestDistinctionYear}`}
                                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#2A3445] hover:bg-[#2A3445] border border-[#C5A46D]/55 text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap"
                                >
                                    <span>{hslcMetrics.latestDistinctionYear} Distinctions</span>
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-7">
                            <div className="bg-[#2A3445] border border-white/10 rounded-xl p-4 sm:p-5">
                                <div className="flex items-center justify-between text-[#C5A46D] text-[11px] font-bold uppercase tracking-wider">
                                    <span>Distinctions</span>
                                    <Award className="w-4 h-4" aria-hidden="true" />
                                </div>
                                <p className="mt-2 font-serif-editorial font-tabular text-2xl sm:text-3xl font-bold text-white">
                                    {hslcMetrics.totalDistinctions}
                                </p>
                            </div>
                            <div className="bg-[#2A3445] border border-white/10 rounded-xl p-4 sm:p-5">
                                <div className="flex items-center justify-between text-[#C5A46D] text-[11px] font-bold uppercase tracking-wider">
                                    <span>100% Pass Years</span>
                                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                                </div>
                                <p className="mt-2 font-serif-editorial font-tabular text-2xl sm:text-3xl font-bold text-white">
                                    {hslcMetrics.hundredPercentYears}
                                </p>
                            </div>
                            <div className="bg-[#2A3445] border border-white/10 rounded-xl p-4 sm:p-5">
                                <div className="flex items-center justify-between text-[#C5A46D] text-[11px] font-bold uppercase tracking-wider">
                                    <span>Cumulative Pass</span>
                                    <Medal className="w-4 h-4" aria-hidden="true" />
                                </div>
                                <p className="mt-2 font-serif-editorial font-tabular text-2xl sm:text-3xl font-bold text-[#D3B683]">
                                    {hslcMetrics.overallPassRate}
                                </p>
                            </div>
                            <div className="bg-[#2A3445] border border-white/10 rounded-xl p-4 sm:p-5">
                                <div className="flex items-center justify-between text-[#C5A46D] text-[11px] font-bold uppercase tracking-wider">
                                    <span>State Top-10</span>
                                    <Award className="w-4 h-4" aria-hidden="true" />
                                </div>
                                <p className="mt-2 font-serif-editorial font-tabular text-2xl sm:text-3xl font-bold text-white">
                                    4 Ranks
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#F8F6F0]/78">
                            <span>
                                Featured Merit Rankers: <strong className="text-white">Esther Tingbiakmuani</strong> (4th Rank, 2023) &middot; <strong className="text-white">Manngaihsangi</strong> (10th Rank, 2020)
                            </span>
                            <Link
                                to="/academics#achievements"
                                className="font-semibold text-[#D3B683] hover:text-white transition-colors"
                            >
                                View MBSE Chart on Academics &rarr;
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <DisciplineCard
                            icon={<FlaskConical className="w-5 h-5" aria-hidden="true" />}
                            title="Science & Maths"
                            description="Award-winning STEM projects across INSPIRE MANAK, Science Congresses, and State Mathematics Contests."
                            link="/achievements/science"
                        />
                        <DisciplineCard
                            icon={<Trophy className="w-5 h-5" aria-hidden="true" />}
                            title="Sports Achievements"
                            description="Excellence in athletics, basketball, volleyball, teamwork, and inter-school sportsmanship."
                            link="/achievements/sports"
                        />
                        <DisciplineCard
                            icon={<HelpCircle className="w-5 h-5" aria-hidden="true" />}
                            title="Quiz"
                            description="Knowledge, analytical sharpness, and district/state honours in quiz competitions."
                            link="/achievements/quiz"
                        />
                    </div>
                </section>

                {/* Hall of Fame Archive */}
                <section>
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Recognition Archive</p>
                        <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#2A3445]">Hall of Fame</h2>
                        <div className="mt-3 h-[2px] w-16 bg-[#C5A46D] mx-auto" />
                        <p className="mt-4 text-[#252A32]/78">
                            Celebrating our students&apos; individual and team accomplishments across all disciplines.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-16">
                            <div className="w-9 h-9 border-4 border-[#2A3445]/15 border-t-[#C5A46D] rounded-full animate-spin" />
                        </div>
                    ) : achievements.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-[#C5A46D]/60 text-[#252A32]/70">
                            <p className="font-serif-editorial text-xl font-bold text-[#2A3445]">No achievements added yet.</p>
                            <p className="text-sm mt-1.5">Explore the academic, science, sports, and quiz archives above.</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter achievements by category">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeCategory === cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-semibold border transition-colors ${
                                            activeCategory === cat
                                                ? 'bg-[#2A3445] text-white border-[#2A3445]'
                                                : 'bg-white text-[#2A3445] border-[#2A3445]/20 hover:border-[#C5A46D]'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {activeCategory !== 'All' ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filtered.map(item => (
                                        <AchievementCard key={item.id} item={item} />
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-14">
                                    {Object.entries(grouped).map(([cat, items]) => (
                                        <div key={cat}>
                                            <div className="flex items-center gap-4 mb-6">
                                                <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445]">{cat}</h3>
                                                <div className="flex-1 h-px bg-[#C5A46D]/45" />
                                                <span className="font-tabular text-xs font-bold uppercase tracking-wider text-[#8C6D3B]">
                                                    {items.length} record{items.length !== 1 ? 's' : ''}
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                                {items.map(item => (
                                                    <AchievementCard key={item.id} item={item} />
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </section>
            </div>
        </PublicPageShell>
    );
};

export default AchievementsPage;
