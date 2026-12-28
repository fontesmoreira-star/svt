/* ===== 3e · Une bactérie, puis des milliers : la scène d'accueil (peau blessée ; les bacilles se multiplient à chaque partie terminée) =====
   À charger APRÈS hni_ui.js et t3_ui.js : ces fonctions remplacent celles du même nom. Uniquement des déclarations « function » (voir hni_ui.js).
   Images : he, hm, hp (large, moyenne, haute) ; repères de la plaie dans MPT.hero, MPT.herom, MPT.herop. */
function heroDone() { return Object.fromEntries(GROUPS.map(g => [g.id, gScore(g).done >= gScore(g).n])); }
function heroNb() { return Object.values(heroDone()).filter(Boolean).length; }
function heroSVG(W, F) {
  const nar = W < F * 34, dk = isDark(), n = heroNb(), avant = ($("#hero") || {})._avant, soc = nar ? 84 : 66, txt = ($(".band > .wrap") || {}).offsetHeight || 230, bd = nar ? 36 : 28, H0 = nar ? 540 : clampN(window.innerHeight - txt - 40, 440, Math.min(650, W * .70)), v0 = H0 - soc + 14 - bd, hv = W / v0 > 1.9 ? Math.min(v0, W / 2.45) : v0, H = Math.round(H0 - v0 + hv), Hs = H - soc, tk = clampN(F * .8, 13.5, 20);
  const q = W / hv, key = q > 1.9 ? "hero" : q > 1.12 ? "herom" : "herop", im = { hero: "he", herom: "hm", herop: "hp" }[key], M = MIMG[im], s = Math.max(W / M[0], hv / M[1]), w = M[0] * s, h = M[1] * s, x0 = (W - w) / 2, y0 = bd + (hv - h) * .5, P = MPT[key], pt = k => [x0 + P[k][0] * w, y0 + P[k][1] * h];
  const A = pt("haut"), B = pt("fond"), hw = (pt("bd")[0] - pt("bg")[0]) / 2, NB = [1, 8, 46, 130, 290], bw = hw * .82, bh = bw * MIMG.bd0[1] / MIMG.bd0[0];
  let g = `<rect width="${W}" height="${H}" fill="#0a2f3b"/><image href="${IMU[im]}" x="${r1(x0)}" y="${r1(y0)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none"/>` + (dk ? `<rect width="${W}" height="${r1(hv + bd)}" fill="#04161c" opacity=".28"/>` : "");
  /* bacilles : d'abord au fond de la plaie, puis jusqu'en haut, puis dans les tissus voisins */
  const N = NB[n], N0 = avant === undefined ? N : NB[avant]; let L = "";
  for (let i = 0; i < N; i++) { const a = has2(i, 1, 31), b = has2(i, 2, 31) - .5; let v, l; if (i === 0) { v = .86; l = 0; } else if (i < 8) { v = .55 + .45 * a; l = b * .9; } else if (i < 46) { v = .05 + .95 * a; l = b * 1.5 * (1 - .45 * v); } else { const e = (i - 46) / 244; v = .05 + 1.05 * a; l = b * (1.8 + 3.2 * e) * (1 - .25 * v); }
    const x = lerp(A[0], B[0], v) + l * hw * 1.05, y = lerp(A[1], B[1], v) + (nar ? 2 : 4), r = has2(i, 3, 31) * 180, neuf = i >= N0, k = i === 0 ? 1.15 : .72 + .36 * has2(i, 4, 31);
    L += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(r)}) scale(${k.toFixed(2)})"><use${neuf ? ` class="nettete" style="animation-delay:${((i - N0) / Math.max(1, N - N0) * 1.6).toFixed(2)}s"` : ""} href="#hb${i % 5 === 0 && i ? 9 : 0}"/></g>`; }
  /* chaque image n'est lue qu'une fois : 290 copies d'une même image ralentiraient les tablettes */
  g += `<defs>${[0, 9].map(k => `<image id="hb${k}" href="${IMU["bd" + k]}" x="${r1(-bw / 2)}" y="${r1(-bh / 2)}" width="${r1(bw)}" height="${r1(bh)}"/>`).join("")}</defs>`;
  const cx = (A[0] + B[0]) / 2, cy = lerp(A[1], B[1], .56), rx = hw * (n > 2 ? 2.7 : 1.65), ry = (B[1] - A[1]) * .66, t2 = nar ? 13 : tk * .95, lb = ["1 bactérie", "quelques bactéries", "des dizaines de bactéries", "des centaines de bactéries", "des milliers de bactéries"][n], lw = lb.length * t2 * .55 + 20, lx = clampN(cx - rx - (nar ? -20 : 10) - lw / 2, lw / 2 + 8, W - lw / 2 - 8), ly = Math.min(cy + ry + t2 * .3, Hs - t2 * 2.2);
  g += `<g class="viv" data-fo="plaie" role="button" tabindex="0" aria-label="${esc(`La plaie : ${lb}. ${n < 4 ? "Continuer l'activité." : "Revoir la première partie."}`)}"><ellipse class="hz0" cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="transparent"/>${L}<ellipse class="${n < 4 ? "pouls" : ""}" cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="none" stroke="#fff" stroke-width="${nar ? 2.6 : 3.4}" stroke-dasharray="${nar ? "3 8" : "4 11"}" stroke-linecap="round"/><rect x="${r1(lx - lw / 2)}" y="${r1(ly)}" width="${r1(lw)}" height="${r1(t2 * 1.75)}" rx="5" fill="${INK}" stroke="#fff" stroke-width="2"/>${tX(lx, ly + t2 * 1.24, lb, "middle", t2, { fill: "#fff", w: 700 })}</g>`;
  const bord = []; for (let i = 0; i <= 14; i++) bord.push([W * i / 14, Hs - 2 + wave(3, W * i / 14, W) * .9, 0]);
  g += `<g pointer-events="none"><rect width="${W}" height="${bd}" fill="var(--band)"/>${tX(W - (nar ? 12 : 16), bd - 8, nar ? "Image de synthèse, bacilles grossis" : "Image de synthèse, bacilles beaucoup plus gros qu'en vrai", "end", nar ? 12 : clampN(tk * .82, 13, 16), { fill: "#c9e2e4", w: 500 })}</g><path d="${aPath(bord, false)}V${H + 4}H0Z" fill="${dk ? "#060c09" : "#1d2b25"}"/>`;
  return svgWrap(W, H, "Coupe de la peau blessée par un clou rouillé : les bactéries se multiplient dans la plaie à chaque partie terminée.", g).replace('role="img"', 'role="group"');
}
function mountHero() {
  const b = $(".band"); let h = $("#hero"); if (!h) { h = document.createElement("div"); h.id = "hero"; b.appendChild(h); const c = document.createElement("p"); c.id = "heroc"; c.className = "wrap"; b.appendChild(c); h._live = liveSVG(h, heroSVG);
    const act = e => { if (!(e.target.closest && e.target.closest("[data-fo]"))) return; const D = heroDone(), s = GROUPS.find(x => !D[x.id]) || GROUPS[0]; go(s.id); };
    h.addEventListener("click", act); h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(e); } }); }
  const n = heroNb(), x = xst(), vu = typeof x.hvu === "number" ? Math.min(x.hvu, n) : 0; h._avant = vu; if (x.hvu !== n) { x.hvu = n; save(); } clearTimeout(h._t); h._t = setTimeout(() => { h._avant = undefined; }, 3600);
  h._live.draw(); $("#heroc").innerHTML = "<span>" + nb(n >= 4 ? "<b>4/4</b> parties terminées : la plaie est envahie." : `<b>${n}/4</b> partie${n > 1 ? "s" : ""} terminée${n > 1 ? "s" : ""} : ${n ? "continue, et regarde la plaie" : "touche la plaie pour commencer"}.`) + "</span>"; homePlus();
}
