import asyncio,sys,json;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
async def main():
    errs=[]
    async with async_playwright() as p:
        b,pg=await page(p,errs=errs)
        d=await pg.evaluate("""()=>{T.start(0);var R=N.R;R.t=30;T.step(1);R.P.w=[];R.evAt=[];T.still=1;var L=['embestidor','boleto','pulpo','cursor','escupin','letrero'],out=document.createElement('canvas');out.width=6*2*132;out.height=2*150;var g=out.getContext('2d');g.imageSmoothingEnabled=false;var got=[];
          L.forEach((t,i)=>{R.E.forEach(e=>e.dead=1);R.acc=-99;var P=R.P,dd={pulpo:42,letrero:40}[t]||78,e=N.G.spawn(t,P.x-dd,P.y+4,{force:1});e.mod=null;e.ver=0;e.spT=0;e.tt=0;e.snp=null;e._fx=1;var ok=0;T.step(3,()=>{R.E.forEach(q=>{if(q!==e)q.dead=1});R.acc=-99;if(e.st==='tele'&&!ok){ok=1}else if(ok&&++ok>9)return 1});got.push(t+':'+e.st);for(var z=0;z<45;z++)N.render(R.t+z/30);N.render(R.t+1.6);var c=document.createElement('canvas');c.width=N.LW;c.height=N.LH;c.getContext('2d').drawImage(N.lo,0,0);g.drawImage(c,Math.round(P.x-R.cam.x-92),Math.round(P.y-R.cam.y-50),132,75,i*264,0,264,150);g.fillStyle='#ffd23c';g.font='12px monospace';g.fillText(t,i*264+4,14)});return[out.toDataURL(),got.join(' '),N.J2.err||null]}""")
        open(OUT+'v_normales.png','wb').write(base64.b64decode(d[0].split(',')[1]));print(d[1],d[2],[e for e in errs if 'willRead' not in e]);await b.close()
asyncio.run(main())
