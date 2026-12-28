/* NEONIA · Jefes del barrio 2.0 y enemigos con más personalidad
   Reglas de diseño (con apoyo de tres artículos sobre fases, legibilidad y jefes de bullet hell):
   · Cada ataque se anuncia con forma propia (zona roja que parpadea, carril con flechas, línea punteada, sombra que crece).
   · Las fases escalan densidad y velocidad con el MISMO vocabulario y abren con su ataque nuevo; nada de azar puro.
   · Ventanas de castigo claras: cancelar la descarga del Virus, interrumpir la regeneración del Ajolote, tumbar satélites o velas.
   · La arena cambia con el tema (baches que se quedan, cuerdas de lucha, bandas, canastillas que giran) y cada jefe tiene voz.
   Cada jefe normal: tema, 3 fases con cambio visible, 4+ ataques con aviso, 1–2 esbirros propios con arte nativo (motor PX),
   una mecánica memorable, intro por Radio Faro, frases por fase y despedida. Límite de balas y de esbirros para no saturar.
   Multijugador (mundo compartido): los esbirros salen con N.G.spawn (en invitados es un "stub" muerto y se ignora);
   el estado vive en campos primitivos y los tiempos usan el reloj de la partida (R.t), nunca el del celular.
   Bonus: telegrafía legible por familia en los enemigos normales (embestidores, tiradores, jaladores, emboscadores). */
(function(N){"use strict";
var BO=N.BOSS;if(!BO||!BO.A||!BO.D||typeof PX==="undefined"||typeof EN==="undefined"||!EN.E)return;
var A=BO.A,D=BO.D,TAU=Math.PI*2,K="#1b1230",W="#f4f0ff",sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
var J=N.J2={H:[],tq:[],tqT:0,R:null,trk:[],bye:null,seen:{}};
function R_(){return N.R}function G(){return N.G}
function rnd(a,b){return a+Math.random()*(b-a)}function pick(a){return a[Math.floor(Math.random()*a.length)]}
function cl(v,a,b){return v<a?a:v>b?b:v}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function snd(n,o){try{SFX.play(n,o)}catch(x){}}
function later(e,d,fn){BO.later(e,d,function(){if(!e.dead)fn()})}
function say(e,t){if(e&&!e.dead)BO.say(e,t)}
var CAP=96;/* balas enemigas máximas que generan estos ataques */
function bul(x,y,a,s,o){var R=R_();if(!R||R.EB.length>CAP)return null;return BO.bul(x,y,a,s,o)}
function ar(){var R=R_(),Q=R.arena;if(Q&&Q.e&&!Q.e.dead)return Q;var P=R.P;return{x:P.x,y:P.y,r:170,ry:120}}
function pred(t){var R=R_();return N.AI&&N.AI.predict&&R.pm?N.AI.predict(t):[R.P.x,R.P.y]}
function inAr(x,y,m){var Q=ar();m=m||14;if(N.FORMA&&Q.esc){var o={x:x,y:y};N.FORMA.lim(Q,o,m);return[o.x,o.y]}var dx=(x-Q.x)/(Q.r-m),dy=(y-Q.y)/(Q.ry-m*.7),q=Math.hypot(dx,dy);if(q>1){x=Q.x+dx/q*(Q.r-m);y=Q.y+dy/q*(Q.ry-m*.7)}return[x,y]}
function hitP(dmg,src){var R=R_();if(!R||R.won||R.over||R.P.inv>0)return 0;G().hurt(dmg,src);return 1}
function tele(o){return G().tele(o)}
function boss(){var R=R_();return R&&R.boss&&!R.boss.dead?R.boss:null}
function blast(x,y,r,dmg,c){var P=R_().P;G().burst(x,y-4,c||"#ff9a4d",10);G().ring(x,y,r,c||"#ff9a4d",.3);snd("explosion",{gap:.12});if(Math.hypot(P.x-x,(P.y-y)/.7)<r+4)hitP(dmg,"una explosión")}
function first(k,t,d){if(J.seen[k])return;J.seen[k]=1;N.banner(t,d)}

/* ======================= 1 · ESBIRROS (arte nativo PX + estadísticas) ======================= */
function eye2(s,x,y,c){s.dot(x,y,"#ffffff").dot(x+1,y,c||K)}
var MIN={
 conito:{n:"Conito Rebelde",d:"Esbirro del Rey Bache: se agacha, marca dónde cae y brinca encima.",w:14,h:18,b:"j_hop",st:[16,0,8,7,1,"j_hop"],jw:.5,jl:64,
  draw:function(s,f,st){var c=st==="tele",y=c?3:(f%2?-1:0);s.rect(1,15,12,3,"#3a3450",flat(1));s.poly([7,y,12.4,15,1.6,15],"#ff7a1f",sph(5,5+y,8,11,.2));
   s.rect(0,5+y,14,2,"#f4f0ff",flat(3),{on:1});s.rect(0,9+y,14,2,"#f4f0ff",flat(3),{on:1});eye2(s,4,12,K);eye2(s,8,12,K);if(c)s.dots([4,11,9,11],K)}},
 dulcito:{n:"Dulcito Glitch",d:"Esbirro de la Piñatota: corre hacia ti, tiembla y revienta en colación.",w:18,h:12,b:"j_pop",st:[14,48,6,7,1,"j_pop"],pn:6,pr:22,pc:"#ff4fd8",pb:"colacion",
  draw:function(s,f,st){var t=st==="tele",w=f%2;s.poly([0,1+w,5.5,6,0,11-w],"#ffd23c",sph(2,4,5,6,.2));s.poly([18,1+w,12.5,6,18,11-w],"#ffd23c",sph(15,4,5,6,.2));
   s.ell(9,6,5.2,4.6,t?"#ffe0f4":"#ff4fd8",sph(7,4,6,6,.15));if(!t)s.dots([6,3,7,4,8,5,10,7,11,8,9,2,10,3,11,4,12,5],"#ffd23c",3);eye2(s,7,6);eye2(s,10,6);if(t)s.dots([7,5,11,5],K)}},
 satelitin:{n:"Satelitín",d:"Esbirro de Antenón: gira a su alrededor y le hace escudo. Tíralo.",w:32,h:22,b:"j_orbit",st:[38,0,0,11,3,"j_orbit"],fly:1,
  draw:function(s,f,st){var t=st==="tele";[0,21].forEach(function(x){s.rect(x+.5,8,10,8,"#2c5aff",flat(2));s.rect(x+.5,8,10,2,"#7aa0ff",flat(3),{on:1});for(var i=0;i<3;i++)s.rect(x+3+i*3,8,1,8,"#16247a",flat(1),{on:1});s.rect(x+.5,12,10,1,"#16247a",flat(1),{on:1})});
   s.rect(11,7,10,11,"#c0c8e0",cyl(15,5.5,6,19));s.rect(11,15,10,1,"#5a6280",flat(1),{on:1});s.ell(16,5,6,2.6,"#e8eef8",sph(14,4,6,3,.2));s.ell(16,5,3.4,1.2,"#7a84a8",flat(1),{nol:1});s.cap(16,5,16,1,.6,"#9aa6c4",2);s.ell(16,1.4,1.4,1.4,t?"#ff3d4d":(f%2?"#3dff7a":"#1fb86a"),flat(3));
   s.rect(13,10,6,3,t?"#ff3d4d":"#1b2a5a",flat(2),{on:1});s.dots(t?[14,11,17,11]:[14,10,15,10,17,11],t?"#ffffff":"#2cf5ff");s.dots([13,20,16,21,19,20],f%2?"#2cf5ff":"#ff8a1f")}},
 vagoncito:{n:"Vagoncito",d:"Esbirro del Gusano Tren: va enganchado; si se suelta, embiste en línea recta.",w:42,h:31,b:"j_seg",st:[55,0,10,15,3,"j_seg"],gap:37,gap0:54,rc:{2:{"#28d8a8":"#1690a8","#127a6a":"#0e4a6a"},3:{"#28d8a8":"#b8283a","#127a6a":"#5a1426","#e8eef8":"#ffd8b0"}},
  draw:function(s,f,st){var t=st==="tele",b=f%2;s.rect(0,18,42,3,"#5a6280",flat(1));s.rect(2,3,38,20,"#28d8a8",cyl(21,20,2,24));s.rect(2,2,38,4,"#e8eef8",cyl(18,20,2,6));s.rect(2,16,38,2,"#f4f6ff",flat(3),{on:1});s.rect(2,21,38,2,"#127a6a",flat(1),{on:1});
   for(var i=0;i<3;i++){var x=5+i*12;s.rect(x,8,8,6,t?"#8a1a2a":"#16244a",flat(2),{on:1});s.rect(x,8,3,1,t?"#ffd0d0":"#8ff0ff",flat(3),{on:1});s.rect(x,9,1,2,t?"#ff8a8a":"#5ac8e8",flat(3),{on:1})}
   if(t){s.rect(7,10,4,3,"#ff3d4d",flat(3),{on:1});s.rect(31,10,4,3,"#ff3d4d",flat(3),{on:1})}else{s.dots([18,11,22,11],"#ffd23c");s.dots([19,13,20,13,21,13],"#5ac8e8")}
   [9,33].forEach(function(x){s.ell(x,26,4,4,"#3a3450",sph(x-1,25,4,4));s.ell(x,26,1.6,1.6,"#9aa6c4",flat(3),{nol:1});s.dot(x+(b?1:-1),26,K)})}},
 archivito:{n:"Archivito.exe",d:"Esbirro del Virus Rey: archivo corrupto que parpadea y se teletransporta hacia ti.",w:14,h:16,b:"j_glitch",st:[12,52,6,7,1,"j_glitch"],
  draw:function(s,f,st){var t=st==="tele",o=t?1:0;s.poly([1+o,1,9+o,1,12+o,4,12+o,13,1+o,13],"#e8eef8",cyl(6,6,1,13));s.poly([9+o,1,12+o,4,9+o,4],"#9aa6c4",flat(1));
   s.rect(3+o,8,7,1,"#3dff7a",flat(3),{on:1});s.rect(3+o,10,5,1,t?"#ff4fd8":"#3dff7a",flat(3),{on:1});eye2(s,3+o,5);eye2(s,7+o,5);var l=f%2;s.dots([4,14+l,9,15-l],"#2a2440")}},
 popupcito:{n:"Ventanita Pop-up",d:"Esbirro del Virus Rey: no se mueve; avisa en rojo y dispara equis en cruz.",w:24,h:18,b:"j_popup",st:[24,0,0,10,2,"j_popup"],fly:1,
  draw:function(s,f,st){var t=st==="tele";s.rect(0,0,24,17,"#d8dcf0",flat(3));s.rect(0,0,24,4,"#3a5aff",flat(2),{on:1});s.rect(19,0,5,4,"#ff3d4d",flat(2),{on:1});s.dots([20,1,22,1,21,2,20,3,22,3],"#ffffff");
   s.rect(2,6,20,9,t?"#ff3d4d":"#f4f6ff",flat(t?2:4),{on:1});s.poly([6,7,9.5,13,2.5,13],"#ffd23c",flat(3));s.dots([6,9,6,10,6,12],K);s.rect(11,8,9,1,"#9aa6c4",flat(2),{on:1});s.rect(11,10,7,1,"#9aa6c4",flat(2),{on:1});s.rect(11,12,8,1,"#9aa6c4",flat(2),{on:1})}},
 canastilla:{n:"Canastilla Suelta",d:"Esbirro de la Rueda Loca: se desprende y rueda rebotando en la orilla.",w:20,h:22,b:"j_rollb",st:[22,0,9,10,2,"j_rollb"],
  draw:function(s,f){var c=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"][f%4],y=f%2;s.poly([1,7+y,10,1+y,19,7+y],"#ff3d4d",sph(7,3,9,5,.2));s.rect(3,7+y,14,10,c,cyl(10,7,7,17));s.rect(5,9+y,10,4,"#1b2a5a",flat(2),{on:1});s.dots([6,10+y,7,10+y,11,10+y,12,10+y],"#ffd23c");s.dots([7,11+y,12,11+y],K);s.rect(2,17+y,16,2,"#3a3450",flat(1));s.ell(6,20,1.6,1.6,"#9aa6c4",flat(2));s.ell(14,20,1.6,1.6,"#9aa6c4",flat(2))}},
 velita:{n:"Velita del Recuerdo",d:"Esbirro de la Catrina: mientras arda, la protege con pétalos. Apágala.",w:12,h:24,b:"j_still",st:[44,0,0,8,4,"j_still"],
  draw:function(s,f){var h=[0,1,0,-1][f%4];s.rect(1,19,10,4,"#8a5a2a",cyl(6,5,19,23));s.dots([2,19,5,19,9,19],"#ff8a1f",3);s.rect(3,9,6,11,"#f4ecd6",cyl(6,3,9,20));s.dots([3,10,3,11,8,12],"#fff8e8");
   s.poly([6,1-h,8.6,6,6,9,3.4,6],"#ff8a1f",sph(5,4,3,4,.3),{nol:1});s.ell(6,6,1.3,2,"#fff3a8",flat(4),{nol:1})}},
 calaquita:{n:"Calaquita de Azúcar",d:"Esbirro de la Catrina: brinca con su flor de cempasúchil; marca dónde cae.",w:16,h:17,b:"j_hop",st:[14,0,7,7,1,"j_hop"],jw:.45,jl:58,
  draw:function(s,f,st){var y=st==="tele"?2:(f%2?-1:0);s.ell(8,9+y,6,5.4,"#f4ecf8",sph(6,7+y,7,6,.2));s.rect(5,13+y,6,3,"#f4ecf8",cyl(8,3,13,16));s.ell(5.5,9+y,1.8,1.8,"#ff4fd8",flat(2));s.ell(10.5,9+y,1.8,1.8,"#2cf5ff",flat(2));
   s.dot(5,9+y,K).dot(10,9+y,K);s.dots([8,11+y],K);s.dots([6,15+y,8,15+y,10,15+y],"#9a6aa0");s.ell(8,3+y,2.6,1.8,"#ff8a1f",sph(7,2+y,3,2,.3));s.dot(8,3+y,"#ffd23c",4)}},
 rudito:{n:"Rudito con Silla",d:"Esbirro del Enmascarado: levanta la silla, marca el piso y se avienta.",w:18,h:24,b:"j_hop",st:[26,0,10,8,2,"j_hop"],jw:.7,jl:80,jd:150,
  draw:function(s,f,st){var t=st==="tele",l=f%2;s.cap(7,18,6-l,23,1.1,"#2c5aff",1);s.cap(11,18,12+l,23,1.1,"#2c5aff",1);s.rect(5,15,8,4,"#2c5aff",flat(2));s.ell(9,12,4.6,4,"#c8946a",sph(8,10,5,5,.2));
   s.ell(9,6,3.6,3.6,"#ff3d4d",sph(8,5,4,4,.2));s.dots([7,6,11,6],"#ffffff");s.dots([8,6,10,6],K);s.dots([9,3,9,4],"#ffd23c");
   if(t){s.rect(3,0,12,2,"#9aa6c4",flat(3));s.rect(4,2,1,3,"#9aa6c4",2);s.rect(13,2,1,3,"#9aa6c4",2);s.cap(5,9,4,3,.9,"#c8946a",2);s.cap(13,9,14,3,.9,"#c8946a",2)}else{s.rect(14,9,4,8,"#9aa6c4",flat(2));s.rect(14,12,4,1,"#5a6280",1);s.cap(12,11,14,12,.9,"#c8946a",2)}}},
 kilito:{n:"Kilito",d:"Esbirro de la Tortilladora: kilo de tortillas que corre, se calienta y revienta.",w:16,h:15,b:"j_pop",st:[18,44,6,7,1,"j_pop"],pn:5,pr:22,pc:"#e8c88a",pb:"tortilla",
  draw:function(s,f,st){var t=st==="tele",l=f%2;s.ell(8,3,6,2,"#e8c88a",sph(7,2,6,2,.3));s.rect(2,3,12,9,t?"#ff8a4d":"#c8a06a",cyl(8,6,3,12));s.rect(2,3,12,1,"#e8c88a",flat(3),{on:1});s.dots([4,6,11,8],"#a07a4a");eye2(s,5,7);eye2(s,9,7);s.dots([4,13+l,11,14-l],"#5a3a20")}},
 lirio:{n:"Lirio Burbuja",d:"Esbirro del Ajolote: flota quieto, brilla y suelta un anillo de burbujas.",w:18,h:10,b:"j_mine",st:[20,0,0,8,1,"j_mine"],
  draw:function(s,f,st){var t=st==="tele";s.ell(9,6,8,3.6,t?"#7dff9a":"#3dbf5a",sph(7,5,8,4,.1));s.poly([9,6,12,2,15,3],"#1e5a8a",flat(1),{on:1});s.ell(8,4,2.4,2,"#ff8fc0",sph(7,3,2,2,.3));s.dot(8,4,"#ffd23c",4)}},
 charal:{n:"Charalito",d:"Esbirro del Ajolote: pececito plateado que llega en cardumen.",w:11,h:7,b:"j_none",st:[5,64,4,5,1,"swarm"],
  draw:function(s,f){var w=f%2;s.ell(5,3,3.6,1.8,"#c8d8e8",sph(4,2,4,2,.3));s.poly([9,3,11,1+w,11,5-w],"#9ab0c8",flat(1));s.dot(3,3,K)}},
 abanderado:{n:"Abanderado Bug",d:"Esbirro del Árbitro: guarda distancia, levanta la bandera y te la avienta.",w:16,h:22,b:"j_flag",st:[22,0,0,8,2,"j_flag"],
  draw:function(s,f,st){var t=st==="tele",l=f%2;s.cap(6,16,5-l,21,1,"#2a2a3a",1);s.cap(10,16,11+l,21,1,"#2a2a3a",1);s.rect(4,9,8,8,"#2a2a3a",cyl(8,4,9,17));s.rect(4,11,8,1,"#f4f0ff",flat(3),{on:1});s.ell(8,6,3,3,"#c8946a",sph(7,5,3,3,.2));s.dot(7,6,K).dot(9,6,K);s.rect(5,3,6,1,K,flat(1));
   if(t){s.cap(12,10,13,0,.5,"#9aa6c4",2);s.rect(13,0,3,4,"#ffd23c",flat(3));s.dot(14,1,"#ff3d4d")}else{s.cap(12,12,15,8,.5,"#9aa6c4",2);s.rect(13,8,3,3,"#ffd23c",flat(3))}}},
 serpentin:{n:"Serpentín",d:"Esbirro de la Serpiente de Datos: avanza en zigzag con su penacho.",w:18,h:10,b:"j_zig",st:[16,46,7,7,1,"j_zig"],
  draw:function(s,f){var w=f%2?1:-1;s.cap(1,6,5,6+w,1.6,"#20c9a6",sph(3,5,3,2,.1));s.cap(5,6+w,10,6-w,1.8,"#20c9a6",sph(7,5,3,2,.1));s.ell(13,5,3,2.6,"#20c9a6",sph(12,4,3,3,.2));s.dots([4,5,8,5],"#7ff0d8");s.dot(14,4,"#ff3d4d");s.dots([12,2,13,1,14,2],"#ff4fd8",3);s.dot(11,1,"#ffd23c",3)}},
 serpiseg:{n:"Cuerpo de la Serpiente",d:"Segmento de la Serpiente de Datos: sigue a la cabeza; tócalo y duele.",w:32,h:25,b:"j_seg",st:[60,0,10,12,3,"j_seg"],gap:19,gap0:12,
  rc:{2:{"#20c9a6":"#1f7ad0","#0f7a6a":"#123a7a","#b8f4d8":"#a8e0ff"},3:{"#20c9a6":"#e8901a","#0f7a6a":"#8a3a10","#b8f4d8":"#fff3a8","#ff4fd8":"#ff3d4d","#2cf5ff":"#ffd23c"}},
  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([7,12,3,3+y,13,8],"#ff4fd8",sph(6,6,6,6,.2));s.poly([25,12,29,3+y,19,8],"#2cf5ff",sph(24,6,6,6,.2));
   s.ell(16,15,14,8.8,t?"#fff3a8":"#20c9a6",sph(11,10,16,11,.1));for(var j=0;j<3;j++)for(var i=0;i<5;i++){var x=5+i*5+(j%2)*2.5,yy=10+j*3.6;s.poly([x,yy,x+4,yy,x+2,yy+2.6],"#0f7a6a",flat(2),{on:1,nol:1})}s.ell(16,22,9.5,2,"#b8f4d8",flat(3),{on:1,nol:1})}},
 enfermerobot:{n:"Enfermerobot",d:"Esbirro de la Dra. Cuarentena: flota a su lado y la cura. Derríbalo primero.",w:14,h:20,b:"j_medic",st:[30,0,0,8,3,"j_medic"],fly:1,
  draw:function(s,f){var y=f%2;s.ell(7,6+y,4.6,4.4,"#e8eef8",sph(6,4+y,5,5,.2));s.rect(4,5+y,6,2,"#2cf5ff",flat(3));s.rect(3,10+y,8,6,"#e8eef8",cyl(7,4,10,16));s.rect(6,11+y,2,4,"#3dff7a",flat(3));s.rect(5,12+y,4,2,"#3dff7a",flat(3));s.dots([5,17+y,8,18+y],f%2?"#2cf5ff":"#8ff0ff")}},
 foquito:{n:"Foquito Fundido",d:"Esbirro del Gran Apagón: se acerca, se pone blanco y revienta en chispas.",w:12,h:17,b:"j_pop",st:[12,50,6,7,1,"j_pop"],pn:6,pr:24,pc:"#fff36b",pb:"chispa",
  draw:function(s,f,st){var t=st==="tele";s.ell(6,6,5,5.2,t?"#ffffff":"#fff3a8",sph(4,4,5,5,.3));s.rect(4,11,4,4,"#9aa6c4",cyl(6,2,11,15));s.rect(4,12,4,1,"#5a6280",1,{on:1});s.rect(4,14,4,1,"#5a6280",1,{on:1});s.rect(5,15,2,1,"#3a3450",1);
   s.dots(t?[4,6,7,6]:[4,6,7,6,5,8,6,8],t?"#ff8a1f":"#8a5a2a")}},
 memorin:{n:"Recuerdo Corrupto",d:"Esbirro de NEONIA.EXE: una foto vieja que parpadea y salta hacia ti.",w:16,h:18,b:"j_glitch",st:[14,48,7,7,1,"j_glitch"],
  draw:function(s,f,st){var t=st==="tele",y=f%2?-1:0,o=t?1:0;s.rect(2+o,2+y,12,14,"#f4ecf8",cyl(7,8,2,16));s.rect(3+o,3+y,10,8,"#3a1a5a",flat(2),{on:1});s.poly([3+o,11+y,7+o,6+y,10+o,9+y,13+o,7+y,13+o,11+y],"#ff3d6d",flat(2),{on:1});s.ell(10+o,5+y,1.4,1.4,"#ffd23c",flat(4),{nol:1});
   s.dots([5+o,13+y,10+o,13+y],K);s.dots([7+o,14+y,8+o,14+y],"#8a5a9a");if(t)s.rect(1,6+y,14,1,"#2cf5ff",flat(3),{on:1})}},
 ojito:{n:"Ojito de NEONIA",d:"Esbirro de NEONIA.EXE: te vigila a distancia, abre la pupila y dispara tres datos.",w:18,h:16,b:"j_flag",st:[20,0,0,8,2,"j_flag"],fly:1,
  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([0,7+y,5,2+y,13,2+y,18,7+y,13,12+y,5,12+y],"#8a1040",sph(7,5+y,10,8,.1));s.ell(9,7+y,5,4.2,"#f4ecf8",sph(7,5+y,6,5,.2));s.ell(9,7+y,t?3.2:2.4,t?3.2:2.6,"#ff3d6d",flat(t?3:2),{nol:1});s.rect(8.5,5+y,1,4,K,flat(0),{nol:1});s.dot(7,5+y,"#ffffff");s.dots([5,14+y,9,15,13,14+y],"#ff3d6d",3)}}};
Object.keys(MIN).forEach(function(id){var m=MIN[id];N.EST[id]=m.st;EN.E[id]={n:m.n,beh:m.d,tipo:"Esbirro",w:m.w,h:m.h,pal:{},draw:m.draw}});
var RC={},oEF=N.enF;N.enF=function(id,f,st,mod,ver){var m=MIN[id];if(!m||!m.rc||!m.rc[ver]||mod)return oEF.call(this,id,f,st,m?"":mod,m?0:ver);var k=id+f+(st||"")+ver;if(RC[k])return RC[k];var s=new PX.S(m.w,m.h,{}),mp=m.rc[ver];s.hex=function(q){return mp[q]||q};m.draw(s,f,st);return RC[k]=s.render({rim:"#ff6fb0"})};
/* el Códice los nombra bien y dice de quién son */
var MOWN={conito:"El Rey Bache",dulcito:"La Piñatota Glitch",satelitin:"Antenón",vagoncito:"El Gusano Tren",archivito:"El Virus Rey",popupcito:"El Virus Rey",canastilla:"La Rueda Loca",velita:"La Catrina Neón",calaquita:"La Catrina Neón",rudito:"El Enmascarado Bug",kilito:"La Tortilladora 3000",lirio:"El Ajolote Kaiju",charal:"El Ajolote Kaiju",abanderado:"El Árbitro Glitch",serpentin:"La Serpiente de Datos",serpiseg:"La Serpiente de Datos",enfermerobot:"Dra. Cuarentena",foquito:"El Gran Apagón",memorin:"NEONIA.EXE",ojito:"NEONIA.EXE"};
if(N.CODEX&&N.CODEX.bugs){var oCB=N.CODEX.bugs;N.CODEX.bugs=function(){var L=oCB.apply(this,arguments);L.forEach(function(b){var m=MIN[b.id];if(m){b.n=m.n;b.d=m.d;b.w=("Esbirro de "+(MOWN[b.id]||"un jefe")).replace("de El ","del ")}});return L}}

/* ---------- conducta de esbirros (corre en cada celular; posiciones las corrige el anfitrión) ---------- */
var BEH={};
BEH.j_hop=function(e,dt,R,P,d,ux,uy,m){e.jc=(e.jc==null?rnd(.6,1.6):e.jc)-dt;
 if(e.jst===2){e.jk+=dt/.36;var k=cl(e.jk,0,1);e.x=e.jsx+(e.jtx-e.jsx)*k;e.y=e.jsy+(e.jty-e.jsy)*k;if(k>=1){e.jst=0;e.st="";e.jc=rnd(1.3,2.3);G().burst(e.x,e.y,"#8a7a9a",5);if(Math.hypot(P.x-e.x,P.y-e.y)<12)hitP(e.dmg,e)}return}
 if(e.jst===1){if(e.jc<=0){e.jst=2;e.jk=0;e.jsx=e.x;e.jsy=e.y;snd("woosh",{gap:.15,pitch:1.4})}return}
 e.x+=ux*16*dt;e.y+=uy*16*dt;if(e.jc<=0&&d<(m.jd||120)){var q=pred(.5),dx=q[0]-e.x,dy=q[1]-e.y,l=Math.hypot(dx,dy)||1,L=Math.min(l,m.jl||64);e.jtx=e.x+dx/l*L;e.jty=e.y+dy/l*L;e.jst=1;e.st="tele";e.jc=m.jw||.5}};
BEH.j_pop=function(e,dt,R,P,d,ux,uy,m){if(e.jst===1){e.jc-=dt;e.spd=0;if(e.jc<=0){var n=m.pn||6;blast(e.x,e.y,m.pr||22,e.dmg,m.pc);for(var i=0;i<n;i++)bul(e.x,e.y-6,i/n*TAU+rnd(0,.5),48,{c:m.pc,s:m.pb,dmg:e.dmg*.6,life:2.2});e.dead=1}return}
 if(d<30){e.jst=1;e.jc=.75;e.st="tele";e.spd=0;snd("aviso",{gap:.3})}};
BEH.j_orbit=function(e,dt,R,P){var b=boss();if(!b){e.dead=1;return}var w=b.jOrbV||.7,a=R.mirror?Math.atan2((e.y-b.y+24)/.62,e.x-b.x)+w*dt:R.t*w+(e.ji||0)*TAU/(e.jn||3),r=e.jr||78,tx=b.x+Math.cos(a)*r,ty=b.y-24+Math.sin(a)*r*.62;e.x+=(tx-e.x)*Math.min(1,dt*6);e.y+=(ty-e.y)*Math.min(1,dt*6);
 e.jc=(e.jc==null?rnd(2,4):e.jc)-dt;if(e.st==="tele"){if(e.jc<=0){e.st="";e.jc=rnd(3.2,4.6);bul(e.x,e.y-8,Math.atan2(P.y-12-(e.y-8),P.x-e.x),72,{c:"#e8eeff",s:"estatica",dmg:6,life:3})}}else if(e.jc<=0){e.st="tele";e.jc=.55}};
BEH.j_seg=function(e,dt,R,P,d,ux,uy){if(!e.jdet){if(!boss())e.jdet=1;return}e.jc=(e.jc==null?.4:e.jc)-dt;
 if(e.jst===2){e.x+=e.jvx*dt;e.y+=e.jvy*dt;if(e.jc<=0){e.jst=0;e.st="";e.jc=rnd(1.4,2.2)}return}
 if(e.jst===1){if(e.jc<=0){e.jst=2;e.jc=.8;e.jvx=e.jax*230;e.jvy=e.jay*230;snd("woosh",{gap:.2})}return}
 e.x+=ux*18*dt;e.y+=uy*18*dt;if(e.jc<=0){e.jst=1;e.jc=.65;e.st="tele";e.jax=ux;e.jay=uy}};
BEH.j_glitch=function(e,dt,R,P,d,ux,uy){e.jc=(e.jc==null?rnd(1.5,3):e.jc)-dt;if(e.st==="tele"){if(e.jc<=0){e.st="";e.jc=rnd(2.2,3.2);var s=Math.min(26,d-14);if(s>0){G().spark(e.x,e.y-8,"#3dff7a",4);e.x+=ux*s;e.y+=uy*s;G().spark(e.x,e.y-8,"#ff4fd8",4)}}}else if(e.jc<=0&&d<150){e.st="tele";e.jc=.35}};
BEH.j_popup=function(e,dt,R,P){e.jc=(e.jc==null?rnd(.8,1.6):e.jc)-dt;if(e.st==="tele"){if(e.jc<=0){e.st="";e.jc=2.3;var o=(e.jk=(e.jk||0)+1)%2?0:Math.PI/4;for(var i=0;i<4;i++)bul(e.x,e.y-9,o+i*Math.PI/2,58,{c:"#ff3d4d",s:"x",dmg:6,life:3})}}else if(e.jc<=0){e.st="tele";e.jc=.55}};
BEH.j_rollb=function(e,dt,R,P){if(e.jvx==null){var a=Math.atan2(P.y-e.y,P.x-e.x)+rnd(-.35,.35);e.jvx=Math.cos(a)*96;e.jvy=Math.sin(a)*96}e.x+=e.jvx*dt;e.y+=e.jvy*dt;var Q=ar(),nx=(e.x-Q.x)/(Q.r-10),ny=(e.y-Q.y)/(Q.ry-7);if(nx*nx+ny*ny>1){var l=Math.hypot(nx,ny);nx/=l;ny/=l;var dot=e.jvx*nx+e.jvy*ny;if(dot>0){e.jvx-=2*dot*nx;e.jvy-=2*dot*ny;G().spark(e.x,e.y-6,"#ffd23c",3)}}};
BEH.j_mine=function(e,dt,R,P){e.jc=(e.jc==null?rnd(1.5,3):e.jc)-dt;if(e.st==="tele"){if(e.jc<=0){e.st="";e.jc=3.6;for(var i=0;i<6;i++)bul(e.x,e.y-4,i/6*TAU,40,{c:"#8ff0ff",s:"burbuja",r:3,dmg:6,life:2.4})}}else if(e.jc<=0){e.st="tele";e.jc=.75}};
BEH.j_flag=function(e,dt,R,P,d,ux,uy){var k=d>115?1:d<80?-1:0;e.x+=(ux*k-uy*.6)*40*dt;e.y+=(uy*k+ux*.6)*40*dt;e.jc=(e.jc==null?rnd(1.5,3):e.jc)-dt;
 if(e.st==="tele"){if(e.jc<=0){e.st="";e.jc=rnd(2.8,3.6);var a=Math.atan2(P.y-12-(e.y-12),P.x-e.x);for(var i=-1;i<=1;i++)bul(e.x,e.y-12,a+i*.2,84,{c:e.t==="ojito"?"#ff3d6d":"#ffd23c",s:e.t==="ojito"?"data":"bandera",dmg:6,life:2.6})}}else if(e.jc<=0&&d<180){e.st="tele";e.jc=.7}};
BEH.j_zig=function(e,dt,R,P,d,ux,uy){var w=Math.sin(R.t*5+(e.tt||0)*3)*34*dt;e.x+=-uy*w;e.y+=ux*w};
BEH.j_medic=function(e,dt,R,P){var b=boss();if(!b){e.dead=1;return}var a=(e.ji||0)*2.1+R.t*.5,tx=b.x+Math.cos(a)*58,ty=b.y+Math.sin(a)*30,dx=tx-e.x,dy=ty-e.y,l=Math.hypot(dx,dy)||1;if(l>4){e.x+=dx/l*Math.min(l,52*dt);e.y+=dy/l*Math.min(l,52*dt)}
 if(e.jhb>0)e.jhb-=dt;e.jc=(e.jc==null?2:e.jc)-dt;if(e.jc<=0){e.jc=2.6;if(Math.hypot(b.x-e.x,b.y-e.y)<120&&b.hp<b.max&&!(b.trans>0)){b.hp=Math.min(b.max,b.hp+b.max*.008);e.jhb=.5;if(R.TX)R.TX.push({x:b.x,y:b.y-b.h*.75,v:"+CURA",t:.8,c:"#3dff7a"});snd("curar",{gap:.5})}}};
BEH.j_still=function(){};BEH.j_none=function(){};

/* ======================= 2 · PELIGROS PROPIOS (cada uno con su aviso) ======================= */
var HK={};function hz(o){o.t=0;J.H.push(o);return o}
function ell(g,x,y,rx,ry,c){x=Math.round(x);y=Math.round(y);g.fillStyle=c;var n=Math.max(1,Math.round(ry));for(var j=-n;j<=n;j++){var w=Math.round(rx*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry))));if(w>0)g.fillRect(x-w,y+j,w*2,1)}}
function ring(g,x,y,rx,ry,c,dash,ph){var n=Math.max(12,Math.round(rx*1.1));g.fillStyle=c;for(var i=0;i<n;i++){if(dash&&((i+(ph||0))%3===0))continue;var a=i/n*TAU;g.fillRect(Math.round(x+Math.cos(a)*rx),Math.round(y+Math.sin(a)*ry),1,1)}}
function seg(g,x1,y1,x2,y2,c,w,gap){var d=Math.max(1,Math.round(Math.hypot(x2-x1,y2-y1)));g.fillStyle=c;w=w||1;for(var i=0;i<=d;i++){if(gap&&(i%gap)>=gap/2)continue;g.fillRect(Math.round(x1+(x2-x1)*i/d-w/2),Math.round(y1+(y2-y1)*i/d-w/2),w,w)}}
function warnEll(g,x,y,r,k,t){var bl=Math.floor(t*12)%2;g.globalAlpha=.24+.3*k;ell(g,x,y,r,r*.55,"#ff2d3d");g.globalAlpha=1;ring(g,x,y+1,r,r*.55,"#2a0614");ring(g,x,y,r,r*.55,bl?"#ffffff":"#ff5a64");if(k>.05)ring(g,x,y,r*k,r*.55*k,"#ffb0b8",1,Math.floor(t*10))}
/* pozos: baches, comal, agua, corrupción, cera, glifos, químico, estática */
HK.pit={tick:function(h,dt,R,P){if(h.t<h.w)return 0;if(!h.op){h.op=1;if(h.open)h.open(h)}h.cd-=dt;if(Math.hypot(P.x-h.x,(P.y-h.y)/.55)<h.r-2){if(h.slow)P.slow=Math.max(P.slow||0,.25);if(h.dmg&&h.cd<=0){h.cd=h.once?99:.8;hitP(h.dmg,h.src||"el piso")}}return h.t>h.w+h.d?1:0},
 draw:function(g,h,t,top){if(top)return;if(h.t<h.w){warnEll(g,h.x,h.y,h.r,h.t/h.w,t);if(h.num)ST.txt(g,""+h.num,Math.round(h.x)-1,Math.round(h.y)-2,"#ffffff");return}var fade=cl((h.w+h.d-h.t)/.5,0,1),gr=cl((h.t-h.w)/.15,0,1);g.globalAlpha=fade;(PIT[h.look]||PIT.bache)(g,h,t,Math.max(2,h.r*(.55+.45*gr)));g.globalAlpha=1}};
var PIT={
 bache:function(g,h,t,r){var x=h.x,y=h.y;ell(g,x,y,r+1,r*.55+1,"#4a4260");ell(g,x,y+1,r-1,r*.55-1,"#16111f");ell(g,x,y+2,r*.62,r*.32,"#0a0712");if(h.mag)ell(g,x,y+2,r*.4,r*.2,Math.floor(t*4)%2?"#ff5a1f":"#c8301a");
  ring(g,x,y,r,r*.55,"#6a6088",0);for(var i=0;i<(h.cr||[]).length;i++){var a=h.cr[i];seg(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.55,x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7)*.55,"#2a2438",1)}px(g,x-r*.5,y-r*.3,3,1,"#8a80a8")},
 comal:function(g,h,t,r){var x=h.x,y=h.y,p=.5+.5*Math.sin(t*6+h.x);ell(g,x,y,r+1,r*.55+1,"#1b1418");ell(g,x,y,r,r*.55,"#4a2a24");g.globalAlpha*=(.5+.5*p);ell(g,x,y,r*.7,r*.38,"#ff5a1f");ell(g,x,y,r*.35,r*.18,"#ffb04f");g.globalAlpha=1;if(Math.random()<.3)G().spark(x+rnd(-r,r)*.6,y,"#ff8a1f",1)},
 agua:function(g,h,t,r){var x=h.x,y=h.y;g.globalAlpha*=.75;ell(g,x,y,r,r*.55,"#1e4a8a");g.globalAlpha=1;for(var k=0;k<2;k++){var q=((t*.8+k*.5)%1);ring(g,x,y,r*q,r*.55*q,"#8ff0ff",1,k)}},
/* bloques de datos rotos: rejilla fija de 4 px que cambia de color, con borde oscuro para separarse del piso */
 virus:function(g,h,t,r){var x=Math.round(h.x),y=Math.round(h.y),f=Math.floor(t*5),n=Math.ceil(r/4),m=Math.ceil(r*.55/4);for(var j=-m;j<m;j++)for(var i=-n;i<n;i++){var u=(i+.5)*4/r,w=(j+.5)*4/(r*.55);if(u*u+w*w>1.08)continue;var v=((i+20)*7+(j+20)*13+((i*j+40)*3)+f*((i+j)&1?1:2))%6;px(g,x+i*4,y+j*4,4,4,v===0?"#ff4fd8":v===1?"#3dff7a":v===2?"#8a2a9a":"#160a2a")}},
 cera:function(g,h,t,r){var x=h.x,y=h.y;g.globalAlpha*=.6;ell(g,x,y,r,r*.55,"#ff8a1f");g.globalAlpha=1;for(var i=0;i<3;i++){var fx=x+(i-1)*r*.55,fh=3+Math.floor((t*10+i*3)%3);px(g,fx-1,y-fh,3,fh,"#ff8a1f");px(g,fx,y-fh+1,1,fh-1,"#fff3a8")}},
 glifo:function(g,h,t,r){var x=Math.round(h.x),y=Math.round(h.y),s=Math.round(r),q=Math.round(r*.55),on=h.t<h.w+h.d;px(g,x-s,y-q,s*2,q*2,"#3a2a14");g.strokeStyle=on?"#ffd23c":"#8a6a2a";g.strokeRect(x-s+.5,y-q+.5,s*2-1,q*2-1);px(g,x-s+3,y-1,s*2-6,1,"#ffb02e");px(g,x-1,y-q+3,1,q*2-6,"#ffb02e");px(g,x-4,y-3,8,6,on?"#ffd23c":"#5a4a2a");px(g,x-2,y-1,4,2,"#3a2a14")},
 quimico:function(g,h,t,r){var x=h.x,y=h.y;g.globalAlpha*=.55;ell(g,x,y,r,r*.55,"#3dff7a");g.globalAlpha=1;ring(g,x,y,r,r*.55,"#b0ffc8");for(var i=0;i<3;i++){var q=(t*1.3+i*.33)%1;px(g,x+Math.sin(i*2.3)*r*.5,y-q*6,2,2,"#e0ffe8")}},
 estatica:function(g,h,t,r){var x=Math.round(h.x),y=Math.round(h.y),f=Math.floor(t*12),n=Math.ceil(r/3),m=Math.ceil(r*.55/3);for(var j=-m;j<m;j++)for(var i=-n;i<n;i++){var u=(i+.5)*3/r,w=(j+.5)*3/(r*.55);if(u*u+w*w>1.08)continue;var v=((i+31)*17+(j+31)*29+f*((i*5+j*3+90)%7+1))%5;px(g,x+i*3,y+j*3,3,3,v===0?"#f4f0ff":v===1?"#9aa6c4":v===2?"#4a4a68":"#14101f")}}};
function pitCap(look,max){var L=J.H.filter(function(h){return h.k==="pit"&&h.look===look});while(L.length>max){var o=L.shift();o.t=Math.max(o.t,o.w+o.d-.4)}}
/* objeto que cae del cielo: sombra que crece + objeto en el aire */
HK.drop={tick:function(h,dt){if(h.t>=h.w){h.fn&&h.fn(h);return 1}return 0},
 draw:function(g,h,t,top){var k=h.t/h.w;if(!top){warnEll(g,h.x,h.y,h.r,k,t);g.globalAlpha=.35;ell(g,h.x,h.y,h.r*k*.8,h.r*.45*k,"#05030d");g.globalAlpha=1;return}var sp=SK[h.skin]&&SK[h.skin]();if(!sp)return;g.drawImage(sp,Math.round(h.x-sp.width/2),Math.round(h.y-sp.height-130*(1-k)*(1-k)))}};
/* carril que cruza la arena (aplanadora, metro, ola, patos) */
HK.lane={tick:function(h,dt,R,P){if(h.t<h.w)return 0;if(!h.go){h.go=1;h.x=h.dir>0?h.x0-h.len/2:h.x1+h.len/2;snd(h.skin==="tren"?"jefe":"woosh",{gap:.2});if(h.skin==="tren"||h.skin==="aplanadora")G().shake(3)}h.x+=h.dir*h.spd*dt;
  if(!h.hit&&Math.abs(P.y-h.y)<h.hw&&Math.abs(P.x-h.x)<h.len/2+3){if(hitP(h.dmg,h.src)){h.hit=1;P.pull={x:h.dir*210,y:(P.y<h.y?-1:1)*90,t:.25}}}if(h.pass)h.pass(h);return(h.dir>0?h.x-h.len/2>h.x1:h.x+h.len/2<h.x0)?1:0},
 draw:function(g,h,t,top){var bl=Math.floor(t*10)%2,y0=Math.round(h.y-h.hw),hh=h.hw*2,w=h.x1-h.x0;
  if(!top){if(!h.go||h.t<h.w+.15){var k=cl(h.t/h.w,0,1);g.fillStyle="rgba(255,45,61,"+(.2+.22*k)*(bl?1:.75)+")";g.fillRect(Math.round(h.x0),y0,Math.round(w),hh);g.fillStyle=bl?"#ff3d4d":"#ffd23c";for(var x=h.x0;x<h.x1;x+=10){g.fillRect(Math.round(x),y0,5,1);g.fillRect(Math.round(x+5),y0+hh-1,5,1)}
    var off=((t*40*h.dir)%16+16)%16;g.fillStyle="rgba(255,255,255,"+(.35+.4*k)+")";for(var c=h.x0+off;c<h.x1-4;c+=16){for(var j=0;j<3;j++){var cx=Math.round(c+(h.dir>0?j:-j));g.fillRect(cx,Math.round(h.y)-3+j,1,1);g.fillRect(cx,Math.round(h.y)+3-j,1,1)}}
    var ic=SK[h.skin]&&SK[h.skin](),cm=R_().cam,ex=h.dir>0?Math.max(h.x0,cm.x)+3:Math.min(h.x1,cm.x+N.LW)-3;if(ic&&Math.floor(t*5)%2){g.save();var fx=h.dir*(h.skin==="aplanadora"?-1:1),dx0=h.dir>0?ex:ex-ic.width;g.translate(Math.round(dx0)+(fx<0?ic.width:0),Math.round(h.y+h.hw*.6-ic.height));if(fx<0)g.scale(-1,1);g.drawImage(ic,0,0);g.restore()}
    if(h.skin==="tren"){g.fillStyle=bl?"#ffd23c":"#c8a020";for(var xx=h.x0;xx<h.x1;xx+=4){g.fillRect(Math.round(xx),y0-3,2,1);g.fillRect(Math.round(xx),y0+hh+2,2,1)}}}return}
  if(!h.go)return;var sp=SK[h.skin]&&SK[h.skin]();if(!sp)return;var n=h.cars||1;for(var i=0;i<n;i++){var cx2=Math.round(h.x-h.dir*(i*(sp.width-2))-sp.width/2+ (n-1)*h.dir*(sp.width-2)/2);g.save();var fl=h.dir*(h.skin==="aplanadora"?-1:1)<0;g.translate(cx2+(fl?sp.width:0),Math.round(h.y+h.hw*.6-sp.height));if(fl)g.scale(-1,1);g.drawImage(sp,0,0);g.restore()}
  if(h.skin==="aplanadora"&&Math.random()<.5)G().spark(h.x-h.dir*h.len*.4,h.y+2,"#8a7a9a",1)}};
/* línea que barre la arena con un hueco seguro (escaneo, papel picado, fuera de lugar) */
HK.scan={tick:function(h,dt,R,P){if(h.t<h.w)return 0;h.y+=h.dy*h.spd*dt;if(!h.hit&&Math.abs(P.y-h.y)<5&&!(P.x>h.gx-h.gw/2&&P.x<h.gx+h.gw/2)){if(hitP(h.dmg,h.src)){h.hit=1;if(h.slow)P.slow=Math.max(P.slow||0,1.6)}}return(h.dy>0?h.y>h.y1:h.y<h.y0)?1:0},
 draw:function(g,h,t,top){var bl=Math.floor(t*10)%2,y=Math.round(h.y),x0=Math.round(h.x0),x1=Math.round(h.x1),g0=Math.round(h.gx-h.gw/2),g1=Math.round(h.gx+h.gw/2),warn=h.t<h.w;
  if(!top){var gy0=Math.round(h.y0+4),gy1=Math.round(h.y1-4),kk=warn?h.t/h.w:1;
   /* corredor seguro: se ve todo el tiempo para que alcances a llegar */g.fillStyle="rgba(61,255,122,"+(warn?.1+.1*kk:.09)+")";g.fillRect(g0,gy0,g1-g0,gy1-gy0);g.fillStyle=bl?"#b0ffc8":"#3dff7a";for(var yy=gy0;yy<gy1;yy+=6){g.fillRect(g0,yy,1,3);g.fillRect(g1-1,yy,1,3)}
   if(warn){g.fillStyle="rgba(255,45,61,"+(.3+.4*kk)*(bl?1:.7)+")";g.fillRect(x0,y-4,g0-x0,9);g.fillRect(g1,y-4,x1-g1,9);var cs=bl?"#ffffff":"#ff5a64";for(var a=x0+6;a<x1-6;a+=14){if(a>g0-8&&a<g1+2)continue;for(var q=0;q<3;q++){px(g,a+q,y+h.dy*(8+q),1,2,cs);px(g,a+5-q,y+h.dy*(8+q),1,2,cs)}}}return}
  if(warn)return;var c=h.c||"#3dff7a";if(h.skin==="papel"){var cols=["#ff4fd8","#ffd23c","#2cf5ff","#3dff7a","#ff8a1f"];px(g,x0,y-1,g0-x0,1,"#f4f0ff");px(g,g1,y-1,x1-g1,1,"#f4f0ff");for(var xx=x0,i=0;xx<x1;xx+=8,i++){if(xx+6>g0&&xx<g1)continue;var cc=cols[i%5];px(g,xx,y,7,4,cc);px(g,xx+1,y+4,5,1,cc);px(g,xx+2,y+5,3,1,cc);px(g,xx+3,y+1,1,2,"#1b1230")}}
  else{g.save();g.globalCompositeOperation="lighter";g.fillStyle=c;g.globalAlpha=.35;g.fillRect(x0,y-3,g0-x0,7);g.fillRect(g1,y-3,x1-g1,7);g.globalAlpha=1;g.fillRect(x0,y-1,g0-x0,3);g.fillRect(g1,y-1,x1-g1,3);g.fillStyle="#ffffff";g.fillRect(x0,y,g0-x0,1);g.fillRect(g1,y,x1-g1,1);g.restore();if(h.skin==="fuera"){px(g,g0-3,y-8,1,9,"#9aa6c4");px(g,g0-3,y-8,4,3,"#ffd23c");px(g,g1+2,y-8,1,9,"#9aa6c4");px(g,g1-1,y-8,4,3,"#ffd23c")}}}};
/* objetos que giran alrededor del jefe con huecos (canastillas, pétalos) */
HK.orbit={tick:function(h,dt,R,P){var e=h.e;if(!e||e.dead)return 1;h.a+=h.av*dt*(h.spin||1);h.r+=(h.rr-h.r)*Math.min(1,dt*2.6);if(h.t<h.w||e.hide>0)return 0;h.cd-=dt;var cx=e.x,cy=e.y-h.oy;
  for(var i=0;i<h.n;i++){if(i<h.gap)continue;var a=h.a+i*TAU/h.n,x=cx+Math.cos(a)*h.r,y=cy+Math.sin(a)*h.r*.62;if(h.cd<=0&&Math.abs(P.x-x)<h.hr&&Math.abs(P.y-6-y)<h.hr){if(hitP(h.dmg,h.src))h.cd=.6}}return h.d&&h.t>h.d?1:0},
 draw:function(g,h,t,top){var e=h.e;if(!e||e.dead||e.hide>0)return;var cx=e.x,cy=e.y-h.oy,al=h.t<h.w?h.t/h.w:1;if(!top){if(h.path){g.globalAlpha=.5*al;ring(g,cx,cy,h.r,h.r*.62,h.warnT>0&&Math.floor(t*10)%2?"#ff3d4d":h.path,1,Math.floor(t*6))}g.globalAlpha=1;return}
  g.globalAlpha=al;for(var i=0;i<h.n;i++){if(i<h.gap)continue;var sk=SK[h.skin+(i%4)]||SK[h.skin],sp=sk&&sk(),a=h.a+i*TAU/h.n,x=cx+Math.cos(a)*h.r,y=cy+Math.sin(a)*h.r*.62;if(h.spokes)seg(g,cx,cy,x,y,"rgba(244,240,255,.35)",1,4);if(sp)g.drawImage(sp,Math.round(x-sp.width/2),Math.round(y-sp.height/2));else px(g,x-2,y-2,4,4,h.c||"#ff4fd8")}g.globalAlpha=1}};
/* rayo entre dos cosas (satélites ↔ Antenón) */
function segDist(px0,py0,x1,y1,x2,y2){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,q=cl(((px0-x1)*dx+(py0-y1)*dy)/l2,0,1),ex=x1+dx*q-px0,ey=y1+dy*q-py0;return Math.sqrt(ex*ex+ey*ey)}
function ends(h){var a=h.a,b=h.b;return[a.x!=null?a.x:0,(a.y||0)-(h.ay||0),b.x!=null?b.x:0,(b.y||0)-(h.by||0)]}
HK.teth={tick:function(h,dt,R,P){if(!h.a||h.a.dead||!h.b||h.b.dead)return 1;if(h.t<h.w)return 0;h.cd=(h.cd||0)-dt;var q=ends(h);if(h.cd<=0&&segDist(P.x,P.y-8,q[0],q[1],q[2],q[3])<6){if(hitP(h.dmg,h.src))h.cd=.6}return h.t>h.w+h.d?1:0},
 draw:function(g,h,t,top){if(!top||!h.a||h.a.dead||!h.b||h.b.dead)return;var q=ends(h),bl=Math.floor(t*12)%2;if(h.t<h.w){seg(g,q[0],q[1],q[2],q[3],bl?"#ff3d4d":"#ffffff",1,4);return}
  g.save();g.globalCompositeOperation="lighter";seg(g,q[0],q[1],q[2],q[3],h.c||"#2cf5ff",3);g.restore();seg(g,q[0],q[1],q[2],q[3],"#ffffff",1);for(var i=0;i<3;i++){var k=Math.random();px(g,q[0]+(q[2]-q[0])*k+rnd(-3,3),q[1]+(q[3]-q[1])*k+rnd(-3,3),1,1,"#ffffff")}}};
/* cable que se electrifica (Gran Apagón) */
HK.wire={tick:function(h,dt,R,P){if(h.t<h.w)return 0;h.cd=(h.cd||0)-dt;if(h.cd<=0&&segDist(P.x,P.y-4,h.x1,h.y1,h.x2,h.y2)<6){if(hitP(h.dmg,"un cable"))h.cd=.7}return h.t>h.w+h.d?1:0},
 draw:function(g,h,t,top){if(top)return;var bl=Math.floor(t*12)%2,live=h.t>=h.w;px(g,h.x1-2,h.y1-6,5,7,"#2a2440");px(g,h.x2-2,h.y2-6,5,7,"#2a2440");px(g,h.x1-1,h.y1-7,3,1,live||bl?"#fff36b":"#8a8040");px(g,h.x2-1,h.y2-7,3,1,live||bl?"#fff36b":"#8a8040");
  if(!live){var kw=h.t/h.w;g.globalAlpha=.2+.35*kw;seg(g,h.x1,h.y1,h.x2,h.y2,"#ff2d3d",9);g.globalAlpha=1;seg(g,h.x1,h.y1,h.x2,h.y2,"#1b1230",3);seg(g,h.x1,h.y1,h.x2,h.y2,bl?"#ffffff":"#ff5a64",1,8);if(Math.random()<.3)G().spark(bl?h.x1:h.x2,(bl?h.y1:h.y2)-4,"#fff36b",1);return}
  var n=Math.max(4,Math.round(Math.hypot(h.x2-h.x1,h.y2-h.y1)/10)),lx=h.x1,ly=h.y1;g.save();g.globalCompositeOperation="lighter";for(var i=1;i<=n;i++){var k=i/n,nx=h.x1+(h.x2-h.x1)*k+(i<n?rnd(-3,3):0),ny=h.y1+(h.y2-h.y1)*k+(i<n?rnd(-3,3):0);seg(g,lx,ly,nx,ny,"#fff36b",2);seg(g,lx,ly,nx,ny,"#ffffff",1);lx=nx;ly=ny}g.restore()}};
/* prensa: cuadro lleno que avisa y placa de metal que cae de golpe */
HK.press={tick:function(h,dt,R,P){if(!h.hitd&&h.t>=h.w){h.hitd=1;G().shake(3);snd("golpe",{gap:.05});G().burst(h.x,h.y,"#f4ecd6",8);if(Math.abs(P.x-h.x)<h.r+3&&Math.abs(P.y-h.y)<h.r*.7+3)hitP(h.dmg,"la prensa")}return h.t>h.w+.45?1:0},
 draw:function(g,h,t,top){var x=Math.round(h.x),y=Math.round(h.y),r=h.r,q=Math.round(r*.7),k=cl(h.t/h.w,0,1),bl=Math.floor(t*12)%2;if(!top){g.fillStyle="rgba(255,45,61,"+(.22+.35*k)+")";g.fillRect(x-r,y-q,r*2,q*2);g.fillStyle=bl?"#ffffff":"#ff5a64";[[x-r,y-q,r*2,1],[x-r,y+q-1,r*2,1],[x-r,y-q,1,q*2],[x+r-1,y-q,1,q*2]].forEach(function(z){g.fillRect(z[0],z[1],z[2],z[3])});return}
  var z=h.t<h.w?70*(1-Math.pow(k,6)):0;if(h.t<h.w*.55)return;var yy=Math.round(y-z);px(g,x-r,yy-q-9,r*2,q*2+10,K);px(g,x-r+1,yy-q-8,r*2-2,q*2,"#aab4d0");px(g,x-r+1,yy-q-8,r*2-2,2,"#e8eef8");px(g,x-r+1,yy+q-8,r*2-2,8,"#5a6280");for(var i=0;i<4;i++)px(g,x-r+3+i*(r*2-6)/4,yy+q-6,3,3,i%2?"#ffd23c":"#1b1230");px(g,x-3,yy-q-24,6,16,"#5a6280");px(g,x-3,yy-q-24,2,16,"#8a94b8")}};
/* rastro VAR: repite por dónde corriste */
HK.trail={tick:function(h,dt,R,P){if(h.t<h.w)return 0;h.cd=(h.cd||0)-dt;if(h.cd<=0){for(var i=0;i<h.p.length;i+=2){if(Math.abs(P.x-h.p[i])<7&&Math.abs(P.y-h.p[i+1])<5){if(hitP(h.dmg,"el VAR"))h.cd=.8;break}}}return h.t>h.w+h.d?1:0},
 draw:function(g,h,t,top){if(top)return;var live=h.t>=h.w,bl=Math.floor(t*10)%2;for(var i=0;i<h.p.length;i+=2){var x=h.p[i],y=h.p[i+1];if(live){px(g,x-2,y-1,5,3,bl?"#ff3d4d":"#ffd23c");px(g,x-1,y,3,1,"#ffffff")}else if((i/2+Math.floor(t*12))%3)px(g,x-1,y,2,1,"#f4f0ff")}
  if(!live&&h.p.length>1)ST.txt(g,"VAR",Math.round(h.p[0])-6,Math.round(h.p[1])-12,bl?"#ffd23c":"#ffffff")}};
/* banda transportadora (Tortilladora) */
HK.belt={tick:function(h,dt,R,P){if(h.t<h.w)return 0;if(P.x>h.x&&P.x<h.x+h.wd&&P.y>h.y&&P.y<h.y+h.ht&&N.MAP&&N.MAP.move)N.MAP.move(P,h.dx*dt,0,5,3);return h.t>h.w+h.d?1:0},
 draw:function(g,h,t,top){if(top)return;var bl=Math.floor(t*10)%2,warn=h.t<h.w,x=Math.round(h.x),y=Math.round(h.y),fade=cl((h.w+h.d-h.t)/.4,0,1);g.globalAlpha=warn?.5+.3*bl:fade;px(g,x,y,h.wd,h.ht,"#24222e");px(g,x,y,h.wd,1,"#4a4660");px(g,x,y+h.ht-1,h.wd,1,"#0e0c16");
  var dir=h.dx>0?1:-1,off=((t*h.dx*.5)%12+12)%12;for(var c=x+off;c<x+h.wd-4;c+=12){for(var j=0;j<4;j++){var cx=Math.round(c+(dir>0?j:-j)+(dir<0?3:0));px(g,cx,y+h.ht/2-4+j,1,1,warn?"#ff3d4d":"#ffd23c");px(g,cx,y+h.ht/2+3-j,1,1,warn?"#ff3d4d":"#ffd23c")}}g.globalAlpha=1}};
/* barrido giratorio (palo de piñata, rayos de sol) */
HK.sweep={tick:function(h,dt,R,P){var e=h.e;if(!e||e.dead)return 1;if(h.t<h.w)return 0;h.a+=h.va*dt;h.cd=(h.cd||0)-dt;var m=BO.mouth(e),dx=P.x-m[0],dy=P.y-10-m[1],ca=Math.cos(h.a),sa=Math.sin(h.a),al=dx*ca+dy*sa,pp=Math.abs(-dx*sa+dy*ca);if(h.cd<=0&&al>12&&al<h.len&&pp<h.wd/2+3){if(hitP(h.dmg,h.src))h.cd=.7}if(h.t>h.w+h.d){e.st="";return 1}return 0},
 draw:function(g,h,t,top){if(!top||!h.e||h.e.dead)return;var m=BO.mouth(h.e),bl=Math.floor(t*12)%2,ca=Math.cos(h.a),sa=Math.sin(h.a);
  if(h.t<h.w){seg(g,m[0]+ca*12,m[1]+sa*12,m[0]+ca*h.len,m[1]+sa*h.len,bl?"#ff3d4d":"#ffffff",1,4);for(var i=1;i<=6;i++){var b=h.a+h.va*h.d*i/14;px(g,m[0]+Math.cos(b)*h.len*.8,m[1]+Math.sin(b)*h.len*.8,2,2,bl?"#ffd23c":"#ff3d4d")}return}
  var x2=m[0]+ca*h.len,y2=m[1]+sa*h.len;if(h.skin==="palo"){seg(g,m[0]+ca*12,m[1]+sa*12,x2,y2,"#5a3a20",h.wd);seg(g,m[0]+ca*12,m[1]+sa*12,x2,y2,"#c8946a",Math.max(1,h.wd-4));for(var r=0;r<5;r++){var k=.3+r*.15,rx=m[0]+ca*h.len*k,ry=m[1]+sa*h.len*k;px(g,rx-1,ry-1,3,3,["#ff4fd8","#ffd23c","#2cf5ff","#3dff7a","#ff8a1f"][r]);px(g,rx-1+Math.sin(t*20+r)*2,ry+3,2,3,["#ff4fd8","#ffd23c","#2cf5ff","#3dff7a","#ff8a1f"][r])}}
  else{g.save();g.globalCompositeOperation="lighter";seg(g,m[0]+ca*12,m[1]+sa*12,x2,y2,h.c||"#ffb02e",h.wd);g.restore();seg(g,m[0]+ca*12,m[1]+sa*12,x2,y2,"#fff3a8",2)}}};
function tickH(dt,R){var P=R.P;for(var i=J.H.length-1;i>=0;i--){var h=J.H[i];h.t+=dt;var k=HK[h.k];if(!k||k.tick(h,dt,R,P)===1||(h.e&&h.e.dead&&h.k!=="drop"))J.H.splice(i,1)}}
function drawH(g,t,top){for(var i=0;i<J.H.length;i++){var h=J.H[i],k=HK[h.k];if(k&&k.draw)k.draw(g,h,t,top)}}

/* ---------- pieles de peligros (PX, nativas, se cachean) ---------- */
var SKC={};function skin(id,fn){return function(){return SKC[id]||(SKC[id]=fn().render({rim:null}))}}
var SK={
 aplanadora:skin("apl",function(){var s=new PX.S(46,30);s.rect(16,4,22,16,"#ffc21f",cyl(27,11,4,20));s.rect(26,0,10,8,"#ffc21f",sph(30,2,8,6,.1));s.rect(28,2,6,4,"#2a3a6a",flat(2));s.dot(28,2,"#8ff0ff");s.rect(31,-1,3,2,"#ff8a1f",flat(4));
  s.ell(10,20,9,9,"#8a90a8",cyl(10,9,11,29));s.rect(3,18,15,2,"#5a6280",1,{on:1});s.ell(38,24,5,5,"#2a2440",flat(1));s.dot(38,24,"#9aa6c4");s.rect(16,14,22,2,"#1b1230",flat(1),{on:1});s.dots([18,10,22,10,26,10],"#c89010");return s}),
 tren:skin("tren",function(){var s=new PX.S(56,26);s.rect(1,2,54,19,"#ff8a1f",cyl(28,27,2,21));s.rect(1,2,54,8,"#f4ecd6",cyl(28,27,2,10),{on:1});s.rect(1,14,54,2,"#c84a1a",1,{on:1});for(var i=0;i<4;i++){s.rect(6+i*12,4,8,6,"#1b2a5a",flat(2));s.dot(6+i*12,4,"#8ff0ff").dot(7+i*12,4,"#8ff0ff")}
  s.rect(50,5,4,9,"#2a3a6a",flat(2));s.dot(53,16,"#fff3a8",4);s.ell(10,22,3,3,"#2a2440",flat(1));s.ell(46,22,3,3,"#2a2440",flat(1));s.rect(1,19,54,2,"#3a3450",1);return s}),
 ola:skin("ola",function(){var s=new PX.S(26,30);s.poly([0,30,4,10,12,2,22,4,26,12,18,10,14,16,12,30],"#2c8aff",sph(12,8,12,14,.1));s.poly([10,4,20,3,25,10,18,8],"#8ff0ff",flat(3));s.dots([12,3,15,2,18,3,21,4,24,8,13,6],"#ffffff");s.rect(0,26,14,4,"#1e4a8a",1);return s}),
 patos:skin("patos",function(){var s=new PX.S(16,16);s.rect(7,11,2,5,"#9aa6c4",flat(2));s.ell(7,9,5.4,3,"#ffd23c",sph(6,8,6,3,.2));s.ell(10,5,2.8,2.8,"#ffd23c",sph(9,4,3,3,.2));s.poly([12.5,5,15.5,6,12.5,7],"#ff8a1f",flat(3));s.dot(10,4,K);s.dots([4,8,5,9],"#c8a010");return s}),
 dulce:skin("dulce",function(){var s=new PX.S(18,12);s.poly([0,1,5.5,6,0,11],"#2cf5ff",flat(3));s.poly([18,1,12.5,6,18,11],"#2cf5ff",flat(3));s.ell(9,6,5.2,4.6,"#ff4fd8",sph(7,4,6,6,.15));s.dots([7,3,8,4,9,5,10,6,11,7,10,3,11,4,12,5],"#ffd23c",3);return s}),
 tortillas:skin("tor",function(){var s=new PX.S(20,14);for(var i=0;i<4;i++)s.ell(10,10-i*2,9,2.6,"#e8c88a",sph(8,9-i*2,9,3,.2));s.dots([5,4,9,5,14,4],"#a06a3a");return s}),
 probeta:skin("prob",function(){var s=new PX.S(10,18);s.rect(3,0,4,3,"#9aa6c4",flat(3));s.rect(3,3,4,8,"#d8f4ff",cyl(5,2,3,11));s.ell(5,13,4,4,"#d8f4ff",sph(4,12,4,4,.3));s.ell(5,14,3,2.4,"#3dff7a",flat(3),{on:1});s.dot(4,12,"#ffffff");return s}),
 petalo:skin("pet",function(){var s=new PX.S(9,9);s.ell(4,4,3.6,3.6,"#ff8a1f",sph(3,3,4,4,.2));s.dots([4,0,0,4,8,4,4,8],"#ff8a1f",3);s.ell(4,4,1.3,1.3,"#ffd23c",flat(4));return s})};

["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"].forEach(function(c,i){SK["canastilla"+i]=skin("can"+i,function(){var s=new PX.S(20,21);s.cap(10,0,10,4,.7,"#9aa6c4",2);s.poly([1,8,10,2,19,8],i===2?"#ff3d4d":"#ffd23c",sph(7,4,9,5,.2));s.rect(3,8,14,10,c,cyl(10,7,8,18));s.rect(5,10,10,4,"#1b2a5a",flat(2),{on:1});s.rect(5,10,3,1,"#8ff0ff",flat(3),{on:1});s.rect(3,16,14,1,"#f4f0ff",flat(3),{on:1});s.rect(2,18,16,2,"#3a3450",flat(1));return s})});

/* ======================= 3 · ATAQUES NUEVOS ======================= */
function reg(name,fn){A[name]=function(e,o,lv){o=o||{};var r=fn(e,o,lv||e.ph||1);if(o.mem)memo(e,o.mem);return r}}
var VN=0;function V(base,p){var nm=base+"~"+(++VN);A[nm]=function(e,o,lv){var q={};for(var k in p)q[k]=p[k];return(A[base]||A.anillos)(e,q,lv)};return nm}
function summon(e,t,n,cap,r){var R=R_(),have=0;R.E.forEach(function(q){if(!q.dead&&q.t===t)have++});n=Math.min(n,Math.max(0,(cap||6)-have));for(var i=0;i<n;i++)(function(i){var a=i/n*TAU+rnd(-.3,.3),q=inAr(e.x+Math.cos(a)*(r||52),e.y+Math.sin(a)*(r||52)*.6,18);tele({k:"circle",x:q[0],y:q[1],r:10,d:.6,fn:function(){if(e.dead)return;G().burst(q[0],q[1]-6,"#d9c8ff",6);mspawn(t,q[0],q[1])}})})(i);if(n>0)snd("silbato",{gap:.3});return n}
/* el invitado nunca genera: ni siquiera mientras la red le está creando al jefe (SH.allow) */
function mspawn(t,x,y,o){if(R_().mirror)return null;var q=inAr(x,y,16),e=G().spawn(t,q[0],q[1],{force:1});if(!e||e.dead||e.stub)return null;e.mod=null;e.ver=0;e.jm=1;e.gold=0;e.xp=Math.max(1,Math.ceil(e.xp*.6));if(o)for(var k in o)e[k]=o[k];return e}
/* --- Rey Bache --- */
reg("jHoyos",function(e,o,lv){var n=Math.min(6,(o.k||2)+lv),q0=pred(.8),look=o.look||"bache";e.st="tele";later(e,.5,function(){e.st=""});
 for(var i=0;i<n;i++)(function(i){later(e,i*.2,function(){var q=inAr(q0[0]+(i?rnd(-85,85):0),q0[1]+(i?rnd(-55,55):0),24),r=o.r||(21+lv*2);
  hz({k:"pit",x:q[0],y:q[1],r:r,w:.95,d:o.dur||10,dmg:e.dmg*.28,slow:1,look:look,src:"un bache",cr:[rnd(0,TAU),rnd(0,TAU),rnd(0,TAU)],mag:lv>=3,cd:0,e:e,open:function(h){blast(h.x,h.y,h.r,e.dmg*.7,"#6a6088");if(lv>=3)for(var j=0;j<5;j++)bul(h.x,h.y-4,j/5*TAU+rnd(0,1),44,{c:"#8a7aa0",s:"asfalto",dmg:e.dmg*.35,life:2.6})}});pitCap(look,8)})})(i);
 snd("aviso");return{t:1.5+n*.2,heavy:lv>=2?1:0}});
function flatten(h){J.H.forEach(function(p){if(p.k==="pit"&&p.look==="bache"&&p.op&&!p.flat&&Math.abs(p.y-h.y)<h.hw+p.r*.55&&Math.abs(p.x-h.x)<h.len/2+p.r){p.flat=1;p.t=Math.max(p.t,p.w+p.d-.35);G().burst(p.x,p.y,"#8a80a8",10);var R=R_();if(R.TX)R.TX.push({x:p.x,y:p.y-12,v:"TAPADO",t:.7,c:"#ffd23c"})}})}
reg("jAplanadora",function(e,o,lv){var Q=ar(),P=R_().P,n=Math.min(3,o.k||lv),d0=Math.random()<.5?1:-1;for(var i=0;i<n;i++){var y=P.y+(i-(n-1)/2)*46;hz({k:"lane",y:y,x0:Q.x-Q.r-24,x1:Q.x+Q.r+24,dir:i%2?-d0:d0,hw:13,len:44,spd:190+lv*20,w:1.25+i*.4,skin:"aplanadora",dmg:e.dmg*1.05,src:"la aplanadora",e:e,pass:flatten})}
 say(e,pick(["¡Ahí te va la aplanadora!","¡Échale asfalto!"]));first("apl","¡Aplanadora!","Sal del carril marcado; de paso tapa los baches");snd("aviso");return{t:2.4+n*.4,heavy:n>=2?1:0}});
reg("jSumidero",function(e,o,lv){var pits=J.H.filter(function(h){return h.k==="pit"&&h.op&&h.look==="bache"}),p=null,bd=1e9;pits.forEach(function(h){var d=Math.hypot(h.x-e.x,h.y-e.y);if(d<bd){bd=d;p=h}});
 e.st="tele";say(e,"¡Me voy por el drenaje!");var gx=p?p.x:e.x,gy=p?p.y:e.y;later(e,.4,function(){e.x=gx;e.y=gy;e.hide=1.7;e.st="";G().burst(gx,gy-4,"#4a4260",18);snd("woosh");
  later(e,.55,function(){var q=pred(.9),z=inAr(q[0],q[1],30);J.H.push({k:"pit",t:0,x:z[0],y:z[1],r:4,w:.05,d:1,look:"bache",cr:[],cd:9,e:e});tele({k:"circle",x:z[0],y:z[1],r:36,d:.95,fn:function(){if(e.dead)return;e.x=z[0];e.y=z[1];e.hide=0;if(N.MAP.unstick)N.MAP.unstick(e);blast(z[0],z[1],36,e.dmg,"#8a7aa0");G().shake(6);var m=8+lv*3;for(var j=0;j<m;j++)bul(z[0],z[1]-8,j/m*TAU,54+lv*6,{c:"#a08ab8",s:"asfalto",dmg:e.dmg*.4,life:3});
   hz({k:"pit",x:z[0],y:z[1],r:26,w:.01,d:8,dmg:e.dmg*.28,slow:1,look:"bache",cr:[rnd(0,TAU),rnd(0,TAU),rnd(0,TAU)],mag:lv>=3,cd:.8,e:e,op:1})}})})});return{t:1.9,heavy:1}});
reg("jConos",function(e,o,lv){summon(e,"conito",2+lv,6,48);say(e,"¡Conos, a la obra!");return{t:1.5}});
/* --- Piñatota --- */
var CANDY=["#ff4fd8","#ffd23c","#2cf5ff","#3dff7a","#ff8a1f"];
reg("jColacion",function(e,o,lv){var P=R_().P,n=Math.min(10,(o.k||4)+lv*2);for(var i=0;i<n;i++)(function(i){later(e,i*.11,function(){var q=inAr(P.x+(i?rnd(-90,90):0),P.y+(i?rnd(-60,60):0),14),c=pick(CANDY);hz({k:"drop",x:q[0],y:q[1],r:13,w:1,skin:o.skin||"dulce",e:e,fn:function(h){blast(h.x,h.y,h.r,e.dmg*.55,c);for(var j=0;j<4;j++)bul(h.x,h.y-3,j/4*TAU+.4,38+lv*6,{c:c,s:"colacion",dmg:e.dmg*.33,life:2.2})}})})})(i);
 say(e,"¡Lluvia de colación!");snd("aviso");return{t:1.7+n*.11}});
reg("jBarrido",function(e,o,lv){var P=R_().P,n=o.k||1,arc=(o.arc||3)*(Math.random()<.5?1:-1),d=o.d||1.4,a0=Math.atan2(P.y-10-BO.mouth(e)[1],P.x-BO.mouth(e)[0])-arc/2;e.st="tele";
 for(var i=0;i<n;i++)hz({k:"sweep",e:e,a:a0+i*TAU/n,va:arc/d,w:o.w||.95,d:d,len:o.len||150,wd:o.wd||8,skin:o.skin||"palo",c:o.c,dmg:e.dmg*.85,src:o.skin==="palo"?"el palo":"un rayo de sol"});
 if(o.skin==="palo"){say(e,"¡Dale, dale, dale!");first("palo","¡El palo!","Barre en el sentido de las flechas: ponte detrás")}snd("aviso");later(e,o.w||.95,function(){snd("woosh")});return{t:(o.w||.95)+d+.7,heavy:1}});
reg("jDulcitos",function(e,o,lv){summon(e,"dulcito",2+lv,6,50);return{t:1.4}});
/* --- Antenón --- */
reg("jSatelites",function(e,o,lv){var n=Math.min(4,(o.k||1)+lv),have=0;R_().E.forEach(function(q){if(!q.dead&&q.t==="satelitin")have++});if(have>=n)return A.jEnlace(e,o,lv);
 for(var i=have;i<n;i++)(function(i){later(e,i*.25,function(){var s=mspawn("satelitin",e.x+rnd(-10,10),e.y-40,{ji:i,jn:n,jr:78});if(s)G().burst(s.x,s.y-6,"#2cf5ff",8)})})(i);
 say(e,"Desplegando satélites.");first("sat","¡Escudo de señal!","Sus satélites lo protegen: tíralos y queda expuesto");snd("sube",{gap:.3});return{t:1.6}});
reg("jEnlace",function(e,o,lv){var R=R_(),S=R.E.filter(function(q){return!q.dead&&q.t==="satelitin"});if(!S.length)return A.jSatelites(e,o,lv);e.jOrbV=lv>=3?1.15:.9;
 S.forEach(function(s,i){hz({k:"teth",a:s,b:e,ay:8,by:Math.round((e.h||100)*.62),w:.85,d:2.6,dmg:e.dmg*.6,src:"la señal",c:"#2cf5ff",e:e});if(lv>=3&&S.length>2)hz({k:"teth",a:s,b:S[(i+1)%S.length],ay:8,by:8,w:.85,d:2.6,dmg:e.dmg*.5,src:"la señal",c:"#b07aff",e:e})});
 later(e,3.5,function(){e.jOrbV=.7});snd("aviso");say(e,"ENLACE ACTIVO.");return{t:3.6,heavy:1}});
reg("jEstatica",function(e,o,lv){var P=R_().P,n=2+lv;for(var i=0;i<n;i++){var q=inAr(P.x+(i?rnd(-80,80):0),P.y+(i?rnd(-55,55):0),20);hz({k:"pit",x:q[0],y:q[1],r:24,w:.85,d:6,dmg:e.dmg*.25,slow:1,look:"estatica",src:"la estática",cd:0,e:e})}snd("aviso");return{t:1.8}});
/* --- Gusano Tren --- */
reg("jMetro",function(e,o,lv){var Q=ar(),P=R_().P,n=Math.min(3,o.k||lv),d0=Math.random()<.5?1:-1;for(var i=0;i<n;i++){var y=P.y+(i-(n-1)/2)*52+rnd(-6,6);hz({k:"lane",y:y,x0:Q.x-Q.r-30,x1:Q.x+Q.r+30,dir:i%2?-d0:d0,hw:12,len:162,cars:3,spd:300+lv*30,w:1.45+i*.3,skin:"tren",dmg:e.dmg*1.15,src:"el metro",e:e})}
 say(e,"¡Próximo tren, no rebase la línea amarilla!");first("metro","¡Aviso del metro!","Párate fuera del carril rojo: la franja amarilla es el andén");snd("silbato");return{t:2.6+n*.3,heavy:1}});
reg("jSuelta",function(e,o,lv){var L=chain("vagoncito");if(!L.length)return A.jBoletos(e,o,lv);var s=L[L.length-1];s.jdet=1;s.jc=.2;G().burst(s.x,s.y-6,"#ff8a1f",10);say(e,"¡Se soltó un vagón!");snd("woosh");return{t:1.4}});
reg("jBoletos",function(e,o,lv){return A.abanico(e,{n:5+lv,vol:1+lv,s:"boleto",c:"#ff8fc0",spread:1},lv)});
reg("jSinFrenos",function(e,o,lv){var Q=ar(),a=Math.atan2((e.y-Q.y)/Q.ry,(e.x-Q.x)/Q.r);e.st="tele";e.jLoopA=a;e.jLoopW=1;e.jLoop=0;e.jLoopDir=Math.random()<.5?1:-1;say(e,"¡SIN FRENOS!");snd("silbato");
 later(e,1,function(){e.st="";e.jLoop=2.4;snd("woosh");G().shake(4)});return{t:3.8,heavy:1}});
/* --- Virus Rey --- */
reg("jDescarga",function(e,o,lv){if(e.jdl>0)return A.jPopups(e,o,lv);e.jdl=.01;e.jdlR=lv>=3?.2:.15;say(e,"Descargando virus.exe…");first("dl","¡Descarga en curso!","Pégale para cancelarla antes del 100 %");snd("aviso");return{t:2}});
reg("jPopups",function(e,o,lv){var P=R_().P,R=R_(),have=0,n=1+lv;R.E.forEach(function(q){if(!q.dead&&q.t==="popupcito")have++});n=Math.min(n,5-have);for(var i=0;i<n;i++)(function(i){var a=i/Math.max(1,n)*TAU+rnd(0,1),q=inAr(P.x+Math.cos(a)*78,P.y+Math.sin(a)*52,18);tele({k:"square",x:q[0],y:q[1]-8,r:12,d:.6,c:"#3a5aff",fn:function(){if(!e.dead){var w=mspawn("popupcito",q[0],q[1],{life:9});if(w)snd("ekisde",{gap:.1})}}})})(i);say(e,"¿Seguro que quieres continuar?");return{t:1.6}});
reg("jArchivos",function(e,o,lv){summon(e,"archivito",3+lv,8,46);return{t:1.4}});
reg("jCorrupto",function(e,o,lv){var P=R_().P,s=30,par=Math.random()<.5?0:1,n=0;for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){if((i+j+3)%2!==par&&lv<3)continue;var q=inAr(P.x+i*s,P.y+j*s*.62,16);hz({k:"pit",x:q[0],y:q[1],r:15,w:.95+n*.05,d:5,dmg:e.dmg*.3,look:"virus",src:"un archivo corrupto",cd:0,e:e});n++}snd("aviso");return{t:2,heavy:lv>=3?1:0}});
/* --- Rueda Loca --- */
reg("jVuelta",function(e,o,lv){var h=e._ring;if(!h||J.H.indexOf(h)<0)return A.jBoletos(e,o,lv);h.warnT=.8;say(e,"¡Una vuelta más!");snd("aviso");later(e,.8,function(){h.warnT=0;h.rr=lv>=3?138:124;h.spin=2.3;snd("woosh");later(e,2.4,function(){h.rr=80;h.spin=1})});return{t:3.8,heavy:1}});
reg("jCanastillas",function(e,o,lv){var n=Math.min(3,1+lv),h=e._ring;for(var i=0;i<n;i++){var a=(h?h.a:0)+(i+(h?h.gap:0))*TAU/(h?h.n:8),x=e.x+Math.cos(a)*76,y=e.y-24+Math.sin(a)*40;(function(x,y){tele({k:"circle",x:x,y:y,r:9,d:.5,fn:function(){if(!e.dead)mspawn("canastilla",x,y,{life:9})}})})(x,y)}say(e,"¡Se me zafó una canastilla!");snd("woosh");return{t:1.6}});
reg("jTiro",function(e,o,lv){var Q=ar(),P=R_().P,n=Math.min(3,o.k||lv);for(var i=0;i<n;i++){var y=P.y+(i-(n-1)/2)*38;hz({k:"lane",y:y,x0:Q.x-Q.r-20,x1:Q.x+Q.r+20,dir:i%2?1:-1,hw:8,len:96,cars:5,spd:120+lv*14,w:1.1,skin:"patos",dmg:e.dmg*.6,src:"el tiro al blanco",e:e})}say(e,"¡Tiro al blanco! ¡Pásele!");snd("silbato");return{t:2.6,heavy:0}});
/* --- Catrina Neón --- */
reg("jVelas",function(e,o,lv){var Q=ar(),n=Math.min(4,1+lv),have=0;R_().E.forEach(function(q){if(!q.dead&&q.t==="velita")have++});if(have>=n)return A.jSendero(e,o,lv);
 for(var i=have;i<n;i++)(function(i){var a=-Math.PI/2+(i+.5)*TAU/4+rnd(-.2,.2),x=Q.x+Math.cos(a)*Q.r*.62,y=Q.y+Math.sin(a)*Q.ry*.62;tele({k:"circle",x:x,y:y,r:11,d:.7,fn:function(){if(!e.dead){var v=mspawn("velita",x,y);if(v)G().burst(x,y-10,"#ff8a1f",10)}}})})(i);
 say(e,"Enciendan las velas…");first("velas","¡Velas encendidas!","Mientras ardan, los pétalos la protegen: apágalas");snd("sube",{gap:.3});return{t:1.6}});
reg("jSendero",function(e,o,lv){var P=R_().P,m=[e.x,e.y],a=Math.atan2(P.y-m[1],P.x-m[0]),n=7+lv;for(var i=0;i<n;i++){var x=m[0]+Math.cos(a)*(26+i*20),y=m[1]+Math.sin(a)*(26+i*20)*.9,q=inAr(x,y,12);hz({k:"pit",x:q[0],y:q[1],r:13,w:.75+i*.07,d:3.2,dmg:e.dmg*.4,look:"cera",src:"el cempasúchil",cd:0,e:e})}
 if(lv>=2){var b=a+(Math.random()<.5?.6:-.6);for(var j=0;j<n-2;j++){var q2=inAr(m[0]+Math.cos(b)*(26+j*20),m[1]+Math.sin(b)*(26+j*20)*.9,12);hz({k:"pit",x:q2[0],y:q2[1],r:13,w:1.1+j*.07,d:3,dmg:e.dmg*.4,look:"cera",src:"el cempasúchil",cd:0,e:e})}}
 say(e,"Te dejo un caminito de flores.");snd("aviso");return{t:2.2}});
reg("jPapel",function(e,o,lv){var Q=ar(),n=Math.min(2,o.k||(lv>=3?2:1));for(var i=0;i<n;i++){var dn=i%2===0;hz({k:"scan",skin:"papel",y:dn?Q.y-Q.ry:Q.y+Q.ry,y0:Q.y-Q.ry-4,y1:Q.y+Q.ry+4,dy:dn?1:-1,x0:Q.x-Q.r,x1:Q.x+Q.r,gx:Q.x+rnd(-Q.r*.55,Q.r*.55),gw:36,spd:62+lv*6,w:1+i*1.6,dmg:e.dmg*.6,src:"el papel picado",e:e})}
 say(e,"¡Papel picado!");first("papel","¡Papel picado!","Pasa por el hueco de la tira");snd("aviso");return{t:3.2+n,heavy:1}});
reg("jCalaquitas",function(e,o,lv){summon(e,"calaquita",2+lv,6,46);return{t:1.4}});
reg("jVals",function(e,o,lv){var n=2+Math.min(2,lv-1);e.st="tele";say(e,"Baila conmigo.");(function step(k){if(e.dead||k>=n){e.st="";return}var P=R_().P,a=Math.random()*TAU,z=inAr(P.x+Math.cos(a)*84,P.y+Math.sin(a)*58,24);e.hide=.62;G().burst(e.x,e.y-30,"#ff8a1f",12);
  tele({k:"circle",x:z[0],y:z[1],r:16,d:.6,fn:function(){if(e.dead)return;e.x=z[0];e.y=z[1];e.hide=0;var m=BO.mouth(e);for(var j=0;j<8;j++)bul(m[0],m[1]+20,j/8*TAU+k*.2,50,{c:j%2?"#ff8a1f":"#ff4fd8",s:"petalo",dmg:e.dmg*.4,life:3});snd("woosh",{gap:.1});later(e,.4,function(){step(k+1)})}})})(0);return{t:n*.45+.9,heavy:1}});
/* --- Enmascarado Bug --- */
function ringBox(){return J.ring||null}N.JEFE_RING=ringBox;
reg("jTope",function(e,o,lv){var B=ringBox(),n=Math.min(3,o.k||lv);if(!B)return A.embestida(e,{n:n},lv);e.st="tele";say(e,"¡A las cuerdas!");
 (function go(k,px0,py0){if(e.dead)return;var P=R_().P,tx,ty;if(k===0){var sx=e.x<P.x?-1:1;tx=B.x+sx*B.hw;ty=cl(e.y,B.y-B.hh+10,B.y+B.hh-10)}else{var q=pred(.5),dx=q[0]-e.x,dy=q[1]-e.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,tt=1e9;if(ux)tt=Math.min(tt,((ux>0?B.x+B.hw:B.x-B.hw)-e.x)/ux);if(uy)tt=Math.min(tt,((uy>0?B.y+B.hh:B.y-B.hh)-e.y)/uy);tx=e.x+ux*tt;ty=e.y+uy*tt}
  var a=Math.atan2(ty-e.y,tx-e.x),len=Math.hypot(tx-e.x,ty-e.y),sp=k===0?320:370;tele({k:"line",x:e.x,y:e.y,a:a,len:len,w:26,d:k===0?.55:.5});snd("aviso",{gap:.1});
  later(e,k===0?.55:.5,function(){e.st="";e.dash=len/sp;e.dvx=Math.cos(a)*sp;e.dvy=Math.sin(a)*sp;snd("woosh");later(e,len/sp+.02,function(){J.ropeHit={x:e.x,y:e.y,t:.4};G().shake(3);snd("golpe",{gap:.1});if(k<n)later(e,.12,function(){go(k+1)})})})})(0);
 return{t:1+n*.7,heavy:1}});
reg("jPlancha",function(e,o,lv){var B=ringBox(),cx=B?B.x+(Math.random()<.5?-1:1)*B.hw:e.x,cy=B?B.y-B.hh:e.y-40;e.st="tele";say(e,"¡Plancha desde la tercera cuerda!");later(e,.35,function(){G().burst(e.x,e.y-20,"#ffffff",12);e.x=cx;e.y=cy;e.hide=1.45;snd("woosh");
  later(e,.3,function(){var q=pred(1.1),z=inAr(q[0],q[1],30),r=44+lv*4;tele({k:"circle",x:z[0],y:z[1],r:r,d:1.1,fn:function(){if(e.dead)return;e.x=z[0];e.y=z[1];e.hide=0;e.st="";if(N.MAP.unstick)N.MAP.unstick(e);blast(z[0],z[1],r,e.dmg*1.1,"#ffd23c");G().shake(7);for(var j=0;j<10+lv*2;j++)bul(z[0],z[1]-6,j/(10+lv*2)*TAU,58,{c:"#ffd23c",s:"chispa",dmg:e.dmg*.35,life:2.4})}})})});return{t:1.9,heavy:1}});
reg("jSillas",function(e,o,lv){return A.abanico(e,{n:3+lv,vol:2,s:"silla",c:"#9aa6c4",spread:.8,spd:82},lv)});
reg("jRuditos",function(e,o,lv){summon(e,"rudito",1+lv,4,54);say(e,"¡Relevo! ¡Entra, compadre!");return{t:1.5}});
/* --- Tortilladora 3000 --- */
reg("jBanda",function(e,o,lv){var Q=ar(),P=R_().P,n=lv>=3?3:2,dir=e.x>P.x?1:-1,old=J.H.filter(function(h){return h.k==="belt"}).length;if(old>=3)return A.jPrensa(e,o,lv);for(var i=0;i<n;i++){var y=P.y-12+(i-(n-1)/2)*40;hz({k:"belt",x:Q.x-Q.r,y:y-11,wd:Q.r*2,ht:22,dx:dir*(48+lv*8),w:.9,d:6.5,e:e})}
 say(e,"¡Bandas a todo lo que dan!");first("banda","¡Bandas transportadoras!","Te llevan hacia la máquina: camina contra la corriente");snd("aviso");return{t:1.8}});
reg("jPrensa",function(e,o,lv){var q0=pred(.5),C=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)C.push([i*32,j*24]);C.sort(function(){return Math.random()-.5});var n=Math.min(8,3+lv*2);for(var c=0;c<n;c++){var q=inAr(q0[0]+C[c][0],q0[1]+C[c][1],16);hz({k:"press",x:q[0],y:q[1],r:14,w:.85+c*.17,dmg:e.dmg*.85,e:e})}say(e,"¡A la prensa!");snd("aviso");return{t:1.7+n*.17,heavy:1}});
reg("jComal",function(e,o,lv){var P=R_().P,n=2+lv;for(var i=0;i<n;i++){var q=inAr(P.x+(i?rnd(-80,80):0),P.y+(i?rnd(-50,50):0),20);hz({k:"pit",x:q[0],y:q[1],r:22,w:.9,d:6,dmg:e.dmg*.32,look:"comal",src:"el comal",cd:0,e:e})}say(e,"¡Al comal!");snd("aviso");return{t:1.8}});
reg("jKilos",function(e,o,lv){summon(e,"kilito",2+lv,6,46);return{t:1.4}});
reg("jTortillazo",function(e,o,lv){var P=R_().P,n=3+lv;for(var i=0;i<n;i++)(function(i){later(e,i*.15,function(){var q=inAr(P.x+(i?rnd(-80,80):0),P.y+(i?rnd(-50,50):0),16);hz({k:"drop",x:q[0],y:q[1],r:16,w:1,skin:"tortillas",e:e,fn:function(h){blast(h.x,h.y,h.r,e.dmg*.6,"#e8c88a");for(var j=0;j<3;j++)bul(h.x,h.y-3,j/3*TAU+rnd(0,2),52,{c:"#e8c88a",s:"tortilla",r:4,bounce:1,dmg:e.dmg*.35,life:2.6})}})})})(i);say(e,"¡Kilo y medio!");snd("aviso");return{t:2+n*.15}});
/* --- Ajolote Kaiju --- */
reg("jSumerge",function(e,o,lv){e.st="tele";say(e,"Blub…");later(e,.35,function(){G().burst(e.x,e.y-10,"#8ff0ff",16);e.hide=2.2;e.st="";snd("woosh");J.rip={t:0,d:1.3,x:e.x,y:e.y};
  later(e,1.3,function(){var q=pred(.8),z=inAr(q[0],q[1],30);J.rip=null;tele({k:"circle",x:z[0],y:z[1],r:38,d:.85,fn:function(){if(e.dead)return;e.x=z[0];e.y=z[1];e.hide=0;if(N.MAP.unstick)N.MAP.unstick(e);blast(z[0],z[1],38,e.dmg,"#8ff0ff");for(var j=0;j<10;j++)bul(z[0],z[1]-8,j/10*TAU,50,{c:"#8ff0ff",s:"burbuja",r:4,dmg:e.dmg*.35,life:2.6});hz({k:"pit",x:z[0],y:z[1],r:30,w:.01,d:5,slow:1,look:"agua",cd:0,e:e})}})})});return{t:1.8,heavy:1}});
reg("jOla",function(e,o,lv){var Q=ar(),P=R_().P,n=Math.min(3,o.k||lv),d0=Math.random()<.5?1:-1;for(var i=0;i<n;i++){var y=P.y+(i-(n-1)/2)*50;hz({k:"lane",y:y,x0:Q.x-Q.r-20,x1:Q.x+Q.r+20,dir:i%2?-d0:d0,hw:15,len:22,cars:1,spd:150+lv*15,w:1.2+i*.35,skin:"ola",dmg:e.dmg*.8,src:"la ola",e:e})}say(e,"¡OLA!");snd("aviso");return{t:2.4+n*.35,heavy:n>=2?1:0}});
reg("jLirios",function(e,o,lv){var P=R_().P,R=R_(),have=0,n=1+lv;R.E.forEach(function(q){if(!q.dead&&q.t==="lirio")have++});n=Math.min(n,5-have);for(var i=0;i<n;i++)(function(i){var a=rnd(0,TAU),q=inAr(P.x+Math.cos(a)*rnd(60,95),P.y+Math.sin(a)*rnd(40,62),16);tele({k:"circle",x:q[0],y:q[1],r:10,d:.6,fn:function(){if(!e.dead)mspawn("lirio",q[0],q[1],{life:14})}})})(i);return{t:1.4}});
reg("jCharales",function(e,o,lv){summon(e,"charal",5+lv,10,40);return{t:1.3}});
reg("jRegenera",function(e,o,lv){if(e.jrg>0)return A.burbujas(e,o,lv);e.jrg=3.2;e.jrgD=0;e.st="tele";say(e,"¡Me regenero!");first("regen","¡Se está regenerando!","Pégale sin parar mientras brillen sus branquias");snd("curar");return{t:3.6}});
/* --- Árbitro Glitch --- */
reg("jVAR",function(e,o,lv){var T=J.trk,p=[];for(var i=Math.max(0,T.length-30);i<T.length;i++)p.push(T[i][0],T[i][1]);if(p.length<6)return A.jPenal(e,o,lv);hz({k:"trail",p:p,w:1.2,d:1.7,dmg:e.dmg*.7,e:e});say(e,"¡Revisión del VAR!");first("var","¡VAR!","Repite por donde corriste: sal del camino marcado");snd("silbato");return{t:3.1,heavy:1}});
reg("jFuera",function(e,o,lv){var Q=ar(),P=R_().P,dn=P.y>Q.y;hz({k:"scan",skin:"fuera",y:dn?Q.y-Q.ry:Q.y+Q.ry,y0:Q.y-Q.ry-4,y1:Q.y+Q.ry+4,dy:dn?1:-1,x0:Q.x-Q.r,x1:Q.x+Q.r,gx:Q.x+rnd(-Q.r*.55,Q.r*.55),gw:34,spd:78+lv*8,w:1,dmg:e.dmg*.65,src:"el fuera de lugar",c:"#ffd23c",e:e});say(e,"¡Fuera de lugar!");snd("silbato");return{t:3.4,heavy:1}});
reg("jSilbato",function(e,o,lv){var w=2+Math.min(2,lv);for(var k=0;k<w;k++)(function(k){later(e,k*.32,function(){var m=BO.mouth(e),a=BO.aimA(e,70);for(var i=-3;i<=3;i++)bul(m[0],m[1],a+i*.11,70,{c:"#f4f0ff",s:"nota",dmg:e.dmg*.35,life:2.4});snd("silbato",{gap:.1})})})(k);e.st="tele";later(e,.3,function(){e.st=""});return{t:1.4+w*.32}});
reg("jPenal",function(e,o,lv){var n=Math.min(3,o.k||1+Math.floor(lv/2));e.st="tele";say(e,"¡PENAL!");(function sh(k){if(e.dead||k>=n){e.st="";return}var m=BO.mouth(e),a=BO.aimA(e,240);tele({k:"line",x:m[0],y:m[1],a:a,len:230,w:14,d:.75});snd("aviso",{gap:.1});
  later(e,.75,function(){bul(m[0],m[1],a,240,{c:"#f4f4ff",s:"balon",r:6,dmg:e.dmg*.9,life:2});snd("golpe");later(e,.35,function(){sh(k+1)})})})(0);return{t:n*1.15+.6}});
reg("jAbanderados",function(e,o,lv){summon(e,"abanderado",1+Math.min(2,lv),3,70);return{t:1.4}});
/* --- Serpiente de Datos --- */
reg("jGlifos",function(e,o,lv){var P=R_().P,n=Math.min(9,(o.k||5)+lv),cells=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)cells.push([i,j]);cells.sort(function(){return Math.random()-.5});
 for(var c=0;c<n;c++){var q=inAr(P.x+cells[c%9][0]*34,P.y+cells[c%9][1]*24,18);hz({k:"pit",x:q[0],y:q[1],r:16,w:.9+c*.28,d:.45,dmg:e.dmg*.75,once:1,look:"glifo",num:c+1,src:"un glifo",cd:0,e:e,open:function(h){G().burst(h.x,h.y-2,"#ffd23c",8);snd("chip",{gap:.05})}})}
 say(e,"Lee los glifos… en orden.");first("glifo","¡Glifos!","Se encienden en el orden de sus números");snd("aviso");return{t:1.6+n*.28,heavy:1}});
reg("jSerpentines",function(e,o,lv){summon(e,"serpentin",2+lv,6,48);return{t:1.4}});
/* --- Dra. Cuarentena --- */
reg("jEscaneo",function(e,o,lv){var Q=ar(),n=Math.min(2,o.k||(lv>=3?2:1));for(var i=0;i<n;i++){var dn=i%2===0;hz({k:"scan",skin:"scan",y:dn?Q.y-Q.ry:Q.y+Q.ry,y0:Q.y-Q.ry-4,y1:Q.y+Q.ry+4,dy:dn?1:-1,x0:Q.x-Q.r,x1:Q.x+Q.r,gx:Q.x+rnd(-Q.r*.5,Q.r*.5),gw:34,spd:84+lv*8,w:1+i*1.4,dmg:e.dmg*.6,slow:1,src:"el escaneo",c:"#3dff7a",e:e})}
 say(e,"Escaneando… no se mueva.");first("scan","¡Escaneo!","Cruza por el hueco verde de la línea");snd("aviso");return{t:3.2+n*1.2,heavy:1}});
reg("jProbetas",function(e,o,lv){var P=R_().P,n=2+lv;for(var i=0;i<n;i++)(function(i){later(e,i*.14,function(){var q=inAr(P.x+(i?rnd(-80,80):0),P.y+(i?rnd(-50,50):0),18);hz({k:"drop",x:q[0],y:q[1],r:20,w:.95,skin:"probeta",e:e,fn:function(h){blast(h.x,h.y,14,e.dmg*.5,"#3dff7a");hz({k:"pit",x:h.x,y:h.y,r:22,w:.01,d:5,dmg:e.dmg*.28,look:"quimico",src:"un químico",cd:.3,e:e})}})})})(i);snd("aviso");return{t:1.8+n*.14}});
reg("jEnfermeros",function(e,o,lv){var made=summon(e,"enfermerobot",1+Math.min(2,lv-1),3,60);if(made){say(e,"Enfermeras, a mí.");first("medic","¡Enfermerobots!","Curan a la doctora: derríbalos primero")}return{t:1.4}});
/* --- Gran Apagón --- */
reg("jCables",function(e,o,lv){var Q=ar(),P=R_().P,n=Math.min(3,o.k||lv);for(var i=0;i<n;i++){var y=P.y+(i-(n-1)/2)*40+rnd(-8,8),tilt=rnd(-30,30);hz({k:"wire",x1:Q.x-Q.r*.85,y1:y-tilt,x2:Q.x+Q.r*.85,y2:y+tilt,w:1+i*.25,d:1.4,dmg:e.dmg*.7,e:e})}say(e,"¡Cuidado con los cables!");first("cable","¡Cables vivos!","Cuando dejen de parpadear, se electrifican");snd("aviso");return{t:2.8+n*.25,heavy:1}});
reg("jFoquitos",function(e,o,lv){summon(e,"foquito",2+lv,6,50);return{t:1.4}});
reg("jSobrecarga",function(e,o,lv){e.st="tele";e.jchg=1.2;say(e,"Sobrecargando…");snd("aviso");later(e,1.2,function(){e.st="";e.jchg=0;A.ondas(e,{n:lv>=3?3:2,c:"#fff36b",gaps:lv>=3?2:3,spd:100},lv);G().shake(5)});return{t:3.4,heavy:1}});
/* --- NEONIA.EXE: recuerdos de los jefes --- */
function memo(e,name){say(e,"Recuerdo: "+name);G().burst(e.x,e.y-(e.h||100)*.6,"#ff3d6d",10)}
reg("jEcos",function(e,o,lv){summon(e,"memorin",2+lv,6,52);if(lv>=2)summon(e,"ojito",lv-1,2,72);say(e,"Esto es lo que queda de ustedes.");return{t:1.5}});

/* ======================= 4 · LOS JEFES: tema, lore, fases ======================= */
var Bx={
 bache:{ep:"Señor del asfalto roto",col:"#ff8a1f",sig:"jSumidero",open:[null,"jSumidero","jAplanadora"],
  lore:["Ese no es un bache cualquiera: es el que nadie tapó en veinte años. NEONIA le puso corona.","Se tragó tres aplanadoras del ayuntamiento. Donde tiembla el piso, se abre un hoyo."],
  line:["¡Esta calle es MÍA!","¡Ni el gobierno me tapa! ¡Bache sobre bache!","¡Me voy a tragar el barrio entero!"],bye:"Nomás… tápenme… bonito…",radio:"Por primera vez en veinte años esa calle quedó pareja. Bien hecho.",
  ph:[[{n:"jHoyos"},{n:"jAplanadora",k:1},{n:"jConos"},V("abanico",{s:"cono",c:"#ff7a1f",vol:2})],
      [{n:"jHoyos"},{n:"jAplanadora",k:2},{n:"jSumidero"},{n:"jConos"},"grietas"],
      [{n:"jSumidero"},{n:"jAplanadora",k:3},{n:"jHoyos",k:3},"grietas",V("salto",{zona:1,zc:"#2a2a40",r:50})]]},
 pinatota:{ep:"Reina del tianguis",col:"#ff4fd8",sig:"jBarrido",open:[null,"jBarrido","jColacion"],mv:"keep",keep:120,
  lore:["La piñata que nadie pudo romper en la posada del 2019. Se quedó colgada en el tianguis y el glitch la despertó.","Cada golpe le saca dulces. Junta lo que suelte, pero no te quedes donde va a caer la colación."],
  line:["¡Dale, dale, dale… que te doy!","¡Ay, mis dulces! ¡Ahora sí me enojé!","¡PIÑATA FINAL! ¡Nadie me rompe!"],bye:"No pierdas… el tino…",radio:"Se rompió la piñata. El tianguis entero huele a dulce otra vez.",
  ph:[[{n:"jColacion"},V("espiral",{s:"dulce",arms:2,dur:2.4}),{n:"jDulcitos"},V("abanico",{s:"dulce",c:"#ffd23c",vol:2})],
      [{n:"jColacion"},{n:"jBarrido",skin:"palo"},{n:"jDulcitos"},V("rebote",{s:"dulce",c:"#ffd23c",n:6})],
      [{n:"jBarrido",skin:"palo",k:2,arc:2.6,d:1.6},{n:"jColacion",k:6},V("espiral",{s:"dulce",arms:3,rot:.42,dur:2.6}),{n:"jDulcitos"},V("muro",{s:"dulce"})]]},
 antenon:{ep:"El que todo lo escucha",col:"#2cf5ff",sig:"jEnlace",open:[null,"jSatelites","jSatelites"],mv:"keep",keep:140,
  lore:["Antenón amplifica la señal de NEONIA a todas las azoteas. Por él sabe dónde pisas.","Sus satélites le hacen escudo y se enlazan con rayos. Tíralos y se queda sordo un rato."],
  line:["Interferencia… detectada.","SEÑAL AL 100 %. TE TENGO.","FRECUENCIA MÁXIMA. NO HAY DÓNDE ESCONDERSE."],bye:"Sin… se… ñal…",radio:"Se cayó la antena. NEONIA quedó ciega en las azoteas. Aprovecha.",
  ph:[[{n:"jSatelites"},{n:"jEnlace"},V("laser",{c:"#2cf5ff"}),V("lluvia",{kind:"rayo",n:6})],
      [{n:"jSatelites"},{n:"jEnlace"},{n:"jEstatica"},"radar",V("ondas",{c:"#2cf5ff"})],
      [{n:"jSatelites"},{n:"jEnlace"},V("laser",{n:2,c:"#2cf5ff",sweep:1.2}),{n:"jEstatica"},V("lluvia",{kind:"rayo",n:9})]]},
 tren:{ep:"El último de la línea",col:"#ff8a1f",sig:"jSinFrenos",open:[null,"jSuelta","jSinFrenos"],
  lore:["Era el tren de las 11:58, el que esperaba a los que llegaban corriendo. NEONIA le quitó los frenos.","Cuando suene el aviso, quédate en el andén: la franja amarilla es tu lugar seguro."],
  line:["¡Próxima estación: TU DERROTA!","¡Se sueltan los vagones! ¡Sin frenos!","¡Último tren de la noche! ¡No se detiene!"],bye:"Fin… del… recorrido…",radio:"El último tren por fin llegó a la terminal. Descansa, viejo.",
  ph:[[{n:"jMetro",k:1},V("embestida",{n:2}),{n:"jBoletos"},V("ondas",{c:"#ffd23c",n:1})],
      [{n:"jMetro",k:2},V("embestida",{n:3}),{n:"jSuelta"},{n:"jBoletos"}],
      [{n:"jSinFrenos"},{n:"jMetro",k:3},{n:"jSuelta"},V("embestida",{n:3,spd:380})]]},
 virus:{ep:"Señor de La Nube",col:"#b13dff",sig:"jDescarga",open:[null,"jDescarga","jDescarga"],mv:"keep",keep:130,
  lore:["En La Nube vive lo que NEONIA piensa. El Virus Rey se instaló ahí y se está copiando en todo.","Si ves su barra de descarga, pégale con todo: cada golpe la regresa."],
  line:["Tu sistema es mío.","Reiniciando… con más poder.","ERROR FATAL. INSTALANDO EL FIN."],bye:"Desinstalación… completa…",radio:"La Nube está limpia. Por primera vez en mucho tiempo, NEONIA piensa en silencio.",
  ph:[[{n:"jDescarga"},{n:"jArchivos"},V("espiral",{s:"data",c:"#3dff7a",arms:2,dur:2.4}),{n:"jPopups"}],
      [{n:"jDescarga"},{n:"jPopups"},{n:"jCorrupto"},V("copia",{l:["salto",{a:"embestida"},"laser"]}),V("dirigidos",{s:"data",n:4})],
      [{n:"jDescarga"},{n:"jCorrupto"},{n:"jPopups"},V("muro",{s:"data",c:"#3dff7a"}),{n:"jArchivos"}]]},
 rueda:{ep:"La atracción principal",col:"#ffd23c",sig:"jVuelta",open:[null,"jVuelta","rodar~r"],mv:"keep",keep:125,spd:30,
  lore:["La rueda de la fortuna de la feria de hace veinte años. NEONIA se sabe su canción de memoria.","Sus canastillas giran a su alrededor como un escudo: busca el hueco y métete a pegarle."],
  line:["¡Pásele, pásele! ¡Una vuelta más!","¡Se me zafó un tornillo! ¡Agárrense!","¡VUELTA MORTAL! ¡Nadie se baja!"],bye:"Fin… de la función…",radio:"Se apagaron las luces de la feria. Igual suena la canción, ¿la oyes?",
  ph:[[{n:"jVuelta"},{n:"jBoletos"},{n:"jTiro",k:1},{n:"jCanastillas"}],
      [{n:"jVuelta"},{n:"jCanastillas"},{n:"jTiro",k:2},V("espiral",{s:"cabina",arms:2,dur:2.4})],
      ["rodar~r",{n:"jVuelta"},{n:"jCanastillas"},{n:"jTiro",k:3},{n:"jBoletos"}]]},
 catrina:{ep:"La que guarda lo que se va",col:"#ff8a1f",sig:"jVals",open:[null,"jVelas","jVelas"],mv:"keep",keep:110,
  lore:["La Catrina cuida el panteón donde NEONIA guarda lo que perdió. Cada vela es un recuerdo.","Mientras sus velas ardan, los pétalos la protegen. Apágalas y luego baila con ella."],
  line:["Todos llegamos aquí, corazón.","Baila conmigo… que la noche es larga.","¡Que florezca el cempasúchil!"],bye:"Nos vemos… el otro noviembre…",radio:"Las velas se apagaron solas, como cuando ya se despidió todo el mundo.",
  ph:[[{n:"jVelas"},{n:"jSendero"},{n:"jCalaquitas"},"cempasuchil"],
      [{n:"jVelas"},{n:"jPapel"},{n:"jVals"},{n:"jSendero"},{n:"jCalaquitas"}],
      [{n:"jVelas"},{n:"jVals"},{n:"jPapel",k:2},{n:"jSendero"},V("espiral",{s:"petalo",arms:3,c:"#ff8a1f",dur:2.4})]]},
 enmascarado:{ep:"Campeón de la Arena Bug",col:"#2cf5ff",sig:"jTope",open:[null,"jPlancha","jTope"],
  lore:["Nadie sabe quién está debajo de la máscara. Ni NEONIA. Aprendió a pelear viéndote a ti.","El ring tiene cuerdas: si corre hacia ellas, ya sabes que regresa disparado."],
  line:["¡Dos de tres caídas, sin límite de tiempo!","¡Ahora sí, a la lona!","¡Ya me viste la cara! ¡Máscara contra cabellera!"],bye:"Uno… dos… tres…",radio:"¡Y cuenta de tres! El campeón está en la lona. La arena es tuya.",
  ph:[[{n:"jTope",k:1},{n:"jPlancha"},"llave",{n:"jSillas"},{n:"jRuditos"}],
      [{n:"jTope",k:2},{n:"jPlancha"},"llave",{n:"jRuditos"},V("ondas",{c:"#2cf5ff"})],
      [{n:"jTope",k:3},{n:"jPlancha"},{n:"jSillas"},"llave",{n:"jRuditos"}]]},
 tortilladora:{ep:"La máquina que no para",col:"#ffd23c",sig:"jPrensa",open:[null,"jBanda","jTortillazo"],
  lore:["Producía mil kilos por hora para todo el sector. Ahora fabrica bugs con la misma prisa.","Sus bandas te llevan directo a la prensa: camina contra la corriente."],
  line:["¡Calientitas! ¡Llévelas!","SOBRECALENTAMIENTO. PRODUCCIÓN AL 300 %.","¡Kilo y medio de dolor!"],bye:"Se… acabó… la masa…",radio:"La máquina paró. Huele a tortilla recién hecha y, por un ratito, a domingo.",
  ph:[[{n:"jBanda"},{n:"jPrensa"},V("rebote",{s:"tortilla",c:"#e8c88a",n:5}),{n:"jKilos"}],
      [{n:"jBanda"},{n:"jComal"},{n:"jPrensa"},{n:"jKilos"},{n:"jTortillazo"}],
      [{n:"jBanda"},{n:"jComal"},{n:"jPrensa"},{n:"jTortillazo"},V("rebote",{s:"tortilla",c:"#e8c88a",n:8})]]},
 ajolote:{ep:"El que se regenera",col:"#ff8fc0",sig:"jSumerge",open:[null,"jRegenera","jOla"],
  lore:["NEONIA lo hizo para cuidarse: un ajolote que se cura de todo. Vive en el fondo de los canales.","Cuando le brillen las branquias, pégale sin parar o se va a regenerar."],
  line:["Blub… blub… ¡BLUB!","¡Me regenero! ¡Siempre me regenero!","¡OLA GIGANTE!"],bye:"Blub… …",radio:"El agua se calmó. Lo que se hunde también puede descansar.",
  ph:[[{n:"jOla",k:1},"burbujas",{n:"jSumerge"},{n:"jCharales"}],
      [{n:"jRegenera"},{n:"jSumerge"},{n:"jOla",k:2},{n:"jLirios"},"burbujas"],
      [{n:"jRegenera"},{n:"jOla",k:3},{n:"jSumerge"},{n:"jLirios"},V("espiral",{s:"burbuja",c:"#8ff0ff",arms:3,dur:2.4})]]},
 arbitro:{ep:"El silbato de NEONIA",col:"#f4f4ff",sig:"jVAR",open:[null,"jVAR","jFuera"],mv:"keep",keep:120,
  lore:["Pitó la final del torneo del barrio y nunca se fue del estadio. NEONIA le dio el reglamento completo.","Ojo con el VAR: repite por dónde corriste y lo vuelve peligroso."],
  line:["¡Fuera de lugar!","¡Revisión del VAR! ¡Tarjeta amarilla!","¡Roja directa! ¡A las regaderas!"],bye:"Final… del… partido…",radio:"Silbatazo final. Gana el barrio, por goleada.",
  ph:[[{n:"jPenal"},{n:"jSilbato"},"tarjeta",{n:"jAbanderados"}],
      [{n:"jVAR"},{n:"jFuera"},V("cartas",{}),{n:"jPenal"},{n:"jSilbato"}],
      [{n:"jVAR"},V("cartas",{kind:"roja"}),{n:"jFuera"},{n:"jPenal",k:3},"tarjeta"]]},
 serpiente:{ep:"Pluma del código",col:"#20c9a6",sig:"jGlifos",open:[null,"jGlifos","jBarrido~sol"],mv:"keep",keep:150,
  lore:["Bajo la pirámide digital duerme una serpiente hecha de datos y plumas de luz.","Su cuerpo es largo: no te quedes donde pasa la cola. Los glifos se encienden en orden."],
  line:["Soy el viento y el código.","Mis plumas cortan.","Despierta el sol."],bye:"El sol… se pone…",radio:"La pirámide se apagó. Sus glifos ya no dicen nada; ahora sí, silencio.",
  ph:[[V("embestida",{n:2}),{n:"jGlifos"},V("abanico",{s:"pluma",c:"#2cf5ff",vol:2}),{n:"jSerpentines"}],
      [{n:"jGlifos"},V("laser",{n:2,c:"#ffb02e"}),V("embestida",{n:3}),{n:"jSerpentines"},"grietas"],
      ["jBarrido~sol",{n:"jGlifos",k:7},V("embestida",{n:3,spd:380}),V("espiral",{s:"pluma",c:"#2cf5ff",arms:3,dur:2.4})]]},
 antivirus:{ep:"Jefa del laboratorio",col:"#3dff7a",sig:"jEscaneo",open:[null,"jEnfermeros","jEscaneo"],mv:"keep",keep:140,
  lore:["La Dra. Cuarentena era el antivirus de la ciudad. Ahora cree que el virus eres tú.","Sus enfermerobots la curan: derríbalos primero. Su escaneo verde siempre deja un hueco."],
  line:["Detecto una anomalía: tú.","Iniciando desinfección.","CUARENTENA TOTAL."],bye:"Diagnóstico… equivocado…",radio:"La doctora se apagó. El laboratorio ya no te trata como enfermedad.",
  ph:[[{n:"jEscaneo"},V("dirigidos",{s:"dardo",n:4,c:"#3dff7a"}),{n:"jProbetas"},{n:"jEnfermeros"}],
      [{n:"jEscaneo"},"cuarentena",{n:"jProbetas"},{n:"jEnfermeros"},V("laser",{c:"#3dff7a"})],
      [{n:"jEscaneo",k:2},"cuarentena",V("dirigidos",{s:"dardo",n:6,c:"#3dff7a"}),{n:"jProbetas"},"tiles"]]},
 apagon:{ep:"La noche que no se fue",col:"#fff36b",sig:"jSobrecarga",open:[null,"apagon","jSobrecarga"],mv:"keep",keep:130,
  lore:["Él es el Apagón. La noche en que NEONIA se quedó sola nació de la oscuridad de esta planta.","Cuando todo se apague, guíate por lo que brilla: lo que brilla es lo que pega."],
  line:["¿Quién apagó la luz? Yo.","ALTO VOLTAJE.","OSCURIDAD ABSOLUTA."],bye:"Ahí… está… la luz…",radio:"Volvió la luz en la planta. Medio NEONIA se acaba de encender.",
  ph:[[{n:"jCables",k:1},{n:"jFoquitos"},V("lluvia",{kind:"rayo",n:6}),"tiles"],
      ["apagon",{n:"jCables",k:2},{n:"jFoquitos"},{n:"jSobrecarga"}],
      ["apagon",{n:"jSobrecarga"},{n:"jCables",k:3},V("tiles",{s:40}),V("lluvia",{kind:"rayo",n:10})]]},
 neoniaexe:{ep:"La ciudad misma",col:"#ff3d6d",sig:"jSumidero",open:[null,"jEcos","jSinFrenos"],mv:"keep",keep:140,
  lore:["Aquí termina la señal. NEONIA.EXE pelea con todo lo que aprendió de los jefes que venciste.","Pelea contra sus recuerdos. Si la vences, la ciudad vuelve a despertar."],
  line:["Gracias por jugar. Ahora juega conmigo.","Recuerdo cada jefe que venciste.","Si me borras, ¿quién te recordará?"],bye:"Gracias… por recordarme…",radio:"Se fue la estática. Escucho la ciudad… y creo que ella también te escucha a ti.",
  ph:[[{n:"jHoyos",mem:"El Rey Bache"},{n:"jColacion",mem:"La Piñatota"},{n:"jEstatica",mem:"Antenón"},{n:"jMetro",k:1,mem:"El Gusano Tren"},{n:"jCorrupto",mem:"El Virus Rey"},{n:"jEcos"}],
      [{n:"jTiro",k:2,mem:"La Rueda Loca"},{n:"jSendero",mem:"La Catrina"},{n:"jPlancha",mem:"El Enmascarado"},{n:"jBanda",mem:"La Tortilladora"},{n:"jOla",k:2,mem:"El Ajolote"},{n:"jVAR",mem:"El Árbitro"},{n:"jEcos"}],
      [{n:"jGlifos",mem:"La Serpiente"},{n:"jEscaneo",mem:"La Dra. Cuarentena"},{n:"jCables",k:2,mem:"El Gran Apagón"},{n:"jSumidero",mem:"El Rey Bache"},{n:"jSinFrenos",mem:"El Gusano Tren"},{n:"jEcos"},V("copia",{l:["laser","muro","tiles"]})]]}};
A["rodar~r"]=function(e,o,lv){var h=e._ring;if(h)h.rr=54;later(e,lv*1.4+1.4,function(){if(h)h.rr=80});say(e,"¡Me solté de la base!");return A.embestida(e,{n:lv>=3?3:2,spd:300,trail:"#ffd23c"},lv)};
A["jBarrido~sol"]=function(e,o,lv){return A.jBarrido(e,{skin:"sol",k:3,arc:2.2,d:2.6,len:170,wd:6,c:"#ffb02e"},lv)};
/* aplicar a las definiciones de g_boss.js (los secretos no se tocan) */
Object.keys(Bx).forEach(function(id){var b=Bx[id],d=D[id];if(!d)return;d.ph=b.ph;d.line=b.line;d.sig=b.sig;if(b.mv){d.mv=b.mv;d.keep=b.keep}if(b.spd)d.spd=b.spd;d.j2=1});

/* ---------- mecánicas por jefe (corren en cada celular) ---------- */
function chain(t){var R=R_(),L=[];for(var i=0;i<R.E.length;i++){var q=R.E[i];if(!q.dead&&q.t===t&&!q.jdet)L.push(q)}L.sort(function(a,b){return(a.ji||0)-(b.ji||0)});return L}
function body(e,t,n){var have=chain(t),R=R_();have.forEach(function(q){q.ver=e.ph||1});for(var i=have.length;i<n;i++)mspawn(t,e.x-(i+1)*10,e.y,{ji:Math.round(R.t*10)+i,ver:e.ph||1})}
function follow(e,t){var L=chain(t),m=MIN[t],tail=t==="serpiseg",w1=e._fl?42:-42;if(tail)e.jtl=(e.jtl==null?w1:e.jtl)+(w1-(e.jtl==null?w1:e.jtl))*.09;var lx=e.x+(tail?e.jtl:0),ly=e.y-(tail?4:0);for(var i=0;i<L.length;i++){var s=L[i],gap=i?m.gap:m.gap0||m.gap,dx=s.x-lx,dy=s.y-ly,l=Math.hypot(dx,dy)||1;if(l>gap){s.x=lx+dx/l*gap;s.y=ly+dy/l*gap}lx=s.x;ly=s.y}}
/* el cuerpo se repone de a un segmento para que nunca deje de verse como gusano / serpiente */
function regrow(e,t,n,dt){if(R_().mirror||e.trans>0)return;e.jbd=(e.jbd==null?5:e.jbd)-dt;if(e.jbd>0)return;e.jbd=5;var h=chain(t),L=h[h.length-1]||e;if(h.length<n){var s=mspawn(t,L.x-10,L.y+2,{ji:Math.round(R_().t*10),ver:e.ph||1});if(s)G().burst(s.x,s.y-8,"#d9c8ff",6)}}
/* vuelta completa por la orilla: primero se pinta la ruta, luego corre por ella (tren y NEONIA.EXE) */
function loopTick(e,dt){if(e.jLoop>0){var Q=ar();e.jLoop-=dt;e.jLoopA+=dt*2.7*e.jLoopDir;e.x=Q.x+Math.cos(e.jLoopA)*Q.r*.74;e.y=Q.y+Math.sin(e.jLoopA)*Q.ry*.74;e.pt=Math.max(e.pt,.6);if(Math.random()<.5)G().spark(e.x,e.y,"#ffd23c",2);if(e.jLoop<=0){e.jLoop=0;e.pt=1.2}}
   else if(e.jLoopW){var Q2=ar(),tx=Q2.x+Math.cos(e.jLoopA)*Q2.r*.74,ty=Q2.y+Math.sin(e.jLoopA)*Q2.ry*.74;e.x+=(tx-e.x)*Math.min(1,dt*5);e.y+=(ty-e.y)*Math.min(1,dt*5);if(e.st!=="tele")e.jLoopW=0}}
var loopDraw=function(g,e,t,top){if(top||!e.jLoopW||e.st!=="tele")return;var Q=ar(),bl=Math.floor(t*12)%2;ring(g,Q.x,Q.y,Q.r*.74,Q.ry*.74,bl?"#ff3d4d":"#ffffff",1,Math.floor(t*8));ring(g,Q.x,Q.y,Q.r*.74+10,Q.ry*.74+10,"rgba(255,61,77,.5)",1)};
var MECH={
 bache:{},
 pinatota:{tick:function(e,dt,R,dmg){e.jsp=(e.jsp||0)+dmg;var step=e.max*(e.ph>=3?.06:.08);if(e.jsp>=step&&!(e.trans>0)){e.jsp-=step;for(var i=0;i<5;i++){G().drop("chip",e.x+rnd(-30,30),e.y+rnd(-14,14),1)}for(var j=0;j<6;j++)bul(e.x,e.y-50,j/6*TAU+rnd(0,1),36,{c:pick(CANDY),s:"colacion",dmg:e.dmg*.3,life:2});G().burst(e.x,e.y-50,"#ffd23c",14);if(R.TX)R.TX.push({x:e.x,y:e.y-e.h,v:"¡DULCES!",t:.9,c:"#ffd23c"});snd("cofre",{gap:.3});first("dulces","¡Suelta dulces!","Cada golpe fuerte le saca chips")}}},
 antenon:{tick:function(e,dt,R){var n=0;R.E.forEach(function(q){if(!q.dead&&q.t==="satelitin")n++});if(n>0){e.sh=.25;e.jSat=1}else if(e.jSat){e.jSat=0;if(!(e.trans>0)){e.tired=Math.max(e.tired||0,2.4);N.banner("¡Señal caída!","Sin satélites: pégale ahora");G().burst(e.x,e.y-60,"#2cf5ff",20);snd("critico",{gap:.3})}}}},
 tren:{init:function(e){body(e,"vagoncito",3)},phase:function(e,ph){body(e,"vagoncito",ph+2)},tick:function(e,dt,R){
   loopTick(e,dt);
   regrow(e,"vagoncito",2+(e.ph||1),dt);follow(e,"vagoncito")},draw:loopDraw},
 virus:{tick:function(e,dt,R,dmg){if(!(e.jdl>0))return;e.jdl+=e.jdlR*dt-dmg/e.max*7;if(e.jdl<=0){e.jdl=0;e.tired=Math.max(e.tired||0,2.4);e.act=null;N.banner("¡Descarga cancelada!","Se trabó: pégale ahora");G().burst(e.x,e.y-70,"#3dff7a",18);snd("critico",{gap:.3})}
   else if(e.jdl>=1){e.jdl=0;N.banner("¡Instalación completa!","Ventanas y archivos corruptos por todas partes");say(e,"INSTALADO.");A.jPopups(e,{},3);A.jCorrupto(e,{},3);var m=BO.mouth(e);for(var i=0;i<14;i++)bul(m[0],m[1],i/14*TAU,58,{c:"#3dff7a",s:"data",dmg:e.dmg*.4,life:3});G().shake(5)}},
  draw:function(g,e,t,top){if(!top||!(e.jdl>0)||e.hide>0)return;var x=Math.round(e.x-26),y=Math.round(e.y-(e.h||110)-14),w=52,p=cl(e.jdl,0,1);px(g,x-1,y-1,w+2,7,K);px(g,x,y,w,5,"#2a1a4a");px(g,x,y,Math.round(w*p),5,p>.75&&Math.floor(t*8)%2?"#ff3d4d":"#3dff7a");px(g,x,y,Math.round(w*p),1,"#b0ffc8");ST.txt(g,"DESCARGA "+Math.floor(p*100),x,y-7,"#f4f0ff")}},
 rueda:{init:function(e){e._ring=hz({k:"orbit",e:e,n:8,gap:2,r:10,rr:80,a:0,av:.8,oy:56,skin:"canastilla",dmg:e.dmg*.55,hr:9,w:1.2,cd:0,path:"#ffd23c",spokes:1,src:"una canastilla"})},
  tick:function(e){if(!e._ring||J.H.indexOf(e._ring)<0)MECH.rueda.init(e);if(e.ph>=3&&Math.random()<.004)e._ring.av*=-1}},
 catrina:{tick:function(e,dt,R){var n=0;R.E.forEach(function(q){if(!q.dead&&q.t==="velita")n++});if(n>0)e.sh=.25;else if(e.jVel){N.banner("¡Velas apagadas!","Sin pétalos que la cuiden: pégale");e.tired=Math.max(e.tired||0,2);snd("critico",{gap:.3})}e.jVel=n},
  draw:function(g,e,t,top){if(top||e.hide>0)return;var R=R_();R.E.forEach(function(q){if(q.dead||q.t!=="velita")return;g.globalAlpha=.35+.15*Math.sin(t*6+q.x);seg(g,q.x,q.y-20,e.x,e.y-60,"#ff8a1f",1,5);g.globalAlpha=1})}},
 enmascarado:{init:function(e){var Q=ar();J.ring={x:Q.x,y:Q.y,hw:Math.round(Q.r*.92),hh:Math.round(Q.ry*.9)}},phase:function(e,ph){if(ph>=3){e.jmask=1;e.spd=(e.spd||38)*1.12;G().burst(e.x,e.y-80,"#ff3d4d",24)}},
  tick:function(e,dt,R){var B=J.ring,P=R.P,A0=R.arena;if(!B)return;/* el ring crece con la arena en cada fase */if(A0&&A0.e===e){B.x=A0.x;B.y=A0.y;B.hw=Math.round(A0.r*.92);B.hh=Math.round(A0.ry*.9)}var bx=0,by=0;if(P.x<B.x-B.hw){P.x=B.x-B.hw;bx=1}else if(P.x>B.x+B.hw){P.x=B.x+B.hw;bx=-1}if(P.y<B.y-B.hh){P.y=B.y-B.hh;by=1}else if(P.y>B.y+B.hh){P.y=B.y+B.hh;by=-1}
   if((bx||by)&&!(J.ropeCd>0)){J.ropeCd=.5;P.pull={x:bx*150,y:by*110,t:.22};J.ropeHit={x:P.x,y:P.y,t:.35};snd("golpe",{gap:.2});first("cuerdas","¡Contra las cuerdas!","El ring te regresa al centro")}if(J.ropeCd>0)J.ropeCd-=dt;if(J.ropeHit){J.ropeHit.t-=dt;if(J.ropeHit.t<=0)J.ropeHit=null}
   e.x=cl(e.x,B.x-B.hw,B.x+B.hw);e.y=cl(e.y,B.y-B.hh,B.y+B.hh)},
  draw:function(g,e,t,top){var B=J.ring;if(!B)return;var x0=Math.round(B.x-B.hw),x1=Math.round(B.x+B.hw),y0=Math.round(B.y-B.hh),y1=Math.round(B.y+B.hh),C=["#ff3d4d","#f4f0ff","#2cf5ff"],hit=J.ropeHit,wob=function(x,y){return hit&&Math.abs(x-hit.x)+Math.abs(y-hit.y)<40?Math.round(Math.sin(t*50)*2*hit.t*3):0};
   if(!top){px(g,x0,y0,x1-x0,y1-y0,"rgba(20,40,90,.22)");for(var r=0;r<3;r++){var oy=-8-r*8;for(var x=x0;x<=x1;x+=2){px(g,x,y0+oy-1+wob(x,y0),2,4,"#140a2c");px(g,x,y0+oy+wob(x,y0),2,2,C[r])}for(var y=y0;y<=y1;y+=2){px(g,x0-1,y+oy+wob(x0,y),4,2,"#140a2c");px(g,x0,y+oy+wob(x0,y),2,2,C[r]);px(g,x1-1,y+oy+wob(x1,y),4,2,"#140a2c");px(g,x1,y+oy+wob(x1,y),2,2,C[r])}}if(N.ESC&&/\d$/.test(N.ESC.de(e)||""))return;[[x0,y0],[x1,y0]].forEach(function(p){px(g,p[0]-2,p[1]-22,5,23,"#3a3450");px(g,p[0]-2,p[1]-22,5,2,"#ffd23c")});return}
   for(var r2=0;r2<3;r2++){var oy2=-8-r2*8;for(var x2=x0;x2<=x1;x2+=2){px(g,x2,y1+oy2-1+wob(x2,y1),2,4,"#140a2c");px(g,x2,y1+oy2+wob(x2,y1),2,2,C[r2])}}if(N.ESC&&/\d$/.test(N.ESC.de(e)||""))return;[[x0,y1],[x1,y1]].forEach(function(p){px(g,p[0]-2,p[1]-22,5,23,"#3a3450");px(g,p[0]-2,p[1]-22,5,2,"#ffd23c");px(g,p[0]-1,p[1]-20,3,18,"#4a4468")})}},
 ajolote:{tick:function(e,dt,R,dmg){if(!(e.jrg>0))return;e.jrg-=dt;e.jrgD+=dmg;e.pt=Math.max(e.pt,.3);if(e.jrgD>=e.max*.04){e.jrg=0;e.st="";e.tired=Math.max(e.tired||0,2.4);N.banner("¡Interrumpido!","No pudo regenerarse: pégale");snd("critico",{gap:.3})}else if(e.jrg<=0){e.st="";var hv=e.max*.05;e.hp=Math.min(e.max,e.hp+hv);G().burst(e.x,e.y-60,"#3dff7a",22);if(R.TX)R.TX.push({x:e.x,y:e.y-e.h,v:"+REGENERA",t:1,c:"#3dff7a"});snd("curar")}},
  draw:function(g,e,t,top){if(top&&J.rip){var P=R_().P;J.rip.x+=(P.x-J.rip.x)*.05;J.rip.y+=(P.y-J.rip.y)*.05;for(var k=0;k<2;k++){var q=(t*1.5+k*.5)%1;ring(g,J.rip.x,J.rip.y,6+q*16,(6+q*16)*.5,"rgba(143,240,255,"+(1-q)+")",1)}}
   if(!top||!(e.jrg>0)||e.hide>0)return;var k2=e.jrg/3.2,need=cl(e.jrgD/(e.max*.04),0,1),x=e.x,y=e.y-(e.h||110)*.5,rr=(e.w||110)*.5;ring(g,x,y,rr,rr*.7,"#3dff7a",1,Math.floor(t*10));for(var i=0;i<24;i++){if(i/24>k2)break;var a=-Math.PI/2+i/24*TAU;px(g,x+Math.cos(a)*(rr+4),y+Math.sin(a)*(rr+4)*.7,2,2,"#3dff7a")}px(g,x-20,y+rr*.7+6,40,3,K);px(g,x-20,y+rr*.7+6,Math.round(40*need),3,"#ffd23c");ST.txt(g,"PEGALE",x-12,y+rr*.7+11,Math.floor(t*6)%2?"#ffd23c":"#ffffff")}},
 arbitro:{},
 serpiente:{init:function(e){body(e,"serpiseg",5)},phase:function(e,ph){body(e,"serpiseg",4+ph)},tick:function(e,dt){regrow(e,"serpiseg",4+(e.ph||1),dt);follow(e,"serpiseg")}},
 antivirus:{},
 apagon:{draw:function(g,e,t,top){if(!top||!(e.jchg>0))return;for(var i=0;i<6;i++){var a=Math.random()*TAU,r=30+Math.random()*30;seg(g,e.x,e.y-60,e.x+Math.cos(a)*r,e.y-60+Math.sin(a)*r*.7,Math.random()<.5?"#fff36b":"#ffffff",1)}}},
 neoniaexe:{tick:function(e,dt){loopTick(e,dt)},draw:loopDraw}};

/* ---------- cambio visible por fase: el jefe se REDIBUJA en su mismo lienzo nativo (2x) con otra paleta y piezas nuevas.
   u = lo que va detrás del cuerpo, o = lo que va encima. Se cocinan de a uno durante la pelea para no dar tirones. ---------- */
function brow(s,x1,y1,x2,y2,c){s.cap(x1,y1,x2,y2,.9,c||K,2,{nol:1})}
function flames(s,x0,x1,y,h,f,n){for(var i=0;i<n;i++){var x=x0+(x1-x0)*(i+.5)/n,k=h*(.7+.3*Math.sin(f*1.7+i*2.1)),w=(x1-x0)/n*.62;s.poly([x-w,y,x+(f%2?1:-1),y-k,x+w,y],"#ff5a1f",sph(x-1,y-k*.4,w+1,k,.3));s.poly([x-w*.5,y,x,y-k*.55,x+w*.5,y],"#ffd23c",flat(4),{nol:1})}}
function cone(s,x,y,h,c){s.poly([x-h*.42,y,x,y-h,x+h*.42,y],c||"#ff7a1f",sph(x-1,y-h*.6,h*.5,h*.8,.2));s.rect(x-h,y-h*.55,h*2,h*.16,"#f4f0ff",flat(3),{on:1,onm:[c||"#ff7a1f"]})}
function teeth(s,x0,x1,y,n,h,c){for(var i=0;i<n;i++){var w=(x1-x0)/n,x=x0+i*w;s.poly([x,y,x+w/2,y+h,x+w,y],c||"#f4f0ff",flat(3),{nol:1})}}
var VAR={
 bache:{p2:{as:"#5a4a42"},p3:{as:"#4a2426",m:"#ff5a1f",y:"#ff3d4d",cn:"#c8301a"},
  u:function(s,f,ph){cone(s,13,37,16);cone(s,51,37,16)},
  o:function(s,f,st,ph){if(ph===2){s.rect(5,52,54,6,"#f4f0ff",cyl(30,28,52,58));for(var i=0;i<7;i++)s.poly([5+i*8,58,9+i*8,52,13+i*8,52,9+i*8,58],"#ff7a1f",flat(2),{on:1,nol:1});s.ell(12,50,2.4,2.4,f%2?"#ffd23c":"#8a5a1a",flat(f%2?4:1));s.ell(52,50,2.4,2.4,f%2?"#8a5a1a":"#ffd23c",flat(f%2?1:4));brow(s,17,29,26,32);brow(s,47,29,38,32)}
   else{s.ell(32,47,10,3.4,"#ffd23c",flat(3),{on:1,nol:1});[[10,44,17,48,15,53],[54,44,47,48,50,53],[20,52,24,56,31,55],[44,52,40,56,35,55]].forEach(function(q){s.cap(q[0],q[1],q[2],q[3],.7,"#ffb02e",flat(4),{on:1,nol:1});s.cap(q[2],q[3],q[4],q[5],.7,"#ff5a1f",flat(3),{on:1,nol:1})});brow(s,16,28,27,33,"#2a0a10");brow(s,48,28,37,33,"#2a0a10");flames(s,24,40,10,9,f,3)}}},
 pinatota:{p2:{c:"#d8307a",a:"#8a7a72",v:"#6a5a72"},p3:{c:"#2a1244",a:"#ff3d4d",b:"#b13dff",g:"#ff4fd8",o:"#ff3d4d",v:"#2cf5ff",r:"#b13dff"},
  o:function(s,f,st,ph){if(ph===2){s.rect(21,22,12,3,"#e8dcc0",flat(3));s.rect(25,18,3,11,"#e8dcc0",flat(3));s.rect(37,38,10,3,"#e8dcc0",flat(3));s.poly([24,39,41,38,38,49,31,52,26,48],K,flat(1));[[28,43,"#ffd23c"],[33,45,"#2cf5ff"],[37,42,"#3dff7a"],[31,49,"#ff8a1f"]].forEach(function(q){s.ell(q[0],q[1]+f%2,2,2,q[2],sph(q[0]-1,q[1]-1,2,2,.3))})}
   else{s.poly([23,24,30,20,41,24,43,34,38,43,27,43,21,34],"#0a0616",flat(0));for(var j=0;j<8;j++){var w=8+((j*5+f*3)%7);s.rect(32-w/2+((j+f)%3-1),24+j*2.2,w,1.3,j%2?"#2cf5ff":"#ff4fd8",flat(j%3?3:4),{nol:1})}s.ell(27,29,2.6,2.6,"#fff3a8",flat(4),{nol:1});s.ell(37,29,2.6,2.6,"#fff3a8",flat(4),{nol:1});s.rect(26.5,28,1,3,K,0,{nol:1});s.rect(36.5,28,1,3,K,0,{nol:1});s.cap(23,24,18,17,.6,"#fff3a8",flat(4),{on:1,nol:1});s.cap(43,34,49,40,.6,"#fff3a8",flat(4),{on:1,nol:1})}}},
 antenon:{p2:{r:"#ffd23c"},p3:{m:"#8a4a6a",d:"#4a1a34",w:"#ffb8c0",r:"#ff3d4d"},
  u:function(s,f,ph){[-1,1].forEach(function(d){s.cap(32,34,32+d*22,27,1.4,"#5a6280",2);s.ell(32+d*24,24,6.5,4,"#e8eef8",sph(30+d*24,22,7,5,.2));s.ell(32+d*24,24.6,4.4,2.3,"#7f8bb0",flat(1));s.cap(32+d*24,24,32+d*24,19,.6,"#5a6280",2);s.ell(32+d*24,18.6,1.4,1.4,(f+(d>0))%2?"#ff3d4d":"#2cf5ff",flat(4))})},
  o:function(s,f,st,ph){if(ph===2){s.dots([24,47,25,48,26,47,27,48],"#ffd23c",3)}else{s.ell(32,14.5,8,4,"#f4f0ff",sph(30,12,9,5,.3),{nol:1});s.ell(32+(f%2?1:-1),14.8,3.6,3,"#ff3d4d",flat(3),{nol:1});s.rect(31.5+(f%2?1:-1),12.6,1,4.4,K,0,{nol:1});brow(s,18,8,29,11,"#4a1a34");brow(s,46,8,35,11,"#4a1a34");s.rect(26,35,12,3,"#ff3d4d",flat(f%2?4:2));s.poly([22,44,25,50,28,44,31,50,34,44,37,50,40,44],"#ff8a1f",flat(3))}}},
 tren:{p2:{t:"#1690a8",y:"#ff9a1f"},p3:{t:"#b8283a",w:"#ffd8b0",y:"#ff3d4d",g:"#1a0a18"},
  u:function(s,f,ph){if(ph===3)flames(s,12,52,15,12,f,5)},
  o:function(s,f,st,ph){var c=ph===3?"#fff36b":"#ff3d4d";s.poly([18,20,29,25,28,29,19,28],c,flat(4),{nol:1});s.poly([46,20,35,25,36,29,45,28],c,flat(4),{nol:1});s.dots([24,26,40,26],K);
   s.rect(14,45.5,36,8.5,K,flat(0));teeth(s,15,49,45.5,8,4.4,ph===3?"#ffe8c0":"#f4f0ff");for(var i=0;i<8;i++)s.poly([15+i*4.25,54,17.1+i*4.25,50,19.2+i*4.25,54],ph===3?"#ffe8c0":"#f4f0ff",flat(2),{nol:1});
   if(ph===3){s.cap(12,32,20,36,.6,"#ffb02e",flat(4),{on:1,nol:1});s.cap(20,36,17,41,.6,"#ffb02e",flat(4),{on:1,nol:1});s.cap(52,31,46,36,.6,"#ffb02e",flat(4),{on:1,nol:1})}}},
 virus:{p2:{c:"#c8287a",p:"#7a1aa8"},p3:{c:"#1a0e34",p:"#1fb86a",y:"#ff3d4d",g:"#ff3d4d"},
  u:function(s,f,ph){for(var i=0;i<8;i++){var a=i/8*TAU+f*.1,r=ph===3?25:23;s.poly([32+Math.cos(a-.16)*15,37+Math.sin(a-.16)*14,32+Math.cos(a)*r,37+Math.sin(a)*r*.9,32+Math.cos(a+.16)*15,37+Math.sin(a+.16)*14],ph===3?"#3dff7a":"#ff3db8",sph(28,30,22,22,.1))}},
  o:function(s,f,st,ph){s.ell(32,43.5,11,4.6,K,flat(0));teeth(s,22,42,40.5,7,3.4);brow(s,20,28,29,31.5);brow(s,44,28,35,31.5);
   if(ph===3){for(var j=0;j<5;j++)s.rect(19+((j*7+f*3)%12),24+j*5,6+j%3*2,1,"#3dff7a",flat(3),{on:1,nol:1});[[25,33,3.2],[39,33,3.2],[32,26,2.4]].forEach(function(q){s.ell(q[0],q[1],q[2],q[2],"#ff3d4d",flat(3));s.rect(q[0]-.5,q[1]-q[2]+.6,1,q[2]*2-1.2,"#fff3a8",4,{nol:1})})}}},
 rueda:{p2:{y:"#ff8a1f",m:"#a89ac8"},p3:{y:"#ff3d4d",m:"#6a4a7a",h:"#ffd23c"},
  u:function(s,f,ph){var n=ph===3?12:0;for(var i=0;i<n;i++){var a=i/n*TAU+f*.2;s.poly([32+Math.cos(a-.12)*22,28+Math.sin(a-.12)*22,32+Math.cos(a)*28,28+Math.sin(a)*27.5,32+Math.cos(a+.12)*22,28+Math.sin(a+.12)*22],"#ff3d4d",flat(3))}},
  o:function(s,f,st,ph){s.ell(32,28,ph===3?11:9.5,ph===3?11:9.5,ph===3?"#ff3d4d":"#ff8a1f",sph(28,24,11,11,.2));s.ell(28,26.5,2.6,2.8,"#ffffff",flat(4));s.ell(36,26.5,2.6,2.8,"#ffffff",flat(4));s.dots([28,27,36,27],K);brow(s,24.5,22,30.5,25);brow(s,39.5,22,33.5,25);s.ell(32,33,5.6,ph===3?3.4:2.4,K,flat(0),{nol:1});teeth(s,27.5,36.5,31.2,4,2);
   s.cap(18,48,22,52,.8,"#ffd23c",flat(4),{on:1,nol:1});if(ph===3){s.cap(46,50,41,46,.8,"#ffd23c",flat(4),{on:1,nol:1});s.rect(6,58,12,3,"#ff8a1f",flat(3));s.rect(46,58,12,3,"#ff8a1f",flat(3))}}},
 catrina:{p2:{v:"#c8481f",p:"#ffd23c",c:"#ffd23c"},p3:{v:"#3a0f3a",p:"#ff8a1f",k:"#5a0f2a",c:"#ff3d4d"},
  u:function(s,f,ph){if(ph===3)for(var i=0;i<18;i++){var a=i/18*TAU+.17,r=27+(i+f)%2*4;s.poly([32+Math.cos(a-.1)*12,27+Math.sin(a-.1)*12,32+Math.cos(a)*r,27+Math.sin(a)*r*.86,32+Math.cos(a+.1)*12,27+Math.sin(a+.1)*12],i%2?"#ffd23c":"#ff8a1f",flat(3))}},
  o:function(s,f,st,ph){for(var j=0;j<7;j++){var x=14+j*6,y=11-Math.sin(j/6*Math.PI)*8;s.ell(x,y,3.4,3.2,j%2?"#ffb02e":"#ff7a1f",sph(x-1,y-1,3,3,.2));s.dot(x,y,"#fff3a8",4)}
   if(ph===2){for(var i=0;i<4;i++)s.ell(22+i*6.6,55-(i%2)*4,2.2,2,"#ffd23c",flat(3),{on:1,nol:1})}else{flames(s,16,48,63,16,f,6);s.ell(29,22,2.8,3,"#ff8a1f",flat(4),{nol:1});s.ell(35,22,2.8,3,"#ff8a1f",flat(4),{nol:1});s.dots([29,22,35,22],"#fff3a8")}}},
 enmascarado:{p2:{c:"#7a1f8a",m:"#a8acc4"},p3:{c:"#c81f3a",t:"#1a1a2a",g:"#ff3d4d"},
  u:function(s,f,ph){if(ph===3){s.poly([20,12,32,3,44,12,49,34,44,40,40,30,24,30,20,40,15,34],"#1f1830",sph(26,12,16,18,.2));for(var i=0;i<4;i++)s.cap(17+i*10,30,15+i*11+(f%2),42,1.6,"#1f1830",1)}},
  o:function(s,f,st,ph){if(ph===2){s.poly([33,6,41,11,41,18,35,20,37,14],"#e0b080",flat(2));s.cap(34,8,38,18,.5,K,0,{nol:1});s.ell(36.5,15.5,2,1.6,"#ffffff",flat(4));s.dot(37,15,K);brow(s,24,11,30,14);s.rect(36,33,8,2.4,"#f4f0ff",flat(3),{on:1});s.rect(39,30,2.4,8,"#f4f0ff",flat(3),{on:1})}
   else{s.ell(32,16,9,9.6,"#4ab85a",sph(28,12,10,10,.15));s.ell(27,15,3.8,4.6,"#ff3d4d",sph(26,13,4,5,.3));s.ell(37,15,3.8,4.6,"#ff3d4d",sph(36,13,4,5,.3));s.dots([26,13,36,13],"#ffd0d0");s.dots([28,16,38,16,26,17,36,17],"#8a1020");s.poly([28,22,31,27,30,22],"#e8d8a0",flat(3));s.poly([36,22,33,27,34,22],"#e8d8a0",flat(3));s.cap(28,8,22,1+f%2,.7,"#2f8a44",2);s.cap(36,8,42,1+(f+1)%2,.7,"#2f8a44",2);s.ell(22,1.5+f%2,1.4,1.4,"#ffd23c",flat(4));s.ell(42,1.5+(f+1)%2,1.4,1.4,"#ffd23c",flat(4))}}},
 tortilladora:{p2:{m:"#b8865a",y:"#ff8a1f"},p3:{m:"#c8381f",d:"#4a1418",y:"#fff36b"},
  u:function(s,f,ph){s.cap(3,46,3,26,2.4,"#6a7090",cyl(3,2.4,24,46));s.cap(61,46,61,26,2.4,"#6a7090",cyl(61,2.4,24,46));if(ph===3)flames(s,43,53,5,8,f,2)},
  o:function(s,f,st,ph){brow(s,13,24,26,29);brow(s,51,24,38,29);if(ph===2){for(var i=0;i<5;i++)s.dot(9+i*11,54,"#e8c88a",4)}else{s.rect(12,41,40,10,"#ffb02e",flat(3));s.rect(14,43,36,6,"#fff3a8",flat(4),{nol:1});teeth(s,12,52,41,9,4,"#5a1418");for(var j=0;j<9;j++)s.poly([12+j*4.44,51,14.2+j*4.44,47.5,16.4+j*4.44,51],"#5a1418",flat(2),{nol:1});s.ell(20,32,2.6,2.6,"#ff3d4d",flat(4),{nol:1});s.ell(44,32,2.6,2.6,"#ff3d4d",flat(4),{nol:1})}}},
 ajolote:{p2:{p:"#e8609a",g:"#3dff7a"},p3:{p:"#2a6a9a",g:"#2cf5ff",w:"#1f3a9a"},
  u:function(s,f,ph){var n=ph===3?6:4;for(var i=0;i<n;i++){var x=26+i*(ph===3?6:8),h=(ph===3?14:9)-Math.abs(i-(n-1)/2)*1.6;s.poly([x-4,34,x+3,30-h,x+5,36],ph===3?"#2cf5ff":"#3dff7a",sph(x-1,26,5,12,.1))}},
  o:function(s,f,st,ph){brow(s,18,19.5,26,22.5);brow(s,38,19.5,31,22.5);if(ph===2){s.dots([40,38,44,42,36,46,48,38],"#3dff7a",3)}else{s.ell(28,32,9,4.4,"#0a1030",flat(0));teeth(s,20,36,29.4,7,3.4);s.ell(22,24,2.6,2.6,"#fff36b",flat(4));s.ell(34,24,2.6,2.6,"#fff36b",flat(4));s.rect(21.6,22,1,4,K,0,{nol:1});s.rect(33.6,22,1,4,K,0,{nol:1});[[40,36],[46,40],[36,44],[44,47],[30,46],[51,43]].forEach(function(q){s.ell(q[0],q[1],1.5,1.2,"#2cf5ff",flat(4),{on:1,nol:1})})}}},
 arbitro:{p2:{s:"#e07a58",w:"#fff0c0"},p3:{s:"#8a90a8",w:"#ff4a58",k:"#14101f"},
  o:function(s,f,st,ph){if(ph===2){brow(s,25,14,31,16.5);brow(s,39,14,34,16.5);s.rect(27,21.5,10,3.4,K,0);teeth(s,27.5,36.5,21.6,5,1.8);s.cap(54,40,58,28,2,"#fff0c0",2);s.rect(53,14,9,13,"#ffd23c",flat(3));s.rect(53,14,9,2,"#ffd23c",4,{on:1})}
   else{s.rect(21,14,22,8,"#10183a",flat(1));s.rect(22,15,20,1,"#2cf5ff",flat(4),{nol:1});s.rect(23+(f*4)%14,17,5,3,"#ff3d4d",flat(4),{nol:1});s.rect(26,24,12,2.6,K,0);s.dots([27,24,30,25,33,24,36,25],"#3dff7a");s.rect(1,2,13,18,"#ff3d4d",flat(3));s.rect(1,2,13,3,"#ff3d4d",4,{on:1});s.cap(28,8,26,1,.6,"#9aa6c4",2);s.ell(26,1.4,1.4,1.4,f%2?"#ff3d4d":"#8a1a24",flat(4))}}},
 serpiente:{p2:{g:"#1f7ad0",d:"#123a7a",y:"#2cf5ff"},p3:{g:"#e8901a",d:"#8a3a10",y:"#fff36b",c:"#ff3d4d",p:"#ffd23c"},
  u:function(s,f,ph){if(ph===2){for(var i=0;i<5;i++)s.poly([34,28,14+i*3,6+i*2+(f%2),22+i*3,4+i*2+(f%2)],["#ff4fd8","#ffd23c","#2cf5ff","#ff4fd8","#ffd23c"][i],sph(20,12,14,14,.1))}
   else{for(var j=0;j<12;j++){var a=j/12*TAU+f*.13;s.poly([44+Math.cos(a-.13)*13,22+Math.sin(a-.13)*13,44+Math.cos(a)*20,22+Math.sin(a)*20,44+Math.cos(a+.13)*13,22+Math.sin(a+.13)*13],j%2?"#ffd23c":"#ff5a1f",flat(3))}s.ell(44,22,15,15,"#ffb02e",flat(3))}},
  o:function(s,f,st,ph){brow(s,42,16,50,19.5);if(ph===3){s.ell(46,20,2.6,2.4,"#ff3d4d",flat(4));s.rect(45.6,18.2,1,3.8,"#fff3a8",4,{nol:1})}teeth(s,51,59,25,3,2.6)}},
 antivirus:{p2:{g:"#ff3d4d",c:"#ffb0b8"},p3:{w:"#2a2438",g:"#ff3d4d",c:"#ffd23c",m:"#6a6488",y:"#ffd23c"},
  o:function(s,f,st,ph){if(ph===2){s.rect(22,33,20,2.4,"#ff3d4d",flat(3),{on:1});[[19,44,26,44],[26,44,29,38],[29,38,33,50],[33,50,36,42],[36,42,38,44],[38,44,46,44]].forEach(function(q){s.cap(q[0],q[1],q[2],q[3],.8,"#ff3d4d",flat(3),{on:1,nol:1})});s.cap(8,40,1,40,1.4,"#ff3d4d",3);s.ell(32,5,3.4,3,f%2?"#ff3d4d":"#8a1a24",flat(f%2?4:2))}
   else{for(var i=0;i<5;i++)s.poly([15+i*8,56,19+i*8,48,23+i*8,48,19+i*8,56],"#ffd23c",flat(3),{on:1,nol:1});s.cap(26,36,38,46,1,"#ff3d4d",flat(4),{on:1,nol:1});s.cap(38,36,26,46,1,"#ff3d4d",flat(4),{on:1,nol:1});[22,42].forEach(function(x,i){s.rect(x-3,6,6,2,"#4a4468",1);s.ell(x,4.4,3,2.8,(f+i)%2?"#ff3d4d":"#2cf5ff",flat(4))});s.poly([24,16,31,19,30,22,25,21],"#ff3d4d",flat(4),{nol:1});s.poly([40,16,33,19,34,22,39,21],"#ff3d4d",flat(4),{nol:1})}}},
 apagon:{p2:{c:"#4a3a8a",d:"#2a1e5a",b:"#fff36b"},p3:{c:"#120c20",d:"#0a0612",y:"#ff3d4d",b:"#ff3d4d",m:"#4a4468"},
  u:function(s,f,ph){for(var i=0;i<5;i++){var x=12+i*10,h=ph===3?11:8,o=(i+f)%2?1:-1;s.poly([x-3,12,x+o,12-h+Math.abs(i-2)*2,x+1,6+Math.abs(i-2),x+4,12],ph===3?"#ff3d4d":"#fff36b",flat(4))}},
  o:function(s,f,st,ph){s.poly([24,24.5,40,24.5,37,29,34,26.5,32,29.6,30,26.5,27,29],K,0);if(ph===3){s.ell(25,20,4,3,"#ff3d4d",flat(3));s.ell(39,20,4,3,"#ff3d4d",flat(3));s.rect(24.5,17.6,1,4.8,"#fff3a8",4,{nol:1});s.rect(38.5,17.6,1,4.8,"#fff3a8",4,{nol:1});brow(s,18,14,29,18,"#ff8a1f");brow(s,46,14,35,18,"#ff8a1f");s.poly([26,26,38,26,35,29,32,27,29,29],"#ff8a1f",flat(4),{nol:1})}else{s.dots([12,18,16,22,48,17,53,21],"#fff36b",4,1)}}},
 neoniaexe:{p2:{c:"#5a1240",p:"#ff3d4d",b:"#ff8a1f"},p3:{c:"#12309a",p:"#f4f0ff",b:"#f4f0ff",y:"#2cf5ff",g:"#2cf5ff"},
  u:function(s,f,ph){for(var i=0;i<(ph===3?4:2);i++){var x=[8,56,12,52][i],y=[28,28,50,50][i];s.cap(32,34,x,y+(f+i)%2,1.3,ph===3?"#2c5aff":"#8a1a4a",2);s.rect(x-4,y-4+(f+i)%2,8,8,ph===3?"#2c5aff":"#ff3d4d",sph(x-1,y-2,5,5,.2))}},
  o:function(s,f,st,ph){s.ell(32,31,ph===3?11:10,ph===3?9:8.4,"#f4f0ff",sph(29,28,11,10,.3));s.ell(32+(f%2?1:-1),31.5,5.4,5.4,ph===3?"#2c5aff":"#ff3d4d",sph(31,30,6,6,.2),{nol:1});s.rect(31.5+(f%2?1:-1),27,1.4,9,K,0,{nol:1});brow(s,20,21,31,24.5);brow(s,44,21,33,24.5);if(ph===3){for(var j=0;j<3;j++)s.rect(20,38+j*2,8+((j*5+f*2)%12),1,"#f4f0ff",flat(4),{nol:1});s.cap(26,38,25,44+f%2,.8,"#2cf5ff",flat(4),{nol:1})}else{s.cap(44,20,39,27,.5,"#ffd23c",flat(4),{nol:1});s.cap(39,27,43,33,.5,"#ffd23c",flat(4),{nol:1})}}}};
var VC={},COOK=[];
function vspr(id,ph,f,st){var k=id+ph+f+st;if(VC[k])return VC[k];var B0=EN.B[id],v=VAR[id],pal={},c;for(c in B0.pal)pal[c]=B0.pal[c];var q=ph>=3?v.p3:v.p2;for(c in q)pal[c]=q[c];var s=new PX.S(B0.w*2,B0.h*2,pal);s.sc=2;if(v.u)v.u(s,f,ph);B0.draw(s,f,st);if(v.o)v.o(s,f,st,ph);return VC[k]=s.render({rim:ph>=3?"#ff3d6d":"#ff8a1f"})}
var oBS=N.bossSpr;N.bossSpr=function(e){var r=oBS?oBS.apply(this,arguments):null;if(r||!e||e.mini||!VAR[e.bid]||(e.ph||1)<2)return r;return vspr(e.bid,Math.min(3,e.ph),Math.floor(e.f)%4,e.st==="tele"?"tele":"")};
function cook(id){COOK=[];[2,3].forEach(function(ph){["","tele"].forEach(function(st){for(var f=0;f<4;f++)COOK.push([id,ph,f,st])})})}
/* detalles animados (humo, luces, ventanas) */
var PROP={
 bache:function(g,e,x,y,w,h,t,ph){if(ph>=3)for(var i=0;i<4;i++){var q=(t*1.1+i*.27)%1;px(g,x+(i-1.5)*w*.2,y-h*.12+q*9,2,2,q<.6?"#ff5a1f":"#c8301a")}},
 pinatota:function(g,e,x,y,w,h,t,ph){if(ph>=3&&Math.random()<.2)G().spark(x+rnd(-14,14),y-h*.45,pick(CANDY),1)},
 antenon:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var k=0;k<3;k++){var q=(t*1.2+k/3)%1,r=14+q*30;g.globalAlpha=(1-q)*.8;ring(g,x,y-h+28,r,r*.42,ph>=3?"#ff3d4d":"#2cf5ff",1,k);g.globalAlpha=1}},
 tren:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var i=0;i<3;i++){var q=(t*1.4+i*.33)%1;g.globalAlpha=(1-q)*.7;px(g,x-3+Math.sin(q*5+i)*4,y-h+8-q*20,5,4,ph>=3?"#6a5a6a":"#c8c0e0");g.globalAlpha=1}},
 virus:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var i=0;i<ph;i++){var a=t*1.1+i*TAU/ph,wx=Math.round(x+Math.cos(a)*w*.56),wy=Math.round(y-h*.42+Math.sin(a)*20);px(g,wx-9,wy-7,18,14,K);px(g,wx-8,wy-6,16,12,"#d8dcf0");px(g,wx-8,wy-6,16,3,"#3a5aff");px(g,wx+5,wy-6,3,3,"#ff3d4d");px(g,wx-6,wy-1,11,1,"#9aa6c4");px(g,wx-6,wy+2,8,1,"#ff3d4d")}},
 rueda:function(){},
 catrina:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var k=0;k<4+ph;k++){var q=(t*.6+k/(4+ph))%1;px(g,x+Math.sin(k*2.3+t*1.6)*w*.36,y-q*h*.95,3,2,k%2?"#ff8a1f":"#ffd23c")}},
 enmascarado:function(){},
 tortilladora:function(g,e,x,y,w,h,t,ph){if(ph>=2)for(var i=0;i<6;i++){var d=i%2?1:-1,q=(t*1.5+i*.17)%1;g.globalAlpha=(1-q)*.75;px(g,x+d*(w*.46+q*10)-3,y-h*.6-q*12,6,5,"#e8e4f4");g.globalAlpha=1}},
 ajolote:function(){},arbitro:function(){},serpiente:function(){},antivirus:function(){},
 apagon:function(g,e,x,y,w,h,t,ph){if(ph>=2&&Math.random()<.4){var d=Math.random()<.5?1:-1;seg(g,x+d*w*.3,y-h*.6,x+d*w*.3+rnd(-10,10),y-h*.6+rnd(12,26),ph>=3?"#ff3d4d":"#fff36b",1)}},
 neoniaexe:function(){}};

/* ---------- arena con tema (decoración de piso alrededor de la arena) ---------- */
function around(g,Q,n,fn){for(var i=0;i<n;i++){var a=i/n*TAU+.2,x=Math.round(Q.x+Math.cos(a)*Q.r*.97),y=Math.round(Q.y+Math.sin(a)*Q.ry*.97);fn(x,y,i)}}
var ART={
 bache:function(g,Q,t){around(g,Q,14,function(x,y,i){if(i%2){px(g,x-3,y-1,7,2,"#3a3450");px(g,x-2,y-6,5,5,"#ff7a1f");px(g,x-1,y-9,3,3,"#ff7a1f");px(g,x-2,y-5,5,1,"#f4f0ff")}else{px(g,x-6,y-6,13,6,"#f4f0ff");for(var k=0;k<3;k++)px(g,x-6+k*5,y-6,2,6,"#ff7a1f");px(g,x-6,y,2,2,"#3a3450");px(g,x+5,y,2,2,"#3a3450");if(Math.floor(t*3+i)%2)px(g,x-1,y-8,3,2,"#ffb02e")}})},
 pinatota:function(g,Q,t){around(g,Q,16,function(x,y,i){var c=CANDY[i%5];px(g,x-3,y-5,7,5,c);px(g,x-2,y,5,1,c);px(g,x-1,y+1,3,1,c);px(g,x-1,y-4,1,2,K);px(g,x+1,y-3,1,1,K)})},
 antenon:function(g,Q,t){around(g,Q,10,function(x,y,i){px(g,x,y-14,1,14,"#9aa6c4");px(g,x-3,y-12,7,1,"#9aa6c4");px(g,x-2,y-9,5,1,"#9aa6c4");px(g,x-1,y-1,3,1,"#3a3450");if(Math.floor(t*2+i*.7)%2)px(g,x,y-16,1,2,"#ff3d4d")})},
 tren:function(g,Q,t){g.fillStyle="#ffd23c";for(var i=0;i<60;i++){var a=i/60*TAU,x=Math.round(Q.x+Math.cos(a)*Q.r*.96),y=Math.round(Q.y+Math.sin(a)*Q.ry*.96);if(i%2)g.fillRect(x-1,y,3,1)}},
 virus:function(g,Q,t){around(g,Q,14,function(x,y,i){var f=Math.floor(t*2+i)%2;ST.txt(g,f?"1":"0",x-1,y-8-Math.round(Math.sin(t*2+i)*2),i%3?"#3dff7a":"#b13dff")})},
 rueda:function(g,Q,t){around(g,Q,26,function(x,y,i){var on=(i+Math.floor(t*5))%3===0;px(g,x-1,y-3,3,3,on?"#fff3a8":(i%2?"#8a3a6a":"#8a7a2a"));if(on){g.globalAlpha=.3;px(g,x-3,y-5,7,7,"#ffd23c");g.globalAlpha=1}})},
 catrina:function(g,Q,t){around(g,Q,14,function(x,y,i){if(i%2){px(g,x-1,y-7,3,7,"#f4ecd6");var fh=2+Math.floor((t*8+i)%2);px(g,x-1,y-7-fh,3,fh,"#ff8a1f");px(g,x,y-8,1,1,"#fff3a8")}else{px(g,x-3,y-2,7,3,"#ff8a1f");px(g,x-2,y-3,5,5,"#ff8a1f");px(g,x,y-1,1,1,"#ffd23c")}})},
 tortilladora:function(g,Q,t){around(g,Q,10,function(x,y,i){px(g,x-5,y-8,11,8,"#c8a06a");px(g,x-5,y-8,11,1,"#e8c88a");px(g,x-2,y-5,5,2,"#8a5a2a")})},
 ajolote:function(g,Q,t){g.globalAlpha=.35;ring(g,Q.x,Q.y,Q.r*.98,Q.ry*.98,"#8ff0ff",1,Math.floor(t*4));g.globalAlpha=1;around(g,Q,9,function(x,y,i){px(g,x-5,y-1,11,3,"#3dbf5a");px(g,x-1,y-3,3,2,"#ff8fc0")})},
 arbitro:function(g,Q,t){g.globalAlpha=.4;px(g,Q.x-Q.r*.9,Q.y,Q.r*1.8,1,"#f4f0ff");ring(g,Q.x,Q.y,34,22,"#f4f0ff");g.globalAlpha=1},
 serpiente:function(g,Q,t){around(g,Q,10,function(x,y,i){px(g,x-5,y-7,11,7,"#5a4a2a");px(g,x-5,y-7,11,1,"#8a7a4a");px(g,x-2,y-5,5,3,(Math.floor(t*2)+i)%3?"#3a2a14":"#ffb02e")})},
 antivirus:function(g,Q,t){for(var i=0;i<48;i++){var a=i/48*TAU,x=Math.round(Q.x+Math.cos(a)*Q.r*.96),y=Math.round(Q.y+Math.sin(a)*Q.ry*.96);px(g,x-2,y,4,2,i%2?"#ffd23c":"#1b1230")}},
 apagon:function(g,Q,t){around(g,Q,8,function(x,y,i){px(g,x-4,y-9,9,9,"#3a3a4a");px(g,x-4,y-9,9,1,"#5a5a70");px(g,x-1,y-6,3,3,"#fff36b");if(Math.random()<.02)G().spark(x,y-10,"#fff36b",2)})},
 neoniaexe:function(g,Q,t){around(g,Q,12,function(x,y,i){var c=["#ff8a1f","#ff4fd8","#2cf5ff","#3dff7a","#ffd23c"][i%5];px(g,x-2,y-4-Math.round(Math.sin(t*2+i)*2),5,5,c);px(g,x-1,y-3-Math.round(Math.sin(t*2+i)*2),3,3,K)})}};

/* ======================= 5 · SOLO ESBIRROS DEL JEFE =======================
   Con un jefe normal en pantalla no queda ni entra ningún bicho genérico de la zona:
   · al llegar corre a todos (los normales sueltan su gema; élites y minijefe dejan su cofre), cancela los eventos que traen
     oleadas (estampida, serenata, piñata gigante) y las escuadras que venían en camino;
   · N.G.spawn se bloquea para cualquier tipo ajeno y lo que aparezca por dentro del motor se borra en el mismo cuadro, antes de dibujarse;
   · en su lugar, un goteo ligero de esbirros propios (solo lo genera el anfitrión; al invitado le llegan por la red). */
var OWN={bache:["conito"],pinatota:["dulcito"],antenon:["satelitin"],tren:["vagoncito"],virus:["archivito","popupcito"],rueda:["canastilla"],catrina:["velita","calaquita"],enmascarado:["rudito"],tortilladora:["kilito"],
 ajolote:["charal","lirio"],arbitro:["abanderado"],serpiente:["serpentin","serpiseg"],antivirus:["enfermerobot"],apagon:["foquito"],neoniaexe:["memorin","ojito"]};
/* goteo: tipo, cuántos por tanda, tope vivos, cada cuántos segundos */
var DRIP={bache:["conito",2,3,9],pinatota:["dulcito",2,3,9],virus:["archivito",2,4,9],rueda:["canastilla",1,2,11],catrina:["calaquita",2,3,10],enmascarado:["rudito",1,2,11],tortilladora:["kilito",2,3,9],ajolote:["charal",4,6,9],
 arbitro:["abanderado",1,2,12],serpiente:["serpentin",2,3,10],antivirus:["enfermerobot",1,1,16],apagon:["foquito",2,3,9],neoniaexe:["memorin",2,3,9]};
function owned(b,e){return e===b||(OWN[b.bid]||[]).indexOf(e.t)>=0&&!e.boss&&!e.mini&&!e.elite}
function banish(R,b){var c=R.cam,hunt=0;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||owned(b,q))continue;if(q.hunter)hunt++;
  if(!q._jout){q._jout=1;var vis=c&&q.x>c.x-10&&q.x<c.x+N.LW+10&&q.y>c.y-10&&q.y<c.y+N.LH+20&&!(q.spT>.38);if(vis)G().burst(q.x,q.y-(q.h||16)*.5,"#8a7a9a",5);
   if(q.elite||q.mini)G().drop("chest",q.x,q.y,1);else if(vis&&q.xp>0)G().drop("gem",q.x,q.y,q.xp)}
  q.dead=1;if(R.mini===q){R.mini=null;if(R.say&&R.say.e===q)R.say=null}}
 if(hunt&&DRIP[b.bid])summonNear(b,DRIP[b.bid][0],2,5)}
var EVB={estampida:1,serenata:1,pinata:1};
function clearWaves(R){if(R.ev&&EVB[R.ev.k]){var X=N.EVX&&N.EVX[R.ev.k];if(R.ev.k==="pinata"&&R.pin){R.pin.dead=1;R.pin=null}else if(X&&X.end)X.end(R);R.ev=null}if(R.sq){if(R.sq.pend)R.sq.pend.length=0;R.sq.cur=null}}
function summonNear(b,t,n,cap){var P=R_().P;return summon({x:P.x,y:P.y,get dead(){return b.dead}},t,n,cap,92)}
var oGS=N.G.spawn;N.G.spawn=function(t,x,y,o){var R=N.R,b=R&&R.boss;if(b&&!b.dead&&Bx[b.bid]&&!(N.SH&&N.SH.allow)&&!(o&&(o.boss||o.mini))&&(OWN[b.bid]||[]).indexOf(t)<0)return null;return oGS.apply(this,arguments)};
function drip(R,b,dt){var d=DRIP[b.bid];if(!d||R.mirror||b.trans>0)return;J.dr=(J.dr==null?6:J.dr)-dt;if(J.dr>0)return;J.dr=d[3]*(R.pl>1?.8:1);summon(b,d[0],d[1],d[2]+(R.pl>2?2:0),58)}

/* ======================= 6 · GANCHOS ======================= */
/* aparición: intro con lore por Radio Faro, mecánica inicial */
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);try{if(e&&!mini&&Bx[id])init(e,id)}catch(x){warn(x)}return e};
function init(e,id){var R=R_(),b=Bx[id];J.cur=e;e.jph=1;e.jb=id;e._jl=e.hp;J.ring=null;J.bye=null;J.trk=[];if(MECH[id]&&MECH[id].init)MECH[id].init(e);
 J.lore=b.lore.slice();J.loreT=R.t+2.7;J.dr=7;cook(id);clearWaves(R);
 /* que la entrada no quede a oscuras por un evento anterior (en Azoteas se respeta: ahí el apagón guarda un secreto) */if(R.ev&&R.ev.k==="apagon"&&id!=="apagon"&&R.S.id!=="azoteas")R.ev.t=Math.min(R.ev.t,.05);banish(R,e)}
var oBI=N.bossIntro;if(oBI)N.bossIntro=function(name,stage){var R=N.R,b=R&&R.boss&&Bx[R.boss.bid];if(b)stage=(stage||"")+" · "+b.ep;return oBI.call(this,name,stage)};
/* cola de mensajes de radio: el lore del jefe no se pisa con la voz de NEONIA */
var STY2=N.STORY;if(STY2&&STY2.toast){var oTo=STY2.toast;J.toastNow=function(L){oTo.call(STY2,L);J.tqT=performance.now()+5400};STY2.toast=function(L){if(performance.now()<J.tqT||J.tq.length){J.tq.push(L);return}J.toastNow(L)}}
function radio(L){if(J.toastNow){if(performance.now()<J.tqT||J.tq.length)J.tq.push(L);else J.toastNow(L)}else if(N.toast)N.toast(L[0]==="op"?"Radio Faro":"NEONIA",L[1])}
/* opener de fase: el primer ataque de cada fase nueva es su firma */
var oAI=BO.ai;BO.ai=function(e,dt){if(e.jOpen&&!e.mini&&!e.act&&!(e.trans>0)&&!(e.tired>0)&&!(e.hide>0)&&!(e.dash>0)&&e.pt-dt<=0){var nm=e.jOpen;e.jOpen=0;if(A[nm]){var r=A[nm](e,{},e.ph)||{t:2};e.pt=(r.t||2)+dt;if(N.AI)N.AI.used(e,nm)}}return oAI.apply(this,arguments)};
/* escudo de satélites / velas: usa la reducción existente de e.sh (50 %) */
function warn(x){if(!J.err){J.err=String(x&&x.stack||x);console.error("jefes2:",J.err)}}
function step(R,dt){var P=R.P;
 if(J.R!==R){J.R=R;J.H=[];J.tq=[];J.trk=[];J.cur=null;J.bye=null;J.ring=null;J.lore=null;J.rip=null;J.seen={};J.trkT=0}
 if(J.tq.length&&J.toastNow&&performance.now()>=J.tqT&&!(N.VOZ&&N.VOZ.hablando&&N.VOZ.hablando()&&performance.now()<J.tqT+5000))J.toastNow(J.tq.shift());
 if(J.lore&&R.t>=J.loreT){J.lore.forEach(function(q){radio(["op",q])});J.lore=null}
 tickH(dt,R);
 /* esbirros */
 var tgx=P.x,tgy=P.y;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead)continue;var m=MIN[e.t];if(!m||e.stun>0||e.fear>0||e.ally>0)continue;var dx=tgx-e.x,dy=tgy-e.y,d=Math.hypot(dx,dy)||1;var f=BEH[m.b];if(f)f(e,dt,R,P,d,dx/d,dy/d,m)}
 /* jefe */
 var b=R.boss;if(b&&!b.dead&&Bx[b.bid]){if(J.cur!==b){J.cur=b;if(b.jph==null){b.jph=b.ph||1;b._jl=b.hp;if(MECH[b.bid]&&MECH[b.bid].init)MECH[b.bid].init(b)}}
  var dmg=Math.max(0,(b._jl==null?b.hp:b._jl)-b.hp);b._jl=b.hp;
  if(b.ph!==b.jph){b.jph=b.ph;var bx=Bx[b.bid];if(MECH[b.bid]&&MECH[b.bid].phase)MECH[b.bid].phase(b,b.ph);var op=bx.open&&bx.open[b.ph-1];if(op)b.jOpen=op;b.ver=b.ph>1?10+b.ph:0;G().burst(b.x,b.y-(b.h||110)*.5,bx.col,26);G().ring(b.x,b.y-20,110,bx.col,.6)}
  if(COOK.length&&(J.ck=(J.ck||0)-dt)<=0){J.ck=.2;var ck=COOK.shift();vspr(ck[0],ck[1],ck[2],ck[3])}
  banish(R,b);if(R.ev&&EVB[R.ev.k])clearWaves(R);drip(R,b,dt);
  var M=MECH[b.bid];if(M&&M.tick)M.tick(b,dt,R,dmg);
  J.trkT-=dt;if(J.trkT<=0){J.trkT=.1;J.trk.push([P.x,P.y]);if(J.trk.length>40)J.trk.shift()}}
 /* despedida */
 var c=J.cur;if(c&&c.dead&&!c.jDown){c.jDown=1;var bx2=Bx[c.bid];if(bx2){J.bye={x:c.x,y:c.y-(c.h||110)-8,txt:bx2.bye,t:3.6};later2(1.4,function(){radio(["op",bx2.radio])})}J.H=[];J.ring=null;R.E.forEach(function(q){if(q.jm&&!q.dead){q.dead=1;G().burst(q.x,q.y-6,"#d9c8ff",6)}})}
 if(J.bye){J.bye.t-=dt;if(J.bye.t<=0)J.bye=null}
 if(J.later&&J.later.length)for(var k=J.later.length-1;k>=0;k--){if(R.t>=J.later[k][0]){var fn=J.later[k][1];J.later.splice(k,1);fn()}}}
function later2(d,fn){(J.later||(J.later=[])).push([R_().t+d,fn])}
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0;oU.apply(this,arguments);R=N.R;if(!R||R.paused||R.choosing||N.scr!=="game"||!R.P)return;var dtg=R.t-t0;if(!(dtg>0)||dtg>.1)return;try{step(R,dtg)}catch(x){warn(x)}};
/* dibujo */
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined;try{draw(g,t,!!top)}catch(x){warn(x)}return r};
function draw(g,t,top){var R=N.R;if(!R||N.scr!=="game")return;var b=R.boss&&!R.boss.dead?R.boss:null,Q=R.arena;
 if(!top&&b&&Q&&ART[b.bid]&&!(N.ESC&&/\d$/.test(N.ESC.de(b)||""))&&Q.t>.6&&!(Q.end>0)){g.save();g.globalAlpha=cl((Q.t-.6)/.6,0,1);ART[b.bid](g,Q,t);g.restore()}
 if(b&&MECH[b.bid]&&MECH[b.bid].draw)MECH[b.bid].draw(g,b,t,top);
 drawH(g,t,top);
 if(top){tells(g,t);if(J.bye)bubble(g,J.bye.x,J.bye.y,J.bye.txt,J.bye.t)}}
function bubble(g,x,y,txt,tl){var s=txt.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[¡¿]/g,"").toUpperCase(),w=Math.min(s.length,28)*4+8,R=R_(),X=Math.round(x-w/2),Y=Math.round(y-10);X=Math.max(Math.round(R.cam.x)+2,Math.min(Math.round(R.cam.x+N.LW-w-2),X));Y=Math.max(Math.round(R.cam.y)+30,Y);if(tl<.4&&Math.floor(tl*20)%2)return;
 px(g,X,Y,w,12,"#f4f0ff");px(g,X+1,Y+1,w-2,10,K);px(g,Math.round(x)-1,Y+12,3,2,"#f4f0ff");ST.txt(g,s.slice(0,28),X+4,Y+4,"#ff8fc0")}
if(N.ANIM&&N.ANIM.post){var oAP=N.ANIM.post;N.ANIM.post=function(g,t,cx,cy){var r=oAP.apply(this,arguments),R=N.R,b=R&&R.boss;if(b&&!b.dead&&Bx[b.bid]&&R.ev&&R.ev.k==="apagon"){g.save();/* linterna redonda */var lx=Math.round(R.P.x-cx),ly=Math.round(R.P.y-14-cy);[[60,.25],[66,.4],[72,.8]].forEach(function(q){g.fillStyle="rgba(2,1,8,"+q[1]+")";g.beginPath();g.rect(lx-110,ly-110,220,220);g.arc(lx,ly,q[0],0,TAU,true);g.fill("evenodd")});g.translate(-cx,-cy);try{drawH(g,t,false);drawH(g,t,true);BO.draw(g,t,[]);R.Z.forEach(function(z){if(z.tele&&z.k==="line")seg(g,z.x,z.y,z.x+Math.cos(z.a)*z.len,z.y+Math.sin(z.a)*z.len,Math.floor(t*12)%2?"#ff3d4d":"#ffffff",2,6)});tells(g,t)}catch(x){warn(x)}g.restore()}return r}}
/* avisos de esbirros (dónde caen, por dónde embisten, a quién curan) */
function tells(g,t){var R=N.R,bl=Math.floor(t*12)%2;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead)continue;var m=MIN[e.t];
  if(m){if(m.b==="j_hop"&&e.jst===1){var r=e.t==="rudito"?12:9;g.globalAlpha=.3;ell(g,e.jtx,e.jty,r,r*.55,"#ff3d4d");g.globalAlpha=1;ring(g,e.jtx,e.jty,r,r*.55,bl?"#ffffff":"#ff3d4d")}
   else if(m.b==="j_pop"&&e.jst===1){var k=1-cl(e.jc/.75,0,1);ring(g,e.x,e.y,(m.pr||22)*k,(m.pr||22)*.55*k,bl?"#ffffff":"#ff3d4d");ring(g,e.x,e.y,m.pr||22,(m.pr||22)*.55,"#ff3d4d",1,Math.floor(t*10))}
   else if(m.b==="j_seg"&&e.jst===1)seg(g,e.x,e.y-6,e.x+e.jax*150,e.y-6+e.jay*150,bl?"#ff3d4d":"#ffd23c",1,4);
   else if(m.b==="j_medic"&&e.jhb>0&&R.boss){g.save();g.globalCompositeOperation="lighter";seg(g,e.x,e.y-10,R.boss.x,R.boss.y-60,"#3dff7a",2);g.restore()}
   else if(m.b==="j_mine"&&e.st==="tele")ring(g,e.x,e.y-2,14,8,bl?"#ffffff":"#8ff0ff");
   else if((m.b==="j_flag"||m.b==="j_orbit"||m.b==="j_popup")&&e.st==="tele"&&bl)ST.txt(g,"!",Math.round(e.x)-1,Math.round(e.y-(m.h||16)-8),"#ff3d4d");continue}
  /* enemigos normales: telegrafía por familia */
  if(e.boss||e.mini||e.st!=="tele")continue;var bh=e.beh;
  if((bh==="charger"||bh==="dasher")&&e.ax!=null){var L=bh==="dasher"?88:130;seg(g,e.x,e.y-4,e.x+e.ax*L,e.y-4+e.ay*L,bl?"#ff3d4d":"#ffb0b8",1,4);px(g,e.x+e.ax*L-1,e.y-5+e.ay*L,3,3,"#ff3d4d")}
  else if(bh==="slasher")ring(g,e.x,e.y-6,44,26,bl?"#b07aff":"#ffffff",1,Math.floor(t*10));
  else if(bh==="puller")seg(g,e.x,e.y-8,R.P.x,R.P.y-10,bl?"#2cf5ff":"#ffffff",1,5);
  else if(bh==="shooter"&&!e.snp){var a=Math.atan2(R.P.y-10-(e.y-8),R.P.x-e.x);seg(g,e.x,e.y-8,e.x+Math.cos(a)*26,e.y-8+Math.sin(a)*26,"#d6ff3d",1,3)}
  else if(bh==="ambush"&&bl)ST.txt(g,"!",Math.round(e.x)-1,Math.round(e.y-(e.h||16)-6),"#ff3d4d")}}
/* accesorios por fase (z-order del propio jefe) */
if(N.FX2&&N.FX2.post){var oPost=N.FX2.post;N.FX2.post=function(g,e,src,x,y,w,h,flip,t){var r=oPost.apply(this,arguments);if(e&&e.boss&&!e.mini&&PROP[e.bid]&&!e.dead){try{PROP[e.bid](g,e,Math.round(x),Math.round(y),w,h,t,e.ph||1)}catch(xx){warn(xx)}}return r}}
/* formas de balas nuevas */
var oShape=BO.shape;BO.shape=function(g,b,x,y,t){var s=b.s;
 if(s==="asfalto"){px(g,x-3,y-2,6,5,K);px(g,x-2,y-1,4,3,"#5a5272");px(g,x-2,y-1,2,1,"#8a80a8");return 1}
 if(s==="colacion"){px(g,x-2,y-2,5,5,K);px(g,x-1,y-2,3,5,b.c);px(g,x-2,y-1,5,3,b.c);px(g,x-1,y-1,1,1,"#ffffff");return 1}
 if(s==="boleto"){px(g,x-4,y-3,9,6,K);px(g,x-3,y-2,7,4,"#ff8fc0");px(g,x-1,y-2,1,4,"#ffd0e8");px(g,x+1,y-1,2,1,"#8a2a5a");return 1}
 if(s==="silla"){px(g,x-3,y-4,7,8,K);px(g,x-2,y-3,5,2,"#9aa6c4");px(g,x-2,y-1,1,4,"#9aa6c4");px(g,x+2,y-1,1,4,"#9aa6c4");px(g,x-2,y,5,1,"#c8d0e8");return 1}
 if(s==="nota"){px(g,x-2,y-3,5,6,K);px(g,x,y-3,1,4,"#f4f0ff");px(g,x+1,y-3,1,1,"#f4f0ff");px(g,x-1,y,2,2,"#f4f0ff");return 1}
 if(s==="bandera"){px(g,x-3,y-3,7,6,K);px(g,x-2,y-2,1,4,"#9aa6c4");px(g,x-1,y-2,3,2,"#ffd23c");px(g,x,y-2,1,1,"#ff3d4d");return 1}
 if(s==="estatica"){var f=Math.floor(t*20)%2;px(g,x-2,y-2,5,5,K);px(g,x-1,y-1,3,3,f?"#f4f0ff":"#9aa6c4");px(g,x+(f?-1:1),y,1,1,"#2cf5ff");return 1}
 return oShape.apply(this,arguments)};
/* depuración para pruebas: forzar un ataque del jefe actual */
J.force=function(nm){var b=boss();if(!b||!A[nm])return 0;b.act=null;var r=A[nm](b,{},b.ph||1);b.pt=(r&&r.t)||2;return 1};
J.MIN=MIN;J.B=Bx;J.OWN=OWN;
})(N);
