// Teste v2.5.0 — protecția cu parolă a cheilor API, cap-coadă: activare, nimic în clar în localStorage/sessionStorage/IndexedDB,
// parola cerută înaintea primului apel către un furnizor din rețea, parolă greșită, schimbarea parolei, dezactivare, parolă uitată,
// pagină fără crypto.subtle, „numai sesiune” și modul fără parolă neschimbate, istoricul/sincronizarea kitului fără chei.
// Rulează din directorul aplicației: node tests/keyvault-flow.test.mjs  (PW_ROOT / CHROMIUM_PATH opționale).
// Rețeaua e blocată; singura gazdă „vie” e furnizorul simulat *.exemplu.invalid, servit de test (nu pleacă nimic din calculator).
//
// Valori de referință obținute INDEPENDENT de codul aplicației, cu Python (hashlib + pachetul `cryptography`):
//   pw="vector-parolă-2027".encode(); salt=bytes(range(16)); iv=bytes(range(100,112))
//   k=hashlib.pbkdf2_hmac("sha256",pw,salt,600000,32)   # == PBKDF2HMAC(SHA256,32,salt,600000).derive(pw) din `cryptography`
//   ct=AESGCM(k).encrypt(iv, PY_PT.encode(), b"KeyVault/1")
// A doua implementare independentă, la rulare: node:crypto (OpenSSL) deschide plicurile scrise de aplicație (WebCrypto din Chromium).
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path"; import nodeCrypto from "crypto";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url)); const URL_ = "file://" + path.resolve(here, "../index.html");
let pass = 0, fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok  " : "FAIL  ") + m + (!c && x !== undefined ? "  -> " + JSON.stringify(x).slice(0, 400) : "")); c ? pass++ : fail++; };
const PW = "parola-de-test-lunga", PW2 = "alta-parola-si-mai-lunga", KEY1 = "sk-arena-FLOW-OPENAI-1234567890", KEY2 = "sk-ant-arena-FLOW-ANTHROPIC-0987654321";
const PY_PW = "vector-parolă-2027", PY_KEY_HEX = "f5e89c0fff104709104d663b2d761fef39503b9123e15a3d3340ed954b73aa8e";
const PY_PT = '{"t1":"sk-vector-PY-0001","@t1":"openai https://exemplu.invalid","@":"2"}';
const PY_BLOB = '{"kv": 1, "kdf": "PBKDF2-SHA256", "it": 600000, "s": "AAECAwQFBgcICQoLDA0ODw==", "iv": "ZGVmZ2hpamtsbW5v", "ct": "2o0I0exanwF4WRc45r407tr/y4rdM04GBMeqeah1P5HhkN8C7FPFWYWJr8LC9HDmK+Puy0mwpfeB+sS6Y1daeCI6/8kg+jPQFhzKgitB/c3L8FKtmD8Kmeo="}';
/* deschidere independentă a unui plic KeyVault/1 (OpenSSL din Node) */
function nodeOpen(pw, blob) {
  const o = JSON.parse(blob), salt = Buffer.from(o.s, "base64"), iv = Buffer.from(o.iv, "base64"), ct = Buffer.from(o.ct, "base64");
  const key = nodeCrypto.pbkdf2Sync(Buffer.from(pw, "utf8"), salt, o.it, 32, "sha256");
  const d = nodeCrypto.createDecipheriv("aes-256-gcm", key, iv); d.setAAD(Buffer.from("KeyVault/1")); d.setAuthTag(ct.subarray(ct.length - 16));
  return {text: Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]).toString("utf8"), salt, iv, it: o.it, key};
}
const nodeFails = (pw, blob) => { try { nodeOpen(pw, blob); return false; } catch { return true; } };

const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const errs = [], blocked = [], calls = [];
async function mk(init) {
  const ctx = await browser.newContext({viewport: {width: 1100, height: 900}, locale: "ro-RO"});
  await ctx.route(/^https?:/, r => {
    const q = r.request(), u = q.url();
    if (!/^https:\/\/([a-z]+\.)?exemplu\.invalid\//.test(u)) { blocked.push(u); return r.abort(); }
    const cors = {"access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST, OPTIONS"};
    if (q.method() === "OPTIONS") return r.fulfill({status: 204, headers: cors});
    calls.push({url: u, h: q.headers()});
    return r.fulfill({status: 200, headers: Object.assign({"content-type": "application/json"}, cors), body: '{"choices":[{"message":{"content":"ok"}}],"content":[{"type":"text","text":"ok"}]}'});
  });
  if (init) await ctx.addInitScript(init);
  const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
  return {ctx, p};
}
const {ctx, p} = await mk();
async function load(pg) { pg = pg || p; await pg.goto(URL_); await pg.waitForFunction(() => window.KV && typeof S === "object" && document.querySelector("#kv-host .kv-card")); }
const ls = k => p.evaluate(k => localStorage.getItem(k), k);
const keyOf = id => p.evaluate(id => (S.models.find(m => m.id === id) || {}).apiKey || "", id);
const card = () => p.evaluate(() => document.querySelector("#kv-host .kv-card").textContent);
const waitCard = re => p.waitForFunction(s => new RegExp(s).test(document.querySelector("#kv-host .kv-card").textContent), re.source, {timeout: 40000});
const submit = () => p.click(".kv-box button[type=submit]");
const dlgStatus = re => p.waitForFunction(s => { const e = document.querySelector(".kv-box .kv-st"); return e && new RegExp(s).test(e.textContent); }, re.source, {timeout: 40000});
const dlgGone = () => p.waitForSelector(".kv-ov", {state: "detached", timeout: 40000});
const settings = () => p.click('#nav button[data-tab="set"]');
/* tot ce ține browserul pentru pagină: localStorage + sessionStorage + toate bazele IndexedDB, ca un singur șir */
const dumpAll = () => p.evaluate(async () => {
  const out = {ls: {}, ss: {}, idb: {}};
  for (let i = 0; i < localStorage.length; i++) out.ls[localStorage.key(i)] = localStorage.getItem(localStorage.key(i));
  for (let i = 0; i < sessionStorage.length; i++) out.ss[sessionStorage.key(i)] = sessionStorage.getItem(sessionStorage.key(i));
  for (const d of await indexedDB.databases()) {
    out.idb[d.name] = await new Promise(res => {
      const rq = indexedDB.open(d.name);
      rq.onsuccess = async () => {
        const db = rq.result, o = {};
        for (const sn of Array.from(db.objectStoreNames)) o[sn] = await new Promise(r2 => { const g = db.transaction(sn).objectStore(sn).getAll(); g.onsuccess = () => r2(g.result); g.onerror = () => r2("ERR"); });
        db.close(); res(o);
      };
      rq.onerror = () => res("ERR");
    });
  }
  return JSON.stringify(out);
});
/* un instantaneu „vechi” (cum îl scria kitul înainte de 2.5.0): starea cu chei în clar și, opțional, un plic de seif */
const injectOldSnapshot = vaultBlob => p.evaluate(async vaultBlob => {
  const list = await FFF.history.list(); const full = await FFF.history.get(list[0].id);
  const kState = Object.keys(full.data).find(k => /arena-ff-v1$/.test(k));
  const data = Object.assign({}, full.data); data[kState] = JSON.stringify(Object.assign({}, S, {models: S.models.map(m => Object.assign({}, m))}));
  if (vaultBlob) data[kState + "-vault"] = vaultBlob;
  await new Promise((res, rej) => {
    const rq = indexedDB.open("fffhist." + FFF.app.slug);
    rq.onsuccess = () => { const d = rq.result, t = d.transaction("s", "readwrite"); t.objectStore("s").add({ts: Date.now() - 86400000, label: "auto", h: "vechi", keys: Object.keys(data).length, size: 1, data}); t.oncomplete = () => { d.close(); res(); }; t.onerror = () => rej(t.error); };
    rq.onerror = () => rej(rq.error);
  });
  return kState;
}, vaultBlob || "");
const ping = id => p.evaluate(id => pingModel(S.models.find(m => m.id === id)), id);
const lastCall = () => calls[calls.length - 1];

// ---------- 0. vector independent (Python) ----------
ok(nodeCrypto.pbkdf2Sync(Buffer.from(PY_PW, "utf8"), Buffer.from(Array.from({length: 16}, (_, i) => i)), 600000, 32, "sha256").toString("hex") === PY_KEY_HEX, "PBKDF2-SHA256 din Node = cheia calculată în Python (hashlib și cryptography)");
ok(nodeOpen(PY_PW, PY_BLOB).text === PY_PT, "Node deschide plicul AES-256-GCM făcut în Python");
await load();
ok(await p.evaluate(([pw, b]) => KV.decrypt(pw, b), [PY_PW, PY_BLOB]) === PY_PT, "aplicația (WebCrypto) deschide plicul făcut în Python: PBKDF2 + AES-GCM + AAD identice");
ok(await p.evaluate(([pw, b]) => KV.decrypt(pw, b).then(() => false, () => true), ["vector-parola-2027", PY_BLOB]), "plicul din Python cu parolă greșită e respins");
ok(await p.evaluate(() => KV.supported()) === true, "KV.supported() = true pe pagina de test");

// ---------- 1. fără parolă: comportament neschimbat, dar istoricul/sincronizarea nu mai poartă chei ----------
await p.evaluate(([k1, k2]) => {
  S.models.push({id: "t1", name: "T1", provider: "openai", model: "x", baseUrl: "https://exemplu.invalid/v1", apiKey: k1, enabled: false, demo: false});
  S.models.push({id: "t2", name: "T2", provider: "anthropic", model: "y", baseUrl: "https://anthropic.exemplu.invalid", apiKey: k2, enabled: false, demo: false});
  saveState();
}, [KEY1, KEY2]);
ok((await ls("arena-ff-v1")).includes(KEY1) && (await ls("arena-ff-v1")).includes(KEY2), "fără parolă: cheile sunt în localStorage, în clar (neschimbat)");
ok(await ping("t1") && lastCall().h.authorization === "Bearer " + KEY1 && await p.locator(".kv-ov").count() === 0, "fără parolă: apelul pleacă direct cu cheia, fără dialog");
const built = await p.evaluate(() => JSON.stringify(FFF.bundle.build()));
ok(!built.includes(KEY1) && !built.includes(KEY2) && /"apiKey\\":\\"\\"/.test(built) && built.includes("T1"), "FFF.bundle.build() (sursa sincronizării și a istoricului) nu conține chei, dar păstrează modelele");
const snapId = await p.evaluate(() => FFF.history.snapshot("test", {force: true}).then(r => r && r.id));
let dump = await dumpAll();
ok(snapId != null && !JSON.parse(dump).idb["fffhist.arena"].s.some(r => JSON.stringify(r).includes(KEY1)), "instantaneul nou din istoric (IndexedDB) nu conține chei");
const kState = await injectOldSnapshot("");
ok((await dumpAll()).includes(KEY1) === true && /"idb".*sk-arena-FLOW/.test(await dumpAll()), "pregătire: un instantaneu «vechi» cu chei în clar există în IndexedDB", kState);
/* restaurarea din istoric nu golește cheile în modul fără parolă */
await p.evaluate(id => FFF.history.restore(id, {confirm: false, reload: false}), snapId);
ok((await ls("arena-ff-v1")).includes(KEY1) && (await ls("arena-ff-v1")).includes(KEY2), "fără parolă: restaurarea din istoric păstrează cheile de pe dispozitiv");

// ---------- 2. activare ----------
await load(); await settings();
await p.click("#kv-host button:has-text('Activează')");
await p.fill(".kv-box label:nth-of-type(1) input", PW); await p.fill(".kv-box label:nth-of-type(2) input", PW + "x"); await submit();
await dlgStatus(/nu coincid/); ok(await ls("arena-ff-v1-vault") === null, "confirmare diferită: nu se creează nimic");
await p.fill(".kv-box label:nth-of-type(2) input", PW); await submit();
await waitCard(/Protecție activată/);
dump = await dumpAll();
ok(!dump.includes(KEY1) && !dump.includes(KEY2), "după activare: nicio cheie în clar în localStorage / sessionStorage / IndexedDB (inclusiv instantaneul vechi, rescris)");
ok(!dump.includes("FLOW-OPENAI") && !dump.includes("FLOW-ANTHROPIC"), "nici fragmente din chei");
ok(JSON.parse(dump).idb["fffhist.arena"].s.length >= 2, "istoricul a rămas (instantaneele sunt rescrise, nu șterse)");
let blob = await ls("arena-ff-v1-vault"); let nd = nodeOpen(PW, blob);
ok(nd.salt.length === 16 && nd.iv.length === 12 && nd.it >= 600000 && JSON.parse(blob).kdf === "PBKDF2-SHA256", "plic: sare 16 octeți, IV 12 octeți, iterații notate (≥ 600 000)", [nd.salt.length, nd.iv.length, nd.it]);
ok(JSON.parse(nd.text).t1 === KEY1 && JSON.parse(nd.text).t2 === KEY2, "Node (OpenSSL) deschide independent plicul scris de aplicație și găsește cheile");
ok(nodeFails("parola-gresita-xx", blob), "Node: parola greșită nu deschide plicul");
await p.evaluate(() => { S.models.find(m => m.id === "t1").name = "T1b"; saveState(); }); await p.waitForFunction(b => localStorage.getItem("arena-ff-v1-vault") !== b, blob);
const blobB = await ls("arena-ff-v1-vault"); ok(JSON.parse(blobB).iv !== JSON.parse(blob).iv && JSON.parse(blobB).s === JSON.parse(blob).s, "fiecare salvare = IV nou (aceeași sare cât timp parola e aceeași)"); blob = blobB;

// ---------- 3. pornire: demo fără parolă; parola înaintea primului apel în rețea ----------
await load(); await p.waitForSelector(".kv-ov"); await p.keyboard.press("Escape"); await dlgGone();
ok(await keyOf("t1") === "", "blocat: cheia nu e în memorie");
const demoTxt = await p.evaluate(async () => { const m = S.models.find(x => x.provider === "demo"); let s = ""; const it = streamFor(m, "salut", new AbortController().signal); for (;;) { const r = await it.next(); if (r.done) break; s += r.value; } return s; });
ok(demoTxt.length > 0 && await p.locator(".kv-ov").count() === 0, "modelul demonstrativ răspunde cu seiful blocat, fără să ceară parola");
let n0 = calls.length;
let pr = ping("t1"); await p.waitForSelector(".kv-ov");
ok(calls.length === n0, "apel către furnizor cu seiful blocat: întâi parola, cererea încă n-a plecat");
await p.fill(".kv-box input", "parola-gresita-xx"); await submit(); await dlgStatus(/Parolă greșită/);
ok(await ls("arena-ff-v1-vault") === blob && calls.length === n0 && JSON.parse(await ls("arena-ff-v1")).models.some(m => m.id === "t2"), "parolă greșită: eroare, seiful și starea rămân neatinse, cererea nu pleacă");
await p.fill(".kv-box input", PW); await submit(); await dlgGone(); await pr;
ok(calls.length === n0 + 1 && lastCall().h.authorization === "Bearer " + KEY1 && /exemplu\.invalid\/v1\/chat\/completions$/.test(lastCall().url), "după deblocare, apelul simulat pleacă cu cheia corectă (OpenAI-compatibil)", lastCall().h);
await ping("t2"); ok(lastCall().h["x-api-key"] === KEY2 && /anthropic\.exemplu\.invalid\/v1\/messages$/.test(lastCall().url) && await p.locator(".kv-ov").count() === 0, "al doilea furnizor primește cheia lui, fără altă parolă (deblocare pe sesiune)");
dump = await dumpAll(); ok(!dump.includes(KEY1) && !dump.includes(KEY2), "deblocat: cheile sunt doar în memorie, nu în stocare");
/* două apeluri simultane = un singur dialog; «Anulează» = apelul pleacă fără cheie și nu se mai întreabă până la următorul clic */
await load(); await p.waitForSelector(".kv-ov"); await p.keyboard.press("Escape"); await dlgGone(); n0 = calls.length;
const both = p.evaluate(() => Promise.all([pingModel(S.models.find(m => m.id === "t1")), pingModel(S.models.find(m => m.id === "t2"))]));
await p.waitForSelector(".kv-ov"); ok(await p.locator(".kv-ov").count() === 1, "două apeluri simultane: o singură fereastră de parolă");
await p.click(".kv-box button[type=button]"); await dlgGone(); await both;
ok(calls.length === n0 + 2 && !calls.slice(n0).some(c => c.h.authorization || c.h["x-api-key"]), "«Anulează»: apelurile pleacă fără chei");
await ping("t1"); ok(await p.locator(".kv-ov").count() === 0, "după «Anulează», nu se mai întreabă la fiecare apel din aceeași serie");

// ---------- 4. schimbarea parolei ----------
/* același lucru pe calea de streaming (duel / comparație): streamFor cere parola înaintea cererii */
await p.click("body"); n0 = calls.length;
const st = p.evaluate(async () => { const it = streamFor(S.models.find(m => m.id === "t1"), "salut", new AbortController().signal); try { for (;;) { const r = await it.next(); if (r.done) break; } } catch (e) {} return true; });
await p.waitForSelector(".kv-ov"); ok(calls.length === n0, "streaming cu seiful blocat: întâi parola");
await p.fill(".kv-box input", PW); await submit(); await dlgGone(); await st;
ok(calls.length > n0 && calls[n0].h.authorization === "Bearer " + KEY1, "streaming după deblocare: cererea poartă cheia corectă", calls[n0] && calls[n0].h);
await settings();
await injectOldSnapshot(blob);
ok(/"idb".*/.exec(await dumpAll())[0].includes(JSON.parse(blob).ct), "pregătire: un plic vechi (parola veche) există într-un instantaneu din istoric");
ok(await p.evaluate(() => { const b = localStorage.getItem("arena-ff-v1-vault"); return KVault.rekey("parola-gresita-xx", "ceva-nou-destul-de-lung").then(() => "ok", () => localStorage.getItem("arena-ff-v1-vault") === b ? "neatins" : "stricat"); }) === "neatins", "rekey cu parola veche greșită: respins, plicul neatins");
await waitCard(/Schimbă parola/); await p.click("#kv-host button:has-text('Schimbă parola')");
await p.waitForSelector(".kv-box"); ok(/Parola actuală/.test(await p.textContent(".kv-box h2")), "schimbare: întâi parola actuală");
await p.fill(".kv-box input", "parola-gresita-xx"); await submit(); await dlgStatus(/Parolă greșită/);
await p.fill(".kv-box input", PW); await submit();
await p.waitForFunction(() => { const h = document.querySelector(".kv-box h2"); return h && /parola nouă/.test(h.textContent); }, null, {timeout: 40000});
await p.fill(".kv-box label:nth-of-type(1) input", PW2); await p.fill(".kv-box label:nth-of-type(2) input", PW2); await submit();
await waitCard(/Parolă schimbată/);
const blob2 = await ls("arena-ff-v1-vault"); nd = nodeOpen(PW2, blob2);
ok(JSON.parse(nd.text).t1 === KEY1 && JSON.parse(nd.text).t2 === KEY2 && nd.it >= 600000, "după schimbare: plicul se deschide (independent, în Node) cu parola nouă și are aceleași chei");
ok(nodeFails(PW, blob2) && JSON.parse(blob2).s !== JSON.parse(blob).s, "parola veche nu mai deschide plicul; sarea e nouă");
dump = await dumpAll();
ok(!dump.includes(JSON.parse(blob).ct) && !dump.includes(KEY1), "plicul vechi (parola veche) a dispărut și din istoric; nicio cheie în clar");
await load(); await p.waitForSelector(".kv-ov"); await p.fill(".kv-box input", PW); await submit(); await dlgStatus(/Parolă greșită/);
await p.fill(".kv-box input", PW2); await submit(); await dlgGone();
ok(await keyOf("t1") === KEY1 && await keyOf("t2") === KEY2, "după reîncărcare: parola veche respinsă, cea nouă deblochează cheile");

// ---------- 5. dezactivare (cu parola) ----------
await settings(); const blob3 = await ls("arena-ff-v1-vault"); await p.click("#kv-host button:has-text('Dezactivează')");
await p.fill(".kv-box input", PW); await submit(); await dlgStatus(/Parolă greșită/);
ok(await ls("arena-ff-v1-vault") === blob3 && !(await ls("arena-ff-v1")).includes(KEY1), "dezactivare cu parolă greșită: nimic schimbat");
await p.fill(".kv-box input", PW2); await submit(); await waitCard(/Protecție dezactivată/);
ok(await ls("arena-ff-v1-vault") === null && (await ls("arena-ff-v1")).includes(KEY1) && (await ls("arena-ff-v1")).includes(KEY2), "dezactivare: seiful dispare, cheile revin în stocarea obișnuită");
await load(); ok(await p.locator(".kv-ov").count() === 0 && await keyOf("t1") === KEY1, "fără seif: nicio parolă la pornire, cheia e acolo");

// ---------- 6. «numai sesiune» neschimbat ----------
await settings(); await p.check("#keys-session");
ok(!(await ls("arena-ff-v1")).includes(KEY1) && (await p.evaluate(() => sessionStorage.getItem("arena-ff-v1-keys"))).includes(KEY1), "numai sesiune: cheile sunt în sessionStorage, nu în localStorage");
await load(); ok(await keyOf("t1") === KEY1 && await p.locator(".kv-ov").count() === 0, "numai sesiune: cheia revine după reîncărcare, fără parolă");
await settings(); await p.uncheck("#keys-session"); ok((await ls("arena-ff-v1")).includes(KEY1), "debifat: cheile revin în localStorage");

// ---------- 7. plic făcut în Python ca seif al aplicației ----------
await p.evaluate(b => { S.models.forEach(m => { m.apiKey = ""; }); saveState(); localStorage.setItem("arena-ff-v1-vault", b); }, PY_BLOB);
await load(); await p.waitForSelector(".kv-ov"); await p.fill(".kv-box input", PY_PW); await submit(); await dlgGone();
await ping("t1"); ok(await keyOf("t1") === "sk-vector-PY-0001" && lastCall().h.authorization === "Bearer sk-vector-PY-0001", "seif creat în Python, deblocat în aplicație: apelul folosește cheia din vector");

// ---------- 8. parolă uitată ----------
await load(); await p.waitForSelector(".kv-ov"); await p.keyboard.press("Escape"); await dlgGone(); await settings();
const blob4 = await ls("arena-ff-v1-vault"); const nModels = await p.evaluate(() => S.models.length), nHist = await p.evaluate(() => (S.history || []).length);
await p.click("#kv-host button:has-text('Am uitat parola')"); await p.waitForSelector(".kv-box");
ok(/nu pot fi recuperate/.test(await p.textContent(".kv-box")) && await p.locator(".kv-box input").count() === 0, "parolă uitată: se spune clar că nu există recuperare");
await p.click(".kv-box button:has-text('Anulează')"); await dlgGone(); ok(await ls("arena-ff-v1-vault") === blob4 && nodeOpen(PY_PW, blob4).text.includes("sk-vector-PY-0001"), "«Anulează»: seiful rămâne");
await p.click("#kv-host button:has-text('Am uitat parola')"); await p.click(".kv-box button:has-text('Șterge seiful')"); await waitCard(/Seif șters/);
dump = await dumpAll();
ok(await ls("arena-ff-v1-vault") === null && !dump.includes("sk-vector-PY") && !dump.includes(JSON.parse(PY_BLOB).ct), "parolă uitată: seiful și cheile sunt șterse (și din istoric)");
ok(await p.evaluate(() => S.models.length) === nModels && await p.evaluate(() => (S.history || []).length) === nHist && await keyOf("t1") === "", "restul datelor rămân; modelele nu mai au chei");
await load(); ok(await p.locator(".kv-ov").count() === 0 && /text simplu/.test(await card()), "după ștergere: fără parolă la pornire; cardul spune cinstit «text simplu»");

// ---------- 9. textele noi în 8 limbi ----------
const NEWK = ["change", "tOld", "tNew", "save", "done5", "forgot", "tForgot", "forgotAsk", "forgotYes", "done6", "nosub", "lockedCall", "off", "warn"];
const tr = await p.evaluate(ks => { const o = {}; for (const l of ["ro", "en", "fr", "it", "es", "pt", "de", "hu"]) { document.documentElement.lang = l; o[l] = ks.map(k => KV.t(k)); } document.documentElement.lang = "ro"; return o; }, NEWK);
for (const l of Object.keys(tr)) {
  ok(tr[l].every((v, i) => typeof v === "string" && v.length > 5 && v !== NEWK[i]), l + ": toate textele noi există");
  if (l !== "en") ok(tr[l].every((v, i) => v !== tr.en[i]), l + ": niciun text nou nu cade pe engleză");
  ok(/AES-256-GCM/.test(tr[l][13]) && /600[\s.,  ]?000/.test(tr[l][13]) && /crypto\.subtle/.test(tr[l][10]), l + ": limita numește algoritmul, iterațiile; explicația numește crypto.subtle");
}
ok(errs.length === 0, "fără erori de pagină", errs);
ok(blocked.length === 0, "0 cereri de rețea în afara furnizorului simulat", blocked);
await ctx.close();

// ---------- 10. pagină fără crypto.subtle (context nesecurizat, simulat) ----------
const B = await mk(() => { try { Object.defineProperty(Crypto.prototype, "subtle", {get() { return undefined; }, configurable: true}); } catch (e) {} });
const errs0 = errs.length;
await B.p.goto(URL_); await B.p.waitForFunction(() => window.KV && document.querySelector("#kv-host .kv-card"), null, {timeout: 30000});
ok(await B.p.evaluate(() => !window.crypto.subtle && KV.supported() === false), "simulare: crypto.subtle lipsește, KV.supported() = false");
await B.p.click('#nav button[data-tab="set"]');
ok(await B.p.evaluate(() => { const b = Array.from(document.querySelectorAll("#kv-host .kv-card button")).find(x => /Activează/.test(x.textContent)); return !!b && b.disabled; }), "fără crypto.subtle: «Activează protecția» e dezactivat");
ok(/crypto\.subtle/.test(await B.p.textContent("#kv-host .kv-card")) && /https/.test(await B.p.textContent("#kv-host .kv-card")), "…cu explicație în card");
await B.p.evaluate(k => { S.models.push({id: "t1", name: "T1", provider: "openai", model: "x", baseUrl: "https://exemplu.invalid/v1", apiKey: k, enabled: false, demo: false}); saveState(); }, KEY1);
ok(await B.p.evaluate(() => localStorage.getItem("arena-ff-v1")).then(v => v.includes(KEY1)), "fără crypto.subtle: modul fără parolă merge ca înainte");
console.log("  (erori de pagină în contextul fără crypto.subtle: " + (errs.length - errs0) + (errs.length > errs0 ? " — " + errs.slice(errs0).join(" | ").slice(0, 300) : "") + ")");
await B.ctx.close();
await browser.close(); console.log(pass + " reușite, " + fail + " eșuate"); process.exit(fail ? 1 : 0);
