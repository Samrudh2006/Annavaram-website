import React from 'react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';

interface SectionHeadingProps {
  eyebrow: BilingualText;
  title: BilingualText;
  subtitle?: BilingualText;
  align?: 'left' | 'center';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) => {
  const { t, lang } = useLanguage();
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl'} space-y-3`}>
      <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-[#C49A52]">
        {t(eyebrow)}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.14] ${
          dark ? 'text-[#F4EBDD]' : 'text-[#351018]'
        } ${lang === 'te' ? 'font-telugu !leading-snug' : ''}`}
      >
        {t(title)}
      </h2>
      {isCenter && (
        <div className="pt-1 flex justify-center">
          <img
            src="/images/brand/lotus-divider.webp"
            alt=""
            aria-hidden="true"
            className="h-5 w-auto opacity-80"
          />
        </div>
      )}
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            dark ? 'text-[#F4EBDD]/80' : 'text-[#76685A]'
          } ${lang === 'te' ? 'font-telugu' : ''}`}
        >
          {t(subtitle)}
        </p>
      )}
    </div>
  );
};
