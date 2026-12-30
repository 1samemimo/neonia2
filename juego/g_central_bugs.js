/* NEONIA · LOS DE LA CENTRAL: Huacalito, Costalón, Cebollina, Romana y Gritón (dibujo horneado en work/bichos2/central.js)
   Las conductas corren en quien hospeda la partida; lo que se ve y lo que le pasa a tu héroe se saca del estado del bug, así todos lo viven igual. */
(function(N){"use strict";
var C=N&&N.CENTRAL;if(!C||!window.EN)return;var E=EN.E,AE=N.AE,G=N.G,M=N.MAP,MA=Math,fl=MA.floor,rd=MA.round,sn=MA.sin,cs=MA.cos,ab=MA.abs,mn=MA.min,mx=MA.max,TAU=MA.PI*2,K="#07050e",MOV=[0,0],Q=C.B={P:null};
function va(x,y){MOV[0]=x;MOV[1]=y;return MOV}function rnd(a,b){return a+MA.random()*(b-a)}function snd(n,o){try{SFX.play(n,o)}catch(x){}}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
/* el dibujo de reserva solo se ve si la hoja horneada no cargó: una silueta con ojos del color del bug */
function alta(id,n,m,w,h,c,est,d){N.EST[id]=est;var D=E[id]={n:n,beh:d,tipo:"La Central",w:w,h:h,pal:{c:c},txs:{c:"x"},draw:function(s,f,st){var y=h-8-ab(sn(f/6*TAU))*2;s.ell(w/2,y-h*.28,w*.34,h*.34,"c",3,{ink:"c"});s.rect(rd(w/2)-5,rd(y-h*.36),4,5,"#fffffe",null,{fx:1,nocast:1,nol:1});s.rect(rd(w/2)+2,rd(y-h*.36),4,5,"#fffffe",null,{fx:1,nocast:1,nol:1});s.rect(rd(w/2)-3,rd(y-h*.34),2,3,K,null,{fx:1,nocast:1,nol:1});s.rect(rd(w/2)+4,rd(y-h*.34),2,3,K,null,{fx:1,nocast:1,nol:1})}};if(AE&&AE.fq){D.ae=1;if(AE.fam)AE.fam[id]=m}}
alta("huacalito","Huacalito","maq",40,46,"#d89a56",[11,46,6,9,1,"vhua"],"Un huacal con patas que nunca suelta su fruta. Si se juntan se suben uno encima de otro, hasta tres, y se dejan caer sobre ti como torre. Tumba al de abajo y los de arriba se marean.");
alta("costalon","Costalón","puf",46,50,"#cfa872",[40,26,9,14,3,"vcos"],"Costal de frijol con carácter de luchador retirado. Se enrosca, rueda derechito y riega granos: el que los pisa, se resbala. Los bugs también.");
alta("cebollina","Cebollina","puf",36,46,"#cf5aa8",[20,34,6,9,2,"vceb"],"Llora por todo y te hace llorar. Cuando agarra aire, aléjate: su grito te empaña las orillas de la vista un ratito.");
alta("romana","Romana","maq",46,48,"#eab43c",[22,32,7,9,2,"vrom"],"Balanza muy digna: si te pesa, cada gema que juntes hace más pesado el siguiente golpe. Corre en círculo una vuelta completa y se le pierde la cuenta.");
alta("griton","Gritón","maq",38,52,"#e04a38",[24,34,6,9,3,"vgri"],"¡Bara, bara! Su cabeza es un megáfono y su grito mete prisa a todos los de su círculo. Cállalo primero.");
C.BASE=["huacalito","costalon","cebollina","romana","griton"];
/* ================= CONDUCTAS (solo quien hospeda) ================= */
var B={};
function suelto(e){return e.t==="huacalito"&&!e.dead&&!e.elite&&!e._hb&&!(e.stun>0)&&!e.st}
function piso(e){var n=0,q=e;while(q._hs&&!q._hs.dead&&n<4){q=q._hs;n++}return n}
function cumbre(e){var q=e,n=0;while(q._hs&&!q._hs.dead&&n++<4)q=q._hs;return q}
function suelta(e,s){if(e._hb){if(e._hb._hs===e)e._hb._hs=null;e._hb=null}if(s){e.stun=mx(e.stun||0,s);e._mar=s}}
B.vhua=function(e,dt,ux,uy,d){var R=N.R,i,q;e.vj=(e.vj==null?rnd(.2,1.2):e.vj)-dt;
 if(e._hb){/* va cargado */if(e._hb.dead){suelta(e,1.6);snd("golpe",{gap:.1,pitch:1.3});return va(0,0)}return va(0,0)}
 if(e.st==="ata"){if(e.vj<=0){e.st="";var a=MA.atan2(R.P.y-e.y,R.P.x-e.x),T=[],n=0;q=e._hs;while(q&&n<3){T.push(q);q=q._hs;n++}T.forEach(function(o,k){suelta(o,0);o._cae={x0:o.x,y0:o.y,x1:e.x+cs(a)*(34+k*32),y1:e.y+sn(a)*(26+k*24),t:0,h:12-k*4};});e._hs=null;e.vj=2.4;e.stun=.5}return va(0,0)}
 if(e._hs){if(e.vj<=0&&d<92&&piso(e)>=1){e.st="ata";e.vj=.75;snd("trinquete",{gap:.2,pitch:.8});return va(0,0)}return va(ux*.82,uy*.82)}
 if(e.vj<=0&&suelto(e)){e.vj=.35;for(i=0;i<R.E.length;i++){q=R.E[i];if(q===e||!suelto(q)||q._cae)continue;var b=q,k=piso(b);if(b._hb||k>1)continue;var dx=q.x-e.x,dy=q.y-e.y;if(dx*dx+dy*dy<1500){var c=cumbre(b);if(c===e)continue;c._hs=e;e._hb=c;snd("saltar",{gap:.15,pitch:1.4});break}}}
 return null};
B.vcos=function(e,dt,ux,uy,d){var R=N.R;e.vj=(e.vj==null?rnd(1,2.4):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=1.15;snd("woosh",{gap:.15,pitch:.6})}return va(0,0)}
 if(e.st==="go"){if(e.vj<=0||R.map.box&&R.map.box(e.x+e.vx0*14,e.y+e.vy0*12,6,4)){e.st="";e.stun=mx(e.stun||0,.8);e.vj=rnd(3.4,5);G.burst(e.x,e.y-6,"#cfa872",8);snd("golpe",{gap:.12,pitch:.7});return va(0,0)}return va(e.vx0*7,e.vy0*7)}
 if(e.vj<=0&&d<210&&d>40){e.st="tele";e.vj=.85;var q=N.AI&&R.pm?N.AI.predict(.5):[R.P.x,R.P.y],a=MA.atan2(q[1]-e.y,q[0]-e.x);e.vx0=cs(a);e.vy0=sn(a);snd("trinquete",{gap:.2,pitch:.55});return va(0,0)}return null};
B.vceb=function(e,dt,ux,uy,d){e.vj=(e.vj==null?rnd(1.6,3.4):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=.5}return va(0,0)}if(e.st==="go"){if(e.vj<=0){e.st="";e.vj=rnd(6,8.5)}return va(0,0)}
 if(e.vj<=0&&d<112){e.st="tele";e.vj=.75;snd("ui",{gap:.3,pitch:1.8});return va(0,0)}var w=sn(N.R.t*2+e.tt*3)*.6;return d<62?va(-ux*.5-uy*w,-uy*.5+ux*w):null};
B.vrom=function(e,dt,ux,uy,d){e.vj=(e.vj==null?rnd(1.4,3):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=.45}return va(0,0)}if(e.st==="go"){if(e.vj<=0){e.st="";e.vj=rnd(5,7)}return va(0,0)}
 if(e.vj<=0&&d<136){e.st="tele";e.vj=.8;snd("trinquete",{gap:.25,pitch:1.6});return va(0,0)}return d<84?va(-uy*.8,ux*.8):null};
B.vgri=function(e,dt,ux,uy,d){var R=N.R,i,q;e.vj=(e.vj==null?rnd(1,2.6):e.vj)-dt;if(e.st==="tele"){if(e.vj<=0){e.st="go";e.vj=.5}return va(0,0)}if(e.st==="go"){if(e.vj<=0){e.st="";e.vj=rnd(3.6,4.8)}return va(0,0)}
 if(e.vj<=0&&d<230){for(i=0,q=0;i<R.E.length;i++){var o=R.E[i];if(o!==e&&!o.dead&&!o.boss&&ab(o.x-e.x)<96&&ab(o.y-e.y)<72)q++}if(q>2){e.st="tele";e.vj=.6;return va(0,0)}e.vj=.6}return d<112?va(-ux*.7,-uy*.7):null};
var oS=N.AI.steer;N.AI.steer=function(e,dt,ux,uy,d){var f=B[e.beh];if(!f)return oS.apply(this,arguments);if(e.fear>0||e.ally>0){if(e._hb)suelta(e,0);return null}return f(e,dt,ux,uy,d)||oS.apply(this,arguments)};
/* ================= LO QUE PASA EN TODAS LAS PANTALLAS ================= */
var GR=Q.GR=[],ON=[],GN=0;function limpia(R){Q.R=R;GR.length=ON.length=0;GN=0;Q.em=0;Q.pe=null}
/* te pesan: cada gema suma; una vuelta completa corriendo en círculo te la quita */
function pesa(P,R){if(Q.pe){Q.pe.t=9;return}Q.pe={t:9,n:2,a:null,g:0,xp:R.xpTot||0,s:0};snd("golpe",{gap:.2,pitch:1.5});R.TX.push({x:P.x,y:P.y-50,v:"TE PESARON!",t:1.5,c:"#ffe07c"});if(!Q.vP){Q.vP=1;N.banner("¡Te pesaron!","Cada gema hace más fuerte el siguiente golpe. Corre en círculo para quitártela")}}
function tick(R,dt){var P=R.P,i,j,e,o;if(Q.R!==R)limpia(R);
 for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead||!B[e.beh])continue;var nu=e._stq!==e.st;if(nu)e._stq=e.st;var dx=P.x-e.x,dy=P.y-e.y,d=MA.hypot(dx,dy);
  if(e.t==="costalon"&&e.st==="go"){e._gt=(e._gt||0)-dt;if(e._gt<=0){e._gt=.13;o=GR[GN%40]={x:e.x,y:e.y+2,t:0,d:7,s:GN};GN++}}
  if(e.t==="cebollina"&&e.st==="go"&&nu){ON.push({x:e.x,y:e.y-14,t:0,r:112,c:"#8fe8ff"});snd("alarma",{gap:.3,pitch:1.5});if(d<112&&!P.down&&!(P.inv>0)){Q.em=2;if(!(Q.lla>R.t)){Q.lla=R.t+1.6;G.hurt(e.dmg*.36,"el llanto de la Cebollina")};R.TX.push({x:P.x,y:P.y-46,v:"SNIF!",t:.9,c:"#8fe8ff"})}}
  if(e.t==="romana"&&e.st==="go"&&nu&&d<150&&!P.down&&!(P.inv>0)){Q.ra={x:e.x,y:e.y-26,t:.35};pesa(P,R)}
  if(e.t==="griton"&&e.st==="go"&&nu){ON.push({x:e.x,y:e.y-26,t:0,r:100,c:"#ffcb35"});snd("bocina",{gap:.3,pitch:1.4});R.TX.push({x:e.x,y:e.y-58,v:"BARA BARA!",t:.9,c:"#fff08c"});for(j=0;j<R.E.length;j++){o=R.E[j];if(o!==e&&!o.dead&&!o.boss&&o.t!=="griton"&&ab(o.x-e.x)<100&&ab(o.y-e.y)<76)o._pri=R.t+3}}
  /* prisa */if(e._pri>R.t&&!R.mirror&&!e.st&&!e._hb&&!(e.stun>0)&&d>12)M.move(e,dx/d*26*dt,dy/d*26*dt,4,2);
  /* la torre: el de arriba sigue al de abajo */if(e._hb){o=e._hb;if(o.dead||ab(o.x-e.x)>70&&e._su){suelta(e,1.6)}else{var tx=o.x+(o.st==="ata"?sn(R.t*26)*2:sn(R.t*5+i)*1.4),ty=o.y-19;e._su=mn(1,(e._su||0)+dt*4);if(e._su<1){e.x+=(tx-e.x)*mn(1,dt*14);e.y+=(ty-e.y)*mn(1,dt*14)}else{e.x=tx;e.y=ty}e.kx=e.ky=0;if(o.st==="ata"!==(e.st==="ata"))e.st=o.st==="ata"?"ata":""}}else e._su=0;
  if(e._cae){o=e._cae;o.t+=dt;var k=mn(1,o.t/.42);e.x=o.x0+(o.x1-o.x0)*k;e.y=o.y0+(o.y1-o.y0)*k-sn(k*MA.PI)*o.h;e.stun=.1;e.st="";if(k>=1){e._cae=null;M.unstick(e,0);e.stun=1.3;e._mar=1.3;G.burst(e.x,e.y-4,"#f4c884",7);G.shake(1.2);snd("golpe",{gap:.05,pitch:.9});if(MA.hypot(P.x-e.x,(P.y-e.y)*1.3)<20&&!(P.inv>0)&&!P.fly)G.hurt(e.dmg*1.5,"una torre de huacales")}}}
 for(i=ON.length-1;i>=0;i--)if((ON[i].t+=dt)>.55)ON.splice(i,1);
 /* granos: resbalan parejo a ti y a los bugs */
 var pisa=0;for(i=0;i<GR.length;i++){o=GR[i];if(!o||o.t>o.d)continue;o.t+=dt;if(!P.fly&&!P.down&&ab(P.x-o.x)<13&&ab(P.y-o.y)<9)pisa=1;if(!R.mirror&&(i+fl(R.t*10))%3===0)for(j=0;j<R.E.length;j++){e=R.E[j];if(e.dead||e.boss||e.mini||e.fly||e.t==="costalon"||e._hb||e._res>R.t)continue;if(ab(e.x-o.x)<11&&ab(e.y-o.y)<8){e._res=R.t+2.5;e.stun=mx(e.stun||0,.45)}}}
 if(pisa&&!(P.roll>0)){Q.gx=(Q.gx||0)*.9+(P.mx||0)*150*dt*6;Q.gy=(Q.gy||0)*.9+(P.my||0)*110*dt*6;Q.rt=.35;if(!Q.vG){Q.vG=1;R.TX.push({x:P.x,y:P.y-46,v:"FRIJOL REGADO!",t:1.1,c:"#ecd09c"})}}if(Q.rt>0){Q.rt-=dt;M.move(P,cl(Q.gx,90)*dt,cl(Q.gy,70)*dt,5,3)}else{Q.gx=Q.gy=0}
 if(Q.em>0)Q.em-=dt;if(Q.ra&&(Q.ra.t-=dt)<=0)Q.ra=null;
 var w=Q.pe;if(w){w.t-=dt;var xp=R.xpTot||0;if(xp>w.xp){w.n=mn(12,w.n+1);w.xp=xp;w.s=.2}w.s=mx(0,w.s-dt);if(P.mx||P.my){var a=MA.atan2(P.my,P.mx);if(w.a!=null){var da=a-w.a;while(da>MA.PI)da-=TAU;while(da<-MA.PI)da+=TAU;if(ab(da)<1.7){if(da&&w.g&&(da>0)!==(w.g>0))w.g*=.8;w.g+=da}}w.a=a}else w.g*=1-mn(1,dt*2);
   if(ab(w.g)>TAU*.92){Q.pe=null;snd("chip",{pitch:1.4});G.burst(P.x,P.y-22,"#ffe07c",12);R.TX.push({x:P.x,y:P.y-50,v:"SE LE FUE LA CUENTA!",t:1.3,c:"#5fe0ae"})}else if(w.t<=0)Q.pe=null}}
function cl(v,m){return v>m?m:v<-m?-m:v||0}
/* el golpe cobra lo que pesas */
var oHu=G.hurt;G.hurt=function(d,src){var R=N.R,w=Q.pe,P=R&&R.P;if(w&&Q.R===R&&P&&!(P.inv>0)&&!P.down){Q.pe=null;d+=w.n;R.TX.push({x:P.x,y:P.y-56,v:"+"+w.n+" DE PESO",t:1.2,c:"#ffb45a"});snd("golpe",{gap:.05,pitch:.6})}return oHu.call(this,d,src)};
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0,r=oU.apply(this,arguments);if(!R||N.R!==R||!C.mia(R)||N.scr!=="game"||R.paused||R.choosing||R.won)return r;var d=R.t-t0;if(d>0&&d<.2)try{tick(R,d)}catch(x){C.warn(x)}return r};
/* ================= DIBUJO ================= */
function ve(c,x,y,m){return x>c.x-m&&x<c.x+N.LW+m&&y>c.y-m&&y<c.y+N.LH+m}
function grano(k){return N.MUROS.pz("ceGra"+k,30,20,function(L){for(var i=0;i<9;i++){var z=N.MUROS.az,x=4+z(i,k+4)*22,y=3+z(k+4,i)*13;L.e(x,y+1,2.4,1.6,"#1a0c12");L.e(x,y,2,1.4,i%3?"#7a4530":"#b0743f");L.p(x-1,y-1,"#dcae68")}})}
function aro(g,x,y,rx,ry,c,n,w){for(var i=0;i<n;i++){var a=i/n*TAU;px(g,x+cs(a)*rx-w/2,y+sn(a)*ry-w/2,w,w,c)}}
function abajo(g,t){var R=N.R,c=R.cam,i,o,e;for(i=0;i<GR.length;i++){o=GR[i];if(!o||o.t>o.d||!ve(c,o.x,o.y,20))continue;if(o.t>o.d-1)g.globalAlpha=o.d-o.t;g.drawImage(grano(o.s%4),rd(o.x-15),rd(o.y-11));g.globalAlpha=1}
 for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead||!ve(c,e.x,e.y,60))continue;if(e.t==="costalon"&&e.st==="tele"&&e.vx0!=null){g.globalAlpha=.3;for(var q=18;q<200;q+=14)px(g,e.x+e.vx0*q-6,e.y+e.vy0*q-3,12,6,"#ff3d4d");g.globalAlpha=.9;var k=(t*160)%180+18;px(g,e.x+e.vx0*k-5,e.y+e.vy0*k-2,10,4,"#ffffff");g.globalAlpha=1}
  if(e.t==="cebollina"&&e.st==="tele"){g.globalAlpha=.7;aro(g,e.x,e.y-8,112,80,fl(t*8)%2?"#ffffff":"#8fe8ff",44,3);g.globalAlpha=1}
  if(e.t==="romana"&&e.st==="tele")for(k=0;k<10;k++){var u=(k/10+t*1.4)%1;px(g,e.x+(R.P.x-e.x)*u-1,e.y-26+(R.P.y-20-e.y+26)*u-1,3,3,k%2?"#ffe07c":"#bd7c22")}
  if(e.t==="huacalito"&&e.st==="ata"&&!e._hb){var a=MA.atan2(R.P.y-e.y,R.P.x-e.x);g.globalAlpha=.3;for(k=0;k<3;k++)px(g,e.x+cs(a)*(34+k*32)-13,e.y+sn(a)*(26+k*24)-8,26,16,"#ff3d4d");g.globalAlpha=1}}}
function arriba(g,t){var R=N.R,c=R.cam,P=R.P,i,o,e,k;for(i=0;i<ON.length;i++){o=ON[i];for(k=0;k<3;k++){var r=o.r*(o.t/.5)-k*13;if(r>4&&r<o.r){g.globalAlpha=(1-o.t/.55)*(1-k*.25);aro(g,o.x,o.y,r,r*.72,o.c,mx(16,rd(r*.7)),k?2:4)}}g.globalAlpha=1}
 for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead||!ve(c,e.x,e.y,20))continue;if(e._mar>0&&e.stun>0){for(k=0;k<3;k++){var a=t*6+k*2.1;px(g,e.x+cs(a)*11-1,e.y-(e.h||30)-4+sn(a)*3,3,3,k%2?"#fff08c":"#ffffff")}}
  if(e._pri>R.t){var y=e.y-(e.h||28)*.78-4-fl(t*10)%3;for(k=0;k<2;k++){px(g,e.x-5,y-k*5-1,11,5,K);px(g,e.x-4,y-k*5+2,3,2,"#ffcb35");px(g,e.x-1,y-k*5,3,2,"#fff08c");px(g,e.x+2,y-k*5+2,3,2,"#ffcb35")}}}
 if(Q.ra){o=Q.ra;for(k=0;k<14;k++){var u=k/13;px(g,o.x+(P.x-o.x)*u-1,o.y+(P.y-20-o.y)*u-1+sn(u*9+t*30)*2,3,3,"#ffe07c")}}
 var w=Q.pe;if(w){var X=rd(P.x),Y=rd(P.y-50-20+sn(t*4)),s=String(w.n),z=w.s>0?2:0;/* pesa de latón con su número y el aro que se llena al dar la vuelta */px(g,X-9-z,Y-6-z,19+z*2,15+z*2,K);px(g,X-8-z,Y-5-z,17+z*2,13+z*2,"#bd7c22");px(g,X-8-z,Y-5-z,14+z*2,11+z*2,"#eab43c");px(g,X-8-z,Y-5-z,14+z*2,2,"#ffe07c");px(g,X-3,Y-10-z,7,5,K);px(g,X-2,Y-9-z,5,3,"#eab43c");ST.txt(g,s,X-s.length*2+1,Y-1,K);var n=20,f=mn(1,ab(w.g)/(TAU*.92)),d0=w.g<0?-1:1;for(k=0;k<n;k++){a=-MA.PI/2+d0*k/n*TAU;px(g,P.x+cs(a)*26-1,P.y+sn(a)*15-1,3,3,k/n<f?"#5fe0ae":k%2?"#5a4a2a":"#8a6a34")}}}
/* vista empañada: gotas en las orillas, el centro siempre queda libre */
var VH=null;function vaho(){if(VH&&VH.width===N.LW&&VH.height===N.LH)return VH;var W=N.LW,H=N.LH,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d"),z=N.MUROS.az,x,y;for(y=0;y<H;y+=4)for(x=0;x<W;x+=4){var a=(x/W-.5)*2,b=(y/H-.5)*2,d=MA.pow(ab(a),3)+MA.pow(ab(b),4);if(d<.5)continue;var h=z(x>>2,y>>2);if(h<(d-.5)*1.5){g.fillStyle=h<.08?"rgba(232,250,255,.75)":h<.3?"rgba(168,224,246,.5)":"rgba(120,180,220,.34)";g.fillRect(x,y,4,4)}}for(x=0;x<16;x++){var X=z(x,3)<.5?z(x,4)*W*.13:W-z(x,4)*W*.13,Y=z(4,x)*H;g.fillStyle="rgba(200,240,255,.55)";g.fillRect(rd(X),rd(Y),3,14+rd(z(x,8)*26));g.fillStyle="rgba(255,255,255,.8)";g.fillRect(rd(X),rd(Y),1,8)}return VH=c}
function vista(g){var R=N.R;if(!(Q.em>0)||Q.R!==R||!R)return;g.globalAlpha=mn(1,Q.em/.7);g.drawImage(vaho(),rd(R.cam.x),rd(R.cam.y));g.globalAlpha=1}
var oD=M.drawAnims;M.drawAnims=function(g,t,top){var R=N.R,mi=Q.R===R&&C.mia(R);if(mi&&!top&&!(R.arena&&R.arena.esc))try{abajo(g,t)}catch(x){C.warn(x)}var r=oD.apply(this,arguments);if(mi&&top)try{arriba(g,t);if(Q.em>0){if(N.LUZ&&N.LUZ.activa())N.LUZ.cola.push(vista);else vista(g)}}catch(x){C.warn(x)}g.globalAlpha=1;return r};
var BG=N.BIG;if(BG&&BG.drawBack){var oDB=BG.drawBack;BG.drawBack=function(g,t){var r=oDB.apply(this,arguments),R=N.R;if(Q.R===R&&C.mia(R)&&R.arena&&R.arena.esc)try{abajo(g,t)}catch(x){C.warn(x)}g.globalAlpha=1;return r}}
/* ================= ÉLITES Y REGISTRO ================= */
if(EN.EL){EN.EL.cosmayor={n:"El Costalón Mayor",base:"costalon",k:1.6};EN.EL.cebmayor={n:"La Cebollona",base:"cebollina",k:1.7}}
var oU2=N.update;N.update=function(){var r=oU2.apply(this,arguments),R=N.R;try{if(!R||!C.mia(R)||R.mirror||R.boss||R.won||R.over||!EN.EL)return r;if(!R._cel||R._cel.R!==R)R._cel={R:R,L:[190,430].concat([310,540,250].slice(0,R.rk&&R.rk.el||0)),n:0};var q=R._cel;for(var i=0;i<q.L.length;i++)if(q.L[i]&&R.t>=q.L[i]&&!(R.mini&&!R.mini.dead)&&(!N.RITMO||N.RITMO.libre(R,25))){var ta=R.t>q.L[i]+60;q.L[i]=0;if(ta)continue;var id=q.n++%2?"cebmayor":"cosmayor",el=EN.EL[id],p=G.around(170),hp=300*R.rk.hp*(1+R.t/60*.12)*(1+(R.shared?.6:.25)*(R.pl-1)),e=G.spawn(el.base,p[0],p[1],{elite:id,hp:hp,max:hp,r:18,xp:40,sc:1,force:1});if(e&&!e.stub){e.mod=null;e.ver=0;e.dmg*=1.25;e.spd*=.9;e.h*=el.k}snd("aviso");N.banner("¡Élite!",el.n);break}}catch(x){C.warn(x)}return r};
if(N.CODEX&&N.CODEX.bugs){var MI=/^(huacalito|costalon|cebollina|romana|griton)$/,oB=N.CODEX.bugs;N.CODEX.bugs=function(){var on=N.STAGES.some(function(s){return s.id==="central"});return oB.apply(this,arguments).filter(function(b){return on||!MI.test(b.id)}).map(function(b){if(MI.test(b.id)){b.n=E[b.id].n;b.d=E[b.id].beh;b.w="La Central"}return b})};var oN=N.CODEX.name;if(oN)N.CODEX.name=function(id){return MI.test(id)?E[id].n:oN.apply(this,arguments)}}
})(window.N);
