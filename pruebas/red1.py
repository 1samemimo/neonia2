# sala: crear, entrar, tarjetas, anfitrión que se congela (WhatsApp) y vuelve, salir. Sin conexión directa (solo puente).
import asyncio,time
from playwright.async_api import async_playwright
U='http://localhost:8767/web.html'
INI="window.__NO_DIRECTO=1;window.__NEO_BROKERS=['ws://localhost:9101/mqtt','ws://localhost:9102/mqtt','ws://localhost:9999/mqtt'];"
ST="()=>({host:N.NET.host,code:N.NET.code,l:N.NET.list().map(p=>[p.n,p.host?'H':'',p.me?'yo':'',p.aw?'aus':'',N.NET.VIA&&N.NET.VIA[p.id],N.NET.MS&&N.NET.MS[p.id]].join('|'))})"
async def nuevo(b,n,er,w=390,h=844):
    c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();await p.add_init_script(INI)
    p.on('pageerror',lambda e:er.append(n+' PE '+str(e)));p.on('console',lambda m:er.append(n+' '+m.text) if m.type=='error' and 'ERR_' not in m.text and 'WebSocket' not in m.text else None)
    await p.goto(U);await p.wait_for_timeout(900);await p.click('#bt');await p.wait_for_timeout(5400)
    await p.evaluate("N.S.story={pre:{},frag:{}};N.STORY&&N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});var o=document.getElementById('ov');if(o)o.innerHTML='';N.debug.show('amigos')");await p.wait_for_timeout(400);return c,p
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[]
        ca,a=await nuevo(b,'A',er);cb,g=await nuevo(b,'B',er)
        await a.evaluate("N.S.nick='Ana Paula Larga';N.S.sel='kumo';N.NET.name='AnaPaulaLarga';N.NET.join('TEST',true,ok=>{window.J=[ok,performance.now()];N.debug.lobby()});window.J0=performance.now()")
        await a.wait_for_timeout(1500)
        t=time.time();await g.evaluate("N.S.sel='nova';N.NET.name='Beto';N.NET.join('TEST',false,ok=>{N.debug.lobby()})")
        for i in range(60):
            r=await g.evaluate(ST)
            if len(r['l'])>1:break
            await g.wait_for_timeout(50)
        print('B ve a A en',round(time.time()-t,2),'s',r);await a.wait_for_timeout(2800);print('A',await a.evaluate(ST));print('up',await a.evaluate("N.RED.up"))
        await a.screenshot(path='/home/claude/work/pub/red_a.png');await g.screenshot(path='/home/claude/work/pub/red_b.png')
        ov=await g.evaluate("(()=>{var w=document.querySelector('.lobby').getBoundingClientRect();return [].filter.call(document.querySelectorAll('.lobby *'),e=>{var r=e.getBoundingClientRect();return r.width&&r.right>w.right+1}).length})()");print('fuera del cuadro',ov)
        # se congela el anfitrión (como al irse a WhatsApp)
        s=await ca.new_cdp_session(a);await s.send('Debugger.enable');await s.send('Debugger.pause')
        await g.wait_for_timeout(14000);print('A congelado 14 s, B ve',await g.evaluate(ST));await g.screenshot(path='/home/claude/work/pub/red_b2.png')
        # llega un tercero mientras el anfitrión no está
        cc,c=await nuevo(b,'C',er);await c.evaluate("N.S.sel='volt';N.NET.name='Caro';N.NET.join('TEST',false,ok=>{N.debug.lobby()})");await c.wait_for_timeout(9000);print('C ve',await c.evaluate(ST))
        await s.send('Debugger.resume');await a.wait_for_timeout(4000);print('vuelve A:',await a.evaluate(ST));print('B',await g.evaluate(ST))
        await a.evaluate("N.NET.leave();N.debug.lobby()");await g.wait_for_timeout(9000);print('A salió; B',await g.evaluate(ST));print('C',await c.evaluate(ST))
        print('stats',await g.evaluate("N.RED.stats"));print('err',er[:6]);await b.close()
asyncio.run(m())
