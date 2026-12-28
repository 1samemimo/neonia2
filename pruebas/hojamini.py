"""estados de los minijefes: python3 -P hojamini.py URL out ids estados(st:f,…)"""
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];IDS=sys.argv[3].split(',');Q=sys.argv[4].split(',');CO=int(sys.argv[5]) if len(sys.argv)>5 else 1
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1400,'height':900});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1800)
    r=await p.evaluate("""([ids,Q,CO])=>{var CW=150,CH=124,c=document.createElement('canvas');c.width=CW*Q.length*CO;c.height=CH*Math.ceil(ids.length/CO);var g=c.getContext('2d');g.fillStyle='#3a3266';g.fillRect(0,0,c.width,c.height);var L=[];ids.forEach((id,i)=>Q.forEach((q,j)=>{try{var a=q.split(':'),s=N.miniCuadro(id,a[0],+a[1],1),ox=(i%CO)*CW*Q.length;g.drawImage(s,ox+j*CW+75-(s.width>>1),Math.floor(i/CO)*CH+CH-3-s.height);if(!j){g.fillStyle='#fff';g.font='10px sans-serif';g.fillText(id,ox+4,Math.floor(i/CO)*CH+11)}}catch(e){L.push(id+q+e.message)}}));return[c.toDataURL(),L.slice(0,5),JSON.stringify(N.miniCuantos)]}""",[IDS,Q,CO])
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1],r[2],er[:3]);await b.close()
asyncio.run(main())
