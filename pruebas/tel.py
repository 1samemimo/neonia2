"""foto de partida a tamaño real de iPhone. python3 -P tel.py URL zona segundo out [jefe] [LWfija]"""
import asyncio,sys
from playwright.async_api import async_playwright
U,Z,T,OUT=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),sys.argv[4];JF='jefe' in sys.argv;LJ='lejos' in sys.argv
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=3,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.go('menu')}");await p.wait_for_timeout(1800)
    await p.evaluate("""([z,t])=>{N.levelUp=function(ch){N.applyChoice(ch[0])};window.__iv=setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max},150);N.debug.startCount({stage:z,hero:'nova',risk:1,players:1})}""",[Z,T])
    await p.wait_for_timeout(5500)
    await p.evaluate("""([t,j])=>{var R=N.R;var L=['estrella','chancla','rayo','petardo','cursor'];L.forEach(id=>{if(N.WEAP[id]&&!R.P.w.some(w=>w.id===id))R.P.w.push({id:id,lv:5,cd:0,ev:0})});R.t=t;if(j){R.miniCalled=1;R.t=(R.S.bossAt||600)-1}}""",[T,JF])
    if LJ:await p.evaluate("()=>{N.CAMARA.on=0;N.lejos=1;N.resize()}")
    await p.evaluate("()=>{var a=0;setInterval(()=>{a+=.12;var R=N.R;if(R&&R.P&&N.G){R.P.x+=Math.cos(a)*3;R.P.y+=Math.sin(a)*2}},50)}")
    for i in range(3):
        await p.wait_for_timeout(9000 if i==0 else 3500);await p.screenshot(path=f'{OUT}_{i}.png')
    print(await p.evaluate("[N.LW,N.LH,N.k,N.R&&N.R.E.length,N.R&&N.R.t,N.CAMARA&&N.CAMARA.m]"),er[:4]);await b.close()
asyncio.run(main())
