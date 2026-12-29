"""¿Quién crea lienzos durante la partida? uso: lienzos.py URL zona min0 min1"""
import asyncio,sys,json,os
from playwright.async_api import async_playwright
sys.argv_=sys.argv;U,z,a,b_=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4])
PRE="""()=>{window.__on=0;window.__q={};window.__px=0;var o=document.createElement.bind(document);document.createElement=function(t){var e=o.apply(document,arguments);if(window.__on&&String(t).toLowerCase()==='canvas'){var s=(new Error()).stack.split('\\n').slice(2,7).map(function(l){var m=/at (?:Object\\.|Array\\.)?([^ ]+) .*?:(\\d+):(\\d+)\\)?$/.exec(l)||/()()(.*)/.exec(l);return m[1]+'@'+m[2]+':'+m[3]}).join(' < ');__q[s]=(__q[s]||0)+1}return e}}"""
J="""([z,a,b])=>new Promise(async ok=>{var o={stage:z,hero:'nova',players:1,risk:1,pacts:[]};N.go('game',function(){N.startRun(o)});await new Promise(r=>setTimeout(r,500));var R=N.R;R.paused=false;N.levelUp=function(c,f){N.applyChoice(c[Math.floor(Math.random()*c.length)]);if(f)f()};var n=0,h=0,ag=0;N.move=function(){return{x:Math.cos(h),y:Math.sin(h)}};
 while(!R.over&&R.t<b*60){if(R.t>=a*60)window.__on=1;for(var i=0;i<20;i++){if(R.paused){var ov=document.getElementById('ov');var bt=ov&&ov.querySelector('.lotc,.antx button,.tgx button,.chestov .nav,button');if(bt)bt.click();R.paused=false}if(R.choosing)R.choosing=false;R.P.hp=R.P.max;if((ag+=1/60)>.7){ag=0;h+=(Math.random()-.5)*2.4}N.update(1/60);n++}
 await new Promise(r=>setTimeout(r,0))}window.__on=0;var L=Object.entries(__q).sort((x,y)=>y[1]-x[1]);ok({tot:L.reduce((s,x)=>s+x[1],0),L:L.slice(0,14)})})"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True);pg=await c.new_page()
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);await pg.add_init_script('('+PRE+')()');await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1000)
        r=await pg.evaluate(J,[z,a,b_]);print('total',r['tot']);[print(n,s[:330]) for s,n in r['L']];await b.close()
asyncio.run(main())
