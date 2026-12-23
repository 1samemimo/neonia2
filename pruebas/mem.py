# memoria de lienzos: lo que un iPhone cuenta contra la pestaña
import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1]
INI="""(function(){var L=window.__CV=[],o=document.createElement.bind(document);document.createElement=function(t){var e=o.apply(document,arguments);if(String(t).toLowerCase()==='canvas')L.push(new WeakRef(e));return e};if(window.OffscreenCanvas){var O=OffscreenCanvas;window.OffscreenCanvas=function(w,h){var c=new O(w,h);L.push(new WeakRef(c));return c}}
window.__MB=function(){var s=0,n=0,g=[];L.forEach(function(r){var c=r.deref();if(c&&c.width*c.height){s+=c.width*c.height*4;n++;g.push([c.width+'x'+c.height,c.width*c.height*4/1048576])}});g.sort(function(a,b){return b[1]-a[1]});return[Math.round(s/1048576)+' MB',n,g.slice(0,8).map(function(q){return q[0]+' '+q[1].toFixed(1)}).join(' · '),performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB js':'']}})();window.__SINLUZ=0;"""
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--js-flags=--expose-gc','--enable-precise-memory-info']);c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=3,is_mobile=True,has_touch=True);p=await c.new_page();await p.add_init_script(INI);er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]))
        await p.goto('file://'+U);await p.wait_for_timeout(900)
        try:await p.click('#bt',timeout=2500)
        except Exception:pass
        async def di(t):
            await p.evaluate("window.gc&&gc()");await p.wait_for_timeout(300);await p.evaluate("window.gc&&gc()");print(t,await p.evaluate("__MB()"),flush=True)
        await p.wait_for_timeout(3000);await di('menú')
        await p.evaluate("N.PRUEBAS=1;N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};0")
        for st in [int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '0,4').split(',')]:
            await p.evaluate("s=>{N.S.sel='nova';N.debug.startCountAt?N.debug.startCountAt({stage:s,hero:'nova',risk:1,players:1,pacts:[]},Date.now()+300):0}",st);await p.wait_for_timeout(9000);await p.evaluate("N.R&&(N.R.P.max=N.R.P.hp=1e6);0");await di('mundo %d inicio'%st)
            await p.evaluate("N.R&&(N.R.t=290);0");await p.wait_for_timeout(12000);await di('mundo %d minuto 5'%st)
        print('err',er[:5]);await b.close()
asyncio.run(main())
