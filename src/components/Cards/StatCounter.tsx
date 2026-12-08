import React, { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: BilingualText;
}

export const StatCounter: React.FC<StatCounterProps> = ({ value, suffix = '', label }) => {
  const { reducedMotion } = useAccessibility();
  const { t, lang } = useLanguage();
  const [animatedValue, setAnimatedValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const duration = 1100;
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setAnimatedValue(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, reducedMotion]);

  const display = reducedMotion ? value : animatedValue;

  return (
    <div ref={ref} className="text-center px-4 py-3">
      <p className="font-display text-3xl sm:text-4xl font-semibold text-[#C49A52]">
        {display}
        <span className="text-xl sm:text-2xl">{suffix}</span>
      </p>
      <p className={`mt-1 text-xs sm:text-sm text-[#F4EBDD]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
        {t(label)}
      </p>
    </div>
  );
};
