/* NEONIA · Firmas de héroe: una regla que cambia CÓMO juegas, no solo números
   (la queja nº4 del género es "todos los personajes se sienten iguales").
   · Turbo — Derrape: cambia de dirección de golpe y sueltas un anillo de fuego.
   · Brinco — Contragolpe: cada esquive suelta un pisotón que avienta a los bugs.
   · Lupe — ¡La chancla!: al que te pega le vuela una chancla que lo aturde.
   · Pixa — Escaneo: cada 9 s marca al bug más duro en pantalla; recibe +50 % de daño.
   · Xolo — Ofrenda: cada 35 bajas, las almas te curan. */
(function(N){"use strict";
var TAU=Math.PI*2;
var TXT={turbo:"Derrape: si cambias de dirección de golpe sueltas un anillo de fuego. Empieza con su arma en nivel 2.",
 brinco:"Esquiva 15 % de los golpes y cada esquive suelta un pisotón que avienta a los bugs. 20 % más rápido.",
 lupe:"¡La chancla!: al bug que te pega le vuela una chancla que lo aturde. Los corazones le curan el doble.",
 pixa:"Escaneo: cada 9 s marca al bug más duro en pantalla y recibe 50 % más daño. Recoge 60 % más lejos y +10 % de experiencia.",
 xolo:"Ofrenda: cada 35 bajas las almas lo curan 8. +1 revivida y 20 % más de vida."};
N.HEROES.forEach(function(h){if(TXT[h.id])h.pas=TXT[h.id]});
N.FIRMA=TXT;
function near(x,y,r,fn){var R=N.R;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.under||e.ally>0)continue;var dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d<r)fn(e,d||1,dx,dy)}}
function hit(e,v,kx,ky,col,tag){var R=N.R,cw=R.cw;R.cw=tag||cw;try{N.G.hitE(e,v,kx,ky,col)}finally{R.cw=cw}}
function wl(id){var P=N.R.P;for(var i=0;i<P.w.length;i++)if(P.w[i].id===id)return P.w[i];return null}
function F(){var R=N.R;if(!R.fm)R.fm={a:null,at:0,dcd:0,hp:R.P.hp,ch:[],ccd:0,sc:4,mk:null,k0:R.kills||0};return R.fm}
var busy=false;
var oFH=N.fusHit;N.fusHit=function(e,d){if(oFH)oFH.apply(this,arguments);var R=N.R;if(busy||!R||!R.P||R.P.id!=="pixa"||!R.fm||e!==R.fm.mk||e.dead)return;busy=true;try{e.hp-=d*.5}finally{busy=false}};
function tick(dt){var R=N.R,P=R.P,s=F(),G=N.G,id=P.id;
 s.dcd-=dt;s.ccd-=dt;
 /* Turbo: derrape */
 if(id==="turbo"){if(P.moving){var a=Math.atan2(P.my||0,P.mx||0);s.h=s.h||[];s.h.push([R.t,a]);while(s.h.length&&R.t-s.h[0][0]>.32)s.h.shift();var a0=s.h[0][1],df=Math.abs(((a-a0+Math.PI*3)%TAU)-Math.PI);
   if(df>1.9&&s.dcd<=0){s.dcd=1.1;s.h=[];var w=wl("nitro"),lv=w?w.lv:1,dmg=6*(1+.22*(lv-1))*(w&&w.ev?1.6:1);
    for(var k=0;k<8;k++){var aa=k/8*TAU;R.Z.push({k:"fire",wid:"nitro",x:P.x+Math.cos(aa)*18,y:P.y+Math.sin(aa)*12,r:8,t:0,d:1.1,dmg:dmg,tick:0,c:"#ff7a1f"})}
    near(P.x,P.y,30,function(e,d,dx,dy){hit(e,dmg*2,dx/d*120,dy/d*120,"#ff7a1f","nitro")});G.ring(P.x,P.y-4,26,"#ff7a1f",.25);G.burst(P.x,P.y-6,"#ffb02e",10);SFX.play("swing",{gap:.1,pitch:.8});R.TX&&R.TX.push({x:P.x,y:P.y-30,v:"¡DERRAPE!",t:.6,c:"#ffb02e"})}}else s.h=[]}
 /* Brinco: contragolpe al esquivar */
 if(id==="brinco"&&R.TX)for(var i=R.TX.length-1;i>=0&&i>R.TX.length-6;i--){var q=R.TX[i];if(q.v==="ESQUIVE!"&&!q._b){q._b=1;G.ring(P.x,P.y-2,34,"#3dff7a",.25);G.shake(2);SFX.play("golpe",{gap:.1});near(P.x,P.y,38,function(e,d,dx,dy){e.stun=Math.max(e.stun||0,e.boss||e.mini?.1:.6);hit(e,18,dx/d*160,dy/d*160,"#3dff7a","yoyo")})}}
 /* Lupe: chancla */
 if(id==="lupe"){if(P.hp<s.hp-.5&&s.ccd<=0){var best=null,bd=130;near(P.x,P.y,130,function(e,d){if(d<bd){bd=d;best=e}});if(best){s.ccd=.9;s.ch.push({x:P.x,y:P.y-14,e:best,t:0});SFX.play("swing",{gap:.05})}}
  for(var j=s.ch.length-1;j>=0;j--){var c=s.ch[j];c.t+=dt;var e=c.e,tx=e.x,ty=e.y-(e.h||14)*.5,dx=tx-c.x,dy=ty-c.y,l=Math.hypot(dx,dy);if(e.dead||c.t>1){s.ch.splice(j,1);continue}var sp=340*dt;if(l<=sp+2){s.ch.splice(j,1);e.stun=Math.max(e.stun||0,e.boss||e.mini?.2:1.3);hit(e,40,dx/l*90,dy/l*90,"#ff8fc0","chancla");G.burst(tx,ty,"#ff8fc0",8);R.TX&&R.TX.push({x:tx,y:ty-12,v:"¡ZAS!",t:.6,c:"#ff8fc0"});SFX.play("golpe",{gap:.05,pitch:1.2})}else{c.x+=dx/l*sp;c.y+=dy/l*sp}}}
 /* Pixa: escaneo */
 if(id==="pixa"){s.sc-=dt;if(s.mk&&(s.mk.dead||R.t>s.mkT))s.mk=null;if(s.sc<=0){s.sc=9;var c2=R.cam,bt=null,bh=0;R.E.forEach(function(e){if(e.dead||e.under||e.ally>0)return;if(c2&&(e.x<c2.x||e.x>c2.x+N.LW||e.y<c2.y||e.y>c2.y+N.LH))return;var v=(e.boss?1e6:0)+(e.mini?1e5:0)+(e.elite?1e4:0)+(e.max||0);if(v>bh){bh=v;bt=e}});if(bt){s.mk=bt;s.mkT=R.t+6;SFX.play("prog",{gap:.2});R.TX&&R.TX.push({x:bt.x,y:bt.y-(bt.h||14)-8,v:"ESCANEADO",t:.8,c:"#2cf5ff"})}}}
 /* Xolo: ofrenda */
 if(id==="xolo"){var kk=(R.kills||0)-s.k0;if(kk>=35){s.k0=R.kills;P.hp=Math.min(P.max,P.hp+8);G.burst(P.x,P.y-16,"#8ff0ff",12);R.TX&&R.TX.push({x:P.x,y:P.y-30,v:"+8 ofrenda",t:.8,c:"#8ff0ff"});SFX.play("curar",{gap:.2})}}
 s.hp=P.hp}
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(R&&R.P&&N.scr==="game"&&!R.paused&&!R.choosing&&!R.won&&!R.over&&!(R.stop>0))tick(dt)};
/* dibujo: chanclas y retícula de escaneo (pixel nativo) */
function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);var R=N.R;if(!tp||!R||!R.fm)return;var s=R.fm;
 s.ch.forEach(function(c){var f=Math.floor(c.t*20)%4,x=Math.round(c.x),y=Math.round(c.y);if(f%2===0){px(g,x-3,y-1,7,3,"#1b1230");px(g,x-2,y,5,1,"#ff8fc0");px(g,x+1,y-1,1,1,"#c0408a")}else{px(g,x-1,y-3,3,7,"#1b1230");px(g,x,y-2,1,5,"#ff8fc0");px(g,x-1,y+1,1,1,"#c0408a")}});
 var e=s.mk;if(e&&!e.dead){var hh=(e.h||16),x0=Math.round(e.x),y0=Math.round(e.y-hh*.5),r=Math.round(Math.max(10,(e.r||8)+6)+Math.sin(t*8)*1.5),c=Math.floor(t*6)%2?"#2cf5ff":"#e8fdff";
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){var cx=x0+q[0]*r,cy=y0+q[1]*r;px(g,cx-(q[0]>0?3:0),cy,4,1,c);px(g,cx,cy-(q[1]>0?3:0),1,4,c)});px(g,x0,y0-r-4,1,2,c)}};
})(N);
