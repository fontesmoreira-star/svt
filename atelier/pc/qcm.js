(function(){
"use strict";
const MAIL="fontes.moreira@gmail.com";
const STORE=CONF.store;
const LET=["A","B","C","D"];
const N=Q.length,NP=PARTS.length;
const dataOf=q=>typeof q.data==="function"?q.data():q.data;

/* ---------- état ---------- */
const fresh=()=>({i:0,intro:true,started:false,done:false,ans:{},t0:null,t1:null,sel:null});
let st=fresh();
let ui={fs:24,hc:false,theme:"auto"};
function load(){try{const r=localStorage.getItem(STORE);if(r){const o=JSON.parse(r);if(o&&o.st)st=Object.assign(fresh(),o.st);if(o&&o.ui)ui=Object.assign(ui,o.ui);}}catch(e){}}
function save(){try{localStorage.setItem(STORE,JSON.stringify({st,ui}));}catch(e){}}

/* ---------- affichage ---------- */
const root=document.documentElement;
const hostTheme=root.getAttribute("data-theme");
function applyUI(){
 root.style.setProperty("--fs",ui.fs+"px");PC.taille(ui.fs);
 if(ui.hc)root.setAttribute("data-contrast","high");else root.removeAttribute("data-contrast");
 if(ui.theme==="light"||ui.theme==="dark")root.setAttribute("data-theme",ui.theme);
 else{if(hostTheme)root.setAttribute("data-theme",hostTheme);else root.removeAttribute("data-theme");}
 document.getElementById("hc").setAttribute("aria-pressed",ui.hc?"true":"false");
 document.getElementById("theme").textContent="Thème : "+({auto:"auto",light:"clair",dark:"sombre"})[ui.theme];
}
document.getElementById("fsMinus").onclick=()=>{ui.fs=Math.max(18,ui.fs-2);applyUI();save();};
document.getElementById("fsPlus").onclick=()=>{ui.fs=Math.min(40,ui.fs+2);applyUI();save();};
document.getElementById("hc").onclick=()=>{ui.hc=!ui.hc;applyUI();save();};
document.getElementById("theme").onclick=()=>{ui.theme=({auto:"light",light:"dark",dark:"auto"})[ui.theme];applyUI();save();};

const app=document.getElementById("app");
/* vue : "accueil" ou "bilan" (la rue en grand), sinon la question */
function show(html,vue){PC.vue(vue||"scene");app.innerHTML=html;PC.soin(app);window.scrollTo(0,0);if(!vue)titre();}
function titre(){const h=document.querySelector("#hero h1")||app.querySelector("h1,h2");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}}
/* un lieu de la rue par partie : il s'allume quand toutes ses questions ont une réponse */
const ZP=["z1","z2","z3"],nomP=p=>p.title.split(" · ")[1],partie=n=>Q.every((q,i)=>q.p!==n||st.ans[i]);
function progress(){const n=Object.keys(st.ans).length;
 return `<div class="progress"><span class="lab">${n} question${n>1?"s":""} sur ${N} terminée${n>1?"s":""}</span>${PC.fen(PARTS.map(p=>Q.map((q,i)=>q.p!==p.n?null:(st.ans[i]?"on":"")+(i===st.i?" cur":"")).filter(c=>c!==null)))}</div>`;}
function laRue(t,statut,actions){PC.rue({titre:t,lieux:PARTS.map((p,i)=>({z:ZP[i],t:nomP(p),ok:partie(p.n)})),statut,actions});titre();}

function renderStart(){
 const resume=st.started&&!st.done;
 show(`<p class="chapeau"><b>${N} questions</b> en <b>${NP} parties</b>. Durée conseillée : <b>${CONF.dur}</b>.</p>
  <ul class="regles"><li>${PC.ic("coche")}<p>Une seule bonne réponse par question.</p></li><li>${PC.ic("plume")}<p>Pas de points négatifs : réponds à tout.</p></li><li>${PC.ic("calcul")}<p>Tu as le droit à la calculatrice.</p></li>
   <li>${PC.ic("question")}<p>Si tu ne sais vraiment pas, appuie sur « Je ne sais pas encore » : ça m'aide à savoir quoi travailler.</p></li></ul>
 <p class="small">Ce QCM vérifie ce que tu as compris pendant la séance. Ce n'est pas une note de classe.</p>`,"accueil");
 laRue(CONF.h1,`${NP} parties. Chaque partie terminée <b>allume un lieu</b> de la rue.`,`<button class="btn" id="go" type="button">${resume?"Reprendre (question "+Math.min(st.i+1,N)+")":"Commencer"} ${PC.ic("suivant")}</button>`);
 document.getElementById("go").onclick=()=>{if(!st.started){st.started=true;st.t0=Date.now();}save();route();};
}
function renderIntro(){
 const p=PARTS[Q[st.i].p-1];const n=Q.filter(x=>x.p===p.n).length;
 show(`${progress()}<div class="entree">${PC.crop(ZP[p.n-1],false,4/3)}
 <div><span class="kicker">Partie ${p.n} sur ${NP}</span><h1>${nomP(p)}</h1><p>${p.cover}</p><p class="small">${n} question${n>1?"s":""}.</p>
 <button class="btn" id="go" type="button">C'est parti ${PC.ic("suivant")}</button></div></div>`);
 document.getElementById("go").onclick=()=>{st.intro=false;save();route();};
}
function renderQ(){
 const i=st.i,q=Q[i],p=PARTS[q.p-1],done=st.ans[i];
 const sel=done?done.c:st.sel;const data=dataOf(q);
 const optsHtml=q.opts.map((o,k)=>{
  let cls="opt",mark="";const pressed=(sel===k)?"true":"false";
  if(done){if(k===q.a){cls+=" good";mark="✓ Bonne réponse";}else if(k===done.c){cls+=" bad";mark="✗ Ta réponse";}}
  else if(sel===k){mark="◉ Choisie";}
  return `<li><button class="${cls}" type="button" data-k="${k}" aria-pressed="${pressed}" ${done?"disabled":""}><span class="L" aria-hidden="true">${LET[k]}</span><span class="txt">${PC.cfg(o)}</span>${mark?`<span class="mark">${mark}</span>`:""}</button></li>`;
 }).join("");
 let fb="";
 if(done){
  if(done.ok)fb=`<div class="fb ok" role="status"><div class="v">✓ Bonne réponse !</div><div class="why">${q.why}</div></div>`;
  else if(done.c===-1)fb=`<div class="fb ko" role="status"><div class="v">✗ Pas encore su. La bonne réponse est ${LET[q.a]}.</div><div class="why">${q.why}</div></div>`;
  else fb=`<div class="fb ko" role="status"><div class="v">✗ Pas tout à fait. La bonne réponse est ${LET[q.a]}.</div><div class="why">${q.why}</div></div>`;
 }
 const last=i===N-1;
 show(`${progress()}<span class="kicker">${p.title}</span><h2>Question ${i+1} sur ${N}</h2>
 <p class="stem">${q.stem}</p>
 ${data?`<div class="data"><div class="t">Données</div><div>${PC.cfg(data)}</div></div>`:""}
 <ul class="opts">${optsHtml}</ul>
 ${done?fb:`<button class="idk" id="idk" type="button">Je ne sais pas encore</button>`}
 <div class="row">${done?`<button class="btn" id="next" type="button">${last?"Voir mon bilan":"Question suivante"} ${PC.ic("suivant")}</button>`
  :`<button class="btn" id="val" type="button" ${sel===null||sel===undefined?"disabled":""}>Valider ma réponse</button>`}</div>`);
 if(!done){
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{st.sel=+b.dataset.k;save();keepSel(+b.dataset.k);});
  document.getElementById("val").onclick=()=>answer(st.sel);
  document.getElementById("idk").onclick=()=>answer(-1);
 }else document.getElementById("next").onclick=next;
}
function keepSel(k){
 app.querySelectorAll(".opt").forEach(b=>{const on=+b.dataset.k===k;b.setAttribute("aria-pressed",on?"true":"false");
  let m=b.querySelector(".mark");if(on){if(!m){m=document.createElement("span");m.className="mark";b.appendChild(m);}m.textContent="◉ Choisie";}else if(m)m.remove();});
 const v=document.getElementById("val");if(v)v.disabled=false;
}
function answer(c){if(c===null||c===undefined)return;const q=Q[st.i];st.ans[st.i]={c:c,ok:c===q.a};st.sel=null;save();renderQ();
 const fb=app.querySelector(".fb");if(fb)fb.scrollIntoView({block:"nearest"});}
function next(){if(st.i>=N-1){st.done=true;st.t1=st.t1||Date.now();save();route();return;}
 const prev=Q[st.i].p;st.i++;st.sel=null;st.intro=Q[st.i].p!==prev;save();route();}

/* ---------- bilan ---------- */
function stats(){return PARTS.map(p=>{const idx=Q.map((q,i)=>i).filter(i=>Q[i].p===p.n);const sc=idx.filter(i=>st.ans[i]&&st.ans[i].ok).length;return {p,idx,sc,tot:idx.length};});}
const level=(s,t)=>s===t?"Acquis":(s/t>=0.5?"Fragile":"À revoir");
const dots=(s,t)=>"●".repeat(s)+"○".repeat(t-s);
function fmtDate(t){const d=new Date(t);const z=n=>String(n).padStart(2,"0");return `${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()} à ${z(d.getHours())}h${z(d.getMinutes())}`;}
function plain(h){const d=document.createElement("div");d.innerHTML=String(h).replace(/<sup>(.*?)<\/sup>/g,(m,x)=>x.split("").map(c=>({"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","−":"⁻"}[c]||c)).join("")).replace(/<sub>(.*?)<\/sub>/g,(m,x)=>x.split("").map(c=>"₀₁₂₃₄₅₆₇₈₉"[+c]||c).join(""));return d.textContent.replace(/\s+/g," ").trim();}
function advice(S2){const tot=S2.reduce((a,b)=>a+b.sc,0);const weak=S2.slice().sort((a,b)=>a.sc/a.tot-b.sc/b.tot)[0];
 if(weak.sc===weak.tot)return "Bravo ("+tot+"/"+N+") : "+CONF.allGood;
 return "Priorité à la "+weak.p.title.replace("Partie","partie")+". "+weak.p.advice;}
function bilanText(){
 const S2=stats(),tot=S2.reduce((a,b)=>a+b.sc,0);const dur=st.t0&&st.t1?Math.max(1,Math.round((st.t1-st.t0)/60000)):null;
 const L=[CONF.head,CONF.sub,"Élève : (écris ton prénom)","Fait le "+fmtDate(st.t1||Date.now())+(dur?" · durée : "+dur+" min":""),"","SCORE TOTAL : "+tot+"/"+N];
 S2.forEach(s=>L.push(s.p.title+" : "+s.sc+"/"+s.tot+" ("+level(s.sc,s.tot)+")"));
 L.push("","DÉTAIL (réponse donnée / bonne réponse)");
 Q.forEach((q,i)=>{const a=st.ans[i];
  if(!a)L.push("Q"+(i+1)+" — pas de réponse (attendu "+LET[q.a]+")");
  else if(a.ok)L.push("Q"+(i+1)+" ✓ "+LET[a.c]);
  else if(a.c===-1)L.push("Q"+(i+1)+" ✗ je ne sais pas encore (attendu "+LET[q.a]+" : "+plain(q.opts[q.a])+")");
  else L.push("Q"+(i+1)+" ✗ "+LET[a.c]+" : "+plain(q.opts[a.c])+" (attendu "+LET[q.a]+" : "+plain(q.opts[q.a])+")");});
 const wrong=Q.map((q,i)=>i).filter(i=>!(st.ans[i]&&st.ans[i].ok));
 L.push("","NOTIONS À REVOIR");if(!wrong.length)L.push("- Aucune : tout est juste !");wrong.forEach(i=>L.push("- Q"+(i+1)+" : "+Q[i].notion));
 L.push("","CONSEIL",advice(S2));return L.join("\n");
}
let dl=null;
function renderEnd(){
 const S2=stats(),tot=S2.reduce((a,b)=>a+b.sc,0);const txt=bilanText();
 const wrong=Q.map((q,i)=>i).filter(i=>!(st.ans[i]&&st.ans[i].ok));
 const wa="https://wa.me/?text="+encodeURIComponent(txt);
 const gm="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(MAIL)+"&su="+encodeURIComponent(CONF.subj)+"&body="+encodeURIComponent(txt);
 const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 show(`<div class="card"><div class="total"><b>${tot}/${N}</b><span>bonnes réponses</span></div></div>
 <div class="parts">${S2.map(s=>`<div class="prt">${PC.crop(ZP[s.p.n-1],true,1)}<span class="n">${s.p.title}</span><span class="sc">${s.sc}/${s.tot}</span>
  <span class="st"><span class="dots" aria-hidden="true">${dots(s.sc,s.tot)}</span><b>${level(s.sc,s.tot)}</b></span></div>`).join("")}</div>
 <div class="card"><div style="display:flex;flex-direction:column;gap:.5rem"><span class="kicker">Notions à revoir</span>
  ${wrong.length?`<ul class="list">${wrong.map(i=>`<li>Q${i+1} : ${esc(Q[i].notion)}</li>`).join("")}</ul>`:"<p>Aucune : tout est juste !</p>"}</div></div>
 <div class="card"><div style="display:flex;flex-direction:column;gap:.5rem"><span class="kicker">Conseil</span><p>${esc(advice(S2))}</p></div></div>
 <h2>Envoie ton bilan à Mr Moreira</h2>
 <div class="row">
  <button class="btn" id="dl" type="button" hidden>Télécharger mon bilan</button>
  <button class="btn" id="cp" type="button">Copier mon bilan</button>
  <a class="btn ghost" href="${wa}" target="_blank" rel="noopener">Envoyer par WhatsApp</a>
  <a class="btn ghost" href="${gm}" target="_blank" rel="noopener">Envoyer par Gmail</a>
 </div>
 <p class="status" id="msg" role="status" aria-live="polite"></p>
 <p>Adresse de Mr Moreira :<br><span class="mail">${MAIL}</span></p>
 <p class="small">Tu peux aussi sélectionner le texte ci-dessous et le copier.</p>
 <pre class="report" id="rep">${esc(txt)}</pre>
 <details><summary>Revoir les corrections des ${N} questions</summary><div class="inner">
  ${Q.map((q,i)=>{const a=st.ans[i];const ok=a&&a.ok;const yours=!a?"pas de réponse":(a.c===-1?"je ne sais pas encore":LET[a.c]);const data=dataOf(q);
   return `<div class="rev"><div class="h">Q${i+1} ${ok?"✓ juste":"✗ à revoir"}</div><p>${q.stem}</p>${data?`<div class="data"><div class="t">Données</div><div>${PC.cfg(data)}</div></div>`:""}<p>Ta réponse : <b>${yours}</b> · Bonne réponse : <b>${LET[q.a]}</b> (${q.opts[q.a]})</p><p>${q.why}</p></div>`;}).join("")}
 </div></details>
 <details><summary>Recommencer le QCM</summary><div class="inner"><p>Attention : tes réponses seront effacées. Envoie ton bilan avant.</p>
  <div class="row"><button class="btn ghost" id="rs" type="button">Oui, tout effacer et recommencer</button></div></div></details>`,"bilan");
 laRue("Bravo, tu as terminé le QCM !","","");
 const msg=document.getElementById("msg");
 document.getElementById("cp").onclick=()=>{
  const fallback=()=>{const r=document.createRange();r.selectNodeContents(document.getElementById("rep"));const s=window.getSelection();s.removeAllRanges();s.addRange(r);msg.textContent="Le texte est sélectionné : appuie sur « Copier ».";};
  try{navigator.clipboard.writeText(txt).then(()=>{msg.textContent="✓ Bilan copié. Colle-le dans un message.";},fallback);}catch(e){fallback();}
 };
 const dbtn=document.getElementById("dl");if(dl)dbtn.hidden=false;
 dbtn.onclick=async()=>{if(!dl)return;try{await dl.save({filename:CONF.file,data:txt});msg.textContent="✓ Bilan téléchargé.";}
  catch(e){const c=e&&e.code;msg.textContent=c==="declined"?"Téléchargement annulé.":(c==="rate_limited"?"Patiente un instant puis réessaie.":"Le téléchargement ne marche pas ici : utilise « Copier » ou WhatsApp.");}};
 document.getElementById("rs").onclick=()=>{st=fresh();save();route();};
}
function route(){if(!st.started)return renderStart();if(st.done)return renderEnd();if(st.intro)return renderIntro();return renderQ();}
load();applyUI();route();
try{if(window.claude&&window.claude.use){window.claude.use("downloads").then(d=>{dl=d;const b=document.getElementById("dl");if(b&&dl)b.hidden=false;}).catch(()=>{});}}catch(e){}
})();
