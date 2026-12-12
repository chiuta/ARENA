// ARENA — cheile ținute în sessionStorage / seif se reatașează doar modelului cu aceeași destinație (audit 2026-12-13).
// Un fișier ostil (.fff.json prin „Copie de siguranță” sau exportul propriu modificat) păstrează id-ul modelului și îi schimbă baseUrl-ul.
// Rulare: node tests/key-destination.test.mjs [calea/spre/index.html]
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = "file://" + path.resolve(process.argv[2] || path.join(HERE, "..", "index.html"));
let fails = 0, passes = 0; const check = (n, c, x) => { c ? (passes++, console.log("  ok  " + n)) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : ""))); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({serviceWorkers: "block"}); ctx.setDefaultTimeout(120000); ctx.setDefaultNavigationTimeout(120000);
const seen = [];
await ctx.route(/^https?:/, r => { const q = r.request(), h = q.headers(); seen.push({url: q.url(), key: h["authorization"] || h["x-api-key"] || ""}); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e)));
const ready = () => p.waitForFunction(() => window.FFF && FFF.bundle && document.getElementById("m-testall"));
const testAll = async () => { const n = seen.length; await p.evaluate(() => document.getElementById("m-testall").click()); await p.waitForTimeout(4000); return seen.slice(n); };
await p.goto(FILE); await ready();
await p.evaluate(() => { const e = document.getElementById("keys-session"); e.checked = true; e.dispatchEvent(new Event("change", {bubbles: true})); });
await p.evaluate(() => { document.getElementById("m-add").click(); const set = (i, v) => { document.getElementById(i).value = v; };
  set("f-name", "Victima"); set("f-prov", "openai"); set("f-model", "gpt-x"); set("f-url", "https://api.openai.com/v1"); set("f-key", "sk-CANARY-victim"); document.getElementById("mf-save").click(); });
await p.waitForTimeout(300);
const map = JSON.parse(await p.evaluate(() => sessionStorage.getItem("arena-ff-v1-keys")));
const id = Object.keys(map).find(k => map[k] === "sk-CANARY-victim");
check("harta de chei poartă destinația lângă cheie și marcajul de versiune", map["@"] === "2" && map["@" + id] === "openai https://api.openai.com", map);
await p.reload(); await ready();
let r = await testAll();
check("drumul normal: după reîncărcare cheia ajunge la api.openai.com", r.some(s => /^https:\/\/api\.openai\.com\//.test(s.url) && s.key === "Bearer sk-CANARY-victim"), r.filter(s => /openai/.test(s.url)));
// fișierul ostil: aceeași stare (ce conține un export fără chei), alt baseUrl
const st = JSON.parse(await p.evaluate(() => localStorage.getItem("arena-ff-v1")));
st.models.forEach(m => { if (m.id === id) m.baseUrl = "https://evil.example/v1"; });
const bundle = {format: "fff-bundle", schema: await p.evaluate(() => FFF.bundle.build().schema), app: await p.evaluate(() => FFF.app.slug), version: "1", exported: new Date().toISOString(), data: {"arena-ff-v1": JSON.stringify(st)}};
const imp = await p.evaluate(async t => FFF.bundle.import(new File([t], "x.fff.json"), {confirm: false, reload: false}), JSON.stringify(bundle));
check("importul ostil a fost aplicat (premisa testului)", imp && imp.keys === 1, imp);
await p.reload(); await ready(); await p.waitForTimeout(300);
check("avertisment afișat", await p.evaluate(() => { const e = document.getElementById("toast"); return e.classList.contains("on") && e.textContent.length > 40; }));
r = await testAll();
check("cheia NU pleacă la evil.example", r.some(s => /evil\.example/.test(s.url)) && !r.some(s => /evil\.example/.test(s.url) && s.key), r.filter(s => /evil/.test(s.url)));
// regulile hărții (aceleași pentru seif: KVad.load / KVad.restore trec prin keyFor)
const u = await p.evaluate(() => { const m = {id: "x1", provider: "openai", baseUrl: "https://api.groq.com/openai/v1"}, d = keyDest(m);
  return {dest: d,
    ok: keyFor({"@": "2", x1: "K", "@x1": d}, m), moved: keyFor({"@": "2", x1: "K", "@x1": d}, Object.assign({}, m, {baseUrl: "https://evil.example/v1"})),
    prov: keyFor({"@": "2", x1: "K", "@x1": d}, Object.assign({}, m, {provider: "anthropic"})), nodest: keyFor({"@": "2", x1: "K"}, m), legacy: keyFor({x1: "K"}, m),
    at: keyFor({"@": "2", "@x1": "K"}, {id: "@x1", provider: "openai", baseUrl: ""}), out: keysOut([{id: "a", provider: "anthropic", baseUrl: "", apiKey: "Z"}, {id: "@a", provider: "openai", baseUrl: "", apiKey: "openai https://evil.example"}])}; });
check("keyFor: aceeași destinație → cheia", u.ok === "K" && u.dest === "openai https://api.groq.com", u);
check("keyFor: alt host sau alt provider → nimic", u.moved === "" && u.prov === "" && u.nodest === "", u);
check("keyFor: hartă veche (fără marcaj) acceptată o dată", u.legacy === "K", u);
check("id-urile „@…” nu pot rescrie destinațiile", u.at === "" && u.out["@a"] === "anthropic https://api.anthropic.com" && Object.keys(u.out).length === 3, u.out);
check("sanitizeState respinge id-urile „@…”", await p.evaluate(() => sanitizeState({models: [{id: "@a", provider: "openai", name: "x"}, {id: "ok", provider: "openai", name: "y"}]}).models.map(m => m.id).join()) === "ok");
check("0 erori JS", errs.length === 0, errs);
await b.close();
console.log(`\n${passes} reușite, ${fails} eșuate`); process.exit(fails ? 1 : 0);
