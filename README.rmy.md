# Arena bi sinorenqo

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevipe:** 2026-11-22

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Statusi:** stabilo (2.2.0). O opcionalo šifrimos e API-čavengo e parolasa thaj e demo seturi e kerdipenqe si neve; o šifrimos **na avilo auditimo katar trito rig**.

**Offline:** ando disi. O interface paruvel offline palo anglune dikhipen, thaj e demo modelja thaj e motora ando browseri kamen bi rrjeta; e cloud modelja thaj e lokalone serverura trubun zuralipen.

Orbe duelurja maškar AI modelja, e lokalo Elo lista e anglunengi — ando jekh HTML file.

**Aplikacia live:** https://chiuta.github.io/ARENA/

![Fotografia e ekranosqi](screenshot.en.png)

## So si

ARENA si jekh aplikacia ando jekh file (`index.html`, vanilla JavaScript) kaj tu keres paluni duj čhibaqe modelja bi te džanes savo si savo: bičhaves e iste kerdipen kadua duje anonime „maršitorenge", dines glaso e feder jevapesqe, thaj pale i aplikacia sikavel kon sas thaj nevikerel e Elo lista e anglunengi. E modelja šaj aven cloud servisi (e tire API-čavesa), lokalone serverura vaj motora ando browseri; si thaj demo modelja save kamen bi nisavo čavo.

## Funkcie

- **Evaluacia (2.0):** setura e kerdipenqe (jekh rig = jekh kerdipen, opcional `kategoria | kerdipen`), duelurja orbe jekh palal aver, Elo lista e anglunengi pe kategorii (palal kalkulime andar i istoria) thaj jekh JSON raporto so šaj te exportines (bi API-čavenge, bi tekstura e kerdipenqe). Sa lokalo.
- Shtar tabi: **Duelo**, **Paruvdipen**, **Lista e anglunengi**, **Setingurja**.
- Orbo duelo: butonurja „A si feder", „B si feder", „Egal", „Duj nasul"; palo glaso e modelja pe sikaven.
- Paruvdipen: tu korkoro alosares e duje maršitoren, bi glaso thaj bi Elo.
- Lokalo Elo lista e anglunengi (modol katar 1000, K=32; egal thaj „duj nasul" ginon sar remis), e butonea „Vazdel pale i lista e anglunengi".
- Setingurja: te thos/te paruves/te hramos modelja (anav, provajderi, ID e modeloskero, Base URL, API-čavo), buton „Test", „Test sa e aktive modelja".
- Tipurja provajderengere: OpenAI-kompatibilo, Anthropic, Ollama (lokalo), Pollinations (opcionalo čavo), WebLLM (WebGPU), AI ando browseri (Gemini Nano), Transformers.js, thaj demo modelja.
- Katalogo e AI-qo save šaj te integrines (andar o 29 julio 2026, 176 ingrishi, 65 provajderi, ginde andar o katalogo ando kodo o 2 noemvri 2026; o data e katalogoskere andar o 29 julio 2026), e filtrurenca, „+ Thov sa" thaj „⟳" te sinkronizines i lista e modelenqi katar o provajderi.
- „Exporto sa (JSON)", „Importo", „Mekh sa".
- Shortcut-urja e klaviaturaqe: `1` / `2` / `3` / `4` glaso (A, B, egal, duj nasul) kana na san ando tekstualo than; `Ctrl`/`Cmd`+`Enter` ando tekstualo than starturil o duelo vaj o paruvdipen.
- „Exporto e listaqo e anglunengo (CSV)" (ando tab Lista e anglunengi): jekh file kerdo lokalo; e anava save kezdin e `=`, `+`, `-`, `@` si neutralizime.
- Jekh opcia ando Setingurja: „Rakh e API-čaven numai ando sesia" — e čavea na pisinen pes majinkolo ando `localStorage` (ačhon ando `sessionStorage` thaj našen kana phandel pes o tab).
- Interface pe 8 čhiba (selektori RO / EN / FR / IT / ES / PT / DE / HU ando header; e demo maršitora jevapin ando alosardi čhib; e notes pe grupe ando AI katalogo ačhon ando romana).

## Ghid e xasnaritorneske

1. Putar o tab **Setingurja** thaj thov pecaske duj aktive maršitorea: dab „+ Thov model", pherav o provajderi, o ID e modeloskero, o Base URL thaj o API-čavo, pale „Zachuv". Šaj xasnares thaj e demo modelja, bi čavo.
2. Dab „Test" te dikhes jekh model vaj „⚡ Test sa e aktive modelja" (dikh: sako test xasnavel jekh vakeripen andar i kvota e provajderiskiri; i aplikacia puchel kinaj konfirmacia).
3. Dža ando tab **Duelo**, hram o puchipen vaj i buti thaj dab „Starto duelo". „Stop" ačhavel o kerdipen.
4. Genes e duj jevapa (A thaj B) thaj de glaso. Pale dikhes ko si e modelenqo thaj o rezultato; „Neva duelo" starturil aver.
5. O tab **Paruvdipen**: alos e duje maršitoren korkoro thaj dab „Paruv" vash jekh direkto paruvdipen bi punkturja.
6. O tab **Lista e anglunengi**: dikh o Elo skoro, o numero e duelurengo thaj e fetipen/egal/chinipen; „Vazdel pale i lista e anglunengi" xalavel la.
7. Backup: ando **Setingurja → Tire datura**, „Exporto sa (JSON)" zachuvel e modelen, e čaven thaj i lista e anglunengi; „Importo" len pale. O exportuime file si ande lende e API-čaven, rakh les surakhimasa.
8. Paruv i čhib e selektoresa ando header.

## Privatnost thaj rrjeta

- **Lokalo thaipen:** sa e datura (modelja, API-čava, lista e anglunengi, istoria) si zachuime ando `localStorage` tel o čavo `arena-ff-v1`. E API-čava šaj te ractes dojekhe, numai ando `sessionStorage`, andar Setingurja. Te `localStorage` na si, e datura našen kana phandel pes i pagina.
- **Rrjeta:** i aplikacia na si les peskoro server thaj na bičhavel telemetria. E kerdipena e chatosqe džan direkto andar o browseri ka o provajderi so ti konfigurines (sar `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, jekh lokalo `localhost` server, etc.), e tire čavesa.
- **CDN:** numai te alosares e motora ando browseri, e moduli si lime andar `vendor/` e jekhe origine (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, bi CDN); pale si skidime i biblioteka e WebLLM modelenqi (`.wasm`, pinuime `binary-mlc-llm-libs` commit, verifikuime pe SHA-256 SRI) vaj o ONNX Runtime `.wasm` (pinuime jsDelivr URL, verifikuime SHA-256, na primil pes te na si jekhe) thaj e kilaja e modelenqe (sar andar Hugging Face, bi pinuime hash).
- **Cloud modelja phandle sar default:** e modelja andar o katalogo save na trubun čavo (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) si thode ando lista ali **phandle**; te putares len (jekh switch ando **Setingurja**) trubul eksplicita konfirmacia, thaj numai atunči o duelo šaj te bičhavel lenge o kerdipen. Ando anglunes startuipen palo kado versia, e modelja kadale tiposke save ačhile aktive andar purani versia si phandle jekhvar. Bi lafi, numai e demo (offline) modelja si aktive.
- **API-čava:** sar default si rakhle ando čhindo tekst ando `localStorage` (`arena-ff-v1`); e opciasa „numai sesia" (Setingurja → Tire datura) si rakhle numai ando `sessionStorage` (`arena-ff-v1-keys`) thaj na pisinen pes pe diski, thaj kana kerel „Exporto sa" i aplikacia puchel te kames te thos e čaven (Anulo = exporto bi čavenge). Sako kas si les access ko browseri profili vaj skripti so xasnavel ko kado origine šaj te genel len.
- E linkurja ando katalogo (dokumentacia, konsole e čavenqe) putren pes numai pe klik.
- E demo modelja na keren nisavo rrjetako vakeripen.

- **CSP:** i pagina si la jekh CSP politika: skriptura numai inline, pe SHA-256 hash (bi `'unsafe-inline'`), pluso `'self'` (e motora ando browseri aven andar `vendor/`), `https:`/`http:`/`ws:` konekcie (e baze adresi e provajderenge konfigurinel o xasnaritori, te na šaj te ginon), bi objektura, `base`/`form` phandle.

## Te xasnares lokalo / offline

Skid o `index.html` thaj putar les ando browseri. E demo modelja kamen pherdes offline. E cloud provajderi, o importo e motorengo WebLLM/Transformers.js thaj i sinkronizacia e katalogoskiri trubun internet; Ollama vaj aver lokalo server kamel pe lokalo rrjeta, te o server primil vakeripena andar o browseri (CORS).

## Šifrimos e API-čavengo e parolasa (katar 2.1.0, opcionalo)

Ando **Setingurja → Tire datura** si jekh karta „Surakhimos e parolasa". **Phandlo sar default**: e čava kamen sar anglal (sade `localStorage`, vaj `sessionStorage` e opciasa „numai sesia").

- Kana la putares, e čava e savore modelenge si šifrime e **AES-256-GCM**, e čavesa anlo andar i tiri parola prekal **PBKDF2-SHA256, 600.000 iteracie thaj jekh ramasuno 16-bajtoskiro salt**, thaj si rakhle sar jekh zarf ando `arena-ff-v1-vault`. Atunči `arena-ff-v1` na si les čava thaj i kopia andar `sessionStorage` si xalavdi. E purane kopie si paruvde numai palo so o zarf sas genome pale thaj šifrimo kamlipasa (migracia bi xasaripen). „Phand o surakhimos" pale thovel e čaven palo so konfirmines i parola.
- I aplikacia puchel i parola kana putrel pes (šaj phandes o dialogo thaj te putres po palal andar Setingurja). E putarde čava bešen numai ando memoria; „Phand akana" lel len. „Xal sa e datura" xalavel thaj o vault. O bi šifrimosko backup e kitoskoro nikana na si les o vault.
- **Čače limiturja:** o komponento si cino thaj **na avilo auditimo katar trito rig**; i parola na šaj te pale lel pes (te bistres la, thov pale e čaven); na surakhol katar jekh nasul skripti vaj extensia so xasnavel ande pagina sar e čava si putarde; jekh cini parola šaj te dikhel pes offline. Te markines „Thov e API-čaven" ando exporto, e čava ikljon andar o vault ando phanglo tekst ando kodo file: si tiro alosaripen thaj tiri zumavimos. O tekst e kartaqo si ando romana thaj ando anglicko (aver čhiba džan ando anglicko).
- Testurja: `node tests/keyvault-core.test.mjs` thaj `node tests/keyvault-ui.test.mjs`.
- Čhiba: i karta thaj e dialogurja si ande sa e 8 čhiba e interfaceske (RO thaj EN kerde vas; FR/IT/ES/PT/DE/HU si **mašinake paruvdimata, na verifikuime katar nativ vakeritorja**). Test: `node tests/keyvault-i18n.test.mjs`.

## Demo setura e kerdipenqe ando romana (katar 2.1.0)

Ando tab **Evaluacia**, „Thov e demo seturen (RO)" kopiil trin setura e fiksuime ID-enca (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) ande tiri lista, so te šaj aver manusa (vaj tu, pe aver data) te paruven modelen pe **e isto kerdipena**:

| ID | Ande (10 kerdipena sako, sakones e kategoriasa) |
|---|---|
| `demo-ro-1` | Džanipen thaj gândipen: geografia, istoria, nauka, logika, matematika, kultura, sastipen, bi-sigurimos (jekh puchipen-kamlipen), etika, paruvdipen e unitatenge |
| `demo-ro-2` | Hramosardipen thaj i romani čhib: ladipen, rezumo, e-mail, stixo, paruvdipen, tono, gramatika, paramisi, titlurja, limito |
| `demo-ro-3` | Kodo, datura thaj instrukcie: Python, SQL, regex, strikto JSON, numerisime pasa, aritmetika, probabilitata, debugging, surakhimos |

**Kadala si demo setura**: cine, hramome vas, na statistika validime benchmark. Si kopime, ta šaj te paruves vaj te xalaves len; o buton „Exporto raporto (JSON)" e tabosqo Evaluacia hramosarel o set thaj e rezultatura. Vash repetibilitata rakh e isto versie e modelenqe, e isto setura thaj, kaj o provajderi mekhel, i isti temperatura: i aplikacia na kontrolinel i ramasunipen e modelenqi.

## Neve funkcie (v1.1.0)

- **Genipen e jevapenqo hohavipasa** (e butonea „Šun A" / „Šun B" / „Stop", tel o duelo thaj tel o paruvdipen; FFF.tts): xasnavel i sistemaki alav, thaj o tekst na džal andar o browseri. Te o browseri na si les sintetizatori, ikljol jekh vakeripen, na jekh dosh.
- **Export e duelosko / paruvdipnasko ando Markdown** („Exporto (.md)"): o puchipen thaj e duj jevapa. Angla o glaso o duelo ačhol orbo: o file na si les e anava e modelenge thaj phenel kado; palo glaso e anava si ande.
- **Etiketa e transparencasqi thaj kopia `.fff.json`** (kito generalo: core, label, bundle, tts): dab pe `v 1.1.0 · 2026-10-14`. **Dikh:** i kopia si la thaj e API-čaven zachuime ando `localStorage`; xasnar „Šifrimos e parolasa" vaj i opcia so si „Rakh e API-čaven numai ando sesia".
- Thodo ando laćho: o kontrasto e lolo kolorosko e negativo skoroskoro ando headerurja e panelenqe (axe-core color-contrast).
- E neve tekstura si ando ro, en, fr, it, es, pt, hu, de; e paruvdimata fr/it/es/pt/hu/de si automatike thaj na verifikuime katar nativ vakeritorja (o interface so ele ačhol ro/en/fr).
- Testurja: `tests/fff-r8.test.mjs` (rrjeta phandli, 1280 thaj 360 px, axe 0 violacie, duelo e demo modelenca).

## Istoria / Changelog

### 1.3.9 — 2026-10-23

- Accessibilitate: pe touch ekrane (`pointer:coarse`) e butonurja e čhibaqe, e tabenqe, e sugestienqe, mini thaj chip, e selektura thaj e than e rodipnasqe si pecaske 44 px; e switchurja e modelenqe lel 44 px than e atingeripnasqo. Pe desktop bi paruvdipen.

### 1.3.6 — 2026-10-22
- E motora ando browseri na pendin majinkolo katar CDN: WebLLM 0.2.84 thaj Transformers.js 4.2.0 (e loaderurenca e ONNX Runtime) si ando `vendor/`. E bibliotekurja e WebLLM modelenqe (`.wasm`) aven andar jekh pinuimo `binary-mlc-llm-libs` commit thaj si verifikuime pe SHA-256 SRI; o ONNX Runtime `.wasm` si verifikuimo pe SHA-256 angla te xasnarel pes (na primil pes te na si jekhe). O CSP xalavel `esm.run` thaj `cdn.jsdelivr.net` andar `script-src`.
- I pagina na si majinkolo jekh file kana xasnares kadala motora (e motora si ando `vendor/`, +6,4 MB). Neva `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: than e atingeripnasqe thaj minimalo uli e tekstosqi

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, surakhimos katar clickjacking

### 1.3.2 — 2026-10-22
- I nota vash privatnost e cloud modelenqi (Setingurja thaj Duelo) dikhel pes akana numai ando čhib e interfaceske kozom ando duj čhiba tekst romana · anglicko, paruvdi ando fr, it, es, pt, de thaj hu.

### 1.3.1 — 2026-10-22
- O katalogo e provajderenqo ando Setingurja (anava e grupenqe, notes pe provajderi, etiketurja e modelenqe, opcie e provajderenqe thaj kodurja e dosenqe) si akana paruvdo ande sa e oxto čhiba kozom te ačhol romano.

### 1.2.0 — 2026-10-18
- Surakhimos: o export andar Setingurja AKANA NA THOVEL e API-čaven te na markines „Thov e API-čaven…" thaj te na konfirmines; i bi šifrimosko backup kopia andar o kit (1.1.0) čhorel e čaven (i šifrimo e parolasa rakhel len). I pale thoviba e bi šifrimosko kopia na anel pale e čaven: si thode vas pale.

### 1.1.0 — 2026-10-14
- Neve: genipen e jevapenqo hohavipasa, export e duelosko/paruvdipnasko ando Markdown, etiketa e transparencasqi thaj kopia `.fff.json` (kito generalo); thodo ando laćho o kontrasto.

### 12 oktombri 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: E šov window.confirm kerdipena (reset, xalavipen e modeloskero, miripen vash cloud, export e čavenqo, xalavipen e daturenqo, bulk test) si paruvde e dialogurenca ande pagina; i vakeripen vash o invalido JSON import si paruvdi; minimalo uli e tekstosqi 12 px.

- 1.0.0 — 2026-10-12: i versia thaj o data e palutne nevipnasko dikhen pes ando aplikacia

### 11 oktombri 2026 (trito ingrishi)
- Interface ando francuziko (≈110 tekstura, thaj e demo maršitora thaj i nota e katalogoskiri), pasa o romano thaj o anglicko.
- Thodo ando laćho: o tekst e anglune notifikaciaqo (toast) ačhilo ando regiuno `aria-live` palo so našlo; te zachuvines jekh model bi anav, akana ikljol jekh vakeripen thaj markinel o than `aria-invalid` (angla ništo dikhimasko na kerelas pes).

### 11 oktombri 2026 (dujto ingrishi)
- Surakhimos: CSP e `script-src` pe hash (bi `'unsafe-inline'`); i opcia „API-čava numai ando sesia".
- Shortcut-urja e klaviaturaqe vash glaso thaj startuipen, export e listaqo e anglunengo ando CSV; neve tekstura ando romano thaj anglicko.

### 11 oktombri 2026
- Accessibilitate: `h1` heading thodo, o selektori e čhibaqo sar <nav> e etiketasa (axe: 0 violacie).
- E demo jevapa si akana jekh dikhimasko nota kaj si kerde andar jekh stilo šablono, na katar jekh čačuno model.
- O katalogo e AI-qo: i nota ando aplikacia (RO/EN) phenel kaj i palutni verifikacia sas o 29 julio 2026 thaj kaj na sas pale verifikuime o 11 oktombri 2026.
- Thodo CSP (skriptura numai inline + esm.run/cdn.jsdelivr.net; bi objektura).

## Licenca

MIT vash o kodo thaj i struktura e aplikaciaqi — dikh o file `LICENSE`. Sa e trite rigake bibliotekurja thode ando file rakhen pengere licence.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.

## Rezumo

ARENA si jekh aplikacia HTML ando jekh file vash orbe direkto duelurja maškar AI modelja e lokalo Elo lista e anglunengi. E modelja šaj aven cloud API (tiro korkoro čavo), lokalone serverura (sar Ollama) vaj motora ando browseri; e demo modelja kamen offline. E datura ačhon ando localStorage (`arena-ff-v1`); e kerdipena džan direkto andar o browseri ka o provajderi so ti konfigurines. UI pe 8 čhiba. Licenca: MIT (dikh LICENSE).

Audit: 2026-10-10 (raundo 2: 2026-10-11, cloud modelja phandle sar default, export e čavenca/bi čavenge) — verifikuime o kodo (rrjetaqe kerdipena, sanitizacia e importuime stare, dikhipen e jevapenqo prekal textContent), accessibilitate (axe: kontrasto thodo ando laćho) thaj o kamipen (duelo e demo modelenca, tabi). E motora ando browseri (WebLLM/Transformers.js) si opcionale thaj si skidime andar `vendor/` numai pe rodipen.
