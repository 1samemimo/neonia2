# Jefes amigos: pelea real con un bot que esquiva (sin inmortalidad) + costo por cuadro
import asyncio,sys,json
from playwright.async_api import async_playwright
OUT='/home/claude/work/jefes_amigos/'
BOT="""window.__c={u:0,r:0,n:0,mx:0};(function(){var u=N.update,r=N.render;N.update=function(d){var a=performance.now();u(d);__c.u+=performance.now()-a};N.render=function(t){var a=performance.now();r(t);var x=performance.now()-a;__c.r+=x;__c.n++;__c.mx=Math.max(__c.mx,x)};
var dir=1,tf=0;N.move=function(){var R=N.R;if(!R)return{x:0,y:0};var P=R.P,e=R.boss,c=R.arena||{x:P.x,y:P.y,r:170,ry:119},fx=0,fy=0,J=N.JAMIGOS;function rep(x,y,rad,k){var dx=P.x-x,dy=(P.y-y),d=Math.hypot(dx,dy)||1;if(d<rad){fx+=dx/d*k*(1-d/rad);fy+=dy/d*k*(1-d/rad)}}
 if(e){var dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;fx+=-dy/d*.7*dir;fy+=dx/d*.7*dir;var k=(d-90)/90;fx+=dx/d*k;fy+=dy/d*k}else{fx+=Math.cos(R.t)*.8;fy+=Math.sin(R.t)*.8}
 R.E.forEach(function(q){if(!q.dead&&!q.boss)rep(q.x,q.y,40,1.6)});R.EB.forEach(function(b){rep(b.x+b.vx*.25,b.y+12+b.vy*.25,26,2.4)});R.Z.forEach(function(z){if(!z.tele)return;if(z.k==='circle')rep(z.x,z.y,z.r+16,3.2);if(z.k==='band'&&P.y>z.y0-6&&P.y<z.y1+12)fy+=(P.y<(z.y0+z.y1)/2?-3:3);if(z.k==='line'){var s=-Math.sin(z.a)*(P.x-z.x)+Math.cos(z.a)*(P.y-z.y);if(Math.abs(s)<z.w){var g=s>=0?1:-1;fx+=-Math.sin(z.a)*3*g;fy+=Math.cos(z.a)*3*g}}});
 (R.HZ||[]).forEach(function(h){if(h.k==='tile'&&P.x>h.x&&P.x<h.x+h.w&&P.y>h.y&&P.y<h.y+h.h){var ax=P.x-h.x-h.w/2,ay=P.y-h.y-h.h/2;if(Math.abs(ax)>Math.abs(ay))fx+=ax>0?4:-4;else fy+=ay>0?4:-4}if(h.k==='pool'&&h.dmg)rep(h.x,h.y,h.r+12,3)});
 var q=Math.hypot((P.x-c.x)/c.r,(P.y-c.y)/c.ry);if(q>.82){fx+=(c.x-P.x)/c.r*3;fy+=(c.y-P.y)/c.ry*3;if(R.t-tf>1.5){dir*=-1;tf=R.t}}
 (J.H||[]).forEach(function(h){if(h.k==='ola'&&h.t<h.warn+h.d-.4){var L=h.t<h.warn+h.d*.5-.5?h.a:h.b,b=L[0];if(Math.hypot(L[1][0]-P.x,L[1][1]-P.y)<Math.hypot(b[0]-P.x,b[1]-P.y))b=L[1];if(Math.hypot(b[0]-P.x,b[1]-P.y)>12){fx+=(b[0]-P.x)/12;fy+=(b[1]-P.y)/12}else{fx*=.4;fy*=.4}}if(h.k==='pista'&&h.t<h.warn+h.run*h.laps){var qq=Math.hypot((P.x-h.x)/h.r,(P.y-h.y)/h.ry)||.01,w=(h.safe+.5)*h.w,g=w>qq?1:-1;if(Math.abs(w-qq)>.05){fx+=(P.x-h.x)/h.r/qq*g*5;fy+=(P.y-h.y)/h.ry/qq*g*5}}});if(J.clip){fx+=(J.clip.x-P.x)/20;fy+=(J.clip.y-P.y)/20}if(e&&e.bid==='saul'&&J.heat>70&&J.cen.length){var b=J.cen[0];J.cen.forEach(function(z){if(Math.hypot(z.x-P.x,z.y-P.y)<Math.hypot(b.x-P.x,b.y-P.y))b=z});fx=(b.x-P.x)/10;fy=(b.y-P.y)/10}
 var l=Math.hypot(fx,fy);return l>.15?{x:fx/Math.max(1,l),y:fy/Math.max(1,l)}:{x:0,y:0}};})();0"""
async def run(p,sec,risk,errs):
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
    pg.on('pageerror',lambda e: errs.append(sec+' PE '+str(e)[:300]));pg.on('console',lambda m: errs.append(sec+' CE '+m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
    await pg.route('**/*', lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
    await pg.goto('file:///home/claude/work/jefes_amigos/neonia2_priv.html');await pg.wait_for_timeout(600);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("N.S.seen.tut=1;N.S.newsSeen=N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.LOT.auto=1;N.busy=0;N.go('menu');0");await pg.wait_for_timeout(400)
    idx=await pg.evaluate("N.STAGES.findIndex(function(s){return s.secret==='%s'||s.id==='%s'})"%(sec,sec))
    await pg.evaluate(BOT);await pg.evaluate("N.R=null;N.debug.show('game');N.startRun({stage:%d,hero:'nova',risk:%d,players:1});N.levelUp=function(ch){N.applyChoice(ch[0])};N.chestOpen=function(){N.R.choosing=false};N.R.t=(N.R.S.bossAt||600)-5;for(var i=0;i<11;i++){N.R.P.lv++;N.applyChoice(N.choices()[0])}window.__log=[];N.dbgDmg={};0"%(idx,risk))
    log=[]
    for i in range(22):
        await pg.wait_for_timeout(5000)
        s=json.loads(await pg.evaluate("JSON.stringify((function(){var R=N.R,e=R&&R.boss;return R?{t:Math.round(R.t),hp:Math.round(R.P.hp),b:e?Math.round(e.hp/e.max*100):-1,ph:e?e.ph:0,over:!!R.over,won:!!R.won,E:R.E.length,EB:R.EB.length}:{over:1}})())"))
        log.append((s.get('t'),s.get('hp'),s.get('b'),s.get('ph'),s.get('E'),s.get('EB')))
        if i==7:await pg.screenshot(path=OUT+'bot_%s.png'%sec)
        if s.get('over') or s.get('won'):log.append('GANO' if s.get('won') else 'CAYO');break
    c=json.loads(await pg.evaluate("JSON.stringify(__c)"));print(sec,'riesgo',risk,'update %.2f ms render %.2f ms max %.1f cuadros %d'%(c['u']/max(1,c['n']),c['r']/max(1,c['n']),c['mx'],c['n']));print('  t,vida,jefe%,fase,E,EB:',log);print('  daño por fuente:',await pg.evaluate('JSON.stringify(N.dbgDmg)'),'nivel',await pg.evaluate('N.R.P.lv'));await b.close()
async def main():
    errs=[]
    async with async_playwright() as p:
        for sec in sys.argv[2:]:await run(p,sec,int(sys.argv[1]),errs)
    print('ERRORES',len(errs),errs[:5])
asyncio.run(main())
