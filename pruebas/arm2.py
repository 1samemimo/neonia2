# armas de la casa: hoja de íconos y prueba en partida de cada una (nivel n / evolucionada)
import asyncio,sys,json,base64,io
from playwright.async_api import async_playwright
from PIL import Image
U,OUT,MODO=sys.argv[1:4]
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=2);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'WebSocket' not in m.text and 'willRead' not in m.text and 'GL Driver' not in m.text else None)
        await pg.add_init_script("window.__NO_DIRECTO=1");await pg.goto(U);await pg.wait_for_timeout(1500)
        if MODO=='ico':
            r=await pg.evaluate("""()=>{var ids=[];N.HEROES.forEach(h=>(N.ARMAS2.DE[h.id]||[]).forEach(i=>ids.push(i)));var S=3,W=14*108,c=document.createElement('canvas');c.width=W;c.height=2*(96+96+40);var g=c.getContext('2d');g.fillStyle='#1a1233';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;ids.forEach((id,i)=>{var x=(i%14)*108+6,y=fl(i/14)*232+4;function fl(v){return Math.floor(v)}g.drawImage(N.iconG('w',id),x,y,96,96);g.drawImage(N.iconG('e',id),x,y+98,96,96);g.drawImage(N.icon('w',id),x+8,y+198,32,32);g.drawImage(N.icon('e',id),x+52,y+198,32,32)});return [c.toDataURL(),ids.length,N.ARMAS2.err]}""")
            Image.open(io.BytesIO(base64.b64decode(r[0].split(',')[1]))).save(OUT);print(r[1:],er[:3])
        else:
            await pg.click('#bt');await pg.wait_for_timeout(1000)
            await pg.evaluate("N.S.seen.tut=1;N.S.seen.news=1;N.S.seen.casa=1;N.STORY.toast=function(){};N.toast=function(){};N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.opts.gfx=3;0")
            L=sys.argv[4].split(',');EV=int(sys.argv[5]);NB=int(sys.argv[6]) if len(sys.argv)>6 else 34;T=[]
            for id in L:
                await pg.evaluate("""([id,ev,nb])=>{var h=N.WEAP[id].de||'nova';clearInterval(window.__K);N.startRun({stage:0,hero:h,risk:1,pacts:[],players:1});N.go('game');var R=N.R,P=R.P;N.DEV={god:1,noSpawn:1};P.w=[{id:id,lv:ev?8:5,t:.2,a:0,t0:0,ev:ev?true:undefined}];P.inv=9;R.t=30;
                 window.__K=setInterval(()=>{if(N.R!==R)return;R.choosing=false;document.querySelectorAll('.lvl,.chestov').forEach(e=>e.remove());P.xp=0;P.hp=P.max;R.xpTot=(R.xpTot||0)+1;var n=R.E.filter(e=>!e.dead).length,T=['bitito','zumbi','veloz','globo'];for(var i=n;i<nb;i++){var a=Math.random()*6.28,d=70+Math.random()*90,e=N.G.spawn(T[i%T.length],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1});if(e){e.hp=e.max=60}}var t=R.t*1.1;P.__mx=Math.cos(t);N.IN&&0},120);
                 window.__mv&&clearInterval(window.__mv);var kk=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'],ki=0,ant=null;window.__mv=setInterval(()=>{if(ant)window.dispatchEvent(new KeyboardEvent('keyup',{key:ant,bubbles:true}));ant=kk[ki++%4];window.dispatchEvent(new KeyboardEvent('keydown',{key:ant,bubbles:true}))},620)}""",[id,EV,NB])
                await pg.wait_for_timeout(3600)
                for k in range(3):
                    await pg.wait_for_timeout(420);s=await pg.evaluate("()=>{var R=N.R,P=R.P,c=document.createElement('canvas');c.width=260;c.height=220;var g=c.getContext('2d'),x=Math.round(P.x-R.cam.x-130),y=Math.round(P.y-R.cam.y-120);g.drawImage(N.lo,x,y,260,220,0,0,260,220);return c.toDataURL()}")
                    T.append((id,Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')))
                r=await pg.evaluate("()=>[N.ARMAS2.err,(N.R.A2||[]).length,Math.round((N.R.dmgW||{})[N.R.P.w[0].id]||0),N.R.kills,N.R.P.moving]");print(id,r,er[:2]);er.clear()
            Z=2;co=6;rows=(len(T)+co-1)//co;o=Image.new('RGB',(co*260*Z//1,rows*220*Z),(0,0,0))
            for i,(n,im) in enumerate(T):o.paste(im.resize((260*Z,220*Z),0),((i%co)*260*Z,(i//co)*220*Z))
            o.save(OUT);print(o.size)
        await b.close()
asyncio.run(m())
