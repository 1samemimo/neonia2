/* NEONIA · Más minijefes y más secretos.
   Minijefes errantes (salen a los 7:30 en cualquier stage normal, además del minijefe de la zona):
   · El Mariachi Fantasma: notas en anillo, serenata de zumbis, muro de cempasúchil y tarjeta.
   · La Rata del Metro: embestidas, vías con tren y grietas; llama a su pandilla de ratas.
   · El Piñatero: chiles, lluvia de dulces, pelotas que rebotan y pisotones.
   Secretos nuevos:
   · Gato negro: en el Panteón a veces cruza un gato negro; tócalo y tendrás suerte un minuto.
   · Bomba: en el menú escribe BOMBA y Saúl te recita una. */
(function(N){"use strict";
var BO=N.BOSS;if(!BO||typeof EN==="undefined")return;var TAU=Math.PI*2;
function rnd(a,b){return a+Math.random()*(b-a)}
/* arte: reusa el dibujo de un bug, nativo a 1.5x, con borde y ojos propios */
var ART={mariachi:"fantasmin",rataMetro:"rata",pinatero:"pinatin"},GR={mariachi:{eye:"#ffd23c",dark:.15,rim:"#ffd23c"},rataMetro:{eye:"#2cf5ff",dark:.25,rim:"#2cf5ff"},pinatero:{eye:"#ff4fd8",dark:.1,rim:"#ff4fd8"}};
Object.keys(ART).forEach(function(k){if(EN.E[ART[k]]&&!EN.E[k])EN.E[k]=EN.E[ART[k]]});
var oFX=EN.frameX;EN.frameX=function(id,f,st,k){if(GR[id])k=2.2;var c=oFX.call(this,id,f,st,k);return GR[id]&&N.TONE?N.TONE.grade(c,GR[id]):c};
BO.D.mariachi={n:"El Mariachi Fantasma",mini:1,mv:"keep",keep:110,spd:34,th:[.5],line:["¡Ay, ay, ay, ay!","¡Canta y no llores!"],ph:[[{a:"anillos",c:"#ffd23c",c2:"#ff4fd8"},{a:"invoca",t:["zumbi"],n:4},{a:"cempasuchil"}],[{a:"espiral",c:"#ffd23c",arms:3},{a:"anillos",c:"#ffd23c"},{a:"tarjeta"},{a:"cempasuchil"}]]};
BO.D.rataMetro={n:"La Rata del Metro",mini:1,spd:46,th:[.5],line:["¡Próxima estación: tu derrota!","¡Cuidado con el andén!"],ph:[[{a:"embestida",n:3},{a:"vias"},{a:"invoca",t:["rata"],n:5}],[{a:"embestida",n:4,spd:380},{a:"vias"},{a:"grietas"}]]};
BO.D.pinatero={n:"El Piñatero",mini:1,spd:36,th:[.5],line:["¡Dale, dale, dale!","¡No pierdas el tino!"],ph:[[{a:"habanero"},{a:"lluvia",n:10},{a:"rebote",s:"burbuja",c:"#ff4fd8"}],[{a:"habanero"},{a:"pisoton"},{a:"cempasuchil"},{a:"lluvia",n:14}]]};
var ERR=["mariachi","rataMetro","pinatero"];N.ERRANT={mariachi:1,rataMetro:1,pinatero:1};

/* ---------- gato negro del Panteón ---------- */
function cat(R,dt){var S=R.S;if(!S||S.id!=="panteon")return;if(R.catT==null)R.catT=rnd(90,300);if(!R.cat){R.catT-=dt;if(R.catT<=0&&R.cam){var dir=Math.random()<.5?1:-1;R.cat={x:dir>0?R.cam.x-10:R.cam.x+N.LW+10,y:R.P.y+rnd(-40,40),dir:dir};R.catT=9999}return}
 var c=R.cat;c.x+=c.dir*48*dt;if(Math.hypot(R.P.x-c.x,R.P.y-c.y)<12){R.cat=null;if(N.CITY)N.CITY.buff("gato",{n:"Suerte de gato negro",c:"#b07aff",t:60,m:{dmg:1.2}});N.banner("¡Suerte de gato negro!","+20 % de daño por 60 s");SFX.play("miau");if(N.unlock)N.unlock("gatonegro");return}
 if(R.cam&&(c.x<R.cam.x-30||c.x>R.cam.x+N.LW+30))R.cat=null}
function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function drawCat(g,t){var R=N.R,c=R&&R.cat;if(!c)return;var x=Math.round(c.x),y=Math.round(c.y),f=c.dir,l=Math.floor(t*12)%2;px(g,x-5,y-5,10,4,"#0a0614");px(g,x+f*5-2,y-8,4,4,"#0a0614");px(g,x+f*5-2,y-9,1,1,"#0a0614");px(g,x+f*5+1,y-9,1,1,"#0a0614");px(g,x+f*6-1,y-7,1,1,"#ffd23c");px(g,x-f*6,y-8,1,4,"#0a0614");px(g,x-4,y-1,1,2+l,"#0a0614");px(g,x+3,y-1,1,3-l,"#0a0614")}

/* ---------- minijefe errante ---------- */
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||R.paused||R.choosing||N.scr!=="game")return;cat(R,dt);
 if(!R.errDone&&R.t>=450&&!R.boss&&!R.won&&!R.over&&!(R.mini&&!R.mini.dead)&&R.S&&!R.S.secret&&!R.coop){R.errDone=1;var pool=ERR.filter(function(k){return k!==R.S.mini}),id=pool[Math.floor(Math.random()*pool.length)];setTimeout(function(){if(N.R===R&&!R.boss&&!R.won)BO.spawn(id,true)},1200)}};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);if(tp)drawCat(g,t)};

/* ---------- secretos de teclado en el menú ---------- */
var KON=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"],kp=0,buf="";
var BOMBAS=["¡Bomba! En el Paseo de Montejo me puse a caminar… ¡y de lo que hacía calor me tuve que sentar!","¡Bomba! Una marquesita con queso te voy a regalar… ¡pero primero, mi'jo, me tienes que esquivar!","¡Bomba! En un cenote azul me fui a nadar… ¡y salí junto a ti para hacerte sudar!"];
var oKey=N.onKey;N.onKey=function(k,e){if(N.scr!=="game"){if(/^[a-zñ]$/.test(k)){buf=(buf+k).slice(-5);if(buf==="bomba"){buf="";N.toast&&N.toast("Saúl dice:",BOMBAS[Math.floor(Math.random()*BOMBAS.length)]);SFX.play("silbato")}}}
 return oKey.apply(this,arguments)};
if(N.ACH){[["gatonegro","Suerte de gato negro","Toca al gato negro del Panteón.",300]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)})}
})(N);
