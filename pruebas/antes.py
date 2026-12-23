import asyncio,base64,io,sys,re
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw,ImageFont
src=open('/home/claude/tests/jefes.py').read();JS=re.search(r'JS="""(.*?)"""',src,re.S).group(1)
MIN='megaEmb,gelaton,reina,fortaleza,ventanota,toro,alebrije,rudo,montacargas,trajinera,mascota,jaguar,dron,torre,eco,mariachi,pinatero,rataMetro'.split(',')
A,B,OUT=sys.argv[1:4];ids=sys.argv[4].split(',');CO=int(sys.argv[5]);K=2
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();G=[]
        for U in(A,B):
            pg=await b.new_page();await pg.goto('file://'+U);await pg.wait_for_timeout(1500);await pg.evaluate('T=>{performance.now=()=>T}',400);R=await pg.evaluate(JS,[ids,['0::1'],MIN]);L=[]
            for n,x in R:
                i=Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA') if x else Image.new('RGBA',(9,9));L.append(i.crop(i.getbbox()) if i.getbbox() else i)
            G.append(L)
        cw=max(i.width for L in G for i in L)*K+16;F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22);rows=[range(k,min(k+CO,len(ids))) for k in range(0,len(ids),CO)]
        hs=[max(G[j][i].height for j in(0,1) for i in r)*K+20 for r in rows];W=CO*2*cw;o=Image.new('RGB',(W,sum(hs)+44),(34,27,54));d=ImageDraw.Draw(o)
        for c in range(CO*2):
            d.rectangle([c*cw,0,c*cw+cw-3,sum(hs)+44],fill=(48,38,70) if c%2==0 else (62,50,92));d.text((c*cw+12,9),'ANTES' if c%2==0 else 'AHORA',font=F,fill=(170,158,205) if c%2==0 else (255,216,90))
        y=44
        for r,h in zip(rows,hs):
            for q,i in enumerate(r):
                for j in(0,1):
                    s=G[j][i];s=s.resize((s.width*K,s.height*K),0);o.paste(s,((q*2+j)*cw+(cw-s.width)//2,y+h-10-s.height),s)
            y+=h
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
