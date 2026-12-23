import json,sys,collections,statistics as st
R=[json.loads(l) for l in open(sys.argv[1])]
print('partidas',len(R),'mueren antes de 3:00:',sum(r['over'] for r in R),'| golpe más fuerte',max(r['gMax'] for r in R))
print('minuto de muerte:',sorted(round(r['t']/60,1) for r in R if r['over']))
for m in range(3):
    L=[r['min'][m] for r in R if len(r['min'])>m]
    if L:print('min',m,'n',len(L),'bajas %.0f golpes %.1f daño %.0f vivos %.0f nivel %.1f vida %.2f ad %.2f'%tuple(st.mean([x[k] for x in L]) for k in ('k','g','d','v','lv','hp','ad')))
D=collections.Counter()
for r in R:
    for k,v in (r['dmg'] or {}).items():D[k]+=v
print('de dónde viene el daño:',D.most_common(10))
H=collections.defaultdict(list)
for r in R:H[r['o']['hero']].append(r)
print('mueren por héroe:',{h:'%d/%d'%(sum(x['over'] for x in L),len(L)) for h,L in H.items()})
print('por mundo:',{s:'%d/%d'%(sum(x['over'] for x in R if x['o']['stage']==s),sum(1 for x in R if x['o']['stage']==s)) for s in sorted({x['o']['stage'] for x in R})})
print('avisos a la vez: promedio %.2f máximo %d'%(st.mean(r['av'] for r in R),max(r['avM'] for r in R)))
