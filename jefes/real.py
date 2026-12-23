# tiempo real en celular 390x844 con interfaz encima; el héroe se mueve y dispara
import asyncio,sys,json
from playwright.async_api import async_playwright
OUT='/home/claude/work/jefes2/'
async def main():
    errs=[];ids=[int(x) for x in sys.argv[1].split(',')]
    async with async_playwright() as p:
        for si in ids:
            b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
            pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)[:400]));pg.on('console',lambda m: errs.append('CONSOLE '+m.text[:400]) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
            await pg.route('**/*',lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
            await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(700);await pg.click('#bt');await pg.wait_for_timeout(900)
            await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;if(N.LOT)N.LOT.auto=1;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.PT.god=1;N.levelUp=function(ch){N.applyChoice(ch[0])};window.__a=0;var mv=N.move;N.move=function(){window.__a+=.02;return{x:Math.cos(window.__a),y:Math.sin(window.__a*1.4)}};0")
            await pg.evaluate("(function(i){N.R=null;N.debug.show('game');N.startRun({stage:i,hero:'nova',risk:1,players:1});N.R.miniCalled=1;N.R.t=(N.R.S.bossAt||600)-5;window.__f=0;window.__own=0;(function lp(){window.__f++;var R=N.R,b=R&&R.boss;if(b&&!b.dead)R.E.forEach(function(e){if(!e.dead&&e!==b&&N.J2.OWN[b.bid].indexOf(e.t)<0)window.__own++});if(R)R.chestQ=[];if(!R||!R.won)requestAnimationFrame(lp)})()})(%d)"%si)
            await pg.wait_for_timeout(7200);await pg.screenshot(path=OUT+'real_%02d_0intro.png'%si);await pg.wait_for_timeout(5200);await pg.screenshot(path=OUT+'real_%02d_1.png'%si)
            await pg.evaluate("N.R.boss.hp=N.R.boss.max*.6;0");await pg.wait_for_timeout(5600);await pg.screenshot(path=OUT+'real_%02d_2.png'%si)
            await pg.evaluate("N.R.boss.hp=N.R.boss.max*.3;window.__f=0;window.__t=performance.now();0");await pg.wait_for_timeout(6500);fps=await pg.evaluate("Math.round(window.__f/((performance.now()-window.__t)/1000))");await pg.screenshot(path=OUT+'real_%02d_3.png'%si)
            await pg.evaluate("N.R.boss.hp=N.R.boss.max*.1;0");await pg.wait_for_timeout(4200)
            await pg.evaluate("N.R.boss.trans=0;N.R.boss.hide=0;N.G.hitE(N.R.boss,1e9);0");await pg.wait_for_timeout(1700);await pg.screenshot(path=OUT+'real_%02d_4fin.png'%si);await pg.wait_for_timeout(4500)
            print(si,await pg.evaluate("JSON.stringify({bid:N.J2.cur&&N.J2.cur.bid,won:N.R&&N.R.won,intrusos:window.__own,err:N.J2.err||null,scr:N.scr,ov:document.querySelectorAll('#ov .res').length,t:Math.round(N.R.t)})"),'fps',fps,flush=True)
            await b.close()
        print('ERRORES',len(errs),errs[:6])
asyncio.run(main())
