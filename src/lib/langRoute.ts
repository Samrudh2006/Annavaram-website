// Language lives in the URL, not only in localStorage: /te/about is the Telugu
// About page, /hi/about the Hindi one, /about English. That gives each language
// its own shareable address and lets search engines index the Telugu pages with
// hreflang alternates instead of one page that swaps its text after load.
export type UrlLang = 'en' | 'te' | 'hi';

const PREFIXES: Array<{ prefix: string; lang: UrlLang }> = [
  { prefix: '/te', lang: 'te' },
  { prefix: '/hi', lang: 'hi' },
];

/** Split a router path into its language and the language-free path. */
export function splitLangPath(pathname: string): { lang: UrlLang; path: string } {
  for (const { prefix, lang } of PREFIXES) {
    if (pathname === prefix) return { lang, path: '/' };
    if (pathname.startsWith(`${prefix}/`)) return { lang, path: pathname.slice(prefix.length) || '/' };
  }
  return { lang: 'en', path: pathname || '/' };
}

/** Add the language prefix to a language-free router path. English has none. */
export function withLang(path: string, lang: UrlLang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

/** The site base path (e.g. /Annavaram-website) without a trailing slash. */
export function siteBase(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '');
}

/** Strip the deployment base from a DOM href, leaving a router path. */
export function stripBase(href: string): string {
  const base = siteBase();
  if (!base) return href;
  if (href === base) return '/';
  return href.startsWith(`${base}/`) ? href.slice(base.length) : href;
}
