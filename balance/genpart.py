import json
H="nova volt kumo pixa brinco zafira turbo glitchy bombo grafi lupe xolo pomeo papitas".split()
J=[dict(stage=st,hero=h,estilo=e,sem=1000*s+st*10+(e=='azar')) for s in (1,2) for st in (0,1,2) for h in H for e in ('rec','azar')]
json.dump(J,open('jH.json','w'));print('heroes',len(J))
M=[]
for s in (1,2):
    for st in range(3,15):
        for h in ('nova','kumo','lupe','grafi'):
            d=dict(stage=st,hero=h,estilo='rec',sem=2000*s+st)
            if st>=5:d['S']={'up':{'dmg':2,'hp':2,'spd':1}}
            M.append(d)
json.dump(M,open('jM.json','w'));print('mundos',len(M))
K=[dict(stage=st,hero=h,estilo='azar',sem=3000+s*7+st,hab=.3,lim=200) for s in (1,2,3) for st in (0,1) for h in H]
json.dump(K,open('jN.json','w'));print('novatos',len(K))
P="dmg hp spd mag cd area reg arm tele usb para vela trompo abanico esten firma poema".split()
Q=[]
for s in range(1,9):
    for p in ['']+P:
        for esc in ('horda','jefe'):
            if esc=='jefe' and s>3:continue
            Q.append(dict(modo='arma',w='trio',lv=5,ev=0,min=5,sem=500+s,esc=esc,armas=[['estrella',5],['rayo',5],['lazo',5]],pas={p:3} if p else {},hero='nova',firma=1,**({'dur':25} if esc=='jefe' else {})))
json.dump(Q,open('jP.json','w'));print('mejoras',len(Q))
