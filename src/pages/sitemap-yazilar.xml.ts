// Yazı sayfalarının site haritası (çalışma anında). sitemap-index.xml'e astro.config.mjs'teki customSitemaps ile girer.
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/medium';
import { SITE } from '../config';

export const prerender = false;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const { posts, source } = await getPosts();
  // Statik yedekte tam metin yok; o sayfalar noindex olduğu için haritaya girmez.
  const urls = source === 'static' ? [] : posts;
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((p) => `  <url><loc>${esc(`${SITE.url}/yazilar/${p.slug}/`)}</loc><lastmod>${esc(p.updated ?? p.published)}</lastmod></url>`)
      .join('\n') +
    (urls.length ? '\n' : '') +
    '</urlset>\n';
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
};
