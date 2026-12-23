import React from 'react';
import EditableContent from '@/components/EditableContent';
import DynamicImageGrid from '@/components/DynamicImageGrid';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface EcoClubPageProps { user: User | null; }

const EcoClubPage: React.FC<EcoClubPageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Environment & Stewardship"
            title={<EditableContent id="eco_title" defaultContent="Eco Club – Growing Green Together" type="text" user={user} />}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Student Life', to: '/student-life' },
                { label: 'Eco Club' },
            ]}
            heroTone="navy"
            heroBackdrop={
                <EditableContent
                    id="eco_hero_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Eco Club"
                />
            }
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16 space-y-12">
                <article className="bg-white border border-[#142B49]/12 border-t-4 border-t-[#C5A46D] rounded-2xl p-7 sm:p-10 md:p-12 shadow-sm max-w-4xl">
                    <div className="space-y-5 text-base sm:text-[17px] text-[#252A32]/85 leading-relaxed">
                        <EditableContent
                            id="eco_intro"
                            defaultContent="The story of the Eco Club at Bethel Mission School began in 2022, when the government introduced the idea to schools across Mizoram."
                            type="textarea"
                            user={user}
                        />
                        <EditableContent
                            id="eco_planting"
                            defaultContent="Every year since then, the Eco Club has made it a tradition to plant trees and plants around our school."
                            type="textarea"
                            user={user}
                        />
                        <EditableContent
                            id="eco_cleaning"
                            defaultContent="But our efforts do not stop at the school gate. With brooms, gloves, and a lot of energy, the Eco Club students often step out into the Bethel Veng locality for cleaning drives."
                            type="textarea"
                            user={user}
                        />
                        <EditableContent
                            id="eco_trip"
                            defaultContent="One of the highlights of our Eco Club adventure was the three-day trip to Murlen National Park by our Class IX students in December 2023."
                            type="textarea"
                            user={user}
                        />
                        <EditableContent
                            id="eco_maa"
                            defaultContent="In 2025, we took part in a very special programme called Ek Ped Maa Ke Naam. Together with our parents, we planted 10 trees."
                            type="textarea"
                            user={user}
                        />
                    </div>
                    <div className="mt-7 pt-6 border-t border-[#C5A46D]/40 text-base sm:text-lg font-medium text-[#142B49] leading-relaxed">
                        <EditableContent
                            id="eco_conclusion"
                            defaultContent="The Eco Club of Bethel Mission School is more than just a club — it is a family of young caretakers of the earth. 🌱"
                            type="textarea"
                            user={user}
                        />
                    </div>
                </article>

                <section className="pt-4">
                    <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#142B49] mb-8">
                        <EditableContent id="eco_gallery_title" defaultContent="Club Activities in Pictures" type="text" user={user} />
                    </h2>
                    <DynamicImageGrid id="eco_club_gallery" user={user} displayType="grid" />
                </section>
            </div>
        </PublicPageShell>
    );
};

export default EcoClubPage;
