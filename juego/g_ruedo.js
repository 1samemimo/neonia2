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
/* ---------- el ruedo crece con cada fase ---------- */
var CRE=[1,1.07,1.14],oSt=B.start;
B.start=function(e){var r=oSt.apply(this,arguments),A=N.R&&N.R.arena;if(A&&A.e===e){A.r0=A.r;A.rr=A.ry/A.r}return r};
var oTi=B.tick;B.tick=function(dt){var r=oTi.apply(this,arguments),R=N.R,A=R&&R.arena;if(!A||A.end||!A.r0)return r;try{var e=A.e,m=R.map,to=A.r0*CRE[cl((e&&e.ph||1)-1,0,2)];if(m)to=mn(to,m.W/2-30,(m.H/2-54)/A.rr);
  if(Math.abs(to-A.r)>.4){A.r+=(to-A.r)*mn(1,dt*2.2);A.ry=A.r*A.rr;if(m){A.x=cl(A.x,A.r+14,m.W-A.r-14);A.y=cl(A.y,A.ry+72,m.H-A.ry-14)}}
  if(N.ESC&&N.ESC.tick){N.ESC.dt=dt;N.ESC.tick(R,A)}
  /* deja aire: el jefe grande no se queda parado encima de nadie */
  if(e&&!e.dead&&e._s&&e._s._ho&&!R.mirror&&!e.dash&&!e.act&&e.st!=="tele"&&!(e.trans>0)&&!(e.tired>0)&&!(e.hide>0)){var P=R.P,dx=e.x-P.x,dy=e.y-P.y;if(Math.abs(dx)<46&&dy>-6&&dy<96){e._enc=(e._enc||0)+dt;if(e._enc>.5){var s=(dx||1)<0?-1:1;if(Math.abs(e.x+s*60-A.x)>A.r*.8)s=-s;e.x+=s*74*dt}}else e._enc=0}
  if(RU.usa)RU.usa(R,A,dt)}catch(x){warn(x)}return r};
})(N);
