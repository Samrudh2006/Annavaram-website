import React, { useEffect, useState } from 'react';
import { CalendarDays, Moon } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { computeTodayPanchang, type TodayPanchang } from '../../lib/panchang';

export const TodayChip: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t, lang } = useLanguage();
  const [now] = useState(() => new Date());
  const [p, setP] = useState<TodayPanchang | null>(null);

  useEffect(() => {
    let alive = true;
    // The tithi needs astronomy-engine, 41 KB over the wire. It is one small
    // line below the fold, so wait for an idle moment instead of competing
    // with the hero image for the first paint.
    const run = () => {
      computeTodayPanchang(now)
        .then((r) => alive && setP(r))
        .catch(() => alive && setP(null));
    };
    const idle = typeof requestIdleCallback === 'function' ? requestIdleCallback(run, { timeout: 2500 }) : window.setTimeout(run, 1200);
    return () => {
      alive = false;
      if (typeof cancelIdleCallback === 'function') cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [now]);

  const dateText = new Intl.DateTimeFormat(lang === 'te' ? 'te-IN' : 'en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  return (
    <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      <div
        className="rounded-lg border border-[#8A5A00]/40 bg-[#FBF7F0] px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#2E0B14]"
        aria-label={t({ en: 'Today', te: 'ఈ రోజు',
  hi: 'आज' })}
      >
        <span className="inline-flex items-center gap-2 font-semibold">
          <CalendarDays className="w-4 h-4 text-[#8A5A00]" aria-hidden="true" />
          {t({ en: 'Today', te: 'ఈ రోజు',
  hi: 'आज' })}: {dateText}
        </span>
        {p && (
          <span className="inline-flex items-center gap-2">
            <Moon className="w-4 h-4 text-[#8A5A00]" aria-hidden="true" />
            {t(p.paksha)} {t(p.tithi)} · {t(p.moon)}
          </span>
        )}
        <span className="text-xs text-[#2E0B14]/70">
          {t({
            en: 'Tithi is computed for sunrise at Annavaram. Not an official almanac entry; confirm with the Devasthanam.',
            te: 'తిథి అన్నవరంలో సూర్యోదయ సమయానికి లెక్కించబడింది. అధికారిక పంచాంగం కాదు; దేవస్థానంతో నిర్ధారించుకోండి.',
  hi: 'तिथि अन्नवरम में सूर्योदय के आधार पर गणना की गई है। यह आधिकारिक पंचांग प्रविष्टि नहीं है; देवस्थानम से पुष्टि करें।',
          })}
        </span>
      </div>
    </div>
  );
};
