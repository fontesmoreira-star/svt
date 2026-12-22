/* 5 · Le bloc des Tonga : 581 vrais séismes, un bloc de 1 250 × 1 000 × 700 km à l'échelle, en canvas 2D (projection calculée ici, sans bibliothèque).
   Données : foyers = jeu « quakes » de R (J. Woodhouse, Harvard) ; îles = Natural Earth ; fosse = P. Bird, 2003. Voir atelier/foyers3d_donnees.py. */
const FO=/*FO_DATA*/null/*FIN*/;
const FOQ={
 q1:{t:"Sur la carte colorée, quand on s'éloigne de la fosse vers l'ouest, que deviennent les foyers ?",
  o:["Ils sont de plus en plus profonds.","Ils sont de moins en moins profonds.","Ils restent à la même profondeur."],
  fb:["Près de la fosse, les foyers sont peu profonds. Vers les îles Fidji, ils dépassent 500 km.","Compare les couleurs près de la fosse et près des îles Fidji, puis relis la légende.","Compare les couleurs près de la fosse et près des îles Fidji : sont-elles les mêmes ?"]},
 q2:{t:"L'asthénosphère est peu rigide. Pourquoi y a-t-il quand même ici des séismes à plus de 500 km de profondeur ?",
  o:["Une plaque froide et rigide s'enfonce jusque-là : les séismes se produisent dans cette plaque.","L'asthénosphère devient froide et rigide sous les océans : les séismes s'y produisent partout.","Les séismes nés près de la surface s'enfoncent peu à peu : leur foyer descend avec le temps."],
  fb:["Les foyers dessinent la plaque pacifique, qui plonge sous les îles Tonga. C'est ainsi que les géologues ont repéré les plaques en subduction.","Si c'était le cas, les foyers seraient dispersés dans tout le bloc. Regarde-le de côté.","Un foyer ne se déplace pas : c'est l'endroit où un séisme s'est produit, une seule fois."]}};
ANIMS.foyers=(box,api)=>{
  if(!api.solved()){box.innerHTML='<p class="kicker">Pour aller plus loin · non noté</p><p>🔒 Un bloc en 3D avec de vrais séismes s\'ouvre quand l\'ordre de la question précédente est juste.</p>';api.onSolve(()=>{box.innerHTML="";ANIMS.foyers(box,{solved:()=>true,onSolve(){}});});return;}
  const K=S.fo=S.fo&&typeof S.fo==="object"?S.fo:{},R=Math.PI/180,KX=1.112*Math.cos(20.5*R),KY=1.112,BX=6*100*KX,BY=4.5*100*KY,BZ=700,SEUIL=65;
  const bin=atob(FO.q),N=bin.length/8,i16=(o)=>{const v=bin.charCodeAt(o)|bin.charCodeAt(o+1)<<8;return v>32767?v-65536:v;},P=Array.from({length:N},(_,i)=>({y:i16(8*i)*KY,x:i16(8*i+2)*KX,z:i16(8*i+4),m:i16(8*i+6)/10}));
  const map=p=>p.map(([x,y])=>[x*KX,y*KY]),ILES=FO.iles.map(map),FOSSE=map(FO.fosse),COL=z=>z<70?0:z<300?1:2,CC=["#ffe066","#ff8c42","#c58bff"],CN=["moins de 70 km","de 70 à 300 km","plus de 300 km"];
  const VUE={carte:["Carte (de dessus)",0,90],biais:["De biais",38,24],cote:["De côté",0,0]};
  let az=0,el=90,dep=0,vk="carte",tr=false,pos=0,inc=20,sel=-1,W=0,Hh=0,mv=null;
  box.innerHTML='<p class="kicker">Pour aller plus loin · non noté</p><h3 style="font-size:1.1rem;font-weight:800">Sous la fosse des Tonga</h3><p>Voici '+N+' <b>vrais séismes</b>, enregistrés dans le Pacifique, près des îles Fidji et Tonga. Le <b>foyer</b> est l\'endroit où un séisme se produit, en profondeur. L\'<b>épicentre</b> est le point situé juste au-dessus, à la surface.</p>'+
   '<div class="fo-w"><canvas tabindex="0" role="img"></canvas><div class="fo-t"><button class="ibtn" data-r="-1" aria-label="Tourner le bloc vers la gauche">⟲</button><button class="ibtn" data-r="1" aria-label="Tourner le bloc vers la droite">⟳</button></div></div>'+
   '<p class="alive" aria-live="polite"></p><p class="fo-l" hidden>'+CC.map((c,i)=>'<span><i style="background:'+c+'"></i>'+CN[i]+'</span>').join("")+'</p><div class="actl" data-a></div><div data-s></div><div class="stack" data-c></div>'+
   '<p class="anote">Bloc à l\'échelle : 1 250 km sur 1 000 km, et 700 km de profondeur. Séismes de magnitude 4 ou plus, enregistrés à partir de 1964 ; ceux de moins de 40 km de profondeur ne sont pas dans ce relevé. Données : J. Woodhouse (Harvard), Natural Earth, P. Bird (2003).</p>';
  const q=s=>box.querySelector(s),cv=q("canvas"),cx=cv.getContext("2d"),msg=q(".alive"),leg=q(".fo-l"),ac=q("[data-a]"),sl=q("[data-s]"),car=q("[data-c]"),dpr=Math.min(2,window.devicePixelRatio||1);
  /* projection orthographique : azimut az (0 = vu du sud), élévation el (90 = vu de dessus) ; renvoie [écran x, écran y, proximité] */
  let ca,sa,ce,se,SC,OX,OY;
  function cam(){ca=Math.cos(az*R);sa=Math.sin(az*R);ce=Math.cos(el*R);se=Math.sin(el*R);const hw=BX*Math.abs(ca)+BY*Math.abs(sa),hd=(BX*Math.abs(sa)+BY*Math.abs(ca))*se,vh=2*hd+BZ*ce,mg=W<480?44+30*ce:120;SC=Math.min((W-mg)/(2*hw),(Hh-62-22*ce)/vh);OX=W/2+(ce>.25?(W<480?14:22):0);OY=Hh/2-BZ*ce*SC/2+4+12*ce;}
  const pr=(x,y,z)=>{const h=-x*sa+y*ca;return [OX+(x*ca+y*sa)*SC,OY+(z*ce-h*se)*SC,-h*ce-z*se];};
  const part=()=>{const a=inc*R,s=Math.sin(a),c=Math.cos(a);let n=0;P.forEach(p=>{const u=p.x*Math.cos(az*R)+p.y*Math.sin(az*R);p.in=Math.abs((u-pos)*s+p.z*c)<=50;if(p.in)n++;});return Math.round(100*n/N);};
  function draw(){
    if(!W)return;cam();const g=cx,F=Math.max(12,Math.min(17,W/30));g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle="#0b1a2c";g.fillRect(0,0,W,Hh);g.lineJoin="round";g.lineCap="round";
    const L=(pts,col,w,dash,close,fill)=>{g.beginPath();pts.forEach((p,i)=>{const a=pr(...p);i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]);});if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill();}if(col){g.setLineDash(dash||[]);g.strokeStyle=col;g.lineWidth=w;g.stroke();g.setLineDash([]);}};
    const T=(t,x,y,col,al,wt,f)=>{g.font=(wt||700)+" "+(f||F)+"px system-ui,-apple-system,'Segoe UI',sans-serif";g.textAlign=al||"center";g.textBaseline="middle";const w=g.measureText(t).width;x=al==="right"?Math.max(w+3,x):al==="left"?Math.min(W-w-3,x):Math.max(w/2+3,Math.min(W-w/2-3,x));g.lineWidth=4;g.strokeStyle="#0b1a2c";g.strokeText(t,x,y);g.fillStyle=col||"#f2f6fb";g.fillText(t,x,y);};
    const C=[[-BX,-BY],[BX,-BY],[BX,BY],[-BX,BY]],near=C.map(([x,y])=>pr(x,y,0)[2]),vert=ce>.12;
    /* faces du fond, avec une ligne tous les 100 km */
    if(vert)C.forEach((a,i)=>{const b=C[(i+1)%4],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,av=-(-mx*sa+my*ca);if(av<=1){L([[...a,0],[...b,0],[...b,BZ],[...a,BZ]],"#3f5f80",1.2,null,true,"rgba(70,110,150,.13)");for(let z=100;z<BZ;z+=100)L([[...a,z],[...b,z]],"rgba(140,175,210,.28)",1);}});
    /* la plaque tracée par l'élève : 100 km d'épaisseur */
    if(tr){const a=inc*R,s=Math.sin(a),c=Math.cos(a),X=(u,z)=>[OX+u*SC,OY+z*SC],B=BX*Math.abs(ca)+BY*Math.abs(sa),e=50/s;g.save();g.beginPath();g.rect(OX-B*SC,OY,2*B*SC,BZ*SC);g.clip();g.beginPath();[[pos-e,0],[pos+e,0],[pos+e-BZ*c/s,BZ],[pos-e-BZ*c/s,BZ]].forEach((p,i)=>{const z=X(...p);i?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1]);});g.closePath();g.fillStyle="rgba(150,185,205,.38)";g.fill();g.strokeStyle="#cfe3ee";g.lineWidth=2;g.stroke();g.restore();}
    const top=()=>{L(C.map(p=>[...p,0]),"#7fb2e6",1.6,null,true,"rgba(58,120,180,"+(.28+.3*se).toFixed(2)+")");ILES.forEach(p=>L(p.map(a=>[...a,0]),"#f3e6bd",.8,null,true,"#d9c78f"));L(FOSSE.map(a=>[...a,0]),"#ff5a4d",3.2);};
    const pts=()=>{P.map((p,i)=>{const a=pr(p.x,p.y,p.z*dep);return [a[2],a[0],a[1],p,i];}).sort((a,b)=>a[0]-b[0]).forEach(([,x,y,p,i])=>{p.sx=x;p.sy=y;g.beginPath();g.arc(x,y,(1.7+(p.m-4)*1.25)*(W<480?.85:1.15),0,7);g.globalAlpha=tr&&!p.in?.4:.95;g.fillStyle=dep>.02?CC[COL(p.z)]:"#ffffff";g.fill();g.strokeStyle="rgba(8,18,32,.75)";g.lineWidth=.8;g.stroke();g.globalAlpha=1;});};
    if(el>45){top();pts();}else{pts();top();}
    if(vert)C.forEach((a,i)=>{const b=C[(i+1)%4];if(-(-(a[0]+b[0])/2*sa+(a[1]+b[1])/2*ca)>1)L([[...a,0],[...b,0],[...b,BZ],[...a,BZ]],"#5f86ad",1.4,null,true);});
    /* graduations de profondeur sur l'arête la plus à gauche */
    if(ce>.5){const l=C.map(p=>[pr(...p,0)[0],p]).sort((a,b)=>a[0]-b[0])[0][1];const st=700*SC*ce/7<F*1.05?200:100;for(let z=0;z<=700;z+=st){const a=pr(...l,z);g.strokeStyle="#cfe0f0";g.lineWidth=1.5;g.beginPath();g.moveTo(a[0]-5,a[1]);g.lineTo(a[0],a[1]);g.stroke();T(z===0?"0 km":String(z),a[0]-8,a[1],"#cfe0f0","right",600,F*.86);}}
    /* repères */
    const M=[["Ouest",-BX,0],["Est",BX,0],["Nord",0,BY],["Sud",0,-BY]];M.forEach(([n,x,y])=>{const k=n==="Ouest"||n==="Est"?1.05:1.09,a=pr(x*k,y*k,0),o=pr(0,0,0);if(Math.hypot(a[0]-o[0],a[1]-o[1])>60&&(se>.2||(y===0)===(Math.abs(ca)>.7)))T(n,a[0],a[1]-(se<.7?F*1.05:0),"#9fc3e6","center",700,F*.92);});
    const fa=pr(FOSSE[4][0],FOSSE[4][1],0);if(se>.3||tr||el<10)T("fosse",fa[0]+(se>.6?F*.9:0),fa[1]-F*(se>.6?0:2.1),"#ff9a90",se>.6?"left":"center",800,F*.95);
    if(se>.55)[["Fidji",-505,265],["Tonga",225,-60]].forEach(([n,x,y])=>{const a=pr(x,y,0);T(n,a[0],a[1],"#fff4cf","center",800,F*.95);});
    if(sel>=0){const p=P[sel];g.beginPath();g.arc(p.sx,p.sy,9,0,7);g.strokeStyle="#fff";g.lineWidth=2.5;g.stroke();if(dep>.9&&ce>.2){const a=pr(p.x,p.y,0);g.setLineDash([4,4]);g.beginPath();g.moveTo(p.sx,p.sy-9);g.lineTo(a[0],a[1]);g.stroke();g.setLineDash([]);}}
    cv.setAttribute("aria-label",(el>60?"Carte vue de dessus":"Bloc vu "+(el<10?"de côté":"de biais"))+" : "+N+" séismes près des îles Fidji et Tonga. Flèches du clavier pour tourner.");
  }
  function say(){
    if(sel>=0){const p=P[sel];return "Séisme de magnitude "+frn(p.m,1)+(dep?" · foyer à "+p.z+" km de profondeur.":" · épicentre, vu de dessus.");}
    if(tr){const n=part();return n+" % des foyers sont dans ta plaque. "+(n>=SEUIL?"Bravo : ils dessinent bien une plaque qui plonge.":"Objectif : "+SEUIL+" %. Règle la plaque, et tourne encore le bloc avec ⟲ et ⟳ si les foyers ne sont pas bien alignés.");}
    if(!dep)return "Chaque point blanc est un épicentre. À quelle profondeur ces séismes se sont-ils produits ?";
    return vk==="carte"?"La couleur indique la profondeur. Touche un point pour la lire.":"Tourne le bloc : glisse un doigt vers la gauche ou la droite, ou touche ⟲ et ⟳.";
  }
  const all=()=>{const m=say();draw();msg.textContent=m;};
  function to(t,ms,done){if(mv)mv.on=false;const f={az,el,dep},d=t.az===undefined?az:t.az;mv=tween(ms||900,u=>{az=lerp(f.az,d,u);if(t.el!==undefined)el=lerp(f.el,t.el,u);if(t.dep!==undefined)dep=lerp(f.dep,t.dep,u);if(cv.isConnected){if(tr)part();draw();}},()=>{mv=null;if(cv.isConnected){all();if(done)done();}});}
  function look(k){sel=-1;vk=k;tr=false;if(k==="carte"&&!K.d){K.d=1;save();carnet();}to({az:VUE[k][1],el:VUE[k][2]});ui();}
  const lim=()=>{if(tr)az=Math.max(-60,Math.min(60,az));else az=((az+540)%360)-180;};
  const turn=(a,b)=>{if(mv){mv.on=false;mv=null;dep=dep>0?1:0;}sel=-1;if(el>60&&!b){el=24;vk="";ui();}az+=a;if(b)el=Math.max(0,Math.min(90,el+b));lim();if(vk&&!tr){vk="";ui();}all();bravo();};
  function bravo(){if(tr&&!K.m&&part()>=SEUIL){K.m=1;save();carnet();}}
  function ui(){
    leg.hidden=!dep;ac.innerHTML="";const mk=(t,on,f,cls)=>{const b=document.createElement("button");b.className="btn sm"+(cls===""?"":" ghost");b.innerHTML=t;if(on!==null)b.setAttribute("aria-pressed",on?"true":"false");b.onclick=f;ac.appendChild(b);return b;};
    if(!dep){mk("⬇ Montrer la profondeur des foyers",null,()=>{sel=-1;vk="biais";dep=.001;ui();to({az:VUE.biais[1],el:VUE.biais[2],dep:1},2200);},"");sl.innerHTML="";return;}
    Object.keys(VUE).forEach(k=>mk(VUE[k][0],vk===k&&!tr,()=>look(k)));mk("✏️ Tracer la plaque",tr,()=>{sel=-1;if(tr){tr=false;look("biais");return;}tr=true;vk="";lim();const a=Math.abs(az)>60?0:az;to({az:a,el:0},700);ui();});
    if(tr&&!sl.firstChild){slider(sl,"Endroit où la plaque commence à plonger",-600,600,pos,10,v=>{pos=v;sel=-1;all();bravo();});slider(sl,"Inclinaison de la plaque vers l'ouest : "+inc+"°",10,85,inc,1,v=>{inc=v;sel=-1;sl.lastChild.querySelector("label").textContent="Inclinaison de la plaque vers l'ouest : "+v+"°";all();bravo();});}else if(!tr)sl.innerHTML="";
  }
  function carnet(){
    const ok=t=>'<span class="mk ok">✓ fait</span>',Q=(id)=>{const z=FOQ[id],v=K[id];return '<div class="part"><p class="pq">'+esc(z.t)+'</p><div class="opts" role="group">'+perm(3,seedOf("fo"+id)).map(i=>'<button class="opt radio'+(v===i?(i?" badm":" okm"):"")+'" data-q="'+id+i+'" aria-pressed="'+(v===i)+'"><span class="ck" aria-hidden="true">'+(v===i?"✓":"")+'</span><span style="flex:1;min-width:0">'+esc(z.o[i])+'</span></button>').join("")+'</div>'+(v===undefined?"":'<div class="fb '+(v?"bad":"ok")+'"><strong>'+(v?"✗ Pas encore.":"✓ Juste !")+'</strong> '+esc(z.fb[v])+'</div>')+'</div>';};
    const M=[["Montre la profondeur des foyers, puis reviens à la carte et lis les couleurs.",K.d,"q1"],["Tourne le bloc jusqu'à voir les foyers alignés, puis trace la plaque : au moins "+SEUIL+" % des foyers doivent être dedans.",K.m,"q2"]];
    car.innerHTML='<p class="pq">Mon carnet de recherche</p>'+M.map(([t,d,id],i)=>'<div class="mrow"><p><b>'+(i+1)+'.</b> '+esc(t)+' '+(d?ok():"")+'</p>'+(d?Q(id):"")+'</div>').join("");
    car.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{K[b.dataset.q.slice(0,2)]=+b.dataset.q.slice(2);save();carnet();const n=car.querySelector('[data-q="'+b.dataset.q+'"]');if(n)n.focus({preventScroll:true});});
  }
  function size(){const w=cv.parentNode.clientWidth;if(!w)return;W=Math.max(260,w);Hh=Math.round(Math.min(W<480?W*.98:W*.66,Math.max(300,window.innerHeight*.62)));cv.width=W*dpr;cv.height=Hh*dpr;cv.style.height=Hh+"px";}
  let pt=null;cv.addEventListener("pointerdown",e=>{pt={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,m:false,t:e.pointerType};try{cv.setPointerCapture(e.pointerId);}catch(x){}});
  cv.addEventListener("pointermove",e=>{if(!pt)return;if(!pt.m&&Math.hypot(e.clientX-pt.x0,e.clientY-pt.y0)<8)return;pt.m=true;const dx=e.clientX-pt.x,dy=e.clientY-pt.y;pt.x=e.clientX;pt.y=e.clientY;if(!dep)return;turn(-dx*(tr?.2:.45),!tr&&pt.t==="mouse"?dy*.35:0);});
  cv.addEventListener("pointerup",e=>{if(!pt)return;const m=pt.m;pt=null;if(m)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*Hh/r.height;let b=22,n=-1;P.forEach((p,i)=>{const d=Math.hypot(p.sx-x,p.sy-y);if(d<b){b=d;n=i;}});sel=n;all();});cv.addEventListener("pointercancel",()=>{pt=null;});
  cv.addEventListener("keydown",e=>{const m={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];if(!m||!dep||(tr&&m[1]))return;e.preventDefault();turn(...m);});
  box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{if(!dep){msg.textContent="Montre d'abord la profondeur des foyers.";return;}turn((tr?10:15)*b.dataset.r);});
  size();ui();carnet();all();if(window.ResizeObserver){let lw=W;const ro=new ResizeObserver(()=>{const w=cv.parentNode.clientWidth;if(w&&Math.abs(w-lw)>2){lw=w;size();draw();}});ro.observe(cv.parentNode);CLEAN.push(()=>ro.disconnect());}
};

