import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

const Section: React.FC<{ title: string; eyebrow: string; children: React.ReactNode }> = ({ title, eyebrow, children }) => (
    <div className="bg-white border border-[#142B49]/10 rounded-2xl p-6 sm:p-7 shadow-sm h-full">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B]">
            {eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#142B49] pb-4 border-b border-[#C5A46D]/45">
            {title}
        </h2>
        <ul className="mt-4 divide-y divide-[#142B49]/8">
            {children}
        </ul>
    </div>
);

const SiteLink: React.FC<{ to: string; children: React.ReactNode; sub?: boolean }> = ({ to, children, sub }) => (
    <li>
        <Link
            to={to}
            className={`group flex items-center justify-between py-2.5 text-sm font-medium text-[#142B49] hover:text-[#8C6D3B] transition-colors ${
                sub ? 'pl-5 text-[#252A32]/85' : ''
            }`}
        >
            <span className="inline-flex items-center gap-2">
                {sub && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]/80 flex-shrink-0" />}
                <span>{children}</span>
            </span>
            <ChevronRight
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#C5A46D] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0"
            />
        </Link>
    </li>
);

const SitemapPage: React.FC = () => {
    return (
        <PublicPageShell
            eyebrow="Directory"
            title="Sitemap"
            subtitle="An overview of our website's structure."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Sitemap' },
            ]}
            heroTone="ivory"
            heroAlign="left"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
                        <Section eyebrow="Public Site" title="Main Website">
                            <SiteLink to="/">Home</SiteLink>
                            <SiteLink to="/news">News &amp; Announcements</SiteLink>
                            <SiteLink to="/about">About Us</SiteLink>
                            <SiteLink to="/history" sub>History</SiteLink>
                            <SiteLink to="/faculty" sub>Faculty</SiteLink>
                            <SiteLink to="/rules" sub>Rules &amp; Regulations</SiteLink>
                            <SiteLink to="/admissions">Admissions</SiteLink>
                            <SiteLink to="/supplies" sub>School Supplies</SiteLink>
                            <SiteLink to="/student-life">Student Life</SiteLink>
                            <SiteLink to="/ncc" sub>NCC</SiteLink>
                            <SiteLink to="/arts-culture" sub>Arts &amp; Culture</SiteLink>
                            <SiteLink to="/eco-club" sub>Eco Club</SiteLink>
                            <SiteLink to="/infrastructure">Campus &amp; Infrastructure</SiteLink>
                            <SiteLink to="/facilities" sub>Facilities</SiteLink>
                            <SiteLink to="/infrastructure" sub>Infrastructure</SiteLink>
                            <SiteLink to="/hostel" sub>Hostel</SiteLink>
                            <SiteLink to="/gallery">Gallery</SiteLink>
                            <SiteLink to="/contact">Contact Us</SiteLink>
                            <SiteLink to="/privacy">Privacy Policy</SiteLink>
                        </Section>

                        <Section eyebrow="Authentication" title="Portal Access">
                            <SiteLink to="/login">Portal Login</SiteLink>
                            <SiteLink to="/parent-registration">Parent/Student Registration</SiteLink>
                            <SiteLink to="/signup">Staff Registration</SiteLink>
                            <SiteLink to="/forgot-password">Forgot Password</SiteLink>
                        </Section>

                        <Section eyebrow="ERP System" title="Portal Pages (Requires Login)">
                            <SiteLink to="/portal/dashboard">Dashboard</SiteLink>
                            <SiteLink to="/portal/routine">Class Routine</SiteLink>
                            <SiteLink to="/portal/students">Student List</SiteLink>
                            <SiteLink to="/portal/classes">Class List</SiteLink>
                            <SiteLink to="/portal/staff">Staff Management</SiteLink>
                            <SiteLink to="/portal/fees">Fee Management</SiteLink>
                            <SiteLink to="/portal/transfers">Transfer Management</SiteLink>
                            <SiteLink to="/portal/inventory">Inventory</SiteLink>
                            <SiteLink to="/portal/hostel-dashboard">Hostel Dashboard</SiteLink>
                            <SiteLink to="/portal/communication">Communication</SiteLink>
                            <SiteLink to="/portal/calendar">School Calendar</SiteLink>
                            <SiteLink to="/portal/news-management">News Management (Admin)</SiteLink>
                            <SiteLink to="/portal/users">User Management (Admin)</SiteLink>
                            <SiteLink to="/portal/promotion">Promotion (Admin)</SiteLink>
                        </Section>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default SitemapPage;
