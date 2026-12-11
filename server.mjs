// Railway giriş noktası: güvenlik başlıklarını TÜM yanıtlara (statik sayfa, /_astro/*, 404, /api) ekler,
// sonra Astro'nun node sunucusunu başlatır. Astro middleware'i statik dosyalara uygulanmadığı için başlıklar burada eklenir.
// CSP: sayfadaki satır içi script'lerin SHA-256 hash'leri başlangıçta dist/client/**/*.html'den hesaplanır (nonce/unsafe-inline yok).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.join(root, 'dist', 'client');

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// style-src 'unsafe-inline': sayfalarda style="" öznitelikleri (animasyon gecikmeleri, avatar boyutu) var; hash'lenemezler.
const buildCsp = (scriptHashes) =>
  [
    "default-src 'self'",
    `script-src 'self'${scriptHashes.map((h) => ` 'sha256-${h}'`).join('')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');

const DEFAULT_CSP = buildCsp([]);
const pageCsp = new Map(); // '/iletisim' -> politika; '/404' -> 404 sayfası

function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(full);
    else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(full, 'utf-8');
      const hashes = new Set();
      for (const m of html.matchAll(/<script(?![^>]*\ssrc=)(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)) {
        hashes.add(crypto.createHash('sha256').update(m[1]).digest('base64'));
      }
      let route = '/' + path.relative(clientDir, full).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
      route = route.replace(/(.)\/+$/, '$1');
      pageCsp.set(route, buildCsp([...hashes]));
    }
  }
}
try {
  scan(clientDir);
} catch (e) {
  console.error('[server] CSP hash taraması başarısız, taban politika kullanılacak:', e.message);
}

const originalWriteHead = http.ServerResponse.prototype.writeHead;
http.ServerResponse.prototype.writeHead = function (...args) {
  if (!this.headersSent) {
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
      if (!this.hasHeader(k)) this.setHeader(k, v);
    }
    const argHeaders = args.find((a) => a && typeof a === 'object' && !Array.isArray(a)) ?? {};
    const ctype = String(
      this.getHeader('Content-Type') ?? Object.entries(argHeaders).find(([k]) => k.toLowerCase() === 'content-type')?.[1] ?? '',
    );
    // Sayfa yolu eşleşirse (200 ve koşullu istekte 304 dahil) o sayfanın hash'li politikası; 404 HTML'i /404 sayfasınınkini alır.
    const status = typeof args[0] === 'number' ? args[0] : this.statusCode;
    const route = (this.req?.url ?? '/').split('?')[0].replace(/(.)\/+$/, '$1');
    let csp = pageCsp.get(route);
    if (status === 404 && /text\/html/.test(ctype)) csp = pageCsp.get('/404');
    csp ??= DEFAULT_CSP;
    this.setHeader('Content-Security-Policy', csp);
  }
  return originalWriteHead.apply(this, args);
};

await import('./dist/server/entry.mjs');
