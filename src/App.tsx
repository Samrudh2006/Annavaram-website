import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { teLabel } from './data/teLabels';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { Navbar } from './components/Header/Navbar';
import { ScrollProgress } from './components/Navigation/ScrollProgress';
import { SmoothScroll } from './components/Navigation/SmoothScroll';
import { scrollToTarget } from './lib/motionCore';
import { BackToTopButton } from './components/Navigation/BackToTopButton';
import { ErrorBoundary } from './components/Navigation/ErrorBoundary';
import { UnofficialBanner } from './components/Header/UnofficialBanner';
import { Footer } from './components/Footer/Footer';
// The floating docks (assistant, accessibility, feedback) are below the fold and
// only matter after first paint, so they load after the page is interactive.
const SevaMitraWidget = lazy(() =>
  import('./components/SevaMitra/SevaMitraWidget').then((m) => ({ default: m.SevaMitraWidget })),
);
const AccessibilityPanel = lazy(() =>
  import('./components/Accessibility/AccessibilityPanel').then((m) => ({ default: m.AccessibilityPanel })),
);
const FeedbackCard = lazy(() =>
  import('./components/Feedback/FeedbackCard').then((m) => ({ default: m.FeedbackCard })),
);
import { HomePage } from './pages/Home/HomePage';

const AboutPage = lazy(() => import('./pages/About/AboutPage').then((m) => ({ default: m.AboutPage })));
const DarshanSevasPage = lazy(() => import('./pages/Darshan/DarshanSevasPage').then((m) => ({ default: m.DarshanSevasPage })));
const FestivalsPage = lazy(() => import('./pages/Festivals/FestivalsPage').then((m) => ({ default: m.FestivalsPage })));
const StayGuidePage = lazy(() => import('./pages/StayGuide/StayGuidePage').then((m) => ({ default: m.StayGuidePage })));
const ChecklistPage = lazy(() => import('./pages/Checklist/ChecklistPage').then((m) => ({ default: m.ChecklistPage })));
const GalleryPage = lazy(() => import('./pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const FAQContactPage = lazy(() => import('./pages/FAQContact/FAQContactPage').then((m) => ({ default: m.FAQContactPage })));
const PaatasalaPage = lazy(() => import('./pages/Paatasala/PaatasalaPage').then((m) => ({ default: m.PaatasalaPage })));
const AdminPortalPage = lazy(() => import('./pages/Admin/AdminPortalPage').then((m) => ({ default: m.AdminPortalPage })));
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam | Annavaram',
    description:
      'Ratnagiri Royal Heritage portal for Annavaram Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam: verified darshan timings, Vrathams, festivals, and pilgrim guide.',
  },
  '/about': {
    title: 'About Ratnagiri & Temple History | Annavaram Devasthanam',
    description:
      'Explore the 1891 origin, Sthala Purana, chariot-shaped architecture, Yantralayam, and 1943 Sundial of Annavaram Devasthanam.',
  },
  '/darshan-sevas': {
    title: 'Darshan, Vrathams & Sevas | Annavaram Devasthanam',
    description:
      'Verified daily darshan timings (3:30 AM–9:00 PM), Sarva & Seegra Darshan, Satyanarayana Swamy Vratham rates, Godhuma Ravva Prasadam, and official booking links.',
  },
  '/festivals': {
    title: 'Festivals & Lunar Calendar | Annavaram Devasthanam',
    description:
      'Vaishakha Kalyana Mahotsavam, Kartika Masam Pampa Teppotsavam, Sri Jayanthi, and recurring Telugu lunar festival calendar at Annavaram.',
  },
  '/stay-guide': {
    title: 'Stay, Visit Planner & Travel Map | Annavaram Devasthanam',
    description:
      'Interactive Visit Planner, hilltop guest houses (Central Information Center +91-8868-239999), dress code, Ghat Road vs Steps guide, and OpenStreetMap directions to Ratnagiri.',
  },
  '/gallery': {
    title: 'Digital Heritage Gallery & Films | Annavaram Devasthanam',
    description:
      'Authentic Wikimedia Commons & devotional photography, HD heritage films, lightbox archive, and provenance manifest for Annavaram Temple.',
  },
  '/checklist': {
    title: 'Pilgrim Checklist: What to Bring, Dress Code & Rules | Annavaram Devasthanam',
    description:
      'Printable pilgrim checklist for the Ratnagiri yatra: what to carry, traditional dress code, temple code of conduct, helplines, and free Annadanam, compiled from official Devasthanam information.',
  },
  '/faq-contact': {
    title: 'FAQ, Helplines & Source Register | Annavaram Devasthanam',
    description:
      'Searchable pilgrim FAQ, verified Devasthanam telephone helplines, official portals, and source verification register.',
  },
  '/paatasala': {
    title: 'Smartha Agama Paatasala | Annavaram Devasthanam',
    description:
      'The devasthanam Vedic and Agama school on Ratnagiri hill: what the official site publishes, what its principal describes, and what is still unverified.',
  },
  '/admin': {
    title: 'Admin Portal & Payments Demo | Annavaram Devasthanam',
    description:
      'Devasthanam administration preview with role-based sign-in, live queue controls, and Seva/Annadanam checkout receipt demo.',
  },
};

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname] ?? {
      title: 'Page Not Found | Annavaram Devasthanam',
      description: ROUTE_META['/'].description,
    };
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}${pathname === '/' ? '/' : pathname}`;

    if (hash) {
      // The target may not exist yet (lazy route chunk still loading): retry briefly.
      // Jump immediately once found, then re-correct after layout settles.
      const targetId = hash.slice(1);
      let attempts = 0;
      const tryScroll = () => {
        const target = document.getElementById(targetId);
        if (target) {
          scrollToTarget(target, true);
          window.setTimeout(() => {
            const settled = document.getElementById(targetId);
            if (settled) scrollToTarget(settled, true);
          }, 900);
          return;
        }
        if (attempts++ < 30) window.setTimeout(tryScroll, 100);
      };
      tryScroll();
      return;
    }
    scrollToTarget(0, true);
  }, [pathname, hash]);

  return null;
};

const SkipLabel: React.FC = () => {
  const { lang } = useLanguage();
  return <>{teLabel('Skip to main content', lang)}</>;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#FBF7F0] text-[#2E0B14] text-sm">
    Loading sacred heritage view...
  </div>
);

export function App() {
  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <SmoothScroll />
          <ScrollManager />
          <ScrollProgress />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#F5A623] focus:text-[#2E0B14] focus:font-semibold"
          >
            <SkipLabel />
          </a>
          <UnofficialBanner />
          <Navbar />
          <div id="main-content" tabIndex={-1} style={{ outline: 'none' }}>
            <ErrorBoundary>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/darshan-sevas" element={<DarshanSevasPage />} />
                  <Route path="/festivals" element={<FestivalsPage />} />
                  <Route path="/stay-guide" element={<StayGuidePage />} />
                  <Route path="/checklist" element={<ChecklistPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/faq-contact" element={<FAQContactPage />} />
                  <Route path="/paatasala" element={<PaatasalaPage />} />
                  <Route path="/admin" element={<AdminPortalPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </div>
          <Footer />
          <BackToTopButton />
          <Suspense fallback={null}>
            <AccessibilityPanel />
            <SevaMitraWidget />
            <FeedbackCard />
          </Suspense>
        </BrowserRouter>
      </LanguageProvider>
    </AccessibilityProvider>
  );
}

export default App;
