import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';

interface PageHeroProps {
  eyebrow: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  breadcrumb: BilingualText;
  image: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  image,
}) => {
  const { t, lang } = useLanguage();

  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 bg-[#17100F] text-[#F4EBDD] overflow-hidden">
      <img
        src={image}
        alt={t(title)}
        className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#17100F]/85 via-[#351018]/75 to-[#17100F]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#C49A52]">
          <Link to="/" className="hover:underline">
            {t({ en: 'Home', te: 'ముఖపేజీ' })}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
          <span className="text-[#F4EBDD]/90">{t(breadcrumb)}</span>
        </nav>

        <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#C49A52] font-semibold mb-3">
          {t(eyebrow)}
        </p>
        <h1
          className={`font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F4EBDD] max-w-4xl leading-[1.1] ${
            lang === 'te' ? 'font-telugu !leading-snug' : ''
          }`}
        >
          {t(title)}
        </h1>
        <p
          className={`mt-4 text-base sm:text-lg text-[#F4EBDD]/85 max-w-2xl leading-relaxed ${
            lang === 'te' ? 'font-telugu' : ''
          }`}
        >
          {t(subtitle)}
        </p>
      </div>
    </section>
  );
};
