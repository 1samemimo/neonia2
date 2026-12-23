import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U=sys.argv[1];OUT=sys.argv[2];ids=sys.argv[3].split(',');sts=sys.argv[4].split(',') if len(sys.argv)>4 else ['idle'];K=int(sys.argv[5]) if len(sys.argv)>5 else 3;W=int(sys.argv[6]) if len(sys.argv)>6 else 1900
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('file://'+U);await pg.wait_for_timeout(1500)
        R=await pg.evaluate("""([ids,sts])=>{var o=[];ids.forEach(id=>sts.forEach(q=>{var a=q.split(':')[0],f=+(q.split(':')[1]||0),ph=+(q.split(':')[2]||0),c=null;try{c=N.HEROES.some(h=>h.id===id)?N.heroF(id,a,f):N.bossF(id,a,f,ph)}catch(e){o.push([id+' '+q,null,String(e)]);return}if(!c){o.push([id+' '+q,null,'null']);return}var d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o.push([id+' '+q,d.toDataURL()])}));return o}""",[ids,sts])
        print(er[:3],[x for x in R if not x[1]][:5]);I=[]
        for n,x,*_ in R:
            if x:
                i=Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA');i=i.crop(i.getbbox());I.append((n,i))
        rows=[];cur=[];w=0
        for n,i in I:
            ww=max(i.width*K,90)+14
            if w+ww>W:rows.append(cur);cur=[];w=0
            cur.append((n,i));w+=ww
        rows.append(cur);H=sum(max(i.height for _,i in r)*K+24 for r in rows if r)
        o=Image.new('RGB',(W,H),(58,48,82));d=ImageDraw.Draw(o);y=0
        for r in rows:
            h=max(i.height for _,i in r)*K;x=4
            for n,i in r:
                j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,y+h-j.height),j);d.text((x,y+h+4),n+' %dx%d'%i.size,fill=(255,255,255));x+=max(j.width,90)+14
            y+=h+24
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
