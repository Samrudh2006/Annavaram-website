import React, { useState } from 'react';
import { Calendar, Check, Copy, Info } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS } from '../../data/officialLinks';
import { DARSHAN_OPTIONS } from '../../data/darshan';
import { SEVAS_LIST } from '../../data/sevas';
import { DISTANCE_MATRIX } from '../../data/stayGuide';

export const VisitPlanner: React.FC = () => {
  const { t, lang } = useLanguage();
  const [visitDate, setVisitDate] = useState('');
  const [darshan, setDarshan] = useState<'sarva' | 'seegra' | 'yantralayam'>('sarva');
  const [seva, setSeva] = useState<'none' | 'vratham' | 'kalyanam' | 'suprabhata'>('vratham');
  const [origin, setOrigin] = useState<'kakinada' | 'rajahmundry' | 'vizag'>('rajahmundry');
  const [stayNeeded, setStayNeeded] = useState<'day' | 'stay'>('day');
  const [copied, setCopied] = useState(false);

  // Prices and distances are read from the data layer, so this planner cannot
  // drift from the darshan, seva and travel pages.
  const rateOf = (id: string): string => {
    const row = DARSHAN_OPTIONS.find((o) => o.id === id);
    if (!row) return '';
    const match = row.rate.en.match(/₹[0-9,]+/);
    return match ? match[0] : row.rate.en;
  };
  const vrathamRates = (() => {
    const row = SEVAS_LIST.find((s) => s.id === 'satyanarayana-vratham');
    if (!row) return '';
    const prices = (row.rate.en.match(/₹[0-9,]+/g) || []).slice(0, 2);
    return prices.length === 2 ? `${prices[0]} / ${prices[1]}+` : prices.join(' / ');
  })();
  const distanceOf = (index: number): string => {
    const row = DISTANCE_MATRIX[index];
    return row ? row.roadDistance : '';
  };

  const darshanMap = {
    sarva: {
      label: { en: 'Sarva Darshanam (Free · ₹0)', te: 'సర్వ దర్శనం (ఉచితం · ₹0)' },
      timing: { en: '6:00 AM–12:00 PM & 12:30 PM–9:00 PM', te: 'ఉదయం 6:00–12:00 & మధ్యాహ్నం 12:30–9:00' },
    },
    seegra: {
      label: { en: `Seegra (${rateOf('seegra-darshan')}) / Pradakshina (${rateOf('pradakshina-darshan')}) Darshanam`, te: `శీఘ్ర (${rateOf('seegra-darshan')}) / ప్రదక్షిణ (${rateOf('pradakshina-darshan')}) దర్శనం` },
      timing: { en: '6:00 AM–12:30 PM & 1:00 PM–9:00 PM', te: 'ఉదయం 6:00–12:30 & మధ్యాహ్నం 1:00–9:00' },
    },
    yantralayam: {
      label: { en: 'Yantralayam & Panchayatana Darshan', te: 'యంత్రాలయం & పంచాయతన దర్శనం' },
      timing: { en: '3:30 AM–9:00 PM (excl. ritual breaks)', te: 'ఉదయం 3:30–రాత్రి 9:00 (విరామాలు మినహా)' },
    },
  };

  const sevaMap = {
    none: { label: { en: 'Darshan Only', te: 'దర్శనం మాత్రమే' }, note: { en: 'No additional seva scheduled', te: 'ప్రత్యేక సేవ లేదు' } },
    vratham: {
      label: { en: `Sri Satyanarayana Swamy Vratham (${vrathamRates})`, te: `శ్రీ సత్యనారాయణ వ్రతం (${vrathamRates})` },
      note: { en: 'Batches 6:00 AM–6:00 PM (around 1 hour)', te: 'ఉదయం 6:00–సాయంత్రం 6:00 బ్యాచ్‌లు' },
    },
    kalyanam: {
      label: { en: 'Sri Vari Nitya Kalyanam', te: 'శ్రీ వారి నిత్య కల్యాణం',
  hi: 'श्री वारि नित्य कल्याणम्' },
      note: { en: 'Daily at 9:30 AM (Verify ticket at counter/portal)', te: 'ప్రతిరోజూ ఉదయం 9:30 (కౌంటర్‌లో తనిఖీ చేయండి)' },
    },
    suprabhata: {
      label: { en: 'Suprabhata Seva & Abhishekam', te: 'సుప్రభాత సేవ & అభిషేకం' },
      note: { en: 'Begins 3:30 AM (Arrive atop hill early)', te: 'ఉదయం 3:30కు ప్రారంభం' },
    },
  };

  const originMap = {
    kakinada: { en: `From Kakinada (${distanceOf(0)}; the two official pages differ)`, te: `కాకినాడ నుండి (${distanceOf(0)}; అధికారిక పేజీలు భిన్నంగా ఉన్నాయి)` },
    rajahmundry: { en: `From Rajahmundry (${distanceOf(1)}; the two official pages differ)`, te: `రాజమండ్రి నుండి (${distanceOf(1)}; అధికారిక పేజీలు భిన్నంగా ఉన్నాయి)` },
    vizag: { en: `From Visakhapatnam (${distanceOf(2)})`, te: `విశాఖపట్నం నుండి (${distanceOf(2)})` },
  };

  return (
    <div id="visit-planner" className="rounded-lg border-2 border-[#F5A623]/45 bg-[#FBF7F0]/70 p-6 sm:p-8 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className={`font-display text-2xl sm:text-3xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({ en: 'Plan Your Ratnagiri Visit', te: 'మీ రత్నగిరి యాత్రను సిద్ధం చేసుకోండి' })}
          </h2>
        </div>
        <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
          <span>{t({ en: 'Verified Reference Only', te: 'ధృవీకరించబడిన సమాచారం మాత్రమే' })}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <label htmlFor="visit-date" className="block text-xs font-semibold text-[#2E0B14] mb-1.5">
              {t({ en: 'Intended Visit Date (Personal Reference)', te: 'యాత్ర తేదీ (వ్యక్తిగత సూచన)' })}
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#2E0B14] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="visit-date"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FBF7F0] border border-[#2E0B14]/35 text-sm text-[#2E0B14] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E0B14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7F0]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="darshan-select" className="block text-xs font-semibold text-[#2E0B14] mb-1.5">
                {t({ en: 'Darshan Pathway', te: 'దర్శన విధానం' })}
              </label>
              <select
                id="darshan-select"
                value={darshan}
                onChange={(e) => setDarshan(e.target.value as typeof darshan)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#FBF7F0] border border-[#2E0B14]/35 text-xs sm:text-sm text-[#2E0B14]"
              >
                <option value="sarva">{t({ en: 'Sarva Darshanam (Free)', te: 'సర్వ దర్శనం (ఉచితం)' })}</option>
                <option value="seegra">{t({ en: 'Seegra / Pradakshina', te: 'శీఘ్ర / ప్రదక్షిణ' })}</option>
                <option value="yantralayam">{t({ en: 'Yantralayam Darshan', te: 'యంత్రాలయ దర్శనం' })}</option>
              </select>
            </div>

            <div>
              <label htmlFor="seva-select" className="block text-xs font-semibold text-[#2E0B14] mb-1.5">
                {t({ en: 'Seva / Vratham', te: 'సేవ / వ్రతం' })}
              </label>
              <select
                id="seva-select"
                value={seva}
                onChange={(e) => setSeva(e.target.value as typeof seva)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#FBF7F0] border border-[#2E0B14]/35 text-xs sm:text-sm text-[#2E0B14]"
              >
                <option value="vratham">{t({ en: 'Satyanarayana Vratham', te: 'సత్యనారాయణ వ్రతం',
  hi: 'सत्यनारायण व्रत' })}</option>
                <option value="kalyanam">{t({ en: 'Nitya Kalyanam (9:30 AM)', te: 'నిత్య కల్యాణం (9:30 AM)' })}</option>
                <option value="suprabhata">{t({ en: 'Suprabhata Seva (3:30 AM)', te: 'సుప్రభాత సేవ (3:30 AM)' })}</option>
                <option value="none">{t({ en: 'Darshan Only', te: 'దర్శనం మాత్రమే' })}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="origin-select" className="block text-xs font-semibold text-[#2E0B14] mb-1.5">
                {t({ en: 'Travelling From', te: 'ప్రయాణ ప్రారంభం' })}
              </label>
              <select
                id="origin-select"
                value={origin}
                onChange={(e) => setOrigin(e.target.value as typeof origin)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#FBF7F0] border border-[#2E0B14]/35 text-xs sm:text-sm text-[#2E0B14]"
              >
                <option value="rajahmundry">{t({ en: 'Rajahmundry (RJY / RJA)', te: 'రాజమండ్రి' })}</option>
                <option value="kakinada">{t({ en: 'Kakinada (CCT / COA)', te: 'కాకినాడ' })}</option>
                <option value="vizag">{t({ en: 'Visakhapatnam (VSKP / VTZ)', te: 'విశాఖపట్నం' })}</option>
              </select>
            </div>

            <div>
              <label htmlFor="stay-select" className="block text-xs font-semibold text-[#2E0B14] mb-1.5">
                {t({ en: 'Hilltop Stay', te: 'వసతి అవసరం' })}
              </label>
              <select
                id="stay-select"
                value={stayNeeded}
                onChange={(e) => setStayNeeded(e.target.value as typeof stayNeeded)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#FBF7F0] border border-[#2E0B14]/35 text-xs sm:text-sm text-[#2E0B14]"
              >
                <option value="day">{t({ en: 'Day Pilgrimage', te: 'ఒకరోజు యాత్ర' })}</option>
                <option value="stay">{t({ en: 'Overnight on Ratnagiri', te: 'కొండపై బస' })}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Structured Visit Overview */}
        <div className="lg:col-span-6 rounded-lg bg-[#2E0B14] text-[#FBF7F0] p-6 space-y-4 border border-[#F5A623]/40">
          <h3 className="font-display text-xl font-semibold text-[#F5A623]">
            {t({ en: 'Your Verified Visit Summary', te: 'మీ యాత్రా సారాంశం' })}
            {visitDate ? ` · ${visitDate}` : ''}
          </h3>
          <ul className={`space-y-2.5 text-xs sm:text-sm text-[#FBF7F0]/90 ${lang === 'te' ? 'font-telugu' : ''}`}>
            <li className="flex items-start gap-2">
              <span>
                <strong>{t(darshanMap[darshan].label)}</strong> — {t(darshanMap[darshan].timing)}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span>
                <strong>{t(sevaMap[seva].label)}</strong> — {t(sevaMap[seva].note)}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span>{t(originMap[origin])}</span>
            </li>
            <li className="flex items-start gap-2">
              <span>
                {stayNeeded === 'stay'
                  ? t({
                      en: `Confirm room availability via the Central Information Center (${OFFICIAL_CONTACTS.croAccommodationPhone}) or aptemples.ap.gov.in.`,
                      te: `సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (${OFFICIAL_CONTACTS.croAccommodationPhone}) లేదా aptemples.ap.gov.in ద్వారా గదుల లభ్యత నిర్ధారించుకోండి.`,
                    })
                  : t({
                      en: 'Midday darshan pause falls somewhere between 12:00 and 1:00 PM; the official Darshan and Sevas pages give different windows, so confirm at the temple.',
                      te: 'మధ్యాహ్న దర్శన విరామం 12:00–1:00 మధ్య ఉంటుంది; అధికారిక దర్శన, సేవల పేజీలు వేర్వేరు సమయాలు చూపుతున్నాయి, ఆలయంలో నిర్ధారించుకోండి.',
                    })}
              </span>
            </li>
          </ul>

          <div className="p-3 rounded-lg bg-[#2E0B14] border border-[#F5A623]/25 flex items-start gap-2 text-[11px] text-[#FBF7F0]/75">
            <Info className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
            <span>
              {t({
                en: 'This planner does not check live slot availability or process reservations. Confirm active dates and book tickets directly on the official portal.',
                te: 'ఇది కేవలం మార్గదర్శి మాత్రమే. ఖచ్చితమైన టికెట్ లభ్యత మరియు బుకింగ్ కోసం అధికారిక పోర్టల్‌ను సందర్శించండి.',
              })}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                const summary = [
                  `Annavaram Devasthanam Visit Plan${visitDate ? ` (${visitDate})` : ''}`,
                  `• Darshan: ${darshanMap[darshan].label.en} (${darshanMap[darshan].timing.en})`,
                  `• Seva: ${sevaMap[seva].label.en} — ${sevaMap[seva].note.en}`,
                  `• Travel: ${originMap[origin].en}`,
                  `• Stay: ${stayNeeded === 'stay' ? `Overnight (Info Center: ${OFFICIAL_CONTACTS.croAccommodationPhone})` : 'Day Pilgrimage (Midday pause 12:00–1:00 PM, official pages differ)'}`,
                  `• Official Booking: ${OFFICIAL_PORTALS.apTemplesBooking}`,
                ].join('\n');
                navigator.clipboard?.writeText(summary);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2400);
              }}
              className="sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/40 text-xs font-semibold transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#F5A623]" /> : <Copy className="w-3.5 h-3.5 text-[#F5A623]" />}
              <span>{copied ? t({ en: 'Copied for WhatsApp!', te: 'కాపీ చేయబడింది!' }) : t({ en: 'Copy Itinerary', te: 'ప్రణాళిక కాపీ చేయండి' })}</span>
            </button>
            <a
              href={OFFICIAL_PORTALS.apTemplesBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#F5A623] hover:bg-[#F5A623] text-[#2E0B14] text-xs font-semibold transition-colors"
            >
              <span>{t({ en: 'Confirm & Book on Official Portal', te: 'అధికారిక పోర్టల్‌లో బుక్ చేయండి' })}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
