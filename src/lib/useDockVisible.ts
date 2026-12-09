import { useEffect, useState } from 'react';

// Whether the floating utility controls (accessibility + back to top) should be
// on screen. On phones they tuck away while the visitor scrolls down, so they
// never sit on top of the section heading that just arrived at the bottom edge;
// they come back on any upward scroll or near the top. Wider screens: always on.
export const useDockVisible = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let last = window.scrollY;

    const evaluate = () => {
      const y = window.scrollY;
      if (window.matchMedia('(min-width: 640px)').matches) {
        setVisible(true);
        last = y;
        return;
      }
      if (y < 80) setVisible(true);
      else if (y - last > 8) setVisible(false);
      else if (last - y > 8) setVisible(true);
      last = y;
    };

    window.addEventListener('scroll', evaluate, { passive: true });
    evaluate();
    return () => window.removeEventListener('scroll', evaluate);
  }, []);

  return visible;
};
