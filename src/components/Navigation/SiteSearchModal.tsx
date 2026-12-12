import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useFocusTrap } from '../../lib/useFocusTrap';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';
import { DARSHAN_OPTIONS } from '../../data/darshan';
import { SEVAS_LIST } from '../../data/sevas';
import { FESTIVALS_LIST } from '../../data/festivals';
import { FAQ_LIST } from '../../data/faq';
import { GUEST_HOUSES, TRAVEL_CONNECTIVITY } from '../../data/stayGuide';
import { ARCHITECTURE_FEATURES } from '../../data/temple';
import { OFFICIAL_ANNOUNCEMENTS } from '../../data/announcements';

interface SearchEntry {
  id: string;
  category: BilingualText;
  title: BilingualText;
  snippet: BilingualText;
  route: string;
}

interface SiteSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const SiteSearchModal: React.FC<SiteSearchModalProps> = ({ open, onClose }) => {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const index = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    DARSHAN_OPTIONS.forEach((d) =>
      entries.push({
        id: `d-${d.id}`,
        category: { en: 'Darshan', te: 'దర్శనం',
  hi: 'दर्शन' },
        title: d.name,
        snippet: d.timings,
        route: '/darshan-sevas#darshan',
      })
    );
    SEVAS_LIST.forEach((s) =>
      entries.push({
        id: `s-${s.id}`,
        category: { en: 'Seva & Vratham', te: 'సేవ & వ్రతం',
  hi: 'सेवा एवं व्रत' },
        title: s.title,
        snippet: s.rate,
        route: '/darshan-sevas#sevas',
      })
    );
    FESTIVALS_LIST.forEach((f) =>
      entries.push({
        id: `f-${f.id}`,
        category: { en: 'Festival', te: 'ఉత్సవం',
  hi: 'उत्सव' },
        title: f.name,
        snippet: f.lunarTiming,
        route: '/festivals',
      })
    );
    ARCHITECTURE_FEATURES.forEach((a) =>
      entries.push({
        id: `a-${a.id}`,
        category: { en: 'Heritage', te: 'ఆలయ విశేషాలు',
  hi: 'धरोहर' },
        title: a.title,
        snippet: a.subtitle,
        route: '/about#architecture',
      })
    );
    GUEST_HOUSES.forEach((g) =>
      entries.push({
        id: `g-${g.name.en}`,
        category: { en: 'Accommodation', te: 'వసతి',
  hi: 'आवास' },
        title: g.name,
        snippet: g.bookingNote,
        route: '/stay-guide',
      })
    );
    TRAVEL_CONNECTIVITY.forEach((tr) =>
      entries.push({
        id: `tr-${tr.mode}`,
        category: { en: 'Travel', te: 'రవాణా',
  hi: 'यात्रा' },
        title: tr.title,
        snippet: tr.details,
        route: '/stay-guide',
      })
    );
    FAQ_LIST.forEach((q) =>
      entries.push({
        id: `q-${q.id}`,
        category: { en: 'FAQ', te: 'సందేహం',
  hi: 'प्रश्न' },
        title: q.question,
        snippet: q.answer,
        route: '/faq-contact',
      })
    );
    OFFICIAL_ANNOUNCEMENTS.forEach((ann) =>
      entries.push({
        id: `ann-${ann.id}`,
        category: { en: 'Notice', te: 'ప్రకటన',
  hi: 'सूचना' },
        title: ann.title,
        snippet: ann.summary,
        route: '/faq-contact',
      })
    );
    return entries;
  }, []);

  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 6);
    return index
      .filter(
        (item) =>
          item.title.en.toLowerCase().includes(q) ||
          item.title.te.includes(query.trim()) ||
          item.snippet.en.toLowerCase().includes(q) ||
          item.snippet.te.includes(query.trim()) ||
          item.category.en.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [index, query]);

  const handleSelect = (route: string) => {
    onClose();
    setQuery('');
    navigate(route);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search Annavaram Heritage Website"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-[#2E0B14]/80 flex items-start justify-center pt-20 sm:pt-28 px-4"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-lg bg-[#FBF7F0] border-2 border-[#F5A623] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 bg-[#2E0B14] text-[#FBF7F0]">
              <Search className="w-5 h-5 text-[#F5A623] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t({
                  en: 'Search darshan, vratham, rooms, sundial, festivals...',
                  te: 'దర్శనం, వ్రతం, గదులు, నీడ గడియారం, ఉత్సవాలు వెతకండి...',
  hi: 'दर्शन, व्रत, कमरे, धूपघड़ी, उत्सव खोजिए...',
                })}
                className="flex-1 bg-transparent text-sm text-[#FBF7F0] placeholder:text-[#FBF7F0]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-full hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#2E0B14]/15">
              {results.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#2E0B14]/75">
                  {t({
                    en: 'No matching temple information found. Try "Vratham", "Sarva Darshan", "Sundial", or "CRO".',
                    te: 'సరిపోయే సమాచారం దొరకలేదు. "వ్రతం", "దర్శనం", లేదా "వసతి" అని వెతకండి.',
  hi: 'मंदिर की कोई मिलती जानकारी नहीं मिली। "व्रत", "सर्व दर्शन", "धूपघड़ी" या "CRO" आज़माइए।',
                  })}
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.route)}
                    className="w-full text-left px-5 py-3.5 hover:bg-[#FBF7F0] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-[#F5A623]">
                        {t(item.category)}
                      </span>
                      <p className={`font-display text-lg font-semibold text-[#2E0B14] truncate ${lang === 'te' ? 'font-telugu text-base' : ''}`}>
                        {t(item.title)}
                      </p>
                      <p className={`text-xs text-[#2E0B14]/75 truncate ${lang === 'te' ? 'font-telugu' : ''}`}>
                        {t(item.snippet)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#F5A623] shrink-0" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
