import React, { useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import PublicHeader from '@/components/PublicHeader';
import PublicFooter from '@/components/PublicFooter';
import { WhatsappIcon } from '@/components/Icons';
import { User, NavMenuItem, NewsItem, AdmissionSettings } from '@/types';

const { Outlet, useLocation } = ReactRouterDOM as any;

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
    '/': {
        title: 'Bethel Mission School, Champhai | Nursery to Class X · bms04.com',
        description:
            'Bethel Mission School, Champhai, Mizoram (bms04.com) — Service to God & Men since 1996. Admissions open Nursery to Class X (MBSE) with hostel & HSLC excellence.',
    },
    '/about': {
        title: 'About Us | Bethel Mission School, Champhai',
        description:
            'Founded in 1996 in Bethel Veng, Champhai, Mizoram. Learn about our Christian values, heritage, leadership, and mission: Service to God & Men.',
    },
    '/history': {
        title: 'Our History | Bethel Mission School, Champhai',
        description:
            'Three decades of educational service, milestones, and growth at Bethel Mission School, Champhai since 1996.',
    },
    '/rules': {
        title: 'School Rules & Guidelines | Bethel Mission School, Champhai',
        description:
            'Official code of conduct, uniform standards, attendance expectations, and discipline policies at Bethel Mission School.',
    },
    '/academics': {
        title: 'Academics, Curriculum & Syllabus | Bethel Mission School, Champhai',
        description:
            'Explore MBSE Nursery to Class X curriculum, class-wise syllabus, textbooks, and HSLC top-ten academic achievements at Bethel Mission School.',
    },
    '/academics/curriculum': {
        title: 'Curriculum | Bethel Mission School, Champhai',
        description:
            'Structured MBSE curriculum from Nursery to Class X across languages, sciences, mathematics, social studies, and values education.',
    },
    '/syllabus': {
        title: 'Syllabus & Textbooks | Bethel Mission School, Champhai',
        description:
            'Class-wise syllabus and prescribed textbooks for Nursery to Class X students at Bethel Mission School.',
    },
    '/textbooks': {
        title: 'Prescribed Textbooks | Bethel Mission School, Champhai',
        description:
            'Prescribed textbook list and learning materials for Bethel Mission School, Champhai.',
    },
    '/routine': {
        title: 'Class & Exam Routines | Bethel Mission School, Champhai',
        description:
            'View class timetables and terminal examination schedules for Bethel Mission School, Champhai.',
    },
    '/admissions': {
        title: 'Admissions 2027 & Fee Structure | Bethel Mission School, Champhai',
        description:
            'Apply for Nursery to Class X admission at Bethel Mission School, Champhai. View transparent fee structure, required documents, prospectus, and WhatsApp inquiry.',
    },
    '/admissions/online': {
        title: 'Online Admission Application | Bethel Mission School, Champhai',
        description:
            'Submit your online admission application for Nursery to Class X at Bethel Mission School, Champhai.',
    },
    '/admissions/status': {
        title: 'Check Admission Status | Bethel Mission School, Champhai',
        description:
            'Track your submitted online admission application status at Bethel Mission School, Champhai.',
    },
    '/supplies': {
        title: 'Uniforms & School Supplies | Bethel Mission School, Champhai',
        description:
            'School uniform specifications, sizes, and required student supplies for Bethel Mission School, Champhai.',
    },
    '/contact': {
        title: 'Contact Us | Bethel Mission School, Champhai',
        description:
            'Contact Bethel Mission School, Bethel Veng, Champhai, Mizoram 796321. Phone/WhatsApp +91 9862148342, Email bms@bms04.com, and school office hours.',
    },
    '/fees': {
        title: 'Fee Structure | Bethel Mission School, Champhai',
        description:
            'Official tuition, admission, and annual fee structure from Nursery to Class X at Bethel Mission School, Champhai.',
    },
    '/facilities': {
        title: 'Campus Facilities | Bethel Mission School, Champhai',
        description:
            'Explore science laboratories, library, computer lab, smart classrooms, and sports facilities at Bethel Mission School, Champhai.',
    },
    '/infrastructure': {
        title: 'Campus Infrastructure | Bethel Mission School, Champhai',
        description:
            'Overview of campus buildings, classrooms, learning spaces, and infrastructure at Bethel Mission School, Champhai.',
    },
    '/faculty': {
        title: 'Faculty & Staff | Bethel Mission School, Champhai',
        description:
            'Meet the dedicated and experienced teaching faculty and administration at Bethel Mission School, Champhai, Mizoram.',
    },
    '/gallery': {
        title: 'Photo Gallery | Bethel Mission School, Champhai',
        description:
            'Campus photos, annual day highlights, science exhibitions, sports, and student life at Bethel Mission School, Champhai.',
    },
    '/news': {
        title: 'Latest News & Notices | Bethel Mission School, Champhai',
        description:
            'Official school announcements, exam updates, holiday notices, and upcoming events at Bethel Mission School, Champhai.',
    },
    '/podcasts': {
        title: 'School Podcasts | Bethel Mission School, Champhai',
        description:
            'Listen to audio programs, assemblies, and educational podcasts from Bethel Mission School, Champhai.',
    },
    '/hostel': {
        title: 'Residential Hostel | Bethel Mission School, Champhai',
        description:
            'Safe, disciplined, and supportive residential hostel facilities for students in Champhai, Mizoram.',
    },
    '/student-life': {
        title: 'Student Life | Bethel Mission School, Champhai',
        description:
            'Discover co-curricular clubs, leadership, NCC, sports, cultural celebrations, and community life at Bethel Mission School.',
    },
    '/ncc': {
        title: 'NCC Unit | Bethel Mission School, Champhai',
        description:
            'National Cadet Corps training, parades, discipline, and leadership activities at Bethel Mission School.',
    },
    '/arts-culture': {
        title: 'Arts & Culture | Bethel Mission School, Champhai',
        description:
            'Music, choir, traditional Mizo dance, drama, and cultural celebrations at Bethel Mission School.',
    },
    '/eco-club': {
        title: 'Eco Club | Bethel Mission School, Champhai',
        description:
            'Environmental awareness, sustainability drives, and nature stewardship initiatives at Bethel Mission School.',
    },
    '/achievements': {
        title: 'Academic & Science Achievements | Bethel Mission School, Champhai',
        description:
            'MBSE HSLC rank holders, INSPIRE MANAK awards, NCSC qualifiers, and State Maths winners from Bethel Mission School.',
    },
    '/achievements/academic': {
        title: 'MBSE HSLC Academic Achievements | Bethel Mission School, Champhai',
        description:
            'Top-ten state rank holders, distinction records, and MBSE HSLC board examination excellence at Bethel Mission School.',
    },
    '/achievements/sports': {
        title: 'Sports Achievements | Bethel Mission School, Champhai',
        description:
            'District and state-level athletics, basketball, and sports honours won by Bethel Mission School students.',
    },
    '/achievements/quiz': {
        title: 'Quiz Club Achievements | Bethel Mission School, Champhai',
        description:
            'Inter-school, district, and state quiz achievements by Bethel Mission School students.',
    },
    '/achievements/science': {
        title: 'Science & Maths Achievements | Bethel Mission School, Champhai',
        description:
            'INSPIRE MANAK, National Children Science Congress (NCSC), State Maths Competition, and SLSMEE honors.',
    },
    '/achievements/science/slsmee': {
        title: 'SLSMEE Honours | Bethel Mission School, Champhai',
        description:
            'State Level Science, Mathematics & Environment Exhibition awards and national qualifiers from Bethel Mission School.',
    },
    '/achievements/science/inspire-award': {
        title: 'INSPIRE MANAK Awards | Bethel Mission School, Champhai',
        description:
            'INSPIRE MANAK state winners and national exhibition selections from Bethel Mission School, Champhai.',
    },
    '/achievements/science/ncsc': {
        title: 'NCSC Achievements | Bethel Mission School, Champhai',
        description:
            "National Children's Science Congress projects and qualifiers from Bethel Mission School, Champhai.",
    },
    '/achievements/science/science-tour': {
        title: 'Science Tours | Bethel Mission School, Champhai',
        description:
            'Educational science excursions and research exposure tours organized by Bethel Mission School.',
    },
    '/achievements/science/incentive-awards': {
        title: 'Incentive Awards | Bethel Mission School, Champhai',
        description:
            'Academic and scientific incentive award recipients from Bethel Mission School, Champhai.',
    },
    '/achievements/science/mathematics-competition': {
        title: 'State Mathematics Competition | Bethel Mission School, Champhai',
        description:
            'Mizoram Mathematics Society competition winners from Bethel Mission School, Champhai.',
    },
    '/disclosure': {
        title: 'Mandatory Public Disclosure | Bethel Mission School, Champhai',
        description:
            'Official school affiliation, safety certificates, infrastructure, and academic public disclosure for Bethel Mission School, Champhai.',
    },
    '/privacy': {
        title: 'Privacy Policy | Bethel Mission School, Champhai',
        description:
            'Privacy practices and data handling guidelines for the Bethel Mission School website and portal.',
    },
    '/sitemap': {
        title: 'Sitemap | Bethel Mission School, Champhai',
        description:
            'Browse all public pages and sections of the Bethel Mission School website.',
    },
};

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
    let el = document.head.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

interface PublicLayoutProps {
    user: User | null;
    navigation: NavMenuItem[];
    news?: NewsItem[];
    admissionSettings?: AdmissionSettings;
}

const FLOATING_WHATSAPP_URL =
    'https://wa.me/919862148342?text=' +
    encodeURIComponent('Hello, I want admission for Class ___ at Bethel Mission School');

const PublicLayout: React.FC<PublicLayoutProps> = ({ user, navigation }) => {
    const location = useLocation();

    useEffect(() => {
        const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
        const meta = ROUTE_SEO[cleanPath] || {
            title: 'Bethel Mission School, Champhai | bms04.com',
            description:
                'Bethel Mission School, Champhai, Mizoram (Est. 1996) — Service to God & Men. MBSE English Medium School from Nursery to Class X.',
        };

        document.title = meta.title;
        const canonicalUrl = `https://www.bms04.com${cleanPath === '/' ? '/' : cleanPath}`;

        let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', canonicalUrl);

        upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
        upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
        upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
        upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
        upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
        upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
        upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    }, [location.pathname]);

    return (
        <div className="bms-public-site min-h-screen flex flex-col bg-white text-[#252A32]">
            <a href="#main-content" className="bms-skip-link">
                Skip to main content
            </a>
            <PublicHeader user={user} navigation={navigation} />
            <main id="main-content" className="flex-grow focus:outline-none" tabIndex={-1}>
                <Outlet />
            </main>
            <PublicFooter />

            {/* Persistent Floating WhatsApp Admission Button (compact icon on small phones) */}
            <a
                href={FLOATING_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp for Admission"
                title="WhatsApp Admission"
                className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:min-h-[44px] sm:px-4 sm:py-2.5 rounded-full bg-[#142B49] hover:bg-[#1C3B63] text-[#F8F6F0] font-bold text-xs sm:text-sm border border-[#C5A46D] shadow-lg transition-transform hover:scale-105"
            >
                <WhatsappIcon className="w-5 h-5 flex-shrink-0 text-[#C5A46D]" />
                <span className="hidden sm:inline">WhatsApp Admission</span>
            </a>
        </div>
    );
};

export default PublicLayout;
