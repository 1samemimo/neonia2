/* NEONIA · LAS REGLAS DEL LUGAR: cada zona se juega distinto de principio a fin, no solo se ve distinta.
   Barrio: baches con hambre · Tianguis: jala el mecate · Azoteas: el ventarrón · Metro: toca el timbre · Nube: cortar y pegar
   Feria: boletos · Panteón: ánimas · Arena: las cuerdas · Tortillería: a la banda · Xochimilco: la chalupa del mariachi
   Estadio: el balonazo · Pirámide: trampas viejas · Laboratorio: el cultivo · Planta: tiende el cable · Núcleo: NEONIA recuerda.
   Estado compartido: R.rg={k,t,L,B,C,P,x}. En equipo lo lleva el anfitrión y se manda 5 veces por segundo; lo que le pasa a tu héroe
   (tropezar, volar, rebotar) lo resuelve tu propia pantalla. Las llaves que empiezan con _ no se mandan. */
(function(N){"use strict";
var HI=N.HISTORIAS,GN=N.GENTE,A=N.RGA,EN=N.EN||window.EN;if(!HI||!GN||!A||!N.MAP)return;
var M=Math,F=M.floor,PI=M.PI,TAU=PI*2,mn=M.min,mx=M.max,ab=M.abs,sn=M.sin,cs=M.cos,U=N.UI,RG=N.REGLAS={v:1,on:1,err:null,K:{},V:[]},K=RG.K,V=RG.V;
function warn(e){if(!RG.err){RG.err=String(e&&e.stack||e);console.warn("reglas",e)}}
function rd(v){return M.round(v)}function rnd(a,b){return a+M.random()*(b-a)}function hy(a,b){return M.sqrt(a*a+b*b)}function cl(v,a,b){return v<a?a:v>b?b:v}
function az(a,b){var h=M.imul(a|0,374761393)+M.imul(b|0,668265263)|0;h=M.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function snd(k,o){SFX.play(k,o)}
/* ---------- pincel chico ---------- */
function R2(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(rd(x),rd(y),w,h)}
function cen(g,im,x,y){g.drawImage(im,rd(x-im.width/2),rd(y-im.height/2))}
function pie(g,im,x,y){g.drawImage(im,rd(x-im.width/2),rd(y-im.height))}
function elip(g,x,y,a,b,c){g.fillStyle=c;for(var j=-b;j<=b;j+=2){var w=rd(a*M.sqrt(mx(0,1-j*j/(b*b))));g.fillRect(rd(x)-w,rd(y)+j,w*2,2)}}
function linea(g,x1,y1,x2,y2,c,w,sag){var n=mx(1,rd(mx(ab(x2-x1),ab(y2-y1)))),i,u;w=w||1;g.fillStyle=c;for(i=0;i<=n;i+=w){u=i/n;g.fillRect(rd(x1+(x2-x1)*u),rd(y1+(y2-y1)*u+(sag?sn(u*PI)*sag:0)),w,w)}}
function rayo(g,x1,y1,x2,y2,t,c){var d=hy(x2-x1,y2-y1),n=mx(2,rd(d/13)),q=F(t*22),px=x1,py=y1,i;for(i=1;i<=n;i++){var u=i/n,k=i===n?0:7,x=x1+(x2-x1)*u+(az(i,q)-.5)*k*2,y=y1+(y2-y1)*u+(az(i+50,q)-.5)*k*2;linea(g,px,py,x,y,c,3);linea(g,px,py,x,y,"#ffffff",1);px=x;py=y}}
/* ---------- gente y bugs ---------- */
var VU={zumbi:1,fantasmin:1,paloma:1,globo:1,cursor:1,mosco:1,chispa:1,glifo:1,foco:1,sabana:1};
function pos(R){var L=[],P=R.P;if(!(R.over||P.down))L.push([P.x,P.y,"yo"]);if(R.coop&&N.NET&&N.NET.fr)for(var k in N.NET.fr){var o=N.NET.fr[k];if(o&&!o.dn&&!o.out&&o.x!=null)L.push([o.x,o.y,k])}return L}
function quien(R,x,y,r){var L=pos(R),b=null,bd=r;L.forEach(function(q){var d=hy(q[0]-x,(q[1]-y)*1.25);if(d<bd){bd=d;b=q}});return b}
function lejos(R,x,y,d){return!pos(R).some(function(q){return hy(q[0]-x,q[1]-y)<d})}
function mio(R,x,y,r){var P=R.P,d=hy(P.x-x,P.y-y);if(P.down||R.over||d>(r||72))return false;return!pos(R).some(function(q){return q[2]!=="yo"&&hy(q[0]-x,q[1]-y)<d})}
function vivo(e){return!e.dead&&!(e.ally>0)&&!e.under&&!(e.hide>0)&&!e.quieto&&!e._vol&&!e._nx}
function chico(e){return!e.boss&&!e.mini&&!e.elite}
function bugs(R,x,y,r,f){for(var i=0;i<R.E.length;i++){var e=R.E[i];if(!vivo(e))continue;var a=e.x-x,b=(e.y-y)*1.3;if(a*a+b*b<r*r)f(e,a,b)}}
function fz(R){return(N.DIF&&N.DIF.hp?N.DIF.hp(R.t/60):1+R.t/60*.2)*(R.S.hpK||1)}
function pega(R,e,d,kx,ky,c){R.cw="lugar";N.G.hitE(e,d,kx||0,ky||0,c||"#fff2c0")}
function empuja(e,x,y,v){var a=e.x-x,b=e.y-y,d=hy(a,b)||1;e.kx=a/d*v;e.ky=b/d*v}
function txt(R,x,y,v,c){R.TX.push({x:x,y:y,v:v,t:1.05,c:c||"#ffe27a"})}
function premio(R,x,y,fi,ge,co){var i;for(i=0;i<fi;i++)N.G.drop("chip",x+rnd(-26,26),y+rnd(-8,20),1);for(i=0;i<ge;i++)N.G.drop("gem",x+rnd(-34,34),y+rnd(-12,24),4);if(co)N.G.drop("heart",x,y+6)}
function bicho(R,x,y,t,st){var L=R.S.base||["bitito"];if(R.E.length<200){var e=N.G.spawn(t||L[F(M.random()*L.length)],x,y,{force:1});if(e&&st)e.stun=st;return e}}
function cumulo(R,q,r,ra){/* el lugar con más bugs cerca de q */var L=R.E.filter(function(e){return vivo(e)&&!e.boss&&hy(e.x-q[0],e.y-q[1])<r}),b=null,bn=0,i;for(i=0;i<9&&L.length;i++){var o=L[F(M.random()*L.length)],n=0;L.forEach(function(e){if(hy(e.x-o.x,(e.y-o.y)*1.3)<ra)n++});if(n>bn){bn=n;b=o}}return b?{x:b.x,y:b.y,n:bn}:null}
function sitio(R,a,b,sep,L){var P=pos(R),o=P.length?P[F(M.random()*P.length)]:[R.P.x,R.P.y],C=HI.sitios(R,7,a,b,{x:o[0],y:o[1],sep:44});C=C.filter(function(q){return!(L||[]).some(function(p){return hy(p.x-q[0],p.y-q[1])<sep})});if(!C.length)return null;var q=C[F(M.random()*C.length)];return{x:q[0],y:q[1]}}
/* ---------- estado ---------- */
function nu(E,o){o.i=E.id=(E.id||0)+1;o.t=0;if(o.st==null)o.st=0;return o}
function fx(E,p,s){var q=K[E.k];if(q&&q.fx)try{q.fx(N.R,E,p,s)}catch(e){warn(e)}}
function pon(E,p,s){p.st=s;p.t=0;fx(E,p,s)}
function fase(E,f,T){E.x.f=f;E.x.t=0;E.x.T=T;fx(E,null,f)}
function corre(L,dt){for(var i=0;i<L.length;i++)L[i].t+=dt}
/* lo que hace tu héroe y le toca cobrar al anfitrión */
function accion(R,E,o){if(R.mirror){if(cH)cH.send({a:1,o:o})}else hace(R,E,o)}
function hace(R,E,o){var q=K[E.k];if(q&&q.hace)q.hace(R,E,o)}
function caeA(R,e,x,y){if(e._s&&V.length<40)V.push({k:"cae",im:e._s,fl:e._fl,x:e.x,y:e.y,a:x,b:y,t:0,T:.36});e._nx=1;R.cw="lugar";N.G.kill(e)}

/* ================= 1 · BARRIO: BACHES CON HAMBRE ================= */
K.baches={n:"Baches con hambre",d:"Haz que los bugs caigan adentro: cuando se llenan, te pagan",
 ini:function(R,E){E.x.n=1},
 tick:function(R,E,dt){var L=E.L,X=E.x,m=R.t/60,i,j,p,e,q;X.n-=dt;
  if(L.length<(m<3?2:3)&&X.n<=0){X.n=4.5;q=sitio(R,4,10,130,L);if(q){p=nu(E,{x:q.x,y:q.y,n:0,m:0,c:rd(9+m*2.4)});L.push(p);fx(E,p,0)}}
  for(i=L.length-1;i>=0;i--){p=L[i];
   if(p.st===0){if(p.t>.55)pon(E,p,1)}
   else if(p.st===1){p.m=mx(0,p.m-dt);for(j=0;j<R.E.length&&p.n<p.c;j++){e=R.E[j];if(!vivo(e)||e.boss||VU[e.t])continue;var a=e.x-p.x,b=(e.y-p.y)*1.8;if(a*a+b*b>560)continue;
      if(!chico(e)){if(!(e._bc>R.t)){e._bc=R.t+6;e.stun=mx(e.stun||0,1.4);p.n=mn(p.c,p.n+3);p.m=.4;pega(R,e,34*fz(R));snd("golpe",{gap:.1,pitch:.6})}continue}
      p.n++;p.m=.35;caeA(R,e,p.x,p.y+3);snd("salto",{gap:.08,pitch:.6,vol:.5})}
     var le=lejos(R,p.x,p.y,480);if(p.n>=p.c)pon(E,p,2);else if(p.t>38||le){if(p.n>3&&!le){txt(R,p.x,p.y-24,"PUAJ!","#ff8ab0");for(j=0;j<mn(6,p.n/2);j++)bicho(R,p.x+rnd(-26,26),p.y+rnd(6,20),0,.9)}pon(E,p,3)}}
   else if(p.st===2){if(!p.z&&p.t>.7){p.z=1;premio(R,p.x,p.y,3+F(m/2),7,M.random()<.3);bugs(R,p.x,p.y,96,function(e){if(e.boss)return;empuja(e,p.x,p.y,220);e.stun=mx(e.stun||0,.7)})}if(p.t>1.5)pon(E,p,3)}
   else if(p.t>.5)L.splice(i,1)}},
 yo:function(R,E,P){if(P.roll>0||P._tc>0)return;E.L.forEach(function(p){if(p.st===1&&hy(P.x-p.x,(P.y-p.y)*1.8)<15){P._tp=.55;P._tc=1.7;txt(R,P.x,P.y-46,"UPS!","#ffcf3a");snd("rebote",{pitch:.7});N.G.shake(1.4)}})},
 mul:function(P,o){if(P._tp>0)o.spd*=.42},
 fx:function(R,E,p,s){if(!p)return;if(s===0){snd("grieta",{gap:.4,vol:.6});N.G.burst(p.x,p.y-4,"#8a83a6",10)}else if(s===2){snd("cofre",{gap:.2});txt(R,p.x,p.y-26,"BURP!","#ffcf3a");N.G.burst(p.x,p.y-10,"#ffcf3a",16);N.G.shake(2);N.G.ring&&N.G.ring(p.x,p.y,40,"#ffcf3a")}},
 piso:function(g,E,t){E.L.forEach(function(p){var f=p.st===0?mn(2,F(p.t/.18)):p.st===2?6:p.st===3?mx(0,2-F(p.t/.17)):p.m>0?5:(t*1.1+p.i*.7)%3.4<.14?4:3;g.drawImage(A.bache(f),rd(p.x)-39,rd(p.y)-26+(p.st===2?rd(sn(t*26)):0));if(p.st===1)HI.aro(g,p.x,p.y,38,p.n/p.c,"#ffcf3a",t)})},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x,p.y,52,"#ffcf3a",.2])})},
 meta:function(E){return E.L.filter(function(p){return p.st===1})}};

/* ================= 2 · TIANGUIS: JALA EL MECATE ================= */
K.toldos={n:"Jala el mecate",d:"Junta bugs debajo del toldo y tíraselos encima",
 ini:function(R,E){E.x.n=.6},
 tick:function(R,E,dt){var L=E.L,X=E.x,m=R.t/60,i,p,q,mp=R.map;X.n-=dt;
  if(L.length<(m<4?2:3)&&X.n<=0){X.n=2.6;q=sitio(R,4,11,190,L);if(q){var s=M.random()<.5?1:-1,ok=function(s){return mp.free(q.x+s*84,q.y)&&mp.free(q.x+s*52,q.y)&&mp.free(q.x+s*118,q.y)};if(!ok(s))s=-s;if(ok(s)){p=nu(E,{x:q.x+s*84,y:q.y-2,a:q.x,b:q.y,v:F(M.random()*4),n:0});L.push(p)}}}
  for(i=L.length-1;i>=0;i--){p=L[i];
   if((p.st===0||p.st===4)&&lejos(R,p.x,p.y,500)){L.splice(i,1);continue}
   if(p.st===0){if(quien(R,p.a,p.b+4,25))pon(E,p,1)}
   else if(p.st===1){if(p.t>.2){p.n=0;R.E.forEach(function(e){if(!vivo(e)||e.boss||ab(e.x-p.x)>66||ab(e.y-p.y)>34)return;p.n++;if(chico(e)){e.stun=mx(e.stun||0,3.3);e._lo=p.i;pega(R,e,20*fz(R))}else{e.stun=mx(e.stun||0,1.2);pega(R,e,46*fz(R))}});pon(E,p,2);if(p.n>=9){txt(R,p.x,p.y-40,"BARATA! "+p.n,"#3dff9a");premio(R,p.x,p.y+16,2+F(p.n/6),5,p.n>=20);snd("logro",{gap:.3})}}}
   else if(p.st===2){if((p._d=(p._d||0)+dt)>.5){p._d=0;R.E.forEach(function(e){if(e._lo===p.i&&!e.dead)pega(R,e,9*fz(R))})}if(p.t>3.3)pon(E,p,3)}
   else if(p.st===3){if(p.t>.5)pon(E,p,4)}
   else if(p.t>12)pon(E,p,0)}},
 fx:function(R,E,p,s){if(!p)return;if(s===1)snd("woosh",{gap:.1});else if(s===2){snd("golpe",{gap:.1,pitch:.7});N.G.shake(3);for(var i=0;i<4;i++)N.G.burst(p.x+rnd(-60,60),p.y+rnd(-20,24),"#d8c8a8",5)}},
 cosas:function(E,t,q){E.L.forEach(function(p){q(A.mecate(p.st!==0),p.a,p.b+8,p.b+2)})},
 piso:function(g,E,t){E.L.forEach(function(p){var k=p.st===0?.3:p.st===4?.1:.4;g.globalAlpha=k;elip(g,p.x,p.y+4,64,30,"#07040f");g.globalAlpha=1;if(p.st===0)for(var i=0;i<20;i++){var a=i/20*TAU;if((i+F(t*5))%3)R2(g,p.x+cs(a)*66,p.y+4+sn(a)*32,3,2,A.TC[p.v][0])}})},
 arriba:function(g,E,t){var P=N.R.P;E.L.forEach(function(p){var im=A.toldo(p.v),x=p.x-68,y0=p.y-122,y=y0;if(p.st===1)y=y0+rd(mn(1,p.t/.2)*mn(1,p.t/.2)*68);else if(p.st===3)y=y0+rd((1-mn(1,p.t/.5))*68);
   if(p.st===2){cen(g,A.lona(p.v,F(t*7)%2),p.x+(p.t<.25?rd(sn(t*60)*2):0),p.y-3);return}
   linea(g,p.a,p.b-44,p.x+(p.a<p.x?-56:56),y+10,"#d8b888",1,p.st===4?18:7);
   if(p.st===4){g.drawImage(im,0,0,136,18,rd(x),rd(y0),136,18);return}
   var cu=ab(P.x-p.x)<70&&P.y>y&&P.y-44<y+98;g.globalAlpha=cu&&p.st===0?.38:.94;g.drawImage(im,rd(x),rd(y+sn(t*1.6+p.i)*1.4));g.globalAlpha=1})},
 luz:function(E,Q){E.L.forEach(function(p){if(p.st===0)Q.push([p.a,p.b-20,46,"#ffe0a0",.26])})},
 meta:function(E){return E.L.filter(function(p){return p.st===0}).map(function(p){return{x:p.a,y:p.b,h:62}})}};

/* ================= 3 · AZOTEAS: EL VENTARRÓN ================= */
function vf(E){var X=E.x;return X.f===2?cl(mn(X.t/.5,(X.T-X.t)/.6),0,1):0}
/* la ropa tendida: con viento, las sábanas envuelven al bug que pase por debajo */
var ROPA=["#e8ecf8","#e0587e","#4a9ac8","#e8a840","#68a868","#8870c0"];
K.viento={n:"El ventarrón",d:"A favor corres más. Agarra el papalote y lleva bugs a la ropa tendida",
 ini:function(R,E){fase(E,0,7)},
 tick:function(R,E,dt){var X=E.x,B=E.B,i,e,o;
  if(X.f===0){if(X.t>X.T){X.a=[0,PI,.5,PI-.5,-.45,PI+.45][F(M.random()*6)];fase(E,1,2)}}
  else if(X.f===1){if(X.t>X.T){fase(E,2,6);var q=pos(R)[0]||[R.P.x,R.P.y];B.length=0;B.push(nu(E,{x:q[0]-cs(X.a)*170,y:q[1]-sn(X.a)*110+rnd(-34,34)}))}}
  else{var k=vf(E),wx=cs(X.a),wy=sn(X.a)*.75,d=fz(R)*14;
   for(i=0;i<R.E.length;i++){e=R.E[i];if(!vivo(e)||e.boss)continue;var v=(VU[e.t]?108:58)*(e.mini?.15:e.elite?.35:1)*k*dt,x0=e.x,y0=e.y;N.MAP.move(e,wx*v,wy*v,4,2,VU[e.t]);if(k>.6&&hy(e.x-x0,e.y-y0)<v*.3&&!(e._vb>R.t)){e._vb=R.t+.9;pega(R,e,d);e.stun=mx(e.stun||0,.5)}}
   for(i=0;i<R.G.length;i++){o=R.G[i];if(o.fly)continue;var gx=o.x+wx*34*k*dt,gy=o.y+wy*34*k*dt;if(R.map.free(gx,gy)){o.x=gx;o.y=gy}}
   for(i=B.length-1;i>=0;i--){o=B[i];o.x+=wx*82*dt;o.y+=wy*70*dt+sn(o.t*3)*14*dt;var w=quien(R,o.x,o.y+8,28);if(w){X.e=(X.e||0)+1;X.ex=rd(w[0]);X.ey=rd(w[1]);E.C.push(nu(E,{w:w[2],x:w[0],y:w[1]}));B.splice(i,1)}else if(o.t>7)B.splice(i,1)}
   if(k>.55&&R.map.tend&&E.L.length<14)R.map.tend.forEach(function(z,j){if(!pos(R).some(function(h){return ab(h[0]-z[0]-z[2]/2)<420&&ab(h[1]-z[1])<520}))return;for(var u=0;u<R.E.length&&E.L.length<14;u++){var w=R.E[u];if(!vivo(w)||w.boss||w.mini||w._ten>R.t||w.x<z[0]-4||w.x>z[0]+z[2]+4||ab(w.y-z[1])>13)continue;w._ten=R.t+7;w.stun=mx(w.stun||0,w.elite?1.2:2.6);pega(R,w,16*fz(R));E.L.push(nu(E,{x:rd(w.x),y:rd(w.y),c:(j+u)%6,h:w.h||16,T:w.elite?1.2:2.6,_e:w}));if(!(E._tx>R.t)){E._tx=R.t+1.1;txt(R,w.x,w.y-(w.h||16)-12,"ENREDADO!","#ffe27a");snd("ropa",{gap:.3})}}});
   if(X.t>X.T){B.length=0;fase(E,0,rnd(10,15))}}
  for(i=E.L.length-1;i>=0;i--){o=E.L[i];if(!o._e||o._e.dead||o.t>o.T)E.L.splice(i,1);else{o.x=rd(o._e.x);o.y=rd(o._e.y)}}
  for(i=E.C.length-1;i>=0;i--){o=E.C[i];var h=pos(R).filter(function(z){return z[2]===o.w})[0];if(!h||o.t>4.4){E.C.splice(i,1);continue}o.x=h[0];o.y=h[1];if((o._d=(o._d||0)-dt)<=0){o._d=.22;bugs(R,o.x,o.y,40,function(e){pega(R,e,15*fz(R));if(!e.boss&&!e.mini)empuja(e,o.x,o.y,190)})}}},
 yo:function(R,E,P,dt){var k=vf(E),X=E.x;if(k>0&&!(P.roll>0)&&!P.fly)N.MAP.move(P,cs(X.a)*15*k*dt,sn(X.a)*11*k*dt,5,3);if(P._vl>0){P._vl-=dt;P.inv=mx(P.inv,.12)}},
 ev:function(R,E,X){if(mio(R,X.ex,X.ey)){R.P._vl=4.4;txt(R,R.P.x,R.P.y-50,"A VOLAR!","#7ae8ff");snd("sube")}},
 mul:function(P,o,E){var k=vf(E),m=N.move?hy(P.mx,P.my):0;if(k>0&&m>.1)o.spd*=1+.36*k*(P.mx*cs(E.x.a)+P.my*sn(E.x.a))/m;if(P._vl>0)o.spd*=1.5},
 fx:function(R,E,p,s){if(p)return;if(s===1){snd("aviso",{gap:.4});if(!E._v){E._v=1}txt(R,R.P.x,R.P.y-52,"VIENE EL VIENTO!","#bfe8ff")}else if(s===2)snd("woosh",{pitch:.6})},
 arriba:function(g,E,t){var X=E.x,R=N.R,P=R.P,W=N.LW||440,H=N.LH||797,cx=R.cam.x,cy=R.cam.y,i,k=vf(E),wx=cs(X.a||0),wy=sn(X.a||0)*.75;
  if(X.f===1){for(i=0;i<3;i++){var d=34+i*13+((t*40)%13),a=.9-ab(i-1)*.3;g.globalAlpha=a*(F(t*6)%2?1:.6);var x=P.x+wx*d,y=P.y-14+wy*d,j;for(j=-5;j<=5;j++)R2(g,x-wx*ab(j)*.9-wy*j,y-wy*ab(j)*.9+wx*j,3,2,"#d8f4ff")}g.globalAlpha=1}
  if(k>0)for(i=0;i<34;i++){var s=300+az(i,3)*260,l=26+az(i,5)*46,sp=W+160,u=((az(i,7)*sp+t*s*(wx<0?-1:1))%sp+sp)%sp-80,v=az(i,9)*H+(u-W/2)*wy*(wx<0?-1:1)*.7;v=((v%H)+H)%H;g.globalAlpha=k*(.55+az(i,11)*.45);if(i%5===0){var tr=F(t*9+i)%3,by=cy+v+sn(t*5+i)*9;R2(g,cx+u-1,by-1,[11,8,5][tr],[7,9,10][tr],"#07050e");R2(g,cx+u,by,[9,6,3][tr],[5,7,8][tr],["#ff9ac4","#ffe27a","#c8f0ff","#b8a8ff","#ffffff","#8affc8","#ffb46a"][i/5|0])}else{linea(g,cx+u,cy+v,cx+u-wx*l,cy+v-wy*l,"#9ad8ff",2);linea(g,cx+u,cy+v,cx+u-wx*l*.45,cy+v-wy*l*.45,"#ffffff",2)}}g.globalAlpha=1;
  /* bugs hechos taquito en la ropa */E.L.forEach(function(o){var c=ROPA[o.c],h=mn(30,mx(16,o.h*.9)),w0=h*.52,j,z=sn(t*22+o.i)*(o.T-o.t<.7?2:1);for(j=-1;j<=h;j++){var q=j/h,w=w0*(.55+.45*sn(mn(1,q*1.5)*PI/2))+(j>h-4?sn(t*12+j)*1.5:0),x=o.x+z*(1-q)+sn(t*9+j*.3+o.i)*q*1.6,y=o.y-h+j-3;R2(g,x-w-1,y,w*2+2,1,"#07050e")}for(j=0;j<h;j++){q=j/h;w=w0*(.55+.45*sn(mn(1,q*1.5)*PI/2))-1;x=o.x+z*(1-q)+sn(t*9+j*.3+o.i)*q*1.6;y=o.y-h+j-3;R2(g,x-w,y,w*2,1,c);R2(g,x-w,y,2,1,"#ffffff");R2(g,x+w*.35,y,mx(2,w*.6),1,"rgba(20,10,50,.32)");if(j%9===5)R2(g,x-w*.5,y,w,1,"rgba(20,10,50,.28)")}/* ojitos que asoman */var ey=o.y-h*.68-3;R2(g,o.x-5+z,ey,4,F(t*2+o.i)%5?4:1,"#07050e");R2(g,o.x+2+z,ey,4,F(t*2+o.i)%5?4:1,"#07050e");R2(g,o.x-4+z,ey,1,1,"#ffffff");R2(g,o.x+3+z,ey,1,1,"#ffffff");/* pinza */R2(g,o.x-1+z,o.y-h-7,3,6,"#d8a03c")});
  function pap(x,y,sx){var by=y+sn(t*4)*4,c;for(c=1;c<7;c++){var qx=x-wx*c*9*(sx||1)+sn(t*7-c)*3,qy=by+20+c*7+cs(t*6-c)*3;if(c%2)cen(g,A.mono(c),qx,qy);else R2(g,qx,qy,2,2,"#ffffff")}cen(g,A.papalote(F(t*3)%5===0?1:0),x,by)}
  E.B.forEach(function(o){g.globalAlpha=.3;elip(g,o.x,o.y+8,14,6,"#07040f");g.globalAlpha=1;HI.aro(g,o.x,o.y+8,24,1,"#7ae8ff",t);pap(o.x,o.y-34)});
  E.C.forEach(function(o){var yo=o.w==="yo"&&!R.mirror||R.mirror&&P._vl>0&&hy(P.x-o.x,P.y-o.y)<90,x=yo?P.x:o.x,y=yo?P.y:o.y;linea(g,x,y-30,x+wx*8,y-74,"#fff6e8",1);pap(x+wx*8,y-92,.6)})},
 meta:function(E){return E.B}};

/* ================= 4 · METRO: TOCA EL TIMBRE ================= */
K.timbre={n:"Toca el timbre",d:"Llama al tren cuando la vía esté llena de bugs",
 ini:function(R,E){E.x.n=.4;E.x.c=0},
 tick:function(R,E,dt){var L=E.L,X=E.x,H=R.map.hz||[],i,p;X.n-=dt;
  if(L.length<2&&X.n<=0&&H.length){X.n=1.2;var q=pos(R)[0];if(q){var o=H.map(function(h,j){return[j,ab(q[1]-(h.y0+h.y1)/2)]}).filter(function(v){return v[1]<470&&!L.some(function(p){return p.l===v[0]})}).sort(function(a,b){return a[1]-b[1]})[0];if(o){var h=H[o[0]],y=q[1]<(h.y0+h.y1)/2?h.y0-16:h.y1+30;for(i=0;i<8;i++){var x=q[0]+rnd(-150,150);if(R.map.free(x,y)&&R.map.free(x-14,y)&&R.map.free(x+14,y)){L.push(nu(E,{x:rd(x),y:rd(y),l:o[0]}));break}}}}}
  for(i=L.length-1;i>=0;i--){p=L[i];if(lejos(R,p.x,p.y,560)){L.splice(i,1);continue}if(p.st===0){if(!R.train&&quien(R,p.x,p.y+4,26)){var ln=H[p.l],d=M.random()<.5?1:-1;R.train={lane:ln,dir:d,x:d>0?-560:R.map.W+40,warn:1.9,hit:false};N.G.tele({k:"band",y0:ln.y0,y1:ln.y1,d:1.9});R.trainT=mx(R.trainT||0,24);pon(E,p,1)}}else if(p.t>17)pon(E,p,0)}
  if(R.train){X.o=1;for(i=0;i<R.E.length;i++){var e=R.E[i];if(e.trainHit&&!e._tc){e._tc=1;X.c++}}}else if(X.o){X.o=0;var c=X.c;X.c=0;if(c>=5){var P=pos(R)[0]||[R.P.x,R.P.y];txt(R,P[0],P[1]-52,"CHUZA! "+c,"#ffcf3a");premio(R,P[0],P[1]+10,mn(8,2+F(c/6)),mn(12,3+F(c/4)),c>=25);snd("logro")}}},
 fx:function(R,E,p,s){if(!p)return;if(s===1){snd("campana");snd("aviso",{gap:.2});N.G.burst(p.x,p.y-60,"#3dff7a",12)}else if(s===0)snd("mover",{gap:.4})},
 piso:function(g,E,t){E.L.forEach(function(p){if(p.st===0)HI.aro(g,p.x,p.y+2,24,1,"#3dff7a",t)})},
 cosas:function(E,t,q){E.L.forEach(function(p){var z=p.st===1&&p.t<1?rd(sn(t*50)*2):0;q(A.timbre(p.st===0),p.x+z,p.y+6,p.y)})},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x,p.y-44,p.st?30:54,p.st?"#ff8a1f":"#3dff7a",.28])})},
 meta:function(E){return E.L.filter(function(p){return p.st===0}).map(function(p){return{x:p.x,y:p.y,h:74}})}};

/* ================= 5 · NUBE: CORTAR Y PEGAR ================= */
K.pega={n:"Cortar y pegar",d:"Lo que quede en el recuadro se muda. Si eres tú, recuperas vida",
 ini:function(R,E){fase(E,0,4);E.x.w=184;E.x.h=122;RG.clip=[]},
 fin:function(){(RG.clip||[]).forEach(function(e){e.hide=0});RG.clip=[];RG.cp=null},
 tick:function(R,E){var X=E.x,q;
  if(X.f===0&&X.t>X.T){var P=pos(R);if(!P.length)return;q=P[F(M.random()*P.length)];var c=cumulo(R,q,230,80);if(!c||c.n<4){X.T+=1.6;return}X.x=rd(cl(c.x,130,R.map.W-130));X.y=rd(cl(c.y,120,R.map.H-120));fase(E,1,1.75)}
  else if(X.f===1&&X.t>X.T){RG.clip=[];R.E.forEach(function(e){if(!vivo(e)||e.boss||e.mini||ab(e.x-X.x)>X.w/2||ab(e.y-X.y)>X.h/2)return;e._cx=e.x-X.x;e._cy=e.y-X.y;e.stun=2;e.hide=9;RG.clip.push(e)});var s=sitio(R,9,15,60,[X])||{x:X.x,y:X.y};X.a=s.x;X.b=s.y;X.n=RG.clip.length;fase(E,2,.95)}
  else if(X.f===2&&X.t>X.T){var d=fz(R);RG.clip.forEach(function(e){if(e.dead)return;var x=X.a+e._cx*.6,y=X.b+e._cy*.6;if(!R.map.free(x,y)){var z=R.map.near(x,y);x=z[0];y=z[1]}e.x=x;e.y=y;e.hide=0;e.stun=2.2;pega(R,e,chico(e)?e.max*.45+9*d:44*d)});if(X.n>=10)premio(R,X.a,X.b,2,4);RG.clip=[];fase(E,3,.5)}
  else if(X.f===3&&X.t>X.T)fase(E,0,rnd(8,12))},
 yo:function(R,E,P,dt){var h=RG.hp5||(RG.hp5=[]);if((RG.hpt=(RG.hpt||0)-dt)<=0){RG.hpt=.5;h.push(P.hp);if(h.length>11)h.shift()}var c=RG.cp;if(!c)return;c.t+=dt;var k=mn(1,c.t/c.T),u=k*k*(3-2*k);P.x=c.x+(c.a-c.x)*u;P.y=c.y+(c.b-c.y)*u;P.inv=mx(P.inv,.35);if(k>=1){RG.cp=null;N.MAP.unstick(P);var v=rd(cl(mx.apply(null,h.concat(P.hp))-P.hp,P.max*.05,P.max*.3)),a=P.hp;P.hp=mn(P.max,P.hp+v);txt(R,P.x,P.y-54,"CTRL+Z","#2cf5ff");if(P.hp>a)txt(R,P.x,P.y-42,"+"+rd(P.hp-a),"#3dff7a");snd("curar")}},
 fx:function(R,E,p,s){var X=E.x,P=R.P;if(p)return;if(s===1)snd("aviso",{gap:.4});else if(s===2){snd("swing");N.G.shake(1.6);if(!P.down&&!R.over&&ab(P.x-X.x)<X.w/2&&ab(P.y-X.y)<X.h/2){var a=X.a+(P.x-X.x)*.35,b=X.b+(P.y-X.y)*.35;if(R.map&&!R.map.free(a,b)){a=X.a;b=X.b}RG.cp={x:P.x,y:P.y,a:a,b:b,t:0,T:.95}}}else if(s===3){snd("confirmar",{gap:.2});N.G.shake(3);for(var i=0;i<5;i++)N.G.burst(X.a+rnd(-50,50),X.b+rnd(-30,30),["#2cf5ff","#fff","#b78aff"][i%3],7)}},
 piso:function(g,E,t){var X=E.x,k,x,y,w,h;function marco(x,y,w,h,c){var i,o=F(t*14);for(i=0;i<w;i+=2)if(((i>>1)+o)%5<3){R2(g,x+i,y,2,2,c);R2(g,x+w-i,y+h,2,2,c)}for(i=0;i<h;i+=2)if(((i>>1)+o)%5<3){R2(g,x+w,y+i,2,2,c);R2(g,x,y+h-i,2,2,c)}}
  if(X.f===1){k=mn(1,X.t/(X.T*.55));k=k*(2-k);x=X.x-X.w/2;y=X.y-X.h/2;w=rd(X.w*k);h=rd(X.h*k);g.globalAlpha=.13+(X.t>X.T-.5&&F(t*12)%2?.16:0);R2(g,x,y,w,h,"#2cf5ff");g.globalAlpha=1;marco(rd(x),rd(y),w,h,"#ffffff")}
  else if(X.f===2){g.globalAlpha=.18;R2(g,X.x-X.w/2,X.y-X.h/2,X.w,X.h,"#07040f");g.globalAlpha=.12;R2(g,X.a-X.w*.3,X.b-X.h*.3,X.w*.6,X.h*.6,"#b78aff");g.globalAlpha=1;marco(rd(X.a-X.w*.3),rd(X.b-X.h*.3),rd(X.w*.6),rd(X.h*.6),"#d8c0ff")}},
 arriba:function(g,E,t){var X=E.x,k,x,y;if(X.f===1){k=mn(1,X.t/(X.T*.55));k=k*(2-k);g.drawImage(A.cursor(k>=1&&F(t*8)%2?1:0),rd(X.x-X.w/2+X.w*k)-6,rd(X.y-X.h/2+X.h*k)-3)}
  else if(X.f===2){k=mn(1,X.t/X.T);k=k*k*(3-2*k);x=X.x+(X.a-X.x)*k;y=X.y+(X.b-X.y)*k-sn(k*PI)*46;cen(g,A.portapapeles(F(t*8)%2),x,y);g.drawImage(A.cursor(0),rd(x)+12,rd(y)+4);txt0(g,X.n||0,x-14,y-34)}
  else if(X.f===3&&X.t<.3)g.drawImage(A.cursor(1),rd(X.a),rd(X.b));if(RG.cp){var P=N.R.P;pie(g,A.portapapeles(F(t*8)%2),P.x,P.y+8)}},
 luz:function(E,Q){var X=E.x;if(X.f===1)Q.push([X.x,X.y,110,"#2cf5ff",.22]);else if(X.f>1)Q.push([X.a,X.b,90,"#b78aff",.26])},
 meta:function(){return[]}};
function txt0(g,n,x,y){if(!n)return;var s="x"+n;if(window.ST&&ST.txt){ST.txt(g,s,rd(x)+1,rd(y)+1,"#07050e");ST.txt(g,s,rd(x),rd(y),"#ffffff")}}

/* ================= 6 · FERIA: BOLETOS ================= */
var JN=["MARTILLAZO!","TAZAS LOCAS!","BUUU!","TIRO AL BUG!"],JC=[6,5,4,6];
K.boletos={n:"Junta tus boletos",d:"Los bugs los sueltan. Gástalos en los juegos de la feria",
 ini:function(R,E){E.x.n=2;E.x.r=.6},
 mata:function(R,E,e){if(e.boss||R.boss)return;var n=e.elite||e.mini?4:M.random()<.1?1:0;while(n-->0&&E.B.length<26)E.B.push(nu(E,{x:rd(e.x+rnd(-10,10)),y:rd(e.y+rnd(-4,8))}))},
 tick:function(R,E,dt){var X=E.x,L=E.L,B=E.B,C=E.C,Q=E.P,i,p,q,c,d=fz(R);
  for(i=B.length-1;i>=0;i--){p=B[i];q=quien(R,p.x,p.y,40);if(q){var a=q[0]-p.x,b=q[1]-8-p.y,h=hy(a,b)||1;p.x+=a/h*230*dt;p.y+=b/h*230*dt;if(h<13){B.splice(i,1);X.n=mn(12,X.n+1);snd("ficha",{gap:.05,pitch:1.2})}}else if(p.t>45)B.splice(i,1)}
  X.r-=dt;if(L.length<2&&X.r<=0){X.r=1.5;var k=[0,1,2,3].filter(function(k){return!L.some(function(p){return p.k===k})&&k!==X.u});q=sitio(R,5,12,200,L);if(q&&k.length){k=k[F(M.random()*k.length)];L.push(p=nu(E,{x:q.x,y:q.y,k:k,c:JC[k]}));fx(E,p,0)}}
  for(i=L.length-1;i>=0;i--){p=L[i];if(p.st===0){if(lejos(R,p.x,p.y,500)){L.splice(i,1);continue}if(quien(R,p.x,p.y+12,36)){if(X.n>=p.c){X.n-=p.c;X.u=p.k;pon(E,p,1);C.push(nu(E,{k:"hzsd"[p.k],x:p.x,y:p.y}))}else if(!(p._z>R.t)){p._z=R.t+2.2;txt(R,p.x,p.y-92,"FALTAN "+(p.c-X.n),"#ff8ab0");snd("bloqueado",{gap:.4})}}}else if(p.t>(p.k===3?7:3.2)){L.splice(i,1);X.r=5}}
  for(i=C.length-1;i>=0;i--){c=C[i];
   if(c.k==="h"){c._a=(c._a||0)-dt;if(c._a<=0&&(c._n=c._n||0)<6){c._a=.5;c._n++;var P=pos(R),o=P[F(M.random()*P.length)],z=o&&cumulo(R,o,210,50);if(z)C.push(nu(E,{k:"m",x:z.x,y:z.y}))}if(c.t>3.4)C.splice(i,1)}
   else if(c.k==="m"){if(!c._p&&c.t>.42){c._p=1;bugs(R,c.x,c.y,54,function(e){if(e.boss)return pega(R,e,30*d);pega(R,e,60*d);e.stun=mx(e.stun||0,.8)})}if(c.t>.8)C.splice(i,1)}
   else if(c.k==="z"){c._a=(c._a||0)-dt;if(c._a<=0){c._a=.2;pos(R).forEach(function(q){bugs(R,q[0],q[1],42,function(e){pega(R,e,13*d);if(chico(e))empuja(e,q[0],q[1],210)})})}if(c.t>6.5)C.splice(i,1)}
   else if(c.k==="s"){pos(R).forEach(function(q){bugs(R,q[0],q[1],330,function(e){if(!e.boss&&!e.mini){e.fear=mx(e.fear||0,.4);if(M.random()<dt*.5)pega(R,e,16*d)}})});if(c.t>5)C.splice(i,1)}
   else{c._a=(c._a||0)-dt;if(c._a<=0&&Q.length<16){c._a=.15;var T=null,bd=350;R.E.forEach(function(e){if(!vivo(e))return;var h=hy(e.x-c.x,e.y-c.y);if(h<bd&&M.random()<.5){bd=h;T=e}});if(T){var g0=M.atan2(T.y-8-(c.y-40),T.x-c.x);Q.push(nu(E,{x:c.x,y:c.y-40,vx:rd(cs(g0)*330),vy:rd(sn(g0)*330)}));snd("disparo",{gap:.09,pitch:1.4,vol:.4})}}if(c.t>7)C.splice(i,1)}}
  for(i=Q.length-1;i>=0;i--){p=Q[i];p.x+=p.vx*dt;p.y+=p.vy*dt;var g1=0;bugs(R,p.x,p.y+8,15,function(e){if(!g1){g1=1;pega(R,e,26*d,p.vx*.3,p.vy*.3)}});if(g1||p.t>1.2)Q.splice(i,1)}},
 yo:function(R,E,P){if(E.C.some(function(c){return c.k==="z"}))P.inv=mx(P.inv,.12)},
 mul:function(P,o,E){if(E.C.some(function(c){return c.k==="z"}))o.spd*=1.18},
 fx:function(R,E,p,s){if(!p)return;if(s===0){snd("estrella",{gap:.4,vol:.5});N.G.burst(p.x,p.y-40,"#ffcf5a",10)}else if(s===1){snd("fanfarria",{gap:.4});txt(R,p.x-10,p.y-96,JN[p.k],"#ffcf5a");for(var i=0;i<3;i++)N.G.burst(p.x+rnd(-30,30),p.y-rnd(40,80),["#ff4f8a","#ffcf5a","#7ae8ff"][i],10)}},
 cosas:function(E,t,q){E.L.forEach(function(p){q(A.juego(p.k,F(t*(p.st?9:3))%2),p.x+(p.st?rd(sn(t*40)):0),p.y+8,p.y)});E.B.forEach(function(p){q(A.boleto(F(t*7+p.i)%4),p.x,p.y-3+rd(sn(t*4+p.i)*2),p.y)})},
 arriba:function(g,E,t){var X=E.x,P=N.R.P;E.L.forEach(function(p){if(p.st)return;for(var i=0;i<p.c;i++){var on=i<X.n,x=rd(p.x)-p.c*5+i*10,y=rd(p.y)-98;R2(g,x-1,y-1,10,9,"#07050e");R2(g,x,y,8,7,on?"#ff4f8a":"#2e2850");R2(g,x+2,y+2,4,3,on?"#ffcf5a":"#443c70")}});
  E.C.forEach(function(c){if(c.k==="m"){var k=c.t/.42;if(k<1){g.globalAlpha=.25+.3*k;elip(g,c.x,c.y,rd(46*k)+6,rd(24*k)+4,"#07040f");g.globalAlpha=1;pie(g,A.martillo(0),c.x+16,c.y-70*(1-k*k)-18)}else pie(g,A.martillo(1),c.x,c.y+4)}});
  E.P.forEach(function(p){cen(g,A.patin(F(t*12)%2),p.x,p.y)});if(E.C.some(function(c){return c.k==="z"}))pos(N.R).forEach(function(q){pie(g,A.taza(F(t*14)%4),q[0],q[1]+9+rd(sn(t*18)))});
  if(E.C.some(function(c){return c.k==="s"}))for(var i=0;i<6;i++){var a=t*1.4+i*TAU/6,r=70+sn(t*3+i)*12;g.globalAlpha=.8;cen(g,A.anima(i%4,F(t*6)%2),P.x+cs(a)*r,P.y-24+sn(a)*r*.6);g.globalAlpha=1}},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x,p.y-34,86,["#ff5a7a","#5ad8ff","#a86aff","#ffa04a"][p.k],.3])})},
 hud:function(E){return"Boletos: "+E.x.n},
 meta:function(E){return E.L.filter(function(p){return!p.st&&E.x.n>=p.c}).map(function(p){return{x:p.x,y:p.y,h:112}})}};

/* ================= 7 · PANTEÓN: LAS ÁNIMAS ================= */
K.animas={n:"Prende las velas",d:"Cada tumba suelta un ánima que pelea contigo. Junta tres",
 ini:function(R,E){E.x.n=.5;E.x.f=0;E.x.T=0;E.x.t=0},
 tick:function(R,E,dt){var X=E.x,L=E.L,C=E.C,i,p,q,d=fz(R);X.n-=dt;
  if(L.length<4&&X.n<=0){X.n=1.3;q=sitio(R,4,12,120,L);if(q){L.push(p=nu(E,{x:q.x,y:q.y,v:F(M.random()*3)}));fx(E,p,0)}}
  for(i=L.length-1;i>=0;i--){p=L[i];if(lejos(R,p.x,p.y,480)){L.splice(i,1);continue}if(p.st===0){q=quien(R,p.x,p.y+8,32);if(q&&C.length<5){pon(E,p,1);C.push(nu(E,{w:q[2],x:p.x,y:p.y,v:F(M.random()*4),a:M.random()*TAU}))}}else if(p.t>16)pon(E,p,0)}
  var G={};C.forEach(function(c){G[c.w]=(G[c.w]||0)+1});var H={};
  for(i=C.length-1;i>=0;i--){var c=C[i],h=pos(R).filter(function(z){return z[2]===c.w})[0];if(!h||c.t>17){C.splice(i,1);continue}H[c.w]=H[c.w]||0;var a=R.t*2.5+H[c.w]++*TAU/G[c.w],r=50+sn(c.t*2)*8,k=mn(1,c.t/.6);c.x+=(h[0]+cs(a)*r-c.x)*mn(1,dt*(4+k*14));c.y+=(h[1]+sn(a)*r*.66-c.y)*mn(1,dt*(4+k*14));
   bugs(R,c.x,c.y,21,function(e){if(e._an>R.t)return;e._an=R.t+.28;pega(R,e,14*d,(e.x-c.x)*4,(e.y-c.y)*4,"#8af0ff")})}
  if(X.f===0&&C.length>=3&&C.every(function(c){return c.t>1.1})){q=pos(R)[0]||[R.P.x,R.P.y];X.x=q[0]-300;X.y=q[1];C.length=0;fase(E,1,2)}
  else if(X.f===1){X.x+=310*dt;X.y+=((pos(R)[0]||[0,X.y])[1]-X.y)*mn(1,dt*2);R.E.forEach(function(e){if(!vivo(e)||e._pr>R.t||ab(e.x-X.x)>24||ab(e.y-X.y)>250)return;e._pr=R.t+1.2;pega(R,e,(e.boss?20:52)*d,190,0,"#ffcf7a");if(chico(e))e.stun=mx(e.stun||0,.6)});if(X.t>X.T)fase(E,0,0)}},
 fx:function(R,E,p,s){var X=E.x;if(!p){if(s===1){snd("campana");txt(R,R.P.x,R.P.y-56,"PROCESION!","#ffb84a");N.G.shake(2);R.P.hp=mn(R.P.max,R.P.hp+R.P.max*.08)}return}if(s===1){snd("curar",{gap:.1,pitch:.8});N.G.burst(p.x,p.y-24,"#ffb84a",14)}else if(s===0)N.G.burst(p.x,p.y-6,"#9a94c4",6)},
 piso:function(g,E,t){E.L.forEach(function(p){if(p.st===0)HI.aro(g,p.x,p.y+4,32,1,"#ffb84a",t);else{g.globalAlpha=.14;elip(g,p.x,p.y+4,40,20,"#ffb84a");g.globalAlpha=1}});var X=E.x;if(X.f===1)for(var j=0;j<26;j++){var y=X.y-240+j*19,x=X.x-az(j,F(t*3))*70;R2(g,x,y,3,2,j%2?"#ff9a1f":"#ffc62e")}},
 cosas:function(E,t,q){E.L.forEach(function(p){q(A.tumba(p.v,p.st===1),p.x,p.y+10,p.y+2)});var X=E.x;if(X.f===1)for(var j=0;j<9;j++){var y=X.y-220+j*55;q(A.anima(j%4,F(t*7+j)%2),X.x+sn(j*2)*14,y+rd(sn(t*8+j)*3),y)}},
 arriba:function(g,E,t){E.L.forEach(function(p){if(p.st===1)[-23,23].forEach(function(x){var h=5+F(t*9+x)%3;R2(g,p.x+x-2,p.y-9-h,5,h+2,"#ff8a2a");R2(g,p.x+x-1,p.y-9-h-1,3,h+2,"#ffc62e");R2(g,p.x+x,p.y-8-(h>>1),1,3,"#fff6d0")})});E.C.forEach(function(c){g.globalAlpha=.3;elip(g,c.x,c.y+2,11,5,"#07040f");g.globalAlpha=c.t>15?.35+.35*(F(t*10)%2):.92;pie(g,A.anima(c.v,F(t*6+c.i)%2),c.x,c.y-4+rd(sn(t*5+c.i)*3));g.globalAlpha=1})},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x,p.y-14,p.st?84:40,"#ffb84a",p.st?.4:.16])});E.C.forEach(function(c){Q.push([c.x,c.y-18,50,"#8af0ff",.3])});var X=E.x;if(X.f===1)for(var j=0;j<4;j++)Q.push([X.x,X.y-180+j*120,110,"#ffb84a",.3])},
 meta:function(E){return E.L.filter(function(p){return p.st===0}).map(function(p){return{x:p.x,y:p.y,h:72}})}};

/* ================= 8 · ARENA: LAS CUERDAS ================= */
function cuerdaIm(f){var id="cu"+f;if(RG[id])return RG[id];var c=document.createElement("canvas");c.width=164;c.height=58;var g=c.getContext("2d"),i,x,A0=[0,5,-4,3,-2][f];for(i=0;i<3;i++)for(x=0;x<140;x++){var u=x/139,y=9+i*13+sn(u*PI)*(A0*(1-i*.15)+1.4);g.fillStyle="#07050e";g.fillRect(12+x,rd(y)-1,1,5);g.fillStyle=["#ff3d4d","#fff6e8","#2a7af0"][i];g.fillRect(12+x,rd(y),1,3);g.fillStyle="rgba(255,255,255,.5)";g.fillRect(12+x,rd(y),1,1)}g.drawImage(A.esquinero(0),0,-2);g.drawImage(A.esquinero(1),138,-2);return RG[id]=c}
K.cuerdas={n:"Rebota en las cuerdas",d:"Córrele contra ellas y sales volando. A la tercera, silla",
 ini:function(R,E){E.x.n=.4},
 tick:function(R,E,dt){var L=E.L,X=E.x,i,j,p,q,c,d=fz(R),C=E.C,Q=E.P;X.n-=dt;
  if(L.length<4&&X.n<=0){X.n=1.1;q=sitio(R,4,11,130,L);/* el ring de la Arena ya trae sus cuerdas: adentro no se ponen más */if(q&&R.S.id==="arena"&&ab(q.x-R.map.W/2)<290&&ab(q.y-R.map.H/2)<215)q=null;if(q&&[-66,-33,33,66].every(function(k){return R.map.free(q.x+k,q.y)&&R.map.free(q.x+k,q.y-10)}))L.push(nu(E,{x:q.x,y:q.y,b:0}))}
  for(i=L.length-1;i>=0;i--){p=L[i];if(lejos(R,p.x,p.y,470)){L.splice(i,1);continue}p.b=mx(0,(p.b||0)-dt);for(j=0;j<R.E.length;j++){var e=R.E[j];if(!vivo(e)||e.boss||VU[e.t]||ab(e.x-p.x)>70||ab(e.y-p.y)>6)continue;if(hy(e.kx||0,e.ky||0)>120&&!(e._rb>R.t)){e._rb=R.t+.8;e.ky=-e.ky;e.stun=mx(e.stun||0,.7);p.b=.4;pega(R,e,16*d);snd("rebote",{gap:.12})}else if(!e.elite&&!e.mini)e.slow=mx(e.slow||0,.12)}}
  for(i=C.length-1;i>=0;i--){c=C[i];c.x+=c.vx*dt;c.y+=c.vy*dt;bugs(R,c.x,c.y,32,function(e){if(e._cu===c.i)return;e._cu=c.i;pega(R,e,34*d,c.vx*.7,c.vy*.7,"#ffe27a");if(chico(e))e.stun=mx(e.stun||0,.5)});if(c.t>.46)C.splice(i,1)}
  for(i=Q.length-1;i>=0;i--){p=Q[i];p.x+=p.vx*dt;p.y+=p.vy*dt;bugs(R,p.x,p.y+10,20,function(e){if(e._si===p.i)return;e._si=p.i;pega(R,e,40*d,p.vx*.6,p.vy*.6,"#ff8a1f")});if(p.t>.95)Q.splice(i,1)}},
 hace:function(R,E,o){var L=E.L;if(o.k==="r"){L.forEach(function(p){if(p.i===o.i)p.b=.5});E.C.push(nu(E,{x:+o.x||0,y:+o.y||0,vx:cl(+o.vx||0,-460,460),vy:cl(+o.vy||0,-460,460)}))}else if(o.k==="s")for(var i=0;i<8;i++){var a=i/8*TAU;E.P.push(nu(E,{x:+o.x||0,y:(+o.y||0)-12,vx:rd(cs(a)*270),vy:rd(sn(a)*230)}))}},
 yo:function(R,E,P,dt){if(P._rt>0){P._rt-=dt;N.MAP.move(P,P._rx*dt,P._ry*dt,5,3);P.inv=mx(P.inv,.15);if(M.random()<.6)N.G.spark(P.x,P.y-4,"#ffe27a",1)}P._rc=(P._rc||0)-dt;if(P._rc>0||P.down)return;var L=E.L.slice(),mp=R.map;if(R.S.id==="arena"){var cx=mp.W/2,cy=mp.H/2;L.push({x:cx,y:cy-176,w:150,i:-1},{x:cx,y:cy+178,w:150,i:-2},{x:cx-204,y:cy,v:1,w:118,i:-3},{x:cx+206,y:cy,v:1,w:118,i:-4})}
  for(var i=0;i<L.length;i++){var p=L[i],w=p.w||70,a=p.v?P.x-p.x:P.y-p.y,b=p.v?P.y-p.y:P.x-p.x,m=p.v?P.mx:P.my;if(ab(b)>w||ab(a)>(p.i<0?15:9)||ab(m)<.25||a*m>0&&ab(a)>3)continue;var s=m>0?-1:1,vx=p.v?s*430:P.mx*170,vy=p.v?P.my*150:s*400;P._rx=vx;P._ry=vy;P._rt=.42;P._rc=.6;p.b=.5;P._rn=R.t-(P._rl||-9)<3.4?(P._rn||0)+1:1;P._rl=R.t;snd("rebote",{pitch:.8+P._rn*.2});N.G.shake(2.4);accion(R,E,{k:"r",x:rd(P.x),y:rd(P.y),vx:vx,vy:vy,i:p.i});
   if(P._rn>=3){P._rn=0;txt(R,P.x,P.y-52,"SILLAZO!","#ff8a1f");snd("fanfarria",{gap:.4});N.G.shake(4);accion(R,E,{k:"s",x:rd(P.x),y:rd(P.y)})}else txt(R,P.x,P.y-50,P._rn===1?"BOING!":"OTRA!","#ffe27a");break}},
 mul:function(P,o){if(P._rt>0)o.spd*=.3},
 piso:function(g,E,t){E.L.forEach(function(p){g.globalAlpha=.3;elip(g,p.x,p.y+3,72,5,"#07040f");g.globalAlpha=1})},
 cosas:function(E,t,q){E.L.forEach(function(p){q(cuerdaIm(p.b>0?1+F((.5-p.b)*22)%4:0),p.x,p.y+6,p.y+2)})},
 arriba:function(g,E,t){E.P.forEach(function(p){cen(g,A.silla(F(t*16)%4),p.x,p.y)});var P=N.R.P;if(P._rt>0)for(var i=1;i<5;i++){g.globalAlpha=.5-i*.1;linea(g,P.x-P._rx*.02*i-8,P.y-14-P._ry*.02*i,P.x-P._rx*.02*i+8,P.y-14-P._ry*.02*i,"#ffe27a",2)}g.globalAlpha=1},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x-68,p.y-40,34,"#ff5a6a",.26],[p.x+68,p.y-40,34,"#5a9aff",.26])})},
 meta:function(E){return E.L.map(function(p){return{x:p.x,y:p.y,h:62}})}};

/* ================= 9 · TORTILLERÍA: A LA BANDA ================= */
K.bandas={n:"A la banda",d:"La banda arrastra a los bugs a la prensa. El botón la voltea",
 ini:function(R,E){E.x.n=.3},
 tick:function(R,E,dt){var L=E.L,X=E.x,i,j,p,q,e,d=fz(R),mp=R.map;X.n-=dt;
  if(L.length<2&&X.n<=0){X.n=1.4;q=sitio(R,4,12,230,L);if(q){var ok=1;for(i=-168;i<=168&&ok;i+=24)if(!mp.free(q.x+i,q.y)||!mp.free(q.x+i,q.y+18)||!mp.free(q.x+i,q.y-16))ok=0;if(ok){L.push(p=nu(E,{x:q.x,y:q.y,d:M.random()<.5?1:-1,n:0,g:0}));fx(E,p,0)}}}
  for(i=L.length-1;i>=0;i--){p=L[i];if(lejos(R,p.x,p.y,500)){L.splice(i,1);continue}p.g=mx(0,p.g-dt);p._z=(p._z||0)-dt;if(quien(R,p.x,p.y+44,24)){if(p._z<=0&&!p._o){p._o=1;p._z=.8;p.d=-p.d;p.b=(p.b||0)+1;fx(E,p,9)}}else p._o=0;
   var px=p.x+p.d*124;for(j=0;j<R.E.length;j++){e=R.E[j];if(!vivo(e)||e.boss||VU[e.t]||ab(e.y-p.y)>24)continue;var a=e.x-px;if(ab(a)<30){if(chico(e)){caeA(R,e,px,p.y+4);p.n++;p.g=.25;snd("golpe",{gap:.09,pitch:.6})}else if(!(e._mo>R.t)){e._mo=R.t+1.2;p.g=.3;pega(R,e,60*d,-p.d*240,0);snd("golpe",{gap:.1,pitch:.5})}}else if(ab(e.x-p.x)<102){e.x+=p.d*(e.elite||e.mini?40:104)*dt;e.y+=(p.y-e.y)*mn(1,dt*3)}}
   if(p.n>=12){p.n=0;E.B.push(nu(E,{x:rd(px-p.d*20),y:rd(p.y+42)}));snd("logro",{gap:.3})}}
  for(i=E.B.length-1;i>=0;i--){p=E.B[i];q=quien(R,p.x,p.y,30);if(q){X.e=(X.e||0)+1;X.ex=rd(q[0]);X.ey=rd(q[1]);E.B.splice(i,1)}else if(p.t>30)E.B.splice(i,1)}},
 ev:function(R,E,X){if(!mio(R,X.ex,X.ey))return;var P=R.P;P.hp=mn(P.max,P.hp+P.max*.12);P._ca=8;txt(R,P.x,P.y-52,"CALIENTITA!","#ffb84a");snd("curar");N.G.burst(P.x,P.y-20,"#ffe2a0",16)},
 /* a ti la prensa te da un solo apachurrón, te avienta afuera y te deja en paz tres segundos */
 yo:function(R,E,P,dt){if(P._ca>0)P._ca-=dt;if(P._pz>0){P._pz-=dt;return}if(P.roll>0||P.fly||P.down)return;E.L.forEach(function(p){if(ab(P.y-p.y)>17||P._pz>0)return;var px=p.x+p.d*124;if(ab(P.x-px)<24){if(!(P.inv>0))N.G.hurt(6,"la prensa");P._pz=3;txt(R,P.x,P.y-48,"AUCH!","#ffb84a");var u=P.y<p.y?-1:1;N.MAP.move(P,-p.d*8,u*34,5,3);snd("rebote")}else if(ab(P.x-p.x)<102)N.MAP.move(P,p.d*40*dt,0,5,3)})},
 mul:function(P,o){if(P._ca>0)o.dmg*=1.25},
 fx:function(R,E,p,s){if(!p)return;if(s===0)snd("caja",{gap:.5});else if(s===9){snd("apagador",{gap:.2});N.G.burst(p.x,p.y+34,"#ff5a4a",8)}},
 piso:function(g,E,t){E.L.forEach(function(p){g.globalAlpha=.32;elip(g,p.x,p.y+18,158,10,"#07040f");g.globalAlpha=1;var f=F(t*13)%4;g.save();if(p.d<0){g.translate(rd(p.x)*2,0);g.scale(-1,1)}g.drawImage(A.banda(f),rd(p.x)-100,rd(p.y)-19);g.restore()})},
 cosas:function(E,t,q){E.L.forEach(function(p){[-1,1].forEach(function(s){var on=s===p.d;q(HI.cosa("l_rodi",on?F(t*9)%2:0),p.x+s*128+(on&&p.g>0?rd(sn(t*70)*2):0),p.y+24,p.y+16)});q(A.boton(p._z>.3||p.b%2),p.x,p.y+56,p.y+44)});E.B.forEach(function(p){q(A.tortillon(F(t*2)%5===0),p.x,p.y+6+rd(sn(t*4)*2),p.y)})},
 arriba:function(g,E,t){E.L.forEach(function(p){for(var i=0;i<12;i++)R2(g,p.x-36+i*6,p.y-34,5,4,i<p.n?"#ffcf5a":"#2e2850")})},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x+p.d*128,p.y-10,64,"#ff8a3a",.32],[p.x,p.y+36,40,"#ff5a4a",.24])});E.B.forEach(function(p){Q.push([p.x,p.y-6,52,"#ffd98a",.4])})},
 meta:function(E){return E.B.length?E.B.map(function(p){return{x:p.x,y:p.y,h:44}}):E.L.map(function(p){return{x:p.x,y:p.y+44,h:38}})}};

/* ================= 10 · XOCHIMILCO: LA CHALUPA DEL MARIACHI =================
   Sola, te sigue por la orilla. Si caminas hacia ella te subes y la manejas tú; para bajarte, empuja hacia tierra. */
var AG=16;
function aguas(m){if(m._ag)return m._ag;var w=F(m.W/AG),h=F(m.H/AG),O=new Uint8Array(w*h),i,j,a,b,ok;for(j=0;j<h;j++)for(i=0;i<w;i++){ok=1;for(a=-34;a<=34&&ok;a+=17)for(b=-8;b<=12;b+=10){var x=i*AG+8+a,y=j*AG+8+b;if(x<4||y<20||x>m.W-4||y>m.H-8||m.cell(x,y)!==2){ok=0;break}}O[j*w+i]=ok}return m._ag={w:w,h:h,O:O}}
function celda(G,x,y){return F(y/AG)*G.w+F(x/AG)}
function ruta(G,s,e){/* por agua, de s a e */var D=new Int32Array(G.w*G.h).fill(-1),Q=new Int32Array(G.w*G.h),q=0,n=1,c,k,V4=[1,-1,G.w,-G.w];Q[0]=e;D[e]=0;while(q<n){c=Q[q++];if(c===s)break;var x=c%G.w;for(k=0;k<4;k++){var z=c+V4[k];if(z<0||z>=D.length||ab(z%G.w-x)>1||D[z]>=0||!G.O[z])continue;D[z]=D[c]+1;Q[n++]=z}}return D[s]<0?null:D}
K.mariachi={n:"Súbete a la chalupa",d:"Cerca del mariachi atacas más rápido y los bugs bailan. Empuja hacia ella desde la orilla para manejarla",
 ini:function(R,E){E.x.n=0;E.x.v=0;E.x.o=0},
 fin:function(R){baja(R,R.P)},
 tick:function(R,E,dt){var X=E.x,G=aguas(R.map),q=pos(R)[0],i,b=-1,bd=300;if(!q)return;X.n-=dt;
  if(X.v&&X.sT>R.t){/* alguien la trae */var vx=X.sx*96,vy=X.sy*76,ux=X.x+vx*dt,uy=X.y+vy*dt;if(G.O[celda(G,ux,X.y)]){X.x=ux;X.vx=vx}else X.vx=0;if(G.O[celda(G,X.x,uy)]){X.y=uy;X.vy=vy}else X.vy=0;if(ab(vx)>8)X.fl=vx<0?1:0;E._D=null;X.n=1.2;X.ab=1}
  else{X.ab=0;if(X.n<=0){X.n=.8;for(i=0;i<G.O.length;i++)if(G.O[i]){var d=hy(i%G.w*AG+8-q[0],(F(i/G.w)*AG+8-q[1])*1.1);if(d<bd){bd=d;b=i}}
    if(b<0){X.v=0}else{var bx=b%G.w*AG+8,by=F(b/G.w)*AG+8,le=hy(X.x-q[0],X.y-q[1]);if(!X.v||le>560){X.x=bx;X.y=by;X.v=1;X.t=0;E._D=null;fx(E,null,1)}else{var s=celda(G,X.x,X.y);E._D=G.O[s]?ruta(G,s,b):null;if(!E._D&&bd<200&&le>260){X.x=bx;X.y=by;X.t=0;fx(E,null,1)}}}}
   if(X.v&&E._D){var c=celda(G,X.x,X.y),bn=c,bv=E._D[c];[1,-1,G.w,-G.w].forEach(function(k){var v=E._D[c+k];if(v>=0&&(bv<0||v<bv)){bv=v;bn=c+k}});var tx=bn%G.w*AG+8,ty=F(bn/G.w)*AG+8,a=tx-X.x,h=ty-X.y,D=hy(a,h);if(D>2){X.vx=a/D*58;X.vy=h/D*46;X.x+=X.vx*dt;X.y+=X.vy*dt}else X.vx=X.vy=0;if(ab(X.vx)>20)X.fl=X.vx<0?1:0}else X.vx=X.vy=0}
  if(X.v){bugs(R,X.x,X.y,170,function(e){if(!e.boss&&!e.mini){e.slow=mx(e.slow||0,.12);e._ba=R.t+.2}});if(pos(R).some(function(q){return hy(q[0]-X.x,q[1]-X.y)<165})){X.o+=dt;if(X.o>=24){X.o=0;txt(R,q[0],q[1]-54,"OTRA! OTRA!","#ffcf5a");premio(R,q[0],q[1]+8,5,9,1);snd("victoria")}}}},
 hace:function(R,E,o){if(o.k==="t"){E.x.sx=cl(+o.a||0,-1,1);E.x.sy=cl(+o.b||0,-1,1);E.x.sT=R.t+.4}},
 yo:function(R,E,P,dt){var X=E.x,d=hy(P.x-X.x,P.y-X.y),mv=hy(P.mx,P.my);P._mu=X.v&&d<165?1:0;if(P._mu&&!P.down&&(P._mh=(P._mh||0)+dt)>1){P._mh=0;P.hp=mn(P.max,P.hp+P.max*.006)}
  if(!P._ab){/* para subir hay que empujar contra la orilla, hacia ella: así nadie se sube sin querer */var hac=X.v&&!P.down&&d<76&&mv>.3&&P.moving&&!(P._abT>R.t)&&(d<26||(P.mx*(X.x-P.x)+P.my*(X.y-P.y))/d/mv>.45)&&R.map.cell(P.x+P.mx/mv*15,P.y+P.my/mv*15)===2;P._ae=hac?(P._ae||0)+dt:mx(0,(P._ae||0)-dt*2);
   if(P._ae>.28){P._ab=1;P._abt=0;P._de=0;P._ae=0;txt(R,P.x,P.y-50,"A BORDO!","#ffcf5a");snd("salto")}return}
  P._abt+=dt;if(!X.v||P.down||P._abt>1&&d>150){baja(R,P);return}
  if(P._abt>PAS){/* se acabó la tanda */txt(R,P.x,P.y-50,"FIN DE LA TANDA","#ffcf5a");baja(R,P,7);return}
  P.x+=(X.x-(X.fl?-26:26)-P.x)*mn(1,dt*16);P.y+=(X.y-10-P.y)*mn(1,dt*16);P.pull=null;
  var on=P.moving&&mv>.2;if((P._st=(P._st||0)-dt)<=0){P._st=.1;accion(R,E,{k:"t",a:on?rd(P.mx*100)/100:0,b:on?rd(P.my*100)/100:0})}
  /* tierra enfrente: si insistes, saltas */var tx=0,ty=0,ok=0;if(on)for(var r=34;r<=78&&!ok;r+=11){tx=P.x+P.mx/mv*r;ty=P.y+P.my/mv*r;if(R.map.free(tx,ty)&&R.map.free(tx+P.mx/mv*8,ty+P.my/mv*8))ok=1}
  P._de=ok?P._de+dt:0;if(P._de>.32){P._ab=0;P._abT=R.t+1.4;P.x=tx;P.y=ty;N.MAP.unstick(P);P.inv=mx(P.inv,.5);snd("salto",{pitch:1.2});N.G.burst(P.x,P.y,"#8ff0ff",10)}
  if(P._ab){/* va parado en la cubierta: no camina en su sitio */P.moving=false;if(/^(run|arr|fre|vue)$/.test(P.an)){P.an="idle";P.anT=0}}},
 mul:function(P,o){if(P._mu)o.cd*=.72},
 eco:function(E,dt){var X=E.x;X.x+=(X.vx||0)*dt;X.y+=(X.vy||0)*dt},
 fx:function(R,E,p,s){if(!p&&s===1)snd("fanfarria",{gap:2,vol:.6})},
 piso:function(g,E,t){var X=E.x;if(!X.v)return;for(var i=0;i<60;i++){var a=i/60*TAU+t*.25;if(i%5<3)R2(g,X.x+cs(a)*165,X.y+sn(a)*127,3,2,i%2?"#ffcf5a":"#ff8ac0")}if(hy(X.vx||0,X.vy||0)>10)for(i=0;i<8;i++){var k=(t*1.6+i/8)%1,q=X.fl?1:-1;g.globalAlpha=1-k;R2(g,X.x+q*(50+k*46),X.y+12+(i%2?1:-1)*(3+k*12),6,2,"#bff4ff")}g.globalAlpha=1},
 cosas:function(E,t,q){var X=E.x;if(!X.v)return;q(chalupa(F(t*2)%2,X.fl,X.ab),X.x,X.y+18+rd(sn(t*2)*1.4),X.y-4)},
 arriba:function(g,E,t){var X=E.x,R=N.R,P=R.P;if(!X.v)return;var i;if(P._ab||pos(R).some(function(q){return ab(q[0]-X.x)<44&&ab(q[1]-X.y)<16&&R.map.cell(q[0],q[1])===2})){var im=chalupa(0,X.fl);g.drawImage(im,0,50,124,36,rd(X.x)-62,rd(X.y+18+rd(sn(t*2)*1.4))-36,124,36)}for(i=0;i<6;i++){var k=(t*.5+i/6)%1,x=X.x-40+az(i,F(t*.5+i/6))*80+sn(t*3+i)*7;g.globalAlpha=(1-k)*.95;cen(g,A.nota(i),x,X.y-50-k*56)}g.globalAlpha=1;if(P._mu&&!P._ab)HI.aro(g,P.x,P.y+2,17,X.o/24,"#ffcf5a",t);if(P._ab)HI.aro(g,X.x,X.y+16,62,1-P._abt/PAS,P._abt>PAS-2.5?"#ff5a6a":"#8ff0ff",t);else if(P._ae>0)HI.aro(g,P.x,P.y+2,15,P._ae/.28,"#8ff0ff",t);R.E.forEach(function(e,j){if(e._ba>R.t&&j%3===0)cen(g,A.nota(j),e.x+sn(t*6+j)*4,e.y-(e.h||16)-12-(t*8+j)%6)})},
 luz:function(E,Q){var X=E.x;if(X.v)Q.push([X.x,X.y-20,150,"#ffc86a",.34])},
 meta:function(E){var X=E.x;return X.v&&!N.R.P._ab?[{x:X.x,y:X.y,h:76}]:[]}};
var PAS=9;
function baja(R,P,esp){if(!P||!P._ab)return;P._ab=0;P._abT=R.t+(esp||1.5);N.MAP.unstick(P);P.inv=mx(P.inv,.6)}
function chalupa(f,fl,q){/* q: hay alguien a bordo, el primer músico le deja su lugar */var id="ch"+f+(fl?1:0)+(q?1:0);if(RG[id])return RG[id];var c=document.createElement("canvas");c.width=124;c.height=86;var g=c.getContext("2d");if(fl){g.translate(124,0);g.scale(-1,1)}
 var s=new PX.S(124,86,{m:"#c84a3a",b:"#ffcf5a",a:"#22b4a6",k:"#2a1a3a",r:"#ff4f8a",v:"#3dbb5a",w:"#fff4e0"});s.tx={m:"madera"};s.poly([4,54,120,54,106,74,18,74],"m",function(x,y){return y<58?3:x>92?1:2});s.poly([4,54,120,54,118,58,6,58],"b",function(x){return x<60?3.4:2});for(var i=0;i<7;i++)s.poly([16+i*14,60,22+i*14,66,16+i*14,71,10+i*14,66],i%2?"b":"a",i<4?3:2);
 s.cap(12,54,12,20,1.8,"b",3);s.cap(112,54,112,20,1.8,"b",1.6);s.cap(12,20,40,9,2.2,"v",3);s.cap(40,9,84,9,2.2,"v",2.4);s.cap(84,9,112,20,2.2,"v",1.6);for(i=0;i<13;i++){var u=i/12,x=12+u*100,y=20-sn(u*PI)*12.4;s.ell(x,y,4.2,4,["r","b","w"][i%3],PX.sph(x-1.4,y-1.6,5,5,.2));s.ell(x,y,1.3,1.3,"b",3)}var im=s.render({});
 for(i=q?1:0;i<3;i++)g.drawImage(A.musico(i,(f+i)%2),18+i*29,17);g.drawImage(im,0,0);return RG[id]=c}

/* ================= 11 · ESTADIO: EL BALONAZO ================= */
K.balon={n:"El balonazo",d:"Pégale corriendo: aplasta bugs. Si lo metes, la porra ayuda",
 ini:function(R,E){var q=sitio(R,3,6,0)||{x:R.P.x+60,y:R.P.y};E.x.x=q.x;E.x.y=q.y;E.x.vx=E.x.vy=0;E.x.r=0;E.x.n=0;E.x.z=0},
 tick:function(R,E,dt){var X=E.x,L=E.L,m=R.map,d=fz(R),q;if(X.z>0){X.z-=dt;if(X.z<=0){q=sitio(R,3,7,0);if(q){X.x=q.x;X.y=q.y}X.vx=X.vy=0;L.length=0}return}
  if(!L.length){q=sitio(R,8,14,0);if(q)L.push(nu(E,{x:q.x,y:q.y}))}
  if(lejos(R,X.x,X.y,520)){X.z=.1;return}
  pos(R).forEach(function(o){var a=X.x-o[0],b=X.y-o[1],h=hy(a,b);if(h<26){h=h||1;X.vx=a/h*330;X.vy=b/h*330;X.x=o[0]+a/h*27;X.y=o[1]+b/h*27;X.pa=(X.pa||0)+1;snd("golpe",{gap:.15,pitch:1.1})}});
  var v=hy(X.vx,X.vy),nx=X.x+X.vx*dt,ny=X.y+X.vy*dt,k=M.exp(-.95*dt);X.vx*=k;X.vy*=k;if(!m.free(nx,X.y)||nx<44||nx>m.W-44){X.vx*=-.85;nx=X.x;if(v>90)snd("rebote",{gap:.15})}if(!m.free(nx,ny)||ny<60||ny>m.H-50){X.vy*=-.85;ny=X.y;if(v>90)snd("rebote",{gap:.15})}X.r+=hy(nx-X.x,ny-X.y)/7;X.x=nx;X.y=ny;
  if(v>70)bugs(R,X.x,X.y,28,function(e){if(e._bl>R.t)return;e._bl=R.t+.45;pega(R,e,(e.boss?14:.13*v)*d,X.vx*.8,X.vy*.8,"#ffffff");X.vx*=.97;X.vy*=.97;if(chico(e))e.stun=mx(e.stun||0,.4)});else bugs(R,X.x,X.y,24,function(e){var a=X.x-e.x,b=X.y-e.y,h=hy(a,b)||1;X.vx+=a/h*34*dt*6;X.vy+=b/h*34*dt*6});
  var p=L[0];if(p){if(lejos(R,p.x,p.y,560)){L.length=0;return}var a=p.x-X.x,b=p.y-X.y,h=hy(a,b);if(h<84&&h>1){X.vx+=a/h*170*dt;X.vy+=b/h*170*dt}if(ab(a)<34&&ab(b)<20){X.n++;X.x=p.x;X.y=p.y-6;X.vx=X.vy=0;X.z=1.7;pon(E,p,1);var P=pos(R)[0]||[X.x,X.y];bugs(R,P[0],P[1],380,function(e){pega(R,e,(e.boss?18:30)*d);if(chico(e)){empuja(e,P[0],P[1],300);e.stun=mx(e.stun||0,.9)}});R.G.forEach(function(o){if(hy(o.x-P[0],o.y-P[1])<460)o.fly=1});if(X.n%3===0){premio(R,p.x,p.y+26,8,10,1);txt(R,P[0],P[1]-58,"TRIPLETA!","#ffcf5a")}else premio(R,p.x,p.y+26,3,5)}}},
 eco:function(E,dt){var X=E.x;if(!(X.z>0)){X.x+=X.vx*dt;X.y+=X.vy*dt;X.r+=hy(X.vx,X.vy)*dt/7}},
 fx:function(R,E,p,s){if(p&&s===1){snd("victoria");N.G.shake(5);txt(R,p.x,p.y-72,"GOOOL!","#3dff7a");for(var i=0;i<5;i++)N.G.burst(p.x+rnd(-36,36),p.y-rnd(10,56),["#3dff7a","#ffffff","#ff4d6a","#ffcf5a","#5ad8ff"][i],12);N.G.ring&&N.G.ring(R.P.x,R.P.y,180,"#3dff7a")}},
 piso:function(g,E,t){var X=E.x;E.L.forEach(function(p){g.globalAlpha=.2;elip(g,p.x,p.y+4,46,22,"#3dff7a");g.globalAlpha=1;HI.aro(g,p.x,p.y+4,50,p.st?1:0,"#3dff7a",t)});if(!(X.z>0&&E.L.length&&E.L[0].st)){g.globalAlpha=.4;elip(g,X.x,X.y+2,17,7,"#07050e");g.globalAlpha=1;if(hy(X.vx,X.vy)<40)HI.aro(g,X.x,X.y+2,24,0,"#fff",t)}},
 cosas:function(E,t,q){var X=E.x;E.L.forEach(function(p){q(HI.cosa("l_porte",p.st),p.x,p.y+8,p.y-10)});q(A.balon(((F(X.r*1.6)%8)+8)%8),X.x,X.y+6-(hy(X.vx,X.vy)>200?rd(ab(sn(X.r))*5):0),X.y)},
 arriba:function(g,E,t){var X=E.x,p=E.L[0];if(p&&!p.st)for(var i=0;i<3;i++)R2(g,p.x-14+i*10,p.y-66,8,6,i<X.n%3?"#3dff7a":"#2e2850")},
 luz:function(E,Q){var X=E.x;Q.push([X.x,X.y-10,54,"#ffffff",.24]);E.L.forEach(function(p){Q.push([p.x,p.y-20,80,"#3dff7a",.3])})},
 meta:function(E){var X=E.x,P=N.R.P;return X.z>0?[]:hy(P.x-X.x,P.y-X.y)>80?[{x:X.x,y:X.y,h:52}]:E.L.map(function(p){return{x:p.x,y:p.y,h:76}})}};

/* ================= 12 · PIRÁMIDE: TRAMPAS VIEJAS ================= */
var TL=154;
K.trampas={n:"Trampas viejas",d:"Pisa la losa y las cabezas disparan. Quítate del camino",
 ini:function(R,E){E.x.n=.4},
 tick:function(R,E,dt){var L=E.L,X=E.x,i,p,q,d=fz(R);X.n-=dt;if(L.length<3&&X.n<=0){X.n=1.2;q=sitio(R,4,12,120,L);if(q&&[-TL,-110,-60,60,110,TL].every(function(k){return R.map.free(q.x+k,q.y)}))L.push(nu(E,{x:q.x,y:q.y,n:0}))}
  for(i=L.length-1;i>=0;i--){p=L[i];if(p.st===0){if(lejos(R,p.x,p.y,480)){L.splice(i,1);continue}var h=quien(R,p.x,p.y+2,24);if(!h)bugs(R,p.x,p.y,16,function(e){if((e.elite||e.mini||e.beh==="tank")&&!(e._tr>R.t)){e._tr=R.t+8;h=1}});if(h)pon(E,p,1)}
   else if(p.st===1){if(p.t>.55){p.n=0;pon(E,p,2)}}
   else if(p.st===2){if(p.t>p.n*.11&&p.n<8){p.n++;R.E.forEach(function(e){if(!vivo(e)||ab(e.y-p.y)>19||ab(e.x-p.x)>TL-10)return;pega(R,e,(e.boss?5:15)*d,(p.n%2?1:-1)*60,0,"#7affd8")});snd("disparo",{gap:.06,pitch:.7,vol:.5})}if(p.t>1.35)pon(E,p,3)}
   else if(p.t>9)pon(E,p,0)}},
 yo:function(R,E,P){E.L.forEach(function(p){if(p.st===2&&p.t>.12&&p.t<1.1&&ab(P.y-p.y)<13&&ab(P.x-p.x)<TL-16&&!(P.inv>0)&&!(P.roll>0)&&!(P._dz>R.t)){P._dz=R.t+3;N.G.hurt(5,"los dardos")}})},
 fx:function(R,E,p,s){if(!p)return;if(s===1){snd("aviso",{gap:.3});N.G.burst(p.x,p.y,"#ffe08a",10);N.G.shake(1.5)}else if(s===0)snd("mover",{gap:.4,pitch:.7})},
 piso:function(g,E,t){E.L.forEach(function(p){var on=p.st===1||p.st===2;if(on){g.globalAlpha=p.st===1?.16+.14*(F(t*14)%2):.12;R2(g,p.x-TL+16,p.y-15,TL*2-32,30,p.st===1?"#ff5a3a":"#7affd8");g.globalAlpha=1}for(var i=-5;i<=5;i++)if(ab(i)>0){R2(g,p.x+i*24-3,p.y-17,6,2,on?"#ff8a5a":"#6a5a4a");R2(g,p.x+i*24-3,p.y+15,6,2,on?"#ff8a5a":"#6a5a4a")}cen(g,A.losa(p.st!==0),p.x,p.y);if(p.st===0)HI.aro(g,p.x,p.y+1,30,1,"#2ac8a0",t)})},
 cosas:function(E,t,q){E.L.forEach(function(p){var on=p.st===1||p.st===2,z=p.st===1?rd(sn(t*60)):0;q(A.cabeza(on),p.x-TL-8+z,p.y+16,p.y+12);q(A.cabeza(on),p.x+TL+8+z,p.y+16,p.y+12)})},
 arriba:function(g,E,t){var im=A.dardo();E.L.forEach(function(p){if(p.st!==2)return;for(var k=0;k<8;k++){var u=(p.t-k*.11)/.3;if(u<0||u>1)continue;var x=(u*2-1)*(TL-20),y=p.y-10+(k%3-1)*8;if(k%2){g.save();g.translate(rd(p.x-x),0);g.scale(-1,1);g.drawImage(im,-14,rd(y)-5);g.restore()}else g.drawImage(im,rd(p.x+x)-14,rd(y)-5)}})},
 luz:function(E,Q){E.L.forEach(function(p){var on=p.st===1||p.st===2;Q.push([p.x,p.y,on?80:44,on?"#ff7a4a":"#2ac8a0",.26]);if(on)Q.push([p.x-TL,p.y-20,60,"#ff5a3a",.34],[p.x+TL,p.y-20,60,"#ff5a3a",.34])})},
 meta:function(E){return E.L.filter(function(p){return p.st===0}).map(function(p){return{x:p.x,y:p.y,h:34}})}};

/* ================= 13 · LABORATORIO: EL CULTIVO ================= */
if(!EN.E.rgnuc){N.EST.rgnuc=[1,0,0,17,10,"quieto"];EN.E.rgnuc={n:"Núcleo del cultivo",beh:"Truénalo y el gel se seca.",tipo:"Regla",w:56,h:56,pal:{},oculto:1,draw:function(s,f){A.nucleoDib(s,f)}}}
function gelR(p,a){return p.r*(.86+.08*sn(a*3+p.i*2.1)+.06*sn(a*5+p.i*1.3))}
function enGel(p,x,y){var a=x-p.x,b=(y-p.y)*1.55;return p.st<2&&hy(a,b)<gelR(p,M.atan2(b,a))}
function gelIm(i,r){var s=mx(1,rd(r/5)),v=i%4,id="gel"+v+"_"+s;if(RG[id])return RG[id];var R0=s*5,W=R0*2+8,H=rd(W/1.55)+4,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d"),im=g.createImageData(W,H),D=im.data,x,y,p={r:R0,i:v};for(y=0;y<H;y++)for(x=0;x<W;x++){var a=x-W/2,b=(y-H/2)*1.55,an=M.atan2(b,a),d=hy(a,b)/gelR(p,an);if(d>1)continue;var l=-a*.6-b*.8,q=az(F(x/2)+v*31,F(y/2)),C=d>.95?[14,58,44]:d>.87?(l>0?[150,255,130]:[34,120,74]):d>.8&&l>R0*.4?[214,255,190]:q>.965?[180,255,150]:q>.9?[70,196,104]:(b>R0*.3||d>.7)?[30,132,78]:[42,158,90],k=(y*W+x)*4;D[k]=C[0];D[k+1]=C[1];D[k+2]=C[2];D[k+3]=d>.87?245:206}g.putImageData(im,0,0);return RG[id]=c}
K.cultivo={n:"El cultivo crece",d:"El gel te frena y cura a los bugs. Truena el núcleo para secarlo",
 ini:function(R,E){E.x.n=.6},
 fin:function(R,E){E.L.forEach(function(p){if(p._e&&!p._e.dead)p._e.dead=1})},
 tick:function(R,E,dt){var L=E.L,X=E.x,i,p,q,e,d=fz(R);X.n-=dt;if(L.length<(R.t<240?1:2)&&X.n<=0){q=sitio(R,6,11,220,L);X.n=2;if(q){e=N.G.spawn("rgnuc",q.x,q.y,{force:1,spd:0,dmg:0});if(e){e.hp=e.max=150*d*(1+.4*(R.pl-1));e.mod=null;e.ver=0;e.quieto=1;p=nu(E,{x:q.x,y:q.y,r:16});p._e=e;L.push(p);fx(E,p,0)}}}
  for(i=L.length-1;i>=0;i--){p=L[i];e=p._e;if(p.st===2){if(p.t>.9){L.splice(i,1);X.n=mx(X.n,8)}continue}
   if(e.dead||R.E.indexOf(e)<0){R.E.forEach(function(b){if(vivo(b)&&!b.boss&&enGel(p,b.x,b.y)){pega(R,b,44*d,0,0,"#8aff6a");if(chico(b))b.stun=mx(b.stun||0,1.2)}});E.B.push(nu(E,{x:p.x,y:p.y+6}));premio(R,p.x,p.y+8,3,6,M.random()<.25);pon(E,p,2);continue}
   if(lejos(R,p.x,p.y,560)){e.dead=1;L.splice(i,1);continue}
   p.r=mn(104,p.r+dt*(4.4+R.t*.003));if((p._c=(p._c||0)+dt)>.5){p._c=0;R.E.forEach(function(b){if(vivo(b)&&!b.boss&&enGel(p,b.x,b.y)&&b.hp<b.max)b.hp=mn(b.max,b.hp+b.max*.05)})}if(p.r>70&&(p._s=(p._s||0)+dt)>6){p._s=0;for(var k=0;k<3;k++)bicho(R,p.x+rnd(-40,40),p.y+rnd(-20,24),"nanobot")}}
  for(i=E.B.length-1;i>=0;i--){p=E.B[i];q=quien(R,p.x,p.y,30);if(q){E.C.push(nu(E,{w:q[2],x:q[0],y:q[1]}));E.B.splice(i,1);snd("curar");txt(R,q[0],q[1]-52,"VACUNA!","#7af0ff")}else if(p.t>30)E.B.splice(i,1)}
  for(i=E.C.length-1;i>=0;i--){p=E.C[i];q=pos(R).filter(function(z){return z[2]===p.w})[0];if(!q||p.t>7){E.C.splice(i,1);continue}p.x=q[0];p.y=q[1];if((p._a=(p._a||0)-dt)<=0){p._a=.7;R.FX.push({ring:1,x:p.x,y:p.y-8,r:84,t:.35,T:.35,c:"#7af0ff",grow:1});bugs(R,p.x,p.y,86,function(e){pega(R,e,16*d,0,0,"#7af0ff");if(chico(e))empuja(e,p.x,p.y,130)})}}},
 eco:function(E,dt){E.L.forEach(function(p){if(p.st<2)p.r=mn(104,p.r+dt*4.6)})},
 yo:function(R,E,P){P._ge=!P.fly&&E.L.some(function(p){return enGel(p,P.x,P.y)})?1:0;if(P._ge&&(P.mx||P.my)&&M.random()<.12)N.G.spark(P.x,P.y,"#8aff6a",1)},
 mul:function(P,o){if(P._ge)o.spd*=.64},
 fx:function(R,E,p,s){if(!p)return;if(s===0)snd("glitch",{gap:.5,vol:.4});else if(s===2){snd("estalla",{gap:.2});N.G.shake(3);for(var i=0;i<6;i++)N.G.burst(p.x+rnd(-60,60),p.y+rnd(-30,30),i%2?"#8aff6a":"#c8ff8a",8)}},
 piso:function(g,E,t){E.L.forEach(function(p){var im=gelIm(p.i,p.r),k=p.st===2?1-p.t/.9:1;g.globalAlpha=mx(0,k)*.9;cen(g,im,p.x,p.y+2);if(p.st<2)for(var i=0;i<7;i++){var u=(t*.5+az(i,p.i))%1,a=az(i+9,p.i)*TAU,r=p.r*.7*az(i+3,p.i),x=p.x+cs(a)*r,y=p.y+sn(a)*r/1.55;if(u<.8)elip(g,x,y,rd(1+u*4),mx(1,rd(u*3)),"#8aff6a");else{R2(g,x-5,y,2,1,"#d8ffc0");R2(g,x+4,y,2,1,"#d8ffc0")}}g.globalAlpha=1})},
 cosas:function(E,t,q){E.B.forEach(function(p){q(A.anticuerpo(F(t*4)%2),p.x,p.y+2+rd(sn(t*4)*3),p.y)})},
 arriba:function(g,E,t){E.C.forEach(function(p){for(var i=0;i<4;i++){var a=t*3+i*TAU/4;cen(g,A.anticuerpo(F(t*6+i)%2),p.x+cs(a)*26,p.y-20+sn(a)*13)}})},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x,p.y,p.r+20,"#5aff7a",.24])});E.B.forEach(function(p){Q.push([p.x,p.y-8,50,"#7af0ff",.4])})},
 meta:function(E){return E.B.length?E.B.map(function(p){return{x:p.x,y:p.y,h:36}}):E.L.filter(function(p){return p.st<2}).map(function(p){return{x:p.x,y:p.y,h:66}})}};

/* ================= 14 · PLANTA: TIENDE EL CABLE ================= */
function dseg(x,y,a,b,c,d){var vx=c-a,vy=d-b,t=cl(((x-a)*vx+(y-b)*vy)/(vx*vx+vy*vy||1),0,1);return hy(x-a-vx*t,y-b-vy*t)}
function dentro(x,y,L){var r=false,i,j;for(i=0,j=L.length-1;i<L.length;j=i++){var a=L[i],b=L[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)r=!r}return r}
K.cables={n:"Tiende el cable",d:"Toca un poste y jala la corriente a otro. Encierra a los bugs",
 ini:function(R,E){E.x.n=.4;E.x.a=0;RG.ch=[]},
 tick:function(R,E,dt){var L=E.L,X=E.x,C=E.C,i,p,q,d=fz(R);X.n-=dt;function de(id){return L.filter(function(p){return p.i===id})[0]}
  if(L.length&&L.every(function(p){return lejos(R,p.x,p.y,430)})){L.length=0;C.length=0;X.a=0;RG.ch=[]}
  if(!L.length&&X.n<=0){X.n=1;var o=pos(R)[0];if(o)HI.sitios(R,5,4,11,{x:o[0],y:o[1],sep:112}).forEach(function(q){p=nu(E,{x:q[0],y:q[1]});L.push(p);fx(E,p,0)})}
  var h=X.a&&de(X.a);if(X.a){q=pos(R).filter(function(z){return z[2]===X.w})[0];if(!h||!q){X.a=0;RG.ch=[]}else{X.x=rd(q[0]);X.y=rd(q[1]);if(hy(q[0]-h.x,q[1]-h.y)>300){X.a=0;RG.ch=[];txt(R,q[0],q[1]-50,"SE ZAFO!","#ff8a8a");snd("error",{gap:.3})}}}
  L.forEach(function(p){var c=quien(R,p.x,p.y+6,27);if(c&&!p._z){if(!X.a){X.a=p.i;X.w=c[2];RG.ch=[p.i];fx(E,p,5)}else if(p.i!==X.a&&c[2]===X.w){h=de(X.a);C.push(nu(E,{k:"l",a:h.i,b:p.i,x:h.x,y:h.y,c:p.x,d:p.y}));var k=RG.ch.indexOf(p.i);if(k>=0&&RG.ch.length-k>=3){var T=RG.ch.slice(k).map(de).filter(Boolean),n=0;R.E.forEach(function(e){if(vivo(e)&&dentro(e.x,e.y,T)){n++;pega(R,e,(e.boss?26:78)*d,0,0,"#7affff");if(chico(e))e.stun=mx(e.stun||0,1)}});C.push(nu(E,{k:"o",p:T.map(function(z){return rd(z.x)+","+rd(z.y)}).join(";")}));premio(R,p.x,p.y+16,2+mn(6,F(n/4)),mn(10,3+F(n/3)),n>=16);RG.ch=[p.i];fx(E,p,6)}else{if(k<0)RG.ch.push(p.i);fx(E,p,5)}X.a=p.i}}p._z=!!c});
  E._d=(E._d||0)-dt;if(E._d<=0){E._d=.2;var S=C.filter(function(c){return c.k==="l"}).map(function(c){return[c.x,c.y,c.c,c.d]});h=X.a&&de(X.a);if(h)S.push([h.x,h.y,X.x,X.y]);if(S.length)R.E.forEach(function(e){if(!vivo(e))return;for(var j=0;j<S.length;j++)if(dseg(e.x,e.y,S[j][0],S[j][1],S[j][2],S[j][3])<12){pega(R,e,10*d,0,0,"#7affff");if(chico(e))e.stun=mx(e.stun||0,.16);break}})}
  for(i=C.length-1;i>=0;i--)if(C[i].t>(C[i].k==="o"?.7:12))C.splice(i,1)},
 fx:function(R,E,p,s){if(!p)return;if(s===0)N.G.burst(p.x,p.y-30,"#7affff",6);else if(s===5){snd("mover",{gap:.05,pitch:1.2});N.G.burst(p.x,p.y-60,"#7affff",12)}else if(s===6){snd("explosion",{gap:.2});snd("ekisde",{gap:.2});N.G.shake(6);txt(R,p.x,p.y-80,"CORTO!","#7affff")}},
 piso:function(g,E,t){var X=E.x;E.L.forEach(function(p){HI.aro(g,p.x,p.y+3,24,1,X.a===p.i?"#ffcf5a":"#7affff",t)});g.globalAlpha=.3;E.C.forEach(function(c){if(c.k==="l")linea(g,c.x,c.y,c.c,c.d,"#3ac8ff",4)});g.globalAlpha=1;E.C.forEach(function(c){if(c.k!=="o")return;var P=String(c.p).split(";").map(function(s){return s.split(",").map(Number)});g.globalAlpha=mx(0,.55-c.t*.8);g.fillStyle=F(t*20)%2?"#e8ffff":"#5ad8ff";g.beginPath();P.forEach(function(q,i){if(i)g.lineTo(q[0],q[1]);else g.moveTo(q[0],q[1])});g.closePath();g.fill();g.globalAlpha=1})},
 cosas:function(E,t,q){E.L.forEach(function(p){var on=E.x.a===p.i||E.C.some(function(c){return c.a===p.i||c.b===p.i});q(A.borne(on&&F(t*8)%4>0),p.x,p.y+8,p.y+2)})},
 arriba:function(g,E,t){var X=E.x,R=N.R;E.C.forEach(function(c){if(c.k==="l"){if(c.t>10.5&&F(t*12)%2)return;rayo(g,c.x,c.y-52,c.c,c.d-52,t+c.i,"#3ac8ff");rayo(g,c.x,c.y-16,c.c,c.d-16,t+c.i*2,"#3ac8ff")}});var h=E.L.filter(function(p){return p.i===X.a})[0];if(h){var yo=X.w==="yo"&&!R.mirror,x=yo?R.P.x:X.x,y=yo?R.P.y:X.y;rayo(g,h.x,h.y-52,x,y-20,t,"#ffcf5a")}},
 luz:function(E,Q){E.L.forEach(function(p){Q.push([p.x,p.y-52,46,"#7affff",.3])});E.C.forEach(function(c){if(c.k==="l")Q.push([(c.x+c.c)/2,(c.y+c.d)/2-20,100,"#5ad8ff",.3])})},
 meta:function(E){return E.L.filter(function(p){return p.i!==E.x.a&&!E.C.some(function(c){return c.k==="l"&&(c.a===E.x.a&&c.b===p.i||c.b===E.x.a&&c.a===p.i)})}).map(function(p){return{x:p.x,y:p.y,h:76}})}};

/* ================= QUÉ REGLA TOCA ================= */
var Z=RG.Z={barrio:"baches",tianguis:"toldos",azoteas:"viento",metro:"timbre",nube:"pega",feria:"boletos",panteon:"animas",arena:"cuerdas",tortilleria:"bandas",xochimilco:"mariachi",estadio:"balon",piramide:"trampas",laboratorio:"cultivo",planta:"cables",nucleo:"*"};
/* el Núcleo no tiene regla propia: recuerda las de los lugares por los que pasaste */
var RC=[["baches","el Barrio"],["animas","el Panteón"],["cuerdas","la Arena"],["viento","las Azoteas"],["trampas","la Pirámide"],["cables","la Planta"],["pega","la Nube"],["balon","el Estadio"],["toldos","el Tianguis"]];
var YA={cine:{n:"Función corrida",d:"Cambia la película y cambia cómo peleas"},volcan:{n:"Don Goyo respira",d:"Cuando inhala te jala; cuando exhala, llueve piedra"},central:{n:"El reloj manda",d:"Cada 45 segundos cambia el turno, y con él las reglas"}};
RG.de=function(id){var k=Z[id];if(YA[id])return YA[id];if(!k)return null;if(k==="*")return{n:"NEONIA recuerda",d:"Cada rato vuelve la regla de otro lugar"};return K[k]};
function puede(R){return RG.on&&R.map&&R.P&&!R.his&&!R.tut&&!R.hilo&&!R.ctr&&!R.sandbox&&!R.noRG&&!R.S.secret&&Z[R.S.id]&&!(R.coop&&!R.shared)}
function abre(R,k,tx){var E=R.rg={k:k,t:0,L:[],B:[],C:[],P:[],x:{t:0,f:0,T:0}};RG.ev=0;V.length=0;K[k].ini(R,E);if(!R.mirror)N.banner(tx||K[k].n,K[k].d);return E}RG.abre=function(k){return abre(N.R,k)};
function cierra(R){var E=R.rg;if(!E)return;var q=K[E.k];try{if(q.fin)q.fin(R,E)}catch(e){warn(e)}if(RG.clip)RG.clip.forEach(function(e){e.hide=0});RG.clip=[];RG.cp=null;R.rg=null;var P=R.P;P._vl=P._tp=P._rt=P._ge=P._mu=0;R._rgT=R.t+(Z[R.S.id]==="*"?2:7)}RG.cierra=function(){cierra(N.R)};
function tick(R,dt){var E=R.rg,P=R.P,i;if(P._tp>0)P._tp-=dt;if(P._tc>0)P._tc-=dt;for(i=V.length-1;i>=0;i--){V[i].t+=dt;if(V[i].t>V[i].T)V.splice(i,1)}
 var no=R.boss||R.bossCalled&&!R.inf||R.won||R.over||R.ll||!puede(R);
 if(!R.mirror){if(E&&no){cierra(R);return}if(!E){if(no)return;if(R._rgT==null)R._rgT=26;if(R.t<R._rgT)return;if(Z[R.S.id]==="*"){var c=RC[(R._rgI=(R._rgI==null?F(M.random()*3):R._rgI+1))%RC.length];abre(R,c[0],"NEONIA recuerda "+c[1]);R.rg.lim=52}else abre(R,Z[R.S.id]);return}
  if(E.lim&&E.t>E.lim){cierra(R);return}}
 if(!E)return;var q=K[E.k];E.t+=dt;E.x.t+=dt;corre(E.L,dt);corre(E.B,dt);corre(E.C,dt);corre(E.P,dt);
 if(R.mirror){E.P.forEach(function(p){p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt});if(q.eco)q.eco(E,dt)}else q.tick(R,E,dt);if(R.rg!==E)return;
 if(E.x.e&&E.x.e!==RG.ev){RG.ev=E.x.e;if(q.ev)q.ev(R,E,E.x)}
 if(q.yo&&!R.over)q.yo(R,E,P,dt)}
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0,r=oU.apply(this,arguments);R=N.R;try{if(R&&R.P&&N.scr==="game"&&!R.paused&&!R.choosing&&!R.over){var d=R.t-t0;if(d>0&&d<.25){tick(R,d);if(R.shared)red(R)}}}catch(e){warn(e);if(R)R.rg=null}return r};
var oPM=N.pasMul;N.pasMul=function(P,o){if(oPM)oPM.apply(this,arguments);var E=N.R&&N.R.rg;if(E&&P===N.R.P&&K[E.k].mul)try{K[E.k].mul(P,o,E)}catch(e){warn(e)}};
if(N.SEC&&N.SEC.kill){var oKi=N.SEC.kill;N.SEC.kill=function(e){var r=oKi.apply(this,arguments),R=N.R,E=R&&R.rg;if(E&&!R.mirror&&K[E.k].mata)try{K[E.k].mata(R,E,e)}catch(x){warn(x)}return r}}
if(N.ANIM&&N.ANIM.die){var oDi=N.ANIM.die;N.ANIM.die=function(e){if(e&&e._nx)return;return oDi.apply(this,arguments)}}

/* ================= EN EQUIPO ================= */
var cR=null,cH=null,lt=0,ult="";
function pk(o){var r={},k,v;for(k in o){if(k.charAt(0)==="_")continue;v=o[k];if(typeof v==="number")r[k]=rd(v*100)/100;else if(typeof v==="string")r[k]=v==="yo"?"host":v}return r}
function red(R){var j=N.NET&&N.NET.rj;if(!j||!j.chan)return;if(cR!==j){cR=j;cH=j.chan("rg");cH.on(function(d){try{llega(d)}catch(e){warn(e)}})}if(R.mirror)return;var now=performance.now();if(now-lt<200)return;lt=now;var E=R.rg;if(!E){if(ult!=="x"){ult="x";cH.send({x:1})}return}ult="";cH.send({k:E.k,t:rd(E.t*10)/10,L:E.L.map(pk),B:E.B.map(pk),C:E.C.map(pk),P:E.P.map(pk),X:pk(E.x)})}
function llega(d){var R=N.R;if(!R||!d)return;if(d.a){if(!R.mirror&&R.rg&&d.o&&typeof d.o==="object")hace(R,R.rg,d.o);return}if(!R.mirror)return;if(d.x===1&&!d.k){if(R.rg)cierra(R);return}var q=K[d.k];if(!q||!Array.isArray(d.L)||!d.X)return;
 var E=R.rg,nu0=!E||E.k!==d.k||d.t<E.t-3;if(nu0){if(E)cierra(R);E=R.rg={k:d.k,t:+d.t||0,L:[],B:[],C:[],P:[],x:{t:0}};RG.ev=+d.X.e||0;N.banner(Z[R.S.id]==="*"?"NEONIA recuerda":q.n,q.d)}
 var vi={},f0=E.x.f;E.L.forEach(function(p){vi[p.i]=p.st});["L","B","C","P"].forEach(function(k){E[k]=(Array.isArray(d[k])?d[k]:[]).slice(0,40).filter(function(o){return o&&typeof o==="object"}).map(function(o){o.t=+o.t||0;o.x=+o.x||0;o.y=+o.y||0;return o})});E.x=d.X;E.x.t=+d.X.t||0;if(!nu0){E.L.forEach(function(p){if(vi[p.i]!==p.st)fx(E,p,p.st)});if(E.x.f!==f0)fx(E,null,E.x.f)}}

/* ================= DIBUJO ================= */
var MA=N.MAP,oD=MA.drawAnims;
function marca(g,x,y,t){x=rd(x);y=rd(y)+(F(t*4)%2);var i,w;for(i=-6;i<=6;i++){w=6-ab(i);R2(g,x-w-1,y+i,w*2+3,1,"#07050e")}for(i=-5;i<=5;i++){w=5-ab(i);R2(g,x-w,y+i,w*2+1,1,i<-1?"#eafcff":i<3?"#7ae8ff":"#3a9ae0")}}
/* el Núcleo pinta el piso del lugar que recuerda: losetas que brotan alrededor de donde estabas y se despegan al acabar */
var DL={};(function(){for(var id in Z)if(Z[id]!=="*")DL[Z[id]]=id})();
function recuerda(g,R,E,t){var S=N.STAGES.filter(function(s){return s.id===DL[E.k]})[0];if(!S||!S.floor)return;if(E._cx==null){E._cx=F(R.P.x/16);E._cy=F(R.P.y/16)}var RT=S._rt||(S._rt=S.floor.map(function(c){return PX.mix(c,S.accent||"#7ae8ff",.24)})),r=mn(1,E.t/1.6)*17,fin=E.lim?cl((E.lim-E.t)/1.2,0,1):1,W=N.LW||440,H=N.LH||797,i,j,x0=F(R.cam.x/16)-1,y0=F(R.cam.y/16)-1,x1=x0+F(W/16)+3,y1=y0+F(H/16)+3,m=R.map;
 for(j=mx(y0,E._cy-19);j<=mn(y1,E._cy+19);j++)for(i=mx(x0,E._cx-19);i<=mn(x1,E._cx+19);i++){var d=hy(i-E._cx,(j-E._cy)*1.15)+az(i,j)*3.4;if(d>r||az(i+7,j)>fin||!m.free(i*16+8,j*16+8))continue;var h=az(i,j+3),f=r-d<1.2,c=f?(S.accent||"#7ae8ff"):RT[h<.5?0:h<.82?1:2];g.globalAlpha=f?.7:.86;R2(g,i*16,j*16,16,16,c);g.globalAlpha=.3;R2(g,i*16,j*16,16,1,"#ffffff");R2(g,i*16,j*16+15,16,1,"#000000");if(h>.93&&!f){g.globalAlpha=.55;R2(g,i*16+4,j*16+5,8,2,S.accent||"#7ae8ff");R2(g,i*16+4,j*16+9,5,2,S.accent||"#7ae8ff")}}g.globalAlpha=1}
MA.drawAnims=function(g,t,tp){if(oD)oD.apply(this,arguments);var R=N.R,E=R&&R.rg;if(!E)return;var q=K[E.k];try{if(!tp){if(Z[R.S.id]==="*")recuerda(g,R,E,t);if(q.piso)q.piso(g,E,t);return}
 V.forEach(function(v){if(v.k!=="cae")return;var k=v.t/v.T,e=1-k*.82,w=mx(2,rd(v.im.width*e)),h=mx(2,rd(v.im.height*e)),x=v.x+(v.a-v.x)*k,y=v.y+(v.b-v.y)*k-sn(k*PI)*14;g.save();g.translate(rd(x),rd(y));if(v.fl)g.scale(-1,1);g.drawImage(v.im,-rd(w/2),-h,w,h);g.restore()});
 if(q.arriba)q.arriba(g,E,t);g.globalAlpha=1;var P=R.P,L=q.meta(E),b=null,bd=1e9,ap=N.S.seen&&N.S.seen.rg&&N.S.seen.rg[E.k]||0;L.forEach(function(p){var d=hy(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}});if(E.t<(ap>2?5:16)){L.slice(0,5).forEach(function(p){marca(g,p.x,p.y-(p.h||40),t)});if(b)HI.flecha(g,P,b.x,b.y,t,"#7ae8ff")}
 if(!E._vi){E._vi=1;var s=N.S.seen=N.S.seen||{};if(!s.rg||typeof s.rg!=="object")s.rg={};s.rg[E.k]=(s.rg[E.k]||0)+1}}catch(e){g.globalAlpha=1;warn(e)}};
if(N.VIDA&&N.VIDA.ents){var oV=N.VIDA.ents;N.VIDA.ents=function(ents){oV.apply(this,arguments);var R=N.R,E=R&&R.rg;if(!E||!K[E.k].cosas)return;try{K[E.k].cosas(E,performance.now()/1000,function(im,x,y,b){ents.push({y:b,o:{img:im,x:rd(x-im.width/2),y:rd(y-im.height+1),base:b}})})}catch(e){warn(e)}}}
if(N.LUZ&&N.LUZ.post){var oP=N.LUZ.post;N.LUZ.post=function(g,t,cx,cy,LW,LH,Q){var E=N.R&&N.R.rg;if(E&&K[E.k].luz)try{K[E.k].luz(E,Q)}catch(e){warn(e)}return oP.apply(this,arguments)}}
var oH=N.hud;if(oH)N.hud=function(){var r=oH.apply(this,arguments),R=N.R,E=R&&R.rg,q=E&&K[E.k],e=document.querySelector("#hud .rgH");if(!q||!q.hud){if(e)e.hidden=true;return r}if(!e){e=U.h("div","hisH rgH");document.getElementById("hud").appendChild(e)}e.hidden=false;var x=q.hud(E);if(e._x!==x){e._x=x;e.textContent=x}return r};
var st=document.createElement("style");st.textContent="#hud .hisH.rgH{top:calc(124px + env(safe-area-inset-top));border-color:#7ae8ff;color:#dff8ff}";document.head.appendChild(st);
})(N);
