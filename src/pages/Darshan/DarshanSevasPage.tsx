import React, { useState } from 'react';
import { Clock, ExternalLink, Info, ShieldCheck, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { SundialExplainer } from '../../components/Cards/SundialExplainer';
import { DAILY_TEMPLE_SCHEDULE, DARSHAN_OPTIONS } from '../../data/darshan';
import { SEVAS_LIST, type SevaItem } from '../../data/sevas';
import { ARCHITECTURE_FEATURES } from '../../data/temple';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from '../../data/officialLinks';

export const DarshanSevasPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [sevaFilter, setSevaFilter] = useState<'All' | 'In-Person' | 'Remote'>('All');
  const [activeSeva, setActiveSeva] = useState<SevaItem | null>(null);
  const sundial = ARCHITECTURE_FEATURES.find((f) => f.id === 'sundial');
  const prasadam = ARCHITECTURE_FEATURES.find((f) => f.id === 'prasadam');

  const filteredSevas = SEVAS_LIST.filter((s) => {
    if (sevaFilter === 'All') return true;
    if (sevaFilter === 'Remote') return s.id === 'paroksha-vratham';
    return s.id !== 'paroksha-vratham';
  });

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'VERIFIED PILGRIM SERVICES', te: 'దర్శనం & సేవలు' }}
        title={{ en: 'Darshan, Vrathams & Sacred Sevas', te: 'దర్శన విధానాలు, వ్రతాలు & సేవలు' }}
        subtitle={{
          en: 'Verified daily schedule, darshan queues, Satyanarayana Swamy Vratham tiers, Godhuma Ravva Prasadam, and official booking links.',
          te: 'ధృవీకరించబడిన రోజువారీ వేళలు, దర్శన క్యూలు, సత్యనారాయణ వ్రత టికెట్లు మరియు అధికారిక బుకింగ్ వివరాలు.',
        }}
        breadcrumb={{ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు' }}
        image="/images/temple/east-gopuram-01.webp"
      />

      {/* Darshan Methods */}
      <section id="darshan" className="py-16 sm:py-24 bg-[#F4EBDD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'DARSHAN QUEUES', te: 'దర్శన పద్ధతులు' }}
            title={{ en: 'Sarva, Seegra & Yantralayam Darshan', te: 'సర్వ, శీఘ్ర & యంత్రాలయ దర్శనం' }}
          />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DARSHAN_OPTIONS.map((opt) => (
              <article key={opt.id} className="heritage-card p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#351018] text-[#C49A52] text-xs font-semibold">
                    {t(opt.badge)}
                  </span>
                  <h3 className={`font-display text-2xl font-semibold text-[#351018] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(opt.name)}
                  </h3>
                  <p className="text-xs font-medium text-[#521B25] flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#D58A36] shrink-0 mt-0.5" />
                    <span>{t(opt.timings)}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#351018]">{t(opt.rate)}</p>
                  <p className={`text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(opt.description)}
                  </p>
                  <p className="text-xs text-[#74502F]">{t(opt.accessDetails)}</p>
                  {opt.rateNote && (
                    <p className="text-[11px] text-[#74502F] bg-[#EAE0D0] p-2.5 rounded-lg">
                      {t(opt.rateNote)}
                    </p>
                  )}
                </div>
                <a
                  href={opt.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#351018] hover:bg-[#521B25] text-[#F4EBDD] text-xs font-semibold transition-colors"
                >
                  <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C49A52]" />
                </a>
              </article>
            ))}
          </div>

          {/* Quick Comparison Table */}
          <div className="mt-12 overflow-x-auto rounded-2xl border border-[#74502F]/30 bg-[#EAE0D0]/50">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#351018] text-[#C49A52]">
                <tr>
                  <th className="p-4">{t({ en: 'Darshan Type', te: 'దర్శన రకం' })}</th>
                  <th className="p-4">{t({ en: 'Timings', te: 'సమయాలు' })}</th>
                  <th className="p-4">{t({ en: 'Verified Rate', te: 'రుసుము' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#74502F]/15">
                {DARSHAN_OPTIONS.map((opt) => (
                  <tr key={opt.id}>
                    <td className={`p-4 font-semibold text-[#351018] ${lang === 'te' ? 'font-telugu' : ''}`}>{t(opt.name)}</td>
                    <td className={`p-4 text-[#76685A] ${lang === 'te' ? 'font-telugu' : ''}`}>{t(opt.timings)}</td>
                    <td className="p-4 font-semibold text-[#521B25]">{t(opt.rate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Daily Ritual Schedule */}
      <section className="py-16 bg-[#351018] text-[#F4EBDD]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'DAILY TEMPLE CHRONICLE', te: 'నిత్య కైంకర్య వేళలు' }}
            title={{ en: 'Daily Ritual & Darshan Timings', te: 'రోజువారీ ఆలయ సమయ పట్టిక' }}
            dark
          />
          <div className="mt-10 rounded-2xl border border-[#C49A52]/35 overflow-hidden bg-[#24090F]">
            <div className="divide-y divide-[#C49A52]/20">
              {DAILY_TEMPLE_SCHEDULE.map((row) => (
                <div
                  key={row.time}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-sm font-semibold text-[#C49A52] sm:w-48 shrink-0">
                    {row.time}
                  </span>
                  <span className={`font-display text-lg text-[#F4EBDD] flex-1 ${lang === 'te' ? 'font-telugu text-base' : ''}`}>
                    {t(row.ritual)}
                  </span>
                  <span className={`text-xs text-[#F4EBDD]/70 ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(row.notes)}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-[#F4EBDD]/65">
            {t({
              en: `Timings verified as of ${VERIFICATION_DATE}; festival days may have modified schedules.`,
              te: `${VERIFICATION_DATE} నాటికి ధృవీకరించబడిన వేళలు; ఉత్సవ దినాలలో మార్పులు ఉండవచ్చు.`,
            })}
          </p>
        </div>
      </section>

      {/* Sacred Sevas Grid */}
      <section id="sevas" className="py-16 sm:py-24 bg-[#EAE0D0]/65">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'VRATHAMS & HOMAMS', te: 'సేవలు & వ్రతాలు' }}
            title={{ en: 'Sevas, Ticket Tiers & Paroksha Seva', te: 'సేవల వివరాలు & రుసుములు' }}
          />
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {(
              [
                { id: 'All', label: { en: 'All Sevas', te: 'అన్ని సేవలు' } },
                { id: 'In-Person', label: { en: 'In-Person (Pratyaksha)', te: 'ప్రత్యక్ష సేవలు' } },
                { id: 'Remote', label: { en: 'Remote e-Seva (Paroksha)', te: 'పరోక్ష సేవ (₹1,116)' } },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSevaFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  sevaFilter === tab.id
                    ? 'bg-[#351018] text-[#C49A52]'
                    : 'bg-[#F4EBDD] text-[#29201B] border border-[#74502F]/30 hover:border-[#C49A52]'
                } ${lang === 'te' ? 'font-telugu' : ''}`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSevas.map((seva) => (
              <article key={seva.id} className="heritage-card bg-[#F4EBDD] overflow-hidden flex flex-col justify-between">
                <div>
                  <img
                    src={seva.image}
                    alt={t(seva.title)}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-6 space-y-2">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#D58A36]">
                      {t(seva.category)}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#351018]">
                      {seva.title.en}
                    </h3>
                    <p className="font-telugu text-sm text-[#521B25]">{seva.title.te}</p>
                    <p className={`text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(seva.description)}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-3 border-t border-[#74502F]/15 space-y-2.5 bg-[#EAE0D0]/40">
                  <p className="text-xs font-semibold text-[#351018]">{t(seva.rate)}</p>
                  <p className="text-xs text-[#76685A]">{t(seva.timing)}</p>
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSeva(seva)}
                      className="text-xs font-semibold text-[#351018] hover:text-[#D58A36] underline cursor-pointer"
                    >
                      {t({ en: 'View Seva Details', te: 'పూర్తి వివరాలు' })}
                    </button>
                    <a
                      href={seva.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#521B25] hover:text-[#D58A36]"
                    >
                      <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sundial & Prasadam */}
      <section id="sundial" className="py-16 sm:py-24 bg-[#F4EBDD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {sundial && (
            <div className="heritage-card p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D58A36] mb-2">
                  <Sun className="w-4 h-4" />
                  <span>{t(sundial.subtitle)}</span>
                </div>
                <h3 className={`font-display text-2xl font-semibold text-[#351018] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(sundial.title)}
                </h3>
                <p className={`mt-2 text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(sundial.description)}
                </p>
                <SundialExplainer />
              </div>
              <img
                src={sundial.image}
                alt={t(sundial.title)}
                loading="lazy"
                className="w-full h-56 object-cover rounded-xl"
              />
            </div>
          )}

          {prasadam && (
            <div className="heritage-card p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D58A36] mb-2">
                  <Info className="w-4 h-4" />
                  <span>{t(prasadam.subtitle)}</span>
                </div>
                <h3 className={`font-display text-2xl font-semibold text-[#351018] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(prasadam.title)}
                </h3>
                <p className={`mt-2 text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(prasadam.description)}
                </p>
                <a
                  href={OFFICIAL_PORTALS.apTemplesBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#521B25] hover:text-[#D58A36]"
                >
                  <span>{t({ en: 'Prasadam & e-Seva Portal', te: 'ప్రసాదం & ఈ-సేవ పోర్టల్' })}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <img
                src={prasadam.image}
                alt={t(prasadam.title)}
                loading="lazy"
                className="w-full h-56 object-cover rounded-xl"
              />
            </div>
          )}
        </div>
      </section>

      {/* Pilgrim Facilities Directory */}
      <section className="py-16 bg-[#EAE0D0]/65 border-t border-[#74502F]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'ON-HILL PILGRIM SERVICES', te: 'భక్తుల సౌకర్యాలు' }}
            title={{ en: 'Temple Complex Facilities', te: 'ఆలయ ప్రాంగణ వసతులు & సేవా కేంద్రాలు' }}
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: { en: 'Prasadam & Vratham Counters', te: 'ప్రసాదం & వ్రత కౌంటర్లు' },
                detail: {
                  en: 'Dedicated hilltop counters issue Satyanarayana Swamy Vratham tickets and authentic Godhuma Ravva Prasadam.',
                  te: 'కొండపై ఉన్న ప్రత్యేక కౌంటర్లలో సత్యనారాయణ వ్రత టికెట్లు మరియు గోధుమ రవ్వ ప్రసాదం లభిస్తాయి.',
                },
              },
              {
                title: { en: 'Central Reservation Office (CRO)', te: 'సెంట్రల్ రిజర్వేషన్ ఆఫీస్ (CRO)' },
                detail: {
                  en: 'Coordinates hilltop cottages and guest house check-ins (Phone: 08868-239173).',
                  te: 'కొండపై ఉన్న అతిథి గృహాలు మరియు కాటేజీల కేటాయింపు కేంద్రం (ఫోన్: 08868-239173).',
                },
              },
              {
                title: { en: 'Ghat Road & Stone Steps Ascent', te: 'ఘాట్ రోడ్ & మెట్ల మార్గం' },
                detail: {
                  en: 'Pilgrims may ascend Ratnagiri Hill either via the scenic Ghat Road by vehicle or the traditional stone steps.',
                  te: 'భక్తులు వాహనాల ద్వారా ఘాట్ రోడ్ మార్గంలో లేదా సంప్రదాయ మెట్ల మార్గంలో కొండపైకి చేరుకోవచ్చు.',
                },
              },
              {
                title: { en: 'Annadanam & Official Offerings', te: 'అన్నదానం & అధికారిక కానుకలు' },
                detail: {
                  en: 'Sacred pilgrim meals (Annadanam) and official Devasthanam offerings are coordinated exclusively via annavaramdevasthanam.nic.in and aptemples.ap.gov.in.',
                  te: 'నిత్యాన్నదానం మరియు అధికారిక దేవస్థానం సేవలు కేవలం annavaramdevasthanam.nic.in మరియు aptemples.ap.gov.in ద్వారానే నిర్వహించబడతాయి.',
                },
              },
            ].map((fac) => (
              <div key={fac.title.en} className="heritage-card bg-[#F4EBDD] p-6 space-y-2">
                <h3 className={`font-display text-xl font-semibold text-[#351018] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(fac.title)}
                </h3>
                <p className={`text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(fac.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Seva Detail Modal */}
      <AnimatePresence>
        {activeSeva && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(activeSeva.title)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] bg-[#17100F]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveSeva(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#F4EBDD] border-2 border-[#C49A52] shadow-2xl overflow-hidden"
            >
              <div className="relative h-52">
                <img
                  src={activeSeva.image}
                  alt={t(activeSeva.title)}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveSeva(null)}
                  aria-label="Close seva details"
                  className="absolute top-3 right-3 p-2 rounded-full bg-[#351018]/90 text-[#F4EBDD] hover:text-[#C49A52] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7 space-y-3">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#D58A36]">
                  {t(activeSeva.category)}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#351018]">
                  {activeSeva.title.en}
                </h3>
                <p className="font-telugu text-base font-medium text-[#521B25]">
                  {activeSeva.title.te}
                </p>
                <p className={`text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(activeSeva.description)}
                </p>
                <div className="p-4 rounded-xl bg-[#EAE0D0] space-y-1.5 text-xs text-[#29201B]">
                  <p><strong>{t({ en: 'Verified Rate:', te: 'రుసుము:' })}</strong> {t(activeSeva.rate)}</p>
                  <p><strong>{t({ en: 'Schedule:', te: 'సమయం:' })}</strong> {t(activeSeva.timing)}</p>
                  <p className="flex items-center gap-1.5 text-[#74502F] pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Verified: {activeSeva.lastVerified} · Official Portal</span>
                  </p>
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSeva(null)}
                    className="px-4 py-2 rounded-full border border-[#74502F]/40 text-xs font-semibold text-[#351018] cursor-pointer"
                  >
                    {t({ en: 'Close', te: 'మూసివేయండి' })}
                  </button>
                  <a
                    href={activeSeva.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#351018] hover:bg-[#521B25] text-[#F4EBDD] text-xs font-semibold"
                  >
                    <span>{t({ en: 'Proceed to Official Portal', te: 'అధికారిక పోర్టల్‌కు వెళ్ళండి' })}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C49A52]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
