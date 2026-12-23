# hoja por jefe: cada ataque en aviso y en golpe, cuadro nativo 260x330 (sin DOM encima)
import asyncio,sys;sys.path.insert(0,'/home/claude/work/jefes2')
from h import *
PLAN={0:[(1,'jHoyos',.7,1.6),(1,'jAplanadora',1.0,1.75),(1,'jConos',1.6,2.4),(2,'jSumidero',1.4,2.05),(2,'grietas',.8,1.5),(3,'jAplanadora',1.2,1.8),(3,'jHoyos',1.0,2.2)],
1:[(1,'jColacion',.8,1.4),(1,'jDulcitos',1.0,2.2),(2,'jBarrido',.7,1.5),(2,'jColacion',.8,1.6),(3,'jBarrido',.7,1.6),(3,'jColacion',1.0,1.9)],
2:[(1,'jSatelites',.5,1.8),(1,'jEnlace',.6,1.8),(2,'jEstatica',.6,1.6),(2,'jSatelites',1,2.5),(3,'jEnlace',.6,1.9),(3,'laser',.8,2)],
3:[(1,'jMetro',1.0,1.75),(1,'jBoletos',.4,1.2),(2,'jSuelta',.6,1.1),(2,'jMetro',1.2,1.85),(3,'jSinFrenos',.7,1.9),(3,'jMetro',1.2,2.0)],
4:[(1,'jDescarga',1.5,4),(1,'jPopups',.4,2.0),(1,'jArchivos',.4,1.6),(2,'jCorrupto',.6,1.6),(3,'jPopups',1.2,2.6),(3,'jCorrupto',.6,1.7)],
5:[(1,'jVuelta',.5,1.8),(1,'jTiro',.8,1.7),(1,'jCanastillas',.4,1.3),(2,'jVuelta',.5,2.0),(3,'jTiro',.8,2.0),(3,'jBoletos',.4,1.2)],
6:[(1,'jVelas',.5,2),(1,'jSendero',.6,1.7),(1,'jCalaquitas',1.2,2),(2,'jPapel',.8,2.0),(2,'jVals',.4,1.2),(3,'jPapel',.8,3),(3,'jSendero',.7,1.9)],
7:[(1,'jTope',.4,1.6),(1,'jPlancha',1.2,1.95),(1,'jRuditos',1.3,2.4),(1,'jSillas',.5,1.2),(2,'jTope',.4,2.0),(3,'jPlancha',1.2,1.95),(3,'jTope',.4,2.4)],
8:[(1,'jBanda',.6,1.8),(1,'jPrensa',.7,1.25),(1,'jKilos',1.2,2.2),(2,'jComal',.6,1.7),(2,'jTortillazo',.8,1.4),(3,'jBanda',.6,1.8)],
9:[(1,'jOla',.9,1.8),(1,'jSumerge',1.0,2.55),(1,'jCharales',.4,1.3),(2,'jRegenera',.6,2),(2,'jLirios',1.4,3.2),(3,'jOla',1.0,2.0)],
10:[(1,'jPenal',.5,.95),(1,'jSilbato',.4,1),(1,'jAbanderados',1.4,2.6),(2,'jVAR',.8,1.8),(2,'jFuera',.8,1.9),(3,'jPenal',.5,1.2)],
11:[(1,'jGlifos',.7,1.9),(1,'jSerpentines',1.0,2),(2,'jGlifos',.7,2.1),(3,'jBarrido~sol',.7,1.8),(3,'jGlifos',.8,2.2)],
12:[(1,'jEscaneo',.7,1.9),(1,'jProbetas',.7,1.8),(1,'jEnfermeros',1.4,3.3),(2,'cuarentena',.6,2),(3,'jEscaneo',.8,3.2),(3,'jProbetas',.8,1.9)],
13:[(1,'jCables',.7,1.6),(1,'jFoquitos',1.0,2.2),(2,'apagon',1,2.4),(2,'jCables',.7,1.8),(3,'jSobrecarga',.8,2.2),(3,'jCables',.7,2)],
14:[(1,'jHoyos',.7,1.6),(1,'jEcos',1.0,2),(2,'jTiro',.8,1.8),(2,'jPlancha',1.2,1.95),(3,'jEscaneo',.8,2),(3,'jSinFrenos',.7,1.9)]}
async def main():
    errs=[];ids=[int(x) for x in sys.argv[1].split(',')];hero=sys.argv[2] if len(sys.argv)>2 else 'nova'
    async with async_playwright() as p:
        b,pg=await page(p,errs=errs)
        for si in ids:
            d=await pg.evaluate("""([si,plan])=>{T.start(si);var R=N.R;R.evAt=[];R.t=(R.S.bossAt||600)-1;T.step(9);var b=R.boss,shots=[],lab=[],ph=1;R.ev=null;var A=N.BOSS.A;T.still=1;
              /* el héroe no dispara durante la revisión de arte */var ow=R.P.w;R.P.w=[];
              function place(){var Q=R.arena;b.act=null;b.dash=0;b.hide=0;b.tired=0;b.trans=0;b.q=[];b.pt=99;b.jOpen=0;b.jrg=0;b.jdl=0;b.jLoop=0;b.jLoopW=0;R.P.x=Q.x;R.P.y=Q.y+46;b.x=Q.x-24;b.y=Q.y-22;R.EB=[];R.HZ=[];R.Z=[];N.J2.H=N.J2.H.filter(h=>h.k==='orbit');R.say=null;R.cam.x=R.P.x-N.LW/2;R.cam.y=R.P.y-14-N.LH/2}
              function snap(l){N.J2.dr=99;var c=T.shot(),o=document.createElement('canvas');o.width=260;o.height=330;o.getContext('2d').drawImage(c,0,-Math.round((N.LH-330)/2)+34);shots.push(o);lab.push(l)}
              plan.forEach(q=>{if(q[0]!==ph){ph=q[0];b.hp=b.max*[0,1,.6,.3][ph];b.trans=0;b.hide=0;b.tired=0;T.step(2.2)}place();T.a=1;T.step(.05);b.pt=99;var fn=A[q[1]];if(!fn){lab.push('NO '+q[1]);return}
                if(q[1]==='jVAR'){N.J2.trk=[];for(var i=0;i<30;i++)N.J2.trk.push([R.P.x-70+i*5,R.P.y+Math.sin(i/4)*26])}
                fn(b,{},b.ph);b.pt=99;var t=0,cam=()=>{b.pt=Math.max(b.pt,50);b.tired=0};T.step(q[2],cam);snap('F'+ph+' '+q[1]+' aviso');T.step(q[3]-q[2],cam);snap('F'+ph+' '+q[1]+' golpe')});
              T.still=0;var cols=6,rows=Math.ceil(shots.length/cols),cv=document.createElement('canvas');cv.width=cols*264;cv.height=rows*346;var g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);shots.forEach((s,i)=>{var x=i%cols*264,y=Math.floor(i/cols)*346;g.drawImage(s,x,y+14);g.fillStyle='#ffd23c';g.font='11px monospace';g.fillText(lab[i],x+3,y+10)});return[cv.toDataURL(),b.bid,N.J2.err||'',Math.max(...[0])]}""",[si,PLAN[si]])
            open(OUT+'v_%02d_%s.png'%(si,d[1]),'wb').write(base64.b64decode(d[0].split(',')[1]));print(si,d[1],'J.err=',d[2][:300],flush=True)
        print('ERRORES',[e for e in errs if 'willReadFrequently' not in e][:6]);await b.close()
asyncio.run(main())
