import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in [('p',390,844,True),('d',1280,720,False),('l',844,390,True)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
            await pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
            await pg.goto('file:///home/claude/work/pub/menu.html');await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(6500);print(tag,await pg.evaluate("N.scr"),errs[:2]);await pg.screenshot(path='tit_%s.png'%tag);await ctx.close()
        await b.close()
asyncio.run(main())
