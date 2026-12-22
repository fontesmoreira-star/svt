"""Remet atelier/foyers3d.js (et ses données) dans plaques-en-mouvement.html. À relancer après chaque changement : python3 atelier/foyers3d_page.py"""
import pathlib,re
A=pathlib.Path(__file__).parent; F=A.parent/"4e/planete-terre/tectonique-des-plaques/plaques-en-mouvement.html"; t=F.read_text()
js=(A/"foyers3d.js").read_text().replace("/*FO_DATA*/null/*FIN*/",(A/"foyers3d_bloc.json").read_text().strip())
css="""/* Bloc des Tonga */
.fo-w{position:relative;border-radius:14px;overflow:hidden;background:#0b1a2c}
.fo-w canvas{display:block;width:100%;touch-action:pan-y;cursor:grab}
.fo-w canvas:focus-visible{outline:3px solid #f2b705;outline-offset:-3px}
.fo-t{position:absolute;right:8px;bottom:8px;display:flex;gap:6px}
.fo-t .ibtn{background:#16304d;color:#f2f6fb;border-color:#5f7f9f;font-size:1.2rem}
.fo-l{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.9rem}
.fo-l[hidden]{display:none}
.fo-l span{display:inline-flex;align-items:center;gap:6px}
.fo-l i{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--ink)}
"""
d,f="/* >>> foyers3d */\n","/* <<< foyers3d */\n"
def bloc(t,neuf,avant):
    m=re.search(re.escape(d)+r"[\s\S]*?"+re.escape(f),avant and t[t.index(avant[0]):] or t)
    if d+avant[2] in t: i=t.index(d+avant[2]); j=t.index(f,i)+len(f); return t[:i]+d+neuf+f+t[j:]
    assert t.count(avant[1])==1,avant[1]; return t.replace(avant[1],d+neuf+f+avant[1])
t=bloc(t,css,("<style>","/* Progression / bilan */","/* Bloc des Tonga */"))
t=bloc(t,js,("<script>","/* 6 · Le moteur : la chaleur interne */","/* 5 · Le bloc des Tonga"))
F.write_text(t); print(F.name,len(t.encode())//1024,"Ko")
