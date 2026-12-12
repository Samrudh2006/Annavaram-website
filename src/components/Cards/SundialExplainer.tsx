import React, { useState } from 'react';
import { Sun } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const SOLAR_STOPS = [
  {
    hour: '6:00 AM',
    angle: -65,
    ritual: { en: 'Sarva Darshan & Morning Vratham Batches Begin', te: 'సర్వదర్శనం & ఉదయ వ్రతాలు ప్రారంభం',
  hi: 'सर्व दर्शन एवं प्रातःकालीन व्रत बैच आरंभ' },
  },
  {
    hour: '9:30 AM',
    angle: -30,
    ritual: { en: 'Sri Vari Nitya Kalyanam', te: 'శ్రీ వారి నిత్య కల్యాణం',
  hi: 'श्री वारि नित्य कल्याणम्' },
  },
  {
    hour: '12:00 PM',
    angle: 0,
    ritual: { en: 'Solar Noon · Rajabhoga Mahanivedana Pause', te: 'మధ్యాహ్నం · రాజభోగ మహానివేదన విరామం',
  hi: 'सौर मध्याह्न · राजभोग महानिवेदन अंतराल' },
  },
  {
    hour: '3:30 PM',
    angle: 35,
    ritual: { en: 'Afternoon Darshan & Vratham Batches', te: 'మధ్యాహ్న దర్శనం & వ్రతాలు',
  hi: 'अपराह्न दर्शन एवं व्रत बैच' },
  },
  {
    hour: '6:00 PM',
    angle: 65,
    ritual: { en: 'Final Vratham Batch & Evening Lamps', te: 'సాయంకాల వ్రత సమాప్తి & దీపారాధన',
  hi: 'अंतिम व्रत बैच एवं संध्या दीप' },
  },
];

export const SundialExplainer: React.FC = () => {
  const { t, lang } = useLanguage();
  const [idx, setIdx] = useState(2);
  const current = SOLAR_STOPS[idx];

  return (
    <div className="mt-4 p-4 rounded-lg bg-[#FBF7F0]/85 border border-[#2E0B14]/30 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14]">
          <Sun className="w-4 h-4 text-[#F5A623]" />
          <span>{t({ en: 'Interactive 1943 Solar Shadow Guide', te: '1943 సూర్య నీడ సమయ దర్శిని',
  hi: 'इंटरैक्टिव 1943 सौर छाया मार्गदर्शिका' })}</span>
        </span>
        <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
          {current.hour}
        </span>
      </div>

      {/* Minimal SVG Sundial Shadow Visualization */}
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 120 68" className="w-28 h-16 shrink-0" aria-hidden="true">
          <path d="M12 58 A48 48 0 0 1 108 58" fill="none" stroke="#2E0B14" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="10" y1="58" x2="110" y2="58" stroke="#2E0B14" strokeWidth="2" />
          <g transform={`rotate(${current.angle} 60 58)`}>
            <line x1="60" y1="58" x2="60" y2="16" stroke="#F5A623" strokeWidth="3" strokeLinecap="round" />
            <circle cx="60" cy="14" r="3.5" fill="#F5A623" />
          </g>
          <circle cx="60" cy="58" r="3.5" fill="#2E0B14" />
        </svg>
        <p className={`text-xs text-[#2E0B14] leading-snug ${lang === 'te' ? 'font-telugu' : ''}`}>
          {t(current.ritual)}
        </p>
      </div>

      <input
        type="range"
        min={0}
        max={SOLAR_STOPS.length - 1}
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        aria-label="Slide solar time on 1943 Sundial"
        className="w-full accent-[#2E0B14] cursor-pointer"
      />
    </div>
  );
};
