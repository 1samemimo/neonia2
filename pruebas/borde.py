"""recorre el borde de cada forma: el héroe nunca sale, el jefe tampoco y nada queda NaN. python3 -P borde.py URL"""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':393,'height':740});er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));await p.goto(sys.argv[1]);await p.wait_for_timeout(1500)
    print(await p.evaluate("""()=>{var F=N.FORMA,o=[];Object.keys(F.T).forEach(id=>{var r=252,Q={x:1000,y:800,r:r,ry:186,esc:id,fid:null};F.pon(Q,id);var mal=0,mn=9,mx=0;for(var i=0;i<720;i++){var a=i/720*Math.PI*2,q={x:1000+Math.cos(a)*900,y:800+Math.sin(a)*900};F.lim(Q,q,14);if(!(q.x>0&&q.y>0))mal++;var f=F.k(Q,q.x,q.y,14);mn=Math.min(mn,f);mx=Math.max(mx,f);var d=Math.hypot((q.x-1000)/(r-14),(q.y-800)/(186-9.8));if(d>f+.02)mal++;}o.push(id+' min '+mn.toFixed(2)+' max '+mx.toFixed(2)+' ancho '+Math.round(Q.ex*r*2)+(mal?' MAL '+mal:''))});return o.join('\\n')}"""),er);await b.close()
asyncio.run(main())
