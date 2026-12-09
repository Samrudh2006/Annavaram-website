import React, { useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { startSmoothScroll } from '../../lib/motionCore';

// Stage A: mounts Lenis smooth scrolling for visitors who have not asked for
// reduced motion. Cleans up fully when the setting flips or the app unmounts.
export const SmoothScroll: React.FC = () => {
  const { reducedMotion } = useAccessibility();

  useEffect(() => {
    if (reducedMotion) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    void startSmoothScroll().then((s) => {
      if (cancelled) {
        s();
        return;
      }
      stop = s;
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [reducedMotion]);

  return null;
};
