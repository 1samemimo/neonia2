"""¿Sobrevive el juego a un error? Rompe a propósito una gema (NaN), el dibujo y la lógica, y revisa que siga corriendo."""
import asyncio,sys,json,os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:160]))
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{N.S.seen.tut=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.go('game',function(){N.startRun({stage:0,hero:'nova',players:1,risk:1,pacts:[]})})}");await pg.wait_for_timeout(9000);await pg.screenshot(path='/tmp/falla0.png')
        E="()=>({t:+N.R.t.toFixed(2),fallas:N.FALLAS&&N.FALLAS.L.map(q=>[q.k,q.n]),G:N.R.G.length,px:Math.round(N.R.P.x),ov:!!document.querySelector('#ov .tgx')})"
        print('antes',await pg.evaluate(E))
        await pg.evaluate("()=>{N.R.G.push({k:'gem',x:NaN,y:10,v:1,t:0})}");await pg.wait_for_timeout(700);print('gema rota',await pg.evaluate(E))
        await pg.evaluate("()=>{N.R.P.x=NaN}");await pg.wait_for_timeout(700);print('héroe en NaN',await pg.evaluate(E))
        await pg.evaluate("()=>{var o=N.render;window.__o=o;var k=0;N.render=function(t){if(++k<20){N.g.save();N.g.translate(50,50);N.g.globalAlpha=.1;throw new Error('prueba dibujo')}return o.apply(this,arguments)}}");await pg.wait_for_timeout(1200);print('dibujo x20',await pg.evaluate(E));await pg.screenshot(path='/tmp/falla1.png')
        await pg.evaluate("()=>{N.render=function(){throw new Error('sin fin')}}");await pg.wait_for_timeout(5000);print('sin parar',await pg.evaluate(E));await pg.evaluate("()=>{N.render=window.__o}");await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/falla2.png');print(er);await b.close()
asyncio.run(main())
