/* NEONIA · PESO: inercia para todos los bugs y jefes, hecha solo con pixeles enteros.
   · Inclinación: el cuerpo se va hacia donde corre, se pasa tantito al frenar y se sacude con el golpe. Los pies no se mueven: cada franja
     de arriba se recorre un pixel completo (nunca se gira ni se estira la imagen).
   · Resorte de los jefes: se agachan antes de pegar, se estiran al soltar el golpe y rebotan cuando les duele.
   · Vaivén: en reposo, los jefes se mecen despacio.  Todo se apaga con «Reducir movimiento». */
(function(N){"use strict";
var AN=N.ANIM;if(!AN||!AN.e)return;var P=N.PESO={on:1,n:0},abs=Math.abs,rd=Math.round;
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
/* franjas: la de abajo se queda, la de arriba avanza |z| pixeles */
P.pinta=function(g,s,w,h,z){var n=abs(z)+1,d=z<0?-1:1,x=-rd(w/2),W=s.width,H=s.height,y0=0;if(W!==w||H!==h||n<2){g.drawImage(s,x,-h,w,h);return}
 for(var i=0;i<n;i++){var y1=i===n-1?H:rd(H*(i+1)/(n+.35)),k=(n-1-i)*d;if(y1>y0)g.drawImage(s,0,y0,W,y1-y0,x+k,-H+y0,W,y1-y0);y0=y1}P.n++};
var oE=AN.e;AN.e=function(e,t){var o=oE.apply(this,arguments);if(!P.on||!e||e.dead||rm())return o;var big=e.boss||e.mini;
 var z=e._rso;if(!z)z=e._rso={s:0,v:0,i:0,j:0,t:t,x:e.x,vx:0,tl:0,da:0,ti:0,tr:0,fl:0,gl:0,f:Math.random()*6.28};
 var dt=t-z.t;z.t=t;if(!(dt>0))dt=0;if(dt>.05)dt=.05;var fl=e.fl>0?1:0,H=e._sh||(big?100:24);
 /* velocidad que se ve en pantalla (sirve igual para el invitado) */
 if(dt>0){var v=(e.x-z.x)/dt;if(abs(v)>500)v=0;z.vx+=(v-z.vx)*Math.min(1,dt*9);z.x=e.x}
 var mx=big?6:H>34?3:2,me=z.vx*(big?.075:.042);if(me>mx)me=mx;else if(me<-mx)me=-mx;if(big&&abs(z.vx)<9&&!(e.tired>0))me+=Math.sin(t*1.55+z.f)*1.75;if(e.tired>0)me=Math.sin(t*1.1+z.f)*2.6;
 if(fl&&!z.fl)z.j+=((e.kx||0)||(N.R&&N.R.P&&N.R.P.x<e.x?1:-1))>0?(big?16:26):(big?-16:-26);
 z.j+=((me-z.i)*(big?120:210)-z.j*(big?10:12))*dt;z.i+=z.j*dt;if(z.i>mx+1)z.i=mx+1;else if(z.i<-mx-1)z.i=-mx-1;
 var inc=rd(z.i),k=0;
 if(big){var tl=e.st==="tele"?1:0,da=e.dash>0?1:0,ti=e.tired>0?1:0,tr=e.trans>0?1:0;
  if(tl&&!z.tl)z.v-=1.5;if(!tl&&z.tl)z.v+=2.3;if(da&&!z.da)z.v+=1.3;if(!da&&z.da)z.v-=1.5;if(ti&&!z.ti)z.v-=1.9;if(!ti&&z.ti)z.v+=1.4;if(tr&&!z.tr)z.v+=2.4;
  if(fl&&!z.fl&&t>z.gl){z.gl=t+.35;z.v-=.45}z.tl=tl;z.da=da;z.ti=ti;z.tr=tr;
  z.v+=(-z.s*190-z.v*11.5)*dt;z.s+=z.v*dt;if(z.s>.085){z.s=.085;z.v*=.4}else if(z.s<-.085){z.s=-.085;z.v*=.4}k=z.s;if(k>-.012&&k<.012)k=0}
 z.fl=fl;if(!inc&&!k)return o;var q={};for(var i in o)q[i]=o[i];if(k){q.sy=(o.sy==null?1:o.sy)*(1+k);q.sx=(o.sx==null?1:o.sx)*(1-k*.65)}if(inc)q.incl=inc;return q};
})(N);
