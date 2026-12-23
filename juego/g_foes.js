/* NEONIA · Enemigos con más cerebro y avisos claros (variantes que aparecen conforme avanza la partida).
   · Francotirador (escupines): se detiene, apunta con una mira láser roja 1.1 s y dispara un tiro rápido por esa línea.
   · Saltador (bititos y veloces): se agacha, marca con una sombra dónde va a caer y salta encima de ti.
   · Escudo (tanques): traen un escudo azul que absorbe daño hasta romperse; mejor rodéalos o concentra fuego.
   Ninguno pega sin avisar antes. */
(function(N){"use strict";
var TAU=Math.PI*2;function rnd(a,b){return a+Math.random()*(b-a)}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function K(){var R=N.R;return(R&&R.rk&&R.rk.ai)||.5}
/* asignar variantes al aparecer (se revisa cada medio segundo) */
function tag(R){if(R.boss&&R.arena)return;var t=R.t;R.E.forEach(function(e){if(e._fx)return;e._fx=1;if(e.boss||e.mini||e.elite||e.sq)return;var r=Math.random(),k=.4+.6*K();
 if(e.beh==="shooter"&&t>150&&r<.35*k){e.snp={cd:rnd(1.5,3),aim:0}}
 else if((e.t==="bitito"||e.t==="veloz")&&t>200&&r<.12*k){e.lpv={cd:rnd(2,4),st:0}}
 else if(e.beh==="tank"&&t>240&&r<.5*k){e.shd=e.shdM=Math.round(e.max*.8)}})}
var st0=N.AI.steer;N.AI.steer=function(e,dt,ux,uy,d){var R=N.R,P=R.P,G=N.G;
 if(e.snp){var s=e.snp;if(s.aim>0){s.aim-=dt;s.ax=P.x;s.ay=P.y-10;if(s.aim<=0){var a=Math.atan2(s.ay-(e.y-8),s.ax-e.x);N.BOSS.bul(e.x,e.y-8,a,230,{c:"#ff3d4d",r:2,dmg:e.dmg*1.2,life:2});SFX.play("disparo",{gap:.08});s.cd=rnd(2.6,4)/Math.max(.6,K()*1.4)}return[0,0]}
  s.cd-=dt;if(s.cd<=0&&d<170&&d>60){s.aim=1.1;SFX.play("aviso",{gap:.4,pitch:1.6});return[0,0]}}
 if(e.lpv){var l=e.lpv;if(l.st===1){l.t-=dt;if(l.t<=0){l.st=2;l.t=.45;l.sx=e.x;l.sy=e.y}return[0,0]}
  if(l.st===2){l.t-=dt;var q=1-l.t/.45;e.x=l.sx+(l.tx-l.sx)*q;e.y=l.sy+(l.ty-l.sy)*q;e.lpH=Math.sin(q*Math.PI)*18;if(l.t<=0){l.st=0;e.lpH=0;l.cd=rnd(2.5,4.5);G.burst(e.x,e.y,"#8a7a9a",6);if(Math.hypot(P.x-e.x,P.y-e.y)<12&&!(P.inv>0))G.hurt(e.dmg,"un salto")}return[0,0]}
  l.cd-=dt;if(l.cd<=0&&d<110&&d>35){var pr=N.AI.predict?N.AI.predict(.5):[P.x,P.y];l.st=1;l.t=.6;l.tx=pr[0];l.ty=pr[1];return[0,0]}}
 return st0.apply(this,arguments)};
/* escudo: absorbe daño hasta romperse */
N.foeShield=function(e,v){if(!(e.shd>0))return v;var ab=Math.min(e.shd,v*.65);e.shd-=ab;if(e.shd<=0){e.shd=0;N.G.burst(e.x,e.y-(e.h||16)*.5,"#2cf5ff",14);SFX.play("critico",{gap:.1,pitch:.7})}return v-ab};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||R.paused||R.choosing||N.scr!=="game")return;R.fxT=(R.fxT||0)-dt;if(R.fxT<=0){R.fxT=.5;tag(R)}};
function draw(g,t){var R=N.R;if(!R)return;var bl=Math.floor(t*12)%2;R.E.forEach(function(e){if(e.dead)return;
 if(e.snp&&e.snp.aim>0){var s=e.snp,x0=e.x,y0=e.y-8,a=Math.atan2(s.ay-y0,s.ax-x0),L=Math.hypot(s.ax-x0,s.ay-y0)+40;g.save();g.globalAlpha=.35+.5*(1-s.aim/1.1);for(var k=8;k<L;k+=bl?3:4)px(g,x0+Math.cos(a)*k,y0+Math.sin(a)*k,1,1,"#ff3d4d");g.restore();g.globalAlpha=1;px(g,s.ax-3,s.ay,7,1,"#ff3d4d");px(g,s.ax,s.ay-3,1,7,"#ff3d4d")}
 if(e.lpv&&e.lpv.st>=1){var l=e.lpv,k2=l.st===1?1-l.t/.6:1;g.fillStyle=bl?"rgba(255,61,77,.6)":"rgba(255,138,138,.45)";var r=Math.round(6+k2*4);for(var j=0;j<16;j++){var an=j/16*TAU;px(g,l.tx+Math.cos(an)*r,l.ty+Math.sin(an)*r*.55,1,1)}if(l.st===1){px(g,e.x-4,e.y,9,1,"rgba(0,0,0,.4)")}}
 if(e.shd>0){var w=(e.r||8)+4,fx=R.P.x>e.x?1:-1,yy=Math.round(e.y-(e.h||16)*.5);g.save();g.globalCompositeOperation="lighter";g.fillStyle="rgba(44,245,255,"+(.35+.35*(e.shd/e.shdM))+")";for(var i=-w;i<=w;i++){var cx=Math.round(e.x+fx*(w*.7+Math.cos(i/w*1.4)*3));px(g,cx,yy+i*.7,2,1)}g.restore()}})}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);if(tp)draw(g,t)};
})(N);
