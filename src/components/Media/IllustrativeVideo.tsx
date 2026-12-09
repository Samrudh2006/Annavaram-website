import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { teLabel } from '../../data/teLabels';
import { useAccessibility } from '../../context/AccessibilityContext';

interface IllustrativeVideoProps {
  src: string;
  poster: string;
  alt: string;
  caption?: string;
  className?: string;
}

/** Muted looping clip that loads only when scrolled near, with a photo poster and an "Illustrative (AI)" label. */
export const IllustrativeVideo: React.FC<IllustrativeVideoProps> = ({ src, poster, alt, caption, className = '' }) => {
  const { lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  return (
    <figure ref={ref} className={`relative overflow-hidden rounded-2xl border border-[#F5A623]/40 bg-[#2E0B14] shadow-2xl ${className}`}>
      <img src={poster} alt={alt} width={960} height={540} loading="lazy" className="block w-full h-auto aspect-video object-cover" />
      {near && !reducedMotion && (
        <video
          aria-hidden="true"
          tabIndex={-1}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      <span className="absolute top-3 left-3 rounded-full bg-[#2E0B14]/90 border border-[#F5A623]/55 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F5A623]">
        {teLabel('Illustrative (AI)', lang)}
      </span>
      {caption && (
        <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#2E0B14]/90 to-transparent px-4 pb-3 pt-8 text-left text-xs sm:text-sm text-[#FBF7F0]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
