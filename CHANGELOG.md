# Jurnal de modificări

## 2.5.0 — 2027-01-02

Protecția cu parolă a cheilor API exista din 2.1.0 (seif AES-256-GCM, cheie derivată cu PBKDF2-SHA256, 600 000 de iterații, sare de 16 octeți, IV de 12 octeți la fiecare scriere). Versiunea aceasta completează ce lipsea:

- **Schimbarea parolei**: se cere parola actuală, apoi cea nouă (cu confirmare); seiful e recriptat cu sare și cheie noi, plicul nou e verificat prin decriptare și abia apoi îl înlocuiește pe cel vechi. Cu parola veche greșită nu se modifică nimic.
- **„Am uitat parola”**: spune clar că nu există recuperare și, după confirmare, șterge seiful și toate cheile API; modelele, clasamentul și istoricul duelurilor rămân.
- **Parola se cere înaintea primului apel către un furnizor din rețea** când seiful e blocat (duel, comparație, seturi, test), într-o singură fereastră și pentru apeluri simultane. „Anulează” lasă apelul să plece fără chei (modelele fără cheie merg mai departe). Modelele demonstrative, cele din browser și cele locale (Ollama, localhost) nu cer niciodată parola.
- **Pagini fără `crypto.subtle`** (http simplu): „Activează protecția” e dezactivat, cu explicație în card, în loc de o eroare la apăsare.
- **Istoricul („mașina timpului”) și sincronizarea kitului nu mai poartă chei API**, în niciun mod. Până acum, fără parolă și fără „numai sesiune”, starea intra în instantaneele din IndexedDB și în sincronizare cu tot cu chei în clar, iar instantaneele făcute înainte de activarea seifului le păstrau. Acum starea pleacă spre ele fără chei; instantaneele vechi sunt rescrise fără chei la pornire și la activare; la schimbarea parolei, la dezactivare și la ștergerea seifului dispar din istoric și plicurile vechi. În modul fără parolă, restaurarea din istoric, sincronizarea și copia necriptată păstrează cheile de pe dispozitiv (doar pentru aceeași destinație).
- Textul cardului nu mai spune că, fără parolă, cheile ar fi „obscurizate”: sunt text simplu. Limita e rescrisă în cele 8 limbi (fr/it/es/pt/de/hu: traduceri automate, neverificate de vorbitori nativi).
- Test nou: `tests/keyvault-flow.test.mjs` (79 de verificări), cu un vector PBKDF2 + AES-GCM produs independent în Python (`hashlib` și `cryptography`) și cu plicurile aplicației deschise independent de OpenSSL din Node.

Limite: protecția acoperă datele stocate (stocarea browserului, copii, istoric), nu un script rău-intenționat sau o extensie din pagină și nici un calculator compromis cât timp seiful e deblocat, când cheile sunt în memorie. Parola uitată înseamnă chei pierdute. Ștergerea și rescrierea din browser nu garantează suprascrierea fizică pe disc. Cu seiful blocat aplicația nu știe ce modele au cheie, deci întreabă parola la orice model din rețea. O cheie introdusă cât timp seiful e blocat stă doar în memorie până la deblocare. Fișierele exportate mai demult (exportul cu „Include cheile API”, copii necriptate vechi) nu sunt atinse. Sincronizarea reală între două dispozitive nu a fost rulată: s-a verificat doar că sursa ei de date nu mai conține chei. Componenta nu a fost auditată de un terț; verificat doar în Chromium.

## 2.4.3 — 2026-12-27

- Import cu confirmare care păstrează cheile; copia necriptată nu mai golește seiful
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.2 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.1 — 2026-12-26

- Nucleul AI comun (fff-ai) este acum scris direct în ES2017 și înlocuiește varianta coborâtă automat care era în pagină. Răspunsul curge la fel, bucată cu bucată, iar anularea și erorile se tratează identic.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.5 — 2026-12-13

- Securitate: cheile din sesiune și din seif se reatașează doar modelului cu aceeași destinație (un fișier importat nu mai poate redirecționa cheia); SEO: canonical, Open Graph, JSON-LD, robots.txt, sitemap.xml.

## 2.3.3 — 2026-11-19

- Cu stocarea blocată în browser (cookie-uri și date de site interzise, WebView fără stocare), aplicația pornește acum: kitul 1.8.1 pune în loc o stocare în memorie, valabilă până la închiderea paginii; înainte, ecranul rămânea aproape gol cu eroarea „S is not defined” (verificat pe pagina încărcată cu `localStorage` care aruncă `SecurityError`: aceeași cantitate de conținut ca în modul normal, fără erori)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.15 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.10 — 2026-11-08

- Clasament: scorurile cu mai puțin de 30 de dueluri sunt marcate «provizoriu*», plus notă că cererile folosesc setările implicite ale furnizorului (8 limbi).

## 2.2.7 — 2026-11-03

Etapa 9: versiunea API Anthropic (anthropic-version 2026-10-21, verificată în documentația oficială la 2026-11-03) și modelele vin dintr-un singur loc, nucleul AI comun (FFF.ai); temperature/top_p/top_k nu se mai trimit niciodată (eliminate în 2026-10-21); modele retrase înlocuite.

## 2.2.6 — 2026-11-03

Nucleu AI comun (FFF.ai): transportul către Anthropic, OpenAI-compatibil și Google trece prin același modul (cerere, SSE, anulare, erori), cu cheile din seiful aplicației; interfața, limbile și textele de eroare rămân ale aplicației.

## 2.2.5 — 2026-11-03

Accesibilitate: meniul „Trimite către…” / „Primește…” stă într-un reper ARIA (regula axe «region»); secțiunea seifului folosește h2. Cod comun din hub.

## 2.2.4 — 2026-11-03

Seif comun de chei API (plic keys/vault): cheile se pot importa din VaultCrypt prin fișier, clipboard, cod QR sau altă filă (nu prin link); parola se cere la import, cheile nu se scriu în clar în localStorage. Cod comun din hub: tools/fff-envelope.js și tools/fff-seif.js (injectat).

## 2.2.3 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.3 — 2026-11-02

### Surse actualizate (runda 2, verificat la 2026-11-02)
- Numărătoarea din text: „181 AI-uri / 68 provideri” -> 176 modele / 65 provideri (numărate din catalogul din cod), în cele 8 limbi și în README-uri.
- Nota Cerebras: „Free tier, ~1M tokeni/zi” nu mai este confirmată; cerebras.ai/pricing menționează un credit promoțional unic de 5 $ (metodă de plată necesară, expiră în 30 de zile).

## 2.2.2 — 2026-11-02

### Surse actualizate (catalogul de provideri, verificat parțial la 2026-11-02)
- **GitHub Models eliminat din catalog:** serviciul a fost retras pe 30 iulie 2026 (docs.github.com, „costs for GitHub Models”). Intrările deja salvate de utilizatori nu se șterg.
- **Anthropic:** adăugate `claude-fable-5-1`, `claude-opus-5-5`, `claude-haiku-5-5` (platform.claude.com, „Models overview”); modelele 4.x rămân (încă active).
- **OpenAI:** adăugate `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6.1-terra`, `gpt-6-luna`; scoase `gpt-5-mini` și `gpt-5-nano` (închidere 2026-12-11, developers.openai.com/api/docs/deprecations); `gpt-5.1` rămâne (până la 2027-04-01).
- **Groq:** scoase `llama-3.3-70b-versatile` și `llama-3.1-8b-instant` (închise 2026-08-16), `groq/compound` și `groq/compound-mini` (închise 2026-09-21); `qwen/qwen3.6-27b` înlocuit cu `qwen/qwen3.8-27b` (console.groq.com/docs/deprecations).
- **Cerebras:** scoase `zai-glm-4.7` (retras 2026-08-26) și `gemma-4-31b` (scos din Shared Inference 2026-09-03); adăugat `qwen-3.8-27b`.
- **Google AI Studio:** adăugat `gemini-3.8-flash` (nivel gratuit, ai.google.dev/pricing).
- Verificat fără modificare: limitele OpenRouter (20 cereri/min, 50/zi, 1000/zi după 10$) și limita Cohere trial (20/min, 1000/lună).
- Neverificat (rămâne neschimbat): restul providerilor și limitele lor gratuite; numărătoarea „181 AI-uri / 68 provideri la 29 iulie 2026” din text nu a fost recalculată.

## 2.2.1 — 2026-10-31

### Securitate
- **CSP strâns:** `connect-src` nu mai permite `ws:`/`wss:` și `img-src` nu mai permite `https:`. Aplicația nu folosește WebSocket, EventSource sau imagini la distanță, deci funcționalitatea nu se schimbă; scade suprafața de exfiltrare dacă o pagină ar fi compromisă.
- Rămâne `connect-src https: http:` intenționat: endpoint-urile proprii și serverele din rețeaua locală (adrese care nu pot fi listate în CSP) trebuie să funcționeze. Compromisul e documentat; o listă albă strictă ar rupe această funcție.
- `app.json`/`fff-info`/`sw.js` regenerate cu fff-kit (`release`), `check` strict trece, testele `keyvault-core` și `eval-sets` trec.

### Interfață
- Selectorul de limbă (8 butoane de 44 px pe ecrane tactile) trece pe mai multe rânduri sub 640 px; înainte pagina avea 10 px de scroll orizontal la 360 px.

## 2.2.0 — 2026-10-27

### Adăugat
- **Traduceri pentru componenta de protecție cu parolă** (cardul și dialogurile de creare/deblocare/confirmare, inclusiv avertismentul „neauditat”) în **fr, it, es, pt, de, hu** — traduceri automate, neverificate de vorbitori nativi. Până acum aceste limbi cădeau pe engleză. Doar textele din `KeyVault UI`; **logica criptografică nu s-a modificat** (nucleul `KeyVault 1.0.0` este identic octet cu octet).
- Test nou: `tests/keyvault-i18n.test.mjs` (fără chei netraduse, avertismentul numește AES-256-GCM și iterațiile, textul diferă de engleză, 0 cereri de rețea).
- `sizeBytes`/`sha256` din `app.json` și `fff-info` regenerate cu uneltele fff-kit (`fixcsp`, `info`, `check --lax`).

### Neimplementat
- README-urile în fr/it/es/pt/de/hu au doar versiunea actualizată.
- Fără audit extern al componentei: rămâne marcată „neauditată”.

## 2.1.0 — 2026-10-27

Recenzie 2026-10-27.

### Adăugat
- Criptare opțională cu parolă a cheilor API (WebCrypto AES-256-GCM + PBKDF2-SHA256, 600 000 de iterații, sare aleatoare), în Setări → Datele tale. Implicit oprită; migrare opțională în ambele sensuri, fără pierderea cheilor existente. Componentă neauditată de un terț (avertisment în aplicație și în README). „Șterge toate datele” șterge și seiful.
- Trei seturi demonstrative de câte 10 prompturi în română (`demo-ro-1..3`, v1) pentru comparații repetabile, adăugabile din fila Evaluare; etichetate ca demonstrative, nu benchmark validat.
- Teste noi: `tests/keyvault-core.test.mjs`, `tests/keyvault-ui.test.mjs` (include și seturile demonstrative).
- Linii „Stare” și „Offline” în README și metadate (`app-status`, `app-offline`).

### Modificat
- Hash-urile CSP ale scripturilor inline au fost recalculate. Textele noi ale butonului/notei de seturi sunt în toate cele 8 limbi (traducerile automate nu sunt verificate nativ).

### Neschimbat
- Nimic șters; fără dependențe noi, fără gazde noi în CSP. Elo local și dueluri oarbe, neatinse.

Istoricul anterior (până la 2.0.0, 2026-10-26) este în secțiunea „Istoric / Changelog” din README.md.
