import React from 'react';

export type BrandIconName =
  | 'bell'
  | 'clock'
  | 'conch'
  | 'kalash'
  | 'lamp'
  | 'lotus'
  | 'namaste'
  | 'phone'
  | 'pin'
  | 'temple'
  | 'tulasi';

export type BrandIconTone = 'maroon' | 'gold';

interface BrandIconProps {
  name: BrandIconName;
  tone?: BrandIconTone;
  className?: string;
}

// Base-aware so the same path works at / and under the GitHub Pages sub-path.
const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export const BrandIcon: React.FC<BrandIconProps> = ({ name, tone = 'maroon', className = 'h-5 w-auto' }) => (
  <img
    src={`${base}images/brand/icons/${name}-${tone}.webp`}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    className={`shrink-0 object-contain ${className}`}
  />
);
