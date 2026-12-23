import json,sys,collections,statistics as st
R=[json.loads(l) for l in open(sys.argv[1])];clave=sys.argv[2] if len(sys.argv)>2 else 'hero'
m=lambda L:st.mean(L) if L else float('nan')
def fila(n,L):
    g=[r for r in L if r['won']];p=[r for r in L if r['over']];b=[r['boss']['t'] for r in L if r['boss'] and r['boss']['t']];mi=[r['mini']['t'] for r in L if r['mini'] and r['mini']['t']]+[x['t'] for r in L for x in (r['minis'] or []) if x['t']]
    php=[r['boss']['q'] for r in L if r['boss'] and not r['boss']['t'] and r['boss'].get('q') is not None]
    print('%-12s n%3d  gana %3.0f%%  cae min %4.1f  nivel %4.1f  bajas/min %4.0f  mini %4.0fs  jefe %4.0fs (%s)  dif %.2f  avisos %.2f/%d'%(n,len(L),100*len(g)/len(L),m([r['t']/60 for r in p]),m([r['lv'] for r in L]),m([r['k']/r['t']*60 for r in L]),m(mi),m(b),('%d a %d'%(min(b),max(b)) if b else '-'),m([r['ad'] for r in L]),m([r['av'] for r in L]),max(r['avM'] for r in L)))
D=collections.defaultdict(list)
for r in R:
    k=r['o'][clave] if clave!='mundo' else '%02d %s'%(r['o']['stage'],r['pj']);D[k].append(r)
for k in sorted(D,key=str):fila(str(k),D[k])
fila('TODOS',R)
print('mueren con jefe en pantalla:',sum(1 for r in R if r['over'] and r['boss']),'| con minijefe:',sum(1 for r in R if r['over'] and not r['boss'] and r['mini'] and not r['mini']['t']),'| antes de 3:00:',sum(1 for r in R if r['over'] and r['t']<180))
print('quién tumba:',collections.Counter(r['by'] for r in R if r['over']).most_common(8))
q=collections.Counter()
for r in R:
    for k,v in (r['dmg'] or {}).items():q[k]+=v
s=sum(q.values());print('daño recibido:',[(k,'%.0f%%'%(100*v/s)) for k,v in q.most_common(9)])
W=collections.defaultdict(lambda:[0,0,0])
for r in R:
    T=sum((r['dw'] or {}).values()) or 1
    for w,v in (r['dw'] or {}).items():W[w][0]+=v/T;W[w][1]+=1;W[w][2]+=v/max(30,r['tw'].get(w,r['t']))
print('parte del daño por arma cuando se usa:',{w:'%.0f%% (n%d)'%(100*a/n,n) for w,(a,n,d) in sorted(W.items(),key=lambda z:-z[1][0]/z[1][1])})
print('errores:',[r['err'] for r in R if r['err'] or r['pe']][:3],'| atoradas',sum(1 for r in R if r['atora']),'| cortadas por tiempo',sum(1 for r in R if not r['won'] and not r['over']))
