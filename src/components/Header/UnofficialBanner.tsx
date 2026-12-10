import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const UnofficialBanner: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div
      role="note"
      className="fixed top-0 left-0 right-0 z-[60] h-7 flex items-center justify-center px-2 bg-[#2E0B14] text-[#FBF7F0] text-[10.5px] sm:text-xs text-center leading-none border-b border-[#F5A623]/40"
    >
      <span className="truncate">
        {t({
          en: 'Unofficial site. Not the Devasthanam. Check annavaramdevasthanam.nic.in',
          te: 'అనధికారిక సైట్. దేవస్థానం కాదు. annavaramdevasthanam.nic.in చూడండి',
          hi: 'हिन्दी अनुवाद आंशिक है, शेष पृष्ठ अंग्रेज़ी में है। Hindi is only partly translated; the rest is English. Unofficial site.',
        })}
      </span>
    </div>
  );
};
