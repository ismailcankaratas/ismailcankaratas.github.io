// İletişim formu uç noktası: POST /api/iletisim (JSON ya da form verisi) → Resend ile e-posta.
// Ortam değişkenleri (çalışma anında okunur): RESEND_API_KEY, CONTACT_TO, CONTACT_FROM.
import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { TOPICS, MODES } from '../../data/services';

export const prerender = false;

const DEFAULT_TO = 'ismail@ismailcankaratas.com.tr';
const DEFAULT_FROM = 'Site <site@ismailcankaratas.com.tr>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { ad: 120, sirket: 160, eposta: 254, mesaj: 5000, link: 500 } as const;

// Bellek içi, IP başına basit hız sınırı: 10 dakikada en fazla 5 istek.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return list.length > MAX_HITS;
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const clean = (v: unknown) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim() : '');
const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    (() => {
      try {
        return clientAddress;
      } catch {
        return 'unknown';
      }
    })();
  if (limited(ip)) {
    return json(429, { ok: false, error: 'Kısa sürede çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.' });
  }

  let raw: Record<string, unknown> = {};
  try {
    const type = request.headers.get('content-type') ?? '';
    if (type.includes('application/json')) raw = (await request.json()) as Record<string, unknown>;
    else raw = Object.fromEntries((await request.formData()).entries());
  } catch {
    return json(400, { ok: false, error: 'İstek okunamadı.' });
  }

  // Bal tuzağı doluysa: bot. Başarılı gibi yanıt ver, gönderme.
  if (clean(raw.website)) return json(200, { ok: true });

  const d = {
    ad: oneLine(clean(raw.ad)),
    sirket: oneLine(clean(raw.sirket)),
    eposta: oneLine(clean(raw.eposta)),
    mesaj: clean(raw.mesaj),
    link: oneLine(clean(raw.link)),
    konu: clean(raw.konu),
    sekil: clean(raw.sekil),
    kvkk: clean(raw.kvkk),
  };

  const fail = (field: string, error: string) => json(422, { ok: false, field, error });
  if (!d.ad) return fail('ad', 'Ad soyad zorunludur.');
  if (!d.sirket) return fail('sirket', 'Şirket zorunludur.');
  if (!EMAIL_RE.test(d.eposta)) return fail('eposta', 'Geçerli bir e-posta adresi gerekir.');
  if (!d.mesaj) return fail('mesaj', 'Mesaj zorunludur.');
  for (const [k, max] of Object.entries(LIMITS)) {
    if (d[k as keyof typeof LIMITS].length > max) return fail(k, `Bu alan en fazla ${max} karakter olabilir.`);
  }
  if (d.link && !/^https?:\/\/\S+$/i.test(d.link)) return fail('link', 'Link https:// ile başlamalıdır.');
  if (d.kvkk !== 'evet' && d.kvkk !== 'on' && d.kvkk !== 'true') return fail('kvkk', 'KVKK onayı gereklidir.');

  const topic = TOPICS.find((t) => t.value === d.konu)?.label ?? 'Henüz net değil';
  const mode = MODES.find((m) => m.key === d.sekil)?.title ?? 'Belirtilmedi';

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json(503, { ok: false, error: 'Form şu anda geçici olarak kullanılamıyor (e-posta servisi yapılandırılmadı).' });
  }

  const rows: [string, string][] = [
    ['Ad soyad', d.ad],
    ['Şirket', d.sirket],
    ['E-posta', d.eposta],
    ['Konu', topic],
    ['Çalışma şekli', mode],
    ...(d.link ? ([['İlan linki', d.link]] as [string, string][]) : []),
    ['KVKK açık rıza', 'Verildi'],
  ];
  const text = `${d.mesaj}\n\n—\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#111">
<p style="white-space:pre-wrap">${esc(d.mesaj)}</p><hr style="border:0;border-top:1px solid #ddd">
<table cellpadding="4" style="font-size:14px">${rows.map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table></div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM || DEFAULT_FROM,
      to: (process.env.CONTACT_TO || DEFAULT_TO).split(',').map((s) => s.trim()),
      replyTo: d.eposta,
      subject: `[Site] ${topic} — ${d.sirket} · ${d.ad}`.slice(0, 200),
      text,
      html,
    });
    if (error) {
      console.error('[iletisim] Resend hatası:', error);
      return json(502, { ok: false, error: 'Mesaj şu anda iletilemedi.' });
    }
  } catch (e) {
    console.error('[iletisim] gönderim hatası:', e);
    return json(502, { ok: false, error: 'Mesaj şu anda iletilemedi.' });
  }

  return json(200, { ok: true });
};

export const ALL: APIRoute = () => json(405, { ok: false, error: 'Yalnız POST desteklenir.' });
