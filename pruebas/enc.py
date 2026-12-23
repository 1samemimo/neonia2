import asyncio,sys
from playwright.async_api import async_playwright
O='/home/claude/tests/'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);p=await c.new_page();er=[]
    p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:200]) if m.type=='error' or (m.type=='warning' and 'Canvas2D' not in m.text and 'GL' not in m.text and 'Audio' not in m.text) else None)
    await p.goto(sys.argv[1]);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.story={pre:{cine:1},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2500);await p.evaluate("()=>{setInterval(()=>{var c=document.querySelector('.lotx button:not([disabled]),.chestov .nav');if(c)c.click();if(N.R&&N.R.P)N.R.P.hp=N.R.P.max},200);N.debug.startCount({stage:0,hero:'nova',risk:1,players:1})}")
    await p.wait_for_timeout(9000);sh=0
    for id in sys.argv[2].split(','):
      await p.evaluate("(id)=>{var R=N.R;R.enc=null;R.encT=[R.t];R.t=Math.max(R.t,60);R.encT=[R.t];R.ev=null;R.bigT=-99;var L=N.ENCARGOS.L,q=L.filter(z=>z.id===id)[0];window.__L=L.slice();L.length=0;L.push(q);N.S.enc={v:{},n:0};R.encU=''}",id)
      ok=0
      for i in range(200):
        await p.wait_for_timeout(120);z=await p.evaluate("()=>{var R=N.R,E=R.enc;R.t=Math.min(R.t,200);if(!E)return null;var P=R.P,b=E.st===0?E:E.pts.filter(p=>!p.on)[0];if(b&&E.st<2){var d=Math.hypot(b.x-P.x,b.y-P.y),s=Math.min(d,14);if(d>3){P.x+=(b.x-P.x)/d*s;P.y+=(b.y-P.y)/d*s}}return[E.q.id,E.st,E.n,+(E.tl||0).toFixed(0)]}")
        if z and sh<8 and (z[1]==0 and i==4 or z[1]==1 and i%30==0):await p.screenshot(path=O+f'en{sh}.png');sh+=1
        if z and z[1]==2:
          ok=1;await p.wait_for_timeout(700)
          if sh<10:await p.screenshot(path=O+f'en{sh}.png');sh+=1
          break
      print(id,'cumplido' if ok else 'NO',z,await p.evaluate("()=>{var R=N.R;return[R.t,R.choosing,R.paused,!!R.boss,R.mini&&!R.mini.dead,R.ev&&R.ev.k,R.encT,!!document.querySelector('#ov .chestov')]}"),await p.evaluate("N.ENCARGOS.err"),flush=True);await p.evaluate("()=>{var L=N.ENCARGOS.L;L.length=0;window.__L.forEach(q=>L.push(q));N.R.enc=null}")
    print(er[:5],sh);await b.close()
asyncio.run(main())
