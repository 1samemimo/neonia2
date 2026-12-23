"""Usa TODO una vez y junta errores: armas, evoluciones, fusiones, especiales, jefes, minijefes, eventos y cada botón de cada menú. python3 -P todo.py URL [partes]"""
import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1];PA=sys.argv[2].split(',') if len(sys.argv)>2 else ['armas','heroes','bichos','menus']
INI="()=>{document.querySelector('#bt').click();N.S.seen={tut:1,cine:1};N.S.newsSeen=N.NOV;N.S.st.runs=30;N.S.st.wins=9;N.S.chips=999999;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>{N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});N.STAGES.forEach(s=>N.S.beat[s.id]=1);N.HEROES.forEach(h=>N.S.owned[h.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};window.__E=[];window.onerror=function(m,s,l,c,e){__E.push(m)};var w=console.warn;console.warn=function(){__E.push([].map.call(arguments,String).join(' ').slice(0,200));return w.apply(console,arguments)}}"
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        async def pag():
            c=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);p=await c.new_page();p.on('pageerror',lambda e:er.append(str(e)[:260]));p.on('dialog',lambda d:asyncio.ensure_future(d.dismiss()));await p.goto(U);await p.wait_for_timeout(1300);await p.evaluate(INI);return p
        async def lim(p):
            e=await p.evaluate("()=>{var e=__E.filter(x=>!/willReadFrequently|GPU stall|passive/.test(x));__E=[];return e}");return sorted(set(e))
        async def juego(p,h='nova',st=0):
            await p.evaluate("([h,st])=>{document.getElementById('ov').innerHTML='';N.debug.startCount({stage:st,hero:h,risk:0,players:1})}",[h,st]);await p.wait_for_timeout(5200);await p.evaluate("()=>{N.R.P.hp=N.R.P.max=1e7;N.R.eliteAt=[];N.R.sinBugs=0;N.R.t=30}")
        if 'armas' in PA:
            p=await pag();await juego(p);W=await p.evaluate("Object.keys(N.WEAP)");print('armas',len(W),flush=True)
            for w in W:
                r=await p.evaluate("""async(w)=>{var R=N.R,P=R.P;R.over=false;R.choosing=false;R.paused=false;R.t=60;document.getElementById('ov').innerHTML='';P.w=[];try{N.applyChoice({k:'w',id:w,lv:1,nw:1})}catch(e){return 'alta: '+e}R.choosing=false;for(var i=0;i<20;i++){var q=N.G.around(60+i*3);N.G.spawn('bitito',q[0],q[1],{force:1})}var k0=R.kills,W=P.w[0];if(!W)return 'no entró';await new Promise(r=>setTimeout(r,700));W.lv=8;await new Promise(r=>setTimeout(r,900));var ev='';if(N.EVO[w]){try{P.pas[N.EVO[w].p]=1;N.applyEvo(w)}catch(e){ev='evo: '+e}R.choosing=false;for(i=0;i<20;i++){q=N.G.around(60+i*3);N.G.spawn('bitito',q[0],q[1],{force:1})}await new Promise(r=>setTimeout(r,1400));if(!P.w.some(x=>x.ev))ev+=' no evolucionó'}return (R.kills-k0)+' bajas'+(N.EVO[w]?'':' (sin evolución)')+ev}""",w);e=await lim(p)
                if e or 'evo' in r.replace('evolución','') or r.startswith('0 ') or 'alta' in r or 'no entr' in r:print('  ',w,r,e,flush=True)
            F=await p.evaluate("(()=>{var K=Object.keys(N.WEAP),L=[];if(!N.fusInfo)return L;for(var i=0;i<K.length;i++)for(var j=i+1;j<K.length;j++){try{if(N.fusInfo(K[i],K[j]))L.push([K[i],K[j]])}catch(e){}}return L})()");print('fusiones posibles',len(F))
            for f in F[::max(1,len(F)//14)]:
                r=await p.evaluate("""async(f)=>{var R=N.R,P=R.P;R.t=60;P.w=[];f.forEach(w=>{N.applyChoice({k:'w',id:w,lv:1,nw:1})});P.w.forEach(w=>w.lv=8);R.choosing=false;try{N.applyFus(f[0],f[1])}catch(e){return 'fus: '+e}R.choosing=false;for(var i=0;i<20;i++){var q=N.G.around(60+i*3);N.G.spawn('bitito',q[0],q[1],{force:1})}var k0=R.kills;await new Promise(r=>setTimeout(r,1300));return (R.kills-k0)+' bajas'}""",f);e=await lim(p)
                if e or 'fus' in r or r.startswith('0 '):print('  ',f,r,e,flush=True)
            await p.context.close()
        if 'heroes' in PA:
            p=await pag();H=await p.evaluate("N.HEROES.map(h=>h.id)")
            for i,h in enumerate(H):
                await juego(p,h,i%15);r=await p.evaluate("""async()=>{var R=N.R,P=R.P;for(var i=0;i<20;i++){var q=N.G.around(50+i*3);N.G.spawn('bitito',q[0],q[1],{force:1})}P.spc=0;N.trySpecial();await new Promise(r=>setTimeout(r,1500));var L=[R.cnt&&R.cnt.spec,R.kills];[0,1].forEach(k=>{try{N.TAL&&N.TAL.take(k,0)}catch(e){L.push('tal '+e)}});P.spc=0;N.trySpecial();await new Promise(r=>setTimeout(r,1200));return L}""");e=await lim(p);print('  héroe',h,r,e or '',flush=True)
            await p.context.close()
        if 'bichos' in PA:
            p=await pag();n=await p.evaluate("N.STAGES.length")
            for st in range(n):
                await juego(p,'volt',st);r=await p.evaluate("""async()=>{var R=N.R,P=R.P,L=[],T=(R.S.base||[]).concat(R.S.ex||[]);T.forEach(t=>{for(var i=0;i<4;i++){var q=N.G.around(70+i*20);if(!N.G.spawn(t,q[0],q[1],{force:1}))L.push('no sale '+t)}});await new Promise(r=>setTimeout(r,2500));return [R.S.id,R.E.length].concat(L)}""");e=await lim(p);print('  zona',r,e or '',flush=True)
            await p.context.close()
        if 'menus' in PA:
            p=await pag();M=await p.evaluate("Object.keys(N.UI.SCR)")
            for m in M:
                if m in('boot','splash','title'):continue
                try:
                    await p.evaluate("(m)=>{document.getElementById('ov').innerHTML='';N.R=null;N.debug.show(m)}",m);await p.wait_for_timeout(500);c=await p.evaluate("document.querySelectorAll('#ui button').length");hechos=0
                    for k in range(min(c,45)):
                        r=await p.evaluate("""([m,k])=>{if(N.scr!==m||N.R){document.getElementById('ov').innerHTML='';[].forEach.call(document.querySelectorAll('.cine,.count,.newsov'),e=>e.remove());N.R=null;N.busy=0;N.debug.show(m)}var b=document.querySelectorAll('#ui button')[k];if(!b)return 0;if(/volver|borrar|reiniciar|cerrar sesi|jugar|entrar|crear sala|otra vez|empezar/i.test(b.textContent))return 2;b.click();return 1}""",[m,k])
                        if r==0:break
                        hechos+=r==1;await p.wait_for_timeout(130)
                    e=await lim(p);print('  menú',m,c,'botones, tocados',hechos,e or '',flush=True)
                except Exception as x:print('  menú',m,'!!',str(x)[:160],flush=True)
            await p.context.close()
        print('ERRORES',len(er),sorted(set(er))[:12]);await b.close()
asyncio.run(main())
