import React from 'react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';
import { TempleArchDivider } from './HeritageMotifs';
import { BrandIcon, type BrandIconName } from '../Brand/BrandIcon';

interface SectionHeadingProps {
  eyebrow?: BilingualText;
  showEyebrow?: boolean;
  title: BilingualText;
  icon?: BrandIconName;
  subtitle?: BilingualText;
  align?: 'left' | 'center';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  showEyebrow = false,
  title,
  icon,
  subtitle,
  align = 'center',
  dark = false,
}) => {
  const { t, lang } = useLanguage();
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl'} space-y-3`}>
      {icon && (
        <div className={isCenter ? 'flex justify-center' : 'flex'}>
          <BrandIcon name={icon} tone={dark ? 'gold' : 'maroon'} className="h-10 w-auto" />
        </div>
      )}
      {showEyebrow && eyebrow && (
        <p className={`text-xs uppercase tracking-widest font-semibold ${dark ? 'text-[#F5A623]' : 'text-[#8A5A00]'}`}>
          {t(eyebrow)}
        </p>
      )}
      <h2
        data-reveal-words
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.14] ${
          dark ? 'text-[#FBF7F0]' : 'text-[#2E0B14]'
        } ${lang === 'te' ? 'font-telugu !leading-snug' : ''}`}
      >
        {t(title)
          .split(/(\s+)/)
          .map((part, i) =>
            /^\s+$/.test(part) ? (
              part
            ) : (
              <span key={i} className="reveal-word inline-block">
                {part}
              </span>
            )
          )}
      </h2>
      {isCenter && (
        <div className="pt-1">
          <TempleArchDivider />
        </div>
      )}
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            dark ? 'text-[#FBF7F0]/80' : 'text-[#2E0B14]/75'
          } ${lang === 'te' ? 'font-telugu' : ''}`}
        >
          {t(subtitle)}
        </p>
      )}
    </div>
  );
};
