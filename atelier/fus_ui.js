/* ===== Construire une fusée : scène d'accueil (la fusée sur son pas de tir) =====
   À charger APRÈS eist_ui.js. Uniquement des déclarations « function ». */
function heroCap(n, T) { return n === T ? "Mission terminée ! Touche une loupe pour revoir son étape." : `<b>${n}/${T}</b> étapes faites. Touche une loupe pour lancer son étape.`; }
function heroSVG(W, F) {
  return heroLoupes(W, F, { rang: W >= 1000, ay: .16, x: W < 1000 ? [.12, .5] : [.07, .5], alt: "Une grande fusée blanche et orange sur son pas de tir, au lever du jour. Une personne en combinaison la montre. Cinq loupes, une par étape.",
    lab: { a1: "Légende", b1: "Usage", d2: "Fonctions", c1: "Atelier", c2: "Dépannage" },
    inn: (q, im, nar) => { const fd = c => `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="${c}"/>`; return {
      a1: fd("#1b5a68") + im("cp", -q * 1.5, -q * 3.2, q * 3),
      b1: fd("#123c55") + im("cp", -q * 2.6, -q * 1.35, q * 5.2),
      d2: fd("#7fb7c4") + `<g transform="translate(${r1(-q * .72)} ${r1(-q * .8)}) scale(${r1(q * .06 * 100) / 100})" fill="#ffac5c" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">${IC.puz}</g>`,
      c1: im("pt", -q * 2.2, -q * 3.1, q * 4.6),
      c2: fd("#8fc3e6") + `<g transform="rotate(38)">${im("fm", -q * .52, -q * .95, q * 1.04)}</g>` }; } });
}
/* le tableau à recopier attend la fin du schéma, comme le corrigé */
function lockMsg() { return "Le bilan à recopier s'affiche quand tu as complété le schéma (partie 2)."; }
