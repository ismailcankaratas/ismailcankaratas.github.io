// Site genelindeki sabitler. Tüm sayfalar buradan okur.
export const SITE = {
  url: 'https://ismailcankaratas.com.tr',
  name: 'İsmail Can Karataş',
  // Resmî unvan: vergi kaydındaki yazım ("Yapay Zeka", şapkasız). Değiştirmeyin.
  legalName: 'İsmail Can Karataş — Yazılım ve Yapay Zeka Danışmanlığı',
  slogan: 'Ürün geliştiren danışmanlık.',
  description:
    'İstanbul’da yazılım ve yapay zekâ danışmanlığı: RAG tabanlı asistanlar, sesli yapay zekâ, AI agent geliştirme, Next.js ve React ile web uygulamaları.',
  email: 'ismail@ismailcankaratas.com.tr',
  city: 'İstanbul',
  country: 'TR',
  locale: 'tr_TR',
  ogImage: '/og-default.png',
  photo: '/ismail.jpg',
  github: 'https://github.com/ismailcankaratas',
  medium: 'https://medium.com/@ismailcankaratas',
  linkedin: 'https://www.linkedin.com/in/ismailcankaratas/',
} as const;

// Deneyim yılı: kod yazmaya başladığım tarihten (Eylül 2021) itibaren dolan tam yıl.
// Build'de hesaplanır; Base.astro'daki küçük betik sayfa açılınca [data-exp-years] alanlarını günceller.
export const CAREER_START = '2021-09-01';
export function experienceYears(now: Date = new Date()): number {
  const start = new Date(CAREER_START);
  let y = now.getFullYear() - start.getFullYear();
  if (now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())) y--;
  return y;
}

// Tek sayfa: bağlantılar ana sayfadaki bölümlere gider. Ana sayfadayken "/#x" → "#x" (localHref).
export const NAV = [
  { href: '/#top', label: 'Ana sayfa' },
  { href: '/#hakkimda', label: 'Hakkımda' },
  { href: '/#hizmetler', label: 'Hizmetler' },
  { href: '/#projeler', label: 'Projeler' },
] as const;

export const FOOTER_NAV = [
  { href: '/#top', label: 'Ana sayfa', icon: 'home' },
  { href: '/#hizmetler', label: 'Hizmetler', icon: 'grid' },
  { href: '/#projeler', label: 'Projeler', icon: 'box' },
  { href: '/#yazilar', label: 'Yazılar', icon: 'pen' },
] as const;

export const CTA = { href: '/iletisim/', label: 'Görüşelim' } as const;

/** Ana sayfadayken "/#x" bağlantısını "#x" yapar. */
export const localHref = (href: string, pathname: string) =>
  pathname === '/' && href.startsWith('/#') ? href.slice(1) : href;
