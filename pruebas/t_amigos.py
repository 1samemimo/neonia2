# Jefes amigos: corre cada ataque de cada fase, toma captura y anota errores, tipos de enemigos y balas
import asyncio,sys,json
from playwright.async_api import async_playwright
from PIL import Image
OUT='/home/claude/work/jefes_amigos/'
SEC=sys.argv[1];BID={'bb':'badbuncio','mia':'mia','saul':'saul'}[SEC]
W={'rehilete':1.9,'arrancon':.8,'jalar':1.75,'tanques':2.4,'tecnicos':2.6,'potras':1.2,'siestita':1.6,'granpremio':1.2,'grafica':1.0,'turbinas':3.2,'nop':.9,'derrape':.8,'chatvivo':1.9,'corazones':1.6,'garabatos':1.3,'votacion':2.0,'encuesta':1.4,'mimir':2.2,'raid':2.6,'ban':.9,'abanico':1,'emotes':.8,'ola':2.6,'panuchos':1.2,'jarana':1.3,'aluxes':1.6,'iguanas':1.9,'marquesiteros':2.6,'piedrota':1.1,'cochinita':1.1,'kukulcan':2.2,'bomba':1.6,'henequen':.6,'habaneritos':1.4}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e: errs.append('PE '+str(e)[:300]));pg.on('console',lambda m: errs.append('CE '+m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
        await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
        await pg.goto('file:///home/claude/work/jefes_amigos/neonia2_priv.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
        await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.busy=0;N.go('menu');0");await pg.wait_for_timeout(400)
        idx=await pg.evaluate("N.STAGES.findIndex(function(s){return s.secret==='%s'})"%SEC)
        await pg.evaluate("""N.PT.god=1;N.R=null;N.debug.show('game');N.startRun({stage:%d,hero:'nova',risk:1,players:1});N.R.t=(N.R.S.bossAt||600)-6;N.levelUp=function(ch){N.applyChoice(ch[0])};
          window.__T={};window.__EB=0;window.__E=0;setInterval(function(){var R=N.R;if(!R)return;R.E.forEach(function(e){if(!e.dead)__T[e.boss?'JEFE:'+e.bid:e.t]=(__T[e.boss?'JEFE:'+e.bid:e.t]||0)+1});__EB=Math.max(__EB,R.EB.length);__E=Math.max(__E,R.E.length)},80);0"""%idx)
        await pg.wait_for_timeout(12500);await pg.screenshot(path=OUT+'v2_%s_intro.png'%SEC)
        shots=[OUT+'v2_%s_intro.png'%SEC]
        for ph in (1,2,3):
            if ph>1:
                await pg.evaluate("var e=N.R.boss;e.hp=e.max*%s;e.trans=0;e.tired=0;e.pt=0;0"%[0,0,.6,.3][ph]);await pg.wait_for_timeout(3600)
                f=OUT+'v2_%s_fase%d.png'%(SEC,ph);await pg.screenshot(path=f);shots.append(f)
            lst=await pg.evaluate("N.BOSS.D['%s'].ph[%d].map(function(q){return typeof q==='string'?q:q.n})"%(BID,ph-1))
            for k,n in enumerate(lst):
                r=await pg.evaluate("""(function(){var R=N.R,e=R.boss;if(!e)return 'sin jefe';R.choosing=false;R.paused=false;e.q=[];e.act=null;e.dash=0;e.tired=0;e.trans=0;e.jNap=0;e.jNl=0;e.reflU=0;e.hide=0;e.st='';e.hp=Math.max(e.hp,e.max*%s);R.EB.length=0;R.Z=R.Z.filter(function(z){return!z.tele});R.HZ=[];N.JAMIGOS.vote=null;N.JAMIGOS.red=Math.min(60,N.JAMIGOS.red);R.E.forEach(function(q){if(!q.boss)q.dead=1});var c=R.arena;if(c){R.P.x=c.x+40;R.P.y=c.y+46;e.x=c.x-46;e.y=c.y-8}
                  var sp=N.BOSS.D['%s'].ph[%d][%d];var r=N.BOSS.run(e,sp,e.ph);e.pt=30;return JSON.stringify([e.ph,r&&r.t])})()"""%([0,.9,.62,.3][ph],BID,ph-1,k))
                w=W.get(n.replace('s_',''),1.4);await pg.wait_for_timeout(int(w*1000));f=OUT+'v2_%s_%d%02d_%s.png'%(SEC,ph,k,n);await pg.screenshot(path=f);shots.append(f)
                await pg.wait_for_timeout(2400)
        # final: último aliento, derrota
        await pg.evaluate("var e=N.R.boss;e.q=[];e.pt=1;e.tired=0;e.hp=e.max*.1;0");await pg.wait_for_timeout(5200);f=OUT+'v2_%s_aliento.png'%SEC;await pg.screenshot(path=f);shots.append(f)
        print('pre-win',await pg.evaluate("JSON.stringify({tipos:__T,maxBalas:__EB,maxE:__E})"))
        await pg.evaluate("var e=N.R.boss;e.trans=0;e.hide=0;e.reflU=0;N.R.boss.hp=1;N.G.hitE(e,99999);0");await pg.wait_for_timeout(1300);f=OUT+'v2_%s_win.png'%SEC;await pg.screenshot(path=f);shots.append(f)
        print('won',await pg.evaluate("JSON.stringify({won:N.R&&N.R.won})"));print('ERRORES',len(errs),errs[:6]);await b.close()
        ims=[Image.open(f).convert('RGB').resize((390,844)) for f in shots];cols=7
        for pgi in range(0,len(ims),14):
            part=ims[pgi:pgi+14];S=Image.new('RGB',(390*cols,844*((len(part)+cols-1)//cols)))
            for i,im in enumerate(part):S.paste(im,((i%cols)*390,(i//cols)*844))
            S.save(OUT+'hoja_%s_%d.png'%(SEC,pgi//14))
        print([s.split('/')[-1] for s in shots])
asyncio.run(main())
