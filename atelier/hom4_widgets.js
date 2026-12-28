/* ===== 3e SVT · Chapitre 2 · Activité 4 · L'histoire de la lignée humaine : fiches « Homininés », frise, tableau =====
   D'après la fiche du professeur « Activité 4 » (tableau à compléter avec le logiciel Homininés) et sa Fiche de révision.
   Les fiches des espèces remplacent le logiciel : valeurs arrondies, signalées comme ordres de grandeur.
   Dessins : hni_art.js (crânes) et hom4_art.js (carte, corps, vignettes). Mise en page : hni_ui.js puis hom4_ui.js ; styles : hni.css, eist.css, t3.css, hom4.css. */
Store.key = "svt3-evo-act4-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, o) => { o = o || {}; return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a || "start"}" style="fill:${o.fill || "var(--ink)"};font-size:${r1(size)}px;font-weight:${o.w || 600}${o.it ? ";font-style:italic" : ""}${o.t ? ";font-family:var(--titres);font-weight:800" : ""}${o.h ? `;paint-order:stroke;stroke:${o.h};stroke-width:4px;stroke-linejoin:round` : ""}"${o.x || ""}>${esc(txt)}</text>`; };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function tween(ms, el, cb) { if (reduced()) { cb(1); return; } let t0 = 0; const f = ts => { if (!document.body.contains(el)) return; if (!t0) t0 = ts; const p = Math.min(1, (ts - t0) / ms); cb(p); if (p < 1) requestAnimationFrame(f); }; cb(0); requestAnimationFrame(f); }
/* glisser au doigt : ne démarre que sur une poignée (.gr) ; partout ailleurs, la page défile normalement */
function dragOn(host, onMove) { let on = null;
  host.addEventListener("touchstart", e => { if (e.target.closest(".gr") && e.cancelable) e.preventDefault(); }, { passive: false });
  host.addEventListener("pointerdown", e => { const g = e.target.closest(".gr"); if (!g) return; on = 1; try { host.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
  host.addEventListener("pointermove", e => { if (!on) return; const s = host.querySelector("svg"), r = s.getBoundingClientRect(), k = s.viewBox.baseVal.width / r.width; onMove((e.clientX - r.left) * k); });
  ["pointerup", "pointercancel"].forEach(n => host.addEventListener(n, () => { on = null; })); }
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
const NU = "var(--nuit-ink)", NM = "var(--nuit-muted)", OR = "#ffac5c";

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
const HP = k => HOM.find(h => h.k === k);
const LOCCH = ["Afrique seulement", "Afrique et Asie", "Europe et Asie (dont le Proche-Orient)", "Afrique, puis tous les continents"];
const LOCA = [0, 0, 1, 2, 3];
const fmtMa = v => v === 0 ? "aujourd'hui" : v >= 1 ? `${fmt(v)} Ma` : `${fmt(Math.round(v * 1e6))} ans`;

/* noms coupés proprement dans les petites vignettes */
const HT = { austr: "Australo\u00adpithecus", habilis: "Homo habilis", erectus: "Homo erectus", neand: "Homo neander\u00adthalensis", sapiens: "Homo sapiens" };
const thumbSkull = k => `<svg viewBox="0 0 104 90" aria-hidden="true">${skull(k, 5, 63, 4.35)}</svg>`;
/* crâne encore pris dans la terre : seul le haut dépasse */
const thumbTerre = (k, i) => { const id = "tt" + (++aUid), R = aRnd(i * 5 + 2), P = [[-4, 60, 0]]; for (let q = 0; q <= 8; q++) P.push([q * 13, 50 + (R() - 0.5) * 9 - 7 * Math.sin(q / 8 * 3.14), 0]); const d = aPath(P, false) + "V92H-4Z"; return `<svg viewBox="0 0 104 90" aria-hidden="true"><g clip-path="url(#${id})"><clipPath id="${id}"><rect width="104" height="62"/></clipPath>${skull(k, 5, 63, 4.35)}</g><path d="${d}" fill="#b98a55" stroke="${INK}" stroke-width="2"/>${Array.from({ length: 9 }, () => `<ellipse cx="${r1(6 + R() * 92)}" cy="${r1(62 + R() * 22)}" rx="${r1(1.6 + R() * 3)}" ry="${r1(1.2 + R() * 2)}" fill="${INK}" opacity=".28"/>`).join("")}</svg>`; };
const enfouie = k => !(xst().fv || {})[k];

/* ======================= 1 · Deux façons de se déplacer ======================= */
/* 24 images par cycle de marche, préparées une fois : l'animation ne fait que les montrer tour à tour */
WID.marche = el => {
  const N = 24; let ph = 0, run = !reduced(), fr = -1, T = [];
  el.className = "hw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Compare la façon de se déplacer du chimpanzé et de l'Homme.")}</p><div class="figbox mrc"></div><div class="row"><button type="button" class="btn onn" data-run></button></div>
    <p class="figcap">${nb("Schéma animé, à la même échelle. Le chimpanzé peut se tenir debout un moment, mais se déplace le plus souvent à quatre pattes, en appui sur les phalanges de ses mains.")}</p></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const two = W >= F * 20, gap = 10, pw = two ? (W - gap) / 2 : W, hh = two ? clampN(pw * 0.92, 215, 330) : clampN(W * 0.56, 190, 300), H = two ? hh : hh * 2 + gap, u = Math.min(hh * 0.70 / 172, pw * 0.86 / 150), tk = clampN(F * 0.86, 15, 24); T = [];
    const pan = (x0, y0, who) => {
      const id = "pm" + (++aUid), C = who === "C", gy = hh * 0.87, cx = C ? pw * 0.5 : pw * 0.52, R = aRnd(C ? 4 : 9), P = Math.ceil(pw / 160) * 160 + 160; let far = "", near = "", sol = "";
      const ciel = C ? "#cfe3c4" : "#d6eaf0", bas = C ? "#8a7a4e" : "#d9bf86";
      for (let x = 0; x < P; x += 80) { const j = R() * 26, w = 12 + R() * 9; if (C) far += `<path d="M${r1(x + j)} ${r1(gy + 2)}V-10H${r1(x + j + w)}V${r1(gy + 2)}Z" fill="#a9c79b"/>`; }
      if (C) for (let x = 0; x < P; x += 160) { const j = 20 + R() * 60, w = 20 + R() * 10; near += `<path d="M${r1(x + j)} ${r1(gy + 2)}C${r1(x + j + 6)} ${r1(gy * .6)} ${r1(x + j + 2)} ${r1(gy * .3)} ${r1(x + j + 5)} -10H${r1(x + j + w)}C${r1(x + j + w - 3)} ${r1(gy * .4)} ${r1(x + j + w)} ${r1(gy * .7)} ${r1(x + j + w + 9)} ${r1(gy + 2)}Z" fill="#6f8f63"/><path d="M${r1(x + j - 34)} -6q14 34 38 20 6 26 34 12 20 14 34-12V-20H${r1(x + j - 34)}Z" fill="#5c8a52"/>`; }
      else { far = [0, 1].map(q => `<path d="M${q * P} ${r1(gy + 2)}V${r1(gy * .66)}C${r1((q + .2) * P)} ${r1(gy * .5)} ${r1((q + .32) * P)} ${r1(gy * .72)} ${r1((q + .5) * P)} ${r1(gy * .62)}S${r1((q + .8) * P)} ${r1(gy * .56)} ${r1((q + 1) * P)} ${r1(gy * .66)}V${r1(gy + 2)}Z" fill="#a8cdb0"/>`).join(""); for (let x = 0; x < P; x += 160) { const j = 30 + R() * 70, h = gy * (.3 + R() * .12); near += `<path d="M${r1(x + j)} ${r1(gy + 2)}V${r1(gy - h * .5)}" stroke="#5d6b4a" stroke-width="6"/><ellipse cx="${r1(x + j)}" cy="${r1(gy - h * .85)}" rx="${r1(h * .33)}" ry="${r1(h * .45)}" fill="#7fae8a"/>`; } }
      for (let x = 0; x < P; x += 40) { const j = R() * 30, z = gy + 8 + R() * (hh - gy - 12); sol += C ? `<path d="M${r1(x + j)} ${r1(z)}q5-5 11-1-5 4-11 1Z" fill="#6b5a35"/>` : `<path d="M${r1(x + j)} ${r1(z)}h${r1(5 + R() * 9)}" stroke="#a88c54" stroke-width="2.4" stroke-linecap="round"/>`; }
      const dup = g => `<g>${g}</g><g transform="translate(${-P} 0)">${g}</g>`; T.push({ id, P, v: C ? 65 * u : 103 * u });
      const F0 = Array.from({ length: N }, (_, i) => `<g data-i="${i}" style="display:none">${C ? chimpanze(cx, gy + 1, u, i / N) : marcheur(cx, gy + 1, u, i / N)}</g>`).join("");
      return `<g transform="translate(${r1(x0)} ${r1(y0)})"><clipPath id="${id}"><rect width="${r1(pw)}" height="${r1(hh)}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="${r1(pw)}" height="${r1(hh)}" fill="${ciel}"/><g class="${id} l0">${dup(far)}</g><g class="${id} l1">${dup(near)}</g><rect y="${r1(gy)}" width="${r1(pw)}" height="${r1(hh - gy)}" fill="${bas}"/><path d="M0 ${r1(gy)}H${r1(pw)}" stroke="${INK}" stroke-width="2.4"/><g class="${id} l2">${dup(sol)}</g><g class="${id} an">${F0}</g></g><rect x="1" y="1" width="${r1(pw - 2)}" height="${r1(hh - 2)}" rx="8" fill="none" stroke="${INK}" stroke-width="2"/><rect x="0" y="0" width="${r1((C ? "Chimpanzé" : "Homme").length * tk * .76 + 24)}" height="${r1(tk * 1.75)}" rx="8" fill="${INK}"/>${tX(11, tk * 1.2, C ? "Chimpanzé" : "Homme", "start", tk, { fill: "#fff", t: 1 })}</g>`;
    };
    fr = -1; setTimeout(show, 0);
    return svgWrap(W, H, "Animation : un chimpanzé se déplace à quatre pattes, en appui sur les mains ; un Homme marche debout sur ses deux jambes.", pan(0, 0, "C") + (two ? pan(pw + gap, 0, "H") : pan(0, hh + gap, "H")));
  });
  function show() {
    T.forEach((t, q) => { [["l0", .25], ["l1", .55], ["l2", 1]].forEach(([c, k]) => { const g = $(`.${t.id}.${c}`, el); if (g) g.setAttribute("transform", `translate(${r1((ph * (q ? 1 : 1.12) * t.v * k) % t.P)} 0)`); }); });
    const i = Math.floor(ph * N) % N; if (i === fr) return; fr = i; T.forEach((t, q) => { const i2 = q ? i : Math.floor(ph * 1.12 * N) % N, A = $(`.${t.id}.an`, el); if (!A) return; if (A._c) A._c.style.display = "none"; A._c = A.children[i2]; A._c.style.display = ""; });
  }
  let lt = 0; const step = ts => { if (!run || !document.body.contains(el)) { lt = 0; return; } if (lt) ph += Math.min(0.1, (ts - lt) / 1000) * 0.82; lt = ts; show(); requestAnimationFrame(step); };
  const b = $("[data-run]", el), lab = () => { b.textContent = run ? "Pause" : "Reprendre l'animation"; };
  b.onclick = () => { run = !run; lab(); if (run) requestAnimationFrame(step); }; lab(); if (run) requestAnimationFrame(step);
  xst().walk = 1; keep();
};

/* ======================= 2 · Les fiches (le « logiciel Homininés ») : un carré de fouille par espèce ======================= */
/* le carré de fouille : terre tassée, ficelles, mire ; le crâne est à la même échelle pour les cinq espèces */
function carreSVG(k, W, H) {
  const id = "cf" + (++aUid), u = Math.min(W * 0.60 / 22.5, H * 0.80 / 19), bb = skc(k).bb, cx = W / 2, cy = H * 0.5, X = cx - (bb[0] + bb[2]) / 200 * u, Y = cy - (bb[1] + bb[3]) / 200 * u, R = aRnd(HOM.indexOf(HP(k)) * 11 + 5), hw = (bb[2] - bb[0]) / 200 * u, hv = (bb[3] - bb[1]) / 200 * u;
  let g = `<rect width="${W}" height="${H}" fill="#7a5433"/>`;
  for (let i = 0; i < 5; i++) { const y = H * (i + 0.6) / 5, P = []; for (let q = 0; q <= 8; q++) P.push([W * q / 8, y + (R() - 0.5) * 16, 0]); g += `<path d="${aPath(P, false)}" fill="none" stroke="#5f3f24" stroke-width="${r1(3 + R() * 7)}" opacity=".45"/>`; }
  for (let i = 0; i < 70; i++) g += `<ellipse cx="${r1(R() * W)}" cy="${r1(R() * H)}" rx="${r1(1 + R() * 5)}" ry="${r1(.8 + R() * 3)}" fill="${R() > .5 ? "#a77c50" : "#4f331c"}" opacity=".6"/>`;
  g += `<ellipse cx="${r1(cx + 4)}" cy="${r1(cy + 6)}" rx="${r1(hw + 24)}" ry="${r1(hv + 20)}" fill="#3f2713" opacity=".6"/>` + skull(k, X, Y, u);
  const c = 11; g += `<path d="M${c} 0V${H}M${W - c} 0V${H}M0 ${c}H${W}M0 ${H - c}H${W}" stroke="#2a1a0d" stroke-width="4" opacity=".5"/><path d="M${c} 0V${H}M${W - c} 0V${H}M0 ${c}H${W}M0 ${H - c}H${W}" stroke="#fff6dc" stroke-width="2"/>` + [[c, c], [W - c, c], [c, H - c], [W - c, H - c]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#c33d25" stroke="${INK}" stroke-width="2"/>`).join("");
  const s = 10 * u, xs = W - c - 14 - s, ys = H - c - 18; g += `<g>${[0, 1, 2, 3, 4].map(i => `<rect x="${r1(xs + i * s / 5)}" y="${r1(ys)}" width="${r1(s / 5)}" height="8" fill="${i % 2 ? "#fff" : INK}"/>`).join("")}<rect x="${r1(xs)}" y="${r1(ys)}" width="${r1(s)}" height="8" fill="none" stroke="#fff" stroke-width="1.5"/>${tX(xs + s / 2, ys - 6, "10 cm", "middle", 15, { fill: "#fff", h: "#3f2713" })}</g>`;
  return { svg: svgWrap(W, H, `Carré de fouille : le crâne de ${HP(k).nm}, encore couvert de terre.`, `<g>${g}</g>`), box: [cx - hw, cy - hv, hw * 2, hv * 2], c };
}
/* la terre à balayer : une couche dessinée sur un canevas, effacée sous le doigt */
function terre(cv, W, H, c, seed) {
  const d = Math.min(2, window.devicePixelRatio || 1), x = cv.getContext("2d"), R = aRnd(seed); cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
  x.fillStyle = "#c89b62"; x.beginPath(); x.rect(c + 1, c + 1, W - 2 * c - 2, H - 2 * c - 2); x.fill(); x.save(); x.clip();
  for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? "rgba(231,196,143,.5)" : "rgba(160,112,62,.35)"; x.beginPath(); x.ellipse(R() * W, R() * H, 20 + R() * 70, 8 + R() * 22, R() * .6 - .3, 0, 7); x.fill(); }
  for (let i = 0; i < W * H / 260; i++) { x.fillStyle = ["rgba(90,56,26,.5)", "rgba(255,232,190,.6)", "rgba(120,78,40,.45)"][i % 3]; x.beginPath(); x.arc(R() * W, R() * H, .6 + R() * 1.5, 0, 7); x.fill(); }
  for (let i = 0; i < 16; i++) { const a = R() * W, b = R() * H, r = 3 + R() * 7; x.fillStyle = "rgba(60,36,14,.45)"; x.beginPath(); x.ellipse(a + 1.5, b + 2, r * 1.3, r, 0, 0, 7); x.fill(); x.fillStyle = "#b98a55"; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, b, r * 1.25, r * .9, .3, 0, 7); x.fill(); x.stroke(); }
  x.strokeStyle = "rgba(80,48,20,.55)"; x.lineWidth = 1.6; for (let i = 0; i < 7; i++) { let a = R() * W, b = R() * H; x.beginPath(); x.moveTo(a, b); for (let q = 0; q < 5; q++) { a += (R() - .4) * 34; b += (R() - .5) * 24; x.lineTo(a, b); } x.stroke(); }
  x.restore(); return x;
}
/* deux volets en paysage seulement : l'outil reste entier à côté des questions ; en portrait, tout est affiché */
const volets = (k, L, v) => `<div class="otl o2 vol2" role="group" aria-label="Partie affichée">${L.map((t, i) => `<button type="button" data-${k}="${i}" aria-pressed="${i === v}">${t}</button>`).join("")}</div>`;
const surVolets = (el, k, f) => $$(`[data-${k}]`, el).forEach(b => b.onclick = () => { press(el, k, b.dataset[k]); f(+b.dataset[k]); fitObj(); });
const FTX = "sa fiche indique où et quand elle a vécu, sa taille, le volume de son crâne et ses activités";
WID.fiches = el => {
  const X = xst(); obj(X, "fv"); let cur = HP(X.fcur) ? X.fcur : "austr", obs = null, vo = CUR && CUR.it.id === "b2" ? 1 : 0;
  el.className = "hw"; el.innerHTML = `<div class="stage"><p class="stl">${nb(`Choisis une espèce et dégage son crâne : ${FTX}. Ouvre les cinq fiches.`)}</p>
    <div class="tray t5" role="group" aria-label="Espèces">${HOM.map(h => `<button type="button" data-h="${h.k}"><span class="th"></span><span class="tn"><i>${HT[h.k]}</i></span><span class="fvu"></span></button>`).join("")}</div>
    <div class="plate"><div class="pn"></div><p class="nfv" aria-live="polite"></p></div><div class="fz"></div></div>`;
  const root = el.closest(".itemroot"); /* le tableau de l'élève, sous les questions (hors de la grille : l'outil collant passerait dessus), se remplit avec ses réponses */
  if (root && CUR && CUR.it.live) { const v = root.nextElementSibling; if (v && v.classList.contains("tabl")) v.remove(); root.insertAdjacentHTML("afterend", `<figure class="doc tabl"><figcaption class="dh"><span>${CUR.it.liveTitle}</span></figcaption><div class="db"><div id="livefig"></div></div></figure>`); root._live = liveSVG($("#livefig"), (W, F) => LIVE.table(W, F)); }
  const paint = () => {
    const h = HP(cur); X.fcur = cur; keep(); press(el, "h", cur); if (obs) { obs.disconnect(); obs = null; }
    $$("[data-h]", el).forEach((b, i) => { const k = b.dataset.h, e = enfouie(k), t = $(".th", b), st = e ? "0" : "1"; if (t.dataset.st !== st) { t.dataset.st = st; t.innerHTML = e ? thumbTerre(k, i) : thumbSkull(k); } $(".fvu", b).innerHTML = e ? `<span class="sr">fiche à ouvrir</span>` : `${ic("ok")}<span class="sr">fiche ouverte</span>`; });
    $(".pn", el).innerHTML = `<b><i>${h.nm}</i></b><span>${nb(h.ex)}</span>`; const n = Object.keys(X.fv).length; $(".nfv", el).innerHTML = `<b>${n}/5</b> <span>fiches ouvertes</span>`;
    if (enfouie(cur)) fouille(h); else fiche(h);
  };
  const fouille = h => {
    const z = $(".fz", el); z.innerHTML = `<div class="fou"><div class="fzs"></div><canvas aria-hidden="true"></canvas></div><div class="fouc"><p class="readout">${ic("bal")} Passe le doigt sur la terre pour la balayer.</p><button type="button" class="btn onn" data-deg>Dégager le crâne sans balayer</button></div>`;
    const box = $(".fou", z), cv = $("canvas", z); let W = 0, H = 0, cx = null, G = null, vus = null, last = null, fini = false; const NX = 12, NY = 8;
    const mk = () => { W = Math.round(box.clientWidth); H = Math.round(clampN(W * 0.56, 220, document.documentElement.classList.contains("wide") ? 290 : 380)); G = carreSVG(h.k, W, H); $(".fzs", z).innerHTML = G.svg; cv.style.height = H + "px"; cx = terre(cv, W, H, G.c, HOM.indexOf(h) * 7 + 3); vus = new Set(); };
    mk(); if (window.ResizeObserver) { obs = new ResizeObserver(() => { if (!fini && Math.abs(box.clientWidth - W) > 4) mk(); }); obs.observe(box); }
    const fin = () => { if (fini) return; fini = true; tween(650, box, p => { cv.style.opacity = 1 - p; if (p >= 1) { X.fv[cur] = 1; paint(); const f = $(".fgr", el); if (f && !reduced()) f.classList.add("nv"); } }); };
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    const brosse = (a, b) => { const R = clampN(W * 0.065, 26, 44), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 7)); cx.save(); cx.globalCompositeOperation = "destination-out";
      for (let i = 0; i <= n; i++) { const px = a[0] + (b[0] - a[0]) * i / n, py = a[1] + (b[1] - a[1]) * i / n; cx.globalAlpha = 1; cx.beginPath(); cx.arc(px, py, R * 0.72, 0, 7); cx.fill(); cx.globalAlpha = .55; for (let q = 0; q < 7; q++) { const t = Math.random() * 6.283; cx.beginPath(); cx.arc(px + Math.cos(t) * R * .8, py + Math.sin(t) * R * .8, R * .16 + Math.random() * R * .14, 0, 7); cx.fill(); }
        for (let c = 0; c < NX * NY; c++) { const gx = G.box[0] + (c % NX + .5) / NX * G.box[2], gy = G.box[1] + (Math.floor(c / NX) + .5) / NY * G.box[3]; if (Math.hypot(gx - px, gy - py) < R * .95) vus.add(c); } }
      cx.restore(); if (vus.size > NX * NY * 0.66) fin(); };
    cv.addEventListener("touchstart", e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    cv.addEventListener("pointerdown", e => { if (fini) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} last = pt(e); brosse(last, last); });
    cv.addEventListener("pointermove", e => { if (!last || fini) return; const p = pt(e); brosse(last, p); last = p; });
    ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => { last = null; }));
    $("[data-deg]", z).onclick = fin;
  };
  const fiche = h => {
    const z = $(".fz", el); z.innerHTML = `${volets("fvo", ["Lieu et époque", "Corps et activités"], vo)}<div class="fgr" data-vo="${vo}"><figure class="v1"><figcaption>${ic("vol")} Volume du crâne</figcaption><div data-f="cr"></div><p>${nb(h.crTxt)}</p></figure><figure class="v0"><figcaption>${ic("car")} Localisation</figcaption><div data-f="ca"></div><p>${nb(h.locTxt)}</p></figure>
      <figure class="v1"><figcaption>${ic("reg")} Taille moyenne</figcaption><div data-f="ta"></div><p>${nb(h.hTxt)}</p></figure><figure class="v0"><figcaption>${ic("fri")} Époque</figcaption><div data-f="ep"></div><p>${nb(h.epo)}</p></figure>
      <div class="fac v1"><p class="fact">${ic("mar")} Activités</p><ul>${h.act.map((a, i) => `<li>${vig(VACT[h.k][i], h.k)}<span>${nb(a)}</span></li>`).join("")}</ul></div></div><p class="figcap">${nb("Valeurs arrondies : ce sont des ordres de grandeur. Carte simplifiée : aire habitée en orange, exemples de sites de fouille en rouge.")}</p>`;
    const F = { cr: craneFig, ta: tailleFig, ca: (k, W, f) => carte(k, W, f, "Carte : " + HP(k).locTxt), ep: epoFig }; $$("[data-f]", z).forEach(d => liveSVG(d, (W, f) => F[d.dataset.f](h.k, W, f))); surVolets(z, "fvo", v => { vo = v; $(".fgr", z).dataset.vo = v; });
  };
  $$("[data-h]", el).forEach(b => b.onclick = () => { cur = b.dataset.h; paint(); });
  paint();
};
/* vignette de chaque activité, dans l'ordre des listes */
const VACT = { austr: ["arbre", "fruits"], habilis: ["galet", "viande", "fruits"], erectus: ["biface", "feu", "epieu", "migre"], neand: ["outilsP", "cuisson", "bison", "tombe"], sapiens: ["outilsS", "main", "tombe", "ble"] };
/* crâne ouvert et jauge : les cinq crânes sont à la même échelle */
function craneFig(k, W, F) {
  const h = HP(k), tk = clampN(F * 0.74, 14, 20), gw = tk * 5.4, u = Math.min((W - gw - 6) / 23, 13), H = 19.3 * u + 8, X = 0.9 * u + 2, Y = 14.1 * u + 4, S = skc(k), s = u / 100, gx = W - tk * 1.5 - 6, bw = tk * 1.5, y0 = H - 7, hh = H - 14 - tk, V = v => y0 - v / 1600 * hh;
  let g = skull(k, X, Y, u) + `<g transform="translate(${r1(X)} ${r1(Y)}) scale(${s.toFixed(4)})"><path d="${S.dV}" fill="${OR}" stroke="${INK}" stroke-width="${r1(2 / s)}"/><path d="${S.dV}" fill="none" stroke="#fff" stroke-width="${r1(1.4 / s)}" stroke-dasharray="${r1(5 / s)} ${r1(4 / s)}" opacity=".8"/></g>`;
  g += `<rect x="${r1(gx)}" y="${r1(V(h.cr))}" width="${r1(bw)}" height="${r1(y0 - V(h.cr))}" fill="${OR}"/><path d="M${r1(gx)} ${r1(V(1600) - 4)}V${r1(y0)}H${r1(gx + bw)}V${r1(V(1600) - 4)}" fill="none" stroke="${NU}" stroke-width="2.4" stroke-linejoin="round"/>`;
  [500, 1000, 1500].forEach(v => { g += `<path d="M${r1(gx - 5)} ${r1(V(v))}h${r1(bw * .45 + 5)}" stroke="${NU}" stroke-width="2"/>` + tX(gx - 8, V(v) + tk * .35, fmt(v), "end", tk, { fill: NU }); }); g += tX(gx + bw / 2, tk * .82, "cm³", "middle", tk * .95, { fill: NM });
  return svgWrap(W, H, `Crâne de ${h.nm} de profil, cavité du cerveau en orange. Volume : ${h.crTxt}.`, g);
}
/* les cinq silhouettes devant la même toise */
function tailleFig(k, W, F) {
  const h = HP(k), tk = clampN(F * 0.74, 14, 20), L = tk * 2.7, H = clampN(W * 0.56, 152, 230), y0 = H - 6, u = (H - 14) / 200, dx = (W - L - 4) / 5; let g = `<rect x="${r1(L)}" y="${r1(y0 - h.h[1] * 100 * u)}" width="${r1(W - L)}" height="${r1((h.h[1] - h.h[0]) * 100 * u)}" fill="${OR}" opacity=".34"/>`;
  [0, 0.5, 1, 1.5, 2].forEach(m => { const y = y0 - m * 100 * u; g += `<path d="M${r1(L)} ${r1(y)}H${r1(W)}" stroke="${NM}" stroke-width="1" opacity="${m ? .35 : 1}"/><path d="M${r1(L - 6)} ${r1(y)}h6" stroke="${NU}" stroke-width="2"/>` + (m % 1 === 0 ? tX(L - 9, y + tk * (m === 2 ? .7 : m === 0 ? 0 : .35), m + " m", "end", tk, { fill: NU }) : ""); }); g += `<path d="M${r1(L)} ${r1(y0)}V${r1(y0 - 200 * u)}" stroke="${NU}" stroke-width="2"/>`;
  HOM.forEach((o, i) => { const on = o.k === k, x = L + dx * (i + .5) + 5 * u; g += silhouette(o.k, x, y0, u, on ? ["#a3662b", OR, "#ffc68e"] : ["#1f5563", "#2d6e7e", "#3b8191"], { crane: on || !enfouie(o.k), lw: on ? 1.6 : 1.1 }); });
  return svgWrap(W, H, `Taille de ${h.nm} : ${h.hTxt}. Les cinq espèces sont dessinées à la même échelle, devant une toise de 2 mètres.`, g);
}
function epoFig(k, W, F) {
  const h = HP(k), tk = clampN(F * 0.74, 14, 20), L = tk * .9, w = W - L - tk * 1.5, X = t => L + (4 - t) / 4 * w, us = 2.7, h0 = 19.3 * us, H = h0 + 28 + tk * 3.1, bb = skc(k).bb, cx = clampN((X(h.t0) + X(h.t1)) / 2, 12 * us, W - 12 * us); let g = "";
  g += `<g transform="translate(0 ${r1(h0 + 2)})"><rect x="${r1(L)}" y="0" width="${r1(w)}" height="22" fill="#1d5566"/><rect x="${r1(X(h.t0))}" y="0" width="${r1(Math.max(5, X(h.t1) - X(h.t0)))}" height="22" rx="2" fill="${OR}" stroke="${INK}" stroke-width="1.5"/><path d="M${r1(L)} 23H${r1(L + w)}" stroke="${NU}" stroke-width="2"/>`;
  [4, 3, 2, 1, 0].forEach(t => { g += `<path d="M${r1(X(t))} 23v6" stroke="${NU}" stroke-width="2"/>` + tX(X(t), 29 + tk, t ? String(t) : "auj.", "middle", tk, { fill: NU }); }); g += tX(L + w / 2, 29 + tk * 2.15, "millions d'années (Ma)", "middle", tk * .95, { fill: NM }) + "</g>" + skull(k, cx - (bb[0] + bb[2]) / 200 * us, h0 - 2 - bb[3] / 100 * us, us);
  return svgWrap(W, H, `Frise de 4 millions d'années à aujourd'hui : ${h.nm} a vécu ${h.epo}.`, g);
}

/* ---------- le tableau de comparaison, rempli avec les réponses de l'élève ---------- */
const COLS = ["Localisation", "Époque", "Taille moyenne", "Taille du crâne", "Activités"];
const EPO_V = HOM.map(h => h.epo), CR_V = HOM.map(h => h.crTxt), H_V = HOM.map(h => h.hTxt), ACT_V = HOM.map(h => h.actS);
function myTable() {
  const A = (IT().b1 || {}).v || {}, B = (IT().b2 || {}).v || {}, get = (o, i, L) => o && o[i] !== undefined ? L[o[i]] : null;
  return HOM.map((h, i) => [get(A[0], i, LOCCH), get(A[1], i, EPO_V), get(B[1], i, H_V), get(B[0], i, CR_V), get(B[2], i, ACT_V)]);
}
const short = v => v && (/^entre /.test(v) ? v.replace(/^entre /, "").replace(/ et /, " à ") : v).replace(/ millions? d'années/, " Ma").replace(/ à aujourd'hui/, " à auj.").replace(/ \(jusqu'à 1 100 cm³ chez les plus récents\)/, " (jusqu'à 1 100)").replace(/^environ 1,70 m \(1,60 à 1,80 m\)$/, "1,60 à 1,80 m").replace(/(\d) (Ma|cm³)/g, "$1" + NB + "$2");
LIVE.table = (W, F) => {
  const T = myTable(), cell = v => v ? nb(esc(v)) : `<span class="muted">?</span>`, C = k => `<span class="tcs">${thumbSkull(k)}</span>`;
  if (W < F * 44) return `<div class="tcards">${HOM.map((h, i) => `<div class="tcard">${C(h.k)}<div><p class="tcn"><i>${h.nm}</i></p>${COLS.map((c, j) => `<p><b>${c}</b> : ${cell(T[i][j])}</p>`).join("")}</div></div>`).join("")}</div>`;
  return `<div class="tablewrap"><table class="t htab"><thead><tr><th>Espèce</th>${COLS.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${HOM.map((h, i) => `<tr><td><span class="tce">${C(h.k)}<i><b>${HT[h.k]}</b></i></span></td>${T[i].map(v => `<td>${cell(short(v))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
};

/* ======================= 3 · La frise : qui vivait à quelle époque ? ======================= */
const PAIRS = [["habilis", "erectus"], ["neand", "sapiens"]];
const aliveAt = t => HOM.filter(h => t <= h.t0 + 1e-9 && t >= h.t1 - 1e-9);
WID.frise = el => {
  const X = xst(); obj(X, "coex"); let t = typeof X.ft === "number" ? X.ft : 3, zoom = !!X.fz, G = null, sel = null;
  el.className = "hw frw"; el.dataset.vo = 0; el.innerHTML = `${volets("gvo", ["La frise", "Le volume du crâne"], 0)}<div class="stage v0"><p class="stl">${nb("Déplace le curseur dans le temps : la frise indique quelles espèces vivaient à cette époque. Cherche des moments où plusieurs espèces humaines vivaient en même temps.")}</p>
    <div class="figbox frz"></div><div class="plate"><p class="quand"></p><p class="readout" aria-live="polite"></p></div>
    <div class="sld"><button type="button" class="btn onn" data-st="-1" aria-label="Plus ancien">${ic("fl", "bk")}</button><input type="range" data-t aria-label="Époque, de 4 millions d'années à aujourd'hui"><button type="button" class="btn onn" data-st="1" aria-label="Plus récent">${ic("fl")}</button></div>
    <div class="row"><button type="button" class="btn onn" data-z aria-pressed="false"></button></div><div class="coex"></div></div>
    <div class="stage vol v1"><p class="sth2">Le volume du crâne <span>(valeurs moyennes des fiches)</span></p><div class="figbox volz"></div><p class="readout volr" aria-live="polite">Touche une colonne pour lire sa valeur.</p><details><summary>Tableau de valeurs</summary>${tbl(["Espèce", "Volume du crâne"], HOM.map(h => [`<i>${h.nm}</i>`, fmt(h.cr) + NB + "cm³"]))}</details></div>`;
  const span = () => zoom ? 1 : 4, step = () => zoom ? 0.01 : 0.05;
  const fig = liveSVG($(".frz", el), (W, F) => {
    const tk = clampN(F * 0.8, 15, 22), L = 20, w = W - 44, nar = w < F * 17, rh = document.documentElement.classList.contains("wide") ? 40 : clampN(F * 2.3, 44, 58), top = 26, yb = top + rh * 5 + 4, H = yb + tk * 2.7, X2 = v => L + (span() - v) / span() * w, cl = v => clampN(X2(v), L, L + w); G = { L, w };
    let g = "", ticks = zoom ? (w < F * 20 ? [1, 0.6, 0.3, 0] : [1, 0.8, 0.6, 0.4, 0.2, 0]) : [4, 3, 2, 1, 0];
    ticks.forEach(v => { g += `<path d="M${r1(X2(v))} ${top}V${r1(yb)}" stroke="${NM}" stroke-width="1.2" opacity=".28"/><path d="M${r1(X2(v))} ${r1(yb)}v7" stroke="${NU}" stroke-width="2"/>` + tX(clampN(X2(v), tk, W - tk * 1.1), yb + 7 + tk, v === 0 ? "auj." : zoom ? (v === 1 ? "1 Ma" : fmt(v * 1000) + NB + "000") : v + NB + "Ma", v === 1 && zoom ? "start" : "middle", tk, { fill: NU }); });
    g += `<path d="M${L} ${r1(yb)}H${r1(L + w)}" stroke="${NU}" stroke-width="2.4"/>` + tX(L + w / 2, H - 5, zoom ? "Il y a … années" : "Il y a … millions d'années (Ma)", "middle", tk * .95, { fill: NM });
    let noms = ""; HOM.forEach((h, i) => { const y = top + i * rh, vis = h.t1 < span(), on = t <= h.t0 + 1e-9 && t >= h.t1 - 1e-9, x0 = cl(h.t0), x1 = cl(h.t1), aD = vis && (x0 > L + w * .5), us = (rh - 9) / 19.6, sw = 23 * us, bb = skc(h.k).bb;
      const nm = (nar ? h.nm.replace(/^Homo /, "H. ") : h.nm) + (vis ? "" : " (avant)"), lw = nm.length * tk * .52, sx = !vis ? L : aD ? x0 - sw - 8 : x1 + 8, tx = aD ? sx - 8 : sx + sw + 6;
      g += `<g class="ligne${on ? " on" : ""}">`; if (on) g += `<rect x="${r1(aD ? tx - lw - 8 : x0 - 4)}" y="${r1(y + 1)}" width="${r1(aD ? x1 - tx + lw + 12 : tx + lw + 8 - x0 + 4)}" height="${r1(rh - 3)}" rx="8" fill="#fff" opacity=".1"/>`;
      if (vis) g += `<rect x="${r1(x0)}" y="${r1(y + rh * .27)}" width="${r1(Math.max(5, x1 - x0))}" height="${r1(rh * .46)}" rx="4" fill="${on ? OR : "#94683f"}" stroke="${INK}" stroke-width="2"/>`;
      g += `<g opacity="${on ? 1 : .5}">${skull(h.k, sx - bb[0] / 100 * us, y + rh / 2 - (bb[1] + bb[3]) / 200 * us, us)}</g></g>`; noms += tX(tx, y + rh / 2 + tk * .35, nm, aD ? "end" : "start", tk, { fill: on ? "#fff" : NM, it: 1, w: on ? 800 : 600, h: on ? "#24434c" : "var(--nuit)" }); });
    const xc = X2(t); g += `<g class="gr" style="cursor:ew-resize"><rect x="${r1(xc - 24)}" y="0" width="48" height="${r1(yb)}" fill="transparent"/><path d="M${r1(xc)} 18V${r1(yb)}" stroke="${INK}" stroke-width="6" opacity=".6"/><path d="M${r1(xc)} 18V${r1(yb)}" stroke="#ff6b57" stroke-width="3"/><circle cx="${r1(xc)}" cy="14" r="13" fill="#ff6b57" stroke="#fff" stroke-width="2.6"/><path d="M${r1(xc - 3)} 9.5l-4.5 4.5 4.5 4.5M${r1(xc + 3)} 9.5l4.5 4.5-4.5 4.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g><g pointer-events="none">${noms}</g>`;
    return svgWrap(W, H, `Frise : époque de chaque espèce. Le curseur rouge est placé il y a ${fmtMa(t)}.`, g);
  });
  const vol = liveSVG($(".volz", el), (W, F) => {
    const tk = clampN(F * 0.8, 15, 22), L = tk * 4.3, w = W - L - 4, dx = w / 5, us = Math.min(dx * .8 / 23, 5.4), ph = clampN(W * .36, 170, 250), top = 12, y0 = top + ph, H = y0 + 20 * us + tk * (dx < 96 ? 3.5 : 2.6) + 14, V = v => y0 - v / 1600 * ph, nar = dx < 96;
    let g = ""; [0, 400, 800, 1200, 1600].forEach(v => { g += `<path d="M${r1(L)} ${r1(V(v))}H${r1(W)}" stroke="${NM}" stroke-width="1.2" opacity="${v ? .3 : 1}"/>` + tX(L - 8, V(v) + tk * .35, fmt(v), "end", tk, { fill: NU }); });
    g += `<path d="M${r1(L)} ${top - 6}V${r1(y0)}H${r1(W)}" fill="none" stroke="${NU}" stroke-width="2.4"/><g transform="translate(${r1(tk * .8)} ${r1(top + ph / 2)}) rotate(-90)">${tX(0, 0, "Volume du crâne (cm³)", "middle", tk * .95, { fill: NM })}</g>`;
    HOM.forEach((h, i) => { const x = L + dx * i + dx / 2, bw = dx * .56, on = sel === h.k, bb = skc(h.k).bb, S0 = ["Australo.", "habilis", "erectus", "Néandertal", "sapiens"][i], n = nar ? S0 : h.k === "austr" ? "Australo." : h.k === "neand" ? "Néandertal" : h.nm, tz = nar ? Math.max(13.5, dx / 5.5) : Math.min(tk * .95, dx / 6.5);
      g += `<g class="vb" data-b="${h.k}" role="button" tabindex="0" aria-label="${esc(h.nm)} : lire la valeur"><rect x="${r1(L + dx * i)}" y="${top}" width="${r1(dx)}" height="${r1(H - top)}" fill="transparent"/><rect x="${r1(x - bw / 2)}" y="${r1(V(h.cr))}" width="${r1(bw)}" height="${r1(y0 - V(h.cr))}" fill="${on ? "#ffd3a3" : OR}" stroke="${on ? "#fff" : INK}" stroke-width="${on ? 3 : 2}"/>${on ? tX(x, V(h.cr) + tk * 1.25, fmt(h.cr), "middle", tk, { fill: INK, w: 800 }) : ""}${skull(h.k, x - (bb[0] + bb[2]) / 200 * us, y0 + 8 + 9.8 * us - (bb[1] + bb[3]) / 200 * us, us)}${tX(x, y0 + 20 * us + tz + 10 + (nar && i % 2 ? tz * 1.25 : 0), n, "middle", tz, { fill: NU, it: 1 })}</g>`; });
    g += tX(L + w / 2, H - 4, "Espèce", "middle", tk * .95, { fill: NM });
    return svgWrap(W, H, "Diagramme en barres : volume moyen du crâne de chaque espèce, en centimètres cubes.", g).replace('role="img"', 'role="group"');
  });
  const lire = e => { const b = e.target.closest && e.target.closest("[data-b]"); if (!b) return; sel = b.dataset.b; const h = HP(sel); vol.draw(); $(".volr", el).innerHTML = nb(`<i>${h.nm}</i> : <b>${fmt(h.cr)} cm³</b>.`); if (e.type === "keydown") { const n = $(`[data-b="${sel}"]`, el); if (n) n.focus(); } };
  $(".volz", el).addEventListener("click", lire); $(".volz", el).addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lire(e); } });
  const upd = () => {
    if (t > span()) t = span(); const inp = $("[data-t]", el); inp.min = 0; inp.max = span(); inp.step = step(); inp.value = span() - t; inp.setAttribute("aria-valuetext", "il y a " + fmtMa(t));
    const A = aliveAt(t), avant = Object.keys(X.coex).length; PAIRS.forEach(([a, b]) => { if (A.some(h => h.k === a) && A.some(h => h.k === b)) X.coex[a + "+" + b] = 1; }); X.ft = t; X.fz = zoom; keep();
    $(".quand", el).innerHTML = t < 1e-9 ? "Aujourd'hui" : `Il y a<b>${nb(fmtMa(t))}</b>`;
    $(".readout", el).innerHTML = nb(`${A.length > 1 ? "Vivaient" : A.length ? "Vivait" : "Ne vivait"} : ${A.length ? A.map(h => `<b><i>${h.nm}</i></b>`).join(" et ") : "aucune des cinq espèces du tableau"}.`);
    const n = Object.keys(X.coex).length, P = PAIRS.filter(p => X.coex[p.join("+")]);
    $(".coex", el).innerHTML = `<p class="sth2">${nb(`Moments trouvés où deux espèces vivaient en même temps : <b>${n}</b>`)}</p><div class="cx2">${[0, 1].map(i => P[i] ? `<div class="cxo${n > avant && i === n - 1 ? " nv" : ""}"><span class="cxs">${P[i].map(thumbSkull).join("")}</span><span>${P[i].map(k => `<i>${HP(k).nm}</i>`).join(" et ")}</span></div>` : `<div class="cxv"><b>?</b><span>${i === n ? "À trouver sur la frise" : "À trouver"}</span></div>`).join("")}</div>`;
    const zb = $("[data-z]", el); zb.innerHTML = zoom ? "Revenir à 4 millions d'années" : `${ic("lou")} Zoom sur le dernier million d'années`; zb.setAttribute("aria-pressed", zoom); fig.draw();
  };
  surVolets(el, "gvo", v => { el.dataset.vo = v; });
  const arr = v => clampN(Math.round(v / step()) * step(), 0, span());
  $("[data-t]", el).oninput = e => { t = arr(span() - +e.target.value); upd(); };
  dragOn($(".frz", el), x => { t = arr(span() - (x - G.L) / G.w * span()); upd(); });
  $$("[data-st]", el).forEach(b => b.onclick = () => { t = arr(t - +b.dataset.st * step()); upd(); });
  $("[data-z]", el).onclick = () => { zoom = !zoom; if (zoom && t > 1) t = 0.5; upd(); };
  upd();
};
