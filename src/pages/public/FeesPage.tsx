import React, { useState, FormEvent, useMemo } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Search, User as LucideUser, CheckCircle2, CreditCard, Loader2 } from 'lucide-react';
import { FeeStructure, Student, FeePayments, NotificationType, User, FeeSet, AdmissionSettings, FeeHead } from '@/types';
import { FEE_SET_GRADES, academicMonths, TERMINAL_EXAMS } from '@/constants';
import { getFeeDetails, formatStudentId } from '@/utils';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

interface FeesPageProps {
    user: User | null;
    feeStructure: FeeStructure;
    admissionSettings: AdmissionSettings;
    students: Student[];
    academicYear: string;
    onUpdateFeePayments: (studentId: string, payments: FeePayments) => Promise<void>;
    addNotification: (message: string, type: NotificationType, title?: string) => void;
}

const TuitionFeeCard: React.FC<{ title: string; grades: string[]; fees: FeeSet }> = ({ title, grades, fees }) => (
    <div className="bg-white border border-[#2A3445]/12 rounded-2xl p-6 sm:p-7 flex flex-col shadow-sm hover:border-[#C5A46D] transition-colors h-full">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B]">
            {grades.join(', ')}
        </p>
        <h3 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#2A3445] pb-4 border-b border-[#2A3445]/10">
            {title}
        </h3>
        <div className="mt-4 space-y-2.5 flex-grow">
            {(fees?.heads || []).map(head => (
                <div
                    key={head.id}
                    className="flex justify-between items-center p-3.5 bg-[#F8F6F0] rounded-lg border border-[#2A3445]/8"
                >
                    <div>
                        <span className="text-[#2A3445] font-semibold text-sm block leading-tight">{head.name}</span>
                        <span className="text-[11px] text-[#252A32]/65 uppercase font-medium tracking-wide">{head.type}</span>
                    </div>
                    <span className="font-tabular font-bold text-lg text-[#2A3445]">&#8377;{head.amount}</span>
                </div>
            ))}
            {(!fees?.heads || fees.heads.length === 0) && (
                <p className="text-[#252A32]/55 italic text-sm">No ongoing fees defined.</p>
            )}
        </div>
    </div>
);

const AdmissionFeeCard: React.FC<{ title: string; oneTime: FeeHead[]; annual: FeeHead[]; highlight?: boolean }> = ({
    title,
    oneTime,
    annual,
    highlight = false,
}) => {
    const totalOneTime = oneTime.reduce((sum, h) => sum + h.amount, 0);
    const totalAnnual = annual.reduce((sum, h) => sum + h.amount, 0);
    return (
        <div
            className={`p-7 sm:p-8 rounded-2xl border shadow-sm flex flex-col h-full ${
                highlight
                    ? 'bg-white border-[#2A3445]/15'
                    : 'bg-white border-[#C5A46D]/60'
            }`}
        >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B] text-center">
                Session Charges
            </p>
            <h3 className="font-serif-editorial mt-2 text-2xl sm:text-3xl font-bold text-[#2A3445] text-center pb-5 border-b border-[#2A3445]/12">
                {title}
            </h3>
            <div className="mt-6 space-y-7 flex-grow">
                <div>
                    <h4 className="text-xs font-bold text-[#8C6D3B] uppercase tracking-[0.16em] mb-3">
                        One-Time Admission &amp; Registration
                    </h4>
                    <div className="space-y-2.5">
                        {oneTime.map(h => (
                            <div key={h.id} className="flex justify-between text-sm items-center">
                                <span className="text-[#252A32]/85 font-medium">{h.name}</span>
                                <span className="font-tabular font-semibold text-[#2A3445]">&#8377;{h.amount}</span>
                            </div>
                        ))}
                        <div className="flex justify-between pt-2.5 border-t border-[#2A3445]/10 font-semibold text-[#252A32]/75 text-xs">
                            <span>One-Time Subtotal</span>
                            <span className="font-tabular">&#8377;{totalOneTime}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="text-xs font-bold text-[#8C6D3B] uppercase tracking-[0.16em] mb-3">
                        Annual / Session Charges
                    </h4>
                    <div className="space-y-2.5">
                        {annual.map(h => (
                            <div key={h.id} className="flex justify-between text-sm items-center">
                                <span className="text-[#252A32]/85 font-medium">{h.name}</span>
                                <span className="font-tabular font-semibold text-[#2A3445]">&#8377;{h.amount}</span>
                            </div>
                        ))}
                        <div className="flex justify-between pt-2.5 border-t border-[#2A3445]/10 font-semibold text-[#252A32]/75 text-xs">
                            <span>Annual Subtotal</span>
                            <span className="font-tabular">&#8377;{totalAnnual}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-5 border-t-2 border-[#C5A46D]">
                <div className="flex justify-between items-baseline">
                    <span className="text-xs font-bold text-[#2A3445]/75 uppercase tracking-[0.14em]">
                        Total Admission Cost
                    </span>
                    <span className="font-serif-editorial font-tabular text-3xl font-bold text-[#2A3445]">
                        &#8377;{totalOneTime + totalAnnual}
                    </span>
                </div>
                <p className="text-xs text-[#252A32]/65 mt-2 italic text-center">
                    Excluding books, uniforms, and monthly tuition.
                </p>
            </div>
        </div>
    );
};

const FeesPage: React.FC<FeesPageProps> = ({
    user,
    feeStructure,
    admissionSettings,
    students,
    academicYear,
    onUpdateFeePayments,
    addNotification,
}) => {
    const [studentIdInput, setStudentIdInput] = useState('');
    const [foundStudent, setFoundStudent] = useState<Student | null>(null);
    const [searchError, setSearchError] = useState('');
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);
    const [selectedMonths, setSelectedMonths] = useState<Record<string, boolean>>({});
    const [selectedExams, setSelectedExams] = useState<Record<string, boolean>>({});
    const [payAdmission, setPayAdmission] = useState(false);

    const feeSet = useMemo(() => {
        if (!foundStudent) return null;
        return getFeeDetails(foundStudent.grade, feeStructure);
    }, [foundStudent, feeStructure]);

    const handleFindStudent = (e: FormEvent) => {
        e.preventDefault();
        setFoundStudent(null);
        setSearchError('');
        setSelectedMonths({});
        setSelectedExams({});
        setPayAdmission(false);
        if (!studentIdInput) {
            setSearchError('Please enter a Student ID.');
            return;
        }
        const student = (students || []).find(
            s => formatStudentId(s, academicYear).toLowerCase() === studentIdInput.toLowerCase()
        );
        if (student) {
            setFoundStudent(student);
        } else {
            setSearchError('No active student found with that ID. Please check and try again.');
        }
    };

    const currentDuesTotal = useMemo(() => {
        if (!foundStudent || !feeSet) return 0;
        let total = 0;
        const heads = feeSet.heads || [];
        if (payAdmission) total += heads.filter(h => h.type === 'one-time').reduce((sum, h) => sum + h.amount, 0);
        const monthlyAmount = heads.filter(h => h.type === 'monthly').reduce((sum, h) => sum + h.amount, 0);
        total += monthlyAmount * Object.values(selectedMonths).filter(Boolean).length;
        const termAmount = heads.filter(h => h.type === 'term').reduce((sum, h) => sum + h.amount, 0);
        total += termAmount * Object.values(selectedExams).filter(Boolean).length;
        return total;
    }, [foundStudent, feeSet, selectedMonths, selectedExams, payAdmission]);

    const displayRazorpay = () => {
        if (!foundStudent || currentDuesTotal <= 0) return;
        setIsProcessingPayment(true);
        const razorpayKey = process.env.VITE_RAZORPAY_KEY_ID;
        if (!razorpayKey || razorpayKey === 'undefined' || !razorpayKey.startsWith('rzp_')) {
            addNotification('Online payment gateway is not configured correctly. Please contact the school administrator.', 'error', 'Configuration Error');
            setIsProcessingPayment(false);
            return;
        }
        const options = {
            key: razorpayKey,
            amount: currentDuesTotal * 100,
            currency: 'INR',
            name: 'Bethel Mission School',
            description: `Fee Payment for ${foundStudent.name}`,
            image: '/assets/school/bms-logo-color.png',
            handler: async () => {
                const existingPayments: FeePayments = foundStudent.feePayments || {
                    admissionFeePaid: false,
                    tuitionFeesPaid: {},
                    examFeesPaid: { terminal1: false, terminal2: false, terminal3: false },
                };
                const newPayments: FeePayments = JSON.parse(JSON.stringify(existingPayments));
                if (payAdmission) newPayments.admissionFeePaid = true;
                Object.keys(selectedMonths).forEach(month => {
                    if (selectedMonths[month]) newPayments.tuitionFeesPaid[month] = true;
                });
                if (selectedExams.terminal1) newPayments.examFeesPaid.terminal1 = true;
                if (selectedExams.terminal2) newPayments.examFeesPaid.terminal2 = true;
                if (selectedExams.terminal3) newPayments.examFeesPaid.terminal3 = true;
                try {
                    await onUpdateFeePayments(foundStudent.id, newPayments);
                    addNotification('Payment successful! Your records have been updated.', 'success', 'Payment Received');
                    setFoundStudent(null);
                    setStudentIdInput('');
                } catch {
                    addNotification('Payment was successful but failed to update records.', 'error', 'Update Failed');
                } finally {
                    setIsProcessingPayment(false);
                }
            },
            prefill: { name: foundStudent.fatherName, contact: foundStudent.contact },
            theme: { color: '#2A3445' },
            modal: { ondismiss: () => setIsProcessingPayment(false) },
        };
        const paymentObject = new (window as any).Razorpay(options);
        paymentObject.on('payment.failed', (response: any) => {
            addNotification(response.error.description, 'error', 'Payment Failed');
            setIsProcessingPayment(false);
        });
        paymentObject.open();
    };

    return (
        <PublicPageShell
            eyebrow="Nursery to Class X · Champhai"
            title={
                <EditableContent
                    id="fees_title"
                    defaultContent="Fee Structure & Online Payment"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="fees_subtitle"
                    defaultContent="Review the fee structure and pay outstanding dues online."
                    type="text"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Admissions', to: '/admissions' },
                { label: 'Fees' },
            ]}
            heroTone="navy"
            heroAlign="left"
        >
            {/* Admission & Re-Admission Charges */}
            <section className="py-14 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        <AdmissionFeeCard
                            title="New Student Admission"
                            oneTime={admissionSettings?.feeStructure?.newStudent?.oneTime || []}
                            annual={admissionSettings?.feeStructure?.newStudent?.annual || []}
                        />
                        <AdmissionFeeCard
                            title="Existing Student Re-Admission"
                            oneTime={admissionSettings?.feeStructure?.existingStudent?.oneTime || []}
                            annual={admissionSettings?.feeStructure?.existingStudent?.annual || []}
                            highlight
                        />
                    </div>
                </div>
            </section>

            {/* Ongoing Tuition & Exam Fees */}
            <section className="py-14 sm:py-16 bg-white border-y border-[#2A3445]/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center mb-10">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                            Recurring Academic Fees
                        </p>
                        <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-[#2A3445]">
                            Tuition &amp; Examination Fees by Section
                        </h2>
                        <div className="mt-4 h-[2px] w-14 bg-[#C5A46D] mx-auto" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <TuitionFeeCard title="Primary Section" grades={FEE_SET_GRADES.set1} fees={feeStructure?.set1} />
                        <TuitionFeeCard title="Middle School" grades={FEE_SET_GRADES.set2} fees={feeStructure?.set2} />
                        <TuitionFeeCard title="High School" grades={FEE_SET_GRADES.set3} fees={feeStructure?.set3} />
                    </div>
                </div>
            </section>

            {/* Online Payment Portal */}
            <section id="payment-portal" className="py-14 sm:py-20 bg-[#2A3445]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="bg-white rounded-2xl border border-[#C5A46D]/45 shadow-xl p-6 sm:p-10 md:p-12">
                        <div className="text-center mb-9">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Secure Collection
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-[#2A3445]">
                                Online Fee Payment
                            </h2>
                            <p className="text-[#252A32]/75 mt-2 text-sm sm:text-base">
                                Quick and secure tuition fee collection.
                            </p>
                        </div>

                        <form onSubmit={handleFindStudent} className="mb-10">
                            <label htmlFor="student-id-input" className="block text-xs font-bold uppercase tracking-[0.16em] text-[#2A3445] mb-2">
                                Enter Student ID
                            </label>
                            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-start">
                                <div className="flex-grow">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                            <Search className="h-4 w-4 text-[#2A3445]/45" aria-hidden="true" />
                                        </div>
                                        <input
                                            id="student-id-input"
                                            type="text"
                                            placeholder="e.g., BMS260101"
                                            value={studentIdInput}
                                            onChange={e => setStudentIdInput(e.target.value.toUpperCase())}
                                            className="w-full pl-10 h-[48px] text-base font-tabular tracking-wider bg-[#F8F6F0] border border-[#2A3445]/25 rounded-lg text-[#2A3445] placeholder-[#252A32]/45 focus:outline-none focus:border-[#2A3445] focus:bg-white"
                                        />
                                    </div>
                                    {searchError && (
                                        <p role="alert" className="text-[#8C6D3B] text-sm mt-2 font-semibold">
                                            {searchError}
                                        </p>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    className="min-h-[48px] px-8 rounded-lg bg-[#2A3445] hover:bg-[#2A3445] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                                >
                                    Find Record
                                </button>
                            </div>
                        </form>

                        {foundStudent && feeSet && (
                            <div className="space-y-8">
                                <div className="p-5 sm:p-6 bg-[#F8F6F0] border border-[#C5A46D]/45 rounded-xl flex flex-col md:flex-row items-center gap-5">
                                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-2 border-[#C5A46D] flex-shrink-0 overflow-hidden">
                                        {foundStudent.photographUrl ? (
                                            <img src={foundStudent.photographUrl} alt={foundStudent.name} className="w-full h-full object-cover object-top" />
                                        ) : (
                                            <LucideUser className="w-9 h-9 text-[#2A3445]/40" aria-hidden="true" />
                                        )}
                                    </div>
                                    <div className="text-center md:text-left flex-grow">
                                        <p className="text-xs font-bold text-[#8C6D3B] uppercase tracking-[0.18em]">
                                            Student Profile
                                        </p>
                                        <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445]">
                                            {foundStudent.name}
                                        </h3>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-1 text-sm text-[#252A32]/80 mt-1">
                                            <span>Class: <strong className="text-[#2A3445]">{foundStudent.grade}</strong></span>
                                            <span>Roll No: <strong className="text-[#2A3445] font-tabular">{foundStudent.rollNo}</strong></span>
                                            <span>Parent: <strong className="text-[#2A3445]">{foundStudent.fatherName}</strong></span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <div className="flex justify-between items-center border-b border-[#2A3445]/12 pb-2.5 mb-4">
                                            <h4 className="font-serif-editorial text-lg font-bold text-[#2A3445]">
                                                Select Months to Pay
                                            </h4>
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D3B]">
                                                Tuition
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2.5">
                                            {academicMonths.map(month => {
                                                const isPaid = foundStudent.feePayments?.tuitionFeesPaid?.[month];
                                                return (
                                                    <label
                                                        key={month}
                                                        className={`flex items-center gap-2 p-2.5 min-h-[44px] rounded-lg border transition-colors cursor-pointer text-sm ${
                                                            isPaid
                                                                ? 'bg-[#F8F6F0] border-[#C5A46D] text-[#8C6D3B]'
                                                                : selectedMonths[month]
                                                                ? 'bg-[#2A3445] text-white border-[#2A3445] font-semibold'
                                                                : 'bg-white border-[#2A3445]/15 text-[#252A32] hover:border-[#C5A46D]'
                                                        }`}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={!!selectedMonths[month] || !!isPaid}
                                                            disabled={!!isPaid}
                                                            onChange={e => setSelectedMonths(prev => ({ ...prev, [month]: e.target.checked }))}
                                                            className="h-4 w-4 accent-[#C5A46D] rounded"
                                                        />
                                                        <span>{month}</span>
                                                        {isPaid && <CheckCircle2 className="w-4 h-4 ml-auto text-[#8C6D3B]" aria-hidden="true" />}
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <div className="flex justify-between items-center border-b border-[#2A3445]/12 pb-2.5 mb-4">
                                                <h4 className="font-serif-editorial text-lg font-bold text-[#2A3445]">
                                                    Examination Fees
                                                </h4>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D3B]">
                                                    Term
                                                </span>
                                            </div>
                                            <div className="space-y-2.5">
                                                {TERMINAL_EXAMS.map(exam => {
                                                    const isPaid = foundStudent.feePayments?.examFeesPaid?.[exam.id as keyof FeePayments['examFeesPaid']];
                                                    return (
                                                        <label
                                                            key={exam.id}
                                                            className={`flex items-center gap-3 p-3 min-h-[48px] rounded-lg border transition-colors cursor-pointer ${
                                                                isPaid
                                                                    ? 'bg-[#F8F6F0] border-[#C5A46D] text-[#8C6D3B]'
                                                                    : selectedExams[exam.id]
                                                                    ? 'bg-[#2A3445] text-white border-[#2A3445]'
                                                                    : 'bg-white border-[#2A3445]/15 text-[#252A32] hover:border-[#C5A46D]'
                                                            }`}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={!!selectedExams[exam.id] || !!isPaid}
                                                                disabled={!!isPaid}
                                                                onChange={e => setSelectedExams(prev => ({ ...prev, [exam.id]: e.target.checked }))}
                                                                className="h-4 w-4 accent-[#C5A46D] rounded"
                                                            />
                                                            <span className="font-semibold text-sm">{exam.name}</span>
                                                            {isPaid && <CheckCircle2 className="w-4 h-4 ml-auto text-[#8C6D3B]" aria-hidden="true" />}
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {feeSet.heads.some(h => h.type === 'one-time') && (
                                            <div>
                                                <div className="flex justify-between items-center border-b border-[#2A3445]/12 pb-2.5 mb-4">
                                                    <h4 className="font-serif-editorial text-lg font-bold text-[#2A3445]">
                                                        Other One-Time Fees
                                                    </h4>
                                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D3B]">
                                                        Annual
                                                    </span>
                                                </div>
                                                {(() => {
                                                    const isPaid = foundStudent.feePayments?.admissionFeePaid;
                                                    return (
                                                        <label
                                                            className={`flex items-center gap-3 p-3 min-h-[48px] rounded-lg border transition-colors cursor-pointer ${
                                                                isPaid
                                                                    ? 'bg-[#F8F6F0] border-[#C5A46D] text-[#8C6D3B]'
                                                                    : payAdmission
                                                                    ? 'bg-[#2A3445] text-white border-[#2A3445]'
                                                                    : 'bg-white border-[#2A3445]/15 text-[#252A32] hover:border-[#C5A46D]'
                                                            }`}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={payAdmission || !!isPaid}
                                                                disabled={!!isPaid}
                                                                onChange={e => setPayAdmission(e.target.checked)}
                                                                className="h-4 w-4 accent-[#C5A46D] rounded"
                                                            />
                                                            <div className="flex flex-col">
                                                                <span className="font-semibold text-sm">Admission &amp; Misc Charges</span>
                                                                <span className="text-[11px] opacity-75">Includes all one-time set fees</span>
                                                            </div>
                                                            {isPaid && <CheckCircle2 className="w-4 h-4 ml-auto text-[#8C6D3B]" aria-hidden="true" />}
                                                        </label>
                                                    );
                                                })()}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-8 border-t border-[#2A3445]/12 pt-8">
                                    {currentDuesTotal > 0 ? (
                                        <div className="max-w-md ml-auto space-y-4">
                                            <div className="flex justify-between items-center p-5 bg-[#F8F6F0] border border-[#C5A46D]/60 rounded-xl">
                                                <span className="text-sm font-bold uppercase tracking-wide text-[#2A3445]">
                                                    Total Payable Amount
                                                </span>
                                                <span className="font-serif-editorial font-tabular text-3xl font-bold text-[#2A3445]">
                                                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(currentDuesTotal)}
                                                </span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={displayRazorpay}
                                                disabled={isProcessingPayment}
                                                className="w-full min-h-[52px] rounded-xl bg-[#C5A46D] hover:bg-[#D3B683] text-[#2A3445] font-bold text-base transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                {isProcessingPayment ? (
                                                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                                                ) : (
                                                    <CreditCard className="w-5 h-5" aria-hidden="true" />
                                                )}
                                                <span>{isProcessingPayment ? 'Processing...' : 'Pay Online Now'}</span>
                                            </button>
                                            <p className="text-center text-xs text-[#252A32]/65 flex items-center justify-center gap-1.5">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6D3B]" aria-hidden="true" />
                                                <span>Payments processed securely via Razorpay</span>
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="text-center p-8 bg-[#F8F6F0] border border-[#C5A46D]/40 rounded-2xl">
                                            <CheckCircle2 className="w-12 h-12 text-[#8C6D3B] mx-auto mb-3" aria-hidden="true" />
                                            <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445]">
                                                All Selected Items Clear
                                            </h3>
                                            <p className="text-[#252A32]/75 text-sm mt-1">
                                                Please select the months or terms you wish to pay for.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {!foundStudent && (
                            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-t border-[#2A3445]/12 pt-9">
                                <div>
                                    <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445] mb-4">
                                        Why pay online?
                                    </h3>
                                    <ul className="space-y-3 text-sm text-[#252A32]/85">
                                        <li className="flex items-center gap-2.5">
                                            <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] flex-shrink-0" aria-hidden="true" />
                                            <span>Instant receipt generation</span>
                                        </li>
                                        <li className="flex items-center gap-2.5">
                                            <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] flex-shrink-0" aria-hidden="true" />
                                            <span>Secure transaction via UPI, Cards, Netbanking</span>
                                        </li>
                                        <li className="flex items-center gap-2.5">
                                            <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] flex-shrink-0" aria-hidden="true" />
                                            <span>No need to visit the school counter</span>
                                        </li>
                                        <li className="flex items-center gap-2.5">
                                            <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] flex-shrink-0" aria-hidden="true" />
                                            <span>Automatic record updates</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-[#F8F6F0] border border-[#C5A46D]/45 p-6 rounded-xl text-center">
                                    <CreditCard className="w-9 h-9 text-[#8C6D3B] mx-auto mb-3" aria-hidden="true" />
                                    <h4 className="font-serif-editorial text-xl font-bold text-[#2A3445]">
                                        Support &amp; Inquiries
                                    </h4>
                                    <p className="text-sm text-[#252A32]/75 mt-1.5">
                                        Having trouble with your student ID or the payment portal?
                                    </p>
                                    <Link
                                        to="/contact"
                                        className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#2A3445] text-white font-semibold text-sm hover:bg-[#2A3445] transition-colors"
                                    >
                                        Contact Office &rarr;
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default FeesPage;
