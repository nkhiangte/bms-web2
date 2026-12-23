import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, Folder, BookOpen, Link2, ExternalLink, ChevronDown } from 'lucide-react';
import { db } from '@/firebaseConfig';
import PublicPageShell from '@/components/PublicPageShell';

const { Link, useNavigate } = ReactRouterDOM as any;

interface TextbookLink {
    name: string;
    url: string;
}

interface TextbookSubject {
    subject: string;
    textbook: string;
}

interface TextbookFolder {
    id: string;
    label: string;
    order: number;
    links?: TextbookLink[];
    subjects?: TextbookSubject[];
}

const getItemCount = (folder: TextbookFolder): number => {
    if (folder.subjects?.length) return folder.subjects.length;
    return folder.links?.length || 0;
};

const TextbooksPage: React.FC = () => {
    const navigate = useNavigate();
    const [folders, setFolders] = useState<TextbookFolder[]>([]);
    const [loading, setLoading] = useState(true);
    const [openFolder, setOpenFolder] = useState<string | null>(null);

    useEffect(() => {
        const unsub = db.collection('textbooks')
            .orderBy('order', 'asc')
            .onSnapshot(
                snap => {
                    setFolders(snap.docs.map(d => ({ id: d.id, ...d.data() } as TextbookFolder)));
                    setLoading(false);
                },
                () => setLoading(false)
            );
        return () => unsub();
    }, []);

    const toggleFolder = (id: string) =>
        setOpenFolder(prev => (prev === id ? null : id));

    return (
        <PublicPageShell
            eyebrow="Nursery to Class X"
            title="Prescribed Textbooks"
            subtitle="Select your class to view the list of prescribed textbooks and resources."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Academics', to: '/academics' },
                { label: 'Textbooks' },
            ]}
            heroTone="navy"
            heroAlign="left"
            containerClassName="max-w-4xl"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                    <div className="mb-6 flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#142B49] hover:text-[#8C6D3B] transition-colors cursor-pointer"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back</span>
                        </button>
                        <Link to="/" className="text-sm font-medium text-[#252A32]/75 hover:text-[#142B49] transition-colors">
                            Home
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-8 h-8 border-2 border-[#142B49] border-t-[#C5A46D] rounded-full animate-spin" />
                        </div>
                    ) : folders.length === 0 ? (
                        <div className="text-center py-16 px-6 border border-dashed border-[#C5A46D]/60 rounded-2xl bg-white">
                            <BookOpen className="w-10 h-10 text-[#8C6D3B]/60 mx-auto mb-3" aria-hidden="true" />
                            <p className="font-serif-editorial text-[#142B49] font-bold text-2xl">No textbook lists available yet.</p>
                            <p className="text-[#252A32]/70 text-sm mt-1">Please check back later.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {folders.map(folder => {
                                const isOpen = openFolder === folder.id;
                                const itemCount = getItemCount(folder);
                                const hasSubjects = (folder.subjects?.length || 0) > 0;
                                const hasLinks = (folder.links?.length || 0) > 0;

                                return (
                                    <div
                                        key={folder.id}
                                        className="bg-white rounded-xl border border-[#142B49]/12 overflow-hidden shadow-sm transition-colors hover:border-[#C5A46D]/70"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleFolder(folder.id)}
                                            aria-expanded={isOpen}
                                            className="w-full flex items-center justify-between px-5 sm:px-6 py-4 min-h-[60px] hover:bg-[#F8F6F0]/70 transition-colors group cursor-pointer"
                                        >
                                            <div className="flex items-center gap-3.5 min-w-0">
                                                <Folder className="w-5 h-5 text-[#C5A46D] flex-shrink-0" aria-hidden="true" />
                                                <span className="font-serif-editorial font-bold text-[#142B49] text-lg group-hover:text-[#8C6D3B] transition-colors truncate">
                                                    {folder.label}
                                                </span>
                                                <span className="font-tabular text-xs text-[#252A32]/60 font-medium flex-shrink-0">
                                                    {itemCount} item{itemCount !== 1 ? 's' : ''}
                                                </span>
                                            </div>
                                            <ChevronDown
                                                className={`w-5 h-5 text-[#142B49]/50 transition-transform duration-200 flex-shrink-0 ${
                                                    isOpen ? 'rotate-180 text-[#8C6D3B]' : ''
                                                }`}
                                                aria-hidden="true"
                                            />
                                        </button>

                                        {isOpen && (
                                            <div className="border-t border-[#142B49]/10 bg-[#F8F6F0]/60">
                                                {itemCount === 0 ? (
                                                    <p className="px-6 py-4 text-sm text-[#252A32]/60 italic">
                                                        No items in this folder.
                                                    </p>
                                                ) : hasSubjects ? (
                                                    <div className="divide-y divide-[#142B49]/10">
                                                        {folder.subjects!.map((item, i) => (
                                                            <div key={i} className="flex items-start gap-4 px-6 py-4">
                                                                <BookOpen className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-1" aria-hidden="true" />
                                                                <div className="flex-1 min-w-0">
                                                                    <span className="text-xs font-bold text-[#8C6D3B] uppercase tracking-[0.14em] block">
                                                                        {item.subject}
                                                                    </span>
                                                                    <span className="text-sm font-medium text-[#142B49]">
                                                                        {item.textbook}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : hasLinks ? (
                                                    <div className="divide-y divide-[#142B49]/10">
                                                        {folder.links!.map((link, i) => (
                                                            <a
                                                                key={i}
                                                                href={link.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center justify-between px-6 py-4 hover:bg-white transition-colors group"
                                                            >
                                                                <div className="flex items-center gap-3 min-w-0">
                                                                    <Link2 className="w-4 h-4 text-[#8C6D3B] flex-shrink-0" aria-hidden="true" />
                                                                    <span className="text-sm font-medium text-[#142B49] group-hover:text-[#8C6D3B] truncate">
                                                                        {link.name}
                                                                    </span>
                                                                </div>
                                                                <ExternalLink className="w-4 h-4 text-[#142B49]/40 group-hover:text-[#8C6D3B] flex-shrink-0" aria-hidden="true" />
                                                            </a>
                                                        ))}
                                                    </div>
                                                ) : null}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </PublicPageShell>
    );
};

export default TextbooksPage;
