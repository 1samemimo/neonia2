"""El invitado se sube a la chalupa y la maneja: los dos deben verla en el mismo lugar."""
import asyncio,sys,json
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
from red1b import nuevo
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);if(c)c()};0"
S="()=>{var R=N.R,E=R&&R.rg,X=E&&E.x;return{k:E&&E.k,x:X&&Math.round(X.x),y:X&&Math.round(X.y),ab:R.P._ab||0,px:Math.round(R.P.x),py:Math.round(R.P.y),err:N.REGLAS.err}}"
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
        for p in(a,g):await p.evaluate(AU)
        await a.evaluate("(s)=>{N.S.sel='kumo';N.NET.name='Ana';N.NET.join(s,true,ok=>N.debug.lobby());return 0}",'CHALU');await a.wait_for_timeout(700)
        await g.evaluate("(s)=>{N.S.sel='nova';N.NET.name='Beto';N.NET.join(s,false,ok=>N.debug.lobby());return 0}",'CHALU');await g.wait_for_timeout(1500)
        i=await a.evaluate("N.STAGES.findIndex(s=>s.id==='xochimilco')");await a.evaluate("(i)=>{N.NET.hostStart({stage:i,risk:1,pacts:[]});return 0}",i);await a.wait_for_timeout(9000)
        for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=99999;0")
        await a.evaluate("()=>{var R=N.R;R.evAt=[];R.miniCalled=1;R._rgT=1e9;if(R.rg)N.REGLAS.cierra();N.REGLAS.abre('mariachi');R.P.x=1000;R.P.y=1200;N.MAP.unstick(R.P);return 0}")
        await a.wait_for_timeout(4000)
        await g.evaluate("""()=>{var R=N.R,P=R.P;window.__f=[0,0];N.move=function(){return{x:__f[0],y:__f[1]}};
          window.__iv=setInterval(function(){var X=R.rg&&R.rg.x;if(!X)return;if(!P._ab&&!window.__vi){var b=null,bd=1e9,a,r;for(a=0;a<48;a++)for(r=30;r<74;r+=4){var x=X.x+Math.cos(a/48*6.283)*r,y=X.y+Math.sin(a/48*6.283)*r;if(R.map.free(x,y)&&!R.map.box(x,y,5,3)&&r<bd){bd=r;b=[x,y]}}
           if(b&&Math.hypot(P.x-X.x,P.y-X.y)>80){P.x=b[0];P.y=b[1]}var l=Math.hypot(X.x-P.x,X.y-P.y)||1;__f=[(X.x-P.x)/l,(X.y-P.y)/l]}else{window.__vi=1;__f=[-.9,.42]}},60);return 0}""")
        for q in range(9):
            await g.wait_for_timeout(1300);A,B=await a.evaluate(S),await g.evaluate(S);print(q,'A',json.dumps(A),'B',json.dumps(B))
        print('err',er[:6]);await b.close()
asyncio.run(m())
