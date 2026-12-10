import React, { useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { startSmoothScroll } from '../../lib/motionCore';

// Stage A: Lenis smooth scrolling, started on the visitor's first scroll intent rather
// than on mount. Smoothing only matters once someone scrolls, and deferring it keeps
// GSAP off the first-load critical path. Cleans up fully when the setting flips.
const INTENT_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

export const SmoothScroll: React.FC = () => {
  const { reducedMotion } = useAccessibility();

  useEffect(() => {
    if (reducedMotion) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      INTENT_EVENTS.forEach((e) => window.removeEventListener(e, start));
      void startSmoothScroll().then((s) => {
        if (cancelled) {
          s();
          return;
        }
        stop = s;
      });
    };

    INTENT_EVENTS.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));

    return () => {
      cancelled = true;
      INTENT_EVENTS.forEach((e) => window.removeEventListener(e, start));
      stop?.();
    };
  }, [reducedMotion]);

  return null;
};
