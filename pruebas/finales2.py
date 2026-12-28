"""muerte y victoria: recorte nativo del héroe en cada cuadro dibujado. python3 -P finales2.py URL out hero,hero"""
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT,HS=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
GR="""()=>{window.__fr=[];var o=N.render;N.render=function(t){var r=o.apply(this,arguments),R=N.R;if(R&&(R.over||R.won)&&__fr.length<200){var P=R.P,c=document.createElement('canvas');c.width=110;c.height=84;c.getContext('2d').drawImage(N.lo,-(Math.round(P.x-R.cam.x)-55),-(Math.round(P.y-R.cam.y)-62));__fr.push([performance.now(),c])}return r}}"""
SH="""(n)=>{var F=__fr,c=document.createElement('canvas');c.width=n*110;c.height=84;var g=c.getContext('2d');if(!F.length)return null;var t0=F[0][0],T=(R0=>R0)(2400);for(var i=0;i<n;i++){var tt=t0+T*i/(n-1),b=F[0];F.forEach(f=>{if(Math.abs(f[0]-tt)<Math.abs(b[0]-tt))b=f});g.drawImage(b[1],i*110,0)}return [c.toDataURL(),F.length]}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();rows=[]
    for H in HS:
     for modo in('muere','gana'):
      c=await b.new_context(viewport={'width':300,'height':420},device_scale_factor=1);await c.add_init_script("window.__CINEJ=0;window.__SINLUZ=1");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
      await p.goto(U);await p.wait_for_timeout(1500)
      await p.evaluate("(H)=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV;N.S.st.runs=20;N.S.owned[H]=1;N.S.sel=H;N.COMPAS.da('xolo');N.COMPAS.S().on='xolo';N.go('menu')}",H);await p.wait_for_timeout(1500)
      await p.evaluate("""(h)=>{N.levelUp=function(ch){N.applyChoice(ch[0])};setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click()},100);N.debug.startCount({stage:0,hero:h,risk:1,players:1})}""",H);await p.wait_for_timeout(5000)
      await p.evaluate("N.R.t=200;0");await p.wait_for_timeout(1800);await p.evaluate(GR)
      if modo=='muere':await p.evaluate("()=>{var n=0,iv=setInterval(()=>{if(N.R&&!N.R.over&&n++<90){N.R.P.rev=0;N.R.P.shield=0;N.R.P.inv=0;N.R.P.hp=1;N.G.hurt(500,'bala')}else clearInterval(iv)},16)}")
      else:
        await p.evaluate("()=>{N.R.miniCalled=1;N.R._ll0=1;N.R.t=599.5}");await p.wait_for_timeout(8000);await p.evaluate("()=>{var e=N.R.boss;if(e){e.hide=0;e.trans=0;e.hp=0;N.G.kill(e)}}")
      await p.wait_for_timeout(3200);r=await p.evaluate(SH,16);print(H,modo,r and r[1],await p.evaluate("[N.FINAL.err,N.COMPAS.err]"),er[:2])
      if r:rows.append(r[0])
      await c.close()
    pg=await b.new_page(viewport={'width':1760,'height':84*len(rows)});await pg.set_content("<body style='margin:0;background:#000'>"+"".join(f"<img style='display:block;image-rendering:pixelated' src='{r}'>" for r in rows));await pg.screenshot(path=OUT);await b.close()
asyncio.run(main())
