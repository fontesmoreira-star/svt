/* ===== 3e · couche commune des pages illustrées =====
   À charger APRÈS lune.js et hni_ui.js, AVANT le xxx_ui.js de la page (qui fournit heroSVG et mountHero).
   Règle : uniquement des déclarations « function » ici (le moteur démarre avant la fin du script). */
function mountRecap() {}
function lockedStage() { return `<div class="stage lockd"><p class="locked">${ic("aide")} ${nb("Donne d'abord ton hypothèse : la manipulation se débloque ensuite.")}</p></div>`; }
/* compléments de l'accueil, à appeler à la fin de mountHero : le problème, « Le savais-tu ? » et l'accord de « étape » */
function homePlus() {
  const o = $(".home .ouvt"); if (!o || $(".fact", o)) return;
  const b = $(".box.info", o); if (b) { const i = $(".ic", b); if (i) i.outerHTML = ic("aide"); } if (b) b.children[0].insertAdjacentHTML("afterend", `<p><b>${nb(PROBLEM)}</b></p>`);
  if (HOME.fact) o.insertAdjacentHTML("beforeend", `<div class="box fact"><p class="lab">Le savais-tu${NN}?</p><p>${nb(HOME.fact)}</p></div>`);
  $$(".chaps .cs").forEach(c => { const t = c.firstChild; if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/^1 étapes/, "1 étape").replace(/\/1 étapes faites/, "/1 étape faite"); });
}
