/* ===== 3e · petites scènes au trait d'encre (240 × 150) : outils communs aux activités du chapitre 3 =====
   À charger après hni_art.js et t3_outils.js, avant xxx_art.js. Chaque page range ses scènes dans SCN ; scene(clé, texte) les affiche. */
Object.assign(IC, {
  microsc: '<path d="M9.500 3.500l3.600-1.300 3.200 8.700-3.600 1.300zM11 14.200l3.400-1.300M15.800 7.600c3 1 4.700 3.500 4.700 6.300 0 3-1.900 5.600-4.700 6.600M4 20.500h16.500M6 16.800h7"/>',
  cah: '<path d="M6 3h13v18H6zM3.500 7H8M3.500 12H8M3.500 17H8M11 8h5M11 12h5"/>',
  ther: '<path d="M10 13.600V5a2.300 2.300 0 0 1 4.600 0v8.600a4.300 4.300 0 1 1-4.600 0zM12.300 9v8"/>',
  cell: '<path d="M12 3.200c5.500 0 9 3.400 9 8.600s-3.800 9-9 9-9-3.600-9-8.800 3.500-8.800 9-8.800z"/><circle cx="13.300" cy="12.800" r="3.200"/>',
  tourn: '<path d="M20 8.500C18 5.500 15 4 12 4 7.500 4 4 7.500 4 12M4 15.500C6 18.500 9 20 12 20c4.500 0 8-3.500 8-8M20.500 3.500v5h-5M3.500 20.500v-5h5"/>'
});
/* visage de face, repère : centre du visage */
function tete0(p, o) {
  const s = p.s; let g = vF("M-34 -8C-40 -44 -18 -58 2 -57C28 -58 42 -38 36 -4L30 6H-30Z", p.ch) + vF("M-31 4C-38 2 -41 10 -36 16C-34 20 -30 20 -28 17Z", s[1]) + vF("M31 4C38 2 41 10 36 16C34 20 30 20 28 17Z", s[1]);
  g += sh3("-30,-14 -20,-33 0,-38 20,-33 30,-14 30,10 21,33 0,43 -21,33 -30,10", s, { lw: 3, sh: 4 }) + vF("M-31 -4C-32 -30 -14 -42 4 -40C22 -40 34 -26 31 -6C24 -14 14 -20 8 -28C-2 -18 -18 -16 -31 -4Z", p.ch);
  return g + (o || "");
}
const PEAU = [["#f0c3a0", "#dfa37c", "#b9744f"], ["#b98058", "#9c6644", "#6f452c"], ["#e2ad83", "#c98c62", "#9a6240"]];
const scBg = (a, b, y) => `<rect width="240" height="150" fill="${a}"/>` + (b ? vF(`M-6 ${y}H246V156H-6Z`, b) : "");
const TUBE = (d, w, c, l) => vL(d, w + 6, INK) + vL(d, w, c) + (l ? `<path d="${d}" fill="none" stroke="${l}" stroke-width="${r1(w * .28)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${r1(-w * .16)} ${r1(-w * .18)})" opacity=".75"/>` : "");
const SCN = {};
const scene = (k, l) => `<svg class="scn" viewBox="0 0 240 150" ${l ? `role="img" aria-label="${esc(l)}"` : 'aria-hidden="true"'} preserveAspectRatio="xMidYMid slice">${SCN[k]()}</svg>`;
