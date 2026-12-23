/* NEONIA · secretos: cadenas de desbloqueo de Pomeo, Papitas, Badbuncio y MiaWhikini, Club de Poesía,
   Easter eggs con guiños a trucos clásicos de videojuegos y logros complejos. */
(function(N){"use strict";
var SE={},TAU=Math.PI*2;N.SEC=SE;
function S(){var s=N.S.sec;if(!s){s=N.S.sec={}}var d={churu:0,gato:0,papas:{},code:"",codeOK:0,mural:0,potras:0,bbStep:0,bbReady:0,bbWin:0,tv:0,croq:0,caja:0,miaReady:0,miaWin:0,poema:0,dia:0,konami:0,rosebud:0,dist:0,huevos:{}};for(var k in d)if(s[k]===undefined)s[k]=d[k];if(!s.code){var a=["A","B","I","D"],c="";for(var i=0;i<6;i++)c+=a[Math.floor(Math.random()*4)];s.code=c}return s}
SE.S=S;
function G(){return N.G}function R_(){return N.R}
function rnd(a,b){return a+Math.random()*(b-a)}
function toast(t,d){N.toast(t,d);SFX.play("logro")}
function nPapas(){var p=S().papas,n=0;for(var k in p)if(p[k])n++;return n}
SE.nPapas=nPapas;
/* ---------- arranque de cada partida ---------- */
SE.run=function(R){var s=S(),id=R.S.id,mp=R.map;R.sx={letreros:0,vagones:0,popups:0,kills:0,firstKill:null,nitroK:0,hackK:0,trenK:0,zap:0,zapHit:0,styles:{},hearts:0,tvT:0,gatoT:-1,cajaT:-1,pas:0,dmgPh3:0,bossT:0,poT:0};
 /* pickups escondidos */
 if(R.S.w!==3&&Math.random()<.3&&s.churu<3)R.sx.churuAt=rnd(90,330);
 if(s.tv&&s.croq<9){R.sx.croqAt=[rnd(60,200),rnd(200,380),rnd(380,560)]}
 if(s.mural>=3&&s.potras<3&&R.S.w!==3&&Math.random()<.65)R.sx.potraAt=rnd(120,420);
 if(s.croq>=9&&!s.caja&&R.S.w!==3)R.sx.cajaAt=rnd(300,420);
 if(id==="tianguis"&&!s.papas.tianguis)R.sx.goldPin=rnd(180,300)};
/* ---------- cada cuadro ---------- */
SE.tick=function(dt){var R=R_();if(!R||!R.sx||R.over||R.won)return;var s=S(),sx=R.sx,P=R.P,mp=R.map,id=R.S.id,g=G();
 if(P.moving)s.dist+=Math.hypot(P.mx,P.my)*70*dt;
 if(sx.churuAt&&R.t>=sx.churuAt){sx.churuAt=0;var q=g.around(160);g.drop("churu",q[0],q[1]);N.banner("Algo huele rico…","Por ahí cayó un churu")}
 if(sx.croqAt)sx.croqAt.forEach(function(t,i){if(t&&R.t>=t){sx.croqAt[i]=0;var q=g.around(150);g.drop("croqueta",q[0],q[1])}});
 if(sx.potraAt&&R.t>=sx.potraAt){sx.potraAt=0;var v=1+Math.floor(Math.random()*3),q2=g.around(170),e=g.spawn("potra"+v,q2[0],q2[1]);if(e){e.potra=1;N.banner("¡Una Potra!","Viene de parte de alguien… ✌")}}
 if(sx.goldPin&&R.t>=sx.goldPin){sx.goldPin=0;var q3=g.around(170),gp=g.spawn("pinatin",q3[0],q3[1],{gold:1});if(gp){gp.goldPapa=1;gp.hp=gp.max=gp.max*3;N.banner("¡Piñatín dorado!","Rómpelo antes de que escape")}}
 if(sx.cajaAt&&R.t>=sx.cajaAt){sx.cajaAt=0;var q4=g.around(110);sx.caja={x:q4[0],y:q4[1]};N.banner("Una caja con ?","La curiosidad mató al gato…")}
 if(sx.caja&&!sx.cajaOn&&Math.hypot(P.x-sx.caja.x,P.y-sx.caja.y)<14){sx.cajaOn=1;sx.cajaT=30;P.hp=1;N.banner("…pero el gato murió sabiendo","Sobrevive 30 s con 1 de vida");SFX.play("aviso")}
 if(sx.cajaOn&&sx.cajaT>0){sx.cajaT-=dt;if(sx.cajaT<=0){sx.cajaOn=0;sx.caja=null;s.caja=1;N.save();toast("¡Sobreviviste a la curiosidad!","Paso 3 del secreto de MiaWhikini: gana con Pomeo o Papitas")}}
 /* tele "EN VIVO" del tianguis */
 if(id==="tianguis"&&!s.tv&&mp&&mp.secret.tv){var tvp=mp.secret.tv;if(Math.hypot(P.x-tvp.x,P.y-tvp.y)<40){sx.tvT+=dt;if(sx.tvT>=10){s.tv=1;N.save();toast("📺 Estabas viendo el stream","Alguien saludó a su chat… busca croquetas")}}else sx.tvT=Math.max(0,sx.tvT-dt*.5)}
 /* gato dormido en el tinaco (azoteas) */
 if(id==="azoteas"&&s.churu>=3&&!s.gato&&mp&&mp.secret.gato&&R.t>=240){var gp2=mp.secret.gato;sx.gatoVis=1;if(sx.gatoT<0&&Math.hypot(P.x-gp2.x,P.y-gp2.y)<26){sx.gatoT=30;N.banner("¡Miau!","Le diste 3 churus. Cuídalo 30 s sin que te peguen");SFX.play("miau")}if(sx.gatoT>0){sx.gatoT-=dt;if(sx.gatoT<=0){s.gato=1;N.S.owned.pomeo=1;N.save();N.unlock("pomeo");SE.popup("pomeo")}}}
 /* nube móvil de La Nube */
 if(id==="nube"&&s.codeOK&&!N.S.owned.papitas&&R.t>=480&&!sx.hearts&&mp&&mp.secret.nubeMovil){var nm=mp.secret.nubeMovil,cx=nm.x+Math.sin(R.t*.6)*120;sx.nubeX=cx;sx.nubeY=nm.y;if(Math.abs(P.x-cx)<28&&Math.abs(P.y-nm.y)<14){sx.onCloud=(sx.onCloud||0)+dt;if(sx.onCloud>=5){N.S.owned.papitas=1;N.save();N.unlock("papitas");SE.popup("papitas")}}else sx.onCloud=0}
 /* mural de Badbuncio: medir cercanía */
 if(sx.styles&&R.pm)sx.styles[R.pm.style]=1;
 if(R.boss){sx.bossT+=dt;if(R.boss.ph===3)sx.inPh3=1}};
/* ---------- golpes, bajas, recolección ---------- */
SE.kill=function(e){var R=R_();if(!R||!R.sx)return;var s=S(),sx=R.sx,id=R.S.id,g=G();sx.kills++;if(sx.firstKill==null)sx.firstKill=R.t;
 if(R.P.nitro>0)sx.nitroK++;if(e.hackedBy)sx.hackK++;if(e.trainHit)sx.trenK++;
 if(sx.nitroK>=40)N.unlock("arrollador");if(sx.hackK>=25)N.unlock("hacker");if(sx.trenK>=40)N.unlock("tren40");
 if(id==="barrio"&&e.t==="letrero"&&!s.papas.barrio){sx.letreros++;if(sx.letreros===5){g.drop("papa",e.x,e.y);N.banner("¡Papa dorada!","Los letreros escondían algo")}}
 if(id==="metro"&&e.t==="vagon"&&!s.papas.metro){sx.vagones++;if(sx.vagones===3){g.drop("papa",e.x,e.y);N.banner("¡Papa dorada!","Entre vagones se cayó algo")}}
 if(id==="nube"&&e.t==="popup"&&!s.papas.nube){sx.popups++;if(sx.popups===10){g.drop("papa",e.x,e.y);N.banner("¡Papa dorada!","Diez ventanas cerradas")}}
 if(e.goldPapa)g.drop("papa",e.x,e.y);
 if(e.potra){s.potras++;N.save();toast("Potra vencida "+Math.min(3,s.potras)+"/3",s.potras>=3?"Ahora gana en Difícil o más para el reto final":"Badbuncio te está mirando…");for(var i=0;i<10;i++)g.drop("chip",e.x+rnd(-14,14),e.y+rnd(-10,10),2)}};
SE.collect=function(gm){var R=R_(),s=S(),P=R.P;
 if(gm.k==="churu"){s.churu=Math.min(3,s.churu+1);N.save();toast("Churu "+s.churu+"/3",s.churu>=3?"Un gato duerme en un tinaco de las Azoteas…":"Sigue buscando churus en las zonas");SFX.play("miau");return true}
 if(gm.k==="croqueta"){s.croq=Math.min(9,s.croq+1);N.save();toast("Croqueta "+s.croq+"/9",s.croq>=9?"Ahora busca una caja con ?":"Para el mishi más curioso");SFX.play("miau");return true}
 if(gm.k==="papa"){var id=R.S.id;s.papas[id]=1;N.save();var n=nPapas();toast("🍟 Papa dorada "+n+"/5",n>=5?"Glitchy dejó un mensaje en La Nube…":"Cada zona del Mundo 1 esconde una");return true}
 return false};
SE.heart=function(){var R=R_();if(R&&R.sx)R.sx.hearts++};
SE.hurt=function(d){var R=R_();if(!R||!R.sx)return;var sx=R.sx;if(sx.gatoT>0){sx.gatoT=-2;N.banner("¡El gato se asustó!","Inténtalo en otra partida");var mp=R.map}if(R.ev&&R.ev.k==="apagon")sx.apHit=1;if(R.boss&&R.boss.ph===3)sx.dmgPh3++;if(sx.zapOn)sx.zapHit=1};
SE.ev=function(k){var R=R_();if(!R||!R.sx)return;var s=S(),sx=R.sx;if(k==="apagonStart")sx.apHit=0;if(k==="apagonEnd"&&R.S.id==="azoteas"&&!s.papas.azoteas&&!sx.apHit){G().drop("papa",R.P.x+20,R.P.y);N.banner("¡Papa dorada!","Sobreviviste al apagón sin un rasguño")}
 if(k==="zap"){sx.zap++;sx.zapOn=1;sx.zapHit=0}if(k==="zapEnd"){sx.zapOn=0;if(!sx.zapHit)sx.zapOK=(sx.zapOK||0)+1;if(sx.zapOK>=4)N.unlock("electricista")}};
SE.special=function(){var R=R_();if(!R||!R.sx)return;var s=S(),mp=R.map,P=R.P;if(R.S.id==="barrio"&&mp&&mp.secret.mural&&s.mural<3){var m=mp.secret.mural;if(Math.hypot(P.x-m.x,P.y-m.y)<70){s.mural++;N.save();toast("El mural brilla ("+s.mural+"/3)",s.mural>=3?"Unas Potras empiezan a aparecer en las zonas…":"Alguien firmó con ✌")}}};
SE.passive=function(){var R=R_();if(R&&R.sx)R.sx.pas++};
/* ---------- al ganar una zona ---------- */
SE.win=function(){var R=R_();if(!R||!R.sx)return;var s=S(),sx=R.sx,P=R.P;
 if(sx.firstKill==null||sx.firstKill>=90)N.unlock("pacifista");
 if(!sx.pas)N.unlock("minimalista");
 if(sx.bossT>0&&sx.bossT<60)N.unlock("velocista");
 if(sx.inPh3&&!sx.dmgPh3)N.unlock("ileso3");
 if(Object.keys(sx.styles).length>=4)N.unlock("impredecible");
 if(R.S.w===2&&!Object.keys(N.S.up).some(function(k){return N.S.up[k]>0}))N.unlock("sintaller");
 if(R.S.w===2&&R.risk>=3)N.unlock("antisaul2");
 if(s.potras>=3&&R.risk>=1&&!s.bbReady){s.bbReady=1;N.save();setTimeout(function(){toast("✌ Mensaje en el mural","«Te reto. — B.» Ya puedes enfrentar a Badbuncio en Secretos")},2600)}
 if(s.caja&&(P.id==="pomeo"||P.id==="papitas")&&!s.miaReady){s.miaReady=1;N.save();setTimeout(function(){toast("📺 ¡Te están viendo en vivo!","MiaWhikini te espera en Secretos")},2600)}
 if(R.S.id==="badbuncio"){s.bbWin=1;N.unlock("badbuncio")}if(R.S.id==="mia"){s.miaWin=1;N.unlock("miawhikini")}
 if(N.HEROES.every(function(h){return N.S.owned[h.id]}))N.unlock("coleccion");if(s.dist>=100000)N.unlock("maraton");N.save()};
/* ---------- arenas de los jefes secretos: cada fase cambia de escenario ---------- */
SE.phase=function(e){var R=R_(),mp=R.map;if(!mp||!mp.zones||!e.boss)return;var z=mp.zones[Math.min(e.ph-1,mp.zones.length-1)];if(!z)return;var W=document.getElementById("wipe");if(W){W.className="in";setTimeout(function(){W.className="out";setTimeout(function(){W.className=""},420)},380)}
 setTimeout(function(){if(!N.R||N.R!==R)return;R.P.x=z.x;R.P.y=z.y+60;e.x=z.x;e.y=z.y-40;R.cam.x=R.P.x-N.LW/2;R.cam.y=R.P.y-N.LH/2;R.E.forEach(function(q){if(!q.boss)q.dead=1});R.EB=[];R.HZ=(R.HZ||[]).filter(function(h){return h.k==="laser"});N.banner(z.n,z.d)},380);if(e.bid==="badbuncio"&&e.ph===3)e.bot=1};
/* ---------- dibujar cosas secretas en el mundo ---------- */
SE.draw=function(g,t,L){var R=R_();if(!R||!R.sx)return;var sx=R.sx,mp=R.map,s=S();
 if(sx.gatoVis&&mp.secret.gato&&!s.gato){var gp=mp.secret.gato,cat=ST.SP.cat;if(cat){g.drawImage(cat,Math.round(gp.x-8),Math.round(gp.y-40));if(sx.gatoT<0&&Math.floor(t*2)%2)ST.txt(g,"Z",Math.round(gp.x+6),Math.round(gp.y-48-((t*6)%6)),"#c8c0ff");L.push([gp.x,gp.y-34,20,"#ffd9a0",.3])}
  if(sx.gatoT>0){var P=R.P,cx=P.x-14,cy=P.y-2;g.drawImage(cat,Math.round(cx-8),Math.round(cy-10));ST.txt(g,Math.ceil(sx.gatoT)+"S",Math.round(P.x-4),Math.round(P.y-50),"#ffd9a0")}}
 if(sx.caja&&N.REC){N.REC.pinta(g,"caja",sx.caja.x,sx.caja.y,t);L.push([sx.caja.x,sx.caja.y-7,20,"#ffb84a",.14])}else if(sx.caja){var c=sx.caja;g.fillStyle="#1b1230";g.fillRect(Math.round(c.x-7),Math.round(c.y-14),14,14);g.fillStyle="#ffd23c";g.fillRect(Math.round(c.x-6),Math.round(c.y-13),12,12);ST.txt(g,"?",Math.round(c.x-1),Math.round(c.y-10),"#1b1230");L.push([c.x,c.y-7,24,"#ffd23c",.4])}
 if(sx.cajaOn)ST.txt(g,Math.ceil(sx.cajaT)+"S",Math.round(R.P.x-4),Math.round(R.P.y-52),"#ff4fd8");
 if(sx.nubeX!=null&&R.S.id==="nube"){var cl=ST.SP.cloud;if(cl){g.drawImage(cl,Math.round(sx.nubeX-32),Math.round(sx.nubeY-16));L.push([sx.nubeX,sx.nubeY-6,40,"#eae6ff",.25]);if(sx.onCloud>0)ST.txt(g,Math.ceil(5-sx.onCloud)+"",Math.round(sx.nubeX-1),Math.round(sx.nubeY-26),"#ffd23c")}}
 if(R.S.id==="nube"&&nPapas()>=5&&!s.codeOK&&mp.secret.glitch){var gm=mp.secret.glitch,code=s.code.split("").map(function(c){return{A:"ARR",B:"ABA",I:"IZ",D:"DER"}[c]}).join(" ");if(Math.floor(t*3)%5){ST.txt(g,"GLITCHY: "+code,Math.round(gm.x-60),Math.round(gm.y),"#3dff7a");ST.txt(g,"ESCRIBELO EN HEROES",Math.round(gm.x-38),Math.round(gm.y+8),"#ff4fd8")}L.push([gm.x,gm.y,60,"#3dff7a",.2])}};
SE.drawPick=function(g,q,y){var x=Math.round(q.x);y=Math.round(y);
 if(q.k==="churu"){g.fillStyle="#1b1230";g.fillRect(x-2,y-9,5,10);g.fillStyle="#ff8a3d";g.fillRect(x-1,y-8,3,8);g.fillStyle="#fff4d0";g.fillRect(x-1,y-8,3,2);return true}
 if(q.k==="croqueta"){g.fillStyle="#1b1230";g.fillRect(x-3,y-5,7,6);g.fillStyle="#a0603a";g.fillRect(x-2,y-4,5,4);g.fillStyle="#d8a06a";g.fillRect(x-2,y-4,2,1);return true}
 if(q.k==="papa"){g.fillStyle="#1b1230";g.fillRect(x-3,y-11,7,12);g.fillStyle="#ffd23c";for(var i=0;i<3;i++)g.fillRect(x-2+i*2,y-10+(i%2),1,7);g.fillStyle="#ff3d4d";g.fillRect(x-3,y-4,7,5);g.fillStyle="#fff7b0";g.fillRect(x-2,y-10,1,1);return true}
 return false};
/* ---------- popup con la foto (Pomeo o la imagen de Papitas) ---------- */
SE.popup=function(id){var R=R_();if(R)R.paused=true;SFX.duck(true);SFX.play("victoria");var ov=document.getElementById("ov"),d=document.createElement("div");d.className="secretpop";
 var img=id==="pomeo"?SE.IMG_POMEO:SE.IMG_PAPITAS;d.innerHTML="<div class='sp-card'><div class='sp-t'>¡Personaje secreto!</div>"+(img?"<img src='data:image/jpeg;base64,"+img+"' alt=''>":"")+"<div class='sp-n'>"+(id==="pomeo"?"Pomeo":"Papitas")+" se une a NEONIA</div><div class='sp-d'>"+(id==="pomeo"?"El gato de la azotea ya es parte del equipo.":"El gatito de la nube trae papas para todos.")+"</div><button class='nav big prim'>¡Sí!</button></div>";
 ov.appendChild(d);d.querySelector("button").onclick=function(){d.remove();if(N.R){N.R.paused=false}SFX.duck(false);SFX.play("confirmar")};d.querySelector("button").focus()};
/* ---------- Easter eggs con guiños a trucos clásicos ---------- */
var keys=[],KON=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"],typed="",lastSpc=0;
SE.key=function(k,e){var s=S();keys.push([k,performance.now()]);if(keys.length>12)keys.shift();
 /* 1 · código Konami: modo 1987 (filtro de tele vieja) */
 var seq=keys.slice(-10).map(function(q){return q[0]});if(seq.join()===KON.join()){keys=[];N.S.opts.retro=!N.S.opts.retro;N.save();if(!s.huevos.konami){s.huevos.konami=1;N.unlock("konami")}N.toast(N.S.opts.retro?"🕹️ Modo 1987 activado":"Modo 1987 apagado","Arriba, arriba, abajo, abajo…");SFX.play("logro");return true}
 /* 2 · truco de constructor: escribir ROSEBUD en el menú */
 if(k.length===1&&/[a-z]/.test(k)){typed=(typed+k).slice(-7);if(typed==="rosebud"&&N.scr!=="game"){typed="";if(!s.rosebud){s.rosebud=1;N.S.chips+=1000;N.S.earned+=1000;N.save();N.unlock("rosebud");N.toast("🏠 Rosebud","Truco de constructor: +1,000 chips (solo una vez)")}else N.toast("Rosebud","El truco ya se usó… pero se agradece la nostalgia");SFX.play("cofre");return true}}
 /* 3 · combo de pelea: abajo, abajo+adelante, adelante + especial */
 if(N.scr==="game"&&(k===" "||k==="shift"||k==="e")){var now=performance.now(),last=keys.slice(-5,-1).map(function(q){return q[0]}).join();var R=R_();
  if(R&&(/arrowdown,arrowright,arrowright$|arrowdown,arrowright$|s,d$|arrowdown,arrowdown,arrowright$/.test(last))&&now-keys[keys.length-2][1]<450&&R.P.spc<=0){SE.hadou();return true}
  /* 4 · barrel roll: especial dos veces muy rápido */
  if(now-lastSpc<300&&R&&!(R.P.roll>0)&&(R.P.rollCd||0)<=0){R.P.roll=.5;R.P.rollCd=6;R.P.inv=Math.max(R.P.inv,.5);if(!s.huevos.roll){s.huevos.roll=1;N.unlock("barrelroll");N.banner("¡Haz un barrel roll!","Giro de piloto: medio segundo intocable")}SFX.play("woosh");lastSpc=0;return false}lastSpc=now}
 return false};
SE.tap=function(){var now=performance.now(),R=R_();if(now-lastSpc<300&&R&&!(R.P.roll>0)&&(R.P.rollCd||0)<=0){R.P.roll=.5;R.P.rollCd=6;R.P.inv=Math.max(R.P.inv,.5);var s=S();if(!s.huevos.roll){s.huevos.roll=1;N.unlock("barrelroll");N.banner("¡Haz un barrel roll!","Giro de piloto: medio segundo intocable")}SFX.play("woosh");lastSpc=0;return}lastSpc=now};
SE.hadou=function(){var R=R_(),P=R.P,s=S();P.spc=P.spcCD;P.an="spc";P.anT=.7;var a=Math.atan2(P.my,P.mx);R.B.push({k:"lin",x:P.x,y:P.y-14,vx:Math.cos(a)*170,vy:Math.sin(a)*170,dmg:70,t:0,life:2.2,pierce:99,spr:"onda",hit:[]});SFX.play("explosion");N.banner("¡Ha-dou-bug!","Combo de pelea: tu especial se volvió una onda de energía");if(!s.huevos.hadou){s.huevos.hadou=1;N.unlock("hadou")}};
/* ---------- Club de Poesía (homenaje original; aparece tras 3 secretos) ---------- */
var WORDS=[["ESTRELLA","nova"],["BRILLO","nova"],["CORRER","nova"],["NEON","nova"],["CHANCLA","lupe"],["CAFECITO","lupe"],["ABRAZO","lupe"],["ABUELA","lupe"],["SIESTA","pomeo"],["AZOTEA","pomeo"],["CHURU","pomeo"],["MIAU","pomeo"],["LUNA","pomeo"],["CALLE","nova"],["TEJIDO","lupe"],["SOL","nova"],["RONRONEO","pomeo"],["ALTAR","lupe"]];
SE.secrets=function(){var s=S(),n=0;if(N.S.owned.pomeo)n++;if(N.S.owned.papitas)n++;if(s.bbWin)n++;if(s.miaWin)n++;if(s.konami)n++;return n};
SE.club=function(root,h,btn,back){var s=S(),dia=s.dia+1,glitch=dia>=3&&!s.huevos.glitch,w=h("div","clubS");root.appendChild(w);w.appendChild(h("h1",null,glitch?"Cl̷ub de P̸oesía":"Club de Poesía <small>día "+Math.min(dia,3)+"</small>"));
 w.appendChild(h("p","sub",glitch?"…":"Elige 6 palabras. Cada integrante del club tiene sus favoritas."));var grid=h("div","words");w.appendChild(grid);var pts={nova:0,lupe:0,pomeo:0},pick=[],pool=WORDS.slice().sort(function(){return Math.random()-.5}).slice(0,12);
 var mem=h("div","club-m");["nova","lupe","pomeo"].forEach(function(id){var c=document.createElement("canvas");c.width=c.height=72;c.className="hc";c.dataset.id=id;c.dataset.an="idle";if(glitch&&id==="lupe")c.dataset.lock=1;mem.appendChild(c)});w.appendChild(mem);
 pool.forEach(function(wd){var b=btn(glitch&&Math.random()<.4?["ERROR","SOLO TU","AYUDA"][Math.floor(Math.random()*3)]:wd[0],"word",function(){if(pick.length>=6||b.disabled)return;b.disabled=true;b.classList.add("on");pick.push(wd);pts[wd[1]]++;var cv=mem.querySelector("[data-id='"+wd[1]+"']");if(cv){cv.classList.remove("hop");void cv.offsetWidth;cv.classList.add("hop")}SFX.play("chip");if(pick.length===6)done()});grid.appendChild(b)});
 function done(){var best=Object.keys(pts).sort(function(a,b){return pts[b]-pts[a]})[0],names={nova:"Nova",lupe:"Doña Lupe",pomeo:"Pomeo"};
  if(glitch){grid.innerHTML="";var al=h("div","glitchbox","<b>AVISO</b><span>NEONIA.CHR ELIMINADO</span>");w.appendChild(al);SFX.play("derrota");document.body.classList.add("glitch");setTimeout(function(){document.body.classList.remove("glitch");al.remove();w.appendChild(h("p","sub","Glitchy: «Tranquilo, lo restauré. Aquí nadie se borra.» 💚"));s.huevos.glitch=1;s.dia=3;N.save();N.unlock("solotu");N.unlock("poesia")},2600);return}
  s.dia=Math.min(3,dia);N.save();N.unlock("poesia");grid.innerHTML="";var poem=pick.map(function(q){return q[0].toLowerCase()});w.appendChild(h("div","poem","<p>"+poem.slice(0,3).join(", ")+"…</p><p>"+poem.slice(3).join(", ")+".</p><em>A "+names[best]+" le encantó tu poema.</em>"));if(!s.poema){s.poema=1;N.save();N.toast("✍️ Nueva mejora: Poema","Aparecerá al subir de nivel: +6 % de daño y velocidad")}}
 w.appendChild(back("menu"))};
})(N);
