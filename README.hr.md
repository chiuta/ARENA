# Arena bez granica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. studenoga 2026. (2026-11-22)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilna verzija (2.2.0). Izborno šifriranje API ključeva lozinkom i demonstracijski skupovi upita novi su; šifriranje **nije prošlo reviziju treće strane**.

**Izvan mreže:** djelomično. Sučelje se nakon prvog posjeta učitava bez mreže, a demonstracijski modeli i mehanizmi u pregledniku rade bez mreže; oblak modeli i lokalni poslužitelji zahtijevaju vezu.

Slijepi dvoboji između AI modela s lokalnom Elo ljestvicom — u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/ARENA/

![Snimka zaslona](screenshot.en.png)

## Što je to

ARENA je aplikacija u jednoj datoteci (`index.html`, čisti JavaScript) u kojoj uspoređujete dva jezična modela ne znajući koji je koji: isti upit šaljete dvama anonimnim „borcima”, glasate za bolji odgovor, a zatim vam aplikacija pokaže tko su bili i ažurira Elo ljestvicu. Modeli mogu biti oblak usluge (s vašim API ključem), lokalni poslužitelji ili mehanizmi u pregledniku; postoje i demonstracijski modeli koji rade bez ikakvog ključa.

## Značajke

- **Evaluacija (2.0):** skupovi upita (jedan redak = jedan upit, po želji `kategorija | upit`), uzastopne sesije slijepih dvoboja, Elo ljestvica po kategorijama (ponovno se izračunava iz povijesti) i izvozivo JSON izvješće (bez API ključeva, bez tekstova upita). Sve lokalno.
- Četiri kartice: **Dvoboj**, **Usporedba**, **Ljestvica**, **Postavke**.
- Slijepi dvoboj: gumbi „A je bolji”, „B je bolji”, „Neriješeno”, „Oba loša”; nakon glasanja modeli se otkrivaju.
- Usporedba: sami birate dva borca, bez glasanja i bez Eloa.
- Lokalna Elo ljestvica (počinje od 1000, K=32; neriješeno i „oba loša” računaju se kao remi) s gumbom „Resetiraj ljestvicu”.
- Postavke: dodavanje/izmjena/brisanje modela (naziv, pružatelj, ID modela, Base URL, API ključ), gumb „Testiraj”, „Testiraj sve aktivne modele”.
- Vrste pružatelja: kompatibilni s OpenAI-jem, Anthropic, Ollama (lokalno), Pollinations (izborni ključ), WebLLM (WebGPU), AI ugrađen u preglednik (Gemini Nano), Transformers.js, kao i demonstracijski modeli.
- Katalog AI-ja koje je moguće integrirati (od 29. srpnja 2026., 176 unosa, 65 pružatelja, prebrojeno iz kataloga u kodu 2. studenoga 2026.; podaci kataloga od 29. srpnja 2026.), s filtrima, „+ Dodaj sve” i „⟳” za sinkronizaciju popisa modela od pružatelja.
- „Izvezi sve (JSON)”, „Uvezi”, „Izbriši sve”.
- Tipkovnički prečaci: `1` / `2` / `3` / `4` glasaju (A, B, neriješeno, oba loša) kada niste u tekstualnom polju; `Ctrl`/`Cmd`+`Enter` u tekstualnom polju pokreće dvoboj ili usporedbu.
- „Izvezi ljestvicu (CSV)” (na kartici Ljestvica): lokalno generirana datoteka; imena koja počinju znakovima `=`, `+`, `-`, `@` neutraliziraju se.
- Opcija u postavkama: „Čuvaj API ključeve samo u sesiji” — ključevi se više ne zapisuju u `localStorage` (ostaju u `sessionStorage` i nestaju zatvaranjem kartice).
- Sučelje na 8 jezika (izbornik RO / EN / FR / IT / ES / PT / DE / HU u zaglavlju; demonstracijski borci odgovaraju na odabranom jeziku; bilješke po skupinama u AI katalogu ostaju na rumunjskom).

## Korisnički priručnik

1. Otvorite karticu **Postavke** i dodajte najmanje dva aktivna borca: pritisnite „+ Dodaj model”, ispunite pružatelja, ID modela, Base URL i API ključ, zatim „Spremi”. Možete koristiti i demonstracijske modele, bez ključa.
2. Pritisnite „Testiraj” za provjeru modela ili „⚡ Testiraj sve aktivne modele” (napomena: svaki test troši jedan poziv iz kvote pružatelja; aplikacija traži potvrdu).
3. Idite na karticu **Dvoboj**, napišite pitanje ili zadatak i pritisnite „Pokreni dvoboj”. „Zaustavi” prekida generiranje.
4. Pročitajte dva odgovora (A i B) i glasajte. Zatim vidite identitet modela i rezultat; „Novi dvoboj” pokreće sljedeći.
5. Kartica **Usporedba**: ručno odaberite dva borca i pritisnite „Usporedi” za izravnu usporedbu bez rezultata.
6. Kartica **Ljestvica**: pogledajte Elo rezultat, broj dvoboja te pobjede/neriješene/poraze; „Resetiraj ljestvicu” je prazni.
7. Sigurnosna kopija: u **Postavke → Vaši podaci** „Izvezi sve (JSON)” sprema modele, ključeve i ljestvicu; „Uvezi” ih ponovno učitava. Izvezena datoteka sadrži API ključeve, čuvajte je na sigurnom.
8. Jezik mijenjate izbornikom u zaglavlju.

## Privatnost i mreža

- **Lokalna pohrana:** svi podaci (modeli, API ključevi, ljestvica, povijest) spremaju se u `localStorage` pod ključem `arena-ff-v1`. API ključevi mogu se čuvati zasebno, samo u `sessionStorage`, iz postavki. Ako `localStorage` nije dostupan, podaci se gube kad se stranica zatvori.
- **Mreža:** aplikacija nema vlastiti poslužitelj i ne šalje telemetriju. Zahtjevi za chat idu izravno iz preglednika pružatelju kojeg konfigurirate (na primjer `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, lokalni poslužitelj `localhost` itd.), s vašim ključem.
- **CDN:** samo ako odaberete mehanizme u pregledniku, moduli se učitavaju iz `vendor/` istog podrijetla (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, bez CDN-a); zatim se preuzimaju biblioteka modela WebLLM (`.wasm`, prikvačeni commit `binary-mlc-llm-libs`, provjereno pomoću SHA-256 SRI) ili `.wasm` ONNX Runtimea (prikvačeni URL jsDelivra, provjereno SHA-256, odbija se pri nepodudaranju) i težine modela (npr. s Hugging Facea, bez prikvačenog hasha).
- **Oblak modeli isključeni su prema zadanim postavkama:** modeli iz kataloga koji ne zahtijevaju ključ (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) dodaju se na popis, ali su **isključeni**; njihovo uključivanje (prekidač u **Postavkama**) zahtijeva izričitu potvrdu i tek tada im dvoboj može poslati upit. Pri prvom pokretanju nakon ove verzije modeli te vrste ostavljeni aktivnima iz prethodne verzije jednom se isključuju. Bez privole aktivni su samo demonstracijski (izvan mreže) modeli.
- **API ključevi:** prema zadanim postavkama čuvaju se kao običan tekst u `localStorage` (`arena-ff-v1`); s opcijom „samo sesija” (Postavke → Vaši podaci) čuvaju se samo u `sessionStorage` (`arena-ff-v1-keys`) i ne zapisuju se na disk, a pri „Izvezi sve” aplikacija pita želite li uključiti ključeve (Odustani = izvoz bez ključeva). Svatko tko ima pristup profilu preglednika ili pokreće skriptu na ovom podrijetlu može ih pročitati.
- Poveznice u katalogu (dokumentacija, konzole za ključeve) otvaraju se samo klikom.
- Demonstracijski modeli ne ostvaruju mrežne pozive.

- **CSP:** stranica ima CSP politiku: skripte samo ugrađene, po SHA-256 hashu (bez `'unsafe-inline'`), plus `'self'` (mehanizmi u pregledniku dolaze iz `vendor/`), veze `https:`/`http:`/`ws:` (osnovne adrese pružatelja konfigurira korisnik pa se ne mogu nabrojiti), bez objekata, `base`/`form` blokirani.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Demonstracijski modeli rade potpuno izvan mreže. Oblak pružateljima, uvozu mehanizama WebLLM/Transformers.js i sinkronizaciji kataloga potreban je internet; Ollama ili drugi lokalni poslužitelj radi preko lokalne mreže, ako poslužitelj prihvaća pozive iz preglednika (CORS).

## Šifriranje API ključeva lozinkom (od 2.1.0, izborno)

U **Postavke → Vaši podaci** nalazi se kartica „Zaštita lozinkom”. **Prema zadanim postavkama isključena**: ključevi rade kao i prije (običan `localStorage` ili `sessionStorage` s opcijom „samo sesija”).

- Kad je uključite, ključevi svih modela šifriraju se algoritmom **AES-256-GCM**, ključem izvedenim iz vaše lozinke pomoću **PBKDF2-SHA256, 600.000 iteracija i nasumične soli od 16 bajtova**, i pohranjuju kao jedna omotnica u `arena-ff-v1-vault`. `arena-ff-v1` tada ne sadrži ključeve, a kopija u `sessionStorage` uklanja se. Stare kopije zamjenjuju se tek nakon što je omotnica uspješno pročitana i dešifrirana (migracija bez gubitka). „Isključi zaštitu” vraća ključeve nakon što potvrdite lozinku.
- Aplikacija traži lozinku pri otvaranju (dijalog možete odbaciti i otključati kasnije iz postavki). Otključani ključevi žive samo u memoriji; „Zaključaj sada” ih odbacuje. „Izbriši sve podatke” uklanja i trezor. Nešifrirana sigurnosna kopija kompleta nikada ne sadrži trezor.
- **Iskrena ograničenja:** komponenta je mala i **nije prošla reviziju treće strane**; lozinka se ne može povratiti (ako je zaboravite, ponovno unesite ključeve); ne štiti od zlonamjerne skripte ili proširenja koje radi na stranici dok su ključevi otključani; kratka lozinka može se pogoditi izvan mreže. Ako pri izvozu označite „Uključi API ključeve”, ključevi napuštaju trezor u čitljivom tekstu u toj datoteci: vaš izbor i vaša odgovornost. Tekst kartice postoji na rumunjskom i engleskom (ostali jezici koriste engleski).
- Testovi: `node tests/keyvault-core.test.mjs` i `node tests/keyvault-ui.test.mjs`.
- Jezici: kartica i dijalozi dostupni su na svih 8 jezika sučelja (RO i EN pisani ručno; FR/IT/ES/PT/DE/HU **strojni su prijevodi, neprovjereni od izvornih govornika**). Test: `node tests/keyvault-i18n.test.mjs`.

## Demonstracijski skupovi upita na rumunjskom (od 2.1.0)

Na kartici **Evaluacija** „Dodaj demonstracijske skupove (RO)” kopira u vaš popis tri skupa s fiksnim ID-ovima (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) kako bi različiti ljudi (ili vi, na različite datume) mogli uspoređivati modele na **istim upitima**:

| ID | Sadržaj (po 10 upita, svaki s kategorijom) |
|---|---|
| `demo-ro-1` | Znanje i zaključivanje: zemljopis, povijest, znanost, logika, matematika, kultura, zdravlje, neizvjesnost (pitanje-zamka), etika, pretvorba jedinica |
| `demo-ro-2` | Pisanje i rumunjski jezik: ispravak, sažetak, e-pošta, stih, prijevod, ton, gramatika, poslovica, naslovi, ograničenje |
| `demo-ro-3` | Kôd, podaci i upute: Python, SQL, regex, strogi JSON, numerirani koraci, aritmetika, vjerojatnost, otklanjanje pogrešaka, sigurnost |

**Ovo su demonstracijski skupovi**: kratki, pisani ručno, nisu statistički validiran benchmark. Kopiraju se pa ih možete uređivati ili brisati; gumb „Izvezi izvješće (JSON)” na kartici Evaluacija bilježi skup i rezultate. Za ponovljivost zadržite iste verzije modela, iste skupove i, gdje pružatelj to dopušta, istu temperaturu: aplikacija ne kontrolira nasumičnost modela.

## Nove značajke (v1.1.0)

- **Čitanje odgovora naglas** (gumbi „Slušaj A” / „Slušaj B” / „Zaustavi”, ispod dvoboja i ispod usporedbe; FFF.tts): koristi sistemski glas, a tekst ne napušta preglednik. Ako preglednik nema sintetizator, pojavljuje se poruka, a ne pogreška.
- **Izvoz dvoboja / usporedbe u Markdown** („Izvezi (.md)”): pitanje i dva odgovora. Prije glasanja dvoboj ostaje slijep: datoteka ne sadrži nazive modela i to navodi; nakon glasanja nazivi su uključeni.
- **Oznaka transparentnosti i kopija `.fff.json`** (zajednički komplet: core, label, bundle, tts): kliknite na `v 1.1.0 · 2026-10-14`. **Napomena:** kopija sadrži i API ključeve spremljene u `localStorage`; koristite „Šifriraj lozinkom” ili postojeću opciju „Čuvaj API ključeve samo u sesiji”.
- Ispravljeno: kontrast crvene boje negativnog rezultata u zaglavljima panela (axe-core color-contrast).
- Novi tekstovi su na ro, en, fr, it, es, pt, hu, de; prijevodi fr/it/es/pt/hu/de automatski su i neprovjereni od izvornih govornika (postojeće sučelje ostaje ro/en/fr).
- Testovi: `tests/fff-r8.test.mjs` (mreža blokirana, 1280 i 360 px, axe 0 povreda, dvoboj s demonstracijskim modelima).

## Povijest / Dnevnik promjena

### 1.3.9 — 2026-10-23

- Pristupačnost: na zaslonima osjetljivim na dodir (`pointer:coarse`) gumbi jezika, kartica, prijedloga, mini i chip gumbi, izbornici i polja za pretraživanje imaju najmanje 44 px; prekidači modela dobivaju površinu dodira od 44 px. Bez promjene na računalu.

### 1.3.6 — 2026-10-22
- Mehanizmi u pregledniku više ne ovise o CDN-u: WebLLM 0.2.84 i Transformers.js 4.2.0 (s učitavačima ONNX Runtimea) nalaze se u `vendor/`. Biblioteke modela WebLLM (`.wasm`) dolaze iz prikvačenog commita `binary-mlc-llm-libs` i provjeravaju se pomoću SHA-256 SRI; `.wasm` ONNX Runtimea provjerava se SHA-256 prije uporabe (odbija se pri nepodudaranju). CSP uklanja `esm.run` i `cdn.jsdelivr.net` iz `script-src`.
- Stranica više nije jedna datoteka kad koristite te mehanizme (mehanizmi su u `vendor/`, +6,4 MB). Novi `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: površine dodira i najmanja veličina teksta

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga

### 1.3.2 — 2026-10-22
- Napomena o privatnosti oblak modela (Postavke i Dvoboj) sada se prikazuje samo na trenutačnom jeziku sučelja umjesto dvojezičnog teksta rumunjski · engleski, prevedena na fr, it, es, pt, de i hu.

### 1.3.1 — 2026-10-22
- Katalog pružatelja u postavkama (nazivi skupina, bilješke po pružatelju, oznake modela, opcije pružatelja i kodovi pogrešaka) sada je preveden na svih osam jezika umjesto da ostane na rumunjskom.

### 1.2.0 — 2026-10-18
- Sigurnost: izvoz iz postavki VIŠE NE uključuje API ključeve osim ako označite „Uključi API ključeve…” i potvrdite; nešifrirana sigurnosna kopija iz kompleta (1.1.0) prazni ključeve (ona šifrirana lozinkom ih zadržava). Vraćanje nešifrirane kopije više ne vraća ključeve: ponovno se unose ručno.

### 1.1.0 — 2026-10-14
- Novo: čitanje odgovora naglas, izvoz dvoboja/usporedbe u Markdown, oznaka transparentnosti i kopija `.fff.json` (zajednički komplet); ispravljen kontrast.

### 12. listopada 2026. (v1.0.0)
- 1.3.3 — 2026-10-22: Šest poziva window.confirm (reset, brisanje modela, privola za oblak, izvoz ključeva, brisanje podataka, skupni test) zamijenjeno je dijalozima na stranici; poruka o uvozu nevažećeg JSON-a prevedena je; najmanja veličina teksta 12 px.

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći unos)
- Sučelje na francuskom (≈110 tekstova, uključujući demonstracijske borce i bilješku kataloga), uz rumunjski i engleski.
- Ispravljeno: tekst prethodne obavijesti (toast) ostajao je u području `aria-live` nakon što nestane; spremanje modela bez naziva sada prikazuje poruku i označava polje `aria-invalid` (prije se nije događalo ništa vidljivo).

### 11. listopada 2026. (drugi unos)
- Sigurnost: CSP sa `script-src` po hashu (bez `'unsafe-inline'`); opcija „API ključevi samo u sesiji”.
- Tipkovnički prečaci za glasanje i pokretanje, CSV izvoz ljestvice; novi tekstovi na rumunjskom i engleskom.

### 11. listopada 2026.
- Pristupačnost: dodan naslov `h1`, izbornik jezika kao označena <nav> (axe: 0 povreda).
- Demonstracijski odgovori sada nose vidljivu napomenu da su generirani iz predloška stila, a ne od pravog modela.
- AI katalog: bilješka u aplikaciji (RO/EN) navodi da je zadnja provjera bila 29. srpnja 2026. i da nije ponovno provjeravana 11. listopada 2026.
- Dodan CSP (skripte samo ugrađene + esm.run/cdn.jsdelivr.net; bez objekata).

## Licencija

MIT za kôd i strukturu aplikacije — pogledajte datoteku `LICENSE`. Sve knjižnice trećih strana uključene u datoteku zadržavaju vlastite licencije.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Sažetak

ARENA je aplikacija u jednoj HTML datoteci za slijepe dvoboje jedan na jedan između AI modela s lokalnom Elo ljestvicom. Modeli mogu biti oblak API-ji (vaš vlastiti ključ), lokalni poslužitelji (npr. Ollama) ili mehanizmi u pregledniku; demonstracijski modeli rade izvan mreže. Podaci ostaju u localStorage (`arena-ff-v1`); zahtjevi idu izravno iz preglednika pružatelju kojeg konfigurirate. Sučelje na 8 jezika. Licencija: MIT (pogledajte LICENSE).

Revizija: 2026-10-10 (drugi krug: 2026-10-11, oblak modeli isključeni prema zadanim postavkama, izvoz s ključevima/bez njih) — provjereni su kôd (mrežni zahtjevi, sanitizacija uvezenog stanja, prikaz odgovora putem textContent), pristupačnost (axe: kontrast ispravljen) i rad (dvoboj s demonstracijskim modelima, kartice). Mehanizmi u pregledniku (WebLLM/Transformers.js) izborni su i učitavaju se iz `vendor/` samo na zahtjev.
