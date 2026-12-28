/* ===== 5e EIST · Construire une fusée : fusée en coupe à légender et atelier de lancement =====
   Partagé avec la version anglaise (building-a-rocket-dnl) : ses textes sont remplacés à la construction par fusee_en.json. */
Store.key = "eist5-construire-fusee-v1";
const WID = {};

/* --- vraie fusée, paroi ouverte, avec six repères numérotés --- */
function plaque(g, x, y, r, n) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = "#ffac5c"; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.font = `800 ${r * 1.3}px ${POL()}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n, x, y + r * .08); }
function coupe(host) {
  const cote = (W, F) => { const m = MIMG.cp, w = W - TK(F) * 2.3; return { w, h: w * m[1] / m[0] }; };
  return toile(host, "Fusée en coupe avec six repères : 1 au sommet pointu, 2 sur la grande cuve intérieure, 3 sur la paroi extérieure, 4 sur le bloc situé en bas à l'intérieur, 5 sur le cône évasé tout en bas, 6 sur les petites ailes du bas", (W, F) => cote(W, F).h + 12, (g, W, H, F) => {
    const c = cote(W, F), tk = TK(F), r = tk * .95, x0 = 2, y0 = 6, P = MPT.coupe, i = img("cp"), G = g.createLinearGradient(0, 0, 0, H); G.addColorStop(0, "#1b5a68"); G.addColorStop(1, "#092b35"); g.save(); g.beginPath(); if (g.roundRect) g.roundRect(0, 0, W, H, 10); else g.rect(0, 0, W, H); g.clip(); g.fillStyle = G; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(255,255,255,.075)"; g.lineWidth = 1; g.beginPath(); for (let q = tk; q < Math.max(W, H); q += tk * 1.4) { g.moveTo(q, 0); g.lineTo(q, H); g.moveTo(0, q); g.lineTo(W, q); } g.stroke(); if (i.ok) g.drawImage(i, x0, y0, c.w, c.h);
    const T = [1, 2, 3, 4, 5, 6].map(n => ({ n, x: x0 + P["p" + n][0] * c.w, y: y0 + P["p" + n][1] * c.h })).sort((a, b) => a.y - b.y), X = W - r - 5; T.forEach((q, j) => { q.t = Math.max(q.y, j ? T[j - 1].t + r * 2.35 : r + 4); }); const d = T[5].t - (H - r - 5); if (d > 0) for (let j = 5; j >= 0; j--) T[j].t = Math.min(T[j].t, j === 5 ? H - r - 5 : T[j + 1].t - r * 2.35);
    T.forEach(q => { [["rgba(6,24,29,.75)", 5], ["#fff", 2.2]].forEach(([s, w]) => { g.strokeStyle = s; g.lineWidth = w; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(X - r, q.t); g.stroke(); }); g.beginPath(); g.arc(q.x, q.y, 4.5, 0, 7); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }); T.forEach(q => plaque(g, X, q.t, r, q.n)); g.restore();
  });
}
const INFOS = [["Coiffe", "Pointe arrondie au sommet de la fusée. Sa forme fend l'air. Elle protège aussi le satellite."], ["Réservoir", "Grande cuve à l'intérieur de la fusée. Il est rempli de carburant (les ergols)."], ["Corps (structure)", "Paroi solide tout autour de la fusée. Elle tient bon malgré la forte pression des gaz."], ["Chambre de combustion", "Partie du moteur où le carburant brûle. Cela produit beaucoup de gaz très chauds, sous forte pression."], ["Tuyère", "Cône évasé tout en bas. Les gaz brûlés sortent par là, à très grande vitesse."], ["Ailerons", "Petites ailes fixées en bas. Ils gardent la fusée bien droite."]];
WID.rocketDoc = el => { el.innerHTML = `<div class="two"><div class="figbox"></div><div class="infos">${shuffle(INFOS, 11).map(([n, t]) => `<div><b>${n}</b><span>${nb(t)}</span></div>`).join("")}</div></div><p class="cap">Dessin simplifié d'une fusée en coupe (les fiches d'information sont dans le désordre).</p>`; coupe($(".figbox", el)); };

/* --- atelier : choisir la coiffe, les ailerons et le réservoir, puis lancer --- */
const flight = o => { const base = o.tank ? 80 : 40, alt = Math.round(base * (o.nose ? 1 : 0.7) * (o.fins ? 1 : 0.4)); return { alt, wob: !o.fins }; };
WID.atelier = el => {
  const o = { nose: 0, fins: 0, tank: 0 }, hist = []; let p = 0, cur = flight(o), fig = null;
  const OPT = [["nose", "Sommet", ["Plat", "Coiffe pointue"]], ["fins", "Ailerons", ["Sans", "Avec"]], ["tank", "Réservoir", ["Petit", "Grand"]]];
  el.innerHTML = `<div class="hw"><div class="stage"><p class="mt">Choisis les éléments de ta fusée, puis lance-la. Change <b>un seul élément à la fois</b> pour comparer.</p>
    <div class="figbox"></div><div class="opt3">${OPT.map(([k, lab, ch]) => `<div><span class="lab3">${lab}</span><div class="seg" role="group" aria-label="${lab}">${ch.map((c, j) => `<button type="button" data-k="${k}" data-j="${j}">${c}</button>`).join("")}</div></div>`).join("")}</div>
    <div class="ctl animctl"></div><p class="readout" aria-live="polite"></p></div><div class="hist"></div></div>`;
  fig = toile($(".figbox", el), "Vol de la fusée : altitude de 0 à 100 mètres", (W, F) => Math.min(W * 1.02, 25 * F), (g, W, H, F) => {
    const tk = TK(F) * .95, P = MPT.padt, at = fondIm(g, "pt", W, H, 1), r = at(P.r), u0 = (r[1] - at(P.r1)[1]) / 10, top = tk * 4.5, Y = m => r[1] - m / 100 * (r[1] - top), x0 = r[0], alt = q => cur.alt * (1 - Math.pow(1 - q, 2)), X = q => x0 + (cur.wob ? Math.sin(q * 9) * W * .16 * q : 0), up = Math.min(1, p / .7), a = alt(up), now = performance.now() / 1000;
    if (up >= 1) { g.strokeStyle = "#ffac5c"; g.lineWidth = 3; g.setLineDash([9, 6]); g.beginPath(); g.moveTo(8, Y(cur.alt)); g.lineTo(X(1), Y(cur.alt)); g.stroke(); g.setLineDash([]); }
    for (let m = 0; m <= 100; m += 20) { if (up >= 1 && m === cur.alt) { etiq(g, 8, Y(m), m + " m", tk, { al: "start", t: 1, W, fond: "#ffac5c", col: INK }); continue; } g.strokeStyle = "rgba(255,255,255,.62)"; g.lineWidth = 1.6; g.setLineDash(m ? [7, 7] : []); g.beginPath(); g.moveTo(8, Y(m)); g.lineTo(W - 8, Y(m)); g.stroke(); g.setLineDash([]); etiq(g, 8, Y(m), m + " m", tk, { al: "start", t: 1, W }); }
    /* traînée : une bouffée par instant du vol, tant que le moteur brûle */
    if (p > 0) for (let q = 0; q < Math.min(up, .5); q += .014) { const age = (up - q) * 3.15 + Math.max(0, p - .7) * 4.5, s = Math.sin(q * 400); bouffee(g, X(q) + s * 4 + age * 5, Y(alt(q)) + 4, u0 * (.42 + age * .5), .95 - age * .38, 0); }
    if (p > 0) for (let q = 0; q < up; q += .05) { g.beginPath(); g.arc(X(q), Y(alt(q)), 3, 0, 7); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke(); }
    mini(g, X(up), Y(a), u0 * lerp(1, .56, ease(a / 45)), { ...o, rot: cur.wob ? Math.sin(up * 9 + 1) * 55 * up * RAD0 * (up > 0) : 0, fl: p > 0 && up < 1 ? cl((.5 - up) * 9) * Math.min(1, up * 30 + .35) : 0, lf: 6.5, t: now, para: !cur.wob ? ease((p - .72) / .16) : 0 });
    if (p > 0) nuage(g, x0, r[1] + 4, u0, p * 4.5, 0);
  });
  const desc = () => OPT.map(([k, , ch]) => ch[o[k]].toLowerCase()).join(" · ");
  const paintOpts = () => $$("[data-k]", el).forEach(b => b.setAttribute("aria-pressed", o[b.dataset.k] === +b.dataset.j ? "true" : "false"));
  const ctl = animCtl($(".animctl", el), 4500, q => {
    p = q; fig.draw(); const r = $(".readout", el);
    if (q <= 0) r.innerHTML = nb(`Fusée prête : <b>${desc()}</b>. Touche « Lancer ».`);
    else if (q < 1) { if (r.textContent !== "Décollage…") r.innerHTML = "Décollage…"; }
    else { r.innerHTML = `Altitude atteinte : <b>${cur.alt}${NB}m</b>${cur.wob ? " · la fusée part de travers et tourne sur elle-même !" : " · vol bien droit."}`; const d = desc(); if (!hist.some(h => h[0] === d)) hist.push([d, cur.alt, cur.wob]); $(".hist", el).innerHTML = tbl(["Mes essais (sommet · ailerons · réservoir)", "Altitude", "Vol"], hist.map(h => [h[0], h[1] + NB + "m", h[2] ? "de travers" : "droit"])); }
  });
  $$("[data-k]", el).forEach(b => b.onclick = () => { o[b.dataset.k] = +b.dataset.j; cur = flight(o); paintOpts(); ctl.set(0); });
  paintOpts();
};
