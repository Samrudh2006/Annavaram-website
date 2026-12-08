import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { Navbar } from './components/Header/Navbar';
import { ScrollProgress } from './components/Navigation/ScrollProgress';
import { BackToTopButton } from './components/Navigation/BackToTopButton';
import { ErrorBoundary } from './components/Navigation/ErrorBoundary';
import { Footer } from './components/Footer/Footer';
import { SevaMitraWidget } from './components/SevaMitra/SevaMitraWidget';
import { AccessibilityPanel } from './components/Accessibility/AccessibilityPanel';

import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { DarshanSevasPage } from './pages/Darshan/DarshanSevasPage';
import { FestivalsPage } from './pages/Festivals/FestivalsPage';
import { StayGuidePage } from './pages/StayGuide/StayGuidePage';
import { GalleryPage } from './pages/Gallery/GalleryPage';
import { FAQContactPage } from './pages/FAQContact/FAQContactPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam | Annavaram',
      '/about': 'About Ratnagiri & Temple History | Annavaram Devasthanam',
      '/darshan-sevas': 'Darshan, Vrathams & Sevas | Annavaram Devasthanam',
      '/festivals': 'Festivals & Sacred Calendar | Annavaram Devasthanam',
      '/stay-guide': 'Stay, Dress Code & Travel Map | Annavaram Devasthanam',
      '/gallery': 'Digital Heritage Gallery | Annavaram Devasthanam',
      '/faq-contact': 'FAQ & Official Contacts | Annavaram Devasthanam',
    };
    document.title = titles[pathname] || titles['/'];

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <BrowserRouter>
          <ScrollManager />
          <ScrollProgress />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#C49A52] focus:text-[#17100F] focus:font-semibold"
          >
            Skip to main content
          </a>
          <Navbar />
          <div id="main-content">
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/darshan-sevas" element={<DarshanSevasPage />} />
                <Route path="/festivals" element={<FestivalsPage />} />
                <Route path="/stay-guide" element={<StayGuidePage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/faq-contact" element={<FAQContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </ErrorBoundary>
          </div>
          <Footer />
          <BackToTopButton />
          <AccessibilityPanel />
          <SevaMitraWidget />
        </BrowserRouter>
      </LanguageProvider>
    </AccessibilityProvider>
  );
}

export default App;
