// Medium RSS HTML'i için küçük allowlist temizleyici (bağımlılıksız).
// Yalnız aşağıdaki etiket/öznitelikler geçer; script/style/iframe vb. içerikleriyle birlikte atılır,
// on* öznitelikleri ve javascript: bağlantıları hiçbir zaman çıktıya girmez. İzleme pikseli (medium.com/_/stat) düşer.

const ALLOWED = new Set([
  'p', 'br', 'hr', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'sup', 'sub', 'mark',
  'a', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'figure', 'figcaption', 'img',
]);
const VOID = new Set(['br', 'hr', 'img']);
// İçeriğiyle birlikte silinenler.
const DROP = new Set(['script', 'style', 'iframe', 'noscript', 'object', 'embed', 'svg', 'math', 'template', 'form', 'textarea', 'select', 'button', 'head', 'title']);
// Sayfa başlığı h1 olduğu için Medium'un başlık düzeyleri bir kademe aşağı kaydırılır (h3 → h2, h4 → h3).
const RENAME: Record<string, string> = { h1: 'h2', h2: 'h2', h3: 'h2', h4: 'h3', h5: 'h4', h6: 'h4' };

export const IMAGE_HOSTS = ['cdn-images-1.medium.com', 'miro.medium.com'];

/** cdn-images-1 …/max/1024/<id> adresi 301 ile miro'ya gider; doğrudan miro'nun WebP sürümü istenir
 * (ör. 860 KB PNG → 52 KB WebP). GIF'ler animasyon bozulmasın diye biçim değiştirmeden kalır. */
export function mediumImage(u: URL): string {
  const m = u.hostname === 'cdn-images-1.medium.com' && u.pathname.match(/^\/max\/(\d{2,4})\/([^/]+)$/);
  if (!m) return u.href;
  const webp = /\.gif$/i.test(m[2]) ? '' : 'format:webp/';
  return `https://miro.medium.com/v2/resize:fit:${m[1]}/${webp}${m[2]}`;
}

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : '';
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
}
export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parseAttrs(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of raw.matchAll(/([^\s"'>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    const name = m[1].toLowerCase();
    if (!(name in out)) out[name] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}

function safeUrl(value: string, kind: 'link' | 'img'): URL | null {
  // Kontrol karakterleri ve boşluklar atılır ("java\nscript:" gibi hileler).
  const v = value.replace(/[\u0000- \u007f]+/g, '');
  let u: URL;
  try {
    u = new URL(v);
  } catch {
    return null;
  }
  if (kind === 'img') return u.protocol === 'https:' && IMAGE_HOSTS.includes(u.hostname) ? u : null;
  return u.protocol === 'https:' || u.protocol === 'http:' || u.protocol === 'mailto:' ? u : null;
}

export interface SanitizeOptions {
  /** Medium bağlantısını sitedeki yazı yoluna çevirir (yoksa null). */
  rewriteLink?: (url: URL) => string | null;
}

export function sanitizeHtml(input: string, opts: SanitizeOptions = {}): string {
  const out: string[] = [];
  const stack: string[] = [];
  let drop: string | null = null;
  let dropDepth = 0;
  let inPre = 0;
  const tagRe = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<!?\/?([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let last = 0;
  const text = (t: string) => {
    if (drop || !t) return;
    // Metin zaten HTML olarak kaçışlı gelir; çıplak < > ve tanınmayan & yeniden kaçırılır.
    out.push(t.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/&(?!#\d+;|#x[0-9a-f]+;|[a-z]+;)/gi, '&amp;'));
  };
  for (let m: RegExpExecArray | null; (m = tagRe.exec(input)); ) {
    text(input.slice(last, m.index));
    last = tagRe.lastIndex;
    const full = m[0];
    if (!m[1] || full.startsWith('<!')) continue; // yorum, CDATA, doctype
    const closing = full[1] === '/';
    const name = m[1].toLowerCase();

    if (drop) {
      if (name === drop) dropDepth += closing ? -1 : 1;
      if (dropDepth <= 0) drop = null;
      continue;
    }
    if (DROP.has(name)) {
      if (!closing && !/\/\s*>$/.test(full)) {
        drop = name;
        dropDepth = 1;
      }
      continue;
    }
    const tag = RENAME[name] ?? name;
    if (!ALLOWED.has(tag)) continue; // etiket düşer, içeriği kalır

    if (closing) {
      if (VOID.has(tag)) continue;
      const idx = stack.lastIndexOf(tag);
      if (idx === -1) continue; // eşsiz kapanış
      while (stack.length > idx) {
        const t = stack.pop()!;
        if (t === 'pre') inPre--;
        out.push(`</${t}>`);
      }
      continue;
    }

    const attrs = parseAttrs(m[2] ?? '');
    if (tag === 'br' && inPre) {
      out.push('\n');
      continue;
    }
    if (tag === 'img') {
      const src = safeUrl(attrs.src ?? '', 'img');
      if (!src) continue; // izleme pikseli ve izinsiz host'lar
      const alt = attrs.alt ?? '';
      const w = /^\d{1,5}$/.test(attrs.width ?? '') ? ` width="${attrs.width}"` : '';
      const h = /^\d{1,5}$/.test(attrs.height ?? '') ? ` height="${attrs.height}"` : '';
      out.push(`<img src="${escapeHtml(mediumImage(src))}" alt="${escapeHtml(alt)}"${w}${h} loading="lazy" decoding="async">`);
      continue;
    }
    if (VOID.has(tag)) {
      out.push(`<${tag}>`);
      continue;
    }
    if (tag === 'a') {
      const u = safeUrl(attrs.href ?? '', 'link');
      const internal = u && opts.rewriteLink ? opts.rewriteLink(u) : null;
      if (internal) out.push(`<a href="${escapeHtml(internal)}">`);
      else if (u && u.protocol !== 'mailto:') out.push(`<a href="${escapeHtml(u.href)}" target="_blank" rel="noopener">`);
      else if (u) out.push(`<a href="${escapeHtml(u.href)}">`);
      else out.push('<a>');
    } else if (tag === 'ol' && /^\d{1,4}$/.test(attrs.start ?? '')) {
      out.push(`<ol start="${attrs.start}">`);
    } else {
      out.push(`<${tag}>`);
    }
    if (tag === 'pre') inPre++;
    stack.push(tag);
  }
  text(input.slice(last));
  while (stack.length) out.push(`</${stack.pop()}>`);
  return out.join('');
}

/** HTML'den düz metin (özet ve kelime sayımı için). */
export const toText = (html: string) =>
  decodeEntities(html.replace(/<br\s*\/?>/gi, ' ').replace(/<\/(p|h\d|li|pre|blockquote|figcaption)>/gi, ' ').replace(/<[^>]*>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
