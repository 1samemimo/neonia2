import asyncio,sys
from playwright.async_api import async_playwright
H=sys.argv[1]
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1240,'height':900});await p.goto('file://'+H);await p.wait_for_timeout(1500)
        r=await p.evaluate("""()=>{var c=document.createElement('canvas');c.width=1240;c.height=900;c.style='position:fixed;inset:0;z-index:99999';document.body.appendChild(c);var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#4a4560';g.fillRect(0,0,1240,900);var out=[];N.HEROES.forEach(function(h,i){N.SPR_BIG=1;var s=N.heroF(h.id,'idle',0),r=N.heroF(h.id,'run',2);N.SPR_BIG=0;out.push(h.id+':'+s.width+'x'+s.height+' '+r.width);var x=(i%8)*152,y=(i/8|0)*300;g.drawImage(s,x,y,s.width*2,s.height*2);g.drawImage(r,x,y+148,r.width*2,r.height*2);g.fillStyle='#fff';g.fillText(h.id,x+4,y+10)});return out.join(' | ')}""")
        print(r);await p.screenshot(path='/tmp/elen.png');await b.close()
asyncio.run(m())
