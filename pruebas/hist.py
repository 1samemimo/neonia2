"""Historias: juega capítulos con un bot invencible. uso: hist.py URL ancho alto tag "nova:0,xolo:0" [fotos]"""
import asyncio,sys,time
from playwright.async_api import async_playwright
U=sys.argv[1];W=int(sys.argv[2]);H=int(sys.argv[3]);T=sys.argv[4];Q=sys.argv[5].split(',');FO=len(sys.argv)>6;O='/home/claude/tests/'
BOT="""()=>{var R=N.R,H=R&&R.his;if(!H||H.st!=='juego'||R.paused)return null;var P=R.P,m=H.m,b=null;P.hp=P.max;if(m.k==='carrera')b=H.pts[H.n];else if(m.k==='cuida')b=H.ob;else if(m.k==='escolta')b=H.es;else if(m.k==='caza'){if(H.gr){b=H.gr;N.G.hitE(H.gr,H.gr.max*.03,0,0)}}else b=H.pts.filter(p=>!p.on)[0];
 if(b){var d=Math.hypot(b.x-P.x,b.y-P.y),s=Math.min(d,m.k==='cuida'||m.k==='escolta'?20:26);if(d>3){P.x+=(b.x-P.x)/d*s;P.y+=(b.y-P.y)/d*s}}if(m.k==='aguanta')H.tl=Math.min(H.tl,H.tl-.5);if(m.k==='cuida'){H.tl-=.4;H.ob.hp=Math.max(H.ob.hp,60)}if(m.k==='escolta')H.es.v=6;return [H.n,+(H.tl||0).toFixed(1),+R.t.toFixed(0)]}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':W,'height':H},has_touch=W<700,is_mobile=W<700);p=await c.new_page();er=[]
    p.on('pageerror',lambda e:er.append(str(e)[:300]));p.on('console',lambda m:er.append('C '+m.text[:240]) if m.type in('error','warning') else None)
    await p.goto(U);await p.wait_for_timeout(1500)
    await p.evaluate("()=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.nuevo=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};N.go('menu')}")
    await p.wait_for_timeout(2500)
    if FO:
      await p.screenshot(path=O+f'hi_{T}_menu.png');await p.evaluate("()=>{N.S.his={nova:1};N.go('historias')}");await p.wait_for_timeout(3000);await p.screenshot(path=O+f'hi_{T}_sel.png')
    for q in Q:
      h,k=q.split(':');t0=time.time();await p.evaluate("([h,c])=>{N.S.his=N.S.his||{};N.S.his[h]=c;N.HISTORIAS.juega(h,c)}",[h,int(k)])
      try:await p.wait_for_selector('.hisE .hd.on',timeout=60000)
      except Exception:print(q,'NO ABRE',await p.evaluate("[N.scr,!!N.R,N.HISTORIAS.err]"));await p.screenshot(path=O+'hi_mal.png');continue
      n=0
      while await p.evaluate("!!document.querySelector('.hisE')"):
        await p.wait_for_timeout(900 if FO else 250)
        if FO and n<9 and n%2==1:await p.screenshot(path=O+f'hi_{T}_{h}{k}_e{n}.png')
        await p.mouse.click(W/2,H/3);n+=1
        if n>60:break
      await p.wait_for_timeout(500);j=0;last=None;f=0
      while time.time()-t0<230:
        z=await p.evaluate(BOT);j+=1
        if z:last=z
        if FO and z and j in(12,40,80):await p.screenshot(path=O+f'hi_{T}_{h}{k}_j{f}.png');f+=1
        if await p.evaluate("!!document.querySelector('.hisE .hd.on')||!!document.querySelector('.hisR')"):break
        await p.wait_for_timeout(100)
      if FO:await p.wait_for_timeout(700);await p.screenshot(path=O+f'hi_{T}_{h}{k}_f.png')
      n=0
      while await p.evaluate("!!document.querySelector('.hisE')") and n<60:
        await p.wait_for_timeout(200);await p.mouse.click(W/2,H/3);n+=1
      try:await p.wait_for_selector('.hisR',timeout=9000)
      except Exception:pass
      if FO:await p.wait_for_timeout(900);await p.screenshot(path=O+f'hi_{T}_{h}{k}_r.png')
      print(q,await p.evaluate("(h)=>[(document.querySelector('.hisR h2')||{}).textContent,(document.querySelector('.hisR .sub')||{}).textContent,N.S.his[h],N.HISTORIAS.err]",h),last,round(time.time()-t0),flush=True)
      await p.evaluate("()=>{document.getElementById('ov').innerHTML='';N.R=null;N.go('historias')}");await p.wait_for_timeout(1500)
    print('err',er[:8]);await b.close()
asyncio.run(main())
