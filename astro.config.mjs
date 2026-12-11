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
  },
  build: {
    inlineStylesheets: 'auto',
    // /privacy → privacy.html so Cloudflare Pages serves the canonical URL without a trailing-slash redirect
    format: 'file',
  },
  compressHTML: true,
});
