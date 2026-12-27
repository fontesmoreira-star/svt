/* ===== Boîte à dessin commune (moteur lune.js + habillage hni_ui.js / hni.css) =====
   Contour encré, trois tons, hachures ; motifs de couches ; pictogrammes. Reprise de hni_art.js pour les autres pages
   qui utilisent le même habillage (ne pas charger les deux : les noms sont les mêmes). À charger juste après kit.js. */
const RAD0 = Math.PI / 180;
const INK = "#10261c"; let aUid = 0;
const r1 = v => Math.round(v * 10) / 10;
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
/* points « x,y x,y! … » ; « ! » = angle vif */
const PT = s => s.trim().split(/\s+/).map(t => { const c = t.endsWith("!"), q = (c ? t.slice(0, -1) : t).split(","); return [+q[0], +q[1], c]; });
function aPath(P, close) {
  const n = P.length, g = i => close ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; let d = `M${r1(P[0][0])} ${r1(P[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    const c1 = b[2] ? [b[0] + (c[0] - b[0]) / 3, b[1] + (c[1] - b[1]) / 3] : [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2 = c[2] ? [c[0] - (c[0] - b[0]) / 3, c[1] - (c[1] - b[1]) / 3] : [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(c[0])} ${r1(c[1])}`;
  }
  return d + (close ? "Z" : "");
}
const aRnd = s => { let h = s * 9301 + 49297; return () => (h = (h * 9301 + 49297) % 233280) / 233280; };
const mixC = (a, b, q) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - q) + parseInt(b.slice(i, i + 2), 16) * q).toString(16).padStart(2, "0")).join("");
const isDark = () => { const t = document.documentElement.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* moitié droite d'un contour (de haut en bas) → contour complet, symétrique par rapport à x = 0 */
const symP = P => P.concat(P.slice().reverse().filter(p => Math.abs(p[0]) > 0.01).map(p => [-p[0], p[1], p[2]]));
const mapP = (P, f) => P.map(p => { const q = f(p[0], p[1]); return [q[0], q[1], p[2]]; });
const inkL = (d, w, op, c) => `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w || 1.5}" stroke-linecap="round" stroke-linejoin="round" opacity="${op || 1}"/>`;
/* forme encrée à trois tons : t = [clair, moyen, sombre] ; sh = décalage de l'ombre ; inn = dessin intérieur, coupé par le contour */
function forme(P, t, o) {
  o = o || {}; const d = typeof P === "string" ? P : aPath(P, true), id = "f" + (++aUid), sh = o.sh === undefined ? 4 : o.sh, dx = o.dx === undefined ? -1 : o.dx;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="${t[2] || t[1] || t[0]}"/>${t[1] && sh ? `<path d="${d}" fill="${t[1]}" transform="translate(${r1(sh * dx)} ${r1(-sh)})"/><path d="${d}" fill="${t[0]}" transform="translate(${r1(sh * dx * 2.4)} ${r1(-sh * 2.4)})"/>` : `<path d="${d}" fill="${t[0]}"/>`}${o.inn || ""}</g><path d="${d}" fill="none" stroke="${o.ink || INK}" stroke-width="${o.lw || 2}" stroke-linejoin="round"/>`;
}
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, o) => { o = o || {}; return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a || "start"}" style="fill:${o.fill || "var(--ink)"};font-size:${r1(size)}px;font-weight:${o.w || 600}${o.it ? ";font-style:italic" : ""}${o.t ? ";font-family:var(--titres);font-weight:800" : ""}"${o.x || ""}>${esc(txt)}</text>`; };
/* animation courte : cb(0 → 1) ; état final direct si l'appareil demande moins de mouvement */
function tween(ms, el, cb) { if (reduced()) { cb(1); return; } let t0 = 0; const f = ts => { if (!document.body.contains(el)) return; if (!t0) t0 = ts; const p = Math.min(1, (ts - t0) / ms); cb(p); if (p < 1) requestAnimationFrame(f); }; cb(0); requestAnimationFrame(f); }
/* ---------- pictogrammes communs de l'habillage (24 × 24, trait) ; chaque page ajoute les siens avec Object.assign(IC, …) ---------- */
const IC = {
  bil: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
  dep: '<path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z"/>',
  gui: '<path d="M11 3v18M7.5 21h7M11 5h7l2.5 2.5L18 10h-7M11 11.5H5.5L3.5 13.5l2 2H11"/>',
  exi: '<path d="M4 20l1.2-5L16 4.2l3.8 3.8L9 18.8zM13.5 6.7l3.8 3.8"/>',
  tel: '<path d="M12 3v12M6.5 10 12 15.5 17.5 10M4 20.5h16"/>',
  cop: '<path d="M8.5 8.5h11v12h-11zM15.5 8.5v-5h-11v12h4"/>',
  mel: '<path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7"/>',
  voir: '<path d="M2 12c3-5 6.3-7 10-7s7 2 10 7c-3 5-6.3 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3" class="f"/>',
  ok: '<path d="M4.5 12.5 10 18 20 6.5"/>',
  aide: '<path d="M9 17.5h6M10 21h4M12 3a6.5 6.5 0 0 0-3.7 11.8c.5.5.7 1.2.7 2.7h6c0-1.5.2-2.2.7-2.7A6.5 6.5 0 0 0 12 3z"/>',
  fl: '<path d="M9 5l7 7-7 7"/>' };
const ic = (n, c) => `<svg class="ic${c ? " " + c : ""}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
