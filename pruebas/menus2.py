import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1];S=sys.argv[2].split(',')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in [('p',390,844,True),('l',844,390,True),('d',1280,720,False)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
            await pg.route('**/*', lambda r: r.abort() if ('jsdelivr' in r.request.url or 'nostr' in r.request.url) else r.continue_())
            await pg.goto(U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(3600)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=4321;N.S.st.runs=12;N.S.st.kills=8450;N.S.st.bosses=4;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.debug.show('menu');0")
            for s in S:
                await pg.evaluate("N.busy=0;N.go('%s')"%s);await pg.wait_for_timeout(2300);await pg.screenshot(path='/home/claude/work/menus/m_%s_%s.png'%(s,tag))
                print(tag,s,await pg.evaluate("(()=>{var u=document.getElementById('ui');return [u.scrollWidth,innerWidth,u.scrollHeight,innerHeight].join()})()"))
            print(tag,errs[:3]);await ctx.close()
        await b.close()
asyncio.run(main())
