# respiración de todos los héroes: los cuadros donde el pecho va más abajo que la cabeza, en grande y en chico, sobre fondo claro para cazar huecos
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
JS="""()=>{var ids=N.HEROES.map(h=>h.id),F=[0,1,2,3,4,11,12,14],Z=2,S=72,d=document.createElement('canvas');d.width=(F.length*S*Z+20)*2;d.height=Math.ceil(ids.length/2)*S*Z;var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#f5b080';g.fillRect(0,0,d.width,d.height);
 ids.forEach((id,i)=>{var X=(i%2)*(F.length*S*Z+20),Y=Math.floor(i/2)*S*Z;F.forEach((f,j)=>{N.SPR_BIG=1;var A=N.sprAnim(id,'idle'),c=N.heroF(id,'idle',f);N.SPR_BIG=0;if(c)g.drawImage(c,X+j*S*Z,Y,c.width*Z,c.height*Z)})});return d.toDataURL('image/png')}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(700)
    open(OUT,'wb').write(base64.b64decode((await pg.evaluate(JS)).split(',')[1]));print(er[:2]);await b.close()
asyncio.run(main())
