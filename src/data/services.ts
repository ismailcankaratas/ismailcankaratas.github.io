// Hizmetler, çalışma şekilleri, taahhütler ve SSS. Metinler: 2026-12-07 onayı, 2026-12-11 içerik/SEO güncellemesi.

export interface Service {
  /** "01" … "05" — form ön doldurma (?konu=01) ve hero diyagramı bu numarayı kullanır. */
  no: string;
  title: string;
  /** Hero diyagramındaki kısa ad. */
  short: string;
  gain: string;
  outputs: string[];
  /** Yalnız gerçek karşılığı olan hizmetlerde: Ürünler bölümündeki ilgili not. */
  live?: { label: string; href: string };
}

export const SERVICES: Service[] = [
  {
    no: '01',
    title: 'Yapay zekâ asistanları ve AI agent geliştirme',
    short: 'Yapay zekâ asistanları',
    gain: 'Şirket dokümanlarınızdan Türkçe cevap veren, kaynağını gösteren RAG tabanlı asistan. Gerekirse AI agent olarak işlem de yapar.',
    outputs: ['Bilgi erişim asistanı', 'Kaynak gösteren şirket içi arama', 'İşlem yapan AI agent'],
    live: { label: 'CV analizi', href: '#lethiring-tanim' },
  },
  {
    no: '02',
    title: 'Sesli yapay zekâ asistanı',
    short: 'Sesli asistan',
    gain: 'Telefonda Türkçe konuşan, görüşmeyi özetleyen ve sonucu sisteminize kaydeden sesli yapay zekâ asistanı.',
    outputs: ['Ön başvuru hattı', 'Randevu ve bilgi hattı', 'Görüşme kayıt paneli'],
    live: { label: 'Aday Hattı', href: '#lethiring-not-1' },
  },
  {
    no: '03',
    title: 'Süreç otomasyonu ve sistem entegrasyonu',
    short: 'Otomasyon ve entegrasyon',
    gain: 'Elle tekrarlanan işleri API ve üçüncü parti entegrasyonlarıyla kayıt altında, geri izlenebilir akışlara çeviriyorum.',
    outputs: ['Sistemler arası entegrasyon', 'Ödeme ve üçüncü parti entegrasyonları', 'Raporlama otomasyonu'],
  },
  {
    no: '04',
    title: 'Web uygulamaları ve yönetim panelleri',
    short: 'Web uygulamaları',
    gain: 'Next.js, React ve Node.js ile panel, portal ya da SaaS ürünü. Kullanıma açılmış, dokümante edilmiş, ekibinize devredilebilir.',
    outputs: ['Yönetim paneli', 'Müşteri portalı', 'SaaS ürünü'],
    live: { label: 'Ürünün tamamı', href: '#urunler' },
  },
  {
    no: '05',
    title: 'Teknik danışmanlık ve ekip eğitimi',
    short: 'Danışmanlık ve eğitim',
    gain: 'Bir yatırım ya da tedarikçi kararından önce bağımsız, yazılı teknik görüş. Ekibinize uygulamalı LLM ve RAG eğitimi.',
    outputs: ['Mimari inceleme raporu', 'Yapay zekâ yol haritası', 'Uygulamalı LLM eğitimi'],
  },
];

export interface Mode {
  /** ?sekil=<key> */
  key: string;
  title: string;
  when: string;
}

export const MODES: Mode[] = [
  { key: 'uctan-uca', title: 'Uçtan uca proje', when: 'Ortada çalışan bir sistem yoksa: ihtiyaç analizinden kullanıma açılana kadar sıfırdan kuruyorum.' },
  { key: 'katilim', title: 'Mevcut projeye katılım', when: 'Proje sürüyor ama kapasite ya da uzmanlık eksikse.' },
  { key: 'kisa', title: 'Kısa ve tek seferlik iş', when: 'İş net ve sınırlıysa: bir entegrasyon, bir asistan, bir ekran.' },
  { key: 'egitim', title: 'Danışmanlık ve eğitim', when: 'Bir karar öncesinde teknik görüş gerekiyorsa.' },
];

/** Formdaki Konu seçenekleri (value → etiket). Sunucu da bu listeyi doğrular. */
export const TOPICS: { value: string; label: string }[] = [
  ...SERVICES.map((s) => ({ value: s.no, label: `${s.no}. ${s.title}` })),
  { value: 'belirsiz', label: 'Henüz net değil' },
  { value: 'ilan', label: 'İş / freelance ilanı' },
];

// Taahhütler: site sahibinin onayladığı süreç vaatleri (2026-12-07). Onaysız madde eklemeyin.
export const COMMITMENTS = [
  {
    t: 'Yazılı teklif, en geç 5 iş gününde.',
    d: 'Keşif görüşmesinden sonra kapsamı, süreyi ve ücreti tek bir belgede iletirim.',
  },
  {
    t: 'Veri, şirketinizin altyapısında kalır.',
    d: 'Sistemleri şirketinizin altyapısında ya da kendi bulut hesabınızda kurarım. KVKK gereklilikleri kapsamın parçasıdır.',
  },
  {
    t: 'Kod ve fikrî haklar size aittir.',
    d: 'Kodu şirketinizin deposunda geliştiririm; teslimde kaynak kodu ve dokümantasyonu devrederim.',
  },
  {
    t: 'Haftalık yazılı durum raporu.',
    d: 'Yapılan işleri, açık riskleri ve bekleyen kararları her hafta yazılı paylaşırım.',
  },
  {
    t: 'İstenirse gizlilik sözleşmesi.',
    d: 'İş başlamadan, şirketinizin kendi sözleşme metniyle de imzalanabilir.',
  },
  {
    t: 'Kurumsal faturalandırma.',
    d: 'İş, şahıs şirketim üzerinden faturalandırılır; tedarikçi kaydı süreçlerinize uyarım.',
  },
];

// SSS: ana sayfada ilk 5 madde gösterilir; FAQPage JSON-LD de aynı 5 maddeden üretilir (Base.astro).
export const FAQ = [
  {
    q: 'Şirket verileri nereye gidiyor? KVKK nasıl ele alınıyor?',
    a: 'Sistemleri şirketinizin altyapısında ya da kendi bulut hesabınızda kurarım. Hangi verinin hangi servise gittiğini kapsam belgesinde açıkça yazarım. Kişisel veri işleniyorsa KVKK gereklilikleri baştan projenin parçasıdır.',
  },
  {
    q: 'RAG nedir, yapay zekâ asistanına neden gerekir?',
    a: 'RAG, modelin cevap vermeden önce şirket dokümanlarınızda arama yapıp ilgili bölümleri kullanmasıdır. Asistan böylece genel bilgiyle değil, sizin kaynaklarınızla ve kaynağını göstererek cevap verir.',
  },
  {
    q: 'Dışarıya veri göndermeyen, şirket içinde çalışan bir model kullanılabilir mi?',
    a: 'İhtiyaca göre bulut modellerini ya da şirket içinde çalışan açık modelleri değerlendiririm. Seçimi doğruluk, maliyet ve veri politikanıza göre yazılı olarak gerekçelendiririm.',
  },
  {
    q: 'Proje bittiğinde size bağımlı kalır mıyız?',
    a: 'Hayır. Kod ve fikrî haklar size aittir; kaynak kodu ve dokümantasyonu teslim ederim. Sonrasında destek isterseniz ayrıca anlaşırız.',
  },
  {
    q: 'Teklif ve faturalama nasıl ilerliyor?',
    a: 'Mesajınıza 1 iş günü içinde dönerim. Keşif görüşmesinden sonra en geç 5 iş gününde yazılı teklif iletirim. İş, şahıs şirketim üzerinden faturalandırılır; istenirse gizlilik sözleşmesi imzalarım.',
  },
];
