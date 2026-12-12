import { teLabel } from '../../data/teLabels';
import { TodayDarshanCard } from '../../components/Calendar/TodayDarshanCard';
import { IllustrativeVideo } from '../../components/Media/IllustrativeVideo';
import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';

const SevaSlider = lazy(() => import('./SevaSlider'));

// The carousel pulls in the swiper bundle, which costs about a second of main
// thread work and sits well below the fold. Mount it only when the reader gets
// close, with the same placeholder height so nothing moves.
const DeferredSevaSlider: React.FC = () => {
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near) return;
    const el = holder.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return (
    <div ref={holder}>
      {near ? (
        <Suspense fallback={<div className="h-96" aria-hidden="true" />}>
          <SevaSlider />
        </Suspense>
      ) : (
        <div className="h-96" aria-hidden="true" />
      )}
    </div>
  );
};
const FestivalStory = lazy(() => import('./FestivalStory'));
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  PlayCircle,
} from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { CinematicHero } from '../../components/Hero/CinematicHero';
import { RatnagiriStory } from '../../components/Hero/RatnagiriStory';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { TempleBell } from '../../components/Media/TempleBell';
import { AnnouncementBand } from '../../components/Announcement/AnnouncementBand';
const LightboxModal = lazy(() =>
  import('../../components/Gallery/LightboxModal').then((m) => ({ default: m.LightboxModal }))
);

import { RATNAGIRI_STORY, TEMPLE_INTRO, VERIFIED_TEMPLE_STATS } from '../../data/temple';
import { StatCounter } from '../../components/Cards/StatCounter';
import { PilgrimQuickAccess } from '../../components/Navigation/PilgrimQuickAccess';
import { DARSHAN_OPTIONS } from '../../data/darshan';
import { DRESS_CODE_AND_ETIQUETTE, GUEST_HOUSES, TRAVEL_CONNECTIVITY } from '../../data/stayGuide';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '../../data/gallery';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import { initCinematicReveals } from '../../lib/reveals';
import { respSet } from '../../lib/imageVariants';


export const HomePage: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const storyRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  // Stage C: cinematic reveals (skipped under reduced motion)
  useEffect(() => {
    if (reducedMotion || !mainRef.current) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    void initCinematicReveals(mainRef.current).then((c) => {
      if (cancelled) {
        c();
        return;
      }
      cleanup = c;
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reducedMotion]);
  const [galleryCategory, setGalleryCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredPhotos =
    galleryCategory === 'All'
      ? GALLERY_PHOTOS.slice(0, 8)
      : GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);


  return (
    <main ref={mainRef}>
      {/* SECTION A: CINEMATIC HERO */}
      <CinematicHero />

      {/* SIGNATURE PILGRIM QUICK-ACCESS BAR */}
      <PilgrimQuickAccess />

      <div className="bg-[#FBF7F0] pt-6"><TodayDarshanCard /></div>

      {/* STAGE B: PINNED RATNAGIRI SCROLL STORY */}
      <RatnagiriStory />

      {/* SECTION B: INTRODUCTION (SPLIT EDITORIAL LAYOUT) */}
      <section id="introduction" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-reveal="fade-up" className="lg:col-span-6 relative">
              <div data-reveal="fade" className="relative rounded-lg overflow-hidden border-2 border-[#F5A623]/50 shadow-[0_24px_60px_-15px_rgba(53,16,24,0.28)] bg-[#2E0B14]">
                <img loading="lazy" decoding="async"
                  src="/images/temple/sanctum-deities.webp"
                  srcSet={respSet("/images/temple/sanctum-deities.webp")}
                  sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
                  alt="Sri Veera Venkata Satyanarayana Swamy, Anantha Lakshmi Satyavati Ammavaru, and Lord Shiva"
                  className="w-full h-auto object-cover"
                />
              </div>
              <img loading="lazy" decoding="async"
                src="/images/brand/surya-emblem.webp"
                srcSet={respSet("/images/brand/surya-emblem.webp")}
                sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-8 -right-6 w-24 h-24 object-contain drop-shadow-lg"
              />
            </div>

            <div data-reveal="fade-up" className="lg:col-span-6 space-y-5">
              <SectionHeading
                icon="temple"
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
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold transition-colors"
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
            </div>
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
      <section ref={storyRef} className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#2E0B14] text-[#FBF7F0] relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            icon="conch"
            eyebrow={{ en: 'THE SACRED HILL & RIVER', te: 'రత్నగిరి & పంపా నది' }}
            title={RATNAGIRI_STORY.heading}
            subtitle={RATNAGIRI_STORY.lead}
            dark
          />

          {/* Stage D: subtle interactive 3D brass bell ornament (Ghanta) */}
          <TempleBell className="mx-auto mt-4 h-64 w-64 sm:h-72 sm:w-72" />

          {/* Hill & Pampa Photography Pair */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-lg overflow-hidden border border-[#F5A623]/35 group">
              <img
                src="/images/temple/temple-panorama.webp"
                srcSet={respSet("/images/temple/temple-panorama.webp")}
                sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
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

            <div className="relative rounded-lg overflow-hidden border border-[#F5A623]/35 group">
              <img
                src="/images/temple/pampa-dam-view.webp"
                srcSet={respSet("/images/temple/pampa-dam-view.webp")}
                sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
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
                data-reveal="fade-up"
                className="timeline-card rounded-lg bg-[#2E0B14]/55 border border-[#F5A623]/30 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-md bg-[#F5A623] text-[#2E0B14] text-xs font-bold tracking-wider mb-3">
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
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon="lamp"
            eyebrow={{ en: 'VERIFIED DARSHAN PATHWAYS', te: 'దర్శన విధానాలు' }}
            title={{ en: 'Sacred Darshan & Timings', te: 'స్వామివారి దర్శన వేళలు & వివరములు' }}
            subtitle={{
              en: 'Temple hours: 3:30 AM to 9:00 PM daily. Choose your darshan queue and confirm live slots on the official portal.',
              te: 'ప్రతిరోజూ ఉదయం 3:30 నుండి రాత్రి 9:00 వరకు ఆలయం తెరిచి ఉంటుంది. అధికారిక పోర్టల్ ద్వారా వివరాలు నిర్ధారించుకోండి.',
            }}
          />

          {/* Featured Primary Darshan (Horizontal Editorial Split) */}
          {DARSHAN_OPTIONS[0] && (
            <article
              data-reveal="fade-up"
              className="mt-12 heritage-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div data-reveal="clip" className="lg:col-span-5 relative min-h-[260px] overflow-hidden">
                <img
                  src={DARSHAN_OPTIONS[0].image}
                  alt={t(DARSHAN_OPTIONS[0].name)}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold absolute top-4 left-4">
                  {t(DARSHAN_OPTIONS[0].badge)}
                </span>
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`font-display text-3xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(DARSHAN_OPTIONS[0].name)}
                    </h3>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
                      {t(DARSHAN_OPTIONS[0].rate)}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs sm:text-sm text-[#2E0B14] font-medium">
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
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                  >
                    <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Darshan Pair */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-7">
            {DARSHAN_OPTIONS.slice(1).map((opt) => (
              <article key={opt.id} className="heritage-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div data-reveal="clip" className="relative h-52 overflow-hidden">
                    <img
                      src={opt.image}
                      srcSet={respSet(opt.image)}
sizes="(max-width: 640px) 92vw, 480px"
                      alt={t(opt.name)}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold absolute top-3 left-3">
                      {t(opt.badge)}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(opt.name)}
                    </h3>
                    <div className="flex items-start gap-2 text-xs text-[#2E0B14] font-medium">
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                  >
                    <span>{t({ en: 'Official Portal', te: 'అధికారిక పోర్టల్' })}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: SACRED SEVAS CAROUSEL */}
      <section id="sevas" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]/70 border-y border-[#2E0B14]/20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              icon="kalash"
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

          <DeferredSevaSlider />
        </div>
      </section>

      {/* Lotus divider between the sevas and festivals sections */}
      <div className="flex justify-center bg-[#FBF7F0] py-2" aria-hidden="true">
        <img loading="lazy" decoding="async"
          src="/images/brand/divider-lotus.webp"
          alt=""
          className="w-56 sm:w-80 h-auto opacity-90 pointer-events-none select-none"
        />
      </div>

      {/* SECTION F: FESTIVALS SHOWCASE */}
      {/* Extra bottom room on mobile keeps the archive button clear of the fixed Seva Mitra dock. */}
      <section className="relative overflow-hidden pt-8 pb-[11.5rem] sm:pt-14 bg-[#FBF7F0]">
        <img loading="lazy" decoding="async"
          src="/images/brand/mandala-gold.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 top-4 -translate-x-1/2 w-[340px] sm:w-[520px] h-auto opacity-[0.12]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon="bell"
            eyebrow={{ en: 'UTSAVAMS & SACRED CALENDAR', te: 'వార్షిక ఉత్సవాలు' }}
            title={{ en: 'Grand Festivals of Annavaram', te: 'అన్నవరం క్షేత్ర మహోత్సవాలు' }}
            subtitle={{
              en: 'From the five-day Vaishakha Kalyana Mahotsavam to the illuminated Pampa Teppotsavam in Kartika Masam.',
              te: 'వైశాఖ కల్యాణ మహోత్సవాల నుండి కార్తీక మాస పంపా నది తెప్పోత్సవం వరకు.',
            }}
          />

          <Suspense fallback={<div className="mt-12 h-[520px]" aria-hidden="true" />}>
            <FestivalStory />
          </Suspense>

          <div className="mt-10 text-center">
            <Link
              to="/festivals"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold transition-colors"
            >
              <span>{t({ en: 'Open Full Festival Calendar & Archive', te: 'పూర్తి ఉత్సవ క్యాలెండర్ చూడండి' })}</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION G: PILGRIM EXPERIENCE SPLIT */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]/65 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                icon="pin"
                eyebrow={{ en: 'PILGRIM HOSPITALITY & TRAVEL', te: 'యాత్రికుల వసతి & ప్రయాణం' }}
                title={{ en: 'Plan Your Pilgrimage to Ratnagiri', te: 'రత్నగిరి యాత్రా మార్గదర్శి' }}
                align="left"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="heritage-card bg-[#FBF7F0] p-4 space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-[#2E0B14]">
                    {t({ en: 'Hilltop Accommodation', te: 'కొండపై వసతి' })}
                  </h3>
                  <p className="text-xs text-[#2E0B14]/75">
                    {GUEST_HOUSES.map((g) => t(g.name)).join(' · ')}
                  </p>
                </div>
                <div className="heritage-card bg-[#FBF7F0] p-4 space-y-1.5">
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
                  <span>{t({ en: 'Dress Code & Sanctum Etiquette', te: 'వస్త్రధారణ & ఆలయ నియమాలు' })}</span>
                </div>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(DRESS_CODE_AND_ETIQUETTE.dressCode)}
                </p>
              </div>
              <Link
                to="/stay-guide"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold transition-colors"
              >
                <span>{t({ en: 'Interactive Map & Stay Guide', te: 'మ్యాప్ & పూర్తి వసతి వివరాలు' })}</span>
              </Link>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                data-reveal="clip"
                src="/images/temple/temple-steps.webp"
                srcSet={respSet("/images/temple/temple-steps.webp")}
                sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
                alt="Traditional stone steps climbing Ratnagiri Hill"
                loading="lazy"
                className="rounded-lg h-72 sm:h-88 w-full object-cover border border-[#2E0B14]/30 shadow-lg"
              />
              <img
                data-reveal="clip"
                src="/images/temple/entrance-arch.webp"
                srcSet={respSet("/images/temple/entrance-arch.webp")}
                sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
                alt="Annavaram Temple Entrance Arch"
                loading="lazy"
                className="rounded-lg h-72 sm:h-88 w-full object-cover border border-[#2E0B14]/30 shadow-lg mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION H: EDITORIAL PHOTOGRAPHY GALLERY */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon="lotus"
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
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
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
                className={`group relative rounded-lg overflow-hidden border border-[#2E0B14]/25 bg-[#2E0B14] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                  idx === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
              >
                <img
                  src={photo.src}
                  srcSet={respSet(photo.src)}
sizes="(max-width: 640px) 46vw, 300px"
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-[#2E0B14] border border-[#F5A623]/40 text-xs text-[#F5A623] font-semibold">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F5A623] hover:bg-[#F5A623] text-[#2E0B14] text-sm font-semibold transition-colors"
            >
              <PlayCircle className="w-4 h-4" />
              <span>{t({ en: 'Open @AnnavaramDevasthanamLive', te: 'అధికారిక యూట్యూబ్ ఛానల్' })}</span>
            </a>
            <a
              href={OFFICIAL_PORTALS.devasthanamHome}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/45 text-sm font-semibold transition-colors"
            >
              <span>{t({ en: 'Official Website', te: 'అధికారిక వెబ్‌సైట్' })}</span>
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
      <section className="relative pt-8 pb-[11.5rem] sm:pt-14 bg-[#2E0B14] text-[#FBF7F0] overflow-hidden">
        <img
          src="/images/temple/sunset-ratnagiri.webp"
          srcSet={respSet("/images/temple/sunset-ratnagiri.webp")}
          sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
          alt="Sunset over Ratnagiri Temple"
          loading="lazy"
          data-parallax="8"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70 brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E0B14]/90 via-[#2E0B14]/45 to-[#2E0B14]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center space-y-6">
          <img loading="lazy" decoding="async"
            src="/images/brand/sacred-mandala.webp"
            srcSet={respSet("/images/brand/sacred-mandala.webp")}
            sizes="(max-width: 640px) 92vw, (max-width: 1200px) 60vw, 900px"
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
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#F5A623] hover:bg-[#F5A623] text-[#2E0B14] font-semibold text-sm transition-colors"
            >
              <span>{t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు',
  hi: 'दर्शन एवं सेवाएं' })}</span>
            </Link>
            <Link
              to="/stay-guide"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#2E0B14]/90 hover:bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/50 font-semibold text-sm transition-colors"
            >
              <span>{t({ en: 'Plan Stay & Travel', te: 'వసతి & ప్రయాణం' })}</span>
            </Link>
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Suspense fallback={null}>
          <LightboxModal
            photos={filteredPhotos}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onSelect={setLightboxIdx}
          />
        </Suspense>
      )}
    </main>
  );
};
