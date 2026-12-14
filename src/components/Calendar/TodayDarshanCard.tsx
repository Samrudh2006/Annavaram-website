import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { istYmd } from '../../lib/istDate';
import type { TodayPanchang } from '../../lib/panchang';
import { FESTIVALS_2027 } from '../../data/festivals2027';
import { VERIFICATION_DATE } from '../../data/officialLinks';
import { BrandIcon } from '../Brand/BrandIcon';

const DARSHAN_URL = 'https://annavaramdevasthanam.nic.in/SideMenu/Darshan?Length=18';

export const TodayDarshanCard: React.FC = () => {
  const { t, lang } = useLanguage();
  const [now] = useState(() => new Date());
  const [p, setP] = useState<TodayPanchang | null>(null);

  const cardRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    let alive = true;
    // The tithi needs astronomy-engine, 41 KB over the wire, and the card is
    // below the fold on a phone. Load the panchanga module only once the card
    // is about to be seen, so it never competes with the hero for the first
    // paint, and not at all for a visitor who leaves before scrolling.
    const run = () => {
      import('../../lib/panchang')
        .then((m) => m.computeTodayPanchang(now))
        .then((r) => alive && setP(r))
        .catch(() => alive && setP(null));
    };
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      run();
      return () => {
        alive = false;
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        run();
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [now]);

  const dateText = new Intl.DateTimeFormat(lang === 'te' ? 'te-IN' : 'en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const { y, m, d } = istYmd(now);
  const iso = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const todayFestival = FESTIVALS_2027.find((f) => f.dates.includes(iso));

  const rows: Array<{ label: { en: string; te: string; hi?: string }; value: { en: string; te: string; hi?: string } }> = [
    {
      label: { en: 'Sarva Darshanam (free)', te: 'సర్వ దర్శనం (ఉచితం)',
  hi: 'सर्व दर्शनम् (निःशुल्क)' },
      value: { en: '6:00 AM to 9:00 PM, with a short midday break', te: 'ఉ. 6:00 నుండి రా. 9:00 వరకు, మధ్యాహ్నం కొద్దిసేపు విరామం',
  hi: 'प्रातः 6:00 से रात 9:00 बजे तक, दोपहर में थोड़ा अंतराल' },
    },
    {
      label: { en: 'Satyanarayana Swamy Vratham', te: 'శ్రీ సత్యనారాయణ స్వామి వ్రతం',
  hi: 'सत्यनारायण स्वामी व्रत' },
      value: { en: 'Batches 6:00 AM to 6:00 PM', te: 'బ్యాచ్‌లు ఉ. 6:00 నుండి సా. 6:00 వరకు',
  hi: 'बैच प्रातः 6:00 से सायं 6:00 बजे तक' },
    },
    {
      label: { en: 'Temple doors', te: 'ఆలయ ద్వారాలు',
  hi: 'मंदिर के द्वार' },
      value: { en: 'Open 3:30 AM, close 9:00 PM', te: 'ఉ. 3:30 కి తెరుస్తారు, రా. 9:00 కి మూసివేస్తారు',
  hi: 'प्रातः 3:30 खुलते हैं, रात 9:00 बजे बंद' },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section
        ref={cardRef}
        aria-label={t({ en: 'Today at Ratnagiri', te: 'ఈ రోజు రత్నగిరిలో', hi: 'आज रत्नगिरि में' })}
        className="rounded-lg border border-[#8A5A00]/40 bg-[#FBF7F0] p-4 sm:p-5 text-[#2E0B14]"
      >
        <h2 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          {t({ en: 'Today at Ratnagiri', te: 'ఈ రోజు రత్నగిరిలో', hi: 'आज रत्नगिरि में' })}
        </h2>
        <p className="mt-1 text-sm font-medium">{dateText}</p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white/70 border border-[#2E0B14]/15 p-3 text-sm space-y-1.5">
            <p className="font-semibold flex items-center gap-2">
              <BrandIcon name="clock" className="h-7 w-auto" />
              <span>{t({ en: 'Darshan timings', te: 'దర్శన వేళలు', hi: 'दर्शन समय' })}</span>
            </p>
            {rows.map((r) => (
              <p key={r.label.en}>
                <span className="font-medium">{t(r.label)}:</span> {t(r.value)}
              </p>
            ))}
            <p className="text-xs text-[#2E0B14]/70">
              {t({
                en: 'The official Darshan and Sevas pages differ slightly at midday. Confirm at the temple.',
                te: 'మధ్యాహ్న సమయంలో అధికారిక దర్శన, సేవల పేజీలు కొద్దిగా భిన్నంగా ఉన్నాయి. ఆలయంలో నిర్ధారించుకోండి.',
  hi: 'आधिकारिक दर्शन और सेवा पृष्ठों में दोपहर के समय में थोड़ा अंतर है। मंदिर में पुष्टि करें।',
              })}{' '}
              <Link to="/darshan-sevas" className="underline">
                {t({ en: 'Full timings', te: 'పూర్తి వేళలు', hi: 'पूरा समय' })}
              </Link>
            </p>
          </div>

          <div className="rounded-lg bg-white/70 border border-[#2E0B14]/15 p-3 text-sm space-y-1.5">
            <p className="font-semibold flex items-center gap-2">
              <BrandIcon name="bell" className="h-7 w-auto" />
              <span>{t({ en: 'Tithi and festival', te: 'తిథి మరియు పండుగ', hi: 'तिथि और उत्सव' })}</span>
            </p>
            <p>
              {p && p.nearChange
                ? t({
                    en: 'The tithi changes close to sunrise today, so we do not show one. Check a panchang or the temple.',
                    te: 'ఈ రోజు సూర్యోదయానికి దగ్గరగా తిథి మారుతోంది, అందుకే ఇక్కడ చూపడం లేదు. పంచాంగం లేదా ఆలయాన్ని చూడండి.',
  hi: 'आज सूर्योदय के निकट तिथि बदल रही है, इसलिए हम एक तिथि नहीं दिखा रहे। पंचांग या मंदिर से देख लें।',
                  })
                : p
                ? `${t(p.paksha)} ${t(p.tithi)}`
                : t({ en: 'Tithi is loading', te: 'తిథి లోడ్ అవుతోంది',
  hi: 'तिथि लोड हो रही है' })}
            </p>
            <p className="flex items-start gap-2">
              <span>
                {todayFestival
                  ? `${t(todayFestival.name)} (${t({ en: 'approximate date', te: 'సుమారు తేదీ', hi: 'अनुमानित तिथि' })})`
                  : t({
                      en: 'No festival from our approximate calendar today. Check the Devasthanam for temple notices.',
                      te: 'మా సుమారు క్యాలెండర్ ప్రకారం ఈ రోజు పండుగ లేదు. ఆలయ ప్రకటనల కోసం దేవస్థానాన్ని చూడండి.',
  hi: 'हमारे अनुमानित पंचांग में आज कोई उत्सव नहीं है। मंदिर की सूचनाओं के लिए देवस्थानम देखें।',
                    })}
              </span>
            </p>
            <p className="text-xs text-[#2E0B14]/70">
              {t({
                en: 'Tithi is computed for sunrise at Annavaram. It is not an official almanac entry.',
                te: 'తిథి అన్నవరంలో సూర్యోదయ సమయానికి లెక్కించబడింది. ఇది అధికారిక పంచాంగం కాదు.',
  hi: 'तिथि अन्नवरम में सूर्योदय के आधार पर गणना की गई है। यह आधिकारिक पंचांग प्रविष्टि नहीं है।',
              })}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-[#2E0B14]/75">
          {t({ en: 'Unofficial site. Timings from', te: 'అనధికారిక సైట్. వేళల మూలం', hi: 'अनौपचारिक साइट। समय का स्रोत' })}{' '}
          <a href={DARSHAN_URL} target="_blank" rel="noopener noreferrer" className="underline">
            annavaramdevasthanam.nic.in
          </a>
          . {t({ en: 'Last verified', te: 'చివరిగా ధృవీకరించిన తేదీ', hi: 'अंतिम सत्यापन' })}: {VERIFICATION_DATE}.
        </p>
      </section>
    </div>
  );
};
