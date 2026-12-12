import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

// Free, open-source, no-signup hit counter (countapi.mileshilliard.com, a countapi.xyz
// successor). Anonymous increments only: the request carries no personal data, no cookies,
// no tracking. One increment per browser session; renders nothing if the service is down.
const COUNTER_BASE = 'https://countapi.mileshilliard.com/api/v1';
const COUNTER_KEY = 'annavaram-devasthanam-site-visits';
const SESSION_FLAG = 'av-visit-counted';

export const VisitorCount: React.FC = () => {
  const { t, lang } = useLanguage();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    const alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === '1';
    const url = `${COUNTER_BASE}/${alreadyCounted ? 'get' : 'hit'}/${COUNTER_KEY}`;

    fetch(url, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { value?: number }) => {
        if (typeof data.value === 'number') {
          sessionStorage.setItem(SESSION_FLAG, '1');
          setCount(data.value);
        }
      })
      .catch(() => {
        /* counter unavailable: stay hidden */
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  if (count === null) return null;

  const formatted = new Intl.NumberFormat(lang === 'te' ? 'te-IN' : 'en-IN').format(count);

  return (
    <p
      className={`mt-1.5 whitespace-nowrap text-[11px] text-[#FBF7F0]/55 ${lang === 'te' ? 'font-telugu' : ''}`}
      title={t({
        en: 'Anonymous visit count, no personal tracking',
        te: 'అనామక సందర్శనల లెక్క, వ్యక్తిగత ట్రాకింగ్ లేదు',
  hi: 'गुमनाम आगंतुक गणना, कोई व्यक्तिगत ट्रैकिंग नहीं',
      })}
    >
      {t({
        en: `${formatted} pilgrim visits so far`,
        te: `ఇప్పటి వరకు ${formatted} యాత్రికుల సందర్శనలు`,
  hi: `अब तक ${formatted} तीर्थयात्री आगमन`,
      })}
    </p>
  );
};
