/* ===== Le cycle de vie de la mouche : scène d'accueil (une mouche de l'élevage devant le hublot de la base) =====
   À charger APRÈS eist_ui.js. Uniquement des déclarations « function ». */
function heroCap(n, T) { return n === T ? "Enquête terminée ! Touche une loupe pour revoir son étape." : `<b>${n}/${T}</b> étapes faites. Touche une loupe pour lancer son étape.`; }
function heroSVG(W, F) {
  return heroLoupes(W, F, { alt: "Gros plan sur une mouche de l'élevage, devant le hublot de la base : six loupes, une par étape.",
    lab: { a1: "Les stades", a2: "Le cycle", b1: "L'élevage", b2: "Les bocaux", c1: "Dans l'air", d1: "Le bilan" },
    plus: nar => `<g class="mvol"><image href="${IMU.vol}" x="${r1(-W * .02)}" y="0" width="${nar ? 40 : 62}" height="${r1((nar ? 40 : 62) * MIMG.vol[1] / MIMG.vol[0])}"/></g>`,
    inn: (q, im, nar) => ({ a1: im("ga", -q * 1.3, -q, q * 1.3) + im("gb", 0, -q * 1.02, q * 1.3) + im("gc", -q * 1.3, 0, q * 1.3) + im("gd", 0, 0, q * 1.3) + `<path d="M0 ${-q}V${q}M${-q} 0H${q}" stroke="${INK}" stroke-width="3"/>`,
    a2: `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="#fdf3df"/>` + [0, 1, 2, 3].map(i => { const a = i * 90 * RAD0, b = (i * 90 + 62) * RAD0, z = q * .62, c = ["#d62828", "#7d8a86", "#7b4bb7", "#7b4bb7"][i], e = [Math.sin(b) * z, -Math.cos(b) * z], u = [Math.cos(b), Math.sin(b)], t = q * .2; return `<path d="M${r1(Math.sin(a + .16) * z)} ${r1(-Math.cos(a + .16) * z)}A${r1(z)} ${r1(z)} 0 0 1 ${r1(e[0])} ${r1(e[1])}" fill="none" stroke="${c}" stroke-width="${r1(q * .17)}"/><path d="M${r1(e[0] + u[0] * t)} ${r1(e[1] + u[1] * t)}L${r1(e[0] - u[1] * t)} ${r1(e[1] + u[0] * t)}L${r1(e[0] + u[1] * t)} ${r1(e[1] - u[0] * t)}Z" fill="${c}"/>`; }).join(""),
    b1: im("te", -q * 1.55, -q * 1.62, q * 4.6), b2: `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="#d9b67c"/><rect x="${-q}" y="${q * .5}" width="${q * 2}" height="${q}" fill="#8d5a2d"/>` + im("b10", -q * .62, -q * .98, q * 1.25), c1: im("a1", -q * 1.0, -q * 1.02, q * 3.4),
    d1: `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="#c98a55"/><rect x="${r1(-q * .5)}" y="${r1(-q * .66)}" width="${r1(q)}" height="${r1(q * 1.32)}" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>` + inkL([-.36, -.1, .16, .42].map((y, i) => `M${r1(-q * .32)} ${r1(q * y)}h${r1(q * [.62, .5, .64, .4][i])}`).join(""), nar ? 3 : 4, 1, "#1f6fb2") }) });
}
/* outil verrouillé avant l'hypothèse : la mouche attend dans l'ombre */
function lockedStage() { return `<div class="stage lockd lockm" style="background-image:linear-gradient(rgba(6,38,46,.45),rgba(6,38,46,.86)),url(${IMU.gb})"><p class="locked">${ic("aide")} ${nb("Donne d'abord ton hypothèse : la manipulation se débloque ensuite.")}</p></div>`; }
