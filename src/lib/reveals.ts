// PROJECT RATNAGIRI - Stage C reveals, rebuilt without GSAP on the first-load path.
// The effects are the same (bottom-up clip, opacity fade, small rise, word stagger,
// gentle parallax) but they run as CSS transitions driven by IntersectionObserver and
// one passive scroll listener. GSAP stays for the pinned story and the hero tilt, which
// now load only when the visitor actually reaches them.
//
// Markup hooks (unchanged):
//   [data-reveal="clip"]     image wrapper: bottom-up clip reveal + inner img settle
//   [data-reveal="fade"]     sacred/deity imagery: opacity-only reveal, no transform
//   [data-reveal="fade-up"]  block: small rise + fade
//   [data-parallax="N"]      cover image: gentle yPercent scrub of +/-N/2 percent
//   [data-reveal-words]      heading with .reveal-word spans: staggered word rise

const STYLE_ID = 'annavaram-reveal-styles';

const CSS = `
[data-reveal]{transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1),clip-path 1.05s cubic-bezier(.22,1,.36,1)}
[data-reveal] img{transition:transform 1.35s cubic-bezier(.25,.46,.45,.94)}
[data-reveal="clip"].rv-hidden{clip-path:inset(0 0 88% 0)}
[data-reveal="clip"].rv-hidden img{transform:scale(1.12)}
[data-reveal="fade"].rv-hidden,[data-reveal="fade-up"].rv-hidden{opacity:0;visibility:hidden}
[data-reveal="fade-up"].rv-hidden{transform:translate3d(0,26px,0)}
[data-reveal-words] .reveal-word{display:inline-block;transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1)}
[data-reveal-words].rv-hidden .reveal-word{opacity:0;transform:translateY(.85em)}
@media (max-width:767px){[data-reveal="fade-up"].rv-hidden{transform:translate3d(0,16px,0)}}
@media (prefers-reduced-motion:reduce){
  [data-reveal],[data-reveal] img,[data-reveal-words] .reveal-word{transition:none!important}
  [data-reveal].rv-hidden,[data-reveal-words].rv-hidden .reveal-word{opacity:1!important;visibility:visible!important;transform:none!important;clip-path:none!important}
}
`;

const ensureStyles = () => {
  if (document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = CSS;
  document.head.appendChild(el);
};

export const initCinematicReveals = async (root: HTMLElement): Promise<() => void> => {
  ensureStyles();

  const lite =
    window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(max-width: 767px)').matches;

  const targets = Array.from(
    root.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-words]')
  );

  // Word stagger: the delay lives on each span, so no per-frame work is needed.
  targets.forEach((el) => {
    if (!el.hasAttribute('data-reveal-words')) return;
    el.querySelectorAll<HTMLElement>('.reveal-word').forEach((w, i) => {
      w.style.transitionDelay = `${Math.min(i * 45, 700)}ms`;
    });
  });

  // Start hidden, then reveal on approach. Anything already on screen reveals on the
  // next frame so the page never paints content that then jumps.
  targets.forEach((el) => el.classList.add('rv-hidden'));

  const reveal = (el: Element) => el.classList.remove('rv-hidden');

  let observer: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          observer?.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -16% 0px', threshold: 0 }
    );
    targets.forEach((el) => observer!.observe(el));
  } else {
    targets.forEach(reveal);
  }

  // Parallax: one passive scroll listener, batched into a single rAF frame.
  const parallax = lite
    ? []
    : Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]')).map((el) => ({
        el,
        amt: Math.min(14, Math.abs(parseFloat(el.dataset.parallax || '8'))) / 2,
      }));
  parallax.forEach(({ el, amt }) => {
    el.style.willChange = 'transform';
    el.style.transform = `scale(${1 + amt / 50})`;
  });

  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const vh = window.innerHeight;
      parallax.forEach(({ el, amt }) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const progress = (vh - rect.top) / (vh + rect.height);
        const clamped = Math.min(1, Math.max(0, progress));
        const y = (clamped * 2 - 1) * amt;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0) scale(${1 + amt / 50})`;
      });
    });
  };

  if (parallax.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  return () => {
    observer?.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (frame) window.cancelAnimationFrame(frame);
    parallax.forEach(({ el }) => {
      el.style.willChange = '';
    });
  };
};
