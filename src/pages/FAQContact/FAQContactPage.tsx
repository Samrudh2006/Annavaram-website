import { teLabel } from '../../data/teLabels';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MapPin, Phone, Search } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { AnnouncementBand } from '../../components/Announcement/AnnouncementBand';
import { FAQ_LIST } from '../../data/faq';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS } from '../../data/officialLinks';
import { DEPARTMENT_DIRECTORY } from '../../data/devasthanamServices';
import { SOURCE_REGISTER } from '../../data/sourceRegister';
import { linkifyPhones, toTelHref } from '../../lib/phoneLink';
import { PRACTICAL_HELP, PRACTICAL_HELP_SOURCE_NOTE } from '../../data/practicalHelp';

export const FAQContactPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | 'Darshan' | 'Sevas' | 'Accommodation' | 'Travel'>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_LIST[0]?.id ?? null);

  // FAQPage structured data, built from the same verified FAQ source this page renders.
  // Gives answer engines a machine-readable copy of the questions and answers. No visual change.
  // The markup follows the language of the page: on /te/ the visible questions are Telugu,
  // so the structured copy has to be the same Telugu text or it does not match the page.
  useEffect(() => {
    const isTelugu = lang === 'te';
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: isTelugu ? 'te' : 'en',
      mainEntity: FAQ_LIST.map((item) => ({
        '@type': 'Question',
        name: isTelugu ? item.question.te : item.question.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: isTelugu ? item.answer.te : item.answer.en,
        },
      })),
    };
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'faq-page-schema';
    el.textContent = JSON.stringify(schema);
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, [lang]);

  const filteredFaqs = FAQ_LIST.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    if (!q) return matchesCat;
    return (
      matchesCat &&
      (item.question.en.toLowerCase().includes(q) ||
        item.question.te.includes(q) ||
        item.answer.en.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q)))
    );
  });

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'PILGRIM SUPPORT & HELPLINES', te: 'భక్తుల సహాయం & సంప్రదింపు' }}
        title={{ en: 'Frequently Asked Questions & Contact', te: 'తరచుగా అడిగే ప్రశ్నలు & సంప్రదింపు వివరాలు' }}
        subtitle={{
          en: 'Search verified answers on Darshan, Vrathams, accommodation, and travel, or reach official Devasthanam helplines.',
          te: 'దర్శనం, వ్రతాలు, వసతి మరియు ప్రయాణంపై ధృవీకరించబడిన సమాధానాలు మరియు అధికారిక ఫోన్ నంబర్లు.',
        }}
        breadcrumb={{ en: 'FAQ & Contact', te: 'సందేహాలు & సంప్రదింపు',
  hi: 'प्रश्न एवं संपर्क' }}
        image="/images/temple/pampa-dam-view.webp"
      />

      {/* Searchable FAQ */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'CURATED KNOWLEDGE BASE', te: 'సందేహ నివృత్తి' }}
            title={{ en: 'Pilgrim FAQ', te: 'భక్తుల సందేహాలు' }}
          />

          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="w-4 h-4 text-[#2E0B14]/75 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t({ en: 'Search frequently asked questions', te: 'తరచుగా అడిగే ప్రశ్నలలో వెతకండి' })}
                placeholder={t({ en: 'Search darshan, vratham, rooms...', te: 'దర్శనం, వ్రతం, గదులు వెతకండి...' })}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FBF7F0] border border-[#2E0B14]/35 text-sm text-[#2E0B14] focus:outline-none focus:border-[#F5A623]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(['All', 'Darshan', 'Sevas', 'Accommodation', 'Travel'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-2 ${
                    category === cat
                      ? 'bg-[#2E0B14] text-[#F5A623]'
                      : 'bg-[#FBF7F0] text-[#2E0B14] hover:bg-[#2E0B14]/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {filteredFaqs.length === 0 ? (
              <p className="text-center text-sm text-[#2E0B14]/75 py-8">
                {t({ en: 'No matching FAQ found. Try Seva Mitra assistant or check the official contact page (annavaramdevasthanam.nic.in).', te: 'సరిపోయే సమాధానం దొరకలేదు. సేవా మిత్ర లేదా అధికారిక కాంటాక్ట్ పేజీ (annavaramdevasthanam.nic.in) చూడండి.' })}
              </p>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id || query.trim().length > 0;
                return (
                  <article key={faq.id} className="heritage-card overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-[#F5A623]">
                          {teLabel(faq.category, lang)}
                        </span>
                        <h3 className={`font-display text-xl font-semibold text-[#2E0B14] mt-0.5 ${lang === 'te' ? 'font-telugu text-lg' : ''}`}>
                          {t(faq.question)}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#2E0B14] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden border-t border-[#2E0B14]/15"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-3">
                            <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                              {linkifyPhones(t(faq.answer))}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Practical help: what people ask at the counter, from the temple's own pages */}
      <section className="py-16 sm:py-20 bg-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'AT THE TEMPLE', te: 'ఆలయంలో' }}
            title={{ en: 'Practical help for your visit', te: 'మీ దర్శనానికి ఉపయోగకరమైన సమాచారం' }}
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRACTICAL_HELP.map((item) => (
              <article key={item.id} className="rounded-lg border border-[#2E0B14]/20 bg-white/60 p-5">
                <h3 className={`font-display text-lg font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu text-base' : ''}`}>
                  {t(item.title)}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed text-[#2E0B14]/80 ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(item.body)}
                </p>
                <a
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-[11px] font-semibold text-[#2E0B14] underline hover:text-[#F5A623]"
                >
                  {item.sourceLabel} · verified {item.verified}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#2E0B14]/70 leading-relaxed">{PRACTICAL_HELP_SOURCE_NOTE}</p>
        </div>
      </section>

      {/* Official Contact Directory */}
      <section className="py-16 bg-[#2E0B14] text-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-lg bg-[#2E0B14]/60 border border-[#F5A623]/35 p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5A623]">
              {t({ en: 'Devasthanam Helplines', te: 'దేవస్థానం ఫోన్ నంబర్లు' })}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5 flex-wrap">
                <Phone className="w-4 h-4 text-[#F5A623] shrink-0" />
                <span>
                  {teLabel('General Enquiry:', lang)}{' '}
                  {OFFICIAL_CONTACTS.primaryPhones.map((ph, idx) => (
                    <React.Fragment key={ph}>
                      {idx > 0 && ', '}
                      <a href={toTelHref(ph)} className="hover:text-[#F5A623] underline">
                        {ph}
                      </a>
                    </React.Fragment>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F5A623] shrink-0" />
                <span>
                  Central Information Center:{' '}
                  <a href={toTelHref(OFFICIAL_CONTACTS.croAccommodationPhone)} className="hover:text-[#F5A623] underline">
                    {OFFICIAL_CONTACTS.croAccommodationPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#F5A623] font-bold text-xs w-4 text-center">@</span>
                <span>
                  {teLabel('Official EO Email:', lang)}{' '}
                  <a href={`mailto:${OFFICIAL_CONTACTS.officialEmail}`} className="hover:text-[#F5A623] underline">
                    {OFFICIAL_CONTACTS.officialEmail}
                  </a>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-[#2E0B14]/60 border border-[#F5A623]/35 p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5A623]">
              {t({ en: 'Postal Address & Portals', te: 'చిరునామా & అధికారిక పోర్టల్స్' })}
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#FBF7F0]/90">
              <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-1" />
              <p className={lang === 'te' ? 'font-telugu' : ''}>
                {t(OFFICIAL_CONTACTS.executiveOfficerTitle)} — {t(OFFICIAL_CONTACTS.address)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={OFFICIAL_PORTALS.devasthanamHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#F5A623] text-[#2E0B14] text-xs font-semibold"
              >
                <span>annavaramdevasthanam.nic.in</span>
              </a>
              <a
                href={OFFICIAL_PORTALS.apTemplesBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/45 text-xs font-semibold"
              >
                <span>aptemples.ap.gov.in</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 22-Department Official Contact Directory */}
      <section className="py-16 bg-[#FBF7F0] border-t border-[#2E0B14]/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'COMPLETE OFFICIAL DIRECTORY', te: 'అధికారిక విభాగాల ఫోన్ నంబర్లు' }}
            title={{ en: '22-Department Devasthanam Helpline Directory', te: 'దేవస్థానం విభాగాల వారీ సంప్రదింపులు' }}
            subtitle={{
              en: 'Sourced directly from annavaramdevasthanam.nic.in/ContactInformation/Contact. Tap any number to call.',
              te: 'annavaramdevasthanam.nic.in నుండి సేకరించబడిన అధికారిక ఫోన్ నంబర్లు.',
            }}
          />
          <div className="mt-8 overflow-x-auto rounded-lg border border-[#2E0B14]/20 bg-[#FBF7F0]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#2E0B14] text-[#F5A623]">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Section</th>
                  <th className="p-3">Designation</th>
                  <th className="p-3">Contact Number</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E0B14]/15">
                {DEPARTMENT_DIRECTORY.map((d) => (
                  <tr key={`${d.sl}-${d.section}`}>
                    <td className="p-3 text-[#2E0B14]/65">{d.sl}</td>
                    <td className="p-3 font-semibold text-[#2E0B14]">{teLabel(d.section, lang)}</td>
                    <td className="p-3 text-[#2E0B14]/75">{teLabel(d.designation, lang)}</td>
                    <td className="p-3">
                      <a href={toTelHref(d.phone)} className="font-mono font-semibold text-[#2E0B14] hover:text-[#F5A623] underline">
                        +91-{d.phone}
                      </a>
                      {d.alt?.map((a) => (
                        <span key={a}>
                          {' / '}
                          <a href={toTelHref(a)} className="font-mono font-semibold text-[#2E0B14] hover:text-[#F5A623] underline">
                            {a.startsWith('0') ? '0' + a.slice(1, 5) + '-' + a.slice(5) : '+91-' + a}
                          </a>
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <AnnouncementBand />

      {/* Source Transparency Register */}
      <section className="py-16 bg-[#FBF7F0] border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'SOURCE TRANSPARENCY', te: 'సమాచార ప్రామాణికత' }}
            title={{ en: 'Factual Verification Register', te: 'అధికారిక మూల & ధృవీకరణ పట్టిక' }}
            subtitle={{
              en: 'Every key timing, rate, and historical record is tracked with its verification date and whether it is confirmed or flagged for portal check.',
              te: 'ప్రతి ముఖ్య సమయం, రుసుము మరియు చారిత్రక అంశం దాని ధృవీకరణ తేదీ మరియు మూలంతో నమోదు చేయబడింది.',
            }}
          />
          <div className="mt-8 overflow-x-auto rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0]/45">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#2E0B14] text-[#F5A623]">
                <tr>
                  <th className="p-3.5">{t({ en: 'Verified Fact', te: 'అంశం' })}</th>
                  <th className="p-3.5">{t({ en: 'Status', te: 'స్థితి' })}</th>
                  <th className="p-3.5">{t({ en: 'Source', te: 'మూలం' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E0B14]/15">
                {SOURCE_REGISTER.map((rec) => (
                  <tr key={rec.id}>
                    <td className={`p-3.5 text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>{linkifyPhones(t(rec.fact))}</td>
                    <td className="p-3.5 font-semibold text-[#2E0B14] whitespace-nowrap">{rec.status}</td>
                    <td className="p-3.5">
                      <a
                        href={rec.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623] underline"
                      >
                        <span>Official ({rec.verifiedDate})</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};
