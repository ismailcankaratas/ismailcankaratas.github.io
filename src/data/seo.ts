// Yazı başına arama ayarları. Yazı metni ve H1 Medium'dan gelir; buradaki alanlar yalnız <title>, meta açıklama
// ve "İlgili yazılar" sırasını etkiler. Anahtar: sitedeki yazı slug'ı. Kaynak: Search Console sorguları.
export interface PostSeo {
  /** <title> ve sosyal başlık (H1 değişmez). */
  title?: string;
  /** Meta açıklama, en çok ~160 karakter. */
  description?: string;
  /** Önce gösterilecek ilgili yazı slug'ları (sırayla). */
  related?: string[];
}

export const POST_SEO: Record<string, PostSeo> = {
  // Sorgular: "harness engineering nedir", "harness engineering ne demek", "claude harness nedir" (2026-12).
  'harness-engineering-nedir-claude-code-ve-codex-rehberi': {
    title: 'Harness Engineering Nedir, Ne Demek? Claude Code ve Codex Rehberi',
    description:
      'Harness engineering ne demek? Bir yapay zekâ ajanının çalıştığı ortamı tasarlamak: talimat, araç, izin ve testler. Claude Code ve Codex için ilk kurulum adımları.',
    related: [
      'agent-loop-harness-ve-factory-nedir-kod-ajanlari-birlikte-nasil-calisir',
      'claude-code-ve-codex-ile-uzun-isler-kod-ajanlari-icin-9-tasarim-kalibi',
      'llm-agentlarda-kontrol-edilebilirlik-nasil-saglanir',
    ],
  },
  // Sorgu: "harness factory" (2026-12).
  'agent-loop-harness-ve-factory-nedir-kod-ajanlari-birlikte-nasil-calisir': {
    description:
      'Agent loop, harness ve factory ne demek? Claude Code ve Codex aynı projede çalışırken görevler nasıl bölünür, değişiklikler nasıl doğrulanır?',
    related: ['harness-engineering-nedir-claude-code-ve-codex-rehberi'],
  },
  'claude-code-ve-codex-ile-uzun-isler-kod-ajanlari-icin-9-tasarim-kalibi': {
    related: ['harness-engineering-nedir-claude-code-ve-codex-rehberi'],
  },
};
