/* ===== 3e · petites fonctions communes aux manipulations des pages illustrées =====
   À charger après kit.js et hni_art.js, avant xxx_widgets.js : état de la page (xst, keep), textes SVG (tX), animation courte (tween),
   glisser au doigt sur une poignée .gr (dragOn), couleurs des dessins sur fond nuit (NU, NM, OR). */
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, o) => { o = o || {}; return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a || "start"}" style="fill:${o.fill || "var(--ink)"};font-size:${r1(size)}px;font-weight:${o.w || 600}${o.it ? ";font-style:italic" : ""}${o.t ? ";font-family:var(--titres);font-weight:800" : ""}${o.h ? `;paint-order:stroke;stroke:${o.h};stroke-width:4px;stroke-linejoin:round` : ""}"${o.x || ""}>${esc(txt)}</text>`; };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function tween(ms, el, cb) { if (reduced()) { cb(1); return; } let t0 = 0; const f = ts => { if (!document.body.contains(el)) return; if (!t0) t0 = ts; const p = Math.min(1, (ts - t0) / ms); cb(p); if (p < 1) requestAnimationFrame(f); }; cb(0); requestAnimationFrame(f); }
/* glisser au doigt : ne démarre que sur une poignée (.gr) ; partout ailleurs, la page défile normalement */
function dragOn(host, onMove) { let on = null;
  host.addEventListener("touchstart", e => { if (e.target.closest(".gr") && e.cancelable) e.preventDefault(); }, { passive: false });
  host.addEventListener("pointerdown", e => { const g = e.target.closest(".gr"); if (!g) return; on = 1; try { host.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
  host.addEventListener("pointermove", e => { if (!on) return; const s = host.querySelector("svg"), r = s.getBoundingClientRect(), k = s.viewBox.baseVal.width / r.width; onMove((e.clientX - r.left) * k); });
  ["pointerup", "pointercancel"].forEach(n => host.addEventListener(n, () => { on = null; })); }
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
const NU = "var(--nuit-ink)", NM = "var(--nuit-muted)", OR = "#ffac5c";
/* dessin au trait d'encre : ligne (vL), aplat cerné (vF), forme à trois tons (sh3), groupe placé (gT), ruban effilé */
const vL = (d, w, c, o) => `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ""}/>`;
const vF = (d, f, w) => `<path d="${d}" fill="${f}"${w === 0 ? "" : ` stroke="${INK}" stroke-width="${w || 3}" stroke-linejoin="round" stroke-linecap="round"`}/>`;
const sh3 = (P, t, o) => shape(typeof P === "string" ? PT(P) : P, Object.assign({ t, lw: 3.4, sh: 5 }, o || {}));
const gT = (x, y, s, r, g) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${typeof s === "number" ? s.toFixed(3) : s.map(v => v.toFixed(3)).join(" ")})${r ? ` rotate(${r})` : ""}">${g}</g>`;
/* ruban effilé le long d'une courbe de points [x, y, demi-largeur] */
function ruban(Q) { const n = Q.length, G = [], D = []; Q.forEach((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m; G.push([p[0] + nx * p[2], p[1] + ny * p[2], 0]); D.push([p[0] - nx * p[2], p[1] - ny * p[2], 0]); }); return aPath(G.concat(D.reverse()), true); }
