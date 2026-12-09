import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { FESTIVALS_LIST } from '../../data/festivals';
import { loadGsap } from '../../lib/motionCore';

// Resolve once the photograph is decoded, capped so a slow image can never
// stall the turn.
const decodeImage = (src: string) =>
  new Promise<void>((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const img = new Image();
    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      done();
      return;
    }
    img.onload = done;
    img.onerror = done;
    setTimeout(done, 700);
  });

// Stage F: editorial festival showcase with a page-turn transition.
// Not scroll-hijacked (the one pinned section stays the Ratnagiri story).
// An archive rail lists every festival; choosing one (click, arrows, keyboard)
// turns the page: the new photograph sweeps in behind a soft fold shadow.
// Reduced motion: instant swap. Only verified festival data is shown.
const FestivalStory: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const [index, setIndex] = useState(0);
  // Copy is swapped while it is invisible, so the caption never changes over the
  // outgoing photograph; `shown` keeps the base photograph until the turn ends.
  const [textIndex, setTextIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const incomingRef = useRef<HTMLDivElement | null>(null);
  const foldRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<{ kill: () => void } | null>(null);
  const railRef = useRef<HTMLOListElement | null>(null);
  const [incomingSrc, setIncomingSrc] = useState<string | null>(null);

  const go = useCallback(
    async (next: number) => {
      const n = (next + FESTIVALS_LIST.length) % FESTIVALS_LIST.length;
      if (n === index) return;
      setIndex(n);
      // A new pick interrupts a turn already in flight instead of being dropped,
      // so fast taps on the rail and the arrows can never leave the stage stale.
      tlRef.current?.kill();
      if (reducedMotion) {
        setIncomingSrc(null);
        setShown(n);
        setTextIndex(n);
        return;
      }
      await decodeImage(FESTIVALS_LIST[n].image);
      setIncomingSrc(FESTIVALS_LIST[n].image);
      const g = await loadGsap();
      const gsap = g.default;
      const inc = incomingRef.current;
      const fold = foldRef.current;
      const text = textRef.current;
      if (!inc || !fold) {
        setShown(n);
        setTextIndex(n);
        setIncomingSrc(null);
        return;
      }
      const stageWidth = inc.getBoundingClientRect().width || 0;
      gsap.set(inc, { clipPath: 'inset(0% 0% 0% 100%)', autoAlpha: 1 });
      gsap.set(fold, { x: stageWidth, autoAlpha: 1 });
      const tl = gsap.timeline({
        onComplete: () => {
          setShown(n);
          setTextIndex(n);
          setIncomingSrc(null);
          gsap.set(inc, { autoAlpha: 0 });
          gsap.set(fold, { autoAlpha: 0 });
        },
      });
      tlRef.current = tl;
      tl.to(inc, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut' }, 0);
      // The fold shadow rides on a transform: no layout is recalculated per frame.
      tl.to(fold, { x: -Math.round(stageWidth * 0.06), duration: 0.95, ease: 'power3.inOut' }, 0);
      if (text) {
        tl.to(text, { autoAlpha: 0, duration: 0.16, ease: 'power1.out' }, 0.32);
        tl.call(() => setTextIndex(n), [], 0.5);
        tl.to(text, { autoAlpha: 1, duration: 0.22, ease: 'power1.out' }, 0.54);
      }
    },
    [index, reducedMotion],
  );

  // Warm every festival photograph once, so a turn never waits on the network
  // or reveals a half-decoded image.
  useEffect(() => {
    FESTIVALS_LIST.forEach((f) => {
      const img = new Image();
      img.src = f.image;
    });
  }, []);

  // Keep the chosen card centred in the horizontal rail on small screens.
  // Scrolls the rail itself only, never the page.
  useEffect(() => {
    const ol = railRef.current;
    if (!ol || ol.scrollWidth <= ol.clientWidth + 1) return;
    const btn = ol.querySelectorAll('button')[index] as HTMLElement | undefined;
    if (!btn) return;
    const target = btn.offsetLeft - (ol.clientWidth - btn.clientWidth) / 2;
    ol.scrollTo({ left: Math.max(0, target), behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [index, reducedMotion]);

  useEffect(() => () => tlRef.current?.kill(), []);

  const fest = FESTIVALS_LIST[textIndex];
  const base = FESTIVALS_LIST[shown];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t({ en: 'Festival archive', te: 'ఉత్సవ చరిత్ర' })}
      className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') void go(index + 1);
        if (e.key === 'ArrowLeft') void go(index - 1);
      }}
    >
      {/* Archive rail */}
      <nav
        aria-label={t({ en: 'Festivals', te: 'ఉత్సవాలు' })}
        className="order-2 lg:order-1 lg:col-span-4"
      >
        <ol
          ref={railRef}
          className="flex snap-x snap-proximity gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:divide-y lg:divide-[#2E0B14]/15 lg:rounded-lg lg:border lg:border-[#2E0B14]/20 lg:bg-[#FBF7F0]/60">
          {FESTIVALS_LIST.map((f, i) => (
            <li key={f.id} className="shrink-0">
              <button
                type="button"
                onClick={() => void go(i)}
                aria-current={i === index ? 'true' : undefined}
                className={`group flex w-full items-start gap-3 rounded-md px-4 py-3 text-left transition-colors lg:rounded-none ${
                  i === index
                    ? 'bg-[#2E0B14] text-[#FBF7F0]'
                    : 'bg-[#FBF7F0] text-[#2E0B14] hover:bg-[#F5A623]/15 lg:bg-transparent'
                }`}
              >
                <span
                  className={`mt-0.5 font-display text-sm tabular-nums ${i === index ? 'text-[#F5A623]' : 'text-[#8A5A00]'}`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span className={`block text-sm font-semibold leading-snug ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(f.name)}
                  </span>
                  <span
                    className={`mt-0.5 hidden text-[11px] lg:block ${i === index ? 'text-[#FBF7F0]/70' : 'text-[#2E0B14]/60'}`}
                  >
                    {t(f.lunarTiming)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* Stage */}
      <div className="order-1 lg:order-2 lg:col-span-8">
        <article
          aria-live="polite"
          className="relative min-h-[420px] overflow-hidden rounded-lg border border-[#F5A623]/40 bg-[#2E0B14] text-[#FBF7F0] sm:min-h-[520px]"
        >
          <img
            src={base.image}
            alt={t(base.name)}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
          {/* Opaque maroon underlay: the incoming photograph composites exactly like
              the settled state, instead of double-exposing over the outgoing one. */}
          <div
            ref={incomingRef}
            aria-hidden="true"
            className="invisible absolute inset-0 bg-[#2E0B14]"
          >
            {incomingSrc && <img src={incomingSrc} alt="" className="h-full w-full object-cover opacity-70" />}
          </div>
          <div
            ref={foldRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2E0B14] via-[#2E0B14]/55 to-transparent"
          />
          <div ref={textRef} className="relative z-20 flex min-h-[420px] flex-col justify-end gap-3 p-6 sm:min-h-[520px] sm:p-9">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5A623]">
              {t(fest.lunarTiming)}
            </span>
            <h3 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t(fest.name)}
            </h3>
            <p className={`max-w-2xl text-sm leading-relaxed text-[#FBF7F0]/85 sm:text-base ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t(fest.description)}
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#FBF7F0]/60">
                <BadgeCheck className="h-3.5 w-3.5 text-[#F5A623]" aria-hidden="true" />
                {t({ en: 'Verified', te: 'ధృవీకరించబడింది' })} {fest.lastVerified}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void go(index - 1)}
                  aria-label={t({ en: 'Previous festival', te: 'మునుపటి ఉత్సవం' })}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5A623]/60 text-[#FBF7F0] transition-colors hover:bg-[#F5A623] hover:text-[#2E0B14]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void go(index + 1)}
                  aria-label={t({ en: 'Next festival', te: 'తరువాతి ఉత్సవం' })}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5A623]/60 text-[#FBF7F0] transition-colors hover:bg-[#F5A623] hover:text-[#2E0B14]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default FestivalStory;
