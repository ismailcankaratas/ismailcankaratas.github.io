// Gerçek Medium yazıları (başlıklar Medium'daki hâliyle). Ana sayfada 2026 tarihli olanlar gösterilir.
export interface Post {
  title: string;
  subtitle?: string;
  /** YYYY-MM-DD */
  date: string;
  url: string;
}

export const POSTS: Post[] = [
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
];

/** "2026-05-25" → "25.05.2026" */
export const trDate = (iso: string) => iso.split('-').reverse().join('.');
