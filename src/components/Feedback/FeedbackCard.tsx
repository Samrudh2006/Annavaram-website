import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Small, dismissible feedback card. Shown at the top (under the header) so it never covers
// the bottom-corner floating buttons (accessibility, back-to-top, Seva Mitra).
// Feedback goes by the visitor's own email app (mailto). Nothing is collected or stored by this site.
const FEEDBACK_EMAIL = 'samrudhdwivedula12@gmail.com';
const KEY = 'av-feedback-hidden-until';
const THIRTY_DAYS = 30 * 24 * 3600 * 1000;

export const FeedbackCard: React.FC = () => {
  const { t } = useLanguage();
  const loc = useLocation();
  const [visible, setVisible] = useState(false);
  const [rating, setRating] = useState<'up' | 'down' | null>(null);
  const [comment, setComment] = useState('');

  const hiddenUntil = (() => {
    try {
      return Number(localStorage.getItem(KEY) || 0);
    } catch {
      return 0;
    }
  })();
  const eligible = Date.now() > hiddenUntil && !loc.pathname.startsWith('/admin');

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

  const subject = `Annavaram website feedback (${rating === 'up' ? 'helpful' : rating === 'down' ? 'not helpful' : 'no rating'})`;
  const body = `Rating: ${rating === 'up' ? 'Helpful' : rating === 'down' ? 'Not helpful' : 'not given'}\n\nComment:\n${comment}`;
  const mailto = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <aside
      role="complementary"
      aria-label={t({ en: 'Website feedback', te: 'వెబ్‌సైట్ అభిప్రాయం' })}
      className="fixed z-[58] top-24 left-3 right-3 sm:left-auto sm:right-5 sm:w-80 rounded-2xl border border-[#8A5A00]/50 bg-[#FBF7F0] text-[#2E0B14] shadow-xl p-4 space-y-3"
      onKeyDown={(e) => {
        if (e.key === 'Escape') hide();
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold">{t({ en: 'Was this site helpful?', te: 'ఈ సైట్ ఉపయోగపడిందా?' })}</p>
        <button type="button" onClick={hide} aria-label={t({ en: 'Close feedback card', te: 'అభిప్రాయ కార్డు మూసివేయండి' })} className="p-1 rounded-full hover:bg-[#2E0B14]/10">
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="flex gap-2" role="group" aria-label={t({ en: 'Rating', te: 'రేటింగ్' })}>
        <button
          type="button"
          onClick={() => setRating('up')}
          aria-pressed={rating === 'up'}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${rating === 'up' ? 'bg-[#2E0B14] text-[#FBF7F0] border-[#2E0B14]' : 'border-[#2E0B14]/40'}`}
        >
          <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" /> {t({ en: 'Yes', te: 'అవును' })}
        </button>
        <button
          type="button"
          onClick={() => setRating('down')}
          aria-pressed={rating === 'down'}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${rating === 'down' ? 'bg-[#2E0B14] text-[#FBF7F0] border-[#2E0B14]' : 'border-[#2E0B14]/40'}`}
        >
          <ThumbsDown className="w-3.5 h-3.5" aria-hidden="true" /> {t({ en: 'Not yet', te: 'ఇంకా లేదు' })}
        </button>
      </div>
      <label className="block text-xs">
        <span className="sr-only">{t({ en: 'Optional comment', te: 'ఐచ్ఛిక వ్యాఖ్య' })}</span>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={2}
          maxLength={500}
          placeholder={t({ en: 'Optional comment', te: 'ఐచ్ఛిక వ్యాఖ్య' })}
          className="w-full rounded-lg border border-[#2E0B14]/30 bg-white p-2 text-sm"
        />
      </label>
      <p className="text-[11px] leading-snug text-[#2E0B14]/75">
        {t({
          en: 'Please do not share personal or ID details. This is an unofficial site, not the Devasthanam. Sending opens your own email app; nothing is collected here.',
          te: 'వ్యక్తిగత లేదా గుర్తింపు వివరాలు పంపవద్దు. ఇది అనధికారిక సైట్, దేవస్థానం కాదు. పంపడం మీ స్వంత ఈమెయిల్ యాప్‌ను తెరుస్తుంది; ఇక్కడ ఏమీ సేకరించబడదు.',
        })}
      </p>
      <div className="flex items-center justify-between gap-2">
        <a href={mailto} onClick={hide} className="inline-flex px-4 py-2 rounded-full bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold">
          {t({ en: 'Send by email', te: 'ఈమెయిల్ ద్వారా పంపండి' })}
        </a>
        <button type="button" onClick={hide} className="text-xs underline">
          {t({ en: 'Not now', te: 'ఇప్పుడు కాదు' })}
        </button>
      </div>
    </aside>
  );
};
