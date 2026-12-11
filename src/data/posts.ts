// Gerçek Medium yazıları (başlıklar Medium'daki hâliyle). Yedek liste: yazılar çalışma anında Medium RSS'inden
// gelir (src/lib/medium.ts); Medium'a erişilemezse ve önbellek boşsa yalnız bu başlıklar ve bağlantılar gösterilir.
export interface Post {
  title: string;
  subtitle?: string;
  /** YYYY-MM-DD */
  date: string;
  url: string;
}

export const POSTS: Post[] = [
  {
    title: 'Yerel LLM mi, Bulut mu? Soru Yanlış Kurulmuş',
    subtitle: 'Modeli değil, prompt’a giren veriyi seçin.',
    date: '2026-12-11',
    url: 'https://medium.com/@ismailcankaratas/yerel-llm-mi-bulut-mu-soru-yanl%C4%B1%C5%9F-kurulmu%C5%9F-c11927558320',
  },
  {
    title: 'Node.js ve Qdrant ile Basit Bir RAG Sistemi Geliştirmek',
    date: '2026-05-25',
    url: 'https://medium.com/@ismailcankaratas/node-js-ve-qdrant-ile-basit-bir-rag-sistemi-geli%C5%9Ftirmek-19c7e1e256df',
  },
  {
    title: 'Agent’larda Tool Fazlalığı Neden Zararlı?',
    date: '2026-02-04',
    url: 'https://medium.com/@ismailcankaratas/agentlarda-tool-fazlal%C4%B1%C4%9F%C4%B1-neden-zararl%C4%B1-2505593641db',
  },
  {
    title: 'LLM Agent’larda Kontrol Edilebilirlik Nasıl Sağlanır?',
    subtitle: 'Prompt değil, loop tasarlayarak.',
    date: '2026-01-30',
    url: 'https://medium.com/@ismailcankaratas/llm-agentlarda-kontrol-edilebilirlik-nas%C4%B1l-sa%C4%9Flan%C4%B1r-05123706fc4d',
  },
  {
    title: "Next.js ile Localhost'ta Güvenli Geliştirme: SSL (HTTPS) Nasıl Etkinleştirilir?",
    date: '2023-10-01',
    url: 'https://medium.com/@ismailcankaratas/next-js-ile-localhostta-g%C3%BCvenli-geli%C5%9Ftirme-ssl-https-nas%C4%B1l-etkinle%C5%9Ftirilir-7c262a421387',
  },
  {
    title: 'Veritabanı alternatifi DbCopycat',
    date: '2022-07-05',
    url: 'https://medium.com/@ismailcankaratas/veritaban%C4%B1-alternatifi-dbcopycat-72dcebdd575e',
  },
];

/** "2026-05-25" → "25.05.2026" */
export const trDate = (iso: string) => iso.split('-').reverse().join('.');
