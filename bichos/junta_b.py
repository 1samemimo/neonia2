"""Junta las hojas de todos los bichos en una sola imagen: arte/bichos.webp y arte/bichos_j.json (medidas ya corridas). Solo entran los de arte/bichos_listos.json"""
import json,os
from PIL import Image
A='/home/claude/neonia/arte/';H=json.load(open(A+'bichos.json'));L=json.load(open(A+'bichos_listos.json')) if os.path.exists(A+'bichos_listos.json') else list(H)
im={i:Image.open(A+'b/'+i+'.webp').convert('RGBA') for i in L if i in H};W=2048;x=y=rh=0;P={}
for i in sorted(im,key=lambda k:-im[k].height):
    m=im[i]
    if x+m.width>W:y+=rh+1;x=rh=0
    P[i]=(x,y);x+=m.width+1;rh=max(rh,m.height)
S=Image.new('RGBA',(W,y+rh));[S.paste(im[i],P[i]) for i in im];S.save(A+'bichos.webp','WEBP',lossless=True,quality=90,method=6,exact=False);D={}
for i in im:
    d=json.loads(json.dumps(H[i]));X,Y=P[i]
    for st in d['e'].values():
        for q in st[1]:q[0]+=X;q[1]+=Y
    D[i]=d
json.dump(D,open(A+'bichos_j.json','w'),separators=(',',':'));print(len(D),'bichos',S.size,os.path.getsize(A+'bichos.webp')//1024,'KB imagen',os.path.getsize(A+'bichos_j.json')//1024,'KB medidas')
