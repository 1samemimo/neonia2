/* NEONIA · EL LETRERO: el nombre del juego es un anuncio espectacular en la azotea.
   Tubo de neón sobre letras de lámina, armazón de fierro y focos. Se dibuja nativo a cualquier tamaño (nunca se estira) y parpadea como los de verdad. */
(function(N){"use strict";
var M=Math,F=M.floor,rd=M.round;
/* esqueleto de cada letra en una cuadrícula de 24 de alto; [ancho, trazos] */
var LT={N:[20,[[3,21,3,3],[3,3,17,21],[17,21,17,3]]],E:[17,[[14,3,3,3],[3,3,3,21],[3,21,14,21],[3,12,12,12]]],
O:[20,[[8,3,12,3],[12,3,17,8],[17,8,17,16],[17,16,12,21],[12,21,8,21],[8,21,3,16],[3,16,3,8],[3,8,8,3]]],I:[7,[[3.5,3,3.5,21]]],A:[20,[[3,21,3,9],[3,9,10,3],[10,3,17,9],[17,9,17,21],[3,14.5,17,14.5]]]};
var TX="NEONIA",GAP=3,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],C={};
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function dist(x,y,q){var dx=q[2]-q[0],dy=q[3]-q[1],l=dx*dx+dy*dy,t=l?((x-q[0])*dx+(y-q[1])*dy)/l:0;t=t<0?0:t>1?1:t;return M.hypot(x-q[0]-dx*t,y-q[1]-dy*t)}
function hex(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
/* una letra a escala k: apagada o prendida */
function letra(ch,k,on){var id=ch+k+on;if(C[id])return C[id];var L=LT[ch],pad=9,w=M.ceil(L[0]*k)+pad*2,h=M.ceil(24*k)+pad*2,c=cv(w,h),g=c.getContext("2d"),im=g.createImageData(w,h),d=im.data,T=k>=1.4?1.5:1.05,Q=L[1].map(function(q){return q.map(function(v){return v*k})}),D=new Float32Array(w*h),x,y,i;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var m=99;for(i=0;i<Q.length;i++){var e=dist(x+.5-pad,y+.5-pad,Q[i]);if(e<m)m=e}D[y*w+x]=m}
 var PL=T+3.1,pal=on?{co:"#fff4fc",ho:"#ff9ade",bo:"#f0379f",pl:"#43124e",pa:"#6d1f70"}:{co:"#8a6f96",ho:"#5d4470",bo:"#3f2c56",pl:"#1a1034",pa:"#33235a"};for(i in pal)pal[i]=hex(pal[i]);var ink=[7,5,14],ex=[30,14,52],ex2=[54,30,92];
 function put(j,c,a){d[j]=c[0];d[j+1]=c[1];d[j+2]=c[2];d[j+3]=a==null?255:a}
 for(y=0;y<h;y++)for(x=0;x<w;x++){var v=D[y*w+x],j=(y*w+x)*4;
  if(v<=T*.62){put(j,pal.co);continue}if(v<=T*1.12){put(j,pal.ho);continue}if(v<=T*1.75){put(j,pal.bo);continue}
  if(v<=PL){var ar=y>0?D[(y-1)*w+x]:99,iz=x>0?D[y*w+x-1]:99;put(j,ar>PL||iz>PL?pal.pa:pal.pl);continue}
  if(v<=PL+1){put(j,ink);continue}
  /* canto de la lámina hacia abajo */var up=99;for(i=1;i<=3;i++){if(y-i>=0&&D[(y-i)*w+x]<=PL+1){up=i;break}}if(up<=2){put(j,up===1?ex2:ex);continue}if(up===3){put(j,ink);continue}
  if(on&&v<PL+7){var f=1-(v-PL-1)/6;if(f*13>BAY[(x&3)+(y&3)*4]+1)put(j,[255,84,190],rd(70*f+18))}}
 g.putImageData(im,0,0);c.pad=pad;return C[id]=c}
function ancho(k){var w=0;for(var i=0;i<TX.length;i++)w+=LT[TX[i]][0]*k+(i?GAP*k:0);return M.ceil(w)}
/* armazón: dos largueros, montantes hasta la azotea y diagonales */
function armazon(w,h,pie,k){var id="f"+w+"|"+pie+"|"+k;if(C[id])return C[id];var c=cv(w+8,h+pie),g=c.getContext("2d"),x,y;function r(a,b,p,q,col){g.fillStyle=col;g.fillRect(a,b,p,q)}
 var y1=rd(h*.3),y2=rd(h*.72),n=M.max(3,rd(w/34)),st=(w-6)/n;
 for(var i=0;i<=n;i++){x=rd(3+i*st);if(i>0&&i<n){r(x-1,2,4,h+3,"#07050e");r(x,2,2,h+2,"#3b2c74");r(x,2,1,h+2,"#5d4aa6");continue}r(x-1,2,4,h+pie-2,"#07050e");r(x,2,2,h+pie-2,"#3b2c74");r(x,2,1,h+pie-2,"#5d4aa6")}
 for(i=0;i<n;i+=n-1){var a=3+i*st,b=3+(i+1)*st,m=M.min(pie-2,rd(st*1.3));for(y=0;y<m;y++){var u=y/m,xa=rd(i?a+(b-a)*u:b+(a-b)*u);r(xa,h+y,2,1,"#3b2c74");r(xa-1,h+y,1,1,"#07050e");r(xa+2,h+y,1,1,"#07050e")}if(n<2)break}
 [y1,y2,h-1].forEach(function(q){r(1,q-1,w+4,4,"#07050e");r(2,q,w+2,2,"#3b2c74");r(2,q,w+2,1,"#6a56b8")});return C[id]=c}
var ST={t:0,n:-1,h:0};
/* cual letra anda fallando en este momento */
function falla(t){if(t>ST.t){ST.t=t+2.6+M.random()*5;ST.n=F(M.random()*6);ST.h=t+.25+M.random()*.5}return t<ST.h&&F(t*23)%3!==1?ST.n:-1}
function estrella(g,x,y,on){var a=on?"#d9fbff":"#4d5f7a",b=on?"#35d9ee":"#33425c";g.fillStyle="#07050e";g.fillRect(x-1,y-5,3,11);g.fillRect(x-5,y-1,11,3);g.fillRect(x-3,y-2,7,5);g.fillRect(x-2,y-3,5,7);g.fillStyle=b;g.fillRect(x,y-4,1,9);g.fillRect(x-4,y,9,1);g.fillRect(x-1,y-1,3,3);g.fillStyle=a;g.fillRect(x,y-2,1,5);g.fillRect(x-2,y,5,1)}
/* cx: centro · y: arriba · pie: dónde está la azotea */
N.LETRERO=function(g,cx,y,k,pie,t,ent){var w=ancho(k),h=M.ceil(24*k),x=rd(cx-w/2),bad=falla(t);
 if(pie==null){/* colgado de dos cables */for(var z=0;z<2;z++){var cx1=rd(z?x+w*.82:x+w*.18);g.fillStyle="#07050e";g.fillRect(cx1-1,0,4,y+6);g.fillStyle="#5d4aa6";g.fillRect(cx1,0,1,y+6);g.fillStyle="#3b2c74";g.fillRect(cx1+1,0,1,y+6)}g.drawImage(armazon(w,h,2,k),x-4,y)}else if(pie>y+h)g.drawImage(armazon(w,h,pie-y-h,k),x-4,y);
 var q=x;for(var i=0;i<TX.length;i++){var on=bad!==i;if(ent!=null){var u=ent*7-i;on=u>1?bad!==i:u>0&&F(ent*40)%2===0}var c=letra(TX[i],k,on?1:0);g.drawImage(c,rd(q)-c.pad,y-c.pad);q+=(LT[TX[i]][0]+GAP)*k}
 if(k>=.8)estrella(g,x+w+3,y+1,F(t*1.4)%7!==0);N.LETRERO.y2=y+h+3;return w};
N.LETRERO.ancho=ancho;
})(N);
