"""Imagen para compartir el enlace (1200x630) con el arte del juego. python3 -P portada.py URL salida.png"""
import asyncio,sys
from playwright.async_api import async_playwright
JS="""async()=>{var L=N.CINE.lib,W=400,H=210;
 var sp=(id,an,f,ph)=>{try{return N._mk(id,an,f,ph||1)}catch(e){return null}};
 N.CINE.G.portada=[[function(g,t){var T=L.tam(),W=T[0],HH=T[1],GY=T[2];L.calle(g,t,250,1,{});L.tinte(g,'#5a48a8',1);
   var B=[['catrina',62],['bache',338]];B.forEach(b=>{var c=sp(b[0],'idle',2);if(c){var y=GY+6,x=b[1]-(c.width>>1);g.drawImage(c,x,y-c.height)}});
   
   var hs=[['zafira',112],['brinco',140],['turbo',260],['kumo',288],['volt',169],['bombo',231]];hs.forEach((h,i)=>{var c=N.heroF(h[0],'idle',i%4);g.fillStyle='rgba(5,3,14,.55)';g.fillRect(h[1]-10,GY+8+(i>3?6:0),20,3);g.drawImage(c,h[1]-(c.width>>1),GY+10+(i>3?6:0)-c.height)});
   var n=N.heroF('nova','run',2);g.fillStyle='rgba(5,3,14,.6)';g.fillRect(188,GY+23,24,3);g.drawImage(n,200-(n.width>>1),GY+25-n.height);
   [['xolo',84],['pomeo',318]].forEach((h,i)=>{var c=N.heroF(h[0],'idle',1);g.drawImage(c,h[1]-(c.width>>1),GY+27-c.height)});
   return[[200,GY-6,110,'#ffe2c4',.8],[62,GY-70,80,'#ff4fd8',.6],[338,GY-60,80,'#ffb03a',.6],[120,GY-20,60,'#2cf5ff',.4],[280,GY-20,60,'#b07aff',.4]]},9]];
 var d=document.createElement('div');d.id='portada';d.style.cssText='position:fixed;left:0;top:0;width:1200px;height:630px;z-index:99999;background:#0b0820;overflow:hidden';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.cssText='width:1200px;height:630px;image-rendering:pixelated;display:block';d.appendChild(c);
 document.body.appendChild(d);var g=c.getContext('2d');for(var k=0;k<3;k++){N.CINE.cuadro('portada',0,2.2+k*.1,g,W,H);await new Promise(r=>setTimeout(r,60))}
 var s=document.createElement('div');s.innerHTML="<div class='pl'>NEONIA</div><div class='ps'>Sobrevive a la noche del Apagón, solo o con tus cuates</div>";s.style.cssText='position:absolute;left:0;right:0;top:34px;text-align:center';d.appendChild(s);
 var st=document.createElement('style');st.textContent="#portada .pl{font:700 190px/.86 var(--px);letter-spacing:6px;color:#fff;background:linear-gradient(180deg,#eafcff 0 30%,#7ef0ff 30% 52%,#ff6fe0 52% 78%,#a05cff 78%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 7px 0 #0b0418) drop-shadow(0 0 26px #ff4fd8aa)}#portada .ps{font:33px var(--px);color:#fff;text-shadow:0 4px 0 #0b0418,0 0 18px #2cf5ff;margin-top:2px}#portada .pj{position:fixed;left:0;width:1200px;top:578px;font:26px var(--px);color:#fff36b;text-shadow:0 3px 0 #0b0418}";document.head.appendChild(st)}"""
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1200,'height':630});er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]))
        await p.goto(sys.argv[1]);await p.wait_for_timeout(1500);await p.evaluate(JS);await p.wait_for_timeout(500);await p.screenshot(path=sys.argv[2]);print(er);await b.close()
asyncio.run(main())
