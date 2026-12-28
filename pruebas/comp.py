import asyncio,sys
from playwright.async_api import async_playwright
U,OUT=sys.argv[1],sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1500,'height':900});er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]))
    await p.goto(U);await p.wait_for_timeout(1500)
    r=await p.evaluate("""()=>{var d=document.createElement('canvas');d.width=1500;d.height=900;d.style.cssText='position:fixed;left:0;top:0;z-index:99999';document.body.appendChild(d);var g=d.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2a2450';g.fillRect(0,0,1500,900);
     N.COMPAS.L.forEach((q,i)=>{var x=(i%5)*300,y=Math.floor(i/5)*300;var a=N.COMPAS.cuadro(q.id,'idle',1,3);g.drawImage(a,x+4,y+20,a.width*1.7,a.height*1.7);['idle','run','run','gracia'].forEach((an,j)=>{var b=N.COMPAS.cuadro(q.id,an,[4,1,4,2][j],1);g.drawImage(b,x+192+(j%2)*52,y+20+Math.floor(j/2)*90,b.width*1.5,b.height*1.5)});g.fillStyle='#fff';g.font='15px sans-serif';g.fillText(q.n,x+10,y+240)});return N.COMPAS.err}""")
    await p.screenshot(path=OUT);print(r,er);await b.close()
asyncio.run(main())
