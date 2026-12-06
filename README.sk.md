# Arena bez hraníc

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026 (2026-11-22)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stav:** stabilná verzia (2.2.0). Voliteľné šifrovanie kľúčov API heslom a ukážkové sady promptov sú nové; šifrovanie **neprešlo auditom tretej strany**.

**Offline:** čiastočne. Rozhranie sa po prvej návšteve načíta aj bez siete a ukážkové modely a enginy v prehliadači fungujú bez siete; cloudové modely a lokálne servery vyžadujú pripojenie.

Slepé súboje medzi modelmi AI s lokálnym rebríčkom Elo — v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/ARENA/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

ARENA je aplikácia v jedinom súbore (`index.html`, čistý JavaScript), v ktorej porovnávate dva jazykové modely bez toho, aby ste vedeli, ktorý je ktorý: rovnaký prompt pošlete dvom anonymným „bojovníkom”, hlasujete za lepšiu odpoveď a potom vám aplikácia ukáže, kto boli, a aktualizuje rebríček Elo. Modelmi môžu byť cloudové služby (s vaším kľúčom API), lokálne servery alebo enginy v prehliadači; k dispozícii sú aj ukážkové modely, ktoré fungujú bez akéhokoľvek kľúča.

## Funkcie

- **Hodnotenie (2.0):** sady promptov (jeden riadok = jeden prompt, voliteľne `kategória | prompt`), po sebe nasledujúce relácie slepých súbojov, rebríček Elo podľa kategórií (prepočítavaný z histórie) a exportovateľná správa JSON (bez kľúčov API a bez textov promptov). Všetko lokálne.
- Štyri karty: **Súboj**, **Porovnanie**, **Rebríček**, **Nastavenia**.
- Slepý súboj: tlačidlá „A je lepší”, „B je lepší”, „Remíza”, „Obaja zlí”; po hlasovaní sa modely odhalia.
- Porovnanie: dvoch bojovníkov si vyberiete sami, bez hlasovania a bez Elo.
- Lokálny rebríček Elo (začína na 1000, K=32; remíza a „obaja zlí” sa počítajú ako remíza) s tlačidlom „Obnoviť rebríček”.
- Nastavenia: pridávanie/úprava/mazanie modelov (názov, poskytovateľ, ID modelu, Base URL, kľúč API), tlačidlo „Test”, „Otestovať všetky aktívne modely”.
- Typy poskytovateľov: kompatibilné s OpenAI, Anthropic, Ollama (lokálne), Pollinations (voliteľný kľúč), WebLLM (WebGPU), AI zabudovaná v prehliadači (Gemini Nano), Transformers.js, ako aj ukážkové modely.
- Katalóg integrovateľných AI (k 29. júlu 2026, 176 záznamov, 65 poskytovateľov, spočítané z katalógu v kóde 2. novembra 2026; údaje katalógu k 29. júlu 2026), s filtrami, „+ Pridať všetky” a „⟳” na synchronizáciu zoznamu modelov od poskytovateľa.
- „Exportovať všetko (JSON)”, „Importovať”, „Vymazať všetko”.
- Klávesové skratky: `1` / `2` / `3` / `4` hlasovanie (A, B, remíza, obaja zlí), keď nie ste v textovom poli; `Ctrl`/`Cmd`+`Enter` v textovom poli spustí súboj alebo porovnanie.
- „Exportovať rebríček (CSV)” (na karte Rebríček): lokálne vygenerovaný súbor; mená začínajúce sa `=`, `+`, `-`, `@` sa neutralizujú.
- Možnosť v nastaveniach: „Uchovávať kľúče API iba v relácii” — kľúče sa už nezapisujú do `localStorage` (zostávajú v `sessionStorage` a po zatvorení karty zmiznú).
- Rozhranie v 8 jazykoch (výber RO / EN / FR / IT / ES / PT / DE / HU v hlavičke; ukážkoví bojovníci odpovedajú vo zvolenom jazyku; poznámky ku skupinám v katalógu AI zostávajú v rumunčine).

## Používateľská príručka

1. Otvorte kartu **Nastavenia** a pridajte aspoň dvoch aktívnych bojovníkov: stlačte „+ Pridať model”, vyplňte poskytovateľa, ID modelu, Base URL a kľúč API, potom „Uložiť”. Môžete použiť aj ukážkové modely, bez kľúča.
2. Stlačením „Test” skontrolujte model alebo „⚡ Otestovať všetky aktívne modely” (pozor: každý test spotrebuje jedno volanie z kvóty poskytovateľa; aplikácia žiada o potvrdenie).
3. Prejdite na kartu **Súboj**, napíšte otázku alebo úlohu a stlačte „Spustiť súboj”. „Zastaviť” preruší generovanie.
4. Prečítajte si obe odpovede (A a B) a hlasujte. Potom uvidíte identitu modelov a výsledok; „Nový súboj” spustí ďalší.
5. Karta **Porovnanie**: vyberte dvoch bojovníkov ručne a stlačením „Porovnať” získate priame porovnanie bez skóre.
6. Karta **Rebríček**: zobrazí skóre Elo, počet súbojov a výhry/remízy/prehry; „Obnoviť rebríček” ho vyprázdni.
7. Záloha: v **Nastavenia → Vaše údaje** „Exportovať všetko (JSON)” uloží modely, kľúče a rebríček; „Importovať” ich načíta späť. Exportovaný súbor obsahuje kľúče API, uchovávajte ho v bezpečí.
8. Jazyk zmeníte výberom v hlavičke.

## Súkromie a sieť

- **Lokálne úložisko:** všetky údaje (modely, kľúče API, rebríček, história) sa ukladajú do `localStorage` pod kľúčom `arena-ff-v1`. Kľúče API možno z nastavení uchovávať osobitne, iba v `sessionStorage`. Ak `localStorage` nie je dostupné, údaje sa po zatvorení stránky stratia.
- **Sieť:** aplikácia nemá vlastný server a neodosiela telemetriu. Požiadavky četu idú priamo z prehliadača k poskytovateľovi, ktorého nastavíte (napríklad `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, lokálny server `localhost` atď.), s vaším kľúčom.
- **CDN:** iba ak zvolíte enginy v prehliadači, moduly sa načítajú z `vendor/` toho istého pôvodu (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, bez CDN); potom sa stiahne knižnica modelov WebLLM (`.wasm`, pripnutý commit `binary-mlc-llm-libs`, overené pomocou SHA-256 SRI) alebo `.wasm` ONNX Runtime (pripnutá URL jsDelivr, overené SHA-256, pri nezhode sa odmietne) a váhy modelov (napr. z Hugging Face, bez pripnutého hashu).
- **Cloudové modely sú predvolene vypnuté:** modely z katalógu, ktoré nevyžadujú kľúč (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash), sa pridajú do zoznamu, ale sú **vypnuté**; ich zapnutie (prepínač v **Nastaveniach**) vyžaduje výslovné potvrdenie a až potom im môže súboj poslať prompt. Pri prvom spustení po tejto verzii sa modely tohto druhu, ktoré zostali aktívne z predchádzajúcej verzie, raz vypnú. Bez súhlasu sú aktívne iba ukážkové (offline) modely.
- **Kľúče API:** predvolene sa uchovávajú ako čistý text v `localStorage` (`arena-ff-v1`); s možnosťou „iba relácia” (Nastavenia → Vaše údaje) sa uchovávajú iba v `sessionStorage` (`arena-ff-v1-keys`) a nezapisujú sa na disk a pri „Exportovať všetko” sa aplikácia pýta, či chcete kľúče zahrnúť (Zrušiť = export bez kľúčov). Ktokoľvek s prístupom k profilu prehliadača alebo spusteným skriptom v tomto pôvode ich môže prečítať.
- Odkazy v katalógu (dokumentácia, konzoly kľúčov) sa otvárajú iba po kliknutí.
- Ukážkové modely nevykonávajú žiadne sieťové volania.

- **CSP:** stránka má politiku CSP: skripty iba inline, podľa hashu SHA-256 (bez `'unsafe-inline'`), plus `'self'` (enginy v prehliadači pochádzajú z `vendor/`), pripojenia `https:`/`http:`/`ws:` (základné adresy poskytovateľov nastavuje používateľ, preto ich nemožno vymenovať), žiadne objekty, `base`/`form` zablokované.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Ukážkové modely fungujú úplne offline. Cloudoví poskytovatelia, import enginov WebLLM/Transformers.js a synchronizácia katalógu potrebujú internet; Ollama alebo iný lokálny server funguje cez lokálnu sieť, ak server akceptuje volania z prehliadača (CORS).

## Šifrovanie kľúčov API heslom (od 2.1.0, voliteľné)

V **Nastavenia → Vaše údaje** je karta „Ochrana heslom”. **Predvolene vypnuté**: kľúče fungujú ako doteraz (obyčajné `localStorage` alebo `sessionStorage` s možnosťou „iba relácia”).

- Po zapnutí sa kľúče všetkých modelov šifrujú algoritmom **AES-256-GCM** s kľúčom odvodeným z vášho hesla cez **PBKDF2-SHA256, 600 000 iterácií a náhodnú 16-bajtovú soľ** a ukladajú sa ako jedna obálka v `arena-ff-v1-vault`. `arena-ff-v1` potom neobsahuje žiadne kľúče a kópia v `sessionStorage` sa odstráni. Staré kópie sa nahradia až po úspešnom prečítaní a dešifrovaní obálky (migrácia bez straty). „Vypnúť ochranu” vráti kľúče po potvrdení hesla.
- Aplikácia sa pri otvorení pýta na heslo (dialóg môžete zavrieť a odomknúť neskôr z nastavení). Odomknuté kľúče žijú iba v pamäti; „Zamknúť teraz” ich zahodí. „Vymazať všetky údaje” odstráni aj trezor. Nešifrovaná záloha súpravy nikdy neobsahuje trezor.
- **Úprimné obmedzenia:** komponent je malý a **neprešiel auditom tretej strany**; heslo sa nedá obnoviť (ak ho zabudnete, zadajte kľúče znova); nechráni pred škodlivým skriptom alebo rozšírením bežiacim na stránke, kým sú kľúče odomknuté; krátke heslo možno uhádnuť offline. Ak pri exporte zaškrtnete „Zahrnúť kľúče API”, kľúče opustia trezor v čitateľnej podobe v tomto súbore: vaša voľba a vaša zodpovednosť. Text karty existuje v rumunčine a angličtine (ostatné jazyky používajú angličtinu).
- Testy: `node tests/keyvault-core.test.mjs` a `node tests/keyvault-ui.test.mjs`.
- Jazyky: karta a dialógy sú dostupné vo všetkých 8 jazykoch rozhrania (RO a EN písané ručne; FR/IT/ES/PT/DE/HU sú **strojové preklady, neoverené rodenými hovorcami**). Test: `node tests/keyvault-i18n.test.mjs`.

## Ukážkové sady promptov v rumunčine (od 2.1.0)

Na karte **Hodnotenie** tlačidlo „Pridať ukážkové sady (RO)” skopíruje do vášho zoznamu tri sady s pevnými ID (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`), aby mohli rôzni ľudia (alebo vy v rôznych dňoch) porovnávať modely na **rovnakých promptoch**:

| ID | Obsah (po 10 promptoch, každý s kategóriou) |
|---|---|
| `demo-ro-1` | Vedomosti a uvažovanie: geografia, história, veda, logika, matematika, kultúra, zdravie, neistota (otázka-pasca), etika, prevod jednotiek |
| `demo-ro-2` | Písanie a rumunský jazyk: oprava, zhrnutie, e-mail, verš, preklad, tón, gramatika, príslovie, nadpisy, obmedzenie |
| `demo-ro-3` | Kód, údaje a pokyny: Python, SQL, regex, striktný JSON, číslované kroky, aritmetika, pravdepodobnosť, ladenie, bezpečnosť |

**Ide o ukážkové sady**: krátke, písané ručne, nie štatisticky overený benchmark. Kopírujú sa, takže ich môžete upravovať alebo mazať; tlačidlo „Exportovať správu (JSON)” na karte Hodnotenie zaznamená sadu a výsledky. Pre opakovateľnosť zachovajte rovnaké verzie modelov, rovnaké sady a, ak to poskytovateľ umožňuje, rovnakú teplotu: aplikácia nekontroluje náhodnosť modelov.

## Nové funkcie (v1.1.0)

- **Čítanie odpovedí nahlas** (tlačidlá „Počúvať A” / „Počúvať B” / „Zastaviť”, pod súbojom a pod porovnaním; FFF.tts): používa systémový hlas a text neopúšťa prehliadač. Ak prehliadač nemá syntetizátor, zobrazí sa správa, nie chyba.
- **Export súboja / porovnania ako Markdown** („Exportovať (.md)”): otázka a dve odpovede. Pred hlasovaním zostáva súboj slepý: súbor neobsahuje názvy modelov a hovorí to; po hlasovaní sú názvy zahrnuté.
- **Štítok transparentnosti a kópia `.fff.json`** (spoločná súprava: core, label, bundle, tts): kliknite na `v 1.1.0 · 2026-10-14`. **Poznámka:** kópia obsahuje aj kľúče API uložené v `localStorage`; použite „Zašifrovať heslom” alebo existujúcu možnosť „Uchovávať kľúče API iba v relácii”.
- Opravené: kontrast červenej farby záporného skóre v hlavičkách panelov (axe-core color-contrast).
- Nové texty sú v ro, en, fr, it, es, pt, hu, de; preklady fr/it/es/pt/hu/de sú automatické a neoverené rodenými hovorcami (existujúce rozhranie zostáva ro/en/fr).
- Testy: `tests/fff-r8.test.mjs` (sieť zablokovaná, 1280 a 360 px, axe 0 porušení, súboj s ukážkovými modelmi).

## História / Zoznam zmien

### 1.3.9 — 2026-10-23

- Prístupnosť: na dotykových obrazovkách (`pointer:coarse`) majú tlačidlá jazyka, kariet, návrhov, mini a čip tlačidlá, výbery a polia vyhľadávania aspoň 44 px; prepínače modelov získavajú dotykovú plochu 44 px. Na počítači bez zmeny.

### 1.3.6 — 2026-10-22
- Enginy v prehliadači už nezávisia od CDN: WebLLM 0.2.84 a Transformers.js 4.2.0 (s loadermi ONNX Runtime) sú vo `vendor/`. Knižnice modelov WebLLM (`.wasm`) pochádzajú z pripnutého commitu `binary-mlc-llm-libs` a overujú sa pomocou SHA-256 SRI; `.wasm` ONNX Runtime sa pred použitím overuje SHA-256 (pri nezhode sa odmietne). CSP vyraďuje `esm.run` a `cdn.jsdelivr.net` zo `script-src`.
- Stránka už nie je jediným súborom, keď tieto enginy používate (enginy sú vo `vendor/`, +6,4 MB). Nový `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.3.2 — 2026-10-22
- Poznámka o súkromí cloudových modelov (Nastavenia a Súboj) sa teraz zobrazuje iba v aktuálnom jazyku rozhrania namiesto dvojjazyčného textu rumunsky · anglicky, preložená do fr, it, es, pt, de a hu.

### 1.3.1 — 2026-10-22
- Katalóg poskytovateľov v nastaveniach (názvy skupín, poznámky ku každému poskytovateľovi, označenia modelov, možnosti poskytovateľov a kódy chýb) je teraz preložený do všetkých ôsmich jazykov namiesto toho, aby zostal v rumunčine.

### 1.2.0 — 2026-10-18
- Bezpečnosť: export z nastavení UŽ NEZAHŔŇA kľúče API, ak nezaškrtnete „Zahrnúť kľúče API…” a nepotvrdíte; nešifrovaná záloha zo súpravy (1.1.0) vyprázdni kľúče (tá šifrovaná heslom ich zachová). Obnovenie nešifrovanej kópie už kľúče nevráti: zadávajú sa znova ručne.

### 1.1.0 — 2026-10-14
- Nové: čítanie odpovedí nahlas, export súboja/porovnania do Markdown, štítok transparentnosti a kópia `.fff.json` (spoločná súprava); opravený kontrast.

### 12. október 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: Šesť výziev window.confirm (reset, zmazanie modelu, súhlas s cloudom, export kľúčov, vymazanie údajov, hromadný test) sa nahradilo dialógmi na stránke; správa o importe neplatného JSON je preložená; minimálna veľkosť textu 12 px.

- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. október 2026 (tretí záznam)
- Rozhranie vo francúzštine (≈110 textov vrátane ukážkových bojovníkov a poznámky katalógu), popri rumunčine a angličtine.
- Opravené: text predchádzajúceho oznámenia (toast) zostával v oblasti `aria-live` aj po jeho zmiznutí; uloženie modelu bez názvu teraz zobrazí správu a označí pole `aria-invalid` (predtým sa nestalo nič viditeľné).

### 11. október 2026 (druhý záznam)
- Bezpečnosť: CSP so `script-src` podľa hashu (bez `'unsafe-inline'`); možnosť „kľúče API iba v relácii”.
- Klávesové skratky na hlasovanie a spustenie, export rebríčka do CSV; nové texty v rumunčine a angličtine.

### 11. október 2026
- Prístupnosť: pridaný nadpis `h1`, výber jazyka ako označená <nav> (axe: 0 porušení).
- Ukážkové odpovede teraz nesú viditeľnú poznámku, že boli vygenerované zo šablóny štýlu, nie skutočným modelom.
- Katalóg AI: poznámka v aplikácii (RO/EN) uvádza, že posledná kontrola bola 29. júla 2026 a že 11. októbra 2026 sa znova neoverovala.
- Pridané CSP (skripty iba inline + esm.run/cdn.jsdelivr.net; žiadne objekty).

## Licencia

MIT pre kód a štruktúru aplikácie — pozri súbor `LICENSE`. Všetky knižnice tretích strán zahrnuté v súbore si ponechávajú vlastné licencie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Zhrnutie

ARENA je aplikácia v jedinom súbore HTML pre slepé súboje jeden na jedného medzi modelmi AI s lokálnym rebríčkom Elo. Modelmi môžu byť cloudové API (váš vlastný kľúč), lokálne servery (napr. Ollama) alebo enginy v prehliadači; ukážkové modely fungujú offline. Údaje zostávajú v localStorage (`arena-ff-v1`); požiadavky idú priamo z prehliadača k poskytovateľovi, ktorého nastavíte. Rozhranie v 8 jazykoch. Licencia: MIT (pozri LICENSE).

Audit: 2026-10-10 (2. kolo: 2026-10-11, cloudové modely predvolene vypnuté, export s kľúčmi/bez kľúčov) — overený kód (sieťové požiadavky, sanitizácia importovaného stavu, vykresľovanie odpovedí cez textContent), prístupnosť (axe: kontrast opravený) a prevádzka (súboj s ukážkovými modelmi, karty). Enginy v prehliadači (WebLLM/Transformers.js) sú voliteľné a načítavajú sa z `vendor/` iba na požiadanie.
