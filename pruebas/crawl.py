# rastreador de menús: entra a cada pantalla, toca todos los botones que no compran nada ni borran, y anota errores, textos cortados y cosas encimadas
import asyncio,sys,json,re
from playwright.async_api import async_playwright
U=sys.argv[1];OUT=sys.argv[2];SOLO=sys.argv[3].split(',') if len(sys.argv)>3 else None
VP=[('p390',390,844,1),('p360',360,640,1),('l844',844,390,1),('d1280',1280,720,0)]
import os
if os.environ.get('VPS'):VP=[v for v in VP if v[0] in os.environ['VPS'].split(',')]
MIRA="""()=>{var o=[],W=innerWidth,H=innerHeight;function v(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05}
document.querySelectorAll('#ui button,#ui h1,#ui h2,#ui h3,#ui p,#ui b,#ui span,#ui small,#ui em,#ov button,#ov p,#ov b').forEach(e=>{if(!v(e)||e.closest('[hidden]'))return;var t=(e.innerText||'').trim();if(!t)return;var r=e.getBoundingClientRect(),s=getComputedStyle(e);
 if(r.right>W+2&&r.left<W&&!e.closest('.carr,.scx,[data-scx]')){var p=e.parentElement,sc=0;while(p&&p!==document.body){var q=getComputedStyle(p);if(/auto|scroll/.test(q.overflowX)&&p.scrollWidth>p.clientWidth+2){sc=1;break}p=p.parentElement}if(!sc)o.push(['fuera',t.slice(0,40),Math.round(r.left),Math.round(r.right)])}
 if(e.children.length===0&&(e.scrollWidth>e.clientWidth+3)&&/hidden|clip/.test(s.overflowX)&&s.textOverflow!=='ellipsis'&&e.clientWidth>0)o.push(['cortado',t.slice(0,50),e.clientWidth,e.scrollWidth]);
 if(/undefined|NaN|\\[object|null/.test(t)&&e.children.length===0)o.push(['texto roto',t.slice(0,80)]);
 if(e.tagName==='BUTTON'&&matchMedia('(hover:none)').matches&&(r.height<30||r.width<30)&&r.top>=0&&r.bottom<=H)o.push(['chico',t.slice(0,30),Math.round(r.width),Math.round(r.height)])});return o}"""
async def main():
    R={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,w,h,mob in VP:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=bool(mob),has_touch=bool(mob));pg=await ctx.new_page();er=[]
            pg.on('pageerror',lambda e:er.append('EXC '+str(e)[:200]));pg.on('console',lambda m:er.append(m.type+' '+m.text[:200]) if m.type in('error','warning') and 'WebSocket' not in m.text and 'Canvas2D' not in m.text and 'GL Driver' not in m.text and 'net::' not in m.text and 'Failed to load' not in m.text else None);pg.on('dialog',lambda d:asyncio.ensure_future(d.dismiss()))
            await pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith('http://127.0.0.1') and not r.request.url.startswith('data:') and not r.request.url.startswith('blob:') else r.continue_())
            await pg.goto(U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(900)
            await pg.evaluate("N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.chips=99999;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});0")
            L=await pg.evaluate("Object.keys(N.UI.SCR).filter(k=>!/^(game|splash|boot|title)$/.test(k))")
            for s in L:
                if SOLO and s not in SOLO:continue
                k=tag+' '+s;er.clear()
                try:
                    async def ir():
                        await pg.evaluate("()=>{N.busy=0;document.querySelectorAll('.gcine,.newsov,.ctv,.capab').forEach(e=>e.remove());N.go('%s')}"%s);await pg.wait_for_timeout(700)
                    await ir();o=await pg.evaluate(MIRA);n=await pg.evaluate("document.querySelectorAll('#ui button').length")
                    vis=0
                    for i in range(min(n,46)):
                        t=await pg.evaluate("i=>{var e=document.querySelectorAll('#ui button')[i];if(!e||e.closest('[hidden]'))return null;var r=e.getBoundingClientRect();return r.width?(e.innerText||e.getAttribute('aria-label')||'').trim():null}",i)
                        if t is None or re.search(r'borrar|reinici|elimin|salir|volver|atr[aá]s|importar|exportar|copiar|descargar|crear sala|jugar|empezar|a jugar|entrar',t or '',re.I):continue
                        try:await pg.evaluate("i=>{var e=document.querySelectorAll('#ui button')[i];if(e)e.click()}",i)
                        except Exception as x:er.append('CLICK '+str(x)[:120])
                        await pg.wait_for_timeout(140);vis+=1
                        q=await pg.evaluate("N.scr")
                        o2=await pg.evaluate(MIRA);o+=[z for z in o2 if z not in o]
                        if q!=s:
                            await ir()
                    R[k]={'b':n,'v':vis,'o':o,'e':list(dict.fromkeys(er))}
                    if o or er:print(k,'| botones',vis,'| ERR',list(dict.fromkeys(er))[:4],'|',o[:7],flush=True)
                except Exception as x:print(k,'FALLA',str(x)[:200],flush=True);await pg.goto(U);await pg.wait_for_timeout(900);await pg.click('#bt');await pg.wait_for_timeout(900)
            await ctx.close()
        await b.close()
    json.dump(R,open(OUT,'w'),ensure_ascii=False,indent=0);print('pantallas',len(R),'con error',sum(1 for r in R.values() if r['e']))
asyncio.run(main())
