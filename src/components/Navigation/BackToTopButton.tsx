import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { reducedMotion } = useAccessibility();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-16 left-3 sm:bottom-20 sm:left-5 z-[55] p-3 rounded-full bg-[#2E0B14]/90 hover:bg-[#2E0B14] text-[#F5A623] border border-[#F5A623]/50 shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};
