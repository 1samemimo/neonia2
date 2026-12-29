# sala de muestra: cada arma de la casa con pocos bugs, adelantando la partida a mano y tomando el cuadro cuando hay algo que ver
import asyncio,sys,json,base64,io
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
U,OUT=sys.argv[1:3];L=sys.argv[3].split(',');EV=int(sys.argv[4]);NF=int(sys.argv[5]) if len(sys.argv)>5 else 4;NB=int(sys.argv[6]) if len(sys.argv)>6 else 9
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=2);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'WebSocket' not in m.text and 'willRead' not in m.text and 'GL Driver' not in m.text and 'AudioContext' not in m.text else None)
        await pg.add_init_script("window.__NO_DIRECTO=1;window.__SINLUZ=1");await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(800)
        await pg.evaluate("N.S.seen.tut=1;N.S.seen.news=1;N.S.seen.casa=1;N.STORY.toast=function(){};N.toast=function(){};N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.opts.gfx=2;N.S.opts.dmg=0;0")
        T=[]
        for id in L:
            await pg.evaluate("""([id,ev,nb])=>{var h=N.WEAP[id].de||'nova';N.startRun({stage:0,hero:h,risk:1,pacts:[],players:1});N.go('game');var R=N.R,P=R.P;N.DEV={god:1,noSpawn:1};P.w=[{id:id,lv:ev?8:5,t:.1,a:0,t0:0,ev:ev?true:undefined}];R.t=30;R.sq={next:1e9,cur:null,last:"",pend:[],n:0,heal:[],hk:1e9};P.x+=150;P.y+=60;R.E.length=0;window.__pon=function(){var n=R.E.filter(e=>!e.dead).length;for(var i=n;i<nb;i++){var a=Math.random()*6.28,d=48+Math.random()*52,e=N.G.spawn('bitito',P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1});if(e){e.hp=e.max=70;e.spd*=.45;e.mod=null}}R.choosing=false;document.querySelectorAll('.lvl,.chestov,.tip,.count').forEach(e=>e.remove());P.xp=0;P.hp=P.max;R.xpTot=(R.xpTot||0)+1;R.boss=null}}""",[id,EV,NB])
            await pg.wait_for_timeout(500)
            for k in range(NF):
                s=await pg.evaluate("""([k,id])=>{var R=N.R,P=R.P,kk=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'],n0=k?22:75,i;function tec(t,q){window.dispatchEvent(new KeyboardEvent(t,{key:q,code:q,bubbles:true}))}
                  for(i=0;i<n0+90;i++){if(i%16===0){__pon();tec('keyup',kk[((window.__ki||0)+3)%4]);tec('keydown',kk[(window.__ki=((window.__ki||0)+1)%4)])}N.update(1/30);if(i>=n0){var q=(R.A2||[]).filter(o=>o.t>.12&&!/^(cab|vit|eco|alm|sas|bol|nub)$/.test(o.k)||/^(cab|vit|eco|alm|sas|bol|nub)$/.test(o.k)&&i>n0+6);if(q.length&&i%7===k%7)break}}
                  N.render(performance.now()/1000);var c=document.createElement('canvas');c.width=190;c.height=170;var g=c.getContext('2d'),x=Math.round(P.x-R.cam.x-95),y=Math.round(P.y-R.cam.y-100);g.drawImage(N.lo,x,y,190,170,0,0,190,170);return c.toDataURL()}""",[k,id])
                T.append((id,Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')))
            r=await pg.evaluate("()=>[N.ARMAS2.err,(N.R.A2||[]).map(o=>o.k).join(),Math.round((N.R.dmgW||{})[N.R.P.w[0].id]||0),N.R.kills]");print(id,r,er[:2],flush=True);er.clear()
        Z=2;rows=(len(L)+1)//2;W=NF*190*Z;o=Image.new('RGB',(W*2+10,rows*170*Z),(0,0,0));d=ImageDraw.Draw(o)
        for i,(n,im) in enumerate(T):
            w=i//NF;x=(w%2)*(W+10)+(i%NF)*190*Z;y=(w//2)*170*Z;o.paste(im.resize((190*Z,170*Z),0),(x,y))
            if i%NF==0:d.rectangle((x,y,x+96,y+13),fill=(0,0,0));d.text((x+2,y+1),n,fill=(255,255,255))
        o.save(OUT);print(o.size)
        await b.close()
asyncio.run(m())
