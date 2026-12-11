import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const base = process.env.VITE_BASE ?? '/';

// Deployment only: when the site is served from a sub-path (GitHub Pages project site),
// prefix root-absolute public asset paths written in source code.
function prefixPublicAssets(): Plugin {
  return {
    name: 'prefix-public-assets',
    enforce: 'pre',
    transform(code, id) {
      if (base === '/' || !/\.(tsx?|jsx?)$/.test(id) || id.includes('node_modules')) return null;
      const out = code.replace(/(["'`])\/(images\/|media\/|favicon\.svg|icons\.svg)/g, `$1${base}$2`);
      return out === code ? null : { code: out, map: null };
    },
  };
}

// Inlines the one built stylesheet into index.html, so the first paint does not
// wait on a render-blocking CSS request. Every page shell below is generated
// from this file, so all routes get the same inline copy.
function inlineStylesheet(): Plugin {
  return {
    name: 'annavaram-inline-css',
    apply: 'build',
    async closeBundle() {
      const fs = await import('node:fs');
      const path = await import('node:path');
      const dist = path.resolve('dist');
      const file = path.join(dist, 'index.html');
      if (!fs.existsSync(file)) return;
      let html = fs.readFileSync(file, 'utf8');
      const link = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/;
      const m = link.exec(html);
      if (!m) return;
      const rel = m[1].startsWith(base) ? m[1].slice(base.length) : m[1];
      const cssPath = path.join(dist, rel.replace(/^\//, ''));
      if (!fs.existsSync(cssPath)) return;
      const css = fs.readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style');
      html = html.replace(m[0], `<style>${css}</style>`);
      fs.writeFileSync(file, html);
    },
  };
}

// Writes dist/sw.js with the list of built JS/CSS files to precache.
function serviceWorker(): Plugin {
  return {
    name: 'annavaram-sw',
    apply: 'build',
    async closeBundle() {
      const fs = await import('node:fs');
      const path = await import('node:path');
      const dist = path.resolve('dist');
      const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => f.isDirectory() ? walk(path.join(d, f.name)) : [path.join(d, f.name)]);
      const assets = walk(path.join(dist, 'assets')).map((f) => path.relative(dist, f).split(path.sep).join('/'));
      const shell = ['./', 'index.html', 'offline.html', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', ...assets.filter((a) => !/vendor-three/.test(a))];
      const tpl = fs.readFileSync(path.resolve('public/sw.template.js'), 'utf8');
      const version = Date.now().toString(36);
      fs.writeFileSync(path.join(dist, 'sw.js'), tpl.replace('__VERSION__', version).replace('__SHELL__', JSON.stringify(shell)));
      fs.rmSync(path.join(dist, 'sw.template.js'), { force: true });
      // GitHub Pages serves 404.html for unknown paths. A copy of the built
      // index keeps deep links (and a refresh mid-visit) inside the app, but a
      // plain copy also advertised itself as the home page: a mistyped address
      // answered with the home title and a canonical pointing at '/'. This copy
      // says what it is and asks not to be indexed.
      const notFound = fs
        .readFileSync(path.join(dist, 'index.html'), 'utf8')
        .replace(/<title>[^<]*<\/title>/, '<title>Page Not Found | Annavaram Devasthanam</title>')
        .replace(
          /(<meta\s+name="description"\s+content=")[^"]*(")/,
          '$1That page is not part of the Annavaram Devasthanam guide. Use the menu for darshan timings, sevas, festivals, the gallery and the pilgrim planner.$2',
        )
        .replace(/(<meta\s+property="og:title" content=")[^"]*(")/, '$1Page Not Found | Annavaram Devasthanam$2')
        .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, '$1That page is not part of the Annavaram Devasthanam guide.$2')
        .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, '$1Page Not Found | Annavaram Devasthanam$2')
        .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, '$1That page is not part of the Annavaram Devasthanam guide.$2')
        .replace(/\s*<link rel="canonical"[^>]*>/, '')
        .replace(/\s*<link rel="alternate"[^>]*hreflang[^>]*>/g, '')
        .replace('</head>', '    <meta name="robots" content="noindex, follow" />\n  </head>');
      fs.writeFileSync(path.join(dist, '404.html'), notFound);
    },
  };
}


// One real index.html per route (dist/about/index.html ...), so direct links answer HTTP 200
// on static hosts, with the route's own title and description in the HTML.
function routeShells(): Plugin {
  return {
    name: 'annavaram-route-shells',
    apply: 'build',
    async closeBundle() {
      const fs = await import('node:fs');
      const path = await import('node:path');
      const dist = path.resolve('dist');
      const app = fs.readFileSync(path.resolve('src/App.tsx'), 'utf8');
      const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
      const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      const re = /'(\/[a-z-]+)':\s*\{\s*title:\s*'([^']*)',\s*description:\s*'([^']*)'/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(app))) {
        const [, route, title, desc] = m;
        let out = html
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace(/(<meta\s+property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          // Share previews read og:description and the twitter tags, so leaving
          // them at the home page's wording made every page link look alike.
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`);
        out = out.replace(/(<meta property="og:url" content="[^"]*?)\/?(")/, `$1${route}/$2`);
        // Same URL as og:url, so every route shell declares one canonical address.
        const canonical = /<meta property="og:url" content="([^"]*)"/.exec(out)?.[1];
        if (canonical) out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
        // The admin preview is a demo surface, not a public page: keep it out of search indexes.
        if (route === '/admin') out = out.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
        const dir = path.join(dist, route.slice(1));
        fs.mkdirSync(dir, { recursive: true });
        // hreflang alternates: the same page in English and Telugu, so search
        // engines index each language separately instead of one swapping page.
        const origin = 'https://samrudh2006.github.io';
        const site = `${origin}${base}`.replace(/\/$/, '');
        const enUrl = `${site}${route === '/' ? '/' : `${route}/`}`;
        const teUrl = `${site}/te${route === '/' ? '/' : `${route}/`}`;
        const alternates = [
          `    <link rel="alternate" hreflang="en" href="${enUrl}" />`,
          `    <link rel="alternate" hreflang="te" href="${teUrl}" />`,
          `    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
        ].join('\n');
        out = out.replace('</head>', `${alternates}\n  </head>`);
        fs.writeFileSync(path.join(dir, 'index.html'), out);
        // Telugu shell: same markup, its own address, declared as Telugu.
        const teOut = out
          .replace('<html lang="en">', '<html lang="te">')
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} | తెలుగు</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${teUrl}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${teUrl}$2`)
          .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1te_IN$2`);
        const teDir = path.join(dist, 'te', route.slice(1));
        fs.mkdirSync(teDir, { recursive: true });
        fs.writeFileSync(path.join(teDir, 'index.html'), teOut);
      }

      // The home page is not in the loop above (its route key is just '/'),
      // so it gets the same alternates and its own Telugu shell here.
      const originHome = 'https://samrudh2006.github.io';
      const siteHome = `${originHome}${base}`.replace(/\/$/, '');
      const enHome = `${siteHome}/`;
      const teHome = `${siteHome}/te/`;
      const homeAlts = [
        `    <link rel="alternate" hreflang="en" href="${enHome}" />`,
        `    <link rel="alternate" hreflang="te" href="${teHome}" />`,
        `    <link rel="alternate" hreflang="x-default" href="${enHome}" />`,
      ].join('\n');
      let home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
      if (!home.includes('hreflang=')) {
        home = home.replace('</head>', `${homeAlts}\n  </head>`);
        fs.writeFileSync(path.join(dist, 'index.html'), home);
      }
      const teHomeHtml = home
        .replace('<html lang="en">', '<html lang="te">')
        .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${teHome}$2`)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${teHome}$2`);
      fs.mkdirSync(path.join(dist, 'te'), { recursive: true });
      fs.writeFileSync(path.join(dist, 'te', 'index.html'), teHomeHtml);
    },
  };
}

// Preload the faces the first screen uses, so they arrive before first paint instead
// of swapping in later and shifting the hero. The Telugu face is a tiny subset of the
// hero eyebrow's glyphs, so this costs about 8 KB rather than the full 121 KB family.
function preloadFirstScreenFonts(): Plugin {
  return {
    name: 'annavaram-preload-fonts',
    apply: 'build',
    async closeBundle() {
      const fs = await import('node:fs');
      const path = await import('node:path');
      const dist = path.resolve('dist');
      const assetsDir = path.join(dist, 'assets');
      const indexHtml = path.join(dist, 'index.html');
      if (!fs.existsSync(assetsDir) || !fs.existsSync(indexHtml)) return;
      const wanted = [/^Spectral-600-.*\.woff2$/, /^Inter-400-.*\.woff2$/, /^NotoSansTelugu-400-hero-.*\.woff2$/];
      const files = fs.readdirSync(assetsDir).filter((f) => wanted.some((re) => re.test(f)));
      if (!files.length) return;
      const links = files
        .map((f) => `    <link rel="preload" as="font" type="font/woff2" href="${base}assets/${f}" crossorigin />`)
        .join('\n');
      const html = fs.readFileSync(indexHtml, 'utf8');
      if (html.includes('as="font"')) return;
      fs.writeFileSync(indexHtml, html.replace('</head>', `${links}\n  </head>`));
      console.log(`[preload] ${files.length} first-screen font(s) preloaded`);
    },
  };
}

export default defineConfig({
  base,
  plugins: [inlineStylesheet(), prefixPublicAssets(), serviceWorker(), routeShells(), preloadFirstScreenFonts(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/leaflet')) return 'vendor-map';
          if (id.includes('node_modules/swiper')) return 'vendor-swiper';
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (id.includes('node_modules/react')) return 'vendor-react';
        },
      },
    },
  },
});
