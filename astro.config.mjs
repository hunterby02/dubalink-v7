import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dubalink.ae',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  alias: {
    '@': './src',
  },
  prefetch: true,
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});