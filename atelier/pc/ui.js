/* Habillage commun des pages de physique-chimie (Cours Miya) : images, rue d'accueil, vues rapprochées, fenêtres de progression, icônes.
   Chargé avant le moteur de la page. MIMG (images) et MPT (repères dans les images) viennent de pc_img.js. */
const PC=(()=>{
"use strict";
const U={};
/* chaque image intégrée devient une adresse courte, une seule fois */
function url(k){if(U[k])return U[k];const d=MIMG[k][2];try{const b=atob(d.slice(d.indexOf(",")+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);U[k]=URL.createObjectURL(new Blob([a],{type:"image/webp"}));}catch(e){U[k]=d;}return U[k];}
const pc=x=>(x*100).toFixed(2)+"%";
const R=document.documentElement,hero=()=>document.getElementById("hero");
const M=R.getAttribute("data-moment")==="soir"?"sr":"nl";

/* ---------- icônes ---------- */
const IC={
 pas:'<path d="M4 20h5v-5h5v-5h5V5"/>',retour:'<path d="M5 11a7.500 7.500 0 1 1 1 5M5 5v6h6"/>',question:'<path d="M9 9a3.200 3.200 0 1 1 4.600 2.900c-1 .5-1.600 1.200-1.600 2.300"/><circle class="f" cx="12" cy="18.200" r="1.500"/><circle cx="12" cy="12" r="10"/>',
 horloge:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.500l3.500 2"/>',suivant:'<path d="M5 12h13M12.500 6l6 6-6 6"/>',avant:'<path d="M19 12H6M11.500 6l-6 6 6 6"/>',bas:'<path d="M12 5v13M6 12.500l6 6 6-6"/>',
 cible:'<circle cx="12" cy="12" r="8"/><circle class="f" cx="12" cy="12" r="2.500"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>',un:'<path d="M9 7.500L12.500 5v14M9 19h7"/>',eclair:'<path class="f" d="M13.500 2 4.500 13.500h6L9.500 22l10-12.500h-6.500z"/>',
 flamme:'<path class="f" d="M12 2c1 4 6 6.500 6 12a6 6 0 0 1-12 0c0-2.500 1.200-4 2.300-5 .2 1.600.9 2.500 1.900 2.800C9.800 8 10.500 4.500 12 2z"/>',indice:'<path d="M9 18h6M10 21.500h4M8.500 15c-1.700-1.300-2.500-3-2.500-5a6 6 0 0 1 12 0c0 2-.8 3.700-2.500 5z"/>',
 calcul:'<rect x="5" y="2.500" width="14" height="19" rx="2"/><path d="M8.500 7h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16.500h.01M12 16.500h.01M15.500 16.500h.01"/>',coche:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',plume:'<path d="M4 20l4-1L19.500 7.500a2.100 2.100 0 0 0-3-3L5 16z"/>',coupe:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5.500H3.500c0 3 1.200 4.700 3.800 5M17 5.500h3.500c0 3-1.200 4.700-3.800 5M12 14v4M8 20.500h8"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
/* difficulté : une, deux ou trois fenêtres allumées, toujours avec le mot */
const niv=n=>`<span class="niv" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?"f":""}"></i>`).join("")}</span>`;

/* ---------- lieux de la rue, en fractions de l'image ---------- */
function zones(f){const a=MPT[M+f+"1"]||MPT[M+f+"0"],L=MPT["nl"+f+"1"]||MPT["nl"+f+"0"]||a,x1=a.x1a[0],x2=a.x1b[0],x3=a.x2a[0],x4=a.x2b[0],s=a.sep[1],h=a.h2[1],u=(s-a.z2[1])/1.7,g=a.x1a[1];
 return {z1:{r:[x1-.02,0,x2+.014,1],l:[(x1+x2)/2,g+(1-g)*(f==="l"?.52:.3)],c:[x1-.005,a.toit1[1]-.035,x2+.005,g+.02]},
  z2:{r:[x3-.014,h+.006,x4+.014,s],l:[(x3+x4)/2+.012,a.z2[1]-.9*u],c:[x3-.005,h-.01,x4+.005,s+.03]},
  z3:{r:[x3-.014,s,x4+.014,1],l:[(x3+x4)/2,g+(1-g)*(f==="l"?.52:.3)],c:[x3+.01,s-.01,x4-.01,g+.02]},
  z4:{r:[L.z4[0]-.1,0,L.z4[0]+.1,h+.006],l:[L.z4[0]-(f==="l"?.155:.2),h-(f==="l"?.085:.055)],c:[L.z4[0]-.075,h-(f==="l"?.2:.13),L.z4[0]+.075,h+(f==="l"?.03:.02)]}};}
/* la rue entre les deux bâtiments : là où se tient le Golem */
const rueC=f=>{const a=MPT[M+f+"1"]||MPT[M+f+"0"];return (a.x1b[0]+a.x2a[0])/2;};
function masque([x0,y0,x1,y1]){const g=`linear-gradient(90deg,transparent ${pc(x0)},#000 ${pc(x0+.018)},#000 ${pc(x1-.018)},transparent ${pc(x1)})`;return `clip-path:inset(${pc(y0)} 0 ${pc(1-y1)} 0);-webkit-mask-image:${g};mask-image:${g}`;}
let vus={};
/* o : { titre, lead, lieux:[{z:"z1"|["z2","z3"], t, ok, go}], golem, statut, actions } */
function rue(o){
 const fmt=f=>{const Z=zones(f),k=M+f,W=MIMG[k+"0"][0],H=MIMG[k+"0"][1];
  const li=o.lieux.map(l=>[].concat(l.z).map((z,i)=>({z,l,i}))).flat();
  return `<div class="im ${f}" style="aspect-ratio:${W}/${H}"><img src="${url(k+"0")}" alt="">`+
   li.filter(q=>q.l.ok).map(q=>`<img class="lum${vus[q.l.t]===false?" neuf":""}" src="${url(k+"1")}" alt="" style="${masque(Z[q.z].r)}">`).join("")+
   (o.golem?golem(f,W,H):"")+
   (f==="l"?li.filter(q=>q.i===0).map(q=>etiq(q.l,`style="left:${pc(q.l.rue?rueC(f):Z[q.z].l[0]-(o.golem&&q.z==="z1"?.045:0))};top:${pc(Z[q.l.rue?"z1":q.z].l[1])}"`)).join(""):"")+`</div>`;};
 /* étiquette d'un lieu : sur l'image, ou sous l'image sur téléphone */
 const etiq=(l,s)=>{const c=`class="lieu${l.ok?" ok":""}" ${s}`,t=`<i aria-hidden="true"></i><span>${l.t}</span>`;return l.go?`<button type="button" ${c} data-lieu="${o.lieux.indexOf(l)}">${t}</button>`:`<span ${c}>${t}</span>`;};
 hero().innerHTML=`<div class="wrap titre"><h1>${o.titre}</h1>${o.lead?`<p class="lead">${o.lead}</p>`:""}</div>
 <div class="rue">${fmt("l")}${fmt("p")}</div>
 ${o.statut||o.actions?`<div class="depart"><div class="wrap"><div class="sous">${o.lieux.map(l=>etiq(l,"")).join("")}</div>${o.statut?`<p>${o.statut}</p>`:""}${o.actions||""}</div></div>`:""}`;
 o.lieux.forEach(l=>vus[l.t]=!!l.ok);
 hero().querySelectorAll("[data-lieu]").forEach(b=>b.onclick=()=>o.lieux[+b.dataset.lieu].go());
 soin(hero());
}
function golem(f,W,H){const Z=zones(f),a=MPT[M+f+"1"]||MPT[M+f+"0"],w=(a.x1b[0]-a.x1a[0])/6.7*4.6*(f==="l"?.9:.98),x=(a.x1b[0]+a.x2a[0])/2,g=a.x1a[1]+.035,h=w*W/H;
 return `<div class="golem" aria-hidden="true" style="left:${pc(x-w/2)};top:${pc(g-h*MPT.golem.sol[1])};width:${pc(w)}">${["Mg","O","Na","Cl","Ar","C","tete"].map(k=>{const b=MPT["g"+k];return `<img src="${url("g"+k)}" alt="" style="left:${pc(b[0])};top:${pc(b[1])};width:${pc(b[2]-b[0])};height:${pc(b[3]-b[1])}">`;}).join("")}</div>`;}
/* vue rapprochée d'un ou deux lieux ; ar : largeur / hauteur du cadre (le même que dans le CSS) */
function crop(z,on,ar){if(z==="z4b")return `<span class="crop face" aria-hidden="true">${rueGolem(ar)}</span>`;const f="l",k=M+f+(on?"1":"0"),K=MIMG[k]?k:M+f+"1",W=MIMG[K][0],H=MIMG[K][1],C=[].concat(z).map(q=>zones(f)[q].c);
 let x0=Math.min(...C.map(c=>c[0])),y0=Math.min(...C.map(c=>c[1])),x1=Math.max(...C.map(c=>c[2])),y1=Math.max(...C.map(c=>c[3]));
 let w=(x1-x0)*W,h=(y1-y0)*H;if(w/h>ar){const n=h;h=w/ar;y0-=(h-n)/2/H;}else{const n=w;w=h*ar;x0-=(w-n)/2/W;}
 y0=Math.max(0,Math.min(y0,1-h/H));x0=Math.max(0,Math.min(x0,1-w/W));
 const im=(q,c)=>`<img src="${url(q)}" alt=""${c?` class="${c}"`:""} style="width:${pc(W/w)};left:${pc(-x0*W/w)};top:${pc(-y0*H/h)}">`;
 return `<span class="crop" aria-hidden="true">${on==="neuf"?im(M+f+"0")+im(K,"lum neuf"):im(K)}</span>`;}
/* le Golem en gros plan dans la rue (entrée du boss) */
function rueGolem(ar){const f="l",k=M+f+"1",W=MIMG[k][0],H=MIMG[k][1],a=MPT[k],cx=rueC(f),w=ar<1.2?.25:.34,h=w*W/ar/H,x0=cx-w/2,y0=Math.min(1-h,a.x1a[1]+.12-h);
 return `<span class="plan" style="aspect-ratio:${W}/${H};width:${pc(1/w)};left:${pc(-x0/w)};top:${pc(-y0/h)}"><img src="${url(k)}" alt="" style="inset:0;width:100%;height:100%">${golem(f,W,H)}</span>`;}
/* progression : une fenêtre par question ; g : groupes de listes d'états ("on", "cur" ou "") */
const fen=g=>`<span class="fen" aria-hidden="true">${g.map(l=>`<span>${l.map(c=>`<i class="${c}"></i>`).join("")}</span>`).join("")}</span>`;
/* accueil, bilan : la rue ; scene : bandeau réduit, place à l'activité */
const taille=fs=>{if(fs>=32)R.setAttribute("data-grand","");else R.removeAttribute("data-grand");};
function vue(n){R.setAttribute("data-vue",n);if(n!=="accueil"&&n!=="bilan")hero().innerHTML="";}
/* espaces insécables devant : ; ? ! » et après « : évite un signe seul en début de ligne */
function soin(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("pre,script,input,textarea")?2:1});let n;while((n=w.nextNode())){const t=n.data.replace(/ ([:;!?»])/g,"\u00a0$1").replace(/« /g,"«\u00a0");if(t!==n.data)n.data=t;}}
/* configurations : s en ambre, p en bleu, comme les appartements de l'immeuble ; le texte ne change pas */
const cfg=h=>String(h).replace(/([1-7])([spdf])<sup>(\d+)<\/sup>/g,(m,n,l)=>`<span class="tk ${l==="s"?"s":"p"}">${m}</span>`);
/* échantillons des éléments en fond de case : classes .e1 à .e18 */
function echantillons(){const s=document.createElement("style");let c="";for(let z=1;z<=18;z++)if(MIMG["el"+z])c+=`.e${z}{background-image:url(${url("el"+z)})!important}`;s.textContent=c;document.head.appendChild(s);}
return {url,ic,cfg,taille,niv,rue,crop,fen,vue,soin,zones,echantillons,M};
})();
