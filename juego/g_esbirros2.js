/* NEONIA · ESBIRROS DE LOS JEFES AMIGOS: dibujados en el taller, al nivel de sus jefes, y servidos en una sola hoja (arte/esb.webp).
   Cada uno corre, avisa y suelta con sus propios cuadros. Si la hoja no ha llegado (o no hay internet) sale el dibujo de siempre.
   Solo mira al bicho y el reloj: en equipo cada celular lo calcula solo. */
(function(N){"use strict";
var D=N.ESB_D;if(!D||typeof EN==="undefined")return;
var ES=N.ESB={err:null,ok:0},F=Math.floor,mn=Math.min,mx=Math.max,TAU=Math.PI*2,im=null,CU={},BX={},pid=0,mal=0;
function pide(){if(pid||mal>4)return;pid=1;var i=new Image();i.decoding="async";i.onload=function(){var f=function(){im=i;ES.ok=1};if(i.decode)i.decode().then(f,f);else f()};i.onerror=function(){pid=0;mal++;setTimeout(pide,5000*mal)};i.src=(N.HOJA_BASE||"arte/")+"esb.webp?"+(N.HOJA_V||"")}
ES.pide=pide;setTimeout(pide,2600);
/* ---------- cuadros ---------- */
/* caja del cuerpo parado: para sombra, barras y menús (el lienzo trae aire para el golpe) */
function caja(id){if(BX[id])return BX[id];var a=1e9,b=1e9,c=0,d=0;D[id].e.run.f.forEach(function(p){a=mn(a,p[4]);b=mn(b,p[5]);c=mx(c,p[4]+p[2]);d=mx(d,p[5]+p[3])});return BX[id]=[a,b,c,d]}
function lz(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function tinte(c,mod,ver){var AE=N.AE;if(ver>1&&AE&&AE.tono)c=AE.tono(c,AE.TN[ver>=3?2:1]);
 if(mod&&EN.MODS[mod]){var col=EN.MODS[mod][1],b=PX.flash(c,col),o=lz(c.width,c.height),g=o.getContext("2d");[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(q){g.drawImage(b,q[0],q[1])});g.drawImage(c,0,0);if(mod==="dorado"){g.globalAlpha=.34;g.drawImage(PX.flash(c,"#ffd23c"),0,0);g.globalAlpha=1}c=o}return c}
function cuadro(id,st,f,mod,ver){var Q=D[id],E=Q.e[st]||Q.e.run;f=((F(f)%E.n)+E.n)%E.n;ver=ver>1?mn(3,ver):0;var k=id+"|"+st+f+"|"+(mod||"")+"|"+ver,c=CU[k];if(c)return c;if(!im)return null;var p=E.f[f];c=lz(Q.w,Q.h);c.getContext("2d").drawImage(im,p[0],p[1],p[2],p[3],p[4],p[5],p[2],p[3]);
 if(mod||ver)c=tinte(c,mod,ver);var B=caja(id);c._ak="esb"+k;c._es=1;c._dy=Q.h-Q.oy-3;c._bw=B[2]-B[0];c._bh=Q.oy-B[1];
 if(id==="mlurk"){/* en lo oscuro solo se le ven los ojos */var o=lz(Q.w,Q.h),g=o.getContext("2d");g.drawImage(c,0,0);var d=g.getImageData(0,0,Q.w,Q.h),a=d.data;for(var i=0;i<a.length;i+=4)if(!(a[i]>200&&a[i+1]>150&&a[i+2]<120))a[i+3]=0;g.putImageData(d,0,0);c._oj=o}
 return CU[k]=c}
ES.cuadro=function(id,st,f){return D[id]&&im?cuadro(id,st||"run",f||0):null};
/* recortado, para Códice, retratos y carreras de fondo */
var RC={};ES.recorte=function(id,st,f,mod,ver){if(!D[id]||!im)return null;var k=id+st+f+(mod||"")+(ver||""),r=RC[k];if(r)return r;var c=cuadro(id,st,f,mod,ver),B=caja(id),x=mx(0,B[0]-1),y=mx(0,B[1]-1),w=mn(D[id].w,B[2]+1)-x,h=mn(D[id].h,B[3]+1)-y;r=lz(w,h);r.getContext("2d").drawImage(c,-x,-y);r._ak="esr"+k;return RC[k]=r};
/* ---------- qué cuadro toca ---------- */
function es(e){return!!(im&&e&&D[e.t]&&!e.boss&&!e.mini&&!e.elite&&!e.under)}
ES.es=es;ES.trae=function(id){return!!D[id]};
var SAL={turbinita:1,tecnico:1,mmod:1,alux:1,marquesitero:1,garabato:1,iguana:1,mlurk:1,potra1:1,potra2:1,potra3:1,msub:1};
function toca(e,t){var Q=D[e.t].e,z=e._mz||(e._mz={k:"",t0:t,x:e.x,y:e.y,v:9,tm:t,ph:Math.random()*9,f:0,s:"run"}),dt=t-z.tm,k,n;
 if(dt>.012){if(dt<.5){var v=Math.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(mn(v,300)-z.v)*mn(1,dt*8)}z.x=e.x;z.y=e.y;z.tm=t}
 if(e.stun>0)return[z.s,z.f];
 var st=String(e.st||""),te=st.indexOf("tele")===0||(e.lpv&&e.lpv.st===1)||(e.snp&&e.snp.aim>0),go=!te&&(e.dash>0||st==="go"||(e.lpv&&e.lpv.st===2)||(e.t==="garabato"&&e.jA===1)),q=te?"tele":go?"go":"";
 if(q!==z.k){if(!q&&z.k==="tele"&&SAL[e.t]&&t-z.t0>.12){z.k="sal";z.t0=t}else if(!(z.k==="sal"&&!q)){if(!q&&z.k==="go"&&Q.go.n===6)z.k="sal",z.t0=t-4/Q.go.c;else{z.k=q;z.t0=t}}}
 k=t-z.t0;
 if(z.k==="tele"){n=F(k*Q.tele.c);return["tele",n<4?n:2+n%2]}
 if(z.k==="go")return["go",Q.go.n>6?F(k*Q.go.c):mn(3,F(k*Q.go.c))];
 if(z.k==="sal"){n=F(k*Q.go.c);if(n<mn(6,Q.go.n))return["go",n];z.k="";z.t0=t}
 var u=t+z.ph;
 /* el becario le pega a la válvula del tanque */if(e.t==="tecnico"&&e.jP){n=F(u*11)%11;return n<4?["tele",n]:["go",n-4<6?n-4:5]}
 if(e.t==="dona"&&N.R&&N.R.boss&&Math.hypot(N.R.boss.x-e.x,N.R.boss.y-e.y)<74)return["go",F(u*14)%6];
 if(e.t==="viewer"){n=F((u%4.6)*14);if(n<6)return["go",n]}
 if(e.t==="msub"){n=F((u%3.1)*12);if(n<6)return["go",n]}
 if(Q.qui&&z.v<7)return["qui",F(u*Q.qui.c)%8];
 return["run",F(u*Q.run.c*(z.v>70?1.25:z.v<16&&e.t!=="msub"&&e.t!=="dona"?.7:1))%8]}
/* las corredoras salen de las tres escuderías aunque la zona solo haya soltado una */
function piel(e){if(e.t.indexOf("potra")!==0)return e.t;var n=e.nid!=null?String(e.nid):e._pn||(e._pn=String(F(Math.random()*999))),s=0;for(var i=0;i<n.length;i++)s+=n.charCodeAt(i);return"potra"+(1+s%3)}
ES.src=function(e,t){if(!es(e))return null;try{var q=toca(e,t),z=e._mz;z.s=q[0];z.f=q[1];return cuadro(piel(e),q[0],q[1],e.mod,e.ver)}catch(x){if(!ES.err){ES.err=String(x&&x.stack||x);console.warn("esbirros2",x)}return null}};
/* pinta una caballa a mano (estampida, carrera del estadio): x,y = piso */
ES.pinta=function(g,id,x,y,t,izq){var c=im&&D[id]?cuadro(id,"run",F(t*D[id].e.run.c)%8):null;if(!c)return 0;g.save();g.translate(Math.round(x),Math.round(y));if(izq)g.scale(-1,1);g.drawImage(c,-D[id].ox,-D[id].oy);g.restore();return 1};
/* ---------- movimiento: los cuadros ya traen el aplastar y estirar ---------- */
var AN=N.ANIM;if(AN){var oE=AN.e,QU={sx:1,sy:1,r:0,dx:0,dy:0};AN.e=function(e,t){if(!es(e))return oE.apply(this,arguments);QU.dx=0;if(N.S&&N.S.opts&&N.S.opts.rm)return QU;if(e.fl>0)QU.dx=e.kx>0?1:e.kx<0?-1:(F(t*30)%2?1:-1);return QU}}
/* ---------- quien pida un cuadro suelto (Códice, menús) ---------- */
var oF=N.enF;N.enF=function(id,f,st,mod,ver){if(im&&D[id]&&ver!==77&&mod!=="gigante"){st=String(st||"");var c=ES.recorte(id,st.indexOf("tele")===0?"tele":st==="go"?"go":D[id].e.qui&&id==="tanqueh"?"qui":"run",st.indexOf("tele")===0?2:(Math.abs(f|0)*2)%(st==="go"?6:8),mod,ver);if(c)return c}return oF.apply(this,arguments)};
})(N);
