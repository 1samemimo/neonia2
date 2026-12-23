"""Escenas propias de los jefes amigos. uso: am3.py URL W H tag "badbuncio:vuelta,..." [pierde]"""
import asyncio,sys,time
from PIL import Image
from playwright.async_api import async_playwright
U=sys.argv[1];W=int(sys.argv[2]);H=int(sys.argv[3]);T=sys.argv[4];Q=sys.argv[5].split(',');PI=len(sys.argv)>6;SI={'badbuncio':15,'mia':16,'saul':17}
BOT="""()=>{window.__k={};window.__b=setInterval(()=>{var R=N.R,Z=N.AMIGOS3.z(),P=R&&R.P;if(!P)return;P.hp=P.max=99999;var tx=null,ty=null,a=R.arena;var set=(o)=>{['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].forEach(k=>{var on=!!o[k];if(on!==!!window.__k[k]){window.__k[k]=on;window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{key:k,code:k,bubbles:true}))}})};
 if(!Z||!a||window.__quieto){set({});return}
 if(Z.k==='vuelta'){var q=Z.L[Z.n];if(q){tx=q.x;ty=q.y}}
 else if(Z.k==='dice'){if(Z.c>=0){var an=Z.g0+(Z.c+.5)*Math.PI*2/3;tx=a.x+Math.cos(an)*a.r*.5;ty=a.y+Math.sin(an)*a.ry*.5}}
 else if(Z.k==='laser'){if(Z.it){tx=Z.it.x;ty=Z.it.y}else{var b=Z.L.filter(q=>q.on)[0],dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d>92){tx=b.x;ty=b.y}else if(d<56){tx=P.x-dx;ty=P.y-dy}else{window.__tg=(window.__tg||0)+1;if(window.__tg%4===0){tx=b.x;ty=b.y}}}}
 else if(Z.k==='pelota'){var bx=Z.b.x,by=Z.b.y,ux=Z.ar.x-bx,uy=Z.ar.y-by,l=Math.hypot(ux,uy)||1;tx=bx-ux/l*46;ty=by-uy/l*40}
 if(tx==null){set({});return}var X=tx-P.x,Y=ty-P.y,o={};if(Math.abs(X)>7)o[X>0?'ArrowRight':'ArrowLeft']=1;if(Math.abs(Y)>7)o[Y>0?'ArrowDown':'ArrowUp']=1;set(o)},50)}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for q in Q:
      id,k=q.split(':');c=await b.new_context(viewport={'width':W,'height':H},has_touch=W<900,is_mobile=W<900);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:300]) if m.type in('error','warning') else None)
      await p.goto(U);await p.wait_for_timeout(1200)
      await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.seen.cj={badbuncio:1,mia:1,saul:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.nuevo=0;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
      await p.wait_for_timeout(2000);await p.evaluate("(si)=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();if(N.R&&N.R.P)N.R.P.hp=N.R.P.max=99999},150);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}",SI[id])
      await p.wait_for_timeout(8000);await p.evaluate("()=>{var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-1}")
      for i in range(80):
        await p.wait_for_timeout(300)
        if await p.evaluate("!!(N.R&&N.R.boss&&N.R.arena)"):break
      await p.wait_for_timeout(5000);await p.evaluate("(k)=>{var e=N.R.boss;e.hp=e.max*k}",.28 if k=='laserojo' else .6);await p.wait_for_timeout(4500)
      if k=='laserojo':
        await p.evaluate("()=>{var e=N.R.boss;if(e.ph<3)e.hp=e.max*.28}");await p.wait_for_timeout(4500)
      await p.evaluate(BOT)
      if PI:await p.evaluate("()=>{window.__quieto=1}")
      await p.evaluate("(k)=>{window.__h=N.R.boss.hp;N.R.boss.max*=20;N.R.boss.hp*=20;N.AMIGOS3.va(k)}",k);ims=[];t0=time.time();v=None
      while time.time()-t0<42:
        await p.wait_for_timeout(450);z=await p.evaluate("()=>{var z=N.AMIGOS3.z(),e=N.R&&N.R.boss;return [z?z.k:null,z?+z.t.toFixed(1):0,z?z.n||z.r||z.ral||0:0,z?z.mio||z.ok||0:0,e?+e.tired||0:-1,e&&e.ph]}")
        if len(ims)<14:
          f=f'/tmp/a3_{T}_{len(ims)}.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
        if z[0]:v=z
        else:
          await p.wait_for_timeout(600);f=f'/tmp/a3_{T}_f.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'));break
      n=5 if W<H else 3;o=Image.new('RGB',(W*n,H*((len(ims)+n-1)//n)))
      for i,m in enumerate(ims):o.paste(m.resize((W,H)),((i%n)*W,(i//n)*H))
      s=min(1,2000/o.width);o.resize((int(o.width*s),int(o.height*s)),Image.LANCZOS).save(f'/home/claude/tests/a3_{T}_{id}_{k}.png')
      print(q,'última',v,'fin',z,await p.evaluate("N.AMIGOS3.err"),er[:4],flush=True);await c.close()
    await b.close()
asyncio.run(main())
