# panorama: recorre varios puntos del mapa; mapa.py <html> <out> idx[,idx] [n]
import asyncio,sys,io,base64
from playwright.async_api import async_playwright
from PIL import Image
U,OUT=sys.argv[1],sys.argv[2];IDX=[int(x) for x in sys.argv[3].split(',')];NP=int(sys.argv[4]) if len(sys.argv)>4 else 3
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1280,'height':720});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type in('error','warning') and 'ERR_' not in m.text else None)
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(4300)
        await pg.evaluate("void(N.S.seen.news=1,N.S.seen.tut=1,N.STORY.toast=function(){},N.STORY.CH.forEach(function(c){N.S.story=N.S.story||{pre:{},frag:{}};N.S.story.pre[c.id]=1}),N.levelUp=function(ch,c){N.R.P.xp=0;try{N.debug.show('game')}catch(e){}SFX.duck(false)})")
        ims=[]
        for i in IDX:
            await pg.evaluate("(i)=>{document.querySelectorAll('.news,.nws').forEach(q=>q.remove());N.S.sel='nova';try{N.R=null;N.debug.show('game')}catch(e){}N.startRun({stage:i,hero:'nova',risk:1,pacts:[]});var P=N.R.P;P.hp=P.max=1e6;N.R.t=16;P.w.length=0}",i)
            await pg.wait_for_timeout(1500)
            for k in range(NP):
                await pg.evaluate("""([k,n])=>{var R=N.R,m=R.map,P=R.P,L=(m.vida?m.vida.L:[]).filter(a=>a.p),a=k===0?{x:m.start.x,y:m.start.y}:L.length?L[Math.floor(L.length*(k-.5)/(n-1))%L.length]:{x:m.W*(k/(n)),y:m.H*.5};var q=m.near(a.x+44,a.y+26);P.x=(q&&q.x)||(q&&q[0])||a.x+40;P.y=(q&&q.y)||(q&&q[1])||a.y+20;R.cam.x=P.x-N.LW/2;R.cam.y=P.y-14-N.LH/2;R.E.forEach(e=>{e.dead=1});}""",[k,NP])
                await pg.wait_for_timeout(1300);d=await pg.evaluate("N.g.canvas.toDataURL()")
                im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB');ims.append(im.resize((im.width*2,im.height*2),0))
        print(er[:6],await pg.evaluate("[N.VIDA.err||'',N.LW,N.LH,N.R.map.vida&&N.R.map.vida.L.length,N.CALLES.t]"));await b.close()
    W,H=ims[0].size;o=Image.new('RGB',(W*NP,H*((len(ims)+NP-1)//NP)));[o.paste(m,((k%NP)*W,(k//NP)*H)) for k,m in enumerate(ims)];o.save(OUT)
asyncio.run(main())
