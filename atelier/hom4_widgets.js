/* ===== 3e SVT · Chapitre 3 · Activité 4 · L'histoire de la lignée humaine : fiches « Homininés », frise, tableau =====
   D'après la fiche du professeur « Activité 4 » (tableau à compléter avec le logiciel Homininés) et sa Fiche de révision.
   Les fiches des espèces remplacent le logiciel : valeurs arrondies, signalées comme ordres de grandeur. */
Store.key = "svt3-evo-act4-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:var(--ink);font-size:${f1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; if (fn(dt, ts) !== false) requestAnimationFrame(st); }; requestAnimationFrame(st); }

/* ---------- les cinq espèces du tableau (ordre de la fiche) ---------- */
const HOM = [
  { k: "austr", nm: "Australopithecus", fr: "les Australopithèques", ex: "exemple célèbre : Lucy, découverte en Éthiopie en 1974", col: "#b5651d",
    loc: ["afr"], locTxt: "Afrique (Est et Sud de l'Afrique, Tchad)", t0: 3.5, t1: 2.5, epo: "entre 3,5 et 2,5 millions d'années", h: [1.1, 1.4], hTxt: "1,10 à 1,40 m", cr: 450, crTxt: "400 à 500 cm³",
    act: ["Marche debout (bipède), mais grimpe encore aux arbres", "Cueillette : fruits, feuilles, graines, racines"], actS: "bipède et grimpeur ; cueillette" },
  { k: "habilis", nm: "Homo habilis", fr: "Homo habilis", ex: "« l'Homme habile », découvert en Tanzanie", col: "#c9a227",
    loc: ["afr"], locTxt: "Afrique de l'Est (Tanzanie, Kenya, Éthiopie)", t0: 2.4, t1: 1.6, epo: "entre 2,4 et 1,6 millions d'années", h: [1.15, 1.3], hTxt: "1,15 à 1,30 m", cr: 615, crTxt: "550 à 680 cm³",
    act: ["Fabrique les premiers outils de pierre taillée (galets aménagés)", "Charognard : récupère la viande d'animaux morts", "Cueillette"], actS: "premiers outils de pierre taillée ; charognard" },
  { k: "erectus", nm: "Homo erectus", fr: "Homo erectus", ex: "« l'Homme dressé », découvert en Asie (Java, Chine) et en Afrique", col: "#3f7fbf",
    loc: ["afr", "asi"], locTxt: "Afrique et Asie : le premier à sortir d'Afrique", t0: 1.9, t1: 0.5, epo: "entre 1,9 et 0,5 million d'années", h: [1.5, 1.65], hTxt: "1,50 à 1,65 m", cr: 850, crTxt: "environ 850 cm³ (jusqu'à 1 100 cm³ chez les plus récents)",
    act: ["Taille des outils bifaces", "Maîtrise le feu", "Chasse et cueillette", "Migrations hors d'Afrique, vers l'Asie"], actS: "bifaces ; maîtrise du feu ; migrations" },
  { k: "neand", nm: "Homo neanderthalensis", fr: "l'Homme de Néandertal", ex: "« l'Homme de Néandertal », découvert en Allemagne en 1856", col: "#7b3fa0",
    loc: ["eur", "asi"], locTxt: "Europe, Proche-Orient et Asie centrale", t0: 0.4, t1: 0.03, epo: "entre 400 000 et 30 000 ans", h: [1.6, 1.65], hTxt: "1,60 à 1,65 m", cr: 1500, crTxt: "environ 1 500 cm³",
    act: ["Outils de pierre variés", "Feu et cuisson des aliments", "Chasse de grands animaux, pêche", "Enterre parfois ses morts (sépultures)"], actS: "feu et cuisson, chasse ; sépultures" },
  { k: "sapiens", nm: "Homo sapiens", fr: "Homo sapiens", ex: "« l'Homme sage » : l'espèce humaine actuelle", col: "#21703a",
    loc: ["afr", "eur", "asi", "oce", "ame"], locTxt: "apparu en Afrique, puis présent sur tous les continents", t0: 0.3, t1: 0, epo: "de 300 000 ans à aujourd'hui", h: [1.6, 1.8], hTxt: "environ 1,70 m (1,60 à 1,80 m)", cr: 1400, crTxt: "environ 1 400 cm³",
    act: ["Outils variés : pierre, os, bois", "Art : peintures, gravures, sculptures", "Sépultures", "Agriculture et élevage, depuis environ 10 000 ans"], actS: "art ; agriculture et élevage" }];
const HK = k => HOM.find(h => h.k === k);
const LOCCH = ["Afrique seulement", "Afrique et Asie", "Europe et Asie (dont le Proche-Orient)", "Afrique, puis tous les continents"];
const LOCA = [0, 0, 1, 2, 3];
const fmtMa = v => v === 0 ? "aujourd'hui" : v >= 1 ? `${fmt(v)} Ma` : `${fmt(Math.round(v * 1e6))} ans`;

/* ======================= 1 · Deux façons de se déplacer ======================= */
WID.marche = el => {
  let ph = 0, run = true;
  el.innerHTML = `<p class="lead">${nb("Compare la façon de se déplacer du chimpanzé et de l'Homme.")}</p><div class="row"><button type="button" class="btn ghost" data-run>⏸ Pause</button></div><div class="figbox"></div>
    <p class="cap">${nb("Schéma animé. Le chimpanzé peut se tenir debout un moment, mais se déplace le plus souvent à quatre pattes, en appui sur les phalanges de ses mains.")}</p>`;
  const limb = (x0, y0, a1, l1, a2, l2) => { const x1 = x0 + l1 * Math.sin(a1), y1 = y0 + l1 * Math.cos(a1); return [x1, y1, x1 + l2 * Math.sin(a2), y1 + l2 * Math.cos(a2)]; };
  const seg = (pts, w, c) => `<polyline points="${pts.map(f1).join(",")}" style="fill:none;stroke:${c};stroke-width:${f1(w)};stroke-linecap:round;stroke-linejoin:round"/>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.95, two = W >= F * 22, pw = two ? (W - F * 0.5) / 2 : W, ph2 = F * 9.5, H = two ? ph2 : ph2 * 2 + F * 0.5, s = Math.sin(ph), c2 = Math.sin(ph + Math.PI);
    const panel = (x0, y0, who) => {
      const gy = y0 + ph2 - F * 1.2, u = Math.min(pw * 0.32, ph2 * 0.42), cx = x0 + pw * (who === "C" ? 0.48 : 0.5), skin = who === "C" ? "#5b4636" : "#c98b5e", w = Math.max(5, u * 0.09);
      let g = `<rect x="${f1(x0 + 0.5)}" y="${f1(y0 + 0.5)}" width="${f1(pw - 1)}" height="${f1(ph2 - 1)}" rx="12" style="fill:#eaf3f8;stroke:var(--line)"/><line x1="${f1(x0 + 4)}" y1="${f1(gy)}" x2="${f1(x0 + pw - 4)}" y2="${f1(gy)}" style="stroke:#6b5b45;stroke-width:3"/>`;
      for (let i = 0; i < 8; i++) { const xx = x0 + ((i * pw / 7 - (ph * u * 0.18) % (pw / 7)) + pw) % pw; g += `<line x1="${f1(xx)}" y1="${f1(gy + 4)}" x2="${f1(xx - 8)}" y2="${f1(gy + 12)}" style="stroke:#a3907a;stroke-width:2"/>`; }
      g += sX(x0 + F * 0.5, y0 + F * 1.1, who === "C" ? "Chimpanzé" : "Homme", "start", tk, 'font-weight="800" style="fill:#102a33"');
      if (who === "H") {
        const hip = [cx, gy - u * 0.98], sh = [cx, gy - u * 1.6];
        [[s, "#a8714b"], [c2, skin]].forEach(([v, col], i) => { const a = 0.42 * v, k = Math.max(0, 0.7 * Math.sin(ph + i * Math.PI + 1.3)); g += seg([hip[0], hip[1], ...limb(hip[0], hip[1], a, u * 0.5, a - k, u * 0.48)], w, col); });
        g += seg([hip[0], hip[1], sh[0], sh[1]], w * 1.4, skin) + `<circle cx="${f1(sh[0])}" cy="${f1(sh[1] - u * 0.19)}" r="${f1(u * 0.13)}" style="fill:${skin}"/>`;
        [[c2, "#a8714b"], [s, skin]].forEach(([v, col]) => { const a = 0.45 * v; g += seg([sh[0], sh[1], ...limb(sh[0], sh[1], a, u * 0.3, a + 0.35, u * 0.28)], w * 0.85, col); });
      } else {
        const hip = [cx - u * 0.35, gy - u * 0.62], sh = [cx + u * 0.18, gy - u * 1.02];
        [[s, "#3d2f24"], [c2, skin]].forEach(([v, col], i) => { const a = 0.35 * v + 0.15, k = Math.max(0, 0.6 * Math.sin(ph + i * Math.PI + 1.3)) + 0.5; g += seg([hip[0], hip[1], ...limb(hip[0], hip[1], a + 0.35, u * 0.36, a - k + 0.3, u * 0.34)], w, col); });
        g += seg([hip[0], hip[1], sh[0], sh[1]], w * 1.6, skin) + `<circle cx="${f1(sh[0] + u * 0.2)}" cy="${f1(sh[1] - u * 0.08)}" r="${f1(u * 0.13)}" style="fill:${skin}"/>`;
        [[c2, "#3d2f24"], [s, skin]].forEach(([v, col]) => { const a = 0.32 * v; g += seg([sh[0], sh[1], ...limb(sh[0], sh[1], a + 0.12, u * 0.52, a, u * 0.5)], w * 0.9, col); });
      }
      return g;
    };
    const g = panel(0, 0, "C") + (two ? panel(pw + F * 0.5, 0, "H") : panel(0, ph2 + F * 0.5, "H"));
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Animation : un chimpanzé se déplace à quatre pattes, en appui sur les mains ; un Homme marche debout sur ses deux jambes.">${g}</svg>`;
  });
  $("[data-run]", el).onclick = e => { run = !run; e.target.textContent = run ? "⏸ Pause" : "▶ Reprendre"; if (run) go(); };
  const go = () => loopWhile(el, dt => { if (!run) return false; ph += dt * 4.2; fig.draw(); });
  go(); xst().walk = 1; keep();
};

/* ======================= 2 · Les fiches (le « logiciel Homininés ») ======================= */
const CONT = { ame: ["Amérique", 2, 22, 31, 40], eur: ["Europe", 36, 6, 27, 18], afr: ["Afrique", 36, 28, 27, 36], asi: ["Asie", 67, 6, 31, 34], oce: ["Océanie", 69, 46, 29, 17] };
function mapSVG(h) { return `<svg viewBox="0 0 100 70" class="mini" role="img" aria-label="Carte schématique : ${esc(h.locTxt)}"><rect x="0" y="0" width="100" height="70" rx="6" style="fill:#d7ebf6"/>${Object.entries(CONT).map(([k, [nm, x, y, w, hh]]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" style="fill:${h.loc.includes(k) ? h.col : "#cfd6c4"};stroke:#fff;stroke-width:1.2"/><text x="${x + w / 2}" y="${y + hh / 2 + 2.5}" text-anchor="middle" style="font-size:6.3px;font-weight:700;fill:${h.loc.includes(k) ? "#fff" : "#3a4236"}">${nm}</text>`).join("")}</svg>`; }
function timeSVG(h) { const X = t => 10 + (4 - t) / 4 * 80; return `<svg viewBox="0 0 100 36" class="mini" role="img" aria-label="Frise : ${esc(h.epo)}"><line x1="10" y1="18" x2="90" y2="18" style="stroke:var(--ink);stroke-width:1.2"/>${[4, 3, 2, 1, 0].map(t => `<line x1="${X(t)}" y1="16" x2="${X(t)}" y2="20" style="stroke:var(--ink)"/><text x="${X(t)}" y="30" text-anchor="middle" style="font-size:7px;fill:var(--ink)">${t ? t + " Ma" : "auj."}</text>`).join("")}<rect x="${f1(X(h.t0))}" y="12" width="${f1(Math.max(1.6, X(h.t1) - X(h.t0)))}" height="12" rx="2" style="fill:${h.col}"/></svg>`; }
function sizeSVG(h) { const H2 = 58, base = 64, Y = m => base - m / 2 * H2, hm = (h.h[0] + h.h[1]) / 2; const body = `<g transform="translate(46 ${f1(base)}) scale(${(hm * H2 / 2 / 33.2).toFixed(3)})"><circle cx="0" cy="-30" r="3.2"/><path d="M-3,-26 L3,-26 L4.5,-14 L2.6,-14 L2,0 L0.4,0 L0,-12 L-0.4,0 L-2,0 L-2.6,-14 L-4.5,-14 Z"/></g>`; return `<svg viewBox="0 0 100 70" class="mini" role="img" aria-label="Taille moyenne : ${esc(h.hTxt)}"><line x1="22" y1="${base}" x2="22" y2="${Y(2)}" style="stroke:var(--ink)"/>${[0, 1, 2].map(m => `<line x1="20" y1="${f1(Y(m))}" x2="24" y2="${f1(Y(m))}" style="stroke:var(--ink)"/><text x="18" y="${f1(Y(m) + 2)}" text-anchor="end" style="font-size:7px;fill:var(--ink)">${m} m</text>`).join("")}<line x1="22" y1="${base}" x2="80" y2="${base}" style="stroke:var(--ink)"/><g style="fill:${h.col}">${body}</g><line x1="58" y1="${f1(Y(h.h[0]))}" x2="74" y2="${f1(Y(h.h[0]))}" style="stroke:${h.col};stroke-dasharray:2 1.5"/><line x1="58" y1="${f1(Y(h.h[1]))}" x2="74" y2="${f1(Y(h.h[1]))}" style="stroke:${h.col};stroke-dasharray:2 1.5"/></svg>`; }
function brainSVG(h) { const top = 8, bot = 62, Y = v => bot - v / 1600 * (bot - top); return `<svg viewBox="0 0 100 70" class="mini" role="img" aria-label="Volume du crâne : ${esc(h.crTxt)}"><path d="M34,${top} L34,${bot} Q34,66 38,66 L62,66 Q66,66 66,${bot} L66,${top}" style="fill:none;stroke:var(--ink);stroke-width:1.4"/><rect x="35" y="${f1(Y(h.cr))}" width="30" height="${f1(bot - Y(h.cr) + 3)}" style="fill:${h.col};opacity:.85"/>${[0, 500, 1000, 1500].map(v => `<line x1="66" y1="${f1(Y(v))}" x2="70" y2="${f1(Y(v))}" style="stroke:var(--ink)"/><text x="72" y="${f1(Y(v) + 2.5)}" style="font-size:7px;fill:var(--ink)">${v ? fmt(v) : "0"}</text>`).join("")}<text x="50" y="${f1(Y(h.cr) - 2)}" text-anchor="middle" style="font-size:7.5px;font-weight:800;fill:var(--ink)">${fmt(h.cr)} cm³</text></svg>`; }
WID.fiches = el => {
  const X = xst(); X.fv = X.fv || {};
  let cur = HK(X.fcur) ? X.fcur : "austr";
  el.innerHTML = `<p class="lead">${nb("Choisis une espèce : sa fiche indique où et quand elle a vécu, sa taille, le volume de son crâne et ses activités. Ouvre les cinq fiches.")}</p>
    <div class="seg hsel" role="group" aria-label="Espèces">${HOM.map(h => `<button type="button" data-h="${h.k}"><i>${h.nm}</i><span class="fvu" data-fvu></span></button>`).join("")}</div><div class="fiche" aria-live="polite"></div><p class="readout"></p>`;
  const paint = () => {
    const h = HK(cur); X.fv[cur] = 1; X.fcur = cur; keep();
    press(el, "h", cur); $$("[data-h]", el).forEach(b => { $("[data-fvu]", b).textContent = X.fv[b.dataset.h] ? " ✓" : ""; });
    $(".fiche", el).innerHTML = `<div class="fh" style="--hc:${h.col}"><p class="fn"><i>${h.nm}</i></p><p class="fe">${nb(h.ex)}</p></div>
      <div class="fgrid"><figure><figcaption>📍 Localisation</figcaption>${mapSVG(h)}<p>${nb(h.locTxt)}</p></figure><figure><figcaption>⏳ Époque</figcaption>${timeSVG(h)}<p>${nb(h.epo)}</p></figure>
      <figure><figcaption>📏 Taille moyenne</figcaption>${sizeSVG(h)}<p>${nb(h.hTxt)}</p></figure><figure><figcaption>🧠 Volume du crâne</figcaption>${brainSVG(h)}<p>${nb(h.crTxt)}</p></figure></div>
      <div class="fact"><p class="ft">🔨 Activités</p><ul class="ul">${h.act.map(a => `<li>${nb(a)}</li>`).join("")}</ul></div>`;
    $(".readout", el).innerHTML = nb(`Fiches ouvertes : <b>${Object.keys(X.fv).length}/5</b>. Valeurs arrondies : ce sont des ordres de grandeur.`);
  };
  $$("[data-h]", el).forEach(b => b.onclick = () => { cur = b.dataset.h; paint(); });
  paint();
};

/* ---------- le tableau de comparaison, rempli avec les réponses de l'élève ---------- */
const COLS = ["Localisation", "Époque", "Taille moyenne", "Taille du crâne", "Activités"];
const EPO_V = HOM.map(h => h.epo), CR_V = HOM.map(h => h.crTxt), H_V = HOM.map(h => h.hTxt), ACT_V = HOM.map(h => h.actS);
function myTable() {
  const A = (IT().b1 || {}).v || {}, B = (IT().b2 || {}).v || {}, get = (o, i, L) => o && o[i] !== undefined ? L[o[i]] : null;
  return HOM.map((h, i) => [get(A[0], i, LOCCH), get(A[1], i, EPO_V), get(B[1], i, H_V), get(B[0], i, CR_V), get(B[2], i, ACT_V)]);
}
const short = v => v && (/^entre /.test(v) ? v.replace(/^entre /, "").replace(/ et /, " à ") : v).replace(/ millions? d'années/, " Ma").replace(/ à aujourd'hui/, " à auj.").replace(/ \(jusqu'à 1 100 cm³ chez les plus récents\)/, " (jusqu'à 1 100)").replace(/^environ 1,70 m \(1,60 à 1,80 m\)$/, "1,60 à 1,80 m").replace(/(\d) (Ma|cm³)/g, "$1" + NB + "$2");
LIVE.table = (W, F) => {
  const T = myTable(), cell = v => v ? nb(esc(v)) : `<span class="muted">?</span>`;
  if (W < F * 44) return `<div class="tcards">${HOM.map((h, i) => `<div class="tcard" style="--hc:${h.col}"><p class="tcn"><i>${h.nm}</i></p>${COLS.map((c, j) => `<p><b>${c}</b> : ${cell(T[i][j])}</p>`).join("")}</div>`).join("")}</div>`;
  return `<div class="tablewrap"><table class="t htab"><thead><tr><th>Espèce</th>${COLS.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${HOM.map((h, i) => `<tr><td style="border-left:5px solid ${h.col}"><i><b>${h.nm}</b></i></td>${T[i].map(v => `<td>${cell(short(v))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
};

/* ======================= 3 · La frise : qui vivait à quelle époque ? ======================= */
const PAIRS = [["habilis", "erectus"], ["erectus", "neand"], ["neand", "sapiens"]];
const aliveAt = t => HOM.filter(h => t <= h.t0 + 1e-9 && t >= h.t1 - 1e-9);
WID.frise = el => {
  const X = xst(); X.coex = X.coex || {};
  let t = typeof X.ft === "number" ? X.ft : 3, zoom = !!X.fz;
  el.innerHTML = `<p class="lead">${nb("Déplace le curseur dans le temps : la frise indique quelles espèces vivaient à cette époque. Cherche des moments où plusieurs espèces humaines vivaient en même temps.")}</p>
    <div class="field"><label>Il y a…<input type="range" data-t aria-label="Époque, de 4 millions d'années à aujourd'hui"></label></div>
    <div class="row"><button type="button" class="btn ghost" data-st="-1" aria-label="Plus ancien">◀ Plus ancien</button><button type="button" class="btn ghost" data-st="1" aria-label="Plus récent">Plus récent ▶</button><button type="button" class="btn ghost" data-z aria-pressed="false"></button></div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="coex"></div>
    <p class="kicker" style="margin-top:.6rem">Le volume du crâne (valeurs moyennes des fiches)</p><div class="chartbox"></div>`;
  const span = () => zoom ? 1 : 4, step = () => zoom ? 0.01 : 0.05;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.88, L = F * 0.6, R = F * 0.6, w = W - L - R, rh = F * 1.55, top = F * 0.6, H = top + rh * HOM.length + F * 2.4, X2 = v => L + (span() - v) / span() * w, cl = v => Math.max(L, Math.min(L + w, X2(v)));
    let g = "", gl = "";
    HOM.forEach((h, i) => { const y = top + i * rh, x0 = cl(h.t0), x1 = cl(h.t1), vis = h.t1 < span(); const on = t <= h.t0 && t >= h.t1;
      if (vis) g += `<rect x="${f1(x0)}" y="${f1(y + rh * 0.15)}" width="${f1(Math.max(4, x1 - x0))}" height="${f1(rh * 0.7)}" rx="5" style="fill:${h.col};opacity:${on ? 1 : 0.45}"/>`;
      const lx = vis ? (x0 > L + w * 0.55 ? x0 - 6 : x1 + 6) : L + w - 4, anc = vis ? (x0 > L + w * 0.55 ? "end" : "start") : "end";
      gl += sX(lx, y + rh * 0.62, h.nm + (vis ? "" : " (avant)"), anc, tk, `style="font-style:italic;font-weight:${on ? 800 : 600};paint-order:stroke;stroke:var(--surface);stroke-width:4px"`); });
    const yb = top + rh * HOM.length + F * 0.2;
    g += `<line x1="${f1(L)}" y1="${f1(yb)}" x2="${f1(L + w)}" y2="${f1(yb)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
    const ticks = zoom ? (w < F * 20 ? [1, 0.6, 0.3, 0] : [1, 0.8, 0.6, 0.4, 0.2, 0]) : [4, 3, 2, 1, 0];
    ticks.forEach(v => { g += `<line x1="${f1(X2(v))}" y1="${f1(yb)}" x2="${f1(X2(v))}" y2="${f1(yb + 5)}" style="stroke:var(--ink)"/>` + sX(X2(v), yb + F * 1.0, v === 0 ? "auj." : zoom ? (v === 1 ? "1 Ma" : fmt(v * 1000) + " 000") : v + " Ma", v === 1 && zoom ? "start" : "middle", tk * 0.92); });
    g += sX(L + w / 2, H - F * 0.2, zoom ? "Il y a … années" : "Il y a … millions d'années (Ma)", "middle", tk * 0.92, 'font-weight="700"');
    g += `<line x1="${f1(X2(t))}" y1="${f1(top - 4)}" x2="${f1(X2(t))}" y2="${f1(yb)}" style="stroke:var(--bad);stroke-width:2.5"/>` + gl;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Frise : époque de chaque espèce. Le curseur rouge est placé il y a ${esc(fmtMa(t))}.">${g}</svg>`;
  });
  const chart = () => mountChart($(".chartbox", el), { type: "bar", title: "Volume du crâne", alt: "Diagramme en barres : volume moyen du crâne de chaque espèce, en centimètres cubes.", categories: ["Australo.", "habilis", "erectus", "Néandertal", "sapiens"], series: [{ name: "Volume du crâne (cm³)", color: "c1", values: HOM.map(h => h.cr) }], yMax: 1600, yStep: 400, xTitle: "Espèce", yTitle: "Volume du crâne (cm³)", unit: "cm³", rotate: true });
  const upd = () => {
    const inp = $("[data-t]", el); inp.min = 0; inp.max = span(); inp.step = step(); inp.value = span() - Math.min(t, span()); if (t > span()) t = span();
    const A = aliveAt(t); PAIRS.forEach(([a, b]) => { if (A.some(h => h.k === a) && A.some(h => h.k === b)) X.coex[a + "+" + b] = 1; }); X.ft = t; X.fz = zoom; keep();
    $(".readout", el).innerHTML = nb(`Il y a <b>${fmtMa(t)}</b> vivai${A.length > 1 ? "ent" : "t"} : ${A.length ? A.map(h => `<b><i>${h.nm}</i></b>`).join(" et ") : "aucune des cinq espèces du tableau"}.`);
    const n = Object.keys(X.coex).length;
    $(".coex", el).innerHTML = `<p class="lead">${nb(`Moments trouvés où deux espèces vivaient en même temps : <b>${n}</b>${n ? " (" + Object.keys(X.coex).map(p => p.split("+").map(k => HK(k).nm).join(" et ")).join(" ; ") + ")" : ""}.`)}</p>`;
    const zb = $("[data-z]", el); zb.textContent = zoom ? "Revenir à 4 millions d'années" : "🔍 Zoom sur le dernier million d'années"; zb.setAttribute("aria-pressed", zoom); fig.draw();
  };
  $("[data-t]", el).oninput = e => { t = Math.round((span() - +e.target.value) / step()) * step(); upd(); };
  $$("[data-st]", el).forEach(b => b.onclick = () => { t = Math.max(0, Math.min(span(), Math.round((t - +b.dataset.st * step()) / step()) * step())); upd(); });
  $("[data-z]", el).onclick = () => { zoom = !zoom; if (zoom && t > 1) t = 0.5; upd(); };
  chart(); upd();
};
