import React, { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { teLabel } from './data/teLabels';
import { siteBase, splitLangPath, stripBase, withLang } from './lib/langRoute';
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
// The assistant's pill belongs to the first screen, so it is imported eagerly:
// behind a lazy chunk the corner stayed empty for the first seconds on a phone.
import { SevaMitraWidget } from './components/SevaMitra/SevaMitraWidget';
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
// The Devasthanam records (donations, notices, tenders, RTI, trust board, video
// gallery) share one lazy chunk: they are visited rarely, and grouping them keeps
// six small page modules out of the first-load bundle.
const DonationsPage = lazy(() => import('./pages/Official/OfficialPages').then((m) => ({ default: m.DonationsPage })));
const NoticesPage = lazy(() => import('./pages/Official/OfficialPages').then((m) => ({ default: m.NoticesPage })));
const TendersPage = lazy(() => import('./pages/Official/OfficialPages').then((m) => ({ default: m.TendersPage })));
const RtiPage = lazy(() => import('./pages/Official/OfficialPages').then((m) => ({ default: m.RtiPage })));
const TrustBoardPage = lazy(() => import('./pages/Official/OfficialPages').then((m) => ({ default: m.TrustBoardPage })));
const VideoGalleryPage = lazy(() => import('./pages/Official/OfficialPages').then((m) => ({ default: m.VideoGalleryPage })));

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
      'Verified temple hours (3:30 AM–9:00 PM), darshan from 6:00 AM, Sarva & Seegra Darshan, Satyanarayana Swamy Vratham rates, Godhuma Ravva Prasadam, and official booking links.',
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
  '/donations': {
    title: 'Donations, Annadanam & Bank Details | Annavaram Devasthanam',
    description:
      'Donation schemes, bank accounts and UPI details published by Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, with the official page linked for each scheme.',
  },
  '/notices': {
    title: 'Temple Notices | Annavaram Devasthanam',
    description:
      'Standing announcements from the Annavaram Devasthanam, with what the official site publishes and what it does not.',
  },
  '/tenders': {
    title: 'Tenders | Annavaram Devasthanam',
    description:
      'Where tenders for the Annavaram Devasthanam appear, and an honest note that the temple site publishes no tender list today.',
  },
  '/rti': {
    title: 'Right to Information | Annavaram Devasthanam',
    description:
      'How a right-to-information request reaches the Annavaram Devasthanam, the address to write to, and what the official RTI page publishes.',
  },
  '/trust-board': {
    title: 'Trust Board | Annavaram Devasthanam',
    description:
      'The trust board the Endowments Department constituted for the Annavaram Devasthanam under Section 15(1) of the AP Endowments Act, 1987.',
  },
  '/video-gallery': {
    title: 'Video Gallery | Annavaram Devasthanam',
    description:
      'Utsavams, sevas and temple life from the official Annavaram Devasthanam YouTube channel, played on this page.',
  },
  '/admin': {
    title: 'Admin Portal | Annavaram Devasthanam',
    description:
      'Devasthanam administration page with role-based sign-in and queue status controls.',
  },
};

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  // The language prefix is part of the URL but not of the route, so /te/about
  // has to look up the same metadata as /about. Without this every Telugu and
  // Hindi page carried the 404 title and description.
  const { path: routePath } = splitLangPath(pathname);

  useEffect(() => {
    const meta = ROUTE_META[routePath.length > 1 ? routePath.replace(/\/+$/, '') : routePath] ?? {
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
    // Every page is a directory served with a trailing slash: GitHub Pages answers
    // /about and 301s to /about/. The router strips that slash from pathname, so put
    // it back, otherwise the canonical points at a redirect instead of the page.
    const canonicalPath = pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`;
    canonicalEl.href = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}${canonicalPath}`;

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
  }, [pathname, hash, routePath]);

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


// The Telugu and Hindi pages live under /te and /hi. Routes match the
// language-free path, and the prefix decides which language renders.
function LanguageRoutes() {
  const location = useLocation();
  const { path } = splitLangPath(location.pathname);
  const stripped = React.useMemo(() => ({ ...location, pathname: path }), [location, path]);
  return (
    <Routes location={stripped}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/darshan-sevas" element={<DarshanSevasPage />} />
      <Route path="/festivals" element={<FestivalsPage />} />
      <Route path="/stay-guide" element={<StayGuidePage />} />
      <Route path="/checklist" element={<ChecklistPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/faq-contact" element={<FAQContactPage />} />
      <Route path="/paatasala" element={<PaatasalaPage />} />
      <Route path="/donations" element={<DonationsPage />} />
      <Route path="/notices" element={<NoticesPage />} />
      <Route path="/tenders" element={<TendersPage />} />
      <Route path="/rti" element={<RtiPage />} />
      <Route path="/trust-board" element={<TrustBoardPage />} />
      <Route path="/video-gallery" element={<VideoGalleryPage />} />
      <Route path="/admin" element={<AdminPortalPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// Keeps the language in step with the URL: landing on /te/... switches to
// Telugu, and every in-site link carries the current language prefix so the
// visitor stays in the language they are reading.
function LanguageRouteSync() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang } = useLanguage();

  const urlLang = splitLangPath(location.pathname).lang;
  // Only follow the URL when the URL itself changed. Reacting to `lang` here
  // would undo a language switch for the one render before the router catches up.
  const lastUrlLang = React.useRef(urlLang);
  useEffect(() => {
    if (lastUrlLang.current === urlLang) return;
    lastUrlLang.current = urlLang;
    if (urlLang !== lang) setLang(urlLang, { syncUrl: false });
  }, [urlLang, lang, setLang]);

  // Choosing a language moves the visitor to that language's URL, so the
  // address bar, the shared link and the rendered page always agree.
  useEffect(() => {
    const target = withLang(splitLangPath(location.pathname).path, lang);
    if (location.pathname !== target) {
      navigate(`${target}${location.search}${location.hash}`, { replace: true });
    }
  }, [lang, location.pathname, location.search, location.hash, navigate]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//') || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const { path } = splitLangPath(stripBase(href.split(/[?#]/)[0]));
      const target = withLang(path, lang);
      const rest = href.slice(href.split(/[?#]/)[0].length);
      const current = `${withLang(splitLangPath(location.pathname).path, lang)}${location.search}${location.hash}`;
      if (`${target}${rest}` === current) return;
      event.preventDefault();
      navigate(`${target}${rest}`);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [lang, navigate, location.pathname, location.search, location.hash]);

  // Rewrite the visible hrefs too, so copying a link or opening one in a new
  // tab keeps the language. The router still owns in-app navigation, so this
  // only changes the address the browser shows.
  useEffect(() => {
    const rewrite = () => {
      document.querySelectorAll('a[href^="/"]').forEach((node) => {
        const a = node as HTMLAnchorElement;
        const href = a.getAttribute('href');
        if (!href || href.startsWith('//')) return;
        const [pathPart, ...rest] = href.split(/(?=[?#])/);
        const { path } = splitLangPath(stripBase(pathPart));
        const wanted = `${siteBase()}${withLang(path, lang)}${rest.join('')}`;
        if (a.getAttribute('href') !== wanted) a.setAttribute('href', wanted);
      });
    };
    rewrite();
    const observer = new MutationObserver(rewrite);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [lang, location.pathname]);

  return null;
}

export function App() {
  // The assistant, the accessibility panel and the feedback card are not needed for
  // the first paint, and they carry an animation library. Mount them once the page
  // is idle so that library stays off the first load.
  const [overlaysReady, setOverlaysReady] = useState(false);
  useEffect(() => {
    const idle =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => setOverlaysReady(true), { timeout: 2500 })
        : window.setTimeout(() => setOverlaysReady(true), 1500);
    return () => {
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle as number);
      window.clearTimeout(idle as number);
    };
  }, []);

  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <SmoothScroll />
          <ScrollManager />
          <LanguageRouteSync />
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
                <LanguageRoutes />
              </Suspense>
            </ErrorBoundary>
          </div>
          <Footer />
          <BackToTopButton />
          <SevaMitraWidget />
          {overlaysReady && (
            <Suspense fallback={null}>
              <AccessibilityPanel />
              <FeedbackCard />
            </Suspense>
          )}
        </BrowserRouter>
      </LanguageProvider>
    </AccessibilityProvider>
  );
}

export default App;
