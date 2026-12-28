"""cuadros de un jefe dibujado por código: python3 -P cuadros.py URL out expr(st,f,ph)"""
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1200,'height':800});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click()}");await p.wait_for_timeout(1000)
    r=await p.evaluate("""()=>{var L=[['idle',0],['run',2],['tele',2],['hit',1],['tired',0],['trans',1]],c=document.createElement('canvas');c.width=200*6;c.height=176*3;var g=c.getContext('2d');g.fillStyle='#2a1c48';g.fillRect(0,0,c.width,c.height);var t0=performance.now();[1,2,3].forEach((ph,j)=>L.forEach((q,i)=>{var s=N.TEMPORADA.dibuja(q[0],q[1],ph);g.drawImage(s,i*200+2,j*176+2)}));return[c.toDataURL(),(performance.now()-t0)/18,N.TEMPORADA.err]}""")
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1:],er[:3]);await b.close()
asyncio.run(main())
