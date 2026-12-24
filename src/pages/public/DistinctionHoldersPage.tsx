import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { UserIcon } from '@/components/Icons';
import PublicPageShell from '@/components/PublicPageShell';
import { shouldHideTitle } from '@/utils';
import { storage, db } from '@/firebaseConfig';

const { useParams, useNavigate } = ReactRouterDOM as any;

const parseNameFromFilename = (filename: string): string => {
    const withoutExt = filename.replace(/\.[^/.]+$/, '');
    const withoutTimestamp = withoutExt.replace(/^\d+_/, '');
    const name = withoutTimestamp.replace(/_/g, ' ');
    return shouldHideTitle(name) ? 'Distinction Candidate' : name;
};

interface HolderImage {
    name: string;
    imageUrl: string;
    caption?: string;
    percentage?: number;
}

const HolderCard: React.FC<{ holder: HolderImage }> = ({ holder }) => (
    <article className="bg-white border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md group">
        <div className="w-full bg-[#F8F6F0] flex flex-col items-center justify-center overflow-hidden">
            <img
                src={holder.imageUrl}
                alt={holder.name && !shouldHideTitle(holder.name) ? holder.name : 'Distinction Candidate'}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/bms-logo-color.png'; }}
            />
        </div>
        <div className="p-5 border-t border-[#2A3445]/10 bg-white">
            <div className="flex justify-between items-start gap-3 mb-1.5">
                <h2 className="font-serif-editorial text-base font-bold text-[#2A3445] line-clamp-2 flex-1">
                    {holder.name}
                </h2>
                {holder.percentage !== undefined && holder.percentage > 0 && (
                    <span className="flex-shrink-0 bg-[#F8F6F0] text-[#8C6D3B] text-xs font-bold px-2.5 py-0.5 rounded-md border border-[#C5A46D]/60 font-tabular">
                        {holder.percentage}%
                    </span>
                )}
            </div>
            {holder.caption && (
                <p className="text-xs text-[#252A32]/75 leading-relaxed">
                    {holder.caption}
                </p>
            )}
        </div>
    </article>
);

const DistinctionHoldersPage: React.FC = () => {
    const { year } = useParams() as { year: string };
    const navigate = useNavigate();
    const [holders, setHolders] = useState<HolderImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => { window.scrollTo(0, 0); }, [year]);

    useEffect(() => {
        if (!year) return;
        const fetchHolders = async () => {
            setLoading(true); setError(null); setHolders([]);
            try {
                // FIRST: Check if there's a dynamic HSLC result with a distinction list image
                const hslcSnap = await db.collection('hslc_results').where('year', '==', parseInt(year)).get();
                if (!hslcSnap.empty) {
                    const resultData = hslcSnap.docs[0].data();
                    if (resultData.distinctionListImageUrl) {
                        setHolders([{ name: `Distinction List ${year}`, imageUrl: resultData.distinctionListImageUrl }]);
                        setLoading(false);
                        return;
                    }
                }

                // SECOND: Check multiple potential documents for items
                const potentialDocs = [
                    'gallery_by_category_achievements',
                    'gallery_by_category_achievements_distinguished_hslc_graduate',
                    `gallery_by_category_achievements_distinguished_hslc_graduate_${year}`
                ];

                let allItemsFetched: any[] = [];
                for (const docId of potentialDocs) {
                    const doc = await db.collection('website_content').doc(docId).get();
                    if (doc.exists) {
                        const data = doc.data();
                        const items = data?.items || (Array.isArray(data) ? data : Object.values(data || {}));
                        if (Array.isArray(items)) {
                            allItemsFetched = [...allItemsFetched, ...items];
                        }
                    }
                }

                if (allItemsFetched.length > 0) {
                    const filteredHolders = allItemsFetched
                        .filter((item: any) => {
                            const itemYear = String(item.year || '').trim();
                            const targetYear = String(year).trim();
                            return itemYear === targetYear;
                        })
                        .filter((item: any) => item.imageSrc && (item.type === 'image' || !item.type))
                        .map((item: any) => {
                            const title = item.title || '';
                            const caption = item.caption || '';
                            const combinedText = `${title} ${caption} ${item.year || ''}`;

                            const matches = combinedText.matchAll(/(\d+(?:\.\d+)?)\s*%/g);
                            let maxPercent = 0;
                            for (const match of matches) {
                                const val = parseFloat(match[1]);
                                if (val > maxPercent) maxPercent = val;
                            }

                            return {
                                name: title || parseNameFromFilename(item.imageSrc.split('/').pop() || 'Student'),
                                imageUrl: item.imageSrc,
                                caption: caption,
                                percentage: maxPercent
                            };
                        });

                    if (filteredHolders.length > 0) {
                        const uniqueHolders = Array.from(new Map(filteredHolders.map(h => [h.imageUrl, h])).values());
                        uniqueHolders.sort((a, b) => {
                            const pA = a.percentage || 0;
                            const pB = b.percentage || 0;
                            if (Math.abs(pB - pA) > 0.01) return pB - pA;
                            return a.name.localeCompare(b.name);
                        });

                        setHolders(uniqueHolders);
                        setLoading(false);
                        return;
                    }
                }

                // THIRD: Fallback to existing logic (specific subfolder)
                const folderPath = `gallery/by_category/achievements/distinguished_hslc_graduate/${year}`;
                const folderRef = storage.ref(folderPath);
                const result = await folderRef.listAll();
                if (result.items.length > 0) {
                    const holderData: HolderImage[] = await Promise.all(result.items.map(async (itemRef) => {
                        const url = await itemRef.getDownloadURL();
                        const name = parseNameFromFilename(itemRef.name);
                        return { name, imageUrl: url, percentage: 0 };
                    }));
                    holderData.sort((a, b) => a.name.localeCompare(b.name));
                    setHolders(holderData);
                } else {
                    const docRef = db.collection('website_content').doc(`gallery_by_category_achievements_distinguished_hslc_graduate_${year}`);
                    const doc = await docRef.get();
                    if (doc.exists) {
                        const data = doc.data();
                        const items: HolderImage[] = Object.values(data || {}).filter((item: any) => item.type === 'image').map((item: any) => {
                            const caption = item.caption || '';
                            const percentMatch = caption.match(/(\d+(?:\.\d+)?)\s*%/);
                            const percentage = percentMatch ? parseFloat(percentMatch[1]) : 0;
                            return {
                                name: item.title,
                                imageUrl: item.imageSrc,
                                caption: caption,
                                percentage: percentage
                            };
                        });
                        items.sort((a, b) => (b.percentage || 0) - (a.percentage || 0));
                        setHolders(items);
                    } else { setHolders([]); }
                }
            } catch (err: any) { setError('Could not load images. Please try again later.'); }
            finally { setLoading(false); }
        };
        fetchHolders();
    }, [year]);

    return (
        <PublicPageShell
            eyebrow="HSLC Roll of Honour"
            title={`Distinction Holders (${year})`}
            subtitle="Celebrating the academic excellence of our top students."
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Achievements', to: '/achievements' },
                { label: 'Academic', to: '/achievements/academic' },
                { label: year },
            ]}
            heroTone="navy"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-10 sm:py-14">
                <div className="mb-8">
                    <button
                        type="button"
                        onClick={() => navigate('/achievements/academic')}
                        className="inline-flex items-center gap-2 min-h-[40px] text-sm font-bold text-[#2A3445] hover:text-[#8C6D3B] transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to Academic Achievements</span>
                    </button>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24 gap-4">
                        <div className="w-10 h-10 border-4 border-[#2A3445]/15 border-t-[#C5A46D] rounded-full animate-spin" />
                        <p className="text-[#252A32]/75 text-sm font-medium">Loading distinction holders...</p>
                    </div>
                ) : error ? (
                    <div className="bg-white border border-[#2A3445]/15 border-t-4 border-t-[#C5A46D] py-16 px-6 text-center rounded-2xl shadow-sm">
                        <UserIcon className="w-14 h-14 mx-auto text-[#2A3445]/35" />
                        <h2 className="font-serif-editorial text-2xl font-bold text-[#2A3445] mt-4">Something went wrong</h2>
                        <p className="text-[#252A32]/75 mt-2">{error}</p>
                    </div>
                ) : holders.length > 0 ? (
                    <div className={`grid gap-6 md:gap-8 ${holders.length === 1 ? 'grid-cols-1 max-w-3xl mx-auto' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
                        {holders.map((holder, index) => <HolderCard key={`${holder.imageUrl}-${index}`} holder={holder} />)}
                    </div>
                ) : (
                    <div className="bg-white border border-dashed border-[#C5A46D]/60 py-16 px-6 text-center rounded-2xl shadow-sm">
                        <UserIcon className="w-14 h-14 mx-auto text-[#2A3445]/35" />
                        <h2 className="font-serif-editorial text-2xl font-bold text-[#2A3445] mt-4">Information Coming Soon</h2>
                        <p className="text-[#252A32]/75 mt-2">
                            Details for the distinction holders of <span className="font-tabular font-semibold">{year}</span> are not yet available.
                        </p>
                    </div>
                )}
            </div>
        </PublicPageShell>
    );
};

export default DistinctionHoldersPage;
