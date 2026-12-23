"""Prueba de Posadas: menú, pantalla, mapa y la posada completa en partida. uso: posa.py URL ancho alto tag"""
import asyncio,sys,json,time
from playwright.async_api import async_playwright
U=sys.argv[1];W=int(sys.argv[2]);H=int(sys.argv[3]);T=sys.argv[4]
O='/home/claude/tests/'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':W,'height':H},has_touch=W<700,is_mobile=W<700);p=await c.new_page();er=[]
    p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:200]) if m.type in('error','warning') and 'posadas' in m.text else None)
    await p.goto(U);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.nuevo=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.S.opts.cine=0;N.go('menu')}")
    await p.wait_for_timeout(1200);await p.screenshot(path=O+f'ps_{T}_menu.png')
    await p.evaluate("()=>{N.S.posa={n:4,p:2};N.go('posadas')}");await p.wait_for_timeout(3500);await p.screenshot(path=O+f'ps_{T}_nov.png')
    await p.evaluate("()=>{N.S.posa={n:0,p:0};N.S.sel='nova';N.levelUp=function(ch){N.applyChoice(ch[0])};N.debug.startCount({stage:0,hero:'nova',risk:1,players:1})}")
    await p.wait_for_timeout(9000);await p.screenshot(path=O+'ps_x.png');print(await p.evaluate('()=>[N.scr,document.body.className,N.CINE&&N.CINE.on]'));await p.wait_for_function('()=>window.N&&N.R&&N.scr==="game"',timeout=20000);await p.wait_for_timeout(3000)
    print('scr',await p.evaluate("()=>[N.scr,!!N.R,N.R&&N.R.t]"))
    await p.evaluate("()=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled])');if(c)c.click()},150);var R=N.R;R.P.hp=R.P.max=1e6;R.E.forEach(e=>e.dead=1);R.t=139}")
    ok=None
    for i in range(400):
      await p.wait_for_timeout(250);z=await p.evaluate("()=>{var R=N.R;return[R.t,R.ev&&R.ev.k,!!R.posada]}")
      if z[2]:break
    print('arranca',z);await p.wait_for_timeout(1500);await p.screenshot(path=O+f'ps_{T}_a.png')
    # el jugador acompaña: se queda junto al más atrasado o al que perdió la vela
    log=[]
    t0=time.time();shots=0
    while time.time()-t0<150:
      z=await p.evaluate("""()=>{var R=N.R,Z=R.posada;R.P.hp=R.P.max;if(!Z)return null;if(!Z.st){var a=Z.P.filter(q=>!q.ok&&q.v<=0)[0]||Z.P.filter(q=>!q.ok)[0];if(a){R.P.x=a.x+10;R.P.y=a.y+8}}return[+R.t.toFixed(1),R.ev?+R.ev.t.toFixed(1):null,Z.st,Z.P.map(q=>[Math.round(q.x),Math.round(q.y),q.v,q.ok?1:0]),Z.d]}""")
      if not z:break
      log.append(z)
      if len(log) in(40,80) :await p.screenshot(path=O+f'ps_{T}_b{len(log)}.png')
      if z[2]:break
      await p.wait_for_timeout(120)
    if not log:await p.screenshot(path=O+'ps_x.png')
    print('fin',log[0],log[-1],len(log))
    await p.wait_for_timeout(700);await p.evaluate("()=>{var Z=N.R.posada;if(Z){N.R.P.x=Z.d[0]-40;N.R.P.y=Z.d[1]+50}}");await p.wait_for_timeout(400);await p.screenshot(path=O+f'ps_{T}_c.png')
    for i in range(40):
      await p.wait_for_timeout(200);z=await p.evaluate("()=>{var e=N.R.pi7;return e&&[e.hp,e.max,e.x,e.y]}")
      if z:break
    print('pinata',z)
    for k in (.9,.55,.2):
      await p.evaluate("(k)=>{var e=N.R.pi7;if(e)e.hp=e.max*k}",k);await p.wait_for_timeout(500);await p.screenshot(path=O+f'ps_{T}_p{int(k*100)}.png')
    await p.evaluate("()=>{var e=N.R.pi7;if(e)N.G.hitE(e,1e9,0,0)}");await p.wait_for_timeout(500);await p.screenshot(path=O+f'ps_{T}_r.png')
    print('novena',await p.evaluate("()=>[N.S.posa,N.R.G.length,N.R.over,N.R.won]"));print('err',er)
    await b.close()
asyncio.run(main())
