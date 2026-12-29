"""gema justo encima de un bug magnético: ¿se queda sin lugar?"""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for v in sys.argv[1:]:
            pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:120]));await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127','data:','blob:')) else r.continue_())
            await pg.goto(v);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1000)
            await pg.evaluate("()=>{N.S.seen.tut=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.go('game',function(){N.startRun({stage:1,hero:'nova',players:1,risk:1,pacts:[]})})}");await pg.wait_for_timeout(9000)
            r=await pg.evaluate("()=>{var R=N.R,e=N.G.spawn('bitito',R.P.x+90,R.P.y,{force:1});e.mod='magnetico';e.spd=0;R.G.push({k:'gem',x:e.x,y:e.y,v:1,t:0,fly:0});window.__g=R.G[R.G.length-1];var t=R.t;for(var i=0;i<6;i++){__g.x=e.x;__g.y=e.y;N.update(1/60)}return[__g.x,__g.y,e.mod]}")
            t0=await pg.evaluate("N.R.t");await pg.wait_for_timeout(1500);print(v[-9:],r,'tiempo',round(t0,1),'→',round(await pg.evaluate("N.R.t"),1),er);await pg.close()
        await b.close()
asyncio.run(main())
