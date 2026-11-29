import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Относительные пути — сайт одинаково работает на GitHub Pages и на домене Timeweb (корень).
const base = process.env.VITE_BASE_PATH ?? './';

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});