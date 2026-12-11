export interface Exp {
  when: string;
  org: string;
  role: string;
  text: string;
  /** Baş harf monogramı (logo yerine). */
  mark: string;
  /** Yan menüdeki kısa ad (yoksa org). */
  short?: string;
}

// Lethiring burada yer almaz; yalnız Ürünler bölümünde listelenir.
export const EXPERIENCE: Exp[] = [
  {
    when: 'Ara 2024 – Eki 2026',
    org: 'Yerinde Teknoloji',
    mark: 'YT',
    role: 'Full Stack & AI Developer → Forward Deployed Software Engineer',
    text: 'Müşteri süreçlerini yerinde analiz edip entegrasyon ve yapay zekâ çözümlerini tasarımdan kullanıma kadar taşıdım. OpenAI, Qdrant ve RAG ile bilgi asistanı, yazılı ve sesli destek veren bir asistan, sayfa açan ve e-posta gönderen AI agent’lar geliştirdim.',
  },
  {
    when: 'Ağu 2024 – Oca 2025',
    org: 'Emlak Konut GYO',
    mark: 'EK',
    role: 'Software Developer · SAP ekibi',
    text: 'JavaScript ve SAP Fiori ile iş süreçlerini kolaylaştıran ekranlar geliştirdim. Şirket dokümanlarıyla çalışan, bilgiye hızlı ulaşmayı sağlayan üretken yapay zekâ asistanı projesinde yer aldım.',
  },
  {
    when: 'Tem 2023 – Haz 2024',
    org: 'Gen Yazılım',
    mark: 'GY',
    role: 'Frontend Web Developer',
    text: 'Genotip projesinde hastane yönetim sisteminin ön yüzünü React ile geliştirdim. FHIR standardında hasta kayıtları ve FHIR API entegrasyonu üzerinde çalıştım.',
  },
  {
    when: 'Eyl 2021 – Ağu 2022',
    org: 'INDATA Endüstriyel Veri Teknolojileri',
    mark: 'IN',
    short: 'INDATA',
    role: 'Frontend Web Developer',
    text: 'HTML, CSS, JavaScript ve React ile endüstriyel veri ürünlerinin web arayüzlerini geliştirdim. Sektördeki ilk işim.',
  },
];

export const STACK = 'TypeScript · JavaScript · Node.js · React · Next.js · Python · OpenAI · Qdrant · RAG · MCP · MSSQL · MongoDB · Redis · Docker · React Native';
export const EDUCATION = 'İstanbul Gedik Üniversitesi · Bilgisayar Programcılığı (önlisans, 2022–2024)';
