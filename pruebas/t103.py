import asyncio
from playwright.async_api import async_playwright
OUT='/home/claude/tests/menu/'
UA='Mozilla/5.0 (Linux; Android 14; 23078PND5G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
VPS=[('g390',390,844,3),('g360',360,780,3),('g320',320,568,2),('gl844',844,390,3),('gl740',740,360,3),('g768',768,1024,2),('g1280',1280,720,1)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,dpr in VPS:
            mob=w<1000
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,device_scale_factor=dpr,user_agent=UA if mob else None);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:120]))
            await pg.route('**/*', lambda r: r.abort() if ('jsdelivr' in r.request.url or 'nostr' in r.request.url) else r.continue_())
            await pg.goto('http://localhost:8766/neonia2_web.html');await pg.wait_for_timeout(500);await pg.click('#bt');await pg.wait_for_timeout(600)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.LOT.auto=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});void(N.levelUp=function(ch){N.applyChoice(ch[0])});N.debug.show('game');N.startRun({stage:0,hero:'pixa',risk:0,players:1});N.R.P.hp=N.R.P.max=9999;0")
            await pg.wait_for_timeout(9000)
            r=await pg.evaluate("""(function(){var o=[];[].forEach.call(document.querySelectorAll('#hud *'),function(e){var r=e.getBoundingClientRect();if(r.width>0&&r.height>0&&(r.right>innerWidth+1||r.left<-1||r.bottom>innerHeight+1||r.top<-1))o.push((e.className||e.tagName)+':'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.right)+','+Math.round(r.bottom))});var c=document.querySelector('canvas#c')||document.querySelector('canvas');var cr=c.getBoundingClientRect();return JSON.stringify({sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,bw:document.body.scrollWidth,bh:document.body.scrollHeight,iw:innerWidth,ih:innerHeight,cv:[Math.round(cr.left),Math.round(cr.top),Math.round(cr.width),Math.round(cr.height)],LW:N.LW,LH:N.LH,out:o.slice(0,6)})})()""")
            print(tag,r,errs[:2]);await pg.screenshot(path=OUT+tag+'.png');await ctx.close()
        await b.close()
asyncio.run(main())
