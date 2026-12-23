/* jugador automático y banco de medición. No dibuja: solo corre N.update con paso fijo. */
(function(){
var TAU=Math.PI*2,B=window.BOT={},DT=1/30;
/* ---------- preparar el juego sin sonido ni letreros ---------- */
B.prep=function(){
 ["play","music","stop","duck","setVol"].forEach(function(k){if(SFX[k])SFX[k]=function(){}});
 N.save=function(){};N.banner=function(){N.banT=Date.now()};N.toast=function(){};N.note=function(){};if(N.STORY){N.STORY.toast=function(){}}
 N.bossIntro=function(){};N.results=function(w){B.fin=w?1:-1};N.infAsk=function(){B.fin=1};N.LOT.auto=1;
 N.levelUp=function(ch,chest){var R=N.R,ti=chest||!N.TAL?-1:N.TAL.due();if(ti>=0){N.TAL.take(ti,Math.random()<.5?0:1);R.choosing=false;R.P.inv=Math.max(R.P.inv,.8);return}
  if(B.fijo){R.choosing=false;return}
  if(!ch.length){R.choosing=false;return}var i=0;if(B.o.estilo==="azar")i=Math.floor(Math.random()*ch.length);else{i=N.PROG.best(ch).i;if(i<0)i=0}N.applyChoice(ch[i]);R.choosing=false};
 N.chestOpen=function(rw){var R=N.R;if(B.fijo){R.choosing=false;return}rw.forEach(function(c){if(c.k==="fus")N.applyFus(c.a,c.b);else if(c.k==="evo"){N.applyEvo(c.id);B.m.evo.push([+R.t.toFixed(0),c.id])}else N.applyChoice(c)});R.choosing=false;R.P.inv=Math.max(R.P.inv,.8)};
 if(N.TIANG)N.TIANG.open=function(){};if(N.SHOP&&N.SHOP.trailTick)N.SHOP.trailTick=function(){};
 if(N.LIFE){N.LIFE.tick=function(){};N.LIFE.feet=function(){}}if(N.VIDA&&N.VIDA.tick)N.VIDA.tick=function(){};
 N.move=B.mueve;N.debug.show("game");N.onBlur=function(){};N.pause=function(){};
};
/* ---------- partida nueva con guardado limpio ---------- */
B.nueva=function(o){B.o=o;B.pega=o.pega||1;B.fin=0;B.fijo=0;__limpiaQ(function(q){return q.r});__semilla(o.sem||1);var S=N.S;N.reset();N.S.opts=S.opts;N.S.seen={tut:1,news:1};N.S.newsSeen=N.NEWS&&N.NEWS.ver;N.S.story={pre:{},frag:{}};N.STORY.CH.forEach(function(c){N.S.story.pre[c.id]=1});N.S.opts.dmg=0;N.S.opts.aiRec=1;if(o.S)for(var k in o.S)N.S[k]=o.S[k];if(o.adLv!=null)N.S.adLv=o.adLv;
 document.getElementById("ov").innerHTML="";N.scr="game";N.dbgDmg={};B.d={x:0,y:0};B.tk=0;B.sk=o.hab==null?1:o.hab;B.stk=0;B.px=null;
 B.m={evo:[],golpes:[],min:[],mini:null,boss:null,av:[],avM:0,lv:[],dm:{}};
 var R=N.startRun({stage:o.stage,hero:o.hero,risk:4,players:1});if(N.R)N.R.storyHold=0;return N.R};
/* peligros de g_jefes2 (0 a 5) */
function sD(px,py,a,b,c,d){var dx=c-a,dy=d-b,l=dx*dx+dy*dy||1,q=Math.max(0,Math.min(1,((px-a)*dx+(py-b)*dy)/l));return Math.hypot(a+dx*q-px,b+dy*q-py)}
function peligroJ(h,x,y,t){var rem=(h.w||0)-h.t,k=h.k;
 if(k==="pit"){if(!(Math.hypot(x-h.x,(y-h.y)/.55)<h.r+5))return 0;if(rem>0)return t>=rem-.12?5:1.5;return h.dmg?3:h.slow?.7:0}
 if(k==="drop"||k==="press"){if(!(Math.hypot(x-h.x,k==="press"?(y-h.y)/.8:y-h.y)<h.r+9))return 0;return t>=rem-.12?5:1.6}
 if(k==="lane"){if(Math.abs(y-h.y)>h.hw+7)return 0;if(!h.go)return t>=rem-.15?5:1.6;var fx=h.x+h.dir*h.spd*t;return Math.abs(x-fx)<h.len/2+14?5:(h.dir>0?x>h.x:x<h.x)?1.5:0}
 if(k==="scan"){var yy=h.y+h.dy*h.spd*Math.max(0,t-Math.max(0,rem));if(x>h.gx-h.gw/2+3&&x<h.gx+h.gw/2-3)return-.35;var ad=h.dy>0?y-yy:yy-y;if(ad<-8)return 0;return Math.abs(y-yy)<11?5:ad<70?.8+Math.min(1.4,Math.abs(x-h.gx)/60):0}
 if(k==="orbit"){var e=h.e;if(!e||e.dead||e.hide>0)return 0;var a0=h.a+h.av*(h.spin||1)*t;for(var i=h.gap;i<h.n;i++){var a=a0+i*TAU/h.n;if(Math.abs(x-e.x-Math.cos(a)*h.r)<h.hr+6&&Math.abs(y-6-(e.y-h.oy)-Math.sin(a)*h.r*.62)<h.hr+6)return 4}return 0}
 if(k==="teth"){if(!h.a||!h.b||h.a.dead||h.b.dead)return 0;return sD(x,y-8,h.a.x,h.a.y-(h.ay||0),h.b.x,h.b.y-(h.by||0))<15?(rem>0?2:4):0}
 if(k==="wire")return sD(x,y-4,h.x1,h.y1,h.x2,h.y2)<13?(rem>.5?1.8:4):0;
 if(k==="trail"){for(var j=0;j<h.p.length;j+=2)if(Math.abs(x-h.p[j])<12&&Math.abs(y-h.p[j+1])<10)return rem>.5?1.8:4;return 0}
 if(k==="belt")return x>h.x&&x<h.x+h.wd&&y>h.y-2&&y<h.y+h.ht+2?.25:0;
 if(k==="sweep"){var q=h.e;if(!q||q.dead)return 0;var m=N.BOSS.mouth(q),an=h.a+h.va*Math.max(0,t-Math.max(0,rem)),dx=x-m[0],dy=y-10-m[1],al=dx*Math.cos(an)+dy*Math.sin(an),pp=Math.abs(-dx*Math.sin(an)+dy*Math.cos(an));return al>4&&al<h.len+8&&pp<h.wd/2+13?4:0}
 return 0}
/* ---------- cerebro del jugador ---------- */
B.mueve=function(){return B.d};
var RE={arc:1,cone:1,orbit:1,aura:1,pulse:1,trail:1};
function alcance(P){var W=N.WEAP[P.h.w],mx=0;P.w.forEach(function(w){var q=N.WEAP[w.id],r=RE[q.k]?(q.range||18)*(1+.06*(w.lv-1))+4:q.k==="chain"?110:130;if(q===W||w.lv>=4||!W)mx=Math.max(mx,r)});return mx||60}
B.piensa=function(R){var P=R.P,mp=R.map,i,j,k,E=[],EB=[],Z=[],hz=[],now=R.t,sk=B.sk;
 var sp=B.sp||75;if(P.slow>0)sp*=.55;
 var reac=.12+(1-sk)*.25;
 for(i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.ally>0||e.under&&e.st!=="tele")continue;var dx=e.x-P.x,dy=e.y-P.y;if(Math.abs(dx)>190||Math.abs(dy)>190)continue;var h=e._bh,vx=0,vy=0;if(h&&now>h[2]&&now-h[2]<.5){vx=(e.x-h[0])/(now-h[2]);vy=(e.y-h[1])/(now-h[2]);var vl=Math.hypot(vx,vy);if(vl>420){vx=vy=0}}e._bh=[e.x,e.y,now];
  var d=dx*dx+dy*dy;if(d<150*150&&(e.dmg>0||e.beh==="spinner"||e.beh==="grabber"))E.push([e.x,e.y,vx,vy,(e.r||8)+6+(e.st==="tele"&&(e.beh==="bomber")?26:e.beh==="slasher"?34:e.beh==="spinner"?20:0),e.boss||e.mini?2:e.elite?1.6:1,d])}
 E.sort(function(a,b){return a[6]-b[6]});if(E.length>46)E.length=46;
 for(i=0;i<R.EB.length;i++){var b=R.EB[i];if(b._b0==null)b._b0=now;if(now-b._b0<reac)continue;var bx=P.x-b.x,by=P.y-12-b.y;if(bx*bx+by*by>130*130)continue;EB.push(b)}
 function zz(q,f){if(q._b0==null)q._b0=now;if(now-q._b0>=reac+.08)Z.push(f)}
 for(i=0;i<R.Z.length;i++){var z=R.Z[i];if(!z.tele||z.k==="square"&&!(z.c==null))continue;zz(z,z)}
 var H=R.HZ||[];for(i=0;i<H.length;i++)if(H[i]._b0==null)H[i]._b0=now;
 var H2=N.BOSS.H2||[];var PZ=[];if(N.PEL&&N.PEL.R===R)N.PEL.L.forEach(function(q){(q.S.Z||[]).forEach(function(z){if(!z.h){if(z._b0==null)z._b0=now;if(now-z._b0>=reac+.08)PZ.push(z)}});if(q.S.c&&q.S.c.o&&!q.S.c.go)PZ.push({fr:q.S.c})});
 var J=N.J2&&N.J2.H||[];for(i=0;i<J.length;i++)if(J[i]._b0==null)J[i]._b0=now;
 function dentro(p,x,y){var ins=false,n=p.length;for(var i=0,j=n-2;i<n;j=i,i+=2)if(((p[i+1]>y)!==(p[j+1]>y))&&(x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i]))ins=!ins;return ins}
 /* objetivo */
 var g=null,bs=0,hpk=P.hp/P.max,peleando=R.boss||R.mini&&!R.mini.dead;
 var G=R.G;for(i=0;i<G.length;i++){var q=G[i];var gx=q.x-P.x,gy=q.y-P.y,gd=Math.hypot(gx,gy);if(gd>240)continue;var v=q.k==="gem"?1+Math.min(4,q.v*.25):q.k==="chest"?26:q.k==="heart"?(hpk<.7?22:0):q.k==="magnet"?16:q.k==="bomb"?6:q.k==="chip"?.5:q.k==="cafe"||q.k==="semaforo"?7:1;var s=v/(gd+28);if(s>bs){bs=s;g=[q.x,q.y,v]}}
 if(!peleando&&R.cy){R.cy.drops.forEach(function(d){if(d.ph===1&&hpk>.35)g=[d.x,d.y,20]});R.cy.ants.forEach(function(a){if(!a.used&&hpk>.35)g=[a.x,a.y,18]})}if(R.fq&&R.fq.L)g=[R.fq.L[1].x,R.fq.L[1].y,18];
 if(B.meta){g=[B.meta[0],B.meta[1],B.meta[2]||20]}
 var rg=alcance(P),nd=1e9,ne=null;for(i=0;i<R.E.length;i++){var ee=R.E[i];if(ee.dead||ee.ally>0||ee.under)continue;var dd=Math.hypot(ee.x-P.x,ee.y-P.y)-(ee.r||8);if(ee===R.boss||ee===R.mini)dd-=60;if(dd<nd){nd=dd;ne=ee}}
 var best=null,bc=1e18,A=R.arena;
 for(k=-1;k<16;k++){var a=k/16*TAU,ux=k<0?0:Math.cos(a),uy=k<0?0:Math.sin(a),c=0,x=P.x,y=P.y,lt=0,blk=0,pj=0;
  for(j=0;j<3;j++){var t=[.18,.42,.8][j],w=[1.5,1,.55][j],nx=x+ux*sp*(t-lt),ny=y+uy*sp*(t-lt);
   if(!blk&&k>=0&&mp&&mp.box(nx,ny,5,3,P.fly)){if(!mp.box(nx,y,5,3,P.fly))ny=y;else if(!mp.box(x,ny,5,3,P.fly))nx=x;else{blk=1;c+=1.2-j*.3}}
   if(blk){nx=x;ny=y}
   if(A&&!A.end&&A.t>.3){var ax=(nx-A.x)/(A.r-10),ay=(ny-A.y)/(A.ry-8);if(ax*ax+ay*ay>1)c+=.8}
   x=nx;y=ny;lt=t;
   for(i=0;i<E.length;i++){var e1=E[i],qx=e1[0]+e1[2]*t-x,qy=e1[1]+e1[3]*t-y,qd=Math.sqrt(qx*qx+qy*qy)-e1[4];if(qd<2)c+=w*6*e1[5];else if(qd<34){var qq=(34-qd)/34;c+=w*1.5*qq*qq*e1[5]}}
   for(i=0;i<EB.length;i++){var b1=EB[i],ux1=b1.x+b1.vx*t-x,uy1=b1.y+b1.vy*t-(y-12),bd=Math.sqrt(ux1*ux1+uy1*uy1);if(bd<b1.r+8)c+=w*5;else if(bd<b1.r+20)c+=w*.7}
   for(i=0;i<Z.length;i++){var z1=Z[i],rem=z1.d-z1.t,ins=0;if(z1.k==="circle")ins=Math.hypot(x-z1.x,y-z1.y)<z1.r+9;else if(z1.k==="line"){var ca=Math.cos(z1.a),sa=Math.sin(z1.a),al=(x-z1.x)*ca+(y-z1.y)*sa,pe=Math.abs(-(x-z1.x)*sa+(y-z1.y)*ca);ins=al>-14&&al<z1.len+10&&pe<z1.w/2+12}else if(z1.k==="band")ins=y>z1.y0+2&&y<z1.y1+8;else if(z1.k==="square")ins=Math.abs(x-z1.x)<z1.r+8&&Math.abs(y-z1.y)<z1.r+8;if(ins)c+=t>=rem-.12?w*8:w*2}
   for(i=0;i<PZ.length;i++){var p1=PZ[i],in2;if(p1.fr){var c1=p1.fr,ca2=Math.cos(c1.a),sa2=Math.sin(c1.a),al2=(x-c1.x)*ca2+(y-c1.y)*sa2,pe2=Math.abs(-(x-c1.x)*sa2+(y-c1.y)*ca2);in2=al2>-16&&al2<c1.l+10&&pe2<c1.an/2+14}else in2=p1.p?dentro(p1.p,x,y):Math.hypot(x-p1.e[0],(y-p1.e[1])/.6)<p1.e[2]+8;if(in2)c+=w*5}
   for(i=0;i<H.length;i++){var h1=H[i];if(now-h1._b0<reac)continue;var in3=0;if(h1.k==="pool"){if(h1.dmg||h1.slow)in3=Math.hypot(x-h1.x,(y-h1.y)*1.6)<h1.r+4?(h1.dmg?1:.25):0}else if(h1.k==="tile")in3=x>h1.x-4&&x<h1.x+h1.w+4&&y>h1.y-4&&y<h1.y+h1.h+4?(h1.warm>.8?.4:1):0;else if(h1.k==="wave"){var rr=h1.r+h1.spd*t,wd=Math.hypot(x-h1.x,y-h1.y);if(Math.abs(wd-rr)<h1.w+8){var wa=Math.atan2(y-h1.y,x-h1.x),sf=0;h1.gaps.forEach(function(gp){if(Math.abs(((wa-gp+Math.PI*3)%TAU)-Math.PI)<h1.gw/2-.08)sf=1});in3=sf?0:1}}
     else if(h1.k==="laser"){var la=h1.a+(h1.warm>0?Math.max(0,t-h1.warm):t)*h1.va,lx=x-h1.x,ly=y-12-h1.y,l1=lx*Math.cos(la)+ly*Math.sin(la),l2=Math.abs(-lx*Math.sin(la)+ly*Math.cos(la));in3=l1>-6&&l1<h1.len&&l2<h1.w/2+11?1:0}
     if(in3)c+=w*4.5*in3}
   for(i=0;i<J.length;i++){var u=J[i];if(now-u._b0<reac+.06)continue;pj+=w*peligroJ(u,x,y,t)}
   for(i=0;i<H2.length;i++){var o=H2[i],in4=0;if(o.k==="via")in4=Math.abs(y-o.y)<16;else if(o.k==="radar"&&o.e){var q4=Math.max(0,(o.t+t-o.warn)/o.d),r4=o.a0+o.sw*q4,x4=x-o.e.x,y4=y-8-(o.e.y-(o.e.h||60)*.45),l4=x4*Math.cos(r4)+y4*Math.sin(r4),p4=Math.abs(-x4*Math.sin(r4)+y4*Math.cos(r4));in4=l4>10&&l4<o.len&&p4<18}else if(o.k==="card")in4=o.d-o.t<1&&Math.hypot(x-o.x,y-o.y)<34;else if(o.k==="jaula")in4=Math.hypot(x-o.x,(y-o.y)/.6)>o.r*(1-(o.t+t)/o.d*.55)-10;if(in4)c+=w*4}}
  c+=pj;
  if(g){var gd2=Math.hypot(g[0]-x,g[1]-y);c+=Math.min(1.6,g[2]*.12+.25)*(gd2/80)*(hpk<.3&&g[2]<10?.4:1)}
  if(nd>rg*.8&&ne&&!(hpk<.25)){c+=Math.max(0,Math.hypot(ne.x-x,ne.y-y)-(ne.r||8)-rg*.8)*.014*(B.pega||1)}
  if(ne&&(ne===R.boss||ne===R.mini)){var bdv=Math.hypot(ne.x-x,ne.y-y)-(ne.r||20);if(bdv<18)c+=(18-bdv)*.05}
  if(!g&&nd>rg)c+=0;
  /* no atorarse ni temblar */
  if(k>=0){c-=(ux*B.d.x+uy*B.d.y)*.12}else c+=.10;if(B.stk>1.4&&k>=0)c-=Math.cos(a-B.sa)*.9;
  c+=Math.random()*(.05+(1-sk)*.9);
  if(c!==c){B.nan=JSON.stringify({P:[P.x,P.y],sp:sp,rg:rg,nd:nd,d:B.d,g:g,E:E.slice(0,2)});c=1e6}if(c<bc){bc=c;best=[ux,uy]}}
 B.d={x:best[0],y:best[1]};B.costo=bc;if(B.nan)B.m.nan=B.nan};
function objetivoPelea(R){B.meta=null;B.quieto=0;var e=R.mini&&!R.mini.dead?R.mini:R.boss&&!R.boss.dead?R.boss:null;if(!e||!e._pe||!window.T)return;var S=e._pe,f=e.mini?T.BOT[e.bid]:S.M?T.BJ[e.bid]:null;if(!f)return;T.meta=null;T.dir=null;try{if(e.mini)f(e,S,R.P);else f(e,S.M,R.P,R.arena||N.PEL.Q)}catch(x){B.eb=String(x);return}
 if(T.meta)B.meta=[T.meta[0],T.meta[1],e.mini?9:14];else if(T.dir&&!T.dir.x&&!T.dir.y&&e.bid==="megaEmb")B.quieto=1}
window.T={dir:null,go:function(x,y){T.meta=[x,y];return Math.hypot(x-N.R.P.x,y-N.R.P.y)},shot:function(){return""},step:function(){},start:function(){}};
/* avisos vivos: cuántos ataques marcados pueden pegarte a la vez (los que están a menos de 90 px) */
function avisos(R){var P=R.P,n=0,i;for(i=0;i<R.Z.length;i++){var z=R.Z[i];if(z.tele&&!(z.k==="square"&&z.c)&&(z.k!=="circle"||Math.hypot(z.x-P.x,z.y-P.y)<z.r+90))n++}for(i=0;i<R.E.length;i++){var e=R.E[i];if(!e.dead&&e.st==="tele"&&!e.boss&&!e.mini&&/shooter|charger|dasher|slasher|ambush|burrow|swoop|roller|puller/.test(e.beh)&&Math.hypot(e.x-P.x,e.y-P.y)<150)n++;if(e.snp&&e.snp.aim>0||e.lpv&&e.lpv.st===1)n++}return n}
/* ---------- un paso ---------- */
B.paso=function(R){var P=R.P,m=B.m;B.tk-=DT;
 if(B.tk<=0){B.tk=.1+(1-B.sk)*.12;objetivoPelea(R);if(B.quieto)B.d={x:0,y:0};else B.piensa(R);
  if(P.spc<=0&&!R.won&&!R.over){var n=0;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<70)n++}if(n>=6||P.hp<P.max*.45&&n>=2||(R.boss||R.mini)&&n>=1)N.special()}}
 var x0=P.x,y0=P.y,h0=P.hp,t0=R.t;N.update(DT);__adv(DT*1000);
 if(R.t>t0){var mv=Math.hypot(P.x-x0,P.y-y0);if((B.d.x||B.d.y)&&mv<140*DT*2)B.sp=B.sp?B.sp*.97+Math.max(40,Math.min(130,mv/DT))*.03:75;if((B.d.x||B.d.y)&&mv<.5)B.stk+=DT*4;else B.stk=Math.max(0,B.stk-DT);if(B.stk>1.4&&!B.sa0){B.sa0=1;B.sa=Math.random()*TAU}if(B.stk<=.1)B.sa0=0;if(B.stk>5)B.stk=0}
 if(P.hp<h0-.4)m.golpes.push([+R.t.toFixed(1),+(h0-P.hp).toFixed(1)]);
 if(R.zap&&R.zap.length>40)R.zap.length=0;if(R.FX.length>60)R.FX.length=0;if(R.TX.length>30)R.TX.splice(0,R.TX.length-30);if(R.amb)R.amb.length=0;if(R.IMP)R.IMP.length=0;if(R.MZ)R.MZ.length=0;
 if(R.paused){var ov=document.getElementById("ov"),c=ov.querySelector(".tgx,.lotx,.antx");if(c&&c._close)c._close();else if(c&&c._pick)c._pick(0);if(R.paused&&(B.pz=(B.pz||0)+1)>40){R.paused=false;B.pz=0;ov.innerHTML=""}}else B.pz=0;
 if(R.choosing&&!document.querySelector("#ov .lvl"))B.cz=(B.cz||0)+1;else B.cz=0;if(B.cz>60){R.choosing=false;B.cz=0;B.m.atora=(B.m.atora||0)+1}
 var mi=R.mini,bo=R.boss;if(mi&&!mi.dead&&(!m.mini||m.mini.e!==mi)){if(m.mini)(m.minis=m.minis||[]).push({id:m.mini.id,t0:m.mini.t0,t1:m.mini.t1,hp:m.mini.hp});m.mini={id:mi.bid,t0:R.t,e:mi,hp:Math.round(mi.max),lv:P.lv,fz:Math.round(mi._fz||0)}}if(m.mini&&m.mini.e.dead&&!m.mini.t1)m.mini.t1=R.t;if(m.mini&&!m.mini.t1)m.mini.q=+(m.mini.e.hp/m.mini.e.max).toFixed(2);
 if(bo&&(!m.boss||m.boss.e!==bo))m.boss={id:bo.bid,t0:R.t,e:bo,hp:Math.round(bo.max),lv:P.lv,php:Math.round(P.hp),fz:Math.round(bo._fz||0)};if(m.boss&&m.boss.e.dead&&!m.boss.t1)m.boss.t1=R.t;if(m.boss&&!m.boss.t1)m.boss.q=+(m.boss.e.hp/m.boss.e.max).toFixed(2);
 if(!(++B.n%8)){var a=avisos(R);m.avM=Math.max(m.avM,a);m.av.push(a)}};
/* ---------- partida completa ---------- */
B.partida=function(o){var R=B.nueva(o),m=B.m,P=R.P,r0=__pn(),lim=o.lim||760,mn=-1,k0=0,h0=0,dt0=0;B.n=0;
 while(!R.over&&!R.won&&R.t<lim&&!B.fin){B.paso(R);var q=Math.floor(R.t/60);if(q!==mn){if(mn>=0){var g=m.golpes.slice(h0),viv=0;R.E.forEach(function(e){if(!e.dead)viv++});m.min.push({k:R.kills-k0,g:g.length,d:+g.reduce(function(a,b){return a+b[1]},0).toFixed(0),v:viv,lv:P.lv,ad:R.ad?+R.ad.lv.toFixed(2):0,hp:+(P.hp/P.max).toFixed(2)})}mn=q;k0=R.kills;h0=m.golpes.length}if(__pn()-r0>240000){m.lento=1;break}}
 return B.res(o,R,r0)};
B.res=function(o,R,r0){var m=B.m,P=R.P,s=0;m.av.forEach(function(a){s+=a});var bo=m.boss,mi=m.mini;return{o:o,t:+R.t.toFixed(1),won:R.won?1:0,over:R.over?1:0,lv:P.lv,k:R.kills,w:P.w.map(function(w){return w.id+(w.fb?"+"+w.fb.id:"")+(w.ev?"*":"")+w.lv}),pas:P.pas,dw:rd(R.dmgW),kw:R.killW,tw:P.w.reduce(function(a,w){a[w.id]=+(R.t-(w.t0||0)).toFixed(0);return a},{}),dmg:N.dbgDmg,by:R.lastBy,mini:mi&&{id:mi.id,t:mi.t1?+(mi.t1-mi.t0).toFixed(1):null,hp:mi.hp,q:mi.q,lv:mi.lv,fz:mi.fz},minis:m.minis&&m.minis.map(function(x){return{id:x.id,t:x.t1?+(x.t1-x.t0).toFixed(1):null}}),boss:bo&&{id:bo.id,t:bo.t1?+(bo.t1-bo.t0).toFixed(1):null,hp:bo.hp,q:bo.q,lv:bo.lv,php:bo.php,fz:bo.fz},min:m.min,gN:m.golpes.length,gMax:m.golpes.reduce(function(a,b){return Math.max(a,b[1])},0),av:+(s/Math.max(1,m.av.length)).toFixed(2),avM:m.avM,evo:m.evo,ad:R.ad?+(R.ad.sum/Math.max(1,R.ad.n)).toFixed(2):0,atora:m.atora,lento:m.lento,ms:Math.round(__pn()-r0),err:(window.__ter||[]).splice(0).slice(0,3),pj:R.S.id,mx:P.max,nan:m.nan}};
function rd(o){var r={};for(var k in o||{})r[k]=Math.round(o[k]);return r}
})();0
