/* NEONIA · mapas del Mundo 2: feria, panteón, arena, tortillería, Xochimilco, estadio, pirámide, laboratorio, planta y núcleo */
(function(N){"use strict";
var mesa=function(){return N.MAP.extra.mesa()};var M=N.MAP,R=M.R,SPR=M.SPR,H=N.H,TAU=Math.PI*2,cv=M.cv,put=M.put,mk=M.mk,NEON=M.NEON,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,X=M.extra,X2=M.extra2;
function pick(r,a){return a[Math.floor(r()*a.length)]}
function border(m){m.solid(0,0,m.W,16);m.solid(0,m.H-16,m.W,16);m.solid(0,0,16,m.H);m.solid(m.W-16,0,16,m.H)}
function rowB(m,K,x0,x1,y,h,opt){var r=m.r,x=x0;while(x<x1-40){var bw=Math.min(x1-x,128+Math.floor(r()*5)*24);if(x1-x-bw<96)bw=x1-x;K.bld(m,x,y,bw,h,Object.assign({},opt||{}));x+=bw}}
function free(m,x,y){return m.cell(x,y)===0&&m.cell(x,y-16)===0}
/* ---------- sprites del mundo 2 ---------- */
var S2={
 carrusel:function(){return mk("carrusel",112,96,{r:"#ff4fd8",w:"#f4f0ff",y:"#ffd23c",c:"#2cf5ff",b:"#8a7aa8"},function(s){s.ell(56,82,52,12,"b",cyl(56,52,70,94));s.ell(56,78,50,10,"b",sph(50,74,50,10,.3));for(var i=0;i<8;i++){var a=Math.PI*(i/7),x=56-Math.cos(a)*42;s.rect(x-1,34+Math.sin(a)*3,2,42,"y",cyl(x,1,34,76));s.ell(x,60+(i%2)*6,5,4,["w","c","r","w"][i%4],sph(x-2,58,5,4,.2))}
  for(var k=0;k<10;k++)s.poly([56,6,4+k*10.4,38,14.4+k*10.4,38],k%2?"r":"w",sph(44,20,40,24,.15));s.rect(4,36,104,4,"y",flat(3));for(var q=0;q<13;q++)s.dot(6+q*8,40,q%2?"c":"r",4,1);s.rect(55,0,2,8,"y",3);s.ell(56,0,3,2,"r",4)})},
 ruedaG:function(){return mk("ruedaG",200,220,{m:"#9aa6c4",h:"#f4f0ff",r:"#ff4fd8",y:"#ffd23c",c:"#2cf5ff",g:"#3dff7a"},function(s){var cx=100,cy=96,Rr=86;s.cap(cx,cy,40,218,3,"m",2);s.cap(cx,cy,160,218,3,"m",3);s.rect(30,212,140,6,"m",2);for(var i=0;i<16;i++){var t=i/16*TAU;s.cap(cx,cy,cx+Math.cos(t)*Rr,cy+Math.sin(t)*Rr,.6,"m",3)}
  for(var k=0;k<120;k++){var t2=k/120*TAU;s.dot(cx+Math.cos(t2)*Rr,cy+Math.sin(t2)*Rr,"h",k%6?3:4)}for(var j=0;j<12;j++){var t3=j/12*TAU,x=cx+Math.cos(t3)*Rr,y=cy+Math.sin(t3)*Rr;s.rect(x-6,y,12,10,["r","y","c","g"][j%4],sph(x-3,y+2,8,8,.2));s.rect(x-6,y,12,2,"h",4,{on:1})}s.ell(cx,cy,10,10,"y",sph(cx-3,cy-3,10,10,.2))})},
 tiro:function(){return mk("tiro",72,60,{a:"#ff3d4d",w:"#f4ecf8",t:"#7a4a3a",y:"#ffd23c"},function(s){s.rect(2,20,68,38,"t",cyl(36,34,20,58,.1));s.rect(6,24,60,20,"#1a1230",flat(1));for(var i=0;i<6;i++){s.ell(12+i*10,30,3,3,"y",sph(11,29,3,3,.3));s.ell(12+i*10,39,2,2,"a",flat(3))}for(var k=0;k<8;k++)s.poly([1+k*9,6,10+k*9,6,10+k*9,18,1+k*9,22],k%2?"w":"a",sph(30,4,40,14,.1));s.rect(1,4,70,3,"a",flat(1));s.rect(6,46,60,3,"w",3)})},
 lapida:function(v){return mk("lapida"+(v%3),20,24,{p:"#8a8aa8",m:"#5a5a72",f:"#ff8a1f"},function(s){if(v%3===0){s.rect(4,6,12,16,"p",cyl(10,6,6,22));s.ell(10,6,6,4,"p",sph(8,4,6,4,.2));s.rect(7,10,6,1,"m",1);s.rect(7,13,6,1,"m",1)}else if(v%3===1){s.rect(8,2,4,20,"p",cyl(10,2,2,22));s.rect(3,7,14,4,"p",flat(3))}else{s.rect(3,10,14,12,"p",cyl(10,7,10,22));s.poly([3,10,10,3,17,10],"p",sph(9,6,6,5,.2))}s.ell(6,22,3,2,"f",3);s.ell(14,22,3,2,"f",3);s.dots([5,21,13,21,15,22],"#ffd23c",4)})},
 ofrenda:function(){return mk("ofrenda",64,56,{t:"#7a3ab0",o:"#ff8a1f",w:"#f4ecd6",p:"#ff4fd8",y:"#ffd23c"},function(s){s.rect(4,36,56,18,"t",cyl(32,28,36,54));s.rect(10,22,44,16,"t",cyl(32,22,22,38,.1));s.rect(18,10,28,14,"t",cyl(32,14,10,24,.2));s.cap(4,8,60,8,1,"o",3);s.cap(4,8,4,36,1,"o",2);s.cap(60,8,60,36,1,"o",2);for(var i=0;i<9;i++)s.ell(6+i*6.5,8,2.4,2.4,"o",sph(5+i*6.5,7,2,2,.3));
  for(var k=0;k<6;k++){s.rect(8+k*9,30,3,6,"w",cyl(9+k*9,1.5,30,36));s.ell(9.5+k*9,28.5,1,1.6,"y",4,{nol:1})}s.ell(26,18,3,3,"w",sph(25,17,3,3,.2));s.ell(38,18,3,3,"w",sph(37,17,3,3,.2));s.dots([25,18,27,18,37,18,39,18],"#1b1230");s.dots([12,44,20,46,44,46,52,44],"p",4)})},
 ahuehuete:function(){return mk("ahuehuete",80,90,{t:"#5a3a2e",h:"#2f6a4a",m:"#8a9a6a"},function(s){s.rect(32,50,16,38,"t",cyl(40,8,50,88));s.cap(36,60,20,46,2.4,"t",2);s.cap(44,58,62,44,2.4,"t",2);s.ell(40,32,36,24,"h",sph(32,22,36,24,.1));s.ell(22,40,16,12,"h",sph(18,36,16,12,.2));s.ell(58,38,16,12,"h",sph(54,34,16,12,.2));for(var i=0;i<12;i++)s.cap(14+i*5,40+(i%3)*4,14+i*5,58+(i%4)*5,.4,"m",3)})},
 poste:function(){return mk("poste",10,40,{p:"#c8ccdc",r:"#ff3d4d"},function(s){s.rect(3,4,4,35,"p",cyl(5,2,4,39));s.ell(5,4,3,2,"r",4);s.rect(3,12,4,2,"r",3)})},
 reflector:function(){return mk("reflector",22,52,{m:"#5a5a72",l:"#fff6c0"},function(s){s.rect(10,14,2,37,"m",cyl(11,1.5,14,51));s.rect(2,2,18,12,"m",flat(2));for(var i=0;i<3;i++)for(var j=0;j<2;j++)s.ell(6+i*5,6+j*5,2,2,"l",4,{nol:1})})},
 maquina:function(v){var c=["#ff3d6b","#3a7bff","#3dbf6a"][v%3];return mk("maqF"+(v%3),80,72,{m:"#8a94b8",d:"#3a4060",c:c,y:"#ffd23c",g:"#3dff7a"},function(s){s.rect(4,18,72,50,"m",cyl(40,36,18,68,.05));s.rect(4,18,72,3,"m",4,{on:1});s.rect(10,26,24,18,"d",flat(1));for(var i=0;i<4;i++)s.rect(12+i*5,30,3,10,i%2?"g":"c",4,{nol:1});s.ell(52,34,9,9,"#f4f0ff",sph(50,32,9,9,.2));s.cap(52,34,57,30,.7,"c",3,{nol:1});s.rect(44,4,10,16,"d",cyl(49,5,4,20));s.rect(4,56,72,6,"y",2,{on:1});for(var k=0;k<12;k++)s.rect(4+k*6,56,3,6,"d",1,{on:1})})},
 costales:function(){return mk("costales",36,26,{c:"#e8dcc0",l:"#a08a5a"},function(s){for(var i=0;i<3;i++){s.ell(8+i*10,18,7,6,"c",sph(6+i*10,15,7,6,.2));s.ell(13+i*0,9,7,6,"c",sph(11,6,7,6,.2),{under:1})}s.dots([6,18,16,18,26,18],"l",1)})},
 tortillas:function(){return mk("pilaT",24,24,{t:"#e8c88a",b:"#a06a3a"},function(s){for(var i=0;i<6;i++)s.ell(12,20-i*3,10,3,"t",sph(9,19-i*3,10,3,.25));s.dots([8,6,14,7,11,5],"b",2)})},
 trajineraB:function(v){var A=["#ff3d4d","#2cf5ff","#ffd23c","#ff4fd8"][v%4],nm=["LUPITA","XOCHITL","MARIPOSA","NEONIA"][v%4];var a=cv(96,56),g=a[1];g.fillStyle="#3a7a4a";g.fillRect(4,40,88,10);g.fillStyle="#5aa06a";g.fillRect(4,40,88,2);g.fillStyle="#2a5a3a";g.fillRect(8,50,80,3);
  g.fillStyle="#8a5a3a";for(var x=8;x<88;x+=6)g.fillRect(x,30,4,10);g.fillStyle=A;g.fillRect(10,4,76,12);g.fillStyle="#f4f0ff";g.fillRect(12,6,72,8);ST.txt(g,nm,48-nm.length*2,7,A);for(var k=0;k<9;k++){g.fillStyle=NEON[k%6];g.beginPath();g.arc(12+k*9,4,3,0,TAU);g.fill()}g.fillStyle="#6a4a3a";g.fillRect(10,16,3,24);g.fillRect(83,16,3,24);return a[0]},
 ahuejote:function(){return mk("ahuejote",22,70,{t:"#6a5a3a",h:"#3a8a5a"},function(s){s.rect(9,40,4,28,"t",cyl(11,2,40,68));s.ell(11,26,8,24,"h",sph(8,16,8,24,.15));s.ell(11,18,5,14,"h",4,{on:1})})},
 porteria:function(){var a=cv(28,64),g=a[1];g.fillStyle="#f4f4ff";g.fillRect(0,0,3,64);g.fillRect(0,0,28,3);g.fillRect(0,61,28,3);g.strokeStyle="rgba(240,240,255,.35)";for(var i=4;i<64;i+=5){g.beginPath();g.moveTo(3,i);g.lineTo(28,i+4);g.stroke()}return a[0]},
 marcador:function(){var a=cv(160,64),g=a[1];g.fillStyle="#1a1626";g.fillRect(0,0,160,56);g.fillStyle="#2a2440";g.fillRect(2,2,156,52);ST.txt(g,"NEONIA 0 BUGS 99",14,10,"#ffd23c");ST.txt(g,"TIEMPO 90:00",40,26,"#3dff7a");g.fillStyle="#3a3a52";g.fillRect(70,56,6,8);g.fillRect(84,56,6,8);for(var i=0;i<20;i++){g.fillStyle=NEON[i%6];g.fillRect(6+i*7.6,44,5,4)}return a[0]},
 cabeza:function(){return mk("cabeza",44,44,{p:"#8a8470",m:"#5a5440",g:"#2cf5ff"},function(s){s.rect(4,8,36,34,"p",cyl(22,18,8,42,.1));s.rect(2,4,40,8,"p",flat(3));s.rect(8,18,10,6,"m",1);s.rect(26,18,10,6,"m",1);s.dot(13,21,"g",4,1);s.dot(31,21,"g",4,1);s.rect(16,30,12,4,"m",1);s.rect(19,26,6,6,"p",2)})},
 estela:function(){return mk("estela",24,42,{p:"#7a7468",g:"#2cf5ff"},function(s){s.rect(4,4,16,36,"p",cyl(12,8,4,40));s.ell(12,4,8,3,"p",4);for(var i=0;i<4;i++){s.rect(7,9+i*7,10,1,"g",4,{on:1});s.rect(7+(i%2)*9,9+i*7,1,5,"g",4,{on:1})}})},
 helecho:function(){return mk("helecho",28,22,{h:"#2f8a5a"},function(s){for(var i=0;i<7;i++){var a=Math.PI+i/6*Math.PI;s.cap(14,20,14+Math.cos(a)*12,20+Math.sin(a)*14,1.2,"h",sph(10,10,10,10,.2))}})},
 tanque:function(){return mk("tanqueL",30,56,{g:"#d8f4ff",a:"#3dff7a",m:"#8a94b8"},function(s){s.rect(3,6,24,44,"g",cyl(15,12,6,50,.3));s.rect(5,16,20,32,"a",function(x,y){return y<19?4:x<10?4:3},{on:1});s.rect(1,48,28,7,"m",cyl(15,14,48,55));s.rect(1,2,28,6,"m",cyl(15,14,2,8));for(var i=0;i<5;i++)s.ell(10+(i*7)%12,22+i*5,1.4,1.4,"#ffffff",4,{nol:1})})},
 mesaLab:function(){return mk("mesaLab",64,34,{w:"#e8ecf8",m:"#8a94b8",a:"#3dff7a",p:"#ff4fd8",b:"#2cf5ff"},function(s){s.rect(2,14,60,8,"w",flat(3));s.rect(4,22,4,11,"m",2);s.rect(56,22,4,11,"m",2);s.rect(2,22,60,2,"m",1);var c=["a","p","b"];for(var i=0;i<5;i++){s.rect(8+i*11,4,5,10,"#d8f4ff",cyl(10+i*11,2.5,4,14,.3));s.rect(9+i*11,9,3,5,c[i%3],3,{on:1})}s.rect(44,2,14,10,"#2a2440",flat(1));s.rect(45,3,12,7,"b",3)})},
 transformador:function(){return mk("transf",56,60,{m:"#7a8aa8",d:"#3a4060",w:"#f4f0ff",y:"#fff36b"},function(s){s.rect(6,20,44,38,"m",cyl(28,22,20,58,.05));for(var i=0;i<6;i++)s.rect(6+i*8,24,2,30,"d",1,{on:1});for(var k=0;k<3;k++){s.rect(12+k*14,6,4,16,"w",cyl(14+k*14,2,6,22,.3));for(var j=0;j<4;j++)s.ell(14+k*14,9+j*3.6,3.4,1.2,"w",3)}s.rect(18,40,20,8,"y",flat(3));s.dots([22,43,26,43,30,43,34,43],"#2a2440")})},
 bobina:function(){return mk("bobina",32,30,{w:"#a06a3a",c:"#ff8a1f"},function(s){s.ell(16,15,15,13,"w",sph(12,11,15,13,.2));s.ell(16,15,10,9,"c",sph(13,12,10,9,.25));s.ell(16,15,4,4,"w",1)})},
 dataPilar:function(v){var c=["#2cf5ff","#ff4fd8","#3dff7a","#ffd23c"][v%4];return mk("dpil"+(v%4),20,64,{k:"#1a1030",c:c},function(s){s.rect(3,4,14,58,"k",cyl(10,7,4,62,.1));for(var i=0;i<8;i++)s.rect(5,8+i*7,10,2,"c",(i+v)%3?2:4,{on:1});s.ell(10,4,7,2.4,"c",4)})}};
M.S2=S2;
function lapi(v,x,y){return N.MUROS?N.MUROS.tumba(v,x,y):S2.lapida(v)}
/* =============== 6 · FERIA NEÓN (Aguascalientes en abril, versión bug) =============== */
M.DEFS.feria={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H,U=N.MUROS;m.paint(0,0,W,Hh,"tierra",{c:"#3e2e2a"});border(m);
 rowB(m,K,0,W,0,144,{hb:56});rowB(m,K,0,W,1808,112,{hb:44});
 /* calzada central (como el Jardín de San Marcos) y pasillos de feria */
 m.paint(1184,144,192,1664,"plaza",{c:"#4a3a4e",c2:"#40324a",t:32});m.paint(96,880,W-192,160,"plaza",{c:"#4a3a4e",c2:"#40324a",t:32});
 if(U&&U.pisosF)U.pisosF(m);
 M.decals(m,0,144,W,1664,["basura","basura","chicle","hoja","mancha","charco"],2.4);
 /* rueda de la fortuna gigante y carrusel */
 var RG=U?U.ruedaG():S2.ruedaG();put(m,RG,560,620,[120,40],{});for(var l=0;l<12;l++)m.light(560+Math.cos(l/12*TAU)*86,(U?470:496)+Math.sin(l/12*TAU)*86,30,NEON[l%6],.35,1);
 put(m,U?U.carrusel():S2.carrusel(),2000,560,[96,40],{});m.light(2000,520,110,"#ff4fd8",.22,1);
 /* puestos de feria */
 var signs=["TIRO","CANICAS","ELOTES","PAMBAZOS","GORDITAS","CHURROS","ALGODON","LOTERIA"];
 for(var i=0;i<6;i++){put(m,U?U.puestoF(i):S2.tiro(),240+i*150,860,[66,20],{light:["#ffcf7a",U?44:50,U?.11:.22],ly:U?52:30});put(m,U?U.puestoF(i+6):S2.tiro(),1500+i*160,860,[66,20],{light:["#ffcf7a",U?44:50,U?.11:.22],ly:U?52:30})}
 for(var j=0;j<6;j++){put(m,SPR.puesto(j),260+j*150,1140,[64,20],{});put(m,SPR.puesto(j+2),1500+j*160,1140,[64,20],{})}
 if(!U)m.draw(function(g){for(var i=0;i<12;i++){var x=(i<6?208:1468)+(i%6)*(i<6?150:160);ST.sign(g,signs[i%8],x,792,NEON[i%6],null)}});
 /* juegos: tazas locas y la casa del terror */
 K.bld(m,1500,240,360,200,{hb:70,sign:"CASA DEL TERROR",signC:"#3dff7a",wall:"#3a2a4a",shop:false});K.bld(m,200,1300,320,180,{hb:60,sign:"PALENQUE",signC:"#ffd23c",wall:"#6a3a3a"});K.bld(m,1700,1320,300,200,{hb:60,sign:"CASINO",signC:"#ff4fd8",wall:"#4a2a5a"});
 if(U)m.draw(function(g){U.platoTazas(g,900,1410)});for(var c=0;c<6;c++){var tx=820+(c%3)*80,ty=1380+Math.floor(c/3)*80;put(m,U?U.taza(c):mk("taza"+c,30,24,{t:NEON[c%6],w:"#f4f0ff"},function(s){s.ell(15,14,13,9,"t",sph(11,10,13,9,.2));s.ell(15,9,11,4,"#1a1230",flat(1));s.rect(26,10,4,6,"t",2)}),tx,ty,[24,8],{light:[NEON[c%6],30,.2],ly:10})}
 /* arco de entrada */
 var L=X.letras("FERIA");put(m,L,1280,1740,[L.width-8,12],{});m.light(1280,1720,120,"#ffd23c",.2);
 for(var gx=140;gx<W-200;gx+=260){m.top.push({img:X.guirnalda(240,"focos",gx),x:gx,y:990,par:1.1});m.top.push({img:X.guirnalda(240,"papel",gx+3),x:gx,y:760,par:1.1})}
 for(var cr=0;cr<20;cr++){var qx=200+r()*(W-400),qy=300+r()*1300;if(free(m,qx,qy))put(m,r()<.5?SPR.bote():SPR.cajas(),qx,qy,[12,8],{})}
 M.lampsV(m,1170,260,1760,220);M.lampsV(m,1390,260,1760,220);
 put(m,X2.globero(),1280,700,[10,6],{});for(var bb=0;bb<10;bb++){put(m,SPR.banca(),1210+(bb%2)*140,260+Math.floor(bb/2)*300,[26,6],{});put(m,X2.maceton(bb),1200+(bb%2)*160,380+Math.floor(bb/2)*300,[16,6],{})}
 for(var pz=0;pz<8;pz++){put(m,mesa(),300+pz*260,1010,[24,8],{})}M.decals(m,1184,144,192,1664,["basura","chicle","basura"],3);put(m,SPR.carrito(),1250,1300,[34,10],{});m.emit.push({x:1244,y:1270,k:"vapor"});
 if(U&&U.chocon)[[2160,1330,0],[2380,1300,1],[2270,1420,2],[2170,1520,3],[2390,1500,0]].forEach(function(q){put(m,U.chocon(q[2]),q[0],q[1],[20,9],{})});
 if(U)U.orilla(m,"feria","oe");
 m.start={x:1280,y:960};m.amb={confeti:1,tint:"rgba(80,20,60,.08)"}}};
/* =============== 7 · PANTEÓN DE CEMPASÚCHIL =============== */
M.DEFS.panteon={W:2560,H:1920,make:function(m,K,r){var W=m.W,Hh=m.H,U=N.MUROS;m.paint(0,0,W,Hh,"pasto",{c:"#1a3030"});border(m);
 /* barda del panteón */
 m.paint(0,0,W,96,"concreto",{c:"#5a5468"});m.solid(0,0,W,96);if(U)U.bardaPanteon(m);else m.add({img:(function(){var a=cv(W,96),g=a[1];g.fillStyle="#5a5468";g.fillRect(0,0,W,96);for(var x=0;x<W;x+=32){g.fillStyle="#6a6478";g.fillRect(x,80,30,16);g.fillStyle="#4a4458";g.fillRect(x,94,30,2)}for(var k=0;k<W;k+=200){ST.sign(g,"DESCANSEN EN PAZ",k+20,30,"#ff8a1f",null)}return a[0]})(),x:0,y:0,base:96});
 /* caminos de piedra cubiertos de pétalos */
 var paths=[[0,920,W,80],[1240,96,80,1824],[0,420,W,56],[0,1420,W,56],[600,96,56,1824],[1900,96,56,1824]];
 paths.forEach(function(p){m.paint(p[0],p[1],p[2],p[3],"losa",{c:"#5a5268",t:24});m.draw(function(g){if(U)return U.petalos(g,p);for(var i=0;i<p[2]*p[3]/60;i++){g.fillStyle=H(i,p[0])>.4?"#ff8a1f":"#ffb02e";g.fillRect(p[0]+H(i,p[1])*p[2],p[1]+H(p[1],i)*p[3],2,1)}})});
 M.decals(m,16,96,W-32,1808,["hoja","planta","mancha","grieta"],1.6);
 /* filas de tumbas */
 for(var y=180;y<1880;y+=90){if(Math.abs(y-960)<80||Math.abs(y-448)<50||Math.abs(y-1448)<50)continue;for(var x=60;x<W-60;x+=44){if(Math.abs(x-1280)<70||Math.abs(x-628)<50||Math.abs(x-1928)<50)continue;if(r()<.18)continue;put(m,lapi(Math.floor(r()*3),x,y),x,y,[14,8],{})}}
 /* mausoleos, ofrendas y el gran ahuehuete */
 [[220,560],[2160,560],[220,1560],[2160,1560],[900,1150],[1500,700]].forEach(function(p,i){m.clear(p[0]-20,p[1]-120,170,140);if(U){U.mausoleo(m,p[0],p[1]-110,i);m.solid(p[0],p[1]-110,128,120);return}K.bld(m,p[0],p[1]-110,128,120,{hb:56,shop:false,sign:i%2?"FAMILIA":"MAUSOLEO",signC:"#ff8a1f",wall:"#7a748a",roof:"#5a546a",items:false})});
 [[1280,780],[700,960],[1860,960],[1280,1700]].forEach(function(p){m.clear(p[0]-50,p[1]-60,100,70);put(m,U?U.ofrenda():S2.ofrenda(),p[0],p[1],[56,16],{light:["#ffb02e",70,.32,1],ly:U?60:30});for(var k=0;k<8;k++){var a=k/8*TAU;put(m,SPR.vela(),p[0]+Math.cos(a)*48,p[1]+20+Math.sin(a)*22,null,{light:["#ffd23c",14,.4,1],ly:3,noShadow:1})}});
 m.clear(1160,880,240,150);put(m,U?U.ahuehuete():S2.ahuehuete(),1280,1020,[24,12],{fade:1});
 for(var gx=100;gx<W-200;gx+=280)m.top.push({img:X.guirnalda(250,"papel",gx*3),x:gx,y:880,par:1.12});
 if(U)U.orilla(m,"piedra","soe");
 for(var f=0;f<40;f++){var fx=60+r()*(W-120),fy=120+r()*1760;if(free(m,fx,fy))put(m,SPR.cempa(),fx,fy,null,{noShadow:1})}
 m.start={x:1280,y:1100};m.amb={dust:1,tint:"rgba(40,10,60,.16)"}}};
/* =============== 8 · ARENA DE LUCHA =============== */
M.DEFS.arena={W:2240,H:1760,make:function(m,K,r){var W=m.W,Hh=m.H,U=N.MUROS,cx=W/2,cy=Hh/2;m.paint(0,0,W,Hh,"alfombra",{c:"#3a1a3a"});border(m);
 /* el ring: lona azul con cuerdas (se entra por las esquinas) */
 var rx=cx-208,ry=cy-176,rw=416,rh=352;if(U&&U.pisosA)U.pisosA(m,cx,cy,rx,ry,rw,rh);m.paint(rx,ry,rw,rh,"cancha",{c:"#2a4ad6"});m.draw(function(g){if(U){g.drawImage(U.ring(rw,rh),rx-8,ry-8);return}g.strokeStyle="rgba(255,255,255,.25)";g.strokeRect(rx+20,ry+20,rw-40,rh-40);ST.txt(g,"NEONIA LUCHA LIBRE",cx-34,cy-2,"rgba(255,255,255,.4)");g.fillStyle="#1a2a8a";g.fillRect(rx,ry+rh,rw,14);for(var i=0;i<rw;i+=8){g.fillStyle="#ff3d4d";g.fillRect(rx+i,ry+rh+3,4,3)}});
 [[rx,ry],[rx+rw,ry],[rx,ry+rh],[rx+rw,ry+rh]].forEach(function(p){put(m,U?U.posteR():S2.poste(),p[0],p[1],[8,6],{light:["#ff3d4d",20,.3],ly:6})});
 var cuerda=function(x,y,w,h){m.solid(x,y,w,h);m.draw(function(g){if(U){if(h>w)g.drawImage(U.cuerdaV(h),x-1,y);return}for(var k=0;k<3;k++){g.fillStyle=["#ff3d4d","#f4f0ff","#2cf5ff"][k];if(w>h)g.fillRect(x,y+2+k*4,w,2);else g.fillRect(x+2+k*4,y,2,h)}})};
 cuerda(rx+48,ry-8,rw-96,12);cuerda(rx+48,ry+rh-4,rw-96,12);cuerda(rx-8,ry+48,12,rh-96);cuerda(rx+rw-4,ry+48,12,rh-96);
 /* gradas en anillos con pasillos */
 if(U)U.arena(m,rx,ry,rw,rh);function grada(x,y,w,h,c){if(U)return m.solid(x,y,w,h);var a=cv(w,h),g=a[1];for(var j=0;j<h;j+=12){g.fillStyle=j%24?"#3a2a4a":"#4a3a5a";g.fillRect(0,j,w,12);g.fillStyle="#5a4a6a";g.fillRect(0,j,w,1);for(var i=4;i<w;i+=10){if(H(i,j+x)>.45){g.fillStyle=NEON[Math.floor(H(j,i)*6)];g.fillRect(i,j+3,4,5);g.fillStyle="#e0b080";g.fillRect(i+1,j,2,3)}}}m.add({img:a[0],x:x,y:y,base:y+h});m.solid(x,y,w,h)}
 grada(96,96,W-192,192);grada(96,Hh-288,W-192,192);grada(96,320,192,Hh-640);grada(W-288,320,192,Hh-640);
 m.clear(cx-48,96,96,192);m.clear(cx-48,Hh-288,96,192);m.paint(cx-48,96,96,192,"losa",{c:"#4a3a5a"});m.paint(cx-48,Hh-288,96,192,"losa",{c:"#4a3a5a"});
 m.clear(96,cy-48,192,96);m.clear(W-288,cy-48,192,96);m.paint(96,cy-48,192,96,"losa",{c:"#4a3a5a"});m.paint(W-288,cy-48,192,96,"losa",{c:"#4a3a5a"});
 /* reflectores y mesa de comentaristas */
 [[340,340],[W-340,340],[340,Hh-340],[W-340,Hh-340]].forEach(function(p){put(m,U?U.reflector():S2.reflector(),p[0],p[1],[10,6],{});m.light(p[0]+(cx-p[0])*.4,p[1]+(cy-p[1])*.4,140,"#fff6c0",.14)});
 m.draw(function(g){if(U)return;g.fillStyle="rgba(255,255,255,.12)";g.beginPath();g.ellipse(cx,cy,90,60,0,0,TAU);g.fill();g.strokeStyle="rgba(255,210,60,.5)";g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,90,60,0,0,TAU);g.stroke();g.lineWidth=1;ST.txt(g,"CAMPEONATO",cx-20,cy+10,"#ffd23c");for(var i=0;i<14;i++){g.fillStyle="rgba(10,10,40,.25)";g.beginPath();g.ellipse(rx+30+H(i,1)*(rw-60),ry+30+H(1,i)*(rh-60),4+H(i,2)*8,2+H(i,3)*3,0,0,TAU);g.fill()}});
 for(var ch=0;ch<24;ch++){var a=ch/24*TAU,chx=cx+Math.cos(a)*330,chy=cy+Math.sin(a)*270;if(m.cell(chx,chy)===0)put(m,U?U.silla():mk("silla",14,18,{m:"#b8bcd8",s:"#3a3a5a"},function(s){s.rect(2,2,10,8,"m",flat(3));s.rect(2,10,10,3,"m",2);s.rect(3,13,1,5,"s",1);s.rect(10,13,1,5,"s",1)}),chx,chy,[10,6],{})}
 if(!U)put(m,SPR.parada(),cx,ry-70,[44,10],{});m.light(cx,cy,260,"#2cf5ff",.12);M.decals(m,300,300,W-600,Hh-600,["basura","basura","chicle","mancha"],1.8);
 if(U&&U.mesaC){put(m,U.mesaC(),cx-250,ry-90,[50,9],{light:["#ffd98a",40,.16],ly:34});put(m,U.mesaC(),cx+250,ry-90,[50,9],{light:["#ffd98a",40,.16],ly:34})}
 if(U)U.orilla(m,"arena");else m.top.push({img:(function(){var a=cv(160,30),g=a[1];g.fillStyle="#1a1626";g.fillRect(0,0,160,26);ST.txt(g,"LUCHA ESTELAR",28,6,"#ffd23c");ST.txt(g,"2 DE 3 CAIDAS",28,15,"#ff4fd8");g.fillStyle="#5a5a72";g.fillRect(78,26,4,4);return a[0]})(),x:cx-80,y:ry-110,par:1.15});
 m.start={x:cx,y:cy+60};m.amb={dust:1,tint:"rgba(20,30,90,.10)"}}};
/* =============== 9 · TORTILLERÍA INDUSTRIAL =============== */
M.DEFS.tortilleria={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H;m.paint(0,0,W,Hh,"metal",{c:"#3a4058"});border(m);m.belts=[];
 rowB(m,K,0,W,0,128,{hb:60,shop:false,sign:null,wall:"#5a5a72",items:true});m.paint(0,1824,W,96,"concreto");m.solid(0,1824,W,96);if(U)U.bodega(m,W,1824);
 if(U&&U.pisosT){U.pisosT(m);[[560,820],[2010,820],[1290,640],[180,1010],[2380,1010],[1290,1330],[560,1390],[2010,1390],[600,330],[1960,330]].forEach(function(q){m.light(q[0],q[1],78,"#8ab8ff",.2)})}
 /* pasillos con líneas amarillas para montacargas */
 m.draw(function(g){[[0,600,W,8],[0,1300,W,8],[700,128,8,1700],[1860,128,8,1700]].forEach(function(l){g.fillStyle=U?"#a8802e":"#ffd23c";g.fillRect(l[0],l[1],l[2],l[3]);for(var k=0;k<Math.max(l[2],l[3]);k+=24){g.fillStyle="#2a2440";if(l[2]>l[3])g.fillRect(l[0]+k,l[1],10,l[3]);else g.fillRect(l[0],l[1]+k,l[2],10)}})});
 M.decals(m,16,128,W-32,1700,["mancha","mancha","grieta","coladera","basura"],1.4);
 /* bandas transportadoras: te arrastran a ti y a los bugs */
 [[160,440,520,48,60,0],[1880,440,520,48,-60,0],[160,1460,520,48,-60,0],[1880,1460,520,48,60,0],[880,700,48,420,0,60],[1632,700,48,420,0,-60]].forEach(function(b){m.paint(b[0],b[1],b[2],b[3],"metal",{c:"#2a2e40"});m.belts.push({x:b[0],y:b[1],w:b[2],h:b[3],dx:b[4],dy:b[5]});if(!U)m.draw(function(g){g.fillStyle="#5a6080";if(b[2]>b[3]){g.fillRect(b[0],b[1],b[2],2);g.fillRect(b[0],b[1]+b[3]-2,b[2],2)}else{g.fillRect(b[0],b[1],2,b[3]);g.fillRect(b[0]+b[2]-2,b[1],2,b[3])}})});
 if(U)U.bandas(m);
 /* máquinas, costales y pilas de tortillas */
 [[300,260],[900,260],[1600,260],[2200,260],[300,1640],[900,1640],[1600,1640],[2200,1640],[1000,900],[1560,900]].forEach(function(p,i){put(m,U?U.maqT(i):S2.maquina(i),p[0],p[1],[72,40],{light:["#ff8a1f",60,.2],ly:40});m.emit.push({x:p[0]+9,y:p[1]-70,k:"vapor"})});
 /* lugares de trabajo: amasado a un lado, reposo al otro */
 if(U&&U.mesaT){[[390,980,0],[510,1070,1],[2050,980,2],[2170,1070,0],[1130,1600,1],[1430,1600,2],[1120,440,2],[1450,440,0]].forEach(function(q){put(m,U.mesaT(q[2]),q[0],q[1],[46,8],{light:["#ffb86a",42,.14],ly:34})});
  [[110,860],[110,960],[2450,860],[2450,960],[1000,1700],[1560,1700]].forEach(function(q){put(m,U.tinaT(),q[0],q[1],[30,9],{light:["#ffd98a",40,.14],ly:40});m.emit.push({x:q[0],y:q[1]-46,k:"vapor"})});
  [[560,960],[600,962],[1960,960],[2000,962],[760,240],[1800,240],[760,1620],[1800,1620]].forEach(function(q){put(m,U.rackT(),q[0],q[1],[17,7],{fade:1})})}
 for(var c=0;c<(U?18:30);c++){var qx=120+r()*(W-240),qy=200+r()*1500;if(free(m,qx,qy))put(m,r()<.5?(U?U.costalesT():S2.costales()):(U?U.pilaT():S2.tortillas()),qx,qy,[20,8],{})}
 /* comal gigante en el centro */
 m.draw(function(g){if(U){g.drawImage(U.comalG(),1140,872);return}g.fillStyle="#1a1626";g.beginPath();g.ellipse(1280,960,120,70,0,0,TAU);g.fill();g.strokeStyle="#ff5a1f";g.lineWidth=2;g.beginPath();g.ellipse(1280,960,112,64,0,0,TAU);g.stroke();g.lineWidth=1;for(var i=0;i<6;i++){g.fillStyle="#e8c88a";g.beginPath();g.ellipse(1240+(i%3)*40,940+Math.floor(i/3)*40,14,7,0,0,TAU);g.fill()}});m.light(1280,960,140,"#ff5a1f",.2);if(U)U.orilla(m,"metal","oe");
 m.start={x:1280,y:1520};m.amb={dust:1,tint:"rgba(80,50,20,.08)"}}};
/* =============== 10 · CANALES DE XOCHIMILCO =============== */
M.DEFS.xochimilco={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H;m.paint(0,0,W,Hh,"agua",{c:"#123a4a"});m.solid(0,0,W,Hh,2);
 /* chinampas: islas de tierra con flores, unidas por trajineras y muelles */
 var CH=[[80,80,600,400],[880,60,800,360],[1880,80,600,420],[80,640,520,560],[800,600,960,640],[1960,660,520,560],[80,1400,640,440],[960,1420,640,420],[1800,1380,680,460]];
 CH.forEach(function(q,i){m.paint(q[0],q[1],q[2],q[3],"pasto",{c:"#1e4a34",clip:function(x,y){var dx=Math.max(q[0]+20-x,0,x-(q[0]+q[2]-20)),dy=Math.max(q[1]+20-y,0,y-(q[1]+q[3]-20));return dx*dx+dy*dy<20*20}});m.clear(q[0]+8,q[1]+8,q[2]-16,q[3]-16);
  M.decals(m,q[0]+20,q[1]+20,q[2]-40,q[3]-40,["planta","hoja","planta"],2);m.draw(function(g){if(U)return U.chinampa(g,q,i);for(var k=0;k<q[2]*q[3]/700;k++){g.fillStyle=["#ff8a1f","#ff4fd8","#ffd23c","#f4f0ff","#9b5cff"][k%5];g.fillRect(q[0]+20+H(k,q[0])*(q[2]-40),q[1]+20+H(q[1],k)*(q[3]-40),2,2)}});
  for(var t=0;t<q[2]/90;t++){var tx=q[0]+30+t*90,ty=q[1]+34;put(m,U?U.ahuejote(t+i):S2.ahuejote(),tx,ty,[8,6],{fade:1})}if(i===4){m.paint(q[0]+300,q[1]+200,360,240,"tierra",{c:"#4a3a2a"});if(U)m.draw(function(g){U.piedrasR(g,q[0]+300,q[1]+200,360,240)})}});
 M.edges(m,{fh:14,rimT:"#3a7a4a",rimB:"#0e2a20",rimL:"#2f6a40",rimR:"#0e2a20",face:function(g,x,y,fh,i,j){if(U){g.drawImage(U.orillaCh()[(i*7+j*3)%4],x,y);return}for(var k=0;k<fh;k++){g.fillStyle=PX.mix("#4a3a2a","#123a4a",k/fh);g.fillRect(x,y+k,16,1)}}});
 /* trajineras como puentes y muelles de madera */
 var TB=[[680,180,200,64],[1680,180,200,64],[300,480,64,160],[1280,420,64,180],[2180,500,64,160],[600,860,200,64],[1760,860,200,64],[360,1200,64,200],[1260,1240,64,180],[2200,1220,64,160],[720,1560,240,64],[1600,1560,200,64]];
 TB.forEach(function(b,i){var hz=b[2]>b[3];m.paint(b[0],b[1],b[2],b[3],"madera",{c:"#6a4a32",v:!hz});m.clear(b[0],b[1],b[2],b[3]);if(U){m.draw(function(g){U.muelle(g,b[0],b[1],b[2],b[3])});if(hz&&b[2]>=200)U.pon(m,U.trajinera(i),b[0]+b[2]/2-89,b[1]-86,b[1]+4)}else if(hz&&b[2]>=200){var tb=S2.trajineraB(i);m.add({img:tb,x:Math.round(b[0]+b[2]/2-48),y:b[1]-24,base:b[1]+b[3]-4})}});
 /* ondas en el agua */
 for(var w=0;w<70;w++){var wx=r()*W,wy=r()*Hh;if(m.cell(wx,wy)===2)m.water.push({x:wx,y:wy,w:10+r()*14,h:3,c:"#8ff0ff"})}
 if(U){U.crucero(m,700,1250,540,3);U.crucero(m,1340,500,900,1);U.crucero(m,20,1260,330,0);U.crucero(m,1330,1250,860,2);CH.forEach(function(q,i){for(var k=0;k<4;k++){var tx=q[0]+40+N.MUROS.az(k,i)*(q[2]-80);U.pon(m,U.tule(),tx,q[1]+q[3]-34,q[1]+q[3]+6)}})}
 m.light(1280,920,240,"#3dff7a",.08);put(m,SPR.carrito(),1180,900,[34,10],{light:["#ffcf7a",50,.24],ly:20});put(m,X2.globero(),1380,960,[10,6],{});
 m.start={x:1280,y:1000};m.amb={tint:"rgba(10,60,60,.10)",dust:1}}};
/* =============== 11 · ESTADIO NEÓN =============== */
M.DEFS.estadio={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H,fx=320,fy=320,fw=W-640,fh=Hh-640;m.paint(0,0,W,Hh,"concreto",{c:"#3a3448"});border(m);
 m.paint(fx,fy,fw,fh,"pasto",{c:"#1e5a3a"});m.draw(function(g){if(U)U.pastoE(g,fx,fy,fw,fh);else for(var x=fx;x<fx+fw;x+=96){g.fillStyle="rgba(255,255,255,.04)";g.fillRect(x,fy,48,fh)}if(U)return U.lineasE(g,fx,fy,fw,fh);var c="rgba(240,240,255,.75)";R(g,fx+20,fy+20,fw-40,2,c);R(g,fx+20,fy+fh-22,fw-40,2,c);R(g,fx+20,fy+20,2,fh-40,c);R(g,fx+fw-22,fy+20,2,fh-40,c);R(g,fx+fw/2,fy+20,2,fh-40,c);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.ellipse(fx+fw/2,fy+fh/2,110,80,0,0,TAU);g.stroke();g.strokeRect(fx+20,fy+fh/2-180,200,360);g.strokeRect(fx+fw-220,fy+fh/2-180,200,360);g.strokeRect(fx+20,fy+fh/2-80,80,160);g.strokeRect(fx+fw-100,fy+fh/2-80,80,160);g.lineWidth=1});
 var PG=S2.porteria();if(U){U.pon(m,U.porteria(1),fx-14,fy+fh/2-60,fy+fh/2+36);U.pon(m,U.porteria(0),fx+fw-24,fy+fh/2-60,fy+fh/2+36)}else m.add({img:PG,x:fx+4,y:fy+fh/2-32,base:fy+fh/2+32});m.solid(fx,fy+fh/2-36,16,72);var c2=cv(28,64);c2[1].translate(28,0);c2[1].scale(-1,1);c2[1].drawImage(PG,0,0);if(!U)m.add({img:c2[0],x:fx+fw-32,y:fy+fh/2-32,base:fy+fh/2+32});m.solid(fx+fw-16,fy+fh/2-36,16,72);
 if(U)U.estadio(m);function grada(x,y,w,h){if(U)return m.solid(x,y,w,h);var a=cv(w,h),g=a[1];for(var j=0;j<h;j+=10){g.fillStyle=j%20?"#2a2a4a":"#34345a";g.fillRect(0,j,w,10);for(var i=3;i<w;i+=8){if(H(i+x,j+y)>.35){g.fillStyle=[["#ff4fd8","#ffd23c"],["#2cf5ff","#f4f4ff"]][x>W/2?1:0][Math.floor(H(j,i)*2)];g.fillRect(i,j+2,4,5);g.fillStyle="#e0b080";g.fillRect(i+1,j,2,2)}}}m.add({img:a[0],x:x,y:y,base:y+h});m.solid(x,y,w,h)}
 grada(96,96,W-192,180);grada(96,Hh-276,W-192,180);grada(96,300,180,Hh-600);grada(W-276,300,180,Hh-600);
 [[W/2,96,96,180],[W/2,Hh-276,96,180]].forEach(function(t){m.clear(t[0]-48,t[1],96,t[3]);m.paint(t[0]-48,t[1],96,t[3],"losa")});[[96,Hh/2],[W-276,Hh/2]].forEach(function(t){m.clear(t[0],t[1]-48,180,96);m.paint(t[0],t[1]-48,180,96,"losa")});
 if(!U)m.draw(function(g){g.fillStyle="rgba(255,79,216,.18)";g.beginPath();g.ellipse(fx+fw/2,fy+fh/2,60,42,0,0,TAU);g.fill();ST.txt(g,"NEONIA FC",fx+fw/2-18,fy+fh/2-2,"#f4f4ff")});M.decals(m,fx,fy,fw,fh,["basura","planta","basura"],1.2);
 [[fx+20,fy+20],[fx+fw-20,fy+20],[fx+20,fy+fh-20],[fx+fw-20,fy+fh-20]].forEach(function(p){put(m,U?U.banderin():mk("bandera",12,24,{p:"#f4f4ff",f:"#ff4fd8"},function(s){s.rect(2,2,1,21,"p",3);s.poly([3,2,11,5,3,8],"f",3)}),p[0],p[1],[4,4],{})});
 if(U){U.pon(m,U.marcador()[0],W/2-104,4,96);m.light(W/2,60,70,"#8ac8ff",.2);U.orilla(m,"estadio");U.pon(m,U.dogout(),fx+fw/2-300,fy-58,fy-14);U.pon(m,U.dogout(),fx+fw/2+170,fy-58,fy-14)}else m.top.push({img:S2.marcador(),x:W/2-80,y:130,par:1.08});
 [[300,300],[W-300,300],[300,Hh-300],[W-300,Hh-300]].forEach(function(p){put(m,U?U.reflector():S2.reflector(),p[0],p[1],[10,6],{});m.light(p[0]+(W/2-p[0])*.3,p[1]+(Hh/2-p[1])*.3,220,"#f4fff0",.12)});
 for(var b=0;b<4;b++)put(m,SPR.banca(),fx+fw/2-150+b*100,fy-10,[26,6],{});
 m.start={x:W/2,y:Hh/2+40};m.amb={confeti:1,tint:"rgba(10,40,30,.08)"}}};
/* =============== 12 · PIRÁMIDE DIGITAL =============== */
M.DEFS.piramide={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H,cx=W/2,cy=Hh/2-60;m.paint(0,0,W,Hh,"pasto",{c:U?"#24462f":"#1e3a2a"});border(m);
 /* calzada */m.paint(cx-80,0,160,Hh,"losa",{c:"#6a6250",t:32});m.paint(0,cy+260,W,128,"losa",{c:"#6a6250",t:32});
 if(U&&U.pisosP)U.pisosP(m,cx,cy);
 /* la pirámide: terrazas pintadas en el piso con caras al sur; las terrazas son sólidas y la escalera del frente sube a la cima */
 if(U)U.piramide(m,cx,cy);var tiers=[[560,440],[460,360],[360,280],[260,200],[160,120]];if(!U)tiers.forEach(function(t,i){var x=cx-t[0]/2,y=cy-t[1]/2;m.paint(x,y,t[0],t[1],"losa",{c:["#7a6a50","#826f52","#8a7656","#927c5a","#9a845e"][i],t:16});m.draw(function(g){g.fillStyle="#4a4030";g.fillRect(x,y+t[1]-8,t[0],8);g.fillStyle="#b8a478";g.fillRect(x,y,t[0],2);for(var k=x+8;k<x+t[0]-8;k+=40){g.fillStyle="rgba(44,245,255,.5)";g.fillRect(k,y+t[1]-6,10,2);g.fillRect(k+4,y+t[1]-6,2,4)}})});
 var base=tiers[0];m.solid(cx-base[0]/2,cy-base[1]/2,base[0],base[1]);var top=tiers[4];m.clear(cx-top[0]/2+16,cy-top[1]/2+16,top[0]-32,top[1]-32);
 m.clear(cx-40,cy-top[1]/2,80,base[1]/2+top[1]/2);if(!U)m.draw(function(g){for(var y=cy-60;y<cy+base[1]/2;y+=8){g.fillStyle=(y/8)%2?"#a8946a":"#8a7a58";g.fillRect(cx-40,y,80,8);g.fillStyle="#c8b488";g.fillRect(cx-40,y,80,1)}g.fillStyle="#5a5040";g.fillRect(cx-46,cy-60,6,base[1]/2+60);g.fillRect(cx+40,cy-60,6,base[1]/2+60)});
 if(!U)m.draw(function(g){g.fillStyle="rgba(44,245,255,.25)";g.beginPath();g.ellipse(cx,cy-20,50,30,0,0,TAU);g.fill();ST.txt(g,"SOL DIGITAL",cx-21,cy-24,"#ffd23c")});m.light(cx,cy-20,120,"#ffd23c",.22);
 /* templos menores, cabezas y estelas */
 [[400,400],[W-400,400],[400,Hh-360],[W-400,Hh-360]].forEach(function(p){var w=200,h=150;m.paint(p[0]-w/2,p[1]-h/2,w,h,"losa",{c:"#7a6a50"});m.solid(p[0]-w/2,p[1]-h/2,w,h);if(U)U.pon(m,U.temploP(),p[0]-108,p[1]+h/2-188,p[1]+h/2);else m.draw(function(g){g.fillStyle="#4a4030";g.fillRect(p[0]-w/2,p[1]+h/2-8,w,8);g.fillStyle="#9a845e";g.fillRect(p[0]-w/2+30,p[1]-h/2+20,w-60,h-50);g.fillStyle="#4a4030";g.fillRect(p[0]-w/2+30,p[1]+h/2-36,w-60,6)});m.light(p[0],p[1],80,"#2cf5ff",.15)});
 for(var c=0;c<8;c++){var hx=200+c*300,hy=c%2?1700:300;put(m,c%2?(U?U.cabezaP():S2.cabeza()):(U?U.estelaP():S2.estela()),hx,hy,[30,14],{light:["#2cf5ff",30,.2],ly:20})}
 for(var bz=0;bz<10;bz++){var bxx=cx+(bz%2?-120:120),byy=cy+300+Math.floor(bz/2)*80;if(m.cell(bxx,byy)===0){put(m,U?U.braseroP():mk("brasero",16,20,{p:"#6a6250",f:"#ff8a1f",y:"#ffd23c"},function(s){s.rect(3,10,10,9,"p",cyl(8,5,10,19));s.ell(8,10,6,2,"p",4);s.poly([4,10,8,1,12,10],"f",sph(7,6,4,5,.3),{nol:1});s.ell(8,8,2,3,"y",4,{nol:1})}),bxx,byy,[10,6],{light:["#ff8a1f",50,.35,1],ly:4});m.emit.push({x:bxx,y:byy-(U?34:18),k:"vapor"})}}
 for(var f=0;f<160;f++){var px=60+r()*(W-120),py=80+r()*1760;if(free(m,px,py)&&(Math.abs(px-cx)>100))put(m,r()<.6?(U?U.helechoP(f):S2.helecho()):(U&&U.arbolP?U.arbolP(SPR.arbol(2)):SPR.arbol(2)),px,py,r()<.6?null:[12,8],{fade:1})}
 M.decals(m,cx-80,0,160,Hh,["grieta","hoja","planta"],1.2);
 if(U)U.orilla(m,"pir");
 m.start={x:cx,y:cy+340};m.amb={dust:1,tint:"rgba(60,50,10,.08)"}}};
/* =============== 13 · LABORATORIO ANTIVIRUS =============== */
M.DEFS.laboratorio={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H;m.paint(0,0,W,Hh,"losa",{c:"#5a6078",t:32});border(m);
 if(U)m.draw(function(g){for(var i=0;i<4;i++)for(var j=0;j<3;j++){var x=[16,640,1280,1920][i],y=[16,640,1280][j];U.canaleta(g,x+44,y+44,140,0);if((i+j)%3!==1)U.canaleta(g,x+44,y+44,190,1)}});else m.draw(function(g){for(var i=0;i<40;i++){var x=H(i,9)*W,y=H(9,i)*Hh,L=60+H(i,8)*200,vert=i%2;g.fillStyle=["#2a2440","#ff3d4d","#3a7bff","#ffd23c"][i%4];g.fillRect(x,y,vert?2:L,vert?L:2)}});
 /* cuartos con muros de vidrio y puertas */
 function muro(x,y,w,h){m.solid(x,y,w,h);if(U)return U.pon(m,U.vidrio(w,h),x,y-18,y+h);var a=cv(w,h+18),g=a[1];g.fillStyle="rgba(143,240,255,.25)";g.fillRect(0,0,w,h+18);g.fillStyle="#d8e4f8";if(w>h){g.fillRect(0,0,w,3);g.fillRect(0,h+15,w,3)}else{g.fillRect(0,0,3,h+18);g.fillRect(w-3,0,3,h+18)}g.fillStyle="rgba(255,255,255,.45)";for(var i=6;i<Math.max(w,h);i+=40){if(w>h)g.fillRect(i,4,10,1);else g.fillRect(3,i,1,10)}m.add({img:a[0],x:x,y:y-18,base:y+h})}
 var CX=[16,640,1280,1920,2544],CY=[16,640,1280,1904];
 CX.forEach(function(x){for(var k=0;k<CY.length-1;k++){var y0=CY[k]+16,y1=CY[k+1];var mid=(y0+y1)/2;muro(x-8,y0,16,mid-48-y0);muro(x-8,mid+48,16,y1-mid-48)}});
 CY.forEach(function(y){for(var k=0;k<CX.length-1;k++){var x0=CX[k]+8,x1=CX[k+1]-8;var mid=(x0+x1)/2;muro(x0,y-8,mid-56-x0,16);muro(mid+56,y-8,x1-mid-56,16)}});
 for(var i=0;i<4;i++)for(var j=0;j<3;j++){var rx=CX[i],ry=CY[j],rw=CX[i+1]-CX[i],rh=CY[j+1]-CY[j],kind=(i+j)%3;
  if(kind===0){for(var b=0;b<3;b++)put(m,U?U.mesaL():S2.mesaLab(),rx+120+b*170,ry+200,[60,12],{light:["#8ff0ff",40,.1],ly:10});put(m,U?U.tanqueL(i+j):S2.tanque(),rx+rw-80,ry+rh-120,[26,14],{light:["#3dff7a",U?40:50,U?.12:.3],ly:24})}
  else if(kind===1){m.paint(rx+80,ry+80,rw-160,rh-160,"losa",{c:U?"#646a6c":"#c8b040",t:U?32:16});m.draw((function(x,y,w,h){return function(g){if(U)return U.cuarentena(g,x,y,w,h);for(var k=0;k<w;k+=16){g.fillStyle=(k/16)%2?"#1a1626":"#ffd23c";g.fillRect(x+k,y,16,8);g.fillRect(x+k,y+h-8,16,8)}ST.txt(g,"CUARENTENA",x+w/2-20,y+h/2,"#1a1626")}})(rx+80,ry+80,rw-160,rh-160));for(var t=0;t<3;t++)put(m,U?U.tanqueL(t+i):S2.tanque(),rx+140+t*120,ry+rh/2+20,[26,14],{light:["#3dff7a",U?40:50,U?.12:.3],ly:24})}
  else{for(var s=0;s<4;s++)put(m,SPR.servidor(),rx+120+s*40,ry+140,[16,8],{light:["#3dff7a",20,.2],ly:8});put(m,U?U.mesaL():S2.mesaLab(),rx+rw/2,ry+rh-140,[60,12],{})}}
 M.decals(m,16,16,W-32,Hh-32,["mancha","basura","loseta","charco"],1.4);for(var ex=0;ex<20;ex++){var ax=100+r()*(W-200),ay=100+r()*(Hh-200);if(free(m,ax,ay))put(m,r()<.5?SPR.maquina(ex):SPR.servidor(),ax,ay,[16,8],{light:[NEON[ex%6],26,.2],ly:10})}for(var l=0;l<30;l++)m.light(100+(l%8)*320,120+Math.floor(l/8)*500,90,"#e8f4ff",.08);
 if(U)U.orilla(m,"lab");
 m.start={x:960,y:960};m.amb={tint:"rgba(120,255,200,.05)"}}};
/* =============== 14 · PLANTA ELÉCTRICA =============== */
M.DEFS.planta={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H;m.paint(0,0,W,Hh,"via",{c:"#2c2a36"});border(m);m.zap=1;
 rowB(m,K,0,W,0,160,{hb:64,shop:false,sign:"PELIGRO ALTO VOLTAJE",signC:"#fff36b",wall:"#4a4a5a"});
 /* patios de transformadores con cercas, trincheras de cables y caminos */
 m.paint(0,880,W,128,"concreto",{c:"#3e3c4c"});m.paint(1216,160,128,1760,"concreto",{c:"#3e3c4c"});
 if(U&&U.pisosE)U.pisosE(m);
 m.draw(function(g){if(U){U.trinchera(g,0,890,W,0);U.trinchera(g,0,974,W,0);U.trinchera(g,1226,160,1744,1);U.trinchera(g,1308,160,1744,1)}for(var x=0;x<W;x+=40){g.fillStyle=U?"#b8962e":"#fff36b";g.fillRect(x,942,20,3)}});
 [[200,300],[1500,300],[200,1150],[1500,1150]].forEach(function(p){var w=760,h=520;for(var i=0;i<3;i++)for(var j=0;j<2;j++)put(m,U?U.transf():S2.transformador(),p[0]+120+i*240,p[1]+140+j*240,[50,20],{light:["#fff36b",40,.2,1],ly:10});
  var f=X.cerca(w);m.add({img:f,x:p[0],y:p[1]-4,base:p[1]+18});m.solid(p[0],p[1]+6,w,8);var f2=X.cerca(w/2-48);m.add({img:f2,x:p[0],y:p[1]+h-22,base:p[1]+h});m.solid(p[0],p[1]+h-12,f2.width,8);m.add({img:f2,x:p[0]+w-f2.width,y:p[1]+h-22,base:p[1]+h});m.solid(p[0]+w-f2.width,p[1]+h-12,f2.width,8);
  m.emit.push({x:p[0]+w/2,y:p[1]+h/2,k:"chispas"})});
 if(U)for(var ct=0;ct<5;ct++)U.pon(m,U.cablesT(450),160+ct*450,1860-176,1853);for(var t=0;t<6;t++){put(m,U?U.torre():mk("pilon",40,90,{m:"#9aa6c4"},function(s){s.cap(20,2,4,88,1,"m",2);s.cap(20,2,36,88,1,"m",3);for(var i=0;i<6;i++){var y=10+i*13,hw=3+i*2.6;s.cap(20-hw,y,20+hw,y,.5,"m",3);s.cap(20-hw,y,20+hw*1.2,y+13,.35,"m",2)}s.rect(2,10,36,2,"m",3)}),160+t*450,1860,[20,10],{light:["#ff3d4d",10,.6,1],ly:2})}
 for(var b=0;b<16;b++){var bx=120+r()*(W-240),by=200+r()*1600;if(free(m,bx,by))put(m,U?U.carrete():S2.bobina(),bx,by,[24,10],{})}
 M.decals(m,16,160,W-32,1740,["charco","mancha","grieta","coladera"],1.4);
 if(U)U.orilla(m,"metal","soe");
 m.start={x:1280,y:960};m.amb={rain:1,tint:"rgba(40,40,20,.10)"}}};
/* =============== 15 · NÚCLEO DE NEONIA =============== */
function matriz(g,cx,cy,vw,vh,t){g.fillStyle="#07031a";g.fillRect(0,0,vw,vh);for(var i=0;i<60;i++){var f=.3+H(i,3)*.3,x=((H(i,1)*3000-cx*f)%vw+vw)%vw,sp=20+H(i,4)*40,y=(((t||0)*sp+H(1,i)*vh-cy*f)%(vh+40)+vh+40)%(vh+40)-20;for(var k=0;k<6;k++){g.fillStyle=k?"rgba(61,255,122,"+(.35-k*.05)+")":"#c8ffd8";g.fillRect(Math.round(x),Math.round(y-k*5),1,3)}}
 var cl=ST.SP.cloud;for(var k2=0;k2<8;k2++){var f2=.5,x2=((H(k2,6)*4000-cx*f2)%(vw+140)+vw+140)%(vw+140)-70,y2=((H(6,k2)*3000-cy*f2)%(vh+60)+vh+60)%(vh+60)-30;g.globalAlpha=.08;g.drawImage(cl,Math.round(x2),Math.round(y2));g.globalAlpha=1}}
M.DEFS.nucleo={W:2560,H:1920,make:function(m,K,r){var U=N.MUROS,W=m.W,Hh=m.H,cx=W/2,cy=Hh/2;ST.props();m.paint(0,0,W,Hh,"void");m.par=U?U.matriz:matriz;
 /* anillos concéntricos con puentes y el corazón al centro */
 function ring(R1,R2,mat,c){m.paint(cx-R2,cy-R2*.7,R2*2,R2*1.4,mat,{c:c,clip:function(x,y){var d=Math.hypot((x-cx)/R2,(y-cy)/(R2*.7));var d1=Math.hypot((x-cx)/R1,(y-cy)/(R1*.7));return d<1&&(R1===0||d1>1)}});for(var j=0;j<m.gh;j++)for(var i=0;i<m.gw;i++){var x=i*16+8,y=j*16+8,d=Math.hypot((x-cx)/R2,(y-cy)/(R2*.7)),d1=R1?Math.hypot((x-cx)/R1,(y-cy)/(R1*.7)):2;if(d<.97&&d1>1.03)m.sol[j*m.gw+i]=0}}
 ring(0,260,"datos","#2a1050");ring(520,760,"datos","#221048");ring(1000,1180,"datos","#1a0c3c");
 for(var a=0;a<8;a++){var an=a/8*TAU+.2;for(var d=240;d<1200;d+=12){var x=cx+Math.cos(an)*d,y=cy+Math.sin(an)*d*.7;m.paint(x-24,y-24,48,48,"datos",{c:"#1a2a5a"});m.clear(x-24,y-24,48,48)}}
 M.edges(m,{fh:28,rimT:"#b080ff",rimB:"#120830",rimL:"#7a4ae0",rimR:"#120830",face:function(g,x,y,fh,i,j){if(U)return U.caraK(g,x,y,fh,i,j);for(var k=0;k<fh;k++){g.fillStyle=PX.mix("#3a1f6a","#07031a",k/fh);g.fillRect(x,y+k,16,1)}if(H(i,j)>.6){g.fillStyle=H(j,i)>.5?"#3dff7a":"#ff4fd8";g.fillRect(x+6,y+2,1,fh-6)}}});
 M.decals(m,cx-1180,cy-830,2360,1660,["circuito","brillo","circuito"],1);
 /* pilares de datos y fragmentos de los mundos que recorriste */
 for(var p=0;p<16;p++){var an2=p/16*TAU,dd=p%2?640:1090,x2=cx+Math.cos(an2)*dd,y2=cy+Math.sin(an2)*dd*.7;if(m.cell(x2,y2)===0)put(m,U?U.pilarD(p):S2.dataPilar(p),x2,y2,[14,10],{light:[["#2cf5ff","#ff4fd8","#3dff7a","#ffd23c"][p%4],50,.3],ly:6})}
 var frag=[SPR.lampara(),SPR.tinaco(),SPR.pilar(),SPR.puesto(1),SPR.arbol(1),S2.lapida(0),S2.poste(),S2.tortillas()];for(var q=0;q<8;q++){var an3=q/8*TAU+.6,x3=cx+Math.cos(an3)*880,y3=cy+Math.sin(an3)*880*.7;if(m.cell(x3,y3)===0)put(m,frag[q],x3,y3,[10,6],{})}
 if(U){U.anillos(m,cx,cy);U.pon(m,U.corazon(),cx-55,cy-126,cy+4,{fade:1})}else m.draw(function(g){g.fillStyle="rgba(255,79,216,.25)";g.beginPath();g.ellipse(cx,cy,120,84,0,0,TAU);g.fill();ST.txt(g,"NUCLEO",cx-12,cy-2,"#ffd23c")});m.light(cx,cy,220,"#ff4fd8",.2);m.emit.push({x:cx,y:cy,k:"bits"});
 m.start={x:cx,y:cy+120};m.amb={bits:1,tint:"rgba(60,10,90,.12)"}}};
})(N);
