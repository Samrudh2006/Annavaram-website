import React from 'react';

export const TempleArchDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center justify-center gap-4 my-2 ${className}`}>
    <span className="h-[1px] flex-1 max-w-28 bg-gradient-to-r from-transparent to-[#C49A52]/70" />
    <svg
      viewBox="0 0 64 24"
      className="w-12 h-5 text-[#C49A52]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 20 C16 20 20 8 32 4 C44 8 48 20 60 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="12" r="2.5" fill="currentColor" />
      <circle cx="20" cy="16" r="1.2" fill="currentColor" opacity="0.75" />
      <circle cx="44" cy="16" r="1.2" fill="currentColor" opacity="0.75" />
    </svg>
    <span className="h-[1px] flex-1 max-w-28 bg-gradient-to-l from-transparent to-[#C49A52]/70" />
  </div>
);
