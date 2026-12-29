"""Perfil de CPU en partida llena: perfil.py URL zona minuto bugs [WxH] [DPR]  → funciones más caras (tiempo propio) y ms por cuadro"""
import asyncio,sys,json,os
from collections import defaultdict
from playwright.async_api import async_playwright
U,Z,M,NB=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);W,H=[int(x) for x in (sys.argv[5] if len(sys.argv)>5 else '440x797').split('x')];DS=float(sys.argv[6]) if len(sys.argv)>6 else 2
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=W<900,has_touch=True,device_scale_factor=DS);pg=await ctx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    async def ruta(r):
      u=r.request.url
      if '/arte/' in u:
        f='/home/claude/neonia/arte/'+u.split('/arte/')[1].split('?')[0]
        return await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
      return await (r.continue_() if u.startswith(('http://127','data:','blob:')) else r.abort())
    await pg.route('**/*',ruta);await pg.goto(U);await pg.wait_for_timeout(1200);await pg.click('#bt');await pg.wait_for_timeout(800)
    await pg.evaluate("(z)=>{N.S.seen.tut=1;if(N.NEWS)N.S.newsSeen=N.NEWS.ver;N.S.st.runs=14;N.busy=0;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1;N.S.story.frag[c.id]=1});document.querySelectorAll('.newsov').forEach(e=>e.remove());N.UI.startCount({stage:z,hero:'nova',risk:1,players:1,pacts:[]})}",Z)
    for _ in range(80):
      await pg.wait_for_timeout(250)
      if await pg.evaluate("()=>!!(N.R&&N.R.t>1&&N.scr==='game')"):break
    await pg.evaluate("""([m,nb])=>{var R=N.R,P=R.P;P.max=P.hp=1e6;R.t=m*60;R.miniCalled=R.bossCalled=1;R._llh=1;R.evAt=[];R.eliteAt=[];if(R.lot){R.lot.n=99;R.lot.pend=0}
      var ids=Object.keys(N.WEAP).filter(k=>!N.WEAP[k].hid);['boomerang','rayo','tacos','bajo','dron','maraca'].concat(ids).filter((v,i,a)=>N.WEAP[v]&&a.indexOf(v)===i).slice(0,6).forEach(function(id){if(!P.w.some(w=>w.id===id))P.w.push({id:id,lv:6,t:0,t0:R.t})});P.w=P.w.slice(0,6);P.w.forEach(w=>w.lv=6);
      N.levelUp=function(){R.choosing=false};window.__ll=setInterval(function(){R.bossCalled=1;P.xp=0;R.choosing=false;var o=document.querySelector('#ov .lotc,#ov .antx button,#ov .tgx button');if(o)o.click();var pl=N.G.pool(),q=0;while(R.E.length<nb&&q++<260)N.G.spawn(pl[q%pl.length]);R.E.forEach(function(e){if(e.hp<e.max*.5)e.hp=e.max})},300);
      window.__fr=[];var oR=N.render,oU=N.update,tu=0;N.update=function(){var a=performance.now(),r=oU.apply(this,arguments);tu=performance.now()-a;return r};N.render=function(){var a=performance.now(),r=oR.apply(this,arguments);__fr.push([tu,performance.now()-a]);return r}}""",[M,NB])
    await pg.wait_for_timeout(4000);c=await ctx.new_cdp_session(pg);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{'interval':400});await pg.evaluate("()=>{__fr.length=0}");await c.send('Profiler.start');await pg.wait_for_timeout(9000);r=await c.send('Profiler.stop');fr=await pg.evaluate("()=>[__fr.length,__fr.reduce((a,b)=>a+b[0],0)/__fr.length,__fr.reduce((a,b)=>a+b[1],0)/__fr.length,N.R.E.length,N.LW,N.LH]")
    P=r['profile'];N={n['id']:n for n in P['nodes']};self=defaultdict(float);dt=P['timeDeltas'];tot=0
    for s,d in zip(P['samples'],dt):
      n=N[s]['callFrame'];k=f"{n['functionName'] or '(anónima)'}:{n['lineNumber']+1}:{n['columnNumber']}";self[k]+=d;tot+=d
    print('cuadros',fr[0],'lógica ms',round(fr[1],2),'dibujo ms',round(fr[2],2),'bugs',fr[3],'vista',fr[4:],er[:2])
    for k,v in sorted(self.items(),key=lambda x:-x[1])[:34]:print(f'{v/tot*100:5.1f}%  {k}')
    json.dump({k:v/tot for k,v in self.items()},open('/tmp/perfil.json','w'));await b.close()
asyncio.run(main())
