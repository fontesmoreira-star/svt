/* Parcours complet en Node (Playwright préinstallé) pour une app sur lune.js : node test/flow.js <dossier> [largeur]
   Il reprend les réponses justes et fausses de test/<dossier>/flow.py (URL, G, OKG, BADG, OKL, BADL, WZ) et les gestes de test/<dossier>/taches.js
   (exports : { idÉtape: async (page, widget, attendre) => … }). Versions guidée puis experte : message « Complète », coups de pouce,
   essai faux, corrigé seulement au 2e essai, essai juste, bilan, export, rechargement. Sans capture. */
const { chromium } = require("playwright"), { execFileSync } = require("child_process"), path = require("path"), fs = require("fs");
const dir = process.argv[2], larg = +(process.argv[3] || 820), D = path.join(__dirname, dir);
const spec = JSON.parse(execFileSync("python3", ["-c", `
import ast,json,sys
o={}
for n in ast.parse(open(sys.argv[1]).read()).body:
    if isinstance(n,ast.Assign):
        try: o[n.targets[0].id]=eval(compile(ast.Expression(n.value),"","eval"),{},dict(o))
        except Exception: pass
print(json.dumps(o))`, path.join(D, "flow.py")]));
const uni = !!spec.OK, taches = fs.existsSync(path.join(D, "taches.js")) ? require(path.join(D, "taches.js")) : {}; if (uni) { spec.OKG = spec.OK; spec.BADG = spec.BAD; } /* une seule version : OK et BAD */
const WZ = spec.WZ || {}, dig = s => /^\d+$/.test(s);
const URLP = "file://" + path.join(__dirname, "../..", spec.URL.split("/svt/")[1]);
const vrai = (c, m) => { if (!c) throw new Error(m); };
async function fill(pg, vals) {
  for (let k = 0; k < vals.length; k++) {
    const v = vals[k], part = pg.locator(`#item .part[data-k="${k}"]`); if (v === "T") continue;
    if (WZ[v]) { await pg.locator("#wz [data-clr]").click(); for (const o of WZ[v]) await pg.locator(`#wz [data-w="${o}"]`).click(); continue; }
    const s = v.slice(1), t = dig(s) ? v[0] : "";
    if (t === "L") { while (await part.locator(".lslot.filled").count()) await part.locator(".lslot.filled").first().click(); for (const j of s) await part.locator(`.bank [data-j="${j}"]`).click(); }
    else if (t === "M") { for (let i = 0; i < s.length; i++) if (await part.locator(`[data-mi="${i}"] .mv.has`).count()) await part.locator(`[data-mi="${i}"]`).click(); for (let i = 0; i < s.length; i++) { await part.locator(`[data-mi="${i}"]`).click(); await part.locator(`[data-mj="${s[i]}"]`).click(); } }
    else if (t === "R" || t === "r") for (let i = 0; i < s.length; i++) await part.locator(`.seg button[data-i="${i}"][data-j="${s[i]}"]`).click();
    else if (t === "X" || t === "m") { while (await part.locator('.opt[aria-pressed="true"]').count()) await part.locator('.opt[aria-pressed="true"]').first().click(); for (const j of s) await part.locator(`.opt[data-j="${j}"]`).click(); }
    else if (t === "c" && s.length === 1) await part.locator(`.opt[data-j="${s}"]`).click();
    else if (await part.locator("textarea").count()) await part.locator("textarea").fill(v); else await part.locator("input").fill(v);
  }
}
async function one(pg, mode, id, OK, BAD) {
  let ok = OK[id]; if (ok.includes("MODEL")) { const m = await pg.evaluate(id => ITEMS[id].it.parts.map(p => p.model || null), id); ok = ok.map((v, k) => v === "MODEL" ? m[k] : v); }
  const check = async () => { await pg.locator("#item [data-check]").click(); await pg.waitForTimeout(150); }, gfb = async () => pg.locator("#item .gfb").innerText();
  if (await pg.locator("#hypo [data-h]:not([disabled])").count()) { await pg.locator('#hypo [data-h="0"]').click(); await pg.waitForTimeout(200); }
  await check(); let t = await gfb(); vrai(/Complète|courte|manquante/.test(t), `${mode} ${id} vide : ${t}`);
  for (let i = 0; i < 3; i++) await pg.locator("#item [data-hint]").click();
  await fill(pg, BAD[id]);
  if (ok.includes("T") && mode === "g") { await check(); t = await gfb(); vrai(/Complète/.test(t), `${id} tâche non exigée : ${t}`); await taches[id](pg, pg.locator("#wz"), ms => pg.waitForTimeout(ms)); }
  await check(); vrai(await pg.locator("#item .corr").count() === 0, id + " corrigé trop tôt"); const ko = await pg.locator("#item .pfb.bad, #item .pfb.mid").count();
  await check(); vrai(await pg.locator("#item .corr").count() === 1, id + " corrigé absent au 2e essai");
  await fill(pg, ok); await check(); t = (await gfb()).replace(/\n/g, " | "); vrai(t.includes("Tout est juste"), `${mode} ${id} : ${t} ${await pg.locator("#item .pfb.bad, #item .pfb.mid").allInnerTexts()}`);
  console.log(mode, id, `faux : ${ko} message(s), juste : ok`);
}
async function run(b, mode) {
  const c = await b.newContext({ viewport: { width: larg, height: larg < 500 ? 844 : 1180 } }), pg = await c.newPage(), errs = []; pg.setDefaultTimeout(8000);
  pg.on("pageerror", e => errs.push(String(e))); pg.on("console", m => m.type() === "error" && errs.push(m.text()));
  const OK = spec[mode === "g" ? "OKG" : "OKL"], BAD = spec[mode === "g" ? "BADG" : "BADL"];
  await pg.goto(URLP + (mode === "l" ? "?version=experte" : "") + "#accueil"); await pg.waitForTimeout(300);
  if (mode === "l") { /* les manipulations sont communes aux deux versions : on les fait d'abord */ for (const [g, L] of Object.entries(spec.G)) for (let i = 0; i < L.length; i++) if (OK[L[i]].includes("T")) { await pg.evaluate(([g, i]) => { S.step[g] = i; go(g); }, [g, i]); if (await pg.locator("#hypo [data-h]:not([disabled])").count()) { await pg.locator('#hypo [data-h="0"]').click(); await pg.waitForTimeout(200); } await taches[L[i]](pg, pg.locator("#wz"), ms => pg.waitForTimeout(ms)); } await pg.evaluate(() => go("accueil")); }
  if (OK.r0) await one(pg, mode, "r0", OK, BAD);
  for (const [g, L] of Object.entries(spec.G)) { await pg.locator(`#tabs [data-v="${g}"]`).click(); for (let i = 0; i < L.length; i++) { await pg.locator(".stepper button").nth(i).click(); await pg.waitForTimeout(200); await one(pg, mode, L[i], OK, BAD); } }
  await pg.reload(); await pg.waitForTimeout(300); await pg.evaluate(() => go("bilan")); await pg.waitForTimeout(300);
  vrai(await pg.locator(".recop").count() >= 1, "bilan à recopier absent"); const txt = await pg.evaluate(() => bilanText("Test")), tot = (txt.match(/Total : .*/) || [""])[0];
  await pg.evaluate(() => go("accueil")); await pg.waitForTimeout(300); console.log(mode, tot, "|", (await pg.locator("#heroc").count()) ? await pg.locator("#heroc").innerText() : "", "| erreurs :", errs.length ? errs : 0); vrai(!errs.length, "erreurs JS");
  vrai(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "débordement");
}
(async () => { const b = await chromium.launch({ args: ["--no-sandbox"] }); const r = await Promise.allSettled(uni ? [run(b, "g")] : [run(b, "g"), run(b, "l")]); await b.close(); r.forEach(x => x.status === "rejected" && console.log("ÉCHEC", x.reason.message)); process.exit(r.some(x => x.status === "rejected") ? 1 : 0); })();
