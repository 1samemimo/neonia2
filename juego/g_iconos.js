/* NEONIA · Íconos y objetos: armas, mejoras, evoluciones, fusiones, taller, premios y recogibles.
   Todo se dibuja con piezas planas (sombra, base, luz con corte duro) y tinta pareja alrededor, como Nova.
   Dos tamaños nativos: 16×16 para la partida y 32×32 para tarjetas y menús. Nada se estira: cada uno tiene su dibujo.
   N.icon(k,id) → 16 · N.iconG(k,id) → 32 · N.iconV(k,id,canvas,t) → 32 con vida · N.icoUI(c,tam) → canvas listo para el menú
   k: "w" arma · "e" evolución · "p" pasiva · "f" fusión ("a+b") · "t" taller · N.REC → objetos que se recogen en la partida */
(function(N){"use strict";
var INK="#07050e",TAU=Math.PI*2,mix=PX.mix;
/* ================= PALETA: 5 tonos por material (0 hondo · 1 sombra · 2 base · 3 luz · 4 brillo) ================= */
var RP={
 oro:["#5a2a12","#a8621a","#e6a226","#ffd350","#fff3b4"],
 metal:["#222842","#48567a","#8494b4","#c2cfe2","#f4faff"],
 negro:["#0d0b1c","#1a1830","#2c2d4a","#4c5278","#8c96bc"],
 madera:["#2e1518","#5e3022","#94572e","#c98a4c","#efc084"],
 rojo:["#3c0a24","#7e1734","#cb2a3c","#f4604c","#ffb08a"],
 naranja:["#4a1424","#9a3a1e","#e2661e","#ff9f3e","#ffdc90"],
 amarillo:["#6a3816","#b87420","#f0b830","#ffe066","#fffac8"],
 verde:["#0c2a34","#14604c","#279c56","#62d066","#c0f59a"],
 lima:["#16441e","#3a8a24","#7acc32","#b8f050","#f0ffb0"],
 cian:["#0c2848","#146890","#20b0d2","#5ceaf4","#d6fff8"],
 azul:["#141440","#24388a","#3868d0","#5ea8f4","#b8e6ff"],
 morado:["#1e0f42","#46267e","#7a4ac4","#ac80f0","#e2c8ff"],
 rosa:["#3c0b46","#8a1b76","#da3e9e","#ff80be","#ffcfe2"],
 crema:["#4a3044","#967868","#d6ba96","#f4e6c4","#fffcf0"],
 hueso:["#3e3450","#847c98","#c6c2d2","#ecebf2","#ffffff"],
 piel:["#4a2030","#8a4a3c","#c98260","#eab088","#ffdcb8"],
 barro:["#3a141c","#742e22","#b45430","#dc8450","#f8bc88"],
 neonC:["#0e5a7a","#18a8c8","#2cf5ff","#a8fdff","#ffffff"],
 neonP:["#7a1470","#c02aa4","#ff4fd8","#ffa8ec","#ffffff"],
 neonG:["#0e6a3a","#1cb458","#3dff7a","#b0ffc8","#ffffff"],
 neonY:["#8a5a10","#d8a01c","#fff36b","#fffbc4","#ffffff"]};
var RGBA={};function u32(h){var v=RGBA[h];if(v===undefined){var n=parseInt(h.slice(1),16);v=RGBA[h]=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16&255)>>>0}return v}
/* ================= FORMAS ================= */
function E(cx,cy,rx,ry){ry=ry==null?rx:ry;return{b:[cx-rx,cy-ry,cx+rx,cy+ry],t:function(x,y){var a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<=1}}}
function P(p){var a=1e9,b=1e9,c=-1e9,d=-1e9,n=p.length;for(var i=0;i<n;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}
 return{b:[a,b,c,d],t:function(x,y){var r=false;for(var i=0,j=n-2;i<n;j=i,i+=2){var yi=p[i+1],yj=p[j+1];if((yi>y)!==(yj>y)&&x<(p[j]-p[i])*(y-yi)/(yj-yi)+p[i])r=!r}return r}}}
function R(x,y,w,h){return{b:[x,y,x+w,y+h],t:function(a,b){return a>=x&&a<x+w&&b>=y&&b<y+h}}}
function C(x1,y1,x2,y2,r,r2){r2=r2==null?r:r2;var dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1e-6,m=Math.max(r,r2);return{b:[Math.min(x1,x2)-m,Math.min(y1,y2)-m,Math.max(x1,x2)+m,Math.max(y1,y2)+m],t:function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l;t=t<0?0:t>1?1:t;var a=x1+dx*t-x,b=y1+dy*t-y,q=r+(r2-r)*t;return a*a+b*b<=q*q}}}
function U(){var L=[].slice.call(arguments),b=[1e9,1e9,-1e9,-1e9];L.forEach(function(s){b[0]=Math.min(b[0],s.b[0]);b[1]=Math.min(b[1],s.b[1]);b[2]=Math.max(b[2],s.b[2]);b[3]=Math.max(b[3],s.b[3])});return{b:b,t:function(x,y){for(var i=0;i<L.length;i++)if(L[i].t(x,y))return true;return false}}}
function D(a,c){return{b:a.b,t:function(x,y){return a.t(x,y)&&!c.t(x,y)}}}
function X(a,c){return{b:a.b,t:function(x,y){return a.t(x,y)&&c.t(x,y)}}}
/* mueve una lista de puntos: gira (radianes) alrededor de (cx,cy) */
function gi(cx,cy,a,p){var c=Math.cos(a),s=Math.sin(a),o=[];for(var i=0;i<p.length;i+=2)o.push(cx+p[i]*c-p[i+1]*s,cy+p[i]*s+p[i+1]*c);return o}
function est(cx,cy,n,r1,r2,a0){var o=[];for(var k=0;k<n*2;k++){var a=(a0==null?-Math.PI/2:a0)+k*Math.PI/n,r=k%2?r2:r1;o.push(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}return o}
/* ================= LIENZO: piezas con tinta =================
   f(forma,rampa,o): s = grosor de la sombra (abajo-derecha), l = grosor de la luz (arriba-izquierda), on = solo encima de lo ya pintado,
   i = línea interior del tono hondo alrededor. g() cierra la pieza y le pone su contorno; g(0) la cierra sin contorno (neón, chispas). */
function Lz(w,h){this.w=w;this.h=h;this.c=new Array(w*h);this.q=new Uint8Array(w*h);this.n=1}
var Z=Lz.prototype;
Z.f=function(s,r,o){o=o||{};r=typeof r==="string"&&RP[r]?RP[r]:r;var pl=typeof r==="string",w=this.w,h=this.h,x0=Math.max(0,Math.floor(s.b[0])),y0=Math.max(0,Math.floor(s.b[1])),x1=Math.min(w-1,Math.ceil(s.b[2])),y1=Math.min(h-1,Math.ceil(s.b[3])),S=o.s==null?2:o.s,L=o.l==null?1:o.l,B=o.b==null?2:o.b,x,y,i,A=[];
 for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){if(!s.t(x+.5,y+.5))continue;i=y*w+x;if(o.on&&!this.q[i])continue;if(o.en&&this.q[i]!==this.n)continue;A.push(i);var t=B;if(!pl){if(S&&!s.t(x+.5+S,y+.5+S))t=B-1;else if(L&&!s.t(x+.5-L,y+.5-L))t=B+1;if(o.h&&t===B-1&&!s.t(x+.5+1,y+.5+1))t=B-2}this.c[i]=pl?r:r[t<0?0:t>4?4:t]}
 if(o.i){var K=typeof o.i==="string"?o.i:pl?INK:r[0],m={};A.forEach(function(k){m[k]=1});for(k=0;k<A.length;k++){i=A[k];var N4=[i-1,i+1,i-w,i+w];for(var z=0;z<4;z++){var j=N4[z];if(!m[j]&&this.q[j])this.c[j]=K}}}
 for(var k=0;k<A.length;k++)this.q[A[k]]=this.n;return this};
Z.p=function(c){for(var k=1;k<arguments.length;k+=2)this.r(arguments[k],arguments[k+1],1,1,c);return this};
Z.r=function(x,y,w,h,c){for(var b=0;b<h;b++)for(var a=0;a<w;a++){var X0=x+a|0,Y0=y+b|0;if(X0<0||Y0<0||X0>=this.w||Y0>=this.h)continue;var i=Y0*this.w+X0;this.c[i]=c;this.q[i]=this.n}return this};
Z.ln=function(x0,y0,x1,y1,c){x0|=0;y0|=0;x1|=0;y1|=0;var dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(;;){this.r(x0,y0,1,1,c);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}return this};
Z.m=function(x,y,rows){for(var j=0;j<rows.length;j++)for(var i=0;i<rows[j].length;i++){var c=KEY[rows[j].charAt(i)];if(c)this.r(x+i,y+j,1,1,c)}return this};
Z.x=function(){for(var k=0;k<arguments.length;k+=2){var i=arguments[k+1]*this.w+arguments[k];this.c[i]=null;this.q[i]=0}return this};
Z.g=function(ink){var w=this.w,h=this.h,n=this.n,q=this.q,A=[],x,y,i;if(ink!==0){ink=ink||INK;for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(q[i]===n)continue;if(x>0&&q[i-1]===n||x<w-1&&q[i+1]===n||y>0&&q[i-w]===n||y<h-1&&q[i+w]===n)A.push(i)}for(i=0;i<A.length;i++){this.c[A[i]]=ink;q[A[i]]=n+1}}this.n+=2;return this};
Z.cv=function(){var c=document.createElement("canvas");c.width=this.w;c.height=this.h;var g=c.getContext("2d"),id=g.createImageData(this.w,this.h),Q=new Uint32Array(id.data.buffer);for(var i=0;i<Q.length;i++)if(this.c[i])Q[i]=u32(this.c[i]);g.putImageData(id,0,0);return c};
/* pinta una forma con el color que diga fn(x,y) */
Z.fn=function(s,fn,en){var w=this.w;for(var y=Math.max(0,Math.floor(s.b[1]));y<=Math.min(this.h-1,Math.ceil(s.b[3]));y++)for(var x=Math.max(0,Math.floor(s.b[0]));x<=Math.min(w-1,Math.ceil(s.b[2]));x++){if(!s.t(x+.5,y+.5))continue;var i=y*w+x;if(en&&this.q[i]!==this.n)continue;var c=fn(x+.5,y+.5);if(c){this.c[i]=c;this.q[i]=this.n}}return this};
/* línea en espiral de un pixel */
Z.esp=function(cx,cy,r0,r1,a0,a1,c){var n=Math.ceil(Math.abs(a1-a0)*Math.max(r0,r1)*1.6);for(var i=0;i<=n;i++){var t=i/n,r=r0+(r1-r0)*t,a=a0+(a1-a0)*t;this.r(Math.floor(cx+Math.cos(a)*r),Math.floor(cy+Math.sin(a)*r),1,1,c)}return this};
/* tubo que adelgaza: puntos [x,y,r, x,y,r…] */
function T3(p){var L=[];for(var i=0;i<p.length-3;i+=3)L.push(C(p[i],p[i+1],p[i+3],p[i+4],p[i+2],p[i+5]));return U.apply(null,L)}
/* aro: elipse hueca; arco: pedazo de aro entre dos ángulos */
function A(cx,cy,rx,ry,g){return D(E(cx,cy,rx,ry),E(cx,cy,rx-g,ry-g))}
function arco(cx,cy,r,g,a0,a1){return{b:[cx-r,cy-r,cx+r,cy+r],t:function(x,y){var d=Math.hypot(x-cx,y-cy);if(d>r||d<r-g)return false;var a=Math.atan2(y-cy,x-cx);while(a<a0)a+=TAU;return a<=a1}}}
/* letras de los dibujos de 16×16 */
var KEY={k:INK,1:"#2a3250",2:"#5a688c",3:"#94a4c2",4:"#d0dcec",5:"#ffffff",o:"#8a4818",y:"#e0a024",Y:"#ffd350",z:"#fff3b4",q:"#7e1734",r:"#cb2a3c",R:"#f4604c",Q:"#ffb08a",n:"#14604c",v:"#279c56",V:"#62d066",j:"#c0f59a",b:"#24388a",B:"#3868d0",c:"#5ea8f4",t:"#146890",T:"#20b0d2",C:"#5ceaf4",m:"#46267e",M:"#7a4ac4",l:"#ac80f0",e:"#8a1b76",E:"#da3e9e",F:"#ff80be",u:"#9a3a1e",U:"#e2661e",O:"#ff9f3e",d:"#5e3022",D:"#94572e",S:"#c98a4c",x:"#967868",X:"#d6ba96",L:"#f4e6c4",N:"#1a1830",K:"#2c2d4a",J:"#4c5278",i:"#3dff7a",I:"#2cf5ff",P:"#ff4fd8",A:"#fff36b"};
/* resplandor de las evoluciones: rayos planos detrás del objeto, largos y cortos */
function resp(s,cx,cy,n,r1,r2,r3,A,B,a0){var i,a;for(i=0;i<n;i++){a=(a0||0)+i/n*TAU;var w=Math.PI/n*.5;s.f(P([cx+Math.cos(a-w)*r3,cy+Math.sin(a-w)*r3,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,cx+Math.cos(a+w)*r3,cy+Math.sin(a+w)*r3,cx,cy]),A);a+=Math.PI/n;s.f(P([cx+Math.cos(a-w)*r3,cy+Math.sin(a-w)*r3,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,cx+Math.cos(a+w)*r3,cy+Math.sin(a+w)*r3,cx,cy]),B)}s.f(E(cx,cy,r3+.6),B);return s.g()}
/* chispa de cuatro puntas */
function chi(s,x,y,c,k){s.p(c,x,y);if(k>0)s.p(c,x-1,y,x+1,y,x,y-1,x,y+1);if(k>1)s.p(c,x-2,y,x+2,y,x,y-2,x,y+2).p("#ffffff",x,y);return s}

/* ================= DIBUJOS ================= */
var G32={w:{},e:{},p:{},t:{}},G16={w:{},e:{},p:{},t:{}},W=G32.w,V=G32.e,B=G32.p,T=G32.t,w=G16.w,v=G16.e,b=G16.p,tt=G16.t;

function chancla(s,cx,cy,a,sole,tira,k0){k0=k0||1;
 function suela(dx,dy,k){var c=gi(cx+dx,cy+dy,a,[0,-6.6,-.3,7.6]);return U(E(c[0],c[1],6.6-k,6.8-k),E(c[2],c[3],5.1-k,5.4-k),P(gi(cx+dx,cy+dy,a,[-6.5+k,-6.4,6.5-k,-6.4,4.7-k,8,-5.3+k,8])))}
 s.f(suela(1,3.2,0),sole,{b:1,s:0,l:0}).f(suela(.4,1.6,0),"hueso",{b:3,s:0,l:0}).f(suela(0,0,0),sole,{b:3,s:2,l:0}).f(suela(0,0,1.7),sole,{b:2,s:0,l:0,on:1});
 var q=gi(cx,cy,a,[-1.6,-1.4,1.8,-1.4,-2.2,8.2,2,8.2,-1.8,10.6,1.6,10.6]);for(var i=0;i<q.length;i+=4)s.ln(q[i],q[i+1],q[i+2],q[i+3],RP[sole][1]);
 var d=gi(cx,cy,a,[0,-9,-5.6,2.6,5.8,2.6]);s.f(U(C(d[0]+1,d[1]+2,d[2]+1,d[3]+2,1.1),C(d[0]+1,d[1]+2,d[4]+1,d[5]+1.4,1.1)),RP[sole][1],{on:1});
 s.f(U(C(d[0],d[1],d[2],d[3],1.2,1.9),C(d[0],d[1],d[4],d[5],1.2,1.9)),tira,{s:1,l:1,i:1}).f(E(d[0],d[1],1.6),tira,{b:3,s:1,l:0});return s.g()}
W.chancla=function(s,f){chancla(s,15.6,15+[0,0,-1,-1,0,0,0,0][f],.34,"verde","rosa")};
w.chancla=[
"......VVV.....",
"....VVvvvV....",
"...VvvPFvvV...",
"...VvFkEFvV...",
"..VvFvkvEFvn..",
"..VFEvvvvEEn..",
"..VEvvvvvvFn..",
"..VvvnnnvvEn..",
"..4Vvvvvvvnk..",
"..4VvnnnvvnV..",
"...4Vvvvvn4...",
"...4Vvvvnn4...",
"....44nnn4....",
".....4444....."];
W.maraca=function(s,f){var o=[0,-1,-1,0,0,1,1,0][f],p=[0,1,1,0,0,-1,-1,0][f];
 function m(cx,cy,hx,hy,r,al,fr){s.f(C(cx,cy,hx,hy,1.5),"madera",{s:1,l:1});s.f(E(hx,hy,2,2),"madera",{b:3,s:1,l:1});s.g();
  s.f(E(cx,cy,7,7.4),r,{s:3,l:2});
  /* franja con grecas */
  s.f(X(E(cx,cy,7,7.4),R(cx-8,cy-1.5,16,4)),"negro",{b:1,s:0,l:0,on:1});for(var k=-7;k<7;k+=4){s.r(cx+k,cy+1,3,1,al);s.r(cx+k+2,cy-1,1,2,al);s.r(cx+k,cy-1,1,1,al)}
  s.p(RP[r][4],cx-3,cy-5,cx-4,cy-4,cx-2,cy-5);s.f(E(cx,cy-7.2,1.6,1),fr,{s:0,l:0});s.g()}
 m(21,11+o,27,26,"rojo","#ffd350",RP.oro[3]);m(10.4,12+p,16,28,"amarillo","#5ceaf4",RP.rojo[2]);
 s.p("#ffffff",2,5-p,3,4-p,29,4-o,28,3-o).g(0)};
w.maraca=[
"...z....rrr...",
".YYYy..rRRrr..",
"YzYYyyrRRrrrq.",
"YYYYYyrRrrrrq.",
"NCNCNCNYNYNYN.",
"CNCNCNYNYNYNY.",
"yYYYyyqrrrrqq.",
".yYyyokqrrqq..",
"..yoo..kSqk...",
"...SD...SDk...",
"...kSD..kSD...",
"....SD...SD...",
"....kSS..kSS..",
".....SD...SD.."];
function bajo(s,f,cu,pg,on1,on2){var o=[0,0,1,0,-1,0,0,0][f],k;
 s.f(P([15,17,24.4,5.4,27.4,8,18,20]),"madera",{b:1,s:1,l:1});s.f(P([23.6,4,26.4,1.6,30,5.4,27.4,8.8,24,7.4]),"negro",{b:2,s:1,l:1});s.p(RP.oro[3],24,2,23,3,29,8,28,9).p(RP.oro[1],23,4);s.g();
 var c=U(E(10.6,21.6,8.2,7.2),E(15,14.6,4,4.4),E(20,21.4,3.6,3.2),P([8,14,17,12,22,19,16,28,6,26]));c=D(c,E(18.6,17,2.6,2.6));s.f(c,cu,{s:3,l:1});
 s.f(P([9.6,17.4,15.4,15.6,18.6,20.4,14,25.4,8.4,24]),pg,{b:pg==="hueso"?3:1,s:0,l:0,on:1,i:RP[cu][0]});s.f(P([4.6,22,7.4,20.4,9.4,24.4,7,26]),"oro",{s:1,l:1,on:1,i:RP[cu][0]});s.g();
 for(k=0;k<2;k++)s.ln(7+k*2,22+k*2+(k?0:o),24+k*2,5+k*2,k?on1:RP.metal[4]);
 s.f(P([12.4,17.6,15.4,20.6,13.4,22.6,10.4,19.6]),"#07050e",{on:1}).ln(11,20,13,22,RP.metal[3]);s.g(0);
 s.p(on2,2,12-o,2,13-o,3,11-o,27,14+o,28,13+o,28,14+o).g(0)}
W.bajo=function(s,f){bajo(s,f,"azul","hueso",RP.metal[2],"#2cf5ff")};
w.bajo=[
"...........2N.",
"..........YNKN",
"..........KNKY",
".........DSN..",
"........DS5...",
"..Bc...DS5....",
".cBBB.DS5.....",
".cBB4SS5B.....",
"..cB44NBBb....",
".cB4N44bb.....",
"cBYN44Bk......",
"cBBY4BBb......",
".bBBBBbb......",
"..bbbbb......."];
function facetas(s,cx,cy,R1,r1,a,r){var q=est(cx,cy,5,R1,r1,-Math.PI/2+a),k;s.f(P(q),r,{b:2,s:0,l:0});for(k=0;k<5;k++){var i=k*4,j=(i+2)%20,h=(i+18)%20;s.f(P([cx,cy,q[i],q[i+1],q[j],q[j+1]]),RP[r][[2,1,0,2,3][k]],{en:1});s.f(P([cx,cy,q[i],q[i+1],q[h],q[h+1]]),RP[r][[4,3,2,1,3][k]],{en:1})}}
W.estrella=function(s,f){var a=[0,.1,.2,.1,0,-.1,-.2,-.1][f],z=[0,.1,.2,.3,.2,.1,0,0][f];
 s.f(arco(16,15.6,15.4,2,.02+z,1.3+z),"cian",{b:2,s:0,l:1}).g();
 facetas(s,15.4,16.4,14.4,6.4,a,"amarillo");s.f(P(est(15.4,16.4,5,6.4,3,-Math.PI/2+a)),"naranja",{b:2,s:0,l:0,en:1}).f(P(est(15,16,5,4.4,2.2,-Math.PI/2+a)),"amarillo",{b:4,s:0,l:0,en:1});s.g()};
w.estrella=[
"......zY......",
"......zY......",
".....zzYY.....",
".....zYYy.....",
"zzzzzzYyyYYYYy",
".YzzzzYyYYYyo.",
"..YYzAAAyyo...",
"...YYAzAyo....",
"...zYAAAyy....",
"..zzYYyyyyo...",
"..zYyyoyyyo...",
".zYyo...oyyo..",
".Yyo.....ooy..",
"yo.........oo."];
B.reg=function(s,f){var o=[0,0,-1,-1,0,0,0,0][f];
 /* tortilla de atrás */s.f(X(E(16,20,14,13),R(0,5,32,17)),"amarillo",{b:1,s:0,l:0});s.g();
 /* relleno */s.f(X(E(16,19.6,12.6,12.4),R(0,0,32,18)),"madera",{b:2,s:0,l:1});
 var L=[[6,13],[9,9],[13,7],[18,7],[22,9],[26,13]];L.forEach(function(q,i){s.f(E(q[0],q[1]+o,2.6,2.2),i%2?"verde":"rojo",{s:1,l:1,i:1})});
 s.p("#ffffff",11,11+o,12,11+o,20,10+o,16,12+o,17,12+o,24,13+o,8,14+o).p(RP.madera[0],14,12,19,13,10,13,22,13);s.g();
 /* tortilla de enfrente */var t=X(E(14.6,22,13.6,12.4),R(0,0,32,27.4));t=X(U(E(14.6,22.6,13.4,10.4),R(2.6,22,24,5)),R(1,12,29,15));s.f(t,"amarillo",{s:3,l:2});
 s.p(RP.amarillo[1],8,19,9,19,9,20,14,17,15,17,19,20,19,21,20,21,12,23,13,23,6,24,17,25,18,25).p(RP.amarillo[4],7,17,8,16,9,16,10,15);s.g();
 /* limón */s.f(X(E(26,25.6,5,5),R(20,20,12,6.6)),"verde",{s:0,l:0,b:2}).f(X(E(26,25.4,3.8,3.8),R(20,20,12,5.6)),"lima",{b:3,s:0,l:0,on:1});s.p(RP.lima[4],26,22,26,23,26,24,24,23,28,23).g()};
b.reg=[
"....VVRRVV....",
"..RRjVrRRvRR..",
".RrrDDSDDDrRV.",
".VvDSDDSDDDvVy",
"yYYYYYYYYyDDvy",
"YzzYYYYYYYYDyy",
"YzYYyYYYYYYYyy",
"YYYYYYYyYYYYyo",
"YYyYYYYYYYVVv.",
"YYYYYyYYyVjjjv",
"yYYYYYYYyvjVjv",
".ooyyyyyonvvn.",
"..............",
".............."];
V.chancla=function(s,f){var o=[0,-1,-1,-1,0,0,0,0][f],h=[0,0,-1,-1,-1,0,0,0][f];
 resp(s,16,17,8,15.6,12.6,8,"#2cf5ff",RP.cian[1],[0,.05,.1,.15,.2,.15,.1,.05][f]);
 [[-1,13],[1,19]].forEach(function(q){var d=q[0],x=q[1],a=h;s.f(P([x,15,x+d*6,8+a,x+d*11.6,6+a,x+d*12.6,10+a,x+d*11.2,13+a,x+d*11.4,16,x+d*8.4,19,x+d*5,22,x,23]),"hueso",{b:3,s:0,l:0});s.ln(x+d*5,16,x+d*10,10+a,RP.hueso[1]).ln(x+d*5,19,x+d*9,14+a,RP.hueso[1]).ln(x+d*4,21,x+d*7,18,RP.hueso[1]);s.g()});
 chancla(s,16,17.2+o,0,"oro","rosa");s.p("#ffffff",16,8+o,15,8+o).g(0);
 s.f(D(E(16,3+h,6.4,2.3),E(16,3+h,4.2,.9)),"neonY",{b:2,s:0,l:1});s.g()};
v.chancla=[
"....zAAAAz....",
"....A....A....",
"44...YYYY...44",
"544.zYEEYy.443",
"5544YYFFyy4433",
"5344YFyyEy4323",
"4534YEyyEy4233",
".4344yyyy4432.",
"..443yooy233..",
"....YYyyyo....",
"....YyooyoC...",
"..I.yYyyyo..I.",
".....yyyo.....",
"......oo......"];

var NIEB=["#2a3866","#6a80b2","#a6bede","#dcecf8","#ffffff"],XOLO=["#0c0e22","#1a2140","#303c62","#566a96","#94accf"];
W.llave=function(s,f){var k=f%4<2;
 s.f(D(U(E(21.6,10.4,7,7),C(10,22,20,12,2.7)),P([22.7,13,19.1,9.4,28.4,.4,32,3.8])),"metal",{s:2,l:1});s.p(RP.metal[4],16,7,17,6,18,5).g();
 s.f(C(6,26,13,19,3.5),"naranja",{s:2,l:1}).ln(6,23,9,26,RP.naranja[0]).ln(9,20,12,23,RP.naranja[0]).ln(3,26,5,28,RP.naranja[0]).p("#1a1830",5,26,5,27,6,27).g();
 s.f(P(k?[8,2,14,2,11,7.4,15,7.4,5.4,16.6,8.4,10,4,10]:[9,3,14,3,12,8,16,8,8,16.6,9.4,11,6,11]),"neonC",{s:1,l:1});s.g();
 s.f(P(k?[25,18,29.4,18,27.4,22,30.6,22,22.6,30,24.6,25,21.4,25]:[24,19,28,19,27,22.6,30,22.6,24,30,24.6,25.6,21.6,25.6]),"neonC",{s:1,l:1});s.g()};
w.llave=[
"..II....33....",
".II....34.....",
"IIII...4....4.",
"..II..34...34.",
".II...3344444.",
".I....3344433.",
".......33333..",
"......3432..I.",
".....342...II.",
"..OUO42...IIII",
".OUuUU.....II.",
"OUuUU.....II..",
"UuUUu.....I...",
".UUu.........."];
W.niebla=function(s,f){var o=[0,0,1,1,1,0,0,0][f],p=[0,1,1,2,2,1,1,0][f];
 s.f(U(E(20,9.6,7.4,7),E(26,14.4,4.6,4.4)),NIEB,{b:2,s:0,l:0}).f(U(E(20,9.6,7.4,7),E(26,14.4,4.6,4.4)),RP.cian[2]&&NIEB[1],{on:1,l:0,s:0});s.f(E(19,8.6,6.4,6),NIEB[2]).g();
 var c=U(E(10,15.6,7.6,7.2),E(19,16,7.4,6.4),E(25,20.4,4.8,4),R(5,17,20,7.4));s.fn(c,function(x,y){return!c.t(x+2.4,y+3)?NIEB[1]:!c.t(x-1.4,y-1.4)?NIEB[4]:!c.t(x+.6,y+5.4)?NIEB[2]:NIEB[3]});
 /* volutas */s.esp(9.6,15.4,5.4,1,-2.6,4.6,NIEB[1]).esp(20.4,15.6,4.6,.8,-2.9,3.9,NIEB[1]).p(NIEB[1],4,19,5,20,6,21,15,20,16,21);s.g();
 s.f(C(5+p,26.6,17+p,26.6,1.2),NIEB[3]).f(C(8+p,27.4,17+p,27.4,.5),NIEB[1]).g();s.f(C(22-p,28.6,28-p,28.6,1),NIEB[2]).g()};
w.niebla=[
".......3333...",
"......344443..",
".....34455433.",
"..555.3554333.",
".5544455443332",
"55422445544332",
"54244254444433",
"54244244444443",
"54422444244443",
"34444444444433",
".333333333333.",
"..............",
".4444433..333.",
"...3333......."];
W.cursor=function(s,f){var o=f===1||f===2?1:0,c=P([9+o,6+o,9+o,27+o,14+o,22.4+o,17.4+o,30,21.8+o,28+o,18.6+o,20.8+o,25.6+o,20.8+o]);
 s.f(c,"hueso",{b:3,s:0,l:0});s.fn(c,function(x,y){return!c.t(x+3,y)&&y<22||!c.t(x+2,y+2)?RP.cian[2]:!c.t(x+1.4,y+3.4)?RP.hueso[2]:!c.t(x-1,y)?"#ffffff":RP.hueso[3]});s.g();
 var k=[2,3,4,4,3,2,2,2][f],q=[[0,-1],[-1,0],[-.72,-.72],[.8,-.72],[-.72,.8]];q.forEach(function(d){s.ln(8.5+d[0]*(k+1),5.5+d[1]*(k+1),8.5+d[0]*(k+3),5.5+d[1]*(k+3),"#2cf5ff")});s.g(0)};
w.cursor=[
"I..I..I.......",
".I...I........",
"...5..........",
"I..54.........",
"...544........",
".I.5444T......",
"I..54444T.....",
"...544444T....",
"...5444444T...",
"...54444443T..",
"...54434TTTTT.",
"...543544T....",
"...53..54T....",
"........54T..."];
W.yoyo=function(s,f){var o=[0,1,2,2,1,0,-1,-1][f],a=f/8*TAU/4,y=20+o;
 s.f(A(25.6,4,3.4,3,1.4),"crema",{s:1,l:1});s.g();s.ln(23,6,17,9+o,RP.crema[3]).ln(16,9+o,16,11+o,RP.crema[3]);s.g();
 s.f(E(16.4,y+.6,10.8,10.4),"rosa",{b:1,s:0,l:0}).f(E(15,y,10.4,10.4),"rosa",{s:3,l:2}).f(E(15,y,7.2,7.2),"#1a1830").f(P(est(15,y,8,6.8,4,-Math.PI/2+a)),"cian",{b:3,s:2,l:0}).f(E(15,y,2.8,2.8),"amarillo",{b:3,s:1,l:1,i:"#1a1830"});
 s.p("#ffffff",8,y-6,9,y-7,10,y-8,7,y-5);s.g();
 s.p("#2cf5ff",3,y+8,4,y+9,2,y+7,28,y-7,29,y-6,27,y-8).g(0)};
w.yoyo=[
"..........LLL.",
"..........L.L.",
"........LLLLL.",
".......L......",
"...eEEEE......",
"..EFFFEEEE....",
".EFFEEEEEEe...",
".EFENCCNEEe...",
"EFEECAACNEee..",
"EFECAAAACEEe..",
"EEENCAACNEEe..",
"EEEENCCNEEee..",
".EEEEEEEEee...",
"..eeEEEeee...."];
W.monedas=function(s,f){var o=[0,-2,-3,-3,-2,0,1,1][f],q=[1,.9,.6,.9,1,.9,.6,.9][f];
 function m(cx,cy,r,kx){var rx=r*kx;s.f(E(cx+1.4,cy+1,rx,r),"oro",{b:1,s:0,l:0}).f(E(cx,cy,rx,r),"oro",{b:3,s:2,l:1}).f(E(cx,cy,rx-2,r-2),"oro",{b:1,s:0,l:0}).f(E(cx+.5,cy+.5,rx-2.4,r-2.4),"oro",{b:2,s:0,l:0})}
 m(23,9+o,6.2,q);if(q>.8)s.r(22,6+o,2,7,RP.oro[4]).r(24,7+o,1,6,RP.oro[1]);s.g();
 m(12,20,9.6,1);s.m(9,15,["..zz...",".zzzzz.","zzo..oo","zzzz...",".zzzzz.","...ozzz","zz..zzz",".zzzzzo","..zzoo."]);s.p("#ffffff",6,13,5,14,5,15).g();
 s.ln(21,19+o/2,19,21,"#ffd350").ln(26,18+o/2,28,20,"#ffd350").p("#ffffff",29,2+(f>3?1:0),29,3+(f>3?1:0),29,1+(f>3?1:0),28,2+(f>3?1:0),30,2+(f>3?1:0)).g(0)};
w.monedas=[
".........YYY..",
"........YzzYy.",
"........zYyYYo",
"........YYyYYo",
"...YYYYY.YYYo.",
"..YzzzYYYyoo..",
".YzYyyyYYy....",
"YzYyzzyyYYo...",
"YzyzyyyyYYo.Y.",
"YYyyzzyyYyoY..",
"YYyyyyzyYyo...",
"YYYyzzyYYyo...",
".YYYyyYYyo....",
"..yYYYyoo....."];
W.nitro=function(s,f){var a=[0,1,2,1,0,-1,1,0][f],b2=[0,1,0,-1,1,0,-1,1][f];
 s.f(P([15,13,20,18.6,14,24,12-b2,29.4,9,25.6,3+a,30.6,4.6,24,.8,22.6+b2,6.4,20,3,15.4+a,9.6,17]),"rojo",{b:3,s:0,l:0}).f(P([14,15,18,19,13,23,11,26.4,9,23.4,5.4+a,27.4,7,22,8,19.4,9.6,18.6]),"naranja",{b:3,s:0,l:0}).f(P([14,16.6,16,19,12,22,8.6+a*.5,24.2,10,20]),"amarillo",{b:4,s:0,l:0});s.g();
 var u=C(17,16.6,22.6,10,6);s.f(u,"azul",{s:3,l:2});s.f(X(u,P([13.4,10,17,6.6,27.4,17,23.6,20.4])),"hueso",{b:3,s:0,l:0,on:1});s.fn(X(u,P([13.4,10,17,6.6,27.4,17,23.6,20.4])),function(x,y){return!u.t(x+3,y+3)?RP.hueso[1]:null});
 s.f(P([18,10.6,21.4,9.6,20.4,12.4,23.4,12.4,18.4,17,19.6,13.6,17,13.6]),"rojo",{b:2,s:0,l:0,on:1});s.g();
 s.f(P([24.6,3.6,29,8,27,10,22.6,5.6]),"metal",{s:1,l:1});s.f(C(28,4.8,29,3.8,1.5),"rojo",{s:1,l:0,i:1});s.g()};
w.nitro=[
"...........R..",
".........34R..",
"......cBB43...",
".....c55BBB3..",
"....cB555BBb..",
"....BBr555Bb..",
"..R.BBBr55bb..",
".RRUBBBBb5b...",
"RUOOUBBBbb....",
".UOAOUBbb.....",
"RUOAAOU.......",
".RUOAOU.......",
".R.UOU........",
"..R.UR........"];
W.error=function(s,f){var g=f===3||f===4,z=f===4?-1:1;
 s.f(R(8,3,21,17),"verde",{b:1,s:0,l:0}).f(R(8,3,21,3),"verde",{b:2,s:0,l:0}).g();
 s.f(R(3,8,25,20),"#0c1f1c").f(R(3,8,25,5),"neonG",{b:2,s:0,l:0}).r(3,8,25,1,RP.neonG[3]).r(3,12,25,1,RP.neonG[1]);s.r(23,9,4,3,"#cb2a3c").p("#ffffff",24,9,26,9,25,10,24,11,26,11);s.r(5,10,2,1,"#0c1f1c").r(8,10,6,1,"#0c1f1c");
 s.r(3,13,1,15,RP.verde[1]).r(27,13,1,15,RP.verde[1]).r(3,27,25,1,RP.verde[1]);
 var F4=["#..#","#..#","#..#","####","...#","...#","...#"],F0=[".##.","#..#","#..#","#..#","#..#","#..#",".##."];
 [[F4,7],[F0,13],[F4,19]].forEach(function(q){q[0].forEach(function(r,y){for(var x=0;x<4;x++)if(r[x]==="#"){var dx=g&&(y===2||y===3)?z*2:0;s.p(y<2?RP.neonG[3]:"#3dff7a",q[1]+x+dx,16+y)}})});
 if(f===6)s.r(6,24,8,1,"#1cb458");else s.r(6,25,12,1,"#14604c");s.g();
 if(g){var L=[];for(var x=0;x<32;x++)L.push(s.c[21*32+x]);for(x=0;x<32;x++){var j=(x-z*2+32)%32;s.c[21*32+x]=L[j];s.c[22*32+x]=s.c[22*32+x]}}
 s.p("#3dff7a",1,16,1,17,30,23,30,24,29,1,30,1).g(0)};
w.error=[
"...vvvvvvvvvvv",
"...nnnnnnnnnnn",
"iiiiiiiiiiikrn",
"iiiiiiiiiiirrn",
"NNNNNNNNNNNNNn",
"NiNiNNiNNiNiNn",
"NiNiNiNiNiNiNn",
"NiiiNiNiNiiiNn",
"NNNiNiNiNNNiNn",
"NNNiNNiNNNNiNn",
"NNNNNNNNNNNNN.",
"NnnnnnNNNNNNN.",
"vvvvvvvvvvvvv.",
".............."];
function lata(s,x0,y0,r,mt,ray){var c=P([x0,y0+8,x0+12,y0+8,x0+12,y0+24.6,x0,y0+24.6]);
 s.fn(c,function(x){x-=x0;return x>9.4?RP[r][1]:x>8.4?RP[r][2]:x<1.6?RP[r][2]:x<3?RP[r][4]:x<4?RP[r][3]:RP[r][2]});
 s.f(P([x0+1,y0+8,x0+2.6,y0+4.4,x0+9.4,y0+4.4,x0+11,y0+8]),mt,{s:1,l:1}).r(x0,y0+8,12,1,RP[mt][1]).r(x0,y0+23,12,1,RP[mt][3]).r(x0,y0+24,12,1,RP[mt][1]).r(x0+1,y0+25,10,1,RP[mt][1]);
 s.f(P([x0+7,y0+10.6,x0+2.4,y0+16,x0+5.4,y0+16,x0+4,y0+21,x0+9.6,y0+14.6,x0+6.6,y0+14.6,x0+9,y0+10.6]),ray,{b:3,s:0,l:0,on:1,i:RP[r][0]});s.g();
 s.f(R(x0+3.4,y0,5.4,4.4),"hueso",{b:3,s:1,l:0}).p("#1a1830",x0+8,y0+1).g()}
W.aerosol=function(s,f){lata(s,7,5,"rosa","metal","amarillo");var k=[0,1,2,1][f%4];
 s.f(U(E(23.6,6.6,3,2.8),E(27.4,4,2.6,2.4),E(28,9,2.6,2.6),R(17,5,5,2.2)),"neonP",{b:2,s:0,l:2}).p(RP.neonP[1],26,7,27,7,24,9,25,9);s.g();s.p("#ff4fd8",22+k,12,23+k,13,28,13+k,29,13+k,25+k,15,20+k,2,24,14+k).p("#ffa8ec",29-k,15,26,11+k).g(0)};
w.aerosol=[
"....555...PP..",
"....55k.PPFFP.",
"....555PPFFPP.",
"...33333.PFFP.",
"..1444432.PP..",
"..222222.....P",
".EFFEEEEe..P..",
".EFFEEYEe.....",
".EFEEYYEe.....",
".EFEYYYYe.....",
".EFEEYYEe.....",
".EFEEYEEe.....",
".3343333 2....",
"..322222......"];
function xolo(s,f,pl,col){var o=[0,0,-1,-1,-1,0,0,0][f];
 s.f(P([3.4,30.6,6,20,11,14,19.6,17.6,18.4,30.6]),pl,{s:3,l:1});s.f(P([5,23.6,7,21.4,19,24,18.6,27]),col,{s:1,l:1,on:1,i:pl[0]});s.f(E(14,27.4,1.8,1.8),"neonP",{s:1,l:0,i:INK});s.g();
 s.f(P([10.6,12+o,3.4,3.6+o,2,11+o,5.6,17+o,10,18+o]),pl,{s:2,l:1}).f(P([8.6,12.6+o,4.4,7+o,4,11+o,7,15+o]),"rosa",{b:1,s:0,l:0,on:1});s.g();
 s.f(P([12.6,16+o,24.4,12.4+o,25.4,15+o,18.6,20+o,13,20+o]),pl,{b:1,s:0,l:0}).f(P([15,15+o,23,10+o,24,13+o,17,17+o]),"rojo",{b:1,s:0,l:0}).f(P([17,16+o,22.4,12.4+o,23,13.4+o,18.6,16.6+o]),"rosa",{b:3,s:0,l:0});
 s.f(U(E(11.6,13.6+o,5.6,5.8),P([9,8.6+o,14.6,6.6+o,22.6,2+o,25,3.4+o,24.6,6+o,17.4,13+o])),pl,{s:2,l:1});s.f(E(23.8,3.6+o,1.7,1.5),"#0c0e22");s.p("#ffffff",21,8+o,19,10+o,23,11+o);
 s.ln(12,10+o,15,11+o,INK).p(INK,11,11+o).p(pl[4],13,8+o,14,8+o,17,6+o);s.g()}
W.aullido=function(s,f){xolo(s,f,XOLO,"oro");var k=f%4;[4.6,7.8,11].forEach(function(r,i){var on=(k+3-i)%4;s.f(arco(20,9,r+1.6,1.7,-.7-i*.06,.7+i*.06),on===0?"#ffffff":on===1?"#ffd350":"#e6a226").g(0)})};
w.aullido=[
"........K2K.Y.",
".K.....KJ2k..Y",
".KK..KKJKK.Y.Y",
"KEKKKJkKK...Y.",
"KEEKKKKkRk.Y.Y",
".KEKKKKRRFk..Y",
".KKKKKKRFKk.Y.",
"..NKKKKKKNk...",
"..NKKKKNNN....",
"..YYyKKKN.....",
".NKYYyYYy.....",
".NKKKYPyN.....",
"NKKKKKKNN.....",
"NNKKKKNNN....."];
var PATA=["#2a3052","#5a6280","#98a4c0","#e4eaf4","#ffffff"];
function garra(s,f,pl,ga,L){var o=[0,0,1,2,1,0,0,0][f],X0=9-o,Y0=23+o,q=[[-1.4,-7.4],[5.2,-5.2],[7.4,1.4]],k;
 for(k=0;k<L.length;k++){var c=L[k],x=X0+c[0]+3,y=Y0+c[1]-3,n=c[2];s.f(P([x-1.6,y-1.4,x+n*.42,y-n*.66,x+n,y-n*1.02,x+n*.66,y-n*.42,x+1.6,y+1.4]),c[3],{b:c[4]||3,s:1,l:1});s.g()}
 s.f(E(X0,Y0,7,6.6),pl,{s:2,l:1}).g();
 q.forEach(function(t){var a=X0+t[0],e=Y0+t[1];s.f(P([a-.4,e-2.4,a+5,e-5,a+2.4,e+.4]),ga,{b:4,s:1,l:0});s.g();s.f(E(a,e,3.1,3.1),pl,{b:3,s:1,l:0});s.g()});
 s.f(E(X0-.4,Y0+.8,3.2,2.6),"rosa",{b:3,s:1,l:0,i:pl[1]});s.g()}
W.zarpazo=function(s,f){var n=[14,15,16,17,16,15,14,14][f];garra(s,f,PATA,"amarillo",[[-1.4,-7.4,n-2,"hueso",4],[5.2,-5.2,n,"neonC",2],[7.4,1.4,n-2,"hueso",4]])};
w.zarpazo=[
"......4....I..",
".....55...II..",
"....55...II..4",
"...55...II..54",
"..55...II..55.",
"..5...II..55..",
".5...II..55...",
"....II..55....",
".k.II..55.....",
"5.5.k.55......",
"44445.........",
"4444445.......",
"4FF4443.......",
"3FF443........"];
W.papas=function(s,f){var L=[[7,7,0],[24,8,3],[10.4,4,1],[20.6,4.4,4],[13.8,6.4,2],[17.2,2.6,5]],i;
 L.forEach(function(q){var o=(f+q[2])%8===2?-2:(f+q[2])%8===3?-1:0,x=q[0]+.4,y=q[1]+o,t=(x-16)*.12;s.f(P([x+t,y,x+3.2+t,y-.4,x+3.2-t,18,x-t,18]),"amarillo",{b:2,s:0,l:0});s.fn(P([x+t,y,x+3.2+t,y-.4,x+3.2-t,18,x-t,18]),function(a,c){return c<y+1.4?RP.amarillo[4]:a<x+1.2+t*(18-c)/14?RP.amarillo[3]:a>x+2.4+t*(18-c)/14?RP.amarillo[1]:null});s.g()});
 var c=D(P([5,12,27,12,24.4,30.4,7.6,30.4]),E(16,10,9.4,5.4));s.f(c,"rojo",{s:2,l:1});[[9.6,13,12.8,13,13,30.4,10.8,30.4],[19.2,13,22.4,13,21.2,30.4,19,30.4]].forEach(function(p){s.f(X(P(p),c),"hueso",{b:3,s:0,l:0,on:1})});s.fn(c,function(x,y){return!c.t(x+2,y+1.4)?(x>19&&x<22.6?RP.hueso[1]:RP.rojo[1]):null});
 s.f(E(16,22.4,4,4),"amarillo",{b:3,s:1,l:0,on:1,i:RP.rojo[0]}).p("#7e1734",14,21,17,21,14,23,17,23,15,24,16,24);s.g()};
w.papas=[
"....YY..YY....",
".YY.zY.YzY.YY.",
".zY.zYYzYy.zy.",
".zYYzYyzYyYzy.",
"..zYzYyzYyzy..",
"RrzYzYyzYyzyrr",
"R5rYzyYzyYr5rq",
"R55rrrrrrr55rq",
".R5rrYYYYr5rq.",
".R5rYqYqYY5rq.",
".R5rYYYYYy5rq.",
".Rr5rYqqyr5q..",
"..R5rrrrr5rq..",
"..rr5rrr5qqq.."];
W.rayo=function(s,f){var h=f===3||f===4,q=P([20,1.6,6.4,17.4,13.8,17.4,9.6,30.6,25.6,12.4,17.8,12.4,24.6,1.6]);
 s.f(q,"amarillo",{b:h?4:3,s:0,l:0});if(!h)s.f(P([24.6,1.6,17.8,12.4,25.6,12.4,9.6,30.6,14,17.4,20.6,14.6,15,14.4]),"amarillo",{b:2,s:0,l:0,en:1}).f(P([25.6,12.4,9.6,30.6,12.4,22,20,15.4,20,12.4]),"amarillo",{b:1,s:0,l:0,en:1}).ln(19,4,9,16,RP.amarillo[4]).ln(20,4,10,16,RP.amarillo[4]);s.g();
 [[4,6],[27,22],[26,6],[5,25]].forEach(function(c,i){if((f+i*2)%8<4)chi(s,c[0],c[1],i%2?"#ffe066":"#2cf5ff",(f+i*2)%4===1?1:0)});s.g(0)};
w.rayo=[
"........AAAA..",
".......AzzY...",
"......zzAY....",
".....zzAY..I..",
"....zzAY......",
"...zzAAYYYY...",
"..zzAAAAAy....",
"..YYYzAYy.....",
"....zAYy......",
"...zAYy.......",
"...AYy...I....",
"..AYo.........",
".AYo..........",
".Yo..........."];
W.disco=function(s,f){var a=f/8*TAU,c=E(16,16,14.4,14.4);s.f(c,"negro",{b:1,s:0,l:0});
 s.fn(c,function(x,y){var d=Math.hypot(x-16,y-16),t=Math.atan2(y-16,x-16),k=Math.abs(Math.sin(t+.8));/* brillo en dos gajos */var w0=Math.sin(t*1+.785);if(d>13.2)return RP.negro[t<-.6&&t>-2.6?3:2];if(d>6)return Math.abs(Math.sin(t+Math.PI/4*3+Math.PI/2))<.24?(Math.floor(d)%3===0?RP.negro[2]:RP.negro[3]):Math.floor(d)%3===0?RP.negro[0]:RP.negro[1];return null});
 s.f(E(16,16,5.8,5.8),"morado",{b:3,s:2,l:1,i:RP.negro[0]});s.f(P([16,16,16+Math.cos(a)*5.6,16+Math.sin(a)*5.6,16+Math.cos(a+.9)*5.6,16+Math.sin(a+.9)*5.6]),"neonP",{b:2,s:0,l:0,on:1}).f(E(16,16,1.4,1.4),INK);s.g();
 s.p("#ffffff",7,8,8,7,9,6).g(0)};
w.disco=[
"....JJJJJJ....",
"..JJKNNNNNKK..",
".JJJNNNNNNNKK.",
".JJJJNkkkNNNK.",
"JKNJJklllkNNNK",
"JNNNklllPMkNNK",
"JNNkllPPPMkNNK",
"JNNklllkMMkNNK",
"JNNkllMMMMkNNK",
"KNNNkMMMMkNNNK",
"KKNNNkkkkJJNNK",
".KNNNNNNNJJJK.",
".KKKNNNNNNJJK.",
"...KKKKKKKK..."];
W.dron=function(s,f){var o=[0,0,-1,-1,-1,0,0,0][f],k=f%2;
 /* paquete */s.ln(13,16+o,11,21+o,RP.crema[2]).ln(19,16+o,21,21+o,RP.crema[2]);s.g();s.f(R(9,20+o,14,9),"madera",{b:3,s:0,l:0}).r(9,20+o,14,2,RP.madera[4]).r(20,22+o,3,7,RP.madera[2]).r(9,28+o,14,1,RP.madera[1]).r(14,20+o,4,9,RP.crema[3]).r(17,20+o,1,9,RP.crema[1]).p(RP.rojo[2],10,26+o,11,26+o,10,25+o,12,24+o);s.g();
 /* brazos */s.f(U(C(6,8+o,16,12+o,1.2),C(26,8+o,16,12+o,1.2),C(5,14+o,16,13+o,1.1),C(27,14+o,16,13+o,1.1)),"negro",{b:3,s:1,l:0}).g();
 /* cuerpo */s.f(E(16,12.6+o,7,4.6),"verde",{s:2,l:1}).f(E(16,14+o,3,2.4),"#1a1830",{on:1}).f(E(16,14+o,1.5,1.3),"neonG",{b:f<2?4:2,s:0,l:0}).p("#ffffff",12,9+o,13,9+o,11,10+o);s.g();
 [[5.6,6.4],[26.4,6.4]].forEach(function(q){s.r(q[0]-1,q[1]+o-1,2,3,RP.metal[2]).f(E(q[0],q[1]-1+o,k?5:3.4,1.2),"hueso",{b:3,s:0,l:0}).p("#ffffff",q[0]-(k?4:2),q[1]-2+o);s.g()});
 [[4.6,12.8],[27.4,12.8]].forEach(function(q){s.f(E(q[0],q[1]-1+o,k?3.2:4.2,1.1),"hueso",{b:2,s:0,l:0});s.g()})};
w.dron=[
"44444....44444",
"..2........2..",
"..2JvVVVvJ2...",
"333VVvvvvv333.",
"..JvvNNNvvJ...",
"...nvNiNvn....",
"....nnnnn.....",
"...L.....L....",
"...SSSLLSS....",
"...SSSLLSD....",
"...DDDLXDD....",
"...DDDLXDd....",
"...dddXxdd....",
".............."];
W.petardo=function(s,f){var a=.42,c=[14,19],g=function(p){return gi(c[0],c[1],a,p)},b1=P(g([-5.6,-8,5.6,-8,5.6,9.6,-5.6,9.6]));
 s.f(b1,"rojo",{b:2,s:0,l:0}).f(P(g([-5.6,-8,-2.6,-8,-2.6,9.6,-5.6,9.6])),"rojo",{b:3,s:0,l:0}).f(P(g([2.4,-8,5.6,-8,5.6,9.6,2.4,9.6])),"rojo",{b:1,s:0,l:0});
 [[-5.6],[6]].forEach(function(q){s.f(P(g([-5.6,q[0],5.6,q[0],5.6,q[0]+2,-5.6,q[0]+2])),"oro",{b:2,s:0,l:0}).f(P(g([-5.6,q[0],-2.6,q[0],-2.6,q[0]+2,-5.6,q[0]+2])),"oro",{b:4,s:0,l:0}).f(P(g([2.4,q[0],5.6,q[0],5.6,q[0]+2,2.4,q[0]+2])),"oro",{b:1,s:0,l:0})});
 var e=g([-.4,1.6]);s.f(P(est(e[0],e[1],5,3.6,1.6,-Math.PI/2+a)),"amarillo",{b:4,s:0,l:0,on:1});var t=g([0,-8]);s.f(E(t[0],t[1],5.2,2.8),"crema",{b:2,s:1,l:0});s.g();
 /* mecha */s.f(T3([t[0],t[1]-.4,.9,20,6,.9,24,6.6,.9,26,4.6,.8]),"madera",{b:3,s:0,l:0}).g();
 var x=26.4,y=4.4;s.f(P(est(x,y,4+f%2,[4.6,3.6,5,3.8][f%4],1.8,f*.4)),"naranja",{b:3,s:0,l:0}).f(E(x,y,1.6,1.6),"#fffac8");s.g();s.p("#ffe066",29-f%3,10+f%2,30,1+f%3,22+f%2,1).g(0)};
w.petardo=[
"..........OA..",
".........O5AO.",
"........S.AO..",
"....XLLSS..O..",
"...XXLSLL.....",
"...oXXLLLy....",
"..RYYyyyyoo...",
"..RRrrrzrrq...",
".RRrrzzzzq....",
".RRrrrzzrq....",
"RRrrrrzrqq....",
"oYYyyrrrq.....",
"..ooyyyoo.....",
"....qqoo......"];
var PALMA=["#4a2a2e","#a06a40","#dcae6a","#f8dc9c","#fff6d4"];
function charro(s,f,pl,c1,c2,ci,b1){var o=[0,0,-1,-1,0,0,0,0][f],i,a;
 s.f(E(16,22.6+o,15,6.8),pl,{b:1,s:0,l:0}).f(U(E(16,21+o,15,6.4),P([1.4,18+o,4,15.4+o,28,15.4+o,30.6,18+o,29,23+o,3,23+o])),pl,{s:0,l:1,b:2}).f(E(16,20.4+o,12,4.4),pl,{b:1,s:0,l:0});
 for(i=0;i<16;i++){a=i/16*TAU;s.p(i%2?c1:c2,16+Math.cos(a)*13.6-.5,20.6+o+Math.sin(a)*5.4-.5)}
 s.f(P([8,20.4+o,10.2,11+o,12,6.4+o,14.6,4.6+o,16,5.6+o,17.4,4.6+o,20,6.4+o,21.8,11+o,24,20.4+o,16,23.4+o]),pl,{s:4,l:2,i:1});s.ln(16,6+o,16,10+o,pl[1]);
 s.f(P([8.8,17.4+o,23.2,17.4+o,24,20.6+o,16,23.6+o,8,20.6+o]),ci,{b:2,s:0,l:0,on:1}).r(9,17+o,14,1,RP[ci][3]);for(i=0;i<5;i++)s.p(b1,10+i*3,19+o,11+i*3,20+o,9+i*3,20+o)}
W.sombrero=function(s,f){charro(s,f,PALMA,RP.rojo[2],RP.verde[2],"rojo","#ffe066");s.g()};
w.sombrero=[
".....XL.LX....",
"....XLLXLLX...",
"....LLLXLXx...",
"....LLXLXXx...",
"...XLLXLXXx...",
"...LLXLLXXxx..",
"...RRrrrrrrq..",
".LLrYrYrYrYqX.",
"LLXXrrrrrqqxXX",
"LXrXxxxxxxxXvX",
"XXXXvXrXvXrXXx",
".xXXXXXXXXXXx.",
"...xxxxxxxx...",
".............."];
function soga(s,q,cx,cy,rx,ry,n,fa,r){s.fn(q,function(x,y){var a=Math.atan2((y-cy)/ry,(x-cx)/rx),d=Math.hypot((x-cx)/rx,(y-cy)/ry),k=((a/TAU*n+d*2.2+fa)%1+1)%1,z=k<.34?1:3;if(!q.t(x+1.3,y+1.3))z--;else if(z>1&&!q.t(x-1.3,y-1.3)&&k>.6)z=4;else if(z>1&&x+y>cx+cy+4)z=2;return RP[r][z]});s.g()}
W.lazo=function(s,f){var o=[0,.4,.8,.4,0,-.4,-.8,-.4][f];
 s.fn(T3([20,18,1.9,24,22,1.8,23,27,1.8,28.6,29,1.6]),function(x,y){var k=((x+y*.6)/4.4%1+1)%1;return RP.madera[k<.36?1:k<.8?3:2]});s.g();
 soga(s,A(12.6+o,12.6,11.4,10.8,3.5),12.6+o,12.6,11.4,10.8,14,f/8,"madera");soga(s,A(14.4-o,15,8.6,8,3.2),14.4-o,15,8.6,8,11,.3,"madera");
 s.f(C(18.4,17.4,21.4,20.4,3),"oro",{s:2,l:1}).ln(17,19,19,21,RP.oro[1]).ln(20,16,22,18,RP.oro[1]);s.g()};
w.lazo=[
"...SSDSSDS....",
"..SDSSDSSDS...",
".DSk....kDSS..",
".Sk.SSDSk.DSD.",
"DS.SDkkSDk.SS.",
"SD.Dk...DS.DS.",
"SS.S....kD.SD.",
"DS.SDk..YzYkS.",
"kSD.SSDSyYYy..",
".DSSk.kSDyYo..",
"..kDSSDSk.SD..",
"....kkkk...SS.",
"..........SDk.",
"..........DSSD"];
W.chile=function(s,f){var k=[0,0,1,1,2,2,1,1][f];
 var m=P([13.6,30.6,17,27,20,24.6,22.6,20.6,25.6,20.6,28,24.6,30.6,30.6]);s.f(m,"naranja",{b:2,s:2,l:1}).p(RP.naranja[4],22,23,23,22,20,26,24,26,26,24).p(RP.naranja[1],21,28,22,28,25,27,18,29,27,28,24,23).p(RP.rojo[2],23,25,20,29,26,26,17,28);s.g();
 var c=T3([21.6,10,5.2,18,15,5.3,13,20,4.4,8,24,2.9,3.4,25,1]);s.f(c,"rojo",{s:3,l:1});s.f(T3([19.6,8.6,1,15.6,13,1.2,11,17.6,.8]),RP.rojo[4],{on:1}).f(T3([19,8.6,.5,17,10.6,.6]),"#ffffff",{on:1});s.g();
 s.f(P([16.6,7.4,19,4,23.4,3.4,27.4,7,27,11,24.6,9.6,22.6,10.6,21.4,8,19.4,8.6]),"verde",{s:1,l:1}).f(T3([23,5.4,1.5,26,3,1.4,28.6,2.4,1.1]),"verde",{b:3,s:1,l:0});s.g();
 s.p("#ff9f3e",27,18-k,28,18-k,24,17-k,30,21-k,29,15-k,20,22-k).p("#ffdc90",26,16-k,30,18-k).g(0);chi(s,7,9,"#ffe066",f<4?1:0);s.g(0)};
w.chile=[
"...........vV.",
".......vvvVv..",
"......vVvvv...",
".....RRrvvvv..",
"....RQRrrrvn..",
"...RQRrrrrq...",
"..RRRrrrrq....",
"..Rrrrrrq.....",
".Rrrrrqq..OO..",
"RRrrrq...OUUu.",
"Rrrqq.OO.UUu..",
"rqq..OUUu.uO..",
"q.....uu.OUu..",
".........uu..."];

/* ---------- evoluciones: la misma idea, más grande, en oro o neón y con lo suyo alrededor ---------- */
function ray(s,p,r){s.f(P(p),r||"neonC",{b:2,s:1,l:1});return s.g()}
function flor(s,x,y,r,f){f=f||0;s.fn(E(x,y,r,r),function(a,b){var d=Math.hypot(a-x,b-y)/r,t=Math.atan2(b-y,a-x)+f,k=Math.cos(t*7);if(d>.88+.12*k)return null;if(d<.34)return a+b<x+y?"#fff3b4":"#ffe066";if(d<.66)return a+b<x+y-1?"#ffc24a":"#ff9f3e";return k<-.5&&d>.7?"#9a3a1e":a+b<x+y+1?"#ff9f3e":"#e2661e"});return s.g()}
function flamas(s,cx,cy,r,n,f,al){[["rojo",2,1],["naranja",2,.72],["amarillo",3,.42]].forEach(function(q,z){var p=[],k,R0=r-z*.9;for(k=0;k<n*2;k++){var a=k/(n*2)*TAU+(k%2?0:.16*Math.sin((f/8+k*.31)*TAU)),h=k%2?R0:R0+al*q[2]*(.7+.3*Math.sin((f/8+k*.37)*TAU));p.push(cx+Math.cos(a)*h,cy+Math.sin(a)*h-(k%2?0:al*q[2]*.3))}s.f(P(p),q[0],{b:q[1],s:0,l:0})});return s.g()}
function nota(s,x,y,c){s.r(x,y,1,6,c).r(x+4,y-1,1,6,c).r(x,y,5,1,c).r(x,y+1,5,1,c).r(x-2,y+5,3,2,c).r(x+2,y+4,3,2,c);return s.g()}
V.estrella=function(s,f){var a=[0,.05,.1,.15,.2,.15,.1,.05][f],q=[0,.6,1,.6,0,-.6,-.6,0][f];
 s.f(P(est(16,16,8,15.2+q*.2,9.6,a)),"neonP",{b:2,s:0,l:0}).f(P(est(16,16,8,14+q,8.4,a+Math.PI/8)),"neonC",{b:2,s:0,l:0}).f(P(est(16,16,8,11.4,7.4,a)),"neonP",{b:3,s:0,l:0});s.g();
 facetas(s,16,16.6,12.2,5.4,0,"amarillo");s.f(P(est(16,16.4,5,6.4,3.4)),"#fffac8",{en:1}).f(E(16,16.4,2.4,2.4),"#ffffff",{en:1});s.g();
 chi(s,4,4,"#ffe066",f%4<2?2:1);chi(s,28,27,"#ffe066",f%4<2?1:2);s.g()};
v.estrella=[
"P.....I.....P.",
".P...PIP...P..",
"..PIPPAPPIP...",
"..IPPAzAPPI...",
"..PPPAzAPPP...",
".PAAAzzYAAAyP.",
"IPPAzz5zYYyPPI",
".PPPAz5YYyPPP.",
"..PPAzzYyPPP..",
"..PAzzYYYyPP..",
"..IAzyPoyyI...",
".PPAyPPPoyPP..",
".P..PPIPP..P..",
"P.....I.....P."];
V.llave=function(s,f){var k=f%4<2;
 ray(s,k?[3,1.4,12,1.4,9.6,6,13,6,4,14.6,6.4,8.4,2,8.4]:[5,1.4,13,1.4,11,6,14,6,3,14.6,7,8.4,3.4,8.4]);ray(s,k?[24,17,30.6,17,28,21.6,31,21.6,20.6,31,23.4,25,20,25]:[25,17,30.6,17,28.6,21.6,31,21.6,22,31,24.4,25,20.6,25]);ray(s,[1,17,4.6,16,3.6,19,6,19,1,24,2,20.4],"neonY");ray(s,[17,27,20.6,26,19.6,28.4,21.4,28.4,17,31,17.8,29],"neonY");
 s.f(D(U(E(21,10.6,8,8),C(9,23,20,12,3)),P([22.4,13.6,18.4,9.6,28.4,-.6,33,3.4])),"oro",{s:3,l:1});s.p(RP.oro[4],15,6,16,5,17,4,14,7).g();
 s.f(C(5.4,26.6,12.4,19.6,3.8),"morado",{s:2,l:1}).ln(5,22,9,26,RP.morado[0]).ln(8,19,12,23,RP.morado[0]).ln(2,25,6,29,RP.morado[0]).g();
 s.f(E(27.6,4.2,[2.6,3,3.4,3][f%4]),"neonC",{b:3,s:1,l:1}).f(E(27.4,4,1.2),"#ffffff").g();s.p("#ffffff",1,15).p("#2cf5ff",30,11,31,12,23,1,22,2).g(0)};
v.llave=[
".III....YY..I.",
".II....YY..II.",
"IIII...YY.II..",
"..II...YYYYYYY",
".II...zYYYYYy.",
".I...zYYyyyy..",
"....zYYo......",
"...zYYo...III.",
"..lMYo....II..",
".lMmM....IIII.",
"lMmMm......II.",
"MmMm......II..",
"mMm.......I...",
".............."];
V.niebla=function(s,f){var Y=[[27.6,2.6],[23.4,4.6],[18.8,6.6],[14,9],[9.2,11.8],[4.6,14.6]],i;
 Y.forEach(function(q,k){var dx=Math.round(Math.sin(f/8*TAU+k*1.1)*(k<5?1.6:.4)),x=16+dx+(5-k)*.5,y=q[0],r=q[1];s.f(E(x,y+1.2,r,2.6),NIEB,{b:1,s:0,l:0}).f(E(x,y,r,2.5),NIEB,{b:2,s:0,l:0});s.fn(E(x,y,r,2.5),function(a,b2){var u=(a-x)/r;return u<-.66?NIEB[3]:u<-.3?"#ffffff":u>.6?NIEB[1]:NIEB[3]});
  if(k===5)s.f(E(x,y-.5,r-3.4,1.3),NIEB,{b:0,s:0,l:0}).f(E(x+1,y,r-6,.8),"#2cf5ff");else{var z=((f+k*3)%8)/8*2-1;s.r(x+z*(r-2)-1,y+1,3,1,"#2cf5ff")}s.g()});
 var t=f/8*TAU;s.f(P(gi(5+Math.cos(t),20,t*.5,[-2.4,0,0,-1.6,2.6,0,0,1.6])),"lima",{b:3,s:1,l:0}).g();s.f(E(27+Math.cos(t+2),19+Math.sin(t),2),"oro",{b:3,s:1,l:0}).g();s.f(R(3,28,2,2),"naranja",{b:2,s:0,l:0}).g()};
v.niebla=[
".4555554443333",
"4511111111I332",
".334IIII44322.",
"..2222222222..",
".5554IIII4332.",
".3355444333...",
"V..2222222..Y.",
"..5554II33....",
"...22222222...",
"....554I33....",
"....22222.....",
"O....5I3......",
".....223......",
"......I......."];
V.cursor=function(s,f){var o=f===2||f===3?2:0,k=[0,0,0,0,1,1,0,0][f];
 s.f(U(arco(17,13.6,13,3.8,-Math.PI*.98,.12),P([.6,11.4,10,11.4,5.2,18.4])),"neonC",{b:2,s:1,l:1});s.g();if(k)s.f(arco(17,13.6,11.6,1,-2.2,-.6),"#ffffff").g(0);
 s.f(U(R(7,14+o,19,16-o),R(6,15+o,21,14-o)),"hueso",{b:1,s:0,l:0}).f(R(7,26,19,4),"hueso",{b:0,s:0,l:0,on:1}).f(U(R(8.6,12+o,16,12.6),R(7.6,13+o,18,10.6)),"hueso",{b:3,s:2,l:1});s.g();
 s.m(12,14+o,["EEEEEEEE","EEEEEEEE",".....EE.","....EE..","...EE...","..EE....",".EEEEEEE","EEEEEEEE"]).p("#ff80be",12,14+o,13,14+o,14,14+o,15,14+o);s.g(0)};
v.cursor=[
"....IIIIII....",
"..IIIIIIIII...",
".III.....III..",
"III.......II..",
"IIIII.....III.",
".III445555444.",
"..I45EEEEE343.",
"...455555E343.",
"...45555E5343.",
"...4555E55343.",
"...455EEEE343.",
"...4333333333.",
"...2222222222.",
"....22222222.."];
V.yoyo=function(s,f){var t=f/8*TAU,i;
 for(i=0;i<3;i++){var a=t+i*TAU/3;s.f(arco(16,16,15.6,2.6,((a%TAU)+TAU)%TAU-Math.PI,((a%TAU)+TAU)%TAU-Math.PI+1.2),i===1?"neonP":"neonC",{b:2,s:0,l:1});s.g()}
 [["verde",0],["morado",1],["rosa",2]].forEach(function(q){var a=t+q[1]*TAU/3+2.2+Math.PI,x=16+Math.cos(a)*11.6,y=16+Math.sin(a)*11.6;s.ln(16,16,x,y,RP.crema[3]).g();s.f(E(x,y,4,4),q[0],{b:2,s:1,l:1}).f(E(x-.2,y-.2,1.5,1.5),"amarillo",{b:4,s:0,l:0});s.g()});
 s.f(E(16.8,16.6,7.6,7.4),"oro",{b:1,s:0,l:0}).f(E(16,16,7.4,7.4),"oro",{s:2,l:1}).f(E(16,16,4.6,4.6),"#1a1830").f(P(est(16,16,6,4.6,2.4,-t)),"neonY",{b:2,s:0,l:0});s.f(E(16,16,1.2,1.2),"#ffffff").g()};
v.yoyo=[
"....IIIII..EE.",
"..II......EFEe",
".I...YYY..EEEe",
"I...YzYYY..ee.",
"...YzYYYYy...I",
"..YzNNNNYyo..I",
"P.YYNAANYyo..I",
"P.YYNAANYyo..I",
"P.YYNNNNyyo.I.",
"P..YYYYyyo....",
".vv.YyyooP....",
"vVvn....PP.MM.",
"vvvnPPPPP.MlMm",
".nn.......MMm."];
V.monedas=function(s,f){var go=f<4,k=go?f:0;
 s.f(U(R(28,8+(f<3?4:0),2,10-(f<3?4:0)),R(25,16,5,3)),"metal",{s:1,l:0});s.f(E(29,7+(f<3?4:0),2.4),"rojo",{s:1,l:1}).g();
 s.f(U(R(3,9,23,21),E(14.5,9,11.4,7)),"rojo",{b:2,s:2,l:1}).f(R(3,26,23,4),"rojo",{b:1,s:0,l:0,on:1});s.f(E(14.5,7.6,8,3.8),"oro",{b:3,s:1,l:1,on:1,i:RP.rojo[0]});s.m(11,6,["rr.rr.rr"].map(function(){return"..rr...."})).p(RP.rojo[2],11,7,14,7,17,7,11,8,14,8,17,8,14,6);
 s.f(R(5,13,19,9),"oro",{b:3,s:1,l:0,on:1}).f(R(6,14,17,7),"#fffcf0");s.r(11,14,1,7,"#07050e").r(17,14,1,7,"#07050e").r(6,14,17,1,RP.crema[2]);
 [6,12,18].forEach(function(x,i){if(go&&k<=i+1&&k>0){s.r(x+1,15+((k+i)%3)*2,3,2,i%2?"#279c56":"#e6a226").r(x+1,19-((k+i)%2)*3,3,1,"#da3e9e")}else s.m(x,15,["rrrr.","...r.","..rr.","..r..",".rr.."])});
 s.r(8,24,13,2,"#07050e").g();
 [[7,28],[12,29],[17,28.4],[21.4,29],[10,26.6],[15,26.6]].forEach(function(q){s.f(E(q[0],q[1],2.7,1.8),"oro",{b:3,s:1,l:1});s.g()});
 for(var i=0;i<4;i++)if((f+i)%2)s.p("#fff36b",[4,9,20,25][i],[8,3,3,8][i]);chi(s,3,3,"#ffe066",f%4<2?1:0);s.g(0)};
v.monedas=[
"...rrrrrr.....",
"..rYYYYYYr..RR",
".RrYzzYYYrq.Rr",
".RrryyyyrrqJ4.",
".RYYYYYYYyqJ4.",
".RY55k55kyqJ4.",
".RYrrkrrkrqJ4.",
".RY5rk5rkrq44.",
".RYr5kr5kyq...",
".RYYYYYYYyq...",
".Rrkkkkkrrq...",
".YYrYYrYYrq...",
"YzYYzYYzYYy...",
".yy.yy.yy.yy.."];
V.nitro=function(s,f){flamas(s,16,17.4,12.6,10,f,4.6);
 var a=f/8*TAU/5,i;s.f(E(16,17,9.2,9.2),"negro",{b:1,s:2,l:1});for(i=0;i<16;i++){var t=i/16*TAU+f/8*TAU/16*2;s.r(16+Math.cos(t)*8.3-.5,17+Math.sin(t)*8.3-.5,1,1,RP.negro[0])}
 s.f(E(16,17,6.2,6.2),"oro",{b:2,s:2,l:1,i:RP.negro[0]}).f(E(16,17,4.6,4.6),"#1a1830");for(i=0;i<5;i++){var b2=a+i*TAU/5;s.f(C(16,17,16+Math.cos(b2)*4.6,17+Math.sin(b2)*4.6,.9),"oro",{b:3,s:0,l:0})}s.f(E(16,17,1.9),"rojo",{b:3,s:1,l:0,i:1});s.p("#8c96bc",9,12,10,11,8,14).g()};
v.nitro=[
"..R...R...R...",
"..RU.RUR.RUR..",
".R.UORUOUOUR.R",
"RURONNNNNNOURU",
".UONJJKKKKNOUR",
"RUNJKYYYYKKNU.",
"RONJYNYYNYKNOR",
".ANJYYrRYYKNOU",
"RONKYYrrYyNNAR",
"RUNKYNYyNyNNO.",
".UANKyyyyNNAUR",
"RRUANNNNNNAUR.",
"..RUOAOAOOUR..",
"...R.UURUR...."];
V.error=function(s,f){var g=f===5||f===6;
 s.f(R(10,26,12,4),"hueso",{b:1,s:0,l:0}).f(R(6,28,20,2.4),"hueso",{b:2,s:1,l:1}).g();
 s.f(U(R(2,4,28,21),R(3,3,26,23)),"hueso",{b:2,s:2,l:1}).f(R(4,5,24,17),"azul",{b:2,s:0,l:0,i:INK});s.r(4,5,24,1,RP.azul[1]).r(4,5,1,17,RP.azul[1]);
 s.r(9,10,3,3,"#ffffff").r(9,16,3,3,"#ffffff").r(18,7,3,2,"#ffffff").r(16,9,3,2,"#ffffff").r(15,11,3,6,"#ffffff").r(16,17,3,2,"#ffffff").r(18,19,3,2,"#ffffff");
 if(g){s.r(4,11,24,1,"#ff4fd8").r(6,12,20,1,"#2cf5ff").r(4,19,16,1,"#ff4fd8")}else s.r(23,20,4,1,RP.azul[3]).r(23,18,3,1,RP.azul[3]);s.p("#3dff7a",26,24,25,24).r(5,24,6,1,RP.hueso[1]);s.g();
 /* escarcha que cuelga */s.f(P([1,1,31,1,31,5.4,29.4,8.4,28,4.4,24,4.4,22.6,7.4,21,4.4,12,4.4,10.6,9,9,4.4,6,4.4,4.6,11,2.6,5,1,7]),"neonC",{b:3,s:1,l:1}).p("#ffffff",4,2,5,2,6,2,16,2,17,2);s.g();
 chi(s,28,18+[0,0,1,1,1,0,0,0][f],"#ffffff",1);s.g(0)};
v.error=[
"C55C5555C55C5C",
"3CC3CC3CC33CC4",
"3CBbCbbbbCbCB2",
"3CBBBBBBBBBBB2",
"3BB55BB5555BB2",
"3BB55B5BBBB5B2",
"3BBBBB5BBBBBB2",
"3PPPPPPPPPPPP2",
"3BB55B5BBBBBB2",
"3BB55BBBBBBBB2",
"32222222222Vi2",
"33333333333332",
"....22222.....",
"..333333333..."];
V.bajo=function(s,f){var k=f%4;[15,11].forEach(function(r,i){s.f(arco(11,20.6,r+[0,.5,1,.5][(k+i)%4],2.2,-2.6,1.1),i?"neonP":"neonC",{b:2,s:0,l:0});s.g()});
 bajo(s,f,"oro","negro","#fff36b","#ff4fd8");chi(s,28,20,"#ffe066",f<4?2:1);s.g();chi(s,14,3,"#ff4fd8",f<4?1:0);s.g(0)};
v.bajo=[
"..IIIII....YY.",
".I.....I..YNKN",
"I..PPP..I.KNKY",
"..P...P..YN...",
".P..Y..PSN....",
".P.zYYYSN.I...",
"..zYYYSA.P.I..",
"..YYNSAyyP.I..",
".zYNSNNyo.P.I.",
"zYYSNNyy..P.I.",
"YYYYNyyyo.P.I.",
"YYYYyyyoo.....",
".yyyyyoo......",
"..ooooo......."];
V.aerosol=function(s,f){var q=[0,.5,1,.5,0,-.5,-1,-.5][f],i;
 [[8,9,7,"neonP"],[24.6,8.4,6.6,"neonC"],[7,23,6.2,"neonG"],[25,23.4,6.8,"naranja"]].forEach(function(c,k){var p=[],n=9;for(i=0;i<n*2;i++){var a=i/(n*2)*TAU+k,r=i%2?c[2]*.7:c[2]*(1+.24*Math.sin(i*2.7+k*3))+q*.3;p.push(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r)}s.f(P(p),c[3],{b:c[3]==="naranja"?3:2,s:2,l:1});s.g()});
 s.p("#ff4fd8",1,17,2,17,1,18,15,1,16,1).p("#2cf5ff",30,15,30,16,29,15).p("#3dff7a",1,30,2,30,12,31).p("#ff9f3e",19,31,20,31,31,30).g();
 lata(s,10,5,"oro","negro","rosa");
 s.f(P([11,5.6,10,.6,13.4,2.8,16,-.2,18.6,2.8,22,.6,21,5.6]),"oro",{b:3,s:1,l:1}).p(RP.rojo[2],13,4,19,4).p("#2cf5ff",16,3);s.g()};
v.aerosol=[
"PP..Y.Y.Y..II.",
"PPP.YYYYY.IIII",
"PPPPyyyyyIIIII",
".PPPNKKKNIIII.",
"P.PoYzYyyoII.I",
"...oYzYyyo....",
"i..oYzEFyo..O.",
".iioYEFyyoOO..",
"iiioEEEEyoOOO.",
"iiioYFEyyoOOOO",
"iiioYEYyyoOOO.",
".iioEYYyyoOO..",
"i..NKKKKKN..O.",
"....NNNNN....."];
V.aullido=function(s,f){var o=[0,0,-1,-1,-1,0,0,0][f];xolo(s,f,["#141034","#2e1f68","#5a3cb4","#9a74e8","#d8c0ff"],"oro");
 s.p("#2cf5ff",13,13+o,14,14+o,15,13+o,18,8+o,20,6+o,9,28,10,29,11,28,6,29).p("#ff4fd8",11,14+o,16,9+o,12,29).g(0);
 flor(s,5.6,20.4,4.8,.2);flor(s,18.4,21.8,4.8,.6);flor(s,11.8,23,5.6,.1);
 [[25,17,0],[29,12,3],[28.4,22,5],[23.4,27,1],[29.4,28,6]].forEach(function(q,i){var k=(f+q[2])%8,y=q[1]+(k>4?8-k:k)*.5,x=q[0]+(k%4<2?0:1);s.f(i%2?E(x,y,2.4,1.4):E(x,y,1.5,2.3),"naranja",{b:3,s:1,l:1});s.g()});
 [6.4,9.8].forEach(function(r,i){s.f(arco(19.6,9,r+1.6,1.7,-.7,.2),(f+i)%4<2?"#fff36b":"#ff9f3e").g(0)})};
v.aullido=[
"........M2M.A.",
"M.....MlMk.A..",
"MM..MMlMMk.A.O",
"EMMMlkMM..A...",
"EEMMIMMkRk.OO.",
".EMMMMRRFk..O.",
".MMMIMMRMkO...",
"..mMMMMMM..OO.",
"..OOMMMO...O..",
".OAAOOOAO.....",
".OAAOAOAAO..O.",
"mOOOOAAOOm.OO.",
"MMMMOOOMmm..O.",
"mMMIMMMmm....."];
V.zarpazo=function(s,f){var n=[16,17,18,19,18,17,16,16][f];
 garra(s,f,["#1e1040","#46267e","#6a44b0","#a884ee","#e2c8ff"],"oro",[[-1.4,-7.4,n-3,"neonP",2],[1.6,-6.6,n+1,"neonC",2],[5.2,-5.2,n+1,"amarillo",3],[6.6,-1.6,n+1,"neonC",2],[7.4,1.4,n-3,"neonP",2]]);
 /* corazón con un 7: le quedan siete vidas */var y=[0,0,-1,-1,0,0,0,0][f];s.f(U(E(22.8,23+y,3.7,3.5),E(28,23+y,3.7,3.5),P([19.4,24+y,31.4,24+y,25.4,31+y])),"rojo",{b:3,s:1,l:1});s.m(23,21+y,["55555","...55","..55.","..5..",".55.."]);s.g()};
v.zarpazo=[
"......P...I..A",
".....PP..II.AA",
"....PP..II.AA.",
"...PP..II.AA..",
"..PP..II.AA.PP",
"..P..II.AA.PP.",
".Y..II.AA.PP..",
"..YII.AA.PP...",
".M.Y.AA.......",
"MlMMM.Y.RR.RR.",
"MlFFMM.RRRRRrr",
"MFFFMm.RR555rr",
"MMFMMm..RR5rr.",
".MMmm....R5r.."];
V.papas=function(s,f){var i;
 /* refresco */s.f(T3([24,10,1,25.6,3.4,1,29,2.4,1]),"hueso",{b:3,s:0,l:0}).p(RP.rojo[2],25,4,24,7,24,8,28,2).g();s.f(P([17.6,11,30.6,11,29,30,19.6,30]),"cian",{s:3,l:1}).f(P([18.4,17.6,30,17.6,29.4,23.6,19,23.6]),"hueso",{b:3,s:2,l:0,on:1});s.f(E(24.4,20.6,2.2),"neonP",{b:2,s:1,l:0});s.f(U(R(17,9,14,3),E(24,9,5.6,2)),"hueso",{b:3,s:1,l:1,i:1});s.g();
 [[2.4,6,0],[6,2.6,3],[9.6,5,1],[13,2,4],[16.4,6.4,2]].forEach(function(q){var o=(f+q[2])%8===2?-2:(f+q[2])%8===3?-1:0,x=q[0],y=q[1]+o;s.f(R(x,y,3.6,16),"amarillo",{b:2,s:0,l:0}).r(x+.5,y+.5,4,1,RP.amarillo[4]).r(x+.5,y+1.5,1,14,RP.amarillo[3]).r(x+3.5,y+1.5,1,14,RP.amarillo[1]);s.g()});
 var c=D(P([.8,12,20.6,12,18.6,30.6,3,30.6]),E(10.6,10,7.6,5));s.f(c,"oro",{s:2,l:1});s.f(X(P([4.6,13,7.4,13,7.8,30.4,5.8,30.4]),c),"rojo",{b:2,s:0,l:0,on:1}).f(X(P([13.8,13,16.6,13,15.4,30.4,13.4,30.4]),c),"rojo",{b:2,s:0,l:0,on:1});
 s.f(P(est(10.6,22.4,5,4.8,2.2)),"#fffcf0",{on:1,i:RP.oro[0]});s.g();chi(s,28,6,"#ffe066",f<4?1:0);s.g(0)};
v.papas=[
"..YY..YY...rr.",
"Y.zY.YzY.Yr...",
"zYzYYzYyYYr...",
"zYzYyzYyzY5555",
"zyzYyzYyzy4555",
"YoYzYzYyoYTCTT",
"zYoooooooYTCTt",
"YrYYYYYrYy455x",
".YrYY5YrYo4PPt",
".YrY555ryoT45t",
".YrYY5YryoTCTt",
".YYrY5ryy.TCTt",
"..YrYYryo.TTt.",
"..YYYYyyo.TTt."];
V.rayo=function(s,f){var h=f%4;
 [[3,17,9,17,6.6,21.4,9.4,21.4,2,30.6,4,24,1,24],[23,17,29.6,17,27,21,30.6,21,22,30.6,24.6,24,21.4,24]].forEach(function(p,i){ray(s,p,(f+i*4)%8<2?"hueso":"neonC")});
 s.f(P([12.6,14,21,14,18,19.4,22,19.4,11.6,31,14.4,23,9.6,23]),"amarillo",{b:h===3?4:3,s:2,l:1});s.g();
 var N2=["#141034","#2c2160","#54429a","#8a78d4","#cfc0ff"],c=U(E(8,11.6,7,6),E(16,8,8.4,7),E(24.6,11,6.6,6),R(6,11,20,6.6));s.fn(c,function(x,y){return!c.t(x+1.6,y+2.4)?N2[0]:!c.t(x+2,y+5)?N2[1]:!c.t(x-1.4,y-1.4)?N2[4]:!c.t(x-2.6,y-3)?N2[3]:N2[2]});
 s.esp(15.6,8.6,4.4,.8,-2.7,4,N2[1]).esp(7.4,12,3.2,.8,-2.7,3,N2[1]).esp(24,11.6,3.2,.8,-2.7,3,N2[1]);s.g()};
v.rayo=[
"....2llM......",
"..lllMMMMlM...",
".lMMMMMMMMMMm.",
"lMMmmMMmmMMMMm",
"MMmMMmmMMmMMmm",
"mmmmmmmmmmmmmm",
".kk.mAAzAm.kk.",
".II..AzAA..II.",
"II..AzAA..II..",
"IIII.AAAA.IIII",
".II...zA...II.",
"II...AzA..II..",
"I....zA...I...",
"....AA........"];
V.disco=function(s,f){var a=f/8*TAU;s.f(P(est(16,16,12,15.4,11.8,[0,.04,.08,.12,.16,.2,.23,.26][f])),"neonP",{b:2,s:2,l:1});s.g();
 var c=E(16,16,11,11);s.f(c,"oro",{b:2,s:0,l:0});s.fn(c,function(x,y){var d=Math.hypot(x-16,y-16),t=Math.atan2(y-16,x-16),g=Math.abs(Math.sin(t+Math.PI*1.25));if(d>9.8)return RP.oro[t<-.6&&t>-2.6?4:t>.4&&t<2.4?1:3];if(d>5.4)return g<.26?(Math.floor(d)%3===0?RP.oro[3]:RP.oro[4]):Math.floor(d)%3===0?RP.oro[1]:RP.oro[2];return null});
 s.f(E(16,16,5.4),"rojo",{b:2,s:2,l:1,i:RP.oro[0]}).f(P(est(16,16,5,4.4,1.9,-Math.PI/2+a/5*1)),"#fff3b4",{on:1});s.f(E(16,16,1),INK);s.g();chi(s,8,7,"#ffffff",f%4<2?2:1);s.g(0);chi(s,26,25,"#ffffff",f%4<2?0:1);s.g(0)};
v.disco=[
"P...zYYYYz...P",
"..zzYYYYYYyy..",
".zzzYooooYYyy.",
".zzzzYYYYYYyy.",
"zYYzzkkkkYYoYy",
"YYoYkRRrrkYoYy",
"YYoYkR5rrkYoYy",
"YYoYkrr5rkYoYy",
"YYoYkrrrrkYoYy",
"YYYYYkkkkzzYyy",
".YYoYYYYYYzzy.",
".yYYooooYYzzz.",
"..yyYYYYYYzz..",
"P...yyyyyy...P"];
V.dron=function(s,f){function d(x,y,r,k,z){y+=[0,0,-1,-1,-1,0,0,0][(f+z)%8];var g=(f+z)%2,m=k/7;s.f(U(C(x-10*m,y-3*m,x,y,1.3*m+.3),C(x+10*m,y-3*m,x,y,1.3*m+.3)),"negro",{b:3,s:1,l:0}).g();s.f(E(x,y+m,7*m,4.8*m),r,{s:2,l:1}).f(E(x,y+2*m,3*m,2.4*m),"#1a1830",{on:1}).f(E(x,y+2*m,1.5*m,1.3*m),"neonP",{b:f%4<2?3:2,s:0,l:0});s.g();[-10,10].forEach(function(q){s.f(E(x+q*m,y-5*m,(g?5:3.6)*m,1.3),"hueso",{b:3,s:0,l:0});s.g()})}
 d(15,9,"oro",7,0);d(24.4,20,"verde",4,3);d(8,24.6,"verde",4,6);
 s.p("#ff4fd8",13,17,13,18,14,19,24,25,24,26,7,30,7,31).p("#ffa8ec",13,16,25,24).g(0)};
v.dron=[
"4444...4444...",
"..2.....2.....",
"..JYYYYYJ.....",
".YzYYYYYyo....",
".YYNNPNNyo....",
"..yyNNNyo.....",
"...ooPoo444444",
".....P...nvVn.",
"........nvPPvn",
"444444....nn..",
".VvVn......P..",
"VvPPvn....P...",
"..nn..........",
"..P..........."];
V.petardo=function(s,f){var a=f/8*TAU/4,i,CO=[["neonP","neonY"],["neonC","neonP"],["neonG","neonY"]];
 s.ln(9,30,15,8,RP.madera[2]).ln(10,30,16,8,RP.madera[3]).ln(22,30,17,8,RP.madera[2]).ln(23,30,17,8,RP.madera[1]);s.ln(11,26,21,26,RP.madera[2]).ln(12,21,20,21,RP.madera[2]).ln(13,16,19,16,RP.madera[2]).ln(11,26,20,21,RP.madera[1]).ln(12,21,19,16,RP.madera[1]);s.ln(6,18,26,18,RP.madera[2]);s.r(7,29,18,2,RP.madera[2]).r(7,29,18,1,RP.madera[3]);s.g();
 function gir(x,y,r,c,z){for(var k=0;k<4;k++){var t=a*z+k*TAU/4;s.f(P([x,y,x+Math.cos(t)*r,y+Math.sin(t)*r,x+Math.cos(t+.85)*r*.92,y+Math.sin(t+.85)*r*.92]),c[k%2],{b:2,s:0,l:0})}s.f(E(x,y,r*.34),"hueso",{b:4,s:1,l:0});s.g();for(k=0;k<4;k++){t=a*z+k*TAU/4+.5;s.p(k%2?"#fff36b":"#ffffff",x+Math.cos(t)*(r+2),y+Math.sin(t)*(r+2))}s.g(0)}
 gir(6.6,17.6,5,CO[1],1);gir(25.4,17.6,5,CO[2],-1);gir(16,8,6.6,CO[0],1)};
v.petardo=[
"..A...PP...A..",
".....PPPA.....",
"...AAP5AAP....",
"...AAA5PPP..A.",
".A...APPP.....",
".II.P.SD..AA..",
"IIIPP.SD.iiAA.",
"III5SSSSSSS5ii",
".PP5IISD.AA5ii",
".PP.IISDdAA.i.",
"A..I.SDSDd...A",
"....SSDDDdd...",
"....SDd.dSd...",
"..SSSSSSSSSDD."];
V.sombrero=function(s,f){var o=[0,0,-1,-1,0,0,0,0][f],i,a,NE=["#07050e","#14112c","#26224a","#4a467c","#8c88c4"];
 s.f(P(est(16,13+o,11,14.8,9.4,-Math.PI/2+[0,.05,.1,.15,.2,.15,.1,.05][f])),"neonP",{b:2,s:0,l:0}).f(P(est(16,13+o,11,12,8,-Math.PI/2+Math.PI/11)),"oro",{b:3,s:0,l:0});s.g();
 s.f(E(16,23+o,15.2,7),"oro",{b:1,s:0,l:0}).f(E(16,21.6+o,15.2,6.8),"oro",{b:3,s:0,l:1}).f(E(16,21.4+o,13.6,5.4),NE,{b:2,s:0,l:0}).f(E(16,20.6+o,11,3.8),NE,{b:1,s:0,l:0});
 for(i=0;i<14;i++){a=i/14*TAU+.1;s.p(i%2?"#ffd350":"#ff80be",16+Math.cos(a)*12-.5,21.4+o+Math.sin(a)*4.4-.5)}
 s.f(P([8,20.4+o,9.4,13+o,11.4,8.4+o,14.4,7+o,16,8+o,17.6,7+o,20.6,8.4+o,22.6,13+o,24,20.4+o,16,23.4+o]),NE,{s:4,l:2,i:1});
 s.f(P([8.6,17.4+o,23.4,17.4+o,24,20.6+o,16,23.6+o,8,20.6+o]),"oro",{b:2,s:0,l:0,on:1}).r(9,17+o,14,1,RP.oro[4]);for(i=0;i<5;i++)s.p(RP.rojo[2],10+i*3,19+o,11+i*3,20+o,9+i*3,20+o);
 s.p("#ffd350",11,15+o,12,14+o,13,15+o,13,12+o,14,11+o,15,14+o,16,13+o,16,15+o,17,14+o,18,11+o,19,12+o,19,15+o,20,14+o,21,15+o).p("#ff80be",16,10+o,12,12+o,20,12+o);s.g()};
v.sombrero=[
"...P.Y..Y.P...",
".Y..KKNKKN..Y.",
"..PKJKKKKNNP..",
"Y..KJYKYKNN..Y",
".P.KJKYKYNN.P.",
"...YYYYYYYy...",
"...YrYrYrYy...",
".zYYYYYYYYyyy.",
"zYKKKNNNNKKKyo",
"YKYKFKYKFKYKKo",
"yYKKKKKKKKKKyo",
".yyYYYYYYYyyo.",
"...ooooooooo..",
".............."];
V.lazo=function(s,f){soga(s,A(16,15.6,15,14.4,4.2),16,15.6,15,14.4,18,f/8,"oro");
 var a=f/8*TAU/8,i;s.f(P(est(16,15.6,8,8.6,5,a)),"metal",{b:2,s:2,l:1}).f(E(16,15.6,3.6),"rojo",{b:2,s:1,l:1,i:RP.metal[0]}).p("#ffffff",15,14);s.g();
 s.f(C(16,27,16,30,2.6),"rosa",{s:2,l:1}).ln(13,28,18,28,RP.rosa[1]);s.g();chi(s,4,4,"#ffffff",f<4?1:0);chi(s,28,5,"#ffe066",f<4?0:1);chi(s,27,28,"#ffffff",f<4?1:0);s.g(0)};
v.lazo=[
"....YzyYzy....",
"..zyYzyYzyYz..",
".YzyoooooYzyo.",
".yYo.....oYzy.",
"Yzo..4.4..oyYo",
"zyo.445443.oYy",
"yY...4rr3..oyY",
"Yz..45rr433.zy",
"zyo..4333..oYz",
"yYo.443433.oyo",
".zyo.4.3..oYz.",
".yYzoooooYzyo.",
"..yYzyYzyYzo..",
"....oEFEo....."];
V.maraca=function(s,f){var o=[0,-1,-1,0,0,1,1,0][f];
 /* trompeta */s.f(P([20.6,9.4,24,1.4,30.8,7.6,23,12.4]),"oro",{s:2,l:2}).f(T3([5,27,1.4,14,18,1.5,22,10.6,2]),"oro",{b:3,s:1,l:1}).f(A(13.6,20.6,5.4,3.8,1.6),"oro",{b:2,s:1,l:1,i:1}).p(RP.oro[0],26,4,27,5,28,6,25,3);s.f(C(3.6,28.4,5,27,1.6),"metal",{s:1,l:1}).g();s.r(11,13,2,4,RP.metal[3]).r(14,11,2,4,RP.metal[3]).r(17,9,2,4,RP.metal[3]).g();
 /* maracas de gala */s.f(C(19,21+o,28,29.4,1.5),"madera",{s:1,l:1}).f(E(28,29,1.8),"madera",{b:3,s:1,l:0}).g();s.f(E(18.6,20.4+o,6.6,6.4),"morado",{s:3,l:2}).f(X(E(18.6,20.4+o,6.6,6.4),R(10,19+o,18,3)),"oro",{b:3,s:0,l:0,on:1});for(var k=0;k<4;k++)s.p(RP.rojo[2],13+k*3,20+o);s.p("#ffffff",15,16+o,16,15+o).g();
 var y=[0,0,-1,-1,-2,-2,-1,-1][f];nota(s,5,5+y,"#2cf5ff");s.p("#ff4fd8",13,3-y,14,4-y,12,4-y,13,5-y,28,17+y,29,18+y,27,18+y,28,19+y).g(0)};
v.maraca=[
".I.II.....Yzy.",
".III.....YzYYy",
".I.I...4.YYYYo",
"II.II.44YYYYo.",
"II.II4.4YYYo..",
"....4..YYy..P.",
"....lMMMYy.PPP",
"...lMMMMMm..P.",
"...llMMMMm....",
"..YYrYYrYyy...",
".YYrYYrYYyo...",
"YyyMMMMMmmo...",
"YoomMMMmmkS...",
"ooo.mmmm..kDS."];
V.chile=function(s,f){flamas(s,15.8,18.6,11.6,9,f,5);
 var c=U(E(11.8,17.4,4.6,5.4),E(19.6,17.4,4.6,5.4),E(15.6,17,5,5.8),P([7.6,19,23.8,19,19.6,26,16.4,30,12,26]));s.f(c,"naranja",{b:2,s:3,l:1}).ln(13,14,13,23,RP.naranja[1]).ln(18,14,18,24,RP.naranja[1]).ln(14,24,15,27,RP.naranja[1]).p(RP.naranja[4],9,14,9,15,10,13,10,14,9,16,15,14,15,15).p("#ffffff",9,15);s.g();
 s.f(P([8,12.4,11,9,15,10.4,19.6,8.6,23.4,12,20,13,18,11.8,15.6,14,13,11.8,11,13.4]),"verde",{b:3,s:1,l:1}).f(T3([15.6,10,1.6,16,6,1.5,19.4,3,1.2]),"verde",{b:3,s:1,l:1});s.g();
 chi(s,27,4+f%3,"#fff36b",1);chi(s,4,6-f%3+1,"#ff9f3e",0);s.g(0)};
v.chile=[
"R....VvV....R.",
".R...Vv...R...",
"RU.vVVvVv.UR.R",
"UOVvUVvUvvOUR.",
"OUOUUuUUuUuUR.",
"UAOUUuUUuUuOU.",
"RzOOUuUUuUuUOR",
"UzOOUuUUuUuAUR",
"UOOUUuUUuUuOU.",
"RUOUUuUUuuUAUR",
".AUUUuUUuuAUR.",
"RUAUUuUuuAUR..",
".RUAUUuuAUR...",
"..RRUuuUR.R..."];

/* ---------- pasivas ---------- */
B.dmg=function(s,f){var o=[0,0,1,2,-1,-1,0,0][f];
 s.f(P([10,16+o,22,16+o,21.4,31,10.6,31]),"piel",{s:3,l:1}).f(P([9.8,20.4+o,22.2,20.4+o,22,28.4+o,10,28.4+o]),"rojo",{b:2,s:2,l:1}).ln(10,23+o,21,22+o,RP.rojo[1]).ln(10,26+o,21,25+o,RP.rojo[1]);s.g();
 s.f(U(R(8,6+o,16,12),R(7,7+o,18,9),E(11,16+o,4,4),E(21,16+o,4,4)),"piel",{s:3,l:1});[12,16,20].forEach(function(x){s.r(x,6+o,1,7,RP.piel[0])});s.r(8,12+o,16,1,RP.piel[1]);s.p(RP.piel[4],9,7+o,10,7+o,13,7+o,14,7+o,17,7+o,18,7+o,21,7+o);
 s.f(C(9,15.4+o,16.6,16+o,2.6),"piel",{b:3,s:1,l:1,i:1}).p(RP.piel[4],16,15+o,17,15+o);s.g();
 if(o<1){s.ln(4,4,6,6,"#ffe066").ln(27,4,25,6,"#ffe066").ln(1,10,4,11,"#ffe066").ln(30,10,27,11,"#ffe066").r(15,1,1,3,"#ffe066").r(16,1,1,3,"#ffe066")}else s.p("#ffe066",5,7,26,7,16,5);s.g(0)};
b.dmg=[
"Y.....Y.....Y.",
".Y.........Y..",
".Y.........Y..",
"..XSSXSSXSS...",
".LSSdSSdSSdS..",
".SSSdSSdSSdSD.",
"YSSSdSSdSSdSDY",
".DDDDDDDDDDDD.",
".LLXXXSSdSSDD.",
"..SSSSSSDDDD..",
"...RrrrrrqD...",
"...rrRrrqq....",
"...RrrrrqD....",
"...rrrrrqq...."];
b.dmg[2]="..............";
function cora(s,x,y,k,r,o){return s.f(U(E(x-4.6*k,y-3*k,5.2*k,5*k),E(x+4.6*k,y-3*k,5.2*k,5*k),P([x-9.6*k,y-1.4*k,x+9.6*k,y-1.4*k,x+6*k,y+5*k,x,y+10.4*k,x-6*k,y+5*k])),r,o||{s:3,l:1})}
B.hp=function(s,f){var k=[1,1.08,1,.96,1.06,1,1,1][f],q=f%4;
 s.f(P([16,.6,18.6+(q===1?1:0),4.6,21,3+(q===2?1:0),21.4,9,18,12.4,13,12,10.6,8.6,12.4,4.4+(q===3?1:0),14,6]),"naranja",{b:2,s:0,l:1}).f(P([16,4.6,18.6,8,17.4,12,14,12,13.6,8.6]),"amarillo",{b:4,s:0,l:0});s.g();
 cora(s,16,18,1.2*k,"rojo",{s:4,l:1});s.p("#ffffff",8,13,9,12,10,12,8,14).p(RP.rojo[4],7,15,7,16,11,11);
 /* corona de grecas, como milagrito */for(var i=0;i<5;i++)s.f(P([5+i*4.4,17,7.2+i*4.4,20.4,9.4+i*4.4,17]),RP.oro[i<3?3:2],{on:1});s.f(R(4,16,24,1),RP.oro[4],{on:1});s.g();
 [[3,8],[29,8],[2,22],[30,22]].forEach(function(c,i){chi(s,c[0],c[1],"#ffd350",(f+i*2)%8<3?1:0)});s.g(0)};
b.hp=[
"......O.......",
".....OAO......",
"..RRrOAOrrr...",
".RQRRrOrRRrr..",
"RQRRRRrRRRRrr.",
"RQRRRRRRRRrrr.",
"RRRRRRRRRRrrq.",
"YRYRYRYRYRYrq.",
".YRYRYRYRYrq..",
".rRRRRRRrrqq..",
"..rrRRrrrqq...",
"...rrrrrqq....",
"....rrrqq.....",
"......q......."];
B.spd=function(s,f){var o=[0,0,-1,-1,0,0,0,0][f],k=f%4;
 s.f(P([7,9+o,15.6,7.4+o,17.6,12.4+o,23,16+o,28.4,18+o,30.6,22+o,30.6,25+o,6,25+o,7.6,17+o]),"amarillo",{s:3,l:1});s.f(P([8.6,9.4+o,15,8.2+o,15.4,10.4+o,8.8,11.6+o]),"#1a1830",{on:1});
 s.f(P([24.6,25+o,25.6,20+o,28,18+o,32,20+o,32,26+o]),"hueso",{b:3,s:1,l:0,on:1,i:RP.amarillo[0]}).f(P([5,16+o,8,16+o,9.4,25+o,5,25+o]),"rojo",{b:2,s:0,l:1,on:1,i:RP.amarillo[0]});
 s.f(P([12.4,22.6+o,17.6,15+o,17,18.6+o,20.6,18.6+o,15,24.6+o,16,21+o]),"cian",{b:2,s:0,l:1,on:1});[[16,12],[18,14],[21,15],[23,17]].forEach(function(q){s.p("#ffffff",q[0],q[1]+o,q[0]+1,q[1]+o-1,q[0]+1,q[1]+o)});s.g();
 s.f(U(R(5.6,24.6+o,24.4,4),R(5,25+o,26.6,3)),"hueso",{b:3,s:1,l:0}).r(6,27+o,25,1,RP.rosa[2]);for(var i=0;i<6;i++)s.p(RP.hueso[1],8+i*4,28+o);s.g();
 s.r(1+(k>1?1:0),12,4,1,"#2cf5ff").r(0,17,3+k%2,1,"#ffffff").r(1,22+(k>2?1:0),2,1,"#2cf5ff").g(0)};
b.spd=[
"..............",
"I.YYYY........",
"..NNNzy.......",
"..zYYY5y......",
"II.YYYY5y.....",
"...YYCCY5yy...",
"5..rYYCYYy444.",
"..rrYCCCYy4444",
"I.rRYYCYYyy444",
"..rrYCYYYyy444",
".5444444444444",
".4444444444443",
".EEEEEEEEEEEEe",
".............."];
B.mag=function(s,f){var u=D(U(R(4.6,10,22.8,8),E(16,18,11.4,11.6)),U(R(11.6,0,8.8,18),E(16,18,4.4,4.8))),k=f%4;
 s.f(u,"rojo",{s:3,l:2});s.f(X(u,R(16,0,16,32)),"azul",{b:2,s:0,l:0,on:1});s.fn(X(u,R(16,0,16,32)),function(x,y){return!u.t(x+2.6,y+2.6)?RP.azul[1]:x<17?RP.azul[0]:!u.t(x-1.6,y)||y<12&&x<23?RP.azul[3]:null},1);
 s.f(R(4.6,5,7,6),"metal",{b:3,s:2,l:1}).f(R(20.4,5,7,6),"metal",{b:3,s:2,l:1}).r(5,11,6,1,INK).r(21,11,6,1,INK);s.g();
 var z=k%2;s.ln(13,z?3:4,15,z?5:2,"#2cf5ff").ln(15,z?5:2,17,z?2:5,"#ffffff").ln(17,z?2:5,19,z?4:3,"#2cf5ff");s.p("#2cf5ff",7,2+(k>1?1:0),8,1+(k>1?1:0),24,2-(k>1?1:0),23,1);s.g(0);
 var y=[16,14,12,10,9,9,13,16][f];if(f<6){s.f(P([16,y-3,18.6,y,16,y+3.4,13.4,y]),"neonC",{b:2,s:1,l:1});s.g()}};
b.mag=[
"...I....I.....",
".44..II..444..",
"5443.I..54443.",
"5443I.I.54443.",
"kkkk....kkkk..",
"RRrr....ccBb..",
"RRrr.II.cBBb..",
"Rrrr.II.cBBb..",
"Rrrr....cBBb..",
"RRrrr..cBBBb..",
".RrrrrrBBBb...",
".rrrrrrBBbb...",
"..qqrrrBbb....",
"....qqqbb....."];
B.cd=function(s,f){var n=[3,3,0,1,1,2,2,3][f],i;
 s.f(R(11.6,1.6,8.8,5),"metal",{b:3,s:2,l:1});s.g();var c=U(R(7,6,18,23),R(8,5,16,25.4));s.fn(c,function(x){return x<8?RP.azul[2]:x<10?RP.azul[3]:x>22?RP.azul[1]:RP.azul[2]});s.r(8,5,16,1,RP.azul[3]).r(7,7,18,2,RP.oro[2]).r(8,7,2,2,RP.oro[4]).r(22,7,3,2,RP.oro[1]).r(7,28,18,1,RP.azul[0]).r(8,29,16,1,RP.azul[1]);
 s.r(10,11,12,16,"#0c1430");for(i=0;i<3;i++){var on=i<n;s.r(11,22-i*5,10,4,on?"#2cf5ff":"#1c2c58");if(on)s.r(11,22-i*5,10,1,"#d6fff8").r(20,22-i*5,1,4,RP.cian[2])}s.g();
 s.f(P([24.4,12.6,30.6,12.6,28.4,17,31.4,17,23,27.4,25.4,19.6,22,19.6]),"amarillo",{b:f===2?4:3,s:1,l:1});s.g();s.p("#ffe066",4,9,3,10,4,24,3,23,29,29,5-f%3,17).g(0)};
b.cd=[
"....444.......",
"....333.......",
"..cBBBBBb.....",
"..zYYYYYo.....",
"..ckkkkkb.....",
"..ckCCCkb.AA..",
"..ckTTTkbAzA..",
"..ckkkkkAzA...",
"..ckCCCkAAAA..",
"..ckTTTkbkAA..",
"..ckkkkkb.A...",
"..ckCCCkbA....",
"..BkTTTkb.....",
"..bbbbbbb....."];
B.area=function(s,f){var k=[0,1,2,1,0,1,2,0][f];
 s.f(R(6,2,20,28),"morado",{s:3,l:1}).f(R(8,4,16,24),"#14102a").g();
 s.p(RP.metal[3],7,3,24,3,7,28,24,28).g(0);
 s.f(E(16,19.4,7.4+(k>1?.4:0),7.4+(k>1?.4:0)),"negro",{b:3,s:2,l:1}).f(E(16,19.4,5.6),"negro",{b:1,s:0,l:0}).f(A(16,19.4,5.4+k*.2,5.4+k*.2,1.3),"neonP",{b:2,s:0,l:0}).f(E(16,19.4,2.8+k*.4),"rosa",{b:2,s:1,l:1});s.g();
 s.f(E(16,8.4,3.8,3.4),"negro",{b:3,s:1,l:1}).f(E(16,8.4,2.4+k*.2,2.2+k*.2),"neonC",{b:2,s:1,l:1});s.g();
 s.f(U(arco(16,17,13.4+k*.8,1.4,-.5,.5),arco(16,17,13.4+k*.8,1.4,Math.PI-.5,Math.PI+.5)),"#ff4fd8").g(0);if(k>0)s.f(U(arco(16,17,15.8,1.2,-.34,.34),arco(16,17,15.8,1.2,Math.PI-.34,Math.PI+.34)),"#ffa8ec").g(0)};
b.area=[
"...lMMMMMMm...",
"P..MNNNNNNm..P",
".P.MNNCINNm.P.",
".P.MNNTCNNm.P.",
"P..MNNNNNNm..P",
"P..MNJJJJNm..P",
"P.PMJPPPPJmP.P",
"P.PMPPNNPPmP.P",
"P.PMPNFENPmP.P",
"P.PMPNEENPmP.P",
"P..MPPNNPPm..P",
".P.MJPPPPKm.P.",
".P.MNKKKKNm.P.",
"P..mmmmmmmm..P"];
B.poema=function(s,f){var o=[0,0,1,2,3,2,1,0][f],y=[0,0,0,1,1,1,0,0][f];
 s.f(P([4,3,21,1.4,24,27,6.4,29.6]),"crema",{b:3,s:2,l:1});[[7,7,17],[7,10,15],[8,14,19],[8,17,16],[8,21,14]].forEach(function(q){s.ln(q[0],q[1],q[2],q[1]-1,RP.crema[1])});s.g();
 cora(s,18.4,23.6,.56,"rosa",{s:2,l:1});s.p("#ffffff",15,21).g();
 /* pluma */s.f(P([15.4+o,20+y,18+o,11+y,22+o,5+y,28.6+o*.4,1.4+y,29+o*.4,8+y,25.6+o,14+y,19+o,18+y]),"cian",{b:2,s:2,l:1}).ln(15+o,21+y,27+o*.5,4+y,RP.cian[4]).p(RP.cian[0],25+o,14+y,26+o,11+y,20+o,8+y).ln(13+o,23+y,15+o,20+y,RP.oro[2]);s.g()};
b.poema=[
"..........CTT.",
".LLLLLLLLCTTt.",
".LxxxxxLCTCt..",
".LLLLLLCTCTt..",
".LxxxxLTCTt...",
".LLLLLLCTt....",
".LxxxxyTL.....",
".LLLLyLLX.....",
".LxxxLLLX.....",
".LLLLFEFE.....",
".LxxLEEEEe....",
".LLLLEEEe.....",
".XXXXXEe......",
".............."];
B.arm=function(s,f){var o=[0,0,1,1,0,0,-1,-1][f],i;
 for(i=0;i<9;i++){var x=5+i*2.6,l=(i%2?5:7);s.ln(x,22,x+o*(i%3===0?0:1)*.8,22+l,i%2?RP.rosa[3]:RP.morado[3]).p("#ffe066",x,24)}s.g();
 var c=P([2.6,6.4,8,2.6,16,5,24,2.6,29.4,6.4,28,22.6,16,25,4,22.6]);s.f(c,"rosa",{b:2,s:2,l:1});
 s.fn(c,function(x,y){var v=y-Math.sin((x-3)/26*Math.PI*2+Math.PI/2)*0-(Math.abs(x-16)<6?1:0),u=Math.floor(x);if(v>9&&v<14){var d=(u%6)-2.5,q=Math.abs(d)+Math.abs(v-11.5);return q<1.6?"#ffe066":q<3.2?"#5ceaf4":RP.morado[1]}if(v>=8&&v<=9||v>=14&&v<=15)return"#ffd350";if(v>17&&v<19)return u%4<2?"#fffcf0":RP.morado[2];return null},1);
 s.fn(c,function(x,y){return!c.t(x+2.4,y+2)?mix(RP.rosa[1],"#000000",.1):null},1);s.p(RP.rosa[1],10,4,10,5,9,6,9,7,22,4,22,5,23,6,23,7,16,6,16,7);s.g()};
b.arm=[
"..FF......FF..",
".FEEEFFFFEEEE.",
"FEEEEEEEEEEEEe",
"FEEEEEEEEEEEEe",
"YYYYYYYYYYYYYy",
"MmCmMmCmMmCmMm",
"mCACmCACmCACmm",
"MmCmMmCmMmCmMm",
"YYYYYYYYYYYYYy",
"FEEEEEEEEEEEEe",
".FELELELELEEe.",
".eEeEeEeEeEee.",
".F.l.F.l.F.l..",
".F.l.F.l.F.l.."];
B.tele=function(s,f){var k=f%4;s.f(U(C(15,18,8,30,1.2),C(16,18,24,30,1.2),C(15.6,18,15.6,30,1.1)),"madera",{b:2,s:1,l:1});s.g();
 s.f(P([1.6,20.4,4,24.4,8.4,22,6,18]),"oro",{b:2,s:1,l:1}).f(P([6,17,8.6,21.6,17.6,16.6,15,12]),"azul",{b:2,s:2,l:1}).f(P([14.6,10.4,18.4,17,27.6,11.6,23.8,5]),"azul",{b:2,s:3,l:2}).f(P([13.6,10.6,17.6,17.6,19.4,16.6,15.4,9.6]),"oro",{b:3,s:1,l:1});s.f(P([23,4.4,27.4,12,29.4,10.8,25,3.2]),"oro",{b:3,s:1,l:1}).ln(26,4,29,9,"#a8fdff");s.f(E(15.6,18.6,2),"oro",{b:3,s:1,l:0,i:1});s.g();
 chi(s,6,7,"#ffe066",k<2?2:1);s.g(0);chi(s,28,20,"#ffffff",k<2?0:1);chi(s,13,3,"#2cf5ff",k===3?1:0);s.g(0)};
b.tele=[
".A........YY..",
"AzA......BYCY.",
".A.....cBBYCY.",
".....YcBBBbY..",
"...cYBBBBb....",
"..cBBYBbb.....",
".YBBBbY.....5.",
"YYBbb.........",
".Y..DYD.......",
"...SDdDD......",
"...S.D.D......",
"..SD.D.DD.....",
"..S..D..D.....",
".SD..D..DD...."];
B.usb=function(s,f){var g=function(p){return gi(15,17,-.7,p)},on=f%4<2;
 s.f(P(g([6,-4.4,14.6,-4.4,14.6,4.4,6,4.4])),"metal",{b:3,s:2,l:1});[[9,-2.6],[9,.8]].forEach(function(q){s.f(P(g([q[0],q[1],q[0]+2.6,q[1],q[0]+2.6,q[1]+2,q[0],q[1]+2])),INK)});s.g();
 s.f(U(P(g([-11,-6.4,6.4,-6.4,6.4,6.4,-11,6.4])),(function(){var c=g([-11,0]);return E(c[0],c[1],6.2,6.2)})()),"verde",{b:2,s:3,l:1});s.f(P(g([-7,-3.4,3.4,-3.4,3.4,3.4,-7,3.4])),"negro",{b:1,s:0,l:0,on:1,i:RP.verde[1]});
 var a=g([-5,0,1.4,0]);s.ln(a[0],a[1],a[2],a[3],"#3dff7a");var e=g([-5,0]),h=g([1,0]);s.r(e[0]-1,e[1]-1,3,3,on?"#b0ffc8":"#1cb458").p("#3dff7a",h[0]+1,h[1]-1);var z=g([-13,0]);s.f(E(z[0],z[1],1.8),INK,{on:1});s.g();
 [[3,4],[8,2],[2,10],[27,24],[24,29],[30,19]].forEach(function(q,i){s.r(q[0],q[1]-((f+i)%8>3?1:0),(i+f)%3?1:2,2,i%2?"#3dff7a":"#b0ffc8")});s.g(0)};
b.usb=[
"i.........44..",
"i.i......4k44.",
"........444k4.",
"..i...VV4444..",
".....VvvV44...",
"....VvNNvv....",
"...VvNNinvn...",
"..VvNNiNnvn...",
".VvvNiNNvn....",
"VvvvjNNvn...i.",
"VkvvvNvn....i.",
"VvkvvvnN..i...",
".vvvvn........",
"..nnn........."];
B.para=function(s,f){var h=f===2||f===3||f===6;
 s.f(P([13,21.6,29,30.6,1,30.6]),"barro",{b:2,s:0,l:1});s.ln(5,28,25,28,RP.barro[1]).ln(9,25,19,25,RP.barro[1]).p(RP.barro[1],9,29,13,30,18,29,22,30,12,26,16,27,5,30);s.g();
 s.f(R(11,9,4,15),"metal",{b:2,s:1,l:1}).f(P([13,1,16,9.4,10,9.4]),"metal",{b:3,s:1,l:1}).f(E(13,12,4,3),"oro",{b:3,s:1,l:1}).f(R(8.4,19.6,9.2,3.4),"metal",{b:1,s:1,l:1});s.g();
 ray(s,h?[31,1,23.6,1,16.4,9,21.6,9.4,15.6,17.6,29.6,8.4,24.4,7]:[31,2,24,1,17.4,9.4,22.4,10,17,18.4,30,9,25,7.6],"amarillo");
 if(h){chi(s,13,2,"#ffffff",2);s.p("#2cf5ff",8,4,7,3,6,4,8,9,7,10,19,20,20,21)}else s.p("#2cf5ff",8,12,7,13,6,12,19,21);
 s.p("#2cf5ff",4,20,5,21,25,22,26,21).g(0)};
b.para=[
"......4...AA..",
"......4..AA...",
".....454AA....",
".....44AAAA...",
"..I..yzY.AA...",
".....yYo.A.I..",
"......4.A.....",
"......4.......",
".I....4...I...",
"......4.......",
".....2222.....",
"....RUUUuu....",
"..RUUuUUUuuu..",
"RUUUUUUuUUUuuu"];
function llamita(s,x,y,f,k){var a=[0,.5,1,.5,0,-.5,-1,-.5][f];s.f(P([x+a,y-7*k,x+2.6*k,y-2.6*k,x+2.4*k,y+1*k,x,y+2.4*k,x-2.4*k,y+1*k,x-2.6*k,y-2.4*k]),"naranja",{b:3,s:0,l:0}).f(P([x+a*.5,y-3.6*k,x+1.4*k,y-.4*k,x,y+1.8*k,x-1.4*k,y-.4*k]),"#fffac8")}
B.vela=function(s,f){var g=P([7,8,25,8,24,30.6,8,30.6]);
 s.f(g,"crema",{b:2,s:0,l:0});s.fn(g,function(x,y){return x<9?RP.crema[4]:x<11?RP.crema[3]:x>22?RP.crema[1]:y<12.6?(f%4<2?"#ffdc90":"#ffc878"):null});
 s.f(R(6,15,20,11),"rosa",{b:2,s:0,l:0,on:1});s.fn(X(g,R(6,15,20,11)),function(x,y){return x<9?RP.rosa[3]:x>22?RP.rosa[1]:(y<16||y>25)?"#ffd350":null});
 cora(s,16,20,.38,"rojo",{s:1,l:1});s.p("#ffd350",12,18,11,20,12,23,20,18,21,20,20,23,16,17);
 s.f(D(E(16,8.6,9,2.6),E(16,8.6,7,1.4)),"hueso",{b:3,s:0,l:0}).f(E(16,8.8,6.8,1.3),RP.naranja[1]).r(9,28,2,1,"#ffffff");s.g();
 llamita(s,16,7.4,f,1);s.g();s.p("#ffe066",9,3-f%3,23,4-(f+1)%3,6,5).g(0)};
b.vela=[
"......O.......",
".....OO.......",
"....OAzO......",
"....OzzO......",
"..44OzzO443...",
"..5uuOOuuu3...",
"..5LOOOOXx....",
"..LLXXXXXx....",
"..YYYYYYYy....",
"..FErErEEe....",
"..FErrrEEe....",
"..FEErEEEe....",
"..YYYYYYYy....",
"..LLXXXXxx...."];
B.trompo=function(s,f){var a=f/8*TAU,t=[0,.05,.08,.05,0,-.05,-.08,-.05][f],g=function(p){return gi(16,28,t,p)};
 var c=U(P(g([-11,-17,11,-17,8.6,-10,4,-4,1.6,-1,-1.6,-1,-4,-4,-8.6,-10])),(function(){var q=g([0,-17.6]);return E(q[0],q[1],11,4.6)})());
 s.f(P(g([-1.2,-3,1.2,-3,.4,2,-.4,2])),"metal",{b:3,s:1,l:0}).g();s.f(c,"madera",{b:2,s:0,l:0});
 s.fn(c,function(x,y){var dx=x-16,dy=y-28,yy=-dx*Math.sin(t)+dy*Math.cos(t),xx=dx*Math.cos(t)+dy*Math.sin(t),w=yy<-17?11:Math.max(1.6,11+(yy+17)*.62),u=Math.max(-1,Math.min(1,xx/w)),v=yy-(1-u*u)*2.6,k=u>.52?1:u>-.1?2:u>-.66?3:2;
  if(yy<-18.4)return RP.madera[u<.3?4:3];var r=v>-20.4&&v<=-17.6?"rojo":v>-17.6&&v<=-15?"amarillo":v>-15&&v<=-12?"verde":v>-9&&v<=-7.4?"rosa":null;if(!r)return RP.madera[k];var m=Math.sin(Math.asin(u)*2+a*2);return r==="amarillo"&&m>.55?RP.rojo[2]:RP[r][k]});s.g();
 var h=g([0,-22]);s.f(E(h[0],h[1],2.4,2.6),"oro",{b:3,s:1,l:1});s.g();
 s.ln(4+f%2,30,12,30,"#ffffff").ln(20,30,27-f%2,30,"#ffffff").ln(2,11,2,15,"#2cf5ff").ln(29,11,29,15,"#2cf5ff").p("#2cf5ff",3,16,28,16,3,10,28,10).g(0)};
b.trompo=[
"......YY......",
".....zYYo.....",
"..SSSSSSSSDD..",
"SSXSSSSSSSDDDD",
"RRRRRrrrrrrqqq",
"RzYrzYYryYYrqq",
".VVVVvvvvvvnn.",
"..SSSDDDDDdd..",
"...FFEEEEee...",
"....SSDDdd....",
".....SDDd.....",
"......44......",
"......4.......",
"5555..3..5555."];
B.abanico=function(s,f){var q=[0,.03,.06,.03,0,-.03,-.06,-.03][f],cx=16,cy=26,a0=-Math.PI+.66+q,a1=-.66+q,n=7;
 s.fn({b:[0,2,32,30],t:function(){return true}},function(x,y){var d=Math.hypot((x-cx)*1.1,(y-cy)*1.02),t=Math.atan2(y-cy,x-cx);if(t<a0||t>a1||d>22.4||d<3)return null;var u=(t-a0)/(a1-a0)*n,k=Math.floor(u),fr=u-k;if(d<9)return fr>.24&&fr<.76?RP.oro[fr<.5?3:1]:null;if(d>20)return((k*7+Math.floor(fr*4))%2)?"#ffcfe2":(d>21?null:"#ffcfe2");if(d>10.4&&d<11.4||d>18.4&&d<19.4)return"#ffd350";if(d>13.4&&d<16.6&&fr>.3&&fr<.72)return k%2?"#5ceaf4":"#ffe066";return RP.rosa[fr<.12?0:fr<.5?3:fr<.8?2:1]});s.g();
 s.f(E(cx,cy,2.6),"oro",{b:3,s:1,l:1});s.f(C(16,28,18.6,30.4,1),"rojo",{b:2,s:0,l:0});s.g();
 if(f>1&&f<6)s.ln(1,4,4,2,"#ffffff").ln(28,2,30,4,"#ffffff");s.g(0)};
b.abanico=[
"....F.FF.F....",
"..FFEFFFFEFF..",
".FEFEEFEEFEFF.",
"FEFFEEFEEFFEEe",
"FFEYEEFEEYEFEe",
"FEFEYYYYYEEFee",
"EFEEEFEEFEFeee",
"yEFEEFEEFEFee.",
".oyFEFEEFeyo..",
"..oyyFEeyyo...",
"...oYyYyyo....",
"....oYyyo.....",
".....YYo......",
"......y......."];
B.esten=function(s,f){var i;
 s.f(R(4,3,24,23),"madera",{b:3,s:2,l:1}).r(4,3,24,1,RP.madera[4]);s.p(RP.madera[2],6,6,7,6,24,22,25,22,24,5,25,5,6,23);
 s.fn({b:[4,3,28,26],t:function(x,y){return Math.hypot(x-16,y-14)<10.4}},function(x,y){var d=Math.hypot(x-16,y-14);return d<8.4||((x*3+y*5)|0)%4<2?RP.rosa[3]:null},1);
 var r=P([20,5,9.6,15,15,15,11,24,22.4,13,16.6,13,21.4,5]);s.f(r,"#1a1830",{i:RP.madera[0]});s.f(P([20,6.6,11.6,14.4,16.4,14.4,13,21.6,21,13.6,15.4,13.6,20,6.6]),"neonC",{b:2,s:1,l:0,on:1});s.g();
 [[8,3+[0,0,1,2,3,3,3,0][f]*.5],[13,2],[20,2+[0,1,2,2,3,3,0,0][f]*.6],[25,1]].forEach(function(q){s.r(q[0],25,2,1+q[1],"#ff4fd8").r(q[0],25,1,1+q[1],"#ffa8ec")});s.g();
 s.f(R(12,1,8,3.4),"hueso",{b:3,s:1,l:1});s.g();s.p("#ff4fd8",2,9,1,15,30,8,30,18,2,21,29,24).g(0)};
b.esten=[
"....5555......",
"SSSS4444SSSSD.",
"SXSSSSSCSSSSD.",
"SSSPPPCICPSSD.",
"SSPPPCICPPPSD.",
"SPPPCICPPPPSD.",
"SPPCICCCCPPSD.",
"SPPCCCCICPPSD.",
"SPPPPPCICPPSD.",
"SSPPPCICPPSSD.",
"SSSPPCCPPSSSD.",
"DDDDDDDDDDDDd.",
".P..PP...P....",
".P...P........"];
B.firma=function(s,f){var a=[0,.05,.1,.15,.2,.15,.1,.05][f];
 s.f(P([8,18,15,20,11.6,31,8.8,28,4,29]),"neonP",{b:1,s:1,l:1}).g();s.f(P([24,18,17,20,20.4,31,23.2,28,28,29]),"neonP",{b:1,s:1,l:1}).g();
 s.f(P(est(16,13,12,12.6,10.2,a)),"oro",{b:2,s:3,l:1}).f(E(16,13,8.4),"oro",{b:1,s:0,l:0}).f(E(16.4,13.4,7.8),"morado",{b:1,s:0,l:0}).f(E(16.4,13.4,7),"morado",{b:2,s:0,l:0});s.f(P(est(16,13.4,5,6.6,2.9)),"amarillo",{b:3,s:2,l:1,i:RP.morado[0]});s.p("#ffffff",15,9,8,6,9,5).g();
 if(f<4)chi(s,26,5,"#ffffff",f===1||f===2?2:1);s.g(0)};
b.firma=[
"....zYYYYy....",
"..zYYyyyyYyo..",
".zYymmmmmmyyo.",
".YymMMzMMMmyo.",
"zYmMMMzMMMMmyo",
"YymzzzAAAAAmyo",
"YymMzzAAAyMmyo",
"YymMMAAAyMMmyo",
".YymMAyyAmmyo.",
".yYymmmmmmyyo.",
"..oyyyyyyyoo..",
"..PPeooooeeP..",
".PPEe....PEEe.",
".P.Pe....P.Ee."];
/* ---------- taller ---------- */
T.crit=function(s,f){var o=[0,0,0,3,0,0,0,0][f];s.f(E(14.6,18,13.4,13),"rojo",{b:2,s:2,l:1}).f(E(14.6,18,10.2,9.8),"hueso",{b:3,s:1,l:0}).f(E(14.6,18,7,6.6),"rojo",{b:2,s:1,l:0}).f(E(14.6,18,3.8,3.4),"hueso",{b:3,s:0,l:0}).f(E(14.6,18,1.6),"rojo",{b:2,s:0,l:0});s.g();
 s.f(T3([15+o,17.6-o,.6,20+o,12.6-o,1.2,24+o,8.6-o,1.2]),"metal",{b:3,s:1,l:0}).f(P([22+o,7-o,25+o,1.4-o,27.4+o,2.4-o,26.6+o,5.4-o,30+o,5-o,31+o,7.4-o,25+o,10.6-o]),"cian",{b:2,s:1,l:1});s.g();if(f<3||f>4)s.p("#fff36b",11,14,10,13,18,21,19,22,11,21,10,22);s.g(0)};
tt.crit=[
"...........CC.",
"...rrrr...CT..",
".rr4444rr4CCCC",
".r44rrr4.4.CT.",
"r44rrr.4.4.T..",
"r4rrr.4.rr4r..",
"r4rr.4.4rr4rq.",
"r4rr44.4rr4rq.",
"r4rrr44rrr4rq.",
"r44rrrrrr44rq.",
".r44rrrr44rq..",
".rr444444rrq..",
"..rrrrrrrqq...",
"....qqqqq....."];
T.haste=function(s,f){var a=f/8*TAU-Math.PI/2;s.f(R(13,1,6,4),"oro",{b:3,s:1,l:1}).f(P([24.4,4.4,27.6,7.4,25.4,9.4,22.4,6.6]),"oro",{b:2,s:1,l:1});s.g();
 s.f(E(16,18,12.6,12.2),"oro",{b:2,s:3,l:2}).f(E(16,18,9.8,9.4),"#0c1430").f(E(16.4,18.4,9,8.6),"cian",{b:1,s:0,l:0,on:1});s.f(P([16,18,16+Math.cos(-Math.PI/2)*9.6,18-9.4,16+Math.cos(a-.4)*9.4,18+Math.sin(a-.4)*9.2,16+Math.cos(a)*9.4,18+Math.sin(a)*9.2]),"neonC",{b:1,s:0,l:0,on:1});
 for(var i=0;i<12;i++){var t=i/12*TAU;s.p("#ffffff",16+Math.cos(t)*7.8-.5,18+Math.sin(t)*7.6-.5)}s.f(C(16,18,16+Math.cos(a)*6.6,18+Math.sin(a)*6.4,.8),"#ffffff").f(E(16,18,1.6),"rojo",{b:3,s:1,l:0});s.g();s.r(0,12,2,1,"#2cf5ff").r(0,18,3,1,"#2cf5ff").r(0,24,2,1,"#2cf5ff").g(0)};
tt.haste=[
".....YYYy.....",
"......Yy..Yy..",
"...YYYYYYy.y..",
"I.YYTTTTTyy...",
".YYTT5TTTTyo..",
".YTTT5TTT5Tyo.",
"IYTTT5TTTTTyo.",
".Y5TT5rTTT5yo.",
"IYTTTT55TTTyo.",
".YTTTTTT5TTyo.",
".YYT5TTTTTyo..",
"I.yyTT5TTyyo..",
"...yyyyyyoo...",
".....ooo......"];
T.dodge=function(s,f){

 s.f(U(arco(14.4,16.4,12.6,4.6,-Math.PI,-.1),R(1.8,16,4.6,13)),"neonG",{b:1,s:1,l:1});s.f(P([19,15.4,31,15.4,25,24]),"neonG",{b:2,s:1,l:1});s.g();
 var y=[27,25,23,21,20,20,25,27][f];s.f(E(14.4,y,4.4),"neonP",{b:2,s:1,l:0}).f(E(14,y-.6,2.2),"#ffffff").g()};
tt.dodge=[
"..............",
"....iiiii.i...",
"..iiiiiiiiii..",
".iivvvvviiii..",
".iv.....viiii.",
"iiv....iiiiii.",
"iiv.....vvvvv.",
"iv....PP......",
"iv...PF5P.....",
"iv...P55P.....",
"iv....PP......",
"iv............",
"iv.....P......",
"vv............"];
T.luck=function(s,f){var a=[0,.06,.1,.06,0,-.06,-.1,-.06][f];s.f(T3([16,16,1.2,18,23,1.2,22,30,1.6]),"verde",{b:1,s:1,l:0}).g();
 for(var k=0;k<4;k++){var t=a+k*TAU/4,g=function(p){return gi(15.6,14.4,t,p)};var A1=g([-3.6,-8.6]),A2=g([3.6,-8.6]);s.f(U(E(A1[0],A1[1],4.4),E(A2[0],A2[1],4.4),P(g([-7.6,-6.4,7.6,-6.4,0,.6]))),"verde",{b:k===1||k===2?2:3,s:2,l:1});var c=g([0,-2,0,-8]);s.ln(c[0],c[1],c[2],c[3],RP.verde[4]);s.g()}
 chi(s,26,4,"#ffe066",f<4?1:2);chi(s,5,27,"#ffe066",f<4?1:0);s.g(0)};
tt.luck=[
"...VV.VV......",
"..VvvVvvV.....",
"..VvvvvvV..A..",
".V.VvvvV.VV...",
"VvV.VvV.VvvV..",
"VvvV.v.VvvvV..",
".VvvvvvvvvV...",
"VvvV.v.VvvvV..",
"VvV.vvv.Vvvn..",
".V.vvvvv.vn...",
"..VvvvvvvV....",
"..vvvnvvvn....",
"...nn.nn.v....",
"..........vv.."];
T.ban=function(s,f){var o=[0,0,1,0,-1,0,0,0][f];s.f(U(R(5,2,17,24),R(6,1,15,26)),"morado",{b:1,s:0,l:1}).g();s.f(U(R(9+o,4,18,26),R(8+o,5,20,24)),"hueso",{b:3,s:2,l:1}).f(R(11+o,8,14,12),"morado",{b:2,s:0,l:1});s.f(P(est(18+o,14,5,5,2.2)),"amarillo",{b:3,s:1,l:0}).r(11+o,22,14,1,RP.hueso[1]).r(11+o,25,9,1,RP.hueso[1]);s.g();
 s.f(U(C(7,9,29,27,2),C(29,9,7,27,2)),"rojo",{b:3,s:1,l:1});s.g()};
tt.ban=[
".mmmmmm.......",
".m44444444....",
".m45555555....",
"RR4MMMMMM4.RR.",
"RRrMMMMMMRRrr.",
".RRrMAAMRRrq..",
".m.RRrARRrq...",
".m4MRRRRr4....",
".m4MARRrM4....",
"..4MRRRRr4....",
"..RRrr.RRrr...",
".RRr444.RRrr..",
"RRrq3344.RRrr.",
".rq44444..rrq."];
T.amt=function(s,f){var o=[0,0,-1,-1,-1,0,0,0][f],k;[[6,8],[26,8],[16,4]].forEach(function(q,i){s.f(P([q[0],q[1]-4-((f+i*2)%8<3?1:0),q[0]+3.4,q[1]+2,q[0],q[1]+.6,q[0]-3.4,q[1]+2]),"neonC",{b:2,s:1,l:1});s.g()});
 s.f(U(R(3,18+o,12,4.6),R(6.7,14.3+o,4.6,12)),"oro",{b:3,s:1,l:1});s.g();s.f(U(R(19,11+o,6,17),P([15.6,16+o,19,11+o,21,11+o,21,18+o,15.6,19+o]),R(16,26+o,12,4)),"oro",{b:3,s:2,l:1});s.g()};
tt.amt=[
"......I.......",
".I...III...I..",
"III..I.I..III.",
"I.I.......I.I.",
"........YY....",
".......YYy....",
"...Y..YYYy....",
"...y.....Yy...",
".YYYYy...Yy...",
"...y.....Yy...",
"...y.....Yy...",
".........Yy...",
".......YYYYYy.",
".......yyyyyo."];
T.second=function(s,f){var k=[1,1.1,1,.95,1.08,1,1,1][f];s.f(P([16,1,29,5.4,28,18,23,25.6,16,31,9,25.6,4,18,3,5.4]),"neonG",{b:1,s:0,l:0}).f(P([16,3.4,26.6,7,25.8,17.4,21.4,24,16,28.2,10.6,24,6.2,17.4,5.4,7]),"verde",{b:1,s:3,l:0}).f(P([16,3.4,16,28.2,10.6,24,6.2,17.4,5.4,7]),"verde",{b:2,s:0,l:0,on:1});
 cora(s,16,15,.8*k,"rosa",{s:2,l:1});s.p("#ffffff",11,11,12,10,5,7,6,6).g();if(f<3)s.p("#3dff7a",1,1,30,1,1,28,30,28);s.g(0)};
tt.second=[
"......i.......",
"..iiiivvviii..",
".iVVVVvvvvvni.",
".iVFFVvFEvvni.",
".iFFFFEEEEvni.",
".iFFEEEEEEvni.",
".iVFEEEEEevni.",
"..iVFEEEevni..",
"..iVVEEevvni..",
"...iVVevvni...",
"...iVVvvnni...",
"....iVvvni....",
".....iini.....",
"......i......."];
T.socio=function(s,f){var i,o=[0,0,1,1,1,0,0,0][f];s.f(R(5,11,2,19),"madera",{b:2,s:1,l:0}).f(R(25,11,2,19),"madera",{b:1,s:0,l:0}).g();
 s.f(R(4,20,24,10),"madera",{b:2,s:2,l:1}).r(4,20,24,2,RP.madera[4]).r(4,25,24,1,RP.madera[1]);s.g();
 [["naranja",7.6],["verde",12.4],["rojo",17],["amarillo",21.6]].forEach(function(q){s.f(E(q[1]+1,18.4,2.8,2.4),q[0],{b:2,s:1,l:1});s.g()});
 for(i=0;i<7;i++){var c=i%2?"hueso":"rosa";s.f(U(P([5+i*3.2,3,8.2+i*3.2,3,6.2+i*4,11,2+i*4,11]),E(4.2+i*4,11+(i%2?o*.6:0),2.1,2.6)),c,{b:c==="hueso"?3:2,s:0,l:1})}s.r(5,2,23,1,RP.rosa[4]);s.g();
 s.f(E(23.6,25,5.4),"oro",{b:2,s:2,l:1});s.m(22,22,[".zz","z..",".z.","..z","zz."]);s.g()};
tt.socio=[
"..EE55EE55EE..",
".EEE55EE55EEE.",
".EE555EE555EE.",
"EEE55EEEE55EEE",
"EEE55EEEE55EEE",
"eEe44eEEe44eEe",
".D..........d.",
".D.OO.vv.RR.d.",
"SSSSSSSSSSSSSS",
"DDDDDDDDDYYYDd",
"DDDDDDDDYzzyyd",
"DdddddddYzYyyd",
"DDDDDDDDYYzyyd",
".........yyy.."];
T.xp=function(s,f){var o=[0,0,-1,-1,-2,-1,0,0][f];s.f(P([12.4,3,18.6,8,20,20,12.4,30.6,4.8,20,5.6,8]),"cian",{b:2,s:0,l:0}).f(P([12.4,3,5.6,8,4.8,20,10,17,10,9.6]),"cian",{b:3,s:0,l:0,en:1}).f(P([12.4,3,10,9.6,15,9.6]),"cian",{b:4,s:0,l:0,en:1}).f(P([18.6,8,20,20,12.4,30.6,15,17.6,15,9.6]),"cian",{b:1,s:0,l:0,en:1}).f(P([4.8,20,10,17,12.4,30.6]),"cian",{b:2,s:0,l:0,en:1}).p("#ffffff",7,10,7,11,8,9);s.g();
 s.f(P([24,8+o,31,15.6+o,27,15.6+o,27,25+o,21,25+o,21,15.6+o,17,15.6+o]),"neonG",{b:2,s:2,l:1});s.g()};
tt.xp=[
"....C.........",
"...C5T........",
"..CC5TT.......",
".CC5CTTt......",
".C5CCTTt.i....",
".C5CCTTtiii...",
".CCCCTTiiiii..",
".CCCCTtiiiiii.",
".TCCTTt.iii...",
"..TCTt..iii...",
"..TTTt..iiv...",
"...Tt...ivv...",
"....t.........",
".............."];
T.chips=function(s,f){function pila(x,n,y0,r){for(var i=0;i<n;i++){var y=y0-i*3.4;s.f(U(E(x,y,r,2.6),R(x-r,y-3,r*2,3)),"oro",{b:1,s:0,l:0});for(var k=0;k<3;k++)s.r(x-r+2+k*4,y-1,1,1,RP.oro[2]);s.f(E(x,y-3,r,2.6),"oro",{b:3,s:1,l:1}).f(E(x,y-3,r-2.4,1.4),"oro",{b:2,s:0,l:0});s.g()}}
 pila(21.6,5,24,6.6);pila(9.6,3,25,6.6);pila(17.4,1,29.4,6.6);var y=[3,4,5,5,4,3,2,2][f];s.f(E(9.6,y+4,4.6,4.6),"oro",{b:3,s:2,l:1}).r(9,y+2,1,4,RP.oro[1]);s.g();chi(s,28,4,"#ffffff",f<4?1:0);s.g(0)};
tt.chips=[
"........YYYY..",
".......YzzYYy.",
".......yyyyyo.",
"..YYYY.yYYYyo.",
".YzYYyyyyyyyo.",
".YYYYyoyYYYyo.",
".yyyyyoyyyyyo.",
".yYYYyoyYYYyo.",
".yyyyyoyyyyyo.",
".yYYYyoyYYYyo.",
".yyyYYYYYyyoo.",
"..oYzzYYyyo...",
"...yyyyyyo....",
"....ooooo....."];
T.reroll=function(s,f){var a=f/8*TAU;s.f(U(arco(16,16,15.4,3,-2.7+0,-.5),P([22,6,31,4,29.4,13.6])),"neonC",{b:2,s:1,l:1});s.g();s.f(U(arco(16,16,15.4,3,.44,2.64),P([10,26,1,28,2.6,18.4])),"neonC",{b:2,s:1,l:1});s.g();
 var o=[0,0,-1,-2,-2,-1,0,0][f];s.f(P([16,6+o,25,10+o,25,20.6+o,16,25.4+o,7,20.6+o,7,10+o]),"hueso",{b:2,s:0,l:0}).f(P([16,6+o,25,10+o,16,14.4+o,7,10+o]),"hueso",{b:4,s:0,l:0,en:1}).f(P([25,10+o,25,20.6+o,16,25.4+o,16,14.4+o]),"hueso",{b:1,s:0,l:0,en:1});
 s.r(15,9+o,3,2,RP.rosa[2]).r(9,14+o,2,2,RP.rosa[2]).r(12,19+o,2,2,RP.rosa[2]).r(18,17+o,2,2,RP.rosa[1]).r(22,14+o,2,2,RP.rosa[1]).r(20,16+o,2,2,RP.rosa[1]);s.g()};
tt.reroll=[
"...IIIIII..I..",
"..II....II.II.",
".II......IIII.",
".I...55..IIII.",
"...555555.....",
"..55EE55553...",
"..4455555333..",
"..44455533E3..",
"I.4E444333E3..",
"II44444E3333.I",
"IIII44E333..II",
"IIII..433...I.",
".I.II......II.",
"....IIIIIII..."];
T.revive=function(s,f){var h=[0,-1,-2,-1,0,1,1,0][f],o=[0,0,-1,-1,-1,0,0,0][f];[[-1,11],[1,21]].forEach(function(q){var d=q[0],x=q[1];s.f(P([x,13+o,x+d*4,8+h,x+d*9.6,5+h,x+d*10.4,10+h,x+d*9,14+h,x+d*8.4,18,x+d*4,21,x,22+o]),"hueso",{b:3,s:0,l:0});s.ln(x+d*3,15+o,x+d*8,10+h,RP.hueso[1]).ln(x+d*3,18+o,x+d*7,14+h,RP.hueso[1]);s.g()});
 cora(s,16,18+o,1,"rosa",{s:3,l:1});s.p("#ffffff",10,13+o,11,12+o,9,14+o,12,12+o).g();s.f(D(E(16,4+o,6,2.2),E(16,4+o,3.8,.9)),"neonY",{b:2,s:0,l:1});s.g()};
tt.revive=[
".....AAAA.....",
"....A....A....",
"4....AAAA....4",
"54..FF..EE..43",
"554FFFFEEEE443",
"554F5FFEEEe433",
".54FFEEEEEe43.",
".44FFEEEEEe33.",
"..4.FEEEEe.3..",
".....EEEe.....",
"......Ee......",
"..............",
"..............",
".............."];

/* ---------- objetos: tianguis, tienda y premios de las cápsulas ---------- */
var O=G32.o={};
O.taco=B.reg;O.iman=B.mag;O.revive=T.revive;O.xp=T.xp;O.chips=T.chips;
O.horchata=function(s,f){var q=f%4;s.f(T3([20,12,1,22,3.6,1,27,2,1]),"rojo",{b:3,s:0,l:0}).p("#ffffff",21,8,21,9,22,5,25,2).g();
 var g=P([5,8,25,8,22.6,30.6,7.4,30.6]);s.f(g,"crema",{b:3,s:0,l:0});s.fn(g,function(x,y){return y<11.4?"#b8e6ff":x<8.4+(y-8)*.09?"#fffcf0":x>21.6-(y-8)*.08?RP.crema[2]:null});
 s.f(P([8,12,13,10.4,15,15,10,16.6]),"hueso",{b:4,s:1,l:0}).f(P([15.6,11,20.6,12.4,19,17,14.6,15.4]),"hueso",{b:4,s:1,l:0});s.p(RP.madera[2],10,20,14,22,18,19,12,26,17,27,20,23,9,24,15,18).p(RP.madera[1],11,20,15,22,18,20);
 s.r(5,8,20,1,"#ffffff").r(6,8+22,17,1,RP.crema[1]);s.g();s.f(C(7,4.6,14,12,1.3),"madera",{b:2,s:1,l:1});s.g();s.p("#ffffff",28,12-q%3,29,20-q%2,3,18-q%3).g(0)};
O.crucet=function(s,f){var o=f/8<.5?0:1;s.f(U(C(6,6,26,26,2),C(26,6,6,26,2)),"metal",{s:1,l:1});s.g();[[6,6],[26,26],[26,6],[6,26]].forEach(function(q,i){s.f(E(q[0],q[1],4,4),"metal",{b:2,s:2,l:1}).f(E(q[0],q[1],1.7),i%2?"#1a1830":"#07050e");s.g()});s.f(E(16,16,3.4),"rojo",{b:2,s:1,l:1,i:1});s.g();if(o)chi(s,10,9,"#ffffff",f===5?2:1);s.g(0)};
O.estampita=function(s,f){s.f(P([5,3,25,1.6,27.4,28.4,7,30.4]),"crema",{b:3,s:2,l:1});s.f(P([7.4,5,23,4,24.8,22.6,8.8,24]),"azul",{b:1,s:0,l:0,on:1,i:RP.oro[2]});
 s.f(P(est(16,14,10,8.4,5,f*.06)),"amarillo",{b:3,s:0,l:0,on:1});cora(s,16,13,.52,"rojo",{s:2,l:1});s.f(P([16,5.6,18,9,14,9]),"naranja",{b:3,s:0,l:0,on:1});s.r(10,26,13,1,RP.crema[1]).r(12,28,9,1,RP.crema[1]);s.g()};
O.billete=function(s,f){var g=function(p){return gi(16,16,-.2,p)},b1=P(g([-15,-8,15,-8,15,-3,13,0,15,3,15,8,-15,8,-15,3,-13,0,-15,-3]));s.f(b1,"rosa",{b:3,s:2,l:1}).f(P(g([-11,-5.6,6,-5.6,6,5.6,-11,5.6])),"crema",{b:4,s:1,l:0,on:1});
 var c=g([-6.4,0]);s.f(P(est(c[0],c[1],8,4.4,2.6,f*.1)),"naranja",{b:2,s:0,l:0}).f(E(c[0],c[1],2.2),"amarillo",{b:3,s:0,l:0});var d=g([-.6,-3,4.4,-3,-.6,0,4.4,0,-.6,3,3,3]);for(var i=0;i<12;i+=4)s.ln(d[i],d[i+1],d[i+2],d[i+3],RP.rosa[1]);
 for(i=0;i<6;i++){var h=g([8.4,-6.4+i*2.6]);s.p(RP.rosa[0],h[0],h[1])}var z=g([11,-1]);s.f(P(est(z[0],z[1],5,2.8,1.2)),"#ffe066");s.g()};
O.chicle=function(s,f){var o=[0,-1,-2,-3,-3,-2,-1,0][f];s.f(P([15,3+o,22,1+o,25,16,18,18]),"lima",{b:3,s:1,l:1}).ln(17,6+o,20,15,RP.lima[2]).ln(20,5+o,23,14,RP.lima[2]);s.g();
 s.f(P([3,11,24.6,6.6,29,24,7.6,28.6]),"verde",{b:2,s:2,l:1}).f(P([4.4,16,26,11.6,27.8,19.4,6.4,24]),"hueso",{b:3,s:1,l:0,on:1});s.f(P([11,14.6,17,13.2,20.4,16,18,20,12.4,21.4,9.6,18.4]),"neonG",{b:1,s:1,l:1,on:1}).ln(11,19,18,17,"#ffffff");s.g();s.p("#b0ffc8",28,8,29,9,3,30,4,31).g(0)};
O.escudo=function(s,f){s.f(P([16,1,29,5.4,28,18,23,25.6,16,31,9,25.6,4,18,3,5.4]),"metal",{b:3,s:2,l:1});s.f(P([16,4,26,7.4,25.2,17.4,21.2,23.6,16,27.8,10.8,23.6,6.8,17.4,6,7.4]),"azul",{b:2,s:0,l:0,on:1}).f(P([16,4,26,7.4,25.2,17.4,21.2,23.6,16,27.8]),"azul",{b:1,s:0,l:0,on:1});
 s.f(P(est(16,14.6,8,7,4)),"oro",{b:3,s:2,l:1,i:RP.azul[0]}).f(E(16,14.6,2.4),"neonC",{b:2,s:0,l:1});s.g();if(f>1&&f<5)chi(s,8,7,"#ffffff",f===3?2:1);s.g(0)};
O.cofre=function(s,f){cofre(s,16,29,13,f,"madera","oro")};
O.gift=function(s,f){var o=[0,-1,-2,-1,0,0,0,0][f];s.f(R(4,15,24,15),"rosa",{b:2,s:3,l:1}).f(R(13.6,15,5,15),"amarillo",{b:3,s:1,l:1});s.g();s.f(R(2,10+o,28,6),"rosa",{b:3,s:1,l:1}).f(R(13.4,10+o,5.4,6),"amarillo",{b:3,s:1,l:1});s.g();
 s.f(D(E(10.4,6.4+o,5.4,3.6),E(10.4,6.8+o,2.4,1.2)),"amarillo",{b:3,s:1,l:1}).f(D(E(21.6,6.4+o,5.4,3.6),E(21.6,6.8+o,2.4,1.2)),"amarillo",{b:3,s:1,l:1}).f(E(16,8+o,2.6,2.4),"amarillo",{b:2,s:1,l:1,i:1});s.g();chi(s,28,4,"#2cf5ff",f<4?1:0);s.g(0)};
O.ficha=function(s,f){var k=[1,.86,.5,.16,.5,.86,1,1][f],rx=13*k;s.f(E(17,17,rx+.6,13),"rosa",{b:1,s:0,l:0}).f(E(16-(1-k),16,rx,13),"rosa",{b:3,s:2,l:1});if(k>.3){s.fn(E(16,16,rx,13),function(x,y){var u=(x-16)/rx*13,v=y-16,d=Math.hypot(u,v),a=Math.atan2(v,u);return d>9.4&&Math.cos(a*8)>.35?"#fffcf0":d>8.4&&d<9.4?RP.rosa[1]:null});var p=est(16,16,5,7,3);for(var i=0;i<p.length;i+=2)p[i]=16+(p[i]-16)*k;s.f(P(p),"amarillo",{b:3,s:1,l:1,i:RP.rosa[0]})}s.g()};
O.titulo=function(s,f){var o=[0,0,0,1,1,1,0,0][f];s.f(P([1,16+o,7,14,7,25,1,27+o,4,21.4+o]),"morado",{b:1,s:1,l:1}).g();s.f(P([31,16+o,25,14,25,25,31,27+o,28,21.4+o]),"morado",{b:1,s:1,l:1}).g();s.f(P([5,12,16,9.6,27,12,27,22,16,19.6,5,22]),"morado",{b:3,s:2,l:1});s.f(P(est(16,14.6,5,4,1.8)),"#ffe066");s.r(8,16,4,1,RP.morado[4]).r(20,16,4,1,RP.morado[4]);s.g();s.f(P([10.4,8.4,9.4,2,13,5,16,1,19,5,22.6,2,21.6,8.4]),"oro",{b:3,s:1,l:1}).p(RP.rojo[2],13,7,19,7).p("#2cf5ff",16,6);s.g()};
O.estela=function(s,f){estela(s,f,["#ff4fd8","#2cf5ff","#ffe066"])};
function estela(s,f,c){for(var j=0;j<3;j++){var o=Math.sin(f/8*TAU+j)*1;s.f(P([22-j,9+j*2.6,23,14+j*2,2+j*3,29+o-(2-j)*5,1+j*2,27+o-(2-j)*5]),c[j%c.length])}s.g();s.f(P(est(22.6,9.6,5,9,4.2,-Math.PI/2+.2)),"amarillo",{b:3,s:2,l:1});s.p("#ffffff",21,6,20,7).g()}
function cofre(s,cx,by,w,f,ma,he,z){/* baúl: tapa curva con herrajes; f mueve la tapa */var op=[0,0,0,1,2,1,0,0][f],x0=cx-w,h1=Math.round(w*.72),h2=Math.round(w*.66),y1=by-h1,W2=w*2;
 s.f(R(x0,y1,W2,h1),ma,{b:2,s:2,l:0}).r(x0,y1+Math.round(h1/2),W2,1,RP[ma][1]);s.f(R(x0,y1,3,h1),he,{b:2,s:1,l:1}).f(R(cx+w-3,y1,3,h1),he,{b:2,s:1,l:1}).r(x0,by-1,W2,1,RP[he][1]);s.g();
 if(op){s.r(x0+1,y1-op-1,W2-2,op+1,"#fffac8").g()}
 var ty=y1-op-1;s.f(U(R(x0,ty-h2+3,W2,h2-3),R(x0+2,ty-h2,W2-4,h2)),ma,{b:3,s:2,l:1}).r(x0+3,ty-Math.round(h2/2),W2-6,1,RP[ma][2]);s.f(R(x0,ty-h2+2,3,h2-2),he,{b:3,s:1,l:1}).f(R(cx+w-3,ty-h2+2,3,h2-2),he,{b:2,s:1,l:1}).r(x0,ty-1,W2,1,RP[he][2]).r(x0+2,ty-h2,W2-4,1,RP[he][4]);s.g();
 s.f(R(cx-2.4,y1-op-1,5,5+op*.4),he,{b:4,s:1,l:0});s.p(INK,cx,y1+1,cx,y1+2);s.g()}
/* ---------- la calle: paquete, antena, frecuencias y eventos (para la Biblia) ---------- */
O.paquete=function(s,f){var k=f%4;s.ln(16,2,16,9,RP.metal[3]).ln(17,2,17,9,RP.metal[1]).f(E(16.5,2.6,1.7),"rojo",{b:k<2?3:1,s:1,l:0});s.g();s.f(P([4,13,16,8,28,13,28,25,16,30.6,4,25]),"madera",{b:2,s:0,l:0}).f(P([4,13,16,8,28,13,16,18]),"madera",{b:4,s:0,l:0,en:1}).f(P([28,13,28,25,16,30.6,16,18]),"madera",{b:1,s:0,l:0,en:1}).f(P([9.4,10.8,13,9.4,24.6,14.4,24.6,18,21.4,19.6,21.4,15.8]),"cian",{b:3,s:0,l:0,en:1}).f(P([6.4,17.4,12.4,20,12.4,25,6.4,22.4]),"crema",{b:3,s:0,l:0,en:1}).ln(8,20,11,21,RP.rojo[2]).ln(8,22,10,23,RP.crema[1]);s.g();
 if(k!==3)s.f(U(arco(16.5,3,6+k*1.6,1.3,-.7,.7),arco(16.5,3,6+k*1.6,1.3,Math.PI-.7,Math.PI+.7)),"#2cf5ff").g(0)};
O.antena=function(s,f){var k=f%4;s.ln(16,8,9,29,RP.metal[3]).ln(17,8,24,29,RP.metal[1]).ln(14,14,19,14,RP.metal[2]).ln(12,20,21,20,RP.metal[2]).ln(10,26,23,26,RP.metal[2]).ln(14,14,21,20,RP.metal[1]).ln(19,14,12,20,RP.metal[2]).ln(12,20,23,26,RP.metal[1]).ln(21,20,10,26,RP.metal[2]).f(R(7,28.4,19,2.2),"metal",{b:1,s:1,l:1});s.g();s.f(E(16.6,7,2.8),"neonP",{b:k<2?3:2,s:1,l:1});s.g();[5.4,8.8,12.2].forEach(function(r,i){if(i>k)return;s.f(U(arco(16.6,7,r+1.3,1.5,-.75,.75),arco(16.6,7,r+1.3,1.5,Math.PI-.75,Math.PI+.75)),i===k?"#ffa8ec":"#ff4fd8").g(0)})};
function radio(s,f,c){s.ln(22,8,28,1,RP.metal[3]).p(RP.rojo[2],28,1);s.g();s.f(U(R(3,9,26,18),R(4,8,24,20)),"negro",{b:3,s:2,l:1});s.f(E(10.6,18,5.6),"negro",{b:1,s:0,l:0}).f(E(10.6,18,4.4+(f%4===1?.5:0)),c,{on:1}).f(E(10.6,18,2),"negro",{b:2,s:1,l:1});s.f(R(18,12,9,5),"#0c0b1c").r(18,16,9,1,RP.negro[2]).r(19+[0,1,2,4,6,5,3,1][f],12,1,4,c).r(19,14,7,1,mix(c,INK,.5));s.f(E(20.4,22,2),"metal",{b:3,s:1,l:1}).f(E(25.4,22,2),"metal",{b:3,s:1,l:1});s.g();s.f(U(R(5,27,4,2.4),R(23,27,4,2.4)),"negro",{b:1,s:0,l:0}).g()}
O.foco=function(s,f){var on=f===1||f===4;s.f(U(E(16,12.4,9.4),P([10,18,22,18,20,23,12,23])),on?"amarillo":"hueso",{b:on?4:1,s:3,l:2});if(!on)s.p("#ffffff",10,9,11,8,12,7,9,11);s.ln(13,14,14,18,on?"#e2661e":"#48567a").ln(14,14,16,12,on?"#e2661e":"#48567a").ln(16,12,18,14,on?"#e2661e":"#48567a").ln(18,14,18,18,on?"#e2661e":"#48567a");s.g();s.f(R(12,23,8,5),"metal",{b:2,s:1,l:1}).r(12,25,8,1,RP.metal[1]).f(R(14,28,4,2),"metal",{b:0,s:0,l:0});s.g();if(on)s.p("#ffe066",3,4,4,5,28,4,27,5,2,13,3,13,29,13,30,13).g(0);else s.p("#ff3d4d",26,22,27,23,28,24,28,22,26,24).g(0)};
O.meteoro=function(s,f){var a=[0,1,2,1,0,-1,1,0][f];s.f(P([30.6,1,27,9,26-a,14,20,20,9,10,16,5,21+a,4]),"rojo",{b:2,s:0,l:0}).f(P([27,4,24,10,21,17,11,11,17,7]),"naranja",{b:3,s:0,l:0}).f(P([23,8,20,14,14,11,18,9]),"#ffe066");s.g();s.f(P([4,14,9,10,16,10.6,20.6,15,21,21,17.6,26.6,11,28.6,5,25,2.6,19.6]),"morado",{b:1,s:3,l:2}).f(E(9,17,2.4),RP.morado[0]).f(E(15,22,2),RP.morado[0]).p(RP.morado[2],8,19,9,19,14,24,15,24).p(RP.naranja[3],17,12,18,13,19,14);s.g()};
O.sismo=function(s,f){var d=[0,1,-1,1,0,-1,1,0][f];s.f(R(5+d,6,9,14),"rosa",{b:2,s:2,l:1}).r(7+d,8,2,3,"#ffe066").r(11+d,8,2,3,RP.rosa[0]).r(7+d,13,2,3,RP.rosa[0]).r(11+d,13,2,3,"#ffe066");s.g();s.f(R(18-d,2,9,18),"cian",{b:2,s:2,l:1}).r(20-d,4,2,3,RP.cian[0]).r(24-d,4,2,3,"#ffe066").r(20-d,9,2,3,"#ffe066").r(24-d,9,2,3,RP.cian[0]).r(20-d,14,2,3,"#ffe066");s.g();s.f(R(1,20,30,10),"barro",{b:2,s:2,l:1}).f(P([14,20,18,20,15.4,23.4,18.6,25.6,15,30,13,30,15.4,26,12.6,23.6]),INK,{on:1}).ln(18,25,23,27,RP.barro[0]).ln(13,24,8,26,RP.barro[0]);s.g();s.p("#ffffff",2,10,1,12,2,14,30,8,31,10,30,12).g(0)};
O.elote=function(s,f){s.f(C(12,22,6.4,29,1.4),"madera",{b:3,s:1,l:1});s.g();s.f(T3([23,6.4,3.4,18,13.6,5.4,13,20.4,4.6]),"amarillo",{b:2,s:2,l:1});s.fn(T3([23,6.4,3.4,18,13.6,5.4,13,20.4,4.6]),function(x,y){var u=Math.floor((x+y)/2.4),v=Math.floor((x-y)/2.4);return(((x+y)/2.4)%1<.24||((x-y+60)/2.4)%1<.24)?RP.amarillo[1]:null});s.f(P([19,3,25,3,27,8,24,12,21,10,18.6,13,15.6,11]),"crema",{b:4,s:1,l:0,on:1});s.p(RP.rojo[2],20,6,22,8,24,6,18,10,23,10,21,4);s.g();s.f(P([7.6,15.6,12.6,17,14.4,24.6,9.4,25.4]),"verde",{b:2,s:1,l:1}).f(P([19.6,20.4,17,25,11,26,14,20.6]),"verde",{b:3,s:1,l:1});s.g();chi(s,28,14,"#ffe066",f<4?1:0);s.g(0)};
O.eclipse=function(s,f){s.f(P(est(16,16,12,15.4,10.4,f*.033)),"naranja",{b:2,s:0,l:0}).f(P(est(16,16,12,13,10.4,f*.033+.13)),"amarillo",{b:3,s:0,l:0});s.g();s.f(E(16,16,9.6),"negro",{b:1,s:0,l:0}).f(D(E(16,16,9.6),E(17,17,9.4)),"morado",{b:3,s:0,l:0}).p(RP.negro[2],12,13,13,13,18,19,19,19,18,18,20,12,14,21);s.g();chi(s,9,9,"#ffffff",f%4<2?2:1);s.g(0)};
O.pinata=function(s,f){var a=[0,.05,.1,.05,0,-.05,-.1,-.05][f],CO=["rosa","amarillo","cian","naranja","verde","morado","rojo"],i;s.ln(16,0,16,6,RP.crema[3]).g();for(i=0;i<7;i++){var t=-Math.PI/2+.45+a+i*TAU/7,x=16+Math.cos(t)*14,y=17+Math.sin(t)*13;s.f(P([16+Math.cos(t-.5)*7,17+Math.sin(t-.5)*7,x,y,16+Math.cos(t+.5)*7,17+Math.sin(t+.5)*7]),CO[i],{b:2,s:1,l:1});s.g();s.p(RP[CO[(i+2)%7]][3],x,y).p("#ffffff",x+(Math.cos(t)>0?1:-1),y+1)}s.f(E(16,17,7.4),"rosa",{b:2,s:0,l:0});s.fn(E(16,17,7.4),function(x,y){var v=Math.floor((y-9.4)/2.5),r=RP[["rosa","amarillo","cian","rosa","naranja","verde"][v%6]];return((Math.floor(x)+v)%3===0&&(y-9.4)%2.5>1.5)?r[1]:x<13?r[3]:x>20?r[1]:r[2]});s.g()};
O.estampida=function(s,f){var h=f%4;[[5,27,3],[11,28.6,2.4],[27,28,3]].forEach(function(q,i){s.f(E(q[0],q[1]-(h+i)%3*.5,q[2],q[2]*.8),"crema",{b:3,s:1,l:1});s.g()});function bi(x,y,k,r,z){y+=((f+z)%4<2)?0:-1;s.ln(x-2,y-k,x-4,y-k-3,RP[r][1]).ln(x+2,y-k,x+4,y-k-3,RP[r][1]);s.f(E(x,y,k*1.15,k),r,{b:2,s:2,l:1}).f(E(x-k*.42,y-k*.1,k*.36),"#ffffff").f(E(x+k*.42,y-k*.1,k*.36),"#ffffff").p(INK,x-k*.4,y,x+k*.4,y).r(x-2,y+k*.5,4,1,INK);s.g()}bi(9,11,5,"morado",1);bi(23,10,5,"verde",3);bi(16,20,7,"rojo",0)};
N.icoEv=function(n){var q={"Apagón":["o","foco"],"Hora feliz":["o","chips"],"Estampida":["o","estampida"],"Meteoritos":["o","meteoro"],"Sismo":["o","sismo"],"Cohetones":["w","petardo"],"Tormenta eléctrica":["e","rayo"],"El elotero":["o","elote"],"Serenata":["e","maraca"],"Eclipse":["o","eclipse"],"Piñata gigante":["o","pinata"]}[n];return q?N.icoUI({k:q[0],id:q[1]},64):null};
N.icoFreq=function(id,c){var k="r_"+id;if(!O[k])O[k]=function(s,f){radio(s,f,c)};return N.icoUI({k:"o",id:k},64)};
/* ---------- fusiones: las dos armas sobre el estallido de su efecto ---------- */
var EFE={chain:function(s,f){s.f(P(est(16,16,7,15.4,8,f*.07)),"neonC",{b:1,s:0,l:0}).f(P(est(16,16,7,12.6,7,f*.07+.2)),"neonC",{b:2,s:0,l:0});s.g()},
 boom:function(s,f){s.f(P(est(16,16,10,15.4-(f%2),10,f*.04)),"rojo",{b:2,s:0,l:0}).f(P(est(16,16,10,13-(f%2)*.6,9,f*.04+.1)),"naranja",{b:3,s:0,l:0}).f(P(est(16,16,10,10,7.4)),"amarillo",{b:3,s:0,l:0});s.g()},
 burn:function(s,f){flamas(s,16,17,11.4,9,f,5)},
 stun:function(s,f){s.f(E(16,16,14.6,14.6),"neonP",{b:1,s:0,l:0}).f(E(16,16,12.6,12.6),"morado",{b:1,s:0,l:0});s.esp(16,16,12,2,f/8*TAU,f/8*TAU+8,"#ff4fd8");s.g()}};
function fusion(id,f){var p=id.split("+"),fx="chain";try{fx=N.fusInfo(p[0],p[1]).fx}catch(e){}var s=new Lz(32,32);EFE[fx](s,f);var c=s.cv(),g=c.getContext("2d"),o=[0,0,0,-1,-1,-1,0,0][f];g.drawImage(N.icon("w",p[1]),16,16-o);g.drawImage(N.icon("w",p[0]),0,o+1);return c}
var FXI={};["chain","boom","burn","stun"].forEach(function(k){FXI[k]=1});
var FX32=G32.fx={chain:function(s,f){EFE.chain(s,f);ray(s,[19,4,9,17,14.6,17,11,28,23,13.6,17,13.6,21.4,4],"amarillo")},
 boom:function(s,f){EFE.boom(s,f);s.f(P(est(16,16,8,6.4,4.4)),"#ffffff").g(0)},
 burn:function(s,f){[["rojo",1],["naranja",.74],["amarillo",.46]].forEach(function(q){var k=q[1],a=[0,.6,1,.6,0,-.6,-1,-.6][f];s.f(P([16+a,30-28*k,22+a*.4,30-19*k,24,30-20*k,16+10*k,30-7*k,16+5*k,30,16-5*k,30,16-10*k,30-7*k,16-8*k,30-15*k,16-5*k,30-12*k,16-4*k+a*.5,30-20*k]),q[0],{b:q[0]==="amarillo"?4:3,s:1,l:0})});s.g()},
 stun:function(s,f){s.f(D(E(16,18,14,7),E(16,18,11.4,4.8)),"neonP",{b:2,s:1,l:1});s.g();for(var k=0;k<3;k++){var a=f/8*TAU/3+k*TAU/3,x=16+Math.cos(a)*12.6,y=17+Math.sin(a)*5.6,r=4.6+Math.sin(a)*1;s.f(P(est(x,y,5,r,r*.45)),"amarillo",{b:3,s:1,l:1});s.g()}}};
/* ================= CONSTRUCCIÓN ================= */
var C16={},C32={},CV={},OLD=N.icon,F8=8;
function pinta(k,id,f){if(k==="f")return fusion(id,f);var F=G32[k]&&G32[k][id];if(!F)return null;var s=new Lz(32,32);F(s,f||0);return s.cv()}
/* destello que cruza en diagonal: aclara lo que no es tinta */
function brillo(c,b){var g=c.getContext("2d"),d=g.getImageData(0,0,32,32),q=d.data,m=-4+b*9;for(var y=0;y<32;y++)for(var x=0;x<32;x++){var u=x+y*.55-m;if(u<0||u>=6||u>=4&&u<5)continue;var i=(y*32+x)*4;if(!q[i+3]||q[i]+q[i+1]+q[i+2]<110)continue;for(var k=0;k<3;k++)q[i+k]+=(255-q[i+k])*.5}g.putImageData(d,0,0);return c}
N.iconG=function(k,id){var q=k+id;var c=C32[q];if(c)return c;c=pinta(k,id,0);if(!c){var m=N.icon(k,id);c=document.createElement("canvas");c.width=c.height=32;var g=c.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(m,0,0,32,32)}return C32[q]=c};
N.icon=function(k,id){var q=k+id,c=C16[q];if(c)return c;if(k==="f"){var p=id.split("+");c=document.createElement("canvas");c.width=c.height=16;var g=c.getContext("2d");g.drawImage(N.icon("w",p[0]),0,0);var fx="chain";try{fx=N.fusInfo(p[0],p[1]).fx}catch(e){}var z=new Lz(8,8);z.m(1,1,{chain:["..II.",".II..","IIII.","..II.",".II.."],boom:["O.O.O",".OzO.","OzzzO",".OzO.","O.O.O"],burn:["..O..",".OO.O","OOzOO","OzzzO",".OzO."],stun:["..P..","..P..","PPFPP",".PPP.",".P.P."]}[fx]);z.g();g.drawImage(z.cv(),8,8);return C16[q]=c}
 var M=G16[k]&&G16[k][id];if(!M)return C16[q]=OLD(k==="e"||k==="p"&&!N.PASS[id]?"w":k,id);var s=new Lz(16,16);s.m(1,1,M);s.g();return C16[q]=s.cv()};
/* cuadro animado: 8 dibujos en bucle y, de vez en cuando, un destello que lo cruza */
function cuadro(k,id,t){var n=Math.floor(t*9),h=0,i;for(i=0;i<id.length;i++)h+=id.charCodeAt(i)*7;n+=h%31;var f=(n%F8+F8)%F8,b=n%32-8;if(b<0||b>5)b=-1;var q=k+id+"|"+f+(b<0?"":"b"+b),c=CV[q];if(c)return c;c=pinta(k,id,f);if(!c)return N.iconG(k,id);if(b>=0)brillo(c,b);return CV[q]=c}
N.iconF=cuadro;
function recV(id,t){var K=RB[id],F=N.REC.cuadros(K[Math.floor(t/2.4)%K.length]);return F[Math.floor(t*8)%F.length]}
N.iconV=function(k,id,cv,t){var c;if(k==="rec"){c=recV(id,t);if(cv._ic===c)return;cv._ic=c;var z=cv.getContext("2d");z.clearRect(0,0,32,32);z.drawImage(c,Math.round((32-c.width)/2),Math.round((32-c.height)/2));return}c=cuadro(k,id,t);if(cv._ic===c)return;cv._ic=c;var g=cv.getContext("2d");g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);g.drawImage(c,0,0,cv.width,cv.height)};
/* ================= ÍCONOS VIVOS EN LOS MENÚS ================= */
var VIV=[],TK=null;
function quieto(){var o=N.S&&N.S.opts;return document.hidden||o&&o.rm||N.GFX&&N.GFX.q===0}
function late(){var t=performance.now()/1000,q=quieto(),i,v;for(i=VIV.length-1;i>=0;i--){v=VIV[i];if(!v.c.isConnected){if(v.on||t-v.t>4)VIV.splice(i,1);continue}v.on=1;if(!q)N.iconV(v.k,v.id,v.c,t+v.d)}if(!VIV.length){clearInterval(TK);TK=null}}
N.icoVivo=function(c,k,id){VIV.push({c:c,k:k,id:id,t:performance.now()/1000,d:VIV.length*.37%3,on:0});if(!TK)TK=setInterval(late,110);return c};
/* lo que piden las tarjetas, la tienda y la pausa: c={k,id} (también "evo", "fus" {a,b}, "heal" y "chips") */
N.icoDe=function(c){return c.k==="heal"?["p","reg"]:c.k==="chips"?["t","chips"]:c.k==="evo"?["e",c.id]:c.k==="fus"?["f",c.a+"+"+c.b]:[c.k,c.id]};
N.icoW=function(w){return w.fb?{k:"fus",a:w.id,b:w.fb.id}:{k:w.ev?"e":"w",id:w.id}};
function lienzo(n,m){var cv=document.createElement("canvas");cv.className="ic icx";cv.width=cv.height=n;cv.style.width=cv.style.height=n*m+"px";cv.setAttribute("aria-hidden","true");return cv}
/* tam en px de pantalla; con fino=1 usa el dibujo de 32 aunque sea chico */
N.icoUI=function(c,tam,fino){var q=N.icoDe(c),n=tam&&tam<44&&!fino&&(q[0]==="f"||q[0]==="w"||q[0]==="p"||G16[q[0]]&&G16[q[0]][q[1]])?16:32,cv=lienzo(n,tam?Math.max(1,Math.round(tam/n)):2);cv.getContext("2d").drawImage(n===32?N.iconG(q[0],q[1]):N.icon(q[0],q[1]),0,0);if(n===32)N.icoVivo(cv,q[0],q[1]);return cv};
/* premio del pase → dibujo */
N.icoPase=function(r){var o={chips:["t","chips"],trail:["o","estela"],title:["o","titulo"],fichas:["o","ficha"],ficha:["o","ficha"],boost:["o",r[1]],skin:["o","gift"]}[r[0]];return o?N.icoUI({k:o[0],id:o[1]},64):null};
/* objeto de la calle para la Biblia, con sus cuadros en movimiento */
var RB={gem:["g0","g1","g2"],chip:["c0"],heart:["heart"],magnet:["magnet"],bomb:["bomb"],chest:["chest"],semaforo:["semaforo"],cafe:["cafe"]};
N.icoRec=function(k){var K=RB[k],E0={paquete:["o","paquete"],antena:["o","antena"],tianguis:["t","socio"],racha:["fx","burn"],loteria:["o","billete"]}[k];if(E0)return N.icoUI({k:E0[0],id:E0[1]},64);if(!K)return null;var cv=lienzo(32,2);N.icoVivo(cv,"rec",k);N.iconV("rec",k,cv,0);return cv};
/* ================= RECOGIBLES EN LA PARTIDA =================
   Cuadros horneados por tipo (al primer uso) y como máximo 3 drawImage por objeto: marca en el piso, objeto y chispa. */
var FR={},GR=[3.7,4.7,5.9,7.2];
function hornea(w,h,n,fn){var L=[],i;for(i=0;i<n;i++){var s=new Lz(w,h);fn(s,i);var c=s.cv();c.ax=w>>1;c.ay=h;L.push(c)}return L}
/* cristal de ocho caras que gira: cada cara toma su tono según hacia dónde mira */
function gema(n){var r=GR[n],w=Math.ceil(r)*2+3,h=Math.ceil(r*1.3)*2+3,cx=w/2,cy=h/2,C5=[RP.cian,RP.verde,RP.rosa,RP.rosa][n],V5=RP[["neonC","neonG","neonP","neonP"][n]];
 return hornea(w,h,6,function(s,f){var a=f/6*Math.PI/2+.12,k,top=cy-r*1.3,bot=cy+r*1.3,ey=cy-r*.18;
  for(k=0;k<4;k++){var p=a+k*Math.PI/2,q=p+Math.PI/2,m=p+Math.PI/4;if(Math.sin(m)<.02)continue;var x1=cx+Math.cos(p)*r,x2=cx+Math.cos(q)*r,lx=Math.cos(m),y1=ey+Math.sin(p)*r*.16,y2=ey+Math.sin(q)*r*.16;
   s.f(P([cx,top,x1,y1,x2,y2]),lx<-.25?V5[3]:lx<.45?V5[2]:C5[2]).f(P([cx,bot,x1,y1,x2,y2]),lx<-.25?V5[2]:lx<.45?C5[2]:C5[1])}
  if(f<2)s.p("#ffffff",cx-r*.35,cy-r*.6);if(n>1)s.p("#ffffff",cx-r*.35,cy-r*.45);if(n>2)s.p("#ffffff",cx-r*.35,cy-r*.75,cx-r*.35+1,cy-r*.6);s.g()})}
var HAZ={
 g0:function(){return gema(0)},g1:function(){return gema(1)},g2:function(){return gema(2)},g3:function(){return gema(3)},
 /* chip: moneda dorada con circuito, gira */
 c0:function(){return hornea(11,12,8,function(s,f){var k=[1,.86,.5,.14,.5,.86,1,1][f],r=4.2;if(k<.2){s.f(R(4.4,1.6,2.4,8.6),"oro",{b:2,s:0,l:0}).r(5,2,1,7,RP.oro[4]);return s.g()}s.f(E(5.5,5.8,r*k+.2,r),"oro",{b:3,s:1,l:1});if(k>.8)s.r(5,3,1,5,RP.oro[1]).r(4,4,3,3,RP.oro[1]).r(5,5,1,1,"#ffffff");else s.r(5,4,1,3,RP.oro[1]);s.g();if(f===7)s.p("#ffffff",3,3).g(0)})},
 c1:function(){return hornea(13,14,8,function(s,f){var k=[1,.86,.5,.14,.5,.86,1,1][f],r=5.3;if(k<.2){s.f(R(5.4,1.4,2.4,10.6),"oro",{b:2,s:0,l:0}).r(6,2,1,9,RP.oro[4]);return s.g()}s.f(E(6.5,6.6,r*k+.2,r),"oro",{b:3,s:2,l:1});if(k>.8)s.f(E(6.5,6.6,3*k,3),"oro",{b:1,s:0,l:0}).f(E(6.5,6.6,1.8*k,1.8),"neonC",{b:2,s:0,l:1});else s.r(6,4,1,5,RP.cian[3]);s.g();if(f===7)s.p("#ffffff",3,3,4,2).g(0)})},
 heart:function(){var S=[".RR...rr.","R5Rr.rrrq","RRrrrrrrq","Rrrrrrrrq",".rrrrrrq.","..rrrrq..","...rrq...","....q...."],M=["..RR...rr..",".R5Rr.rrrr.","R5RRrrrrrrq","RRRrrrrrrrq","RRrrrrrrrrq",".rrrrrrrrq.","..rrrrrrq..","...rrrrq...","....rrq....",".....q....."],G=["..RRR...rrr..",".R55Rr.rrrrr.","R55RRrrrrrrrq","R5RRrrrrrrrrq","RRRrrrrrrrrrq","RRrrrrrrrrrqq",".rrrrrrrrrrq.","..rrrrrrrrq..","...rrrrrrq...","....rrrrq....",".....rrq.....","......q......"];
  return hornea(15,15,8,function(s,f){var q=[M,G,M,S,M,G,M,M][f];s.m((15-q[0].length)/2,q===G?1:q===M?2:3,q);s.g()})},
 magnet:function(){return hornea(17,19,6,function(s,f){var u=D(U(R(2.4,6,12.2,4),E(8.5,10.4,6.1,6.2)),U(R(6.2,0,4.6,10.4),E(8.5,10.4,2.3,2.6)));s.f(u,"rojo",{s:2,l:1});s.fn(X(u,R(8.5,0,9,20)),function(x,y){return!u.t(x+1.4,y+1.4)?RP.azul[1]:x<12&&y<11?RP.azul[3]:RP.azul[2]},1);s.f(R(2.4,3,3.8,3.6),"hueso",{b:3,s:1,l:0}).f(R(10.8,3,3.8,3.6),"hueso",{b:3,s:1,l:0});s.g();var z=f%3;if(f<5)s.p(z===1?"#ffffff":"#2cf5ff",7,z===0?4:2,8,z===1?4:2,9,z===2?4:2);s.p("#2cf5ff",4-(f%2),1,13+(f%2),1).g(0)})},
 bomb:function(){return hornea(17,20,6,function(s,f){s.f(E(8,12.6,6,5.9),"negro",{b:2,s:2,l:1}).f(X(E(8,12.6,6,5.9),R(0,12,20,2.6)),f===2||f===3?"#ff8a8a":RP.rojo[2],{on:1}).p("#ffffff",5,9,6,8).p(RP.negro[4],4,10);s.f(R(6.4,5.4,4,2.6),"metal",{b:2,s:1,l:0});s.g();s.f(T3([9.6,5.4,.7,11,3.4,.7,13,3.4,.7]),"madera",{b:3,s:0,l:0}).g();s.f(P(est(13.4,3,4,[2.8,2.2,3,2][f%4],1.2,f*.5)),"naranja",{b:3,s:0,l:0}).p("#ffffff",13,2,13,3);s.g()})},
 chest:function(){return hornea(23,24,8,function(s,f){var d=[0,0,0,1,-1,1,0,0][f];cofre(s,11+d,22,8,[0,0,0,3,4,3,0,0][f],"madera","oro")})},
 chestG:function(){return hornea(27,28,8,function(s,f){var d=[0,0,0,1,-1,1,0,0][f];cofre(s,13+d,26,10,[0,0,0,3,4,3,0,0][f],"morado","oro");s.f(E(13+d,10,1.9),"neonC",{b:2,s:0,l:1}).g()})},
 semaforo:function(){return hornea(15,26,4,function(s,f){var on=f<2;s.f(R(6.4,17,2.4,7),"metal",{b:2,s:1,l:1}).f(R(4,22.4,7,2),"metal",{b:1,s:1,l:1});s.g();s.f(R(2.4,2,10,16),"negro",{b:2,s:2,l:1});s.f(E(7.5,5.6,2.5),on?"rojo":RP.rojo[1],{b:3,s:1,l:1}).f(E(7.5,10.4,1.7),RP.amarillo[1]).f(E(7.5,14.6,1.7),RP.verde[1]);if(on)s.p("#ffffff",6,4,7,4);s.g();if(on)s.p("#ff8a8a",0,5,14,5,1,2,13,2).g(0)})},
 cafe:function(){return hornea(19,21,6,function(s,f){s.f(D(E(14,13.6,3.4,3),E(14,13.6,1.5,1.2)),"barro",{b:2,s:1,l:0});s.g();s.f(P([3,9.4,14,9.4,14.6,13,12,18.6,5,18.6,2.4,13]),"barro",{b:2,s:2,l:1});s.f(E(8.5,9.6,5.6,1.8),"barro",{b:3,s:0,l:0}).f(E(8.5,9.8,4.4,1.1),"#3a1810").p("#ffffff",4,13,6,14,8,13,10,14,12,13).p("#5ceaf4",5,16,7,16,9,16,11,16);s.g();var a=[0,1,1,0,-1,-1][f],b2=[1,0,-1,-1,0,1][f];s.p("#ecebf2",6+a,6,6-a,5,7+b2,4,10+b2,6,10-b2,4,11+a,3,10-a,2).g(0)})},
 churu:function(){return hornea(13,20,8,function(s,f){s.f(R(3,3,7,15),"naranja",{b:2,s:2,l:1}).f(R(2,1.4,9,3),"naranja",{b:3,s:1,l:1}).f(R(2,16,9,2.4),"naranja",{b:1,s:0,l:0}).p(RP.naranja[1],3,2,5,2,7,2,9,2,3,17,5,17,7,17,9,17);s.f(R(3,6,7,7),"crema",{b:4,s:1,l:0}).m(4,8,["PP.E","kPPE","PP.E"]);s.g();if(f<4)s.p("#ffffff",4,5+f*3,5,4+f*3).g(0)})},
 croqueta:function(){return hornea(15,12,4,function(s,f){s.f(U(E(6.4,6,4.4,3.4),P([9,6,13.4,2.4,12.6,6,13.4,9.6])),"madera",{b:2,s:2,l:1}).p(INK,4,5).p(RP.madera[4],6,4,7,3).p(RP.madera[1],7,7,8,6);s.g();if(f===1)s.p("#ffffff",3,2,2,3).g(0)})},
 papa:function(){return hornea(19,24,8,function(s,f){[[3.4,4],[13,5],[5.8,1.8],[10.6,2.4],[8.2,3.4]].forEach(function(q){s.f(R(q[0],q[1],2.6,10),"neonY",{b:2,s:1,l:1});s.g(RP.oro[0])});for(var i=0;i<s.c.length;i++)if(s.c[i])s.q[i]=s.n;s.g();s.f(D(P([2,9,17,9,15,22,4,22]),E(9.5,7.6,5.4,3.4)),"oro",{b:2,s:2,l:1}).f(P(est(9.5,16,5,3.6,1.6)),"#fffcf0",{on:1,i:RP.oro[0]});s.g()})},
 /* caja de cartón con alguien adentro */
 caja:function(){return hornea(23,25,8,function(s,f){var o=[0,0,2,4,4,2,0,0][f];if(o){s.f(P([7,12-o,8,8-o,10.4,10-o,13.6,10-o,16,8-o,17,12-o]),"negro",{b:1,s:0,l:0});if(o>3)s.p("#ffe066",9,9,10,9,13,9,14,9);s.g()}
  s.f(P([3,11,1.4,7.4,7,7.6,9,11]),"madera",{b:3,s:1,l:1}).g();s.f(P([20,11,21.6,7.4,16,7.6,14,11]),"madera",{b:2,s:1,l:1}).g();s.f(R(3,11,17,12),"madera",{b:3,s:2,l:1}).r(10,11,3,3,RP.crema[3]).m(9,14,[".kkk.","kk.kk","...kk","..kk.",".....","..kk."]);s.g()})}};
var LZ0={magnet:["#3a7bff",20,.14],bomb:["#ff3d4d",18,.15],chest:["#ffb84a",22,.13],semaforo:["#ff3d4d",20,.16],cafe:["#ff8a1f",18,.13],papa:["#ffb84a",22,.14],churu:["#ff9f3e",16,.12],croqueta:["#c98a4c",12,.1],caja:["#ffb84a",20,.12],heart:["#ff4f7a",12,.12]};
/* marca del piso: sombra con aro de rayitas que da vueltas (premios) o sombra sola (gemas y chips) */
function piso(w,col){var k="p"+w+(col||"");return FR[k]||(FR[k]=hornea(w*2+5,w+5,col?4:1,function(){}).map(function(c,f){var g=c.getContext("2d"),cx=c.width/2,cy=c.height/2,x,y;for(y=0;y<c.height;y++)for(x=0;x<c.width;x++){var u=(x+.5-cx)/w,v=(y+.5-cy)/(w*.46),d=Math.hypot(u,v);if(d<=(col?.78:1)){g.fillStyle="rgba(7,5,14,.42)";g.fillRect(x,y,1,1)}else if(col&&Math.abs(d-1.06)<.16){var a=(Math.atan2(v,u)/TAU*6+f/4+6)%1;if(a<.62){g.fillStyle=a<.2?"#ffffff":col;g.fillRect(x,y,1,1)}}}return c}))}
function chispas(){return FR.chis||(FR.chis=hornea(7,7,4,function(s,f){var c="#ffffff";if(f===0||f===3)s.p(c,3,3);else if(f===1)s.p(c,3,3,2,3,4,3,3,2,3,4);else s.p(c,3,1,3,2,3,4,3,5,1,3,2,3,4,3,5,3).p("#fff36b",3,3);s.g(0)}))}
function cuadros(k){return FR[k]||(FR[k]=HAZ[k]())}
N.REC={LZ:LZ0,cuadros:cuadros,HAZ:HAZ,
 pinta:function(g,k,x,y,t,q){var v=q&&q.v||1,key=k,fr,w=9,cps=9,esp=LZ0[k]&&k!=="heart";
  if(k==="gem"){key=v>=40?"g3":v>=25?"g2":v>=5?"g1":"g0";w=v>=25?6:v>=5?5:4;cps=7}else if(k==="chip"){key=v>=2?"c1":"c0";w=v>=2?5:4;cps=10}else if(k==="chest"){key=v>=3?"chestG":"chest";w=v>=3?13:11;cps=8}else if(k==="heart"){w=5;cps=8}else if(!esp)return false;else if(k==="papa"||k==="caja")w=10;
  var F=cuadros(key),d=Math.abs(Math.floor(x*7+(q?q.y:0)*3)),n=Math.floor(t*cps)+d%17,lo=N.GFX&&N.GFX.q<1;
  /* el cofre descansa y luego tiembla */if(k==="chest"){n=n%22;fr=n<8?n:0}else fr=n%F.length;
  var X0=Math.round(x),Y0=Math.round(y),fly=q&&q.fly,py=q?Math.round(q.y):Y0,c=F[fr];
  /* brinco al caer */if(q&&!fly&&q.t<.36)Y0-=Math.round(Math.sin(q.t/.36*Math.PI)*9);
  if(!lo&&!fly&&(esp||!(N.R&&N.R.G&&N.R.G.length>150))){var S0=esp?piso(w,LZ0[k][0]):piso(w),p0=S0[esp?Math.floor(t*6)%4:0];g.drawImage(p0,X0-(p0.width>>1),py-(p0.height>>1)+1)}
  g.drawImage(c,X0-c.ax,Y0-c.ay+(esp?0:1));
  if(esp&&!lo){var z=(t*.9+d*.13)%1.2;if(z<.45){var h2=Math.floor((t*.9+d*.13)/1.2),ch=chispas()[Math.min(3,Math.floor(z*9))];g.drawImage(ch,X0-3+((h2*37+d)%w)-(w>>1),Y0-c.ay+3+((h2*23+d)%9))}}
  return true}};
/* ================= ÍCONOS 20×20 DEL MENÚ PRINCIPAL ================= */
var M20={
rosca:function(s){s.f(D(E(10,12,8.6,6.8),E(10,11.4,3,2)),"madera",{b:3,s:2,l:1});s.f(P([2,9,5,8,6,11,2.6,12.4]),"rojo",{b:3,s:1,l:0,on:1}).f(P([14.4,8,18,9.4,17.6,12.6,14,11]),"verde",{b:3,s:1,l:0,on:1}).f(P([5.4,14.6,8,15,7.6,18.6,4.4,17.4]),"verde",{b:3,s:1,l:0,on:1}).f(P([11.6,15,14.4,14.2,15.6,17.4,12,18.6]),"rojo",{b:3,s:1,l:0,on:1});s.g();s.f(P([5.6,7.4,5,1.6,8,4,10,.8,12,4,15,1.6,14.4,7.4]),"amarillo",{b:3,s:1,l:1}).p("#ff3d5a",9,5,10,5).p("#2cf5ff",7,6,12,6);s.g()},
regalo:function(s){s.f(R(3,9,14,9.6),"rosa",{b:2,s:2,l:1}).f(R(8.6,9,3,9.6),"amarillo",{b:3,s:1,l:0});s.g();s.f(R(1.8,5.8,16.4,3.8),"rosa",{b:3,s:1,l:1}).f(R(8.4,5.8,3.4,3.8),"amarillo",{b:4,s:1,l:0});s.g();s.f(D(E(6.4,3.6,3.4,2.6),E(6.4,3.8,1.3,1)),"amarillo",{b:3,s:1,l:1}).f(D(E(13.6,3.6,3.4,2.6),E(13.6,3.8,1.3,1)),"amarillo",{b:3,s:1,l:1}).f(E(10,5,1.7),"amarillo",{b:4,s:1,l:0});s.g()},
cartel:function(s){s.f(gz(10,10.4,.07,[-7,-8.4,7,-8.4,7,8.4,-7,8.4]),"crema",{b:3,s:1,l:0});s.f(gz(10.2,5.6,.07,[-5.6,-2.6,5.6,-2.6,5.6,2,-5.6,2]),"rojo",{b:2,s:1,l:1,on:1}).f(P(est(9.8,12.6,5,4.4,2,-1.5)),"amarillo",{b:3,s:1,l:1,on:1,i:RP.naranja[0]});s.g();s.p("#2cf5ff",5,2,16,3).p("#ffffff",5,1)},
casa:function(s){s.f(R(3,8,14,10.6),"rosa",{b:1,s:2,l:1}).f(R(8,11.4,4.4,7.2),"madera",{b:2,s:1,l:1}).f(R(4.4,10.4,2.6,3),"#ffe066").f(R(13.4,10.4,2.6,3),"#2cf5ff");s.g();s.f(P([10,1.4,19,8.2,17.4,9.8,2.6,9.8,1,8.2]),"morado",{b:3,s:2,l:1}).f(P([10,4,12.4,6.6,10,8.6,7.6,6.6]),"amarillo",{b:3,s:1,l:1,on:1,i:RP.morado[0]});s.g()},
mas:function(s){[[3,3,"cian"],[11,3,"rosa"],[3,11,"amarillo"],[11,11,"verde"]].forEach(function(q){s.f(R(q[0],q[1],6,6),q[2],{b:2,s:1,l:1});s.g()})},
nube:function(s){s.f(U(E(7,11,5,4.4),U(E(12.4,9.4,5,5),R(3.4,11,14,4.4))),"hueso",{b:3,s:2,l:1});s.g()},
foto:function(s){s.f(R(1.6,5,17,12),"metal",{b:2,s:1,l:1}).f(R(6,3,7,3),"metal",{b:1,s:0,l:1});s.g();s.f(E(10,11,4.4),"cian",{b:2,s:1,l:1}).p("#ffffff",8,9)},
aviso:function(s){s.f(P([3,7,12,3,12,16,3,12]),"amarillo",{b:2,s:1,l:1}).f(R(12,2,3,15),"rojo",{b:2,s:1,l:1}).f(P([5,12,8,13,9,18,6,18]),"naranja",{b:2,s:1,l:0});s.g()},
instala:function(s){s.f(R(5,1.6,10,17),"azul",{b:1,s:1,l:1});s.g();s.r(6,4,8,11,"#0c1430").r(9,5,2,5,"#3dff7a").r(7,9,6,1,"#3dff7a").r(8,10,4,1,"#3dff7a").r(9,11,2,1,"#3dff7a").r(9,16,2,1,"#ffffff")},
play:function(s){s.f(P([4,2.4,17.6,10,4,17.6]),"cian",{b:2,s:0,l:0}).f(P([4,2.4,17.6,10,7.6,10,6,5.6]),"cian",{b:3,s:0,l:0,en:1}).f(P([4,17.6,17.6,10,7.6,10,6,14.4]),"cian",{b:1,s:0,l:0,en:1}).f(P([4,2.4,6.4,6,6.4,14,4,17.6]),"cian",{b:4,s:0,l:0,en:1});s.g()},
cal:function(s){s.f(R(2,4,16,14),"crema",{b:3,s:2,l:0}).f(R(2,4,16,5),"rojo",{b:2,s:1,l:1});s.g();s.f(R(5,1.4,2.4,5),"metal",{b:3,s:1,l:0}).g();s.f(R(12.6,1.4,2.4,5),"metal",{b:3,s:1,l:0}).g();s.f(P([10,9,13,12.6,13,15.6,11.4,17,8.6,17,7,15.4,7.6,12.4,9,13]),"naranja",{b:2,s:0,l:0}).f(P([10,12.6,11.6,15,10.6,17,9.4,17,8.6,15]),"#ffe066").p(RP.crema[2],4,11,5,11,4,14,5,14,15,11,16,11,15,14)},
amigos:function(s){s.f(P([8,19,9,13.4,17,13.4,19,19]),"rosa",{b:2,s:1,l:1}).g();s.f(E(13.6,8.6,4,4.4),"piel",{b:1,s:1,l:1}).f(P([9,8.6,9.6,4.4,13,2.6,17,4,18.4,9,16.6,6.6,12,6.4]),"morado",{b:2,s:1,l:1});s.p(INK,13,9,16,9).g();s.f(P([1,19,2,14.4,10,14.4,12,19]),"azul",{b:2,s:1,l:1}).g();s.f(E(6.6,9.6,4.2,4.6),"piel",{b:3,s:1,l:0}).f(P([2,9.6,2.6,5.4,6,3.4,10,4.4,11.4,9,9.4,7.4,5,7.6]),"cian",{b:2,s:1,l:1});s.p(INK,5,10,8,10).p(RP.piel[1],6,12,7,12);s.g()},
heroe:function(s){s.f(P([4,7,6.4,2.8,10,1.4,13.6,2.8,16,7,15.6,13,12.6,18,7.4,18,4.4,13]),"cian",{b:2,s:2,l:1}).f(P([9,1.4,11,1.4,11.6,7,10,9.4,8.4,7]),"neonP",{b:2,s:1,l:0,on:1});s.f(P([4.6,7.6,8.6,8.6,8.6,11,5.6,11.4]),"hueso",{b:4,s:0,l:0,i:INK}).f(P([15.4,7.6,11.4,8.6,11.4,11,14.4,11.4]),"hueso",{b:4,s:0,l:0,i:INK}).p(INK,7,9,7,10,12,9,12,10);s.f(R(7.4,14,5.2,2),"rojo",{b:1,s:0,l:0,on:1,i:INK});s.g()},
taller:function(s){var i;for(i=0;i<8;i++){var a=i/8*TAU+.2;s.f(E(12.4+Math.cos(a)*5.6,12.6+Math.sin(a)*5.4,1.5),"metal",{b:1,s:0,l:0})}s.f(E(12.4,12.6,5.4),"metal",{b:2,s:2,l:1}).f(E(12.4,12.6,2),INK);s.g();s.f(D(U(E(6.4,5.6,4.2),C(6.4,5.6,14,17,1.7)),P([5.4,5.4,8,4,5.4,-1.6,1.4,.8])),"naranja",{b:2,s:1,l:1});s.g()},
tienda:function(s){s.f(R(3,8,14,10.6),"morado",{b:1,s:0,l:0}).f(R(4,11,5,7.6),"madera",{b:2,s:1,l:1}).f(R(11,11,5,4),"amarillo",{b:3,s:1,l:0}).p(RP.oro[3],8,15);s.g();for(var i=0;i<4;i++)s.f(U(P([2.6+i*3.8,2,6.4+i*3.8,2,5.6+i*4,7.6,1.4+i*4.2,7.6]),E(3.6+i*4.2,8,2.1,2)),i%2?"hueso":"rosa",{b:i%2?3:2,s:0,l:1});s.g()},
pase:function(s){s.f(D(gz(10,10,-.2,[-8.6,-5,8.6,-5,8.6,5,-8.6,5]),U(E(1.4,11.8,1.7),E(18.6,8.2,1.7))),"morado",{b:3,s:2,l:1});s.f(P(est(8.6,10.2,5,4.2,1.9,-1.8)),"amarillo",{b:3,s:1,l:1,on:1,i:RP.morado[0]}).p(RP.morado[0],14,6,14,8,14,10,15,12);s.g()},
gacha:function(s){s.f(E(10,10,8.4),"cian",{b:3,s:3,l:1}).f(X(E(10,10,8.4),P([0,0,20,0,20,7.4,0,12.6])),"rosa",{b:3,s:0,l:1}).ln(2,12,17,8,RP.rosa[1]);s.f(P(est(10.4,10,5,5,2.3,-1.4)),"amarillo",{b:3,s:1,l:1,on:1,i:RP.rosa[0]}).p("#ffffff",4,6,5,5,4,7,6,4);s.g()},
codice:function(s){s.f(P([3,3,16.4,2,17,17.4,4,18.6]),"crema",{b:3,s:1,l:0}).g();s.f(P([2,2.4,15,1.4,15.6,16,3,17]),"morado",{b:2,s:2,l:1}).ln(4,3,4,15,RP.morado[0]);s.f(E(10,9.6,2.8,3.4),"neonG",{b:2,s:1,l:1}).ln(10,7,10,12,RP.verde[1]).p("#3dff7a",6,7,6,10,6,12,13,6,13,9,13,12).p(INK,9,6,11,6);s.g()},
objetos:function(s){s.f(D(E(10,4.4,3.6,3),E(10,4.6,1.8,1.6)),"rojo",{b:1,s:0,l:1}).g();s.f(U(R(3.4,6,13,12),E(10,8,6.6,4.6)),"verde",{b:2,s:2,l:1}).f(R(3.4,9.6,13,1.4),RP.verde[0]);s.f(R(5.4,12,9,5),"verde",{b:3,s:1,l:1,i:1}).f(R(8.8,9,2.6,3.6),"oro",{b:3,s:1,l:1,i:RP.verde[0]});s.g()},
loteria:function(s){s.f(gz(7,10,-.24,[-5,-7,5,-7,5,7,-5,7]),"naranja",{b:2,s:1,l:1}).g();s.f(gz(12.4,10.4,.16,[-5.4,-7.4,5.4,-7.4,5.4,7.4,-5.4,7.4]),"rojo",{b:2,s:1,l:1}).f(gz(12.4,10.4,.16,[-4,-6,4,-6,4,6,-4,6]),"crema",{b:3,s:0,l:0,on:1});s.f(P(est(12.4,10.2,8,3.8,2.2)),"#e2661e",{on:1}).f(E(12.4,10.2,1.9),"#ffd350",{on:1});s.g()},
logros:function(s){s.f(D(E(10,6,8.4,3.8),E(10,6,6.8,2.4)),"oro",{b:2,s:1,l:1}).g();s.f(P([4.4,2,15.6,2,14.6,8.4,11.4,11.6,8.6,11.6,5.4,8.4]),"oro",{b:2,s:2,l:1}).p("#ffffff",6,4,6,5);s.f(P(est(10,6.4,5,2.8,1.2)),"#fff3b4",{on:1});s.g();s.f(R(8.6,11.6,3,3),"oro",{b:1,s:0,l:0}).f(R(5.4,14.6,9.4,3.6),"morado",{b:2,s:1,l:1});s.g()},
club:function(s){s.f(P([3,11,10,11,11.4,18.4,1.6,18.4]),"morado",{b:2,s:2,l:1}).f(R(4,8.6,5,2.6),"metal",{b:3,s:1,l:1});s.g();s.f(P([6.6,10.6,8.4,5.6,12.4,2.6,17.6,1.4,17.4,5.4,14,9.4,9.4,11]),"rosa",{b:3,s:1,l:1}).ln(7,10,16,3,"#ffffff").p(RP.rosa[1],13,8,14,6);s.g()},
opc:function(s){for(var i=0;i<8;i++){var a=i/8*TAU;s.f(C(10,10,10+Math.cos(a)*7.4,10+Math.sin(a)*7.4,1.5),"metal",{b:a>.1&&a<3?1:3,s:0,l:0})}s.f(E(10,10,6.2),"metal",{b:2,s:2,l:1}).f(E(10,10,3.4),"metal",{b:1,s:0,l:0}).f(E(10.4,10.4,2.4),INK);s.g()},
cred:function(s){cora(s,10,8.4,.92,"rojo",{s:2,l:1});s.p("#ffffff",5,5,4,6,6,5).g()},
dev:function(s){s.f(R(8,14,4,3),"metal",{b:1,s:0,l:0}).f(R(5,16.4,10,2),"metal",{b:2,s:1,l:1});s.g();s.f(R(1.6,2.4,17,12),"metal",{b:2,s:1,l:1}).r(3,4,14,9,"#0c1430").r(4,5,4,1,"#3dff7a").r(6,7,6,1,"#2cf5ff").r(6,9,4,1,"#ff4fd8").r(4,11,3,1,"#3dff7a").r(8,11,1,1,"#ffffff");s.g()}};
function gz(cx,cy,a,p){return P(gi(cx,cy,a,p))}
N.icoM=function(k){var c=C16["m"+k];if(c)return c;var F=M20[k];if(!F)return null;var s=new Lz(20,20);F(s);if(s.n===1)s.g();return C16["m"+k]=s.cv()};
/* ================= PREMIOS DE LAS CÁPSULAS (48×48) ================= */
function busto(id,sk,w,h){var c=N.heroF(id,"idle",0,sk||0),W=c.width,H=c.height,d=c.getContext("2d").getImageData(0,0,W,H).data,x0=W,x1=0,y0=H,x,y;for(y=0;y<H;y++)for(x=0;x<W;x++)if(d[(y*W+x)*4+3]>40){if(y<y0)y0=y;if(y<y0+h){if(x<x0)x0=x;if(x>x1)x1=x}}return[c,Math.round((x0+x1+1)/2-w/2),y0,w,h]}
var MAPB={escudo:"escudo",revive:"revive",iman:"iman",cofre:"cofre",xp:"xp"};
if(N.GACHA&&N.GACHA.itemArt){var viejoArte=N.GACHA.itemArt;N.GACHA.itemArt=function(p){p=p||{};try{var s=new Lz(48,48),c,g,ra={e:["morado","neonP"],l:["oro","amarillo"],r:["azul","cian"]}[p.r];
 if(ra&&!{hero:1,stamp:1,skin:1,gskin:1}[p.k]){s.f(P(est(24,24,p.r==="r"?8:12,23,p.r==="r"?16:17)),ra[0],{b:p.r==="l"?2:1,s:0,l:0}).f(P(est(24,24,p.r==="r"?8:12,19,13.6,-Math.PI/2+.26)),ra[1],{b:p.r==="l"?3:1,s:0,l:0});s.g()}
 function pon(im){c=s.cv();g=c.getContext("2d");g.drawImage(im,Math.round((48-im.width)/2),Math.round((48-im.height)/2));return c}
 function heroe(id,sk,col,sello){s.f(U(R(5,4,38,40),R(4,5,40,38)),col,{b:2,s:2,l:1}).f(R(7,7,34,34),"morado",{b:0,s:0,l:0}).f(P([7,30,41,18,41,41,7,41]),"morado",{b:1,s:0,l:0});s.g();c=s.cv();g=c.getContext("2d");var b0=busto(id,sk,34,33);g.drawImage(b0[0],b0[1],b0[2],34,33,7,8,34,33);if(sello)g.drawImage(sello,29,29);return c}
 function sel(ch,col){var z=new Lz(18,18);z.f(P(est(9,9,10,8.4,6.8)),col,{b:2,s:1,l:1});z.m(6,5,ch==="+"?["..5..","..5..","55555","..5..","..5.."]:["555..","...5.","..5..",".....","..5.."].map(function(r){return r}));z.g();return z.cv()}
 if(p.k==="skin"||p.k==="gskin"){var hid=p.k==="skin"?p.pick[0]:N.S.sel,k=p.k==="skin"?p.pick[1]:N.X.galIdx();return heroe(hid,k,"neonP")}
 if(p.k==="hero")return heroe(p.id,0,"oro");
 if(p.k==="stamp"){var own=N.S.owned[p.id];return heroe(p.id,0,own?"oro":"metal",sel(own?"+":"?",own?"verde":"morado"))}
 if(p.k==="chips")return pon(N.iconG("t","chips"));
 if(p.k==="fichas")return pon(N.iconG("o","ficha"));
 if(p.k==="title")return pon(N.iconG("o","titulo"));
 if(p.k==="trail"){var tr=(N.TRAILS||[]).filter(function(q){return q.id===p.id})[0],z=new Lz(32,32);estela(z,0,(tr&&tr.c&&tr.c.length?tr.c:["#ff4fd8","#2cf5ff","#ffe066"]).map(function(h){return/^#[0-9a-f]{6}$/i.test(h)?h:"#ff4fd8"}));return pon(z.cv())}
 if(p.k==="gold"&&N.LOT)return pon(N.LOT.face(p.id));
 if(p.k==="upg"){var q2=TAL[p.id]||["t","crit"];c=pon(N.iconG(q2[0],q2[1]));return c}
 if(p.k==="boost")return pon(N.iconG("o",MAPB[p.id]||"gift"));
 }catch(e){}return viejoArte.apply(this,arguments)}}
/* mejoras del taller → dibujo */
var TAL=N.ICOTAL={dmg:["p","dmg"],hp:["p","hp"],spd:["p","spd"],mag:["p","mag"],area:["p","area"],reg:["p","reg"],arm:["p","arm"],crit:["t","crit"],haste:["t","haste"],dodge:["t","dodge"],luck:["t","luck"],ban:["t","ban"],amt:["t","amt"],second:["t","second"],socio:["t","socio"],xp:["t","xp"],chips:["t","chips"],reroll:["t","reroll"],revive:["t","revive"]};
/* ================= LOTERÍA: dibujos 22×26 repintados sobre la carta ya horneada ================= */
var LOTE={
dama:function(s){s.f(C(6.6,13,3.6,17,1.3),"piel",{b:2,s:1,l:0}).g();s.f(P([8,12.6,14,12.6,19.6,24.6,2.4,24.6]),"rojo",{b:2,s:2,l:1}).ln(9,16,6,23,RP.rojo[1]).ln(12,16,13,23,RP.rojo[1]).f(P([4,20.6,17.8,20.6,18.4,22,3.4,22]),"crema",{b:3,s:1,l:0,on:1}).f(P([2.8,23.4,19.4,23.4,19.8,25,2.4,25]),"crema",{b:3,s:1,l:0,on:1});s.g();
 s.f(P([8,9.6,14,9.6,13.2,14,8.8,14]),"rojo",{b:2,s:1,l:1}).f(P([9,9,13,9,11,11.6]),"piel",{b:2,s:0,l:0});s.g();s.f(C(14.4,11,16.4,14.4,1.2),"piel",{b:2,s:1,l:0}).g();s.f(P([15,15,14.6,10.6,17.6,9.6,20.4,11,20.6,14,17.6,15.6]),"cian",{b:3,s:1,l:1}).ln(16,14,16,11,RP.cian[1]).ln(17,14,18,11,RP.cian[1]);s.g();
 s.f(E(11,6,4.6,4.4),"negro",{b:2,s:1,l:1}).f(E(11,1.8,2.3,1.6),"negro",{b:2,s:1,l:1}).f(E(11,6.8,2.7,3),"piel",{b:3,s:1,l:0}).f(P([8,5.4,10.6,3.6,14,5.4,12,4.8]),"negro",{b:2,s:0,l:0}).p(INK,10,7,12,7).p(RP.rojo[2],11,9).f(E(14.6,3.6,1.6),"neonP",{b:2,s:1,l:1});s.g()},
sirena:function(s){s.f(E(6,23.4,5,2),"negro",{b:3,s:1,l:1}).f(R(14,23,7,1.6),"azul",{b:3,s:0,l:0});s.g();s.f(P([7,1.6,12,1.4,14,4.6,14.4,11,15,16,11,17,5.6,14,5,8]),"rojo",{b:2,s:2,l:1}).g();
 s.f(P([16,12,20.6,8.4,20.6,12,18.6,14,20.8,16,16.4,16]),"cian",{b:3,s:1,l:1}).g();s.f(T3([9,15,2.8,8,20,3.2,13,22,2.4,16.6,18.6,1.6,17,14.6,1]),"verde",{b:2,s:2,l:1}).p(RP.verde[4],8,18,7,20,10,20,9,22,12,21,14,21).p(RP.verde[0],9,18,8,21,11,22);s.g();
 s.f(P([7,8.6,12,8.6,11.6,15,7,15]),"piel",{b:3,s:1,l:0}).p(RP.rosa[2],7,11,8,11,10,11,11,11,8,12,11,12).f(C(12,9.6,14.6,13,1),"piel",{b:2,s:0,l:0});s.g();s.f(E(9.6,5.8,2.8,3.2),"piel",{b:3,s:1,l:0}).f(P([6,6,7,2.4,11,2,13,5,10,4]),"rojo",{b:2,s:0,l:1}).p(INK,9,6,11,6).p(RP.rojo[2],10,8);s.g()},
valiente:function(s){s.f(P([1,25,3,19,8,17,14,17,19,19,21,25]),"piel",{b:2,s:2,l:1}).f(P([9,17,13,17,11,20]),"piel",{b:1,s:0,l:0});s.g();s.f(P([4,4,7.4,1.4,14.6,1.4,18,4,18.4,11,15,17.4,7,17.4,3.6,11]),"rojo",{b:2,s:2,l:1}).f(P([9.4,1,12.6,1,13.4,6.6,11,9,8.6,6.6]),"oro",{b:3,s:1,l:1,on:1});
 s.f(P([4.6,7,9.6,8.6,9.6,11.4,5.6,11.6]),"crema",{b:4,s:0,l:0,on:1,i:INK}).f(P([17.4,7,12.4,8.6,12.4,11.4,16.4,11.6]),"crema",{b:4,s:0,l:0,on:1,i:INK}).r(8,9,1,2,INK).r(13,9,1,2,INK).f(R(8,13,6,2.4),"piel",{b:3,s:0,l:0,on:1,i:INK}).r(9,14,4,1,RP.rojo[1]);s.p("#ffd350",4,13,5,14,16,14,17,13);s.g()},
muerte:function(s){s.ln(18,3,16,24,RP.madera[2]).ln(19,3,17,24,RP.madera[1]);s.g();s.f(P([20,4.6,18,1.4,11,1,4.6,4.4,2.6,8.6,8,5.6,14,4.6]),"metal",{b:3,s:1,l:1});s.g();s.f(P([10,3.6,15.4,6.6,16,13,18.6,25,2,25,4,13,5,6.6]),"negro",{b:2,s:2,l:1}).f(E(10,9.6,4.2,4.4),INK,{on:1});s.g(0);
 s.f(E(10,9.6,3.8,3.4),"hueso",{b:3,s:1,l:0}).f(R(8,11.6,4.4,2.6),"hueso",{b:3,s:1,l:0}).r(7,9,2,2,INK).r(11,9,2,2,INK).p(INK,10,11,9,13,11,13).p("#ff4fd8",8,10,12,10);s.g(0);s.f(E(16,15,1.7,1.5),"hueso",{b:3,s:1,l:1});s.g();s.ln(8,17,7,24,RP.negro[1]).ln(12,18,13,24,RP.negro[1]).g(0)},
luna:function(s){s.f(D(E(10.6,13,9.4,10.4),E(16.4,11.4,7.6,8.4)),"amarillo",{b:2,s:2,l:2}).f(P([9,12.6,11.4,14.4,9,15.6]),"amarillo",{b:2,s:0,l:1});s.ln(4,11,7,12,RP.amarillo[0]).ln(6,18,9,17,RP.rojo[2]).p(RP.naranja[3],4,15,5,15);s.g();s.p(RP.azul[1],17,3,17,4,17,5,17,6,17,7,15,5,16,5,18,5,19,5,19,13,18,13,20,13,19,12,19,14,14,11).g(0)},
corazon:function(s){s.ln(2,22,8,16,RP.madera[2]).ln(3,22,9,16,RP.madera[3]).f(P([.6,19.4,3,18.6,4.6,21,4,23.6,1.4,24.4]),"cian",{b:3,s:1,l:1});s.g();cora(s,10.8,11.4,1,"rojo",{s:3,l:1});s.p("#ffffff",4,7,5,6,6,6).ln(9,14,12,11,RP.rojo[0]);s.g();s.ln(13,9,18,4,RP.madera[3]).f(P([20.6,1.4,20.4,6,15.8,2]),"metal",{b:3,s:1,l:1});s.g();s.f(E(12,22.6,1.2,1.7),"rojo",{b:2,s:0,l:1}).g()},
estrella:function(s){facetas(s,11,13.6,10.2,4.5,0,"amarillo");s.f(P(est(11,13.6,5,3.6,1.7)),"#fffac8",{en:1});s.g();s.p(RP.naranja[2],3,4,3,5,3,6,2,5,4,5,19,4,19,5,19,6,18,5,20,5,11,23,11,24,10,24,12,24).g(0)},
alacran:function(s){var c="naranja";[[-1,1],[1,1]].forEach(function(d){d=d[0];for(var i=0;i<3;i++)s.ln(11+d*3,13+i*2,11+d*7,11+i*3,RP.naranja[1]).ln(11+d*7,11+i*3,11+d*8,13+i*3,RP.naranja[1]);s.g();s.f(T3([11+d*2,18,1,11+d*5.4,20,1.2,11+d*6.4,21.4,1]),c,{b:2,s:0,l:0}).f(D(E(11+d*6.4,22.4,2.6,2.3),P([11+d*6.4-1,22.4,11+d*6.4+1,22.4,11+d*6.4,26])),c,{b:2,s:1,l:1});s.g()});
 [[12.4,8.6,2.3],[14.6,6,2.1],[14.2,3.4,1.9],[11.6,2.4,1.7]].forEach(function(q){s.f(E(q[0],q[1],q[2]),c,{b:2,s:1,l:1});s.g(RP.naranja[0])});s.f(P([10.6,1,10.6,4,6.6,4.8]),"rojo",{b:2,s:0,l:1});s.g();s.f(P([8,10,14,10,15,14,14,19.4,11,21,8,19.4,7,14]),c,{b:2,s:2,l:1}).ln(8,12,13,12,RP.naranja[1]).ln(8,15,14,15,RP.naranja[1]).ln(8,17,13,17,RP.naranja[1]).p(INK,9,19,12,19);s.g()},
campana:function(s){s.f(R(1.4,2,19,3),"madera",{b:2,s:1,l:1});s.g();s.f(E(11,22.4,2),"oro",{b:1,s:1,l:1});s.g();s.f(P([9,5,13,5,15.6,8.4,16.4,15,19.4,20.6,2.6,20.6,5.6,15,6.4,8.4]),"oro",{b:2,s:0,l:0});s.fn(P([9,5,13,5,15.6,8.4,16.4,15,19.4,20.6,2.6,20.6,5.6,15,6.4,8.4]),function(x,y){var w=y<8.4?3.6:y<15?5:5+(y-15)*.6,u=(x-11)/w;return u<-.62?RP.oro[3]:u<-.34?RP.oro[4]:u>.44?RP.oro[1]:null});s.f(R(3,18.4,16,1),RP.oro[0],{on:1}).f(R(5,14,12,1),RP.oro[1],{on:1});s.g();s.p("#e2661e",1,9,0,11,2,13,20,9,21,11,19,13).g(0)},
sol:function(s){s.f(P(est(11,13,12,10.6,6.8)),"naranja",{b:2,s:1,l:1}).f(P(est(11,13,12,8.4,6.4,-Math.PI/2+Math.PI/12)),"rojo",{b:3,s:0,l:0});s.g();s.f(E(11,13,6.4),"amarillo",{b:3,s:2,l:1}).p(INK,8,12,9,12,13,12,14,12).p(RP.amarillo[1],11,13,11,14,8,10,9,10,13,10,14,10).p(RP.naranja[2],7,14,15,14).r(9,16,5,1,RP.rojo[1]).p(RP.rojo[1],8,15,14,15);s.g()},
diablito:function(s){s.f(T3([13,20,1,18,20,1,19,16,.9]),"rojo",{b:2,s:0,l:0}).f(P([19,12.6,21.4,16,17,16]),"rojo",{b:2,s:0,l:1});s.g();s.ln(3,3,3,24,RP.oro[1]).ln(4,3,4,24,RP.oro[3]).f(U(R(.8,1.6,1.6,5),R(3,1,1.6,5),R(5.4,1.6,1.6,5),R(.8,5,6.2,1.7)),"oro",{b:3,s:1,l:0});s.g();
 s.f(U(R(7,20,3,5),R(12,20,3,5)),"rojo",{b:1,s:1,l:1}).f(R(6.4,23.4,3.6,1.6),"negro",{b:2,s:0,l:0}).f(R(11.8,23.4,3.6,1.6),"negro",{b:2,s:0,l:0});s.g();s.f(P([7,13,15,13,15.6,21,6.4,21]),"rojo",{b:2,s:2,l:1}).f(C(7,14.4,4.4,15.6,1.3),"rojo",{b:3,s:0,l:0});s.g();
 s.f(P([6.6,6,5.6,1,9,3.6]),"oro",{b:3,s:1,l:1}).f(P([15.4,6,16.4,1,13,3.6]),"oro",{b:3,s:1,l:1});s.g();s.f(E(11,8.4,5.4,5),"rojo",{b:3,s:2,l:0}).p("#ffe066",9,8,8,7,13,8,14,7).p(INK,9,7,13,7).r(8,11,6,1,"#ffffff").p(INK,7,10,14,10,10,11,12,11).f(P([10,13,12.4,13,11.2,16]),INK);s.g()},
paraguas:function(s){s.ln(11,3,11,22,RP.madera[2]).ln(12,3,12,22,RP.madera[1]).f(D(E(8.6,21.8,3.8,3),U(E(8.6,21.4,2,1.6),R(4,17,9,4.6))),"madera",{b:2,s:1,l:0});s.g();var c=X(E(11.4,12.6,9.8,9.4),R(0,0,22,12.6));
 s.fn(U(c,U(E(4.6,12.6,2.9,1.4),E(11.4,12.6,2.9,1.4),E(18.2,12.6,2.9,1.4))),function(x,y){var u=(x-11.4)/9.8,k=Math.sqrt(Math.max(.06,1-Math.pow((y-12.6)/9.4,2))),v=Math.floor((u/k+1)*2.5);return(v%2?RP.crema:RP.rojo)[x>15.6?(v%2?2:1):x<6?3:v%2?3:2]});s.f(R(10.6,1.4,2,2.4),"oro",{b:3,s:0,l:0});s.g();[[3,17],[18,16],[5,22],[17,22]].forEach(function(q){s.f(E(q[0],q[1],1,1.7),"cian",{b:2,s:0,l:1});s.g()})}};
if(N.LOT&&N.LOT.CARDS)(function(){var L=N.LOT,ids=L.CARDS.map(function(c){return c.id}).filter(function(i){return LOTE[i]});
 function repinta(id){try{var c=L.face(id),D0=L.CARDS.filter(function(q){return q.id===id})[0],g=c.getContext("2d"),x;g.fillStyle="#f4ead0";g.fillRect(3,9,24,21);g.fillRect(13,8,14,1);g.fillStyle="#e8dcbc";g.fillRect(3,30,24,6);g.fillStyle="#f4ead0";for(x=3;x<27;x+=2)g.fillRect(x,30,1,1);var s=new Lz(22,26);LOTE[id](s);if(s.n===1)s.g();g.drawImage(s.cv(),4,9)}catch(e){}}
 N.icoLot=function(){while(ids.length)repinta(ids.shift())};
 function poco(){if(!ids.length)return;repinta(ids.shift());setTimeout(poco,40)}setTimeout(poco,700)})();
/* acomodo en los menús: siempre en múltiplos enteros */
(function(){var st=document.createElement("style");st.textContent="canvas.icx{image-rendering:pixelated;flex:none}#ov .lvl .card{grid-template-columns:64px 1fr!important}.obj canvas.icx{background:none!important;border:0!important}.shi:has(>canvas.icx){grid-template-columns:64px 1fr!important}.tgc canvas.icx{align-self:center}.pt canvas.icx{display:block;margin:2px auto}";document.head.appendChild(st)})();
N.ICO={Lz:Lz,E:E,P:P,R:R,C:C,U:U,D:D,X:X,RP:RP,G32:G32,G16:G16,T3:T3,A:A,arco:arco,pinta:pinta};
})(N);
