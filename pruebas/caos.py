# sala de 3 con red mala: qué dice el juego y quién se cae
import asyncio,sys,time,urllib.request
from playwright.async_api import async_playwright
U=sys.argv[1] if len(sys.argv)>1 else '/home/claude/work/pub/web2.html'
def ch(p):urllib.request.urlopen('http://localhost:9310'+p,timeout=5).read()
def ini(i,skew):return "window.__SINLUZ=1;window.__NO_DIRECTO=1;window.__NEO_BROKERS=['ws://localhost:9301/mqtt?id=%s','ws://localhost:9302/mqtt?id=%s','ws://localhost:9999/mqtt'];(function(){var o=Date.now;Date.now=function(){return o.call(Date)+%d}})();window.__TO=[];"%(i,i,skew)
HOOK="var oT=N.toast;N.toast=function(a,b){__TO.push([Math.round(performance.now()/1000),a,b||'']);return oT.apply(N,arguments)};var oB=N.banner;N.banner=function(a,b){__TO.push([Math.round(performance.now()/1000),'* '+a,b||'']);return oB.apply(N,arguments)};window.__auto=setInterval(function(){var o=document.getElementById('ov');if(!o)return;var b=o.querySelector('.lotc,.antx button,.tgx button,.chestov .nav');if(b)b.click()},450);N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false);N.R.choosing=false};N.PRUEBAS=1;0"
ST="()=>[N.scr,N.NET.host?1:0,N.NET.list().map(p=>p.n+(p.aw?'~':'')).join('+'),N.R?+N.R.t.toFixed(0):null,N.R?N.R.E.filter(e=>!e.dead).length:null,N.R?(N.R.over?'over':N.R.mirror?'esp':'manda'):null]"
async def nuevo(b,i,skew,er):
    c=await b.new_context(viewport={'width':390,'height':700},is_mobile=True,has_touch=True);p=await c.new_page();await p.add_init_script(ini(i,skew));p.on('pageerror',lambda e:er.append(i+' '+str(e)[:200]))
    await p.goto('http://localhost:8767/'+U.split('/')[-1]);await p.wait_for_timeout(700)
    try:await p.click('#bt',timeout=2500)
    except Exception:pass
    await p.wait_for_timeout(2600);await p.evaluate(HOOK);return c,p
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[];t0=time.time()
        P={}
        for i,s in(('A',0),('B',420000),('C',-300000)):
            c,p=await nuevo(b,i,s,er);P[i]=p
        for i in 'ABC':ch(f'/lat?id={i}&ms=120&j=250')
        async def dice(t):
            print(f'{time.time()-t0:5.0f}s {t}');
            for i,p in P.items():
                try:print('      ',i,await asyncio.wait_for(p.evaluate(ST),8))
                except Exception as e:print('      ',i,str(e)[:60])
        await P['A'].evaluate("N.S.sel='kumo';N.NET.name='Ana';N.NET.join('CAOS7',true,ok=>N.debug.lobby())")
        await P['B'].evaluate("N.S.sel='nova';N.NET.name='Beto';N.NET.join('CAOS7',false,ok=>N.debug.lobby())")
        await P['C'].evaluate("N.S.sel='volt';N.NET.name='Caro';N.NET.join('CAOS7',false,ok=>N.debug.lobby())")
        await asyncio.sleep(5);await dice('sala recién hecha')
        ch('/corte?id=B&ms=11000');await asyncio.sleep(10);await dice('B sin señal 10 s');await asyncio.sleep(5);await dice('B volvió')
        ch('/corte?id=A&ms=14000');await asyncio.sleep(13);await dice('A (anfitrión) sin señal 13 s');await asyncio.sleep(5);await dice('A volvió')
        ch('/tira?id=C');await asyncio.sleep(6);await dice('a C se le cayó la conexión y volvió')
        h=[i for i in P if await P[i].evaluate("N.NET.host")];print('anfitriones:',h)
        await P[h[0]].evaluate("N.NET.hostStart({stage:1,risk:1,pacts:[]})");await asyncio.sleep(9);await dice('partida')
        for p in P.values():
            try:await p.evaluate("N.R&&(N.R.P.max=N.R.P.hp=99999);0")
            except Exception:pass
        ch('/corte?id=B&ms=7000');await asyncio.sleep(8);await dice('invitado sin señal 7 s')
        ch('/corte?id=%s&ms=6000'%h[0]);await asyncio.sleep(5);await dice('anfitrión sin señal 5 s');await asyncio.sleep(5);await dice('anfitrión de vuelta')
        ch('/corte?id=%s&ms=16000'%h[0]);await asyncio.sleep(15);await dice('anfitrión sin señal 15 s');await asyncio.sleep(6);await dice('anfitrión de vuelta')
        for i,p in P.items():print(i,'AVISOS',await p.evaluate("__TO"))
        print('err',er[:6]);await b.close()
asyncio.run(main())
