"""Fotos reales de cada mundo: busca los encuadres con más cosas y las toma del lienzo nativo, sin marcador ni héroe.
   python3 -P fotos.py URL carpeta [mundos] [n]"""
import asyncio,sys,base64,os
from playwright.async_api import async_playwright
U=sys.argv[1];O=sys.argv[2];ST=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else range(15);N=int(sys.argv[4]) if len(sys.argv)>4 else 3
os.makedirs(O,exist_ok=True)
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        for st in ST:
            p=await b.new_page(viewport={'width':1280,'height':720});await p.goto(U);await p.wait_for_timeout(900)
            await p.evaluate("(st)=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.levelUp=function(ch){N.applyChoice(ch[0])};N.debug.startCount({stage:st,hero:'nova',risk:4,players:1})}",st)
            await p.wait_for_timeout(6500)
            if len(sys.argv)>5 and ':' in sys.argv[5]:
                q={int(z.split(':')[0]):[[1]+[float(v) for v in t.split(',')] for t in z.split(':')[1].split('/')] for z in sys.argv[5].split(';')}.get(st)
                await p.evaluate('(q)=>{var m=N.R.map;window.__PT=q.map(z=>z[1]<0?[1,m.start.x,m.start.y+z[2]]:z)}',q)
            elif len(sys.argv)>5: await p.evaluate("window.__TALL=1")
            L=await p.evaluate("""(n)=>{var R=N.R,m=R.map,W=300,H=169,c=[],L=(m.objs||m.O||[]).concat([]);R.sinBugs=1;R.P.hp=R.P.max=99999;
              if(!L.length&&m.visible)L=m.visible(0,0,m.W,m.H);
              for(var y=0;y+H<=m.H;y+=28)for(var x=0;x+W<=m.W;x+=36){var s=0,k={};L.forEach(function(o){if(!o.img)return;var w=o.img.width,h=o.img.height,ix=Math.max(0,Math.min(x+W,o.x+w)-Math.max(x,o.x)),iy=Math.max(0,Math.min(y+H,o.y+h)-Math.max(y,o.y)),a=ix*iy;if(!a)return;var f=a/(w*h);if(f<.5)s-=20;s+=Math.sqrt(w*h)*f/(1+(k[w+'x'+h]||0));k[w+'x'+h]=(k[w+'x'+h]||0)+1});(m.lights||[]).forEach(function(l){if(l[0]>x&&l[0]<x+W&&l[1]>y&&l[1]<y+H)s+=9});c.push([s,x+W/2,y+H/2])}
              c.sort((a,b)=>b[0]-a[0]);var r=[];if(window.__PT)return window.__PT;if(window.__TALL){(m.tall||[]).filter(o=>o&&o.img&&!o.fly).map(o=>[o.img.width*o.img.height+(o.img.vivo||o.img.cuadros?9000:0),o.x+o.img.width/2,o.base-Math.min(o.img.height*.5,70)]).sort((a,b)=>b[0]-a[0]).forEach(q=>{if(r.length<n&&r.every(z=>Math.hypot(z[1]-q[1],z[2]-q[2])>180))r.push(q)});return r}c.forEach(q=>{if(r.length<n&&r.every(z=>Math.hypot(z[1]-q[1],z[2]-q[2])>210))r.push(q)});return r}""",N)
            for i,q in enumerate(L):
                d=await p.evaluate("""async(q)=>{var R=N.R,o=N.heroTop;R.E.length=0;R.G.length=0;window.__pin=q;if(!window.__pk){window.__pk=1;var u=N.render;N.render=function(){if(window.__pin){R.cam.x=Math.round(__pin[1]-N.g.canvas.width/2);R.cam.y=Math.round(__pin[2]-N.g.canvas.height/2);R.P.x=__pin[1];R.P.y=__pin[2]+400}return u.apply(this,arguments)}}
                  for(var k=0;k<50;k++){R.E.length=0;await new Promise(r=>requestAnimationFrame(r))}R.paused=true;await new Promise(r=>setTimeout(r,120));var c=N.g.canvas,o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);R.paused=false;return o.toDataURL()}""",q)
                open(f'{O}/{st:02d}_{i}.png','wb').write(base64.b64decode(d.split(',')[1]))
            print(st,[(round(q[0]),q[1],q[2]) for q in L]);await p.close()
        await b.close()
asyncio.run(main())
