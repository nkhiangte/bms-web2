import React, { useState, useEffect } from 'react';
import { Download, FileText } from 'lucide-react';
import { User } from '@/types';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { db } from '@/firebaseConfig';

interface AboutPageProps {
    user: User | null;
}

interface PdfDocument {
    id: string;
    title: string;
    description?: string;
    url: string;
    category: string;
    addedAt: string;
}

const NOTABLE_RANKS = [
    { year: '2023', detail: 'Esther Tingbiakmuani secured the 4th Rank.' },
    { year: '2020', detail: 'Manngaihsangi achieved the 10th Rank.' },
    { year: '2019', detail: 'C.L. Kimteii and R. Lalrinmawii both secured the 10th Rank.' },
];

const MISSION_COMMITMENTS = [
    {
        title: 'Christ-centered values & character',
        description: 'cultivating integrity, humility, compassion, respect, and responsibility.',
    },
    {
        title: 'Academic excellence',
        description: 'delivering a rigorous, student-focused curriculum.',
    },
    {
        title: 'Whole-child formation',
        description: 'encouraging growth through sports, arts, and co-curricular activities.',
    },
    {
        title: 'Service & community engagement',
        description: 'promoting meaningful outreach and stewardship.',
    },
    {
        title: 'Inclusive & safe environment',
        description: 'ensuring a supportive campus where every learner can flourish.',
    },
    {
        title: 'Future readiness',
        description: 'preparing students with technology, guidance, and life skills for higher studies and purposeful careers.',
    },
];

const AboutPage: React.FC<AboutPageProps> = ({ user }) => {
    const [documents, setDocuments] = useState<PdfDocument[]>([]);
    const [docsLoading, setDocsLoading] = useState(true);

    useEffect(() => {
        db.collection('website_content').doc('about_documents').get()
            .then(doc => {
                setDocuments(doc.exists ? (doc.data()?.items || []) : []);
                setDocsLoading(false);
            })
            .catch(() => setDocsLoading(false));
    }, []);

    const grouped = documents.reduce((acc, doc) => {
        const cat = doc.category || 'General';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(doc);
        return acc;
    }, {} as Record<string, PdfDocument[]>);

    return (
        <PublicPageShell
            eyebrow="Established 1996 · MBSE Affiliated"
            title={
                <EditableContent
                    id="about_title"
                    defaultContent="About Bethel Mission School, Champhai"
                    type="text"
                    user={user}
                />
            }
            subtitle={<span className="italic font-medium text-[#D3B683]">&ldquo;Service to God &amp; Men&rdquo;</span>}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'About Us' },
            ]}
            heroTone="navy"
            heroAlign="left"
            heroBackdrop={
                <EditableContent
                    id="about_hero_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    style={{ position: 'absolute', inset: 0 }}
                    imgAlt="Bethel Mission School Campus"
                />
            }
        >
            <section className="py-16 sm:py-20 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        <div className="lg:col-span-7">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Institutional Profile
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-[#142B49]">
                                Introduction
                            </h2>
                            <div className="mt-4 h-[2px] w-14 bg-[#C5A46D]" />
                            <div className="mt-6 text-base sm:text-lg leading-relaxed text-[#252A32]/90">
                                <EditableContent
                                    id="about_intro"
                                    defaultContent="Established in 1996, Bethel Mission School has a proud legacy of academic excellence under the Mizoram Board of School Education (MBSE). Guided by our motto, 'Service to God & Men,' we consistently achieve high pass percentages and distinctions in board exams, reflecting our commitment to quality education from Nursery to Class X."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                        </div>

                        <aside className="lg:col-span-5 bg-white border border-[#142B49]/10 rounded-xl p-6 sm:p-8 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                MBSE HSLC Board Examinations
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-2xl font-bold text-[#142B49]">
                                Notable Achievements
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-[#252A32]/80">
                                Our students consistently excel in the MBSE HSLC Board Examinations, with several achieving top ranks in the state. We proudly celebrate the accomplishments of:
                            </p>
                            <ul className="mt-5 divide-y divide-[#142B49]/10">
                                {NOTABLE_RANKS.map(item => (
                                    <li key={item.year} className="py-3.5 flex items-baseline gap-4">
                                        <span className="font-serif-editorial text-lg font-bold text-[#8C6D3B] font-tabular flex-shrink-0 w-12">
                                            {item.year}
                                        </span>
                                        <span className="text-sm text-[#252A32] leading-relaxed">
                                            {item.detail}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-20 bg-white border-y border-[#142B49]/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        <div className="lg:col-span-5 bg-[#F8F6F0] border border-[#C5A46D]/40 rounded-xl p-7 sm:p-9">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Direction
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#142B49]">
                                Vision
                            </h2>
                            <div className="mt-4 h-[2px] w-12 bg-[#C5A46D]" />
                            <div className="mt-5 font-serif-editorial text-xl leading-relaxed text-[#142B49]">
                                <EditableContent
                                    id="about_vision"
                                    defaultContent="To form young people of character and competence who honor God, serve others, and excel in learning and life."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Purpose
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#142B49]">
                                Mission
                            </h2>
                            <div className="mt-4 h-[2px] w-12 bg-[#C5A46D]" />
                            <div className="mt-5 text-base leading-relaxed text-[#252A32]/90">
                                <EditableContent
                                    id="about_mission"
                                    defaultContent="Bethel Mission School, Champhai educates the whole child — mind, heart, and character — so each learner grows in faith-inspired values, academic excellence, and joyful service to God and fellow human beings."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#142B49]">
                                We commit to:
                            </p>
                            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                                {MISSION_COMMITMENTS.map(item => (
                                    <li key={item.title} className="border-t border-[#142B49]/10 pt-3">
                                        <p className="text-sm font-semibold text-[#142B49]">{item.title}</p>
                                        <p className="mt-1 text-sm text-[#252A32]/80 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-20 bg-[#142B49] text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="text-center mb-8">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A46D]">
                            From the Principal&apos;s Desk
                        </p>
                        <h2 className="font-serif-editorial mt-2 text-3xl sm:text-4xl font-bold text-white">
                            Principal&apos;s Message
                        </h2>
                        <div className="mt-4 h-[2px] w-14 bg-[#C5A46D] mx-auto" />
                    </div>
                    <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#F8F6F0]/90 italic text-center sm:text-left">
                        <EditableContent
                            id="about_principal_msg"
                            defaultContent="Welcome to Bethel Mission School, Champhai. Since our founding in 1996, our vision has been to provide quality education rooted in Christian values and dedicated to our motto, 'Service to God & Men.' It is my joy and privilege to serve as Principal and to partner with families in nurturing the next generation. At Bethel Mission School, we believe that true education goes beyond textbooks — it shapes character, builds resilience, and instills a heart for service. Our teachers are committed to providing excellent academic instruction while also fostering compassion, discipline, and leadership in our students. We aim to prepare learners not only for examinations, but for life itself — equipping them to honor God, serve their community, and contribute positively to society. I warmly invite you to visit our campus and experience the vibrant learning environment that makes Bethel Mission School unique."
                            type="textarea"
                            user={user}
                        />
                    </div>
                    <div className="mt-8 pt-6 border-t border-[#C5A46D]/30 text-right">
                        <p className="font-serif-editorial text-xl font-bold text-white">
                            &mdash; K. Malsawmdawngi
                        </p>
                        <p className="mt-1 text-sm text-[#D3B683] font-medium">
                            Principal, Bethel Mission School, Champhai
                        </p>
                    </div>
                </div>
            </section>

            {(documents.length > 0 || docsLoading) && (
                <section className="py-16 sm:py-20 bg-[#F8F6F0]">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                        <div className="mb-10">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B]">
                                Official Resources
                            </p>
                            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#142B49]">
                                Documents &amp; Downloads
                            </h2>
                            <div className="mt-4 h-[2px] w-14 bg-[#C5A46D]" />
                        </div>

                        {docsLoading ? (
                            <div className="flex justify-center py-10">
                                <div className="w-7 h-7 border-2 border-[#142B49] border-t-[#C5A46D] rounded-full animate-spin" />
                            </div>
                        ) : (
                            <div className="space-y-8">
                                {(Object.entries(grouped) as [string, PdfDocument[]][]).map(([category, docs]) => (
                                    <div key={category}>
                                        {Object.keys(grouped).length > 1 && (
                                            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B] mb-4">
                                                {category}
                                            </h3>
                                        )}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {docs.map(doc => (
                                                <a
                                                    key={doc.id}
                                                    href={doc.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex items-center gap-4 p-5 bg-white border border-[#142B49]/12 rounded-xl hover:border-[#C5A46D] hover:shadow-md transition-all"
                                                >
                                                    <div className="w-12 h-12 rounded-lg bg-[#142B49] text-[#D3B683] flex items-center justify-center flex-shrink-0">
                                                        <FileText className="w-5 h-5" aria-hidden="true" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-semibold text-[#142B49] truncate group-hover:text-[#8C6D3B] transition-colors">
                                                            {doc.title}
                                                        </p>
                                                        {doc.description && (
                                                            <p className="text-xs text-[#252A32]/70 mt-1 truncate">
                                                                {doc.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Download
                                                        className="w-5 h-5 text-[#142B49]/50 group-hover:text-[#8C6D3B] flex-shrink-0 transition-colors"
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}
        </PublicPageShell>
    );
};

export default AboutPage;
