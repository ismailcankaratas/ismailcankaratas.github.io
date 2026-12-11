// Medium yazıları: RSS çalışma anında çekilir, bellekte 25 dk tutulur (tarayıcı önbelleği 5 dk ile en geç 30 dk).
// Sıra: taze önbellek → Medium (5 sn zaman aşımı) → son başarılı veri → src/data/posts.ts'teki statik liste.
// Hiçbir yol hata fırlatmaz; sayfalar her durumda render edilir.
import { POSTS } from '../data/posts';
import { SITE } from '../config';
import { sanitizeHtml, toText, decodeEntities } from './sanitize';

export interface Article {
  slug: string;
  title: string;
  subtitle?: string;
  /** YYYY-MM-DD (UTC) */
  date: string;
  /** ISO 8601 tam zaman */
  published: string;
  updated?: string;
  mediumUrl: string;
  excerpt: string;
  /** Kapak (sosyal paylaşım, özgün biçim) */
  cover?: string;
  /** Kapağın WebP sürümü (liste kartları) */
  thumb?: string;
  coverAlt?: string;
  tags: string[];
  minutes: number;
  /** Temizlenmiş HTML; statik yedekte yok. */
  html?: string;
}
export type Source = 'live' | 'stale' | 'static';
export interface PostsResult {
  posts: Article[];
  source: Source;
}

const FEED_URL = process.env.MEDIUM_FEED_URL || 'https://medium.com/feed/@ismailcankaratas';
const TTL_MS = 25 * 60 * 1000;
const TIMEOUT_MS = 5000;
const USER_AGENT = `ismailcankaratas.com.tr/1.0 (+${SITE.url}/yazilar/)`;

const TR: Record<string, string> = { ı: 'i', İ: 'i', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ş: 's', Ş: 's', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c', â: 'a', î: 'i', û: 'u' };

/** Medium URL'sinden kalıcı slug: son yol parçası, sondaki hash atılır, Türkçe karakterler sadeleşir. */
export function slugFromUrl(url: string): string {
  let seg = '';
  try {
    seg = new URL(url).pathname.split('/').filter(Boolean).pop() ?? '';
    seg = decodeURIComponent(seg);
  } catch {
    seg = url;
  }
  seg = seg.replace(/-[0-9a-f]{8,16}$/i, '');
  return seg
    .replace(/[ıİğĞüÜşŞöÖçÇâîû]/g, (c) => TR[c] ?? c)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const cleanUrl = (url: string) => {
  try {
    const u = new URL(url.trim());
    u.search = '';
    u.hash = '';
    return u.href;
  } catch {
    return url.trim();
  }
};

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

function excerptOf(html: string): string {
  const firstP = html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? html;
  const text = toText(firstP);
  if (text.length <= 160) return text;
  const cut = text.slice(0, 160);
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 120)).replace(/[\s,.;:–—-]+$/, '') + '…';
}

const field = (item: string, tag: string) => {
  const m = item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  if (!m) return '';
  const v = m[1].trim();
  const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return cdata ? cdata[1] : decodeEntities(v);
};

export function parseFeed(xml: string): Article[] {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  const raw = items.map((item) => ({
    title: decodeEntities(field(item, 'title')).trim(),
    link: cleanUrl(field(item, 'link')),
    pubDate: field(item, 'pubDate'),
    updated: field(item, 'atom:updated'),
    tags: [...item.matchAll(/<category>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/category>/g)].map((m) => decodeEntities(m[1]).trim()),
    content: field(item, 'content:encoded'),
  }));
  const known = new Map(raw.map((r) => [r.link.replace(/\/$/, ''), slugFromUrl(r.link)]));
  // Yazılar arası Medium bağlantıları sitedeki yazı sayfasına döner.
  const rewriteLink = (u: URL) => {
    if (u.hostname !== 'medium.com') return null;
    const key = `https://medium.com${u.pathname}`.replace(/\/$/, '');
    const slug = known.get(key);
    return slug ? `/yazilar/${slug}/` : null;
  };

  const out: Article[] = [];
  for (const r of raw) {
    const published = new Date(r.pubDate);
    if (!r.title || !r.link || Number.isNaN(published.getTime())) continue;
    let html = sanitizeHtml(r.content, { rewriteLink });
    // İlk öğe kısa bir h2/h3 ise Medium alt başlığıdır: başlığın altında gösterilir, gövdeden çıkar.
    let subtitle: string | undefined;
    const lead = html.match(/^\s*<(h2|h3)>([\s\S]*?)<\/\1>/);
    if (lead) {
      const t = toText(lead[2]);
      if (t && t.length <= 160) {
        subtitle = t;
        html = html.slice(lead[0].length);
      }
    }
    const img = html.match(/<img src="([^"]+)" alt="([^"]*)"/);
    const words = toText(html).split(' ').filter(Boolean).length;
    const updated = r.updated ? new Date(r.updated) : null;
    out.push({
      slug: slugFromUrl(r.link),
      title: r.title,
      subtitle,
      date: isoDay(published),
      published: published.toISOString(),
      updated: updated && !Number.isNaN(updated.getTime()) ? updated.toISOString() : undefined,
      mediumUrl: r.link,
      excerpt: excerptOf(html),
      // Sosyal paylaşım kartları için WebP yerine özgün biçim.
      cover: img ? decodeEntities(img[1]).replace('/format:webp/', '/') : undefined,
      thumb: img ? decodeEntities(img[1]) : undefined,
      coverAlt: img ? decodeEntities(img[2]) : undefined,
      tags: r.tags,
      minutes: Math.max(1, Math.round(words / 200)),
      html,
    });
  }
  // Aynı slug iki kez gelirse ilki (en yeni) kalır.
  const seen = new Set<string>();
  return out
    .filter((p) => p.slug && !seen.has(p.slug) && seen.add(p.slug))
    .sort((a, b) => b.published.localeCompare(a.published));
}

const staticPosts = (): Article[] =>
  [...POSTS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({
      slug: slugFromUrl(p.url),
      title: p.title,
      subtitle: p.subtitle,
      date: p.date,
      published: `${p.date}T00:00:00.000Z`,
      mediumUrl: p.url,
      excerpt: p.subtitle ?? '',
      tags: [],
      minutes: 0,
    }));

let cache: { posts: Article[]; at: number } | null = null;
let inflight: Promise<Article[] | null> | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
// Başarısız denemeden sonra 60 sn yeniden denenmez: Medium yavaş/kapalıyken her istek 5 sn beklemesin.
const RETRY_MS = 60 * 1000;
let failedAt = 0;

async function fetchFeed(): Promise<Article[] | null> {
  try {
    const res = await fetch(FEED_URL, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/rss+xml, application/xml;q=0.9, */*;q=0.5' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: 'follow',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const posts = parseFeed(await res.text());
    if (!posts.length) throw new Error('akışta yazı yok');
    cache = { posts, at: Date.now() };
    failedAt = 0;
    return posts;
  } catch (e) {
    failedAt = Date.now();
    console.error('[medium] akış alınamadı:', e instanceof Error ? e.message : e);
    return null;
  }
}

function refresh(): Promise<Article[] | null> {
  inflight ??= fetchFeed().finally(() => {
    inflight = null;
  });
  return inflight;
}

export async function getPosts(): Promise<PostsResult> {
  try {
    if (!timer) {
      // Trafik olmasa da önbellek taze kalsın; süreç kapanışını engellemez.
      timer = setInterval(() => void refresh(), TTL_MS);
      timer.unref?.();
    }
    if (cache && Date.now() - cache.at < TTL_MS) return { posts: cache.posts, source: 'live' };
    const fresh = Date.now() - failedAt < RETRY_MS ? null : await refresh();
    if (fresh) return { posts: fresh, source: 'live' };
    if (cache) return { posts: cache.posts, source: 'stale' };
  } catch (e) {
    console.error('[medium] beklenmeyen hata:', e);
    if (cache) return { posts: cache.posts, source: 'stale' };
  }
  return { posts: staticPosts(), source: 'static' };
}

export async function getPost(slug: string): Promise<{ post: Article | null; source: Source; posts: Article[] }> {
  const r = await getPosts();
  return { post: r.posts.find((p) => p.slug === slug) ?? null, source: r.source, posts: r.posts };
}

/** "2026-05-25" → "25.05.2026" */
export const trDate = (iso: string) => iso.split('-').reverse().join('.');
