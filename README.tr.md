# Sınırsız Arena

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Durum:** kararlı (2.2.0). API anahtarlarının isteğe bağlı parola ile şifrelenmesi ve demo istem setleri yenidir; şifreleme **üçüncü bir taraf tarafından denetlenmemiştir**.

**Çevrimdışı:** kısmen. Arayüz ilk ziyaretten sonra çevrimdışı yüklenir; demo modeller ve tarayıcı içi motorlar ağ olmadan çalışır; bulut modelleri ve yerel sunucular bağlantı gerektirir.

Yapay zekâ modelleri arasında kör düellolar, yerel Elo sıralamasıyla — tek bir HTML dosyasında.

**Canlı uygulama:** https://chiuta.github.io/ARENA/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

ARENA, hangisinin hangisi olduğunu bilmeden iki dil modelini karşılaştırdığınız tek dosyalık bir uygulamadır (`index.html`, saf JavaScript): aynı istemi iki anonim "dövüşçüye" gönderir, daha iyi yanıta oy verirsiniz; ardından uygulama kim olduklarını gösterir ve bir Elo sıralamasını günceller. Modeller bulut hizmetleri (kendi API anahtarınızla), yerel sunucular veya tarayıcı içi motorlar olabilir; hiçbir anahtar olmadan çalışan demo modeller de vardır.

## Özellikler

- **Değerlendirme (2.0):** istem setleri (bir satır = bir istem, isteğe bağlı olarak `kategori | istem`), ardışık kör düello oturumları, kategori bazında Elo sıralaması (geçmişten yeniden hesaplanır) ve dışa aktarılabilir bir JSON raporu (API anahtarı yok, istem metni yok). Hepsi yerel.
- Dört sekme: **Düello**, **Karşılaştırma**, **Sıralama**, **Ayarlar**.
- Kör düello: "A daha iyi", "B daha iyi", "Berabere", "İkisi de kötü" düğmeleri; oydan sonra modeller açıklanır.
- Karşılaştırma: iki dövüşçüyü kendiniz seçersiniz, oy ve Elo yoktur.
- Yerel Elo sıralaması (1000'den başlar, K=32; beraberlik ve "ikisi de kötü" berabere sayılır), "Sıralamayı sıfırla" düğmesiyle.
- Ayarlar: model ekleme/düzenleme/silme (ad, sağlayıcı, model kimliği, temel URL, API anahtarı), "Test" düğmesi, "Tüm etkin modelleri test et".
- Sağlayıcı türleri: OpenAI uyumlu, Anthropic, Ollama (yerel), Pollinations (isteğe bağlı anahtar), WebLLM (WebGPU), tarayıcıya yerleşik yapay zekâ (Gemini Nano), Transformers.js ve demo modeller.
- Entegre edilebilir yapay zekâ kataloğu (29 Temmuz 2026 tarihli, 176 kayıt, 65 sağlayıcı, koddaki katalogdan 2 Kasım 2026'da sayıldı; katalog verileri 29 Temmuz 2026 tarihli), filtrelerle, "+ Tümünü ekle" ve model listesini sağlayıcıdan eşitlemek için "⟳" ile.
- "Her şeyi dışa aktar (JSON)", "İçe aktar", "Her şeyi sil".
- Klavye kısayolları: bir metin alanında değilken `1` / `2` / `3` / `4` oy verir (A, B, berabere, ikisi de kötü); metin alanında `Ctrl`/`Cmd`+`Enter` düelloyu veya karşılaştırmayı başlatır.
- "Sıralamayı dışa aktar (CSV)" (Sıralama sekmesinde): yerel olarak oluşturulan bir dosya; `=`, `+`, `-`, `@` ile başlayan adlar etkisiz hale getirilir.
- Ayarlarda bir seçenek: "API anahtarlarını yalnızca oturumda sakla" — anahtarlar artık `localStorage` içine yazılmaz (`sessionStorage` içinde kalır ve sekme kapatıldığında silinir).
- 8 dilde arayüz (başlıkta RO / EN / FR / IT / ES / PT / DE / HU seçicisi; demo dövüşçüler seçilen dilde yanıt verir; yapay zekâ kataloğundaki grup başına notlar Rumence kalır).

## Kullanım kılavuzu

1. **Ayarlar** sekmesini açın ve en az iki etkin dövüşçü ekleyin: "+ Model ekle" düğmesine basın, sağlayıcıyı, model kimliğini, temel URL'yi ve API anahtarını doldurun, ardından "Kaydet". Anahtarsız demo modelleri de kullanabilirsiniz.
2. Bir modeli denetlemek için "Test" düğmesine veya "⚡ Tüm etkin modelleri test et" düğmesine basın (not: her test sağlayıcının kotasından bir çağrı harcar; uygulama onay ister).
3. **Düello** sekmesine gidin, soruyu veya görevi yazın ve "Düelloyu başlat" düğmesine basın. "Durdur" üretimi keser.
4. İki yanıtı (A ve B) okuyun ve oy verin. Ardından modellerin kimliğini ve sonucu görürsünüz; "Yeni düello" bir başkasını başlatır.
5. **Karşılaştırma** sekmesi: iki dövüşçüyü elle seçin ve puansız doğrudan karşılaştırma için "Karşılaştır" düğmesine basın.
6. **Sıralama** sekmesi: Elo puanını, düello sayısını ve galibiyet/beraberlik/mağlubiyetleri görün; "Sıralamayı sıfırla" onu boşaltır.
7. Yedekleme: **Ayarlar → Verileriniz** bölümünde "Her şeyi dışa aktar (JSON)" modelleri, anahtarları ve sıralamayı kaydeder; "İçe aktar" bunları geri yükler. Dışa aktarılan dosya API anahtarlarını içerir, güvenle saklayın.
8. Dili başlıktaki seçiciden değiştirin.

## Gizlilik ve ağ

- **Yerel depolama:** tüm veriler (modeller, API anahtarları, sıralama, geçmiş) `localStorage` içinde `arena-ff-v1` anahtarı altında kaydedilir. API anahtarları Ayarlar'dan ayrı olarak, yalnızca `sessionStorage` içinde tutulabilir. `localStorage` kullanılamıyorsa, sayfa kapatıldığında veriler kaybolur.
- **Ağ:** uygulamanın kendi sunucusu yoktur ve telemetri göndermez. Sohbet istekleri doğrudan tarayıcıdan, yapılandırdığınız sağlayıcıya (örneğin `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, yerel bir `localhost` sunucusu vb.) anahtarınızla gider.
- **CDN:** yalnızca tarayıcı içi motorları seçerseniz, modüller aynı kaynağın `vendor/` dizininden yüklenir (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, CDN yok); ardından WebLLM model kitaplığı (`.wasm`, sabitlenmiş `binary-mlc-llm-libs` commit'i, SHA-256 SRI ile doğrulanır) veya ONNX Runtime `.wasm` (sabitlenmiş jsDelivr URL'si, SHA-256 doğrulaması, uyuşmazlıkta reddedilir) ve model ağırlıkları (örn. Hugging Face'ten, sabitlenmiş karma yok) indirilir.
- **Bulut modelleri varsayılan olarak devre dışı:** anahtar gerektirmeyen katalog modelleri (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) listeye eklenir ancak **devre dışıdır**; bunları etkinleştirmek (**Ayarlar**'da bir anahtar) açık onay gerektirir ve ancak o zaman bir düello onlara istemi gönderebilir. Bu sürümden sonraki ilk çalıştırmada, önceki bir sürümden etkin kalmış bu türdeki modeller bir kez devre dışı bırakılır. Onay olmadan yalnızca demo (çevrimdışı) modeller etkindir.
- **API anahtarları:** varsayılan olarak `localStorage` içinde (`arena-ff-v1`) düz metin olarak tutulur; "yalnızca oturum" seçeneğiyle (Ayarlar → Verileriniz) yalnızca `sessionStorage` içinde (`arena-ff-v1-keys`) tutulur ve diske yazılmaz; "Her şeyi dışa aktar" sırasında uygulama anahtarları eklemek isteyip istemediğinizi sorar (İptal = anahtarsız dışa aktarma). Tarayıcı profiline erişimi olan veya bu kaynakta çalışan bir betiği olan herkes bunları okuyabilir.
- Katalogdaki bağlantılar (belgeler, anahtar konsolları) yalnızca tıklandığında açılır.
- Demo modeller ağ çağrısı yapmaz.

- **CSP:** sayfanın bir CSP ilkesi vardır: betikler yalnızca satır içi, SHA-256 karmasıyla (`'unsafe-inline'` yok), artı `'self'` (tarayıcı içi motorlar `vendor/` dizininden gelir), `https:`/`http:`/`ws:` bağlantıları (sağlayıcıların temel adresleri kullanıcı tarafından yapılandırılır, dolayısıyla sıralanamaz), nesne yok, `base`/`form` engelli.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. Demo modeller tamamen çevrimdışı çalışır. Bulut sağlayıcıları, WebLLM/Transformers.js motorlarının içe aktarılması ve katalog eşitlemesi internet gerektirir; Ollama veya başka bir yerel sunucu, sunucu tarayıcıdan gelen çağrıları kabul ediyorsa (CORS) yerel ağ üzerinden çalışır.

## API anahtarları için parola ile şifreleme (2.1.0'dan beri, isteğe bağlı)

**Ayarlar → Verileriniz** bölümünde bir "Parola koruması" kartı vardır. **Varsayılan olarak kapalı**: anahtarlar eskisi gibi çalışmaya devam eder (düz `localStorage` veya "yalnızca oturum" seçeneğiyle `sessionStorage`).

- Açtığınızda, tüm modellerin anahtarları **AES-256-GCM** ile şifrelenir; anahtar, parolanızdan **PBKDF2-SHA256, 600.000 yineleme ve rastgele 16 baytlık tuz** ile türetilir ve `arena-ff-v1-vault` içinde tek bir zarf olarak saklanır. Bu durumda `arena-ff-v1` anahtar içermez ve `sessionStorage` kopyası kaldırılır. Eski kopyalar yalnızca zarf geri okunup başarıyla çözüldükten sonra değiştirilir (kayıpsız geçiş). "Korumayı kapat", parolayı onayladıktan sonra anahtarları geri koyar.
- Uygulama açılırken parolayı sorar (iletişim kutusunu kapatıp daha sonra Ayarlar'dan kilidi açabilirsiniz). Kilidi açılmış anahtarlar yalnızca bellekte yaşar; "Şimdi kilitle" onları bırakır. "Tüm verileri sil" kasayı da kaldırır. Şifrelenmemiş kit yedeği kasayı asla içermez.
- **Dürüst sınırlar:** bileşen küçüktür ve **üçüncü bir taraf tarafından denetlenmemiştir**; parola kurtarılamaz (unutursanız anahtarları yeniden girin); anahtarların kilidi açıkken sayfada çalışan kötü amaçlı bir betiğe veya uzantıya karşı koruma sağlamaz; kısa bir parola çevrimdışı tahmin edilebilir. Dışa aktarmada "API anahtarlarını ekle" kutusunu işaretlerseniz, anahtarlar o dosyada kasadan düz metin olarak çıkar: bu sizin seçiminiz ve sorumluluğunuzdur. Kartın metni Rumence ve İngilizce olarak mevcuttur (diğer diller İngilizceye döner).
- Testler: `node tests/keyvault-core.test.mjs` ve `node tests/keyvault-ui.test.mjs`.
- Diller: kart ve iletişim kutuları 8 arayüz dilinin hepsinde mevcuttur (RO ve EN elle yazılmıştır; FR/IT/ES/PT/DE/HU **makine çevirileridir, ana dili konuşanlarca doğrulanmamıştır**). Test: `node tests/keyvault-i18n.test.mjs`.

## Rumence demo istem setleri (2.1.0'dan beri)

**Değerlendirme** sekmesinde "Demo setlerini ekle (RO)", sabit kimlikli (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) üç seti listenize kopyalar; böylece farklı kişiler (veya siz, farklı tarihlerde) modelleri **aynı istemler** üzerinde karşılaştırabilir:

| Kimlik | İçerik (her biri 10 istem, her biri bir kategoriyle) |
|---|---|
| `demo-ro-1` | Bilgi ve akıl yürütme: coğrafya, tarih, bilim, mantık, matematik, kültür, sağlık, belirsizlik (tuzak soru), etik, birim dönüştürme |
| `demo-ro-2` | Yazı ve Rumen dili: düzeltme, özet, e-posta, dize, çeviri, ton, dil bilgisi, atasözü, başlıklar, kısıtlama |
| `demo-ro-3` | Kod, veri ve talimatlar: Python, SQL, regex, katı JSON, numaralı adımlar, aritmetik, olasılık, hata ayıklama, güvenlik |

**Bunlar gösterim setleridir**: kısa, elle yazılmış, istatistiksel olarak doğrulanmış bir kıyaslama değildir. Kopyalanırlar, bu yüzden düzenleyebilir veya silebilirsiniz; Değerlendirme sekmesindeki "Raporu dışa aktar (JSON)" düğmesi seti ve sonuçları kaydeder. Tekrarlanabilirlik için aynı model sürümlerini, aynı setleri ve sağlayıcı izin veriyorsa aynı sıcaklığı koruyun: uygulama modellerin rastgeleliğini denetlemez.

## Yeni özellikler (v1.1.0)

- **Yanıtları sesli okuma** (düelloda ve karşılaştırmada "A'yı dinle" / "B'yi dinle" / "Durdur" düğmeleri; FFF.tts): sistem sesini kullanır ve metin tarayıcıdan çıkmaz. Tarayıcıda sentezleyici yoksa hata değil, bir ileti görünür.
- **Düelloyu / karşılaştırmayı Markdown olarak dışa aktarma** ("Dışa aktar (.md)"): soru ve iki yanıt. Oydan önce düello kör kalır: dosya model adlarını içermez ve bunu belirtir; oydan sonra adlar eklenir.
- **Şeffaflık etiketi ve `.fff.json` kopyası** (ortak kit: core, label, bundle, tts): `v 1.1.0 · 2026-10-14` üzerine tıklayın. **Not:** kopya ayrıca `localStorage` içinde kayıtlı API anahtarlarını da içerir; "Parola ile şifrele" seçeneğini veya mevcut "API anahtarlarını yalnızca oturumda sakla" seçeneğini kullanın.
- Düzeltildi: panel başlıklarında negatif puanın kırmızı renginin karşıtlığı (axe-core color-contrast).
- Yeni metinler ro, en, fr, it, es, pt, hu, de dillerindedir; fr/it/es/pt/hu/de çevirileri otomatiktir ve ana dili konuşanlarca doğrulanmamıştır (mevcut arayüz ro/en/fr olarak kalır).
- Testler: `tests/fff-r8.test.mjs` (ağ engellenmiş, 1280 ve 360 px, axe 0 ihlal, demo modellerle düello).

## Geçmiş / Değişiklik günlüğü

### 1.3.9 — 2026-10-23

- Erişilebilirlik: dokunmatik ekranlarda (`pointer:coarse`) dil, sekme, öneri, mini ve chip düğmeleri, seçiciler ve arama alanları en az 44 px'tir; model anahtarları 44 px'lik dokunma alanı alır. Masaüstünde değişiklik yok.

### 1.3.6 — 2026-10-22
- Tarayıcı içi motorlar artık bir CDN'ye bağımlı değildir: WebLLM 0.2.84 ve Transformers.js 4.2.0 (ONNX Runtime yükleyicileriyle) `vendor/` içindedir. WebLLM model kitaplıkları (`.wasm`) sabitlenmiş bir `binary-mlc-llm-libs` commit'inden gelir ve SHA-256 SRI ile doğrulanır; ONNX Runtime `.wasm` kullanılmadan önce SHA-256 ile doğrulanır (uyuşmazlıkta reddedilir). CSP, `script-src` içinden `esm.run` ve `cdn.jsdelivr.net` değerlerini çıkarır.
- Bu motorları kullandığınızda sayfa artık tek bir dosya değildir (motorlar `vendor/` içindedir, +6,4 MB). Yeni `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.3.2 — 2026-10-22
- Bulut modelleri gizlilik notu (Ayarlar ve Düello) artık Rumence · İngilizce iki dilli metin yerine yalnızca geçerli arayüz dilinde gösterilir; fr, it, es, pt, de ve hu dillerine çevrilmiştir.

### 1.3.1 — 2026-10-22
- Ayarlar'daki sağlayıcı kataloğu (grup adları, sağlayıcı başına notlar, model etiketleri, sağlayıcı seçenekleri ve hata kodları) artık Rumence kalmak yerine sekiz dilin hepsine çevrilmiştir.

### 1.2.0 — 2026-10-18
- Güvenlik: Ayarlar'dan dışa aktarma, "API anahtarlarını ekle…" kutusunu işaretleyip onaylamadığınız sürece artık API anahtarlarını İÇERMEZ; kit'teki şifrelenmemiş yedek kopya (1.1.0) anahtarları boşaltır (parola ile şifrelenmiş olan onları korur). Şifrelenmemiş bir kopyayı geri yüklemek artık anahtarları geri getirmez: elle yeniden girilirler.

### 1.1.0 — 2026-10-14
- Yeni: yanıtları sesli okuma, düello/karşılaştırmanın Markdown olarak dışa aktarılması, şeffaflık etiketi ve `.fff.json` kopyası (ortak kit); karşıtlık düzeltildi.

### 12 Ekim 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: Altı window.confirm istemi (sıfırlama, model silme, bulut onayı, anahtar dışa aktarma, verileri silme, toplu test) sayfa içi iletişim kutularıyla değiştirildi; geçersiz JSON içe aktarma iletisi çevrildi; asgari metin boyutu 12 px.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü kayıt)
- Rumence ve İngilizcenin yanında Fransızca arayüz (demo dövüşçüler ve katalog notu dahil ≈110 metin).
- Düzeltildi: önceki bir bildirimin (toast) metni, kaybolduktan sonra `aria-live` bölgesinde kalıyordu; adsız bir modeli kaydetmek artık bir ileti gösterir ve alanı `aria-invalid` olarak işaretler (daha önce görünür bir şey olmuyordu).

### 11 Ekim 2026 (ikinci kayıt)
- Güvenlik: karmaya göre `script-src` içeren CSP (`'unsafe-inline'` yok); "API anahtarları yalnızca oturumda" seçeneği.
- Oy verme ve başlatma için klavye kısayolları, sıralamanın CSV olarak dışa aktarılması; Rumence ve İngilizce yeni metinler.

### 11 Ekim 2026
- Erişilebilirlik: `h1` başlığı eklendi, dil seçici etiketli bir <nav> olarak yapıldı (axe: 0 ihlal).
- Demo yanıtlar artık gerçek bir model tarafından değil, bir üslup şablonundan üretildiklerini belirten görünür bir not taşır.
- Yapay zekâ kataloğu: uygulamadaki not (RO/EN), son denetimin 29 Temmuz 2026'da yapıldığını ve 11 Ekim 2026'da yeniden doğrulanmadığını belirtir.
- CSP eklendi (betikler yalnızca satır içi + esm.run/cdn.jsdelivr.net; nesne yok).

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kitaplıklar kendi lisanslarını korur.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf.

## Özet

ARENA, yapay zekâ modelleri arasında yerel Elo sıralamasıyla kör birebir düellolar için tek dosyalık bir HTML uygulamasıdır. Modeller bulut API'leri (kendi anahtarınız), yerel sunucular (örn. Ollama) veya tarayıcı içi motorlar olabilir; demo modeller çevrimdışı çalışır. Veriler localStorage içinde (`arena-ff-v1`) kalır; istekler doğrudan tarayıcıdan yapılandırdığınız sağlayıcıya gider. 8 dilde arayüz. Lisans: MIT (bkz. LICENSE).

Denetim: 2026-10-10 (2. tur: 2026-10-11, bulut modelleri varsayılan olarak devre dışı, anahtarlı/anahtarsız dışa aktarma) — kod (ağ istekleri, içe aktarılan durumun temizlenmesi, yanıtların textContent ile işlenmesi), erişilebilirlik (axe: karşıtlık düzeltildi) ve çalışma (demo modellerle düello, sekmeler) doğrulandı. Tarayıcı içi motorlar (WebLLM/Transformers.js) isteğe bağlıdır ve yalnızca istek üzerine `vendor/` dizininden yüklenir.
