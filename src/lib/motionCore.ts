// Shared GSAP + Lenis core for the cinematic scroll experience (PROJECT RATNAGIRI, Stage A).
// All animation modules load GSAP through here so ScrollTrigger is registered exactly once
// and Lenis stays in sync with GSAP's ticker.
//
// Contract:
// - Smooth scrolling is OFF under reduced motion (native scrolling remains).
// - Lenis handles wheel smoothing only; touch scrolling stays native (syncTouch off).
// - Anchor navigation, keyboard access and the browser scrollbar are preserved.

import type LenisType from 'lenis';

let gsapCorePromise: Promise<typeof import('gsap')> | null = null;
let lenisInstance: LenisType | null = null;
let lenisStop: (() => void) | null = null;

export const loadGsap = async () => {
  if (!gsapCorePromise) {
    gsapCorePromise = (async () => {
      const g = await import('gsap');
      const st = await import('gsap/ScrollTrigger');
      const gsap = g.default;
      gsap.registerPlugin(st.ScrollTrigger);
      return g;
    })();
  }
  return gsapCorePromise;
};

export const loadScrollTrigger = async () => {
  await loadGsap();
  return import('gsap/ScrollTrigger');
};

export const getLenis = (): LenisType | null => lenisInstance;

export const startSmoothScroll = async (): Promise<() => void> => {
  if (lenisStop) return lenisStop;

  const [{ default: Lenis }, g, st] = await Promise.all([
    import('lenis'),
    loadGsap(),
    loadScrollTrigger(),
  ]);
  const gsap = g.default;
  const { ScrollTrigger } = st;

  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    syncTouch: false, // keep native touch scrolling on mobile
    anchors: true, // let Lenis handle in-page anchor navigation smoothly
    autoRaf: false, // driven by GSAP's ticker instead
  });

  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  lenisInstance = lenis;
  lenisStop = () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    lenisInstance = null;
    lenisStop = null;
  };
  return lenisStop;
};

// ScrollTriggers created from dynamic imports miss the window 'load' event,
// so their measured positions go stale as heroes, fonts and images settle.
// Refresh on a short ladder plus when fonts are ready.
export const scheduleScrollTriggerRefresh = async (): Promise<void> => {
  const st = await loadScrollTrigger();
  const { ScrollTrigger } = st;
  [400, 1200, 3000].forEach((ms) => window.setTimeout(() => ScrollTrigger.refresh(), ms));
  if (document.fonts?.ready) {
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
};

// Programmatic scrolling that works whether or not Lenis is active.
export const scrollToTarget = (target: number | string | HTMLElement, immediate = false) => {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target as never, { immediate, duration: immediate ? 0 : 1.1 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
  } else if (target instanceof HTMLElement) {
    target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  }
};
