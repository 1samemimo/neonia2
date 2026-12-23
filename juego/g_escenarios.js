/* NEONIA · ESCENARIOS POR FASE de los jefes amigos. Cada fase es otro lugar completo: fondo con historia, piso con dibujo, un borde de verdad
   (con parte de atrás y parte de adelante) y vida que se mueve. Lo fijo se pinta una vez en dos lienzos: E.c (atrás) y E.fc (adelante). */
(function(N){"use strict";
var EA=N.ESC,U=EA&&EA.U;if(!U||typeof PX==="undefined")return;
var L=EA.L,spr=U.spr,pie=U.pie,px=U.px,elip=U.elip,aro=U.aro,recorta=U.recorta,mota=U.mota,losas=U.losas,flat=U.flat,K=U.K,TAU=U.TAU,rd=U.rd,fl=U.fl,sn=U.sn,cs=U.cs,cl=U.cl,R0=U.R0,mn=Math.min,mx=Math.max,ab=Math.abs;
var BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
/* ---------- pinceles de lugar ---------- */
/* cielo en franjas con orilla tramada */
function cielo(g,W,y0,y1,C){var n=C.length,h=(y1-y0)/n;for(var i=0;i<n;i++){px(g,0,y0+i*h,W,h+1,C[i]);if(i)for(var j=0;j<6;j++)for(var x=0;x<W;x+=1){if(BAY[((j&3)*4)+(x&3)]/16<(6-j)/7)px(g,x,y0+i*h+j-3,1,1,j<3?C[i]:C[i-1])}}}
/* capa de adelante */
function capa(E){var c=document.createElement("canvas");c.width=E.W;c.height=E.H;E.fc=c;var g=c.getContext("2d");g.imageSmoothingEnabled=false;return g}
function delante(g,E){if(E.fc){var y=rd(E.y-30);g.drawImage(E.fc,0,y,E.W,E.H-y,0,y,E.W,E.H-y)}}
/* puntos del borde ordenados de atrás hacia adelante */
function borde(x,y,rx,ry,n,fn){var P=[];for(var i=0;i<n;i++){var a=i/n*TAU-TAU/4;P.push([x+cs(a)*rx,y+sn(a)*ry,i,a])}P.sort(function(a,b){return a[1]-b[1]});P.forEach(function(p){fn(p[0],p[1],p[2],p[3],p[1]>y)})}
/* follaje por racimos: sombra, medio y luz */
function mata(g,rn,x,y,rx,ry,P,n){var i,a,k;for(k=0;k<P.length;k++)for(i=0;i<n;i++){a=rn()*TAU;var d=Math.sqrt(rn())*(1-k*.17),s=(1.1-k*.2)*(rn()*.35+.32)*mn(rx,ry);elip(g,x+cs(a)*rx*d-k*rx*.1,y+sn(a)*ry*d-k*ry*.17,mx(1.5,s*1.15),mx(1.2,s*.8),P[k])}}
/* luz en escalones sobre el piso */
function charco(g,x,y,rx,ry,c,a){[1,.74,.48].forEach(function(k,i){g.globalAlpha=a*(.35+i*.33);elip(g,x,y,rx*k,ry*k,c)});g.globalAlpha=1}
function haz(g,x,y,x2,y2,w0,w1,c,a){g.globalAlpha=a;g.fillStyle=c;var n=ab(rd(y2-y));for(var j=0;j<n;j+=2){var k=j/n,w=w0+(w1-w0)*k;g.fillRect(rd((x+(x2-x)*k-w/2)/2)*2,rd(y+j*(y2>y?1:-1)),rd(w/2)*2,2)}g.globalAlpha=1}
function viga(s,x,y,w,h,m){s.rect(x,y,w,h,m,function(a,b){return a<x+w*.3?3:a>x+w*.72?1.2:2.1})}
function vol(x,y,rx,ry,b){return PX.sph(x-rx*.3,y-ry*.35,rx*1.35,ry*1.35,b==null?.15:b)}

/* =====================================================================================================
   BADBUNCIO 1 · EL PATIO A LA HORA DORADA: la novela de citas. Escuela, jacarandas, rehiletes y picadero con rosales
   ===================================================================================================== */
var REH=["#ff5a8a","#ffd23c","#4ad8ff","#8a5aff"];
function rehilete(f,v){return spr("reh"+f+v,17,17,{a:REH[v%4],b:"#fff4e8",y:"#ffd23c"},function(s){for(var i=0;i<4;i++){var a=i*TAU/4+f/4*TAU/4,c=cs(a),n=sn(a);s.poly([8.5,8.5,8.5+c*7.6,8.5+n*7.6,8.5+c*6.4-n*4.6,8.5+n*6.4+c*4.6],"a",flat(i%2?3:2));s.poly([8.5,8.5,8.5+c*3.6-n*3.8,8.5+n*3.6+c*3.8,8.5+c*6.4-n*4.6,8.5+n*6.4+c*4.6],"b",flat(i%2?2:3))}s.ell(8.5,8.5,1.6,1.6,"y",flat(3))})}
function rosal(v){return spr("rosal"+v,34,24,{h:"#2f8a5a",d:"#1c5a48",r:["#ff4f86","#ff8fb8","#fff0f4"][v%3]},function(s){s.ell(17,17,15,6.6,"d",flat(2));s.ell(11,13,9,7.4,"h",vol(11,13,9,7.4));s.ell(23,13,9.4,7.6,"h",vol(23,13,9.4,7.6,0));s.ell(17,10,8,7,"h",vol(17,10,8,7,.25));[[8,12],[15,7],[23,9],[27,15],[13,16],[20,16]].forEach(function(q,i){if((i+v)%4===3)return;s.ell(q[0],q[1],2.9,2.6,"r",vol(q[0],q[1],2.9,2.6,.3),{on:1});s.dot(q[0],q[1],"#a81c54")})})}
function posteB(){return spr("posteB",9,30,{w:"#f6eefc",o:"#c89a4a"},function(s){viga(s,2,6,5,23,"w");s.ell(4.5,4,3,3,"o",vol(4.5,4,3,3,.3))})}
/* tramo de barandal entre dos puntos, con dos travesaños gruesos */
function baranda(g,a,b,c1,c2,c3,al){var n=mx(1,rd(ab(b[0]-a[0])+ab(b[1]-a[1])));for(var i=0;i<=n;i++){var X=a[0]+(b[0]-a[0])*i/n,Y=a[1]+(b[1]-a[1])*i/n;al.forEach(function(h){px(g,X-1,Y-h-1,3,6,K)})}for(i=0;i<=n;i++){X=a[0]+(b[0]-a[0])*i/n;Y=a[1]+(b[1]-a[1])*i/n;al.forEach(function(h){px(g,X,Y-h,1,1,c1);px(g,X,Y-h+1,1,2,c2);px(g,X,Y-h+3,1,1,c3)})}}
function jacaranda(v){return spr("jaca"+v,150,168,{t:"#6a4058",a:"#8a5ae0",b:"#b08aff",c:"#e4ccff"},function(s){s.poly([64,166,70,120,56,92,62,88,75,108,82,84,90,86,86,112,92,136,96,166],"t",function(x){return x<74?3:x>86?1:2});s.poly([58,95,38,74,42,71,64,88],"t",flat(2));s.poly([86,92,112,70,115,74,90,101],"t",flat(1.4));
 [[42,62,34,22,"a",-.15],[108,60,34,23,"a",-.25],[75,40,40,26,"a",-.05],[36,54,24,15,"b",.05],[102,50,26,16,"b",0],[70,30,30,18,"b",.15],[30,48,13,8,"c",.2],[62,22,17,9,"c",.3],[96,43,14,8,"c",.15],[80,56,18,9,"b",-.1]].forEach(function(q){s.ell(q[0],q[1],q[2],q[3],q[4],vol(q[0],q[1],q[2],q[3],q[5]))});
 var rn=R0(v*91+7);for(var i=0;i<60;i++){var a=rn()*TAU,k=.6+rn()*.5,X=75+cs(a)*62*k,Y=48+sn(a)*34*k;s.ell(X,Y,2.4+rn()*2.4,1.8+rn()*1.6,rn()<.5?"b":"a",flat(rn()<.5?3:2))}})}
/* escuela: planta baja con arcos, primer piso con ventanas y reloj */
function escuela(g,W,x,yb,rn,E){var h=mn(150,yb-6),y0=yb-h,i,X;px(g,0,y0+26,W,h-26,"#f0b890");px(g,0,y0+26,W,4,"#ffe0b8");px(g,0,y0+20,W,7,"#a8506a");px(g,0,y0+20,W,2,"#e88a8a");px(g,0,y0+27,W,2,K);
 for(i=0;i<W;i+=7){px(g,i,y0+14,6,7,i%14?"#c8586e":"#b04a68");px(g,i,y0+14,6,1,"#ff9a90")}
 for(i=-1;i<W/46+1;i++){X=rd(x%46+i*46-23);/* ventana con marco azul y cortina */px(g,X+7,y0+36,32,34,K);px(g,X+8,y0+37,30,32,"#3a4a9a");px(g,X+10,y0+39,26,28,"#ffd890");px(g,X+10,y0+39,26,9,"#fff0c0");px(g,X+22,y0+39,2,28,"#3a4a9a");px(g,X+10,y0+52,26,2,"#3a4a9a");var q=fl(rn()*5);if(q<2){px(g,X+12,y0+56,8,11,"#8a4a6a");px(g,X+13,y0+51,6,6,"#8a4a6a");px(g,X+12,y0+49,8,4,"#5a2a5a")}if(q===3){px(g,X+10,y0+39,7,28,"#ff9ab0");px(g,X+30,y0+39,6,28,"#ff9ab0")}px(g,X+5,y0+69,36,4,"#fff0dc");px(g,X+5,y0+72,36,2,"#a86a6a");E.v.push([X+10,y0+39]);
  /* arco del pasillo */if(h>110){var Y=y0+84,al=yb-Y;px(g,X+4,Y,38,al,"#8a4a78");for(var j=0;j<12;j++){var w=rd(Math.sqrt(1-Math.pow((11-j)/12,2))*19);px(g,X+4,Y+j,19-w,1,"#f0b890");px(g,X+23+w,Y+j,19-w,1,"#f0b890")}px(g,X+8,Y+14,30,al-14,"#6a3468");for(j=0;j<3;j++){px(g,X+10+j*9,Y+18,8,al-18,["#4a8ac8","#5a9ad8","#3a7ab8"][j]);px(g,X+10+j*9,Y+18,8,1,"#a8dcff");px(g,X+15+j*9,Y+28,1,4,"#1c2a5a");px(g,X+11+j*9,Y+21,5,1,"#2a4a8a")}px(g,X-1,Y,6,al,"#ffd8b0");px(g,X-1,Y,2,al,"#fff0d8");px(g,X+4,Y,1,al,"#a86070")}}
 /* torre del reloj */px(g,x-31,y0-16,62,h*.52+16,K);px(g,x-30,y0-15,60,h*.52+15,"#ffcf9c");px(g,x-30,y0-15,8,h*.52+15,"#fff0d0");px(g,x+18,y0-15,12,h*.52+15,"#d8907a");for(i=0;i<9;i++)px(g,x-36+i*2,y0-16-i*2,72-i*4,2,i%2?"#c8586e":"#a8425e");px(g,x-1,y0-46,2,14,"#6a3a5a");elip(g,x,y0+16,18,18,K);elip(g,x,y0+16,17,17,"#3a4a9a");elip(g,x,y0+16,14,14,"#fff8e8");for(i=0;i<12;i++)px(g,x-1+cs(i/12*TAU)*11,y0+15+sn(i/12*TAU)*11,2,2,"#8a5a8a");E.rl=[x,y0+16];px(g,0,yb-3,W,4,"#8a4a6a")}
L.badbuncio1={
 p:function(g,W,H,x,y,r,ry,rn,E){E.v=[];var yb=rd(y-ry-46);cielo(g,W,0,mx(30,yb-40),["#5a4ab8","#8a5ac8","#c86ac0","#ff8aa0","#ffb890"]);for(var i=0;i<5;i++){var nx=rn()*W,ny=10+rn()*mx(20,yb-130);for(var j=0;j<4;j++)elip(g,nx+j*13-20,ny+(j%2)*3,15-j,4,"#ffc8b0");elip(g,nx-4,ny-2,17,2,"#fff0d8")}
  escuela(g,W,x,yb,rn,E);
  /* explanada de adoquín con sombra larga de los árboles */losas(g,rn,0,yb,W,H,26,14,["#d8a0a0","#d09898","#e0aca6","#c89098"],"#f4c8b8","#a06a80",1);
  charco(g,x,y+ry+60,r*1.3,60,"#ffe0b0",.22);
  /* camino central hasta la entrada */for(i=0;i<8;i++)px(g,x-34+(i%2),yb+i*6,68,5,i%2?"#ffe0c4":"#f4ccb4");
  [[-1,.98],[1,1.0]].forEach(function(q,k){pie(g,jacaranda(k),x+q[0]*(r*.86+8),yb+30,k)});
  /* pétalos en el piso */for(i=0;i<W*H/900;i++){var a=rn()*W,b=yb+8+rn()*(H-yb);px(g,a,b,2,1,rn()<.5?"#b08aff":"#8a5ae0")}
  /* picadero: arena clara, surcos de rastrillo y herradura con corazón */elip(g,x,y+8,r+15,ry+12,"rgba(80,30,70,.45)");elip(g,x,y+2,r+13,ry+10,K);elip(g,x,y,r+12,ry+9,"#c88a5a");elip(g,x,y,r+9,ry+6,"#ffd8a0");
  recorta(g,x,y,r+7,ry+5,function(){px(g,0,0,W,H,"#f0be86");for(var k=9;k>0;k--){elip(g,x,y,r*k/9,ry*k/9,k%2?"#f0be86":"#e8b078")}for(k=1;k<9;k++)aro(g,x,y,r*k/9,ry*k/9,rd(26*k),function(a,b,j){if(j%3)px(g,a,b,4,1,"#cc8e62")});mota(g,rn,x-r,y-ry,r*2,ry*2,r*3,["#d89c6c","#ffdca8","#c88a60"]);
   /* huellas de galope */for(k=0;k<26;k++){var a=k/26*TAU,X=x+cs(a)*r*.8,Y=y+sn(a)*ry*.8;px(g,X-2,Y,2,3,"#b87850");px(g,X+2,Y,2,3,"#b87850");px(g,X-1,Y-1,4,1,"#b87850")}
   /* herradura */for(k=0;k<70;k++){a=-.95+k/69*(TAU-1.24)+TAU/4+.62-.33;X=x+cs(a)*56;Y=y+sn(a)*41;elip(g,X,Y+3,9,7,"#9a5a4a")}for(k=0;k<70;k++){a=-.95+k/69*(TAU-1.24)+TAU/4+.62-.33;elip(g,x+cs(a)*56,y+sn(a)*41,9,7,"#ff8fa8")}for(k=0;k<70;k++){a=-.95+k/69*(TAU-1.24)+TAU/4+.62-.33;elip(g,x+cs(a)*56-1,y+sn(a)*41-2,6,3.6,"#ffc0cc")}for(k=0;k<7;k++){a=TAU/4+.75+k/6*(TAU-1.5);px(g,x+cs(a)*56-1,y+sn(a)*41-1,3,3,"#a83a5a")}
   [[3,"#b04a5a"],[0,"#ff5a86"]].forEach(function(q,z){elip(g,x-10,y-5+q[0],12,9.6,q[1]);elip(g,x+10,y-5+q[0],12,9.6,q[1]);for(var w=0;w<22;w++)px(g,x-21+w,y-2+w*.9+q[0],mx(1,42-w*2),1,q[1])});elip(g,x-13,y-8,4,2.6,"#ffd0dc")});
  /* bancas, faroles y máquina de refrescos */var ba=spr("bancaP",44,22,{m:"#c8783c",k:"#3a3a6a"},function(s){for(var i=0;i<3;i++)s.rect(2,3+i*4,40,3,"m",flat(3-i*.5));s.rect(1,14,42,3,"m",flat(3));s.rect(5,17,3,5,"k",flat(2));s.rect(36,17,3,5,"k",flat(1.4))});pie(g,ba,x-88,yb+18);pie(g,ba,x+88,yb+18);
  var fg=capa(E),ant=null,P0=[],N0=34;borde(x,y,r+11,ry+8,N0,function(X,Y,i,a,fr){P0[i]=[X,Y,fr]});
  /* barandal blanco: la mitad de arriba se pinta atrás y la de abajo adelante */P0.map(function(p,i){return[p,P0[(i+1)%N0],i]}).sort(function(a,b){return a[0][1]-b[0][1]}).forEach(function(q){var p=q[0],z=q[1],G=p[2]?fg:g;baranda(G,[p[0],p[1]],[z[0],z[1]],"#ffffff","#efe0f4","#b89ac8",[20,11]);pie(G,posteB(),p[0],p[1]+3);if(q[2]%3===1)pie(G,rosal(q[2]),(p[0]+z[0])/2+(p[2]?0:0),(p[1]+z[1])/2+(p[2]?14:4))});
  E.rh=P0.filter(function(p,i){return i%3===0});
  /* primer plano: arbustos y mochilas */for(i=0;i<W/30;i++)if(ab(i*30-x)>60||H-y-ry>150)mata(fg,rn,i*30+rn()*10,H-4,22,15,["#1c4a48","#2f7a5a","#58a868"],5)},
 a:function(g,t,E,x,y,r,ry){/* manecillas */var a=t*.1,m=t*1.2;for(var i=0;i<10;i++)px(g,E.rl[0]-1+cs(m)*i,E.rl[1]-1+sn(m)*i,2,2,"#3a2a5a");for(i=0;i<6;i++)px(g,E.rl[0]-1+cs(a)*i,E.rl[1]-1+sn(a)*i,2,2,"#ff4f86");
  /* alguien pasa por las ventanas */E.v.forEach(function(q,i){var k=(t*.12+i*.37)%1;if((i*7+fl(t*.12+i*.37))%5!==0)return;var X=q[0]+k*36-10;if(X<q[0]||X>q[0]+18)return;px(g,X,q[1]+15,8,13,"#7a3a68");px(g,X+1,q[1]+9,6,7,"#7a3a68");px(g,X,q[1]+8,8,4,"#4a1c50")});
  E.rh.forEach(function(p,i){if(!p[2])pie(g,rehilete(fl(t*(8+i%3*3)+i)%4,i),p[0],p[1]-17)});
  /* pajaritos que cruzan */for(i=0;i<4;i++){var X=(t*(26+i*5)+i*170)%(E.W+60)-30,Y=26+i*13+sn(t*2+i)*4,f=fl(t*8+i)%2;px(g,X,Y,3,1,"#4a2a6a");px(g,X-2,Y-(f?2:0),2,1,"#4a2a6a");px(g,X+3,Y-(f?2:0),2,1,"#4a2a6a")}},
 f:function(g,t,E,x,y,r,ry){delante(g,E);E.rh.forEach(function(p,i){if(p[2])pie(g,rehilete(fl(t*(8+i%3*3)+i)%4,i),p[0],p[1]-17)});
  /* jacaranda que se deshoja con el viento */for(var i=0;i<34;i++){var v=16+i%5*5,Y=(t*v+i*61)%(E.H+20)-10,X=(i*97+t*(20+i%4*7)+sn(t*1.4+i)*16)%(E.W+20)-10,f=fl(t*6+i)%3;px(g,X,Y,f===1?2:3,f===1?3:2,i%3?"#b08aff":"#e4ccff")}}};

/* =====================================================================================================
   BADBUNCIO 2 · GRAN PREMIO NOCTURNO: pasto rayado, carril de arena, tribuna que hace la ola, tablero con carrera y eólicos
   ===================================================================================================== */
function reflector(){return spr("reflB",56,120,{m:"#6a78a8",k:"#1a1e38",l:"#fff8d8"},function(s){viga(s,25,26,6,94,"m");for(var i=0;i<8;i++)s.cap(20,36+i*10,36,42+i*10,.8,"m",1.4);s.rect(3,3,50,24,"k",flat(2));for(i=0;i<4;i++)for(var j=0;j<2;j++)s.ell(10+i*12,9+j*11.6,4.6,4.4,"l",flat(4),{on:1})})}
function eolico(){return spr("eolB",25,150,{w:"#e8eefc",r:"#ff4a5a"},function(s){s.poly([10.6,14,14.4,14,17.6,149,7.4,149],"w",function(x){return x<11.6?3.4:x>14?1.2:2.4});s.rect(8,7,15,9,"w",function(x,y){return y<10?3.4:2});s.rect(9.2,60,6.4,6,"r",flat(2),{on:1});s.rect(9,78,7,6,"r",flat(2),{on:1})})}
function aspaG(f){return spr("aspG"+f,131,131,{w:"#f4f8ff"},function(s){for(var i=0;i<3;i++){var a=f/10*(TAU/3)+i*TAU/3,c=cs(a),n=sn(a),q=function(u,v){return[65.5+c*u-n*v,65.5+n*u+c*v]};s.poly([].concat(q(3,-2.4),q(16,-5),q(62,-1),q(63,.6),q(14,3),q(3,2.4)),"w",flat(3));s.poly([].concat(q(12,.4),q(62,.1),q(63,.6),q(14,3)),"w",flat(1.6),{on:1})}s.ell(65.5,65.5,4.4,4.4,"w",vol(65.5,65.5,4.4,4.4,.2))})}
L.badbuncio2={
 p:function(g,W,H,x,y,r,ry,rn,E){var yb=rd(y-ry-64),i,k;cielo(g,W,0,mx(30,yb-48),["#0a0a2c","#121240","#1e1a58","#38246e","#5a2e7a"]);for(i=0;i<110;i++)px(g,rn()*W,rn()*mx(20,yb-70),1,1,rn()<.3?"#ffffff":"#8a8ad8");
  /* cerros y parque eólico */for(i=0;i<W;i+=2){var c=yb-60+sn(i*.016+1)*10+sn(i*.05)*4;px(g,i,c,2,80,"#1a1440");px(g,i,c,2,2,"#4a2e78")}E.e=[];for(i=0;i<5;i++)E.e.push([W*(i+.5)/5+(rn()-.5)*30,yb-30+rn()*8]);
  /* tribuna de cinco filas con techo y luces */px(g,0,yb-54,W,66,"#181434");for(i=0;i<6;i++){px(g,0,yb-46+i*10,W,3,"#3c3470");px(g,0,yb-43+i*10,W,7,"#221c48")}px(g,0,yb-60,W,7,"#e83a5a");px(g,0,yb-60,W,2,"#ff9aa0");px(g,0,yb-54,W,2,K);for(i=0;i<W;i+=22){px(g,i+8,yb-53,6,2,"#fff4c0")}E.g=U.filas(rn,4,W,yb-33,5,10,11);
  px(g,0,yb+10,W,13,K);for(i=0;i<W/64+1;i++){var cc=["#e83a5a","#2a6ae0","#ffb02e","#1ca878","#8a4ae0"][i%5];px(g,i*64,yb+11,63,11,cc);px(g,i*64,yb+11,63,2,"#ffffff55");ST.txt(g,["KELVO","H2 LIBRE","GRAN PREMIO","EOLICA 07","A GALOPE"][i%5],i*64+6,yb+15,K)}
  /* pasto de afuera, cortado en franjas */for(i=0;i<H/14+1;i++)px(g,0,yb+23+i*14,W,14,i%2?"#1c5a3e":"#226a46");mota(g,rn,0,yb+23,W,H-yb,W*H/260,["#2f8050","#174a36","#3a9458"]);
  /* pista de arena alrededor: es carril rápido */elip(g,x,y+4,r+62,ry+48,K);elip(g,x,y,r+60,ry+46,"#f4f0ff");elip(g,x,y,r+57,ry+43,K);elip(g,x,y,r+56,ry+42,"#b8814e");recorta(g,x,y,r+55,ry+41,function(){mota(g,rn,x-r-56,y-ry-44,r*2+112,ry*2+88,r*9,["#a8703e","#cc9660","#94602f"]);for(k=1;k<4;k++)aro(g,x,y,r+8+k*12,ry+6+k*9,150,function(a,b,j){if(j%4)px(g,a,b,5,1,"#94602f")})});
  /* pasto del ruedo: gajos claros y oscuros, con el 8 de la caballa en medio */elip(g,x,y,r+7,ry+5,K);elip(g,x,y,r+5,ry+3.6,"#8adf78");recorta(g,x,y,r+3,ry+2,function(){px(g,0,0,W,H,"#2f9a58");for(k=0;k<24;k++){if(k%2)continue;g.fillStyle="#3aae62";g.beginPath();g.moveTo(x,y);for(var z=0;z<=4;z++){var a=(k+z/4)/24*TAU;g.lineTo(x+cs(a)*r*1.4,y+sn(a)*ry*1.4)}g.fill()}mota(g,rn,x-r,y-ry,r*2,ry*2,r*10,["#2a8a50","#5cc878","#48b868"]);
   for(k=0;k<34;k++){var a=rn()*TAU,d=.3+rn()*.65,X=x+cs(a)*r*d,Y=y+sn(a)*ry*d;px(g,X,Y,2,2,["#ffffff","#ffe27a","#ff9ac0"][k%3]);px(g,X,Y+2,1,2,"#1c6a40")}
   elip(g,x,y,66,49,"#f4f0ff");elip(g,x,y,62,45.6,"#7a3ad8");aro(g,x,y,57,41.6,36,function(a,b,j){px(g,a-2,b-2,5,4,j%2?"#f4f0ff":"#4a1ca0")});elip(g,x,y,49,35.4,"#5a24b8");[[-13,17,14],[13,15,12]].forEach(function(q){elip(g,x,y+q[0]+1,q[1]+3,q[2]+1,K);elip(g,x,y+q[0],q[1]+1,q[2]-1,"#ffffff");elip(g,x,y+q[0],q[1]-7,q[2]-6.4,"#5a24b8")})});
  /* arco de meta */for(i=0;i<14;i++)for(k=0;k<4;k++)px(g,x-10+k*5,y+ry+7+i*2.7,5,3,(i+k)%2?"#f4f6ff":"#141826");
  E.lz=[[x-r*.92,yb+30],[x+r*.92,yb+30]];E.lz.forEach(function(q){pie(g,reflector(),q[0],q[1])});
  var fg=capa(E),P0=[],N0=40;borde(x,y,r+59,ry+45,N0,function(X,Y,i,a,fr){P0[i]=[X,Y,fr]});P0.map(function(p,i){return[p,P0[(i+1)%N0],i]}).sort(function(a,b){return a[0][1]-b[0][1]}).forEach(function(q){var p=q[0],z=q[1],G=p[2]?fg:g;baranda(G,[p[0],p[1]],[z[0],z[1]],"#ffffff","#f0f0ff","#8a90c8",[13]);px(G,p[0]-2,p[1]-14,5,17,K);px(G,p[0]-1,p[1]-13,3,15,"#dfe2ff")});
  E.bd=P0.filter(function(p,i){return i%5===2});
  for(i=0;i<W/16+1;i++){/* cabezas del público de este lado */var im=U.gente(fl(rn()*12),["#2a2050","#3a2a68","#1c1840"]);fg.globalAlpha=1;pie(fg,im,i*16+rn()*6,H+2-rn()*5)}},
 a:function(g,t,E,x,y,r,ry,A){var i,te=A.e&&A.e.st==="tele";E.e.forEach(function(q,i){pie(g,eolico(),q[0],q[1]);var im=aspaG(fl(t*(8+i%3*2)+i*3)%10);g.drawImage(im,rd(q[0])-65,rd(q[1])-204);if(fl(t*1.3+i)%2)px(g,q[0]-1,q[1]-146,3,3,"#ff3d4d")});
  /* la ola recorre la tribuna */var pal=["#ffb02e","#2cf5ff","#ff4f86","#f4f0ff","#8adf78"];for(i=0;i<E.g.length;i++){var q=E.g[i],o=Math.pow(mx(0,sn(q[0]*.018-t*2.6)),6)*6+(te&&fl(t*9+q[2])%2?2:0);g.drawImage(U.gente(q[2],pal),rd(q[0])-5,rd(q[1])-13-rd(o));if(o>3)px(g,q[0]-4,q[1]-19,2,5,pal[q[2]%5])}
  for(i=0;i<5;i++)if(fl(t*7+i*13)%11===0){var X=(i*211+fl(t*7)*67)%E.W,Y=y-ry-90+(i*17)%40;px(g,X-3,Y,7,1,"#ffffff");px(g,X,Y-3,1,7,"#ffffff");px(g,X-1,Y-1,3,3,"#ffffff")}
  /* tablero con la carrera */var bx=rd(x-74),by=rd(y-ry-64-116);px(g,bx-4,by-4,156,62,K);px(g,bx-3,by-3,154,60,"#5a4a9a");px(g,bx-3,by-3,154,2,"#a89aff");px(g,bx,by,148,54,"#0c0a24");px(g,bx+20,by+58,5,40,"#3a3268");px(g,bx+124,by+58,5,40,"#3a3268");ST.txt(g,"VUELTA "+(1+fl(t/7)%8)+"/8",bx+6,by+5,"#ffd23c");for(i=0;i<4;i++){var k=(sn(t*.5+i*1.9)*.5+.5)*.7+.1,Y2=by+16+i*9;px(g,bx+6,Y2+6,136,1,"#2a2450");ST.txt(g,(i+1)+"",bx+6,Y2,["#ff5a7a","#2cf5ff","#ffd23c","#8adf78"][i]);var hx=bx+16+k*112,f=fl(t*10+i)%2,cc=["#ff5a7a","#2cf5ff","#ffd23c","#8adf78"][i];px(g,hx,Y2+1,8,3,cc);px(g,hx+7,Y2-1,3,3,cc);px(g,hx-2,Y2+1,2,1,cc);px(g,hx+(f?0:2),Y2+4,1,2,cc);px(g,hx+(f?7:5),Y2+4,1,2,cc)}
  /* flechas del carril rápido */for(i=0;i<44;i++){var a=i/44*TAU,on=(i-fl(t*12))%5===0||(i-fl(t*12))%5===-0;if(!on)continue;var X=x+cs(a)*(r+30),Y=y+sn(a)*(ry+23);px(g,X-3,Y-1,7,3,"#ffe27a")}
  E.lz.forEach(function(q,i){haz(g,q[0],q[1]-104,x+(i?1:-1)*(40+sn(t*.6+i)*50),y+20,26,120,"#fff6d0",.07)})},
 f:function(g,t,E,x,y,r,ry){delante(g,E);E.bd.forEach(function(p,i){if(!p[2])return;var X=p[0],Y=p[1]-12;px(g,X,Y-22,2,24,"#dfe2ff");for(var c=0;c<5;c++)for(var q=0;q<3;q++)px(g,X+2+c*4,Y-22+q*4+sn(t*7+c*.8+i)*1.6,4,4,(c+q)%2?"#f4f6ff":["#e83a5a","#7a3ad8","#141826"][i%3])});
  for(var i=0;i<22;i++){var Y=(t*(24+i%4*8)+i*47)%(E.H+10)-6,X=(i*83+sn(t*1.6+i)*20+E.W)%E.W;if(fl(t*7+i)%3)px(g,X,Y,2,3,["#ff4f86","#ffd23c","#2cf5ff","#8adf78"][i%4])}}};

/* =====================================================================================================
   BADBUNCIO 3 · LA PANTALLA ROTA: pedazos del patio y de la carrera flotando en el vacío, ventanas que miran, el piso se va en cuadritos
   ===================================================================================================== */
function trozo(src,sx,sy,s,seed){var c=document.createElement("canvas");c.width=c.height=s+8;var g=c.getContext("2d"),rn=R0(seed*31+5),n=5+fl(rn()*3),P=[];for(var i=0;i<n;i++){var a=(i+rn()*.6)/n*TAU,d=s*(.34+rn()*.16);P.push([rd(s/2+4+cs(a)*d),rd(s/2+4+sn(a)*d*.86)])}function f(o,q){g.beginPath();P.forEach(function(p,i){g[i?"lineTo":"moveTo"](p[0]+o,p[1]+q)});g.closePath()}
 f(2,4);g.fillStyle="#07050e";g.fill();g.save();f(0,0);g.clip();g.drawImage(src,sx,sy,s+8,s+8,0,0,s+8,s+8);g.fillStyle="rgba(40,60,255,.28)";g.fillRect(0,0,s+8,s+8);g.restore();g.lineWidth=2;f(-1,0);g.strokeStyle="#ff4fd8";g.stroke();f(1,0);g.strokeStyle="#7df9ff";g.stroke();
 /* sin suavizado en la orilla */var im=g.getImageData(0,0,s+8,s+8),D=im.data;for(i=3;i<D.length;i+=4)D[i]=D[i]>120?255:0;g.putImageData(im,0,0);return c}
L.badbuncio3={
 p:function(g,W,H,x,y,r,ry,rn,E){var i,k;px(g,0,0,W,H,"#050616");for(i=0;i<H;i+=3)px(g,0,i,W,1,"#0a0c26");for(i=0;i<W;i+=24)px(g,i,0,1,H,"#10143a");for(i=0;i<H;i+=24)px(g,0,i,W,1,"#10143a");for(i=0;i<130;i++){var c=["#2cf5ff","#ff4fd8","#4a5aff","#ffffff"][fl(rn()*4)];px(g,rn()*W,rn()*H,1+fl(rn()*3),1,c)}
  /* sol de la carga: aro enorme de cuadros */var sy=y-ry-54;elip(g,x,sy,92,86,"#141a5a");elip(g,x,sy,84,78,"#1c2a8a");elip(g,x,sy,70,65,"#0a0e36");for(i=0;i<7;i++)px(g,x-90,sy+14+i*9,180,2+i*.6,"#050616");E.so=[x,sy];
  /* grietas grandes que salen de atrás */g.fillStyle="#7df9ff";for(i=0;i<9;i++){var a=rn()*TAU,X=x+cs(a)*(r+20),Y=y+sn(a)*(ry+16);for(k=0;k<34;k++){px(g,X,Y,k<12?3:k<24?2:1,k<12?2:1,k%7===3?"#ffffff":"#3ac8ff");X+=cs(a)*6+(rn()-.5)*8;Y+=sn(a)*6+(rn()-.5)*8}}
  /* piso: losetas del patio y del pasto revueltas; en la orilla se deshace */var S=20;function hay(a,b){var q=Math.pow((a-x)/(r+6),2)+Math.pow((b-y)/(ry+5),2);return q<.86||q<1.12&&((fl(a/S)*7+fl(b/S)*13)%5)>1}
  var A1=null,A2=null;try{A1=EA.arma("badbuncio1",{r:E.r,ry:E.ry});A2=EA.arma("badbuncio2",{r:E.r,ry:E.ry})}catch(z){}
  for(var pa=0;pa<2;pa++)for(var b=rd((y-ry-30)/S)*S;b<y+ry+34;b+=S)for(var q=rd((x-r-30)/S)*S;q<x+r+34;q+=S){if(!hay(q+S/2,b+S/2))continue;if(!pa){px(g,q-1,b,S+2,S+9,K);px(g,q,b+S,S,7,"#1c2a9a");px(g,q,b+S,S,1,"#7df9ff");continue}var h=(fl(q/S)*17+fl(b/S)*29)%11,src=h<4&&A1?A1:h<9&&A2?A2:null;if(src)g.drawImage(src.c,q-x+src.x,b-y+src.y,S,S,q,b,S,S);else px(g,q,b,S,S,h%2?"#2a1a78":"#1a2a8a");px(g,q,b,S,S,h<4?"rgba(60,20,150,.42)":"rgba(10,40,160,.5)");px(g,q,b,S,1,"rgba(160,240,255,.5)");px(g,q+S-1,b,1,S,"rgba(4,6,30,.6)")}
  /* emblema: ojo de potro partido */elip(g,x,y,58,42,K);elip(g,x,y,55,39.4,"#2cf5ff");elip(g,x,y,51,36,"#0c1250");elip(g,x,y,30,30,"#ff4fd8");elip(g,x,y,26,26,"#5a1a9a");px(g,x-15,y-7,30,14,"#050616");px(g,x-13,y-5,8,4,"#ffffff");for(i=0;i<9;i++)px(g,x-58,y-30+i*8+(i%2),116,1,"#050616");for(k=0;k<26;k++){px(g,x-14+k+(k%3)*2,y-42+k*3.3,3,4,K);px(g,x-13+k+(k%3)*2,y-42+k*3.3,1,4,"#ffffff")}
  /* pedazos flotando */E.t=[];for(i=0;i<16;i++){a=i/16*TAU+rn()*.3;var d=1.2+rn()*.5,s=30+fl(rn()*4)*12,X=x+cs(a)*(r+20)*d,Y=y+sn(a)*(ry+30)*d,src=i%2?A1:A2;if(!src)continue;E.t.push([trozo(src.c,cl(rn()*(src.W-90),0,src.W-90),cl(src.y-src.ry-90+rn()*200,0,src.H-90),s,i+3),X,Y,rn()*6,i])}
  /* ventanas que miran */E.w=[[.12,.2,64,42],[.88,.26,72,46],[.1,.72,58,40],[.9,.76,66,44],[.32,.09,54,34],[.7,.08,58,36]].map(function(q){return[rd(W*q[0]-q[2]/2),rd(H*q[1]-q[3]/2),q[2],q[3]]})},
 a:function(g,t,E,x,y,r,ry,A){var i;/* aro de carga que nunca acaba */for(i=0;i<24;i++){var a=i/24*TAU,on=(i-fl(t*14)%24+24)%24;px(g,E.so[0]+cs(a)*77-4,E.so[1]+sn(a)*72-4,8,8,on<9?["#ffffff","#c8fbff","#7df9ff","#2cf5ff","#2cc8ff","#2a9aff","#2a6aff","#2a4ae0","#2438a8"][on]:"#1a2470")}
  E.w.forEach(function(q,i){var X=q[0]+rd(sn(t*.9+i)*4),Y=q[1]+rd(sn(t*1.3+i*2)*5),w=q[2],h=q[3],gl=fl(t*3+i*5)%9===0?rd(sn(t*60)*4):0;px(g,X+3,Y+4,w,h,"rgba(0,0,0,.6)");px(g,X-1+gl,Y-1,w+2,h+2,K);px(g,X+gl,Y,w,h,"#ece6ff");px(g,X+gl,Y,w,8,i%2?"#ff4fd8":"#2c7aff");px(g,X+w-7+gl,Y+2,4,4,"#fff");px(g,X+3+gl,Y+10,w-6,h-13,"#0e0c34");/* ojo que te sigue */var P=N.R&&N.R.P,Q=N.R&&N.R.arena,mx2=0,my2=0;if(P&&Q){mx2=cl((P.x-Q.x+x-X-w/2)/40,-6,6);my2=cl((P.y-Q.y+y-Y-h/2)/50,-3,3)}var ex=X+w/2+gl,ey=Y+h/2+4,ce=fl(t*1.1+i*1.7)%6===0&&t*1.1%1<.2;if(ce)px(g,ex-14,ey,28,2,"#ffd23c");else{elip(g,ex,ey,15,8,"#ffd890");elip(g,ex+mx2,ey+my2,6.6,6.6,"#ff8a2e");px(g,ex+mx2-4,ey+my2-2,8,4,K);px(g,ex+mx2-3,ey+my2-2,2,2,"#fff")}});
  E.t.forEach(function(q,i){if(q[2]>y+20)return;var Y=q[2]+sn(t*.8+q[3])*7;g.drawImage(q[0],rd(q[1]-q[0].width/2),rd(Y-q[0].height/2))});
  /* franja de falla */if(fl(t*4)%5===0){var Y=(fl(t*4)*97)%E.H;g.globalAlpha=.35;px(g,0,Y,E.W,6,"#2cf5ff");px(g,0,Y+8,E.W,2,"#ff4fd8");g.globalAlpha=1}
  /* cuadritos que se desprenden del borde */for(i=0;i<40;i++){var a=i/40*TAU,k=(t*.5+i*.381)%1,X=x+cs(a)*(r+10+k*46),Y=y+sn(a)*(ry+8+k*30)-k*26,s=rd((1-k)*7);if(s>0){px(g,X-1,Y-1,s+2,s+2,K);px(g,X,Y,s,s,i%3?"#2cf5ff":"#ff4fd8")}}},
 f:function(g,t,E,x,y,r,ry){E.t.forEach(function(q){if(q[2]<=y+20)return;var Y=q[2]+sn(t*.8+q[3])*7;g.drawImage(q[0],rd(q[1]-q[0].width/2),rd(Y-q[0].height/2))});
  /* caja de texto de la novela, rota */var X=rd(x-120),Y=rd(y+ry+54+sn(t*1.1)*3);if(Y<E.H-40){px(g,X-3,Y-3,246,44,K);px(g,X-2,Y-2,244,42,"#ff9ac8");px(g,X,Y,240,38,"#fff4fa");for(var i=0;i<6;i++)px(g,X+150+i*4,Y+i*7-2,5,8,K);var s="¿SEGUIR JUGANDO?   SI   SI   SI",n=fl(t*9)%(s.length+14);ST.txt(g,s.slice(0,n),X+10,Y+16,"#8a2a6a")}}};
/* ===== SIGUE ===== */
})(N);
