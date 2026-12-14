// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://lumen.risesitelab.com',
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    // Keep vendor prefixes (-webkit-backdrop-filter) for older iOS Safari; Vite 8 would drop them.
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
  },
  build: {
    inlineStylesheets: 'auto',
    // /privacy → privacy.html so Cloudflare Pages serves the canonical URL without a trailing-slash redirect
    format: 'file',
  },
  // Astro 7 defaults to 'jsx' whitespace rules, which remove spaces between inline elements.
  compressHTML: true,
});
