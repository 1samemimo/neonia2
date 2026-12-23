import asyncio,sys
from playwright.async_api import async_playwright
INI="window.__SINLUZ=%d;(function(){var o=requestAnimationFrame.bind(window),A=0,F=[],last=0;window.requestAnimationFrame=function(f){return o(function(t){var a=performance.now();f(t);var d=performance.now()-a;if(t!==last){if(last)F.push([t-last,A]);A=0;last=t}A+=d})};window.__per=function(){var x=F.splice(0),i=x.map(q=>q[0]).sort((a,b)=>a-b),j=x.map(q=>q[1]).sort((a,b)=>a-b),p=(L,k)=>+(L[Math.floor(L.length*k)]||0).toFixed(1);return{n:x.length,cuadro:[p(i,.5),p(i,.95)],js:[p(j,.5),p(j,.95),p(j,.99)]}}})();"
async def main():
    W=[int(x) for x in sys.argv[2].split(',')];SL=int(sys.argv[3]) if len(sys.argv)>3 else 1
    async with async_playwright() as pw:
        for U in sys.argv[1].split(','):
            b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,is_mobile=True,has_touch=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:160]));await p.add_init_script(INI%SL);await p.goto('file://'+U);await p.wait_for_timeout(700);await p.click('#bt');await p.wait_for_timeout(4500)
            await p.evaluate("N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{N.S.story.pre[c.id]=1});N.S.seen.tut=1;N.S.opts.gfx=3;N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};window.__auto=setInterval(function(){var o=document.getElementById('ov'),b=o&&o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);0")
            for w in W:
                await p.evaluate("w=>{N.debug.startCount({stage:w,hero:'nova',risk:0,players:1})}",w);await p.wait_for_timeout(5500);await p.evaluate("N.S.opts.gfx=3;N.R.P.hp=N.R.P.max=1e7;N.R.t=100;for(var i=0;i<110;i++){var a=i*2.4;N.G.spawn('bit'in N.EST?'bit':Object.keys(N.EST)[0],N.R.P.x+Math.cos(a)*(90+i),N.R.P.y+Math.sin(a)*(90+i),{force:1})}__per();0");await p.wait_for_timeout(5000);r=await p.evaluate("[__per(),N.R.E.filter(e=>!e.dead).length,N.S.opts.gfx]");print(U.split('/')[-1],'mundo',w,r,flush=True)
            print(er[:3]);await b.close()
asyncio.run(main())
