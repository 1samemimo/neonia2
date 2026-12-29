"""Cacería: juega varias zonas al hilo en la MISMA página (sesión larga), con el robot, y al final junta los errores escondidos (N.*.err), memoria, lienzos y oyentes.
uso: caza.py URL zonas(0,1,2…) minutos"""
import asyncio,sys,json,time
from playwright.async_api import async_playwright
U=sys.argv[1];ZS=[int(x) for x in sys.argv[2].split(',')];MIN=float(sys.argv[3]) if len(sys.argv)>3 else 10.5
PRE="""()=>{window.__cv=0;var o=document.createElement.bind(document);document.createElement=function(t){if(String(t).toLowerCase()==='canvas')window.__cv++;return o.apply(document,arguments)};window.__ls=0;var a=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(){window.__ls++;return a.apply(this,arguments)}}"""
ERR="""()=>{var L=[],V=new Set();function ve(o,n,p){if(!o||typeof o!=='object'&&typeof o!=='function'||V.has(o)||p>2)return;V.add(o);var k;try{k=Object.keys(o)}catch(e){return}for(var i=0;i<k.length&&i<400;i++){var v;try{v=o[k[i]]}catch(e){continue}if(/^(err|_err|error|ERR)$/.test(k[i])&&v)L.push(n+'.'+k[i]+': '+String(v&&v.stack||v).slice(0,260));else if(p<2&&v&&(typeof v==='object'&&!Array.isArray(v)&&!(v instanceof Node))&&k[i]!=='R'&&k[i]!=='S')ve(v,n+'.'+k[i],p+1)}}ve(N,'N',0);return L}"""
JUEGA="""([z,min])=>new Promise(async ok=>{var o={stage:z,hero:N.S.sel||'nova',players:1,risk:1,pacts:[]};var R0=N.R;for(var q0=0;q0<20&&N.R===R0;q0++){N.go('game',function(){N.startRun(o)});await new Promise(r=>setTimeout(r,500))}var R=N.R;if(!R){ok({z:z,no:1});return}R.paused=false;var lv=N.levelUp;N.levelUp=function(c,f){N.applyChoice(c[Math.floor(Math.random()*c.length)]);if(f)f()};var t0=performance.now(),n=0,mx=0,mE=0,mF=0,a=Math.random()*6.28,ag=0;var mv=N.move;N.move=function(){return{x:Math.cos(a),y:Math.sin(a)}};
 while(R===N.R&&!R.over&&R.t<min*60&&performance.now()-t0<70000){var q=performance.now();for(var i=0;i<30;i++){if(R.paused){var ov=document.getElementById('ov');var b=ov&&ov.querySelector('.lotc,.antx button,.tgx button,.chestov .nav,button');if(b)b.click();R.paused=false}if(R.choosing)R.choosing=false;R.P.hp=R.P.max;if((ag+=1/60)>.7){ag=0;a+=(Math.random()-.5)*2.4}N.update(1/60);n++;if(R.over)break}
  if(R.won&&!R.inf)break;var d=performance.now()-q;if(d>mx)mx=d;mE=Math.max(mE,R.E.length);mF=Math.max(mF,R.FX.length);if(n%240===0){try{N.draw&&N.draw(R.t)}catch(e){window.__de=String(e&&e.stack||e)}}await new Promise(r=>setTimeout(r,0))}
 N.levelUp=lv;N.move=mv;ok({z:N.STAGES[z].id,t:+(R.t/60).toFixed(1),won:R.won?1:0,k:R.kills,E:mE,FX:mF,peor:Math.round(mx),de:window.__de||null,ms:Math.round(performance.now()-t0)})})"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--js-flags=--expose-gc','--enable-precise-memory-info']);c=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True);pg=await c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append('consola: '+m.text[:200]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None)
        import os
        async def ruta(r):
            u=r.request.url
            if '/arte/' in u:
                f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
                return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
            return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
        await pg.route('**/*',ruta);await pg.add_init_script('('+PRE+')()');await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{N.S.seen.tut=1;N.S.newsSeen=N.NEWS&&N.NEWS.ver;try{N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1})}catch(e){}return 0}")
        M="()=>{if(window.gc)gc();return{mb:+(performance.memory.usedJSHeapSize/1e6).toFixed(1),cv:__cv,ls:__ls,dom:document.getElementsByTagName('*').length}}"
        print('inicio',await pg.evaluate(M))
        for z in ZS:
            try:r=await pg.evaluate(JUEGA,[z,MIN])
            except Exception as x:r=str(x)[:300]
            await pg.evaluate("()=>{document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.busy=0;try{N.go('menu')}catch(e){}return 0}");await pg.wait_for_timeout(900)
            print(json.dumps(r,ensure_ascii=False),await pg.evaluate(M),flush=True)
        print('ESCONDIDOS',json.dumps(await pg.evaluate(ERR),ensure_ascii=False,indent=0));print('PAGINA',er[:8]);await b.close()
asyncio.run(main())
