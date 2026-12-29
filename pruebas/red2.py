# partida de verdad entre 3: mismos bichos, anfitrión congelado -> relevo, vuelve, entrar a media partida, recargar, revivir
import asyncio,time,sys
sys.path.insert(0,'/home/claude/tests')
from playwright.async_api import async_playwright
from red1b import nuevo
S="()=>{var R=N.R;if(!R)return{scr:N.scr};var L=R.E.filter(e=>!e.dead&&e.nid);return{scr:N.scr,host:N.NET.host,esp:R.mirror,sh:R.shared,t:+R.t.toFixed(1),lv:R.P.lv,w:R.P.w.length,n:L.length,ids:L.map(e=>e.nid).sort((a,b)=>a-b),am:Object.keys(N.NET.fr).length,pl:R.pl,boss:R.boss?[R.boss.bid,Math.round(R.boss.x),Math.round(R.boss.y),Math.round(R.boss.hp),R.arena&&Math.round(R.arena.x),R.arena&&Math.round(R.arena.y)]:null}}"
def comun(a,b):
    x,y=set(a['ids']),set(b['ids']);return f"{len(x&y)}/{max(len(x),len(y))}"
def c(o):
    o=dict(o);o.pop('ids',None);return o
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;0"
async def st(p,ms=6000):
    try:return await asyncio.wait_for(p.evaluate(S),ms/1000)
    except Exception as e:return {'ids':[],'err':str(e)[:60]}
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        (ca,a),(cb,g)=await nuevo(b,'A',er),await nuevo(b,'B',er)
        for p in(a,g):await p.evaluate(AU)
        await a.evaluate("N.S.sel='kumo';N.NET.name='Ana';N.NET.join('JUEGO',true,ok=>N.debug.lobby())");await a.wait_for_timeout(700)
        await g.evaluate("N.S.sel='nova';N.NET.name='Beto';N.NET.join('JUEGO',false,ok=>N.debug.lobby())");await g.wait_for_timeout(1500)
        await a.evaluate("N.NET.hostStart({stage:1,risk:1,pacts:[]})");await a.wait_for_timeout(9000)
        for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=9999;0")
        await a.wait_for_timeout(5000);A,B=await st(a),await st(g);print('1 inicio  A',c(A));print('          B',c(B),'comunes',comun(A,B))
        s=await ca.new_cdp_session(a);await s.send('Debugger.enable');await s.send('Debugger.pause')
        for k in range(4):
            await asyncio.sleep(4);B=await st(g);print('2 A congelado',(k+1)*4,'s  B',c(B))
        await s.send('Debugger.resume');await asyncio.sleep(5);A,B=await st(a),await st(g);print('3 vuelve  A',c(A));print('          B',c(B),'comunes',comun(A,B))
        cc,d=await nuevo(b,'C',er);await d.evaluate(AU);await d.evaluate("N.S.sel='volt';N.NET.name='Caro';N.NET.join('JUEGO',false,ok=>N.debug.lobby())");await d.wait_for_timeout(2500)
        print('4 botón',await d.evaluate("(document.querySelector('.entra')||{}).textContent"));await d.screenshot(path='/home/claude/work/pub/red_c.png')
        await d.evaluate("N.SALA.entrar()");await d.wait_for_timeout(7000);await d.evaluate("N.R.P.max=N.R.P.hp=9999;0");await d.wait_for_timeout(2500)
        A,B,C=await st(a),await st(g),await st(d);print('5 entró C',c(C),'comunes con B',comun(C,B));print('          B',c(B))
        # recarga de la página de C y vuelve
        await d.wait_for_timeout(4000);await d.reload();await d.wait_for_timeout(1000);await d.click('#bt');await d.wait_for_timeout(5400);await d.evaluate(AU);await d.evaluate("document.getElementById('ov').innerHTML='';N.NET.name='Caro';N.NET.join('JUEGO',false,ok=>{N.debug.show('amigos');window.__ya=1})");await d.wait_for_function('window.__ya===1',timeout=20000);await d.wait_for_timeout(2500);await d.evaluate("N.SALA.entrar()");await d.wait_for_timeout(7000);print('6 C recargó y volvió',c(await st(d)))
        # revivir
        await a.evaluate("N.R.P.inv=0;N.R.P.x=N.R.map.W/2;N.R.P.y=N.R.map.H/2;N.MAP.unstick(N.R.P);N.R.P.hp=0;N.NET.down()");await a.wait_for_timeout(700);P=await a.evaluate("[N.R.P.x,N.R.P.y,N.R.P.down]")
        await g.evaluate("N.R.P.x=%f+34;N.R.P.y=%f+6;0"%(P[0],P[1]));await g.wait_for_timeout(1300);await a.screenshot(path='/home/claude/work/pub/rev_a.png');await g.screenshot(path='/home/claude/work/pub/rev_b.png')
        print('7 caído',P,'avance',await a.evaluate("N.NET.rvMe"));await a.wait_for_timeout(2600);print('  revivió?',await a.evaluate("[N.R.P.down,Math.round(N.R.P.hp)]"))
        # jefe: misma arena para todos
        hostp=[p for p in(a,g,d) if await p.evaluate("N.NET.host")][0]
        await hostp.evaluate("N.R.t=(N.R.S.bossAt||600)-1;0");
        for k in range(12):
            await a.wait_for_timeout(3000);L=[ (await st(p)).get('boss') for p in(a,g,d)];print('8 jefe',k,L,[await p.evaluate("[N.scr,N.R&&+N.R.t.toFixed(0),N.R&&!!N.R.mirror,N.NET.host,document.querySelector('.cine')?'cine':'']") for p in(a,g,d)])
            if all(L):break
        for n,p in(('a',a),('b',g),('c',d)):await p.screenshot(path=f'/home/claude/work/pub/jefe_{n}.png')
        print('stats',await g.evaluate("[N.RED.stats,N.RED.puente]"));print('err',er[:8]);await b.close()
asyncio.run(m())
