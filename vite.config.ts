import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
