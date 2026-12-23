import asyncio,base64,io,colorsys,sys
from playwright.async_api import async_playwright
from PIL import Image
import numpy as np
URL='file:///home/claude/work/pub/index.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto(URL);await pg.wait_for_timeout(1500)
        D=await pg.evaluate("""()=>{var o={},add=function(k,c){if(c&&c.width&&c.toDataURL)o[k]=c.toDataURL();else if(c&&c.width){var q=document.createElement('canvas');q.width=c.width;q.height=c.height;q.getContext('2d').drawImage(c,0,0);o[k]=q.toDataURL()}};
        N.HEROES.forEach(function(h){try{add('H_'+h.id,N.heroF(h.id,'idle',0,0))}catch(e){}});
        ['bitito','veloz','zumbi','tanque','escupin','embestidor','rata','mosco','vela','calaverita','luchadorcito','ajolotito','nanobot'].forEach(function(e){try{add('E_'+e,N.enF(e,0))}catch(x){}});
        ['rudo','mariachi','toro','rataMetro','megaEmb'].forEach(function(e){try{add('M_'+e,N.eliteF(e,0))}catch(x){}});return o}""")
        await b.close()
    out={}
    for k,v in D.items():
        im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[1]))).convert('RGBA');im.save(f'/home/claude/work/estilo/{k}.png');a=np.array(im);m=a[...,3]>128
        if not m.any():continue
        ys,xs=np.where(m);h=ys.max()-ys.min()+1;w=xs.max()-xs.min()+1;rgb=a[m][:,:3]/255.;L=(rgb*[.2126,.7152,.0722]).sum(1)
        hsv=np.array([colorsys.rgb_to_hsv(*c) for c in rgb]);cols=len({tuple(c) for c in a[m][:,:3]})
        P=np.pad(m,1);ed=m&~(P[:-2,1:-1]&P[2:,1:-1]&P[1:-1,:-2]&P[1:-1,2:]);eL=(a[ed][:,:3]/255.*[.2126,.7152,.0722]).sum(1)
        q=(a[...,0].astype(int)<<16)|(a[...,1].astype(int)<<8)|a[...,2];same=((q[:,1:]==q[:,:-1])&m[:,1:]&m[:,:-1]).sum()/max(1,(m[:,1:]&m[:,:-1]).sum())
        print(f"{k:16s} {w:3d}x{h:3d} col {cols:3d} | L med {np.median(L):.2f} prom {L.mean():.2f} | negro(<.06) {(L<.06).mean():.2f} | sat {hsv[:,1].mean():.2f} | borde L {np.median(eL):.3f} | vecino igual {same:.2f} | brillos(>.7) {(L>.7).mean():.2f}")
asyncio.run(main())
