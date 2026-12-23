import React, { useState, FormEvent } from 'react';
import { MapPin, Mail, Phone, CheckCircle2, Send } from 'lucide-react';
import { InstagramIcon, YouTubeIcon, FacebookIcon } from '@/components/Icons';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface ContactPageProps {
    user: User | null;
}

const SOCIAL_LINKS = [
    {
        label: 'Bethel Mission School on Facebook',
        href: 'https://www.facebook.com/bethel.ms',
        icon: FacebookIcon,
    },
    {
        label: 'Bethel Mission School on Instagram',
        href: 'https://www.instagram.com/bms_champhai/',
        icon: InstagramIcon,
    },
    {
        label: 'Bethel Mission School on YouTube',
        href: 'https://www.youtube.com/@BethelMissionSchoolChamphai',
        icon: YouTubeIcon,
    },
];

const ContactPage: React.FC<ContactPageProps> = ({ user }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        window.location.href = `mailto:bms@bms04.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setIsSubmitted(true);
    };

    const inputClasses =
        'w-full rounded-lg border border-[#142B49]/20 bg-[#F8F6F0]/60 px-4 py-2.5 text-sm text-[#252A32] placeholder:text-[#252A32]/45 focus:border-[#142B49] focus:bg-white focus:outline-none transition-colors';
    const labelClasses = 'block text-xs font-bold uppercase tracking-[0.14em] text-[#142B49] mb-2';

    return (
        <PublicPageShell
            eyebrow="Reach Out"
            title={
                <EditableContent
                    id="contact_title"
                    defaultContent="Contact Us"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="contact_subtitle"
                    defaultContent="We would love to hear from you. Please get in touch with us."
                    type="text"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Contact Us' },
            ]}
            heroTone="ivory"
            heroAlign="left"
        >
            <section className="py-16 sm:py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        <div className="lg:col-span-5 space-y-8">
                            <div className="border-b border-[#142B49]/12 pb-7">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#F8F6F0] border border-[#C5A46D]/50 text-[#142B49] flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-4 h-4" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-2">
                                            School Address
                                        </h2>
                                        <address className="not-italic text-sm sm:text-base leading-relaxed text-[#252A32]">
                                            <EditableContent
                                                id="contact_address"
                                                defaultContent={`Bethel Mission School\nChamphai, Mizoram - 796321\nIndia`}
                                                type="textarea"
                                                user={user}
                                            />
                                        </address>
                                    </div>
                                </div>
                            </div>

                            <div className="border-b border-[#142B49]/12 pb-7">
                                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-4">
                                    Get in Touch
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#F8F6F0] border border-[#C5A46D]/50 text-[#142B49] flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-4 h-4" aria-hidden="true" />
                                        </div>
                                        <span className="text-sm sm:text-base font-medium text-[#252A32] font-tabular">
                                            <EditableContent
                                                id="contact_phone"
                                                defaultContent="+91 9862148342"
                                                type="text"
                                                user={user}
                                            />
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#F8F6F0] border border-[#C5A46D]/50 text-[#142B49] flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-4 h-4" aria-hidden="true" />
                                        </div>
                                        <span className="text-sm sm:text-base font-medium text-[#252A32]">
                                            <EditableContent
                                                id="contact_email"
                                                defaultContent="bms@bms04.com"
                                                type="text"
                                                user={user}
                                            />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-4">
                                    Social Media
                                </h2>
                                <div className="flex gap-3">
                                    {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                                        <a
                                            key={href}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            title={label}
                                            className="w-11 h-11 rounded-full border border-[#142B49]/20 bg-[#F8F6F0] text-[#142B49] flex items-center justify-center hover:border-[#C5A46D] hover:bg-[#142B49] hover:text-[#D3B683] transition-colors"
                                        >
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 bg-[#F8F6F0] border border-[#142B49]/12 rounded-2xl p-6 sm:p-10">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B]">
                                Inquiry Form
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-2xl sm:text-3xl font-bold text-[#142B49]">
                                Send a Message
                            </h2>
                            <div className="mt-4 h-[2px] w-12 bg-[#C5A46D] mb-7" />

                            {isSubmitted ? (
                                <div className="text-center py-10 bg-white border border-[#C5A46D]/40 rounded-xl px-6">
                                    <CheckCircle2 className="w-12 h-12 mx-auto text-[#8C6D3B]" aria-hidden="true" />
                                    <h3 className="font-serif-editorial mt-4 text-2xl font-bold text-[#142B49]">
                                        Message Sent!
                                    </h3>
                                    <p className="mt-2 text-sm text-[#252A32]/80">
                                        Thank you for reaching out. We will get back to you shortly.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-6 min-h-[44px] px-5 py-2 rounded-lg border border-[#142B49]/25 text-sm font-semibold text-[#142B49] hover:bg-[#142B49] hover:text-white transition-colors"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="contact-name" className={labelClasses}>
                                                Your Name
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                value={name}
                                                onChange={e => setName(e.target.value)}
                                                className={inputClasses}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="contact-email" className={labelClasses}>
                                                Your Email
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                className={inputClasses}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="contact-subject" className={labelClasses}>
                                            Subject
                                        </label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            value={subject}
                                            onChange={e => setSubject(e.target.value)}
                                            className={inputClasses}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-message" className={labelClasses}>
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            rows={5}
                                            className={inputClasses}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B49] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1C3B63] transition-colors cursor-pointer"
                                    >
                                        <Send className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                                        <span>Send via Email</span>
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

export default ContactPage;
