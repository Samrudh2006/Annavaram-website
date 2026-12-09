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

export default defineConfig({
  base,
  plugins: [prefixPublicAssets(), serviceWorker(), react(), tailwindcss()],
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
