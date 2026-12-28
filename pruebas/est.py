import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for tag,q,beat in(('nuevo','',"{}"),('medio','',"{barrio:1,tianguis:1,azoteas:1,metro:1,nube:1,mia:1}")):
      c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
      await p.goto(U+q);await p.wait_for_timeout(1500);await p.evaluate("(z)=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=%d;N.S.beat=eval('('+z+')');N.go('menu')}"%(1 if tag=='nuevo' else 30),beat);await p.wait_for_timeout(2600)
      await p.screenshot(path=f'{OUT}_{tag}_menu.png',full_page=False)
      await p.evaluate("()=>{var e=document.querySelector('.esM');if(e)e.scrollIntoView({block:'center'})}");await p.wait_for_timeout(500);await p.screenshot(path=f'{OUT}_{tag}_menu2.png')
      await p.evaluate("N.go('estelar')");await p.wait_for_timeout(5000);await p.screenshot(path=f'{OUT}_{tag}_es.png');await p.evaluate("document.querySelector('#ui').scrollTop=520");await p.wait_for_timeout(700);await p.screenshot(path=f'{OUT}_{tag}_es2.png')
      print(tag,await p.evaluate("[N.PRUEBAS,Object.keys(N.S.owned).length,N.ESTELAR.err,JSON.stringify(N.ESTELAR.n()),!!document.querySelector('.esM')]"),er[:3])
      if tag=='medio':
        await p.evaluate("[...document.querySelectorAll('.estC .nav')].filter(b=>!b.disabled)[0].click()");await p.wait_for_timeout(1800);await p.screenshot(path=f'{OUT}_{tag}_prep.png')
      await c.close()
    await b.close()
asyncio.run(main())
