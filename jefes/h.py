# utilidades comunes de prueba
import asyncio, sys, json, base64
from playwright.async_api import async_playwright
OUT='/home/claude/work/jefes2/'
BOOT="""
window.T={viol:{},maxEB:0,maxM:0,maxHZ:0,ms:0,msMax:0,n:0};
N.S.seen=N.S.seen||{};N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;if(N.LOT)N.LOT.auto=1;N.busy=0;
N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});
N.levelUp=function(ch){try{N.applyChoice(ch[0])}catch(e){}};N.PT.god=1;
T.real=N.update;T.rr=N.render;T.a=0;T.auto=true;N.update=function(dt){if(T.auto)return T.real.apply(this,arguments)};
T.mv=N.move;N.move=function(){if(T.still)return{x:0,y:0};if(T.auto)return T.mv();T.a+=.03;return{x:Math.cos(T.a),y:Math.sin(T.a*1.3)}};
T.start=function(si){T.auto=false;N.R=null;N.debug.show('game');N.startRun({stage:si,hero:T.hero||'nova',risk:T.risk==null?1:T.risk,players:1});N.R.storyHold=0;N.R.P.hp=N.R.P.max=9999;return N.R.S.id};
T.check=function(){var R=N.R,b=R&&R.boss;if(!b||b.dead||!N.J2.B[b.bid])return;var own=N.J2.OWN[b.bid],m=0;R.E.forEach(function(e){if(e.dead||e===b)return;m++;if(own.indexOf(e.t)<0||e.mini||e.elite){var k=b.bid+'<-'+(e.mini?'mini:'+e.bid:e.elite?'elite:'+e.elite:e.t);T.viol[k]=(T.viol[k]||0)+1}});T.maxM=Math.max(T.maxM,m);T.maxEB=Math.max(T.maxEB,R.EB.length);T.maxHZ=Math.max(T.maxHZ,N.J2.H.length)};
T.step=function(s,f){var n=Math.round(s*60);for(var i=0;i<n;i++){var R=N.R;if(!R)return;if(R.choosing)R.choosing=0;if(R.paused)R.paused=false;R.chestQ=[];var t0=performance.now();T.real.call(N,1/60);var d=performance.now()-t0;T.ms+=d;T.n++;T.msMax=Math.max(T.msMax,d);T.check();if(f&&f(i)===1)return i/60}};
T.clock=0;T.shot=function(){N.R.E.forEach(function(e){e.spT=0;e.fl=0});N.R.flash=0;N.render(N.R.t);var c=document.createElement('canvas');c.width=N.LW;c.height=N.LH;c.getContext('2d').drawImage(N.lo,0,0);return c};
0"""
async def page(p,w=390,h=844,errs=None,mobile=True):
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mobile,has_touch=mobile,device_scale_factor=2 if mobile else 1);pg=await ctx.new_page()
    pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)[:400]));pg.on('console',lambda m: errs.append('CONSOLE '+m.text[:500]) if m.type in('error','warning') and 'ERR_FAILED' not in m.text else None)
    await pg.route('**/*',lambda r: r.abort() if 'jsdelivr' in r.request.url else r.continue_())
    await pg.goto('file:///mnt/user-data/outputs/neonia2.html');await pg.wait_for_timeout(700);await pg.click('#bt');await pg.wait_for_timeout(900)
    await pg.evaluate(BOOT);return b,pg
