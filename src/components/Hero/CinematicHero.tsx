import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CalendarCheck, Clock, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { TEMPLE_HERO } from '../../data/temple';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import { ListenButton } from '../Navigation/ListenButton';
import { loadGsap } from '../../lib/motionCore';
import { currentMoodTheme, type VeilLevel } from '../../lib/moodTheme';

const DEFAULT_HERO_SRC = '/images/temple/hero-gopuram.webp';

// The hero is a full-bleed 16:9 photograph. It ships 800 and 1200 wide
// variants beside the 1280 master so a phone does not download desktop pixels.
const heroSrcSet = (src: string) => {
  const base = src.replace(/\.webp$/, '');
  return src === DEFAULT_HERO_SRC
    ? `${base}-800.webp 800w, ${src} 1280w`
    : `${base}-800.webp 800w, ${base}-1200.webp 1200w, ${src} 1280w`;
};

// Hero veil strength per mood: lighter where the mode's own lighting must read.
const VEIL_LEFT: Record<VeilLevel, string> = {
  strong: 'absolute inset-0 bg-gradient-to-r from-[#2E0B14]/85 via-[#2E0B14]/45 to-transparent',
  medium: 'absolute inset-0 bg-gradient-to-r from-[#2E0B14]/74 via-[#2E0B14]/30 to-transparent',
  light: 'absolute inset-0 bg-gradient-to-r from-[#150610]/74 via-[#150610]/26 to-transparent',
};
const VEIL_BOTTOM: Record<VeilLevel, string> = {
  strong: 'absolute inset-0 bg-gradient-to-t from-[#2E0B14]/80 via-transparent to-[#2E0B14]/45',
  medium: 'absolute inset-0 bg-gradient-to-t from-[#2E0B14]/70 via-transparent to-[#2E0B14]/28',
  light: 'absolute inset-0 bg-gradient-to-t from-[#150610]/72 via-transparent to-[#150610]/24',
};
const hexAlpha = (opacity: number) =>
  Math.round(Math.min(1, Math.max(0, opacity)) * 255)
    .toString(16)
    .padStart(2, '0');

function playTempleBellChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [528, 1056, 1584];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.18 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.9);
    });
  } catch {
    // AudioContext blocked or unsupported
  }
}

export const CinematicHero: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const [bellRung, setBellRung] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const go = () => window.setTimeout(() => setVideoReady(true), 800);
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);
  const [ambientOn, setAmbientOn] = useState(false);
  const droneRef = useRef<{ ctx: AudioContext; stop: () => void } | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  // Adaptive mood theme (time-of-day + season): hero tint + seasonal art swap.
  const [mood] = useState(() => currentMoodTheme());
  const [heroSrc, setHeroSrc] = useState(() => mood.heroImage ?? DEFAULT_HERO_SRC);
  useEffect(() => {
    document.documentElement.dataset.mood = mood.key;
    return () => {
      delete document.documentElement.dataset.mood;
    };
  }, [mood.key]);

  // Reel effect 2 (user-approved): subtle cursor-follow tilt on the hero title.
  // GSAP quickTo lerps a few degrees of rotation toward the pointer; desktop
  // pointers only, off under reduced motion, resets when the pointer leaves.
  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.innerWidth < 1024) return;
    const section = sectionRef.current;
    const target = titleRef.current;
    if (!section || !target) return;
    let cleanup: (() => void) | undefined;
    let alive = true;
    let armed = false;
    // GSAP is fetched on the first real pointer move over the hero, not on mount.
    const arm = () => {
      if (armed || !alive) return;
      armed = true;
      section.removeEventListener('pointermove', arm);
      void loadGsap().then((g) => {
        if (!alive) return;
      const gsap = g.default;
      gsap.set(target, { transformPerspective: 900 });
      const rotY = gsap.quickTo(target, 'rotationY', { duration: 0.9, ease: 'power3.out' });
      const rotX = gsap.quickTo(target, 'rotationX', { duration: 0.9, ease: 'power3.out' });
      const onMove = (e: PointerEvent) => {
        const r = section.getBoundingClientRect();
        const relX = ((e.clientX - r.left) / r.width) * 2 - 1;
        const relY = ((e.clientY - r.top) / r.height) * 2 - 1;
        rotY(relX * 3.2);
        rotX(-relY * 2.2);
      };
      const onLeave = () => {
        rotY(0);
        rotX(0);
      };
        section.addEventListener('pointermove', onMove, { passive: true });
        section.addEventListener('pointerleave', onLeave);
        cleanup = () => {
          section.removeEventListener('pointermove', onMove);
          section.removeEventListener('pointerleave', onLeave);
          gsap.set(target, { rotationX: 0, rotationY: 0 });
        };
      });
    };
    section.addEventListener('pointermove', arm, { passive: true });
    return () => {
      alive = false;
      section.removeEventListener('pointermove', arm);
      cleanup?.();
    };
  }, [reducedMotion]);

  const handleBellClick = () => {
    setBellRung(true);
    playTempleBellChime();
    setTimeout(() => setBellRung(false), 900);
  };

  const toggleAmbient = () => {
    if (ambientOn && droneRef.current) {
      droneRef.current.stop();
      droneRef.current = null;
      setAmbientOn(false);
      return;
    }
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.value = 136.1;
      osc2.frequency.value = 204.15;
      gain.gain.value = 0.035;
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start();
      osc2.start();
      droneRef.current = {
        ctx,
        stop: () => {
          osc1.stop();
          osc2.stop();
          ctx.close();
        },
      };
      setAmbientOn(true);
    } catch {
      setAmbientOn(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#2E0B14] text-[#FBF7F0]"
    >
      {/* Full-bleed atmospheric photo of Annavaram Temple */}
      <img
        src={heroSrc}
        srcSet={heroSrcSet(heroSrc)}
        sizes="100vw"
        onError={() => {
          if (heroSrc !== DEFAULT_HERO_SRC) setHeroSrc(DEFAULT_HERO_SRC);
        }}
        alt="Sri Veera Venkata Satyanarayana Swamy Temple atop Ratnagiri Hill, Annavaram"
        width={1280}
        height={720}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-100"
        style={{ objectPosition: '58% 42%' }}
      />
      {!reducedMotion && videoReady && heroSrc === DEFAULT_HERO_SRC && (
        <video
          aria-hidden="true"
          tabIndex={-1}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/temple/hero-gopuram.webp"
          className="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none"
          style={{ objectPosition: '58% 42%' }}
        >
          <source src="/media/hero-gopuram-pushin.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark Maroon Vignette - strength follows the active mood so the imagery reads */}
      <div
        aria-hidden="true"
        className={
          VEIL_LEFT[mood.veil]
        }
      />
      <div
        aria-hidden="true"
        className={
          VEIL_BOTTOM[mood.veil]
        }
      />

      {/* Adaptive mood tint: day-phase wash over season color, very subtle */}
      <div
        aria-hidden="true"
        data-mood={mood.key}
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background: mood.heroImage
            ? 'transparent'
            : `linear-gradient(180deg, ${mood.phaseTint}${hexAlpha(mood.phaseOpacity)} 0%, ${mood.seasonTint}${hexAlpha(mood.seasonOpacity)} 100%)`,
        }}
      />


      {/* Main Hero: left-aligned headline; timings live in the slim strip below */}
      <div className="relative z-20 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-40 sm:pt-32 pb-44 sm:pb-32 lg:pb-28 flex flex-col gap-10">
        {/* Left-Aligned Cormorant Garamond Headline */}
        <div
          ref={titleRef}
          className="max-w-2xl space-y-5 text-left will-change-transform"
        >

          <p className="font-telugu-hero text-lg sm:text-2xl font-semibold text-[#F5A623] leading-snug">
            {TEMPLE_HERO.teluguTitle}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FBF7F0] leading-[1.06]">
            Sri Veera Venkata{' '}
            Satyanarayana Swamy{' '}
            Vari Devasthanam
          </h1>

          <p data-hero-copy className={`text-sm sm:text-base text-[#FBF7F0]/85 leading-relaxed max-w-xl ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({
              en: 'Atop the sacred Ratnagiri Hill overlooking the Pampa River, experience the Trimurtyatmaka sanctum, daily Satyanarayana Swamy Vratham, and unbroken Vedic heritage.',
              te: 'పవిత్ర పంపా నది తీరాన రత్నగిరి కొండపై త్రిమూర్త్యాత్మక సత్యనారాయణ స్వామి దర్శనం మరియు నిత్య వ్రత సంప్రదాయాలను అనుభవించండి.',
  hi: 'पम्पा नदी को निहारते पवित्र रत्नगिरि शिखर पर, त्रिमूर्त्यात्मक गर्भगृह, प्रतिदिन का सत्यनारायण स्वामी व्रत और अखंड वैदिक परंपरा का अनुभव कीजिए।',
            })}
          </p>

          <div data-hero-cta className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              className="px-7 py-3.5 rounded-md bg-[#F5A623] hover:bg-[#F5A623]/90 text-[#2E0B14] font-semibold text-sm tracking-wide transition-transform active:scale-[0.98]"
            >
              {t({ en: 'Explore the Temple', te: 'ఆలయ విశేషాలు చూడండి', hi: 'मंदिर देखें' })}
            </Link>
            <Link
              to="/darshan-sevas"
              className="px-7 py-3.5 rounded-md bg-[#2E0B14]/90 hover:bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/60 font-semibold text-sm tracking-wide transition-transform active:scale-[0.98]"
            >
              {t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు', hi: 'दर्शन और सेवाएं' })}
            </Link>
          </div>
        </div>


      </div>
      {/* Slim darshan strip: timings, audio and seva booking in one row, gopuram stays open */}
      <div data-hero-strip className="absolute inset-x-0 bottom-0 z-30 border-t border-[#F5A623]/30 bg-[#2E0B14]/90 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 py-2 sm:py-2.5 pl-16 sm:pl-20 pr-20 sm:pr-28">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 max-w-[12.5rem] sm:max-w-none text-[11px] sm:text-xs text-[#FBF7F0]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-[#F5A623]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t({ en: 'Temple Hours', te: 'ఆలయ వేళలు', hi: 'मंदिर समय' })}</span>
                <span className="tracking-normal normal-case text-[#FBF7F0]">3:30 AM – 9:00 PM</span>
              </span>
              <span className="hidden sm:inline text-[#FBF7F0]/75">
                {t({ en: 'Sarva Darshan (free)', te: 'సర్వదర్శనం (ఉచితం)', hi: 'सर्व दर्शन (निःशुल्क)' })}{' '}
                <span className="font-semibold text-[#FBF7F0]">6:00 AM – 9:00 PM*</span>
              </span>
              <span className="hidden lg:inline text-[#FBF7F0]/75">
                {t({ en: 'Vratham batches', te: 'వ్రతం బ్యాచ్‌లు', hi: 'व्रत सत्र' })}{' '}
                <span className="font-semibold text-[#F5A623]">6:00 AM – 6:00 PM</span>
              </span>
              <span className="hidden xl:inline text-[10px] text-[#FBF7F0]/55">
                {t({ en: '*Midday pause 12:00–1:00 PM; the two official pages differ', te: '*మధ్యాహ్న విరామం 12:00–1:00; అధికారిక పేజీలు భిన్నంగా ఉన్నాయి', hi: '*दोपहर का विराम 12:00–1:00; दो आधिकारिक पृष्ठ अलग-अलग हैं' })}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleBellClick}
                aria-label={t({ en: 'Ring sacred temple bell', te: 'ఆలయ గంట మోగించండి', hi: 'मंदिर की घंटी बजाएं' })}
                className={`relative inline-flex h-9 w-9 items-center after:content-[''] after:absolute after:-inset-[5px] justify-center rounded-md border border-[#F5A623]/55 bg-[#2E0B14]/80 hover:bg-[#2E0B14] text-[#F5A623] transition-[color,background-color,border-color,transform] cursor-pointer ${
                  bellRung ? 'scale-105 ring-2 ring-[#F5A623]' : ''
                }`}
              >
                <Bell className={`h-4 w-4 ${bellRung ? 'animate-pulse' : ''}`} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={toggleAmbient}
                aria-label={ambientOn ? 'Mute ambient sacred sound' : 'Play ambient sacred sound'}
                className="relative inline-flex h-9 w-9 items-center after:content-[''] after:absolute after:-inset-[5px] justify-center rounded-md border border-[#F5A623]/55 bg-[#2E0B14]/80 hover:bg-[#2E0B14] text-[#F5A623] transition-colors cursor-pointer"
              >
                {ambientOn ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
              </button>
              <span className="hidden md:inline-flex">
                <ListenButton />
              </span>
              <a
                href={OFFICIAL_PORTALS.apTemplesBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap px-3.5 rounded-md bg-[#F5A623] hover:bg-[#F5A623]/90 text-[#2E0B14] text-xs font-semibold transition-colors"
              >
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t({ en: 'Seva Booking', te: 'సేవా బుకింగ్', hi: 'सेवा बुकिंग' })}</span>
              </a>
              <Link
                to="/darshan-sevas"
                className="hidden h-9 items-center justify-center whitespace-nowrap px-3.5 rounded-md border border-[#F5A623]/50 text-[#FBF7F0] hover:text-[#F5A623] text-xs font-semibold transition-colors sm:inline-flex"
              >
                {t({ en: 'Schedule', te: 'వేళలు', hi: 'समय' })}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
