# İçerik notları (2026-12-11)

Sitedeki metinlerin özeti, SEO kararları ve açık sorular. Tasarım, CSS ve bileşen yapısı değişmedi.
Metnin kaynağı: `src/data/*.ts`, `src/config.ts`, bileşenlerdeki sabit metinler.

## Bölüm bölüm metinler

**Hero** (değişmedi, İsmail'in onayı): "Merhaba, ben İsmail." · h1 "Yazılım ve Yapay Zeka ürünleri *geliştiriyorum.*" · filigran SOFTWARE DEVELOPER · etiketler: Yapay zekâ, Web uygulamaları, Sesli asistan, AI ajanları, SaaS · kartlar: Deneyim 5 yıl, Canlıdaki ürünüm Lethiring. Yalnız portre alt metni güncellendi.

**Mektup** (`story.ts`). Sorunla açılmıyor; doğrudan kim olduğumla başlıyor.
- Ben kimim: Ben İsmail Can Karataş. İstanbul'da yaşıyorum, 2021'den beri yazılım geliştiriyorum. Son iki yıldır işimin merkezinde yapay zekâ var. / React, Node.js ve Python… ==RAG tabanlı asistanlar==, yazılı ve sesli destek veren asistanlar, AI agent'lar. / İhtiyaç analizinden mimariye, ==canlı ortama== kadar.
- Polaroidler: "istanbul" · "kendi ürünüm" · "sektöre girdiğim yıl"
- Ne yapıyorum: Lethiring, adayla telefonda ==Türkçe konuşan== işe alım platformu, bugün canlıda. / Şirketler için aynı iş: asistanlar, sesli asistanlar, otomasyon, web uygulamaları; sıfırdan proje, katılım ya da küçük iş. / "Fikir kâğıtta kalmasın, ((canlıya)) çıksın."
- 3 fosfor, 1 oval.

**Hakkımda:** "2021'den beri yazılım, *son iki yıldır yapay zekâ.*" · kartlar: Sektörde 2021'den beri 5 yıl · Canlıdaki ürün Lethiring · Çalıştığım yerler · "Analizden canlıya" + slogan "Ürün geliştiren danışmanlık."

**Projeler:** "Canlıya aldığım *projeler*". Lethiring: "Yapay zekâ destekli işe alım · SaaS"; özet: CV'yi okur, adayı pozisyona göre gerekçeli puanlar, Aday Hattı'nda sesli asistan ön başvuruyu telefonda alır.

**Hizmetler:** "Geliştirdiğim *sistemler*"
- 01 Yapay zekâ asistanları: dokümanlarınızdan Türkçe cevap veren, kaynak gösteren RAG tabanlı asistan; gerekirse AI agent olarak işlem yapar.
- 02 Sesli asistan: telefonda Türkçe konuşan, görüşmeyi özetleyip sisteminize kaydeden sesli yapay zekâ asistanı.
- 03 Otomasyon ve entegrasyon: elle tekrarlanan işler → API ve üçüncü parti entegrasyonlarıyla izlenebilir akışlar.
- 04 Web uygulamaları: Next.js, React, Node.js ile panel, portal, SaaS; dokümante, devredilebilir.
- 05 Danışmanlık ve eğitim (yalnız form konusu ve veri dosyasında; ana sayfa düzeni 4 kart gösteriyor).
- Teklif kartı: "Projenizi konuşalım" + 5 iş gününde yazılı teklif.

**Çalışma şekli:** "Her ölçekte iş, *tek bir süreç*" · Kısa ve net işler / Uçtan uca proje · taahhüt metinleri birinci tekil şahsa çevrildi (içerik aynı).

**Deneyim:** "Çalıştığım *ekipler*" · Yerinde Teknoloji (Full Stack & AI Developer → Forward Deployed Software Engineer) · Emlak Konut GYO (SAP ekibi) · Gen Yazılım (Genotip, FHIR) · INDATA (ilk iş).

**SSS (5 madde):** veri ve KVKK · RAG nedir · şirket içi model · bağımlılık · teklif ve faturalama (1 iş günü yanıt, 5 iş günü teklif, şahıs şirketi faturası, gizlilik sözleşmesi). "Mevcut ekibimizle çalışılabilir mi?" sorusu çıkarıldı; aynı bilgi Çalışma şekli kartında ("Mevcut projeye katılım") duruyor.

**Yazılar, alt bilgi:** değişmedi. Alt bilgide resmî unvan.

**İletişim:** lead'e "1 iş günü içinde dönerim" eklendi; başarı mesajı "En geç 1 iş günü içinde dönerim."

**404:** açıklamaya ana sayfa yönlendirmesi eklendi.

## Meta

| Sayfa | title | description |
|---|---|---|
| / | İsmail Can Karataş · Yazılım ve yapay zekâ danışmanlığı (55) | İstanbul'da yazılım ve yapay zekâ danışmanlığı: RAG tabanlı asistanlar, sesli yapay zekâ, AI agent geliştirme, Next.js ve React ile web uygulamaları. (149) |
| /iletisim | İletişim ve proje görüşmesi · İsmail Can Karataş (48) | Yapay zekâ asistanı, sesli asistan, otomasyon ya da web uygulaması projenizi yazın. 1 iş günü içinde dönerim, teklif en geç 5 iş gününde. (137) |
| /kvkk | KVKK aydınlatma metni · İsmail Can Karataş (42) | İsmail Can Karataş iletişim formunda işlenen kişisel veriler hakkında 6698 sayılı KVKK kapsamında aydınlatma metni. (115) |
| 404 | Sayfa bulunamadı (404) · İsmail Can Karataş (43), noindex | Aradığınız sayfa bulunamadı. Ana sayfadan… (100) |

- OG ve Twitter: title/description sayfa meta'sından gelir; `twitter:title`, `twitter:description`, `twitter:image`, `og:image:alt` eklendi.
- Her sayfada tek h1. Ana sayfada h2/h3 sırası: mektup (h2) → Hakkımda → Projeler → Hizmetler (h3 kartlar) → Çalışma şekli → Deneyim → SSS (h3 sorular) → Yazılar → çağrı bandı.
- JSON-LD (`Base.astro`, `@graph`): Person (jobTitle, knowsAbout, alumniOf, address İstanbul, sameAs LinkedIn/GitHub/Medium) her sayfada; ana sayfada ek olarak ProfessionalService (resmî unvan, 4 hizmet kartının adı ve metniyle OfferCatalog) ve FAQPage (görünen 5 soru-cevap). İçerik doğrudan aynı veri dosyalarından üretilir, sayfa metniyle birebir aynıdır.
- `robots.txt` doğru (sitemap-index.xml). Sitemap: `/iletisim` filtresi kaldırıldı, artık `/`, `/iletisim/`, `/kvkk/` listeleniyor (404 ve /api hariç).

## Anahtar kelimeler ve yerleri

| Arama | Nerede |
|---|---|
| yazılım ve yapay zekâ danışmanlığı (İstanbul) | home title, meta description, ProfessionalService adı/açıklaması, alt bilgi unvanı |
| yapay zekâ danışmanlığı | title, description |
| yapay zekâ asistanı geliştirme | Hizmet 01, mektup, SSS (RAG), iletişim description |
| AI agent geliştirme | meta description, Hizmet 01, mektup, Deneyim (Yerinde), knowsAbout |
| sesli yapay zekâ asistanı | Hizmet 02, mektup, Lethiring özeti, description |
| RAG | mektup (fosfor), Hizmet 01, SSS sorusu, Deneyim, description |
| Next.js / React geliştirici | Hizmet 04, mektup, description, knowsAbout |
| freelance yazılım geliştirici İstanbul | mektup ("İstanbul'da yaşıyorum"), Person address; "freelance" kelimesi sayfa metninde yok, yalnız form konusunda ("İş / freelance ilanı") |

## İsmail'e sorular

1. **"Freelance"**: hedef aramada var ama metne koymadım; "danışmanlık" konumlandırmasıyla çelişebilir. Hakkımda ya da mektupta "freelance" geçsin mi?
2. **Bakiye sorgulama**: LinkedIn'deki AI Agent örneklerinden "bakiye sorgulama"yı, cari/muhasebe çağrışımı yapabileceği için yazmadım (yalnız "sayfa açan, e-posta gönderen"). Eklensin mi?
3. **Hizmet 05 (Danışmanlık ve eğitim)** ana sayfadaki Hizmetler gridinde görünmüyor (düzen 4 kart); yalnız formda ve Çalışma şekli listesinde var. Düzen değişmediği için böyle bıraktım.
4. **Polaroid "sektöre girdiğim yıl"**: eski yazı "kod yazmaya başladığım yıl" idi. 2021 ilk iş yılın (INDATA); kod yazmaya daha önce başladıysan bu daha doğru. Onayla.
5. **"Son iki yıldır yapay zekâ"**: Ara 2024'ten bugüne sayıldı. Emlak Konut'taki üretken yapay zekâ projesi (Ağu 2024) de dahil edilirse doğru. Onayla.
6. **İnovasyon Kulübü, Kriz İletişimi Hackathonu, sertifikalar**: Deneyim bileşeni dört kayıt için tasarlandığından (halkalar, yan menü listesi) eklemedim. İstersen Hakkımda'ya tek satır eklenebilir.
7. **OG görseli**: hâlâ kare portre (`/ismail.jpg`, summary kartı). 1200×630 bir paylaşım görseli üretilsin mi?
8. **Sitemap'e `/iletisim`**: önceden bilerek dışarıda bırakılmış olabilir; ben ekledim. Bir nedeni varsa geri alınır (`astro.config.mjs` filtresi).
9. **"Kurumsal faturalandırma"** taahhüt başlığında "kurumsal" kelimesi geçiyor (yasaklı ifade "kurumsal sistemler/yazılım platformu" değil). Sorun görürsen "Fatura ve tedarikçi kaydı" yapılabilir.
