/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 1 · La diversité des micro-organismes =====
   D'après la fiche « Activité 1 · Observer et comparer des micro-organismes » du professeur (tableau, conversions d'unités, bilan).
   Images de synthèse originales (gen3d/microbes.py, couleurs choisies). Valeurs de taille : ordres de grandeur.
   Se charge après eist_toile.js (toile, img, loopWhile) et mic1_art.js (scènes du quotidien). */
Store.key = "svt3-mic-act1-v1";
const WID = {}, LIVE = {};
/* ---------- les cinq micro-organismes du tableau (ordre de la fiche) ; size en µm ---------- */
const MIC = [
  { k: "ecoli", court: "E. coli", sc: "intestin", cote: "≈ 2 µm", im: "ec", n: 10, tour: 60, lu: 4.7, ax: .2085, foc: 62, type: "Bactérie", nm: "Escherichia coli", col: "#3f7fbf", size: 2, sizeTxt: "environ 2 µm (2 000 nm)", milieu: "l'intestin de l'Homme et des animaux", mal: "la plupart non (certaines souches oui)", cell: "une seule cellule", note: "Elle se multiplie par division : une bactérie donne deux bactéries." },
  { k: "levure", court: "Levure", sc: "fruits", cote: "≈ 7 µm", im: "le", n: 16, tour: 360, lu: 3.7, ax: -.054, ay: .038, foc: 34, type: "Champignon", nm: "Levure de boulanger", col: "#c9a227", size: 7, sizeTxt: "environ 7 µm", milieu: "la surface des fruits ; la pâte à pain", mal: "non", cell: "une seule cellule", note: "Elle fait lever la pâte à pain et fermenter le raisin." },
  { k: "para", court: "Paramécie", sc: "mare", cote: "≈ 200 µm", im: "pa", n: 18, tour: 360, lu: 2.42, foc: 76, type: "Protozoaire", nm: "Paramécie", col: "#2a9d8f", size: 200, sizeTxt: "environ 200 µm (0,2 mm)", milieu: "l'eau douce des mares", mal: "non", cell: "une seule cellule", note: "Elle nage grâce à des milliers de cils et mange des bactéries." },
  { k: "grippe", court: "Grippe", sc: "poumons", cote: "≈ 100 nm", im: "gr", n: 8, tour: 60, lu: 2.12, foc: 46, type: "Virus", nm: "Virus de la grippe", col: "#c0392b", size: 0.1, sizeTxt: "environ 100 nm (0,1 µm)", milieu: "les voies respiratoires (nez, gorge, poumons)", mal: "oui : la grippe", cell: "ce n'est pas une cellule", note: "Il passe d'une personne à l'autre par la toux et les éternuements." },
  { k: "vih", court: "VIH", sc: "sang", cote: "≈ 120 nm", im: "vi", n: 8, tour: 60, lu: 2.12, foc: 24, type: "Virus", nm: "VIH (virus du sida)", col: "#7b3fa0", size: 0.12, sizeTxt: "environ 120 nm (0,12 µm)", milieu: "le sang et certains globules blancs", mal: "oui : le sida", cell: "ce n'est pas une cellule", note: "Il se transmet par le sang et les rapports sexuels non protégés." }];
const MK = k => MIC.find(m => m.k === k);

/* image 3D d'un micro-organisme ou d'un repère : centre du corps en (x, y), px = pixels pour une demi-longueur du corps, f = vue (peut être décimale : fondu entre deux vues) */
const REPS = { cheveu: { im: "ch", lu: 2.2, uni: 1 }, gr: { im: "g", lu: 2.2, uni: 1 } };
function corpsIm(g, k, x, y, px, f, rot, op, cle) {
  const m = MK(k) || REPS[k], w = m.lu * px; let i = 0, q = 0; if (!m.uni) { const v = ((f % m.n) + m.n) % m.n; i = Math.floor(v); q = v - i; }
  const pose1 = (key, a) => { const o = img(key), M = MIMG[key]; if (!o.ok) return; const h = w * M[1] / M[0]; g.globalAlpha = a; g.drawImage(o, -w * (.5 + (m.ax || 0)), -h * (.5 + (m.ay || 0)), w, h); };
  g.save(); g.translate(x, y); if (rot) g.rotate(rot * RAD0); const a = op === undefined ? 1 : op; if (cle) pose1(cle, a); else { pose1(m.im + i, a); if (q > .04 && m.tour === 60 && k !== "ecoli") pose1(m.im + (i + 1) % m.n, a * q); } g.restore();
}
const vueIm = (k, c, alt) => { const key = MK(k) ? MK(k).im + (k === "para" ? 1 : 0) : k === "gr" ? "g0" : "ch"; return `<img class="${c || "mth"}" src="${IMU[key]}" alt="${esc(alt || "")}">`; };
const precharge = L => L.forEach(k => { const m = MK(k); for (let i = 0; i < m.n; i++) img(m.im + i); });

/* ======================= 1 · Le zoom : de 1 mm à 500 nm ======================= */
/* objets de comparaison (µm) */
const REF = [{ k: "cheveu", nm: "Cheveu", size: 70 }, { k: "gr", nm: "Globule rouge", size: 7 }];
const ZOOMS = [{ fov: 1000, x: "×10", b: "×10", ch: "1 mm" }, { fov: 300, x: "×40", b: "×40", ch: "300 µm" }, { fov: 40, x: "×400", b: "×400", ch: "40 µm" }, { fov: 6, x: "×1 000", b: "×1 000", ch: "6 µm" }, { fov: 0.5, x: "", b: "Électronique", ch: "500 nm" }];
const fovDe = u => { const i = Math.min(3, Math.floor(u)); return Math.exp(lerp(Math.log(ZOOMS[i].fov), Math.log(ZOOMS[i + 1].fov), u - i)); };
/* le monde : positions en µm autour du point visé, du plus grand au plus petit ; n = porte son nom ; v = image fixe */
const MONDE = [
  { k: "cheveu", x: -122, y: 0, r: 7, n: 1 }, { k: "cheveu", x: 372, y: 40, r: -13 }, { k: "cheveu", x: -430, y: 0, r: 24 },
  { k: "para", x: 46, y: 82, r: -9, n: 1 }, { k: "para", x: 190, y: -250, r: -52, f: 7 }, { k: "para", x: -262, y: 236, r: 38, f: 12 }, { k: "para", x: -250, y: -262, r: 150, f: 4 },
  { k: "gr", x: 9.5, y: -8.5, r: 12, v: "g0", n: 1 }, { k: "gr", x: 15.5, y: .5, r: -28, v: "g1" }, { k: "gr", x: 2.6, y: -15.5, r: 40, v: "g0" }, { k: "gr", x: 34, y: -30, r: 0, v: "g1" }, { k: "gr", x: -44, y: -26, r: 60, v: "g0" }, { k: "gr", x: -30, y: -52, r: 20, v: "g1" }, { k: "gr", x: 60, y: -62, r: -30, v: "g0" }, { k: "gr", x: 88, y: 12, r: 15, v: "g0" }, { k: "gr", x: -60, y: 40, r: -30, v: "g1" },
  { k: "levure", x: -11, y: 6.5, r: 0, f: 0, n: 1 }, { k: "levure", x: -3.8, y: 14.5, r: 70, f: 5, e: .8 }, { k: "levure", x: -17.5, y: -3, r: 140, f: 11, e: .9 }, { k: "levure", x: -34, y: 22, r: 30, f: 3 }, { k: "levure", x: 26, y: 24, r: 200, f: 8 }, { k: "levure", x: -70, y: -8, r: 90, f: 13 }, { k: "levure", x: 72, y: -24, r: 10, f: 2 },
  { k: "ecoli", x: 1.2, y: -.52, r: 165, n: 1 }, { k: "ecoli", x: -1.55, y: 1.25, r: 24, f: 3 }, { k: "ecoli", x: -1.2, y: -1.9, r: -58, f: 6 }, { k: "ecoli", x: 7.5, y: 4.5, r: 30, f: 2 }, { k: "ecoli", x: 5.2, y: 11, r: 100, f: 5 }, { k: "ecoli", x: -5.6, y: -5.5, r: -35, f: 8 }, { k: "ecoli", x: 12, y: 12.5, r: -15, f: 1 }, { k: "ecoli", x: -8, y: -13, r: 15, f: 4 }, { k: "ecoli", x: 1.6, y: 5.6, r: 200, f: 7 },
  { k: "vih", x: .075, y: .085, r: 0, n: 1 }, { k: "vih", x: -.30, y: -.13, r: 20, f: 3 }, { k: "vih", x: .31, y: .19, r: 0, f: 5 },
  { k: "grippe", x: -.115, y: -.055, r: 0, n: 1 }, { k: "grippe", x: -.21, y: .13, r: 10, f: 2 }, { k: "grippe", x: .03, y: -.185, r: -10, f: 5 }, { k: "grippe", x: .22, y: .02, r: 0, f: 6 }];
const TAILLE = k => (MK(k) || REF.find(r => r.k === k)).size, OBJ7 = ["cheveu", "para", "gr", "levure", "ecoli", "grippe", "vih"], OBZ = { cheveu: 1, para: 1, gr: 2, levure: 2, ecoli: 3, grippe: 4, vih: 4 }, OBN = k => MK(k) ? MK(k).court : REF.find(r => r.k === k).nm;
const has2 = (i, j, s) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const echelle = fov => { const t = fov / 3.4, d = Math.pow(10, Math.floor(Math.log10(t) + 1e-9)), m = t / d; return d * (m >= 5 ? 5 : m >= 2 ? 2 : 1); };
const dist = v => v >= 1000 ? `${fmt(v / 1000)} mm` : v >= 1 ? `${fmt(v >= 10 ? Math.round(v) : Math.round(v * 10) / 10)} µm` : `${fmt(Math.round(v * 1000))} nm`;
WID.zoom = el => {
  const X = xst(); obj(X, "zs"); obj(X, "zv"); let u = clampN(typeof X.zi === "number" ? X.zi : 0, 0, 4), T = 0, vis = true, play = 0, vol = 0;
  precharge(["para", "ecoli", "grippe", "vih"]); ["ch", "g0", "g1", "ze"].forEach(img); MONDE.forEach(o => { if (o.k === "levure") img("le" + o.f); });
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Tous les objets sont montrés à la même échelle. Augmente le grossissement jusqu'au microscope électronique : que vois-tu apparaître ?")}</p>
    <div class="mzv"><div class="figbox mzc"></div><p class="mzl" aria-hidden="true"><b></b><span></span></p><p class="mzr" aria-hidden="true"><span>Champ</span><b></b></p></div>
    <div class="otl ot5" role="group" aria-label="Grossissement">${ZOOMS.map((z, i) => `<button type="button" data-zi="${i}">${z.b}<span class="fvu"></span></button>`).join("")}</div>
    <div class="sld"><button type="button" class="btn onn" data-st="-1" aria-label="Grossir moins">${ic("fl", "bk")}</button><input type="range" min="0" max="400" step="2" data-z aria-label="Grossissement, de ×10 au microscope électronique"><button type="button" class="btn onn" data-st="1" aria-label="Grossir plus">${ic("fl")}</button></div>
    <div class="plate"><p class="readout" aria-live="polite"></p><button type="button" class="btn go" data-play></button></div>
    <div class="mzg" role="group" aria-label="Objets repérés">${OBJ7.map(k => `<button type="button" data-ob="${k}" disabled><span class="mzi">${vueIm(k)}</span><span class="mzn">${OBN(k)}</span></button>`).join("")}</div></div>`;
  let fig = null; fig = toile($(".mzc", el), "", (W, F) => document.documentElement.classList.contains("wide") ? 318 : W < 560 ? W : clampN(W * .60, 330, 470), (g, W, H, F) => {
    const fov = fovDe(u), E = ease((u - 3.22) / .42), D = Math.min(W, H) - 10, px = D / fov, cx = W / 2, cy = H / 2, R = lerp(D / 2, Math.hypot(W, H) / 2 + 4, E), dk = isDark(), tk = clampN(F * .8, 14, 19), fam = getComputedStyle(document.body).fontFamily;
    g.fillStyle = dk ? "#04161c" : "#061c23"; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
    /* la lumière du microscope optique, puis l'écran du microscope électronique */
    if (E < 1) { const l = g.createRadialGradient(cx, cy, D * .04, cx, cy, D * .52); (dk ? ["#d3e8de", "#a9cdc3", "#5b8c86"] : ["#f6fcf5", "#d3ece2", "#8dbdb4"]).forEach((c, i) => l.addColorStop([0, .62, 1][i], c)); g.fillStyle = l; g.fillRect(0, 0, W, H); }
    if (E > 0) { g.globalAlpha = E; const l = g.createRadialGradient(cx, cy * .8, 10, cx, cy, W * .62); l.addColorStop(0, "#2c4750"); l.addColorStop(1, "#0b1c24"); g.fillStyle = l; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    /* poussières : deux tailles à la fois, renouvelées sans fin */
    const j0 = Math.floor(Math.log2(D / 3.2 / px)); for (let j = j0; j < j0 + 2; j++) { const s = Math.pow(2, j), c = s * px, al = clampN((c - D * .16) / (D * .16), 0, 1) * clampN((D * .9 - c) / (D * .3), 0, 1); if (al <= 0) continue; const nx = Math.ceil(W / 2 / c) + 1, ny = Math.ceil(H / 2 / c) + 1;
      for (let a = -nx; a <= nx; a++) for (let b = -ny; b <= ny; b++) { const h = has2(a, b, j), x = cx + (a + has2(b, a, j + 3) - .5) * c, y = cy + (b + has2(a + 9, b, j + 5) - .5) * c, r = c * (.012 + .035 * h * h); g.globalAlpha = al * (.10 + .22 * has2(a, b + 4, j)); g.fillStyle = E > .5 ? "#cfe4e6" : h > .8 ? "#c98a4a" : "#2f6f6c"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
    g.globalAlpha = 1; const L = [];
    MONDE.forEach((o, i) => { const vir = TAILLE(o.k) < .2, al = vir ? ease((u - 3.45) / .35) : 1; if (al <= 0) return; const m = MK(o.k), r = TAILLE(o.k) / 2 * px * (o.e || 1); if (r < .7) return;
      let x = cx + o.x * px, y = cy + o.y * px, rot = o.r, f = o.f || 0; const lim = r * (o.k === "ecoli" ? 4 : 1.5); if (o.k !== "cheveu" && (x + lim < cx - R || x - lim > cx + R || y + lim < cy - R || y - lim > cy + R)) return;
      if (o.k === "cheveu") { const w = r * 2.2, h = w * MIMG.ch[1] / MIMG.ch[0], q = img("ch"); if (!q.ok || x + r * 3 + H * .5 < cx - R || x - r * 3 - H * .5 > cx + R) return; g.save(); g.translate(x, y); g.rotate(rot * RAD0); const n = Math.ceil((H * .75) / h) + 1; for (let a = -n; a < n; a++) g.drawImage(q, -w / 2, a * h, w, h + 1); g.restore(); if (o.n && r > D * .03) { const hy = D * .27, hx = x + hy * Math.tan(rot * RAD0), bo = cx - Math.sqrt(R * R - hy * hy); if (hx + r > bo + 14) L.push([Math.max(hx, bo + 30), cy - hy, o.k]); } return; }
      if (o.k === "para") { x += Math.sin(T * .35 + i) * r * .05; y += Math.cos(T * .28 + i * 2) * r * .03; f += T * 7; } else if (o.k === "ecoli") { x += Math.sin(T * .5 + i) * r * .05 * (1 - E); rot += Math.sin(T * .8 + i) * 3 * (1 - E); f += T * 12; } else if (vir) { x += Math.sin(T * .4 + i) * r * .05; y += Math.cos(T * .33 + i) * r * .05; f += T * 1.6 * (i % 2 ? 1 : -1); } else rot += Math.sin(T * .5 + i) * 4;
      corpsIm(g, o.k, x, y, r, f, rot, al * (o.k === "ecoli" && E > 0 ? 1 - .25 * E : 1), o.v || (o.k === "ecoli" && r > 200 ? "ze" : m && m.k === "levure" ? "le" + o.f : 0));
      if (o.n && r >= D * .045 && r < D * .62 && al > .8) L.push([x, y + r * (o.k === "para" ? .52 : o.k === "ecoli" ? .62 : 1) + tk * 1.25, o.k]); });
    if (E > 0) { g.globalAlpha = E * .10; g.fillStyle = "#000"; for (let y = (T * 14) % 4; y < H; y += 4) g.fillRect(0, y, W, 1.6); g.globalAlpha = 1; }
    if (E < 1) { const l = g.createRadialGradient(cx, cy, D * .36, cx, cy, D * .51); l.addColorStop(0, "rgba(6,28,35,0)"); l.addColorStop(1, `rgba(6,28,35,${.5 * (1 - E)})`); g.fillStyle = l; g.fillRect(0, 0, W, H); }
    g.restore(); if (E < 1) { g.globalAlpha = 1 - E; g.lineWidth = 9; g.strokeStyle = "#10261c"; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 3; g.strokeStyle = "#7fa9a8"; g.stroke(); g.globalAlpha = 1; }
    /* noms, puis barre d'échelle */
    const vu = {}; L.forEach(([x, y, k]) => { if (Math.hypot(x - cx, y - cy) > R * 1.02) { y = Math.min(y, cy + R * .7); x = clampN(x, cx - R * .6, cx + R * .6); } etiq(g, x, Math.min(y, H - tk * 3.2), k === "grippe" ? "Virus de la grippe" : OBN(k), tk, Object.assign({ W }, MK(k) ? {} : { fond: "#ffffff", col: INK, trait: INK })); vu[k] = 1; });
    const b = echelle(fov), bw = b * px, by = H - tk * 1.15, bt = dist(b); g.font = `700 ${tk}px ${fam}`; const tw = Math.max(bw, g.measureText(bt).width) + 20; g.fillStyle = "rgba(6,28,35,.80)"; g.beginPath(); if (g.roundRect) g.roundRect(cx - tw / 2, by - tk * 1.5, tw, tk * 2.3, 6); else g.rect(cx - tw / 2, by - tk * 1.5, tw, tk * 2.3); g.fill(); g.fillStyle = "#fff"; g.textAlign = "center"; g.fillText(bt, cx, by - tk * .35); g.fillRect(cx - bw / 2, by + tk * .1, bw, 4); g.fillRect(cx - bw / 2, by - 1, 2.5, 9); g.fillRect(cx + bw / 2 - 2.5, by - 1, 2.5, 9); g.textAlign = "start";
    fig && fig.lab(`Vue au microscope, champ de ${dist(fov)}. Visible : ${Object.keys(vu).map(OBN).join(", ") || "rien de net"}. Barre d'échelle : ${bt}.`); vus(vu);
  });
  function vus(v) { let n = 0; Object.keys(v).forEach(k => { if (!X.zv[k]) { X.zv[k] = 1; n = 1; } }); if (n) { try { save(); } catch (e) {} } $$("[data-ob]", el).forEach(b => { const on = !!X.zv[b.dataset.ob]; if (b.disabled === on) { b.disabled = !on; b.setAttribute("aria-label", on ? `Revoir : ${OBN(b.dataset.ob)}` : "Objet pas encore repéré"); } b.classList.toggle("on", !!v[b.dataset.ob]); }); }
  let der = "";
  const upd = () => { const i = Math.round(u), net = Math.abs(u - i) < .03, elec = u > 3.42, z = ZOOMS[i]; if (net) { X.zi = i; if (!X.zs[i]) X.zs[i] = 1; } const n = Object.keys(X.zs).length, cle = [net ? i : dist(fovDe(u)), elec, n, play ? 1 : 0].join("|"); $("[data-z]", el).value = Math.round(u * 100); fig.draw(); if (cle === der) return; der = cle; keep();
    press(el, "zi", net ? i : -1); $$("[data-zi]", el).forEach(b => { $(".fvu", b).textContent = X.zs[b.dataset.zi] ? "✓" : ""; }); $(".mzl b", el).textContent = net ? nb(z.x) : ""; $(".mzl span", el).textContent = elec ? "Microscope électronique" : "Microscope optique"; $(".mzr b", el).textContent = net ? nb(z.ch) : nb(dist(fovDe(u))); $("[data-z]", el).setAttribute("aria-valuetext", `${elec ? "microscope électronique" : "microscope optique"}, champ de ${dist(fovDe(u))}`);
    $(".readout", el).innerHTML = nb(`<b>${elec ? "Microscope électronique" : "Microscope optique" + (net ? ", " + z.x : "")}</b> · champ de ${net ? z.ch : dist(fovDe(u))}. <span class="cpv">Grossissements essayés : ${n}/5.</span>`);
    $("[data-play]", el).textContent = play ? "Pause" : u >= 3.97 ? "Recommencer" : "Plonger"; };
  const va = (v, ms, fin) => { const a = u, id = vol = Math.random(); v = clampN(v, 0, 4); if (reduced()) { u = v; upd(); if (fin) fin(); return; } tween(ms || 350 + 900 * Math.abs(v - a), el, p => { if (vol !== id) return; u = p >= 1 ? v : lerp(a, v, ease(p)); [0, 1, 2, 3, 4].forEach(i => { if ((a - i) * (u - i) < 0) X.zs[i] = 1; }); upd(); if (p >= 1 && fin) fin(); }); };
  const stop = () => { play = 0; vol = 0; };
  $$("[data-zi]", el).forEach(b => b.onclick = () => { stop(); va(+b.dataset.zi); });
  $("[data-z]", el).oninput = e => { stop(); let v = +e.target.value / 100; if (Math.abs(v - Math.round(v)) < .07) v = Math.round(v); const a = u; [0, 1, 2, 3, 4].forEach(i => { if ((a - i) * (v - i) < 0) X.zs[i] = 1; }); u = v; upd(); };
  $$("[data-st]", el).forEach(b => b.onclick = () => { stop(); const d = +b.dataset.st; va(d > 0 ? Math.floor(u + 1.001) : Math.ceil(u - 1.001)); });
  $$("[data-ob]", el).forEach(b => b.onclick = () => { stop(); va(OBZ[b.dataset.ob]); });
  /* plongée automatique : une pause à chaque grossissement */
  $("[data-play]", el).onclick = () => { if (play) { stop(); va(Math.round(u), 500); return; } if (u >= 3.97) u = 0; const id = play = Math.random() + 1; upd(); const pas = () => { if (play !== id || !document.body.contains(el)) return; const c = Math.min(4, Math.floor(u + 1.001)); va(c, 1900, () => { if (play !== id) return; if (c >= 4) { play = 0; upd(); } else setTimeout(pas, reduced() ? 400 : 1700); }); }; setTimeout(pas, u === 0 ? 700 : 60); };
  if (window.IntersectionObserver) new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; }).observe($(".mzv", el));
  let im = 0; if (!reduced()) loopWhile(el, dt => { T += dt; im += dt; if (vis && im > .032 && !vol) { im = 0; fig.draw(); } });
  const mo = new MutationObserver(() => { if (!document.body.contains(el)) mo.disconnect(); else fig.draw(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  upd();
};

/* ======================= 2 · Les fiches : mise au point, puis lecture ======================= */
WID.fiches = el => {
  const X = xst(); obj(X, "fv"); let cur = MK(X.fcur) ? X.fcur : "ecoli", foc = {}, tour = 0, vis = true, drag = null, elan = 0; const F0 = k => foc[k] === undefined ? (foc[k] = MK(k).foc > 50 ? 4 : 96) : foc[k];
  MIC.forEach(m => img(m.im + "0")); el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Choisis un micro-organisme, puis tourne la vis de mise au point jusqu'à ce que l'image soit nette : sa fiche s'ouvre. Ouvre les cinq fiches.")}</p>
    <div class="mtr" role="group" aria-label="Micro-organismes">${MIC.map(m => `<button type="button" data-m="${m.k}"><span class="mpo ${m.size < .2 ? "nu" : ""}">${vueIm(m.k)}</span><span class="mnm">${m.court}</span></button>`).join("")}</div>
    <div class="fmg"><div class="fmo"><div class="oeil"><div class="figbox oec"></div></div><p class="oet" aria-hidden="true"></p>
    <div class="sld vis"><button type="button" class="btn onn" data-fo="-1" aria-label="Tourner la vis dans un sens">${ic("fl", "bk")}</button><input type="range" min="0" max="100" step="1" data-foc aria-label="Vis de mise au point"><button type="button" class="btn onn" data-fo="1" aria-label="Tourner la vis dans l'autre sens">${ic("fl")}</button></div></div><div class="fmd" aria-live="polite"></div></div>
    <p class="readout"></p></div>`;
  const oe = $(".oeil", el), cv = toile($(".oec", el), "", W => W, (g, W, H, F) => { const m = MK(cur), pt = W < 290, cy = H * (pt ? .405 : .445), px = W * (cur === "ecoli" ? .235 : cur === "para" ? .39 : cur === "levure" ? (pt ? .25 : .27) : pt ? .275 : .305), dx = cur === "ecoli" ? W * .20 : cur === "levure" ? -W * .05 : 0, net = !!X.fv[cur], tk = clampN(F * .85, 15, 20);
    corpsIm(g, cur, W / 2 + dx, cy, px, tour, 0);
    if (net) { const y = cy + px * (cur === "ecoli" ? .80 : cur === "para" ? .58 : cur === "levure" ? 1.02 : 1.12) + 6, c = m.size < .2 ? "#eaf5f3" : INK, a = W / 2 + dx - px, b = W / 2 + dx + px; g.strokeStyle = g.fillStyle = c; g.lineWidth = 2.6; g.lineCap = "round"; g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.moveTo(a, y - 7); g.lineTo(a, y + 7); g.moveTo(b, y - 7); g.lineTo(b, y + 7); g.stroke(); etiq(g, W / 2 + dx, y + tk * 1.35, nb(m.cote), tk, { t: 1 }); } });
  const flou = () => { const f = X.fv[cur] ? 0 : Math.abs(F0(cur) - MK(cur).foc); $("canvas", el).style.filter = f ? `blur(${(1.2 + f * .30).toFixed(1)}px)` : ""; };
  const fiche = () => { const m = MK(cur), net = !!X.fv[cur]; $(".fmd", el).innerHTML = net ? `<p class="fmn">${nb(m.nm)}</p><p class="fms">${nb(m.note)}</p><dl class="fic"><div>${ic("regl")}<span><dt>Taille</dt><dd>${nb(m.sizeTxt)}</dd></span></div><div class="fmv">${scene(m.sc)}<span><dt>Milieu de vie</dt><dd>${nb(m.milieu)}</dd></span></div><div>${ic("ther")}<span><dt>Peut provoquer une maladie${NN}?</dt><dd>${nb(m.mal)}</dd></span></div><div>${ic("cell")}<span><dt>Une cellule${NN}?</dt><dd>${nb(m.cell)}</dd></span></div></dl>`
    : `<p class="fmn">${nb(m.nm)}</p><p class="fmw">${ic("microsc")}<span>${nb("L'image est floue. Fais glisser la vis de mise au point pour la rendre nette.")}</span></p>`; };
  const paint = () => { const m = MK(cur), net = !!X.fv[cur], n = Object.keys(X.fv).length; X.fcur = cur; keep(); press(el, "m", cur); precharge([cur]); $$("[data-m]", el).forEach(b => { const v = !!X.fv[b.dataset.m]; b.classList.toggle("net", v); b.setAttribute("aria-label", MK(b.dataset.m).nm + (v ? " : fiche ouverte" : " : à mettre au point")); });
    oe.classList.toggle("nu", m.size < .2); oe.classList.toggle("ok", net); $(".vis", el).classList.toggle("fin", net); $("[data-foc]", el).disabled = net; $$("[data-fo]", el).forEach(b => { b.disabled = net; }); $("[data-foc]", el).value = net ? m.foc : F0(cur); vis2(); flou(); fiche(); cv.lab(net ? `Image de synthèse : ${m.nm}. Taille : ${m.sizeTxt}.` : `Image floue : ${m.nm}`); cv.draw();
    $(".oet", el).innerHTML = net ? ic("tourn") + nb("Fais glisser pour tourner") : ""; $(".readout", el).innerHTML = nb(`Fiches ouvertes : <b>${n}/5</b>. Tailles : ordres de grandeur.`); };
  const vis2 = () => { $("[data-foc]", el).style.setProperty("--v", `${(X.fv[cur] ? MK(cur).foc : F0(cur)) * 2.4}px`); };
  const regle = v => { if (X.fv[cur]) return; const m = MK(cur); v = clampN(v, 0, 100); foc[cur] = v; if (Math.abs(v - m.foc) <= 4) { X.fv[cur] = 1; oe.classList.remove("clic"); void oe.offsetWidth; oe.classList.add("clic"); paint(); const d = $(".fmd", el); d.classList.remove("ouv"); void d.offsetWidth; d.classList.add("ouv"); return; } $("[data-foc]", el).value = v; vis2(); flou(); };
  $("[data-foc]", el).oninput = e => regle(+e.target.value); $$("[data-fo]", el).forEach(b => b.onclick = () => regle(F0(cur) + +b.dataset.fo * 6));
  $$("[data-m]", el).forEach(b => b.onclick = () => { cur = b.dataset.m; tour = 0; elan = 0; paint(); });
  /* tourner l'image au doigt ; vers le haut ou le bas, la page défile */
  const pas = () => { const m = MK(cur); return m.n / m.tour * .55; };
  oe.addEventListener("pointerdown", e => { drag = { x: e.clientX, t: tour, lx: e.clientX }; elan = 0; try { oe.setPointerCapture(e.pointerId); } catch (x) {} }); oe.addEventListener("pointermove", e => { if (!drag) return; elan = (e.clientX - drag.lx) * pas() * 14; drag.lx = e.clientX; tour = drag.t + (e.clientX - drag.x) * pas(); cv.draw(); }); ["pointerup", "pointercancel"].forEach(n => oe.addEventListener(n, () => { drag = null; }));
  if (window.IntersectionObserver) new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; }).observe(oe);
  let im = 0; if (!reduced()) loopWhile(el, dt => { if (drag || !vis) return; elan *= Math.pow(.12, dt); tour += dt * ({ ecoli: 10, para: 4.5, levure: 1.6, grippe: 1.8, vih: 1.8 })[cur] + elan * dt; im += dt; if (im > .032) { im = 0; cv.draw(); } });
  paint();
};

/* ---------- le tableau de la fiche, rempli avec les réponses ---------- */
const COLS = ["Groupe", "Taille", "Milieu de vie", "Maladie ?"];
const TYP_CH = ["Bactérie", "Champignon", "Protozoaire", "Virus"], SIZE_CH = ["≈ 100 nm", "≈ 2 µm", "≈ 7 µm", "≈ 200 µm"], MIL_CH = ["intestin", "fruits, pâte à pain", "eau douce des mares", "voies respiratoires", "sang"], MAL_CH = ["oui", "non", "la plupart non"];
const MAL_A = [2, 1, 1, 0, 0], TYP_A = [0, 1, 2, 3, 3], SIZE_A = [1, 2, 3, 0, 0], MIL_A = [0, 1, 2, 3, 4];
function myTable() {
  /* b1 : partie 0 = tâche, 1 = groupes, 2 = tailles · b2 : 0 = milieux, 1 = maladie */
  const A = (IT().b1 || {}).v || {}, B = (IT().b2 || {}).v || {};
  const g = (o, i, L) => o && o[i] !== undefined ? L[o[i]] : null;
  return MIC.map((m, i) => [g(A[1], i, TYP_CH), g(A[2], i, SIZE_CH), g(B[0], i, MIL_CH), g(B[1], i, MAL_CH)]);
}
LIVE.table = (W, F) => {
  const T = myTable(), cell = v => v ? nb(esc(v)) : `<span class="muted">…</span>`, im = m => `<span class="mpo ${m.size < .2 ? "nu" : ""}">${vueIm(m.k)}</span>`;
  if (W < F * 37) return `<div class="tcards">${MIC.map((m, i) => `<div class="tcd">${im(m)}<div><p class="tcn">${nb(m.nm)}</p>${COLS.map((c, j) => `<p><b>${nb(c)}</b> ${cell(T[i][j])}</p>`).join("")}</div></div>`).join("")}</div>`;
  return `<div class="tablewrap"><table class="t htab"><thead><tr><th>Exemple</th>${COLS.map(c => `<th>${nb(c)}</th>`).join("")}</tr></thead><tbody>${MIC.map((m, i) => `<tr><td><span class="tdx">${im(m)}<b>${nb(m.nm)}</b></span></td>${T[i].map(v => `<td>${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
};

/* ======================= 3 · Utiles, sans effet ou dangereux ? ======================= */
const USE = [
  { k: "pain", sc: "pain", lo: "lp", nm: "Levures de la pâte à pain", a: 0, why: "elles produisent un gaz qui fait lever la pâte." },
  { k: "yaourt", sc: "yaourt", lo: "ly", nm: "Bactéries du yaourt", a: 0, why: "elles transforment le lait en yaourt." },
  { k: "intestin", sc: "intestin", lo: "li", nm: "Bactéries de notre intestin", a: 0, why: "elles aident à digérer et occupent la place des microbes dangereux." },
  { k: "mare", sc: "mare", lo: "lm", nm: "Paramécies d'une mare", a: 1, why: "elles vivent dans l'eau, sans effet sur notre santé." },
  { k: "grippe", sc: "rhume", lo: "lg", nm: "Virus de la grippe", a: 2, why: "il provoque la grippe." },
  { k: "angine", sc: "angine", lo: "la", nm: "Streptocoque (bactérie de certaines angines)", a: 2, why: "il provoque une angine bactérienne." }];
WID.tri = el => {
  const X = xst(); obj(X, "tri"); let neuf = null;
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Touche chaque carte pour regarder à la loupe et découvrir ce que fait ce micro-organisme. Découvre les six cartes.")}</p><div class="tri">${USE.map(u => `<button type="button" class="tb" data-u="${u.k}"><span class="tim">${scene(u.sc)}<span class="lop"></span></span><b>${nb(u.nm)}</b><span class="tw" data-w></span></button>`).join("")}</div><p class="readout" aria-live="polite"></p><p class="figcap">${nb("À la loupe : images de synthèse, couleurs choisies, tailles non comparables d'une carte à l'autre.")}</p></div>`;
  const paint = () => { keep(); $$("[data-u]", el).forEach(b => { const u = USE.find(x => x.k === b.dataset.u), on = !!X.tri[u.k], l = $(".lop", b); b.setAttribute("aria-pressed", on); if (on && !l.firstChild) l.innerHTML = `<img src="${IMU[u.lo]}" alt="">`; b.classList.toggle("neuf", neuf === u.k); $("[data-w]", b).innerHTML = on ? `<span class="pfx">${nb("Ce qu'il fait : ")}</span>${nb(u.why)}` : "Touche pour découvrir"; });
    $(".readout", el).innerHTML = nb(`Cartes découvertes : <b>${Object.keys(X.tri).length}/6</b>.`); };
  $$("[data-u]", el).forEach(b => b.onclick = () => { neuf = X.tri[b.dataset.u] ? null : b.dataset.u; X.tri[b.dataset.u] = 1; paint(); });
  paint();
};
