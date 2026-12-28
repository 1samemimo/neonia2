# dos jugadores: cada quien ve al compañero del otro
import asyncio,sys
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
from red1b import nuevo
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;0"
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
        for p in(a,g):await p.evaluate(AU)
        await a.evaluate("N.COMPAS.da('alebrije',2);N.COMPAS.S().on='alebrije';N.S.sel='kumo';N.NET.name='Ana';N.NET.join('COMPA',true,ok=>N.debug.lobby())");await a.wait_for_timeout(700)
        await g.evaluate("N.COMPAS.da('calaquita');N.COMPAS.S().on='calaquita';N.S.sel='nova';N.NET.name='Beto';N.NET.join('COMPA',false,ok=>N.debug.lobby())");await g.wait_for_timeout(1500)
        await a.evaluate("N.NET.hostStart({stage:0,risk:1,pacts:[]})");await a.wait_for_timeout(9000)
        for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=9999;0")
        await a.evaluate("N.R.t=100;0");await a.wait_for_timeout(3000)
        await g.evaluate("(()=>{var f=Object.values(N.NET.fr)[0];setInterval(()=>{N.R.P.x=f.x+46;N.R.P.y=f.y+10},50)})()");await a.wait_for_timeout(8000)
        for n,p in(('a',a),('b',g)):
            print(n,await p.evaluate("[N.R._cp&&N.R._cp.id,Object.values(N.NET.fr).map(f=>[f.n,f.h]),N.NET.list().map(p=>[p.me?1:0,p.pr.cp]),N.R._cp&&N.R._cp.cd,N.COMPAS.err]"));await p.screenshot(path=f'/tmp/cored_{n}.png')
        print('err',er[:6]);await b.close()
asyncio.run(m())
