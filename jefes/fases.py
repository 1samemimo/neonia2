import asyncio,sys;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
async def main():
    errs=[]
    async with async_playwright() as p:
        b,pg=await page(p,errs=errs)
        for name,ids in(('a',[0,1,2,3,4]),('b',[5,6,7,8,9]),('c',[10,11,12,13,14])):
            d=await pg.evaluate("""(ids)=>{var W=156,H=176,big=document.createElement('canvas');big.width=ids.length*(W*2+8);big.height=3*(H*2+8);var g=big.getContext('2d');g.imageSmoothingEnabled=false;
              ids.forEach((si,ci)=>{T.start(si);var R=N.R;R.evAt=[];R.t=(R.S.bossAt||600)-1;T.step(8);var b=R.boss;R.P.w=[];R.ev=null;for(var ph=1;ph<=3;ph++){if(ph>1){b.hp=b.max*[0,1,.6,.3][ph];b.hide=0;b.tired=0;b.trans=0;T.step(2.4)}
                b.jOpen=0;b.pt=99;b.act=null;b.q=[];b.hide=0;b.tired=0;b.trans=0;b.dash=0;b.st='';b.sh=0;b.jLoop=0;b.jLoopW=0;b.jdl=0;b.jrg=0;R.say=null;R.HZ=[];R.Z=[];R.EB=[];R.E.forEach(e=>{if(e!==b)e.dead=1});N.J2.H=N.J2.H.filter(h=>h.k==='orbit');R.TX=[];R.FX=[];var Q=R.arena;b.x=Q.x;b.y=Q.y;R.P.x=Q.x+100;R.P.y=Q.y+60;T.step(.1,()=>{b.pt=99});for(var z=0;z<40;z++)N.render(R.t+z/30);R.flash=0;b.fl=0;R.cam.x=b.x-N.LW/2;R.cam.y=b.y-N.LH/2;N.render(R.t+.3);
                g.drawImage(N.lo,Math.round(b.x-R.cam.x-W/2),Math.round(b.y-R.cam.y-H+22),W,H,ci*(W*2+8),(ph-1)*(H*2+8),W*2,H*2)}});return big.toDataURL()}""",ids)
            open(OUT+'v_fases_%s.png'%name,'wb').write(base64.b64decode(d.split(',')[1]))
        print([e for e in errs if 'willRead' not in e],await pg.evaluate('N.J2.err||""'));await b.close()
asyncio.run(main())
