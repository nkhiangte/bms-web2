import React from 'react';
import { User } from '@/types';
import EditableContent from '@/components/EditableContent';
import DynamicImageGrid, { GridItem } from '@/components/DynamicImageGrid';
import PublicPageShell from '@/components/PublicPageShell';

interface InfrastructurePageProps { user: User | null; }

const defaultInfraItems: GridItem[] = [
    { id: 'infra_1', title: 'Classrooms', caption: 'Well-ventilated and spacious classrooms designed for an optimal learning environment.', imageSrc: '/assets/school/campus.jpg' },
    { id: 'infra_2', title: 'Science Laboratories', caption: 'Fully equipped labs for Physics, Chemistry, and Biology to foster practical learning.', imageSrc: '/assets/school/campus.jpg' },
    { id: 'infra_3', title: 'Library', caption: 'A well-stocked library with a vast collection of books and learning resources.', imageSrc: '/assets/school/campus.jpg' },
    { id: 'infra_4', title: 'Playground', caption: 'Basketball and volleyball courts, and ample space for morning assembly and sports.', imageSrc: '/assets/school/campus.jpg' },
    { id: 'infra_5', title: 'School Campus', caption: 'A serene and safe environment located in Bethel Veng, Champhai.', imageSrc: '/assets/school/campus.jpg' },
    { id: 'infra_6', title: 'Activities & Events', caption: 'Dedicated spaces for art, culture, and various co-curricular activities.', imageSrc: '/assets/school/campus.jpg' },
];

const InfrastructurePage: React.FC<InfrastructurePageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Campus & Facilities"
            title={<EditableContent id="infra_hero_title" defaultContent="Our Infrastructure" type="text" user={user} />}
            subtitle={<EditableContent id="infra_hero_subtitle" defaultContent="Building a Strong Foundation for Future Leaders" type="text" user={user} />}
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Facilities', to: '/facilities' },
                { label: 'Infrastructure' },
            ]}
            heroTone="navy"
            heroBackdrop={
                <EditableContent
                    id="infra_hero_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Infrastructure Hero"
                />
            }
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 sm:py-16">
                <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
                    <div className="text-base sm:text-lg text-[#252A32]/85 leading-relaxed">
                        <EditableContent
                            id="infra_intro_desc"
                            defaultContent="Our campus is thoughtfully designed to provide a safe, stimulating, and resource-rich environment that supports academic learning, creative exploration, and physical well-being."
                            type="textarea"
                            user={user}
                        />
                    </div>
                </div>
                <DynamicImageGrid id="infrastructure_grid" user={user} defaultItems={defaultInfraItems} />
            </div>
        </PublicPageShell>
    );
};

export default InfrastructurePage;
