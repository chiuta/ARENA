# Sınırsız Arena

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartuv:** 2026-11-22

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Alet:** sabit (2.2.0). API açqıçlarını şifrenen parol ile ihtiyariy şifrelev ve demo suval toplamları yañıdır; şifrelev **üçünci taraf tarafından denetlenmegen**.

**Offlayn:** qısmen. Interfeys ilk ziyaretten soñ offlayn yüklenir, demo modeller ve brauzer içindeki motorlar tor olmadan çalışa; bulut modelleri ve yerli serverler bağlantı talap eteler.

Suni zeka modelleri arasında kör düeller, yerli Elo sıralaması ile — bir HTML dosyasında.

**Canlı ilova:** https://chiuta.github.io/ARENA/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

ARENA — qaysısı qaysı olğanını bilmeden eki til modelini deñeştirgen bir dosyalı ilovadır (`index.html`, sade JavaScript): aynı suvalni eki isimsiz «çarpışıcığa» yibereresiz, ekşi cevapqa ses beresiz, soñra ilova olarnıñ kim olğanını kösterir ve Elo sıralamasını yañartır. Modeller bulut hizmetleri (öz API açqıçıñız ile), yerli serverler yaki brauzer içindeki motorlar ola bilir; hiç bir açqıçsız çalışqan demo modeller de bar.

## İmkânlar

- **Qıymetlendirüv (2.0):** suval toplamları (bir satır = bir suval, istege köre `kategoriya | suval`), ardı-ardına kör düel seanslar, kategoriyalar boyunca Elo sıralaması (tarihtan yañıdan esaplanır) ve eksport etilebilgen JSON raporı (API açqıçları yoq, suval metinleri yoq). Episi yerli.
- Dört sekme: **Düel**, **Deñeştirüv**, **Sıralama**, **Sazlamalar**.
- Kör düel: «A ekşi», «B ekşi», «Beraberlik», «Ekisi de fena» tüymeleri; ses bergennen soñ modeller açılır.
- Deñeştirüv: eki çarpışıcını özüñiz sayladıñız, ses ve Elo yoq.
- Yerli Elo sıralaması (1000-den başlay, K=32; beraberlik ve «ekisi de fena» beraberlik olaraq sayıla), «Sıralamanı sıfırla» tüymesi ile.
- Sazlamalar: model ekleü/tüzetüv/silüv (ad, temin etici, model kimligi, esas URL, API açqıçı), «Tekşer» tüymesi, «Episi faal modellerni tekşer».
- Temin etici türleri: OpenAI ile uyğun, Anthropic, Ollama (yerli), Pollinations (ihtiyariy açqıç), WebLLM (WebGPU), brauzerge quruluğan suni zeka (Gemini Nano), Transformers.js ve demo modeller.
- Entegratsiya etilebilgen suni zekalar kataloğı (2026 senesi 29 iyul tarihli, 176 yazı, 65 temin etici, koddaki katalogtan 2026 senesi 2 noyabrde sayılğan; katalog malümatı 2026 senesi 29 iyul tarihli), süzgüçler, «+ Episini ekle» ve model cedvelini temin etici ile eşleştirmek içün «⟳» ile.
- «Episini eksport et (JSON)», «Import et», «Episini sil».
- Klaviatura qısqa yolları: metin yerinde olmağanıñızda `1` / `2` / `3` / `4` ses bere (A, B, beraberlik, ekisi de fena); metin yerinde `Ctrl`/`Cmd`+`Enter` düelni yaki deñeştirüvni başlata.
- «Sıralamanı eksport et (CSV)» (Sıralama sekmesinde): yerli olaraq yaratılğan dosya; `=`, `+`, `-`, `@` ile başlağan adlar zararsızlaştırıla.
- Sazlamalarda bir parametr: «API açqıçlarını yalıñız seansta saqla» — açqıçlar endi `localStorage`ke yazılmay (olar `sessionStorage`te qala ve sekme qapatılğanda yoq ola).
- 8 tilde interfeys (başlıqta RO / EN / FR / IT / ES / PT / DE / HU saylayıcısı; demo çarpışıcılar saylanğan tilde cevap bere; suni zeka katalogındaki toparlar boyunca notlar romanca qala).

## Qullanıcı rehberi

1. **Sazlamalar** sekmesini açıñız ve eñ az eki faal çarpışıcı ekleñiz: «+ Model ekle» tüymesine basıñız, temin etici, model kimligi, esas URL ve API açqıçını toldurıñız, soñra «Saqla». Açqıçsız demo modellerni de qullanabilirsiñiz.
2. Modelni tekşermek içün «Tekşer» yaki «⚡ Episi faal modellerni tekşer» tüymesine basıñız (diqqat: er tekşerüv temin etici kvotasından bir çağırıvnı sarf ete; ilova tasdıq soray).
3. **Düel** sekmesine keçiñiz, suvalni yaki vazifeni yazıñız ve «Düelni başlat» tüymesine basıñız. «Toqtat» yaratuvnı kese.
4. Eki cevapnı (A ve B) oqunıñız ve ses beriñiz. Soñra modellerniñ kimligini ve neticeni köresiñiz; «Yañı düel» başqasını başlata.
5. **Deñeştirüv** sekmesi: eki çarpışıcını qol ile saylañız ve balsız doğrudan deñeştirüv içün «Deñeştir» tüymesine basıñız.
6. **Sıralama** sekmesi: Elo balını, düeller sanını ve ğalebe/beraberlik/yeñilgilerni köresiñiz; «Sıralamanı sıfırla» onı boşata.
7. Zapas nusha: **Sazlamalar → Malümatlarıñız** içinde «Episini eksport et (JSON)» modellerni, açqıçlarnı ve sıralamanı saqlay; «Import et» olarnı yañıdan yükley. Eksport etilgen dosyada API açqıçları bar, onı emin yerde saqlañız.
8. Tilni başlıqtaki saylayıcıdan deñiştiriñiz.

## Mahremiylik ve tor

- **Yerli saqlav:** bütün malümat (modeller, API açqıçları, sıralama, tarih) `localStorage`de `arena-ff-v1` açqıçı altında saqlana. API açqıçları Sazlamalardan ayrı olaraq, yalıñız `sessionStorage`te saqlanıp ola. `localStorage` mevcut olmasa, malümat saife qapatılğanda yoq ola.
- **Tor:** ilovanıñ öz serveri yoq ve telemetriya yibermey. Sohbet soravları brauzerden doğrudan siz sazlağan temin eticiğe (meselâ `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, yerli `localhost` server ve ilâh.) açqıçıñız ile bara.
- **CDN:** yalıñız brauzer içindeki motorlarnı saylasañız, modüller aynı menşeniñ `vendor/` yerinden yüklene (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, CDN yoq); soñra WebLLM model kitaphanesi (`.wasm`, sabitlengen `binary-mlc-llm-libs` commit, SHA-256 SRI ile tekşerilgen) yaki ONNX Runtime `.wasm` (sabitlengen jsDelivr URL, SHA-256 tekşerüvi, uyğunsızlıqta red etile) ve model ağırlıqları (meselâ Hugging Face'ten, sabitlengen hesh yoq) yüklene.
- **Bulut modelleri kendiliginden sönük:** açqıç talap etmegen katalog modelleri (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) cedvelge ekleneler, amma **sönükler**; olarnı yaqmaq (**Sazlamalar**da bir çevirgiç) açıq tasdıq talap ete ve ancaq o vaqıt düel olarğa suvalni yibere bile. Bu versiyadan soñraki ilk çalıştırıwda, evelki versiyadan faal qalğan bu türdeki modeller bir kere sönderile. Razılıqsız yalıñız demo (offlayn) modeller faaldir.
- **API açqıçları:** kendiliginden `localStorage`de (`arena-ff-v1`) açıq metin olaraq saqlana; «yalıñız seans» parametri ile (Sazlamalar → Malümatlarıñız) yalıñız `sessionStorage`te (`arena-ff-v1-keys`) saqlana ve diskke yazılmay, ve «Episini eksport et» vaqtında ilova açqıçlarnı qoşmaq istegeniñizni soray (İptal = açqıçsız eksport). Brauzer profiline irişimi olğan yaki bu menşede çalışqan skripti olğan er kes olarnı oqup bile.
- Katalogtaki bağlantılar (belgeler, açqıç konsolleri) yalıñız basılğanda açıla.
- Demo modeller tor çağırıvı yapmaylar.

- **CSP:** saifede CSP siyaseti bar: skriptler yalıñız satır içi, SHA-256 hesh ile (`'unsafe-inline'` yoq), ilâveten `'self'` (brauzer içindeki motorlar `vendor/`ten kele), `https:`/`http:`/`ws:` bağlantıları (temin etici esas adresleri qullanıcı tarafından sazlana, onıñ içün olarnı sanap olmay), obyektler yoq, `base`/`form` baqlanğan.

## Yerli olaraq / offlayn çalıştırmaq

`index.html` dosyasını indiriñiz ve brauzerde açıñız. Demo modeller tamamen offlayn çalışa. Bulut temin eticiler, WebLLM/Transformers.js motorlarınıñ import etilüvi ve katalog eşleştirüvi internet talap ete; Ollama yaki başqa yerli server, server brauzerden çağırıvlarnı qabul etse (CORS), yerli tor üzerinden çalışa.

## API açqıçları içün parol ile şifrelev (2.1.0-den berli, ihtiyariy)

**Sazlamalar → Malümatlarıñız** içinde «Parol ile qorçalav» kartı bar. **Kendiliginden sönük**: açqıçlar evelki kibi çalışmağa devam ete (oñay `localStorage`, yaki «yalıñız seans» parametri ile `sessionStorage`).

- Onı yaqqanıñızda, bütün modellerniñ açqıçları **AES-256-GCM** ile şifrelene, açqıç parolıñızdan **PBKDF2-SHA256, 600 000 tekrarlav ve tesadüfiy 16 baytlıq tuz** ile çıqarıla ve `arena-ff-v1-vault` içinde bir zarf olaraq saqlana. O vaqıt `arena-ff-v1` açqıç ihtiva etmey ve `sessionStorage` nusıası çıqarıla. Eski nusıalar yalıñız zarf yañıdan oqulıp muvafaqiyetli deşifrelengennen soñ almaştırıla (ziyansız keçiş). «Qorçalavnı sönder» parolnı tasdıqlağanıñızdan soñ açqıçlarnı yerine qoya.
- İlova açılğanda parolnı soray (dialognı qapatıp soñra Sazlamalardan açıp olasıñız). Açılğan açqıçlar yalıñız hafızada yaşay; «Şimdi qulüple» olarnı taşlay. «Bütün malümatnı sil» saqlavnı da çıqara. Şifrelenmegen kit zapas nusıası saqlavnı hiç vaqıt ihtiva etmey.
- **Açıq sıñırlar:** komponent kiçiktir ve **üçünci taraf tarafından denetlenmegen**; parol qaytarılıp olmay (unutsañız, açqıçlarnı yañıdan kirsetiñiz); açqıçlar açıq iken saifede çalışqan zararlı skriptten yaki keñeytüvden qorçalamay; qısqa parol offlayn tahmin etilip ola. Eksportta «API açqıçlarını qoş» işaretlesañız, açqıçlar o dosyada saqlavdan açıq metin olaraq çıqa: bu sizniñ saylavıñız ve mesuliyetiñizdir. Kartnıñ metni romanca ve inglizce mevcuttır (başqa tiller inglizceye qaytalar).
- Tekşerüvler: `node tests/keyvault-core.test.mjs` ve `node tests/keyvault-ui.test.mjs`.
- Tiller: kart ve dialoglar 8 interfeys tilniñ episinde mevcuttır (RO ve EN qol ile yazılğan; FR/IT/ES/PT/DE/HU — **maşina tarcimeleri, ana tilli olğanlar tarafından tekşerilmegen**). Tekşerüv: `node tests/keyvault-i18n.test.mjs`.

## Romanca demo suval toplamları (2.1.0-den berli)

**Qıymetlendirüv** sekmesinde «Demo toplamlarnı ekle (RO)» sabit kimlikli (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) üç toplamnı cedveliñizge nusıalay, boylece farqlı insanlar (yaki siz, farqlı tarihlerde) modellerni **aynı suvaller** üzerinde deñeştirip bile:

| Kimlik | Mündericesi (er biri 10 suval, er biri kategoriya ile) |
|---|---|
| `demo-ro-1` | Bilgi ve muhakeme: coğrafiya, tarih, ilim, mantıq, matematika, kültür, sağlıq, belirsizlik (tuzaq suval), etika, ölçü birimlerini çevirüv |
| `demo-ro-2` | Yazuv ve Rumın tili: tüzetüv, hulâsa, e-poçta, mısra, tarcime, ton, grammatika, atalar sözü, serlevalar, sıñırlav |
| `demo-ro-3` | Kod, malümat ve talimatlar: Python, SQL, regex, qatı JSON, nomeralı adımlar, aritmetika, ihtimal, hata ayıqlav, emniyet |

**Bular demonstratsiya toplamlarıdır**: qısqa, qol ile yazılğan, statistikaen tasdıqlanğan benchmark degil. Olar nusıalana, onıñ içün olarnı tüzetip yaki silip olasıñız; Qıymetlendirüv sekmesiniñ «Raporını eksport et (JSON)» tüymesi toplamnı ve neticelerni yazdıra. Tekrarlanuvçanlıq içün aynı model versiyalarını, aynı toplamlarnı ve temin etici ruhsat berse aynı temperaturanı saqlañız: ilova modellerniñ tesadüfiyligini idare etmey.

## Yañı imkânlar (v1.1.0)

- **Cevaplarnı yuqarı ses ile oqumaq** (düel ve deñeştirüv altında «A'nı diñle» / «B'ni diñle» / «Toqtat» tüymeleri; FFF.tts): sistema sesini qullana ve metin brauzerden çıqmay. Brauzerde sintezator olmasa, hata degil, bir haber peyda ola.
- **Düelni / deñeştirüvni Markdown olaraq eksport etmek** («Eksport et (.md)»): suval ve eki cevap. Ses bergenge qadar düel kör qala: dosyada model adları yoq ve bunı aytqan; ses bergennen soñ adlar qoşula.
- **Şeffaflıq etiketi ve `.fff.json` nusıası** (umumiy kit: core, label, bundle, tts): `v 1.1.0 · 2026-10-14` üzerine basıñız. **Not:** nusıada `localStorage`te saqlanğan API açqıçları da bar; «Parol ile şifrele» yaki mevcut «API açqıçlarını yalıñız seansta saqla» parametrini qullanıñız.
- Tüzetildi: panel başlıqlarında menfiy balnıñ qırmızı rengi qarşılığı (axe-core color-contrast).
- Yañı metinler ro, en, fr, it, es, pt, hu, de tillerindedir; fr/it/es/pt/hu/de tarcimeleri avtomatiktir ve ana tilli olğanlar tarafından tekşerilmegen (mevcut interfeys ro/en/fr qala).
- Tekşerüvler: `tests/fff-r8.test.mjs` (tor baqlanğan, 1280 ve 360 px, axe 0 bozuv, demo modeller ile düel).

## Tarih / Deñişiklikler jurnalı

### 1.3.9 — 2026-10-23

- Irişilebilirlik: temas ekranlarında (`pointer:coarse`) til, sekme, tavsiye, mini ve chip tüymeleri, saylayıcılar ve qıdırıv yerleri eñ az 44 px; model çevirgiçleri 44 px temas saasını ala. Masaüstünde deñişiklik yoq.

### 1.3.6 — 2026-10-22
- Brauzer içindeki motorlar endi CDN-ge bağlı degil: WebLLM 0.2.84 ve Transformers.js 4.2.0 (ONNX Runtime yükleyicileri ile) `vendor/` içinde. WebLLM model kitaphaneleri (`.wasm`) sabitlengen `binary-mlc-llm-libs` commitinden kele ve SHA-256 SRI ile tekşerile; ONNX Runtime `.wasm` qullanılmazdan evel SHA-256 ile tekşerile (uyğunsızlıqta red etile). CSP `script-src`ten `esm.run` ve `cdn.jsdelivr.net`ni çıqara.
- Bu motorlarnı qullanğanıñızda saife endi bir dosya degil (motorlar `vendor/` içinde, +6,4 MB). Yañı `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: temas maqsatları ve eñ kiçik metin ölçüsi

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ke qarşı qorçalav

### 1.3.2 — 2026-10-22
- Bulut modelleriniñ mahremiylik notı (Sazlamalar ve Düel) endi romanca · inglizce eki tilli metin yerine yalıñız cari interfeys tilinde kösterile, fr, it, es, pt, de ve hu tillerine tarcime etilgen.

### 1.3.1 — 2026-10-22
- Sazlamalardaki temin etici katalogı (toparlar adları, temin etici başına notlar, model etiketleri, temin etici parametrleri ve hata kodları) endi romanca qalmaq yerine sekiz tilniñ episine tarcime etildi.

### 1.2.0 — 2026-10-18
- Emniyet: Sazlamalardan eksport «API açqıçlarını qoş…» işaretlep tasdıqlamasañız endi API açqıçlarını QOŞMAY; kitten şifrelenmegen zapas nusıa (1.1.0) açqıçlarnı boşata (parol ile şifrelengeni olarnı saqlay). Şifrelenmegen nusıanı tiklemek endi açqıçlarnı qaytarmay: olar qol ile yañıdan kirsetile.

### 1.1.0 — 2026-10-14
- Yañı: cevaplarnı yuqarı ses ile oqumaq, düel/deñeştirüvni Markdown'ğa eksport etmek, şeffaflıq etiketi ve `.fff.json` nusıası (umumiy kit); qarşılıq tüzetildi.

### 2026 senesi 12 oktyabr (v1.0.0)
- 1.3.3 — 2026-10-22: Altı window.confirm sorağı (sıfırlav, modelni silüv, bulut razılığı, açqıç eksportı, malümatnı silüv, toplu tekşerüv) saife içindeki dialoglar ile almaştırıldı; yaramaz JSON import haberi tarcime etildi; eñ kiçik metin ölçüsi 12 px.

- 1.0.0 — 2026-10-12: versiya ve soñki yañartuv tarihi ilovada kösterile

### 2026 senesi 11 oktyabr (üçünci yazı)
- Romanca ve inglizceniñ yanında fransuzca interfeys (demo çarpışıcılar ve katalog notı dail ≈110 metin).
- Tüzetildi: evelki bildirim (toast) metni kaybolğanından soñra `aria-live` bölgesinde qala edi; adsız modelni saqlamaq endi haber kösterir ve yerni `aria-invalid` olaraq işaretley (evelki körünir bir şey olmay edi).

### 2026 senesi 11 oktyabr (ekinci yazı)
- Emniyet: heshke köre `script-src` ile CSP (`'unsafe-inline'` yoq); «API açqıçları yalıñız seansta» parametri.
- Ses bermek ve başlatmaq içün klaviatura qısqa yolları, sıralamanıñ CSV eksportı; romanca ve inglizce yañı metinler.

### 2026 senesi 11 oktyabr
- Irişilebilirlik: `h1` serlevası qoşuldı, til saylayıcısı etiketli <nav> olaraq yapıldı (axe: 0 bozuv).
- Demo cevaplar endi olarnıñ aqiqiy model tarafından degil, üslüp şablonından yaratılğanı aqqında körünir bir not taşıy.
- Suni zeka katalogı: ilovadaki not (RO/EN) soñki tekşerüvniñ 2026 senesi 29 iyulde olğanını ve 2026 senesi 11 oktyabrde yañıdan tekşerilmegenini ayta.
- CSP qoşuldı (skriptler yalıñız satır içi + esm.run/cdn.jsdelivr.net; obyektler yoq).

## Litsenziya

İlovanıñ kodu ve strukturası içün MIT — `LICENSE` dosyasına baqıñız. Dosyağa qoşulğan üçünci taraf kitaphaneleri öz litsenziyalarını saqlay.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf.

## Hulâsa

ARENA — suni zeka modelleri arasında yerli Elo sıralaması ile kör bire-bir düeller içün bir dosyalı HTML ilovadır. Modeller bulut API'leri (öz açqıçıñız), yerli serverler (meselâ Ollama) yaki brauzer içindeki motorlar ola bilir; demo modeller offlayn çalışa. Malümat localStorage'de (`arena-ff-v1`) qala; soravlar brauzerden doğrudan siz sazlağan temin eticiğe bara. 8 tilde interfeys. Litsenziya: MIT (LICENSE'ke baqıñız).

Denetleme: 2026-10-10 (2-nci devir: 2026-10-11, bulut modelleri kendiliginden sönük, açqıçlı/açqıçsız eksport) — kod (tor soravları, import etilgen alnıñ temizlengeni, cevaplarnıñ textContent ile kösterilüvi), irişilebilirlik (axe: qarşılıq tüzetildi) ve çalışuv (demo modeller ile düel, sekmeler) tekşerildi. Brauzer içindeki motorlar (WebLLM/Transformers.js) ihtiyariydir ve yalıñız talap boyunca `vendor/`ten yüklene.
