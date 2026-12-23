import asyncio,sys,json
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();c=await pg.context.new_cdp_session(pg);await pg.goto('file://'+sys.argv[1]);await pg.wait_for_timeout(2500)
        await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{'interval':200});await c.send('Profiler.start')
        print(await pg.evaluate("(ids)=>{var t=performance.now(),n=0;ids.forEach(id=>[0,1,2,3,4,5].forEach(f=>{N._mk(id,'tired',f%4+.25*(f>3),2);N._mk(id,'run',f+.5,1);n+=2}));return (performance.now()-t)/n}",sys.argv[2].split(',')))
        P=(await c.send('Profiler.stop'))['profile'];d=P['timeDeltas'];N={n['id']:n for n in P['nodes']};S={}
        for i,t in zip(P['samples'],d):
            f=N[i]['callFrame'];k=f['functionName']+':'+str(f['lineNumber'])+':'+str(f['columnNumber']);S[k]=S.get(k,0)+t
        T=sum(S.values())
        for k,v in sorted(S.items(),key=lambda z:-z[1])[:16]:print('%5.1f%%'%(100*v/T),k)
        await b.close()
asyncio.run(m())
