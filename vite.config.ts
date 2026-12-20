import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Relatieve base: de build draait zowel op GitHub Pages (/wiscode/) als in een
// claude.ai-artifact of elke andere statische host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    testTimeout: 60000,
  },
});
