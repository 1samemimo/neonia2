"""Amigo caído: uno cae lejos, cerca y con poco tiempo. uso: cae.py [ancho alto]"""
import asyncio,sys
sys.path.insert(0,'/home/claude/tests')
from PIL import Image
from playwright.async_api import async_playwright
from red1b import nuevo
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;H=int(sys.argv[2]) if len(sys.argv)>2 else 844
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click();if(N.R&&N.R.P&&!N.R.P.down)N.R.P.hp=N.R.P.max=99999},300);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;N.S.seen=N.S.seen||{};N.S.seen.tut=1;0"
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();er=[];(ca,a),(cb,g)=await nuevo(b,'A',er,W,H),await nuevo(b,'B',er,W,H)
    for p in(a,g):await p.evaluate(AU)
    await a.evaluate("()=>{N.S.sel='kumo';N.NET.name='Ana';N.NET.join('CAE',true,ok=>N.debug.lobby())}");await a.wait_for_timeout(900)
    await g.evaluate("()=>{N.S.sel='nova';N.NET.name='Beto';N.NET.join('CAE',false,ok=>N.debug.lobby())}");await g.wait_for_timeout(1800)
    await a.evaluate("N.NET.hostStart({stage:0,risk:1,pacts:[]})");await a.wait_for_timeout(11000)
    ims=[]
    async def foto(p):
      await p.screenshot(path='/tmp/ca.png');ims.append(Image.open('/tmp/ca.png').convert('RGB').resize((W,H)))
    # Beto se va lejos y cae
    await g.evaluate("()=>{var R=N.R,P=R.P;P.x=N.R.map.W/2+520;P.y=N.R.map.H/2-430;N.MAP.unstick(P)}");await a.evaluate("()=>{var P=N.R.P;P.x=N.R.map.W/2;P.y=N.R.map.H/2;N.MAP.unstick(P)}");await g.wait_for_timeout(1500)
    await g.evaluate("()=>{clearInterval(window.__auto);N.R.P.inv=0;N.R.P.hp=0;N.NET.down()}")
    for i in range(3):
      await a.wait_for_timeout(1100);await foto(a)
    await foto(g)
    for (fx,fy) in ((-190,150),(-60,210),(150,-60)):
      await a.evaluate("([x,y])=>{var o=Object.values(N.NET.fr)[0],P=N.R.P;P.x=o.x+x;P.y=o.y+y}",[fx,fy]);await a.wait_for_timeout(1300);await foto(a)
    await foto(g)
    await g.evaluate("N.R.downT=9.5;0");await a.wait_for_timeout(1500);await foto(a)
    await a.evaluate("()=>{var o=Object.values(N.NET.fr)[0],P=N.R.P;P.x=o.x+20;P.y=o.y+6}");await a.wait_for_timeout(1100);await foto(a);await foto(g);await a.wait_for_timeout(2500);await foto(a)
    n=6 if W<H else 3;o=Image.new('RGB',(W*n,H*((len(ims)+n-1)//n)))
    for i,m in enumerate(ims):o.paste(m,((i%n)*W,(i//n)*H))
    s=min(1,2000/o.width);o.resize((int(o.width*s),int(o.height*s)),Image.LANCZOS).save(f'/home/claude/tests/cae_{W}.png')
    print(await a.evaluate("[N.RESCATE.err,Object.values(N.NET.fr).map(o=>o.dn)]"),await g.evaluate("[N.RESCATE.err,N.R.P.down,N.R.P.hp]"),er[:4]);await b.close()
asyncio.run(main())
