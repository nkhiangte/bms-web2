import React, { useEffect, useRef, useState } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import {
    Home,
    Info,
    GraduationCap,
    FileText,
    Phone,
    Image as ImageIcon,
    User as LucideUser,
    Menu,
    X,
    ChevronDown,
} from 'lucide-react';
import { User, NavMenuItem } from '@/types';

const { Link, useLocation } = ReactRouterDOM as any;

interface PublicHeaderProps {
    user: User | null;
    navigation?: NavMenuItem[];
}

interface SubMenuItem {
    id: string;
    label: string;
    path: string;
}

const ABOUT_SUBMENU: SubMenuItem[] = [
    { id: 'faculty', label: 'Faculty', path: '/faculty' },
    { id: 'facilities', label: 'Facilities', path: '/facilities' },
];

const ADMISSIONS_SUBMENU: SubMenuItem[] = [
    { id: 'fees', label: 'Fees', path: '/fees' },
];

const PublicHeader: React.FC<PublicHeaderProps> = ({ user }) => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDesktopMenu, setOpenDesktopMenu] = useState<'about' | 'admissions' | null>(null);
    const [openMobileMenus, setOpenMobileMenus] = useState<{ about: boolean; admissions: boolean }>({
        about: false,
        admissions: false,
    });
    const headerRef = useRef<HTMLElement | null>(null);

    const dashboardLink = user?.role === 'parent' ? '/portal/parent-dashboard' : '/portal/dashboard';
    const currentPath = ((location?.pathname as string) || '/').replace(/\/+$/, '') || '/';

    const isHomeActive = currentPath === '/';
    const isAboutActive = currentPath === '/about';
    const isFacultyActive = currentPath === '/faculty';
    const isFacilitiesActive = currentPath === '/facilities';
    const isAcademicsActive = currentPath === '/academics' || currentPath.startsWith('/academics/');
    const isGalleryActive = currentPath === '/gallery' || currentPath.startsWith('/gallery/');
    const isContactActive = currentPath === '/contact';
    const isAdmissionsActive = currentPath === '/admissions' || currentPath.startsWith('/admissions/');
    const isFeesActive = currentPath === '/fees';

    const desktopLinkClass = (active: boolean) =>
        `inline-flex items-center gap-1 lg:px-2 xl:px-3 py-2 rounded-md lg:text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
            active
                ? 'text-[#2A3445] bg-[#F8F6F0] border-b-2 border-[#C5A46D]'
                : 'text-[#252A32] hover:text-[#2A3445] hover:bg-[#F8F6F0]/70 border-b-2 border-transparent'
        }`;

    const dropdownItemClass = (active: boolean) =>
        `block px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
            active
                ? 'bg-[#F8F6F0] text-[#2A3445] border-b border-[#C5A46D]/60'
                : 'text-[#252A32] hover:bg-[#F8F6F0]/80 hover:text-[#2A3445]'
        }`;

    useEffect(() => {
        setOpenDesktopMenu(null);
        setIsMobileMenuOpen(false);
    }, [currentPath]);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
                setOpenDesktopMenu(null);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpenDesktopMenu(null);
                setIsMobileMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const closeAllMenus = () => {
        setOpenDesktopMenu(null);
        setIsMobileMenuOpen(false);
    };

    const toggleMobileSubmenu = (key: 'about' | 'admissions') => {
        setOpenMobileMenus(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const isSubActive = (path: string) => {
        if (path === '/faculty') return isFacultyActive;
        if (path === '/facilities') return isFacilitiesActive;
        if (path === '/fees') return isFeesActive;
        return currentPath === path;
    };

    return (
        <header
            ref={headerRef}
            className="bg-white/95 backdrop-blur-md sticky top-0 z-30 border-t-2 border-t-[#C5A46D] border-b border-[#2A3445]/12 shadow-sm"
        >
            <div className="container mx-auto px-3 sm:px-6 lg:px-8 max-w-7xl">
                <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
                    {/* Brand: Crest + School Name + Motto */}
                    <Link
                        to="/"
                        onClick={closeAllMenus}
                        className="flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink"
                    >
                        <img
                            src="/assets/school/bms-logo-color.png"
                            alt="Bethel Mission School Logo"
                            className="h-10 sm:h-12 w-auto flex-shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                            <span className="font-serif-editorial block font-bold text-[#2A3445] text-base lg:text-[17px] xl:text-xl leading-tight tracking-tight truncate">
                                Bethel Mission School
                            </span>
                            <span className="block text-[11px] sm:text-xs font-medium text-[#8C6D3B] tracking-wide truncate">
                                Service to God &amp; Men &middot; Est. 1996
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-shrink-0">
                        <Link to="/" onClick={closeAllMenus} className={desktopLinkClass(isHomeActive)}>
                            <span>Home</span>
                        </Link>

                        {/* About Us with Faculty & Facilities Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setOpenDesktopMenu('about')}
                            onMouseLeave={() => setOpenDesktopMenu(prev => (prev === 'about' ? null : prev))}
                        >
                            <div
                                className={`inline-flex items-center rounded-md transition-colors ${
                                    isAboutActive
                                        ? 'text-[#2A3445] bg-[#F8F6F0] border-b-2 border-[#C5A46D]'
                                        : 'text-[#252A32] hover:text-[#2A3445] hover:bg-[#F8F6F0]/70 border-b-2 border-transparent'
                                }`}
                            >
                                <Link
                                    to="/about"
                                    onClick={closeAllMenus}
                                    className="inline-flex items-center pl-2 xl:pl-3 pr-1 py-2 lg:text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0"
                                >
                                    <span>About Us</span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setOpenDesktopMenu(prev => (prev === 'about' ? null : 'about'))}
                                    aria-label="Toggle About Us menu"
                                    aria-expanded={openDesktopMenu === 'about'}
                                    className="inline-flex items-center justify-center pr-1.5 xl:pr-2 py-2 text-[#8C6D3B] hover:text-[#2A3445] cursor-pointer"
                                >
                                    <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                            openDesktopMenu === 'about' ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                            </div>

                            {openDesktopMenu === 'about' && (
                                <div className="absolute left-0 top-full pt-1.5 z-50 min-w-[180px]">
                                    <div className="bg-white border border-[#2A3445]/15 border-t-2 border-t-[#C5A46D] rounded-md shadow-lg py-1 overflow-hidden">
                                        {ABOUT_SUBMENU.map(sub => (
                                            <Link
                                                key={sub.id}
                                                to={sub.path}
                                                onClick={closeAllMenus}
                                                className={dropdownItemClass(isSubActive(sub.path))}
                                            >
                                                {sub.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link to="/academics" onClick={closeAllMenus} className={desktopLinkClass(isAcademicsActive)}>
                            <span>Academics</span>
                        </Link>

                        <Link to="/gallery" onClick={closeAllMenus} className={desktopLinkClass(isGalleryActive)}>
                            <span>Gallery</span>
                        </Link>

                        <Link to="/contact" onClick={closeAllMenus} className={desktopLinkClass(isContactActive)}>
                            <span>Contact</span>
                        </Link>
                    </nav>

                    {/* Right Zone: Solid Admissions Split Button + Dashboard / Login + Mobile Hamburger */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        {/* Desktop Solid Admissions Split Button with Fees Dropdown */}
                        <div className="relative hidden lg:block">
                            <div
                                className={`inline-flex items-stretch rounded-md bg-[#2A3445] text-white border transition-colors ${
                                    isAdmissionsActive
                                        ? 'border-[#C5A46D] ring-1 ring-[#C5A46D]'
                                        : 'border-[#2A3445]'
                                }`}
                            >
                                <Link
                                    to="/admissions"
                                    onClick={closeAllMenus}
                                    className="inline-flex items-center gap-1.5 lg:px-3 xl:px-4 min-h-[38px] xl:min-h-[40px] lg:text-[13px] xl:text-sm font-bold text-white hover:bg-[#2A3445] rounded-l-md transition-colors whitespace-nowrap shrink-0"
                                >
                                    <span>Admissions</span>
                                </Link>
                                <span aria-hidden="true" className="w-px bg-white/20 my-2" />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenDesktopMenu(prev => (prev === 'admissions' ? null : 'admissions'))
                                    }
                                    aria-label="Toggle Admissions menu"
                                    aria-expanded={openDesktopMenu === 'admissions'}
                                    className="inline-flex items-center justify-center px-2 min-h-[38px] xl:min-h-[40px] text-[#C5A46D] hover:bg-[#2A3445] hover:text-white rounded-r-md transition-colors cursor-pointer"
                                >
                                    <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                            openDesktopMenu === 'admissions' ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                            </div>

                            {openDesktopMenu === 'admissions' && (
                                <div className="absolute right-0 top-full pt-1.5 z-50 min-w-[160px]">
                                    <div className="bg-white border border-[#2A3445]/15 border-t-2 border-t-[#C5A46D] rounded-md shadow-lg py-1 overflow-hidden">
                                        {ADMISSIONS_SUBMENU.map(sub => (
                                            <Link
                                                key={sub.id}
                                                to={sub.path}
                                                onClick={closeAllMenus}
                                                className={dropdownItemClass(isSubActive(sub.path))}
                                            >
                                                {sub.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {user ? (
                            <Link
                                to={dashboardLink}
                                onClick={closeAllMenus}
                                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 xl:px-4 min-h-[38px] xl:min-h-[40px] bg-white hover:bg-[#2A3445] text-[#2A3445] hover:text-white font-semibold text-xs sm:text-[13px] xl:text-sm rounded-md border border-[#2A3445]/35 transition-colors whitespace-nowrap shrink-0"
                            >
                                <LucideUser className="w-4 h-4 flex-shrink-0" />
                                <span>Dashboard</span>
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                onClick={closeAllMenus}
                                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 xl:px-4 min-h-[38px] xl:min-h-[40px] bg-white hover:bg-[#2A3445] text-[#2A3445] hover:text-white font-semibold text-xs sm:text-[13px] xl:text-sm rounded-md border border-[#2A3445]/35 transition-colors whitespace-nowrap shrink-0"
                            >
                                <LucideUser className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                                <span>Student / Staff Login</span>
                            </Link>
                        )}

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(prev => !prev)}
                            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={isMobileMenuOpen}
                            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#2A3445] text-white hover:bg-[#2A3445] transition-colors flex-shrink-0 cursor-pointer"
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Hamburger Drawer */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-[#2A3445] text-white border-t border-[#C5A46D]/40">
                    <nav aria-label="Mobile navigation" className="container mx-auto px-3 py-3 space-y-1.5">
                        <Link
                            to="/"
                            onClick={closeAllMenus}
                            className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                                isHomeActive
                                    ? 'bg-[#1D3B62] text-[#F8F6F0] border-l-2 border-[#C5A46D]'
                                    : 'text-white hover:bg-[#1D3B62] hover:text-[#F8F6F0]'
                            }`}
                        >
                            <Home className="w-4 h-4 flex-shrink-0 text-[#C5A46D]" />
                            <span>Home</span>
                        </Link>

                        {/* Mobile Collapsible About Us */}
                        <div>
                            <div
                                className={`flex items-stretch rounded-md transition-colors ${
                                    isAboutActive
                                        ? 'bg-[#1D3B62] text-[#F8F6F0] border-l-2 border-[#C5A46D]'
                                        : 'text-white hover:bg-[#1D3B62]'
                                }`}
                            >
                                <Link
                                    to="/about"
                                    onClick={closeAllMenus}
                                    className="flex-1 flex items-center gap-3 min-h-[48px] px-4 py-2.5 text-base font-semibold"
                                >
                                    <Info className="w-4 h-4 flex-shrink-0 text-[#C5A46D]" />
                                    <span>About Us</span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => toggleMobileSubmenu('about')}
                                    aria-label="Toggle About Us submenu"
                                    aria-expanded={openMobileMenus.about}
                                    className="inline-flex items-center justify-center w-12 min-h-[48px] text-[#C5A46D] hover:text-white cursor-pointer"
                                >
                                    <ChevronDown
                                        className={`w-4 h-4 transition-transform duration-150 ${
                                            openMobileMenus.about ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                            </div>
                            {openMobileMenus.about && (
                                <div className="mt-1 pl-9 pr-2 space-y-1">
                                    {ABOUT_SUBMENU.map(sub => {
                                        const active = isSubActive(sub.path);
                                        return (
                                            <Link
                                                key={sub.id}
                                                to={sub.path}
                                                onClick={closeAllMenus}
                                                className={`flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                                                    active
                                                        ? 'bg-[#1D3B62] text-[#C5A46D] border-l-2 border-[#C5A46D]'
                                                        : 'text-[#F8F6F0]/85 hover:bg-[#1D3B62] hover:text-white'
                                                }`}
                                            >
                                                {sub.label}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <Link
                            to="/academics"
                            onClick={closeAllMenus}
                            className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                                isAcademicsActive
                                    ? 'bg-[#1D3B62] text-[#F8F6F0] border-l-2 border-[#C5A46D]'
                                    : 'text-white hover:bg-[#1D3B62] hover:text-[#F8F6F0]'
                            }`}
                        >
                            <GraduationCap className="w-4 h-4 flex-shrink-0 text-[#C5A46D]" />
                            <span>Academics</span>
                        </Link>

                        <Link
                            to="/gallery"
                            onClick={closeAllMenus}
                            className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                                isGalleryActive
                                    ? 'bg-[#1D3B62] text-[#F8F6F0] border-l-2 border-[#C5A46D]'
                                    : 'text-white hover:bg-[#1D3B62] hover:text-[#F8F6F0]'
                            }`}
                        >
                            <ImageIcon className="w-4 h-4 flex-shrink-0 text-[#C5A46D]" />
                            <span>Gallery</span>
                        </Link>

                        <Link
                            to="/contact"
                            onClick={closeAllMenus}
                            className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                                isContactActive
                                    ? 'bg-[#1D3B62] text-[#F8F6F0] border-l-2 border-[#C5A46D]'
                                    : 'text-white hover:bg-[#1D3B62] hover:text-[#F8F6F0]'
                            }`}
                        >
                            <Phone className="w-4 h-4 flex-shrink-0 text-[#C5A46D]" />
                            <span>Contact</span>
                        </Link>

                        {/* Mobile Collapsible Admissions */}
                        <div className="pt-1">
                            <div
                                className={`flex items-stretch rounded-md bg-[#C5A46D] text-[#2A3445] transition-colors ${
                                    isAdmissionsActive ? 'ring-2 ring-white' : ''
                                }`}
                            >
                                <Link
                                    to="/admissions"
                                    onClick={closeAllMenus}
                                    className="flex-1 flex items-center gap-3 min-h-[48px] px-4 py-2.5 text-base font-bold"
                                >
                                    <FileText className="w-4 h-4 flex-shrink-0 text-[#2A3445]" />
                                    <span>Admissions</span>
                                </Link>
                                <span aria-hidden="true" className="w-px bg-[#2A3445]/20 my-2.5" />
                                <button
                                    type="button"
                                    onClick={() => toggleMobileSubmenu('admissions')}
                                    aria-label="Toggle Admissions submenu"
                                    aria-expanded={openMobileMenus.admissions}
                                    className="inline-flex items-center justify-center w-12 min-h-[48px] text-[#2A3445] hover:bg-[#B8955C] rounded-r-md cursor-pointer"
                                >
                                    <ChevronDown
                                        className={`w-4 h-4 transition-transform duration-150 ${
                                            openMobileMenus.admissions ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                            </div>
                            {openMobileMenus.admissions && (
                                <div className="mt-1 pl-9 pr-2 space-y-1">
                                    {ADMISSIONS_SUBMENU.map(sub => {
                                        const active = isSubActive(sub.path);
                                        return (
                                            <Link
                                                key={sub.id}
                                                to={sub.path}
                                                onClick={closeAllMenus}
                                                className={`flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                                                    active
                                                        ? 'bg-[#1D3B62] text-[#C5A46D] border-l-2 border-[#C5A46D]'
                                                        : 'text-[#F8F6F0]/85 hover:bg-[#1D3B62] hover:text-white'
                                                }`}
                                            >
                                                {sub.label}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default PublicHeader;
