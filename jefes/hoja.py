"""hoja.py: arma tiras desde lo horneado (rápido, sin navegador). JEFE=arbitro python3 -P hoja.py salida.png fase idle,ata:3.5 columnas zoom [sil]"""
import json,sys,os
from PIL import Image,ImageDraw
JF=os.environ.get('JEFE','ajolote');A='/home/claude/neonia/arte/';D=json.load(open(A+'datos.json'))[JF]
def cuadros(ph,st):
    e=D[str(ph)]['e'][st];im=Image.open(f'{A}{JF}{ph}_{st}.webp').convert('RGBA');o=[]
    for q in e['f']:
        m=Image.new('RGBA',(264,232));m.paste(im.crop((q[0],q[1],q[0]+q[2],q[1]+q[3])),(q[4],q[5]));o.append(m)
    return o
if __name__=='__main__':
    out,ph,sts,C,Z=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]),float(sys.argv[5]);L=[]
    for s in sts:
        s,_,r=s.partition(':');c=cuadros(ph,s);L+=c if not r else [c[int(i)] for i in r.split('.')]
    R=(len(L)+C-1)//C;o=Image.new('RGB',(264*C,232*R),'#d2cdeb' if 'sil' in sys.argv else '#3d3557')
    for i,m in enumerate(L):
        if 'sil' in sys.argv:s=Image.new('RGBA',m.size,(10,6,20,255));o.paste(s,((i%C)*264,(i//C)*232),m.split()[3])
        else:o.paste(m,((i%C)*264,(i//C)*232),m)
    o.resize((int(o.width*Z),int(o.height*Z)),Image.NEAREST if Z>=1 else Image.LANCZOS).save(out);print(out,o.size)
