import asyncio,sys,base64
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1500);await pg.click('#bt');await pg.wait_for_timeout(700)
    r=await pg.evaluate("""()=>{var D=N.BOSS.D||N.BOSS.DEF||{},ids=Object.keys(D).filter(k=>D[k]&&D[k].mini),C=5,W=230,H=190,d=document.createElement('canvas');d.width=C*W;d.height=Math.ceil(ids.length/C)*H;var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#33285a';g.fillRect(0,0,d.width,d.height);g.font='11px monospace';var L=[];
      ids.forEach((id,i)=>{var e={mini:1,bid:id,x:0,y:0,f:1,st:'',ph:1,hp:10,max:10,anT:0,w:0,h:0,E:0};try{var c=N.bossSpr(e)||EN.frameX(id,1,'',1.5);var x=(i%C)*W,y=Math.floor(i/C)*H,k=Math.min(1.6,(H-24)/c.height);k=k>1?1:k;g.drawImage(c,Math.round(x+W/2-c.width*k/2),Math.round(y+H-22-c.height*k),c.width*k,c.height*k);g.fillStyle='#fff';g.fillText(id+' '+c.width+'x'+c.height,x+4,y+H-6);L.push(id)}catch(z){L.push(id+' '+String(z).slice(0,60))}});return[d.toDataURL(),L]}""")
    open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1],er);await b.close()
asyncio.run(main())
