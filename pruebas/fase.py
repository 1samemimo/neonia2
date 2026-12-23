"""python3 -P /tmp/fase.py URL W H out jefe(15-17) id fases seg"""
import asyncio,sys
from PIL import Image
from playwright.async_api import async_playwright
U,W,H,O,SI,ID=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],int(sys.argv[5]),sys.argv[6]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();mo=min(W,H)<600;c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2 if mo else 1,has_touch=mo,is_mobile=mo);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));p.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' or 'hojas' in m.text else None)
    await p.goto(U);await p.wait_for_timeout(1200)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.seen.cj={badbuncio:1,mia:1,saul:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2200);await p.evaluate("(si)=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P){R.P.hp=R.P.max=99999;R.P.w=[]}},120);N.debug.startCount({stage:si,hero:'nova',risk:1,players:1})}",SI)
    await p.wait_for_timeout(9000);await p.evaluate("()=>{var R=N.R;R.miniCalled=1;R.t=(R.S.bossAt||600)-1}")
    for i in range(60):
      await p.wait_for_timeout(300)
      if await p.evaluate("!!(N.R&&N.R.boss)"):break
    await p.wait_for_timeout(7000);ims=[]
    for ph in range(3):
      if ph:await p.evaluate("(k)=>{var e=N.R.boss;if(e)e.hp=e.max*k}",[1,.6,.28][ph]);await p.wait_for_timeout(1500)
      for i in range(4):
        await p.wait_for_timeout(1700);f=f'/tmp/f_{ph}{i}.png';await p.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
    w,h=ims[0].size;n=6 if h>w else 3;o=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)))
    for i,m in enumerate(ims):o.paste(m,((i%n)*w,(i//n)*h))
    k=min(1,2000/o.width);o.resize((int(o.width*k),int(o.height*k)),Image.LANCZOS).save(O);print(await p.evaluate("[N.LW,N.LH,N.R.boss&&N.R.boss.ph,N.HOJAS&&N.HOJAS.err,N.HOJAS&&N.HOJAS.falla]"),er[:3]);await b.close()
asyncio.run(main())
