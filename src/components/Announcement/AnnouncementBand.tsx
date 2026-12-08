import React, { useMemo } from 'react';
import { ExternalLink, Megaphone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { OFFICIAL_ANNOUNCEMENTS } from '../../data/announcements';
import { SectionHeading } from '../Cards/SectionHeading';

interface DemoNotice {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
}

export const AnnouncementBand: React.FC = () => {
  const { t, lang } = useLanguage();

  const allAnnouncements = useMemo(() => {
    let custom: DemoNotice[] = [];
    try {
      const raw = localStorage.getItem('annavaram-demo-admin-notices');
      custom = raw ? (JSON.parse(raw) as DemoNotice[]) : [];
    } catch {
      custom = [];
    }
    const mappedCustom = custom.map((c) => ({
      id: c.id,
      category: { en: `${c.category} (Demo)`, te: `${c.category} (డెమో)` },
      title: { en: c.title, te: c.title },
      summary: { en: c.summary, te: c.summary },
      verifiedDate: c.date,
      link: '/admin',
    }));
    return [...mappedCustom, ...OFFICIAL_ANNOUNCEMENTS];
  }, []);

  return (
    <section aria-label="Official Temple Notices" className="py-16 bg-[#FBF7F0]/65 border-y border-[#2E0B14]/25">
      {/* Scrolling Verified Ticker */}
      <div className="bg-[#2E0B14] text-[#FBF7F0] py-2.5 overflow-hidden border-y border-[#F5A623]/35 mb-12">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap px-4">
          {[...allAnnouncements, ...allAnnouncements].map((item, idx) => (
            <span key={`${item.id}-${idx}`} className="inline-flex items-center gap-2.5 text-xs sm:text-sm">
              <Megaphone className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
              <strong className="text-[#F5A623] uppercase tracking-wider text-[11px]">
                {t(item.category)}:
              </strong>
              <span className={lang === 'te' ? 'font-telugu' : ''}>{t(item.title)}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={{ en: 'VERIFIED DEVASTHANAM NOTICES', te: 'అధికారిక ప్రకటనలు' }}
          title={{ en: 'Pilgrim Advisories & Official Updates', te: 'భక్తుల సమాచారం & ముఖ్య సూచనలు' }}
          subtitle={{
            en: 'Verified operational timings and booking advisories sourced from official government portals.',
            te: 'అధికారిక ప్రభుత్వ పోర్టల్స్ నుండి ధృవీకరించబడిన దర్శన మరియు బుకింగ్ సూచనలు.',
          }}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {allAnnouncements.map((notice) => (
            <article key={notice.id} className="heritage-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2E0B14] text-[#F5A623]">
                    {t(notice.category)}
                  </span>
                  <span className="text-[11px] text-[#2E0B14/75]">
                    {t({ en: 'Verified:', te: 'ధృవీకరణ:' })} {notice.verifiedDate}
                  </span>
                </div>
                <h3 className={`font-display text-xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(notice.title)}
                </h3>
                <p className={`mt-2.5 text-sm text-[#2E0B14/75] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(notice.summary)}
                </p>
              </div>
              <a
                href={notice.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623] transition-colors"
              >
                <span>{t({ en: 'Verify on Official Portal', te: 'అధికారిక పోర్టల్‌లో చూడండి' })}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
