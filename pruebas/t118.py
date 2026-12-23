# arranque: sin precarga y con precarga; fps con horda
import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':844,'height':390});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        await pg.goto('file://'+U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(4300)
        await pg.evaluate("void(N.S.seen.news=1,N.S.seen.tut=1,N.STORY.toast=function(){},N.STORY.CH.forEach(function(c){N.S.story=N.S.story||{pre:{},frag:{}};N.S.story.pre[c.id]=1}),N.levelUp=function(ch,c){N.R.P.xp=0;try{N.debug.show('game')}catch(e){}SFX.duck(false)})")
        print('sin precarga',await pg.evaluate("()=>{var t=performance.now();N.startRun({stage:1,hero:'nova',risk:1,pacts:[]});return Math.round(performance.now()-t)}"))
        await pg.wait_for_timeout(600);await pg.evaluate("void(N.R=null,N.debug.show('home'),N.MAP.prewarm(5))");await pg.wait_for_timeout(9000)
        print('con precarga',await pg.evaluate("()=>{var m=N.MAP.preM();var c=!!(m&&m.calles&&!m.__cp),t=performance.now();N.startRun({stage:5,hero:'nova',risk:1,pacts:[]});return [c,Math.round(performance.now()-t)]}"))
        for n in (0,120,220):
            r=await pg.evaluate("""(n)=>new Promise(ok=>{var R=N.R,P=R.P;P.hp=P.max=1e7;R.t=40;['estrella','llave','yoyo','rayo'].forEach(w=>{if(!P.w.some(q=>q.id===w))P.w.push({id:w,lv:6,t:0,a:0})});var T=R.S.base,i=0;function mas(){while(R.E.filter(e=>!e.dead).length<n&&i++<n*4){var a=Math.random()*6.28;N.G.spawn(T[i%T.length],P.x+Math.cos(a)*150,P.y+Math.sin(a)*90)}}try{mas()}catch(e){return ok('sin spawn '+e.message)}var f=0,t0=performance.now(),l=t0,mx=0,S=[];(function g(){var q=performance.now();S.push(q-l);l=q;f++;if(f%20===0)try{mas()}catch(e){}if(q-t0<6000)requestAnimationFrame(g);else{S.sort((a,b)=>a-b);ok({n:R.E.filter(e=>!e.dead).length,fps:Math.round(f/6),p95:Math.round(S[Math.floor(S.length*.95)]),peor:Math.round(S[S.length-1])})}})()})""",n)
            print(n,r)
        print('errores',er[:4],await pg.evaluate("[N.VIDA.err,N.ALMAS.err,N.AH.err]"));await b.close()
asyncio.run(main())
