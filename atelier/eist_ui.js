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
/* scène d'accueil en image 3D (MIMG.he en paysage, MIMG.hp en portrait) avec une loupe par étape, reliées par un fil
   o : rang (une seule rangée en paysage), alt, lab { étape : nom court }, inn(q, im, nar) → { étape : dessin centré sur 0, demi-côté q }, x [début, fin] en paysage, ay (cadrage), plus(nar, B, at) dessin ajouté (at : repère 0-1 de l'image → scène) */
function heroLoupes(W, F, o) {
  const nar = W < F * 34, txt = ($(".band > .wrap") || {}).offsetHeight || 240, H = clampN(window.innerHeight - txt - (nar ? 66 : 74), nar ? 520 : 450, nar ? 590 : 640), sk = nar ? 74 : 60, B = H - sk, k = nar ? "hp" : "he", m = MIMG[k], tk = TK(F) * (nar ? .92 : .98), s = Math.max(W / m[0], B / m[1]), w = m[0] * s, h = m[1] * s;
  const y0 = nar ? 0 : Math.min(0, (B - h) * (o.ay === undefined ? .30 : o.ay)), IDS = Object.keys(o.lab), n = IDS.length, L = n <= 3 || (!nar && (n === 4 || o.rang)) ? 1 : 2, C = nar && n === 4 ? 2 : Math.ceil(n / L), x = nar ? (C > 3 ? [.135, .865] : C === 2 ? [.27, .73] : [.18, .82]) : (o.x || [.575, .912]);
  let g = `<image href="${IMU[k]}" x="${r1((W - w) / 2)}" y="${r1(y0)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none"/><linearGradient id="hv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${isDark() ? "#06262e" : "#0a3a45"}"/><stop offset="${nar ? .1 : .16}" stop-color="#0a3a45" stop-opacity="0"/><stop offset=".45" stop-color="#06262e" stop-opacity="0"/><stop offset="1" stop-color="#06262e" stop-opacity="${nar ? .72 : .45}"/></linearGradient><rect width="${W}" height="${B}" fill="url(#hv)"/>`;
  const r = nar ? Math.min(46, W * (C > 3 ? .104 : .118)) : clampN(Math.min(W * (C > 3 ? .052 : .062), B * .145), 46, 82), LG = r * 2 + tk * 1.9, yb = nar ? B - LG - 4 + r - tk * .2 : B - LG + r - tk * .5;
  const P = IDS.map((id, i) => { const l = i < C ? 0 : 1, c = l ? i - C : i, nb_ = l ? n - C : C, dec = (C - nb_) / 2, X = C > 1 ? x[0] + (x[1] - x[0]) * (c + dec) / (C - 1) : (x[0] + x[1]) / 2, bas = L - 1 - l; return [W * X + (nar || L < 2 ? 0 : (l ? W * .012 : -W * .012)), yb - bas * (LG + (nar ? 4 : B * .035)) + (nar ? 0 : c % 2 ? -(o.rang ? tk * 2 : B * .03) : 0)]; });
  const im = (key, a, b, ww) => `<image href="${IMU[key]}" x="${r1(a)}" y="${r1(b)}" width="${r1(ww)}" height="${r1(ww * MIMG[key][1] / MIMG[key][0])}"/>`, pl = Q => Q.map(p => `${r1(p[0])} ${r1(p[1])}`).join("L"), a = P[C - 1], b = P[C];
  g += `<path d="M${pl(P.slice(0, C))}${b ? `C${r1(a[0] + r * 1.1)} ${r1(a[1] + LG * .5)} ${r1(b[0] - r * 1.1)} ${r1(b[1] - LG * .5)} ${pl(P.slice(C))}` : ""}" fill="none" stroke="#fff" stroke-width="${nar ? 2.6 : 3.4}" stroke-dasharray="1 ${nar ? 8 : 11}" stroke-linecap="round" opacity=".9"/>`;
  const IN = o.inn(r * .8, im, nar);
  IDS.forEach((id, i) => { const p = P[i], f = heroOK(id), t = o.lab[id], lw = t.length * tk * .56 + tk * 1.1, vide = tX(0, r * .34, "?", "middle", r * 1.02, { t: 1, fill: "#4d6f69" });
    g += indice(id, [p[0] - r, p[1] - r, r * 2, r * 2 + tk * 1.6], loupe(p[0], p[1], r, f ? IN[id] : vide) + `<rect x="${r1(p[0] - lw / 2)}" y="${r1(p[1] + r - tk * .15)}" width="${r1(lw)}" height="${r1(tk * 1.65)}" rx="6" fill="${INK}" stroke="${f ? "#ffd666" : "#fffaf0"}" stroke-width="2"/>` + tX(p[0], p[1] + r + tk * .98, t, "middle", tk, { fill: "#fff", w: 700 })); });
  if (o.plus) g += o.plus(nar, B, p => [(W - w) / 2 + p[0] * w, y0 + p[1] * h]);
  return svgWrap(W, H, o.alt, `<rect width="${W}" height="${H}" fill="#06262e"/>` + g + `<rect y="${B}" width="${W}" height="${sk + 2}" fill="#10261c"/>`).replace('role="img"', 'role="group"');
}
/* dessin « fiche mémo » pour la loupe du bilan */
function loupeFiche(q, nar, fond) { return `<rect x="${-q}" y="${-q}" width="${q * 2}" height="${q * 2}" fill="${fond || "#c98a55"}"/><rect x="${r1(-q * .5)}" y="${r1(-q * .66)}" width="${r1(q)}" height="${r1(q * 1.32)}" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>` + inkL([-.36, -.1, .16, .42].map((y, i) => `M${r1(-q * .32)} ${r1(q * y)}h${r1(q * [.62, .5, .64, .4][i])}`).join(""), nar ? 3 : 4, 1, "#1f6fb2"); }
/* loupe sans manche, bord laiton */
function loupe(x, y, r, inn) { const id = "l" + (++aUid); return `<circle cx="${r1(x)}" cy="${r1(y + 3)}" r="${r1(r + 2)}" fill="#06262e" opacity=".45"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${INK}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .95)}" fill="#e2b45c"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .85)}" fill="${INK}"/><clipPath id="${id}"><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .81)}"/></clipPath><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .81)}" fill="#dfeae4"/><g clip-path="url(#${id})"><g transform="translate(${r1(x)} ${r1(y)})">${inn}</g><path d="M${r1(x - r * .62)} ${r1(y - r * .2)}A${r1(r * .66)} ${r1(r * .66)} 0 0 1 ${r1(x - r * .1)} ${r1(y - r * .64)}" fill="none" stroke="#fff" stroke-width="${r1(r * .09)}" stroke-linecap="round" opacity=".6"/></g>`; }
