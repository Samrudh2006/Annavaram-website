import { teLabel } from '../../data/teLabels';
import React, { useState } from 'react';
import { Clock, Info, ShieldCheck, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { SundialExplainer } from '../../components/Cards/SundialExplainer';
import { DAILY_TEMPLE_SCHEDULE, DARSHAN_OPTIONS } from '../../data/darshan';
import { SEVAS_LIST, type SevaItem } from '../../data/sevas';
import { ARCHITECTURE_FEATURES } from '../../data/temple';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from '../../data/officialLinks';
import {
  ANNADANAM_DONOR_TIERS,
  ANNADANAM_EXTRA_DETAILS,
  ANNADANAM_INFO,
  CHARITABLE_ACTIVITIES,
  COTTAGE_DONOR_CONDITIONS,
  COTTAGE_SCHEMES,
  OFFICIAL_BANK_ACCOUNTS,
  OFFICIAL_UPI_QRS,
  PAROKSHA_CONTACT,
  PAROKSHA_ONLINE_SERVICES,
  OFFICIAL_ONLINE_SERVICES_SOURCE,
  OFFICIAL_DONATIONS_SOURCE,
  PERMANENT_SCHEMES,
  SRI_GOKULAM_INFO,
  TRUST_BOARD_DETAILS,
} from '../../data/devasthanamServices';
import { useLiveStatus } from '../../lib/useSiteContent';
import { linkifyPhones, toTelHref } from '../../lib/phoneLink';

export const DarshanSevasPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [sevaFilter, setSevaFilter] = useState<'All' | 'In-Person' | 'Remote'>('All');
  const [activeSeva, setActiveSeva] = useState<SevaItem | null>(null);
  const liveStatus = useLiveStatus();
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
        breadcrumb={{ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు',
  hi: 'दर्शन एवं सेवाएं' }}
        image="/images/temple/east-gopuram-01.webp"
      />

      {/* Darshan Methods */}
      <section id="darshan" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'DARSHAN QUEUES', te: 'దర్శన పద్ధతులు' }}
            title={{ en: 'Sarva, Seegra, Pradakshina & Yantralayam Darshan', te: 'సర్వ, శీఘ్ర, ప్రదక్షిణ & యంత్రాలయ దర్శనం' }}
          />
          <div className="mt-6 rounded-2xl bg-[#2E0B14] text-[#FBF7F0] px-5 py-3.5 border border-[#F5A623]/40 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-[#F5A623] text-[#2E0B14] font-bold uppercase tracking-wider text-[10px]">
                {liveStatus.darshanStatus}
              </span>
              <span>Queue Wait: <strong>{liveStatus.queueWait}</strong></span>
              <span className="text-[#FBF7F0]/75">· {liveStatus.vrathamNextBatch}</span>
            </div>
            <span className="text-[#FBF7F0]/70">Updated: {liveStatus.updatedAt} ({liveStatus.updatedBy})</span>
          </div>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DARSHAN_OPTIONS.map((opt) => (
              <article key={opt.id} className="heritage-card p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
                    {t(opt.badge)}
                  </span>
                  <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(opt.name)}
                  </h3>
                  <p className="text-xs font-medium text-[#2E0B14] flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                    <span>{t(opt.timings)}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#2E0B14]">{t(opt.rate)}</p>
                  <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(opt.description)}
                  </p>
                  <p className="text-xs text-[#2E0B14]">{t(opt.accessDetails)}</p>
                  {opt.rateNote && (
                    <p className="text-[11px] text-[#2E0B14] bg-[#FBF7F0] p-2.5 rounded-lg">
                      {t(opt.rateNote)}
                    </p>
                  )}
                </div>
                <a
                  href={opt.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                >
                  <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                </a>
              </article>
            ))}
          </div>

          {/* Quick Comparison Table */}
          <div className="mt-12 overflow-x-auto rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0]/50">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#2E0B14] text-[#F5A623]">
                <tr>
                  <th className="p-4">{t({ en: 'Darshan Type', te: 'దర్శన రకం' })}</th>
                  <th className="p-4">{t({ en: 'Timings', te: 'సమయాలు' })}</th>
                  <th className="p-4">{t({ en: 'Verified Rate', te: 'రుసుము' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E0B14]/15">
                {DARSHAN_OPTIONS.map((opt) => (
                  <tr key={opt.id}>
                    <td className={`p-4 font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>{t(opt.name)}</td>
                    <td className={`p-4 text-[#2E0B14]/75 ${lang === 'te' ? 'font-telugu' : ''}`}>{t(opt.timings)}</td>
                    <td className="p-4 font-semibold text-[#2E0B14]">{t(opt.rate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Daily Ritual Schedule */}
      <section className="py-16 bg-[#2E0B14] text-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'DAILY TEMPLE CHRONICLE', te: 'నిత్య కైంకర్య వేళలు' }}
            title={{ en: 'Daily Ritual & Darshan Timings', te: 'రోజువారీ ఆలయ సమయ పట్టిక' }}
            dark
          />
          <div className="mt-10 rounded-lg border border-[#F5A623]/35 overflow-hidden bg-[#2E0B14]">
            <div className="divide-y divide-[#F5A623]/20">
              {DAILY_TEMPLE_SCHEDULE.map((row) => (
                <div
                  key={row.time}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-sm font-semibold text-[#F5A623] sm:w-48 shrink-0">
                    {row.time}
                  </span>
                  <span className={`font-display text-lg text-[#FBF7F0] flex-1 ${lang === 'te' ? 'font-telugu text-base' : ''}`}>
                    {t(row.ritual)}
                  </span>
                  <span className={`text-xs text-[#FBF7F0]/70 ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(row.notes)}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-[#FBF7F0]/65">
            {t({
              en: `Timings verified as of ${VERIFICATION_DATE}; festival days may have modified schedules.`,
              te: `${VERIFICATION_DATE} నాటికి ధృవీకరించబడిన వేళలు; ఉత్సవ దినాలలో మార్పులు ఉండవచ్చు.`,
            })}
          </p>
        </div>
      </section>

      {/* Sacred Sevas Grid */}
      <section id="sevas" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]/65">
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
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[8px] ${
                  sevaFilter === tab.id
                    ? 'bg-[#2E0B14] text-[#F5A623]'
                    : 'bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/30 hover:border-[#F5A623]'
                } ${lang === 'te' ? 'font-telugu' : ''}`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSevas.map((seva) => (
              <article key={seva.id} className="heritage-card bg-[#FBF7F0] overflow-hidden flex flex-col justify-between">
                <div>
                  <img
                    src={seva.image}
                    alt={t(seva.title)}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-6 space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      {seva.title.en}
                    </h3>
                    <p className="font-telugu text-sm text-[#2E0B14]">{seva.title.te}</p>
                    <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(seva.description)}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-3 border-t border-[#2E0B14]/15 space-y-2.5 bg-[#FBF7F0]/40">
                  <p className="text-xs font-semibold text-[#2E0B14]">{t(seva.rate)}</p>
                  <p className="text-xs text-[#2E0B14]/75">{t(seva.timing)}</p>
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSeva(seva)}
                      className="text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623] underline cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[14px]"
                    >
                      {t({ en: 'View Seva Details', te: 'పూర్తి వివరాలు' })}
                    </button>
                    <a
                      href={seva.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623]"
                    >
                      <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sundial & Prasadam */}
      <section id="sundial" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {sundial && (
            <div className="heritage-card p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F5A623] mb-2">
                  <Sun className="w-4 h-4" />
                  <span>{t(sundial.subtitle)}</span>
                </div>
                <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(sundial.title)}
                </h3>
                <p className={`mt-2 text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(sundial.description)}
                </p>
                <SundialExplainer />
              </div>
              <img
                src={sundial.image}
                alt={t(sundial.title)}
                loading="lazy"
                className="w-full h-56 object-cover rounded-lg"
              />
            </div>
          )}

          {prasadam && (
            <div className="heritage-card p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F5A623] mb-2">
                  <Info className="w-4 h-4" />
                  <span>{t(prasadam.subtitle)}</span>
                </div>
                <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(prasadam.title)}
                </h3>
                <p className={`mt-2 text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(prasadam.description)}
                </p>
                <a
                  href={OFFICIAL_PORTALS.apTemplesBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623]"
                >
                  <span>{t({ en: 'Prasadam & e-Seva Portal', te: 'ప్రసాదం & ఈ-సేవ పోర్టల్' })}</span>
                </a>
              </div>
              <img
                src={prasadam.image}
                alt={t(prasadam.title)}
                loading="lazy"
                className="w-full h-56 object-cover rounded-lg"
              />
            </div>
          )}
        </div>
      </section>

      {/* Pilgrim Facilities Directory */}
      <section className="py-16 bg-[#FBF7F0]/65 border-t border-[#2E0B14]/20">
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
                title: { en: 'Central Information Center (Call Center)', te: 'సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (కాల్ సెంటర్)' },
                detail: {
                  en: 'Coordinates hilltop cottages and guest house check-ins (Phone: +91-8868-239999).',
                  te: 'కొండపై ఉన్న అతిథి గృహాలు మరియు కాటేజీల కేటాయింపు కేంద్రం (ఫోన్: +91-8868-239999).',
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
              {
                title: { en: 'Kesakandana Shala & Lockers', te: 'కేశఖండన శాల & లాకర్లు' },
                detail: {
                  en: 'Dedicated hilltop Kesakandana Shala (tonsure hall · Supdt: 6301465351), luggage lockers for casual visitors, pilgrim canteen, and Satya Deva Free Dispensary.',
                  te: 'కొండపై కేశఖండన శాల (6301465351), సామాన్ల లాకర్లు, భక్తుల క్యాంటీన్ మరియు ఉచిత వైద్యశాల అందుబాటులో ఉన్నాయి.',
                },
              },
            ].map((fac) => (
              <div key={fac.title.en} className="heritage-card bg-[#FBF7F0] p-6 space-y-2">
                <h3 className={`font-display text-xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(fac.title)}
                </h3>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {linkifyPhones(t(fac.detail))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annadanam, Sri Gokulam, Permanent Schemes & Charitable Activities */}
      <section className="py-16 bg-[#FBF7F0] border-t border-[#2E0B14]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={{ en: 'DEVASTHANAM SEVA TRUSTS', te: 'అన్నదానం, గోకులం & శాశ్వత పథకాలు' }}
            title={{ en: 'Nitya Annadanam, Sri Gokulam & Charitable Works', te: 'నిత్యాన్నదానం, శ్రీ గోకులం & ధార్మిక సేవలు' }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="heritage-card overflow-hidden flex flex-col justify-between">
              <div>
                <img
                  src={ANNADANAM_INFO.image}
                  alt={t(ANNADANAM_INFO.trustName)}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
                <div className="grid grid-cols-3 gap-1 bg-[#2E0B14]/10 p-1">
                  {ANNADANAM_EXTRA_DETAILS.galleryImages.map((imgSrc, idx) => (
                    <img
                      key={imgSrc}
                      src={imgSrc}
                      alt={`Annadanam Hall ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-20 object-cover rounded"
                    />
                  ))}
                </div>
                <div className="p-6 space-y-3">
                  <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(ANNADANAM_INFO.trustName)}
                  </h3>
                  <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(ANNADANAM_INFO.description)}
                  </p>
                  <p className="text-xs text-[#2E0B14]/75">{ANNADANAM_EXTRA_DETAILS.fdrCorpus}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    {ANNADANAM_DONOR_TIERS.map((d) => (
                      <div key={d.sl} className="rounded-lg bg-[#2E0B14]/5 px-2.5 py-1.5">
                        <strong className="text-[#2E0B14] block">{d.tier}</strong>
                        <span className="text-[#2E0B14]/75">{d.amount}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-[#2E0B14]/80 space-y-1 pt-1">
                    <p>{ANNADANAM_EXTRA_DETAILS.annualMealNote}</p>
                    <p>
                      <strong>Pulihora & Dadhojanam:</strong> Patron (Saswata) Rs. 558 · Simple Rs. 58
                    </p>
                    <p className="font-semibold text-[#2E0B14]">{ANNADANAM_EXTRA_DETAILS.taxNote}</p>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-4">
                <a
                  href="https://www.annavaramdevasthanam.nic.in/SideMenu/Annadhanam?Length=18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14] underline hover:text-[#F5A623]"
                >
                  <span>{t({ en: 'Official Nitya Annadanam Page', te: 'నిత్యాన్నదానం అధికారిక పేజీ' })}</span>
                </a>
              </div>
            </article>

            <article className="heritage-card overflow-hidden flex flex-col justify-between">
              <div>
                <img
                  src={SRI_GOKULAM_INFO.image}
                  alt={t(SRI_GOKULAM_INFO.title)}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
                <div className="grid grid-cols-3 gap-1 bg-[#2E0B14]/10 p-1">
                  {SRI_GOKULAM_INFO.galleryImages.map((imgSrc, idx) => (
                    <img
                      key={imgSrc}
                      src={imgSrc}
                      alt={`Sri Gokulam ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-20 object-cover rounded"
                    />
                  ))}
                </div>
                <div className="p-6 space-y-2.5">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
                    Gopooja Ticket: {SRI_GOKULAM_INFO.gopoojaRate}
                  </span>
                  <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(SRI_GOKULAM_INFO.title)}
                  </h3>
                  <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(SRI_GOKULAM_INFO.description)}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-4">
                <a
                  href={SRI_GOKULAM_INFO.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14] underline hover:text-[#F5A623]"
                >
                  <span>{t({ en: 'Official Sri Gokulam Page', te: 'శ్రీ గోకులం అధికారిక పేజీ' })}</span>
                </a>
              </div>
            </article>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="heritage-card p-6 space-y-3">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'Permanent Endowment Schemes', te: 'శాశ్వత పథకాలు' })}
              </h3>
              <ul className="divide-y divide-[#2E0B14]/15 text-xs sm:text-sm">
                {PERMANENT_SCHEMES.map((s) => (
                  <li key={s.name.en} className="py-2.5 flex justify-between gap-4">
                    <span className="font-medium text-[#2E0B14]">{t(s.name)}</span>
                    <span className="font-semibold text-[#2E0B14] shrink-0">{s.amount}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="heritage-card p-6 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'Vidyadanam & Pranadanam (Charitable Activities)', te: 'విద్యాదానం & ప్రాణదానం' })}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#2E0B14]/80">
                {CHARITABLE_ACTIVITIES.map((ca) => (
                  <div key={ca.category.en} className="space-y-1.5">
                    <strong className="text-sm text-[#2E0B14] block">{t(ca.category)}</strong>
                    <ul className="list-disc pl-4 space-y-1">
                      {ca.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cottage Schemes & Trust Board */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="heritage-card p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                  {t({ en: 'Donor Cottage Schemes', te: 'దాతల కాటేజ్ పథకాలు' })}
                </h3>
                <a
                  href="https://www.annavaramdevasthanam.nic.in/SideMenu/PermanentScheme?Length=18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] underline"
                >
                  <span>NIC</span>
                </a>
              </div>
              <ul className="divide-y divide-[#2E0B14]/15 text-xs sm:text-sm">
                {COTTAGE_SCHEMES.map((cs) => (
                  <li key={cs.sl} className="py-2 flex justify-between gap-4">
                    <span className="font-medium text-[#2E0B14]">{cs.name} ({cs.periodicity})</span>
                    <span className="font-semibold text-[#2E0B14] shrink-0">{cs.amount}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#2E0B14]/75 leading-relaxed">{COTTAGE_DONOR_CONDITIONS.summary}</p>
              <p className="text-xs font-semibold text-[#2E0B14]">
                Enquiry: {COTTAGE_DONOR_CONDITIONS.phone} · Executive Engineer: {COTTAGE_DONOR_CONDITIONS.eeMobile}
              </p>
            </div>

            <div className="heritage-card p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                  {t({ en: 'Constitution of Trust Board', te: 'దేవస్థానం ట్రస్ట్ బోర్డు' })}
                </h3>
                <a
                  href={TRUST_BOARD_DETAILS.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] underline"
                >
                  <span>NIC</span>
                </a>
              </div>
              <p className="text-xs text-[#2E0B14]/75 leading-relaxed">{TRUST_BOARD_DETAILS.heading}</p>
              <div className="divide-y divide-[#2E0B14]/15 text-xs sm:text-sm">
                {TRUST_BOARD_DETAILS.members.map((m) => (
                  <div key={m.sl} className="py-2.5 flex justify-between gap-4">
                    <span className="font-semibold text-[#2E0B14]">{m.sl}. {m.name}</span>
                    <span className="text-[#2E0B14]/80 text-right">{teLabel(m.designation, lang)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Official Donation Bank Accounts, UPI QR Banner & Paroksha Guidance */}
          <div className="heritage-card p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'Official Donation Bank Accounts, UPI QRs & Paroksha Helpline', te: 'అధికారిక బ్యాంకు ఖాతాలు, UPI QR & పరోక్ష సేవ సహాయం' })}
              </h3>
              <span className="text-xs text-[#2E0B14]/75">
                Paroksha Queries: <a href={toTelHref(PAROKSHA_CONTACT.enquiryPhone)} className="font-semibold underline">{PAROKSHA_CONTACT.enquiryPhone}</a> · WhatsApp Gotram: <a href={toTelHref(PAROKSHA_CONTACT.whatsappGotramPhone)} className="font-semibold underline">{PAROKSHA_CONTACT.whatsappGotramPhone}</a>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <img
                src="/images/official/upi-qr-banner.webp"
                alt="Official Annavaram Devasthanam SBI UPI QR Codes (Gosamrakshana, e-Hundi, Nitya Annadanam)"
                width={1010}
                height={483}
                loading="lazy"
                className="w-full rounded-lg border border-[#2E0B14]/20 shadow-sm"
              />
              <div className="grid grid-cols-1 gap-3">
                {OFFICIAL_UPI_QRS.map((q) => (
                  <div key={q.upiId} className="rounded-lg border border-[#2E0B14]/20 bg-[#2E0B14]/5 p-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <strong className={`text-sm text-[#2E0B14] block ${lang === 'te' ? 'font-telugu' : ''}`}>
                        {t(q.title)}
                      </strong>
                      <span className="text-xs text-[#2E0B14]/75">Send details to WhatsApp: {q.whatsapp}</span>
                    </div>
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-[#2E0B14] text-[#F5A623]">
                      {q.upiId}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#2E0B14] text-[#F5A623]">
                  <tr>
                    <th className="p-3">Scheme</th>
                    <th className="p-3">Bank</th>
                    <th className="p-3">IFSC</th>
                    <th className="p-3">Account No.</th>
                    <th className="p-3">UPI / Portal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E0B14]/15">
                  {OFFICIAL_BANK_ACCOUNTS.map((b) => (
                    <tr key={`${b.scheme}-${b.accountNo}`}>
                      <td className="p-3 font-semibold text-[#2E0B14]">{b.scheme}</td>
                      <td className="p-3 text-[#2E0B14]/75">{b.bank}</td>
                      <td className="p-3 font-mono text-xs">{b.ifsc}</td>
                      <td className="p-3 font-mono text-xs">{b.accountNo}</td>
                      <td className="p-3 text-xs">
                        {b.upiOrUrl.startsWith('http') ? (
                          <a href={b.upiOrUrl} target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#2E0B14]">
                            aptemples.ap.gov.in
                          </a>
                        ) : (
                          <span className="font-mono font-semibold text-[#2E0B14]">{b.upiOrUrl}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2E0B14]/70">
              Source: <a href={OFFICIAL_DONATIONS_SOURCE} target="_blank" rel="noopener noreferrer" className="underline font-semibold">annavaramdevasthanam.nic.in/Home/Donations</a> and <a href={OFFICIAL_ONLINE_SERVICES_SOURCE} target="_blank" rel="noopener noreferrer" className="underline font-semibold">/Home/OnlineServices</a>. This site never collects payments. Last verified: {VERIFICATION_DATE}. Check every account number on the official page before you transfer.
            </p>
          </div>

          {/* Official Online Services (Paroksha Seva) */}
          <div className="heritage-card p-6 space-y-4 mt-8" id="online-services">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'Online Services (Paroksha Seva), as listed officially', te: 'ఆన్‌లైన్ సేవలు (పరోక్ష సేవ), అధికారిక జాబితా' })}
              </h3>
              <a href={OFFICIAL_PORTALS.apTemplesBooking} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold">
                {t({ en: 'Book on the official AP Temples portal', te: 'అధికారిక AP Temples పోర్టల్‌లో బుక్ చేయండి' })}
              </a>
            </div>
            <p className="text-xs sm:text-sm text-[#2E0B14]/80">
              {t({
                en: 'Register on the official portal and choose Paroksha Seva. Queries: +91-8519813124. To have the Vratham performed in your absence, the official page asks you to send your name, gotram, bank transaction details and address by WhatsApp to +91-9491249990.',
                te: 'అధికారిక పోర్టల్‌లో నమోదు చేసుకుని పరోక్ష సేవను ఎంచుకోండి. సందేహాలకు: +91-8519813124. భక్తులు లేకుండా వ్రతం జరిపించడానికి, పేరు, గోత్రం, బ్యాంకు లావాదేవీ వివరాలు, చిరునామాను వాట్సాప్ ద్వారా +91-9491249990 కు పంపాలని అధికారిక పేజీ సూచిస్తోంది.',
              })}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#2E0B14] text-[#F5A623]">
                  <tr>
                    <th className="p-3">#</th>
                    <th className="p-3">{t({ en: 'Seva', te: 'సేవ' })}</th>
                    <th className="p-3">{t({ en: 'Ticket (₹)', te: 'రుసుము (₹)' })}</th>
                    <th className="p-3">{t({ en: 'When', te: 'సమయం' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E0B14]/15">
                  {PAROKSHA_ONLINE_SERVICES.map((s) => (
                    <tr key={s.sl}>
                      <td className="p-3 text-[#2E0B14]/65">{s.sl}</td>
                      <td className="p-3 font-semibold text-[#2E0B14]">{s.name}</td>
                      <td className="p-3 font-semibold text-[#2E0B14]">₹{s.rateRs.toLocaleString('en-IN')}</td>
                      <td className="p-3 text-[#2E0B14]/75">{s.timing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2E0B14]/70">
              Source: <a href={OFFICIAL_ONLINE_SERVICES_SOURCE} target="_blank" rel="noopener noreferrer" className="underline font-semibold">annavaramdevasthanam.nic.in/Home/OnlineServices</a> (spelling "Nitya Kalanam" as on the official page). Bookings and payments happen only on the official portal, never on this site. Last verified: {VERIFICATION_DATE}.
            </p>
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
            className="fixed inset-0 z-[75] bg-[#2E0B14]/85 flex items-center justify-center p-4"
            onClick={() => setActiveSeva(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-lg bg-[#FBF7F0] border-2 border-[#F5A623] shadow-2xl overflow-hidden"
            >
              <div className="relative h-52">
                <img loading="lazy" decoding="async"
                  src={activeSeva.image}
                  alt={t(activeSeva.title)}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveSeva(null)}
                  aria-label="Close seva details"
                  className="absolute top-3 right-3 p-2 rounded-md bg-[#2E0B14]/90 text-[#FBF7F0] hover:text-[#F5A623] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7 space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                  {activeSeva.title.en}
                </h3>
                <p className="font-telugu text-base font-medium text-[#2E0B14]">
                  {activeSeva.title.te}
                </p>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(activeSeva.description)}
                </p>
                <div className="p-4 rounded-lg bg-[#FBF7F0] space-y-1.5 text-xs text-[#2E0B14]">
                  <p><strong>{t({ en: 'Verified Rate:', te: 'రుసుము:' })}</strong> {t(activeSeva.rate)}</p>
                  <p><strong>{t({ en: 'Schedule:', te: 'సమయం:' })}</strong> {t(activeSeva.timing)}</p>
                  <p className="flex items-center gap-1.5 text-[#2E0B14] pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Verified: {activeSeva.lastVerified} · Official Portal</span>
                  </p>
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSeva(null)}
                    className="px-4 py-2 rounded-md border border-[#2E0B14]/40 text-xs font-semibold text-[#2E0B14] cursor-pointer"
                  >
                    {t({ en: 'Close', te: 'మూసివేయండి' })}
                  </button>
                  <a
                    href={activeSeva.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold"
                  >
                    <span>{t({ en: 'Proceed to Official Portal', te: 'అధికారిక పోర్టల్‌కు వెళ్ళండి' })}</span>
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
