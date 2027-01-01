/* Parcours complet des 4 pages de la séance 5 (Cours Miya, physique-chimie), avec des erreurs prévues.
     node parcours.js [DOSSIER]            compare le bilan et la sauvegarde à reference.json
     node parcours.js --noter DOSSIER      écrit reference.json (fait avec les pages d'avant la refonte visuelle du 01/01/2027)
   Contrôle à chaque écran : aucune erreur de script, aucun débordement horizontal. Variables : L, H (taille), FS (taille du texte), HC=1, RM=1, SOMBRE=1. */
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");
const noter=process.argv[2]==="--noter",DIR=path.resolve(process.argv[noter?3:2]||path.join(__dirname,"../../../cours-miya/physique-chimie/ch4-tableau-periodique"));
const REF=path.join(__dirname,"reference.json"),E=process.env,L=+(E.L||820),H=+(E.H||1180);
const P={memo:["seance-5-memo-anime","memo-s5-tableau-v1"],rush:["seance-5-electron-rush","s5-electron-rush-v1"],qcm:["seance-5-qcm","qcm-s5-tableau-v1"],devoir:["seance-5-devoir","s5-tableau-devoir-v1"]};
const A=path.join(__dirname,"../../pc/"),lire=f=>fs.readFileSync(A+f+".js","utf8");
global.PC={ic:()=>"",niv:()=>"",cfg:x=>x};
const donnees=(f,v)=>new Function(lire("els")+lire(f)+`;return {${v},fill,ELS,colIdx,cfgTxt}`)();
let pb=0;const dire=m=>{pb++;console.log("  ✗ "+m);};
(async()=>{const srv=require("http").createServer((q,r)=>{const f=path.join(DIR,path.basename(q.url));if(!f.endsWith(".html")||!fs.existsSync(f)){r.writeHead(204);return r.end();}r.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});r.end(fs.readFileSync(f));});await new Promise(k=>srv.listen(0,"127.0.0.1",k));
 const b=await chromium.launch(),out={};
 await Promise.all(Object.keys(P).map(async cle=>{const [f,store]=P[cle];
  const c=await b.newContext({viewport:{width:L,height:H},reducedMotion:E.RM?"reduce":"no-preference",colorScheme:E.SOMBRE?"dark":"light"}),p=await c.newPage();
  p.on("pageerror",e=>dire(cle+" : "+e.message));p.on("console",m=>{if(m.type()==="error")dire(cle+" console : "+m.text());});
  await p.addInitScript(([k,ui])=>{let t=1767268800000;Date.now=()=>t;if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({ui}));},[store,Object.assign({fs:+(E.FS||24),hc:!!E.HC,theme:"auto"},cle==="rush"?{snd:false}:{})]);
  const url=`http://127.0.0.1:${srv.address().port}/${f}.html`;await p.goto(url);let n=0;
  const voir=async ou=>{n++;const d=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(d>0)dire(`${cle} ${ou} : débordement de ${d} px`);};
  const clic=async s=>{try{await p.locator(s).first().click({timeout:5000});}catch(e){await p.screenshot({path:"/tmp/echec-"+cle+".png"});throw new Error(cle+" : "+s+" introuvable");}};
  await voir("accueil");await clic("#go");
  if(cle==="memo"){for(let i=0;i<4;i++){for(;;){await voir("notion "+(i+1));const nx=p.locator("#next");if(!await nx.count())break;await nx.click();}
    await clic(`#qcard [data-q="${[2,0,0,1][i]}"]`);await voir("question "+(i+1));if(i===1){await p.reload();await voir("reprise");for(const k of [1])await clic("#replay");}await clic("#nextS");}}
  else if(cle==="qcm"){const {Q}=donnees("s5_qcm_data","Q");for(let i=0;i<Q.length;i++){if(await p.locator("#go").count()){await voir("partie");await clic("#go");}
    if(i===4){await p.reload();await voir("reprise");}
    if(i%4===2)await clic("#idk");else{await clic(`.opt[data-k="${i%3===1?(Q[i].a+1)%4:Q[i].a}"]`);await clic("#val");}await voir("question "+(i+1));await clic("#next");}}
  else{const D=donnees(`s5_${cle}_data`,"EX,CONF"),EX=D.EX;
   const cellule=z=>D.ELS[z].p+"-"+D.colIdx(D.ELS[z].c);
   const repondre=async(s,S,juste,x)=>{const q=a=>clic(`${S} [data-act="${a}"]`);
    if(s.kind==="choice")await clic(`${S} [data-k="${juste?s.a:(s.a+1)%s.opts.length}"]`);
    else if(s.kind==="classify")for(let j=0;j<s.items.length;j++)await clic(`${S} [data-j="${j}"][data-k="${juste||j%2?s.items[j].a:(s.items[j].a+1)%s.opts.length}"]`);
    else if(s.kind==="int"||s.kind==="num")await p.fill(`${S} input`,String(juste?s.a:s.a+1));
    else if(s.kind==="build"){const cnt=juste?D.fill(s.z):[2,1,0,0,0];if(await p.locator(`${S} [data-act="bclear"]`).count())await q("bclear");for(let i=0;i<5;i++)if(cnt[i])await clic(`${S} [data-i="${i}"][data-k="${cnt[i]-1}"]`);}
    else if(s.kind==="cell")await clic(`${S} [data-cell="${cellule(juste?s.z:s.z%18+1)}"]`);
    else if(s.kind==="cfg")await p.fill(`${S} input`,juste?D.cfgTxt(D.fill(s.z)):"1s2 2s2 2p7");
    await q("check");};
   let m=0;for(let e=0;e<EX.length;e++){while(await p.locator("#go").count()){await voir("entrée");await clic("#go");}
    if(e===3){await p.reload();await voir("reprise");}
    for(let k=0;k<EX[e].steps.length;k++,m++){const S="#sc"+k,s=EX[e].steps[k];await voir(`ex ${e+1} q${k+1}`);
     if(m%3===1){await clic(`${S} [data-act="hint"]`);await repondre(s,S,false);await voir(`ex ${e+1} faux`);await clic(`${S} [data-act="hint"]`);await repondre(s,S,true);}
     else if(m%7===5){await clic(`${S} [data-act="check"]`);await repondre(s,S,false);await clic(`${S} [data-act="showfix"]`);}
     else await repondre(s,S,true);await voir(`ex ${e+1} juste`);}
    await clic('[data-act="nextex"]');}}
  await voir("bilan");out[cle]={bilan:await p.locator("#rep").textContent(),sauvegarde:JSON.parse(await p.evaluate(k=>localStorage.getItem(k),store)).st};
  for(const d of await p.locator("details summary").all())await d.click();await voir("bilan déplié");
  await p.reload();if(await p.locator("#rep").textContent()!==out[cle].bilan)dire(cle+" : bilan différent après rechargement");
  await p.locator("details summary").last().click();await clic("#rs");if(!await p.locator("#go").count())dire(cle+" : recommencer");
  console.log(`${cle} : ${n} écrans contrôlés (${L} × ${H})`);await c.close();}));
 await b.close();srv.close();
 if(noter){fs.writeFileSync(REF,JSON.stringify(out,null,1));console.log("référence écrite");return;}
 const R=JSON.parse(fs.readFileSync(REF,"utf8"));
 for(const k in P){if(out[k].bilan!==R[k].bilan)dire(k+" : le bilan a changé\n"+out[k].bilan.split("\n").filter((l,i)=>l!==R[k].bilan.split("\n")[i]).slice(0,6).join("\n"));
  if(JSON.stringify(out[k].sauvegarde)!==JSON.stringify(R[k].sauvegarde))dire(k+" : la sauvegarde a changé");}
 console.log(pb?pb+" problème(s)":"✓ bilans et sauvegardes identiques à la référence, aucune erreur");process.exit(pb?1:0);
})().catch(e=>{console.log(e.message.slice(0,600));process.exit(1);});
