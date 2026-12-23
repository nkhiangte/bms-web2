import React, { useMemo } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { Staff, Grade, GradeDefinition } from '@/types';
import { formatDateForDisplay } from '@/utils';
import PhotoWithFallback from '@/components/PhotoWithFallback';
import PublicPageShell from '@/components/PublicPageShell';

const { useParams, useNavigate, Link } = ReactRouterDOM as any;

interface PublicStaffDetailPageProps {
    staff: Staff[];
    gradeDefinitions: Record<Grade, GradeDefinition>;
}

const normalize = (val?: string | null) => (val ?? '').toString().trim().toLowerCase();

const DetailItem: React.FC<{ label: string; value?: string | number | null; children?: React.ReactNode }> = ({ label, value, children }) => {
    if (!value && !children) return null;
    return (
        <div className="border-t border-[#142B49]/12 pt-4">
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B]">
                {label}
            </dt>
            <dd className="mt-1.5 text-base font-semibold text-[#142B49]">
                {value || children}
            </dd>
        </div>
    );
};

const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section className="bg-white border border-[#142B49]/10 rounded-xl p-6 sm:p-8 shadow-sm">
        <h2 className="font-serif-editorial text-2xl font-bold text-[#142B49] mb-5">
            {title}
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {children}
        </dl>
    </section>
);

const PublicStaffDetailPage: React.FC<PublicStaffDetailPageProps> = ({ staff, gradeDefinitions }) => {
    const { staffId } = useParams() as { staffId: string };
    const navigate = useNavigate();

    const staffMember = staff.find(s => normalize(s.id) === normalize(staffId));

    React.useEffect(() => {
        if (staffMember) {
            const fullName = `${staffMember.firstName} ${staffMember.lastName}`;
            document.title = `${fullName} (${staffMember.designation}) | Bethel Mission School`;
            const desc = `${fullName}, ${staffMember.designation} at Bethel Mission School, Champhai. Department: ${staffMember.department || 'General'}.`;
            const canonicalUrl = window.location.href;
            const imageUrl = staffMember.photographUrl || 'https://www.bms04.com/assets/school/campus.jpg';

            const upsertMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
                let el = document.head.querySelector(selector) as HTMLMetaElement | null;
                if (!el) {
                    el = document.createElement('meta');
                    el.setAttribute(attrName, attrValue);
                    document.head.appendChild(el);
                }
                el.setAttribute('content', content);
            };

            upsertMeta('meta[name="description"]', 'name', 'description', desc);
            upsertMeta('meta[property="og:title"]', 'property', 'og:title', document.title);
            upsertMeta('meta[property="og:description"]', 'property', 'og:description', desc);
            upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
            upsertMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
            upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', document.title);
            upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
            upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
        }
    }, [staffMember]);

    const assignedClass = useMemo(() => {
        if (!staffMember) return null;
        const entry = Object.entries(gradeDefinitions).find(
            ([, def]: [string, GradeDefinition]) => normalize(def.classTeacherId) === normalize(staffMember.id)
        );
        return entry ? (entry[0] as Grade) : null;
    }, [staffMember, gradeDefinitions]);

    if (!staffMember) {
        return (
            <PublicPageShell
                eyebrow="Faculty Profile"
                title="Staff Member Not Found"
                subtitle="The requested staff profile does not exist."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Faculty', to: '/faculty' },
                    { label: 'Not Found' },
                ]}
                heroTone="ivory"
                heroAlign="center"
                heroChildren={
                    <button
                        type="button"
                        onClick={() => navigate('/faculty')}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#142B49] text-white text-sm font-semibold rounded-lg hover:bg-[#1C3B63] transition-colors cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Return to Faculty</span>
                    </button>
                }
            >
                <div className="py-12" />
            </PublicPageShell>
        );
    }

    const fullName = `${staffMember.firstName} ${staffMember.lastName}`;
    const hasAcademicRole = Boolean(assignedClass);
    const hasProfessionalDetails = Boolean(
        staffMember.department || staffMember.yearsOfExperience !== undefined && staffMember.yearsOfExperience !== null || staffMember.dateOfJoining
    );
    const hasQualifications = Boolean(staffMember.educationalQualification || staffMember.specialization);

    return (
        <div className="bg-[#F8F6F0] min-h-[70vh]">
            <section className="bg-[#142B49] text-white border-b border-[#C5A46D]/40">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10 sm:py-14">
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#D3B683] hover:text-white transition-colors cursor-pointer"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to Faculty</span>
                        </button>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#F8F6F0]/80 hover:text-[#C5A46D] transition-colors"
                        >
                            <Home className="w-4 h-4" aria-hidden="true" />
                            <span>Website Home</span>
                        </Link>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-end">
                        <div className="w-40 h-44 sm:w-44 sm:h-48 rounded-xl border border-[#C5A46D]/60 overflow-hidden bg-[#0E2038] flex-shrink-0 shadow-lg">
                            <PhotoWithFallback
                                src={staffMember.photographUrl}
                                alt={`${staffMember.firstName}'s photograph`}
                            />
                        </div>
                        <div className="text-center md:text-left pb-1">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A46D]">
                                Faculty Profile
                            </p>
                            <h1 className="font-serif-editorial mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                                {fullName}
                            </h1>
                            <div className="mt-4 h-[2px] w-14 bg-[#C5A46D] mx-auto md:mx-0" />
                            <p className="mt-3 text-lg sm:text-xl text-[#D3B683] font-medium">
                                {staffMember.designation}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 sm:py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-6">
                    {hasProfessionalDetails && (
                        <DetailSection title="Professional Details">
                            <DetailItem label="Department" value={staffMember.department} />
                            <DetailItem
                                label="Years of Experience"
                                value={
                                    staffMember.yearsOfExperience !== undefined && staffMember.yearsOfExperience !== null
                                        ? `${staffMember.yearsOfExperience} years`
                                        : undefined
                                }
                            />
                            <DetailItem label="Date of Joining" value={formatDateForDisplay(staffMember.dateOfJoining)} />
                        </DetailSection>
                    )}

                    {hasAcademicRole && (
                        <DetailSection title="Academic Role">
                            <DetailItem label="Class Teacher Of" value={assignedClass} />
                        </DetailSection>
                    )}

                    {hasQualifications && (
                        <DetailSection title="Qualifications">
                            <DetailItem label="Highest Qualification" value={staffMember.educationalQualification} />
                            <DetailItem label="Specialization" value={staffMember.specialization} />
                        </DetailSection>
                    )}
                </div>
            </section>
        </div>
    );
};

export default PublicStaffDetailPage;
