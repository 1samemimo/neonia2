/* NEONIA · diseño de los mapas: cada zona es un lugar con lógica (calles, plaza, mercado, azoteas, metro, nube) */
(function(N){"use strict";
var M=N.MAP,R=M.R,SPR=M.SPR,H=N.H,TAU=Math.PI*2,cv=M.cv,put=M.put,mk=M.mk,NEON=M.NEON;
function pick(r,a){return a[Math.floor(r()*a.length)]}
/* ---------- piezas especiales ---------- */
function mesa(){return mk("mesa",30,22,{t:"#e8e2f4",p:"#8a8ab0",s:"#ff3d6b"},function(s){s.rect(4,9,22,4,"t",flat(3));s.rect(5,13,2,8,"p",2);s.rect(23,13,2,8,"p",2);s.ell(2,17,2,1.4,"s",3);s.rect(1,17,2,4,"s",1);s.ell(28,17,2,1.4,"s",3);s.rect(27,17,2,4,"s",1);s.dot(10,8,"#ffd23c",4);s.dot(17,8,"#ff3d4d",3)})}
var sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
function maceton(v){var fl=["#ff4fd8","#ffd23c","#ff7a3d","#f4f0ff"][v%4];return mk("macet"+(v%4),22,22,{p:"#b0603a",h:"#2f8a4a",f:fl},function(s){s.poly([3,12,19,12,17,21,5,21],"p",cyl(11,8,12,21));s.rect(2,11,18,2,"p",3);s.ell(11,8,9,5,"h",sph(9,6,9,5,.2));for(var i=0;i<6;i++)s.dot(4+i*3,5+(i%2)*3,"f",3+(i%2))})}
function globero(){return mk("globero",30,52,{c:"#e8e2f4",s:"#ff8a5a",p:"#3a3a6a"},function(s){var cs=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff3d4d","#9b5cff"];for(var i=0;i<6;i++){var bx=6+(i%3)*9,by=5+Math.floor(i/3)*9;s.cap(15,30,bx,by,.3,"#c8c4dc",3,{nol:1});s.ell(bx,by,4,5,cs[i],sph(bx-1,by-2,4,5,.3))}s.rect(12,30,6,14,"p",cyl(15,3,30,44));s.ell(15,28,3,3,"s",sph(14,27,3,3,.2));s.rect(12,44,2,7,"p",1);s.rect(16,44,2,7,"p",1)})}
function gas(){return mk("gas",12,22,{g:"#d8d4e8",v:"#8a86a8"},function(s){s.rect(2,4,8,17,"g",cyl(6,4,4,21));s.ell(6,4,4,2,"g",4);s.rect(5,0,2,4,"v",2)})}
M.extra2={maceton:maceton,globero:globero,gas:gas};
var F7={A:"01110100011000111111100011000110001",B:"11110100011000111110100011000111110",C:"01111100001000010000100001000001111",D:"11110100011000110001100011000111110",E:"11111100001000011110100001000011111",G:"01111100001000010111100011000101111",I:"11111001000010000100001000010011111",L:"10000100001000010000100001000011111",M:"10001110111010110101100011000110001",N:"10001110011010110011100011000110001",O:"01110100011000110001100011000101110",R:"11110100011000111110101001001010001",S:"01111100001000001110000010000111110",T:"11111001000010000100001000010000100",U:"10001100011000110001100011000101110",V:"10001100011000110001100010101000100",E2:""};
function letras(word){var cols=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff7a3d","#9b5cff"],w=word.length*24+4;return mk("letras"+word,w,42,{},function(s){for(var i=0;i<word.length;i++){var gl=F7[word[i]]||F7.O,c=cols[i%6],ox=2+i*24;for(var y=0;y<7;y++)for(var x=0;x<5;x++)if(gl[y*5+x]==="1")s.rect(ox+x*4,3+y*5,4,5,c,sph(ox+6,6,14,22,.15));
  for(var x2=0;x2<5;x2++){var bot=-1;for(var y2=6;y2>=0;y2--)if(gl[y2*5+x2]==="1"){bot=y2;break}if(bot>=0)s.rect(ox+x2*4,3+bot*5+5,4,3,c,1)}}})}
function cerca(w){if(N.MUROS)return N.MUROS.cerca(w);var a=cv(w,22),g=a[1];for(var x=0;x<w;x+=2)for(var y=2;y<20;y+=2){if((x+y)%4===0)R(g,x,y,1,1,"rgba(190,190,220,.55)")}R(g,0,1,w,1,"#9a96b8");R(g,0,20,w,1,"#6a6688");for(var p=0;p<w;p+=32){R(g,p,0,2,22,"#b8b4cc");R(g,p+1,0,1,22,"#6a6688")}R(g,w-2,0,2,22,"#b8b4cc");return a[0]}
function guirnalda(w,kind,seed){var a=cv(w,26),g=a[1],r=M.rng(seed||w);g.strokeStyle="#2a2440";g.beginPath();for(var x=0;x<=w;x+=4){var y=3+Math.sin(x/w*Math.PI)*12;x===0?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
 for(var k=4;k<w-4;k+=kind==="papel"?12:9){var yy=3+Math.sin(k/w*Math.PI)*12;if(kind==="papel"){var c=NEON[Math.floor(r()*6)];R(g,k-4,yy,9,8,c);R(g,k-3,yy+8,1,2,c);R(g,k-1,yy+8,1,1,c);R(g,k+1,yy+8,1,2,c);R(g,k+3,yy+8,1,1,c);R(g,k-2,yy+2,1,2,"rgba(0,0,0,.35)");R(g,k+1,yy+3,2,1,"rgba(0,0,0,.35)");R(g,k-1,yy+5,3,1,"rgba(0,0,0,.35)")}
  else{R(g,k,yy+1,2,3,["#ffe08a","#fff6d0","#ff8fd8","#7ff0ff"][Math.floor(k/9)%4]);R(g,k,yy,2,1,"#5a5a7a")}}return a[0]}
function tendedero(w,seed){var a=cv(w,20),g=a[1],r=M.rng(seed);g.strokeStyle="#9a96b8";g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(w/2,9,w,4);g.stroke();R(g,0,2,2,18,"#6a6688");R(g,w-2,2,2,18,"#6a6688");for(var x=6;x<w-8;x+=10+Math.floor(r()*6)){var y=4+Math.sin(x/w*Math.PI)*4,c=NEON[Math.floor(r()*6)];if(r()<.5){R(g,x,y,8,9,c);R(g,x-2,y,2,3,c);R(g,x+8,y,2,3,c)}else{R(g,x,y,6,11,c);R(g,x+1,y+11,1,2,c);R(g,x+4,y+11,1,2,c)}R(g,x,y,8,1,"#ffffff")}return a[0]}
/* si está la biblioteca de muros, estas piezas salen de ahí (mismo ancho y misma base) */
var L0=letras,G0=guirnalda,T0=tendedero;letras=function(w){return N.MUROS?N.MUROS.letras(w):L0(w)};guirnalda=function(w,k,s){return N.MUROS?N.MUROS.guirnalda(w,k,s):G0(w,k,s)};tendedero=function(w,s){return N.MUROS?N.MUROS.tendedero(w,s):T0(w,s)};
M.extra={mesa:mesa,letras:letras,cerca:cerca,guirnalda:guirnalda,tendedero:tendedero};
M.edges=function(m,F){edges(m,F)};M.lamps=function(){lamps.apply(null,arguments)};M.lampsV=function(){lampsV.apply(null,arguments)};
/* orillas de plataformas sobre el vacío: luz en el borde superior y cara vertical hacia abajo (da profundidad) */
function edges(m,F){var gw=m.gw,gh=m.gh,sol=m.sol,CS=16;m.draw(function(g){for(var j=0;j<gh;j++)for(var i=0;i<gw;i++){var v=sol[j*gw+i];if(v===2)continue;var x=i*CS,y=j*CS,s=j<gh-1?sol[(j+1)*gw+i]:2,n=j>0?sol[(j-1)*gw+i]:2,w=i>0?sol[j*gw+i-1]:2,e=i<gw-1?sol[j*gw+i+1]:2;
  if(s===2){var gap=0;while(j+1+gap<gh&&sol[(j+1+gap)*gw+i]===2&&gap<3)gap++;F.face(g,x,y+CS,Math.min(F.fh,gap*CS),i,j);R(g,x,y+CS-2,CS,2,F.rimB)}if(n===2)R(g,x,y,CS,2,F.rimT);if(w===2)R(g,x,y,2,CS,F.rimL);if(e===2)R(g,x+CS-2,y,2,CS,F.rimR)}})}
/* farolas a lo largo de una banqueta */
function lamps(m,x0,y,x1,step){for(var x=x0;x<=x1;x+=step)put(m,SPR.lampara(),x,y,[6,4],{});for(var x2=x0;x2<=x1;x2+=step){m.light(x2+3,y-1,58,"#ffe8a0",.26);m.light(x2+3,y-40,9,"#fff3c0",.55)}}
function lampsV(m,x,y0,y1,step){for(var y=y0;y<=y1;y+=step){put(m,SPR.lampara(),x,y,[6,4],{});m.light(x+3,y-1,58,"#ffe8a0",.26);m.light(x+3,y-40,9,"#fff3c0",.55)}}
/* ================= 1 · BARRIO NEÓN ================= */
M.DEFS.barrio={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H;
 m.paint(0,0,W,Hh,"asf");
 var VX=[[112,80],[608,80],[1232,96],[1888,80],[2368,80]],HY=[[128,80],[560,96],[1216,96],[1712,80]],BX=[[192,416],[688,544],[1328,560],[1968,400]],BY=[[208,352],[656,560],[1312,400]];
 HY.forEach(function(h){K.road(m,0,h[0],W,h[1],{dbl:h[1]>90})});
 VX.forEach(function(v){for(var k=0;k<HY.length-1;k++){if(v[0]===1232&&k===1)continue;var y0=HY[k][0]+HY[k][1],y1=HY[k+1][0];K.road(m,v[0],y0,v[1],y1-y0,{dbl:v[1]>90})}});
 /* pasos de cebra en los cruces */
 VX.forEach(function(v){HY.forEach(function(h){K.zebra(m,v[0],h[0]-22,v[1],18);K.zebra(m,v[0],h[0]+h[1]+4,v[1],18);if(v[0]>112)K.zebra(m,v[0]-22,h[0],18,h[1]);K.zebra(m,v[0]+v[1]+4,h[0],18,h[1])})});
 m.draw(function(g){HY.forEach(function(h){VX.forEach(function(v){ST.txt(g,"ALTO",v[0]+v[1]/2-8,h[0]-30,"rgba(230,226,250,.6)")})})});
 /* bordes: edificios alrededor */
 function rowB(x0,x1,y,h,opt){var x=x0;while(x<x1-40){var bw=Math.min(x1-x,112+Math.floor(r()*6)*24);if(x1-x-bw<96)bw=x1-x;K.bld(m,x,y,bw,h,Object.assign({},opt||{}));x+=bw}}
 rowB(0,W,0,128,{hb:56});rowB(0,W,1792,128,{hb:48});
 [[208,560],[656,1216],[1312,1712]].forEach(function(s){K.bld(m,0,s[0],112,s[1]-s[0],{hb:48,sign:null,shop:false});K.bld(m,2448,s[0],112,s[1]-s[0],{hb:48,sign:null,shop:false})});
 m.solid(0,0,W,16);m.solid(0,Hh-16,W,16);m.solid(0,0,16,Hh);m.solid(W-16,0,16,Hh);
 /* banquetas de cada manzana */
 var plaza=[688,656,1200,560];
 BX.forEach(function(bx,ci){BY.forEach(function(by,ri){if(ri===1&&(ci===1||ci===2))return;K.walk(m,bx[0],by[0],bx[1],by[1])})});
 K.walk(m,plaza[0],plaza[1],plaza[2],plaza[3]);
 function inner(ci,ri){var bx=BX[ci],by=BY[ri];return[bx[0]+24,by[0]+24,bx[1]-48,by[1]-48]}
 /* --- lotes --- */
 function lotB(L,opt){var x=L[0],y=L[1],w=L[2],h=L[3],cx=x;while(cx<x+w-40){var bw=Math.min(x+w-cx,96+Math.floor(r()*5)*24);if(x+w-cx-bw<80)bw=x+w-cx;
   if(h>260){var fh=Math.floor(h*.55/16)*16;K.bld(m,cx,y+h-fh,bw,fh,Object.assign({},opt||{}));m.paint(cx,y+h-fh-32,bw,32,"asf",{c:"#1c1830"});K.bld(m,cx,y,bw,h-fh-32,{shop:false,sign:r()<.3?undefined:null,hb:36});put(m,SPR.bote(),cx+12+r()*(bw-24),y+h-fh-6,[8,4])}
   else K.bld(m,cx,y,bw,h,Object.assign({},opt||{}));
   cx+=bw;if(cx<x+w-120&&r()<.5){m.paint(cx,y,32,h,"asf",{c:"#1c1830"});put(m,SPR.bote(),cx+10,y+h-8,[8,4]);if(r()<.6)K.puddle(m,cx+16,y+h/2,10,pick(r,NEON));m.light(cx+16,y+h-10,26,pick(r,NEON),.18);cx+=32}}}
 function lotPark(L){var x=L[0],y=L[1],w=L[2],h=L[3],mx=x+Math.floor(w/2/16)*16,my=y+Math.floor(h/2/16)*16;m.paint(x,y,w,h,"pasto");m.paint(x,my-12,w,24,"tierra");m.paint(mx-12,y,24,h,"tierra");
  for(var i=0;i<Math.floor(w*h/9000);i++){var tx=x+20+r()*(w-40),ty=y+40+r()*(h-50);if(Math.abs(tx-mx)<36||Math.abs(ty-my)<40)continue;put(m,SPR.arbol(Math.floor(r()*4)),tx,ty,[12,8],{fade:1})}
  put(m,SPR.banca(),mx-50,my-16,[26,6]);put(m,SPR.banca(),mx+50,my-16,[26,6]);put(m,SPR.bote(),mx+28,my+22,[8,4]);lampsV(m,mx+20,my+40,my+40,999);
  m.draw(function(g){if(N.MUROS)return N.MUROS.flores(g,x,y,w,h,22,function(a,b){return Math.abs(a-mx)<30||Math.abs(b-my)<24});for(var i=0;i<60;i++){var fx=x+H(i,x)*w,fy=y+H(y,i)*h;if(Math.abs(fx-mx)<16||Math.abs(fy-my)<16)continue;R(g,fx,fy,2,2,["#ff8a1f","#ff4fd8","#ffd23c","#f4f0ff"][i%4])}})}
 function lotParking(L){var x=L[0],y=L[1],w=L[2],h=L[3];m.paint(x,y,w,h,"asf",{c:"#29253d"});var rows=Math.floor((h-16)/32);
  m.draw(function(g){for(var j=0;j<=rows;j++){R(g,x+8,y+8+j*32,64,1,"rgba(230,226,250,.55)");R(g,x+w-72,y+8+j*32,64,1,"rgba(230,226,250,.55)")}for(var k=x+90;k<x+w-90;k+=40)R(g,k,y+h/2,20,2,"#ffd23c")});
  for(var j=0;j<rows;j++){if(r()<.68)put(m,SPR.auto(Math.floor(r()*6)),x+40,y+8+j*32+29,[34,12],{});if(r()<.68)put(m,SPR.auto(Math.floor(r()*6)),x+w-40,y+8+j*32+29,[34,12],{})}
  K.bld(m,x+w/2-32,y+8,64,56,{hb:30,sign:"PARK",signC:"#2cf5ff",shop:false,items:false});lampsV(m,x+w/2,y+h-20,y+h-20,999)}
 function lotCourt(L){var x=L[0],y=L[1],w=L[2],h=L[3],ix=x+16,iy=y+28,iw=w-32,ih=h-56;m.paint(x,y,w,h,"concreto");m.paint(ix,iy,iw,ih,"cancha");
  m.draw(function(g){if(N.MUROS)return N.MUROS.canchaB(g,ix,iy,iw,ih);var c="rgba(240,236,255,.7)";R(g,ix+6,iy+6,iw-12,1,c);R(g,ix+6,iy+ih-7,iw-12,1,c);R(g,ix+6,iy+6,1,ih-12,c);R(g,ix+iw-7,iy+6,1,ih-12,c);R(g,ix+iw/2,iy+6,1,ih-12,c);g.strokeStyle=c;g.beginPath();g.ellipse(ix+iw/2,iy+ih/2,22,16,0,0,TAU);g.stroke();g.beginPath();g.arc(ix+6,iy+ih/2,40,-1.3,1.3);g.stroke();g.beginPath();g.arc(ix+iw-6,iy+ih/2,40,Math.PI-1.3,Math.PI+1.3);g.stroke();R(g,ix+6,iy+ih/2-14,30,28,"rgba(255,79,216,.18)");R(g,ix+iw-36,iy+ih/2-14,30,28,"rgba(255,79,216,.18)")});
  put(m,SPR.aro(),ix+10,iy+ih/2+8,[8,6]);var a2=put(m,SPR.aro(),ix+iw-10,iy+ih/2+8,[8,6]);
  var f=cerca(w-64);m.add({img:f,x:x+32,y:y+4,base:y+26});m.solid(x+32,y+16,w-64,8);var f2=cerca(Math.floor((w-96)/2));m.add({img:f2,x:x+16,y:y+h-26,base:y+h-4});m.solid(x+16,y+h-16,f2.width,8);m.add({img:f2,x:x+w-16-f2.width,y:y+h-26,base:y+h-4});m.solid(x+w-16-f2.width,y+h-16,f2.width,8);
  m.light(ix+iw/2,iy+ih/2,120,"#bfe8ff",.12)}
 function lotTacos(L){var x=L[0],y=L[1],w=L[2],h=L[3];m.paint(x,y,w,h,"concreto",{c:"#3a3048"});
  for(var i=0;i<3;i++){var cx=x+60+i*((w-120)/2),cy=y+70;put(m,SPR.carrito(),cx,cy,[34,10],{});m.emit.push({x:cx-6,y:cy-30,k:"vapor"});m.light(cx,cy-12,60,"#ffcf7a",.3)}
  for(var t=0;t<6;t++){put(m,mesa(),x+50+(t%3)*((w-100)/2),y+170+Math.floor(t/3)*90,[24,8],{})}
  for(var gy=y+40;gy<y+h-20;gy+=70)m.top.push({img:guirnalda(w-20,"focos",gy),x:x+10,y:gy-40,par:1.08});K.puddle(m,x+w-60,y+h-40,14,"#ffd23c")}
 /* vida en el piso */
 HY.forEach(function(h){M.decals(m,0,h[0],W,h[1],["grieta","mancha","coladera","basura","chicle"],.7)});VX.forEach(function(v){M.decals(m,v[0],208,v[1],1504,["grieta","mancha","basura"],.7)});
 BX.forEach(function(bx){BY.forEach(function(by){M.decals(m,bx[0],by[0],bx[1],by[1],["chicle","basura","grieta","hoja","mancha"],1.6)})});
 /* asignación de manzanas */
 lotB(inner(0,0));lotParking(inner(1,0));lotB(inner(2,0));lotCourt(inner(3,0));
 lotPark(inner(0,1));lotTacos(inner(3,1));
 /* barda con un grafiti firmado ✌ (secreto) */(function(){var L=inner(0,1),a=cv(120,46),g=a[1];g.fillStyle="#5a5878";g.fillRect(0,0,120,46);for(var y=0;y<46;y+=6)for(var x=(y/6)%2?0:8;x<120;x+=16){g.fillStyle=H(x,y)>.5?"#625f80":"#56536f";g.fillRect(x,y,15,5)}var cs=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"];for(var i=0;i<6;i++){g.fillStyle=cs[i%4];g.globalAlpha=.6;g.beginPath();g.ellipse(10+i*20,22,12,8,0,0,TAU);g.fill()}g.globalAlpha=1;g.strokeStyle="#f4f0ff";g.lineWidth=2;g.beginPath();g.arc(92,22,10,0,TAU);g.stroke();g.beginPath();g.moveTo(92,12);g.lineTo(92,32);g.moveTo(92,22);g.lineTo(85,30);g.moveTo(92,22);g.lineTo(99,30);g.stroke();g.lineWidth=1;ST.txt(g,"B.",30,18,"#1b1230");ST.txt(g,"B.",29,17,"#ffd23c");g.fillStyle="#2a2840";g.fillRect(0,42,120,4);m.add({img:N.MUROS?N.MUROS.muralB():a[0],x:L[0]+16,y:L[1]+12,base:L[1]+58});m.solid(L[0]+16,L[1]+40,120,18);m.secret.mural={x:L[0]+76,y:L[1]+70};m.light(L[0]+76,L[1]+40,50,"#ff4fd8",.2)})();
 lotB(inner(0,2),{sign:"MERCADO",signC:"#ffd23c",wall:"#5a3a3a"});lotB(inner(1,2));
 (function(){var L=inner(2,2);lotPark([L[0],L[1],Math.floor(L[2]*.45/16)*16,L[3]]);var w2=Math.floor(L[2]*.45/16)*16;lotB([L[0]+w2+16,L[1],L[2]-w2-16,L[3]])})();
 lotB(inner(3,2));
 /* --- la plaza principal (jardín con kiosko) --- */
 var px=plaza[0]+24,py=plaza[1]+24,pw=plaza[2]-48,ph=plaza[3]-48,cx=px+pw/2,cy=py+ph/2;m.paint(px,py,pw,ph,"plaza",{x:cx,y:cy});
 [[px+40,py+40],[px+pw-200,py+40],[px+40,py+ph-160],[px+pw-200,py+ph-160]].forEach(function(q){m.paint(q[0],q[1],160,120,"pasto");m.draw(function(g){R(g,q[0]-2,q[1]-2,164,2,"#6a6488");R(g,q[0]-2,q[1]+120,164,2,"#2a2440");R(g,q[0]-2,q[1],2,120,"#5a5478");R(g,q[0]+160,q[1],2,120,"#2a2440")});for(var i=0;i<3;i++)put(m,SPR.arbol(i%2?1:0),q[0]+30+i*50,q[1]+60+((i%2)*30),[12,8],{fade:1});m.draw(function(g){if(N.MUROS)return N.MUROS.flores(g,q[0]+4,q[1]+4,146,108,9);for(var k=0;k<30;k++)R(g,q[0]+H(k,q[0])*156,q[1]+H(q[1],k)*116,2,2,["#ff8a1f","#ffd23c","#ff4fd8"][k%3])})});
 m.draw(function(g){/* rosa de los vientos y anillos de cantera alrededor del kiosko */if(N.MUROS)return N.MUROS.rosa(g,cx,cy-20);for(var k=0;k<4;k++){g.strokeStyle=k%2?"rgba(255,210,60,.28)":"rgba(255,79,216,.22)";g.lineWidth=3;g.beginPath();g.ellipse(cx,cy-20,110+k*26,62+k*15,0,0,TAU);g.stroke()}g.lineWidth=1;for(var a=0;a<8;a++){var an=a/8*TAU;g.fillStyle=a%2?"rgba(255,210,60,.3)":"rgba(44,245,255,.3)";g.beginPath();g.moveTo(cx+Math.cos(an)*200,cy-20+Math.sin(an)*112);g.lineTo(cx+Math.cos(an+.12)*150,cy-20+Math.sin(an+.12)*84);g.lineTo(cx+Math.cos(an-.12)*150,cy-20+Math.sin(an-.12)*84);g.fill()}});
 M.decals(m,px,py,pw,ph,["chicle","basura","chicle","hoja"],1.2);
 for(var mc=px+40;mc<px+pw-30;mc+=96){put(m,maceton(Math.floor(mc)),mc,py+18,[18,8],{});put(m,maceton(Math.floor(mc)+1),mc,py+ph-6,[18,8],{})}
 put(m,globero(),cx-210,cy+40,[10,6],{light:["#ff4fd8",30,.18],ly:10});put(m,SPR.carrito(),cx+220,cy+60,[34,10],{light:["#ffcf7a",50,.24],ly:20});m.emit.push({x:cx+214,y:cy+30,k:"vapor"});
 put(m,SPR.kiosko(),cx,cy-20,[96,40],{});m.light(cx,cy-60,110,"#ffd23c",.2);m.light(cx,cy-20,70,"#ff4fd8",.14);
 put(m,SPR.fuente(),cx,py+110,[64,24],{});m.water.push({x:cx,y:py+93,w:28,h:7,c:"#bfe8ff",f:1});m.emit.push({x:cx,y:py+66,k:"agua"});
 var L1=letras("NEONIA");put(m,L1,cx,py+ph-36,[L1.width-8,12],{});m.light(cx,py+ph-50,90,"#ff4fd8",.16);
 [[-150,-40],[150,-40],[-150,80],[150,80],[-80,140],[80,140]].forEach(function(o){put(m,SPR.banca(),cx+o[0],cy+o[1],[26,6],{})});
 lampsV(m,cx-240,cy-120,cy+160,140);lampsV(m,cx+240,cy-120,cy+160,140);
 for(var gx=px+60;gx<px+pw-60;gx+=180)m.top.push({img:guirnalda(150,"papel",gx),x:gx,y:cy-150,par:1.1});
 /* --- mobiliario urbano en banquetas --- */
 BX.forEach(function(bx){BY.forEach(function(by){lamps(m,bx[0]+40,by[0]+16,bx[0]+bx[1]-40,170);lamps(m,bx[0]+40,by[0]+by[1]-6,bx[0]+bx[1]-40,170)})});
 /* autos estacionados y semáforos */
 [[300,616],[900,610],[1500,620],[2100,1272],[800,1270],[1650,1760],[2200,180],[420,1760]].forEach(function(p,i){put(m,SPR.auto(i),p[0],p[1],[34,12],{})});
 VX.forEach(function(v,i){HY.forEach(function(h,j){if((i+j)%2)put(m,SPR.semaforo(),v[0]-12,h[0]-6,[6,4],{light:["#ff3d4d",18,.4,0],ly:4})})});
 for(var p=0;p<26;p++){var hx=VX[p%5][0]+VX[p%5][1]/2+(r()-.5)*40,hy=200+r()*1500;if(m.cell(hx,hy)===0)K.manhole(m,hx,hy)}
 for(var q=0;q<30;q++){var qx=r()*W,qy=HY[q%4][0]+10+r()*(HY[q%4][1]-20);K.puddle(m,qx,qy,8+r()*12,pick(r,NEON))}
 m.start={x:cx,y:cy+80};m.amb={rain:1,tint:"rgba(40,20,90,.10)"};m.boss={x:cx,y:cy+40}}};
/* ================= 2 · TIANGUIS NOCTURNO ================= */
function iglesia(){var w=384,h=256,a=cv(w,h),g=a[1],c="#c87a8a",rp=PX.ramp(c);
 R(g,40,40,304,216,rp[2]);for(var i=0;i<2600;i++)R(g,40+H(i,1)*304,40+H(1,i)*216,1,1,H(i,i)>.5?rp[1]:rp[3]);
 [[0,0],[304,0]].forEach(function(t){R(g,t[0],t[1]+20,80,236,rp[2]);R(g,t[0],t[1]+20,80,2,rp[4]);R(g,t[0]+2,t[1]+20,2,236,rp[3]);R(g,t[0]+76,t[1]+20,2,236,rp[0]);for(var k=0;k<3;k++){R(g,t[0]+16,t[1]+44+k*56,48,30,rp[0]);g.fillStyle="#2a1830";g.beginPath();g.arc(t[0]+40,t[1]+58+k*56,14,Math.PI,0);g.fill();R(g,t[0]+26,t[1]+58+k*56,28,14,"#2a1830");R(g,t[0]+36,t[1]+50+k*56,8,10,"#ffd23c")}R(g,t[0]+8,t[1]+12,64,10,rp[3]);R(g,t[0]+20,t[1],40,14,rp[3]);g.fillStyle=rp[4];g.beginPath();g.arc(t[0]+40,t[1]+4,14,Math.PI,0);g.fill()});
 g.fillStyle=rp[3];g.beginPath();g.arc(192,64,56,Math.PI,0);g.fill();R(g,136,64,112,8,rp[1]);R(g,190,0,4,22,"#ffd23c");R(g,184,6,16,4,"#ffd23c");
 g.fillStyle="#1a1030";g.beginPath();g.arc(192,120,26,0,TAU);g.fill();for(var p=0;p<8;p++){g.strokeStyle=NEON[p%6];g.beginPath();g.moveTo(192,120);g.lineTo(192+Math.cos(p/8*TAU)*24,120+Math.sin(p/8*TAU)*24);g.stroke()}g.strokeStyle=rp[4];g.beginPath();g.arc(192,120,26,0,TAU);g.stroke();
 R(g,152,170,80,86,rp[0]);g.fillStyle="#3a2018";g.beginPath();g.arc(192,190,36,Math.PI,0);g.fill();R(g,156,190,72,66,"#3a2018");R(g,191,160,2,96,"#2a1410");for(var b=0;b<4;b++)R(g,160,200+b*14,64,1,"#5a3020");
 for(var s=0;s<6;s++){R(g,50+s*56,100,6,120,rp[3]);R(g,50+s*56+5,100,1,120,rp[1])}R(g,40,96,304,4,rp[4]);R(g,40,226,304,4,rp[4]);
 for(var q=0;q<34;q++)R(g,48+q*9,232,2,3,["#ffd23c","#ff4fd8","#2cf5ff"][q%3]);return a[0]}
M.DEFS.tianguis={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H;
 m.paint(0,0,W,Hh,"concreto",{c:"#3c3248"});
 /* fondo: edificios y la parroquia con su atrio */
 var IG=N.MUROS?N.MUROS.parroquia():iglesia(),ix=Math.round(W/2-IG.width/2);m.add({img:IG,x:ix,y:0,base:IG.height});m.solid(ix,0,IG.width,IG.height);m.light(W/2,IG.height+10,140,"#ffd23c",.18);m.light(W/2,120,40,"#ff4fd8",.3);
 var x=0;while(x<ix-40){var bw=Math.min(ix-x,128+Math.floor(r()*4)*32);if(ix-x-bw<96)bw=ix-x;K.bld(m,x,0,bw,192,{hb:60});x+=bw}x=ix+IG.width;while(x<W-40){var bw2=Math.min(W-x,128+Math.floor(r()*4)*32);if(W-x-bw2<96)bw2=W-x;K.bld(m,x,0,bw2,192,{hb:60});x+=bw2}
 x=0;while(x<W-40){var bw3=Math.min(W-x,160+Math.floor(r()*4)*32);if(W-x-bw3<96)bw3=W-x;K.bld(m,x,1808,bw3,112,{hb:44});x+=bw3}
 [[192,720],[720,1264],[1264,1808]].forEach(function(s){K.bld(m,0,s[0],96,s[1]-s[0],{hb:44,sign:null,shop:false,wall:"#5a3a4a"});K.bld(m,W-96,s[0],96,s[1]-s[0],{hb:44,sign:null,shop:false,wall:"#5a3a4a"})});
 m.solid(0,0,W,16);m.solid(0,Hh-16,W,16);m.solid(0,0,16,Hh);m.solid(W-16,0,16,Hh);
 /* atrio: losetas y árboles frente a la parroquia */
 m.paint(ix-64,IG.height,IG.width+128,176,"plaza",{c:"#5a4050",c2:"#4a3444",t:32});for(var t=0;t<6;t++)put(m,SPR.arbol(t%2?3:0),ix-30+t*(IG.width+60)/5,IG.height+150,[12,8],{fade:1});
 /* calles del tianguis: pasillos horizontales con puestos de ambos lados */
 var rows=[560,700,900,1040,1360,1500,1700],cxA=W/2;
 rows.forEach(function(by,ri){var xx=128;while(xx<W-196){if(Math.abs(xx+34-cxA)<120){xx+=64;continue}var n=3+Math.floor(r()*3);for(var k=0;k<n&&xx<W-196;k++){if(Math.abs(xx+34-cxA)<120)break;put(m,SPR.puesto(Math.floor(r()*5)),xx+34,by,[64,20],{});m.light(xx+34,by+8,44,"#ffcf7a",.14);xx+=68}xx+=80}});
 m.draw(function(g){/* el tianguis se pone sobre un estacionamiento: cajones con la pintura ya gastada */for(var yy=470,f=0;yy<1780;yy+=150,f++)for(var xx=140,n=0;xx<W-190;xx+=46,n++){if(m.cell(xx,yy+6)!==0||m.cell(xx,yy+34)!==0||m.cell(xx+23,yy+20)!==0)continue;for(var j=0;j<38;j++)for(var z=0;z<2;z++){if(H(xx+z*3,yy+j)<.3||H(xx>>3,(yy+j)>>2)<.22)continue;g.globalAlpha=.34;R(g,xx+z,yy+j,1,1,"#d8d2ec")}for(j=-5;j<7;j++){if(H(xx+j,yy)<.32)continue;g.globalAlpha=.34;R(g,xx+j,yy+38,1,2,"#d8d2ec")}if((n+f*3)%5===2&&typeof ST!=="undefined"){g.globalAlpha=.24;ST.txt(g,String(n+f*12+1),xx+18,yy+28,"#d8d2ec")}}g.globalAlpha=1});
 M.decals(m,96,420,W-192,1380,["basura","basura","chicle","mancha","hoja","charco","grieta"],2.2);
 for(var mt=0;mt<14;mt++){var mx=200+(mt%7)*((W-400)/6),my=mt<7?1250:1390;if(Math.abs(mx-W/2)<160)continue;put(m,mesa(),mx,my,[24,8],{})}
 /* puestos de piso: lona con su mercancía, piedras en las esquinas y arrugas */
 m.draw(function(g){var LO=[["#2a3f86","#3f5cb4","#1a2656"],["#8a2844","#b8405c","#561530"],["#1f6456","#2f8a70","#113a36"],["#7a5a22","#a8823a","#4a3412"]],ME=[["#e8e2f4","#ff5a6a","#ffd350"],["#5ceaf4","#ff80be","#e8e2f4"],["#ff9f3e","#62d066","#ffd350"],["#c2cfe2","#8494b4","#f4604c"]];
  for(var i=0,he=0;i<120&&he<30;i++){var w=58+Math.floor(H(i,9)*4)*8,h=26,X=Math.round(140+H(i,5)*(W-340)),Y=Math.round(480+H(5,i)*1260),ok=1;for(var a=0;a<=4;a++)for(var b=0;b<=2;b++)if(m.cell(X+a*w/4,Y+b*h/2)!==0)ok=0;if(!ok||Math.abs(X+w/2-W/2)<110)continue;he++;var C=LO[i%4],q=ME[(i>>1)%4],x,y;
   g.globalAlpha=.5;R(g,X+1,Y+2,w,h,"#07050e");g.globalAlpha=.9;R(g,X,Y,w,h,C[0]);for(x=0;x<w;x+=7)R(g,X+x,Y,2,h,C[1]);for(y=2;y<h;y+=7)for(x=0;x<w;x+=2)R(g,X+x,Y+y,1,2,C[1]);R(g,X,Y,w,1,C[1]);R(g,X,Y+h-1,w,1,C[2]);R(g,X,Y,1,h,C[2]);R(g,X+w-1,Y,1,h,C[2]);
   /* arruga */for(x=0;x<w*.4;x++)R(g,X+Math.round(w*.3)+x,Y+h-6-Math.round(Math.sin(x*.3)*1.4),1,1,C[2]);
   /* mercancía en hileras */for(y=0;y<2;y++)for(x=0;x<(w-12)/9;x++){var px0=X+7+x*9,py=Y+6+y*9,t=(i+y)%4,c=q[(x+y+i)%3];if(H(px0,py)<.14)continue;g.globalAlpha=1;if(t===0){R(g,px0-1,py+1,7,3,"#07050e");R(g,px0,py,5,3,c);R(g,px0+4,py+1,2,2,c);R(g,px0,py,3,1,"#ffffff")}else if(t===1){R(g,px0-1,py-1,6,7,"#07050e");R(g,px0,py,4,5,c);R(g,px0+1,py+1,2,2,"#ffffff")}else if(t===2){R(g,px0,py,5,5,"#07050e");R(g,px0+1,py-1,3,6,c);R(g,px0,py+1,5,2,c);R(g,px0+1,py,1,1,"#ffffff")}else{R(g,px0-1,py+3,7,2,"#07050e");R(g,px0,py+2,5,2,c);R(g,px0+1,py,2,3,c);R(g,px0+1,py,1,1,"#ffffff")}}
   [[0,0],[w-4,0],[0,h-3],[w-4,h-3]].forEach(function(e){R(g,X+e[0]-1,Y+e[1]-1,6,5,"#07050e");R(g,X+e[0],Y+e[1],4,3,"#6a6488");R(g,X+e[0],Y+e[1],2,1,"#a8a2c4")})}g.globalAlpha=1});
 /* papel picado y focos sobre los pasillos */
 [480,630,800,970,1290,1430,1620].forEach(function(gy,i){for(var gx=120;gx<W-200;gx+=260)m.top.push({img:guirnalda(240,i%2?"papel":"focos",gx*7+gy),x:gx,y:gy,par:1.1})});
 /* centro: la lotería y carritos de comida */
 var L2=letras("TIANGUIS");put(m,L2,cxA,1210,[L2.width-8,12],{});m.light(cxA,1200,120,"#ffd23c",.16);
 /* puesto de electrónica con una tele "EN VIVO" (secreto) */(function(){var a=cv(44,40),g=a[1];g.fillStyle="#2a2440";g.fillRect(2,2,40,28);g.fillStyle="#ffd6e8";g.fillRect(4,4,36,22);g.fillStyle="#4a2c22";g.beginPath();g.arc(22,20,8,Math.PI,0);g.fill();g.beginPath();g.moveTo(14,18);g.lineTo(15,10);g.lineTo(19,14);g.fill();g.beginPath();g.moveTo(30,18);g.lineTo(29,10);g.lineTo(25,14);g.fill();g.fillStyle="#ff3d4d";g.fillRect(5,5,14,5);ST.txt(g,"VIVO",6,5,"#ffffff");g.fillStyle="#5a5a72";g.fillRect(18,30,8,4);g.fillRect(10,34,24,4);var tx=cxA+250,ty=1180;put(m,SPR.puesto(4),tx,ty,[64,20],{});m.add({img:N.MUROS?N.MUROS.teleV():a[0],x:tx-22,y:ty-62,base:ty+1});m.secret.tv={x:tx,y:ty+20};m.light(tx,ty-40,40,"#ff8fc0",.35,1)})();
 for(var c=0;c<4;c++){var fx=cxA-180+c*120,fy=1290;put(m,SPR.carrito(),fx,fy,[34,10],{});m.emit.push({x:fx-6,y:fy-30,k:"vapor"});m.light(fx,fy-10,50,"#ffcf7a",.26)}
 for(var cr=0;cr<26;cr++){var qx=140+r()*(W-280),qy=480+r()*1280;if(m.cell(qx,qy)===0&&m.cell(qx,qy-16)===0&&m.cell(qx,qy+16)===0)put(m,r()<.5?SPR.cajas():SPR.barril(),qx,qy,[16,8],{})}
 for(var pd=0;pd<16;pd++)K.puddle(m,140+r()*(W-280),480+r()*1280,8+r()*10,pick(r,NEON));
 lampsV(m,cxA-140,420,1760,220);lampsV(m,cxA+140,420,1760,220);
 m.start={x:cxA,y:1120};m.amb={tint:"rgba(90,30,60,.08)",confeti:1};m.boss={x:cxA,y:1120}}};
/* ================= 3 · AZOTEAS ================= */
function calleAbajo(g,cx,cy,vw,vh,t){/* la calle 12 pisos abajo, con autos: parallax lento */var f=.55,ox=-cx*f,oy=-cy*f;g.fillStyle="#0c0a1a";g.fillRect(0,0,vw,vh);
 var T=220;for(var by=Math.floor(-oy/T)-1;by<=Math.floor((-oy+vh)/T)+1;by++){var y=Math.round(by*T+oy);g.fillStyle="#141026";g.fillRect(0,y+80,vw,60);g.fillStyle="#2a2440";for(var x=((ox%40)+40)%40-40;x<vw;x+=40)g.fillRect(Math.round(x),y+109,18,2);
  for(var k=0;k<6;k++){var sp=(k%2?1:-1)*(60+k*13),px=((((t||0)*sp+k*173+by*97)%(vw+200))+vw+200)%(vw+200)-100,py=y+90+(k%2)*28;g.fillStyle="#fff6c0";g.fillRect(Math.round(px),py,2,1);g.fillRect(Math.round(px)+6,py,2,1);g.fillStyle="#ff3d4d";g.fillRect(Math.round(px)+(sp>0?-14:14),py+1,2,1)}
  for(var bx=((ox%120)+120)%120-120;bx<vw;bx+=120){g.fillStyle="#1a1630";g.fillRect(Math.round(bx)+10,y+8,90,66);for(var wy=0;wy<4;wy++)for(var wx=0;wx<6;wx++)if(H(Math.round((bx-ox)/120)+wx,by*7+wy)>.6){g.fillStyle=H(wx,wy+by)>.5?"#5a4a2a":"#2a4a5a";g.fillRect(Math.round(bx)+16+wx*13,y+14+wy*14,6,6)}}}
 g.fillStyle="rgba(10,6,30,.45)";g.fillRect(0,0,vw,vh)}
M.DEFS.azoteas={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H;m.paint(0,0,W,Hh,"void");var U=N.MUROS;m.par=U?U.calleAbajo:calleAbajo;
 /* azoteas: rectángulos caminables separados por huecos (se ve la calle abajo) */
 var RF=[[96,96,640,512],[832,64,576,448],[1504,128,560,416],[2144,96,352,560],[64,704,480,560],[640,608,720,640],[1456,640,544,512],[2096,752,400,480],[96,1360,592,464],[784,1344,560,480],[1440,1248,512,576],[2048,1328,448,496]];
 RF.forEach(function(q,i){var k=i%4;if(k===0)m.paint(q[0],q[1],q[2],q[3],"techo",{c:"#3d3650"});else if(k===1)m.paint(q[0],q[1],q[2],q[3],"imper",{c:"#7a2e3c",s:48});else if(k===2)m.paint(q[0],q[1],q[2],q[3],"ladrillo",{c:"#8a4a3a"});else m.paint(q[0],q[1],q[2],q[3],"imper",{c:"#a8a0bc",s:64});m.clear(q[0],q[1],q[2],q[3]);
  M.decals(m,q[0],q[1],q[2],q[3],["mancha","grieta","tubo","coladera","charco","planta","mancha"],1.6);
  m.draw(function(g){/* pretil: bardita alrededor de la azotea */if(U)return U.pretil(g,q,i);R(g,q[0],q[1],q[2],4,"#8a84a8");R(g,q[0],q[1],q[2],1,"#c8c4e0");R(g,q[0],q[1]+4,q[2],2,"rgba(8,4,20,.35)");R(g,q[0],q[1],4,q[3],"#7a7498");R(g,q[0]+4,q[1],2,q[3],"rgba(8,4,20,.25)");R(g,q[0]+q[2]-4,q[1],4,q[3],"#5a5478");R(g,q[0],q[1]+q[3]-4,q[2],4,"#6a6488");R(g,q[0],q[1]+q[3]-4,q[2],1,"#a8a4c4")})});
 if(U&&U.pisosZ)U.pisosZ(m,RF);
 /* puentes de tablones */
 var BR=[[736,240,96,48],[1408,240,96,48],[2064,288,80,48],[288,608,48,96],[1072,512,48,96],[1696,544,48,96],[2256,656,48,96],[544,880,96,48],[1360,880,96,48],[2000,896,96,48],[320,1264,48,96],[992,1248,48,96],[1664,1152,48,96],[2224,1232,48,96],[688,1520,96,48],[1344,1504,96,48],[1952,1536,96,48]];
 BR.forEach(function(b){var v=b[3]>b[2];m.paint(b[0],b[1],b[2],b[3],"madera",{v:!v});m.clear(b[0],b[1],b[2],b[3]);m.draw(function(g){if(U)return U.tablon(g,b);if(v){R(g,b[0],b[1],2,b[3],"#9a7a5a");R(g,b[0]+b[2]-2,b[1],2,b[3],"#9a7a5a")}else{R(g,b[0],b[1],b[2],2,"#9a7a5a");R(g,b[0],b[1]+b[3]-2,b[2],2,"#9a7a5a")}})});
 if(U)U.ventanasA(m,U.ventanasReset());
 edges(m,{fh:40,rimT:"#7a7298",rimB:"#2a2440",rimL:"#5a5478",rimR:"#2a2440",face:function(g,x,y,fh,i,j){if(U)return U.caraA(g,x,y,fh,i,j);var c=["#4a3a6a","#3a4a6a","#5a3a5a"][(i>>3)%3];for(var k=0;k<fh;k++){g.fillStyle=PX.mix(c,"#0c0a1a",k/fh*.85);g.fillRect(x,y+k,16,1)}if(fh>=20){var lit=H(i,j);g.fillStyle=lit>.6?"#ffd98a":lit>.45?"#7ff0ff":"#1a1532";g.fillRect(x+5,y+8,6,7);g.fillStyle="rgba(8,4,20,.5)";g.fillRect(x+5,y+15,6,1)}}});
 /* cosas de azotea */
 RF.forEach(function(q,i){var x0=q[0]+24,y0=q[1]+40,x1=q[0]+q[2]-24,y1=q[1]+q[3]-16;
  if(i%2===0){var cw=96+Math.floor(r()*3)*16;K.bld(m,x0+r()*(q[2]-cw-48),y0,cw,72,{hb:30,shop:false,sign:null,items:false,wall:"#e8d8c8",roof:"#6a5a6a"})}
  if(i%2===1){var cw2=80+Math.floor(r()*3)*16;K.bld(m,x1-cw2-r()*40,y0+q[3]*.4,cw2,64,{hb:28,shop:false,sign:null,items:false,wall:"#d8c8b8",roof:"#5a4a5a"})}
  for(var gt=0;gt<3;gt++){var gx2=x0+r()*(x1-x0),gy2=y0+30+r()*(y1-y0-40);if(m.cell(gx2,gy2)===0&&m.cell(gx2,gy2-16)===0)put(m,gas(),gx2,gy2,[8,6],{})}
  for(var mc2=0;mc2<3;mc2++){var mx2=x0+r()*(x1-x0),my2=y0+30+r()*(y1-y0-40);if(m.cell(mx2,my2)===0&&m.cell(mx2,my2-16)===0)put(m,maceton(i*3+mc2),mx2,my2,[16,6],{})}
  var n=Math.floor(q[2]*q[3]/13000);for(var k=0;k<n;k++){var tx=x0+r()*(x1-x0),ty=y0+40+r()*(y1-y0-40);if(m.cell(tx,ty)!==0||m.cell(tx,ty-16)!==0)continue;var kk=r();
   if(kk<.35){put(m,SPR.tinaco(),tx,ty,[18,10],{})}else if(kk<.55){put(m,SPR.clima(),tx,ty,[18,8],{})}else if(kk<.7){put(m,SPR.calentador(),tx,ty,[10,6],{})}else if(kk<.82){put(m,SPR.antena(),tx,ty,[6,4],{})}else put(m,SPR.antenaP(),tx,ty,[14,6],{})}
  for(var c=0;c<2;c++){var lx=Math.round(x0+r()*(x1-x0-90)),ly=Math.round(y0+60+r()*(y1-y0-90)),TI=M.extra.tendedero(80+Math.floor(r()*40),i*7+c);m.top.push({img:TI,x:lx,y:ly,par:N.MUROS?1:1.06});(m.tend=m.tend||[]).push([lx,ly+34,TI.width])}
  m.light(q[0]+q[2]/2,q[1]+q[3]/2,90,"#8ab8ff",.06)});
 /* palomar (de ahí salen las palomas) y el tinaco donde duerme un gato */
 put(m,SPR.palomar(),780,860,[30,12],{});m.secret.palomar={x:780,y:860};
 var tq=[1680,800];put(m,SPR.tinaco(),tq[0],tq[1],[18,10],{});m.secret.gato={x:tq[0],y:tq[1]};
 /* alberca inflable: detalle */
 m.paint(1000,1600,64,40,"agua",{c:"#3a7aff",clip:function(x,y){var a=(x-1032)/32,b=(y-1620)/20;return a*a+b*b<1}});m.draw(function(g){if(U)return U.alberca(g,1032,1620);g.strokeStyle="#ff4fd8";g.lineWidth=3;g.beginPath();g.ellipse(1032,1620,32,20,0,0,TAU);g.stroke();g.lineWidth=1});m.solid(1008,1608,48,24);
 /* luna y antenas con luz roja */
 for(var a=0;a<14;a++){var q2=RF[a%RF.length];m.light(q2[0]+20+H(a,3)*(q2[2]-40),q2[1]+20,8,"#ff3d4d",.6,1)}
 m.start={x:1000,y:920};m.amb={wind:1,tint:"rgba(30,40,110,.10)"};m.boss={x:1000,y:920}}};
/* ================= 4 · METRO GLITCH ================= */
function muroMetro(w,h,r){var a=cv(w,h),g=a[1];R(g,0,0,w,h,"#2e3452");for(var y=0;y<h;y+=8)for(var x=(y/8)%2?0:8;x<w;x+=16){R(g,x,y,15,7,H(x,y)>.5?"#3a4266":"#363e60");R(g,x,y,15,1,"#48507a")}
 R(g,0,h-10,w,10,"#1e2238");R(g,0,h-10,w,1,"#5a6290");R(g,0,24,w,6,"#ff8a1f");R(g,0,26,w,1,"#ffb05a");
 for(var s=40;s<w-120;s+=260){var t=["LINEA 4","SALIDA","METRO","ANDEN 2","NEONIA","TRANSBORDO"][Math.floor(s/260)%6];ST.sign(g,t,s,40,["#3dff7a","#ffd23c","#2cf5ff"][Math.floor(s/260)%3],null);
  R(g,s+60,36,64,40,"#1a1626");R(g,s+62,38,60,36,NEON[Math.floor(s/37)%6]);R(g,s+62,38,60,4,"#ffffff");R(g,s+70,48,30,4,"#1a1626");R(g,s+70,56,40,3,"#1a1626")}return a[0]}
function tren(){var w=520,a=cv(w,70),g=a[1];for(var c=0;c<4;c++){var x=c*130;R(g,x+2,8,124,56,"#c8ccdc");R(g,x+2,8,124,3,"#f4f4ff");R(g,x+2,40,124,8,"#ff8a1f");R(g,x+2,60,124,4,"#3a3a52");for(var wv=0;wv<5;wv++){R(g,x+10+wv*23,16,16,16,"#1a2a4a");R(g,x+10+wv*23,16,16,3,"#7ff0ff")}R(g,x,8,2,56,"#5a5a72")}R(g,w-10,20,8,10,"#fff6c0");return a[0]}
M.extra.tren=function(){return N.MUROS&&N.MUROS.tren?N.MUROS.tren():TREN||(TREN=tren())};var TREN=null;
M.DEFS.metro={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H;
 m.paint(0,0,W,Hh,"loseta");
 var U=N.MUROS;if(U){U.metroN(m,W);U.metroS(m,W,Hh-112)}else{m.add({img:muroMetro(W,128,r),x:0,y:0,base:128});m.add({img:muroMetro(W,112,r),x:0,y:Hh-112,base:Hh})}m.solid(0,0,W,128);m.solid(0,Hh-112,W,112);
 m.solid(0,0,16,Hh);m.solid(W-16,0,16,Hh);
 /* vestíbulo: taquillas y torniquetes */
 m.paint(16,128,W-32,400,"loseta",{c:"#3d3a5a",t:24});
 [[520,260],[1280,250],[2040,260]].forEach(function(p){put(m,SPR.taquilla(),p[0],p[1],[44,22],{light:["#7ff0ff",50,.22],ly:20})});
 for(var x=40;x<W-40;x+=16){if(((x-40)/16)%6>=4)continue;if(Math.abs(x-640)<100||Math.abs(x-1980)<100)continue;put(m,SPR.torniquete(),x+8,400,[14,8],{})}
 for(var v=0;v<10;v++)put(m,SPR.maquina(v),120+v*250,180,[16,8],{light:[NEON[v%6],34,.25],ly:14});
 /* andenes y vías */
 var PL=[[528,272],[928,320],[1376,320]],TR=[[800,128],[1248,128]];
 PL.forEach(function(p){m.paint(16,p[0],W-32,p[1],"losa",{c:"#46405e",t:32});M.decals(m,16,p[0],W-32,p[1],["chicle","basura","mancha","loseta","chicle","mancha"],1.8);m.draw(function(g){if(U){for(var q=16;q<W-16;q+=256){var im=U.tactil(),w=Math.min(256,W-16-q);g.drawImage(im,0,0,w,12,q,p[0]+p[1]-13,w,12)}return}R(g,16,p[0]+p[1]-12,W-32,8,"#ffd23c");for(var x=16;x<W-16;x+=6)R(g,x,p[0]+p[1]-10,2,2,"#c9a020")})});
 TR.forEach(function(t){m.paint(16,t[0],W-32,t[1],"via");m.draw(function(g){if(U){for(var q=16;q<W-16;q+=280){var im=U.via(),w=Math.min(280,W-16-q);g.drawImage(im,0,0,w,128,q,t[0],w,128)}return}for(var k=0;k<14;k++){g.fillStyle="rgba(8,4,20,"+(.6-k*.04)+")";g.fillRect(16,t[0]+k,W-32,1)}for(var x=16;x<W-16;x+=14)R(g,x,t[0]+40,8,52,"#3a2a2a");[50,84].forEach(function(ry){R(g,16,t[0]+ry,W-32,3,"#8a8ca8");R(g,16,t[0]+ry,W-32,1,"#d8dcf0")});R(g,16,t[0]+t[1]-14,W-32,14,"#2a2640");R(g,16,t[0]+t[1]-14,W-32,1,"#5a5480")});m.hz.push({y0:t[0],y1:t[0]+t[1],dir:1})});
 if(U&&U.pisosM)U.pisosM(m,PL);
 /* túneles en los extremos */
 TR.forEach(function(t){m.draw(function(g){for(var k=0;k<60;k++){g.fillStyle="rgba(5,3,14,"+(U?Math.ceil((1-k/60)*5)/5:1-k/60)+")";g.fillRect(16+k,t[0],1,t[1]);g.fillRect(W-17-k,t[0],1,t[1])}})});
 /* pilares y bancas */
 PL.forEach(function(p,i){for(var x=160;x<W-120;x+=200){put(m,SPR.pilar(),x,p[0]+p[1]/2+10,[14,10],{light:["#3dff7a",30,.18],ly:4});if(i>0&&r()<.6)put(m,SPR.banca(),x+90,p[0]+p[1]/2+10,[26,6],{})}});
 /* escaleras del vestíbulo al andén */[[560,432],[1900,432]].forEach(function(st){m.draw(function(g){if(U){g.drawImage(U.escalera(),st[0]-6,st[1]);return}for(var k=0;k<12;k++){R(g,st[0],st[1]+k*8,160,8,k%2?"#4a4468":"#3e3a5c");R(g,st[0],st[1]+k*8,160,1,"#6a6490")}R(g,st[0]-6,st[1],4,96,"#8a86a8");R(g,st[0]+162,st[1],4,96,"#8a86a8")});m.solid(st[0]-8,st[1],8,96);m.solid(st[0]+160,st[1],8,96)});
 M.decals(m,16,128,W-32,400,["chicle","basura","mancha","chicle"],1.4);m.draw(function(g){for(var fx=200;fx<W-200;fx+=420){g.fillStyle="rgba(255,210,60,.5)";g.fillRect(fx,470,24,3);g.fillRect(fx+20,466,3,11);g.fillRect(fx+23,468,2,7);ST.txt(g,"ANDENES",fx-4,480,"rgba(255,210,60,.6)")}});
 /* puestos de dulces en el andén central */for(var dv=0;dv<4;dv++){put(m,SPR.puesto(dv),330+dv*560,1150,[60,18],{light:["#ffcf7a",46,.2],ly:30})}
 PL.forEach(function(p,i){for(var x=260;x<W-160;x+=200){if(r()<.5)put(m,SPR.bote(),x,p[0]+40,[8,4],{})}});
 for(var s=0;s<8;s++){var sx=200+s*300;if(U)U.arriba(m,U.dirMetro(s),sx-14,1040,1.1);else m.top.push({img:(function(){var a=cv(84,14),g=a[1];R(g,0,0,84,14,"#1a1626");R(g,1,1,82,12,"#22304a");ST.txt(g,["DIR NEONIA","DIR CENTRO","DIR NUBE"][s%3],4,5,"#ffd23c");R(g,40,-8,2,8,"#5a5a72");return a[0]})(),x:sx,y:1060,par:1.1})}
 for(var gl=0;gl<20;gl++){var gx=r()*W,gy=560+r()*1200;m.draw((function(gx,gy){return function(g){g.fillStyle="rgba(61,255,122,.25)";g.fillRect(gx,gy,10+H(gx,1)*20,3);g.fillStyle="rgba(255,79,216,.25)";g.fillRect(gx+4,gy+3,8,2)}})(gx,gy))}
 m.start={x:W/2,y:1100};m.amb={dust:1,tint:"rgba(20,60,40,.08)"};m.boss={x:W/2,y:1100}}};
/* ================= 5 · LA NUBE ================= */
function cielo(g,cx,cy,vw,vh,t){var gr=g.createLinearGradient(0,0,0,vh);gr.addColorStop(0,"#120830");gr.addColorStop(1,"#2a1050");g.fillStyle=gr;g.fillRect(0,0,vw,vh);
 for(var i=0;i<120;i++){var f=.15+H(i,2)*.2,x=((H(i,1)*3000-cx*f)%vw+vw)%vw,y=((H(1,i)*3000-cy*f)%vh+vh)%vh;g.fillStyle=Math.floor((t||0)*2+i)%9?"#6a5ab0":"#ffffff";g.fillRect(Math.round(x),Math.round(y),1,1)}
 var cl=ST.SP.cloud;if(cl)for(var k=0;k<14;k++){var f2=.4+H(k,5)*.25,x2=((H(k,6)*4000-cx*f2+(t||0)*6*(1+k%3))%(vw+140)+vw+140)%(vw+140)-70,y2=((H(6,k)*3000-cy*f2)%(vh+60)+vh+60)%(vh+60)-30;g.globalAlpha=.25+H(k,7)*.2;g.drawImage(cl,Math.round(x2),Math.round(y2));g.globalAlpha=1}}
M.DEFS.nube={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H;ST.props();m.paint(0,0,W,Hh,"void");var U=N.MUROS;m.par=U?U.cielo:cielo;
 var IS=[[880,600,800,640],[160,160,560,400],[960,96,560,368],[1840,160,560,448],[128,880,512,480],[1904,800,528,512],[240,1480,560,336],[1008,1440,560,384],[1760,1480,560,336]];
 IS.forEach(function(q){m.paint(q[0],q[1],q[2],q[3],"datos",{clip:function(x,y){var dx=Math.max(q[0]+24-x,0,x-(q[0]+q[2]-24)),dy=Math.max(q[1]+24-y,0,y-(q[1]+q[3]-24));return dx*dx+dy*dy<24*24}});
  var gx=Math.floor(q[0]/16),gy=Math.floor(q[1]/16);for(var j=0;j<q[3]/16;j++)for(var i=0;i<q[2]/16;i++){var cx=q[0]+i*16+8,cy=q[1]+j*16+8,dx=Math.max(q[0]+24-cx,0,cx-(q[0]+q[2]-24)),dy=Math.max(q[1]+24-cy,0,cy-(q[1]+q[3]-24));if(dx*dx+dy*dy<20*20)m.sol[(gy+j)*m.gw+gx+i]=0}});
 var BR=[[720,320,240,48],[1520,256,320,48],[400,560,48,320],[2104,608,48,192],[640,1000,240,48],[1680,1000,224,48],[480,1360,48,120],[1260,1240,48,200],[2032,1312,48,168],[800,1600,208,48],[1568,1600,192,48],[1220,464,48,136]];
 BR.forEach(function(b){m.paint(b[0],b[1],b[2],b[3],"datos",{c:"#1a2a5a"});m.clear(b[0],b[1],b[2],b[3]);var v=b[3]>b[2];if(U)U.puenteN(m,b);else m.draw(function(g){if(v){R(g,b[0],b[1],2,b[3],"#2cf5ff");R(g,b[0]+b[2]-2,b[1],2,b[3],"#2cf5ff");for(var y=b[1];y<b[1]+b[3];y+=12)R(g,b[0]+4,y,b[2]-8,1,"rgba(44,245,255,.35)")}else{R(g,b[0],b[1],b[2],2,"#2cf5ff");R(g,b[0],b[1]+b[3]-2,b[2],2,"#2cf5ff");for(var x=b[0];x<b[0]+b[2];x+=12)R(g,x,b[1]+4,1,b[3]-8,"rgba(44,245,255,.35)")}});m.light(b[0]+b[2]/2,b[1]+b[3]/2,Math.max(b[2],b[3])*.5,"#2cf5ff",.12)});
 edges(m,{fh:30,rimT:"#8a6ae0",rimB:"#1a0f33",rimL:"#5a3aa0",rimR:"#1a0f33",face:function(g,x,y,fh,i,j){if(U)return U.caraN(g,x,y,fh,i,j);for(var k=0;k<fh;k++){g.fillStyle=PX.mix("#3a1f6a","#120830",k/fh);g.fillRect(x,y+k,16,1)}if(H(i,j)>.55){g.fillStyle="#2cf5ff";g.fillRect(x+4+H(j,i)*8,y+3,1,Math.max(2,fh-10))}if(H(i+1,j)>.8){g.fillStyle="#ff4fd8";g.fillRect(x+8,y+fh-6,2,2)}}});
 IS.forEach(function(q){M.decals(m,q[0]+20,q[1]+20,q[2]-40,q[3]-40,["circuito","circuito","brillo","circuito"],1.6)});
 IS.forEach(function(q,i){var n=Math.floor(q[2]*q[3]/18000);for(var k=0;k<n;k++){var tx=q[0]+60+r()*(q[2]-120),ty=q[1]+70+r()*(q[3]-110);if(m.cell(tx,ty)!==0||m.cell(tx+16,ty)!==0)continue;if(r()<.6){for(var s=0;s<3;s++)put(m,SPR.servidor(),tx+s*18,ty,[16,8],{light:[s%2?"#3dff7a":"#ff3db8",26,.2],ly:8})}else put(m,SPR.cristal(k),tx,ty,[12,6],{light:[["#2cf5ff","#ff4fd8","#3dff7a"][k%3],40,.3],ly:10})}
  m.draw(function(g){for(var d=0;d<6;d++){var fx=q[0]+40+H(d,q[0])*(q[2]-80),fy=q[1]+40+H(q[1],d)*(q[3]-80);if(U){U.carpeta(g,fx,fy,d);continue}g.fillStyle="rgba(255,210,60,.35)";g.fillRect(fx,fy,10,7);g.fillRect(fx,fy-2,5,2)}})});
 /* gran barra de "cargando" en la isla central */
 if(U){U.barraC(m,1040,1180);IS.forEach(function(q){U.nubeLados(m,q)})}else m.draw(function(g){var x=1040,y=1180;R(g,x,y,480,14,"#120830");R(g,x+2,y+2,476,10,"#2a1050");R(g,x+2,y+2,330,10,"#3dff7a");for(var k=x+2;k<x+332;k+=8)R(g,k,y+2,4,10,"#2fbf5a");ST.txt(g,"CARGANDO NEONIA 69",x+176,y-10,"#3dff7a")});
 m.emit.push({x:1280,y:900,k:"bits"});m.emit.push({x:400,y:400,k:"bits"});m.emit.push({x:2100,y:1100,k:"bits"});
 m.secret.nubeMovil={x:1280,y:1720};m.secret.glitch={x:1280,y:860};
 m.start={x:1280,y:980};m.amb={bits:1,tint:"rgba(90,30,140,.10)"};m.boss={x:1280,y:920}}};
})(N);
