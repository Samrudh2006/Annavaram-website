import React, { useEffect, useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const { reducedMotion } = useAccessibility();

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[65] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#F5A623] via-[#F5A623] to-[#F5A623] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
