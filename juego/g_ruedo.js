/* NEONIA · RUEDO: que la pelea se vea y se respire.
   · Ventana: si el jefe enorme te tapa (a ti o a tu cuate), se abre un hoyo tramado en su dibujo y se ve el piso, los avisos y a ti.
   · El lugar crece: cada fase empuja el borde un poco más lejos (nunca se cierra solo).
   · El jefe grande deja aire: si está encima de ti y no está atacando, se hace a un lado.
   · Cada escenario de amigo tiene algo que puedes usar: carril rápido, cojines que te avientan, agua que cura. */
(function(N){"use strict";
var B=N.BIG,F=Math.floor,rd=Math.round,mn=Math.min,mx=Math.max,TAU=Math.PI*2,RU=N.RUEDO={err:null};if(!B)return;
function warn(x){if(!RU.err){RU.err=String(x&&x.stack||x);console.warn("ruedo",x)}}
function cl(v,a,b){return v<a?a:v>b?b:v}
/* ---------- ventana ---------- */
var VC=null,VG=null,VR=62;
N.VENTANA=function(e,src,x,y,w,h,flip){var R=N.R;if(!R||!R.P)return src;try{
 var L=[[R.P.x,R.P.y]],i,f,al=src._alto||h*.8,dt=R.t-(e._vtt==null?R.t:e._vtt);e._vtt=R.t;if(R.coop&&N.NET&&N.NET.fr)for(f in N.NET.fr){var q=N.NET.fr[f];if(q&&!q.out&&q.x!=null)L.push([q.x,q.y])}
 var T=[];for(i=0;i<L.length;i++){var dx=Math.abs(L[i][0]-x),dy=y-L[i][1];if(dx<w*.46&&dy>-4&&dy<al+10)T.push(L[i])}
 var yo=T.length&&T[0]===L[0]?1:0;e._vt=cl((e._vt||0)+((T.length?1:0)-(e._vt||0))*mn(1,mx(.02,dt)*9),0,1);if(!yo&&e._vt>.3&&!T.length)e._vt=mn(e._vt,.3);if(e._vt<.04||!T.length&&!e._vl)return src;if(T.length)e._vl=T;else if(e._vt<.06){e._vl=null;return src}
 if(!VC){VC=document.createElement("canvas");VG=VC.getContext("2d")}if(VC.width!==src.width||VC.height!==src.height){VC.width=src.width;VC.height=src.height}else VG.clearRect(0,0,VC.width,VC.height);
 VG.globalCompositeOperation="source-over";VG.globalAlpha=1;VG.drawImage(src,0,0);VG.globalCompositeOperation="destination-out";VG.globalAlpha=.9;var r=rd(VR*mn(1,e._vt*1.2)/2)*2,im=N.HOYO(mx(6,r));
 (T.length?T:e._vl).forEach(function(p){var u=(p[0]-x)*(flip?-1:1)+src.width/2,v=p[1]-12-y+src.height;VG.drawImage(im,rd(u-im.width/2),rd(v-im.height/2))});
 VG.globalAlpha=1;VG.globalCompositeOperation="source-over";return VC}catch(z){warn(z);return src}};
/* ---------- cada lugar tiene algo que se usa ---------- */
function dice(A,k,a,b){if(A["_d"+k])return;A["_d"+k]=1;if(N.toast)N.toast(a,b)}
RU.usa=function(R,A,dt){var P=R.P,id=A.esc;if(!id||P.down||R.over||R.won)return;var dx=(P.x-A.x)/A.r,dy=(P.y-A.y)/A.ry,q=Math.sqrt(dx*dx+dy*dy)/(N.FORMA?N.FORMA.k(A,P.x,P.y):1);
 /* La carrera: el carril de arena te hace correr más */
 if(id==="badbuncio2"){if(A.t>3)dice(A,"c","Carril rápido","Corre por la arena de la orilla y vas más rápido");if(q>.8&&P.moving){P.x+=(P.mx||0)*46*dt;P.y+=(P.my||0)*46*dt;if(Math.random()<dt*16)R.FX.push({x:P.x-(P.mx||0)*8,y:P.y-1,vx:-(P.mx||0)*30,vy:-14,t:.35,T:.35,c:"#e8b478",g:60,sz:2})}}
 /* La siesta: cuatro almohadas te avientan al otro lado */
 else if(id==="mia3"){dice(A,"a","Almohadas","Pisa una de la orilla y te avienta al otro lado");A.ac=(A.ac||0)-dt;if(A.vu>0){A.vu-=dt;P.x+=A.vx*dt;P.y+=A.vy*dt;P.inv=Math.max(P.inv,.12)}else if(A.ac<=0)[[-1,-.42],[1,-.42],[-1,.52],[1,.52]].forEach(function(k){var X=A.x+k[0]*Math.sqrt(1-k[1]*k[1])*(A.r-10),Y=A.y+k[1]*(A.ry-8);if(Math.abs(P.x-X)<30&&Math.abs(P.y-Y)<22&&A.ac<=0){var a=A.x-P.x,b=A.y-P.y,d=Math.hypot(a,b)||1;A.vu=.42;A.vx=a/d*A.r*2.1;A.vy=b/d*A.r*2.1;A.ac=3.2;P.roll=P.roll>0?P.roll:.45;P.inv=Math.max(P.inv,.6);N.G.ring(P.x,P.y-6,40,"#ffd0ec");SFX.play("sube",{gap:.1})}})}
 /* El cenote: la orilla mojada refresca, con un tope por pelea */
 else if(id==="saul3"){dice(A,"g","Agua fresca","La orilla del cenote te cura poquito a poco");if(q>.84&&P.hp<P.max&&(A.cu||0)<P.max*.45){var h=P.max*.022*dt;P.hp=Math.min(P.max,P.hp+h);A.cu=(A.cu||0)+h;if(Math.random()<dt*9)R.FX.push({x:P.x+(Math.random()-.5)*18,y:P.y-2,vx:0,vy:-34,t:.5,T:.5,c:"#8affec",g:0,sz:2})}}};
/* ---------- el ruedo crece con cada fase ---------- */
var CRE=[1,1.07,1.14],oSt=B.start;
B.start=function(e){var r=oSt.apply(this,arguments),A=N.R&&N.R.arena;if(A&&A.e===e){A._r0=A.r;A._rr=A.ry/A.r}return r};
var oTi=B.tick;B.tick=function(dt){var r=oTi.apply(this,arguments),R=N.R,A=R&&R.arena;if(!A||A.end||!A._r0)return r;try{var e=A.e,m=R.map,to=A._r0*CRE[cl((e&&e.ph||1)-1,0,2)];if(m)to=mn(to,m.W/2-30,(m.H/2-54)/A._rr);
  if(Math.abs(to-A.r)>.4){A.r+=(to-A.r)*mn(1,dt*2.2);A.ry=A.r*A._rr;if(m){A.x=cl(A.x,A.r+14,m.W-A.r-14);A.y=cl(A.y,A.ry+72,m.H-A.ry-14)}}
  if(N.ESC&&N.ESC.tick){N.ESC.dt=dt;N.ESC.tick(R,A)}
  /* deja aire: el jefe grande no se queda parado encima de nadie */
  if(e&&!e.dead&&e._s&&e._s._ho&&!R.mirror&&!e.dash&&!e.act&&e.st!=="tele"&&!(e.trans>0)&&!(e.tired>0)&&!(e.hide>0)){var P=R.P,dx=e.x-P.x,dy=e.y-P.y;if(Math.abs(dx)<46&&dy>-6&&dy<96){e._enc=(e._enc||0)+dt;if(e._enc>.5){var s=(dx||1)<0?-1:1;if(Math.abs(e.x+s*60-A.x)>A.r*.8)s=-s;e.x+=s*74*dt}}else e._enc=0}
  if(RU.usa)RU.usa(R,A,dt)}catch(x){warn(x)}return r};
})(N);
