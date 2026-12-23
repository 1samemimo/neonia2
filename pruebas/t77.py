import asyncio,json
from playwright.async_api import async_playwright
OUT='/home/claude/tests/pol/'
async def main(w,hh,tag,mob):
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':w,'height':hh},has_touch=mob,is_mobile=mob);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(400)
        await pg.click('#bt');await pg.wait_for_timeout(1000)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.chips=60000;N.S.up={dmg:5,crit:5,haste:5,hp:3,arm:1};0")
        await pg.evaluate("N.busy=0;N.go('taller')");await pg.wait_for_timeout(1300)
        # buy area x2 and amt
        for i in range(3):
            await pg.evaluate("var b=[].filter.call(document.querySelectorAll('.t2n'),function(n){return /Área|Uno más/.test(n.textContent)});b.forEach(function(n){var x=n.querySelector('.nav.prim');x&&x.click()});0");await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT+'t2_%s.png'%tag)
        print('up',await pg.evaluate("JSON.stringify(N.S.up)"),await pg.evaluate("N.S.chips"))
        # refund
        await pg.evaluate("var r=document.querySelector('.t2rf');r.click();r.click();0");await pg.wait_for_timeout(300)
        print('refund',await pg.evaluate("JSON.stringify({up:N.S.up,chips:N.S.chips})"))
        await pg.evaluate("N.S.up={amt:1,crit:5,arm:3,dodge:5,second:1,socio:1,luck:3,haste:5,area:5,reg:5};N.busy=0;N.debug.startCount({stage:0,hero:'nova',risk:4,players:1})");await pg.wait_for_timeout(4300)
        print('run',await pg.evaluate("JSON.stringify({tk:N.R.tk,bf:N.R.bf,shield:N.R.P.shield})"))
        await pg.evaluate("N.R.t=34;0");await pg.wait_for_timeout(3500);await pg.screenshot(path=OUT+'t2lot_%s.png'%tag)
        print('lot cards',await pg.evaluate("document.querySelectorAll('.lotc').length"))
        print('errors',errs[:6]);await b.close()
asyncio.run(main(1280,720,'d',False));asyncio.run(main(390,844,'p',True))
