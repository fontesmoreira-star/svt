/* Les 18 premiers éléments (Z ≤ 18) et outils de configuration électronique */
const ELS=[null,
 {s:"H",n:"hydrogène",p:1,c:1},{s:"He",n:"hélium",p:1,c:18},
 {s:"Li",n:"lithium",p:2,c:1},{s:"Be",n:"béryllium",p:2,c:2},{s:"B",n:"bore",p:2,c:13},{s:"C",n:"carbone",p:2,c:14},
 {s:"N",n:"azote",p:2,c:15},{s:"O",n:"oxygène",p:2,c:16},{s:"F",n:"fluor",p:2,c:17},{s:"Ne",n:"néon",p:2,c:18},
 {s:"Na",n:"sodium",p:3,c:1},{s:"Mg",n:"magnésium",p:3,c:2},{s:"Al",n:"aluminium",p:3,c:13},{s:"Si",n:"silicium",p:3,c:14},
 {s:"P",n:"phosphore",p:3,c:15},{s:"S",n:"soufre",p:3,c:16},{s:"Cl",n:"chlore",p:3,c:17},{s:"Ar",n:"argon",p:3,c:18}];
const SUBS=["1s","2s","2p","3s","3p"],CAPS=[2,2,6,2,6],COLS=[1,2,13,14,15,16,17,18];
const SUPD="⁰¹²³⁴⁵⁶⁷⁸⁹";
const supTxt=n=>String(n).split("").map(d=>SUPD[+d]).join("");
function fill(z){const a=[0,0,0,0,0];let r=z;for(let i=0;i<5&&r>0;i++){a[i]=Math.min(CAPS[i],r);r-=a[i];}return a;}
const cfgTxt=cnt=>cnt.map((v,i)=>v?SUBS[i]+supTxt(v):"").filter(Boolean).join(" ");
const cfgHtml=cnt=>cnt.map((v,i)=>v?SUBS[i]+"<sup>"+v+"</sup>":"").filter(Boolean).join(" ");
const cfgOf=z=>cfgHtml(fill(z));
function zAt(p,ci){for(let z=1;z<=18;z++)if(ELS[z].p===p&&ELS[z].c===COLS[ci])return z;return 0;}
const colIdx=c=>COLS.indexOf(c);
