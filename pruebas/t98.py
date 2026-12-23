import asyncio,sys
from playwright.async_api import async_playwright
OUT='/home/claude/tests/menu/'
VPS=[('p390',390,844,True),('p360',360,740,True),('p320',320,568,True),('l844',844,390,True),('l740',740,360,True),('t768',768,1024,True),('t1024',1024,768,True),('d1280',1280,720,False),('d1920',1920,1080,False)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in VPS:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1' if mob else None)
            pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)))
            await pg.route('**/*', lambda r: r.abort() if ('jsdelivr' in r.request.url or 'nostr' in r.request.url) else r.continue_())
            await pg.goto('http://localhost:8766/neonia2_web.html');await pg.wait_for_timeout(500);await pg.click('#bt');await pg.wait_for_timeout(700)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=1234;N.busy=0;N.go('menu');0");await pg.wait_for_timeout(1300)
            info=await pg.evaluate("""(function(){var iw=innerWidth,ih=innerHeight,ui=document.getElementById('ui'),o=[];[].forEach.call(document.querySelectorAll('#ui *'),function(e){var r=e.getBoundingClientRect();if(r.width>0&&(r.right>iw+1||r.left<-1))o.push(e.className||e.tagName)});return JSON.stringify({sw:ui.scrollWidth,sh:ui.scrollHeight,ih:ih,iw:iw,over:o.slice(0,5)})})()""")
            await pg.screenshot(path=OUT+tag+'.png');print(tag,info,errs[:2]);await ctx.close()
        await b.close()
asyncio.run(main())
