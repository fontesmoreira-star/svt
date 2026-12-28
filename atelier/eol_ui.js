/* ===== L'éolienne sur Mars : scène d'accueil (la base dans la tempête, l'ingénieure montre l'éolienne) =====
   À charger APRÈS eist_ui.js. Uniquement des déclarations « function ». */
function heroCap(n, T) { return n === T ? "Enquête terminée ! Touche une loupe pour revoir son étape." : `<b>${n}/${T}</b> étapes faites. Touche une loupe pour lancer son étape.`; }
function heroSVG(W, F) {
  const R = aRnd(6), gr = (B, n) => Array.from({ length: n }, (_, i) => { const y = R() * B, l = 14 + R() * 60, d = 1.2 + R() * 2.4; return `<path class="pous" style="animation-duration:${d.toFixed(2)}s;animation-delay:${(-R() * 4).toFixed(2)}s" d="M${r1(-l)} ${r1(y)}l${r1(l)} ${r1(l * .05)}" stroke="${i % 3 ? "#f2c39c" : "#7c361b"}" stroke-width="${(1 + R() * 2).toFixed(1)}" stroke-linecap="round" opacity="${(.35 + R() * .45).toFixed(2)}"/>`; }).join("");
  return heroLoupes(W, F, { ay: .5, x: W < 1000 ? [.1, .63] : [.09, .55], alt: "La base sur Mars dans une tempête de poussière : les panneaux solaires sont recouverts de sable, une personne en combinaison montre une éolienne. Quatre loupes, une par étape.",
    lab: { a1: "La soufflerie", b1: "Convertir", c1: "Le vent martien", d1: "Ma réponse" },
    plus: (nar, B) => `<g style="--lg:${Math.round(W + 90)}px">${gr(B, nar ? 26 : 54)}</g>`,
    inn: (q, im, nar) => ({
      a1: im("so", -q * 1.15, -q * 1.05, q * 3.6),
      b1: `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="#a5492b"/><rect x="${r1(-q * 1.1)}" y="${r1(-q * .52)}" width="${r1(q * 2.2)}" height="${r1(q * 1.04)}" fill="#f6dc9c" stroke="${INK}" stroke-width="2.5"/>` + inkL([0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${r1(-q * .8 + i * q * .23)} ${r1(-q * .52)}v${r1(q * (i % 2 ? .2 : .34))}M${r1(-q * .85 + i * q * .27)} ${r1(q * .52)}v${r1(-q * (i % 2 ? .2 : .34))}`).join(""), nar ? 2 : 2.8) + `<path d="M${r1(q * .18)} ${r1(-q * .8)}V${r1(q * .8)}" stroke="#d62828" stroke-width="${nar ? 4 : 6}" stroke-linecap="round"/>`,
      c1: im("ma", -q * 1.3, -q * 1.9, q * 3.4), d1: loupeFiche(q, nar) }) });
}
