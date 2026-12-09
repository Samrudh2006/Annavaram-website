import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'te' | 'hi';

export interface BilingualText {
  en: string;
  te: string;
  hi?: string;
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: BilingualText | string, teFallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const LANG_CYCLE: Language[] = ['en', 'te', 'hi'];

const normalize = (v: string | null): Language =>
  v === 'te' ? 'te' : v === 'hi' ? 'hi' : 'en';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('annavaram-lang');
    return normalize(saved);
  });

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem('annavaram-lang', next);
  };

  const toggleLang = () => {
    const idx = LANG_CYCLE.indexOf(lang);
    setLang(LANG_CYCLE[(idx + 1) % LANG_CYCLE.length]);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (text: BilingualText | string, teFallback?: string): string => {
    if (typeof text === 'string') {
      if (lang === 'te' && teFallback) return teFallback;
      return text;
    }
    if (lang === 'te') return text.te;
    if (lang === 'hi') return text.hi ?? text.en;
    return text.en;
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
