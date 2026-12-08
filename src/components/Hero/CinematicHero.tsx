import React, { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { TEMPLE_HERO } from '../../data/temple';

const Temple3DOrnament = lazy(() =>
  import('./Temple3DOrnament').then((m) => ({ default: m.Temple3DOrnament }))
);

function playTempleBellChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
  const [ambientOn, setAmbientOn] = useState(false);
  const droneRef = useRef<{ ctx: AudioContext; stop: () => void } | null>(null);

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
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.value = 136.1; // Sacred Om resonance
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
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#17100F] text-[#F4EBDD]">
      {/* Authentic Ratnagiri Temple Video with Poster Fallback */}
      <video
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        poster="/images/temple/complex-view.webp"
        className="absolute inset-0 w-full h-full object-cover scale-105 opacity-75"
      >
        <source src="/media/ratnagiri-hero.mp4" type="video/mp4" />
      </video>

      {/* Controlled Royal Maroon & Golden Hour Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#17100F]/80 via-[#351018]/45 to-[#17100F]/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(213,138,54,0.12)_0%,rgba(23,16,15,0.75)_75%)]"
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
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#351018]/85 hover:bg-[#521B25] border border-[#C49A52]/45 text-xs text-[#F4EBDD] backdrop-blur-md transition-transform cursor-pointer ${
            bellRung ? 'scale-110 ring-2 ring-[#C49A52]' : ''
          }`}
        >
          <Bell className={`w-4 h-4 text-[#C49A52] ${bellRung ? 'animate-bounce' : ''}`} />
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
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 text-center pt-20 pb-16">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5"
        >
          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#351018]/80 border border-[#C49A52]/40 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#C49A52]">
            {t({ en: 'Ratnagiri Royal Heritage · Est. 1891', te: 'రత్నగిరి దివ్య క్షేత్రం · 1891' })}
          </p>

          <h1 className="font-telugu text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#C49A52] drop-shadow-md leading-snug">
            {TEMPLE_HERO.teluguTitle}
          </h1>

          <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F4EBDD] leading-[1.12]">
            {TEMPLE_HERO.englishTitle}
          </p>

          <p className={`text-sm sm:text-base tracking-widest uppercase text-[#F4EBDD]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t(TEMPLE_HERO.location)}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/about"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#C49A52] hover:bg-[#D58A36] text-[#17100F] font-semibold text-sm tracking-wide transition-all shadow-[0_10px_30px_rgba(196,154,82,0.3)]"
            >
              {t({ en: 'Explore the Temple', te: 'ఆలయ విశేషాలు చూడండి' })}
            </Link>
            <Link
              to="/darshan-sevas"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#351018]/85 hover:bg-[#521B25] text-[#F4EBDD] border border-[#C49A52]/55 font-semibold text-sm tracking-wide transition-all backdrop-blur-md"
            >
              {t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు' })}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#introduction"
        aria-label="Scroll to temple introduction"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#C49A52]/90 hover:text-[#F4EBDD] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">
          {t({ en: 'Scroll', te: 'క్రిందికి' })}
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
};
