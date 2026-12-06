# Arena sine finibus

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilis (2.2.0). Cryptographia clavium API per tesseram verbalem, quae eligi potest, et copiae demonstrativae mandatorum novae sunt; cryptographia **a tertia parte non est examinata**.

**Sine rete:** ex parte. Interfacies post primam visitationem sine rete oneratur, et exempla demonstrativa et machinae in navigatro sine rete operantur; exempla nubis et servitores locales nexum requirunt.

Certamina caeca inter exempla AI, cum tabula locali Elo — in uno tantum fasciculo HTML.

**Applicatio viva:** https://chiuta.github.io/ARENA/

![Imago tabulae](screenshot.en.png)

## Quid sit

ARENA est applicatio unius fasciculi (`index.html`, JavaScript merum) in qua duo exempla linguae comparas nesciens utrum sit utrum: idem mandatum duobus «pugnatoribus» anonymis mittis, meliorem responsionem suffragio eligis, deinde applicatio tibi ostendit qui fuerint et tabulam Elo renovat. Exempla esse possunt servitia nubis (cum clave tua API), servitores locales vel machinae in navigatro; sunt etiam exempla demonstrativa quae sine ulla clave operantur.

## Facultates

- **Aestimatio (2.0):** copiae mandatorum (una linea = unum mandatum, ad libitum `categoria | mandatum`), sessiones continuae certaminum caecorum, tabula Elo per categorias (ex historia denuo computata) et relatio JSON exportabilis (sine clavibus API, sine textibus mandatorum). Omnia localiter.
- Quattuor paginae: **Certamen**, **Comparatio**, **Tabula**, **Optiones**.
- Certamen caecum: bullae «A melior est», «B melior est», «Par», «Ambo mali»; post suffragium exempla revelantur.
- Comparatio: duos pugnatores ipse eligis, sine suffragio et sine Elo.
- Tabula Elo localis (incipit a 1000, K=32; par et «ambo mali» pro paritate computantur), cum bulla «Tabulam restituere».
- Optiones: exempla addere/mutare/delere (nomen, praebitor, ID exempli, Base URL, clavis API), bulla «Probare», «Omnia exempla activa probare».
- Genera praebitorum: cum OpenAI congruens, Anthropic, Ollama (locale), Pollinations (clavis ad libitum), WebLLM (WebGPU), AI in navigatro inserta (Gemini Nano), Transformers.js, et exempla demonstrativa.
- Catalogus AI integrabilium (die 29 Iulii 2026 datus, 176 capita, 65 praebitores, ex catalogo in codice die 2 Novembris 2026 numerati; data catalogi die 29 Iulii 2026 data), cum filtris, «+ Omnia addere» et «⟳» ad indicem exemplorum a praebitore synchronizandum.
- «Omnia exportare (JSON)», «Importare», «Omnia delere».
- Compendia claviaturae: `1` / `2` / `3` / `4` suffragium ferunt (A, B, par, ambo mali) cum in campo textus non es; `Ctrl`/`Cmd`+`Enter` in campo textus certamen vel comparationem incipit.
- «Tabulam exportare (CSV)» (in pagina Tabula): fasciculus localiter generatus; nomina quae a `=`, `+`, `-`, `@` incipiunt neutrantur.
- Optio in Optionibus: «Claves API in sessione tantum servare» — claves in `localStorage` non iam scribuntur (in `sessionStorage` manent et, pagina clausa, evanescunt).
- Interfacies in 8 linguis (selector RO / EN / FR / IT / ES / PT / DE / HU in capite; pugnatores demonstrativi in lingua electa respondent; notae per greges in catalogo AI Romanice manent).

## Manuale usoris

1. Aperi paginam **Optiones** et adde saltem duos pugnatores activos: preme «+ Exemplar addere», imple praebitorem, ID exempli, Base URL et clavem API, deinde «Servare». Exemplis demonstrativis, sine clave, uti etiam potes.
2. Preme «Probare» ad exemplar examinandum vel «⚡ Omnia exempla activa probare» (cave: quaeque probatio unam vocationem ex quota praebitoris consumit; applicatio confirmationem petit).
3. Ad paginam **Certamen** i, quaestionem vel mandatum scribe et preme «Certamen incipere». «Siste» generationem interrumpit.
4. Duas responsiones (A et B) lege et suffragium fer. Deinde identitatem exemplorum et exitum vides; «Novum certamen» aliud incipit.
5. Pagina **Comparatio**: duos pugnatores manu elige et preme «Comparare» ad comparationem directam sine puncto.
6. Pagina **Tabula**: vide punctum Elo, numerum certaminum et victorias/paritates/clades; «Tabulam restituere» eam vacuat.
7. Exemplar subsidiarium: in **Optiones → Tua data**, «Omnia exportare (JSON)» exempla, claves et tabulam servat; «Importare» ea restituit. Fasciculus exportatus claves API continet, tute serva.
8. Linguam ex selectore in capite muta.

## Secretum et rete

- **Repositio localis:** omnia data (exempla, claves API, tabula, historia) in `localStorage` sub clave `arena-ff-v1` servantur. Claves API separatim, in `sessionStorage` tantum, ex Optionibus servari possunt. Si `localStorage` non praesto est, data pagina clausa pereunt.
- **Rete:** applicatio servitorem proprium non habet et nullam telemetriam mittit. Petitiones colloquii directe ex navigatro ad praebitorem a te configuratum eunt (exempli gratia `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, servitor localis `localhost`, etc.), cum clave tua.
- **CDN:** tantum si machinas in navigatro eligis, moduli ex `vendor/` eiusdem originis onerantur (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, sine CDN); deinde bibliotheca exemplorum WebLLM (`.wasm`, commit fixus `binary-mlc-llm-libs`, per SHA-256 SRI verificata) vel `.wasm` ONNX Runtime (URL jsDelivr fixus, per SHA-256 verificatus, si discrepat reiectus) et pondera exempli (v.g. ex Hugging Face, sine hash fixo) deponuntur.
- **Exempla nubis ex condicione deactivata:** exempla catalogi quae clavem non requirunt (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash) indici adduntur sed **deactivata**; eorum activatio (commutator in **Optionibus**) confirmationem expressam requirit, et tum demum certamen eis mandatum mittere potest. In primo initio post hanc versionem, exempla huius generis ex versione priore activa relicta semel deactivantur. Sine consensu, exempla demonstrativa (sine rete) sola activa sunt.
- **Claves API:** ex condicione in `localStorage` (`arena-ff-v1`) textu aperto servantur; cum optione «in sessione tantum» (Optiones → Tua data) in `sessionStorage` (`arena-ff-v1-keys`) tantum servantur neque in discum scribuntur, et in «Omnia exportare» applicatio rogat num claves includere velis (Abrogare = exportatio sine clavibus). Quisquis aditum ad profilum navigatri vel scriptum in hac origine currens habet, eas legere potest.
- Nexus in catalogo (documenta, consolae clavium) clic tantum aperiuntur.
- Exempla demonstrativa nullas vocationes retis faciunt.

- **CSP:** pagina politicam CSP habet: scripta inline tantum, per hash SHA-256 (sine `'unsafe-inline'`), plus `'self'` (machinae in navigatro ex `vendor/` veniunt), nexus `https:`/`http:`/`ws:` (inscriptiones basicae praebitorum ab usore configurantur, ergo enumerari non possunt), sine obiectis, `base`/`form` impedita.

## Executio localis / sine rete

`index.html` depone et in navigatro aperi. Exempla demonstrativa omnino sine rete operantur. Praebitores nubis, importatio machinarum WebLLM/Transformers.js et synchronizatio catalogi interretem requirunt; Ollama vel alius servitor localis per rete locale operatur, si servitor vocationes ex navigatro accipit (CORS).

## Cryptographia clavium API per tesseram verbalem (ab 2.1.0, ad libitum)

In **Optiones → Tua data** est charta «Protectio tessera verbali». **Ex condicione deactivata**: claves ut antea operantur (`localStorage` simplex, vel `sessionStorage` cum optione «in sessione tantum»).

- Cum eam actives, claves omnium exemplorum cryptantur per **AES-256-GCM**, cum clave ex tessera tua derivata per **PBKDF2-SHA256, 600 000 iterationes et sal fortuitum 16 octetorum**, et ut una involucrum in `arena-ff-v1-vault` servantur. Tum `arena-ff-v1` claves non continet et exemplar in `sessionStorage` removetur. Exemplaria vetera tantum postquam involucrum relectum et feliciter decryptatum est substituuntur (migratio sine damno). «Protectionem deactivare» claves restituit postquam tesseram confirmas.
- Applicatio tesseram in aperiendo petit (dialogum claudere et postea ex Optionibus relaxare potes). Claves relaxatae in memoria tantum vivunt; «Nunc claudere» eas abicit. «Omnia data delere» etiam cellam delet. Exemplar subsidiarium non cryptatum instrumenti numquam cellam continet.
- **Fines sinceri:** pars parva est et **a tertia parte non est examinata**; tessera recuperari non potest (si eam oblitus es, claves iterum inscribe); non protegit contra scriptum vel additamentum malignum in pagina currens dum claves relaxatae sunt; tessera brevis sine rete coniectari potest. Si in exportatione «Claves API includere» signas, claves ex cella textu aperto in eo fasciculo exeunt: electio tua et responsabilitas tua. Textus chartae Romanice et Anglice exstat (aliae linguae ad Anglicam recurrunt).
- Probationes: `node tests/keyvault-core.test.mjs` et `node tests/keyvault-ui.test.mjs`.
- Linguae: charta et dialogi in omnibus 8 linguis interfaciei praesto sunt (RO et EN manu scripti; FR/IT/ES/PT/DE/HU sunt **versiones machinales, a loquentibus nativis non verificatae**). Probatio: `node tests/keyvault-i18n.test.mjs`.

## Copiae demonstrativae mandatorum Romanice (ab 2.1.0)

In pagina **Aestimatio**, «Copias demonstrativas addere (RO)» tres copias cum ID fixis (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`) in indicem tuum transcribit, ut diversi homines (vel tu, diversis diebus) exempla in **iisdem mandatis** comparare possint:

| ID | Contentum (singula 10 mandata, quaeque cum categoria) |
|---|---|
| `demo-ro-1` | Scientia et ratiocinatio: geographia, historia, scientia, logica, mathematica, cultura, valetudo, incertitudo (quaestio insidiosa), ethica, conversio unitatum |
| `demo-ro-2` | Scriptio et lingua Romanica: correctio, summarium, epistula electronica, versus, translatio, tonus, grammatica, proverbium, tituli, coercitio |
| `demo-ro-3` | Codex, data et instructiones: Python, SQL, regex, JSON strictum, gradus numerati, arithmetica, probabilitas, correctio errorum, securitas |

**Hae sunt copiae demonstrationis**: breves, manu scriptae, non norma comparativa statistice probata. Transcribuntur, itaque eas mutare vel delere potes; bulla «Relationem exportare (JSON)» paginae Aestimationis copiam et exitus notat. Ad repetibilitatem easdem versiones exemplorum, easdem copias et, ubi praebitor sinit, eandem temperaturam serva: applicatio fortuitatem exemplorum non regit.

## Novae facultates (v1.1.0)

- **Lectio responsionum voce alta** (bullae «Audire A» / «Audire B» / «Siste», sub certamine et sub comparatione; FFF.tts): voce systematis utitur, et textus navigatrum non relinquit. Si navigatrum synthetizatorem non habet, nuntius apparet, non error.
- **Exportatio certaminis / comparationis ut Markdown** («Exportare (.md)»): quaestio et ambae responsiones. Ante suffragium certamen caecum manet: fasciculus nomina exemplorum non continet et hoc dicit; post suffragium nomina includuntur.
- **Titulus perspicuitatis et exemplar `.fff.json`** (instrumentum commune: core, label, bundle, tts): clic in `v 1.1.0 · 2026-10-14`. **Nota:** exemplar etiam claves API in `localStorage` servatas continet; utere «Cryptare per tesseram» vel optione exstanti «Claves API in sessione tantum servare».
- Correctum: contrastus coloris rubri puncti negativi in capitibus tabularum (axe-core color-contrast).
- Novi textus sunt in ro, en, fr, it, es, pt, hu, de; versiones fr/it/es/pt/hu/de automaticae sunt et a loquentibus nativis non verificatae (interfacies exstans ro/en/fr manet).
- Probationes: `tests/fff-r8.test.mjs` (rete impedita, 1280 et 360 px, axe 0 violationes, certamen cum exemplis demonstrativis).

## Historia / Acta mutationum

### 1.3.9 — 2026-10-23

- Accessibilitas: in tabulis tactilibus (`pointer:coarse`) bullae linguae, paginarum, suggestionum, mini et chip, selectores et campi quaerendi saltem 44 px sunt; commutatores exemplorum aream tactus 44 px accipiunt. In scrinio mensae nulla mutatio.

### 1.3.6 — 2026-10-22
- Machinae in navigatro a CDN non iam pendent: WebLLM 0.2.84 et Transformers.js 4.2.0 (cum oneratoribus ONNX Runtime) in `vendor/` sunt. Bibliothecae exemplorum WebLLM (`.wasm`) ex commit fixo `binary-mlc-llm-libs` veniunt et per SHA-256 SRI verificantur; `.wasm` ONNX Runtime per SHA-256 ante usum verificatur (si discrepat reiectum). CSP `esm.run` et `cdn.jsdelivr.net` ex `script-src` removet.
- Pagina non iam unus fasciculus est cum his machinis uteris (machinae in `vendor/` sunt, +6,4 MB). Novum `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo textus minima

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking

### 1.3.2 — 2026-10-22
- Nota secreti de exemplis nubis (Optiones et Certamen) nunc in lingua interfaciei praesenti tantum ostenditur loco textus bilinguis Romanice · Anglice, in fr, it, es, pt, de et hu translata.

### 1.3.1 — 2026-10-22
- Catalogus praebitorum in Optionibus (nomina gregum, notae per praebitorem, tituli exemplorum, optiones praebitorum et codices errorum) nunc in omnes octo linguas translatus est loco ut Romanice maneret.

### 1.2.0 — 2026-10-18
- Securitas: exportatio ex Optionibus claves API NON iam includit nisi «Claves API includere…» signas et confirmas; exemplar subsidiarium non cryptatum ex instrumento (1.1.0) claves vacuat (illud per tesseram cryptatum eas retinet). Restitutio exemplaris non cryptati claves non iam reducit: manu iterum inscribuntur.

### 1.1.0 — 2026-10-14
- Novum: lectio responsionum voce alta, exportatio certaminis/comparationis in Markdown, titulus perspicuitatis et exemplar `.fff.json` (instrumentum commune); contrastus correctus.

### 12 Octobris 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: Sex dialogi window.confirm (restitutio, deletio exempli, consensus nubis, exportatio clavium, deletio datorum, probatio multiplex) dialogis in pagina substituuntur; nuntius importationis JSON invalidi translatus est; magnitudo textus minima 12 px.

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertia inscriptio)
- Interfacies Gallice (≈110 textus, inclusis pugnatoribus demonstrativis et nota catalogi), praeter Romanicam et Anglicam.
- Correctum: textus notificationis prioris (toast) in regione `aria-live` manebat postquam evanuerat; exemplar sine nomine servatum nunc nuntium ostendit et campum `aria-invalid` signat (antea nihil visibile fiebat).

### 11 Octobris 2026 (secunda inscriptio)
- Securitas: CSP cum `script-src` per hash (sine `'unsafe-inline'`); optio «Claves API in sessione tantum».
- Compendia claviaturae ad suffragium et initium, exportatio CSV tabulae; novi textus Romanice et Anglice.

### 11 Octobris 2026
- Accessibilitas: titulus `h1` additus, selector linguae ut <nav> titulo instructa (axe: 0 violationes).
- Responsiones demonstrativae nunc notam visibilem ferunt eas ex exemplari styli generari, non ab exemplo vero.
- Catalogus AI: nota in applicatione (RO/EN) declarat ultimam verificationem die 29 Iulii 2026 fuisse et die 11 Octobris 2026 non iterum verificatam esse.
- CSP additum (scripta inline tantum + esm.run/cdn.jsdelivr.net; sine obiectis).

## Licentia

MIT pro codice et structura applicationis — vide fasciculum `LICENSE`. Quaecumque bibliothecae tertiarum partium in fasciculo inclusae suas licentias retinent.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf.

## Summarium

ARENA est applicatio HTML unius fasciculi ad certamina caeca singularia inter exempla AI cum tabula locali Elo. Exempla esse possunt API nubis (cum clave tua), servitores locales (v.g. Ollama) vel machinae in navigatro; exempla demonstrativa sine rete operantur. Data in localStorage (`arena-ff-v1`) manent; petitiones directe ex navigatro ad praebitorem a te configuratum eunt. Interfacies in 8 linguis. Licentia: MIT (vide LICENSE).

Examen: 2026-10-10 (circuitus 2: 2026-10-11, exempla nubis ex condicione deactivata, exportatio cum clavibus/sine clavibus) — verificati sunt codex (petitiones retis, purgatio status importati, redditio responsionum per textContent), accessibilitas (axe: contrastus correctus) et operatio (certamen cum exemplis demonstrativis, paginae). Machinae in navigatro (WebLLM/Transformers.js) ad libitum sunt et ex `vendor/` tantum ad petitionem onerantur.
