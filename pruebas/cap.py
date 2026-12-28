import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
INI="""()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=30;N.S.st.kills=8200;N.S.cta={nv:19};N.S.owned.volt=1;N.S.owned.zafira=1;N.S.beat={barrio:1,tianguis:1,azoteas:1,metro:1};N.S.chips=4200;N.GACHA.S().f=60;N.GACHA.S().st=90;N.go('menu')}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate(INI);await p.wait_for_timeout(1500);await p.mouse.click(196,400);await p.wait_for_timeout(1500);await p.evaluate("N.go('gacha')");await p.wait_for_timeout(1700)
    n=[0]
    async def f(w=0):
      if w:await p.wait_for_timeout(w)
      await p.screenshot(path=f'{OUT}_{n[0]}.png');n[0]+=1
    await f()
    for i in (1,0):
      await p.evaluate("(i)=>document.querySelectorAll('.gcTb')[i].click()",i);await f(600)
    await p.evaluate("document.querySelector('.gcVi').click()");await f(500)
    await p.evaluate("document.querySelectorAll('.gcV .gcC')[0].click()");await f(500)
    await p.evaluate("()=>{document.querySelectorAll('.ctaW').forEach(e=>e.remove())}")
    # tirada de 10 con premios escogidos
    await p.evaluate("""()=>{var D=N.CAPS.da,L=[{k:'comp',id:'tlacuache',r:'r'},{k:'chips',v:120,r:'c'},{k:'fondo',id:'luna',r:'e'},{k:'comp',id:'alebrije',r:'l'},{k:'boost',id:N.BOOSTS[0].id,q:1,r:'c'},{k:'skin',pick:['nova',N.X.trajeDe('nova')],r:'e'},{k:'remate',id:'petalos',r:'r'},{k:'marco',id:'talavera',r:'r'},{k:'estr',v:2,r:'c'},{k:'stamp',id:'kumo',q:1,r:'r'}].map(p=>{var o=D(p);return{r:p.r,t:o.t,s:o.s,nv:o.nv,lv:o.lv,p:p}});N.CAPS.abre(L,N.CAPS.maquinas()[0],function(){window.__fin=1})}""")
    await f(900);await p.mouse.click(196,300);await f(500);await f(700);await f(1200)
    for i in range(9):
      await f(350)
    await p.mouse.click(196,300);await f(500)
    for i in range(4):
      await p.mouse.click(196,300);await f(700)
    print(await p.evaluate("[N.CAPS.err,N.CUENTA.err,N.COMPAS.err]"),er,n[0])
    await b.close()
asyncio.run(main())
