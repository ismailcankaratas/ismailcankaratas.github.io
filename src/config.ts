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
