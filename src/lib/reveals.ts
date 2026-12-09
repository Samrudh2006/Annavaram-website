// PROJECT RATNAGIRI - Stage C: cinematic reveal effects for existing sections.
// One ScrollTrigger context per page; every effect is transform/opacity/clip only,
// fires once (except parallax scrubs), and never runs under reduced motion.
// Markup hooks:
//   [data-reveal="clip"]     image wrapper: bottom-up clip reveal + inner img settle
//   [data-reveal="fade"]     sacred/deity imagery: opacity-only reveal, no transform
//   [data-reveal="fade-up"]  block: small rise + fade
//   [data-parallax="N"]      cover image: gentle yPercent scrub of +/-N/2 percent
//   [data-reveal-words]      heading with .reveal-word spans: staggered word rise

import { loadGsap, scheduleScrollTriggerRefresh } from './motionCore';

export const initCinematicReveals = async (root: HTMLElement): Promise<() => void> => {
  const g = await loadGsap(); // registering ScrollTrigger happens inside loadGsap
  const gsap = g.default;

  // Stage G: on touch / small screens drop the scrubbed parallax (jank-prone with the
  // collapsing address bar and costly on mid-range phones) and tighten the reveals.
  const lite =
    window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(max-width: 767px)').matches;
  const speed = lite ? 0.7 : 1;

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
      const img = el.querySelector('img');
      const stg = { trigger: el, start: 'top 84%', once: true } as const;
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 0% 88% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05 * speed, ease: 'power3.out', scrollTrigger: stg }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.12 },
          { scale: 1, duration: 1.35 * speed, ease: 'power2.out', scrollTrigger: stg }
        );
      }
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.1 * speed,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="fade-up"]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: lite ? 16 : 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75 * speed,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      if (lite) return; // static on mobile: no scrub, no scale
      const amt = Math.min(14, Math.abs(parseFloat(el.dataset.parallax || '8'))) / 2;
      gsap.set(el, { scale: 1 + amt / 50 });
      gsap.fromTo(
        el,
        { yPercent: -amt },
        {
          yPercent: amt,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal-words]').forEach((h) => {
      const words = h.querySelectorAll('.reveal-word');
      if (!words.length) return;
      gsap.fromTo(
        words,
        { y: '0.85em', autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65 * speed,
          stagger: 0.045 * speed,
          ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 88%', once: true },
        }
      );
    });
  }, root);

  void scheduleScrollTriggerRefresh();
  return () => ctx.revert();
};
