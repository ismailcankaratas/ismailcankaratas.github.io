// Railway giriş noktası: güvenlik başlıklarını TÜM yanıtlara (statik sayfa, /_astro/*, 404, /api) ekler,
// sonra Astro'nun node sunucusunu başlatır. Astro middleware'i statik dosyalara uygulanmadığı için başlıklar burada eklenir.
// CSP: satır içi script'lerin SHA-256 hash'leri (nonce/unsafe-inline yok). Statik sayfalar için başlangıçta
// dist/client/**/*.html'den hesaplanır; sunucuda render edilen HTML (ana sayfa, /yazilar) tamponlanır ve hash yanıt anında hesaplanır.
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
    // Yazı görselleri Medium CDN'inden gelir.
    "img-src 'self' data: https://cdn-images-1.medium.com https://miro.medium.com",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');

const DEFAULT_CSP = buildCsp([]);
const pageCsp = new Map(); // '/iletisim' -> politika; '/404' -> 404 sayfası

const inlineScriptHashes = (html) => {
  const hashes = new Set();
  for (const m of html.matchAll(/<script(?![^>]*\ssrc=)(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)) {
    hashes.add(crypto.createHash('sha256').update(m[1]).digest('base64'));
  }
  return [...hashes];
};

function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(full);
    else if (entry.name.endsWith('.html')) {
      const hashes = inlineScriptHashes(fs.readFileSync(full, 'utf-8'));
      let route = '/' + path.relative(clientDir, full).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
      route = route.replace(/(.)\/+$/, '$1');
      pageCsp.set(route, buildCsp(hashes));
    }
  }
}
try {
  scan(clientDir);
} catch (e) {
  console.error('[server] CSP hash taraması başarısız, taban politika kullanılacak:', e.message);
}

const proto = http.ServerResponse.prototype;
const originalWriteHead = proto.writeHead;
const originalWrite = proto.write;
const originalEnd = proto.end;
const BUF = Symbol('cspBuffer');

proto.writeHead = function (...args) {
  if (this[BUF]) return this;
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
    // Sunucuda üretilen HTML: gövde tamponlanır, CSP end() anında satır içi script hash'leriyle yazılır.
    if (!csp && /text\/html/.test(ctype) && status !== 304 && status !== 204) {
      this[BUF] = { args, chunks: [] };
      return this;
    }
    csp ??= DEFAULT_CSP;
    this.setHeader('Content-Security-Policy', csp);
  }
  return originalWriteHead.apply(this, args);
};

const toBuffer = (chunk, encoding) =>
  Buffer.isBuffer(chunk) ? chunk : typeof chunk === 'string' ? Buffer.from(chunk, typeof encoding === 'string' ? encoding : 'utf8') : Buffer.from(chunk);

// Örtük başlık yolunda (res.write/end önce çağrılırsa) da kararın writeHead'de verilmesi için önce writeHead çağrılır.
proto.write = function (chunk, encoding, cb) {
  if (!this.headersSent && !this[BUF]) this.writeHead(this.statusCode);
  const buf = this[BUF];
  if (!buf) return originalWrite.call(this, chunk, encoding, cb);
  if (typeof encoding === 'function') [cb, encoding] = [encoding, undefined];
  if (chunk != null) buf.chunks.push(toBuffer(chunk, encoding));
  if (cb) process.nextTick(cb);
  return true;
};

proto.end = function (chunk, encoding, cb) {
  if (typeof chunk === 'function') [cb, chunk] = [chunk, undefined];
  if (typeof encoding === 'function') [cb, encoding] = [encoding, undefined];
  if (!this.headersSent && !this[BUF]) this.writeHead(this.statusCode);
  const buf = this[BUF];
  if (!buf) return originalEnd.call(this, chunk, encoding, cb);
  if (chunk != null) buf.chunks.push(toBuffer(chunk, encoding));
  this[BUF] = null;
  const body = Buffer.concat(buf.chunks);
  this.setHeader('Content-Security-Policy', buildCsp(inlineScriptHashes(body.toString('utf8'))));
  this.removeHeader('Transfer-Encoding');
  this.setHeader('Content-Length', body.length);
  // writeHead'e verilen başlık nesnesindeki uzunluk/aktarım alanları tamponlanmış gövdeyle çelişmesin.
  const args = buf.args.map((a) => {
    if (!a || typeof a !== 'object' || Array.isArray(a)) return a;
    const h = { ...a };
    for (const k of Object.keys(h)) if (/^(content-length|transfer-encoding)$/i.test(k)) delete h[k];
    return h;
  });
  originalWriteHead.apply(this, args);
  return originalEnd.call(this, body, cb);
};

await import('./dist/server/entry.mjs');
