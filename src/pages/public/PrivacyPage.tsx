import React from 'react';
import { Mail, Phone } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const PrivacyPage: React.FC = () => {
    return (
        <PublicPageShell
            eyebrow="Legal & Compliance"
            title={<span id="privacy-title">Privacy Policy</span>}
            subtitle={<span className="font-tabular font-medium text-[#8C6D3B]">Last Updated: June 18, 2026</span>}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Privacy Policy' },
            ]}
            heroTone="ivory"
            heroAlign="left"
            containerClassName="max-w-4xl"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <article className="bg-white border border-[#142B49]/10 rounded-2xl shadow-sm p-6 sm:p-10 md:p-12 space-y-10 text-[#252A32]/90 leading-relaxed">

                        <section className="space-y-3">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] border-b border-[#142B49]/12 pb-2.5 flex items-baseline gap-2.5">
                                <span className="text-[#8C6D3B]">1.</span>
                                <span>Introduction</span>
                            </h2>
                            <p className="text-sm sm:text-base">
                                Bethel Mission School (&ldquo;BMS&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), located in Champhai, Mizoram, India, operates the BMS School portal website (available at{' '}
                                <a href="https://www.bms04.com/" className="text-[#8C6D3B] font-semibold hover:underline">
                                    https://www.bms04.com/
                                </a>
                                ) and the BMS Mobile Application (&ldquo;Services&rdquo;). Our Services are designed to coordinate academic planning, manage student/parent portals, facilitate admissions, track grades, and streamline school communications.
                            </p>
                            <p className="text-sm sm:text-base">
                                We respect your privacy and are committed to protecting the personal data of our students, parents/guardians, faculty, and administrative staff through compliance with this policy. This Privacy Policy details how we collect, store, utilize, and protect your information.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] border-b border-[#142B49]/12 pb-2.5 flex items-baseline gap-2.5">
                                <span className="text-[#8C6D3B]">2.</span>
                                <span>Information We Collect</span>
                            </h2>
                            <p className="text-sm sm:text-base">
                                We only collect personal information that is relevant and necessary to provide you with secure portal access, legal academic tracking, and clear institutional communications.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                                <div className="p-5 bg-[#F8F6F0] border border-[#142B49]/10 rounded-xl">
                                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B] mb-3">
                                        Student &amp; Parent Information
                                    </h3>
                                    <ul className="list-disc pl-5 text-sm space-y-1.5 text-[#252A32]/85">
                                        <li>Contact details (names, emails, active phone numbers)</li>
                                        <li>Student enrollment status, grade levels, and academic records</li>
                                        <li>Fees payment details and history logs</li>
                                        <li>Voluntary profile pictures for student identification</li>
                                        <li>Hostel occupancy and residential room records</li>
                                    </ul>
                                </div>
                                <div className="p-5 bg-[#F8F6F0] border border-[#142B49]/10 rounded-xl">
                                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B] mb-3">
                                        Admission Applications
                                    </h3>
                                    <ul className="list-disc pl-5 text-sm space-y-1.5 text-[#252A32]/85">
                                        <li>Details submitted through our Online Admission forms</li>
                                        <li>Birth certificate records, family profile particulars, previous school documents</li>
                                        <li>UPI / QR-based payment verification reference IDs</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-3">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] border-b border-[#142B49]/12 pb-2.5 flex items-baseline gap-2.5">
                                <span className="text-[#8C6D3B]">3.</span>
                                <span>How We Use Your Information</span>
                            </h2>
                            <p className="text-sm sm:text-base">
                                All collected personal and academic information is strictly processed for the educational administration of Bethel Mission School. Specifically, we use it to:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-[#252A32]/85">
                                <li>Authenticate logins and protect user accounts (Student, Parent, and Faculty portals)</li>
                                <li>Report and track student grades, test performance, and exam routine listings</li>
                                <li>Record and monitor daily classroom or hostel attendance parameters</li>
                                <li>Notify parents regarding homework details, emergency alerts, or general notices</li>
                                <li>Assess, verify, and complete submitted online admission application processes</li>
                                <li>Store necessary historical student TC (Transfer Certificate) and service records</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] border-b border-[#142B49]/12 pb-2.5 flex items-baseline gap-2.5">
                                <span className="text-[#8C6D3B]">4.</span>
                                <span>Data Security &amp; Storage</span>
                            </h2>
                            <p className="text-sm sm:text-base">
                                Building a secure environment for student information is our utmost concern.
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-[#252A32]/85">
                                <li>
                                    <strong className="text-[#142B49]">Cloud Architecture:</strong> All data is securely stored on Google Firebase Firestore database infrastructure. Every critical database query is guarded by rigid end-to-end firestore rules to prevent unintended, unauthorized client access.
                                </li>
                                <li>
                                    <strong className="text-[#142B49]">Authentication Security:</strong> Accounts and passwords are managed through Google Firebase Auth, securing logins under backend encryption protocols.
                                </li>
                                <li>
                                    <strong className="text-[#142B49]">No Commercial Sharing:</strong> Bethel Mission School does NOT sell, rent, license, or share personal user details, contact logs, or student records to/with any third-party marketing companies, advertisers, or programmatic aggregators.
                                </li>
                            </ul>
                        </section>

                        <section className="p-6 sm:p-7 bg-[#F8F6F0] border border-[#C5A46D]/60 rounded-xl space-y-4">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] flex items-baseline gap-2.5">
                                <span className="text-[#8C6D3B]">5.</span>
                                <span>Account &amp; Data Deletion Rights</span>
                            </h2>
                            <p className="text-sm sm:text-base text-[#252A32]/85">
                                In full compliance with Google Play Store policies and regional digital data privacy acts, students, parents, and former staff members have direct control over their stored data assets and accounts.
                            </p>
                            <p className="text-sm sm:text-base text-[#142B49] font-semibold">
                                To completely delete your account, portal access, and all associated personal information from Bethel Mission School databases:
                            </p>
                            <div className="bg-white p-5 rounded-xl border border-[#142B49]/12 text-sm space-y-2 text-[#252A32]/85">
                                <p className="text-[#142B49] font-bold">
                                    Please contact the administration by sending an email request:
                                </p>
                                <p className="flex flex-wrap items-center gap-1.5">
                                    <strong className="text-[#8C6D3B]">Recipient:</strong>
                                    <a href="mailto:nkhiangte@gmail.com" className="text-[#142B49] font-semibold underline decoration-[#C5A46D] underline-offset-2 hover:text-[#8C6D3B]">
                                        nkhiangte@gmail.com
                                    </a>
                                    <span>or</span>
                                    <a href="mailto:bms@bms04.com" className="text-[#142B49] font-semibold underline decoration-[#C5A46D] underline-offset-2 hover:text-[#8C6D3B]">
                                        bms@bms04.com
                                    </a>
                                </p>
                                <p>
                                    <strong className="text-[#8C6D3B]">Subject:</strong> Account and Data Deletion Request
                                </p>
                                <p>
                                    <strong className="text-[#8C6D3B]">Body details:</strong> Provide the student&apos;s name, registered class, and the school portal login email ID.
                                </p>
                            </div>
                            <p className="text-sm text-[#252A32]/75 italic pt-1">
                                Upon verifying ownership, our IT administration will permanently purge all matching account credentials, registration documents, contact numbers, and profile assets from our Firebase systems within <strong className="text-[#142B49]">seven (7) business days</strong>.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] border-b border-[#142B49]/12 pb-2.5 flex items-baseline gap-2.5">
                                <span className="text-[#8C6D3B]">6.</span>
                                <span>Policy Updates</span>
                            </h2>
                            <p className="text-sm sm:text-base">
                                We reserve the right to revise this Privacy Policy periodically to reflect shifts in compliance, legislative adjustments, or updates to educational portal software. Changes will be posted explicitly to this page with an adjusted revised date.
                            </p>
                        </section>

                        <section className="pt-7 border-t border-[#142B49]/12 space-y-4">
                            <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49]">
                                Contact Information
                            </h2>
                            <p className="text-[#252A32]/75 text-sm">
                                If you have questions, feedback, or need data deletion support regarding this privacy policy, please reach out to us:
                            </p>
                            <div className="flex flex-col sm:flex-row gap-5 text-sm">
                                <span className="flex items-center gap-2.5 font-tabular text-[#142B49] font-medium">
                                    <Phone className="w-4 h-4 text-[#8C6D3B]" aria-hidden="true" />
                                    <span>Phone: +91 9862148342</span>
                                </span>
                                <span className="flex items-center gap-2.5 text-[#142B49] font-medium">
                                    <Mail className="w-4 h-4 text-[#8C6D3B]" aria-hidden="true" />
                                    <span>
                                        Email:{' '}
                                        <a href="mailto:bms@bms04.com" className="text-[#8C6D3B] font-semibold hover:underline">
                                            bms@bms04.com
                                        </a>
                                    </span>
                                </span>
                            </div>
                            <p className="text-xs text-[#252A32]/60">
                                Bethel Mission School, Bethel Veng, Champhai, Mizoram, India - 796321
                            </p>
                        </section>

                    </article>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default PrivacyPage;
