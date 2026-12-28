import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=1,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=20;N.go('menu')}");await p.wait_for_timeout(1800)
    await p.evaluate("""()=>{setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()})},100);N.debug.startCount({stage:0,hero:'nova',risk:1,players:1})}""");await p.wait_for_timeout(5500)
    fr=[]
    for modo in('mini','evo','elite'):
      await p.evaluate("""(m)=>{var R=N.R,P=R.P;if(m==='evo'){P.w[0].lv=8;P.pas[N.EVO[P.w[0].id].p]=1}R.choosing=true;var rw=m==='mini'?N.chestRewards(3):m==='evo'?N.chestRewards(3):N.chestRewards(1);window.__rw=rw;window.__w0=JSON.stringify([P.w.map(w=>[w.id,w.lv,w.ev]),P.pas]);N.chestOpen(rw)}""",modo)
      for k in range(8):
        f=f'{OUT}_{modo}_{k}.png';await p.screenshot(path=f);fr.append(f);await p.wait_for_timeout(230 if k<5 else 480)
      await p.wait_for_timeout(1500);print(modo,await p.evaluate("[__rw.map(c=>[c.k,c.id,c.lv]),__w0,JSON.stringify([N.R.P.w.map(w=>[w.id,w.lv,w.ev]),N.R.P.pas]),N.COFRE.err,!!document.querySelector('.cofB button')]"));await p.evaluate("document.querySelector('.cofB button').click()");await p.wait_for_timeout(500);print(await p.evaluate("[N.R.choosing,!!document.querySelector('.chestov')]"))
    print(er[:3]);await b.close();W=Image.new('RGB',(300*8,565*3))
    for i,f in enumerate(fr):W.paste(Image.open(f).convert('RGB').resize((300,565)),(300*(i%8),565*(i//8)))
    W.save(OUT+'.png')
asyncio.run(main())
