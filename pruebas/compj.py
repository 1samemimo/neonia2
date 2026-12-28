"""compañeros en partida: cada uno hace su gracia y se le toma foto. python3 -P compj.py URL out"""
import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.COMPAS.L.forEach(q=>N.COMPAS.da(q.id,3));N.COMPAS.S().on='alebrije';N.COMPAS.RM.forEach(q=>N.COMPAS.daRemate(q.id));N.COMPAS.S().r='petalos';N.go('menu')}");await p.wait_for_timeout(1800)
    await p.evaluate("""()=>{N.levelUp=function(ch){N.applyChoice(ch[0])};setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max*.7},150);N.debug.startCount({stage:0,hero:'nova',risk:1,players:1})}""")
    await p.wait_for_timeout(5500);await p.evaluate("()=>{var R=N.R;['estrella','chancla','rayo'].forEach(id=>{if(N.WEAP[id]&&!R.P.w.some(w=>w.id===id))R.P.w.push({id:id,lv:3,cd:0,ev:0})});R.t=150;var a=0;setInterval(()=>{a+=.1;if(N.R&&N.R.P){N.R.P.x+=Math.cos(a)*2.4;N.R.P.y+=Math.sin(a)*1.6}},50)}")
    await p.wait_for_timeout(7000);out=[]
    ids=await p.evaluate("N.COMPAS.L.map(q=>q.id)");rm=await p.evaluate("N.COMPAS.RM.map(q=>q.id)")
    for i,d in enumerate(ids):
      r=await p.evaluate("""([d,r])=>{var R=N.R;R.cp=d;N.COMPAS.S().r=r;return R.E.length}""",[d,rm[i%len(rm)]])
      await p.wait_for_timeout(500)
      ok=await p.evaluate("""(d)=>{var c=N.R._cp;if(!c||c.id!==d)return'no salió';for(var i=0;i<30;i++)N.G.drop('gem',N.R.P.x+Math.random()*60-30,N.R.P.y+Math.random()*40-20,1);var k=N.COMPAS.HA[d](c,N.R,N.R.P,3);c.gr=.5;return k}""",d)
      await p.wait_for_timeout(170);await p.screenshot(path=f'{OUT}_{i}.png',clip={'x':46,'y':220,'width':300,'height':300});out.append((d,r,ok))
    print(out,await p.evaluate("[N.COMPAS.err,N.R&&N.R.t]"),er[:4]);await b.close()
    from PIL import Image
    W=Image.new('RGB',(400*5,400*3))
    for i in range(15):W.paste(Image.open(f'{OUT}_{i}.png').convert('RGB').resize((400,400)),(400*(i%5),400*(i//5)))
    W.save(OUT+'.png')
asyncio.run(main())
