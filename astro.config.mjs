// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Sayfalar statik (prerender) üretilir; yalnız /api/iletisim sunucuda çalışır (Resend ile e-posta).
export default defineConfig({
  site: 'https://ismailcankaratas.com.tr',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/api/') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
