/* ===== 5e EIST · couche commune des pages illustrées de la Mission Mars =====
   À charger APRÈS lune.js et hni_ui.js, AVANT le xxx_ui.js de la page (qui fournit heroSVG et heroCap).
   Règle : uniquement des déclarations « function » ici (le moteur démarre avant la fin du script).
   Scène d'accueil : une étape de l'activité = un indice à toucher, <g data-vi="id de l'étape">, révélé dès que l'étape est vérifiée. */
function heroOK(id) { return [S.it, S.itL].some(o => o[id] && o[id].first); }
function heroIds() { return GROUPS.flatMap(g => g.items.map(it => it.id)); }
/* zone à toucher (48 px au moins) autour d'un indice de la scène ; b = [x, y, largeur, hauteur] */
function indice(id, b, d) {
  const ok = heroOK(id), nv = (($("#hero") || {})._neuf || []).includes(id), w = Math.max(50, b[2]), h = Math.max(50, b[3]), t = esc(String(ITEMS[id].it.title).replace(/[\u00a0\u202f]/g, " "));
  return `<g class="viv${ok ? " ok" : ""}${nv ? " nv" : ""}" data-vi="${id}" role="button" tabindex="0" aria-label="${ok ? `Étape faite : ${t}. La revoir.` : `Étape à faire : ${t}. Y aller.`}"><rect class="hz0" x="${r1(b[0] + (b[2] - w) / 2)}" y="${r1(b[1] + (b[3] - h) / 2)}" width="${r1(w)}" height="${r1(h)}" rx="10"/><g>${d}</g></g>`;
}
function mountHero() {
  const b = $(".band"), ids = heroIds(); let h = $("#hero");
  if (!h) { h = document.createElement("div"); h.id = "hero"; b.appendChild(h); const c = document.createElement("p"); c.id = "heroc"; c.className = "wrap"; b.appendChild(c); h._live = liveSVG(h, heroSVG);
    const act = e => { const n = e.target.closest && e.target.closest("[data-vi]"); if (!n) return; const q = ITEMS[n.dataset.vi]; S.step[q.g.id] = q.i; save(); go(q.g.id); };
    h.addEventListener("click", act); h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(e); } }); }
  if (!S.x.vu) S.x.vu = {}; const vu = S.x.vu, neuf = ids.filter(k => heroOK(k) && !vu[k]); h._neuf = neuf;
  if (neuf.length) { neuf.forEach(k => { vu[k] = 1; }); save(); clearTimeout(h._t); h._t = setTimeout(() => { h._neuf = []; }, 1600); }
  h._live.draw(); $("#heroc").innerHTML = `<span>${nb(heroCap(ids.filter(heroOK).length, ids.length))}</span>`;
  const o = $(".home .ouvt"); if (o && HOME.fact && !$(".fact", o)) o.insertAdjacentHTML("beforeend", `<div class="box fact"><p class="lab">Le savais-tu${NN}?</p><p>${nb(HOME.fact)}</p></div>`);
}
/* fond commun : ciel et relief de Mars, vus au-dessus de la scène ; ys = ligne d'horizon */
function marsCiel(W, ys, nar, dk) {
  const mont = (h, a, b, c) => { const P = []; for (let k = 0; k <= 14; k++) P.push([W * k / 14, ys - h * (.45 + .33 * Math.sin(k * a + b) + .22 * Math.sin(k * a * 2.2 + b * 2)), 0]); return `<path d="${aPath(P, false)}L${W} ${r1(ys + 40)}L0 ${r1(ys + 40)}Z" fill="${c}"/>`; };
  return `<circle cx="${r1(W * (nar ? .76 : .8))}" cy="${r1(ys - (nar ? 34 : 52))}" r="${nar ? 20 : 34}" fill="${dk ? "#d07c3a" : "#fbc58a"}"/>` + mont(nar ? 40 : 66, .55, .7, dk ? "#4a1d12" : "#8f3f22") + mont(nar ? 22 : 34, .85, 2.1, dk ? "#6b2418" : "#b9552f");
}
function mountRecap() {}
function lockedStage() { return `<div class="stage lockd"><p class="locked">${ic("aide")} ${nb("Donne d'abord ton hypothèse : la manipulation se débloque ensuite.")}</p></div>`; }
