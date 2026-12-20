import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { securityHeaders } from './config/securityHeaders.ts';
import { swPlugin } from './config/swPlugin.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), swPlugin()],
  // `npm run preview` / `preview:lan` serve the production build WITH the production security headers.
  preview: { headers: securityHeaders },
  build: { sourcemap: false },
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
    css: false,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/tests/**', 'src/main.tsx', 'src/vite-env.d.ts', 'src/types/**'],
      thresholds: { lines: 85, statements: 85, functions: 80, branches: 75 },
    },
  },
});
