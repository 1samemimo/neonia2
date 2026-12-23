/* NEONIA · Jefes amigos 2.0 (Badbuncio, Mia, Saúl): esbirros propios, voz propia y mecánicas únicas
   Reglas de diseño (investigadas): cada ataque avisa entre 0.8 y 1.6 s antes con una forma propia; las fases suben densidad
   y velocidad, cambian la arena y la música; cada jefe tiene una mecánica que puedes voltear a tu favor y una ventana de castigo.
   · BADBUNCIO (ingeniero en energía, caballa de carreras con rehilete): presión de H2. Tanques de hidrógeno que fugan y truenan
     en cadena, Turbinitas y Técnicos que suben la presión; al 100 % casi casi mini explota. «¡Póngase a jalar!» lanza a las
     caballas por carriles. Se queda dormido: pégale (al despertar: «Me dormí»). Truena un tanque junto a él y le duele.
   · MIAWHIKINI (streamer): HYPE del chat, votaciones que sueltan esbirros, garabatos que cobran vida (el trazo se ve antes),
     hora de mimir (nube que te frena), BAN, raids, donaciones que la curan y el botón CLIP que la congela de pena.
   · SAÚL (Mérida): termómetro de calor con cenotes y ola de calor que cambia la sombra de lugar; desde la fase 2 entra a la
     rankeada: sube de rango si te pega y se tiltea si le ganas la barra. Aluxes, iguanas, marquesiteros y habaneritos.
   En estos retos TODOS los enemigos son del jefe: lo genérico se quita o se sustituye (ver «solo gente del jefe»).
   Mundo compartido: los esbirros salen con N.G.spawn (en invitados regresa un "stub" muerto y aquí no truena); los enemigos
   guardan solo campos primitivos, su dibujo depende solo de esos campos y todo se mide con R.t. */
(function(N){"use strict";
if(typeof CH==="undefined"||typeof EN==="undefined"||typeof PX==="undefined"||!N.BOSS||!N.BOSS.A||!N.MAP)return;
var BO=N.BOSS,A=BO.A,D=BO.D,TAU=Math.PI*2,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,OL="#1b1230";
function G(){return N.G}
function rnd(a,b){return a+Math.random()*(b-a)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function cl(v,a,b){return v<a?a:v>b?b:v}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function txt(g,s,x,y,c){if(typeof ST!=="undefined")ST.txt(g,s,Math.round(x),Math.round(y),c)}
function cvs(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
var errN=0;function err(x){if(errN++<4&&typeof console!=="undefined")console.error("jefes_amigos:",x&&x.stack||x)}
function adiff(a,b){return((a-b)%TAU+TAU*1.5)%TAU-Math.PI}
var MY={badbuncio:1,mia:1,saul:1};
var J={R:null,tip:{}},H=[];N.JAMIGOS=J;J.H=H;
function sync(R){if(J.R===R)return;J.R=R;H.length=0;J.red=0;J.hype=0;J.heat=0;J.shT=0;J.clip=null;J.clipCd=18;J.sema=null;J.ovr=0;J.tip={};J.cen=[];J.sph=1;J.coolT=0;J.lp=50;J.rk=1;J.racha=0;J.hp0=0;J.vote=null;J.roca=null;J.tauT=9;J.hurT=0;J.rg=0}
function boss(id){var R=N.R,e=R&&R.boss;return e&&!e.dead&&e.bid===id?e:null}
function count(t){var R=N.R,n=0;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(!q.dead&&q.t===t)n++}return n}
/* esbirro compartido: en invitados N.G.spawn regresa un stub muerto → null */
function mk(t,x,y,o){var g=G();if(!g)return null;var q=g.spawn(t,x,y,o);if(!q||q.dead||q.stub)return null;q.mod=null;q.ver=0;return q}
function ctr(){var R=N.R,a=R.arena;if(a&&a.e&&!a.e.dead&&!a.end)return{x:a.x,y:a.y,r:a.r,ry:a.ry};return{x:R.P.x,y:R.P.y,r:170,ry:119}}
function onA(ang,f){var c=ctr();return[c.x+Math.cos(ang)*c.r*f,c.y+Math.sin(ang)*c.ry*f]}
function talk(e,s){var R=N.R;if(R.say&&!R.say.e.dead&&R.say.t>1.7)return;BO.say(e,s)}
function tip(k,a,b){if(J.tip[k])return;J.tip[k]=1;N.banner(a,b)}
function inA(x,y,f){var c=ctr(),dx=(x-c.x)/(c.r*f),dy=(y-c.y)/(c.ry*f),q=Math.hypot(dx,dy);return q>1?[c.x+dx/q*c.r*f,c.y+dy/q*c.ry*f]:[x,y]}
function pred(t){var P=N.R.P;return N.AI&&N.AI.predict?N.AI.predict(t):[P.x,P.y]}
function hurtP(d,src){var g=G();if(g)g.hurt(d,src)}
function flash(v){var R=N.R;if(N.S.opts.flash)R.flash=Math.max(R.flash||0,v)}

/* =====================================================================================
   ESBIRROS: arte nativo con el motor PX (rampas con tono desplazado y contorno selectivo)
   ===================================================================================== */
var E=EN.E;
E.turbinita={n:"Turbinita",beh:"Aerogenerador con patitas: sube la presión de H2 y sopla ráfagas que empujan.",tipo:"Esbirro",w:22,h:32,
 pal:{tw:"#e2e0ee",bl:"#f4f2ff",lg:"#6a6488",bx:"#34467a",cy:"#2cf5ff"},
 draw:function(s,f,st){var t=st==="tele",cx=11,cy=8;
  s.cap(8,23,4.5,30.5,.9,"lg",cyl(6,1.2,23,31));s.cap(14,23,17.5,30.5,.9,"lg",cyl(16,1.2,23,31));s.cap(11,24,11,31,.9,"lg",cyl(11,1,24,31));
  s.rect(6.5,19,9,6,"bx",cyl(11,4.5,19,25));s.rect(8,21,6,2,"cy",flat(t?4:3),{on:1});
  s.rect(10,8,2.4,12,"tw",cyl(11.2,1.3,8,20));s.ell(11.8,8,2.8,1.9,"tw",sph(11,7.2,3,2.2,.25));s.dot(13,7,f%2?"#ff3d4d":"#8a2a3a");
  var a0=f*TAU/12-Math.PI/2;for(var k=0;k<3;k++){var a=a0+k*TAU/3,ex=cx+Math.cos(a)*8.6,ey=cy+Math.sin(a)*8.6;s.cap(cx,cy,ex,ey,1,"bl",flat(t?4:3));s.dot(ex,ey,t?"#2cf5ff":"#9aa6c4")}
  s.ell(cx,cy,1.3,1.3,"bx",sph(cx-.4,cy-.4,1.5,1.5,.3));
  if(t)s.dots([2,5,1,8,2,11,20,5,21,8,20,11],"cy",4,1)}};
E.tecnico={n:"Técnico de Planta",beh:"Le mete presión a los tanques de hidrógeno; si no hay, te avienta la llave.",tipo:"Esbirro",w:19,h:23,
 pal:{sk:"#d99a6c",ov:"#e8702a",hm:"#ffd23c",bt:"#3a2a34",mt:"#9aa6c4",vs:"#d8ff3d"},
 draw:function(s,f,st){var t=st==="tele",y=f%2?-1:0,ay=(t?6:12)+y;
  s.cap(6.5,16,6,20.4,1.3,"ov",1);s.cap(10.5,16,11,20.4-(y?1:0),1.3,"ov",2);s.rect(4.6,20.4,3,1.8,"bt",flat(2));s.rect(9.8,20.4-(y?1:0),3,1.8,"bt",flat(2));
  s.rect(4.5,10+y,8,7,"ov",cyl(8.5,4.4,9,18));s.rect(4.5,13+y,8,1,"vs",flat(3),{on:1});s.rect(6,10+y,1,7,"vs",flat(3),{on:1});s.rect(10,10+y,1,7,"vs",flat(3),{on:1});
  s.ell(8.5,6.8+y,3.6,3.4,"sk",sph(7.4,5.6+y,4,4,.15));s.ell(8.5,4+y,4.2,2.7,"hm",sph(7.2,2.8+y,4.6,3.2,.2));s.rect(4,5+y,10,1,"hm",flat(1));
  s.dots([8,7+y,11,7+y],OL);s.dots([9,9+y,10,9+y],"#8a4a3a");
  s.cap(12.4,11.4+y,14.6,ay,1.1,"ov",flat(2));s.cap(14.8,ay,16,ay-4,.7,"mt",flat(3));s.dots([15,ay-5,15,ay-6,17,ay-5,17,ay-6],"mt",4);
  if(t)s.dots([12,1,18,9],"#ffd23c",4,1)}};
E.tanqueh={n:"Tanque de H2",beh:"Fuga gas y sube la presión. Cuando se pone rojo truena, y prende a los tanques de junto.",tipo:"Esbirro",w:20,h:27,
 pal:{tk:"#3aa0c8",hot:"#ff4a2a",vl:"#b8bcd0",dk:"#2a3a5a",pl:"#f4f0ff"},
 draw:function(s,f,st){var t=/^tele/.test(st||""),mi=/m$/.test(st||""),m=t&&f%2?"hot":"tk",j=t&&f%2?1:0,lt=t?"#c01030":"#1e3a8a";function L(a){for(var i=0;i<a.length;i+=2)s.dot((mi?19-a[i]:a[i])+j,a[i+1],lt)}
  s.rect(4+j,22,12,3,"dk",cyl(10+j,6,21,26));s.rect(4+j,7,12,16,m,cyl(10+j,6.2,6,24));s.ell(10+j,7.4,6,3,m,sph(8+j,6,6.4,4,.15));
  s.rect(8.6+j,2,3,3.6,"vl",cyl(10+j,1.6,2,6));s.rect(6.6+j,2,7,1,"vl",flat(3));s.rect(4+j,9.6,12,1,"dk",flat(2),{on:1});
  s.rect(6+j,12,8,7,"pl",flat(3));L([6,13,6,14,6,15,6,16,6,17,7,15,8,13,8,14,8,15,8,16,8,17,10,13,11,13,12,14,11,15,10,16,10,17,11,17,12,17]);
  if(t)s.dots([2,4,17,3,1,12,18,14],"#ffd23c",4,1)}};
E.viewer={n:"Viewer de Raid",beh:"Llega en manada cuando a Mia le cae un raid. Mientras vive, sube el hype del chat.",tipo:"Esbirro",w:16,h:20,
 pal:{hd:"#5a3a9a",pt:"#2a2238",ph:"#2a2440"},
 draw:function(s,f,st){var y=f%2?-1:0;
  s.cap(6,16,5.5,19,.8,"pt",1);s.cap(10,16,10.5,19-(y?1:0),.8,"pt",1);
  s.ell(8,13+y,5,4.4,"hd",sph(6,11+y,5.5,5,.1));s.ell(8,7.5+y,4.8,4.6,"hd",sph(6.5,5.8+y,5,5,.18));
  s.poly([4.6,4.4+y,5.8,.6+y,8,3.8+y],"hd",sph(5.5,2.5+y,3,3,.25));s.poly([8.6,3.8+y,10.8,.8+y,11.6,4.6+y],"hd",sph(10.5,2.5+y,3,3,.25));
  s.ell(8.4,8+y,3,2.6,"#140a24",flat(2),{fx:1});s.dots([7,8+y,10,8+y],"#8ff0ff");
  s.rect(9.6,11+y,3.6,4.4,"ph",flat(1));s.rect(10.1,11.5+y,2.6,3.2,"#8ff0ff",null,{fx:1,nol:1});s.dot(10.5,12+y,"#ffffff");
  if(st==="tele")s.dots([2,1,14,1],"#ff4fd8",4,1)}};
E.dona={n:"Alerta de Donación",beh:"Vuela hacia Mia: si llega, la cura y sube el hype. Rómpela en el camino.",tipo:"Esbirro",w:18,h:16,
 pal:{en:"#ff8fc0",fl:"#ffc6de",ht:"#e8305a",wg:"#f4f0ff"},
 draw:function(s,f){var y=f%2?-1:0,w=f%2;
  s.ell(2.8,6.4+y-w,2.2,1.4+w*.6,"wg",sph(2,5.6,2.2,2,.3));s.ell(15.2,6.4+y-w,2.2,1.4+w*.6,"wg",sph(14.5,5.6,2.2,2,.3));
  s.rect(4,4+y,10,8,"en",sph(7,5,9,7,.12));s.poly([4,4+y,14,4+y,9,9+y],"fl",flat(3),{on:1});
  s.ell(8,8.8+y,1.4,1.3,"ht",flat(2));s.ell(10,8.8+y,1.4,1.3,"ht",flat(2));s.poly([6.7,9.2+y,11.3,9.2+y,9,11.8+y],"ht",flat(2));s.dot(7.6,8.2+y,"#ffd0dc");
  if(f%4<2)s.dots([1,1,16,13],"#ffd23c",4,1);else s.dots([16,1,1,13],"#ffd23c",4,1)}};
E.garabato={n:"Gatito Garabato",beh:"Un dibujo de Mia que cobró vida: se agacha y brinca hacia ti.",tipo:"Esbirro",w:20,h:19,
 pal:{pp:"#fff4fa",ik:"#ff4fd8",ear:"#ffb8d8"},
 draw:function(s,f,st){var t=st==="tele",w=f%2,y=t?2:w?-1:0;/* contorno de tinta rosa: se ve dibujado con pluma */s.render=function(o){o=o||{};o.ol="#d03a9a";return PX.S.prototype.render.call(this,o)};
  s.cap(15,13+y,18,9+w,.8,"pp",flat(3));s.ell(9.5,13+y*.6,6,t?3.4:4.2,"pp",flat(3));s.dots([5,17,8,17,11,17,14,17],"pp",2);
  s.ell(8.5,8+y,5.4,4.4,"pp",flat(4));s.poly([3.2,7+y,3.8-w*.4,1+y,8,4.4+y],"pp",flat(3));s.poly([9,4.4+y,13.4+w*.4,1+y,13.8,7+y],"pp",flat(3));s.dots([5,4+y,12,4+y],"ear",3);
  if(t)s.dots([5,7+y,6,8+y,5,9+y,12,7+y,11,8+y,12,9+y],"#7a2a6a");else s.dots([6,7+y,6,8+y,11,7+y,11,8+y],"#7a2a6a");
  s.dots([8,10+y,9,10+y],"ik",2);s.dots([1,8+y,2,9+y,15,8+y,16,9+y],"ik",3,1);
  /* rayoneo de crayola */s.dots(w?[8,13,9,14,10,13,11,14,12,13,13,14]:[7,14,8,13,9,14,10,13,11,14,12,13],"ik",3)}};
E.alux={n:"Alux",beh:"Duende maya travieso: se vuelve invisible, aparece a tu espalda y te avienta piedritas.",tipo:"Esbirro",w:16,h:20,
 pal:{sk:"#b8643a",cl:"#efe6d2",rb:"#d8344a",hat:"#e2c27a"},
 draw:function(s,f,st){var t=st==="tele",y=f%2?-1:0;
  s.cap(6,16,5,19.2,1,"sk",1);s.cap(10,16,11,19.2-(y?1:0),1,"sk",1);
  s.rect(4.5,11+y,7,6,"cl",cyl(8,3.5,11,17));s.rect(4.5,14+y,7,1,"rb",flat(2),{on:1});s.dots([5.5,12.4+y,8,12.4+y,10.5,12.4+y],"rb",3);
  s.ell(8,7.6+y,4.6,4.2,"sk",sph(6.5,6,5,4.6,.15));
  s.ell(8,3.8+y,6.2,1.3,"hat",flat(2));s.ell(8,2.8+y,3.2,1.8,"hat",sph(7,2,3,2,.25));s.rect(5,3.2+y,6,.8,"#5a3a1a",null,{fx:1,on:1});
  s.rect(5.4,7+y,2,2,"#1b1230",null,{fx:1});s.rect(9,7+y,2,2,"#1b1230",null,{fx:1});s.dots([5.6,7.2+y,9.2,7.2+y],t?"#ffd23c":"#ffe8b0");
  s.dot(8,10+y,"#5a2a14");s.dots([3.4,8+y,12.6,8+y],"#3dcf8a");
  if(t)s.dots([1,4,14,4,2,14,14,14],"#c8a070",4,1)}};
E.iguana={n:"Iguana de Ruina",beh:"Toma el sol muy quitada de la pena… hasta que marca una línea y se lanza derechito.",tipo:"Esbirro",w:30,h:16,
 pal:{ig:"#6a9a4a",be:"#b8c070",cr:"#e0a03a",cl:"#3a5a34"},
 draw:function(s,f,st){var t=st==="tele",w=f%2,hy=t?5:7;
  s.cap(8,10,1.5,10+(w?1:-1),1.1,"ig",flat(1));s.cap(12,10,5,11,1.7,"ig",sph(9,9,5,3,.1));s.dots([3,10,6,10],"cl",1);
  s.cap(10,12,8.6-(w?1:0),14.6,.9,"ig",flat(1));s.cap(18,12,19.6+(w?1:0),14.6,.9,"ig",flat(1));
  s.ell(14,10,6.4,3.4,"ig",sph(12,8,7,4,.15));s.ell(15,12,4.6,1.4,"be",flat(2),{on:1});
  s.cap(19,9,23,hy+1,2,"ig",sph(20,7,4,4,.15));s.ell(24.4,hy+.6,3.2,2.3,"ig",sph(23,hy-.6,3.6,3,.2));s.ell(23,hy+3.2,1.6,1.3,"cr",flat(t?4:2));
  s.dots([10,6,12,5,14,5,16,5,18,5],"cr",t?4:3);s.dots([11,8,13,9,16,8],"cl",1);
  s.dot(25,hy,t?"#ff3d4d":"#ffd23c");s.dot(26,hy,OL);if(t)s.dots([28,hy+2,29,hy+2],"#ff6a8a")}};
E.marquesitero={n:"Marquesitero",beh:"Trae su carrito y guarda distancia: calienta la plancha y te avienta marquesitas.",tipo:"Esbirro",w:27,h:27,
 pal:{sk:"#c98a5e",gy:"#f6f2e8",hat:"#e2c27a",ct:"#d8344a",wh:"#f4f0ff",mt:"#8a8fb0",wd:"#6a3e22",pt:"#8a7a5a"},
 draw:function(s,f,st){var t=st==="tele",y=f%2?-1:0;
  s.cap(5,19,4.6,24.4,1.1,"pt",1);s.cap(8,19,8.4,24.4-(y?1:0),1.1,"pt",2);s.rect(3,12+y,7,8,"gy",cyl(6.5,3.8,11,21));s.dots([6,14+y,6,16+y,6,18+y],"mt",2);
  s.ell(6.5,8.6+y,3.3,3.2,"sk",sph(5.4,7.4+y,3.8,3.8,.15));s.ell(6.5,6+y,5.2,1.2,"hat",flat(2));s.ell(6.5,4.6+y,2.8,1.8,"hat",sph(5.6,3.8+y,3,2,.25));s.dots([7,9+y,9,9+y],OL);
  s.rect(11.4,4,1,12,"wd",flat(2));s.rect(24,4,1,12,"wd",flat(1));for(var k=0;k<5;k++)s.rect(10+k*3.2,2,3.2,4,k%2?"wh":"ct",flat(k<2?3:2));
  s.rect(11,15,14,7,"ct",cyl(18,7.4,14,23));s.rect(11,17.6,14,1.6,"wh",flat(3),{on:1});s.rect(12,13.6,11,1.6,"mt",flat(t?4:2));
  s.ell(14,23.4,2.6,2.6,"wd",flat(1));s.ell(22,23.4,2.6,2.6,"wd",flat(1));s.dots([14,23,22,23],"mt",3);
  if(t){s.rect(14,11.6,7,2,"#e0b060",flat(3));s.dots([13,9,17,8,21,9],"#ffd23c",4,1)}}};
E.habanerito={n:"Habanerito",beh:"Chile habanero con patas: se pone rojo, tiembla y revienta en fuego que sube el calor.",tipo:"Esbirro",w:14,h:18,
 pal:{ch:"#ff8a1f",hot:"#ff3d1f",st:"#3aa64a",lg:"#7a3a1a"},
 draw:function(s,f,st){var t=st==="tele",y=f%2?-1:0,m=t?"hot":"ch",j=t&&f%2?1:0;
  s.cap(5,14,4,17.4-(y?0:1),.8,"lg",1);s.cap(9,14,10,17.4-(y?1:0),.8,"lg",1);
  s.ell(7+j,10+y,5,5,m,sph(5+j,8+y,5.6,5.6,.1));s.ell(4.6+j,6.6+y,2.4,2,m,sph(4+j,6+y,2.6,2.2,.2));s.ell(9.4+j,6.6+y,2.4,2,m,sph(9+j,6+y,2.6,2.2,.2));
  s.cap(7+j,5+y,8.4+j,1.6+y,1,"st",cyl(7.6+j,1,1.6+y,5+y));s.ell(6.2+j,5+y,1.8,.9,"st",flat(2));
  s.rect(4+j,9+y,2,2,"#f4f0ff",null,{fx:1});s.rect(8+j,9+y,2,2,"#f4f0ff",null,{fx:1});s.dots([5+j,10+y,8+j,10+y],OL);s.dots([4+j,7+y,5+j,8+y,9+j,8+y,10+j,7+y],OL);
  s.dots([6+j,13+y,7+j,12+y,8+j,13+y],OL);
  if(t)s.dots([1,2,12,2,1,12,12,13],"#ffd23c",4,1)}};
/* stats: [vida, velocidad, daño, radio, xp, conducta] */
N.EST.turbinita=[24,24,6,11,3,"jturb"];N.EST.tecnico=[15,34,6,9,2,"jtec"];N.EST.tanqueh=[20,0,0,11,2,"jtank"];
N.EST.viewer=[6,46,5,8,1,"jview"];N.EST.dona=[16,30,0,10,2,"jdona"];N.EST.garabato=[10,26,6,9,1,"jgara"];
N.EST.alux=[18,44,6,9,2,"jalux"];N.EST.iguana=[18,24,8,11,2,"charger"];N.EST.marquesitero=[24,28,6,14,3,"jmarq"];N.EST.habanerito=[11,58,8,9,1,"jchile"];
var CX={turbinita:["Turbinita","Aerogenerador con patitas: sube la presión de H2 y sopla ráfagas. Tírala para bajarla.","Esbirro de Badbuncio"],
 tecnico:["Técnico de Planta","Le mete presión a los tanques de hidrógeno. Si no hay tanques, te avienta la llave.","Esbirro de Badbuncio"],
 tanqueh:["Tanque de H2","El hidrógeno se escapa hasta de los tanques cerrados. Cuando se pone rojo truena, y prende a los de junto.","Esbirro de Badbuncio"],
 viewer:["Viewer de Raid","Llega en manada con cada raid. Mientras vive, el hype del chat sube.","Esbirro de MiaWhikini"],
 dona:["Alerta de Donación","Vuela hacia Mia: si llega, la cura y sube el hype. Rómpela en el camino.","Esbirro de MiaWhikini"],
 garabato:["Gatito Garabato","Un dibujo de Mia que cobró vida. Se agacha, toma vuelo y brinca.","Esbirro de MiaWhikini"],
 alux:["Alux","Duende maya travieso: se esconde, aparece a tu espalda y avienta piedritas. Pídele permiso.","Esbirro de Saúl"],
 iguana:["Iguana de Ruina","Toma el sol muy tranquila… hasta que marca una línea y se lanza derechito.","Esbirro de Saúl"],
 marquesitero:["Marquesitero","Guarda distancia con su carrito, calienta la plancha y te avienta marquesitas.","Esbirro de Saúl"],
 habanerito:["Habanerito","Se pone rojo, tiembla y revienta en fuego. Su charco sube el termómetro.","Esbirro de Saúl"]};

/* =====================================================================================
   CONDUCTAS (se enganchan en N.AI.steer: regresan un vector de movimiento; [0,0] = quieto)
   ===================================================================================== */
var BEH={};
BEH.jturb=function(e,dt,ux,uy,d){var P=N.R.P;
 if(!e.jA){if(d<115){e.jA=1;e.jW=rnd(1,2.4);return[0,0]}return null}
 e.jW=(e.jW==null?2:e.jW)-dt;
 if(e.st==="tele"){if(e.jW<=0){e.st="";e.jW=rnd(3.4,4.6);gust(e)}return[0,0]}
 if(e.jW<=0&&d<175){e.st="tele";e.jW=.85;e.jGa=Math.atan2(P.y-e.y,P.x-e.x);SFX.play("aviso",{gap:.3,pitch:1.4})}
 return[0,0]};
function gust(e){var R=N.R,P=R.P,dx=P.x-e.x,dy=P.y-e.y,l=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx);if(l<150&&!(P.inv>0))P.pull={x:dx/l*120,y:dy/l*90,t:.4};
 if(R.EB.length<260)for(var i=-1;i<=1;i++)BO.bul(e.x,e.y-18,a+i*.3,92,{s:"aire",c:"#c8f4ff",r:3,dmg:4,life:1.6});SFX.play("woosh",{gap:.2})}
/* técnico: corre al tanque más cercano y le mete presión; sin tanques, persigue y avienta la llave */
BEH.jtec=function(e,dt,ux,uy,d){var R=N.R,P=R.P,tk=null,bd=190*190,i;e.jW=(e.jW==null?rnd(2,3.4):e.jW)-dt;
 if(e.st==="tele"){if(e.jW<=0){e.st="";e.jW=rnd(3,4.2);if(R.EB.length<260)BO.bul(e.x+6,e.y-12,Math.atan2(P.y-12-(e.y-12),P.x-e.x-6),118,{s:"llavei",c:"#c8ccdf",r:3,dmg:e.dmg,life:2.4});SFX.play("swing",{gap:.1})}return[0,0]}
 for(i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||q.t!=="tanqueh")continue;var qd=(q.x-e.x)*(q.x-e.x)+(q.y-e.y)*(q.y-e.y);if(qd<bd){bd=qd;tk=q}}
 if(tk&&!tk.jHot){var tx=tk.x+(tk.x>e.x?-17:17)-e.x,ty=tk.y+2-e.y,tl=Math.hypot(tx,ty)||1;if(tl<7){e.jP=1;tk.hp=Math.min(tk.max,tk.hp+tk.max*.12*dt);return[0,0]}e.jP=0;return[tx/tl*1.2,ty/tl*1.2]}
 e.jP=0;if(e.jW<=0&&d<170&&d>46){e.st="tele";e.jW=.65;return[0,0]}return null};
/* tanque: no se mueve; avisa 1.15 s en rojo y truena. La cadena solo le acorta la mecha (también avisa) */
BEH.jtank=function(e,dt){if(e.jT==null)e.jT=rnd(11,14);e.jT-=dt;e.kx=0;e.ky=0;e.st=(e.jHot?"tele":"ok")+(N.R.P.x<e.x?"m":"");if(e.jT<1.15&&!e.jHot){e.jHot=1;G().tele({k:"circle",x:e.x,y:e.y,r:42,d:Math.max(.35,e.jT)});SFX.play("aviso",{gap:.12,pitch:1.3})}
 if(e.jT<=0){e.dead=1;boomH(e.x,e.y)}return[0,0]};
function boomH(x,y){var R=N.R,g=G(),P,b,i,n;if(!R||R.won||R.over)return;P=R.P;b=boss("badbuncio");g.burst(x,y-8,"#8ff0ff",16);g.burst(x,y-8,"#ffb02e",14);g.ring(x,y,44,"#8ff0ff",.35);g.ring(x,y,26,"#ffffff",.25);SFX.play("explosion",{gap:.05});g.shake(4);
 if(Math.hypot(P.x-x,(P.y-y)*1.4)<46)hurtP(12,"hidrógeno");
 for(i=0,n=R.E.length;i<n;i++){var q=R.E[i];if(q.dead||q.boss||q.mini)continue;var d=Math.hypot(q.x-x,(q.y-y)*1.3);if(q.t==="tanqueh"){if(d<112&&!(q.jT<.6))q.jT=.55+d*.002}else if(d<44)g.hitE(q,26,0,0,"#8ff0ff")}
 J.red=Math.max(0,J.red-9);
 if(b&&Math.hypot(b.x-x,b.y-y)<62){if(!R.mirror)g.hitE(b,b.max*.011,0,0,"#8ff0ff");talk(b,pick(["¡Íjoles!","Ay… mi propio tanque","Uyuyuy"]));tip("autogol","¡Le dolió!","Truena los tanques junto a Badbuncio: también le pegan")}}
/* gatito dibujado: se agacha (aviso) y brinca en línea */
BEH.jgara=function(e,dt,ux,uy,d){e.jT=(e.jT==null?rnd(.3,.9):e.jT)-dt;if(e.jA===1){if(e.jT<=0){e.jA=0;e.jT=rnd(.5,1)}return[(e.jX||0)*3.6,(e.jY||0)*3.6]}
 if(e.st==="tele"){if(e.jT<=0){e.st="";e.jA=1;e.jT=.36}return[0,0]}if(e.jT<=0){e.st="tele";e.jT=.36;e.jX=ux;e.jY=uy;return[0,0]}return[ux*.4,uy*.4]};
/* marquesitero: guarda distancia, calienta la plancha y avienta dos marquesitas */
BEH.jmarq=function(e,dt,ux,uy,d){var R=N.R,P=R.P;if(!e.jS)e.jS=Math.random()<.5?1:-1;e.jW=(e.jW==null?rnd(1.6,3):e.jW)-dt;
 if(e.st==="tele"){if(e.jW<=0){e.st="";e.jW=rnd(3,4.2);var a=Math.atan2(P.y-12-(e.y-12),P.x-e.x);if(R.EB.length<260)for(var k=-1;k<2;k+=2)BO.bul(e.x+4,e.y-12,a+k*.13,112,{s:"marq",c:"#e0b060",r:4,dmg:e.dmg,life:2.6});SFX.play("swing",{gap:.1})}return[0,0]}
 if(e.jW<=0&&d<210){e.st="tele";e.jW=.8;return[0,0]}var k2=cl((d-105)/95,-1,1);return[ux*k2*1.1-uy*.6*e.jS,uy*k2*1.1+ux*.6*e.jS]};
BEH.jview=function(e,dt,ux,uy,d){var w=Math.sin(N.R.t*5+(e.jP==null?(e.jP=Math.random()*6):e.jP))*.55;return[ux-uy*w,uy+ux*w]};
BEH.jdona=function(e,dt,ux,uy,d){var b=boss("mia");if(!b)return[ux*.4,uy*.4];var dx=b.x-e.x,dy=b.y-30-e.y,l=Math.hypot(dx,dy)||1;if(l<26){absorb(e,b);return[0,0]}return[dx/l,dy/l]};
function absorb(e,b){var R=N.R,g=G();e.dead=1;b.hp=Math.min(b.max,b.hp+b.max*.025);J.hype=Math.min(100,J.hype+14);g.burst(b.x,b.y-40,"#ff8fc0",14);g.ring(b.x,b.y-30,30,"#ff8fc0",.4);SFX.play("curar",{gap:.1});
 R.TX.push({x:b.x,y:b.y-74,v:"+DONACION",t:.9,c:"#ff8fc0"});talk(b,pick(["¡Graciaaas por la donación!","¡Siiiii! ¡Graciaaas, chat!","Ala maeee, ¡graciaaas!"]))}
BEH.jalux=function(e,dt,ux,uy,d){var R=N.R,P=R.P;e.jT=(e.jT==null?rnd(1.5,2.6):e.jT)-dt;
 if(e.jA===1){e.hide=Math.max(.05,e.jT);var bx=P.x-(P.mx||0)*46,by=P.y-(P.my||1)*34,dx=bx-e.x,dy=by-e.y,l=Math.hypot(dx,dy)||1;
  if(e.jT<=0||l<8){e.jA=2;e.jT=.55;e.hide=0;e.st="tele";e.dmg=e.jD||6;G().spark(e.x,e.y-6,"#c8a070",8);SFX.play("woosh",{gap:.15,pitch:1.5})}
  return l<8?[0,0]:[dx/l*1.8,dy/l*1.8]}
 if(e.jA===2){if(e.jT<=0){e.jA=0;e.st="";e.jT=rnd(2,3.2);var a=Math.atan2(P.y-12-(e.y-8),P.x-e.x);if(R.EB.length<260)for(var i=-1;i<=1;i++)BO.bul(e.x,e.y-8,a+i*.22,105,{s:"piedra",c:"#a8a2b8",r:2,dmg:5,life:2});SFX.play("swing",{gap:.1})}return[0,0]}
 if(e.jT<=0&&d<150){e.jA=1;e.jT=1.3;e.jD=e.dmg;e.dmg=0;G().spark(e.x,e.y-6,"#c8a070",6)}
 return null};
BEH.jchile=function(e,dt,ux,uy,d){if(e.st==="tele"){e.jT=(e.jT||0)-dt;if(e.jT<=0)pop(e);return[0,0]}
 if(d<30){e.st="tele";e.jT=.85;G().tele({k:"circle",x:e.x,y:e.y,r:28,d:.85});SFX.play("aviso",{gap:.2});return[0,0]}return null};
function pop(e){var g=G(),P=N.R.P;e.dead=1;g.boom(e.x,e.y,28,e.dmg*1.3,true);g.burst(e.x,e.y-6,"#ff5a1f",14);BO.hz({k:"pool",x:e.x,y:e.y,r:20,t:3.5,d:3.5,dmg:3,c:"#ff5a1f",cd:0});if(Math.hypot(P.x-e.x,P.y-e.y)<34)J.heat=Math.min(100,J.heat+12)}
var oSt=N.AI&&N.AI.steer;if(oSt)N.AI.steer=function(e,dt,ux,uy,d){var f=BEH[e.beh];if(f){if(e.stun>0||e.fear>0||e.ally>0)return null;return f(e,dt,ux,uy,d)}return oSt.apply(this,arguments)};

/* =====================================================================================
   BADBUNCIO · hidrógeno, carriles y siestas
   ===================================================================================== */
var ASPA=["#e8303e","#ffc23c","#20c9a6","#ff8a1f"];
A.arrancon=function(e,o,lv){var n=o.c||1,sp=(o.spd||370)+lv*25;e.pose="atk";e.poseT=1.2;talk(e,n>1?"Uyuyuy… ora no freno":pick(["Oke. Arrancón","Ya veremos quién llega","Aja. En verde me voy"]));
 (function go(k){if(e.dead||k>=n)return;var R=N.R,P=R.P,q=N.AI&&N.AI.predict?N.AI.predict(.4):[P.x,P.y],ang=Math.atan2(q[1]-e.y,q[0]-e.x),wd=k?.8:1.1;e.st="tele";J.sema={e:e,t0:R.t,d:wd};
  G().tele({k:"line",x:e.x,y:e.y,a:ang,len:300,w:30,d:wd});SFX.play("aviso",{gap:.1});
  BO.later(e,wd,function(){if(e.dead)return;J.sema=null;e.st="";e.dash=.62;e.dvx=Math.cos(ang)*sp;e.dvy=Math.sin(ang)*sp;e.trail=o.trail||null;SFX.play("woosh");G().shake(2);
   BO.later(e,.64,function(){if(e.dead)return;e.trail=null;var m=12+lv*2;if(N.R.EB.length<260)for(var i=0;i<m;i++){var a=ang+i/m*TAU;if(Math.abs(adiff(a,ang))<.5)continue;BO.bul(e.x,e.y-26,a,60+lv*6,{s:"aspa",c:ASPA[i%4],r:4,dmg:e.dmg*.42,life:3.5})}
    G().burst(e.x,e.y,"#c8c0d8",12);SFX.play("rompe",{gap:.1});BO.later(e,.35,function(){go(k+1)})})})})(0);
 return{t:1.9+n*1.55,heavy:1}};
A.rehilete=function(e,o,lv){var P=N.R.P,a=Math.atan2(P.y-e.y,P.x-e.x);e.pose="spc";e.poseT=2.8;talk(e,pick(["Viento a favor. Mío","Ayándale, puro aire limpio","Oke. Le subo al rehilete"]));
 H.push({k:"viento",e:e,a:a,t:0,warn:.85,d:2.3});SFX.play("aviso",{gap:.1});
 BO.later(e,.85,function(){if(e.dead)return;A.espiral(e,{s:"aspa",arms:4,rate:.18-lv*.015,spd:56+lv*6,rot:.27,dur:2.1},lv);SFX.play("woosh")});return{t:3.5}};
A.turbinas=function(e,o,lv){var n=Math.min(o.c||2,4-count("turbinita"));if(n<=0)return A.rehilete(e,o,lv);e.pose="pose";e.poseT=1.4;talk(e,pick(["Turbinas. Pa que amarre","Más viento, más hidrógeno","Ya veremos si las alcanzas"]));
 var a0=Math.random()*TAU;for(var i=0;i<n;i++){var q=onA(a0+i*TAU/n,.72);G().tele({k:"circle",x:q[0],y:q[1],r:14,d:1.1,fn:function(z){if(e.dead)return;var t=mk("turbinita",z.x,z.y);if(t){t.jA=1;t.jW=rnd(1.5,3)}G().burst(z.x,z.y-10,"#2cf5ff",10);G().ring(z.x,z.y,18,"#2cf5ff",.3)}})}
 tip("red","¡Turbinitas!","Suben la presión de H2: tíralas antes de que llegue al 100 %");SFX.play("silbato");return{t:2}};
/* tanques de hidrógeno: fugan, avisan en rojo y truenan en cadena (también le pegan a él) */
A.tanques=function(e,o,lv){var n=Math.min(o.c||3,7-count("tanqueh"));if(n<=0)return A.jalar(e,{},lv);e.pose="pose";e.poseT=1.4;
 talk(e,pick(["El hidrógeno se escapa hasta del tanque cerrado","Tiene muchísima energía. Muchísima","Casi casi mini explota. Casi"]));
 var a0=Math.random()*TAU,P=N.R.P;for(var i=0;i<n;i++){var a=a0+i*TAU/n,q=i%2?onA(a,.62):inA(P.x+Math.cos(a)*78,P.y+Math.sin(a)*56,.8);G().tele({k:"square",c:"#8ff0ff",x:q[0],y:q[1]-6,r:10,d:1,fn:function(z){if(e.dead)return;mk("tanqueh",z.x,z.y+6);G().burst(z.x,z.y,"#8ff0ff",8);SFX.play("golpe",{gap:.1})}})}
 tip("h2","¡Tanques de hidrógeno!","Se ponen rojos y truenan en cadena: aléjate o úsalos contra él");SFX.play("silbato");return{t:2.2}};
A.tecnicos=function(e,o,lv){var n=Math.min(o.c||2,5-count("tecnico"));if(n<=0)return A.tanques(e,{},lv);talk(e,pick(["A ver, técnicos: presión","Oke. Que lo arregle alguien más"]));tip("tec","¡Técnicos!","Le meten presión a los tanques: tíralos primero");
 for(var i=0;i<n;i++){var q=onA(Math.random()*TAU,.85);G().tele({k:"square",c:"#ffd23c",x:q[0],y:q[1]-6,r:8,d:.8,fn:function(z){if(!e.dead)mk("tecnico",z.x,z.y+6)}})}SFX.play("silbato");return{t:1.6}};
/* «¡Póngase a jalar!»: las caballas cargan por carriles rectos */
A.jalar=function(e,o,lv){var c=ctr(),n=5,lh=c.ry*1.9/n,top=c.y-c.ry*.95,s1=Math.floor(Math.random()*n),s2=lv<3?(s1+2+Math.floor(Math.random()*2))%n:-1,dir=Math.random()<.5?1:-1;e.pose="atk";e.poseT=1.4;BO.say(e,"¡Póngase a jalar!");tip("jala","¡Póngase a jalar!","Las caballas cargan por los carriles marcados");
 for(var i=0;i<n;i++){if(i===s1||i===s2)continue;(function(i){var y0=top+i*lh,yc=y0+lh/2;G().tele({k:"band",y0:y0+3,y1:y0+lh-3,d:1.25});
  BO.later(e,1.25,function(){if(e.dead||N.R.EB.length>250)return;var cam=N.R.cam;for(var k=0;k<3;k++){var b=BO.bul(dir>0?cam.x-22-k*36:cam.x+N.LW+22+k*36,yc-8,dir>0?0:Math.PI,280,{r:8,s:"caballa",c:"#ffb02e",dmg:e.dmg*.6,life:3,ghost:1});b.kv=1+(i+k)%3}})})(i)}
 BO.later(e,1.25,function(){SFX.play("woosh");G().shake(2)});SFX.play("silbato");return{t:2.9,heavy:1}};
/* siesta: cuadro de dormido (ventana para pegarle); al despertar: «Me dormí» */
function nap(e,d,t){var R=N.R;if(e.dead)return;e.jNl=R.t;e.jNap=R.t+.4+d;e.act=null;e.dash=0;e.st="";BO.say(e,t);SFX.play("elegir");
 BO.later(e,.4,function(){if(e.dead||!(e.jNap>N.R.t))return;e.tired=d;e.act=null;e.dash=0;tip("nap","¡Se quedó dormido!","Pégale mientras ronca: recibe más daño")});
 BO.later(e,.45+d,function(){if(e.dead||!e.jNap)return;e.jNap=0;BO.say(e,"Me dormí");G().ring(e.x,e.y-20,46,"#8ff0ff",.35);SFX.play("sube",{gap:.1})})}
A.siestita=function(e,o,lv){if(e.jNl&&N.R.t-e.jNl<16)return A.rehilete(e,o,lv);nap(e,3.4,pick(["Aja… cinco minutitos","Oke… nomás cierro los ojos","Mimimi… mimimi…"]));return{t:1.2}};
/* «Nop»: regresa los golpes un rato */
A.nop=function(e,o,lv){e.pose="spc";e.poseT=2;e.reflU=N.R.t+2.1;BO.say(e,"Nop");tip("nop","¡Nop!","Regresa tus golpes un momento: esquiva y espera");SFX.play("aviso");return{t:2.5}};
A.potras=function(e,o,lv){var n=Math.min(o.c||3,6-count("potra1")-count("potra2")-count("potra3"));if(n<=0)return A.arrancon(e,{},lv);e.pose="pose";e.poseT=1.4;talk(e,pick(["Relevos. Ayándale","Mis caballas. Con permisito"]));
 for(var i=0;i<n;i++){var a=i/n*TAU,x=e.x+Math.cos(a)*44,y=e.y+Math.sin(a)*30;G().burst(x,y-6,"#ffd23c",6);var q=mk("potra"+(1+i%3),x,y);if(q)q.xp=Math.max(1,Math.floor(q.xp/2))}SFX.play("silbato");return{t:1.6}};
A.granpremio=function(e,o,lv){var R=N.R,P=R.P,c=ctr(),n=4,w=.98/n,qp=Math.hypot((P.x-c.x)/c.r,(P.y-c.y)/c.ry),lp=Math.floor(qp/w),safe,laps=o.laps||1;
 do{safe=Math.floor(Math.random()*n)}while(safe===lp);
 H.push({k:"pista",x:c.x,y:c.y,r:c.r,ry:c.ry,w:w,n:n,safe:safe,t:0,warn:1.6,run:1.5,laps:laps,dir:Math.random()<.5?1:-1,a0:-Math.PI/2,dmg:e.dmg*.75,hit:0,e:e});
 BO.say(e,laps>1?"¡Póngase a jalar! Dos vueltas":"¡Póngase a jalar!");tip("pista","¡Gran Premio!","Párate en el carril verde: LIBRE");SFX.play("silbato");
 return{t:1.6+1.5*laps+.9,heavy:1}};
A.grafica=function(e,o,lv){var n=o.c||1;talk(e,pick(["Te lo explico con una gráfica","Mira el pico de demanda. Aja","Oke, clase rápida de energía"]));tip("graf","¡Gráfica de energía!","No te pares en la línea cuando se encienda");
 for(var k=0;k<n;k++)(function(k){BO.later(e,k*1.15,function(){if(e.dead)return;var c=ctr(),P=N.R.P,vert=k%2===1,pts=[],m=8,i;
  for(i=0;i<=m;i++){var u=i/m;if(vert)pts.push(c.x+rnd(-.8,.8)*c.r,c.y-c.ry*.95+u*c.ry*1.9);else pts.push(c.x-c.r*.95+u*c.r*1.9,c.y+rnd(-.8,.8)*c.ry)}
  var bi=0,bd=1e9;for(i=0;i<pts.length;i+=2){var dd=vert?Math.abs(pts[i+1]-P.y):Math.abs(pts[i]-P.x);if(dd<bd){bd=dd;bi=i}}if(vert)pts[bi]=P.x+rnd(-5,5);else pts[bi+1]=P.y+rnd(-5,5);
  H.push({k:"graf",pts:pts,vert:vert,c:c,t:0,warn:1.25,d:.55,dmg:e.dmg*.8,hit:0});SFX.play("aviso",{gap:.1})})})(k);
 return{t:1.9+n*1.15,heavy:1}};
/* presión al 100 %: el gas cubre el piso por cuadros, truenan todos los tanques y él se queda dormido */
A.fuga=function(e,o,lv){var R=N.R,P=R.P;e.pose="spc";e.poseT=3;e.st="tele";e.act=null;J.ovr=1;BO.say(e,"¡Íjoles! ¡Se escapó todo el hidrógeno!");N.banner("¡Casi casi mini explota!","El gas cubre el piso: busca los cuadros limpios");SFX.play("jefe");G().shake(5);flash(.09);
 var sz=44,x0=Math.floor(P.x/sz)*sz-sz*3,y0=Math.floor(P.y/sz)*sz-sz*2,par=Math.random()<.5?0:1;for(var q=0;q<R.E.length;q++){var tq=R.E[q];if(!tq.dead&&tq.t==="tanqueh"&&!(tq.jT<1))tq.jT=1.2+q*.03}
 for(var w=0;w<2;w++)(function(w){BO.later(e,w*1.5,function(){if(e.dead)return;for(var i=0;i<7;i++)for(var j=0;j<5;j++)if((i+j)%2===(par+w)%2)BO.hz({k:"tile",x:x0+i*sz,y:y0+j*sz,w:sz,h:sz,warm:1.1,t:.5,dmg:e.dmg*.6,hit:false});SFX.play("aviso");BO.later(e,1.1,function(){SFX.play("explosion",{gap:.05});G().shake(3);bolts(e)})})})(w);
 BO.later(e,3.2,function(){if(e.dead)return;J.red=0;J.ovr=0;e.st="";G().burst(e.x,e.y-50,"#8ff0ff",20);nap(e,3.4,"Uyuyuy… ya me dio sueño")});return{t:4.4}};
function bolts(e){var R=N.R;if(e.dead)return;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||q.t!=="turbinita")continue;R.FX.push({bolt:1,x1:q.x,y1:q.y-26,x2:e.x,y2:e.y-50,t:.25,T:.25,c:"#2cf5ff"})}}
A.derrape=function(e,o,lv){return A.arrancon(e,{c:3,trail:"#ff8a1f",spd:390},lv)};
D.badbuncio={n:"Badbuncio",spd:42,hp:.85,th:[.66,.33],sig:"fuga",line:["Em… sí. Hola. Ahí te voy","Oke. A la pista, pues","Ayándale… modo bot"],
 ph:[["jalar","arrancon",{a:"tanques",c:3},"rehilete",{a:"potras",c:3},{a:"tecnicos",c:2},"siestita"],
  ["granpremio",{a:"tanques",c:4},"grafica",{a:"turbinas",c:2},{a:"tecnicos",c:2},"rehilete","nop",{a:"arrancon",c:2},"siestita"],
  ["derrape",{a:"granpremio",laps:2},{a:"tanques",c:5},{a:"grafica",c:2},"jalar",{a:"turbinas",c:3},"rehilete","nop","siestita"]]};

/* =====================================================================================
   MIAWHIKINI · Stream en vivo
   ===================================================================================== */
var CHATS=["JAJA","GG","XD","F","UWU","OMG","MIAU","POG","HOLA","WOW","+1","NYA"],CHATC=["#ff4fd8","#2cf5ff","#3dff7a","#ffd23c","#b07aff"],EMOS=["jaja","love","gg","miau","bien","arde","valio"];
A.chatvivo=function(e,o,lv){var c=ctr(),rows=7,top=c.y-c.ry*.85,sp=c.ry*1.7/(rows-1),gap=Math.floor(Math.random()*(rows-1)),waves=o.c||1;talk(e,pick(["¡Chaaat, saludeeen!","¡Vavavavava, qué rápido va el chat!","¡Los leooo, los leooo!"]));
 for(var w=0;w<waves;w++)(function(w){BO.later(e,w*1.6,function(){if(e.dead)return;var dir=w%2?1:-1,g2=(gap+w*3)%(rows-1);
  for(var i=0;i<rows;i++){if(i===g2||i===g2+1)continue;var y=top+i*sp;G().tele({k:"band",y0:y-7,y1:y+7,d:.85});
   (function(y,i){BO.later(e,.85,function(){if(e.dead)return;var cam=N.R.cam,x0=dir<0?cam.x+N.LW+14:cam.x-14;if(N.R.EB.length>250)return;for(var k=0;k<4;k++){var b=BO.bul(x0-dir*k*46,y,dir<0?Math.PI:0,104+lv*8,{s:"chatmsg",c:CHATC[(i+k)%5],r:5,dmg:e.dmg*.42,life:4.4,ghost:1});b.tx=pick(CHATS)}})})(y,i)}
  SFX.play("aviso",{gap:.1})})})(w);
 return{t:2.6+waves*1.6}};
A.corazones=function(e,o,lv){var w=o.c||(lv>=3?3:2);e.pose="pose";e.poseT=2;talk(e,pick(["¡Graciaaas por el follow!","¡Siiiii! ¡Corazoneees!","Weno, ¡pose para la fotooo!"]));SFX.play("aviso",{gap:.1});
 for(var k=0;k<w;k++)(function(k){BO.later(e,.55+k*.6,function(){if(e.dead||N.R.EB.length>240)return;var m=BO.mouth(e),n=22,sp=3.3+lv*.3;
  for(var i=0;i<n;i++){var u=i/n*TAU,hx=16*Math.pow(Math.sin(u),3),hy=-(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u)),b=BO.bul(m[0],m[1],0,0,{s:"corazon",c:k%2?"#ff4fd8":"#ff8fc0",r:3,dmg:e.dmg*.4,life:4});b.vx=hx*sp;b.vy=hy*sp}
  SFX.play("disparo",{gap:.05})})})(k);
 J.clipCd=Math.min(J.clipCd==null?99:J.clipCd,1.1+w*.6);return{t:1.6+w*.6}};
A.emotes=function(e,o,lv){var n=(o.c||5)+lv;talk(e,pick(["¡Emooootes para todooos!","¡Ala maeee, cuántos emotes!"]));
 for(var i=0;i<n;i++)(function(i){BO.later(e,i*.16,function(){if(e.dead)return;var P=N.R.P,x=i?P.x+rnd(-80,80):P.x,y=i?P.y+rnd(-55,55):P.y;H.push({k:"emote",x:x,y:y,id:pick(EMOS),t:0,d:1});
  G().tele({k:"circle",x:x,y:y,r:17,d:1,fn:function(z){var P2=N.R.P;if(Math.hypot(P2.x-z.x,P2.y-z.y)<z.r+6)hurtP(e.dmg*.55,"un emote");G().burst(z.x,z.y-4,"#ff8fc0",10);G().ring(z.x,z.y,z.r,"#ff8fc0",.25);SFX.play("rebote",{gap:.05})}})})})(i);
 SFX.play("aviso");return{t:1.5+n*.16}};
A.raid=function(e,o,lv){var n=Math.min((o.c||6)+lv*2,18-count("viewer"));if(n<=0)return A.corazones(e,{},lv);var side=Math.random()<.5?-1:1;H.push({k:"raid",side:side,t:0,d:1.1});
 N.banner("¡RAID!","Llegaron "+n+" viewers de otro stream: cada uno sube el hype");talk(e,"¡Hooooliii, los del raid!");SFX.play("silbato");BO.later(e,1.1,function(){if(!e.dead)raidSpawn(n,side)});return{t:2.2}};
function raidSpawn(n,side){var R=N.R,c=R.cam,P=R.P;side=side||(Math.random()<.5?-1:1);for(var i=0;i<n;i++)mk("viewer",side<0?c.x+10:c.x+N.LW-10,P.y+(i-(n-1)/2)*15)}
A.donaciones=function(e,o,lv){var n=Math.min((o.c||2)+Math.floor(lv/2),6-count("dona"));if(n<=0)return A.chatvivo(e,{},lv);talk(e,"¿Donacioneees? ¡Graciaaas!");tip("dona","¡Donaciones!","Rómpelas antes de que lleguen a Mia: la curan y suben el hype");
 var a0=Math.random()*TAU;for(var i=0;i<n;i++){var q=onA(a0+i*TAU/n,.92);G().tele({k:"circle",x:q[0],y:q[1],r:10,d:.6,fn:function(z){if(!e.dead)mk("dona",z.x,z.y)}})}SFX.play("chip");return{t:1.6}};
A.ban=function(e,o,lv){var n=o.c||1;talk(e,"¡Perdóooon! Dice el mod que BAN");tip("ban","¡BAN!","Si el martillo te pega, te deja casi quieto un rato");
 for(var k=0;k<n;k++)(function(k){BO.later(e,k*.75,function(){if(e.dead)return;var P=N.R.P,q=N.AI&&N.AI.predict?N.AI.predict(.6):[P.x,P.y],x=q[0],y=q[1],r=26;H.push({k:"ban",x:x,y:y,r:r,t:0,d:1.1});
  G().tele({k:"circle",x:x,y:y,r:r,d:1.1,fn:function(z){var P2=N.R.P;G().shake(4);G().burst(z.x,z.y,"#8a8fb0",14);G().ring(z.x,z.y,z.r,"#ffffff",.3);SFX.play("explosion",{gap:.05});
   if(Math.hypot(P2.x-z.x,(P2.y-z.y)*1.4)<z.r+4&&!(P2.inv>0)){hurtP(e.dmg*.8,"el BAN");P2.grab=.9;N.R.TX.push({x:P2.x,y:P2.y-36,v:"BANEADO",t:1,c:"#ff3d4d"})}}})})})(k);
 SFX.play("aviso");return{t:1.5+n*.75,heavy:1}};
A.mishis=function(e,o,lv){var n=Math.min(o.c||3,7-count("mmod")-count("msub"));if(n<=0)return A.corazones(e,{},lv);talk(e,"¡Moods, ayudaaa!");
 for(var i=0;i<n;i++){var a=i/n*TAU,x=e.x+Math.cos(a)*44,y=e.y+Math.sin(a)*30;G().burst(x,y-6,"#d9c8ff",6);mk(i===n-1&&lv>=2?"msub":"mmod",x,y)}SFX.play("silbato");return{t:1.6}};
/* --- garabatos: el trazo se dibuja en el piso y luego cobra vida --- */
var GAR={gato:[[-.75,.1,-.8,-.9,-.35,-.5,.35,-.5,.8,-.9,.75,.1,.6,.55,.2,.78,-.2,.78,-.6,.55,-.75,.1],[-.35,-.08,-.35,.12],[.35,-.08,.35,.12],[-.22,.34,-.1,.46,0,.34,.1,.46,.22,.34],[-.5,.22,-1.05,.1],[.5,.22,1.05,.1]],corazon:[[]],estrella:[[]]};
(function(){var i,u,c=GAR.corazon[0],e=GAR.estrella[0];for(i=0;i<=28;i++){u=i/28*TAU;c.push(Math.pow(Math.sin(u),3),-(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))/16)}for(i=0;i<=10;i++){u=-Math.PI/2+i/10*TAU;var r=i%2?.45:1;e.push(Math.cos(u)*r,Math.sin(u)*r)}})();
function trazo(k,x,y,sc){var o=[],L=GAR[k];L.forEach(function(p){for(var i=2;i<p.length;i+=2){var dx=(p[i]-p[i-2])*sc,dy=(p[i+1]-p[i-1])*sc*.86,n=Math.max(1,Math.round(Math.hypot(dx,dy)/1.6));for(var s=0;s<n;s++)o.push(Math.round(x+p[i-2]*sc+dx*s/n),Math.round(y+p[i-1]*sc*.86+dy*s/n))}});return o}
A.garabatos=function(e,o,lv){var n=o.c||2,ks=["gato","corazon","gato","estrella","gato"];e.pose="dibujo";e.poseT=1.6+n*.4;var g0=Math.random()*TAU;talk(e,pick(["Mira mira, ¡te hago un gatitooo!","¡Sipiii, hora de dibujaaar!","Me quedó chuequitooo… weno"]));tip("gara","¡Garabatos vivos!","Primero ves el trazo: cuando parpadea en rojo, cobra vida");
 for(var k=0;k<n;k++)(function(k){BO.later(e,k*.42,function(){if(e.dead)return;var kind=ks[(k+(lv===2?1:0))%ks.length],P=N.R.P,a=g0+k*TAU/Math.max(2,n-1),q=k?inA(P.x+Math.cos(a)*rnd(74,92),P.y+Math.sin(a)*rnd(56,70),.84):inA(P.x+rnd(-20,20),P.y+rnd(-14,14),.84),sc=kind==="gato"?22:30,h={k:"gara",g:kind,x:q[0],y:q[1],sc:sc,t:0,draw:1.15,hold:.5,e:e};h.s=trazo(kind,h.x,h.y,sc);H.push(h);
  if(kind!=="gato")G().tele({k:"circle",x:h.x,y:h.y,r:sc,d:h.draw+h.hold});SFX.play("boton",{gap:.1,pitch:1.3})})})(k);return{t:2.2+n*.42}};
function vive(h){var R=N.R,P=R.P,i;if(h.e&&h.e.dead)return;if(h.g==="gato"){G().burst(h.x,h.y-6,"#ff8fc0",12);SFX.play("miau",{gap:.15});mk("garabato",h.x,h.y);return}
 if(Math.hypot(P.x-h.x,(P.y-h.y)*1.4)<h.sc+3)hurtP((h.e?h.e.dmg:14)*.6,"un garabato");G().ring(h.x,h.y,h.sc+6,"#ff4fd8",.3);SFX.play("rompe",{gap:.1});if(R.EB.length>240)return;var n=h.s.length/2,m=12;
 for(i=0;i<m;i++){var j=Math.floor(i/m*n)*2,dx=h.s[j]-h.x,dy=h.s[j+1]-h.y,l=Math.hypot(dx,dy)||1;BO.bul(h.s[j],h.s[j+1],Math.atan2(dy,dx),40+l*1.1,{s:h.g==="corazon"?"corazon":"estrella",c:i%2?"#ff4fd8":"#ffd23c",r:3,dmg:6,life:2.6})}}
/* --- hora de mimir: nube de sueño que te frena --- */
A.mimir=function(e,o,lv){var n=o.c||1;talk(e,pick(["Hora de mimir… shhh","A mimiiir, que ya es tarde","Buenas nocheees… mimir"]));tip("mimir","¡Hora de mimir!","La nube de sueño te frena: salte por un lado");
 for(var k=0;k<n;k++)(function(k){BO.later(e,k*.8,function(){if(e.dead)return;var P=N.R.P,q=k?inA(P.x+rnd(-70,70),P.y+rnd(-50,50),.8):[P.x,P.y];H.push({k:"mimir",x:q[0],y:q[1],t:0,warn:1.1,d:4.6,r:36,e:e})})})(k);SFX.play("aviso");return{t:2.6}};
/* --- votación: el chat decide qué esbirros caen --- */
A.votacion=function(e,o,lv){if(J.vote)return A.corazones(e,{},lv);e.pose="canta";e.poseT=2;talk(e,"¡Chaaat, votación! ¿Qué le echamooos?");J.vote={t:0,d:2.4,w:Math.floor(Math.random()*3),v:[.1,.1,.1]};SFX.play("aviso");
 BO.later(e,2.5,function(){var v=J.vote;J.vote=null;if(!v||e.dead||e.trans>0)return;var w=VOTO[v.w];N.banner("¡El chat votó: "+w[0].toLowerCase()+"!",w[2]);BO.run(e,{n:w[1],c:w[3]},e.ph)});return{t:4.2}};
var VOTO=[["DONACIONES","donaciones","Rómpelas antes de que lleguen a Mia",3],["MODS","mishis","Cuidado con el martillo",3],["GATITOS","garabatos","Van saliendo del papel",4]];
D.mia={n:"MiaWhikini",mv:"keep",keep:105,hp:.8,spd:38,th:[.66,.33],sig:"corazones",line:["¡Hooooliii! ¡Buenooos díaaas, chat!","¡Siiiii! ¡Ahora vamos a cocinaaar!","Ala maeee… ¡ya soy gatitaaa!"],
 ph:[["chatvivo","corazones",{a:"garabatos",c:2},"votacion","encuesta",{a:"mimir",c:1}],
  ["raid",{a:"garabatos",c:3},"ban","mimir",{a:"abanico",s:"sarten",c:"#9aa6c4",vol:3,pose:"sarten"},"votacion","emotes","corazones"],
  [{a:"garabatos",c:4},{a:"corazones",c:3},{a:"mimir",c:2},"raid",{a:"ban",c:2},{a:"emotes",c:6},{a:"chatvivo",c:2},"votacion"]]};

/* =====================================================================================
   SAÚL · calor de Mérida y rankeada nocturna
   ===================================================================================== */
/* ola de calor: solo se salva la sombra, y a la mitad la sombra cambia de lugar (avisa con puntos) */
A.ola=function(e,o,lv){for(var i=0;i<H.length;i++)if(H[i].k==="ola")return A.s_habanero(e,{},lv);var a0=Math.random()*TAU,f=lv>2?1:2,a=[],b=[],k;for(k=0;k<2;k++){a.push(onA(a0+k*Math.PI,.5));b.push(onA(a0+1.5+k*Math.PI,.5))}var c=ctr();
 H.push({k:"ola",t:0,warn:1.6,d:5.8,a:a,b:b,r:lv>2?26:31,c:c,x:c.x,y:c.y});talk(e,pick(["Íjole, pegó el sol de mediodía","¿Calor? Orita vas a ver","Ba, esto en Mérida es fresquito"]));tip("ola","¡Ola de calor!","Métete a la sombra; a la mitad cambia de lugar");SFX.play("aviso");return{t:4.2,heavy:1}};
A.kukulcan=function(e,o,lv){var R=N.R,P=R.P,n=o.c||1;e.pose="spc";e.poseT=2;talk(e,pick(["Vente, vente… ¡ya baja Kukulcán!","Mira el castillo, ta muy god"]));tip("kuku","¡Serpiente de luz!","Sigue los triángulos del piso: por ahí baja");SFX.play("aviso");
 for(var k=0;k<n;k++)(function(k){BO.later(e,k*.7,function(){if(e.dead)return;var P2=N.R.P,x=e.x,y=e.y-14,a=Math.atan2(P2.y-y,P2.x-x)+(k?(Math.random()<.5?.5:-.5):0),ca=Math.cos(a),sa=Math.sin(a),side=Math.random()<.5?1:-1,pts=[x,y],st=8+lv;
  for(var i=0;i<st;i++){x+=ca*32;y+=sa*32;pts.push(x,y);if(i<st-1){var s=(i%2?1:-1)*side;x+=-sa*s*18;y+=ca*s*18;pts.push(x,y)}}
  var h={k:"serp",pts:pts,t:0,warn:1.3,spd:230+lv*20,s:0,dmg:e.dmg*.75,hit:0,done:0};serpPrep(h);H.push(h)})})(k);
 return{t:1.3+2.4+n*.7,heavy:1}};
A.cochinita=function(e,o,lv){var n=(o.c||3)+(lv>2?1:0),P=N.R.P;e.pose="atk";e.poseT=1.2;talk(e,pick(["Orita sale la cochinita","Ba, ya ta el pib","¿Cochinita? Simón"]));tip("pib","¡Pib de cochinita!","Donde humea la tierra, va a reventar");
 for(var i=0;i<n;i++){var a=i/n*TAU+Math.random(),r=i?rnd(32,72):0,x=P.x+Math.cos(a)*r*1.2,y=P.y+Math.sin(a)*r*.8,d=1.45+i*.15;
  (function(x,y,d){H.push({k:"pib",x:x,y:y,t:0,d:d});G().tele({k:"circle",x:x,y:y,r:22,d:d,fn:function(){if(e.dead)return;var P2=N.R.P;if(Math.hypot(P2.x-x,(P2.y-y)*1.3)<26)hurtP(e.dmg*.7,"la cochinita");G().burst(x,y-6,"#ff5a1f",16);G().ring(x,y,24,"#ffb070",.35);SFX.play("explosion",{gap:.06});G().shake(2);
   var m=7+lv;if(N.R.EB.length<250)for(var k=0;k<m;k++)BO.bul(x,y-6,k/m*TAU+Math.random()*.3,52+lv*6,{s:"achiote",c:"#ff5a1f",r:3,dmg:e.dmg*.38,life:3})}})})(x,y,d)}
 SFX.play("aviso");return{t:2.5,heavy:1}};
A.panuchos=function(e,o,lv){var m=BO.mouth(e),n=(o.c||4)+lv,a0=BO.aimA(e,70);e.pose="atk";e.poseT=1.4;talk(e,pick(["¿Panucho o salbut? Simón, los dos","Ola, ¿con cebollita?","Provecho xddd"]));
 for(var i=0;i<n;i++)BO.bul(m[0],m[1],a0+(i-(n-1)/2)*.38,72+lv*5,{s:i%2?"salbut":"panucho",c:"#e0b060",r:5,bounce:2+Math.floor(lv/2),life:5.5,dmg:e.dmg*.45});SFX.play("swing");return{t:2.2}};
A.henequen=function(e,o,lv){talk(e,"Vente, vente, no corras");tip("hene","¡Soga de henequén!","Te jala hacia Saúl: aléjate antes del pisotón");return A.jalon(e,o,lv)};
A.aluxes=function(e,o,lv){var n=Math.min((o.c||3)+(lv>2?1:0),8-count("alux"));if(n<=0)return A.s_marquesitas(e,o,lv);talk(e,"Orita salen los aluxes, pide permiso");tip("alux","¡Aluxes!","Duendes traviesos: se esconden y salen a tu espalda");
 var P=N.R.P;for(var i=0;i<n;i++){var a=i/n*TAU+Math.random()*.5,x=P.x+Math.cos(a)*92,y=P.y+Math.sin(a)*62;G().tele({k:"circle",x:x,y:y,r:10,d:.8,fn:function(z){if(e.dead)return;G().burst(z.x,z.y-4,"#c8a070",10);var q=mk("alux",z.x,z.y);if(q)q.jT=rnd(1.2,2.2)}})}SFX.play("silbato");return{t:1.8}};
A.habaneritos=function(e,o,lv){var n=Math.min((o.c||3)+(lv>2?1:0),6-count("habanerito"));if(n<=0)return A.s_habanero(e,o,lv);talk(e,"No pica bro… poquito xddd");tip("chile","¡Habaneritos!","Cuando se ponen rojos y tiemblan, ¡aléjate!");
 for(var i=0;i<n;i++){var a=i/n*TAU,x=e.x+Math.cos(a)*42,y=e.y+Math.sin(a)*28;G().burst(x,y-4,"#ff8a1f",8);mk("habanerito",x,y)}SFX.play("silbato");return{t:1.6}};
A.iguanas=function(e,o,lv){var n=Math.min((o.c||3)+(lv>2?1:0),6-count("iguana"));if(n<=0)return A.panuchos(e,{},lv);talk(e,"Ola, mis iguanas. Simón, muerden");tip("igu","¡Iguanas!","Marcan una línea antes de lanzarse: hazte a un lado");
 for(var i=0;i<n;i++){var q=onA(Math.random()*TAU,.8);G().tele({k:"circle",x:q[0],y:q[1],r:10,d:.8,fn:function(z){if(e.dead)return;G().burst(z.x,z.y-4,"#b8c070",8);mk("iguana",z.x,z.y)}})}SFX.play("silbato");return{t:1.8}};
A.marquesiteros=function(e,o,lv){var n=Math.min(o.c||2,4-count("marquesitero"));if(n<=0)return A.s_marquesitas(e,{},lv);talk(e,"¿Unas marquesitas? Orita llegan");tip("marq","¡Marquesiteros!","Cuando prenden la plancha, avientan dos marquesitas");
 for(var i=0;i<n;i++){var q=onA(Math.random()*TAU,.8);G().tele({k:"circle",x:q[0],y:q[1],r:12,d:.8,fn:function(z){if(!e.dead)mk("marquesitero",z.x,z.y)}})}SFX.play("silbato");return{t:1.8}};
/* jarana: el zapateado va marcando pasos izquierda-derecha hacia ti, al ritmo */
A.jarana=function(e,o,lv){var P=N.R.P,n=8+lv*2,w=o.c||1;e.pose="pose";e.poseT=2.4;talk(e,pick(["¡Vaquería! Zapatea, bro","Jarana time, sigue el paso"]));tip("jara","¡Jarana!","Los pasos caen uno por uno, izquierda y derecha: cruza entre dos");
 for(var k=0;k<w;k++)(function(k){var a=Math.atan2(P.y-e.y,P.x-e.x)+(k?(k%2?.7:-.7):0),ca=Math.cos(a),sa=Math.sin(a);for(var i=1;i<=n;i++)(function(i){BO.later(e,.1+i*.17+k*.5,function(){if(e.dead)return;var sd=i%2?1:-1,x=e.jZx+ca*i*25-sa*sd*13,y=e.jZy+sa*i*22+ca*sd*13;H.push({k:"paso",x:x,y:y,sd:sd,t:0,d:.85});
   G().tele({k:"circle",x:x,y:y,r:16,d:.85,fn:function(z){var P2=N.R.P;if(Math.hypot(P2.x-z.x,(P2.y-z.y)*1.4)<z.r+3)hurtP(e.dmg*.5,"la jarana");G().burst(z.x,z.y,"#ffd23c",6);G().ring(z.x,z.y,z.r,"#ff4fd8",.2);SFX.play("golpe",{gap:.05,pitch:sd>0?1.25:.9})}})})})(i)})(k);
 e.jZx=e.x;e.jZy=e.y;return{t:1.6+n*.17+(w-1)*.5}};
/* gym: levanta una piedra de ruina y la avienta; luego queda cansado */
A.piedrota=function(e,o,lv){var n=o.c||1;e.pose="spc";e.poseT=1.4;talk(e,pick(["Ayer tocó gym. Mira esta piedra","Una rep más y ya","God. Orita la levanto"]));tip("roca","¡Piedrota!","Se queda cansado después de aventarla: aprovecha");
 for(var k=0;k<n;k++)(function(k){BO.later(e,k*1.7,function(){if(e.dead)return;J.roca={e:e,t0:N.R.t,d:1.05};e.st="tele";SFX.play("sube",{gap:.1});BO.later(e,.55,function(){if(e.dead)return;var q=pred(.7);G().tele({k:"circle",x:q[0],y:q[1],r:34,d:1.05,fn:function(z){if(e.dead)return;var P=N.R.P;if(Math.hypot(P.x-z.x,(P.y-z.y)*1.4)<z.r+4)hurtP(e.dmg*.95,"la piedrota");G().burst(z.x,z.y-4,"#b8a47a",18);G().ring(z.x,z.y,z.r+6,"#ffd23c",.35);G().shake(6);SFX.play("explosion",{gap:.05});if(N.R.EB.length<250)for(var i=0;i<9;i++)BO.bul(z.x,z.y-6,i/9*TAU,72,{s:"piedra",c:"#a8a2b8",r:2,dmg:6,life:2.4})}});
   BO.later(e,.5,function(){if(e.dead)return;J.roca=null;e.st="";H.push({k:"roca",x0:e.x+(q[0]<e.x?-42:42),y0:e.y-74,x1:q[0],y1:q[1]-6,x:q[0],y:q[1],t:0,d:.55});SFX.play("woosh")})})})})(k);
 BO.later(e,n*1.7+.1,function(){if(e.dead||e.trans>0)return;e.tired=Math.max(e.tired||0,2.2);BO.say(e,"Uf… ta pesada bro")});return{t:n*1.7+1.2}};
/* ataques que ya existían, con su voz de ahora */
[["cenote",["Ba, orita salgo del cenote","Me voy al cenote, vente"]],["habanero",["¿Le pongo chile? Simón","Poquito habanero, ta suave"]],["marquesitas",["Marquesita de queso, god","Ola, ¿una marquesita?"]],["hamaca",["Orita me columpio","Hamaca y chill, bro"]],["calesa",["Vente, vente, súbete a la calesa","Paseíto por Mérida, god"]]].forEach(function(q){A["s_"+q[0]]=function(e,o,lv){var f=A[q[0]]||A.anillos,r=f(e,o,lv);BO.say(e,pick(q[1]));return r}});
D.saul={n:"Saúl",spd:40,th:[.66,.33],hp:.85,sig:"bomba",line:["Ola. Ba, orita te gano","Vente, vente: una rankeada y ya","Ta muy god Mérida… ¡mira el castillo!"],
 ph:[[{n:"s_marquesitas",pose:"atk"},"panuchos","jarana",{a:"aluxes",c:3},{a:"iguanas",c:2},"s_calesa","ola"],
  ["piedrota","s_cenote","ola","cochinita","henequen",{a:"habaneritos",c:3},{a:"marquesiteros",c:2},"jarana"],
  ["kukulcan","ola",{a:"piedrota",c:2},"bomba",{a:"jarana",c:2},{a:"cochinita",c:4},{a:"aluxes",c:3},{a:"iguanas",c:3},"s_hamaca",{a:"kukulcan",c:2}]]};

/* =====================================================================================
   LORE, INTROS, FASES Y FINAL
   ===================================================================================== */
var LORE={
 badbuncio:{radio:"Aquí Elizabeth, en el 104.9. Badbuncio llenó la vieja pista de tanques de hidrógeno. Dice que casi no explotan. Si la presión llega al 100 %… mejor corre.",
  yo:"El hidrógeno se escapa hasta de un tanque cerrado",win:"Pues ni modo. Oke. Me voy a dormir",out:"La pista ya le da luz al barrio… y Badbuncio está roncando en la meta.",rage:"¡Íjoles! ¡Póngase a jalar!",
  cx:"Ingeniero en energía y caballa de carreras. Desde el Apagón le da luz al barrio con turbinas e hidrógeno. Habla poquito, duerme en cualquier lado y siempre te lo explica con una gráfica.",
  tau:["Aja","Oke","Mimimi","Ayándale","Ya veremos","Miau","Ay, ijito","Em… sí","Casi casi mini explota","Pues… es que así es la energía","Em… no","Pero pues no","O sea… sí jala","Pues ya qué"],hur:["Pues ni modo","Ay, ijito","Uyuyuy","Aja. Te dije","Pues sí, eso pega"]},
 mia:{radio:"Aquí Elizabeth, en el 104.9. En el Apagón, la única señal que no se cayó fue el stream de Mia. Hoy eres su invitado… y el chat manda.",
  yo:"Si poso bonitooo… no me vayan a clipear",win:"¡Abandonooo! Es dramita… Descansaaa",out:"Récord de viewers en NEONIA. Mia sigue pidiendo perdón por el martillazo.",rage:"¡Nonononono, todavía nooo!",
  cx:"La streamer que mantuvo conectada a NEONIA durante el Apagón. Dulcísima: te pide perdón mientras te pega. Lo que dibuja cobra vida, y si la clipeas se congela de pena.",
  tau:["¡Sipiii!","¡Vavavavava!","qwq","Weno, weno","Ala maeee","¡Siiiii!","Es dramitaaa","¡No seas groserooo!","Efectivamente","¡Esooo! Me da gustooo","Nuuu, todavía nooo","¡Hooolis! ¿Y tuuu?"],hur:["¡Perdóooon, no te preocupes!","¡Ay, perdóooon! qwq","Nonononono, ¿estás bieeen?","¡Ala maeee, fue sin quereeer!"]},
 saul:{radio:"Aquí Elizabeth, en el 104.9. Hay 40 grados a medianoche. Llegó Saúl de Mérida y se trajo el clima en la maleta. Si te gana el calor, busca un cenote.",
  yo:"Vente, vente, ta rico el calorcito",win:"Nooo bro… gg. Una más y ya",out:"Bajó a 35 grados. Saúl dice que ya refrescó y que la revancha es a las tres de la mañana.",rage:"Íjole… ¡la última y ya!",
  cx:"De Mérida, pelo chino y guayabera impecable. Escribe rapidito, presume el gym y juega rankeadas hasta la madrugada. Trajo aluxes, iguanas, marquesitas y todo el calor yucateco.",
  tau:["Simón","God","xddd","Ta muy god Mérida","Vente, vente","Ba","Hoy tocó pierna","Una más y ya","¡Ayándaleee!","¡Siuuuu!","Toy ocupadooo ganando","O sea… ¿ya te cansaste?","¿A qué hora te rindes?"],hur:["gg","Ba, qué god","xddd","Orita te curas","Ps ni modo, bro"]}};
var ZN={badbuncio:[null,["La Pista","¡Póngase a jalar! Busca el carril LIBRE"],["La Cima","Modo bot: más hidrógeno, menos freno"]],
 mia:[null,["La Cocina","Weno, ¡stream de cocinaaa!"],["La Siesta","Modo gatita: shhh, hora de mimir"]],
 saul:[null,["Cenote y rankeada","Métete al agua y no lo dejes subir de rango"],["Chichén Itzá","Equinoccio: baja la serpiente de luz"]]};
if(SFX.songs){var SG=SFX.songs;SG.jefe_badbuncio2={bpm:150,root:47,prog:[0,5,-2,3],drums:3};SG.jefe_badbuncio3={bpm:162,root:47,prog:[0,-4,5,3],drums:3};
 SG.jefe_mia2={bpm:146,root:50,prog:[0,5,7,3],drums:3};SG.jefe_mia3={bpm:156,root:50,prog:[0,-3,5,-5],drums:3};
 SG.jefe_saul2={bpm:144,root:43,prog:[0,5,-2,7],drums:3};SG.jefe_saul3={bpm:158,root:43,prog:[0,-4,3,5],drums:3}}
function setCen(ph){var c=ctr(),mp=N.MAP.cur,L=ph===1?[[-.6,.12,22,13]]:ph===2?[[-.56,0,30,17],[.56,.06,30,17]]:[[-.58,-.34,22,13],[.58,.4,22,13]];
 J.cen=L.map(function(q){var f=1,x,y;do{x=c.x+q[0]*c.r*f;y=c.y+q[1]*c.ry*f;f-=.15}while(mp&&!mp.free(x,y)&&f>.3);return{x:x,y:y,rx:q[2],ry:q[3]}})}
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(e&&!mini&&MY[id])try{start(e)}catch(x){err(x)}return e};
function start(e){var R=N.R;J.R=null;sync(R);var L=LORE[e.bid];J.hype=10;e.pt=Math.max(e.pt||0,5.8);if(R.evAt)R.evN=R.evAt.length;/* sin eventos genéricos en el reto ni encima de la despedida */if(e.bid==="saul")setCen(1);
 BO.later(e,2.7,function(){if(N.R===R&&!e.dead&&N.STORY&&N.STORY.toast)try{N.STORY.toast(["op",L.radio])}catch(x){}});
 BO.later(e,5.2,function(){if(N.R===R&&!e.dead)BO.say(e,L.yo)})}
var oPh=N.SEC.phase;N.SEC.phase=function(e){if(!e||!e.boss||!MY[e.bid])return oPh.apply(this,arguments);try{phase(e)}catch(x){err(x)}};
function phase(e){var R=N.R;sync(R);var id=e.bid,ph=e.ph,mp=R.map,zn=(ZN[id]||[])[ph-1];H.length=0;J.sema=null;J.clip=null;J.ovr=0;J.clipCd=10;J.vote=null;J.roca=null;e.tired=0;e.jNap=0;e.reflU=0;e.hide=0;
 if(id==="badbuncio")e.bot=ph>=3?1:0;if(id==="mia"&&ph>=3&&!e._tf){e._tf=1;SFX.play("miau");BO.later(e,.45,function(){G().burst(e.x,e.y-40,"#ff8fc0",20);G().burst(e.x,e.y-40,"#ffffff",14)})}
 if(id!=="saul"&&mp&&mp.zones&&mp.zones[ph-1]){var z=mp.zones[ph-1],W=document.getElementById("wipe");if(W){W.className="in";setTimeout(function(){W.className="out";setTimeout(function(){W.className=""},420)},380)}
  BO.later(e,.38,function(){if(N.R!==R)return;var P=R.P;P.x=z.x;P.y=z.y+50;P.pull=null;e.x=z.x;e.y=z.y-40;e.dash=0;if(R.arena){R.arena.x=z.x;R.arena.y=z.y;R.arena.t=0}R.cam.x=P.x-N.LW/2;R.cam.y=P.y-14-N.LH/2;
   R.E.forEach(function(q){if(!q.boss)q.dead=1});R.EB.length=0;R.HZ=(R.HZ||[]).filter(function(h){return h.k==="laser"});if(zn)N.banner(zn[0],zn[1])})}
 else if(id==="saul"){J.sph=ph;setCen(ph);if(ph===2){J.lp=50;J.rk=1;J.racha=0}var c=ctr();G().ring(c.x,c.y,c.r,"#ffd23c",.6);G().ring(c.x,c.y,c.r*.6,"#2cf5ff",.5);flash(.08);R.EB.length=0;if(ph===2)J.heat=Math.max(0,J.heat-20);BO.later(e,.6,function(){if(zn&&N.R===R)N.banner(zn[0],zn[1])})}
 BO.later(e,.75,function(){if(N.R===R&&!e.dead)SFX.music("jefe_"+id+ph)})}
var oW=N.SEC.win;N.SEC.win=function(){var r=oW.apply(this,arguments);try{var R=N.R,id=R&&R.S&&R.S.boss;if(R&&MY[id]&&R.won){var L=LORE[id];H.length=0;N.banner("¡"+D[id].n+(id==="mia"?" vencida!":" vencido!"),"«"+L.win+"»");
 setTimeout(function(){if(N.R===R&&N.STORY&&N.STORY.toast)try{N.STORY.toast(["op",L.out])}catch(x){}},700)}}catch(x){err(x)}return r};
var oKill=N.SEC.kill;N.SEC.kill=function(e){oKill.apply(this,arguments);try{onKill(e)}catch(x){err(x)}};
function onKill(e){var R=N.R;if(!R)return;sync(R);
 if(e.t==="turbinita"&&boss("badbuncio")){J.red=Math.max(0,J.red-16);R.TX.push({x:e.x,y:e.y-36,v:"-PRESION",t:.9,c:"#3dff7a"});tip("tb","¡Turbina abajo!","La presión de H2 baja")}
 else if(e.t==="tanqueh"&&!R.won){/* lo rompiste: queda fugando y truena igual, con aviso */var d=e.jHot?Math.max(.3,Math.min(.9,e.jT||.9)):.95,x=e.x,y=e.y;H.push({k:"fuga",x:x,y:y,t:0,d:d});G().tele({k:"circle",x:x,y:y,r:42,d:d,fn:function(z){boomH(z.x,z.y)}})}
 else if(boss("saul")&&J.sph>=2&&OWN.saul[e.t])J.lp-=3;
 else if(e.t==="tecnico"&&boss("badbuncio"))J.red=Math.max(0,J.red-5)
 else if(e.t==="viewer"&&boss("mia"))J.hype=Math.max(0,J.hype-3);
 else if(e.t==="dona"&&boss("mia")){J.hype=Math.max(0,J.hype-12);R.TX.push({x:e.x,y:e.y-20,v:"-HYPE",t:.8,c:"#ff8fc0"});for(var i=0;i<3;i++)G().drop("chip",e.x+rnd(-8,8),e.y+rnd(-6,6),1)}}

/* =====================================================================================
   MECÁNICAS POR CUADRO
   ===================================================================================== */
/* solo gente del jefe: en estos retos lo genérico (caza por quedarte quieto, piñatines, formaciones, tácticas) se cambia por esbirros propios */
var OWN={badbuncio:{potra1:1,potra2:1,potra3:1,tecnico:1,tanqueh:1,turbinita:1},mia:{viewer:1,dona:1,mmod:1,msub:1,mlurk:1,garabato:1},saul:{alux:1,habanerito:1,iguana:1,marquesitero:1,pokta:1}},
 FILL={badbuncio:["tecnico","potra1","potra2","potra3"],mia:["viewer","garabato","viewer","mmod"],saul:["alux","iguana","marquesitero"]};
function sweep(R,id){var ok=OWN[id],own=0,hu=0,L=null,i,q;for(i=0;i<R.E.length;i++){q=R.E[i];if(q.dead||q.boss||q.mini)continue;
  if(ok[q.t]){own++;if(!q.jOk){q.jOk=1;if(q.mod){if(q.mod==="gigante"){q.r/=1.6;q.h/=1.6}q.sc=1;q.mod=null}q.ver=0}if(q.hunter&&++hu>(R.boss?3:5)){q.dead=1;own--}}
  else if(!q.stub){if(q.hunter&&++hu>(R.boss?3:5)){q.dead=1;continue}(L||(L=[])).push(q)}}
 if(!L)return;for(i=0;i<L.length;i++){q=L[i];q.dead=1;if(R.mirror||R.won||R.over||own>=(R.boss?12:26))continue;var n=mk(pick(FILL[id]),q.x,q.y);if(n){n.jOk=1;own++}}}
/* frases sueltas: burla cuando hay silencio y comentario cuando te pega */
function voz(R,e,dt){var L=LORE[e.bid];if(J.hurT>0)J.hurT-=dt;J.tauT-=dt;if(J.tauT<=0){J.tauT=rnd(7,12);if(!R.say&&!(e.tired>0)&&!(e.trans>0)&&!(e.jNap>R.t))BO.say(e,pick(L.tau))}
 if(e.rage&&!J.rg){J.rg=1;BO.later(e,.05,function(){BO.say(e,L.rage)})}}
function tickBB(R,e,dt){var nT=0,nK=0,nP=0,nap0=e.jNap>R.t;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead)continue;if(q.t==="turbinita")nT++;else if(q.t==="tanqueh")nK++;else if(q.t==="tecnico"&&q.jP)nP++}
 if(!(e.trans>0)&&!J.ovr&&!nap0)J.red=Math.min(100,J.red+(nT*1.5+nK*1.1+nP*1.8+[0,.7,1,1.3][Math.min(3,e.ph)])*dt);
 if(nap0&&e.tired>0)e.st="nap";else if(e.st==="nap")e.st="";
 if(J.red>=100&&!J.ovr&&!nap0&&!(e.trans>0)&&!(e.tired>0)&&!(e.dash>0)&&!e.act&&!(e.hide>0)){var r=BO.run(e,{a:"fuga"},e.ph);e.pt=Math.max(e.pt,(r&&r.t)||5)}
 if(J.red>=80&&!J.ovr)tip("red80","¡Presión al 80 %!","Al 100 % casi casi mini explota… y luego se queda dormido")}
function tickMia(R,e,dt){var P=R.P;if(J.vote){J.vote.t+=dt;var vv=J.vote.v;for(var vi=0;vi<3;vi++)vv[vi]=Math.min(1,vv[vi]+dt*(vi===J.vote.w?.36:.2)*(.4+Math.random()*1.2));if(J.vote.t>1.7)vv[J.vote.w]=Math.max(vv[J.vote.w],Math.max(vv[0],vv[1],vv[2])+.02);if(J.vote.t>4)J.vote=null}if(!(e.trans>0))J.hype=Math.min(100,J.hype+(.9+e.ph*.45+count("viewer")*.18)*dt);
 if(J.shT>0){J.shT-=dt;e.sh=Math.max(e.sh||0,.15)}else if(J.hype>=100&&!(e.trans>0))hypeTrain(e);
 var c=J.clip;if(c){c.t+=dt;if(c.t>c.d)J.clip=null;else if(Math.hypot(P.x-c.x,(P.y-c.y)*1.3)<13){J.clip=null;clipIt(e)}}
 else if(!(N.AMIGOS3&&N.AMIGOS3.z())){J.clipCd=(J.clipCd==null?16:J.clipCd)-dt;if(J.clipCd<=0&&!(e.tired>0)&&!(e.trans>0))spawnClip()}}
function hypeTrain(e){J.hype=0;J.shT=6;e.hp=Math.min(e.max,e.hp+e.max*.04);N.banner("¡HYPE TRAIN!","El chat protege a Mia: escudo de corazones 6 s");BO.say(e,"¡Vavavavavaaa! ¡Graciaaas, chat!");SFX.play("logro");G().ring(e.x,e.y-40,60,"#ff8fc0",.6);if(count("viewer")<12)raidSpawn(6)}
function spawnClip(){var R=N.R,P=R.P,c=ctr(),a=Math.random()*TAU,x=P.x+Math.cos(a)*58,y=P.y+Math.sin(a)*40,dx=(x-c.x)/(c.r*.82),dy=(y-c.y)/(c.ry*.82),q=Math.hypot(dx,dy);
 if(q>1){x=c.x+dx/q*c.r*.82;y=c.y+dy/q*c.ry*.82}J.clip={x:x,y:y,t:0,d:5};J.clipCd=rnd(14,19);tip("clip","¡Botón CLIP!","Písalo y Mia se congela de pena: pégale con todo");SFX.play("elegir")}
function clipIt(e){var R=N.R;J.hype=Math.max(0,J.hype-35);e.tired=3;e.act=null;e.dash=0;e.st="";flash(.09);N.banner("¡CLIP!","Mia se quedó congelada 3 s: ¡pégale!");BO.say(e,"¡Nonononono, ese clip nooo! qwq");SFX.play("critico");G().ring(R.P.x,R.P.y-10,40,"#ffffff",.4);G().burst(e.x,e.y-50,"#ffffff",16)}
function inCen(P){for(var i=0;i<J.cen.length;i++){var c=J.cen[i],dx=(P.x-c.x)/c.rx,dy=(P.y-c.y)/c.ry;if(dx*dx+dy*dy<1)return true}var Z=N.R.HZ||[];for(var j=0;j<Z.length;j++){var h=Z[j];if(h.k==="pool"&&h.c==="#1a6a8a"&&Math.hypot(P.x-h.x,(P.y-h.y)*1.6)<h.r)return true}return false}
function tickSaul(R,e,dt){var P=R.P,cool=inCen(P),Z=R.HZ||[];
 if(cool){J.heat=Math.max(0,J.heat-34*dt);J.coolT=.4;if(J.heat<60)tip("cen","¡Qué fresco!","El cenote te baja el calor")}
 else if(!(e.trans>0)){J.heat+=[0,2,2.9,3.9][Math.min(3,e.ph)]*dt;if(R.heatT>0)J.heat+=2*dt;for(var i=0;i<Z.length;i++){var h=Z[i];if(h.k==="pool"&&h.c==="#ff5a1f"&&Math.hypot(P.x-h.x,(P.y-h.y)*1.6)<h.r){J.heat+=14*dt;break}}}
 if(J.coolT>0)J.coolT-=dt;J.heat=Math.min(100,J.heat);
 if(J.heat>=75)tip("calor","¡Bochorno!","A 45 °C te da golpe de calor: métete a un cenote");if(e.ph>=2)tickRank(R,e,dt);
 if(J.heat>=100){J.heat=25;hurtP(P.max*.1,"golpe de calor");P.slow=Math.max(P.slow||0,1.4);N.banner("¡Golpe de calor!","Busca un cenote antes de llegar a 45 °C");SFX.play("dano");G().burst(P.x,P.y-16,"#ff8a1f",16)}}
/* rankeada: la barra sube sola y cuando te pega; baja con tu daño y con sus esbirros vencidos */
var RK=["BRONCE","PLATA","ORO","DIAMANTE","GOD"],RC=["#d08a4a","#c8d0e8","#ffd23c","#8ff0ff","#ff4fd8"];
function tickRank(R,e,dt){tip("rank","¡Entró a la rankeada!","Si te pega, sube de rango; pégale tú y lo tilteas");var lost=J.hp0>0?Math.max(0,J.hp0-e.hp)/e.max:0;J.hp0=e.hp;if(e.trans>0)return;J.lp+=(1+e.ph*.35)*dt-lost*420;if(J.rk>0&&e.pt>0&&!(e.tired>0))e.pt-=dt*.07*J.rk;
 if(J.lp>=100&&J.rk>=4)J.lp=100;else if(J.lp>=100){J.lp=50;J.rk++;N.banner("¡Subió a "+RK[J.rk].toLowerCase()+"!","Saúl ataca más seguido: bájale la racha");BO.say(e,pick(["God. Subí de rango","Simón, puro arriba","gg, siguiente"]));SFX.play("logro");G().ring(e.x,e.y-40,50,RC[J.rk],.5)}
 else if(J.lp<=0&&!(e.tired>0)){J.lp=50;if(J.rk>0)J.rk--;J.racha=0;e.tired=2.8;e.act=null;e.dash=0;J.roca=null;N.banner("¡Lo tilteaste!","Perdió la partida y se quedó pasmado 3 s: pégale");BO.say(e,pick(["Nooo bro… una más y ya","Íjole, puro lag"]));SFX.play("critico")}}
var oHu=N.SEC.hurt;N.SEC.hurt=function(d){var r=oHu.apply(this,arguments);try{var R=N.R,e=R&&R.boss;if(e&&!e.dead&&MY[e.bid]){sync(R);if(e.bid==="saul"&&e.ph>=2){J.lp+=12;J.racha++}if(!(J.hurT>0)&&!(e.tired>0)&&!(e.trans>0)&&!(e.jNap>R.t)){J.hurT=7;talk(e,pick(LORE[e.bid].hur))}}}catch(x){err(x)}return r};
function sombra(h,x,y){var L=h.t<h.warn+h.d*.5?h.a:h.b;for(var i=0;i<L.length;i++)if(Math.hypot(x-L[i][0],(y-L[i][1])*1.5)<h.r+3)return true;return false}
function serpPrep(h){var c=[0],L=0,p=h.pts;for(var i=2;i<p.length;i+=2){L+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);c.push(L)}h.cum=c;h.total=L}
var SA=[0,0,0];function serpAt(h,s){var p=h.pts,c=h.cum,n=p.length;if(s<=0){SA[0]=p[0];SA[1]=p[1];SA[2]=Math.atan2(p[3]-p[1],p[2]-p[0]);return SA}
 if(s>=h.total){SA[0]=p[n-2];SA[1]=p[n-1];SA[2]=Math.atan2(p[n-1]-p[n-3],p[n-2]-p[n-4]);return SA}
 for(var i=1;i<c.length;i++)if(c[i]>=s){var k=(s-c[i-1])/((c[i]-c[i-1])||1),x0=p[i*2-2],y0=p[i*2-1],x1=p[i*2],y1=p[i*2+1];SA[0]=x0+(x1-x0)*k;SA[1]=y0+(y1-y0)*k;SA[2]=Math.atan2(y1-y0,x1-x0);return SA}return SA}
var BL=120;
function distPoly(p,x,y){var best=1e9;for(var i=2;i<p.length;i+=2){var ax=p[i-2],ay=p[i-1],bx=p[i],by=p[i+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,k=cl(((x-ax)*dx+(y-ay)*dy)/l2,0,1),ex=ax+dx*k-x,ey=ay+dy*k-y,d=Math.sqrt(ex*ex+ey*ey);if(d<best)best=d}return best}
function tickH(R,dt){var P=R.P;for(var i=H.length-1;i>=0;i--){var h=H[i],end=false;h.t+=dt;
 if(h.k==="pista"){var runT=h.run*h.laps;if(h.t>=h.warn&&h.t<=h.warn+runT&&!h.hit&&!(P.inv>0)){var dx=(P.x-h.x)/h.r,dy=(P.y-h.y)/h.ry,q=Math.hypot(dx,dy),li=Math.floor(q/h.w);
   if(li>=0&&li<h.n&&li!==h.safe){var th=h.a0+h.dir*TAU*h.laps*(h.t-h.warn)/runT,pa=Math.atan2(dy,dx);for(var j=0;j<3;j++){if(Math.abs(adiff(pa,th-h.dir*j*.22))<.2||q<.12){h.hit=1;hurtP(h.dmg,"las caballas");P.pull={x:(dx/(q||1))*150,y:(dy/(q||1))*110,t:.25};G().burst(P.x,P.y-10,"#ffd23c",10);break}}}}
  if(h.t>=h.warn&&!h.go){h.go=1;SFX.play("woosh");SFX.play("silbato");G().shake(3)}end=h.t>h.warn+runT+.3}
 else if(h.k==="graf"){if(h.t>=h.warn&&!h.on){h.on=1;SFX.play("chip");G().shake(2)}if(h.on&&h.t<h.warn+h.d&&!h.hit&&!(P.inv>0)&&distPoly(h.pts,P.x,P.y-5)<7){h.hit=1;hurtP(h.dmg,"la gráfica");G().burst(P.x,P.y-12,"#2cf5ff",10)}end=h.t>h.warn+h.d}
 else if(h.k==="viento"){var e=h.e;if(!e||e.dead)end=true;else{if(h.t>h.warn){var vx=P.x-e.x,vy=P.y-e.y,l=Math.hypot(vx,vy)||1;if(l<230&&Math.abs(adiff(Math.atan2(vy,vx),h.a))<.6)P.pull={x:Math.cos(h.a)*72,y:Math.sin(h.a)*52,t:.06}}end=h.t>h.warn+h.d}}
 else if(h.k==="serp"){if(h.t>h.warn){h.s=(h.t-h.warn)*h.spd;if(!h.hit&&!(P.inv>0)){for(var s=Math.max(0,h.s-BL);s<=Math.min(h.s,h.total);s+=8){var q2=serpAt(h,s);if(Math.hypot(P.x-q2[0],P.y-6-q2[1])<10){h.hit=1;hurtP(h.dmg,"Kukulcán");G().burst(P.x,P.y-10,"#ffd23c",12);break}}}
   if(h.s>=h.total&&!h.done){h.done=1;var q3=serpAt(h,h.total);G().burst(q3[0],q3[1],"#ffd23c",18);SFX.play("explosion",{gap:.05});if(R.EB.length<250)for(var k=0;k<10;k++)BO.bul(q3[0],q3[1],k/10*TAU,62,{s:"escama",c:k%2?"#ffd23c":"#ff8a1f",r:2,dmg:6,life:3})}}
  end=h.s>h.total+BL}
 else if(h.k==="gara"){if(h.t>=h.draw+h.hold&&!h.on){h.on=1;vive(h)}end=h.t>h.draw+h.hold+.12||h.e&&h.e.dead}
 else if(h.k==="mimir"){if(h.t>h.warn){var mx=P.x-h.x,my=P.y-h.y,ml=Math.hypot(mx,my)||1;if(ml>3){h.x+=mx/ml*17*dt;h.y+=my/ml*13*dt}if(Math.hypot(mx,my*1.5)<h.r)P.slow=Math.max(P.slow||0,.25)}end=h.t>h.warn+h.d}
 else if(h.k==="ola"){if(h.t>h.warn){if(!h.on){h.on=1;SFX.play("woosh");R.heatT=h.d}if(!sombra(h,P.x,P.y)&&!inCen(P))J.heat=Math.min(100,J.heat+15*dt);if(!h.mv&&h.t>h.warn+h.d*.5){h.mv=1;SFX.play("woosh",{gap:.1})}else if(!h.av&&h.t>h.warn+h.d*.5-1.2){h.av=1;SFX.play("aviso",{gap:.1})}}end=h.t>h.warn+h.d}
 else end=h.t>h.d;
 if(end)H.splice(i,1)}}
function tick(R,dt){sync(R);if(dt>.1)dt=.1;var sid=R.boss&&!R.boss.dead&&MY[R.boss.bid]?R.boss.bid:R.S&&MY[R.S.boss]?R.S.boss:null;if(sid&&!R.inf)sweep(R,sid);var e=R.boss&&!R.boss.dead&&MY[R.boss.bid]?R.boss:null;if(!e||R.over){if(H.length&&!e)H.length=0;J.sema=null;J.clip=null;J.vote=null;J.roca=null;return}
 voz(R,e,dt); if(e.bid==="badbuncio")tickBB(R,e,dt);else if(e.bid==="mia")tickMia(R,e,dt);else tickSaul(R,e,dt);tickH(R,dt)}
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0,r=oU.apply(this,arguments);R=N.R;if(!R||N.scr!=="game"||R.paused||R.choosing||!(R.t>t0))return r;try{tick(R,R.t-t0)}catch(x){err(x)}return r};

/* =====================================================================================
   FORMAS DE BALAS (cacheadas: un lienzo por forma y color)
   ===================================================================================== */
var BC={};
function mask(rows,col,hi){var h=rows.length,w=rows[0].length,c=cvs(w+1,h+1),g=c.getContext("2d");g.fillStyle=OL;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(rows[y][x]!==".")g.fillRect(x+1,y+1,1,1);
 for(y=0;y<h;y++)for(x=0;x<w;x++){var ch=rows[y][x];if(ch==="#"){g.fillStyle=col;g.fillRect(x,y,1,1)}else if(ch==="o"){g.fillStyle=hi||"#ffffff";g.fillRect(x,y,1,1)}}return c}
function rot(rows){var n=rows.length,o=[];for(var y=0;y<n;y++){var r="";for(var x=0;x<n;x++)r+=rows[n-1-x][y];o.push(r)}return o}
var ASP=[["o....","##...","###..","####.","....."]];for(var ri=1;ri<4;ri++)ASP.push(rot(ASP[ri-1]));
var HEART=[".##.##.","#o#####","#######",".#####.","..###..","...#..."];
function chatC(tx,c){var k="c"+tx+c;if(BC[k])return BC[k];var w=tx.length*4+5,cv=cvs(w,11),g=cv.getContext("2d");g.fillStyle=OL;g.fillRect(0,0,w,9);g.fillRect(1,9,3,2);g.fillStyle="#f4f0ff";g.fillRect(1,1,w-2,7);g.fillRect(2,8,1,2);g.fillStyle=c;g.fillRect(1,1,1,7);
 if(typeof ST!=="undefined")ST.txt(g,tx,3,2,"#1b1230");return BC[k]=cv}
function discC(kind){var k="d"+kind;if(BC[k])return BC[k];var sal=kind==="salbut",s=new PX.S(12,9,{t:sal?"#f0cc80":"#e0b060",l:"#4ab84a",o:"#ff8fc0",r:"#e8303e",b:"#3a2418"});
 s.ell(6,4.5,5.2,3.4,"t",sph(4.5,3,6,4,sal?.25:.1));if(!sal)s.ell(6,5.4,4.4,2.2,"b",flat(1),{on:1});s.dots([4,3,7,4,5,5,8,3],"l",3);s.dots([6,3,3,4.6,9,4.6],"o",3);s.dots([5,4,8,5],"r",2);return BC[k]=s.render({rim:null})}
var oShape=BO.shape;BO.shape=function(g,b,x,y,t){var s=b.s;
 if(s==="aspa"){var r=Math.floor(t*12+(b.vx>0?1:0))%4,k="a"+b.c+r,c=BC[k]||(BC[k]=mask(ASP[r],b.c));g.drawImage(c,x-2,y-2);return 1}
 if(s==="corazon"){var k2="h"+b.c,c2=BC[k2]||(BC[k2]=mask(HEART,b.c,"#ffe0ee"));g.drawImage(c2,x-3,y-3);return 1}
 if(s==="chatmsg"){var c3=chatC(b.tx||"GG",b.c);g.drawImage(c3,x-Math.floor(c3.width/2),y-5);return 1}
 if(s==="sol"){px(g,x-2,y-3,5,7,OL);px(g,x-3,y-2,7,5,OL);px(g,x-2,y-2,5,5,"#ff8a1f");px(g,x-1,y-1,3,3,"#ffd23c");px(g,x,y,1,1,"#ffffff");return 1}
 if(s==="caballa"&&N.ESB&&N.ESB.ok){g.fillStyle="rgba(8,4,20,.35)";g.fillRect(x-13,y+14,26,3);N.ESB.pinta(g,"poni"+(b.kv||1),x,y+15,t*1.15+(b.kv||0)*.13,b.vx<0);for(var pk=0;pk<3;pk++)if((Math.floor(t*14)+pk)%3)px(g,x-(b.vx<0?-(18+pk*6):20+pk*6),y+12-pk*2-Math.floor(t*14)%2,3-(pk>1?1:0),2,pk%2?"#e8dcc4":"#c8b8a0");return 1}
 if(s==="caballa"){var hf=N.heroF("potra"+(b.kv||1),"run",Math.floor(t*14+(b.kv||0))%6,0);g.fillStyle="rgba(8,4,20,.4)";g.beginPath();g.ellipse(x,y+12,8,2,0,0,TAU);g.fill();g.save();g.translate(x,y+15-hf.height);if(b.vx<0)g.scale(-1,1);g.drawImage(hf,-Math.round(hf.width/2),0);g.restore();if(Math.floor(t*14)%2)px(g,x-(b.vx<0?-12:14),y+10,3,2,"#c8b8a0");return 1}
 if(s==="llavei"){var lr=Math.floor(t*14)%2;px(g,x-3,y-3,7,7,OL);if(lr){px(g,x-2,y,5,1,"#c8ccdf");px(g,x-2,y-1,1,3,"#ffffff");px(g,x+2,y-1,1,3,"#9aa6c4")}else{px(g,x,y-2,1,5,"#c8ccdf");px(g,x-1,y-2,3,1,"#ffffff");px(g,x-1,y+2,3,1,"#9aa6c4")}return 1}
 if(s==="aire"){g.globalAlpha=.85;px(g,x-2,y,5,1,"#e8faff");px(g,x-1,y-1,3,1,"#9ae8ff");px(g,x-1,y+1,3,1,"#9ae8ff");g.globalAlpha=1;return 1}
 if(s==="piedra"){px(g,x-2,y-2,4,4,OL);px(g,x-1,y-1,3,2,"#a8a2b8");px(g,x-1,y-1,1,1,"#e0dcef");return 1}
 if(s==="achiote"){px(g,x-2,y-2,4,5,OL);px(g,x-1,y-1,2,3,"#ff5a1f");px(g,x-1,y-1,1,1,"#ffb070");return 1}
 if(s==="panucho"||s==="salbut"){var c4=discC(s);g.drawImage(c4,x-6,y-4-(Math.floor(t*8+x)%2));return 1}
 return oShape?oShape.apply(this,arguments):0};

/* =====================================================================================
   DIBUJO EN EL MUNDO (capa de piso y capa alta)
   ===================================================================================== */
var SP={};
function cenSpr(rx,ry){var k=rx+"x"+ry;if(SP[k])return SP[k];var s=new PX.S(rx*2+8,ry*2+8,{lm:"#d8c8a0",w:"#1a8a9a",dp:"#0e4a5a",sh:"#2cc8d0"}),cx=rx+4,cy=ry+4;
 s.ell(cx,cy,rx+2.5,ry+2,"lm",sph(cx-rx*.4,cy-ry*.5,rx+3,ry+3,.1));s.ell(cx,cy+.5,rx,ry,"dp",flat(1));s.ell(cx,cy+1.5,rx-2,ry-2,"w",flat(2),{on:1});s.ell(cx-rx*.15,cy-ry*.1,rx*.55,ry*.45,"sh",flat(2),{on:1});
 for(var i=0;i<7;i++){var a=i/7*TAU+.3;s.dot(cx+Math.cos(a)*(rx+2),cy+Math.sin(a)*(ry+1.5),i%2?"#a8987a":"#efe2c0")}return SP[k]=s.render({rim:null})}
function pibSpr(){if(SP.pib)return SP.pib;var s=new PX.S(32,16,{e:"#6a4428",lf:"#3a8a3a",v:"#7ad07a"});s.ell(16,9,14,6,"e",sph(12,7,15,7,.1));s.rect(9,4,14,7,"lf",sph(14,5,10,6,.15));s.rect(9,7,14,.8,"v",flat(3),{on:1});s.rect(15.6,4,.8,7,"v",flat(3),{on:1});
 s.dots([5,10,26,9,8,13,24,13],"#8a6040",3);return SP.pib=s.render({rim:null})}
function drawPista(g,h,t){var warn=h.t<h.warn,bl=Math.floor(t*8)%2,i,f;
 for(i=0;i<h.n;i++){var f0=i*h.w,f1=(i+1)*h.w,hot=i!==h.safe;g.beginPath();g.ellipse(h.x,h.y,h.r*f1,h.ry*f1,0,0,TAU);if(f0>0){g.moveTo(h.x+h.r*f0,h.y);g.ellipse(h.x,h.y,h.r*f0,h.ry*f0,0,0,TAU,true)}
  g.fillStyle=hot?(warn?(bl?"rgba(255,61,77,.3)":"rgba(255,61,77,.15)"):"rgba(255,61,77,.12)"):(warn?"rgba(61,255,122,.26)":"rgba(61,255,122,.14)");g.fill("evenodd")}
 for(i=1;i<=h.n;i++){f=i*h.w;var rx=h.r*f,ry=h.ry*f,m=Math.max(16,Math.round(rx/3));for(var s=0;s<m;s+=2){var a=s/m*TAU;px(g,h.x+Math.cos(a)*rx,h.y+Math.sin(a)*ry,2,1,"rgba(244,240,255,.75)")}}
 var fm=(h.safe+.5)*h.w,lx=h.x+(h.safe?0:-9),ly=h.y-h.ry*fm-2;if(h.safe===0){txt(g,"LIBRE",h.x-9,h.y-2,"#3dff7a")}else{txt(g,"LIBRE",lx-9,ly,"#3dff7a");txt(g,"LIBRE",h.x-9,h.y+h.ry*fm-2,"#3dff7a")}
 /* meta a cuadros sobre la línea de salida */for(var q=0;q<h.n*3;q++){var fr=q/(h.n*3),yy=h.y-h.ry*fr;px(g,h.x-2+(q%2)*2,yy-1,2,2,q%2?"#f4f0ff":OL)}}
function drawPistaTop(g,h,t){var runT=h.run*h.laps,bx=Math.round(h.x)-4,by=Math.round(h.y-h.ry-30),k=h.t/h.warn;
 px(g,bx-1,by-1,10,22,OL);px(g,bx,by,8,20,"#2a2240");px(g,bx+3,by+21,2,10,"#5a5472");
 for(var i=0;i<3;i++){var on=k>=1?(i===2):(k>i/3),col=i===2?(on?"#3dff7a":"#1a3a2a"):(on?"#ff3d4d":"#4a1a2a");px(g,bx+2,by+2+i*6,4,4,col);if(on)px(g,bx+2,by+2+i*6,1,1,"#ffffff")}
 if(k>=1&&h.t<h.warn+.6)txt(g,"ARRANCAN",bx-14,by-9,Math.floor(t*10)%2?"#3dff7a":"#ffffff");
 if(h.t<h.warn){var P=N.R.P,dx=(P.x-h.x)/h.r,dy=(P.y-h.y)/h.ry,q0=Math.hypot(dx,dy)||.01,li=Math.floor(q0/h.w);if(li!==h.safe){var sg=li>h.safe?-1:1,ux=dx/q0*sg,uy=dy/q0*sg*.7;for(var f=0;f<3;f++){var ff=16+f*5+Math.floor(t*8)%4;px(g,P.x+ux*ff-1,P.y-12+uy*ff-1,4,4,OL);px(g,P.x+ux*ff,P.y-12+uy*ff,2,2,"#3dff7a")}}return}
 if(h.t>h.warn+runT)return;var th=h.a0+h.dir*TAU*h.laps*(h.t-h.warn)/runT;
 for(var l=0;l<h.n;l++){if(l===h.safe)continue;var fm=(l+.5)*h.w;for(var j=0;j<3;j++){var aj=th-h.dir*j*.22,x=h.x+Math.cos(aj)*h.r*fm,y=h.y+Math.sin(aj)*h.ry*fm,img=N.heroF("potra"+(1+(l+j)%3),"run",Math.floor(t*14+j)%6,0),fl=-Math.sin(aj)*h.dir<0;
  g.fillStyle="rgba(8,4,20,.4)";g.beginPath();g.ellipse(x,y,7,2,0,0,TAU);g.fill();if(!(N.ESB&&N.ESB.ok&&N.ESB.pinta(g,(l%2?"poni":"potra")+(1+(l+j)%3),x,y+2,t*1.1+j*.21,fl))){g.save();g.translate(Math.round(x),Math.round(y-img.height+3));if(fl)g.scale(-1,1);g.drawImage(img,-Math.round(img.width/2),0);g.restore()}if(Math.floor(t*12+j)%2)px(g,x-Math.cos(aj)*9*h.dir,y,2,1,"#c8b8a0")}}}
function drawGraf(g,h,t){var c=h.c,p=h.pts,warn=h.t<h.warn,bl=Math.floor(t*10)%2,i;
 if(warn){var x0=Math.round(c.x-c.r*.98),y0=Math.round(c.y+c.ry*.98),y1=Math.round(c.y-c.ry*.98),x1=Math.round(c.x+c.r*.98),ax="rgba(200,240,255,.55)";
  if(!h.vert){px(g,x0,y1,1,y0-y1,ax);px(g,x0,y0,x1-x0,1,ax);for(i=x0;i<x1;i+=20)px(g,i,y0-2,1,3,ax);txt(g,"KW",x0+3,y1,"#8ff0ff");txt(g,"T",x1-4,y0-7,"#8ff0ff")}
  else{px(g,x0,y0,x1-x0,1,ax);px(g,x0,y1,1,y0-y1,ax);for(i=y1;i<y0;i+=20)px(g,x0,i,3,1,ax);txt(g,"KW",x1-8,y0-7,"#8ff0ff")}
  for(i=2;i<p.length;i+=2){var ax0=p[i-2],ay0=p[i-1],dx=p[i]-ax0,dy=p[i+1]-ay0,l=Math.hypot(dx,dy),n=Math.floor(l/3);for(var s=0;s<n;s++){var gx=ax0+dx*s/n,gy=ay0+dy*s/n;px(g,gx-4,gy-3,9,8,"rgba(255,61,77,"+(bl?.13:.07)+")");if((s+Math.floor(t*12))%3){px(g,gx,gy+1,3,2,OL);px(g,gx,gy,3,2,bl?"#ff3d4d":"#ffd23c")}}}
  for(i=0;i<p.length;i+=2){px(g,p[i]-3,p[i+1]-3,7,7,OL);px(g,p[i]-2,p[i+1]-2,5,5,"#2cf5ff");px(g,p[i]-1,p[i+1]-1,2,2,"#ffffff")}}
 else{for(i=2;i<p.length;i+=2){var bx0=p[i-2],by0=p[i-1],ex=p[i]-bx0,ey=p[i+1]-by0,L=Math.hypot(ex,ey),m=Math.ceil(L);for(var u=0;u<m;u++){var xx=bx0+ex*u/m,yy=by0+ey*u/m+(Math.random()<.15?rnd(-1,1):0);px(g,xx,yy-1,1,3,"#2cf5ff");px(g,xx,yy,1,1,"#ffffff")}}
  for(i=0;i<p.length;i+=2)px(g,p[i]-2,p[i+1]-2,5,5,"#e8ffff")}}
function drawClip(g,c,t){var x=Math.round(c.x),y=Math.round(c.y),bl=Math.floor(t*4)%2,left=1-c.t/c.d;
 g.fillStyle="rgba(8,4,20,.45)";g.beginPath();g.ellipse(x,y+3,15,4,0,0,TAU);g.fill();
 px(g,x-13,y-7,26,13,OL);px(g,x-12,y-1,24,6,"#7a1a6a");px(g,x-12,y-6,24,6,bl?"#ff4fd8":"#ff7ae6");px(g,x-12,y-6,24,1,"#ffc2f0");px(g,x-10,y-4,2,2,Math.floor(t*3)%2?"#ff3d4d":"#7a1a2a");txt(g,"CLIP",x-6,y-5,"#ffffff");
 var n=24;for(var i=0;i<n*left;i++){var a=-Math.PI/2+i/n*TAU;px(g,x+Math.cos(a)*19,y+Math.sin(a)*9,1,1,"#ffffff")}
 var ay=y-20-Math.round(Math.abs(Math.sin(t*6))*3);px(g,x-3,ay,7,1,"#ffffff");px(g,x-2,ay+1,5,1,"#ffffff");px(g,x-1,ay+2,3,1,"#ffffff");px(g,x,ay+3,1,1,"#ffffff")}
function drawCen(g,c,t){var img=cenSpr(c.rx,c.ry);g.drawImage(img,Math.round(c.x-img.width/2),Math.round(c.y-img.height/2));
 for(var i=0;i<5;i++){var a=t*.7+i*1.3,x=c.x+Math.cos(a)*c.rx*.5,y=c.y+Math.sin(a*1.3)*c.ry*.4;if(Math.floor(t*3+i)%3)px(g,x,y,2,1,"#bff8ff")}
 if(J.coolT>0&&Math.floor(t*8)%2){var P=N.R.P;px(g,P.x-6+Math.round(Math.sin(t*9)*3),P.y-2,2,1,"#bff8ff")}}
function drawPib(g,h,t){var k=h.t/h.d,img=pibSpr(),sh=k>.6&&Math.floor(t*20)%2?1:0;g.drawImage(img,Math.round(h.x-16)+sh,Math.round(h.y-10));
 for(var i=0;i<3+Math.floor(k*5);i++){var s=(t*1.1+i*.23)%1;g.globalAlpha=.55*(1-s);px(g,h.x-5+Math.sin(t*3+i*2)*5,h.y-8-s*18,2,2,"#e0d8d0");g.globalAlpha=1}}
function drawSerpPath(g,h,t){var warn=h.t<h.warn,i=0,k=warn?h.t/h.warn:1,run=Math.floor(t*14);for(var s=8;s<h.total;s+=14,i++){if(warn?s>h.total*Math.min(1,k*1.8):s<h.s-BL)continue;var q=serpAt(h,s),x=Math.round(q[0]),y=Math.round(q[1]),on=(run-i)%6===0||(run-i)%6===-0,c=warn?(on?"#ffffff":i%2?"#ffd23c":"#ff8a1f"):(i%2?"#ffd23c":"#ff8a1f");
 g.globalAlpha=warn?.95:.55;px(g,x-5,y+3,11,2,OL);px(g,x-4,y+2,9,2,c);px(g,x-3,y,7,2,c);px(g,x-2,y-1,5,1,c);px(g,x-1,y-2,3,1,c);px(g,x,y-3,1,1,c);if(warn&&Math.floor(t*8)%2)px(g,x-4,y+4,9,1,"#ff3d4d")}g.globalAlpha=1}
function drawSerp(g,h,t){if(h.t<h.warn)return;var s0=Math.min(h.s,h.total);g.save();g.globalCompositeOperation="lighter";var hq=serpAt(h,s0);g.fillStyle="rgba(255,210,60,.18)";g.beginPath();g.ellipse(hq[0],hq[1]-4,16,10,0,0,TAU);g.fill();g.restore();
 for(var j=Math.floor(BL/8);j>=1;j--){var s=h.s-j*8;if(s<0||s>h.total)continue;var q=serpAt(h,s),x=Math.round(q[0]),y=Math.round(q[1])-4,r=j>12?2:3;px(g,x-r,y-r+1,r*2+1,r*2-1,OL);px(g,x-r+1,y-r,r*2-1,r*2+1,OL);px(g,x-r+1,y-r+1,r*2-1,r*2-1,j%2?"#ffd23c":"#ff8a1f");px(g,x-r+1,y-r+1,1,1,"#fff3a8")}
 var q2=serpAt(h,s0),im=kukS(),hx=Math.round(q2[0]),hy=Math.round(q2[1])-6;g.save();g.translate(hx,hy);if(Math.cos(q2[2])<0)g.scale(-1,1);g.drawImage(im,-14,-Math.round(im.height/2));g.restore()}
function kukS(){if(SP.kuk)return SP.kuk;var s=new PX.S(30,24,{g:"#ffc83c",j:"#ff8a1f",p:"#2fbf8a",b:"#2cc8d8",r:"#e8305a",w:"#fff6e0"});
 [[9,10,1,3,"p"],[8,12,0,9,"b"],[8,13,0,15,"p"],[9,15,2,21,"r"],[12,8,6,0.8,"b"]].forEach(function(q){s.cap(q[0],q[1],q[2]+1.4,q[3]+1,1.9,q[4],sph(q[2]+2,q[3],8,6,.15))});
 s.ell(14,11,6.6,5.6,"g",sph(12,8,7.5,6.5,.12));s.cap(17,9.6,25,10.4,3,"g",sph(19,7,8,4,.1));s.cap(16,16,23.4,17,1.8,"j",sph(18,15,7,3));s.rect(17,13,8,2,"r",flat(1));
 s.dots([19,13,22,13,25,13],"w",4);s.dots([20,15,23,15],"w",3);s.ell(16.4,8.4,1.9,1.8,"w",flat(3));s.rect(16,8,2,2,OL,null,{fx:1});s.dot(16,8,"#ff3d4d");s.dots([26,9,24,8],"j",1);s.dots([11,12,12,14,10,9],"j",2);return SP.kuk=s.render({rim:"#ffd23c"})}
function drawGara(g,h,t){var a=h.s,n=a.length/2,k=cl(h.t/h.draw,0,1),m=Math.floor(n*k),bl=h.t>h.draw&&Math.floor(t*14)%2,c=h.t>h.draw?(bl?"#ff3d4d":"#ffffff"):"#ff8fc0",i;
 g.fillStyle="rgba(27,18,48,.7)";for(i=0;i<m;i++)g.fillRect(a[i*2],a[i*2+1]+1,2,2);g.fillStyle=c;for(i=0;i<m;i++)g.fillRect(a[i*2],a[i*2+1],2,2);
 if(k<1&&m>0){g.fillStyle="#ffffff";for(i=Math.max(0,m-5);i<m;i++)g.fillRect(a[i*2],a[i*2+1],2,2)}}
function drawPen(g,h,t){if(h.t>=h.draw)return;var a=h.s,i=Math.min(a.length/2-1,Math.floor(a.length/2*h.t/h.draw))*2,x=a[i],y=a[i+1];for(var k=0;k<12;k++){px(g,x+k-1,y-k-2,4,3,OL)}for(k=0;k<11;k++)px(g,x+k,y-k-1,2,1,k<2?"#1b1230":k<8?"#b07aff":"#ffffff");px(g,x,y,1,1,"#ffffff")}
function drawMimir(g,h,t){var x=Math.round(h.x),y=Math.round(h.y),i,a;if(h.t<h.warn){for(i=0;i<28;i++){a=i/28*TAU;if((i+Math.floor(t*8))%2)px(g,x+Math.cos(a)*h.r,y+Math.sin(a)*h.r*.66,2,1,"#c8c0ff")}txt(g,"ZZZ",x-6,y-3,"#c8c0ff");return}
 var img=nube(h.r),fade=Math.min(1,(h.warn+h.d-h.t)*2);g.globalAlpha=.62*fade;g.drawImage(img,x-Math.round(img.width/2),y-Math.round(img.height/2)+Math.round(Math.sin(t*2)*1.5));g.globalAlpha=fade;for(i=0;i<3;i++){var s=(t*.5+i/3)%1;g.globalAlpha=fade*(1-s);txt(g,"Z",x-12+i*11+Math.sin(t*2+i)*2,y-8-s*20,"#ffffff")}g.globalAlpha=1}
function nube(r){var k="nb"+r;if(SP[k])return SP[k];var w=r*2+8,h=Math.round(r*1.4)+8,s=new PX.S(w,h,{n:"#8a7ad8"}),cx=w/2,cy=h/2;[[-.55,.12,.42],[.5,.16,.44],[0,.2,.55],[-.24,-.24,.42],[.28,-.22,.4]].forEach(function(q){s.ell(cx+q[0]*r,cy+q[1]*r,q[2]*r,q[2]*r*.72,"n",sph(cx+q[0]*r-4,cy+q[1]*r-5,q[2]*r*1.1,q[2]*r*.85,.2))});return SP[k]=s.render({rim:null})}
function ellP(g,x,y,rx,ry){g.moveTo(x+rx,y);g.ellipse(x,y,rx,ry,0,0,TAU)}
function drawOla(g,h,t){var warn=h.t<h.warn,half=h.t>h.warn+h.d*.5,L=half?h.b:h.a,i,j,c=ctr();
 if(!warn){g.beginPath();ellP(g,c.x,c.y,c.r,c.ry);for(i=0;i<L.length;i++)ellP(g,L[i][0],L[i][1],h.r,h.r/1.5);g.fillStyle="rgba(255,150,40,"+(.2+.06*Math.sin(t*6)).toFixed(3)+")";g.fill("evenodd");
  for(i=0;i<16;i++){var wx=c.x+((i*83+t*9)%(c.r*1.8))-c.r*.9,wy=c.y+((i*47)%(c.ry*1.6))-c.ry*.8-((t*14+i*5)%12);if(!sombra(h,wx,wy)){px(g,wx+Math.round(Math.sin(t*6+i)),wy,1,4,"rgba(255,236,170,.55)")}}}
 for(i=0;i<L.length;i++){var x=Math.round(L[i][0]),y=Math.round(L[i][1]);g.fillStyle="rgba(10,18,60,.6)";g.beginPath();g.ellipse(x,y,h.r,h.r/1.5,0,0,TAU);g.fill();/* sombra de palma */for(j=0;j<7;j++){var a=j/7*TAU+Math.sin(t+i)*.06;for(var d=3;d<h.r-3;d+=2)px(g,x+Math.cos(a)*d,y+Math.sin(a)*d/1.5,3,2,"rgba(6,10,40,.55)")}
  for(j=0;j<24;j++){var b=j/24*TAU;if((j+Math.floor(t*4))%2)px(g,x+Math.cos(b)*h.r,y+Math.sin(b)*h.r/1.5,2,1,"#8ff0ff")}txt(g,"SOMBRA",x-12,y-2,warn&&Math.floor(t*6)%2?"#ffffff":"#8ff0ff")}
 if(!half&&h.av)for(i=0;i<h.b.length;i++)for(j=0;j<24;j++){var e=j/24*TAU;if((j+Math.floor(t*8))%3)px(g,h.b[i][0]+Math.cos(e)*h.r,h.b[i][1]+Math.sin(e)*h.r/1.5,2,1,"#ffd23c")}}
function drawPaso(g,h,t){var x=Math.round(h.x),y=Math.round(h.y),c=Math.floor(t*10)%2?"#ffd23c":"#ff6fe0",i=h.sd>0?1:-1;px(g,x-4,y-8,8,10,OL);px(g,x-3,y-9,6,12,OL);px(g,x-3,y-7,6,8,c);px(g,x-2,y-8,4,1,c);px(g,x-3+(i>0?1:0),y+3,5,5,OL);px(g,x-2+(i>0?1:0),y+3,3,4,c);px(g,x-2,y-7,2,2,"#ffffff")}
function piedraS(){if(SP.pd)return SP.pd;var s=new PX.S(36,28,{r:"#a8946a",m:"#6a8a4a"});s.ell(18,15,16,11.6,"r",sph(13,9,17,13,.15));s.ell(9,18,7,6,"r",sph(7,15,8,7,.05));s.ell(27,18,7,6.4,"r",sph(24,15,8,7));s.ell(13,7,6,2.4,"m",flat(3),{on:1});s.ell(25,8.6,4,2,"m",flat(2),{on:1});
 /* greca tallada */s.dots([12,14,13,14,14,14,14,15,14,16,13,16,12,16,17,14,18,14,19,14,19,15,19,16,18,16,17,16,22,14,23,14,24,14,24,15,24,16,23,16,22,16],"r",0);return SP.pd=s.render({rim:null})}
function drawRocaL(g,h){var k=cl(h.t/h.d,0,1),x=h.x0+(h.x1-h.x0)*k,y=h.y0+(h.y1-h.y0)*k-Math.sin(k*Math.PI)*46,im=piedraS();g.drawImage(im,Math.round(x-18),Math.round(y-14))}
function drawRocaE(g,t){var q=J.roca,R=N.R;if(!q||!q.e||q.e.dead)return;var k=cl((R.t-q.t0)/q.d,0,1),im=piedraS(),e=q.e,d=R.P.x<e.x?-1:1,x=e.x+d*42,y=e.y-8-k*k*66,j=k<1&&Math.floor(t*20)%2?1:0;g.fillStyle="rgba(8,4,20,.4)";g.beginPath();g.ellipse(x,e.y+2,Math.max(4,18-k*8),4,0,0,TAU);g.fill();g.drawImage(im,Math.round(x-18)+j,Math.round(y-14));if(k>.45)txt(g,k<1?"UNA MAS":"YA",x-(k<1?14:4),y-22,"#ffd23c")}
function drawFuga(g,h,t){var im=N.enF("tanqueh",Math.floor(t*12)%4,"tele"),x=Math.round(h.x),y=Math.round(h.y);g.drawImage(im,x-Math.round(im.width/2)+(Math.floor(t*24)%2),y+3-im.height);for(var i=0;i<6;i++){var s=(t*2.4+i/6)%1;g.globalAlpha=.8*(1-s);px(g,x+(i%2?6:-7)+(i%2?1:-1)*s*18,y-20-s*8,3,2,i%3?"#dff8ff":"#ffb02e")}g.globalAlpha=1}
function drawEmote(g,h,t){var k=Math.min(1,h.t/h.d),off=(1-k)*(1-k)*90,ic=N.EMO&&N.EMO.icon?N.EMO.icon(h.id,Math.floor(t*4)%2):null;if(ic)g.drawImage(ic,Math.round(h.x-9),Math.round(h.y-20-off));else{var c=BC.hE||(BC.hE=mask(HEART,"#ff4fd8"));g.drawImage(c,Math.round(h.x-3),Math.round(h.y-10-off))}}
function drawBan(g,h,t){var k=Math.min(1,h.t/h.d),x=Math.round(h.x),y=Math.round(h.y-26-(1-k)*(1-k)*60),sh=k>.85&&Math.floor(t*30)%2?1:0;
 px(g,x-1+sh,y+6,3,16,OL);px(g,x+sh,y+7,1,14,"#c8a070");px(g,x-13+sh,y-6,27,13,OL);px(g,x-12+sh,y-5,25,11,"#8a8fb0");px(g,x-12+sh,y-5,25,2,"#c8ccdf");px(g,x-12+sh,y+4,25,2,"#5a5a7a");txt(g,"BAN",x-5+sh,y-2,"#ff3d4d")}
function drawRaid(g,h,t){var R=N.R,c=R.cam,x=h.side<0?c.x+4:c.x+N.LW-10,bl=Math.floor(t*8)%2;for(var i=0;i<9;i++){var y=c.y+60+i*((N.LH-120)/8),o=Math.round(((t*30)+i*4)%8)*(h.side<0?1:-1);var col=bl?"#ff4fd8":"#b07aff";
 if(h.side<0){px(g,x+o,y,1,1,col);px(g,x+o+1,y+1,1,1,col);px(g,x+o+2,y+2,1,1,col);px(g,x+o+1,y+3,1,1,col);px(g,x+o,y+4,1,1,col)}else{px(g,x+o+2,y,1,1,col);px(g,x+o+1,y+1,1,1,col);px(g,x+o,y+2,1,1,col);px(g,x+o+1,y+3,1,1,col);px(g,x+o+2,y+4,1,1,col)}}
 txt(g,"RAID",h.side<0?x+6:x-16,c.y+N.LH/2-3,"#ffffff")}
function drawViento(g,h,t){var e=h.e;if(!e||e.dead)return;var warn=h.t<h.warn,ox=e.x,oy=e.y-30;for(var i=0;i<12;i++){var s=((t*(warn?.8:2.2))+i*.083)%1,d=24+s*190,a=h.a+((i%5)-2)*.13,x=ox+Math.cos(a)*d,y=oy+Math.sin(a)*d*.8;g.globalAlpha=(warn?.45:.85)*(1-s);px(g,x,y,warn?2:5,1,"#dff8ff")}g.globalAlpha=1;
 if(warn)for(var k=-1;k<=1;k+=2){var a2=h.a+k*.6;for(var d2=30;d2<200;d2+=8)px(g,ox+Math.cos(a2)*d2,oy+Math.sin(a2)*d2*.8,1,1,Math.floor(t*10)%2?"#ff3d4d":"#ffd23c")}}
function drawSema(g,t){var s=J.sema,R=N.R;if(!s||!s.e||s.e.dead)return;var e=s.e,k=(R.t-s.t0)/s.d,bx=Math.round(e.x+20),by=Math.round(e.y-(e.h||60)-22);px(g,bx-1,by-1,8,19,OL);px(g,bx,by,6,17,"#2a2240");px(g,bx+2,by+17,2,8,"#5a5472");
 for(var i=0;i<3;i++){var on=k>i/3,col=i===2?(on?"#3dff7a":"#1a3a2a"):(on?"#ff3d4d":"#4a1a2a");px(g,bx+1,by+1+i*5,4,4,col);if(on)px(g,bx+1,by+1+i*5,1,1,"#ffffff")}}
function drawBack(g,t){var R=N.R;if(!R||!R.boss||!MY[R.boss.bid])return;var i;
 if(R.boss.bid==="saul"){for(i=0;i<H.length;i++)if(H[i].k==="ola")drawOla(g,H[i],t);for(i=0;i<J.cen.length;i++)drawCen(g,J.cen[i],t)}
 for(i=0;i<H.length;i++){var h=H[i];if(h.k==="pista")drawPista(g,h,t);else if(h.k==="graf")drawGraf(g,h,t);else if(h.k==="pib")drawPib(g,h,t);else if(h.k==="serp")drawSerpPath(g,h,t);else if(h.k==="gara")drawGara(g,h,t);else if(h.k==="paso")drawPaso(g,h,t)}
 if(J.clip)drawClip(g,J.clip,t)}
function drawTop(g,t){var R=N.R;if(!R)return;var e=R.boss&&!R.boss.dead&&MY[R.boss.bid]?R.boss:null,i,q;
 for(i=0;i<R.E.length;i++){q=R.E[i];if(q.dead)continue;
  if(q.t==="turbinita"&&e&&e.bid==="badbuncio"){var x0=q.x,y0=q.y-22,x1=e.x,y1=e.y-46,L=Math.hypot(x1-x0,y1-y0),n=Math.floor(L/6);g.globalAlpha=.4;for(var s=0;s<n;s++)px(g,x0+(x1-x0)*s/n,y0+(y1-y0)*s/n,1,1,"#2cf5ff");g.globalAlpha=1;var u=(t*1.4+i*.37)%1;px(g,x0+(x1-x0)*u-1,y0+(y1-y0)*u-1,3,3,"#ffffff");
   if(q.st==="tele"&&q.jGa!=null)for(var w=0;w<5;w++){var ss=((t*1.6)+w*.2)%1,dd=12+ss*120,aa=q.jGa+(w-2)*.14;g.globalAlpha=.7*(1-ss);px(g,q.x+Math.cos(aa)*dd,q.y-18+Math.sin(aa)*dd*.8,3,1,"#dff8ff");g.globalAlpha=1}}
  else if(q.t==="tanqueh"){var hot=q.jHot;for(var z=0;z<(hot?5:2);z++){var zs=(t*(hot?2.2:.8)+z/(hot?5:2)+q.x*.01)%1;g.globalAlpha=(hot?.8:.45)*(1-zs);px(g,q.x-7-zs*12,q.y-19-zs*7+Math.sin(z*2+t*3)*2,2,2,hot?"#ffd23c":"#c8f4ff")}g.globalAlpha=1}
  else if(q.t==="tecnico"&&q.jP){var fx=Math.floor(t*6)%3;px(g,q.x-1,q.y-28-fx,3,1,"#8ff0ff");px(g,q.x,q.y-29-fx,1,3,"#8ff0ff")}
  else if(q.t==="alux"&&q.hide>0){if(Math.floor(t*3+q.x*.1)%6){px(g,q.x-3,q.y-11,1,1,"#ffd23c");px(g,q.x+2,q.y-11,1,1,"#ffd23c")}}
  else if(q.t==="dona"&&e&&e.bid==="mia"&&Math.floor(t*6+i)%3===0)px(g,q.x-Math.cos(Math.atan2(e.y-q.y,e.x-q.x))*8,q.y-8,1,1,"#ffd23c")}
 if(!e)return;
 for(i=0;i<H.length;i++){var h=H[i];if(h.k==="pista")drawPistaTop(g,h,t);else if(h.k==="serp")drawSerp(g,h,t);else if(h.k==="emote")drawEmote(g,h,t);else if(h.k==="ban")drawBan(g,h,t);else if(h.k==="raid")drawRaid(g,h,t);else if(h.k==="viento")drawViento(g,h,t);else if(h.k==="gara")drawPen(g,h,t);else if(h.k==="mimir")drawMimir(g,h,t);else if(h.k==="roca")drawRocaL(g,h);else if(h.k==="fuga")drawFuga(g,h,t)}
 drawSema(g,t);drawRocaE(g,t);
 if(e.jNap>R.t&&e.tired>0)for(i=0;i<3;i++){var zz=(t*.6+i/3)%1;g.globalAlpha=1-zz;var zx=Math.round(e.x-20-zz*8+Math.sin(t*2+i)*2),zy=Math.round(e.y-34-zz*30);px(g,zx-1,zy-1,5,7,OL);txt(g,"Z",zx,zy,"#c8d4ff");g.globalAlpha=1}
 if(e.bid==="mia"&&J.shT>0){var hc=BC.hS||(BC.hS=mask(HEART,"#ff4fd8"));for(var k=0;k<6;k++){var an=t*2.2+k/6*TAU;g.drawImage(hc,Math.round(e.x+Math.cos(an)*28-3),Math.round(e.y-44+Math.sin(an)*14-3))}}
 if(e.bid==="saul"&&J.heat>60){var P=R.P;for(var m=0;m<2;m++){var dy=((t*24)+m*7)%12;px(g,P.x+(m?7:-8),P.y-36+dy,1,2,"#8ff0ff")}}}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined;try{if(top)drawTop(g,t);else drawBack(g,t)}catch(x){err(x)}return r};

/* ---------- piso de la arena de Saúl: cambia en cada fase (mosaico de pasta, piedra de cenote, Chichén Itzá) ---------- */
var FLR={};function floorImg(ph){if(FLR[ph])return FLR[ph];var W=448,Hh=320,c=cvs(W,Hh),g=c.getContext("2d"),x,y;
 if(ph===1){for(y=0;y<Hh;y+=16)for(x=0;x<W;x+=16){px(g,x,y,16,16,"#d9c9a3");px(g,x,y,16,1,"#b8a880");px(g,x,y,1,16,"#b8a880");px(g,x+6,y+3,4,10,"#a8553a");px(g,x+3,y+6,10,4,"#a8553a");px(g,x+7,y+7,2,2,"#e8d8b0");px(g,x+1,y+1,2,2,"#3a7a5a");px(g,x+13,y+1,2,2,"#3a7a5a");px(g,x+1,y+13,2,2,"#3a7a5a");px(g,x+13,y+13,2,2,"#3a7a5a")}}
 else if(ph===2){for(y=0;y<Hh;y+=12)for(x=(y/12)%2?-10:0;x<W;x+=20){var v=(x*7+y*13)%5;px(g,x,y,20,12,["#b8ac8e","#ab9f82","#c2b696","#a89c80","#b4a688"][v]);px(g,x,y,20,1,"#d4c8a8");px(g,x,y+11,20,1,"#8a7e64")}
  for(var r=0;r<9;r++){var rx=(r*97)%W,ry=(r*61)%Hh;for(var s=0;s<30;s++)px(g,rx+Math.sin(s*.5+r)*6+s,ry+s*.6,1,1,"#4a7a3a")}}
 else{for(y=0;y<Hh;y+=14)for(x=(y/14)%2?-12:0;x<W;x+=24){px(g,x,y,24,14,(x+y)%3?"#a8946a":"#9c8860");px(g,x,y,24,2,"#c8b48a");px(g,x,y+13,24,1,"#6a5a3a");px(g,x,y,1,14,"#7a6a48")}
  for(var k=0;k<4;k++){var gx=W/2-48+k*24,gy=Hh/2-6;px(g,gx,gy,16,12,"#7a6a48");px(g,gx+2,gy+2,12,8,"#c8b48a");px(g,gx+5,gy+4,2,2,"#5a4a30");px(g,gx+9,gy+4,2,2,"#5a4a30")}}
 return FLR[ph]=c}
function floorSaul(g,t){var R=N.R,A=R&&R.arena,e=boss("saul");if(!A||!e||A.e!==e)return;var k=Math.min(1,A.t/.9);if(k<.05)return;var img=floorImg(J.sph||1);
 g.save();g.beginPath();g.ellipse(A.x,A.y,Math.max(1,A.r*k),Math.max(1,A.ry*k),0,0,TAU);g.clip();g.globalAlpha=.62;g.drawImage(img,Math.round(A.x-img.width/2),Math.round(A.y-img.height/2));g.globalAlpha=1;
 if(J.sph===3){/* sombra del equinoccio: triángulos de luz bajando por el borde izquierdo */for(var i=0;i<7;i++){var a=Math.PI*.62+i*.11,x=A.x+Math.cos(a)*A.r*.9,y=A.y+Math.sin(a)*A.ry*.9,on=Math.floor(t*3-i)%7<4;if(!on)continue;px(g,x-4,y+2,9,1,"#ffd23c");px(g,x-3,y+1,7,1,"#ffd23c");px(g,x-2,y,5,1,"#ffe88a");px(g,x-1,y-1,3,1,"#ffe88a");px(g,x,y-2,1,1,"#ffffff")}}
 g.restore()}
if(N.BIG&&N.BIG.drawBack){var oBD=N.BIG.drawBack;N.BIG.drawBack=function(g,t){try{floorSaul(g,t)}catch(x){err(x)}return oBD.apply(this,arguments)}}

/* ---------- capa de pantalla: medidor de la mecánica y atmósfera ---------- */
/* en sala el medidor se va a la izquierda para no tapar las tarjetas de tus amigos */
var GX=0,GW=124,GY=58,GB={t:0};
/* en solitario va pegado arriba de la barra de vida del jefe: así nada le tapa la cara */
function lugarM(LW,LH){var n=performance.now();if(n-GB.t<400&&GB.LW===LW)return;GB.t=n;GB.LW=LW;var b=document.querySelector('#hud .bossbar:not([hidden])'),k=LW/Math.max(1,innerWidth);if(!b){GB.x=null;return}var r=b.getBoundingClientRect();if(!r.width){GB.x=null;return}GB.s=innerWidth/LW<1.9?2:1;GB.w=Math.min(150,Math.floor(r.width*k/GB.s));GB.x=Math.round((r.left+r.width/2)*k/GB.s-GB.w/2);var lb=b.querySelector("b"),lr=lb&&lb.getBoundingClientRect(),tp=lr&&lr.height?Math.min(r.top,lr.top):r.top;GB.y=Math.floor(tp*k/GB.s)-14}
function gauge(g,LW,label,v,c1,c2,warnTxt,t,deg){var w=GW,x=GX,y=GY,bl=Math.floor(t*5)%2,bx=x+26,bw=w-30,f=Math.round(bw*cl(v/100,0,1));
 px(g,x-2,y-2,w+4,13,"rgba(11,8,32,.84)");px(g,x-2,y-2,w+4,1,c1);txt(g,label,x+1,y+2,c1);if(deg){var dx=x+1+String(label).length*4;px(g,dx,y+1,2,2,c1);txt(g,"C",dx+3,y+2,c1)}
 px(g,bx,y+1,bw,7,"#241a3a");if(f>0){px(g,bx,y+1,f,7,v>=80?(bl?c2:c1):c1);px(g,bx,y+1,f,2,"rgba(255,255,255,.35)")}for(var i=1;i<10;i++)px(g,bx+Math.round(bw*i/10),y+1,1,7,"rgba(11,8,32,.55)");
 if(v>=80&&bl&&warnTxt)txt(g,warnTxt,Math.round(GX+GW/2-warnTxt.length*2),GB.ar?y-9:y+13,c2)}
function overlay(g,LW,LH,t){var R=N.R;if(!R||R.over||R.won)return;var e=R.boss&&!R.boss.dead&&MY[R.boss.bid]?R.boss:null;if(!e)return;sync(R);GW=R.coop?112:124;GX=R.coop?4:Math.round(LW/2-62);GY=58;lugarM(LW,LH);if(GB.x!=null){GX=GB.x;GW=GB.w;GY=GB.y}var ab=GB.x==null?1:-1,es=ab<0&&GB.s===2;GB.ar=ab<0;function chico(f){if(!es)return f();g.save();g.scale(2,2);try{f()}finally{g.restore()}}
 if(e.bid==="badbuncio"){chico(function(){gauge(g,LW,"H2",J.red,"#8ff0ff","#ff3d4d","CASI MINI EXPLOTA",t)})}
 else if(e.bid==="mia"){chico(function(){gauge(g,LW,"HYPE",J.hype,"#ff8fc0","#ff4fd8","HYPE TRAIN",t);if(J.shT>0)txt(g,"ESCUDO "+Math.ceil(J.shT),Math.round(GX+GW/2-20),GY+13*ab-(ab<0?-4:0),"#ff8fc0");if(J.vote)urna(g,LW,t)})}
 else{var tc=Math.round(30+J.heat*.15);if(J.heat>0){g.fillStyle="rgba(255,120,30,"+(J.heat/100*.12).toFixed(3)+")";g.fillRect(0,0,LW,LH)}
  if(J.sph===3){var gr=g.createLinearGradient(0,0,0,LH*.5);gr.addColorStop(0,"rgba(255,140,40,.16)");gr.addColorStop(1,"rgba(255,140,40,0)");g.fillStyle=gr;g.fillRect(0,0,LW,LH*.5)}
  if(J.heat>70&&!(N.S.opts&&N.S.opts.rm)){g.fillStyle="rgba(255,220,160,.18)";for(var i=0;i<18;i++){var hx=(i*53+t*8)%LW,hy=((i*97)-t*26)%LH;px(g,hx+Math.sin(t*5+i)*2,(hy+LH)%LH,1,4)}}
  chico(function(){gauge(g,LW,String(tc),J.heat,J.heat>=60?"#ffb02e":"#ffd23c","#ff3d4d",e.ph>=2?"":"GOLPE DE CALOR",t,1);
  if(e.ph>=2){var c=RC[J.rk],x=GX,y=GY+13*ab,w=cl(J.lp/100,0,1);px(g,x-2,y-2,GW+4,13,"rgba(11,8,32,.84)");px(g,x+2,y+1,3,3,c);px(g,x+1,y+4,5,1,c);px(g,x+3,y+5,1,2,c);txt(g,RK[J.rk],x+9,y+2,c);var bx=x+44,bw=GW-44;px(g,bx,y+1,bw,7,"#241a3a");px(g,bx,y+1,Math.round(bw*w),7,c);px(g,bx,y+1,Math.round(bw*w),2,"rgba(255,255,255,.4)");px(g,bx+bw/2,y+1,1,7,"rgba(11,8,32,.6)");if(J.racha>1)txt(g,"RACHA X"+Math.min(99,J.racha),x+44,ab<0?y-9:y+13,"#ff8a1f")}})}}
/* urna del chat: tres barras que suben */
function urna(g,LW,t){var v=J.vote,x=GX,y=GB.ar?GY-46:84,bw=GW-52;px(g,x-2,y-2,GW+4,40,"rgba(11,8,32,.88)");px(g,x-2,y-2,GW+4,1,"#ff4fd8");txt(g,"EL CHAT VOTA",x+38,y+1,Math.floor(t*4)%2?"#ffffff":"#ff8fc0");for(var i=0;i<3;i++){var yy=y+10+i*9,win=v.t>1.9&&i===v.w,c=win?"#ffd23c":["#ff8fc0","#3dff7a","#b07aff"][i];px(g,x+50,yy,bw,6,"#241a3a");px(g,x+50,yy,Math.round(bw*Math.min(1,v.v[i])),6,c);txt(g,VOTO[i][0],x+1,yy+1,c)}}
if(N.FX2&&N.FX2.overlay){var oOv=N.FX2.overlay;N.FX2.overlay=function(g,LW,LH,t){var r=oOv.apply(this,arguments);try{overlay(g,LW,LH,t)}catch(x){err(x)}return r}}

/* =====================================================================================
   CÓDICE, POZOS DE CADA RETO Y LIMPIEZA DE FRASES
   ===================================================================================== */
if(N.CODEX){var oCB=N.CODEX.bugs;N.CODEX.bugs=function(){var L=oCB.apply(this,arguments);L.forEach(function(b){var c=CX[b.id];if(c){b.n=c[0];b.d=c[1];b.w=c[2]}});return L};
 var oBs=N.CODEX.bosses;N.CODEX.bosses=function(){var L=oBs.apply(this,arguments);L.forEach(function(b){var l=LORE[b.id];if(l){b.sec=true;b.w=b.w+"<br><small>"+l.cx+"</small>"}});return L};
 var oNm=N.CODEX.name;N.CODEX.name=function(id){return CX[id]?CX[id][0]:oNm.apply(this,arguments)}}
/* antes del jefe también sale pura gente suya (sin élites, tácticas ni genéricos) */
N.STAGES.forEach(function(s){var L=s.secret==="bb"?["tecnico","potra1","potra2","potra3","tecnico"]:s.secret==="mia"?["viewer","garabato","mmod","mlurk","viewer"]:s.secret==="saul"?["alux","iguana","marquesitero","habanerito","alux"]:null;if(L){s.base=L;s.ex=L.slice(0,3);s.noTac=1;s.noElite=1}});
/* caballa dormida: el mismo sprite acostado (giro exacto de 90°, sin mixels) */
var DOR={};function acostado(src){var k=src.width+"x"+src.height;if(DOR[k])return DOR[k];var w=src.width,h=src.height,c=cvs(h,w),g=c.getContext("2d");g.translate(0,w);g.rotate(-Math.PI/2);g.imageSmoothingEnabled=false;g.drawImage(src,0,0);
 var d=g.getImageData(0,0,h,w).data,x0=h,x1=0,y0=w,y1=0;for(var y=0;y<w;y++)for(var x=0;x<h;x++)if(d[(y*h+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<x0)return src;var o=cvs(x1-x0+1,y1-y0+1);o.getContext("2d").drawImage(c,-x0,-y0);return DOR[k]=o}
var oBF=N.bossF;N.bossF=function(id,an,f,bot,sw){if(id==="badbuncio"&&N.scr==="game"){var e=boss("badbuncio");if(e&&e.jNap>N.R.t&&e.tired>0)return acostado(oBF.call(this,id,"idle",0,0,0))}return oBF.apply(this,arguments)};
/* el mural del reto de Badbuncio usa su frase nueva */
var MD=N.MAP.DEFS&&N.MAP.DEFS.secretoBB;if(MD&&MD.make){var oMk=MD.make;MD.make=function(m,K,r){oMk.apply(this,arguments);if(!m.anims)return;m.anims=m.anims.map(function(f){return function(g,t){var S0=typeof ST!=="undefined"?ST:null,o=S0&&S0.txt;if(o)S0.txt=function(gg,s){if(s==="POBRE WEI")return o.call(this,gg,"A JALAR",arguments[2],arguments[3],arguments[4]);return o.apply(this,arguments)};try{f(g,t)}finally{if(o)S0.txt=o}}})}}
})(N);
