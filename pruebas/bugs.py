import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1:3];K=4
JS="""(on)=>{EN.txDe=on?(window.__TX):null;N.AE.libera&&N.AE.libera();var o=[];Object.keys(EN.E).filter(i=>EN.E[i].ae&&!EN.E[i].hero).forEach(i=>{try{var c=N.AE.fr(i,1);if(on||1){}var d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(N.ACAB?N.enF(i,1):c,0,0);o.push([i,d.toDataURL()])}catch(e){o.push([i+e.message,null])}});return o}"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();G=[]
        for on in(0,1):
            pg=await b.new_page();await pg.goto('file://'+U);await pg.wait_for_timeout(1500)
            await pg.evaluate(open('/tmp/tx.js').read());R=await pg.evaluate(JS,on);print([r for r in R if not r[1]][:4],len(R));G.append([(n,Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA')) for n,x in R if x])
        A=G[0];n=int(sys.argv[3]);a0=int(sys.argv[4]);A=A[a0:a0+n];B=G[1][a0:a0+n];CO=10;cw=46*K;rows=(len(A)+CO-1)//CO;o=Image.new('RGB',(CO*cw,rows*2*44*K),(58,48,82))
        for i in range(len(A)):
            for j,L in enumerate((A,B)):
                s=L[i][1];s=s.crop(s.getbbox());s=s.resize((s.width*K,s.height*K),0);o.paste(s,(i%CO*cw+(cw-s.width)//2,(i//CO*2+j+1)*44*K-s.height-6),s)
        o.save(OUT);print(o.size,[a[0] for a in A]);await b.close()
asyncio.run(m())
