const CONF={store:"s5-tableau-devoir-v1",game:false,unit:"Partie",h1:"Devoir maison : configuration et tableau périodique",
 lead:`<p><b>5 exercices</b> inédits. Cette fois, tu <b>écris toi-même</b> les configurations au clavier, comme sur ta copie : tape « 1s2 2s2 2p6 », l'affichage met les exposants. Durée : <b>15 minutes environ</b>. Ta progression est gardée sur cet appareil.</p>`,
 head:"SÉANCE 5 — DEVOIR MAISON — PHYSIQUE-CHIMIE 2nde",sub:"Configuration électronique et tableau périodique",
 subj:"Bilan devoir séance 5 PC – Tableau périodique",file:"bilan-devoir-seance5.txt",
 end:"Bravo, tu as terminé le devoir maison !",allGood:"Excellent : tu sais écrire les configurations seule. Tu es prête pour le contrôle."};
const PARTS=[
 {n:1,title:"Partie 1 · Écrire des configurations",cover:"Écris les configurations toi-même, sans l'immeuble. Pense aux 2 vérifications.",advice:"Somme des exposants = Z ; s ≤ 2, p ≤ 6 ; 3s avant 3p."},
 {n:2,title:"Partie 2 · Le tableau et les familles",cover:"Position dans le tableau, chemin inverse, familles.",advice:"Ligne = n de la dernière couche ; case = nombre d'électrons de valence ; famille = colonne."}
];
const EX=[
{p:1,lvl:"F",title:"L'azote, sans l'immeuble",notion:"Écrire une configuration et en déduire la période",
 doc:"Azote : Z = 7",
 steps:[
 {kind:"cfg",z:7,q:"Écris la configuration électronique de l'azote.",hints:["7 électrons à placer : commence par 1s.","1s<sup>2</sup> 2s<sup>2</sup> : il en reste 3.","Les 3 derniers vont en 2p."],fix:"<b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>3</sup></b> (2 + 2 + 3 = 7)."},
 {kind:"int",q:"Dans quelle période se trouve l'azote&nbsp;?",a:2,unit:"",hints:["Quel est le plus grand n dans ta configuration&nbsp;?","Il n'y a pas de couche 3.","n = 2."],fix:"Dernière couche n = 2 → <b>période 2</b> (et non 3)."},
 {kind:"int",q:"Combien d'électrons de valence a l'azote&nbsp;?",a:5,unit:"électrons",hints:["Tous les électrons de la couche n = 2.","2s<sup>2</sup> 2p<sup>3</sup>.","2 + 3."],fix:"2s<sup>2</sup> 2p<sup>3</sup> → <b>5</b> électrons de valence."}]},
{p:1,lvl:"M",title:"Le soufre",notion:"Écrire une configuration et en déduire la colonne",
 doc:"Soufre : Z = 16",
 steps:[
 {kind:"cfg",z:16,q:"Écris la configuration électronique du soufre.",hints:["Les couches 1 et 2 pleines font 10 électrons.","Il en reste 6 pour la couche 3 : d'abord 3s.","3s<sup>2</sup> puis 3p<sup>4</sup>."],fix:"<b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>4</sup></b> (2 + 2 + 6 + 2 + 4 = 16)."},
 {kind:"choice",q:"Le soufre appartient au&nbsp;:",opts:["bloc s","bloc p"],a:1,hints:["Regarde la dernière sous-couche écrite.","C'est 3p.","Bloc p."],fix:"Sa configuration finit par 3p → <b>bloc p</b>."},
 {kind:"int",q:"Dans quelle colonne du tableau se trouve-t-il&nbsp;? (colonnes 1, 2, puis 13 à 18)",a:16,unit:"",hints:["Compte ses électrons de valence : 3s<sup>2</sup> 3p<sup>4</sup>.","6 électrons de valence → 6<sup>e</sup> case de la ligne.","Cases : 1, 2, 13, 14, 15, 16."],fix:"6 électrons de valence → 6<sup>e</sup> case → <b>colonne 16</b>."}]},
{p:1,lvl:"M",title:"Corrige Léo",notion:"Repérer et corriger une sous-couche qui déborde",
 doc:"Léo a écrit pour le magnésium (Z = 12) : <b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>8</sup></b>",
 steps:[
 {kind:"choice",q:"Quelle est son erreur&nbsp;?",opts:["Le total ne fait pas 12","La sous-couche 2p ne peut pas contenir 8 électrons","Il a oublié la sous-couche 1s","Il n'y a pas d'erreur"],a:1,hints:["Fais les 3 vérifications : total, débordement, ordre.","2 + 2 + 8 = 12 : le total est bon.","p : 6 places maximum."],fix:"Le total est bon (12), mais <b>2p<sup>8</sup> déborde</b> : une sous-couche p a 6 places."},
 {kind:"cfg",z:12,q:"Écris la bonne configuration du magnésium.",hints:["2p prend 6 électrons, pas plus.","Les 2 électrons en trop montent à la couche 3.","Ils vont en 3s."],fix:"<b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup></b>."}]},
{p:2,lvl:"D",title:"Le chemin inverse",notion:"Position dans le tableau → configuration → élément",
 doc:"Un élément se trouve en <b>période 3, colonne 13</b>.",
 steps:[
 {kind:"cfg",z:13,q:"Écris sa configuration électronique.",hints:["Période 3 : les couches 1 et 2 sont pleines.","Colonne 13 → 3<sup>e</sup> case de la ligne → 3 électrons de valence sur n = 3.","3s<sup>2</sup> 3p<sup>1</sup>."],fix:"<b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup></b>."},
 {kind:"int",q:"Quel est son numéro atomique Z&nbsp;?",a:13,unit:"",hints:["Additionne les exposants.","2 + 2 + 6 + 2 + 1.","= 13."],fix:"Z = 2 + 2 + 6 + 2 + 1 = <b>13</b>."},
 {kind:"choice",q:"Cet élément est&nbsp;:",opts:["le silicium (Si)","le bore (B)","le carbone (C)","l'aluminium (Al)"],a:3,hints:["Z = 13.","Le bore est en période 2.","C'est le métal des canettes."],fix:"Z = 13 : l'<b>aluminium Al</b>."}]},
{p:2,lvl:"M",title:"Les gaz nobles",notion:"Famille des gaz nobles",
 steps:[
 {kind:"choice",q:"Le néon (Ne) et l'argon (Ar) appartiennent à la famille des&nbsp;:",opts:["halogènes","alcalins","gaz nobles","métaux"],a:2,hints:["Ils sont en colonne 18.","Leur couche externe est pleine.","Gaz nobles."],fix:"Colonne 18 : les <b>gaz nobles</b>."},
 {kind:"choice",q:"Ils sont dans la même famille car&nbsp;:",opts:["ils ont la même masse","ils sont dans la même période","ils ont le même nombre total d'électrons","ils ont le même nombre d'électrons de valence : 8, couche externe pleine"],a:3,hints:["Une famille, c'est une colonne.","Ne : période 2 ; Ar : période 3.","Compte leurs électrons de valence."],fix:"Même colonne = même nombre d'électrons de valence (<b>8</b>, couche externe pleine)."},
 {kind:"choice",q:"Leur propriété commune&nbsp;:",opts:["ils réagissent violemment avec l'eau","ils sont très stables et ne réagissent presque pas","ils forment des molécules à deux atomes","ils sont tous liquides"],a:1,hints:["Couche pleine = stabilité.","La réaction avec l'eau, ce sont les alcalins.","Les molécules à deux atomes (Cl<sub>2</sub>), ce sont les halogènes."],fix:"Couche externe pleine → <b>très stables</b>, ils ne réagissent presque pas."}]}
];
