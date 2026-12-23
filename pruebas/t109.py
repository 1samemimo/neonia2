import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1280,'height':720});errs=[]
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:200]));pg.on('console',lambda m: errs.append(m.text[:200]) if m.type in('error','warning') else None)
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(3500)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});0")
        await pg.evaluate("N.debug.show('menu')");await pg.wait_for_timeout(500)
        await pg.evaluate("window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o||o.querySelector('.res:not(.lotx):not(.antx):not(.tgx)'))return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav,.lvl .nav');if(b)b.click()},450);0")
        await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)})")
        await pg.evaluate("N.debug.startCount({stage:0,hero:'nova',risk:0,players:1})")
        for i in range(30):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("!!(N.R&&N.R.t>0.1)"):break
        print('inicio en',i*.5,'s')
        await pg.evaluate("N.R.t=597;N.R.P.hp=N.R.P.max=99999")
        for i in range(24):
            await pg.wait_for_timeout(500)
            s=await pg.evaluate("JSON.stringify({t:+N.R.t.toFixed(1),b:!!N.R.boss,k:N.R.boss&&(N.R.boss.k||N.R.boss.id),hp:N.R.boss&&Math.round(N.R.boss.hp),p:!!N.R.paused,c:!!N.R.choosing,E:N.R.E.filter(e=>!e.dead).length})")
            if i%4==0:print(s)
            if '"b":true' in s and i>8:break
        for i in range(10):
            await pg.evaluate("N.R.boss&&(N.R.boss.hp=5,N.R.boss.x=N.R.P.x+20,N.R.boss.y=N.R.P.y)");await pg.wait_for_timeout(700)
            if await pg.evaluate("!!N.R.won||!!N.R.over"):break
        await pg.wait_for_timeout(2500)
        print(await pg.evaluate("JSON.stringify({scr:N.scr,won:N.R.won,over:N.R.over,ach:Object.keys(N.S.ach)})"),errs[:5])
        await pg.screenshot(path='t109.png');await b.close()
asyncio.run(main())
