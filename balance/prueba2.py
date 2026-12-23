# pruebas del cerebro: jefes que no repiten y que leen cómo juegas, memoria entre partidas, y modo invitado
import asyncio,sys,json
A=sys.argv[1:];sys.argv=['x','o','j']+A
exec(compile(open('/home/claude/work/balance/sim.py').read().replace('asyncio.run(main())',''),'sim','exec'))
JEFES="""()=>{var R=BOT.nueva({stage:0,hero:'nova',estilo:'rec',sem:9,hab:1}),D=N.BOSS.D,out={rep:0,n:0,malos:[]},rz=s=>{var n=typeof s==='string'?s:(s.a||s.n);return n.split('~')[0]};
 Object.keys(D).forEach(id=>{(D[id].ph||[]).forEach((L,ph)=>{var e={bid:id,mini:D[id].mini,x:R.P.x+80,y:R.P.y,hp:100,max:100,pat:0,ph:ph+1,r:30};if(D[id].mini&&N.PEL.F[id])e._pe={F:N.PEL.F[id],k:0};var u=null,var_=new Set(L.map(rz));for(var i=0;i<120;i++){var s=N.AI.choose(e,L),n=rz(s);N.AI.used(e,s);out.n++;if(n===u&&var_.size>1){out.rep++;if(out.malos.indexOf(id+ph+n)<0)out.malos.push(id+ph+':'+n)}u=n}})});
 out.sit={};['','lejos','circulos','rincon','pegado','quieto'].forEach(z=>{N.BALANCE.fz=z||null;var c={},tt={},t=0;Object.keys(D).forEach(id=>{if(D[id].mini)return;(D[id].ph||[]).forEach((L,ph)=>{var e={bid:id,x:R.P.x+80,y:R.P.y,hp:100,max:100,pat:0,ph:ph+1};var cs=new Set(L.map(s=>N.BALANCE.CLS[rz(s)]||'?'));cs.forEach(k=>tt[k]=(tt[k]||0)+150);for(var i=0;i<150;i++){var s=N.AI.choose(e,L);N.AI.used(e,s);var k=N.BALANCE.CLS[rz(s)]||'?';c[k]=(c[k]||0)+1;t++}})});for(var k in c)c[k]=Math.round(100*c[k]/tt[k]);out.sit[z||'normal']=c});N.BALANCE.fz=null;return out}"""
MEM="""()=>{var out={},txt=[],oB=N.banner,oT=N.toast,oN=N.note;N.banner=(a,b)=>txt.push(a);N.toast=(a,b)=>txt.push(a);N.note=(a,b)=>txt.push(a+' '+b);
 function corre(win,t,apr){var R=BOT.nueva({stage:0,hero:'nova',estilo:'rec',sem:3,hab:1,adLv:.6,S:apr?{apr:apr}:null});var ini=R.ad.lv;for(var i=0;i<40;i++){N.update(1/30);__adv(33)}R.t=t;if(win)R.won=true;else R.over=true;N.update(1/30);N.update(1/30);return [ini,JSON.parse(JSON.stringify(N.S.apr))]}
 var a=null,L=[];for(var i=0;i<4;i++){var r=corre(false,120,a);a=r[1];L.push(+r[0].toFixed(2))}out.pierde=L;out.aprPierde=a;a=null;L=[];for(i=0;i<5;i++){r=corre(true,650,a);a=r[1];L.push(+r[0].toFixed(2))}out.gana=L;out.apr=a;out.bytes=JSON.stringify(a).length;out.carga=JSON.stringify(N.norm({apr:a}).apr)===JSON.stringify(a);out.textos=txt.filter(t=>/aprend|memoria|la IA/i.test(t));N.banner=oB;N.toast=oT;N.note=oN;return out}"""
ESP="""()=>{function t(mir){var R=BOT.nueva({stage:1,hero:'nova',estilo:'rec',sem:4,hab:1});R.P.hp=R.P.max=1e6;R.t=150;for(var i=0;i<60;i++){var a=i*.5;N.G.spawn('bitito',R.P.x+Math.cos(a)*100,R.P.y+Math.sin(a)*90,{force:1})}R.coop=0;R.shared=mir?1:0;R.mirror=mir;var n0=R.E.length,apr=JSON.stringify(N.S.apr);for(i=0;i<90;i++){BOT.d={x:1,y:0};N.update(1/30);__adv(33)}var k=0;R.E.forEach(e=>{if(e._bk)k++});return{n0:n0,n:R.E.filter(e=>!e.dead).length,conPapel:k,err:N.BALANCE.err}}return {anfitrion:t(0),invitado:t(1)}}"""
async def m():
    async with async_playwright() as pw:
        er=[];b,pg=await abre(pw,arg('--html',D+'p.html'),er)
        for n,j in(('jefes',JEFES),('memoria',MEM),('espejo',ESP)):
            try:print(n,json.dumps(await pg.evaluate(j),ensure_ascii=False))
            except Exception as e:print(n,'FALLA',str(e)[:600])
        print('errores',er,await pg.evaluate("[N.BALANCE.err,(window.__ter||[]).slice(0,3)]"));await b.close()
asyncio.run(m())
