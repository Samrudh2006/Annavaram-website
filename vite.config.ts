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

export default defineConfig({
  base,
  plugins: [prefixPublicAssets(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/leaflet')) return 'vendor-map';
          if (id.includes('node_modules/swiper')) return 'vendor-swiper';
          if (id.includes('node_modules/gsap') || id.includes('node_modules/framer-motion')) return 'vendor-motion';
          if (id.includes('node_modules/react')) return 'vendor-react';
        },
      },
    },
  },
});
