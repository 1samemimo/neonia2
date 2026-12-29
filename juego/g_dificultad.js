/* NEONIA · DIFICULTAD (28 dic 2026). «Siento que aún no avanza, mejora la IA, siento que es muy fácil.»
   Medido con el robot antes del cambio: sin una sola mejora ganaba 16 de 18 partidas en las primeras zonas.
   Lo que se tomó de los mejores del género: vida y daño suben cada minuto, la cantidad manda, hay picos y valles, y lo que cambia la pelea
   es cómo atacan, no solo cuánto aguantan. Reglas:
   · Curva: vida, daño y velocidad suben cada minuto (antes el daño casi no subía y la velocidad nada).
   · Tus mejoras permanentes ayudan, pero el barrio también se pone al parejo una parte.
   · Hora pico: cuatro oleadas por noche con su valle después, para respirar y recoger.
   · Zarpazo: los bugs de cerca ya no solo empujan; se agachan, avisan en blanco y saltan. Solo unos cuantos a la vez.
   · Dos jugadas nuevas de la horda: Muralla (tanques al frente, tiradores atrás) y Mira láser (tres tiradores te apuntan). */
(function(N){"use strict";
var DF=N.DIF={on:1,n:{z:0,p:0,m:0,l:0}},TAU=Math.PI*2,mn=Math.min,mx=Math.max;
function R_(){return N.R}function G(){return N.G}
function min(){return R_().t/60}
/* ---------- curva ---------- */
function pot(R){if(R._pot)return R._pot;var u=N.S.up||{},t=N.S.tal,k=0;if(R.clasif)return R._pot={d:1,h:1};if(R.tk)for(var q in R.tk)if(typeof R.tk[q]==="number")k++;return R._pot={d:Math.pow((1+.05*(u.dmg||0))*(1+.04*(u.xp||0))*(1+.03*(u.spd||0))*(1+.012*k),1.42),h:Math.pow((1+.1*(u.hp||0))*(1+.22*(u.revive||0))*(1+.03*(u.spd||0))*(1+.012*k),1.08)}}
function zon(R,a,b){var z=R.si||0;return z>14?1:a+(b-a)*mn(1,z/13)}
DF.hp=function(m){var R=R_();return zon(R,.8,1.0)*(R.nov||1)*(1.06+m*.13+m*m*.0125)*pot(R).d};
DF.dmg=function(){var R=R_(),m=min();return zon(R,.74,.92)*(R.nov?R.nov*.9:1)*(.72+.28*mn(1,mx(0,m-1)/4.5))*(1+m*.05+mx(0,m-5)*.03)*pot(R).h*(1+mn(14,R.si||0)*.012)};
DF.vel=function(){var R=R_();if(R._velT===R.t)return R._vel;R._velT=R.t;return R._vel=1+mn(.14,mx(0,min()-2)*.016)};
DF.prisa=function(){return mx(.55,1-min()*.045)};
/* ---------- hora pico y valle ---------- */
var PI=[[205,20],[305,24],[405,27],[510,30]];
DF.fase=function(){var R=R_();if(!R||R.boss||R.ll||R.arena||R.tut||R.sinBugs||R.ctr)return 0;for(var i=0;i<PI.length;i++){var a=R.t-PI[i][0];if(a>=0&&a<PI[i][1])return 1;if(a>=PI[i][1]&&a<PI[i][1]+13)return -1}return 0};
DF.oleada=function(){var f=DF.fase(),R=R_();if(R.mini&&!R.mini.dead)return 1;if(R.ll)return .74;return f===1?1.16+min()*.04:f===-1?.45:1};
/* ---------- zarpazo ---------- */
var CER={chase:1,swarm:1,rata:1,split:1},vivos=0,vT=-1;
DF.zarpa=function(e,d,ux,uy,dt,sp){if(!DF.on||!CER[e.beh]||e.stampede)return 0;var R=R_();if(vT!==R.t){vT=R.t;DF.act=vivos;vivos=0}
 if(e._zd>0){vivos++;e._zd-=dt;e.x+=e._zx*dt;e.y+=e._zy*dt;if(e._zd<=0){e._zc=2.4+Math.random()*2.2;e._zr=.32}return 1}
 if(e._zt>0){vivos++;e._zt-=dt;if(e.slow>0||e.stun>0){e._zt=0;e._zc=1.2;return 0}e.x-=e._zx*.05*dt;e.y-=e._zy*.05*dt;if(e._zt<=0){e._zd=.21;DF.n.z++;var P=R.P,a=Math.atan2(P.y-e.y,P.x-e.x),v=mn(255,185+min()*7);/* corrige poquito al soltar: si te moviste, falla */var b=Math.atan2(e._zy,e._zx),da=((a-b+Math.PI*5)%TAU)-Math.PI;b+=mx(-.35,mn(.35,da));e._zx=Math.cos(b)*v;e._zy=Math.sin(b)*v}return 1}
 if(e._zr>0){e._zr-=dt;return 1}
 e._zc=(e._zc==null?1+Math.random()*2:e._zc)-dt;
 if(e._zc<=0&&d>30&&d<72&&R.t>110&&!e.sq&&!(e.ally>0)&&!(e.slow>0)&&(DF.act||0)<Math.floor(min()/2)+Math.round((R.rk.ai||.5)*1.3)){vivos++;DF.act=(DF.act||0)+1;e._zt=mx(.28,.44-min()*.014);e._zx=ux*100;e._zy=uy*100;return 1}
 return 0};
var AN=N.ANIM;if(AN&&AN.e){var oE=AN.e;AN.e=function(e,t){var o=oE.apply(this,arguments);if(o&&e&&!e.boss&&!e.mini){if(e._zt>0){o.sy=(o.sy||1)*.76;o.sx=(o.sx||1)*1.2}else if(e._zd>0){o.sy=(o.sy||1)*1.14;o.sx=(o.sx||1)*.92}else if(e._zr>0)o.sy=(o.sy||1)*.88}return o}}
/* ---------- jugadas nuevas ---------- */
var SQ=N.SQUAD;
if(SQ&&SQ.mas){
 SQ.mas("muralla",["¡Muralla!","Los de atrás disparan: rodéala"],function(){if(N.R.t<210)return 0;var R=N.R,P=R.P,h=SQ.heading(),n=mn(7,4+Math.floor(min()/2)),cx=P.x+Math.cos(h)*170,cy=P.y+Math.sin(h)*125,px=-Math.sin(h),py=Math.cos(h),i,p;
  for(i=0;i<n;i++){p=SQ.fix(cx+px*(i-(n-1)/2)*22,cy+py*(i-(n-1)/2)*18);R.sq.pend.push({t:.9,T:.9,x:p[0],y:p[1],ty:"tanque",role:"directo",mk:"arrow",ax:-Math.cos(h),ay:-Math.sin(h)})}
  for(i=0;i<mx(2,n-3);i++){p=SQ.fix(cx+Math.cos(h)*34+px*(i-(n-4)/2)*34,cy+Math.sin(h)*26+py*(i-(n-4)/2)*26);R.sq.pend.push({t:1.1,T:1.1,x:p[0],y:p[1],ty:"escupin",mk:"pin"})}DF.n.m++;return 1},["circulos","corredor","zigzag","equilibrado"]);
 SQ.mas("mira",["¡Te apuntan!","La línea roja avisa: quítate antes del disparo"],function(){if(N.R.t<270)return 0;var R=N.R,P=R.P,n=2+Math.floor(min()/3),a0=Math.random()*TAU;R._mir=[];for(var i=0;i<n;i++){var a=a0+i/n*TAU,p=SQ.fix(P.x+Math.cos(a)*mn(180,N.LW*.4),P.y+Math.sin(a)*mn(150,N.LH*.3));R._mir.push({x:p[0],y:p[1],t:-.5-i*.5,n:3,a:0,hp:1})}DF.n.l++;return 1},["campista","corredor","peleador","equilibrado"])}
/* tirador: aparece, te sigue con la línea, la clava medio segundo y dispara tres veces */
function miras(R,dt){var L=R._mir;if(!L)return;for(var i=L.length-1;i>=0;i--){var m=L[i],P=R.P;m.t+=dt;if(R.boss||R.won){L.splice(i,1);continue}if(!m.e){if(m.t<0)continue;m.e=G().spawn(R.S.base.indexOf("escupin")>=0?"escupin":R.S.base[0],m.x,m.y,{force:1});if(!m.e){L.splice(i,1);continue}m.e.mod=null;m.e.spd*=.15;m.e.beh="mira";m.e.hp*=2;m.e.max*=2;m.t=0}
  if(m.e.dead||m.n<=0){if(!m.e.dead)m.e.beh="chase",m.e.spd/=.15;L.splice(i,1);continue}
  if(m.t<1.05){var q=N.AI?N.AI.predict(.25):[P.x,P.y];m.a=Math.atan2(q[1]-12-(m.e.y-8),q[0]-m.e.x)}else if(m.t>=1.55){m.t=-.35;m.n--;N.BOSS.bul(m.e.x,m.e.y-8,m.a,300,{c:"#ff3d4d",r:3,dmg:9,life:1.6});SFX.play("disparo",{gap:.06})}}}
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments),R=N.R;if(!R||R.paused||R.choosing||R.over||R.mirror)return r;try{miras(R,dt);var f=DF.fase();if(f!==R._fa){if(f===1){DF.n.p++;N.banner("¡Hora pico!","Aguanta la oleada: luego hay un respiro");SFX.play("aviso");if(G().shake)G().shake(2)}else if(f===-1&&R._fa===1&&R.P&&!R.P.down){G().drop("heart",R.P.x+(Math.random()-.5)*90,R.P.y+(Math.random()-.5)*60);for(var i=0;i<4;i++)G().drop("gem",R.P.x+(Math.random()-.5)*120,R.P.y+(Math.random()-.5)*90,5)}R._fa=f}}catch(x){if(!DF.err){DF.err=String(x&&x.stack||x);console.warn("dificultad",x)}}return r};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){if(oDA)oDA.apply(this,arguments);var R=N.R,L=R&&R._mir;if(!top||!L)return;L.forEach(function(m){if(!m.e||m.e.dead||m.t<0)return;var k=m.t/1.05,fijo=m.t>=1.05,x=m.e.x,y=m.e.y-8,c=Math.cos(m.a),s=Math.sin(m.a),i;g.fillStyle=fijo?(Math.floor(t*24)%2?"#ffffff":"#ff3d4d"):"#ff3d4d";for(i=10;i<330;i+=fijo?3:7)g.fillRect(Math.round(x+c*i),Math.round(y+s*i),fijo?2:2,fijo?2:1)})};
/* ---------- el mismo castigo no se ensaña ----------
   Los retos de los jefes (la marea, el vals, el escaneo…) y las trampas del lugar pegan completo las primeras dos veces.
   Si te vuelve a pasar lo mismo enseguida, es que todavía no lo entiendes: la tercera duele menos y de ahí en adelante solo raspa.
   Las balas y los golpes de los bugs no entran aquí. */
if(N.G&&N.G.hurt){var oHu=N.G.hurt;N.G.hurt=function(d,src){var R=N.R;if(R&&R.P&&typeof src==="string"&&!(R.P.inv>0)&&!R.won&&!R.over){var Q=R._mis||(R._mis={}),q=Q[src];if(!q||R.t-q.t>7)q=Q[src]={n:0,t:0};q.n++;q.t=R.t;if(q.n>2)d*=q.n===3?.6:.35}return oHu.call(this,d,src)}}
})(N);
