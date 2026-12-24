import React from 'react';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface RuleSectionProps {
    number: string;
    title: string;
    id: string;
    defaultContent: string;
    user: User | null;
}

const RuleSection: React.FC<RuleSectionProps> = ({ number, title, id, defaultContent, user }) => (
    <section className="py-7 border-b border-[#2A3445]/10 last:border-b-0 grid grid-cols-1 sm:grid-cols-[3rem_1fr] gap-2 sm:gap-5">
        <div className="font-serif-editorial text-2xl font-bold text-[#C5A46D] leading-none pt-1 font-tabular">
            {number}
        </div>
        <div>
            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#2A3445]">
                <EditableContent id={`${id}_title`} defaultContent={title} type="text" user={user} />
            </h2>
            <div className="mt-3 space-y-3 text-sm sm:text-base text-[#252A32]/85 leading-relaxed">
                <EditableContent id={`${id}_content`} defaultContent={defaultContent} type="textarea" user={user} />
            </div>
        </div>
    </section>
);

interface RulesPageProps {
    user: User | null;
}

const RulesPage: React.FC<RulesPageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Student Code of Conduct"
            title={
                <EditableContent
                    id="rules_main_title"
                    defaultContent="Rules & Regulations"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="rules_intro"
                    defaultContent="The following rules are established to guide students towards discipline, respect, and responsibility. Every student is expected to follow them strictly."
                    type="textarea"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Rules & Regulations' },
            ]}
            heroTone="navy"
            heroAlign="left"
            containerClassName="max-w-4xl"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="bg-white border border-[#2A3445]/10 rounded-2xl shadow-sm px-6 sm:px-10 md:px-12 py-4 sm:py-6">
                        <RuleSection
                            number="01"
                            title="1. School Uniform & Appearance"
                            id="rule_1"
                            user={user}
                            defaultContent={`Students must wear the prescribed school uniform on all school days and official functions.\nUniform must be kept neat, clean, and presentable at all times.\n\n**Hair Regulations:**\n• Boys must maintain short, neat haircuts. Fancy hairstyles or coloring are not allowed.\n• Girls must keep their hair properly tied (braided or ponytail) during school hours.\n\n**Smoking while in school uniform:**\n• 1st instance – Fine of ₹300.\n• 2nd instance – Fine of ₹500.\n• 3rd instance – Direct expulsion.`}
                        />
                        <RuleSection
                            number="02"
                            title="2. Alcohol, Drugs & Intoxication"
                            id="rule_2"
                            user={user}
                            defaultContent="Possession, use, or intoxication of alcohol, drugs, or any banned substance will result in direct expulsion.\nOffenders will not be allowed to re-enroll under any circumstances."
                        />
                        <RuleSection
                            number="03"
                            title="3. Discipline & Conduct"
                            id="rule_3"
                            user={user}
                            defaultContent={`Fighting, bullying, or use of abusive language is strictly prohibited.\n• 1st instance – Warning & counseling.\n• 2nd instance – Suspension (3 days).\n• 3rd instance – Expulsion.\n\nDisrespect towards teachers, staff, or peers will invite serious disciplinary action.\nAny act of vandalism or damage to school property must be paid for, along with additional penalties.`}
                        />
                        <RuleSection
                            number="04"
                            title="4. Attendance & Truancy"
                            id="rule_4"
                            user={user}
                            defaultContent={`Regular attendance is compulsory.\n\n**Truancy will result in:**\n• 1st instance – Warning & parent notification.\n• 2nd instance – Fine of ₹200.\n• 3rd instance – Suspension.\n\nStudents may not leave the school campus during class hours without permission.`}
                        />
                        <RuleSection
                            number="05"
                            title="5. Leave & Absence"
                            id="rule_5"
                            user={user}
                            defaultContent="Leave in advance will not be entertained.\nOn returning after an absence, the parent/guardian must provide a written explanation on the first day back.\nRepeated absence without explanation may lead to suspension and affect promotion."
                        />
                        <RuleSection
                            number="06"
                            title="6. General Expectations"
                            id="rule_6"
                            user={user}
                            defaultContent={`• Students must be punctual and attend all assemblies, classes, and events on time.\n• Mobile phones, music players, or other electronic devices are prohibited unless permitted by the school.\n• Participation in cultural programs, sports, and school functions is expected.\n• Students should avoid any activity that brings disrepute to the school.`}
                        />
                        <RuleSection
                            number="07"
                            title="7. Enforcement & Responsibility"
                            id="rule_7"
                            user={user}
                            defaultContent={`• All disciplinary actions will be recorded in the student's file.\n• Offenders may lose eligibility for examinations, leadership posts, and extracurricular activities.\n• The school reserves the right to update or add rules when necessary.`}
                        />
                    </div>

                    <div className="mt-8 bg-[#2A3445] text-white border border-[#C5A46D]/40 rounded-2xl p-6 sm:p-8">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A46D] mb-2">
                            Acknowledgment
                        </p>
                        <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
                            <EditableContent
                                id="rules_footer_title"
                                defaultContent="Final Note for Parents & Guardians:"
                                type="text"
                                user={user}
                            />
                        </h3>
                        <div className="mt-3 text-sm sm:text-base text-[#F8F6F0]/88 leading-relaxed">
                            <EditableContent
                                id="rules_footer_content"
                                defaultContent="Admission to Bethel Mission School implies full acceptance of these rules. Parents are expected to support the school in ensuring discipline and guiding their children."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default RulesPage;
