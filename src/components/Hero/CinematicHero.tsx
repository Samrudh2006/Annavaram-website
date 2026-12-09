import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, CalendarCheck, Clock, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { TEMPLE_HERO } from '../../data/temple';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import { ListenButton } from '../Navigation/ListenButton';
import { InstallButton } from '../Navigation/InstallButton';
import { HERITAGE_EASE } from '../../styles/motion';
import { loadGsap } from '../../lib/motionCore';
import { currentMoodTheme } from '../../lib/moodTheme';

const DEFAULT_HERO_SRC = '/images/temple/hero-gopuram.webp';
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
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = heroSrc;
    document.head.appendChild(link);
    return () => {
      delete document.documentElement.dataset.mood;
      link.remove();
    };
  }, [mood.key, heroSrc]);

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
    return () => {
      alive = false;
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
        onError={() => {
          if (heroSrc !== DEFAULT_HERO_SRC) setHeroSrc(DEFAULT_HERO_SRC);
        }}
        alt="Sri Veera Venkata Satyanarayana Swamy Temple atop Ratnagiri Hill, Annavaram"
        width={1280}
        height={720}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-100"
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
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100 pointer-events-none"
        >
          <source src="/media/hero-gopuram-pushin.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark Maroon Vignette */}
      <div
        aria-hidden="true"
        className={
          mood.heroImage
            ? 'absolute inset-0 bg-gradient-to-r from-[#2E0B14]/78 via-[#2E0B14]/32 to-transparent'
            : 'absolute inset-0 bg-gradient-to-r from-[#2E0B14]/85 via-[#2E0B14]/45 to-transparent'
        }
      />
      <div
        aria-hidden="true"
        className={
          mood.heroImage
            ? 'absolute inset-0 bg-gradient-to-t from-[#2E0B14]/72 via-transparent to-[#2E0B14]/35'
            : 'absolute inset-0 bg-gradient-to-t from-[#2E0B14]/80 via-transparent to-[#2E0B14]/45'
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


      {/* Interactive Bell & Ambient Sound Controls (Top-Right) */}
      <div className="absolute top-[7.25rem] sm:top-28 right-4 sm:right-8 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={handleBellClick}
          aria-label={t({ en: 'Ring sacred temple bell', te: 'ఆలయ గంట మోగించండి', hi: 'मंदिर की घंटी बजाएं' })}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#2E0B14]/90 hover:bg-[#2E0B14] border border-[#F5A623]/55 text-xs text-[#FBF7F0] transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer ${
            bellRung ? 'scale-105 ring-2 ring-[#F5A623]' : ''
          }`}
        >
          <Bell className={`w-4 h-4 text-[#F5A623] ${bellRung ? 'animate-pulse' : ''}`} />
          <span className="hidden sm:inline">{t({ en: 'Temple Bell', te: 'ఆలయ గంట', hi: 'मंदिर की घंटी' })}</span>
        </button>

        <button
          type="button"
          onClick={toggleAmbient}
          aria-label={ambientOn ? 'Mute ambient sacred sound' : 'Play ambient sacred sound'}
          className="p-2 rounded-md bg-[#2E0B14]/90 hover:bg-[#2E0B14] border border-[#F5A623]/55 text-[#F5A623] transition-colors cursor-pointer"
        >
          {ambientOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <InstallButton />
      </div>

      {/* Main Hero Grid: Left-Aligned Headline + Single Bottom-Right Floating Card */}
      <div className="relative z-20 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-44 sm:pt-36 pb-32 sm:pb-24 lg:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        {/* Left-Aligned Cormorant Garamond Headline */}
        <motion.div
          ref={titleRef}
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: HERITAGE_EASE }}
          className="max-w-2xl space-y-5 text-left will-change-transform"
        >

          <p className="font-telugu text-lg sm:text-2xl font-semibold text-[#F5A623] leading-snug">
            {TEMPLE_HERO.teluguTitle}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FBF7F0] leading-[1.06]">
            Sri Veera Venkata{' '}
            Satyanarayana Swamy{' '}
            Vari Devasthanam
          </h1>

          <p className={`text-sm sm:text-base text-[#FBF7F0]/85 leading-relaxed max-w-xl ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({
              en: 'Atop the sacred Ratnagiri Hill overlooking the Pampa River, experience the Trimurtyatmaka sanctum, daily Satyanarayana Swamy Vratham, and unbroken Vedic heritage.',
              te: 'పవిత్ర పంపా నది తీరాన రత్నగిరి కొండపై త్రిమూర్త్యాత్మక సత్యనారాయణ స్వామి దర్శనం మరియు నిత్య వ్రత సంప్రదాయాలను అనుభవించండి.',
            })}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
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
        </motion.div>

        {/* Single Sleek Floating Card (Bottom-Right Corner for Darshan Timings & Seva Booking) */}
        <motion.aside
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: HERITAGE_EASE }}
          aria-label="Darshan Timings and Seva Booking"
          className="w-full max-w-sm lg:mb-16 rounded-lg bg-[#2E0B14]/92 border border-[#F5A623]/55 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#F5A623]/25 pb-3">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#F5A623]">
              <Clock className="w-4 h-4" />
              <span>{t({ en: 'Darshan Timings', te: 'దర్శన వేళలు', hi: 'दर्शन समय' })}</span>
            </span>
            <span className="text-[11px] font-semibold text-[#FBF7F0]/80">3:30 AM – 9:00 PM</span>
          </div>

          <div className={`space-y-2 text-xs text-[#FBF7F0]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
            <div className="flex justify-between gap-3">
              <span className="text-[#FBF7F0]/70">{t({ en: 'Sarva Darshan (Free)', te: 'సర్వదర్శనం (ఉచితం)', hi: 'सर्व दर्शन (निःशुल्क)' })}</span>
              <span className="font-semibold text-[#FBF7F0]">6:00 AM – 9:00 PM*</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#FBF7F0]/70">{t({ en: 'Vratham Batches', te: 'సత్యనారాయణ వ్రతం', hi: 'सत्यनारायण व्रत' })}</span>
              <span className="font-semibold text-[#F5A623]">6:00 AM – 6:00 PM</span>
            </div>
            <p className="text-[10px] text-[#FBF7F0]/60 pt-0.5">
              {t({ en: '*Midday break 12:00–12:30 PM for Rajabhoga Nivedana', te: '*మధ్యాహ్నం 12:00–12:30 రాజభోగ నివేదన విరామం', hi: '*राजभोग निवेदना के लिए दोपहर 12:00–12:30 का विराम' })}
            </p>
            <ListenButton />
          </div>

          <div className="pt-1 flex items-center gap-2.5">
            <a
              href={OFFICIAL_PORTALS.apTemplesBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#F5A623] hover:bg-[#F5A623]/90 text-[#2E0B14] text-xs font-semibold transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{t({ en: 'Seva Booking', te: 'సేవా బుకింగ్', hi: 'सेवा बुकिंग' })}</span>
            </a>
            <Link
              to="/darshan-sevas"
              className="px-4 py-2.5 rounded-md border border-[#F5A623]/50 text-[#FBF7F0] hover:text-[#F5A623] text-xs font-semibold transition-colors"
            >
              {t({ en: 'Schedule', te: 'వేళలు', hi: 'समय' })}
            </Link>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};
