# Aréna bez hranic

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. 11. 2026

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stav:** stabilní (2.2.0). Volitelné šifrování API klíčů heslem a ukázkové sady promptů jsou novinkou; šifrování **nebylo auditováno třetí stranou**.

**Offline:** částečně. Rozhraní se po první návštěvě načte offline a demo modely i enginy v prohlížeči fungují bez sítě; cloudové modely a lokální servery vyžadují připojení.

Slepé souboje modelů umělé inteligence s lokálním žebříčkem Elo — v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/ARENA/

![Snímek obrazovky](screenshot.en.png)

## Co to je

ARENA je aplikace v jediném souboru (`index.html`, čisté JavaScript), v níž porovnáváte dva jazykové modely, aniž byste věděli, který je který: pošlete stejný prompt dvěma anonymním „bojovníkům“, hlasujete pro lepší odpověď a aplikace vám poté ukáže, kdo byli, a aktualizuje žebříček Elo. Modely mohou být cloudové služby (s vaším API klíčem), lokální servery nebo enginy v prohlížeči; k dispozici jsou také demo modely, které fungují bez jakéhokoli klíče.

## Funkce

- **Hodnocení (2.0):** sady promptů (jeden řádek = jeden prompt, volitelně `kategorie | prompt`), po sobě jdoucí relace slepých soubojů, žebříček Elo podle kategorií (přepočítávaný z historie) a exportovatelná zpráva JSON (bez API klíčů, bez textů promptů). Vše lokálně.
- Čtyři záložky: **Souboj**, **Porovnání**, **Žebříček**, **Nastavení**.
- Slepý souboj: tlačítka „A je lepší“, „B je lepší“, „Remíza“, „Oba špatné“; po hlasování se modely odhalí.
- Porovnání: dva bojovníky si vyberete sami, bez hlasování a bez Elo.
- Lokální žebříček Elo (začíná na 1000, K=32; remíza a „oba špatné“ se počítají jako remíza) s tlačítkem „Resetovat žebříček“.
- Nastavení: přidání/úprava/smazání modelů (název, poskytovatel, ID modelu, Base URL, API klíč), tlačítko „Test“, „Otestovat všechny aktivní modely“.
- Typy poskytovatelů: kompatibilní s OpenAI, Anthropic, Ollama (lokálně), Pollinations (volitelný klíč), WebLLM (WebGPU), AI vestavěná v prohlížeči (Gemini Nano), Transformers.js a také demo modely.
- Katalog integrovatelných AI (k datu 29. července 2026, 176 položek, 65 poskytovatelů, spočítáno z katalogu v kódu dne 2. listopadu 2026; data katalogu k 29. červenci 2026), s filtry, „+ Přidat vše“ a „⟳“ pro synchronizaci seznamu modelů od poskytovatele.
- „Exportovat vše (JSON)“, „Importovat“, „Smazat vše“.
- Klávesové zkratky: `1` / `2` / `3` / `4` hlasují (A, B, remíza, oba špatné), když nejste v textovém poli; `Ctrl`/`Cmd`+`Enter` v textovém poli spustí souboj nebo porovnání.
- „Exportovat žebříček (CSV)“ (v záložce Žebříček): lokálně vygenerovaný soubor; názvy začínající znaky `=`, `+`, `-`, `@` jsou neutralizovány.
- Volba v Nastavení: „Uchovávat API klíče pouze v relaci“ — klíče se již nezapisují do `localStorage` (zůstávají v `sessionStorage` a po zavření karty zmizí).
- Rozhraní v 8 jazycích (přepínač RO / EN / FR / IT / ES / PT / DE / HU v záhlaví; demo bojovníci odpovídají ve zvoleném jazyce; poznámky ke skupinám v katalogu AI zůstávají v rumunštině).

## Návod k použití

1. Otevřete záložku **Nastavení** a přidejte alespoň dva aktivní bojovníky: stiskněte „+ Přidat model“, vyplňte poskytovatele, ID modelu, Base URL a API klíč, poté „Uložit“. Můžete také použít demo modely bez klíče.
2. Stiskněte „Test“ pro ověření modelu nebo „⚡ Otestovat všechny aktivní modely“ (pozor: každý test spotřebuje jedno volání z kvóty poskytovatele; aplikace žádá o potvrzení).
3. Přejděte do záložky **Souboj**, napište otázku nebo úkol a stiskněte „Zahájit souboj“. „Stop“ přeruší generování.
4. Přečtěte si obě odpovědi (A a B) a hlasujte. Poté uvidíte identitu modelů a výsledek; „Nový souboj“ zahájí další.
5. Záložka **Porovnání**: vyberte ručně dva bojovníky a stiskněte „Porovnat“ pro přímé porovnání bez skóre.
6. Záložka **Žebříček**: zobrazí skóre Elo, počet soubojů a výhry/remízy/prohry; „Resetovat žebříček“ jej vyprázdní.
7. Záloha: v **Nastavení → Vaše data** uloží „Exportovat vše (JSON)“ modely, klíče a žebříček; „Importovat“ je znovu načte. Exportovaný soubor obsahuje API klíče, uchovejte jej v bezpečí.
8. Jazyk změníte přepínačem v záhlaví.

## Soukromí a síť

- **Lokální úložiště:** všechna data (modely, API klíče, žebříček, historie) se ukládají do `localStorage` pod klíčem `arena-ff-v1`. API klíče lze v Nastavení uchovávat zvlášť, pouze v `sessionStorage`. Pokud `localStorage` není dostupné, data se po zavření stránky ztratí.
- **Síť:** aplikace nemá vlastní server a neodesílá žádnou telemetrii. Požadavky chatu putují přímo z prohlížeče k poskytovateli, kterého nastavíte (například `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, lokální server `localhost` atd.), s vaším klíčem.
- **CDN:** pouze pokud zvolíte enginy v prohlížeči, moduly se načítají z `vendor/` téhož původu (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, bez CDN); poté se stáhne knihovna modelů WebLLM (`.wasm`, připnutý commit `binary-mlc-llm-libs`, ověřený pomocí SHA-256 SRI) nebo `.wasm` ONNX Runtime (připnutá adresa URL jsDelivr, ověřeno SHA-256, při neshodě odmítnuto) a váhy modelu (např. z Hugging Face, bez připnutého hashe).
- **Cloudové modely ve výchozím stavu zakázány:** modely z katalogu, které nevyžadují klíč (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash), se přidají do seznamu, ale jsou **zakázány**; jejich povolení (přepínač v **Nastavení**) vyžaduje výslovné potvrzení a teprve potom jim může souboj odeslat prompt. Při prvním spuštění po této verzi se modely tohoto druhu ponechané aktivní z předchozí verze jednorázově zakážou. Bez souhlasu jsou aktivní pouze demo (offline) modely.
- **API klíče:** ve výchozím stavu jsou uchovávány jako prostý text v `localStorage` (`arena-ff-v1`); s volbou „pouze relace“ (Nastavení → Vaše data) jsou uchovávány jen v `sessionStorage` (`arena-ff-v1-keys`) a nezapisují se na disk a při „Exportovat vše“ se aplikace zeptá, zda chcete klíče zahrnout (Zrušit = export bez klíčů). Kdokoli s přístupem k profilu prohlížeče nebo spuštěným skriptem na tomto původu je může přečíst.
- Odkazy v katalogu (dokumentace, konzole klíčů) se otevírají pouze kliknutím.
- Demo modely neprovádějí žádná síťová volání.

- **CSP:** stránka má politiku CSP: skripty pouze inline, podle hashe SHA-256 (bez `'unsafe-inline'`), plus `'self'` (enginy v prohlížeči pocházejí z `vendor/`), připojení `https:`/`http:`/`ws:` (základní adresy poskytovatelů nastavuje uživatel, takže je nelze vyjmenovat), žádné objekty, `base`/`form` zablokovány.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Demo modely fungují plně offline. Cloudoví poskytovatelé, import enginů WebLLM/Transformers.js a synchronizace katalogu vyžadují internet; Ollama nebo jiný lokální server funguje přes místní síť, pokud server přijímá volání z prohlížeče (CORS).

## Šifrování API klíčů heslem (od 2.1.0, volitelné)

V **Nastavení → Vaše data** je karta „Ochrana heslem“. **Ve výchozím stavu vypnuto**: klíče fungují jako dříve (prostý `localStorage` nebo `sessionStorage` s volbou „pouze relace“).

- Po zapnutí se klíče všech modelů zašifrují pomocí **AES-256-GCM** klíčem odvozeným z vašeho hesla přes **PBKDF2-SHA256, 600 000 iterací a náhodnou 16bajtovou sůl** a uloží se jako jedna obálka v `arena-ff-v1-vault`. `arena-ff-v1` pak žádné klíče neobsahuje a kopie v `sessionStorage` se odstraní. Staré kopie se nahradí teprve poté, co byla obálka zpětně přečtena a úspěšně dešifrována (migrace bez ztrát). „Vypnout ochranu“ vrátí klíče zpět po potvrzení hesla.
- Aplikace se na heslo ptá při otevření (dialog můžete zavřít a odemknout později v Nastavení). Odemčené klíče žijí pouze v paměti; „Zamknout nyní“ je zahodí. „Smazat všechna data“ odstraní také trezor. Nešifrovaná záloha sady (kit) trezor nikdy neobsahuje.
- **Upřímná omezení:** komponenta je malá a **nebyla auditována třetí stranou**; heslo nelze obnovit (pokud je zapomenete, zadejte klíče znovu); nechrání před škodlivým skriptem nebo rozšířením běžícím na stránce, dokud jsou klíče odemčené; krátké heslo lze uhodnout offline. Pokud při exportu zaškrtnete „Zahrnout API klíče“, klíče opustí trezor v čitelné podobě v tomto souboru: vaše volba a vaše odpovědnost. Text karty existuje v rumunštině a angličtině (ostatní jazyky se vracejí k angličtině).
- Testy: `node tests/keyvault-core.test.mjs` a `node tests/keyvault-ui.test.mjs`.
- Jazyky: karta a dialogy jsou dostupné ve všech 8 jazycích rozhraní (RO a EN psané ručně; FR/IT/ES/PT/DE/HU jsou **strojové překlady, neověřené rodilými mluvčími**). Test: `node tests/keyvault-i18n.test.mjs`.

## Ukázkové sady promptů v rumunštině (od 2.1.0)

V záložce **Hodnocení** zkopíruje „Přidat demo sady (RO)“ do vašeho seznamu tři sady s pevnými ID (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`), aby mohli různí lidé (nebo vy, v různých dnech) porovnávat modely na **stejných promptech**:

| ID | Obsah (po 10 promptech, každý s kategorií) |
|---|---|
| `demo-ro-1` | Znalosti a uvažování: zeměpis, dějiny, věda, logika, matematika, kultura, zdraví, nejistota (záludná otázka), etika, převod jednotek |
| `demo-ro-2` | Psaní a rumunský jazyk: oprava, shrnutí, e-mail, verš, překlad, tón, gramatika, přísloví, titulky, omezení |
| `demo-ro-3` | Kód, data a instrukce: Python, SQL, regex, striktní JSON, číslované kroky, aritmetika, pravděpodobnost, ladění, bezpečnost |

**Jde o demonstrační sady**: krátké, psané ručně, nikoli staticky validovaný benchmark. Jsou kopírovány, takže je můžete upravit nebo smazat; tlačítko „Exportovat zprávu (JSON)“ v záložce Hodnocení zaznamená sadu a výsledky. Pro opakovatelnost zachovejte stejné verze modelů, stejné sady a tam, kde to poskytovatel umožňuje, stejnou teplotu: aplikace nekontroluje náhodnost modelů.

## Nové funkce (v1.1.0)

- **Hlasité čtení odpovědí** (tlačítka „Poslech A“ / „Poslech B“ / „Stop“ pod soubojem a pod porovnáním; FFF.tts): používá systémový hlas a text neopouští prohlížeč. Pokud prohlížeč nemá syntezátor, zobrazí se zpráva, nikoli chyba.
- **Export souboje / porovnání jako Markdown** („Export (.md)“): otázka a obě odpovědi. Před hlasováním zůstává souboj slepý: soubor neobsahuje názvy modelů a uvádí to; po hlasování jsou názvy zahrnuty.
- **Štítek transparentnosti a kopie `.fff.json`** (společná sada: core, label, bundle, tts): klikněte na `v 1.1.0 · 2026-10-14`. **Poznámka:** kopie obsahuje také API klíče uložené v `localStorage`; použijte „Šifrovat heslem“ nebo stávající volbu „Uchovávat API klíče pouze v relaci“.
- Opraveno: kontrast červené barvy záporného skóre v záhlavích panelů (axe-core color-contrast).
- Nové texty jsou v ro, en, fr, it, es, pt, hu, de; překlady fr/it/es/pt/hu/de jsou automatické a nebyly ověřeny rodilými mluvčími (stávající rozhraní zůstává ro/en/fr).
- Testy: `tests/fff-r8.test.mjs` (zablokovaná síť, 1280 a 360 px, axe 0 porušení, souboj s demo modely).

## Historie / Seznam změn

### 1.3.9 — 2026-10-23

- Přístupnost: na dotykových obrazovkách (`pointer:coarse`) mají tlačítka jazyka, záložek, návrhů, mini a chip, výběry (select) a vyhledávací pole alespoň 44 px; přepínače modelů získají dotykovou plochu 44 px. Na stolním počítači beze změny.

### 1.3.6 — 2026-10-22
- Enginy v prohlížeči již nezávisejí na CDN: WebLLM 0.2.84 a Transformers.js 4.2.0 (s loadery ONNX Runtime) jsou ve `vendor/`. Knihovny modelů WebLLM (`.wasm`) pocházejí z připnutého commitu `binary-mlc-llm-libs` a jsou ověřovány pomocí SHA-256 SRI; `.wasm` ONNX Runtime je před použitím ověřen pomocí SHA-256 (při neshodě odmítnut). CSP odebírá `esm.run` a `cdn.jsdelivr.net` ze `script-src`.
- Stránka již není jediným souborem, když tyto enginy používáte (enginy jsou ve `vendor/`, +6,4 MB). Nový `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.3.2 — 2026-10-22
- Poznámka o soukromí u cloudových modelů (Nastavení a Souboj) se nyní zobrazuje pouze v aktuálním jazyce rozhraní namísto dvojjazyčného textu rumunsky · anglicky, přeložená do fr, it, es, pt, de a hu.

### 1.3.1 — 2026-10-22
- Katalog poskytovatelů v Nastavení (názvy skupin, poznámky k poskytovatelům, popisky modelů, možnosti poskytovatelů a chybové kódy) je nyní přeložen do všech osmi jazyků namísto toho, aby zůstal v rumunštině.

### 1.2.0 — 2026-10-18
- Zabezpečení: export z Nastavení již NEZAHRNUJE API klíče, pokud nezaškrtnete „Zahrnout API klíče…“ a nepotvrdíte; nešifrovaná záložní kopie ze sady (1.1.0) klíče vyprázdní (kopie šifrovaná heslem je zachová). Obnovení nešifrované kopie již klíče nevrací: zadávají se znovu ručně.

### 1.1.0 — 2026-10-14
- Nově: hlasité čtení odpovědí, export souboje/porovnání do Markdownu, štítek transparentnosti a kopie `.fff.json` (společná sada); opraven kontrast.

### 12. října 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: Šest oken window.confirm (reset, smazání modelu, souhlas s cloudem, export klíčů, vymazání dat, hromadný test) je nahrazeno dialogy na stránce; zpráva o neplatném importu JSON je přeložena; minimální velikost textu 12 px.

- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026 (třetí záznam)
- Rozhraní ve francouzštině (≈110 textů včetně demo bojovníků a poznámky v katalogu) vedle rumunštiny a angličtiny.
- Opraveno: text předchozího oznámení (toast) zůstával v oblasti `aria-live` i po jeho zmizení; uložení modelu bez názvu nyní zobrazí zprávu a označí pole `aria-invalid` (dříve se nestalo nic viditelného).

### 11. října 2026 (druhý záznam)
- Zabezpečení: CSP se `script-src` podle hashe (bez `'unsafe-inline'`); volba „API klíče pouze v relaci“.
- Klávesové zkratky pro hlasování a spuštění, export žebříčku do CSV; nové texty v rumunštině a angličtině.

### 11. října 2026
- Přístupnost: přidán nadpis `h1`, přepínač jazyka jako popsaná navigace <nav> (axe: 0 porušení).
- Demo odpovědi nyní nesou viditelnou poznámku, že jsou generovány ze stylové šablony, nikoli skutečným modelem.
- Katalog AI: poznámka v aplikaci (RO/EN) uvádí, že poslední kontrola proběhla 29. července 2026 a že nebyla dne 11. října 2026 znovu ověřena.
- Přidáno CSP (skripty pouze inline + esm.run/cdn.jsdelivr.net; žádné objekty).

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Případné knihovny třetích stran zahrnuté v souboru si ponechávají své vlastní licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Shrnutí

ARENA je aplikace HTML v jediném souboru pro slepé souboje modelů umělé inteligence tváří v tvář s lokálním žebříčkem Elo. Modely mohou být cloudová API (váš vlastní klíč), lokální servery (např. Ollama) nebo enginy v prohlížeči; demo modely fungují offline. Data zůstávají v localStorage (`arena-ff-v1`); požadavky putují přímo z prohlížeče k poskytovateli, kterého nastavíte. Rozhraní v 8 jazycích. Licence: MIT (viz LICENSE).

Audit: 2026-10-10 (2. kolo: 2026-10-11, cloudové modely ve výchozím stavu zakázány, export s klíči/bez klíčů) — ověřen kód (síťové požadavky, sanitizace importovaného stavu, vykreslování odpovědí přes textContent), přístupnost (axe: kontrast opraven) a provoz (souboj s demo modely, záložky). Enginy v prohlížeči (WebLLM/Transformers.js) jsou volitelné a načítají se ze `vendor/` pouze na požádání.
