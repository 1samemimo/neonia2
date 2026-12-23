# costo de CPU por cuadro (mediana) y qué parte se lo lleva
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for U in sys.argv[1:]:
            U,_,sz=U.partition('@');sz,_,q=sz.partition('q');w,h,d=[int(x) for x in (sz or '402x874x3').split('x')]
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=d,has_touch=True,is_mobile=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
            await pg.add_init_script("window.__NO_DIRECTO=1")
            await pg.goto('file://'+U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(4800)
            r=await pg.evaluate("""async()=>{var Q=%s;if(Q!=null&&N.GFX){N.S.opts.gfx=Q;N.GFX.aplica()}N.S.seen.news=1;N.S.seen.tut=1;N.STORY.toast=function(){};N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.R.P.xp=0;N.R.choosing=false};N.go('game',()=>N.startRun({stage:1,hero:'nova',risk:1,pacts:[]}));await new Promise(r=>setTimeout(r,1500));var R=N.R,P=R.P;P.hp=P.max=1e7;R.t=40;['estrella','llave','yoyo','rayo'].forEach(w=>{if(!P.w.some(q=>q.id===w))P.w.push({id:w,lv:6,t:0,a:0})});var T=R.S.base,out={dim:[N.LW,N.LH,N.k]};
 function med(a){a.sort((x,y)=>x-y);return +a[a.length>>1].toFixed(1)}
 for(const n of [0,120,220]){var i=0;while(R.E.filter(e=>!e.dead).length<n&&i++<n*4){var a=Math.random()*6.28;N.G.spawn(T[i%%T.length],P.x+Math.cos(a)*150,P.y+Math.sin(a)*150)}var ru=[],rr=[],rp=[];R.paused=false;for(var k=0;k<70;k++){var t0=performance.now();N.update(1/60);var t1=performance.now();N.render(performance.now()/1000);var t2=performance.now();N.present();N.g.getImageData(0,0,1,1);var t3=performance.now();ru.push(t1-t0);rr.push(t2-t1);rp.push(t3-t2);if(k%%10===0)await new Promise(r=>setTimeout(r,0))}out[n]={update:med(ru),render:med(rr),pinta:med(rp)}}return out}"""%(q or "null"))
            print(U.split('/')[-1],sz,r,er[:2]);await c.close()
        await b.close()
asyncio.run(main())
