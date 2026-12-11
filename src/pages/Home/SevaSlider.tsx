import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import { Navigation, Pagination, Autoplay, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { ArrowLeft, ArrowRight, Clock, BadgeCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { SEVAS_LIST } from '../../data/sevas';
import { respSet } from '../../lib/imageVariants';

// Stage E: premium horizontal seva carousel.
// Controlled, not scroll-hijacked: mouse drag, touch swipe, keyboard arrows and
// explicit prev/next buttons all work, so nothing depends on scrolling alone.
// Autoplay pauses on interaction and is off entirely under reduced motion.
const pad = (n: number) => String(n).padStart(2, '0');

const SevaSlider: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [navReady, setNavReady] = useState(false);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setNavReady(true);
  }, []);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t({ en: 'Darshan and seva offerings', te: 'దర్శనం మరియు సేవలు' })}
      className="relative"
    >
      {/* Controls: count, progress and explicit prev/next (keyboard + screen-reader friendly) */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2E0B14]/60 tabular-nums">
          <span className="text-[#2E0B14]">{pad(active + 1)}</span> / {pad(SEVAS_LIST.length)}
          <span className="sr-only">
            {t({ en: ' sevas listed', te: ' సేవలు' })}
          </span>
        </p>
        <div className="flex items-center gap-2">
          <button
            ref={prevRef}
            type="button"
            aria-label={t({ en: 'Previous seva', te: 'మునుపటి సేవ' })}
            className="relative inline-flex h-9 w-9 items-center after:content-[''] after:absolute after:-inset-[5px] justify-center rounded-full border border-[#2E0B14]/25 bg-[#FBF7F0] text-[#2E0B14] transition-colors hover:border-[#F5A623] hover:text-[#B5731A] disabled:opacity-40 disabled:hover:border-[#2E0B14]/25 disabled:hover:text-[#2E0B14]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label={t({ en: 'Next seva', te: 'తరువాతి సేవ' })}
            className="relative inline-flex h-9 w-9 items-center after:content-[''] after:absolute after:-inset-[5px] justify-center rounded-full border border-[#2E0B14]/25 bg-[#FBF7F0] text-[#2E0B14] transition-colors hover:border-[#F5A623] hover:text-[#B5731A] disabled:opacity-40 disabled:hover:border-[#2E0B14]/25 disabled:hover:text-[#2E0B14]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, Keyboard, A11y]}
        spaceBetween={24}
        slidesPerView={1}
        grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ enabled: true, prevSlideMessage: 'Previous seva', nextSlideMessage: 'Next seva' }}
        navigation={
          navReady ? { prevEl: prevRef.current, nextEl: nextRef.current, disabledClass: 'opacity-40' } : false
        }
        pagination={{ clickable: true, el: '.seva-pagination' }}
        autoplay={reducedMotion ? false : { delay: 6000, disableOnInteraction: true, pauseOnMouseEnter: true }}
        speed={reducedMotion ? 0 : 520}
        onSlideChange={(s: SwiperClass) => setActive(s.realIndex)}
        onProgress={(_s: SwiperClass, p: number) => setProgress(p)}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-10"
      >
        {SEVAS_LIST.map((seva, i) => (
          <SwiperSlide key={seva.id} className="h-auto">
            <article
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${SEVAS_LIST.length}: ${t(seva.title)}`}
              className="heritage-card group flex h-full flex-col overflow-hidden bg-[#FBF7F0]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={seva.image}
                  srcSet={respSet(seva.image)}
sizes="(max-width: 640px) 60vw, 420px"
                  alt={t(seva.title)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2E0B14]/70 via-transparent to-transparent"
                />
                <span className="absolute left-3 top-3 inline-block rounded-md bg-[#2E0B14]/92 px-2.5 py-1 text-[11px] font-semibold text-[#F5A623]">
                  {t(seva.category)}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-md bg-[#F5A623] px-2.5 py-1 text-[11px] font-bold text-[#2E0B14]">
                  {t(seva.rate)}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="space-y-2.5 p-5">
                  <h3 className="flex items-start gap-2 font-display text-xl font-semibold leading-snug text-[#2E0B14]">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/images/brand/icons/lotus-maroon.webp"
                      alt=""
                      aria-hidden="true"
                      className="mt-0.5 h-[26px] w-[26px] shrink-0"
                    />
                    <span>{lang === 'te' ? seva.title.te : seva.title.en}</span>
                  </h3>
                  <p className={`text-sm leading-relaxed text-[#2E0B14]/75 ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(seva.description)}
                  </p>
                  <p className="inline-flex items-start gap-1.5 text-xs font-medium text-[#2E0B14]/70">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B5731A]" aria-hidden="true" />
                    <span>{t(seva.timing)}</span>
                  </p>
                </div>

                <div className="space-y-2 border-t border-[#2E0B14]/15 bg-[#FBF7F0]/50 p-5 pt-3">
                  <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#2E0B14]/55">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#B5731A]" aria-hidden="true" />
                    {t({ en: 'Verified', te: 'ధృవీకరించబడింది' })} {seva.lastVerified}
                  </p>
                  <div className="flex items-center gap-2">
                    <a
                      href={seva.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#2E0B14] px-3 py-2 text-xs font-semibold text-[#FBF7F0] transition-colors hover:bg-[#3A1220]"
                    >
                      {t({ en: 'Book on official portal', te: 'అధికారిక పోర్టల్‌లో బుక్ చేయండి' })}
                    </a>
                    <Link
                      to="/darshan-sevas#sevas"
                      className="rounded-md border border-[#2E0B14]/25 px-3 py-2 text-xs font-semibold text-[#2E0B14] transition-colors hover:border-[#F5A623] hover:text-[#B5731A]"
                    >
                      {t({ en: 'Details', te: 'వివరాలు' })}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Progress: the same position as the dots, shown as a line */}
      <div className="mt-1 h-[3px] w-full overflow-hidden rounded-full bg-[#2E0B14]/12">
        <div
          className="h-full rounded-full bg-[#F5A623] transition-[width] duration-300"
          style={{ width: `${Math.max(6, progress * 100)}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="seva-pagination mt-4 flex justify-center gap-1.5" />
    </div>
  );
};

export default SevaSlider;
