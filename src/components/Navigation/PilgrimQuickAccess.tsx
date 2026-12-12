import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Compass, HelpCircle, Hotel, BookOpen, Utensils, ListChecks } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';

export const PilgrimQuickAccess: React.FC = () => {
  const { t, lang } = useLanguage();

  const items = [
    {
      to: '/darshan-sevas#darshan',
      icon: Clock,
      label: { en: 'Darshan Timings', te: 'దర్శన వేళలు',
  hi: 'दर्शन समय' },
    },
    {
      to: '/darshan-sevas#sevas',
      icon: BookOpen,
      label: { en: 'Satyanarayana Vratham', te: 'సత్యనారాయణ వ్రతం',
  hi: 'सत्यनारायण व्रत' },
    },
    {
      to: '/darshan-sevas#sundial',
      icon: Utensils,
      label: { en: 'Prasadam & Sundial', te: 'ప్రసాదం & నీడ గడియారం',
  hi: 'प्रसाद एवं धूपघड़ी' },
    },
    {
      to: '/stay-guide#visit-planner',
      icon: Hotel,
      label: { en: 'Visit Planner & Stay', te: 'యాత్రా ప్రణాళిక & వసతి',
  hi: 'यात्रा योजना एवं ठहरना' },
    },
    {
      to: '/stay-guide#travel-map',
      icon: Compass,
      label: { en: 'How to Reach & Map', te: 'రవాణా & మ్యాప్',
  hi: 'कैसे पहुँचें एवं नक्शा' },
    },
    {
      to: '/checklist',
      icon: ListChecks,
      label: { en: 'Pilgrim Checklist', te: 'యాత్రికుల జాబితా',
  hi: 'तीर्थयात्री सूची' },
    },
    {
      to: '/faq-contact',
      icon: HelpCircle,
      label: { en: 'FAQ & Helplines', te: 'సందేహాలు & ఫోన్లు',
  hi: 'प्रश्न एवं हेल्पलाइन' },
    },
  ];

  return (
    <section
      aria-label="Pilgrim Quick Access"
      className="bg-[#FBF7F0]/90 border-b border-[#2E0B14]/25 py-3 sm:py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mx-4 flex snap-x snap-proximity flex-nowrap items-center gap-2 overflow-x-auto pl-4 pr-36 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex h-10 shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-md px-3.5 sm:h-auto sm:px-4 sm:py-2 bg-[#FBF7F0] hover:bg-[#2E0B14] text-[#2E0B14] hover:text-[#FBF7F0] border border-[#2E0B14]/30 hover:border-[#F5A623] text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 active:scale-[0.98] ${
                  lang === 'te' ? 'font-telugu' : ''
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#F5A623]" />
                <span>{t(item.label)}</span>
              </Link>
            );
          })}
          <a
            href={OFFICIAL_PORTALS.apTemplesBooking}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-10 shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 sm:h-auto sm:px-4 sm:py-2 bg-[#2E0B14] hover:bg-[#2E0B14] text-[#F5A623] border border-[#F5A623]/50 text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 active:scale-[0.98] ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            <span>{t({ en: 'Official e-Booking', te: 'అధికారిక బుకింగ్',
  hi: 'आधिकारिक ई-बुकिंग' })}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
