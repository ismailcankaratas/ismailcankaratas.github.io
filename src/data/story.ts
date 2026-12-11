// "Mektup" bölümü (içerik: 2026-12-11). Sorunla açılan giriş İsmail'in isteğiyle kaldırıldı.
// Yalnız gerçek bilgiler: rakam ya da iddia eklemeyin.
// İşaretler: ==metin== → fosforlu kalem altı çizgisi · ((metin)) → el çizimi oval.
// type 'photos' → polaroid sırası bu noktaya yerleşir.

export type StoryBlock =
  | { type: 'heading'; text: string }
  | { type: 'p'; text: string }
  | { type: 'photos' }
  | { type: 'sign'; text: string };

export const STORY: StoryBlock[] = [
  { type: 'heading', text: 'Ben kimim' },
  {
    type: 'p',
    text: 'Ben İsmail Can Karataş. İstanbul’da yaşıyorum, 2021’den beri yazılım geliştiriyorum. Son iki yıldır işimin merkezinde yapay zekâ var.',
  },
  {
    type: 'p',
    text: 'React, Node.js ve Python ile çalışıyorum. Şirket dokümanlarından cevap veren ==RAG tabanlı asistanlar==, yazılı ve sesli destek veren asistanlar, e-posta gönderen ve işlem yapan AI agent’lar geliştirdim.',
  },
  {
    type: 'p',
    text: 'Bir işi ihtiyaç analiziyle başlatıp mimariye, oradan ==kullanıma açılana== kadar götürüyorum. Frontend, backend, API tasarımı, veritabanı ve entegrasyonlar bu yolun parçası.',
  },
  { type: 'photos' },
  { type: 'heading', text: 'Ne yapıyorum' },
  {
    type: 'p',
    text: 'Kendi ürünüm Lethiring de böyle çıktı: CV okuyan, adayla telefonda ==Türkçe konuşan== bir işe alım platformu. Bugün kullanımda.',
  },
  {
    type: 'p',
    text: 'Şirketler için de aynı işi yapıyorum: yapay zekâ asistanları, sesli asistanlar, süreç otomasyonu ve web uygulamaları. Sıfırdan bir proje, süren bir projeye katılım ya da küçük, tek seferlik bir iş olabilir.',
  },
  { type: 'p', text: 'Fikir kâğıtta kalmasın, ((kullanılsın)).' },
  { type: 'sign', text: '— İsmail' },
];

export interface Polaroid {
  caption: string;
  /** Görsel türü: 'photo' (public/ismail.jpg), 'lethiring' (src/assets), 'year' (mavi kart). */
  kind: 'photo' | 'lethiring' | 'year';
  alt: string;
  tilt: number;
  fastener: 'pin' | 'clip';
}

export const POLAROIDS: Polaroid[] = [
  { kind: 'photo', caption: 'istanbul', alt: 'İsmail Can Karataş’ın portre fotoğrafı', tilt: -5, fastener: 'pin' },
  { kind: 'lethiring', caption: 'kendi ürünüm', alt: 'Lethiring’in aday havuzu ekranı: şubelere göre adaylar', tilt: 3, fastener: 'clip' },
  { kind: 'year', caption: 'sektöre girdiğim yıl', alt: '2021: yazılım sektörüne girdiğim yıl', tilt: -2, fastener: 'pin' },
];
