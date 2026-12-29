# en qué se va el tiempo de cada cuadro: perfil de CPU en partida con n bugs (tamaño de iPhone Pro Max)
import asyncio,sys,collections
from playwright.async_api import async_playwright
U=sys.argv[1];ST=int(sys.argv[2]) if len(sys.argv)>2 else 1;NB=int(sys.argv[3]) if len(sys.argv)>3 else 180;JEFE=len(sys.argv)>4 and sys.argv[4]=='jefe';LUZ=not('sinluz' in sys.argv)
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':440,'height':797},device_scale_factor=3,is_mobile=True,has_touch=True);pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        await pg.add_init_script("window.__NO_DIRECTO=1;"+("" if LUZ else "window.__SINLUZ=1;"));await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(1200)
        await pg.evaluate("N.S.seen.tut=1;N.S.seen.news=1;N.STORY.toast=function(){};N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.opts.gfx=3;N.GFX.aplica();0")
        await pg.evaluate("s=>{N.startRun({stage:s,hero:'nova',risk:1,pacts:[],players:1});N.go('game')}",ST);await pg.wait_for_timeout(5000)
        await pg.evaluate("""([nb,jefe])=>{var R=N.R,P=R.P;N.DEV=Object.assign(N.DEV||{},{god:1});P.w=[{id:'estrella',lv:6,t:.4,a:0,t0:0},{id:'disco',lv:5,t:.4,a:0,t0:0},{id:'rayo',lv:5,t:.4,a:0,t0:0},{id:'petardo',lv:5,t:.4,a:0,t0:0}];if(jefe){R.t=600;N.BOSS.spawn(R.S.boss,false)}
          window.__K=setInterval(()=>{R.choosing=false;document.querySelectorAll('.lvl,.chestov').forEach(e=>e.remove());P.xp=0;P.hp=P.max;var n=R.E.filter(e=>!e.dead).length,T=N.G.pool();for(var i=n;i<nb;i++){var a=Math.random()*6.28,d=60+Math.random()*180;N.G.spawn(T[i%T.length],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1})}},200)}""",[NB,JEFE]);await pg.wait_for_timeout(6000)
        cd=await c.new_cdp_session(pg);await cd.send('Profiler.enable');await cd.send('Profiler.setSamplingInterval',{'interval':250});await cd.send('Profiler.start')
        f0=await pg.evaluate("()=>new Promise(r=>{var n=0,u=0,d=0,t0=performance.now(),oU=N.update,oR=N.render;N.update=function(){var a=performance.now(),x=oU.apply(this,arguments);u+=performance.now()-a;return x};N.render=function(){var a=performance.now(),x=oR.apply(this,arguments);d+=performance.now()-a;n++;return x};setTimeout(()=>{N.update=oU;N.render=oR;r({cuadros:n,fps:+(n/((performance.now()-t0)/1000)).toFixed(1),update:+(u/n).toFixed(2),render:+(d/n).toFixed(2),bugs:N.R.E.length,balas:N.R.B.length,fx:N.R.FX.length,z:N.R.Z.length,vista:[N.LW,N.LH],q:N.GFX.q,luz:N.LUZ&&N.LUZ.ok})},9000)})")
        P=(await cd.send('Profiler.stop'))['profile'];print(f0,er[:2])
        N={n['id']:n for n in P['nodes']};pad={}
        for n in P['nodes']:
            for h in n.get('children',[]):pad[h]=n['id']
        S=collections.Counter();I=collections.Counter();T=0
        for i,t in zip(P['samples'],P['timeDeltas']):
            T+=t;f=N[i]['callFrame'];k=(f['functionName'] or '(anon)')+' L'+str(f['lineNumber']+1)+':'+str(f['columnNumber']);S[k]+=t
            vis=set();j=i
            while j in N:
                f=N[j]['callFrame'];k=(f['functionName'] or '(anon)')+' L'+str(f['lineNumber']+1)+':'+str(f['columnNumber'])
                if k not in vis:vis.add(k);I[k]+=t
                j=pad.get(j)
        n=f0['cuadros'];print('PROPIO ms/cuadro');[print('%6.2f  %s'%(v/1000/n,k)) for k,v in S.most_common(26)]
        print('CON HIJOS ms/cuadro');[print('%6.2f  %s'%(v/1000/n,k)) for k,v in I.most_common(46)]
        await b.close()
asyncio.run(m())
