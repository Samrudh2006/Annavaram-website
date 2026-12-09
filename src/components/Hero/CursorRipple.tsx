import React, { useEffect, useRef } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';

// Cursor water ripple for the hero (PROJECT RATNAGIRI - reel effect 1, user-approved).
// A small 2D heightfield canvas layered over the hero imagery with screen blending:
// moving the pointer disturbs the field, and the damping propagation reads as a
// subtle water shimmer over the temple photo. Not a WebGL scene; CPU cost is a
// ~100k-cell Float32Array pass, downscaled 3x from the hero box.
//
// Perf/accessibility contract:
// - disabled under reduced motion, on coarse pointers (touch), and below lg
// - pointer-events: none, aria-hidden - decoration only
// - pauses when the hero leaves the viewport or the tab is hidden
// - canvas, transform/opacity only; no layout work in the loop
export const CursorRipple: React.FC = () => {
  const { reducedMotion } = useAccessibility();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.innerWidth < 1024) return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SCALE = 3;
    const DAMPING = 0.986;
    const STRENGTH = 420;
    let w = 1;
    let h = 1;
    let buf1 = new Float32Array(1);
    let buf2 = new Float32Array(1);
    let img: ImageData | null = null;

    const resize = () => {
      w = Math.max(1, Math.floor(parent.clientWidth / SCALE));
      h = Math.max(1, Math.floor(parent.clientHeight / SCALE));
      canvas.width = w;
      canvas.height = h;
      buf1 = new Float32Array(w * h);
      buf2 = new Float32Array(w * h);
      img = ctx.createImageData(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const disturb = (clientX: number, clientY: number) => {
      const rect = parent.getBoundingClientRect();
      const x = Math.floor((clientX - rect.left) / SCALE);
      const y = Math.floor((clientY - rect.top) / SCALE);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const px = x + dx;
          const py = y + dy;
          if (px > 0 && px < w - 1 && py > 0 && py < h - 1) {
            buf1[py * w + px] = STRENGTH / (1 + Math.abs(dx) + Math.abs(dy));
          }
        }
      }
    };

    const onMove = (e: PointerEvent) => disturb(e.clientX, e.clientY);
    parent.addEventListener('pointermove', onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(parent);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden || !img) return;
      // propagate
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const i = row + x;
          buf2[i] = ((buf1[i - 1] + buf1[i + 1] + buf1[i - w] + buf1[i + w]) / 2 - buf2[i]) * DAMPING;
        }
      }
      const tmp = buf1;
      buf1 = buf2;
      buf2 = tmp;
      // shade: highlight from the horizontal gradient, like light on water
      const data = img.data;
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const i = row + x;
          const shade = buf1[i + 1] - buf1[i - 1] + buf1[i + w] - buf1[i - w];
          const a = Math.min(64, Math.abs(shade) * 0.55);
          const p = i * 4;
          data[p] = 255;
          data[p + 1] = 244;
          data[p + 2] = 224;
          data[p + 3] = shade > 0 ? a : a * 0.55;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      parent.removeEventListener('pointermove', onMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] h-full w-full opacity-70 mix-blend-screen"
    />
  );
};
