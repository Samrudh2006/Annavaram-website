import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Small, dismissible feedback card. Shown at the top (under the header) so it never covers
// the bottom-corner floating buttons (accessibility, back-to-top, Seva Mitra).
// Feedback goes to a free Google Form owned by the site owner. This site itself collects nothing.
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSf0_nZfdctyRu8T78_UiE1TLfMfK7BjEhun06GamSaDM5Iujg/viewform';
const ENTRY = 'entry.235346603';
const ANSWERS: { value: string; label: { en: string; te: string; hi?: string } }[] = [
  { value: 'Yes, useful', label: { en: 'Yes, useful', te: 'అవును, ఉపయోగపడింది',
  hi: 'हाँ, उपयोगी' } },
  { value: 'Somewhat', label: { en: 'Somewhat', te: 'కొంతవరకు',
  hi: 'कुछ हद तक' } },
  { value: 'No, needs work', label: { en: 'No, needs work', te: 'లేదు, మెరుగుపడాలి',
  hi: 'नहीं, सुधार चाहिए' } },
];
const prefill = (v: string) => `${FORM_URL}?usp=pp_url&${ENTRY}=${encodeURIComponent(v)}`;
const KEY = 'av-feedback-hidden-until';
const THIRTY_DAYS = 30 * 24 * 3600 * 1000;

export const FeedbackCard: React.FC = () => {
  const { t } = useLanguage();
  const loc = useLocation();
  const [visible, setVisible] = useState(false);

  const hiddenUntil = (() => {
    try {
      return Number(localStorage.getItem(KEY) || 0);
    } catch {
      return 0;
    }
  })();
  const eligible = Date.now() > hiddenUntil;

  // Count distinct pages seen this session.
  useEffect(() => {
    try {
      const seen: string[] = JSON.parse(sessionStorage.getItem('av-pages-seen') || '[]');
      if (!seen.includes(loc.pathname)) {
        seen.push(loc.pathname);
        sessionStorage.setItem('av-pages-seen', JSON.stringify(seen));
      }
    } catch {
      /* storage blocked: card simply never shows */
    }
  }, [loc.pathname]);

  // Show after 45 seconds on the site AND at least 2 pages viewed.
  useEffect(() => {
    if (!eligible || visible) return;
    const id = window.setTimeout(() => {
      try {
        const seen: string[] = JSON.parse(sessionStorage.getItem('av-pages-seen') || '[]');
        if (seen.length >= 2) setVisible(true);
      } catch {
        /* ignore */
      }
    }, 45000);
    return () => window.clearTimeout(id);
  }, [eligible, visible, loc.pathname]);

  const hide = () => {
    setVisible(false);
    try {
      localStorage.setItem(KEY, String(Date.now() + THIRTY_DAYS));
    } catch {
      /* ignore */
    }
  };

  if (!visible || !eligible) return null;

  return (
    <aside
      role="complementary"
      aria-label={t({ en: 'Website feedback', te: 'వెబ్‌సైట్ అభిప్రాయం',
  hi: 'साइट पर आपकी राय' })}
      className="fixed z-[58] top-32 left-3 right-3 sm:left-auto sm:right-5 sm:w-80 rounded-lg border border-[#8A5A00]/50 bg-[#FBF7F0] text-[#2E0B14] shadow-xl p-4 space-y-3"
      onKeyDown={(e) => {
        if (e.key === 'Escape') hide();
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold">{t({ en: 'Was this site helpful?', te: 'ఈ సైట్ ఉపయోగపడిందా?',
  hi: 'क्या यह साइट उपयोगी रही?' })}</p>
        <button type="button" onClick={hide} aria-label={t({ en: 'Close feedback card', te: 'అభిప్రాయ కార్డు మూసివేయండి',
  hi: 'राय कार्ड बंद करें' })} className="p-1 rounded-full hover:bg-[#2E0B14]/10 relative after:content-[''] after:absolute after:-inset-3">
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <p className="text-[11px] leading-snug text-[#2E0B14]/75">
        {t({
          en: 'Please do not share personal or ID details. This is an unofficial site, not the Devasthanam. The form opens in a new tab on Google Forms.',
          te: 'వ్యక్తిగత లేదా గుర్తింపు వివరాలు పంపవద్దు. ఇది అనధికారిక సైట్, దేవస్థానం కాదు. ఫారం Google Forms లో కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది.',
  hi: 'कृपया व्यक्तिगत या पहचान संबंधी जानकारी साझा न करें। यह अनधिकृत साइट है, देवस्थानम नहीं। फ़ॉर्म Google Forms पर नए टैब में खुलता है।',
        })}
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t({ en: 'Rate this site', te: 'ఈ సైట్‌కు రేటింగ్',
  hi: 'इस साइट को रेटिंग दीजिए' })}>
        {ANSWERS.map((a) => (
          <a
            key={a.value}
            href={prefill(a.value)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={hide}
            className="inline-flex px-3 py-2 rounded-md bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold"
          >
            {t(a.label)}
          </a>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2">
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer" onClick={hide} className="text-xs underline">
          {t({ en: 'Open the full form', te: 'పూర్తి ఫారం తెరవండి',
  hi: 'पूरा फ़ॉर्म खोलिए' })}
        </a>
        <button type="button" onClick={hide} className="text-xs underline">
          {t({ en: 'Not now', te: 'ఇప్పుడు కాదు',
  hi: 'अभी नहीं' })}
        </button>
      </div>
    </aside>
  );
};
