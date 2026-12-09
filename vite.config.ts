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
      const shell = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', ...assets.filter((a) => !/vendor-three/.test(a))];
      const tpl = fs.readFileSync(path.resolve('public/sw.template.js'), 'utf8');
      const version = Date.now().toString(36);
      fs.writeFileSync(path.join(dist, 'sw.js'), tpl.replace('__VERSION__', version).replace('__SHELL__', JSON.stringify(shell)));
      fs.rmSync(path.join(dist, 'sw.template.js'), { force: true });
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
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
        out = out.replace(/(<meta property="og:url" content="[^"]*?)\/?(")/, `$1${route}/$2`);
        // Same URL as og:url, so every route shell declares one canonical address.
        const canonical = /<meta property="og:url" content="([^"]*)"/.exec(out)?.[1];
        if (canonical) out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
        // The admin preview is a demo surface, not a public page: keep it out of search indexes.
        if (route === '/admin') out = out.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
        const dir = path.join(dist, route.slice(1));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), out);
      }
    },
  };
}

export default defineConfig({
  base,
  plugins: [prefixPublicAssets(), serviceWorker(), routeShells(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/leaflet')) return 'vendor-map';
          if (id.includes('node_modules/swiper')) return 'vendor-swiper';
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-')) return 'vendor-motion';
          if (id.includes('node_modules/react')) return 'vendor-react';
        },
      },
    },
  },
});
