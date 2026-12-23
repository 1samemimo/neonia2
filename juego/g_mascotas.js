/* NEONIA · XOLO, POMEO y PAPITAS por el pincel nuevo.
   Antes: 40×40 con ocho cuadros. Ahora: mismo lienzo que los demás héroes (72 en menús, 48 en partida), pelo y piel con textura,
   galope de verdad con la espalda que se estira y se encoge, y gestos propios:
   · Xolo olfatea, mueve la cola y las orejas buscan ruidos. Aúlla con almas alrededor.
   · Pomeo (el gato real de Samuel: blanco con parches gris oscuro y pelo largo) se sienta, ronronea y se lame la pata.
   · Papitas flota en su nube y se come las papas una por una. */
(function(N){"use strict";
var AH=N.AH;if(!AH||typeof PX==="undefined")return;
var limb=AH.limb,TAU=Math.PI*2,RD=Math.PI/180;
function S1(v){return Math.sin(v*TAU)}function C1(v){return Math.cos(v*TAU)}
function sph(x,y,rx,ry,b){return PX.sph(x,y,rx,ry,b)}
/* luz con piso: el pelo claro nunca llega a negro */
function lz(cx,cy,rx,ry,b,mn){var f=PX.sph(cx,cy,rx,ry,b);mn=mn==null?1:mn;return function(x,y){var t=f(x,y);if(t<mn){t=mn;PX.lv(mn+.3)}return t}}
function cl(v,a,b){return v<a?a:v>b?b:v}
var K="#0b0714",W="#ffffff";
/* pixel exacto del lienzo */
function dev(s,x,y){return[Math.round((x+s.ox)*s.sc),Math.round((y+s.oy)*s.sc)]}
function put(s,X,Y,c){if(X<0||Y<0||X>=s.w||Y>=s.h||!c)return;var i=Y*s.w+X;s.m[i]=c;s.t[i]=2;s.c[i]=c;s.q[i]=0;s.l[i]=s.L;s.o[i]=1}
function mapa(s,x,y,rows,key){var d=dev(s,x,y);for(var j=0;j<rows.length;j++)for(var i=0;i<rows[j].length;i++){var c=key[rows[j].charAt(i)];if(c)put(s,d[0]+i,d[1]+j,c)}}
/* cadena: cola con onda que llega tarde a la punta */
function cola(s,x,y,a,da,n,L,r0,r1,ph,w,m,op,pin){for(var i=0;i<n;i++){var k=(i+1)/n,q=(a+da*k+w*k*S1(ph-k*.42))*RD,x2=x+Math.sin(q)*L,y2=y-Math.cos(q)*L,ra=r0+(r1-r0)*(i/n),rb=r0+(r1-r0)*k;limb(s,x,y,x2,y2,ra,rb,pin?pin(i,n,m):m,.05,op);x=x2;y=y2}return[x,y]}
function estrella(s,x,y,r,c,c2){var d=dev(s,x,y),i;put(s,d[0],d[1],c2||W);for(i=1;i<=r;i++){put(s,d[0]+i,d[1],c);put(s,d[0]-i,d[1],c);put(s,d[0],d[1]+i,c);put(s,d[0],d[1]-i,c)}}
/* ---------- patas de cuadrúpedo ----------
   u: 0–.5 apoyo que barre hacia atrás, .5–1 vuelo con doblez */
function pie4(u,amp,lift){u=((u%1)+1)%1;if(u<.5)return[amp*(1-u*4),0,0];var k=(u-.5)*2,e=k*k*(3-2*k);return[amp*(-1+2*e),Math.sin(k*Math.PI)*lift,Math.sin(k*Math.PI)]}
function pata(s,x,y,o){/* o: {dx,up,k,tras,m,paw,b,ink,r,L} */var gx=x+o.dx,gy=46-o.up,mx=(x+gx)/2+(o.tras?-1.5-o.k*1.6:1.1+o.k*1.4),my=(y+gy)/2+(o.tras?.6:.2)-o.k*.6,r=o.r||2;
 limb(s,x,y,mx,my,r*1.18,r*.82,o.m,o.b,{ink:o.ink});limb(s,mx,my,gx-(o.tras?.3:0),gy-.8,r*.78,r*.66,o.m2||o.m,o.b,{ink:o.ink});
 if(o.bd)limb(s,mx+(gx-mx)*.2,my+(gy-my)*.2,mx+(gx-mx)*.55,my+(gy-my)*.55,r*.9,r*.85,o.bd,o.b,{on:1,onm:[o.m],ink:o.ink});
 s.ell(gx+.9,gy-.5,r*1.12,r*.62,o.paw||o.m,sph(gx+.2,gy-1.1,r*1.2,r*.8,.2+o.b),{ink:o.ink})}
/* galope: atrás y adelante por pares, con la espalda que se dobla */
function galope(ph){return{t1:ph,t2:ph+.1,d1:ph+.52,d2:ph+.62,b:-Math.abs(S1(ph*1+.08))*1.9+.3,sp:C1(ph+.12),hb:S1(ph+.3)*1.1}}
function basePose(an,f){var p={an:an,f:f,ph:0,b:0,sp:0,hb:0,hx:0,hy:0,tl:0,er:0,br:0,run:0,jaw:0,ey:"o",go:0};
 if(an==="run"){p.ph=f/12;p.run=1}
 else if(an==="atk"){p.b=[1.2,-1,-1.2,-.2,0][f];p.hx=[-2.4,2,2.8,1,0][f];p.hy=[1.2,-1,-.6,0,0][f];p.tl=[-.6,.9,.6,.2,0][f];p.er=[.9,-.3,-.3,0,0][f];p.jaw=[0,1,1,.3,0][f];p.go=[-1,1.6,2,.8,0][f];p.ey=f&&f<3?"f":"o"}
 else if(an==="spc"){p.b=[1,0,-.4,-.4,-.2,0][f];p.hy=[1.4,-2,-3.4,-3.4,-2.4,-.4][f];p.hx=[.4,-1,-1.6,-1.6,-1,0][f];p.tl=[-.4,.6,1,.7,.9,.3][f];p.jaw=[0,.7,1,1,.7,0][f];p.ey="h"}
 else if(an==="hit"){p.b=[.4,.8][f];p.hx=[-3,-1.2][f];p.hy=[-1,.6][f];p.tl=[-1,-.4][f];p.er=[1,.6][f];p.go=[-1.6,-.8][f];p.ey="x"}
 else{var u=f/8;p.ph=u;p.br=S1(u)*.5;p.hy=.4-C1(u)*.4;p.tl=S1(u*2)*.5;p.er=[0,0,1,.2,0,0,0,0][f];p.ey=f===6?"b":"o"}
 return p}

/* ================================ XOLO ================================ */
var PXO={fur:"#4d5f8e",dk:"#3a4772",in_:"#a86a86",tuft:"#efe6d2",ho:"#ff9a1f",ha:"#ffc42e",lf:"#2f9a5c",gem:"#46e0ea"};
var TXO={fur:"piel",dk:"piel",in_:"x",tuft:"cabello",ho:"flor",ha:"flor",lf:"x",gem:"x"};
var OX={g:{K:K,e:"#ffb52e",E:"#fff0a8",w:W,d:"#c2661a"}};
AH.H.xolo={pose:basePose,draw:function(s,p){s.pal=PXO;s.tx=TXO;s.gk="xolo";var r=p.run,G=r?galope(p.ph):null,b=G?G.b:p.b,sp=G?G.sp:0,A=r?6.2:0,i,q;
 var hx=14.6-sp*1.3+(r?.6:1.2),hy=31+b+(G?-sp*.7:0),cx=26.6+sp*1.3+(r?-.6:.6),cy=30.4+b+(G?sp*.8:0)-(p.br||0)*.3;/* cadera y pecho */
 function L(u,dx,tr,ink,bb){var z=r?pie4(u,A,tr?5:4.4):[dx,0,0];return{dx:z[0]+(r?(tr?-1:1):0),up:z[1],k:z[2],tras:tr,m:"fur",b:bb,ink:ink,r:1.75}}
 s.sub=r?0:S1(p.ph)*.5;
 /* cola: látigo fino hacia arriba */
 cola(s,hx-4.2,hy-3.4,-34-(r?30:0)-p.tl*14,34+p.tl*22,5,2.75,1.35,.55,(r?p.ph*2:p.ph*2),r?16:14,"fur",{ink:"t"});
 /* patas del fondo */
 pata(s,hx+1.6,hy+2.4,L(G&&G.t2,1.4,1,"a1",-.5));pata(s,cx+2,cy+3,L(G&&G.d2,1.8+p.go*.6,0,"a2",-.5));
 /* cuerpo de galgo: pecho hondo, cintura metida */
 s.poly([hx-4,hy-4.4,(hx+cx)/2,(hy+cy)/2-5.4-sp*.8,cx+3,cy-6,cx+4,cy+4,(hx+cx)/2+1,(hy+cy)/2+2-sp*.6,hx-2,hy+3.6],"fur",sph((hx+cx)/2-3,(hy+cy)/2-4,14,8,.02),{ink:"c"});
 s.ell(cx,cy,5.6,6.2+(p.br||0)*.3,"fur",sph(cx-1.6,cy-2.6,6.4,7,.12),{ink:"c"});s.ell(hx,hy,4.9,5.1,"fur",sph(hx-1.2,hy-2,5.6,6,.12),{ink:"c"});
 /* músculo y costillas */
 if(s.big){for(i=0;i<3;i++)s.cap(cx-4.6-i*1.7,cy-.6+i*.5,cx-5.2-i*1.7,cy+2.2+i*.1,.32,"dk",0,{on:1,onm:["fur"],nocast:1})}
 /* marcas de guía de almas: puntos y espiral que laten */
 var gl=r||p.an==="spc"?1:.5+.5*S1(p.ph*2),c1=gl>.5?"#8df6f2":"#46cfe0";
 q=dev(s,hx+.2,hy-.6);if(s.big){[[0,-2],[1,-2],[2,-1],[2,0],[1,1],[0,1],[-1,0],[0,-0]].forEach(function(d,k){if(k<7)put(s,q[0]+d[0],q[1]+d[1],k%3?c1:"#d8fffb")});[[8,-5],[12,-6],[16,-5]].forEach(function(d,k){put(s,q[0]+d[0],q[1]+d[1]-Math.round(sp),c1);if(k===1)put(s,q[0]+d[0]+1,q[1]+d[1]-Math.round(sp),c1)})}
 else{put(s,q[0],q[1]-1,c1);put(s,q[0]+1,q[1]-1,c1);put(s,q[0]+1,q[1],c1);put(s,q[0]+6,q[1]-3,c1);put(s,q[0]+9,q[1]-3,c1)}
 /* patas de enfrente */
 pata(s,hx-.6,hy+2.6,L(G&&G.t1,-1,1,"a3",0));pata(s,cx-1,cy+3.4,L(G&&G.d1,-1+p.go,0,"a4",0));
 /* cuello y cabeza */
 var kx=cx+6.6+p.hx+(r?1:0),ky=17.6+b*.6+p.hy+(G?G.hb+1.6:0),e=p.er+(r?.8+S1(p.ph+.2)*.25:0),up=p.an==="spc"?cl(-p.hy/3,0,1):0;if(up){ky+=up*2.6;e=Math.max(e,up*1.2)}p.K=[kx,ky,up];p.B=[cx,cy,hx,hy,sp];
 limb(s,cx+1.6,cy-3.6,kx-1.4,ky+1.6,3.5,2.7,"fur",.02,{ink:"n"});
 /* orejas de murciélago: la del fondo primero */
 function oreja(x,y,a,L,m,ink){var c=Math.cos(a*RD),z=Math.sin(a*RD),P=function(u,v){return[x+u*c+v*z,y-v*c+u*z]};var A1=P(-2.4,0),T=P(-.5,L),B1=P(2.5,.2),M1=P(-2.9,L*.45),M2=P(1.9,L*.5);s.poly([A1[0],A1[1],M1[0],M1[1],T[0],T[1],M2[0],M2[1],B1[0],B1[1]],m,sph(x-1.6,y-L*.6,3.4,L*.8,.1),{ink:ink});var a2=P(-.9,1.4),t2=P(-.5,L*.72),b2=P(1.2,1.6);s.poly([a2[0],a2[1],t2[0],t2[1],b2[0],b2[1]],"in_",sph(x+1,y-1,3,L*.6,0),{on:1,onm:[m],nocast:1})}
 oreja(kx+2.4,ky-2.8,14-e*30,10.6,"dk","o1");
 s.ell(kx,ky,4.9,4.5,"fur",sph(kx-1.4,ky-1.8,5.6,5.2,.12),{ink:"h"});
 var mx=kx+3+up*-.6,my=ky+1.6-up*1.8,tx=kx+7.4-up*2.4,ty=ky+2.9-up*7.4;
 if(p.jaw>.2)limb(s,mx-.6,my+1.4,tx-1.4+up*1.4,ty+1.6+p.jaw*1.5,1.5,.8,"dk",-.2,{ink:"j"});
 limb(s,mx-1,my,tx,ty,2.5,1.5,"fur",.08,{ink:"j2"});
 oreja(kx-1.9,ky-3,-8-e*34,11.6,"fur","o2");
 /* cresta */
 s.poly([kx+3.4,ky-3.4,kx+3.8,ky-5.4,kx+1.6,ky-5.2,kx+1,ky-7.2,kx-.8,ky-5.6,kx-2.8,ky-6.4-e*.4,kx-2.4,ky-4.2,kx-4.4,ky-3.6,kx-3.4,ky-1.8,kx-.6,ky-3],"tuft",lz(kx-1,ky-6,5,4,.2),{ink:"tf"});
 /* collar de cempasúchil con medallita */
 for(i=0;i<5;i++){var u=i/4,fx=cx+.4+u*5.4+(kx-cx-7)*.4,fy=cy-6.4+Math.sin(u*Math.PI)*2.4+u*1.6;s.ell(fx,fy,1.75,1.6,i%2?"ha":"ho",sph(fx-.5,fy-.6,1.9,1.9,.25),{ink:"cl"+i%2})}
 s.ell(cx+5,cy-1.6+Math.abs(p.hb||0)*.1,1.1,1.2,"gem",3,{ink:"md"});
 /* cara */
 var y=p.ey;if(s.big){if(y==="o"||y==="f")mapa(s,kx+.6,ky-1.2,y==="f"?["KKK..",".KeEK","..Kd."]:[".KKK.","KewEK",".KdK."],OX.g);else if(y==="x")mapa(s,kx+.6,ky-1.4,["K.K",".K.","K.K"],OX.g);else mapa(s,kx+.4,ky-.4,y==="h"?[".KK.","K..K"]:["K..K",".KK."],OX.g)}
 else{if(y==="o"||y==="f")mapa(s,kx+.8,ky-1,["KK","eE"],OX.g);else if(y==="x")mapa(s,kx+.6,ky-1,["K.K",".K.","K.K"],OX.g);else mapa(s,kx+.6,ky-.6,["KK"],OX.g)}
 q=dev(s,tx+.6,ty-.8);put(s,q[0],q[1],K);put(s,q[0]+1,q[1],K);if(s.big){put(s,q[0],q[1]+1,K);put(s,q[0]+1,q[1]+1,K);put(s,q[0],q[1],"#5a5470")}
 if(p.jaw>.5){q=dev(s,tx-2+up,ty+1.8);put(s,q[0],q[1],"#ff7a90");put(s,q[0]+1,q[1],"#ff9fb0");if(s.big)put(s,q[0]+2,q[1],W)}
 /* mordida y almas */
 if(p.an==="atk"&&p.f>=.8&&p.f<=2.4)for(i=0;i<2;i++)arco(s,tx+1,ty+.4,4+i*2.4+p.f,40,140,1.1,i?"#ffc42e":"#fff0c8");
 if(p.an==="spc"&&p.f>.4)for(i=0;i<4;i++){var a=i/4+p.f*.13,ax=24+C1(a)*17,ay=26+S1(a)*13-p.f;alma(s,ax,ay,i%2,p.f+i)}
}};
function arco(s,cx,cy,r,a0,a1,w,c){s.fill(function(x,y){var dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy),a=Math.atan2(dx,dy)/RD;if(a<a0||a>a1)return false;var k=(a-a0)/(a1-a0);return Math.abs(d-r)<w*(.25+.75*Math.sin(k*Math.PI))},[cx-r-w-1,cy-r-w-1,cx+r+w+1,cy+r+w+1],c,null,{fx:1,nol:1})}
function alma(s,x,y,v,f){var c=v?"#8df6f2":"#ffd98a",c2=v?"#e6fffb":"#fff6dc",w=S1(f*.3)*1.2;s.poly([x-1.5,y,x+1.5,y,x+.6+w,y-4.4],c,null,{fx:1,nol:1});s.ell(x,y,1.7,1.6,c,null,{fx:1,nol:1});s.ell(x-.2,y,.8,.8,c2,null,{fx:1,nol:1})}

/* ================================ POMEO ================================ */
var PPO={wh:"#f1e4d0",gr:"#574a50",g2:"#463b44",ear:"#c98a86",nose:"#1c161c"},TPO={wh:"pelo",gr:"pelo",g2:"pelo",ear:"x",nose:"x"},TPC={wh:"x",gr:"x",g2:"x",ear:"x",nose:"x"};
var OP={L:"#3a2c34",K:K,e:"#c2ae52",E:"#f0e4a4",d:"#8a7a34",w:W,p:"#f08fa4",m:"#8a6a64",g:"#8f8a9e",n:"#17121a",N:"#4a424c",s:"#3d333b",S:"#574a50"};
function pomPose(an,f){var p=basePose(an,f);p.sit=an==="idle"||an==="spc"?1:0;p.lick=0;if(an==="idle"){p.tl=S1(f/8);p.hy=.3-C1(f/8)*.3;p.ey=f===5?"b":f===6?"h":"o"}return p}
AH.H.pomeo={pose:pomPose,draw:function(s,p){s.pal=PPO;s.tx=s.big?TPO:TPC;s.gk=s.big?"pomeoG":"pomeo";var r=p.run,i,q,b,hx,hy,cx,cy,kx,ky,e=p.er;
 s.sub=r?0:S1(p.ph)*.4;
 function mech(x,y,a,L,m,ink){/* mechón */var c=Math.cos(a*RD),z=Math.sin(a*RD);s.poly([x-z*1.7,y+c*1.7,x+c*L,y+z*L,x+z*1.7,y-c*1.7],m,sph(x,y-1,L,L,.12),{ink:ink,nocast:1})}
 var plumero=function(i,n,m){return i>n-2?"gr":m};
 if(p.sit){b=p.b;cx=26;cy=34.5+b-(p.br||0)*.4;hx=19.4;hy=37.6+b*.5;kx=26.4+p.hx;ky=21.8+b+p.hy;
  /* cola de plumero que abraza y se levanta en la punta */
  cola(s,hx-6,44.4,-78,46+p.tl*30,5,3,2.6,2.2,p.ph,20,"gr",{ink:"t"},function(i,n,m){return i%2?"g2":"gr"});
  s.ell(hx,hy,8.4,8.6+(p.br||0)*.3,"wh",lz(hx-2.4,hy-4,11,11.4,.5),{ink:"c"});
  s.ell(hx-1,hy-6,8.4,5.4,"gr",lz(hx-4,hy-9,9,7,.12),{on:1,onm:["wh"]});for(i=0;i<4;i++)mech(hx-5+i*2.6,hy-2.2+Math.sin(i*1.2)*.6,100,2.6,"gr","c");s.ell(hx-7.4,hy+3,2.8,3.4,"gr",lz(hx-8,hy+1,4,4,.1),{on:1,onm:["wh"]});mech(hx-7.8,hy+.4,168,3,"wh","c");
  s.ell(cx,cy,6.4,8.6,"wh",lz(cx-2,cy-3.6,7.4,9.6,.3),{ink:"c2"});
  /* pata trasera */s.ell(hx+2.6,45,4.6,1.9,"wh",sph(hx+1,44,5,2.4,.2),{ink:"p0"});
  limb(s,cx+2.8,cy+3.6,cx+3.6,44.6,2,1.8,"wh",-.25,{ink:"p1"});s.ell(cx+4.4,45.2,2.4,1.5,"wh",sph(cx+3.6,44.6,2.6,1.8,0),{ink:"p1"});
  if(p.an==="spc"&&p.f<1)limb(s,cx-1.6,cy+2,cx+3.4,cy-3.4,2.1,2,"wh",.1,{ink:"p2"});else{limb(s,cx-1.6,cy+3.6,cx-1.4,44.8,2.2,1.9,"wh",.1,{ink:"p2"});limb(s,cx-1.5,cy+6,cx-1.4,cy+7.6,2.2,2.1,"gr",.1,{on:1,onm:["wh"],ink:"p2"});s.ell(cx-.4,45.3,2.7,1.6,"wh",sph(cx-1.4,44.6,3,2,.3),{ink:"p2"})}
  /* pechera de pelo largo *//* melena crema, su seña */s.ell(cx+.2,cy-4.6,7.6,5.4,"wh",lz(cx-2,cy-7,9,8,.4),{ink:"c2"});for(i=0;i<5;i++)mech(cx-5.4+i*2.6,cy-1.6+Math.sin(i/4*Math.PI)*2,104-i*8,4.2,"wh","ph")}
 else{var G=r?galope(p.ph):null,sp=G?G.sp:0,A=r?5.4:0;b=G?G.b:p.b;hx=15.6-sp*1.7;hy=33.4+b-sp*.7;cx=27.6+sp*1.5;cy=33+b+sp*.8;kx=cx+5.4+p.hx+(r?1.2:0);ky=23.6+b*.7+p.hy+(G?G.hb+1:0);
  var L=function(u,dx,tr,ink,bb){var z=r?pie4(u,A,tr?4.4:3.8):[dx,0,0];return{dx:z[0],up:z[1],k:z[2],tras:tr,m:"wh",paw:"wh",b:bb,ink:ink,r:1.95,bd:ink==="a4"||ink==="a3"?"gr":0}};
  cola(s,hx-5,hy-2.6,-64-(r?14:0)-p.tl*18,34+p.tl*20,5,3.3,2.5,2.1,p.ph*(r?1:1),r?18:14,"gr",{ink:"t"},function(i){return i%2?"g2":"gr"});
  pata(s,hx+2,hy+2.6,L(G&&G.t2,1.4,1,"a1",-.45));pata(s,cx+2.2,cy+2.8,L(G&&G.d2,1.8+p.go*.6,0,"a2",-.45));
  s.poly([hx-3,hy-5.6,(hx+cx)/2,(hy+cy)/2-6-sp*.8,cx+2,cy-5.8,cx+3,cy+5,(hx+cx)/2,(hy+cy)/2+5.4-sp*.4,hx-2,hy+5.2],"wh",lz((hx+cx)/2-3,(hy+cy)/2-4,15,11.4,.46),{ink:"c"});
  s.ell(cx,cy,6,6.4,"wh",lz(cx-1.8,cy-2.6,7,7.4,.2),{ink:"c"});s.ell(hx,hy,5.8,6,"wh",lz(hx-1.4,hy-2.4,7.6,8.4,.32),{ink:"c"});
  s.ell((hx+cx)/2-1.4,(hy+cy)/2-4.4,7.4,4.6,"gr",lz((hx+cx)/2-3,(hy+cy)/2-7,9,6.4,.12),{on:1,onm:["wh"]});s.ell(hx-4.6,hy-1,2.4,3.2,"gr",lz(hx-5,hy-3,4,4,.1),{on:1,onm:["wh"]});for(i=0;i<4;i++)mech((hx+cx)/2-6+i*3.2,(hy+cy)/2-.8+(i%2)*.6,102,2.6,"gr","c");
  for(i=0;i<4;i++)mech(hx-1+i*3.7,(hy*(3-i)+cy*i)/3+5-(i===1||i===2?.5:0),104,2.8,"wh","c");
  pata(s,hx-.8,hy+2.8,L(G&&G.t1,-1.2,1,"a3",.05));if(!(p.an==="atk"&&p.f>.6&&p.f<3))pata(s,cx-1.2,cy+3,L(G&&G.d1,-1.2+p.go,0,"a4",.05));
  s.ell(cx+2.6,cy-3.6,5.4,5,"wh",lz(cx+1,cy-6,7,7,.36),{ink:"c"});for(i=0;i<4;i++)mech(cx-1.4+i*2.2,cy-.2+i*.3,100-i*10,4,"wh","ph")}
 p.K=[kx,ky];p.B=[cx,cy,hx,hy];
 /* ---- cabeza grande y peluda ---- */
 var hh=[9.7,8];function oreja(x,y,a,L,ink,bb){var c=Math.cos(a*RD),z=Math.sin(a*RD),P=function(u,v){return[x+u*c+v*z,y-v*c+u*z]};var a1=P(-3,0),t1=P(-.4,L),b1=P(3,0),a2=P(-1.4,.6),t2=P(-.3,L*.68),b2=P(1.5,.6);s.poly([a1[0],a1[1],t1[0],t1[1],b1[0],b1[1]],"gr",sph(x-1.6,y-L*.6,4,L,bb),{ink:ink});s.poly([a2[0],a2[1],t2[0],t2[1],b2[0],b2[1]],"ear",sph(x+1,y,3,L*.7,0),{on:1,onm:["gr"],nocast:1})}
 var el=e*28+(r?22:0);oreja(kx+5.9,ky-5,20-el,7,"o1",-.1);
 mech(kx-8.4,ky+2.6,158,3.4,"wh","h");mech(kx-7.4,ky+5.2,138,3,"wh","h");mech(kx+8,ky+3.4,22,3,"wh","h");mech(kx+6.8,ky+5.8,42,2.8,"wh","h");
 s.ell(kx,ky,hh[0],hh[1],"wh",lz(kx-3.4,ky-1,14,13,.62,2),{ink:"h",tx:"x"});
 /* gorrito oscuro: termina arriba de los ojos, con el pico blanco en la frente y la nuca oscura */
 s.fill(function(x,y){var u=(x-kx)/hh[0],v=(y-ky)/hh[1];if(u*u+v*v>1)return false;var d=x-kx-1.4,li=ky-3.4+Math.abs(d)*.10+(d<-5.4?1.5*(-d-5.4):0);return y<li&&(y<ky-7.2+Math.abs(d)*2.1)},[kx-10,ky-9,kx+10,ky+4],"gr",lz(kx-3,ky-6,11,9,.16),{on:1,onm:["wh"],tx:s.big?"pelo":"x"});
 s.ell(kx+1.2,ky+4,5,3.4,"wh",lz(kx,ky+2,7,6.4,.9,3),{on:1,onm:["wh"],ink:"h",tx:"x"});
 oreja(kx-5.8,ky-5.2,-20-el,7.5,"o2",.1);
 /* cara */
 var y=p.ey;if(s.big){var ex=kx-5.6,ex2=kx+3.4,ey=ky-2.2;
   if(y==="o"||y==="f"){var o=y==="f"?["KKK...","KeEKK.","KeeKwK","KdeKeK",".KKKK."]:[".KKKK.","KewwKe","KewKKe","KeKKKe","KdeKed",".KddK."],o2=y==="f"?["...KKK",".KKKeK","KEeKwK","KdeKeK",".KKKK."]:o;mapa(s,ex,ey,o,OP);mapa(s,ex2,ey,o2,OP)}
   else if(y==="x"){mapa(s,ex,ey,["K...K",".K.K.","..K..",".K.K.","K...K"],OP);mapa(s,ex2,ey,["K...K",".K.K.","..K..",".K.K.","K...K"],OP)}
   else{var z=y==="h"?["..L..",".L.L.","L...L"]:["L...L",".LLL."];mapa(s,ex,ey+1,z,OP);mapa(s,ex2,ey+1,z,OP)}
   mapa(s,kx-1.8,ky-2.6,["..sS....",".sssS...",".ssss...","sssss...","ssss.nN.",".ss.nnnn","....nnnn",".....nn."],OP);mapa(s,kx-.2,ky+3.3,p.jaw>.5?["m.mmm.m",".mpppm.","..mpm.."]:["m..m..m",".mm.mm."],OP);
   s.cap(kx+6.6,ky+2,kx+11,ky+1,.32,"#d8cfc8",null,{fx:1,nol:1});s.cap(kx+6.6,ky+3.2,kx+10.8,ky+3.8,.32,"#d8cfc8",null,{fx:1,nol:1});s.cap(kx-6,ky+2.2,kx-10.4,ky+1.4,.32,"#d8cfc8",null,{fx:1,nol:1});s.cap(kx-6,ky+3.4,kx-10,ky+4.2,.32,"#d8cfc8",null,{fx:1,nol:1})}
 else{if(y==="o"||y==="f"){mapa(s,kx-5.2,ky-1.8,[".KK","eKw","eKK",".KK"],OP);mapa(s,kx+3.4,ky-1.8,["KK.","Kwe","KKe","KK."],OP)}else if(y==="x"){mapa(s,kx-4,ky-1.6,["K.K",".K.","K.K"],OP);mapa(s,kx+3.4,ky-1.6,["K.K",".K.","K.K"],OP)}else{mapa(s,kx-4.4,ky-.6,y==="h"?[".L.","L.L"]:["LLL"],OP);mapa(s,kx+3.4,ky-.6,y==="h"?[".L.","L.L"]:["LLL"],OP)}
   mapa(s,kx-.8,ky-1.2,["ss..","sss.",".snn","..nn"],OP);mapa(s,kx+.4,ky+3.2,["m.m"],OP)}
 /* zarpazo */
 if(p.an==="atk"){if(p.f<.8){limb(s,cx+1,cy,cx+4,cy-4,2.2,2,"wh",.1,{ink:"pw"})}else if(p.f<3){limb(s,cx+1.6,cy+1,cx+9.6,cy-2.4,2.3,2,"wh",.1,{ink:"pw"});s.ell(cx+11,cy-2.8,2.9,2.6,"wh",sph(cx+10,cy-3.8,3.2,3,.3),{ink:"pw"});if(s.big)mapa(s,cx+10,cy-4.2,["n.n.","....","nnn.",".n.."],OP);for(i=0;i<3;i++)arco(s,cx+3,cy-4,9+i*2.3,50+i*3,p.f<1.6?150:124,.95,i===1?"#ff9fc0":"#fff6fa")}}
 if(p.an==="spc"&&p.f>.4)for(i=0;i<3;i++){q=((p.f*.18+i*.33)%1);if(q<.88){var ax=[7,25,42][i]+S1(q)*1.6,ay=15-q*11-(i===1?3:0),c="#ff5f96";s.ell(ax-1.3,ay,1.7,1.6,c,null,{fx:1,nol:1});s.ell(ax+1.3,ay,1.7,1.6,c,null,{fx:1,nol:1});s.poly([ax-2.8,ay+.6,ax+2.8,ay+.6,ax,ay+3.6],c,null,{fx:1,nol:1});var d=dev(s,ax-1.6,ay-.6);put(s,d[0],d[1],"#ffd8e8")}}
}};

/* ================================ PAPITAS ================================ */
var PPA={fur:"#f1e3cf",or:"#e88a3c",br:"#6d4636",wg:"#dfe3f4",cl:"#cfd8f2",c2:"#aab6e2",box:"#e23a50",bw:"#f6ecdc",fry:"#f2b52c",in_:"#e69aa6"},TPA={fur:"pelo",or:"pelo",br:"pelo",wg:"pluma",cl:"lana",c2:"lana",box:"x",bw:"x",fry:"x",in_:"x"},TPAc={fur:"x",or:"x",br:"x",wg:"x",cl:"x",c2:"x",box:"x",bw:"x",fry:"x",in_:"x"};
var OA={K:K,e:"#3a2432",b:"#7a4a34",w:W,p:"#f07f96",m:"#6a4048",f:"#ffcf4a",F:"#fff0a8"};
function papPose(an,f){var n=an==="run"?12:an==="idle"?8:an==="spc"?6:an==="atk"?5:2,u=f/n,p={an:an,f:f,ph:u,run:an==="run"?1:0,ey:"o",fl:-1.4-S1(u)*1.5,wu:an==="run"?u*2:u,am:an==="run"||an==="spc"?6:3.4,px:0,mun:0,tl:S1(u+.2),up:0,ti:0};
 if(an==="hit"){p.fl=1;p.px=[-2.6,-1][f];p.ey="x"}
 else if(an==="atk"){p.px=[-1.4,1.6,1.4,.4,0][f];p.up=[-.4,.6,.5,.2,0][f];p.ti=[0,1,1,.4,0][f];p.ey=f&&f<3?"f":"o"}
 else if(an==="spc"){p.up=[.2,.8,1,1,.8,.2][f];p.ey="h"}
 else if(an==="idle"){p.mun=[0,.5,1,1,.6,0,0,0][f];p.ey=f===6?"b":f===2||f===3?"h":"o"}
 return p}
AH.H.papitas={pose:papPose,draw:function(s,p){s.pal=PPA;s.tx=s.big?TPA:TPAc;s.gk=s.big?"papG":"pap";var i,q,z=p.ph,b=p.fl,X=p.px,cy0=41+Math.round(b*.5*2)/2,big=s.big;
 /* estela de la nube al correr */
 if(p.run)for(i=0;i<4;i++){q=((p.ph+i/4)%1);if(q<.85){var rr=2.8-q*2.4;s.ell(9-q*9,42-i*1.5+q*1.4,rr,rr*.8,"cl",sph(8-q*9,41-i*1.5,rr+.4,rr+.4,.3),{nol:1})}}
 function copo(x,y,rx,ry,k,m){var d=S1(z+k)*.55;s.ell(x,y-d,rx+d*.5,ry+d*.4,m||"cl",lz(x-1.8,y-ry*.75,rx+1,ry+1.4,.34),{ink:"nb"})}
 /* cola */
 cola(s,16+X,33+b,-104-p.tl*14,58+p.tl*22,4,3.2,1.7,1.2,z,20,"or",{ink:"t"},function(i){return i%2?"br":"or"});
 /* nube de atrás */
 s.ell(24,cy0+1.4,14,3.8,"c2",lz(20,cy0-2,16,7,.2),{ink:"nb"});copo(13.4,cy0-1,5,4,0,"c2");copo(34.6,cy0-1,5,4,.5,"c2");
 /* ala: plumas largas que bajan en abanico, la punta llega tarde */
 function ala(x,y,dir,bb,ink){var n=big?7:5;for(var k=0;k<n;k++){var u=k/(n-1),lag=(1-u)*.12,wv=S1(p.wu-lag)*p.am*(1.15-u*.9),a=(-58+u*78+wv*3.1)*dir*RD*1,L=13.4-u*6.6,x2=x-Math.cos(a)*L*(dir>0?1:.8),y2=y-6+u*6+Math.sin(a)*L*.95+wv*.25;limb(s,x-u*.6,y-4+u*5.4,x2,y2,1.9,1.15,"wg",bb-u*.12+(k%2?.12:0),{ink:ink+(k%2)})}s.ell(x+.4,y-.4,2.8,3.8,"wg",sph(x-.6,y-2.4,3.4,4.4,.2+bb),{ink:ink+"r"})}
 /* ala del otro lado, atrás */
 for(i=0;i<(big?6:4);i++){var uu=i/((big?6:4)-1),wv2=S1(p.wu-.05-(1-uu)*.12)*p.am*(1.1-uu*.8),aa=(-56+uu*74+wv2*3)*RD,LL=11.6-uu*5.6,wx=31+X,wy=26+b;limb(s,wx+uu*.6,wy-3+uu*5,wx+Math.cos(aa)*LL,wy-5+uu*6+Math.sin(aa)*LL*.95+wv2*.25,1.8,1.1,"wg",-.18-uu*.1+(i%2?.1:0),{ink:"v"+(i%2)})}
 ala(17+X,27.5+b,1,0,"w");
 /* cuerpo sentado */
 s.ell(23.4+X,33.6+b,7.4,6.6,"fur",lz(21+X,30.6+b,9.6,9.6,.36),{ink:"c"});s.ell(18.6+X,32.4+b,4,4.2,"or",sph(17+X,30+b,5,5,.05),{on:1,onm:["fur"]});s.ell(28.4+X,36.6+b,2.6,2.2,"br",sph(27+X,35+b,3,3,.05),{on:1,onm:["fur"]});
 /* nube de enfrente: se come las patitas */
 copo(17,cy0+.8,5.4,3.6,.2);copo(31,cy0+.8,5.6,3.7,.7);copo(24.2,cy0+1.6,6.6,3.6,.45);
 s.ell(21+X*.6,39.4+b*.6,2.1,1.5,"fur",sph(20.4+X*.6,38.6+b*.6,2.4,2,.3),{ink:"pf"});s.ell(26+X*.6,39.8+b*.6,2.1,1.5,"fur",sph(25.4+X*.6,39+b*.6,2.4,2,.3),{ink:"pf"});
 /* cabeza */
 var kx=24.8+X*1.2+(p.run?1:0),ky=20.8+b*1.1+(p.mun||0)*.5;p.K=[kx,ky];p.B=[23.4+X,33.6+b];
 function or2(x,y,a,L,m,ink){var c=Math.cos(a*RD),z2=Math.sin(a*RD),P=function(u,v){return[x+u*c+v*z2,y-v*c+u*z2]};var a1=P(-3,0),t1=P(-.3,L),b1=P(3,0),a2=P(-1.4,.6),t2=P(-.2,L*.66),b2=P(1.5,.6);s.poly([a1[0],a1[1],t1[0],t1[1],b1[0],b1[1]],m,sph(x-1.6,y-L*.6,4,L,.1),{ink:ink});s.poly([a2[0],a2[1],t2[0],t2[1],b2[0],b2[1]],"in_",sph(x+1,y,3,L*.7,0),{on:1,onm:[m],nocast:1})}
 var ea=p.run?14:S1(z*2)*2;or2(kx+5.6,ky-4.9,17-ea,6.6,"br","o1");
 s.ell(kx,ky,9.3,7.7,"fur",lz(kx-2.8,ky-3,11.6,11.4,.5),{ink:"h",tx:"x"});
 s.ell(kx-5.6,ky-5,4.6,3.9,"or",lz(kx-6,ky-7,6.6,6,.2),{on:1,onm:["fur"]});s.ell(kx+6.2,ky-4.9,3.9,3.6,"br",lz(kx+4,ky-7,6,6,.2),{on:1,onm:["fur"]});
 or2(kx-5.6,ky-4.9,-17-ea,7,"or","o2");
 /* aureola que gira su brillo */
 var ax=kx+.4,ay=ky-12.4-S1(z+.15)*.5,ra=5.8;s.fill(function(x,y){var u=(x-ax)/ra,v=(y-ay)/(big?1.9:2.2),d=u*u+v*v;return d<=1.14&&d>=(big?.5:.46)},[ax-7,ay-3,ax+7,ay+3],"#ffd23c",null,{fx:1,nol:1});for(i=0;i<3;i++){q=z+i*.06;var da=dev(s,ax+C1(q)*ra*.88,ay+S1(q)*1.6);put(s,da[0],da[1],"#fffbe0")}
 /* cara */
 var y=p.ey,ex=kx-5,ex2=kx+3.2,ey=ky-2;if(big){if(y==="o"||y==="f"){var o=y==="f"?["KKK..",".wwKK",".wKKK",".KbbK","..KK."]:[".KKKK.","KwwKKK","KwwKKK","KKKKwK","KKbbbK",".KKKK."];mapa(s,ex-.6,ey-.4,o,OA);mapa(s,ex2,ey-.4,y==="f"?["..KKK","KKww.","KKKw.","KbbK.",".KK.."]:o,OA)}else if(y==="x"){mapa(s,ex,ey,["K..K",".KK.",".KK.","K..K"],OA);mapa(s,ex2,ey,["K..K",".KK.",".KK.","K..K"],OA)}else{var h=y==="h"?[".KK.","K..K"]:["K..K",".KK."];mapa(s,ex,ey+1,h,OA);mapa(s,ex2,ey+1,h,OA)}
  mapa(s,kx-.2,ky+1.2,["pp"],OA);var ch=p.mun>.4&&Math.round(p.f*2)%2;mapa(s,kx-1.4,ky+2.2,p.an==="spc"||p.mun>.8?[".mmmm.",".mppm.","..mm.."]:ch?["m.mm.m",".mmmm."]:["m.mm.m",".m..m."],OA);mapa(s,ex-1.4,ky+1.4,["pp"],{p:"#f2b0a4"});mapa(s,ex2+2.4,ky+1.4,["pp"],{p:"#f2b0a4"})}
 else{if(y==="o"||y==="f"){mapa(s,ex+.6,ey+.2,["wK","KK"],OA);mapa(s,ex2+.4,ey+.2,["wK","KK"],OA)}else if(y==="x"){mapa(s,ex,ey,["K.K",".K.","K.K"],OA);mapa(s,ex2,ey,["K.K",".K.","K.K"],OA)}else{mapa(s,ex,ey+.6,y==="h"?[".K.","K.K"]:["KKK"],OA);mapa(s,ex2,ey+.6,y==="h"?[".K.","K.K"]:["KKK"],OA)}mapa(s,kx+.2,ky+1.6,["p"],OA);mapa(s,kx-.6,ky+2.8,["m.m"],OA)}
 /* caja de papas y patitas */
 var u2=p.up,bx=28.8+X+(p.ti||0)*1.4-u2*1.6,by=31.4+b-u2*14,tl=(p.ti||0)*1.6;
 /* bolsa: boca de aluminio abierta, papas asomadas, panza inflada y una papa dibujada */
 for(i=0;i<3;i++)papa(s,bx+2+i*2.7+tl,by-.4-(i===1?1.4:0),1.9,1.5,i,"fr");
 s.poly([bx-.6+tl,by,bx+1+tl,by+1.2,bx+3+tl,by,bx+5+tl,by+1.2,bx+7+tl,by,bx+9+tl,by+1.2,bx+10+tl,by+.2,bx+10.4+tl*.6,by+3,bx+11,by+7,bx+10.2,by+11.4,bx-.2,by+11.4,bx-1.2,by+7,bx-.8+tl*.6,by+3],"box",lz(bx+1,by+2,11,12,.2),{ink:"bx"});
 s.poly([bx-.6+tl,by,bx+1+tl,by+1.2,bx+3+tl,by,bx+5+tl,by+1.2,bx+7+tl,by,bx+9+tl,by+1.2,bx+10+tl,by+.2,bx+10+tl*.8,by+2.2,bx-.6+tl*.8,by+2.2],"bw",2,{on:1,onm:["box"],nocast:1});
 s.rect(bx-.2,by+10.2,10.4,1.2,"bw",1,{on:1,onm:["box"],nocast:1});
 s.ell(bx+4.8,by+6.2,3.5,2.7,"bw",3,{on:1,onm:["box"],nocast:1});s.ell(bx+4.8,by+6.2,2.5,1.8,"fry",3,{on:1,onm:["bw"],nocast:1});
 s.ell(bx-.6,by+7.6,2,1.8,"fur",sph(bx-1.2,by+6.8,2.4,2.2,.3),{ink:"mn"});if(p.mun<=.1)s.ell(bx+10.4,by+7.8,1.7,1.7,"fur",sph(bx+9.8,by+7,2.2,2,.1),{ink:"mn"});
 if(p.mun>.1){var fy=ky+4+(1-p.mun)*6;limb(s,29+X,fy+6,kx+4.6,fy+2.4,1.7,1.6,"fur",.15,{ink:"mm"});papa(s,kx+3,fy,2.5,1.9,1,"fm");s.ell(kx+4.4,fy+2,1.8,1.6,"fur",sph(kx+3.8,fy+1.2,2.2,2,.3),{ink:"mm"})}
 /* papas que salen volando */
 if(p.an==="atk"&&p.f>.6&&p.f<3.2)for(i=0;i<3;i++){var fx=39.4+p.f*1.8+i*1.2,fy2=30-i*5-p.f*1.6+b;papa(s,fx,fy2,1.9,1.4,i,"q"+i)}
 if(p.an==="spc"&&p.f>.4)for(i=0;i<7;i++){var gx=3+i*7,gy=(i*11+p.f*8)%34+1;if(Math.abs(gx-26)<10&&gy>4)continue;papa(s,gx,gy,1.9,1.5,i+Math.floor(p.f*2),"ll")}
}};
/* papa frita: óvalo con onditas */
function papa(s,x,y,a,b,v,ink){s.ell(x,y,v%2?a:a*.86,v%2?b*.86:b,"fry",sph(x-.6,y-.7,a,b,.25),{ink:ink});if(s.big){var d=dev(s,x,y);put(s,d[0]-1,d[1],"#c98a1e");put(s,d[0]+1,d[1]-1,"#fff0a8")}}
/* que no use lo guardado con el dibujo viejo ni el acabado anterior */
if(N.ACAB&&N.ACAB.REF)["xolo","pomeo","papitas"].forEach(function(i){N.ACAB.REF[i]=1});
})(N);
