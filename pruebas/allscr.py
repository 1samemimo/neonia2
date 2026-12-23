import asyncio,sys,json
from playwright.async_api import async_playwright
OUT='/home/claude/work/menus/'
only=sys.argv[1:] 
import os;os.makedirs(OUT,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in [('p',390,844,True),('l',844,390,True),('d',1280,720,False)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:160]))
            await pg.route('**/*', lambda r: r.abort() if ('jsdelivr' in r.request.url or 'nostr' in r.request.url) else r.continue_())
            await pg.goto('file:///home/claude/work/pub/menu.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.chips=4321;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});0")
            L=await pg.evaluate("Object.keys(N.UI.SCR)")
            if tag=='p':print(L)
            for s in L:
                if only and s not in only:continue
                try:
                    await pg.evaluate("N.busy=0;document.querySelectorAll('.gcine,.newsov').forEach(e=>e.remove());N.go('%s')"%s);await pg.wait_for_timeout(1900)
                    i=await pg.evaluate("""(()=>{var u=document.getElementById('ui'),b=u.querySelector('[data-back]')||u.querySelector('.back'),r=b&&b.getBoundingClientRect(),t=document.querySelector('.tbk');var tr=t&&t.getBoundingClientRect();return JSON.stringify([u.scrollWidth>innerWidth?'OVER':'ok',u.scrollHeight,r?[Math.round(r.left),Math.round(r.top),Math.round(r.width)]:null,tr&&tr.width?[Math.round(tr.left),Math.round(tr.top),Math.round(tr.width),Math.round(tr.height)]:null])})()""")
                    print(tag,s,i);await pg.screenshot(path=OUT+s+'_'+tag+'.png')
                except Exception as e: print(tag,s,'EXC',str(e)[:120])
            print(tag,'errs',errs[:5]);await ctx.close()
        await b.close()
asyncio.run(main())
