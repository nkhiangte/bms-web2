import React, { useMemo, useState } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NewsItem } from '@/types';
import { formatDateForNews, stripHtml } from '@/utils';

const { Link } = ReactRouterDOM as any;

interface LatestNewsBannerSectionProps {
    news: NewsItem[];
}

export function getNormalizedDateString(rawDate: any): string {
    if (!rawDate) return '';
    if (typeof rawDate === 'string') {
        return rawDate.includes('T') ? rawDate.split('T')[0] : rawDate.trim();
    }
    if (typeof rawDate?.toDate === 'function') {
        return rawDate.toDate().toISOString().split('T')[0];
    }
    return '';
}

export function getPublicationTimestamp(item: NewsItem): number {
    const raw = (item as any).date || (item as any).publishedAt || (item as any).createdAt;
    if (!raw) return 0;
    if (typeof raw?.toDate === 'function') return raw.toDate().getTime();
    const parsed = Date.parse(String(raw));
    return Number.isNaN(parsed) ? 0 : parsed;
}

function escapeRegExp(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripLeadingDateFromExcerpt(excerpt: string, rawDateStr: string, formattedDate: string): string {
    let result = excerpt.trim();
    if (!result) return '';

    const monthPattern =
        '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?';
    const genericDateRegex = new RegExp(
        `^(?:(?:date|dt|dated)\\s*[:.\\-]?\\s*)?(?:` +
            `\\d{1,2}(?:st|nd|rd|th)?[\\s,\\-]+${monthPattern}[\\s,\\-]+\\d{2,4}` +
            `|${monthPattern}\\s+\\d{1,2}(?:st|nd|rd|th)?[\\s,]+\\d{2,4}` +
            `|\\d{4}[\\/\\-.]\\d{1,2}[\\/\\-.]\\d{1,2}` +
            `|\\d{1,2}[\\/\\-.]\\d{1,2}[\\/\\-.]\\d{2,4}` +
            `)(?:\\s*[:\\-–—·|,•.]+\\s*|\\s+|$)`,
        'i'
    );

    const exactCandidates = [formattedDate, rawDateStr]
        .map(v => v.trim())
        .filter(Boolean)
        .map(
            v =>
                new RegExp(
                    `^(?:(?:date|dt|dated)\\s*[:.\\-]?\\s*)?${escapeRegExp(v)}(?:\\s*[:\\-–—·|,•.]+\\s*|\\s+|$)`,
                    'i'
                )
        );

    for (let pass = 0; pass < 2; pass++) {
        let changed = false;
        for (const regex of exactCandidates) {
            if (regex.test(result)) {
                result = result.replace(regex, '').trim();
                changed = true;
            }
        }
        if (genericDateRegex.test(result)) {
            result = result.replace(genericDateRegex, '').trim();
            changed = true;
        }
        if (!changed) break;
    }

    return result;
}

export function isPublishedNewsItem(item: NewsItem): boolean {
    if (!item || !item.id || !item.title) return false;
    const raw = item as any;
    if (raw.deleted === true || raw.isDeleted === true) return false;
    if (raw.isDraft === true || raw.published === false || raw.isPublished === false) return false;
    if (typeof raw.status === 'string') {
        const normalized = raw.status.trim().toLowerCase();
        if (normalized && normalized !== 'published' && normalized !== 'active') {
            return false;
        }
    }
    return true;
}

const NewsCardImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
    const [hidden, setHidden] = useState(false);
    if (!src || hidden) return null;

    return (
        <div className="w-full aspect-video overflow-hidden bg-[#10233F]/5 border-b border-[#142B49]/10 flex-shrink-0">
            <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setHidden(true)}
                className="w-full h-full object-cover"
            />
        </div>
    );
};

export const FALLBACK_NEWS: NewsItem[] = [
    {
        id: 'fallback-1',
        title: 'Admissions Open for Academic Session 2027-2028 (Nursery to Class X)',
        date: new Date().toISOString().split('T')[0],
        content: 'Applications are invited for admission to Bethel Mission School, Champhai for Nursery to Class X. Residential hostel facilities available with dedicated academic support and Christian values. Visit the Admissions page to apply online.',
        imageUrls: ['/assets/school/campus.jpg'],
    },
    {
        id: 'fallback-2',
        title: 'MBSE HSLC Board Examination Excellence & Top State Rankers',
        date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0],
        content: 'Bethel Mission School continues its proud legacy of academic excellence in the MBSE HSLC Board Examinations with consistent top ten rankers and high first-division percentages.',
        imageUrls: ['/assets/school/esther.jpg'],
    },
    {
        id: 'fallback-3',
        title: 'Science Exhibition & INSPIRE MANAK District Success',
        date: new Date(Date.now() - 86400000 * 7).toISOString().split('T')[0],
        content: 'Students of Bethel Mission School showcased innovative scientific projects at the State Level Science, Mathematics and Environment Exhibition (SLSMEE) and INSPIRE MANAK awards.',
        imageUrls: ['/assets/school/manngaih.jpg'],
    }
];

const LatestNewsBannerSection: React.FC<LatestNewsBannerSectionProps> = ({ news }) => {
    const { publishedItems, totalPublishedCount } = useMemo(() => {
        const filtered = (news || []).filter(isPublishedNewsItem);
        const source = filtered.length > 0 ? filtered : FALLBACK_NEWS;
        const sorted = [...source].sort((a, b) => {
            const diff = getPublicationTimestamp(b) - getPublicationTimestamp(a);
            if (diff !== 0) return diff;
            return getNormalizedDateString(b.date).localeCompare(getNormalizedDateString(a.date));
        });
        return {
            publishedItems: sorted.slice(0, 3),
            totalPublishedCount: sorted.length > 0 ? sorted.length : FALLBACK_NEWS.length,
        };
    }, [news]);

    if (publishedItems.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="top-latest-news-heading"
            className="bg-[#F8F6F0] border-b border-[#142B49]/12 py-12 sm:py-16"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6D3B]">
                            School Bulletins
                        </p>
                        <h2
                            id="top-latest-news-heading"
                            className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#142B49] tracking-tight"
                        >
                            Latest News &amp; Announcements
                        </h2>
                        <div className="mt-1.5 h-[2px] w-14 bg-[#C5A46D]" />
                    </div>

                    <Link
                        to="/news"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#142B49] hover:text-[#8C6D3B] transition-colors whitespace-nowrap shrink-0 py-1.5"
                    >
                        <span>
                            {totalPublishedCount > 3 ? `View All News (${totalPublishedCount})` : 'View All News'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div
                    className={`grid grid-cols-1 gap-5 sm:gap-6 ${
                        publishedItems.length === 1
                            ? 'md:grid-cols-1 max-w-xl'
                            : publishedItems.length === 2
                            ? 'md:grid-cols-2'
                            : 'md:grid-cols-3'
                    }`}
                >
                    {publishedItems.map(item => {
                        const dateStr = getNormalizedDateString(item.date);
                        const formattedDate = dateStr ? formatDateForNews(dateStr) : '';
                        const rawExcerpt = stripHtml(item.content || '')
                            .replace(/\u00A0/g, ' ')
                            .replace(/\s+/g, ' ')
                            .trim();
                        const cleanExcerpt = stripLeadingDateFromExcerpt(rawExcerpt, dateStr, formattedDate);
                        const shortExcerpt =
                            cleanExcerpt.length > 130 ? `${cleanExcerpt.substring(0, 130)}...` : cleanExcerpt;
                        const thumbUrl = Array.isArray(item.imageUrls) && item.imageUrls.length > 0 ? item.imageUrls[0] : '';

                        return (
                            <article
                                key={item.id}
                                className="bg-white border border-[#142B49]/12 border-t-2 border-t-[#C5A46D] hover:border-[#C5A46D] rounded-md overflow-hidden shadow-sm transition-shadow hover:shadow-md flex flex-col h-full min-w-0"
                            >
                                {thumbUrl && <NewsCardImage src={thumbUrl} alt={item.title} />}

                                <div className="p-5 min-w-0 flex-1 flex flex-col justify-between">
                                    <div>
                                        {formattedDate && (
                                            <time
                                                dateTime={dateStr}
                                                className="block font-tabular text-[11px] font-bold uppercase tracking-wider text-[#8C6D3B]"
                                            >
                                                {formattedDate}
                                            </time>
                                        )}
                                        <h3 className="mt-1.5 text-sm sm:text-base font-bold text-[#142B49] leading-snug line-clamp-3 break-words">
                                            {item.title}
                                        </h3>
                                        {shortExcerpt && (
                                            <p className="mt-2 text-xs sm:text-sm text-[#252A32]/80 leading-relaxed line-clamp-2 break-words">
                                                {shortExcerpt}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-4 pt-1">
                                        <Link
                                            to={`/news/${item.id}`}
                                            className="inline-flex items-center gap-1 text-xs font-bold text-[#142B49] hover:text-[#8C6D3B] transition-colors py-1"
                                        >
                                            <span>Read More</span>
                                            <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D]" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default LatestNewsBannerSection;
