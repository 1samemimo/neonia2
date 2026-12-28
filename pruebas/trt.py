import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1500,'height':960});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500)
    print(await p.evaluate("""()=>{var d=document.createElement('canvas');d.width=1500;d.height=960;d.style.cssText='position:fixed;left:0;top:0;z-index:99999';document.body.appendChild(d);var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#3a3266';g.fillRect(0,0,1500,960);
     N.X.trajesTemp().forEach((q,i)=>{var y=i*320;[['idle',0],['idle',3],['run',1],['run',4],['atk',1],['spc',2]].forEach((a,j)=>{var c=N.heroF(q[0],a[0],a[1],q[1]);g.drawImage(c,j*170,y+100,c.width*4,c.height*4)});N.SPR_BIG=1;[['idle',0],['run',2]].forEach((a,j)=>{var c=N.heroF(q[0],a[0],a[1],q[1]);g.drawImage(c,1020+j*230,y+10,c.width*3,c.height*3)});N.SPR_BIG=0});return N.X.trajesTemp()}"""),er)
    await p.screenshot(path=OUT);await b.close()
asyncio.run(main())
