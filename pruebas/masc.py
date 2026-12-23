import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U,OUT=sys.argv[1:3];BIG=int(sys.argv[3]);K=int(sys.argv[4]);SEL=sys.argv[5] if len(sys.argv)>5 else "idle:0,2,4,6;run:0,2,4,6,8,10;atk:0,1,2,3;spc:0,2,4;hit:0"
IDS=(sys.argv[6] if len(sys.argv)>6 else 'xolo,pomeo,papitas').split(',')
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file://'+U);await pg.wait_for_timeout(1400)
        R=await pg.evaluate("""([ids,sel,big])=>{var o=[];N.SPR_BIG=big;ids.forEach(id=>sel.split(';').forEach(q=>{var a=q.split(':');a[1].split(',').forEach(f=>{var c=N.AH.get(id,a[0],+f,0);o.push([id+' '+a[0]+f,c.toDataURL?c.toDataURL():null,c.width])})}));N.SPR_BIG=0;return[o,N.AH.err||null]}""",[IDS,SEL,BIG]);print(R[1],len(R[0]),R[0][0][2])
        n=len(R[0])//len(IDS);w=(72 if BIG else 48)*K+4;h=w+10;o=Image.new('RGB',(n*w,h*len(IDS)),(72,64,100));d=ImageDraw.Draw(o)
        for k,(t,x,_) in enumerate(R[0]):
            i=Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA');i=i.resize((i.width*K,i.height*K),0);X,Y=k%n*w,k//n*h;o.paste(i,(X,Y),i);d.text((X+2,Y+h-11),t,fill=(255,255,255))
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
