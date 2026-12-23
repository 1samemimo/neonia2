import asyncio,sys
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
from red1b import nuevo
from red2x import AU
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
        for p in(a,g):await p.evaluate(AU)
        await a.evaluate("N.S.sel='kumo';N.NET.name='Ana';N.NET.join('REVIV',true,ok=>N.debug.lobby())");await a.wait_for_timeout(700)
        await g.evaluate("N.S.sel='nova';N.NET.name='Beto';N.NET.join('REVIV',false,ok=>N.debug.lobby())");await g.wait_for_timeout(1500)
        await a.evaluate("N.NET.hostStart({stage:1,risk:1,pacts:[]})");await a.wait_for_timeout(9000)
        for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=9999;0")
        await a.evaluate("N.R.P.inv=0;N.R.P.hp=0;N.NET.down()");await a.wait_for_timeout(700)
        P=await a.evaluate("[N.R.P.x,N.R.P.y,N.R.P.down]")
        await g.evaluate("window.__q=setInterval(function(){N.R.P.x=%f+20;N.R.P.y=%f+4},50);0"%(P[0],P[1]))
        for i in range(8):
            await a.wait_for_timeout(500);print(i,await a.evaluate("[N.R.P.down,Math.round(N.R.P.hp),N.NET.rvMe]"),await g.evaluate("N.NET.rvT"))
        await a.screenshot(path='/home/claude/work/pub/rev_a.png');print('err',er[:5]);await b.close()
asyncio.run(m())
