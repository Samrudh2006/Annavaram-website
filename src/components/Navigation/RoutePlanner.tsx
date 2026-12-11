import React, { useState } from 'react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';
import { VERIFICATION_DATE } from '../../data/officialLinks';
import { DISTANCE_MATRIX } from '../../data/stayGuide';

interface Route {
  id: string;
  city: BilingualText;
  road: string;
  rail: BilingualText;
  bus: BilingualText;
  air?: BilingualText;
}

// Figures are the ones published on the official How to Reach page. Journey times are not published
// by the Devasthanam and are labelled as such rather than estimated.
const ROUTES: Route[] = [
  {
    id: 'vizag',
    city: { en: 'Visakhapatnam', te: 'విశాఖపట్నం' },
    road: DISTANCE_MATRIX[2].roadDistance,
    rail: { en: 'Direct trains to Annavaram (ANV); the Devasthanam does not publish journey times', te: 'అన్నవరం (ANV) కి నేరుగా రైళ్లు; ప్రయాణ సమయం దేవస్థానం ప్రచురించలేదు' },
    bus: { en: 'APSRTC buses via NH-16', te: 'NH-16 మీదుగా ఏపీఎస్‌ఆర్టీసీ బస్సులు' },
    air: { en: 'Visakhapatnam Airport (VTZ) is about 2 hrs by road, as the official How to Reach page says', te: 'విశాఖపట్నం విమానాశ్రయం (VTZ) నుండి రోడ్డు మార్గంలో సుమారు 2 గంటలు (అధికారిక How to Reach పేజీ)' },
  },
  {
    id: 'rajahmundry',
    city: { en: 'Rajahmundry', te: 'రాజమండ్రి' },
    road: DISTANCE_MATRIX[1].roadDistance,
    rail: { en: 'Direct trains to Annavaram (ANV); the Devasthanam does not publish journey times', te: 'అన్నవరం (ANV) కి నేరుగా రైళ్లు; ప్రయాణ సమయం దేవస్థానం ప్రచురించలేదు' },
    bus: { en: 'Frequent APSRTC buses', te: 'తరచుగా ఏపీఎస్‌ఆర్టీసీ బస్సులు' },
    air: { en: 'Rajahmundry Airport (RJA) is about 1 hr by road, as the official How to Reach page says', te: 'రాజమండ్రి విమానాశ్రయం (RJA) నుండి రోడ్డు మార్గంలో సుమారు 1 గంట (అధికారిక How to Reach పేజీ)' },
  },
  {
    id: 'kakinada',
    city: { en: 'Kakinada', te: 'కాకినాడ' },
    road: DISTANCE_MATRIX[0].roadDistance,
    rail: { en: 'Trains connect via Samalkot to Annavaram (ANV)', te: 'సామర్లకోట మీదుగా అన్నవరం (ANV) కి రైలు సదుపాయం' },
    bus: { en: 'Frequent APSRTC buses', te: 'తరచుగా ఏపీఎస్‌ఆర్టీసీ బస్సులు' },
  },
];

export const RoutePlanner: React.FC = () => {
  const { t, lang } = useLanguage();
  const [id, setId] = useState(ROUTES[0].id);
  const r = ROUTES.find((x) => x.id === id) ?? ROUTES[0];
  const f = lang === 'te' ? 'font-telugu' : '';

  return (
    <div className="mt-10 heritage-card p-6 sm:p-8">
      <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${f}`}>
        {t({ en: 'Plan your route', te: 'మీ ప్రయాణం ప్లాన్ చేయండి' })}
      </h3>
      <p className={`mt-1 text-sm text-[#2E0B14]/75 ${f}`}>
        {t({ en: 'Where are you starting from?', te: 'ఎక్కడి నుండి బయలుదేరుతున్నారు?' })}
      </p>
      <div role="radiogroup" aria-label={t({ en: 'Starting city', te: 'బయలుదేరే నగరం' })} className="mt-4 flex flex-wrap gap-2">
        {ROUTES.map((x) => (
          <button
            key={x.id}
            type="button"
            role="radio"
            aria-checked={x.id === id}
            onClick={() => setId(x.id)}
            className={`px-4 py-2 rounded-md text-sm font-semibold border cursor-pointer transition-colors relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-1 ${
              x.id === id
                ? 'bg-[#2E0B14] text-[#F5A623] border-[#2E0B14]'
                : 'bg-[#FBF7F0] text-[#2E0B14] border-[#2E0B14]/40 hover:border-[#2E0B14]'
            }`}
          >
            {t(x.city)}
          </button>
        ))}
      </div>
      <dl className={`mt-6 grid gap-4 sm:grid-cols-2 text-sm text-[#2E0B14] ${f}`}>
        <div>
          <dt className="font-semibold">{t({ en: 'By road', te: 'రోడ్డు మార్గం' })}</dt>
          <dd className="text-[#2E0B14]/80">{r.road} {t({ en: 'via NH-16. ', te: '(NH-16). ' })}{t(r.bus)}</dd>
        </div>
        <div>
          <dt className="font-semibold">{t({ en: 'By train', te: 'రైలు మార్గం' })}</dt>
          <dd className="text-[#2E0B14]/80">{t(r.rail)}. {t({ en: 'The station is about 3 km (two miles) from the hill.', te: 'స్టేషన్ కొండ నుండి సుమారు 3 కి.మీ. (రెండు మైళ్లు).' })}</dd>
        </div>
        {r.air && (
          <div>
            <dt className="font-semibold">{t({ en: 'By air', te: 'విమాన మార్గం' })}</dt>
            <dd className="text-[#2E0B14]/80">{t(r.air)}</dd>
          </div>
        )}
        <div>
          <dt className="font-semibold">{t({ en: 'Up the hill', te: 'కొండపైకి' })}</dt>
          <dd className="text-[#2E0B14]/80">{t({ en: 'Ghat road and stone steps lead up Ratnagiri Hill.', te: 'ఘాట్ రోడ్డు, రాతి మెట్ల మార్గం ఉన్నాయి.' })}</dd>
        </div>
      </dl>
      <p className="mt-5 text-xs text-[#2E0B14]/70">
        {t({
          en: `Distances and times are approximate. Check current train and bus timings with the operator before you travel. Last verified ${VERIFICATION_DATE}.`,
          te: `దూరాలు, సమయాలు సుమారు. ప్రయాణానికి ముందు రైలు, బస్సు సమయాలను సంబంధిత సంస్థ వద్ద సరిచూసుకోండి. ${VERIFICATION_DATE} నాటికి ధృవీకరించబడింది.`,
        })}
      </p>
    </div>
  );
};
