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
  // Hedef sorgular: "context engineering nedir / ne demek", "bağlam mühendisliği nedir" (yayın 2027-01-01).
  'context-engineering-nedir-yapay-zeka-ajaninin-yukunu-tartmak': {
    title: 'Context Engineering Nedir? Prompt Engineering ile Farkı',
    description:
      'Context engineering (bağlam mühendisliği) ne demek, prompt engineering ile farkı ne? Ajanının bağlam bütçesini aynı gün çıkarman için adım adım rehber.',
    related: [
      'harness-engineering-nedir-claude-code-ve-codex-rehberi',
      'agentlarda-tool-fazlaligi-neden-zararli',
      'buyuk-dil-modelleri-llm-nasil-calisir-tokendan-rag-e',
    ],
  },
  // Hedef sorgular: "agent skills nedir", "skill.md nedir", "agents.md nedir" (yayın 2027-01-01).
  'agent-skills-nedir-skill-md-agents-md-ve-mcp-arasinda-nasil-secim-yapilir': {
    title: 'Agent Skills Nedir? SKILL.md, AGENTS.md ve MCP Farkı',
    description:
      "Agent Skills nedir, SKILL.md nasıl yazılır? Bir bilgiyi AGENTS.md'ye mi, skill'e mi, MCP'ye mi koyacağını seçtiren basit kural ve tam örnek.",
    related: [
      'harness-engineering-nedir-claude-code-ve-codex-rehberi',
      'context-engineering-nedir-yapay-zeka-ajaninin-yukunu-tartmak',
      'agentlarda-tool-fazlaligi-neden-zararli',
    ],
  },
  // Hedef sorgular: "anthropic model 7", "model 8 nedir", "claude model 7" (yayın 2027-01-01).
  'anthropic-model-7-ve-model-8-nedir-olculen-beyan-edilen-kulaktan-gelen': {
    title: 'Anthropic Model 7 ve Model 8 Nedir? Ne Kadarı Doğru?',
    description:
      "Anthropic Model 7 ve Model 8 nedir, Claude'dan ne kadar güçlü? METR raporu ve Anthropic belgeleriyle ölçüleni, beyanı ve dedikoduyu ayırdım.",
    related: [
      'yapay-zeka-ajani-gonderdim-dediginde-nasil-emin-oluruz',
      'buyuk-dil-modelleri-llm-nasil-calisir-tokendan-rag-e',
      'harness-engineering-nedir-claude-code-ve-codex-rehberi',
    ],
  },
  // Hedef sorgular: "codex mi claude code mu", "claude code vs codex" (yayın 2027-01-01).
  'codex-mi-claude-code-mu-karari-modele-degil-kanitin-yerine-gore-ver': {
    title: 'Codex mi, Claude Code mu? İşine Göre Seçim Rehberi (2027)',
    description:
      'Codex ve Claude Code nedir, hangisini seçmelisin? Kararı benchmark ile değil, işin bittiğini neyin kanıtladığına bakarak ver. 30 dakikalık deneme içinde.',
    related: [
      'harness-engineering-nedir-claude-code-ve-codex-rehberi',
      'claude-code-ve-codex-ile-uzun-isler-kod-ajanlari-icin-9-tasarim-kalibi',
      'yapay-zeka-ajani-gonderdim-dediginde-nasil-emin-oluruz',
    ],
  },
  'claude-code-ve-codex-ile-uzun-isler-kod-ajanlari-icin-9-tasarim-kalibi': {
    related: ['harness-engineering-nedir-claude-code-ve-codex-rehberi'],
  },
};
