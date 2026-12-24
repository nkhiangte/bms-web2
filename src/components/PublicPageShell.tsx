import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const { Link } = ReactRouterDOM as any;

export interface PageBreadcrumb {
    label: string;
    to?: string;
}

interface PublicPageShellProps {
    eyebrow?: string;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    breadcrumbs?: PageBreadcrumb[];
    heroTone?: 'navy' | 'ivory';
    heroAlign?: 'left' | 'center';
    heroImageSrc?: string;
    heroImageAlt?: string;
    heroBackdrop?: React.ReactNode;
    heroChildren?: React.ReactNode;
    pageBgClassName?: string;
    containerClassName?: string;
    children: React.ReactNode;
}

const PublicPageShell: React.FC<PublicPageShellProps> = ({
    eyebrow,
    title,
    subtitle,
    breadcrumbs,
    heroTone = 'navy',
    heroAlign = 'left',
    heroImageSrc,
    heroImageAlt = 'Bethel Mission School, Champhai',
    heroBackdrop,
    heroChildren,
    pageBgClassName = 'bg-[#F8F6F0]',
    containerClassName = 'max-w-7xl',
    children,
}) => {
    const isNavy = heroTone === 'navy';
    const isCentered = heroAlign === 'center';

    return (
        <div className={`${pageBgClassName} text-[#252A32] min-h-[60vh]`}>
            <section
                className={`relative overflow-hidden border-b border-[#C5A46D]/40 ${
                    isNavy ? 'bg-[#2A3445] text-white' : 'bg-[#F8F6F0] text-[#2A3445]'
                }`}
            >
                {heroBackdrop ? (
                    <>
                        <div className="absolute inset-0 w-full h-full">{heroBackdrop}</div>
                        <div
                            aria-hidden="true"
                            className={`absolute inset-0 pointer-events-none ${
                                isNavy
                                    ? 'bg-gradient-to-r from-[#2A3445]/95 via-[#2A3445]/85 to-[#2A3445]/75'
                                    : 'bg-[#F8F6F0]/90'
                            }`}
                        />
                    </>
                ) : heroImageSrc ? (
                    <>
                        <img
                            src={heroImageSrc}
                            alt={heroImageAlt}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={e => {
                                (e.currentTarget as HTMLImageElement).style.display = 'none';
                            }}
                            className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div
                            aria-hidden="true"
                            className={`absolute inset-0 pointer-events-none ${
                                isNavy
                                    ? 'bg-gradient-to-r from-[#2A3445]/95 via-[#2A3445]/85 to-[#2A3445]/70'
                                    : 'bg-[#F8F6F0]/92'
                            }`}
                        />
                    </>
                ) : null}

                <div
                    className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName} py-12 sm:py-16`}
                >
                    {breadcrumbs && breadcrumbs.length > 0 && (
                        <nav
                            aria-label="Breadcrumb"
                            className={`mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold ${
                                isCentered ? 'justify-center' : 'justify-start'
                            } ${isNavy ? 'text-[#F8F6F0]/75' : 'text-[#252A32]/70'}`}
                        >
                            {breadcrumbs.map((crumb, idx) => {
                                const isLast = idx === breadcrumbs.length - 1;
                                return (
                                    <React.Fragment key={`${crumb.label}-${idx}`}>
                                        {idx > 0 && (
                                            <ChevronRight
                                                aria-hidden="true"
                                                className={`w-3.5 h-3.5 flex-shrink-0 ${
                                                    isNavy ? 'text-[#C5A46D]' : 'text-[#8C6D3B]'
                                                }`}
                                            />
                                        )}
                                        {crumb.to && !isLast ? (
                                            <Link
                                                to={crumb.to}
                                                className={`transition-colors ${
                                                    isNavy ? 'hover:text-[#C5A46D]' : 'hover:text-[#2A3445]'
                                                }`}
                                            >
                                                {crumb.label}
                                            </Link>
                                        ) : (
                                            <span
                                                aria-current={isLast ? 'page' : undefined}
                                                className={isNavy ? 'text-[#C5A46D]' : 'text-[#2A3445]'}
                                            >
                                                {crumb.label}
                                            </span>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </nav>
                    )}

                    <div className={isCentered ? 'max-w-3xl mx-auto text-center' : 'max-w-3xl'}>
                        {eyebrow && (
                            <p
                                className={`text-xs font-bold uppercase tracking-[0.2em] ${
                                    isNavy ? 'text-[#C5A46D]' : 'text-[#8C6D3B]'
                                }`}
                            >
                                {eyebrow}
                            </p>
                        )}
                        <h1
                            className={`font-serif-editorial mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.14] tracking-tight ${
                                isNavy ? 'text-white' : 'text-[#2A3445]'
                            }`}
                        >
                            {title}
                        </h1>
                        <div
                            className={`mt-4 h-[2px] w-16 bg-[#C5A46D] ${isCentered ? 'mx-auto' : ''}`}
                        />
                        {subtitle && (
                            <div
                                className={`mt-4 text-sm sm:text-base lg:text-lg leading-relaxed ${
                                    isNavy ? 'text-[#F8F6F0]/88' : 'text-[#252A32]/85'
                                }`}
                            >
                                {subtitle}
                            </div>
                        )}
                        {heroChildren && (
                            <div className={`mt-6 ${isCentered ? 'flex flex-wrap justify-center gap-3' : ''}`}>
                                {heroChildren}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {children}
        </div>
    );
};

export default PublicPageShell;
