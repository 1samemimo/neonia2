# cuántos lienzos nuevos y lecturas de pixeles hay por segundo ya en marcha, y quién los hace
import asyncio,sys,json
from playwright.async_api import async_playwright
U=sys.argv[1];ST=int(sys.argv[2]);NB=int(sys.argv[3]);SEG=int(sys.argv[4])
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--js-flags=--expose-gc']);c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=3,is_mobile=True,has_touch=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        await pg.add_init_script("""window.__NO_DIRECTO=1;window.__SINLUZ=1;Error.stackTraceLimit=9;window.__CT={};window.__CN=0;window.__GI=0;window.__BY=0;(function(){var o=document.createElement.bind(document);document.createElement=function(t){var e=o.apply(null,arguments);if(t==='canvas'&&window.__ON){window.__CN++;var s=(new Error().stack||'').split('\\n').slice(2,8).map(x=>x.replace(/^\\s*at /,'').replace(/\\(?http[^ ]*?:(\\d+):(\\d+)\\)?/,'$1:$2')).join(' < ');window.__CT[s]=(window.__CT[s]||0)+1}return e};
        var gi=CanvasRenderingContext2D.prototype.getImageData;CanvasRenderingContext2D.prototype.getImageData=function(){if(window.__ON){window.__GI++;var s='GID '+(new Error().stack||'').split('\\n').slice(2,6).map(x=>x.replace(/^\\s*at /,'').replace(/\\(?http[^ ]*?:(\\d+):(\\d+)\\)?/,'$1:$2')).join(' < ');window.__CT[s]=(window.__CT[s]||0)+1}return gi.apply(this,arguments)}})();""")
        await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(1200)
        await pg.evaluate("N.S.seen.tut=1;N.S.seen.news=1;N.STORY.toast=function(){};N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.opts.gfx=3;N.GFX.aplica();0")
        await pg.evaluate("s=>{N.startRun({stage:s,hero:'nova',risk:1,pacts:[],players:1});N.go('game')}",ST);await pg.wait_for_timeout(4000)
        await pg.evaluate("""(nb)=>{var R=N.R,P=R.P;N.DEV=Object.assign(N.DEV||{},{god:1});P.w=[{id:'estrella',lv:6,t:.4,a:0,t0:0},{id:'disco',lv:5,t:.4,a:0,t0:0},{id:'rayo',lv:5,t:.4,a:0,t0:0},{id:'petardo',lv:5,t:.4,a:0,t0:0}];
          window.__K=setInterval(()=>{R.choosing=false;document.querySelectorAll('.lvl,.chestov').forEach(e=>e.remove());P.xp=0;P.hp=P.max;var n=R.E.filter(e=>!e.dead).length,T=N.G.pool();for(var i=n;i<nb;i++){var a=Math.random()*6.28,d=60+Math.random()*180;N.G.spawn(T[i%T.length],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1})}},200);window.__ON=1}""",NB)
        for i in range(SEG//10):
            await pg.evaluate("window.__CN=0;window.__GI=0;window.__CT={};window.__t0=N.R.t;window.__f=0;(function f(){window.__f++;if(window.__ON)requestAnimationFrame(f)})()")
            await pg.wait_for_timeout(10000)
            r=await pg.evaluate("({c:__CN,g:__GI,t:+(N.R.t-__t0).toFixed(1),f:__f,top:Object.entries(__CT).sort((a,b)=>b[1]-a[1]).slice(0,7),mem:performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):0})")
            print('seg',(i+1)*10,'lienzos',r['c'],'lecturas',r['g'],'juego',r['t'],'cuadros',r['f'],'MB',r['mem'],flush=True)
            if i in(0,SEG//10-1):
                for s,n in r['top']:print('   ',n,s[:330])
        print(er[:3]);await b.close()
asyncio.run(m())
