"""ciclos de unos bichos: python3 -P hojaan.py URL out ids"""
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT,IDS=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1400,'height':900});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500);await p.evaluate("()=>{document.querySelector('#bt').click()}");await p.wait_for_timeout(1500)
    r=await p.evaluate("""(ids)=>{var FR=[0,1,2,3,4,5,6,7,9,11],CW=60,CH=60,c=document.createElement('canvas');c.width=CW*FR.length*2;c.height=CH*Math.ceil(ids.length/2);var g=c.getContext('2d');g.fillStyle='#241c40';g.fillRect(0,0,c.width,c.height);var L=[];ids.forEach((id,i)=>FR.forEach((f,j)=>{try{var s=N.AE.fr(id,f,'',1);g.drawImage(s,(i%2)*CW*FR.length+j*CW+30-(s.width>>1),Math.floor(i/2)*CH+CH-4-s.height)}catch(e){L.push(id+f+e.message)}}));return[c.toDataURL(),L.slice(0,5)]}""",IDS)
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1],er[:3]);await b.close()
asyncio.run(main())
