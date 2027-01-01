(function(){
"use strict";
const MAIL="fontes.moreira@gmail.com";
const STORE=CONF.store,GAME=!!CONF.game,UNIT=CONF.unit||"Partie";
const LET=["A","B","C","D","E"];
const LV={F:PC.niv(1)+" Facile",M:PC.niv(2)+" Moyen",D:PC.niv(3)+" Défi"};
const NP=PARTS.length;

/* ---------- outils texte ---------- */
const SUPM={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","−":"⁻","-":"⁻","e":"ᵉ"};
const SUBM={"0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","+":"₊","−":"₋"};
const sup=t=>String(t).split("").map(c=>SUPM[c]||c).join("");
const sub=t=>String(t).split("").map(c=>SUBM[c]||c).join("");
function uni(h){h=String(h).replace(/<sup>(.*?)<\/sup>/g,(m,t)=>sup(t)).replace(/<sub>(.*?)<\/sub>/g,(m,t)=>sub(t));
 const d=document.createElement("div");d.innerHTML=h;return d.textContent.replace(/\s+/g," ").trim();}
const fmt=x=>String(+x.toPrecision(6)).replace(".",",").replace("-","−");
function parseNum(s){if(s===undefined||s===null)return NaN;s=String(s).replace(/\s/g,"").replace(/,/g,".").replace(/[−–]/g,"-");
 if(s===""||!/^[-+]?\d*\.?\d+$/.test(s))return NaN;return Number(s);}
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const docOf=x=>typeof x.doc==="function"?x.doc():x.doc;
/* configuration tapée au clavier : « 1s2 2s2 2p6 » */
const SUPN={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9"};
function parseCfg(t){if(!t)return {toks:[],ok:false};const s=String(t).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>SUPN[c]).toLowerCase().replace(/\^/g,"");
 const re=/([1-7])\s*([spdf])\s*(\d{1,2})/g;const toks=[];let m;while((m=re.exec(s)))toks.push([+m[1],m[2],+m[3]]);
 const rest=s.replace(/([1-7])\s*([spdf])\s*(\d{1,2})/g,"").replace(/[\s,;.]+/g,"");return {toks,ok:toks.length>0&&rest===""};}
const tokHtml=toks=>toks.map(([n,l,e])=>n+l+"<sup>"+e+"</sup>").join(" ");
const tokTxt=toks=>toks.map(([n,l,e])=>n+l+sup(e)).join(" ");
const expToks=z=>fill(z).map((v,i)=>v?[+SUBS[i][0],SUBS[i][1],v]:null).filter(Boolean);

/* ---------- état ---------- */
const fresh=()=>({started:false,done:false,e:0,intro:true,recap:null,t0:null,t1:null,R:{},xp:0,combo:0,best:0,xpp:{}});
let st=fresh();
let ui={fs:24,hc:false,theme:"auto",snd:true};
let review=null,reviewRestore=null,fx={};
function load(){try{const r=localStorage.getItem(STORE);if(r){const o=JSON.parse(r);if(o&&o.st)st=Object.assign(fresh(),o.st);if(o&&o.ui)ui=Object.assign(ui,o.ui);}}catch(e){}}
function save(){if(review!==null)return;try{localStorage.setItem(STORE,JSON.stringify({st,ui}));}catch(e){}}
const key=(e,s)=>e+"-"+s;
function R(e,s){const k=key(e,s);if(!st.R[k])st.R[k]={done:false,tries:0,hints:0,pts:null,first:null,shown:false,val:null,last:null,msg:""};return st.R[k];}
const ptsOf=s=>s.kind==="classify"?s.items.length:1;

/* ---------- son (WebAudio, toujours déclenché par un clic) ---------- */
let AC=null;
const SND={ok:[[880,.07],[1320,.13]],ko:[[196,.12],[147,.2]],pop:[[620,.045]],land:[[392,.06],[262,.12]],hit:[[140,.07],[90,.2]],win:[[523,.1],[659,.1],[784,.1],[1046,.35]],lvl:[[659,.09],[784,.09],[988,.22]]};
function snd(t){if(!GAME||!ui.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
 let tt=AC.currentTime+.01;const sq=t==="ko"||t==="hit";SND[t].forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=sq?"square":"triangle";
  o.frequency.setValueAtTime(f,tt);g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(sq?.05:.14,tt+.012);g.gain.exponentialRampToValueAtTime(.0001,tt+d);
  o.connect(g);g.connect(AC.destination);o.start(tt);o.stop(tt+d+.03);tt+=d*.9;});}catch(e){}}

/* ---------- affichage ---------- */
const root=document.documentElement;
const hostTheme=root.getAttribute("data-theme");
if(GAME){const b=document.createElement("button");b.className="tool sndb";b.id="snd";b.type="button";document.querySelector(".tools").appendChild(b);
 b.onclick=()=>{ui.snd=!ui.snd;applyUI();save();if(ui.snd)snd("ok");};}
function applyUI(){
 root.style.setProperty("--fs",ui.fs+"px");PC.taille(ui.fs);
 if(ui.hc)root.setAttribute("data-contrast","high");else root.removeAttribute("data-contrast");
 if(ui.theme==="light"||ui.theme==="dark")root.setAttribute("data-theme",ui.theme);
 else{if(hostTheme)root.setAttribute("data-theme",hostTheme);else root.removeAttribute("data-theme");}
 document.getElementById("hc").setAttribute("aria-pressed",ui.hc?"true":"false");
 document.getElementById("theme").textContent="Thème : "+({auto:"auto",light:"clair",dark:"sombre"})[ui.theme];
 const sb=document.getElementById("snd");if(sb){sb.textContent=ui.snd?"Son : oui":"Son : non";sb.setAttribute("aria-pressed",ui.snd?"true":"false");}
}
document.getElementById("fsMinus").onclick=()=>{ui.fs=Math.max(18,ui.fs-2);applyUI();save();};
document.getElementById("fsPlus").onclick=()=>{ui.fs=Math.min(40,ui.fs+2);applyUI();save();};
document.getElementById("hc").onclick=()=>{ui.hc=!ui.hc;applyUI();save();};
document.getElementById("theme").onclick=()=>{ui.theme=({auto:"light",light:"dark",dark:"auto"})[ui.theme];applyUI();save();};

const app=document.getElementById("app");
/* vue : "accueil" ou "bilan" (la rue en grand), sinon l'activité */
function show(html,keep,vue){const y=window.scrollY;PC.vue(vue||"scene");app.innerHTML=html;PC.soin(app);
 if(keep){window.scrollTo(0,y);return;}
 window.scrollTo(0,0);if(!vue)titre();}
function titre(){const h=document.querySelector("#hero h1")||app.querySelector("h1,h2");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}}
const fini=i=>EX[i].steps.every((x,k)=>{const r=st.R[key(i,k)];return r&&r.done;});
const partie=n=>EX.every((x,i)=>x.p!==n||fini(i));
/* un lieu de la rue par niveau ; en deux parties, la seconde éclaire toute la façade */
const ZP=NP===2?["z1",["z2","z3"]]:["z1","z2","z3","z4"],nomP=p=>p.title.split(" · ")[1];
function progress(){const T=EX.length;
 return `<div class="progress"><span class="lab">Exercice ${Math.min(st.e+1,T)} sur ${T}</span>${PC.fen(PARTS.map(p=>EX.map((x,i)=>x.p!==p.n?null:(fini(i)?"on":"")+(i===st.e?" cur":"")).filter(c=>c!==null)))}</div>`;}
function hud(){if(!GAME)return "";const p=EX[Math.min(st.e,EX.length-1)].p;
 return `<div class="hud" role="status" aria-label="Ton score de jeu"><span class="xp">${PC.ic("eclair")} ${st.xp} XP</span>${st.combo>=2?`<span class="combo">${PC.ic("flamme")} Combo ×${st.combo}</span>`:""}<span>${UNIT} ${p} / ${NP}</span></div>`;}
const barre=()=>`<div class="barre">${progress()}${hud()}</div>`;
function laRue(t,statut,actions){const b=PARTS.find(p=>p.boss),boss=b&&!partie(b.n);
 PC.rue({titre:t,golem:!!boss,lieux:PARTS.map((p,i)=>({z:ZP[i],t:nomP(p),ok:partie(p.n),rue:!!p.boss})),statut,actions});titre();}

function renderStart(){
 const resume=st.started&&!st.done,n=PARTS.filter(p=>partie(p.n)).length,u=UNIT==="Niveau"?"niveaux":"parties";
 show(`<div class="chapeau">${CONF.lead}</div>
  <ul class="regles">
   <li>${PC.ic("pas")}<p>Chaque exercice a un niveau : ${LV.F}, ${LV.M} ou ${LV.D}.</p></li>
   <li>${PC.ic("un")}<p>Ton score compte ta <b>première</b> réponse. Ensuite, tu peux réessayer autant que tu veux.</p></li>
   ${GAME?`<li>${PC.ic("eclair")}<p>Juste du premier coup : <b>+10 XP</b> et ton <b>combo</b> augmente. Juste après un nouvel essai : +5 XP.</p></li>`:""}
   <li>${PC.ic("indice")}<p>Bloquée ? Prends un indice (3 par question), puis regarde la correction.</p></li>
  </ul>
 ${GAME?`<p class="small">Le son est ${ui.snd?"activé":"coupé"} : bouton « Son » en haut de la page.</p>`:""}`,false,"accueil");
 laRue(CONF.h1n||CONF.h1,n?`<b>${n} ${n>1?u:u.slice(0,-1)} sur ${NP} ${GAME?"terminé":"terminée"}${n>1?"s":""}</b>`:`${NP} ${u}. Chaque ${GAME?"niveau terminé":"partie terminée"} <b>allume un lieu</b> de la rue.`,
  `<button class="btn" id="go" type="button">${resume?"Reprendre (exercice "+(st.e+1)+")":(GAME?"Jouer !":"Commencer")} ${PC.ic("suivant")}</button>`);
 document.getElementById("go").onclick=()=>{if(!st.started){st.started=true;st.t0=Date.now();}save();route();};
}
function renderIntro(){
 const p=PARTS[EX[st.e].p-1];const n=EX.filter(x=>x.p===p.n).length;
 show(`${barre()}<div class="entree">${p.boss?`<div class="arene">${PC.crop("z4b",true,4/3)}</div>`:PC.crop(ZP[p.n-1],false,4/3)}
 <div><span class="kicker">${UNIT} ${p.n} sur ${NP}</span><h1>${nomP(p)}</h1>
 <p>${p.cover}</p><p class="small">${n} ${p.boss?"énigmes":"exercice"+(n>1?"s":"")}.</p>
 <button class="btn" id="go" type="button">${p.boss?"Affronter le boss !":"C'est parti"} ${PC.ic("suivant")}</button></div></div>`);
 document.getElementById("go").onclick=()=>{st.intro=false;save();route();};
}
const stars=(got,tot)=>{const q=pct(got,tot);return q>=90?3:(q>=70?2:1);};
function renderRecap(){
 const p=PARTS[st.recap-1],S=stats().find(x=>x.p.n===p.n),n=stars(S.got,S.tot);
 show(`<div class="barre">${hud()}</div><div class="entree">${PC.crop(ZP[p.n-1],"neuf",4/3)}
 <div><span class="kicker">${UNIT} ${p.n} sur ${NP} terminé</span><h1>${nomP(p)} : bravo !</h1>
  <div class="stars" aria-hidden="true">${[0,1,2].map(i=>`<span class="st${i<n?"":" off"}" style="animation-delay:${i*220}ms">★</span>`).join("")}</div>
  <p><b>${n} étoile${n>1?"s":""} sur 3</b> · ${S.got}/${S.tot} au premier essai (${pct(S.got,S.tot)} %)</p>
  <p>${PC.ic("eclair")} <b>+${st.xpp[p.n]||0} XP</b> dans ce ${UNIT.toLowerCase()} · ${PC.ic("flamme")} meilleur combo : ×${st.best}</p>
 <button class="btn" id="go" type="button">${UNIT} suivant ${PC.ic("suivant")}</button></div></div>`);
 document.getElementById("go").onclick=()=>{st.recap=null;save();route();};
}

/* ---------- le boss ---------- */
const GT=["Na","Cl","Mg","O","Ar","C"],GZ=["Mg","O","Na","Cl","Ar","C"];          /* ordre de chute ; ordre de dessin */
const GX=205,GY=36,GW=206;                                                     /* cadre du Golem dans la scène de 420 × 250 */
function gpart(k,cl,st0){const b=MPT["g"+k];return `<image href="${PC.url("g"+k)}" x="${(GX+b[0]*GW).toFixed(1)}" y="${(GY+b[1]*GW).toFixed(1)}" width="${((b[2]-b[0])*GW).toFixed(1)}" height="${((b[3]-b[1])*GW).toFixed(1)}"${cl?` class="${cl}"`:""}${st0?` style="${st0}"`:""}/>`;}
function decor(){const a=MPT.nll1,W=GW/.218,H=W*MIMG.nll1[1]/MIMG.nll1[0],cx=(a.x1b[0]+a.x2a[0])/2;      /* la rue éclairée, à l'échelle du Golem */
 return `<image class="photo" href="${PC.url("nll1")}" x="${(GX+GW/2-cx*W).toFixed(1)}" y="${(GY+MPT.golem.sol[1]*GW-(a.x1a[1]+.05)*H).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}"/><rect class="photo" x="-900" width="2220" height="250" fill="url(#bd)"/>`;}
function bossHtml(ei){
 const x=EX[ei],items=EX.map((e,i)=>i).filter(i=>EX[i].p===x.p),tot=items.length;
 const solved=items.filter(i=>R(i,0).done).length,hp=tot-solved;
 const hit=fx.hit===ei,miss=fx.miss===ei,win=hp===0;
 const shown=hit&&!win?hp+1:hp,firstVis=GT.length-shown;
 const say=win?"Nooon… Tu m'as eu !":(hit?"Aïe ! Encore un morceau…":(miss?"Raté ! Hé hé…":["","Plus qu'un morceau…","Tu commences à m'énerver.","Pas mal… pour une débutante.","Tu ne trouveras jamais !","Grrr. Essaie un peu.","Je suis le Golem du tableau !"][Math.min(hp,6)]));
 let golem=`<g class="gol${hit&&!win?" shake":""}${miss?" dodge":""}"><ellipse cx="${GX+GW/2}" cy="${GY+.875*GW}" rx="62" ry="9" fill="#000" opacity=".5"/>${GZ.map(k=>{const i=GT.indexOf(k);return i<firstVis?"":gpart(k,hit&&!win&&i===firstVis?"gt fall":"gt");}).join("")}${gpart("tete")}</g>`;
 if(win){const parts=[["Na",-150,-50,-200],["Cl",110,-90,220],["Mg",-120,70,160],["O",90,80,-180],["Ar",-60,-120,90],["C",70,-130,-120],["tete",-10,-150,300]];
  golem=`<g>${parts.map(([k,dx,dy,r],i)=>gpart(k,"boom",`--dx:${dx}px;--dy:${dy}px;--r:${r}deg;animation-delay:${i*40}ms`)).join("")}</g>
   <g class="vict"><rect x="214" y="96" width="196" height="62" rx="10" class="sgn"/><text x="312" y="137" font-size="28" font-weight="bold" text-anchor="middle" fill="#8ff0ad">VICTOIRE !</text></g>`;}
 const hearts=Array.from({length:tot},(_,i)=>`<rect x="${16+i*25}" y="40" width="21" height="16" rx="3" class="${i<hp?"hp":"hp0"}"/>`).join("");
 const dmg=hit&&!win?`<text x="222" y="100" font-size="30" font-weight="bold" fill="#ff8f7e" class="dmg">−1</text>`:"";
 const conf=win&&fx.win?Array.from({length:26},(_,i)=>`<span class="conf" style="left:${(i*37)%100}%;background:${["#ff66bf","#48dcff","#ffc04d","#8fe0a7"][i%4]};animation-delay:${(i%9)*90}ms"></span>`).join(""):"";
 return `<div class="boss" aria-live="polite"><svg viewBox="0 0 420 250" role="img" aria-label="Le Golem du tableau : ${hp} point${hp>1?"s":""} de vie sur ${tot}">
  <defs><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020b20" stop-opacity=".92"/><stop offset=".32" stop-color="#020b20" stop-opacity=".35"/><stop offset="1" stop-color="#020b20" stop-opacity=".25"/></linearGradient></defs>${decor()}
  <text x="16" y="28" font-size="19" font-weight="bold" fill="#ffb3a4">GOLEM DU TABLEAU</text>${hearts}
  <text x="${24+tot*25}" y="54" font-size="18" font-weight="bold" fill="#fff">PV ${hp}/${tot}</text>
  <path d="M24 74H196a10 10 0 0 1 10 10V106L226 112L206 124V150a10 10 0 0 1 -10 10H24a10 10 0 0 1 -10 -10V84a10 10 0 0 1 10 -10z" fill="#fff" stroke="#0d1a33" stroke-width="2"/>
  <foreignObject x="18" y="78" width="184" height="80"><div xmlns="http://www.w3.org/1999/xhtml" class="bulle">${say}</div></foreignObject>${golem}${dmg}</svg>${hit&&!win?`<span class="eclair" aria-hidden="true"></span>`:""}${conf}</div>`;
}
/* ---------- saisies ---------- */
function inputHtml(x,ei,si,s,r){
 const dis=r.done?"disabled":"";const v=r.val||{};const id=`i${ei}-${si}`;
 if(s.kind==="choice"){
  return `<ul class="opts">${s.opts.map((o,k)=>{
   let cls="opt",mark="";const sel=v.c===k;
   if(r.done){if(k===s.a){cls+=" good";mark="✓ Bonne réponse";}else if(r.last&&r.last.c===k&&!r.last.ok){cls+=" bad";mark="✗ Ta réponse";}}
   else if(r.last&&r.last.c===k&&!r.last.ok){cls+=" bad";mark="✗ Pas cette réponse";}
   else if(sel)mark="◉ Choisie";
   return `<li><button class="${cls}" type="button" data-act="pick" data-k="${k}" aria-pressed="${sel?"true":"false"}" ${dis}><span class="L" aria-hidden="true">${LET[k]}</span><span class="txt">${PC.cfg(o)}</span>${mark?`<span class="mark">${mark}</span>`:""}</button></li>`;}).join("")}</ul>`;
 }
 if(s.kind==="classify"){
  const picks=v.p||[];const lc=r.last&&r.last.items;
  return `<div class="cls">${s.items.map((it,j)=>{
   let res="";
   if(r.done)res=`<span class="res ok">✓ ${esc(uni(s.opts[it.a]))}</span>`;
   else if(lc&&lc[j]!==undefined)res=lc[j]?`<span class="res ok">✓ juste</span>`:`<span class="res ko">✗ à changer</span>`;
   return `<div class="clsrow"><div class="it"><span>${PC.cfg(it.t)}</span>${res}</div><div class="chips" role="group" aria-label="${esc(uni(it.t))}">${s.opts.map((o,k)=>`<button class="chip" type="button" data-act="cls" data-j="${j}" data-k="${k}" aria-pressed="${picks[j]===k?"true":"false"}" ${dis}>${o}</button>`).join("")}</div></div>`;}).join("")}</div>`;
 }
 if(s.kind==="int"||s.kind==="num"){
  return `<div class="field"><input id="${id}" data-f="v" type="text" inputmode="decimal" autocomplete="off" value="${esc(v.v||"")}" ${dis} aria-label="Ta réponse">${s.unit?`<span class="unit">${s.unit}</span>`:""}</div>`;
 }
 if(s.kind==="build"){
  const cnt=(v.cnt||[0,0,0,0,0]).slice(),tot=cnt.reduce((a,b)=>a+b,0),el=ELS[s.z],nf=fx.seat&&fx.seat.e===ei&&fx.seat.s===si?fx.seat:null;
  const floors=[[3,[3,4]],[2,[1,2]],[1,[0]]];
  return `<div class="bld">
   <div class="bld-top"><span class="elcard"><span class="sym" aria-hidden="true">${el.s}</span><span><b>${el.n}</b><br>Z = ${s.z}</span></span>
    <span class="cnt">Électrons placés : ${tot} / ${s.z}</span></div>
   ${r.done?"":`<p class="small">On remplit <b>du bas vers le haut</b> ↑. Touche une place pour la remplir ; touche-la encore pour la vider.</p>`}
   <div class="imm"><div class="toit" aria-hidden="true"></div><div class="murs">${floors.map(([n,subs])=>`<div class="floor"><span class="fl">Étage n = ${n}</span>${subs.map(i=>{const full=cnt[i]===CAPS[i];
    return `<div class="sub${i===2||i===4?" p":""}"><span class="ssl">${SUBS[i]}</span><span class="seats seats${CAPS[i]}" role="group" aria-label="${SUBS[i]} : ${cnt[i]} électron${cnt[i]>1?"s":""} sur ${CAPS[i]} places">${Array.from({length:CAPS[i]},(_,k)=>{const on=k<cnt[i],nw=nf&&nf.i===i&&k>=nf.from&&k<=nf.to;
     return `<button class="seat${on?" on":""}${nw?" new":""}" type="button" data-act="seat" data-i="${i}" data-k="${k}" aria-pressed="${on?"true":"false"}" aria-label="${SUBS[i]}, place ${k+1}" ${dis}></button>`;}).join("")}</span>${full?`<span class="ful">✓ plein</span>`:""}</div>`;}).join("")}${n===1?`<div class="vide" aria-hidden="true"><i></i><i></i><i></i></div>`:""}</div>`).join("")}</div></div>
   <p class="cfgline">Configuration : <span class="cfgv">${tot?PC.cfg(cfgHtml(cnt)):"…"}</span></p>
   ${r.done?"":`<button class="btn ghost bclr" type="button" data-act="bclear">Tout vider</button>`}</div>`;
 }
 if(s.kind==="cell"){
  const show=new Set(s.all?[...Array(18).keys()].map(i=>i+1):(s.show||[]));if(r.done)show.add(s.z);
  const sel=v.cell,bad=r.last&&!r.last.ok&&!r.done?r.last.cell:null,landing=fx.land===ei;
  let h=`<div class="facade"><div class="ptab" role="group" aria-label="Tableau périodique : 3 lignes (périodes) et 8 colonnes"><span class="h" aria-hidden="true"></span>${COLS.map((c,i)=>`<span class="h" aria-hidden="true">${c}</span>${i===1?"<span></span>":""}`).join("")}`;
  for(let p=1;p<=3;p++){h+=`<span class="rh" aria-hidden="true">${p}</span>`;
   for(let ci=0;ci<8;ci++){const z=zAt(p,ci),k=p+"-"+ci,vis=z&&show.has(z),isAns=r.done&&z===s.z;
    const cls="pc"+(z?"":" void")+(vis?" el":"")+(vis&&(!s.all||isAns)?" ph e"+z:"")+(isAns?" ok":"")+(bad===k?" bad":"")+(isAns&&landing?" land":"");
    const lab=(vis?ELS[z].n+" "+ELS[z].s:(z?"case vide":"case qui n'existe pas"))+", période "+p+", colonne "+COLS[ci]+(sel===k?", choisie":"");
    h+=`<button class="${cls}" type="button" data-act="cell" data-cell="${k}" aria-pressed="${sel===k?"true":"false"}" aria-label="${lab}" ${dis}><span>${bad===k?(vis?ELS[z].s+"✗":"✗"):(vis?ELS[z].s:(sel===k?"◉":""))}</span></button>${ci===1?"<span></span>":""}`;}}
  h+=`</div></div>`;
  return h+(r.done?`<div class="trouve"><span class="ech e${s.z}" aria-hidden="true"></span><p>${ELS[s.z].s} : ${ELS[s.z].n} · période ${ELS[s.z].p}, colonne ${ELS[s.z].c}.</p></div>`:`<p class="small">Colonnes : 1, 2, puis 13 à 18. Les cases en pointillés n'existent pas dans le vrai tableau.</p>`);
 }
 if(s.kind==="cfg"){
  const P=parseCfg(v.v);
  return `<div class="field"><input id="${id}" data-f="v" type="text" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="ex. : 1s2 2s2 2p6" value="${esc(v.v||"")}" ${dis} aria-label="Ta configuration, par exemple 1s2 2s2 2p6" style="width:100%;max-width:15em"></div>
   <p class="cfgprev" aria-live="polite">Tu as écrit : <b data-prev="1">${P.ok?PC.cfg(tokHtml(P.toks)):"…"}</b></p>${r.done?"":`<p class="small">Tape les chiffres normalement : « 2p6 » s'affiche 2p<sup>6</sup>.</p>`}`;
 }
 return "";
}
function expected(s){
 if(s.kind==="choice")return LET[s.a]+" ("+uni(s.opts[s.a])+")";
 if(s.kind==="classify")return s.items.map(it=>uni(it.t)+" → "+uni(s.opts[it.a])).join(" ; ");
 if(s.kind==="int"||s.kind==="num")return fmt(s.a)+(s.unit?" "+uni(s.unit):"");
 if(s.kind==="build"||s.kind==="cfg")return cfgTxt(fill(s.z));
 if(s.kind==="cell")return s.all?ELS[s.z].n+" "+ELS[s.z].s:"période "+ELS[s.z].p+", colonne "+ELS[s.z].c;
 return "";
}
function stepHtml(x,ei,si,isCur){
 const s=x.steps[si],r=R(ei,si),n=x.steps.length;
 const hintsHtml=r.hints?`<ul class="hints">${s.hints.slice(0,r.hints).map((h,k)=>`<li><b>Indice ${k+1} :</b> ${h}</li>`).join("")}</ul>`:"";
 let fb="";
 if(r.done){
  if(r.first===true)fb=`<div class="fb ok" role="status"><div class="v">✓ Juste du premier coup !</div><div class="why">${s.fix}</div></div>`;
  else if(r.shown)fb=`<div class="fix" role="status"><div class="v">Correction</div><div class="why">${s.fix}</div></div>`;
  else fb=`<div class="fb ok" role="status"><div class="v">✓ Juste ! (après un nouvel essai)</div><div class="why">${s.fix}</div></div>`;
 }else if(r.msg){
  fb=`<div class="${r.msgType==="err"?"err":"fb ko"}" role="status">${r.msgType==="err"?r.msg:`<div class="v">${r.msg}</div>`}</div>`;
 }
 const acts=r.done?"":`<div class="acts">
  <button class="btn" type="button" data-act="check">Vérifier</button>
  <button class="btn ghost" type="button" data-act="hint" ${r.hints>=3?"disabled":""}>${r.hints>=3?"Plus d'indice":"Indice "+(r.hints+1)+" sur 3"}</button>
  ${r.tries>0?`<button class="btn ghost" type="button" data-act="showfix">Voir la correction</button>`:""}</div>`;
 const xpf=GAME&&fx.xp&&fx.xp.e===ei&&fx.xp.s===si?`<span class="xpf" aria-hidden="true">+${fx.xp.n} XP</span>`:"";
 return `<section class="stepcard${isCur&&!r.done?" cur":""}" data-e="${ei}" data-s="${si}" id="sc${si}">${xpf}
  ${n>1?`<span class="sl">Question ${si+1} sur ${n}</span>`:""}
  <p class="stem">${s.q}</p>${inputHtml(x,ei,si,s,r)}${hintsHtml}${fb}${acts}</section>`;
}
function curStep(ei){const x=EX[ei];for(let i=0;i<x.steps.length;i++){if(!R(ei,i).done)return i;}return x.steps.length;}
function renderEx(keep){
 const ei=st.e,x=EX[ei],p=PARTS[x.p-1],cs=curStep(ei),all=cs>=x.steps.length;
 let steps="";for(let i=0;i<=Math.min(cs,x.steps.length-1);i++)steps+=stepHtml(x,ei,i,i===cs);
 const last=ei===EX.length-1,doc=docOf(x);
 show(`${barre()}
  <div class="etiq"><span class="kicker">${p.title}</span><span class="lvl">${LV[x.lvl]}</span></div>
  <h2>Ex. ${ei+1} · ${x.title}</h2>
  ${GAME&&p.boss?`<div class="duel"><div class="gauche">${bossHtml(ei)}`:""}
  ${doc?`<div class="data"><div class="t">${p.boss?"Énigme":"Données"}</div><div>${PC.cfg(doc)}</div></div>`:""}
  ${GAME&&p.boss?`</div><div class="droite">`:""}${steps}
  ${all?`<div class="row"><button class="btn" type="button" data-act="nextex">${last?"Voir mon bilan":(GAME&&EX[ei+1].p!==x.p?UNIT+" terminé":"Exercice suivant")} ${PC.ic("suivant")}</button></div>`:""}${GAME&&p.boss?"</div></div>":""}`,keep);
 fx={};
}

/* ---------- interactions ---------- */
function refocus(sel,si){const c=document.getElementById("sc"+si);if(!c)return;const el=c.querySelector(sel);if(el)el.focus({preventScroll:true});}
app.addEventListener("input",ev=>{
 const t=ev.target;if(!t.dataset||!t.dataset.f)return;
 const card=t.closest(".stepcard");if(!card)return;
 const ei=+card.dataset.e,si=+card.dataset.s,r=R(ei,si);r.val=r.val||{};r.val[t.dataset.f]=t.value;
 if(r.msgType==="err"){r.msg="";r.msgType="";const e=card.querySelector(".err");if(e)e.remove();}
 if(EX[ei].steps[si].kind==="cfg"){const P=parseCfg(t.value),b=card.querySelector("[data-prev]");if(b)b.innerHTML=P.ok?PC.cfg(tokHtml(P.toks)):"…";}
 save();
});
app.addEventListener("keydown",ev=>{
 if(ev.key!=="Enter")return;const t=ev.target;if(!t.dataset||!t.dataset.f)return;
 const card=t.closest(".stepcard");if(!card)return;const b=card.querySelector('[data-act="check"]');if(b){ev.preventDefault();b.click();}
});
app.addEventListener("click",ev=>{
 const b=ev.target.closest("[data-act]");if(!b)return;
 const act=b.dataset.act;
 if(act==="nextex")return nextEx();
 const card=b.closest(".stepcard");if(!card)return;
 const ei=+card.dataset.e,si=+card.dataset.s,s=EX[ei].steps[si],r=R(ei,si);
 r.val=r.val||{};
 if(act==="pick"){r.val.c=+b.dataset.k;r.msg="";save();renderEx(true);refocus(`[data-act="pick"][data-k="${b.dataset.k}"]`,si);return;}
 if(act==="cls"){r.val.p=r.val.p||[];r.val.p[+b.dataset.j]=+b.dataset.k;r.msg="";save();renderEx(true);refocus(`[data-act="cls"][data-j="${b.dataset.j}"][data-k="${b.dataset.k}"]`,si);return;}
 if(act==="seat"){const i=+b.dataset.i,k=+b.dataset.k,cnt=(r.val.cnt||[0,0,0,0,0]).slice(),old=cnt[i];cnt[i]=old>k?k:k+1;r.val.cnt=cnt;r.msg="";
  fx.seat=cnt[i]>old?{e:ei,s:si,i,from:old,to:k}:null;if(cnt[i]>old)snd("pop");save();renderEx(true);refocus(`[data-act="seat"][data-i="${i}"][data-k="${k}"]`,si);return;}
 if(act==="bclear"){r.val.cnt=[0,0,0,0,0];r.msg="";save();renderEx(true);return;}
 if(act==="cell"){r.val.cell=b.dataset.cell;r.msg="";save();renderEx(true);refocus(`[data-cell="${b.dataset.cell}"]`,si);return;}
 if(act==="hint"){if(r.hints<3)r.hints++;save();renderEx(true);return;}
 if(act==="showfix"){r.done=true;r.shown=true;if(GAME)st.combo=0;afterDone(ei);save();renderEx(true);scrollToStep(si+1);return;}
 if(act==="check"){check(ei,si,s,r);save();renderEx(true);if(r.done)scrollToStep(si+1);else scrollToStep(si);return;}
});
function scrollToStep(si){const c=document.getElementById("sc"+si)||app.querySelector("[data-act=nextex]");if(c)c.scrollIntoView({block:"nearest"});}
function gain(p,n){st.xp+=n;st.xpp[p]=(st.xpp[p]||0)+n;}
function afterDone(ei){const x=EX[ei];if(!GAME||!PARTS[x.p-1].boss)return;if(curStep(ei)<x.steps.length)return;
 fx.hit=ei;const left=EX.filter((e,i)=>e.p===x.p&&!R(i,0).done).length;if(left===0){fx.win=true;setTimeout(()=>snd("win"),350);}else snd("hit");}

function check(ei,si,s,r){
 const v=r.val||{};let ok=false,pts=0,ans="";r.msgType="";r.why="";
 if(s.kind==="choice"){
  if(v.c===undefined||v.c===null){r.msg="Choisis d'abord une réponse.";r.msgType="err";return;}
  ok=v.c===s.a;pts=ok?1:0;ans=LET[v.c]+" ("+uni(s.opts[v.c])+")";r.last={c:v.c,ok};
 }else if(s.kind==="classify"){
  const pk=v.p||[];
  if(s.items.some((it,j)=>pk[j]===undefined||pk[j]===null)){r.msg="Choisis une réponse pour chaque ligne.";r.msgType="err";return;}
  const res=s.items.map((it,j)=>pk[j]===it.a);pts=res.filter(Boolean).length;ok=pts===s.items.length;
  ans=s.items.map((it,j)=>res[j]?null:uni(it.t)+" → "+uni(s.opts[pk[j]])).filter(Boolean).join(" ; ");
  r.last={items:res};
  if(r.first===null)r.firstExp=s.items.map((it,j)=>res[j]?null:uni(it.t)+" → "+uni(s.opts[it.a])).filter(Boolean).join(" ; ");
 }else if(s.kind==="int"||s.kind==="num"){
  const x=parseNum(v.v);
  if(isNaN(x)){r.msg="Écris un nombre (avec une virgule si besoin, par exemple 2,5).";r.msgType="err";return;}
  ok=s.kind==="int"?x===s.a:Math.abs(x-s.a)<=Math.max(1e-9,Math.abs(s.a)*(s.tol||0.02));pts=ok?1:0;ans=fmt(x)+(s.unit?" "+uni(s.unit):"");
 }else if(s.kind==="build"){
  const cnt=v.cnt||[0,0,0,0,0],exp=fill(s.z),tot=cnt.reduce((a,b)=>a+b,0);
  if(!tot){r.msg="Place d'abord des électrons dans l'immeuble.";r.msgType="err";return;}
  ok=cnt.every((c,i)=>c===exp[i]);pts=ok?1:0;ans=cfgTxt(cnt);
  if(!ok)r.why=tot!==s.z?`Tu as placé ${tot} électron${tot>1?"s":""} : il en faut ${s.z}.`:"Le total est bon, mais l'ordre n'est pas respecté : on ne passe à l'appartement suivant que quand celui du dessous est plein (1s → 2s → 2p → 3s → 3p).";
 }else if(s.kind==="cell"){
  if(!v.cell){r.msg="Touche d'abord une case du tableau.";r.msgType="err";return;}
  const [p,ci]=v.cell.split("-").map(Number),z=zAt(p,ci),E0=ELS[s.z];
  ok=p===E0.p&&COLS[ci]===E0.c;pts=ok?1:0;ans=s.all?(z?ELS[z].n+" "+ELS[z].s:"case vide"):"période "+p+", colonne "+COLS[ci];r.last={cell:v.cell,ok};
  if(!ok){if(s.all)r.why=(z?`Ce n'est pas ${ELS[z].n === "hélium"||ELS[z].n[0].match(/[aeéioh]/i)?"l'":"le "}${ELS[z].n}. `:"")+"Relis l'énigme, ou prends un indice.";
   else if(s.miss)r.why=s.miss;
   else r.why=p===E0.p?"Bonne ligne (période), mais pas la bonne colonne : compte les électrons de valence.":(COLS[ci]===E0.c?"Bonne colonne, mais pas la bonne ligne : la période, c'est le numéro n de la dernière couche.":"Ni la bonne ligne, ni la bonne colonne. Ligne = n de la dernière couche ; case = nombre d'électrons de valence.");
   if(!z&&!s.all)r.why+=" Cette case n'existe pas : la période 1 ne contient que H et He.";}
 }else if(s.kind==="cfg"){
  const P=parseCfg(v.v);
  if(!P.ok){r.msg="Écris la configuration comme ceci : 1s2 2s2 2p6 (sans autre caractère).";r.msgType="err";return;}
  const ex=expToks(s.z);ok=P.toks.length===ex.length&&P.toks.every((t,i)=>t[0]===ex[i][0]&&t[1]===ex[i][1]&&t[2]===ex[i][2]);pts=ok?1:0;ans=tokTxt(P.toks);
  if(!ok){const over=P.toks.some(([n,l,e])=>(l==="s"&&e>2)||(l==="p"&&e>6)),tot=P.toks.reduce((a,t)=>a+t[2],0);
   r.why=over?"Une sous-couche déborde : s contient 2 électrons au maximum, p en contient 6.":(tot!==s.z?`Le total fait ${tot} électron${tot>1?"s":""} : il en faut ${s.z}.`:"L'ordre n'est pas respecté : 1s → 2s → 2p → 3s → 3p, et on ne commence une sous-couche que quand la précédente est pleine.");}
 }
 r.tries++;
 const part=EX[ei].p;
 if(r.first===null){r.first=ok;r.pts=pts;r.firstAns=ans;r.hintsBefore=r.hints;
  if(GAME){const n=10*(s.kind==="classify"?pts:(ok?1:0));if(n){gain(part,n);fx.xp={e:ei,s:si,n};}if(ok){st.combo++;st.best=Math.max(st.best,st.combo);}else st.combo=0;}}
 else if(ok&&GAME){gain(part,5);fx.xp={e:ei,s:si,n:5};}
 if(ok){r.done=true;r.msg="";snd("ok");if(s.kind==="cell")fx.land=ei;afterDone(ei);}
 else{r.msg="✗ "+(r.why||(s.kind==="classify"?"Pas encore tout juste. Change les lignes marquées « à changer », ou prends un indice.":"Pas encore. Relis la question, prends un indice ou réessaie."));
  snd("ko");if(GAME&&PARTS[part-1].boss)fx.miss=ei;}
}
let nextEx=function(){
 if(review!==null&&reviewRestore){reviewRestore();return;}
 const prevP=EX[st.e].p;
 if(st.e>=EX.length-1){st.done=true;st.t1=st.t1||Date.now();save();route();return;}
 st.e++;const changed=EX[st.e].p!==prevP;st.intro=changed;if(GAME&&changed){st.recap=prevP;snd("lvl");}
 save();route();
};

/* ---------- bilan ---------- */
function stats(){return PARTS.map(p=>{let got=0,tot=0;EX.forEach((x,ei)=>{if(x.p!==p.n)return;x.steps.forEach((s,si)=>{tot+=ptsOf(s);const r=st.R[key(ei,si)];if(r&&r.pts)got+=r.pts;});});return {p,got,tot};});}
const pct=(a,b)=>b?Math.round(a/b*100):0;
const level=(a,b)=>{const q=pct(a,b);return q>=80?"Acquis":(q>=50?"Fragile":"À revoir");};
function fmtDate(t){const d=new Date(t);const z=n=>String(n).padStart(2,"0");return `${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()} à ${z(d.getHours())}h${z(d.getMinutes())}`;}
function misses(){const out=[];EX.forEach((x,ei)=>x.steps.forEach((s,si)=>{const r=st.R[key(ei,si)];if(!r||r.first!==true)out.push({ei,si,x,s,r});}));return out;}
function advice(S){const w=S.slice().sort((a,b)=>pct(a.got,a.tot)-pct(b.got,b.tot))[0];
 if(pct(w.got,w.tot)>=80)return CONF.allGood;return (UNIT==="Partie"?"Priorité à la ":"Priorité au ")+w.p.title.replace(UNIT,UNIT.toLowerCase())+". "+w.p.advice;}
function bossBeaten(){const b=PARTS.find(p=>p.boss);if(!b)return null;return EX.every((x,i)=>x.p!==b.n||R(i,0).done);}
function bilanText(){
 const S=stats(),got=S.reduce((a,b)=>a+b.got,0),tot=S.reduce((a,b)=>a+b.tot,0);
 const dur=st.t0&&st.t1?Math.max(1,Math.round((st.t1-st.t0)/60000)):null;
 const hints=Object.values(st.R).reduce((a,r)=>a+(r.hints||0),0);
 const T=[CONF.head,CONF.sub,"Élève : (écris ton prénom)","Fait le "+fmtDate(st.t1||Date.now())+(dur?" · durée : "+dur+" min":""),"",
  "SCORE AU PREMIER ESSAI : "+got+"/"+tot+" ("+pct(got,tot)+" %)"];
 S.forEach(s=>T.push(s.p.title+" : "+s.got+"/"+s.tot+" ("+pct(s.got,s.tot)+" %, "+level(s.got,s.tot)+(GAME?", "+"★".repeat(stars(s.got,s.tot))+"☆".repeat(3-stars(s.got,s.tot)):"")+")"));
 if(GAME){T.push("XP : "+st.xp+" · meilleur combo : ×"+st.best);const b=bossBeaten();if(b!==null)T.push("Boss : "+(b?"vaincu ✓":"pas encore vaincu"));}
 T.push("Indices utilisés : "+hints,"","PAR EXERCICE");
 EX.forEach((x,ei)=>{let g=0,t=0,h=0;x.steps.forEach((s,si)=>{t+=ptsOf(s);const r=st.R[key(ei,si)];if(r){g+=r.pts||0;h+=r.hints||0;}});
  T.push("Ex "+(ei+1)+" ["+({F:"Facile",M:"Moyen",D:"Défi"})[x.lvl]+"] "+uni(x.title)+" : "+g+"/"+t+(h?" · "+h+" indice"+(h>1?"s":""):""));});
 const m=misses();
 T.push("","ERREURS AU PREMIER ESSAI (1re réponse / attendu)");
 if(!m.length)T.push("- Aucune !");
 m.forEach(o=>{const lab="Ex "+(o.ei+1)+(o.x.steps.length>1?" q"+(o.si+1):"");
  if(!o.r||o.r.first===null)T.push("- "+lab+" : pas de réponse (attendu "+expected(o.s)+")");
  else T.push("- "+lab+" : "+o.r.firstAns+" / attendu "+(o.r.firstExp||expected(o.s))+(o.r.hintsBefore?" ("+o.r.hintsBefore+" indice"+(o.r.hintsBefore>1?"s":"")+" avant)":""));});
 const notions=[...new Set(m.map(o=>o.x.notion))];
 T.push("","NOTIONS À REVOIR");if(!notions.length)T.push("- Aucune !");notions.forEach(n=>T.push("- "+n));
 T.push("","CONSEIL",uni(advice(S)));
 return T.join("\n");
}
let dl=null;
function renderEnd(){
 const S=stats(),got=S.reduce((a,b)=>a+b.got,0),tot=S.reduce((a,b)=>a+b.tot,0);
 const txt=bilanText(),m=misses(),notions=[...new Set(m.map(o=>o.x.notion))];
 const wa="https://wa.me/?text="+encodeURIComponent(txt);
 const gm="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(MAIL)+"&su="+encodeURIComponent(CONF.subj)+"&body="+encodeURIComponent(txt);
 const bar=(a,b)=>{const k=Math.round(pct(a,b)/20);return "●".repeat(k)+"○".repeat(5-k);};
 const bb=bossBeaten();
 show(`<div class="card"><div class="total"><b>${got}/${tot}</b><span>au premier essai (${pct(got,tot)} %)</span></div>
  ${GAME?`<p style="margin-top:.4rem">${PC.ic("eclair")} <b>${st.xp} XP</b> · ${PC.ic("flamme")} meilleur combo <b>×${st.best}</b>${bb!==null?` · ${bb?PC.ic("coupe")+" boss vaincu":"boss pas encore vaincu"}`:""}</p>`:""}</div>
 <div class="parts">${S.map(s=>{const n=stars(s.got,s.tot);return `<div class="prt">${PC.crop(s.p.boss?"z4b":ZP[s.p.n-1],partie(s.p.n),1)}<span class="n">${s.p.title}</span><span class="sc">${s.got}/${s.tot}</span>
  <span class="st">${GAME?`<span aria-label="${n} étoile${n>1?"s":""} sur 3">${"★".repeat(n)}${"☆".repeat(3-n)}</span>`:`<span class="dots" aria-hidden="true">${bar(s.got,s.tot)}</span>`}<b>${level(s.got,s.tot)}</b> (${pct(s.got,s.tot)} %)</span></div>`;}).join("")}</div>
 <div class="card"><div style="display:flex;flex-direction:column;gap:.5rem"><span class="kicker">Notions à revoir</span>
  ${notions.length?`<ul class="list">${notions.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`:"<p>Aucune : tout était juste du premier coup !</p>"}</div></div>
 <div class="card"><div style="display:flex;flex-direction:column;gap:.5rem"><span class="kicker">Conseil</span><p>${advice(S)}</p></div></div>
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
 <details><summary>Refaire un exercice</summary><div class="inner">
  <p class="small">Ton score de premier essai ne change pas. Choisis l'exercice à revoir.</p>
  <div class="row">${EX.map((x,i)=>`<button class="btn ghost" type="button" data-go="${i}" style="flex:1 1 100%">Ex. ${i+1} · ${x.title}</button>`).join("")}</div>
 </div></details>
 <details><summary>Tout recommencer</summary><div class="inner"><p>Attention : tes réponses seront effacées. Envoie ton bilan avant.</p>
  <div class="row"><button class="btn ghost" id="rs" type="button">Oui, tout effacer et recommencer</button></div></div></details>`,false,"bilan");
 laRue(CONF.end,"","");
 const msg=document.getElementById("msg");
 document.getElementById("cp").onclick=()=>{
  const fallback=()=>{const rg=document.createRange();rg.selectNodeContents(document.getElementById("rep"));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(rg);msg.textContent="Le texte est sélectionné : appuie sur « Copier ».";};
  try{navigator.clipboard.writeText(txt).then(()=>{msg.textContent="✓ Bilan copié. Colle-le dans un message.";},fallback);}catch(e){fallback();}
 };
 const db=document.getElementById("dl");if(dl)db.hidden=false;
 db.onclick=async()=>{if(!dl)return;try{await dl.save({filename:CONF.file,data:txt});msg.textContent="✓ Bilan téléchargé.";}
  catch(e){const c=e&&e.code;msg.textContent=c==="declined"?"Téléchargement annulé.":(c==="rate_limited"?"Patiente un instant puis réessaie.":"Le téléchargement ne marche pas ici : utilise « Copier » ou WhatsApp.");}};
 app.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{review=+b.dataset.go;renderReview();});
 document.getElementById("rs").onclick=()=>{st=fresh();save();route();};
}
function renderReview(){
 const ei=review;const tmp=fresh();tmp.started=true;tmp.e=ei;tmp.intro=false;tmp.xp=st.xp;tmp.best=st.best;
 const backup=st;st=tmp;renderEx(false);
 const back=document.createElement("div");back.className="row";
 back.innerHTML=`<button class="btn ghost" type="button" id="backb">${PC.ic("avant")} Retour au bilan</button>`;app.appendChild(back);
 const restore=()=>{st=backup;review=null;reviewRestore=null;save();route();};
 document.getElementById("backb").onclick=restore;reviewRestore=restore;
}
function route(){
 if(review!==null)return;
 if(!st.started)return renderStart();
 if(st.done)return renderEnd();
 if(st.recap!==null&&st.recap!==undefined)return renderRecap();
 if(st.intro)return renderIntro();
 return renderEx(false);
}
load();PC.echantillons();applyUI();route();
try{if(window.claude&&window.claude.use){window.claude.use("downloads").then(d=>{dl=d;const b=document.getElementById("dl");if(b&&dl)b.hidden=false;}).catch(()=>{});}}catch(e){}
})();
