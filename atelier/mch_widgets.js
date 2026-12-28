/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 4 · Le cycle de vie de la mouche : animations et TP virtuels ===== */
Store.key = "eist5-cycle-mouche-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;

/* ---------- partie 1 · étape 1 : la planche des quatre stades, à la loupe ---------- */
const PL = [["A", "ga", "≈ 7 mm", "Petit tonnelet brun et dur. Il ne bouge pas et ne mange pas. On le trouve dans un coin sec de l'élevage."],
  ["B", "gb", "≈ 7 mm", "Six pattes, deux ailes transparentes, deux gros yeux rouges. Elle vole et se pose sur la nourriture."],
  ["C", "gc", "≈ 1 mm chacun", "Petits grains blancs et allongés, déposés en tas sur la nourriture. Ils ne bougent pas."],
  ["D", "gd", "jusqu'à 12 mm", "Ver blanc et mou, sans pattes, sans ailes et sans yeux visibles. Il rampe dans la nourriture et mange sans arrêt."]];
WID.planche = el => {
  const X = xst(); X.lp = X.lp || {}; let cur = -1;
  el.innerHTML = `<div class="hw"><div class="stage"><div class="grand"></div><div class="tray t4" role="group" aria-label="Images à observer">${PL.map((p, i) => `<button type="button" data-lp="${i}" aria-label="Observer l'image ${p[0]} à la loupe"><span class="th">${photo(p[1], "")}</span><span class="tn">Image ${p[0]}</span></button>`).join("")}</div><div class="plate"><div class="pn"><b data-t></b><span class="bst" aria-live="polite"></span></div><span class="cpt" data-n></span></div></div></div>`;
  const lp = () => { const p = PL[cur]; $(".grand", el).innerHTML = p ? `<div class="lentille">${photo(p[1], `Image ${p[0]} : ${p[3]}`)}</div><p class="tail"><b>Image ${p[0]}</b> ${nb("taille réelle : " + p[2])}</p>` : `<div class="mosa" aria-hidden="true">${PL.map(q => photo(q[1], "")).join("")}</div><p class="tail"><b>Quatre images</b> prises dans l'élevage</p>`;
    $("[data-t]", el).textContent = p ? `À la loupe, image ${p[0]}` : "Touche une vignette"; $(".bst", el).innerHTML = nb(p ? p[3] : "La fiche de la loupe s'affichera ici."); $("[data-n]", el).textContent = `${Object.keys(X.lp).length}/4`;
    $$("[data-lp]", el).forEach(b => { b.setAttribute("aria-pressed", String(+b.dataset.lp === cur)); b.classList.toggle("vu", !!X.lp[b.dataset.lp]); }); };
  $$("[data-lp]", el).forEach(b => b.onclick = () => { cur = +b.dataset.lp; X.lp[cur] = 1; keep(); lp(); });
  lp();
};

/* ---------- partie 1 · étape 2 : le cycle de la fiche, qui se dessine avec les réponses de l'élève ---------- */
const CYK = ["gc", "gd", "ga"], CYN = ["Œufs", "Larve (asticot)", "Pupe"];
const ARC = [{ c: "#d62828", k: "#fff", t: "Reproduction" }, { c: "#7b4bb7", k: "#fff", t: "Métamorphose" }, { c: "#7d8a86", k: "#fff", t: "Ni l'une ni l'autre" }];
/* r : { lp: [ordre des stades], rw: { flèche: réponse } } ; o.noms : légende écrite sur les flèches (fiche mémo) */
function cycleSVG(W, F, r, o) {
  o = o || {}; const tk = TK(F) * (o.noms && W < 420 ? .92 : 1.02), R = Math.min(W * .15, F * 5), pad = 5, ry = R * 1.85 + tk * (o.noms ? 1 : .3), rx = Math.min(W / 2 - R - pad, R * 2.9), cx = W / 2, cy = R + ry + pad, H = cy + ry + R + tk * .7, B = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
  let s = `<rect width="${r1(W)}" height="${r1(H)}" rx="10" fill="#fdf3df"/>`; const E = (a, k) => [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)];
  [0, 1, 2, 3].forEach(i => { const ch = r.rw[i], q = ch === undefined ? { c: "#fffaf0", k: INK } : ARC[ch], a0 = (-90 + i * 90) * RAD0, N0 = B[i], N1b = B[(i + 1) % 4], loin = (n, q, s0, sg) => { let a = s0; for (let z = 0; z < 90; z++) { const e = E(a, 1); if (Math.hypot(e[0] - n[0], e[1] - n[1]) > q) break; a += sg * .015; } return a; }, d0 = loin(N0, R + 5, a0, 1), d1 = loin(N1b, R + tk * 1.15 + 4, a0 + Math.PI / 2, -1), A = []; for (let k = 0; k <= 8; k++) A.push(E(d0 + (d1 - d0) * k / 8, 1));
    const b = A[8], p = A[7], L = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1, u = [(b[0] - p[0]) / L, (b[1] - p[1]) / L], t = tk * .95, w = tk * .62, d = aPath(A.map(z => [z[0], z[1], 0]), false), tip = `M${r1(b[0] + u[0] * t)} ${r1(b[1] + u[1] * t)}L${r1(b[0] - u[1] * t * .9)} ${r1(b[1] + u[0] * t * .9)}L${r1(b[0] + u[1] * t * .9)} ${r1(b[1] - u[0] * t * .9)}Z`;
    s += `<g stroke-linejoin="round"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${r1(w + 5)}"/><path d="${tip}" fill="${INK}" stroke="${INK}" stroke-width="5"/><path d="${d}" fill="none" stroke="${q.c}" stroke-width="${r1(w)}"${ch === 2 ? ` stroke-dasharray="${r1(w * 1.3)} ${r1(w * .45)}"` : ""}/><path d="${tip}" fill="${q.c}"/></g>`;
    const c = A[4], pr = tk * .95; s += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(pr)}" fill="${q.c}" stroke="${INK}" stroke-width="2.5"/>` + tX(c[0], c[1] + tk * .37, String(i + 1), "middle", tk * 1.05, { t: 1, fill: q.k, w: 800 });
  });
  B.forEach((b, i) => { const k = i === 0 ? "gb" : CYK[r.lp[i - 1]], nm = i === 0 ? "Mouches adultes" : k ? CYN[r.lp[i - 1]] : `Case ${i + 1}`, id = "cy" + (++aUid), z = { ga: 1.12, gb: 1.2, gc: 1.12, gd: 1.12 }[k] || 1;
    s += `<circle cx="${r1(b[0])}" cy="${r1(b[1])}" r="${r1(R)}" fill="${k ? INK : "#fffaf0"}" stroke="${INK}" stroke-width="3"${k ? "" : ` stroke-dasharray="7 6"`}/>`;
    if (k) s += `<clipPath id="${id}"><circle cx="${r1(b[0])}" cy="${r1(b[1])}" r="${r1(R - 3.5)}"/></clipPath><image href="${IMU[k]}" x="${r1(b[0] - R * z * 1.281)}" y="${r1(b[1] - R * z)}" width="${r1(R * z * 2.5625)}" height="${r1(R * z * 2)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`; else s += tX(b[0], b[1] + tk * .7, "?", "middle", tk * 2.2, { t: 1, fill: "#4d6f69" });
    const w = nm.length * tk * .56 + tk * 1.1, x = clampN(b[0] - w / 2, 3, W - w - 3), y = b[1] + R - tk * .75; s += `<rect x="${r1(x)}" y="${r1(y - tk * .55)}" width="${r1(w)}" height="${r1(tk * 1.7)}" rx="6" fill="${k ? INK : "#fffaf0"}" stroke="${INK}" stroke-width="2"/>` + tX(x + w / 2, y + tk * .66, nm, "middle", tk, { fill: k ? "#fff" : INK, w: 700 }); });
  if (o.noms) { const L = [[ARC[0], "1", "reproduction"], [ARC[1], "3 et 4", "métamorphose"]]; L.forEach((l, i) => { const y = cy + (i - .5) * tk * 2.5, w = l[2].length * tk * .55 + tk; s += tX(cx, y - tk * .1, l[2], "middle", tk * 1.02, { fill: l[0].c, w: 800 }) + tX(cx, y + tk * .98, `flèche${i ? "s" : ""} ${l[1]}`, "middle", tk * .85, { fill: INK, w: 600 }); }); }
  return svgWrap(W, H, "Cycle de vie de la mouche en quatre cases : 1 mouches adultes, " + [1, 2, 3].map(i => `${i + 1} ${r.lp[i - 1] !== undefined ? CYN[r.lp[i - 1]] : "case vide"}`).join(", ") + ". " + [0, 1, 2, 3].map(i => `Flèche ${i + 1} : ${r.rw[i] === undefined ? "pas encore choisie" : ARC[r.rw[i]].t}`).join(", "), s);
}
WID.cycle = el => {
  let sig = "";
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><ul class="arcleg" aria-live="polite"></ul></div></div>`;
  const read = () => { const st = IT().a2 || { v: {} }; return { lp: st.v[0] || [], rw: st.v[1] || {} }; };
  const fig = liveSVG($(".figbox", el), (W, F) => cycleSVG(W, F, read()));
  const leg = () => { const r = read(); $(".arcleg", el).innerHTML = [0, 1, 2, 3].map(i => { const ch = r.rw[i]; return `<li><b style="${ch === undefined ? "" : `background:${ARC[ch].c};border-color:#fff;color:#fff`}">${i + 1}</b><span${ch === undefined ? ` class="muted"` : ""}>${ch === undefined ? "à choisir" : ARC[ch].t}</span></li>`; }).join(""); };
  loopWhile(el, () => { const s = JSON.stringify(read()); if (s !== sig) { sig = s; fig.draw(); leg(); } });
};
WID.cycleOK = el => liveSVG(el, (W, F) => cycleSVG(Math.min(W, 560), F, { lp: [0, 1, 2], rw: { 0: 0, 1: 2, 2: 1, 3: 1 } }, { noms: 1 }));

/* ---------- partie 2 · étape 1 : deux semaines dans l'élevage de la base ---------- */
const NL = 8, DAYS = 14;
const JOUR = [[0, "Jour 0", "Un mâle et une femelle s'accouplent sur la nourriture. Puis la femelle pond un tas de petits grains blancs."],
  [1, "Jour 1", "Des petits vers blancs sortent des grains. Ils rampent dans la nourriture et mangent."],
  [6, "Jour 6", "Les vers ont beaucoup grossi. Ils quittent la nourriture et s'immobilisent dans le coin sec. Ils deviennent des tonnelets bruns."],
  [11, "Jour 11", "Des mouches sortent des tonnelets, qui restent vides. Elles déplient leurs ailes et s'envolent."]];
const larvaMM = d => d < 1 ? 0 : 2 + 10 * ease((d - 1) / 5);
/* la larve qui rampe : trois poses en alternance ; tête à gauche dans les images */
function rampe(g, x, y, w, t, fl, r) { const k = ["l2", "l0", "l1", "l0"][Math.floor(((t % 1) + 1) % 1 * 4)]; ombre(g, x, y + w * .12, w * .5, w * .13, .45); spr(g, k, x, y, w * (k === "l2" ? 1.06 : k === "l1" ? .93 : 1), { fl, rot: r || 0 }); }
WID.elevage = el => {
  const X = xst(); X.el = X.el || { max: 0 }; let d = 0;
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><div class="jours" aria-hidden="true">${Array.from({ length: DAYS + 1 }, (_, i) => `<i data-j="${i}"${JOUR.some(j => j[0] === i) ? ` class="c"` : ""}><span>${i}</span></i>`).join("")}</div><p class="readout" aria-live="polite"></p><div class="row ctl animctl"></div></div><div class="journal"></div></div>`;
  const draw = (g, W, H, F) => {
    const tk = TK(F) * 1.05, nar = W < 640, at = fondIm(g, nar ? "tp" : "te", W, H, nar ? .72 : .5), P = MPT[nar ? "terrap" : "terra"], A = at(P.a), ax = (at(P.ad)[0] - at(P.ag)[0]) / 2, ay = (at(P.av)[1] - at(P.ar)[1]) / 2, C = at(P.c), bx = (at(P.cd)[0] - at(P.cg)[0]) / 2, by = (at(P.cv)[1] - at(P.cr)[1]) / 2, L = Math.max(F * 1.9, at.w * .095);
    const Z = [];                                                       /* objets posés, peints du fond vers l'avant */
    const EP = i => { const a = i * 2.4 + .5, r = .22 + .58 * ((i * 5) % NL) / NL; return [A[0] + Math.cos(a) * ax * .82 * r, A[1] + Math.sin(a) * ay * .74 * r]; }, PP = i => [C[0] + ((i % 4) - 1.5) * bx * .47 + (i > 3 ? bx * .16 : -bx * .06), C[1] + (i > 3 ? by * .42 : -by * .34) + ((i * 7) % 3 - 1) * by * .1];
    const PO = [A[0] - ax * .1, A[1] + ay * .12];
    if (d >= .15 && d < 1.35) { const n = ease((d - .15) / .45); Z.push([PO[1], () => { ombre(g, PO[0], PO[1] + L * .1, L * .55 * n, L * .2, .45); spr(g, "po", PO[0], PO[1], L * .95 * (.35 + .65 * n), { op: d < 1 ? cl(n * 3) : 1 - ease((d - 1) / .35) }); }]); }
    for (let i = 0; i < NL; i++) {
      const e = EP(i), p = PP(i), t0 = 1 + i * .03;
      if (d >= t0 && d < 6) { const gr = larvaMM(d) / 12, w = L * Math.max(.16, gr), k = ease((d - t0) / .8), an = d * 1.1 + i * 1.7, x = lerp(PO[0], e[0], k) + Math.sin(an) * ax * .10, y = lerp(PO[1], e[1], k) + Math.cos(an * .8) * ay * .08; Z.push([y, () => rampe(g, x, y, w, d * 5 + i * .31, Math.cos(an) > 0, Math.sin(an * 2) * 8)]); }
      else if (d >= 6 && d < 6.7) { const t = ease((d - 6) / .7), x = lerp(e[0], p[0], t), y = lerp(e[1], p[1], t) - Math.sin(t * Math.PI) * L * .15; Z.push([y, () => rampe(g, x, y, L, d * 9 + i * .3, p[0] > e[0], 0)]); }
      else if (d >= 6.7) { const out = d >= 11 + i * .1, w = L * .62, ro = ((i * 53) % 70) - 35; Z.push([p[1], () => { ombre(g, p[0], p[1] + w * .16, w * .55, w * .17, .5); if (out) spr(g, "pv", p[0], p[1], w * .92, { rot: ro }); else { const q = ease((d - 6.7) / .35), b = cl((d - 7) / 1.4); if (q < 1) spr(g, "l1", p[0], p[1], lerp(L, w, q), { rot: ro, op: 1 - q }); spr(g, "pu", p[0], p[1], w, { rot: ro, op: q }); if (b > 0) spr(g, "pb", p[0], p[1], w, { rot: ro, op: b }); } }]);
        if (out) { const t = d - 11 - i * .1, k = ease((t - .5) / 1.1), sp = [P.b0, P.b1, P.b2].map(at), T = i < 3 ? [sp[i][0], sp[i][1] - L * .22] : [W * [.52, .66, .82, .93, .74][i - 3], H * [.30, .12, .27, .13, .40][i - 3]], x = lerp(p[0], T[0], k), y = lerp(p[1] - L * .25 * cl(t / .3), T[1], k) - Math.sin(k * Math.PI) * H * .08; Z.push([k > 0 ? 9e3 + i : p[1] + 1, () => {
          if (k <= 0) { ombre(g, x, y + L * .2, L * .4, L * .1, .4); spr(g, "pro", x, y, L * lerp(.55, .95, cl(t / .5)), { fl: i % 2 }); } else if (k < 1) enVol(g, x, y, L * 1.05, d * 1.7 + i, T[0] < p[0]); else if (i < 3) spr(g, "pro", x, y, L, { fl: i % 2, rot: [-28, -14, -10][i] * (i % 2 ? -1 : 1) }); else spr(g, "dos", x, y, L * .82, { rot: [20, -35, 160, 65, -110][i - 3] }); }]); } }
    }
    /* les deux parents */
    if (d < .8) Z.push([A[1] + ay * .3, () => { const k = ease((d - .45) / .3), x = PO[0] + ax * .32, y = PO[1] - ay * .12; ombre(g, x, y + L * .36, L * .6, L * .14, .45); if (k < 1) spr(g, "cou", x, y, L * 1.25, { op: 1 - k }); if (k > 0) spr(g, "pro", x, y + L * .1, L * 1.12, { op: k }); }]);
    else { const m = Math.sin(d * 1.3), x = W * .30 + m * W * .10, y = H * .24 + Math.cos(d * 1.9) * H * .06; Z.push([9e4, () => enVol(g, x, y, L * 1.05, d * 1.7, Math.cos(d * 1.3) < 0)]); const f = [A[0] + ax * (.55 + .12 * Math.sin(d * .8)), A[1] - ay * .72]; Z.push([f[1], () => { ombre(g, f[0], f[1] + L * .24, L * .5, L * .11, .4); spr(g, "pro", f[0], f[1], L * 1.02, { fl: Math.cos(d * .8) < 0 }); }]); }
    Z.sort((a, b) => a[0] - b[0]).forEach(z => z[1]());
    etiq(g, A[0], Math.min(H - tk, at(P.av)[1] + tk * 1.15), "nourriture humide", tk * .92, { W }); etiq(g, C[0], Math.min(H - tk, at(P.cv)[1] + tk * (nar ? 2.6 : 1.5)), "coin sec", tk * .92, { W });
    etiq(g, 10, tk * 1.5, `Jour ${Math.floor(d + 1e-6)}`, tk * 1.5, { al: "start", t: 1 });
    o.lab(`Élevage de mouches, jour ${Math.floor(d)} : ${JOUR.filter(j => d >= j[0]).pop()[2]}`);
  };
  const o = { lab() {} }, fig = toile($(".figbox", el), "Élevage de mouches", (W, F) => W < 640 ? W * .9 : Math.min(W * .587, F * 24), draw); o.lab = fig.lab;
  const jr = () => { const m = X.el.max; $(".journal", el).innerHTML = `<h4>Journal d'élevage</h4><ol>${JOUR.map(j => `<li class="${m >= j[0] ? "on" : ""}"><b>${j[1]}</b><span>${m >= j[0] ? nb(j[2]) : "Pas encore observé."}</span></li>`).join("")}</ol>`; };
  animCtl($(".ctl", el), 22000, p => { d = p * DAYS; if (d > X.el.max + 0.2 || p >= 1) { const was = Math.floor(X.el.max); X.el.max = Math.max(X.el.max, d); if (Math.floor(X.el.max) !== was || p >= 1) { keep(); jr(); } } fig.draw(); const n = Math.floor(d + 1e-6); $$(".jours i", el).forEach((e, i) => { e.classList.toggle("on", i <= n && d > 0); e.classList.toggle("now", i === n); });
    const mm = larvaMM(d), h = nb(d >= 1 && d < 6.7 ? `Taille des plus grosses larves : <b>${Math.round(mm)} mm</b>` : JOUR.filter(j => d >= j[0]).pop()[2]), r = $(".readout", el); if (r._h !== h) { r._h = h; r.innerHTML = h; } });
  jr();
};

/* ---------- partie 2 · étape 2 : l'expérience de Redi (Florence, 1668) ---------- */
const JAR = [{ n: 1, t: "ouvert", s: "ouvert", r: "Les mouches se posent sur la viande et y pondent. Au jour 7, la viande grouille d'asticots." },
  { n: 2, t: "fermé par un couvercle", s: "fermé", r: "Les mouches ne peuvent pas entrer et ne touchent pas la viande. Au jour 7, la viande est pourrie, mais il n'y a aucun asticot." },
  { n: 3, t: "couvert d'une gaze", s: "gaze", r: "L'air passe à travers la gaze, mais pas les mouches. Elles pondent sur la gaze. Au jour 7, la viande est pourrie ; des asticots se trouvent sur la gaze, aucun dans la viande." }];
/* l'atelier du savant : mur ocre, fenêtre, table de bois */
function atelierFl(g, W, H, by) {
  let G = g.createLinearGradient(0, 0, W, by); G.addColorStop(0, "#e9cf9c"); G.addColorStop(1, "#b98650"); g.fillStyle = G; g.fillRect(0, 0, W, by); const R = aRnd(7);
  for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? "rgba(255,240,205,.09)" : "rgba(95,52,20,.07)"; g.beginPath(); g.ellipse(R() * W, R() * by, 14 + R() * W * .09, 8 + R() * 26, R() * 3, 0, 7); g.fill(); }
  const fw = Math.min(W * .24, H * .42), fh = fw * 1.5, fx = W * .5 - fw / 2, fy = -fh * .42; g.save(); g.beginPath(); g.moveTo(fx, fy + fh); g.lineTo(fx, fy + fw / 2); g.arc(fx + fw / 2, fy + fw / 2, fw / 2, Math.PI, 0); g.lineTo(fx + fw, fy + fh); g.closePath(); g.fillStyle = "#6d4526"; g.fill(); g.clip(); const m = fw * .09; g.beginPath(); g.rect(fx + m, fy, fw - 2 * m, fh - m); g.clip(); G = g.createLinearGradient(0, 0, 0, fh * .6); G.addColorStop(0, "#9fd0e6"); G.addColorStop(1, "#f7ecc6"); g.fillStyle = G; g.fillRect(fx, fy, fw, fh); g.fillStyle = "#8aa56a"; g.beginPath(); g.ellipse(fx + fw * .3, fy + fh, fw * .6, fh * .16, 0, 0, 7); g.fill(); g.fillStyle = "#c9713f"; g.fillRect(fx + fw * .55, fy + fh * .74, fw * .3, fh * .3); g.beginPath(); g.arc(fx + fw * .7, fy + fh * .74, fw * .15, Math.PI, 0); g.fill(); g.restore(); g.fillStyle = "#6d4526"; g.fillRect(fx + fw / 2 - m * .3, 0, m * .6, fy + fh); g.fillRect(fx - m * .6, fy + fh - m, fw + m * 1.2, m * 1.3);
  g.save(); g.globalAlpha = .16; g.fillStyle = "#fff6d8"; g.beginPath(); g.moveTo(fx + m, fy + fh); g.lineTo(fx + fw - m, fy + fh); g.lineTo(fx + fw * 1.9, H); g.lineTo(fx - fw * .7, H); g.fill(); g.restore();
  G = g.createLinearGradient(0, by, 0, H); G.addColorStop(0, "#a8703c"); G.addColorStop(.1, "#8d5a2d"); G.addColorStop(1, "#5e381a"); g.fillStyle = G; g.fillRect(0, by, W, H - by); g.strokeStyle = "rgba(45,22,8,.32)"; g.lineWidth = 1.5; for (let i = 1; i < 6; i++) { const y = by + (H - by) * (i / 6) ** 1.3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += W / 8) g.lineTo(x, y + Math.sin(x * .02 + i * 2) * 1.6); g.stroke(); } g.fillStyle = "rgba(255,236,196,.35)"; g.fillRect(0, by, W, 2);
}
WID.redi = el => {
  const X = xst(); X.rd = X.rd || {}; let d = X.rd.end ? 7 : 0;
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="row ctl animctl"></div></div><div class="jres"></div></div>`;
  const fig = toile($(".figbox", el), "Trois bocaux avec un morceau de viande", (W, F) => W < 480 ? W * .98 : Math.min(W * .68, F * 24), (g, W, H, F) => {
    const tk = TK(F) * 1.02, pi = MIMG.b10, jw = Math.min(W / 3 * 1.02, H * .60 * pi[0] / pi[1] * (W < 480 ? 1 : 1.1)), jh = jw * pi[1] / pi[0], fy = H - tk * 3.3, by = fy - jh * .16, L = Math.max(F * 1.7, jw * .36), rot = ease(d / 6); atelierFl(g, W, H, by);
    JAR.forEach((J, j) => {
      const cx = W * (j + .5) / 3, P = MPT["b" + J.n], x0 = cx - jw / 2, y0 = fy - jh * P.bas[1], at = p => [x0 + p[0] * jw, y0 + p[1] * jh], V = at(P.v), T = at(P.h), iw = jw * .55;
      ombre(g, cx, fy - jh * .02, jw * .62, jh * .07, .6); spr(g, "b" + J.n + "0", cx, y0, jw, { ay: 0 }); if (rot > 0) spr(g, "b" + J.n + "1", cx, y0, jw, { ay: 0, op: rot });
      if (rot > .45) { g.save(); g.lineCap = "round"; g.lineWidth = Math.max(1.6, jw * .014); g.strokeStyle = `rgba(150,165,70,${(rot - .45) * 1.2})`; [-1, 0, 1].forEach(k => { const x = V[0] + k * iw * .3, y = V[1] - jh * .13, a = Math.sin(d * 5 + k) * jw * .02; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + a + jw * .03, y - jh * .04, x - a - jw * .03, y - jh * .07, x + a, y - jh * .12); g.stroke(); }); g.restore(); }
      /* œufs et asticots */
      const G = J.n === 3, sf = G ? [T[0], T[1] + jh * .012] : [V[0], V[1] - jh * .055];
      if (J.n !== 2 && d >= 1) { const e = ease((d - 1) / .3), h = ease((d - 2.2) / .5); if (h < 1) spr(g, "po", sf[0], sf[1], jw * .24, { op: e * (1 - h) }); if (d >= 2.2) for (let i = 0; i < 6; i++) { const q = .32 + .68 * ease((d - 2.2) / 4), x = sf[0] + ((i % 3) - 1) * iw * .30 * (.4 + .6 * h) + Math.sin(d * 3 + i * 2) * jw * .03, y = sf[1] + (G ? (i > 2 ? jh * .012 : -jh * .018) : (i > 2 ? jh * .055 : -jh * .005)); rampe(g, x, y, L * .62 * q, d * 4 + i * .23, i % 2, Math.sin(d * 5 + i) * 10); } }
      /* mouches */
      const land = d > .45 && d < 1.7, S0 = J.n === 1 ? [sf[0] - iw * .1, sf[1] - L * .16] : [T[0] - jw * .06, T[1] - L * .2 - (J.n === 2 ? jh * .055 : 0)], ap = ease((d - .15) / .3) * (1 - ease((d - 1.7) / .3)), hv = [cx + Math.sin(d * 2.2 + j * 2) * jw * .30, Math.max(L * .55, T[1] - L * 1.05 + Math.cos(d * 2.9 + j) * L * .22)];
      if (land) { ombre(g, S0[0], S0[1] + L * .24, L * .42, L * .1, .4); spr(g, "pro", S0[0], S0[1], L * .98, { fl: j === 1 }); } else { const x = lerp(hv[0], S0[0], ap), y = lerp(hv[1], S0[1], ap); enVol(g, x, y, L, d * 2.4 + j, Math.cos(d * 2.2 + j * 2) < 0); }
      enVol(g, cx + Math.sin(d * 1.7 + j * 4) * jw * .34, Math.max(L * .5, T[1] - L * 2.0 + Math.cos(d * 2.3 + j * 3) * L * .25), L * .82, d * 2.1 + j + .4, Math.cos(d * 1.7 + j * 4) < 0);
      etiq(g, cx, fy + tk * .95, `Bocal ${J.n}`, tk * 1.08, { t: 1 }); g.save(); g.font = `700 ${tk * .98}px ${getComputedStyle(document.body).fontFamily}`; g.fillStyle = "#fff3dc"; g.textAlign = "center"; g.fillText(J.s, cx, fy + tk * 2.75); g.restore();
    });
    etiq(g, 10, tk * 1.4, `Jour ${Math.floor(d + 1e-6)}`, tk * 1.35, { al: "start", t: 1 });
  });
  const res = () => { $(".jres", el).innerHTML = X.rd.end ? `<h4>Au jour 7, à la loupe</h4><ol>${JAR.map(J => `<li class="on"><b>Bocal ${J.n}</b><span>${nb(J.r)}</span></li>`).join("")}</ol>` : `<p class="lead">${nb("Les résultats à la loupe s'afficheront au jour 7.")}</p>`; };
  animCtl($(".ctl", el), 14000, p => { d = p * 7; if (p >= 1 && !X.rd.end) { X.rd.end = 1; keep(); res(); } fig.draw(); fig.lab(`Trois bocaux avec un morceau de viande, jour ${Math.floor(d)}. Bocal 1 ouvert, bocal 2 fermé par un couvercle, bocal 3 couvert d'une gaze.`);
    const h = nb(d < 0.4 ? "Trois bocaux, trois morceaux de viande fraîche, dans une pièce pleine de mouches." : d < 1.6 ? "Des mouches s'approchent des trois bocaux." : d < 6.9 ? "Les jours passent : la viande se décompose dans les trois bocaux." : "Fin de l'expérience : observe chaque bocal."), r = $(".readout", el); if (r._h !== h) { r._h = h; r.innerHTML = h; } });
  if (X.rd.end) { d = 7; fig.draw(); }
  res();
};

/* ---------- partie 3 · étape 1 : se reproduire dans l'eau ou dans l'air ---------- */
const FM = [["eau", "eau", "Oursins : cellules libérées dans l'eau"], ["air", "ven", "Mouches : cellules libérées dans l'air"], ["acc", "acc", "Mouches : accouplement"]];
const FTXT = { eau: ["Le mâle et la femelle libèrent leurs cellules reproductrices dans l'eau.", "Les spermatozoïdes nagent dans l'eau jusqu'aux ovules : chaque ovule fécondé devient une cellule-œuf."],
  air: ["Et si les mouches libéraient leurs cellules reproductrices dans l'air, comme les oursins dans l'eau ?", "Dans l'air, les spermatozoïdes ne peuvent pas nager : ils se dessèchent et s'arrêtent, les ovules aussi. Aucune cellule-œuf."],
  acc: ["Le mâle se pose sur le dos de la femelle : c'est l'accouplement. Il dépose ses spermatozoïdes dans le corps de la femelle.", "Les spermatozoïdes rejoignent les ovules à l'intérieur de la femelle : cellules-œufs. Puis la femelle pond ses œufs sur la nourriture."] };
const OVP = [[0.36, 0.36], [0.5, 0.26], [0.64, 0.36], [0.42, 0.56], [0.58, 0.56]];
function fondMer(g, W, H, gy, ph) {
  let G = g.createLinearGradient(0, 0, 0, H); G.addColorStop(0, "#7fd0dc"); G.addColorStop(.5, "#2f8ea3"); G.addColorStop(1, "#125368"); g.fillStyle = G; g.fillRect(0, 0, W, H);
  g.save(); g.globalCompositeOperation = "screen"; for (let i = 0; i < 6; i++) { const x = W * (.04 + i * .18) + Math.sin(ph * .08 + i) * W * .02; G = g.createLinearGradient(0, 0, 0, H * .85); G.addColorStop(0, "rgba(220,250,255,.30)"); G.addColorStop(1, "rgba(220,250,255,0)"); g.fillStyle = G; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + W * .07, 0); g.lineTo(x - W * .02, H * .85); g.lineTo(x - W * .16, H * .85); g.fill(); } g.restore();
  const R = aRnd(11); [["#1b5f6d", .10, .9], ["#0f4857", .05, 1.5]].forEach(([c, h, f], k) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += W / 24) g.lineTo(x, gy - H * h * (.6 + .5 * Math.sin(x / W * 7 * f + k * 2) + .25 * Math.sin(x / W * 19 + k))); g.lineTo(W, H); g.fill(); });
  G = g.createLinearGradient(0, gy, 0, H); G.addColorStop(0, "#d9c08c"); G.addColorStop(1, "#8f7648"); g.fillStyle = G; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += W / 20) g.lineTo(x, gy + Math.sin(x / W * 9) * H * .012); g.lineTo(W, H); g.fill();
  for (let i = 0; i < 46; i++) { const x = R() * W, y = gy + H * .02 + R() * (H - gy), r = 1.5 + R() * H * .012; g.fillStyle = ["#b89a62", "#f0dfb4", "#7c6540"][i % 3]; g.beginPath(); g.ellipse(x, y, r * 1.5, r, 0, 0, 7); g.fill(); }
  [[.06, "#2f7f57"], [.94, "#7b3f63"], [.905, "#2f7f57"]].forEach(([q, c], k) => { for (let j = 0; j < 4; j++) { const x = W * q + (j - 1.5) * W * .018, h = H * (.20 + .07 * ((j * 3 + k) % 4)), s = Math.sin(ph * .22 + j + k) * W * .014; g.strokeStyle = c; g.lineWidth = Math.max(3, W * .009); g.lineCap = "round"; g.beginPath(); g.moveTo(x, gy + H * .03); g.bezierCurveTo(x - W * .012, gy - h * .35, x + W * .014 + s, gy - h * .7, x + s * 1.8, gy - h); g.stroke(); } });
  for (let i = 0; i < 14; i++) { const y = ((R() * H - ph * (3 + i % 4)) % (H * .85) + H * .85) % (H * .85); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1.2; g.beginPath(); g.arc(R() * W, y, 1.5 + R() * 3, 0, 7); g.stroke(); }
}
WID.fecond = el => {
  const X = xst(); X.fe = X.fe || {}; let mode = null, t = 0, ph = 0;
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><div class="otl o3" role="group" aria-label="Situation à observer">${FM.map(f => `<button type="button" data-fm="${f[0]}">${ic(f[1])}<span>${nb(f[2])}</span></button>`).join("")}</div><div class="plate"><p class="bst readout" aria-live="polite"></p><span class="cpt tried"></span></div></div></div>`;
  const fig = toile($(".figbox", el), "Choisis une situation", (W, F) => W < 480 ? W * .86 : Math.min(W * .62, F * 22), (g, W, H, F) => {
    const tk = TK(F) * 1.02, gy = H * .84, R = Math.max(F * .5, W * .024), sr = Math.max(2.6, R * .26), nar = W < 480;
    if (!mode) { const n = 3; ["mer", "ai", "a1"].forEach((k, i) => { g.save(); g.beginPath(); g.rect(W / n * i + (i ? 2 : 0), 0, W / n - (i ? 2 : 0), H); g.clip(); if (k === "mer") { fondMer(g, W, H, gy, 3); spr(g, "of", W / 6, gy, W * .22); } else { g.translate(W / n * (i - .0) - (i === 2 ? W * .05 : 0), 0); fondIm(g, k, W * (i === 2 ? .95 : 1), H); if (i === 1) enVol(g, W / 6, H * .42, W * .22, .3, 0); } g.restore(); }); g.fillStyle = "rgba(16,38,28,.28)"; g.fillRect(0, 0, W, H); etiq(g, W / 2, H / 2, nb("Choisis une situation"), tk * 1.15, { t: 1 }); return; }
    if (mode === "eau" || mode === "air") {
      const wet = mode === "eau", ow = W * (nar ? .27 : .22); let fp = [W * .16, gy - ow * .22], mp = [W * .84, gy - ow * .22], sol = gy;
      if (wet) { fondMer(g, W, H, gy, ph); [fp, mp].forEach((p, i) => { ombre(g, p[0], gy + ow * .06, ow * .5, ow * .1, .5); spr(g, i ? "om" : "of", p[0], p[1], ow); }); }
      else { const at = fondIm(g, "ai", W, H), q = at(MPT.air.f), z = at(MPT.air.m); sol = q[1]; fp = [Math.max(W * .15, q[0]), sol - ow * .30]; mp = [Math.min(W * .85, z[0]), sol - ow * .30]; [fp, mp].forEach((p, i) => { ombre(g, p[0], sol + ow * .02, ow * .55, ow * .1, .5); spr(g, "pro", p[0], p[1], ow * 1.12, { fl: i }); }); }
      const ov = OVP.map((o, i) => { const k = ease(t / 0.3), tx = W * o[0], ty = wet ? H * o[1] : sol + R * (.3 + (i % 2) * 1.1), x = lerp(fp[0], wet ? tx : W * (.27 + i * .055), k), y = lerp(fp[1] - ow * .15, ty, k) - (wet ? 0 : Math.sin(k * Math.PI) * H * .16); return [x + (wet ? Math.sin(ph * .3 + i) * 2 : 0), y + (wet ? Math.cos(ph * .25 + i) * 2 : 0)]; });
      const fert = wet ? ease((t - 0.7) / 0.12) : 0, dry = wet ? 0 : ease((t - 0.35) / 0.25);
      ov.forEach(([x, y]) => { if (!wet) ombre(g, x, y + R * .7, R, R * .3, .35 * cl(t / .3)); if (t > .01) ovuleC(g, x, y, R, dry, fert); });
      for (let i = 0; i < 15; i++) { const k0 = ease((t - 0.1 - (i % 5) * 0.02) / 0.2); if (k0 <= 0) continue; const o = ov[i % 5];
        if (wet) { const k = ease((t - 0.2 - (i % 4) * 0.03) / 0.5), sx = lerp(mp[0], mp[0] - W * 0.12, k0), sy = lerp(mp[1] - ow * .2, H * (0.22 + (i % 5) * 0.1), k0), ang = (i / 15) * 1.2 - 0.6, rr = R * (1.35 + (i % 3) * 0.3), tx = o[0] + Math.cos(ang + Math.PI * 0.1) * rr, ty = o[1] + Math.sin(ang) * rr; if (t >= 0.7 && i % 3) continue; spermC(g, lerp(sx, tx, k), lerp(sy, ty, k), Math.atan2(ty - sy, tx - sx), sr, 0, t < .72, ph + i); }
        else { const x = lerp(mp[0], W * (0.5 + (i % 5) * 0.06) - W * 0.06 * (i % 3) + W * .05, k0), fall = ease((t - 0.3 - (i % 4) * 0.03) / 0.3), y = lerp(lerp(mp[1] - ow * .15, H * (0.30 + (i % 5) * 0.07), k0), sol + R * (.2 + (i % 4) * .5), fall); spermC(g, x, y, Math.PI * (1 + 0.2 * Math.sin(i)), sr, dry, dry < 0.6, ph + i); } }
      etiq(g, fp[0], H - tk * 1.05, "femelle", tk, { W }); etiq(g, mp[0], H - tk * 1.05, "mâle", tk, { W });
      if (fert > 0.5) etiq(g, W / 2, tk * 1.7, "cellules-œufs", tk * 1.12, { fond: "#ffd666", col: INK, W, op: fert });
      if (!wet && dry > 0.5) etiq(g, W / 2, tk * (nar ? 3.7 : 1.7), nar ? "cellules desséchées" : "cellules desséchées : pas de fécondation", tk * 1.02, { fond: "#fffaf0", col: "#8f3a12", W, op: dry });
      if (!wet) etiq(g, W - 8, tk * (nar ? 1.4 : 3.8), nb("⚠ expérience imaginée"), tk * .88, { al: "end", W });
    } else {
      const at = fondIm(g, "a0", W, H, .4), Q = MPT.acc, k = ease(t / .2), kb = ease((t - .19) / .05), kc = ease((t - .80) / .08), ke = ease((t - .87) / .08), m = at(Q.male), f = at(Q.ventre), fw = at.w * .30; const ov = (n, op) => { g.save(); g.globalAlpha = op; fondIm(g, n, W, H, .4); g.restore(); };
      if (kb > 0 && kc < 1) ov("a1", kb); if (kc > 0) { g.save(); if (kc < 1) g.globalAlpha = kc; fondIm(g, ke > 0 ? "a2" : "a0", W, H, .4); g.restore(); if (ke > 0 && ke < 1) { ov("a0", 1 - ke); } }
      if (kb < 1) enVol(g, lerp(W * .62, m[0], k), lerp(H * .06, m[1], k) - Math.sin(k * Math.PI) * H * .05, fw, t * 14, 1);
      if (kc > 0 && kc < 1.01 && t < .97) enVol(g, lerp(m[0], W * .55, ease((t - .8) / .17)), lerp(m[1], -fw * .4, ease((t - .8) / .17)), fw, t * 14, 0);
      const te = at(Q.tete); etiq(g, te[0] + (nar ? -tk : 0), H - tk * 1.05, "femelle", tk, { W }); if (kb > .5 && kc < .5) etiq(g, m[0], Math.max(tk * 1.2, m[1] - fw * .32), "mâle", tk, { W });
      if (ke > .5) { const p = at(Q.ponte); etiq(g, p[0], p[1] + tk * 1.9, "œufs pondus", tk, { W, fond: "#ffd666", col: INK }); }
      /* loupe : dans le ventre de la femelle */
      const ir = Math.min(W * (nar ? .27 : .215), H * .40), ix = W - ir - W * .025, iy = ir + tk * (nar ? 1.9 : 2.1), zo = ease((t - 0.22) / 0.08) * (1 - ease((t - .97) / .02) * 0);
      if (zo > 0) { g.save(); g.globalAlpha = zo; g.strokeStyle = "#fff"; g.lineWidth = 2.5; g.setLineDash([2, 6]); g.lineCap = "round"; const a = Math.atan2(iy - f[1], ix - f[0]); [-.5, .5].forEach(q => { g.beginPath(); g.moveTo(f[0], f[1]); g.lineTo(ix + Math.cos(a + Math.PI / 2 * Math.sign(q)) * ir * .97, iy + Math.sin(a + Math.PI / 2 * Math.sign(q)) * ir * .97); g.stroke(); }); g.setLineDash([]); g.beginPath(); g.arc(f[0], f[1], tk * .45, 0, 7); g.stroke();
        g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(ix, iy, ir * .965, 0, 7); g.fillStyle = "#fffaf0"; g.fill(); g.beginPath(); g.arc(ix, iy, ir * .92, 0, 7); g.clip();
        let G = g.createRadialGradient(ix, iy, 0, ix, iy, ir); G.addColorStop(0, "#c98a5f"); G.addColorStop(1, "#7a4a2c"); g.fillStyle = G; g.fillRect(ix - ir, iy - ir, ir * 2, ir * 2); G = g.createLinearGradient(0, iy - ir * .6, 0, iy + ir * .6); G.addColorStop(0, "#f7cdbd"); G.addColorStop(.5, "#eda995"); G.addColorStop(1, "#c97a68"); g.beginPath(); g.moveTo(ix - ir * 1.1, iy - ir * .16); g.bezierCurveTo(ix - ir * .6, iy - ir * .2, ix - ir * .45, iy - ir * .62, ix + ir * .15, iy - ir * .6); g.bezierCurveTo(ix + ir * .75, iy - ir * .58, ix + ir * .84, iy - ir * .2, ix + ir * .84, iy); g.bezierCurveTo(ix + ir * .84, iy + ir * .25, ix + ir * .7, iy + ir * .6, ix + ir * .12, iy + ir * .58); g.bezierCurveTo(ix - ir * .45, iy + ir * .56, ix - ir * .6, iy + ir * .2, ix - ir * 1.1, iy + ir * .16); g.closePath(); g.fillStyle = G; g.fill(); g.lineWidth = ir * .045; g.strokeStyle = "#8f4536"; g.stroke();
        const rr = ir * .125, OV = [[.02, -.28], [.40, -.30], [.14, .08], [.55, .04], [.30, .36]].map(([a2, b]) => [ix + a2 * ir, iy + b * ir]), fz = ease((t - 0.62) / 0.12); OV.forEach(([x, y]) => ovuleC(g, x, y, rr, 0, fz));
        for (let i = 0; i < 10; i++) { const k2 = ease((t - 0.3 - (i % 5) * 0.025) / 0.3); if (k2 <= 0 || (t > 0.66 && i % 2) || t > 0.76) continue; const o = OV[i % 5], sx = ix - ir * .98, sy = iy + (i % 3 - 1) * ir * .07, tx = o[0] - rr * 1.35, ty = o[1] + (i < 5 ? -1 : 1) * rr * .5; spermC(g, lerp(sx, tx, k2), lerp(sy, ty, k2) + Math.sin(k2 * 9 + i) * rr * .25 * (1 - k2), Math.atan2(ty - sy, tx - sx), ir * .032, 0, t < .66, ph + i); }
        g.restore(); etiq(g, ix, tk * 1.05, "dans la femelle", tk, { W, op: zo }); if (fz > .5) etiq(g, ix, iy + ir + tk * .2, "cellules-œufs", tk * 1.05, { W, fond: "#ffd666", col: INK, op: fz }); }
    }
  });
  const rd = () => { $(".readout", el).innerHTML = nb(mode ? FTXT[mode][t >= 1 ? 1 : 0] : "Compare trois situations : touche un bouton pour lancer l'animation."); $(".tried", el).textContent = `${Object.keys(X.fe).length}/3`; $$("[data-fm]", el).forEach(b => { b.setAttribute("aria-pressed", String(b.dataset.fm === mode)); b.classList.toggle("vu", !!X.fe[b.dataset.fm]); }); fig.lab(mode ? `${FM.find(f => f[0] === mode)[2]} : ${FTXT[mode][t < 1 ? 0 : 1]}` : "Choisis une situation"); };
  $$("[data-fm]", el).forEach(b => b.onclick = () => { mode = b.dataset.fm; t = 0; rd(); fig.draw(); });
  loopWhile(el, dt => { if (!mode) return; ph += dt * 9; if (t < 1) { t = Math.min(1, t + dt / 7); if (t >= 1) { X.fe[mode] = 1; keep(); rd(); } fig.draw(); } else if (mode === "eau" && !reduced()) fig.draw(); });
  rd();
};

/* ---------- illustrations des documents ---------- */
WID.docR = el => { el.className = "dfg"; toile(el, "Trois bocaux avec de la viande fraîche, dans l'atelier de Redi", W => W * .44, (g, W, H) => { const jh = H * .74, jw = jh * MIMG.b10[0] / MIMG.b10[1], fy = H * .95; atelierFl(g, W, H, fy - jh * .2); [1, 2, 3].forEach((n, i) => { const cx = W * (.5 + (i - 1) * Math.min(.3, jw * 1.12 / W)); ombre(g, cx, fy - jh * .05, jw * .6, jh * .07, .6); spr(g, "b" + n + "0", cx, fy - jh * .94, jw, { ay: 0 }); }); }); };
WID.docE = el => { el.className = "dfg"; toile(el, "Deux oursins dans l'eau de mer, avec des ovules et des spermatozoïdes entre eux", W => W * .40, (g, W, H) => { const gy = H * .84, w = W * .22, r = W * .018; fondMer(g, W, H, gy, 4); spr(g, "of", W * .17, gy - w * .2, w); spr(g, "om", W * .83, gy - w * .2, w); [[.36, .42], [.45, .28], [.48, .56]].forEach(p => ovuleC(g, W * p[0], H * p[1], r, 0, 0)); [[.60, .30], [.66, .48], [.58, .60], [.70, .26], [.56, .42]].forEach((p, i) => spermC(g, W * p[0], H * p[1], Math.PI * (1 + .12 * Math.sin(i * 2)), r * .3, 0, 1, i)); }); };
WID.docJ = el => { el.className = "durees"; el.innerHTML = [["Œuf", "1 jour", 1], ["Larve (asticot)", "5 jours", 5], ["Pupe", "5 jours", 5], ["Adulte", "environ 20 jours", 20]].map(r => `<div><b>${r[0]}</b><span>${nb(r[1])}</span><i style="width:${r[2] * 5}%"></i></div>`).join(""); };
