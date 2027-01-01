(function(){
"use strict";
const MAIL="fontes.moreira@gmail.com";
const STORE="memo-s5-tableau-v1";
const NS="http://www.w3.org/2000/svg";
let RM=false;try{RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
let instant=false,pending=[];
function clearPending(){const p=pending;pending=[];p.forEach(f=>{try{f();}catch(e){}});}
function later(fn,ms){if(instant){fn();return;}const id=setTimeout(fn,ms);pending.push(()=>{clearTimeout(id);fn();});}
function E(tag,a,p){const e=document.createElementNS(NS,tag);if(a)for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function TX(p,x,y,txt,o){o=o||{};const t=E("text",{x:x,y:y,"font-size":o.s||24,"text-anchor":o.a||"middle","font-weight":o.b?"bold":"normal",class:(o.c||"t-ink")+" mv"},p);t.textContent=txt;if(o.hide)t.style.opacity="0";return t;}
function op(el,v,d){el.classList.add("mv");el.style.transitionDelay=instant?"0ms":(d||0)+"ms";el.style.opacity=String(v);}
function anim(dur,fn,ez){if(instant){fn(1);return;}const t0=performance.now();let id,done=false;const f=t=>{const q=Math.min(1,(t-t0)/dur);fn(ez?ez(q):q);if(q<1)id=requestAnimationFrame(f);else done=true;};id=requestAnimationFrame(f);pending.push(()=>{cancelAnimationFrame(id);if(!done){done=true;fn(1);}});}
const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const SUBN="₀₁₂₃₄₅₆₇₈₉";
function tr(el,x,y){el.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+")");}

/* ================= SCÈNES ================= */
const SC=[];
/* ---------- outils propres à la séance 5 ---------- */
const bounce=p=>{const n=7.5625,d=2.75;if(p<1/d)return n*p*p;if(p<2/d){p-=1.5/d;return n*p*p+.75;}if(p<2.5/d){p-=2.25/d;return n*p*p+.9375;}p-=2.625/d;return n*p*p+.984375;};
function defs(svg,id){const d=E("defs",{},svg);const f=E("filter",{id:id,x:"-80%",y:"-80%",width:"260%",height:"260%"},d);
 E("feGaussianBlur",{stdDeviation:"4",result:"b"},f);const m=E("feMerge",{},f);E("feMergeNode",{in:"b"},m);E("feMergeNode",{in:"SourceGraphic"},m);
 const g=E("radialGradient",{id:id+"e",cx:".36",cy:".32",r:".75"},d);[["0","#ffffff"],[".16","#c4f6ff"],[".42","#35c8ff"],[".8","#0b55dd"],["1","#08358f"]].forEach(([o,c])=>E("stop",{offset:o,"stop-color":c},g));
 const v=E("linearGradient",{id:id+"v",x1:"0",y1:"0",x2:"0",y2:"1"},d);E("stop",{offset:".35","stop-color":"#020b20","stop-opacity":"0"},v);E("stop",{offset:"1","stop-color":"#020b20","stop-opacity":".82"},v);return d;}
/* image posée dans la scène (masquée en contraste renforcé, où les formes plates « flat » la remplacent) */
function IM(p,k,x,y,w,h){const a=MIMG[k],e=E("image",{x,y,width:w,height:h||(w*a[1]/a[0]).toFixed(1),class:"photo",preserveAspectRatio:"xMidYMid slice"},p);e.setAttribute("href",PC.url(k));return e;}
function etoiles(svg,w,h){const g=E("g",{class:"photo",fill:"#cfe0ff"},svg);for(let i=0;i<34;i++)E("circle",{cx:(i*137.5)%w,cy:(i*i*7.3+i*41)%h,r:.5+(i%4)*.35,opacity:(.35+(i%5)*.12).toFixed(2)},g);}
/* case de la façade : vitrine vide, puis échantillon de l'élément quand on l'a trouvé */
const clip=(p,w)=>{const id="cp"+w,v=p.ownerSVGElement||p;if(!v.querySelector("#"+id)){const c=E("clipPath",{id},v.querySelector("defs"));E("rect",{x:0,y:0,width:w,height:w,rx:6},c);}return `url(#${id})`;};
function tile(p,x,y,w,z,sym,gl){const g=E("g",{},p);tr(g,x,y);const inner=E("g",{},g);E("rect",{x:0,y:0,width:w,height:w,rx:6,class:"niche"},inner);
 g.ph=E("g",{"clip-path":clip(p,w)},inner);IM(g.ph,"el"+z,0,0,w,w);E("rect",{x:0,y:0,width:w,height:w,fill:`url(#${gl}v)`,class:"photo"},g.ph);
 E("rect",{x:0,y:0,width:w,height:w,rx:6,class:"cadrv"},inner);
 g.t=E("text",{x:w/2,y:w-(w>42?6.5:5.5),"font-size":w>42?21:19,"text-anchor":"middle",class:"sy"},inner);g.sym=ELS[z].s;g.inner=inner;g.w=w;g.set=t=>{g.t.textContent=t;const on=t===g.sym;g.ph.style.display=on?"":"none";g.t.setAttribute("y",on?w-(w>42?6.5:5.5):w/2+8);};g.set(sym);return g;}
function flipTo(t,txt,dur){if(instant){t.set(txt);t.inner.removeAttribute("transform");return;}let swapped=false;
 anim(dur||500,p=>{const s=Math.max(.02,Math.abs(1-2*p));t.inner.setAttribute("transform",`translate(${(t.w/2*(1-s)).toFixed(1)} 0) scale(${s.toFixed(3)} 1)`);if(p>=.5&&!swapped){swapped=true;t.set(txt);}if(p>=1)t.inner.removeAttribute("transform");});}

/* la façade : mur, tube au néon, numéros des colonnes et des périodes, vitrines vides */
function facade(svg,X,Y,w){const x0=X(0)-26,x1=X(7)+w+8,y0=Y(1)-30,y1=Y(3)+w+8;
 E("rect",{x:Math.max(2,x0),y:y0,width:x1-Math.max(2,x0),height:y1-y0,rx:8,fill:"#142a55",class:"photo"},svg);
 const a=X(0)-4,t=Y(1)-4,m=Y(2)-4,z=Y(3)+w+4,d=X(7)+w+4;E("path",{d:`M${a} ${t}H${X(0)+w+4}V${m}H${X(7)-4}V${t}H${d}V${z}H${a}Z`,class:"tub"},svg);
 COLS.forEach((n,ci)=>TX(svg,X(ci)+w/2,Y(1)-9,String(n),{s:18,b:1,c:"t-muted"}));[1,2,3].forEach(p=>TX(svg,X(0)-16,Y(p)+w/2+7,String(p),{s:18,b:1,c:"t-muted"}));
 for(let p=1;p<=3;p++)for(let ci=0;ci<8;ci++)if(zAt(p,ci))E("rect",{x:X(ci),y:Y(p),width:w,height:w,rx:6,class:"niche"},svg);}

/* ---------- Notion 1 : l'immeuble des électrons ---------- */
SC.push({title:"Notion 1 · L'immeuble des électrons",vb:"0 0 420 480",
 caps:["Voici l'<b>immeuble des électrons</b>. Chaque <b>étage</b> est une couche (n = 1, 2, 3). Chaque <b>appartement</b> est une sous-couche : un appartement <b>s</b> a 2 places, un appartement <b>p</b> en a 6. Le soufre a 16 électrons à loger.",
  "Règle n° 1 : on remplit <b>du bas vers le haut</b>. D'abord 1s, puis 2s. Quand un appartement est plein, il reçoit le tampon <b>PLEIN</b>.",
  "Ensuite 2p : <b>6 places, pas une de plus</b>. On en est à 10 électrons.",
  "Étage 3 : 3s d'abord (2 électrons), puis 3p reçoit les 4 derniers. Configuration du soufre : <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>4</sup></b>.",
  "Piège n° 1, avec le magnésium (Z = 12) : écrire <b>2p<sup>8</sup></b>. Impossible : 2p n'a que 6 places ! Les 2 électrons en trop montent en 3s : <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup></b>.",
  "Piège n° 2, avec le chlore (Z = 17) : <b>sauter 3s</b> et écrire 3p<sup>7</sup>. Interdit ! 3s se remplit <b>avant</b> 3p : <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>5</sup></b>.",
  "Deux vérifications à chaque fois : la somme des exposants vaut Z, et aucun appartement ne déborde ni n'est sauté. Le dernier étage occupé est la <b>couche de valence</b> : pour le soufre, 3s<sup>2</sup> 3p<sup>4</sup>, soit <b>6 électrons de valence</b>."],
 q:{stem:"Configuration électronique de l'aluminium (Z = 13)&nbsp;:",opts:["1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3p<sup>3</sup>","1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>9</sup>","1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup>","1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>3</sup>"],a:2,
  why:"2 + 2 + 6 + 2 + 1 = 13, sans débordement ni appartement sauté : <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup></b>. 3p<sup>3</sup> saute 3s ; 2p<sup>9</sup> et 3s<sup>3</sup> débordent."},
 build(svg){const g={};this.g=g;defs(svg,"gl1");IM(svg,"imm",0,0,420,480);
  /* les places, lues dans les repères de l'image */
  const im=MPT.imm,pt=j=>[im["s"+j][0]*420,im["s"+j][1]*480];let j=0;const S=CAPS.map(c=>{const a=[];for(let i=0;i<c;i++)a.push(pt(j++));return {y:a[0][1]-3,xs:a.map(q=>q[0])};});g.S=S;
  const fl=E("g",{class:"flat"},svg),yb=[im.b0,im.b1,im.b2].map(b=>b[1]*480);E("rect",{x:68,y:140,width:325,height:yb[0]-140},fl);yb.slice(1).forEach(y=>E("line",{x1:68,y1:y,x2:393,y2:y},fl));E("line",{x1:190,y1:140,x2:190,y2:yb[0]},fl);S.forEach(s=>s.xs.forEach(x=>E("circle",{cx:x,cy:s.y,r:11},fl)));
  g.hl3=E("rect",{x:66,y:141,width:329,height:yb[2]-140,rx:5,class:"zonehl"},svg);g.hl3.style.opacity="0";
  [["n = 1",yb[0]-38],["n = 2",yb[1]-38],["n = 3",yb[2]-38]].forEach(([t,y])=>{const q=E("g",{},svg);tr(q,2,y);E("rect",{x:0,y:-20,width:61,height:29,rx:5,class:"plq"},q);E("text",{x:30.5,y:1,"font-size":18,"text-anchor":"middle",class:"plt"},q).textContent=t;});
  SUBS.forEach((l,i)=>{const p=i===2||i===4,q=E("g",{},svg);tr(q,p?197:78,yb[i===0?0:i<3?1:2]-15);E("rect",{x:0,y:0,width:38,height:27,rx:5,class:"plq "+(p?"p":"s")},q);E("text",{x:19,y:20,"font-size":19,"text-anchor":"middle",class:"plt"},q).textContent=l;});
  g.ok=S.map((s,i)=>{const p=i===2||i===4,q=E("g",{class:"mv"},svg),y=yb[i===0?0:i<3?1:2]-2;E("circle",{cx:p?370:172,cy:y,r:12.5,fill:"#0d4a24",stroke:"#8ff0ad","stroke-width":2},q);E("path",{d:`M${(p?370:172)-6} ${y} l4.500 5 l8 -9.500`,fill:"none",stroke:"#fff","stroke-width":3.2,"stroke-linecap":"round","stroke-linejoin":"round"},q);q.style.opacity="0";return q;});
  const qx=(S[3].xs[0]+S[3].xs[1])/2;g.q=E("g",{},svg);g.q.style.opacity="0";E("rect",{x:qx-38,y:S[3].y-19,width:76,height:38,rx:19,class:"qring"},g.q);TX(g.q,qx,S[3].y+8,"?",{s:23,b:1,c:"t-ko"});
  g.el=[];for(let i=0;i<18;i++){const c=E("circle",{cx:0,cy:-30,r:11.5,fill:"url(#gl1e)",stroke:"#d6f7ff","stroke-width":1,filter:"url(#gl1)"},svg);c.style.opacity="0";g.el.push(c);}
  g.red=[0,1].map(()=>{const c=E("circle",{cx:0,cy:-30,r:11.5,class:"elr"},svg);c.style.opacity="0";return c;});
  g.stamp=S.map(s=>{const w=s.xs.length===2?80:124,cx=(s.xs[0]+s.xs[s.xs.length-1])/2,st=E("g",{},svg);
   E("rect",{x:-w/2,y:-17,width:w,height:34,rx:5,class:"stampr"},st);TX(st,0,7,"PLEIN",{s:19,b:1,c:"stampt"});st.style.opacity="0";st._x=cx;st._y=s.y;return st;});
  /* enseigne sur le toit */
  E("path",{d:"M70 100V122M350 100V122",stroke:"#48dcff","stroke-width":4},svg);E("rect",{x:6,y:5,width:408,height:97,rx:9,class:"sgn"},svg);
  g.card=TX(svg,18,30,"",{s:19,b:1,a:"start"});g.cnt=TX(svg,402,30,"",{s:20,b:1,a:"end",c:"t-pc"});
  g.cfg=TX(svg,210,62,"",{s:24,b:1,c:"t-pc"});g.warn=TX(svg,210,91,"",{s:18,b:1,c:"t-ko"});
  g.cur=[0,0,0,0,0];
 },
 slam(i){const st=this.g.stamp[i],ok=this.g.ok[i];if(instant){st.style.opacity="0";op(ok,1);return;}
  st.style.opacity="1";anim(320,p=>{const s=1.9-.9*p;st.setAttribute("transform",`translate(${st._x} ${st._y}) rotate(-9) scale(${s.toFixed(3)})`);st.style.opacity=String(Math.min(1,p*1.5));});
  later(()=>{st.style.opacity="0";op(ok,1);},1100);},
 setCnt(cnt,animate){const g=this.g,S=g.S,OFF=[0,2,4,10,12],was=g.cur;let d=0;const lastAt=[-1,-1,-1,-1,-1];
  for(let i=0;i<5;i++)for(let j=0;j<CAPS[i];j++){const e=g.el[OFF[i]+j],on=j<cnt[i],x=S[i].xs[j],y=S[i].y;
   if(on&&j>=was[i]&&animate&&!instant){e.setAttribute("cx",x);e.setAttribute("cy",-20);e.style.opacity="1";const dl=d;d+=170;lastAt[i]=dl+560;
    later(()=>anim(560,p=>e.setAttribute("cy",(-20+(y+20)*bounce(p)).toFixed(1))),dl);}
   else{e.setAttribute("cx",x);e.setAttribute("cy",y);e.style.opacity=on?"1":"0";}}
  for(let i=0;i<5;i++){const full=cnt[i]===CAPS[i];
   if(full&&lastAt[i]>=0)later(()=>this.slam(i),lastAt[i]);
   else{g.stamp[i].style.opacity="0";op(g.ok[i],full?1:0);}}
  g.cur=cnt.slice();return d;},
 render(k){const g=this.g,D=d=>instant?0:d,sum=a=>a.reduce((x,y)=>x+y,0);
  const st=[{c:"Soufre S · Z = 16",n:[0,0,0,0,0],z:16},{c:"Soufre S · Z = 16",n:[2,2,0,0,0],z:16},{c:"Soufre S · Z = 16",n:[2,2,6,0,0],z:16},
   {c:"Soufre S · Z = 16",n:[2,2,6,2,4],z:16},{c:"Magnésium Mg · Z = 12",n:[2,2,6,0,0],z:12},{c:"Chlore Cl · Z = 17",n:[2,2,6,0,6],z:17},{c:"Soufre S · Z = 16",n:[2,2,6,2,4],z:16}][k];
  g.card.textContent=st.c;g.warn.textContent="";g.warn.setAttribute("class","t-ko mv");op(g.hl3,k===6?1:0);op(g.q,0);
  g.red.forEach(r=>r.style.opacity="0");g.cfg.setAttribute("class","t-pc mv");
  if(k<=3||k===6){const d=this.setCnt(st.n,true);g.cnt.textContent=sum(st.n)+" / "+st.z;
   g.cfg.textContent=["","1s² 2s²","1s² 2s² 2p⁶","1s² 2s² 2p⁶ 3s² 3p⁴","","","1s² 2s² 2p⁶ 3s² 3p⁴ ✓"][k];
   if(k===6){g.cfg.setAttribute("class","t-ok mv");g.warn.setAttribute("class","t-ok mv");g.warn.textContent="valence : 3s² 3p⁴ → 6 électrons";}
   return;}
  /* pièges : état faux, puis correction */
  const trap=k===4?{wrong:"1s² 2s² 2p⁸ ✗",fix:"1s² 2s² 2p⁶ 3s² ✓",warn:"2p n'a que 6 places !",reds:[[404,0,2],[404,-30,2]],end:[2,2,6,2,0]}
   :{wrong:"1s² 2s² 2p⁶ 3p⁷ ✗",fix:"1s² 2s² 2p⁶ 3s² 3p⁵ ✓",warn:"3s a été sauté !",reds:[[404,0,4]],end:[2,2,6,2,5]};
  g.cnt.textContent=st.z+" / "+st.z;
  if(instant){this.setCnt(trap.end,false);g.cfg.textContent=trap.fix;g.cfg.setAttribute("class","t-ok mv");return;}
  this.setCnt(st.n,false);g.cfg.textContent=trap.wrong;g.cfg.setAttribute("class","t-ko mv");g.warn.textContent=trap.warn;
  if(k===5)op(g.q,1);
  trap.reds.forEach(([x,dy,f],i)=>{const r=g.red[i],y=g.S[f].y+dy;r.setAttribute("cx",x);r.setAttribute("cy",y);later(()=>{r.style.opacity="1";},300+i*200);});
  const A=g.S[3],B=g.S[2].y,C=g.S[4];const movers=k===4?[[g.red[0],404,B,A.xs[0],A.y],[g.red[1],404,B-30,A.xs[1],A.y]]:[[g.red[0],404,C.y,A.xs[0],A.y],[g.el[17],C.xs[5],C.y,A.xs[1],A.y]];
  later(()=>{movers.forEach(([e,x0,y0,x1,y1],i)=>later(()=>anim(700,p=>{e.setAttribute("cx",(x0+(x1-x0)*ease(p)).toFixed(1));e.setAttribute("cy",(y0+(y1-y0)*ease(p)-50*Math.sin(Math.PI*p)).toFixed(1));}),i*250));},1700);
  later(()=>{g.red.forEach(r=>r.style.opacity="0");this.setCnt(trap.end,false);g.cfg.textContent=trap.fix;g.cfg.setAttribute("class","t-ok mv");g.warn.textContent="";op(g.q,0);},2800);
 }
});

/* ---------- Notion 2 : du code à la case ---------- */
SC.push({title:"Notion 2 · Du code à la case",vb:"0 0 420 380",
 caps:["Le soufre : <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>4</sup></b>. Où le ranger dans le tableau périodique&nbsp;? Il faut trouver sa <b>ligne</b> et sa <b>colonne</b>.",
  "La <b>ligne</b>, ou période : c'est le numéro n de la <b>dernière couche</b> occupée. Ici n = 3 : le soufre est dans la <b>3<sup>e</sup> période</b>.",
  "La <b>case</b> dans la ligne : on compte les <b>électrons de valence</b>, ceux de la dernière couche : 3s<sup>2</sup> 3p<sup>4</sup> → 2 + 4 = <b>6</b>. Le soufre est la 6<sup>e</sup> case de sa ligne : la <b>colonne 16</b>.",
  "Verrouillé : le soufre S prend sa place, période 3, colonne 16.",
  "Même méthode pour les 18 premiers éléments… et le tableau se construit tout seul ! Une exception à retenir : l'<b>hélium</b> (1s<sup>2</sup>) va en <b>colonne 18</b>, avec les gaz nobles, car sa couche est pleine.",
  "Bonus : les colonnes 1 et 2 forment le <b>bloc s</b> (la configuration finit par s), les colonnes 13 à 18 le <b>bloc p</b> (elle finit par p). L'hélium est un élément du bloc s rangé en colonne 18."],
 q:{stem:"L'azote a pour configuration 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>3</sup>. Il se trouve&nbsp;:",opts:["en période 3, colonne 15","en période 2, colonne 15","en période 2, colonne 13","en période 3, colonne 13"],a:1,
  why:"Dernière couche n = 2 → <b>période 2</b>. Électrons de valence : 2s<sup>2</sup> 2p<sup>3</sup> → 5 → 5<sup>e</sup> case → <b>colonne 15</b>. La période 3, colonne 15, c'est le phosphore, juste en dessous."},
 build(svg){const g={};this.g=g;defs(svg,"gl2");etoiles(svg,420,130);const X=ci=>30+48*ci,Y=p=>156+50*(p-1);g.X=X;g.Y=Y;
  g.cfg=E("text",{x:210,y:42,"font-size":24,"text-anchor":"middle","font-weight":"bold",class:"t-ink"},svg);
  g.ta=E("tspan",{},g.cfg);g.ta.textContent="1s² 2s² 2p⁶ ";g.tb=E("tspan",{},g.cfg);g.tb.textContent="3s² 3p⁴";
  g.b1=TX(svg,210,82,"",{s:19,b:1,c:"t-hl"});g.b2=TX(svg,210,110,"",{s:19,b:1,c:"t-hl"});
  facade(svg,X,Y,46);
  g.blk=E("g",{},svg);g.blk.style.opacity="0";
  E("path",{d:`M${X(0)-4} ${Y(1)-4}H${X(0)+50}V${Y(2)-4}H${X(2)-3}V${Y(3)+50}H${X(0)-4}Z`,class:"blks"},g.blk);E("rect",{x:X(2)+1,y:Y(2)-4,width:289,height:104,class:"blkp"},g.blk);
  TX(g.blk,X(0)+47,338,"bloc s",{s:20,b:1,c:"t-hl"});TX(g.blk,X(2)+143,338,"bloc p",{s:20,b:1,c:"t-pc"});
  g.row3=E("rect",{x:X(0)-5,y:Y(3)-5,width:392,height:56,rx:9,class:"rowhl"},svg);g.row3.style.opacity="0";
  g.scan=E("rect",{x:X(0),y:Y(3)-2,width:10,height:50,rx:4,class:"scanbar",filter:"url(#gl2)"},svg);g.scan.style.opacity="0";
  g.num=[0,1,2,3,4,5].map(i=>TX(svg,X(i)+23,Y(3)+32,String(i+1),{s:22,b:1,c:"t-hl",hide:1}));
  g.dot=[0,1,2,3,4,5].map(()=>{const c=E("circle",{cx:300,cy:36,r:8,fill:"url(#gl2e)",stroke:"#d6f7ff",filter:"url(#gl2)"},svg);c.style.opacity="0";return c;});
  g.tiles=[null];for(let z=1;z<=18;z++){const t=tile(svg,X(colIdx(ELS[z].c)),Y(ELS[z].p),46,z,ELS[z].s,"gl2");t.style.opacity="0";g.tiles.push(t);}
  g.flash=E("rect",{x:0,y:0,width:46,height:46,rx:6,class:"flash"},svg);g.flash.style.opacity="0";
  svg.appendChild(g.blk);g.he=E("g",{},svg);g.he.style.opacity="0";TX(g.he,176,82,"He : 1s², couche pleine",{s:19,b:1,c:"t-hl"});TX(g.he,176,110,"→ colonne 18 (gaz nobles)",{s:19,b:1,c:"t-hl"});
  E("rect",{x:X(7)-6,y:Y(1)-6,width:58,height:58,rx:10,class:"rowhl"},g.he);
 },
 render(k){const g=this.g,X=g.X,Y=g.Y,D=d=>instant?0:d;
  g.tb.setAttribute("class",k>=1&&k<=3?"t-hl":"");
  g.b1.textContent=k>=1&&k<=3?"dernière couche : n = 3 → période 3":"";
  g.b2.textContent=k>=2&&k<=3?"valence : 2 + 4 = 6 → colonne 16":"";
  op(g.row3,k>=1&&k<=3?1:0);op(g.blk,k===5?1:0);op(g.he,k===4?1:0,k===4?D(2800):0);
  g.num.forEach((t,i)=>op(t,k===2?1:0,k===2?D(700+i*450):0));
  g.scan.style.opacity="0";
  if(k===1&&!instant){later(()=>{g.scan.style.opacity="1";anim(1300,p=>g.scan.setAttribute("x",(X(0)+p*(X(7)+36-X(0))).toFixed(1)));},300);later(()=>{g.scan.style.opacity="0";},1700);}
  g.dot.forEach((c,i)=>{c.style.opacity="0";if(k===2&&!instant)later(()=>{c.style.opacity="1";const x0=262+i*12,y0=34,x1=X(i)+23,y1=Y(3)+23;
   anim(430,p=>{c.setAttribute("cx",(x0+(x1-x0)*p).toFixed(1));c.setAttribute("cy",(y0+(y1-y0)*p-70*Math.sin(Math.PI*p)).toFixed(1));});later(()=>{c.style.opacity="0";},450);},300+i*450);});
  for(let z=1;z<=18;z++){const t=g.tiles[z],tx=X(colIdx(ELS[z].c)),ty=Y(ELS[z].p),vis=(z===16&&k>=3)||k>=4;
   if(z===16&&k===3&&!instant){tr(t,210,20);t.style.opacity="1";anim(900,p=>tr(t,210+(tx-210)*ease(p),20+(ty-20)*ease(p)));
    later(()=>{const f=g.flash;tr(f,tx,ty);f.style.opacity="1";anim(700,p=>{f.style.opacity=String(1-p);});},900);}
   else if(z!==16&&k===4&&!instant){const n=z<16?z:z-1;t.style.opacity="0";tr(t,tx,ty-110);
    later(()=>{t.style.opacity="1";anim(460,p=>tr(t,tx,ty-110+110*bounce(p)));},200+n*130);}
   else{tr(t,tx,ty);t.style.opacity=vis?"1":"0";}}
 }
});

/* ---------- Notion 3 : les familles ---------- */
SC.push({title:"Notion 3 · Les familles",vb:"0 0 420 478",
 caps:["Une <b>colonne</b> = une <b>famille</b> : même nombre d'électrons de valence, mêmes propriétés chimiques. Colonne 1 : 1 électron de valence. Le lithium Li et le sodium Na sont des <b>alcalins</b>. Attention : l'hydrogène H est en colonne 1, mais ce n'est <b>pas</b> un alcalin.",
  "Propriété des alcalins : ils réagissent <b>violemment avec l'eau</b> ! Le sodium file à la surface, l'eau bouillonne (il se dégage du dihydrogène) et ça peut exploser. Avec un indicateur coloré, l'eau devient rose. Expérience réservée au laboratoire, par un professionnel.",
  "Colonne 17 : <b>7 électrons de valence</b>, il en manque un pour remplir la couche. Ce sont les <b>halogènes</b> : fluor, chlore… Ils vont par deux : F<sub>2</sub>, Cl<sub>2</sub>. Le dichlore est un gaz jaune-vert, toxique.",
  "Colonne 18 : la couche externe est <b>pleine</b> (2 électrons pour He, 8 pour Ne et Ar). Ce sont les <b>gaz nobles</b> : très stables, ils ne réagissent presque avec rien. Le néon brille en rouge-orangé dans les enseignes lumineuses.",
  "À retenir : une famille, c'est une <b>colonne</b>, pas une ligne. Le lithium (alcalin) et le néon (gaz noble) sont dans la même période, mais pas dans la même famille."],
 q:{stem:"Le lithium (1s<sup>2</sup> 2s<sup>1</sup>) et le sodium (1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>1</sup>) sont dans la même famille, car&nbsp;:",opts:["ils ont le même nombre d'électrons de valence : 1","ils sont dans la même période","ils ont le même nombre d'électrons","ils ont la même configuration électronique"],a:0,
  why:"Même nombre d'électrons de valence (1) → même <b>colonne</b> → même famille : les alcalins. Ils ne sont pas dans la même période (2 et 3) et n'ont ni le même nombre d'électrons ni la même configuration."},
 build(svg){const g={};this.g=g;defs(svg,"gl3");etoiles(svg,420,478);const X=ci=>42+46*ci,Y=p=>34+46*(p-1);g.X=X;g.Y=Y;
  facade(svg,X,Y,40);
  for(let z=1;z<=18;z++)tile(svg,X(colIdx(ELS[z].c)),Y(ELS[z].p),40,z,ELS[z].s,"gl3");
  g.col=E("rect",{x:0,y:0,width:48,height:0,rx:8,class:"colhl"},svg);g.col.style.opacity="0";
  g.hx=E("line",{x1:X(0)+4,y1:Y(1)+36,x2:X(0)+36,y2:Y(1)+4,class:"strike"},svg);g.hx.style.opacity="0";
  g.rowbad=E("rect",{x:X(0)-4,y:Y(2)-4,width:370,height:48,rx:8,class:"rowbad"},svg);g.rowbad.style.opacity="0";
  g.colok=E("rect",{x:X(7)-4,y:Y(1)-4,width:48,height:140,rx:8,class:"colok"},svg);g.colok.style.opacity="0";
  g.l1=TX(svg,210,206,"",{s:20,b:1,c:"t-hl"});g.l2=TX(svg,210,232,"",{s:18,b:1});
  const cadre=(id,x,y,w,h)=>{const c=E("clipPath",{id},svg.querySelector("defs"));E("rect",{x,y,width:w,height:h,rx:10},c);return `url(#${id})`;};
  /* le sodium et l'eau : deux images du même bécher, avant et après */
  g.B=E("g",{},svg);g.B.style.opacity="0";const P=MPT.bec0,bx=q=>4+412*P[q][0],by=q=>250+220*P[q][1];g.P={x0:bx("t"),y0:by("t")-10,xg:bx("g")+26,xd:bx("d")-26,xc:bx("s"),ys:by("s")-4,yf:by("f")};
  const gb=E("g",{"clip-path":cadre("c3b",4,250,412,220)},g.B);IM(gb,"be0",4,250,412,220);g.pink=IM(gb,"be1",4,250,412,220);g.pink.style.opacity="0";
  const fb=E("g",{class:"flat"},g.B);E("path",{d:`M${bx("g")} ${by("h")} V${by("f")} H${bx("d")} V${by("h")} M${bx("g")} ${by("s")} H${bx("d")}`},fb);
  E("rect",{x:4,y:250,width:412,height:220,rx:10,class:"cadrv"},g.B);
  g.halo=E("ellipse",{cx:0,cy:0,rx:46,ry:18,fill:"#ffb04a",opacity:"0",filter:"url(#gl3)"},g.B);
  g.bub=[];for(let i=0;i<14;i++){const c=E("circle",{cx:0,cy:0,r:3+i%3,class:"bub"},g.B);c.style.opacity="0";g.bub.push(c);}
  g.pel=E("g",{},g.B);IM(g.pel,"pas",-17,-13,34);E("ellipse",{rx:14,ry:9,class:"flat"},g.pel);tr(g.pel,g.P.x0,g.P.y0);
  g.nal=TX(g.B,g.P.x0,g.P.y0-22,"Na",{s:20,b:1});
  g.burst=E("g",{},g.B);g.burst.style.opacity="0";
  const rays=(n,a0,r0,r1)=>Array.from({length:n*2},(_,i)=>{const a=a0+i*Math.PI/n,r=i%2?r0:r1*(1-.18*((i*7)%3)/2);return (r*Math.cos(a)).toFixed(1)+","+(r*Math.sin(a)).toFixed(1);}).join(" ");
  E("polygon",{points:rays(11,.1,24,62),fill:"#ff8a2a",filter:"url(#gl3)"},g.burst);E("polygon",{points:rays(9,.3,15,42),fill:"#ffd75e"},g.burst);E("circle",{r:15,fill:"#fffbe6"},g.burst);
  g.bt=E("g",{class:"mv"},g.B);g.bt.style.opacity="0";E("rect",{x:112,y:258,width:196,height:40,rx:8,class:"sgn"},g.bt);TX(g.bt,210,287,"PSCHHH !",{s:26,b:1,c:"t-hl"});
  /* le dichlore */
  g.C=E("g",{},svg);g.C.style.opacity="0";const gc=E("g",{"clip-path":cadre("c3c",8,250,150,172)},g.C);IM(gc,"cl2",8,250,150,172);E("rect",{x:8,y:250,width:150,height:172,rx:10,class:"cadrv"},g.C);
  const gr=E("radialGradient",{id:"gl3c",cx:".36",cy:".32",r:".8"},svg.querySelector("defs"));[["0","#f4ffd0"],[".45","#b9dc4a"],["1","#5d8a1c"]].forEach(([o,c])=>E("stop",{offset:o,"stop-color":c},gr));
  g.at=[0,1].map(i=>{const a=E("g",{},g.C);E("circle",{cx:0,cy:0,r:30,fill:"url(#gl3c)",stroke:"#eaffb0","stroke-width":1.500},a);const t=TX(a,0,8,"Cl",{s:22,b:1,c:"plt"});t.classList.remove("mv");
   for(let j=0;j<7;j++){const an=(i?0:180)+(-135+j*45);const r=39;E("circle",{cx:(r*Math.cos(an*Math.PI/180)).toFixed(1),cy:(r*Math.sin(an*Math.PI/180)).toFixed(1),r:4.5,fill:"url(#gl3e)",stroke:"#d6f7ff","stroke-width":.8},a);}return a;});
  g.bondl=E("line",{x1:273,y1:336,x2:307,y2:336,class:"bond"},g.C);g.bondl.style.opacity="0";
  g.cl2=TX(g.C,210,454,"Cl₂ : deux atomes de chlore liés",{s:19,b:1,c:"t-pc",hide:1});
  /* l'enseigne au néon, l'ampoule et le ballon */
  g.N=E("g",{},svg);g.N.style.opacity="0";const gn=E("g",{"clip-path":cadre("c3n",60,246,300,143)},g.N);IM(gn,"ne0",60,246,300,143);g.neon=E("g",{},gn);IM(g.neon,"ne1",60,246,300,143);
  const fn=E("g",{class:"flat"},g.N);E("rect",{x:60,y:246,width:300,height:143,rx:10},fn);TX(fn,210,338,"NÉON",{s:58,b:1,c:"t-hl"}).classList.add("plein");
  [["lam",44,["argon :","ampoules"]],["bal",228,["hélium :","ballons"]]].forEach(([k,x,t])=>{const c=E("g",{"clip-path":cadre("c3"+k,x,399,68,68)},g.N);IM(c,k,x,399,68,68);E("rect",{x,y:399,width:68,height:68,rx:10,class:"cadrv"},g.N);t.forEach((u,i)=>TX(g.N,x+78,427+i*24,u,{s:18,b:!i,a:"start"}));});
  /* règle */
  g.R=E("g",{},svg);g.R.style.opacity="0";E("rect",{x:8,y:258,width:404,height:150,rx:10,class:"sgn"},g.R);
  TX(g.R,210,300,"✗ même ligne ≠ même famille",{s:20,b:1,c:"t-ko"});TX(g.R,210,342,"✓ même colonne = même famille",{s:20,b:1,c:"t-ok"});
  TX(g.R,210,384,"= même nombre d'électrons de valence",{s:18,b:1});
 },
 setCol(ci,p0){const g=this.g;g.col.setAttribute("x",g.X(ci)-4);g.col.setAttribute("y",g.Y(p0)-4);g.col.setAttribute("height",48+46*(3-p0));},
 render(k){const g=this.g,D=d=>instant?0:d;
  if(k<=1){this.setCol(0,1);}else if(k===2){this.setCol(6,2);}else if(k===3){this.setCol(7,1);}
  op(g.col,k<=3?1:0);op(g.hx,k<=1?1:0);op(g.rowbad,k===4?1:0);op(g.colok,k===4?1:0,D(k===4?600:0));
  g.l1.textContent=["colonne 1 : 1 électron de valence","les alcalins et l'eau","colonne 17 : les halogènes","colonne 18 : les gaz nobles","famille = colonne"][k];
  g.l2.textContent=["H : pas un alcalin · Li, Na : alcalins","","7 électrons de valence","couche externe pleine → très stables",""][k];
  g.l2.setAttribute("class",(k===0?"t-ko":"t-ink")+" mv");
  op(g.B,k<=1?1:0);op(g.C,k===2?1:0);op(g.N,k===3?1:0);op(g.R,k===4?1:0);
  /* sodium */
  const P=g.P;g.burst.style.opacity="0";g.halo.setAttribute("opacity","0");op(g.bt,0);g.bub.forEach(b=>b.style.opacity="0");
  if(k===0){tr(g.pel,P.x0,P.y0);g.pink.style.opacity="0";op(g.nal,1);}
  if(k===1){op(g.nal,0);const am=(P.xd-P.xg)/2,xf=P.xc+am*.8;
   if(instant){tr(g.pel,xf,P.ys);g.pink.style.opacity="1";}
   else{g.pink.style.opacity="0";tr(g.pel,P.x0,P.y0);
    anim(800,p=>tr(g.pel,P.x0+(P.xc-P.x0)*p,P.y0+(P.ys-P.y0)*p-130*Math.sin(Math.PI*p)));
    later(()=>anim(2400,p=>{const x=P.xc+am*Math.sin(p*Math.PI*4.295)*(.55+.45*p);tr(g.pel,x,P.ys+1.5*Math.sin(p*60));g.pink.style.opacity=String(Math.min(1,p*1.1));
     g.halo.setAttribute("cx",x.toFixed(1));g.halo.setAttribute("cy",P.ys.toFixed(1));g.halo.setAttribute("opacity",(.5*p).toFixed(2));
     g.bub.forEach((b,i)=>{const ph=(p*4+i/14)%1;b.setAttribute("cx",(x+((i*29)%46-23)*(.5+ph)).toFixed(1));b.setAttribute("cy",(P.ys-4-ph*(18+(i*13)%22)).toFixed(1));b.style.opacity=String(p<.98?(1-ph):0);});}),850);
    later(()=>{const b=g.burst;g.halo.setAttribute("opacity","0");b.style.opacity="1";anim(500,p=>{b.setAttribute("transform",`translate(${xf.toFixed(1)} ${P.ys.toFixed(1)}) rotate(${(-20+20*p).toFixed(1)}) scale(${(.2+1.1*p).toFixed(3)})`);});op(g.bt,1);},3250);
    later(()=>{const b=g.burst;anim(700,p=>{b.style.opacity=String(1-p);});},4200);}}
  /* chlore */
  if(k===2){const A=g.at[0],B=g.at[1];op(g.cl2,0);g.bondl.style.opacity="0";
   if(instant){tr(A,243,336);tr(B,337,336);g.bondl.style.opacity="1";op(g.cl2,1);}
   else{tr(A,208,336);tr(B,372,336);later(()=>anim(1200,p=>{tr(A,208+35*ease(p),336);tr(B,372-35*ease(p),336);}),300);later(()=>{g.bondl.style.opacity="1";op(g.cl2,1);},1600);}}
  /* néon */
  if(k===3){if(instant)g.neon.style.opacity="1";else{g.neon.style.opacity="0";[[300,.8],[380,.1],[520,1],[600,.25],[760,1],[1500,.6],[1580,1]].forEach(([t,v])=>later(()=>{g.neon.style.opacity=String(v);},t));}}
 }
});

/* ---------- Notion 4 : la mission inverse ---------- */
SC.push({title:"Notion 4 · La mission inverse",vb:"0 0 420 380",
 caps:["Mission inverse : on connaît la <b>case</b>, on cherche l'élément. Cible verrouillée : <b>période 3, colonne 15</b>.",
  "Période 3 → la dernière couche est n = 3. Les étages 1 et 2 sont donc <b>pleins</b> : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>.",
  "Colonne 15 → 5<sup>e</sup> case de la ligne → <b>5 électrons de valence</b> sur la couche n = 3 : 3s<sup>2</sup> 3p<sup>3</sup>.",
  "On additionne : Z = 2 + 2 + 6 + 2 + 3 = <b>15</b>. C'est le <b>phosphore P</b> !",
  "Encore une : période 2, colonne 18 → l'étage 2 est plein → 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> → Z = 10 : le <b>néon Ne</b>, un gaz noble."],
 q:{stem:"Un élément est en période 2, colonne 17. Sa configuration est&nbsp;:",opts:["1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>5</sup>","1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>7</sup>","1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>5</sup>","1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>"],a:2,
  why:"Période 2 → dernière couche n = 2. Colonne 17 → 7 électrons de valence : 2s<sup>2</sup> 2p<sup>5</sup>. Donc <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>5</sup></b> (Z = 9 : le fluor). Avec 3s<sup>2</sup> 3p<sup>5</sup>, c'est le chlore, en période 3."},
 build(svg){const g={};this.g=g;defs(svg,"gl4");etoiles(svg,420,380);const X=ci=>30+48*ci,Y=p=>92+50*(p-1);g.X=X;g.Y=Y;
  g.mis=TX(svg,210,32,"",{s:20,b:1,c:"t-pc"});
  facade(svg,X,Y,46);
  g.tP=tile(svg,X(4),Y(3),46,15,"?","gl4");g.tP.style.opacity="0";g.tN=tile(svg,X(7),Y(2),46,10,"?","gl4");g.tN.style.opacity="0";
  g.xh=E("g",{filter:"url(#gl4)"},svg);E("circle",{cx:0,cy:0,r:30,class:"xh"},g.xh);
  [[0,-42,0,-20],[0,20,0,42],[-42,0,-20,0],[20,0,42,0]].forEach(([a,b,c,d])=>E("line",{x1:a,y1:b,x2:c,y2:d,class:"xh"},g.xh));
  g.cfg=E("text",{x:210,y:286,"font-size":24,"text-anchor":"middle","font-weight":"bold",class:"t-ink"},svg);
  g.ta=E("tspan",{},g.cfg);g.tb=E("tspan",{class:"t-hl"},g.cfg);
  g.z=TX(svg,210,324,"",{s:22,b:1,c:"t-pc"});g.nm=TX(svg,210,360,"",{s:22,b:1,c:"t-ok"});
 },
 render(k){const g=this.g,X=g.X,Y=g.Y,D=d=>instant?0:d;
  const P=[X(4)+23,Y(3)+23],N=[X(7)+23,Y(2)+23];
  g.mis.textContent=k<4?"MISSION : période 3, colonne 15":"MISSION : période 2, colonne 18";
  g.ta.textContent=["","1s² 2s² 2p⁶ ","1s² 2s² 2p⁶ ","1s² 2s² 2p⁶ ","1s² 2s² 2p⁶"][k];g.tb.textContent=k>=2&&k<=3?"3s² 3p³":(k===1?"…":"");
  g.z.textContent=k===3?"Z = 2 + 2 + 6 + 2 + 3 = 15":(k===4?"Z = 2 + 2 + 6 = 10":"");g.nm.textContent="";
  g.tP.style.opacity=k>=0?"1":"0";g.tP.set(k>=4?"P":"?");g.tN.style.opacity=k===4?"1":"0";g.tN.set("?");
  if(k===0&&!instant){g.tP.style.opacity="0";const path=[[60,300],[120,140],[300,150],[200,250],P];let i=0;
   const step=()=>{if(i>=path.length-1){later(()=>{g.tP.style.opacity="1";},150);return;}const [a,b]=path[i],[c,d]=path[i+1];i++;anim(420,p=>tr(g.xh,a+(c-a)*ease(p),b+(d-b)*ease(p)));later(step,440);};step();}
  else if(k<4)tr(g.xh,P[0],P[1]);
  if(k===3){g.nm.textContent="le phosphore P";if(instant)g.tP.set("P");else{op(g.nm,0);g.tP.set("?");later(()=>flipTo(g.tP,"P"),700);op(g.nm,1,1200);}}
  if(k===4){if(instant){tr(g.xh,N[0],N[1]);g.tN.set("Ne");g.nm.textContent="le néon Ne";}
   else{tr(g.xh,P[0],P[1]);g.ta.textContent="";g.z.textContent="";op(g.nm,0);g.tN.style.opacity="0";
    anim(800,p=>tr(g.xh,P[0]+(N[0]-P[0])*ease(p),P[1]+(N[1]-P[1])*ease(p)));
    later(()=>{g.tN.style.opacity="1";},850);later(()=>{g.ta.textContent="1s² 2s² 2p⁶";},1500);later(()=>{g.z.textContent="Z = 2 + 2 + 6 = 10";},2300);
    later(()=>{flipTo(g.tN,"Ne");g.nm.textContent="le néon Ne";op(g.nm,1);},3000);}}
 }
});

/* ================= ÉTAT ET AFFICHAGE ================= */
const fresh=()=>({started:false,s:0,k:0,ans:{},t0:null,t1:null,end:false});
let st=fresh(),ui={fs:24,hc:false,theme:"auto"};
try{const r=localStorage.getItem(STORE);if(r){const o=JSON.parse(r);if(o.st)st=Object.assign(fresh(),o.st);if(o.ui)ui=Object.assign(ui,o.ui);}}catch(e){}
function save(){try{localStorage.setItem(STORE,JSON.stringify({st,ui}));}catch(e){}}
const root=document.documentElement,hostTheme=root.getAttribute("data-theme");
function applyUI(){root.style.setProperty("--fs",ui.fs+"px");PC.taille(ui.fs);
 if(ui.hc)root.setAttribute("data-contrast","high");else root.removeAttribute("data-contrast");
 if(ui.theme==="light"||ui.theme==="dark")root.setAttribute("data-theme",ui.theme);else{if(hostTheme)root.setAttribute("data-theme",hostTheme);else root.removeAttribute("data-theme");}
 document.getElementById("hc").setAttribute("aria-pressed",ui.hc?"true":"false");
 document.getElementById("theme").textContent="Thème : "+({auto:"auto",light:"clair",dark:"sombre"})[ui.theme];}
document.getElementById("fsMinus").onclick=()=>{ui.fs=Math.max(18,ui.fs-2);applyUI();save();};
document.getElementById("fsPlus").onclick=()=>{ui.fs=Math.min(40,ui.fs+2);applyUI();save();};
document.getElementById("hc").onclick=()=>{ui.hc=!ui.hc;applyUI();save();};
document.getElementById("theme").onclick=()=>{ui.theme=({auto:"light",light:"dark",dark:"auto"})[ui.theme];applyUI();save();};

const app=document.getElementById("app");
const LET=["A","B","C","D"];
let svgEl=null;
function setView(html,vue,garde){clearPending();PC.vue(vue||"scene");app.innerHTML=html;PC.soin(app);if(garde)return;window.scrollTo(0,0);const h=document.querySelector("#hero h1")||app.querySelector("h1,h2");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}}
/* les 4 lieux de la rue : une notion par lieu, allumé quand on a répondu à « À toi ! » */
const Z=["z1","z2","z3","z4"],nom=i=>SC[i].title.split(" · ")[1],faites=()=>SC.filter((x,i)=>st.ans[i]).length;
const tabIn=i=>`${PC.crop(Z[i],!!st.ans[i],1)}<span><small>${st.ans[i]?(st.ans[i].ok?"✓ ":"✗ "):""}Notion ${i+1}</small>${nom(i)}</span>`;
function tabsHtml(){return `<nav class="tabs" aria-label="Les 4 notions">${SC.map((s,i)=>`<button class="tab" type="button" data-go="${i}" aria-current="${!st.end&&st.s===i?"true":"false"}">${tabIn(i)}</button>`).join("")}</nav>`;}
const aller=i=>{if(!st.started){st.started=true;st.t0=Date.now();}st.s=i;st.k=0;st.end=false;save();renderScene(true);};
function laRue(titre,lead,actions){const n=faites();PC.rue({titre,lead,lieux:SC.map((x,i)=>({z:Z[i],t:nom(i),ok:!!st.ans[i],go:()=>aller(i)})),
 statut:n?`<b>${n} lieu${n>1?"x":""} sur 4 allumé${n>1?"s":""}</b>${n<4?" · réponds aux questions « À toi ! » pour éclairer toute la rue":" · toute la rue est éclairée !"}`:"La rue est éteinte. À la fin de chaque notion, ta réponse <b>allume un lieu</b>.",actions});}

function renderStart(){
 const resume=st.started&&!st.end;
 setView(`<ul class="regles trois">
  <li>${PC.ic("pas")}<p>Chaque notion est une <b>petite animation</b>. Tu avances <b>à ton rythme</b> avec le bouton « Étape suivante ».</p></li>
  <li>${PC.ic("retour")}<p>Tu peux revenir en arrière ou rejouer une étape.</p></li>
  <li>${PC.ic("question")}<p>À la fin de chaque notion : une question « À toi ! ».</p></li>
  <li>${PC.ic("horloge")}<p>Durée : 12 minutes environ.</p></li></ul>`,"accueil");
 laRue("Mémo animé : configuration et tableau périodique","",`<button class="btn" id="go" type="button">${resume?"Reprendre":"Commencer"} ${PC.ic("suivant")}</button>`);
 const h=document.querySelector("#hero h1");h.setAttribute("tabindex","-1");h.focus({preventScroll:true});
 document.getElementById("go").onclick=()=>{if(!st.started){st.started=true;st.t0=Date.now();}save();route();};
}

function renderScene(animate,garde){
 const i=st.s,S=SC[i],K=S.caps.length,k=Math.min(st.k,K-1),last=k===K-1,a=st.ans[i];
setView(`${tabsHtml()}
 <div class="scene"><div class="stage"><svg id="svg" viewBox="${S.vb}" role="img" aria-label="${S.title}"></svg></div>
 <div class="texte"><div class="tete"><span class="kicker">Notion ${i+1} sur 4</span><h1>${nom(i)}</h1></div>
 <div class="stepinfo"><span>Étape ${k+1} sur ${K}</span>${PC.fen([S.caps.map((c,j)=>j<k?"on":j===k?"on cur":"")])}</div>
 <div class="cap" id="cap" aria-live="polite">${S.caps[k]}</div>
 <div class="ctrls">
  <button class="btn ghost" id="prev" type="button" ${k===0?"disabled":""}>${PC.ic("avant")} Retour</button>
  ${last?`<button class="btn" id="toq" type="button">${a?"Voir la question":"À toi !"} ${PC.ic("bas")}</button>`:`<button class="btn" id="next" type="button">Étape suivante ${PC.ic("suivant")}</button>`}
 </div>
 <button class="replay" id="replay" type="button">${PC.ic("retour")} Rejouer l'étape</button></div></div>
 ${last?qHtml(i):""}`,"scene",garde);
 if(garde){const b=document.getElementById(garde);(b&&!b.disabled?b:document.getElementById("next")||document.getElementById("toq")).focus({preventScroll:true});
  const r=app.querySelector(".stage").getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)window.scrollBy(0,r.top-10);}
 svgEl=document.getElementById("svg");S.build(svgEl);
 instant=true;svgEl.classList.add("instant");
 if(animate&&k>0&&!RM)S.render(k-1);else S.render(k);
 svgEl.getBoundingClientRect();svgEl.classList.remove("instant");instant=false;
 if(animate&&!RM)requestAnimationFrame(()=>requestAnimationFrame(()=>S.render(k)));
 const nx=document.getElementById("next");if(nx)nx.onclick=()=>{st.k=k+1;save();renderScene(true,"next");};
 document.getElementById("prev").onclick=()=>{st.k=Math.max(0,k-1);save();renderScene(false,"prev");};
 document.getElementById("replay").onclick=()=>renderScene(true,"replay");
 const tq=document.getElementById("toq");if(tq)tq.onclick=()=>{const q=document.getElementById("qcard");if(q)q.scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});};
 app.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{st.s=+b.dataset.go;st.k=0;st.end=false;save();renderScene(true);});
 bindQ(i);
}
function qHtml(i){const q=SC[i].q,a=st.ans[i];
 const opts=q.opts.map((o,j)=>{let cls="opt",mark="";if(a){if(j===q.a){cls+=" good";mark="✓ Bonne réponse";}else if(j===a.c){cls+=" bad";mark="✗ Ta réponse";}}
  return `<li><button class="${cls}" type="button" data-q="${j}" ${a?"disabled":""}><span class="L" aria-hidden="true">${LET[j]}</span><span class="txt">${o}</span>${mark?`<span class="mark">${mark}</span>`:""}</button></li>`;}).join("");
 const fb=a?`<div class="fb ${a.ok?"ok":"ko"}" role="status"><div class="v">${a.ok?"✓ Bravo, c'est compris !":"✗ Pas tout à fait. La bonne réponse est "+LET[q.a]+"."}</div><div class="why">${q.why}</div></div>`:"";
 const nextLbl=i<SC.length-1?"Notion suivante "+PC.ic("suivant"):"Voir mon bilan";
 return `<section class="qcard" id="qcard"><h2>À toi !</h2><p class="stem">${q.stem}</p><ul class="opts">${opts}</ul>${fb}
  ${a?`<div class="row"><button class="btn" id="nextS" type="button">${nextLbl}</button></div>`:""}</section>`;}
function bindQ(i){
 app.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const c=+b.dataset.q;st.ans[i]={c:c,ok:c===SC[i].q.a};save();
  const qc=document.getElementById("qcard");qc.outerHTML=qHtml(i);PC.soin(document.getElementById("qcard"));bindQ(i);
  const t=app.querySelector(`.tab[data-go="${i}"]`);if(t)t.innerHTML=tabIn(i);
  const f=document.querySelector("#qcard .fb");if(f)f.scrollIntoView({block:"nearest"});});
 const n=document.getElementById("nextS");
 if(n)n.onclick=()=>{if(i<SC.length-1){st.s=i+1;st.k=0;save();renderScene(true);}else{st.end=true;st.t1=st.t1||Date.now();save();route();}};
}

/* ---------- bilan ---------- */
function fmtDate(t){const d=new Date(t),z=n=>String(n).padStart(2,"0");return `${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()} à ${z(d.getHours())}h${z(d.getMinutes())}`;}
function plain(h){const d=document.createElement("div");d.innerHTML=h.replace(/<sub>(.*?)<\/sub>/g,(m,x)=>x.split("").map(c=>SUBN[+c]||c).join(""));return d.textContent.replace(/\s+/g," ").trim();}
function bilan(){const ok=SC.filter((s,i)=>st.ans[i]&&st.ans[i].ok).length;
 const L=["MÉMO ANIMÉ — SÉANCE 5 — PHYSIQUE-CHIMIE 2nde","Configuration électronique et tableau périodique","Élève : (écris ton prénom)","Fait le "+fmtDate(st.t1||Date.now())+(st.t0&&st.t1?" · durée : "+Math.max(1,Math.round((st.t1-st.t0)/60000))+" min":""),"","QUESTIONS « À TOI » : "+ok+"/4"];
 SC.forEach((s,i)=>{const a=st.ans[i];L.push(s.title+" : "+(!a?"pas de réponse":(a.ok?"✓ "+LET[a.c]:"✗ "+LET[a.c]+" (attendu "+LET[s.q.a]+" : "+plain(s.q.opts[s.q.a])+")")));});
 const miss=SC.filter((s,i)=>!(st.ans[i]&&st.ans[i].ok));
 L.push("","À REVOIR");if(!miss.length)L.push("- Rien : les 4 notions sont comprises !");miss.forEach(s=>L.push("- "+s.title+" : rejoue l'animation"));
 L.push("","CONSEIL",miss.length?"Rejoue l'animation de la notion ratée, puis lance Électron Rush (séance 5).":"Passe maintenant à Électron Rush (séance 5).");
 return {txt:L.join("\n"),ok};}
let dl=null;
function renderEnd(){const b=bilan(),txt=b.txt,esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 const wa="https://wa.me/?text="+encodeURIComponent(txt);
 const gm="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(MAIL)+"&su="+encodeURIComponent("Bilan mémo animé PC – séance 5")+"&body="+encodeURIComponent(txt);
 setView(`<div class="card"><div class="total"><b>${b.ok}/4</b><span>questions « À toi ! » réussies</span></div></div>
 <div class="parts">${SC.map((s,i)=>{const a=st.ans[i];return `<div class="prt">${PC.crop(Z[i],!!a,1)}<span class="n">${s.title}</span><span class="sc">${!a?"—":(a.ok?"✓":"✗")}</span><span class="st"><b>${!a?"pas encore fait":(a.ok?"compris":"à rejouer")}</b></span></div>`;}).join("")}</div>
 <h2>Envoie ton bilan à Mr Moreira</h2>
 <div class="row"><button class="btn" id="dl" type="button" hidden>Télécharger mon bilan</button><button class="btn" id="cp" type="button">Copier mon bilan</button>
  <a class="btn ghost" href="${wa}" target="_blank" rel="noopener">Envoyer par WhatsApp</a>
  <a class="btn ghost" href="${gm}" target="_blank" rel="noopener">Envoyer par Gmail</a></div>
 <p class="status" id="msg" role="status" aria-live="polite"></p>
 <p>Adresse de Mr Moreira :<br><span class="mail">${MAIL}</span></p>
 <pre class="report" id="rep">${esc(txt)}</pre>
 <details><summary>Tout recommencer</summary><div class="inner"><p>Tes réponses seront effacées.</p><div class="row"><button class="btn ghost" id="rs" type="button">Oui, recommencer</button></div></div></details>`,"bilan");
 laRue("Bravo, tu as vu les 4 notions !","","");const h=document.querySelector("#hero h1");h.setAttribute("tabindex","-1");h.focus({preventScroll:true});
 const msg=document.getElementById("msg");
 document.getElementById("cp").onclick=()=>{const fb=()=>{const r=document.createRange();r.selectNodeContents(document.getElementById("rep"));const s=getSelection();s.removeAllRanges();s.addRange(r);msg.textContent="Le texte est sélectionné : appuie sur « Copier ».";};
  try{navigator.clipboard.writeText(txt).then(()=>msg.textContent="✓ Bilan copié. Colle-le dans un message.",fb);}catch(e){fb();}};
 const d=document.getElementById("dl");if(dl)d.hidden=false;
 d.onclick=async()=>{if(!dl)return;try{await dl.save({filename:"bilan-memo-seance5.txt",data:txt});msg.textContent="✓ Bilan téléchargé.";}catch(e){const c=e&&e.code;msg.textContent=c==="declined"?"Téléchargement annulé.":"Le téléchargement ne marche pas ici : utilise « Copier » ou WhatsApp.";}};
 document.getElementById("rs").onclick=()=>{st=fresh();save();route();};
}
function route(){if(!st.started)return renderStart();if(st.end)return renderEnd();renderScene(false);}
applyUI();route();
try{if(window.claude&&window.claude.use)window.claude.use("downloads").then(d=>{dl=d;const b=document.getElementById("dl");if(b&&dl)b.hidden=false;}).catch(()=>{});}catch(e){}
})();
