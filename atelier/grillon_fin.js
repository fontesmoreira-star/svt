/* Chant des grillons : couper le son quand l'élève change de vue (chargé après lune.js, pour ne pas toucher au moteur commun) */
const goLune = go;
go = (v, noScroll) => { stopSong(); goLune(v, noScroll); };
