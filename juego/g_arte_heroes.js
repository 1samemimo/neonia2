/* NEONIA · Arte de héroes
   Un solo estilo para los 14: lienzo 48×48 (72×72 en menú, dibujado nativo), pies en la base, mirando a la derecha.
   - Seis humanos nuevos (zafira, turbo, glitchy, bombo, grafi, lupe) hechos con huesos + formas del motor PX.
   - nova, volt, kumo, pixa y brinco: se recortan por piezas de su propia tira y se les dibujan piernas y brazos con su paleta.
   - xolo, pomeo y papitas: mismo diseño, ciclo nuevo.
   Líneas de tiempo: idle 8 · run 12 (nova 8) · atk 5 · spc 6 · hit 2. */
(function(N){"use strict";
if(typeof PX==="undefined"||!N)return;
var RD=Math.PI/180,TAU=Math.PI*2,OL="#120c20",G=46.7;
function cl(v,a,b){return v<a?a:v>b?b:v}
function sin1(v){return Math.sin(v*TAU)}
function cos1(v){return Math.cos(v*TAU)}
/* material con rampa exacta de 5 tonos (sombra violeta → luz cálida) */
var MK=0;function M(t){var k="#fe"+("0000"+(++MK).toString(16)).slice(-4),r=PX.ramp(k);for(var i=0;i<5;i++)r[i]=t[i];return k}
function T(m,i){return PX.ramp(m)[i]}
var LX=-.52,LY=-.62,LZ=.58;
function tone(v){return v>.93?4:v>.56?3:v>.1?2:v>-.28?1:0}
/* ---------- formas ---------- */
function sph(x,y,rx,ry,b){return PX.sph(x,y,rx,ry,b)}
/* hueso con grosor variable y luz según su inclinación */
function limb(s,x1,y1,x2,y2,r1,r2,m,b,op){var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1e-6,l2=L*L,nx=-dy/L,ny=dx/L,r=Math.max(r1,r2);b=b||0;
 function at(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;return t<0?0:t>1?1:t}
 s.fill(function(x,y){var t=at(x,y),ex=x1+dx*t-x,ey=y1+dy*t-y,q=r1+(r2-r1)*t;return ex*ex+ey*ey<=q*q},[Math.min(x1,x2)-r-1,Math.min(y1,y2)-r-1,Math.max(x1,x2)+r+1,Math.max(y1,y2)+r+1],m,
 function(x,y){var t=at(x,y),d=cl(((x-x1)*nx+(y-y1)*ny)/(r1+(r2-r1)*t),-1,1);return tone((LX*nx+LY*ny)*d+LZ*Math.sqrt(1-d*d)+b)},op)}
function dir(a){return[Math.sin(a*RD),Math.cos(a*RD)]}
/* mechón / trenza / listón: cadena con onda que viaja hacia la punta */
function chain(s,x,y,o){var a=o.a,pts=[[x,y]],n=o.n||5,L=o.len/n;for(var i=0;i<n;i++){var k=(i+1)/n,q=a+(o.da||0)*k+(o.w||0)*k*sin1((o.ph||0)-k*(o.lag||.5)),d=dir(q);x+=d[0]*L;y+=d[1]*L;pts.push([x,y])}
 for(i=0;i<n;i++){var r1=o.r0+(o.r1-o.r0)*(i/n)+(o.bump&&i%2?o.bump:0),r2=o.r0+(o.r1-o.r0)*((i+1)/n)+(o.bump&&!(i%2)?o.bump:0);limb(s,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],r1,r2,o.m,o.b||0,{ink:o.ink||"ch"})}
 return pts}
/* polígono en ejes locales (gira la geometría, nunca la imagen) */
function rpoly(s,x,y,a,p,m,f,op){var c=Math.cos(a*RD),n=Math.sin(a*RD),q=[];for(var i=0;i<p.length;i+=2)q.push(x+p[i]*c+p[i+1]*n,y-p[i]*n+p[i+1]*c);s.poly(q,m,f,op);return q}
/* pixel exacto en coordenadas del lienzo */
function put(s,X,Y,h){if(s.noput||X<0||Y<0||X>=s.w||Y>=s.h)return;var i=Y*s.w+X;s.m[i]=h;s.t[i]=2;s.c[i]=h;s.l[i]=s.L;s.o[i]=1}
function pmap(s,X,Y,rows,key){for(var j=0;j<rows.length;j++)for(var i=0;i<rows[j].length;i++){var c=key[rows[j].charAt(i)];if(c)put(s,X+i,Y+j,c)}}
/* ---------- escala: unidades de 48 px → lienzo chico (1x) o de menú (nativo) ---------- */
var KB=1.57;
function sheet(big){var s=new PX.S(big?72:48,big?72:48,{});if(big){s.sc=KB;s.ox=37/KB-24.5;s.oy=72/KB-48}s.big=!!big;return s}
function dev(s,x,y){return[Math.round((x+s.ox)*s.sc),Math.round((y+s.oy)*s.sc)]}
function snap(s,v,o){return Math.round((v+o)*s.sc)/s.sc-o}
/* ---------- cinemática ---------- */
var TH=6.5,SH=5.9;
/*            contacto  abajo  paso  arriba  vuelo ...                  */
var RT=[ 33, 27,  8,-14,-32,-38,-28, -8, 18, 40, 52, 46],
    RK=[  8, 38, 38, 18, 18, 44, 80,102,104, 86, 56, 24],
    RF=[ 14,  0,  0,-16,-46,-66,-70,-60,-40,-22, -4, 12],
    RA=[0,0,0,0,1.6,1.4];
function footLow(hx,hy,g,shf){var a=dir(g[0]),b=dir(g[0]-g[1]),kx=hx+a[0]*TH,ky=hy+a[1]*TH,ax=kx+b[0]*SH,ay=ky+b[1]*SH,f=g[2]*RD,c=Math.cos(f),n=Math.sin(f);
 return{k:[kx,ky],a:[ax,ay],low:ay+Math.max(1.8*c+1.6*n,1.8*c-3.4*n)}}
/* arma la figura: p={n:[muslo,rodilla,pie],f:[…],an:[hombro,codo],af:[…],lean,air,dy,hd:[x,y],x} */
function joints(s,p,C){var J={p:p},x=23.6+(p.x||0),ln=p.lean||0,A=footLow(0,0,p.n),B=footLow(0,0,p.f),low=Math.max(A.low,B.low+1)+(C.ex||0);
 var hy=p.hy!=null?p.hy:G-low-(p.air||0);hy=snap(s,hy,s.oy);x=snap(s,x,s.ox);J.hip=[x,hy];
 J.nh=[x-1.9,hy];J.fh=[x+2,hy-.4];J.nl=footLow(J.nh[0],J.nh[1],p.n);J.fl=footLow(J.fh[0],J.fh[1]-.4,p.f);
 var tl=(C.tl||10.4)-(p.sq||0),d=dir(180-ln),bx=x+d[0]*tl,by=hy+d[1]*tl+(p.dy||0);bx=snap(s,bx,s.ox);by=snap(s,by,s.oy);J.ch=[bx,by];
 var w=C.sw||4;J.ns=[bx-w,by+.9];J.fs=[bx+w-.3,by+.4];
 function arm(o,q,l1,l2){var a=dir(q[0]),b=dir(q[0]+q[1]),ex=o[0]+a[0]*l1,ey=o[1]+a[1]*l1;return{e:[ex,ey],h:[ex+b[0]*l2,ey+b[1]*l2],d:b}}
 var u=C.al||[5,4.8];J.na=arm(J.ns,p.an,u[0],u[1]);J.fa=arm(J.fs,p.af,u[0],u[1]);
 var h=p.hd||[0,0];J.H=[snap(s,bx+1+ln*.07+h[0],s.ox),snap(s,by-8.2+h[1],s.oy)];return J}
/* pierna: muslo + espinilla + bota con suela */
function leg(s,h,q,g,C,b,ik){var op={ink:ik},w=C.lw||[2.5,2,1.75],sd=dir(g[0]-g[1]),e=Math.max(0,w[2]-1.45),AX=q.a[0]-sd[0]*e,AY=q.a[1]-sd[1]*e;
 limb(s,h[0],h[1],q.k[0],q.k[1],w[0],w[1],C.leg,b,op);
 limb(s,q.k[0],q.k[1],AX,AY,w[1],w[2],C.shin||C.leg,b,op);
 if(b>-.3&&!C.liso){var fd=dir(g[0]),px=fd[1],py=-fd[0],m1=C.leg,m2=C.shin||C.leg,o1={on:1,ink:ik},th=s.big?.42:.5;
  s.cap(h[0]+px*w[0]*.42+fd[0]*1.2,h[1]+py*w[0]*.42+fd[1]*1.2,q.k[0]+px*w[1]*.3-fd[0]*1.6,q.k[1]+py*w[1]*.3-fd[1]*1.6,th,m1,PX.flat(3),o1);
  s.cap(q.k[0]-px*w[1]*.95,q.k[1]-py*w[1]*.95-.4,q.k[0]-px*.1+sd[0]*.4,q.k[1]-py*.1+sd[1]*.4+.3,th,m2,PX.flat(0),o1);
  s.cap(h[0]-px*w[0]*.8,h[1]-py*w[0]*.8+1,h[0]+px*.6,h[1]+py*.6+2.6,th,m1,PX.flat(1),o1);
  if(g[1]>26)s.cap(q.k[0]+px*w[1]*.5,q.k[1]+py*w[1]*.5,q.k[0]+px*w[1]*.6+sd[0]*1.4,q.k[1]+py*w[1]*.6+sd[1]*1.4,th,m2,PX.flat(3),o1)}
 if(C.boot){var bd=dir(g[0]-g[1]),t=C.bh==null?.35:C.bh;if(t)limb(s,q.a[0]-bd[0]*SH*t,q.a[1]-bd[1]*SH*t,AX,AY,w[2]+.35,w[2]+.1,C.boot,b,op);
  var z=C.bz||1;rpoly(s,q.a[0],q.a[1],g[2],[-1.9*z,-1.4,1.5*z,-1.6,3.7*z,.1,4*z,1.8,-2*z,1.8],C.boot,function(x,y){var u=(x-q.a[0]),v=(y-q.a[1]);return tone(.5-u*.12-v*.22+b)},op);
  if(C.sole)rpoly(s,q.a[0],q.a[1],g[2],[-2*z,.95,4*z,.95,4.1*z,1.9,-2*z,1.9],C.sole,PX.flat(b<-.2?1:3),op)}}
/* brazo: manga + antebrazo + mano */
function arm(s,o,a,C,b,ik){var op={ink:ik},w=C.aw||[2.1,1.75,1.5];
 limb(s,a.e[0],a.e[1],a.h[0],a.h[1],w[1],w[2],C.fore||C.sleeve,b,op);
 if(C.cuff){var c=a.d;limb(s,a.h[0]-c[0]*1.3,a.h[1]-c[1]*1.3,a.h[0]-c[0]*.9,a.h[1]-c[1]*.9,w[2]+.35,w[2]+.35,C.cuff,b,op)}
 limb(s,o[0],o[1],a.e[0],a.e[1],w[0],w[1],C.sleeve,b,op);
 s.ell(a.h[0]+a.d[0]*.9,a.h[1]+a.d[1]*.9,1.55,1.5,C.hand||C.skin,sph(a.h[0]-.2,a.h[1]-.3,2,2,.15+b),op)}
/* ---------- cara: mapas de pixeles propios de cada resolución ---------- */
function face(s,H,o){var d=dev(s,H[0],H[1]),X=d[0],Y=d[1],e=o.ey||"o",m=o.mo||"s",k={b:o.brow,w:"#f6f3ff",i:o.iris[0],I:o.iris[1],n:o.nose,m:o.lip,t:"#fff6ee",r:o.blush,d:"#3a1024"},E,F;
 if(!s.big){
  E={o:o.tall?["bbb..bb","wi...i.","wI...I."]:["bbb..bb","wi...wi"],b:[".......",o.tall?".......":"bbb..bb",o.tall?"bbb..bb":"......."],h:[".b...b.","b.b.b.b"],f:["bb...b.","wbb.bbi","wI...I."],x:["b....b.",".b..b..","b....b."]}[e];
  pmap(s,X,Y,E,k);put(s,X+4,Y+3,k.n);if(o.blush){put(s,X,Y+3,k.r)}
  F={s:["....","mm.."],g:["mttm",".mm."],o:[".dd.",".mm."],t:["....","mmm."],w:["...m","mmm."]}[m];pmap(s,X+2,Y+4,F,k);
 }else{
  E={o:o.tall?["..bbb...bb.",".bbbbb.bbbb",".wwiib..iib",".wwIi...Ii.",".wwii...ii."]:[".bbbbb..bbb","..........."," wwiib..wib"," .wIi....I."],
   b:["...........","..bbb...bb.","...........",".bbbbb..bbb","..nnn...nn."],h:["...........","..bbb...bb.",".bbnbb.bbbb",".b...b.b..b"],
   f:[".bbb.....b.","..bbbb.bbb.",".wwiib..iib",".wwIi...Ii."],x:[".b......b..","..bb..bb...","...bb.bb...","..bb..bb...",".b......b.."]}[e];
  pmap(s,X,Y,E,k);pmap(s,X+6,Y+5,["n","n"],k);if(o.blush)pmap(s,X,Y+5,["rr","r."],k);
  F={s:[".....m","mmmm.."],g:["mttttm",".mttm.","..mm.."],o:[".mmm.",".ddm.","..mm."],t:["......","mmmmm."],w:["m....m",".mmmm."]}[m];pmap(s,X+3,Y+7,F,k)}}
function render(s,o){return s.render({ol:OL,noOutline:o&&o.no})}
/* ---------- poses comunes ---------- */
var ST0=[4,4,0],ST1=[-2,4,0];
function pIdle(f){var b=[0,0,.7,1,1,1,.6,0][f],h=[0,0,0,1,1,1,1,0][f];return{an:[-10-b*2,16],af:[12+b*2,22],n:[-9,3,0],f:[17,15,0],lean:0,sq:b*.9,hd:[0,h?.2:0],ey:f===6?"b":"o",mo:"s",ph:f/8,sp:0,k:"idle",i:f}}
function pRun(f,o){o=o||{};var j=(f+6)%12,u=f/12,a=o.arm||46,q=u-.06;
 return{n:[RT[f],RK[f],RF[f]],f:[RT[j],RK[j],RF[j]],air:RA[f%6],lean:o.lean==null?12:o.lean,an:[-8-a*cos1(q),66+22*-cos1(q)],af:[-4+a*cos1(q),74+22*cos1(q)],hd:[0,[0,.8,.8,0,0,0][f%6]],ey:"o",mo:"t",ph:u*2,sp:1,k:"run",i:f}}
function pick(f,t,p){for(var k in t)p[k]=t[k][f]&&t[k][f].slice?t[k][f].slice():t[k][f];return p}
function pAtk(f,t){return pick(f,t,{k:"atk",i:f,ph:.1+f*.17,sp:[-.05,.6,.4,.2,.05][f],lean:[-9,13,15,8,2][f],x:[-2,-1.4,-1.4,-1,0][f],sq:[.8,0,0,.3,0][f],n:[[-4,14,0],[-36,10,-28],[-38,8,-30],[-24,8,-12],[-12,4,0]][f],f:[[20,20,0],[46,44,0],[48,46,0],[34,32,0],[20,17,0]][f],an:[-20,40],af:[20,50],ey:["f","f","f","o","o"][f],mo:["t","g","g","s","s"][f],hd:[[-.6,0],[.8,0],[.8,0],[0,0],[0,0]][f]})}
function pHit(f,t){return pick(f,t||{},{k:"hit",i:f,ph:.3+f*.2,sp:[-.3,-.12][f],lean:[-17,-9][f],x:[-2.4,-1][f],sq:[.6,0][f],n:[[6,24,0],[-4,12,0]][f],f:[[36,8,18],[24,14,6]][f],an:[[48,40],[24,40]][f],af:[[74,30],[40,40]][f],ey:"x",mo:"o",hd:[[-1,.3],[0,0]][f]})}
function pSpc(f,t){return pick(f,t,{k:"spc",i:f,ph:f*.16,sp:0,lean:0,x:0,sq:0,n:[-12,4,0],f:[20,17,0],an:[-10,20],af:[14,30],ey:"f",mo:"g",hd:[0,0]})}
/* efectos planos de neón */
function sq(s,x,y,w,h,c){s.rect(x,y,w,h,c,null,{fx:1,nol:1})}
function arcfx(s,cx,cy,r,a0,a1,w,c){s.fill(function(x,y){var dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy),a=Math.atan2(dx,dy)/RD;if(a<a0-1e-6&&a+360<=a1)a+=360;if(a<a0||a>a1)return false;var k=(a-a0)/(a1-a0);return Math.abs(d-r)<w*(.25+.75*k)},[cx-r-w-1,cy-r-w-1,cx+r+w+1,cy+r+w+1],c,null,{fx:1,nol:1})}
var AH=N.AH={H:{},M:M,T:T,limb:limb,chain:chain,face:face,sheet:sheet,joints:joints,render:render};

/* trazo fino (hebra, costura, pliegue) sobre una pieza ya dibujada */
function str(s,x1,y1,x2,y2,m,t,ik,r){s.cap(x1,y1,x2,y2,r||(s.big?.42:.5),m,PX.flat(t),{on:1,ink:ik})}

/* ===================== ZAFIRA ===================== */
(function(){
var SK=M(["#43203a","#7d4540","#b27049","#d99a63","#f2c791"]),HA=M(["#100b2c","#1a1650","#262a78","#3d4cb0","#7d93ee"]),JK=M(["#17317e","#2059b8","#2b8de6","#5fbcfb","#c4efff"]),
 GO=M(["#6b3420","#b06a1f","#eeb02c","#ffd95e","#fff4b8"]),PA=M(["#15112c","#221c46","#322b63","#463f85","#6a66b0"]),BO=M(["#3b1a2b","#6d3527","#a55f2e","#d08c42","#f0c070"]),SH2=M(["#4a4470","#8f8bb8","#d8d6ee","#f4f2ff","#ffffff"]);
var C={skin:SK,leg:PA,boot:BO,sole:GO,bh:.62,sleeve:JK,cuff:GO,tl:10.2,sw:3.8,lw:[2.5,1.95,1.6]};
function coin(s,x,y,k){var w=[2.5,1.8,.7,1.8][((k%4)+4)%4];s.ell(x,y,w,2.5,GO,sph(x-.5,y-.8,w+.3,2.6,.2),{ink:"coin"});if(w>1.5)str(s,x+.1,y-.9,x+.1,y+.9,GO,1,"coin")}
C.coin=coin;
C.draw=function(s,p,an,f){var J=joints(s,p,C),H=J.H,x=J.ch[0],y=J.ch[1],hx=J.hip[0],hy=J.hip[1],r=p.sp||0,ph=p.ph||0,X=H[0],Y=H[1];
 /* melena larga y ondulada: tres mechones con retraso distinto */
 chain(s,X-3,Y-1,{a:-20-46*r,da:-4+14*r,len:19,n:7,r0:3.7,r1:1,w:13+16*r,ph:ph,lag:.8,m:HA,b:-.42,ink:"hb",bump:.75});
 chain(s,X-3,Y+2,{a:-8-46*r,da:-14+8*r,len:19.5,n:7,r0:3.6,r1:.9,w:9+13*r,ph:ph-.14,lag:.55,m:HA,b:-.15,ink:"hb2",bump:.7});
 chain(s,X-1.6,Y+4,{a:2-40*r,da:-14+2*r,len:14,n:6,r0:2.8,r1:.8,w:8+12*r,ph:ph-.24,lag:.5,m:HA,b:.02,ink:"hb3",bump:.6});
 arm(s,J.fs,J.fa,C,-.42,"af");leg(s,J.fh,J.fl,p.f,C,-.42,"lf");leg(s,J.nh,J.nl,p.n,C,0,"ln");
 /* chamarra corta con ribete */
 s.poly([x-3.8,y-.6,x+3.4,y-.8,x+4.2,y+3.4,hx+3.4,hy+.6,hx+3.9,hy+1.9,hx-4.3,hy+2.1,hx-3.5,hy+.6,x-4.3,y+4],JK,function(a,b){return tone(.7-(a-x+2)*.14-(b-y)*.04)},{ink:"to"});
 s.poly([x+1,y-.8,x+3,y-.8,x+3.2,y+4,hx+2.6,hy+1,hx+2.2,hy+1],SH2,PX.flat(2),{on:1,ink:"to"});
 str(s,x+.6,y-.4,hx+1.6,hy+1.6,GO,3,"to");str(s,x+3.5,y-.2,hx+3.3,hy+1.4,GO,2,"to");
 s.rect(hx-4.6,hy+.8,5.8,1.3,GO,function(a){return a<hx-2?3:2},{on:1,onm:[JK],ink:"to"});
 str(s,hx-1.8,y+4.6,hx-.6,y+5.4,JK,1,"to");
 /* cabeza */
 limb(s,x+.4,y+.4,X+.6,Y+4,1.4,1.4,SK,-.36,{ink:"nk"});
 s.ell(X+1.4,Y+.6,5.3,5.2,SK,sph(X+1.6,Y-1,6.8,7.2,.36),{ink:"hd"});
 s.poly([X-1,Y+3,X+6.4,Y+2.2,X+5.6,Y+4.6,X+3.8,Y+6.1,X+1,Y+5.6],SK,PX.flat(2),{ink:"hd"});
 face(s,[X,Y+.4],{ey:p.ey,mo:p.mo,brow:"#1a1238",iris:["#9a66ff","#46259c"],nose:T(SK,1),lip:"#7a2c3e",blush:"#cc7a5c",tall:1});
 /* pelo: casco con raya en medio, ondas a los lados */
 s.ell(X-.8,Y-1.6,6.4,5.6,HA,sph(X-2.8,Y-4.4,7.6,6.8,-.02),{ink:"ht",clip:function(a,b){return b<Y-1.2||a<X-.9}});
 s.ell(X-4.6,Y+2.6,2.6,4.4,HA,sph(X-5.4,Y,3.2,5.6,.02),{ink:"ht"});
 s.poly([X+2.4,Y-5.4,X+5.4,Y-4,X+6.8,Y-.6,X+6.9,Y+2.6,X+5.7,Y+.4,X+4.4,Y-1.4],HA,PX.flat(2),{ink:"ht"});
 str(s,X-5.6,Y-2.6,X-2.8,Y-6,HA,3,"ht");str(s,X-3.6,Y-5.6,X-1,Y-6.6,HA,4,"ht");str(s,X-4.4,Y+.6,X-5.4,Y+4.6,HA,3,"ht");str(s,X-2.6,Y+.8,X-3.2,Y+5.6,HA,1,"ht");str(s,X+1.4,Y-6.4,X-.2,Y-3.6,HA,1,"ht");
 /* diadema de tres picos con gema */
 s.poly([X-4.6,Y-2.2,X-1.2,Y-3.6,X-.5,Y-5.4,X+.9,Y-3.9,X+2.6,Y-7.9,X+3.9,Y-3.8,X+5.6,Y-5.2,X+5.8,Y-2.8,X+6.1,Y-1.8,X+5.8,Y-1,X+3,Y-2.4,X-4.8,Y-1.1],GO,function(a){return a<X+1.6?3:a<X+3.4?4:2},{ink:"di"});
 var g=dev(s,X+2.6,Y-3.4);if(s.big)pmap(s,g[0]-1,g[1]-1,["ab","bc"],{a:"#ffd0dc",b:"#ff4f7a",c:"#b01f55"});else put(s,g[0],g[1],"#ff4f7a");
 s.ell(X-1.5,Y+4.6,.95,1.3,GO,PX.flat(3),{ink:"er"});
 if(p.coin)coin(s,p.coin[0]===undefined?0:J.fa.h[0]+p.coin[0],J.fa.h[1]+p.coin[1],p.coin[2]);
 if(p.rain>0&&p.rain<5){var q=p.rain,R0=[[-11,6],[9,5],[-6,2],[14,9]];for(var i=0;i<4;i++){var cy=R0[i][1]+[0,4,0,2,8][q]*(i%2?1:.7);coin(s,X+R0[i][0],cy,i+q)}}
 arm(s,J.ns,J.na,C,.02,"an")};
C.pose=function(an,f){var p;if(an==="run"){p=pRun(f);return p}
 if(an==="atk"){p=pAtk(f,{an:[[-30,30],[-50,30],[-46,30],[-30,30],[-12,20]],x:[-2,-4,-4,-2,0],af:[[60,95],[78,14],[84,8],[60,40],[34,66]]});if(f===1)p.coin=[3.4,-1.6,0];if(f===2)p.coin=[6.4,-1.6,1];return p}
 if(an==="spc"){p=pSpc(f,{sq:[1.4,0,0,0,0,.6],air:[0,0,1.6,1.2,0,0],n:[[-6,30,0],[-10,4,0],[-14,6,-30],[-14,6,-26],[-12,4,0],[-8,14,0]],f:[[34,46,0],[16,8,0],[22,34,-10],[22,34,-10],[20,17,0],[24,28,0]],an:[[-34,30],[-120,-20],[-150,-14],[-154,-12],[-140,-16],[-30,30]],af:[[30,60],[120,20],[150,12],[154,10],[140,16],[34,60]],ey:["b","f","h","h","h","o"],mo:["s","g","g","g","g","s"],hd:[[0,.8],[0,0],[0,-.4],[0,-.4],[0,0],[0,.3]]});p.rain=f;p.sp=[-.1,0,.15,.05,0,0][f];return p}
 if(an==="hit")return pHit(f);
 p=pIdle(f);p.af=[30,72];p.mo="s";p.coin=[1.6,-3.2-[0,1.4,2.6,3.2,3.2,2.6,1.4,0][f],f];return p};
AH.H.zafira=C})();

/* ===================== TURBO ===================== */
(function(){
var RE=M(["#4a0f2e","#9c1c3e","#e23140","#ff6a55","#ffc0a0"]),WH=M(["#4b4878","#9a98c6","#dedef2","#f6f5ff","#ffffff"]),VI=M(["#0d3a5c","#128aa8","#2ce0f0","#8ff6ff","#f0ffff"]),ME=M(["#23213f","#4b4d72","#8287a8","#b8bed6","#eef2ff"]),BK=M(["#0e0b1e","#1c1936","#2e2b50","#474573","#6d6ca0"]),YE=M(["#7a3a1e","#c77a1c","#ffc928","#ffe36e","#fff7c0"]),SK=M(["#5e2c38","#a8604c","#e8a67c","#ffd0a6","#ffe9cf"]);
var C={skin:SK,leg:RE,shin:RE,boot:WH,sole:RE,bh:.5,sleeve:RE,fore:RE,cuff:WH,hand:BK,tl:10.2,sw:4.1,lw:[2.6,2.1,1.8],aw:[2.2,1.8,1.6]};
C.draw=function(s,p){var J=joints(s,p,C),H=J.H,x=J.ch[0],y=J.ch[1],hx=J.hip[0],hy=J.hip[1],X=H[0],Y=H[1],A=-(p.lean||0),fl=p.fl==null?.35:p.fl,i;
 /* propulsor de dos toberas con flama */
 var bx=x-5.6,by=y+4,a0=(p.lean||0)*1.1,dn=dir(-a0-(p.sp?16:0));
 for(i=0;i<2;i++){var ox=(i?1.7:-1.7),oc=Math.cos(A*RD),os=Math.sin(A*RD),fx=bx+ox*oc+4.6*os,fy=by-ox*os+4.6*oc,L=(3.2+[0,1.4,.4,1.8][(p.i*3+i)%4])*fl*2.1;
  limb(s,fx,fy,fx+dn[0]*L,fy+dn[1]*L,1.6,.4,"#ff7a1f",9,{fx:1,ink:"fl"});if(fl>.2)limb(s,fx,fy,fx+dn[0]*L*.62,fy+dn[1]*L*.62,1,.3,"#ffe36e",9,{fx:1,ink:"fl"})}
 rpoly(s,bx,by,A,[-3.6,-4,-2.6,-5.2,2.8,-5.2,3.6,-4,3.6,2.6,-3.6,2.6],ME,function(u,v){return tone(.62-(u-bx+2)*.13-(v-by)*.05)},{ink:"jp"});
 rpoly(s,bx,by,A,[-3.3,2.6,-.4,2.6,-.1,4.8,-3.6,4.8],BK,PX.flat(3),{ink:"jp2"});rpoly(s,bx,by,A,[.4,2.6,3.3,2.6,3.6,4.8,.1,4.8],BK,PX.flat(2),{ink:"jp2"});
 rpoly(s,bx,by,A,[-3.6,-1.6,3.6,-1.6,3.6,-.2,-3.6,-.2],RE,PX.flat(2),{on:1,ink:"jp"});
 arm(s,J.fs,J.fa,C,-.42,"af");leg(s,J.fh,J.fl,p.f,C,-.42,"lf");leg(s,J.nh,J.nl,p.n,C,0,"ln");
 /* traje de carreras: rojo con peto blanco y cinturón */
 s.poly([x-4,y-.6,x+3.6,y-.8,x+4,y+4,hx+3.4,hy+1.4,hx-3.6,hy+1.6,x-4.2,y+4],RE,function(a,b){return tone(.6-(a-x+2)*.12-(b-y)*.035)},{ink:"to"});
 s.poly([x-.6,y-.8,x+3.8,y-.8,x+4,y+4.2,x+1.6,y+5.4,x-1,y+3.4],WH,function(a){return a>x+2.8?1:2},{on:1,ink:"to"});
 str(s,x+.6,y+1.6,x+2.8,y+1.6,YE,2,"to");str(s,x+1.4,y+1.4,x+1,y+3.8,YE,2,"to");
 s.rect(hx-4.4,hy-.5,9,1.5,BK,function(a){return a<hx?2:1},{on:1,ink:"to"});sq(s,hx+.8,hy-.5,1.4,1.4,"#ffd95e");
 limb(s,x+.4,y+.2,X+.4,Y+4,1.7,1.7,BK,-.1,{ink:"nk"});
 /* casco integral */
 s.ell(X+.4,Y-.6,6.8,6.5,RE,sph(X-1.4,Y-2.8,8.2,8.2,.1),{ink:"hd"});
 s.poly([X+.6,Y+1.6,X+7.2,Y+1.4,X+7.4,Y+4.4,X+5.4,Y+6,X+1,Y+5.8],WH,function(a,b){return b>Y+4.4?1:a>X+5.6?2:3},{ink:"hd"});
 str(s,X+4.4,Y+4,X+6.4,Y+4,BK,1,"hd");
 s.poly([X-1.4,Y-7,X+1.2,Y-7.2,X+4.6,Y-3.2,X+2.2,Y-3],WH,function(a,b){return b<Y-5?3:2},{on:1,ink:"hd"});
 s.poly([X-6.6,Y-3.6,X-9.4,Y-6,X-7.4,Y-6,X-3.4,Y-6.2],RE,PX.flat(1),{ink:"fin"});
 /* visor con ojos legibles */
 s.poly([X-.6,Y-2.6,X+6.6,Y-3,X+7.6,Y-.6,X+7.4,Y+2,X+1,Y+2.4,X-1,Y+.4],VI,function(a,b){return b<Y-1.6?3:a>X+6?1:2},{ink:"vi"});
 var d=dev(s,X,Y),E=p.ey||"o",k={d:"#0b2440",w:"#ffffff",c:"#0f7f9c"};
 if(!s.big)pmap(s,d[0]+1,d[1]-2,{o:["ww....",".d..d.",".d..d."],b:["ww....","......","dd..dd"],h:["......","dd.dd.","......"],f:["dd..d.",".dd.dd","......"],x:["d.d.dd",".d...d","d.d.dd"]}[E],k);
 else pmap(s,d[0]+1,d[1]-3,{o:[".www......","ww........",".ddd..dd..",".dwd..dw..",".ddd..dd..",".ccc..cc.."],b:[".www......","..........","..........",".ddd..ddd.","..........",".........."],h:["..........","..........","..d....d..",".d.d..d.d.","..........",".........."],f:[".www......","dd......dd",".ddd..ddd.",".dwd..dw..","..dd..dd..",".........."],x:["..........","d..d..d..d",".dd....dd.",".dd....dd.","d..d..d..d",".........."]}[E],k);
 if(p.burst){for(i=0;i<3;i++){var uy=hy+[-6,-1,4][i];sq(s,x-13-[0,3,1][(i+p.i)%3],uy,[5,4,6][i],.9,i%2?"#ffd95e":"#ff9a3c")}}
 arm(s,J.ns,J.na,C,.02,"an")};
C.pose=function(an,f){var p;if(an==="run"){p=pRun(f,{lean:16,arm:50});p.fl=.95;return p}
 if(an==="atk"){p=pAtk(f,{lean:[-6,22,24,12,2],an:[[20,90],[-60,20],[-64,14],[-40,30],[-10,16]],af:[[50,80],[-30,30],[-34,24],[0,40],[12,22]]});p.fl=[.2,1.5,1.35,.7,.4][f];p.burst=f===1||f===2;return p}
 if(an==="spc"){p=pSpc(f,{lean:[4,26,46,48,40,12],x:[-1,-2,-4,-4,-3,0],sq:[1.6,0,0,0,0,.4],air:[0,0,3,3.4,2.4,0],n:[[24,64,0],[-30,14,-24],[-58,6,-70],[-62,8,-72],[-54,10,-60],[-8,16,0]],f:[[48,82,0],[30,40,0],[-34,20,-60],[-38,16,-62],[-24,30,-50],[28,30,0]],an:[[-30,60],[-50,20],[-76,6],[-78,4],[-70,10],[-20,40]],af:[[30,80],[70,30],[112,4],[114,2],[100,10],[24,50]],hd:[[0,.6],[0,0],[1.6,1.2],[1.8,1.2],[1.2,.8],[0,0]]});p.fl=[.1,1.1,1.8,2,1.5,.5][f];p.burst=f>1&&f<5;p.sp=f>0&&f<5?1:0;return p}
 if(an==="hit"){p=pHit(f);p.fl=.12;return p}
 p=pIdle(f);p.fl=[.3,.42,.34,.26,.36,.44,.3,.38][f];p.an=[-22-(f>2&&f<6?2:0),58];p.af=[20,46];return p};
AH.H.turbo=C})();

/* ===================== GLITCHY ===================== */
(function(){
var SK=M(["#0f3a45","#1f8068","#55dc9c","#9ff7c0","#e0ffe8"]),HA=M(["#25104a","#4a2194","#7a40e2","#a97aff","#dcc0ff"]),HO=M(["#0c3d2e","#168a48","#2fe37a","#92ffae","#e6ffdc"]),CL=M(["#141030","#272052","#40387e","#6054ae","#8f82dc"]),PA=M(["#0c0a1e","#1a1636","#2b2652","#433a78","#675aa8"]),MG="#ff3db8",CY="#2cf5ff",GR="#3dff7a";
var C={skin:SK,leg:PA,boot:CL,sole:HO,bh:.45,sleeve:CL,fore:SK,hand:SK,tl:10,sw:3.8,lw:[2.4,1.9,1.6],aw:[2.2,1.6,1.4]};
C.draw=function(s,p){var J=joints(s,p,C),H=J.H,x=J.ch[0],y=J.ch[1],hx=J.hip[0],hy=J.hip[1],X=H[0],Y=H[1],r=p.sp||0,ph=p.ph||0,w=sin1(ph)*1.2,i;
 /* mechones de atrás en pico */
 var bk=-6*r+w*.6;s.poly([X-3,Y-5,X-8.6+bk*.5,Y-4+w*.3,X-6.6+bk*.3,Y-1.6,X-10.4+bk,Y+1.2-r*2+w*.6,X-6.8+bk*.4,Y+2,X-8.6+bk,Y+6.6-r*4+w,X-3,Y+5.4,X-1,Y],HA,function(a,b){return tone(.05-(b-Y)*.06)},{ink:"hb"});
 arm(s,J.fs,J.fa,C,-.42,"af");leg(s,J.fh,J.fl,p.f,C,-.42,"lf");leg(s,J.nh,J.nl,p.n,C,0,"ln");
 /* sudadera rota: orilla en picos que ondean */
 var hw=-3*r+w*.5;s.poly([x-3.8,y-.8,x+3.4,y-.8,x+4,y+4,hx+3.6,hy+.8,hx+4+hw*.2,hy+3.4,hx+2.2+hw*.3,hy+1.8,hx+.8+hw*.5,hy+4,hx-.8+hw*.5,hy+2,hx-2.6+hw*.8,hy+4.6,hx-3.2+hw*.6,hy+2.2,hx-5+hw,hy+3.4,hx-3.8,hy,x-4.2,y+4],CL,function(a,b){return tone(.56-(a-x+2)*.13-(b-y)*.03)},{ink:"to"});
 s.poly([x-.4,y+3,x+2.6,y+3,x+2.6,y+5.4,x+1.6,y+5.4,x+1.6,y+4.4,x+.6,y+4.4,x+.6,y+5.4,x-.4,y+5.4],GR,null,{fx:1,on:1,ink:"to"});
 str(s,x+3,y-.4,hx+2.6,hy+.6,HO,2,"to");str(s,hx-4.6,hy+2.6,hx+3.4,hy+1.4,HO,1,"to");str(s,x-2.4,y+5.6,x-1,y+7,CL,0,"to");str(s,hx-3,hy-1,hx-1,hy-.8,SK,2,"to");
 limb(s,x+.4,y+.2,X+.6,Y+4,1.4,1.4,SK,-.36,{ink:"nk"});
 s.poly([x-2.8,y-1.4,x+3.2,y-1.6,x+3.6,y+.6,x+.8,y+1.8,x-3,y+.8],CL,function(a){return a<x?3:2},{ink:"co"});
 s.ell(X+1.4,Y+.6,5.3,5.2,SK,sph(X+1.6,Y-1,6.8,7.2,.3),{ink:"hd"});s.poly([X-1,Y+3,X+6.4,Y+2.2,X+5.4,Y+4.6,X+3.4,Y+6.3,X+1,Y+5.6],SK,PX.flat(2),{ink:"hd"});
 s.poly([X-1.6,Y+.2,X-4.6,Y-1.4,X-3.2,Y+3],SK,PX.flat(1),{ink:"oj"});
 face(s,[X,Y+.4],{ey:p.ey,mo:p.mo,brow:"#2a1050",iris:["#ff3db8","#a01470"],nose:T(SK,1),lip:"#125a50",tall:1});
 if((p.mo||"s")==="s"||p.mo==="g"){var m=dev(s,X,Y+.4);put(s,m[0]+(s.big?7:4),m[1]+(s.big?8:5)+(p.mo==="g"?0:0),"#ffffff")}
 /* cuernos curvos */
 limb(s,X-2.6,Y-4.4,X-4.4,Y-8,1.5,1.1,HO,-.05,{ink:"h1"});limb(s,X-4.4,Y-8,X-3.2,Y-10.6,1.1,.45,HO,.1,{ink:"h1"});
 limb(s,X+3,Y-4.6,X+4.8,Y-8,1.4,1,HO,-.25,{ink:"h2"});limb(s,X+4.8,Y-8,X+4,Y-10.4,1,.45,HO,-.1,{ink:"h2"});
 /* fleco en picos */
 s.poly([X-5.8,Y+3.6,X-6.6,Y-1.6,X-4.6,Y-5.4,X-.6,Y-7.2,X+3.6,Y-6.4,X+6.6,Y-3.4,X+7.2,Y+.8,X+5.4,Y-1.2,X+4.6,Y+.4,X+3.4,Y-1.8,X+1.6,Y+.2,X+.8,Y-1.8,X-1,Y+.8,X-1.8,Y-.6,X-3.4,Y+1.6,X-3.8,Y+5],HA,sph(X-2.4,Y-5,8.4,8.6,-.02),{ink:"ht"});
 str(s,X-3.6,Y-5,X-1,Y-6.2,HA,4,"ht");str(s,X-5.2,Y-2.6,X-4.6,Y-.4,HA,3,"ht");str(s,X+1.6,Y-6,X+.8,Y-2.6,HA,1,"ht");str(s,X-1.6,Y-4.6,X-2.6,Y-1.4,HA,1,"ht");
 /* pixeles que se le desprenden (cuadros de 2×2, nunca huérfanos) */
 var Q=[[-9,9,CY],[-11,14,MG],[-8,18,GR],[7.5,12,MG]];for(i=0;i<4;i++){var u=((p.i||0)*.13+i*.31)%1;if(i===3&&r)continue;if(u<.82)sq(s,Math.round(X+Q[i][0]-r*5*(.4+u)),Math.round(Y+Q[i][1]-u*4),2,2,Q[i][2])}
 if(p.claw)for(i=0;i<3;i++)arcfx(s,x+6.4,y+3,6.4+i*2.3,48+i*3,[0,146,128][p.claw],.85,[GR,CY,MG][i]);
 arm(s,J.ns,J.na,C,.02,"an")};
C.post=function(cv,an,f,big){f=Math.floor(f);if(an==="idle"&&f!==3)return cv;var A={spc:[1,3,6,9,5,1],hit:[4,2],idle:[0,0,0,1]}[an];if(!A)return cv;var a=A[f];if(!a)return cv;var W=cv.width,o=mk(W,W),g=o.getContext("2d"),h=big?5:3,k=big?1.5:1,cy=PX.flash(cv,"#2cf5ff"),mg=PX.flash(cv,"#ff3db8");
 for(var Y=0,i=0;Y<W;Y+=h,i++){var r=((i*2654435761+f*977)>>>0)%100/100,d=an==="idle"?(i===6?2:0):Math.round((r-.5)*2*a*k);if(an==="spc"&&a>5&&r>.72)continue;if(Math.abs(d)>1&&an!=="idle"){g.drawImage(d>0?cy:mg,0,Y,W,h,d+(d>0?2:-2),Y,W,h)}g.drawImage(cv,0,Y,W,h,d,Y,W,h)}return o};
C.pose=function(an,f){var p;if(an==="run"){p=pRun(f,{lean:17,arm:40});p.mo="s";return p}
 if(an==="atk"){p=pAtk(f,{an:[[-140,-30],[76,24],[88,10],[50,30],[0,30]],af:[[40,80],[-10,60],[-14,60],[10,50],[14,30]]});p.claw=[0,1,2,0,0][f];return p}
 if(an==="spc")return pSpc(f,{sq:[1.6,.4,0,0,.4,.8],n:[[4,40,0],[-6,10,0],[-12,4,0],[-12,4,0],[-6,10,0],[0,30,0]],f:[[40,60,0],[22,22,0],[20,17,0],[20,17,0],[22,22,0],[34,48,0]],an:[[-30,60],[-60,30],[-90,10],[-90,10],[-60,30],[-20,40]],af:[[40,80],[70,30],[92,8],[92,8],[70,30],[20,40]],ey:["f","f","h","h","f","o"]});
 if(an==="hit")return pHit(f);
 p=pIdle(f);p.lean=5;p.an=[-14,34+(f>2&&f<6?4:0)];p.af=[26,54];return p};
AH.H.glitchy=C})();

/* ===================== BOMBO ===================== */
(function(){
var SK=M(["#2a1424","#56302f","#85503a","#b27a55","#dcae80"]),HA=M(["#0d0918","#1b142c","#2e2446","#4d3c6c","#7c66a4"]),YE=M(["#7a3520","#cc7a1c","#ffc52a","#ffe26c","#fff8c4"]),PI=M(["#5a0f48","#b01f70","#ff3f9a","#ff86bf","#ffd0e6"]),CY=M(["#0d3f5e","#1690a8","#2ce6ee","#92fbff","#eaffff"]),PA=M(["#151230","#26204f","#3b3376","#5b51a4","#877ed0"]),WH=M(["#4b4878","#9a98c6","#dedef2","#f6f5ff","#ffffff"]),BB=M(["#120d28","#261c4c","#3f3176","#6350a8","#9180d8"]);
var C={skin:SK,leg:PA,boot:WH,sole:PI,bh:.3,sleeve:YE,cuff:PI,hand:SK,tl:10.2,sw:4.6,lw:[3,2.7,2.3],aw:[2.5,2.2,1.7]};
function box(s,x,y,a,k){rpoly(s,x,y,a,[-5.4,-3.4,5.4,-3.4,5.4,3.6,-5.4,3.6],BB,function(u,v){return tone(.5-(u-x)*.05-(v-y)*.09)},{ink:"bb"});rpoly(s,x,y,a,[-3.4,-3.4,-3.4,-5,3.4,-5,3.4,-3.4,2.4,-3.4,2.4,-4.1,-2.4,-4.1,-2.4,-3.4],BB,PX.flat(3),{ink:"bb"});
 for(var i=0;i<2;i++){var o=i?2.8:-2.8,c=Math.cos(a*RD),n=Math.sin(a*RD),q=2+(k||0)*.5;s.ell(x+o*c+.6*n,y-o*n+.6*c,q,q,i?CY:PI,sph(x+o*c-.6,y-o*n,2.6,2.6,.1),{ink:"bb"});s.ell(x+o*c+.6*n,y-o*n+.6*c,.8,.8,BB,PX.flat(0),{ink:"bb"})}
 rpoly(s,x,y,a,[-1,-2.6,1,-2.6,1,-1.8,-1,-1.8],"#ffd95e",null,{fx:1,on:1,ink:"bb"})}
C.draw=function(s,p){var J=joints(s,p,C),H=J.H,x=J.ch[0],y=J.ch[1],hx=J.hip[0],hy=J.hip[1],X=H[0],Y=H[1],r=p.sp||0,ph=p.ph||0,w=sin1(ph),i,b=p.box||[0,5,0];
 var B=[J.fa.h[0]+b[0],J.fa.h[1]+b[1]];
 arm(s,J.fs,J.fa,C,-.42,"af");if(!p.up)box(s,B[0]+1.4,B[1],b[2]||0,p.beat);leg(s,J.fh,J.fl,p.f,C,-.42,"lf");leg(s,J.nh,J.nl,p.n,C,0,"ln");
 /* chamarra bomber */
 s.poly([x-4.8,y-.4,x-3,y-1.2,x+3.6,y-1.2,x+4.8,y+.2,x+5,y+5,hx+4,hy+1.6,hx-4.4,hy+1.9,x-5.2,y+5],YE,function(a,q){return tone(.62-(a-x+2)*.115-(q-y)*.03)},{ink:"to"});
 s.poly([x+.4,y-1.2,x+3.2,y-1.2,x+3,y+4,x+2.2,y+7,x+1.4,y+5],PA,PX.flat(1),{on:1,ink:"to"});
 s.poly([hx-5.4,hy+.2,hx+5,hy-.2,hx+5,hy+1.6,hx-5.4,hy+2],PI,function(a){return a<hx-1?3:2},{on:1,ink:"to"});
 str(s,x-3.6,y+4,x-1.6,y+3.6,YE,1,"to");str(s,x+.8,y+1.4,x+2.8,y+1.8,YE,4,"to");
 limb(s,x+.6,y+.4,X+.6,Y+4,1.6,1.6,SK,-.36,{ink:"nk"});
 /* afro con bultos */
 var ax=X-1.4-r*1.4,ay=Y-2.4+(p.af2||0);s.ell(ax,ay,8.2,7,HA,sph(ax-2.4,ay-3,9.6,8.6,-.1),{ink:"hb"});
 [[-7,2.6,2.6],[-7.6,-1.6,2.6],[-5,-5.2,2.7],[-.8,-6.6,2.8],[3.8,-5.6,2.6],[6.8,-2.6,2.4]].forEach(function(q){s.ell(ax+q[0],ay+q[1]+w*.25,q[2],q[2],HA,sph(ax+q[0]-.8,ay+q[1]-1,q[2]+.6,q[2]+.6,-.12),{ink:"hb"})});
 s.ell(X+1.4,Y+1,5.2,5,SK,sph(X+1.6,Y-1,6.8,7.2,.3),{ink:"hd"});s.poly([X-1,Y+3,X+6.4,Y+2.4,X+5.8,Y+4.8,X+3.8,Y+6.3,X+.6,Y+5.8],SK,PX.flat(2),{ink:"hd"});
 face(s,[X,Y+.6],{ey:p.ey,mo:p.mo,brow:"#140c20",iris:["#7a3f22","#2c1410"],nose:T(SK,1),lip:"#5a1f30"});
 s.poly([X-3.4,Y+1,X-3.4,Y-2.6,X-.4,Y-4.4,X+3,Y-4.2,X+6,Y-3,X+7,Y-1,X+5.4,Y-1.6,X+2.6,Y-2.6,X-.4,Y-1.8,X-1.6,Y+.2,X-1.8,Y+2],HA,PX.flat(1),{ink:"hf"});
 /* audífonos: diadema rosa y copa cian */
 for(i=0;i<9;i++){var t0=-1.32+i*.29,t1=t0+.29;limb(s,ax+1.2+Math.sin(t0)*7.2,ay+1-Math.cos(t0)*7.6,ax+1.2+Math.sin(t1)*7.2,ay+1-Math.cos(t1)*7.6,.95,.95,PI,i<4?.2:-.2,{ink:"di",clip:function(a,b){return a<X+4.6}})}
 s.ell(X-2.8,Y+1.6,2.7,3.1,PI,sph(X-3.6,Y+.6,3.2,3.6,0),{ink:"cu"});s.ell(X-2.5,Y+1.7,1.5,1.9,CY,PX.flat(2),{ink:"cu"});s.ell(X-2.9,Y+1.1,.7,.8,CY,PX.flat(4),{ink:"cu"});
 if(p.up){box(s,x+1.4,p.up,0,p.beat)}
 if(p.wave){var c=p.up?[x+1.4,p.up]:B;for(i=0;i<p.wave;i++){var R2=8.4+i*2.8;arcfx(s,c[0]+(p.up?0:1.6),c[1],p.up?R2:6.2+i*2.2,p.up?-112:62,p.up?-72:118,.7,i%2?"#2ce6ee":"#ff3f9a");if(p.up)arcfx(s,c[0],c[1],R2,72,112,.7,i%2?"#2ce6ee":"#ff3f9a")}}
 arm(s,J.ns,J.na,C,.02,"an")};
C.pose=function(an,f){var p;if(an==="run"){p=pRun(f,{lean:10,arm:40});p.af=[12+10*cos1(f/12),34];p.box=[1,4.6,[4,8,4,-2,-6,-2][f%6]];p.mo="g";return p}
 if(an==="atk"){p=pAtk(f,{x:[-3,-3.6,-3.6,-2,0],an:[[-10,80],[50,50],[56,44],[30,40],[-6,24]],af:[[20,110],[46,62],[50,58],[40,50],[20,40]],lean:[-9,8,9,5,1]});p.box=[[-1,1.6,-8],[1.4,.6,0],[2,.6,0],[1.4,3,0],[1,4.6,0]][f];p.beat=[0,1.4,1,.4,0][f];p.wave=[0,1,3,1,0][f];return p}
 if(an==="spc"){p=pSpc(f,{sq:[1.8,0,0,.8,0,1],n:[[6,44,0],[-10,4,0],[-12,4,0],[-4,22,0],[-12,4,0],[-2,20,0]],f:[[42,62,0],[18,12,0],[20,17,0],[28,36,0],[20,17,0],[28,36,0]],an:[[20,60],[-160,-14],[-164,-10],[-160,-14],[-164,-10],[-20,40]],af:[[34,40],[156,14],[160,10],[156,14],[160,10],[24,40]],ey:["b","f","h","h","h","o"],mo:["t","g","g","g","g","s"],hd:[[0,.8],[0,0],[0,.4],[0,.8],[0,.4],[0,0]]});p.box=[1,4.4,0];if(f>0&&f<5)p.up=[0,6.4,5.2,6.6,5.2][f];p.beat=[0,0,1.5,.4,1.5,0][f];p.wave=[0,0,3,1,3,0][f];return p}
 if(an==="hit"){p=pHit(f);p.box=[0,4.6,14];return p}
 p=pIdle(f);var bt=[0,.8,0,.8,0,.8,0,.8][f];p.hd=[0,bt];p.sq=bt*.5;p.an=[-16,46];p.af=[18,28];p.box=[1,4.8,0];p.beat=bt;p.mo=f%4<2?"s":"g";return p};
C.box=box;AH.H.bombo=C})();

/* ===================== GRAFI ===================== */
(function(){
var SK=M(["#6a3040","#b86a52","#efac80","#ffd2a6","#ffeccf"]),HA=M(["#2c1254","#572494","#8b45e0","#bb80ff","#e8ccff"]),GR=M(["#0d3b3a","#187a52","#2dc66c","#78f090","#d4ffc8"]),OV=M(["#161a50","#25389a","#3c62d8","#6d97f8","#b6d2ff"]),TE=M(["#5a4a80","#a898cc","#ece6fa","#ffffff","#ffffff"]),BO=M(["#4e0f3c","#a01f5e","#f0438e","#ff86b8","#ffd0e4"]),CA2=M(["#1b3050","#3c7a98","#7fd0e0","#c8f6fa","#ffffff"]),PIK="#ff4fd8",YEL="#ffd95e",CYA="#2cf5ff",LIM="#9dff5c";
var C={skin:SK,leg:OV,boot:BO,sole:TE,bh:.42,sleeve:TE,fore:SK,hand:SK,tl:10,sw:3.7,lw:[2.6,2.2,1.9],aw:[2.1,1.6,1.4]};
function can(s,x,y,a){rpoly(s,x,y,a,[-1.5,-3.2,1.5,-3.2,1.5,3.4,-1.5,3.4],CA2,function(u){return u<x-.4?4:u<x+.6?2:1},{ink:"can"});rpoly(s,x,y,a,[-1.5,-.8,1.5,-.8,1.5,1.4,-1.5,1.4],PIK,null,{fx:1,on:1,ink:"can"});rpoly(s,x,y,a,[-.9,-4.8,.9,-4.8,.9,-3.2,-.9,-3.2],PIK,null,{fx:1,ink:"can"})}
function stain(s,x,y,c,k){sq(s,x,y,k?2:1.4,1,c);sq(s,x+(k?0:.6),y+1,1,1,c)}
C.draw=function(s,p){var J=joints(s,p,C),H=J.H,x=J.ch[0],y=J.ch[1],hx=J.hip[0],hy=J.hip[1],X=H[0],Y=H[1],r=p.sp||0,ph=p.ph||0,i;
 if(p.arc)for(i=0;i<4;i++)arcfx(s,x+1,y+3,19-i*2.1,p.arc[0],p.arc[1],1.35,[PIK,YEL,LIM,CYA][i]);
 /* trenza larga */
 var tp=chain(s,X-3.6,Y+2.4,{a:-22-44*r,da:14+6*r,len:19,n:8,r0:2.5,r1:1.5,w:8+16*r,ph:ph,lag:.7,m:HA,b:-.05,ink:"hb",bump:.75}),e=tp[8],e0=tp[7];
 for(i=1;i<8;i++){var a=tp[i],b=tp[i-1];str(s,a[0]-.8,a[1]-.6,a[0]+1,a[1]+.4,HA,i%2?1:3,"hb")}
 limb(s,e[0],e[1],e[0]+(e[0]-e0[0])*.35,e[1]+(e[1]-e0[1])*.35,1.7,1.5,BO,0,{ink:"li"});limb(s,e[0]+(e[0]-e0[0])*.6,e[1]+(e[1]-e0[1])*.6,e[0]+(e[0]-e0[0])*1.5,e[1]+(e[1]-e0[1])*1.5,1.5,.5,HA,.1,{ink:"hb"});
 arm(s,J.fs,J.fa,C,-.36,"af");if(p.can)can(s,J.fa.h[0]+p.can[0],J.fa.h[1]+p.can[1],p.can[2]||0);
 leg(s,J.fh,J.fl,p.f,C,-.42,"lf");leg(s,J.nh,J.nl,p.n,C,0,"ln");
 var kn=J.nl.k;s.ell(kn[0]+.4,kn[1]+.2,1.3,1,YEL,null,{fx:1,on:1,onm:[OV],ink:"ln"});
 /* playera + overol manchado */
 s.poly([x-3.6,y-.8,x+3.4,y-.8,x+3.9,y+4,hx+3.4,hy+1.4,hx-3.6,hy+1.6,x-4,y+4],TE,function(a){return a<x-1?2:a<x+2?3:1},{ink:"to"});
 s.poly([x-1.8,y+2.2,x+3.2,y+2,x+3.8,y+5,hx+3.8,hy+1.4,hx-4,hy+1.7,x-4,y+6.2,x-2.4,y+5.2],OV,function(a,b){return tone(.56-(a-x+2)*.13-(b-y)*.02)},{on:1,ink:"to2"});
 str(s,x-1.4,y+2.6,x-2.6,y-.6,OV,3,"to2",.7);str(s,x+2.8,y+2.4,x+2.6,y-.6,OV,2,"to2",.6);
 stain(s,x-.4,y+4.2,PIK,1);stain(s,hx-2.8,hy-1.4,CYA,0);sq(s,x+2,y+6.4,1.2,1.2,YEL);
 limb(s,x+.4,y+.2,X+.6,Y+4,1.35,1.35,SK,-.36,{ink:"nk"});
 s.ell(X+1.4,Y+.6,5.3,5.2,SK,sph(X+1.6,Y-1,6.8,7.2,.36),{ink:"hd"});s.poly([X-1,Y+3,X+6.4,Y+2.2,X+5.6,Y+4.6,X+3.8,Y+6.1,X+1,Y+5.6],SK,PX.flat(2),{ink:"hd"});
 face(s,[X,Y+.4],{ey:p.ey,mo:p.mo,brow:"#3a1870",iris:["#22b877","#0d5a48"],nose:T(SK,1),lip:"#a8385a",blush:"#ff9a8a",tall:1});
 /* pelo: patilla y fleco de lado */
 s.poly([X-4.8,Y-2.6,X-.4,Y-3.4,X-1.2,Y+.6,X-1.8,Y+4.6,X-3.6,Y+6,X-5.4,Y+3],HA,function(a,b){return tone(.6-(a-X+4)*.2-(b-Y)*.04)},{ink:"ht"});
 s.poly([X-1,Y-3.6,X+6.4,Y-3.2,X+7,Y+1.6,X+5.8,Y-.4,X+3.6,Y-1.4,X+.8,Y-.8,X-.8,Y+1],HA,function(a){return a<X+2?3:2},{ink:"ht"});
 /* boina aguada hacia atrás */
 s.poly([X+6.8,Y-3.2,X+5.6,Y-6,X+1.4,Y-7.8,X-3.4,Y-7.9,X-7.6,Y-6,X-9.4,Y-2.6,X-7.8,Y-.8,X-4.6,Y-1.4,X-1,Y-3,X+3,Y-3.4],GR,sph(X-3.4,Y-6.6,9.6,7.4,.02),{ink:"bo"});
 s.poly([X-5.2,Y-1.2,X-1,Y-3.1,X+3,Y-3.6,X+6.9,Y-3.1,X+6.6,Y-2,X+3,Y-2.5,X-.8,Y-2,X-4.8,Y-.1],GR,PX.flat(1),{ink:"bo2"});
 limb(s,X-1.6,Y-7.8,X-2.4,Y-9.4,.8,.7,GR,-.1,{ink:"bo"});str(s,X-6.4,Y-5,X-3,Y-6.6,GR,4,"bo");stain(s,X+1.4,Y-6,PIK,1);
 if(p.spray){var t=J.fa.h,z=p.spray,q=[[3,-4.6,1.7],[5.4,-5.4,2.3],[5.6,-2.4,2],[7.6,-4,2.3],[7.4,-7.2,1.7]];for(i=0;i<Math.min(5,z);i++)s.ell(t[0]+p.can[0]+q[i][0],t[1]+p.can[1]+q[i][1],q[i][2]*.8,q[i][2]*.8,[PIK,"#ff8fe6",CYA,PIK,YEL][i],null,{fx:1,nol:1})}
 arm(s,J.ns,J.na,C,.02,"an")};
C.pose=function(an,f){var p;if(an==="run"){p=pRun(f);p.can=[.8,-.6,-20+[0,10,16,10,0,-6][f%6]];p.mo="g";return p}
 if(an==="atk"){p=pAtk(f,{an:[[-20,60],[-50,40],[-52,40],[-30,40],[-14,30]],af:[[50,100],[70,34],[74,30],[60,40],[30,66]],lean:[-10,9,10,5,1],x:[-3,-5,-5,-3,0]});p.can=[[.4,-1,20],[2,-1,0],[2,-1,0],[1.4,-.8,0],[.8,-.8,-8]][f];p.spray=[0,3,5,2,0][f];return p}
 if(an==="spc"){p=pSpc(f,{sq:[1.4,.4,0,0,0,.4],lean:[-14,-4,6,10,10,2],x:[-1.6,-.6,.4,1.2,1,0],n:[[2,34,0],[-10,8,0],[-20,6,-10],[-30,8,-20],[-28,8,-18],[-10,8,0]],f:[[36,50,0],[22,20,0],[30,28,0],[40,38,0],[38,36,0],[22,20,0]],an:[[-10,60],[-20,60],[-40,50],[-50,40],[-46,40],[-14,30]],af:[[-20,20],[190,6],[140,6],[84,4],[70,8],[30,60]]});p.can=[[-1,1,150],[0,-1.4,10],[1,-1.6,-30],[1.8,-.8,-90],[1.6,-.4,-100],[.8,-.8,-8]][f];p.arc=[null,[176,230],[128,230],[84,230],[80,226],[84,150]][f];p.sp=[-.2,.1,.4,.5,.3,.1][f];return p}
 if(an==="hit"){p=pHit(f);p.can=[1,-1,-40];return p}
 p=pIdle(f);p.af=[28,70];p.can=[.8,-.8-[0,1,0,1,0,0,0,0][f],-8+[0,14,-8,14,0,0,0,0][f]];p.an=[-24,72];return p};
C.can=can;AH.H.grafi=C})();

/* ===================== LUPE ===================== */
(function(){
var SK=M(["#6a3a48","#b4745f","#e9b48e","#ffd9b4","#fff0da"]),HA=M(["#56507e","#9c98c4","#dad8f0","#f8f6ff","#ffffff"]),RB=M(["#0c3c5c","#13808c","#25c8b8","#7cf2d4","#dcfff0"]),SK2=M(["#260f4c","#4a2088","#7739c4","#a86cec","#d8b4ff"]),PI=M(["#5a0f48","#b01f6a","#ff4f96","#ff96c0","#ffd8e8"]),WH=M(["#4b4878","#9a98c6","#dedef2","#f6f5ff","#ffffff"]),GO=M(["#6b3420","#b06a1f","#eeb02c","#ffd95e","#fff4b8"]),CH2=M(["#0d4030","#1a9448","#3be272","#96ffa4","#e6ffd8"]);
var C={skin:SK,leg:WH,boot:WH,bh:.5,sleeve:RB,fore:WH,hand:SK,tl:9.4,sw:3.7,lw:[2,1.8,1.7],aw:[2,1.7,1.4],ex:1.7,al:[4.6,4.4]};
function skate(s,q,g,b,ik){rpoly(s,q.a[0],q.a[1],g[2],[-2.2,1.4,4,1.4,4,2.3,-2.2,2.3],PI,PX.flat(b<0?1:2),{ink:ik});var c=Math.cos(g[2]*RD),n=Math.sin(g[2]*RD);[-1.2,2.9].forEach(function(o){s.ell(q.a[0]+o*c+2.9*n,q.a[1]-o*n+2.9*c,1.15,1.15,GO,PX.flat(b<0?1:3),{ink:ik+"w"})})}
function chancla(s,x,y,a){rpoly(s,x,y,a,[-1.5,-3.6,.2,-4.2,1.7,-3.4,1.6,0,1.3,3.2,-.1,4,-1.5,3.2,-1.7,0],CH2,function(u,v){return tone(.62-(u-x)*.2-(v-y)*.05)},{ink:"cl"});rpoly(s,x,y,a,[-1.7,-.2,0,-2.2,1.6,-.2,1.6,.8,0,-1,-1.7,.8],PI,PX.flat(3),{on:1,ink:"cl"})}
C.draw=function(s,p){var J=joints(s,p,C),H=J.H,x=J.ch[0],y=J.ch[1],hx=J.hip[0],hy=J.hip[1],X=H[0],Y=H[1],r=p.sp||0,ph=p.ph||0,w=sin1(ph),i;
 function flower(a,b,q){s.ell(a,b,q,q,PI,sph(a-.6,b-.6,q+.4,q+.4,.15),{ink:"fw"});s.ell(a,b,q*.4,q*.4,GO,PX.flat(3),{ink:"fw"})}
 if(p.sm)arcfx(s,x+3,y+1,14,p.sm[0],p.sm[1],1.3,"#96ffa4");
 /* chongo */
 s.ell(X-5.4,Y-5.4,3.9,3.7,HA,sph(X-6.4,Y-6.8,4.6,4.4,-.05),{ink:"hb"});str(s,X-7,Y-4.4,X-4,Y-6.6,HA,1,"hb");
 arm(s,J.fs,J.fa,C,-.36,"af");if(p.ch)chancla(s,J.fa.h[0]+p.ch[0],J.fa.h[1]+p.ch[1],p.ch[2]);
 leg(s,J.fh,J.fl,p.f,C,-.36,"lf");skate(s,J.fl,p.f,-.4,"lf");leg(s,J.nh,J.nl,p.n,C,-.05,"ln");skate(s,J.nl,p.n,0,"ln");
 /* falda con vuelo */
 var kn=J.nl.k,kf=J.fl.k,sw=-2.6*r+w*.7,L=Math.min(hx-5.6+sw*1.6,kn[0]-2.8,(J.nl.a[0]+kn[0])/2-1.6),Q=Math.max(hx+5+sw*.4,kf[0]+2.4,kn[0]+2.4),yb=hy+8.4;
 s.poly([hx-3.2,hy-1.6,hx+3.2,hy-1.8,Q,yb-.6,Q-1.6,yb+.4+w*.3,(L+Q)/2+1.4,yb-.4,(L+Q)/2-.4,yb+.9-w*.3,L+2.4,yb-.1,L,yb+.7-r],SK2,function(a,b){var u=(a-hx)/5;return tone(.42-u*.34+.22*Math.sin((a-sw*(b-hy)*.25)*1.7))},{ink:"sk"});
 s.poly([L-.4,yb-1.1-r,Q+.4,yb-2,Q+.4,yb-1.2,L-.4,yb-.3-r],GO,function(a){return a<hx?3:2},{on:1,onm:[SK2],ink:"sk"});
 /* blusa + rebozo cruzado con flecos */
 s.poly([x-3.6,y-.6,x+3.2,y-.8,x+3.8,y+4,hx+3.2,hy-.6,hx-3.2,hy-.4,x-4,y+4],WH,function(a){return a<x-1?3:a<x+2?2:1},{ink:"to"});
 s.poly([x-4.4,y-.2,x-2,y-1.6,x+3,y-1.6,x+4.4,y+.6,x+4,y+3.6,x+1.4,y+5.6,x-1.6,y+7,x-4.8,y+5.4],RB,function(a,b){return tone(.6-(a-x+2)*.12-(b-y)*.03)},{ink:"rb"});
 str(s,x-3.8,y+4,x+3.6,y+1.6,PI,3,"rb",.55);str(s,x-3.4,y+5.4,x+3.4,y+3,GO,3,"rb",.5);str(s,x-1.8,y-1.2,x+1.6,y+1.8,RB,1,"rb");
 chain(s,x-3.8,y+4.4,{a:-26-36*r,da:-4,len:8,n:4,r0:2.2,r1:1.7,w:8+14*r,ph:ph,lag:.5,m:RB,b:-.05,ink:"rb2"}).slice(-1).forEach(function(q){for(i=0;i<3;i++)limb(s,q[0]-1.2+i*1.2,q[1],q[0]-1.6+i*1.2-2*r,q[1]+2.2-r*.8,.5,.4,PI,.1,{ink:"fr"+i})});
 limb(s,x+.4,y,X+.6,Y+4,1.4,1.4,SK,-.36,{ink:"nk"});
 s.ell(X+1.4,Y+.6,5.3,5.1,SK,sph(X+1.6,Y-1,6.8,7.2,.34),{ink:"hd"});s.poly([X-1,Y+3,X+6.4,Y+2.2,X+5.8,Y+4.8,X+3.8,Y+6.1,X+.6,Y+5.7],SK,PX.flat(2),{ink:"hd"});
 face(s,[X,Y+.4],{ey:p.ey,mo:p.mo,brow:p.ey==="f"?"#6a5f8c":"#8a80ac",iris:["#5a3a2a","#2a1610"],nose:T(SK,1),lip:"#a8385a",blush:"#ff9f92"});
 /* lentes dorados */
 var d=dev(s,X,Y+.4);if(!s.big)pmap(s,d[0]-1,d[1]-1,["g...ggg","g......",".......","ggg.gg."],{g:"#eeb02c"});else pmap(s,d[0]-1,d[1],["..........","g.....g...g","g.....ggg.g","g.....g...g","g.....g...g",".ggggg..gg."],{g:"#eeb02c"});
 /* pelo recogido con ondas */
 s.ell(X-.6,Y-2.4,6.3,4.9,HA,sph(X-2.4,Y-4.8,7.4,6.2,.06),{ink:"ht",clip:function(a,b){return b<Y-1-(a>X+1?(a-X-1)*.18:0)||a<X-1.6}});s.ell(X-4,Y+1.6,2.2,3.2,HA,sph(X-4.8,Y,2.8,4,-.05),{ink:"ht"});
 str(s,X-4.6,Y-3,X-1,Y-6,HA,1,"ht");str(s,X-1.6,Y-2.4,X+2,Y-5.4,HA,1,"ht");str(s,X+1.8,Y-2.6,X+4.4,Y-4,HA,1,"ht");
 flower(X-3.4,Y-6.2,1.9);flower(X-.2,Y-7.4,1.7);flower(X-6.6,Y-3.2,1.6);if(s.big)s.ell(X-1.8,Y-5.2,.9,.7,CH2,PX.flat(2),{ink:"hj"});
 s.ell(X-3,Y+4.4,.85,1,GO,PX.flat(3),{ink:"er"});
 if(p.bang){sq(s,X-13,4,2.4,6,"#ff3d6e");sq(s,X-13,11.4,2.4,2.2,"#ff3d6e")}
 arm(s,J.ns,J.na,C,.02,"an")};
/* patinaje: apoyo con rodilla doblada, empuje largo hacia atrás y recobro */
var LT=[26,24,20,14,6,-6,-26,-40,-44,-26,2,20],LK=[40,46,48,46,38,22,8,8,24,54,62,50],LP=[0,0,0,0,0,0,-10,-26,-40,-40,-20,-4];
C.pose=function(an,f){var p;if(an==="run"){var j=(f+6)%12,u=f/12;p=pRun(f,{lean:15});p.air=0;p.n=[LT[f],LK[f],LP[f]];p.f=[LT[j],LK[j],LP[j]];p.an=[-10-40*cos1(u-.08),34];p.af=[34+20*cos1(u-.08),62];p.ch=[.6,-3,-6+8*sin1(u*2)];p.hd=[0,[0,.4,.6,.4,0,0][f%6]];p.mo="s";p.sp=.85;return p}
 if(an==="atk"){p=pAtk(f,{an:[[30,50],[-40,40],[-44,40],[-26,40],[-14,30]],x:[-2,-3,-3,-2,0],af:[[122,60],[94,6],[86,4],[60,40],[30,72]],n:[[-4,20,0],[-30,14,-14],[-32,14,-16],[-20,12,0],[-10,8,0]],f:[[24,30,0],[36,40,0],[38,42,0],[28,32,0],[20,22,0]]});p.ch=[[-1.4,-2.4,40],[2.4,-1.4,-70],[3,0,-96],[1.4,-2,-40],[.6,-3,-6]][f];p.sm=[null,[104,190],[100,156],null,null][f];return p}
 if(an==="spc"){p=pSpc(f,{x:[-1,-2,-2,-2,-2,-1],lean:[-6,2,6,6,4,2],sq:[1,0,0,0,0,.4],n:[[0,26,0],[-12,10,0],[-14,10,0],[-14,10,0],[-14,10,0],[-8,14,0]],f:[[28,40,0],[20,22,0],[22,24,0],[22,24,0],[22,24,0],[22,28,0]],an:[[20,60],[-44,110],[-46,112],[-44,110],[-46,112],[-20,60]],af:[[10,60],[104,40],[122,24],[112,34],[124,22],[34,70]],ey:["f","f","f","f","f","o"]});p.ch=[[.6,-2,20],[.6,-3.4,-10],[0,-3.8,14],[1.4,-3.4,-22],[0,-3.8,14],[.6,-3,-6]][f];p.bang=f>1&&f<5;return p}
 if(an==="hit"){p=pHit(f);p.ch=[1,-2,-50];return p}
 p=pIdle(f);p.lean=5;p.n=[-7,9,0];p.f=[18,24,0];p.an=[-30,104];p.af=[30,74];p.ch=[.6,-3-(f>2&&f<6?.4:0),-6];return p};
C.chancla=chancla;C.skate=skate;AH.H.lupe=C})();

/* ===================== TIRAS: nova, volt, kumo, pixa, brinco ===================== */
/* Se recortan piezas del cuadro 0 de su propia tira (polígonos en unidades de 48 px; sirven para la chica y la grande). */
var oldF=N.heroF,oldA=N.sprAnim,oldH=N.sprHas,ST={},PC={};
function inP(p,x,y){for(var c=false,n=p.length,i=0,j=n-2;i<n;j=i,i+=2)if((p[i+1]>y)!==(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c}
function mk(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d");g.imageSmoothingEnabled=false;return c}
function base(id,big){var sv=N.SPR_BIG,c;N.SPR_BIG=big?1:0;try{c=oldF(ST[id]&&ST[id].donor||id,"idle",0,0)}finally{N.SPR_BIG=sv}return c&&c.width===(big?72:48)?c:null}
function pieces(id,big){var k=id+(big?"L":""),q=PC[k];if(q)return q;var b=base(id,big);if(!b)return null;var C=ST[id],W=b.width,s=sheet(big),d=b.getContext("2d").getImageData(0,0,W,W).data,out={W:W,names:[]};
 var own=new Array(W*W),X,Y,i,n;for(Y=0;Y<W;Y++)for(X=0;X<W;X++){i=Y*W+X;if(d[i*4+3]<40)continue;var u=(X+.5)/s.sc-s.ox,v=(Y+.5)/s.sc-s.oy;own[i]="torso";for(n in C.cut){var P2=(big&&C.cutL&&C.cutL[n])||C.cut[n];if(P2.some(function(pp){return inP(pp,u,v)})){own[i]=n;break}}}
 ["torso"].concat(Object.keys(C.cut)).forEach(function(n){var c=mk(W,W),g=c.getContext("2d"),im=g.createImageData(W,W);for(var i=0;i<W*W;i++)if(own[i]===n){for(var z=0;z<3;z++)im.data[i*4+z]=d[i*4+z];im.data[i*4+3]=255}if(C.fix)C.fix(n,im.data,W,s);g.putImageData(im,0,0);out[n]=c});
 /* trajes: lo que se pinta encima (o debajo, con "<") de cada pieza queda horneado en la pieza y se mueve con ella */
 if(C.pinta)for(n in C.pinta){var z0=sheet(big);C.pinta[n](z0);var zi=z0.render({ol:"#08060e"}),nb=n.replace("<",""),ot=mk(W,W),og=ot.getContext("2d");if(n!==nb){og.drawImage(zi,0,0);if(out[nb])og.drawImage(out[nb],0,0)}else{if(out[nb])og.drawImage(out[nb],0,0);og.drawImage(zi,0,0)}out[nb]=ot}
 /* costura del cuello: dónde se tocan cabeza y pecho, y de qué color sigue el pecho. Al respirar el pecho baja antes que la cabeza y ahí se veía un renglón vacío */
 var tq=out.torso.getContext("2d").getImageData(0,0,W,W).data,jn=[];for(Y=0;Y<W-1;Y++)for(X=0;X<W;X++){i=Y*W+X;if(own[i]==="head"&&(own[i+W]==="torso"||own[i+W]==="af")){var z1=(i+W)*4,q1=tq[z1+3]>40?tq:d;jn.push([X,Y,"rgb("+q1[z1]+","+q1[z1+1]+","+q1[z1+2]+")"])}}out.jn=jn;
 return PC[k]=out}
/* pega una pieza con corrimientos enteros por renglón (inclinación) y por columna (vuelo de tela) */
function paste(g,c,dx,dy,sh,wave){var W=c.width,i;if(wave){var t=mk(W,W),q=t.getContext("2d");for(i=0;i<W;i++){var w=wave(i);q.drawImage(c,i,0,1,W,i,Math.round(w),1,W)}c=t}
 if(!sh){g.drawImage(c,Math.round(dx),Math.round(dy));return}for(i=0;i<W;i++)g.drawImage(c,0,i,W,1,Math.round(dx+sh(i)),Math.round(i+dy),W,1)}
/* brazo por tramos: [material, desde, hasta] en 0..1 (hombro→codo) y 1..2 (codo→mano) */
function arm2(s,o,a,C,b,ik){var w=C.aw||[2.2,1.9,1.7];(C.arm||[]).slice().reverse().forEach(function(q){function pt(t){return t<=1?[o[0]+(a.e[0]-o[0])*t,o[1]+(a.e[1]-o[1])*t]:[a.e[0]+(a.h[0]-a.e[0])*(t-1),a.e[1]+(a.h[1]-a.e[1])*(t-1)]}function r(t){return(t<=1?w[0]+(w[1]-w[0])*t:w[1]+(w[2]-w[1])*(t-1))+(q[3]||0)}
  if(q[1]<1&&q[2]>1){var A=pt(1),B=pt(q[2]);limb(s,A[0],A[1],B[0],B[1],r(1),r(q[2]),q[0],b,{ink:ik});B=pt(q[1]);limb(s,B[0],B[1],A[0],A[1],r(q[1]),r(1),q[0],b,{ink:ik})}else{var D=pt(q[1]),E=pt(q[2]);limb(s,D[0],D[1],E[0],E[1],r(q[1]),r(q[2]),q[0],b,{ink:ik})}});
 if(b>-.2&&C.arm&&C.arm[0]){var MA=C.arm[0][0],dx=a.e[0]-o[0],dy=a.e[1]-o[1],L=Math.hypot(dx,dy)||1,nx=dy/L,ny=-dx/L,oo={on:1,onm:[MA],ink:ik},th=s.big?.42:.5;if(nx<0){nx=-nx;ny=-ny}
  s.cap(o[0]-nx*w[0]*.25,o[1]-ny*w[0]*.25-.4,a.e[0]-nx*w[1]*.35-dx/L*1.4,a.e[1]-ny*w[1]*.35-dy/L*1.4,th,MA,PX.flat(3),oo);
  s.cap(a.e[0]+nx*w[1]*.9,a.e[1]+ny*w[1]*.9,a.e[0]-nx*.1,a.e[1]-ny*.1,th,MA,PX.flat(0),oo)}
 s.ell(a.h[0]+a.d[0]*.9,a.h[1]+a.d[1]*.9,1.6,1.5,C.hand,sph(a.h[0]-.2,a.h[1]-.3,2,2,.1+b),{ink:ik});if(b>-.2)s.cap(a.h[0]+a.d[0]*1.7,a.h[1]+a.d[1]*1.7+.3,a.h[0]+a.d[0]*2.1,a.h[1]+a.d[1]*2.1+.3,.5,C.hand,PX.flat(1),{on:1,ink:ik})}
function stripFrame(id,an,f,big){var C=ST[id],pc=pieces(id,big);if(!pc)return null;var W=pc.W,out=mk(W,W),g=out.getContext("2d"),p=posa(C,an,f),s=sheet(big),k=s.sc,hx=C.hip[0],hy=C.hip[1],J={p:p},dy=0,dx=(p.x||0);
 if(p.n){var A=footLow(0,0,p.n),B=footLow(0,0,p.f);dy=G-Math.max(A.low,B.low+1.2)-(p.air||0)-hy}dy+=(p.y||0);
 var Dx=Math.round(dx*k),Dy=Math.round(dy*k);dx=Dx/k;dy=Dy/k;var ln=Math.tan((p.lean||0)*RD),HY=(hy+s.oy)*k;
 function sh(i){return ln?Math.round(Math.max(0,HY-i)*ln):0}
 function shU(y){return Math.round(Math.max(0,(hy-y)*k)*ln)/k}
 function P2(q){return[q[0]+dx+shU(q[1]),q[1]+dy]}
 J.hip=[hx+dx,hy+dy];J.dx=dx;J.dy=dy;J.k=k;
 if(p.n){J.nh=[C.nh[0]+dx,C.nh[1]+dy];J.fh=[C.fh[0]+dx,C.fh[1]+dy];J.nl=footLow(J.nh[0],J.nh[1],p.n);J.fl=footLow(J.fh[0],J.fh[1],p.f)}
 J.ns=P2(C.ns);J.fs=P2(C.fs);J.P=P2;
 function jo(o,q){var a=dir(q[0]),b=dir(q[0]+q[1]),u=C.al||[4.9,4.6],ex=o[0]+a[0]*u[0],ey=o[1]+a[1]*u[0];return{e:[ex,ey],h:[ex+b[0]*u[1],ey+b[1]*u[1]],d:b}}
 if(p.an)J.na=jo(J.ns,p.an);if(p.af)J.fa=jo(J.fs,p.af);
 function lay(fn){var z=sheet(big);fn(z);g.drawImage(z.render({ol:"#08060e"}),0,0)}
 function pas(n,ox,oy,w,q){if(pc[n])paste(g,(q||pc[n]),Dx+Math.round((ox||0)*k),Dy+Math.round((oy||0)*k),sh,w)}
 C.comp({p:p,J:J,pc:pc,g:g,lay:lay,pas:pas,W:W,k:k,s:s,an:an,f:f,big:big});return out}

/* composición común de las tiras: atrás (accesorio) → piernas y brazo lejano → torso → cabeza → brazo cercano */
function tail(c,x0,len,amp,ph,k){var s=c.s;return function(i){var u=(i+.5)/s.sc-s.ox;if(u>=x0)return 0;var d=(x0-u)/len;return amp*c.k*d*sin1(ph-d*(k||.7))}}
function headOf(c,C){var p=c.p;if(!C.eye||!(p.ey==="b"||p.ey==="x"||C.eye.scan&&p.k==="idle"))return c.pc.head;var key="hd"+(C.eye.scan?p.i:"b");if(c.pc[key])return c.pc[key];var W=c.W,o=mk(W,W),g=o.getContext("2d");g.drawImage(c.pc.head,0,0);var im=g.getImageData(0,0,W,W),d=im.data,s=c.s,b=C.eye.box;
 for(var Y=0;Y<W;Y++)for(var X=0;X<W;X++){var i=(Y*W+X)*4;if(d[i+3]<40)continue;var u=(X+.5)/s.sc-s.ox,v=(Y+.5)/s.sc-s.oy;if(u<b[0]||v<b[1]||u>b[2]||v>b[3])continue;var r=d[i],gg=d[i+1],bl=d[i+2];
  if(C.eye.scan){if(gg>r+30&&gg>90){var q=Math.abs(u-(b[0]+(p.i-3)*2.2+(v-b[1])*.5));if(p.i>2&&q<.9){d[i]=236;d[i+1]=255;d[i+2]=214}}}
  else if(bl>r+30||(!C.eye.cy&&Math.min(r,gg,bl)>205)){d[i]=C.eye.lid[0];d[i+1]=C.eye.lid[1];d[i+2]=C.eye.lid[2]}}
 g.putImageData(im,0,0);return c.pc[key]=o}
function cose(c,bo,ho){var a=Math.round((bo||0)*c.k),b=Math.round((ho||0)*c.k);if(a>b&&c.pc.jn)c.pc.jn.forEach(function(q){c.g.fillStyle=q[2];c.g.fillRect(q[0],q[1]+1+b,1,a-b)})}
function compS(C){return function(c){var p=c.p,J=c.J,hd=p.hd||[0,0];
 if(p.k==="idle"){(C.bk||[]).forEach(function(n){c.pas(n,0,p.ao,C.wv&&C.wv(c,n))});c.g.drawImage(c.pc.legs,0,0);if(c.pc.af)c.pas("af",0,p.bo);c.pas("torso",0,p.bo,C.wv&&C.wv(c,"torso"));if(c.pc.an)c.pas("an",0,p.ao);cose(c,p.bo,p.ho);c.pas("head",0,p.ho,null,headOf(c,C));if(c.pc.staff)c.pas("staff",0,p.ao);if(C.sobre)c.lay(function(s){C.sobre(s,c,J.ns[0],J.ns[1]+(p.ao||0),1)});return}
 if(C.bk&&!p.tool)C.bk.forEach(function(n){c.pas(n,(p.lag||[0,0])[0],(p.lag||[0,0])[1],C.wv&&C.wv(c,n))});
 c.lay(function(s){if(C.under)C.under(s,c);if(p.af&&C.arm)arm2(s,J.fs,J.fa,C,-.36,"af");leg(s,J.fh,J.fl,p.f,C,-.42,"lf");leg(s,J.nh,J.nl,p.n,C,-.1,"ln");if(C.mid)C.mid(s,c)});
 c.pas("torso",0,0,C.wv&&C.wv(c,"torso"));c.pas("head",hd[0],Math.max(0,hd[1]+(p.ho||0)),null,headOf(c,C));if(c.pc.staff)c.pas("staff",(p.st||[0,0])[0],(p.st||[0,0])[1]);
 c.lay(function(s){if(C.fx)C.fx(s,c);if(p.an&&C.arm)arm2(s,J.ns,J.na,C,-.06,"an");if(C.sobre)C.sobre(s,c,J.ns[0],J.ns[1],0)})}}
function sIdle(f){return{k:"idle",i:f,bo:[0,0,.7,.7,.7,.7,0,0][f],ho:[0,0,0,.7,.7,.7,.7,0][f],ao:[0,0,0,0,.7,.7,.7,0][f],ey:f===6?"b":"o",ph:f/8,sp:.12}}
function sRun(f,o){var p=pRun(f,o);p.lag=[0,[0,.7,1.4,.7,-.7,-.7][f%6]];p.ho=[0,.7,.7,0,0,0][f%6];p.hd=[0,0];return p}

/* ===================== NOVA ===================== */
(function(){
var JK=M(["#0b0d18","#161c2e","#212a41","#384866","#536890"]),SK=M(["#4a2a20","#b07357","#dba584","#ecc2a2","#f8dcc4"]),WB=M(["#4a5564","#919daa","#c0cbd5","#f2f9fc","#ffffff"]),GD=M(["#855115","#b88a3b","#f3ce73","#ffe6a0","#fff8dc"]);
var C=ST.nova={bz:.84,leg:JK,boot:WB,sole:WB,bh:.3,lw:[2.7,2.2,1.8],hip:[28,33],nh:[26.2,33.6],fh:[31,33.3],ns:[22.6,25.6],fs:[34.8,24.8],hand:SK,aw:[2.3,2,1.7],arm:[[JK,0,1.72],[GD,1.6,1.8,.15]],bk:["scarf"],
 eye:{box:[26.6,16.4,35,19.4],lid:[176,115,87]},
 cut:{scarf:[[6,20.4,19.4,20.4,21.2,22.6,19.2,26,14,31,6,31]],an:[[18.4,25.6,22.6,24.9,23.8,28,24.6,31,24,37.8,18.4,37.8]],af:[[33.6,22.4,41,22.4,41,33,34.4,33,33.8,29]],head:[[18,4,38,4,38,20.9,33,21.2,24,21.2,20,22]],legs:[[24,33,41,33,41,49,14,49,14,37.8,24,37.8]]}};
C.wv=function(c,n){return n==="scarf"?tail(c,20.5,11,1.2+2.4*(c.p.sp||0),c.p.ph||0,.8):null};
function star(s,x,y,r){s.poly([x,y-r,x+r*.3,y-r*.3,x+r,y,x+r*.3,y+r*.3,x,y+r,x-r*.3,y+r*.3,x-r,y,x-r*.3,y-r*.3],"#ffd23c",null,{fx:1});sq(s,x-.5,y-.5,1,1,"#fffbe0")}
C.under=function(s,c){var p=c.p,J=c.J;if(p.sm)arcfx(s,J.fs[0]-1,J.fs[1],12.4,p.sm[0],p.sm[1],1.1,"#ffe98a")};
C.fx=function(s,c){var p=c.p,J=c.J,h=J.fa&&J.fa.h;if(p.star&&h){if(p.star[2])star(s,h[0]+p.star[0],h[1]+p.star[1],p.star[2]);}
 if(p.dash)for(var i=0;i<3;i++){var y=c.J.hip[1]+[-9,-2,5][i];sq(s,5+[2,0,4][(i+p.i)%3],y,[9,12,8][i],1,["#ffd23c","#ff8a3c","#8ff0ff"][i])}if(p.dash>1)star(s,10,17,3.4);if(p.dash===1)star(s,6,24,2.4)};
C.comp=compS(C);
C.pose=function(an,f){var p;
 if(an==="atk"){p=pAtk(f,{an:[[30,50],[-46,30],[-50,28],[-30,40],[-12,26]],af:[[128,50],[86,4],[94,0],[56,40],[20,34]],lean:[-9,8,10,5,1],x:[-4,-7,-7,-4,-1]});p.star=[[.6,-2.6,3.2],[4.2,-.4,3.6],[0,0,0],[0,0,0],[0,0,0]][f];p.sm=[null,[98,170],[104,150],null,null][f];return p}
 if(an==="spc"){p=pSpc(f,{lean:[-6,12,20,21,16,4],x:[-3,-3,-2.4,-2,-2,0],n:[[0,34,0],[-36,12,-28],[-52,6,-46],[-54,6,-48],[-40,10,-30],[-10,10,0]],f:[[34,50,0],[46,46,0],[60,40,6],[62,40,8],[50,46,0],[24,24,0]],air:[0,0,.8,1,0,0],an:[[30,60],[-60,20],[-76,6],[-78,4],[-60,14],[-14,30]],af:[[40,70],[20,30],[-20,20],[-22,18],[10,40],[20,36]]});p.sp=[0,.6,1,1,.7,.3][f];p.dash=[0,0,1,2,1,0][f];return p}
 if(an==="hit")return pHit(f,{lean:[-13,-7]});return sIdle(f)};
})();

/* ===================== VOLT ===================== */
(function(){
var OR=M(["#5e1d0f","#a83c16","#ec6627","#f27c38","#f7a052"]),BN=M(["#0d121a","#1e2733","#2b384d","#3a4a64","#5b6f88"]),SK=M(["#522c19","#b56a45","#dba074","#e8b58c","#f6d6b0"]),NV=M(["#0c131c","#1f293b","#2f3d55","#394963","#4c5f7c"]),GD=M(["#6a3e14","#b7711a","#ecbb5c","#f8d174","#fff0c0"]),SO=M(["#0b0d12","#22272f","#4f5862","#8b949c","#b9bcc1"]),AC=M(["#1b2028","#4a5054","#768490","#a9b1b8","#dfe5ea"]);
var C=ST.volt={leg:OR,shin:OR,boot:BN,sole:SO,bh:.5,lw:[3.1,2.8,2.3],hip:[25.5,33],nh:[23.4,33.6],fh:[28.4,33.2],ns:[19.6,24.2],fs:[30.6,24.4],hand:NV,aw:[2.3,1.9,2],bk:["acc"],
 arm:[[NV,0,.55,.25],[GD,.4,.62,.32],[SK,.55,1.35],[NV,1.3,2,.2]],eye:{box:[24.6,16.6,33,20.4],lid:[181,106,69]},
 cut:{acc:[[10,4,18.6,4,20.6,12,20.6,19,19,22.2,14,21,10,20]],head:[[18.6,4,38,4,38,20.6,33,20.8,30,22.2,26.4,22.2,24,20.6,20.6,19.4,20.6,12]],an:[[13,24.6,18,21.8,20,22,21.8,24.4,22,30,24.2,31,24.2,36,13,36]],af:[[31.2,24.6,38,24.6,38,36,32,36,32,31.4,33.2,30.6,32.6,28.4,31.2,28]],legs:[[13,33,38,33,38,49,13,49]]}};
function wrench(s,x,y,a,ik){var d=dir(a),n=[-d[1],d[0]];limb(s,x-d[0]*2,y-d[1]*2,x+d[0]*7,y+d[1]*7,.95,1,AC,-.1,{ink:ik});rpoly(s,x+d[0]*7.6,y+d[1]*7.6,a,[-2.6,-.8,2.6,-.8,2.8,3.4,1.1,3.4,1,1.2,-1,1.2,-1.1,3.4,-2.8,3.4],AC,function(u,v){return tone(.55-((u-x)*n[0]+(v-y)*n[1])*.16)},{ink:ik})}
C.mid=function(s,c){var k=c.J.nl.k;s.ell(k[0]+.5,k[1],1,1.3,GD,PX.flat(3),{on:1,ink:"ln"})};
C.under=function(s,c){var p=c.p,J=c.J;if(p.sm)arcfx(s,J.ns[0]+3,J.ns[1],16.4,p.sm[0],p.sm[1],1.5,"#8ff0ff")};
C.fx=function(s,c){var p=c.p,J=c.J;if(p.tool!=null)wrench(s,J.na.h[0]+J.na.d[0],J.na.h[1]+J.na.d[1],p.tool,"wr");
 if(p.bolt){var x=J.fa.h[0]+2,y=J.fa.h[1]-2;for(var i=0;i<p.bolt;i++){var q=[[2,-3,1],[4.6,1,-1],[1,-7,-1]][i];s.poly([x+q[0],y+q[1]-3,x+q[0]+2.4*q[2],y+q[1],x+q[0]+.6*q[2],y+q[1]+.2,x+q[0]+2*q[2],y+q[1]+3.4,x+q[0]-1.6*q[2],y+q[1]-.4,x+q[0],y+q[1]-.6],i%2?"#ffffff":"#8ff0ff",null,{fx:1,nol:1})}}};
C.comp=compS(C);
C.pose=function(an,f){var p;if(an==="run")return sRun(f,{lean:9});
 if(an==="atk"){p=pAtk(f,{an:[[-150,-24],[72,14],[84,6],[52,20],[0,24]],af:[[50,70],[-20,50],[-24,50],[0,50],[14,30]],lean:[-9,10,12,6,2]});p.tool=[-190,96,82,50,14][f];p.sm=[null,[100,168],[96,140],null,null][f];return p}
 if(an==="spc"){p=pSpc(f,{lean:[0,8,12,12,6,0],n:[[0,20,0],[-20,60,-30],[-26,84,-50],[-26,84,-50],[-18,50,-20],[-9,8,0]],f:[[24,30,0],[52,74,0],[66,92,0],[66,92,0],[46,60,0],[20,18,0]],an:[[-20,40],[-30,60],[-34,70],[-34,70],[-26,50],[-12,24]],af:[[-20,60],[70,20],[64,6],[60,8],[60,30],[20,34]]});p.bolt=[0,0,1,3,2,0][f];return p}
 if(an==="hit")return pHit(f,{lean:[-13,-7]});return sIdle(f)};
})();

/* ===================== KUMO ===================== */
(function(){
var PN=M(["#0a0c14","#171a28","#262c3f","#343e56","#4b5a7c"]),BT=M(["#08090d","#15171d","#262a34","#3b3f4d","#5a6072"]),GO=M(["#4a3219","#a77542","#e3a75c","#f2c06b","#ffe6a8"]),CY=M(["#1d4a5e","#3f93b4","#5dc5db","#8fe6f2","#e0fbff"]),MI=M(["#6d7fa4","#a3b6d2","#d0e2f0","#eefaff","#ffffff"]);
var C=ST.kumo={leg:PN,boot:BT,sole:GO,bh:.42,lw:[3.2,3.1,2.7],hip:[25.4,33.4],nh:[23.8,33.8],fh:[28.4,33.4],ns:[21,25],fs:[30,25],hand:BT,eye:{box:[24,16.4,32,19.8],lid:[137,90,68],cy:1},cutL:{staff:[[30.6,17.4,33.2,17.4,33.4,15.7,34.8,15.4,34.8,13.6,46,13.6,46,33,34.2,33,34.6,49,31,49,31.2,33,30.7,31]]},
 cut:{staff:[[30.6,16.6,46,16.6,46,33,34.2,33,34.6,49,31,49,31.2,33,30.7,31]],head:[[10,4,38,4,38,16.7,31,17,30.6,20.6,20,20.8,18.4,18.8,16.4,20.8,10,20.8]],legs:[[21,33.8,31.3,33.8,31.3,49,14.4,49,14.4,43,18.4,38.8]]}};
C.wv=function(c,n){return n==="torso"?tail(c,21,15,1+3.4*(c.p.sp||0),c.p.ph||0,.55):null};
/* faldón al frente: cae de la cintura y lo empujan las rodillas */
C.mid=function(s,c){var J=c.J,p=c.p,a=J.nl.k,b=J.fl.k,x=J.hip[0],y=J.hip[1],w=sin1((p.ph||0)-.15)*1.2*(p.sp||0),m=Math.max(a[0],b[0]);s.ell(J.nl.a[0],J.nl.a[1]-2.6,2.7,.8,GO,PX.flat(3),{on:1,ink:"ln"});
 s.poly([x-2,y-1,x+4.4,y-1,m+2,y+4,m+.8+w,y+7.6,m-1.4+w,y+6.4,(x+m)/2-1,y+7-w,x-1,y+4],PN,function(u,v){return tone(.4-(u-x)*.06-(v-y)*.03)},{ink:"fa"});str(s,x+3,y-.4,m+.4+w,y+6.4,CY,2,"fa",.6);str(s,x+.6,y,(x+m)/2,y+5.6,GO,2,"fa",.55)};
function mist(s,x,y,r,t){s.ell(x,y,r,r*.72,MI,sph(x-r*.3,y-r*.4,r*1.2,r,t||.1),{ink:"mi",nol:1})}
C.fx=function(s,c){var p=c.p,J=c.J,x=J.hip[0],y=J.hip[1],i;if(p.puff){var q=[[13.4,-4,2.2],[16.4,-1.4,2.7],[12.6,1,2.1]];for(i=0;i<p.puff;i++)mist(s,x+q[i][0]+(p.st||[0,0])[0],y+q[i][1],q[i][2])}
 if(p.cloud){var A=[[-9,11.4,3.6],[-3,12.2,4.4],[4,12,4.6],[10,12,3.4],[-5,9.4,3],[2,9,3.4],[7.4,9.6,2.8]],n=[0,3,7][p.cloud];for(i=0;i<n;i++)mist(s,x+A[i][0]+sin1(p.i*.2+i*.3),45.6-(13-A[i][1])*1.2,A[i][2],i>3?.15:-.12)}};
C.comp=compS(C);
C.pose=function(an,f){var p;if(an==="run"){p=sRun(f,{lean:8});p.an=p.af=null;p.st=[0,[.7,.7,0,-.7,-.7,0][f%6]];return p}
 if(an==="atk"){p=pAtk(f,{lean:[-6,8,10,5,0]});p.an=p.af=null;p.x=[-1,-4,-4,-2,0][f];p.st=[[-2,1.4],[3,-3],[3.6,-2.6],[1.6,-1],[0,0]][f];p.puff=[0,1,3,2,0][f];return p}
 if(an==="spc"){p=pSpc(f,{sq:[0,0,0,0,0,0],air:[0,1.4,4,5,3,0],n:[[4,40,0],[-10,14,-10],[-16,40,-40],[-16,44,-44],[-10,30,-20],[-9,8,0]],f:[[40,58,0],[18,20,0],[14,50,-30],[14,54,-34],[16,40,-10],[20,18,0]]});p.an=p.af=null;p.st=[[0,1.4],[0,-1.4],[0,-3],[0,-3.4],[0,-2],[0,0]][f];p.cloud=[0,1,2,2,1,0][f];p.sp=[0,.4,.8,.8,.5,.2][f];p.ph=f*.22;p.ey="b";return p}
 if(an==="hit"){p=pHit(f,{lean:[-12,-6]});p.an=p.af=null;p.st=[1.4,-1];p.sp=.5;return p}return sIdle(f)};
})();

/* ===================== PIXA ===================== */
(function(){
var CO=M(["#08090d","#16181e","#2a2d38","#3b4050","#5a6176"]),PN=M(["#060709","#111318","#1d2027","#2e323e","#474d5e"]),GN=M(["#14330f","#2f8a1d","#71c132","#95ea3c","#dcffb4"]);
var C=ST.pixa={leg:PN,boot:CO,sole:GN,bh:.5,lw:[2.6,2.3,2.1],hip:[27.6,33],nh:[25.8,33.4],fh:[30.4,33.2],ns:[22.4,24],fs:[33.2,24.4],hand:CO,aw:[2.4,2.1,1.9],bk:["drone"],arm:[[CO,0,1.8],[GN,1.55,1.72,.15]],eye:{box:[25.4,14,34,18.4],scan:1},
 cut:{drone:[[8,13.7,20.4,13.7,20.4,18.6,18.4,24,8,24]],head:[[16,4,38,4,38,20.6,31,20.9,30,21.6,24,21.6,22.4,20.6,20.4,20.6,20.4,13.7,16,13.7]],an:[[17.6,24,20.4,22.6,22.6,23.6,23.7,27,23.4,33,22.7,34.6,17.6,34.6]],af:[[33.5,23,41,23,41,35,34.2,35,33.7,30]],tail:[[17,34.6,22.7,34.6,24.6,33,25.4,41.7,17,41.7],[33,35,41,35,41,42.2,32.8,42.2]],legs:[[24.6,33,33,33,32.8,42.2,41,42.2,41,49,15,49,15,41.7,25.4,41.7]]}};
C.wv=null;
function flap(s,x,y,w,l,m,ik,b){s.poly([x-2.6,y-2.4,x+1.8,y-2,x+.6-w*.3,y+4,x-1.6-w*.8,y+l-1,x-5-w,y+l,x-4-w*.5,y+3],m,function(u,v){return tone(.42+b-(u-x+2)*.07-(v-y)*.03)},{ink:ik});str(s,x+1-w*.1,y,x-1.6-w*.8,y+l-1.4,GN,2,ik,.5)}
C.under=function(s,c){var J=c.J,p=c.p;flap(s,J.hip[0]+5,J.hip[1],4*(p.sp||0)+sin1((p.ph||0)-.2)*1.2,7,CO,"t2",-.5)};
C.mid=function(s,c){var J=c.J,p=c.p;flap(s,J.hip[0]-2.2,J.hip[1],5.4*(p.sp||0)+sin1(p.ph||0)*1.8*(.3+(p.sp||0)),8.4,CO,"t1",0);var k=J.nl.a;s.rect(k[0]-.6,k[1]-1.4,1.3,1.3,GN,PX.flat(3),{on:1,ink:"ln"})};
C.fx=function(s,c){var p=c.p,J=c.J,i;if(p.cur){var h=J.fa.h,x=h[0]+3+p.cur*1.2,y=h[1]-3;s.poly([x,y-3.4,x+5,y+1.2,x+2.6,y+1.4,x+3.8,y+4.2,x+2,y+4.8,x+1,y+2,x-.6,y+3.4],"#b6ff5c",null,{fx:1});sq(s,x+.8,y-1,1,2.4,"#f4ffe0")}
 if(p.hol){var cx=J.hip[0]+.5,cy=8;for(i=0;i<5;i++){var on=(i+p.i)%3,X=cx-11+i*5;sq(s,X,cy-Math.abs(i-2)*-1.6-3,[3.4,2,3][on],1.1,["#95ea3c","#dcffb4","#38851c"][on]);if(p.hol>1)sq(s,X+.6,cy-Math.abs(i-2)*-1.6-.6,[1.6,3,2.2][on],1.1,["#38851c","#95ea3c","#dcffb4"][on])}}};
C.comp0=compS(C);C.comp=function(c){if(c.p.k==="idle"){var L=c.pc.legs;c.pc.legs=mk(c.W,c.W);var g=c.pc.legs.getContext("2d");g.drawImage(L,0,0);g.drawImage(c.pc.tail,0,0);C.comp0(c);c.pc.legs=L}else C.comp0(c)};
C.pose=function(an,f){var p;if(an==="run"){p=sRun(f,{lean:9});p.lag=[-1.4,1.6*sin1(f/6-.2)];return p}
 if(an==="idle"){p=sIdle(f);p.ao=0;p.bo=p.bo;return p}
 if(an==="atk"){p=pAtk(f,{an:[[20,90],[-34,60],[-36,60],[-20,50],[-10,24]],af:[[40,110],[80,16],[84,12],[60,40],[20,30]],lean:[-7,6,7,3,0],x:[-3,-7,-7.6,-4,0]});p.cur=[0,.4,1.4,0,0][f];p.lag=[[-1,0],[2,2],[2.6,2.4],[1,1],[0,0]][f];return p}
 if(an==="spc"){p=pSpc(f,{n:[[0,26,0],[-12,6,0],[-14,4,0],[-14,4,0],[-12,6,0],[-9,8,0]],f:[[30,42,0],[20,17,0],[22,18,0],[22,18,0],[20,17,0],[20,18,0]],an:[[-20,70],[-110,-30],[-138,-30],[-140,-26],[-110,-30],[-20,40]],af:[[30,80],[110,30],[138,28],[140,24],[110,30],[24,40]]});p.hol=[0,1,2,2,1,0][f];p.lag=[0,[0,-1,-2.4,-1.4,-2,0][f]];p.sp=[0,.2,.35,.35,.2,0][f];return p}
 if(an==="hit"){p=pHit(f,{lean:[-13,-7]});p.lag=[-2,1.4];return p}};
})();

/* ===================== BRINCO ===================== */
(function(){
var PN=M(["#0a0e15","#18202e","#243044","#30415a","#4a5f82"]),SH=M(["#33415c","#6d7f96","#c6cfdb","#e6edf1","#ffffff"]),SK=M(["#5a2a1c","#b36040","#dc9c73","#e8b58c","#f6d6b0"]),RD2=M(["#4a120a","#942210","#ce3c23","#ea6326","#ffb07a"]),PK=M(["#5a0f3c","#b01f62","#ff3d8b","#ff8fc0","#ffe0ee"]);
var C=ST.brinco={bz:.9,leg:PN,boot:SH,sole:SH,bh:.12,lw:[2.9,2.6,2.1],hip:[26.4,33],nh:[24.4,33.4],fh:[29.2,33],ns:[21.8,26.2],fs:[32.4,26.4],hand:SK,aw:[2,1.8,1.6],al:[4.8,4.6],bk:["rib","braid"],arm:[[SK,0,1.3],[SH,1.25,1.9,.15]],eye:{box:[26,18.6,35,21.6],lid:[179,96,64]},
 cut:{rib:[[6,14,19.6,14,20.4,20,19.6,23.6,14,27.4,6,27.4]],an:[[20.4,25.8,24.8,25.6,24.8,29.8,22.2,31.2,21.8,34.6,20.8,37.4,15.6,37.4,16,33,17.6,30,19.2,28.4]],braid:[[12,24,20.2,23.4,20.4,25.8,19.2,28.4,17.6,30,16,33,16,36,12,36]],af:[[31.8,27.6,33,25.4,42,25.4,42,34.4,33.4,34.4,32,30]],head:[[18,4,40,4,40,24.4,34,24.6,30,25.6,26,24.6,22,24.4,19.6,23.6,20.4,20,19.6,14]],legs:[[21.8,32.6,42,32.6,42,49,13,49,13,37.4,20.8,37.4]]}};
C.wv=function(c,n){var p=c.p;return n==="rib"?tail(c,20,9,1.1+2.6*(p.sp||0),p.ph||0,.8):n==="braid"?tail(c,20,7,1.2*(p.sp||0),(p.ph||0)-.2,.6):null};
C.mid=function(s,c){var J=c.J;str(s,J.nh[0]-1.6,J.nh[1]+1,(J.nh[0]+J.nl.k[0])/2-1.2,(J.nh[1]+J.nl.k[1])/2,RD2,2,"ln",.55)};
C.fx=function(s,c){var p=c.p,J=c.J,i;if(p.yo){var h=J.fa.h,x=h[0]+p.yo[0],y=h[1]+p.yo[1];if(Math.abs(p.yo[0])+Math.abs(p.yo[1])>3)s.cap(h[0],h[1],x,y,s.big?.35:.5,"#ffe0ee",null,{fx:1,nol:1});s.ell(x,y,2.6,2.6,PK,sph(x-.7,y-.8,3,3,.1),{ink:"yo"});s.rect(x-2.6,y-.4,5.2,.9,PK,PX.flat(3),{on:1,ink:"yo"})}
 if(p.land){for(i=0;i<2;i++){var e=i?1:-1,X=J.hip[0]+e*(9+p.land*2);s.poly([X,46.6,X+e*5,46.6,X+e*3.4,43.4,X+e*1.6,45],"#ffd95e",null,{fx:1,nol:1});sq(s,X+e*2-1,40.6,2,1.2,"#ffffff")}}if(p.up)for(i=0;i<3;i++)sq(s,J.hip[0]-6+i*5,J.hip[1]+9+(i%2)*2,1.2,4,"#ff8fc0")};
C.comp=compS(C);
C.pose=function(an,f){var p;if(an==="run")return sRun(f,{lean:7,arm:54});
 if(an==="atk"){p=pAtk(f,{an:[[30,60],[-50,40],[-54,40],[-34,40],[-10,30]],af:[[-60,-30],[80,14],[86,8],[60,40],[24,40]],lean:[-7,6,8,4,0],x:[-3,-6.4,-6.4,-4,-1]});p.yo=[[-1,2,0],[4.6,.4,0],[5.4,2.6,0],[4,6,0],[1,3,0]][f];return p}
 if(an==="spc"){p=pSpc(f,{lean:[6,-4,4,6,10,2],y:[0,0,0,0,0,0],air:[0,4,8.6,7,0,0],n:[[24,84,0],[-20,10,-50],[74,124,-10],[64,118,-10],[20,96,0],[-6,18,0]],f:[[64,104,0],[8,14,-50],[96,128,0],[88,124,0],[78,110,0],[26,28,0]],an:[[-50,20],[-150,-10],[50,70],[60,60],[-60,-10],[-20,30]],af:[[-30,30],[150,10],[64,80],[70,70],[80,-10],[30,40]]});p.ho=[1.4,0,.7,.7,1.4,0][f];p.sp=[0,.5,1,.8,.3,.1][f];p.up=f===1;p.land=[0,0,0,0,1,0][f];return p}
 if(an==="hit")return pHit(f,{lean:[-12,-6]});return sIdle(f)};
})();


/* ===================== HÉROES HÍBRIDOS: cuerpo de la familia de Nova + ropa, cabeza y objetos propios ===================== */
/* Zafira, Turbo, Glitchy, Bombo, Grafi y Lupe heredan pose, pliegues y proporción de los dibujos originales (recoloreados por material)
   y conservan su cabeza, pelo y arma. Las piezas se animan con las mismas articulaciones que Nova. */
(function(){
function hsvOf(r,g,b){r/=255;g/=255;b/=255;var M0=Math.max(r,g,b),m=Math.min(r,g,b),d=M0-m,h=0;if(d){h=M0===r?((g-b)/d+6)%6:M0===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,M0?d/M0:0,M0]}
function mat(h,s,v){if(v<.075)return"ink";if(h>70&&h<150&&s>.3)return"verde";if(h>165&&h<202&&s>.38&&v>.45)return"cian";if((h<14||h>345)&&s>.6)return"rojo";if(h>=8&&h<33&&s>.7&&v>.35)return"naranja";if(h>=32&&h<55&&s>.4)return"oro";if(h>=5&&h<36&&s>.24&&s<=.7&&v>.3)return"piel";if(s<.24&&v>.62)return"blanco";if(s<.2&&v>.26)return"gris";return"tela"}
var VR={tela:[.08,.5],blanco:[.4,1.1],gris:[.25,.75],naranja:[.3,1.5],rojo:[.2,1.35],piel:[.5,1.22],oro:[.35,1.3],cian:[.4,1.2],verde:[.1,1]};
function hx(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
var HO={};
function recol(o){var R=o.re||{};return function(n,d,W,s){for(var i=0;i<d.length;i+=4){if(!d[i+3])continue;if(o.del&&o.del.indexOf(n)>=0){d[i+3]=0;continue}var q=hsvOf(d[i],d[i+1],d[i+2]),m=mat(q[0],q[1],q[2]);if(m==="ink")continue;var j=i/4,u=(j%W+.5)/s.sc-s.ox,v=(Math.floor(j/W)+.5)/s.sc-s.oy,T0=R[n+"."+m]||R[m];if(typeof T0==="function")T0=T0(u,v,n);if(!T0)continue;var a=VR[m];if(T0.pop){a=[T0[1],T0[2]];T0=T0[0]}var t=Math.max(0,Math.min(4,Math.round((q[2]-a[0])/(a[1]-a[0])*4))),c=hx(PX.ramp(T0)[t]);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}}}
function hybrid(id,o){HO[id]=o;var D=ST[o.donor],B=AH.H[o.de||id],C={};for(var k in D)C[k]=D[k];C.donor=o.donor;C.eye=null;C.bk=[];C.wv=null;C.under=null;C.mid=null;C.fx=null;
 ["leg","shin","boot","sole","hand","arm","lw","aw","al","bz","bh"].forEach(function(q){if(o[q]!==undefined)C[q]=o[q]});if(!o.shin)C.shin=o.leg;
 C.fix=recol(o);
 /* cabeza propia dibujada por capas (atrás / al frente) y llevada al cuello del cuerpo nuevo */
 var al={b:{},f:{}};o.back.forEach(function(q){al.b[q]=1});o.front.forEach(function(q){al.f[q]=1});
 function capa(c,w){var p=c.p,s=sheet(c.big),F=s.fill,set=al[w],q={n:[-9,3,0],f:[17,15,0],an:[-10,16],af:[12,22],lean:0,sq:0,x:0,hd:[0,0],ey:p.ey||"o",mo:p.mo||"s",ph:p.ph||0,sp:p.sp||0,i:p.i||0,k:p.k,fl:p.fl};s.noput=w==="b";
  s.fill=function(t,bb,m,f,op){var k0=op&&op.ink;if(k0?!set[k0]:!(o.sueltos&&w==="f"))return this;return F.call(this,t,bb,m,f,op)};
  var H0=joints(sheet(c.big),q,B).H;s.ox+=Math.round((o.at[0]-H0[0])*s.sc)/s.sc;s.oy+=Math.round((o.at[1]-H0[1])*s.sc)/s.sc;B.draw(s,q,c.an,c.f);return s.render({ol:"#07050e"})}
 var CS=compS(C);C.comp=function(c){var p=c.p,o2=Object.create(c.pc),hd=p.hd||[0,0],idle=p.k==="idle",hy=idle?p.ho:Math.max(0,hd[1]+(p.ho||0));o2.at=capa(c,"b");o2.head=capa(c,"f");if(c.pc.gorro||c.pc.gorroAt){var hz=mk(c.W,c.W),hq=hz.getContext("2d");if(c.pc.gorroAt)hq.drawImage(c.pc.gorroAt,0,0);hq.drawImage(o2.head,0,0);if(c.pc.gorro)hq.drawImage(c.pc.gorro,0,0);o2.head=hz}c.pc=o2;if(idle&&c.pc.tail){var L2=mk(c.W,c.W),lg=L2.getContext("2d");lg.drawImage(c.pc.legs,0,0);lg.drawImage(c.pc.tail,0,0);o2.legs=L2}
  if(o.atras)c.lay(function(s){o.atras(s,c)});
  c.pas("torso",idle?0:hd[0],hy,null,o2.at);CS(c);if(idle&&(C.fx||o.quieto))c.lay(function(s){(o.quieto||C.fx)(s,c)})};
 if(o.fx)C.fx=o.fx;if(o.mid)C.mid=o.mid;if(o.under)C.under=o.under;
 C.pose=function(an,f){var p;if(an==="idle"){p=sIdle(f);if(o.idle)o.idle(p,f);return p}p=B.pose(an,f);p.lag=p.lag||[0,0];if(o.run&&an==="run")o.run(p,f);return p};
 C.post=B.post;ST[id]=C;return C}
/* paletas: masa oscura + un acento por héroe */
var INK2="#07050e";
var PIEL={zaf:M(["#2c1520","#5f3029","#a06340","#cf9058","#ecc08a"]),gli:M(["#0c2c38","#17685a","#45c78c","#8df0b6","#dcffe6"]),bom:M(["#1e0f1c","#432420","#744431","#a26e4c","#d2a377"]),gra:M(["#4a2030","#a35c48","#e4a27a","#fccda0","#ffe8ca"]),lup:M(["#4a2434","#a26452","#dda680","#f6d0ac","#ffeeda"])};
var ORO=M(["#4a2414","#96561a","#e0a028","#ffd257","#fff2b4"]),BLA=M(["#3c4258","#8089a4","#c4ccdc","#eef2f8","#ffffff"]),CIA=M(["#0c3448","#15809a","#26d2e4","#8ef6ff","#ecffff"]);
/* ---- ZAFIRA: abrigo azul medianoche con ribete de oro ---- */
var ZA=M(["#0a0f26","#121d4c","#1d3486","#2f5fd0","#6fa2f4"]),ZP=M(["#0b0a18","#15132c","#242048","#3a3570","#5d579e"]);
hybrid("zafira",{donor:"nova",at:[26.6,17.2],back:["hb","hb2","hb3"],front:["nk","hd","ht","di","er"],del:["scarf"],leg:ZP,boot:ORO,sole:ORO,hand:PIEL.zaf,arm:[[ZA,0,1.72],[ORO,1.6,1.8,.15]],
 re:{tela:ZA,"legs.tela":ZP,blanco:BLA,"legs.blanco":ORO,gris:BLA,naranja:ORO,rojo:ORO,piel:PIEL.zaf,oro:ORO,cian:CIA},
 fx:function(s,c){var p=c.p,h=c.J.fa&&c.J.fa.h,i,q=AH.H.zafira;if(p.coin&&h)q.coin(s,h[0]+p.coin[0],h[1]+p.coin[1],p.coin[2]);if(p.rain>0&&p.rain<5){q=p.rain;var R0=[[-11,6],[9,5],[-6,2],[14,9]];for(i=0;i<4;i++)AH.H.zafira.coin(s,24+R0[i][0],R0[i][1]+[0,4,0,2,8][q]*(i%2?1:.7),i+q)}},
 quieto:function(s,c){var f=c.p.i;AH.H.zafira.coin(s,38.6,28.6-[0,2,3.6,4.4,4.4,3.6,2,0][f],f)}});
/* ---- TURBO: traje de grafito con rojo de carreras ---- */
var TG=M(["#0b0e18","#161d2c","#26324a","#40557a","#6c86ac"]),TR=M(["#3c0a18","#8c1826","#e0302e","#ff6a4a","#ffb89a"]);
hybrid("turbo",{donor:"brinco",at:[25.8,18.2],back:["jp","jp2","fl"],front:["nk","hd","fin","vi"],del:["rib","braid"],leg:TG,boot:BLA,sole:TR,hand:BLA,arm:[[TG,0,1.3],[BLA,1.25,1.9,.15]],
 re:{tela:TG,naranja:TR,rojo:TR,oro:BLA,piel:TG,blanco:BLA,gris:BLA,cian:CIA},
 mid:function(s,c){var k=c.J.nl.k;s.ell(k[0]+.4,k[1],1.7,1.6,TR,PX.flat(2),{on:1,ink:"ln"})},
 fx:function(s,c){var p=c.p,i;if(p.burst)for(i=0;i<3;i++)sq(s,c.J.hip[0]-13-[0,3,1][(i+p.i)%3],c.J.hip[1]+[-6,-1,4][i],[5,4,6][i],.9,i%2?"#ffd95e":"#ff9a3c")},quieto:function(){},
 idle:function(p,f){p.fl=[.3,.42,.34,.26,.36,.44,.3,.38][f]}});
/* ---- GLITCHY: gabardina violeta con circuitos verdes ---- */
var GV=M(["#0d0a1c","#191434","#2a2254","#43387e","#6d5fb4"]),GH=M(["#08281e","#127038","#2be27a","#90ffae","#e6ffdc"]);
hybrid("glitchy",{donor:"pixa",at:[26,17],back:["hb"],front:["nk","hd","oj","h1","h2","ht"],sueltos:1,del:["drone"],leg:GV,boot:GV,sole:GH,hand:PIEL.gli,arm:[[GV,0,1.8],[GH,1.55,1.72,.15]],
 re:{tela:[GV,.05,.3],gris:[GV,.05,.42],verde:GH,piel:PIEL.gli,naranja:PIEL.gli,rojo:GV,blanco:GH,oro:GH,cian:GH},
 under:ST.pixa.under,mid:ST.pixa.mid,fx:function(s,c){var p=c.p,h=c.J.fa&&c.J.fa.h,i;if(p.claw&&h)for(i=0;i<3;i++)arcfx(s,h[0]-5,h[1],6.4+i*2.3,48+i*3,[0,146,128][p.claw],.85,["#3dff7a","#2cf5ff","#ff3db8"][i])},quieto:function(){}});
/* ---- BOMBO: bomber mostaza, pantalón de noche ---- */
var BY=M(["#3c1c10","#8a4c14","#dc9a1e","#ffcb48","#ffeeb0"]),BP=M(["#0c0a1a","#18142e","#29224c","#443a78","#6d60ac"]),BR=M(["#3c0a30","#901a5c","#f03a90","#ff86bf","#ffd4e8"]);
hybrid("bombo",{donor:"volt",at:[24.6,16.6],back:[],front:["nk","hb","hd","hf","di","cu"],del:["acc"],leg:BP,boot:BLA,sole:BR,hand:PIEL.bom,arm:[[BY,0,1.6,.3],[BR,1.5,1.78,.25]],
 re:{tela:BY,"legs.tela":BLA,naranja:BP,rojo:BP,oro:BR,"legs.oro":BR,piel:PIEL.bom,blanco:BLA,gris:BLA,cian:CIA},
 fx:function(s,c){var p=c.p,J=c.J,B2=AH.H.bombo.box,b=p.box||[0,5,0],h=J.fa.h,i,C0=p.up?[J.hip[0]+1.4,p.up]:[h[0]+b[0]+1.4,h[1]+b[1]];B2(s,C0[0],C0[1],p.up?0:b[2]||0,p.beat);if(p.wave)for(i=0;i<p.wave;i++){var R2=8.4+i*2.8;arcfx(s,C0[0]+(p.up?0:1.6),C0[1],p.up?R2:6.2+i*2.2,p.up?-112:62,p.up?-72:118,.7,i%2?"#2ce6ee":"#ff3f9a");if(p.up)arcfx(s,C0[0],C0[1],R2,72,112,.7,i%2?"#2ce6ee":"#ff3f9a")}},
 quieto:function(s,c){AH.H.bombo.box(s,37.4,37.6+c.p.ao*.5,0,[0,.8,0,.8,0,.8,0,.8][c.p.i])},idle:function(p,f){p.ho=[0,.7,0,.7,0,.7,0,.7][f];p.mo=f%4<2?"s":"g"}});
/* ---- GRAFI: mezclilla oscura manchada de pintura ---- */
var GO2=M(["#0b1026","#141f4c","#223a86","#3c62c8","#7a9cf0"]),GB=M(["#3c0a2a","#8a1a50","#ec3a86","#ff86b8","#ffd4e6"]);
hybrid("grafi",{donor:"brinco",at:[25.8,18],back:["hb","li"],front:["nk","hd","ht","bo","bo2"],del:["rib","braid"],leg:GO2,boot:GB,sole:BLA,hand:PIEL.gra,arm:[[PIEL.gra,0,1.4],[BLA,0,.55,.35]],
 re:{tela:GO2,naranja:function(u,v){return v>28.6?GO2:BLA},rojo:GO2,oro:GB,piel:PIEL.gra,blanco:BLA,"legs.blanco":GB,gris:BLA,cian:CIA},
 mid:function(s,c){var k=c.J.nl.k;stn(s,k[0]-.6,k[1]-1,"#ffd95e");stn(s,c.J.nh[0]+.4,c.J.nh[1]+1.6,"#ff4fd8")},
 fx:function(s,c){var p=c.p,h=c.J.fa.h,i,q;if(p.arc)for(i=0;i<4;i++)arcfx(s,c.J.ns[0]+5,c.J.ns[1]+3,19-i*2.1,p.arc[0],p.arc[1],1.35,["#ff4fd8","#ffd95e","#9dff5c","#2cf5ff"][i]);if(p.can)AH.H.grafi.can(s,h[0]+p.can[0],h[1]+p.can[1],p.can[2]||0);
  if(p.spray){q=[[3,-4.6,1.7],[5.4,-5.4,2.3],[5.6,-2.4,2],[7.6,-4,2.3],[7.4,-7.2,1.7]];for(i=0;i<Math.min(5,p.spray);i++)s.ell(h[0]+p.can[0]+q[i][0],h[1]+p.can[1]+q[i][1],q[i][2]*.8,q[i][2]*.8,["#ff4fd8","#ff8fe6","#2cf5ff","#ff4fd8","#ffd95e"][i],null,{fx:1,nol:1})}},
 quieto:function(s,c){AH.H.grafi.can(s,39.6,29.4+c.p.ao-[0,1,0,1,0,0,0,0][c.p.i],-8+[0,14,-8,14,0,0,0,0][c.p.i])}});
function stn(s,x,y,c){s.rect(x,y,1.6,1,c,null,{fx:1,on:1,nol:1});s.rect(x+.6,y+1,1,1,c,null,{fx:1,on:1,nol:1})}
/* ---- LUPE: rebozo turquesa sobre falda de noche ---- */
var LT2=M(["#08242e","#0f525c","#1a9a94","#58dcc4","#c8fff0"]),LS=M(["#140a28","#281650","#48288a","#7448c4","#b48cf0"]),LP=M(["#3c0a2c","#901a58","#f04488","#ff92bc","#ffd8e8"]);
hybrid("lupe",{donor:"kumo",at:[24.4,17.4],back:["hb"],front:["nk","hd","ht","fw","hj","er"],del:["staff"],leg:LS,boot:BLA,sole:LP,hand:PIEL.lup,arm:[[LT2,0,1.2],[PIEL.lup,1.1,1.95]],
 re:{tela:LS,"torso.tela":[LT2,.1,.9],gris:[LT2,.1,.9],blanco:[LT2,.1,.9],cian:LP,oro:ORO,piel:PIEL.lup,naranja:ORO,rojo:LP},
 mid:function(s,c){var J=c.J,p=c.p,a=J.nl.k,b=J.fl.k,x=J.hip[0],y=J.hip[1],w=sin1((p.ph||0)-.15)*1.6*(p.sp||0),m=Math.max(a[0],b[0]),l=Math.min(a[0],b[0]);
  s.poly([x-3,y-1.4,x+4.2,y-1.4,m+3,y+4,m+2.4+w,y+8.2,(x+m)/2+.6,y+7.2-w,(l+x)/2-.4,y+8.6+w,l-2.6+w,y+7.4,x-3.6,y+3.4],LS,function(u,v){return tone(.42-(u-x)*.07+.2*Math.sin((u-w*(v-y)*.2)*1.6))},{ink:"fa"});str(s,l-2+w,y+6.4,m+2+w,y+7,LP,2,"fa",.6)},
 fx:function(s,c){var p=c.p,h=c.J.fa&&c.J.fa.h,Q=AH.H.lupe;if(p.sm)arcfx(s,c.J.ns[0]+5,c.J.ns[1],14,p.sm[0],p.sm[1],1.3,"#96ffa4");if(p.ch&&h)Q.chancla(s,h[0]+p.ch[0],h[1]+p.ch[1],p.ch[2]);if(p.bang){sq(s,11,4,2.4,6,"#ff3d6e");sq(s,11,11.4,2.4,2.2,"#ff3d6e")}},
 quieto:function(s,c){var y=26+c.p.ao;AH.H.lupe.chancla(s,37,y-1.2,8);limb(s,30.4,y+.4,33.6,y+4.2,2,1.8,LT2,-.12,{ink:"mg"});limb(s,33.6,y+4.2,36.2,y+2,1.5,1.3,PIEL.lup,.1,{ink:"mn"})}});
/* ---- TRAJES: el mismo héroe con otra ropa. o: re (materiales), pinta (piezas), atras (lista de piezas nuevas de fondo), sobre, wv, mid y paletas ---- */
AH.traje=function(id,key,o){var nom=id+"#"+key,C,k;if(HO[id]){var q={};for(k in HO[id])q[k]=HO[id][k];for(k in o)q[k]=k==="re"?Object.assign({},HO[id].re,o.re):o[k];q.de=id;q.atras=HO[id].atras;C=hybrid(nom,q)}
 else{C={};for(k in ST[id])C[k]=ST[id][k];C.sv=0;C.pose=ST[id].pose0||ST[id].pose;if(id==="nova"){var pn=C.pose;C.pose=function(an,f){return an==="run"?sRun(f,{lean:8}):pn(an,f)}}C.donor=id;["leg","shin","boot","sole","hand","arm","lw","aw","bh","eye"].forEach(function(z){if(o[z]!==undefined)C[z]=o[z]});if(o.leg&&!o.shin)C.shin=o.leg;C.fix=recol(o);if(o.del)C.bk=(C.bk||[]).filter(function(n){return o.del.indexOf(n)<0});if(o.fx)C.fx=o.fx;ST[nom]=C;if(id==="pixa"){var c0=compS(C);C.comp=function(c){if(c.p.k==="idle"){var L=c.pc.legs;c.pc.legs=mk(c.W,c.W);var g=c.pc.legs.getContext("2d");g.drawImage(L,0,0);g.drawImage(c.pc.tail,0,0);c0(c);c.pc.legs=L}else c0(c)}}else C.comp=compS(C)}
 if(o.ajusta){var pa=C.pose;C.pose=function(an,f){var p=pa.call(C,an,f);o.ajusta(p,an,f);return p}}C.pinta=o.pinta;C.sobre=o.sobre;if(o.post)C.post=o.post;if(o.mid!==undefined)C.mid=o.mid;if(o.under!==undefined)C.under=o.under;if(o.atras)C.bk=(o.atras||[]).concat(C.bk||[]);if(o.wv){var w0=C.wv;C.wv=function(c,n){var r=o.wv(c,n);return r===undefined?(w0?w0(c,n):null):r}}
 return C};
AH.kit={M:M,T:T,limb:limb,chain:chain,rpoly:rpoly,str:str2,sq:sq,arcfx:arcfx,tone:tone,sph:sph,tail:tail,dir:dir,put:put,dev:dev,PIEL:PIEL,ORO:ORO,BLA:BLA,CIA:CIA,sheet:sheet,mk:mk,flat:PX.flat};
function str2(s,x1,y1,x2,y2,m,t,ik,r,suelta){s.cap(x1,y1,x2,y2,r||(s.big?.42:.5),m,PX.flat(t),suelta?{ink:ik}:{on:1,ink:ik})}
AH.hybrid=hybrid})();

/* ===================== XOLO, POMEO, PAPITAS: mismo diseño, ciclos nuevos ===================== */
(function(){
var K="#1b1230",W="#ffffff",CS=typeof CH!=="undefined"&&CH.D||{};
/* pata de dos huesos: apoyo que barre hacia atrás y vuelo con doblez */
function leg4(s,x,y0,u,fr,m,paw,b,ik,amp){var tx,ty=35,k;u=((u%1)+1)%1;if(amp){if(u<.5){tx=x+amp*(1-u*4)}else{k=(u-.5)*2;tx=x+amp*(-1+2*k);ty=35-Math.sin(k*Math.PI)*3.4}}else tx=x;
 var mx=(x+tx)/2+(fr?.9:-1.1)*(amp?1+(35-ty)*.35:.5),my=(y0+ty)/2+.3;limb(s,x,y0,mx,my,1.7,1.25,m,b,{ink:ik});limb(s,mx,my,tx,ty-.2,1.25,1.05,m,b,{ink:ik});s.ell(tx+.5,ty+.4,1.7,1.1,paw||m,sph(tx,ty-.2,2,1.6,.3+b),{ink:ik})}
function legs4(s,p,y0,m,paw){var r=p.run,u=p.i/8,a=r?4.2:0,l=p.legs||[0,0,0,0];leg4(s,15.4+l[1],y0,u+.5,0,m,paw,-.45,"q1",a);leg4(s,25.4+l[3],y0,u,1,m,paw,-.45,"q3",a);leg4(s,12.8+l[0],y0,u,0,m,paw,0,"q0",a);leg4(s,22.8+l[2],y0,u+.5,1,m,paw,0,"q2",a)}
function quad(an,f){var p={i:f,an:an,b:0,hb:0,hx:0,hy:0,tl:0,er:0,ey:"o",run:an==="run"};
 if(an==="run"){p.b=[-1,0,-1,-2,-1,0,-1,-2][f];p.hb=[-1,0,1,0,-1,0,1,0][f];p.tl=[2,3,2,0,-2,-3,-2,0][f];p.er=[1,2,2,1,0,2,2,1][f]}
 else if(an==="atk"){p.b=[1,-1,-1,0,0][f];p.hx=[-3,-1,-1,-1,0][f];p.hy=[1,-1,-1,0,0][f];p.tl=[-2,3,2,1,0][f];p.er=[2,-1,-1,0,0][f];p.legs=[[0,0,-1,-1],[-1,-1,2,1],[-1,-1,2,1],[0,0,1,0],[0,0,0,0]][f];p.ey=f&&f<3?"f":"o"}
 else if(an==="spc"){p.b=[1,0,0,0,0,0][f];p.hy=[1,-2,-4,-4,-3,-1][f];p.hx=[0,-1,-1,-1,-1,0][f];p.tl=[-1,2,3,2,3,1][f];p.ey="h"}
 else if(an==="hit"){p.b=[0,1][f];p.hx=[-3,-1][f];p.hy=[-1,1][f];p.tl=[-3,-1][f];p.er=[3,2][f];p.legs=[[1,1,3,3],[0,0,1,1]][f];p.ey="x"}
 else{p.b=0;p.bb=[0,0,.6,.6,.6,.6,0,0][f];p.hy=[0,0,0,1,1,1,1,0][f];p.tl=[0,1,2,1,0,-1,-2,-1][f];p.er=[0,0,0,0,2,0,0,0][f];p.ey=f===6?"b":"o"}return p}
AH.H.xolo={pal:CS.xolo&&CS.xolo.pal,pet:1,pose:quad,draw:function(s,p){var f=p.i,b=p.b,t=p.tl,e=p.er,i;
  s.oy=b;limb(s,11,26,8,21.6+t*.2,1.5,1.1,"fur",.05,{ink:"t"});limb(s,8,21.6+t*.2,6.4-t*.35,17.4+Math.abs(t)*.3,1.1,.7,"fur",.1,{ink:"t"});s.oy=0;legs4(s,p,28+b,"fur","fur");
  s.oy=b;s.ell(19,27.4-(p.bb||0)*.4,8.6,(p.run?4.2:4.8)+(p.bb||0)*.3,"fur",sph(16,24,9,6,.15));
  s.oy=b+p.hb+p.hy;s.ox=p.hx;var h=f>0&&f<5&&p.an==="spc";
  s.ell(27.6,20,5.6,5,"fur",sph(26,18,6,6,.15));if(h)limb(s,30.6,20,33.6,16.4,2.6,2,"fur",.1);else s.ell(32,22.4,3.4,2.4,"fur",sph(31,21.5,3.6,3,.2));
  s.poly([22,18,21-e*1.3,5+Math.abs(e)*1.3,27,15],"fur",sph(23,11,4,7,.1));s.poly([27.5,15,31-e*1.3,5+Math.abs(e)*1.3,31.5,17],"fur",sph(30,10,3,7,.1));s.cap(23,12.4,22.6-e*.8,9.4+Math.abs(e)*.8,.55,"in",2,{on:1});s.cap(30,12,30.2-e*.8,9+Math.abs(e)*.8,.55,"in",2,{on:1});
  s.ell(25,14.6,2.6,1.8,"tuft",sph(24,14,3,2,.3));
  if(p.ey==="h"||p.ey==="b")s.dots(p.ey==="h"?[27,19,28,18,29,19]:[27,19,28,19,29,19],K);else if(p.ey==="x")s.dots([27,18,28,19,29,18,27,20,29,20],K);else{s.dots([28,18,28,19,29,18,29,19],"e",2);s.dot(28,18,W);s.dot(29,19,K);if(p.ey==="f")s.dots([27,16,28,17,29,17],K)}
  if(h){s.dot(35,14,"nose");s.dots([34,18,35,17,35,18],"#ff7a8a")}else{s.dot(35,21,"nose");s.dots(p.ey==="f"?[33,24,34,25,35,24]:[33,24,34,24],p.ey==="f"?"#ff7a8a":"#2a1d3a")}
  s.ox=Math.round(p.hx/2);s.oy=b+Math.round((p.hb+p.hy)/2);for(i=0;i<4;i++)s.ell(22+i*2.2,25.4-i*.3,1.4,1.3,i%2?"fl":"#ffc21f",sph(21.5+i*2.2,25,2,2,.3));s.dot(21,26,"lf",2);s.ox=s.oy=0;
  if(p.an==="atk"&&(f===1||f===2))for(i=0;i<f+1;i++)arcfx(s,30.6,22,4.4+i*2.1,50,130,.8,i%2?"#ffc21f":"#ffd9a0");
  if(p.an==="spc"&&f>0&&f<5)for(i=0;i<5;i++){var a=i*1.26+f*.5;s.ell(20+Math.cos(a)*15,18+Math.sin(a)*11-f,1.3,1.3,i%2?"fl":"#ffc21f",sph(19.6+Math.cos(a)*15,17.6+Math.sin(a)*11-f,1.6,1.6,.3),{nol:1})}}};
AH.H.pomeo={pal:CS.pomeo&&CS.pomeo.pal,pet:1,pose:function(an,f){var p=quad(an,f);if(an==="idle")p.ey=f>4&&f<7?"h":"o";return p},draw:function(s,p){var f=p.i,b=p.b,t=p.tl,e=p.er,i;
  s.oy=b;var bx=7+t*.4,by=20.4;limb(s,11.4,27,bx,by,2,1.8,"fur",.08,{ink:"t"});limb(s,bx,by,8.4+t*1.1,14.6+Math.abs(t)*.3,1.8,1.4,"fur",.1,{ink:"t"});s.cap(bx-1.4,by-.6,bx+1.2,by-1.2,.55,"str",1,{on:1});s.cap(bx-.8+t*.4,by-3.2,bx+1.6+t*.4,by-3.8,.55,"str",1,{on:1});s.oy=0;legs4(s,p,29+b,"fur","wh");
  s.oy=b;s.ell(19.5,28.2-(p.bb||0)*.4,9.2,(p.run?4.9:5.6)+(p.bb||0)*.3,"fur",sph(16,25,10,7,.1));s.ell(23,31,5.4,3,"wh",sph(22,29,6,4,.3),{on:1});s.dots([14,25,15,24,17,24,18,25],"str",1);
  s.oy=b+p.hb+(p.an==="spc"?Math.round(p.hy/2):p.hy);s.ox=p.hx;s.ell(27.4,21.4,7,6,"fur",sph(25.6,19,7.5,7,.15));s.poly([21.5,18,22-e*.7,10.5+Math.abs(e)*.7,26,15.5],"fur",sph(23,14,4,5,.1));s.poly([28.5,15.5,32-e*.7,10+Math.abs(e)*.7,33.2,18],"fur",sph(31,14,4,5,.1));s.dots([23,14,23,15,31,14,31,15],"in",2);
  s.ell(29.6,24,4,2.8,"wh",sph(29,23,5,4,.4),{on:1});s.dots([24,17,25,16,26,17],"str",1);
  var y=p.ey;if(y==="o"||y==="f"){s.dots([26,20,26,21,26,22,31,20,31,21,31,22],"e",2);s.dot(26,20,W).dot(31,20,W);s.dots([27,21,27,22,32,21,32,22],K);if(y==="f")s.dots([25,18,26,19,27,19,31,19,32,18],K)}else if(y==="h")s.dots([25,21,26,20,27,21,30,21,31,20,32,21],K);else if(y==="x")s.dots([25,20,26,21,27,20,25,22,27,22,30,20,31,21,32,20,30,22,32,22],K);else s.dots([25,21,26,21,27,21,30,21,31,21,32,21],K);
  s.dot(29,23,"nose",2).dot(30,23,"nose",2);s.dots([28,25,29,24,30,25,31,24],"#5a4a5e");s.dots([34,22,35,22,34,24,35,25],"#e8e6f4",3,1);s.ox=s.oy=0;
  if(p.an==="atk"){if(f===0){limb(s,24,29,26,25.6,1.6,1.4,"fur",0,{ink:"pw"});s.ell(26.4,25,1.8,1.5,"wh",sph(26,24.6,2,2,.3),{ink:"pw"})}if(f===1||f===2){limb(s,25,29,31.6,26.6,1.8,1.5,"fur",0,{ink:"pw"});s.ell(33,26.2,2.1,1.7,"wh",sph(32.4,25.6,2.4,2.2,.3),{ink:"pw"});for(i=0;i<3;i++)arcfx(s,28,24,8+i*1.7,64+i*3,f===1?142:118,.6,i===1?"#ffb8d4":W)}}
  if(p.an==="spc"&&f>0)for(i=0;i<3;i++){var q=(f*.18+i*.33)%1,hx=[5,20,35][i]+Math.round(sin1(q))*1,hy=Math.round(13-q*8)-(i===1?4:0);if(q<.86)s.dots([hx-1,hy-1,hx+1,hy-1,hx-2,hy,hx-1,hy,hx,hy,hx+1,hy,hx+2,hy,hx-1,hy+1,hx,hy+1,hx+1,hy+1,hx,hy+2],i%2?"#ff8fc0":"#ff4f8b",2);if(q<.86)s.dot(hx-1,hy-1,"#ffd8e8",4)}}};
AH.H.papitas={pal:CS.papitas&&CS.papitas.pal,pet:1,pose:function(an,f){var p={i:f,an:an,run:an==="run",ey:"o"},n=an==="run"||an==="idle"?8:an==="spc"?6:an==="atk"?5:2,u=f/n;p.fl=an==="hit"?1:Math.round(-1.2-sin1(u)*1.4);p.w=an==="run"?u*2:u;p.am=an==="run"||an==="spc"?3.8:2.4;p.x=an==="atk"?[-1,1,1,0,0][f]:an==="hit"?[-2,-1][f]:0;p.mun=an==="idle"&&f>1&&f<5;if(an==="idle"&&f===6)p.ey="b";if(an==="spc")p.ey="h";if(an==="hit")p.ey="x";p.tl=sin1(u+.2);p.dx=an==="run"?1:0;return p},draw:function(s,p){var f=p.i,i,cy=33,q,z=p.i/8;
  /* nube viva: los copos suben y bajan por turnos */
  function pf(x,y,rx,ry,k){var d=sin1(z+k)*.5;s.ell(x,y-d,rx+d*.5,ry+d*.5,"cl",sph(x-1.4,y-2.4,rx+.8,ry+1,.36))}
  s.oy=0;if(p.run)for(i=0;i<3;i++){q=((p.i/8+i/3)%1);if(q<.8){var r=2-q*1.4;if(r>.8)s.ell(7.6-q*6.4,34-i*1.6+q,r,r*.8,"cl",sph(7-q*6.4,33-i*1.6,r+.4,r+.4,.3),{nol:1})}}
  s.oy=Math.round(p.fl*.5);s.ox=0;var lf=-p.w;function cl2(){s.ell(20,cy,11,3.6,"cl",sph(17,31,12,5,.35));pf(12.6,cy-2,4.6,3.6,0);pf(20.5,cy-3,5.4,4.2,.33);pf(28,cy-2,4.4,3.4,.66)}
  s.ox=p.x;s.oy=p.fl;limb(s,12,27,8.4,24.4+p.tl*.8,1.4,1.2,"or",0,{ink:"tl"});limb(s,8.4,24.4+p.tl*.8,7-p.tl*.6,21.6+p.tl*.4,1.2,.9,"or",.1,{ink:"tl"});
  s.oy=Math.round(p.fl*.5);s.ox=0;cl2();s.ox=p.x;s.oy=p.fl;
  /* ala de plumas: la punta llega tarde */
  var T=[[9.6,10.6,1.7,1],[11.2,13.6,1.6,1],[11,17,1.5,.75],[9,20,1.4,.45],[6.4,22.4,1.3,.1]];for(i=0;i<5;i++){var wy=sin1(p.w-(4-i)*.035)*p.am*T[i][3],bx=15.5;s.cap(bx-2.5,20,bx-T[i][0]+Math.abs(wy)*.25,T[i][1]+wy,T[i][2],"wg",sph(bx-7,14+wy,9,8,.15-i*.06),{under:1})}
  q=sin1(p.w)*p.am*.3;s.ell(11.9,18.6+q,3.4,2.8,"wg",sph(12.5,17,4,3,.3),{under:1});
  s.ell(19.5,24.6,6.6,5.4,"fur",sph(17,22,7,6,.25));s.ell(16,23,2.6,2.2,"or",sph(15,22,3,3,.2),{on:1});s.dots([23,29,24,29,16,29,17,29],"fur",3);
  s.ell(21,15.6,6.6,5.8,"fur",sph(19,13,7,6.5,.25));s.ell(17.4,13.4,2.8,2.6,"or",sph(16,12,3,3,.2),{on:1});s.ell(25.6,13,1.6,1.4,"br",sph(25,12,2,2,.2),{on:1});
  var e=p.run?.8:0;s.poly([15,13.5,15-e,6.5+e,20,10.5],"or",sph(16,9,4,4,.2));s.poly([23.5,10.5,27.5-e,6.5+e,27.4,14],"fur",sph(26,9,4,4,.2));s.dots([16,10,16,11,26,10,26,11],"in",2);
  if(p.mun||p.ey==="h")s.dots([20,16,21,15,22,16,24,16,25,15,26,16],K);else if(p.ey==="b")s.dots([20,16,21,16,22,16,24,16,25,16,26,16],K);else if(p.ey==="x")s.dots([20,15,21,16,22,15,20,17,22,17,24,15,25,16,26,15,24,17,26,17],K);else{s.dots([21,15,21,16,25,15,25,16],"e");s.dot(21,15,W).dot(25,15,W)}
  s.dot(23,17,"nose",2);s.dots([22,18,23,19,24,18],"#5a3a4a");if(p.mun||p.an==="spc")s.dots([23,19,22,19],"#ff7a8a");s.dots([29,17,30,16,29,19,30,19],"#c8c6d8",3,1);
  var up=p.an==="spc"&&f>0&&f<5,b2=up?22:26,y2=up?5:p.an==="atk"?[23,18,18,20,21][f]:21;
  s.poly([b2,y2+2,b2+5,y2+2,b2+4.4,y2+7,b2+.6,y2+7],"box",sph(b2+1,y2+3,4,5,.1));s.dots([b2+1,y2+1,b2+2,y2,b2+3,y2+1,b2+4,y2,b2+2,y2+1,b2+3,y2-1],"fry",3);s.dot(b2+2,y2+4,"#ffd23c",3);s.ell(b2,y2+4,1.4,1.2,"fur",sph(b2-.5,y2+3.5,2,2,.3));
  if(p.mun)s.dots([24,17,24,16],"fry",3);
  s.oy=Math.round(p.fl*.6);if(!up){s.dots([18,5,19,4,20,4,21,4,22,4,23,4,24,5,23,6,22,6,21,6,20,6,19,6],"#ffd23c",3,1);s.dots([20,4,21,4],"#fff7c0",4,1)}s.ox=s.oy=0;
  if(p.an==="atk"&&(f===1||f===2))for(i=0;i<3;i++)s.cap(31+i*1.6+f*1.6,17-i*4-f,33+i*1.6+f*1.6,16-i*4-f,.75,"fry",i===1?4:3);
  if(p.an==="spc"&&f>0)for(i=0;i<6;i++){var fx=4+i*6.2,fy=(i*7+f*5)%22+1;if(Math.abs(fx-22)<9&&fy>3)continue;s.cap(fx,fy,fx+1,fy+2.2,.75,"fry",i%2?3:4)}}};
})();

/* ---------- conexión con el juego ---------- */
function mez(a,b,t){if(a===b)return a;if(typeof a==="number"&&typeof b==="number")return a+(b-a)*t;if(a&&b&&a.pop&&b.pop&&a.length===b.length)return a.map(function(v,i){return mez(v,b[i],t)});return t<.5?a:b}
var ENT={i:1,puff:1,cloud:1,rain:1,claw:1,wave:1,spray:1,cur:0,hol:1,bolt:1,dash:1,land:1,up:0};
function suave(C){if(C.sv)return;C.sv=1;var o=C.pose;C.pose0=o;C.pose=function(an,f){var a=Math.floor(f),t=f-a;if(!t)return o.call(C,an,a);var n=NF[an]||8,A=o.call(C,an,a),B=o.call(C,an,an==="idle"||an==="run"?(a+1)%n:Math.min(n-1,a+1)),q={},k;for(k in A)q[k]=ENT[k]||typeof A[k]==="string"?(t<.5?A[k]:B[k]):mez(A[k],B[k],t);for(k in B)if(!(k in q)&&t>=.5)q[k]=B[k];if(typeof A.ph==="number"&&typeof B.ph==="number"){var d=B.ph-A.ph;if(an==="idle"||an==="run")d-=Math.round(d);q.ph=A.ph+d*t}return q}}
/* un aspecto con f:"traje" es de un solo héroe y trae su propia figura */
AH.deTraje=function(id,sk){var K=sk&&N.SKINS&&N.SKINS[sk];return K&&K.f==="traje"&&K.h===id?K.tr:null};
AH.raw=function(id,an,f,big,tr){if(tr){var nt=id+"#"+tr;if(ST[nt]){suave(ST[nt]);var cz0=stripFrame(nt,an,an==="run"&&id==="nova"?f*1.5:f,big);return cz0&&ST[nt].post?ST[nt].post(cz0,an,f,big):cz0}}if(ST[id])suave(ST[id]);else if(AH.H[id]&&AH.H[id].pose&&!AH.H[id].pet)suave(AH.H[id]);if(id==="nova"&&an==="run"){var sv=N.SPR_BIG;N.SPR_BIG=big?1:0;try{var nv=oldF("nova","run",f,0)}finally{N.SPR_BIG=sv}return nv&&nv.width===(big?72:48)?nv:null}if(ST[id]){var cz=stripFrame(id,an,f,big);return cz&&ST[id].post?ST[id].post(cz,an,f,big):cz}var C=AH.H[id];if(!C)return null;if(C.pet){if(!C.pal)return null;var q=new PX.S(40,40,C.pal),pq=C.pose(an,Math.floor(f)),dt=tr&&AH.mascota&&AH.mascota[id+"#"+tr];if(dt&&dt.antes)dt.antes(q,pq,an);C.draw(q,pq);if(dt&&dt.despues)dt.despues(q,pq,an);return q.render()}var s=sheet(big),dm=tr&&AH.mascota&&AH.mascota[id+"#"+tr],ps=posa(C,an,f);if(dm){if(dm.antes){C.draw(sheet(big),ps,an,f);dm.antes(s,ps,an)}C.draw(s,ps,an,f);dm.despues(s,ps,an)}else C.draw(s,ps,an,f);var cv=render(s);return C.post?C.post(cv,an,f,big):cv};
/* arranque, freno y vuelta: los cuadros que faltaban entre quieto y corriendo. Salen de los mismos huesos de cada héroe (piernas, brazos, inclinación y pelo que llega tarde) */
var PT={arr:[{lean:-7,x:-1.2,sq:.9,n:[-14,30,4],f:[16,36,14],an:[34,56],af:[-26,70],hd:[-.6,.5],lag:[.8,.3],sp:-.1},{lean:19,x:.6,sq:.2,n:[-40,58,8],f:[42,8,26],an:[44,70],af:[-46,82],hd:[.7,0],lag:[-1.3,-.3],sp:.5},{lean:15,x:.4,sq:0,n:[-30,34,0],f:[34,30,22],an:[20,72],af:[-24,84],hd:[.3,.2],lag:[-1.2,.5],sp:.8}],
 fre:[{lean:-12,x:1,sq:.3,n:[-42,6,-20],f:[2,40,12],an:[-46,30],af:[52,40],hd:[.9,.1],lag:[1.2,-.2],sp:-.5,ey:"f",mo:"t"},{lean:-17,x:1.6,sq:.9,n:[-46,12,-22],f:[-2,56,14],an:[-60,26],af:[60,34],hd:[.7,.6],lag:[1.4,.5],sp:-.6,ey:"f",mo:"t"},{lean:-8,x:.8,sq:.6,n:[-30,14,-8],f:[8,38,8],an:[-40,30],af:[40,40],hd:[.2,.5],lag:[.7,.6],sp:-.3},{lean:4,x:.2,sq:.3,n:[-14,8,0],f:[16,20,0],an:[-6,24],af:[16,28],hd:[-.4,.2],lag:[-.8,0],sp:.15},{lean:1,x:0,sq:.1,n:[-10,4,0],f:[17,16,0],an:[-10,18],af:[12,22],hd:[0,0],lag:[-.3,0],sp:.05}],
 vue:[{lean:17,x:-1.8,sq:.7,n:[28,16,20],f:[46,18,28],an:[-52,36],af:[44,44],hd:[-.7,.4],lag:[-1.2,.2],sp:.3,ey:"f",mo:"t"},{lean:21,x:-.6,sq:.8,n:[-18,54,6],f:[48,14,28],an:[-20,62],af:[10,70],hd:[.5,.4],lag:[-1.4,.4],sp:.6},{lean:17,x:.4,sq:.1,n:[-40,52,6],f:[40,16,26],an:[40,72],af:[-44,82],hd:[.5,0],lag:[-1.2,.2],sp:.8}]};
function trans(C,an,f){var b=C.pose("hit",0),q=PT[an][Math.max(0,Math.min(PT[an].length-1,Math.floor(f)))],p={},k;for(k in b)p[k]=b[k]&&b[k].slice?b[k].slice():b[k];for(k in q)if((k!=="an"&&k!=="af")||b[k])p[k]=q[k].slice?q[k].slice():q[k];p.k=an;p.i=f;p.ey=q.ey||"o";p.mo=q.mo||"s";p.ph=an==="fre"?.4+f*.1:f*.2;p.y=0;p.air=0;p.tool=null;return p}
function posa(C,an,f){return PT[an]?trans(C,an,f):C.pose(an,f)}
/* líneas de tiempo con intermedios: anticipación sostenida, golpe en un cuadro, estela y recobro suave */
var TL={idle:{n:32,cyc:3.2,m:[0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,5.5,7,7,7.5,0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6,6,7,7.5]},run:{n:12,cyc:.6},trot:{n:8,cyc:.5},atk:{n:14,cyc:.7,m:[0,0,.25,1,1.5,2,2,2.25,2.5,3,3.25,3.5,4,4]},spc:{n:18,cyc:.7875,m:[0,0,.25,.5,1,1.5,2,2.5,3,3,3,3.5,4,4,4.25,4.5,5,5]},hit:{n:4,cyc:.24,m:[0,0,.5,1]},arr:{n:3,cyc:.165},fre:{n:6,cyc:.32,m:[0,1,1,2,3,4]},vue:{n:3,cyc:.18}};
var FL={idle:[0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6,7,7.5],atk:[0,.25,1,1.5,2,2.25,2.5,3,3.25,3.5,4],spc:[0,.25,.5,1,1.5,2,2.5,3,3.5,4,4.25,4.5,5],hit:[0,.5,1]};
var TN={n:8,cyc:.62},NF={idle:8,run:12,atk:5,spc:6,hit:2,arr:3,fre:5,vue:3},CA={},tok="";
function mine(id){return!!(ST[id]||AH.H[id])}
AH.mine=mine;
/* limpieza: ningún pixel suelto sin vecinos */
function clean(cv){var W=cv.width,H=cv.height,g=cv.getContext("2d"),im=g.getImageData(0,0,W,H),d=im.data,hit=0;for(var y=0;y<H;y++)for(var x=0;x<W;x++){var i=(y*W+x)*4+3;if(!d[i])continue;var ok=0;for(var b=-1;b<2&&!ok;b++)for(var a=-1;a<2;a++){if(!a&&!b)continue;var X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<W&&Y<H&&d[(Y*W+X)*4+3]){ok=1;break}}if(!ok){d[i]=0;hit=1}}if(hit)g.putImageData(im,0,0);return cv}
N.sprHas=function(id){return mine(id)||(oldH?oldH(id):false)};
/* el juego y el menú piden primero sprAnim y luego heroF: así se sabe que f ya viene en nuestra línea de tiempo */
N.sprAnim=function(id,an){if(!mine(id))return oldA?oldA(id,an):null;if(PT[an]&&AH.H[id]&&AH.H[id].pet)an="run";var t=an==="run"&&id==="nova"?TN:an==="run"&&AH.H[id]&&AH.H[id].pet?TL.trot:TL[an]||TL.idle;tok=id+"|"+(TL[an]?an:"idle");return{n:t.n,cyc:t.cyc,uno:PT[an]?1:0}};
N.heroF=function(id,an,f,sk){if(!mine(id))return oldF.apply(this,arguments);if(!TL[an])an="idle";if(PT[an]&&AH.H[id]&&AH.H[id].pet)an="run";var own=tok===id+"|"+an,t=TL[an],n=an==="run"&&(id==="nova"||AH.H[id]&&AH.H[id].pet)?8:NF[an],i;tok="";f=+f||0;
 var pt=!!(AH.H[id]&&AH.H[id].pet);if(own)i=t.m?t.m[((Math.floor(f)%t.n)+t.n)%t.n]:Math.floor(f);else if(an==="run"&&!N.SPR_BIG)/* llamadas viejas: ciclo de 6 (o medios cuadros) */i=Math.floor(f*n/6+1e-6);else i=Math.floor(f);
 if(pt)i=Math.floor(i);i=((i%n)+n)%n;if(sk==null)sk=N.S&&N.S.skin&&N.S.skin[id];sk=sk|0;return AH.get(id,an,i,sk)};
/* cuadro exacto con caché propia: id|an|cuadro|aspecto|grande */
AH.get=function(id,an,i,sk){var big=N.SPR_BIG?1:0,k=id+"|"+an+"|"+i+"|"+sk+"|"+big,c=CA[k];if(c)return c;
 var tr=AH.deTraje(id,sk);try{c=AH.raw(id,an,i,big,tr);if(c&&(tr||!(id==="nova"&&an==="run")))c=clean(c)}catch(e){if(!AH.err){AH.err=String(e&&e.stack||e)}c=null}
 if(!c)return oldF.call(N,id,an,an==="run"?i%6:i,sk);
 if(sk&&!tr&&N.X&&N.X.skinF)c=N.X.skinF(c,sk);return CA[k]=c};
/* en partida: el especial arranca en su primer cuadro, el héroe quieto ataca al ritmo de su arma y acusa los golpes */
var WQ=null,WI="";
/* prepara los cuadros del héroe poco a poco al empezar para que ninguno se dibuje por primera vez a media pelea */
function warm(P){var sk=N.S&&N.S.skin&&N.S.skin[P.id]|0,k=P.id+"|"+sk;if(WI!==k){WI=k;WQ=[];["run","idle","arr","fre","vue","atk","spc","hit"].forEach(function(an){if(PT[an]&&AH.H[P.id]&&AH.H[P.id].pet)return;if(FL[an]&&!(AH.H[P.id]&&AH.H[P.id].pet)){FL[an].forEach(function(i){WQ.push([an,i])});return}var n=an==="run"&&(id0(P.id))?8:NF[an];for(var i=0;i<n;i++)WQ.push([an,i])})}var q=WQ&&WQ.shift();if(q){AH.get(P.id,q[0],q[1],sk)}}
/* polvo del derrapón: sale hacia donde ibas */
function polvo(P,d,n){var R=N.R;if(!R||!R.FX||R.FX.length>240)return;for(var i=0;i<n;i++)R.FX.push({x:P.x+d*(3+i*1.6),y:P.y+1-(i%2),vx:d*(26+i*13),vy:-7-(i%3)*7,t:.2+i*.035,T:.36,c:i%2?"#b9a8d8":"#8d7ab4",g:26,sz:i<2?2:1})}
function id0(id){return id==="nova"||!!(AH.H[id]&&AH.H[id].pet)}
function tick(P,dt){if(!P||!mine(P.id))return;warm(P);if(P.down)return;var w=P.w&&P.w[0];
 P.ahHt=(P.ahHt||0)-dt;if(P.hp<P.ahHp-.01&&P.an!=="spc"&&P.ahHt<=0){P.an="hit";P.anT=.22;P.ahHt=.8}P.ahHp=P.hp;P.ahCd=(P.ahCd||0)-dt;
 if(P.an==="atk"&&P.moving){P.anT=0;P.an="run"}
 var wd=w&&N.WEAP&&N.WEAP[w.id];if(P.an==="idle"&&!P.moving&&w&&P.ahCd<=0&&(w.t==null||w.t<.15||wd&&!wd.cd)&&N.R&&N.R.E&&N.R.E.length){P.an="atk";P.anT=.68;P.ahCd=1.3}
 /* arranca, frena y se voltea */
 var mv=!!P.moving,fa=P.face<0?-1:1,su=P.an==="arr"||P.an==="fre"||P.an==="vue",li=su||P.an==="run"||P.an==="idle";if(!(AH.H[P.id]&&AH.H[P.id].pet)&&!(P.roll>0||P.dash>0||P.nitro>0||P.cloud>0||P.fly)&&!(N.S.opts&&N.S.opts.rm)&&li){
  if(mv&&!P.ahMv){P.an="arr";P.anT=.16;P.f=0}else if(!mv&&P.ahMv&&P.ahRt>.2){P.an="fre";P.anT=.31;P.f=0;polvo(P,fa,5)}else if(mv&&P.ahFa&&fa!==P.ahFa&&P.ahRt>.16&&Math.abs(P.mx||0)>.3){P.an="vue";P.anT=.17;P.f=0;P.ahRt=0;polvo(P,-fa,4)}
  else if(P.an==="fre"&&mv){P.an="run";P.anT=0}else if(!mv&&(P.an==="arr"||P.an==="vue")){P.an="idle";P.anT=0}}
 P.ahRt=mv?(P.ahRt||0)+dt:0;P.ahMv=mv;P.ahFa=fa;
 if(P.an!==P.ahAn){if(P.an!=="run"&&P.an!=="idle")P.f=0;P.ahAn=P.an}}
if(N.ANIM&&N.ANIM.look){var oL=N.ANIM.look;N.ANIM.look=function(P,dt){try{tick(P,dt)}catch(e){if(!AH.err)AH.err=String(e&&e.stack||e)}return oL.apply(this,arguments)}}
AH.ST=ST;
})(N);
