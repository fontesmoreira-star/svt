/* ===== 3e SVT · Chapitre 3 · Activité 2 « Les remparts de notre corps » : icônes =====
   Images 3D : bar_img.js (gen3d/remparts.py), affichées par eist_toile.js. */
Object.assign(IC, {
  bouc: '<path d="M12 3l7.500 2.600v5.600c0 4.700-3 8.200-7.500 9.800-4.500-1.600-7.500-5.100-7.500-9.800V5.600zM8.500 12l2.500 2.500 4.500-5"/>',
  amis: '<path d="M4.200 9.800 9.800 4.200a3 3 0 0 1 4.200 4.200L8.400 14a3 3 0 0 1-4.200-4.200zM10 15.600l5.600-5.600a3 3 0 0 1 4.200 4.200l-5.600 5.600a3 3 0 0 1-4.200-4.200z"/>',
  fle: '<path d="M3.500 12h15M13 5.500l6.500 6.500-6.500 6.500"/>',
  gom: '<path d="M8.500 19.500 3.800 14.800a1.500 1.500 0 0 1 0-2.200l8.300-8.300a1.500 1.500 0 0 1 2.200 0l5.400 5.400a1.500 1.500 0 0 1 0 2.200l-7.600 7.600zM8 8.500l7.500 7.500M8.500 19.500H20.500"/>',
  cilv: '<path d="M3 20h18M5.500 20c0-6 1-9 4-12M10.500 20c0-6 1-9 4-12M15.500 20c0-6 1-9 4-12"/>',
  cila: '<path d="M3 20h18M5.500 20c0-4 2-5.500 5-5.500M10.500 20c0-4 2-5.500 5-5.500M15.500 20c0-4 2-5.500 5-5.500M5 5l4 4M9 5 5 9"/>'
});
/* pastille de couleur d'un outil ou d'une zone */
const past = c => `<span class="past" style="${c ? `background:${c}` : ""}" aria-hidden="true"></span>`;
