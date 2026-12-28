"""todos los escenarios como se ven en iPhone parado. python3 -P esct.py URL out id id ..."""
import asyncio,sys,base64,io
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
U,OUT,IDS=sys.argv[1],sys.argv[2],sys.argv[3:]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':393,'height':740});er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]))
    await p.goto(U);await p.wait_for_timeout(1500);ims=[]
    for i in IDS:
        n=int(i[-1]) if i[-1].isdigit() else 1;gr=1 if i[:-1] in('badbuncio','mia','saul','bache','pinatota','antenon') else 0;r=round((252 if gr else 222)*[1,1.07,1.14][n-1])
        d=await p.evaluate("""([id,r])=>{N.LW=610;N.LH=1147;var Q={r:r,ry:Math.round(r*.74)},E=N.ESC.arma(id,Q),c=document.createElement('canvas');c.width=610;c.height=1147;var g=c.getContext('2d'),dx=E.x-305,dy=E.y-24-573;g.save();g.translate(-Math.round(dx),-Math.round(dy));g.drawImage(E.c,0,0);try{if(E.l.a)E.l.a(g,2.3,E,E.x,E.y,E.r,E.ry,{e:{}});if(E.l.f)E.l.f(g,2.3,E,E.x,E.y,E.r,E.ry,{e:{}})}catch(x){console.error(id,x)}g.restore();return c.toDataURL('image/jpeg',.9)}""",[i,r])
        m=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').resize((295,555),Image.LANCZOS);ImageDraw.Draw(m).text((4,4),i,fill=(255,255,0));ims.append(m)
    n=min(9,len(ims));o=Image.new('RGB',(295*n,555*((len(ims)+n-1)//n)))
    for k,m in enumerate(ims):o.paste(m,(295*(k%n),555*(k//n)))
    o.save(OUT);print(o.size,er[:3]);await b.close()
asyncio.run(main())
