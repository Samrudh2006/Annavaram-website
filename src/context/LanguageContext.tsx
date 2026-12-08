import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'te';

export interface BilingualText {
  en: string;
  te: string;
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: BilingualText | string, teFallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('annavaram-lang');
    return saved === 'te' ? 'te' : 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem('annavaram-lang', next);
  };

  const toggleLang = () => setLang(lang === 'en' ? 'te' : 'en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (text: BilingualText | string, teFallback?: string): string => {
    if (typeof text === 'string') {
      return lang === 'te' && teFallback ? teFallback : text;
    }
    return lang === 'te' ? text.te : text.en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
