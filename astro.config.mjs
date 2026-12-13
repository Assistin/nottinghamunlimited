// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static marketing site for Cloudflare Pages.
// Astro 7's official @astrojs/cloudflare adapter targets Workers SSR;
// this rebuild is fully prerendered and deploys `dist/` to Pages with
// public/_headers and public/_redirects. Keep @astrojs/cloudflare in
// package.json for a future Pages Function / Workers path if needed.

// https://astro.build/config
export default defineConfig({
  site: 'https://www.nottinghamunlimited.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // Cloudflare Pages serves /about from about.html without a trailing-slash redirect.
    format: 'file',
  },
  integrations: [sitemap()],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});

