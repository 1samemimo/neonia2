import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:200]))
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto(__import__('os').environ.get('NEO','file:///home/claude/work/pub/web.html'));await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(3500)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.debug.show('menu')");await pg.wait_for_timeout(500)
        await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)});0")
        L=[(0,'megaEmb'),(1,'gelaton'),(5,'toro'),(6,'mariachi'),(7,'rudo'),(3,'rataMetro'),(9,'trajinera'),(12,'dron')]
        for st,m in L:
            await pg.evaluate("N.debug.show('game');N.startRun({stage:%d,hero:'nova',risk:4,players:1});0"%st);await pg.wait_for_timeout(300)
            await pg.evaluate("""N.R.t=250;N.R.errDone=1;N.R.miniCalled=1;N.R.evAt=[];N.R.eliteAt=[];N.R.P.hp=N.R.P.max=1e6;N.R.form={c:1,s:1};var i;for(i=0;i<25;i++){var a=i/25*6.28;N.G.spawn(N.R.S.base[i%3],N.R.P.x+Math.cos(a)*90,N.R.P.y+Math.sin(a)*90,{force:1})}0""")
            await pg.wait_for_timeout(500);await pg.evaluate("N.BOSS.spawn('%s',true);0"%m)
            await pg.wait_for_timeout(1800);await pg.screenshot(path='/home/claude/work/balance/out/mini_%s_a.png'%m)
            await pg.wait_for_timeout(5200);await pg.screenshot(path='/home/claude/work/balance/out/mini_%s_b.png'%m)
            print(m,await pg.evaluate("(()=>{var t={};N.R.E.forEach(e=>{if(!e.dead&&!e.mini)t[e.t]=(t[e.t]||0)+1});return JSON.stringify(t)})()"))
        print(errs[:5]);await b.close()
asyncio.run(main())
