# hoja de arranque, freno y vuelta de los héroes: pasos.py URL out [grande=1] [ids]
import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2];BIG=int(sys.argv[3]) if len(sys.argv)>3 else 0;IDS=sys.argv[4].split(',') if len(sys.argv)>4 else None
JS="""([ids,big])=>{ids=ids||N.HEROES.map(h=>h.id);var F=[['idle',0],['arr',0],['arr',1],['arr',2],['run',1],['run',4],['fre',0],['fre',1],['fre',2],['fre',3],['fre',4],['vue',0],['vue',1],['vue',2]],Z=big?2:3,S=big?72:48,d=document.createElement('canvas');d.width=F.length*S*Z;d.height=ids.length*S*Z;var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#4a4370';g.fillRect(0,0,d.width,d.height);var err=[];
 ids.forEach((id,i)=>{F.forEach((f,j)=>{N.SPR_BIG=big;var c=null;try{c=N.AH?N.AH.get(id,f[0],f[1],0):N.heroF(id,f[0],f[1])}catch(e){err.push(id+f+e.message)}N.SPR_BIG=0;if(c)g.drawImage(c,j*S*Z+(S-c.width)*Z/2,i*S*Z+(S-c.height)*Z,c.width*Z,c.height*Z)})});return [d.toDataURL('image/png'),err.slice(0,5),N.AH&&N.AH.err]}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(700)
    r=await pg.evaluate(JS,[IDS,BIG]);open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(er[:2],r[1:]);await b.close()
asyncio.run(main())
