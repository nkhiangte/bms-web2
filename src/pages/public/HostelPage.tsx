import React, { useState, FormEvent } from 'react';
import { ShieldCheckIcon, UsersIcon, BookOpenIcon, BuildingOfficeIcon, PhoneIcon, MailIcon } from '@/components/Icons';
import EditableContent from '@/components/EditableContent';
import DynamicImageGrid from '@/components/DynamicImageGrid';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);

const InfoBadge: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
    <div className="inline-flex items-center gap-2 bg-[#2A3445]/80 backdrop-blur-sm text-[#F8F6F0] px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border border-[#C5A46D]/45">
        <span className="text-[#C5A46D]">{icon}</span>
        <span>{text}</span>
    </div>
);

const FacilityCard: React.FC<{ title: string; description: string; id: string; user: User | null }> = ({ title, description, id, user }) => (
    <article className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-6 sm:p-7 rounded-xl shadow-sm hover:shadow-md transition-shadow">
        <h3 className="font-serif-editorial text-xl font-bold text-[#2A3445]">
            <EditableContent id={`${id}_title`} defaultContent={title} type="text" user={user} />
        </h3>
        <div className="mt-2.5 text-[#252A32]/82 text-sm sm:text-base leading-relaxed">
            <EditableContent id={`${id}_desc`} defaultContent={description} type="textarea" user={user} />
        </div>
    </article>
);

interface HostelPageProps { user: User | null; }

const HostelPage: React.FC<HostelPageProps> = ({ user }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleContactSubmit = (e: FormEvent) => {
        e.preventDefault();
        const subject = "Hostel Inquiry";
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        window.location.href = `mailto:bms@bms04.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setIsSubmitted(true);
    };

    return (
        <PublicPageShell
            eyebrow="Residential Life"
            title={<EditableContent id="hostel_hero_title" defaultContent="Bethel Mission School Hostel" type="text" user={user} />}
            subtitle={<EditableContent id="hostel_hero_subtitle" defaultContent="A safe, supportive, and disciplined home for our students." type="text" user={user} />}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Hostel' },
            ]}
            heroTone="navy"
            heroAlign="center"
            heroBackdrop={
                <EditableContent
                    id="hostel_hero_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Bethel Mission School Hostel"
                />
            }
            heroChildren={
                <div className="flex flex-col items-center gap-6">
                    <div className="flex flex-wrap justify-center gap-3">
                        <a
                            href="#admissions"
                            className="min-h-[44px] inline-flex items-center justify-center px-7 py-2.5 rounded-lg bg-[#C5A46D] hover:bg-[#D3B683] text-[#2A3445] font-bold text-sm sm:text-base transition-colors shadow-sm"
                        >
                            Apply Now
                        </a>
                        <a
                            href="#fees"
                            className="min-h-[44px] inline-flex items-center justify-center px-7 py-2.5 rounded-lg bg-[#2A3445]/80 border border-[#C5A46D]/60 text-white font-semibold text-sm sm:text-base hover:bg-[#2A3445] transition-colors"
                        >
                            View Fees
                        </a>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5">
                        <InfoBadge icon={<ShieldCheckIcon className="w-4 h-4" />} text="24/7 Safety" />
                        <InfoBadge icon={<UsersIcon className="w-4 h-4" />} text="Experienced Wardens" />
                        <InfoBadge icon={<BookOpenIcon className="w-4 h-4" />} text="Supervised Study" />
                        <InfoBadge icon={<BuildingOfficeIcon className="w-4 h-4" />} text="Separate Blocks" />
                    </div>
                </div>
            }
        >
            {/* About & Key Facts */}
            <section id="about" className="py-14 sm:py-16 bg-white border-b border-[#2A3445]/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    <div className="md:col-span-7">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Overview</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                            <EditableContent id="hostel_about_title" defaultContent="A Nurturing Environment for Growth" type="text" user={user} />
                        </h2>
                        <div className="mt-4 text-[#252A32]/85 leading-relaxed text-base sm:text-[17px]">
                            <EditableContent
                                id="hostel_about_desc"
                                defaultContent="Our hostel is an integral part of the Bethel Mission School experience, providing a disciplined and caring environment that supports academic focus and personal development."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </div>
                    <aside className="md:col-span-5 bg-[#F8F6F0] border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-7 rounded-xl shadow-sm">
                        <h3 className="font-serif-editorial text-xl font-bold text-[#2A3445] mb-5">Key Facts</h3>
                        <ul className="space-y-4 text-[#252A32]/85 text-sm sm:text-base">
                            <li className="flex items-start gap-3 pb-3 border-b border-[#2A3445]/10">
                                <MapPinIcon className="w-5 h-5 text-[#8C6D3B] flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-[#2A3445] block text-xs uppercase tracking-wider">Location</strong>
                                    <span>Bethel Veng, Champhai</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 pb-3 border-b border-[#2A3445]/10">
                                <UsersIcon className="w-5 h-5 text-[#8C6D3B] flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-[#2A3445] block text-xs uppercase tracking-wider">Capacity</strong>
                                    <span>Approx. 70 students (Boys &amp; Girls)</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <ClockIcon className="w-5 h-5 text-[#8C6D3B] flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-[#2A3445] block text-xs uppercase tracking-wider">Established</strong>
                                    <span className="font-tabular">1996</span>
                                </div>
                            </li>
                        </ul>
                    </aside>
                </div>
            </section>

            {/* Facilities */}
            <section id="facilities" className="py-14 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Student Care</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">Our Facilities</h2>
                        <p className="mt-2.5 text-[#252A32]/75">Everything students need for a comfortable and productive stay.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <FacilityCard id="hostel_fac_1" user={user} title="Dining Hall" description="Serving fresh, nutritious, and hygienic meals three times a day." />
                        <FacilityCard id="hostel_fac_2" user={user} title="Supervised Study" description="Dedicated, mandatory study hours every evening under the supervision of wardens." />
                        <FacilityCard id="hostel_fac_3" user={user} title="Clean Drinking Water" description="Purified and safe drinking water available 24/7 for all residents." />
                        <FacilityCard id="hostel_fac_4" user={user} title="Separate Buildings" description="Well-maintained and secure separate buildings for boys and girls." />
                        <FacilityCard id="hostel_fac_5" user={user} title="Safety & Security" description="Experienced wardens and staff ensure the safety and well-being of all students." />
                        <FacilityCard id="hostel_fac_6" user={user} title="Prime Location" description="Conveniently located near the school campus and playgrounds for easy access." />
                    </div>
                </div>
            </section>

            {/* Rooms & Fee Structure */}
            <section id="fees" className="py-14 sm:py-16 bg-white border-y border-[#2A3445]/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Accommodation</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">Rooms &amp; Fee Structure</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
                        <div className="md:col-span-6">
                            <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445] mb-4">Room Amenities</h3>
                            <div className="text-[#252A32]/85 mb-5 leading-relaxed">
                                <EditableContent
                                    id="hostel_amenities_desc"
                                    defaultContent="Our hostel provides dormitory-style accommodation with separate buildings for boys and girls. Rooms are shared, typically accommodating 4-6 students."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                            <ul className="space-y-2.5 text-[#252A32]/85">
                                {[
                                    'Dormitory-style shared rooms (4-6 beds)',
                                    'Personal locker for belongings',
                                    'Access to a common study hall',
                                    'Prayer room for spiritual activities',
                                    'Scheduled hot water facilities',
                                ].map(item => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C5A46D] flex-shrink-0" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="md:col-span-6 bg-[#F8F6F0] border border-[#2A3445]/15 border-t-4 border-t-[#2A3445] p-6 sm:p-8 rounded-xl shadow-sm">
                            <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445] mb-1.5">Fee Details (Per Annum)</h3>
                            <p className="text-sm text-[#252A32]/65 mb-5">Fees are subject to change. Please confirm with the hostel office.</p>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm sm:text-base">
                                    <tbody>
                                        <tr className="border-b border-[#2A3445]/12 text-[#252A32]/85">
                                            <td className="py-3 pr-3">Admission Fee</td>
                                            <td className="py-3 font-tabular font-semibold text-right text-[#2A3445] whitespace-nowrap">&#8377; 1,000</td>
                                        </tr>
                                        <tr className="border-b border-[#2A3445]/12 text-[#252A32]/85">
                                            <td className="py-3 pr-3">Security Deposit (Refundable)</td>
                                            <td className="py-3 font-tabular font-semibold text-right text-[#2A3445] whitespace-nowrap">&#8377; 2,000</td>
                                        </tr>
                                        <tr className="border-b border-[#2A3445]/12 text-[#252A32]/85">
                                            <td className="py-3 pr-3">Boarding &amp; Mess Charges</td>
                                            <td className="py-3 font-tabular font-semibold text-right text-[#2A3445] whitespace-nowrap">&#8377; 48,000</td>
                                        </tr>
                                        <tr className="border-b border-[#2A3445]/12 text-[#252A32]/85">
                                            <td className="py-3 pr-3">Miscellaneous Charges</td>
                                            <td className="py-3 font-tabular font-semibold text-right text-[#2A3445] whitespace-nowrap">&#8377; 1,000</td>
                                        </tr>
                                        <tr className="bg-[#2A3445] text-[#D3B683]">
                                            <td className="py-3 font-bold px-3 rounded-l-lg">Total</td>
                                            <td className="py-3 font-tabular font-bold text-right px-3 rounded-r-lg whitespace-nowrap">&#8377; 52,000</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <a
                                href="#contact"
                                className="mt-6 min-h-[44px] w-full inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#C5A46D] hover:bg-[#D3B683] text-[#2A3445] font-bold text-sm sm:text-base transition-colors"
                            >
                                Inquire at Office
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Admission Process — Navy Editorial Band */}
            <section id="admissions" className="py-14 sm:py-16 bg-[#2A3445] text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5A46D] mb-2">Enrollment</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">Admission Process</h2>
                        <p className="mt-3 text-[#F8F6F0]/80">Admission to the hostel is exclusively for students enrolled at Bethel Mission School.</p>
                    </div>
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-[#2A3445] border border-[#C5A46D]/35 p-7 rounded-xl">
                            <div className="font-serif-editorial font-tabular text-3xl font-bold text-[#C5A46D] mb-3">01</div>
                            <h3 className="font-serif-editorial text-xl font-bold text-white">Application</h3>
                            <p className="mt-2 text-[#F8F6F0]/78 text-sm sm:text-base leading-relaxed">Obtain the hostel application form from the school office during admission period.</p>
                        </div>
                        <div className="bg-[#2A3445] border border-[#C5A46D]/35 p-7 rounded-xl">
                            <div className="font-serif-editorial font-tabular text-3xl font-bold text-[#C5A46D] mb-3">02</div>
                            <h3 className="font-serif-editorial text-xl font-bold text-white">Submission</h3>
                            <p className="mt-2 text-[#F8F6F0]/78 text-sm sm:text-base leading-relaxed">Submit the filled form along with required documents (Aadhaar, Photos) to the office.</p>
                        </div>
                        <div className="bg-[#2A3445] border border-[#C5A46D]/35 p-7 rounded-xl">
                            <div className="font-serif-editorial font-tabular text-3xl font-bold text-[#C5A46D] mb-3">03</div>
                            <h3 className="font-serif-editorial text-xl font-bold text-white">Confirmation</h3>
                            <p className="mt-2 text-[#F8F6F0]/78 text-sm sm:text-base leading-relaxed">Once approved, pay the admission and security deposit fees to confirm your seat.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Life at the Hostel & Daily Routine */}
            <section id="hostel-life" className="py-14 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Daily Rhythm</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">Life at the Hostel</h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-5 bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] rounded-xl p-6 sm:p-8 shadow-sm">
                            <h3 className="font-serif-editorial text-2xl font-bold text-[#2A3445] mb-3">A Day in the Life</h3>
                            <div className="text-[#252A32]/78 text-sm sm:text-base mb-6 leading-relaxed">
                                <EditableContent
                                    id="hostel_routine_desc"
                                    defaultContent="Our daily routine is structured to balance academics, recreation, and personal growth."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                            <ul className="divide-y divide-[#2A3445]/10">
                                {[
                                    ['5:30 AM', 'Wake Up & Morning Chores'],
                                    ['7:00 AM', 'Breakfast'],
                                    ['8:00 AM', 'Prepare for School'],
                                    ['4:00 PM', 'Return & Recreation'],
                                    ['6:00 PM', 'Supervised Study Hours'],
                                    ['8:00 PM', 'Dinner'],
                                    ['10:00 PM', 'Lights Out'],
                                ].map(([time, label]) => (
                                    <li key={time} className="flex gap-4 py-2.5 text-sm sm:text-base text-[#252A32]/85">
                                        <strong className="w-24 flex-shrink-0 text-[#8C6D3B] font-tabular">{time}</strong>
                                        <span>{label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:col-span-7">
                            <DynamicImageGrid id="hostel_life_gallery" user={user} displayType="grid" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Location Map */}
            <section id="location" className="py-14 sm:py-16 bg-white border-y border-[#2A3445]/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Find Us</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">Our Location</h2>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-md border border-[#2A3445]/15">
                        <iframe
                            src="https://maps.google.com/maps?q=23.4844106,93.3258673&z=17&amp;output=embed"
                            width="100%"
                            height="420"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Bethel Mission School Location"
                        />
                    </div>
                </div>
            </section>

            {/* Contact Desk */}
            <section id="contact" className="py-14 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">Get In Touch</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">Contact Us for Hostel Inquiries</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <div className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#2A3445] p-7 rounded-xl shadow-sm">
                            <h3 className="font-serif-editorial text-xl font-bold text-[#2A3445]">Hostel Office</h3>
                            <address className="not-italic mt-5 space-y-4 text-[#252A32]/85 text-sm sm:text-base">
                                <p className="flex items-start gap-3">
                                    <MapPinIcon className="w-5 h-5 text-[#8C6D3B] flex-shrink-0 mt-0.5" />
                                    <span>Bethel Veng, Champhai, Mizoram - 796321</span>
                                </p>
                                <p className="flex items-center gap-3">
                                    <PhoneIcon className="w-5 h-5 text-[#8C6D3B] flex-shrink-0" />
                                    <a href="tel:+919862148342" className="hover:text-[#8C6D3B] transition-colors font-tabular">+91 9862148342</a>
                                </p>
                                <p className="flex items-center gap-3">
                                    <MailIcon className="w-5 h-5 text-[#8C6D3B] flex-shrink-0" />
                                    <a href="mailto:bms@bms04.com" className="hover:text-[#8C6D3B] transition-colors">bms@bms04.com</a>
                                </p>
                            </address>
                        </div>
                        <div className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] p-7 rounded-xl shadow-sm">
                            <h3 className="font-serif-editorial text-xl font-bold text-[#2A3445] mb-4">Send a Message</h3>
                            {isSubmitted ? (
                                <div className="p-6 bg-[#F8F6F0] border border-[#C5A46D] rounded-xl text-center">
                                    <h4 className="font-serif-editorial text-lg font-bold text-[#2A3445]">Thank You!</h4>
                                    <p className="text-[#252A32]/80 text-sm mt-1.5">Your email client should open. If not, please email us directly.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleContactSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="hostel-name" className="sr-only">Your Name</label>
                                        <input
                                            id="hostel-name"
                                            type="text"
                                            placeholder="Your Name"
                                            value={name}
                                            onChange={e => setName(e.target.value)}
                                            className="w-full min-h-[44px] bg-[#F8F6F0] border border-[#2A3445]/20 rounded-lg px-4 py-2 text-[#252A32] placeholder-[#252A32]/50 focus:outline-none focus:border-[#C5A46D]"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="hostel-email" className="sr-only">Your Email</label>
                                        <input
                                            id="hostel-email"
                                            type="email"
                                            placeholder="Your Email"
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            className="w-full min-h-[44px] bg-[#F8F6F0] border border-[#2A3445]/20 rounded-lg px-4 py-2 text-[#252A32] placeholder-[#252A32]/50 focus:outline-none focus:border-[#C5A46D]"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="hostel-message" className="sr-only">Your Message</label>
                                        <textarea
                                            id="hostel-message"
                                            placeholder="Your Message"
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            rows={4}
                                            className="w-full bg-[#F8F6F0] border border-[#2A3445]/20 rounded-lg px-4 py-2.5 text-[#252A32] placeholder-[#252A32]/50 focus:outline-none focus:border-[#C5A46D]"
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="min-h-[44px] w-full rounded-lg bg-[#2A3445] hover:bg-[#2A3445] text-white font-bold text-sm sm:text-base transition-colors"
                                    >
                                        Send Inquiry
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default HostelPage;
