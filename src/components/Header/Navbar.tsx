import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
const SiteSearchModal = lazy(() =>
  import('../Navigation/SiteSearchModal').then((m) => ({ default: m.SiteSearchModal }))
);

interface NavItem {
  to: string;
  label: BilingualText;
  children?: { to: string; label: BilingualText }[];
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: { en: 'Home', te: 'ముఖపేజీ', hi: 'मुखपृष्ठ' } },
  {
    to: '/about',
    label: { en: 'About', te: 'ఆలయ విశేషాలు', hi: 'मंदिर परिचय' },
    children: [
      { to: '/about#history', label: { en: 'Ratnagiri History', te: 'రత్నగిరి చరిత్ర', hi: 'रत्नगिरि इतिहास' } },
      { to: '/about#architecture', label: { en: 'Chariot Architecture', te: 'రథాకృతి నిర్మాణం', hi: 'रथाकार वास्तुकला' } },
      { to: '/about#timeline', label: { en: 'Heritage Timeline', te: 'చారిత్రక క్రమం', hi: 'धरोहर समयरेखा' } },
      { to: '/paatasala', label: { en: 'Smartha Paatasala', te: 'స్మార్త ఆగమ పాఠశాల', hi: 'स्मार्त आगम पाठशाला' } },
    ],
  },
  {
    to: '/darshan-sevas',
    label: { en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు', hi: 'दर्शन और सेवाएं' },
    children: [
      { to: '/darshan-sevas#darshan', label: { en: 'Darshan Methods', te: 'దర్శన విధానాలు', hi: 'दर्शन के तरीके' } },
      { to: '/darshan-sevas#sevas', label: { en: 'Sacred Sevas & Vratham', te: 'సేవలు & వ్రతం', hi: 'सेवाएं और व्रत' } },
      { to: '/darshan-sevas#sundial', label: { en: 'Sundial & Prasadam', te: 'నీడ గడియారం & ప్రసాదం', hi: 'धूपघड़ी और प्रसाद' } },
    ],
  },
  { to: '/festivals', label: { en: 'Festivals', te: 'ఉత్సవాలు', hi: 'उत्सव' } },
  { to: '/stay-guide', label: { en: 'Stay & Guide', te: 'వసతి & మార్గదర్శి', hi: 'आवास और मार्गदर्शिका' } },
  { to: '/gallery', label: { en: 'Gallery', te: 'చిత్రమాలిక', hi: 'चित्रावली' } },
  {
    to: '/donations',
    label: { en: 'Temple Office', te: 'ఆలయ కార్యాలయం', hi: 'मंदिर कार्यालय' },
    children: [
      { to: '/donations', label: { en: 'Donations', te: 'విరాళాలు', hi: 'दान' } },
      { to: '/notices', label: { en: 'Notices', te: 'ప్రకటనలు', hi: 'सूचनाएं' } },
      { to: '/tenders', label: { en: 'Tenders', te: 'టెండర్లు', hi: 'निविदाएं' } },
      { to: '/rti', label: { en: 'Right to Information', te: 'సమాచార హక్కు', hi: 'सूचना का अधिकार' } },
      { to: '/trust-board', label: { en: 'Trust Board', te: 'ట్రస్ట్ బోర్డు', hi: 'ट्रस्ट बोर्ड' } },
      { to: '/video-gallery', label: { en: 'Video Gallery', te: 'వీడియో గ్యాలరీ', hi: 'वीडियो गैलरी' } },
    ],
  },
  { to: '/faq-contact', label: { en: 'FAQ & Contact', te: 'సందేహాలు & సంప్రదింపు', hi: 'प्रश्न और संपर्क' } },
];

export const Navbar: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and hands focus back to the button that opened it.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-7 left-0 right-0 z-50 px-3 sm:px-5 pt-2.5 sm:pt-3.5 border-b transition-[background-color,border-color,box-shadow] duration-500 pointer-events-none ${
        scrolled
          ? 'bg-[#FBF7F0]/97 backdrop-blur-md border-[#F5A623]/40 shadow-[0_10px_26px_rgba(46,11,20,0.16)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto mx-auto max-w-6xl rounded-md transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-500 border ${
          scrolled
            ? 'bg-transparent border-[#F5A623]/55 shadow-none py-1.5 px-3 sm:px-4'
            : 'bg-[#FBF7F0]/95 backdrop-blur-md border-[#F5A623]/50 shadow-[0_12px_32px_rgba(46,11,20,0.28)] py-1.5 px-3 sm:px-4'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Emblem & Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 group shrink-0"
          >
            <img loading="lazy" decoding="async"
              src="/images/brand/seal-clean-80.webp"
              alt="Annavaram Ratnagiri Temple Emblem"
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-full transition-transform duration-300 group-hover:scale-105"
            />
            <div className="block sm:hidden min-w-0 font-display font-semibold text-[#2E0B14] text-[10px] leading-[1.15] tracking-normal">
              <span className="block whitespace-nowrap">{t({ en: 'Sri Veera Venkata', te: 'శ్రీ వీర వేంకట',
  hi: 'श्री वीर वेंकट' })}</span>
              <span className="block whitespace-nowrap">{t({ en: 'Satyanarayana Swamy', te: 'సత్యనారాయణ స్వామి',
  hi: 'सत्यनारायण स्वामी' })}</span>
            </div>
            <div className="hidden sm:block leading-tight min-w-0">
              <span className="block font-display text-sm font-semibold tracking-wide text-[#2E0B14]">
                {t({ en: 'Annavaram', te: 'అన్నవరం',
  hi: 'अन्नवरम' })}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.18em] whitespace-nowrap text-[#2E0B14]/75 font-semibold">
                {t({ en: 'Ratnagiri Heritage', te: 'రత్నగిరి క్షేత్రం',
  hi: 'रत्नगिरि धरोहर' })}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.to}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.to)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1 whitespace-nowrap ${
                      isActive
                        ? 'text-[#FBF7F0] bg-[#2E0B14]'
                        : 'text-[#2E0B14]/85 hover:text-[#2E0B14] hover:bg-[#2E0B14]/10'
                    } ${lang === 'te' ? 'font-telugu' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(item.label)}</span>
                      {isActive && (
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#F5A623] rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>

                {/* Dropdown Menu */}
                {item.children && openDropdown === item.to && (
                    <div className="nav-pop absolute left-0 top-full pt-2 w-56">
                      <div className="rounded-lg bg-[#2E0B14]/98 border border-[#F5A623]/35 shadow-2xl p-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className={`block px-3.5 py-2 rounded-lg text-xs text-[#FBF7F0]/90 hover:bg-[#2E0B14] hover:text-[#F5A623] transition-colors ${
                              lang === 'te' ? 'font-telugu' : ''
                            }`}
                          >
                            {t(sub.label)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
              </li>
            ))}
          </ul>

          {/* Right Controls: Search, Language & Official Booking */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="p-1.5 rounded-full text-[#2E0B14] hover:bg-[#2E0B14]/10 border border-[#2E0B14]/25 transition-colors cursor-pointer relative after:content-[''] after:absolute after:-inset-[9px]"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === 'en'
                  ? 'Switch to Telugu'
                  : lang === 'te'
                    ? 'Switch to Hindi'
                    : 'Switch to English'
              }
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#2E0B14] hover:bg-[#2E0B14]/90 text-[#FBF7F0] transition-colors cursor-pointer relative after:content-[''] after:absolute after:-inset-y-2 after:inset-x-0"
            >
              <span className={lang === 'en' ? 'font-telugu' : ''}>
                {lang === 'en' ? 'తెలుగు' : lang === 'te' ? 'हिन्दी' : 'English'}
              </span>
            </button>

            <a
              href={OFFICIAL_PORTALS.apTemplesBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#F5A623] hover:bg-[#F5A623]/90 text-[#2E0B14] transition-colors"
            >
              <span>{t({ en: 'Official Booking', te: 'అధికారిక బుకింగ్', hi: 'आधिकारिक बुकिंग' })}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              ref={menuButtonRef}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-md text-[#2E0B14] hover:bg-[#2E0B14]/10 transition-colors cursor-pointer relative after:content-[''] after:absolute after:-inset-1"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
          <div className="nav-drop pointer-events-auto lg:hidden mt-2 mx-auto max-w-md rounded-lg bg-[#2E0B14]/98 border border-[#F5A623]/40 shadow-2xl p-4">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#2E0B14] text-[#F5A623]'
                          : 'text-[#FBF7F0]/90 hover:bg-[#2E0B14]/60'
                      } ${lang === 'te' ? 'font-telugu' : ''}`
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-[#F5A623]/25">
              <a
                href={OFFICIAL_PORTALS.apTemplesBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#F5A623] text-[#2E0B14]"
              >
                <span>{t({ en: 'Official AP Temples Booking', te: 'అధికారిక బుకింగ్ పోర్టల్',
  hi: 'आधिकारिक AP मंदिर बुकिंग' })}</span>
              </a>
            </div>
          </div>
        )}

      {searchOpen && (
        <Suspense fallback={null}>
          <SiteSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </header>
  );
};
