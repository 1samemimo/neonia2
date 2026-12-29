# compara armas con la mediana de las de siempre. python3 indice.py nuevas.json viejas.json
import json,sys,statistics as S
A=json.load(open(sys.argv[1]));V=json.load(open(sys.argv[2]))
MH=[S.median(f[i][0] for _,f in V) for i in range(4)];MJ=[S.median(f[i][1] for _,f in V) for i in range(4)]
print('mediana horda',MH,'jefe',MJ)
def idx(f):
    r=[]
    for i in range(4):
        h=f[i][0]/MH[i];j=f[i][1]/MJ[i];r.append((h,j,(max(h,.05)*.6+max(j,.05)*.4)))
    return r
for nom,L in(('VIEJAS',V),('NUEVAS',A)):
    print('---',nom)
    T=[]
    for w,f in L:
        r=idx(f);m=S.mean(x[2] for x in r[1:]);T.append((m,w,r))
    for m,w,r in sorted(T,reverse=True):
        print('%-12s %.2f  '%(w,m),'  '.join('%4.2f(h%.2f j%.2f)'%(x[2],x[0],x[1]) for x in r),'  <<' if m>1.4 or m<.7 else '')
