/* ===== 3e SVT · Chapitre 2 · Activité 6 · L'arbre du vivant : arbre interactif, remonter le temps =====
   D'après la fiche « Activité 6 · Lire l'arbre du vivant » du professeur (doc 4 : l'arbre du vivant).
   L'arbre est redessiné (même topologie, moins de groupes) ; ses ancêtres communs ne sont pas datés. */
Store.key = "svt3-evo-act6-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const BG = "#f4efe2", INK = "#102a33", ORA = "#e07b00", HA = "#1f6f4a", HB = "#7b3fa0";
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };

/* ---------- l'arbre (topologie du doc 4, simplifiée) ; u = unicellulaire, p = pluricellulaire, up = les deux ---------- */
const lf = (k, nm, u) => ({ k, nm, u });
const TREE = { ch: [lf("bact", "Bactéries", "u"), lf("arch", "Archées", "u"),
  { ch: [
    { ch: [{ lab: "Végétaux verts", ch: [lf("algv", "Algues vertes", "up"), { ch: [lf("mous", "Mousses", "p"), { ch: [lf("foug", "Fougères", "p"), { ch: [lf("coni", "Conifères", "p"), lf("pfl", "Plantes à fleurs", "p")] }] }] }] }, lf("algb", "Algues brunes", "p"), lf("cil", "Ciliés", "u")] },
    { ch: [lf("champ", "Champignons", "up"), { lab: "Animaux", ch: [lf("cnid", "Cnidaires (méduses)", "p"),
      { ch: [{ ch: [lf("moll", "Mollusques", "p"), lf("anne", "Annélides (vers de terre)", "p")] }, { ch: [lf("arach", "Arachnides", "p"), { ch: [lf("crus", "Crustacés", "p"), lf("ins", "Insectes", "p")] }] }] },
      { ch: [lf("echi", "Échinodermes (oursins)", "p"), { lab: "Vertébrés", ch: [lf("req", "Requins et raies", "p"), { ch: [lf("pnr", "Poissons à nageoires rayonnées", "p"), { ch: [lf("coel", "Cœlacanthe", "p"), { lab: "Tétrapodes", ch: [lf("amph", "Amphibiens", "p"), { ch: [lf("mamm", "Mammifères", "p"), { ch: [lf("tort", "Tortues", "p"), { ch: [lf("lez", "Lézards et serpents", "p"), { ch: [lf("croc", "Crocodiliens", "p"), lf("dino", "Dinosaures (dont les oiseaux)", "p")] }] }] }] }] }] }] }] }] }] }] }] }] };
const LEAVES = [], NODES = [];
(function index(n, par, d) { n.par = par; n.d = d; if (n.k) { n.i = LEAVES.length; LEAVES.push(n); return; } NODES.push(n); n.ch.forEach(c => index(c, n, d + 1)); })(TREE, null, 0);
const DEPTH = Math.max(...LEAVES.map(l => l.d));
const LK = k => LEAVES.find(l => l.k === k);
const anc = n => { const a = []; while (n) { a.push(n); n = n.par; } return a; };
function lca(a, b) { const A = anc(a); let n = b; while (n && !A.includes(n)) n = n.par; return n; }
const under = n => n.k ? [n] : n.ch.flatMap(under);
/* rang d'un nœud dans le temps : profondeur maximale de ses feuilles (pour « remonter le temps ») */
NODES.forEach(n => { n.leafD = Math.max(...under(n).map(l => l.d)); });

/* ---------- dessin de l'arbre : feuilles à droite, racine à gauche ---------- */
function treeSVG(W, F, o) {
  o = o || {}; const tk = TK(F) * 0.92, rh = Math.max(44, F * 2.05), top = F * 0.6, H = top + rh * LEAVES.length + F * 0.4;
  const nameW = Math.min(W * 0.58, F * 14), x0 = F * 1.1, x1 = W - nameW - F * 0.3, step = (x1 - x0) / DEPTH;
  const X = n => n.k ? x1 : x0 + n.d * step, Y = n => { if (n.k) return top + rh * (n.i + 0.5); if (n._y === undefined) { const ys = n.ch.map(Y); n._y = (Math.min(...ys) + Math.max(...ys)) / 2; } return n._y; };
  const cut = o.cut === undefined ? 1e9 : o.cut; /* « remonter le temps » : on ne trace que les nœuds de rang < cut */
  const onA = o.a ? anc(o.a) : [], onB = o.b ? anc(o.b) : [], L = o.a && o.b ? lca(o.a, o.b) : null;
  let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/>`, labs = "";
  const col = n => onA.includes(n) && onB.includes(n) ? INK : onA.includes(n) ? HA : onB.includes(n) ? HB : "#8b7b66";
  const vis = n => n.k ? true : n.d < cut;
  const draw = n => { if (n.k) return; const px = X(n), py = Y(n);
    n.ch.forEach(c => { const cx = vis(c) ? X(c) : x1, cy = Y(c), cc = col(c), w = cc === "#8b7b66" ? 2 : 4;
      if (!vis(c)) { /* lignée qui se prolonge jusqu'aux feuilles sans nœud visible */ }
      g += `<path d="M${f1(px)},${f1(py)} L${f1(px)},${f1(cy)} L${f1(cx)},${f1(cy)}" style="fill:none;stroke:${cc};stroke-width:${w};stroke-linejoin:round"/>`;
      if (!c.k && !vis(c)) under(c).forEach(l => { g += `<path d="M${f1(cx - 1)},${f1(cy)} L${f1(cx)},${f1(Y(l))}" style="fill:none;stroke:#8b7b66;stroke-width:1.2;stroke-dasharray:3 3"/>`; });
      if (vis(c)) draw(c); });
    const isL = n === L; g += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${isL ? 9 : n.par ? 4.5 : 8}" style="fill:${ORA};stroke:${isL ? INK : "none"};stroke-width:${isL ? 3 : 0}"/>`;
    if (n.lab && o.labs !== false) labs += sX(px + 6, py - 6, n.lab, "start", tk * 0.9, `font-weight="800" style="fill:#7a2e8e;paint-order:stroke;stroke:${BG};stroke-width:4px"`); };
  draw(TREE);
  labs += sX(x0 - F * 0.3, Y(TREE) - F * 0.7, "LUCA, ancêtre commun", "start", tk * 0.85, `font-weight="800" style="paint-order:stroke;stroke:${BG};stroke-width:4px"`);
  LEAVES.forEach(l => { const y = Y(l), on = l === o.a ? HA : l === o.b ? HB : null;
    g += `<g data-leaf="${l.k}" role="button" tabindex="0" aria-label="${esc(l.nm)}" style="cursor:pointer"><rect x="${f1(x1 - 4)}" y="${f1(y - rh / 2 + 2)}" width="${f1(W - x1)}" height="${f1(rh - 4)}" rx="8" style="fill:${on ? (on === HA ? "#d7efe0" : "#eadcf3") : "transparent"};stroke:${on || "transparent"};stroke-width:2"/>`;
    g += `<polygon points="${f1(x1 - 2)},${f1(y - 5)} ${f1(x1 + 6)},${f1(y)} ${f1(x1 - 2)},${f1(y + 5)}" style="fill:${col(l)}"/>`;
    const sq = o.cells ? (l.u === "u" ? ["#a3195b"] : l.u === "p" ? ["#7fb800"] : ["#a3195b", "#7fb800"]) : [];
    sq.forEach((c, j) => { g += `<rect x="${f1(x1 + 10 + j * 12)}" y="${f1(y - 5)}" width="10" height="10" style="fill:${c}"/>`; });
    const tx = x1 + 12 + sq.length * 12, avail = W - tx - 6, wd = (t, z) => t.length * z * 0.56;
    let lines = [l.nm], z = tk;
    if (wd(l.nm, z) > avail) { const sp = [...l.nm.matchAll(/ /g)].map(m => m.index); if (sp.length) { const c = sp.reduce((b, i) => Math.abs(i - l.nm.length / 2) < Math.abs(b - l.nm.length / 2) ? i : b); lines = [l.nm.slice(0, c), l.nm.slice(c + 1)]; } }
    while (z > 12 && Math.max(...lines.map(t => wd(t, z))) > avail) z -= 0.5;
    lines.forEach((t, j) => { g += sX(tx, y + z * 0.35 + (j - (lines.length - 1) / 2) * z * 1.05, t, "start", z, `font-weight="${on ? 800 : 600}"`); });
    g += `</g>`; });
  NODES.forEach(n => { delete n._y; });
  return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Arbre du vivant : ${LEAVES.length} groupes reliés par leurs ancêtres communs.${L ? " Dernier ancêtre commun de " + o.a.nm + " et " + o.b.nm + " allumé." : ""}">${g + labs}</svg>`;
}

/* ======================= 1 · L'arbre à explorer ======================= */
WID.arbre = el => {
  const X = xst(); X.pairs = X.pairs || {};
  let a = LK(X.ta) || null, b = LK(X.tb) || null, cells = !!X.tc;
  el.innerHTML = `<p class="lead">${nb("Touche un groupe (en vert), puis un second (en violet) : leurs deux lignées s'allument et leur dernier ancêtre commun est entouré. Compare au moins trois paires de groupes.")}</p>
    <div class="row"><button type="button" class="btn ghost" data-cells aria-pressed="false"></button><button type="button" class="btn ghost" data-clr>Effacer</button></div>
    <p class="readout" aria-live="polite"></p><div class="figbox"></div>
    <p class="cap">${nb("Arbre simplifié d'après le doc 4 : chaque point orange est un ancêtre commun. Les longueurs des branches n'indiquent pas de durée.")}</p>`;
  const host = $(".figbox", el);
  const fig = liveSVG(host, (W, F) => treeSVG(W, F, { a, b, cells }));
  const paint = () => { X.ta = a && a.k; X.tb = b && b.k; X.tc = cells; if (a && b) X.pairs[[a.k, b.k].sort().join("+")] = 1; keep(); fig.draw();
    const cb = $("[data-cells]", el); cb.textContent = cells ? "Masquer unicellulaire / pluricellulaire" : "Afficher unicellulaire / pluricellulaire"; cb.setAttribute("aria-pressed", cells);
    const n = Object.keys(X.pairs).length, L = a && b ? lca(a, b) : null;
    $(".readout", el).innerHTML = nb((a && b ? `<b style="color:${HA}">${a.nm}</b> et <b style="color:${HB}">${b.nm}</b> : leur dernier ancêtre commun est entouré${L && L.lab ? ` (à la base du groupe « ${L.lab} »)` : ""}.` : a ? `<b style="color:${HA}">${a.nm}</b> : touche maintenant un second groupe.` : "Touche un premier groupe.") + ` Paires comparées : <b>${n}</b>.` + (cells ? ` <span class="sq u"></span> unicellulaire · <span class="sq p"></span> pluricellulaire` : "")); };
  host.addEventListener("click", e => { const g = e.target.closest("[data-leaf]"); if (!g) return; const l = LK(g.dataset.leaf); if (!a || (a && b)) { a = l; b = null; } else if (l !== a) b = l; paint(); });
  host.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const g = e.target.closest("[data-leaf]"); if (g) { e.preventDefault(); g.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
  $("[data-cells]", el).onclick = () => { cells = !cells; X.tc0 = 1; paint(); };
  $("[data-clr]", el).onclick = () => { a = b = null; paint(); };
  paint();
};

/* ======================= 2 · Remonter le temps ======================= */
WID.temps = el => {
  const X = xst();
  el.innerHTML = `<p class="lead">${nb("Lance l'animation : on remonte le temps, et les lignées se rejoignent l'une après l'autre en leurs ancêtres communs.")}</p>
    <div class="row" data-ctl></div><p class="readout" aria-live="polite"></p><div class="figbox"></div>`;
  let p = 0;
  const cutOf = p => DEPTH + 1 - p * (DEPTH + 1);
  const fig = liveSVG($(".figbox", el), (W, F) => treeSVG(W, F, { cut: Math.max(0.0001, cutOf(p)), labs: false }));
  const upd = () => { fig.draw(); const c = cutOf(p), left = NODES.filter(n => n.d < c).length;
    if (p >= 0.999) { X.tp = 1; keep(); }
    $(".readout", el).innerHTML = nb(p >= 0.999 ? "Toutes les lignées se rejoignent en <b>un seul ancêtre commun</b> : LUCA." : p <= 0 ? "Aujourd'hui : tous les groupes et leurs ancêtres communs." : `On remonte le temps… ancêtres communs encore visibles : <b>${left}</b>.`); };
  animCtl($("[data-ctl]", el), 8000, v => { p = v; if (document.body.contains(el)) upd(); });
};
