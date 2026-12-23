/* NEONIA · TRAJES DE FUNCIÓN ESPECIAL: un traje por héroe, inspirado en géneros de cine y de anime (samuráis, piratas, robots gigantes, chicas mágicas…).
   Todo es diseño propio: ningún personaje, marca ni logotipo de nadie. Usan el esqueleto de cada héroe (AH.traje), así que se animan igual que el original. */
(function(N){"use strict";
var AH=N.AH;if(!AH||!AH.traje)return;
var Q=AH.kit,M=Q.M,limb=Q.limb,chain=Q.chain,rpoly=Q.rpoly,sq=Q.sq,arcfx=Q.arcfx,tone=Q.tone,sph=Q.sph,tail=Q.tail,flat=Q.flat,ORO=Q.ORO,BLA=Q.BLA,CIA=Q.CIA,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
function str(s,x1,y1,x2,y2,m,t,ik,r){Q.str(s,x1,y1,x2,y2,m,t,ik,r,1)}
function so(s,x1,y1,x2,y2,m,t,r){Q.str(s,x1,y1,x2,y2,m,t,null,r)}
/* polígono con luz de arriba a la izquierda */
function P(s,p,m,b,ik,ax,ay){var x=0,y=0,n=p.length/2;for(var i=0;i<p.length;i+=2){x+=p[i]/n;y+=p[i+1]/n}ax=ax==null?.05:ax;ay=ay==null?.05:ay;s.poly(p,m,function(u,v){return tone((b==null?.5:b)-(u-x)*ax-(v-y)*ay)},{ink:ik})}
function E(s,x,y,rx,ry,m,b,ik){s.ell(x,y,rx,ry,m,sph(x-rx*.25,y-ry*.3,rx*1.15,ry*1.15,b||.1),{ink:ik})}
function px(s,x,y,w,h,c){sq(s,x,y,w,h,c)}
function estrella(s,x,y,r,c,c2){s.poly([x,y-r,x+r*.3,y-r*.3,x+r,y-r*.25,x+r*.45,y+r*.25,x+r*.62,y+r,x,y+r*.5,x-r*.62,y+r,x-r*.45,y+r*.25,x-r,y-r*.25,x-r*.3,y-r*.3],c,null,{fx:1});if(c2)px(s,x-.5,y-.6,1,1,c2)}
/* telas */
var NEG=M(["#07060d","#14121f","#24213a","#3d3960","#6a6494"]),VINO=M(["#2a0616","#5c0d26","#a01a34","#dc3a44","#ff8a78"]),ROJO=M(["#3c0716","#8a1024","#d8263a","#ff5a52","#ffb09c"]),AZU=M(["#0a1238","#16286e","#2450c4","#4a8af4","#a4ccff"]),TUR=M(["#07303c","#0d6272","#16a8a8","#5ce4d4","#cffff4"]),
 ROS=M(["#5a1244","#b02a78","#f45aa8","#ff9ccc","#ffe0f0"]),LAV=M(["#3a2470","#6a48b8","#a07cf0","#ccb0ff","#f0e6ff"]),CREMA=M(["#6a5470","#a898b4","#e4d8e8","#fff8f8","#ffffff"]),VER=M(["#0c2c1c","#1c5c30","#3c9c44","#7cd45c","#d0f89c"]),PANZA=M(["#6a5a2a","#a8984a","#e4d878","#fbf4ac","#fffce0"]),
 CAFE=M(["#28140e","#50281a","#8a4a28","#c07c44","#ecbc80"]),GRI=M(["#0d0d12","#26262e","#46464f","#74747e","#b4b4be"]),GAB=M(["#25242a","#4a4952","#7a7882","#a8a6ae","#dcdae0"]),PIELG=M(["#26252c","#55535c","#8c8a92","#c0bec4","#ecebee"]),INDI=M(["#0a0a20","#15163c","#242860","#3e4690","#7480cc"]),
 PLATA=M(["#262c40","#56607c","#96a2bc","#d4dcec","#ffffff"]),LIMA=M(["#1e3a0c","#3e7a18","#86d42c","#c4fa5c","#f4ffd0"]),AMAR=M(["#4a2c08","#9a6410","#f0b820","#ffe05c","#fff8c0"]),MORA=M(["#1c0a34","#3a1666","#6428a4","#9a58e0","#d0a8ff"]),BARBA=M(["#6a6a8a","#a4a8c4","#dfe4f2","#ffffff","#ffffff"]);
var L=[];function T(h,k,n,g,c,o){AH.traje(h,k,o);L.push({h:h,tr:k,n:n,g:g,c:c})}
var S1=function(v){return sin(v*TAU)};

/* ================= NOVA · samurái ================= */
(function(){
function sode(s,x,y,b,ik){P(s,[x-3.2,y-2.2,x+2.6,y-2.6,x+3.2,y+4.6,x-3.8,y+5],NEG,.45+b,ik,.07,.04);so(s,x-3.2,y+.4,x+2.6,y+.1,VINO,3,.6);so(s,x-3.4,y+2.6,x+2.8,y+2.3,VINO,3,.6);so(s,x-3,y-2,x+2.4,y-2.4,ORO,3,.5);so(s,x-3.6,y+4.7,x+3,y+4.3,ORO,2,.5)}
T("nova","samurai","Samurái de neón","Película de samuráis",1400,{leg:NEG,shin:VINO,boot:NEG,sole:ORO,hand:Q.PIEL.lup,arm:[[NEG,0,1.5],[VINO,1.35,1.8,.2]],
 re:{tela:NEG,"torso.tela":VINO,"an.tela":NEG,"af.tela":NEG,"legs.tela":NEG,"legs.blanco":NEG,"legs.gris":NEG,naranja:TUR,rojo:TUR,"torso.oro":ORO,"torso.blanco":CREMA},
 atras:["vaina","bandera"],
 wv:function(c,n){return n==="bandera"?tail(c,18.4,11,1.6+1.6*(c.p.sp||0),c.p.ph||0,.7):undefined},
 pinta:{
  bandera:function(s){str(s,20.6,27,18,3.6,ORO,2,"asta",.7);P(s,[17.8,4,8.6,5.4,9.4,10,8.4,17.4,18.8,16],ROS,.45,"ban",.05,.03);s.ell(13.4,10.6,3,3,"#fff4c8",null,{fx:1});s.ell(13.4,10.6,1.8,1.8,"#ff3a78",null,{fx:1});so(s,9,15.4,18.4,14.2,ORO,3,.5)},
  vaina:function(s){str(s,27,32.6,13.4,39.4,NEG,2,"va",1.2);so(s,24,33.6,14,38.8,VINO,3,.45);str(s,14.4,39,13.2,39.6,ORO,3,"va",1.3)},
  torso:function(s){/* peto lacado con amarres */P(s,[23.2,24.6,33.8,24.2,34.2,31.6,23,32],NEG,.5,"pe",.05,.05);[26,28,30].forEach(function(y,i){so(s,23.4,y,34,y-.3,i%2?VINO:VINO,3,.6);for(var x=24.4;x<33.6;x+=2.2)px(s,x+(i%2),y-.4,.7,.8,"#ffb09c")});E(s,28.8,26.6,1.7,1.7,ORO,.2,"mo");str(s,22.6,32,34.4,31.6,ORO,2,"obi",1);
   /* faldones */[[22.4,26.2],[26.4,30.2],[30.4,34.4]].forEach(function(q,i){P(s,[q[0],32.6,q[1],32.4,q[1]+.3+(i-1)*.5,37.4,q[0]-.3+(i-1)*.5,37.6],NEG,.45,"fa"+i,.08,.05);so(s,q[0]+.2,34.4,q[1]-.2,34.3,VINO,3,.6);so(s,q[0]+(i-1)*.4,36.8,q[1]+(i-1)*.4,36.6,ORO,3,.5)})},
  head:function(s){/* nuquera en tres láminas */[[0,16.6],[1,15.8],[2,15]].forEach(function(q,i){P(s,[22.4,11.4+i*3,25.4,12+i*3,25,15.4+i*2.6,q[1],16+i*2.4,q[1]+.8,13+i*2.6],NEG,.42-i*.06,"nu"+i,.05,.05);so(s,q[1]+.4,15.7+i*2.4,24.6,15.1+i*2.6,VINO,3,.6)});
   /* casco */s.fill(function(x,y){var u=(x-29.2)/8.2,v=(y-13.2)/7.4;return y<13.4&&u*u+v*v<1},[20,5,38,14],NEG,sph(26.6,8.6,10,9,.18),{ink:"ka"});[-4.4,-1.4,1.6,4.6].forEach(function(d){so(s,29.2+d*.5,6.6,29.2+d*1.4,12.6,NEG,1,.45)});P(s,[20.2,12.4,37.8,12,39.6,14.4,30,13.8,20.6,15.2],VINO,.5,"vi",.03,.1);so(s,20.6,12.8,38,12.5,ORO,3,.6);
   /* cuernos y sol */P(s,[29.4,11.6,24.4,8.4,22,3.4,25.8,6.6,30.6,9.4],ORO,.62,"cu1",.03,.08);P(s,[31.6,11.6,36.4,8.2,38.8,3,34.8,6.4,30.8,9.4],ORO,.5,"cu2",.05,.08);E(s,30.6,10.6,2.1,2.1,ROJO,.2,"so");px(s,29.8,9.8,1,1,"#ffe0d0")}},
 sobre:function(s,c,x,y){sode(s,x-.4,y,0,"so1")}})})();

/* ================= VOLT · piloto de robot gigante ================= */
T("volt","piloto","Piloto de coloso","Anime de robots gigantes",1400,{leg:MORA,shin:BLA,boot:BLA,sole:LIMA,hand:BLA,arm:[[BLA,0,.7,.2],[MORA,.55,1.35],[BLA,1.25,1.9,.3]],del:["acc"],
 re:{"torso.tela":BLA,tela:BLA,"head.tela":NEG,"legs.naranja":MORA,"legs.rojo":MORA,"legs.tela":BLA,"legs.gris":BLA,"legs.blanco":BLA,"torso.naranja":MORA,"torso.rojo":MORA,"an.piel":MORA,"af.piel":MORA,"torso.oro":AMAR,"legs.oro":AMAR,"torso.cian":CIA,"head.oro":AMAR},atras:["mochi"],
 pinta:{
  mochi:function(s){P(s,[12.4,12.6,16.4,14.4,18.6,24,14.6,25],BLA,.55,"al1",.08,.02);P(s,[12.4,12.6,14,13.2,16,23.8,14.6,25],LIMA,.5,"al1",.05,.02);P(s,[11.8,22.4,19.6,21,21.4,31.4,14.6,33.4],BLA,.45,"mo",.06,.05);so(s,13,25.4,20.4,24.2,MORA,2,.9);[[14.4,33.6],[18.4,32.6]].forEach(function(q){E(s,q[0],q[1],1.9,1.5,NEG,.1,"to");px(s,q[0]-1,q[1]+.4,2,1.2,"#5ce8ff");px(s,q[0]-.4,q[1]+1.4,1,1.6,"#e4ffff")})},
  torso:function(s){P(s,[20.8,22,32,21.8,32.4,27.4,27,29.4,21,28.4],BLA,.6,"pe",.05,.05);P(s,[24.8,23.4,30.6,23.2,29.6,26.6,27.6,28,25.4,26.8],LIMA,.55,"pr",.05,.08);E(s,27.6,25,1.5,1.4,CIA,.3,"ge");px(s,27,24.2,1,1,"#ffffff");[22,31].forEach(function(x){px(s,x-.4,24.6,1.8,.9,"#9dff5c");px(s,x-.4,26.2,1.8,.9,"#9dff5c")});str(s,20.6,31.4,32.6,31,NEG,2,"ci",1);px(s,25.8,30.2,2.6,2,"#ffd23c");str(s,23.6,21.4,31,21.2,LIMA,2,"cu",1)},
  head:function(s){/* diadema con antenas en V y auriculares */so(s,21.4,14.6,33.6,13.6,BLA,3,1.1);P(s,[27.4,14.2,25.6,8,20,2.4,27.6,4.6,32,10,31.8,14],LIMA,.6,"v1",.05,.05);so(s,22.4,4,29.6,11.6,LIMA,4,.5);P(s,[27.6,11.4,31.8,11,31,14.6,28.4,14.8],BLA,.6,"jo",.06,.06);s.ell(29.7,12.9,1.1,1.1,"#5ce8ff",null,{fx:1});E(s,22,17,2.3,2.6,BLA,.2,"oi");E(s,22,17,1.1,1.3,CIA,.3,"oi2");P(s,[20.6,15.4,17,9.6,19.4,10.4,22.4,14.6],BLA,.5,"an",.05,.05);so(s,23.6,19.4,26.4,20.6,NEG,2,.5)}},
 mid:function(s,c){var k=c.J.nl.k,k2=c.J.fl.k;P(s,[k[0]-1.6,k[1]-2,k[0]+2.2,k[1]-1.8,k[0]+1.8,k[1]+2,k[0]-1.2,k[1]+1.8],BLA,.6,"rod",.08,.08);px(s,k[0],k[1]-.6,1.2,1,"#ffd23c")},
 sobre:function(s,c,x,y){P(s,[x-4.4,y-3.4,x+1.6,y-4,x+3.6,y-.4,x+2,y+2.6,x-3.8,y+3],BLA,.6,"ho",.06,.07);P(s,[x-4.4,y-3.4,x-1.6,y-3.7,x-1.8,y+2.8,x-3.8,y+3],LIMA,.5,"ho",.04,.05);px(s,x,y-1.6,2,.9,"#6428a4")}});

/* ================= KUMO · maestro de kung-fu ================= */
T("kumo","maestro","Maestro del monte","Cine de kung-fu",1400,{mid:function(s,c){var J=c.J,p=c.p,a=J.nl.k,b=J.fl.k,x=J.hip[0],y=J.hip[1],w=S1((p.ph||0)-.15)*1.4*(p.sp||0),m=Math.max(a[0],b[0]),l=Math.min(a[0],b[0]);P(s,[x-2,y-1,x+4.4,y-1,m+2,y+4,m+.8+w,y+7.6,m-1.4+w,y+6.4,(x+m)/2-1,y+7-w,x-1,y+4],NEG,.45,"fa",.06,.03);so(s,x+3,y-.4,m+.4+w,y+6.4,ORO,3,.6);so(s,x+.6,y,(x+m)/2,y+5.6,ROJO,3,.55)},
leg:NEG,boot:NEG,sole:ROJO,hand:Q.PIEL.lup,
 re:{gris:[ROJO,.15,.85],"torso.blanco":[ROJO,.2,1],cian:ORO,"head.oro":NEG,"head.naranja":NEG,"head.piel":[NEG,.35,1.05],"head.gris":BLA,"head.blanco":BLA,"staff.tela":CAFE,"staff.piel":ORO,"legs.oro":ORO},eye:null,
 pinta:{
  torso:function(s){/* broche de nudos y faja */[[25.4,22.6],[25.9,25.2],[26.4,27.8]].forEach(function(q){str(s,q[0]-1.6,q[1],q[0]+1.6,q[1]-.2,ORO,3,"br",.55)});P(s,[21,30.6,31.4,30.2,31.6,33,21,33.4],ORO,.5,"fj",.04,.1);P(s,[25,33,27.8,33,28.6,39.4,26.6,38.4,24.8,39.6],ORO,.45,"fj2",.05,.03)},
  head:function(s){/* cara limpia, cejas y barba larguísimas */P(s,[22,15.6,31.8,15.6,32,20.4,28.6,22.4,24,21.6,22,19],Q.PIEL.lup,.5,"ca",.05,.05);px(s,25.4,17.8,2.2,.9,"#2a1420");px(s,29.4,17.8,2,.9,"#2a1420");P(s,[23,16.6,27.8,15.9,28.2,16.9,23.4,18.4,21.8,20.6],BARBA,.7,"ce",.02,.05);P(s,[29,16.2,32,16,33.4,18.6,32.2,17.4,29.2,17.4],BARBA,.6,"ce2",.02,.05);P(s,[23.4,19.8,28,20.2,32.2,19.6,31.2,24.4,29,29.6,27.4,34.6,25.8,29.4,24,24.6],BARBA,.6,"ba",.05,.02);so(s,26.4,23,27,31,BARBA,1,.45);so(s,29,22.6,28.4,28,BARBA,1,.45);so(s,24.4,20.4,28,21,BARBA,4,.8);so(s,28,21,31.6,20.2,BARBA,3,.8);px(s,27.4,21.6,1.6,.8,"#8a3a40");
   /* borla y filo del sombrero */so(s,15.6,15.4,24.6,10,ORO,2,.4);so(s,24.6,10,34.4,15,ORO,2,.4);str(s,16.6,15.6,33.6,15.6,ORO,3,"fs",.5);E(s,24.6,8.6,1.4,1.2,ROJO,.2,"bo");str(s,17.6,16,16.8,21,ROJO,3,"bl",.6);str(s,16.8,20.6,16.6,23,ORO,3,"bl",.8)}}});

/* ================= PIXA · chica mágica ================= */
(function(){
function varita(s,x,y,a,k){var dx=sin(a),dy=-cos(a);str(s,x-dx*3,y-dy*3,x+dx*7,y+dy*7,CREMA,3,"va",.7);var X=x+dx*9.4,Y=y+dy*9.4;s.ell(X,Y,3.6,3.6,ROS,flat(2),{ink:"vb"});estrella(s,X,Y,2.9,"#ffe25c","#ffffff");P(s,[x+dx*6-3,y+dy*6-1.2,x+dx*6,y+dy*6,x+dx*6+3,y+dy*6-1.2,x+dx*6+2.4,y+dy*6+1.4,x+dx*6-2.4,y+dy*6+1.4],ROS,.6,"vl",.02,.06)}
T("pixa","magica","Guardiana de la señal","Anime de chicas mágicas",1600,{leg:CREMA,shin:ROS,boot:ROS,sole:CREMA,hand:CREMA,arm:[[CREMA,0,.6,.35],[Q.PIEL.gra,.5,1.2],[CREMA,1.1,1.8,.1],[ROS,1.55,1.75,.25]],del:["drone"],eye:null,
 re:{tela:[ROS,.03,.34],gris:[ROS,.05,.5],"torso.tela":[CREMA,.02,.26],"an.tela":[CREMA,.02,.28],"af.tela":[CREMA,.02,.28],"tail.tela":[LAV,.02,.3],"legs.tela":[CREMA,.02,.28],"head.tela":[ROS,.02,.3],"head.rojo":ROS,verde:ORO,"legs.verde":ROS,"tail.verde":CREMA,blanco:ROS,naranja:Q.PIEL.gra,piel:Q.PIEL.gra},atras:["estre","lazoA"],
 wv:function(c,n){return n==="lazoA"?tail(c,22,10,1.2+2*(c.p.sp||0),c.p.ph||0,.8):undefined},
 pinta:{
  estre:function(s){estrella(s,13.4,16.4,3.8,"#ffd23c","#ffffff");px(s,12.2,16,1,1.4,"#5a2a5a");px(s,14.4,16,1,1.4,"#5a2a5a");px(s,9,20.4,1,1,"#fff0a0");px(s,17,11.6,1,1,"#fff0a0");px(s,10,12.4,1,1,"#ff9ccc")},
  lazoA:function(s){P(s,[22.6,31.4,13.6,34,10.4,40.6,16,38.6,21,35],LAV,.5,"la",.05,.03);P(s,[22,31.6,14,28.6,10.4,30.4,14.6,33,22,33.4],LAV,.6,"lb",.05,.05)},
  "head<":function(s){/* coletas largas */P(s,[20,11,14.6,12.6,11.8,18.6,12.6,26.6,10.4,32.4,15.4,28.4,17.4,21,21.4,15],ROS,.55,"co",.06,.02);so(s,14.6,15,14,25,ROS,4,.5)},
  head:function(s){/* cara abierta con ojos grandes */P(s,[27,19.6,31.2,19.6,31.4,23.4,27,23.4],Q.PIEL.gra,.35,"ca",.04,.05);P(s,[24.6,14,33.8,14,34,18.8,32,21.2,28,21.4,25,19],Q.PIEL.gra,.6,"ca",.04,.04);[[26.6],[30.8]].forEach(function(q,i){px(s,q[0],14.9,2.4,3.4,"#ffffff");px(s,q[0]+(i?.2:.6),15.2,1.7,3,"#3a78e8");px(s,q[0]+(i?.2:.6),16.8,1.7,1.4,"#1a2a78");px(s,q[0]+(i?.2:.6),15.2,.8,.9,"#ffffff");px(s,q[0]-.3,14.2,2.9,.8,"#7a1a4c")});px(s,26,18.8,1.4,.7,"#ff9cb4");px(s,32,18.8,1.4,.7,"#ff9cb4");px(s,29.4,19.4,1.4,.7,"#e05a78");
   /* fleco, tiara y moños */P(s,[22.8,15,23.4,9.6,28,7.4,33,8.8,34.6,14,32,12.8,30.6,14.8,28.4,12.6,26.4,15,25,13,24,18.4],ROS,.55,"fl",.05,.06);so(s,25,9.8,31.4,9.2,ROS,4,.6);P(s,[25.4,11.6,28,9.6,29.4,6.4,30.8,9.4,33.4,11.2,29.4,12.6],ORO,.65,"ti",.05,.06);s.ell(29.4,10.4,1.1,1.1,"#4ae8ff",null,{fx:1});px(s,29,9.8,.8,.8,"#ffffff");[[20.6,9.6,1]].forEach(function(q){P(s,[q[0],q[1],q[0]-5.4,q[1]-4,q[0]-5,q[1]+2.6],AMAR,.6,"m1",.05,.05);P(s,[q[0],q[1],q[0]+3.6,q[1]-5,q[0]+5.2,q[1]-.6],AMAR,.5,"m2",.05,.05);E(s,q[0],q[1],1.5,1.5,ROJO,.2,"m3")})},
  torso:function(s){/* moño del pecho, cintura y holanes */P(s,[21.6,22.6,33.6,22.4,32.6,25.4,22.6,25.6],LAV,.6,"ho",.04,.08);P(s,[28,24.6,21.8,21.4,21.4,27.8,24,27.4],ROS,.62,"b1",.03,.04);P(s,[28,24.6,34.2,21.2,34.4,27.6,32,27.2],ROS,.5,"b1",.03,.04);P(s,[27,25.6,29,25.6,31.4,30,28.6,28.6,25,30],ROS,.45,"b1",.03,.04);s.ell(28,24.6,1.5,1.5,"#ffd23c",null,{fx:1});px(s,27.4,23.8,.9,.9,"#ffffff");P(s,[24,29.4,32.2,29.4,33,31.6,23.6,31.8],LAV,.5,"ci",.04,.08);
   P(s,[23.4,31.2,33.2,31,37.6,37,34.6,37.6,32.4,36.4,29.8,38.2,27,36.8,24,38.4,21.8,36.8,18.6,37.6],ROS,.55,"fa",.04,.07);so(s,19.6,36.8,24,37.6,CREMA,4,.6);so(s,24,37.6,30,37.4,CREMA,4,.6);so(s,30,37.4,36.8,36.6,CREMA,4,.6)}},
 mid:null,under:null,
 fx:function(s,c){var p=c.p,J=c.J,i;if(p.cur){var h=J.fa.h;for(i=0;i<3;i++)estrella(s,h[0]+8+i*2.4+p.cur,h[1]-7+i*4.4,2.2-i*.4,i%2?"#ff9ccc":"#ffe25c","#ffffff")}if(p.hol)for(i=0;i<5;i++){var a=i/5*TAU+p.i*.5,r=9+p.hol*2.4;estrella(s,J.hip[0]+cos(a)*r,15+sin(a)*r*.7,1.8,i%2?"#ff9ccc":"#ffe25c","#ffffff")}},
 sobre:function(s,c,x,y,q){var h=q?[34.6,30+(c.p.ao||0)]:c.J.fa?c.J.fa.h:[31,28],p=c.p.af||[0,0],a=q?.75:.5-(p[0]+p[1]-60)*.0175*.7;varita(s,h[0],h[1],a,0);P(s,[x-2.8,y-2.2,x+2.4,y-2.6,x+3,y+1.6,x-3,y+2],CREMA,.65,"ma",.06,.08)}})})();

/* ================= BRINCO · superhéroe de historieta ================= */
T("brinco","super","El Resorte","Historieta de superhéroes",1400,{leg:MORA,shin:TUR,boot:TUR,sole:AMAR,hand:TUR,arm:[[MORA,0,1.3],[TUR,1.2,1.9,.25]],del:["rib","braid"],
 re:{"legs.tela":MORA,"torso.tela":MORA,"torso.naranja":MORA,"torso.rojo":MORA,"torso.oro":MORA,"torso.piel":MORA,"an.piel":MORA,"af.piel":MORA,"an.blanco":TUR,"an.gris":TUR,"af.blanco":TUR,"af.gris":TUR,"legs.blanco":TUR,"legs.gris":TUR,"legs.rojo":TUR,"legs.naranja":TUR,"head.rojo":AMAR,"head.naranja":AMAR},atras:["capa"],
 wv:function(c,n){return n==="capa"?tail(c,22,13,1.6+3*(c.p.sp||0),c.p.ph||0,.7):undefined},
 pinta:{
  capa:function(s){P(s,[24,23.4,18,24.4,12.4,29,6.4,37.4,9,38.4,8.6,42,13.4,40.4,15.4,43.4,19.4,39.4,24,36,25.6,28],AMAR,.48,"cp",.03,.03);so(s,20.4,27,12,37.6,AMAR,1,.6);so(s,22.4,30,17,39,AMAR,1,.6);so(s,19.4,25.2,10.6,34,AMAR,4,.5)},
  torso:function(s){/* emblema: un resorte dentro de un rombo */P(s,[28,24.6,32.4,27.4,28,32,23.6,27.6],TUR,.6,"em",.05,.06);so(s,26,26.8,30,26.4,AMAR,2,.55);so(s,30,26.4,26.4,28.2,AMAR,2,.55);so(s,26.4,28.2,29.6,28,AMAR,2,.55);so(s,29.6,28,27.4,29.8,AMAR,2,.55);str(s,22.4,33,33.2,32.6,TUR,3,"ci",1.1);px(s,26.8,31.8,2.4,2.2,"#f0b820");P(s,[21.8,23.6,33.2,23.2,32,25.4,27.6,26,23,25.8],AMAR,.55,"cu",.04,.07)},
  head:function(s){/* antifaz con ojos blancos */P(s,[23.4,18.2,35.8,17.6,36,20.6,33.2,21.8,30.4,20.8,27.6,22,24,21.2],TUR,.55,"an",.04,.06);P(s,[26,18.8,29.6,19.2,29.2,20.9,26.6,20.7],"#ffffff",null,"an");s.poly([26,18.8,29.6,19.4,29.2,21,26.6,20.8],"#ffffff",null,{fx:1});s.poly([31.4,19.4,34.6,18.6,34.2,20.6,31.8,20.9],"#ffffff",null,{fx:1});P(s,[23.8,18.6,20.4,15.4,24.6,16.6],TUR,.6,"pu",.05,.05)}},eye:null,
 sobre:function(s,c,x,y){str(s,x-1.4,y-2.4,x+2.6,y-2,AMAR,3,"cl",1.2)}});

/* ================= ZAFIRA · capitana pirata ================= */
T("zafira","pirata","Capitana del canal","Película de piratas",1400,{leg:CREMA,shin:CAFE,boot:CAFE,sole:NEG,arm:[[VINO,0,1.72],[ORO,1.5,1.8,.25]],front:["nk","hd","ht","er"],
 re:{tela:VINO,"legs.tela":CREMA,"legs.blanco":CAFE,"legs.gris":CAFE,blanco:CREMA,gris:CREMA,oro:ORO,naranja:ORO,rojo:ORO},atras:["sable"],
 pinta:{
  sable:function(s){P(s,[25,32,17,35.4,10.6,40.8,9.8,42.6,13,41.6,19.4,37.4,26,34],PLATA,.62,"sa",.03,.08);so(s,24.6,33.2,12,41.2,PLATA,4,.4);P(s,[24,30,29.6,30.6,28.8,34.6,24.4,34.6],ORO,.55,"gu",.05,.05)},
  torso:function(s){P(s,[27.2,24,32.4,23.8,32,29,28.2,29.2],CREMA,.65,"ca",.05,.06);[25,26.6,28.2].forEach(function(y,i){str(s,27.6,y,31.6,y+.6,CREMA,1,"hl",.5)});P(s,[22.4,30.6,34.2,30.2,34.4,33,22.4,33.6],TUR,.55,"fj",.04,.08);P(s,[23,33,25.6,33,24.6,39.6,22.6,38,20.4,38.8],TUR,.5,"fk",.05,.03);px(s,28,30.8,3,2.2,"#ffd257");px(s,28.8,31.4,1.4,1,"#5a2a10")},
  gorro:function(s){/* tricornio con pluma y joya */P(s,[19.6,12.4,14.4,9.4,9.4,10,11.6,5.6,17,5.2,22,9.2],ROS,.6,"pl",.04,.05);so(s,20,11.4,12,7.8,ROS,4,.5);s.fill(function(x,y){var u=(x-27.4)/7.6,v=(y-12.6)/7.6;return y<12.8&&u*u+v*v<1},[19,4,36,13],NEG,sph(25,8,9,8,.15),{ink:"co"});P(s,[16.4,15,17.4,10,22,8,27.6,10.2,33.4,7.4,37.4,9.6,38.6,14.4,33,13,27.4,14.6,21.4,13.2],NEG,.42,"al",.04,.07);so(s,17.4,10.2,22,8.2,ORO,3,.65);so(s,22,8.2,27.6,10.4,ORO,3,.65);so(s,27.6,10.4,33.4,7.6,ORO,3,.65);so(s,33.4,7.6,37.4,9.8,ORO,3,.65);so(s,16.8,14.6,21.4,13,ORO,2,.5);so(s,33,12.8,38.2,14.2,ORO,2,.5);E(s,27.6,12,1.6,1.6,CIA,.3,"jo");px(s,27,11.2,.9,.9,"#ffffff")}},
 sobre:function(s,c,x,y){P(s,[x-3.4,y-2.2,x+2.8,y-2.8,x+3.4,y-.6,x-3.6,y+.4],ORO,.6,"ch",.05,.1);for(var i=0;i<4;i++)px(s,x-3.2+i*1.7,y+.2,.8,2,i%2?"#e0a028":"#ffd257")}});

/* ================= TURBO · vaquero espacial ================= */
T("turbo","vaquero","Vaquero de órbita","Viejo oeste en el espacio",1400,{ajusta:function(p,an){if(an==="spc"){p.x=(p.x||0)-5;p.lean=(p.lean||0)*.72}},leg:CAFE,shin:NEG,boot:NEG,sole:ORO,arm:[[CREMA,0,1.35],[CAFE,1.2,1.9,.25]],
 re:{"legs.tela":CAFE,tela:NEG,"legs.rojo":ORO,"legs.naranja":ORO,"legs.blanco":NEG,"legs.gris":NEG,"an.tela":CREMA,"af.tela":CREMA,"an.blanco":CAFE,"af.blanco":CAFE},back:["fl"],
 pinta:{
  torso:function(s){/* sarape con grecas */P(s,[21,23.6,33.8,23.2,38.4,32.4,33.8,33.6,28.4,38,22.6,34.4,16.2,35.4],TUR,.55,"sa",.03,.05);function fr(k,m,g){so(s,21-k*4.4,24+k*10.6,27.6+k*.6,25.4+k*11.4,m,3,g);so(s,27.6+k*.6,25.4+k*11.4,34+k*4,23.6+k*8.4,m,2,g)}fr(.3,AMAR,.7);fr(.46,ROJO,1);fr(.62,CREMA,.5);fr(.78,ROJO,1);fr(.92,AMAR,.6);P(s,[22.6,22.2,33.6,21.8,31.4,25.4,27.6,27,24.4,25.4],ROJO,.55,"pa",.04,.07);estrella(s,31.6,26.8,2.2,"#ffe25c","#ffffff")},
  gorro:function(s){/* sombrero de ala volteada con banda de luz */s.fill(function(x,y){var u=(x-26.6)/7,v=(y-12.6)/9.2;return y<12.8&&u*u+v*v<1&&!(y<4.9+Math.abs(x-26.8)*-.35+1.2)},[18,3,35,13],CAFE,sph(24,7.4,9,9,.15),{ink:"co"});so(s,25,5.4,26,9.6,CAFE,1,.7);P(s,[19.8,10.6,33.6,10.2,33.8,12.8,19.8,13.2],"#16a8a8",null,"ba");s.poly([19.9,10.7,33.5,10.3,33.7,12.6,19.9,13],"#22e4e0",null,{fx:1,on:1});px(s,22,11,2,.7,"#e0ffff");P(s,[11.8,9.6,15,12.4,20.4,13,33.6,12.6,38.4,11.4,41,8,41.4,11.6,37.6,15,27,15.8,16.4,15.4,12,13],CAFE,.55,"al",.02,.1);so(s,12.6,11,17,14,CAFE,4,.5);so(s,36,13.8,40.8,10,CAFE,4,.5)}},
 mid:function(s,c){var a=c.J.nl.a;s.ell(a[0]-1.8,a[1]+.6,1.3,1.3,ORO,flat(3),{ink:"es"})}});

/* ================= GLITCHY · detective de cine negro ================= */
T("glitchy","detective","Detective sin color","Cine negro",1400,{leg:GRI,boot:NEG,sole:GRI,hand:PIELG,arm:[[GAB,0,1.8],[GRI,1.5,1.78,.2]],front:["nk","hd","oj","ht"],sueltos:0,
 re:{tela:[GAB,.04,.3],gris:[GAB,.05,.42],"legs.tela":[GRI,.05,.34],"tail.tela":[GAB,.04,.3],verde:GRI,piel:PIELG,naranja:PIELG,rojo:GAB,blanco:GAB,oro:GRI,cian:GAB},
 pinta:{
  torso:function(s){/* camisa, corbata, solapas y cinturón */P(s,[25.8,21.6,31.4,21.4,30.8,29.6,27.4,29.8],CREMA,.65,"cm",.04,.05);P(s,[27.8,22.2,29.8,22.2,30.2,27.4,29,29.4,27.8,27.4],NEG,.45,"cb",.06,.05);P(s,[25.8,20.8,22.4,23.2,23.4,27,27.4,30.4],GAB,.68,"s1",.05,.05);P(s,[31.2,20.8,34.2,23,33.6,26.8,30.6,30.2],GAB,.5,"s2",.05,.05);str(s,22.4,31.2,34,30.8,GRI,2,"ct",1.1);px(s,27.4,30,2.4,2.2,"#dcdae0");px(s,28.2,30.6,1,1,"#26262e")},
  gorro:function(s){/* sombrero de ala, un poco ladeado */s.fill(function(x,y){var u=(x-26.8)/6.8,v=(y-13.4)/8.6;return y<13.6&&u*u+v*v<1&&y>5.6+Math.max(0,1.6-Math.abs(x-27.4)*.7)},[19,4,35,14],GAB,sph(24,8.6,8.6,8,.12),{ink:"co"});P(s,[20,10.8,33.4,10.4,33.8,13.4,19.8,13.8],NEG,.4,"ba",.02,.06);P(s,[14.6,15.6,19,13,27,12.4,34.6,12.8,40,14.8,37,16.4,28,15.8,19.4,17],GAB,.6,"al",.02,.12);so(s,16,15.6,24,14,GAB,4,.5)}},
 post:function(cv){var g=cv.getContext("2d"),im=g.getImageData(0,0,cv.width,cv.height),d=im.data;for(var i=0;i<d.length;i+=4){if(!d[i+3])continue;var r=d[i],G=d[i+1],b=d[i+2];if(r>150&&r-G>70&&b-G>30)continue;var l=r*.34+G*.5+b*.16;l=l<26?l:Math.min(255,l*1.12+4);d[i]=l;d[i+1]=l;d[i+2]=Math.min(255,l*1.04+3)}g.putImageData(im,0,0);return cv},
 sobre:function(s,c,x,y){P(s,[x-2.8,y-2.4,x+2.6,y-2.8,x+2.8,y-.6,x-2.8,y],GAB,.7,"ch",.05,.1);px(s,x-.4,y-1.8,1,1,"#dcdae0")}});

/* ================= BOMBO · monstruo de hule ================= */
T("bombo","monstruo","Botarga colosal","Cine de monstruos gigantes",1600,{leg:VER,shin:VER,boot:VER,sole:PANZA,hand:VER,lw:[3.4,3.1,2.7],arm:[[VER,0,1.9,.35]],front:["nk","hd","di"],
 re:{tela:VER,"legs.tela":VER,"legs.blanco":VER,"legs.gris":VER,naranja:VER,rojo:VER,oro:VER,"legs.oro":VER,"torso.piel":VER,"an.piel":VER,"af.piel":VER,blanco:VER,gris:VER,"torso.cian":VER},atras:["cola"],
 wv:function(c,n){return n==="cola"?tail(c,20,12,1+1.4*(c.p.sp||0),(c.p.ph||0)-.1,.6):undefined},
 pinta:{
  cola:function(s){limb(s,22,34.6,14.6,38.8,4.4,3.2,VER,.05,{ink:"cl"});limb(s,14.6,38.8,7.6,39.4,3.2,1.8,VER,0,{ink:"cl"});limb(s,7.6,39.4,3.6,35.6,1.8,.7,VER,0,{ink:"cl"});[[18.4,33.4,3.2],[14,35.2,3],[9.8,36.6,2.4],[6,35.6,1.8]].forEach(function(q,i){P(s,[q[0]-2,q[1]+1.6,q[0]-1.6,q[1]-q[2],q[0]+1.8,q[1]+1.4],AMAR,.6,"pc"+i,.06,.05)});[[18,39],[13,40.6]].forEach(function(q){so(s,q[0]-2,q[1]+1,q[0]+2,q[1]+.6,PANZA,2,.7)})},
  torso:function(s){/* panza de hule con cierre */P(s,[22,23.6,32,23.4,33.6,29,32,35.4,23.4,35.6,21.6,29],PANZA,.55,"pa",.05,.04);[26,28.6,31.2,33.6].forEach(function(y){so(s,22.4,y,32.8,y-.2,PANZA,1,.5)});so(s,27.6,23.8,27.8,34,GRI,3,.5);px(s,27,24.2,1.6,1.4,"#ffd23c")},
  gorroAt:function(s){/* placas de la espalda */[[14.6,7,4.4],[12.4,12.6,4.6],[13,18.6,3.8]].forEach(function(q,i){P(s,[q[0]+4,q[1]-1.6,q[0]-q[2],q[1]-2.4,q[0]+3.4,q[1]+4],AMAR,.6,"pl"+i,.05,.04)})},
  gorro:function(s){/* cabezota: el héroe se asoma por la boca */s.fill(function(x,y){var u=(x-24.4)/11,v=(y-11.6)/9.4;if(u*u+v*v<1&&!(x>22.6&&y>14.6))return true;return x>14.6&&x<22.8&&y>11&&y<23.6-(22.8-x)*.2},[13,1.6,37,24],VER,sph(21,8,13,12,.14),{ink:"ca"});P(s,[29,7.4,37.4,8.6,39.6,11.4,39,14.6,22.6,15.4,24,9.4],VER,.55,"ho",.03,.07);px(s,37.2,9.8,1,1,"#0c2c1c");
   for(var i=0;i<7;i++){var x=24.2+i*2.15;s.poly([x-.9,14.4,x+1,14.3,x+.1,17],"#ffffff",null,{fx:1})}
   E(s,27.2,6.4,3,2.9,AMAR,.25,"oj");px(s,27.6,5,1.4,3,"#1a0c10");px(s,26.4,4.8,1,1,"#ffffff");P(s,[23.8,4.6,28,2.6,31.4,4.4,28.4,4.6],VER,.35,"ce",.03,.05);P(s,[21.6,3.6,20.4,-1,25,2.4],AMAR,.6,"cu",.05,.05);[[17.6,12.4],[19.4,17],[16.8,19.4],[21.6,9.4]].forEach(function(q){so(s,q[0],q[1],q[0]+1,q[1]+.2,VER,1,.8)})}},
 sobre:function(s,c,x,y,q){var h=c.J.na&&c.J.na.h;if(h)for(var i=0;i<3;i++)px(s,h[0]-1.4+i*1.3,h[1]+1.6,.8,1.4,"#fff8d8")}});

/* ================= GRAFI · ninja de tinta ================= */
T("grafi","ninja","Sombra de tinta","Anime de ninjas",1400,{leg:INDI,shin:NEG,boot:NEG,sole:ROS,hand:INDI,arm:[[INDI,0,1.3],[NEG,1.1,1.9,.2]],front:["nk","hd"],back:["hb"],
 re:{"legs.tela":INDI,tela:INDI,naranja:INDI,rojo:INDI,oro:ROS,"torso.piel":INDI,"an.piel":INDI,"af.piel":INDI,"legs.blanco":NEG,"legs.gris":NEG,blanco:INDI,gris:INDI},atras:["brocha","bufa"],
 wv:function(c,n){return n==="bufa"?tail(c,22,13,1.6+3*(c.p.sp||0),c.p.ph||0,.8):undefined},
 pinta:{
  brocha:function(s){/* en la espalda, en lugar de espada, una brocha enorme */str(s,30.6,34,16.4,12.4,CAFE,2,"ma",1);P(s,[18.2,13.4,14.4,15.6,12.2,11.6,15.8,9.4],ORO,.6,"vi",.05,.06);P(s,[12,11.8,16,9.2,14.6,5.2,10.6,3.4,8.4,7.6],ROS,.6,"ce",.04,.04);px(s,9.4,5.6,1,1,"#ffe0f0");px(s,7.4,9.6,1,1.4,"#f45aa8");px(s,10.6,13.4,.9,1.2,"#f45aa8")},
  bufa:function(s){P(s,[24,22.4,17.6,22,12,25.4,5.6,24.4,8,27.6,4.6,31.4,12.6,30,18.6,26.4,24.4,26],ROS,.52,"bu",.03,.05);so(s,20.6,23.4,10.6,27,ROS,4,.5)},
  torso:function(s){P(s,[25.4,24.6,29,29.4,33.4,24.4,33.6,32,23,32.4,22.6,25.6],INDI,.55,"gi",.05,.05);so(s,24,24.8,30.4,32,NEG,3,.7);so(s,33.4,24.6,28.6,30,NEG,2,.7);P(s,[22.6,31,33.8,30.6,34,33.4,22.6,33.8],ROS,.5,"ob",.04,.08);P(s,[24,33.4,26.6,33.4,25.4,39,23.4,37.6],ROS,.45,"oc",.05,.03);px(s,30,26.6,1.6,1,"#ffd95e");px(s,31,27.6,.9,.9,"#2cf5ff");px(s,24.6,28.6,1,1,"#9dff5c");P(s,[22.6,22,34,21.6,33.4,25.6,28,27,23,26],ROS,.58,"cu",.04,.07)},
  gorro:function(s){/* capucha, placa lisa y embozo */s.fill(function(x,y){var u=(x-27)/8.6,v=(y-17)/9.6;return u*u+v*v<1&&!(x>24.8&&y>16.4&&y<22.4)&&y<25.6},[18,7,36,25],INDI,sph(24,12,11,11,.12),{ink:"ca"});P(s,[24.2,22,34.6,21.6,34.2,24.8,30,26.4,25,25.6],NEG,.5,"em",.05,.05);so(s,25.4,23.4,33.4,22.8,INDI,4,.4);P(s,[19.6,13.4,35.2,12.8,35.4,16.2,19.4,17],NEG,.45,"ci",.03,.05);P(s,[25.4,13,33.6,12.7,33.8,15.9,25.4,16.3],PLATA,.65,"pl",.05,.08);so(s,27,14.7,32.2,14.4,PLATA,1,.45);px(s,26.2,13.6,.8,.8,"#ffffff");P(s,[19.6,14.4,14,12.6,11.4,15.4,15.4,16,13.4,19.4,19.8,16.8],NEG,.5,"nu",.04,.05);px(s,21.6,10.4,1,1.6,"#f45aa8");px(s,23,9.4,.9,.9,"#2cf5ff")}}});

/* ================= LUPE · cazavampiros ================= */
T("lupe","cazadora","La cazadora de las doce","Terror gótico",1600,{leg:NEG,shin:NEG,boot:VINO,sole:NEG,arm:[[NEG,0,1.2],[VINO,1.05,1.7,.2]],front:["nk","hd","er","hj"],
 re:{tela:NEG,"torso.tela":[NEG,.1,.9],gris:[NEG,.12,1],blanco:[NEG,.15,1.1],cian:VINO,oro:PLATA,naranja:PLATA,rojo:VINO,"legs.tela":VINO},
 pinta:{
  torso:function(s){/* cuello alto, chaleco y frascos de ajo y luz */P(s,[20.4,23.4,18.6,17,23.6,20.6,28.6,23,31.6,19.6,33.4,17.4,33,24,27,26.4],VINO,.55,"cu",.04,.05);P(s,[24,24.8,31,24.4,31,31.6,24.4,32],VINO,.45,"ch",.05,.05);[26,28,30].forEach(function(y){px(s,27.4,y,1,1,"#ffffff")});str(s,21.8,32,32,31.6,CAFE,2,"ct",1.1);[[23.4,"#8af06a"],[26,"#fff0a0"],[30.4,"#8af06a"]].forEach(function(q){P(s,[q[0]-1,32.4,q[0]+1,32.4,q[0]+1,35,q[0]-1,35],PLATA,.5,"fr"+q[0],.05,.05);px(s,q[0]-.5,33.2,1.1,1.4,q[1])})},
  gorro:function(s){/* sombrero altísimo de hebilla */P(s,[20.8,12.6,21.6,2.6,24,1.4,30,1.6,32,3,31.4,12.4],NEG,.48,"co",.07,.02);P(s,[20.8,9.6,31.6,9.4,31.5,12.6,20.7,12.9],VINO,.55,"ba",.05,.04);P(s,[24.6,9,28.4,8.9,28.4,13,24.6,13.1],PLATA,.7,"he",.05,.05);px(s,25.8,10.2,1.4,1.7,"#5c0d26");P(s,[10.6,16,15.4,13,24,12.2,33.4,12,39.4,13.4,42,16,35.4,15.8,27,15.2,17,16.6],NEG,.6,"al",.015,.12);so(s,13,15.2,22,13.4,NEG,4,.5)}},
 mid:function(s,c){var J=c.J,p=c.p,a=J.nl.k,b=J.fl.k,x=J.hip[0],y=J.hip[1],w=S1((p.ph||0)-.15)*1.4*(p.sp||0),m=Math.max(a[0],b[0]),l=Math.min(a[0],b[0]);P(s,[x-3,y-1.4,x+4.2,y-1.4,m+3,y+4,m+2+w,y+8,(l+x)/2-.4,y+8.4+w,l-2.4+w,y+7.4,x-3.6,y+3.4],NEG,.45,"fa",.07,.03);so(s,l-1.8+w,y+6.6,m+1.8+w,y+7.1,VINO,3,.6)},
 sobre:function(s,c,x,y){P(s,[x-3.4,y-2.4,x+2.4,y-3,x+3.4,y+2.4,x-4,y+3.4],NEG,.6,"cp",.05,.08);so(s,x-3.8,y+3,x+3.2,y+2,VINO,3,.6)}});

/* ================= MASCOTAS ================= */
AH.mascota={};
function mas(h,k,n,g,c,o){AH.mascota[h+"#"+k]=o;L.push({h:h,tr:k,n:n,g:g,c:c})}
/* fuera los pelos sueltos: se pinta solo donde ya hay cuerpo */
function enc(s,t,bb,m,b,cx,cy,r){s.fill(t,bb,m,sph(cx,cy,r,r,b),{on:1})}
mas("xolo","astro","Primer perro en órbita","Aventura espacial",1400,{
 despues:function(s,p,an){var k=p.K,B=p.B,x=k[0]+1.4,y=k[1]-3.2,mx=(B[0]+B[2])/2,my=(B[1]+B[3])/2,r=11,i;
  /* chaleco presurizado */enc(s,function(u,v){return u>B[2]-1.4&&u<B[0]+3.6&&v<my+3.4&&v>my-9},[B[2]-2,my-9,B[0]+4,my+4],"#dfe4f0",.15,mx-3,my-5,12);so(s,mx-4.6,my-5.4,mx-4.2,my+3,"#d8263a",3,.9);so(s,mx+3.4,my-5.6,mx+3.8,my+3.2,"#5a5a68",2,.5);
  /* mochila con banderita */P(s,[mx-5.4,my-6,mx+3,my-6.4,mx+3.2,my-11,mx-5,my-10.6],"#dfe4f0",.6,"mo",.05,.07);so(s,mx-5,my-8.4,mx+3,my-8.8,"#d8263a",2,.7);str(s,mx-4,my-10.6,mx-5.6,my-17,"#5a5a68",3,"an",.45);s.poly([mx-5.6,my-17,mx-11,my-15.4,mx-5.2,my-13.4],"#5ce4d4",null,{fx:1});px(s,mx-8.4,my-15.8,1.2,1.2,"#ffe25c");
  /* aro y burbuja */P(s,[B[0]-.4,B[1]-6.4,B[0]+8,B[1]-7.8,B[0]+8.6,B[1]-4.6,B[0]+.4,B[1]-3],"#a8b4cc",.65,"ar",.03,.12);
  s.fill(function(u,v){var a=(u-x)/r,b=(v-y)/(r*1.04),d=a*a+b*b;return d<1&&d>.84},[x-r,y-r-1,x+r,y+r+1],"#9fe4ff",null,{fx:1,nol:1});s.fill(function(u,v){var a=(u-x)/r,b=(v-y)/(r*1.04),d=a*a+b*b,g=Math.atan2(b,a);return d<.76&&d>.6&&g<-1.9&&g>-2.8},[x-r,y-r,x,y],"#ffffff",null,{fx:1,nol:1});px(s,x+r*.55,y+r*.45,1,1.6,"#e8fbff")}});
mas("pomeo","luchador","El Enmascarado de Pelusa","Cine de luchadores",1400,{
 antes:function(s,p){var B=p.B,k=p.K,w=S1((p.ph||0)+.1),r=p.run?1:0;P(s,[k[0]-4,k[1]+4,B[2]-3,B[3]-6,B[2]-10-r*3,B[3]+2+w-r*5,B[2]-12-r*3,B[3]+8+w-r*7,B[2]-6-r*2,B[3]+7-r*4,B[2],B[3]+9-r*3,B[0]-2,B[1]+4],"#6a2cb0",.55,"cp",.03,.03);so(s,B[2]-11.4-r*3,B[3]+7.4+w-r*7,B[2]-1,B[3]+8.4-r*3,"#eab02c",3,.7)},
 despues:function(s,p){var k=p.K,x=k[0],y=k[1];function ojo(u,v,a){var d=(u-(x-4))/(3.3*a),e=(v-(y-.8))/(2.9*a),f=(u-(x+5))/(3.1*a),g=(v-(y-.8))/(2.9*a);return d*d+e*e<1||f*f+g*g<1}function boca(u,v,a){var d=(u-(x+1))/(5.6*a),e=(v-(y+4.4))/(3.9*a);return d*d+e*e<1}
  function cab(u,v){var a=(u-x)/9.9,b=(v-y)/8.3;return a*a+b*b<1}
  enc(s,function(u,v){return cab(u,v)&&!ojo(u,v,1)&&!boca(u,v,1)},[x-10,y-9,x+10,y+9],"#6a2cb0",.2,x-4,y-4,11);enc(s,function(u,v){return cab(u,v)&&(ojo(u,v,1.42)&&!ojo(u,v,1)||boca(u,v,1.18)&&!boca(u,v,1)&&!ojo(u,v,1))},[x-10,y-9,x+10,y+9],"#eab02c",.3,x-3,y-4,11);
  P(s,[x+.6,y-8,x+3,y-5.4,x+.8,y-2.6,x-1.4,y-5.4],"#1fb8b4",.65,"ro",.05,.06);px(s,x+.2,y-6,1,1,"#ffffff");
  /* cinturón de campeón al cuello */P(s,[x-6,y+7.4,x+6.6,y+7.2,x+5.8,y+10.2,x-5,y+10.4],"#d8263a",.55,"cu",.03,.1);E(s,x+.8,y+9,2.7,2.3,"#eab02c",.25,"he");px(s,x+.2,y+8.2,1.2,1.2,"#ffffff")}});
mas("papitas","condesa","Condesa de medianoche","Cine de vampiros",1600,{
 despues:function(s,p){var k=p.K,x=k[0],y=k[1],B=p.B;
  /* capa con cuello alto */P(s,[x-8.4,y+6,x-13.4,y-1.4,x-12.8,y+7.6,x-11.6,y+15,x-7,y+19,x-6.4,y+10],"#2a2748",.5,"c1",.05,.03);P(s,[x-9.4,y+6.6,x-12.4,y+1.2,x-11,y+9,x-7.4,y+10.4],"#b01e38",.62,"c1",.05,.03);P(s,[x+8.4,y+6,x+13,y-1.6,x+12.4,y+7,x+10.6,y+11.6,x+6.6,y+10],"#2a2748",.45,"c2",.05,.03);P(s,[x+9.2,y+6.4,x+12,y+1,x+10.8,y+8,x+7.4,y+9.8],"#b01e38",.55,"c2",.05,.03);
  P(s,[x-7.6,y+7,x-1,y+9.2,x+7,y+7,x+5,y+10.4,x-1,y+12.6,x-6.4,y+10.4],"#b01e38",.58,"mo",.04,.08);E(s,x-.6,y+10.4,2,2.1,"#a8b4cc",.25,"br");s.ell(x-.6,y+10.4,1.1,1.2,"#ff3a5a",null,{fx:1});px(s,x-1,y+9.8,.8,.8,"#ffd0d8");
  /* colmillitos y pico de viuda */if(s.big){px(s,x-1.3,y+3.6,.7,1.3,"#ffffff");px(s,x+1.5,y+3.6,.7,1.3,"#ffffff")}else{px(s,x-1,y+3.8,1,1,"#ffffff");px(s,x+1.6,y+3.8,1,1,"#ffffff")}enc(s,function(u,v){var a=Math.abs(u-x-.4);return v<y-3.4-a*.36&&v<y-2.6},[x-9,y-9,x+9,y-2],"#2a2748",.25,x-3,y-8,9)}});
N.TRAJES=L;
/* ---------- al catálogo de aspectos (al final, para no mover los números que ya están guardados) ---------- */
L.forEach(function(q){N.SKINS.push({n:q.n,c:q.c,f:"traje",h:q.h,tr:q.tr,g:q.g})});
/* ---------- vitrina: tarjeta propia arriba de los colores ---------- */
var X=N.X,U=N.UI,h=U.h,oR=X.skinRow;
X.trajeDe=function(id){for(var k=0;k<N.SKINS.length;k++)if(N.SKINS[k].f==="traje"&&N.SKINS[k].h===id)return k;return 0};
X.skinRow=function(id,redraw){var w=oR.apply(this,arguments),k=X.trajeDe(id),K=N.SKINS[k];if(!k)return w;var cur=((N.S.skin&&N.S.skin[id])|0)===k,own=X.skinOwned(id,k),d=h("div","trj"+(cur?" on":"")),c=U.heroCanvas(id,144,"idle"),t=h("div","trT"),b;c.dataset.sk=k;d.appendChild(c);
 t.appendChild(h("small",null,"Función especial · "+K.g));t.appendChild(h("b",null,K.n));
 if(own){b=U.btn(cur?"✓ Puesto":"Ponérselo","prim",function(){N.S.skin[id]=cur?0:k;N.save();SFX.play("elegir");redraw()})}
 else{var can=N.S.chips>=K.c;b=U.btn(K.c+" chips",can?"prim":"locked",function(){if(N.S.chips<K.c)return;N.S.chips-=K.c;N.S.skins[id+":"+k]=1;N.S.skin[id]=k;N.save();N.unlock("skin1");SFX.play("cofre");N.toast("¡Traje nuevo!",CH.D[id].n+" · "+K.n);redraw()})}
 t.appendChild(b);d.appendChild(t);w.insertBefore(d,w.children[1]||null);return w};
var st=document.createElement("style");st.textContent=".trj{display:flex;gap:4px;align-items:center;margin:2px 0 10px;padding:4px 12px 4px 0;overflow:hidden;text-align:left;background:linear-gradient(90deg,#3a1050,#1b1238);border:2px solid #ffd23c;box-shadow:inset 0 0 0 2px #0d0820}.trj.on{border-color:var(--cy)}.trj canvas{width:144px;height:144px;image-rendering:pixelated;flex:none;margin:-4px -4px 0 -6px}.trT{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}.trT small{color:#ffb8e0;font-size:12.5px}.trT b{font:18px var(--px);color:#ffe9a8;line-height:1.15}.trT .nav{width:auto!important;align-self:flex-start;margin:4px 0 0!important;padding:8px 16px!important}";document.head.appendChild(st);
/* la tienda del día trae un traje con descuento */
if(N.SHOP&&N.SHOP.deals){var oD=N.SHOP.deals;N.SHOP.deals=function(){var out=oD.apply(this,arguments),L2=[];N.HEROES.forEach(function(H){var k=X.trajeDe(H.id);if(k&&N.S.owned[H.id]&&!X.skinOwned(H.id,k))L2.push([H.id,k])});if(L2.length){var s=0,q=String(X.today());for(var i=0;i<q.length;i++)s=(s*31+q.charCodeAt(i))>>>0;var a=L2[s%L2.length],K=N.SKINS[a[1]];out.unshift({k:"skin",h:a[0],j:a[1],p:Math.round(K.c*.7),o:K.c,t:CH.D[a[0]].n+" · "+K.n})}return out}}
var oO=X.skinOwned;X.skinOwned=function(id,k){var K=N.SKINS[k];if(K&&K.f==="traje"){if(K.h!==id)return false;return!!(N.S.skins&&N.S.skins[id+":"+k])}return oO.apply(this,arguments)};
})(N);
