"""héroes: todos los cuadros. python3 -P hojahe.py URL out ids"""
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];IDS=sys.argv[3].split(',')
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1400,'height':900});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1800)
    r=await p.evaluate("""(ids)=>{var Q=[];[['idle',[0,4]],['run',[0,1,2,3,4,5,6,7]],['atk',[0,1,2,3,4]],['spc',[0,1,2,3,4,5]],['hit',[0,1]]].forEach(a=>a[1].forEach(f=>Q.push([a[0],f])));var CW=50,CH=56,c=document.createElement('canvas');c.width=CW*Q.length;c.height=CH*ids.length;var g=c.getContext('2d');g.fillStyle='#4a4278';g.fillRect(0,0,c.width,c.height);var L=[];ids.forEach((id,i)=>Q.forEach((q,j)=>{try{var s=N.heroF(id,q[0],q[1],0);g.drawImage(s,j*CW+25-(s.width>>1),i*CH+CH-2-s.height)}catch(e){L.push(id+q+e.message)}}));return[c.toDataURL(),L.slice(0,5)]}""",IDS)
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1],er[:3]);await b.close()
asyncio.run(main())
