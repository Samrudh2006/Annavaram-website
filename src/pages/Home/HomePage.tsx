import { teLabel } from '../../data/teLabels';
import { TodayDarshanCard } from '../../components/Calendar/TodayDarshanCard';
import { IllustrativeVideo } from '../../components/Media/IllustrativeVideo';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  Hotel,
  MapPin,
  PlayCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  Train,
} from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { CinematicHero } from '../../components/Hero/CinematicHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { AnnouncementBand } from '../../components/Announcement/AnnouncementBand';
import { LightboxModal } from '../../components/Gallery/LightboxModal';

import { RATNAGIRI_STORY, TEMPLE_INTRO, VERIFIED_TEMPLE_STATS } from '../../data/temple';
import { StatCounter } from '../../components/Cards/StatCounter';
import { PilgrimQuickAccess } from '../../components/Navigation/PilgrimQuickAccess';
import { DARSHAN_OPTIONS } from '../../data/darshan';
import { SEVAS_LIST } from '../../data/sevas';
import { FESTIVALS_LIST } from '../../data/festivals';
import { DRESS_CODE_AND_ETIQUETTE, GUEST_HOUSES, TRAVEL_CONNECTIVITY } from '../../data/stayGuide';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '../../data/gallery';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import { HERITAGE_EASE, REVEAL_VIEWPORT } from '../../styles/motion';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const storyRef = useRef<HTMLDivElement>(null);
  const [galleryCategory, setGalleryCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !storyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, storyRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const filteredPhotos =
    galleryCategory === 'All'
      ? GALLERY_PHOTOS.slice(0, 8)
      : GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);

  const majorFestivals = FESTIVALS_LIST.filter((f) => f.highlight);
  const otherFestivals = FESTIVALS_LIST.filter((f) => !f.highlight);

  return (
    <main>
      {/* SECTION A: CINEMATIC HERO */}
      <CinematicHero />

      {/* SIGNATURE PILGRIM QUICK-ACCESS BAR */}
      <PilgrimQuickAccess />

      <div className="bg-[#FBF7F0] pt-6"><TodayDarshanCard /></div>

      {/* SECTION B: INTRODUCTION (SPLIT EDITORIAL LAYOUT) */}
      <section id="introduction" className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#F5A623]/50 shadow-[0_24px_60px_-15px_rgba(53,16,24,0.28)] bg-[#2E0B14]">
                <img
                  src="/images/temple/sanctum-deities.webp"
                  alt="Sri Veera Venkata Satyanarayana Swamy, Anantha Lakshmi Satyavati Ammavaru, and Lord Shiva"
                  className="w-full h-auto object-cover"
                />
              </div>
              <img
                src="/images/brand/surya-emblem.webp"
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-8 -right-6 w-24 h-24 object-contain drop-shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-5"
            >
              <SectionHeading
                eyebrow={TEMPLE_INTRO.eyebrow}
                title={TEMPLE_INTRO.heading}
                align="left"
              />
              <div className={`space-y-4 text-[#2E0B14]/90 editorial-prose text-base ${lang === 'te' ? 'font-telugu' : ''}`}>
                {TEMPLE_INTRO.paragraphs.map((p, idx) => (
                  <p key={idx}>{t(p)}</p>
                ))}
              </div>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold transition-colors"
                >
                  <span>{t({ en: 'Read Full Sacred History', te: 'పూర్తి చరిత్ర చదవండి' })}</span>
                  <ArrowRight className="w-4 h-4 text-[#F5A623]" />
                </Link>
                <Link
                  to="/darshan-sevas"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E0B14] hover:text-[#F5A623] transition-colors"
                >
                  <span>{t({ en: 'View Daily Schedule', te: 'రోజువారీ వేళలు' })}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VERIFIED HERITAGE STATS STRIP */}
      <section aria-label="Verified Temple Milestones" className="bg-[#2E0B14] border-y border-[#F5A623]/30 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#F5A623]/20">
          {VERIFIED_TEMPLE_STATS.map((st) => (
            <StatCounter key={st.label.en} value={st.value} suffix={st.suffix} label={st.label} />
          ))}
        </div>
      </section>

      {/* SECTION C: RATNAGIRI STORY & HISTORICAL TIMELINE */}
      <section ref={storyRef} className="py-20 sm:py-28 bg-[#2E0B14] text-[#FBF7F0] relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            eyebrow={{ en: 'THE SACRED HILL & RIVER', te: 'రత్నగిరి & పంపా నది' }}
            title={RATNAGIRI_STORY.heading}
            subtitle={RATNAGIRI_STORY.lead}
            dark
          />

          {/* Hill & Pampa Photography Pair */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#F5A623]/35 group">
              <img
                src="/images/temple/temple-panorama.webp"
                alt="Ratnagiri Hilltop Temple Panorama"
                loading="lazy"
                className="w-full h-72 sm:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="p-5 bg-[#2E0B14]/95 border-t border-[#F5A623]/25">
                <h3 className={`font-display text-xl text-[#F5A623] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t({ en: 'Ratnagiri Hill (~300 ft Elevation)', te: 'రత్నగిరి కొండ (~300 అడుగుల ఎత్తు)' })}
                </h3>
                <p className={`text-sm text-[#FBF7F0]/80 mt-1 ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t({
                    en: 'Consecrated in 1891 as a cosmic chariot temple overlooking the Eastern Ghats.',
                    te: '1891లో ప్రతిష్ఠించబడిన దివ్య రథాకృతి ఆలయ శిఖరం.',
                  })}
                </p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-[#F5A623]/35 group">
              <img
                src="/images/temple/pampa-dam-view.webp"
                alt="Pampa River Reservoir viewed from Ratnagiri Hill"
                loading="lazy"
                className="w-full h-72 sm:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="p-5 bg-[#2E0B14]/95 border-t border-[#F5A623]/25">
                <h3 className={`font-display text-xl text-[#F5A623] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t({ en: 'Sacred Pampa River', te: 'పవిత్ర పంపా నది' })}
                </h3>
                <p className={`text-sm text-[#FBF7F0]/80 mt-1 ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(RATNAGIRI_STORY.pampaNote)}
                </p>
              </div>
            </div>
          </div>

          {/* Historical Timeline */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RATNAGIRI_STORY.timeline.map((item) => (
              <div
                key={item.year}
                className="timeline-card rounded-2xl bg-[#2E0B14]/55 border border-[#F5A623]/30 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F5A623] text-[#2E0B14] text-xs font-bold tracking-wider mb-3">
                    {item.year}
                  </span>
                  <h3 className={`font-display text-xl font-semibold text-[#FBF7F0] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(item.title)}
                  </h3>
                  <p className={`mt-2.5 text-sm text-[#FBF7F0]/80 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(item.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: DARSHAN COMPARISON (ASYMMETRIC EDITORIAL LAYOUT) */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'VERIFIED DARSHAN PATHWAYS', te: 'దర్శన విధానాలు' }}
            title={{ en: 'Sacred Darshan & Timings', te: 'స్వామివారి దర్శన వేళలు & వివరములు' }}
            subtitle={{
              en: 'Temple hours: 3:30 AM to 9:00 PM daily. Choose your darshan queue and confirm live slots on the official portal.',
              te: 'ప్రతిరోజూ ఉదయం 3:30 నుండి రాత్రి 9:00 వరకు ఆలయం తెరిచి ఉంటుంది. అధికారిక పోర్టల్ ద్వారా వివరాలు నిర్ధారించుకోండి.',
            }}
          />

          {/* Featured Primary Darshan (Horizontal Editorial Split) */}
          {DARSHAN_OPTIONS[0] && (
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.65, ease: HERITAGE_EASE }}
              className="mt-12 heritage-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 relative min-h-[260px]">
                <img
                  src={DARSHAN_OPTIONS[0].image}
                  alt={t(DARSHAN_OPTIONS[0].name)}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#2E0B14]/90 text-[#F5A623] border border-[#F5A623]/40">
                  {t(DARSHAN_OPTIONS[0].badge)}
                </span>
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`font-display text-3xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(DARSHAN_OPTIONS[0].name)}
                    </h3>
                    <span className="px-3.5 py-1 rounded-full bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
                      {t(DARSHAN_OPTIONS[0].rate)}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs sm:text-sm text-[#2E0B14] font-medium">
                    <Clock className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                    <span className={lang === 'te' ? 'font-telugu' : ''}>{t(DARSHAN_OPTIONS[0].timings)}</span>
                  </div>
                  <p className={`text-sm sm:text-base text-[#2E0B14]/75 leading-relaxed editorial-prose ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(DARSHAN_OPTIONS[0].description)}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#2E0B14]/20 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/darshan-sevas"
                    className="text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623] transition-colors"
                  >
                    {t({ en: 'View Complete Daily Schedule →', te: 'పూర్తి రోజువారీ వేళలు చూడండి →' })}
                  </Link>
                  <a
                    href={DARSHAN_OPTIONS[0].bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                  >
                    <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                    <ExternalLink className="w-3 h-3 text-[#F5A623]" />
                  </a>
                </div>
              </div>
            </motion.article>
          )}

          {/* Secondary Darshan Pair */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-7">
            {DARSHAN_OPTIONS.slice(1).map((opt) => (
              <article key={opt.id} className="heritage-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={opt.image}
                      alt={t(opt.name)}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#2E0B14]/90 text-[#F5A623] border border-[#F5A623]/40">
                      {t(opt.badge)}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(opt.name)}
                    </h3>
                    <div className="flex items-start gap-2 text-xs text-[#2E0B14] font-medium">
                      <Clock className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                      <span className={lang === 'te' ? 'font-telugu' : ''}>{t(opt.timings)}</span>
                    </div>
                    <p className="inline-block px-3 py-1 rounded-lg bg-[#2E0B14]/10 text-[#2E0B14] text-xs font-semibold">
                      {t(opt.rate)}
                    </p>
                    <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(opt.description)}
                    </p>
                    {opt.rateNote && (
                      <p className="text-[11px] text-[#2E0B14] italic leading-snug">
                        {t(opt.rateNote)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#2E0B14]/15">
                  <Link
                    to="/darshan-sevas"
                    className="text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623] transition-colors"
                  >
                    {t({ en: 'Full Schedule →', te: 'పూర్తి వివరాలు →' })}
                  </Link>
                  <a
                    href={opt.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                  >
                    <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                    <ExternalLink className="w-3 h-3 text-[#F5A623]" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: SACRED SEVAS CAROUSEL */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]/70 border-y border-[#2E0B14]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow={{ en: 'VRATHAMS & VEDIC RITUALS', te: 'పవిత్ర సేవలు & వ్రతాలు' }}
              title={{ en: 'Sacred Sevas at Ratnagiri', te: 'రత్నగిరిపై నిర్వహించే ముఖ్య సేవలు' }}
              align="left"
            />
            <Link
              to="/darshan-sevas#sevas"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E0B14] hover:text-[#F5A623] shrink-0"
            >
              <span>{t({ en: 'Explore All Sevas & Prasadam', te: 'అన్ని సేవలు చూడండి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={reducedMotion ? false : { delay: 5500, disableOnInteraction: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {SEVAS_LIST.map((seva) => (
              <SwiperSlide key={seva.id} className="h-auto">
                <article className="heritage-card bg-[#FBF7F0] h-full flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={seva.image}
                        alt={t(seva.title)}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#2E0B14]/90 text-[#F5A623]">
                        {t(seva.category)}
                      </span>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <h3 className="font-display text-xl font-semibold text-[#2E0B14]">
                        {seva.title.en}
                      </h3>
                      <p className="font-telugu text-sm font-medium text-[#2E0B14]">
                        {seva.title.te}
                      </p>
                      <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                        {t(seva.description)}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-3 border-t border-[#2E0B14]/15 space-y-2 bg-[#FBF7F0]/45">
                    <p className="text-xs font-semibold text-[#2E0B14]">
                      {t({ en: 'Rate:', te: 'రుసుము:' })} {t(seva.rate)}
                    </p>
                    <p className="text-xs text-[#2E0B14]/75">
                      {t({ en: 'Timing:', te: 'సమయం:' })} {t(seva.timing)}
                    </p>
                    <a
                      href={seva.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                    >
                      <span>{t({ en: 'Book via Official Portal', te: 'అధికారిక పోర్టల్‌లో బుక్ చేయండి' })}</span>
                      <ExternalLink className="w-3 h-3 text-[#F5A623]" />
                    </a>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* SECTION F: FESTIVALS SHOWCASE */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'UTSAVAMS & SACRED CALENDAR', te: 'వార్షిక ఉత్సవాలు' }}
            title={{ en: 'Grand Festivals of Annavaram', te: 'అన్నవరం క్షేత్ర మహోత్సవాలు' }}
            subtitle={{
              en: 'From the five-day Vaishakha Kalyana Mahotsavam to the illuminated Pampa Teppotsavam in Kartika Masam.',
              te: 'వైశాఖ కల్యాణ మహోత్సవాల నుండి కార్తీక మాస పంపా నది తెప్పోత్సవం వరకు.',
            }}
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
            {majorFestivals.map((fest) => (
              <article
                key={fest.id}
                className="relative rounded-2xl overflow-hidden bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/40 group min-h-[340px] flex items-end"
              >
                <img
                  src={fest.image}
                  alt={t(fest.name)}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E0B14] via-[#2E0B14]/65 to-transparent" />
                <div className="relative z-10 p-6 sm:p-8 space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5A623]">
                    <Calendar className="w-3.5 h-3.5" />
                    {t(fest.lunarTiming)}
                  </span>
                  <h3 className={`font-display text-2xl sm:text-3xl font-semibold ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(fest.name)}
                  </h3>
                  <p className={`text-sm text-[#FBF7F0]/85 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(fest.description)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Editorial Lunar Calendar List (No Repetitive Boxes) */}
          <div className="mt-10 rounded-2xl border border-[#2E0B14]/30 bg-[#FBF7F0]/55 divide-y divide-[#2E0B14]/20">
            {otherFestivals.map((fest) => (
              <div
                key={fest.id}
                className="p-5 sm:px-7 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-[#FBF7F0]/90 transition-colors"
              >
                <div className="md:w-1/4 shrink-0">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#2E0B14]/10 text-[11px] font-semibold uppercase tracking-wider text-[#2E0B14]">
                    {t(fest.lunarTiming)}
                  </span>
                </div>
                <h4 className={`md:w-1/3 font-display text-xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu text-lg' : ''}`}>
                  {t(fest.name)}
                </h4>
                <p className={`md:w-5/12 text-xs sm:text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(fest.description)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/festivals"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold transition-colors"
            >
              <span>{t({ en: 'Open Full Festival Calendar & Archive', te: 'పూర్తి ఉత్సవ క్యాలెండర్ చూడండి' })}</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION G: PILGRIM EXPERIENCE SPLIT */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]/65 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={{ en: 'PILGRIM HOSPITALITY & TRAVEL', te: 'యాత్రికుల వసతి & ప్రయాణం' }}
                title={{ en: 'Plan Your Pilgrimage to Ratnagiri', te: 'రత్నగిరి యాత్రా మార్గదర్శి' }}
                align="left"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="heritage-card bg-[#FBF7F0] p-4 space-y-1.5">
                  <Hotel className="w-5 h-5 text-[#F5A623]" />
                  <h3 className="font-display text-lg font-semibold text-[#2E0B14]">
                    {t({ en: 'Hilltop Accommodation', te: 'కొండపై వసతి' })}
                  </h3>
                  <p className="text-xs text-[#2E0B14]/75">
                    {GUEST_HOUSES.map((g) => t(g.name)).join(' · ')}
                  </p>
                </div>
                <div className="heritage-card bg-[#FBF7F0] p-4 space-y-1.5">
                  <Train className="w-5 h-5 text-[#F5A623]" />
                  <h3 className="font-display text-lg font-semibold text-[#2E0B14]">
                    {t({ en: 'Rail, Air & NH-16', te: 'రైలు, విమాన & రోడ్డు మార్గాలు' })}
                  </h3>
                  <p className="text-xs text-[#2E0B14]/75">
                    {TRAVEL_CONNECTIVITY.map((tr) => `${t(tr.title)} (${tr.distance})`).join(' · ')}
                  </p>
                </div>
              </div>
              <div className="heritage-card bg-[#FBF7F0] p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2E0B14]">
                  <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
                  <span>{t({ en: 'Dress Code & Sanctum Etiquette', te: 'వస్త్రధారణ & ఆలయ నియమాలు' })}</span>
                </div>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(DRESS_CODE_AND_ETIQUETTE.dressCode)}
                </p>
              </div>
              <Link
                to="/stay-guide"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold transition-colors"
              >
                <Compass className="w-4 h-4 text-[#F5A623]" />
                <span>{t({ en: 'Interactive Map & Stay Guide', te: 'మ్యాప్ & పూర్తి వసతి వివరాలు' })}</span>
              </Link>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src="/images/temple/temple-steps.webp"
                alt="Traditional stone steps climbing Ratnagiri Hill"
                loading="lazy"
                className="rounded-2xl h-72 sm:h-88 w-full object-cover border border-[#2E0B14]/30 shadow-lg"
              />
              <img
                src="/images/temple/entrance-arch.webp"
                alt="Annavaram Temple Entrance Arch"
                loading="lazy"
                className="rounded-2xl h-72 sm:h-88 w-full object-cover border border-[#2E0B14]/30 shadow-lg mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION H: EDITORIAL PHOTOGRAPHY GALLERY */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'AUTHENTIC VISUAL ARCHIVE', te: 'సజీవ దృశ్య మాలిక' }}
            title={{ en: 'Sacred Spaces of Annavaram', te: 'అన్నవరం క్షేత్ర చిత్రమాలిక' }}
            subtitle={{
              en: 'Authentic photography of Ratnagiri’s architecture, Pampa River, and devotional heritage.',
              te: 'రత్నగిరి ఆలయ శిల్పకళ, పంపానది మరియు క్షేత్ర పరిసరాల అసలైన ఛాయాచిత్రాలు.',
            }}
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  galleryCategory === cat
                    ? 'bg-[#2E0B14] text-[#F5A623]'
                    : 'bg-[#FBF7F0] text-[#2E0B14] hover:bg-[#2E0B14]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[230px]">
            {filteredPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative rounded-2xl overflow-hidden border border-[#2E0B14]/25 bg-[#2E0B14] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                  idx === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
              >
                <img
                  src={photo.src}
                  alt={t(photo.title)}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E0B14]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-[#FBF7F0]">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5A623]">
                    {teLabel(photo.category, lang)}
                  </span>
                  <p
                    className={`font-display font-semibold leading-snug ${
                      idx === 0 ? 'text-xl sm:text-2xl' : 'text-base'
                    } ${lang === 'te' ? 'font-telugu' : ''}`}
                  >
                    {t(photo.title)}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E0B14] hover:text-[#F5A623]"
            >
              <span>{t({ en: 'View Full Masonry & Video Archive', te: 'పూర్తి చిత్ర & వీడియో ఆర్కైవ్ చూడండి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION I: WATCH LIVE (HONEST STATE) */}
      <section className="py-20 bg-[#2E0B14] text-[#FBF7F0] border-y border-[#F5A623]/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2E0B14] border border-[#F5A623]/40 text-xs text-[#F5A623] font-semibold">
            <Radio className="w-3.5 h-3.5" />
            <span>{t({ en: 'OFFICIAL DEVASTHANAM BROADCASTS', te: 'అధికారిక ప్రత్యక్ష ప్రసారాలు' })}</span>
          </div>
          <h2 className={`font-display text-3xl sm:text-4xl font-semibold ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({ en: 'Watch Official Sevas & Utsavam Broadcasts', te: 'అధికారిక సేవలు & ఉత్సవ ప్రసారాలు' })}
          </h2>
          <p className={`text-sm sm:text-base text-[#FBF7F0]/75 max-w-2xl mx-auto leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({
              en: 'Live broadcasts depend on the active temple ritual schedule. Rather than embedding an unverified stream, we link directly to the verified official Annavaram Devasthanam YouTube channel and government portal.',
              te: 'ప్రత్యక్ష ప్రసారాలు ఆలయ ఉత్సవ వేళలపై ఆధారపడి ఉంటాయి. ధృవీకరించబడిన అధికారిక అన్నవరం దేవస్థానం యూట్యూబ్ ఛానల్ ద్వారా ప్రసారాలను వీక్షించవచ్చు.',
            })}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={OFFICIAL_PORTALS.youtubeLive}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5A623] hover:bg-[#F5A623] text-[#2E0B14] text-sm font-semibold transition-colors"
            >
              <PlayCircle className="w-4 h-4" />
              <span>{t({ en: 'Open @AnnavaramDevasthanamLive', te: 'అధికారిక యూట్యూబ్ ఛానల్' })}</span>
            </a>
            <a
              href={OFFICIAL_PORTALS.devasthanamHome}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/45 text-sm font-semibold transition-colors"
            >
              <span>{t({ en: 'Official Website', te: 'అధికారిక వెబ్‌సైట్' })}</span>
              <ExternalLink className="w-4 h-4 text-[#F5A623]" />
            </a>
          </div>
          <div className="mx-auto max-w-3xl pt-8">
            <IllustrativeVideo
              src="/media/lamps-illustrative.mp4"
              poster="/images/media/lamps-illustrative.webp"
              alt="Illustration of brass oil lamps and marigold garlands along a carved stone temple wall"
              caption="AI-made illustration of lamps and flowers at a temple wall. Not a photo of this temple."
            />
          </div>
        </div>
      </section>

      {/* SECTION J: ANNOUNCEMENTS */}
      <AnnouncementBand />

      {/* SECTION K: FINAL DEVOTIONAL CALL TO ACTION */}
      <section className="relative py-24 sm:py-32 bg-[#2E0B14] text-[#FBF7F0] overflow-hidden">
        <img
          src="/images/temple/sunset-ratnagiri.webp"
          alt="Sunset over Ratnagiri Temple"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70 brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E0B14]/90 via-[#2E0B14]/45 to-[#2E0B14]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center space-y-6">
          <img
            src="/images/brand/sacred-mandala.webp"
            alt=""
            aria-hidden="true"
            width={64}
            height={60}
            className="w-16 h-auto mx-auto opacity-85"
          />
          <p className="font-telugu text-xl sm:text-2xl text-[#F5A623]">
            సత్యం వద · ధర్మం చర · శ్రీ సత్యనారాయణాయ నమః
          </p>
          <p className="text-xs sm:text-sm italic text-[#FBF7F0]/75 max-w-xl mx-auto">
            {t({
              en: '“Satyam Vada · Dharmam Chara” — Speak the Truth, Walk in Dharma. Salutations to Lord Sri Veera Venkata Satyanarayana Swamy of Ratnagiri.',
              te: '“సత్యం వద · ధర్మం చర” — సత్యాన్ని పలకండి, ధర్మాన్ని ఆచరించండి. రత్నగిరి నివాసుడైన శ్రీ సత్యనారాయణ స్వామికి నమస్కారములు.',
            })}
          </p>
          <h2 className={`font-display text-3xl sm:text-5xl font-semibold ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({
              en: 'Begin Your Sacred Journey to Ratnagiri',
              te: 'రత్నగిరి దివ్య యాత్రను ప్రారంభించండి',
            })}
          </h2>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/darshan-sevas"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5A623] hover:bg-[#F5A623] text-[#2E0B14] font-semibold text-sm transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు' })}</span>
            </Link>
            <Link
              to="/stay-guide"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2E0B14]/90 hover:bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/50 font-semibold text-sm transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#F5A623]" />
              <span>{t({ en: 'Plan Stay & Travel', te: 'వసతి & ప్రయాణం' })}</span>
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={filteredPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </main>
  );
};
