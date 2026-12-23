# prueba corta: con y sin g_balance en la misma página; revisa errores, papeles, turnos y costo por cuadro con 200 bugs
import asyncio,sys,json
A=sys.argv[1:];sys.argv=['x','o','j']+A
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())',''),'sim','exec'))
JS="""(on)=>{N.BALANCE&&(N.BALANCE.on=on);var R=BOT.nueva({stage:0,hero:'nova',estilo:'rec',sem:5,hab:1});var P=R.P;P.hp=P.max=1e7;R.t=200;R.miniCalled=R.bossCalled=R.errDone=1;R.evAt=[];R.eliteAt=[];R.sq={next:1e9,cur:null,last:"",pend:[],n:0,heal:[],hk:0};BOT.fijo=1;P.xpN=1e12;P.w=[];
 var T=['bitito','veloz','gelatin','zumbi','embestidor','escupin','tanque'];for(var i=0;i<200;i++){var a=Math.random()*6.28,d=70+Math.random()*150;N.G.spawn(T[i%7],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1})}
 N.DEV=Object.assign({},N.DEV||{},{noSpawn:1});BOT.n=0;var ms=[],enc=0,act=0,sect=0,n=0;for(var k=0;k<420;k++){BOT.d={x:Math.cos(k/70),y:Math.sin(k/70)};var t0=__pn();N.update(1/60);ms.push(__pn()-t0);__adv(16.7);R.FX.length=0;P.hp=1e7;
  if(k%20===19){n++;var E=R.E.filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<170),pa=0;for(var i=0;i<E.length;i++)for(var j=i+1;j<E.length;j++){var q=Math.hypot(E[i].x-E[j].x,E[i].y-E[j].y);if(q<(E[i].r+E[j].r)*.55)pa++}enc+=pa/Math.max(1,E.length);act+=E.filter(e=>e.st==='tele'||e.dash>0).length;var S=new Set(E.map(e=>Math.floor((Math.atan2(e.y-P.y,e.x-P.x)+3.1416)/6.2832*12)));sect+=S.size}}
 ms.sort((a,b)=>a-b);N.DEV.noSpawn=0;return {on:on,med:+ms[210].toFixed(3),p95:+ms[400].toFixed(3),vivos:R.E.length,encimados:+(enc/n).toFixed(2),avisos:+(act/n).toFixed(2),sectores:+(sect/n).toFixed(1),est:N.BALANCE&&N.BALANCE.estado()}}"""
async def m():
    async with async_playwright() as pw:
        er=[];b,pg=await abre(pw,arg('--html',D+'p.html'),er)
        for on in (0,1,0,1,0,1):print(await pg.evaluate(JS,on))
        print('errores',er,await pg.evaluate("[N.BALANCE&&N.BALANCE.err,(window.__ter||[]).slice(0,3)]"));await b.close()
asyncio.run(m())
