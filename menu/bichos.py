# hoja con todos los bugs, como salen en la partida
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(700)
    r=await pg.evaluate("""()=>{var ids=Object.keys(N.EST),W=0,L=[];ids.forEach(id=>{try{var c=N.AE?N.AE.fr(id,1,'',1):N.enF(id,0,'');if(c&&c.width)L.push([id,c,N.enF(id,2,'')])}catch(e){}});
      var C=13,S=92,d=document.createElement('canvas');d.width=C*S*1.0;d.height=Math.ceil(L.length/C)*S;var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#33285a';g.fillRect(0,0,d.width,d.height);g.font='10px monospace';
      L.forEach((q,i)=>{var x=(i%C)*S,y=Math.floor(i/C)*S,c=q[1];g.drawImage(c,Math.round(x+S/2-c.width/2),y+76-c.height);g.fillStyle='#fff';g.fillText(q[0].slice(0,14),x+2,y+88)});
      return [d.toDataURL('image/png'),L.map(q=>q[0]+':'+q[1].width+'x'+q[1].height).join(' '),L.length]}""")
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[2],r[1][:1800]);print(er[:3]);await b.close()
asyncio.run(main())
