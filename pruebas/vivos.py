"""Memoria de lienzos vivos durante una partida. uso: vivos.py URL zona minutos(2,5,10) [HOJA]"""
import asyncio,sys,json,os
from playwright.async_api import async_playwright
U,z,MS=sys.argv[1],int(sys.argv[2]),[float(x) for x in sys.argv[3].split(',')]
PRE="""()=>{window.__W=[];var o=document.createElement.bind(document);document.createElement=function(t){var e=o.apply(document,arguments);if(String(t).toLowerCase()==='canvas'){var s=(new Error()).stack.split('\\n').slice(2,5).map(function(l){var m=/at (?:Object\\.|Array\\.)?([^ ]+) .*?:(\\d+):(\\d+)\\)?$/.exec(l);return m?m[1]+'@'+m[2]:'?'}).join('<');__W.push([new WeakRef(e),s])}return e};
window.__mide=function(){if(window.gc){gc();gc()}var T=0,n=0,Q={},V=[];__W.forEach(function(q){var c=q[0].deref();if(!c)return;V.push(q);var b=c.width*c.height*4/1048576;T+=b;n++;var k=Q[q[1]]||(Q[q[1]]=[0,0]);k[0]+=b;k[1]++});__W=V;return{MB:+T.toFixed(1),n:n,top:Object.entries(Q).sort((a,b)=>b[1][0]-a[1][0]).slice(0,9).map(x=>[x[0],+x[1][0].toFixed(1),x[1][1]])}}}"""
J="""([z,b])=>new Promise(async ok=>{if(!N.R||N.scr!=='game'){var o={stage:z,hero:'nova',players:1,risk:1,pacts:[]};N.go('game',function(){N.startRun(o)});await new Promise(r=>setTimeout(r,600));N.R.paused=false;N.levelUp=function(c,f){N.applyChoice(c[Math.floor(Math.random()*c.length)]);if(f)f()};window.__h=0;window.__ag=0;N.move=function(){return{x:Math.cos(__h),y:Math.sin(__h)}}}
 var R=N.R;while(!R.over&&R.t<b*60){for(var i=0;i<14;i++){if(R.paused){var ov=document.getElementById('ov');var bt=ov&&ov.querySelector('.lotc,.antx button,.tgx button,.chestov .nav,button');if(bt)bt.click();R.paused=false}if(R.choosing)R.choosing=false;R.P.hp=R.P.max;if((__ag+=1/60)>.7){__ag=0;__h+=(Math.random()-.5)*2.4}N.update(1/60)}await new Promise(r=>setTimeout(r,0))}R.paused=true;await new Promise(r=>setTimeout(r,300));var q=__mide();q.t=+(R.t/60).toFixed(1);q.E=R.E.length;R.paused=false;ok(q)})"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--js-flags=--expose-gc']);c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=3);pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:200]))
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);await pg.add_init_script('('+PRE+')()');await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1500);print('menu',json.dumps(await pg.evaluate("__mide()"))[:700])
        for m in MS:print(json.dumps(await pg.evaluate(J,[z,m]))[:1100],flush=True)
        await pg.evaluate("()=>{N.go('menu')}");await pg.wait_for_timeout(1500);print('regreso al menú',json.dumps(await pg.evaluate("__mide()"))[:900]);await b.close()
asyncio.run(main())
