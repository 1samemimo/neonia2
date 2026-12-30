# plano completo de una zona, armado por pedazos de cámara, sin bugs: plano.py URL out zona
import asyncio,sys,io,json
from PIL import Image
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':1500,'height':1000},device_scale_factor=1);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.goto(sys.argv[1]);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("(z)=>{if(z<0)z=N.CENTRAL.alta()||N.STAGES.length-1;N.S.seen.tut=1;N.S.st.runs=20;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;document.querySelectorAll('.newsov').forEach(e=>e.remove());N.startRun({stage:z,hero:'nova',risk:1,players:1,pacts:[]});N.UI.show('game')}",int(sys.argv[3]));await pg.wait_for_timeout(5500)
    I=await pg.evaluate("()=>{var R=N.R;var st=document.createElement('style');st.textContent='#hud,#ov,.rad,.toast,.banner,.emob{display:none!important}';document.head.appendChild(st);setInterval(()=>{R.E.length=0;R.EB&&(R.EB.length=0);R.P.hp=R.P.max;R.t=20;R.paused=false},50);return [R.W,R.H,N.LW,N.LH,R.map&&R.map.W,R.map&&R.map.H,Object.keys(R).filter(k=>/map|mp|W$|H$/i.test(k)).join()]}");print(I)
    W=I[0] or I[4] or 1600;H=I[1] or I[5] or 1600;LW,LH=I[2],I[3];o=Image.new('RGB',(int(W),int(H)));y=LH/2
    while y<H+LH/2:
        x=LW/2
        while x<W+LW/2:
            px,py=min(x,W-LW/2),min(y,H-LH/2)
            await pg.evaluate("([x,y])=>{var R=N.R;R.P.x=x;R.P.y=y;window.__q&&clearInterval(window.__q);window.__q=setInterval(()=>{R.P.x=x;R.P.y=y;R.cam.x=x-N.LW/2;R.cam.y=y-N.LH/2},8)}",[px,py]);await pg.wait_for_timeout(700)
            m=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').resize((int(LW),int(LH)),0);cm=await pg.evaluate("()=>[N.R.cam.x,N.R.cam.y]");o.paste(m,(int(cm[0]),int(cm[1])));x+=LW*.96
        y+=LH*.96
    o.save(sys.argv[2]);print(o.size,er[:2],await pg.evaluate('()=>N.CENTRAL&&N.CENTRAL.err'));await b.close()
asyncio.run(main())
