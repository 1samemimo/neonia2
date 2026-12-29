"""¿quién deja oyentes colgados en window/document en cada partida? oyentes.py URL"""
import asyncio,sys,json
from playwright.async_api import async_playwright
PRE="""()=>{window.__L=[];window.MENU=0;[window,document].forEach(function(o){var a=o.addEventListener,r=o.removeEventListener;o.addEventListener=function(t,f,c){__L.push({t:t,f:f,s:(new Error).stack.split('\\n').slice(2,5).map(x=>x.trim().replace(/https?:.*\\//,'')).join(' < '),n:window.__n||0});return a.call(o,t,f,c)};o.removeEventListener=function(t,f,c){for(var i=__L.length-1;i>=0;i--)if(__L[i].t===t&&__L[i].f===f){__L.splice(i,1);break}return r.call(o,t,f,c)}})}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True);pg=await c.new_page();await pg.add_init_script('('+PRE+')()')
        await pg.goto(sys.argv[1]);await pg.wait_for_timeout(2500);await pg.tap('#bt');await pg.wait_for_timeout(1500)
        for n in range(1,5):
            await pg.evaluate("(n)=>{window.__n=n;N.go('game',function(){N.startRun({stage:n,hero:'nova',players:1,risk:1,pacts:[]})})}",n);await pg.wait_for_timeout(2500)
            await pg.evaluate("()=>{N.R.over=true;N.results(false)}");await pg.wait_for_timeout(900);await pg.evaluate("()=>{if(MENU){N.R=null;N.go('menu')}}");await pg.wait_for_timeout(1200)
        L=await pg.evaluate("()=>__L.map(q=>[q.n,q.t,q.s,String(q.f).slice(0,110)])")
        from collections import Counter
        C=Counter((q[1],q[3]) for q in L if q[0]>0);E={(q[1],q[3]):q[2] for q in L}
        for k,v in C.most_common(20): print(v,k[0],'|',k[1],'|',E[k][:230])
        await b.close()
asyncio.run(main())
