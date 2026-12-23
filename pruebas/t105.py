import asyncio,sys
from playwright.async_api import async_playwright
SC=sys.argv[1] if len(sys.argv)>1 else 'gacha'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in [('p',390,844,True),('d',1280,720,False)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
            await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
            await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=4321;N.busy=0;N.go('%s');0"%SC);await pg.wait_for_timeout(1500)
            await pg.screenshot(path='scr_%s_%s.png'%(SC,tag),full_page=True)
            print(tag,errs[:3],await pg.evaluate("document.getElementById('ui').scrollHeight"));await ctx.close()
        await b.close()
asyncio.run(main())
