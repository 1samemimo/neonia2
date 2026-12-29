"""Qué se pinta por cuadro: capas.py URL zona minuto bugs → llamadas a drawImage/fillRect por lugar del código, con área en pantallas completas"""
import asyncio,sys,json,os
from playwright.async_api import async_playwright
U,Z,M,NB=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);DS=float(sys.argv[5]) if len(sys.argv)>5 else 3
src=open('/home/claude/work/menu/perfil.py').read();a=src.index('await pg.evaluate("""([m,nb])=>');b=src.index('""",[M,NB])',a);INI=src[a+len('await pg.evaluate("""'):b]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':440,'height':797},is_mobile=True,has_touch=True,device_scale_factor=DS);pg=await ctx.new_page()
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
    await pg.evaluate(INI,[M,NB]);await pg.wait_for_timeout(5000)
    r=await pg.evaluate("""()=>{var P=CanvasRenderingContext2D.prototype,o={},X={},on=0;['drawImage','fillRect','fill','clearRect','getImageData','putImageData','createRadialGradient','createLinearGradient'].forEach(function(m){o[m]=P[m];P[m]=function(){if(on){var a=0,A=arguments,t;try{t=this.getTransform();var k=Math.abs(t.a*t.d-t.b*t.c);if(m==='drawImage')a=(A.length>=9?A[7]*A[8]:A.length>=5?A[3]*A[4]:A[0].width*A[0].height)*k;else if(m==='fillRect'||m==='clearRect')a=A[2]*A[3]*k}catch(e){}var s=(new Error().stack||'').split('\\n').slice(2,5).map(function(l){l=l.trim().replace(/^at /,'');var f=/^(\\S+)/.exec(l),n=/:(\\d+):\\d+\\)?$/.exec(l);return(f&&f[1].indexOf('http')<0?f[1]:'·')+':'+(n?n[1]:'')}).join(' < ');var c=this.canvas,q=X[m+' '+s]||(X[m+' '+s]=[0,0,c.width+'x'+c.height]);q[0]++;q[1]+=Math.abs(a)}return o[m].apply(this,arguments)}});
      var W=0;return new Promise(function(ok){var n=0,oR=N.render;N.render=function(){on=1;n++;var r=oR.apply(this,arguments);on=0;if(n>=3){N.render=oR;Object.keys(o).forEach(function(m){P[m]=o[m]});ok({X:X,n:n,LW:N.LW,LH:N.LH,c:[document.querySelector('canvas').width,document.querySelector('canvas').height]})}return r}})}""")
    S=r['LW']*r['LH'];X=r['X'];n=r['n'];T={}
    for k,v in X.items():m=k.split(' ')[0];t=T.setdefault(m,[0,0]);t[0]+=v[0]/n;t[1]+=v[1]/n/S
    print('vista',r['LW'],r['LH'],'lienzo',r['c'],'por cuadro:',{k:(round(v[0]),round(v[1],2)) for k,v in T.items()})
    for k,v in sorted(X.items(),key=lambda x:-x[1][1])[:26]:print(f"{v[1]/n/S:6.2f} pant · {v[0]/n:6.1f}× · {v[2]:>10} · {k[:150]}")
    print('--- más llamadas')
    for k,v in sorted(X.items(),key=lambda x:-x[1][0])[:14]:print(f"{v[0]/n:6.1f}× · {v[1]/n/S:5.2f} pant · {k[:150]}")
    await b.close()
asyncio.run(main())
