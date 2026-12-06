# Arena sen limoj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Lasta ĝisdatigo:** 2026-11-22

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stato:** stabila (2.2.0). La nedeviga pasvorta ĉifrado de API-ŝlosiloj kaj la demonstraj promptaroj estas novaj; la ĉifrado **ne estis kontrolita de tria partio**.

**Senrete:** parte. La interfaco ŝargiĝas senrete post la unua vizito, kaj la demonstraj modeloj kaj la motoroj en la retumilo funkcias sen reto; nubaj modeloj kaj lokaj serviloj bezonas konekton.

Blindaj dueloj inter AI-modeloj, kun loka Elo-rangotabelo — en unu sola HTML-dosiero.

**Vivanta aplikaĵo:** https://chiuta.github.io/ARENA/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

ARENA estas unudosiera aplikaĵo (`index.html`, pura JavaScript) en kiu vi komparas du lingvomodelojn sen scii kiu estas kiu: vi sendas la saman prompton al du anonimaj „batalantoj“, voĉdonas por la pli bona respondo, kaj poste la aplikaĵo montras al vi kiuj ili estis kaj ĝisdatigas Elo-rangotabelon. La modeloj povas esti nubaj servoj (kun via API-ŝlosilo), lokaj serviloj aŭ motoroj en la retumilo; ekzistas ankaŭ demonstraj modeloj kiuj funkcias sen ajna ŝlosilo.

## Funkcioj

- **Taksado (2.0):** promptaroj (unu linio = unu prompto, laŭvole `kategorio | prompto`), sinsekvaj seancoj de blindaj dueloj, Elo-rangotabelo laŭ kategorio (rekalkulita el la historio) kaj elportebla JSON-raporto (sen API-ŝlosiloj, sen tekstoj de promptoj). Ĉio loke.
- Kvar langetoj: **Duelo**, **Komparo**, **Rangotabelo**, **Agordoj**.
- Blinda duelo: butonoj „A estas pli bona“, „B estas pli bona“, „Egale“, „Ambaŭ malbonaj“; post la voĉdono la modeloj malkaŝiĝas.
- Komparo: vi mem elektas la du batalantojn, sen voĉdono kaj sen Elo.
- Loka Elo-rangotabelo (komencas je 1000, K=32; egaleco kaj „ambaŭ malbonaj“ kalkuliĝas kiel remizo), kun butono „Rekomencigi la rangotabelon“.
- Agordoj: aldoni/redakti/forigi modelojn (nomo, provizanto, modela ID, Base URL, API-ŝlosilo), butono „Testi“, „Testi ĉiujn aktivajn modelojn“.
- Specoj de provizantoj: kongrua kun OpenAI, Anthropic, Ollama (loka), Pollinations (nedeviga ŝlosilo), WebLLM (WebGPU), AI enkonstruita en la retumilo (Gemini Nano), Transformers.js, kaj demonstraj modeloj.
- Katalogo de integrigeblaj AI-oj (datita je la 29-a de julio 2026, 176 eroj, 65 provizantoj, kalkulitaj el la katalogo en la kodo la 2-an de novembro 2026; la katalogaj datumoj datitaj je la 29-a de julio 2026), kun filtriloj, „+ Aldoni ĉiujn“ kaj „⟳“ por sinkronigi la liston de modeloj el la provizanto.
- „Elporti ĉion (JSON)“, „Enporti“, „Forigi ĉion“.
- Klavaraj ŝparvojoj: `1` / `2` / `3` / `4` voĉdonas (A, B, egale, ambaŭ malbonaj) kiam vi ne estas en tekstokampo; `Ctrl`/`Cmd`+`Enter` en la tekstokampo startigas la duelon aŭ la komparon.
- „Elporti rangotabelon (CSV)“ (en la langeto Rangotabelo): loke generita dosiero; nomoj kiuj komenciĝas per `=`, `+`, `-`, `@` estas neŭtraligitaj.
- Opcio en la Agordoj: „Konservi API-ŝlosilojn nur en la seanco“ — la ŝlosiloj ne plu estas skribataj en `localStorage` (ili restas en `sessionStorage` kaj malaperas kiam la langeto fermiĝas).
- Interfaco en 8 lingvoj (elektilo RO / EN / FR / IT / ES / PT / DE / HU en la kapo; la demonstraj batalantoj respondas en la elektita lingvo; la notoj laŭ grupoj en la AI-katalogo restas en la rumana).

## Uzgvidilo

1. Malfermu la langeton **Agordoj** kaj aldonu almenaŭ du aktivajn batalantojn: premu „+ Aldoni modelon“, plenigu la provizanton, la modelan ID, la Base URL kaj la API-ŝlosilon, poste „Konservi“. Vi povas uzi ankaŭ la demonstrajn modelojn, sen ŝlosilo.
2. Premu „Testi“ por kontroli modelon aŭ „⚡ Testi ĉiujn aktivajn modelojn“ (atentu: ĉiu testo konsumas unu alvokon el la kvoto de la provizanto; la aplikaĵo petas konfirmon).
3. Iru al la langeto **Duelo**, skribu la demandon aŭ taskon kaj premu „Komenci duelon“. „Halti“ interrompas la generadon.
4. Legu la du respondojn (A kaj B) kaj voĉdonu. Poste vi vidas la identecon de la modeloj kaj la rezulton; „Nova duelo“ startigas alian.
5. La langeto **Komparo**: elektu du batalantojn mane kaj premu „Kompari“ por rekta komparo sen poentoj.
6. La langeto **Rangotabelo**: vidu la Elo-poentaron, la nombron de dueloj kaj venkojn/remizojn/malvenkojn; „Rekomencigi la rangotabelon“ malplenigas ĝin.
7. Rezerva kopio: en **Agordoj → Viaj datumoj**, „Elporti ĉion (JSON)“ konservas modelojn, ŝlosilojn kaj rangotabelon; „Enporti“ remetas ilin. La elportita dosiero enhavas la API-ŝlosilojn, gardu ĝin sekure.
8. Ŝanĝu la lingvon per la elektilo en la kapo.

## Privateco kaj reto

- **Loka konservado:** ĉiuj datumoj (modeloj, API-ŝlosiloj, rangotabelo, historio) estas konservitaj en `localStorage` sub la ŝlosilo `arena-ff-v1`. La API-ŝlosiloj povas esti konservitaj aparte, nur en `sessionStorage`, el la Agordoj. Se `localStorage` ne disponeblas, la datumoj perdiĝas kiam la paĝo fermiĝas.
- **Reto:** la aplikaĵo havas neniun propran servilon kaj sendas neniun telemetrion. Babilaj petoj iras rekte el la retumilo al la provizanto kiun vi agordas (ekzemple `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, loka servilo `localhost`, ktp.), kun via ŝlosilo.
- **CDN:** nur se vi elektas la motorojn en la retumilo, la moduloj ŝargiĝas el `vendor/` de la sama origino (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, sen CDN); poste elŝutiĝas la modelbiblioteko de WebLLM (`.wasm`, fiksita commit de `binary-mlc-llm-libs`, kontrolita per SHA-256 SRI) aŭ la `.wasm` de ONNX Runtime (fiksita URL de jsDelivr, kontrolita per SHA-256, rifuzita ĉe malakordo) kaj la pezoj de la modelo (ekz. el Hugging Face, sen fiksita haketo).
- **Nubaj modeloj malŝaltitaj implicite:** la katalogaj modeloj kiuj ne bezonas ŝlosilon (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) estas aldonitaj al la listo sed **malŝaltitaj**; ilia ŝaltado (ŝaltilo en la **Agordoj**) postulas eksplicitan konfirmon, kaj nur tiam duelo povas sendi al ili la prompton. Ĉe la unua startigo post tiu ĉi versio, modeloj de tiu speco lasitaj aktivaj de pli frua versio estas malŝaltitaj unufoje. Sen konsento, nur la demonstraj (senretaj) modeloj estas aktivaj.
- **API-ŝlosiloj:** implicite ili estas konservitaj kiel klara teksto en `localStorage` (`arena-ff-v1`); kun la opcio „nur seanco“ (Agordoj → Viaj datumoj) ili estas konservitaj nur en `sessionStorage` (`arena-ff-v1-keys`) kaj ne estas skribitaj al disko, kaj ĉe „Elporti ĉion“ la aplikaĵo demandas ĉu vi volas inkluzivi la ŝlosilojn (Nuligi = elporto sen ŝlosiloj). Ĉiu kun aliro al la profilo de la retumilo aŭ kun skripto funkcianta en tiu ĉi origino povas legi ilin.
- La ligiloj en la katalogo (dokumentaro, ŝlosilkonzoloj) malfermiĝas nur per klako.
- La demonstraj modeloj faras neniujn retajn alvokojn.

- **CSP:** la paĝo havas CSP-politikon: skriptoj nur inline, per SHA-256-haketo (sen `'unsafe-inline'`), plus `'self'` (la motoroj en la retumilo venas el `vendor/`), konektoj `https:`/`http:`/`ws:` (la bazaj adresoj de la provizantoj estas agordataj de la uzanto, do ili ne povas esti listigitaj), sen objektoj, `base`/`form` blokitaj.

## Lanĉo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La demonstraj modeloj funkcias plene senrete. La nubaj provizantoj, la enporto de la motoroj WebLLM/Transformers.js kaj la sinkronigo de la katalogo bezonas interreton; Ollama aŭ alia loka servilo funkcias tra la loka reto, se la servilo akceptas alvokojn el la retumilo (CORS).

## Pasvorta ĉifrado de API-ŝlosiloj (ekde 2.1.0, nedeviga)

En **Agordoj → Viaj datumoj** troviĝas karto „Pasvorta protekto“. **Implicite malŝaltita**: la ŝlosiloj funkcias kiel antaŭe (simpla `localStorage`, aŭ `sessionStorage` kun la opcio „nur seanco“).

- Kiam vi ŝaltas ĝin, la ŝlosiloj de ĉiuj modeloj estas ĉifritaj per **AES-256-GCM**, kun ŝlosilo derivita el via pasvorto per **PBKDF2-SHA256, 600 000 iteracioj kaj hazarda 16-bajta salo**, kaj konservitaj kiel unu koverto en `arena-ff-v1-vault`. Tiam `arena-ff-v1` enhavas neniujn ŝlosilojn kaj la kopio en `sessionStorage` estas forigita. La malnovaj kopioj estas anstataŭigitaj nur post kiam la koverto estis relegita kaj sukcese malĉifrita (migrado sen perdo). „Malŝalti protekton“ remetas la ŝlosilojn post kiam vi konfirmas la pasvorton.
- La aplikaĵo petas la pasvorton ĉe malfermo (vi povas fermi la dialogon kaj malŝlosi poste el la Agordoj). Malŝlositaj ŝlosiloj vivas nur en memoro; „Ŝlosi nun“ forĵetas ilin. „Forigi ĉiujn datumojn“ forigas ankaŭ la trezorejon. La neĉifrita rezerva kopio de la kompleto neniam enhavas la trezorejon.
- **Honestaj limoj:** la komponanto estas malgranda kaj **ne estis kontrolita de tria partio**; la pasvorto ne povas esti rekuperita (se vi forgesas ĝin, enigu la ŝlosilojn denove); ĝi ne protektas kontraŭ malica skripto aŭ aldonaĵo funkcianta en la paĝo dum la ŝlosiloj estas malŝlositaj; mallonga pasvorto povas esti divenebla senrete. Se vi markas „Inkluzivi API-ŝlosilojn“ en la elporto, la ŝlosiloj eliras el la trezorejo en klara teksto en tiu dosiero: via elekto kaj via respondeco. La teksto de la karto ekzistas en la rumana kaj la angla (aliaj lingvoj revenas al la angla).
- Testoj: `node tests/keyvault-core.test.mjs` kaj `node tests/keyvault-ui.test.mjs`.
- Lingvoj: la karto kaj la dialogoj disponeblas en ĉiuj 8 interfacaj lingvoj (RO kaj EN skribitaj mane; FR/IT/ES/PT/DE/HU estas **maŝintradukoj, ne kontrolitaj de denaskaj parolantoj**). Testo: `node tests/keyvault-i18n.test.mjs`.

## Demonstraj promptaroj en la rumana (ekde 2.1.0)

En la langeto **Taksado**, „Aldoni la demonstrajn promptarojn (RO)“ kopias tri promptarojn kun fiksaj ID-oj (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) en vian liston, por ke malsamaj homoj (aŭ vi, en malsamaj datoj) povu kompari modelojn per la **samaj promptoj**:

| ID | Enhavo (po 10 promptoj, ĉiu kun kategorio) |
|---|---|
| `demo-ro-1` | Scioj kaj rezonado: geografio, historio, scienco, logiko, matematiko, kulturo, sano, necerteco (kaptodemando), etiko, konverto de mezurunuoj |
| `demo-ro-2` | Skribo kaj la rumana lingvo: korekto, resumo, retpoŝto, verso, traduko, tono, gramatiko, proverbo, titoloj, limigo |
| `demo-ro-3` | Kodo, datumoj kaj instrukcioj: Python, SQL, regex, strikta JSON, numeritaj paŝoj, aritmetiko, probableco, erarserĉado, sekureco |

**Tiuj estas demonstraj promptaroj**: mallongaj, mane skribitaj, ne statistike validigita komparnormo. Ili estas kopiataj, do vi povas redakti aŭ forigi ilin; la butono „Elporti raporton (JSON)“ de la langeto Taksado registras la promptaron kaj la rezultojn. Por ripeteblo konservu la samajn modelversiojn, la samajn promptarojn kaj, kie la provizanto permesas, la saman temperaturon: la aplikaĵo ne regas la hazardon de la modeloj.

## Novaj funkcioj (v1.1.0)

- **Laŭtlegado de la respondoj** (butonoj „Aŭskulti A“ / „Aŭskulti B“ / „Halti“, sub la duelo kaj sub la komparo; FFF.tts): ĝi uzas la sisteman voĉon, kaj la teksto ne forlasas la retumilon. Se la retumilo ne havas sintezilon, aperas mesaĝo, ne eraro.
- **Elporto de la duelo / komparo kiel Markdown** („Elporti (.md)“): la demando kaj la du respondoj. Antaŭ la voĉdono la duelo restas blinda: la dosiero ne enhavas la modelnomojn kaj tion diras; post la voĉdono la nomoj estas inkluzivitaj.
- **Travidebla etikedo kaj kopio `.fff.json`** (komuna kompleto: core, label, bundle, tts): klaku sur `v 1.1.0 · 2026-10-14`. **Noto:** la kopio enhavas ankaŭ la API-ŝlosilojn konservitajn en `localStorage`; uzu „Ĉifri per pasvorto“ aŭ la ekzistantan opcion „Konservi API-ŝlosilojn nur en la seanco“.
- Riparite: la kontrasto de la ruĝa koloro de la negativa poentaro en la kapoj de la paneloj (axe-core color-contrast).
- La novaj tekstoj estas en ro, en, fr, it, es, pt, hu, de; la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj (la ekzistanta interfaco restas ro/en/fr).
- Testoj: `tests/fff-r8.test.mjs` (reto blokita, 1280 kaj 360 px, axe 0 malobservoj, duelo kun demonstraj modeloj).

## Historio / Ŝanĝprotokolo

### 1.3.9 — 2026-10-23

- Alirebleco: sur tuŝekranoj (`pointer:coarse`) la butonoj de lingvo, langetoj, sugestoj, mini kaj chip, la elektiloj kaj serĉokampoj estas almenaŭ 44 px; la modelaj ŝaltiloj ricevas 44 px tuŝzonon. Neniu ŝanĝo sur labortablo.

### 1.3.6 — 2026-10-22
- La motoroj en la retumilo ne plu dependas de CDN: WebLLM 0.2.84 kaj Transformers.js 4.2.0 (kun la ŝargiloj de ONNX Runtime) estas en `vendor/`. La modelbibliotekoj de WebLLM (`.wasm`) venas el fiksita commit de `binary-mlc-llm-libs` kaj estas kontrolitaj per SHA-256 SRI; la `.wasm` de ONNX Runtime estas kontrolita per SHA-256 antaŭ uzo (rifuzita ĉe malakordo). La CSP forigas `esm.run` kaj `cdn.jsdelivr.net` el `script-src`.
- La paĝo ne plu estas unu dosiero kiam vi uzas tiujn motorojn (la motoroj estas en `vendor/`, +6,4 MB). Nova `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.3.2 — 2026-10-22
- La privatecnoto pri nubaj modeloj (Agordoj kaj Duelo) nun montriĝas nur en la nuna interfaca lingvo anstataŭ en la dulingva rumana · angla teksto, tradukita al fr, it, es, pt, de kaj hu.

### 1.3.1 — 2026-10-22
- La katalogo de provizantoj en la Agordoj (nomoj de grupoj, notoj pri provizantoj, etikedoj de modeloj, opcioj de provizantoj kaj erarkodoj) nun estas tradukita en ĉiujn ok lingvojn anstataŭ resti en la rumana.

### 1.2.0 — 2026-10-18
- Sekureco: la elporto el la Agordoj NE PLU inkluzivas la API-ŝlosilojn krom se vi markas „Inkluzivi API-ŝlosilojn…“ kaj konfirmas; la neĉifrita rezerva kopio el la kompleto (1.1.0) malplenigas la ŝlosilojn (la pasvorte ĉifrita konservas ilin). Restaŭro de neĉifrita kopio ne plu revenigas la ŝlosilojn: ili estas enigataj mane denove.

### 1.1.0 — 2026-10-14
- Nova: laŭtlegado de la respondoj, elporto de la duelo/komparo al Markdown, travidebla etikedo kaj kopio `.fff.json` (komuna kompleto); kontrasto riparita.

### 12-a de oktobro 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: La ses dialogoj window.confirm (rekomencigo, forigo de modelo, konsento pri nubo, elporto de ŝlosiloj, forigo de datumoj, amasa testo) estas anstataŭigitaj per dialogoj en la paĝo; la mesaĝo pri enporto de nevalida JSON estas tradukita; minimuma teksta grando 12 px.

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo montriĝas en la aplikaĵo

### 11-a de oktobro 2026 (tria enskribo)
- Interfaco en la franca (≈110 tekstoj, inkluzive de la demonstraj batalantoj kaj la noto pri la katalogo), apud la rumana kaj la angla.
- Riparite: la teksto de antaŭa sciigo (toast) restis en la regiono `aria-live` post kiam ĝi malaperis; konservo de modelo sen nomo nun montras mesaĝon kaj markas la kampon `aria-invalid` (antaŭe nenio videbla okazis).

### 11-a de oktobro 2026 (dua enskribo)
- Sekureco: CSP kun `script-src` laŭ haketo (sen `'unsafe-inline'`); la opcio „API-ŝlosiloj nur en la seanco“.
- Klavaraj ŝparvojoj por voĉdoni kaj startigi, CSV-elporto de la rangotabelo; novaj tekstoj en la rumana kaj la angla.

### 11-a de oktobro 2026
- Alirebleco: aldonita titolo `h1`, la lingvoelektilo kiel etikedita <nav> (axe: 0 malobservoj).
- La demonstraj respondoj nun portas videblan noton ke ili estas generitaj el stila ŝablono, ne de vera modelo.
- La AI-katalogo: la noto en la aplikaĵo (RO/EN) deklaras ke la lasta kontrolo estis la 29-an de julio 2026 kaj ke ĝi ne estis rekontrolita la 11-an de oktobro 2026.
- CSP aldonita (skriptoj nur inline + esm.run/cdn.jsdelivr.net; sen objektoj).

## Licenco

MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf.

## Resumo

ARENA estas unudosiera HTML-aplikaĵo por blindaj duopaj dueloj inter AI-modeloj kun loka Elo-rangotabelo. La modeloj povas esti nubaj API-oj (kun via propra ŝlosilo), lokaj serviloj (ekz. Ollama) aŭ motoroj en la retumilo; demonstraj modeloj funkcias senrete. La datumoj restas en localStorage (`arena-ff-v1`); la petoj iras rekte el la retumilo al la provizanto kiun vi agordas. Interfaco en 8 lingvoj. Licenco: MIT (vidu LICENSE).

Revizio: 2026-10-10 (dua raŭndo: 2026-10-11, nubaj modeloj malŝaltitaj implicite, elporto kun/sen ŝlosiloj) — kontrolitaj estis la kodo (retaj petoj, sanigo de la enportita stato, prezentado de la respondoj per textContent), la alirebleco (axe: kontrasto korektita) kaj la funkciado (duelo kun demonstraj modeloj, langetoj). La motoroj en la retumilo (WebLLM/Transformers.js) estas nedevigaj kaj ŝargiĝas el `vendor/` nur laŭpete.
