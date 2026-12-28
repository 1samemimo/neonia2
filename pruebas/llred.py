# la llamada entre 2: el invitado ve lo mismo y puede ayudar
import asyncio,sys
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
from red1b import nuevo
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;0"
Q="(()=>{var R=N.R,E=R&&R.ll;return[R&&+R.t.toFixed(0),!!R.mirror,E?[E.k,E.st,E.n,E.pts.map(p=>[Math.round(p.x),Math.round(p.y),+!!p.on])]:null,R.boss&&R.boss.bid,R.boss&&+(R.boss.hp/R.boss.max).toFixed(2),N.LLAMADA.err]})()"
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
        for p in(a,g):await p.evaluate(AU)
        await a.evaluate("N.S.sel='kumo';N.NET.name='Ana';N.NET.join('LLAMA',true,ok=>N.debug.lobby())");await a.wait_for_timeout(700)
        await g.evaluate("N.S.sel='nova';N.NET.name='Beto';N.NET.join('LLAMA',false,ok=>N.debug.lobby())");await g.wait_for_timeout(1500)
        await a.evaluate("N.NET.hostStart({stage:0,risk:1,pacts:[]})");await a.wait_for_timeout(9000)
        for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=9999;0")
        await a.evaluate("N.R.miniCalled=1;N.R.evAt=[];N.R.eliteAt=[];N.R._ll0=1;N.R.t=478;setInterval(()=>{var R=N.R;if(R.mini&&!R.ll){R.mini.dead=1;R.mini=null}},80)")
        await a.wait_for_timeout(5000)
        for p in(a,g):print(await p.evaluate(Q))
        # el invitado tapa los hoyos
        await g.evaluate("setInterval(()=>{var R=N.R,E=R.ll;if(E&&E.st===1){var q=E.pts.find(p=>!p.on);if(q){R.P.x=q.x+4;R.P.y=q.y+6}}},50)")
        await g.wait_for_timeout(1500);await g.screenshot(path='/tmp/llred_b.png')
        for k in range(18):
            await a.wait_for_timeout(2500);L=[await p.evaluate(Q) for p in(a,g)]
            if k%3==0 or L[0][3]:print(L)
            if L[0][3] and L[1][3]:break
        print(await a.evaluate("JSON.stringify(Object.values(N.NET.fr)).slice(0,500)"),await a.evaluate('N.R.ll&&JSON.stringify(N.R.ll.pts).slice(0,300)'),await g.evaluate('[N.R.P.x,N.R.P.y,N.R.paused,N.R.choosing]'))
        print('err',er[:6]);await b.close()
asyncio.run(m())
