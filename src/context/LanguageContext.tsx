import React, { createContext, useContext, useEffect, useState } from 'react';
import { splitLangPath, stripBase } from '../lib/langRoute';

export type Language = 'en' | 'te' | 'hi';

export interface BilingualText {
  en: string;
  te: string;
  hi?: string;
}

interface LanguageContextValue {
  lang: Language;
  /** Switch language. Rewrites the URL prefix too unless syncUrl is false. */
  setLang: (lang: Language, opts?: { syncUrl?: boolean }) => void;
  toggleLang: () => void;
  t: (text: BilingualText | string, teFallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const LANG_CYCLE: Language[] = ['en', 'te', 'hi'];

const normalize = (v: string | null): Language =>
  v === 'te' ? 'te' : v === 'hi' ? 'hi' : 'en';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    // The URL wins over the stored preference: /te/about must render Telugu
    // even for a visitor whose last choice was English.
    const fromUrl = splitLangPath(stripBase(window.location.pathname)).lang;
    if (fromUrl !== 'en') return normalize(fromUrl);
    const saved = localStorage.getItem('annavaram-lang');
    return normalize(saved);
  });

  const setLang = (next: Language, opts?: { syncUrl?: boolean }) => {
    setLangState(next);
    localStorage.setItem('annavaram-lang', next);
    // The URL is kept in step by LanguageRouteSync inside the router, which can
    // navigate properly instead of rewriting history behind the router's back.
    void opts;
  };

  const toggleLang = () => {
    const idx = LANG_CYCLE.indexOf(lang);
    setLang(LANG_CYCLE[(idx + 1) % LANG_CYCLE.length]);
  };

  useEffect(() => {
    // Hindi is only partly translated and falls back to English text, so the
    // page is declared English until the Hindi translation is complete.
    document.documentElement.lang = lang === 'hi' ? 'en' : lang;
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
