import asyncio,sys,base64,io
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
U,OUT,NOM=sys.argv[1:4];SEL=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 and sys.argv[4] else None;W,H=(int(x) for x in (sys.argv[5] if len(sys.argv)>5 else '195x250').split('x'));K=int(sys.argv[6]) if len(sys.argv)>6 else 2;FR=[float(x) for x in (sys.argv[7] if len(sys.argv)>7 else '.35,.85').split(',')]
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':402,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.goto(U);await pg.wait_for_timeout(2500)
        await pg.evaluate("(k)=>{var m=k.split('_');N.HOJAS.fase(m[1],m[0]=='jefe'?1:3)}",NOM);await pg.wait_for_timeout(2500);n=await pg.evaluate("k=>N.CINE.G[k].length",NOM);I=[]
        for i in (SEL or range(n)):
            for f in FR:
                r=await pg.evaluate("""([k,i,f,W,H])=>{try{var P=N.CINE.G[k][i],c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.imageSmoothingEnabled=false;var t=P[1]*f,t0=performance.now(),A=N.CINE.cuadro(k,i,t,g,W,H),t1=performance.now();A=N.CINE.cuadro(k,i,t,g,W,H);var t2=performance.now();N.S.opts.luz=1;var ok=N.LUZ.pinta(g,t,W,H,A,{amb:[.74,.70,.86],so:[.10,.05,.20],lu:[1.04,1,.98],g:.96,co:.22,sa:1.06,ne:.5},{vi:.42,re:.8,nub:0});return[c.toDataURL(),Math.round(t1-t0),+(t2-t1).toFixed(1),ok,N.LUZ.err]}catch(e){return['',String(e&&e.stack||e).slice(0,400)]}}""",[NOM,i,f,W,H])
                if not r[0]:print(i,f,r[1]);continue
                im=Image.open(io.BytesIO(base64.b64decode(r[0].split(',')[1]))).convert('RGB').resize((W*K,H*K),0);ImageDraw.Draw(im).text((3,3),f'{i} {f} {r[1:4]}',fill='#0f0');I.append(im)
        co=min(int(1950//(W*K)) or 1,len(I));ro=-(-len(I)//co);o=Image.new('RGB',(W*K*co,H*K*ro))
        for j,im in enumerate(I):o.paste(im,(W*K*(j%co),H*K*(j//co)))
        o.save(OUT);print(o.size,er[:3]);await b.close()
asyncio.run(m())
