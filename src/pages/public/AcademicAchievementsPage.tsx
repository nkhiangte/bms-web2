import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Award, ArrowRight } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { db } from '@/firebaseConfig';
import { HSLCResultSummary } from '@/types';

const { Link } = ReactRouterDOM as any;

const STATIC_HSLC_RESULTS = [
  { year: 2025, appeared: 41, passed: 38, passPercentage: '92.68%', distinction: 9, firstDivision: 15, secondDivision: 13, thirdDivision: 1 },
  { year: 2024, appeared: 37, passed: 36, passPercentage: '97.30%', distinction: 17, firstDivision: 18, secondDivision: 1, thirdDivision: 0 },
  { year: 2023, appeared: 46, passed: 43, passPercentage: '93.48%', distinction: 11, firstDivision: 14, secondDivision: 16, thirdDivision: 2 },
  { year: 2022, appeared: 42, passed: 42, passPercentage: '100%', distinction: 17, firstDivision: 18, secondDivision: 6, thirdDivision: 1 },
  { year: 2021, appeared: 34, passed: 34, passPercentage: '100%', distinction: 21, firstDivision: 13, secondDivision: 0, thirdDivision: 0 },
  { year: 2020, appeared: 38, passed: 37, passPercentage: '97.37%', distinction: 8, firstDivision: 17, secondDivision: 9, thirdDivision: 3 },
  { year: 2019, appeared: 30, passed: 30, passPercentage: '100%', distinction: 14, firstDivision: 11, secondDivision: 5, thirdDivision: 0 },
  { year: 2018, appeared: 33, passed: 33, passPercentage: '100%', distinction: 25, firstDivision: 7, secondDivision: 1, thirdDivision: 0 },
  { year: 2017, appeared: 45, passed: 44, passPercentage: '97.78%', distinction: 17, firstDivision: 22, secondDivision: 5, thirdDivision: 0 },
  { year: 2016, appeared: 21, passed: 21, passPercentage: '100%', distinction: 6, firstDivision: 13, secondDivision: 1, thirdDivision: 1 },
  { year: 2015, appeared: 28, passed: 28, passPercentage: '100%', distinction: 8, firstDivision: 16, secondDivision: 3, thirdDivision: 1 },
  { year: 2014, appeared: 30, passed: 30, passPercentage: '100%', distinction: 3, firstDivision: 15, secondDivision: 6, thirdDivision: 6 },
  { year: 2013, appeared: 20, passed: 20, passPercentage: '100%', distinction: 4, firstDivision: 9, secondDivision: 3, thirdDivision: 4 },
  { year: 2012, appeared: 11, passed: 11, passPercentage: '100%', distinction: 6, firstDivision: 3, secondDivision: 2, thirdDivision: 0 },
  { year: 2011, appeared: 11, passed: 11, passPercentage: '100%', distinction: 0, firstDivision: 4, secondDivision: 4, thirdDivision: 3 },
  { year: 2010, appeared: 10, passed: 10, passPercentage: '100%', distinction: 3, firstDivision: 5, secondDivision: 2, thirdDivision: 0 },
  { year: 2009, appeared: 14, passed: 14, passPercentage: '100%', distinction: 4, firstDivision: 7, secondDivision: 2, thirdDivision: 1 },
  { year: 2008, appeared: 6, passed: 6, passPercentage: '100%', distinction: 2, firstDivision: 3, secondDivision: 1, thirdDivision: 0 },
];

const topRankers = [
    { name: 'Esther Tingbiakmuani', rank: '4th Rank', year: 2023, imgSrc: '/assets/school/esther.jpg' },
    { name: 'Manngaihsangi', rank: '10th Rank', year: 2020, imgSrc: '/assets/school/manngaih.jpg' },
    { name: 'C.L. Kimteii', rank: '10th Rank', year: 2019, imgSrc: '/assets/school/bms-logo-color.png' },
    { name: 'R. Lalrinmawii', rank: '10th Rank', year: 2019, imgSrc: '/assets/school/bms-logo-color.png' },
];

const ResultChart: React.FC<{ results: HSLCResultSummary[] }> = ({ results }) => {
    const reversedResults = [...results].reverse();
    return (
        <section className="rounded-2xl p-6 sm:p-8 bg-[#2A3445] border border-[#C5A46D]/45 shadow-md text-white">
            <div className="text-center mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5A46D]">Multi-Year Trend</p>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold mt-1.5 text-white">
                    HSLC Results Analysis (2008&ndash;{results[0]?.year || 'Present'})
                </h2>
            </div>
            <div className="flex justify-center flex-wrap gap-x-5 gap-y-2 mb-8 text-xs text-[#F8F6F0]/88">
                {[
                    ['bg-[#C5A46D]', 'Distinction'],
                    ['bg-[#F8F6F0]', 'I Division'],
                    ['bg-[#D3B683]/65', 'II Division'],
                    ['bg-[#2C528A]', 'III Division'],
                    ['bg-[#8C6D3B]', 'Failed'],
                ].map(([color, label]) => (
                    <div key={label} className="flex items-center gap-1.5">
                        <div className={`w-3 h-3 rounded-sm ${color}`} aria-hidden="true" />
                        <span>{label}</span>
                    </div>
                ))}
            </div>
            <div className="flex justify-start items-end gap-2 md:gap-3 overflow-x-auto pb-4 px-1 pt-28">
                {reversedResults.map(result => {
                    const failed = result.appeared - result.passed;
                    const segments = [
                        { h: (result.thirdDivision / result.appeared) * 100, color: 'bg-[#2C528A]' },
                        { h: (result.secondDivision / result.appeared) * 100, color: 'bg-[#D3B683]/65' },
                        { h: (result.firstDivision / result.appeared) * 100, color: 'bg-[#F8F6F0]' },
                        { h: (result.distinction / result.appeared) * 100, color: 'bg-[#C5A46D]' },
                    ];
                    let offset = 0;
                    return (
                        <div key={result.year} className="flex flex-col items-center flex-shrink-0 text-center w-12 text-white">
                            <div className="font-tabular font-bold mb-1.5 text-[#D3B683] text-[10px]">{result.passPercentage}</div>
                            <div className="w-full h-56 rounded-t-md relative group bg-[#2A3445] border border-white/10">
                                {segments.map((seg, i) => {
                                    const b = offset;
                                    offset += seg.h;
                                    return seg.h > 0 ? <div key={i} style={{ height: `${seg.h}%`, bottom: `${b}%` }} className={`absolute w-full ${seg.color}`} /> : null;
                                })}
                                {failed > 0 && <div style={{ height: `${(failed / result.appeared) * 100}%`, bottom: `${offset}%` }} className="absolute w-full bg-[#8C6D3B]" />}
                                <div className="absolute bottom-full mb-2 w-40 text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none -translate-x-1/2 left-1/2 z-10 shadow-2xl bg-[#2A3445] border border-[#C5A46D] text-[#F8F6F0]/90">
                                    <div className="font-bold mb-1 text-white font-tabular">{result.year}</div>
                                    <div className="font-tabular">Appeared: {result.appeared}</div>
                                    <div className="font-tabular">Passed: {result.passed}</div>
                                    <hr className="my-1.5 border-white/15" />
                                    <div className="font-tabular text-[#D3B683]">Dist: {result.distinction}</div>
                                    <div className="font-tabular text-white">I Div: {result.firstDivision}</div>
                                    <div className="font-tabular text-white/80">II Div: {result.secondDivision}</div>
                                    {failed > 0 && <div className="font-tabular text-[#C5A46D]">Failed: {failed}</div>}
                                </div>
                            </div>
                            <div className="mt-2 font-tabular font-bold text-[#F8F6F0]/80 text-[11px]">{result.year}</div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

const AcademicAchievementsPage: React.FC = () => {
    const [hslcResults, setHslcResults] = useState<HSLCResultSummary[]>([]);

    useEffect(() => {
        const unsub = db.collection('hslc_results')
            .orderBy('year', 'desc')
            .onSnapshot(snap => {
                const results = snap.docs.map(d => ({ id: d.id, ...d.data() } as HSLCResultSummary));
                const merged = [...results];
                STATIC_HSLC_RESULTS.forEach(sr => {
                    if (!merged.find(m => m.year === sr.year)) {
                        merged.push({ id: `static-${sr.year}`, ...sr } as HSLCResultSummary);
                    }
                });
                setHslcResults(merged.sort((a, b) => b.year - a.year));
            });
        return () => unsub();
    }, []);

    const distinctionYears = hslcResults.filter(r => r.distinction > 0);

    return (
        <PublicPageShell
            eyebrow="MBSE Board Excellence"
            title="Academic Achievements"
            subtitle="A Legacy of MBSE HSLC Board Excellence (2008–Present)"
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Academic' },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-14">
                {/* MBSE Top Ten Rank Holders */}
                <section className="bg-white rounded-2xl border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 shadow-sm">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">
                            <Award className="w-4 h-4" aria-hidden="true" />
                            <span>State Merit Roll</span>
                        </div>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                            MBSE Top Rank Holders
                        </h2>
                        <div className="mt-3 h-[2px] w-14 bg-[#C5A46D] mx-auto" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {topRankers.map(r => (
                            <article key={r.name} className="bg-[#F8F6F0] rounded-xl border border-[#2A3445]/12 overflow-hidden flex flex-col">
                                <div className="aspect-[4/5] w-full overflow-hidden bg-[#2A3445]">
                                    <img
                                        src={r.imgSrc}
                                        alt={r.name}
                                        loading="lazy"
                                        decoding="async"
                                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/bms-logo-color.png'; }}
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                                <div className="p-4 text-center border-t-2 border-t-[#C5A46D]">
                                    <p className="font-serif-editorial font-bold text-base text-[#2A3445]">{r.name}</p>
                                    <p className="text-sm font-bold text-[#8C6D3B] mt-0.5">{r.rank}</p>
                                    <p className="font-tabular text-xs mt-1 text-[#252A32]/60 font-semibold">{r.year}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Stacked Bar Chart */}
                <ResultChart results={hslcResults} />

                {/* Distinguished HSLC Graduates — Year Index */}
                <section className="bg-white rounded-2xl border border-[#2A3445]/12 border-t-4 border-t-[#2A3445] p-6 sm:p-10 shadow-sm">
                    <div className="text-center max-w-2xl mx-auto mb-9">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Roll of Honour by Year</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                            Distinguished HSLC Graduates
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-[#252A32]/75">
                            Students who achieved Distinction in the MBSE HSLC Board Examination
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                        {distinctionYears.map(result => (
                            <Link
                                key={result.year}
                                to={`/achievements/academic/distinction-holders/${result.year}`}
                                className="group flex flex-col items-center justify-center rounded-xl p-4 bg-[#F8F6F0] hover:bg-[#2A3445] border border-[#2A3445]/15 hover:border-[#C5A46D] transition-all"
                            >
                                <span className="font-serif-editorial font-tabular text-2xl font-bold text-[#2A3445] group-hover:text-white transition-colors">
                                    {result.year}
                                </span>
                                <span className="mt-1 text-xs font-bold text-[#8C6D3B] group-hover:text-[#D3B683] transition-colors font-tabular">
                                    {result.distinction} student{result.distinction !== 1 ? 's' : ''}
                                </span>
                                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#2A3445]/65 group-hover:text-white/85 transition-colors">
                                    View <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Detailed HSLC Results Table */}
                <section className="bg-white rounded-2xl border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-10 shadow-sm">
                    <div className="mb-7">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-1.5">Official Ledger</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                            Detailed HSLC Results by Year
                        </h2>
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-[#2A3445]/15">
                        <table className="min-w-full text-sm">
                            <thead className="bg-[#2A3445]">
                                <tr>
                                    {['Year', 'Appeared', 'Passed', 'Pass %', 'Distinction', 'I Div', 'II Div', 'III Div'].map(h => (
                                        <th
                                            key={h}
                                            scope="col"
                                            className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#D3B683] whitespace-nowrap ${
                                                h === 'Year' ? 'text-left' : 'text-center'
                                            }`}
                                        >
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#2A3445]/10">
                                {hslcResults.map((result, i) => (
                                    <tr key={result.year} className={i % 2 === 0 ? 'bg-white hover:bg-[#F8F6F0]' : 'bg-[#F8F6F0]/60 hover:bg-[#F8F6F0]'}>
                                        <td className="px-4 py-3 font-tabular font-bold whitespace-nowrap">
                                            {result.distinction > 0 ? (
                                                <Link
                                                    to={`/achievements/academic/distinction-holders/${result.year}`}
                                                    className="text-[#8C6D3B] hover:text-[#2A3445] hover:underline"
                                                >
                                                    {result.year}
                                                </Link>
                                            ) : (
                                                <span className="text-[#2A3445]">{result.year}</span>
                                            )}
                                        </td>
                                        {[
                                            result.appeared,
                                            result.passed,
                                            result.passPercentage,
                                            result.distinction,
                                            result.firstDivision,
                                            result.secondDivision,
                                            result.thirdDivision,
                                        ].map((v, j) => (
                                            <td
                                                key={j}
                                                className={`px-4 py-3 text-center font-tabular whitespace-nowrap ${
                                                    j === 2
                                                        ? 'text-[#2A3445] font-bold'
                                                        : j === 3
                                                        ? 'text-[#8C6D3B] font-semibold'
                                                        : 'text-[#252A32]/82'
                                                }`}
                                            >
                                                {v}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </PublicPageShell>
    );
};

export default AcademicAchievementsPage;
