import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
JS="()=>{var o=[];[1,2,3].forEach(ph=>{['idle','mira','run','tele','ata','atb','esp','tired'].forEach(st=>{N.R={boss:null,E:[],P:{x:0,y:0},t:0};var c;try{c=N.AMI?0:0}catch(e){}})});return o}"
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();ims=[]
        for U in sys.argv[1:]:
            pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+U);await pg.wait_for_timeout(1500)
            R=await pg.evaluate("()=>['idle','idle','run','atk','spc','pose','siesta'].map((a,i)=>{var c=N.bossF('saul',a,i===1?5:i,0);var d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);return d.toDataURL()}).concat([(()=>{var c=N.retratoJefe('saul',72),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);return d.toDataURL()})()])")
            ims.append([Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA') for x in R]);print(er[:3])
        o=Image.new('RGB',(1900,len(ims)*430),(58,48,82))
        for j,L in enumerate(ims):
            x=4
            for i in L:
                i=i.crop(i.getbbox());k=3 if x>400 else 3;i=i.resize((i.width*k,i.height*k),0);o.paste(i,(x,j*430+425-i.height),i);x+=i.width+4
        o.save('/tmp/saul.png');await b.close()
asyncio.run(m())
