import React, { useState, useEffect, FormEvent } from 'react';
import { Download, CheckCircle2, FileText, Phone, GraduationCap } from 'lucide-react';
import { db } from '@/firebaseConfig';
import { WhatsappIcon } from '@/components/Icons';
import PublicPageShell from '@/components/PublicPageShell';
import { GRADES_LIST, DEFAULT_FEE_STRUCTURE, DEFAULT_ADMISSION_SETTINGS, FEE_SET_GRADES } from '@/constants';
import { User, FeeStructure, AdmissionSettings, FeeHead } from '@/types';

interface AdmissionsPageProps {
    user: User | null;
    feeStructure?: FeeStructure;
    admissionSettings?: AdmissionSettings;
}

const WHATSAPP_NUMBER = '919862148342';

const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
    feeStructure = DEFAULT_FEE_STRUCTURE,
    admissionSettings = DEFAULT_ADMISSION_SETTINGS,
}) => {
    const [studentName, setStudentName] = useState('');
    const [applyingClass, setApplyingClass] = useState('');
    const [parentPhone, setParentPhone] = useState('');
    const [formError, setFormError] = useState('');
    const [prospectusUrl, setProspectusUrl] = useState<string | null>(null);

    useEffect(() => {
        db.collection('website_content')
            .doc('about_documents')
            .get()
            .then(doc => {
                if (doc.exists && Array.isArray(doc.data()?.items)) {
                    const items = doc.data()!.items as Array<{ category?: string; title?: string; url?: string }>;
                    const found = items.find(
                        item =>
                            item.url &&
                            (item.category === 'School Prospectus' ||
                                (item.title || '').toLowerCase().includes('prospectus'))
                    );
                    if (found?.url) setProspectusUrl(found.url);
                }
            })
            .catch(() => {});
    }, []);

    const handleDownloadProspectus = () => {
        if (prospectusUrl) {
            const link = document.createElement('a');
            link.href = prospectusUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.download = 'BMS_Champhai_Prospectus_2027.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }

        const prospectusHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Bethel Mission School, Champhai - Admission Prospectus</title>
<style>
  body { font-family: Arial, sans-serif; color: #0B1F3A; max-width: 780px; margin: 32px auto; padding: 24px; line-height: 1.6; }
  .header { background: #0B1F3A; color: #FFFFFF; padding: 24px; border-bottom: 4px solid #C9A84C; text-align: center; }
  .header h1 { margin: 0; font-size: 24px; }
  .motto { color: #DFC06B; font-style: italic; margin: 6px 0 0; }
  h2 { color: #0B1F3A; border-bottom: 2px solid #C9A84C; padding-bottom: 4px; margin-top: 24px; font-size: 18px; }
  ul { padding-left: 20px; }
  .box { background: #F4F7FB; border: 1px solid #C9A84C; padding: 14px; border-radius: 6px; margin-top: 12px; }
</style>
</head>
<body>
  <div class="header">
    <h1>Bethel Mission School, Champhai</h1>
    <p>Nursery to Class X | English Medium | Est. 1996 | MBSE Affiliated</p>
    <p class="motto">"Service to God &amp; Men"</p>
  </div>
  <h2>Classes Offered</h2>
  <p>Nursery, Kindergarten, and Class I to Class X under the Mizoram Board of School Education (MBSE).</p>
  <h2>Documents Required</h2>
  <ul>
    <li>Birth Certificate (mandatory for Nursery &amp; Primary)</li>
    <li>Transfer Certificate &amp; Last Report Card (Class II onwards)</li>
    <li>Passport-Size Photographs (3 copies)</li>
    <li>Aadhaar Card Copy (Student &amp; Parent/Guardian)</li>
  </ul>
  <div class="box">
    <strong>Admissions Contact:</strong><br/>
    Bethel Veng, Champhai, Mizoram - 796321<br/>
    Phone / WhatsApp: +91 9862148342 | Email: bms@bms04.com
  </div>
</body>
</html>`;
        const blob = new Blob([prospectusHtml], { type: 'text/html;charset=utf-8' });
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = 'BMS_Champhai_Prospectus_2027.html';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    };

    const handleWhatsAppSubmit = (e: FormEvent) => {
        e.preventDefault();
        setFormError('');

        if (!studentName.trim()) {
            setFormError('Please enter the student name.');
            return;
        }
        if (!applyingClass) {
            setFormError('Please select the class applying for.');
            return;
        }
        if (!parentPhone.trim()) {
            setFormError('Please enter parent phone number.');
            return;
        }

        const formattedClass = applyingClass.startsWith('Class ') ? applyingClass : `Class ${applyingClass}`;
        const message = [
            `Hello, I want admission for ${formattedClass} at Bethel Mission School`,
            `Student Name: ${studentName.trim()}`,
            `Parent Phone: ${parentPhone.trim()}`,
        ].join('\n');

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const tuitionGroups = [
        { label: 'Pre-Primary & Primary', grades: FEE_SET_GRADES.set1, heads: feeStructure?.set1?.heads || DEFAULT_FEE_STRUCTURE.set1.heads },
        { label: 'Upper Primary & Middle', grades: FEE_SET_GRADES.set2, heads: feeStructure?.set2?.heads || DEFAULT_FEE_STRUCTURE.set2.heads },
        { label: 'High School', grades: FEE_SET_GRADES.set3, heads: feeStructure?.set3?.heads || DEFAULT_FEE_STRUCTURE.set3.heads },
    ];

    const newOneTime: FeeHead[] = admissionSettings?.feeStructure?.newStudent?.oneTime || DEFAULT_ADMISSION_SETTINGS.feeStructure.newStudent.oneTime;
    const newAnnual: FeeHead[] = admissionSettings?.feeStructure?.newStudent?.annual || DEFAULT_ADMISSION_SETTINGS.feeStructure.newStudent.annual;
    const existingOneTime: FeeHead[] = admissionSettings?.feeStructure?.existingStudent?.oneTime || DEFAULT_ADMISSION_SETTINGS.feeStructure.existingStudent.oneTime;
    const existingAnnual: FeeHead[] = admissionSettings?.feeStructure?.existingStudent?.annual || DEFAULT_ADMISSION_SETTINGS.feeStructure.existingStudent.annual;

    const newAdmissionTotal = [...newOneTime, ...newAnnual].reduce((s, h) => s + h.amount, 0);
    const existingAdmissionTotal = [...existingOneTime, ...existingAnnual].reduce((s, h) => s + h.amount, 0);

    const documentsRequired = [
        {
            title: 'Birth Certificate',
            detail: 'Original or attested copy (mandatory for Nursery, Kindergarten & new admissions).',
        },
        {
            title: 'Transfer Certificate (TC) & Report Card',
            detail: 'Previous school TC and latest progress report (for Class II admissions onwards).',
        },
        {
            title: 'Passport-Size Photographs',
            detail: '3 recent color passport-size photographs of the student.',
        },
        {
            title: 'Aadhaar Card Copy',
            detail: 'Copy of Aadhaar card of the student and parent / guardian.',
        },
    ];

    return (
        <PublicPageShell
            eyebrow={`Session ${admissionSettings?.academicYearLabel || '2026-27'} · Nursery to Class X`}
            title="Admissions"
            subtitle="Simple admission process for families across Champhai and Mizoram. Review fee details, keep documents ready, and apply directly on WhatsApp."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Admissions' },
            ]}
            heroTone="navy"
            heroAlign="left"
            heroChildren={
                <button
                    type="button"
                    onClick={handleDownloadProspectus}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-[#C5A46D] hover:bg-[#D3B683] text-[#142B49] font-semibold rounded-lg transition-colors text-sm sm:text-base cursor-pointer"
                >
                    <Download className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>Download Prospectus</span>
                </button>
            }
        >
            {/* Asymmetric Inquiry + Document Checklist */}
            <section className="py-14 sm:py-20 bg-white border-b border-[#142B49]/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        <div className="lg:col-span-7">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Checklist for Parents
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-[#142B49]">
                                Documents Required
                            </h2>
                            <div className="mt-4 h-[2px] w-14 bg-[#C5A46D]" />
                            <ul className="mt-8 divide-y divide-[#142B49]/10">
                                {documentsRequired.map(doc => (
                                    <li key={doc.title} className="py-5 first:pt-0 flex items-start gap-4">
                                        <CheckCircle2 className="w-5 h-5 text-[#8C6D3B] flex-shrink-0 mt-1" aria-hidden="true" />
                                        <div>
                                            <h3 className="font-serif-editorial text-lg font-bold text-[#142B49]">
                                                {doc.title}
                                            </h3>
                                            <p className="text-sm text-[#252A32]/80 mt-1 leading-relaxed">
                                                {doc.detail}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-5 bg-[#F8F6F0] rounded-2xl border border-[#C5A46D]/45 p-6 sm:p-8 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Quick Admission Inquiry
                            </p>
                            <h2 className="font-serif-editorial mt-1.5 text-2xl sm:text-3xl font-bold text-[#142B49]">
                                Apply via WhatsApp
                            </h2>
                            <p className="text-sm text-[#252A32]/80 mt-2 leading-relaxed">
                                Enter 3 simple details below to send your admission request directly to our office.
                            </p>

                            <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
                                <div>
                                    <label htmlFor="adm-student-name" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#142B49] mb-1.5">
                                        Student Name
                                    </label>
                                    <input
                                        id="adm-student-name"
                                        type="text"
                                        value={studentName}
                                        onChange={e => setStudentName(e.target.value)}
                                        placeholder="Enter student full name"
                                        required
                                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-white border border-[#142B49]/20 text-[#252A32] text-sm focus:outline-none focus:border-[#142B49]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="adm-class" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#142B49] mb-1.5">
                                        Class Applying For
                                    </label>
                                    <select
                                        id="adm-class"
                                        value={applyingClass}
                                        onChange={e => setApplyingClass(e.target.value)}
                                        required
                                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-white border border-[#142B49]/20 text-[#252A32] text-sm focus:outline-none focus:border-[#142B49]"
                                    >
                                        <option value="">Select Class (Nursery &ndash; Class X)</option>
                                        {GRADES_LIST.map(grade => (
                                            <option key={grade} value={grade}>
                                                {grade}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="adm-parent-phone" className="block text-xs font-bold uppercase tracking-[0.14em] text-[#142B49] mb-1.5">
                                        Parent Phone Number
                                    </label>
                                    <input
                                        id="adm-parent-phone"
                                        type="tel"
                                        value={parentPhone}
                                        onChange={e => setParentPhone(e.target.value)}
                                        placeholder="e.g. 9862148342"
                                        required
                                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-white border border-[#142B49]/20 text-[#252A32] text-sm font-tabular focus:outline-none focus:border-[#142B49]"
                                    />
                                </div>

                                {formError && (
                                    <p role="alert" className="text-xs font-semibold text-[#8C6D3B] bg-white border border-[#C5A46D] px-3 py-2 rounded-lg">
                                        {formError}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#142B49] hover:bg-[#1C3B63] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                                >
                                    <WhatsappIcon className="w-5 h-5 flex-shrink-0 text-[#C5A46D]" />
                                    <span>Apply on WhatsApp</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fee Structure Tables */}
            <section className="py-14 sm:py-20 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                    <div className="text-center mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                            Transparent Fees
                        </p>
                        <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-[#142B49]">
                            Fee Structure Table
                        </h2>
                        <div className="mt-4 h-[2px] w-14 bg-[#C5A46D] mx-auto" />
                    </div>

                    <div className="bg-white rounded-2xl border border-[#142B49]/12 overflow-hidden shadow-sm mb-8">
                        <div className="bg-[#142B49] text-white px-6 py-4 flex items-center gap-2.5">
                            <GraduationCap className="w-5 h-5 text-[#C5A46D]" aria-hidden="true" />
                            <h3 className="font-serif-editorial text-xl font-bold text-white">
                                Monthly Tuition &amp; Term Examination Fees
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white text-sm">
                                <thead className="bg-[#F8F6F0] border-b border-[#142B49]/12">
                                    <tr>
                                        <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-[#142B49]/75">Section</th>
                                        <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-[#142B49]/75">Classes</th>
                                        <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-[#142B49]/75 whitespace-nowrap">Tuition Fee (Monthly)</th>
                                        <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-[#142B49]/75 whitespace-nowrap">Exam Fee (Per Term)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#142B49]/10">
                                    {tuitionGroups.map(group => {
                                        const monthly = group.heads
                                            .filter(h => h.type === 'monthly')
                                            .reduce((s, h) => s + h.amount, 0);
                                        const term = group.heads
                                            .filter(h => h.type === 'term')
                                            .reduce((s, h) => s + h.amount, 0);
                                        return (
                                            <tr key={group.label} className="hover:bg-[#F8F6F0]/60 transition-colors">
                                                <td className="px-5 py-4 font-semibold text-[#142B49]">{group.label}</td>
                                                <td className="px-5 py-4 text-[#252A32]/80">{group.grades.join(', ')}</td>
                                                <td className="px-5 py-4 text-right font-bold text-[#142B49] font-tabular">
                                                    &#8377;{monthly.toLocaleString('en-IN')}
                                                </td>
                                                <td className="px-5 py-4 text-right font-bold text-[#8C6D3B] font-tabular">
                                                    &#8377;{term.toLocaleString('en-IN')}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#142B49]/12 overflow-hidden shadow-sm">
                        <div className="bg-[#142B49] text-white px-6 py-4 flex items-center gap-2.5">
                            <FileText className="w-5 h-5 text-[#C5A46D]" aria-hidden="true" />
                            <h3 className="font-serif-editorial text-xl font-bold text-white">
                                Session Admission Charges
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white text-sm">
                                <thead className="bg-[#F8F6F0] border-b border-[#142B49]/12">
                                    <tr>
                                        <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-[#142B49]/75">Fee Component</th>
                                        <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-[#142B49]/75">Frequency</th>
                                        <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-[#142B49]/75 whitespace-nowrap">New Admission</th>
                                        <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-[#142B49]/75 whitespace-nowrap">Existing Student</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#142B49]/10">
                                    {newOneTime.map(head => {
                                        const matchExisting = existingOneTime.find(
                                            e => e.id === head.id || e.name.toLowerCase() === head.name.toLowerCase()
                                        );
                                        return (
                                            <tr key={`ot-${head.id}`} className="hover:bg-[#F8F6F0]/60 transition-colors">
                                                <td className="px-5 py-3.5 font-medium text-[#142B49]">{head.name}</td>
                                                <td className="px-5 py-3.5 text-[#252A32]/70 text-xs font-semibold">One-Time</td>
                                                <td className="px-5 py-3.5 text-right font-semibold text-[#142B49] font-tabular">
                                                    &#8377;{head.amount.toLocaleString('en-IN')}
                                                </td>
                                                <td className="px-5 py-3.5 text-right font-semibold text-[#142B49] font-tabular">
                                                    &#8377;{(matchExisting?.amount ?? 0).toLocaleString('en-IN')}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {newAnnual.map(head => {
                                        const matchExisting = existingAnnual.find(
                                            e => e.id === head.id || e.name.toLowerCase() === head.name.toLowerCase()
                                        );
                                        return (
                                            <tr key={`an-${head.id}`} className="hover:bg-[#F8F6F0]/60 transition-colors">
                                                <td className="px-5 py-3.5 font-medium text-[#142B49]">{head.name}</td>
                                                <td className="px-5 py-3.5 text-[#252A32]/70 text-xs font-semibold">Annual</td>
                                                <td className="px-5 py-3.5 text-right font-semibold text-[#142B49] font-tabular">
                                                    &#8377;{head.amount.toLocaleString('en-IN')}
                                                </td>
                                                <td className="px-5 py-3.5 text-right font-semibold text-[#142B49] font-tabular">
                                                    &#8377;{(matchExisting?.amount ?? 0).toLocaleString('en-IN')}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                                <tfoot className="bg-[#F8F6F0] border-t-2 border-[#C5A46D]">
                                    <tr>
                                        <td colSpan={2} className="px-5 py-4 font-bold text-[#142B49]">
                                            Total Admission Cost (Excluding Textbooks &amp; Uniform)
                                        </td>
                                        <td className="px-5 py-4 text-right font-bold text-[#142B49] text-base font-tabular">
                                            &#8377;{newAdmissionTotal.toLocaleString('en-IN')}
                                        </td>
                                        <td className="px-5 py-4 text-right font-bold text-[#8C6D3B] text-base font-tabular">
                                            &#8377;{existingAdmissionTotal.toLocaleString('en-IN')}
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    {/* Prospectus & Office Help Callout */}
                    <div className="mt-12 bg-[#142B49] text-white rounded-2xl border border-[#C5A46D]/45 p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="text-center sm:text-left">
                            <h3 className="font-serif-editorial text-2xl font-bold text-white">
                                Need the School Prospectus or Help?
                            </h3>
                            <p className="text-sm text-[#F8F6F0]/80 mt-1.5">
                                Download our Admission Prospectus or call our Champhai school office.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto flex-shrink-0">
                            <button
                                type="button"
                                onClick={handleDownloadProspectus}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 bg-[#C5A46D] hover:bg-[#D3B683] text-[#142B49] font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                            >
                                <Download className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                <span>Download Prospectus</span>
                            </button>
                            <a
                                href="tel:+919862148342"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 bg-white hover:bg-[#F8F6F0] text-[#142B49] font-semibold text-sm rounded-lg transition-colors font-tabular"
                            >
                                <Phone className="w-4 h-4 flex-shrink-0 text-[#8C6D3B]" aria-hidden="true" />
                                <span>+91 9862148342</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default AdmissionsPage;
