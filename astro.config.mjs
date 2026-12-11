// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Sayfalar varsayılan olarak statik (prerender) üretilir. Sunucuda çalışanlar: /api/iletisim (Resend),
// ana sayfa, /yazilar/, /yazilar/<slug>/ ve /sitemap-yazilar.xml (Medium RSS, src/lib/medium.ts).
export default defineConfig({
  site: 'https://ismailcankaratas.com.tr',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    // Sabit sayfalar build'de; yazılar çalışma anında /sitemap-yazilar.xml'den (indekse customSitemaps ile girer).
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/api/'),
      customSitemaps: ['https://ismailcankaratas.com.tr/sitemap-yazilar.xml'],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
