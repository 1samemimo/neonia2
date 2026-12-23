# inventario: inv.py html que salida K
import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U,Q,OUT,K=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]);WW=int(sys.argv[5]) if len(sys.argv)>5 else 1700
JS={
'iconos':"""()=>{var o=[];Object.keys(N.WEAP).forEach(i=>P(i,N.icon('w',i)));Object.keys(N.PAS||N.PASS||{}).forEach(i=>P('p.'+i,N.icon('p',i)));return O}""",
'bugs':"""()=>{Object.keys(EN.E).filter(i=>EN.E[i].ae&&!EN.E[i].hero).forEach(i=>P(i+(EN.txDe&&EN.txDe(i,EN.E[i])?'*':''),N.enF(i,1)));return O}""",
'props':"""(si)=>{N.debug&&0;var R0=N.R;N.startRun({stage:si,risk:0,pacts:[],hero:'nova'});var mp=N.R.map,v=new Set();function mira(L){(L||[]).forEach(q=>{if(q&&q.img&&!v.has(q.img)){v.add(q.img);P('',q.img)}})}Object.keys(mp).forEach(k=>{if(Array.isArray(mp[k]))mira(mp[k])});return O}""",
}
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':900,'height':600});er=[];pg.on('pageerror',lambda e:er.append(str(e)))
        await pg.add_init_script("window.__SINLUZ=1");await pg.goto('file://'+U);await pg.wait_for_timeout(1500)
        await pg.evaluate("window.O=[];window.P=function(n,c){if(!c||!c.width){O.push([n,null]);return}var d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);O.push([n,d.toDataURL()])}")
        q,_,a=Q.partition(':');R=await pg.evaluate(JS[q],int(a) if a else None);print(len(R),er[:3],[r[0] for r in R if not r[1]][:10])
        I=[(n,Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA')) for n,x in R if x];I=[(n,i.crop(i.getbbox() or (0,0,1,1))) for n,i in I]
        if q=='props':
            I.sort(key=lambda t:t[1].height);vs={};J=[]
            for n,i in I:
                k=(i.height//6,i.width//10)
                if i.height<34 and i.width>110:k=('tira',i.height//12)
                vs[k]=vs.get(k,0)+1
                if vs[k]<=(2 if i.width>90 else 3):J.append((n,i))
            I=J
        rows=[];cur=[];w=0
        for n,i in I:
            ww=max(i.width*K,len(n)*6)+10
            if w+ww>WW and cur:rows.append(cur);cur=[];w=0
            cur.append((n,i));w+=ww
        rows.append(cur);H=sum(max(i.height for _,i in r)*K+18 for r in rows);o=Image.new('RGB',(WW,H),(66,58,92));d=ImageDraw.Draw(o);y=0
        for r in rows:
            h=max(i.height for _,i in r)*K;x=4
            for n,i in r:
                j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,y+h-j.height),j);d.text((x,y+h+3),n,fill=(255,255,255));x+=max(j.width,len(n)*6)+10
            y+=h+18
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
