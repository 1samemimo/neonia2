import asyncio
from playwright.async_api import async_playwright
UA='Mozilla/5.0 (Linux; Android 14; 23078PND5G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for vp in [(360,800),(390,844),(800,360),(1280,720)]:
            mob=vp[0]<900
            ctx=await b.new_context(viewport={'width':vp[0],'height':vp[1]},is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1,user_agent=UA if mob else None);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)))
            await pg.route('**/*', lambda r: r.abort() if ('jsdelivr' in r.request.url or 'nostr' in r.request.url) else r.continue_())
            await pg.goto('http://localhost:8766/neonia2_web.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.sel='papitas';N.busy=0;N.go('menu');0");await pg.wait_for_timeout(1300)
            r=await pg.evaluate("(function(){var m=document.querySelector('.menu3').getBoundingClientRect();return JSON.stringify({l:Math.round(m.left),r:Math.round(m.right),iw:innerWidth,sw:document.documentElement.scrollWidth,lay:document.body.dataset.lay})})()")
            print(vp,r,errs[:2]);await pg.screenshot(path='fix_%dx%d.png'%vp);await ctx.close()
        await b.close()
asyncio.run(main())
