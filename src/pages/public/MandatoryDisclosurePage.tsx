import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { User } from '@/types';
import { db } from '@/firebaseConfig';
import { DEFAULT_DISCLOSURE_DATA, DisclosureData } from '@/pages/MandatoryDisclosureData';
import PublicPageShell from '@/components/PublicPageShell';

interface MandatoryDisclosurePageProps {
    user: User | null;
}

const QUICK_SECTIONS = [
    { id: 'sec-a', label: 'A. General' },
    { id: 'sec-b', label: 'B. Documents' },
    { id: 'sec-c', label: 'C. Academics' },
    { id: 'sec-d', label: 'D. Teaching Staff' },
    { id: 'sec-e', label: 'E. Non-Teaching' },
    { id: 'sec-f', label: 'F. Infrastructure' },
    { id: 'sec-g', label: 'G. Enrolment' },
    { id: 'sec-h', label: 'H. HSLC Results' },
    { id: 'sec-i', label: 'I. Fees' },
    { id: 'sec-j', label: 'J. Committees' },
];

const SectionHeader: React.FC<{ id: string; code: string; label: string }> = ({ id, code, label }) => (
    <div id={id} className="scroll-mt-24 flex items-baseline gap-3 border-b border-[#2A3445]/15 pb-3 mb-5">
        <span className="font-serif-editorial text-xl font-bold text-[#8C6D3B]">{code}.</span>
        <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#2A3445]">
            {label}
        </h2>
    </div>
);

const DownloadLink: React.FC<{ href?: string }> = ({ href }) =>
    href ? (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[34px] text-xs font-semibold text-[#2A3445] border border-[#C5A46D] bg-[#F8F6F0] hover:bg-[#2A3445] hover:text-[#D3B683] hover:border-[#2A3445] rounded-md px-3 py-1.5 transition-colors whitespace-nowrap"
        >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download</span>
        </a>
    ) : (
        <span className="text-xs text-[#252A32]/45 italic">Not uploaded</span>
    );

const KVTable: React.FC<{ rows: [string, string | undefined][] }> = ({ rows }) => (
    <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden bg-white">
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <tbody>
                    {rows.map(([key, val]) => (
                        <tr
                            key={key}
                            className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/60 transition-colors"
                        >
                            <td className="w-2/5 sm:w-5/12 px-4 sm:px-5 py-3 text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide bg-[#F8F6F0]/75 align-top">
                                {key}
                            </td>
                            <td className="px-4 sm:px-5 py-3 text-[#252A32] font-medium align-top">
                                {val || <span className="text-[#252A32]/35 italic">&mdash;</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const MandatoryDisclosurePage: React.FC<MandatoryDisclosurePageProps> = () => {
    const [data, setData] = useState<DisclosureData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        db.collection('settings').doc('disclosure').get()
            .then(doc => {
                setData(doc.exists ? (doc.data() as DisclosureData) : DEFAULT_DISCLOSURE_DATA);
            })
            .catch(() => setData(DEFAULT_DISCLOSURE_DATA))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-32 bg-[#F8F6F0]">
                <div className="w-8 h-8 border-2 border-[#2A3445] border-t-[#C5A46D] rounded-full animate-spin" />
            </div>
        );
    }

    const d: DisclosureData = {
        ...DEFAULT_DISCLOSURE_DATA,
        ...data,
        lastUpdated: data?.lastUpdated ?? DEFAULT_DISCLOSURE_DATA.lastUpdated,
        general: { ...DEFAULT_DISCLOSURE_DATA.general, ...(data?.general ?? {}) },
        teachingStaff: { ...DEFAULT_DISCLOSURE_DATA.teachingStaff, ...(data?.teachingStaff ?? {}) },
        nonTeachingStaff: { ...DEFAULT_DISCLOSURE_DATA.nonTeachingStaff, ...(data?.nonTeachingStaff ?? {}) },
        infrastructure: { ...DEFAULT_DISCLOSURE_DATA.infrastructure, ...(data?.infrastructure ?? {}) },
        enrolment: {
            rows: data?.enrolment?.rows?.length ? data.enrolment.rows : DEFAULT_DISCLOSURE_DATA.enrolment.rows,
            grandTotal: data?.enrolment?.grandTotal ?? '',
        },
        documents: data?.documents?.length ? data.documents : DEFAULT_DISCLOSURE_DATA.documents,
        academics: data?.academics?.length ? data.academics : DEFAULT_DISCLOSURE_DATA.academics,
        boardResults: data?.boardResults?.length ? data.boardResults : DEFAULT_DISCLOSURE_DATA.boardResults,
        feeStructure: data?.feeStructure?.length ? data.feeStructure : DEFAULT_DISCLOSURE_DATA.feeStructure,
        committees: data?.committees?.length ? data.committees : DEFAULT_DISCLOSURE_DATA.committees,
    };

    return (
        <PublicPageShell
            eyebrow="MBSE Affiliated · Statutory Record"
            title="Mandatory Public Disclosure"
            subtitle={
                <div className="space-y-1">
                    <p className="font-semibold text-white">{d.general.schoolName}</p>
                    <p className="text-sm text-[#F8F6F0]/80">
                        Affiliated to Mizoram Board of School Education (MBSE) &middot; {d.general.address}
                        {d.general.pinCode ? `, ${d.general.pinCode}` : ''}
                    </p>
                </div>
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Mandatory Disclosure' },
            ]}
            heroTone="navy"
            heroAlign="left"
            containerClassName="max-w-5xl"
        >
            <div className="bg-white border-b border-[#2A3445]/10">
                <nav
                    aria-label="Disclosure sections"
                    className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl overflow-x-auto"
                >
                    <ul className="flex items-center gap-1 py-3 min-w-max">
                        {QUICK_SECTIONS.map(sec => (
                            <li key={sec.id}>
                                <a
                                    href={`#${sec.id}`}
                                    className="inline-block px-3 py-1.5 rounded-md text-xs font-semibold text-[#2A3445]/80 hover:text-[#2A3445] hover:bg-[#F8F6F0] transition-colors whitespace-nowrap"
                                >
                                    {sec.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                    <div className="bg-white border border-[#2A3445]/10 rounded-2xl shadow-sm p-6 sm:p-10 md:p-12 space-y-12 text-[#252A32]">

                        <section>
                            <SectionHeader id="sec-a" code="A" label="General Information" />
                            <KVTable rows={[
                                ['Name of the School', d.general.schoolName],
                                ['Affiliation / Recognition No.', d.general.affiliationNo],
                                ['School Code (MBSE)', d.general.schoolCode],
                                ['UDISE Code', d.general.udiseCode],
                                ['Complete Address', d.general.address],
                                ['Village / Town', d.general.town],
                                ['District', d.general.district],
                                ['State', d.general.state],
                                ['PIN Code', d.general.pinCode],
                                ['Principal / Head Teacher Name', d.general.principalName],
                                ['Principal Qualification', d.general.principalQualification],
                                ['School Email ID', d.general.email],
                                ['Website', d.general.website],
                                ['Contact Number', d.general.contactNumber],
                                ['Year of Establishment', d.general.yearEstablished],
                                ['Type of School', d.general.schoolType],
                                ['Classes Offered', d.general.classesOffered],
                                ['Medium of Instruction', d.general.medium],
                                ['Boarding / Day School', d.general.boardingType],
                                ['Management Type', d.general.managementType],
                                ['Minority Institution', d.general.minorityStatus],
                                ['Academic Session Starts', d.general.sessionStart],
                            ]} />
                        </section>

                        <section>
                            <SectionHeader id="sec-b" code="B" label="Documents and Information" />
                            <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-[#F8F6F0] border-b border-[#2A3445]/12">
                                                <th className="w-12 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide">Sl.</th>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide">Document</th>
                                                <th className="w-36 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide">Link</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {d.documents.map((doc, i) => (
                                                <tr key={i} className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/50 transition-colors">
                                                    <td className="px-4 py-3 text-[#252A32]/60 text-xs font-tabular">{i + 1}</td>
                                                    <td className="px-4 py-3 text-[#2A3445] font-medium">{doc.label}</td>
                                                    <td className="px-4 py-3"><DownloadLink href={doc.fileUrl} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <p className="mt-4 rounded-lg border border-[#C5A46D]/45 bg-[#F8F6F0] px-4 py-3 text-xs text-[#252A32] leading-relaxed">
                                <strong className="text-[#2A3445]">Note:</strong> The school has uploaded self-attested copies of the above documents signed by the Chairman / Manager / Secretary and Principal.
                            </p>
                        </section>

                        <section>
                            <SectionHeader id="sec-c" code="C" label="Results and Academics" />
                            <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-[#F8F6F0] border-b border-[#2A3445]/12">
                                                <th className="w-12 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide">Sl.</th>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide">Particulars</th>
                                                <th className="w-36 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide">Link</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {d.academics.map((item, i) => (
                                                <tr key={i} className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/50 transition-colors">
                                                    <td className="px-4 py-3 text-[#252A32]/60 text-xs font-tabular">{i + 1}</td>
                                                    <td className="px-4 py-3 text-[#2A3445] font-medium">{item.label}</td>
                                                    <td className="px-4 py-3"><DownloadLink href={item.fileUrl} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section>
                            <SectionHeader id="sec-d" code="D" label="Staff (Teaching)" />
                            <KVTable rows={[
                                ['Principal', d.teachingStaff.principal],
                                ['Total No. of Teachers', d.teachingStaff.totalTeachers],
                                ['Trained Graduate Teachers (TGT)', d.teachingStaff.tgt],
                                ['Primary / Junior Teachers (PRT)', d.teachingStaff.prt],
                                ['Teacher–Student Ratio', d.teachingStaff.teacherStudentRatio],
                                ['Details of Special Educator', d.teachingStaff.specialEducator],
                                ['Counsellor / Wellness Teacher', d.teachingStaff.counsellor],
                            ]} />
                        </section>

                        <section>
                            <SectionHeader id="sec-e" code="E" label="Staff (Non-Teaching)" />
                            <KVTable rows={[
                                ['Administrative / Office Staff', d.nonTeachingStaff.adminStaff],
                                ['Hostel Wardens (Male)', d.nonTeachingStaff.wardenMale],
                                ['Hostel Wardens (Female)', d.nonTeachingStaff.wardenFemale],
                                ['Peon / Support Staff', d.nonTeachingStaff.supportStaff],
                                ['Watchman / Security', d.nonTeachingStaff.security],
                            ]} />
                        </section>

                        <section>
                            <SectionHeader id="sec-f" code="F" label="School Infrastructure" />
                            <KVTable rows={[
                                ['Total Campus Area (sq. mtr / acres)', d.infrastructure.campusArea],
                                ['No. and Size of Classrooms', d.infrastructure.classrooms],
                                ['No. and Size of Labs incl. Computer', d.infrastructure.labs],
                                ['Library — No. of Books', d.infrastructure.libraryBooks],
                                ['Internet Facility', d.infrastructure.internet],
                                ['Sports / Playground Facility', d.infrastructure.sports],
                                ['Hostel Facility (Boys)', d.infrastructure.hostelBoys],
                                ['Hostel Facility (Girls)', d.infrastructure.hostelGirls],
                                ["No. of Girls' Toilets", d.infrastructure.girlsToilets],
                                ["No. of Boys' Toilets", d.infrastructure.boysToilets],
                                ['Drinking Water Facility', d.infrastructure.drinkingWater],
                                ['Electricity Connection', d.infrastructure.electricity],
                                ['Ramp / Differently Abled Access', d.infrastructure.ramp],
                                ['CCTV Cameras', d.infrastructure.cctv],
                                ['Type of Building', d.infrastructure.buildingType],
                            ]} />
                        </section>

                        <section>
                            <SectionHeader id="sec-g" code="G" label="Student Enrolment" />
                            <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-[#F8F6F0] border-b border-[#2A3445]/12">
                                                <th className="w-12 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase">Sl.</th>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase">Class</th>
                                                <th className="w-24 px-4 py-3 text-center text-xs font-semibold text-[#2A3445]/75 uppercase">Boys</th>
                                                <th className="w-24 px-4 py-3 text-center text-xs font-semibold text-[#2A3445]/75 uppercase">Girls</th>
                                                <th className="w-24 px-4 py-3 text-center text-xs font-semibold text-[#2A3445]/75 uppercase">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {d.enrolment.rows.map((row, i) => (
                                                <tr key={i} className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/50 transition-colors">
                                                    <td className="px-4 py-2.5 text-[#252A32]/60 text-xs font-tabular">{i + 1}</td>
                                                    <td className="px-4 py-2.5 text-[#2A3445] font-medium">{row.className}</td>
                                                    <td className="px-4 py-2.5 text-center text-[#252A32] font-tabular">{row.boys || '—'}</td>
                                                    <td className="px-4 py-2.5 text-center text-[#252A32] font-tabular">{row.girls || '—'}</td>
                                                    <td className="px-4 py-2.5 text-center font-semibold text-[#2A3445] font-tabular">{row.total || '—'}</td>
                                                </tr>
                                            ))}
                                            <tr className="bg-[#2A3445] border-t-2 border-[#C5A46D]">
                                                <td colSpan={4} className="px-4 py-3 text-right font-semibold text-white text-sm">
                                                    Grand Total
                                                </td>
                                                <td className="px-4 py-3 text-center font-bold text-[#D3B683] font-tabular">
                                                    {d.enrolment.grandTotal || '—'}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section>
                            <SectionHeader id="sec-h" code="H" label="HSLC Board Examination Results (Last 3 Years)" />
                            <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-[#F8F6F0] border-b border-[#2A3445]/12">
                                                {['Sl.', 'Year', 'Appeared', 'Passed', 'Pass %', 'Distinction / Merit'].map(h => (
                                                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase whitespace-nowrap">
                                                        {h}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {d.boardResults.map((r, i) => (
                                                <tr key={i} className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/50 transition-colors">
                                                    <td className="px-4 py-3 text-[#252A32]/60 text-xs font-tabular">{i + 1}</td>
                                                    <td className="px-4 py-3 font-semibold text-[#2A3445] font-tabular">{r.year}</td>
                                                    <td className="px-4 py-3 text-[#252A32] font-tabular">{r.appeared || '—'}</td>
                                                    <td className="px-4 py-3 text-[#252A32] font-tabular">{r.passed || '—'}</td>
                                                    <td className="px-4 py-3 text-[#8C6D3B] font-bold font-tabular">{r.passPercent || '—'}</td>
                                                    <td className="px-4 py-3 text-[#252A32]">{r.distinction || '—'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section>
                            <SectionHeader id="sec-i" code="I" label="Fee Structure (Academic Year 2026–27)" />
                            <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-[#F8F6F0] border-b border-[#2A3445]/12">
                                                <th className="w-12 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase">Sl.</th>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase">Fee Head</th>
                                                <th className="w-40 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase">Amount (&#8377;)</th>
                                                <th className="w-44 px-4 py-3 text-left text-xs font-semibold text-[#2A3445]/75 uppercase">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {d.feeStructure.map((fee, i) => (
                                                <tr key={i} className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/50 transition-colors">
                                                    <td className="px-4 py-3 text-[#252A32]/60 text-xs font-tabular">{i + 1}</td>
                                                    <td className="px-4 py-3 text-[#2A3445] font-medium">{fee.head}</td>
                                                    <td className="px-4 py-3 font-semibold text-[#2A3445] font-tabular">{fee.amount || '—'}</td>
                                                    <td className="px-4 py-3 text-[#252A32]/70 text-xs">{fee.remarks || ''}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <p className="mt-4 rounded-lg border border-[#C5A46D]/45 bg-[#F8F6F0] px-4 py-3 text-xs text-[#252A32] leading-relaxed">
                                <strong className="text-[#2A3445]">Note:</strong> Fee once paid is non-refundable. The school does not collect any capitation fee or donation.
                            </p>
                        </section>

                        <section>
                            <SectionHeader id="sec-j" code="J" label="Statutory Committees" />
                            <div className="border border-[#2A3445]/12 rounded-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <tbody>
                                            {d.committees.map((c, i) => (
                                                <tr key={i} className="border-b border-[#2A3445]/8 last:border-0 hover:bg-[#F8F6F0]/50 transition-colors">
                                                    <td className="w-2/5 px-4 sm:px-5 py-3 text-xs font-semibold text-[#2A3445]/75 uppercase tracking-wide bg-[#F8F6F0]/75 align-top">
                                                        {c.name}
                                                    </td>
                                                    <td className="px-4 sm:px-5 py-3 align-top">
                                                        {c.fileUrl
                                                            ? <DownloadLink href={c.fileUrl} />
                                                            : <span className="text-[#252A32] text-sm">{c.details || <span className="text-[#252A32]/35 italic">&mdash;</span>}</span>
                                                        }
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section className="bg-[#F8F6F0] border border-[#C5A46D]/50 rounded-xl p-6 sm:p-8">
                            <h3 className="font-serif-editorial text-xl font-bold text-[#2A3445] mb-3">
                                Declaration
                            </h3>
                            <p className="text-sm text-[#252A32]/85 leading-relaxed">
                                I hereby declare that the information given above and in the enclosed documents is true and correct to the best of my knowledge and belief. I understand that in case any information is found to be false or incorrect, the school shall be liable for action as per the rules and regulations of the Mizoram Board of School Education and the Government of Mizoram.
                            </p>
                            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {["Principal's Signature & Date", "Chairman / Manager's Signature", 'School Seal'].map(label => (
                                    <div key={label}>
                                        <div className="border-t border-[#8C6D3B]/60 pt-2 text-xs text-[#2A3445]/75 font-semibold">
                                            {label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <div className="text-center text-xs text-[#252A32]/65 border-t border-[#2A3445]/12 pt-6">
                            Last updated: {d.lastUpdated} &nbsp;&middot;&nbsp;
                            <a href="https://www.bms04.com" className="text-[#8C6D3B] font-semibold hover:underline">
                                www.bms04.com
                            </a>
                            &nbsp;&middot;&nbsp; Bethel Mission School, Champhai, Mizoram
                        </div>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default MandatoryDisclosurePage;
