/* NEONIA · Arte y animación de enemigos
   - Cada bug tiene su ciclo propio de 6 cuadros dibujados, su aviso de ataque (3 cuadros: arranque + 2 que laten) y,
     si embiste, brinca o rueda, su ciclo de ataque. Todo se dibuja una vez y queda en caché: en partida es un drawImage por bug.
   - Nada se rota ni se escala: el aplastar y estirar está dibujado, así que no hay píxeles de otro tamaño.
   - Muertes por familia (papel, vidrio, gelatina, máquina, fantasma, masa, barro, plumas, confeti y puf): 6 cuadros en caché, con tope.
   - No cambia vida, daño, velocidad ni choque. Lo que guarda en cada bug empieza con "_", así que no viaja por la red. */
(function(N){"use strict";
if(!N||typeof EN==="undefined"||typeof PX==="undefined"||!EN.E||!N.enF||!N.EST)return;
var E=EN.E,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,TAU=Math.PI*2,K="#1b1230",W="#fffffe",HOT="#ff3d4d",YL="#fff36b";
var AE=N.AE={on:1,gen:0,skip:0,vivos:0},RT={},SQ={},FAM={},IN=0,ESP=0;/* ESP: el bug mira a la izquierda y trae texto; se dibuja en espejo para que al voltearlo se lea bien */
/* ---------- ayudas de dibujo ---------- */
var FX={fx:1,nocast:1,nol:1};
function bx(s,x,y,w,h,c){s.rect(x,y,w,h,c,null,FX)}
/* ojo: blanco (o encendido) de w×h con pupila; se lee a 1x porque es un bloque limpio */
function ojo(s,x,y,w,h,px,py,pw,ph,c){bx(s,x,y,w,h,c||W);bx(s,x+px,y+py,pw,ph,K)}
/* paso: medio ciclo en el piso (de adelante hacia atrás) y medio en el aire */
/* medio cuadro: FQ=.5 dibuja la pose intermedia exacta (no estira ni mezcla imágenes) */
var FQ=0;function LT(a,f){f=((f%6)+6)%6;var p=a[f];if(!FQ)return p;var q=a[(f+1)%a.length];return mzq(p,q)}
function mzq(p,q){if(typeof p==="number"&&typeof q==="number")return p+(q-p)*FQ;if(p&&q&&p.length!=null&&typeof p!=="string"&&p.length===q.length){for(var o=[],i=0;i<p.length;i++)o.push(mzq(p[i],q[i]));return o}return p}
function paso(f,off){var a=(f+FQ+(off||0))/6*TAU;return[Math.cos(a),Math.max(0,-Math.sin(a))]}
function pata(s,f,off,hx,hy,fy,r,mat,zan,alz,tono,pie){var q=paso(f,off),x=hx+q[0]*zan,y=fy-q[1]*alz;s.cap(hx,hy,x,y,r,mat,tono==null?1:tono);if(pie)s.rect(Math.round(x-1),Math.round(y-.5),3,1.6,pie,1)}
/* salto de 6 cuadros: aplaste, impulso, sube, cima, cae, aterriza */
var HOP=[[1.13,.8,0],[.88,1.17,0],[.93,1.06,-3],[1.02,.94,-4.4],[.92,1.09,-2.6],[1.08,.88,0]];
function salto(f,T,go,amp){if(T)return T===1?[1.1,.84,0]:[1.2,.66,0];if(go)return[.86,1.2,-3];var q=LT(HOP,f);return[q[0],q[1],q[2]*(amp==null?1:amp)]}
function on(v){return v}
/* ---------- deformaciones por fila/columna sobre el lienzo de materiales (antes de sacar contorno y luz) ---------- */
var CP=["m","t","c","l","o"];
function filas(s,fn){var k=s.sc,w=s.w,h=s.h;for(var y=0;y<h;y++){var d=Math.round(fn((y+.5)/k)*k);if(!d)continue;for(var q=0;q<5;q++){var A=s[CP[q]],r=[],x;for(x=0;x<w;x++)r.push(x-d>=0&&x-d<w?A[y*w+x-d]:q===0||q===2?undefined:0);for(x=0;x<w;x++)A[y*w+x]=r[x]}}}
function cols(s,fn){var k=s.sc,w=s.w,h=s.h;for(var x=0;x<w;x++){var d=Math.round(fn((x+.5)/k)*k);if(!d)continue;for(var q=0;q<5;q++){var A=s[CP[q]],r=[],y;for(y=0;y<h;y++)r.push(y-d>=0&&y-d<h?A[(y-d)*w+x]:q===0||q===2?undefined:0);for(y=0;y<h;y++)A[y*w+x]=r[y]}}}
function fila(s,a,b){var w=s.w;for(var q=0;q<5;q++){var A=s[CP[q]];for(var x=0;x<w;x++)A[b*w+x]=a<0?(q===0||q===2?undefined:0):A[a*w+x]}}
/* quita n filas en y0 (lo de arriba baja) · mete n filas en y0 (lo de arriba sube) */
function quita(s,y0,n){var k=s.sc,Y=Math.round(y0*k),m=Math.round(n*k);for(var y=Math.min(s.h-1,Y+m-1);y>=0;y--)fila(s,y-m,y)}
function mete(s,y0,n){var k=s.sc,Y=Math.round(y0*k),m=Math.round(n*k);for(var y=0;y<=Y-m;y++)fila(s,y+m,y);for(y=Math.max(0,Y-m+1);y<Y;y++)fila(s,Y,y)}
function sube(s,n){if(n>0)mete(s,s.h/s.sc-1,0);var k=s.sc,m=Math.round(n*k),y;if(m>0){for(y=0;y<s.h;y++)fila(s,y+m<s.h?y+m:-1,y)}else if(m<0){m=-m;for(y=s.h-1;y>=0;y--)fila(s,y-m,y)}}
/* contorno encendido: en el latido del aviso el borde se pone rojo; es la señal común de "va a atacar" */
function hot(s,c){s.render=function(o){o=o||{};o.ol=c||"#ff2d4a";return PX.S.prototype.render.call(this,o)}}
/* registra el dibujo: d(s,f,T,p,go) · f 0-5 · T 0 nada, 1 arranque del aviso, 2 aviso pleno · p latido · go ataque en curso */
function A(id,o,d){var D=E[id];if(!D)return;if(o.pal)for(var k in o.pal)if(!D.pal[k])D.pal[k]=o.pal[k];if(o.v)RT[id]=o.v;if(o.q)SQ[id]=o.q;if(o.m)FAM[id]=o.m;
 D.draw=function(s,f,st){f=f|0;if(!IN)f=st==="tele"?1+f%2:[0,1,3,4][((f%4)+4)%4];var T=st==="tele"?(f%3?2:1):0,p=T&&f%3===2;d(s,f%6,T,p,st==="go",st);if(p)hot(s)};D.ae=1}
function hx(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
/* ================= LOS 10 QUE MÁS SALEN ================= */
/* Bitito: gota de un ojo con dos cuernitos; rebota aplastándose y estirándose, los cuernitos llegan tarde */
A("bitito",{m:"gel"},function(s,f,T,p,go){var q=salto(f,T,go,1),rx=7.3*q[0],ry=5.3*q[1],cy=18.4-ry+q[2],air=q[2]<-1,lg=go?2:T?-1:LT([-1,1,1,0,-2,-1],f),top=cy-ry;
 if(air){s.rect(6,cy+ry-1.4,2,3,"b",1);s.rect(12,cy+ry-1.4,2,f===3?2:3,"b",1)}else{s.rect(10-rx*.72,17,3,2,"b",1);s.rect(10+rx*.72-3,17,3,2,"b",1)}
 s.cap(6.5,top+2.4,5.5-(T?1:0),top-.2+lg*.5,.9,"b",2);s.cap(13.5,top+2.4,14.5+(T?1:0),top-.2+lg*.5,.9,"b",1);
 s.dot(5+(T?-1:0),top-1.2+lg*.5,"g",3);s.dot(14+(T?1:0),top-1.2+lg*.5,"g",2);
 s.ell(10,cy,rx,ry,"b",sph(7.6,cy-ry*.55,rx*1.38,ry*1.38,.08));
 var eh=ry>5.9?5:ry>4.6?4:3,ey=Math.round(cy-eh/2-.6);ojo(s,9,ey,5,eh,T?1:2,T?1:eh>4?1:0,T?3:2,T?1:Math.min(3,eh-1),T?YL:0);if(!T)s.dot(11,ey,W);
 s.dots([5,ey+eh-1,6,ey+eh-1],"g",3);var my=ey+eh+1;if(my<cy+ry-.6){bx(s,air||go?10:9,my,air||go?3:4,1,K);if(!air)s.dot(12,my,W)}});
/* Chispín: corre inclinado, con la cola de rayo que ondea */
A("veloz",{v:2.3,m:"puf"},function(s,f,T,p,go){var b=T?1.4:LT([0,-1,-1,0,-1,-1],f),x=T?8:go?10.4:9.6,y=6.6+b,w=LT([0,1,2,1,0,-1],f),l=T?-2.5:0;
 pata(s,f,3,x+1.6,y+3,14,.9,"b",T?0:go?4.4:3.6,2.6,0);
 s.poly([x-2,y-4,x-7-w*.4,y-5+w*.7,x-4.6,y-1.4,x-9,y+.4-w*.6,x-4,y+1.6,x-6.6+w*.5,y+4.4,x-1,y+3.4],"t",function(a){return a<x-5?2:3});
 s.ell(x,y,go?5.8:5,go?3.8:4.3,"b",sph(x-1.8,y-2.4,6,5,.1));
 pata(s,f,0,x-1.4,y+3,14.2,1,"b",T?1:go?4.4:3.6,2.6,1);if(T)s.cap(x+2,y+3,x+4,14.2,1,"b",1);
 ojo(s,Math.round(x-.5),Math.round(y-2),2,3,1,1,1,2,T?"#ff5a5a":0);ojo(s,Math.round(x+2.4),Math.round(y-2),2,3,1,1,1,2,T?"#ff5a5a":0);s.dots([Math.round(x-1.5),Math.round(y-3),Math.round(x-.5),Math.round(y-2.6),Math.round(x+4.4),Math.round(y-3),Math.round(x+3.4),Math.round(y-2.6)],K);
 bx(s,Math.round(x+.6),Math.round(y+2),3,1,K);if(T)s.dots(p?[2,2,15,1,16,11]:[1,5,13,0,16,6],"t",4,1)});
/* Zumbi: dron insecto; alas en 6 posiciones y cuerpo que cuelga y rebota con retraso */
A("zumbi",{v:3,m:"maq",pal:{x1:"#ffd23c"}},function(s,f,T,p,go){var b=LT([0,-1,-1,0,1,1],f),W6=LT([[-6.4,3.1,-2],[-5.2,2.1,-3],[-3,1.1,-4],[.6,2.4,-3],[-1.4,1.3,-4],[-4,1.9,-3]],f),y=10+b*.8,w=T?W6:W6;
 s.ell(12.6,y+w[0]+.6,3,Math.max(1,w[1]*.8),"wg",1);
 s.dots([7,y+4.4,8,y+5.2,11,y+4.4,12,y+5.2+(b>0?1:0)],"s",1);
 s.poly([5,y-1.6,.6,y+1.6+(T?-2:0),5,y+2.4],"x1",T?4:2);
 s.ell(9,y,5.2,3.7,"b",sph(7,y-2.2,6,4.8,.1));s.rect(6,y-5,1.6,10,"s",flat(2),{on:1,onm:["b"]});s.rect(9.4,y-5,1.6,10,"s",flat(2),{on:1,onm:["b"]});
 s.ell(15.2,y-.8,3.4,3.1,"b",sph(14,y-2.4,4,3.8,.15));ojo(s,15,Math.round(y-2.4),3,3,1,1,1,1,T&&p?YL:"#ff4a5a");s.dot(15,Math.round(y-2.4),"#ffc0c8");s.cap(15.6,y-3.6,17.4,y-6.4+(b>0?1:0),.5,"s",2);s.dot(17.6,y-7+(b>0?1:0),"x1",3);
 s.ell(8.4+w[2]*.2,y+w[0],3.9,Math.max(1.1,w[1]),"wg",sph(7,y+w[0]-1,4.4,3,.2),{nol:1})});
/* Cubo Tanque: caja de metal con canto y tapa; camina pesado, el visor barre y el escudo escanea */
A("tanque",{v:1.1,m:"maq"},function(s,f,T,p,go){var L=LT([0,3,2,0,0,0],f),R=LT([0,0,0,0,3,2],f),y=LT([1,0,0,1,0,0],f),ro=LT([0,-1,-1,0,1,1],f)*.6;
 [[8,L],[17,R]].forEach(function(q,i){s.cap(q[0],20,q[0],23.6-q[1],1.5,"d",1);s.rect(q[0]-3,23.6-q[1],6,3,"d",cyl(q[0],3,23,27,.3))});
 s.rect(3,5+y,16,17,"m",function(a,b){return b<8+y?4:a<5?3:b>19+y?1:2});s.poly([19,5+y,22,7+y,22,21+y,19,22+y],"m",0);s.poly([3,5+y,5.6,3.4+y,21,3.4+y,19.4,5.4+y],"m",3);
 s.rect(5,10+y,13,5,K,null,{fx:1});var v=LT([5,7,10,14,12,8],f);bx(s,v,11+y,4,3,T?YL:"#ff3d4d");s.rect(v+1,11+y,1,1,W,null,FX);
 for(var i=0;i<3;i++)s.rect(7+i*3,17+y,2,3,"d",flat(1),{nocast:1});s.dots([4,7+y,17,7+y,4,20+y,17,20+y],"m",4);s.dots([4,8+y,17,8+y],"m",0);s.rect(6,7+y,5,1,"r",2,{nocast:1});
 s.rect(21,12+y,3,3,"d",2);s.rect(23.4,5+y,3.6,17,"sh",function(a,b){return((Math.floor(b)-f*3+60)%9)<2?4:a>25.4?1:2},{nol:1});s.rect(23,4+y,4,1,"d",3);s.rect(23,22+y,4,1,"d",2);
 filas(s,function(Y){return Y<21?ro*(21-Y)/11:0})});
/* Escupín: caracol que se arrastra con onda; al apuntar guarda el cuerpo, infla el buche y lo enciende */
A("escupin",{v:1.2,m:"puf"},function(s,f,T,p,go){var L=LT([8.4,9,9.8,10,9.4,8.8],f),sx=T?-1.6:LT([0,.4,1,1.2,.8,.2],f),hb=T?0:LT([0,0,-1,-1,0,1],f),hx=(T?17:18)+sx*.6,hy=(T?12:12.6)+hb;
 s.ell(11.6+sx*.5,18,L,2.6,"b",sph(9,16,10,3.4,.05));for(var i=0;i<3;i++)s.dot(4+((i*6+f*2)%16),19,"b",0);
 s.cap(16,17,hx,hy,2.8,"b",sph(hx-1,hy-1.4,4,4.6,.12));
 var a=T?-1:LT([0,1,1,0,-1,-1],f);s.cap(hx-1.4,hy-2,hx-2.4-a*.4,hy-6,.6,"b",2);s.cap(hx+1.4,hy-2,hx+2-a*.4,hy-6.4,.6,"b",2);
 [[hx-2.6-a*.4,hy-7],[hx+1.6-a*.4,hy-7.4]].forEach(function(q){var X=Math.round(q[0]-.5),Y=Math.round(q[1]-.4);ojo(s,X,Y,2,2,1,T?0:1,1,1,T?YL:0)});
 s.ell(8.6+sx*.6,11.2+(T?.6:0),6.4,6.2,"sh",sph(6.4+sx*.6,8.4,7,7,.1));s.dots([8,8,9,8,10,9,11,10,11,12,10,13,8,13,7,12,7,11,8,10,9,11].map(function(v,i){return i%2?v:v+Math.round(sx*.6)}),"sh",0);
 if(T){var r=T===2?3.8:2.6;s.ell(hx+1.6,hy+1.6,r,r*.9,"gl",sph(hx,hy,r*1.3,r*1.3,.15));s.rect(hx+r+.4,hy+.6,1.6,2,K,null,{fx:1});if(p)s.dots([hx+r+2.4,hy-1.4,hx+r+2.4,hy+4],"gl",4,1)}
 else{bx(s,Math.round(hx+1),Math.round(hy+1),2,1,K);s.dot(Math.round(hx+1),Math.round(hy+2)+(f>3?1:0),"gl",3)}});
/* Embestidor: toro de lomo alto; galopa, y al avisar clava la cabeza, rasca y bufa */
A("embestidor",{v:1.7,m:"puf"},function(s,f,T,p,go){var g=go?1:0,b=T?0:g?LT([0,-1,-2,-1,0,0],f):LT([0,-1,-1,0,-1,-1],f),y=12+b,hy=(T?15:g?12.4:11)+b*.6,hx=T?20.4:g?22:21,zz=g?4.2:2.4,sc=T?(p?-3.4:1):0;
 pata(s,f,3,16.5,y+3,20,1.2,"d",T?0:zz,3,0);T?s.cap(8,y+3,8+sc,p?18:20,1.2,"d",0):pata(s,f,g?1:0,8,y+3,20,1.2,"d",zz,3,0);
 s.cap(4.6,y-1,2.2+(f%3-1)*.6,y+(T?-5:1.6),.6,"d",2);s.dot(2+(f%3-1)*.6,y+(T?-6:3),"d",3);
 s.ell(11.8,y+(T?-1:0),g?8.6:7.8,g?4.6:5.2,"r",sph(9,y-3.6,9.4,6.6,.06));s.ell(14.4,y-1.6,5,4.6,"r",sph(12.6,y-4.6,6,5.6,.1));
 s.cap(hx-2,hy-3,hx-4,hy-6.4,1,"h",1);s.ell(hx,hy,4.6,3.8,"r",sph(hx-2,hy-2.6,5.4,5,.1));s.ell(hx+3,hy+1.4,2,2,"d",sph(hx+2,hy,2.4,2.4,.2));s.dot(hx+4,hy+1,K);
 s.poly([hx+1,hy-3.6,hx+3+g*2,hy-(g?6:9),hx+4+g*2,hy-(g?5.4:8),hx+4,hy-2],"h",sph(hx+1,hy-7,3,6,.2));
 ojo(s,Math.round(hx),Math.round(hy-1.6),3,2,1,0,1,2,T||g?YL:"#ffd23c");s.dots([Math.round(hx-1),Math.round(hy-3),Math.round(hx),Math.round(hy-2.6),Math.round(hx+1),Math.round(hy-2.4)],"d",0);
 pata(s,f,g?4:4,18,y+3.4,20.2,1.4,"d",T?0:zz,3,1);T?s.cap(10,y+3,10,20.2,1.4,"d",1):pata(s,f,g?2:1,10,y+3.4,20.2,1.4,"d",zz,3,1);
 s.dots([7,y-4,10,y-5,13,y-5.6],"h",3);
 if(T){var e=p?1.5:0;s.ell(26-(p?0:1),hy+3+(p?-1:0),1.4+e*.4,1.1+e*.3,"#c9bfe0",3,{nol:1});s.ell(3+e,19.4,2+e*.4,1.2,"#a89cc4",2,{nol:1});if(p)s.dots([1,17,0,19],"#c9bfe0",3,1)}});
/* Bomba Chillona: corre con zapatitos, la mecha se consume; al avisar se infla y grita */
A("bomba",{v:2,m:"maq",pal:{x1:"#ffd23c",x2:"#ff8a1f"}},function(s,f,T,p,go){var b=T?0:LT([0,-1,-1,0,-1,-1],f),r=T===2?8:T===1?7.4:6.9,y=(T===2?11.8:12.6)+b,m=p?"r":"k",li=T?0:LT([-.5,-.3,.3,.5,.3,-.3],f);
 if(T){s.rect(3.4,19,4.6,2,"r",1);s.rect(12,19,4.6,2,"r",1)}else{pata(s,f,0,7.4,18,20,.9,"k",3,2.6,1,"r");pata(s,f,3,12.6,18,20,.9,"k",3,2.6,2,"r")}
 s.ell(10,y,r,r,m,sph(7.6,y-3.4,r*1.35,r*1.35,p?.2:-.02));s.ell(6.6,y-r*.55,1.6,1.1,m,4,{on:1,nocast:1});
 s.rect(8+li,y-r-1.6,4.4,2.4,"k",cyl(10,2.4,y-r-2,y-r+1,.4));s.cap(10.4+li,y-r-1.8,13+li,y-r-3.4,.6,"fz",2);
 var fx=14+li,fy=Math.max(1.6,y-r-4);s.dot(fx,fy,"x1",4,1);s.dots(f%2||p?[fx-1,fy,fx+1,fy,fx,fy-1,fx,fy+1]:[fx-1,fy-1,fx+1,fy+1,fx+1,fy-1],"x2",3,1);
 var ey=Math.round(y-3);ojo(s,6,ey,3,T?4:3,T?1:2,1,1,2);ojo(s,11,ey,3,T?4:3,T?1:1,1,1,2);if(!T)s.dots([5,ey-1,6,ey,7,ey,14,ey-1,13,ey,12,ey],K);else s.dots([5,ey-2,6,ey-1,14,ey-2,13,ey-1],K);
 if(T===2){bx(s,7,ey+5,6,4,K);s.rect(8,ey+7,4,2,"#ff8fa0",null,FX);s.dots([7,ey+5,9,ey+5,11,ey+5],W)}else{bx(s,7,ey+4,6,2,K);s.dots([7,ey+4,9,ey+4,11,ey+4,8,ey+5,10,ey+5,12,ey+5],W)}});
/* Gelatín: tiembla al caer; el cubito de adentro llega un cuadro tarde */
function gela(s,f,T,go,cx,g0,RX,RY,amp,big){var q=salto(f,T,go,amp),q0=salto((f+5)%6,T,go,amp),rx=RX*q[0],ry=RY*q[1],cy=g0-ry+q[2],c0=g0-RY*q0[1]+q0[2],hw=function(a,b){var u=(a-cx)/rx,v=(b-cy)/ry,n=v>0?4:2;return Math.pow(Math.abs(u),v>0?2.8:2.1)+Math.pow(Math.abs(v),n)<=1};
 s.fill(hw,[cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1],"j",function(a,b){var u=(a-cx)/rx,v=(b-cy)/ry;return v<-.55&&u<.3?4:v<-.1&&u<.55?3:v>.62?(Math.abs(u)<.7?3:1):u>.7?1:2});
 if(big){var ky=(cy*.45+c0*.55);s.rect(cx-2.4,ky-1.4,5,4,"c",function(a,b){return b<ky-.2?3:a<cx-1?2:1},{on:1,nocast:1})}
 return{cy:cy,ry:ry,rx:rx,q:q}}
A("gelatin",{m:"gel"},function(s,f,T,p,go){var o=gela(s,f,T,go,11,18.6,7.6,6.2,.8,1),y=Math.round(o.cy-o.ry*.38),h=o.ry>5.6?3:2,w=Math.round(o.rx*.36);
 bx(s,11-w-2,y,2,h,K);bx(s,11+w,y,2,h,K);s.dot(11-w-2,y,W);s.dot(11+w,y,W);s.dots([Math.round(11-o.rx*.6),y-2,Math.round(11-o.rx*.45),y-3],W);
 if(f>1&&f<5&&!T)bx(s,10,y+h,2,2,K);else s.dots([9,y+h,10,y+h+1,11,y+h+1,12,y+h],K)});
A("mini",{v:2,m:"gel"},function(s,f,T,p,go){var o=gela(s,f,T,go,6,10.6,3.9,3.4,.55,0),y=Math.round(o.cy-1);bx(s,4,y,1,o.ry>3.2?2:1,K);bx(s,7,y,1,o.ry>3.2?2:1,K);s.dot(3,y-1,W)});
/* Rata Neón: corre estirándose y encogiéndose, la cola lleva la onda; trae su moneda */
A("rata",{v:2.4,m:"puf"},function(s,f,T,p,go){var e=T?-1.4:LT([-1,0,1,1.2,.4,-.6],f),y=LT([9.6,9.2,9.6,10,10,9.8],f)+(T?1:0),hx=19+e*.9,hy=y-.6+LT([0,-.6,0,.6,.4,0],f);
 var px=5.6-e*.5,py=y+.4;for(var i=1;i<6;i++){var X=px-1.2,Y=y-(T?i*1.5:1)+Math.sin(i*1.15-f*TAU/6)*(.5+i*.28);s.cap(px,py,Math.max(.8,X),Y,i<4?.7:.5,"t",i<3?2:3);px=Math.max(.8,X);py=Y}
 pata(s,f,2.4,9,y+2,14,.8,"r",2.8,1.8,0);pata(s,f,5,15,y+2,14,.8,"r",2.8,1.8,0);
 s.ell(12.4,y+.4,6.6+e*.6,3.4-e*.25,"r",sph(10.4,y-2.2,8,4.8,.08));s.ell(8.8-e*.4,y+.2,3.7,3.7,"r",sph(7.6,y-2.4,4.8,4.8,.08));
 s.ell(15.4+e*.8,hy-3.2,1.7,1.7,"r",1);s.ell(hx,hy,3.4,2.7,"r",sph(hx-1.2,hy-2,4,3.6,.12));s.poly([hx+1.6,hy-1.6,hx+5.2,hy+.9,hx+1.6,hy+2.2],"r",3);
 s.ell(17+e*.8,hy-3,2,2.1,"r",3);s.ell(17.2+e*.8,hy-2.8,1.1,1.2,"n",flat(2),{nol:1});s.dot(hx+4.6,hy+.4,"t",3);
 ojo(s,Math.round(hx+.4),Math.round(hy-1.4),2,2,1,0,1,2,T?HOT:0);s.dots([hx+1.4,hy+2.6,hx+2.4,hy+3.4],"#b8aed0",3,1);
 s.ell(hx+3.4,hy+2.8,1.5,1.4,"c",sph(hx+3,hy+2.2,1.8,1.8,.3));
 pata(s,f,.4,8,y+2.4,14.2,.9,"r",3,1.8,1);pata(s,f,3,15.6,y+2.4,14.2,.8,"r",3,1.8,1)});
/* Paloma Glitch: aletea en 6 tiempos y cabecea; al avisar abre las alas arriba, y cae en picada con ellas atrás */
var ALA=[[6,9,3,2,5,.6,9,.4,12,3,14.4,9],[6,9,.8,4.6,1.4,2.4,6,2,11.6,4.6,14.4,9],[6.4,8,.8,7.6,.4,9.4,4,11,10,11.4,14,9.4],[7,9,5.4,14.6,7,16.6,10.4,16.4,13,13,14.4,9],[6.6,9,2.4,13,3,15,7,15,12,12.4,14.4,9],[6.4,8,1,8.6,1,10.6,5,12,10.6,11.6,14,9.4]];
A("paloma",{v:2,m:"plu"},function(s,f,T,p,go){var b=T?0:go?0:LT([1,0,-1,-1,0,1],f),y=10+b;
 if(go){s.poly([10,8,3,2+(f%2),.6,3.4+(f%2),2.4,6,.6,7.6,8,11],"g",0);s.poly([13,8,6,5-(f%2),2,8,4.4,9.6,2,11.6+(f%2),11,12.6],"g",function(a){return a<6?1:a<10?3:2},{ink:"ala"});s.ell(13.4,10.8,6,3,"g",sph(11,8.8,8,4.2,.1));s.dots([14,9.4,15,10,16,10.4,14,11],"n",3);s.dots([15,9,16,9.6],"p",3);s.ell(18.6,12,2.8,2.5,"g",sph(17.4,10.4,3.4,3.2,.18));s.poly([20.4,11.8,23.2,15.4,18.6,14.2],"o",3);ojo(s,18,11,2,2,1,1,1,1,HOT);return}
 var q=ALA[T?(p?0:1):f].map(function(v,i){return i%2?Math.max(.3,v+b-1):v});
 s.poly(q.map(function(v,i){return i%2?Math.max(.3,v-.6):v+2.6}),"g",0);
 s.poly([6,y-.4,.6,y+(f<3?1.8:.6),1,y+3.6,7,y+2.6],"g",1);s.dots([1.4,y+2.4,2.4,y+2.8],"p",2);
 s.cap(9.6,y+3,9,y+5.4,.4,"o",2);s.cap(12,y+3,11.6,y+5.4,.4,"o",2);
 s.ell(11.4,y+.2,5.6,3.7,"g",sph(9.4,y-2.4,7,5,.06));var hb=T?-1:LT([0,1,1,0,0,0],f),hy=y-2.6+hb;s.cap(14.8,y-.4,16.6,hy,2,"n",function(a,c){return(Math.floor(a+c+f)%3)?2:1});s.dots([15,y-1,16,y],"p",3);
 s.ell(17.4,hy-.4,2.8,2.5,"g",sph(16.4,hy-1.8,3.4,3.2,.18));s.poly([19.6,hy-1,23,hy+.4,19.6,hy+1.2],"o",3);ojo(s,17,Math.round(hy-1.6),2,2,1,0,1,2,T?HOT:"#ffb02e");
 s.poly(q,"g",function(a,c){var k=Math.abs(c-y)+Math.max(0,8-a)*.5;return k>7?1:k>3.6?2:3},{ink:"ala"});s.dots([q[2]+1,q[3]+(q[3]<y?1:-1),q[4]+1,q[5]+(q[5]<y?1:-1)],"p",3)});
/* ================= MUNDO 1 · resto de base ================= */
/* Fantasmín: flota con la cola en onda; al avisar se estira y se corta en franjas (se va a ir) */
A("fantasmin",{v:1.2,m:"fan"},function(s,f,T,p,go){var b=T?-1:LT([0,-1,-1,0,1,1],f)*.8,y=8.6+b,ph=f*TAU/6;
 s.ell(10,y,6.2,6,"g",sph(7.6,y-3,7.4,7.4,.16));s.rect(3.8,y,12.4,8.4,"g",function(a,c){return a<5.6?3:a>14?0:a>11.6?1:2});
 for(var i=0;i<3;i++){var h=1.2+Math.sin(ph+i*2.1)*1.3;s.poly([3.8+i*4.13,y+8,7.93+i*4.13,y+8,5.4+i*4.13,y+9.6+h],"g",i<1?2:i<2?1:0)}
 var az=T?-2.4:Math.sin(ph)*1.1;s.ell(3.4,y+3.4+az,2,1.5,"g",3,{ink:"br"});s.ell(16.6,y+3.4-(T?2.4:az),2,1.5,"g",1,{ink:"br"});
 var ey=Math.round(y-1.6),bl=f===4&&!T;[7,11].forEach(function(x){if(bl)bx(s,x,ey+2,3,1,K);else{bx(s,x,ey,3,4,K);s.dot(x+(T?1:0),ey+(T?1:0),T?"#ff3db8":W);if(T)s.dot(x+1,ey+2,"#ff3db8")}});
 bx(s,9,ey+5,T?3:2,T?2:1,K);s.dots([5,ey+4,14,ey+4],"p",3);
 filas(s,function(Y){return Y>10?Math.sin(Y*.75-ph)*(Y-10)*.17:0});
 if(T){var w=s.w,k=s.sc;for(var Y=0;Y<s.h;Y++){var r=Math.floor(Y/k);if((r+(p?1:0))%(T===2?3:5)===0)fila(s,-1,Y)}filas(s,function(Y){var r=Math.floor(Y);return T===2&&r%6===(p?1:4)?(p?2:-2):0})}});
/* Curita: dron médico; hélice en 6 posiciones, cruz que late y jeringa que se mece */
A("curita",{v:1.8,m:"maq"},function(s,f,T,p,go){var b=LT([0,-1,-1,0,0,1],f)*.7,y=13+b,L=LT([6.6,4.2,1.4,6.6,5,2.4],f),sw=Math.sin(f*TAU/6);
 s.cap(11,y-8,11,y-5,.7,"pr",1);s.cap(11-L,y-8.6,11+L,y-8.6,.7,"pr",function(a){return a<11?4:2},{nol:1});s.rect(10,y-9.6,2,2,"w",3);
 s.cap(5.4,y+3,3.6+sw*.6,y+6,.7,"pr",1);s.rect(2.6+sw*.6,y+5.6,2,2.4,"x",2);
 s.ell(11,y,6.8,6,"w",sph(8.6,y-3.4,8.4,8,.02));s.rect(4,y+3.4,14,1,"x",2,{on:1,onm:["w"],nocast:1});
 var cp=f<2?4:f<4?3:2;s.rect(10,y-4.4,2.4,6.4,"x",flat(cp),{nocast:1});s.rect(8,y-2.4,6.4,2.4,"x",flat(cp),{nocast:1});
 var ey=Math.round(y-1.4),bl=f===5;if(bl){bx(s,6,ey+1,2,1,K);bx(s,15,ey+1,2,1,K)}else{bx(s,6,ey,2,3,K);bx(s,15,ey,2,3,K);s.dot(6,ey,W);s.dot(15,ey,W)}
 s.rect(9,y+6,4,1.2,"pr",f%2?4:3,{nol:1});if(f<3)s.dot(11,y+7.6+f*.5,"pr",3,1)});
/* Nido: late como corazón, las grietas se encienden de abajo hacia arriba y se asoma un ojo */
A("nido",{v:.9,m:"gel"},function(s,f,T,p,go){var q=T?1:LT([0,.4,.9,1,.5,.1],f),rx=8.6+q*.9,ry=10.6+q*.5,y=25.4-ry;
 s.ell(15,26,11.4,2.8,"b",flat(1));for(var i=0;i<4;i++){var x=5+i*6.6;s.cap(15+(x-15)*.5,22,x,26.4,1.3,"n",i<2?1:0)}
 s.ell(15,y,rx,ry,"n",sph(11.4,y-5.6,rx*1.3,ry*1.3,.02));
 [[9.4,y+4,3,2],[20.4,y+5,2.6,1.8],[19,y-6,2.4,1.6]].forEach(function(o){s.ell(o[0],o[1],o[2],o[3],"n",1,{on:1,nocast:1});s.ell(o[0]-.4,o[1]-.4,o[2]-1,o[3]-.8,"n",0,{on:1,nocast:1})});
 var C1=[12,8,12,9,13,9,13,10,14,11,17,11,18,10,19,10,20,9,11,17,10,18,10,19,11,20,12,21,18,18,19,19,20,19,20,20,19,21,14,22,15,23,16,23];for(i=0;i<C1.length;i+=2)s.dot(C1[i],C1[i+1]+Math.round(y-14.8),"cr",(C1[i+1]>22-f*4&&C1[i+1]<30-f*4)||T?4:2);
 s.ell(15,y+.4,4.4,T?4:3.4,K,null,{fx:1});var ab=T?3.2:LT([1.2,2.4,2.8,2.8,2,.6],f);if(ab>1){s.ell(15,y+.4,3.2,ab,"cr",flat(T?4:3),{nol:1,nocast:1});bx(s,14+(f>2&&!T?1:0),Math.round(y-.8),2,3,K);s.dot(14+(f>2&&!T?1:0),Math.round(y-.8),W)}else bx(s,12,Math.round(y),6,1,"#ff3db8")});
/* Antenita: camina y suelta ondas que crecen; la bolita se enciende al lanzarlas */
A("antenita",{v:1.5,m:"maq"},function(s,f,T,p,go){var b=LT([0,-1,-1,0,-1,-1],f),y=15.4+b,sw=LT([0,.6,.8,0,-.6,-.8],f);
 pata(s,f,3,13,20,22,1.1,"a",2.4,2,0);pata(s,f,0,9,20,22,1.1,"a",2.4,2,1);
 s.cap(11,y-4,11-sw,y-10,.7,"a",2);s.rect(9.6,y-6,3,1,"r",3);s.ell(11-sw,4.4+b,2.1,2.1,"y",flat(f<2||T?4:f<4?3:2));if(f<2||T)s.dot(10-sw,3+b,W);
 s.ell(11,y,6.2,5.7,"a",sph(8.8,y-3.2,7.6,7.4,.08));s.rect(4,y+2.6,14,1,"a",1,{on:1,nocast:1});
 ojo(s,9,Math.round(y-2.6),5,5,f===5?3:2,1,2,3);s.dot(10,Math.round(y-1.6),W);bx(s,10,Math.round(y+3.4),3,1,K);
 var r=3.2+f*1.25;for(var i=0;i<16;i++){var t=i/16*TAU,X=11-sw+Math.cos(t)*r*1.1,Y=4.4+b+Math.sin(t)*r*.62;if(!s.has||Y>0)if(!s.has(X,Y)&&(i%2||f<4))s.dot(X,Y,"r",f<3?3:2,1)}});
/* Topo Cable: asoma del montón cavando con una garra y luego la otra; la tierra salta */
A("topo",{v:1.6,m:"puf"},function(s,f,T,p,go){var b=LT([0,-1,-1,0,-1,-1],f),y=10.6+b,lu=LT([3,1.4,0,-1,0,1.4],f),cl=function(a,c){return c<16.4};
 s.ell(12,16.4,10,2.6,"d",flat(1));
 s.cap(4,16,2.4,11+b*.5,.6,"c",2);s.dot(2,10+b*.5,"c",4);
 s.ell(12,y+2.4,6,7.4,"m",sph(9.6,y-2,7.6,8.6,.06),{clip:cl});s.ell(12,y+5,3.4,3.6,"m",3,{clip:cl,nocast:1});
 s.ell(12,y-3.6,5.6,2.6,"c",sph(10,y-5,6.4,3.4,.1),{clip:function(a,c){return c<y-2.4}});s.rect(5.6,y-3,12.8,1.2,"c",1);s.ell(12,y-5,1.6,1.3,"#fff3a8",4,{nol:1});
 [8,13].forEach(function(x){s.rect(x-.4,y-2,4,3.4,"#6a7490",2);bx(s,x,Math.round(y-1.4),3,2,"#2cf5ff");s.dot(x+(f%3),Math.round(y-1.4),W)});
 s.ell(12,y+2.4,1.9,1.4,"n",flat(3));s.dot(11,y+1.6,W);s.dots([10,y+5,13,y+5],W);
 [[4.6,lu],[19.4,2-lu]].forEach(function(q,i){var yy=14.4-q[1];s.ell(q[0],yy,2.4,2,"m",i?1:2,{ink:"g"});s.dots([q[0]-2,yy+1.4,q[0],yy+1.8,q[0]+1.4,yy+1.4],"n",4)});
 s.poly([1.6,17.8,6,15.8,10,17,14,15.8,18.6,17,22.4,17.8,20,19,4,19],"d",2);s.dots([5,17,12,18,18,18],"d",3);
 var d=LT([[3,14],[2,11],[1.4,8],[21,14],[22,11],[22.4,8]],f);s.dots([d[0],d[1],d[0]+(f<3?2:-2),d[1]+2],"d",4)});
/* Pulpo Wifi: tentáculos en onda; al avisar levanta el brazo de adelante con la punta encendida */
A("pulpo",{v:1.3,m:"gel"},function(s,f,T,p,go){var ph=f*TAU/6,b=LT([0,-.6,-1,-.6,0,.4],f)+(T?1:0),y=11+b;
 for(var i=0;i<5;i++){if(T&&i===4)continue;var x=5+i*3.9,a=Math.sin(ph+i*1.3),c=Math.sin(ph+i*1.3-1);s.cap(x+.6,y+4,x+a*1,18,1.7,"p",i%2?1:2,{ink:"t"+i});s.cap(x+a*1,18,x+c*2.2,22-Math.max(0,a)*1.6,1.2,"p",i%2?0:1,{ink:"t"+i})}
 s.ell(12.6,y,7.6,6.4,"p",sph(10,y-3.6,9,8,.06));s.dots([7,y-3,8,y-4,17,y+3,18,y+2],"i",2);
 var ey=Math.round(y-2);[9,14].forEach(function(x){ojo(s,x,ey,3,4,T?1:1,T?1:1,2,T?2:3,T?YL:0);if(!T)s.dot(x+1,ey+1,W)});if(T)s.dots([8,ey-2,9,ey-1,10,ey-1,17,ey-2,16,ey-1,15,ey-1],K);bx(s,11,ey+5,T?4:3,T?2:1,K);
 if(T){var u=T===2?(p?-1:0):4;s.cap(18.6,y+4,22.6,y-1+u*.4,1.8,"p",2,{ink:"z"});s.cap(22.6,y-1+u*.4,20.6,3.6+u,1.5,"p",3,{ink:"z"});s.ell(20.4,3+u,2.2,2.2,"w",flat(4));s.dot(20,2+u,W)}
 var n=T?0:1+(f>>1);for(a=0;a<n;a++){var r=2.4+a*2.1;for(var k=-2;k<=2;k++){var t=-Math.PI/2+k*.36;s.dot(12.6+Math.cos(t)*r,3.6+Math.sin(t)*r*.9,"w",a===n-1?4:2,1)}}});
/* Piñatín: corre con las puntas de papel ondeando y va tirando confeti */
A("pinatin",{v:2,m:"con"},function(s,f,T,p,go){var C=["a","b","g","o","v"],b=LT([0,-1,-1,0,-1,-1],f),cx=12,cy=11+b,ti=LT([.05,.12,.06,-.05,-.12,-.06],f);
 pata(s,f,3,14.4,cy+5,22,.9,"v",3.4,3,0);
 for(var i=0;i<5;i++){var t=-Math.PI/2+i*TAU/5+ti,c=Math.cos(t),z=Math.sin(t),px=-z*3,py=c*3;s.poly([cx+c*3+px,cy+z*3+py,cx+c*8.6,cy+z*8.6,cx+c*3-px,cy+z*3-py],C[i],function(a,d){return((a-cx)*px+(d-cy)*py)*(c<0?-1:1)>0?1:3},{ink:"s"+i});
  s.dot(cx+c*6,cy+z*6,C[i],4);var w=Math.sin(f*TAU/6+i*1.7);s.dots([cx+c*9.4-z*w,cy+z*9.4+c*w,cx+c*10.4-z*w*2,cy+z*10.4+c*w*2],C[(i+2)%5],3,1)}
 s.ell(cx,cy,5,4.8,"c",sph(cx-1.8,cy-2.6,6.2,6,.1),{ink:"c"});s.rect(cx-5,cy+2.4,10,1,"a",3,{on:1,onm:["c"],nocast:1});
 ojo(s,9,Math.round(cy-2),2,3,1,1,1,2);ojo(s,13,Math.round(cy-2),2,3,1,1,1,2);bx(s,11,Math.round(cy+1),3,f%3===1?2:1,K);s.dots([8,cy+1,15,cy+1],"#ffd0f4",3);
 pata(s,f,0,9.6,cy+5,22,1,"v",3.4,3,2);s.dots(LT([[3,20],[2,18],[4,15],[20,21],[21,18],[20,15]],f),C[f%5],3,1)});
/* Imán Malo: camina balanceando las puntas; entre los polos truena el arco */
A("iman",{v:1.5,m:"maq"},function(s,f,T,p,go){var b=LT([0,-1,-1,0,-1,-1],f),y=b,sw=LT([0,.7,1,0,-.7,-1],f);
 pata(s,f,3,14,18.6,21,1,"r",2.6,2.2,0);pata(s,f,0,8,18.6,21,1,"r",2.6,2.2,1);
 s.fill(function(a,c){var dx=(a-11),dy=c-(13+y);if(dy<0)return c>4+y&&Math.abs(dx)<=7.4&&Math.abs(dx)>=2.7;return dx*dx/54.8+dy*dy/36<=1&&(dx*dx+dy*dy*1.4>7||dy>1.6)},[3,3+y,19,20+y],"r",function(a,c){var dx=a-11,e=Math.abs(dx);if(c>13+y){var r=Math.sqrt(dx*dx+(c-13-y)*(c-13-y)*1.4);return dx<-3&&r>5.4?3:r>6.4?(dx<0?1:0):c>16+y?1:2}return dx<0?(e>5.8?4:e>4.4?3:2):(e>6.2?0:e>4?1:2)});
 s.rect(3.6,3+y,4.8,3.6,"m",function(a){return a<5?4:a<7?3:1});s.rect(13.6,3+y,4.8,3.6,"m",function(a){return a<15?3:a<17?2:0});
 var ey=Math.round(13.4+y);ojo(s,7,ey,3,3,f===4?0:1,1,2,2);ojo(s,12,ey,3,3,f===4?0:1,1,2,2);s.dots([6,ey-1,7,ey-1,8,ey,15,ey-1,14,ey-1,13,ey],K);bx(s,9,ey+4,4,1,K);s.dots([9,ey+4,12,ey+4],W);
 var Z=LT([[9,4,10,3,11,5,12,3],[9,5,10,4,11,3,12,4],[],[9,3,10,5,11,4,12,5],[9,4,10,2,11,4,12,2],[]],f);if(Z.length)s.dots(Z.map(function(v,i){return i%2?v+y:v}),"y",4,1);
 filas(s,function(Y){return Y<16?sw*(16-Y)/13:0})});
/* ---------- Mishis de Mia: mismo gato, cola en onda, orejas que rebotan ---------- */
function mishi(s,f,T,o){var b=T?1:LT([0,-1,-1,0,-1,-1],f),y=8.4+b,ph=f*TAU/6,B=o.b,x=o.x||10;
 var px=x-5,py=15+b;for(var i=1;i<5;i++){var X=x-5-i*1.1,Y=15.4+b-i*(T?2.6:1.8)+Math.sin(ph-i*.9)*.8;s.cap(px,py,Math.max(1.4,X),Y,1,B,i<3?1:3);px=Math.max(1.4,X);py=Y}
 pata(s,f,3,x+3,15.4,18,1.1,B,T?0:1.6,1.6,0);s.ell(x-.6,14.4+b*.5,5.6,3.4,B,sph(x-3,12,7.4,5.4,-.05));pata(s,f,0,x-3,15.6,18,1.2,B,T?0:1.6,1.6,2);
 var or=LT([0,.6,1,.4,-.4,-.2],f);s.poly([x-5.6,y-1.6,x-5.8-or*.4,y-7+or,x-1,y-4],B,3);s.poly([x+1,y-4,x+5.6+or*.3,y-7+or,x+5.8,y-1.6],B,2);s.dots([x-4.4,y-4.2+or*.5,x+4,y-4.2+or*.5],"#ff9ab8",2);
 s.ell(x,y,6.5,4.8,B,sph(x-2.6,y-3,8.4,6.6,.08));var ey=Math.round(y-1.8),e=o.e;
 if(f===4&&!T){bx(s,x-4,ey+1,3,1,K);bx(s,x+1,ey+1,3,1,K)}else{ojo(s,x-4,ey,3,3,1,0,1,3,T?(o.et||YL):e);ojo(s,x+1,ey,3,3,1,0,1,3,T?(o.et||YL):e)}
 if(T)s.dots([x-5,ey-1,x-4,ey-.4,x+4,ey-1,x+3,ey-.4],K);s.dot(x-.5,ey+3,"#ff8fb0",3);if(T){bx(s,x-2,ey+4,4,1,K);s.dots([x-2,ey+4,x+1,ey+4],W)}else s.dots([x-2,ey+4,x+1,ey+4],K);
 return{y:y,b:b}}
A("mmod",{v:1.8,m:"puf"},function(s,f,T,p,go){var q=mishi(s,f,T,{b:"b",x:9}),h=q.b,u=T===2?0:T?3:0;
 if(T){s.cap(16,12,18.6,5+u,.9,"w",2);s.ell(16,12.4,1.7,1.5,"b",2,{ink:"m"});s.rect(14.6,.6+u,7,4.4,"h",function(a,c){return c<2+u?4:a>19.6?1:2});s.rect(17.4,.6+u,1.4,4.4,"#ffd23c",3,{on:1,nocast:1});s.rect(3,10,12,1,"#ff3d4d",3,{on:1,onm:["b"],nocast:1})}
 else{var w=LT([0,.6,1,.4,-.4,-.4],f);s.cap(15,14+h,18,8.6+h+w,.9,"w",2);s.rect(15,5.4+h+w,6.6,3.8,"h",function(a,c){return c<6.6+h+w?4:a>19.6?1:2});s.rect(17.6,5.4+h+w,1.4,3.8,"#ffd23c",3,{on:1,nocast:1});s.ell(15,14.2+h,1.6,1.4,"b",3,{ink:"m"})}});
A("msub",{v:1.6,m:"puf"},function(s,f,T,p,go){var q=mishi(s,f,T,{b:"b"}),y=q.y;s.poly([10,y-5.4,11,y-3.6,12.8,y-3.4,11.4,y-2.2,10.5,y-2,9.6,y-2.2,8.2,y-3.4,9.8,y-3.6],"st",3,{nocast:1});
 var hy=5-f*.7;s.map(15,Math.max(0,Math.round(hy)),f<4?["a.a","aaa",".a."]:["...",".a.","..."],{a:"#ff6fa8"})});
A("mlurk",{v:2,m:"fan"},function(s,f,T,p,go){mishi(s,f,T,{b:"b",e:"#ffd23c",et:"#ff3d4d"});if(T||go){s.dots([15,15,17,14,16,17,18,16],"#d8d0f0",3);return}
 /* medio escondido: la mitad de abajo se vuelve humo en franjas limpias */var k=s.sc;for(var Y=0;Y<s.h;Y++){var r=Math.floor(Y/k);if(r>10&&(r+(f>>1))%3===0)fila(s,-1,Y)}filas(s,function(Y){return Y>11?Math.sin(Y*1.1-f*TAU/6)*.9:0})});
/* ================= MUNDO 1 · bugs de cada barrio ================= */
/* Cono Loco: brinca de lado a lado, la punta llega tarde */
A("cono",{m:"maq"},function(s,f,T,p,go){var q=salto(f,T,go,1.1),h=14*q[1],y0=18+q[2],w=6.4*q[0],le=T?0:LT([0,1,2,.6,-1.6,-1],f),hw=function(c){return 1.2+(w-1.2)*(1-(y0-c)/h)};
 s.rect(9-w-1.2,y0,w*2+2.4,2.6,"k",function(a,c){return c<y0+1?3:1});if(q[2]<-1)s.dots([5,y0+3,12,y0+3],"k",1);
 s.fill(function(a,c){return c>=y0-h&&c<y0+.4&&Math.abs(a-9)<=hw(c)},[1,y0-h-1,17,y0+1],"o",function(a,c){var u=(a-9)/hw(c);return u<-.5?4:u<0?3:u<.5?2:1});
 [[.09,.1],[.42,.27]].forEach(function(b){s.fill(function(a,c){var v=(y0-c)/h;return v>b[0]&&v<b[0]+b[1]},[0,0,18,22],"w",function(a,c){var u=(a-9)/hw(c);return u<-.3?4:u<.5?3:1},{on:1,onm:["o"],nocast:1})});
 var ey=Math.round(y0-h*.66),eh=h>13?4:3;[6,10].forEach(function(x){bx(s,x,ey,2,eh,T?HOT:K);s.dot(x,ey,T?YL:W)});s.dots(T?[5,ey-1,6,ey-1,12,ey-1,11,ey-1]:[6,ey-1,11,ey-1],K);var ab=q[2]<-1;bx(s,7,Math.round(y0-h*.34),T?4:3,ab?2:1,K);if(ab)s.dot(8,Math.round(y0-h*.34)+1,"#ff5a5a");
 filas(s,function(Y){return Y<y0?le*(y0-Y)/h:0})});
/* Letrero Mordelón: anuncio de TACOS con dos focos; al avisar los focos son ojos y el letrero es la quijada */
var LTR={T:"111010010010010",A:"010101111101101",C:"111100100100111",O:"111101101101111",S:"111100111001111"};
A("letrero",{v:1.2,m:"vid",pal:{x1:"#5a5a86",x2:"#ffd23c"}},function(s,f,T,p,go){var o=T?(T===1?3:p?4:5):go?LT([5,3,1,0,2,4],f):0,y=T||go?5:4,G=go||T;
 if(go){pata(s,f,3,17.5,15,22,1.1,"x1",3.4,3,0,"x1");pata(s,f,0,9.5,15,22,1.2,"x1",3.4,3,1,"x1")}else{s.rect(8,14,2.4,8,"x1",cyl(9,1.4,12,24));s.rect(17,14,2.4,8,"x1",cyl(18,1.4,12,24,-.2));s.rect(6.6,21,5,1.6,"x1",1);s.rect(15.6,21,5,1.6,"x1",0)}
 var h1=G?5:11;
 if(G){s.rect(2,y+3,23,o+4,"#2a0818",null,{fx:1});s.rect(6,y+h1+o-2,14,2,"#ff4f6a",2,{nocast:1})}
 [[y,h1],G?[y+h1+o,4]:0].forEach(function(q,k){if(!q)return;s.rect(24,q[0]+1,2,q[1]-1,"n",0);s.rect(2,q[0],22,q[1],"b",flat(2));s.rect(2,q[0],22,1,"n",4);s.rect(2,q[0]+q[1]-1,22,1,"n",1);s.rect(2,q[0],1,q[1],"n",3);s.rect(23,q[0],1,q[1],"n",2);s.rect(3,q[0]+1,20,1,"b",4,{nocast:1})});
 if(G){for(var i=0;i<5;i++){s.poly([3.4+i*4.1,y+h1-.4,7.2+i*4.1,y+h1-.4,5.3+i*4.1,y+h1+3],"t",i%2?2:3);s.poly([3.4+i*4.1,y+h1+o+.6,7.2+i*4.1,y+h1+o+.6,5.3+i*4.1,y+h1+o-2.4],"t",i%2?3:2)}}
 var tx="TACOS",tw=G?[]:[f===2?1:-1,f===5?3:-1,f===3?1:-1];if(!G)for(i=0;i<5;i++)for(var j=0;j<15;j++)if(LTR[tx[i]][j]==="1")s.dot(ESP?22.5-(i*4+j%3):3.5+i*4+j%3,y+3+Math.floor(j/3),"c",tw.indexOf(i)>=0?0:(i+f)%6===0?4:3,1);
 [7,17].forEach(function(x){var X=x;s.rect(X-.5,y-1,4,1.4,"x1",2);if(G){ojo(s,X-1,y-4,5,4,2,1,2,2,go?"#ff5a6a":YL);s.dots(x<10?[X-1,y-4,X,y-4,X+3,y-3]:[X+3,y-4,X+2,y-4,X-1,y-3],K)}else{s.ell(X+1.5,y-1.6,1.8,1.6,"x2",flat((f+(x>10?3:0))%6<4?3:1));if(f===1)s.dot(X+1,y-2,K)}})});
/* Globo Pícaro: se mece con el hilo en onda; al avisar se infla y se pone rojo */
A("globo",{v:1.1,m:"con",pal:{x1:"#2cf5ff",x2:"#ffd23c"}},function(s,f,T,p,go){var r=T===2?7.6:T?6.9:6.1,b=T?0:LT([0,-1,-1,0,1,1],f)*.7,y=(T===2?8.6:8.4)+b,m=T?"r":"g",ph=f*TAU/6,sx=T?0:Math.sin(ph)*.9;
 for(var i=0;i<8;i++)s.dot(9+Math.sin(i*.95-ph)*(T?.4:1.5)*Math.min(1,i/3)-sx*.2,y+r+3+i,"s",i%2?3:2,1);
 s.ell(9+sx,y,r,r+.9,m,sph(6.6+sx,y-3.6,r*1.36,r*1.4,p?.2:.04));s.ell(11+sx,y+r*.7,r*.5,1.3,m,1,{on:1,nocast:1});s.dots([5+sx,y-2,5+sx,y-3,6+sx,y-4,7+sx,y-5],W);
 s.poly([7.4+sx,y+r+2.8,10.6+sx,y+r+2.8,9+sx,y+r],m,1);
 if(!T)s.dots([5+sx,y+3,8+sx,y+5,12+sx,y+4],"x2",3);
 var ey=Math.round(y-2);if(T){ojo(s,6,ey,3,4,1,1,1,2);ojo(s,11,ey,3,4,1,1,1,2);bx(s,8,ey+5,4,p?3:2,K);s.dots([4,ey+4,5,ey+5,14,ey+4,13,ey+5],"#ffd0d0",3)}
 else{ojo(s,Math.round(6+sx),ey,2,3,1,1,1,2);ojo(s,Math.round(10+sx),ey,2,3,1,1,1,2);s.dots([7+sx,ey+4,8+sx,ey+5,9+sx,ey+5,10+sx,ey+4],K)}});
/* Carta Brava: naipe de lotería; gira de canto en 6 dibujos: El Sol, medio giro, canto, La Luna, medio giro, canto */
A("carta",{v:1.3,q:[0,0,1,2,3,3,4,5],m:"pap",pal:{x1:"#ff8a1f",x2:"#3a2a6a",x3:"#cbbcf2"}},function(s,f,T,p,go){var k=T?0:f,H=[8.4,5.4,1.6,8.4,5.4,1.6][k],back=k===3||k===4,y=T?2:[2,3,2,2,3,2][k],x0=11-H,w=H*2,P=back?"x2":"p";
 if(H<2){var o5=k===5;s.rect(9.6,y,3,22,"b",function(a){return a<10.6?(o5?3:4):a<11.6?2:0});s.rect(o5?11.6:9.6,y+1,1,20,o5?"x3":"p",o5?2:4,{on:1,nocast:1});s.dots(o5?[15,y+4,6,y+9,16,y+18]:[7,y+5,15,y+15,6,y+16],"y",o5?4:3,1);return}
 s.rect(x0+1,y+.6,w,22,"b",0);s.rect(x0,y,w,22,"b",2);s.rect(x0,y,w,1,"b",3,{on:1,nocast:1});s.rect(x0+1.4,y+1.4,w-2.8,19.2,P,function(a,c){var u=(a-x0)/w+(c-y)/44;return back?(u<.5?3:2):u<.45?4:u<1?3:2},{nocast:1});
 s.rect(x0+2.4,y+17.6,w-4.8,1.6,"b",back?3:1,{nocast:1});
 var cy=y+9.4,kx=H/8.4,i,a;
 if(back){s.fill(function(a,c){var u=(a-11)/kx,v=c-cy;return u*u+v*v<=30&&(u-3.4)*(u-3.4)+(v+.4)*(v+.4)>15},[4,cy-6,18,cy+6],"x3",function(a,c){var u=(a-11)/kx;return c<cy-1&&u<0?4:u<-3.4||c<cy+2?3:1},{nocast:1});bx(s,Math.round(11-3.6*kx),Math.round(cy-2),1,2,K);s.dots([11-3*kx,cy+2,11-2.2*kx,cy+2.6],K);s.dot(11-.6*kx,cy+.6,"x3",3);
  [[3.4,-3.4],[4.6,1.4],[2.4,3.8]].forEach(function(e,i){s.dot(11+e[0]*kx,cy+e[1],"y",4);if(!i&&kx===1)s.dots([11+e[0]-1,cy+e[1],11+e[0]+1,cy+e[1],11+e[0],cy+e[1]-1,11+e[0],cy+e[1]+1],"y",3)});return}
 for(i=0;i<8;i++){a=i*TAU/8+(f===1?.2:0);var lr=(i%2?6.2:7)+(T===2?1:0);s.poly([11+Math.cos(a-.3)*3.6*kx,cy+Math.sin(a-.3)*3.8,11+Math.cos(a)*lr*kx,cy+Math.sin(a)*lr,11+Math.cos(a+.3)*3.6*kx,cy+Math.sin(a+.3)*3.8],"x1",T?3:2,{nocast:1})}
 s.ell(11,cy,4.4*kx,4.5,"y",sph(11-1.8*kx,cy-2.4,5.8*kx,5.8,T?.35:.08),{nocast:1});
 if(kx<1){bx(s,9,Math.round(cy-1.6),1,2,K);bx(s,12,Math.round(cy-1.6),1,2,K);bx(s,10,Math.round(cy+1.4),2,1,K)}else{ojo(s,8,Math.round(cy-2),2,T?2:3,1,T?0:1,1,2,T?"#ff5a4a":0);ojo(s,12,Math.round(cy-2),2,T?2:3,1,T?0:1,1,2,T?"#ff5a4a":0);if(T)s.dots([7,cy-3.4,8,cy-3,14,cy-3.4,13,cy-3],K);bx(s,9,Math.round(cy+2),4,T?2:1,K);if(T)s.dots([9,cy+2,11,cy+2],W)}
 if(kx<1)cols(s,function(X){return X>13?1:0})});
/* Jarrito Loco: jarro de barro que se tambalea sobre su base; al avisar se echa atrás y hierve */
A("jarrito",{v:1.3,m:"bar"},function(s,f,T,p,go){var le=T?-2.2:LT([0,1,1.7,0,-1,-1.7],f),ho=!T&&(f===2||f===5)?-1:0,y=13.6+ho+(T?.4:0);
 s.fill(function(a,c){var dx=(a-18)/3.4,dy=(c-(y-.6))/4,r=dx*dx+dy*dy;return a>16&&r<=1&&r>=.32},[15,y-6,23,y+5],"j",function(a,c){return c<y-1.6?2:1});
 s.ell(10,y,T?7.8:7.2,6.3,"j",sph(7.4,y-3.2,9,8.2,.02));s.rect(6.4,y+5.2,7.4,1.8,"d",2);s.rect(6.2,y-9,7.8,4.2,"j",cyl(9.4,4.4,y-9,y-4,.05));s.rect(5.2,y-10,9.8,1.8,"j",function(a){return a<9?4:a<12?3:1});
 s.rect(6.4,y-10,7.4,1,"a",3,{nocast:1});for(var i=0;i<6;i++)s.dot(4+i*2.4,y-3+(i%2)*1,"w",3);s.rect(3,y+3.4,14,1,"d",2,{on:1,nocast:1});
 var ey=Math.round(y-1);ojo(s,8,ey,2,3,1,1,1,2,T?YL:0);ojo(s,13,ey,2,3,1,1,1,2,T?YL:0);if(T){s.dots([7,ey-1,8,ey-1,15,ey-1,14,ey-1],K);s.ell(17,y+1.6,1.8,1.8,"a",3);bx(s,10,ey+4,3,2,K);s.ell(8,y-11,1.9,1.5,"a",4);s.ell(12.4,y-11.4+(p?-1:0),2.1,1.8,"a",3);s.dots(p?[6,.6,14,1.4]:[9,.8,15,2.4],"a",4,1)}else{s.dots([10,ey+4,11,ey+4,12,ey+3],K);var d=LT([[14,-10],[15,-9],[16,-7],[4,-10],[3,-9],[2,-7]],f);s.dot(d[0],y+d[1]-1,"a",4)}
 filas(s,function(Y){return Y<y+5?le*(y+5-Y)/15:0})});
/* Tinaco Gruñón: escurre gota a gota y le brinca la tapa; al avisar se ladea y echa vapor; ataca rodando */
A("tinacoE",{v:1,m:"maq",pal:{x1:"#5ac8ff",x2:"#9aa0b8"}},function(s,f,T,p,go){
 if(go){var cx=11,cy=16,a=f*TAU/6;s.ell(cx,cy,10,10,"t",sph(cx-3.4,cy-4,13,13,.12));s.ell(cx,cy,7.6,7.6,"l",sph(cx-2.6,cy-3,10,10,.02),{nocast:1});s.ell(cx,cy,5.4,5.4,"t",2,{nocast:1});for(var i=0;i<4;i++){var q=a+i*TAU/4;s.dot(cx+Math.cos(q)*8.6,cy+Math.sin(q)*8.6,"b",4)}
  [[-.5],[.5]].forEach(function(o){var q=a+o[0]*1.5,X=Math.round(cx+Math.sin(q)*3.4-1),Y=Math.round(cy-Math.cos(q)*3.4-1);ojo(s,X,Y,3,3,1,1,1,1,HOT)});var m=[cx-Math.sin(a)*2.6,cy+Math.cos(a)*2.6];bx(s,Math.round(m[0]-1),Math.round(m[1]),3,1,K);s.dots([1,25,3,26,20,25],"x2",3,1);return}
 var le=T?-2:LT([0,.7,.9,0,-.7,-.9],f),li=T?-2:f===2?-1:0,y=5,gu=f===4&&!T;s.ell(11,26,8,1.4,"t",0);
 s.fill(function(a,c){var v=(c-6)/20,hw=v<.12?5.6+v*24:v>.92?8.4-(v-.92)*20:8.4;return c>=6&&c<26&&Math.abs(a-11)<=hw},[2,5,20,27],"t",function(a,c){var u=(a-11)/8.4,k=u<-.72?2:u<-.4?4:u<-.1?3:u<.45?2:u<.8?1:0;return(Math.floor(c)-9)%5===0&&c>9?Math.max(0,k-1):k});
 s.ell(11,6+li,6,1.8,"l",sph(9,4.6+li,7,2.6,.2));s.rect(8,3+li,6,2,"l",cyl(10,3.4,2+li,6+li,.2));if(li&&!T)s.dots([16,6,17,5],"x1",3,1);
 s.rect(19,20,2.6,1.6,"x2",3);s.rect(20,19,1.4,1,"x2",4);
 if(gu){bx(s,6,14,4,1,"#ffd23c");bx(s,12,14,4,1,"#ffd23c")}else{ojo(s,6,12,4,T?3:4,2,T?1:1,2,2,T?HOT:"#ffd23c");ojo(s,12,12,4,T?3:4,2,T?1:1,2,2,T?HOT:"#ffd23c")}s.dots([5,10,6,11,7,11,8,11,16,10,15,11,14,11,13,11],K);if(T){bx(s,7,18,8,3,K);s.dots([8,18,10,18,12,18,14,18,9,20,11,20,13,20],W)}else{bx(s,8,18,6,1,K);s.dots([7,19,14,19],K);s.dots([8,18,13,18],"b",4)}
 if(!T){if(f<5)s.rect(20,21.6+f*.9,1,f<2?1:2,"x1",3);s.rect(f===5?18:19,26,f===5?4:2,1,"x1",f===5?4:2)}else{s.dots(p?[3,2,2,4,18,1,19,3]:[5,1,3,3,17,2,20,2],"#d8d0ee",3,1)}
 if(le)filas(s,function(Y){return Y<25?le*(25-Y)/20:0})});
/* Sábana Traviesa: ropa tendida con viento; al avisar sube las dos puntas como brazos */
A("sabana",{v:1.2,m:"fan"},function(s,f,T,p,go){var ph=f*TAU/6,ar=T?(T===2?7:3):0;
 s.fill(function(a,c){var x=a-12,top=T?5+Math.max(0,3.4-Math.abs(x))*-.4:5+Math.abs(x)*.12,hw=T?(c<13?10.4:9-(c-13)*.2):7.6+(c-5)*.17,hem=20.4+Math.sin(a*.95-ph)*1.5;return c>=top&&c<=hem&&Math.abs(x)<=hw},[1,2,23,24],"w",function(a,c){var k=Math.sin(a*.8-ph*1);return(k>.55?4:k>-.35?3:k>-.8?2:1)-(c>17?1:0)});
 s.dots([6,9,17,8,7,17,18,16,12,18,5,13],"p",2);[[6,8],[16,8]].forEach(function(q){s.rect(q[0],T?3:3.6,2,3,"c",function(a,c){return a<q[0]+1?3:1})});
 var ey=T?9:10;[8,13].forEach(function(x){bx(s,x,ey,3,T?5:4,K);s.dot(x+(T?1:0),ey+1,T?HOT:W);if(T)s.dot(x+1,ey+2,HOT)});if(T){bx(s,10,ey+6,4,p?4:3,K)}else bx(s,11,ey+6,2,1,K);
 if(T){var u=p?-1:0;s.cap(4,8,2.4,4+u,1.7,"w",4,{ink:"b"});s.cap(20,8,21.6,4+u,1.7,"w",2,{ink:"b"})}else cols(s,function(X){return Math.sin(X*.42-ph)*.9})});
/* Torniquete: los tres brazos dan un tercio de vuelta en 6 cuadros (el ciclo cierra exacto) */
A("torniquete",{v:1.4,m:"maq",pal:{x1:"#5a6694"}},function(s,f,T,p,go){var C=T?"r":"g",AR=[0,1,2].map(function(i){var a=f*TAU/18+i*TAU/3+.3;return[14+Math.cos(a)*11.6,11.6+Math.sin(a)*4.2,Math.sin(a)]});
 function br(q){s.cap(14,11.6,q[0],q[1],1.4,"m",q[2]>0?function(a,c){return c<11.6+(q[1]-11.6)*Math.abs((a-14)/((q[0]-14)||1))?4:2}:1);s.ell(q[0],q[1],1.9,1.9,C,sph(q[0]-.6,q[1]-.8,2.2,2.2,.1))}
 AR.filter(function(q){return q[2]<=0}).forEach(br);
 s.poly([19,14,22,12.6,22,25,19,27],"b",0);s.rect(8,14,11,13,"b",function(a,c){return a<9.4?3:c<15?4:2});s.rect(7,25.4,13,1.8,"x1",1);s.rect(10,17,7,6,K,null,{fx:1});
 var x=11+(f%3);s.dots([x,18,x+1,19,x+2,20,x+1,21,x,22],C,4);if(T)s.dots([11,18,15,22,15,18,11,22],"r",4);s.dots([9,24,17,24],"m",3);
 s.ell(14,11.6,3.6,3,"x1",sph(12.6,10,4,3.6,.15));ojo(s,12,10,2,2,1,0,1,2,T?YL:0);ojo(s,15,10,2,2,1,0,1,2,T?YL:0);
 AR.filter(function(q){return q[2]>0}).forEach(br)});
/* Boleto Filoso: aletea como papel; al avisar se dobla en punta y su filo brilla; corta tieso */
A("boleto",{v:1.7,m:"pap",pal:{x1:"#c0506a"}},function(s,f,T,p,go){var ph=f*TAU/6;
 if(T||go){var x=go?0:T===2?-1:0;s.poly([2+x,3,14+x,3.4,21+x,7,14+x,10.6,2+x,11,5+x,7],"p",function(a,c){return c<7?3:1});s.poly([5+x,7,21+x,7,14+x,4.6],"w",3,{on:1,nocast:1});s.dots([15+x,4,17+x,5,19+x,6,20+x,7],W);ojo(s,10+x,5,2,2,1,0,1,2,HOT);s.dots([9+x,4,10+x,4],K);if(go)s.dots(f%2?[0,4,1,4,0,9]:[0,6,0,10,1,10],"w",3,1);else s.dots(p?[21,3,21,11]:[20,3,20,11],"w",4,1);return}
 s.rect(2,3.4,18,7.4,"p",function(a,c){return c<4.4?4:c>9.6?1:3});s.rect(15,3.4,5,7.4,"x1",function(a,c){return c<4.4?3:2},{nocast:1});for(var i=0;i<4;i++)s.dot(15,4.4+i*2,"p",0);s.del(2,7);s.del(19,7);
 s.rect(4,9,10,1,"x1",2,{on:1,nocast:1});s.dots([17,5,17,6,17,8,18,5,18,7,18,8],"w",3);ojo(s,6,5,2,3,1,1,1,2);ojo(s,11,5,2,3,1,1,1,2);s.dots([5,4,6,4,13,4,12,4],K);
 cols(s,function(X){return Math.sin(X*.36-ph)*1.35})});
/* Vagoncito: traquetea, le giran las ruedas y abre las puertas; adentro hay ojos */
A("vagon",{v:1.4,m:"maq",pal:{x1:"#e8f0f4",x2:"#9aa6c4"}},function(s,f,T,p,go){var b=LT([0,-1,0,0,-1,0],f),y=3+b,ab=T?0:LT([0,1,2,2,1,0],f);
 s.rect(3,15,24,2,"k",1);s.rect(2,y+1,25,12.4,"t",function(a,c){return c<y+2.4?4:c>y+11.6?0:a<4?3:a>25?1:2});s.rect(3,y,23,1.6,"x1",3);s.rect(2,y+8.4,25,1.6,"o",3,{on:1,nocast:1});
 [[4,5],[19,5]].forEach(function(q){s.rect(q[0],y+3,q[1],4,"g",function(a,c){return c<y+4?3:1},{nocast:1})});s.dots([5,y+3,6,y+3,20,y+3],"#a8d8ff",4);
 bx(s,11,y+2.6,6,10.6,"#0c0a1e");if(ab){var o=T?0:f===2||f===3;s.dots([12.5,y+6,14.5,y+6],YL);if(o)s.dots([12.5,y+7,14.5,y+7],"#c8a020")}s.rect(11-ab,y+2.6,3,10.6,"t",function(a,c){return a<11.6-ab?1:3},{ink:"pu"});s.rect(14+ab,y+2.6,3,10.6,"t",function(a){return a>15.6+ab?0:2},{ink:"pu"});s.rect(11.6-ab,y+4,1.6,3,"g",2,{nocast:1});s.rect(14.6+ab,y+4,1.6,3,"g",2,{nocast:1});
 s.rect(26,y+9.4,2.4,2.4,"y",flat(T?4:3));if(T){s.dots([29,y+9,29,y+11,29,y+10],YL);ojo(s,20,Math.round(y+3),3,3,1,1,2,2,HOT);ojo(s,24,Math.round(y+3),2,3,1,1,1,2,HOT)}
 [7.5,21.5].forEach(function(x){s.ell(x,17,2.3,2.2,"k",sph(x-1,15.8,2.8,2.8,.1));var a=f*TAU/6;s.dot(x+Math.cos(a)*1.2-.3,17+Math.sin(a)*1.2-.3,"x2",4)});if(f%3===1)s.dots([5,18,24,18],"y",4,1)});
/* Cursor Rebelde: flecha con canto que da brinquitos de clic; al avisar se clava y saltan los rayos */
A("cursor",{v:1.4,m:"vid",pal:{x1:"#8a7ac8"}},function(s,f,T,p,go){var b=T?(T===2?2:-1):LT([1,0,-1,-2,-1,0],f),w=T?0:LT([0,.8,1.2,.4,-.8,-1],f),y=b;
 s.poly([4,3+y,4,17+y,8,14+y,10.6,19.6+y,14,18+y,11.4,12.6+y,16.6,12.6+y],"x1",0);s.poly([3,2+y,3,16+y,7,13+y,9.6,18.6+y,12.8,17+y,10.4,11.6+y,15.6,11.6+y],"w",function(a,c){return a<4.6?4:a+c>21+y&&a>7?1:c>13+y?2:3});
 ojo(s,5,7+y,2,3,T?0:1,1,1,2,T?"#ff5a6a":0);ojo(s,8,7+y,2,3,T?0:1,1,1,2,T?"#ff5a6a":0);if(!T){s.dot(5,7+y,"#b8a8f0");s.dot(8,7+y,"#b8a8f0")}if(T)s.dots([4,6+y,5,6+y,10,6+y,9,6+y],K);bx(s,6,11+y,3,1,K);
 if(w)filas(s,function(Y){return Y>13+y?w*(Y-13-y)/5:0});
 if(T===2)s.dots(p?[1,1,0,4,4,0,8,1,11,3]:[2,2,1,5,5,1,7,2],"c",4,1);else if(f===0&&!T)s.dots([1,2,2,1,5,1],"c",4,1)});
/* Pop-up: ventana con bisel, sombra y cara; la barra de carga corre y la X late (ahí se le pega) */
A("popup",{v:1.1,m:"pap",pal:{x1:"#9a90c8",x2:"#3dff7a"}},function(s,f,T,p,go){var b=T?0:LT([0,-1,-1,0,0,0],f),y=2+b;
 s.rect(4,y+2,25,18.6,"x1",0);s.rect(2,y,25,19,"w",function(a,c){return a<3||c<y+1?4:a>25.8||c>y+17.8?1:3});s.rect(3,y+1,23,4,"b",function(a,c){return a<9?4:a<16?3:2},{nocast:1});s.dots([4,y+2,5,y+2,4,y+3,5,y+3],W);s.rect(8,y+2.4,8,1,"b",1,{nocast:1});
 s.rect(21,y+1,5,4,"r",flat(f%3===0||T?4:2),{nocast:1});s.dots([22,y+1.5,24,y+1.5,23,y+2.5,22,y+3.5,24,y+3.5],W);s.rect(18,y+2,2,2,"b",4,{nocast:1});
 s.rect(3,y+5,23,1,"x1",2,{nocast:1});var lx=LT([1,1,2,2,1,0],f),bl=f===5&&!T;
 [7,18].forEach(function(x){if(bl)bx(s,x,y+9,4,1,K);else{bx(s,x,y+7,4,4,K);bx(s,x+1,y+8,2,2,T?"#ff3d4d":"#2cf5ff");s.dot(x+(lx?1:0),y+7,W)}});
 if(T){s.dots([6,y+6,7,y+6,22,y+6,21,y+6],K);bx(s,11,y+10,6,3,K);s.dots([11,y+10,13,y+10,15,y+10],W)}else{bx(s,12,y+11,4,1,K);s.dots([11,y+10,16,y+10],K)}
 s.rect(5,y+14,19,3,"x1",1,{nocast:1});s.rect(6,y+15,17,1,K,null,FX);s.rect(6,y+15,T?17:3+f*2.8,1,T?"r":"x2",flat(3),{nocast:1})});
/* Spam: sobre con patitas; al brincar se le abre la solapa y se asoma la carta; al copiarse sale su doble */
A("spam",{v:1.6,m:"pap",pal:{x1:"#b8aedc",x2:"#ff4f6a"}},function(s,f,T,p,go){var q=salto(f,T,go,.55),h=T?7.4:Math.round(8*q[1]),y=12-h+Math.round(q[2]*.55),w=T?11:Math.round(11.6*q[0]/1.02),x=8-w/2,ab=!T&&f>1&&f<5;
 if(T===2){s.rect(x+3,y-4,w-1,h,"x1",2);s.rect(x+3,y-4,w-1,1,"w",3)}
 if(ab){s.poly([x,y+.4,x+w/2,y-3.4,x+w,y+.4],"x1",1);s.rect(x+2,y-1.6,w-4,3,"w",4)}
 s.dots(ab?[x+2,y+h+.6,x+w-3,y+h+.6]:[x+1,y+h+.2,x+2,y+h+.2,x+w-3,y+h+.2,x+w-2,y+h+.2],"x2",1);
 s.rect(x,y,w,h,"w",function(a,c){return a<x+1||c<y+1?4:c>y+h-1.2?1:3});if(ab){for(var i=0;i<4;i++)s.dots([x+1+i,y+1+i*.9,x+w-2-i,y+1+i*.9],"x1",1);s.rect(x+3,y-1,w-6,1,"x2",3,{nocast:1})}else{s.poly([x,y,x+w/2,y+h*.62,x+w,y],"x1",2);s.poly([x+1,y,x+w/2,y+h*.45,x+w-1,y],"w",4,{nocast:1})}
 s.rect(x+w-3,y+h-3,2,2,"x2",3,{nocast:1});var ey=Math.round(y+h*.44);ojo(s,Math.round(x+2),ey,2,2,1,0,1,2,T?"#ff5a6a":0);ojo(s,Math.round(x+w-5),ey,2,2,1,0,1,2,T?"#ff5a6a":0);if(T===2)s.dots([13,1,14,0,14,1,14,2,15,1],"y",4,1)});
/* Disco Rayado: gira el reflejo arcoíris; la cara va en la etiqueta y no se marea */
A("disco",{v:1.5,m:"vid",pal:{x1:"#ff4fd8",x2:"#ffd23c",x3:"#2cf5ff",x4:"#3dff7a",x5:"#5a4a8a"}},function(s,f,T,p,go){var a0=f*Math.PI/6,cx=12,cy=11.6;
 s.ell(cx+.8,cy+1,10,10,"c",0);s.ell(cx,cy,10,10,"c",sph(cx-4,cy-5,14,14,.02));
 function se(m,o,w,t){s.ell(cx,cy,9.4,9.4,m,function(x,y){var r=Math.hypot(x-cx,y-cy);return r>7.6?t+1:t},{nocast:1,clip:function(x,y){var a=Math.atan2(y-cy,x-cx)-a0-o;a=((a%Math.PI)+Math.PI)%Math.PI;return a<w}})}
 se("x1",0,.3,2);se("x2",.3,.26,2);se("x4",.56,.26,2);se("x3",.82,.3,2);
 s.ell(cx,cy,5.6,5.6,"c",1,{nocast:1});s.ell(cx,cy,5,5,T?"#ff3d4d":"x5",sph(cx-2,cy-2.4,6.4,6.4,T?.2:0),{nocast:1});
 ojo(s,9,10,2,3,T?0:1,1,1,2,T?YL:0);ojo(s,13,10,2,3,T?1:1,1,1,2,T?YL:0);s.dots(T?[8,8,9,9,15,8,14,9]:[9,9,14,9],K);bx(s,11,14,T?3:2,T?2:1,K);
 var r=Math.cos(a0)*7,q=Math.sin(a0)*7;s.dots([cx+r*.9,cy+q*.9,cx+r*1.1,cy+q*1.1],W);if(T)for(var i=0;i<8;i++){var a=i*TAU/8+(p?.39:0);s.dot(cx+Math.cos(a)*11,cy+Math.sin(a)*10.8,["x1","x2","x3","x4"][i%4],4,1)}});
/* Tragabits: puro hocico; mastica en 6 cuadros y los ojos rebotan; al avisar abre todo y jala aire */
A("traga",{v:1.3,m:"gel"},function(s,f,T,p,go){var o=T?8.6:LT([1,4,7,7.6,4,1.6],f),up=o*.35,cy=14-(T?.6:0),b=LT([0,0,-1,-1,0,0],f);
 pata(s,f,3,18,22,24.4,1.6,"p",T?0:2.4,1.8,0);pata(s,f,0,10,22,24.4,1.7,"p",T?0:2.4,1.8,1);
 s.ell(14,cy+1,11.2,9.2+up*.3,"p",sph(10,cy-4.6,14,12,.02));
 [[8.6,4.4-up*.5+b*.6],[16,3.6-up*.5-b*.6]].forEach(function(q,i){var X=Math.round(q[0]),Y=Math.max(1,Math.round(q[1]+1));s.ell(X+2,Y+2.4,3.2,3,"p",i?1:3);ojo(s,X,Y,4,4,T?2:f<3?1:2,1,2,3,T?YL:0);if(!T)s.dot(X+(f<3?1:2),Y+1,W)});
 var my=cy+3.4,hw=9.2;s.ell(15,my,hw,Math.max(1,o*.62),"#2a0a30",null,{fx:1,on:1,nocast:1});if(o>3){s.ell(15.6,my+o*.36,4.6,o*.24,"m",3,{on:1,onm:["#2a0a30"],nocast:1})}
 for(var i=0;i<5;i++){var x=9+i*2.8,k=Math.sqrt(Math.max(0,1-Math.pow((x+1-15)/hw,2)))*Math.max(1,o*.62);if(o<2){s.dot(x,my-.6,"t",3);continue}s.poly([x-.6,my-k-.2,x+2.2,my-k-.2,x+.8,my-k+2.6],"t",3,{nocast:1});s.poly([x+.6,my+k+.2,x+3,my+k+.2,x+1.8,my+k-2],"t",2,{nocast:1})}
 s.dots([6,cy-1,7,cy-2,22,cy+4],"p",4);if(T)s.dots(p?[26,10,27,14,26,18,1,12,1,17]:[27,12,26,16,27,20,0,14,2,19],"#d8b8ff",4,1)});
/* ================= MUNDO 2 ================= */
/* Algodón: las bolas de azúcar rebotan una tras otra sobre el palito */
A("algodon",{v:1.4,m:"mas"},function(s,f,T,p,go){var q=[0,-1,-2,-2,-1,0],b=q[f],b2=q[(f+5)%6],b3=q[(f+4)%6],w=LT([.6,0,-.3,0,.2,.8],f);
 s.poly([9.6,16+b,12.6,16+b,11.8,22.6+(b<-1?-1:0),10.4,22.6+(b<-1?-1:0)],"s",function(a){return a<11?3:1});
 s.ell(16,8+b2,4.6,4.2,"p",sph(14.4,5.6+b2,6,5.6,-.02));s.ell(6,8.4+b2,4.6,4.4,"c",sph(4.4,6+b2,6,5.6,.12));s.ell(11,5.4+b3,5,3.8,"c",sph(9,3+b3,6.4,5,.1));
 s.ell(11,11+b,8.2+w,6-w*.5,"p",sph(8,7+b,10.6,8,.06));s.dots([4,12+b,5,13+b,6,14+b,7,14+b,8,15+b,17,9+b,17,10+b,16,8+b],"p",1);s.dots([10,2+b3,11,1.6+b3,12,2+b3],"c",4);
 var ey=Math.round(9+b);ojo(s,7,ey,3,4,1,1,2,2);ojo(s,12,ey,3,4,1,1,2,2);s.dots([6,ey+4,15,ey+4],"#ff5ab0",3);s.dots([10,ey+4,11,ey+4],K);if(b<-1)s.dot(10,ey+5,"#ff5a8a",3);
 s.dots(LT([[2,3],[1,5],[2,16],[20,3],[21,5],[20,15]],f),"s",4,1)});
/* Patito de Feria: sube y baja en su riel; al avisar abre el pico y apunta */
A("patito",{v:1.2,m:"maq",pal:{x1:"#2c8ad8"}},function(s,f,T,p,go){var b=T?0:LT([0,1,2,2,1,0],f)*.9,ti=T?-1:LT([0,.6,1,0,-.6,-1],f),y=11.4+b;
 s.rect(9.4,y+3,2.4,20-y-2,"p",function(a){return a<10.4?3:1});s.poly([2,21,2,18.6,5,17.4,8,18.8,11,17.4,14,18.8,17,17.4,20,18.6,20,21],"x1",function(a,c){return c<18.6?4:c>20?1:2});
 s.poly([5,y-1.6,.8,y-4.6,2,y+1.6],"y",1);s.ell(9.6,y,7,4.8,"y",sph(7,y-3,9,6.6,.04));s.ell(15.4,y-5+(T?-.6:0),4.1,3.8,"y",sph(13.8,y-7,5.2,5,.12));
 s.ell(8.4,y+.2,3.4,3.2,W,null,{fx:1,on:1,nocast:1});s.ell(8.4,y+.2,2.6,2.4,"r",flat(p?4:2),{on:1,nocast:1});s.dot(8,y-.4,W);s.dot(8,y+.4,W);
 var ey=Math.round(y-6.6+(T?-.6:0));if(T){s.poly([18.6,y-6.6,23.4,y-8.4,19,y-4.4],"o",3);s.poly([18.6,y-4.8,23,y-2.6,18.4,y-3.4],"o",1);s.dot(20.6,y-5.4,p?"#fff36b":"#ff3d4d");ojo(s,15,ey,3,3,1,1,2,1,YL);s.dots([14,ey-1,15,ey-1,16,ey],K)}
 else{s.poly([18.4,y-6.4,23,y-4.4,18.4,y-3.2],"o",function(a,c){return c<y-4.6?3:1});if(f===5)bx(s,15,ey+1,3,1,K);else{ojo(s,15,ey,3,3,1,1,2,2);s.dot(15,ey+2,W)}}
 filas(s,function(Y){return Y<y+4?ti*(y+4-Y)/10:0})});
/* Calaverita: brinca tronando la quijada; la flor llega tarde */
A("calaverita",{v:1.9,m:"bar"},function(s,f,T,p,go){var q=salto(f,T,go,.55),rx=6.9*q[0],ry=5*q[1],cy=15-ry+q[2]+(T?.8:0),jw=T?2.4:LT([.4,0,1.4,2.4,1.6,.2],f),lg=LT([1,1,0,-1,-1.4,0],f);
 s.rect(10-3.6*q[0],cy+ry-1.6+jw,7.2*q[0],3,"w",function(a,c){return c>cy+ry+.4+jw?0:1});for(var i=0;i<3;i++)s.dot(7+i*2+.6,cy+ry-1.2+jw,W);
 s.ell(10,cy,rx,ry,"w",sph(7.4,cy-ry*.6,rx*1.36,ry*1.36,.04));s.rect(7,cy+ry-1.4,6,1.8,"w",2);s.dots([7,cy+ry,9,cy+ry,11,cy+ry],K);
 var ey=Math.round(cy-1.4),eh=ry>5?4:3;[[5,"p"],[11,"c"]].forEach(function(e){bx(s,e[0],ey,4,eh,K);s.del;s.rect(e[0]+1,ey+1,2,T?1:2,e[1],flat(4),FX2());if(T)s.rect(e[0]+1,ey+1,2,2,HOT,null,FX)});s.dots([10,ey+eh,9,ey+eh+.6,10,ey+eh+.6],K);
 s.dots([4,ey+eh,15,ey+eh],"p",3);var fy=cy-ry-.4+lg*.6;s.ell(10,fy+.6,3,1.6,"y",sph(9,fy-.6,3.6,2.6,.1));s.ell(6.4,fy+1.8,1.6,1.2,"p",3);s.ell(13.6,fy+1.8,1.6,1.2,"c",2);s.dot(10,fy+.4,"#ff8a1f",3)});
function FX2(){return{nocast:1,nol:1}}
/* Vela Viva: camina a brinquitos, la flama baila en 6 formas y la cera escurre; al avisar la flama crece */
A("vela",{v:1.4,m:"fan"},function(s,f,T,p,go){var h=T?0:LT([0,0,-1,-1,0,0],f),y=10+h+(T?1:0),fl=LT([0,.8,1.4,.4,-.8,-1.4],f),H=T===2?(p?9.4:8.4):T?6.6:LT([5.4,6.2,6.6,5.8,6.4,5],f),m=LT([3,2.6,2.8,3,2.6,2.6],f)+(T===2?1.4:0);
 s.rect(1.4,19.4,11.4,1.8,"#b8863a",function(a,c){return a<4?4:a<9?2:1});s.rect(3.6,y,7,20-y,"w",cyl(6,4,y,21,.1));s.ell(7,y,3.5,1.1,"w",4,{nocast:1});
 var d=(f*1.1);s.rect(3.6,y+1,1.4,2.6+d*.5,"w",4,{nocast:1});s.rect(9.2,y+1,1.4,1.6+((f+3)%6)*.7,"w",2,{nocast:1});
 s.cap(7,y,7+fl*.2,y-1.6,.4,K,2);s.poly([7-m,y-2.4,7-m*.8+fl*.4,y-H*.5-1,7+fl,y-1-H,7+m*.8+fl*.3,y-H*.45-1,7+m,y-2.4,7,y-.6],T===2&&p?"#ff4a2a":"o",function(a){return a<7?3:2},{nol:1});s.poly([7-m*.5,y-2.4,7+fl*.5,y-H*.62-.6,7+m*.5,y-2.4,7,y-1.2],"f",4,{nol:1,nocast:1});
 var ey=Math.round(y+3);if(f===5&&!T){bx(s,4,ey+1,2,1,K);bx(s,8,ey+1,2,1,K)}else{ojo(s,4,ey,2,3,1,1,1,2,T?"#ff8a3a":0);ojo(s,8,ey,2,3,1,1,1,2,T?"#ff8a3a":0)}if(T){s.dots([3,ey-1,4,ey-1,10,ey-1,9,ey-1],K);bx(s,6,ey+4,3,2,K)}else bx(s,6,ey+4,2,1,K)});
/* Luchadorcito: corre braceando con la capa al vuelo; al avisar se agacha y carga; ataca de tope volador */
A("luchadorcito",{v:1.8,m:"puf"},function(s,f,T,p,go){var ph=f*TAU/6;
 if(go){s.poly([9,10,1,7+(f%2),0,11,2,14-(f%2),9,14],"r",function(a,c){return c<10?2:1});s.cap(7,13.6,1.4,16,1.3,"t",1);s.cap(7,12.4,1,13,1.3,"t",2);s.ell(9,12.4,4.4,3.2,"k",sph(7.6,10,6,4.6,.06));s.rect(5,11,3,4,"t",2,{on:1});s.cap(11,14,15.4,16,1.2,"k",1);s.ell(14.6,10,4.4,4.2,"m",sph(13,7.6,6,5.6,.1));s.poly([12,6.4,16,5.4,18,7.6,14,9],"r",3,{on:1});ojo(s,15,9,3,3,1,1,2,1,YL);s.dots([14,8,15,8],K);s.dots(f%2?[0,4,1,4,0,17]:[1,5,0,18,1,18],"#e8e0ff",3,1);return}
 var b=T?2.4:LT([0,-1,-1,0,-1,-1],f),y=7+b;
 s.poly([7,11+b,3.6-Math.sin(ph)*.8,12+b,1.4+Math.sin(ph)*.9+(T?1.6:0),18+b*.4+Math.cos(ph)*.8,5.4,17+b*.4,8,14+b],"r",function(a){return a<4?1:2});
 if(T){s.cap(8,17,5.4,20.2,1.3,"t",1);s.cap(12,17,p?14.4:13.4,p?18.6:20.2,1.4,"t",2)}else{pata(s,f,3,11.4,16,20,1.2,"t",3,2.6,0,"r");pata(s,f,0,8.8,16,20,1.3,"t",3,2.6,2,"r")}
 s.ell(10,13.4+b*.8,4.6,3.6,"k",sph(8.4,11,6,5,.08));s.rect(5.6,15+b*.6,8.8,2,"t",function(a){return a<8?3:1});s.rect(9.4,15+b*.6,1.6,1.6,"#ffd23c",3,{nocast:1});
 var ar=paso(f,3);if(T){s.cap(6,12.4+b*.6,3,15,1.2,"k",2);s.cap(14,12.4+b*.6,16.6,15,1.2,"k",1);s.ell(3,15.4,1.6,1.5,"m",3);s.ell(16.8,15.4,1.6,1.5,"m",1)}else{s.cap(14,12.4+b,15.4+ar[0]*1.6,14.6+b-ar[1]*2,1.1,"k",1);s.cap(6.4,12.4+b,6-ar[0]*2,15+b-(1-ar[1])*.6,1.2,"k",3)}
 s.ell(10,y,5.4,5,"m",sph(7.6,y-3,7,6.8,.06));s.poly([7,y-4.4,10,y-6,13,y-4.4,11,y-1,10,y+.6,9,y-1],"r",3,{nocast:1});s.dots([5,y+2,6,y+3,14,y+2,13,y+3],"r",2);
 var ey=Math.round(y-1);ojo(s,6,ey,3,3,1,T?1:0,T?1:2,2,T?YL:0);ojo(s,11,ey,3,3,1,T?1:0,T?1:2,2,T?YL:0);bx(s,8,Math.round(y+3),4,1,T?W:"#7a3a3a")});
/* Tortilla Voladora: gira como disco, se ladea y se le mueven los tostados */
A("tortilla",{v:1.7,m:"mas"},function(s,f,T,p,go){var ry=LT([4.8,4.2,3.4,3.8,4.6,5.2],f),ti=LT([0,1.2,1.4,0,-1.2,-1.4],f),y=6.2;
 s.ell(11,y+1.4,9.8,ry,"b",2);s.ell(11,y,9.8,ry,"t",sph(8,y-ry*.8,14,ry*1.9,.16));
 for(var i=0;i<4;i++){var a=f*TAU/24+i*TAU/4+.5,X=11+Math.cos(a)*7.4,Y=y+Math.sin(a)*ry*.7;s.ell(X,Y,1.5,.9,"b",3,{on:1,nocast:1})}
 var ey=Math.round(y-1.8);ojo(s,7,ey,3,3,1,T?0:1,2,2,T?YL:0);ojo(s,12,ey,3,3,1,T?0:1,2,2,T?YL:0);s.dots(T?[6,ey-1,7,ey-1,15,ey-1,14,ey-1]:[],K);if(ry>4)bx(s,10,ey+4,2,1,K);
 cols(s,function(X){return ti*(X-11)/10})});
/* Masa: se arrastra estirando un brazo y jalando el resto; deja gota */
A("masa",{v:1.1,m:"mas"},function(s,f,T,p,go){var L=LT([6.6,7.6,8.6,8.8,7.8,6.8],f),lead=LT([0,1,2,1.4,.4,-.4],f),hh=LT([6.6,6,5.2,5,5.6,6.4],f),y=16.6-hh;
 s.fill(function(a,c){var u=(a-11-lead*.3)/L,v=(c-y)/hh,k=(a-(14.6+lead))/4.8,m=(c-13.2)/3.6,j=(a-(6-lead*.5))/4.6,n=(c-13.6)/3.2;return c<=17&&(Math.pow(Math.abs(u),2.2)+Math.pow(Math.abs(v),v>0?4:2)<=1||k*k+m*m<=1||j*j+n*n<=1)},[0,2,22,18],"m",function(a,c){var u=(a-11)/L,v=(c-y)/hh;return v<-.5&&u<.2?4:v<.1&&u<.5?3:v>.7||u>.85?1:u>.6?1:2});
 s.dots([6+lead*.3,y-1,7+lead*.3,y-2],W);[[5,14],[16,15],[12,15]].forEach(function(d,i){s.dots([d[0]+((f+i*2)%6>2?1:0),d[1],d[0]+1+((f+i*2)%6>2?1:0),d[1]],"m",0)});
 var ey=Math.round(y-1),X=Math.round(8+lead*.7);ojo(s,X,ey,3,3,1,1,2,2,T?YL:0);ojo(s,X+5,ey,3,3,1,1,2,2,T?YL:0);var ab=f===2||f===3;bx(s,X+2,ey+4,4,ab?2:1,K);if(ab)s.dots([X+3,ey+5,X+4,ey+5],"#ff8a8a",3);
 s.rect(2-(f>3?1:0),16,2,1,"m",1)});
/* Ajolotito: nada con la cola en onda y las branquias abriendo y cerrando */
A("ajolotito",{v:1.7,m:"gel"},function(s,f,T,p,go){var ph=f*TAU/6,a=LT([0,.8,1.2,.6,-.4,-.8],f);
 s.poly([6,6.6,1,4,.6,8,1.6,12.4,6,11],"g",function(x,c){return c<8?3:1});s.ell(7.6,9.6,5,2.9,"p",sph(6,7.8,6.4,4.2,.04));
 var q=paso(f,0);s.cap(5.6,12,4.6+q[0]*1.4,14,.8,"p",1);s.cap(9.4,12.4,10-q[0]*1.4,14.2,.8,"p",2);
 [[-3.4,3.4],[-1,3.8],[1.6,3.2]].forEach(function(b){s.cap(10.6,8+b[0]*.8,10.6-b[1]+Math.abs(a)*.4,8+b[0]*1.7-a,.8,"g",b[0]<0?3:1);s.cap(18.4,8+b[0]*.8,18.4+b[1]*.8-Math.abs(a)*.4,8+b[0]*1.7-a,.8,"g",b[0]<0?2:0)});
 s.ell(14.5,8.2,5.4,4.7,"p",sph(12.4,5.4,7.4,6.8,.14));
 if(f===4){bx(s,11,8,3,1,K);bx(s,16,8,3,1,K)}else{bx(s,11,7,2,3,K);bx(s,17,7,2,3,K);s.dot(11,7,W);s.dot(17,7,W)}s.dots([13,10,14,11,15,11,16,10],K);s.dots([10,10,19,10],"g",3);
 cols(s,function(X){return X<9?Math.sin(X*.5+ph)*(9-X)*.2:0})});
/* Mosco: alas que zumban, panza roja llena y popote al frente */
A("mosco",{v:3.4,m:"plu"},function(s,f,T,p,go){var w=LT([[-3.6,2.4],[-2.4,1.6],[-1,1],[.6,1.8],[-.6,1.2],[-2.8,2]],f),b=LT([0,0,-1,-1,0,0],f),y=7.4+b;
 s.ell(9.6,y+w[0]-.6,3.4,w[1]*.8,"w",1);s.ell(4.8,y+2,3.4,2.5,"r",sph(3.6,y+.4,4.4,3.6,.1));s.dots([3,y+1,6,y+3],"b",1);
 s.dots([6,y+4.4,5,y+5.4,9,y+4,9,y+5.2,8,y+5.8,11,y+3.8,12,y+4.8],"b",1);s.ell(8.6,y,2.8,2.4,"b",sph(7.6,y-1.2,3.4,3.2,.12));s.ell(11.6,y+.2,2.3,2.2,"b",sph(10.8,y-1,3,3,.2));s.cap(13.2,y+1.4,15.4,y+(T?1:3.6),.4,"w",3);
 ojo(s,11,Math.round(y-1),2,2,1,0,1,1,T?YL:"#ff8a8a");s.ell(6.6,y+w[0],3.8,w[1],"w",sph(5,y+w[0]-1,4.6,3,.1),{nol:1})});
/* Balón Neón: rueda y bota; los gajos giran 12° por cuadro (el ciclo cierra) y la cara no gira */
A("balon",{v:2,m:"maq",pal:{x1:"#2cf5ff"}},function(s,f,T,p,go){var q=LT([[1.07,.9,0],[1,1,0],[.96,1.03,-1],[1,1,-1.6],[.96,1.04,-.6],[1.02,.97,0]],f),rx=7.4*q[0],ry=7.2*q[1],cx=9,cy=16.6-ry+q[2],a0=f*TAU/30-.3;
 s.ell(cx,cy,rx,ry,"w",sph(cx-3.4,cy-4,rx*1.6,ry*1.6,.06));
 for(var i=0;i<5;i++){var a=a0+i*TAU/5,X=cx+Math.cos(a)*7.2*q[0],Y=cy+Math.sin(a)*7*q[1];s.ell(X,Y,2.5,2.4,"k",Y<cy-2?3:X>cx+3?1:2,{on:1,nocast:1});s.dot(cx+Math.cos(a+.63)*5.6*q[0],cy+Math.sin(a+.63)*5.4*q[1],"x1",3)}
 var ey=Math.round(cy-1.8);s.rect(5,ey-1,8,5,"w",3,{on:1,nocast:1});[5,11].forEach(function(x){bx(s,x,ey,2,3,T?HOT:K);s.dot(x,ey,T?YL:"#2cf5ff")});s.dots([4,ey-2,5,ey-1,6,ey-1,13,ey-2,12,ey-1,11,ey-1],K);bx(s,T?7:8,ey+4,T?4:2,1,K)});
/* Porrista: rutina de 6 tiempos con los pompones y brinco al centro */
A("porrista",{v:1.4,m:"con",pal:{x1:"#7a3a2a",x2:"#f4f0ff"}},function(s,f,T,p,go){var J=LT([0,0,-1,-2.4,-1,0],f),y=7+J,AA=LT([[2.6,16,19.4,16],[2.4,12,19.6,12],[3,6,19,6],[5,1.8,17,1.8],[2.4,7,19,13],[2.6,13,19,7]],f);
 var lu=J<-2?1:0;s.cap(9.4,18+J*.7,8.4-lu*2,22,1,"k",1);s.cap(12.6,18+J*.7,13.6+lu*2,22,1,"k",2);s.rect(7-lu*2,21,3,1.6,"x2",3);s.rect(12.4+lu*2,21,3,1.6,"x2",2);
 s.cap(8.4,12+J,AA[0]+1,AA[1]+J*.3,.9,"k",3);s.cap(13.6,12+J,AA[2]-1,AA[3]+J*.3,.9,"k",1);
 var sk=LT([0,.6,1,-.6,-1,0],f);s.poly([8,14+J,14,14+J,16.6+sk,18.6+J*.8,5.4+sk,18.6+J*.8],"b",function(a){return Math.floor(a)%3?2:1});s.rect(7.6,11+J,6.8,4,"b",function(a,c){return a<9.6?3:a>13?1:2});s.rect(7.6,12.6+J,6.8,1,"p",3,{nocast:1});
 s.ell(5.2,y-1+J*.3+Math.sin(f)*.6,1.8,2.6,"x1",1);s.ell(16.8,y-1-Math.sin(f)*.6,1.8,2.6,"x1",0);s.ell(11,y,4.7,4.5,"k",sph(9,y-2.4,6,6,.08));s.fill(function(a,c){return c<y-1.4+Math.abs(a-9)*-.12},[5,y-6,17,y],"x1",sph(9,y-4,6,3,.1),{onm:["k"],nocast:1});s.ell(11,y-3.4,5,2.2,"x1",sph(9,y-5,6,3.4,.1));s.dots([6,y-3,16,y-3],"b",3);
 var ey=Math.round(y-.6);if(f===3){s.dots([8,ey+1,9,ey,10,ey+1,12,ey+1,13,ey,14,ey+1],K)}else{ojo(s,8,ey,2,3,1,1,1,2);ojo(s,13,ey,2,3,0,1,1,2)}s.dots([8,ey+3,14,ey+3],"#ff7a8a",3);bx(s,10,ey+3,3,f>1&&f<5?2:1,"#8a2040");
 [[AA[0],AA[1]+J*.3,0],[AA[2],AA[3]+J*.3,1]].forEach(function(q){s.ell(q[0],q[1],2.9,2.7,"p",sph(q[0]-1.2,q[1]-1.4,3.6,3.4,.1));for(var i=0;i<5;i++){var a=i*TAU/5+f*.6+q[2];s.dot(q[0]+Math.cos(a)*3.2,q[1]+Math.sin(a)*3,"p",i%2?4:2)}})});
/* Glifo: bloque tallado que flota con canto; los guijarros orbitan; al avisar se abre en cuatro y brilla */
A("glifo",{v:1.1,m:"bar"},function(s,f,T,p,go){var y=LT([2,1.6,1,.6,1,1.6],f)+(T?.4:0),gl=T?"#ff4fd8":"g",gt=T?4:LT([2,3,4,4,3,2],f),a=f*TAU/6;
 function gu(back){for(var i=0;i<3;i++){var t=a+i*TAU/3,z=Math.sin(t);if((z<0)!==back)continue;var X=9.6+Math.cos(t)*8.6,Y=16.6+z*1.6;s.rect(X-.8,Y-.8,2,2,"s",back?1:3)}}
 gu(true);s.poly([16,1+y,18,2.4+y,18,15.4+y,16,14.6+y],"s",0);s.rect(3,14+y,13.6,1.4,"s",0);
 s.rect(3,y+.6,13,13.6,"s",function(x,c){return x<4||c<y+1.6?4:x>14.8||c>y+13?1:((x*7+c*3)|0)%11===0?1:2});s.rect(4.6,y+2.4,10,10.4,"s",1,{nocast:1});s.rect(5.4,y+3.2,9,9.4,"s",3,{nocast:1});
 s.rect(5,y+2.6,8,1,gl,gt,{nocast:1});s.rect(5,y+2.6,1,6,gl,gt,{nocast:1});s.rect(13,y+4.6,1,7.6,gl,gt,{nocast:1});s.rect(7,y+11.4,7,1,gl,gt,{nocast:1});
 var ey=Math.round(y+5);if(f===5&&!T)bx(s,7,ey+1,5,1,K);else{bx(s,6,ey-1,7,5,K);bx(s,7,ey,5,3,T?YL:W);bx(s,T?9:f<3?9:8,ey,2,3,K);s.dot(T?9:f<3?9:8,ey,T?"#ff4fd8":"#2cf5ff")}s.dots([7,ey+5,9,ey+5,11,ey+5],K);
 if(T){var g=T===2?1:0,Yc=y+7.4,k=s.sc;if(g){filas(s,function(Y){return Y<Yc?-1:1});bx(s,3,Math.round(Yc),14,1,p?W:"#ff4fd8");bx(s,9,Math.round(y+1),1,13,p?W:"#ff4fd8")}s.dots(p?[1,2,18,1,0,13,19,15]:[2,1,19,3,1,15,18,17],"#ff4fd8",4,1)}else gu(false)});
/* Jaguarcito: trota con la cola en onda; al avisar se agazapa y menea la cadera; ataca estirado con garras */
A("jaguarcito",{v:1.8,m:"puf",pal:{x1:"#f4e0b0"}},function(s,f,T,p,go){var b=T?3:go?-1:LT([0,-1,-1,0,-1,-1],f),y=10.4+b*.8,hx=T?18:go?19:17.6,hy=T?11.4:go?8:7.4+b,ph=f*TAU/6,wg=T?(p?-.8:.8):0;
 var px=4.6+wg,py=y-1;for(var i=1;i<5;i++){var X=4.6+wg-i*1.1,Y=y-1-i*(T?.8:go?.2:1.6)+Math.sin(ph-i)*.8;s.cap(px,py,Math.max(.9,X),Y,.9,"y",2);px=Math.max(.9,X);py=Y}s.dot(px,py-.4,"k",2);
 if(go){var e=f%2;s.cap(6,y+2,1.4,y+4+e,1.1,"y",1);s.cap(8,y+2,3.4,y+5-e,1.1,"y",2);s.cap(15,y+2,21,y+4+e,1.1,"y",1);s.cap(15,y+1.4,21.6,y+2-e,1.2,"y",3);s.dots([22,y+1-e,22.6,y+2.4-e,22,y+4+e],W)}
 else if(T){s.cap(6,14,7.4,16.4,1.2,"y",1);s.cap(15,14.6,18.4,16.4,1.2,"y",1)}else{pata(s,f,3,7.6,y+2,16,1,"y",2.6,2,0);pata(s,f,2,14.4,y+2,16,1,"y",2.6,2,0)}
 s.ell(10.4+wg*.4,y+(T?.6:0),go?8:7.2,T?3.2:go?3.4:4,"y",sph(8,y-2.6,9,5.4,.05));if(T)s.ell(6.4+wg,y-.6,3.6,3.2,"y",sph(5,y-2.6,4.6,4.4,.1));s.ell(11,y+3-(T?.6:0),5,1.2,"x1",2,{on:1,nocast:1});
 [[5,-1],[8,-2.6],[11,-1],[8,.6],[13,.8],[5.4,1.4]].forEach(function(q){s.dots([q[0],y+q[1],q[0]+1,y+q[1]],"k",3)});
 if(!T&&!go){pata(s,f,0,6.4,y+2.4,16.2,1.1,"y",2.6,2,2);pata(s,f,5,13.4,y+2.4,16.2,1.1,"y",2.6,2,2)}
 s.poly([hx-4,hy-2,hx-3.4,hy-5.6,hx-.4,hy-3],"y",3);s.poly([hx+.6,hy-3,hx+3,hy-5.4,hx+3.6,hy-1.6],"y",1);s.ell(hx,hy,4.6,3.8,"y",sph(hx-1.8,hy-2.4,5.8,5,.1));s.ell(hx+2.4,hy+1.6,2.2,1.6,"x1",3,{nocast:1});s.dot(hx+3.6,hy+.4,"#ff6a8a",2);
 var ey=Math.round(hy-1.2),X=Math.round(hx);ojo(s,X-2,ey,2,2,1,0,1,2,T||go?"#d6ff3a":0);ojo(s,X+1,ey,2,2,1,0,1,2,T||go?"#d6ff3a":0);s.dots([X-2,hy-3,X+1,hy-3],"k",2);if(go||T){bx(s,X+1,Math.round(hy+2),3,go?2:1,K);s.dots([X+1,hy+2,X+3,hy+2],W)}});
/* Nanobot: cangrejea con cuatro patitas; el núcleo parpadea; al copiarse se parte en dos */
A("nanobot",{v:2.4,m:"maq"},function(s,f,T,p,go){var b=LT([0,-1,0,0,-1,0],f),y=7.4+b,d=T?(T===2?2:1):0;
 [[4,-1,0],[6,-1,3],[10,1,1],[12,1,4]].forEach(function(l){var q=paso(f,l[2]);s.cap(l[0]+(l[1]<0?.6:-.6),y+3,l[0]+l[1]*1.6+q[0]*1.1,14-q[1]*1.8,.5,"m",l[1]<0?2:0)});
 [T?-d:0,d].forEach(function(o,i){if(!T&&i)return;var x=8+o;s.poly([x-4.4,y-2,x,y-5,x+4.4,y-2,x+4.4,y+2.4,x,y+5,x-4.4,y+2.4],"m",function(a,c){return a<x-1.4?(c<y?4:3):a<x+1.6?(c<y-2?4:2):c<y?1:0},{ink:"n"+i});s.ell(x,y,2.5,2.4,K,null,{fx:1,on:1,nocast:1});s.ell(x,y,1.7,1.7,"g",flat(T||f%3===0?4:f%3===1?3:2),{nol:1,nocast:1});s.dot(x-1,y-1,W)});
 s.cap(8,y-5,8+(f<3?.8:-.8),y-6.6,.4,"m",3);s.dot(8+(f<3?.8:-.8),y-7,"g",f%2?4:2)});
/* Probeta: el líquido se ladea al andar y suben burbujas; al avisar hierve en rojo y se le sale la espuma */
A("probeta",{v:1.5,m:"vid",pal:{x1:"#ff3d4d",x2:"#b87a4a"}},function(s,f,T,p,go){var b=T?0:LT([0,-1,-1,0,-1,-1],f),y=b,sl=T?0:LT([0,1,1.6,0,-1,-1.6],f),m=T?"x1":"a",top=(T?6:9.4)+b,j=p?1:0;
 pata(s,f,3,10,18+b,20.6,.8,"g",1.6,1.4,0);pata(s,f,0,6,18+b,20.6,.8,"g",1.6,1.4,1);
 s.rect(3.6+j,3+y,8.8,13,"g",function(a){return a<5+j?3:a>11+j?0:1});s.ell(8+j,16+y,4.4,3.4,"g",function(a){return a<5+j?3:a>11+j?0:1});
 s.fill(function(a,c){return a>4.6+j&&a<11.4+j&&c>top+sl*(a-8)/4&&(c<16+y||Math.pow((a-8-j)/3.4,2)+Math.pow((c-16-y)/2.6,2)<=1)},[3,3,14,20],m,function(a,c){return c<top+1.2+sl*(a-8)/4?4:a<6+j?3:a>10+j?1:2},{nocast:1});
 s.rect(5+j,4+y,1,9,"g",4,{nocast:1});s.rect(2.8+j,1.6+y,10.4,1.8,"g",function(a){return a<6?4:a<11?3:1});
 if(T){s.ell(6+j,2+y,2.2,1.6,"x1",3);s.ell(10+j,1.8+y,2.4,1.5,"x1",4);if(T===2)s.dots(p?[3,1,13,2,8,0]:[4,0,12,0,14,4],"x1",4,1)}else{s.rect(5.4,.4+y,5.2,1.8,"x2",function(a){return a<7?3:1});var u=17-f*1.5+b;if(u>top+1)s.dots([9,u,6,u+2.4],m,4)}
 var ey=Math.round(11+y);ojo(s,5+j,ey,2,3,1,T?0:1,1,2,T?YL:0);ojo(s,9+j,ey,2,3,1,T?0:1,1,2,T?YL:0);if(T)bx(s,7+j,ey+4,3,2,K);else bx(s,7,ey+4,2,1,K)});
/* Chispa: el rayo cambia de forma en cada cuadro; al avisar se encoge en bola; cae estirada */
A("chispa",{v:2.2,m:"fan"},function(s,f,T,p,go){
 if(T){var r=T===2?6:5;for(var i=0;i<8;i++){var a=i*TAU/8+(p?.39:0),l=r+(i%2?2.6:.8);s.poly([9+Math.cos(a-.4)*3,9+Math.sin(a-.4)*3,9+Math.cos(a)*l,9+Math.sin(a)*l,9+Math.cos(a+.4)*3,9+Math.sin(a+.4)*3],"y",i<4?1:3)}s.ell(9,9,4.8,4.8,"y",sph(7.4,7,6.4,6.4,.2));ojo(s,6,8,3,3,1,1,1,1,HOT);ojo(s,10,8,3,3,1,1,1,1,HOT);s.dots([5,7,6,7,12,7,13,7],K);return}
 var dz=LT([[0,0,0],[1,-1,.6],[-.6,1,-1],[.6,.4,1.2],[-1,-.6,0],[.4,1,-.8]],f),V=go?[1,1+f%2,9,2,8.6,5.4,15,6.6-f%2,17,17,7.6,11.6,8.6,9,2.4,8]:[9+dz[0],.4,14.6+dz[1]*.5,.4,11.6,5.6,16+dz[2]*.3,5.6+dz[0]*.4,5.4+dz[2],17.4,7.4,10.6,2.6+dz[1]*.4,10.6+dz[2]*.3];
 s.poly(V,"y",function(a,c){var u=a+c*.5;return u<9.6?4:u<13.4?3:u<16?2:1});ojo(s,7,go?6:6,2,3,1,1,1,2,go?HOT:0);ojo(s,11,go?6:6,2,3,1,1,1,2,go?HOT:0);s.dots([6,5,7,5,13,5,12,5],K);bx(s,8,10,2,1,K);
 var Z=LT([[2,4,3,5,2,6],[1,9,2,10,3,9],[3,14,4,13,5,14],[15,12,16,11,17,12],[16,8,15,7,16,6],[14,2,15,3,16,2]],f),Z2=LT([[16,14,15,13],[15,4,16,5],[16,9,15,10],[2,7,3,8],[3,13,2,12],[3,9,2,8]],f);s.dots(Z,"c",4,1);s.dots(Z2,"c",3,1)});
/* Foco: camina dando pasitos de rosca, el filamento parpadea; al avisar se sobrecarga y se cuartea */
A("foco",{v:1.3,m:"vid",pal:{x1:"#ffb02e"}},function(s,f,T,p,go){var b=T?0:LT([0,-1,-1,0,-1,-1],f),y=8+b,li=T?0:LT([0,.7,1,0,-.7,-1],f),w=T===2?.7:0,br=T?.3:LT([.12,.2,.05,.12,-.1,.08],f);
 s.poly([5,y+5,11,y+5,10.6,y+8,5.4,y+8],"g",1);s.rect(4.8,y+7,6.4,4.6,"b",function(a,c){return((c-y)|0)%2?(a<6?3:a<9?2:0):(a<6?4:a<9?3:1)});s.rect(6.4,y+11.4,3.2,1.6,"b",0);
 var q=paso(f,0),q2=paso(f,3);if(!T){s.dots([5+q[0],20-q[1],10-q[0]*.4+q2[0]*.6,20-q2[1]],"b",1)}else s.dots([4,20.4,11,20.4],"b",1);
 s.ell(8,y-.6,6.4+w,6.6+w,p?"#ffffff":"g",p?null:sph(5.6,y-4,8.4,8.6,br-.06),p?{fx:1}:{});s.dots([4,y-3,4,y-4,5,y-5],W);
 var ey=Math.round(y-2.4),L=T?HOT:"x1";[5,10].forEach(function(x){if(f===5&&!T){bx(s,x,ey+2,2,1,K);return}bx(s,x,ey,2,3,T?HOT:K);s.dot(x,ey,T?YL:W)});
 s.dots([6,y+4,6,y+3,7,y+2,8,y+3,9,y+2,10,y+3,10,y+4],L,T||f%3?4:2);if(T===2){s.dots([11,y-5,10,y-4,11,y-3,12,y-2,3,y+1,4,y+1,4,y+2],K);s.dots(p?[0,4,15,4,1,12,14,12]:[1,2,14,2,0,9,15,9],"x1",4,1)}else if(f<2)s.dots([0,6,1,1,15,6,14,1],"g",3,1);
 filas(s,function(Y){return Y<y+9?li*(y+9-Y)/15:0})});
/* Fragmento: cristal de cuatro caras que flota, se glitchea en rebanadas y trae astillas en órbita */
A("fragmento",{v:1,m:"vid"},function(s,f,T,p,go){var y=LT([0,-.6,-1,-1,-.6,0],f)+1.4,a=f*TAU/6;
 function as(back){for(var i=0;i<3;i++){var t=a+i*TAU/3,z=Math.sin(t);if((z<0)!==back)continue;var X=12+Math.cos(t)*10,Y=17+z*2.6+y-1;s.poly([X,Y-2,X+1.4,Y,X,Y+2,X-1.4,Y],i%2?"p":"g",back?1:4)}}
 as(true);s.poly([12,.6+y,4,9.6+y,12,12+y],"c",4);s.poly([12,.6+y,20,9.6+y,12,12+y],"c",2);s.poly([4,9.6+y,12,12+y,12,23+y,7,20+y],"c",2);s.poly([20,9.6+y,12,12+y,12,23+y,16.6,21+y],"c",0);s.cap(12,2+y,12,22+y,.4,"c",3,{on:1,nocast:1});s.dots([9,5+y,8,6+y,7,7+y],W);
 s.rect(3,(LT([6,9,13,17,20,10],f))+y,18,1,f%2?"g":"p",4,{on:1,nocast:1});
 bx(s,8,Math.round(9+y),8,6,K);s.rect(9,Math.round(9+y),6,f===4&&!T?1:5,"#ffe0ff",null,{fx:1,nocast:1});if(f!==4||T){var ex=T?11:LT([10,10,11,12,12,11],f);s.rect(ex,Math.round(9+y),3,5,T?HOT:"p",flat(T?3:2),{nocast:1});bx(s,ex+1,Math.round(10+y),1,3,K)}
 as(false);var gl=LT([0,0,2,0,-2,0],f),R=LT([0,0,6,0,18,0],f);if(gl||p)filas(s,function(Y){return p?(Math.floor(Y/3)%2?1:-1):Y>=R&&Y<R+2?gl:0})});
/* ================= ESBIRROS: mismo diseño, más cuadros =================
   Se dibuja el original y se le mueven filas y columnas antes de sacar contorno y luz, así el gesto queda nativo. */
var MN=N.J2&&N.J2.MIN||{};
/* fr: qué cuadro original usa cada uno de los 6 · pad: aire extra arriba y a los lados para brincar */
function Mi(id,o,g){var D=E[id];if(!D||D.ae)return;var d0=D.draw,fr=o.fr||[0,0,1,1,0,1],P=o.pad||[0,0];if(o.v)RT[id]=o.v;FAM[id]=o.m||"puf";D.min=1;D.pad=P;D.ae=1;
 D.draw=function(s,f,st){f=f|0;var te=/^tele/.test(st||""),goo=st==="go";if(!IN){if(!te)f=[0,1,3,4][((f%4)+4)%4];return d0.call(this,s,te?f:fr[f],st)}
  if(D.padOn){s.ox=P[0];s.oy=P[1]}d0.call(this,s,te?(f%3===2?1:0):fr[f%6],te?"tele":"");var T=te?(f%3?2:1):0,p=T&&f%3===2;g(s,f%6,T,p,goo,D.h,D.w);if(p)hot(s)};
 if(MN[id])MN[id].draw=D.draw}
/* brinco por filas: quita o mete renglones a media altura y sube el dibujo */
function hopF(yM,amp){return function(s,f,T,p,go,H){var Y=yM+(s.oy?s.oy:0),A=amp||3;if(T){if(p)filas(s,function(y){return y<Y?1:0});return}if(go){mete(s,Y,2);sube(s,2);return}
 if(f===0)quita(s,Y-1,2);else if(f===1)mete(s,Y,1);else if(f===2)sube(s,Math.round(A*.7));else if(f===3)sube(s,A);else if(f===4){mete(s,Y,1);sube(s,Math.round(A*.5))}else quita(s,Y-1,1)}}
/* trote: sube medio paso y ladea el torso */
function troteF(yP,k,b){return function(s,f,T,p,go){var y0=yP+(s.oy||0);if(T){if(p)filas(s,function(y){return y<y0?1:0});return}var l=LT([0,1,1,0,-1,-1],f)*(k==null?1:k),up=(b==null?1:b)&&(f===2||f===5);filas(s,function(y){return y<y0?l*Math.min(1,(y0-y)/y0*1.4):0});if(up)sube(s,1);if(go)filas(s,function(y){return y<y0?1:0})}}
/* flote: sube y baja, y opcionalmente ondea columnas */
function floteF(amp,wx,wa){return function(s,f,T,p,go,H,W0){var ph=f*TAU/6,u=LT([0,1,2,2,1,0],f)*(amp==null?.5:amp);if(wa)cols(s,function(x){return Math.sin(x*wx-ph)*wa});if(!T){if(Math.round(u))sube(s,Math.round(u))}else if(p)filas(s,function(y){return Math.floor(y/4)%2?1:0})}}
Mi("conito",{m:"maq",pad:[2,5]},hopF(9,3));Mi("calaquita",{m:"bar",pad:[2,5]},hopF(12,3));Mi("foquito",{m:"vid",pad:[2,4]},hopF(11,2));
Mi("dulcito",{m:"con",v:2,pad:[2,3]},function(s,f,T,p){var ph=f*TAU/6;cols(s,function(x){x-=2;return x<5?Math.sin(ph)*1.2:x>13?-Math.sin(ph)*1.2:0});if(!T)sube(s,LT([0,1,2,1,0,0],f));else if(p)filas(s,function(){return 1})});
Mi("satelitin",{m:"maq",fr:[0,0,1,1,0,1],pad:[1,2]},function(s,f,T,p){var a=LT([0,1,1,0,-1,-1],f);cols(s,function(x){x-=1;return x<11?-a*(11-x)/11:x>21?-a*(x-21)/11:0});if(f>1&&f<5)sube(s,1)});
Mi("vagoncito",{m:"maq",fr:[0,1,0,1,0,1],v:2},function(s,f,T,p){if(f===1||f===4||p)filas(s,function(y){return y<22?(f===1?1:-1)*.6:0});if(f===2||f===5)quita(s,f===2?15:20,1)});
Mi("archivito",{m:"pap",v:1.8,fr:[0,1,0,1,0,1],pad:[2,2]},function(s,f,T,p){var R=LT([0,4,0,8,0,11],f),d=LT([0,1,0,-1,0,1],f);if(f===2||f===4)sube(s,f/2);if(d||p)filas(s,function(y){y-=2;return y>=R&&y<R+2?(p?2:d):p&&y>9?-1:0})});
Mi("popupcito",{m:"pap",pad:[2,3]},function(s,f,T,p){if(!T){sube(s,LT([0,1,1,2,1,0],f));var R=LT([0,0,6,0,3,12],f);if(R)filas(s,function(y){return y>=R&&y<R+2?(f===4?-1:1):0})}else filas(s,function(y){return p?(y<10?1:-1):0})});
Mi("canastilla",{m:"maq",fr:[0,0,1,1,2,3],v:1.6,pad:[2,1]},function(s,f,T,p){var l=LT([0,1,2,0,-1,-2],f);filas(s,function(y){return y<20?l*(20-y)/18:0})});
Mi("velita",{m:"fan",fr:[0,1,1,0,3,3],pad:[2,1]},function(s,f){var l=LT([0,1,2.4,1.3,-1.3,-2.4],f);filas(s,function(y){return y<9?l*(9-y)/8:0})});
Mi("rudito",{v:1.7,pad:[2,2]},troteF(18,1.2));Mi("kilito",{m:"mas",v:2,pad:[2,2]},troteF(12,1.4));
Mi("lirio",{m:"mas",pad:[1,2]},floteF(.5,.45,.9));Mi("charal",{m:"gel",v:2.2,pad:[1,2]},function(s,f){var ph=f*TAU/6;cols(s,function(x){return Math.sin(x*.7+ph)*(x>6?1.3:.5)})});
Mi("abanderado",{v:1.7,pad:[2,2]},function(s,f,T,p){var ph=f*TAU/6;if(!T)cols(s,function(x){return x>14?Math.sin(x*1.2-ph)*1.1:0});else cols(s,function(x){return x>14&&p?1:0});if(!T&&(f===1||f===4))sube(s,1)});
Mi("serpentin",{m:"gel",v:2,pad:[1,2]},function(s,f){var ph=f*TAU/6;cols(s,function(x){return Math.sin(x*.55+ph)*(x<12?1.1:.5)})});
Mi("serpiseg",{m:"gel",fr:[0,0,1,1,1,0]},function(s,f){var y0=20;if(f===1||f===3)filas(s,function(y){return y<9?1:0});else if(f===5)filas(s,function(y){return y<9?-1:0});else if(f===2)quita(s,12,1);else if(f===4){quita(s,12,1);filas(s,function(y){return y<9?1:0})}});
Mi("enfermerobot",{m:"maq",fr:[0,1,0,1,0,1],pad:[1,2]},floteF(1));
Mi("memorin",{m:"pap",v:1.8,pad:[2,2]},function(s,f,T,p){sube(s,T?0:LT([0,1,1,2,1,0],f));var R=LT([0,5,0,10,0,8],f);if(R||p)filas(s,function(y){y-=2;return p?(Math.floor(y/3)%2?1:-1):y>=R&&y<R+2?(f===3?-1:1):0})});
Mi("ojito",{m:"gel",pad:[1,2]},function(s,f,T,p){if(f===4&&!T)s.ell(9,7.4,5,4.2,"#8a1040",sph(7,5,6,5,.05),{onm:["#f4ecf8","#ff3d6d","#ffffff","#1b1230"]});sube(s,T?0:LT([0,1,1,2,1,0],f));if(p)filas(s,function(){return 1})});
/* esbirros de los jefes amigos */
Mi("turbinita",{m:"maq",fr:[0,2/3,4/3,2,8/3,10/3],v:2.4},function(s,f,T,p){if(!T&&(f===2||f===5))filas(s,function(y){return y<20?(f===2?.6:-.6):0})});
Mi("tecnico",{v:1.7,pad:[1,2]},troteF(17,1));Mi("tanqueh",{m:"maq",v:1.2,pad:[2,1]},function(s,f,T){if(T)return;var l=LT([0,1,1,0,-1,-1],f);filas(s,function(y){return y<24?l*(24-y)/22:0});if(f===2||f===5)sube(s,1);else if(f===3)quita(s,21,1)});
Mi("viewer",{v:2,pad:[1,2]},troteF(15,1));Mi("dona",{m:"pap",fr:[0,1,1,0,3,2],v:1.7,pad:[1,2]},floteF(.8));
Mi("garabato",{m:"pap",pad:[2,4]},hopF(12,3));Mi("alux",{v:1.8,pad:[2,2]},troteF(15,1.2));
Mi("iguana",{v:1.6,fr:[0,0,1,1,0,1],pad:[1,2]},function(s,f,T,p,go){var ph=f*TAU/6;if(!T)cols(s,function(x){return x<13?Math.sin(x*.4+ph)*(13-x)*.13:x>22?LT([0,0,-.6,-.6,0,0],f):0});if(go&&f%2)sube(s,1)});
Mi("marquesitero",{v:1.5,m:"maq",pad:[1,2]},function(s,f,T,p){if(!T){cols(s,function(x){return x>11?LT([0,-1,0,0,-1,0],f):LT([0,0,-1,0,0,-1],f)});var aw=LT([0,1,1,0,-1,-1],f);filas(s,function(y){return y<8?aw:0})}else if(p)cols(s,function(x){return x>11?-1:0})});
Mi("habanerito",{m:"mas",v:2.2,pad:[2,3]},troteF(13,1.4));
/* ================= MUERTES POR FAMILIA =================
   6 cuadros por tipo, armados con los píxeles del propio bug (pedazos que vuelan) o dibujados (charco, humo, plumas).
   Se guardan en caché: cada muerte es un solo drawImage por cuadro. */
var MX=14,MA=16,MB=5,K0=1,MM=null;
function rn(n){var x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)}
function B6(w,h){var L=[];for(var i=0;i<6;i++){L.push({w:w+MX*2,h:h+MA+MB,d:new Uint8ClampedArray((w+MX*2)*(h+MA+MB)*4)})}return L}
function pn(b,x,y,c,a){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=b.w||y>=b.h)return;var i=(y*b.w+x)*4;b.d[i]=c[0];b.d[i+1]=c[1];b.d[i+2]=c[2];b.d[i+3]=a==null?255:a}
function bl(b,x,y,w,h,c){for(var j=0;j<h;j++)for(var i=0;i<w;i++)pn(b,Math.round(x)+i,Math.round(y)+j,c)}
function mz(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
/* bola de 3 tonos con luz arriba a la izquierda */
function bola(b,cx,cy,r,q){if(r<.6)return;for(var y=Math.floor(cy-r);y<=cy+r;y++)for(var x=Math.floor(cx-r);x<=cx+r;x++){var u=(x+.5-cx)/r,v=(y+.5-cy)/r;if(u*u+v*v>1)continue;var l=-u*.5-v*.7;pn(b,x,y,l>.35?q[2]:l>-.35?q[1]:q[0])}}
function elip(b,cx,cy,rx,ry,q){for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){var u=(x+.5-cx)/rx,v=(y+.5-cy)/ry;if(u*u+v*v>1)continue;pn(b,x,y,v<-.35?q[2]:v<.4?q[1]:q[0])}}
var OSC=[27,18,48],BL=[255,255,255],HU=[[92,80,128],[142,130,178],[196,186,222]];
/* color dominante del cuerpo (sin contorno) y su rampa */
function domi(P){var C={},m=null,n=0;for(var i=0;i<P.length;i++){var p=P[i],r=p[2],g=p[3],b=p[4],t=r+g+b;if(t<190||t>735)continue;var k=(r>>3)<<10|(g>>3)<<5|b>>3,v=C[k]=(C[k]||0)+1+(Math.max(r,g,b)-Math.min(r,g,b))/200;if(v>n){n=v;m=p}}var c=m?[m[2],m[3],m[4]]:[200,180,220],h=PX.ramp("#"+((1<<24)|(c[0]<<16)|(c[1]<<8)|c[2]).toString(16).slice(1));return[hx(h[1]),hx(h[2]),hx(h[4])]}
/* reparte los píxeles en pedazos y los mueve; cada pedazo se encoge hacia su centro (sin ruido suelto) */
function trozos(F,P,k,fid,mov,o){var b=F[k],W0=b.w,G=MM.G,j,p,q,i;
 if(!G){/* los pedazos se calculan una vez por muerte y sirven para sus 5 cuadros */G=MM.G=[];var ix={},gr=new Int16Array(W0*b.h);for(j=0;j<P.length;j++){p=P[j];var id=fid(p[0],p[1]);q=ix[id];if(!q){q=ix[id]={id:id,n:G.length+1,L:[],x:0,y:0,R:0};G.push(q)}q.L.push(p);q.x+=p[0];q.y+=p[1];gr[p[1]*W0+p[0]+1]=q.n}
  for(i=0;i<G.length;i++){q=G[i];q.x/=q.L.length;q.y/=q.L.length;q.D=[];q.I=[];q.E=[];for(j=0;j<q.L.length;j++){p=q.L[j];var e=Math.max(Math.abs(p[0]-q.x),Math.abs(p[1]-q.y)),c0=p[1]*W0+p[0]+1;q.D.push(e);q.R=Math.max(q.R,e);q.I.push(gr[c0-1]!==q.n);q.E.push(gr[c0+1]!==q.n)}}}
 for(i=0;i<G.length;i++){q=G[i];var m=mov(q.id,q.x,q.y,i,k),lim=(o.enc||[9,9,1.1,.8,.55,.32])[k]*q.R+.4,dx=MX+Math.round(m[0]),dy=MA+Math.round(m[1]),bo=o.bor&&k<5?(m[0]>0?q.I:q.E):null,lz=o.luz&&k<3?o.luz*(1-k/3):0;
  for(j=0;j<q.L.length;j++){if(q.D[j]>lim)continue;p=q.L[j];var X=p[0]+dx,Y=p[1]+dy;if(X<0||Y<0||X>=W0||Y>=b.h)continue;var z=(Y*W0+X)*4,d=b.d;if(bo&&bo[j]){d[z]=o.bor[0];d[z+1]=o.bor[1];d[z+2]=o.bor[2]}else{d[z]=p[2]+(255-p[2])*lz;d[z+1]=p[3]+(255-p[3])*lz;d[z+2]=p[4]+(255-p[4])*lz}d[z+3]=255}}}
function caeA(k,vx,vy,gv,piso,my){var t=k/5,y=vy*t+gv*t*t;if(piso!=null&&my+y>piso){y=piso-my}return[vx*t*(2-t),y]}
var DIE={
 /* papel: se rasga en cuatro con orilla blanca y cae meciéndose */
 pap:function(F,P,w,h){var cx=w/2,cy=h*.55;for(var k=K0;k===K0;k++)trozos(F,P,k,function(x,y){return(x<cx+[0,1,2,1,0,-1,-2,-1][y&7]?0:1)+(y<cy+[0,1,1,0,-1,-1][x%6]?0:2)},function(id,mx,my,i){var a=id&1?1:-1,b=id>1?1:-1,sw=Math.sin(k*1.5+i*1.7)*2;return[a*(k*1.7+1)+sw*(k>2?1:0),b*(k<3?k*1.1:3)+(k>2?(k-2)*(b<0?3:1.6):0)]},{bor:[255,250,240],enc:[9,9,9,1,.7,.42]});
  for(k=K0;k===K0;k++)for(var i=0;i<7;i++){var a=rn(i)*TAU,d=k*(1.6+rn(i+9)*1.2);if(k<5||i%2)bl(F[k],cx+MX+Math.cos(a)*d,cy+MA+Math.sin(a)*d*.7+k*k*.3,k<4?2:1,1,[244,236,226])}},
 /* vidrio: se estrella (grietas) y truena en astillas radiales con filo de luz */
 vid:function(F,P,w,h){var cx=w/2,cy=h*.45;for(var k=K0;k===K0;k++)trozos(F,P,k,function(x,y){var a=Math.atan2(y-cy,x-cx)/TAU*9+9.4,r=Math.hypot(x-cx,y-cy)>w*.27?1:0;return Math.floor(a)%9+r*9},function(id,mx,my,i){var a=Math.atan2(my-cy,mx-cx),d=k===1?1:k*(1.9+rn(i)*1.1);return[Math.cos(a)*d,Math.sin(a)*d*.8+(k>2?(k-2)*(k-2)*.9:0)]},{bor:[226,248,255],luz:.5,enc:[9,9,.9,.7,.5,.34]});
  for(k=K0;k===K0;k++)for(var i=0;i<8;i++){var a=i*TAU/8+rn(i)*.6,d=3+k*2.6;if((i+k)%3===0)continue;var X=cx+MX+Math.cos(a)*d,Y=cy+MA+Math.sin(a)*d*.8+k*k*.25;pn(F[k],X,Y,BL);if(k<4){pn(F[k],X+1,Y,[160,236,255]);pn(F[k],X,Y+1,[160,236,255])}}},
 /* gelatina: corona de gotas y charco que se consume */
 gel:function(F,P,w,h,q){var cx=w/2+MX,g=h+MA-2,r=w*.42;[null,[.95,.46],[1.25,.3],[1.35,.22],[1.1,.18],[.7,.12]].forEach(function(e,k){if(!e||k!==K0)return;var b=F[k],rx=r*e[0],ry=Math.max(1,h*.5*e[1]);elip(b,cx,g-ry+1,rx+1,ry+1,[OSC,OSC,OSC]);elip(b,cx,g-ry+1,rx,ry,q);if(k<4)bl(b,cx-rx*.5,g-ry*1.5+1,Math.max(1,rx*.3),1,q[2]);
   for(var i=0;i<9;i++){var u=i/8*2-1,t=k/5,vy=-(h*.75+rn(i+3)*h*.55),X=cx+u*r*(.7+t*1.5),Y=g-h*.2+vy*t*1.7+h*2.3*t*t,rr=[0,2.2,2,1.7,1.3,.8][k]*(.7+rn(i)*.6);if(Y>g-1){if(k<5)bl(b,X-1,g-(k<4?1:0),3,1,q[1]);continue}bola(b,X,Y,rr+(rr>1.2?.9:0),[OSC,OSC,OSC]);bola(b,X,Y,rr,q)}})},
 /* máquina: se desarma en placas, chispea en cruz y suelta humo */
 maq:function(F,P,w,h){var cx=w/2,cy=h*.5,c=Math.max(4,Math.round(w/4.2));for(var k=K0;k===K0;k++){for(var i=0;i<4;i++){if(k<2)continue;var r=[0,0,2.4,3.4,3,1.8][k]*(.75+rn(i+20)*.5)*Math.min(1.5,w/20);bola(F[k],cx+MX+(i-1.5)*w*.2+Math.sin(i+k)*1,cy+MA-k*1.7-rn(i)*3,r,HU)}
   trozos(F,P,k,function(x,y){return Math.floor(x/c)+Math.floor((y+(Math.floor(x/c)%2)*2)/c)*10},function(id,mx,my,i){var vx=(mx-cx)*1.5+(rn(i+5)-.5)*9,vy=-10-rn(i+2)*10;return caeA(k,vx,vy,26,h-2,my)},{enc:[9,9,1.1,.9,.7,.45]});
   if(k<5)for(i=0;i<6;i++){var a=i*TAU/6+rn(i)*.8,d=2+k*3,X=cx+MX+Math.cos(a)*d,Y=cy+MA+Math.sin(a)*d*.75;if((i+k)%2){pn(F[k],X,Y,BL);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){pn(F[k],X+o[0],Y+o[1],[255,214,70])});}else bl(F[k],X,Y,2,1,[255,150,40])}}},
 /* fantasma: se deshilacha en listones que suben y se adelgazan */
 fan:function(F,P,w,h){for(var k=K0;k===K0;k++)P.forEach(function(p){var y=p[1],hb=Math.floor(p[0]/4),in4=p[0]%4,fr=y/h,cut=[0,1.2,1,.82,.62,.42][k]+.1*Math.sin(hb*2.3);if(fr>cut||in4>=[4,4,3,3,2,1][k])return;var osc=p[2]+p[3]+p[4]<170;if(osc&&k>1)return;
   var dx=Math.sin(y*.5+k*1.2+hb*.7)*(.3+k*.42)+(p[0]-w/2)*k*.05,dy=-k*1.9-Math.abs(Math.sin(hb*1.9))*k*.8;pn(F[k],p[0]+MX+Math.round(dx),y+MA+Math.round(dy),mz([p[2],p[3],p[4]],k<4?[232,220,255]:[150,130,200],.1+k*.1))})},
 /* masa o fruta: se aplasta contra el piso y salpica trozos */
 mas:function(F,P,w,h,q){var cx=w/2+MX,g=h+MA-2;for(var k=K0;k===K0;k++){var b=F[k],ay=[0,.5,.26,.2,.16,.1][k],ax=[0,1.2,1.42,1.46,1.3,.9][k];if(k<4){P.forEach(function(p){var Y=g-(h-1-p[1])*ay,X=cx+(p[0]-w/2)*ax;pn(b,X,Y,[p[2],p[3],p[4]]);if(ax>1)pn(b,X+.6,Y,[p[2],p[3],p[4]])})}else elip(b,cx,g-1,w*.44*ax*.8,Math.max(1,h*ay*.5),q);
   for(var i=0;i<8;i++){var u=(i/7*2-1),t=k/5,X=cx+u*w*(.35+t*.62),Y=g-2-(h*(.5+rn(i)*.6))*t*2.2+h*2.4*t*t;if(Y>g)Y=g;var z=k<3?3:k<5?2:1;bl(b,X-1,Y-1,z+1,z,OSC);bl(b,X-1,Y-1,z,Math.max(1,z-1),i%3?q[1]:q[2])}}},
 /* barro, hueso o piedra: se parte en tepalcates que caen, rebotan y levantan polvo */
 bar:function(F,P,w,h,q){var cx=w/2,cy=h*.5;for(var k=K0;k===K0;k++){trozos(F,P,k,function(x,y){var a=Math.floor((Math.atan2(y-cy,x-cx)/TAU+.5)*5.999+Math.sin(y*.9)*.25);return a+(Math.hypot(x-cx,y-cy)<w*.2?10:0)},function(id,mx,my,i){var m=caeA(k,(mx-cx)*1.7+(rn(i)-.5)*6,-6-rn(i+4)*7,24,h-3,my);if(k===4)m[1]-=2;return m},{bor:mz(q[0],OSC,.3),enc:[9,9,1.1,.9,.72,.5]});
   for(var i=0;i<5;i++){var r=[0,1,2,2.4,1.8,1][k];bola(F[k],cx+MX+(i-2)*(w*.16+k*1.3),h+MA-3-(i%2)*1.4-k*.4,r,[mz(q[0],HU[0],.5),mz(q[1],HU[1],.5),mz(q[2],HU[2],.5)])}}},
 /* plumas: nube chica y plumas que bajan meciéndose */
 plu:function(F,P,w,h,q){var cx=w/2+MX,cy=h*.55+MA,s=Math.min(1,w/22);for(var k=K0;k===K0;k++){var b=F[k];for(var i=0;i<5;i++){var a=i*TAU/5+.4,d=k*1.7*s;bola(b,cx+Math.cos(a)*d,cy+Math.sin(a)*d*.7,[0,3.6,3.4,2.6,1.7,.8][k]*s,HU)}
   for(i=0;i<7;i++){var u=i/6*2-1,sw=Math.sin(k*1.3+i*1.9),X=cx+u*(w*.3+k*2.2)+sw*1.6,Y=cy-4-rn(i)*5-(k<3?k*2.4:7.2)+(k>2?(k-2)*3.4:0),c=i%3===0?[255,79,216]:i%2?q[2]:q[1];for(var j=0;j<(k<5?4:2);j++){pn(b,X+(sw>0?j:-j),Y+j*.6,j===3?q[0]:c);if(j&&j<3)pn(b,X+(sw>0?j:-j),Y+j*.6-1,c)}}}},
 /* fiesta: truena en confeti y serpentina */
 con:function(F,P,w,h,q){var cx=w/2+MX,cy=h*.45+MA,C=[[255,79,216],[255,210,60],[44,245,255],[61,255,122],[255,154,31]];for(var k=K0;k===K0;k++){var b=F[k],t=k/5;if(k<3)for(var i=0;i<8;i++){var a=i*TAU/8+.2,r0=k*3,r1=k*3+4-k;for(var r=r0;r<r1+2;r++)pn(b,cx+Math.cos(a)*r,cy+Math.sin(a)*r*.85,k===1?BL:q[2])}
   if(k===1)bola(b,cx,cy,w*.24,[q[1],q[2],BL]);
   for(i=0;i<22;i++){var a2=rn(i)*TAU,v=6+rn(i+40)*13,X=cx+Math.cos(a2)*v*t*(2-t),Y=cy+Math.sin(a2)*v*.8*t*(2-t)-3*t+12*t*t;if(k===5&&i%2)continue;var fl=(i+k)%3;bl(b,X,Y,fl===0?2:1,fl===1?2:fl===2?1:2,C[i%5])}
   for(i=0;i<3;i++)for(var j=0;j<6-(k>3?3:0);j++)pn(b,cx+(i-1)*(4+k*2.2)+Math.sin(j*1.3+k+i)*1.6,cy-6+j+k*1.6,C[(i*2+1)%5])}},
 /* bicho: estrella de golpe, el cuerpo se va en bolitas de humo y pelusa de su color */
 puf:function(F,P,w,h,q){var cx=w/2+MX,cy=h*.55+MA,s=Math.min(1.5,w/21);for(var k=K0;k===K0;k++){var b=F[k];if(k===1){P.forEach(function(p){pn(b,p[0]+MX,p[1]+MA,mz([p[2],p[3],p[4]],BL,.55))});for(var i=0;i<4;i++){var a=i*TAU/4+TAU/8;for(var r=w*.3;r<w*.3+6;r++){pn(b,cx+Math.cos(a)*r,cy+Math.sin(a)*r,BL);if(r<w*.3+3)pn(b,cx+Math.cos(a)*r+1,cy+Math.sin(a)*r,[255,226,120])}}continue}
   for(i=0;i<7;i++){var a2=i*TAU/7+k*.18,d=(1.6+k*1.9)*s,R=[0,0,4.6,3.9,2.7,1.3][k]*s*(i%2?1:.78);bola(b,cx+Math.cos(a2)*d,cy+Math.sin(a2)*d*.72-k*.5,R,i%3===0?[q[0],q[1],q[2]]:HU)}
   for(i=0;i<6;i++){var a3=i*TAU/6+.5,d3=(4+k*2.6)*s,z=k<4?2:1;bl(b,cx+Math.cos(a3)*d3,cy+Math.sin(a3)*d3*.75+k*k*.18,z,z,i%2?q[2]:q[1])}}}};
/* extra de reparto de familias para los que no lo dicen */
var MC={},MN2=0,MV=[],mT=0;
/* cada cuadro se arma hasta que se necesita: así una muerte nueva reparte su costo en 0.4 s */
function muerte(src,fam){var w=src.width,h=src.height,d=src.getContext("2d",{willReadFrequently:true}).getImageData(0,0,w,h).data,P=[],x,y;for(y=0;y<h;y++)for(x=0;x<w;x++){var i=(y*w+x)*4;if(d[i+3]>90)P.push([x,y,d[i],d[i+1],d[i+2]])}
 return{w:w+MX*2,h:h+MA+MB,sw:w,sh:h,P:P,q:domi(P),fam:fam,c:[],n:0}}
function mcu(M,k){if(M.c[k])return M.c[k];var P=M.P,b={w:M.w,h:M.h,d:new Uint8ClampedArray(M.w*M.h*4)},F=[];F[k]=b;
 if(!k)P.forEach(function(p){pn(b,p[0]+MX,p[1]+MA,mz([p[2],p[3],p[4]],BL,p[2]+p[3]+p[4]<150?.5:.86))});else{K0=k;MM=M;try{(DIE[M.fam]||DIE.puf)(F,P,M.sw,M.sh,M.q)}catch(e){if(!AE.err2){AE.err2=1;console.warn("muerte",M.fam,e)}}}
 var c=document.createElement("canvas");c.width=b.w;c.height=b.h;var g=c.getContext("2d"),im=g.createImageData(b.w,b.h);im.data.set(b.d);g.putImageData(im,0,0);if(++M.n===6)M.P=M.G=null;return M.c[k]=c}
AE.muerte=function(id,mod,ver){var M=muerte(AE.fr(id,0,mod,ver),FAM[id]||"puf");return[0,1,2,3,4,5].map(function(k){return mcu(M,k)})};AE.fam=FAM;AE.MV=MV;
/* ================= REDIBUJADOS (28 dic): los que no se entendían en el teléfono ================= */
function tam(id,w,h){var D=E[id];if(D){D.w=w;D.h=h}}
/* Chispín: hurón de rayo; se ve la cabeza, las orejas y la cola en zigzag desde lejos */
tam("veloz",28,20);A("veloz",{v:2.3,m:"puf",pal:{x1:"#ff7a3c"}},function(s,f,T,p,go){var b=T?1.2:LT([0,-1,-1.4,0,-1,-1.4],f),L=T?-1.6:0,w=LT([0,1,2,1,0,-1],f),y=11+b;
 s.poly([8,y-2,3.4,y-3.4+w*.4,5.4,y-6+w*.5,0,y-9.4+w,3.6,y-9+w,8.4,y-7.6+w*.6,6.6,y-4.4,10,y-3.4],"b",function(a,c){return c<y-6?4:3});
 pata(s,f,3,10,y+2,17.6,1.1,"b",T?1:go?4.4:3.4,2.8,0);pata(s,f,1,16,y+2,17.6,1.1,"b",T?1:go?4.4:3.4,2.8,0);
 s.ell(12.4+L*.4,y,6.6,go?3.4:3.9,"b",sph(10.6,y-2.4,7.4,4.8,.1));s.ell(12.6+L*.4,y+2.2,4.4,1.5,"t",3);
 pata(s,f,0,9,y+2.4,18,1.2,"b",T?1:go?4.4:3.4,2.8,2);pata(s,f,4,15.4,y+2.4,18,1.2,"b",T?1:go?4.4:3.4,2.8,2);
 var hx1=19.4+L,hy=y-3.4+(T?1.4:0);s.poly([hx1-3.6,hy-2.4,hx1-5.4,hy-7.6,hx1-.6,hy-4],"b",2);s.poly([hx1+.2,hy-3.4,hx1+.6,hy-8.4,hx1+3.4,hy-3],"b",3);s.poly([hx1+.9,hy-3.6,hx1+1.1,hy-6.4,hx1+2.4,hy-3.4],"x1",3);
 s.ell(hx1,hy,4.9,4.3,"b",sph(hx1-1.6,hy-2,5.6,5,.12));s.ell(hx1+3,hy+1.8,2.6,1.9,"t",3);s.dot(hx1+5,hy+.6,K);
 ojo(s,hx1-.4,hy-2,3.4,3.4,T?1:1.2,T?1:.8,1.6,T?1.4:2,T?YL:0);s.rect(hx1-2.6,hy+1,1.6,1,"x1",3,FX);if(T)s.cap(hx1-1,hy-3.4,hx1+3,hy-2,.5,K,0);if(go||T)bx(s,hx1+2,hy+2.6,2.4,1,K)});
/* Mosquito: panza roja llena, alas claras y trompa larga */
tam("mosco",28,22);A("mosco",{v:3.4,m:"plu"},function(s,f,T,p,go){var w=LT([[-5,3],[-3.6,2.2],[-1.4,1.2],[1.6,2.4],[-.4,1.4],[-3.6,2.4]],f),y=11+LT([0,-1,-1,0,1,1],f);
 [[8,-1],[11,0],[14,1]].forEach(function(q,i){s.cap(q[0]+3,y+2,q[0]+(f%2?.6:0),y+7+i%2,.45,"#3a3458",2);s.cap(q[0]+(f%2?.6:0),y+7+i%2,q[0]-1.4,y+9.4,.4,"#3a3458",2)});
 s.ell(12.6,y-3+w[0],2.6,Math.max(1.2,w[1]*1.6),"#8ec8f0",2,{nol:1});
 s.ell(7.6,y+1.4,5.2,3.6,"#e83048",sph(5.8,y-.4,6,4.6,.2));s.rect(5.4,y-2,1.2,7,"#a01838",2,{on:1,onm:["#e83048"]});s.rect(8.6,y-2,1.2,7,"#a01838",2,{on:1,onm:["#e83048"]});s.dot(5,y-.4,"#ffc0c8");
 s.ell(14,y-.4,3.4,3,"#6a6090",sph(12.8,y-1.8,4,4,.1));s.ell(18.6,y+.2,3,2.8,"#6a6090",sph(17.6,y-1,3.6,3.4,.2));s.cap(21,y+1,T?27.4:26.4,y+(T?2:3.4),.55,"#d8d0f0",T?4:3);s.cap(19,y-2.4,20.6,y-5,.4,"#3a3458",3);
 ojo(s,18,y-2,3,3.2,T?1:1.4,1,1.4,1.6,T?YL:"#ff6a5a");s.dot(18,y-2,"#ffe0d8");
 s.ell(12.4,y-3+w[0]*1.1,4.4,Math.max(1.4,w[1]*1.5),"#c8ecff",sph(11,y-4+w[0],5,4,.2),{nol:1})});
/* Paloma: gris clara, pecho tornasol y alas que sí aletean */
tam("paloma",34,26);A("paloma",{v:2.2,m:"plu",pal:{x1:"#c8d0e8"}},function(s,f,T,p,go){var a=T?-7:go?5:LT([-8,-4,2,6,3,-4],f),y=15+(T?1:go?0:LT([1,.4,-.6,-1,0,.8],f)),t=go?1:0;
 s.poly([4,y+1,0,y+3,1,y+5.4,9,y+3.4],"g",function(x){return x<3?1:2});s.poly([15,y-2,9,y-2+a*1.1,14,y-3+a*1.3,19,y-1],"g",1);
 s.cap(14,y+4,13,y+8.4,.7,"o",2);s.cap(17,y+4,17.4,y+8.4,.7,"o",3);s.rect(12,y+8,3,1,"o",2);s.rect(16.4,y+8,3,1,"o",3);
 s.ell(14.6,y+.6,8.4,4.9,"g",sph(11.6,y-2,9.4,6,.12));s.ell(20.6,y-.4,3.8,4,"n",function(x,c){return c<y-1.6?3:2});s.ell(21.4,y+1.4,3,2.4,"p",function(x){return x<21?2:3});
 s.ell(24,y-5.4,4.2,3.9,"x1",sph(22.6,y-7.2,5,4.6,.15));s.poly([27.4,y-6,33,y-4.4,27.4,y-3.4],"o",function(x,c){return c<y-4.6?3.6:2});s.rect(26.4,y-6.6,2,1.4,"#ffffff",3);
 ojo(s,23.6,y-7.4,3.4,3.4,T?1.2:1.4,1,1.6,1.8,T?YL:"#ffb84a");
 s.poly([11,y-2,4,y-1+a,6,y-2.4+a*1.25,11,y-2.6+a*1.35,17,y-2+a*.6,19,y],"x1",function(x,c){return a<0?(c<y+a*.8?3.6:2.2):(c>y+a*.7?1.4:2.4)});s.cap(6,y-1.4+a,15,y-1+a*.5,.6,"g",1);s.cap(8,y-.6+a*.6,16,y-.4,.6,"g",1);
 if(f===2||T===2){s.rect(3,y-4,5,1,"n",3,FX);s.rect(20,y+6,6,1,"p",3,FX)}});
/* Piñatín: piñata de estrella con patitas, contenta de que no la alcances */
tam("pinatin",34,36);A("pinatin",{v:2,m:"con"},function(s,f,T,p,go){var C=["c","b","a","g","v"],b=LT([0,-1.4,-2,0,-1.4,-2],f),cx=17,cy=16+b,r=LT([0,.05,.08,0,-.05,-.08],f);
 pata(s,f,3,14,cy+9,33.6,1.2,"o",3,3,2);pata(s,f,0,20,cy+9,33.6,1.2,"o",3,3,2);
 for(var i=0;i<5;i++){var a=i/5*TAU-1.571+r,x=cx+Math.cos(a)*15,y=cy+Math.sin(a)*14.4,q=C[i];s.poly([cx+Math.cos(a-.5)*8,cy+Math.sin(a-.5)*8,x,y,cx+Math.cos(a+.5)*8,cy+Math.sin(a+.5)*8],q,function(X,Y){return Y<cy-3?3.4:X>cx+5?1.6:2.4});
  s.cap(cx+Math.cos(a-.36)*10.4,cy+Math.sin(a-.36)*10.4,cx+Math.cos(a+.36)*10.4,cy+Math.sin(a+.36)*10.4,.8,"#ffffff",3);s.cap(x,y,x+Math.sin(f+i)*1.4,y+4,.7,C[(i+2)%5],3);s.cap(x,y,x-1.6,y+3.4,.6,C[(i+3)%5],2)}
 s.ell(cx,cy,9,9,"c",sph(cx-3,cy-4,10,10,.12));for(i=-1;i<2;i++)s.rect(cx-9,cy+i*5.4-1,18,2,["a","#ffffff","b"][i+1],i<0?3:2.4,{on:1,onm:["c"]});
 ojo(s,cx-5.4,cy-4,4,4.6,T?1:1.8,1.2,1.8,2.2,T?YL:0);ojo(s,cx+1.6,cy-4,4,4.6,T?1:1.8,1.2,1.8,2.2,T?YL:0);s.poly([cx-3,cy+2.4,cx+4,cy+2.4,cx+.6,cy+5.4],K,0);s.rect(cx-1,cy+2.4,3,1,"#ffffff",4,FX)});
/* Boleto: boleto del metro con banda negra y orilla de sierra */
tam("boleto",28,24);A("boleto",{v:1.7,m:"pap",pal:{x1:"#3a2a4a",x2:"#e84a78"}},function(s,f,T,p,go){var b=T?1:LT([0,-1,-1.6,0,-1,-1.6],f),y=3+b,k=go?3:T?-1:LT([0,.6,1,0,-.6,-1],f),i;
 if(!go){pata(s,f,3,10,y+15,21.6,1.1,"x1",2.6,2.4,2);pata(s,f,0,18,y+15,21.6,1.1,"x1",2.6,2.4,2)}
 s.poly([3+k,y,25+k,y,24-k*.4,y+15,2-k*.4,y+15],"w",function(X,Y){return Y<y+2?4:X>21?2:3});for(i=0;i<6;i++)s.poly([2.6+i*3.7,y+14.6,4.4+i*3.7,y+17.6+(go?1:0),6.2+i*3.7,y+14.6],"#e8eeff",i%2?3.8:2.6);
 s.poly([3+k,y+1.6,25+k,y+1.6,24.8+k,y+4.8,2.8+k,y+4.8],"x1",1.4);s.poly([2.6,y+11,24.4,y+11,24.2,y+13.2,2.4,y+13.2],"p",3);
 ojo(s,8.4,y+5.8,4,4.2,T?.8:1.6,1.2,1.8,2,T?YL:0);ojo(s,15.4,y+5.8,4,4.2,T?.8:1.6,1.2,1.8,2,T?YL:0);s.cap(7.6,y+5,12.4,y+6.8,.7,K,0);s.cap(20,y+5,15.4,y+6.8,.7,K,0);if(go){s.rect(0,y+4,3,1,"#ffffff",4,FX);s.rect(0,y+9,4,1,"#ffffff",4,FX)}});
/* Nanobot: canica de metal con un ojo verde y cuatro patas de araña */
tam("nanobot",22,22);A("nanobot",{v:2.4,m:"maq"},function(s,f,T,p,go){var b=T?1:LT([0,-1,-.6,0,-1,-.6],f),y=9+b;
 [[-1,0,3.2],[1,3,3.2],[-1,3,6.4],[1,0,6.4]].forEach(function(q){var l=LT([0,1,2,1,0,0],f+q[1]),x=11+q[0]*3,X=11+q[0]*(q[2]+4);s.cap(x,y+2,X-q[0],y+1-l*.5,.9,"#5a6488",q[0]<0?3:1.6);s.cap(X-q[0],y+1-l*.5,X,20-l,.9,"#5a6488",q[0]<0?3:1.6);s.dot(X,20-l,"#3dff7a",3)});
 s.cap(11,y-5,11,y-8,.6,"#5a6488",3);s.ell(11,y-8.4,1.5,1.5,"#3dff7a",f%2||T?4:2);
 s.ell(11,y,6.6,6,"#a8b4d4",sph(8.6,y-3,7.6,7,.15));s.rect(4.6,y+2.4,12.8,1.2,"#5a6488",1.6,{on:1,onm:["#a8b4d4"]});s.ell(11.8,y-.4,3.7,3.5,K,0);s.ell(11.8,y-.4,2.8,2.6,T?"#ff4a5a":"#3dff7a",T?3.6:3);s.rect(T?11.4:12.2,y-1.2,1.6,1.8,K,0,FX);s.dot(10.4,y-2,"#e8fff0")});
/* Foco: bombilla prendida con cara de pocos amigos */
tam("foco",24,30);A("foco",{v:1.3,m:"vid",pal:{x1:"#ffd84a",x2:"#ff9a2a",x3:"#8a94b8"}},function(s,f,T,p,go){var b=T?0:LT([0,-1,-1.6,-1,0,.6],f),y=11+b,li=T?1:LT([0,1,1,0,1,0],f),i;
 if(li)for(i=0;i<8;i++){var a=i/8*TAU+f*.13;s.cap(12+Math.cos(a)*10,y+Math.sin(a)*10,12+Math.cos(a)*(T===2?12.4:11.4),y+Math.sin(a)*(T===2?12.4:11.4),.6,"x1",4)}
 s.rect(8,y+7,8,6.6,"x3",function(x){return x<10.4?3.6:x>14?1.2:2.4});s.rect(8,y+9,8,1,K,0,{on:1,onm:["x3"]});s.rect(8,y+11.4,8,1,K,0,{on:1,onm:["x3"]});s.ell(12,y+14.4,2.4,1.4,K,1);
 s.ell(12,y,8.4,8.2,"x1",sph(8.8,y-4,10,10,.2));s.poly([6.6,y+5,17.4,y+5,15.6,y+8.4,8.4,y+8.4],"x1",1.8);s.ell(8.4,y-4,2,2.4,"#ffffff",4,{nol:1});
 s.cap(9,y+5,10,y+2.6,.5,"x2",2);s.cap(10,y+2.6,12,y+4.4,.5,"x2",2);s.cap(12,y+4.4,14,y+2.6,.5,"x2",2);s.cap(14,y+2.6,15,y+5,.5,"x2",2);
 ojo(s,7.6,y-2.4,3.8,4,T?1:1.6,1,1.8,2,T?"#ff5a5a":0);ojo(s,13.2,y-2.4,3.8,4,T?1:1.6,1,1.8,2,T?"#ff5a5a":0);if(T){s.cap(7,y-4,11,y-2.2,.6,K,0);s.cap(17.4,y-4,13.4,y-2.2,.6,K,0)}});
/* Chispa: chispazo vivo de ocho picos */
tam("chispa",26,26);A("chispa",{v:2.2,m:"fan",pal:{x1:"#ffd23c",x2:"#fff6c8",x3:"#ff8a2a"}},function(s,f,T,p,go){var g0=LT([0,.2,.4,.2,0,-.2],f),y=13+LT([0,-1,0,1,0,-1],f),i,a,P0=[],P1=[];
 for(i=0;i<16;i++){a=i/16*TAU+g0*.5;var r=i%2?5.4:(i%4?9+((f+i)%3):12-((f+i)%2)*1.6)*(T?.84:1);P0.push(13+Math.cos(a)*r,y+Math.sin(a)*r);P1.push(13+Math.cos(a)*r*.66,y+Math.sin(a)*r*.66)}
 s.poly(P0,"x3",function(X,Y){return Y<y-2?3.4:2.4});s.poly(P1,"x1",3.4);s.ell(13,y,5.8,5.4,"x2",sph(11.4,y-2,7,6.6,.3));
 ojo(s,9.6,y-2.2,3,3.8,T?.8:1.2,1,1.4,1.8,T?"#ff5a5a":0);ojo(s,14,y-2.2,3,3.8,T?.8:1.2,1,1.4,1.8,T?"#ff5a5a":0);bx(s,12,y+2.8,3,1,K)});
/* ================= CONEXIÓN CON EL JUEGO ================= */
/* tono y ojos por versión: los ojos son un color exacto, así un cuerpo claro ya no se pinta de rojo en 2.0 y 3.0 */
function tono(src,o){var w=src.width,h=src.height,c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d",{willReadFrequently:true});g.drawImage(src,0,0);var id=g.getImageData(0,0,w,h),d=id.data,X=hx(o.eye),Dk=hx("#1b1230"),R=o.rim?hx(o.rim):null,i;
 for(i=0;i<d.length;i+=4){if(!d[i+3])continue;if(d[i]===255&&d[i+1]===255&&d[i+2]===254){d[i]=X[0];d[i+1]=X[1];d[i+2]=X[2];continue}if(d[i]+d[i+1]+d[i+2]<70)continue;/* la tinta se queda negra */for(var q=0;q<3;q++)d[i+q]+=(Dk[q]-d[i+q])*o.dark*.8}
 /* 3.0 y élites: filo de brasa de un solo color por dentro del contorno, del lado de la sombra */
 if(R){var N0=new Uint8Array(w*h);for(var y=0;y<h;y++)for(var x=0;x<w;x++){var j=(y*w+x)*4;N0[y*w+x]=d[j+3]?(d[j]+d[j+1]+d[j+2]<46?1:2):0}for(y=1;y<h-2;y++)for(x=1;x<w-2;x++){var k0=y*w+x;if(N0[k0]!==2)continue;if((N0[k0+1]===1&&!N0[k0+2])||(N0[k0+w]===1&&!N0[k0+w*2]&&y>h*.5)){j=k0*4;d[j]=R[0]*.86;d[j+1]=R[1]*.5;d[j+2]=R[2]*.62}}}
 g.putImageData(id,0,0);return c}
var TN=[{eye:"#f4f8ff",dark:.04},{eye:"#ffc04a",dark:.12},{eye:"#ff4a5a",dark:.26,rim:"#ff3d4d"},{eye:"#ff4a5a",dark:.3,rim:"#ff3d4d"}];
var oEF=N.enF,FR={},NF=0,ST6=["","","","","",""];
var ESPJ={letrero:1},GK=2.5;
/* gigante: se dibuja nativo a su tamaño final (antes se estiraba dos veces y salían píxeles gordos) */
function gigante(id,f,st){var D=E[id],s=new PX.S(Math.ceil(D.w*GK)+2,Math.ceil(D.h*GK)+2,D.pal);s.sc=GK;if(EN.txDe)s.tx=EN.txDe(id,D);s.gk="g"+id;D.draw(s,f,st);var c=s.render({rim:"#ff6fb0"}),o=document.createElement("canvas");o.width=c.width+4;o.height=c.height+2;var g=o.getContext("2d"),b=PX.flash(c,"#ff9a4d");[[1,1],[3,1],[2,0],[2,2],[1,2],[3,2],[1,0],[3,0]].forEach(function(q){g.drawImage(b,q[0],q[1])});g.drawImage(c,2,1);return o}
function crea(id,ix,mod,ver){/* 28 dic: los que ya tienen hoja (g_bichos.js) no se dibujan aquí */var HJ=AE.hj;if(HJ&&ix>=200)return HJ.crea(id,ix-200,mod,ver);if(HJ&&HJ.tiene(id)&&!(ver>3))return HJ.crea(id,HJ.de(id,ix%20),mod,ver);var HA=ix>=100;if(HA)ix-=100;var st=(ESP=ix>=20?1:0,ix%=20,ix<6?"":ix<9?"tele":"go"),f=ix<6?ix:ix<9?ix-6:ix-9,D=E[id],c;IN=1;FQ=HA?.5:0;var P=D.min&&D.pad&&D.pad[1]&&!mod&&!(ver>3)?D.pad:0,M=P&&MN[id],w0=D.w,h0=D.h;try{
  if(P){D.w+=P[0]*2;D.h+=P[1];if(M){M.w=D.w;M.h=D.h}D.padOn=1}
  if(D.min||!D.ae)c=oEF(id,f,st,mod,ver);
  else if(ver===4&&EN.frameX)c=tono(EN.frameX(id,f,st,1.5),TN[3]);
  else if(ver===5)c=oEF(id,f,st,mod,ver);
  else c=tono(mod==="gigante"?gigante(id,f,st):mod?EN.mod(id,f,mod,st):ver>1?EN.ver(id,f,ver,st):EN.frame(id,f,st),ver>=3?TN[2]:ver===2?TN[1]:TN[0])}finally{IN=0;ESP=0;FQ=0;if(P){D.w=w0;D.h=h0;if(M){M.w=w0;M.h=h0}D.padOn=0}}
 c._ak="ae"+(++NF);AE.gen++;return c}
function caja(id,mod,ver){var k=id+"|"+(mod||"")+"|"+(ver||0);var B=FR[k];if(!B){B=FR[k]=[];B._u=PT}return B}
function brota(c,k){var o=document.createElement("canvas");o.width=c.width;o.height=c.height;o.getContext("2d").drawImage(c,0,Math.round((c.height-2)*(1-k)));o._ak="ae"+(++NF);return o}
AE.fr=function(id,ix,mod,ver){var B=caja(id,mod,ver);if(AE.hj&&ix<200&&AE.hj.tiene(id)&&!(ver>3))ix=200+AE.hj.de(id,ix%20);return B[ix]||(B[ix]=crea(id,ix,mod,ver))};
AE.tono=tono;AE.TN=TN;AE.libera=function(){FR={}};AE.FR=function(){return FR};
/* poda: los cuadros de versiones y rarezas que nadie ha usado en 25 s se sueltan; al cambiar de partida se queda solo la gente de esa zona */
AE.poda=function(t,R){var n=0,k,L=[],B;for(k in FR){B=FR[k];n+=B.length?B.filter(Boolean).length:0;L.push([k,B])}AE.vivos=n;if(PR!==R){PR=R;var Z={};R&&R.S&&["base","ex"].forEach(function(q){(Array.isArray(R.S[q])?R.S[q]:[]).forEach(function(id){Z[id]=1})});L.forEach(function(q){if(!Z[q[0].split("|")[0]])delete FR[q[0]]});return}if(n<620)return;L.sort(function(a,b){return(a[1]._u||0)-(b[1]._u||0)});for(k=0;k<L.length&&n>460;k++){if(t-(L[k][1]._u||0)<25)break;n-=L[k][1].filter(Boolean).length;delete FR[L[k][0]];AE.pod=(AE.pod||0)+1}};var PR=null,PT=0;AE.fq=function(){return FQ};
/* quien pida un cuadro suelto (menú, Códice) recibe 4 de los 6 bien repartidos */
N.enF=function(id,f,st,mod,ver){var D=E[id];if(!D||!D.ae||D.hero||(st&&st!=="tele"&&st!=="go"))return oEF.apply(this,arguments);f=Math.abs(f|0);return AE.fr(id,st==="tele"?7+f%2:st==="go"?9+f%6:[0,1,3,4][f%4],mod,ver)};
var oFl=N.flashF;N.flashF=function(src,key,col){if(!src||!src._ak||src._fc===0)return oFl.apply(this,arguments);/* el destello vive con su cuadro: si el cuadro se suelta, él también */var c=src._fc||(src._fc={}),k=col||"#ffffff";if(!c[k]){c[k]=PX.flash(src,k);c[k]._ak=src._ak+k}return c[k]};
/* antes de dibujar: elegir cuadro de cada bug. Si falta crear muchos a la vez, se reparten (2 ms por cuadro) y mientras se usa el más cercano */
var FL={zumbi:1,paloma:1,mosco:1,chispa:1,curita:1,fantasmin:1,globo:1,glifo:1,fragmento:1,satelitin:1,enfermerobot:1,dona:1,ojito:1,popupcito:1,vagoncito:1,serpiseg:1,tortilla:1,ajolotito:1,charal:1};
function cual(e,t){var r=RT[e.t]||1.5,q=SQ[e.t],n,go=e.dash>0||e.roll>0||e.st==="go"||(e.lpv&&e.lpv.st===2)||e.jst===2,te=!go&&(e.st==="tele"||(e.lpv&&e.lpv.st===1)||(e.snp&&e.snp.aim>0));
 if(te){if(!(e._at>=0)||e._at>t)e._at=t;n=t-e._at;return n<.08?6:7+(Math.floor(n*9)%2)}e._at=-1;var h=0;if(q&&!go||N.R&&N.R.lowfx)n=Math.floor(e.f*(go?Math.max(r,2):r));else{n=Math.floor(e.f*(go?Math.max(r,2):r)*2);h=n&1;n>>=1}return(go?9+n%6:q?q[n%q.length]:n%6)+(h?100:0)}
AE.t={p:0,d:0,n:0};
function prep(t){var R=N.R,L=R&&R.E;if(!L)return;if(PR!==R||t-PT>4||t<PT){PT=t;AE.poda(t,R)}var t0=performance.now(),ts=t;for(var i=0;i<L.length;i++){var e=L[i];if(e.dead||e.boss||e.mini||e.elite||e.ver>4||N.ESB&&N.ESB.es(e))continue;var D=E[e.t];if(!D||!D.ae||D.hero||(e.st&&e.st!=="tele"&&e.st!=="go"))continue;
  if(e._aC==null||e._aI!==e.t||e._aM!==e.mod||e._aV!==e.ver||e._aF!==FR){e._aC=caja(e.t,e.mod,e.ver);e._aI=e.t;e._aM=e.mod;e._aV=e.ver;e._aF=FR}e._aC._u=t;
  if(!(e._ab<=t))e._ab=t;var B=e._aC,ag=t-e._ab,hj=AE.hj&&AE.hj.tiene(e.t)?AE.hj:0,ix=ag<.24&&!FL[e.t]?(hj?195:15)+Math.floor(ag/.08):hj?200+hj.cual(e,ts):cual(e,ts)+(ESPJ[e.t]&&R.P.x<e.x?20:0),c=B[ix];if(!c&&(ix>14&&ix<18||ix>194&&ix<198)){var ib=hj?200:1,cb=B[ib]||(B[ib]=crea(e.t,ib,e.mod,e.ver));c=B[ix]=brota(cb,[.35,.65,.9][ix%20-15]);if(hj)for(var kq in cb)if(kq!=="_ak"&&kq.charAt(0)==="_")c[kq]=cb[kq]}if(!c){if(performance.now()-t0<2){c=B[ix]=crea(e.t,ix,e.mod,e.ver)}else{AE.skip++;c=e._aS&&e._aS._ak&&(!hj||e._aS._bi)?e._aS:hj?(B[ix]=crea(e.t,ix,e.mod,e.ver)):B[0]||B[1]||B[2]||B[3]||B[4]||B[5]||(B[ix]=crea(e.t,ix,e.mod,e.ver))}}
  e._aS=c;if(AE.post)c=AE.post(e,c);e._ef=Math.floor(e.f)%4;e._es=e.st;e._em=e.mod;e._ev=e.ver;e._esrc=c}}
var oRn=N.render,GG=[];N.render=function(t){if(AE.on)try{var tp=performance.now();prep(t);AE.t.p+=performance.now()-tp;AE.t.n++}catch(x){if(!AE.err){AE.err=1;console.warn("arte_enemigos",x)}}
 var L=N.R&&N.R.E,i;GG.length=0;if(L&&AE.on)for(i=0;i<L.length;i++){var e=L[i];if(e.mod==="gigante"&&e.sc!==1&&e._aC&&!e.elite&&!e.boss&&!e.mini&&!e.dead&&!E[e.t].min){GG.push(e,e.sc);e.sc=1}}
 try{return oRn.apply(this,arguments)}finally{for(i=0;i<GG.length;i+=2)GG[i].sc=GG[i+1]}};

/* ---------- élites y minijefes que usan el cuerpo de un bug: también 6 cuadros y aviso ---------- */
var EX={},EF={},oEl=N.eliteF,DIB=0;
N.eliteF=function(id,f){var e=EN.EL&&EN.EL[id],D=e&&E[e.base];if(!D||!D.ae||D.min)return oEl.apply(this,arguments);var ix=DIB&&EX[id]!=null?EX[id]:[0,1,3,4][((f|0)%4+4)%4],L=EF[id]||(EF[id]=[]);if(L[ix])return L[ix];
 IN=1;var c,HA=ix>=100,ix0=ix;if(HA)ix-=100;FQ=HA?.5:0;try{c=tono(EN.elite(id,ix<6?ix:ix<9?ix-6:ix-9,ix<6?"":ix<9?"tele":"go"),{eye:"#ff4a5a",dark:.18,rim:"#ff3d4d"})}finally{IN=0;FQ=0}c._ak="ael"+(++NF);return L[ix0]=c};
function preE(R,t){var L=R.E;for(var i=0;i<L.length;i++){var e=L[i],id=e.dead?null:e.elite&&!e.boss?e.elite:e.mini&&e.art==="EL"?e.bid:null,q=id&&EN.EL&&EN.EL[id];if(!q)continue;var t0=e.t;if(e.t!==q.base){e.t=q.base;EX[id]=cual(e,t);e.t=t0}else EX[id]=cual(e,t)}}
var oR2=N.render;N.render=function(t){DIB=1;try{if(N.R&&N.R.E)preE(N.R,t);return oR2.apply(this,arguments)}finally{DIB=0}};
/* los adornos de élite siguen el cuerpo nuevo (antes quedaban flotando o tapaban la cara) */
/* desde que los bugs crecieron una mitad, la élite se veía del mismo tamaño: ahora sí impone (se dibuja nativa a esta escala) */
if(EN.EL)[["megaEmb",2.35],["reina",2.35],["fortaleza",2.2],["gelaton",2.5]].forEach(function(q){if(EN.EL[q[0]])EN.EL[q[0]].k=q[1]});
if(EN.EL){if(EN.EL.reina)EN.EL.reina.extra=function(s,f){var y=6.4+LT([0,-1,-1,0,1,1],f)*.8;s.poly([12.6,y,12.2,y-3.4,14,y-1.8,15.2,y-4.2,16.4,y-1.8,18.2,y-3.4,17.8,y],"#ffd23c",function(a){return a<15?4:2});s.dot(15,y-1.4,"#ff4fd8",3);
  /* franjas de miel y aguijón doble */[8.6,11].forEach(function(x){s.rect(x,y+2,1.2,7,"#ffc42e",3,{on:1,onm:["b","g","c","v"],nocast:1})});s.poly([5.4,y+5.2,1,y+6.6,5.6,y+7.2],"#ffd23c",3)};
 if(EN.EL.gelaton)EN.EL.gelaton.extra=function(s,f){var y=LT([14.6,13,11,9.6,11.4,14],f);s.ell(5.6,y+1,1.5,1.3,"#118a8a",3,{on:1,onm:["j"],nocast:1});s.ell(17,y+2,1.3,1.1,"#118a8a",2,{on:1,onm:["j"],nocast:1});
  /* merengue, cereza y dientes: heredero del Gelatón */var ty=y-7.3;s.ell(8.4,ty+1.8,2.6,1.7,"#f4eeff",3);s.ell(14.2,ty+1.8,2.6,1.7,"#f4eeff",2);s.ell(11.3,ty+.8,3,2.1,"#f4eeff",3);s.ell(11.6,ty-1.8,1.7,1.7,"#e8304e",PX.sph(11,ty-2.4,2,2,.3));s.rect(11.2,ty-2.8,.8,.8,"#ffffff",null,{fx:1,nol:1});s.cap(12,ty-3.2,13.4,ty-5,.35,"#3a8a4a",2)};
 if(EN.EL.megaEmb)EN.EL.megaEmb.extra=function(s,f){var y=12+LT([0,-1,-1,0,-1,-1],f);[[5,-3.6],[8.4,-4.8],[12,-5.6]].forEach(function(q){s.poly([q[0],y+q[1]+1.4,q[0]+1.2,y+q[1]-2.4,q[0]+3,y+q[1]+1],"#ffd23c",function(a){return a<q[0]+1.4?4:2})});s.rect(7,y-1,7,1.4,"#c9c2e8",3,{on:1,onm:["r"],nocast:1})}}
/* ---------- movimiento sin escalar: los cuadros ya traen el aplastar y estirar ---------- */
var AN=N.ANIM;if(AN){var oAe=AN.e,QU={sx:1,sy:1,r:0,dx:0};AN.e=function(e,t){var D=E[e.t];if(e.boss||e.mini||!D||!D.ae||D.hero)return oAe.apply(this,arguments);if(e.bn==null)e.bn=t;QU.dx=0;if(N.S&&N.S.opts&&N.S.opts.rm)return QU;
  if(e.fl>0)QU.dx=e.kx>0?1:e.kx<0?-1:(Math.floor(t*30)%2?1:-1);else if(e.st==="tele"&&!(e.dash>0))QU.dx=Math.floor(t*14)%2;return QU};
 /* ---------- muertes ---------- */
 var oDie=AN.die,oDr=AN.draw,oRs=AN.reset,NG=0,TG=0;
 AN.die=function(e){if(e.boss||e.mini||!e._s||!AE.on)return oDie.apply(this,arguments);var D=E[e.t];if(!D||!D.ae||D.hero)return oDie.apply(this,arguments);
  var fam=FAM[e.t]||"puf",k=e.t+"|"+(e.mod||"")+"|"+(e.ver||0)+"|"+(e.elite||""),F=MC[k];
  if(!F){var now=performance.now();if(now-TG>14){TG=now;NG=0}if(NG++<1){var tm=performance.now();F=MC[k]=muerte(e._s,fam);AE.tm=Math.max(AE.tm||0,performance.now()-tm);if(++MN2>160){MC={};MN2=1;MC[k]=F}}else F=MC["fam"+fam]}if(!F)return;MC["fam"+fam]=F;
  var R=N.R,top=R&&R.lowfx?16:36;while(MV.length>=top)MV.shift();var sc=e.sc||1;MV.push({F:F,x:e.x,y:e.y,fl:!!e._fl,t:0,h:e._sh||16,el:e.elite?1:0,c:e.col||"#ff4fd8",sc:sc})};
 AN.reset=function(){MV.length=0;return oRs&&oRs.apply(this,arguments)};
 AN.draw=function(g,t){oDr.apply(this,arguments);var td=performance.now(),dt=Math.max(0,Math.min(.05,t-(mT||t)));mT=t;for(var i=MV.length-1;i>=0;i--){var p=MV[i];p.t+=dt;var k=Math.floor(p.t/.068);if(k>5){MV.splice(i,1);continue}var c=p.F.c[k];if(!c){var tq=performance.now();if(tq-td<3||!k||!p.F.c[k-1]){c=mcu(p.F,k);AE.tm=Math.max(AE.tm||0,performance.now()-tq)}else c=p.F.c[k-1]}var x=Math.round(p.x),y=Math.round(p.y)+3+MB-c.height;
   if(p.fl){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-(c.width>>1),y);g.restore()}else g.drawImage(c,x-(c.width>>1),y);
   if(p.el){var r=Math.round(6+p.t*70),n=28;g.globalAlpha=Math.max(0,1-p.t/.4);g.fillStyle=p.c;for(var a=0;a<n;a++)g.fillRect(Math.round(p.x+Math.cos(a/n*TAU)*r),Math.round(p.y-p.h*.35+Math.sin(a/n*TAU)*r*.62),2,1);g.globalAlpha=1}}AE.vivos=MV.length;AE.t.d+=performance.now()-td}}
})(typeof N!=="undefined"?N:null);
