/* ===== La cause du malaise : scène d'accueil (Tom à l'infirmerie de la base, relié au moniteur) =====
   À charger APRÈS eist_ui.js. Uniquement des déclarations « function ». */
function heroCap(n, T) { return n === T ? "Diagnostic terminé ! Touche une loupe pour revoir son étape." : `<b>${n}/${T}</b> étapes faites. Touche une loupe pour lancer son étape.`; }
function heroSVG(W, F) {
  const cg = (q, pts, c, d) => `<path d="M${pts.map(p => `${r1(p[0] * q)} ${r1(p[1] * q)}`).join("L")}" fill="none" stroke="${c}" stroke-width="${r1(q * .15)}" stroke-linejoin="round" stroke-linecap="round"${d ? ` stroke-dasharray="${r1(q * .24)} ${r1(q * .22)}"` : ""}/>`;
  const pap = (q, c) => `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="${c || "#fffaf0"}"/>`, pic = (q, n, c) => `<g transform="translate(${r1(-q * .68)} ${r1(-q * .68)}) scale(${(q * 1.36 / 24).toFixed(3)})" fill="none" stroke="${c || INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</g>`;
  return heroLoupes(W, F, { rang: 1, ay: .46, x: [.085, .915], alt: "L'infirmerie de la base : Tom, pâle et en sueur, est allongé près d'un moniteur médical. Sept loupes, une par étape.",
    lab: { a1: "Mesures", a2: "Hypothèses", b1: "Matinée", b2: "Courbe", c1: "Effort", d1: "Diagnostic", d2: "Bilan" },
    plus: (nar, B, at) => { const P = MPT[nar ? "infp" : "inf"], a = at(P.e00), b = at(P.e11), w = b[0] - a[0], h = b[1] - a[1], L = (f, y, k, c, n) => { let d = ""; for (let i = 0; i <= 150; i++) d += `${i ? "L" : "M"}${r1(a[0] + w * (.05 + .9 * i / 150))} ${r1(a[1] + h * (y - k * f(i / 150 * n)))}`; return `<path class="mtr" pathLength="100" d="${d}" fill="none" stroke="${c}" stroke-width="${nar ? 1.8 : 3}" stroke-linejoin="round"/>`; }; return L(TRC.puls[0], .30, .17, TRC.puls[1], 4) + L(TRC.spo2[0], .56, .09, TRC.spo2[1], 4) + L(TRC.resp[0], .80, .08, TRC.resp[1], 11); },
    inn: (q, im, nar) => ({
      a1: pap(q, "#06181d") + cg(q, [[-.95, .1], [-.5, .1], [-.38, -.1], [-.26, .1], [-.16, .28], [0, -.68], [.16, .46], [.28, .1], [.95, .1]], "#7dffa0"),
      a2: pap(q, "#fdf3df") + ["o2", "the", "san"].map((n, i) => `<g transform="translate(${r1(q * (-.86 + i * .60))} ${r1(-q * .52)}) scale(${(q * .52 / 24).toFixed(3)})" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</g>`).join("") + cg(q, [[-.74, .30], [-.50, .54]], "#d62828") + cg(q, [[-.50, .30], [-.74, .54]], "#d62828") + cg(q, [[-.14, .30], [.10, .54]], "#d62828") + cg(q, [[.10, .30], [-.14, .54]], "#d62828") + cg(q, [[.42, .44], [.54, .56], [.78, .28]], "#1f8a4c"),
      b1: pap(q) + `<rect x="${-q}" y="${r1(-q * .42)}" width="${q * 2}" height="${r1(q * .62)}" fill="#1f8a4c" opacity=".22"/>` + cg(q, [[-.8, -.02], [-.5, -.40], [-.1, -.24], [.8, -.02]], "#1f8a4c", 1) + cg(q, [[-.8, .02], [-.4, .10], [.1, .34], [.8, .70]], "#d62828"),
      b2: pap(q) + inkL(`M${r1(-q * .62)} ${r1(-q * .66)}V${r1(q * .56)}H${r1(q * .72)}`, nar ? 2.4 : 3.2) + cg(q, [[-.48, -.44], [-.14, -.30], [.2, .06], [.62, .34]], "#d62828"),
      c1: im("m0", -q * 2.1, -q * 1.02, q * 4.4), d1: pap(q, "#cfe3df") + pic(q, "dia", "#0a3a45"), d2: loupeFiche(q, nar) }) });
}
function lockedStage() { return `<div class="stage lockd"><p class="locked">${ic("aide")} ${nb("Donne d'abord ton hypothèse : la suite se débloque ensuite.")}</p></div>`; }
