# Arena pa kufij

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 2026-11-22

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Statusi:** i qëndrueshëm (2.2.0). Enkriptimi opsional me fjalëkalim i çelësave API dhe grupet demo të prompteve janë të reja; enkriptimi **nuk është audituar nga një palë e tretë**.

**Offline:** pjesërisht. Ndërfaqja ngarkohet offline pas vizitës së parë, dhe modelet demo e motorët brenda shfletuesit funksionojnë pa rrjet; modelet cloud dhe serverët lokalë kërkojnë lidhje.

Duele të verbra mes modeleve të IA-së, me një klasifikim lokal Elo — në një skedar të vetëm HTML.

**Aplikacioni live:** https://chiuta.github.io/ARENA/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

ARENA është një aplikacion me një skedar të vetëm (`index.html`, JavaScript vanilje) në të cilin krahason dy modele gjuhësore pa ditur cili është cili: u dërgon të njëjtin prompt dy "luftëtarëve" anonimë, voton përgjigjen më të mirë, dhe pastaj aplikacioni të tregon kush ishin dhe përditëson një klasifikim Elo. Modelet mund të jenë shërbime cloud (me çelësin tënd API), serverë lokalë ose motorë brenda shfletuesit; ka edhe modele demo që funksionojnë pa asnjë çelës.

## Veçoritë

- **Vlerësimi (2.0):** grupe prompte (një rresht = një prompt, opsionalisht `kategori | prompt`), seanca të njëpasnjëshme duelesh të verbra, klasifikim Elo sipas kategorisë (rillogaritet nga historiku) dhe një raport JSON i eksportueshëm (pa çelësa API, pa tekstet e prompteve). Krejt lokale.
- Katër skeda: **Duel**, **Krahasim**, **Klasifikim**, **Cilësime**.
- Duel i verbër: butonat "A është më i mirë", "B është më i mirë", "Baraspeshë", "Të dy të këqij"; pas votës modelet zbulohen.
- Krahasim: i zgjedh vetë dy luftëtarët, pa votë dhe pa Elo.
- Klasifikim lokal Elo (fillon në 1000, K=32; baraspesha dhe "të dy të këqij" llogariten si barazim), me butonin "Rivendos klasifikimin".
- Cilësime: shto/ndrysho/fshi modele (emër, ofrues, ID e modelit, Base URL, çelës API), butoni "Testo", "Testo të gjitha modelet aktive".
- Llojet e ofruesve: të përputhshëm me OpenAI, Anthropic, Ollama (lokal), Pollinations (çelës opsional), WebLLM (WebGPU), IA e integruar në shfletues (Gemini Nano), Transformers.js, plus modele demo.
- Një katalog IA-sh të integrueshme (me datë 29 korrik 2026, 176 zëra, 65 ofrues, të numëruar nga katalogu në kod më 2 nëntor 2026; të dhënat e katalogut me datë 29 korrik 2026), me filtra, "+ Shto të gjitha" dhe "⟳" për të sinkronizuar listën e modeleve nga ofruesi.
- "Eksporto gjithçka (JSON)", "Importo", "Fshi gjithçka".
- Shkurtore tastiere: `1` / `2` / `3` / `4` votojnë (A, B, baraspeshë, të dy të këqij) kur nuk je në një fushë teksti; `Ctrl`/`Cmd`+`Enter` në fushën e tekstit nis duelin ose krahasimin.
- "Eksporto klasifikimin (CSV)" (në skedën Klasifikim): një skedar i gjeneruar lokalisht; emrat që fillojnë me `=`, `+`, `-`, `@` neutralizohen.
- Një opsion te Cilësimet: "Çelësat API ruaji vetëm në sesion" — çelësat nuk shkruhen më në `localStorage` (mbeten në `sessionStorage` dhe zhduken kur mbyllet skeda).
- Ndërfaqe në 8 gjuhë (përzgjedhës RO / EN / FR / IT / ES / PT / DE / HU në krye; luftëtarët demo përgjigjen në gjuhën e zgjedhur; shënimet sipas grupeve në katalogun e IA-ve mbeten në rumanisht).

## Udhëzues përdorimi

1. Hap skedën **Cilësime** dhe shto të paktën dy luftëtarë aktivë: shtyp "+ Shto model", plotëso ofruesin, ID-në e modelit, Base URL dhe çelësin API, pastaj "Ruaj". Mund të përdorësh edhe modelet demo, pa çelës.
2. Shtyp "Testo" për të kontrolluar një model ose "⚡ Testo të gjitha modelet aktive" (kujdes: çdo test harxhon një thirrje nga kuota e ofruesit; aplikacioni kërkon konfirmim).
3. Shko te skeda **Duel**, shkruaj pyetjen ose detyrën dhe shtyp "Nis duelin". "Ndalo" ndërpret gjenerimin.
4. Lexo të dy përgjigjet (A dhe B) dhe voto. Pastaj shikon identitetin e modeleve dhe rezultatin; "Duel i ri" nis një tjetër.
5. Skeda **Krahasim**: zgjidh dy luftëtarë manualisht dhe shtyp "Krahaso" për një krahasim të drejtpërdrejtë pa pikëzim.
6. Skeda **Klasifikim**: shiko pikët Elo, numrin e dueleve dhe fitoret/barazimet/humbjet; "Rivendos klasifikimin" e boshatis.
7. Kopje rezervë: te **Cilësime → Të dhënat e tua**, "Eksporto gjithçka (JSON)" ruan modelet, çelësat dhe klasifikimin; "Importo" i rikthen. Skedari i eksportuar përmban çelësat API, ruaje të sigurt.
8. Ndrysho gjuhën nga përzgjedhësi në krye.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** të gjitha të dhënat (modelet, çelësat API, klasifikimi, historiku) ruhen në `localStorage` nën çelësin `arena-ff-v1`. Çelësat API mund të mbahen veçmas, vetëm në `sessionStorage`, nga Cilësimet. Nëse `localStorage` nuk është i disponueshëm, të dhënat humbasin kur mbyllet faqja.
- **Rrjeti:** aplikacioni nuk ka server të vetin dhe nuk dërgon telemetri. Kërkesat e bisedës shkojnë drejtpërdrejt nga shfletuesi te ofruesi që konfiguron (për shembull `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, një server lokal `localhost`, etj.), me çelësin tënd.
- **CDN:** vetëm nëse zgjedh motorët brenda shfletuesit, modulet ngarkohen nga `vendor/` i së njëjtës origjinë (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, pa CDN); pastaj shkarkohen biblioteka e modeleve WebLLM (`.wasm`, commit i fiksuar `binary-mlc-llm-libs`, verifikuar me SHA-256 SRI) ose `.wasm` i ONNX Runtime (URL e fiksuar jsDelivr, e verifikuar me SHA-256, e refuzuar në rast mospërputhjeje) dhe peshat e modelit (p.sh. nga Hugging Face, pa hash të fiksuar).
- **Modelet cloud të çaktivizuara si parazgjedhje:** modelet e katalogut që nuk kërkojnë çelës (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) shtohen në listë por **të çaktivizuara**; aktivizimi i tyre (një çelës te **Cilësimet**) kërkon konfirmim të shprehur, dhe vetëm atëherë një duel mund t'u dërgojë promptin. Në nisjen e parë pas kësaj versioni, modelet e këtij lloji të lëna aktive nga një version i mëparshëm çaktivizohen një herë. Pa pëlqim, aktive janë vetëm modelet demo (offline).
- **Çelësat API:** si parazgjedhje ruhen në tekst të thjeshtë në `localStorage` (`arena-ff-v1`); me opsionin "vetëm sesion" (Cilësime → Të dhënat e tua) ruhen vetëm në `sessionStorage` (`arena-ff-v1-keys`) dhe nuk shkruhen në disk, dhe te "Eksporto gjithçka" aplikacioni pyet nëse dëshiron të përfshish çelësat (Anulo = eksport pa çelësa). Kushdo me qasje në profilin e shfletuesit ose me një skript që ekzekutohet në këtë origjinë mund t'i lexojë.
- Lidhjet në katalog (dokumentacioni, konsolat e çelësave) hapen vetëm me klikim.
- Modelet demo nuk bëjnë asnjë thirrje rrjeti.

- **CSP:** faqja ka një politikë CSP: skriptet vetëm inline, me hash SHA-256 (pa `'unsafe-inline'`), plus `'self'` (motorët brenda shfletuesit vijnë nga `vendor/`), lidhje `https:`/`http:`/`ws:` (adresat bazë të ofruesve konfigurohen nga përdoruesi, prandaj nuk mund të numërohen), pa objekte, `base`/`form` të bllokuara.

## Ekzekutimi lokal / offline

Shkarko `index.html` dhe hape në një shfletues. Modelet demo funksionojnë plotësisht offline. Ofruesit cloud, importimi i motorëve WebLLM/Transformers.js dhe sinkronizimi i katalogut kërkojnë internet; Ollama ose një server tjetër lokal funksionon përmes rrjetit lokal, nëse serveri pranon thirrje nga shfletuesi (CORS).

## Enkriptimi me fjalëkalim i çelësave API (nga 2.1.0, opsional)

Te **Cilësime → Të dhënat e tua** ka një kartë "Mbrojtje me fjalëkalim". **E çaktivizuar si parazgjedhje**: çelësat vazhdojnë të funksionojnë si më parë (`localStorage` i thjeshtë, ose `sessionStorage` me opsionin "vetëm sesion").

- Kur e aktivizon, çelësat e të gjitha modeleve enkriptohen me **AES-256-GCM**, me një çelës të derivuar nga fjalëkalimi yt përmes **PBKDF2-SHA256, 600 000 iteracione dhe një kripë të rastësishme 16-bajtëshe**, dhe ruhen si një zarf i vetëm te `arena-ff-v1-vault`. Atëherë `arena-ff-v1` nuk përmban çelësa dhe kopja në `sessionStorage` hiqet. Kopjet e vjetra zëvendësohen vetëm pasi zarfi është lexuar përsëri dhe dekriptuar me sukses (migrim pa humbje). "Çaktivizo mbrojtjen" i kthen çelësat pasi konfirmon fjalëkalimin.
- Aplikacioni kërkon fjalëkalimin kur hapet (mund ta mbyllësh dialogun dhe ta zhbllokosh më vonë nga Cilësimet). Çelësat e zhbllokuar jetojnë vetëm në memorie; "Blloko tani" i heq. "Fshi të gjitha të dhënat" fshin edhe kasafortën. Kopja rezervë e pa-enkriptuar e kit-it nuk e përmban kurrë kasafortën.
- **Kufizime të ndershme:** komponenti është i vogël dhe **nuk është audituar nga një palë e tretë**; fjalëkalimi nuk mund të rikuperohet (nëse e harron, fut çelësat përsëri); nuk mbron nga një skript ose shtesë keqdashëse që ekzekutohet në faqe ndërsa çelësat janë të zhbllokuar; një fjalëkalim i shkurtër mund të gjendet me hamendje offline. Nëse shënon "Përfshi çelësat API" në eksport, çelësat dalin nga kasaforta në tekst të hapur në atë skedar: zgjedhja jote dhe përgjegjësia jote. Teksti i kartës ekziston në rumanisht dhe anglisht (gjuhët e tjera kalojnë në anglisht).
- Teste: `node tests/keyvault-core.test.mjs` dhe `node tests/keyvault-ui.test.mjs`.
- Gjuhët: karta dhe dialogët janë të disponueshme në të 8 gjuhët e ndërfaqes (RO dhe EN të shkruara dorazi; FR/IT/ES/PT/DE/HU janë **përkthime makinerike, të paverifikuara nga folës amtarë**). Test: `node tests/keyvault-i18n.test.mjs`.

## Grupe demo prompte në rumanisht (nga 2.1.0)

Në skedën **Vlerësim**, "Shto grupet demo (RO)" kopjon tri grupe me ID fikse (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) në listën tënde, që persona të ndryshëm (ose ti, në data të ndryshme) të krahasojnë modele me **të njëjtat prompte**:

| ID | Përmbajtja (nga 10 prompte secili, secili me një kategori) |
|---|---|
| `demo-ro-1` | Njohuri dhe arsyetim: gjeografi, histori, shkencë, logjikë, matematikë, kulturë, shëndet, pasiguri (një pyetje kurth), etikë, konvertim njësish |
| `demo-ro-2` | Shkrim dhe gjuha rumune: korrigjim, përmbledhje, e-mail, varg, përkthim, ton, gramatikë, proverb, tituj, kufizim |
| `demo-ro-3` | Kod, të dhëna dhe udhëzime: Python, SQL, regex, JSON strikt, hapa të numëruar, aritmetikë, probabilitet, korrigjim gabimesh, siguri |

**Këto janë grupe demonstrimi**: të shkurtra, të shkruara dorazi, jo një benchmark i vleftësuar statistikisht. Kopjohen, kështu që mund t'i ndryshosh ose t'i fshish; butoni "Eksporto raportin (JSON)" i skedës Vlerësim regjistron grupin dhe rezultatet. Për përsëritshmëri mbaj të njëjtat versione modelesh, të njëjtat grupe dhe, kur e lejon ofruesi, të njëjtën temperaturë: aplikacioni nuk e kontrollon rastësinë e modeleve.

## Veçori të reja (v1.1.0)

- **Leximi me zë i përgjigjeve** (butonat "Dëgjo A" / "Dëgjo B" / "Ndalo", nën duelin dhe nën krahasimin; FFF.tts): përdor zërin e sistemit, dhe teksti nuk del nga shfletuesi. Nëse shfletuesi nuk ka sintetizues, shfaqet një mesazh, jo një gabim.
- **Eksporti i duelit / krahasimit si Markdown** ("Eksporto (.md)"): pyetja dhe të dyja përgjigjet. Para votës dueli mbetet i verbër: skedari nuk përmban emrat e modeleve dhe e thotë këtë; pas votës emrat përfshihen.
- **Etiketa e transparencës dhe kopja `.fff.json`** (kit i përbashkët: core, label, bundle, tts): kliko mbi `v 1.1.0 · 2026-10-14`. **Shënim:** kopja përmban edhe çelësat API të ruajtur në `localStorage`; përdor "Enkripto me fjalëkalim" ose opsionin ekzistues "Çelësat API ruaji vetëm në sesion".
- Rregulluar: kontrasti i ngjyrës së kuqe të pikëve negative në titujt e paneleve (axe-core color-contrast).
- Tekstet e reja janë në ro, en, fr, it, es, pt, hu, de; përkthimet fr/it/es/pt/hu/de janë automatike dhe të paverifikuara nga folës amtarë (ndërfaqja ekzistuese mbetet ro/en/fr).
- Teste: `tests/fff-r8.test.mjs` (rrjeti i bllokuar, 1280 dhe 360 px, axe 0 shkelje, duel me modele demo).

## Historiku / Regjistri i ndryshimeve

### 1.3.9 — 2026-10-23

- Qasshmëria: në ekranet me prekje (`pointer:coarse`) butonat e gjuhës, skedave, sugjerimeve, mini dhe chip, përzgjedhësit dhe fushat e kërkimit janë të paktën 44 px; çelësat e modeleve marrin një zonë prekjeje 44 px. Asnjë ndryshim në desktop.

### 1.3.6 — 2026-10-22
- Motorët brenda shfletuesit nuk varen më nga një CDN: WebLLM 0.2.84 dhe Transformers.js 4.2.0 (me ngarkuesit e ONNX Runtime) janë në `vendor/`. Bibliotekat e modeleve WebLLM (`.wasm`) vijnë nga një commit i fiksuar `binary-mlc-llm-libs` dhe verifikohen me SHA-256 SRI; `.wasm` i ONNX Runtime verifikohet me SHA-256 para përdorimit (refuzohet në rast mospërputhjeje). CSP heq `esm.run` dhe `cdn.jsdelivr.net` nga `script-src`.
- Faqja nuk është më një skedar i vetëm kur përdor këta motorë (motorët janë në `vendor/`, +6,4 MB). `NOTICE.md` i ri.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking

### 1.3.2 — 2026-10-22
- Shënimi i privatësisë për modelet cloud (Cilësimet dhe Dueli) tani shfaqet vetëm në gjuhën aktuale të ndërfaqes në vend të tekstit dygjuhësh rumanisht · anglisht, i përkthyer në fr, it, es, pt, de dhe hu.

### 1.3.1 — 2026-10-22
- Katalogu i ofruesve te Cilësimet (emrat e grupeve, shënimet për ofrues, etiketat e modeleve, opsionet e ofruesve dhe kodet e gabimeve) tani është i përkthyer në të tetë gjuhët në vend që të mbetet rumanisht.

### 1.2.0 — 2026-10-18
- Siguria: eksporti nga Cilësimet NUK i përfshin më çelësat API nëse nuk shënon "Përfshi çelësat API…" dhe nuk konfirmon; kopja rezervë e pa-enkriptuar nga kit-i (1.1.0) i boshatis çelësat (ajo e enkriptuar me fjalëkalim i ruan). Rikthimi i një kopjeje të pa-enkriptuar nuk i kthen më çelësat: ata futen sërish manualisht.

### 1.1.0 — 2026-10-14
- E re: leximi me zë i përgjigjeve, eksporti i duelit/krahasimit në Markdown, etiketa e transparencës dhe kopja `.fff.json` (kit i përbashkët); kontrasti u rregullua.

### 12 tetor 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: Gjashtë dialogët window.confirm (rivendosje, fshirje modeli, pëlqim për cloud, eksport çelësash, fshirje e të dhënave, test masiv) zëvendësohen me dialogë brenda faqes; mesazhi i importit me JSON të pavlefshëm është përkthyer; madhësia minimale e tekstit 12 px.

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (shënimi i tretë)
- Ndërfaqe në frëngjisht (≈110 tekste, përfshirë luftëtarët demo dhe shënimin e katalogut), krahas rumanishtes dhe anglishtes.
- Rregulluar: teksti i një njoftimi të mëparshëm (toast) mbetej në zonën `aria-live` pasi zhdukej; ruajtja e një modeli pa emër tani shfaq një mesazh dhe e shënon fushën `aria-invalid` (më parë nuk ndodhte asgjë e dukshme).

### 11 tetor 2026 (shënimi i dytë)
- Siguria: CSP me `script-src` sipas hash-it (pa `'unsafe-inline'`); opsioni "Çelësat API vetëm në sesion".
- Shkurtore tastiere për votim dhe nisje, eksport CSV i klasifikimit; tekste të reja në rumanisht dhe anglisht.

### 11 tetor 2026
- Qasshmëria: shtuar titulli `h1`, përzgjedhësi i gjuhës si <nav> me etiketë (axe: 0 shkelje).
- Përgjigjet demo tani mbajnë një shënim të dukshëm se gjenerohen nga një shabllon stili, jo nga një model i vërtetë.
- Katalogu i IA-ve: shënimi në aplikacion (RO/EN) thotë se kontrolli i fundit ishte më 29 korrik 2026 dhe se nuk u rikontrollua më 11 tetor 2026.
- U shtua CSP (skriptet vetëm inline + esm.run/cdn.jsdelivr.net; pa objekte).

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shih skedarin `LICENSE`. Çdo bibliotekë e palës së tretë e përfshirë në skedar ruan licencat e veta.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Përmbledhje

ARENA është një aplikacion HTML me një skedar të vetëm për duele të verbra ballë për ballë mes modeleve të IA-së, me një klasifikim lokal Elo. Modelet mund të jenë API cloud (me çelësin tënd), serverë lokalë (p.sh. Ollama) ose motorë brenda shfletuesit; modelet demo funksionojnë offline. Të dhënat qëndrojnë në localStorage (`arena-ff-v1`); kërkesat shkojnë drejtpërdrejt nga shfletuesi te ofruesi që konfiguron. Ndërfaqe në 8 gjuhë. Licenca: MIT (shih LICENSE).

Auditi: 2026-10-10 (raundi 2: 2026-10-11, modelet cloud të çaktivizuara si parazgjedhje, eksport me/pa çelësa) — u verifikuan kodi (kërkesat e rrjetit, pastrimi i gjendjes së importuar, shfaqja e përgjigjeve përmes textContent), qasshmëria (axe: kontrasti u korrigjua) dhe funksionimi (duel me modele demo, skeda). Motorët brenda shfletuesit (WebLLM/Transformers.js) janë opsionalë dhe ngarkohen nga `vendor/` vetëm sipas kërkesës.
