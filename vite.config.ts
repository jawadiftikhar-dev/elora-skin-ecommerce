import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages project sites live under /<repository>/.
// Set VITE_BASE_PATH in CI; local development defaults to root.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1100,
  },
});
