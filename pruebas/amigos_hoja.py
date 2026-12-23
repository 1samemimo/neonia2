import asyncio,sys,base64,io
from PIL import Image
from playwright.async_api import async_playwright
U=sys.argv[1];O=sys.argv[2]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]));await p.goto(U);await p.wait_for_timeout(1200)
    for id in ('badbuncio','mia','saul'):
      d=await p.evaluate("""(id)=>{var A=N.AMIGOSF[id],st=['idle','run','tele','ata','atb','esp','tired','can','sar','dib','nap','mira'].filter(s=>A.nf[s]),W=A.w,H=A.h,c=document.createElement('canvas');c.width=W*8;c.height=(H+2)*3;var g=c.getContext('2d');g.fillStyle='#3d3558';g.fillRect(0,0,c.width,c.height);var i=0,E=N.AMIGOSF._mk||null;
       var cu=function(s,f,ph){return N.amigoCuadro(id,s,f,ph)};[1,2,3].forEach(function(ph,r){var L=ph===1?['idle','idle','run','tele','ata','atb','esp','tired']:ph===2?['idle','run','tele','ata','atb','esp','mira','tired']:['idle','run','tele','ata','atb','esp','esp','tired'];L.forEach(function(s,k){if(!A.nf[s])s='idle';var n=A.nf[s],m=cu(s,Math.floor(n*(k%2?.6:.3)),ph);g.drawImage(m,k*W,r*(H+2))})});return [c.toDataURL(),W,H,JSON.stringify(A.nf)]}""",id)
      im=Image.open(io.BytesIO(base64.b64decode(d[0].split(',')[1])));print(id,d[1:],im.size);k=max(1,int(1900/im.width));im.resize((im.width*k,im.height*k),0).save(f'{O}_{id}.png')
    print(er);await b.close()
asyncio.run(main())
