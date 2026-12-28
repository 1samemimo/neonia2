"""muerte y victoria cuadro por cuadro. python3 -P finales.py URL out [hero]"""
import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2];H=sys.argv[3] if len(sys.argv)>3 else 'nova'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();R=[]
    for modo in('muere','gana'):
      c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
      await p.goto(U);await p.wait_for_timeout(1500)
      await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};if(N.STORY){N.STORY.off=1}N.COMPAS.da('xolo');N.COMPAS.S().on='xolo';N.S.newsSeen=N.NOV;N.S.st.runs=20;N.S.owned['%s']=1;N.S.sel='%s';N.go('menu')}"%(H,H));await p.wait_for_timeout(1800)
      await p.evaluate("""(h)=>{N.levelUp=function(ch){N.applyChoice(ch[0])};window.__iv=setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click()},150);N.debug.startCount({stage:0,hero:h,risk:1,players:1})}""",H);await p.wait_for_timeout(5500)
      await p.evaluate("()=>{N.R.t=200}");await p.wait_for_timeout(5000)
      if modo=='muere':await p.evaluate("()=>{var P=N.R.P;P.inv=0;P.shield=0;P.rev=0;N.R.rev=0;P.hp=1;var n=0,iv=setInterval(()=>{if(N.R&&!N.R.over&&n++<60){P.inv=0;P.hp=Math.min(P.hp,1);N.G.hurt(500,'bala')}else clearInterval(iv)},16)}")
      else:await p.evaluate("()=>{N.R.miniCalled=1;N.R._ll0=1;N.R.t=599}");await p.wait_for_timeout(100 if modo=='muere' else 11000);await p.evaluate("()=>{if(%s)return;var e=N.R.boss"%('true' if modo=='muere' else 'false')+";if(e){e.hide=0;e.trans=0;e.hp=0;N.G.kill(e)}}")
      fr=[]
      for k in range(12):
        fr.append(f'{OUT}_{modo}_{k}.png');await p.screenshot(path=fr[-1]);await p.wait_for_timeout(70 if k<8 else 260)
      print(modo,await p.evaluate("[N.R&&N.R.over,N.R&&N.R.won,!!document.querySelector('#ov .res')]"),er[:3]);R+=fr;await c.close()
    W=Image.new('RGB',(280*12,527*2))
    for i,f in enumerate(R):W.paste(Image.open(f).convert('RGB').resize((280,527)),(280*(i%12),527*(i//12)))
    W.save(OUT+'.png');await b.close()
asyncio.run(main())
