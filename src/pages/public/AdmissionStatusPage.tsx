import React, { useState, FormEvent } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { CheckCircle2, XCircle, Info, ArrowRight, ArrowLeft, Loader2, Search } from 'lucide-react';
import { db } from '@/firebaseConfig';
import { OnlineAdmission, User } from '@/types';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';

const { useNavigate, Link } = ReactRouterDOM as any;

interface AdmissionStatusPageProps {
    user: User | null;
}

const AdmissionStatusPage: React.FC<AdmissionStatusPageProps> = ({ user }) => {
    const [admissionId, setAdmissionId] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [admissionData, setAdmissionData] = useState<OnlineAdmission | null>(null);
    const navigate = useNavigate();

    const handleCheckStatus = async (e: FormEvent) => {
        e.preventDefault();
        if (!admissionId.trim()) {
            setError('Please enter a valid Application Reference ID.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAdmissionData(null);
        try {
            const docRef = db.collection('online_admissions').doc(admissionId.trim());
            const doc = await docRef.get();
            if (doc.exists) {
                setAdmissionData({ id: doc.id, ...doc.data() } as OnlineAdmission);
            } else {
                setError('No application found with this ID. Please check the ID and try again.');
            }
        } catch {
            setError('An error occurred. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };

    const StatusCard: React.FC<{
        status: OnlineAdmission['status'];
        title: string;
        message: string;
        children?: React.ReactNode;
    }> = ({ status, title, message, children }) => {
        const styles = {
            pending: {
                icon: <Info className="w-7 h-7 text-[#8C6D3B] flex-shrink-0 mt-0.5" aria-hidden="true" />,
                box: 'border-[#C5A46D] bg-[#F8F6F0]',
            },
            reviewed: {
                icon: <Info className="w-7 h-7 text-[#142B49] flex-shrink-0 mt-0.5" aria-hidden="true" />,
                box: 'border-[#142B49]/35 bg-[#F8F6F0]',
            },
            approved: {
                icon: <CheckCircle2 className="w-7 h-7 text-[#8C6D3B] flex-shrink-0 mt-0.5" aria-hidden="true" />,
                box: 'border-[#C5A46D] bg-[#F8F6F0]',
            },
            rejected: {
                icon: <XCircle className="w-7 h-7 text-[#252A32]/60 flex-shrink-0 mt-0.5" aria-hidden="true" />,
                box: 'border-[#252A32]/25 bg-white',
            },
        };
        const selectedStyle = styles[status] || styles.pending;
        return (
            <div className={`mt-8 p-6 sm:p-7 border rounded-xl text-left ${selectedStyle.box}`}>
                <div className="flex items-start gap-4">
                    {selectedStyle.icon}
                    <div>
                        <h2 className="font-serif-editorial text-2xl font-bold text-[#142B49]">{title}</h2>
                        <p className="mt-2 text-[#252A32]/85 text-sm sm:text-base leading-relaxed">{message}</p>
                    </div>
                </div>
                {children && <div className="mt-5 pt-5 border-t border-[#142B49]/12">{children}</div>}
            </div>
        );
    };

    return (
        <PublicPageShell
            eyebrow="Nursery – Class X"
            title={
                <EditableContent
                    id="adm_status_title"
                    defaultContent="Check Admission Status"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="adm_status_subtitle"
                    defaultContent="Enter your Application Reference ID to see the current status of your application."
                    type="text"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Admissions', to: '/admissions' },
                { label: 'Application Status' },
            ]}
            heroTone="navy"
            heroAlign="center"
            containerClassName="max-w-3xl"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
                    <div className="bg-white border border-[#142B49]/12 rounded-2xl shadow-sm p-6 sm:p-10">
                        <div className="mb-6">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#142B49] hover:text-[#8C6D3B] transition-colors cursor-pointer"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                <span>Back to Admissions</span>
                            </button>
                        </div>

                        <form onSubmit={handleCheckStatus}>
                            <label htmlFor="admission-id" className="block text-xs font-bold uppercase tracking-[0.16em] text-[#142B49] mb-2">
                                Application Reference ID
                            </label>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="relative flex-grow">
                                    <Search className="w-4 h-4 text-[#142B49]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                                    <input
                                        id="admission-id"
                                        type="text"
                                        value={admissionId}
                                        onChange={e => setAdmissionId(e.target.value)}
                                        className="w-full min-h-[48px] pl-10 pr-4 rounded-lg bg-[#F8F6F0] border border-[#142B49]/25 text-[#142B49] placeholder-[#252A32]/45 focus:outline-none focus:border-[#142B49] focus:bg-white text-sm sm:text-base font-tabular"
                                        placeholder="Enter Application Reference ID"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="min-h-[48px] px-7 rounded-lg bg-[#142B49] hover:bg-[#1C3B63] text-white font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                                    disabled={isLoading}
                                >
                                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> : 'Check Status'}
                                </button>
                            </div>
                            {error && (
                                <p role="alert" className="mt-4 p-3.5 rounded-lg bg-[#F8F6F0] border border-[#C5A46D] text-[#8C6D3B] text-sm font-medium">
                                    {error}
                                </p>
                            )}
                        </form>

                        {admissionData && (
                            <div>
                                {admissionData.paymentStatus === 'paid' ? (
                                    <StatusCard
                                        status="approved"
                                        title="Admission Complete!"
                                        message={`Your admission process for ${admissionData.studentName} is complete, and payment has been received.`}
                                    >
                                        <Link
                                            to={`/admissions/payment/${admissionData.id}`}
                                            state={{ grade: admissionData.admissionGrade, studentName: admissionData.studentName }}
                                            className="w-full min-h-[48px] inline-flex items-center justify-center rounded-lg bg-[#C5A46D] hover:bg-[#D3B683] text-[#142B49] font-semibold text-sm transition-colors"
                                        >
                                            View / Download Receipt
                                        </Link>
                                    </StatusCard>
                                ) : admissionData.status === 'pending' || admissionData.status === 'reviewed' ? (
                                    <StatusCard
                                        status={admissionData.status}
                                        title="Application Under Review"
                                        message="Your application is currently being reviewed by our administration. Please check back later."
                                    />
                                ) : admissionData.status === 'approved' ? (
                                    <StatusCard
                                        status="approved"
                                        title="Congratulations! Your Application is Approved."
                                        message={`You are now eligible to complete the admission process for ${admissionData.admissionGrade}.`}
                                    >
                                        {admissionData.temporaryStudentId ? (
                                            <>
                                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B]">
                                                    Your Temporary Student ID is:
                                                </p>
                                                <p className="font-tabular text-xl font-bold text-[#142B49] bg-white inline-block px-5 py-2.5 rounded-lg mt-2 border border-[#C5A46D]">
                                                    {admissionData.temporaryStudentId}
                                                </p>
                                                <p className="text-sm text-[#252A32]/75 mt-3">
                                                    Please use this ID for future reference and proceed to the payment page.
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        navigate(`/admissions/payment/${admissionData.id}`, {
                                                            state: { grade: admissionData.admissionGrade, studentName: admissionData.studentName },
                                                        })
                                                    }
                                                    className="w-full min-h-[48px] mt-5 rounded-lg bg-[#142B49] hover:bg-[#1C3B63] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                                                >
                                                    <span>Proceed to Payment</span>
                                                    <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                                                </button>
                                            </>
                                        ) : (
                                            <div className="flex items-center gap-2.5 mt-3 text-[#142B49]/80 text-sm">
                                                <Loader2 className="w-4 h-4 animate-spin text-[#8C6D3B]" aria-hidden="true" />
                                                <span>Your Temporary Student ID is being generated. Please refresh in a moment.</span>
                                            </div>
                                        )}
                                    </StatusCard>
                                ) : admissionData.status === 'rejected' ? (
                                    <StatusCard
                                        status="rejected"
                                        title="Application Update"
                                        message="We regret to inform you that we are unable to offer a place at this time. Please contact the school office for more details."
                                    />
                                ) : null}
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-[#142B49]/10 text-sm">
                            <Link to="/admissions" className="text-[#8C6D3B] font-semibold hover:text-[#142B49] transition-colors">
                                &larr; Back to Admission Guidelines
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default AdmissionStatusPage;
