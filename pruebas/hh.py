import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
IDS=(sys.argv[1] if len(sys.argv)>1 else 'nova,zafira,turbo,glitchy,bombo,grafi,lupe').split(',');BIG=len(sys.argv)>2 and sys.argv[2]=='L';K=3 if BIG else 4
FR=[('idle',0),('idle',2.5),('run',1),('run',4),('run',7),('run',10),('atk',0),('atk',1),('atk',2),('atk',3.5),('spc',1.5),('spc',3)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file:///home/claude/work/estilo/b.html');await pg.wait_for_timeout(1300);S=72 if BIG else 48
        o=Image.new('RGB',(len(FR)*S*K,len(IDS)*S*K),(46,38,68))
        for j,h in enumerate(IDS):
            for i,(a,f) in enumerate(FR):
                d=await pg.evaluate("([h,a,f,B])=>{N.SPR_BIG=B?1:0;try{var c=N.AH.get(h,a,f,0);var k=document.createElement('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);return k.toDataURL()}finally{N.SPR_BIG=0}}",[h,a,f if not(h=='nova' and a=='run') else f%8,BIG])
                im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');q=im.resize((im.width*K,im.height*K),0);o.paste(q,(i*S*K+(S*K-q.width)//2,(j+1)*S*K-q.height),q)
        print(er,await pg.evaluate("N.AH.err"));o.save('/home/claude/work/estilo/hh.png');print(o.size);await b.close()
asyncio.run(main())
