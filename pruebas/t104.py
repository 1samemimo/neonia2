import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.busy=0;N.go('menu');0");await pg.wait_for_timeout(900)
        await pg.click('.prueba');await pg.wait_for_timeout(900)
        await pg.screenshot(path='ptest.png',full_page=True)
        print('btns',await pg.evaluate("document.querySelectorAll('.ptest .pbb').length"))
        # fight secret boss (saul?) 
        idx=await pg.evaluate("N.STAGES.findIndex(function(s){return s.secret==='saul'})")
        await pg.evaluate("document.querySelectorAll('.ptest .pboss')[0].children[%d].click()"%idx);await pg.wait_for_timeout(9000)
        print('run',await pg.evaluate("JSON.stringify({st:N.R&&N.R.S.id,t:N.R&&Math.round(N.R.t),boss:!!(N.R&&N.R.boss),bid:N.R&&N.R.boss&&N.R.boss.bid,lv:N.R&&N.R.P.lv})"))
        await pg.screenshot(path='ptest_boss.png')
        print('errors',errs[:4]);await b.close()
asyncio.run(main())
