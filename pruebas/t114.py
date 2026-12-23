import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in [('p',390,844,True),('l',844,390,True),('d',1280,720,False)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:200]))
            await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
            await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(3500)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.debug.show('menu')");await pg.wait_for_timeout(500)
            for s in ['pruebas','heroes']:
                await pg.evaluate("N.busy=0;N.go('%s')"%s);await pg.wait_for_timeout(1700)
                if s=='heroes':await pg.evaluate("var t=document.querySelector('.talh');t&&t.scrollIntoView({block:'center'})");await pg.wait_for_timeout(300)
                await pg.screenshot(path='q_%s_%s.png'%(s,tag))
            await pg.evaluate("N.busy=0;N.go('pruebas')");await pg.wait_for_timeout(1500);await pg.evaluate("[...document.querySelectorAll('.ptest .wt')][2].click();document.querySelector('.pboss').scrollIntoView()");await pg.wait_for_timeout(500);await pg.screenshot(path='q_minis_%s.png'%tag)
            await pg.evaluate("N.debug.show('game');N.startRun({stage:0,hero:'lupe',risk:4,players:1});0");await pg.wait_for_timeout(700)
            await pg.evaluate("N.R.P.lv=5;N.R.P.xp=N.R.P.xpN;0");await pg.wait_for_timeout(1200);await pg.screenshot(path='q_tal_%s.png'%tag)
            await pg.evaluate("document.querySelector('.talc').click()");await pg.wait_for_timeout(500);print(tag,await pg.evaluate("JSON.stringify(N.R.tal)"))
            await pg.evaluate("N.unlock('primer');N.unlock('aguante');N.unlock('reto1');N.R.t=130;N.R.P.hp=0;N.G.hurt(999,'x');0");await pg.wait_for_timeout(5500);await pg.screenshot(path='q_res_%s.png'%tag)
            print(tag,errs[:3]);await ctx.close()
        await b.close()
asyncio.run(main())
