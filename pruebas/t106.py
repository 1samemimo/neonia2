import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in [('p',390,844,True),('d',1280,720,False)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
            await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
            await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=4321;N.busy=0;N.go('gacha');0");await pg.wait_for_timeout(800)
            await pg.evaluate("N.GACHA.S().f=20;N.GACHA.S().p50=58;N.UI.SCR.gacha.re(document.getElementById('ui'))")
            await pg.wait_for_timeout(400)
            await pg.evaluate("[...document.querySelectorAll('#ui button')].find(b=>b.textContent.indexOf('×10')>=0).click()")
            for i,tt in enumerate([900,1700,2600,3600,4400]):
                await pg.wait_for_timeout(tt-( [0,900,1700,2600,3600][i]))
                await pg.screenshot(path='/home/claude/tests/cin_%s_%d.png'%(tag,i))
            await pg.wait_for_timeout(1500);await pg.screenshot(path='/home/claude/tests/cin_%s_end.png'%tag)
            await pg.mouse.click(w//2,h//2);await pg.wait_for_timeout(700);await pg.screenshot(path='/home/claude/tests/cin_%s_after.png'%tag,full_page=True)
            print(tag,errs[:3]);await ctx.close()
        await b.close()
asyncio.run(main())
