import React from 'react';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from '@/components/Icons';

const SOCIAL_LINKS = [
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/bethel.ms',
        icon: FacebookIcon,
    },
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/bms_champhai/',
        icon: InstagramIcon,
    },
    {
        name: 'YouTube',
        href: 'https://www.youtube.com/@BethelMissionSchoolChamphai',
        icon: YouTubeIcon,
    },
];

const SocialMediaPlugins: React.FC = () => {
    return (
        <section
            aria-label="Follow Bethel Mission School"
            className="py-10 bg-[#F8F6F0] border-t border-[#142B49]/12"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D3B]">
                    Follow Us
                </p>

                <div className="flex items-center gap-3.5">
                    {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                        <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            title={name}
                            className="w-11 h-11 rounded-md bg-[#142B49] hover:bg-[#1C3B63] text-[#C5A46D] hover:text-white border border-[#142B49] inline-flex items-center justify-center transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F0]"
                        >
                            <span className="sr-only">{name}</span>
                            <Icon className="w-5 h-5" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialMediaPlugins;
