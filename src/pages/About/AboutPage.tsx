import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { OFFICIAL_HISTORY_SECTIONS } from '../../data/officialHistory';
import { OFFICIAL_ABOUT_SOURCE } from '../../data/devasthanamServices';
import { ARCHITECTURE_FEATURES, RATNAGIRI_STORY, TEMPLE_INTRO } from '../../data/temple';

const COMPLEX_ZONES = [
  {
    id: 'garbhalaya',
    label: { en: 'Upper Garbhalaya', te: 'పై అంతస్తు గర్భాలయం' },
    level: { en: 'Upper Level · Center of Chariot', te: 'పై అంతస్తు · రథ మధ్యభాగం' },
    detail: {
      en: 'Houses the Trimurtyatmaka idol of Sri Veera Venkata Satyanarayana Swamy alongside Goddess Anantha Lakshmi Satyavati Ammavaru and Lord Shiva.',
      te: 'శ్రీ వీర వేంకట సత్యనారాయణ స్వామి, అనంతలక్ష్మీ సత్యవతి అమ్మవారు మరియు పరమశివుని త్రిమూర్త్యాత్మక గర్భాలయం.',
    },
    image: '/images/temple/sanctum-deities.webp',
  },
  {
    id: 'yantralayam',
    label: { en: 'Lower Yantralayam', te: 'క్రింది యంత్రాలయం' },
    level: { en: 'Ground Level · Beneath Sanctum', te: 'క్రింది అంతస్తు · గర్భాలయ దిగువ భాగం' },
    detail: {
      en: 'Enshrines the Srimathripathvibhutiti Vykunta Maha Narayana Yantra flanked by the Panchayatana deities: Ganapathi, Surya, Bala Tripurasundari, Satyanarayana Swamy, and Maheshwara.',
      te: 'శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం మరియు పంచాయతన దేవతలు కొలువైన పవిత్ర యంత్రాలయం.',
    },
    image: '/images/temple/east-gopuram-02.webp',
  },
  {
    id: 'vana-durga',
    label: { en: 'Sri Vana Durga Ammavari Shrine', te: 'శ్రీ వనదుర్గా అమ్మవారి ఆలయం' },
    level: { en: 'Ratnagiri Precinct · Associated Shrine', te: 'రత్నగిరి ప్రాంగణం · అనుబంధ ఆలయం' },
    detail: {
      en: 'Dedicated to Goddess Vana Durga Ammavaru within the Ratnagiri temple complex, revered by pilgrims alongside the main Trimurtyatmaka sanctum and especially celebrated during Sarannavarathrulu.',
      te: 'రత్నగిరి క్షేత్ర ప్రాంగణంలో కొలువైన శ్రీ వనదుర్గా అమ్మవారి సన్నిధి; శరన్నవరాత్రులలో విశేష పూజలు నిర్వహించబడతాయి.',
    },
    image: '/images/temple/vana-durga-temple.webp',
  },
  {
    id: 'sundial-zone',
    label: { en: '1943 Sundial Courtyard', te: '1943 నీడ గడియారం ప్రాంగణం' },
    level: { en: 'Open Courtyard · Solar Alignment', te: 'బహిరంగ ప్రాంగణం · సూర్య అమరిక' },
    detail: {
      en: 'Calibrated marble Sundial (Needa Gadiyaram) refined around 1943, measuring solar time from sunrise to sunset across carved hour markings.',
      te: 'సూర్యుని నీడ ఆధారంగా సమయాన్ని సూచించే చారిత్రక పాలరాతి నీడ గడియారం (1943లో శుద్ధీకరించబడినది).',
    },
    image: '/images/temple/annavaram-sundial.webp',
  },
  {
    id: 'pampa-foothills',
    label: { en: 'Pampa River Foothills', te: 'పంపా నది తీరం' },
    level: { en: 'Foothills of Ratnagiri (~300 ft below)', te: 'రత్నగిరి కొండ పాదాల వద్ద' },
    detail: {
      en: 'The sacred Pampa River and reservoir embrace the base of Ratnagiri Hill, hosting ritual snanam and the illuminated Kartika Hamsa Vahanam Teppotsavam.',
      te: 'రత్నగిరి కొండ పాదాల చెంత ప్రవహించే పంపా నది; కార్తీక మాసంలో హంసవాహన తెప్పోత్సవ వేదిక.',
    },
    image: '/images/temple/pampa-dam-view.webp',
  },
];

export const AboutPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [activeZoneId, setActiveZoneId] = useState(COMPLEX_ZONES[0].id);
  const activeZone = COMPLEX_ZONES.find((z) => z.id === activeZoneId) ?? COMPLEX_ZONES[0];

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'HERITAGE & STHALA PURANA', te: 'ఆలయ చరిత్ర & స్థల పురాణం' }}
        title={{ en: 'About Annavaram Devasthanam', te: 'అన్నవరం దేవస్థానం విశేషాలు' }}
        subtitle={{
          en: 'Discover the sacred 1891 origin, Trimurtyatmaka sanctum, chariot architecture, and Ratnagiri Hill heritage.',
          te: '1891 నాటి ఆవిర్భావ గాథ, త్రిమూర్త్యాత్మక గర్భాలయం, రథాకృతి నిర్మాణం మరియు రత్నగిరి వైభవం.',
        }}
        breadcrumb={{ en: 'About the Temple', te: 'ఆలయ విశేషాలు',
  hi: 'मंदिर का परिचय' }}
        image="/images/official/history.webp"
      />

      {/* Quick Jump Table of Contents */}
      <nav aria-label="About Page Sections" className="bg-[#FBF7F0] border-b border-[#2E0B14]/25 py-3 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold">
          {[
            { href: '#history', label: { en: 'Sthala Purana', te: 'స్థల పురాణం' } },
            { href: '#complex', label: { en: 'Complex Explorer', te: 'ఆలయ విభాగాలు' } },
            { href: '#architecture', label: { en: 'Chariot & Sundial', te: 'శిల్పకళ & నీడ గడియారం' } },
            { href: '#timeline', label: { en: '1891–Present Timeline', te: 'చారిత్రక క్రమం' } },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3.5 py-1.5 rounded-md bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/25 hover:border-[#F5A623] hover:text-[#2E0B14] transition-colors ${
                lang === 'te' ? 'font-telugu' : ''
              }`}
            >
              {t(item.label)}
            </a>
          ))}
        </div>
      </nav>

      {/* Spiritual Significance */}
      <section id="history" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <img loading="lazy" decoding="async"
              src="/images/brand/seal-clean-512.webp"
              alt="Seal of Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam"
              className="w-[110px] h-auto"
            />
            <SectionHeading
              eyebrow={TEMPLE_INTRO.eyebrow}
              title={TEMPLE_INTRO.heading}
              align="left"
            />
            <div className={`space-y-4 text-[#2E0B14]/90 editorial-prose ${lang === 'te' ? 'font-telugu' : ''}`}>
              {TEMPLE_INTRO.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
              <p>{t(RATNAGIRI_STORY.pampaNote)}</p>
            </div>
            <figure className="flex items-center gap-3 pt-2">
              <img loading="lazy" decoding="async"
                src="/images/brand/garuda-namaste.webp"
                alt=""
                aria-hidden="true"
                className="w-14 sm:w-16 h-auto shrink-0"
              />
              <figcaption className="text-xs text-[#2E0B14]/70">
                {t({ en: 'Garuda in namaste, the vahana of Lord Vishnu', te: 'నమస్కార భంగిమలో గరుత్మంతుడు' })}
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img loading="lazy" decoding="async"
              src="/images/temple/sanctum-deities.webp"
              alt="Sanctum Deities of Annavaram"
              className="rounded-lg col-span-2 h-72 w-full object-cover border border-[#F5A623]/40 shadow-lg"
            />
            <img
              src="/images/temple/ratnagiri-hill-view.webp"
              alt="Ratnagiri Hill View"
              loading="lazy"
              className="rounded-lg h-44 w-full object-cover border border-[#2E0B14]/30"
            />
            <img
              src="/images/temple/hills-pampa-river.webp"
              alt="Pampa River Valley"
              loading="lazy"
              className="rounded-lg h-44 w-full object-cover border border-[#2E0B14]/30"
            />
          </div>
        </div>
      </section>

      {/* Legends and history, restated from the official temple history page */}
      <section id="legends" className="py-16 sm:py-20 bg-[#FBF7F0] border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            icon="conch"
            eyebrow={{ en: 'LEGENDS & HISTORY', te: 'స్థల పురాణం & చరిత్ర' }}
            title={{ en: 'Stories Behind the Temple', te: 'ఆలయం వెనుక కథలు' }}
            subtitle={{
              en: 'Summarised in our own words from the official temple history page. Many of these are traditions and beliefs, not dated records.',
              te: 'అధికారిక ఆలయ చరిత్ర పేజీ ఆధారంగా మా మాటల్లో సంక్షిప్తం. వీటిలో చాలావరకు సంప్రదాయ కథలు, నమ్మకాలు; తేదీలతో కూడిన రికార్డులు కాదు.',
            }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OFFICIAL_HISTORY_SECTIONS.map((s) => (
              <article key={s.id} className={`heritage-card p-6 space-y-3 ${s.id === 'vratha-katha' || s.id === 'temple-form' ? 'md:col-span-2' : ''}`}>
                <h3 className="font-display text-xl font-semibold text-[#2E0B14]">{t(s.title)}</h3>
                <div className={`space-y-3 text-sm text-[#2E0B14]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {s.body.map((p, i) => (
                    <p key={i}>{t(p)}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="text-xs text-[#2E0B14]/70">
            Source:{' '}
            <a href={OFFICIAL_ABOUT_SOURCE} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              annavaramdevasthanam.nic.in/Home/About
            </a>
            . This is an unofficial summary; read the official page for the full text.
          </p>
        </div>
      </section>

      {/* Interactive Ratnagiri Complex Explorer */}
      <section id="complex" className="py-16 sm:py-20 bg-[#FBF7F0]/80 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'INTERACTIVE TEMPLE COMPLEX', te: 'ఆలయ ప్రాంగణ దర్శిని' }}
            title={{ en: 'Explore the Sacred Zones of Ratnagiri', te: 'రత్నగిరి ఆలయ విభాగాలు' }}
            subtitle={{
              en: 'Select a verified shrine or landmark below to understand the two-tier chariot architecture and surroundings.',
              te: 'రెండు అంతస్తుల రథాకృతి ఆలయం మరియు పరిసరాలను తెలుసుకోవడానికి క్రింది విభాగాన్ని ఎంచుకోండి.',
            }}
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {COMPLEX_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setActiveZoneId(z.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[6px] ${
                  activeZoneId === z.id
                    ? 'bg-[#2E0B14] text-[#F5A623] shadow-md'
                    : 'bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/30 hover:border-[#F5A623]'
                } ${lang === 'te' ? 'font-telugu' : ''}`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{t(z.label)}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 heritage-card bg-[#FBF7F0] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 h-64 sm:h-80 lg:h-auto">
              <img loading="lazy" decoding="async"
                src={activeZone.image}
                alt={t(activeZone.label)}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-3">
              <h3 className={`font-display text-3xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t(activeZone.label)}
              </h3>
              <p className={`text-sm sm:text-base text-[#2E0B14]/75 leading-relaxed editorial-prose ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t(activeZone.detail)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Heritage Features */}
      <section id="architecture" className="pt-8 pb-0 sm:pt-14 sm:pb-0 bg-[#FBF7F0]/50 border-y border-[#2E0B14]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'SACRED ARCHITECTURE', te: 'ఆలయ శిల్పకళ' }}
            title={{ en: 'Cosmic Chariot, Gopuram & Sundial', te: 'రథాకృతి ఆలయం, రాజగోపురం & నీడ గడియారం' }}
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARCHITECTURE_FEATURES.map((feat) => (
              <article key={feat.id} className="heritage-card bg-[#FBF7F0] overflow-hidden">
                <img
                  src={feat.image}
                  alt={t(feat.title)}
                  loading="lazy"
                  className="w-full h-60 object-cover"
                />
                <div className="p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F5A623]">
                    {t(feat.subtitle)}
                  </p>
                  <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(feat.title)}
                  </h3>
                  <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(feat.description)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section id="timeline" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#2E0B14] text-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'CHRONICLE OF RATNAGIRI', te: 'కాలక్రమం' }}
            title={{ en: 'Historical & Spiritual Milestones', te: 'రత్నగిరి చారిత్రక మైలురాళ్ళు' }}
            dark
          />
          <div className="mt-12 space-y-6">
            {RATNAGIRI_STORY.timeline.map((item) => (
              <div
                key={item.year}
                className="rounded-lg bg-[#2E0B14]/60 border border-[#F5A623]/35 p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start"
              >
                <span className="shrink-0 px-4 py-1.5 rounded-md bg-[#F5A623] text-[#2E0B14] font-bold text-xs tracking-wider">
                  {item.year}
                </span>
                <div>
                  <h3 className={`font-display text-2xl font-semibold text-[#FBF7F0] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(item.title)}
                  </h3>
                  <p className={`mt-2 text-sm text-[#FBF7F0]/85 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(item.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/darshan-sevas"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F5A623] text-[#2E0B14] text-sm font-semibold"
            >
              <span>{t({ en: 'Explore Darshan & Sevas', te: 'దర్శనం & సేవలు చూడండి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/stay-guide"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/40 text-sm font-semibold"
            >
              <span>{t({ en: 'Plan Your Visit', te: 'యాత్రా మార్గదర్శి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
