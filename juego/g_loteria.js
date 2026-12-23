/* NEONIA · La Lotería (innovación propia; nuestro equivalente a las "arcanas" de Vampire Survivors, pero a la mexicana).
   1) En la partida el gritón canta cartas: a los 35 s y al tumbar al minijefe (en modo infinito, cada 3 min).
      Eliges 1 de 3. Cada carta cambia una REGLA de la partida (cantos que empujan, veneno, espinas, paraguas, campana…).
   2) Tu tabla: 16 de las 20 cartas en una tabla de 4×4 que se guarda. Cada carta que eliges pone un frijolito.
      Línea, columna, diagonal, esquinas o centro = "¡Lotería!" y chips. Tabla llena = "¡Llenas!", premio grande y tabla nueva.
   Arte: pixel nativo con el motor PX (luz arriba-izquierda, rampas con tono desplazado y contorno selectivo). */
(function(N){"use strict";
var L={};N.LOT=L;var TAU=Math.PI*2;
function rnd(a,b){return a+Math.random()*(b-a)}

/* ---------------- las 20 cartas ---------------- */
var CARDS=[
 {id:"gallo",num:1,n:"El Gallo",c:"#ff8a1f",tag:"Ataque",v:"El que canta en la azotea y despierta a la colonia.",d:"Cada 16 s su canto empuja, aturde y daña a los bugs cercanos."},
 {id:"diablito",num:2,n:"El Diablito",c:"#ff3d4d",tag:"Riesgo",v:"Te da poder de más… y luego te pasa la cuenta.",d:"+40 % de daño, pero recibes 25 % más daño."},
 {id:"dama",num:3,n:"La Dama",c:"#ff8fc0",tag:"Vida",v:"Camina con calma y te cura con paciencia.",d:"Recuperas 0.6 de vida por segundo y cada cofre te cura 25."},
 {id:"catrin",num:4,n:"El Catrín",c:"#ffd23c",tag:"Chips",v:"Bien vestido y con cartera, paga chips a la primera.",d:"+60 % de chips y cada élite suelta 10 chips."},
 {id:"paraguas",num:5,n:"El Paraguas",c:"#2cf5ff",tag:"Defensa",v:"Llueve plomo en la colonia: ábrelo y ni te mojas.",d:"Te cubre de un golpe y se vuelve a abrir cada 12 s."},
 {id:"sirena",num:6,n:"La Sirena",c:"#5fe1d0",tag:"Control",v:"Canta bonito y los bugs se quedan viendo.",d:"Cada 20 s los bugs en pantalla se quedan embobados 2 s. +60 % de imán."},
 {id:"escalera",num:7,n:"La Escalera",c:"#e0a060",tag:"Nivel",v:"Escalón por escalón se llega hasta arriba.",d:"+25 % de experiencia."},
 {id:"valiente",num:12,n:"El Valiente",c:"#e8343f",tag:"Ataque",v:"Uno más a la pelea, que el barrio no se raja.",d:"+1 proyectil o golpe en todas tus armas, pero disparan 10 % más lento."},
 {id:"muerte",num:14,n:"La Muerte",c:"#c8c0f0",tag:"Ataque",v:"La flaca anda de fiesta y se lleva a los de al lado.",d:"Cada bug que cae tiene 12 % de probabilidad de estallar y dañar alrededor."},
 {id:"luna",num:23,n:"La Luna",c:"#b07aff",tag:"Área",v:"Cuando se apaga la ciudad, ella alumbra.",d:"+25 % de tamaño de ataques. En apagón o eclipse, +40 % de daño."},
 {id:"corazon",num:27,n:"El Corazón",c:"#ff4f7a",tag:"Vida",v:"Late fuerte en el pecho del que no se rinde.",d:"+50 de vida máxima y te curas 20 cada vez que subes de nivel."},
 {id:"tambor",num:29,n:"El Tambor",c:"#ff7a3a",tag:"Cadencia",v:"Al ritmo del tambor se dispara sin temor.",d:"Tus armas disparan 18 % más rápido."},
 {id:"musico",num:32,n:"El Músico",c:"#ff4fd8",tag:"Ritmo",v:"Toca la de siempre y el barrio se prende.",d:"Cada 30 s toca 8 s: +35 % de daño y armas 20 % más rápidas."},
 {id:"estrella",num:35,n:"La Estrella",c:"#ffe066",tag:"Crítico",v:"Pide un deseo: que caiga crítico.",d:"+12 % de probabilidad de crítico."},
 {id:"nopal",num:39,n:"El Nopal",c:"#3dbb5a",tag:"Defensa",v:"Al que me pega, se espina.",d:"Cuando te pegan, los bugs cercanos reciben el triple del daño."},
 {id:"alacran",num:40,n:"El Alacrán",c:"#d08a2a",tag:"Veneno",v:"Pica tantito y arde un buen rato.",d:"Tus golpes envenenan: 35 % del daño extra durante 2 s."},
 {id:"calavera",num:42,n:"La Calavera",c:"#ff6ad5",tag:"Riesgo",v:"Más botín para el valiente, menos vida pa' presumir.",d:"Las élites siempre sueltan cofre y los bugs sueltan más chips, pero tienes 15 % menos vida máxima."},
 {id:"campana",num:43,n:"La Campana",c:"#e8b84a",tag:"Nivel",v:"Tilín, tilín: cada gema con su dueño.",d:"Cada 40 s suena y todas las gemas del mapa vienen a ti."},
 {id:"sol",num:46,n:"El Sol",c:"#ffb02e",tag:"Área",v:"Sale a mediodía y achicharra a la plaga.",d:"Cada 12 s un rayo de sol quema todo a tu alrededor."},
 {id:"rana",num:54,n:"La Rana",c:"#7ad84a",tag:"Movilidad",v:"Brinca, brinca, que no te alcanzan.",d:"+20 % de velocidad y tu especial carga 40 % más rápido."}];
var BY={};CARDS.forEach(function(c){BY[c.id]=c});L.CARDS=CARDS;L.card=function(id){return BY[id]};

/* ---------------- dibujos (22×26, motor PX) ---------------- */
var DRAW={
 gallo:function(s){var sp=PX.sph,f=PX.flat;
  s.cap(13,15,18,4,1.8,"#1f8a54",f(2));s.cap(14,16,20,8,1.6,"#156a42",f(1));s.cap(12,14,15,3,1.3,"#2fb06e",f(3));s.cap(15,17,20,13,1.4,"#156a42",f(1));
  s.ell(11,16,6.2,5.2,"#ff7a1f",sp(9,14,6.2,5.2));s.ell(12.5,16,3.8,2.8,"#c84a1a",sp(11,15,3.8,2.8));
  s.poly([4.5,8,9.5,8,10,15,5,15],"#ffb02e",sp(6,10,4,5));s.ell(7,8,3,3.2,"#ff8a1f",sp(6,7,3,3.2));
  s.ell(5.8,4.4,1.2,1.4,"#e8343f",sp(5.5,4,1.2,1.4));s.ell(7.6,3.8,1.3,1.6,"#e8343f",sp(7.3,3.4,1.3,1.6));s.ell(9.1,4.6,1.1,1.3,"#e8343f",sp(9,4.3,1.1,1.3));
  s.poly([4.4,7.2,1.6,8.4,4.4,9.4],"#ffd23c",f(3));s.ell(4.6,10.8,1,1.6,"#e8343f",sp(4.3,10.3,1,1.6));s.dot(6,7,"#1b1230");
  s.rect(9,20,1,4,"#ffc23c",f(2));s.rect(13,20,1,4,"#ffc23c",f(2));s.rect(7,23,4,1,"#ffc23c",f(1));s.rect(12,23,4,1,"#ffc23c",f(1))},
 diablito:function(s){var sp=PX.sph,f=PX.flat;
  s.cap(7,20,3,22.5,.7,"#b0283a",f(1));s.poly([1.2,21.2,3.6,21.4,2.4,24.4],"#b0283a",f(1));
  s.rect(16,4,1,3,"#c0c8e0",f(3));s.rect(18,3,1,4,"#c0c8e0",f(3));s.rect(20,4,1,3,"#c0c8e0",f(3));s.rect(16,7,5,1,"#c0c8e0",f(2));s.rect(18,8,1,16,"#9a6038",f(2));
  s.ell(11,17,4.4,4.6,"#e8343f",sp(9.5,15,4.4,4.6));s.cap(14,15,17.6,13.4,1.1,"#e8343f",sp(15,13,3,2));s.cap(8,15,5.5,18,1.1,"#e8343f",sp(6,16,3,3));
  s.rect(8,20,2,4,"#b0283a",f(1));s.rect(12,20,2,4,"#b0283a",f(1));
  s.ell(11,9,4.8,4.4,"#e8343f",sp(9.5,7.5,4.8,4.4));s.poly([7.5,6.5,6,2,9.5,5.2],"#ffd23c",f(3));s.poly([14.5,6.5,15.4,2,12.5,5.2],"#ffd23c",f(3));
  s.rect(8,8,2,2,"#fff6e0",null,{fx:1});s.rect(12,8,2,2,"#fff6e0",null,{fx:1});s.dot(9,9,"#1b1230");s.dot(12,9,"#1b1230");s.dot(8,7,"#7a1028");s.dot(13,7,"#7a1028");
  s.rect(9,11,4,1,"#1b1230",null,{fx:1});s.dot(8,10,"#1b1230");s.dot(13,10,"#1b1230");s.dot(10,11,"#fff6e0");s.dot(12,11,"#fff6e0")},
 dama:function(s){var sp=PX.sph,cy=PX.cyl,f=PX.flat;
  s.poly([11,11,18,23.5,4,23.5],"#5a5cff",cy(11,7,11,24));s.rect(4,23,15,2,"#c8d0ff",f(3));s.ell(11,12,2.6,2.8,"#5a5cff",sp(10,11,2.6,2.8));
  s.cap(13,12,15,15.5,.8,"#f2c59a",sp(14,13,2,3));s.cap(9,12,6,15.5,.9,"#f2c59a",sp(7,13,3,3));s.poly([6,16,2,12,3,18.6],"#e8343f",f(2));s.dots([3,14,4,15],"#ffd23c");
  s.ell(11,6.5,2.4,2.8,"#f2c59a",sp(10,5.5,2.4,2.8));s.ell(11,4.6,2.8,1.9,"#4e3020",sp(10,4,2.8,1.9));s.ell(13.8,3.4,1.5,1.5,"#4e3020",sp(13.4,3,1.5,1.5));
  s.dot(13,2,"#e8343f");s.dot(14,2,"#ff6a7a");s.dot(10,7,"#1b1230");s.dot(12,7,"#1b1230");s.dot(11,9,"#c0283a");s.dots([10,10,11,10,12,10],"#fff6e0")},
 catrin:function(s){var sp=PX.sph,cy=PX.cyl,f=PX.flat;
  s.poly([6.5,14,15.5,14,17,24.5,5,24.5],"#2a2a48",cy(11,6,14,25));s.poly([9.5,14,12.5,14,11.6,21,10.4,21],"#fff6e0",f(3));s.rect(10,14,2,1,"#e8343f",f(2));
  s.cap(15.5,15,17.6,17,1,"#2a2a48",cy(17,2,15,18));s.cap(18.5,16,18.5,24,.55,"#ffd23c",f(3));s.ell(18.5,15.2,1.1,1.1,"#ffd23c",sp(18,14.6,1.1,1.1));
  s.ell(11,10,3,3.2,"#f2c59a",sp(10,9,3,3.2));s.rect(7,1,8,6,"#2a2a48",cy(11,4,1,7));s.rect(5,6,12,2,"#2a2a48",f(1));s.rect(7,5,8,1,"#e8343f",f(2));
  s.poly([8,11.6,11,10.9,14,11.6,13.4,12.6,11,12,8.6,12.6],"#1b1230",null,{fx:1});s.dot(9,9,"#1b1230");s.dot(12,9,"#1b1230");s.dot(13,9,"#c8d0ff")},
 paraguas:function(s){var sp=PX.sph,f=PX.flat;
  s.ell(11,11.5,9.5,8,"#e8343f",sp(9,8,9.5,8),{clip:function(x,y){return y<11.6}});
  s.ell(11,11.5,9.5,8,"#fff6e0",sp(9,8,9.5,8),{on:1,clip:function(x,y){if(y>=11.6)return false;var a=Math.atan2(x-11,11.6-y);return Math.floor((a+Math.PI/2)/(Math.PI/5))%2===1}});
  s.rect(10,2,1,2,"#ffd23c",f(3));s.rect(10,11,1,10,"#9a6038",f(2));s.cap(10.5,21,10.5,23.4,.55,"#9a6038",f(2));s.cap(10.5,23.5,7.5,23.5,.55,"#9a6038",f(1));s.cap(7.5,23.5,7.5,21.6,.55,"#9a6038",f(1));
  s.dots([3,15,3,16,18,14,18,15,15,19,15,20,4,21,4,22,17,22,17,23],"#3a8aff")},
 sirena:function(s){var sp=PX.sph,f=PX.flat;
  s.rect(1,21,20,4,"#3a7bff",f(1),{clip:function(x,y){return y>22.4+Math.sin(x*.9)*.8}});
  s.poly([8,4.5,14,4,15.5,9,15,16,13,13.5,13.4,8,9,8,8.6,13,7,10],"#c8327a",sp(10,5,5,6));
  s.cap(11,15,9,19.5,2.4,"#2cbfa0",sp(9.5,16,3,4));s.cap(9,20,13,22.4,1.7,"#2cbfa0",sp(10,20,3,3));s.poly([13,22.4,18,19.4,17.4,24.4],"#7fe8c8",f(3));
  s.ell(11,11.5,2.6,3.2,"#f2c59a",sp(10,10.5,2.6,3.2));s.dot(10,11,"#ff8fb0");s.dot(12,11,"#ff8fb0");s.cap(9,12,6.5,9,.8,"#f2c59a",sp(7,9,2,3));
  s.ell(11,6,2.4,2.7,"#f2c59a",sp(10,5,2.4,2.7));s.poly([8.5,5,13.5,4.5,13,3,11,2.2,9,3],"#c8327a",sp(10,3,3,2));
  s.dot(10,6,"#1b1230");s.dot(12,6,"#1b1230");s.dot(11,8,"#e8343f")},
 escalera:function(s){var f=PX.flat;for(var y=4;y<=22;y+=4){var t=(y-1)/24;s.cap(6.5-2*t,y,15.5+2*t,y,.55,"#e0a060",f(3))}
  s.cap(6.5,1.5,4.6,24,.8,"#c8743a",f(2));s.cap(15.5,1.5,17.4,24,.8,"#c8743a",f(1))},
 valiente:function(s){var sp=PX.sph,f=PX.flat;
  s.ell(11,25,8.5,5,"#7a3cff",sp(9.5,22,8.5,5),{clip:function(x,y){return y<25}});s.rect(9,17,4,3,"#f2c59a",f(2));
  s.ell(11,11,6,7,"#e8343f",sp(9.5,8.5,6,7));s.poly([5.5,9,10,8,9.6,12.4,6,12],"#fff6e0",f(3));s.poly([16.5,9,12,8,12.4,12.4,16,12],"#fff6e0",f(3));
  s.rect(7,10,2,1,"#1b1230",null,{fx:1});s.rect(13,10,2,1,"#1b1230",null,{fx:1});s.poly([11,3.5,12.8,6.5,11,8.4,9.2,6.5],"#ffd23c",f(3));
  s.ell(11,15,2.2,1.6,"#f2c59a",sp(10.5,14.5,2.2,1.6));s.rect(10,15,2,1,"#8a1a3a",null,{fx:1});s.dots([6,14,16,14,7,16,15,16],"#ffd23c")},
 muerte:function(s){var sp=PX.sph,cy=PX.cyl,f=PX.flat;
  s.poly([5.5,11,16.5,11,18.5,24.5,3.5,24.5],"#3a2a58",cy(11,7,11,25));s.ell(11,8,4.6,4.4,"#ece6ff",sp(10,6.5,4.6,4.4));s.rect(9,11,5,2,"#ece6ff",f(2));
  s.ell(9.2,8.3,1.2,1.3,"#1b1230",null,{fx:1});s.ell(12.8,8.3,1.2,1.3,"#1b1230",null,{fx:1});s.dot(11,10,"#1b1230");s.dots([10,12,12,12],"#4a4468");
  s.cap(18,4,16.4,24,.6,"#9a6038",f(2));s.poly([18.5,3,10,1.4,5,4.4,10.5,3.6,17.5,5.4],"#c8d0e8",f(3));s.cap(14,15,16.6,14.6,.9,"#3a2a58",f(1));s.ell(17,14.5,1,1,"#ece6ff",f(3))},
 luna:function(s){var sp=PX.sph;s.ell(10,13,8.4,8.4,"#ffe680",sp(7,10,8.4,8.4,.35),{clip:function(x,y){var a=x-15,b=y-11;return a*a+b*b>7*7}});
  s.dot(5,11,"#1b1230");s.dot(4,10,"#c0801a");s.dots([5,15,6,16],"#c0801a");s.dots([18,3,3,3,19,19],"#7a6cff");s.dots([17,19,19,19,18,18,18,20],"#b07aff")},
 corazon:function(s){var sp=PX.sph,f=PX.flat,H=sp(6,8,9,9);
  s.cap(2.4,20.6,8,15,.5,"#c8a070",f(2));s.poly([1,19.6,3.2,19.4,3.6,22.6,1.4,22.8],"#e8e2ff",f(3));
  s.ell(7.6,9.5,4.4,4.2,"#e8343f",H);s.ell(14.4,9.5,4.4,4.2,"#e8343f",H);s.poly([3.4,10.5,18.6,10.5,11,20.5],"#e8343f",H);
  s.cap(14,7,18.6,2.6,.5,"#c8a070",f(2));s.poly([20.4,1.2,16.6,2.2,19.2,4.6],"#ffd23c",f(3));s.dots([6,7,7,6],"#ffd0d8")},
 tambor:function(s){var cy=PX.cyl,f=PX.flat,sp=PX.sph;
  s.ell(11,20,7,2.2,"#c0283a",f(1));s.rect(4,10,14,10,"#e8343f",cy(11,7,10,20));s.rect(4,18,14,2,"#ffd23c",cy(11,7,10,20));s.rect(4,11,14,1,"#ffd23c",cy(11,7,10,20));
  for(var i=0;i<6;i++)s.cap(5+i*2.2,(i%2?16.5:12.6),7.2+i*2.2,(i%2?12.6:16.5),.45,"#fff6e0",null,{fx:1});
  s.ell(11,10,7,2.2,"#f4ead0",f(3));s.cap(5,3,10,9,.6,"#9a6038",f(2));s.ell(4.6,2.6,1,1,"#ffd23c",sp(4.3,2.3,1,1));s.cap(17,3,12,9,.6,"#9a6038",f(2));s.ell(17.4,2.6,1,1,"#ffd23c",sp(17.1,2.3,1,1))},
 musico:function(s){var sp=PX.sph,f=PX.flat;
  s.cap(12,12,18.2,3.4,1.1,"#6a3a20",f(2));s.poly([17.2,1.2,20.4,2.2,19.6,5,16.8,3.8],"#4e3020",f(1));
  s.ell(8,18,5.2,5,"#e0903a",sp(6.5,16.5,5.2,5));s.ell(11.4,12.6,3.6,3.6,"#e0903a",sp(10,11.5,3.6,3.6));s.ell(9.7,15.3,1.5,1.5,"#1b1230",null,{fx:1});
  s.cap(6,20.6,8.6,20,.5,"#4e3020",f(1));s.cap(7.6,20,17.6,4,.3,"#fff6e0",null,{fx:1});
  s.rect(3,3,1,5,"#1b1230",null,{fx:1});s.rect(3,3,3,1,"#1b1230",null,{fx:1});s.rect(5,3,1,4,"#1b1230",null,{fx:1});s.ell(2.6,8,1.1,.9,"#1b1230",null,{fx:1});s.ell(4.6,7,1.1,.9,"#1b1230",null,{fx:1})},
 estrella:function(s){var sp=PX.sph,p=[],k;for(k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,r=k%2?4.2:9.6;p.push(11+Math.cos(a)*r,13+Math.sin(a)*r)}s.poly(p,"#ffd23c",sp(9,10,9,9));
  s.dots([3,4,4,3,2,3,3,2,19,21,3,21],"#e8b84a")},
 nopal:function(s){var sp=PX.sph,f=PX.flat;
  s.poly([6,21.5,16,21.5,15,24.6,7,24.6],"#c8743a",f(2));s.ell(11,16,5,6,"#3dbb5a",sp(9.5,14,5,6));s.ell(6,9,3.4,4.4,"#3dbb5a",sp(5,8,3.4,4.4));s.ell(16,8.4,3.2,4.2,"#3dbb5a",sp(15,7.4,3.2,4.2));
  s.dots([9,13,13,15,10,18,12,20,5,8,7,11,15,7,17,10],"#fff6e0");s.ell(5.6,3.6,1.3,1.5,"#e8343f",sp(5.3,3.2,1.3,1.5));s.ell(16.6,3,1.3,1.5,"#ff4f8a",sp(16.3,2.6,1.3,1.5))},
 alacran:function(s){var sp=PX.sph,f=PX.flat,C="#d08a2a";
  for(var i=0;i<3;i++){s.cap(8.5,13+i*2.2,4.4,12+i*3,.5,C,f(1));s.cap(13.5,13+i*2.2,17.6,12+i*3,.5,C,f(1))}
  s.cap(9,10,5.5,6.5,.9,C,f(2));s.cap(13,10,16.5,6.5,.9,C,f(2));s.ell(4.6,5,1.8,1.5,C,sp(4,4.4,1.8,1.5));s.ell(17.4,5,1.8,1.5,C,sp(17,4.4,1.8,1.5));s.del(4,3);s.del(17,3);
  [[11,20.4,1.6],[12.6,22.4,1.5],[14.8,22.8,1.4],[16.6,21.2,1.3],[17.2,18.8,1.2]].forEach(function(q){s.ell(q[0],q[1],q[2],q[2],C,sp(q[0]-.5,q[1]-.5,q[2],q[2]))});
  s.poly([16.6,17.8,18.6,15.6,18.4,18.2],"#7a3a10",f(1));s.ell(11,15,3.4,4.6,C,sp(10,13.5,3.4,4.6));s.ell(11,10,2.8,2.2,C,sp(10,9.4,2.8,2.2));s.dots([10,9,12,9],"#1b1230")},
 calavera:function(s){var sp=PX.sph;
  s.ell(11,10,7.2,7,"#fff6e0",sp(9.5,8,7.2,7));s.ell(11,17,4.6,3.6,"#fff6e0",sp(10,16,4.6,3.6));
  s.ell(8,10.4,2.2,2.2,"#ff4fd8",sp(7.4,9.8,2.2,2.2));s.ell(14,10.4,2.2,2.2,"#2cf5ff",sp(13.4,9.8,2.2,2.2));s.ell(8,10.4,1,1,"#1b1230",null,{fx:1});s.ell(14,10.4,1,1,"#1b1230",null,{fx:1});
  s.poly([10,13.4,12,13.4,11,15],"#1b1230",null,{fx:1});s.rect(8,17,7,1,"#1b1230",null,{fx:1});s.dots([9,18,11,18,13,18,9,16,11,16,13,16],"#1b1230");
  s.ell(11,5,1.4,1.4,"#ffd23c",sp(10.6,4.6,1.4,1.4));s.dots([9,5,13,5,11,3],"#ff8a1f");s.dots([5,14,17,14,6,15,16,15],"#3dbb5a");s.dots([4,8,18,8],"#ff8a1f")},
 campana:function(s){var cy=PX.cyl,f=PX.flat;
  s.cap(9.5,3,12.5,3,1,"#c0801a",f(2));s.poly([11,3.4,15,5.6,16,13,19,19.4,3,19.4,6,13,7,5.6],"#e8b84a",cy(11,8,3,20));s.rect(3,19,16,2,"#c0801a",f(1));
  s.ell(11,22.4,1.7,1.7,"#9a6038",PX.sph(10.6,22,1.7,1.7));s.dots([1,8,1,10,2,12,20,8,20,10,19,12],"#c0801a")},
 sol:function(s){var sp=PX.sph,f=PX.flat;
  for(var k=0;k<12;k++){var a=k*Math.PI/6,c=Math.cos(a),si=Math.sin(a),r1=6.4,r2=k%2?8.6:9.8,w=1.5;s.poly([11+c*r2,13+si*r2,11+c*r1-si*w,13+si*r1+c*w,11+c*r1+si*w,13+si*r1-c*w],"#ff8a1f",f(k%2?2:3))}
  s.ell(11,13,6.2,6.2,"#ffd23c",sp(9.5,11.5,6.2,6.2));s.dots([9,12,13,12],"#1b1230");s.dots([9,15,10,16,11,16,12,16,13,15],"#c0601a");s.dots([8,14,14,14],"#ff8a5a")},
 rana:function(s){var sp=PX.sph,f=PX.flat,G="#4ac24a";
  s.ell(11,23.4,9,1.8,"#1f8a54",f(1));s.ell(4.6,21,2.8,1.6,G,sp(4,20.5,2.8,1.6));s.ell(17.4,21,2.8,1.6,G,sp(17,20.5,2.8,1.6));
  s.ell(11,17,6.6,5.4,G,sp(9.5,15,6.6,5.4));s.ell(11,19,3.8,3,"#d8f0a0",sp(10.5,18.5,3.8,3));s.ell(11,12,5.6,4,G,sp(9.5,10.5,5.6,4));
  s.ell(7.4,8.6,2.2,2.2,G,sp(6.8,8,2.2,2.2));s.ell(14.6,8.6,2.2,2.2,G,sp(14,8,2.2,2.2));s.ell(7.4,8.6,1.2,1.2,"#fff6e0",null,{fx:1});s.ell(14.6,8.6,1.2,1.2,"#fff6e0",null,{fx:1});
  s.dot(7,9,"#1b1230");s.dot(14,9,"#1b1230");s.rect(8,13,6,1,"#1f6e44",null,{fx:1});s.dot(7,12,"#1f6e44");s.dot(14,12,"#1f6e44");s.ell(8,22,1.6,1,G,f(3));s.ell(14,22,1.6,1,G,f(3))}};

/* ---------------- render de cartas (30×42 nativo) ---------------- */
var CW=30,CHh=42,PIC={},CV={},BK=null;
var FONT={"0":"111101101101111","1":"010110010010111","2":"111001111100111","3":"111001111001111","4":"101101111001001","5":"111100111001111","6":"111100111101111","7":"111001010010010","8":"111101111101111","9":"111101111001111"};
function digits(g,str,x,y,col){g.fillStyle=col;for(var i=0;i<str.length;i++){var m=FONT[str[i]];if(!m)continue;for(var k=0;k<15;k++)if(m[k]==="1")g.fillRect(x+i*4+k%3,y+Math.floor(k/3),1,1)}}
function cnv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d");g.imageSmoothingEnabled=false;return c}
function pic(id){if(PIC[id])return PIC[id];var s=new PX.S(22,26);try{DRAW[id](s)}catch(e){}return PIC[id]=s.render({rim:null})}
function shell(g,col,bg){g.fillStyle="#1b1230";g.fillRect(0,0,CW,CHh);g.fillStyle=bg;g.fillRect(1,1,CW-2,CHh-2);g.fillStyle=col;g.fillRect(2,2,CW-4,1);g.fillRect(2,CHh-3,CW-4,1);g.fillRect(2,2,1,CHh-4);g.fillRect(CW-3,2,1,CHh-4);
 g.clearRect(0,0,1,1);g.clearRect(CW-1,0,1,1);g.clearRect(0,CHh-1,1,1);g.clearRect(CW-1,CHh-1,1,1)}
function face(id){if(CV[id])return CV[id];var D=BY[id],c=cnv(CW,CHh),g=c.getContext("2d");shell(g,D.c,"#f4ead0");
 g.fillStyle="#e8dcbc";g.fillRect(3,30,CW-6,6);g.fillStyle="#f4ead0";for(var x=3;x<CW-3;x+=2)g.fillRect(x,30,1,1);
 digits(g,String(D.num),4,4,"#1b1230");g.drawImage(pic(id),4,8);g.fillStyle=D.c;g.fillRect(4,36,CW-8,2);g.fillStyle="#1b1230";g.fillRect(CW/2-1,36,2,2);return CV[id]=c}
function back(){if(BK)return BK;var c=cnv(CW,CHh),g=c.getContext("2d");shell(g,"#ff4fd8","#2a1850");
 for(var y=4;y<CHh-4;y++)for(var x=4;x<CW-4;x++){var a=(x+y)%6,b=(x-y+60)%6;if(a===0||b===0){g.fillStyle="#3e2470";g.fillRect(x,y,1,1)}}
 var cx=CW/2,cy=CHh/2;for(var r=0;r<7;r++){g.fillStyle=r<2?"#ffe066":r<5?"#ff4fd8":"#2cf5ff";var w=7-r;g.fillRect(cx-w,cy-r,w*2,1);g.fillRect(cx-w,cy+r,w*2,1)}
 g.fillStyle="#1b1230";g.fillRect(cx-1,cy-2,2,5);return BK=c}
/* volteo con cuadros nativos (columnas muestreadas, sin estirar) */
function squeeze(dst,src,w){var g=dst.getContext("2d");g.clearRect(0,0,CW,CHh);if(w<=0)return;var x0=Math.round((CW-w)/2);for(var i=0;i<w;i++){var sx=Math.min(CW-1,Math.floor((i+.5)*CW/w));g.drawImage(src,sx,0,1,CHh,x0+i,0,1,CHh)}}
function mini(id,marked){var D=BY[id],c=cnv(11,15),g=c.getContext("2d");g.fillStyle="#1b1230";g.fillRect(0,0,11,15);g.fillStyle="#f4ead0";g.fillRect(1,1,9,13);g.fillStyle=D.c;g.fillRect(1,1,9,3);g.fillRect(1,12,9,2);
 var p=pic(id),pg=p.getContext("2d"),dat=pg.getImageData(0,0,22,26).data;for(var y=0;y<8;y++)for(var x=0;x<7;x++){var sx=Math.floor((x+.5)*22/7),sy=Math.floor((y+.5)*26/8),k=(sy*22+sx)*4;if(dat[k+3]>0){g.fillStyle="rgb("+dat[k]+","+dat[k+1]+","+dat[k+2]+")";g.fillRect(2+x,4+y,1,1)}}
 if(marked){g.fillStyle="#6a3a20";g.fillRect(4,6,3,3);g.fillStyle="#9a6038";g.fillRect(4,6,2,1)}return c}
L.face=face;L.back=back;L.mini=mini;
function bean(g,x,y){var B=["..kkk..",".knnnk.","knqnnnk","knnnnNk",".kNNNk.","..kkk.."],C={k:"#1b1230",n:"#9a6038",N:"#6a3a20",q:"#e0b080"};for(var j=0;j<B.length;j++)for(var i=0;i<7;i++){var ch=B[j][i];if(C[ch]){g.fillStyle=C[ch];g.fillRect(x+i,y+j,1,1)}}}
function cardEl(id,k,cls,marked){var c=cnv(CW,CHh);c.className="lotcv "+(cls||"");c.style.width=CW*k+"px";c.style.height=CHh*k+"px";var g=c.getContext("2d");g.drawImage(id?face(id):back(),0,0);if(marked)bean(g,11,18);return c}
L.cardEl=cardEl;

/* ---------------- tu tabla (se guarda) ---------------- */
var PAT={f0:[0,1,2,3],f1:[4,5,6,7],f2:[8,9,10,11],f3:[12,13,14,15],c0:[0,4,8,12],c1:[1,5,9,13],c2:[2,6,10,14],c3:[3,7,11,15],d0:[0,5,10,15],d1:[3,6,9,12],es:[0,3,12,15],ce:[5,6,9,10]};
var PATN={f0:"Primera fila",f1:"Segunda fila",f2:"Tercera fila",f3:"Cuarta fila",c0:"Primera columna",c1:"Segunda columna",c2:"Tercera columna",c3:"Cuarta columna",d0:"Diagonal",d1:"Contradiagonal",es:"Cuatro esquinas",ce:"Centro"};
var PAY=250,FULL=1500;
function newTab(){var ids=CARDS.map(function(c){return c.id}).sort(function(){return Math.random()-.5}).slice(0,16);return ids}
function S(){var s=N.S.lot;if(!s||!s.tab||s.tab.length!==16){s=N.S.lot={tab:newTab(),mk:{},ln:{},ll:0,seen:{},n:0}}if(!s.seen)s.seen={};return s}
L.S=S;L.PAT=PAT;L.PATN=PATN;
function mark(id){var s=S(),out=[];s.seen[id]=(s.seen[id]||0)+1;s.n=(s.n||0)+1;var i=s.tab.indexOf(id);if(i<0||s.mk[id])return out;s.mk[id]=1;
 for(var k in PAT){if(s.ln[k])continue;if(PAT[k].every(function(j){return s.mk[s.tab[j]]})){s.ln[k]=1;out.push(k);N.S.chips+=PAY;N.S.earned=(N.S.earned||0)+PAY}}
 if(out.length)N.unlock("loteria");
 var full=s.tab.every(function(t){return s.mk[t]});if(full){s.ll=(s.ll||0)+1;N.S.chips+=FULL;N.S.earned=(N.S.earned||0)+FULL;N.unlock("llenas");out.push("LLENAS");s.tab=newTab();s.mk={};s.ln={}}
 if(Object.keys(s.seen).length>=CARDS.length)N.unlock("baraja");
 try{N.save()}catch(e){}return out}
N.ACH.push(["loteria","¡Lotería!","Completa una línea de tu tabla de Lotería.",300],["llenas","¡Llenas!","Llena toda tu tabla de Lotería.",1000],["baraja","La baraja completa","Elige las 20 cartas de la Lotería al menos una vez.",500]);

/* ---------------- efectos en la partida ---------------- */
function buff(id,def){if(N.CITY&&N.CITY.buff)N.CITY.buff(id,def)}
function RS(){var R=N.R;if(!R.lot)R.lot={has:[],n:0,pend:0,t1:35,xp:1,crit:0,amt:0,hp:R.P.hp,lv:R.P.lv,gal:16,sir:20,sol:12,cam:40,mus:30,umb:0,infN:180,miniSeen:0};return R.lot}
function has(id){var R=N.R;return !!(R&&R.lot&&R.lot.has.indexOf(id)>=0)}
L.has=has;
function near(x,y,r,fn){var R=N.R;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.under||e.ally>0)continue;var dx=e.x-x,dy=e.y-y;if(dx*dx+dy*dy<r*r)fn(e,Math.sqrt(dx*dx+dy*dy)||1,dx,dy)}}
function hit(e,v,kx,ky,col){var R=N.R,cw=R.cw;R.cw="loteria";try{N.G.hitE(e,v,kx,ky,col)}finally{R.cw=cw}}
L.take=function(id,silent){var R=N.R,P=R.P,s=RS(),D=BY[id];if(!D||s.has.indexOf(id)>=0)return;s.has.push(id);s.n++;
 if(id==="diablito")buff("lot_diablito",{n:D.n,c:D.c,t:1e9,m:{dmg:1.4}});
 if(id==="dama")buff("lot_dama",{n:D.n,c:D.c,t:1e9,m:{reg:.6}});
 if(id==="catrin")buff("lot_catrin",{n:D.n,c:D.c,t:1e9,m:{chips:1.6}});
 if(id==="sirena")buff("lot_sirena",{n:D.n,c:D.c,t:1e9,m:{mag:1.6}});
 if(id==="escalera")s.xp=1.25;
 if(id==="valiente"){s.amt=1;buff("lot_valiente",{n:D.n,c:D.c,t:1e9,m:{cd:1.1}})}
 if(id==="luna")buff("lot_luna",{n:D.n,c:D.c,t:1e9,m:{area:1.25}});
 if(id==="corazon"){P.max+=50;P.hp+=50}
 if(id==="tambor")buff("lot_tambor",{n:D.n,c:D.c,t:1e9,m:{cd:.82}});
 if(id==="estrella")s.crit=.12;
 if(id==="calavera"){P.max=Math.round(P.max*.85);P.hp=Math.min(P.hp,P.max)}
 if(id==="rana")buff("lot_rana",{n:D.n,c:D.c,t:1e9,m:{spd:1.2}});
 if(id==="paraguas")s.umb=.1;
 s.hp=P.hp;if(silent)return;var out=mark(id);if(N.SEC&&N.SEC.ev)try{N.SEC.ev("loteria")}catch(e){}
 if(out.length)setTimeout(function(){shout(out)},700)};
function shout(out){var s=S(),llenas=out.indexOf("LLENAS")>=0,lines=out.filter(function(k){return k!=="LLENAS"});SFX.play("logro");
 var t=llenas?"¡Llenas!":"¡Lotería!",d=llenas?"Llenaste tu tabla: +"+FULL.toLocaleString("es-MX")+" chips y tabla nueva":lines.map(function(k){return PATN[k]}).join(" · ")+" · +"+(lines.length*PAY)+" chips";
 var OV=document.getElementById("ov");if(OV){var e=document.createElement("div");e.className="lotPop"+(llenas?" full":"");e.innerHTML="<b>"+t+"</b><span>"+d+"</span>";OV.appendChild(e);setTimeout(function(){e.remove()},2600)}
 if(N.R&&N.R.P)N.G.burst(N.R.P.x,N.R.P.y-16,"#ffd23c",24)}
var poison=false;
var oFH=N.fusHit;N.fusHit=function(e,d){if(oFH)oFH.apply(this,arguments);var R=N.R;if(poison||!R||!R.lot||e.dead||!has("alacran"))return;if(R.cw==="loteria")return;var p=d*.35;e.psn=(e.psn||0)+p;e.psT=2}
var oKill=N.SEC.kill;N.SEC.kill=function(e){var r=oKill.apply(this,arguments),R=N.R;if(!R||!R.lot||!R.lot.has.length)return r;var G=N.G;
 if(has("muerte")&&!e.boss&&!e.mini&&Math.random()<.12&&R.lot.mb<6){R.lot.mb=(R.lot.mb||0)+1;var x=e.x,y=e.y;G.burst(x,y-6,"#c8c0f0",10);G.ring(x,y-4,26,"#c8c0f0",.25);SFX.play("explosion",{gap:.12});near(x,y,26,function(q){if(q!==e)hit(q,18,(q.x-x)*4,(q.y-y)*4,"#c8c0f0")})}
 if(has("catrin")&&e.elite)for(var k=0;k<10;k++)G.drop("chip",e.x+rnd(-10,10),e.y+rnd(-8,8),1);
 if(has("calavera")){if(e.elite)G.drop("chest",e.x,e.y);else if(!e.boss&&!e.mini&&Math.random()<.07)G.drop("chip",e.x,e.y,1)}
 return r};
var oCol=N.SEC.collect;N.SEC.collect=function(gm){var R=N.R;if(R&&R.lot&&gm&&gm.k==="chest"&&has("dama")){R.P.hp=Math.min(R.P.max,R.P.hp+25)}return oCol.apply(this,arguments)};
function pulse(x,y,r,col){var R=N.R;R.FX=R.FX||[];for(var i=0;i<26;i++){var a=i/26*TAU;R.FX.push({x:x+Math.cos(a)*6,y:y-8+Math.sin(a)*4,vx:Math.cos(a)*r*2.2,vy:Math.sin(a)*r*1.6,t:.35,T:.35,c:col,g:0,sz:2})}N.G.ring(x,y-6,r,col,.3)}
L.tick=function(dt){var R=N.R;if(!R||!R.P||!R.lot||R.paused||R.choosing||R.won||R.over)return;var s=R.lot,P=R.P,G=N.G;
 if(s.mb)s.mb=Math.max(0,s.mb-dt*8);
 /* golpes recibidos: diablito y nopal */
 if(P.hp<s.hp-.01){var drop=s.hp-P.hp;if(has("diablito"))P.hp=Math.max(0,P.hp-drop*.25);
  if(has("nopal")){var x=P.x,y=P.y;G.burst(x,y-12,"#3dbb5a",10);near(x,y,46,function(e){hit(e,Math.max(14,drop*3),(e.x-x)*6,(e.y-y)*6,"#3dbb5a")})}}
 if(P.lv>s.lv){if(has("corazon"))P.hp=Math.min(P.max,P.hp+20*(P.lv-s.lv));s.lv=P.lv}
 /* veneno */
 if(has("alacran")){poison=true;try{for(var i=0;i<R.E.length;i++){var e=R.E[i];if(!(e.psT>0)||e.dead)continue;e.psT-=dt;var tk=(e.psn||0)*dt/2;if(tk>0){e.hp-=tk;e.psAcc=(e.psAcc||0)+tk;if(e.psAcc>=4){R.TX&&R.TX.length<60&&R.TX.push({x:e.x+rnd(-4,4),y:e.y-(e.h||14)-4,v:Math.round(e.psAcc),t:.5,c:"#9be36b"});e.psAcc=0}if(e.hp<=0){if(e.boss)e.hp=1;else{e.hp=0;G.kill(e)}}}if(e.psT<=0)e.psn=0}}finally{poison=false}}
 /* paraguas */
 if(has("paraguas")&&!P.shield){s.umb-=dt;if(s.umb<=0){P.shield=1;s.umb=12;G.spark(P.x,P.y-26,"#2cf5ff",6)}}
 /* gallo */
 if(has("gallo")){s.gal-=dt;if(s.gal<=0){s.gal=16;var gx=P.x,gy=P.y;pulse(gx,gy,70,"#ff8a1f");SFX.play("silbato",{gap:.3});G.shake(2);R.TX&&R.TX.push({x:gx,y:gy-34,v:"¡QUIQUIRIQUÍ!",t:.9,c:"#ffd23c"});
  near(gx,gy,72,function(e,d,dx,dy){e.stun=Math.max(e.stun||0,e.boss||e.mini?.15:.9);hit(e,22,dx/d*90,dy/d*90,"#ff8a1f")})}}
 /* sirena */
 if(has("sirena")){s.sir-=dt;if(s.sir<=0){s.sir=20;var c=R.cam;SFX.play("curar",{gap:.3});R.TX&&R.TX.push({x:P.x,y:P.y-34,v:"♪ ♫ ♪",t:1,c:"#5fe1d0"});R.E.forEach(function(e){if(e.dead||e.boss)return;if(c&&(e.x<c.x||e.x>c.x+N.LW||e.y<c.y||e.y>c.y+N.LH))return;e.stun=Math.max(e.stun||0,e.mini?.5:2);e.kx=e.ky=0;if(Math.random()<.25)G.spark(e.x,e.y-(e.h||14)-2,"#ff8fc0",2)})}}
 /* sol */
 if(has("sol")){s.sol-=dt;if(s.sol<=0){s.sol=12;var sx=P.x,sy=P.y;R.lot.solFx=.5;G.shake(3);SFX.play("explosion",{gap:.2});pulse(sx,sy,90,"#ffb02e");near(sx,sy,92,function(e,d,dx,dy){hit(e,40,dx/d*30,dy/d*30,"#ffb02e")})}}
 if(R.lot.solFx>0)R.lot.solFx-=dt;
 /* campana */
 if(has("campana")){s.cam-=dt;if(s.cam<=0){s.cam=40;SFX.play("logro",{gap:.3});R.TX&&R.TX.push({x:P.x,y:P.y-34,v:"¡TILÍN, TILÍN!",t:1,c:"#e8b84a"});(R.G||[]).forEach(function(q){if(q.k==="gem")q.fly=1})}}
 /* músico */
 if(has("musico")){s.mus-=dt;if(s.mus<=0){s.mus=30;buff("lot_musico",{n:"El Músico toca",c:"#ff4fd8",t:8,m:{dmg:1.35,cd:.8}});R.TX&&R.TX.push({x:P.x,y:P.y-34,v:"♪ ¡ÁNDALE! ♪",t:1,c:"#ff4fd8"})}}
 /* luna: de noche pega más */
 if(has("luna")){var night=R.ev&&(R.ev.k==="apagon"||R.ev.k==="eclipse");var on=(R.bfL||[]).some(function(b){return b.id==="lot_luna_n"});if(night&&!on)buff("lot_luna_n",{n:"Luna llena",c:"#b07aff",t:6,m:{dmg:1.4}});else if(night&&on)(R.bfL||[]).forEach(function(b){if(b.id==="lot_luna_n")b.t=Math.max(b.t,1.5)})}
 /* rana: especial más rápido */
 if(has("rana")&&P.spc>0)P.spc=Math.max(0,P.spc-dt*.67);
 s.hp=P.hp;
 /* cuándo canta el gritón */
 var spec=R.S&&(R.S.id==="badbuncio"||R.S.id==="mia"||R.S.id==="saul");
 if(!s.pend){if(spec){if(s.n===0&&R.t>=6)s.pend=1}
  else if(R.inf){if(R.inf.t>=s.infN){s.infN+=180;s.pend=1}}
  else if(s.n===0&&R.t>=s.t1&&((R.P.lv||1)>=3||R.t>=95))s.pend=1;
  else if(s.n===1&&!R.boss&&(s.miniSeen&&R.t>=s.miniSeen+1.5||R.t>=380))s.pend=1}
 if(s.pend&&R.noLot)s.pend=0;if(s.pend&&free(R)){s.pend=0;offer()}};
function free(R){if(R.paused||R.choosing||R.boss||R.cine||R.won||R.over||(R.stop>0))return false;var OV=document.getElementById("ov");if(OV&&OV.querySelector(".lvl,.antx,.chestov,.lotx,.bossin,.res"))return false;return true}
var oMD=N.BOSS&&N.BOSS.miniDown;if(oMD)N.BOSS.miniDown=function(e){var r=oMD.apply(this,arguments),R=N.R;if(R&&R.lot&&!R.lot.miniSeen&&R.t>90)R.lot.miniSeen=R.t;return r};

/* ---------------- recomendación de la IA ---------------- */
function score(id){var R=N.R,P=R.P,hp=P.hp/P.max,t=R.t,w=P.w.length,v={gallo:5,diablito:hp>.6?6:2,dama:hp<.5?8:4,catrin:3,paraguas:hp<.5?7:4.5,sirena:5,escalera:t<200?6.5:3,valiente:7,muerte:6,luna:5.5,corazon:hp<.5?7.5:4.5,tambor:6.5,musico:5.5,estrella:5.5,nopal:4.5,alacran:6,calavera:hp>.7?4:2,campana:t<240?5.5:3.5,sol:6,rana:4.5}[id]||4;
 if(id==="valiente"&&w>=4)v+=1;if(id==="estrella"&&P.id==="pomeo")v+=1;if(id==="rana"&&(P.id==="turbo"||P.id==="nova"))v+=1;return v}
function why(id){var R=N.R,P=R.P,hp=P.hp/P.max;if((id==="dama"||id==="corazon"||id==="paraguas")&&hp<.5)return"Andas bajo de vida";if(id==="escalera"&&R.t<200)return"Temprano rinde más";if(id==="valiente")return"Más proyectiles en todo";if(id==="tambor")return"Todas tus armas ganan";if(id==="diablito")return"Tienes vida para arriesgar";return"La mejor para tu build ahora"}

/* ---------------- el gritón canta: elige 1 de 3 ---------------- */
var OPEN=["¡Se va y se corre!","¡Ahí va la buena!","¡Corre y se va corriendo!","¡Pónganle frijolito!"];
function draw3(){var R=N.R,s=RS(),tb=S(),pool=CARDS.filter(function(c){return s.has.indexOf(c.id)<0});var out=[];
 var nC=(R&&R.tk&&R.tk.lot4)?4:3;while(out.length<nC&&pool.length){var tot=0,ws=pool.map(function(c){var w=tb.tab.indexOf(c.id)>=0&&!tb.mk[c.id]?1.5:1;tot+=w;return w}),r=Math.random()*tot,i=0;for(;i<pool.length;i++){r-=ws[i];if(r<=0)break}i=Math.min(i,pool.length-1);out.push(pool[i].id);pool.splice(i,1)}return out}
function offer(){var R=N.R,OV=document.getElementById("ov");if(!OV||!R)return;var ids=draw3();if(!ids.length)return;ids.sort(function(a,b){return score(b)-score(a)});if(L.auto){L.take(ids.slice().sort(function(a,b){return score(b)-score(a)})[0]);return}R.paused=true;SFX.duck(true);SFX.play("cofre");
 var tb=S(),best=ids.slice().sort(function(a,b){return score(b)-score(a)})[0],aiOn=!(N.S.opt&&N.S.opt.aiRec===false);
 var d=document.createElement("div");d.className="res lotx";var hd=document.createElement("div");hd.className="lothd";hd.innerHTML="<h2>¡Lotería!</h2><p class='grito'>"+OPEN[Math.floor(Math.random()*OPEN.length)]+"</p><p class='sub'>El gritón canta sus cartas. Quédate con una: cambia las reglas de esta partida.</p>";d.appendChild(hd);
 var row=document.createElement("div");row.className="lotr n"+ids.length;d.appendChild(row);var ready=false,btns=[];
 function choose(id){if(!ready||!d.isConnected)return;d.remove();R.paused=false;SFX.duck(false);SFX.play("elegir");L.take(id);var D=BY[id];N.banner(D.n,D.d)}
 ids.forEach(function(id,i){var D=BY[id],b=document.createElement("button");b.type="button";b.className="nav lotc";b.style.setProperty("--c",D.c);b.disabled=true;
  var cv=cardEl(null,3,"");b.appendChild(cv);var tx=document.createElement("div");tx.className="lott";var onT=tb.tab.indexOf(id)>=0&&!tb.mk[id];
  tx.innerHTML="<b>"+D.n+"</b><em>«"+D.v+"»</em><span>"+D.d+"</span><i class='lottag'>"+D.tag+"</i>"+(onT?"<i class='lotfal'>Falta en tu tabla</i>":"")+(aiOn&&id===best?"<i class='aiRec'>★ Recomendada</i>":"");b.appendChild(tx);
  var kh=document.createElement("small");kh.textContent=String(i+1);b.appendChild(kh);b.onclick=function(){choose(id)};row.appendChild(b);btns.push(b);
  var t0=250+i*300;[0,1,2,3,4,5,6,7,8,9].forEach(function(f){setTimeout(function(){if(!d.isConnected)return;var W=[24,16,8,2,0,2,8,16,24,30][f];squeeze(cv,f<4?back():face(id),W);if(f===4){SFX.play("woosh",{gap:.05});}if(f===9){cv.getContext("2d").drawImage(face(id),0,0);b.classList.add("on");SFX.play("boton",{pitch:1+i*.12});var g=hd.querySelector(".grito");if(g)g.textContent=D.n+": "+D.v}},t0+f*34)})});
 setTimeout(function(){if(!d.isConnected)return;ready=true;btns.forEach(function(b){b.disabled=false});var f=d.querySelector(".lotc");if(f)f.focus({preventScroll:true})},250+ids.length*300+340+150);
 OV.appendChild(d);d._pick=function(i){if(ids[i])choose(ids[i])}}
L.offer=function(){var R=N.R;if(R){RS();offer()}};
var oKey=N.onKey;N.onKey=function(k,e){var OV=document.getElementById("ov"),m=OV&&OV.querySelector(".lotx");if(m){if(k==="1"||k==="2"||k==="3"||k==="4"){m._pick(+k-1);return}if(k==="escape")return;
 if(k==="arrowleft"||k==="arrowright"||k==="a"||k==="d"||k==="arrowup"||k==="arrowdown"||k==="w"||k==="s"){var bs=[].slice.call(m.querySelectorAll(".lotc")),i=bs.indexOf(document.activeElement),dir=(k==="arrowleft"||k==="a"||k==="arrowup"||k==="w")?-1:1;if(bs.length)bs[(i+dir+bs.length)%bs.length].focus();return}
 if(k==="enter"||k===" "){if(document.activeElement&&document.activeElement.classList.contains("lotc"))document.activeElement.click();return}}return oKey.apply(this,arguments)};

/* ---------------- HUD: tus cartas de esta partida ---------------- */
var hudEl=null,hudK="";function hud(){var R=N.R,H=document.getElementById("hud");if(!H||!R||!R.lot)return;if(!hudEl||!hudEl.isConnected){hudEl=document.createElement("div");hudEl.className="lotH";H.appendChild(hudEl);hudK=""}
 var k=R.lot.has.join(",");if(k===hudK)return;hudK=k;hudEl.innerHTML="";R.lot.has.forEach(function(id){var c=mini(id,false);c.title=BY[id].n;hudEl.appendChild(c)})}
/* destello del sol */
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);var R=N.R;if(!tp||!R||!R.lot)return;var P=R.P;
 if(R.lot.solFx>0){var k=R.lot.solFx/.5,x=Math.round(P.x),y=Math.round(P.y),cy=R.cam?R.cam.y:y-200;g.save();g.globalCompositeOperation="lighter";g.globalAlpha=.35*k;g.fillStyle="#ffb02e";g.fillRect(x-3,cy,7,y-cy);g.globalAlpha=.18*k;g.fillRect(x-9,cy,19,y-cy);g.restore();g.globalAlpha=1}
 if(has("paraguas")&&P.shield){var px=Math.round(P.x),py=Math.round(P.y)-34;g.fillStyle="#2cf5ff";for(var i=-5;i<=5;i++){var hh=Math.round(Math.sqrt(Math.max(0,25-i*i))*.55);g.fillRect(px+i,py-hh,1,1)}g.fillStyle="#fff6e0";g.fillRect(px,py-3,1,1);g.fillStyle="#9a6038";g.fillRect(px,py-2,1,4)}};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(R&&N.scr==="game"&&R.P&&!(R.stop>0)){if(!R.lot)RS();L.tick(dt);hud()}};

/* ---------------- pantalla: Lotería (tu tabla y la baraja) ---------------- */
var U=N.UI,h=U.h,btn=U.btn,bk=U.back,SCR=U.SCR;
SCR.loteria=function(u){var s=S(),w=h("div","lotS");u.appendChild(w);w.appendChild(h("h1",null,"Lotería"));
 w.appendChild(h("p","sub","En cada partida el gritón canta cartas que cambian las reglas. Cada carta que eliges pone un frijolito en tu tabla. Completa figuras para gritar ¡Lotería!"));
 var top=h("div","lotTop");w.appendChild(top);var tab=h("div","lotTab");top.appendChild(tab);
 s.tab.forEach(function(id){var D=BY[id],cell=h("div","lotCell"+(s.mk[id]?" mk":""));cell.appendChild(cardEl(id,2,"",!!s.mk[id]));cell.appendChild(h("small",null,D.n));tab.appendChild(cell)});
 var side=h("div","lotSide");top.appendChild(side);var done=Object.keys(s.ln).length,mk=Object.keys(s.mk).length;
 side.appendChild(h("div","lotSt","<span><b>"+mk+"</b>/16 frijolitos</span><span><b>"+done+"</b>/12 figuras</span><span><b>"+(s.ll||0)+"</b> tablas llenas</span>"));
 var pl=h("div","lotPat");side.appendChild(pl);Object.keys(PAT).forEach(function(k){var got=s.ln[k],cnt=PAT[k].filter(function(j){return s.mk[s.tab[j]]}).length;var e=h("div","lp"+(got?" ok":""));
  var mm=document.createElement("canvas");mm.width=mm.height=9;var g=mm.getContext("2d");g.fillStyle="#1b1230";g.fillRect(0,0,9,9);for(var j=0;j<16;j++){var on=PAT[k].indexOf(j)>=0;g.fillStyle=on?(s.mk[s.tab[j]]?"#ffd23c":"#ff4fd8"):"#3a2a58";g.fillRect(1+(j%4)*2,1+Math.floor(j/4)*2,1,1)}mm.className="lpm";e.appendChild(mm);
  e.appendChild(h("span",null,PATN[k]));e.appendChild(h("b",null,got?"✓ "+PAY:cnt+"/4"));pl.appendChild(e)});
 side.appendChild(h("p","lotNote","Cada figura paga "+PAY+" chips una vez por tabla. Llena la tabla y ganas "+FULL.toLocaleString("es-MX")+" chips y una tabla nueva."));
 w.appendChild(h("h2","lotH2","La baraja · "+Object.keys(s.seen).length+"/"+CARDS.length+" cartas jugadas"));var G=h("div","lotDeck");w.appendChild(G);
 CARDS.forEach(function(D){var e=h("div","lotD"+(s.seen[D.id]?"":" new"));e.style.setProperty("--c",D.c);e.appendChild(cardEl(D.id,2));e.appendChild(h("div","lotDT","<b>"+D.num+" · "+D.n+"</b><em>"+D.tag+(s.seen[D.id]?" · elegida "+s.seen[D.id]+(s.seen[D.id]>1?" veces":" vez"):"")+"</em><p>"+D.d+"</p>"));G.appendChild(e)});
 w.appendChild(bk("menu"))};
})(N);
