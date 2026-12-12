import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <main className="min-h-[80vh] pt-36 pb-20 bg-[#FBF7F0] text-[#2E0B14] flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center space-y-5 heritage-card p-8 sm:p-12">
        <p className="text-xs uppercase tracking-[0.26em] font-semibold text-[#F5A623]">
          404 · {t({ en: 'Page Not Found', te: 'పేజీ కనుగొనబడలేదు' })}
        </p>
        <h1 className={`font-display text-3xl sm:text-4xl font-semibold ${lang === 'te' ? 'font-telugu' : ''}`}>
          {t({ en: 'This Path Does Not Exist on Ratnagiri', te: 'ఈ పేజీ అందుబాటులో లేదు' })}
        </h1>
        <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
          {t({
            en: 'The link you followed may have moved or been mistyped. Return to the homepage or explore Darshan & Sevas.',
            te: 'మీరు వెతుకుతున్న పేజీ తరలించబడి ఉండవచ్చు. దయచేసి ముఖపేజీకి లేదా దర్శనం & సేవల పేజీకి వెళ్ళండి.',
          })}
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#F5A623]" />
            <span>{t({ en: 'Return Home', te: 'ముఖపేజీకి వెళ్ళండి' })}</span>
          </Link>
          <Link
            to="/darshan-sevas"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/35 text-xs font-semibold"
          >
            <Compass className="w-3.5 h-3.5 text-[#F5A623]" />
            <span>{t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు',
  hi: 'दर्शन एवं सेवाएं' })}</span>
          </Link>
        </div>
      </div>
    </main>
  );
};
