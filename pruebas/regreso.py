# lo que pasa de verdad con amigos: recargas, WhatsApp, código mal escrito, llegar tarde, salirse, anfitrión que se va o cae
import asyncio,sys,time,random,urllib.request
from playwright.async_api import async_playwright
sys.path.insert(0,'/home/claude/tests')
U=sys.argv[1];solo=sys.argv[2].split(',') if len(sys.argv)>2 else list('123456789')
def ch(p):urllib.request.urlopen('http://localhost:9310'+p,timeout=5).read()
def ini(i):return """window.__SINLUZ=1;window.__NO_DIRECTO=1;window.__NEO_BROKERS=['ws://localhost:9301/mqtt?id=%s','ws://localhost:9302/mqtt?id=%s'];window.__TO=[];
(function(){var W=window.WebSocket;function F(u,p){if(window.__cuelga){return{readyState:0,close:function(){},send:function(){},bufferedAmount:0}}return new W(u,p)}F.prototype=W.prototype;F.OPEN=1;F.CONNECTING=0;window.WebSocket=F;
var iv=setInterval(function(){if(!window.N||!N.toast||!N.UI||!N.levelUp||!N.NET)return;clearInterval(iv);var oT=N.toast;N.toast=function(a,b){__TO.push(a+' · '+(b||''));return oT.apply(N,arguments)};N.PRUEBAS=1;setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false}},50)})();"""%(i,i)
ST="()=>[N.scr,N.NET.rj?N.NET.code:'-',N.NET.host?1:0,N.NET.list().map(p=>p.n+(p.aw?'~':'')+(p.host?'*':'')).join('+'),N.R?+N.R.t.toFixed(0):null,N.R?N.R.E.filter(e=>!e.dead).length:null,N.R?(N.R.over?'over':N.R.mirror?'esp':'manda'):null,(document.querySelector('.s4av')||{}).innerText||'']"
OCULTA="v=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>v?'hidden':'visible'});Object.defineProperty(document,'hidden',{configurable:true,get:()=>!!v});document.dispatchEvent(new Event('visibilitychange'))}"
er=[]
async def entra(p):
    try:await p.click('#bt',timeout=4000)
    except Exception:pass
async def nuevo(b,i):
    c=await b.new_context(viewport={'width':390,'height':700},is_mobile=True,has_touch=True);p=await c.new_page();await p.add_init_script(ini(i));p.on('pageerror',lambda e:er.append(i+' '+str(e)[:200]));await p.goto('http://localhost:8767/'+U);await p.wait_for_timeout(700);await entra(p);await p.wait_for_timeout(2200);return p
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        async def st(p,t):
            try:print('   ',t,await asyncio.wait_for(p.evaluate(ST),6),flush=True)
            except Exception as e:print('   ',t,'??',str(e)[:80])
        async def av(p,t):print('    avisos',t,(await p.evaluate("__TO"))[-6:],flush=True)
        async def pareja():
            k='R'+''.join(random.choice('ABCDEFGH234567') for _ in range(4));A=await nuevo(b,'A'+k);B=await nuevo(b,'B'+k)
            await A.evaluate("k=>{N.S.sel='kumo';N.NET.name='Ana';N.NET.join(k,true,()=>N.go('amigos'))}",k);await B.evaluate("k=>{N.S.sel='nova';N.NET.name='Beto';N.NET.join(k,false,()=>N.go('amigos'))}",k);await A.wait_for_timeout(3500);return A,B,k
        async def juega(A,B):
            await A.evaluate("N.NET.hostStart({stage:1,risk:1,pacts:[]})");await A.wait_for_timeout(8500)
            for p in(A,B):
                try:await p.evaluate("N.R&&(N.R.P.max=N.R.P.hp=99999);0")
                except Exception:pass
        async def fin(*P):
            for p in P:await p.context.close()
        if '10' in solo:
            print('10 · Posadas con dos jugadores');A,B,k=await pareja();await A.evaluate("N.NET.hostStart({stage:0,risk:1,pacts:[]})");await A.wait_for_timeout(9000)
            for p in(A,B):await p.evaluate("()=>{var R=N.R;R.P.max=R.P.hp=99999;setInterval(()=>{var R=N.R;if(R&&R.P){R.P.hp=R.P.max;}var c=document.querySelector('.lotx button:not([disabled])');if(c)c.click()},200)}")
            await st(A,'A');await st(B,'B');await A.wait_for_timeout(4000)
            await A.evaluate("()=>{var R=N.R;R.ev={k:'posada',t:70};N.EVX.posada.start(R)}");Q="()=>{var R=N.R,Z=R.posada;return[+R.t.toFixed(1),R.ev&&R.ev.k,Z&&Z.d,Z&&Z.st,Z&&Z.P.map(q=>[Math.round(q.x),Math.round(q.y),q.v,q.ok?1:0]),R.pi7?[Math.round(R.pi7.x),Math.round(R.pi7.y),Math.round(R.pi7.hp),R.pi7.ver]:null,N.S.posa]}"
            fa=fb=0
            for i in range(260):
                await A.wait_for_timeout(350)
                for p in(A,B):await p.evaluate("()=>{var R=N.R,Z=R.posada;if(Z&&!Z.st){var a=Z.P.filter(q=>!q.ok&&q.v<=0)[0]||Z.P.filter(q=>!q.ok)[0];if(a){R.P.x=a.x+10;R.P.y=a.y+8}}else if(R.pi7){R.P.x=R.pi7.x-40;R.P.y=R.pi7.y+6}}")
                qa=await A.evaluate(Q);qb=await B.evaluate(Q)
                if i in(4,30):print('    A',qa);print('    B',qb)
                if qa[5] and qb[5]:
                    if not fa:fa=1;print('    piñata A',qa);print('    piñata B',qb);await A.screenshot(path='/home/claude/tests/ps_coA.png');await B.screenshot(path='/home/claude/tests/ps_coB.png')
                elif fa:print('    al romper A',qa);print('    al romper B',qb);break
            await A.wait_for_timeout(800);await st(A,'A');await st(B,'B');await fin(A,B)
        if '1' in solo:
            print('1 · el anfitrión recarga la página en la sala');A,B,k=await pareja();await st(A,'A');await A.reload();await A.wait_for_timeout(900);print('    botón:',await A.evaluate("(document.getElementById('bt')||{}).textContent"));await entra(A);await A.wait_for_timeout(7000);await st(A,'A');await st(B,'B');await av(A,'A');await av(B,'B');await fin(A,B)
        if '2' in solo:
            print('2 · invitado con código equivocado');B=await nuevo(b,'Bx');await B.evaluate("N.NET.name='Beto';N.NET.join('ZZ9Q',false,()=>N.go('amigos'))");await B.wait_for_timeout(13000);await st(B,'B');await av(B,'B');await B.screenshot(path='/tmp/r2.png');await fin(B)
        if '3' in solo:
            print('3 · invitado sin señal justo al arrancar');A,B,k=await pareja();ch('/corte?id=B%s&ms=13000'%k);await A.wait_for_timeout(300);await juega(A,B);await st(A,'A');await st(B,'B');await A.wait_for_timeout(9000);await st(A,'A');await st(B,'B');await av(B,'B');await fin(A,B)
        if '4' in solo:
            print('4 · el invitado se sale de la partida y arrancan otra');A,B,k=await pareja();await juega(A,B);await st(B,'B');await B.evaluate("N.R=null;N.go('menu')");await B.wait_for_timeout(5000);await st(B,'B');await st(A,'A');await A.evaluate("N.R=null;N.NET.started=false;N.NET.push({st:'lobby',go:null});N.go('amigos')");await A.wait_for_timeout(2500);await juega(A,B);await st(A,'A');await st(B,'B');await fin(A,B)
        if '5' in solo:
            print('5 · el anfitrión se sale de la partida; el invitado sigue');A,B,k=await pareja();await juega(A,B);await A.evaluate("N.R=null;N.go('menu')");await A.wait_for_timeout(7000);await st(A,'A');await st(B,'B');await B.wait_for_timeout(9000);await st(B,'B');await av(B,'B');await fin(A,B)
        if '6' in solo:
            print('6 · el anfitrión queda fuera; el invitado sigue con bugs nuevos');A,B,k=await pareja();await juega(A,B);await A.evaluate("N.R.over=true;N.R.P.hp=0;0");await A.wait_for_timeout(6000);await st(A,'A');await st(B,'B');n0=await B.evaluate("N.R.kills");await B.wait_for_timeout(12000);await st(A,'A');await st(B,'B');print('    bajas de B',n0,'→',await B.evaluate("N.R.kills"));await fin(A,B)
        if '7' in solo:
            print('7 · el invitado recarga a media partida');A,B,k=await pareja();await juega(A,B);await B.evaluate("N.R.P.lv=9;0");await B.wait_for_timeout(6000);w=await B.evaluate("N.R.P.w.map(w=>w.id+w.lv).join()");await B.reload();await B.wait_for_timeout(900);await entra(B);await B.wait_for_timeout(9500);await st(A,'A');await st(B,'B');print('    armas antes',w,'después',await B.evaluate("N.R&&N.R.P.w.map(w=>w.id+w.lv).join()+' nv'+N.R.P.lv"));await av(B,'B');await av(A,'A');await fin(A,B)
        if '8' in solo:
            print('8 · iPhone: vuelve de WhatsApp y la conexión queda colgada');A,B,k=await pareja();await A.evaluate(OCULTA,1);await A.evaluate("window.__cuelga=1;0");ch('/tira?id=A'+k);await A.wait_for_timeout(9000);await st(B,'B');await A.evaluate(OCULTA,0)
            t0=time.time();ok=0
            while time.time()-t0<25:
                await A.wait_for_timeout(500)
                try:
                    if await A.evaluate("!window.__cuelga&&!!document.getElementById('bt')"):ok=1;break
                except Exception:pass
            print('    recargó sola:',bool(ok),round(time.time()-t0,1),'s');await A.wait_for_timeout(900);await entra(A);await A.wait_for_timeout(7000);await st(A,'A');await st(B,'B');await av(A,'A');await av(B,'B');print(await A.evaluate("N.SALA2.reporte()"));await fin(A,B)
        if '9' in solo:
            print('9 · siguiente zona con amigos');A,B,k=await pareja();await juega(A,B);await st(A,'A');await st(B,'B')
            for p in(A,B):await p.evaluate("()=>{var R=N.R;R.won=true;R.wonOnce=1;N.results(true)}")
            await A.wait_for_timeout(3500);print('    botón A:',await A.evaluate("(document.querySelector('.sigB')||{}).innerText"),'| B:',await B.evaluate("!!document.querySelector('.sigB')"));await A.screenshot(path='/tmp/sigA.png')
            await A.evaluate("document.querySelector('.sigB').click()");await A.wait_for_timeout(11000)
            for p,n in((A,'A'),(B,'B')):await st(p,n);print('     zona',n,await p.evaluate("N.R&&N.R.S.id"))
            await fin(A,B)
        print('err',er[:6]);await b.close()
asyncio.run(main())
