function sperm(par,k){const g=G(par),tail=E("path",{d:"",fill:"none",stroke:"var(--ink)","stroke-width":1.6,"stroke-linecap":"round"},g);E("ellipse",{cx:0,cy:0,rx:6*(k||1),ry:3.6*(k||1),fill:"var(--info)",stroke:"var(--ink)","stroke-width":1},g);
  return {g,set(x,y,ang,t){let d="M-5 0";for(let i=1;i<=8;i++)d+=" L"+(-5-i*3.2*(k||1)).toFixed(1)+" "+(Math.sin(t*14+i*.9)*i*.55).toFixed(1);tail.setAttribute("d",d);g.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+") rotate("+ang.toFixed(1)+")");}};}
const C_GO="#2e9e5b",C_TE="#1e88e5",C_OE="#d81b9a";

/* 1 · Les transformations de la puberté selon l'âge */
ANIMS.puberty=(box)=>{
  const s=stage(box,640,360,"Deux silhouettes, une fille et un garçon, grandissent entre 8 et 18 ans ; les changements de la puberté s'affichent à l'âge où ils apparaissent en moyenne");
  const hF=piece([[8,128],[10,138],[12,152],[14,161],[16,164],[18,164]]),hG=piece([[8,128],[11,142],[13,154],[15,169],[17,176],[18,177]]);
  const EV={f:[[10,"les seins se développent"],[10.5,"poils au pubis et aux aisselles"],[11.5,"les hanches s'élargissent"],[12.5,"premières règles"]],
            g:[[11.5,"les testicules grossissent"],[12.5,"poils au pubis et aux aisselles"],[13.5,"premières éjaculations"],[14,"la voix mue"],[14.5,"épaules plus larges, muscles"],[15.5,"barbe et moustache"]]};
  const col={f:{x:66,c:"#c2185b",n:"Fille",h:hF},g:{x:366,c:"#1565c0",n:"Garçon",h:hG}};
  E("line",{x1:20,x2:620,y1:300,y2:300,class:"tk"},s);
  ["f","g"].forEach(k=>{const o=col[k];TX(s,o.x,24,o.n,{"text-anchor":"middle",class:"b","font-size":17,fill:o.c});o.fig=G(s);o.ht=TX(s,o.x-50,326,"",{"font-size":14,class:"b"});
    o.tags=EV[k].map((e,i)=>{const g=G(s,{opacity:0});const y=58+i*38;E("rect",{x:o.x+64,y:y-18,width:k==="f"?186:200,height:30,rx:8,fill:"var(--surface-2)",stroke:o.c,"stroke-width":2},g);TX(g,o.x+71,y+2,e[1],{"font-size":11.5,class:"b"});return {g,a:e[0]};});});
  const age=TX(s,320,350,"",{"text-anchor":"middle","font-size":15,class:"b"});
  const msg=live(box,"");
  function fig(o,a,wide){o.fig.innerHTML="";const h=o.h(a),H=h*1.35,top=300-H,hw=14+(h-128)*.12,sh=hw*(wide==="sh"?1.9+Math.max(0,Math.min(1,(a-13)/3))*.5:1.75),hp=hw*(wide==="hp"?1.5+Math.max(0,Math.min(1,(a-11)/3))*.45:1.45);
    E("circle",{cx:o.x,cy:top+hw,r:hw,fill:"var(--skin)",stroke:"var(--ink)","stroke-width":1.5},o.fig);
    E("path",{d:"M"+(o.x-sh)+" "+(top+hw*2.3)+" H"+(o.x+sh)+" L"+(o.x+hp)+" "+(top+H*.62)+" H"+(o.x-hp)+"Z",fill:o.c,opacity:.85},o.fig);
    E("rect",{x:o.x-hp,y:top+H*.62,width:hp*.9,height:H*.38,rx:5,fill:"#455a64"},o.fig);E("rect",{x:o.x+hp*.1,y:top+H*.62,width:hp*.9,height:H*.38,rx:5,fill:"#455a64"},o.fig);
    o.ht.textContent="taille moyenne ≈ "+Math.round(h)+" cm";}
  function set(a){fig(col.f,a,"hp");fig(col.g,a,"sh");["f","g"].forEach(k=>col[k].tags.forEach(t=>t.g.setAttribute("opacity",a>=t.a?1:0)));
    age.textContent="Âge : "+frn(a,1)+" ans";const nf=col.f.tags.filter(t=>a>=t.a).length,ng=col.g.tags.filter(t=>a>=t.a).length;
    msg.textContent=a<10?"Avant 10 ans : le corps de l'enfant. Déplace le curseur.":nf&&!ng?"La puberté commence, en moyenne, plus tôt chez les filles.":a>=17?"Vers 17-18 ans : la puberté est terminée. Tous les changements sont affichés.":"La puberté est en cours chez les deux.";}
  slider(box,"Âge (de 8 à 18 ans)",8,18,8,.5,set);set(8);
  note(box,"Âges moyens : chez chaque personne, la puberté peut commencer un peu plus tôt ou un peu plus tard.",true);
};

/* 2 · Appareil reproducteur masculin : le trajet des spermatozoïdes */
ANIMS.malepath=(box)=>{
  const s=stage(box,640,380,"Schéma de l'appareil reproducteur masculin vu de profil, avec le trajet des spermatozoïdes du testicule à l'urètre");
  E("ellipse",{cx:300,cy:112,rx:58,ry:42,fill:"#f5ecc4",stroke:"#b9a44a","stroke-width":2.5},s);TX(s,300,116,"vessie",{"text-anchor":"middle","font-size":13,class:"m"});
  const ves=E("ellipse",{cx:214,cy:150,rx:26,ry:13,fill:"#bfe3c5",stroke:C_GO,"stroke-width":2.5,transform:"rotate(-28 214 150)"},s);
  const pro=E("ellipse",{cx:272,cy:176,rx:28,ry:20,fill:"#bfe3c5",stroke:C_GO,"stroke-width":2.5},s);
  E("path",{d:"M300 196 C340 214 400 238 470 262 L462 290 C400 268 330 246 284 214Z",fill:"#f6d9c9",stroke:"#b98a72","stroke-width":2.5},s);
  const ure=E("path",{d:"M276 180 C300 208 380 240 468 274",fill:"none",stroke:"#e7a48d","stroke-width":7,"stroke-linecap":"round"},s);
  E("path",{d:"M206 250 q44 -26 88 0 q10 58 -44 68 q-54 -10 -44 -68z",fill:"#f6d9c9",stroke:"#b98a72","stroke-width":2.5},s);
  const tes=E("ellipse",{cx:248,cy:288,rx:30,ry:22,fill:"#cfe3f7",stroke:C_TE,"stroke-width":2.5},s);
  const epi=E("path",{d:"M222 276 C226 252 272 252 280 280",fill:"none",stroke:"#8e6bbf","stroke-width":9,"stroke-linecap":"round"},s);
  const def=E("path",{d:"M280 280 C330 250 372 150 316 86 C282 54 214 66 204 112 C198 140 232 160 262 168",fill:"none",stroke:"#d9822b","stroke-width":5,"stroke-linecap":"round"},s);
  const L=[["testicule (tubes séminifères)",248,306,248,350,"middle"],["épididyme",226,262,170,262,"end"],["canal déférent",356,150,470,120,"start"],["vésicule séminale",196,146,170,150,"end"],["prostate",250,186,170,206,"end"],["urètre",400,248,470,210,"start"],["pénis",452,284,520,316,"start"]];
  L.forEach(l=>{E("line",{x1:l[1],y1:l[2],x2:l[3],y2:l[4],stroke:"var(--ink)","stroke-width":1.3},s);TX(s,l[3]+(l[5]==="end"?-4:l[5]==="middle"?0:4),l[4]+(l[5]==="middle"?16:5),l[0],{"text-anchor":l[5],"font-size":13,class:"b"});});
  /* trajet : testicule → épididyme → déférent → prostate → urètre */
  const segs=[epi,def,ure],len=segs.map(p=>p.getTotalLength()),sp=[];for(let k=0;k<7;k++)sp.push({o:sperm(s,.7),k});
  const halo=sp.map(q=>{const c=E("circle",{r:9,fill:C_GO,opacity:0},s);s.insertBefore(c,q.o.g);return c;});
  const msg=live(box,"");let t=0,P=0;
  const ST=[[0,"Les spermatozoïdes sont fabriqués dans les tubes séminifères des testicules."],[.18,"Dans l'épididyme, ils deviennent mobiles (environ deux semaines)."],[.4,"Ils remontent le long du canal déférent."],[.74,"Au niveau de la prostate, ils se mélangent au liquide séminal : c'est le sperme."],[.86,"Le sperme est évacué par l'urètre : c'est l'éjaculation."]];
  function pos(u){ /* u de 0 à 1 */
    if(u<.18){const a=u/.18*Math.PI*2;return [248+Math.cos(a)*14-u*90,288+Math.sin(a)*9-u*40,0,false];}
    const b=[[.18,.4,0],[.4,.74,1],[.74,1,2]].find(z=>u<=z[1])||[.74,1,2],q=(u-b[0])/(b[1]-b[0]),p=segs[b[2]].getPointAtLength(q*len[b[2]]),p2=segs[b[2]].getPointAtLength(Math.min(len[b[2]],q*len[b[2]]+2));
    return [p.x,p.y,Math.atan2(p2.y-p.y,p2.x-p.x)*180/Math.PI,u>=.74];}
  function draw(){sp.forEach((q,i)=>{const u=Math.max(0,Math.min(1,P-q.k*.03)),p=pos(u);q.o.set(p[0],p[1],p[2],t);q.o.g.setAttribute("opacity",P<=0||u>=1?0:1);halo[i].setAttribute("cx",p[0]);halo[i].setAttribute("cy",p[1]);halo[i].setAttribute("opacity",p[3]&&u<1?.45:0);});
    let m=P<=0?"Lance l'animation pour suivre les spermatozoïdes.":ST[0][1];ST.forEach(z=>{if(P>=z[0]&&P>0)m=z[1];});if(P>=1.18)m="Trajet terminé. Bleu : lieu de production des spermatozoïdes. Vert : glandes qui produisent le liquide séminal.";msg.textContent=m;}
  draw();if(!RM)loop(dt=>{t+=dt;draw();});
  player(box,1.2,.085,p=>{P=p;draw();});
  note(box,"Schéma simplifié, vu de profil. Halo vert autour des spermatozoïdes : liquide séminal.");
};

/* 3 · Température et production de spermatozoïdes */
ANIMS.temperature=(box)=>{
  const s=stage(box,640,220,"Un tube séminifère produit plus ou moins de spermatozoïdes selon la température");
  const f=piece([[31,35],[33,100],[34,100],[35.5,40],[37,0],[38,0]]);
  E("circle",{cx:180,cy:112,r:92,fill:"#f6c6b0",stroke:"#a8674a","stroke-width":3},s);const lum=E("circle",{cx:180,cy:112,r:62,fill:"#fff",stroke:"#d9a48c","stroke-width":1.5},s);
  for(let n=0;n<18;n++){const a=n/18*Math.PI*2;E("circle",{cx:180+Math.cos(a)*77,cy:112+Math.sin(a)*77,r:11,fill:"#e79a7c",stroke:"#a8674a","stroke-width":1},s);}
  TX(s,180,214,"coupe d'un tube séminifère",{"text-anchor":"middle","font-size":13,class:"m"});
  const sp=[];for(let n=0;n<20;n++)sp.push({o:sperm(s,.75),ph:hash(n)*6.28,r:.15+hash(n*3)*.7});
  const X=T=>330+(T-31)/7*280;E("rect",{x:330,y:96,width:280,height:18,rx:9,fill:"var(--surface-2)",stroke:"var(--muted)"},s);
  [31,32,33,34,35,36,37,38].forEach(T=>{E("line",{x1:X(T),x2:X(T),y1:114,y2:122,class:"tk"},s);TX(s,X(T),138,T,{"text-anchor":"middle","font-size":12,class:"m"});});
  E("rect",{x:X(33),y:96,width:X(34)-X(33),height:18,fill:"var(--ok-soft)",stroke:"var(--ok)"},s);TX(s,X(33.5),86,"dans les bourses",{"text-anchor":"middle","font-size":12,fill:"var(--ok)",class:"b"});
  E("line",{x1:X(37),x2:X(37),y1:92,y2:118,stroke:"var(--bad)","stroke-width":3},s);TX(s,X(37),86,"dans l'abdomen",{"text-anchor":"middle","font-size":12,fill:"var(--bad)",class:"b"});
  const mk=E("circle",{cx:X(33.5),cy:105,r:11,fill:"var(--teal)",stroke:"var(--ink)","stroke-width":2},s);
  const tT=TX(s,470,40,"",{"text-anchor":"middle","font-size":22,class:"b"}),tP=TX(s,470,176,"",{"text-anchor":"middle","font-size":15,class:"b"});
  let T=33.5,t=0;
  function draw(){const n=Math.round(f(T)/100*20);sp.forEach((q,i)=>{const a=q.ph+t*.8,x=180+Math.cos(a)*56*q.r,y=112+Math.sin(a*1.3)*56*q.r;q.o.set(x,y,Math.atan2(Math.cos(a*1.3)*1.3,-Math.sin(a))*180/Math.PI,t);q.o.g.setAttribute("opacity",i<n?1:0);});
    mk.setAttribute("cx",X(T));tT.textContent=frn(T,1)+" °C";tP.textContent="Production : "+Math.round(f(T))+" % du maximum";tP.style.fill=f(T)>60?"var(--ok)":f(T)>0?"var(--warn)":"var(--bad)";}
  draw();if(!RM)loop(dt=>{t+=dt;draw();});
  slider(box,"Température du testicule (de 31 à 38 °C)",31,38,33.5,.5,v=>{T=v;draw();});
  note(box,"Modèle : la production n'est possible qu'autour de 33-34 °C.",true);
};

/* 4 · Cycle de l'ovaire et de l'utérus */
ANIMS.cycle=(box,api)=>{
  const s=stage(box,640,380,"L'utérus, les trompes et les ovaires pendant un cycle de 28 jours");
  /* trompes et ovaires */
  E("path",{d:"M252 96 C200 60 140 70 112 108",fill:"none",stroke:"#d98a9e","stroke-width":13,"stroke-linecap":"round"},s);const trR=E("path",{d:"M388 96 C440 60 500 70 528 108",fill:"none",stroke:"#d98a9e","stroke-width":13,"stroke-linecap":"round"},s);
  E("ellipse",{cx:96,cy:136,rx:30,ry:21,fill:"#fde7d6",stroke:"#c98b6b","stroke-width":2.5},s);E("ellipse",{cx:544,cy:136,rx:30,ry:21,fill:"#fde7d6",stroke:"#c98b6b","stroke-width":2.5},s);
  TX(s,96,178,"ovaire",{"text-anchor":"middle","font-size":13,class:"b"});TX(s,544,178,"ovaire",{"text-anchor":"middle","font-size":13,class:"b"});TX(s,160,52,"trompe",{"text-anchor":"middle","font-size":13,class:"b"});TX(s,480,52,"trompe",{"text-anchor":"middle","font-size":13,class:"b"});
  const fol=E("circle",{cx:540,cy:134,r:5,fill:"#fbd0b6",stroke:"#a8674a","stroke-width":2},s);
  /* utérus : paroi + muqueuse d'épaisseur variable */
  E("path",{d:"M236 84 Q320 60 404 84 Q416 190 352 268 H288 Q224 190 236 84Z",fill:"#e9a3b3",stroke:"#b5647a","stroke-width":3},s);
  const muq=E("path",{d:"",fill:"#c2185b",opacity:.85},s),cav=E("path",{d:"",fill:"#fff5f7"},s);
  E("rect",{x:298,y:262,width:44,height:66,rx:8,fill:"#f3c6d0",stroke:"#b5647a","stroke-width":2.5},s);TX(s,352,304,"vagin",{"font-size":13,class:"b"});
  TX(s,196,236,"utérus",{"text-anchor":"end","font-size":13,class:"b"});E("line",{x1:200,y1:232,x2:262,y2:200,stroke:"var(--ink)","stroke-width":1.3},s);const mt=TX(s,430,228,"",{"font-size":13,class:"b"});E("line",{x1:384,y1:214,x2:426,y2:224,stroke:"var(--ink)","stroke-width":1.3},s);
  const drops=[0,1,2,3].map(k=>E("path",{d:"M0 -7 C6 2 5 8 0 8 C-5 8 -6 2 0 -7Z",fill:"var(--bad)",opacity:0},s));
  const ovo=E("circle",{cx:540,cy:134,r:7,fill:"#f5b301",stroke:"#8a6500","stroke-width":2,opacity:0},s);
  /* calendrier */
  const cal=[];for(let d=1;d<=28;d++){const x=20+(d-1)*21.4;cal.push(E("rect",{x:x,y:354,width:19,height:20,rx:4,fill:"var(--surface-2)",stroke:"var(--line)"},s));if(d===1||d%7===0)TX(s,x+9.5,369,d,{"text-anchor":"middle","font-size":11,class:"m"});}
  const day=TX(s,20,30,"",{class:"b","font-size":20}),ph=TX(s,620,344,"",{"text-anchor":"end","font-size":12,class:"b"});
  const msg=live(box,"Lance le cycle.");let fert=api.solved();api.onSolve(()=>{fert=true;set(P);});let P=0;
  const th=d=>d<=5?lerp(1,.18,d/5):d<=25?lerp(.18,1,(d-5)/20):1;
  function uter(k){const m=4+k*26;const outer=(i)=>"M"+(250+i)+" "+(92+i*.5)+" Q320 "+(72+i*.8)+" "+(390-i)+" "+(92+i*.5)+" Q"+(400-i*1.3)+" 186 "+(346-i*.5)+" "+(258-i*.3)+" H"+(294+i*.5)+" Q"+(240+i*1.3)+" 186 "+(250+i)+" "+(92+i*.5)+"Z";muq.setAttribute("d",outer(0));cav.setAttribute("d",outer(m));}
  function set(p){P=p;const d=Math.min(28,Math.max(1,Math.floor(p)+1)),k=th(p);uter(k);
    day.textContent=p<=0?"Jour 1":"Jour "+d;const regles=p>0&&p<5;
    drops.forEach((e,i)=>{const u=((p*1.4+i/4)%1);e.setAttribute("transform","translate("+(312+i*5)+" "+(262+u*60)+")");e.setAttribute("opacity",regles?1-u*.5:0);});
    fol.setAttribute("r",5+Math.min(1,p/14)*13);fol.setAttribute("fill",p>14?"#f5d76e":"#fbd0b6");
    if(p>=14&&p<17.5){const u=(p-14)/3.5,L=trR.getTotalLength(),pt=trR.getPointAtLength(L*(1-u*.8));const x=u<.15?lerp(540,528,u/.15):pt.x,y=u<.15?lerp(134,108,u/.15):pt.y;ovo.setAttribute("cx",x);ovo.setAttribute("cy",y);ovo.setAttribute("opacity",1);}else ovo.setAttribute("opacity",0);
    cal.forEach((c,i)=>{const dd=i+1;c.setAttribute("fill",dd===d&&p>0?"var(--teal)":dd<=5?"#f4b6b0":fert&&dd>=9&&dd<=15?"#ffe082":"var(--surface-2)");});
    mt.textContent="muqueuse : "+(regles?"elle se détache":p>=25?"épaisse":p>=5?"elle s'épaissit":"épaisse");
    ph.textContent=fert?"Rose : règles · Jaune : période de fécondité (jours 9 à 15)":"Rose : règles";
    msg.textContent=p<=0?"Lance le cycle.":regles?"Jours 1 à 5 : les règles.":p<14?"La muqueuse de l'utérus se reconstruit ; dans l'ovaire, un follicule grossit.":p<17.5?"Un ovule quitte l'ovaire et avance dans la trompe.":p<28?"La muqueuse est épaisse, prête à accueillir un embryon. Sans fécondation, l'ovule disparaît.":"Fin du cycle : sans fécondation, la muqueuse va se détacher. Un nouveau cycle commence.";}
  set(0);player(box,28,2.6,set);
  note(box,"Cycle modèle de 28 jours. Dans la réalité, la durée d'un cycle et le jour de l'ovulation varient d'une femme à l'autre et d'un cycle à l'autre.",true);
};

/* 5 · Expériences chez la souris mâle */
ANIMS.mice=(box)=>{
  const s=stage(box,640,330,"Trois expériences chez la souris mâle : témoin, destruction d'une zone du cerveau, puis injection d'extraits de cette zone");
  const head=TX(s,320,28,"",{"text-anchor":"middle",class:"b","font-size":17});
  /* souris schématique */
  E("ellipse",{cx:250,cy:170,rx:130,ry:66,fill:"#d7ccc8",stroke:"#8d6e63","stroke-width":3},s);E("circle",{cx:120,cy:150,r:46,fill:"#d7ccc8",stroke:"#8d6e63","stroke-width":3},s);E("circle",{cx:104,cy:106,r:20,fill:"#efc9c0",stroke:"#8d6e63","stroke-width":3},s);E("circle",{cx:100,cy:150,r:5,fill:"var(--ink)"},s);
  E("path",{d:"M378 176 q70 30 110 -30",fill:"none",stroke:"#8d6e63","stroke-width":5,"stroke-linecap":"round"},s);
  const brain=E("ellipse",{cx:134,cy:134,rx:22,ry:15,fill:"#f6c9d4",stroke:"#b5647a","stroke-width":2},s),zone=E("circle",{cx:138,cy:140,r:7,fill:"#e53935",stroke:"var(--ink)","stroke-width":1.5},s),cross=G(s,{opacity:0});
  E("path",{d:"M128 130 l20 20 M148 130 l-20 20",stroke:"var(--ink)","stroke-width":4,"stroke-linecap":"round"},cross);TX(s,134,84,"zone du cerveau",{"text-anchor":"middle","font-size":12,class:"b"});
  const blood=E("path",{d:"M146 144 C200 190 270 196 330 190",fill:"none",stroke:"#ef9a9a","stroke-width":8,"stroke-linecap":"round"},s);
  const tes=E("ellipse",{cx:340,cy:192,rx:22,ry:16,fill:"#cfe3f7",stroke:C_TE,"stroke-width":2.5},s);TX(s,340,250,"testicule",{"text-anchor":"middle","font-size":12,class:"b"});
  const horm=[0,1,2,3,4].map(()=>E("circle",{r:4.5,fill:C_GO,opacity:0},s));
  const syr=G(s,{opacity:0});E("rect",{x:196,y:60,width:54,height:14,rx:3,fill:"#e3f2fd",stroke:"var(--ink)","stroke-width":1.5},syr);E("rect",{x:200,y:63,width:30,height:8,fill:C_GO},syr);E("line",{x1:250,y1:67,x2:270,y2:67,stroke:"var(--ink)","stroke-width":2},syr);E("line",{x1:180,y1:67,x2:196,y2:67,stroke:"var(--ink)","stroke-width":3},syr);TX(syr,224,52,"extraits de la zone",{"text-anchor":"middle","font-size":12,class:"b"});
  /* résultats */
  E("rect",{x:500,y:70,width:126,height:200,rx:12,fill:"var(--surface-2)"},s);TX(s,563,92,"Résultats",{"text-anchor":"middle","font-size":14,class:"b"});
  TX(s,563,120,"taille des testicules",{"text-anchor":"middle","font-size":11.5,class:"m"});const b1=E("rect",{x:514,y:128,width:98,height:14,rx:5,fill:C_TE},s);
  TX(s,563,176,"spermatozoïdes",{"text-anchor":"middle","font-size":11.5,class:"m"});const b2=E("rect",{x:514,y:184,width:98,height:14,rx:5,fill:"var(--info)"},s);const rt=TX(s,563,236,"",{"text-anchor":"middle","font-size":13,class:"b"});
  const msg=live(box,"");let lv=1,t=0,flow=1,run=null;
  function paint(){tes.setAttribute("rx",10+12*lv);tes.setAttribute("ry",7+9*lv);b1.setAttribute("width",98*(.35+.65*lv));b2.setAttribute("width",Math.max(2,98*lv));
    horm.forEach((c,i)=>{const u=((t*.35+i/5)%1),L=blood.getTotalLength(),p=blood.getPointAtLength(u*L);c.setAttribute("cx",p.x);c.setAttribute("cy",p.y);c.setAttribute("opacity",flow>0?1:0);});}
  if(!RM)loop(dt=>{t+=dt;paint();});
  function exp(k){if(run)run.stop=true;head.textContent=["Expérience 1 · souris témoin (aucune action)","Expérience 2 · destruction d'une zone du cerveau","Expérience 3 · injection, dans le sang, d'extraits de la zone détruite"][k];
    if(k===0){lv=1;flow=1;cross.setAttribute("opacity",0);zone.setAttribute("opacity",1);syr.setAttribute("opacity",0);rt.textContent="normal";paint();msg.textContent="Témoin : testicules de taille normale, production normale de spermatozoïdes.";}
    if(k===1){lv=1;flow=1;syr.setAttribute("opacity",0);cross.setAttribute("opacity",1);zone.setAttribute("opacity",.25);rt.textContent="";
      run=seq([[400,()=>{flow=0;}],[1800,u=>{lv=1-u;paint();}]],()=>{rt.textContent="arrêt";msg.textContent="Les testicules diminuent de taille ; la production de spermatozoïdes s'arrête.";});}
    if(k===2){lv=0;flow=0;cross.setAttribute("opacity",1);zone.setAttribute("opacity",.25);rt.textContent="";paint();
      run=seq([[900,u=>{syr.setAttribute("opacity",1);syr.setAttribute("transform","translate(96 "+(u*40)+")");}],[400,()=>{flow=1;}],[1800,u=>{lv=u;paint();}]],()=>{rt.textContent="normal";msg.textContent="Les testicules reprennent leur taille normale ; la production de spermatozoïdes reprend.";});}}
  const bs=ctl(box,[["Expérience 1",b=>{press(bs,b);exp(0);},1],["Expérience 2",b=>{press(bs,b);exp(1);},1],["Expérience 3",b=>{press(bs,b);exp(2);},1]]);
  exp(0);press(bs,bs[0]);
  note(box,"Points verts : substances fabriquées par la zone du cerveau, présentes dans le sang.");
};

/* 6 · Taux d'hormones dans le sang selon l'âge */
ANIMS.hormgraph=(box)=>{
  const fF=a=>.3+6.2/(1+Math.exp(-(a-11.6)*1.5)),fG=a=>.3+4.4/(1+Math.exp(-(a-13.6)*1.5)),fT=a=>.2+5.2/(1+Math.exp(-(a-14.2)*1.1));
  note(box,"Valeurs moyennes simplifiées, d'après le document de l'activité.",true);
  const c1=chart(box,{xmax:13,xstep:1,snap:.5,xfmt:x=>frn(x+6),xlab:"Âge (années)",ymin:0,ymax:8,ystep:1,ylab:"Gonadostimulines (u.a.)",aria:"Taux sanguin de gonadostimulines en fonction de l'âge, chez les filles et chez les garçons",
    series:[{f:x=>fF(x+6),col:"#c2185b",lab:"Filles"},{f:x=>fG(x+6),col:"#1565c0",lab:"Garçons",dash:"8 5"}],read:x=>"À "+frn(x+6,1)+" ans : "+frn(fF(x+6),1)+" u.a. chez les filles, "+frn(fG(x+6),1)+" u.a. chez les garçons."});
  const c2=chart(box,{xmax:13,xstep:1,snap:.5,xfmt:x=>frn(x+6),xlab:"Âge (années)",ymin:0,ymax:6,ystep:1,ylab:"Testostérone, garçons (ng/mL)",aria:"Taux sanguin de testostérone chez les garçons en fonction de l'âge",f:x=>fT(x+6),col:"#1565c0",read:(x,y)=>"À "+frn(x+6,1)+" ans : testostérone ≈ "+frn(y,1)+" ng/mL chez les garçons."});
  const msg=live(box,"Lance le tracé : les deux graphiques avancent ensemble, de 6 à 19 ans.");
  player(box,13,1.6,p=>{c1.set(p);c2.set(p);msg.textContent=p<=0?"Lance le tracé : les deux graphiques avancent ensemble, de 6 à 19 ans.":"Âge : "+frn(p+6,1)+" ans";});
};

/* 7 · Coq, chapon, chapon + testostérone */
ANIMS.rooster=(box)=>{
  const s=stage(box,640,300,"Tête d'un coq : la crête et les barbillons sont développés chez le coq, réduits chez le chapon, et se redéveloppent après des injections de testostérone");
  const head=TX(s,320,28,"",{"text-anchor":"middle",class:"b","font-size":17});
  const comb=E("path",{d:"M-52 0 C-56 -40 -36 -62 -28 -30 C-24 -70 -2 -78 0 -34 C8 -70 30 -62 28 -26 C40 -48 54 -30 46 0Z",fill:"#d32f2f",stroke:"#8e1c1c","stroke-width":2.5},s),wat=E("path",{d:"M-14 0 C-30 40 -4 62 4 30 C10 60 34 44 16 0Z",fill:"#d32f2f",stroke:"#8e1c1c","stroke-width":2.5},s);
  E("path",{d:"M250 290 C230 200 250 130 320 120 C390 130 400 200 392 290Z",fill:"#f3e5ab",stroke:"#a1887f","stroke-width":3},s);E("circle",{cx:320,cy:150,r:54,fill:"#f8ecc2",stroke:"#a1887f","stroke-width":3},s);
  E("path",{d:"M372 150 l46 12 l-46 14z",fill:"#f9a825",stroke:"#b26a00","stroke-width":2},s);E("circle",{cx:340,cy:138,r:7,fill:"var(--ink)"},s);
  s.appendChild(wat);
  TX(s,214,84,"crête",{"text-anchor":"end","font-size":13,class:"b"});E("line",{x1:218,y1:80,x2:290,y2:86,stroke:"var(--ink)","stroke-width":1.3},s);TX(s,452,236,"barbillons",{"font-size":13,class:"b"});E("line",{x1:448,y1:232,x2:384,y2:214,stroke:"var(--ink)","stroke-width":1.3},s);
  const tt=TX(s,116,170,"",{"text-anchor":"middle","font-size":14,class:"b"}),t2=TX(s,116,192,"",{"text-anchor":"middle","font-size":13});
  const syr=TX(s,540,120,"💉",{"text-anchor":"middle","font-size":40,opacity:0});const st2=TX(s,540,160,"testostérone",{"text-anchor":"middle","font-size":13,class:"b",fill:C_TE,opacity:0});
  const msg=live(box,"");let k=1,run=null;
  function paint(){comb.setAttribute("transform","translate(322 104) scale("+(.35+.65*k)+")");wat.setAttribute("transform","translate(370 190) scale("+(.35+.65*k)+")");const c=k>.6?"#d32f2f":k>.3?"#e57373":"#ef9a9a";comb.setAttribute("fill",c);wat.setAttribute("fill",c);}
  function show(m){if(run)run.stop=true;head.textContent=["Coq (avec ses testicules)","Chapon (coq dont on a retiré les testicules)","Chapon + injections répétées de testostérone"][m];syr.setAttribute("opacity",m===2?1:0);st2.setAttribute("opacity",m===2?1:0);
    tt.textContent=["Testicules : présents","Testicules : retirés","Testicules : retirés"][m];t2.textContent=["testostérone : oui","testostérone : non","testostérone : injectée"][m];const from=k,to=m===1?0:1;
    if(m===2&&from>0){k=0;paint();}const a=m===2?0:from;
    run=seq([[1600,u=>{k=lerp(a,to,u);paint();}]],()=>{msg.textContent=["Coq : crête développée et barbillons rouges.","Chapon : la crête et les barbillons restent petits et pâles.","Après les injections : la crête et les barbillons se développent, comme chez le coq."][m];});}
  const bs=ctl(box,[["Coq",b=>{press(bs,b);show(0);},1],["Chapon",b=>{press(bs,b);show(1);},1],["Chapon + testostérone",b=>{press(bs,b);show(2);},1]]);
  paint();show(0);press(bs,bs[0]);
  note(box,"La crête et les barbillons sont des caractères sexuels secondaires du coq.");
};

/* 8 · Schéma-bilan fonctionnel */
ANIMS.schema=(box,api)=>{
  const s=stage(box,640,430,"Schéma-bilan : du cerveau aux caractères sexuels secondaires, par l'intermédiaire des hormones transportées par le sang");
  E("path",{d:"M236 34 q84 -40 168 0 q16 60 -44 76 h-80 q-60 -16 -44 -76z",fill:"#f6dfe0",stroke:"var(--ink)","stroke-width":2.5},s);TX(s,320,60,"Cerveau",{"text-anchor":"middle",class:"b","font-size":16});
  E("ellipse",{cx:320,cy:98,rx:26,ry:15,fill:"#ef9a9a",stroke:"#c62828","stroke-width":2.5},s);TX(s,320,82,"hypophyse",{"text-anchor":"middle","font-size":12,class:"b",fill:"#c62828"});
  const vL=E("path",{d:"M320 114 C320 160 200 150 190 208",fill:"none",stroke:"#f3b6b0","stroke-width":16,"stroke-linecap":"round"},s),vR=E("path",{d:"M320 114 C320 160 440 150 450 208",fill:"none",stroke:"#f3b6b0","stroke-width":16,"stroke-linecap":"round"},s);
  E("rect",{x:110,y:208,width:160,height:54,rx:12,fill:"var(--surface)",stroke:"var(--ink)","stroke-width":3},s);TX(s,190,241,"OVAIRES",{"text-anchor":"middle",class:"b","font-size":16});
  E("rect",{x:370,y:208,width:160,height:54,rx:12,fill:"var(--surface)",stroke:"var(--ink)","stroke-width":3},s);TX(s,450,241,"TESTICULES",{"text-anchor":"middle",class:"b","font-size":16});
  const dL=E("path",{d:"M190 262 C180 300 210 320 200 356",fill:"none",stroke:"#f3b6b0","stroke-width":16,"stroke-linecap":"round"},s),dR=E("path",{d:"M450 262 C460 300 430 320 440 356",fill:"none",stroke:"#f3b6b0","stroke-width":16,"stroke-linecap":"round"},s);
  E("rect",{x:70,y:356,width:500,height:62,rx:12,fill:"#fbf3d6",stroke:"var(--ink)","stroke-width":2.5},s);TX(s,320,382,"Caractères sexuels secondaires",{"text-anchor":"middle",class:"b","font-size":16});TX(s,320,404,"seins, règles…   ·   poils   ·   mue, musculature, barbe…",{"text-anchor":"middle","font-size":13});
  TX(s,320,168,"SANG",{"text-anchor":"middle","font-size":13,class:"b",fill:"#c62828"});
  const lab=G(s,{opacity:0});TX(lab,468,150,"gonadostimulines",{"font-size":14,class:"b",fill:C_GO});TX(lab,468,168,"(hormones du cerveau)",{"font-size":12,fill:C_GO});
  TX(lab,150,300,"œstrogènes,",{"text-anchor":"end","font-size":14,class:"b",fill:C_OE});TX(lab,150,318,"progestérone",{"text-anchor":"end","font-size":14,class:"b",fill:C_OE});TX(lab,480,308,"testostérone",{"font-size":14,class:"b",fill:C_TE});
  const q=G(s);[[254,160],[386,160],[150,310],[490,310]].forEach(p=>{E("circle",{cx:p[0],cy:p[1],r:15,fill:"var(--surface-2)",stroke:"var(--muted)","stroke-width":2},q);TX(q,p[0],p[1]+6,"?",{"text-anchor":"middle",class:"b","font-size":18});});
  const mk=(path,col,n)=>{const a=[];for(let i=0;i<n;i++)a.push({el:E("circle",{r:5.5,fill:col,stroke:"var(--ink)","stroke-width":1,opacity:0},s),path,ph:i/n});return a;};
  const P=[].concat(mk(vL,C_GO,5),mk(vR,C_GO,5),mk(dL,C_OE,5),mk(dR,C_TE,5));
  const msg=live(box,"Remets les étapes dans l'ordre (question ci-dessous) pour mettre le schéma en mouvement.");let t=0,on=false;
  function frame(dt){t+=dt;P.forEach((o,i)=>{const L=o.path.getTotalLength(),u=((t*.3+o.ph)%1),p=o.path.getPointAtLength(u*L);o.el.setAttribute("cx",p.x+Math.sin(i*2.3)*3);o.el.setAttribute("cy",p.y);o.el.setAttribute("opacity",on?1:0);});}
  function reveal(){on=true;q.setAttribute("opacity",0);lab.setAttribute("opacity",1);msg.textContent="Vert : gonadostimulines. Rose : œstrogènes et progestérone. Bleu : testostérone. Toutes ces hormones voyagent dans le sang.";frame(0);}
  if(api.solved())reveal();api.onSolve(reveal);frame(0);if(!RM)loop(frame);
  note(box,"Schéma fonctionnel à reproduire dans le cahier avec le bilan.");
};
