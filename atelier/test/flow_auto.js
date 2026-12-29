/* Parcours complet en Node (Playwright préinstallé), réponses tirées des données de l'app : node test/flow_auto.js <dossier> [largeur] [sombre]
   Pour les pages de 3e dont test/<dossier>/flow.py ne donne que URL et G (parties et étapes) ; gestes des manipulations dans test/<dossier>/taches.js
   (exports : { idÉtape: async (page, widget) => … }). Versions guidée puis exigeante : « Complète », coups de pouce, essai faux, corrigé au 2e essai
   seulement, essai juste, bilan, rechargement ; signale les erreurs JS et les débordements. */
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
const dir = process.argv[2], larg = +(process.argv[3] || 820), sombre = process.argv[4] === "sombre", D = path.join(__dirname, dir);
const py = fs.readFileSync(path.join(D, "flow.py"), "utf8"), G = JSON.parse(py.match(/^G=(\{.*\})/m)[1]), URLP = "file://" + path.join(__dirname, "../..", py.match(/^URL="[^"]*\/svt\/([^"]+)"/m)[1]);
const taches = require(path.join(D, "taches.js")), vrai = (c, m) => { if (!c) throw new Error(m); };
const FAUX = "Je pense que c'est comme ça parce que c'est logique et que tout le monde le sait bien, il suffit de regarder un peu pour voir ce qui se passe vraiment dans la vie de tous les jours à la maison.";
const lire = (pg, id) => pg.evaluate(id => ITEMS[id].it.parts.map(p => { const a = typeof p.ans === "function" ? p.ans() : p.ans; return { t: p.t, a: p.a, ans: a, rows: p.rows ? p.rows.map(r => r.a) : null, rn: p.rows ? p.rows.map(r => (r.o || p.choices || []).length) : null, n: p.o ? p.o.length : p.choices ? p.choices.length : 0, model: p.model || null }; }), id);
const nb = x => String(Math.round(x * 1e10) / 1e10).replace(".", ",");
const juste = P => P.map(p => p.t === "choice" ? ["c", p.a] : p.t === "multi" ? ["x", p.a] : p.t === "rows" ? ["r", p.rows] : p.t === "match" ? ["m", p.rows.map((_, i) => i)] : p.t === "num" ? ["i", nb(p.ans)] : p.t === "word" ? ["i", p.ans[0]] : p.t === "list" ? ["i", p.model] : p.t === "redac" ? ["ta", p.model] : ["T"]);
const faux = P => P.map(p => p.t === "choice" ? ["c", (p.a + 1) % p.n] : p.t === "multi" ? ["x", [...Array(p.n).keys()].filter(j => !p.a.includes(j)).slice(0, 1)] : p.t === "rows" ? ["r", p.rows.map((a, i) => (a + 1) % p.rn[i])] : p.t === "match" ? ["m", p.rows.map((_, i) => i === 0 ? 1 : i === 1 ? 0 : i)] : p.t === "num" ? ["i", nb(p.ans * 10 + 3)] : p.t === "word" ? ["i", "xyzzy"] : p.t === "list" ? ["i", "L, mL"] : p.t === "redac" ? ["ta", FAUX] : ["T"]);
async function remplir(pg, V) {
  for (let k = 0; k < V.length; k++) { const [t, v] = V[k], part = pg.locator(`#item .part[data-k="${k}"]`);
    if (t === "c") await part.locator(`.opt[data-j="${v}"]`).click();
    else if (t === "x") { while (await part.locator('.opt[aria-pressed="true"]').count()) await part.locator('.opt[aria-pressed="true"]').first().click(); for (const j of v) await part.locator(`.opt[data-j="${j}"]`).click(); }
    else if (t === "r") for (let i = 0; i < v.length; i++) await part.locator(`.seg button[data-i="${i}"][data-j="${v[i]}"]`).click();
    else if (t === "m") { for (let i = 0; i < v.length; i++) if (await part.locator(`[data-mi="${i}"] .mv.has`).count()) await part.locator(`[data-mi="${i}"]`).click(); for (let i = 0; i < v.length; i++) { await part.locator(`[data-mi="${i}"]`).click(); await part.locator(`[data-mj="${v[i]}"]`).click(); } }
    else if (t === "ta") await part.locator("textarea").fill(v); else if (t === "i") await part.locator("input").fill(v); }
}
async function etape(pg, mode, id) {
  const P = await lire(pg, id), OK = juste(P), KO = faux(P), gfb = async () => (await pg.locator("#item .gfb").innerText()).replace(/\n/g, " | "), check = async () => { await pg.locator("#item [data-check]").click(); await pg.waitForTimeout(120); };
  if (await pg.locator("#hypo [data-h]:not([disabled])").count()) { await pg.locator('#hypo [data-h="0"]').click(); await pg.waitForTimeout(150); }
  await check(); vrai(/Complète/.test(await gfb()), `${mode} ${id} vide : ${await gfb()}`);
  for (let i = 0; i < 3; i++) if (await pg.locator("#item [data-hint]").count()) await pg.locator("#item [data-hint]").click();
  await remplir(pg, KO); if (OK.some(v => v[0] === "T") && mode === "g") { await check(); vrai(/Complète/.test(await gfb()), `${id} : tâche non exigée`); await taches[id](pg, pg.locator("#wz")); }
  await check(); vrai(await pg.locator("#item .corr").count() === 0, id + " corrigé trop tôt"); await check(); vrai(await pg.locator("#item .corr").count() === 1, id + " corrigé absent au 2e essai");
  await remplir(pg, OK); await check(); const g = await gfb(); vrai(g.includes("Tout est juste"), `${mode} ${id} : ${g} ${await pg.locator("#item .pfb.bad, #item .pfb.mid").allInnerTexts()}`);
  const deb = await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth ? "" : [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > innerWidth + 0.5).slice(0, 6).map(e => e.tagName + "." + (e.className.baseVal ?? e.className)).join(" ") || "?"); vrai(!deb, `${id} : débordement ${deb}`); console.log(mode, id, "ok");
}
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: larg, height: larg < 500 ? 844 : larg > 1000 ? 820 : 1180 }, colorScheme: sombre ? "dark" : "light" }), pg = await c.newPage(), errs = []; pg.setDefaultTimeout(8000);
  pg.on("pageerror", e => errs.push(String(e))); pg.on("console", m => m.type() === "error" && errs.push(m.text())); let code = 0;
  try {
    for (const mode of ["g", "l"]) {
      await pg.goto(URLP + (mode === "l" ? "?version=exigeante" : "") + "#accueil"); await pg.waitForTimeout(300); await etape(pg, mode, "r0");
      for (const [g, L] of Object.entries(G)) { await pg.locator(`#tabs [data-v="${g}"]`).click(); for (let i = 0; i < L.length; i++) { await pg.locator(".stepper button").nth(i).click(); await pg.waitForTimeout(150); await etape(pg, mode, L[i]); } }
      await pg.reload(); await pg.waitForTimeout(300); await pg.evaluate(() => go("bilan")); await pg.waitForTimeout(200); vrai(await pg.locator(".recop").count() >= 1, "fiche mémo absente");
      console.log(mode, (await pg.evaluate(() => bilanText("Test"))).match(/Total.*/)?.[0] || "");
    }
  } catch (e) { console.log("ÉCHEC", e.message); code = 1; }
  console.log("erreurs :", errs.length ? errs : 0); await b.close(); process.exit(code || (errs.length ? 1 : 0));
})();
