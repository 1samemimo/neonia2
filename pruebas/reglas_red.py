"""Las reglas del lugar en equipo: dos jugadores, misma regla y mismos objetos; el invitado la activa y el anfitrión responde. uso: reglas_red.py zona,zona,…"""
import asyncio,sys,json
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
from red1b import nuevo
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};0"
S="()=>{var R=N.R,E=R&&R.rg;return{mir:!!(R&&R.mirror),k:E&&E.k,t:E&&+E.t.toFixed(1),L:E&&E.L.map(p=>[p.i,Math.round(p.x),Math.round(p.y),p.st]),C:E&&E.C.length,B:E&&E.B.length,f:E&&E.x.f,xy:E&&[Math.round(E.x.x||0),Math.round(E.x.y||0)],err:N.REGLAS.err}}"
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        for z in sys.argv[1].split(','):
            (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
            for p in(a,g):await p.evaluate(AU)
            sala='RG'+z[:4].upper()
            await a.evaluate("(s)=>{N.S.sel='kumo';N.NET.name='Ana';N.NET.join(s,true,ok=>N.debug.lobby());return 0}",sala);await a.wait_for_timeout(700)
            await g.evaluate("(s)=>{N.S.sel='nova';N.NET.name='Beto';N.NET.join(s,false,ok=>N.debug.lobby());return 0}",sala);await g.wait_for_timeout(1500)
            i=await a.evaluate("(z)=>N.STAGES.findIndex(s=>s.id===z)",z);await a.evaluate("(i)=>{N.NET.hostStart({stage:i,risk:1,pacts:[]});return 0}",i);await a.wait_for_timeout(9000)
            for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=9999;0")
            await a.evaluate("()=>{var R=N.R;R.evAt=[];R.miniCalled=1;R._rgT=1e9;if(R.rg)N.REGLAS.cierra();N.REGLAS.abre(N.REGLAS.Z[R.S.id]==='*'?'trampas':N.REGLAS.Z[R.S.id]);return 0}")
            await a.wait_for_timeout(5000);A,B=await a.evaluate(S),await g.evaluate(S);ig=A['L']and B['L']and [x[:3] for x in A['L']]==[x[:3] for x in B['L']]
            print(z,'misma regla',A['k']==B['k'],'mismos objetos',ig,'| A',json.dumps(A)[:260],'| B',json.dumps(B)[:200])
            # el invitado va al objeto y lo activa
            q=await g.evaluate("()=>{var R=N.R,E=R.rg;if(!E)return null;var L=N.REGLAS.K[E.k].meta(E);if(!L.length)return null;var p=L[0];R.P.x=p.x;R.P.y=p.y+4;N.MAP.unstick(R.P);return[p.x,p.y]}")
            await g.wait_for_timeout(1600);A2,B2=await a.evaluate(S),await g.evaluate(S);print('   invitado en',q,'→ A',json.dumps({k:A2[k] for k in('L','C','B','f')}),'B',json.dumps({k:B2[k] for k in('L','C','B','f')}))
            await ca.close();await cb.close()
        print('err',er[:6]);await b.close()
asyncio.run(m())
