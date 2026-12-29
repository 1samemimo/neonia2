"""Empalmes: para cada cuadro de cada estado, por cuál cuadro del ciclo nuevo conviene entrar para que el cuerpo no brinque.
Compara silueta y luz en chiquito. uso: empalme.py [jefe,jefe]  → escribe arte/empalmes.json  {jefe:{fase:{de:{a:"cadena base36"}}}}"""
import json,sys,os
import numpy as np
from PIL import Image
A='/home/claude/neonia/arte/';D=json.load(open(A+'datos.json'));P=A+'empalmes.json';E=json.load(open(P)) if os.path.exists(P) else {}
L=json.load(open(A+'listos.json')) if len(sys.argv)<2 else sys.argv[1].split(',');B36='0123456789abcdefghijklmnopqrstuvwxyz';META=['idle','run','tired']
def mini(j,f,st,W,H):
    im=Image.open(f'{A}{j}{f}_{st}.webp').convert('RGBA');o=[]
    for q in D[j][f]['e'][st]['f']:
        c=Image.new('RGBA',(W,H));c.paste(im.crop((q[0],q[1],q[0]+q[2],q[1]+q[3])),(q[4],q[5]));c=c.resize((W//6,H//6),Image.BOX);a=np.asarray(c,dtype=np.float32)/255;l=(a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)*a[...,3];o.append(np.stack([a[...,3]*1.6,l],-1).ravel())
    return np.array(o)
def corre(j):
    R={};mal=0;bien=0;n=0
    for f in D[j]:
        W,H=D[j][f]['w'],D[j][f]['h'];M={st:mini(j,f,st,W,H) for st in D[j][f]['e'] if os.path.exists(f'{A}{j}{f}_{st}.webp')};R[f]={}
        for de,m in M.items():
            r={}
            for a in META:
                if a==de or a not in M:continue
                d=((m[:,None,:]-M[a][None,:,:])**2).mean(-1);b=d.argmin(1);r[a]=''.join(B36[min(35,int(x))] for x in b);bien+=d.min(1).sum();mal+=d.mean(1).sum();n+=len(b)
            if r:R[f][de]=r
    print(j,'salto medio antes %.4f · ahora %.4f'%(mal/max(1,n),bien/max(1,n)));return R
for j in L:
    if j in D:E[j]=corre(j)
json.dump(E,open(P,'w'),separators=(',',':'));print(os.path.getsize(P),'bytes')
