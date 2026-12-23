/* NEONIA · La ciudad viva: cosas que pasan durante la partida (al estilo Deep Rock Survivor y Halls of Torment, a la mexicana).
   1) Paquete de Radio Faro: cada ~3 min la radio te manda suministros. Cae del cielo en una marca; párate encima 2.5 s
      para abrirlo (los bugs te detectan y vienen). Trae un cofre, chips y a veces vida o un objeto. Si no lo abres en 60 s, se lo llevan.
   2) Antena pirata: 2 por partida. Quédate en su círculo 3.5 s para hackearla y elige 1 de 3 frecuencias (mejoras temporales).
   3) Racha: bajas seguidas sin recibir daño. A las 50, 100, 200, 400 y 800 te premia. Un golpe la rompe.
   4) Objetos tirados en la calle: Semáforo en rojo (congela a los bugs 4 s) y Café de olla (más velocidad y cadencia 12 s).
   Todo se avisa antes y tiene flecha en el borde de la pantalla cuando está lejos. */
(function(N){"use strict";
var C={};N.CITY=C;var TAU=Math.PI*2;
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function rnd(a,b){return a+Math.random()*(b-a)}
function radio(t){if(N.STORY&&N.STORY.toast)N.STORY.toast(["op",t])}
function playable(R){return R&&!(R.mini&&!R.mini.dead)&&R.P&&!R.won&&!R.over&&!R.boss&&!R.arena&&!(R.S&&(R.S.id==="badbuncio"||R.S.id==="mia"||R.S.id==="saul"))}
function spot(d0,d1){var R=N.R,P=R.P,m=R.map;for(var i=0;i<14;i++){var a=Math.random()*TAU,d=rnd(d0,d1),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.75;if(m){x=Math.max(30,Math.min(m.W-30,x));y=Math.max(30,Math.min(m.H-30,y));if(m.free&&!m.free(x,y))continue}return[x,y]}return[P.x+d0,P.y]}

/* ---------- mejoras temporales (las usa el motor en mul()) ---------- */
var FREQ={roja:{n:"Frecuencia Roja",d:"+35 % de daño por 60 s",c:"#ff3d4d",t:60,m:{dmg:1.35}},
 azul:{n:"Frecuencia Azul",d:"+25 % de velocidad y armas 20 % más rápidas por 60 s",c:"#2cf5ff",t:60,m:{spd:1.25,cd:.8}},
 verde:{n:"Frecuencia Verde",d:"Recuperas 1.5 de vida por segundo durante 40 s",c:"#3dff7a",t:40,m:{reg:1.5}},
 dorada:{n:"Frecuencia Dorada",d:"Chips dobles por 60 s",c:"#ffd23c",t:60,m:{chips:2}},
 blanca:{n:"Frecuencia Blanca",d:"Recoges gemas desde el triple de lejos por 60 s",c:"#e8e2ff",t:60,m:{mag:3}}};
C.FREQ=FREQ;
var CAFE={n:"Café de olla",c:"#ff8a1f",t:12,m:{spd:1.3,cd:.75}};
C.buff=function(id,def){var R=N.R;if(!R)return;R.bfL=(R.bfL||[]).filter(function(b){return b.id!==id});R.bfL.push({id:id,n:def.n,c:def.c,t:def.t,T:def.t,m:def.m});calc()};
function calc(){var R=N.R,o={dmg:1,cd:1,spd:1,mag:1,chips:1,reg:0,area:1};(R.bfL||[]).forEach(function(b){for(var k in b.m){if(k==="reg")o.reg+=b.m[k];else o[k]*=b.m[k]}});R.bf=o}

/* ---------- objetos nuevos ---------- */
var oCol=N.SEC.collect;N.SEC.collect=function(gm){var R=N.R,P=R&&R.P;
 if(gm.k==="chip"&&R.bf&&R.bf.chips>1){R.chipF=(R.chipF||0)+gm.v*(R.bf.chips-1);var whole=Math.floor(R.chipF);R.chips+=whole;R.chipF-=whole}
 if(gm.k==="semaforo"){var n=0;R.E.forEach(function(e){if(e.dead)return;var on=Math.abs(e.x-P.x)<N.LW*.6&&Math.abs(e.y-P.y)<N.LH*.6;if(!on)return;e.stun=Math.max(e.stun||0,e.boss||e.mini?.8:4);e.kx=e.ky=0;e.frz=4;n++});R.frzT=4;N.G.shake(2);SFX.play("aviso");return true}
 if(gm.k==="cafe"){C.buff("cafe",CAFE);SFX.play("curar");N.G.burst(P.x,P.y-14,"#ff8a1f",10);return true}
 return oCol.apply(this,arguments)};

/* ---------- estado por partida ---------- */
function S(){var R=N.R;if(!R.cy)R.cy={drops:[],ants:[],nd:rnd(140,175),na:rnd(70,95),antN:0,ni:rnd(60,90),st:0,lk:R.kills||0,lhp:R.P.hp,tier:0,stT:0};return R.cy}
var TIERS=[50,100,200,400,800];

function hackers(x,y){var R=N.R,G=N.G,L=G.pool?G.pool():["bitito"],n=Math.round(6+Math.min(6,R.t/80));for(var i=0;i<n;i++){var a=Math.random()*TAU,d=rnd(110,150),e=G.spawn(L[i%L.length],x+Math.cos(a)*d,y+Math.sin(a)*d*.8,{force:1});if(e){e.role="directo"}}}

C.tick=function(dt){var R=N.R;if(!R||!R.P||R.paused||R.choosing)return;var s=S(),P=R.P,i,G=N.G;
 /* mejoras */
 if(R.bfL&&R.bfL.length){for(i=R.bfL.length-1;i>=0;i--){R.bfL[i].t-=dt;if(R.bfL[i].t<=0)R.bfL.splice(i,1)}calc();if(R.bf.reg&&P.hp>0)P.hp=Math.min(P.max,P.hp+R.bf.reg*dt)}
 if(R.frzT>0)R.frzT-=dt;
 /* racha */
 var dk=(R.kills||0)-s.lk;s.lk=R.kills||0;if(dk>0)s.st+=dk;
 if(P.hp<s.lhp-.01){s.st=0;s.tier=0}s.lhp=P.hp;
 while(s.tier<TIERS.length&&s.st>=TIERS[s.tier]){reward(s.tier);s.tier++}
 hud(s);
 if(!playable(R))return;
 /* paquete de Radio Faro */
 s.nd-=dt;if(s.nd<=0&&!s.drops.length&&(!N.RITMO||N.RITMO.libre(R,20))){s.nd=rnd(165,215);var p=spot(95,140);s.drops.push({x:p[0],y:p[1],ph:0,t:0,hk:0,life:60,al:0});radio(["Te mandé un paquete. Párate en la marca para abrirlo.","Va un paquete de suministros. Ábrelo antes de que se lo lleven.","Suministros en camino. Cuidado: el ruido atrae bugs."][Math.floor(Math.random()*3)]);SFX.play("aviso")}
 for(i=s.drops.length-1;i>=0;i--){var d=s.drops[i];d.t+=dt;
  if(d.ph===0){if(d.t>=4.5){d.ph=1;G.shake(4);G.burst(d.x,d.y-4,"#2cf5ff",18);G.burst(d.x,d.y-2,"#8a7a9a",10);SFX.play("explosion");R.E.forEach(function(e){if(!e.dead&&!e.boss&&!e.mini&&Math.hypot(e.x-d.x,e.y-d.y)<26)G.hitE(e,40,(e.x-d.x)*6,(e.y-d.y)*6,"#2cf5ff")})}continue}
  d.life-=dt;var inside=Math.hypot(P.x-d.x,P.y-d.y)<20;
  if(inside){if(!d.al){d.al=1;hackers(d.x,d.y)}d.hk+=dt/2.5;if(Math.random()<dt*8)G.spark(d.x,d.y-8,"#2cf5ff",1)}else d.hk=Math.max(0,d.hk-dt*.3);
  if(d.hk>=1){s.drops.splice(i,1);openDrop(d);continue}
  if(d.life<=0){s.drops.splice(i,1);G.burst(d.x,d.y-6,"#8a80b0",10);radio("Se llevaron el paquete. El próximo, ábrelo más rápido.")}}
 /* antena pirata */
 s.na-=dt;if(s.na<=0&&s.antN<2&&!s.ants.length&&(!N.RITMO||N.RITMO.libre(R,20))){s.antN++;s.na=rnd(210,260);var q=spot(120,170);s.ants.push({x:q[0],y:q[1],hk:0,life:120,used:0});radio("Hay una antena pirata cerca. Hackéala y te paso una frecuencia.")}
 for(i=s.ants.length-1;i>=0;i--){var a=s.ants[i];a.life-=dt;if(a.used){a.used-=dt;if(a.used<=0)s.ants.splice(i,1);continue}
  var inA=Math.hypot(P.x-a.x,P.y-a.y)<22;if(inA){a.hk+=dt/3.5;if(Math.random()<dt*10)G.spark(a.x+rnd(-3,3),a.y-26,"#ff4fd8",1)}else a.hk=Math.max(0,a.hk-dt*.3);
  if(a.hk>=1){a.used=14;a.hk=1;if(N.RITMO)N.RITMO.antena(a,FREQ,C);else pick();continue}if(a.life<=0)s.ants.splice(i,1)}
 /* objetos tirados en la calle */
 s.ni-=dt;if(s.ni<=0){s.ni=rnd(75,115);var r=spot(70,120);G.drop(Math.random()<.5?"semaforo":"cafe",r[0],r[1])}};

function openDrop(d){var R=N.R,G=N.G,P=R.P;SFX.play("cofre");G.shake(3);G.burst(d.x,d.y-8,"#ffd23c",22);G.burst(d.x,d.y-8,"#2cf5ff",12);
 R.cy.dropN=(R.cy.dropN||0)+1;if(R.cy.dropN===1)G.drop("chest",d.x,d.y);else{G.drop("gem",d.x,d.y,25);G.drop("magnet",d.x+12,d.y-4)}for(var k=0;k<8;k++)G.drop("chip",d.x+rnd(-14,14),d.y+rnd(-10,10),1);if(P.hp<P.max*.8)G.drop("heart",d.x+10,d.y+4);if(Math.random()<.5)G.drop(Math.random()<.5?"semaforo":"cafe",d.x-10,d.y+4);
 radio(["¡Eso! Úsalo bien.","Paquete abierto. Sigue moviéndote.","Bien hecho. Te mando otro cuando pueda."][Math.floor(Math.random()*3)])}

function pick(){var R=N.R,OV=document.getElementById("ov");if(!OV)return;R.paused=true;SFX.duck(true);SFX.play("cofre");var ks=Object.keys(FREQ).sort(function(){return Math.random()-.5}).slice(0,3);
 var d=document.createElement("div");d.className="res antx";d.innerHTML="<h2>Antena hackeada</h2><p class='sub'>Elizabeth te pasa una frecuencia. Elige una.</p>";var row=document.createElement("div");row.className="antr";
 function choose(k){if(!d.isConnected)return;d.remove();R.paused=false;SFX.duck(false);SFX.play("elegir");C.buff(k,FREQ[k])}
 ks.forEach(function(k,i){var F=FREQ[k],b=document.createElement("button");b.type="button";b.className="nav antc";b.style.setProperty("--c",F.c);b.innerHTML="<i></i><b>"+F.n+"</b><span>"+F.d+"</span><small>"+(i+1)+"</small>";b.onclick=function(){choose(k)};row.appendChild(b)});
 d.appendChild(row);OV.appendChild(d);d._pick=function(i){if(ks[i])choose(ks[i])};setTimeout(function(){var f=d.querySelector(".antc");if(f)f.focus({preventScroll:true})},60)}
var oKey=N.onKey;N.onKey=function(k,e){var OV=document.getElementById("ov"),m=OV&&OV.querySelector(".antx");if(m){if(k==="1"||k==="2"||k==="3"){m._pick(+k-1);return}if(k==="escape")return;
 if(k==="arrowleft"||k==="arrowright"||k==="a"||k==="d"){var bs=[].slice.call(m.querySelectorAll(".antc")),i=bs.indexOf(document.activeElement),dir=(k==="arrowleft"||k==="a")?-1:1;bs[(i+dir+bs.length)%bs.length].focus();return}
 if(k==="enter"||k===" "){if(document.activeElement&&document.activeElement.classList.contains("antc"))document.activeElement.click();return}}return oKey.apply(this,arguments)};

/* ---------- racha ---------- */
function reward(ti){var R=N.R,G=N.G,P=R.P;SFX.play("logro");var L=["¡Racha de 50!","¡Racha de 100!","¡Racha de 200!","¡Racha de 400!","¡Racha de 800!"];
 if(ti===0)for(var k=0;k<5;k++)G.drop("chip",P.x+rnd(-20,20),P.y+rnd(-16,16),1);
 if(ti===1){G.drop("heart",P.x+16,P.y);R.G.forEach(function(q){if(q.k==="gem")q.fly=1})}
 if(ti===2){G.drop("magnet",P.x+18,P.y);for(var q2=0;q2<8;q2++)G.drop("chip",P.x+rnd(-20,20),P.y+rnd(-16,16),1)}if(ti>=3)G.drop("chest",P.x+rnd(-24,24),P.y+rnd(-16,16));
 if(ti>=3)for(var j=0;j<12;j++)G.drop("chip",P.x+rnd(-26,26),P.y+rnd(-20,20),1);
 if(ti>=4)G.drop("bomb",P.x-18,P.y+6);
 if(ti>=2)popStreak(L[ti],["5 chips","Vida y todas las gemas vienen a ti","Imán y 8 chips","¡Cofre y 12 chips!","Cofre, chips y bomba"][ti],["#3dff7a","#2cf5ff","#ffd23c","#ff8a1f","#ff4fd8"][ti]);G.burst(P.x,P.y-16,"#ffd23c",14)}
function popStreak(t,d,c){var OV=document.getElementById("ov");if(!OV)return;var e=document.createElement("div");e.className="stkPop";e.style.setProperty("--c",c);e.innerHTML="<b>"+t+"</b><span>"+d+"</span>";OV.appendChild(e);setTimeout(function(){e.remove()},2200)}
var bufEl=null,bufK="";function bufHud(){var H=document.getElementById("hud"),R=N.R;if(!H||!R)return;if(!bufEl||!bufEl.isConnected){bufEl=document.createElement("div");bufEl.className="bufs";H.appendChild(bufEl);bufK=""}
 var L=(R.bfL||[]).filter(function(b){return b.T<1e8}),k=L.map(function(b){return b.id+Math.ceil(b.t)}).join("|");if(k===bufK)return;bufK=k;bufEl.innerHTML=L.map(function(b){return"<span style='--c:"+b.c+"'><i style='width:"+Math.round(b.t/b.T*100)+"%'></i>"+b.n+" <b>"+Math.ceil(b.t)+" s</b></span>"}).join("")}
var hudEl=null,hudV=-1;function hud(s){bufHud();var H=document.getElementById("hud");if(!H)return;if(!hudEl||!hudEl.isConnected){hudEl=document.createElement("div");hudEl.className="stk";H.appendChild(hudEl);hudV=-1}
 var v=s.st;if(v===hudV)return;hudV=v;if(v<10){hudEl.style.display="none";return}hudEl.style.display="";var nx=TIERS[s.tier]||null,pr=nx?Math.min(1,(v-(TIERS[s.tier-1]||0))/(nx-(TIERS[s.tier-1]||0))):1,col=["#e8e2ff","#3dff7a","#2cf5ff","#ffd23c","#ff8a1f","#ff4fd8"][s.tier];
 hudEl.style.setProperty("--c",col);hudEl.innerHTML="<span>RACHA</span><b>"+v+"</b><i style='width:"+Math.round(pr*100)+"%'></i>"}

/* ---------- dibujo (pixel nativo) ---------- */
function back(g,t){var R=N.R;if(!R||!R.cy)return;var s=R.cy,bl=Math.floor(t*8)%2;
 s.drops.forEach(function(d){var x=Math.round(d.x),y=Math.round(d.y);
  if(d.ph===0){var k=d.t/4.5,rr=Math.round(16-k*4);g.fillStyle=bl?"#2cf5ff":"#8ff0ff";for(var j=0;j<28;j++){if((j+Math.floor(t*10))%4===0)continue;var a=j/28*TAU;px(g,x+Math.cos(a)*rr,y+Math.sin(a)*rr*.55,1,1)}
   var n=Math.max(1,Math.ceil(4.5-d.t));if(typeof ST!=="undefined")ST.txt(g,String(n),x-2,y-3,"#ffffff");return}
  /* anillo de hackeo */var r2=20;g.fillStyle="rgba(44,245,255,.18)";for(var j2=0;j2<40;j2++){var a2=j2/40*TAU;px(g,x+Math.cos(a2)*r2,y+Math.sin(a2)*r2*.55,1,1)}
  var done=Math.floor(d.hk*40);g.fillStyle="#2cf5ff";for(var j3=0;j3<done;j3++){var a3=-Math.PI/2+j3/40*TAU;px(g,x+Math.cos(a3)*r2,y+Math.sin(a3)*r2*.55,2,1)}});
 s.ants.forEach(function(a){var x=Math.round(a.x),y=Math.round(a.y),r=22,used=a.used>0;g.fillStyle=used?"rgba(140,130,170,.3)":"rgba(255,79,216,.25)";for(var j=0;j<44;j++){if(!used&&(j+Math.floor(t*6))%3===0)continue;var an=j/44*TAU;px(g,x+Math.cos(an)*r,y+Math.sin(an)*r*.55,1,1)}
  if(!used&&a.hk>0){var dn=Math.floor(a.hk*44);g.fillStyle="#ff4fd8";for(var j4=0;j4<dn;j4++){var a4=-Math.PI/2+j4/44*TAU;px(g,x+Math.cos(a4)*r,y+Math.sin(a4)*r*.55,2,1)}}})}
function crate(g,x,y,t,hk){/* caja de suministros 14x11 */px(g,x-8,y-1,16,2,"rgba(0,0,0,.35)");px(g,x-7,y-11,14,10,"#120a20");px(g,x-6,y-10,12,8,"#2a2058");px(g,x-6,y-10,12,2,"#3d3080");px(g,x-6,y-6,12,1,"#2cf5ff");px(g,x-1,y-10,2,8,"#1a1440");
 var bl=Math.floor(t*(hk>0?10:3))%2;px(g,x+3,y-9,2,1,bl?"#ff3d4d":"#5a1a2a");if(typeof ST!=="undefined")ST.txt(g,"RF",x-5,y-5,"#8ff0ff")}
function tower(g,x,y,t,used,hk){var c=used?"#5a5070":"#8a80b0",lit=used?"#3a3050":(Math.floor(t*(hk>0?8:2))%2?"#ff3d4d":"#5a1a2a");px(g,x-6,y-1,12,2,"rgba(0,0,0,.35)");
 for(var k=0;k<26;k++){var w=Math.max(1,Math.round(6-k*.2));px(g,x-w,y-k,1,1,c);px(g,x+w,y-k,1,1,c);if(k%4===0)px(g,x-w,y-k,w*2+1,1,c);if(k%4===2){px(g,x-w+1,y-k,1,1,c);px(g,x+w-1,y-k,1,1,c)}}
 px(g,x,y-30,1,4,c);px(g,x-1,y-31,3,1,lit);if(!used){px(g,x-3,y-20,6,4,"#1b1230");px(g,x-2,y-19,4,2,Math.floor(t*3)%2?"#ff4fd8":"#b07aff")}
 if(!used&&(hk>0||Math.floor(t*2)%2)){g.fillStyle="rgba(255,79,216,.6)";var ph=(t*1.5)%1,rr=Math.round(4+ph*10);px(g,x-rr,y-30,1,1);px(g,x+rr,y-30,1,1);px(g,x-rr+1,y-32,1,1);px(g,x+rr-1,y-32,1,1)}}
function beam(g,x,y,t,k){var cy=N.R.cam?N.R.cam.y:y-200;g.save();g.globalCompositeOperation="lighter";g.globalAlpha=.25+.25*k;px(g,x-1,cy,3,y-cy,"#2cf5ff");g.globalAlpha=.12;px(g,x-4,cy,9,y-cy,"#2cf5ff");g.restore();g.globalAlpha=1;
 var fy=cy+(y-cy)*Math.min(1,k*k);crate(g,Math.round(x),Math.round(fy),t,0)}
function arrow(g,x,y,col,t){var R=N.R,cam=R.cam;if(!cam)return;var LW=N.LW,LH=N.LH,m=12;if(x>cam.x+m&&x<cam.x+LW-m&&y>cam.y+m&&y<cam.y+LH-m)return;
 var cx=cam.x+LW/2,cy=cam.y+LH/2,dx=x-cx,dy=y-cy,s=Math.min((LW/2-m)/Math.abs(dx||1e-3),(LH/2-m)/Math.abs(dy||1e-3)),ax=Math.round(cx+dx*s),ay=Math.round(cy+dy*s),a=Math.atan2(dy,dx),bl=Math.floor(t*4)%2;
 for(var k=0;k<5;k++){var w=5-k;for(var j=-w;j<=w;j++){var ox=Math.round(Math.cos(a)*k-Math.sin(a)*j*.6),oy=Math.round(Math.sin(a)*k+Math.cos(a)*j*.6);px(g,ax+ox,ay+oy,1,1,bl?col:"#ffffff")}}}
function top(g,t){var R=N.R;if(!R||!R.cy)return;var s=R.cy;
 s.drops.forEach(function(d){if(d.ph===0)beam(g,d.x,d.y,t,d.t/4.5);else crate(g,Math.round(d.x),Math.round(d.y),t,d.hk);arrow(g,d.x,d.y,"#2cf5ff",t)});
 s.ants.forEach(function(a){tower(g,Math.round(a.x),Math.round(a.y),t,a.used>0,a.hk);if(!a.used)arrow(g,a.x,a.y,"#ff4fd8",t)});
 if(R.frzT>0){var bl=Math.floor(t*6)%2;R.E.forEach(function(e){if(e.dead||!(e.stun>0)||!e.frz)return;px(g,e.x-1,e.y-(e.h||16)-4,3,1,bl?"#ff3d4d":"#ffffff")})}}
C.lights=function(hole){var R=N.R;if(!R||!R.cy)return;R.cy.drops.forEach(function(d){hole(d.x,d.y-6,d.ph?40:26,.7)});R.cy.ants.forEach(function(a){if(!a.used)hole(a.x,a.y-20,34,.6)})};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(!tp)back(g,t);if(oDA)oDA.apply(this,arguments);if(tp)top(g,t)};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(R&&N.scr==="game"&&!(R.stop>0))C.tick(dt)};
})(N);
