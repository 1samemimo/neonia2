# Jefes amigos en mundo compartido: anfitrión + invitado (red simulada, copia privada del juego)
import asyncio,json,subprocess,sys
from playwright.async_api import async_playwright
W='/home/claude/work/jefes_amigos/';src=open(W+'neonia2_priv.html').read();web=open('/home/claude/neonia/g_web.js').read();i=src.index('<script>\n');j=src.rindex('</script>')
open(W+'mp_priv.html','w').write(src[:i]+src[i:j]+'\n'+web+'\n'+src[j:])
MOCK=open('/home/claude/tests/mp/mockT.js').read();PORT='8791'
async def boot(ctx,name,hero,errs):
    pg=await ctx.new_page();await pg.set_viewport_size({'width':390,'height':844})
    pg.on('pageerror',lambda e: errs.append(name+' PE '+str(e)[:200]));pg.on('console',lambda m: errs.append(name+' CE '+m.text[:200]) if (m.type=='error' and 'net::' not in m.text) or 'shared' in m.text else None)
    await pg.add_init_script(MOCK);await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
    await pg.goto('http://127.0.0.1:%s/mp_priv.html'%PORT);await pg.wait_for_timeout(700)
    await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.sel='%s';N.S.nick='%s';0"%(hero,name));await pg.click('#bt');await pg.wait_for_timeout(900);return pg
ST="JSON.stringify((function(){var R=N.R,o={};R.E.forEach(function(e){if(!e.dead)o[e.boss?'JEFE':e.t]=(o[e.boss?'JEFE':e.t]||0)+1});var b=R.boss;return{sh:R.shared,mir:R.mirror||0,t:Math.round(R.t),b:b?[b.bid,b.ph,Math.round(b.hp/b.max*100),Math.round(b.x),Math.round(b.y)]:null,P:[Math.round(R.P.x),Math.round(R.P.y)],E:o,won:!!R.won}})())"
async def main():
    srv=subprocess.Popen([sys.executable,'-P','-m','http.server',PORT,'--bind','127.0.0.1','-d',W],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);errs=[]
    try:
        async with async_playwright() as p:
            for sec in ('bb','mia','saul'):
                b=await p.chromium.launch();ctx=await b.new_context();A=await boot(ctx,'Host','nova',errs);B=await boot(ctx,'Invi','papitas',errs)
                await A.evaluate("N.busy=0;N.go('amigos');0");await A.wait_for_timeout(500);await A.evaluate("[].filter.call(document.querySelectorAll('.lobby button'),function(b){return /Crear sala/.test(b.textContent)})[0].click();0");await A.wait_for_timeout(800)
                code=await A.evaluate("N.NET.code");await B.evaluate("N.busy=0;N.go('amigos');N.NET.join('%s',false,function(ok){N.debug.lobby()});0"%code);await B.wait_for_timeout(1500)
                for pg in (A,B):await pg.evaluate("void(N.levelUp=function(ch,c){N.applyChoice(ch[0]);SFX.duck(false)});N.LOT&&(N.LOT.auto=1);N.PT.god=1;window.__own={};setInterval(function(){var R=N.R;if(R&&R.E)R.E.forEach(function(e){if(!e.dead&&!e.boss)__own[e.t]=1})},70);0")
                idx=await A.evaluate("N.STAGES.findIndex(function(s){return s.secret==='%s'})"%sec);await A.evaluate("N.NET.hostStart({stage:%d,risk:0,pacts:[]});0"%idx);await A.wait_for_timeout(6500)
                await A.evaluate("N.R.t=37;0");await A.wait_for_timeout(16000);print(sec,'F1 host',await A.evaluate(ST));print(sec,'F1 invi',await B.evaluate(ST))
                for f in (.6,.3):
                    await A.evaluate("N.R.boss.trans=0;N.G.hitE(N.R.boss,1,0,0);N.R.boss.hp=N.R.boss.max*%s;0"%f);await A.wait_for_timeout(13000);print(sec,'F host',await A.evaluate(ST));print(sec,'F invi',await B.evaluate(ST))
                await B.screenshot(path=W+'mp_%s_invitado.png'%sec);await A.screenshot(path=W+'mp_%s_host.png'%sec);print(sec,'tipos host',await A.evaluate("Object.keys(__own).join()"),'| invitado',await B.evaluate("Object.keys(__own).join()"))
                await A.evaluate("var e=N.R.boss;e.trans=0;e.hide=0;e.reflU=0;e.hp=5;N.G.hitE(e,9999);0");await A.wait_for_timeout(1500);print(sec,'fin host',await A.evaluate("!!N.R.won"),'invitado',await B.evaluate("!!N.R.won"));await b.close()
    finally:srv.terminate()
    print('ERRORES',len(errs),errs[:6])
asyncio.run(main())
