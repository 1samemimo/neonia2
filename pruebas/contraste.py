"""¿Se distingue cada bug del piso? Pinta el mismo cuadro con y sin el bug (ya con la luz puesta) y mide la diferencia de color en su silueta.
   python3 -P contraste.py URL [mundos]"""
import asyncio,sys,json
from playwright.async_api import async_playwright
U=sys.argv[1];ST=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else range(15)
JS="""async()=>{var R=N.R,P=R.P,S=R.S,g=N.g,c=g.canvas,out=[],T=(S.base||[]).concat(S.ex||[]).filter((x,i,a)=>typeof x==='string'&&a.indexOf(x)===i);
 R.sinBugs=1;R.P.hp=R.P.max=99999;R.Z&&(R.Z.length=0);
 var fr=()=>{N.render(1000);return g.getImageData(0,0,c.width,c.height).data};
 R.E.length=0;R.G.length=0;R.B&&(R.B.length=0);R.pt&&(R.pt.length=0);await new Promise(r=>setTimeout(r,300));R.paused=true;await new Promise(r=>setTimeout(r,150));
 for(var t of T){var L=[],pos=[[-70,-60],[70,-60],[-75,50],[75,55],[0,-95],[0,90]];pos.forEach(p=>{var e=N.G.spawn(t,P.x+p[0],P.y+p[1],{force:1});if(e){e.trans=0;e.born=0;e.sp=0;e.vx=e.vy=0;e.mod=null;L.push(e)}});if(!L.length)continue;
  for(var k=0;k<3;k++)N.render(1000);var A=new Uint8ClampedArray(fr());var keep=R.E.slice();R.E.length=0;var B=new Uint8ClampedArray(fr());var cm=N.MOT?N.MOT.cam(R):[Math.round(R.cam.x),Math.round(R.cam.y)];
  L.forEach(e=>{var w=(e._w||30),h=(e._sh||34),x0=Math.round(e.x-cm[0]-w/2),y0=Math.round(e.y-cm[1]-h),n=0,d=0,la=0,lb=0;for(var y=Math.max(0,y0);y<Math.min(c.height,y0+h);y++)for(var x=Math.max(0,x0);x<Math.min(c.width,x0+w);x++){var i=(y*c.width+x)*4,dr=A[i]-B[i],dg=A[i+1]-B[i+1],db=A[i+2]-B[i+2],q=Math.sqrt(dr*dr*.35+dg*dg*.5+db*db*.15);if(q>4){n++;d+=q;la+=A[i]*.3+A[i+1]*.59+A[i+2]*.11;lb+=B[i]*.3+B[i+1]*.59+B[i+2]*.11}}if(n>40)out.push([t,d/n,la/n,lb/n,n])});R.E.length=0}
 R.paused=false;return out}"""
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();allr={}
        for st in ST:
            p=await b.new_page(viewport={'width':390,'height':780});await p.goto(U);await p.wait_for_timeout(900)
            await p.evaluate("(st)=>{document.querySelector('#bt').click();N.S.seen={tut:1};N.S.newsSeen=N.NOV||'x';N.S.st.runs=20;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(c=>N.S.story.pre[c.id]=1);N.debug.startCount({stage:st,hero:'nova',risk:4,players:1})}",st)
            await p.wait_for_timeout(6000)
            r=await p.evaluate(JS);d={}
            for t,q,la,lb,n in r:d.setdefault(t,[]).append((q,la,lb))
            L=sorted((round(sum(x[0] for x in v)/len(v)),t,round(sum(x[1] for x in v)/len(v)),round(sum(x[2] for x in v)/len(v))) for t,v in d.items())
            allr[st]=L;print(st,await p.evaluate("N.R.S.id"),' '.join(f'{t}:{q}({a}/{b_})' for q,t,a,b_ in L));await p.close()
        json.dump(allr,open('/tmp/contraste.json','w'));await b.close()
asyncio.run(main())
