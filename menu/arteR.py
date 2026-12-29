"""Hoja del arte de las reglas: arteR.py URL out.png [zoom]"""
import asyncio,sys,base64,io
from PIL import Image
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];Z=int(sys.argv[3]) if len(sys.argv)>3 else 2;FI=sys.argv[4] if len(sys.argv)>4 else "."
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':440,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    await pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(('http://127','data:','blob:')) else r.abort())
    await pg.goto(U);await pg.wait_for_timeout(900);await pg.add_script_tag(path='/home/claude/neonia/g_reglas_arte.js')
    u=await pg.evaluate("""([Z,FI])=>{var L=N.RGA.todas().filter(q=>new RegExp(FI).test(q[0])),W=1500,x=10,y=10,rh=0,P=[];L.forEach(function(q){var w=q[1].width*Z+14,h=q[1].height*Z+22;if(x+w>W){x=10;y+=rh;rh=0}P.push([q,x,y]);x+=w;rh=Math.max(rh,h)});var c=document.createElement('canvas');c.width=W;c.height=y+rh+10;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#3d3557';g.fillRect(0,0,c.width,c.height);g.font='11px sans-serif';P.forEach(function(p){g.fillStyle='#ffd75a';g.fillText(p[0][0],p[1],p[2]+10);g.drawImage(p[0][1],p[1],p[2]+14,p[0][1].width*Z,p[0][1].height*Z)});return c.toDataURL()}""",[Z,FI])
    Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).save(OUT);print(Image.open(OUT).size,er[:2]);await b.close()
asyncio.run(main())
