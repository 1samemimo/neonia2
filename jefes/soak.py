import asyncio,sys,json;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
async def main():
    errs=[];st=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else list(range(15));sec=float(sys.argv[2]) if len(sys.argv)>2 else 25
    async with async_playwright() as p:
        b,pg=await page(p,errs=errs)
        for si in st:
            r=await pg.evaluate("""([si,sec])=>{var o={};T.viol={};T.maxEB=T.maxM=T.maxHZ=0;T.ms=T.n=T.msMax=0;o.id=T.start(si);var R=N.R;
              R.t=300;T.step(1);R.t=(R.S.bossAt||600)-4;R.miniCalled=1;if(!R.mini)N.BOSS.spawn(R.S.mini,true);
              N.G.spawn('bitito',R.P.x+20,R.P.y+20,{force:1});N.G.spawn('bitito',R.P.x-30,R.P.y+20,{force:1,elite:'megaEmb'});R.ev={k:'serenata',t:40};R.evC=.1;
              T.step(3);o.antes=R.E.filter(e=>!e.dead&&!e.boss).length;if(N.SQUAD&&R.sq)R.sq.pend.push({t:3,T:3,x:R.P.x,y:R.P.y,ty:'veloz',mk:'pin'});
              T.step(8,()=>R.boss?1:0);var b=R.boss;if(!b){o.fail='sin jefe';return o}o.bid=b.bid;o.mini=!!R.mini;o.ev=R.ev&&R.ev.k;o.tipos={};o.atk={};
              var A=N.BOSS.A;if(!T.wrapped){T.wrapped=1;Object.keys(A).forEach(k=>{var f=A[k];A[k]=function(e,q,lv){if(e&&e.boss)T.cur[k]=(T.cur[k]||0)+1;return f.apply(this,arguments)}})}
              o.fases=[];for(var ph=1;ph<=3;ph++){T.cur={};if(ph>1){b.hp=b.max*([0,0,.6,.28][ph])}
                for(var s=0;s<sec;s++){if(b.dead)break;b.hp=Math.max(b.hp,b.max*([0,.7,.4,.15][ph]));T.step(1,()=>{R.E.forEach(e=>{if(!e.dead&&e!==b)o.tipos[e.t]=1})});if(s==4){R.t+=0;N.G.spawn('veloz',R.P.x+60,R.P.y,{force:1});N.G.spawn('tanque',R.P.x,R.P.y+50)}}
                o.fases.push([b.ph,Object.keys(T.cur).map(k=>k.split('~')[0]+(T.cur[k]>1?'x'+T.cur[k]:'')).join(' ')])}
              T.cur={};b.hp=b.max*.1;T.step(6);b.trans=0;b.hide=0;N.G.hitE(b,1e9);T.step(1);o.won=!!R.won;o.quedan=R.E.filter(e=>!e.dead).length;o.bye=N.J2.bye&&N.J2.bye.txt;o.H=N.J2.H.length;
              o.viol=T.viol;o.maxEB=T.maxEB;o.maxM=T.maxM;o.maxHZ=T.maxHZ;o.ms=+(T.ms/T.n).toFixed(2);o.msMax=+T.msMax.toFixed(1);o.err=N.J2.err||null;o.tipos=Object.keys(o.tipos).join(',');return o}""",[si,sec])
            print(json.dumps(r,ensure_ascii=False),flush=True)
        print('ERRORES',len(errs),errs[:6]);await b.close()
asyncio.run(main())
