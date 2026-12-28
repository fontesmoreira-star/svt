/* ===== Moteur « parcours à étapes, deux versions » (dérivé de bio.js) · navigation, questions, correction, bilan =====
   Données attendues : HOME (avec HOME.vers ; HOME.howL facultatif : consignes de la version exigeante dans le mode d'emploi), GROUPS, RAPPEL, RESUME, bilanHTML, EXPERT (blocs de la version exigeante), WID. */
const LV = { easy: ["🟢 Facile", "easy", "🟢"], mid: ["🟡 Moyen", "mid", "🟡"], hard: ["🔴 Défi", "hard", "🔴"] };
const COMPS = HOME.comps;
const SIGN = "Mr Moreira, Vauban Luxembourg";
const ITEMS = {};
GROUPS.forEach(g => g.items.forEach((it, i) => { ITEMS[it.id] = { it, g, i, label: `Partie ${g.n} (${g.tab}) · étape ${i + 1} · ${it.title}` }; }));
ITEMS.r0 = { it: RAPPEL, g: null, i: 0, label: "Accueil · " + RAPPEL.title };

/* ---------- état ---------- */
const DEF = { fs: 21, theme: null, proj: false, it: {}, itL: {}, mode: "g", view: "accueil", step: {}, x: {} };
let S = Store.load(DEF);
["it", "itL", "step", "x"].forEach(k => { if (!S[k] || typeof S[k] !== "object") S[k] = {}; });
/* ---------- deux versions dans le même fichier : guidée (g) ou exigeante (l) ---------- */
{ const q = new URLSearchParams(location.search).get("version"); if (q === HOME.vers.l.q || q === "lycee" || q === "experte") S.mode = "l"; else if (q === HOME.vers.g.q || q === "guidee") S.mode = "g"; else if (S.mode !== "l") S.mode = "g"; if (HOME.uni) S.mode = "g"; /* HOME.uni : une seule version */ }
const EXP = () => S.mode === "l";
const IT = () => EXP() ? S.itL : S.it;
const ALLIT = [RAPPEL, ...GROUPS.flatMap(g => g.items)];
ALLIT.forEach(it => { it.G = { parts: it.parts, hints: it.hints, pre: it.pre, intro: it.intro, corr: it.corr }; });
function applyMode() { ALLIT.forEach(it => Object.assign(it, it.G, EXP() && it.L ? it.L : {})); document.documentElement.classList.toggle("exp", EXP()); }
applyMode();
const VX = () => HOME.vers[EXP() ? "l" : "g"], VNAME = () => VX().name;
const save = () => Store.save(S);
const scorable = p => p.t !== "text";
function itState(id) { if (!IT()[id]) IT()[id] = { v: {}, hints: 0, crit: {} }; return IT()[id]; }
const pw = p => p.t === "redac" ? p.crit.length : 1;
const itemMax = it => it.parts.filter(scorable).reduce((n, p) => n + pw(p), 0);
const rpts = r => r ? (r.pts !== undefined ? r.pts : r.ok ? 1 : 0) : 0;
const corrShown = st => !!(st && st.first && (st.lastOk || (st.tries || 0) >= 2));
function status(it) { const st = IT()[it.id]; if (!st || !st.first) return ["", "à faire"]; if (!itemMax(it)) return ["✓", "rédigé"]; return st.first.pts === st.first.max ? ["✓", "réussi au premier essai"] : ["◐", st.first.pts + "/" + st.first.max + " au premier essai"]; }

/* ---------- vérification ---------- */
const stripUnit = s => String(s === undefined || s === null ? "" : s).replace(/[\s  ]*[a-zA-Zéèµ°%²³₂][\sa-zA-Zéèµ°%²³₂.\/  ]*$/, "");
const nzT = s => String(s === undefined || s === null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/Œ/g, "Oe").replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
const nWords = s => (String(s || "").match(/[A-Za-zÀ-ÿ0-9]+/g) || []).length;
const critHit = (c, T) => { const n = T.toLowerCase(); return [].concat(c.re).every(x => typeof x === "function" ? x(T, n) : x.test(n)); };
const GK = Object.assign({ vois: "Je vois", sais: "Je sais", deduis: "J'en déduis" }, HOME.gk || {});
function checkPart(p, val, self) {
  if (p.t === "phase") { const v = val || {}; if (p.rows.some((r, i) => v[i] === undefined)) return { ok: false, empty: true, msg: "Dessine chaque Lune (touche « Rien d'éclairé » si aucune partie éclairée n'est visible)." }; const bad = p.rows.filter((r, i) => v[i] !== r.a).length; return bad ? { ok: false, msg: `✗ ${bad} Lune(s) à corriger (marquées ✗).` } : { ok: true, msg: "✓ Toutes les Lunes sont justes." }; }
  if (p.t === "redac") {
    const T = nzT(val), min = p.min || 12;
    if (!T) return { ok: false, empty: true, pts: 0, msg: "Réponse rédigée manquante." };
    if (nWords(val) < min) return { ok: false, empty: true, pts: 0, msg: `Réponse rédigée trop courte : écris au moins ${min} mots, en phrases complètes.` };
    const auto = p.crit.map(c => critHit(c, T)), hits = auto.map((h, i) => h || !!(self && self[i])), n = hits.filter(Boolean).length;
    const cats = Object.keys(GK).filter(g => p.crit.some(c => c.g === g)).map(g => `${GK[g].toLowerCase()} ${p.crit.filter((c, i) => c.g === g && hits[i]).length}/${p.crit.filter(c => c.g === g).length}`).join(" · ");
    return { ok: n === hits.length, pts: n, hits, auto, msg: n === hits.length ? `✓ ${n}/${n} éléments attendus repérés dans ta réponse.` : `◐ ${n}/${hits.length} éléments attendus repérés (${cats}).` };
  }
  if (p.t === "list") {
    const n = nzT(val).toLowerCase(); if (!n) return { ok: false, empty: true, msg: "Réponse manquante." };
    const found = p.need.filter(x => x.re.test(n)).length, extra = (p.bad || []).filter(x => x.re.test(n)).length;
    if (found === p.need.length && !extra) return { ok: true, msg: `✓ Juste : ${found} élément(s) attendu(s), aucun en trop.` };
    return { ok: false, msg: "✗ Pas encore : " + [`${found}/${p.need.length} élément(s) attendu(s) repéré(s)`, extra ? `${extra} élément(s) cité(s) à tort` : ""].filter(Boolean).join(" · ") + "." };
  }
  if (p.t === "word") {
    const r = fuzzy(val, p.ans); if (r.empty) return { ok: false, empty: true, msg: "Réponse manquante." };
    if (r.ok) return { ok: true, msg: (r.typo || (p.spell && normTxt(val) !== normTxt(p.ans[0]))) ? `✓ Juste. Orthographe exacte : « ${p.ans[0]} ».` : "✓ Juste." };
    for (const [alts, m] of (p.err || [])) if (fuzzy(val, alts).ok) return { ok: false, msg: "✗ Faux. " + m };
    return { ok: false, msg: "✗ Pas encore : réfléchis encore, puis utilise un coup de pouce si besoin." };
  }
  if (p.t === "num") {
    if (val === undefined || String(val).trim() === "") return { ok: false, empty: true, msg: "Réponse manquante." };
    let v = parseNum(val); if (!Number.isFinite(v)) v = parseNum(stripUnit(val));
    if (!Number.isFinite(v)) { const wv = ({ deux: 2, quatre: 4, huit: 8 })[normTxt(val)]; if (wv !== undefined) v = wv; }
    if (!Number.isFinite(v)) return { ok: false, msg: "✗ Écris un nombre (la virgule est acceptée)." };
    const A = [].concat(typeof p.ans === "function" ? p.ans() : p.ans);
    if (A.some(a => near(v, a, p.tol || 0, 0))) return { ok: true, msg: "✓ Juste." };
    for (const [f, m] of (p.err || [])) if (f(v)) return { ok: false, msg: "✗ Faux. " + m };
    return { ok: false, msg: "✗ Pas encore : vérifie ta lecture ou ton calcul." };
  }
  if (p.t === "choice") { if (val === undefined || val === null) return { ok: false, empty: true, msg: "Choisis une réponse." }; return val === p.a ? { ok: true, msg: "✓ Juste." } : { ok: false, msg: "✗ Faux. " + ((p.no && p.no[val]) || "Ce n'est pas la bonne proposition.") }; }
  if (p.t === "multi") { const s = (val || []).slice().sort().join(","); if (!s) return { ok: false, empty: true, msg: "Choisis au moins une réponse." }; return s === p.a.slice().sort().join(",") ? { ok: true, msg: "✓ Juste." } : { ok: false, msg: "✗ Pas encore : il y a " + p.a.length + " bonnes réponses." }; }
  if (p.t === "match") { const v = val || {}; if (p.rows.some((r, i) => v[i] === undefined)) return { ok: false, empty: true, msg: "Complète chaque ligne." }; const bad = p.rows.filter((r, i) => v[i] !== i).length; return bad ? { ok: false, msg: `✗ ${bad} étiquette(s) mal placée(s) (marquées ✗).` } : { ok: true, msg: "✓ Tout est bien relié." }; }
  if (p.t === "rows") { const v = val || {}; if (p.rows.some((r, i) => v[i] === undefined)) return { ok: false, empty: true, msg: "Réponds à chaque ligne." }; const bad = p.rows.filter((r, i) => v[i] !== r.a).length; return bad ? { ok: false, msg: `✗ ${bad} ligne(s) à corriger (marquées ✗).` } : { ok: true, msg: "✓ Toutes les lignes sont justes." }; }
  if (p.t === "order") { const v = val || []; if (v.length < p.keys.length) return { ok: false, empty: true, msg: "Place toutes les images." }; const bad = v.filter((x, i) => x !== i).length; return bad ? { ok: false, msg: `✗ ${bad} image(s) mal placée(s) (marquées ✗).` } : { ok: true, msg: "✓ Ordre juste." }; }
  if (p.t === "shot") {
    if (val === undefined || val === null) return { ok: false, empty: true, msg: "Photo manquante." };
    const w = SHOTWIN[p.ph]; if (val >= w[0] && val <= w[1]) return { ok: true, msg: "✓ Bonne photo." };
    const other = Object.entries(SHOTWIN).find(([k, x]) => k !== p.ph && val >= x[0] && val <= x[1]);
    const NM = { pro: "la prophase : les chromosomes sont visibles, mais pas encore alignés", meta: "la métaphase : les chromosomes sont alignés au milieu", ana: "l'anaphase : les bâtonnets sont en train de s'écarter", telo: "la télophase : les bâtonnets sont déjà arrivés aux pôles" };
    if (other) return { ok: false, msg: "✗ Faux. Ta photo montre " + NM[other[0]] + "." };
    return { ok: false, msg: val < 0.3 ? "✗ Trop tôt : les chromosomes ne sont pas encore bien visibles." : val > 0.8 ? "✗ Trop tard : la cellule est déjà en train de se couper en deux." : "✗ Presque : ta photo est prise entre deux étapes. Avance ou recule un peu." };
  }
  if (p.t === "wchk") return p.check(); /* manipulation notée : le widget juge l'état (ex. schéma construit) */
  if (p.t === "task") { const r = p.done(); return r.ok ? { ok: true, msg: "✓ " + p.okMsg } : { ok: false, empty: true, msg: "Termine d'abord la manipulation." }; }
  if (p.t === "loop") { const v = val || []; if (v.length < p.items.length) return { ok: false, empty: true, msg: "Place toutes les étiquettes." }; const bad = v.filter((x, i) => x !== i).length; return bad ? { ok: false, msg: `✗ ${bad} étiquette(s) mal placée(s) (marquées ✗).` } : { ok: true, msg: "✓ Boucle juste." }; }
  return { ok: true, msg: "" };
}
function order(key, n) { const base = Array.from({ length: n }, (_, i) => i); let h = 7; for (const c of key) h = (h * 31 + c.charCodeAt(0)) & 0x7fffffff; let r = shuffle(base, h); if (r.every((x, i) => x === i)) r = r.reverse(); return r; }

/* ---------- documents ---------- */
function docHTML(d) {
  return `<figure class="doc" style="margin:0"><figcaption class="dh"><span>${d.title}</span>${d.sim ? `<span class="sim">⚠ ${d.sim}</span>` : ""}</figcaption><div class="db">${d.html || ""}${d.w ? `<div data-w="${d.w}"></div>` : ""}${d.fig ? `<div class="figbox" data-fig="${d.fig}"></div>` : ""}${d.cap ? `<p class="cap">${d.cap}</p>` : ""}</div></figure>`;
}
function mountFigs(root) { $$("[data-w]", root).forEach(el => { if (el.dataset.mounted) return; el.dataset.mounted = "1"; WID[el.dataset.w](el); }); }

/* ---------- navigation ---------- */
const VIEWS = ["accueil", ...GROUPS.map(g => g.id), "bilan"];
const grp = id => GROUPS.find(g => g.id === id);
function gScore(g) { let pts = 0, max = 0, done = 0; g.items.forEach(it => { const st = IT()[it.id]; max += itemMax(it); if (st && st.first) { pts += st.first.pts; done++; } }); return { pts, max, done, n: g.items.length }; }
function tabs() {
  $("#tabs").innerHTML = VIEWS.map(v => {
    if (v === "accueil") return `<button class="tab" type="button" data-v="accueil">Accueil</button>`;
    if (v === "bilan") return `<button class="tab" type="button" data-v="bilan">Bilan</button>`;
    const g = grp(v), sc = gScore(g);
    return `<button class="tab" type="button" data-v="${v}">${g.icon} ${g.n} · ${g.tab}<span class="dot" aria-label="${sc.done} étape(s) faite(s) sur ${sc.n}">${sc.done}/${sc.n}</span></button>`;
  }).join("");
  $$("#tabs .tab").forEach(b => { b.onclick = () => go(b.dataset.v); if (b.dataset.v === S.view) b.setAttribute("aria-current", "page"); });
  const tx = $("#tabx"); if (tx) { tx.innerHTML = `<button type="button" class="vchip" aria-label="${VNAME()} : changer de version">${VX().icon}<span class="vl"> ${VX().short}</span></button>`; tx.firstChild.onclick = () => { go("accueil"); const n = $("#vers"); if (n) { n.scrollIntoView({ block: "center" }); const b = $("[aria-checked='true']", n); if (b) b.focus(); } }; }
}
function setMode(m) { if (m === S.mode) return; S.mode = m; save(); applyMode(); go("accueil", true); const b = $(`#vers [data-mode="${m}"]`); if (b) b.focus(); }
function go(v, noScroll) {
  if (!VIEWS.includes(v)) v = "accueil";
  S.view = v; save(); tabs();
  if (location.hash !== "#" + v) { try { history.replaceState(null, "", "#" + v); } catch (e) {} }
  const m = $("#main");
  if (v === "accueil") renderHome(m); else if (v === "bilan") renderBilan(m); else renderGroup(m, grp(v));
  if (!noScroll) window.scrollTo(0, 0);
  const cur = $("#tabs [aria-current]"); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest", inline: "center" });
}

/* ---------- accueil ---------- */
function renderHome(m) {
  m.innerHTML = `<section class="view">
    <div class="panel"><p class="kicker">${HOME.kicker}</p><h2 class="sec-title">${HOME.title}</h2>
      <p>${nb(HOME.intro)}</p>
      <div class="box info"><p class="lab">ℹ ${HOME.lab}</p><p><b>${nb(PROBLEM)}</b></p><p>${nb(HOME.goal)}</p></div>
      <div class="box warn"><p class="lab">⚠ Le savais-tu ?</p><p>${nb(HOME.fact)}</p></div></div>
    <div class="panel" id="vers"><p class="kicker">Choisis ta version</p>
      <div class="vers" role="radiogroup" aria-label="Version de l'activité">
        <button class="card-btn" type="button" role="radio" aria-checked="${!EXP()}" data-mode="g"><span class="t">${HOME.vers.g.icon} ${HOME.vers.g.name} ${!EXP() ? `<span class="chip ok">✓ choisie</span>` : ""}</span><span class="m">${HOME.vers.g.desc}</span></button>
        <button class="card-btn" type="button" role="radio" aria-checked="${EXP()}" data-mode="l"><span class="t">${HOME.vers.l.icon} ${HOME.vers.l.name} ${EXP() ? `<span class="chip ok">✓ choisie</span>` : ""}</span><span class="m">${HOME.vers.l.desc}</span></button>
      </div>
      <p class="lead">Tu peux changer de version à tout moment : tes manipulations sont conservées, et chaque version garde ses réponses et son score.</p></div>
    <article class="panel itemroot" id="item"></article>
    <div><p class="kicker">${HOME.parts}</p><div class="grid-cards" style="margin-top:.5rem">${GROUPS.map(g => { const sc = gScore(g); return `<button class="card-btn" type="button" data-go="${g.id}"><span class="kicker">Partie ${g.n}</span><span class="t">${g.icon} ${g.title}</span><span class="m">${g.sub}</span><span class="row" style="gap:.3rem"><span class="chip ${sc.done === sc.n ? "ok" : sc.done ? "mid" : ""}">${sc.done}/${sc.n} étapes</span>${g.items.map(it => `<span aria-hidden="true">${LV[it.lvl][2]}</span>`).join("")}</span></button>`; }).join("")}</div></div>
    <div class="panel"><p class="kicker">Mode d'emploi</p>
      <ul class="ul">
        <li>Fais les parties <b>dans l'ordre</b>, de 1 à ${GROUPS.length}${HOME.dur ? " : " + HOME.dur : ""}.</li>
        <li>Chaque étape contient une <b>manipulation</b> ou une <b>animation</b> : réalise-la avant de répondre.</li>
        ${EXP() ? (HOME.howL || `<li>Rédige en phrases complètes, avec la méthode <b>je vois → je sais → j'en déduis</b>. Touche <b>Vérifier</b> : l'application repère les éléments attendus dans ta réponse (un point par élément). Seul le premier essai compte, puis tu complètes librement.</li>
        <li>Le repérage est automatique (mots-clés) : ton professeur lit tes réponses rédigées dans ton bilan.</li>`) : `<li>Touche <b>Vérifier</b> : la correction est immédiate. Seul le premier essai compte, puis tu corriges librement.</li>`}
        <li>Bloqué ? Trois <b>coups de pouce</b> s'affichent un par un.</li>
        <li>À la fin, l'onglet <b>Bilan</b> affiche le bilan de l'activité et te permet de télécharger ton résultat.</li>
      </ul></div>
  </section>`;
  $$("[data-go]", m).forEach(b => b.onclick = () => go(b.dataset.go));
  $$("[data-mode]", m).forEach(b => b.onclick = () => setMode(b.dataset.mode));
  renderItem(RAPPEL, $("#item"));
}

/* ---------- vue d'un atelier ---------- */
function indDone(ind) { return ind.items.every(id => { const st = IT()[id]; return st && st.first && (st.lastOk || !itemMax(ITEMS[id].it)); }); }
function renderGroup(m, g) {
  const k = Math.max(0, Math.min(g.items.length - 1, S.step[g.id] || 0)), it = g.items[k], gi = GROUPS.indexOf(g);
  m.innerHTML = `<section class="view"><div><p class="kicker">Partie ${g.n} · ${VNAME()}</p><h2 class="sec-title">${g.icon} ${g.title}</h2><p class="lead">${g.sub}</p></div>
    ${(g.inds || []).length ? `<div class="panel"><p class="kicker">Indicateurs de réussite</p><ul class="inds">${g.inds.map((d, i) => { const ok = indDone(d); return `<li class="${ok ? "done" : ""}"><span class="bx" aria-hidden="true">${ok ? "✓" : ""}</span><span><b>${i + 1}.</b> ${d.t} <span class="st">${ok ? "✓ fait" : "à faire · étape" + (d.items.length > 1 ? "s " : " ") + d.items.map(id => ITEMS[id].i + 1).join(" et ")}</span></span></li>`; }).join("")}</ul></div>` : ""}
    <div class="stepper" role="group" aria-label="Étapes">${g.items.map((x, i) => { const s = status(x); return `<button type="button" data-s="${i}" ${i === k ? 'aria-current="step"' : ""} aria-label="Étape ${i + 1}, ${LV[x.lvl][0].split(" ")[1]}, ${s[1]}">${i + 1} <span aria-hidden="true">${LV[x.lvl][2]}</span>${s[0] ? `<span aria-hidden="true">${s[0]}</span>` : ""}</button>`; }).join("")}</div>
    <article class="panel itemroot" id="item"></article>
    <div class="row" id="navx"></div></section>`;
  $$(".stepper button", m).forEach(b => b.onclick = () => { S.step[g.id] = +b.dataset.s; save(); renderGroup(m, g); window.scrollTo(0, 0); });
  renderItem(it, $("#item"));
  const nx = $("#navx"), nextG = GROUPS[gi + 1];
  nx.innerHTML = `${k > 0 ? `<button class="btn ghost" type="button" data-p>← Étape ${k}</button>` : ""}${k < g.items.length - 1 ? `<button class="btn" type="button" data-n>Étape ${k + 2} →</button>` : nextG ? `<button class="btn" type="button" data-c>${nextG.icon} Partie ${nextG.n} →</button>` : `<button class="btn" type="button" data-b>Voir mon bilan →</button>`}`;
  const st = d => { S.step[g.id] = k + d; save(); renderGroup(m, g); window.scrollTo(0, 0); };
  const a = $("[data-p]", nx); if (a) a.onclick = () => st(-1);
  const b = $("[data-n]", nx); if (b) b.onclick = () => st(1);
  const c = $("[data-c]", nx); if (c) c.onclick = () => go(nextG.id);
  const d = $("[data-b]", nx); if (d) d.onclick = () => go("bilan");
}
function refreshChrome(it) {
  tabs(); const g = ITEMS[it.id].g; if (!g) return;
  $$(".stepper button").forEach((b, i) => { const x = g.items[i], s = status(x); b.innerHTML = `${i + 1} <span aria-hidden="true">${LV[x.lvl][2]}</span>${s[0] ? `<span aria-hidden="true">${s[0]}</span>` : ""}`; b.setAttribute("aria-label", `Étape ${i + 1}, ${LV[x.lvl][0].split(" ")[1]}, ${s[1]}`); });
  if (0) $$(".inds li").forEach((li, i) => { const d = g.inds[i], ok = indDone(d); li.classList.toggle("done", ok); $(".bx", li).textContent = ok ? "✓" : ""; $(".st", li).textContent = ok ? "✓ fait" : "à faire · étape" + (d.items.length > 1 ? "s " : " ") + d.items.map(id => ITEMS[id].i + 1).join(" et "); });
}

/* ---------- une étape ---------- */
let CUR = null;
function refreshTasks() { if (!CUR || !document.body.contains(CUR.root)) return; CUR.it.parts.forEach((p, k) => { if (p.t === "task" || p.t === "wchk") { const n = $(`.part[data-k="${k}"] [data-task]`, CUR.root); if (n) n.innerHTML = p.done().msg; } }); }
function renderItem(it, root) {
  CUR = { it, root };
  const id = it.id, st = itState(id), lvl = LV[it.lvl], locked = it.pre && st.pre === undefined;
  root.innerHTML = `<p class="lv ${lvl[1]}">${lvl[0]}</p><h3 class="item-title">${it.title}</h3>${it.intro ? `<p>${it.intro}</p>` : ""}${(it.docs || []).map(docHTML).join("")}
    ${it.pre ? `<div class="hypo" id="hypo"></div>` : ""}
    ${it.live ? `<figure class="doc" style="margin:0"><figcaption class="dh"><span>${it.liveTitle}</span></figcaption><div class="db"><div class="figbox" id="livefig"></div></div></figure>` : ""}
    ${it.widget ? `<figure class="doc" style="margin:0"><figcaption class="dh"><span>${it.widget.title}</span>${it.widget.sim ? `<span class="sim">⚠ ${it.widget.sim}</span>` : ""}</figcaption><div class="db" id="wz">${locked ? `<p class="locked">🔒 Donne d'abord ton hypothèse : la manipulation se débloque ensuite.</p>` : ""}</div></figure>` : ""}
    <div class="parts ${it.parts.every(p => p.t === "shot") ? "grid4" : ""}" style="display:grid;gap:.9rem" ${locked ? "hidden" : ""}>${it.parts.map((p, k) => `<div class="part" data-k="${k}"></div>`).join("")}</div>
    <div class="row acts" ${locked ? "hidden" : ""}></div><div class="gfb" aria-live="polite"></div>
    <div class="hints hz"></div><div class="after" style="display:grid;gap:.9rem"></div><div class="unl"></div>`;
  mountFigs(root);
  if (it.pre) paintPre(it, root);
  if (it.widget && !locked) WID[it.widget.w]($("#wz", root));
  if (it.live) root._live = liveSVG($("#livefig", root), (W, F) => LIVE[it.live](W, F, IT()[id].v));
  it.parts.forEach((p, k) => renderPart(it, k, root));
  paintActions(it, root);
}
function paintPre(it, root) {
  const st = IT()[it.id], h = $("#hypo", root), fixed = !!st.first, shown = corrShown(st), pre = it.pre, good = pre.num ? st.pre === pre.n : st.pre === pre.a;
  const tail = shown && st.pre !== undefined ? `<p class="pfb ${good ? "ok" : ""}">${good ? (pre.yes || "✓ Tu avais raison : ton hypothèse est confirmée.") : (pre.nope || "↻ Tu as révisé ton hypothèse de départ : c'est ainsi que l'on progresse.")}</p>` : fixed ? `<p class="lead">Hypothèse enregistrée.</p>` : st.pre === undefined ? "" : `<p class="lead">Hypothèse enregistrée : tu peux encore la changer avant de vérifier.</p>`;
  const done = was => { save(); if (was) renderItem(it, root); else paintPre(it, root); };
  if (pre.num) {
    h.innerHTML = `<p class="hl" id="preL">🤔 ${pre.label} <span class="ctag">non noté</span></p><div class="row"><input class="inp" id="preN" inputmode="numeric" autocomplete="off" aria-labelledby="preL" value="${st.pre === undefined ? "" : st.pre}" ${fixed ? "disabled" : ""}><span class="unit">${pre.unit || ""}</span>${fixed ? "" : `<button type="button" class="btn" data-preok>Enregistrer mon hypothèse</button>`}</div><p class="pfb bad" id="preE" aria-live="polite"></p>${tail}`;
    const ok = $("[data-preok]", h), inp = $("#preN", h);
    const reg = () => { const v = parseNum(inp.value); if (!Number.isFinite(v) || v < 1 || v !== Math.round(v)) { $("#preE", h).textContent = "Écris un nombre entier."; return; } const was = st.pre === undefined; st.pre = v; done(was); const n = $(was ? ".parts textarea, .parts input, #wz button" : "[data-preok]", root); if (n) n.focus(); };
    if (ok) { ok.onclick = reg; inp.addEventListener("keydown", ev => { if (ev.key === "Enter") reg(); }); }
    return;
  }
  h.innerHTML = `<p class="hl">🤔 ${pre.label} <span class="ctag">non noté</span></p><div class="opts" role="radiogroup">${pre.o.map((o, j) => `<button type="button" class="opt" role="radio" aria-checked="${st.pre === j}" data-h="${j}" ${fixed ? "disabled" : ""}><span class="k">${"ABCD"[j]}</span><span>${o}</span></button>`).join("")}</div>${tail}`;
  $$("[data-h]", h).forEach(b => b.onclick = () => { const was = st.pre === undefined; st.pre = +b.dataset.h; done(was); const n = $(`[data-h="${st.pre}"]`, root); if (n) n.focus(); });
}
function renderPart(it, k, root) {
  const id = it.id, p = it.parts[k], st = IT()[id], box = $(`.part[data-k="${k}"]`, root), v = st.v[k], pid = `${id}-p${k}`;
  const checked = !!st.checked; const r = checked && scorable(p) ? checkPart(p, v, st.self && st.self[k]) : null;
  let h = `<p class="pl" id="${pid}-l"><span class="muted">${k + 1}.</span> ${p.label} <span class="ctag">${COMPS[p.c || "conn"]}</span></p>${p.th ? `<div class="th" style="max-width:12rem;border-radius:10px;overflow:hidden;background:var(--surface-2)">${thumb(TAUREF[p.th])}</div>` : ""}`;
  const okc = r ? (r.ok ? "is-ok" : "is-bad") : "";
  if (p.t === "num") h += `<div class="row"><input id="${pid}" class="inp ${okc}" inputmode="decimal" autocomplete="off" aria-labelledby="${pid}-l" value="${esc(v || "")}"><span class="unit">${p.unit || ""}</span></div>`;
  if (p.t === "word") h += `<div class="row"><input id="${pid}" class="inp wide ${okc}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-labelledby="${pid}-l" value="${esc(v || "")}" style="max-width:22rem"></div>`;
  if (p.t === "choice") h += `<div class="opts" role="radiogroup" aria-labelledby="${pid}-l">${qorder(S, id + "c" + k, p.o).map((j, pos) => { const o = p.o[j]; let cls = "", t = ""; if (checked && v === j) { cls = j === p.a ? "is-ok" : "is-bad"; t = j === p.a ? "✓ Juste" : "✗ Faux"; } return `<button type="button" class="opt ${cls}" role="radio" aria-checked="${v === j}" data-j="${j}"><span class="k">${"ABCDEFGH"[pos]}</span><span>${o}</span>${t ? `<span class="tag">${t}</span>` : ""}</button>`; }).join("")}</div>`;
  if (p.t === "multi") h += `<div class="opts" role="group" aria-labelledby="${pid}-l">${p.o.map((o, j) => { const on = (v || []).includes(j); return `<button type="button" class="opt" aria-pressed="${on}" aria-checked="${on}" data-j="${j}"><span class="k" style="border-radius:6px">${on ? "✓" : ""}</span><span>${o}</span></button>`; }).join("")}</div>`;
  if (p.t === "match") {
    const cur = v || {}, used = Object.values(cur), ord = order(id + k, p.rows.length); let sel = box._sel; if (sel === undefined || cur[sel] !== undefined) sel = p.rows.findIndex((r, i) => cur[i] === undefined);
    box._sel = sel;
    h += `<div class="match">${p.rows.map((r, i) => { const has = cur[i] !== undefined, cls = checked && has ? (cur[i] === i ? "is-ok" : "is-bad") : ""; return `<button type="button" class="mrow ${cls}" data-mi="${i}" aria-pressed="${sel === i}"><span class="me" aria-hidden="true">${r.e}</span><span class="mn">${r.txt}</span><span class="mv ${has ? "has" : ""}">${has ? p.rows[cur[i]].v : "?"}</span>${cls ? `<span class="tag">${cls === "is-ok" ? "✓ Juste" : "✗ Faux"}</span>` : ""}</button>`; }).join("")}</div>
      <p class="lead">${sel >= 0 ? `${p.ask || "Choisis l'étiquette de"} : <b>${p.rows[sel].txt}</b>` : "Touche une ligne pour changer son étiquette."}</p><div class="chips">${ord.filter(j => !used.includes(j)).map(j => `<button type="button" class="chipb" data-mj="${j}">${p.rows[j].v}</button>`).join("")}</div>`;
  }
  if (p.t === "rows") h += `<div class="rows">${p.rows.map((row, i) => { const cur = (v || {})[i]; return `<div class="rowq"><span class="rt">${row.txt}</span><div class="seg" role="group" aria-label="${esc(row.txt)}">${(row.o || p.choices).map((c, j) => { const cls = checked && cur === j ? (j === row.a ? "is-ok" : "is-bad") : ""; return `<button type="button" class="${cls}" aria-pressed="${cur === j}" data-i="${i}" data-j="${j}">${cls === "is-ok" ? "✓ " : cls === "is-bad" ? "✗ " : ""}${c}</button>`; }).join("")}</div></div>`; }).join("")}</div>`;
  if (p.t === "order") {
    const ord = order(id + k, p.keys.length), chosen = v || [];
    h += `<div class="order-list pics">${ord.map(j => { const pos = chosen.indexOf(j); const cls = checked && pos >= 0 ? (pos === j ? "is-ok" : "is-bad") : ""; return `<button type="button" class="order-item ${cls}" data-j="${j}" ${pos >= 0 ? `data-pos="${pos + 1}"` : ""} aria-label="${esc(p.alts[j])}${pos >= 0 ? ", placée en position " + (pos + 1) : ""}"><span class="n">${pos >= 0 ? pos + 1 : ""}</span><span class="th">${thumb(TAUREF[p.keys[j]])}</span>${cls ? `<span class="tag" style="margin-left:auto;font-weight:800">${cls === "is-ok" ? "✓ Juste" : "✗ Faux"}</span>` : ""}</button>`; }).join("")}</div><div class="row"><button type="button" class="btn ghost" data-clear>Effacer l'ordre</button><span class="lead">Touche une image placée pour la retirer.</span></div>`;
  }
  if (p.t === "shot") {
    const has = v !== undefined && v !== null;
    h += `<div class="shot"><div class="frame ${has ? "has" : ""} ${okc}">${has ? thumb(v) : "Pas encore de photo"}</div><div class="row"><button type="button" class="btn" data-shot aria-label="${has ? "Refaire la photo" : "Prendre la photo"}">📸 ${has ? "Refaire" : "Photo"}</button></div></div>`;
  }
  if (p.t === "loop") {
    const chosen = v || [], ord = order(id + k, p.items.length), solved = checked && r && r.ok;
    h += `<div class="loopd"><span class="lhead" aria-hidden="true">▶</span><div class="lslot fixed"><span class="n">1</span><span>${p.start}</span></div>${p.items.map((_, i) => { const j = chosen[i], cls = checked && j !== undefined ? (j === i ? "is-ok" : "is-bad") : ""; return `<div class="larr" aria-hidden="true">↓</div><button type="button" class="lslot ${j !== undefined ? "filled" : ""} ${cls}" data-slot="${i}" ${j === undefined ? "disabled" : ""} aria-label="Case ${i + 2} : ${j !== undefined ? esc(p.items[j]) + ". Toucher pour retirer." : "vide"}"><span class="n">${i + 2}</span><span>${j !== undefined ? p.items[j] : `<span class="muted">…</span>`}</span>${cls ? `<span class="tag">${cls === "is-ok" ? "✓ Juste" : "✗ Faux"}</span>` : ""}</button>`; }).join("")}<p class="lret">↺ ${solved ? p.back + " : retour à la case 1." : "puis retour à la case 1 : la boucle est bouclée."}</p></div>
      <div class="bank">${ord.filter(j => !chosen.includes(j)).map(j => `<button type="button" class="order-item" data-j="${j}"><span class="n">+</span><span>${p.items[j]}</span></button>`).join("")}</div><p class="lead">Touche une étiquette pour la placer dans la première case libre. Touche une case remplie pour la vider.</p>`;
  }
  if (p.t === "task" || p.t === "wchk") h += `<p class="task ${okc}" data-task>${p.done().msg}</p>`;
  if (p.t === "phase") h += `<div class="phg">${p.rows.map((row, i) => { const cur = (v || {})[i], has = cur !== undefined, L = has && (cur & 2), R = has && (cur & 1), cls = checked && has ? (cur === row.a ? "is-ok" : "is-bad") : ""; return `<div class="phr ${cls}" role="group" aria-label="${esc(row.txt)}"><p class="pht">${row.txt}</p><div class="moon ${has ? "" : "unset"}"><button type="button" class="mh l" data-i="${i}" data-b="2" aria-pressed="${!!L}" aria-label="${esc(row.txt)} : moitié gauche, ${L ? "éclairée" : "sombre"}"></button><button type="button" class="mh r" data-i="${i}" data-b="1" aria-pressed="${!!R}" aria-label="${esc(row.txt)} : moitié droite, ${R ? "éclairée" : "sombre"}"></button></div><p class="phd">${has ? PH_TXT[cur] : "Pas encore dessinée"}</p><button type="button" class="btn ghost phz" data-i="${i}" data-b="0" aria-pressed="${has && cur === 0}">🌑 Rien d'éclairé</button>${cls ? `<p class="tag">${cls === "is-ok" ? "✓ Juste" : "✗ Faux"}</p>` : ""}</div>`; }).join("")}</div><p class="lead">Touche une moitié pour l'éclairer ou l'assombrir.</p>`;
  if (p.t === "list") h += `<div class="row"><input id="${pid}" class="inp wide ${okc}" autocomplete="off" autocapitalize="off" aria-labelledby="${pid}-l" value="${esc(v || "")}" placeholder="${esc(p.ph || "élément 1, élément 2, …")}" style="max-width:none;flex:1 1 16rem"></div><p class="lead">Écris seulement les éléments présents, séparés par des virgules.</p>`;
  if (p.t === "redac") h += `<textarea id="${pid}" class="inp" aria-labelledby="${pid}-l" placeholder="Rédige ta réponse ici, en phrases complètes…">${esc(v || "")}</textarea><p class="lead wc" data-wc></p>`;
  if (p.t === "text") h += `<textarea id="${pid}" class="inp" aria-labelledby="${pid}-l" placeholder="Rédige ta réponse ici, en phrases complètes…">${esc(v || "")}</textarea><p class="lead">Après validation : réponse modèle et grille d'auto-évaluation.</p>`;
  const shownC = corrShown(st);
  let grid = "";
  if (p.t === "redac" && r && r.hits) grid = `<ul class="grille">${p.crit.map((c, i) => { const hit = r.hits[i], mine = hit && !r.auto[i]; return `<li class="${hit ? "ok" : "no"}"><span class="gk">${GK[c.g]}</span><span class="gl">${c.lab}</span><span class="gt">${mine ? "✓ validé par toi" : hit ? "✓ repéré" : "✗ non repéré"}</span>${!hit && shownC ? `<button type="button" class="btn ghost gs" data-self="${i}">Ma réponse le contient</button>` : ""}</li>`; }).join("")}</ul>`;
  h += `<div class="pfbw" aria-live="polite">${r ? `<p class="pfb ${r.ok ? "ok" : p.t === "redac" && !r.empty ? "mid" : "bad"}">${r.msg}</p>` : ""}${grid}</div>`;
  if (p.t === "redac" && shownC) h += `<div class="box info"><p class="lab">ℹ Réponse modèle</p><p>${p.model}</p></div><p class="lead">Le repérage est automatique (mots-clés) et peut se tromper. Compare ta réponse à la réponse modèle : si un élément marqué ✗ figure bien dans ta réponse, valide-le toi-même. Ton professeur lit ta réponse dans ton bilan.</p>`;
  box.innerHTML = h;
  const setV = (val, rerender) => { st.v[k] = val; save(); if (rerender) renderPart(it, k, root); if (root._live) root._live.draw(); };
  const clear = () => { $$(".is-ok,.is-bad", box).forEach(x => x.classList.remove("is-ok", "is-bad")); const f = $(".pfbw", box); if (f) f.innerHTML = ""; };
  const refocus = sel => { const n = box.querySelector(sel); if (n) n.focus(); };
  if (p.t === "redac") { const wc = $("[data-wc]", box), ta = box.querySelector("textarea"), up = () => { const n = nWords(ta.value), min = p.min || 12; wc.textContent = `${n} mot(s) · au moins ${min} mots attendus.`; }; up(); ta.addEventListener("input", up);
    $$("[data-self]", box).forEach(b => b.onclick = () => { const i = +b.dataset.self; st.self = st.self || {}; st.self[k] = st.self[k] || {}; st.self[k][i] = true; const e = evalItem(it, st); st.lastPts = e.pts; st.lastOk = e.pts === itemMax(it); save(); renderPart(it, k, root); paintActions(it, root); refreshChrome(it); const n = $(`.part[data-k="${k}"] [data-self], .part[data-k="${k}"] textarea`, root); if (n) n.focus(); }); }
  if (["num", "text", "word", "list", "redac"].includes(p.t)) { const inp = box.querySelector("input,textarea"); inp.addEventListener("input", () => { setV(inp.value, false); clear(); }); if (p.t !== "text" && p.t !== "redac") inp.addEventListener("keydown", ev => { if (ev.key === "Enter") { const b = $(".acts [data-check]", root); if (b) b.click(); } }); }
  if (p.t === "choice") $$(".opt", box).forEach(b => b.onclick = () => { setV(+b.dataset.j, true); refocus(`.opt[data-j="${b.dataset.j}"]`); });
  if (p.t === "multi") $$(".opt", box).forEach(b => b.onclick = () => { const cur = (st.v[k] || []).slice(); const j = +b.dataset.j; const i = cur.indexOf(j); if (i >= 0) cur.splice(i, 1); else cur.push(j); setV(cur, true); refocus(`[data-j="${j}"]`); });
  if (p.t === "match") {
    $$("[data-mi]", box).forEach(b => b.onclick = () => { const cur = Object.assign({}, st.v[k] || {}); const i = +b.dataset.mi; delete cur[i]; box._sel = i; setV(cur, true); refocus(`[data-mi="${i}"]`); });
    $$("[data-mj]", box).forEach(b => b.onclick = () => { const cur = Object.assign({}, st.v[k] || {}); const i = box._sel; if (i === undefined || i < 0) return; cur[i] = +b.dataset.mj; box._sel = undefined; setV(cur, true); refocus(".chipb") || refocus(".mrow"); });
  }
  if (p.t === "phase") $$("[data-b]", box).forEach(b => b.onclick = () => { const cur = Object.assign({}, st.v[k] || {}), i = +b.dataset.i, bit = +b.dataset.b; cur[i] = bit ? ((cur[i] || 0) ^ bit) : 0; setV(cur, true); refocus(`[data-i="${i}"][data-b="${bit}"]`); });
  if (p.t === "rows") $$(".seg button", box).forEach(b => b.onclick = () => { const cur = Object.assign({}, st.v[k] || {}); cur[+b.dataset.i] = +b.dataset.j; setV(cur, true); refocus(`[data-i="${b.dataset.i}"][data-j="${b.dataset.j}"]`); });
  if (p.t === "order") { $$(".order-item", box).forEach(b => b.onclick = () => { const cur = (st.v[k] || []).slice(); const j = +b.dataset.j; const i = cur.indexOf(j); if (i >= 0) cur.splice(i, 1); else cur.push(j); setV(cur, true); refocus(`[data-j="${j}"]`); }); box.querySelector("[data-clear]").onclick = () => setV([], true); }
  if (p.t === "shot") box.querySelector("[data-shot]").onclick = () => { setV(CELL.tau, true); refocus("[data-shot]"); };
  if (p.t === "loop") {
    $$(".bank [data-j]", box).forEach(b => b.onclick = () => { const cur = (st.v[k] || []).slice(); cur.push(+b.dataset.j); setV(cur, true); refocus(".bank [data-j]") || refocus(`[data-slot="${cur.length - 1}"]`); });
    $$("[data-slot]", box).forEach(b => b.onclick = () => { const cur = (st.v[k] || []).slice(); cur.splice(+b.dataset.slot, 1); setV(cur, true); refocus(".bank [data-j]"); });
  }
}

function evalItem(it, st) { const res = it.parts.map((p, k) => scorable(p) ? checkPart(p, st.v[k], st.self && st.self[k]) : null); return { res, pts: res.reduce((n, r) => n + rpts(r), 0) }; }
function recopHTML() { return `<div class="recop"><p class="lab">✔ ${HOME.recop}</p>${bilanHTML()}</div>`; }

function paintActions(it, root) {
  const id = it.id, st = IT()[id]; const acts = $(".acts", root), gfb = $(".gfb", root), hints = $(".hz", root), after = $(".after", root);
  const max = itemMax(it), hasText = it.parts.some(p => p.t === "text"), shown = corrShown(st);
  acts.innerHTML = `<button class="btn" type="button" data-check>${max ? "Vérifier" : "Valider ma réponse"}</button>
    ${st.hints < 3 && !(shown && st.lastOk) ? `<button class="btn ghost" type="button" data-hint>💡 Coup de pouce ${st.hints + 1}/3</button>` : ""}
    <button class="btn ghost" type="button" data-reset>↺ Recommencer</button>`;
  hints.innerHTML = it.hints.slice(0, st.hints).map((h, i) => `<p class="hint"><b>Coup de pouce ${i + 1}/3</b> · ${h}</p>`).join("");
  if (st.first) {
    const f = st.first;
    gfb.innerHTML = max ? (st.lastOk ? `<div class="fb ok"><p class="h">✓ Tout est juste${f.pts === f.max ? (st.tries === 1 ? " du premier coup !" : ".") : " (après correction)."}</p><p>Score retenu (premier essai) : ${f.pts}/${f.max}${f.hints ? ` · ${f.hints} coup(s) de pouce avant le premier essai` : ""}.</p></div>`
      : `<div class="fb bad"><p class="h">✗ ${st.lastPts}/${max} ${it.parts.some(p => pw(p) > 1) ? "point(s)" : "réponse(s) juste(s)"}.</p><p>${shown ? (it.parts.some(p => p.t === "redac") ? "Le corrigé et les réponses modèles sont affichés : complète tes réponses, puis vérifie à nouveau." : "Le corrigé est affiché ci-dessous : corrige les réponses marquées ✗, puis vérifie à nouveau.") : "Corrige les réponses marquées ✗, puis vérifie à nouveau. Le corrigé s'affichera au deuxième essai." + (it.recop ? " Le bilan à recopier est déjà débloqué : il est ci-dessous et dans l'onglet Bilan." : "")} (Score retenu : ${f.pts}/${f.max}, premier essai.)</p></div>`) : `<div class="fb ok"><p class="h">✓ Réponse enregistrée.</p><p>Compare-la à la réponse modèle, puis coche la grille.</p></div>`;
  } else gfb.innerHTML = "";
  let a = "";
  if (shown && it.corr) a += `<div class="corr"><p class="h">Corrigé</p><p>${it.corr}</p>${it.corrx || ""}</div>`;
  if (0) a += `<div class="panel" style="background:var(--surface-2)"><p class="kicker">Réponse rédigée · auto-évaluation</p><div class="box info"><p class="lab">ℹ Réponse modèle</p><p>${it.model}</p></div><p><b>Coche ce que ta réponse contient :</b></p><div class="crit">${it.crit.map((c, i) => `<button type="button" aria-pressed="${!!st.crit[i]}" data-ci="${i}"><span class="bx">${st.crit[i] ? "✓" : ""}</span><span>${c}</span></button>`).join("")}</div><p class="lead">Auto-évaluation : ${Object.values(st.crit).filter(Boolean).length}/${it.crit.length} critères.</p></div>`;
  if (st.first && it.recop) a += recopHTML();
  after.innerHTML = a;
  const unl = $(".unl", root), ustate = !it.unlock ? "" : (shown && st.lastOk) ? "open" : st.first ? "locked" : "";
  if (unl.dataset.state !== ustate) {
    unl.dataset.state = ustate;
    unl.innerHTML = ustate === "open" ? `<figure class="doc unlock" style="margin:0"><figcaption class="dh"><span>${it.unlock.title}</span>${it.unlock.sim ? `<span class="sim">⚠ ${it.unlock.sim}</span>` : ""}</figcaption><div class="db unlockz"></div></figure>` : ustate === "locked" ? `<p class="locked">🔒 Une simulation se débloque quand toutes les réponses sont justes.</p>` : "";
    if (ustate === "open") WID[it.unlock.w]($(".unlockz", unl));
  }
  $("[data-check]", acts).onclick = () => {
    const { res, pts } = evalItem(it, st);
    const empty = res.some(r => r && r.empty);
    const textEmpty = it.parts.some((p, k) => p.t === "text" && !String(st.v[k] || "").trim());
    if ((empty || textEmpty) && !st.first) { const why = [...new Set(res.filter(r => r && r.empty && /courte|manipulation/.test(r.msg)).map(r => r.msg))].join(" ");
      gfb.innerHTML = `<div class="fb neutral"><p class="h">Complète toutes les questions avant de vérifier.</p><p>${why ? why + " " : ""}Le premier essai n'est compté que lorsque tout est rempli.</p></div>`; gfb.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    st.checked = true; st.lastPts = pts; st.lastOk = pts === max; st.tries = (st.tries || 0) + 1;
    if (!st.first) st.first = { pts, max, hints: st.hints, parts: res.map(r => r ? !!r.ok : null), pp: res.map(r => r ? rpts(r) : null), txt: it.parts.map((p, k) => p.t === "redac" ? String(st.v[k] || "").trim() : null) };
    save();
    it.parts.forEach((p, k) => renderPart(it, k, root)); if (it.pre) paintPre(it, root); paintActions(it, root); refreshChrome(it);
    const g = $(".gfb", root); if (g && g.scrollIntoView) g.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  const hb = $("[data-hint]", acts); if (hb) hb.onclick = () => { st.hints = Math.min(3, st.hints + 1); save(); paintActions(it, root); const hs = $$(".hz .hint", root); const last = hs[hs.length - 1]; if (last) last.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  armButton($("[data-reset]", acts), "↺ Recommencer", "Effacer mes réponses ?", () => { const keep = st.first; IT()[id] = { v: {}, hints: 0, crit: {}, pre: st.pre, first: keep, tries: keep ? st.tries : 0, lastOk: false }; save(); renderItem(it, root); refreshChrome(it); });
  $$(".crit button", after).forEach(b => b.onclick = () => { const i = +b.dataset.ci; st.crit[i] = !st.crit[i]; save(); paintActions(it, root); const nb2 = $(`.after [data-ci="${i}"]`, root); if (nb2) nb2.focus(); });
}

/* ---------- bilan ---------- */
function compStats() { const out = {}; Object.keys(COMPS).forEach(k => out[k] = { ok: 0, n: 0 }); Object.values(ITEMS).forEach(({ it }) => { const st = IT()[it.id]; if (!st || !st.first) return; it.parts.forEach((p, k) => { if (!scorable(p)) return; const c = p.c || "conn", w = pw(p); out[c].n += w; out[c].ok += st.first.pp ? (st.first.pp[k] || 0) : st.first.parts[k] ? w : 0; }); }); return out; }
function missedParts() { const out = []; Object.values(ITEMS).forEach(({ it, label }) => { const st = IT()[it.id]; if (!st || !st.first) return; st.first.parts.forEach((ok, k) => { if (ok === false) out.push(`${label} · question ${k + 1}${it.parts[k] && it.parts[k].t === "redac" && st.first.pp ? ` (réponse rédigée : ${st.first.pp[k]}/${pw(it.parts[k])} éléments repérés)` : ""}`); }); }); return out; }
const plain = x => String(x).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
function writtenParts() { const out = []; Object.values(ITEMS).forEach(({ it, label }) => { const st = IT()[it.id]; it.parts.forEach((p, k) => { if (p.t !== "redac" && p.t !== "list") return; const v = st && st.v[k] ? String(st.v[k]).trim() : "", f = st && st.first && st.first.txt ? st.first.txt[k] : null; out.push({ label, q: plain(p.label), v, v1: f && f !== v ? f : "", score: p.t === "redac" && st && st.first && st.first.pp ? `${st.first.pp[k]}/${pw(p)} éléments repérés au premier essai` : "" }); }); }); return out; }
function rScore() { const st = IT().r0; return { pts: st && st.first ? st.first.pts : 0, max: itemMax(RAPPEL), done: st && st.first ? 1 : 0, n: 1 }; }
function totals() { const r = rScore(); let pts = r.pts, max = r.max, done = r.done, n = 1; GROUPS.forEach(g => { const s = gScore(g); pts += s.pts; max += s.max; done += s.done; n += s.n; }); return { pts, max, done, n }; }
const gName = g => `Partie ${g.n} · ${g.title}`;
const recopReady = () => { const st = IT()[HOME.last]; return HOME.recopFin ? corrShown(st) : !!(st && st.first); }; /* HOME.recopFin : bilan affiché seulement avec le corrigé */
/* verrou du bilan : seule la dernière étape compte (pas les autres étapes, pas l'autre version) ; il saute dès sa première vérification */
function lockMsg() {
  const L = ITEMS[HOME.last], where = `la dernière étape (partie ${GROUPS.length}, étape ${L.i + 1} · ${L.it.title})`;
  return `🔒 Le bilan se débloque dès que tu as vérifié ${where} une fois. Les autres étapes ne sont pas obligatoires pour l'obtenir.`;
}
function bilanText(name) {
  const T = totals(), cs = compStats(), ms = missedParts(), r = rScore(), clean = x => String(x).replace(/\u00a0|\u202f/g, " ");
  let t = `${HOME.txt}\n\nRÉSUMÉ DE L'ACTIVITÉ\n${RESUME}\n\nBILAN DE L'ÉLÈVE\nÉlève : ${name || "—"}\nDate : ${today()}\n${HOME.uni ? "" : `Version : ${EXP() ? HOME.vers.l.short.toLowerCase() + " (réponses rédigées ; repérage automatique des éléments attendus, à relire par le professeur)" : HOME.vers.g.short.toLowerCase()}\n`}\nPoints au premier essai\n- Accueil · ${RAPPEL.title} : ${r.done ? r.pts + "/" + r.max : "—"}\n`;
  GROUPS.forEach(g => { const s = gScore(g); t += `- ${gName(g)} : ${s.done ? s.pts + "/" + s.max : "—"} (${s.done}/${s.n} étapes faites)\n`; g.items.forEach((it, i) => { const st = IT()[it.id]; t += `    étape ${i + 1} ${LV[it.lvl][2]} ${it.title} : ${st && st.first ? st.first.pts + "/" + st.first.max + (st.first.hints ? ` (${st.first.hints} coup(s) de pouce)` : "") : "—"}\n`; }); });
  t += `Total : ${T.pts}/${T.max} (${T.done}/${T.n} étapes faites)\n\nBilan par compétence (premier essai)\n`; Object.entries(COMPS).forEach(([k, lab]) => { const c = cs[k]; t += `- ${lab} : ${c.n ? c.ok + "/" + c.n : "—"}\n`; });
  t += `\nQuestions ratées au premier essai (${ms.length})\n${ms.length ? ms.map(x => "- " + x).join("\n") : "- aucune"}\n`;
  if (EXP()) { const w = writtenParts(); t += `\nMES RÉPONSES RÉDIGÉES (${w.filter(x => x.v).length}/${w.length})\n` + w.map(x => `\n${x.label}\nQuestion : ${x.q}\n${x.v1 ? "Réponse au premier essai : " + x.v1 + "\nRéponse finale : " : "Réponse : "}${x.v || "—"}${x.score ? "\n(" + x.score + ")" : ""}\n`).join(""); }
  return clean(t + (HOME.extra ? "\n" + HOME.extra() : "") + `\n${SIGN}\n`);
}
function renderBilan(m) {
  const T = totals(), cs = compStats(), ms = missedParts(), r = rScore();
  m.innerHTML = `<section class="view"><div><p class="kicker">Bilan</p><h2 class="sec-title">Mon bilan de l'activité</h2><p class="lead"><b>${VNAME()}</b> · points comptés au premier essai. ${T.done}/${T.n} étapes faites.</p></div>
    <div class="panel"><h3>${HOME.recop}</h3>${recopReady() ? recopHTML() : `<p class="locked">${lockMsg()}</p><div class="row"><button class="btn" type="button" id="goD2">🧩 Aller à la dernière étape</button></div>`}</div>
    <div class="panel"><h3>${HOME.extraTitle || "Mes tableaux"}</h3>${HOME.extraHTML()}</div>
    <div class="panel"><p class="score-big">${T.pts}/${T.max}</p><div class="bar" aria-hidden="true"><i style="width:${T.max ? T.pts / T.max * 100 : 0}%"></i></div></div>
    <div class="panel"><h3>Par partie</h3><div class="tablewrap"><table class="t"><thead><tr><th>Partie</th><th>Étapes faites</th><th>Points (premier essai)</th></tr></thead><tbody><tr><td>Accueil · ${RAPPEL.title}</td><td class="n">${r.done}/1</td><td class="n">${r.done ? r.pts + "/" + r.max : "—"}</td></tr>${GROUPS.map(g => { const s = gScore(g); return `<tr><td>${g.icon} ${gName(g)}</td><td class="n">${s.done}/${s.n}</td><td class="n">${s.done ? s.pts + "/" + s.max : "—"}</td></tr>`; }).join("")}</tbody></table></div></div>
    <div class="panel"><h3>Par compétence</h3><div class="comps">${Object.entries(COMPS).map(([k, lab]) => { const c = cs[k]; const q = c.n ? c.ok / c.n : 0; return `<div class="comp"><div class="row" style="justify-content:space-between"><span>${lab}</span><b class="num">${c.n ? c.ok + "/" + c.n : "—"}</b></div><div class="bar" aria-hidden="true"><i style="width:${q * 100}%"></i></div></div>`; }).join("")}</div></div>
    <div class="panel"><h3>Questions ratées au premier essai</h3>${ms.length ? `<ul class="ul">${ms.map(x => `<li>${x}</li>`).join("")}</ul>` : "<p>Aucune pour l'instant.</p>"}</div>
    ${EXP() ? `<div class="panel"><h3>Mes réponses rédigées</h3><p class="lead">Ton professeur les lit dans ton bilan : le repérage automatique ne remplace pas sa lecture.</p><div class="redlist">${writtenParts().map(x => `<div class="red"><p class="rq">${esc(x.label)}</p><p class="lead">${esc(x.q)}</p>${x.v1 ? `<p class="lead">Premier essai</p><p class="rv">${esc(x.v1)}</p><p class="lead">Réponse finale</p>` : ""}<p class="rv">${x.v ? esc(x.v) : "—"}</p>${x.score ? `<p class="lead">${x.score}</p>` : ""}</div>`).join("")}</div></div>` : ""}
    <div class="panel"><h3>Transmettre mon bilan</h3><p class="lead">Le fichier contient le résumé de l'activité (avec le bilan), tes tableaux, tes points par partie et par compétence${EXP() ? ", tes réponses rédigées" : ""} et les questions ratées au premier essai.</p><div id="bt"></div></div>
    <div class="panel"><h3>Recommencer</h3><p class="lead">Efface toutes les réponses (des deux versions) et toutes les manipulations de cette activité sur cet appareil.</p><div class="row"><button class="btn ghost" type="button" id="reset">Tout effacer</button></div></div></section>`;
  const gd = $("#goD2"); if (gd) gd.onclick = () => { S.step[HOME.lastG] = HOME.lastK; save(); go(HOME.lastG); };
  renderBilanTools($("#bt"), bilanText, name => `<p class="kicker">Bilan à montrer au professeur</p><h2>${esc(name || "Élève")}</h2><p>${HOME.short} · ${VNAME()} · ${today()}</p>${GROUPS.map(g => { const s = gScore(g); return `<div class="line"><span>${g.icon} ${gName(g)}</span><b class="num">${s.done ? s.pts + "/" + s.max : "—"} <span style="font-weight:400">(${s.done}/${s.n} étapes)</span></b></div>`; }).join("")}<div class="line"><span><b>Total (premier essai)</b></span><b class="num">${T.pts}/${T.max}</b></div><div class="line"><span>Questions ratées au premier essai</span><b class="num">${ms.length}</b></div><div class="line"><span>Bilan de l'activité</span><b>${recopReady() ? "✓ débloqué" : "pas encore"}</b></div>`, HOME.slug);
  armButton($("#reset"), "Tout effacer", "Confirmer l'effacement ?", () => { S.it = {}; S.itL = {}; S.step = {}; S.x = {}; save(); go("accueil"); });
}

/* ---------- démarrage ---------- */
Display.init(S, save);
window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h && h !== S.view && VIEWS.includes(h)) go(h); });
go(VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : (S.view || "accueil"), true);
