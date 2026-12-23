# auditoría de animación: cuántos cuadros distintos tiene cada bug y cuánto cambia entre cuadro y cuadro
import asyncio,sys,json
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+sys.argv[1]);await pg.wait_for_timeout(1500)
        R=await pg.evaluate("""()=>{function hz(c){var g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,h=5381;for(var i=0;i<d.length;i+=4)h=(Math.imul(h,33)^(d[i]+d[i+1]*3+d[i+2]*7+d[i+3]*11))>>>0;return h+'|'+c.width+'|'+c.height}
        var o=[];Object.keys(EN.E).filter(i=>!EN.E[i].hero).forEach(i=>{var n={},r=[];for(var f=0;f<12;f++){try{var c=N.enF(i,f);n[hz(c)]=1}catch(e){r.push(e.message)}}var t={};['tele','atk','hurt'].forEach(s=>{for(var f=0;f<6;f++)try{t[hz(N.enF(i,f,s))]=1}catch(e){}});o.push([i,Object.keys(n).length,Object.keys(t).length,EN.E[i].n||EN.E[i].fr||0,r[0]||''])});return o}""")
        R.sort(key=lambda x:x[1]);print(len(R),er[:2]);print('  '.join(f"{a}:{n}/{t}" for a,n,t,_,_ in R));await b.close()
asyncio.run(m())
