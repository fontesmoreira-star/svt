/* ===== 3e SVT · Chapitre 2 · Activité 7 · L'histoire de la vie sur Terre : paysage et frise à parcourir, ammonites =====
   D'après la fiche « Activité 7 » du professeur (doc 3 : frise ; doc 4 : évolution des ammonites).
   Version sans le contenu des DS « évolution » : ni premiers êtres vivants, ni stromatolithes, ni cyanobactéries, ni crises biologiques.
   Dessins : vie7_art.js. Petites fonctions communes : t3_outils.js. Mise en page : hni_ui.js, t3_ui.js puis vie7_ui.js ; styles : hni.css, eist.css, t3.css, vie7.css. */
Store.key = "svt3-evo-act7-v1";
const WID = {}, LIVE = {};

/* ---------- les événements de la frise (doc 3) ---------- */
const EV = [
  { k: "camb", t: 530, nm: "Explosion cambrienne", txt: "de nombreux organismes apparaissent rapidement : la vie se diversifie" },
  { k: "vert", t: 500, nm: "Premiers vertébrés", txt: "des animaux avec une colonne vertébrale, dans l'eau" },
  { k: "ammo", t: 450, nm: "Premières ammonites", txt: "des mollusques marins à coquille enroulée" },
  { k: "vege", t: 430, nm: "Premiers végétaux terrestres", txt: "de petites plantes sortent de l'eau (ex. Cooksonia)" },
  { k: "anit", t: 375, nm: "Premiers animaux terrestres (vertébrés)", txt: "des vertébrés à quatre pattes sortent de l'eau" },
  { k: "mamm", t: 230, nm: "Premiers mammifères", txt: "de petits animaux à poils qui allaitent leurs petits" },
  { k: "angi", t: 140, nm: "Premières plantes à fleurs", txt: "les angiospermes" },
  { k: "homi", t: 8, nm: "Premiers hominidés", txt: "les ancêtres des grands singes et de l'Homme" }];
const ERAS = [{ nm: "Ère primaire", a: 600, b: 245, c: "#7cc4cf" }, { nm: "Ère secondaire", a: 245, b: 65, c: "#9fcf96" }, { nm: "Ère tertiaire", a: 65, b: 1.8, c: "#f5d27a" }, { nm: "Quat.", a: 1.8, b: 0, c: "#f0a35e" }];
const EK = k => EV.find(e => e.k === k), MO = "−", dMa = t => `${MO}${t}${NB}Ma`;
const eraDe = t => (ERAS.find(e => t <= e.a && t > e.b) || ERAS[3]).nm.replace("Quat.", "Ère quaternaire");
const trouves = () => { const X = xst(), f = obj(X, "ev"); if (typeof X.vt === "number") EV.forEach(e => { if (e.t >= X.vt) f[e.k] = 1; }); return f; };

/* ======================= 1 · Voyage dans le temps ======================= */
let _pay = {};
const lePaysage = () => { const d = isDark() ? 1 : 0; return _pay[d] || (_pay[d] = paysage(!!d)); };
function sceneHTML() {
  const P = lePaysage(), Y0 = MONDE.Y0, HH = MONDE.H - Y0, C = 3450, px = v => `calc(${r1(v)}px*var(--u))`, tuile = (g, x0, w, c) => `<svg class="${c}" viewBox="${x0} ${Y0} ${w} ${HH}" style="left:${px(x0)};top:${px(Y0)};width:${px(w)};height:${px(HH)}" aria-hidden="true" preserveAspectRatio="none">${g}</svg>`;
  const vivant = (h, i) => { const x = MONDE.X0 + MONDE.pas * h.s + h.x, y = h.y || solY(x) + h.sol, w = h.w; return `<div class="hab${h.n ? " nage" : ""}" data-hab="${h.k}" style="left:${px(x + w[0] * h.e)};top:${px(y + w[1] * h.e)};width:${px(w[2] * h.e)};height:${px(w[3] * h.e)};--d:${(i % 4) * .13}s"><svg viewBox="${w.join(" ")}" aria-hidden="true">${h.g()}</svg></div>`; };
  const noms = EV.map(e => { const s = MONDE.T.indexOf(e.t), x = MONDE.X0 + MONDE.pas * s - 34; return `<span class="hnm" data-nm="${e.k}" style="left:${px(x)};top:${px(e.k === "camb" ? 440 : e.k === "vert" ? 420 : e.k === "ammo" ? 450 : 6)}">${nb(e.nm.replace(" (vertébrés)", ""))}</span>`; }).join("");
  return `<div class="vb0 vfo">${tuile(P.fond, 0, C, "m0")}${tuile(P.fond.replace(/"(vci|vme)"/g, '"$1b"').replace(/#(vci|vme)\)/g, "#$1b)"), C, MONDE.W - C, "m1")}</div><div class="vb0 vlo">${tuile(P.loin, 0, 4400, "")}</div><div class="vb0 vne">${tuile(P.net, 0, C, "m0")}${tuile(P.net.replace(/"vso"/g, '"vsob"').replace(/#vso\)/g, "#vsob)"), C, MONDE.W - C, "m1")}${HAB.map(vivant).join("")}${noms}</div>
    <div class="vfu"></div><div class="vli"><b></b></div><p class="vera"></p>`;
}
WID.frise = el => {
  const X = xst(); let t = typeof X.vt === "number" ? X.vt : 600, G = null, sel = null, cx = null, raf = 0, play = 0; trouves();
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Avance dans le temps, de −600 Ma à aujourd'hui : chaque événement apparaît quand tu le dépasses. Va jusqu'à aujourd'hui.")}</p>
    <div class="voy" role="img" aria-label="Paysage qui défile avec le temps">${sceneHTML()}</div>
    <div class="figbox frz"></div>
    <div class="sld"><button type="button" class="btn onn" data-st="-1" aria-label="Plus ancien">${ic("fl", "bk")}</button><input type="range" min="0" max="600" step="5" data-t aria-label="Temps, de 600 millions d'années à aujourd'hui"><button type="button" class="btn onn" data-st="1" aria-label="Plus récent">${ic("fl")}</button></div>
    <div class="plate"><p class="readout" aria-live="polite"></p><button type="button" class="btn go" data-play></button></div>
    <div class="carnet" role="group" aria-label="Événements découverts"></div></div>`;
  const vo = $(".voy", el), M = MONDE;
  const cadre = () => { const W = vo.clientWidth || 1, H = vo.clientHeight || 1, u = H / 600; vo.style.setProperty("--u", u.toFixed(4)); return { W, H, u, vw: W / u }; };
  const poser = () => { /* place la caméra pour la ligne du temps cx */
    const { W, u, vw } = cadre(), cam = clampN(cx - vw * .84, 0, Math.max(0, M.W - vw)), cy = camY(cx), T = (x, y) => `translate3d(${r1(-x * u)}px,${r1(-y * u)}px,0)`, lx = (cx - cam) * u;
    $(".vfo", vo).style.transform = $(".vne", vo).style.transform = T(cam, cy); $(".vlo", vo).style.transform = T(cam * .55, cy);
    $$(".m0", vo).forEach(s => { s.style.display = cam < 3450 ? "" : "none"; }); $$(".m1", vo).forEach(s => { s.style.display = cam + vw > 3450 ? "" : "none"; });
    $(".vli", vo).style.transform = `translate3d(${r1(lx)}px,0,0)`; $(".vfu", vo).style.transform = `translate3d(${r1(lx)}px,0,0)`; vo.classList.toggle("fin", t <= 0); $(".vli b", vo).classList.toggle("g", lx > W - 90);
  };
  const suivre = net => { const but = xDe(t); if (cx === null || net || reduced()) { cx = but; poser(); return; } if (raf) return; const st = () => { raf = 0; if (!document.body.contains(el)) return; const b = xDe(t); cx += (b - cx) * .16; if (Math.abs(b - cx) < .6) cx = b; poser(); if (cx !== b) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); };
  const fig = liveSVG($(".frz", el), (W, F) => {
    const tk = clampN(F * .8, 14, 21), nar = W < F * 26, L = 12, w = W - 24, Xp = v => L + (600 - v) / 600 * w, top = 30, r = nar ? 9.5 : 12, y0 = top + r * 3.6 + 6, eh = tk * 1.75, yb = y0 + eh, H = yb + tk * 2.75, f = trouves(); let g = ""; G = { L, w };
    ERAS.forEach(e => { const x0 = Xp(e.a), x1 = Xp(e.b); g += `<rect x="${r1(x0)}" y="${r1(y0)}" width="${r1(x1 - x0)}" height="${r1(eh)}" fill="${e.c}" stroke="${INK}" stroke-width="2"/>`; const n = nar ? e.nm.replace("Ère ", "") : e.nm; if (x1 - x0 > n.length * tk * .5) g += tX((x0 + x1) / 2, y0 + eh * .68, n, "middle", tk * .92, { fill: INK, w: 700 }); });
    g += `<rect x="${r1(Xp(t))}" y="${r1(y0)}" width="${r1(Math.max(0, Xp(0) - Xp(t)))}" height="${r1(eh)}" fill="var(--nuit)" opacity=".62"/>`;
    (nar ? [600, 400, 200, 0] : [600, 500, 400, 300, 200, 100, 0]).forEach(v => { g += `<path d="M${r1(Xp(v))} ${r1(yb)}v7" stroke="${NU}" stroke-width="2"/>` + tX(v === 600 ? 2 : v === 0 ? W - 2 : Xp(v), yb + 7 + tk, v ? MO + v : "auj.", v === 600 ? "start" : v === 0 ? "end" : "middle", tk, { fill: NU }); });
    g += tX(W / 2, H - 5, "Temps (millions d'années, Ma)", "middle", tk * .95, { fill: NM });
    EV.forEach((e, i) => { if (!f[e.k]) return; const x = Xp(e.t), y = top + r + (i % 2 ? r * 1.7 : 0), on = sel === e.k; g += `<path d="M${r1(x)} ${r1(y)}V${r1(y0)}" stroke="${NU}" stroke-width="1.800"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${on ? "#fff" : OR}" stroke="${INK}" stroke-width="2"/>${tX(x, y + r * .42, String(i + 1), "middle", r * 1.25, { fill: INK, w: 800 })}`; });
    const xc = Xp(t); g += `<g class="gr" style="cursor:ew-resize"><rect x="${r1(xc - 24)}" y="0" width="48" height="${r1(yb)}" fill="transparent"/><path d="M${r1(xc)} 18V${r1(yb + 4)}" stroke="${INK}" stroke-width="6" opacity=".6"/><path d="M${r1(xc)} 18V${r1(yb + 4)}" stroke="#ff6b57" stroke-width="3"/><circle cx="${r1(xc)}" cy="14" r="12.500" fill="#ff6b57" stroke="#fff" stroke-width="2.600"/><path d="M${r1(xc - 3)} 9.500l-4.500 4.500 4.500 4.500M${r1(xc + 3)} 9.500l4.500 4.500-4.500 4.500" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return svgWrap(W, H, `Frise à l'échelle, de 600 millions d'années à aujourd'hui ; curseur à ${t} millions d'années ; ${EV.filter(e => e.t >= t).length} événements dépassés.`, g);
  });
  const carnet = f => { $(".carnet", el).innerHTML = EV.map((e, i) => f[e.k] ? `<button type="button" class="vc${sel === e.k ? " on" : ""}" data-ev="${e.k}">${vigVie(e.k)}<span><b>${MO}${e.t}<span class="vu">${NB}Ma</span></b><span class="vn">${nb(e.nm)}</span><span class="vt">${nb(e.txt)}</span></span><i>${i + 1}</i></button>` : `<div class="vc vide"><b>?</b><span>À découvrir</span><i>${i + 1}</i></div>`).join(""); };
  let deja = "";
  const upd = net => {
    $("[data-t]", el).value = 600 - t; $("[data-t]", el).setAttribute("aria-valuetext", t ? `il y a ${t} millions d'années` : "aujourd'hui"); X.vt = t; if (t <= 0) X.vend = 1; const f = trouves(); keep();
    const pass = EV.filter(e => e.t >= t), der = pass[pass.length - 1]; if (!sel || !play || der) sel = sel && EK(sel).t >= t && upd.garde ? sel : der ? der.k : null; upd.garde = 0;
    $$("[data-hab]", vo).forEach(h => h.classList.toggle("on", h.dataset.hab === "auj" ? t <= 0 : EK(h.dataset.hab).t >= t)); $$("[data-nm]", vo).forEach(h => h.classList.toggle("on", !!der && t > 0 && h.dataset.nm === der.k));
    $(".vli b", vo).textContent = t ? dMa(t) : "Aujourd'hui"; $(".vera", vo).textContent = t ? eraDe(t) : "Aujourd'hui";
    const e = sel && EK(sel); $(".readout", el).innerHTML = nb(e ? `<b>${dMa(e.t)} · ${e.nm}</b> : ${e.txt}. <span class="cpv">${pass.length}/${EV.length} événements découverts.</span>` : `Il y a <b>${t} millions d'années</b>. Aucun événement pour l'instant : avance dans le temps.`);
    const cle = Object.keys(f).length + "|" + sel; if (cle !== deja) { deja = cle; carnet(f); } fig.draw(); suivre(net);
    $("[data-play]", el).innerHTML = play ? "Pause" : t <= 0 ? "Recommencer le voyage" : t < 600 ? "Continuer le voyage" : "Voyager jusqu'à aujourd'hui";
  };
  const stop = () => { play = 0; }, arr = v => clampN(Math.round(v / 5) * 5, 0, 600), va = (v, net) => { stop(); t = arr(v); upd(net); };
  $("[data-t]", el).oninput = e => va(600 - +e.target.value);
  $$("[data-st]", el).forEach(b => b.onclick = () => va(t - +b.dataset.st * 10));
  dragOn($(".frz", el), x => va(600 - (x - G.L) / G.w * 600));
  $(".carnet", el).addEventListener("click", e => { const b = e.target.closest("[data-ev]"); if (!b) return; const k = b.dataset.ev; stop(); t = arr(EK(k).t - (EK(k).t % 5 ? 3 : 0)); sel = k; upd.garde = 1; upd(); const n = $(`[data-ev="${k}"]`, el); if (n) n.focus({ preventScroll: true }); });
  /* voyage automatique : la ligne du temps avance à vitesse constante dans le paysage */
  $("[data-play]", el).onclick = () => { if (play) { stop(); upd(); return; } if (t <= 0) { t = 600; cx = xDe(600); } if (reduced()) { t = 0; upd(); return; } play = 1; let x = xDe(t), lt = 0; const id = play = Math.random() + 1; upd();
    const st = ts => { if (!document.body.contains(el) || play !== id) return; const dt = lt ? Math.min(.1, (ts - lt) / 1000) : 0; lt = ts; x = Math.min(xDe(0), x + dt * 400); cx = x; const n = arr(tDe(x)); if (x >= xDe(0)) { t = 0; stop(); upd(); return; } if (n !== t && n > 0) { t = n; upd.auto = 1; upd(true); cx = x; } poser(); requestAnimationFrame(st); }; requestAnimationFrame(st); };
  /* le paysage se fait aussi glisser au doigt ; vers le haut ou le bas, la page défile */
  let g0 = null; vo.addEventListener("pointerdown", e => { g0 = { x: e.clientX, c: xDe(t) }; try { vo.setPointerCapture(e.pointerId); } catch (x) {} });
  vo.addEventListener("pointermove", e => { if (!g0 || Math.abs(e.clientX - g0.x) < 4) return; va(tDe(g0.c - (e.clientX - g0.x) / cadre().u)); });
  ["pointerup", "pointercancel"].forEach(n => vo.addEventListener(n, () => { g0 = null; }));
  if (window.ResizeObserver) new ResizeObserver(() => { if (cx !== null) poser(); }).observe(vo);
  /* clair ou sombre : le paysage est repeint */
  let dk = isDark(); const mo = new MutationObserver(() => { if (!document.body.contains(el)) mo.disconnect(); else if (isDark() !== dk) { dk = isDark(); vo.innerHTML = sceneHTML(); upd(true); } }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  upd(true);
};

/* ======================= 2 · L'évolution des ammonites (doc 4) ======================= */
/* valeurs approximatives, lues sur le graphique du doc 4 (nombre de groupes d'ammonites) */
const AM = [[500, 0], [450, 0], [400, 20], [350, 40], [300, 50], [260, 30], [240, 60], [220, 180], [200, 350], [180, 400], [160, 380], [140, 300], [120, 220], [100, 150], [80, 90], [70, 40], [65, 0], [40, 0], [0, 0]];
WID.ammo = el => {
  const X = xst(); let sel = typeof X.ai === "number" ? X.ai : null, G = null; obj(X, "ar");
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Touche le graphique (ou utilise les boutons) pour lire le nombre de groupes d'ammonites à différentes dates. Lis au moins quatre valeurs.")}</p>
    <div class="figbox amz"></div>
    <div class="sld amb"><button type="button" class="btn onn" data-st="-1" aria-label="Plus ancien">${ic("fl", "bk")}</button><p class="readout" aria-live="polite"></p><button type="button" class="btn onn" data-st="1" aria-label="Plus récent">${ic("fl")}</button></div>
    <p class="sth2">La vitrine <span>${nb("(chaque coquille représente 10 groupes)")}</span></p><div class="vitr" aria-hidden="true"></div>
    <p class="figcap">${nb("⚠ Valeurs approximatives, lues sur le doc 4.")} <span class="nlu"></span></p><details class="tbl"><summary>Tableau des valeurs</summary><div data-tab></div></details></div>`;
  $(".vitr", el).innerHTML = Array.from({ length: 40 }, (_, i) => { const o = (i * 7 + Math.floor(i / 6) * 2) % 6, k = .82 + ((i * 37) % 10) / 55; return `<span style="--d:${(i % 10) * 18}ms"><svg viewBox="-54 -54 108 108"><g transform="scale(${k.toFixed(2)}) rotate(${(i * 53) % 40 - 20})">${coquille(50, Object.assign({}, ORN[o], { tours: Math.min(2.6, ORN[o].tours || 2.6), cotes: Math.min(ORN[o].cotes, 20), ep: 3 }))}</g></svg></span>`; }).join("");
  const fig = liveSVG($(".amz", el), (W, F) => {
    const tk = clampN(F * .8, 15, 21), L = tk * 3.1, T = tk * 2.1, w = W - L - 12, h = document.documentElement.classList.contains("wide") ? 184 : clampN(W * .40, 190, 300), yb = T + h, H = yb + tk * 2.9, Xp = v => L + (500 - v) / 500 * w, Yp = v => yb - v / 420 * h; G = { L, w }; let g = "";
    [0, 100, 200, 300, 400].forEach(v => { g += `<path d="M${r1(L)} ${r1(Yp(v))}H${r1(L + w)}" stroke="${NM}" stroke-width="1.200" opacity="${v ? .3 : 1}"/>` + tX(L - 8, Yp(v) + tk * .35, String(v), "end", tk, { fill: NU }); });
    (W < F * 24 ? [500, 300, 100] : [500, 400, 300, 200, 100, 0]).forEach(v => { g += `<path d="M${r1(Xp(v))} ${r1(yb)}v7" stroke="${NU}" stroke-width="2"/>` + tX(v ? Xp(v) : W - 2, yb + 7 + tk, v ? MO + v : "auj.", v ? "middle" : "end", tk, { fill: NU }); });
    const d = AM.map(([t, v], i) => (i ? "L" : "M") + r1(Xp(t)) + " " + r1(Yp(v))).join("");
    g += `<path d="${d}L${r1(Xp(0))} ${r1(yb)}L${r1(Xp(500))} ${r1(yb)}Z" fill="${OR}" opacity=".28"/><path d="${d}" fill="none" stroke="${OR}" stroke-width="4" stroke-linejoin="round"/>` + AM.map(([t, v], i) => i && t ? `<circle cx="${r1(Xp(t))}" cy="${r1(Yp(v))}" r="${X.ar[i] ? 5.5 : 3.4}" fill="${X.ar[i] ? "#fff" : OR}" stroke="${INK}" stroke-width="1.600"/>` : "").join("");
    g += `<path d="M${r1(L)} ${r1(T - 6)}V${r1(yb)}H${r1(L + w)}" fill="none" stroke="${NU}" stroke-width="2.400"/>` + tX(2, tk * .95, "Nombre de groupes d'ammonites", "start", tk * .95, { fill: NM }) + tX(L + w / 2, H - 4, "Temps (millions d'années, Ma)", "middle", tk * .95, { fill: NM });
    if (sel !== null) { const [t, v] = AM[sel], x = Xp(t); g += `<g class="gr" style="cursor:ew-resize"><rect x="${r1(x - 24)}" y="${r1(T - 10)}" width="48" height="${r1(h + 10)}" fill="transparent"/><path d="M${r1(x)} ${r1(T)}V${r1(yb)}" stroke="${INK}" stroke-width="6" opacity=".5"/><path d="M${r1(x)} ${r1(T)}V${r1(yb)}" stroke="#ff6b57" stroke-width="3"/><circle cx="${r1(x)}" cy="${r1(Yp(v))}" r="9" fill="#ff6b57" stroke="#fff" stroke-width="3"/></g>`; }
    return svgWrap(W, H, `Graphique : nombre de groupes d'ammonites de −500 Ma à aujourd'hui.${sel !== null ? ` Point lu : ${AM[sel][1]} groupes il y a ${AM[sel][0]} Ma.` : ""}`, g);
  });
  const upd = () => { X.ai = sel; if (sel !== null) X.ar[sel] = 1; keep(); fig.draw(); const v = sel === null ? 0 : AM[sel][1], n = Object.keys(X.ar).length;
    $(".readout", el).innerHTML = nb(sel !== null ? `Il y a <b>${AM[sel][0]} Ma</b> : ${v ? `environ <b>${v}</b> groupes d'ammonites` : "<b>0</b> groupe d'ammonites"}.` : "Touche le graphique.");
    $(".nlu", el).innerHTML = nb(`Valeurs lues : <b>${n}</b>.`); $$(".vitr > span", el).forEach((s, i) => s.classList.toggle("on", i < v / 10)); };
  const vers = x => { const tv = 500 - (x - G.L) / G.w * 500; let b = 0; AM.forEach(([t], i) => { if (Math.abs(t - tv) < Math.abs(AM[b][0] - tv)) b = i; }); if (b !== sel) { sel = b; upd(); } };
  $(".amz", el).addEventListener("click", e => { const s = $("svg", e.currentTarget), r = s.getBoundingClientRect(); if (G) vers((e.clientX - r.left) * s.viewBox.baseVal.width / r.width); }); dragOn($(".amz", el), vers);
  $$("[data-st]", el).forEach(b => b.onclick = () => { sel = sel === null ? 0 : clampN(sel + +b.dataset.st, 0, AM.length - 1); upd(); });
  $("[data-tab]", el).innerHTML = tbl(["Il y a (Ma)", "Nombre de groupes"], AM.filter(([t]) => t <= 450 && t >= 40).map(([t, v]) => [String(t), String(v)]));
  upd();
};
