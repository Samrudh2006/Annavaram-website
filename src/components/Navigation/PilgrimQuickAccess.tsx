import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Compass, ExternalLink, HelpCircle, Hotel, Sparkles, Utensils } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';

export const PilgrimQuickAccess: React.FC = () => {
  const { t, lang } = useLanguage();

  const items = [
    {
      to: '/darshan-sevas#darshan',
      icon: Clock,
      label: { en: 'Darshan Timings', te: 'దర్శన వేళలు' },
    },
    {
      to: '/darshan-sevas#sevas',
      icon: Sparkles,
      label: { en: 'Satyanarayana Vratham', te: 'సత్యనారాయణ వ్రతం' },
    },
    {
      to: '/darshan-sevas#sundial',
      icon: Utensils,
      label: { en: 'Prasadam & Sundial', te: 'ప్రసాదం & నీడ గడియారం' },
    },
    {
      to: '/stay-guide#visit-planner',
      icon: Hotel,
      label: { en: 'Visit Planner & Stay', te: 'యాత్రా ప్రణాళిక & వసతి' },
    },
    {
      to: '/stay-guide#travel-map',
      icon: Compass,
      label: { en: 'How to Reach & Map', te: 'రవాణా & మ్యాప్' },
    },
    {
      to: '/faq-contact',
      icon: HelpCircle,
      label: { en: 'FAQ & Helplines', te: 'సందేహాలు & ఫోన్లు' },
    },
  ];

  return (
    <section
      aria-label="Pilgrim Quick Access"
      className="bg-[#EAE0D0]/90 border-b border-[#74502F]/25 py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4EBDD] hover:bg-[#351018] text-[#351018] hover:text-[#F4EBDD] border border-[#74502F]/30 hover:border-[#C49A52] text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                  lang === 'te' ? 'font-telugu' : ''
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#D58A36]" />
                <span>{t(item.label)}</span>
              </Link>
            );
          })}
          <a
            href={OFFICIAL_PORTALS.apTemplesBooking}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#351018] hover:bg-[#521B25] text-[#C49A52] border border-[#C49A52]/50 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            <span>{t({ en: 'Official e-Booking', te: 'అధికారిక బుకింగ్' })}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
