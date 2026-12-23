# Limpia los héroes que venían de imagen (300-450 colores) a una paleta corta por héroe, igual en todos sus cuadros, sin píxeles sueltos.
import json,base64,io,re
import numpy as np
from PIL import Image
s=open('/home/claude/work/g_spra.bak.js').read();i=s.index('{');j=s.rindex('}')+1;D=json.loads(s[i:j])
def lab(rgb):
    c=rgb/255.;c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92);M=np.array([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]])
    x=c@M.T/np.array([.9505,1,1.089]);f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116);return np.stack([116*f[:,1]-16,500*(f[:,0]-f[:,1]),200*(f[:,1]-f[:,2])],1)
def km(X,k,it=40):
    r=np.random.RandomState(7);C=[X[r.randint(len(X))]]
    for _ in range(k-1):
        d=np.min([((X-c)**2).sum(1) for c in C],0);C.append(X[np.argmax(d*r.uniform(.6,1,len(X)))])
    C=np.array(C)
    for _ in range(it):
        a=((X[:,None]-C[None])**2).sum(2).argmin(1)
        for q in range(k):
            if (a==q).any():C[q]=X[a==q].mean(0)
    return C,a
for h,v in D.items():
    sh=[(k,q) for k,q in v.items() if isinstance(q,dict) and 'src' in q]
    im={k:np.array(Image.open(io.BytesIO(base64.b64decode(q['src'].split(',')[1]))).convert('RGBA')) for k,q in sh}
    allp=np.concatenate([a[a[...,3]>127][:,:3] for a in im.values()]);n0=len(np.unique(allp,axis=0))
    if n0<40:print(h,n0,'ya limpio');continue
    U,cnt=np.unique(allp,axis=0,return_counts=True);X=lab(U.astype(float));w=np.repeat(np.arange(len(U)),np.minimum(cnt,6));K=22
    C,_=km(X[w],K);lb=((X[:,None]-C[None])**2).sum(2).argmin(1)
    pal=np.array([np.average(U[lb==q],axis=0,weights=cnt[lb==q]) if (lb==q).any() else [0,0,0] for q in range(K)])
    L=pal@[.2126,.7152,.0722];pal[L<16]=[7,5,14]
    # oscuros un poco más hondos, brillos se quedan
    pal=np.clip(np.round(pal*np.where(L<70,.86,1)[:,None]),0,255).astype(np.uint8);key={tuple(u):lb[t] for t,u in enumerate(U)}
    for k,q in sh:
        a=im[k];m=a[...,3]>127;I=np.full(m.shape,-1)
        ys,xs=np.where(m)
        for y,x in zip(ys,xs):I[y,x]=key[tuple(a[y,x,:3])]
        for _ in range(2):
            J=I.copy()
            for y,x in zip(ys,xs):
                nb=[I[y+dy,x+dx] for dy,dx in((-1,0),(1,0),(0,-1),(0,1),(-1,-1),(1,1),(-1,1),(1,-1)) if 0<=y+dy<I.shape[0] and 0<=x+dx<I.shape[1]]
                nb=[t for t in nb if t>=0]
                if I[y,x] in nb or not nb:continue
                best=max(set(nb),key=lambda t:(nb.count(t),-((C[t]-C[I[y,x]])**2).sum()))
                if ((C[best]-C[I[y,x]])**2).sum()<38**2:J[y,x]=best
            I=J
        o=np.zeros_like(a);o[m,:3]=pal[I[m]];o[m,3]=255;b=io.BytesIO();Image.fromarray(o).save(b,'PNG',optimize=True);q['src']='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
    print(h,n0,'->',len(np.unique(np.concatenate([np.array(Image.open(io.BytesIO(base64.b64decode(q['src'].split(',')[1]))).convert('RGBA')).reshape(-1,4) for k,q in sh]),axis=0))-1)
open('/home/claude/neonia/g_spra.js','w').write(s[:i]+json.dumps(D)+s[j:])
