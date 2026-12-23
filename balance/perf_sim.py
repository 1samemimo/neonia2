import asyncio,sys,json
sys.argv=['x','o','j']+sys.argv[1:]
import importlib.util
src=open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())','')
exec(compile(src,'sim','exec'))
async def m():
    async with async_playwright() as pw:
        er=[];b,pg=await abre(pw,arg('--html',D+'p.html'),er);c=await pg.context.new_cdp_session(pg)
        await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{'interval':1000});await c.send('Profiler.start')
        r=await pg.evaluate("o=>BOT.partida(o)",{"stage":1,"hero":"volt","estilo":"rec","sem":3});print(r['t'],r['won'],r['ms'],er)
        P=(await c.send('Profiler.stop'))['profile'];d=P['timeDeltas'];N={n['id']:n for n in P['nodes']};S={}
        for i,t in zip(P['samples'],d):
            f=N[i]['callFrame'];k=f['functionName']+':'+str(f['lineNumber'])+':'+str(f['columnNumber']);S[k]=S.get(k,0)+t
        T=sum(S.values())
        for k,v in sorted(S.items(),key=lambda z:-z[1])[:28]:print('%5.1f%%'%(100*v/T),k)
        await b.close()
asyncio.run(m())
