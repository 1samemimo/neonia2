# hoja de jefes tal como salen en el juego: jefes.py html salida ids estados K ancho
import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U=sys.argv[1];OUT=sys.argv[2];ids=sys.argv[3].split(',');sts=sys.argv[4].split(',') if len(sys.argv)>4 else ['0::1'];K=int(sys.argv[5]) if len(sys.argv)>5 else 2;W=int(sys.argv[6]) if len(sys.argv)>6 else 1900
MIN='megaEmb,gelaton,reina,fortaleza,ventanota,toro,alebrije,rudo,montacargas,trajinera,mascota,jaguar,dron,torre,eco,mariachi,pinatero,ratametro'.split(',')
JS="""([ids,sts,MIN])=>{var o=[];function P(n,c){if(!c||!c.width){o.push([n,null]);return}var d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);o.push([n,d.toDataURL()])}
ids.forEach(id=>sts.forEach(q=>{var z=q.split(':'),f=+(z[0]||0),st=z[1]||'',ph=+(z[2]||1);try{if(N.HEROES.some(h=>h.id===id)){P(id,N.heroF(id,'idle',f));return}
if(['badbuncio','mia','saul'].includes(id)){var R0=N.R;N.R={boss:{bid:id,boss:id,ph:ph,f:f},E:[],t:0,P:{x:0,y:0}};P(id+' '+q,N.bossF(id,st==='tele'?'spc':'idle',f,ph>2?1:0));N.R=R0;return}
var mini=MIN.includes(id);var e={bid:id,boss:mini?0:id,mini:mini,ph:ph,f:f,st:st,t:f*.13,x:0,y:0,anT:f*.13,hp:50,max:100,vx:0,vy:0,an:'idle'};P(id+' '+q,N.bossSpr(e))}catch(x){o.push([id+' '+q+' '+x.message,null])}}));return o}"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_());await pg.goto('file://'+U);await pg.wait_for_timeout(1500);await pg.evaluate('T=>{performance.now=()=>T}',400)
        R=await pg.evaluate(JS,[ids,sts,MIN]);print(er[:3],[x[0] for x in R if not x[1]][:8]);I=[]
        for n,x in R:
            if x:
                i=Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGBA');i=i.crop(i.getbbox());I.append((n,i))
        rows=[];cur=[];w=0
        for n,i in I:
            ww=max(i.width*K,96)+14
            if w+ww>W and cur:rows.append(cur);cur=[];w=0
            cur.append((n,i));w+=ww
        rows.append(cur);H=sum(max(i.height for _,i in r)*K+24 for r in rows if r);o=Image.new('RGB',(W,H),(58,48,82));d=ImageDraw.Draw(o);y=0
        for r in rows:
            h=max(i.height for _,i in r)*K;x=4
            for n,i in r:
                j=i.resize((i.width*K,i.height*K),0);o.paste(j,(x,y+h-j.height),j);d.text((x,y+h+4),n+' %dx%d'%i.size,fill=(255,255,255));x+=max(j.width,96)+14
            y+=h+24
        o.save(OUT);print(o.size);await b.close()
asyncio.run(m())
