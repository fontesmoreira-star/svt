function sperm(par,k){const g=G(par),tail=E("path",{d:"",fill:"none",stroke:"var(--ink)","stroke-width":1.6,"stroke-linecap":"round"},g),head=E("ellipse",{cx:0,cy:0,rx:6*(k||1),ry:3.6*(k||1),fill:"var(--info)",stroke:"var(--ink)","stroke-width":1},g);
  return {g,head,set(x,y,ang,t){let d="M-5 0";for(let i=1;i<=8;i++)d+=" L"+(-5-i*3.2*(k||1)).toFixed(1)+" "+(Math.sin(t*14+i*.9)*i*.55).toFixed(1);tail.setAttribute("d",d);g.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+") rotate("+ang.toFixed(1)+")");}};}
const C_OV="#f5b301",C_HCG="#8e24aa",C_PINK="#ec407a";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const seg=(P,a,b)=>clamp((P-a)/(b-a),0,1);

/* Appareil reproducteur de la femme : même dessin que le cycle de « Devenir adulte » (muqueuse épaisse) */
function appareil(s){
  const TL=E("path",{d:"M252 96 C200 60 140 70 112 108",fill:"none",stroke:"#d98a9e","stroke-width":13,"stroke-linecap":"round"},s);
  const TR=E("path",{d:"M388 96 C440 60 500 70 528 108",fill:"none",stroke:"#d98a9e","stroke-width":13,"stroke-linecap":"round"},s);
  E("ellipse",{cx:96,cy:136,rx:30,ry:21,fill:"#fde7d6",stroke:"#c98b6b","stroke-width":2.5},s);E("ellipse",{cx:544,cy:136,rx:30,ry:21,fill:"#fde7d6",stroke:"#c98b6b","stroke-width":2.5},s);
  const fol=E("circle",{cx:540,cy:134,r:15,fill:"#f5d76e",stroke:"#a8674a","stroke-width":2},s);
  E("path",{d:"M236 84 Q320 60 404 84 Q416 190 352 268 H288 Q224 190 236 84Z",fill:"#e9a3b3",stroke:"#b5647a","stroke-width":3},s);
  const out=i=>"M"+(250+i)+" "+(92+i*.5)+" Q320 "+(72+i*.8)+" "+(390-i)+" "+(92+i*.5)+" Q"+(400-i*1.3)+" 186 "+(346-i*.5)+" "+(258-i*.3)+" H"+(294+i*.5)+" Q"+(240+i*1.3)+" 186 "+(250+i)+" "+(92+i*.5)+"Z";
  E("path",{d:out(0),fill:"#c2185b",opacity:.85},s);E("path",{d:out(30),fill:"#fff5f7"},s);
  E("rect",{x:298,y:262,width:44,height:72,rx:8,fill:"#f3c6d0",stroke:"#b5647a","stroke-width":2.5},s);
  const lb=(t,x,y,a)=>TX(s,x,y,t,{"text-anchor":a||"middle","font-size":14,class:"b"});
  lb("ovaire",96,180);lb("ovaire",544,180);lb("trompe",166,52);lb("trompe",474,52);lb("vagin",352,318,"start");
  lb("utérus",204,240,"end");E("line",{x1:208,y1:236,x2:258,y2:206,stroke:"var(--ink)","stroke-width":1.3},s);
  lb("muqueuse",432,236,"start");E("line",{x1:366,y1:206,x2:428,y2:230,stroke:"var(--ink)","stroke-width":1.3},s);
  /* trajets (invisibles) du vagin jusqu'à l'entrée de chaque trompe */
  const hid=d=>E("path",{d,fill:"none",stroke:"none"},s);
  const side=[[hid("M320 328 L320 262 C322 214 290 150 282 112 L252 96"),TL],[hid("M320 328 L320 262 C318 214 350 150 358 112 L388 96"),TR]].map(z=>({a:z[0],t:z[1],la:z[0].getTotalLength(),lt:z[1].getTotalLength()}));
  const desc=hid("M388 96 L360 110 C352 124 346 142 346 160");
  return {TL,TR,fol,side,desc,dl:desc.getTotalLength()};
}
function onRoute(r,d){return d<=r.la?r.a.getPointAtLength(Math.max(0,d)):r.t.getPointAtLength(Math.min(r.lt,d-r.la));}
/* embryon : n cellules (1, 2, 4, 8, 16) ou blastocyste (n = 0) dans son enveloppe */
function embryo(g,n){g.innerHTML="";E("circle",{r:10,fill:"#fff3c4",stroke:"#8a6500","stroke-width":1.4},g);
  const cell=(x,y,r)=>E("circle",{cx:x,cy:y,r,fill:C_OV,stroke:"#8a6500","stroke-width":.8},g);
  if(n===1){cell(0,0,7);E("circle",{r:2,fill:"#6d4c00"},g);}
  else if(n===2){cell(-4,0,4.6);cell(4,0,4.6);}
  else if(n===4){[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]].forEach(p=>cell(p[0],p[1],3.7));}
  else if(n===8){cell(0,0,2.8);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;cell(Math.cos(a)*5.6,Math.sin(a)*5.6,2.7);}}
  else if(n===16){for(let i=0;i<11;i++){const a=i/11*Math.PI*2;cell(Math.cos(a)*6.6,Math.sin(a)*6.6,2);}for(let i=0;i<5;i++){const a=i/5*Math.PI*2;cell(Math.cos(a)*2.8,Math.sin(a)*2.8,1.9);}}
  else{for(let i=0;i<16;i++){const a=i/16*Math.PI*2;E("ellipse",{cx:Math.cos(a)*7.7,cy:Math.sin(a)*7.7,rx:2.2,ry:1.3,transform:"rotate("+(a*180/Math.PI+90)+" "+(Math.cos(a)*7.7)+" "+(Math.sin(a)*7.7)+")",fill:C_OV,stroke:"#8a6500","stroke-width":.6},g);}
    [[-3.6,-2],[-3.6,2],[-1.4,0]].forEach(p=>cell(p[0],p[1],2.2));}
}
function nCells(day){return day<1?1:day<2?2:day<3?4:day<3.8?8:day<4.6?16:0;}

/* 1 et 3 · Le trajet des cellules reproductrices, avec ou sans moyen de contraception */
const METH={none:{n:"Aucun moyen"},pres:{n:"Préservatif"},pil:{n:"Pilule"},imp:{n:"Implant"},diu:{n:"Stérilet au cuivre"}};
function parcours(box,withMeth){
  const s=stage(box,640,372,withMeth?"Appareil reproducteur de la femme : trajet de l'ovule et des spermatozoïdes selon le moyen de contraception choisi":"Appareil reproducteur de la femme : ovulation, trajet des spermatozoïdes, fécondation dans la trompe, descente de l'embryon et nidation dans la muqueuse de l'utérus");
  const A=appareil(s),R=A.side[1],Lf=A.side[0],AMP=R.la+R.lt*.62,ampP=R.t.getPointAtLength(R.lt*.62);
  /* éléments propres aux moyens de contraception */
  const xPres=G(s,{opacity:0});E("path",{d:"M304 262 L304 318 Q320 344 336 318 L336 262",fill:"rgba(79,195,247,.28)",stroke:"#0288d1","stroke-width":2.5},xPres);TX(xPres,292,300,"préservatif",{"text-anchor":"end","font-size":14,class:"b",fill:"#0277bd"});
  const xDiu=G(s,{opacity:0});E("path",{d:"M296 132 Q320 120 344 132",fill:"none",stroke:"#90a4ae","stroke-width":5,"stroke-linecap":"round"},xDiu);E("line",{x1:320,y1:126,x2:320,y2:226,stroke:"#90a4ae","stroke-width":5,"stroke-linecap":"round"},xDiu);
  let zz="M320 150";for(let j=1;j<=15;j++)zz+=" L"+(j%2?314:326)+" "+(150+j*4);E("path",{d:zz,fill:"none",stroke:"#c77c32","stroke-width":2.2},xDiu);TX(xDiu,196,296,"stérilet au cuivre",{"text-anchor":"middle","font-size":14,class:"b",fill:"#a0522d"});E("line",{x1:236,y1:282,x2:312,y2:206,stroke:"#a0522d","stroke-width":1.3},xDiu);
  const xHor=G(s,{opacity:0});const xHorT=TX(xHor,24,346,"",{"font-size":14,class:"b",fill:"#6a1b9a"});
  const xPil=G(xHor);E("rect",{x:26,y:292,width:40,height:18,rx:9,fill:"#ce93d8",stroke:"#6a1b9a","stroke-width":2},xPil);E("line",{x1:46,y1:292,x2:46,y2:310,stroke:"#6a1b9a","stroke-width":2},xPil);
  const xImp=G(xHor);E("rect",{x:24,y:296,width:58,height:8,rx:4,fill:"#b39ddb",stroke:"#4527a0","stroke-width":1.5},xImp);
  /* ovule, spermatozoïdes, embryon */
  const halo=E("circle",{r:0,fill:"#f48fb1",opacity:.55},s);
  const ovo=G(s,{opacity:0});const ovC=E("circle",{r:8.5,fill:C_OV,stroke:"#8a6500","stroke-width":2},ovo),ovN=E("circle",{r:2.4,fill:"#6d4c00"},ovo),ovM=E("circle",{r:2,fill:"var(--info)",opacity:0},ovo),ovR=E("circle",{r:11.5,fill:"none",stroke:"#8a6500","stroke-width":1.4,opacity:0},ovo);
  const emb=G(s,{opacity:0});let embN=-1;
  const SP=[];for(let i=0;i<27;i++){const h=hash(i+3),h2=hash(i*7+1);let side=R,dd,grp;
    if(i<7){grp="vag";dd=10+h*40;}else if(i<15){grp="ute";dd=88+h*(R.la-130);}else if(i<21){grp="tube";side=Lf;dd=Lf.la+Lf.lt*(.3+h*.4);}else{grp="tube";dd=i===21?AMP-11:R.la+R.lt*(.34+h*.24);}
    const o=sperm(s,.55);const t0=.9+(i===21?.02:h2*.28),t1=t0+2.05*dd/AMP;SP.push({o,side,dd,grp,t0,t1:Math.min(t1,i===21?3.05:3.25),k:i});}
  /* textes */
  const tm=TX(s,18,30,"",{class:"b","font-size":19}),cnt=TX(s,622,30,"",{"text-anchor":"end","font-size":15,class:"b",fill:"var(--info)"});
  const msg=live(box,"");let mode="none",P=0,t=0;
  function setMode(m){mode=m;xPres.setAttribute("opacity",m==="pres"?1:0);xDiu.setAttribute("opacity",m==="diu"?1:0);xHor.setAttribute("opacity",m==="pil"||m==="imp"?1:0);
    xPil.setAttribute("opacity",m==="pil"?1:0);xImp.setAttribute("opacity",m==="imp"?1:0);xHorT.textContent=m==="pil"?"pilule : un comprimé par jour":m==="imp"?"implant : sous la peau du bras":"";
    A.fol.setAttribute("r",m==="pil"||m==="imp"?6:15);A.fol.setAttribute("fill",m==="pil"||m==="imp"?"#fbd0b6":"#f5d76e");draw();}
  function draw(){
    const noOv=mode==="pil"||mode==="imp",fec=mode==="none",day=(P-3.2)/6*7;
    /* ovule : ovulation puis attente dans la trompe */
    if(noOv||P<=0){ovo.setAttribute("opacity",0);}
    else{const u=seg(P,0,1);let x,y;if(u<.2){x=lerp(540,528,u/.2);y=lerp(134,108,u/.2);}else{const p=R.t.getPointAtLength(R.lt*(1-(u-.2)/.8*.38));x=p.x;y=p.y;}
      ovo.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+")");const fade=fec?0:seg(P,4.2,5.2);ovo.setAttribute("opacity",fec&&P>=3.6?0:1-fade);}
    if(!noOv)A.fol.setAttribute("r",P>0.2?0:15);
    const fz=fec?seg(P,3.05,3.45):0;ovR.setAttribute("opacity",fec&&P>=3.3?1:0);ovM.setAttribute("opacity",fec&&P>=3.3&&P<3.6?1:0);ovM.setAttribute("cx",lerp(6,0,seg(P,3.3,3.6)));
    /* spermatozoïdes */
    SP.forEach(q=>{let d=q.dd;if(mode==="pres")d=6+hash(q.k*5)*30;else if(mode==="diu"&&d>100)d=96+hash(q.k*11)*(q.side.la-140);
      const u=seg(P,q.t0,q.t1),cur=d*ease(u);let p=onRoute(q.side,cur),p2=onRoute(q.side,cur+3),ang=Math.atan2(p2.y-p.y,p2.x-p.x)*180/Math.PI,x=p.x,y=p.y;
      const w=(hash(q.k*3+2)-.5)*(cur<q.side.la-40?18:5),nx=-(p2.y-p.y)/3,ny=(p2.x-p.x)/3;x+=nx*w;y+=ny*w;
      if(u>=1){x+=Math.sin(t*2.1+q.k)*2.5;y+=Math.cos(t*1.7+q.k*2)*2.5;ang+=Math.sin(t*3+q.k)*25;}
      const winner=fec&&q.k===21;if(winner&&P>=3.05){x=lerp(x,ampP.x,fz);y=lerp(y,ampP.y,fz);}
      let op=P<.88?0:1;
      if(winner)op=P>=3.3?0:op;
      else if(mode==="pres")op*=1-seg(P,3.4,4.2);
      else if(mode==="diu"&&q.grp!=="vag")op*=1-seg(P,q.t1+.4,q.t1+1);
      else if(q.grp==="tube")op*=1-seg(P,3.6,4.6);
      else op*=1-seg(P,q.t1,q.t1+.6);
      q.o.head.setAttribute("fill",mode==="diu"&&u>=1&&q.grp!=="vag"?"#9e9e9e":"var(--info)");
      q.o.set(x,y,ang,u>=1&&mode==="diu"&&q.grp!=="vag"?0:t);q.o.g.setAttribute("opacity",op);});
    /* embryon : divisions, descente, nidation */
    if(fec&&P>=3.6){const n=nCells(day);if(n!==embN){embN=n;embryo(emb,n);}let x,y;
      if(day<4){const p=R.t.getPointAtLength(R.lt*.62*(1-ease(clamp(day/4,0,1))));x=p.x;y=p.y;}
      else if(day<5.5){const p=A.desc.getPointAtLength(A.dl*ease((day-4)/1.5));x=p.x;y=p.y;}
      else if(day<6.3){x=346;y=160+Math.sin(t*2)*2;}
      else{const u=ease(clamp((day-6.3)/.7,0,1));x=lerp(346,372,u);y=160;}
      emb.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+")");emb.setAttribute("opacity",1);
      const hu=clamp((day-6.3)/.7,0,1);halo.setAttribute("cx",x);halo.setAttribute("cy",y);halo.setAttribute("r",hu*20);}
    else{emb.setAttribute("opacity",0);halo.setAttribute("r",0);}
    /* temps et compteur */
    tm.textContent=P<=0?"Jour 14 du cycle":P<.9?"Ovulation (jour 14 du cycle)":P<3.2?"Quelques heures après le rapport":fec?"Jour "+Math.min(7,Math.floor(day+1e-6))+" après la fécondation":"Quelques jours plus tard";
    cnt.textContent=P<.88?"":P<1.8||(mode==="pres"&&P<4.2)?"spermatozoïdes : ≈ 200 millions":mode==="pres"?"":P<2.6?"spermatozoïdes : quelques millions":P<3.3?(mode==="diu"?"":"spermatozoïdes : quelques centaines"):fec&&P<4.4?"un seul entre dans l'ovule":"";
    let m;
    if(P<=0)m=withMeth?"Choisis un moyen, puis lance l'animation.":"Lance l'animation.";
    else if(P<.9)m=noOv?"Jour 14 : observe l'ovaire.":"Ovulation : un ovule quitte l'ovaire et entre dans la trompe.";
    else if(P<1.8)m=mode==="pres"?"Des millions de spermatozoïdes sont déposés… observe où ils se trouvent.":"Environ 200 millions de spermatozoïdes sont déposés dans le vagin ; beaucoup ne passent pas le col de l'utérus.";
    else if(P<3.2)m=mode==="pres"?"Les spermatozoïdes restent dans le préservatif.":mode==="diu"?"Dans l'utérus, près du stérilet, les spermatozoïdes ralentissent puis s'arrêtent.":"Les spermatozoïdes remontent l'utérus ; quelques centaines seulement atteignent les trompes.";
    else if(!fec)m=mode==="pres"?"Fin : les spermatozoïdes sont restés dans le préservatif ; aucun n'a atteint l'utérus. Pas de fécondation, pas de grossesse.":mode==="diu"?"Fin : aucun spermatozoïde n'a atteint l'ovule, qui disparaît au bout de 24 h. Pas de fécondation, pas de grossesse.":"Fin : les spermatozoïdes ont atteint les trompes, mais aucun ovule n'a quitté l'ovaire. Pas de fécondation, pas de grossesse.";
    else if(P<3.6)m="Un seul spermatozoïde entre dans l'ovule : la cellule-œuf est formée.";
    else if(day<4)m="La cellule-œuf se divise en descendant la trompe : 2, 4, 8, 16 cellules…";
    else if(day<6.3)m="L'embryon arrive dans la cavité de l'utérus.";
    else if(day<7-1e-6)m="L'embryon s'enfonce dans la muqueuse de l'utérus.";
    else m="Jour 7 : l'embryon est implanté dans la muqueuse de l'utérus. Une grossesse commence.";
    msg.textContent=m;}
  if(!RM)loop(dt=>{t+=dt;draw();});
  let pl=null;
  if(withMeth){const keys=Object.keys(METH);const bs=ctl(box,keys.map(k=>[METH[k].n,b=>{press(bs,b);setMode(k);if(pl)pl.bs[2].click();},1]));press(bs,bs[0]);}
  pl=player(box,10,.78,p=>{P=p;draw();});
  setMode("none");
  note(box,withMeth?"Schéma simplifié, vu de face. Le préservatif est représenté dans le vagin pour montrer son rôle de barrière.":"Schéma simplifié, vu de face. Les cellules ne sont pas à l'échelle : un ovule mesure 0,1 mm, un spermatozoïde 0,06 mm.");
}
ANIMS.voyage=(box)=>parcours(box,false);
ANIMS.contra=(box)=>parcours(box,true);

/* 2 · Test de grossesse virtuel */
ANIMS.test=(box)=>{
  const s=stage(box,640,280,"Test de grossesse virtuel : une goutte d'urine est déposée sur la bandelette ; la bande C apparaît toujours, la bande T seulement si l'urine contient assez d'hCG");
  const W=[{n:"Mme A",h:0},{n:"Mme B",h:90},{n:"Mme C",h:0}],X0=[60,150,240];
  const sel=E("rect",{x:0,y:58,width:80,height:150,rx:12,fill:"var(--teal-soft)",stroke:"var(--teal)","stroke-width":2.5,opacity:0},s);
  W.forEach((w,i)=>{const g=G(s,{transform:"translate("+X0[i]+" 140)"});E("path",{d:"M-24 -48 L24 -48 L20 40 Q0 50 -20 40Z",fill:"#fff",stroke:"var(--muted)","stroke-width":2.5},g);E("path",{d:"M-22.4 -12 L22.4 -12 L20 40 Q0 50 -20 40Z",fill:"#f2d64b",opacity:.8},g);TX(g,0,76,w.n,{"text-anchor":"middle","font-size":15,class:"b"});});
  const st=G(s);E("rect",{x:300,y:118,width:320,height:50,rx:8,fill:"#ffffff",stroke:"var(--muted)","stroke-width":2.5},st);E("rect",{x:302,y:120,width:62,height:46,rx:6,fill:"#eceff1"},st);
  E("rect",{x:430,y:128,width:162,height:30,rx:6,fill:"#fafafa",stroke:"#90a4ae","stroke-width":1.5},st);
  TX(s,478,108,"T",{"text-anchor":"middle","font-size":17,class:"b"});TX(s,546,108,"C",{"text-anchor":"middle","font-size":17,class:"b"});TX(s,333,190,"dépôt de l'urine",{"text-anchor":"middle","font-size":13,class:"m"});TX(s,511,190,"fenêtre de lecture",{"text-anchor":"middle","font-size":13,class:"m"});
  const front=E("rect",{x:302,y:120,width:0,height:46,fill:"#f8bbd0",opacity:.55},s);
  const bT=E("rect",{x:475,y:130,width:7,height:26,fill:"#ad1457",opacity:0},s),bC=E("rect",{x:543,y:130,width:7,height:26,fill:"#ad1457",opacity:0},s);
  const drop=E("circle",{r:7,fill:"#f2d64b",stroke:"#b59b00","stroke-width":1.5,opacity:0},s);
  const res=TX(s,460,240,"Choisis une urine à tester.",{"text-anchor":"middle","font-size":17,class:"b"});
  const msg=live(box,"Choisis l'urine d'une des trois femmes.");let run=null;
  function test(i){if(run)run.stop=true;const w=W[i];sel.setAttribute("x",X0[i]-40);sel.setAttribute("opacity",1);front.setAttribute("width",0);bT.setAttribute("opacity",0);bC.setAttribute("opacity",0);res.textContent="Test en cours…";msg.textContent="Test de l'urine de "+w.n+"…";
    run=seq([[700,u=>{drop.setAttribute("opacity",u<1?1:0);drop.setAttribute("cx",lerp(X0[i],333,u));drop.setAttribute("cy",100-Math.sin(u*Math.PI)*60+u*43);}],
      [1500,u=>{front.setAttribute("width",316*u);}],[500,u=>{bC.setAttribute("opacity",u);bT.setAttribute("opacity",w.h>=SEUIL?u:0);}]],
      ()=>{const r=w.h>=SEUIL?"bandes C et T":"bande C seulement";res.textContent=w.n+" : "+r;msg.textContent="Résultat pour "+w.n+" : "+r+".";});}
  const bs=ctl(box,W.map((w,i)=>["Urine de "+w.n,b=>{press(bs,b);test(i);},1]));
  note(box,"Bandelette simplifiée : la bande T apparaît quand la quantité d'hCG dépasse le seuil du test.");
};

/* 2 · Quantité d'hCG dans l'urine après la fécondation */
ANIMS.hcg=(box)=>{
  note(box,"",true);
  const f=piece(HCG);
  const c=chart(box,{xmax:16,xstep:2,snap:.5,xlab:"Jours après la fécondation",ymin:0,ymax:125,ystep:25,ylab:"hCG dans l'urine (u.a.)",band:[SEUIL,125],bandLab:"détectée par le test",f,col:C_HCG,
    aria:"Quantité d'hCG dans l'urine en fonction du nombre de jours après la fécondation",read:(x,y)=>"Jour "+frn(x,1)+" : hCG ≈ "+frn(y,0)+" u.a., "+(y>=SEUIL?"détectée par le test.":"non détectée par le test.")});
  const msg=live(box,"Lance le tracé.");
  player(box,16,2.4,p=>{c.set(p);msg.textContent=p<=0?"Lance le tracé.":"Jour "+frn(p,1)+" après la fécondation";});
  const d=document.createElement("details");d.innerHTML='<summary class="btn ghost sm" style="list-style:none">Tableau des valeurs</summary><div class="tscroll" style="margin-top:8px"><table class="dtable"><thead><tr><th scope="col">Jour après la fécondation</th><th scope="col">hCG (u.a.)</th><th scope="col">Détectée par le test ?</th></tr></thead><tbody>'+
    [0,7,8,9,10,11,12,13,14,15,16].map(j=>{const v=f(j);return '<tr><th scope="row">'+j+'</th><td>'+frn(v,0)+'</td><td>'+(v>=SEUIL?"oui":"non")+'</td></tr>';}).join("")+'</tbody></table></div>';box.appendChild(d);
  note(box,"u.a. : unité arbitraire. Seuil du test : "+SEUIL+" u.a.");
};

/* 3 · Efficacité : grossesses non prévues pour 100 couples pendant un an */
const EFFI=[{n:"Aucune contraception",v:[85,85]},{n:"Préservatif",v:[13,2]},{n:"Pilule",v:[7,.3]},{n:"Stérilet au cuivre",v:[.8,.6]},{n:"Implant",v:[.1,.1]}];
ANIMS.effi=(box)=>{
  const s=stage(box,640,330,"100 couples pendant un an : les couples ayant une grossesse non prévue se colorent selon le moyen de contraception et la façon de l'utiliser");
  const ord=[...Array(100).keys()].sort((a,b)=>hash(a*13+5)-hash(b*13+5)),dots=[];
  for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10);dots.push(E("circle",{cx:34+c*29,cy:28+r*29,r:11,fill:"var(--surface-2)",stroke:"var(--muted)","stroke-width":1.5},s));}
  const tN=TX(s,470,46,"",{"text-anchor":"middle","font-size":18,class:"b"}),tU=TX(s,470,72,"",{"text-anchor":"middle","font-size":15,class:"m"}),tM=TX(s,470,118,"",{"text-anchor":"middle","font-size":16,class:"b"});
  TX(s,470,160,"Grossesses non prévues",{"text-anchor":"middle","font-size":15,class:"b"});const tV=TX(s,470,206,"",{"text-anchor":"middle","font-size":40,class:"b",fill:C_PINK}),tS=TX(s,470,234,"",{"text-anchor":"middle","font-size":14,class:"m"});
  E("circle",{cx:368,cy:290,r:9,fill:"var(--surface-2)",stroke:"var(--muted)","stroke-width":1.5},s);TX(s,384,295,"couple",{"font-size":14});E("circle",{cx:470,cy:290,r:9,fill:C_PINK,stroke:"var(--muted)","stroke-width":1.5},s);TX(s,486,295,"grossesse non prévue",{"font-size":14});
  const msg=live(box,"");let mi=0,us=0,P=0;
  function draw(){const v=EFFI[mi].v[us],k=Math.floor(v*Math.min(12,P)/12+1e-9);dots.forEach((d,i)=>d.setAttribute("fill",ord.indexOf(i)<k?C_PINK:"var(--surface-2)"));
    tN.textContent=EFFI[mi].n;tU.textContent=us?"utilisation parfaite":"utilisation courante";tM.textContent="Mois : "+Math.floor(P)+" / 12";
    const done=P>=12;tV.textContent=done?frn(v,1)+" / 100":P>0?k+" / 100":"?";tS.textContent=done&&v<1?"moins d'un couple sur 100 (≈ "+frn(v*10,0)+" sur 1 000)":done?"couples en un an":"";
    msg.textContent=P<=0?"Choisis un moyen et une utilisation, puis lance l'année.":done?EFFI[mi].n+", "+(us?"utilisation parfaite":"utilisation courante")+" : "+frn(v,1)+" grossesse"+(v>=2?"s":"")+" non prévue"+(v>=2?"s":"")+" pour 100 couples en un an.":"Mois "+Math.floor(P)+" sur 12…";}
  let pl=null;const rs=()=>{if(pl)pl.bs[2].click();else draw();};
  const b1=ctl(box,EFFI.map((e,i)=>[e.n,b=>{press(b1,b);mi=i;rs();},1]));press(b1,b1[0]);
  const b2=ctl(box,[["Utilisation courante",b=>{press(b2,b);us=0;rs();},1],["Utilisation parfaite",b=>{press(b2,b);us=1;rs();},1]]);press(b2,b2[0]);
  pl=player(box,12,2.4,p=>{P=p;draw();});draw();
  const d=document.createElement("details");d.innerHTML='<summary class="btn ghost sm" style="list-style:none">Tableau des valeurs</summary><div class="tscroll" style="margin-top:8px"><table class="dtable"><thead><tr><th scope="col">Moyen</th><th scope="col">Utilisation courante</th><th scope="col">Utilisation parfaite</th></tr></thead><tbody>'+
    EFFI.map(e=>'<tr><th scope="row">'+esc(e.n)+'</th><td>'+frn(e.v[0],1)+'</td><td>'+frn(e.v[1],1)+'</td></tr>').join("")+'</tbody></table></div>';box.appendChild(d);
  note(box,"Données réelles : nombre de grossesses non prévues pour 100 couples pendant la première année d'utilisation. Utilisation courante : avec les oublis et les erreurs ; utilisation parfaite : toujours bien utilisé. D'après Trussell et coll., Contraceptive Technology (2018), repris par le Guttmacher Institute (2020).");
};

/* 4 · Expérience des verres : propagation d'une IST */
ANIMS.verres=(box)=>{
  const s=stage(box,640,462,"Seize verres numérotés ; à chaque tour, les verres échangent du liquide deux par deux ; le révélateur colore en rose les verres contaminés");
  const pos=i=>[95+(i%4)*150,72+Math.floor(i/4)*96];
  const LN=G(s),CUPS=[];
  for(let i=0;i<16;i++){const p=pos(i),g=G(s,{transform:"translate("+p[0]+" "+p[1]+")"});const liq=E("path",{d:"M-20.2 -6 L20.2 -6 L17 26 L-17 26Z",fill:"#e1f5fe"},g);E("path",{d:"M-23 -30 L23 -30 L18 27 L-18 27Z",fill:"none",stroke:"var(--ink)","stroke-width":2.2},g);
    TX(g,0,50,"n°"+(i+1),{"text-anchor":"middle","font-size":18,class:"b"});CUPS.push({g,liq});}
  const drops=[0,1].map(()=>E("circle",{r:5,fill:"#4fc3f7",stroke:"var(--ink)","stroke-width":1,opacity:0},s));
  const indic=E("circle",{r:6,fill:"#ad1457",opacity:0},s);
  const sit=TX(s,320,450,"",{"text-anchor":"middle","font-size":18,class:"b"});
  const msg=live(box,""),sr=document.createElement("p");sr.className="sr";sr.setAttribute("aria-live","polite");box.appendChild(sr);
  const SIT=["Personne ne se protège","Une paire sur deux se protège","Tout le monde se protège"];
  let mode=0,tour=0,rev=false,busy=null;
  function reset(){if(busy)busy.stop=true;busy=null;tour=0;rev=false;LN.innerHTML="";CUPS.forEach(c=>c.liq.setAttribute("fill","#e1f5fe"));drops.forEach(d=>d.setAttribute("opacity",0));indic.setAttribute("opacity",0);sr.textContent="";upd("Situation : "+SIT[mode].toLowerCase()+". Fais le tour n°1.");}
  function upd(m){sit.textContent=SIT[mode]+" · tour "+tour+" / 3"+(rev?" · révélateur ajouté":"");bT.textContent=tour<3?"▶ Faire le tour n°"+(tour+1):"Les 3 tours sont faits";bT.disabled=tour>=3||!!busy||rev;bR.disabled=tour<3||rev||!!busy;if(m)msg.textContent=m;}
  function round(){if(busy||tour>=3)return;const T=VERRES.tours[tour];LN.innerHTML="";const steps=[];
    T.forEach((pr,i)=>{const a=pos(pr[0]),b=pos(pr[1]),pt=protege(mode,i);let ln=null;
      steps.push([RM?1:420,u=>{if(!ln){ln=E("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:pt?"var(--muted)":"var(--teal)","stroke-width":3,"stroke-dasharray":pt?"6 5":""},LN);if(pt)TX(LN,(a[0]+b[0])/2,(a[1]+b[1])/2+7,"🛡",{"text-anchor":"middle","font-size":20});}
        const v=pt?Math.sin(u*Math.PI)*.42:u;drops[0].setAttribute("cx",lerp(a[0],b[0],v));drops[0].setAttribute("cy",lerp(a[1],b[1],v));drops[1].setAttribute("cx",lerp(b[0],a[0],v));drops[1].setAttribute("cy",lerp(b[1],a[1],v));drops.forEach(d=>d.setAttribute("opacity",u<1?1:0));
        if(u>=1)ln.setAttribute("opacity",.35);}]);});
    busy=seq(steps,()=>{busy=null;tour++;upd(tour<3?"Tour "+tour+" terminé : rien ne se voit, tous les verres ont le même aspect. Fais le tour n°"+(tour+1)+".":"Les 3 tours sont faits. Ajoute le révélateur.");});upd();}
  function reveal(){if(busy||tour<3||rev)return;const C=contamines(mode,3),steps=[];
    for(let i=0;i<16;i++){const p=pos(i);steps.push([RM?1:130,u=>{indic.setAttribute("opacity",u<1?1:0);indic.setAttribute("cx",p[0]);indic.setAttribute("cy",p[1]-60+u*50);if(u>=1&&C.has(i))CUPS[i].liq.setAttribute("fill",C_PINK);}]);}
    busy=seq(steps,()=>{busy=null;rev=true;upd("Révélateur ajouté : les verres contaminés sont devenus roses. Compte-les.");sr.textContent="Verres roses : "+[...C].sort((a,b)=>a-b).map(i=>"n°"+(i+1)).join(", ")+".";});upd();}
  const bm=ctl(box,SIT.map((n,i)=>[n,b=>{press(bm,b);mode=i;reset();},1]));press(bm,bm[0]);
  const ba=ctl(box,[["▶ Faire le tour n°1",()=>round()],["🧪 Ajouter le révélateur",()=>reveal()],["↺ Recommencer",()=>reset()]]);const bT=ba[0],bR=ba[1];
  reset();
  note(box,"Modèle : chaque échange représente un rapport sexuel ; 🛡 = échange protégé par un préservatif. Un verre rose représente une personne infectée.");
};

/* 5 · La fécondation in vitro (FIV) et l'ICSI */
ANIMS.fiv=(box)=>{
  const s=stage(box,640,330,"Fécondation in vitro en quatre étapes : prélèvement des ovules, fécondation dans une boîte, développement des embryons, transfert d'un embryon dans l'utérus");
  const ZT=[["1 · Prélèvement","des ovules"],["2 · Fécondation","dans une boîte"],["3 · Culture","2 à 5 jours"],["4 · Transfert","dans l'utérus"]],zb=[];
  ZT.forEach((z,i)=>{zb.push(E("rect",{x:i*160+4,y:4,width:152,height:322,rx:12,fill:"var(--surface-2)",stroke:"var(--line)","stroke-width":2},s));TX(s,i*160+80,28,z[0],{"text-anchor":"middle","font-size":15,class:"b"});TX(s,i*160+80,47,z[1],{"text-anchor":"middle","font-size":14});
    if(i)E("path",{d:"M"+(i*160-7)+" 300 l12 8 l-12 8z",fill:"var(--muted)"},s);});
  /* 1 · ovaire et aiguille */
  E("ellipse",{cx:80,cy:160,rx:52,ry:36,fill:"#fde7d6",stroke:"#c98b6b","stroke-width":2.5},s);const F1=[[58,150],[94,142],[88,176]];F1.forEach(p=>E("circle",{cx:p[0],cy:p[1],r:12,fill:"#f5d76e",stroke:"#a8674a","stroke-width":1.5},s));
  const needle=E("line",{x1:30,y1:300,x2:30,y2:300,stroke:"#607d8b","stroke-width":3,"stroke-linecap":"round"},s);TX(s,80,250,"aiguille",{"text-anchor":"middle","font-size":13,class:"m"});
  /* 2 · boîte */
  E("ellipse",{cx:240,cy:180,rx:64,ry:42,fill:"#e1f5fe",stroke:"#4fa3d1","stroke-width":2.5},s);const D2=[[214,170],[250,196],[268,162]];
  const pip=G(s,{opacity:0});E("path",{d:"M0 0 L60 40",stroke:"#78909c","stroke-width":3,fill:"none"},pip);TX(s,240,250,"boîte de culture",{"text-anchor":"middle","font-size":13,class:"m"});
  /* 3 · embryon agrandi */
  E("circle",{cx:400,cy:170,r:58,fill:"#e1f5fe",stroke:"#4fa3d1","stroke-width":2.5},s);const em3=G(s,{opacity:0});const dj=TX(s,400,262,"",{"text-anchor":"middle","font-size":16,class:"b"});TX(s,400,284,"étuve à 37 °C",{"text-anchor":"middle","font-size":13,class:"m"});
  /* 4 · utérus */
  E("path",{d:"M508 112 Q560 96 612 112 Q620 190 578 244 H542 Q500 190 508 112Z",fill:"#c2185b",opacity:.85},s);E("path",{d:"M524 122 Q560 112 596 122 Q596 182 566 228 H554 Q524 182 524 122Z",fill:"#fff5f7"},s);
  TX(s,560,284,"utérus",{"text-anchor":"middle","font-size":13,class:"m"});const cath=E("line",{x1:560,y1:320,x2:560,y2:320,stroke:"#607d8b","stroke-width":3,"stroke-linecap":"round"},s);const em4=G(s,{opacity:0}),halo4=E("circle",{cx:590,cy:170,r:0,fill:"#f48fb1",opacity:.55},s);s.appendChild(em4);
  /* ovules et spermatozoïdes mobiles */
  const OV=F1.map(()=>{const g=G(s,{opacity:0});E("circle",{r:8,fill:C_OV,stroke:"#8a6500","stroke-width":1.5},g);const ring=E("circle",{r:11,fill:"none",stroke:"#8a6500","stroke-width":1.3,opacity:0},g);return {g,ring};});
  const SPZ=[];for(let i=0;i<12;i++)SPZ.push({o:sperm(s,.5),k:i,tgt:i%3,a:hash(i+9)*Math.PI*2});
  const msg=live(box,"");let P=0,t=0,icsi=false,emN=-1,em4N=-1;
  function draw(){zb.forEach((z,i)=>z.setAttribute("stroke",P>0&&Math.min(3,Math.floor(P))===i&&P<4?"var(--teal)":"var(--line)"));zb.forEach((z,i)=>z.setAttribute("stroke-width",P>0&&Math.min(3,Math.floor(P))===i&&P<4?4:2));
    /* 1 */const u1=seg(P,0,1);needle.setAttribute("x2",lerp(30,F1[1][0],seg(u1,0,.3)));needle.setAttribute("y2",lerp(300,F1[1][1]+12,seg(u1,0,.3)));needle.setAttribute("opacity",P<1.05?1:0);
    OV.forEach((o,i)=>{let x,y,op=1;const a=seg(u1,.3+i*.1,.55+i*.1),b=seg(P,.8,1.1);
      if(P<=0||a<=0){x=F1[i][0];y=F1[i][1];op=P>0?1:0;}else if(b<=0){x=lerp(F1[i][0],30,a);y=lerp(F1[i][1],300,a);op=a<1?1:0;}else{x=lerp(60,D2[i][0],b);y=lerp(300,D2[i][1],b)-Math.sin(b*Math.PI)*80;}
      if(P>=1.1){x=D2[i][0];y=D2[i][1];op=P<2.6?1:0;}o.g.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+")");o.g.setAttribute("opacity",op);o.ring.setAttribute("opacity",P>=1.8?1:0);});
    /* 2 */const u2=seg(P,1.1,2);
    pip.setAttribute("opacity",icsi&&P>1.1&&P<2.05?1:0);if(icsi){const j=Math.min(2,Math.floor(u2*3)),v=(u2*3)%1,tg=D2[j];pip.setAttribute("transform","translate("+(tg[0]+60-Math.sin(Math.min(1,v)*Math.PI)*52).toFixed(1)+" "+(tg[1]+40-Math.sin(Math.min(1,v)*Math.PI)*35).toFixed(1)+")");}
    SPZ.forEach(q=>{const tg=D2[q.tgt];let x,y,op=0,ang=0;
      if(!icsi){const r=lerp(70,13,ease(seg(u2,.05,.75)));x=tg[0]+Math.cos(q.a)*r*(q.k<3?lerp(1,0,seg(u2,.75,.9)):1);y=tg[1]+Math.sin(q.a)*r*.7*(q.k<3?lerp(1,0,seg(u2,.75,.9)):1);ang=q.a*180/Math.PI+180;op=P>1.1&&P<2.6?(q.k<3?1-seg(u2,.85,.95):1-seg(P,2,2.6)):0;}
      else if(q.k<3){const v=seg(u2,q.k/3,(q.k+1)/3);x=lerp(tg[0]+26,tg[0],ease(seg(v,.3,.6)));y=lerp(tg[1]+18,tg[1],ease(seg(v,.3,.6)));ang=215;op=P>1.1&&v>.25&&v<.62?1:0;}
      q.o.set(x||0,y||0,ang,t);q.o.g.setAttribute("opacity",op);});
    /* 3 */const day=seg(P,2.1,2.9)*5;if(P>=2.05&&P<3.9){const n=nCells(day<.5?0.5:day-.1);if(n!==emN){emN=n;embryo(em3,n);}em3.setAttribute("transform","translate(400 170) scale(4.2)");em3.setAttribute("opacity",1);dj.textContent="Jour "+Math.max(1,Math.ceil(day-1e-6));}else{em3.setAttribute("opacity",0);dj.textContent="";}
    /* 4 */const u4=seg(P,3,4);cath.setAttribute("y2",lerp(320,176,seg(u4,0,.35)-seg(u4,.55,.8)));cath.setAttribute("opacity",P>3&&u4<.8?1:0);
    if(P>=3.05){if(em4N<0){em4N=0;embryo(em4,0);}let x=560,y=lerp(320,176,seg(u4,0,.35));if(u4>.8){x=lerp(560,596,ease(seg(u4,.8,1)));y=176;}em4.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+")");em4.setAttribute("opacity",1);halo4.setAttribute("cx",x);halo4.setAttribute("cy",y);halo4.setAttribute("r",seg(u4,.85,1)*17);}else{em4.setAttribute("opacity",0);halo4.setAttribute("r",0);}
    msg.textContent=P<=0?"Lance l'animation : 4 étapes.":P<1?"1 · Après un traitement hormonal, plusieurs ovules mûrissent ; on les prélève dans l'ovaire avec une fine aiguille.":P<2.05?(icsi?"2 · ICSI : un seul spermatozoïde est injecté directement dans chaque ovule, avec une micropipette.":"2 · FIV : les ovules sont placés dans une boîte avec des spermatozoïdes ; un spermatozoïde entre dans chaque ovule."):P<3?"3 · Les cellules-œufs se divisent : les embryons se développent 2 à 5 jours.":P<4?"4 · Un embryon est déposé dans l'utérus à l'aide d'un fin tube.":"Fin : l'embryon peut s'implanter dans la muqueuse (nidation). Change de technique et compare l'étape 2.";}
  if(!RM)loop(dt=>{t+=dt;draw();});
  let pl=null;const bs=ctl(box,[["FIV classique",b=>{press(bs,b);icsi=false;if(pl)pl.bs[2].click();},1],["ICSI",b=>{press(bs,b);icsi=true;if(pl)pl.bs[2].click();},1]]);press(bs,bs[0]);
  pl=player(box,4.3,.36,p=>{P=p;draw();});draw();
  note(box,"Schéma simplifié : cellules agrandies, pas à l'échelle.");
};
