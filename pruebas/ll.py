"""la llamada en cada zona: foto a tamaño real y un robot que la completa. python3 -P ll.py URL out zonas(ids,coma) [sinrobot]"""
import asyncio,sys,json
from playwright.async_api import async_playwright
U,OUT,ZS=sys.argv[1],sys.argv[2],sys.argv[3].split(',');SR='sinrobot' in sys.argv
BOT="""()=>{var R=N.R,E=R&&R.ll;if(!R)return;R.P.hp=R.P.max;R.P.inv=2;if(!E||E.st!==1)return;var K=N.LLAMADA.K,k=E.k,P=R.P,x=E.ex;window.__b=(window.__b||0)+1;var go=(a,b)=>{P.x=a;P.y=b};
 if(k==='rompe'||k==='patos'){E.pts.forEach(p=>{if(p.e&&!p.e.dead&&!p.on)N.G.hitE(p.e,60,0,0,'#fff')});var q=E.pts.find(p=>!p.on);if(q)go(q.x+70,q.y+30);return}
 if(k==='reto'){if(E.e){N.G.hitE(E.e,60,0,0,'#fff');go(E.e.x+70,E.e.y)}return}
 if(k==='orden'){var q=E.pts.find(p=>p.a===E.n+1);if(q){if(window.__b%6<2)go(q.x,q.y+4);else go(q.x+50,q.y+30)}return}
 if(k==='elige'){if(x.f===1){var q=E.pts.find(p=>p.a===1);if(q)go(q.x,q.y)}return}
 if(k==='memoria'){if(x.f===1&&window.__b%8<3){var q=E.pts[+x.s[x.i]];if(q)go(q.x,q.y)}else go(x.x,x.y);return}
 if(k==='gol'){if(!(x.f>0)&&E.pts[0]){var a=Math.atan2(E.pts[0].y-x.y,E.pts[0].x-x.x);if(window.__b%8<2)go(x.x-Math.cos(a)*12,x.y-Math.sin(a)*12);else go(x.x-Math.cos(a)*60,x.y-Math.sin(a)*60)}return}
 if(k==='traga'){var q=E.pts[0];go(q.x+60,q.y+20);N.G.spawn('bitito',q.x,q.y,{force:1});return}
 if(k==='fusible'){var q=E.pts.find(p=>!p.on);if(q){if(K.fusible.verde(E,q))go(q.x,q.y+4);else go(q.x+60,q.y+30)}return}
 var L=K[k].meta(E);if(L&&L[0])go(L[0].x,L[0].y)}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for zi in ZS:
      c=await b.new_context(viewport={'width':393,'height':740},device_scale_factor=2,has_touch=True,is_mobile=True);await c.add_init_script("window.__CINEJ=0");p=await c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append(m.text[:300]) if m.type=='warning' and 'GPU' not in m.text and 'Canvas2D' not in m.text else None)
      await p.goto(U);await p.wait_for_timeout(1500)
      await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1,ll:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.go('menu')}");await p.wait_for_timeout(1500)
      await p.evaluate("""(z)=>{N.levelUp=function(ch){N.applyChoice(ch[0])};window.__iv=setInterval(()=>{document.querySelectorAll('button').forEach(b=>{if(/Saltar/.test(b.textContent)&&b.offsetParent)b.click()});var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();var R=N.R;if(R&&R.P)R.P.hp=R.P.max},150);var i=N.STAGES.findIndex(s=>s.id===z);N.debug.startCount({stage:i,hero:'nova',risk:1,players:1})}""",zi)
      await p.wait_for_timeout(5200)
      await p.evaluate("""()=>{var R=N.R;['estrella','chancla'].forEach(id=>{if(N.WEAP[id]&&!R.P.w.some(w=>w.id===id))R.P.w.push({id:id,lv:4,cd:0,ev:0})});R.miniCalled=1;R.mini=null;R.evAt=[];R.eliteAt=[];R.t=(R.S.bossAt||600)-124;R._ll0=1;window.__km=setInterval(()=>{var R=N.R;if(R&&R.mini&&!R.ll){R.mini.dead=1;R.mini=null}if(R&&R.ll)clearInterval(window.__km)},60)}""")
      await p.wait_for_timeout(3200)
      for _ in range(16):
        n=await p.evaluate("()=>{var c=[...document.querySelectorAll('.lotx button, .lotx .lc, .lotov button')];c.forEach(b=>b.click());return document.querySelectorAll('.lotx').length}")
        if not n and _>1:break
        await p.wait_for_timeout(700)
      await p.wait_for_timeout(2500)
      st=await p.evaluate("1&&N.R.ll&&{k:N.R.ll.k,n:N.R.ll.pts.length,q:N.R.ll.q.n}")
      # foto cerca de la primera cosa
      await p.evaluate("()=>{var R=N.R;R.choosing=false;R.paused=false;for(var j=0;j<12;j++)N.update(1/30);R.paused=false;var E=N.R&&N.R.ll;if(!E)return;var L=N.LLAMADA.K[E.k].meta(E),q=(L&&L[0])||E.pts[0]||(E.ex.x&&E.ex);if(q){N.R.P.x=q.x+54;N.R.P.y=q.y+34}for(j=0;j<50;j++){R.choosing=false;R.paused=false;R.P.hp=R.P.max;N.update(1/30)}window.__fo=R.t}")
      await p.wait_for_timeout(1300);await p.screenshot(path=f'{OUT}_{zi}.png')
      r=None
      if not SR:
        r=await p.evaluate("""(f)=>{var bot=eval('('+f+')'),R=N.R,i,E,t0=R.t,win=0,bt=0;for(i=0;i<4200;i++){if(i%3===0)bot();R.choosing=false;R.paused=false;try{N.update(1/30)}catch(e){return['EXC',String(e.stack).slice(0,300)]}E=R.ll;if(E&&!window.__i0)window.__i0=+(R.t-t0).toFixed(1);if(!E&&i<3000)window.__w=[R.mini&&!R.mini.dead&&(R.mini.bid||R.mini.t),R.ev&&R.ev.k,R.enc&&R.enc.st,+R.t.toFixed(0)];if(E&&E.st===2&&!win)win=+(R.t-t0).toFixed(1);if(R.boss){bt=R.boss;break}if(N.LLAMADA.err)break}return[window.__i0,window.__w,+t0.toFixed(0),'gano en',win,'jefe a',+R.t.toFixed(0),bt?[bt.bid,+(bt.hp/bt.max).toFixed(2)]:null,E?[E.k,E.n]:null,N.LLAMADA.err]}""",BOT)
      print(zi,st,r,er[:3],flush=True);await c.close()
    await b.close()
asyncio.run(main())
