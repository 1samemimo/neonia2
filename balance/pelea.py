# solo la pelea del jefe con builds reales grabados; el robot no puede morir, así se mide la duración completa
import asyncio,sys,json,statistics as st
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())','').replace("ex=arg('--extra')","ex=EX"),'sim','exec'))
JS="""o=>{var R=BOT.nueva(o),P=R.P;R.miniCalled=R.errDone=1;R.evAt=[];R.eliteAt=[];BOT.n=0;for(var i=0;i<20;i++)BOT.paso(R);BOT.fijo=1;P.lv=o.lv;P.xpN=1e12;P.pas=Object.assign({},o.pas);P.max=P.hp=o.mx;P.w=o.w.map(q=>({id:q[0],lv:q[3],ev:q[2]?true:undefined,t:.4,a:0,t0:0,fb:q[1]?{id:q[1],lv:8,t:.4,a:0,t0:0}:undefined}));if(R.ad){R.ad.lv=o.ad;R.rk=N.X.adaptRk(o.ad)}R.lot&&(R.lot.n=99);R.t=599.5;var r0=__pn();while(!R.won&&R.t<900&&__pn()-r0<40000){P.hp=P.max;P.xp=0;BOT.paso(R);if(R.over)break}var b=BOT.m.boss;return b?{id:b.id,t:b.t1?+(b.t1-b.t0).toFixed(1):null,hp:b.hp,fz:b.fz}:null}"""
async def m():
    global EX
    J=json.load(open('jB.json'))
    async with async_playwright() as pw:
        for nom in sys.argv[1:]:
            EX=nom;er=[];b,pg=await abre(pw,D+'p.html',er);T=[]
            for j in J:
                r=await pg.evaluate(JS,j)
                if r:T.append(r)
            t=sorted(x['t'] or 300 for x in T);n=len(t);print(nom.split('/')[-1],'peleas',n,'mediana',st.median(t),'en meta %d (%.0f%%)'%(sum(60<=x<=120 for x in t),100*sum(60<=x<=120 for x in t)/n),'cortas',sum(x<60 for x in t),'largas',sum(x>120 for x in t),'p10-p90',t[n//10],t[n*9//10],er[:2],flush=True);await b.close()
asyncio.run(m())
