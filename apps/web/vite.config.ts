/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    // Scope Vitest to real unit tests only — without this, its default *.spec.ts glob also
    // matches tests-e2e/*.spec.ts (Playwright specs), and Playwright's test() isn't compatible
    // with Vitest's runner, so it fails every CI run with "did not expect test() to be called here".
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
  server: {
    port: Number(process.env.WEB_PORT ?? 5173),
    proxy: {
      // Trailing slash matters: a bare '/api' prefix also matches the '/api-workspace' SPA
      // route as a string prefix, silently routing it to the backend (404) instead of React.
      '/api/': {
        target: `http://localhost:${process.env.API_PORT ?? 3000}`,
        changeOrigin: true,
      },
    },
  },
});
