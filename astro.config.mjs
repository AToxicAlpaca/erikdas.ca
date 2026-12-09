// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://erikdas.ca',
  output: 'static',
  integrations: [mdx(), react(), sitemap()],
  vite: {
    // three.js is big; it only loads on pages with a 3D viewer (client:visible).
    build: { chunkSizeWarningLimit: 1200 },
  },
});
