"""cuánto tarda en calcular y dibujar un cuadro (vista de iPhone). python3 -P peso.py URL ..."""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for U in sys.argv[1:]:
        c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=3,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();await p.goto(U);await p.wait_for_timeout(1500)
        await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.go('menu')}");await p.wait_for_timeout(1500)
        await p.evaluate("""()=>{N.levelUp=function(ch){N.applyChoice(ch[0])};setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var R=N.R;if(R&&R.P)R.P.hp=R.P.max},150);N.debug.startCount({stage:1,hero:'nova',risk:1,players:1})}""");await p.wait_for_timeout(5500)
        r=await p.evaluate("""async()=>{var R=N.R;R.t=300;for(var i=0;i<200;i++){var a=i/200*6.28*7;N.G.spawn(['bitito','veloz','zumbi','tanque'][i%4],R.P.x+Math.cos(a)*(60+i*.8),R.P.y+Math.sin(a)*(60+i*.8),{force:1})}await new Promise(z=>setTimeout(z,1500));var s=0,n=60;for(var k=0;k<n;k++){var t0=performance.now();N.render(R.t+k*.016);N.g.getImageData(0,0,1,1);s+=performance.now()-t0}var m=(s/n).toFixed(1);return[N.LW+'x'+N.LH,'bugs '+R.E.length,'cuadro '+m+' ms']}""");print(U.split('/')[-1],r);await c.close()
    await b.close()
asyncio.run(main())
