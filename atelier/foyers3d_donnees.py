"""Prépare les données du bloc des Tonga : foyers (quakes, J. Woodhouse, Harvard, via R), îles (Natural Earth 10 m), fosse (P. Bird 2003).
À placer dans le dossier courant : quakes.csv (raw.githubusercontent.com/vincentarelbundock/Rdatasets, csv/datasets/quakes.csv),
pb.json (raw.githubusercontent.com/fraxen/tectonicplates, GeoJSON/PB2002_boundaries.json), iles.json (contours de world-atlas land-10m, longitudes 0-360).
Écrit bloc.json, à copier dans atelier/foyers3d_bloc.json, puis lancer foyers3d_page.py."""
import csv,json,struct,base64,math
S,N,O,E=-25,-16,177,189
r=[(float(a['lat']),float(a['long']),int(float(a['depth'])),float(a['mag'])) for a in csv.DictReader(open('quakes.csv'))]
q=[a for a in r if S<=a[0]<=N and O<=a[1]<=E]; q.sort(key=lambda a:(a[0]*7919+a[1]*104729)%1)
b=b''.join(struct.pack('<hhHH',round((a[0]+20.5)*100),round((a[1]-183)*100),a[2],round(a[3]*10)) for a in q)
def rdp(p,t):
    if len(p)<3: return p
    (x1,y1),(x2,y2)=p[0],p[-1]; d=math.hypot(x2-x1,y2-y1); m,i=0,0
    for k in range(1,len(p)-1):
        x,y=p[k]; e=abs((y2-y1)*x-(x2-x1)*y+x2*y1-y2*x1)/d if d else math.hypot(x-x1,y-y1)
        if e>m: m,i=e,k
    return rdp(p[:i+1],t)[:-1]+rdp(p[i:],t) if m>t else [p[0],p[-1]]
isl=[]
for i in json.load(open('iles.json')):
    p=i['r']; 
    if not all(S<=y<=N and O<=x<=E for x,y in p): continue
    k=max(range(len(p)),key=lambda j:math.hypot(p[j][0]-p[0][0],p[j][1]-p[0][1])); z=rdp(p[:k+1],.03)[:-1]+rdp(p[k:],.03); z=z[:-1]
    a=abs(sum(z[j][0]*z[(j+1)%len(z)][1]-z[(j+1)%len(z)][0]*z[j][1] for j in range(len(z))))/2
    if len(z)>=3 and a>.004: isl.append([[round((x-183)*100),round((y+20.5)*100)] for x,y in z])
c=[]
for f in json.load(open('pb.json'))['features']:
    if f['properties']['Name'] in('KE/PA','TO/PA'): c+= [((x+360)%360,y) for x,y in f['geometry']['coordinates']]
c=sorted(set((round(x,3),round(y,3)) for x,y in c if S-.3<=y<=N+.3),key=lambda p:p[1]); print('fosse',len(c),c[0],c[-1])
fo=[[round((x-183)*100),round((max(S,min(N,y))+20.5)*100)] for x,y in rdp(c,.04)]
json.dump({'q':base64.b64encode(b).decode(),'iles':isl,'fosse':fo},open('bloc.json','w'),separators=(',',':'))
print(len(q),'foyers · prof',min(a[2] for a in q),max(a[2] for a in q),'mag',min(a[3] for a in q),max(a[3] for a in q)); print(len(isl),'îles',sum(map(len,isl)),'points ; fosse',fo); import os; print(os.path.getsize('bloc.json'))
import numpy as np
A=np.array(q); x=(A[:,1]-183)*111.2*math.cos(math.radians(20.5)); y=(A[:,0]+20.5)*111.2; z=A[:,2]
for az in range(-40,46,5):
    u=x*np.cos(np.radians(az))+y*np.sin(np.radians(az)); best=(0,)
    for d in range(30,80,1):
        k=u*np.sin(np.radians(d))+z*np.cos(np.radians(d)); ks=np.sort(k); i=np.searchsorted(ks,ks+100); j=int(np.argmax(i-np.arange(len(ks)))); c1=(i-np.arange(len(ks)))[j]/len(ks)
        if c1>best[0]: best=(round(float(c1),3),d,round((ks[j]+50)/math.sin(math.radians(d))))
    print(az,best,end=' | ')
print('\nprof moyenne par degré de longitude',[(o,round(float(A[(A[:,1]>=o)&(A[:,1]<o+1)][:,2].mean()))) for o in range(179,188)])
