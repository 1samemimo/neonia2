import asyncio,time
from PIL import Image
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1500,'height':900});t=time.time();await p.goto('http://127.0.0.1:8767/v27.html');await p.wait_for_function("window.N&&N.STAGES&&document.querySelector('#bt')");print('carga',round(time.time()-t,1));await p.wait_for_timeout(3000)
        r=await p.evaluate("""()=>{const o={zonas:N.STAGES.length,jefes:[...new Set(N.STAGES.map(s=>s.boss))],armas:Object.keys(N.WEAP||{}).length,bugs:Object.keys(EN.E).length,logros:(N.ACH||[]).length||Object.keys(N.ACH||{}).length,heroes:N.HEROES.length,parse:Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)};
          const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#3d3558;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;padding:6px;overflow:hidden';document.body.appendChild(d);
          o.jefes.forEach(id=>{let c=null;try{c=N._mk&&N._mk(id,'idle',0,1)}catch(e){}if(!c)try{c=N.HOJAS.cuadro(id,'idle',0,1)}catch(e){}if(!c)return;const q=document.createElement('canvas');q.width=c.width;q.height=c.height;q.getContext('2d').drawImage(c,0,0);q.title=id;d.appendChild(q)});return o}""")
        print(r);await p.wait_for_timeout(500);await p.screenshot(path='/tmp/dx.png');await b.close()
asyncio.run(main())
