/* NEONIA · JEFES AMIGOS 3: una escena propia por cuate, que solo existe con él y que puedes ganarle.
   · BADBUNCIO «La vuelta»: te reta a una carrera alrededor de la pista. Pasa por las puertas antes que él y se queda sin aire.
   · MIA «Mia dice»: canta un color y hay que pararse ahí. Y en su forma de gata, «El puntero láser»: lo agarras tú, ella persigue el punto rojo
     y no puede resistirse a una caja de cartón. Si la llevas a una, ahí se queda.
   · SAÚL «Juego de pelota»: te saca una pelota de hule. Pégale para regresarla: si le das a él o la metes al aro de piedra, lo dejas parado.
   Además: actúan. Se burlan cuando te pegan y acusan los golpes fuertes. En equipo siguen con sus ataques de siempre. */
(function(N){"use strict";
var BO=N.BOSS,D=BO&&BO.D,A=BO&&BO.A;if(!A||!N.JAMIGOS||typeof PX==="undefined"||!N.EST)return;
var F=Math.floor,TAU=Math.PI*2,sph=PX.sph,cyl=PX.cyl,flat=PX.flat,M3=N.AMIGOS3={v:1,err:null},MIO={badbuncio:1,mia:1,saul:1},Z=null;
function warn(e){if(!M3.err){M3.err=String(e&&e.stack||e);console.warn("amigos3",e)}}
function G(){return N.G}
function rnd(a,b){return a+Math.random()*(b-a)}
function pick(L){return L[F(Math.random()*L.length)]}
function cl(v,a,b){return v<a?a:v>b?b:v}
function R2(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function T(g,s,x,y,c){if(typeof ST!=="undefined"){ST.txt(g,s,Math.round(x)+1,Math.round(y)+1,"#07050e");ST.txt(g,s,Math.round(x),Math.round(y),c)}}
function J(){return N.JAMIGOS}
/* letreritos del mundo: al doble en pantallas chicas */
function doble(g,x,y,f){var k=N.LW&&innerWidth/N.LW<1.9?2:1;g.save();g.translate(Math.round(x),Math.round(y));g.scale(k,k);try{f(g)}finally{g.restore()}}
function vel(P){var p=P.pas||{};return 70*(1+.08*(p.spd||0))*(P.id==="brinco"?1.2:1)}
/* la puerta que te toca: a solas la siguiente; en equipo, la libre más cercana */
function sig3(P){if(!enRed())return Z.L[Z.n];var b=null,bd=1e9;Z.L.forEach(function(q){if(q.on)return;var d=Math.hypot(q.x-P.x,q.y-P.y);if(d<bd){bd=d;b=q}});return b}
function gesto(e,k){if(N.amigoGesto)try{N.amigoGesto(e,k)}catch(x){warn(x)}}
/* cansancio ganado a pulso */
function dobla(e,s,t,d,di,ac){Z=null;if(ac&&N.unlock)try{N.unlock(ac)}catch(x){warn(x)}e.act=null;e.dash=0;e.st="";e.tired=s;e.pt=s+.6;e.q=[];G().shake(5);if(N.S.opts.flash)N.R.flash=Math.max(N.R.flash||0,.07);G().burst(e.x,e.y-(e.h||60)*.5,"#ffd23c",26);G().burst(e.x,e.y-(e.h||60)*.5,"#ffffff",12);SFX.play("critico",{gap:0});SFX.play("logro");ya(t,d);if(di)BO.say(e,di)}
function quita(e,f){var v=e.max*f;e.hp=Math.max(1,e.hp-v);e.fl=.12;if(N.R.TX)N.R.TX.push({x:e.x,y:e.y-(e.h||60)-6,v:Math.round(v),t:1.1,c:"#ffe27a"})}
function arena(){var a=N.R&&N.R.arena;return a&&!a.end?a:null}
function ya(t,d,m){(N.bannerYa||N.banner)(t,d,m||0)}
/* al empezar un reto: se quita la radio de encima y nada más se anuncia el reto */
function abre(t,d){var q=document.querySelector('#ov .stToast');if(q)q.remove();if(N.VOZ&&N.VOZ.calla)try{N.VOZ.calla(.3)}catch(x){}ya(t,d,5);J().clip=null;J().vote=null;J().H&&(J().H.length=0)}
/* a solas, o en equipo cuando todos comparten la misma partida */
function solo(e){var R=N.R;return arena()&&(!R.coop||R.shared)}

/* ================= DIBUJOS ================= */
var C={};function cosa(k,w,h,pal,fn){if(C[k])return C[k];var s=new PX.S(w,h,pal);fn(s);return C[k]=s.render()}
function puerta(on){return cosa("pu"+on,50,46,{p:"#c8d0e8",k:"#1a1a2c",w:"#ffffff",c:on===2?"#3dff7a":on?"#2cf5ff":"#5a5480"},function(s){s.cap(5,45,5,8,2,"p",cyl(5,2.4,8,45));s.cap(45,45,45,8,2,"p",cyl(45,2.4,8,45));for(var j=0;j<3;j++)for(var i=0;i<10;i++)s.rect(5+i*4,3+j*3.4,4,3.4,(i+j)%2?"k":"w",(i+j)%2?1.6:3.2);s.rect(4,13.4,42,1.6,"c",3);s.ell(5,45,4,1.6,"c",2);s.ell(45,45,4,1.6,"c",2);s.dot(5,6,"#ffffff");s.dot(45,6,"#ffffff")})}
function aro(){return cosa("aro",40,72,{p:"#b8a888",g:"#2ad8a8",d:"#6a5a4a"},function(s){s.rect(13,44,14,26,"p",cyl(20,8,44,70));s.rect(9,64,22,7,"p",cyl(20,12,64,71));s.ell(20,24,18,20,"p",sph(14,15,20,22,.1));s.ell(20,24,9.6,11.6,"d",.6);for(var i=0;i<8;i++){var a=i/8*TAU+.4;s.rect(20+Math.cos(a)*13.6-1.4,24+Math.sin(a)*15.6-1.4,3,3,"g",3)}s.rect(17,50,6,2,"g",3);s.rect(17,55,6,2,"g",2.4);s.poly([20,1,24,6,16,6],"g",3)})}
function bola(f,es){return cosa("bo"+f+es,24,24,{h:es?"#2a6a8a":"#6a3424",l:es?"#8ff6ff":"#ff8a4a"},function(s){s.ell(12,12,10,10,"h",sph(8,8,11,11,.12));var a=f/6*TAU;[0,1,2].forEach(function(i){var b=a+i*TAU/3;s.cap(12+Math.cos(b)*2,12+Math.sin(b)*2,12+Math.cos(b+.5)*8,12+Math.sin(b+.5)*8,.9,"l",Math.sin(b)<0?3:2)});s.dot(8,7,"#ffffff");s.dot(9,7,"#ffffff");s.dot(8,8,"#ffffff")})}
function caja(p){return p?cosa("caF",80,34,{c:"#c89058",t:"#e8d8b0"},function(s){s.poly([4,5,76,5,73,33,7,33],"c",function(x,y){return y<8?3.4:x<16?3:x>66?1.4:2.3});s.rect(35,5,10,28,"t",2.6);s.poly([4,5,0,14,11,11,13,5],"c",3);s.poly([76,5,80,14,69,11,67,5],"c",1.6);s.rect(15,17,14,1.4,"c",1);s.rect(15,21,9,1.4,"c",1);s.poly([54,15,58,20,62,15],"c",1);s.poly([54,25,58,20,62,25],"c",1)})
 :cosa("ca",80,48,{c:"#c89058",t:"#e8d8b0",d:"#5a3a24"},function(s){s.poly([4,17,12,8,68,8,76,17],"d",.8);s.poly([12,8,6,0,28,2,31,8],"c",3);s.poly([68,8,74,0,52,2,49,8],"c",2);s.poly([4,19,76,19,73,47,7,47],"c",function(x,y){return y<22?3.4:x<16?3:x>66?1.4:2.3});s.rect(35,19,10,28,"t",2.6);s.poly([4,19,0,28,11,25,13,17],"c",3);s.poly([76,19,80,28,69,25,67,17],"c",1.6);s.rect(15,31,14,1.4,"c",1);s.rect(15,35,9,1.4,"c",1);s.ell(58,34,3.4,2.8,"c",1);s.dot(54,30,"#7a4a28");s.dot(58,29,"#7a4a28");s.dot(62,30,"#7a4a28")})}
function puntero(){return cosa("pun",22,14,{m:"#d8dcf0",r:"#ff3d4d",k:"#2a2a40"},function(s){s.cap(4,10,15,5,2.8,"m",function(x,y){return y<7?3.4:2});s.cap(15,5,18,3.8,1.6,"k",1.6);s.ell(9,7,1.4,1.2,"r",3);s.dot(20,3,"#ff8a8a")})}
/* la pelota es un bicho que no pega ni se muere: así cualquier arma la puede golpear */
N.EST.pokta=[1e6,0,0,12,0,"nada"];if(window.EN&&EN.E&&!EN.E.pokta)EN.E.pokta={n:"Pelota de hule",beh:"La pelota del juego de Saúl: pégale para regresarla.",tipo:"Objeto",w:24,h:24,pal:{h:"#6a3424"},draw:function(s){s.ell(12,12,10,10,"h",sph(8,8,11,11,.12))}};

/* ================= EN EQUIPO =================
   Quien lleva la partida decide el reto y manda sus datos; cada celular lo dibuja y lo juega solo, y nada más se avisan lo que cambia:
   una puerta que alguien pasó, quién trae el puntero, hacia dónde va la pelota. El final también lo dicta quien lleva la partida. */
var CH3=null,CHR=null;
function enRed(){var R=N.R;return !!(R&&R.coop&&R.shared)}
function manda(){return !(N.R&&N.R.mirror)}
function di(o){if(!enRed())return;var c=canal();if(c)try{c.send(o)}catch(x){warn(x)}}
function num(v,a,b){v=+v;return v===v?cl(v,a,b):a}
function canal(){var rj=N.NET&&N.NET.rj;if(!rj||!rj.chan)return null;if(CHR!==rj){CHR=rj;try{CH3=rj.chan("am3");CH3.on(function(d){try{oye(d)}catch(x){warn(x)}})}catch(x){CH3=null}}return CH3}
function jefe(R){var q=R.boss;if(q&&!q.dead)return MIO[q.bid]?q:null;if(!R.mirror)return null;for(var i=0;i<R.E.length;i++){q=R.E[i];if(!q.dead&&q.boss&&MIO[q.bid])return q}return null}
function gente(){var L=[],fr=N.NET&&N.NET.fr||{};for(var k in fr)if(!fr[k].dn&&!fr[k].out)L.push(fr[k]);return L}
function vivo(){var R=N.R;return !(R.over||R.P.down||R.P.hp<=0)}
function oye(d){var R=N.R;if(!R||!R.shared||N.scr!=="game"||!d||typeof d.a!=="string")return;var e=jefe(R),z=Z;
 if(d.a==="ini"){if(!R.mirror||!e||d.b!==e.bid||!PON[d.k]||!Array.isArray(d.p))return;var p=d.p.slice(0,8).map(function(v){return num(v,-9999,9999)});e.act=null;e.q=[];e.tired=0;e.dash=0;pon(d.k,e,p,num(d.l,1,3));return}
 if(d.a==="fin"){if(R.mirror&&z&&z.k===d.k)CI[z.k](z,d.ok?1:0,num(d.x,0,9));return}
 if(d.a==="fuera"){if(R.mirror)limpia(1);return}
 if(!z)return;
 if(z.k==="vuelta"){if(d.a==="g")una(z,F(num(d.i,0,5)),1);else if(d.a==="c"&&R.mirror){var t=num(d.t,0,60);if(Math.abs(t-z.t)>.22)z.t=t}}
 else if(z.k==="dice"){if(d.a==="m")z.mal=1;else if(d.a==="d"&&R.mirror){var c=F(num(d.c,-1,2)),r=F(num(d.r,0,9)),s=num(d.s,0,9);if(c!==z.c||r!==z.r){if(c>=0){z.g0=num(d.g,-99,99);canta(z,c);z.r=r;z.hit=0}else z.c=-1;z.s=s}else if(Math.abs(z.s-s)>.3)z.s=s}}
 else if(z.k==="laser"){if(d.a==="t"){if(z.mio&&manda()){di({a:"t"});return}z.mio=0;z.it=null;z.rt=performance.now();z.rx=z.px;z.ry=z.py}else if(d.a==="p"){if(z.mio)return;z.it=null;z.rt=performance.now();z.rx=num(d.x,0,9999);z.ry=num(d.y,0,9999)}else if(d.a==="s"){z.mio=0;z.it={x:num(d.x,0,9999),y:num(d.y,0,9999)}}else if(d.a==="j"&&R.mirror)brinca(z,num(d.x,0,9999),num(d.y,0,9999))}
 else if(z.k==="pelota"){if(d.a==="h"&&manda())pega(z,num(d.x,0,9999),num(d.y,0,9999));else if(d.a==="v"&&R.mirror){z.bx=num(d.x,0,9999);z.by=num(d.y,0,9999);z.vx=num(d.vx,-400,400);z.vy=num(d.vy,-400,400);var m0=z.mio;z.mio=num(d.m,0,9);z.ral=F(num(d.r,0,9));z.sq=num(d.q,0,3);if(!(m0>0)&&z.mio>0)SFX.play("rebote",{gap:.05})}}}
function pon(k,e,p,lv){if(Z)limpia(1);e.act=null;e.dash=0;N.R.EB.length=0;Z=PON[k](e,p,lv);Z.k=k;Z.e=e;Z.t=0;SFX.play("silbato")}
/* quien lleva la partida: escoge los datos, los anuncia y arranca */
function reto(k,e,lv){var p=DAT[k](e,lv);if(!p)return{t:1};p=p.map(function(v){return Math.round(v*1000)/1000});di({a:"ini",b:e.bid,k:k,p:p,l:lv});pon(k,e,p,lv);return{t:60}}
function acaba(ok,x){var z=Z;if(!z||!manda())return;di({a:"fin",k:z.k,ok:ok?1:0,x:x||0});CI[z.k](z,ok,x||0)}
var DAT={},PON={},CI={};
A.vuelta=function(e,o,lv){return solo(e)?reto("vuelta",e,lv):A.arrancon(e,{},lv)};
A.miadice=function(e,o,lv){return solo(e)?reto("dice",e,lv):A.corazones(e,{},lv)};
A.laserojo=function(e,o,lv){return solo(e)?reto("laser",e,lv):A.garabatos(e,{},lv)};
A.pelota=function(e,o,lv){return solo(e)?reto("pelota",e,lv):A.anillos?A.anillos(e,{},lv):{t:2}};

/* ================= BADBUNCIO · LA VUELTA ================= */
function pt(a,an,f){return[a.x+Math.cos(an)*a.r*f,a.y+Math.sin(an)*a.ry*f]}
DAT.vuelta=function(e,lv){var a=arena(),P=N.R.P,f=.72,per=0,q0=null;for(var i=0;i<=40;i++){var q=pt(a,i/40*TAU,f);if(q0)per+=Math.hypot(q[0]-q0[0],q[1]-q0[1]);q0=q}
 return[Math.atan2((P.y-a.y)/a.ry,(P.x-a.x)/a.r),Math.random()<.5?1:-1,(per/vel(P)*(lv>=3?1.12:1.26)+.6)*(enRed()?Math.min(1,1.25/(1+gente().length)):1)]};
PON.vuelta=function(e,p){var a=arena()||{x:e.x,y:e.y,r:170,ry:120},L=[],f=.72,eq=enRed();for(var i=0;i<6;i++){var q=pt(a,p[0]+p[1]*(i+1)*TAU/6,f);L.push({x:q[0],y:q[1],on:0})}
 e.st="tele";e.pose="pose";e.poseT=2;abre("¡Una vuelta!",eq?"Relevos: repártanse las seis puertas y ganen entre todos":"Pasa por las seis puertas antes que él");BO.say(e,eq?pick(["Aja… ¿todos contra mí? Oke","Relevos. Me gusta","Ya veremos quién llega"]):pick(["Oke. Tú y yo. Una vuelta","Aja… ¿corres o le pensamos?","Ya veremos quién llega"]));
 return{L:L,n:0,a0:p[0],dir:p[1]<0?-1:1,f:f,T:cl(p[2],4,40),w:2.4,c:3,ob:0}};
function pasa(z,i,red){if(i<z.n)return;for(var j=z.n;j<=i&&j<z.L.length;j++){var d=z.L[j];d.on=1;G().burst(d.x,d.y-14,"#3dff7a",14);if(!red||j===i)for(var k=0;k<2;k++)G().drop("chip",d.x+rnd(-8,8),d.y+rnd(-4,8),1)}z.n=Math.min(z.L.length,i+1);SFX.play("sube",{gap:.02,pitch:.9+z.n*.09});if(!red)di({a:"g",i:i})}
function tVuelta(R,dt){var z=Z,e=z.e,P=R.P,a=arena();if(!a)return z.fin=1;e.pt=9;e.act=null;if(z.t<z.w){var q=pt(a,z.a0,z.f*.86);e.x+=(q[0]-e.x)*Math.min(1,dt*4);e.y+=(q[1]-e.y)*Math.min(1,dt*4);var c=Math.ceil((z.w-z.t)/.8);if(c!==z.c){z.c=c;SFX.play("cuenta")}return}
 if(!z.go){z.go=1;e.st="";SFX.play("ya");SFX.play("woosh");G().shake(3);e.pose="run";e.poseT=99}
 if(enRed()&&manda()&&!(z.nt>z.t)){z.nt=z.t+.6;di({a:"c",t:+z.t.toFixed(2)})}
 var k=(z.t-z.w)/z.T,an=z.a0+z.dir*Math.min(1,k)*TAU,p=pt(a,an,z.f*.98);e.x=p[0];e.y=p[1];e.poseT=Math.max(e.poseT||0,.3);if(Math.random()<dt*16)G().spark&&G().spark(e.x-z.dir*8,e.y,"#8ff0ff",2);
 if((z.ob+=dt)>1.5&&k<1){z.ob=0;if(R.EB.length<120)for(var i=0;i<5;i++)BO.bul(e.x,e.y-26,an+Math.PI+(i-2)*.34,58,{s:"aspa",c:pick(["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"]),r:4,dmg:e.dmg*.35,life:2.6})}
 /* solo, van en orden; en equipo cada quien puede adelantarse a la suya */
 if(vivo()){if(!enRed()){var d=z.L[z.n];if(d&&Math.hypot(P.x-d.x,(P.y-d.y)*1.2)<27)pasa(z,z.n)}else for(i=0;i<z.L.length;i++){d=z.L[i];if(!d.on&&Math.hypot(P.x-d.x,(P.y-d.y)*1.2)<27){una(z,i);break}}}
 if(manda()){if(z.n>=z.L.length)acaba(1);else if(k>=1)acaba(0)}else if(k>1.25)z.fin=1}
/* puerta suelta (equipo): cuenta las encendidas */
function una(z,i,red){var d=z.L[i];if(!d||d.on)return;d.on=1;z.n=z.L.filter(function(q){return q.on}).length;G().burst(d.x,d.y-14,"#3dff7a",14);for(var k=0;k<2;k++)G().drop("chip",d.x+rnd(-8,8),d.y+rnd(-4,8),1);SFX.play("sube",{gap:.02,pitch:.9+z.n*.09});if(!red)di({a:"g",i:i})}
CI.vuelta=function(z,ok){var e=z.e,R=N.R;e.poseT=0;if(ok){J().red=Math.max(0,(J().red||0)-35);quita(e,.05);e.c33=1;dobla(e,4.6,enRed()?"¡Le ganaron la vuelta!":"¡Le ganaste la vuelta!","Se quedó sin aire: pégale con todo",pick(["Ya veremos… la revancha","Íjoles… me faltó hidrógeno","Pues… bien corrido"]),"am3v");return}
 Z=null;e.pt=1.6;J().red=Math.min(100,(J().red||0)+30);gesto(e,"burla");ya("Ganó Badbuncio","Sube la presión de H2. La que sigue es tuya");BO.say(e,pick(["Gané. Con calma","Foto de llegada. Aja","Nop. Otra vez será"]));SFX.play("jefe");for(var i=0;i<14&&R.EB.length<220;i++)BO.bul(e.x,e.y-26,i/14*TAU,70,{s:"aspa",c:"#2cf5ff",r:4,dmg:e.dmg*.4,life:3})};

/* ================= MIA DICE ================= */
var COL=[["ROSA","#ff6fc0","corazon"],["CIAN","#2cf5ff","pez"],["AMARILLO","#ffd23c","estrella"]];
DAT.dice=function(e,lv){return[Math.random()*TAU,lv>=3?4:3,lv>=3?2.1:2.6]};
PON.dice=function(e,p){var eq=enRed();e.pose="canta";e.poseT=3;abre("Mia dice…",eq?"Todos al color que cante: si uno falla, no cuenta":"Párate en el color que cante");BO.say(e,"¡Chaaat, vamos a jugaaar! Mia diceee…");return{r:0,N:F(cl(p[1],1,6)),g0:p[0],c:-1,s:0,d:cl(p[2],1.2,4)}};
function sector(z,x,y){var a=arena();if(!a)return -1;var an=Math.atan2((y-a.y)/a.ry,(x-a.x)/a.r)-z.g0;an=((an%TAU)+TAU)%TAU;return F(an/(TAU/3))%3}
function canta(z,c){var e=z.e;z.c=z.u=c;z.s=0;e.pose="canta";e.poseT=z.d;BO.say(e,"¡"+COL[c][0]+(c===1?"NNN":"AAA")+"!");SFX.play("aviso",{pitch:1+c*.2})}
function dDice(z){if(enRed())di({a:"d",c:z.c,r:z.r,s:+z.s.toFixed(2),g:+z.g0.toFixed(3)})}
function tDice(R,dt){var z=Z,e=z.e,P=R.P,a=arena();if(!a)return z.fin=1;e.pt=9;e.act=null;z.s+=dt;e.x+=(a.x-e.x)*Math.min(1,dt*1.6);e.y+=(a.y-a.ry*.18-e.y)*Math.min(1,dt*1.6);
 if(enRed()&&manda()&&!(z.nt>z.t)){z.nt=z.t+.5;dDice(z)}
 if(z.c<0){if(z.s>1.1&&manda()){z.g0+=rnd(.7,1.6);var ac=sector(z,P.x,P.y),L=[0,1,2].filter(function(i){return i!==ac&&i!==z.u});canta(z,pick(L));z.r++;dDice(z)}else if(z.s>9)z.fin=1;return}
 if(z.s<z.d&&F(z.s*3)!==z.tk){z.tk=F(z.s*3);SFX.play("mover",{gap:.05,pitch:.8+z.s/z.d})}
 if(z.s>=z.d&&!z.hit){z.hit=1;var ok=!vivo()||sector(z,P.x,P.y)===z.c;G().shake(3);SFX.play(ok?"logro":"rompe",{gap:0});if(ok){z.ok=(z.ok||0)+1;if(vivo()){G().burst(P.x,P.y-16,COL[z.c][1],18);P.hp=Math.min(P.max,P.hp+P.max*.03)}}else{G().hurt(e.dmg*.85,"Mia dice");J().hype=Math.min(100,(J().hype||0)+12);gesto(e,"burla");z.mal=1;di({a:"m"})}
  for(var i=0;i<26;i++){var an=Math.random()*TAU,f=Math.sqrt(Math.random())*.92,x=a.x+Math.cos(an)*a.r*f,y=a.y+Math.sin(an)*a.ry*f,s=sector(z,x,y);if(s!==z.c)G().burst(x,y,COL[s][1],5)}}
 if(z.s>=z.d+.55){if(z.r>=z.N){if(manda())acaba(!z.mal&&z.ok>=z.N?1:0);else if(z.s>z.d+3)z.fin=1}else if(manda()){z.c=-1;z.s=0;z.hit=0;dDice(z)}else if(z.s>z.d+4)z.fin=1}}
CI.dice=function(z,ok){var e=z.e;if(ok){J().hype=Math.max(0,(J().hype||0)-35);quita(e,.05);dobla(e,3.8,enRed()?"¡Le atinaron a todos!":"¡Le atinaste a todos!","Mia se quedó sin colores: pégale","¡Buuu, qué buen oídooo!","am3d")}else{Z=null;e.pt=1.4}};

/* ================= MIA · EL PUNTERO LÁSER ================= */
DAT.laser=function(e,lv){var a=arena(),P=N.R.P,an=Math.random()*TAU,a0=0,bm=-1;/* las cajas, lejos de donde estás */for(var i=0;i<12;i++){var t0=Math.random()*TAU,m=1e9;for(var j=0;j<3;j++){var q=pt(a,t0+j*TAU/3,.62);m=Math.min(m,Math.hypot(q[0]-P.x,q[1]-P.y))}if(m>bm){bm=m;a0=t0}}return[a0,cl(P.x+Math.cos(an)*46,a.x-a.r*.7,a.x+a.r*.7),cl(P.y+Math.sin(an)*32,a.y-a.ry*.7,a.y+a.ry*.7)]};
PON.laser=function(e,p){var a=arena()||{x:e.x,y:e.y,r:170,ry:120},L=[],eq=enRed();for(var i=0;i<3;i++){var q=pt(a,p[0]+i*TAU/3,.62);L.push({x:q[0],y:q[1]+8,on:1})}e.pose="pose";e.poseT=1.6;abre("¡Un puntero láser!",eq?"Que uno lo agarre y lleve el punto rojo a una caja de cartón":"Agárralo y lleva el punto rojo hasta una caja de cartón");BO.say(e,"¿Qué es esooo? ¿Qué es ese puntitooo?");SFX.play("miau");
 return{L:L,it:{x:p[1],y:p[2]},px:p[1],py:p[2],dx:1,dy:0,m:"mira",mt:1.7,T:enRed()?21:17,mio:0}};
function brinca(z,x,y){var e=z.e;z.m="salta";z.mt=z.md=.62;z.sx=e.x;z.sy=e.y;z.tx=x;z.ty=y;SFX.play("miau",{gap:.2});SFX.play("woosh",{gap:.1});G().tele({k:"circle",x:x,y:y,r:28,d:.62})}
function suelta3(z){z.mio=0;z.it={x:z.px,y:z.py};di({a:"s",x:Math.round(z.px),y:Math.round(z.py)})}
function tLaser(R,dt){var z=Z,e=z.e,P=R.P,a=arena(),now=performance.now();if(!a)return z.fin=1;e.pt=9;e.act=null;var mx=P.mx||0,my=P.my||0,l=Math.hypot(mx,my);
 if(z.it){if(z.t>1&&vivo()&&Math.hypot(P.x-z.it.x,P.y-z.it.y)<20){z.it=null;z.mio=1;z.px=P.x+30;z.py=P.y;SFX.play("cofre");N.toast("Tienes el puntero","El punto va delante de ti. Que caiga en una caja");di({a:"t"})}else{z.px+=(z.it.x+Math.cos(z.t*2)*26-z.px)*Math.min(1,dt*3);z.py+=(z.it.y+Math.sin(z.t*2.6)*18-z.py)*Math.min(1,dt*3)}}
 else if(z.mio){if(!vivo())suelta3(z);else{if(l>.1){z.dx+=(mx/l-z.dx)*Math.min(1,dt*6);z.dy+=(my/l-z.dy)*Math.min(1,dt*6)}var n=Math.hypot(z.dx,z.dy)||1,tx=P.x+z.dx/n*74,ty=P.y+z.dy/n*56,qx=(tx-a.x)/(a.r*.88),qy=(ty-a.y)/(a.ry*.88),q=Math.hypot(qx,qy);if(q>1){tx=a.x+qx/q*a.r*.88;ty=a.y+qy/q*a.ry*.88}z.px+=(tx-z.px)*Math.min(1,dt*7);z.py+=(ty-z.py)*Math.min(1,dt*7);if(enRed()&&now-(z.st||0)>110){z.st=now;di({a:"p",x:Math.round(z.px),y:Math.round(z.py)})}}}
 else{/* lo trae un amigo */z.px+=((z.rx||z.px)-z.px)*Math.min(1,dt*9);z.py+=((z.ry||z.py)-z.py)*Math.min(1,dt*9);if(manda()&&now-(z.rt||now)>1400)suelta3(z)}
 z.mt-=dt;if(z.m==="mira"){e.st="tele";if(z.mt<=0&&manda()){var bx=Math.round(z.px),by=Math.round(z.py);di({a:"j",x:bx,y:by});brinca(z,bx,by)}}
 else if(z.m==="salta"){var k=1-z.mt/z.md;e.st="";e.x=z.sx+(z.tx-z.sx)*k;e.y=z.sy+(z.ty-z.sy)*k;e.a3=Math.sin(Math.max(0,Math.min(1,k))*Math.PI)*46;if(z.mt<=0){e.a3=0;e.x=z.tx;e.y=z.ty;G().shake(3);G().ring(e.x,e.y,34,"#ff8fc0",.3);SFX.play("golpe",{gap:.05});
   if(manda()&&!z.it){var ci=-1;z.L.forEach(function(b,i){if(ci<0&&b.on&&Math.hypot(b.x-z.tx,(b.y-z.ty)*1.3)<40)ci=i});if(ci>=0){acaba(1,ci);return}}
   if(vivo()&&Math.hypot(P.x-e.x,(P.y-e.y)*1.4)<28&&!(P.inv>0))G().hurt(e.dmg*.7,"las patitas de Mia");z.m="mira";z.mt=1.05;z.br=(z.br||0)+1}}
 if(z.t>z.T){if(manda())acaba(0);else if(z.t>z.T+3)z.fin=1}}
CI.laser=function(z,ok,x){var e=z.e,R=N.R;e.a3=0;e.st="";if(ok){var c=z.L[F(x)]||z.L[0];c.on=0;e.x=c.x;e.y=c.y-6;M3.cj={e:e,x:c.x,y:c.y,t:R.t+5.2};J().hype=Math.max(0,(J().hype||0)-30);quita(e,.06);dobla(e,5.2,"¡Cayó en la caja!","No quiere salirse: pégale con todo","¡Miau! …Qué cómodooo","am3l");return}
 Z=null;e.pt=1.5;J().hype=Math.min(100,(J().hype||0)+20);gesto(e,"burla");ya("Se acabó la pila","Mia se quedó con el puntito");BO.say(e,"¡Lo atrapéee! …¿Dónde quedóoo?")};

/* ================= SAÚL · JUEGO DE PELOTA ================= */
DAT.pelota=function(e,lv){var a=arena(),b=G().spawn("pokta",e.x,e.y+10,{force:1});if(!b||b.dead)return null;visteB(b);return[N.R.P.x>a.x?-1:1]};
function visteB(b){b.hp=b.max=1e6;b.mod=null;b.ver=0;b.jOk=1;b.dmg=0;b.spd=0;b.r=11;b.h=22;return b}
function halla(R){for(var i=R.E.length-1;i>=0;i--)if(!R.E[i].dead&&R.E[i].t==="pokta")return visteB(R.E[i]);return null}
PON.pelota=function(e,p){var a=arena()||{x:e.x,y:e.y,r:170,ry:120},eq=enRed();e.pose="atk";e.poseT=1.2;abre("¡Juego de pelota!",eq?"Péguenle a la pelota: mándensela a él o al aro de piedra":"Pégale a la pelota: mándasela a él o al aro de piedra");BO.say(e,pick(["¡Bomba! Una de cadera, bro","Ba. Sin manos, ¿eh?","Aquí se juega así desde hace un buen"]));
 return{b:halla(N.R),ar:{x:a.x+(p[0]<0?-1:1)*a.r*.8,y:a.y-a.ry*.1},hp:1e6,mio:0,ral:0,T:20,vx:0,vy:0,sq:1.2,rot:0}};
function blanco(P){var L=gente();if(vivo())L.push(P);return L.length?pick(L):P}
function saca(z,P,v){var e=z.e,b=z.b,q=enRed()?blanco(P):P,an=Math.atan2(q.y-b.y,q.x-b.x)+rnd(-.12,.12);z.vx=Math.cos(an)*v;z.vy=Math.sin(an)*v*.86;z.mio=0;e.pose="atk";e.poseT=.7;SFX.play("golpe",{gap:.05,pitch:.8});G().ring(b.x,b.y-8,20,"#ff8a4a",.25);dBola(z)}
function dBola(z){if(!enRed()||!manda())return;z.nt=z.t+.2;di({a:"v",x:Math.round(z.b.x),y:Math.round(z.b.y),vx:Math.round(z.vx),vy:Math.round(z.vy),m:+Math.max(0,z.mio).toFixed(1),r:z.ral,q:+Math.max(0,z.sq).toFixed(2)})}
/* alguien le dio: sale en dirección contraria a quien le pegó */
function pega(z,x,y){var b=z.b;if(!b||z.sq>0||z.cd>0)return;var dx=b.x-x,dy=b.y-y,l=Math.hypot(dx,dy)||1,v=Math.min(210,150+z.ral*12);if(z.mio<=0){SFX.play("rebote",{gap:.05});G().burst(b.x,b.y-10,"#8ff6ff",12);N.R.stop=2}z.mio=2.6;z.cd=.28;z.vx=z.vx*.25+dx/l*v;z.vy=z.vy*.25+dy/l*v*.86;dBola(z)}
if(N.SH&&N.SH.dmg){var oSD=N.SH.dmg;N.SH.dmg=function(e){if(e&&e.t==="pokta"){if(Z&&Z.b===e)Z.pego=1;return}return oSD.apply(this,arguments)}}
function tPelota(R,dt){var z=Z,e=z.e,P=R.P,a=arena(),b=z.b;if(!a)return z.fin=1;e.pt=9;e.act=null;
 if(!b||b.dead){if(manda())return z.fin=1;z.b=b=halla(R);if(!b){if(z.t>4)z.fin=1;return}}
 b.jOk=1;b.spd=0;b.kx=b.ky=0;b.cdx=b.cdy=0;b.seen=performance.now();var dio=enRed()?z.pego:b.hp<z.hp-.01;z.pego=0;b.hp=1e6;z.rot+=dt*Math.hypot(z.vx,z.vy)*.05;if(z.cd>0)z.cd-=dt;
 if(manda()){/* Saúl cuida el aro */var ox=a.x+(z.ar.x-a.x)*.36,oy=a.y-a.ry*.1+Math.sin(z.t*1.2)*a.ry*.4;if(z.mio>0)oy=cl(b.y,a.y-a.ry*.62,a.y+a.ry*.62);var ex=ox-e.x,ey=oy-e.y,el=Math.hypot(ex,ey)||1,es=Math.min(el,(z.mio>0?54:70)*dt);e.x+=ex/el*es;e.y+=ey/el*es}
 if(z.sq>0){z.sq-=dt;b.x=e.x+(e.x<P.x?22:-22);b.y=e.y+6;b.nv=z.sq>.04&&e._s&&e._s._ho?1:0;/* el dibujo del jefe ya trae la pelota en la mano */if(manda()){if(z.sq<=0)saca(z,P,104+z.ral*13)}else z.bx=null;if(z.t>z.T+3)z.fin=1;return}
 if(dio&&vivo()){if(manda())pega(z,P.x,P.y);else if(!(z.cd>0)){z.cd=.28;di({a:"h",x:Math.round(P.x),y:Math.round(P.y)});G().burst(b.x,b.y-10,"#8ff6ff",8)}}
 if(z.mio>0)z.mio-=dt;b.x+=z.vx*dt;b.y+=z.vy*dt;z.vx*=1-dt*.16;z.vy*=1-dt*.16;
 if(!manda()){if(z.bx!=null){z.bx+=z.vx*dt;z.by+=z.vy*dt;var kk=Math.min(1,dt*9);b.x+=(z.bx-b.x)*kk;b.y+=(z.by-b.y)*kk}}
 var qx=(b.x-a.x)/(a.r*.92),qy=(b.y-a.y)/(a.ry*.92),q=Math.hypot(qx,qy);if(q>1){/* rebota en la orilla */var nx=qx/a.r,ny=qy/a.ry,nl=Math.hypot(nx,ny);nx/=nl;ny/=nl;var vn=z.vx*nx+z.vy*ny;if(vn>0){z.vx-=2*vn*nx;z.vy-=2*vn*ny;SFX.play("rebote",{gap:.06,pitch:.8});dBola(z)}b.x=a.x+qx/q*a.r*.92;b.y=a.y+qy/q*a.ry*.92}
 if(z.mio<=0&&vivo()&&!(P.inv>0)&&Math.hypot(b.x-P.x,b.y-P.y)<16){G().hurt(e.dmg*.75,"el pelotazo");z.vx*=-.8;z.vy*=-.8;gesto(e,"burla")}
 if(!manda()){if(z.t>z.T+3)z.fin=1;return}
 if(enRed()&&!(z.nt>z.t))dBola(z);
 if(Math.hypot(z.vx,z.vy)<34){z.sq=.9;dBola(z)}
 if(z.mio>0&&Math.hypot(b.x-z.ar.x,(b.y-z.ar.y)*1.1)<23)return acaba(1,1);
 if(Math.hypot(b.x-e.x,(b.y-e.y-4)*1.1)<24&&!(z.ce>0)){z.ce=.6;if(z.mio>0){z.ral++;quita(e,.025);G().shake(3);SFX.play("critico",{gap:.05});gesto(e,"hit");if(z.ral>=5)return acaba(1,2)}saca(z,P,Math.min(190,112+z.ral*18))}if(z.ce>0)z.ce-=dt;
 if(z.t>z.T)acaba(0)}
CI.pelota=function(z,ok,x){var e=z.e;if(z.b)z.b.dead=1;if(ok&&x===1){G().burst(z.ar.x,z.ar.y-44,"#2ad8a8",30);quita(e,.08);J().lp=Math.max(6,(J().lp||50)-30);dobla(e,5,"¡Por el aro!",enRed()?"Punto para ustedes: Saúl se quedó pasmado":"Punto tuyo: Saúl se quedó pasmado",pick(["Nooo… bien metida, bro","¿Por el aro? Íjole. Respeto"]),"am3p");return}
 if(ok){dobla(e,3.8,"¡Cinco seguidas!","Ya no la vio venir: pégale","Ta bueno, ta bueno… pido tiempo");return}Z=null;e.pt=1.5;ya("¡Tiempo!","Nadie metió la pelota al aro");BO.say(e,"Empate, bro. Otro día la seguimos")};

/* ================= CUADRO A CUADRO ================= */
var F3={vuelta:tVuelta,dice:tDice,laser:tLaser,pelota:tPelota},PLAN={badbuncio:["","vuelta","vuelta"],mia:["","miadice","laserojo"],saul:["","pelota","pelota"]};M3.PLAN=PLAN;
function limpia(red){if(!Z)return;if(!red&&enRed()&&manda())di({a:"fuera"});if(Z.b&&manda())Z.b.dead=1;if(Z.e)Z.e.a3=0;Z=null}
function tick(R,dt){if(R.shared)canal();var e=jefe(R);if(!e||R.over&&!R.coop){limpia();return}
 if(e.trans>0){limpia();e.x3=e.ph;return}
 /* actuación: burla si te pega, acuse si le entras fuerte */if(e.h3!=null&&e.h3-e.hp>e.max*.012&&!(R.t<(e.g3||0))&&!Z){e.g3=R.t+1.4;gesto(e,"hit")}e.h3=e.hp;var P=R.P;if(e.p3!=null&&P.hp<e.p3-1&&!(R.t<(e.b3||0))&&!Z&&!e.act&&!(e.tired>0)){e.b3=R.t+7;gesto(e,"burla")}e.p3=P.hp;
 /* que la cabeza no se salga por arriba en pantallas bajas */var a=arena();if(a&&N.LH<340&&!Z&&!R.coop&&!R.mirror){var my=a.y-a.ry*.42;if(e.y<my)e.y+=(my-e.y)*Math.min(1,dt*5)}
 /* al que se le acabó el aire se va arrastrando al centro, para que lo alcances */if(e.tired>1&&e.bid==="badbuncio"&&e.c33&&a&&!Z){var ccx=a.x-e.x,ccy=a.y-a.ry*.1-e.y,cd=Math.hypot(ccx,ccy)||1;if(cd>18){e.x+=ccx/cd*Math.min(cd,85*dt);e.y+=ccy/cd*Math.min(cd,85*dt)}else e.c33=0}else if(!(e.tired>0))e.c33=0;
 if(Z){if(Z.e!==e){limpia();return}if(e.tired>0){if(!R.mirror){limpia();return}e.tired=0}Z.t+=dt;e.pzCd=Math.max(e.pzCd||0,.6);F3[Z.k](R,dt);if(Z&&Z.fin)limpia(R.mirror?1:0);return}
 /* cada fase nueva estrena su escena a los pocos segundos y luego vuelve de vez en cuando */if(R.mirror||R.coop&&!R.shared||e.ph<2)return;if(e.f3!==e.ph){e.f3=e.ph;e.n3=R.t+(e.ph===3&&e.bid==="mia"?6:7)}if(R.t>=e.n3&&!e.act&&!(e.dash>0)&&!(e.tired>0)&&e.st!=="tele"&&!(e.jNap>R.t)&&solo(e)){var k=PLAN[e.bid][e.ph-1],n=e.c3=(e.c3||0)+1;if(e.bid==="mia"&&e.ph===3&&n%2===0)k="miadice";e.n3=R.t+38;e.q=[];try{A[k](e,{},e.ph)}catch(x){warn(x)}}}
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0,r=oU.apply(this,arguments);R=N.R;if(!R||N.scr!=="game"||R.paused||R.choosing||!(R.t>t0))return r;try{tick(R,Math.min(.1,R.t-t0))}catch(x){warn(x);limpia()}return r};
M3.va=function(k){var e=N.R&&jefe(N.R);if(!e)return;limpia();e.tired=0;e.act=null;e.q=[];A[k](e,{},Math.max(2,e.ph||1))};M3.z=function(){return Z};
/* ---------- piso ---------- */
var CZ={};function sello(k,c){if(CZ[k+c])return CZ[k+c];var M={corazon:[".##.##.","#######","#######",".#####.","..###..","...#..."],pez:["#...###.","##.#####","########","##.#####","#...###."],estrella:["...#...","...#...","#######",".#####.","..###..",".##.##.","#.....#"]}[k],o=cv(M[0].length,M.length),g=o.getContext("2d");M.forEach(function(r,y){for(var x=0;x<r.length;x++)if(r[x]==="#")R2(g,x,y,1,1,c)});return CZ[k+c]=o}
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
var PI0=null;function pisoDice(z,a){/* tres rebanadas con su dibujo, en un solo lienzo que solo se rehace al girar */var k=[z.g0.toFixed(3),F(a.r),F(a.ry),z.c,z.hit?1:0].join();if(PI0&&PI0.k===k)return PI0.c;var w=F(a.r)*2,h=F(a.ry)*2,c=PI0&&PI0.c.width===w&&PI0.c.height===h?PI0.c:cv(w,h),g=c.getContext("2d");g.clearRect(0,0,w,h);var I=g.createImageData(w,h),d=I.data,RG=COL.map(function(q){return[parseInt(q[1].slice(1,3),16),parseInt(q[1].slice(3,5),16),parseInt(q[1].slice(5,7),16)]});for(var y=0;y<h;y++)for(var x=0;x<w;x++){var nx=(x-w/2)/(w/2),ny=(y-h/2)/(h/2),q=nx*nx+ny*ny;if(q>.93)continue;var an=Math.atan2(ny,nx)-z.g0;an=((an%TAU)+TAU)%TAU;var s=F(an/(TAU/3))%3,bo=q>.89||Math.abs(an%(TAU/3))*Math.sqrt(q)*w/2<1.6,on=z.c<0||s===z.c,i=(y*w+x)*4,C1=RG[s];if(!on&&!bo&&(x+y)%2)continue;d[i]=C1[0];d[i+1]=C1[1];d[i+2]=C1[2];d[i+3]=bo?230:on?z.c<0?70:104:46}g.putImageData(I,0,0);for(s=0;s<3;s++)for(var j=0;j<9;j++){var b=z.g0+(s+(j%3+.5)/3)*TAU/3,f=.36+F(j/3)*.23,m=sello(COL[s][2],COL[s][1]);g.globalAlpha=z.c<0||s===z.c?.95:.35;g.drawImage(m,Math.round(w/2+Math.cos(b)*w/2*f-m.width/2),Math.round(h/2+Math.sin(b)*h/2*f-m.height/2))}g.globalAlpha=1;PI0={k:k,c:c};return c}
if(N.BIG&&N.BIG.drawBack){var oBD=N.BIG.drawBack;N.BIG.drawBack=function(g,t){var r=oBD.apply(this,arguments);try{var a=arena();if(Z&&a){if(Z.k==="dice"){if(!(Z.hit&&F(t*16)%2))g.drawImage(pisoDice(Z,a),Math.round(a.x)-F(a.r),Math.round(a.y)-F(a.ry))}
  if(Z.k==="vuelta"){/* flechas en la pista */for(var i=0;i<36;i++){var an=Z.a0+Z.dir*(i/36)*TAU,q=pt(a,an,Z.f),on=(i-F(t*10))%6===0||(i-F(t*10))%6===-0;R2(g,q[0]-1,q[1],on?3:2,on?2:1,on?"#ffffff":"#8ff0ff")}}
  if(Z.k==="laser"){g.globalAlpha=.25+.1*Math.sin(t*20);R2(g,Z.px-7,Z.py-3,15,7,"#ff3d4d");R2(g,Z.px-4,Z.py-5,9,11,"#ff3d4d");g.globalAlpha=1}
  if(Z.k==="pelota"&&Z.b){var es=Z.mio>0;g.globalAlpha=.4;R2(g,Z.b.x-9,Z.b.y-1,18,3,"#07050e");g.globalAlpha=1;for(i=0;i<20;i++){an=i/20*TAU+t*3;R2(g,Z.b.x+Math.cos(an)*15,Z.b.y+Math.sin(an)*8,1,1,es?"#8ff6ff":"#ff5a4a")}}}}catch(x){warn(x)}return r}}
/* ---------- cosas con profundidad ---------- */
if(N.VIDA&&N.VIDA.ents){var oV=N.VIDA.ents;N.VIDA.ents=function(ents){oV.apply(this,arguments);var R=N.R;if(!R)return;try{function pone(im,x,y,b){ents.push({y:b==null?y:b,o:{img:im,x:Math.round(x-im.width/2),y:Math.round(y-im.height+1),base:b==null?y:b}})}
 var K=M3.cj;if(K){if(R.t>K.t||K.e.dead||!(K.e.tired>0))M3.cj=null;else{K.e.x=K.x;K.e.y=K.y-6;if(!(K.e._s&&K.e._s._ho&&/_caja|\|caja\|/.test(K.e._s._ak||"")))pone(caja(1),K.x,K.y+4,K.y+6)}}
 if(!Z)return;if(Z.k==="vuelta")Z.L.forEach(function(q,i){pone(puerta(q.on?2:enRed()||i===Z.n?1:0),q.x,q.y+6,q.y+6)});
 else if(Z.k==="laser"){Z.L.forEach(function(q){if(q.on)pone(caja(0),q.x,q.y+4)});if(Z.it)pone(puntero(),Z.it.x,Z.it.y-3-Math.round(Math.sin(R.t*5)*2),Z.it.y)}
 else if(Z.k==="pelota")pone(aro(),Z.ar.x,Z.ar.y+6)}catch(x){warn(x)}}}
/* la pelota gira y cambia de color según de quién es */
var oEF=N.enF;N.enF=function(id){if(id==="pokta")return bola(Z&&Z.k==="pelota"?F(Z.rot)%6:0,Z&&Z.k==="pelota"&&Z.mio>0?1:0);return oEF.apply(this,arguments)};
if(N.AE&&N.AE.post){var oPo=N.AE.post;N.AE.post=function(e,c){return e.t==="pokta"?N.enF("pokta"):oPo.apply(this,arguments)}}else if(N.AE)N.AE.post=function(e,c){return e.t==="pokta"?N.enF("pokta"):c};
/* ---------- arriba: flecha, avances y el punto ---------- */
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined;var R=N.R;if(!top||!Z||!R)return r;try{var P=R.P,H=N.HISTORIAS,e=Z.e;
 if(Z.k==="vuelta"){var q=sig3(P);if(q&&H&&H.flecha)H.flecha(g,P,q.x,q.y-10,t,"#2cf5ff");doble(g,P.x,P.y-50,function(g){if(Z.t<Z.w){T(g,String(Math.max(1,Math.ceil((Z.w-Z.t)/.8))),-1,-6,"#ffd23c");return}var bw=44,x=-bw/2,y=-12,k=cl((Z.t-Z.w)/Z.T,0,1);R2(g,x-13,y-2,bw+15,13,"rgba(11,8,32,.86)");T(g,"TU",x-11,y-1,"#3dff7a");R2(g,x,y,bw,3,"#241a3a");R2(g,x,y,bw*Z.n/Z.L.length,3,"#3dff7a");T(g,"EL",x-11,y+5,"#ff8a4a");R2(g,x,y+6,bw,3,"#241a3a");R2(g,x,y+6,bw*k,3,"#ff8a4a")})}
 else if(Z.k==="dice"&&Z.c>=0){doble(g,P.x,P.y-50,function(g){var c=COL[Z.c],w=c[0].length*4+18,x2=-Math.round(w/2),y2=-14,m=sello(c[2],"#07050e");R2(g,x2-1,y2-1,w+2,14,"#07050e");R2(g,x2,y2,w,12,c[1]);g.drawImage(m,x2+3,y2+3);if(typeof ST!=="undefined")ST.txt(g,c[0],x2+14,y2+4,"#07050e");R2(g,x2,y2+12,w*cl(1-Z.s/Z.d,0,1),2,"#ffffff")});if(sector(Z,P.x,P.y)===Z.c&&!Z.hit)T(g,"AHI",P.x-5,P.y+8,"#3dff7a")}
 else if(Z.k==="laser"){R2(g,Z.px-2,Z.py-1,5,3,"#ff3d4d");R2(g,Z.px-1,Z.py-2,3,5,"#ff3d4d");R2(g,Z.px,Z.py,1,1,"#ffffff");if(Z.mio){for(var i=0;i<9;i++){var u=(i+((t*9)%1))/9;R2(g,P.x+(Z.px-P.x)*u,P.y-14+(Z.py-P.y+14)*u,1,1,i%2?"#ff3d4d":"#ff9a9a")}var b=null,bd=1e9;Z.L.forEach(function(q){if(!q.on)return;var d=Math.hypot(q.x-P.x,q.y-P.y);if(d<bd){bd=d;b=q}});if(b&&H&&H.flecha)H.flecha(g,P,b.x,b.y-14,t,"#c89058")}else if(Z.it&&H&&H.flecha)H.flecha(g,P,Z.it.x,Z.it.y-6,t,"#ff5a6a")}
 else if(Z.k==="pelota"){if(H&&H.flecha&&Z.b)H.flecha(g,P,Z.b.x,Z.b.y-8,t,Z.mio>0?"#8ff6ff":"#ff8a4a");if(Z.ral)doble(g,Z.b.x,Z.b.y-28,function(g){T(g,"X"+Z.ral,-4,-6,"#ffd23c")});doble(g,Z.ar.x,Z.ar.y-70-F(t*3)%2,function(g){T(g,"ARO",-6,-6,"#2ad8a8")})}}catch(x){warn(x)}return r};
/* luces */
if(N.LUZ&&N.LUZ.post){var oP=N.LUZ.post;N.LUZ.post=function(g,t,cx,cy,LW,LH,L){if(Z){if(Z.k==="vuelta"){var q=N.R&&sig3(N.R.P);if(q)L.push([q.x,q.y-16,44,"#2cf5ff",.24])}else if(Z.k==="laser")L.push([Z.px,Z.py,30,"#ff3d4d",.34]);else if(Z.k==="pelota"){L.push([Z.b.x,Z.b.y-8,34,Z.mio>0?"#8ff6ff":"#ff7a3a",.26]);L.push([Z.ar.x,Z.ar.y-44,46,"#2ad8a8",.24])}}return oP.apply(this,arguments)}}
/* el brinco de Mia: se levanta del piso sin mover su sombra */
if(N.FX2&&N.FX2.bob){var oB=N.FX2.bob;N.FX2.bob=function(e){var v=oB.apply(this,arguments);return e&&e.a3?(v||0)+e.a3:v}}
/* logros: uno por cada reto ganado */
if(N.ACH)N.ACH.push(["am3v","Foto de llegada","Gánale la vuelta a Badbuncio.",300],["am3d","Buen oído","Atínale a todos los colores en «Mia dice».",300],["am3l","Si cabe, se queda","Mete a Mia en una caja de cartón con el puntero láser.",400],["am3p","Por el aro","Mete la pelota de Saúl al aro de piedra.",400]);
/* jaleo del códice */
if(N.CODEX&&N.CODEX.bosses){var oC=N.CODEX.bosses,TX={badbuncio:"Desde su segunda fase te reta a una vuelta: gánale en las puertas y se queda sin aire.",mia:"Juega «Mia dice» y, ya de gata, no se aguanta: llévala con el puntero láser a una caja de cartón.",saul:"Te saca una pelota de hule. Regrésasela o métela al aro de piedra."};N.CODEX.bosses=function(){var L=oC.apply(this,arguments);L.forEach(function(b){if(TX[b.id]&&b.k>0)b.w=(b.w||"")+"<br><small>"+TX[b.id]+"</small>"});return L}}
})(N);
