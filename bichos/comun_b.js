/* COMÚN de los bichos: ojos, bocas, patas, saltos y rampas. Todo en pixeles enteros, luz arriba a la izquierda.
   Origen (0,0) = piso, entre los pies. y negativa = hacia arriba. Todos miran a la DERECHA. El blanco de los ojos es SIEMPRE #fffffe (el juego lo cambia por versión). */
var CB=(function(){"use strict";
var Lz=MB.Lz,cl=MB.cl,mz=MB.mz,md=MB.md,hh=MB.hh,sp=MB.sp,mv=MB.mv,tr3=MB.tr3,luzT=MB.luzT,TAU=MB.TAU,PI=MB.PI,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round,INK=MB.INK;
/* rampas: [línea, sombra, base oscura, base, luz, brillo] */
var R={ROS:["#2e0a34","#73175f","#b8287f","#ee4fa6","#ff94c9","#ffe0f0"],MAG:["#2a0830","#5c1258","#97206f","#d13a92"],AMA:["#3d1c18","#8d4a16","#d8921c","#ffcb35","#fff08c","#fffbe0"],
 MEN:["#08323c","#13665f","#2ba88a","#5fe0ae","#adf7cf","#eafff2"],VER:["#0c2a26","#1c5a34","#3a9a3e","#7ed348","#c8f57c","#f4ffd2"],ROJ:["#2a0818","#6a1426","#ab2430","#e04a38","#ff8c5a","#ffd6a0"],
 NAR:["#3a0c22","#861f20","#d6451a","#ff7d1f","#ffb45a","#ffe3a6"],BLA:["#4b4263","#8f86ac","#cdc6de","#f0ecf8","#ffffff"],MOR:["#160a36","#33176a","#5a2cae","#8a52e8","#bd92ff","#eadcff"],
 GRI:["#120f22","#2c2a44","#4b4a6a","#757796","#a9adc4","#dfe3ee"],MET:["#0e1224","#29324c","#53607f","#8c9eb5","#d5e4e6","#ffffff"],CAF:["#1c0d18","#46241f","#7a4530","#b0743f","#dcae68","#ffe6ae"],
 CIA:["#06283c","#0c6074","#16a5b4","#3fe3df","#b2fff2","#f4fffe"],AZU:["#0a1038","#1c2f80","#2f5ad0","#5a94ff","#a8d0ff","#eaf6ff"],CRE:["#4a2a34","#94674f","#cfa477","#f0d7a4","#fff3d0","#ffffff"],
 NEG:["#07050e","#171223","#2b2440","#4a4166","#7a7098"],BOC:["#12040f","#3a0a26","#7a1638","#c0304a"],LEN:["#5c1230","#b02a4c","#ee5a72","#ff9aa2"],DIE:["#8a7a8c","#d8cdd0","#fffdf2"],
 OJO:["#0c0618","#241447","#fffffe"],LUZ:["#8a4720","#ffb92e","#ffe988","#fffbe0"],HUM:["#2b2140","#4c3a68","#756394","#a78fbe","#d9c6e0"]};
/* ojo grande: caja redondeada de w×h, pupila con brillo. o: mx,my mirada (pixeles) · ce cierre 0..1 · en enojo (pixeles que baja el párpado hacia adentro; negativo = al revés) · ir rampa del iris · pw,ph pupila · pa rampa del párpado */
function ojo(L,x,y,w,h,o){o=o||{};x=rd(x);y=rd(y);var ce=o.ce||0,al=mx(1,rd(h*(1-ce))),y0=y+rd((h-al)*.55),pw=o.pw||mx(2,rd(w*.45)),ph=mn(al,o.ph||mx(3,rd(h*.6))),g=++L.n,i,j,c=h>5&&w>5?1:0;
 for(j=-1;j<=al;j++)for(i=-1;i<=w;i++){var bo=j<0||j>=al||i<0||i>=w,es=c&&(j<=0||j>=al-1)&&(i<=0||i>=w-1);if(bo&&(i<0||i>=w)&&(j<0||j>=al))continue;if(bo&&c&&((j<0||j>=al)&&(i<1||i>w-2)||(i<0||i>=w)&&(j<1||j>al-2)))continue;L.pt(x+i,y0+j,R.OJO,bo||es?0:2,{g:g})}
 if(ce>.86){return g}
 var px=x+rd((w-pw)/2+(o.mx==null?w*.16:o.mx)),py=y0+rd((al-ph)/2+(o.my||0));px=cl(px,x,x+w-pw);py=cl(py,y0,y0+al-ph);
 for(j=0;j<ph;j++)for(i=0;i<pw;i++){if(pw>3&&ph>4&&(j===0||j===ph-1)&&(i===0||i===pw-1))continue;var t=o.ir?(i>0&&i<pw-1&&j>0&&j<ph-1||pw<3?0:j<ph*.5?1:2):0;L.pt(px+i,py+j,o.ir||R.OJO,o.ir?[1,2,3][t]:0,{g:g})}
 if(o.ir&&pw>2)for(j=1;j<ph-1;j++)for(i=1;i<pw-1;i++)L.pt(px+i,py+j,R.OJO,0,{g:g});
 L.pt(px+(pw>3?1:0),py+(ph>4?1:0),R.OJO,2,{g:g});if(pw>4)L.pt(px+1,py+2,R.OJO,2,{g:g});
 if(o.en){var pa=o.pa||R.ROS,s=o.en>0?1:-1,n=ab(o.en);for(i=-1;i<=w;i++){var k=(i+1)/(w+1);if(s<0)k=1-k;if(o.iz)k=1-k;var d=rd(k*n);for(j=-1;j<d;j++)L.pt(x+i,y0+j,pa,j===d-1?0:o.pt==null?2:o.pt,{g:g});L.pt(x+i,y0+mx(-1,d-1),pa,0,{g:g})}}
 return g}
/* pata de dos huesos: cadera (x,y) → pie (X,Y); la rodilla se dobla hacia donde diga d (1 adelante, -1 atrás) */
function pata(L,x,y,X,Y,l,r1,r2,Ra,t,d,op){var dx=X-x,dy=Y-y,q=Math.hypot(dx,dy)||1,h=Math.sqrt(mx(0,l*l-q*q))*.5*(d||1),kx=(x+X)/2+dy/q*h,ky=(y+Y)/2-dx/q*h;return L.tubo([x,y,r1,kx,ky,(r1+r2)/2,X,Y,r2],Ra,t==null?luzT(0):t,op||{})}
/* ciclo de paso: fase 0..1 → [avance -1..1, altura 0..1]. La mitad en el piso va pareja hacia atrás; la otra mitad vuela hacia adelante */
function paso(u){u=md(u,1);if(u<.5)return[1-4*u,0];var k=(u-.5)*2,e=k*k*(3-2*k);return[-1+2*e,sin(k*PI)]}
/* salto de n cuadros para los que brincan: regresa {sx,sy,y} con aplaste al caer y estirón al subir */
function brinco(u,alt,am){u=md(u,1);am=am==null?1:am;var y=0,s=0;if(u<.22){var a=u/.22;s=-.24*sin(a*PI)}else{var k=(u-.22)/.78;y=4*k*(1-k);s=.2*cos(k*PI)*(k<.5?1:-.55)}return{sx:1-s*.62*am,sy:1+s*am,y:-y*alt,u:u,ai:u>=.22}}
/* resorte de seguimiento: una curva vista con retraso r (0..1 del ciclo) */
function sigue(u,r,a,b){return a*sin((u-r)*TAU)+(b||0)*sin((u-r)*TAU*2)}
/* colmillos en fila sobre una línea: de x0 a x1 en y; al: alto; ab: abajo(1) o arriba(-1) */
function dientes(L,x0,y0,x1,y1,n,al,s,g){for(var i=0;i<n;i++){var a=i/n,b=(i+1)/n,xa=mz(x0,x1,a),xb=mz(x0,x1,b),ya=mz(y0,y1,a),yb=mz(y0,y1,b),q=typeof al==="number"?al:al[i%al.length];L.poly([xa,ya,xb,yb,(xa+xb)/2,(ya+yb)/2+q*s],R.DIE,function(X,Y){return X<(xa+xb)/2?2:1},{en:g})}}
/* cuerpo con luz de esfera en planos: cortes duros, sin degradado */
function bola(cx,cy,rx,ry,b,hi){b=b||0;hi=hi==null?4:hi;return function(x,y){var a=(x-cx)/rx,c=(y-cy)/ry,v=-.55*a-.72*c+b;return v>.62?hi:v>-.12?3:v>-.62?2:1}}
return{R:R,ojo:ojo,pata:pata,paso:paso,brinco:brinco,sigue:sigue,dientes:dientes,bola:bola,nuevo:function(w,h,ox,oy){var L=new Lz(w,h);L.ox=ox;L.oy=oy;return L}}})();
