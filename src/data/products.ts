// Ürünler: bağımsız ürünler ve açık kaynak araçlar. Bu sitede yalnız listelenir.
// Projeler bölümü bu listeden beslenir: yeni proje = diziye yeni bir nesne (numara sıradan gelir).
import type { ImageMetadata } from 'astro';
import lethiringShot from '../assets/lethiring.png';
import seogeoCard from '../assets/seogeo.png';
import twinvaCard from '../assets/twinva.png';

export interface Product {
  id: string;
  name: string;
  category: string;
  definition: string;
  /** Projeler kartındaki kısa açıklama. */
  summary: string;
  /** Projeler kartındaki ekran görüntüsü. */
  image?: { src: ImageMetadata; alt: string; fit?: 'contain' };
  /** Görseldeki 1–3 numaralı notlarla birebir eşleşir. */
  notes: { t: string; d: string }[];
  status: string;
  url: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'twinva',
    name: 'Twinva',
    category: 'Video kurgusu · SaaS',
    definition:
      'Ham çekimi, beğenilen bir YouTube kanalının tarzında kurgulayan video kurgu aracı. Tek kamerayla, konuşarak çeken içerik üreticileri için.',
    summary:
      'Ham çekimini beğendiğin YouTube kanalının tarzında kurgular. Tek kamerayla, konuşarak çekenler için. Kurguyu tarayıcıda düzeltir, MP4 olarak alırsın.',
    image: {
      src: twinvaCard,
      alt: 'Twinva: Kurgusu beğendiğin kanalla ikiz, hikâyesi senin. Ham çekim, Instagram ya da YouTube’dan seçilen tarzda kurgulanmış dört dikey videoya dönüşür.',
      fit: 'contain',
    },
    notes: [
      { t: 'Tarz seçimi', d: 'Beğendiğin kanalı gösterirsin; kurgu o kanalın tarzında gelir.' },
      { t: 'Tarayıcıda düzeltme', d: 'Sahnelerin sırası, yazılar ve sayılar kurulum gerektirmeden değişir.' },
      { t: 'Dışa aktarım', d: 'Biten kurgu MP4 olarak iner; yatay ve dikey çekim desteklenir.' },
    ],
    status: 'Yayında',
    url: 'https://twinva.com',
  },
  {
    id: 'lethiring',
    name: 'Lethiring',
    category: 'Yapay zekâ destekli işe alım · SaaS',
    definition:
      'Türkçe, yapay zekâ destekli işe alım platformu: CV analizi, 0–100 arası gerekçeli uyum skoru ve çok şubeli, mavi yaka işe alımı yapan işverenler için sesli ön başvuru hattı.',
    summary:
      'Türkçe, yapay zekâ destekli işe alım platformu. CV’yi okur, adayı pozisyona göre gerekçeli puanlar. Aday Hattı’nda sesli asistan ön başvuruyu telefonda alır.',
    image: { src: lethiringShot, alt: 'Lethiring işe alım platformunun aday havuzu ekranı: şubelere göre adaylar, başvuru kaynakları ve görüşme saatleri' },
    notes: [
      { t: 'Aday Hattı', d: 'Aday ilandaki numarayı arar; Türkçe konuşan sesli asistan ön başvuruyu CV istemeden alır.' },
      { t: 'Tek aday havuzu', d: 'Tüm şubelerin adayları tek yerde; şube, pozisyon ve kaynağa göre.' },
      { t: 'Görüşme planı', d: 'Uygun adayla görüşme saati planlanır ve havuzda görünür.' },
    ],
    status: 'Canlı',
    url: 'https://www.lethiring.com',
  },
  {
    id: 'seogeo',
    name: 'seogeo',
    category: 'SEO + GEO analizi · Açık kaynak',
    definition:
      'Web sitelerinin arama motorları ve yapay zekâ tarayıcıları için teknik durumunu inceleyen açık kaynak analiz aracı.',
    summary:
      'Bir sayfanın ham HTML’i ile tarayıcıda görünen hâlini karşılaştırır. Yapay zekâ botlarının erişimini kontrol eder, SEO ve GEO bulgularını tek raporda toplar.',
    image: {
      src: seogeoCard,
      alt: 'seogeo: Yapay zekâ sitenizde ne görüyor?',
      fit: 'contain',
    },
    notes: [
      { t: 'İçerik karşılaştırması', d: 'JavaScript çalışmadan erişilebilen içerik, tarayıcı görünümüyle yan yana.' },
      { t: 'Bot erişimi', d: 'Yapay zekâ tarayıcıları için erişim kuralları kontrol edilir.' },
      { t: 'SEO ve GEO raporu', d: 'Teknik bulgular ve iyileştirme önerileri tek bağlantıda.' },
    ],
    status: 'Canlı',
    url: 'https://seogeo.ismailcankaratas.com.tr/',
  },
];
