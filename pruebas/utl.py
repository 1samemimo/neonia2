# objetos hechos con mk(): utl.py html salida K [solo]
import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U,OUT=sys.argv[1:3];K=int(sys.argv[3]);F=sys.argv[4].split(',') if len(sys.argv)>4 else None
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.add_init_script("window.__SINLUZ=1");await pg.goto('file://'+U);await pg.wait_for_timeout(1400)
        R=await pg.evaluate("""()=>{var PAL={},o0=PX.S;var pr=PX.S;for(var i=0;i<15;i++){try{N.startRun({stage:i,risk:0,pacts:[],hero:'nova'})}catch(e){}}var S=N.MAP.SPC||{},o=[];Object.keys(S).forEach(k=>o.push([k,S[k].toDataURL()]));ST.props();Object.keys(ST.SP).forEach(k=>{var c=ST.SP[k];if(c&&c.toDataURL)o.push(['SP.'+k,c.toDataURL()])});return o}""")
        print(len(R),er[:3],' '.join(r[0] for r in R))
        I=[(n,Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA')) for n,x in R if not F or any(n.startswith(f) for f in F)];I.sort(key=lambda t:t[1].height);W=1800;rows=[];cur=[];w=0
        for n,i in I:
            ww=max(i.width*K,len(n)*6)+8
            if w+ww>W and cur:rows.append(cur);cur=[];w=0
            cur.append((n,i));w+=ww
        rows.append(cur);H=sum(max(i.height for _,i in r)*K+16 for r in rows);o=Image.new('RGB',(W,H),(66,58,92));d=ImageDraw.Draw(o);y=0
        for r in rows:
            h=max(i.height for _,i in r)*K;x=4
            for n,i in r:
                j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,y+h-j.height),j);d.text((x,y+h+2),n,fill=(255,255,255));x+=max(j.width,len(n)*6)+8
            y+=h+16
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
