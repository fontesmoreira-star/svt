/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 1 « La place de l'Homme parmi les primates » =====
   Widgets : un « Phylogène » de Terminale (collection Archontes / primates, 9 espèces, 5 caractères à deux états) :
   matrice de caractères à remplir d'après les fiches des espèces, choix de l'extragroupe et coloriage des états dérivés,
   matrice en escalier (lignes à déplacer), arbre construit en branchant les espèces une à une sur les nœuds A à D,
   caractères et groupes posés en direct par les questions (LIVE), animation de l'histoire racontée par l'arbre,
   classification emboîtée à ouvrir et zoom sur les hominoïdes (limite de l'arbre). */
Store.key = "tes-th3-primates-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const f1 = v => (+v).toFixed(1);
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${(extra && extra.fill) || "var(--ink)"};font-size:${f1(size)}px;font-weight:${(extra && extra.w) || 700}">${esc(txt)}</text>`;
let _cv = null;
const txtW = (t, size) => { try { _cv = _cv || document.createElement("canvas").getContext("2d"); _cv.font = `700 ${size}px ${getComputedStyle(document.body).fontFamily}`; return _cv.measureText(t).width + size * 0.3; } catch (e) { return t.length * size * 0.6; } };
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();

/* ---------- les données : correction du professeur (matrice en escalier) ---------- */
/* état 0 = état de l'extragroupe (Toupaïe), état 1 = état dérivé. L'ordre des caractères est celui de la fiche. */
const CH = [
  { k: "nas", nm: "Appendice nasal", st: ["Truffe", "Nez"], sh: ["Truffe", "Nez"], der: "nez (sans truffe)" },
  { k: "orb", nm: "Orbites", st: ["Ouvertes", "Fermées"], sh: ["Ouvertes", "Fermées"], der: "orbites fermées" },
  { k: "pou", nm: "Pouce", st: ["Non opposable", "Opposable"], sh: ["Non opp.", "Opposable"], der: "pouce opposable" },
  { k: "que", nm: "Queue", st: ["Présente", "Absente"], sh: ["Présente", "Absente"], der: "queue absente (coccyx)" },
  { k: "doi", nm: "Terminaison des doigts", st: ["Griffes", "Ongles"], sh: ["Griffes", "Ongles"], der: "ongles plats" }];
const SP = [
  { k: "chimp", nm: "Chimpanzé", m: "11111", info: "Grand singe des forêts d'Afrique centrale et de l'Ouest. Nez sans truffe, aux narines sèches. Orbites fermées vers l'arrière par une paroi osseuse. Pouce opposable. Pas de queue : ses dernières vertèbres, soudées, forment un coccyx. Doigts terminés par des ongles plats." },
  { k: "gibbon", nm: "Gibbon", m: "11111", info: "Singe des forêts d'Asie du Sud-Est, qui se déplace en se balançant de branche en branche grâce à ses très longs bras. Nez sans truffe. Orbites fermées vers l'arrière. Pouce opposable. Aucune queue : il possède un coccyx. Ongles plats au bout des doigts." },
  { k: "gorille", nm: "Gorille", m: "11111", info: "Le plus grand des primates actuels, qui vit dans les forêts d'Afrique centrale. Nez sans truffe. Orbites fermées vers l'arrière. Pouce opposable. Pas de queue : il a un coccyx. Ongles plats." },
  { k: "homme", nm: "Homme", m: "11111", info: "Homo sapiens. Nez sans truffe. Orbites fermées vers l'arrière par une paroi osseuse. Pouce opposable aux autres doigts de la main. Pas de queue : les dernières vertèbres, soudées, forment le coccyx. Ongles plats." },
  { k: "maki", nm: "Maki", m: "00101", info: "Lémurien de Madagascar (maki catta), reconnaissable à sa longue queue annelée de noir et de blanc. Museau terminé par une truffe humide, comme celui d'un chien. Orbites ouvertes vers l'arrière (seulement entourées d'un anneau osseux). Pouce opposable. Ongles plats." },
  { k: "macaque", nm: "Macaque", m: "11101", info: "Singe d'Asie et d'Afrique du Nord. Nez sans truffe. Orbites fermées vers l'arrière. Pouce opposable. Il possède une queue. Ongles plats." },
  { k: "tarsier", nm: "Tarsier", m: "10101", info: "Petit primate nocturne des îles d'Asie du Sud-Est, aux yeux immenses. Nez sans truffe, aux narines sèches. Orbites ouvertes vers l'arrière (pas de paroi osseuse complète). Pouce opposable. Longue queue. Ongles plats." },
  { k: "toupaie", nm: "Toupaïe", m: "00000", info: "Petit mammifère d'Asie du Sud-Est qui ressemble à un écureuil. Ce n'est pas un primate. Museau terminé par une truffe humide. Orbites ouvertes vers l'arrière. Pouce non opposable. Longue queue touffue. Doigts terminés par des griffes." },
  { k: "orang", nm: "Orang-outan", m: "11111", info: "Grand singe roux des forêts de Bornéo et de Sumatra. Nez sans truffe. Orbites fermées vers l'arrière. Pouce opposable. Pas de queue : il a un coccyx. Ongles plats." }];
const spk = k => SP.find(s => s.k === k);
const nDer = s => [...s.m].filter(c => c === "1").length;
/* niveau = nœud où l'espèce se branche (0 : racine, extragroupe ; 1 à 4 : nœuds A à D) */
const LEVEL = { toupaie: 0, maki: 1, tarsier: 2, macaque: 3, chimp: 4, gibbon: 4, gorille: 4, homme: 4, orang: 4 };
const NODE = ["racine", "A", "B", "C", "D"];
const HOMS = ["orang", "gibbon", "gorille", "chimp", "homme"];
const BRANCH = ["①", "②", "③", "④"];
/* caractère dérivé → branche (① racine → A, ② A → B, ③ B → C, ④ C → D) */
const TRAIT_BR = [1, 2, 0, 3, 0];
const derList = s => CH.filter((c, i) => s.m[i] === "1").map(c => c.der);

/* ======================= 1 · La matrice de caractères ======================= */
const GIVEN = { chimp: 1 };      /* la ligne du chimpanzé est déjà remplie sur la fiche */
const mxS = () => { const X = xst(); if (!X.mx || typeof X.mx !== "object") X.mx = {}; return X.mx; };
const mxVal = sk => GIVEN[sk] ? spk(sk).m : (mxS()[sk] || "?????");
const mxErrors = () => { let e = 0, empty = 0; SP.forEach(s => { if (GIVEN[s.k]) return; const r = mxVal(s.k); CH.forEach((c, i) => { if (r[i] === "?") empty++; else if (r[i] !== s.m[i]) e++; }); }); return { e, empty, tot: (SP.length - 1) * CH.length }; };
const mxOk = () => { const r = mxErrors(); return !r.e && !r.empty && !!xst().mxChk; };
const narrowOf = (el, em) => (el.clientWidth || 600) < fsPx() * em;
WID.mat = el => {
  const X = xst(); let info = null, marks = false;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Touche une case pour choisir l'état du caractère (touche encore pour changer). Le bouton 📄 ouvre la fiche de l'espèce : lis-la pour remplir sa ligne. La ligne du chimpanzé est déjà remplie, comme sur ta fiche.")}</p>
    <div class="tablewrap mxw"></div><div class="mxinfo" aria-live="polite"></div>
    <div class="row"><button type="button" class="btn" data-chk>✔ Vérifier mon tableau</button></div><p class="readout" aria-live="polite"></p></div>`;
  const host = $(".mxw", el);
  const paint = () => {
    const narrow = narrowOf(host, 30), M = mxS();
    const cell = (s, c, i) => {
      const v = mxVal(s.k)[i], g = GIVEN[s.k], bad = marks && !g && v !== "?" && v !== s.m[i], ok = marks && !g && v === s.m[i];
      const lab = v === "?" ? "?" : (narrow ? c.sh : c.st)[+v];
      return `<button type="button" class="mxc ${v === "?" ? "" : "off"} ${g ? "given" : ""} ${bad ? "is-bad" : ""}" ${g ? "disabled" : ""} data-s="${s.k}" data-i="${i}" aria-label="${esc(s.nm + " : " + c.nm + " : " + (v === "?" ? "pas encore rempli" : c.st[+v]) + (g ? " (donné)" : "") + (bad ? ", à corriger" : ""))}">${narrow ? `<span class="cn">${c.nm}</span>` : ""}<span class="cv">${lab}</span>${bad ? `<span class="mk">✗</span>` : ok ? `<span class="mk ok">✓</span>` : ""}</button>`;
    };
    const spBtn = s => `<button type="button" class="mxsp" data-info="${s.k}" aria-pressed="${info === s.k}" aria-label="Fiche de l'espèce : ${s.nm}">${s.nm} <span aria-hidden="true">📄</span></button>`;
    const infoBox = s => `<div class="box info"><p class="lab">📄 ${s.nm}</p><p>${nb(s.info)}</p></div>`;
    if (narrow) host.innerHTML = `<div class="mxcards">${SP.map(s => `<div class="mxcard">${spBtn(s)}${info === s.k ? infoBox(s) : ""}<div class="mxrow">${CH.map((c, i) => cell(s, c, i)).join("")}</div></div>`).join("")}</div>`;
    else host.innerHTML = `<table class="mx"><thead><tr><th scope="col">Espèce</th>${CH.map(c => `<th scope="col">${c.nm}</th>`).join("")}</tr></thead><tbody>${SP.map(s => `<tr><th scope="row">${spBtn(s)}</th>${CH.map((c, i) => `<td>${cell(s, c, i)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    $$("[data-s]", el).forEach(b => b.onclick = () => { const sk = b.dataset.s, i = +b.dataset.i, r = mxVal(sk).split(""); r[i] = r[i] === "0" ? "1" : "0"; M[sk] = r.join(""); marks = false; keep(); paint(); const n = $(`[data-s="${sk}"][data-i="${i}"]`, el); if (n) n.focus(); });
    $$("[data-info]", el).forEach(b => b.onclick = () => { info = info === b.dataset.info ? null : b.dataset.info; arr(X, "mxInfo"); if (info && !X.mxInfo.includes(info)) X.mxInfo.push(info); keep(); paint(); });
    $(".mxinfo", el).innerHTML = info && !narrow ? infoBox(spk(info)) : "";
    const r = mxErrors();
    $(".readout", el).innerHTML = nb(r.empty ? `Cases remplies : <b>${r.tot - r.empty}/${r.tot}</b>.` : marks ? (r.e ? `✗ <b>${r.e}</b> case(s) à corriger (marquées ✗). Relis la fiche de l'espèce.` : "✓ Tableau juste !") : X.mxChk && !r.e ? "✓ Tableau juste !" : "Tableau rempli : touche « Vérifier mon tableau ».");
  };
  $("[data-chk]", el).onclick = () => { const r = mxErrors(); marks = true; if (!r.empty) { if (X.mxFirst === undefined) X.mxFirst = r.e; if (!r.e) X.mxChk = 1; } keep(); paint(); };
  if (window.ResizeObserver) { let lw = 0; new ResizeObserver(() => { const w = host.clientWidth; if (Math.abs(w - lw) > 30) { lw = w; paint(); } }).observe(host); }
  paint();
};

/* ======================= 2 · Polariser (extragroupe, états dérivés) et ranger en escalier ======================= */
const ORD0 = SP.map(s => s.k);
const ordS = () => { const X = xst(); if (!Array.isArray(X.ord) || X.ord.length !== SP.length) X.ord = ORD0.slice(); return X.ord; };
const colS = () => { const X = xst(); if (!X.col || typeof X.col !== "object") X.col = {}; return X.col; };
const colVal = sk => colS()[sk] || "00000";
const colErr = () => SP.reduce((n, s) => s.k === "toupaie" ? n : n + CH.filter((c, i) => colVal(s.k)[i] !== s.m[i]).length, 0);
const colOk = () => xst().og === "toupaie" && colErr() === 0;
const ordOk = () => { const o = ordS(); if (o[o.length - 1] !== "toupaie") return false; for (let i = 1; i < o.length; i++) if (nDer(spk(o[i])) > nDer(spk(o[i - 1]))) return false; return true; };
const polDone = () => { const X = xst(); return X.og === "toupaie" && !!X.colChk && colOk() && !!X.ordChk && ordOk(); };
WID.pol = el => {
  const X = xst(); let msg = "", cmarks = false, omarks = false;
  el.innerHTML = `<div class="hw"><div class="box"><p class="lab">① Choisis l'extragroupe</p><p class="sm">${nb("Une espèce extérieure au groupe étudié (les primates) : ses états de caractères servent de référence, ce sont les états ancestraux.")}</p><div class="seg pseg" role="group" aria-label="Extragroupe">${SP.map(s => `<button type="button" data-og="${s.k}">${s.nm}</button>`).join("")}</div><p class="ogmsg sm" aria-live="polite"></p></div>
    <div class="polz"></div></div>`;
  const zone = $(".polz", el);
  const paint = () => {
    $$("[data-og]", el).forEach(b => b.setAttribute("aria-pressed", X.og === b.dataset.og));
    $(".ogmsg", el).innerHTML = nb(msg || (X.og === "toupaie" ? "✓ Le Toupaïe est l'extragroupe : sa ligne passe en bleu, en bas du tableau." : ""));
    if (X.og !== "toupaie") { zone.innerHTML = `<p class="locked">🔒 Choisis d'abord l'extragroupe.</p>`; return; }
    const o = ordS(), C = colS(), narrow = narrowOf(zone, 34), ce = colErr();
    const cell = (s, c, i) => {
      if (s.k === "toupaie") return `<span class="mxc og">${narrow ? `<span class="cn">${c.nm}</span>` : ""}<span class="cv">${(narrow ? c.sh : c.st)[0]}</span></span>`;
      const on = colVal(s.k)[i] === "1", bad = cmarks && on !== (s.m[i] === "1");
      return `<button type="button" class="mxc ${on ? "on" : "off"} ${bad ? "is-bad" : ""}" data-c="${s.k}" data-i="${i}" aria-pressed="${on}" aria-label="${esc(s.nm + " : " + c.st[+s.m[i]] + " : " + (on ? "coloré comme état dérivé" : "non coloré") + (bad ? ", à corriger" : ""))}">${narrow ? `<span class="cn">${c.nm}</span>` : ""}<span class="cv">${(narrow ? c.sh : c.st)[+s.m[i]]}</span>${bad ? `<span class="mk">✗</span>` : ""}</button>`;
    };
    const cnt = s => s.k === "toupaie" ? 0 : [...colVal(s.k)].filter(x => x === "1").length;
    const mv = (s, j) => s.k === "toupaie" && j === o.length - 1 ? `<span class="mvz"></span>` : `<span class="mvz"><button type="button" class="mv" data-up="${s.k}" ${j === 0 ? "disabled" : ""} aria-label="Monter la ligne ${esc(s.nm)}">▲</button><button type="button" class="mv" data-dn="${s.k}" ${j === o.length - 1 ? "disabled" : ""} aria-label="Descendre la ligne ${esc(s.nm)}">▼</button></span>`;
    const badRow = j => omarks && j > 0 && nDer(spk(o[j])) > nDer(spk(o[j - 1]));
    const name = (s, j) => `<span class="pname ${s.k === "toupaie" ? "ogn" : ""} ${badRow(j) ? "is-bad" : ""}">${s.nm}${badRow(j) ? " ✗" : ""}</span>`;
    let tab;
    if (narrow) tab = `<div class="mxcards">${o.map((k, j) => { const s = spk(k); return `<div class="mxcard ${k === "toupaie" ? "ogc" : ""}"><div class="phead">${name(s, j)}<span class="pcnt">${cnt(s)} jaune(s)</span>${mv(s, j)}</div><div class="mxrow">${CH.map((c, i) => cell(s, c, i)).join("")}</div></div>`; }).join("")}</div>`;
    else tab = `<table class="mx pol"><thead><tr><th scope="col">Espèce</th>${CH.map(c => `<th scope="col">${c.nm}</th>`).join("")}<th scope="col">Cases jaunes</th><th scope="col">Déplacer</th></tr></thead><tbody>${o.map((k, j) => { const s = spk(k); return `<tr class="${k === "toupaie" ? "ogr" : ""}"><th scope="row">${name(s, j)}</th>${CH.map((c, i) => `<td>${cell(s, c, i)}</td>`).join("")}<td class="n pcnt">${cnt(s)}</td><td>${mv(s, j)}</td></tr>`; }).join("")}</tbody></table>`;
    zone.innerHTML = `<div class="box"><p class="lab">② Colorie en jaune les états dérivés</p><p class="sm">${nb("Un état est dérivé s'il est différent de celui de l'extragroupe (ligne bleue). Touche chaque case concernée.")}</p></div>
      <div class="tablewrap">${tab}</div>
      <div class="row"><button type="button" class="btn" data-cchk>✔ Vérifier les couleurs</button></div><p class="readout cread" aria-live="polite"></p>
      <div class="box"><p class="lab">③ Range le tableau en escalier</p><p class="sm">${nb("Avec ▲ et ▼, place en haut les espèces qui ont le plus d'états dérivés et garde l'extragroupe sur la dernière ligne : les cases jaunes doivent dessiner un escalier.")}</p></div>
      <div class="row"><button type="button" class="btn" data-ochk>✔ Vérifier l'escalier</button></div><p class="readout oread" aria-live="polite"></p>`;
    $(".cread", zone).innerHTML = nb(cmarks ? (ce ? `✗ <b>${ce}</b> case(s) mal coloriée(s) (marquées ✗).` : "✓ Couleurs justes : chaque case jaune est un état dérivé.") : X.colChk && !ce ? "✓ Couleurs justes." : "");
    $(".oread", zone).innerHTML = nb(omarks ? (ordOk() ? "✓ Matrice en escalier : les espèces les plus « dérivées » en haut, l'extragroupe en bas." : o[o.length - 1] !== "toupaie" ? "✗ L'extragroupe doit rester sur la dernière ligne." : "✗ Pas encore un escalier : une espèce (✗) a plus d'états dérivés que celle du dessus.") : X.ordChk && ordOk() ? "✓ Matrice en escalier." : "");
    $$("[data-c]", zone).forEach(b => b.onclick = () => { const sk = b.dataset.c, i = +b.dataset.i, r = colVal(sk).split(""); r[i] = r[i] === "1" ? "0" : "1"; C[sk] = r.join(""); cmarks = false; keep(); paint(); const n = $(`[data-c="${sk}"][data-i="${i}"]`, el); if (n) n.focus(); });
    const move = (k, d) => { const j = o.indexOf(k), t = j + d; if (t < 0 || t >= o.length) return; [o[j], o[t]] = [o[t], o[j]]; omarks = false; keep(); paint(); const n = $(`[data-${d < 0 ? "up" : "dn"}="${k}"]`, el); if (n && !n.disabled) n.focus(); };
    $$("[data-up]", zone).forEach(b => b.onclick = () => move(b.dataset.up, -1));
    $$("[data-dn]", zone).forEach(b => b.onclick = () => move(b.dataset.dn, 1));
    $("[data-cchk]", zone).onclick = () => { cmarks = true; if (X.colFirst === undefined) X.colFirst = colErr(); X.colChk = 1; keep(); paint(); };
    $("[data-ochk]", zone).onclick = () => { omarks = true; X.ordChk = 1; keep(); paint(); };
  };
  $$("[data-og]", el).forEach(b => b.onclick = () => {
    const k = b.dataset.og; arr(X, "ogTry"); if (!X.ogTry.includes(k)) X.ogTry.push(k);
    if (k === "toupaie") { X.og = k; msg = ""; const o = ordS(); o.splice(o.indexOf(k), 1); o.push(k); }
    else { X.og = undefined; msg = `✗ Le ${spk(k).nm.toLowerCase()} est un primate : il fait partie du groupe étudié, il ne peut pas servir de référence extérieure.`; }
    keep(); paint();
  });
  if (window.ResizeObserver) { let lw = 0; new ResizeObserver(() => { const w = el.clientWidth; if (Math.abs(w - lw) > 30) { lw = w; paint(); } }).observe(el); }
  paint();
};

/* ======================= 3 · L'arbre : dessin générique (racine à gauche, espèces à droite) ======================= */
/* lv : { espèce: niveau 1..4 } (le Toupaïe est toujours à la racine) ; opts : traits (texte par branche), groups (3 listes d'espèces), marks (espèces ✗),
   ghosts (emplacements vides), sel (nœud mis en valeur), clip (0..1 : part de l'arbre déjà « racontée »), tap (nœuds touchables) */
const ROW_ORDER = ["homme", "chimp", "gorille", "orang", "gibbon", "macaque", "tarsier", "maki"];
function treeLayout(lv, ghosts) {
  const rows = [];
  for (let L = 4; L >= 1; L--) { const sp = ROW_ORDER.filter(k => lv[k] === L); if (sp.length) sp.forEach(k => rows.push({ k, L })); else if (ghosts) rows.push({ k: null, L }); }
  rows.push({ k: "toupaie", L: 0 });
  return rows;
}
function treeSVG(W, F, lv, opts) {
  opts = opts || {};
  const tk = TK(F), rows = treeLayout(lv, opts.ghosts), n = rows.length, rh = Math.max(F * 1.55, 30), top = F * (opts.traits ? 1.5 : 0.9), xr = F * 0.4;
  const ng = opts.groups ? 3 : 0, gw = F * 0.95;
  const labW = Math.max(...SP.map(s => txtW(s.nm, tk))) + F * 0.6;
  const lw = Math.max(F * 7, Math.min(W - xr - labW - ng * gw - F * 0.2, F * 20)), xl = xr + lw, dx = (lw - F * 1.2) / 4.6;
  const y = i => top + i * rh, xn = L => xr + F * 0.9 + L * dx;
  /* y des nœuds : de la feuille vers la racine */
  const yn = [];
  for (let L = 4; L >= 0; L--) {
    const ch = rows.map((r, i) => r.L === L ? y(i) : null).filter(v => v !== null);
    if (L < 4 && yn[L + 1] !== undefined) ch.push(yn[L + 1]);
    yn[L] = ch.length ? (Math.min(...ch) + Math.max(...ch)) / 2 : undefined;
  }
  const clipX = opts.clip === undefined ? Infinity : xr + (xl - xr + F) * opts.clip;
  const ln = (x1, y1, x2, y2, dash, col) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="stroke:${col || "var(--ink)"};stroke-width:${dash ? 2 : 2.8};stroke-linecap:round;${dash ? "stroke-dasharray:5 5;opacity:.6" : ""}"/>`;
  let g = "", gg = "";
  g += ln(xr, yn[0], xn(0), yn[0]);
  for (let L = 0; L <= 4; L++) {
    if (yn[L] === undefined) continue;
    const ch = rows.map((r, i) => r.L === L ? { y: y(i), leaf: r } : null).filter(Boolean);
    const all = ch.map(c => c.y); if (L < 4 && yn[L + 1] !== undefined) all.push(yn[L + 1]);
    g += ln(xn(L), Math.min(...all), xn(L), Math.max(...all));
    ch.forEach(c => { g += ln(xn(L), c.y, xl, c.y, !c.leaf.k, c.leaf.k && (opts.marks || []).includes(c.leaf.k) ? "var(--bad)" : null); });
    if (L < 4 && yn[L + 1] !== undefined) g += ln(xn(L), yn[L + 1], xn(L + 1), yn[L + 1]);
  }
  /* nœuds */
  for (let L = 0; L <= 4; L++) {
    if (yn[L] === undefined) continue;
    const s = F * 0.42, on = opts.sel === L;
    const sq = `<rect x="${f1(xn(L) - s / 2)}" y="${f1(yn[L] - s / 2)}" width="${f1(s)}" height="${f1(s)}" style="fill:${on ? "var(--accent)" : "#f2c200"};stroke:var(--ink);stroke-width:1.2"/>`;
    const lab = L ? `<text x="${f1(xn(L) + s * 0.55)}" y="${f1(yn[L] + s * 0.55 + tk * 0.8)}" text-anchor="start" style="fill:var(--ink);font-size:${f1(tk * 0.95)}px;font-weight:800;paint-order:stroke;stroke:var(--surface);stroke-width:4px">${NODE[L]}</text>` : "";
    if (opts.tap && L >= 1) gg += `<g class="nd" data-nd="${L}" tabindex="0" role="button" aria-label="Brancher sur le nœud ${NODE[L]}"><circle cx="${f1(xn(L))}" cy="${f1(yn[L])}" r="${f1(Math.max(24, F * 0.9))}" style="fill:var(--accent);fill-opacity:${on ? 0.25 : 0.08};stroke:var(--accent);stroke-width:${on ? 2.5 : 1.2};stroke-dasharray:4 4"/>${sq}${lab}</g>`;
    else g += sq + lab;
  }
  /* caractères sur les branches */
  if (opts.traits) {
    const seg = [[xr, xn(1), yn[1]], [xn(1), xn(2), yn[2]], [xn(2), xn(3), yn[3]], [xn(3), xn(4), yn[4]]];
    seg.forEach(([a, b, yy], i) => {
      if (yy === undefined) return;
      const x = i === 0 ? (xn(0) + xn(1)) / 2 : (a + b) / 2, has = opts.traits[i] && opts.traits[i].length;
      g += `<line x1="${f1(x)}" y1="${f1(yy - F * 0.42)}" x2="${f1(x)}" y2="${f1(yy + F * 0.42)}" style="stroke:${has ? "var(--bad)" : "var(--muted)"};stroke-width:3.5"/>` + tX(x, yy - F * 0.6, BRANCH[i], "middle", tk, { fill: has ? "var(--bad)" : "var(--muted)", w: 800 });
    });
  }
  rows.forEach((r, i) => { if (r.k) g += tX(xl + F * 0.25, y(i) + tk * 0.35, spk(r.k).nm + ((opts.marks || []).includes(r.k) ? " ✗" : ""), "start", tk, { fill: (opts.marks || []).includes(r.k) ? "var(--bad)" : r.k === "toupaie" ? "var(--info)" : "var(--ink)", w: r.k === "homme" ? 800 : 700 }); else g += tX(xl + F * 0.25, y(i) + tk * 0.35, "…", "start", tk, { fill: "var(--muted)" }); });
  if (opts.groups) {
    const gx0 = xl + labW;
    opts.groups.forEach((sel, j) => {
      const col = `var(--c${j + 1})`, x = gx0 + j * gw, rr = (sel || []).map(k => rows.findIndex(r => r.k === k)).filter(v => v >= 0).sort((a, b) => a - b);
      let r0 = null; rr.forEach((r, q) => { if (r0 === null) r0 = r; if (rr[q + 1] !== r + 1) { g += `<line x1="${f1(x)}" y1="${f1(y(r0) - rh * 0.38)}" x2="${f1(x)}" y2="${f1(y(r) + rh * 0.38)}" style="stroke:${col};stroke-width:5;stroke-linecap:round"/>`; r0 = null; } });
      g += tX(x, top - F * 0.3, String(j + 1), "middle", tk * 0.85, { fill: col, w: 800 });
    });
  }
  const H = y(n - 1) + F * 1.2;
  if (opts.clip !== undefined) {
    const id = "tc" + Math.random().toString(36).slice(2, 7);
    g = `<defs><clipPath id="${id}"><rect x="0" y="0" width="${f1(Math.max(0, clipX))}" height="${f1(H)}"/></clipPath></defs><g style="opacity:.18">${g}</g><g clip-path="url(#${id})">${g}</g>`;
  }
  return { svg: g + gg, H, xn, yn, xl, rows, y };
}
const TREE_OK = Object.fromEntries(Object.entries(LEVEL).filter(([k]) => k !== "toupaie"));

/* ---------- 3a · Établir les parentés : brancher les espèces une à une ---------- */
const PLACE_ORDER = ["maki", "tarsier", "macaque", "orang", "gibbon", "gorille", "chimp", "homme"];
const lvS = () => { const X = xst(); if (!X.lv || typeof X.lv !== "object") X.lv = {}; return X.lv; };
const bdWrong = () => PLACE_ORDER.filter(k => lvS()[k] !== undefined && lvS()[k] !== LEVEL[k]);
const bdAll = () => PLACE_ORDER.every(k => lvS()[k] !== undefined);
let BD_PAINT = null;
const bdCheck = () => {
  const X = xst();
  if (!bdAll()) return { ok: false, empty: true, msg: "Branche d'abord les 8 primates sur l'arbre." };
  const w = bdWrong(); X.bdMark = 1; keep(); if (BD_PAINT) BD_PAINT();
  return w.length ? { ok: false, msg: `✗ ${w.length} espèce(s) mal branchée(s) (en rouge sur l'arbre). Compare ses états dérivés avec ceux des espèces voisines.` } : { ok: true, msg: "✓ L'arbre est juste." };
};
const bdDone = () => { const n = PLACE_ORDER.filter(k => lvS()[k] !== undefined).length; return { ok: n === 8, msg: `Espèces branchées : ${n === 8 ? "✓" : "○"} ${n}/8${n === 8 ? " · touche « Vérifier » en bas de l'étape pour contrôler l'arbre" : ""}` }; };
WID.build = el => {
  const X = xst(), LV = lvS(); let sel = PLACE_ORDER.find(k => LV[k] === undefined) || null;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Comme dans Phylogène, active les espèces une à une en commençant par le bas du tableau en escalier : touche une espèce, puis le nœud de l'arbre où elle se branche (ou le bouton du nœud). Touche une espèce déjà branchée pour la déplacer.")}</p>
    <div class="chips" role="group" aria-label="Espèces à brancher"></div><div class="bdinfo box info" aria-live="polite"></div>
    <div class="figbox bdfig"></div>
    <div class="field"><span class="plab" id="bdn">Brancher l'espèce choisie sur le nœud :</span><div class="seg" role="group" aria-labelledby="bdn">${[1, 2, 3, 4].map(L => `<button type="button" data-ndb="${L}">${NODE[L]}</button>`).join("")}</div></div>
    <div class="row"><button type="button" class="btn ghost" data-reset>↺ Recommencer l'arbre</button></div>
    <ul class="nodel"><li>▪ Nœud : ancêtre commun hypothétique de toutes les espèces situées à sa droite.</li><li>Le Toupaïe (extragroupe, en bleu) est branché à la racine.</li></ul></div>`;
  const fig = $(".bdfig", el);
  const place = L => { if (!sel) return; LV[sel] = L; X.bdMark = 0; keep(); sel = PLACE_ORDER.find(k => LV[k] === undefined) || null; paint(); };
  const paint = () => {
    $(".chips", el).innerHTML = PLACE_ORDER.map(k => `<button type="button" class="chip ${LV[k] !== undefined ? "placed" : ""}" data-sp="${k}" aria-pressed="${sel === k}">${spk(k).nm}${LV[k] !== undefined ? ` · ${NODE[LV[k]]}` : ""}</button>`).join("");
    const s = sel && spk(sel);
    $(".bdinfo", el).innerHTML = s ? nb(`<p class="lab">${s.nm} : ${nDer(s)} état(s) dérivé(s)</p><p>${derList(s).join(", ")}.</p>`) : nb(`<p class="lab">${bdAll() ? "Toutes les espèces sont branchées." : "Choisis une espèce."}</p><p>${bdAll() ? "Touche « Vérifier » en bas de l'étape. Tu peux encore déplacer une espèce en la touchant." : ""}</p>`);
    $$("[data-ndb]", el).forEach(b => { b.disabled = !sel; });
    fig._o.draw();
    $$("[data-sp]", el).forEach(b => b.onclick = () => { sel = b.dataset.sp; paint(); const n = $(`[data-sp="${b.dataset.sp}"]`, el); if (n) n.focus(); });
  };
  const drawTree = (W, F) => { const t = treeSVG(W, F, LV, { ghosts: true, tap: !!sel, marks: X.bdMark ? bdWrong() : [] }); return svgWrap(W, t.H, "Arbre en construction : " + treeLayout(LV, false).map(r => spk(r.k).nm + (r.L ? " (nœud " + NODE[r.L] + ")" : " (racine)")).join(", "), t.svg); };
  fig._o = liveSVG(fig, drawTree);
  fig._o.draw = function () { const W = Math.max(260, fig.clientWidth || 320); fig.innerHTML = drawTree(W, fsPx()); bindNodes(); };
  const bindNodes = () => $$(".nd", fig).forEach(g => { g.onclick = () => place(+g.dataset.nd); g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); place(+g.dataset.nd); } }; });
  $$("[data-ndb]", el).forEach(b => b.onclick = () => place(+b.dataset.ndb));
  $("[data-reset]", el).onclick = () => { Object.keys(LV).forEach(k => delete LV[k]); X.bdMark = 0; sel = PLACE_ORDER[0]; keep(); paint(); };
  BD_PAINT = () => { if (document.body.contains(el)) paint(); };
  paint();
};

/* ---------- 3b · Les caractères sur l'arbre (question rows) ---------- */
const traitsFrom = v => { const t = [[], [], [], []]; CH.forEach((c, i) => { const b = v && v[i]; if (b !== undefined && b !== null) t[b].push(c.der); }); return t; };
LIVE.traits = (W, F, v) => {
  const T = traitsFrom(v && v[0]), t = treeSVG(W, F, TREE_OK, { traits: T });
  return svgWrap(W, t.H, "Arbre des primates avec les caractères placés : " + T.map((x, i) => BRANCH[i] + " " + (x.join(", ") || "rien")).join(" ; "), t.svg)
    + `<ul class="tleg">${T.map((x, i) => `<li><span class="tn">${BRANCH[i]}</span> ${x.length ? esc(x.join(", ")) : `<span class="muted">rien pour l'instant</span>`}</li>`).join("")}</ul>`;
};
/* ---------- 3c · Les groupes (questions multi : options dans l'ordre de SP) ---------- */
const GRP = [{ nm: "Primates" }, { nm: "Singes" }, { nm: "Hominoïdes (grands singes)" }];
LIVE.groups = (W, F, v) => {
  const G = [0, 1, 2].map(j => ((v && v[j]) || []).map(i => SP[i].k));
  const T = [0, 1, 2, 3].map(b => CH.filter((c, i) => TRAIT_BR[i] === b).map(c => c.der));
  const t = treeSVG(W, F, TREE_OK, { traits: T, groups: G });
  return svgWrap(W, t.H, "Arbre des primates avec les groupes entourés : " + GRP.map((g, j) => g.nm + " : " + (G[j].map(k => spk(k).nm).join(", ") || "aucune espèce")).join(" ; "), t.svg)
    + `<ul class="tleg">${GRP.map((g, j) => `<li><span class="gsw" style="background:var(--c${j + 1})"></span> ${j + 1} · ${g.nm}</li>`).join("")}</ul>`;
};
const FINAL_T = [0, 1, 2, 3].map(b => CH.filter((c, i) => TRAIT_BR[i] === b).map(c => c.der));
const FINAL_G = [SP.filter(s => s.k !== "toupaie").map(s => s.k), ["macaque", ...HOMS], HOMS];

/* ---------- 3d · Animation débloquée : l'histoire racontée par l'arbre ---------- */
const STORY = [
  { p: 0.02, t: "Il y a très longtemps vivait l'ancêtre commun des primates et du Toupaïe : truffe, orbites ouvertes, pouce non opposable, queue et griffes (états ancestraux)." },
  { p: 0.24, t: "① Dans la lignée des primates apparaissent le pouce opposable et les ongles plats. L'ancêtre A les transmet à tous ses descendants, du maki à l'Homme." },
  { p: 0.42, t: "② Le nez sans truffe apparaît : l'ancêtre B le transmet au tarsier et aux singes." },
  { p: 0.58, t: "③ Les orbites se ferment vers l'arrière : l'ancêtre C le transmet au macaque et aux hominoïdes. C'est l'ancêtre commun des singes." },
  { p: 0.74, t: "④ La queue disparaît, il reste un coccyx : l'ancêtre D le transmet à tous les hominoïdes." },
  { p: 0.9, t: "Aujourd'hui, toutes ces espèces sont actuelles : aucune n'est l'ancêtre d'une autre. Chacune garde les innovations de ses ancêtres." }];
WID.story = el => {
  el.innerHTML = `<div class="hw"><div class="figbox stfig"></div><p class="stcap box" aria-live="polite"></p><div class="row stctl"></div></div>`;
  const fig = $(".stfig", el); let P = 0;
  const o = liveSVG(fig, (W, F) => { const t = treeSVG(W, F, TREE_OK, { traits: FINAL_T.map((x, i) => P >= STORY[i + 1].p ? x : []), clip: P }); return svgWrap(W, t.H, "Animation : l'arbre des primates se dessine de la racine vers les espèces actuelles.", t.svg); });
  const cap = $(".stcap", el);
  animCtl($(".stctl", el), RMO ? 1500 : 12000, p => { P = p; o.draw(); const s = STORY.filter(x => p >= x.p).pop() || STORY[0]; cap.innerHTML = nb(s.t); if (p >= 1) { xst().story = 1; keep(); } });
};

/* ======================= 4 · Classification emboîtée et zoom sur les hominoïdes ======================= */
const NEST = [
  { nm: "Primates", def: "pouce opposable et ongles plats", own: ["maki"], c: "var(--c1)" },
  { nm: "Nez sans truffe", def: "+ nez", own: ["tarsier"], c: "var(--c5)" },
  { nm: "Singes", def: "+ orbites fermées", own: ["macaque"], c: "var(--c2)" },
  { nm: "Hominoïdes (grands singes)", def: "+ coccyx, pas de queue", own: HOMS, c: "var(--c3)" }];
const PARTNERS = ["chimp", "gorille", "orang", "gibbon"];
const nestDone = () => { const x = xst(); return (x.nest || 0) >= 4 && (x.zoom || []).length >= 2; };
WID.nest = el => {
  const X = xst(); if (typeof X.nest !== "number") X.nest = 0; arr(X, "zoom"); let zp = X.zoom[X.zoom.length - 1] || null;
  el.innerHTML = `<div class="hw"><div class="box"><p class="lab">① La classification emboîtée</p><p class="sm">${nb("Ouvre les boîtes une à une, de la plus grande à la plus petite. Chaque boîte regroupe un ancêtre commun et tous ses descendants.")}</p></div>
    <div class="nestz" aria-live="polite"></div><div class="row"><button type="button" class="btn" data-open>📦 Ouvrir la boîte suivante</button><button type="button" class="btn ghost" data-close>Tout refermer</button></div>
    <div class="box"><p class="lab">② Zoom sur les hominoïdes</p><p class="sm">${nb("Choisis un hominoïde : le tableau cherche les caractères que l'Homme partage avec lui, mais pas avec les trois autres.")}</p><div class="seg pseg" role="group" aria-label="Hominoïde à comparer avec l'Homme">${PARTNERS.map(k => `<button type="button" data-zp="${k}">Homme + ${spk(k).nm}</button>`).join("")}</div></div>
    <div class="zoomz" aria-live="polite"></div></div>`;
  const paint = () => {
    const chips = L => `<div class="bxs">${L.map(k => `<span class="spt">${spk(k).nm}</span>`).join("")}</div>`;
    const build = lvl => {
      if (lvl >= NEST.length) return "";
      const B = NEST[lvl], open = X.nest > lvl;
      const inner = open ? chips(B.own) + build(lvl + 1) : `<p class="sm muted">${lvl === 3 ? "5 espèces" : (NEST.slice(lvl).reduce((n, b) => n + b.own.length, 0)) + " espèces"} · boîte fermée</p>`;
      return `<div class="bx" style="--bc:${B.c}"><p class="bxt">${B.nm} <span class="sm">(${B.def})</span></p>${inner}</div>`;
    };
    $(".nestz", el).innerHTML = `<div class="bxz">${chips(["toupaie"])}${build(0)}</div>`;
    $("[data-open]", el).disabled = X.nest >= 4;
    $$("[data-zp]", el).forEach(b => b.setAttribute("aria-pressed", zp === b.dataset.zp));
    if (!zp) { $(".zoomz", el).innerHTML = ""; return; }
    const others = HOMS.filter(k => k !== "homme" && k !== zp), shared = CH.filter((c, i) => spk("homme").m[i] === spk(zp).m[i] && others.some(o => spk(o).m[i] !== spk(zp).m[i]));
    const rowsH = ["homme", zp, ...others];
    $(".zoomz", el).innerHTML = `<div class="tablewrap"><table class="t zt"><thead><tr><th scope="col">Hominoïde</th>${CH.map(c => `<th scope="col">${c.nm}</th>`).join("")}</tr></thead><tbody>${rowsH.map((k, j) => `<tr class="${j < 2 ? "zsel" : ""}"><th scope="row">${spk(k).nm}</th>${CH.map((c, i) => `<td>${c.st[+spk(k).m[i]]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="readout">${nb(`Caractères partagés par l'Homme et le ${spk(zp).nm.toLowerCase()}, mais absents chez les autres hominoïdes : <b>${shared.length}</b>. Regroupements testés : ${X.zoom.length}/4.`)}</p>`;
  };
  $("[data-open]", el).onclick = () => { X.nest = Math.min(4, X.nest + 1); keep(); paint(); };
  $("[data-close]", el).onclick = () => { X.nest = 0; keep(); paint(); };
  $$("[data-zp]", el).forEach(b => b.onclick = () => { zp = b.dataset.zp; if (!X.zoom.includes(zp)) X.zoom.push(zp); keep(); paint(); });
  paint();
};

/* ======================= 5 · Mes résultats (document de la dernière étape) ======================= */
WID.recap = el => {
  el.innerHTML = `<div class="figbox rcfig"></div><ul class="tleg">${FINAL_T.map((x, i) => `<li><span class="tn">${BRANCH[i]}</span> ${esc(x.join(", "))}</li>`).join("")}</ul><ul class="tleg">${GRP.map((g, j) => `<li><span class="gsw" style="background:var(--c${j + 1})"></span> ${j + 1} · ${g.nm}</li>`).join("")}</ul><div class="rcres"></div>`;
  liveSVG($(".rcfig", el), (W, F) => { const t = treeSVG(W, F, TREE_OK, { traits: FINAL_T, groups: FINAL_G }); return svgWrap(W, t.H, "Arbre phylogénétique des primates obtenu, avec les caractères dérivés et les groupes Primates, Singes et Hominoïdes.", t.svg); });
  $(".rcres", el).innerHTML = recapHTML();
};
function recapLines() {
  const X = xst(), r = mxErrors();
  return [
    `Matrice de caractères : ${mxOk() ? "juste" : r.empty ? `${r.tot - r.empty}/${r.tot} cases remplies` : "pas encore juste"}${X.mxFirst !== undefined ? ` (${X.mxFirst} erreur(s) à la première vérification)` : ""}`,
    `Extragroupe : ${X.og === "toupaie" ? "Toupaïe" : "pas encore choisi"}${(X.ogTry || []).length > 1 ? ` (après ${(X.ogTry || []).length - 1} essai(s) refusé(s))` : ""} · états dérivés coloriés : ${colOk() ? "justes" : "pas encore justes"} · escalier : ${X.ordChk && ordOk() ? "juste" : "pas encore"}`,
    `Arbre : ${PLACE_ORDER.filter(k => lvS()[k] !== undefined).length}/8 espèces branchées${bdAll() ? (bdWrong().length ? `, ${bdWrong().length} mal placée(s)` : ", toutes bien placées") : ""}`,
    `Classification emboîtée : ${X.nest || 0}/4 boîtes ouvertes · regroupements d'hominoïdes testés : ${(X.zoom || []).length}/4`];
}
const recapHTML = () => `<ul class="ul">${recapLines().map(x => `<li>${nb(esc(x))}</li>`).join("")}</ul>`;
