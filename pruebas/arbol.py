# esqueleto de cada pantalla: etiquetas y clases, sin repetir hermanos iguales
import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1];L=sys.argv[2].split(',')
JS="""()=>{function f(e,d){var o='',pr='',n=0;[].forEach.call(e.children,function(c){if(/^(SCRIPT|STYLE)$/.test(c.tagName))return;var k=c.tagName.toLowerCase()+(c.className&&c.className.baseVal===undefined?'.'+String(c.className).trim().replace(/\\s+/g,'.'):'')+(c.id?'#'+c.id:''),s=f(c,d+1),t=c.children.length?'':(c.textContent||'').trim().slice(0,22),z=k+s.replace(/"[^"]*"/g,'');if(z===pr){n++;return}if(n){o+=' x'+(n+1);n=0}pr=z;o+='\\n'+' '.repeat(d)+k+(t?' "'+t+'"':'')+s});if(n)o+=' x'+(n+1);return o}return f(document.querySelector(window.__R||'#ui'),0)}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True);pg=await ctx.new_page()
    await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('http://127.0.0.1','data:','blob:')) else r.continue_())
    await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(900)
    await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.chips=2480;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});0")
    for s in L:
        await pg.evaluate("()=>{N.busy=0;document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.go('%s')}"%s);await pg.wait_for_timeout(1000)
        print('=====',s,await pg.evaluate(JS))
    await b.close()
asyncio.run(main())
