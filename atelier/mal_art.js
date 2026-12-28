/* ===== 5e EIST · Mission 10 · Activité 1 · La cause du malaise : pictogrammes et tracés du moniteur =====
   À charger après trait.js, mal_img.js et eist_toile.js. */
Object.assign(IC, {
  arr: '<path d="M8 5v14M16 5v14"/>',
  mes: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>',
  the: '<path d="M9.500 14.200V5a2.500 2.500 0 0 1 5 0v9.200a4.500 4.500 0 1 1-5 0z"/><path d="M12 9v8.500"/><circle cx="12" cy="17.800" r="1.600"/>',
  o2: '<path d="M12 3v7.500M12 10.500c-1.500 1.200-2 2.500-2 4.500v3.500c0 1.500-1 2.500-2.500 2.500S4 19.800 4 18v-4.500C4 9.500 6 6 8 6s2 1.500 2 3M12 10.500c1.500 1.200 2 2.500 2 4.500v3.500c0 1.500 1 2.500 2.500 2.500S20 19.800 20 18v-4.500C20 9.500 18 6 16 6s-2 1.500-2 3"/>',
  coe: '<path d="M12 20.500C5 15.500 3 12 3 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.300c0 3.200-2 6.700-9 11.700z"/><path d="M5.500 12.500H9l1.500-3 2.500 5.500 1.500-2.500h4"/>',
  res: '<path d="M3 8.500h10.500a2.700 2.700 0 1 0-2.600-3.400M3 12.500h15a2.700 2.700 0 1 1-2.600 3.400M3 16.500h7.500a2.200 2.200 0 1 1-2.100 2.800"/>',
  san: '<path d="M12 3c3.500 4.500 6 7.800 6 11.300a6 6 0 0 1-12 0C6 10.800 8.500 7.500 12 3z"/><path d="M9 14.500a3 3 0 0 0 2.500 3"/>',
  cou: '<path d="M3 4v16h18"/><path d="M6 8c3 .500 4 6 7 6.500 2.500.400 4-1.500 7-1"/>',
  mus: '<path d="M4 20c-1.500-5 0-10 3-14l3.500 1.500L9 11c2-1.500 5-2 7.500-.500C20 12.500 21 16 20 20z"/><path d="M9 11c0 2 1 3.500 3 4"/>',
  dia: '<path d="M6 3.500v5a4 4 0 0 0 8 0v-5M4.500 3.500h3M12.500 3.500h3M10 12.500V16a4.500 4.500 0 0 0 9 0v-2"/><circle cx="19" cy="12" r="2"/>',
  lit: '<path d="M3 5v14M3 15.500h18V19M21 15.500V12a3 3 0 0 0-3-3H9v6.500"/><circle cx="6" cy="11.500" r="1.800"/>',
  pas: '<circle cx="13" cy="4.200" r="2"/><path d="M12.500 8 10 13.500l3.500 2.500L15 21M10 13.500 7 20.500M12.500 8l3.500 3 3 .500M12.500 8 8.500 9.500 7.500 13"/>',
  cas: '<circle cx="12" cy="9.500" r="7"/><path d="M7.500 7.500h9v3a4.500 3.500 0 0 1-9 0zM5 16.500 3.500 21h17L19 16.500M8.500 21v-2.500M15.500 21v-2.500"/>',
  col: '<path d="M12 7.500c-2.500-2-7.500-1-7.500 5 0 4.500 3 8.500 5.500 8.500 1 0 1.200-.500 2-.500s1 .500 2 .500c2.500 0 5.500-4 5.500-8.500 0-6-5-7-7.500-5zM12 7.500C12 5 13 3 15.500 2.500"/>',
  ant: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', sui: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>',
  pai: '<path d="M4 11c-1.500-1-1.500-5 2-5h12c3.500 0 3.500 4 2 5v8H4zM8 10v4M12 10v4M16 10v4"/>' });
/* tracés du moniteur : valeur -1…1 au temps t (s) */
const ECGf = (t, f) => { const u = ((t * f / 60) % 1 + 1) % 1, b = (c, w, h) => h * Math.exp(-(((u - c) / w) ** 2)); return b(.18, .035, .16) + b(.285, .012, -.18) + b(.315, .013, 1) + b(.345, .013, -.32) + b(.55, .055, .28); };
const PLEf = (t, f) => { const u = ((t * f / 60) % 1 + 1) % 1; return -.55 + 1.35 * Math.exp(-(((u - .22) / .12) ** 2)) + .55 * Math.exp(-(((u - .48) / .14) ** 2)); };
const RESf = (t, f) => Math.sin(t * f / 60 * 6.283) * .72;
const TRC = { puls: [t => ECGf(t, 112), "#7dffa0"], spo2: [t => PLEf(t, 112), "#7fdcff"], resp: [t => RESf(t, 17), "#ffd666"] };
/* bande de tracé qui défile, dans le rectangle x y w h ; on = mesuré ; sec = durée affichée */
function trace(g, k, x, y, w, h, t, on, sec, lw) {
  const [f, c] = TRC[k]; g.save(); g.lineJoin = g.lineCap = "round"; g.lineWidth = lw; g.strokeStyle = on ? c : "rgba(160,190,190,.45)";
  if (!on) { g.setLineDash([lw * 1.5, lw * 3]); g.beginPath(); g.moveTo(x, y + h * .5); g.lineTo(x + w, y + h * .5); g.stroke(); g.restore(); return; }
  const n = Math.max(40, Math.round(w / 1.6)), tete = (t / sec) % 1; g.beginPath(); let up = 0;
  for (let i = 0; i <= n; i++) { const u = i / n, d = tete - u, tt = t - (d >= 0 ? d : d + 1) * sec; if (d < 0 && d > -.05) { up = 0; continue; } const X = x + u * w, Y = y + h * (.5 - .44 * f(tt)); g[up ? "lineTo" : "moveTo"](X, Y); up = 1; }
  g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + tete * w, y + h * (.5 - .44 * f(t)), lw * 1.5, 0, 7); g.fill(); g.restore();
}
