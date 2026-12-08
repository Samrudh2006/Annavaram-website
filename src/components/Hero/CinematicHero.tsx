import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { TEMPLE_HERO } from '../../data/temple';
import { HERITAGE_EASE } from '../../styles/motion';

const Temple3DOrnament = lazy(() =>
  import('./Temple3DOrnament').then((m) => ({ default: m.Temple3DOrnament }))
);

interface HeroScene {
  src: string;
  label: { en: string; te: string };
  initialScale: number;
  targetScale: number;
  origin: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    src: '/images/temple/complex-view.webp',
    label: { en: 'Ratnagiri Temple Complex', te: 'రత్నగిరి ఆలయ ప్రాంగణం' },
    initialScale: 1.04,
    targetScale: 1.13,
    origin: '50% 45%',
  },
  {
    src: '/images/temple/sunset-ratnagiri.webp',
    label: { en: 'Golden Hour on Ratnagiri', te: 'సాయంకాల రత్నగిరి శోభ' },
    initialScale: 1.08,
    targetScale: 1.02,
    origin: '50% 60%',
  },
  {
    src: '/images/temple/east-gopuram-01.webp',
    label: { en: 'East Raja Gopuram', te: 'తూర్పు రాజగోపురం' },
    initialScale: 1.02,
    targetScale: 1.11,
    origin: '50% 35%',
  },
  {
    src: '/images/temple/temple-panorama.webp',
    label: { en: 'Panoramic Sacred Hill', te: 'విహంగ వీక్షణం' },
    initialScale: 1.06,
    targetScale: 1.14,
    origin: '45% 50%',
  },
];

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
  const [sceneIdx, setSceneIdx] = useState(0);
  const [bellRung, setBellRung] = useState(false);
  const [ambientOn, setAmbientOn] = useState(false);
  const droneRef = useRef<{ ctx: AudioContext; stop: () => void } | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 7500);
    return () => window.clearInterval(timer);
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

  const currentScene = HERO_SCENES[sceneIdx];

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#17100F] text-[#F4EBDD]">
      {/* Multi-Scene Authentic Ken Burns Temple Reel */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentScene.src}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <motion.img
            src={currentScene.src}
            alt={t(currentScene.label)}
            initial={reducedMotion ? false : { scale: currentScene.initialScale }}
            animate={reducedMotion ? undefined : { scale: currentScene.targetScale }}
            transition={{ duration: 8, ease: 'linear' }}
            style={{ transformOrigin: currentScene.origin }}
            className="w-full h-full object-cover object-center opacity-80"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric Golden-Hour & Royal Maroon Vignette Layers */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#17100F]/85 via-[#351018]/45 to-[#17100F]/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(213,138,54,0.18)_0%,rgba(23,16,15,0.72)_74%)]"
      />

      {/* Lazy Three.js Sacred Ornament */}
      <Suspense fallback={null}>
        <Temple3DOrnament />
      </Suspense>

      {/* Interactive Bell & Ambient Sound Controls (Explicit User Trigger Only) */}
      <div className="absolute top-24 right-4 sm:right-8 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={handleBellClick}
          aria-label={t({ en: 'Ring sacred temple bell', te: 'ఆలయ గంట మోగించండి' })}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#351018]/85 hover:bg-[#521B25] border border-[#C49A52]/45 text-xs text-[#F4EBDD] backdrop-blur-md transition-all cursor-pointer ${
            bellRung ? 'scale-105 ring-2 ring-[#C49A52]' : ''
          }`}
        >
          <Bell className={`w-4 h-4 text-[#C49A52] ${bellRung ? 'animate-pulse' : ''}`} />
          <span className="hidden sm:inline">{t({ en: 'Temple Bell', te: 'ఆలయ గంట' })}</span>
        </button>

        <button
          type="button"
          onClick={toggleAmbient}
          aria-label={ambientOn ? 'Mute ambient sacred sound' : 'Play ambient sacred sound'}
          className="p-2 rounded-full bg-[#351018]/85 hover:bg-[#521B25] border border-[#C49A52]/45 text-[#C49A52] backdrop-blur-md transition-colors cursor-pointer"
        >
          {ambientOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* Hero Centerpiece Typography */}
      <div className="relative z-20 mx-auto max-w-4xl px-5 sm:px-8 text-center pt-24 pb-24">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: HERITAGE_EASE }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#351018]/85 border border-[#C49A52]/40 text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#C49A52]">
            <span>{t({ en: 'Ratnagiri Royal Heritage · Est. 1891', te: 'రత్నగిరి దివ్య క్షేత్రం · 1891' })}</span>
          </div>

          <h1 className="font-telugu text-xl sm:text-3xl lg:text-[2.15rem] font-semibold text-[#C49A52] drop-shadow-md leading-snug px-2">
            {TEMPLE_HERO.teluguTitle}
          </h1>

          <p className="font-display text-2xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-tight text-[#F4EBDD] leading-[1.12] px-2">
            {TEMPLE_HERO.englishTitle}
          </p>

          <p
            className={`text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F4EBDD]/85 ${
              lang === 'te' ? 'font-telugu !tracking-normal !text-base' : ''
            }`}
          >
            {t(TEMPLE_HERO.location)}
          </p>

          <p className={`max-w-2xl mx-auto text-xs sm:text-sm text-[#F4EBDD]/80 leading-relaxed pt-1 ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t({
              en: 'Atop the sacred Ratnagiri Hill overlooking the Pampa River, experience the Trimurtyatmaka sanctum, daily Satyanarayana Swamy Vratham, and living Vedic heritage.',
              te: 'పవిత్ర పంపా నది తీరాన రత్నగిరి కొండపై త్రిమూర్త్యాత్మక సత్యనారాయణ స్వామి దర్శనం మరియు నిత్య వ్రత సంప్రదాయాలను అనుభవించండి.',
            })}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C49A52] hover:bg-[#D58A36] text-[#17100F] font-semibold text-sm tracking-wide transition-all shadow-[0_12px_32px_rgba(196,154,82,0.28)] hover:-translate-y-0.5"
            >
              {t({ en: 'Explore the Temple', te: 'ఆలయ విశేషాలు చూడండి' })}
            </Link>
            <Link
              to="/darshan-sevas"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#351018]/85 hover:bg-[#521B25] text-[#F4EBDD] border border-[#C49A52]/55 font-semibold text-sm tracking-wide transition-all backdrop-blur-md hover:-translate-y-0.5"
            >
              {t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు' })}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scene Selector & Centered Scroll Indicator */}
      <div className="absolute bottom-6 left-0 right-0 z-20 px-6 flex items-center justify-center sm:justify-between max-w-6xl mx-auto">
        <div className="hidden sm:flex items-center gap-2" aria-label="Hero vista selector">
          {HERO_SCENES.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setSceneIdx(idx)}
              aria-label={t(s.label)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === sceneIdx ? 'w-7 bg-[#C49A52]' : 'w-2 bg-[#F4EBDD]/35 hover:bg-[#F4EBDD]/65'
              }`}
            />
          ))}
          <span className="ml-2 text-[11px] text-[#F4EBDD]/70 tracking-wide">
            {t(currentScene.label)}
          </span>
        </div>

        <a
          href="#introduction"
          aria-label="Scroll to temple introduction"
          className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center gap-2 text-[#C49A52]/90 hover:text-[#F4EBDD] transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">
            {t({ en: 'Scroll', te: 'క్రిందికి' })}
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
