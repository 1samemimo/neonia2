# costo propio de g_balance por cuadro con 200 bugs: suma el tiempo de sus funciones (perfilador de V8)
import asyncio,sys,json
A=sys.argv[1:];sys.argv=['x','o','j']+A
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())',''),'sim','exec'))
JS="""()=>{var R=BOT.nueva({stage:0,hero:'nova',estilo:'rec',sem:5,hab:1});var P=R.P;P.hp=P.max=1e7;R.t=200;R.miniCalled=R.bossCalled=R.errDone=1;R.evAt=[];R.eliteAt=[];R.sq={next:1e9,cur:null,last:"",pend:[],n:0,heal:[],hk:0};BOT.fijo=1;P.xpN=1e12;P.w=[{id:'estrella',lv:5,t:0,a:0},{id:'rayo',lv:5,t:0,a:0},{id:'yoyo',lv:5,t:0,a:0}];
 var T=['bitito','veloz','gelatin','zumbi','embestidor','escupin','tanque'];function pon(){while(R.E.filter(e=>!e.dead).length<200){var a=Math.random()*6.28,d=70+Math.random()*150;N.G.spawn(T[Math.floor(Math.random()*7)],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1})}}
 N.DEV=Object.assign({},N.DEV||{},{noSpawn:1});var ms=[];for(var k=0;k<1500;k++){if(k%15===0)pon();BOT.d={x:Math.cos(k/70),y:Math.sin(k/70)};var t0=__pn();N.update(1/60);ms.push(__pn()-t0);__adv(16.7);R.FX.length=0;R.G.length=0;P.hp=1e7}ms.sort((a,b)=>a-b);N.DEV.noSpawn=0;return {med:+ms[750].toFixed(3),p95:+ms[1425].toFixed(3),n:1500}}"""
async def m():
    async with async_playwright() as pw:
        er=[];b,pg=await abre(pw,arg('--html',D+'p.html'),er);await pg.evaluate(JS)
        src=open(arg('--extra')).read();lin=src.count('\n')
        c=await pg.context.new_cdp_session(pg);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{'interval':100});await c.send('Profiler.start')
        r=await pg.evaluate(JS);P=(await c.send('Profiler.stop'))['profile'];N={n['id']:n for n in P['nodes']};S={};pad={}
        for n in P['nodes']:
            for h in n.get('children',[]):pad[h]=n['id']
        # guion propio: el script donde vive la función "reparte"
        sid={n['callFrame']['scriptId'] for n in P['nodes'] if n['callFrame']['functionName']=='reparte'};tot=0
        for i,t in zip(P['samples'],P['timeDeltas']):
            j=i;f=N[i]['callFrame']
            # tiempo propio en el archivo, y lo que gasta en utilerías que él llama (box, clear, cell)
            k=None
            if f['scriptId'] in sid:k=f['functionName'] or 'anon'
            else:
                q=pad.get(i);g=0
                while q and g<3:
                    if N[q]['callFrame']['scriptId'] in sid and N[q]['callFrame']['functionName'] in('reparte','tapado','lee','turnos'):k=N[q]['callFrame']['functionName']+'>'+f['functionName'];break
                    q=pad.get(q);g+=1
            if k:S[k]=S.get(k,0)+t;tot+=t
        print('N.update',r,'| g_balance por cuadro: %.3f ms'%(tot/1000/r['n']))
        for k,v in sorted(S.items(),key=lambda z:-z[1])[:10]:print('   %.4f ms'%(v/1000/r['n']),k)
        print(er);await b.close()
asyncio.run(m())
