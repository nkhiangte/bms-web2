import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { NewsItem, User } from '@/types';
import { formatDateForNews } from '@/utils';
import { ArrowLeft } from 'lucide-react';

interface NewsDetailPageProps {
    news: NewsItem[];
    user: User | null;
}

function sanitizeNewsHtml(rawHtml: string): string {
    if (!rawHtml) return '';
    return rawHtml
        // Replace pasted non-breaking spaces (&nbsp; / \u00A0) with normal wrappable spaces
        .replace(/&nbsp;/gi, ' ')
        .replace(/\u00A0/g, ' ')
        // Strip inline nowrap/pre/fixed-width declarations pasted from external editors
        .replace(/style\s*=\s*"([^"]*)"/gi, (_m, styleContent: string) => {
            const cleaned = styleContent
                .replace(/white-space\s*:\s*[^;]+;?/gi, '')
                .replace(/(^|;)\s*(min-)?width\s*:\s*[^;]+;?/gi, '$1')
                .trim();
            return cleaned ? `style="${cleaned}"` : '';
        })
        .replace(/style\s*=\s*'([^']*)'/gi, (_m, styleContent: string) => {
            const cleaned = styleContent
                .replace(/white-space\s*:\s*[^;]+;?/gi, '')
                .replace(/(^|;)\s*(min-)?width\s*:\s*[^;]+;?/gi, '$1')
                .trim();
            return cleaned ? `style='${cleaned}'` : '';
        });
}

const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ news }) => {
    const { newsId } = useParams<{ newsId: string }>();
    const item = news.find(n => n.id === newsId);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (item) {
            document.title = `${item.title} | Bethel Mission School, Champhai`;
            const desc = (item.content || '').replace(/<[^>]*>?/gm, '').substring(0, 150) + '...';
            const canonicalUrl = window.location.href;
            const imageUrl = (item.imageUrls && item.imageUrls[0]) || 'https://www.bms04.com/assets/school/campus.jpg';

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
    }, [newsId, item]);

    const renderRichContent = (text: string) => {
        const normalized = text.replace(/&nbsp;/gi, ' ').replace(/\u00A0/g, ' ');
        const parts = normalized.split(/(!\[.*?\]\(.*?\))/g);

        return parts.map((part, index) => {
            const imgMatch = part.match(/^!\[(.*?)\]\((.*?)\)$/);
            if (imgMatch) {
                return (
                    <img
                        key={index}
                        src={imgMatch[2]}
                        alt={imgMatch[1] || 'News Image'}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                        className="max-w-full h-auto rounded-lg my-4 shadow-sm block"
                        referrerPolicy="no-referrer"
                    />
                );
            }

            const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
            const textElements = [];
            let lastIdx = 0;
            let match;

            while ((match = linkRegex.exec(part)) !== null) {
                if (match.index > lastIdx) {
                    textElements.push(part.substring(lastIdx, match.index));
                }
                textElements.push(
                    <a
                        key={`${index}-${match.index}`}
                        href={match[2]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8C6D3B] hover:text-[#142B49] underline font-semibold break-all"
                    >
                        {match[1]}
                    </a>
                );
                lastIdx = linkRegex.lastIndex;
            }
            if (lastIdx < part.length) {
                textElements.push(part.substring(lastIdx));
            }

            return <span key={index}>{textElements}</span>;
        });
    };

    const renderContent = (content: string) => {
        if (!content) return null;

        const trimmed = content.trim();
        const isHtml = trimmed.startsWith('<') || /<[a-z][\s\S]*>/i.test(content) || content.includes('</');

        if (isHtml) {
            return (
                <div
                    className="bms-news-content mt-6 text-[#252A32]/90 prose max-w-none w-full min-w-0 break-words prose-p:leading-relaxed prose-headings:text-[#142B49] prose-a:text-[#8C6D3B] prose-img:rounded-xl prose-img:max-w-full"
                    dangerouslySetInnerHTML={{ __html: sanitizeNewsHtml(content) }}
                />
            );
        }

        return (
            <div className="bms-news-content mt-6 text-[#252A32]/90 whitespace-pre-wrap break-words leading-relaxed w-full min-w-0">
                {renderRichContent(content)}
            </div>
        );
    };

    if (!item) {
        return (
            <div className="bg-[#F8F6F0] min-h-screen py-16 flex items-center justify-center">
                <div className="text-center px-4">
                    <h2 className="font-serif-editorial text-2xl font-bold text-[#142B49]">News item not found</h2>
                    <Link to="/news" className="mt-4 inline-flex items-center text-[#8C6D3B] hover:text-[#142B49] font-bold">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to News
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#F8F6F0] min-h-screen py-10 sm:py-14">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <Link to="/news" className="mb-6 inline-flex items-center min-h-[44px] text-[#142B49] hover:text-[#8C6D3B] font-bold transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to All News
                    </Link>

                    <article className="bg-white rounded-xl shadow-md border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] min-w-0 w-full">
                        {item.imageUrls && item.imageUrls.length > 0 && (
                            <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-[#142B49]">
                                <img
                                    src={item.imageUrls[0]}
                                    alt={item.title}
                                    decoding="async"
                                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                        )}

                        <div className="p-5 sm:p-10 min-w-0 w-full">
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-[#F8F6F0] border border-[#C5A46D] text-[#8C6D3B] text-xs font-bold uppercase tracking-wider rounded-full">
                                    Announcement
                                </span>
                                <span className="font-tabular text-[#142B49]/65 text-sm font-medium">
                                    {formatDateForNews(item.date)}
                                </span>
                            </div>

                            <h1 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#142B49] leading-tight break-words">
                                {item.title}
                            </h1>

                            {item.imageUrls && item.imageUrls.length > 1 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                                    {item.imageUrls.slice(1).map((url, index) => (
                                        <img
                                            key={index}
                                            src={url}
                                            alt={`${item.title} - ${index + 2}`}
                                            loading="lazy"
                                            decoding="async"
                                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                                            className="w-full h-48 object-cover rounded-lg shadow-sm"
                                            referrerPolicy="no-referrer"
                                        />
                                    ))}
                                </div>
                            )}

                            <div className="mt-8 border-t border-[#142B49]/12 pt-6 sm:pt-8 min-w-0 w-full">
                                {renderContent(item.content)}
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
};

export default NewsDetailPage;
