/* NEONIA · ANIMO: cámara y golpes con intención (29 dic 2026)
   · ROSTRO: la cinta de presentación de los jefes grandes apunta a sus ojos (antes salía la panza) y se acerca despacio.
   · RESORTE: cada golpe pesado empuja la cámara hacia donde va y regresa pasándose tantito, en lugar de solo temblar.
   · CUADRO DE IMPACTO: al romperse una fase y al caer un jefe, dos cuadros a dos tintas: silueta y líneas de fuerza. Uno por golpe, nunca parpadea.
   · ESTELA: en las embestidas el jefe deja sus dos posiciones anteriores.
   Todo en pixeles enteros. Se apaga con «Reducir movimiento»; el cuadro de impacto también con «Destellos». No viaja por la red. */
(function(N){"use strict";
var AN=N.ANIM;if(!AN||!AN.post||!AN.look)return;var M=Math,rd=M.round,mx=M.max,mn=M.min,ab=M.abs,A=N.ANIMO={on:1,err:null,x:0,y:0,vx:0,vy:0,im:null,ul:-9};
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function warn(e){if(!A.err){A.err=String(e&&e.stack||e);console.warn("animo",e)}}
function now(){return performance.now()/1000}
function cl(v,a,b){return v<a?a:v>b?b:v}
/* dónde está la cara de un jefe en hoja, medida desde sus pies */
A.rostro=function(e){var H=N.HOJAS;if(!e||!H||!H.mio||!H.mio(e)||!H.D)return null;var D=H.D(e.bid,cl(e.ph||1,1,3))||H.D(e.bid,1);if(!D||!D.cara)return null;var dx=D.cara[0]-D.ox,dy=D.cara[1]-D.oy;return[e._fl?-dx:dx,dy]};
/* acercamiento de la cinta: el jefe solo, al doble exacto, sobre su propio fondo (sin globos ni letreros encima) */
var TI={jefe:["#1a0a2e","#3a1050","#7a1c56"],fase:["#1c0e28","#4a2440","#8a5a2a"]};
A.cinta=function(g,e,k,w,h,tipo){var ro=A.rostro(e),s=e._s;if(!ro||!s||!s._ho)return false;var c=TI[tipo]||TI.jefe,i;g.fillStyle=c[0];g.fillRect(0,0,w,h);g.fillStyle=c[1];g.fillRect(0,rd(h*.3),w,rd(h*.45));g.fillStyle=c[2];g.fillRect(0,rd(h*.46),w,rd(h*.14));
 for(i=0;i<w;i+=4){g.fillStyle=c[1];g.fillRect(i,rd(h*.3)-2,2,2);g.fillRect(i+2,rd(h*.75),2,2);g.fillStyle=c[2];g.fillRect(i,rd(h*.46)-2,2,2);g.fillRect(i+2,rd(h*.6),2,2)}
 var X=rd(w/2-ro[0]*2-(rm()?0:(.5-k)*56)),Y=rd(h*.54-ro[1]*2);g.save();g.imageSmoothingEnabled=false;g.translate(X,Y);if(e._fl)g.scale(-1,1);g.drawImage(s,-s.width,(s._dy||0)*2-s.height*2,s.width*2,s.height*2);g.restore();return true};
/* ---------- cámara con resorte ---------- */
A.empuja=function(dx,dy){if(rm()||!A.on)return;var o=N.S.opts&&N.S.opts.shake;if(!o)return;var k=o===1?.5:1;A.vx=cl(A.vx+dx*k*22,-190,190);A.vy=cl(A.vy+dy*k*22,-190,190)};
var oL=AN.look;AN.look=function(P,dt){var r=oL.apply(this,arguments);try{if(A.on&&r&&!rm()){var d=mn(.033,dt||0);if(N.R)siente(N.R,P);A.vx+=(-A.x*260-A.vx*17)*d;A.vy+=(-A.y*260-A.vy*17)*d;A.x+=A.vx*d;A.y+=A.vy*d;if(ab(A.x)<.3&&ab(A.vx)<3)A.x=A.vx=0;if(ab(A.y)<.3&&ab(A.vy)<3)A.y=A.vy=0;r[0]+=rd(cl(A.x,-9,9));r[1]+=rd(cl(A.y,-9,9))}}catch(e){warn(e)}return r};
/* siente los golpes por sus efectos (sirve igual para invitados): si la sacudida brinca o te bajan vida, empuja */
function siente(R,P){var sk=R.shake||0;if(sk-(A.ls||0)>3.2&&!R.over)A.empuja(0,mn(5,sk*.42));A.ls=sk;
 if(A.lr===R&&P.hp<A.lh-.5&&!P.down){var L=R.E,o=null,d=3600,i,q;for(i=0;i<L.length;i++){q=(L[i].x-P.x)*(L[i].x-P.x)+(L[i].y-P.y)*(L[i].y-P.y);if(q<d&&!L[i].dead){d=q;o=L[i]}}var w=A.lh-P.hp>P.max*.1?4:2;if(o){var n=M.atan2(P.y-o.y,P.x-o.x);A.empuja(M.cos(n)*w,M.sin(n)*w)}else A.empuja(0,w)}A.lh=P.hp;A.lr=R}
/* ---------- cuadro de impacto ---------- */
A.impacto=function(e,c){var t=now();if(!A.on||rm()||!N.S.opts.flash||t-A.ul<1.3||!e||!e._s)return;A.ul=t;var s=e._s;
 A.im={n:0,b:0,t:t,s:s,x:e.x,y:e.y,w:e._w||s.width,h:e._sh||s.height,dy:s._dy||0,fl:!!e._fl,c:c||"#ff3d6d",k:"im"+(s._ak||e._k||e.bid||e.t),r:M.random()*6}};
function lineas(g,cx,cy,LW,LH,col,r0,sd,n){g.fillStyle=col;for(var i=0;i<n;i++){var a=(i+((i*7+sd*3)%5)*.13)/n*6.2832,l0=r0*(1+((i*13)%7)*.11),x0=cx+M.cos(a)*l0,y0=cy+M.sin(a)*l0*.8,x1=cx+M.cos(a)*(LW+LH),y1=cy+M.sin(a)*(LW+LH),w=2+((i*5)%4)*2.4,px=-M.sin(a),py=M.cos(a);g.beginPath();g.moveTo(x0,y0);g.lineTo(x1+px*w*9,y1+py*w*9);g.lineTo(x1-px*w*9,y1-py*w*9);g.closePath();g.fill()}}
function pinta(g,I,k,cx,cy,LW,LH){var P=N.R&&N.R.P,a=k<1,fo=a?"#0b0616":I.c,fi=a?"#fff8ec":"#0b0616",li=a?I.c:"#fff8ec",X=rd(I.x-cx),Y=rd(I.y-cy),im=N.flashF(I.s,I.k+(a?"a":"b"),fi);
 g.fillStyle=fo;g.fillRect(0,0,LW,LH);lineas(g,X,Y-I.h*.42,LW,LH,li,mx(60,I.h*.62),I.r,a?22:16);
 g.save();g.translate(X,Y+3+I.dy);if(I.fl)g.scale(-1,1);g.drawImage(im,-rd(I.w/2),-I.h,I.w,I.h);g.restore();
 if(P&&P._ls&&!P.down){var hs=N.flashF(P._ls,"imh"+P.id+P.an+(a?"a":"b"),fi);g.save();g.translate(rd(P.x-cx),rd(P.y-cy)+3);if(P.face<0)g.scale(-1,1);g.drawImage(hs,-(hs.width>>1),-hs.height);g.restore()}}
/* ---------- estela de embestida ---------- */
var ES=[];
var oD=AN.draw;AN.draw=function(g,t){try{var R=N.R,b=R&&R.boss;if(A.on&&!rm()&&b&&!b.dead&&b.dash>0&&b._s&&b._s._ho){if(!b._es0||t-b._es0>.045){b._es0=t;ES.push({s:b._s,x:b.x,y:b.y,w:b._w,h:b._sh,fl:b._fl,t:t});if(ES.length>3)ES.shift()}}
  for(var i=ES.length-1;i>=0;i--){var q=ES[i],k=(t-q.t)/.2;if(k>=1||k<0){ES.splice(i,1);continue}if(k<.2)continue;g.globalAlpha=.26*(1-k);g.save();g.translate(rd(q.x),rd(q.y)+3+(q.s._dy||0));if(q.fl)g.scale(-1,1);g.drawImage(q.s,-rd(q.w/2),-q.h,q.w,q.h);g.restore()}g.globalAlpha=1}catch(e){g.globalAlpha=1;warn(e)}
 return oD.apply(this,arguments)};
/* ---------- capa de encima ---------- */
var oP=AN.post;AN.post=function(g,t,cx,cy,LW,LH){var r=oP.apply(this,arguments);if(A.im){var I=A.im,u=now()-I.t;/* cada tinta sale al menos en un cuadro, aunque el teléfono vaya lento */if(!A.on||I.n>=2&&u>.11)A.im=null;else try{var k=I.n<1||u<.055&&I.n<4?0:1;if(k&&!I.b){I.b=1;I.n=1}pinta(g,I,k,cx,cy,LW,LH);I.n++}catch(e){A.im=null;warn(e)}}return r};
/* ---------- cuándo ---------- */
if(N.SEC&&N.SEC.phase){var oPh=N.SEC.phase;N.SEC.phase=function(e){var r=oPh.apply(this,arguments);if(e&&e.boss&&!e.mini)A.impacto(e,"#e09a24");return r}}
if(N.FX2&&N.FX2.shatter){var oSh=N.FX2.shatter;N.FX2.shatter=function(e){if(e&&e.boss&&!e.mini)A.impacto(e,"#c62a58");return oSh.apply(this,arguments)}}
})(N);
