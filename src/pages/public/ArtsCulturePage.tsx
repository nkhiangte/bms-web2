import React from 'react';
import EditableContent from '@/components/EditableContent';
import DynamicImageGrid from '@/components/DynamicImageGrid';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface ArtsCulturePageProps { user: User | null; }

const ArtsCulturePage: React.FC<ArtsCulturePageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Culture & Heritage"
            title={<EditableContent id="arts_title" defaultContent="Arts & Culture" type="text" user={user} />}
            subtitle={<EditableContent id="arts_subtitle" defaultContent="Celebrating Creativity and Heritage" type="text" user={user} />}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Student Life', to: '/student-life' },
                { label: 'Arts & Culture' },
            ]}
            heroTone="navy"
            heroBackdrop={
                <EditableContent
                    id="arts_hero_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Arts and Culture"
                />
            }
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-12">
                <section className="max-w-3xl text-base sm:text-lg text-[#252A32]/85 leading-relaxed">
                    <EditableContent
                        id="arts_intro"
                        defaultContent="At Bethel Mission School, Bethel Veng, Champhai, we believe that education extends beyond academics into the nurturing of cultural identity and artistic expression."
                        type="textarea"
                        user={user}
                    />
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <article className="lg:col-span-7 p-7 sm:p-9 bg-white border border-[#2A3445]/12 border-l-4 border-l-[#C5A46D] rounded-r-xl shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D3B] mb-2">Featured Group</p>
                        <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445] mb-4">
                            <EditableContent id="arts_dance_title" defaultContent="The Dance Club: A Legacy of Excellence" type="text" user={user} />
                        </h2>
                        <div className="text-[#252A32]/85 leading-relaxed">
                            <EditableContent
                                id="arts_dance_desc"
                                defaultContent="The Dance Club of our school has been one of the most active and successful groups in showcasing this spirit."
                                type="textarea"
                                user={user}
                            />
                        </div>
                        <div className="mt-5 pt-5 border-t border-[#2A3445]/10 text-[#252A32]/85 leading-relaxed whitespace-pre-line">
                            <EditableContent
                                id="arts_achievements_list"
                                defaultContent="Notable achievements include:
- 1st Prize in the Vengthlang YMA Cheerleading Competition (2014)
- 3rd Prize in the CCN Dance Competition (2015)
- 1st Prize in the Junior Category of Praise Dance (2016)
- 1st Prize in the Mizo Hnamlam Intihsiak (H/S category) in 2024"
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </article>

                    <article className="lg:col-span-5 p-7 sm:p-9 bg-[#2A3445] text-white rounded-xl border border-[#C5A46D]/40 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C5A46D] mb-2">Yearly Celebration</p>
                        <h2 className="font-serif-editorial text-2xl font-bold text-white mb-4">
                            <EditableContent id="arts_event_title" defaultContent="Annual Cultural Event" type="text" user={user} />
                        </h2>
                        <div className="text-[#F8F6F0]/88 leading-relaxed">
                            <EditableContent
                                id="arts_event_desc"
                                defaultContent="To further encourage cultural awareness and unity, the school organizes an Annual Cultural Event at the end of every calendar year."
                                type="textarea"
                                user={user}
                            />
                        </div>
                    </article>
                </section>

                <section className="pt-10 border-t border-[#C5A46D]/40">
                    <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445] mb-8">
                        <EditableContent id="arts_gallery_title" defaultContent="Glimpses of Our Culture" type="text" user={user} />
                    </h2>
                    <DynamicImageGrid id="arts_culture_gallery" user={user} displayType="grid" />
                </section>
            </div>
        </PublicPageShell>
    );
};

export default ArtsCulturePage;
