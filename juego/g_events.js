/* NEONIA · Eventos aleatorios nuevos (se suman a Apagón, Hora feliz, Estampida y Meteoritos). Ahora hay ~6 eventos por partida.
   · Sismo: tiembla y caen escombros en círculos marcados (dañan a todos).
   · Cohetones: la fiesta del barrio: fuegos artificiales que les caen a los bugs.
   · Tormenta eléctrica: lluvia y rayos con aviso; dañan a todos.
   · El elotero: un carrito cruza soltando elotes (vida) y chips.
   · Serenata: el mariachi te acompaña: armas 30 % más rápidas, pero la música atrae más bugs.
   · Eclipse: todo se tiñe de rojo; los bugs se aceleran y sus gemas valen doble.
   · Piñata gigante: rómpela antes de que se escape y suelta un montón de premios.
   Cada evento avisa con cartel y sonido; nada pega sin marca previa. */
(function(N){"use strict";
var TAU=Math.PI*2,X={};N.EVX=X;
function rnd(a,b){return a+Math.random()*(b-a)}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function onScr(e){var R=N.R,c=R.cam;return c&&e.x>c.x-10&&e.x<c.x+N.LW+10&&e.y>c.y-10&&e.y<c.y+N.LH+20}
var BASE=["apagon","hora","estampida","meteoros"],NEW=["sismo","cohetes","tormenta","elotero","serenata","eclipse","pinata"];
var INDOOR={nube:1,nucleo:1,laboratorio:1,metro:1,planta:1};
X.pick=function(R){var id=R.S&&(R.S.map||R.S.id),L=BASE.concat(NEW).filter(function(k){if(k===R.evLast)return false;if(INDOOR[id]&&(k==="elotero"||k==="tormenta"||k==="cohetes"))return false;return true});
 /* los nuevos salen un poco más para que se noten */var W=L.map(function(k){return NEW.indexOf(k)>=0?1.3:1}),tot=W.reduce(function(a,b){return a+b},0),r=Math.random()*tot;for(var i=0;i<L.length;i++){r-=W[i];if(r<=0){R.evLast=L[i];return L[i]}}R.evLast=L[0];return L[0]};
function near(d0,d1){var R=N.R,P=R.P,m=R.map,a=Math.random()*TAU,d=rnd(d0,d1),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.75;if(m){x=Math.max(20,Math.min(m.W-20,x));y=Math.max(20,Math.min(m.H-20,y))}return[x,y]}

X.sismo={t:10,start:function(R){N.banner("¡Sismo!","Caen escombros: fíjate en las marcas");R.E.forEach(function(e){if(!e.dead&&!e.boss&&onScr(e))e.stun=Math.max(e.stun||0,.6)});R.evC=0},
 tick:function(R,dt){if(Math.random()<dt*3)N.G.shake(1.2);R.evC-=dt;if(R.evC<=0){R.evC=.42;var p=Math.random()<.35?[R.P.x+rnd(-12,12),R.P.y+rnd(-8,8)]:near(20,120);N.G.tele({k:"circle",x:p[0],y:p[1],r:14,d:1,fn:function(z){N.G.boom(z.x,z.y,15,9,true);N.G.burst(z.x,z.y,"#8a7a6a",10)}})}}};
var FW=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff8a1f","#ffffff"];
X.cohetes={t:12,start:function(R){N.banner("¡Cohetones!","La fiesta del barrio les cae encima a los bugs");R.evC=0;R.rk2=[]},
 tick:function(R,dt){R.evC-=dt;if(R.evC<=0){R.evC=.32;var tg=R.E.filter(function(e){return!e.dead&&!e.boss&&onScr(e)}),e=tg[Math.floor(Math.random()*tg.length)],p=e?[e.x,e.y]:near(40,120),c=FW[Math.floor(Math.random()*FW.length)];
   R.rk2.push({x:p[0]+rnd(-30,30),y:(R.cam?R.cam.y+N.LH+10:p[1]+120),tx:p[0],ty:p[1],t:0,T:.6,c:c})}
  for(var i=R.rk2.length-1;i>=0;i--){var k=R.rk2[i];k.t+=dt;if(k.t>=k.T){R.rk2.splice(i,1);for(var j=0;j<3;j++)N.G.burst(k.tx,k.ty-6,FW[(FW.indexOf(k.c)+j)%FW.length],8);SFX.play("explosion",{gap:.12,var:.2});N.G.shake(1);
    R.E.forEach(function(e){if(!e.dead&&Math.hypot(e.x-k.tx,e.y-k.ty)<24)N.G.hitE(e,18+R.t*.03,(e.x-k.tx)*4,(e.y-k.ty)*4,k.c)})}}},
 draw:function(R,g,t){(R.rk2||[]).forEach(function(k){var q=k.t/k.T,x=k.x+(k.tx-k.x)*q,y=k.y+(k.ty-k.y)*q-Math.sin(q*Math.PI)*30;px(g,x,y,1,2,"#ffffff");g.globalAlpha=.6;px(g,x,y+2,1,3,k.c);g.globalAlpha=1})},
 end:function(R){R.rk2=[]}};
X.tormenta={t:14,start:function(R){N.banner("¡Tormenta eléctrica!","Los rayos no distinguen: aléjate de las marcas");R.evC=1},
 tick:function(R,dt){R.evC-=dt;if(R.evC<=0){R.evC=.5;var p=Math.random()<.3?[R.P.x,R.P.y]:near(10,130);N.G.tele({k:"circle",x:p[0],y:p[1],r:18,d:.85,fn:function(z){R.FX.push({bolt:1,x1:z.x+rnd(-10,10),y1:(R.cam?R.cam.y:z.y-200),x2:z.x,y2:z.y,t:.18,T:.18,c:"#e8f6ff"});R.flash=Math.max(R.flash||0,.06);N.G.boom(z.x,z.y,20,14,true);N.G.burst(z.x,z.y,"#8ff0ff",12)}})}},
 draw:function(R,g,t){var c=R.cam;if(!c)return;g.fillStyle="rgba(170,200,255,.35)";for(var i=0;i<70;i++){var x=((i*53.7+t*60)%(N.LW+40))+c.x-20,y=((i*91.3+t*260)%(N.LH+20))+c.y-10;px(g,x,y,1,3);px(g,x-1,y+3,1,2)}}};
X.elotero={t:12,start:function(R){N.banner("¡El elotero!","Persíguelo: va soltando elotes y chips");var c=R.cam,dir=Math.random()<.5?1:-1;R.cart={x:c?(dir>0?c.x-20:c.x+N.LW+20):R.P.x-140*dir,y:R.P.y+rnd(-30,30),dir:dir,dt:0};SFX.play("silbato",{gap:.5})},
 tick:function(R,dt){var k=R.cart;if(!k)return;k.x+=k.dir*58*dt;k.dt-=dt;var m=R.map;if(m&&m.free&&!m.free(k.x,k.y)){k.y+=(R.P.y>k.y?1:-1)*40*dt}
  if(k.dt<=0){k.dt=.75;if(Math.random()<.35)N.G.drop("heart",k.x,k.y+4);else{N.G.drop("chip",k.x,k.y+4,1);N.G.drop("chip",k.x+3,k.y+6,1)}}},
 draw:function(R,g,t){var k=R.cart;if(!k)return;var x=Math.round(k.x),y=Math.round(k.y),b=Math.floor(t*8)%2,f=k.dir;
  px(g,x-9,y-1,18,2,"rgba(0,0,0,.35)");px(g,x-8,y-10,16,8,"#120a20");px(g,x-7,y-9,14,6,"#e8e2d0");px(g,x-7,y-9,14,1,"#ffffff");px(g,x-5,y-7,10,2,"#ffd23c");px(g,x-4,y-6,1,1,"#c8901c");px(g,x,y-6,1,1,"#c8901c");px(g,x+3,y-6,1,1,"#c8901c");
  px(g,x-6,y-2,3,3,"#2a2240");px(g,x+3,y-2,3,3,"#2a2240");px(g,x-5,y-1+b,1,1,"#8a80b0");px(g,x+4,y-b,1,1,"#8a80b0");
  px(g,x-1,y-20,1,10,"#6a6a80");px(g,x-9,y-22,18,2,"#ff3d4d");px(g,x-7,y-23,14,1,"#ff8a8a");px(g,x-9,y-20,2,1,"#ff3d4d");px(g,x+7,y-20,2,1,"#ff3d4d");
  g.fillStyle="rgba(230,230,255,.6)";var s=(t*1.2)%1;px(g,x-3,y-12-s*8,1,1);px(g,x+2,y-14-((s+.5)%1)*8,1,1);
  /* elotero */px(g,x-f*12-1,y-13,4,4,"#c8743a");px(g,x-f*12-2,y-15,6,2,"#ffd23c");px(g,x-f*12-1,y-9,4,6,"#3a7bff");px(g,x-f*12-1,y-3,1,3+b,"#2a2240");px(g,x-f*12+2,y-3,1,3+(1-b),"#2a2240")},
 end:function(R){R.cart=null}};
X.serenata={t:15,start:function(R){N.banner("¡Serenata!","El mariachi te acompaña: armas 30 % más rápidas, pero vienen más bugs");if(N.CITY)N.CITY.buff("serenata",{n:"Serenata",c:"#ffd23c",t:15,m:{cd:.7}});R.evC=1},
 tick:function(R,dt){R.evC-=dt;if(R.evC<=0){R.evC=1.1;var L=N.G.pool?N.G.pool():["bitito"];for(var i=0;i<3;i++){var p=N.G.around(Math.max(N.LW,N.LH)*.62);N.G.spawn(L[Math.floor(Math.random()*L.length)],p[0],p[1])}}
  if(Math.random()<dt*5)R.FX.push({x:R.P.x+rnd(-14,14),y:R.P.y-26,vx:rnd(-6,6),vy:-22,t:1,T:1,c:Math.random()<.5?"#ffd23c":"#ff4fd8",g:0,sz:1,note:1})},
 draw:function(R,g,t){(R.FX||[]).forEach(function(f){if(!f.note)return;var x=Math.round(f.x),y=Math.round(f.y);g.globalAlpha=Math.min(1,f.t*2);px(g,x,y-4,1,4,f.c);px(g,x-2,y-1,2,2,f.c);px(g,x+1,y-4,2,1,f.c);g.globalAlpha=1})}};
X.eclipse={t:15,start:function(R){N.banner("¡Eclipse!","Los bugs se aceleran, pero sus gemas valen doble")},
 tick:function(R,dt){R.E.forEach(function(e){if(!e.dead&&!e.boss&&!e._ecl){e._ecl=e.spd;e.spd*=1.3}});R.G.forEach(function(q){if(q.k==="gem"&&!q._ecl){q._ecl=1;q.v*=2}})},
 end:function(R){R.E.forEach(function(e){if(e._ecl){e.spd=e._ecl;e._ecl=0}})},
 drawTop:function(R,g,t){var c=R.cam;if(!c)return;g.save();g.globalCompositeOperation="multiply";g.fillStyle="rgb(255,70,96)";g.globalAlpha=.55;g.fillRect(c.x,c.y,N.LW,N.LH);g.globalCompositeOperation="source-over";g.globalAlpha=1;var gr=g.createRadialGradient(c.x+N.LW/2,c.y+N.LH/2,N.LH*.3,c.x+N.LW/2,c.y+N.LH/2,N.LW*.7);gr.addColorStop(0,"rgba(40,0,10,0)");gr.addColorStop(1,"rgba(40,0,10,.55)");g.fillStyle=gr;g.fillRect(c.x,c.y,N.LW,N.LH);g.restore();g.globalAlpha=1}};
X.pinata={t:16,start:function(R){var p=near(80,120),e=N.G.spawn("pinatin",p[0],p[1],{force:1});if(!e){R.ev.t=0;return}e.hp=e.max=Math.round(120+R.t*1.1);e.ver=5;e.giant=1;e.r=(e.r||8)+6;e.h=Math.round((e.h||16)*2);e.spd=(e.spd||40)*.8;e.mod=null;R.pin=e;N.banner("¡Piñata gigante!","Rómpela antes de que se escape")},
 tick:function(R,dt){var e=R.pin;if(!e)return;if(e.dead){R.pin=null;var G=N.G;G.drop("chest",e.x,e.y);for(var j=0;j<18;j++)G.drop("chip",e.x+rnd(-24,24),e.y+rnd(-18,18),2);for(var k=0;k<10;k++)G.drop("gem",e.x+rnd(-20,20),e.y+rnd(-16,16),5);FW.forEach(function(c){G.burst(e.x,e.y-12,c,8)});G.shake(4);N.banner("¡Piñata rota!","Recoge los premios");R.ev.t=Math.min(R.ev.t,.1)}},
 end:function(R){var e=R.pin;if(e&&!e.dead){e.dead=1;N.G.burst(e.x,e.y-10,"#ffd23c",16);N.banner("La piñata se escapó","Para la próxima, pégale más rápido")}R.pin=null},
 draw:function(R,g,t){var e=R.pin;if(!e||e.dead)return;var w=24,x=Math.round(e.x-w/2),y=Math.round(e.y-(e.h||32)-8);px(g,x-1,y-1,w+2,4,"#120a20");px(g,x,y,Math.max(0,Math.round(w*e.hp/e.max)),2,"#ffd23c");px(g,x,y+2,w,0,"#000")}};
/* piñata gigante: se dibuja nativa al doble (sin estirar píxeles) */
var PC={},oEF=N.enF;N.enF=function(id,f,st,mod,ver){if(ver!==5||typeof EN==="undefined"||!EN.frameX)return oEF.apply(this,arguments);var k=id+"|"+f+"|"+(st||"");return PC[k]||(PC[k]=EN.frameX(id,f,st,2))};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);var R=N.R;if(!R||!R.ev)return;var E=X[R.ev.k];if(!E)return;if(!tp&&E.drawBack)E.drawBack(R,g,t);if(tp&&E.draw)E.draw(R,g,t);if(tp&&E.drawTop)E.drawTop(R,g,t)};
})(N);
