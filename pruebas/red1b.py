# sala: crear, entrar, tarjetas, anfitrión que se congela (WhatsApp) y vuelve, salir. Sin conexión directa (solo puente).
import asyncio,time
from playwright.async_api import async_playwright
U='http://localhost:8767/web2.html'
INI="window.__SINLUZ=1;window.__NO_DIRECTO=1;window.__NEO_BROKERS=['ws://localhost:9101/mqtt','ws://localhost:9102/mqtt','ws://localhost:9999/mqtt'];"
ST="()=>({host:N.NET.host,code:N.NET.code,l:N.NET.list().map(p=>[p.n,p.host?'H':'',p.me?'yo':'',p.aw?'aus':'',N.NET.VIA&&N.NET.VIA[p.id],N.NET.MS&&N.NET.MS[p.id]].join('|'))})"
async def nuevo(b,n,er,w=390,h=844):
    c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True);p=await c.new_page();await p.add_init_script(INI)
    p.on('pageerror',lambda e:er.append(n+' PE '+str(e)));p.on('console',lambda m:er.append(n+' '+m.text) if m.type=='error' and 'ERR_' not in m.text and 'WebSocket' not in m.text else None)
    await p.goto(U);await p.wait_for_timeout(900);await p.click('#bt');await p.wait_for_timeout(5400)
    await p.evaluate("N.S.story={pre:{},frag:{}};N.STORY&&N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});var o=document.getElementById('ov');if(o)o.innerHTML='';N.debug.show('amigos')");await p.wait_for_timeout(400);return c,p
