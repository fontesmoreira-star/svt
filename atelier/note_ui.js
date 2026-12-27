/* ===== Habillage illustré du moteur « activité notée » (note.js) =====
   Même identité que hni_ui.js : police des titres, couche orange, vitrine sombre, traits d'encre, aucun émoji. À charger APRÈS note.js, avec les
   feuilles note.css, hni.css puis note_ui.css ; un xxx_ui.js chargé ensuite peut redéclarer heroSVG et mountHero (accueil illustré).
   Ne pas charger hni_ui.js ni lune.js avec note.js : ils démarrent l'autre moteur.
   Contrat en plus de note.js : PARTS[i].ic (pictogramme), PARTS[i].blocs = [{ docs, w (widget), wt (son titre), todo?: () => { ok, h, msg }, qs }]
   et PARTS[i].qs = toutes les questions de la partie ; NOTE.dur (durée conseillée).
   Règle : des déclarations « function », sauf les deux dernières lignes (le moteur démarre avant la fin du script). */
function noteIc(k) { return ic({ cad: "cad", cao: "cao", proj: "voir" }[k]); }
function layoutClass() { const d = document.documentElement; d.classList.toggle("wide", window.innerWidth / fsPx() >= 46); d.setAttribute("data-view", S.view === "consignes" || !S.view ? "accueil" : S.view); fitObj(); }
/* outil collant en paysage : s'il est plus haut que l'écran, c'est son bas qui reste visible à côté des questions */
function fitObj() { const bar = ($(".tabs") || {}).offsetHeight || 60; $$(".itemroot .obj").forEach(o => { o.style.top = Math.min(bar + 14, window.innerHeight - o.offsetHeight - 14) + "px"; }); }
function ptsL(p) { return `${pts(p)}${NB}point${p >= 2 ? "s" : ""}`; }

/* ---------- onglets ---------- */
function tabs() {
  Object.assign(IC, { cad: '<path d="M6 11h12v9.5H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11M12 14.5v2.5"/>', cao: '<path d="M6 11h12v9.5H6zM8.5 11V7a3.5 3.5 0 0 1 6.6-1.6M12 14.5v2.5"/>' });
  layoutClass();
  $("#tabs").innerHTML = VIEWS.map(v => {
    const P = PARTS.find(x => x.id === v), cur = S.view === v ? 'aria-current="page"' : "";
    if (!P) return `<button class="tab" type="button" data-v="${v}" ${cur}>${ic(v === "copie" ? (S.rendu ? "ok" : "cop") : "dep")}<span class="tl"><span class="tw">${v === "copie" ? "Ma copie" : "Consignes"}</span>${v === "copie" && S.rendu ? '<span class="sr">, rendue</span>' : ""}</span></button>`;
    const st = partOK(P) ? ["ok", "partie validée"] : prevOK(P) ? null : ["cad", "partie verrouillée"];
    return `<button class="tab tg" type="button" data-v="${v}" ${cur}>${ic(st ? st[0] : P.ic || "bil", "nst")}<span class="tl"><span class="tnb">${P.n}<span class="pt">.</span></span> <span class="tw">${P.tab}</span>${st ? `<span class="sr">, ${st[1]}</span>` : ""}</span></button>`;
  }).join("");
  $$("#tabs .tab").forEach(b => b.onclick = () => go(b.dataset.v));
}
function go(v, noScroll) {
  if (!VIEWS.includes(v)) v = "consignes"; if (!S.step || typeof S.step !== "object") S.step = {};
  S.view = v; EDIT = null; save(); tabs();
  if (location.hash !== "#" + v) { try { history.replaceState(null, "", "#" + v); } catch (e) {} }
  const m = $("#main");
  if (v === "consignes") renderConsignes(m); else if (v === "copie") renderCopie(m); else renderPart(m, PARTS.find(P => P.id === v));
  if (!noScroll) window.scrollTo(0, 0);
  const l = $("#tabs"), c = $("#tabs [aria-current]"); if (c) l.scrollLeft = c.offsetLeft - l.offsetLeft - (l.clientWidth - c.offsetWidth) / 2;
}

/* ---------- consignes et barème ---------- */
function partState(P) { return partOK(P) ? `${ic("ok")} validée` : prevOK(P) ? "" : `${ic("cad")} verrouillée`; }
function renderConsignes(m) {
  const nx = PARTS.find(P => !partOK(P)), nv = nx ? nx.id : "copie", fait = PARTS.some(partOK);
  m.innerHTML = `<section class="view home nhome"><div class="ouv"><div class="ouvt"><h2 class="sec-title">${NOTE.title}</h2>${NOTE.mission ? `<p class="chapo">${NOTE.mission}</p>` : ""}
      <div class="box info"><p class="lab">${ic(IC.mes ? "mes" : "bil")} Objectif</p><p>${NOTE.objectif}</p></div>
      <div class="row"><button type="button" class="btn" data-next="${nv}">${S.rendu ? "Voir ma copie" : nx ? `${fait ? "Continuer" : "Commencer"} : partie ${nx.n}` : "Rendre ma copie"} ${ic("fl")}</button></div></div>
    <div class="regl"><h2 class="h2b">Règles de l'activité notée</h2><ul class="ul">
      <li>${nb("Les parties se font <b>dans l'ordre</b>. Chaque partie se valide <b>une seule fois</b> : relis-toi avant de valider.")}</li>
      <li>${nb("Une partie validée se ferme : ses documents et tes réponses ne s'affichent plus.")}</li>
      <li>${nb("<b>Aucune correction et aucune note ne s'affichent</b>, même après la remise de ta copie : ton professeur te communiquera ta note.")}</li>
      <li>${nb("Rédige des phrases complètes, avec le vocabulaire du cours.")}</li>${(NOTE.regles || []).map(r => `<li>${nb(r)}</li>`).join("")}
      <li>${nb("À la fin, rends ta copie dans l'onglet « Ma copie », puis transmets-la comme ton professeur te l'a demandé.")}</li></ul></div></div>
    <div class="pts"><h2 class="h2b">${nb(`Barème : ${pts(TOTALG)} points${NOTE.dur ? `, ${NOTE.dur}` : ""}`)}</h2><ol class="chaps">${PARTS.map(P => `<li><button type="button" data-next="${P.id}"><span class="cnum">${P.n}</span><span class="cx"><span class="t">${P.title}</span><span class="m">${nb(`${P.qs.length} questions${P.qs.some(q => q.t === "txt") ? ", dont une réponse rédigée" : ""}`)}</span></span><span class="cs"><span class="cst">${partState(P)}</span><span class="cpt">${ptsL(P.max)}</span></span>${ic("fl")}</button></li>`).join("")}</ol>
      ${MAN ? `<div class="sec"><h3>${MAN.lab} : ${ptsL(MAN.p)}, en classe</h3>${MAN.html}</div>` : ""}
      <p class="cap">${nb("Les points sont indiqués sous chaque question. Les réponses rédigées sont notées sur les éléments attendus, puis relues par le professeur.")}</p></div></section>`;
  wireNext(m); if (typeof mountHero === "function") mountHero();
}

/* ---------- une partie : documents et outil d'un côté, questions de l'autre (paysage) ; l'un sous l'autre (portrait) ---------- */
function docHTML(d) { const t = String(d.title).split(" · "); return `<figure class="doc"><figcaption class="dh">${t.length > 1 ? `<span class="dn">${t[0]}</span> <span>${t.slice(1).join(" · ")}</span>` : `<span>${t[0]}</span>`}${d.sim ? `<span class="sim">⚠ ${d.sim}</span>` : ""}</figcaption><div class="db">${d.html || ""}${d.own ? d.own() : ""}${d.w ? `<div data-wid="${d.w}"></div>` : ""}${d.cap ? `<p class="cap">${d.cap}</p>` : ""}</div></figure>`; }
function mountWidgets(root) { $$("[data-wid],[data-w]", root).forEach(el => { const k = el.dataset.wid || el.dataset.w; if (el.dataset.mounted || !WID[k]) return; el.dataset.mounted = "1"; WID[k](el); }); }
function qBox(q) { return `<div class="part q t-${q.t}" id="q-${q.id}"><p class="pl" id="L-${q.id}"><span class="muted">${q.num}.</span> ${q.lab} <span class="ctag">${ptsL(q.p)}${q.t === "txt" ? ", réponse rédigée" : ""}</span></p>${q.help ? `<p class="cap">${q.help}</p>` : ""}${q.doc ? docHTML(q.doc) : ""}${q.fig ? `<div class="figbox" data-qfig></div>` : ""}<div class="qb"></div></div>`; }
function blocHTML(b, i) {
  const D = b.docs && b.docs.length;
  return `<article class="itemroot ${b.w ? "duo" : D ? "duod" : "seul"}">${D ? `<div class="c1">${b.docs.map(docHTML).join("")}</div>` : ""}${b.w ? `<figure class="obj" aria-label="${esc(b.wt || "Manipulation")}"><div data-wid="${b.w}"></div></figure>` : ""}<div class="c2">${b.todo ? `<p class="task" data-todo="${i}"></p>` : ""}<div class="parts">${b.qs.map(qBox).join("")}</div></div></article>`;
}
/* une manipulation a changé (appelé par les widgets) : le compteur de la partie se met à jour */
function refreshTasks() { if (EDIT) EDIT(); }
function renderPart(m, P) {
  const nextV = P.n < PARTS.length ? PARTS[P.n].id : "copie", open = prevOK(P) && !partOK(P), B = P.blocs || [{ docs: P.docs, qs: P.qs }]; EDIT = null;
  let h = `<section class="view npart"><div class="pth"><div class="ptt"><span class="cnum" aria-hidden="true">${P.n}</span><div><h2 class="sec-title"><span class="sr">Partie ${P.n} : </span>${P.title}</h2>${P.intro && open ? `<p class="lead">${P.intro}</p>` : ""}</div></div><p class="ptn"><b>${pts(P.max)}</b> point${P.max >= 2 ? "s" : ""}</p></div>`;
  if (!prevOK(P)) h += `<div class="itemroot"><p class="locked">${ic("cad")} ${nb(`Valide d'abord la partie ${P.n - 1} : cette partie se débloque ensuite.`)}</p><div class="row"><button type="button" class="btn" data-next="${(PARTS.find(x => !partOK(x)) || P).id}">${nb(`Aller à la partie ${(PARTS.find(x => !partOK(x)) || P).n}`)} ${ic("fl")}</button></div></div>`;
  else if (partOK(P)) h += `<div class="itemroot"><div class="fb neutral"><p class="h">${ic("ok")} ${nb(`Partie ${P.n} validée à ${hm(S.val[P.id])}.`)}</p><p>${nb("Tes réponses sont enregistrées dans ta copie : tu ne peux plus les modifier. La correction ne s'affiche pas.")}</p></div><div class="row"><button type="button" class="btn" data-next="${nextV}">${nextV === "copie" ? "Ma copie" : nb(`Partie ${P.n + 1} : ${PARTS[P.n].title}`)} ${ic("fl")}</button></div></div>`;
  else h += B.map(blocHTML).join("") + `<div class="valid"><div><p class="vt" id="vcnt"></p><p class="cap">${nb(`Relis tes réponses avant de valider : la partie ${P.n} se ferme ensuite.`)}</p></div><button type="button" class="btn" id="valBtn">Valider la partie ${P.n}</button><div id="vmsg" aria-live="polite"></div></div>`;
  m.innerHTML = h + "</section>";
  wireNext(m); if (!open) return;
  mountWidgets(m);
  P.qs.forEach(q => { if (q.fig) FIGS[q.id] = liveSVG($(`#q-${q.id} [data-qfig]`, m), (W, F) => q.fig(W, F, S.ans[q.id])); paintQ(q); });
  fitObj(); if (window.ResizeObserver) $$(".itemroot .obj", m).forEach(o => new ResizeObserver(() => fitObj()).observe(o));
  const vb = $("#valBtn", m), msg = $("#vmsg", m), cnt = $("#vcnt", m), T0 = () => B.map(b => b.todo ? b.todo() : null), done = q => QT[q.t].filled(q, S.ans[q.id]); let armed = null;
  const disarm = () => { if (armed) clearTimeout(armed); armed = null; vb.textContent = `Valider la partie ${P.n}`; vb.classList.remove("warn"); };
  const count = () => { const n = P.qs.filter(done).length; cnt.innerHTML = nb(`<b>${n}/${P.qs.length}</b> question${n > 1 ? "s" : ""} remplie${n > 1 ? "s" : ""}`); T0().forEach((t, i) => { const e = $(`[data-todo="${i}"]`, m); if (e && t) { e.innerHTML = t.h; e.classList.toggle("fait", t.ok); } }); };
  EDIT = () => { if (armed || msg.innerHTML) { disarm(); msg.innerHTML = ""; } count(); };
  const vers = e => { if (e && e.scrollIntoView) e.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" }); };
  vb.onclick = () => {
    const miss = P.qs.filter(q => !done(q)), T = T0(), ti = T.findIndex(t => t && !t.ok);
    if (ti >= 0 || miss.length) {
      disarm(); const tx = miss.filter(q => q.t === "txt");
      msg.innerHTML = `<div class="fb neutral">${ti >= 0 ? `<p class="h">${nb(T[ti].msg)}</p>` : ""}${miss.length ? `<p class="${ti >= 0 ? "" : "h"}">${nb(`Il manque ${miss.length > 1 ? "les réponses aux questions" : "la réponse à la question"} ${miss.map(q => q.num).join(", ")}.`)}</p>` : ""}${tx.length ? `<p>${nb(`Réponse rédigée : au moins ${tx[0].min || MINTXT} caractères.`)}</p>` : ""}</div>`;
      vers(ti >= 0 ? $(`[data-todo="${ti}"]`, m) : $("#q-" + miss[0].id)); return;
    }
    if (!armed) { vb.textContent = "Confirmer : je ne pourrai plus modifier"; vb.classList.add("warn"); msg.innerHTML = `<div class="fb neutral"><p class="h">${nb("Toutes les questions sont remplies.")}</p><p>${nb("Touche de nouveau le bouton pour valider définitivement cette partie.")}</p></div>`; armed = setTimeout(() => { disarm(); msg.innerHTML = ""; }, 6000); return; }
    disarm(); S.val[P.id] = Date.now(); save(); go(P.id);
  };
  count();
}

/* ---------- la copie ---------- */
function renderCopie(m) {
  const R = S.rendu, M = meta(), all = allVal();
  m.innerHTML = `<section class="view bil ncop"><div class="bhd"><div><h2 class="sec-title">${R ? "Copie rendue" : "Rendre ma copie"}</h2><p class="lead">${nb(R ? `Rendue le ${dmy(R.t)} à ${hm(R.t)}. Elle ne peut plus être modifiée : ton professeur te communiquera ta note et la correction.` : all ? "Tout est validé. Une fois rendue, ta copie ne peut plus être modifiée. Ni la note ni la correction ne s'affichent." : `Valide les ${PARTS.length} parties pour pouvoir rendre ta copie.`)}</p></div></div>
    ${R ? `<div class="sec"><h3>Transmettre ma copie</h3><p class="lead">${nb("Écris ton prénom ou ton numéro, puis transmets ta copie comme ton professeur te l'a demandé.")}</p><div id="bt"></div></div>
      <details class="sec recap"><summary>Relire mes réponses</summary>${answersHTML()}</details>`
    : `<div class="sec"><h3>Où en es-tu${NN}?</h3><ul class="etat">${PARTS.map(P => `<li class="${partOK(P) ? "done" : ""}"><span class="cnum" aria-hidden="true">${P.n}</span><span>${P.title}</span><span class="cst">${partOK(P) ? `${ic("ok")} ${nb(`validée à ${hm(S.val[P.id])}`)}` : partState(P) || "à faire"}</span></li>`).join("")}</ul>${all ? `<div class="row"><button type="button" class="btn" id="rendre">Rendre ma copie</button></div>` : ""}</div>
      <div class="sec"><h3>Recommencer</h3><p class="lead">${nb("Efface toutes tes réponses sur cet appareil. Ton professeur voit combien de fois la copie a été recommencée.")}</p><div class="row"><button class="btn ghost" type="button" id="reset">Tout effacer</button></div></div>`}
    <div class="sec prof" id="prof"></div></section>`;
  const r = $("#rendre", m); if (r) armButton(r, "Rendre ma copie", "Confirmer la remise de ma copie", () => { const M2 = meta(); M2.n = (M2.n || 0) + 1; setMeta(M2); S.rendu = { t: Date.now(), n: M2.n, code: codeNow() }; save(); tabs(); renderCopie(m); window.scrollTo(0, 0); });
  if (R) { renderBilanTools($("#bt", m), copyText, name => `<p class="kicker">${NOTE.kicker}, copie à montrer au professeur</p><h2>${esc(name || "Élève")}</h2><p>${nb(`Copie rendue le ${dmy(R.t)} à ${hm(R.t)}`)}</p>
    <div class="line"><span>Parties validées</span><b class="num">${PARTS.filter(partOK).length} / ${PARTS.length}</b></div><div class="line"><span>Copies rendues sur cet appareil</span><b class="num">${M.n || R.n}</b></div>${M.eff ? `<div class="line"><span>Copie recommencée</span><b class="num">${M.eff} fois</b></div>` : ""}
    <div class="line"><span>Code de correction</span><b class="code">${R.code}</b></div><p class="cap">${nb("Professeur : la note s'affiche dans l'espace professeur (onglet « Ma copie »).")}</p>`, NOTE.slug);
    [["#bDl", "tel"], ["#bCp", "cop"], ["#bMail", "mel"], ["#bShow", "voir"]].forEach(([s, n]) => { const b = $(s, m); if (b) b.innerHTML = ic(n) + `<span>${b.textContent.replace(/^[^A-Za-zÀ-ÿ]+/, "")}</span>`; }); }
  const rs = $("#reset", m); if (rs) armButton(rs, "Tout effacer", "Confirmer l'effacement ?", () => { const M2 = meta(); M2.eff = (M2.eff || 0) + 1; setMeta(M2); wipe(); go("consignes"); });
  renderProf($("#prof", m));
}
/* les manipulations (S.x) et l'accueil (S.step) repartent aussi de zéro */
function wipe() { S.prof = null; S.ans = {}; S.val = {}; S.w = {}; S.x = {}; S.step = {}; S.rendu = null; save(); }

/* ---------- après le démarrage : suivre la largeur et la taille du texte ---------- */
window.addEventListener("resize", layoutClass);
Display.onChange = layoutClass;
