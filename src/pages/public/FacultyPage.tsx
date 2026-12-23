import React, { useMemo, useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import * as XLSX from 'xlsx';
import { FileSpreadsheet, User as LucideUser, ArrowUpRight } from 'lucide-react';
import { Staff, EmploymentStatus, Grade, GradeDefinition, User } from '@/types';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

interface FacultyPageProps {
    staff: Staff[];
    gradeDefinitions: Record<Grade, GradeDefinition>;
    user: User | null;
}

const PhotoWithFallback: React.FC<{ src?: string; alt: string }> = ({ src, alt }) => {
    const [hasError, setHasError] = useState(!src);
    useEffect(() => { setHasError(!src); }, [src]);

    return (
        <div className="relative w-full h-full bg-[#142B49]/8 flex items-center justify-center overflow-hidden">
            {hasError ? (
                <div className="flex items-center justify-center text-[#142B49]/35 w-full h-full">
                    <LucideUser className="w-16 h-16 stroke-[1.25]" aria-hidden="true" />
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    onError={() => setHasError(true)}
                />
            )}
        </div>
    );
};

const FacultyCard: React.FC<{ member: Staff; assignedClass: Grade | null }> = ({ member, assignedClass }) => (
    <Link
        to={`/staff/${member.id}`}
        className="group flex flex-col h-full bg-white border border-[#142B49]/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#C5A46D] transition-all duration-300"
    >
        <div className="aspect-[4/4.2] w-full overflow-hidden border-b border-[#142B49]/8">
            <PhotoWithFallback
                src={member.photographUrl}
                alt={`${member.firstName} ${member.lastName}`}
            />
        </div>
        <div className="p-5 flex flex-col flex-grow">
            <div className="flex items-start justify-between gap-2">
                <h2 className="font-serif-editorial text-xl font-bold text-[#142B49] group-hover:text-[#8C6D3B] transition-colors leading-snug">
                    {member.firstName} {member.lastName}
                </h2>
                <ArrowUpRight
                    className="w-4 h-4 text-[#C5A46D] flex-shrink-0 mt-1 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                />
            </div>
            <p className="mt-1 text-sm font-semibold text-[#8C6D3B]">
                {member.designation}
            </p>
            {assignedClass && (
                <div className="mt-auto pt-4">
                    <p className="pt-3 border-t border-[#142B49]/10 text-xs font-medium text-[#252A32]/75">
                        Class Teacher of <strong className="text-[#142B49] font-semibold">{assignedClass}</strong>
                    </p>
                </div>
            )}
        </div>
    </Link>
);

const FacultyPage: React.FC<FacultyPageProps> = ({ staff, gradeDefinitions, user }) => {
    const [exportNotice, setExportNotice] = useState<string | null>(null);

    const activeTeachingStaff = useMemo(() => {
        return (staff || [])
            .filter(s => s && s.staffType?.toLowerCase() === 'teaching' && s.status?.toLowerCase() === EmploymentStatus.ACTIVE.toLowerCase())
            .sort((a, b) => (a.firstName || '').localeCompare(b.firstName || ''));
    }, [staff]);

    const classTeacherMap = useMemo(() => {
        const map = new Map<string, Grade>();
        if (gradeDefinitions) {
            for (const grade in gradeDefinitions) {
                const def = gradeDefinitions[grade as Grade];
                if (def && def.classTeacherId) map.set(def.classTeacherId, grade as Grade);
            }
        }
        return map;
    }, [gradeDefinitions]);

    const handleDownloadFacultyXlsx = () => {
        if (!activeTeachingStaff || activeTeachingStaff.length === 0) {
            setExportNotice('No faculty records available to download.');
            return;
        }
        setExportNotice(null);

        const headers = [
            'Sl. No.',
            'Teacher Name',
            'Designation',
            'Department',
            'Class Teacher Of',
            'Assigned Subjects',
            'Educational Qualification',
            'Specialization',
            'Years of Experience',
            'Contact Number',
            'Email Address',
        ];

        const rows = activeTeachingStaff.map((member, index) => {
            const assignedClass = classTeacherMap.get(member.id);
            const subjects = (member.assignedSubjects || []).map(s => `${s.grade}: ${s.subject}`).join('; ');
            return [
                index + 1,
                `${member.firstName || ''} ${member.lastName || ''}`.trim(),
                member.designation || 'Teacher',
                member.department || 'Academics',
                assignedClass ? `Class ${assignedClass}` : '—',
                subjects || '—',
                member.educationalQualification || '—',
                member.specialization || '—',
                member.yearsOfExperience ?? '—',
                member.contactNumber || '—',
                member.emailAddress || '—',
            ];
        });

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);

        const colWidths = headers.map((header, colIdx) => {
            let maxLen = header.length;
            for (const row of rows) {
                const cellVal = row[colIdx];
                if (cellVal !== undefined && cellVal !== null) {
                    maxLen = Math.max(maxLen, String(cellVal).length);
                }
            }
            return { wch: Math.min(Math.max(maxLen + 3, 12), 40) };
        });
        ws['!cols'] = colWidths;

        XLSX.utils.book_append_sheet(wb, ws, 'Faculty Directory');
        const today = new Date().toISOString().split('T')[0];
        XLSX.writeFile(wb, `BMS_Faculty_Directory_${today}.xlsx`);
    };

    return (
        <PublicPageShell
            eyebrow="Academic Team"
            title={
                <EditableContent
                    id="faculty_title"
                    defaultContent="Our Esteemed Faculty"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="faculty_subtitle"
                    defaultContent="Meet the dedicated educators shaping the future."
                    type="text"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Faculty' },
            ]}
            heroTone="navy"
            heroAlign="left"
            heroChildren={
                activeTeachingStaff.length > 0 ? (
                    <button
                        type="button"
                        onClick={handleDownloadFacultyXlsx}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#C5A46D] hover:bg-[#D3B683] text-[#142B49] font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                        title="Download Faculty directory as Excel spreadsheet (.xlsx)"
                    >
                        <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                        <span>Download Faculty List (.xlsx)</span>
                    </button>
                ) : undefined
            }
        >
            <section className="py-16 sm:py-20 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    {exportNotice && (
                        <p role="status" className="mb-6 rounded-lg border border-[#C5A46D] bg-white px-4 py-3 text-sm text-[#142B49]">
                            {exportNotice}
                        </p>
                    )}

                    {activeTeachingStaff.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                            {activeTeachingStaff.map(member => {
                                const assignedClass = classTeacherMap.get(member.id) || null;
                                return (
                                    <FacultyCard
                                        key={member.id}
                                        member={member}
                                        assignedClass={assignedClass}
                                    />
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-white border border-dashed border-[#C5A46D]/60 rounded-2xl py-16 px-6 text-center max-w-2xl mx-auto">
                            <LucideUser className="w-10 h-10 mx-auto text-[#8C6D3B]/60" aria-hidden="true" />
                            <h2 className="font-serif-editorial mt-4 text-2xl font-bold text-[#142B49]">
                                Faculty Information Not Available
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-[#252A32]/75">
                                Faculty information is currently being updated. Please check back soon.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicPageShell>
    );
};

export default FacultyPage;
