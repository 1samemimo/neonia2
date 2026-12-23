"""Retos de los jefes amigos entre dos jugadores de verdad. uso: am3red.py [k,k…] [pierde]"""
import asyncio,sys,time
sys.path.insert(0,'/home/claude/tests')
from PIL import Image
from playwright.async_api import async_playwright
from red1b import nuevo
KS=(sys.argv[1] if len(sys.argv)>1 and sys.argv[1] else 'vuelta,miadice,laserojo,pelota').split(',');PI=len(sys.argv)>2
SI={'vuelta':15,'miadice':16,'laserojo':16,'pelota':17}
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click();if(N.R&&N.R.P&&!N.R.P.down)N.R.P.hp=N.R.P.max=99999},300);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;N.S.seen=N.S.seen||{};N.S.seen.tut=1;N.S.seen.cj={badbuncio:1,mia:1,saul:1};0"
BOT="""(yo)=>{window.__k={};clearInterval(window.__b);window.__b=setInterval(()=>{var R=N.R,Z=N.AMIGOS3.z(),P=R&&R.P;if(!P)return;var tx=null,ty=null,a=R.arena;var set=(o)=>{['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].forEach(k=>{var on=!!o[k];if(on!==!!window.__k[k]){window.__k[k]=on;window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{key:k,code:k,bubbles:true}))}})};
 if(!Z||!a){set({});return}
 if(Z.k==='vuelta'){var L=Z.L.map((q,i)=>[q,i]).filter(q=>!q[0].on&&(yo?q[1]>=3:q[1]<3));if(!L.length)L=Z.L.map((q,i)=>[q,i]).filter(q=>!q[0].on);if(L.length){tx=L[0][0].x;ty=L[0][0].y}}
 else if(Z.k==='dice'){if(Z.c>=0){var an=Z.g0+(Z.c+.35+yo*.3)*Math.PI*2/3;tx=a.x+Math.cos(an)*a.r*.5;ty=a.y+Math.sin(an)*a.ry*.5}}
 else if(Z.k==='laser'){if(Z.it&&yo){tx=Z.it.x;ty=Z.it.y}else if(Z.mio){var b=Z.L.filter(q=>q.on)[0],dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d>92){tx=b.x;ty=b.y}else if(d<56){tx=P.x-dx;ty=P.y-dy}else{window.__tg=(window.__tg||0)+1;if(window.__tg%4===0){tx=b.x;ty=b.y}}}}
 else if(Z.k==='pelota'&&Z.b){var bx=Z.b.x,by=Z.b.y,ux=Z.ar.x-bx,uy=Z.ar.y-by,l=Math.hypot(ux,uy)||1;tx=bx-ux/l*46;ty=by-uy/l*40+(yo?18:-18)}
 if(tx==null){set({});return}var X=tx-P.x,Y=ty-P.y,o={};if(Math.abs(X)>7)o[X>0?'ArrowRight':'ArrowLeft']=1;if(Math.abs(Y)>7)o[Y>0?'ArrowDown':'ArrowUp']=1;set(o)},50)}"""
Q="()=>{var z=N.AMIGOS3.z(),R=N.R,e=R&&(R.boss||R.E.filter(q=>q.boss&&!q.dead)[0]);return [z?z.k:null,z?+z.t.toFixed(1):0,z?(z.k==='vuelta'?z.L.map(q=>q.on).join(''):z.k==='dice'?[z.r,z.c,+z.s.toFixed(1),z.ok||0,z.mal||0]:z.k==='laser'?[z.mio,!!z.it,Math.round(z.px),Math.round(z.py),z.m]:[z.b?Math.round(z.b.x):-1,z.b?Math.round(z.b.y):-1,+z.mio.toFixed(1),z.ral]):0,e?+(+e.tired||0).toFixed(1):-1,e?[e.ph,Math.round(e.x),Math.round(e.y),Math.round(e.hp)]:0]}"
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();er=[]
    for n,k in enumerate(KS):
      (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
      for p in(a,g):await p.evaluate(AU)
      sala='AMI%d'%n
      await a.evaluate("(s)=>{N.S.sel='kumo';N.NET.name='Ana';N.NET.join(s,true,ok=>N.debug.lobby())}",sala);await a.wait_for_timeout(900)
      await g.evaluate("(s)=>{N.S.sel='nova';N.NET.name='Beto';N.NET.join(s,false,ok=>N.debug.lobby())}",sala);await g.wait_for_timeout(1800)
      await a.evaluate("(s)=>N.NET.hostStart({stage:s,risk:1,pacts:[]})",SI[k])
      for i in range(60):
        await a.wait_for_timeout(500)
        if await a.evaluate("!!(N.R&&N.R.P)") and await g.evaluate("!!(N.R&&N.R.P)"):break
      await a.wait_for_timeout(4000);await a.evaluate("()=>{var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-1}")
      for i in range(60):
        await a.wait_for_timeout(500)
        if await a.evaluate("!!(N.R.boss&&N.R.arena)") and await g.evaluate("!!(N.R.E.some(q=>q.boss&&!q.dead)&&N.R.arena)"):break
      await a.wait_for_timeout(5000);await a.evaluate("(f)=>{var e=N.R.boss;e.hp=e.max*f}",.6);await a.wait_for_timeout(5000)
      if k=='laserojo':await a.evaluate("()=>{var e=N.R.boss;e.hp=e.max*.28}");await a.wait_for_timeout(5000)
      if not PI:
        await a.evaluate(BOT,0);await g.evaluate(BOT,1)
      await a.evaluate("(k)=>N.AMIGOS3.va(k)",k);t0=time.time();ims=[];v=[None,None]
      while time.time()-t0<45:
        await a.wait_for_timeout(500);x,y=await a.evaluate(Q),await g.evaluate(Q)
        if len(ims)<12 and int((time.time()-t0)*2)%3==0:
          for p in(a,g):
            f='/tmp/a3r.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
        if x[0] or y[0]:
          if time.time()-t0<44:print('  ',x[:3],y[:3],flush=True) if int((time.time()-t0)*2)%4==0 else None
          v=[x,y]
        elif time.time()-t0>1.5:break
      print(k,'FIN anfitrión',x,'| invitado',y,await a.evaluate("N.AMIGOS3.err"),await g.evaluate("N.AMIGOS3.err"),flush=True)
      await a.wait_for_timeout(700)
      for p in(a,g):
        f='/tmp/a3r.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
      if ims:
        W,H=ims[0].size;n2=4;o=Image.new('RGB',(W*n2,H*((len(ims)+n2-1)//n2)))
        for i,m in enumerate(ims):o.paste(m,((i%n2)*W,(i//n2)*H))
        s=2000/o.width;o.resize((2000,int(o.height*s)),Image.LANCZOS).save(f'/home/claude/tests/a3red_{k}.png')
      await ca.close();await cb.close()
    print('err',er[:8]);await b.close()
asyncio.run(main())
