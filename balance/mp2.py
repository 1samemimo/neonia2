# dos jugadores de verdad por los puentes locales, con g_balance y el parche: mismos bugs, sin papeles en el invitado, jefe con la misma vida
import asyncio,subprocess,sys,json
from playwright.async_api import async_playwright
INI="window.__SINLUZ=1;window.__NO_DIRECTO=1;window.__NEO_BROKERS=['ws://localhost:9101/mqtt','ws://localhost:9102/mqtt'];"
AU="window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;window.__m=0;N.move=function(){__m+=.02;return{x:Math.cos(__m),y:Math.sin(__m*1.3)}};0"
S="()=>{var R=N.R;if(!R)return{scr:N.scr};var L=R.E.filter(e=>!e.dead&&e.nid),b=R.boss||R.mini;return{host:N.NET.host,esp:R.mirror||0,sh:R.shared||0,t:+R.t.toFixed(1),n:L.length,ids:L.map(e=>e.nid),papel:R.E.filter(e=>e._bk).length,sin:R.E.filter(e=>!e.dead&&!e.nid).length,jefe:b?[b.bid,Math.round(b.max),Math.round(b.hp),+(b.dmg||0).toFixed(1)]:null,bal:N.BALANCE&&N.BALANCE.err,parche:N.BALANCE.parche.v,est:N.BALANCE.estado()&&N.BALANCE.estado().act,apr:JSON.stringify(N.S.apr||{}).length}}"
async def nuevo(b,n,er):
    c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);p=await c.new_page();await p.add_init_script(INI)
    await p.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
    p.on('pageerror',lambda e:er.append(n+' PE '+str(e)[:200]));p.on('console',lambda m:er.append(n+' '+m.text[:200]) if m.type in('error','warning') and 'ERR_' not in m.text and 'WebSocket' not in m.text and 'Failed to load' not in m.text else None)
    await p.goto('http://localhost:8795/b.html');await p.wait_for_timeout(900);await p.click('#bt');await p.wait_for_timeout(5400)
    await p.evaluate("N.S.story={pre:{},frag:{}};N.STORY&&N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.seen.tut=1;var o=document.getElementById('ov');if(o)o.innerHTML='';N.debug.show('amigos')");await p.wait_for_timeout(400);await p.evaluate(AU);return p
async def m():
    srv=subprocess.Popen([sys.executable,'-P','-m','http.server','8795','--bind','127.0.0.1','-d','/home/claude/work/balance/www'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        async with async_playwright() as pw:
            b=await pw.chromium.launch();er=[];a=await nuevo(b,'A',er);g=await nuevo(b,'B',er)
            await a.evaluate("N.S.sel='kumo';N.NET.name='Ana';N.NET.join('BALAN',true,ok=>N.debug.lobby())");await a.wait_for_timeout(900)
            await g.evaluate("N.S.sel='nova';N.NET.name='Beto';N.NET.join('BALAN',false,ok=>N.debug.lobby())");await g.wait_for_timeout(2000)
            print('sala',await a.evaluate("N.NET.list().length"),flush=True);await a.evaluate("N.NET.hostStart({stage:1,risk:1,pacts:[]})");await a.wait_for_timeout(9500)
            for p in(a,g):await p.evaluate("N.R.P.max=N.R.P.hp=99999;0")
            await a.evaluate("N.R.t=150;0")
            async def dice(t):
                A,B=await a.evaluate(S),await g.evaluate(S);x,y=set(A.pop('ids',[])),set(B.pop('ids',[]));print(t,'comunes %d de %d'%(len(x&y),max(len(x),len(y))));print('   A',json.dumps(A,ensure_ascii=False));print('   B',json.dumps(B,ensure_ascii=False),flush=True)
            await a.wait_for_timeout(9000);await dice('horda');await a.evaluate("N.R.t=(N.R.S.bossAt||600)-1;0");await a.wait_for_timeout(9000);await dice('jefe')
            await a.evaluate("var q=N.R.boss;q&&(q.trans=0,q.hide=0,q.under=0,N.G.hitE(q,1e12));0");await a.wait_for_timeout(2500);print('ganaron',await a.evaluate("!!(N.R&&N.R.won)"),await g.evaluate("!!(N.R&&N.R.won)"));print('ERRORES',er[:6]);await b.close()
    finally:srv.terminate()
asyncio.run(m())
