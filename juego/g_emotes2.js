/* NEONIA · EMOTES 2: caras grandes que actúan, voz propia y bailes.
   · Cada emote es una actuación del héroe que lo manda: busto de 64×64 dibujado con PX.S, 12 a 14 cuadros (anticipación, gesto, remate y
     reposo). Todos comparten esqueleto (cabeza, ojos, cejas, boca, manos y efecto); cada héroe trae su pelo, sombrero, máscara u orejas.
   · La voz se sintetiza con WebAudio: mismas sílabas, distinta garganta por héroe. Pomeo maúlla, Xolo ladra y Papitas ronronea.
   · Seis bailes originales dibujados con las articulaciones de cada héroe (pose → PX.S), sin girar ni estirar la imagen.
   · En la red viaja lo de siempre: el emote en em ("~id") y el baile en an ("&id"). Las versiones viejas ven al héroe en reposo.
   Va después de g_vivo.js. */
(function(N){"use strict";
if(!N||typeof PX==="undefined"||!N.EMO||!N.AH||!N.NET)return;
var AH=N.AH,M=AH.M,EMO=N.EMO,NET=N.NET,U=N.UI,TAU=Math.PI*2,RD=Math.PI/180,rd=Math.round,fl=Math.floor,mn=Math.min,mx=Math.max,ab=Math.abs;
var E2=N.EMO2={v:1,err:null,ms:0,mxm:0};
function fallo(e){if(!E2.err){E2.err=String(e&&e.stack||e);console.warn("emotes2",e)}}
function cl(v,a,b){return v<a?a:v>b?b:v}
function sn(v){return Math.sin(v*TAU)}
function cs(v){return Math.cos(v*TAU)}
function lienzo(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
var INK="#07050e",W="#ffffff",sph=PX.sph,flat=PX.flat;

/* ================= PINCEL CON EJES PROPIOS =================
   Gira y aplasta la geometría (nunca la imagen): cada pixel pregunta en qué punto de la cabeza cae. */
function Eje(s,x,y,a,sx,sy,ox,oy){this.s=s;this.x=x;this.y=y;this.a=a||0;this.c=Math.cos(this.a*RD);this.z=Math.sin(this.a*RD);this.sx=sx||1;this.sy=sy||1;this.ox=ox;this.oy=oy}
var EP=Eje.prototype;
EP.va=function(u,v){var a=(u-this.ox)*this.sx,b=(v-this.oy)*this.sy;return[this.x+a*this.c-b*this.z,this.y+a*this.z+b*this.c]};
/* barrido propio: avanza por renglón sin volver a multiplicar. Con {on,nocast} pinta ENCIMA sin cambiar de capa (así un mechón no se
   vuelve línea de tinta). */
EP.fill=function(t,b,m,f,op){op=op||{};var q=this,s=q.s,w=s.w,c=q.c/q.sx,d=q.z/q.sx,e=q.z/q.sy,h=q.c/q.sy,A=q.va(b[0],b[1]),B=q.va(b[2],b[1]),C=q.va(b[0],b[3]),D=q.va(b[2],b[3]),
  x0=mx(0,fl(mn(A[0],B[0],C[0],D[0])-1)),x1=mn(w-1,Math.ceil(mx(A[0],B[0],C[0],D[0])+1)),y0=mx(0,fl(mn(A[1],B[1],C[1],D[1])-1)),y1=mn(s.h-1,Math.ceil(mx(A[1],B[1],C[1],D[1])+1)),
  sobre=op.on&&op.nocast,L=sobre?0:++s.L,fx=op.fx?s.hex(m):null,om=op.onm,fn=typeof f==="function",M0=s.m,T0=s.t,C0=s.c,L0=s.l,O0=s.o,o=op.nol?0:1,l=op.nocast?0:L,tt=f==null?2:f;
 if(op.ink&&L)s.ink[L]=op.ink;
 for(var y=y0;y<=y1;y++){var J=y+.5-q.y,u=(x0+.5-q.x)*c+J*d+q.ox,v=-(x0+.5-q.x)*e+J*h+q.oy,i=y*w+x0;for(var x=x0;x<=x1;x++,i++,u+=c,v-=e){if(op.on&&(!M0[i]||om&&om.indexOf(M0[i])<0))continue;if(!t(u,v))continue;M0[i]=m;T0[i]=fn?f(u,v):tt;C0[i]=fx;if(!sobre){L0[i]=l;O0[i]=o}}}
 return q};
EP.ell=function(cx,cy,rx,ry,m,f,op){var k=op&&op.clip2;return this.fill(function(x,y){var a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<=1&&(!k||k(x,y))},[cx-rx,cy-ry,cx+rx,cy+ry],m,f,op)};
EP.rect=function(x,y,w,h,m,f,op){return this.fill(function(a,b){return a>=x&&a<x+w&&b>=y&&b<y+h},[x,y,x+w,y+h],m,f,op)};
EP.cap=function(x1,y1,x2,y2,r,m,f,op){var dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1e-6;return this.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l;t=t<0?0:t>1?1:t;var a=x1+dx*t-x,b=y1+dy*t-y;return a*a+b*b<=r*r},[mn(x1,x2)-r,mn(y1,y2)-r,mx(x1,x2)+r,mx(y1,y2)+r],m,f,op)};
/* hueso que adelgaza */
EP.pico=function(x1,y1,x2,y2,r1,r2,m,f,op){var dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1e-6,r=mx(r1,r2);return this.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l;t=t<0?0:t>1?1:t;var a=x1+dx*t-x,b=y1+dy*t-y,q=r1+(r2-r1)*t;return a*a+b*b<=q*q},[mn(x1,x2)-r,mn(y1,y2)-r,mx(x1,x2)+r,mx(y1,y2)+r],m,f,op)};
EP.poly=function(p,m,f,op){var a=1e9,b=1e9,c=-1e9,d=-1e9,i,n=p.length;for(i=0;i<n;i+=2){a=mn(a,p[i]);c=mx(c,p[i]);b=mn(b,p[i+1]);d=mx(d,p[i+1])}
 return this.fill(function(x,y){for(var q=false,i=0,j=n-2;i<n;j=i,i+=2)if((p[i+1]>y)!==(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])q=!q;return q},[a,b,c,d],m,f,op)};
/* trazo fino sobre una pieza ya puesta (mechón, costura, pliegue) */
EP.raya=function(x1,y1,x2,y2,m,t,on,r){if(typeof t==="string")return this.cap(x1,y1,x2,y2,r||.55,t,null,{fx:1,on:1,onm:on?on.pop?on:[on]:[m],nocast:1});return this.cap(x1,y1,x2,y2,r||.55,m,flat(t),{on:1,onm:on?[on]:[m],nocast:1})};
/* mapa de pixeles: el centro se mueve con la cabeza, los pixeles quedan derechos */
EP.mapa=function(u,v,R,K2,esp,ik){var p=this.va(u,v),w=R[0].length,X=rd(p[0]-w/2),Y=rd(p[1]-R.length/2),s=this.s,i,j,c,L=0;if(ik){L=++s.L;s.ink[L]=ik}for(j=0;j<R.length;j++)for(i=0;i<w;i++){c=K2[R[j].charAt(esp?w-1-i:i)];if(c)punto(s,X+i,Y+j,c,L)}return this};
function punto(s,X,Y,c,L){if(X<0||Y<0||X>=s.w||Y>=s.h)return;var i=Y*s.w+X;s.m[i]=c;s.t[i]=2;s.c[i]=c;s.l[i]=L;s.o[i]=1}
/* pieza plana de neón o efecto con su propia tinta */
function FX(ink){return{fx:1,ink:ink||"fx",nocast:1}}

/* mismo acabado que PX.S.render (tinta pareja, tres planos, separación entre piezas), con rampas guardadas */
var RP={},HX={};
function u32(h){var c=HX[h];if(c)return c;var n=parseInt(h.slice(1),16);return HX[h]=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16&255)>>>0}
function rampa(s,m,f){var b=rd(f*24),k=m+"|"+b,R=RP[k];if(R)return R;f=b/24;var LK=PX.LOOK,r=PX.ramp(s.hex(m)),q=PX.toHsv(r[2]),pi=q[0]>8&&q[0]<42&&q[1]>18&&q[1]<68&&q[2]>45,cla=q[2]>82&&q[1]<22,kv=1,ks=1;
 if(!pi){if(f>.2){kv=cla?.96:1-(1-LK.masa)*mn(1,(f-.12)/.25)*.8;ks=1.04}else if(f<.08&&q[1]>35){kv=1.06;ks=1.06}}
 return RP[k]=r.map(function(c,j){if(kv!==1||ks!==1){var h=PX.toHsv(c);c=PX.hsv(h[0],h[1]*ks,h[2]*kv)}c=j===0?PX.mix(c,INK,(f>.2&&!pi?.7:LK.s0)*(pi?.5:1)):j===1?PX.mix(c,INK,(f>.2&&!pi?.42:LK.s1)*(pi?.42:1)):c;return u32(c)})}
var IX=u32(INK);
function pinta(s){var w=s.w,h=s.h,n=w*h,m=s.m,t=s.t,c=s.c,l=s.l,o=s.o,K2=s.ink,cv=lienzo(w,h),g=cv.getContext("2d"),im=g.createImageData(w,h),D=new Uint32Array(im.data.buffer),ar={},tot=0,i,j,G={},q,e;
 for(i=0;i<n;i++)if(m[i]&&!c[i]){ar[m[i]]=(ar[m[i]]||0)+1;tot++}for(q in ar)G[q]=rampa(s,q,ar[q]/(tot||1));
 for(i=n-1;i>=0;i--){if(!m[i])continue;if(c[i]){D[i]=u32(c[i]);continue}var z=t[i];j=i-w;if(j>=0&&m[j]&&m[j]!==m[i]&&l[j]>l[i])z=z>3?2:0;D[i]=G[m[i]][z]}
 for(i=0;i<n;i++){if(!m[i])continue;var x=i%w,li=l[i],ki=K2[li];for(q=0;q<4;q++){if(q===0){if(!x)continue;j=i-1}else if(q===1){if(x===w-1)continue;j=i+1}else if(q===2){j=i+w;if(j>=n)continue}else{j=i-w;if(j<0)continue}if(!m[j]||l[j]<=li)continue;e=K2[l[j]];if(e&&e!==ki){D[i]=IX;break}}}
 for(i=0;i<n;i++){if(m[i])continue;x=i%w;if(i>=w&&m[i-w]&&o[i-w]||i+w<n&&m[i+w]&&o[i+w]||x&&m[i-1]&&o[i-1]||x<w-1&&m[i+1]&&o[i+1])D[i]=IX}
 g.putImageData(im,0,0);return cv}

/* ================= OJOS ================= */
var OJ={
 o:[".KKKKKK.","KwIIIIwK","KwWWpIwK",".wWWpIw.",".wIppIw.",".wippiw.",".wiiiiw.","..wiiw..","..nnnn.."],
 f:["KK......",".KKKK...","KwIKKKK.",".wWWpKKK",".wWWpIwK",".wIppIw.",".wiiiiw.","..nnnn.."],
 h:["...KK...","..KKKK..",".KKKKKK.","KKK..KKK","KK....KK","K......K"],
 H:["KKK.....",".KKKKK..","...KKKK.",".....KKK","...KKKK.",".KKKKK..","KKK....."],
 b:["K......K","KK....KK",".KKKKKK.","..KKKK..",".n.nn.n."],
 w:["..KKKK..",".KwwwwK.","KwwwwwwK","KwwiiwwK","KwwppwwK","KwwwwwwK",".KwwwwK.","..KKKK.."],
 t:[".KKKKKK.","KIIIIIIK","KWWWpIIK","KWWWppIK","KWWppIiK","KIppWWiK","KiipWWiK","KAAAAAAK",".AWAAWA."],
 c:[".RR...RR.","RvvR.RRRR","RvRRRRRRR","RRRRRRRRR",".RRRRRRR.","..RRRRR..","...RRR...","....R...."],
 C:[".RRR...RRR.","RvvRR.RRRRR","RvvRRRRRRRR","RvRRRRRRRRR","RRRRRRRRRRR",".RRRRRRRRR.","..RRRRRRR..","...RRRRR...","....RRR....",".....R....."],
 x:["KK....KK","KKK..KKK",".KKKKKK.","..KKKK..",".KKKKKK.","KKK..KKK","KK....KK"],
 d:["ssssssss","ssssssss","KKKKKKKK",".wIppIw.",".wiiiiw.","..nnnn.."],
 v:["..KKKK..",".KwwwwK.","KwwwwwwK","KwwwwwwK","KwwwwwwK","KwwwwwwK",".KwwwwK.","..KKKK.."],
 s:["....Y....","....Y....","...YWY...","YYYYWWYYY",".YYYWYYY.","..YYYYY..","..YYYYY..",".YYY.YYY.",".Y.....Y."]};
/* ojos chicos: caben detrás de unos lentes */
var OC={};for(var oz in OJ)OC[oz]=OJ[oz];OC.o=[".KKKK.","KIIIIK","wWWpIw","wWppIw","wippiw",".wiiw."];OC.f=["K.....","KKKK..","wWKKKK","wWppIK","wippiw",".wiiw."];OC.d=["ssssss","KKKKKK","wIppIw",".wiiw."];OC.h=["..KK..",".KKKK.","KK..KK","K....K"];OC.H=["KK....",".KKK..","...KKK",".KKK..","KK...."];OC.b=["K....K","KK..KK",".KKKK.",".n..n."];OC.t=[".KKKK.","KWWpIK","KWWppK","KIpWWK","KipWWK","KAAAAK",".AWWA."];OC.x=["KK..KK",".KKKK.","..KK..",".KKKK.","KK..KK"];OC.w=[".KKKK.","KwwwwK","KwpiwK","KwiiwK","KwwwwK",".KKKK."];OC.v=[".KKKK.","KwwwwK","KwwwwK","KwwwwK","KwwwwK",".KKKK."];
/* pantalla (visor de Turbo y de Pixa): los ojos son luces */
var LD={o:[".KKK.","KWWKK","KWKKK","KKKKK","KKKKK","KKKKK",".KKK."],f:["KK....","KKKK..","KKKKKK","KWKKK.","KKKK..",".KK..."],h:["..KK..",".KKKK.","KK..KK","K....K"],H:["KK....",".KKK..","...KKK",".KKK..","KK...."],b:["KKKKKK","KKKKKK"],w:[".KKKK.","KK..KK","K....K","K.KK.K","KK..KK",".KKKK."],
 t:[".KKKK.","KWWKKK","KWWKKK","KWKKWK","KKKKKK","KKKKKK",".KKKK."],c:OJ.c,C:OJ.C,x:["KK..KK",".KKKK.","..KK..",".KKKK.","KK..KK"],d:["KKKKKK","......","KKKKKK","KWKKK."],v:[".KKKK.","KK..KK","K....K","K....K","KK..KK",".KKKK."],s:OJ.s};
function ojos(k,D){var p=k.p,T=k.H,e=p.ey,A=D.led?LD:OJ,dx=D.ex||6.6,y=(D.ey||35)+(p.eyy||0),K2=D.kk||(D.kk=D.led?{K:D.led,W:W,R:"#ff3d7a",v:"#ffd0e4",Y:"#ffd23c"}:{K:D.pest||"#1a0f1e",w:"#f4f1ff",i:D.iris[0],I:D.iris[1],p:"#0c0716",W:W,n:D.som,s:D.lid,A:"#7fe0ff",R:"#ff3d6a",v:"#ffd0e4",Y:"#ffd23c"});
 if(D.ojo==="chico")A=OC;var a=e.charAt(0),b=e.charAt(1)||a,ox=p.lk?p.lk[0]:0,oy=p.lk?p.lk[1]:0;T.mapa(32-dx+ox,y+oy,A[a],K2,0);T.mapa(32+dx+ox,y+oy,A[b],K2,1);
}
function cejas(k,D){if(D.led||D.sinceja)return;var p=k.p,T=k.H,dx=D.ex||6.6,y=(D.ey||35)+(p.eyy||0),q=p.bw||[0,0],by=y-7.6-q[1]+(D.cy||0),an=q[0]*.16,m=D.ceja,r=D.cr||1.05,O={fx:1,ink:"cj",nocast:1};
 T.pico(32-dx-3.6,by-an*2.2,32-dx+3.2,by+an*2.2,r*.8,r*1.15,m,null,O);T.pico(32+dx+3.6,by-an*2.2,32+dx-3.2,by+an*2.2,r*.8,r*1.15,m,null,O)}

/* ================= BOCAS: [tipo, medio ancho, apertura] ================= */
var CB={K:INK};
function boca(k,D){var q=k.p.mo||["s"],T=k.H,x=32+(q[3]||0),y=(D.my||42.6)+(q[4]||0),t=q[0],w=q[1]||4,o=q[2]||4,dn="#4a0f2c",le="#e4506e",di="#fff6ee",kk=D.pest||"#1a0f1e";CB.K=kk;
 if(t==="s")T.mapa(x,y,["K....K",".KKKK."],CB);
 else if(t==="S")T.mapa(x,y,["K......K","KK....KK",".KKKKKK."],CB);
 else if(t==="n")T.mapa(x,y,["KKKK"],CB);
 else if(t==="r")T.mapa(x,y,[".KKKK.","K....K"],CB);/* triste */
 else if(t==="z")T.mapa(x,y,[".KK..KK.","K..KK..K"],CB);/* tiembla */
 else if(t==="u")T.mapa(x,y,["K...K...K","KK.KKK.KK",".KKK.KKK."],CB);/* de gato */
 else if(t==="q")T.mapa(x,y,["KKK.","..KK",".KK.","..KK","KKK."],CB);/* beso */
 else if(t==="m")T.mapa(x,y,["K......K",".KKKKKK."],CB);
 else if(t==="g"){/* carcajada: medio círculo con dientes y lengua */
  T.fill(function(a,b){var u=(a-x)/(w+1.1),v=(b-y+1)/(o+2);return v>=0&&u*u+v*v<=1},[x-w-2,y-1.2,x+w+2,y+o+2],kk,null,FX("bo"));T.fill(function(a,b){var u=(a-x)/w,v=(b-y)/o;return v>=0&&u*u+v*v<=1},[x-w-1,y,x+w+1,y+o+1],dn,null,FX("bo"));
  T.fill(function(a,b){var u=(a-x)/w,v=(b-y)/o,c=(a-x)/(w*.62),d=(b-y-o)/(o*.52);return v>=0&&u*u+v*v<=1&&c*c+d*d<=1},[x-w,y,x+w,y+o+1],le,null,FX("bo"));
  T.fill(function(a,b){var u=(a-x)/w,v=(b-y)/o;return v>=0&&b<y+mx(1.4,o*.26)&&u*u+v*v<=1},[x-w-1,y,x+w+1,y+3],di,null,FX("bo"));if(D.colmillo)T.poly([x+w*.35,y+1,x+w*.8,y+1,x+w*.58,y+o*.55],di,null,FX("bo"))}
 else if(t==="o"){T.ell(x,y+o*.4,w+1.1,o+1.1,kk,null,FX("bo"));T.ell(x,y+o*.4,w,o,dn,null,FX("bo"));if(o>3)T.ell(x,y+o*1.1,w*.7,o*.45,le,null,{fx:1,on:1,onm:[dn],nocast:1})}
 else if(t==="a"){/* llanto: medio círculo al revés, ondulado */var on=q[5]||0;T.fill(function(a,b){var u=(a-x)/(w+1.2),v=(y+o-b)/(o+1.4);return b<=y+o+1.2+Math.sin((a-x)*.9+on)*.9&&u*u+v*v<=1.05},[x-w-2,y-2,x+w+2,y+o+3],kk,null,FX("bo"));T.fill(function(a,b){var u=(a-x)/w,v=(y+o-b)/o;return b<=y+o+Math.sin((a-x)*.9+on)*.9-.4&&u*u+v*v<=1},[x-w-1,y-1,x+w+1,y+o+2],dn,null,FX("bo"));T.ell(x,y+o,w*.6,o*.42,le,null,{fx:1,on:1,onm:[dn],nocast:1})}
 else if(t==="e"){/* dientes apretados */T.fill(function(a,b){var u=ab(a-x)-(w-1.6),v=ab(b-y-1)-(o*.5-1.6);u=u<0?0:u;v=v<0?0:v;return u*u+v*v<=6.4},[x-w-2,y-o,x+w+2,y+o+2],kk,null,FX("bo"));T.fill(function(a,b){var u=ab(a-x)-(w-1.6),v=ab(b-y-1)-(o*.5-1.6);u=u<0?0:u;v=v<0?0:v;return u*u+v*v<=2.6},[x-w-1,y-o,x+w+1,y+o+1],di,null,FX("bo"));
  for(var i=-2;i<3;i++)T.rect(x+i*2.4-.3,y-o,.9,o*2+2,"#b9a8b8",null,{fx:1,on:1,onm:[di],nocast:1});T.rect(x-w,y+.7,w*2,.9,kk,null,{fx:1,on:1,onm:[di,"#b9a8b8"],nocast:1})}
 else if(t==="l"){T.mapa(x,y,["K......K","KK....KK",".KKKKKK."],CB);T.ell(x+3.4,y+2.4,2.5,2.9,kk,null,FX("bo"));T.ell(x+3.4,y+1.9,1.5,2.2,le,null,FX("bo"))}
 else if(t==="b"){T.ell(x+w*.2,y+1,w+1.1,o*.6+1.1,kk,null,FX("bo"));T.ell(x+w*.2,y+1,w,o*.6,dn,null,FX("bo"))}}

/* ================= MANOS: [tipo, x, y, ángulo, espejo, tamaño] en pixeles del lienzo ================= */
function manos(k,D){var L=k.p.hd;if(!L)return;for(var i=0;i<L.length;i++)mano(k,D,L[i],i)}
function mano(k,D,q,i){var s=k.s,t=q[0],x=q[1],y=q[2],a=q[3]||0,e=q[4]?-1:1,z=q[5]||1,m=D.mano,ik="m"+i,ik2="M"+i,T=new Eje(s,x,y,a,e*z,z,0,0),Q={ink:ik},Q2={ink:ik2};
 /* brazo: sale de abajo, con manga y puño */
 if(!q[6]){var d=[Math.sin(-a*RD),Math.cos(-a*RD)],x1=x+d[0]*5*z,y1=y+d[1]*5*z,X0=q[7]!=null?q[7]:x+(x<32?-3:3)*(y<44?1.6:.6),Y0=74;new Eje(s,0,0,0,1,1,0,0).pico(x1,y1,X0,Y0,3.5*z,5,D.manga,sph(mn(x1,X0)-2,mn(y1,Y0),8,30,.05),{ink:"br"+i});
  if(D.puno)new Eje(s,x1,y1,a,1,1,0,0).rect(-4.2*z,-1.4,8.4*z,3,D.puno,flat(3),{ink:"br"+i})}
 var R=sph(-1.6,-2,6.4,6.4,.16);
 if(D.pata){/* patita de gato o de perro */T.ell(0,0,5.2,5,m,sph(-1.8,-2.2,6,6,.2),Q);
  if(t==="abre"||t==="gato"||t==="alto"){T.ell(0,1.4,2.2,1.8,D.cojin,flat(2),{ink:ik2});[-3,0,3].forEach(function(u,j){T.ell(u,-2.4-(j===1?.9:0),1.1,1.2,D.cojin,flat(2),{ink:ik2})})}else{T.raya(-1.6,-4.4,-1.6,-1.8,m,0);T.raya(1.6,-4.4,1.6,-1.8,m,0)}
  if(t==="ok"){T.pico(-1,-3.6,-1.6,-9,2.4,2,m,R,Q2)}return}
 if(t==="puno"){T.ell(0,0,5,4.7,m,R,Q);T.cap(-4,.4,1.4,1.8,1.7,m,sph(-2,0,4,3,.3),Q2);[-1.6,1.2,3.6].forEach(function(u){T.raya(u,-4.4,u-.2,-1.4,m,0)})}
 else if(t==="frente"){/* puño hacia la pantalla */T.ell(0,0,6,5.4,m,sph(-2,-2.6,7.4,7,.12),Q);for(var j=0;j<4;j++)T.ell(-4+j*2.7,-1.4,1.7,2.3,m,sph(-4.6+j*2.7,-2.6,2.2,3,.25),{ink:ik+"d"+j});T.cap(-3,3,2.6,3.2,1.5,m,sph(-2,2,4,3,.2),Q2)}
 else if(t==="ok"){T.pico(-1.4,-2.6,-2.2,-9.4,2.3,1.9,m,sph(-2.8,-8,3,6,.25),Q2);T.ell(0,0,5.2,4.8,m,R,Q);[-1.8,.6,3].forEach(function(v){T.raya(.2,v,4.4,v+.2,m,0)});T.raya(-2.8,-9,-2.6,-7,m,4)}
 else if(t==="abre"){var A=[[-4.6,-3,-38],[-2.6,-5,-14],[.2,-5.6,2],[2.8,-4.6,18]],g;for(g=0;g<4;g++){var b=A[g][2]*RD;T.cap(A[g][0]*.6,A[g][1]*.5,A[g][0]+Math.sin(b)*4.2,A[g][1]-Math.cos(b)*4,1.35,m,sph(A[g][0]-1,A[g][1]-4,2.6,6,.2),{ink:ik+"d"+g})}T.pico(3,1.6,7,-.6,1.7,1.3,m,R,Q2);T.ell(0,0,4.6,4.4,m,R,Q);T.raya(-2.4,1,1.8,2.2,m,1)}
 else if(t==="dedo"){T.pico(.6,-2.6,1,-9.4,1.7,1.35,m,sph(0,-8,2.6,6,.25),Q2);T.ell(0,0,4.8,4.4,m,R,Q);T.cap(-3.4,.2,1,1.4,1.5,m,sph(-2,0,4,3,.3),{ink:ik+"t"});T.raya(2.6,-1.6,4.2,-1.2,m,0)}
 else if(t==="gato"){T.ell(0,0,4.9,5,m,R,Q);[-2.8,0,2.8].forEach(function(u,j){T.ell(u,-3.4-(j===1?.7:0),1.75,2.2,m,sph(u-.8,-5,2.2,3,.25),{ink:ik+"d"+j})})}
 else if(t==="toma"){T.ell(0,0,4.8,4.4,m,R,Q);[-2.4,.2,2.8].forEach(function(v,j){T.cap(-3.6,v,3.6,v+.3,1.35,m,sph(-2,v-1,5,2.4,.25),{ink:ik+"d"+j})})}
 else T.ell(0,0,4.8,4.6,m,R,Q)}

/* ================= CABEZA HUMANA BASE ================= */
function cara(k,D){var T=k.H,m=D.piel,p=k.p;
 if(!D.sinoreja){T.ell(19.2,36.4,2.7,3.6,m,sph(18.6,35,3.2,4,.05),{ink:"or"});T.ell(44.8,36.4,2.7,3.6,m,sph(44,35,3.2,4,-.35),{ink:"or"})}
 T.fill(function(x,y){var a=(x-32)/13.2,b=(y-33.4)/12.4;if(y<36)return a*a+b*b<=1;var c=(x-32)/(13.2-(y-36)*.32),d=(y-36)/11.8;return c*c+d*d<=1},[18,20,46,49],m,function(x,y){/* planos: mejilla y mandíbula del lado de la sombra */var v=(x-32)*.8+(y-34)*.42;return y<30.2?1:v>11.4?1:y>45.8?1:v<-9.2&&y<41?3:2},{ink:"ca"});
 if(p.cc){T.ell(p.cc>1?21.6:42.4,43,5,4.4,m,function(x,y){return p.cc>1?3:2},{ink:"ca"})}
 if(p.bl||D.rubor){var c=p.bl>1?"#ff5a6e":D.rubor||"#e07a68";T.ell(21.8,41,2.5,1.5,c,null,{fx:1,on:1,onm:[m],nocast:1});T.ell(42.2,41,2.5,1.5,c,null,{fx:1,on:1,onm:[m],nocast:1})}
 /* rojo que sube del cuello o palidez que baja */
 if(p.ti){var r=p.ti;T.fill(function(x,y){return y>r[1]&&y<48.6},[17,r[1],47,49],r[0],function(x,y){return y<r[1]+1.2?2:(x-32)*.8+(y-34)*.42>11.4?1:2},{on:1,onm:[m],ink:"ca",nocast:1})}}
function nariz(k,D){if(D.sinnariz)return;k.H.raya(31.4,39.6,32.8,39.8,D.piel,1,D.piel,.62)}
function cuello(k,D){k.B.cap(32,46,32,56,4.6,D.piel,flat(1),{ink:"cu"})}

/* ================= LOS HÉROES ================= */
var ORO=M(["#4a2414","#96561a","#e0a028","#ffd257","#fff2b4"]),BLA=M(["#3c4258","#8089a4","#c4ccdc","#eef2f8","#ffffff"]),CIA=M(["#0c3448","#15809a","#26d2e4","#8ef6ff","#ecffff"]);
var H={};E2.H=H;
/* ---------- NOVA: melena plateada, estrella y bufanda ---------- */
(function(){var SK=M(["#4a2a20","#a96a50","#dba584","#efc8a8","#fae2cc"]),HA=M(["#39424f","#7d8b9b","#b9c6d2","#eaf3f8","#ffffff"]),BU=M(["#4e160c","#9c3414","#e8601f","#ff8a3c","#ffb870"]),JK=M(["#0b0d18","#161c2e","#212a41","#384866","#536890"]);
H.nova={ac:"#ff7a2a",piel:SK,mano:SK,manga:JK,puno:ORO,iris:["#5ff2ff","#1c93b8"],som:"#a96a50",lid:"#c08a6c",ceja:"#66768a",cr:1,rubor:"#ee9a80",
 atras:function(k){var T=k.L,l=k.p.lg;T.ell(32,31,18.2,17,HA,sph(26,24,21,20,-.42),{ink:"hb"});T.poly([14.4,32,18,49+l,23,52+l*1.4,27,49,37,49,41,52+l*1.4,46,49+l,49.6,32],HA,function(x,y){return y>47?0:1},{ink:"hb"});
  },
 cuerpo:function(k){var B=k.B,l=k.p.lg,w=sn(k.p.ph)*2;/* cola de la bufanda */B.poly([22,53,14,54+l,5,58+l*1.6+w,1,64+l*2+w,9,66+w,16,61+l,25,59],BU,function(x,y){return x<8?1:y<57+l?3:2},{ink:"b0"});B.raya(6,61+w+l,18,57+l,BU,1);
  B.poly([12,76,14,61,21,55.6,43,55.6,50,61,52,76],JK,function(x,y){return x<24?3:x>42?1:2},{ink:"to"});B.poly([27,56,37,56,34.6,76,29.4,76],BLA,flat(1),{ink:"to2"});B.raya(26.6,57,28.8,75,ORO,3,JK,.8);B.raya(37.4,57,35.2,75,ORO,2,JK,.8);
  cuello(k,H.nova);B.ell(32,53.6,11.8,5,BU,function(x,y){return y<50.6?1:x>38?1:x<27&&y<54?3:2},{ink:"bu"});B.raya(22.6,54.4,33,57.4,BU,0);B.raya(25,51.4,38,54.6,BU,0);B.ell(24.4,55.6,3.5,3.2,BU,sph(23,54,4,4,.2),{ink:"bn"})},
 frente:function(k){var T=k.L;/* patillas largas */T.poly([15.4,29,20.4,27,21.2,34,20.4,43,17.6,49+k.p.lg,14.8,42],HA,function(x){return x<18?3:2},{ink:"hs"});T.poly([48.6,29,43.6,27,42.8,34,43.6,43,46.4,49+k.p.lg,49.2,42],HA,function(x){return x>46?1:2},{ink:"hs"});
  /* casco con fleco de lado */T.fill(function(x,y){var a=(x-32)/17.4,b=(y-29)/17;if(a*a+b*b>1||y>31)return false;var f=x<27?31-(27-x)*.18:x<38?26+(x-27)*.38:30.4-(x-38)*.1;return y<f},[14,11,50,32],HA,sph(26,20,20,18,.02),{ink:"ht"});
  T.poly([26.4,24,37,25,30.4,30.8],HA,flat(2),{ink:"ht"});T.poly([33,24,45,26,43.4,32.4,39,29],HA,flat(2),{ink:"ht"});T.poly([19,24,27.4,24,20.8,33],HA,flat(3),{ink:"ht"});
  var g="#75869a";T.raya(29,13.6,24,22,HA,g);T.raya(33.4,13,31.4,21,HA,g);T.raya(39,14.4,42.4,23,HA,g);T.raya(31,22.6,27,29,HA,g);T.raya(40.4,24.6,42.8,31,HA,g);T.raya(45,19,47.4,27,HA,"#56657a");
  T.raya(24.6,15.8,19.6,22,HA,W,0,.8);T.raya(27.6,17,25,20.6,HA,W);T.raya(35.6,16,37.2,20,HA,"#e6f0f6",0,.8);T.raya(17,34,17,42,HA,W);
  /* estrella */T.poly([22.4,17.4,23.8,20.8,27.4,21,24.6,23.4,25.6,27,22.4,25,19.2,27,20.2,23.4,17.4,21,21,20.8],ORO,function(x,y){return x<22?4:y>23.6?1:3},{ink:"es"})}}})();

/* ---------- VOLT: pelo parado y goggles en la frente ---------- */
(function(){var SK=M(["#522c19","#b0623e","#dfa678","#f0c294","#fbe0c0"]),HA=M(["#07090f","#111927","#1d293b","#3a5068","#6d8ca6"]),NV=M(["#0c131c","#1f293b","#2f3d55","#43577a","#5f7a9c"]),NA=M(["#5e1d0f","#a83c16","#ec6627","#ff8a48","#ffb478"]);
var D=H.volt={go:[10,9],dy:1,su:.55,ac:"#2cd8ff",piel:SK,mano:NV,manga:SK,puno:ORO,iris:["#59eeff","#1787b0"],som:"#b0623e",lid:"#c08558",ceja:"#141c2a",cr:1.25,
 atras:function(k){k.L.poly([15,30,11,21,17.6,22,15,12,23,15,24,5.6+k.p.lg,31,11,37,3.6+k.p.lg,40,11.6,49,8,47.6,16,54,18.6,48.6,24,51,31,46,38,18,38],HA,sph(26,20,22,20,-.3),{ink:"hb"})},
 cuerpo:function(k){var B=k.B;B.poly([9,76,11,61,20,55,44,55,53,61,55,76],NV,function(x){return x<21?3:x>43?1:2},{ink:"to"});B.poly([13,58,21,54.6,52,76,40,76],NA,function(x,y){return x-y*.9<-34?3:2},{ink:"tir"});B.raya(16,57.6,45,76,ORO,3,NA,.6);B.ell(26.6,64.6,2.7,2.7,ORO,sph(25.6,63,3,3,.2),{ink:"hb1"});cuello(k,D);B.poly([22.6,54,27,50.6,32,57.6,37,50.6,41.4,54,35,61,29,61],NV,function(x){return x<31?3:1},{ink:"co"})},
 frente:function(k){var T=k.L,g="#4e6a88";T.poly([16.8,34,15.6,24,19,17,26,12.6,36,11.6,44,15,48.6,23,47.4,34,44.8,28.6,43.6,31.4,40,27.4,36.4,31.6,33,27.8,28,32.4,25,28,21.6,31.6,19.4,28.4],HA,sph(26,17,20,18,-.1),{ink:"ht"});T.raya(24,14.6,20,20,HA,g,0,.8);T.raya(30,13.4,28,18,HA,g,0,.7);T.raya(39,13.6,41,18,HA,"#38506a",0,.7);
  /* goggles */T.poly([15.4,21,48.8,21,48.8,25.4,15.4,25.4],HA,flat(0),{ink:"ga"});[[24.4,0],[39.8,1]].forEach(function(q){T.ell(q[0],23,7,5.4,ORO,function(x,y){return y<21?4:y>25.4?1:3},{ink:"gg"+q[1]});T.ell(q[0],23,5,3.6,CIA,function(x,y){return x+y<q[0]+20.6?4:x-y>q[0]-21?1:2},{ink:"gv"+q[1]});T.raya(q[0]-1.4,25.6,q[0]+2.4,20.4,CIA,W,0,.6)});T.rect(30.6,21.6,3,2.8,ORO,flat(2),{ink:"ga2"})}}})();
/* ---------- KUMO: sombrero de paja, canas y embozo ---------- */
(function(){var SK=M(["#3a1e1c","#7e4c3a","#b0744f","#d59c72","#f0c49c"]),PJ=M(["#4a3219","#a06c38","#e0a457","#f6c878","#ffe9b4"]),CN=M(["#565c6c","#98a2b2","#cdd6de","#f4f8fb","#ffffff"]),EB=M(["#090a10","#171a24","#2a2f3e","#434a5e","#626c84"]),CP=M(["#242833","#454b59","#6b7381","#959daa","#c4cbd3"]);
var D=H.kumo={go:[11,12],dy:1,su:.4,cy:4.4,ac:"#7fd8e8",piel:SK,mano:SK,manga:CP,puno:EB,iris:["#8ff0ff","#3f93b4"],som:"#7e4c3a",lid:"#96603f",ceja:"#e4eaef",cr:1.4,sinnariz:1,ey:35.4,
 atras:function(k){var T=k.L,l=k.p.lg;T.poly([17,30,15,44,17.6,52+l,22,48,42,48,46.4,52+l,49,44,47,30],CN,function(x,y){return x>44?0:1},{ink:"hb"})},
 cuerpo:function(k){var B=k.B;B.poly([5,76,8,62,18,54.6,46,54.6,56,62,59,76],CP,function(x,y){return x<19?3:x>44?1:2},{ink:"to"});B.raya(17,60,13,75,CP,"#4a505e");B.raya(47,60,51,75,CP,"#383e4a");B.poly([27,56,37,56,35,76,29,76],EB,flat(1),{ink:"t2"});B.raya(26.4,57,28.4,75,CIA,2,CP,.8);B.raya(37.6,57,35.6,75,CIA,1,CP,.8);cuello(k,D);B.poly([18,56,21,47.6,28,53,36,53,43,47.6,46,56,38,61,26,61],CP,function(x,y){return x<27?3:x>39?1:2},{ink:"cz"});B.raya(21,49,27,54.6,CP,CIA?"#7fd8e8":0,0,.6)},
 boca:function(k){/* el embozo habla: se infla, se frunce o baja con la quijada */var T=k.H,q=k.p.mo||["s"],t=q[0],o=/[goab]/.test(t)?q[2]||4:0,b=48.6+o*.62,m=t==="S"||t==="s"||t==="u"||t==="g"?-1.4:t==="r"||t==="z"||t==="a"?1.6:0,x=q[3]||0;
  T.poly([18.2,37.6,24,39.6+m*.5,32,38.4,40,39.6+m*.5,45.8,37.6,45,44+o*.3,40.6+x*.5,b-1.6,32+x,b+1.6,23.4+x*.5,b-1.6,19,44+o*.3],EB,function(x,y){return y<41.6&&x<38?3:x>40||y>b-2?1:2},{ink:"eb"});T.raya(21,43,29,45.4+o*.4,EB,"#141722");T.raya(43,43,35.4,45.8+o*.4,EB,"#141722");
  if(o>3){T.ell(32+x,44.6+o*.25,4.6,o*.4,"#141722",null,{fx:1,on:1,onm:[EB],nocast:1});T.cap(29,43.6,34.6,43.4,.7,"#5b6480",null,{fx:1,on:1,onm:[EB],nocast:1})}else if(m<0){T.raya(27.4,43.4,32,45.2,EB,"#5b6480",0,.6);T.raya(32,45.2,36.6,43.4,EB,"#5b6480",0,.6)}else if(m>0){T.raya(27.8,45.6,32,43.6,EB,"#5b6480",0,.6);T.raya(32,43.6,36.2,45.6,EB,"#5b6480",0,.6)}},
 frente:function(k){var T=k.L;T.poly([16.6,28,21.6,28,20.8,38,18.4,45+k.p.lg,15.4,38],CN,function(x){return x<18?3:2},{ink:"hs"});T.poly([47.4,28,42.4,28,43.2,38,45.6,45+k.p.lg,48.6,38],CN,function(x){return x>46?1:2},{ink:"hs"});
  var S=k.S||(k.S=new Eje(k.s,T.x,T.y-(k.p.som||0),T.a,T.sx,T.sy,32,48));/* sombrero */S.ell(32,27.4,25.6,5,PJ,flat(0),{ink:"so"});S.fill(function(x,y){if(y>27.4||y<5)return false;var q=(y-5)/22.4,w=25.4*Math.pow(q,.86)+1;return ab(x-32)<=w&&!(y>25.6&&(x-32)*(x-32)/645+(y-25)*(y-25)/7>1)},[6,5,58,29],PJ,function(x,y){var u=(x-32)/((y-3)*1.1+1);return u<-.42?4:u<.12?3:u<.5?2:1},{ink:"so"});
  S.raya(31,8,16,25.6,PJ,"#b57c40");S.raya(32,8,28,26,PJ,"#c88d4a");S.raya(33,8,40,26,PJ,"#a06c38");S.raya(34,8,50,25.6,PJ,"#7c4f28");S.raya(24,15.4,40.6,15.4,PJ,"#a06c38");S.raya(15,22.4,49.6,22.4,PJ,"#a06c38");S.raya(9,26.2,54,26.2,PJ,"#6a4422",0,.7)}}})();
/* ---------- PIXA: chonguitos y visor que habla con luces ---------- */
(function(){var SK=M(["#4a2620","#a8664a","#dc9f78","#f2c49c","#fde4c8"]),HA=M(["#0a070c","#191319","#2b2229","#4c3f49","#7a6872"]),AB=M(["#08090d","#16181e","#262933","#3b4050","#5e667c"]),VE=M(["#14330f","#2f8a1d","#6fce2c","#a0f544","#e2ffb8"]);
var D=H.pixa={go:[7,13],dy:2,su:.55,ac:"#95ea3c",piel:SK,mano:AB,manga:AB,puno:VE,led:"#0e2a0a",sinnariz:1,ey:35.2,ex:7,my:44,rubor:"#e88a72",
 atras:function(k){var T=k.L,l=k.p.lg;[[16.6,12.6+l],[47.4,12.6+l]].forEach(function(q,i){T.ell(q[0],q[1],7.6,7.2,HA,sph(q[0]-2,q[1]-3,8.4,8,i?-.3:0),{ink:"bn"+i});T.raya(q[0]-4,q[1]-3,q[0]+2,q[1]-4.6,HA,"#6a5963",0,.8);T.raya(q[0]-3,q[1]+2,q[0]+4,q[1]-.4,HA,"#120d12")});T.ell(32,30,17.4,16.4,HA,sph(26,23,20,18,-.4),{ink:"hb"});T.poly([15.4,34,16.6,48+l,22,46,42,46,47.4,48+l,48.6,34],HA,flat(0),{ink:"hb"})},
 cuerpo:function(k){var B=k.B;B.poly([9,76,11,61,20,55,44,55,53,61,55,76],AB,function(x){return x<21?3:x>43?1:2},{ink:"to"});B.poly([27,55,37,55,36,76,28,76],AB,flat(0),{ink:"t2"});B.raya(25.8,57,27,76,VE,2,AB,.8);B.raya(38.2,57,37,76,VE,1,AB,.8);B.rect(14,64,5,1.6,VE,flat(2),{on:1,onm:[AB],nocast:1});cuello(k,D);B.poly([20,57,21.4,47.6,28.6,52.4,30.6,58.6],AB,flat(3),{ink:"c1"});B.poly([44,57,42.6,47.6,35.4,52.4,33.4,58.6],AB,flat(1),{ink:"c2"});B.raya(21.8,49,28,53.4,VE,3,AB,.6);B.raya(42.2,49,36,53.4,VE,1,AB,.6)},
 visor:function(k){var T=k.H;T.poly([15.6,30.4,48.4,30.4,48.8,38.6,45,41,36,40.4,32,38.6,28,40.4,19,41,15.2,38.6],VE,function(x,y){return y<32.4?3:x>43||y>39?1:2},{ink:"vi"});T.poly([17,31.6,24,31.6,20,38.8,16.6,38.8],VE,flat(3),{on:1,onm:[VE],nocast:1});T.raya(27.4,31.8,24.4,37.4,VE,W,0,.6)},
 frente:function(k){var T=k.L;T.fill(function(x,y){var a=(x-32)/16.8,b=(y-29)/16.6;if(a*a+b*b>1||y>32)return false;return y<27.4+[2.6,1,3.2,.6,3,.4,2.4,.8,3][mx(0,mn(8,fl((x-15.4)/3.8)))]-ab(x-32)*.02},[15,12,49,32],HA,sph(26,20,20,17,-.06),{ink:"ht"});T.raya(24,15.6,20,22,HA,"#6a5963",0,.8);T.raya(28.6,14.6,26.8,19.6,HA,"#5a4b54",0,.7);T.raya(32,13,32,20,HA,"#120d12");T.raya(39,15,42,22,HA,"#120d12");T.poly([15.4,30,18.8,29,18.6,40,16.4,46+k.p.lg],HA,flat(2),{ink:"hs"});T.poly([48.6,30,45.2,29,45.4,40,47.6,46+k.p.lg],HA,flat(1),{ink:"hs"})}}})();
/* ---------- BRINCO: greña, paliacate rojo y vendas ---------- */
(function(){var SK=M(["#5a2a1c","#ae5e3e","#df9b72","#efbd94","#fadcb8"]),HA=M(["#080a10","#101820","#1c2830","#38505c","#67868f"]),RO=M(["#4a120a","#942210","#d83e22","#ff6a38","#ffb27c"]),NA=M(["#5e1d0f","#a83c16","#ec6627","#ff8a48","#ffb478"]);
var D=H.brinco={go:[12,9],dy:2,su:.45,ac:"#ff5a2a",piel:SK,mano:SK,manga:SK,puno:BLA,iris:["#58e6f2","#157a98"],som:"#ae5e3e",lid:"#c07c54",ceja:"#10181f",cr:1.35,
 atras:function(k){var T=k.L,l=k.p.lg,w=sn(k.p.ph)*1.6;/* colas del paliacate */T.poly([46,24,53,20+l+w,61,21+l*1.8+w,63,17+l*2+w,64,24+l*1.6+w,55,26+l+w,47,29],RO,function(x,y){return x>56?1:2},{ink:"c1"});T.poly([46,26,52,29+l-w,58,35+l*1.8-w,63,35+l*2-w,58,40+l*1.7-w,50,33+l-w,45,29],RO,function(x,y){return x>54?1:3},{ink:"c2"});
  T.poly([14,34,8.6,27,14,24,9,15,18,15.6,17.6,6+l,26,10,31,2.4+l,36,9.6,45,4.6+l,45,13,54.6,13,49.4,21,54,28,48.6,31,49,40,15.6,40],HA,sph(25,18,24,22,-.3),{ink:"hb"})},
 cuerpo:function(k){var B=k.B;B.poly([9,76,11,61.6,20,55,44,55,53,61.6,55,76],SK,function(x,y){return x<20?3:x>44?1:2},{ink:"to"});B.poly([18,76,19.4,64,22.6,54.4,28,54.4,31,60,33,60,36,54.4,41.4,54.4,44.6,64,46,76],NA,function(x,y){return x<25?3:x>40?1:2},{ink:"t2"});cuello(k,D)},
 frente:function(k){var T=k.L,g="#4f6d78";T.poly([14,25,14,21,18,14.6,25,10.6,36,9.8,45,13.6,49.6,20,50,25,44,22.6,38,24,30,22.6,22,24.4],HA,sph(25,15,20,18,-.12),{ink:"ht"});T.raya(23,12.6,18.6,18,HA,g,0,.8);T.raya(29,11.6,26.6,17,HA,g,0,.7);T.raya(38,12,41,17,HA,"#2f454f",0,.7);
  T.poly([14.6,22.6,32,21,49.4,22.6,49.6,28.8,32,27.8,14.4,28.8],RO,function(x,y){return x<25?3:x>41?1:2},{ink:"pa"});T.raya(17,24.4,29,23.2,RO,"#ffa070",0,.7);T.raya(33,26,47,27,RO,"#8c2412",0,.6);
  /* mechones que caen encima */T.poly([26,18,31.6,18,27.4,30.6],HA,flat(2),{ink:"m1"});T.poly([36,18,42,19,41.6,29.6,38.6,24],HA,flat(1),{ink:"m2"});T.poly([15,28,18.6,28,17.6,38,15.4,34],HA,flat(2),{ink:"m4"});T.poly([49,28,45.4,28,46.4,38,48.6,34],HA,flat(0),{ink:"m5"})}}})();
/* ---------- ZAFIRA: melena de medianoche y diadema ---------- */
(function(){var SK=M(["#2c1520","#6a3630","#ac6c46","#d2955e","#efc692"]),HA=M(["#0c0926","#17144a","#26297c","#4454bc","#8c9ff4"]),AZ=M(["#0a0f26","#121d4c","#1f3a92","#356ade","#78a8f8"]);
var D=H.zafira={go:[12,15],dy:0,su:.7,ac:"#8a6aff",piel:SK,mano:SK,manga:AZ,puno:ORO,iris:["#b48aff","#5a30b8"],som:"#6a3630",lid:"#8c5236",ceja:"#141038",cr:1.05,
 atras:function(k){var T=k.L,l=k.p.lg,w=sn(k.p.ph)*1.2;T.ell(32,30,18,17,HA,sph(26,23,20,19,-.35),{ink:"hb"});T.poly([14.4,30,11+w,46,8+w*1.4,60+l,13+w,68+l,24,64,40,64,51+w,68+l,56+w*1.4,60+l,53+w,46,49.6,30],HA,function(x,y){return x<17?2:x>47?0:1},{ink:"hb"});T.raya(15,36,12+w,58+l,HA,"#5468d0",0,.8);T.raya(18.6,40,17.4+w,62+l,HA,"#12103a",0,.7);T.raya(48,40,50.6+w,62+l,HA,"#2c3188",0,.7)},
 cuerpo:function(k){var B=k.B;B.poly([12,76,14,61.6,21,55.6,43,55.6,50,61.6,52,76],AZ,function(x){return x<23?3:x>42?1:2},{ink:"to"});B.poly([26,55,38,55,34.6,76,29.4,76],BLA,flat(1),{ink:"t2"});cuello(k,D);B.poly([20,57,24,50.6,29.4,56,28.6,62],AZ,flat(3),{ink:"c1"});B.poly([44,57,40,50.6,34.6,56,35.4,62],AZ,flat(1),{ink:"c2"});B.raya(24,51.6,29,57,ORO,3,AZ,.8);B.raya(40,51.6,35,57,ORO,2,AZ,.8);B.raya(28.6,61,29.6,76,ORO,3,AZ,.8);B.raya(35.4,61,34.4,76,ORO,1,AZ,.8);B.ell(32,58,1.8,1.8,ORO,flat(3),{ink:"dj"})},
 encima:function(k){var T=k.H,l=k.p.lg;[[18.4,0],[45.6,1]].forEach(function(q){T.ell(q[0],43+l*.6,1.9,2.6,ORO,flat(q[1]?2:4),{ink:"ar"+q[1]})});/* pestañas */var y=(k.p.eyy||0)+31;if(/[otf]/.test(k.p.ey)){T.raya(20.6,y+2,22.6,y,D.pest||INK,INK,[SK],.5)}},
 frente:function(k){var T=k.L,g="#7f92ee";T.fill(function(x,y){var a=(x-32)/17,b=(y-29)/16.8;if(a*a+b*b>1)return false;return ab(x-32)>10.6?y<36-(ab(x-32)>13.4?0:(13.4-ab(x-32))*1.6):y<24.4+ab(x-30.6)*.62},[14,12,50,37],HA,sph(26,20,20,18,-.04),{ink:"ht"});T.raya(27,15,21.4,24,HA,g,0,.8);T.raya(22.6,18.6,18.4,28,HA,g,0,.7);T.raya(31,14,30.4,23,HA,"#12103a");T.raya(37,15,42.6,24.4,HA,"#3c4aa8",0,.7);T.raya(42,18,46,28,HA,"#12103a");
  T.poly([15.4,32,19.6,30,20,39,17.4,48+k.p.lg,14.6,42],HA,function(x){return x<17?3:2},{ink:"hs"});T.poly([48.6,32,44.4,30,44,39,46.6,48+k.p.lg,49.4,42],HA,flat(1),{ink:"hs"});
  /* diadema de tres picos */T.poly([17.6,23.6,17.4,16.4,23,19.6,27.4,14.4,29.4,17.6,32,7,34.6,17.6,36.6,14.4,41,19.6,46.6,16.4,46.4,23.6,40,21.6,32,20.8,24,21.6],ORO,function(x,y){return x<24?4:x<31?3:x<40?2:1},{ink:"di"});T.poly([32,13.4,34.4,16.6,32,20,29.6,16.6],"#ff3d6a",null,FX("gm"));T.ell(31.2,16,.9,.9,"#ffd0dc",null,{fx:1,on:1,nocast:1});[[22.6,20.6],[41.4,20.6]].forEach(function(q){T.ell(q[0],q[1],1.1,1.1,CIA,flat(3),{on:1,nocast:1})})}}})();
/* ---------- TURBO: casco integral, el visor hace la cara ---------- */
(function(){var RJ=M(["#4a0f2e","#96203a","#e23140","#ff6d58","#ffc4a8"]),VI=M(["#0d3a5c","#1292b4","#2ce0f0","#92f6ff","#f0ffff"]),GR=M(["#0b0e18","#161d2c","#26324a","#40557a","#6c86ac"]);
var D=H.turbo={go:[13,14],ac:"#ff3d3d",piel:RJ,mano:BLA,manga:GR,puno:RJ,led:"#0a2742",ey:32.6,ex:7.6,
 atras:function(k){var T=k.L,l=k.p.lg*.5;/* aletas */T.poly([17,22,8.6,17.6+l,9.6,26,14.6,31],RJ,flat(3),{ink:"a1"});T.poly([47,22,55.4,17.6+l,54.4,26,49.4,31],RJ,flat(0),{ink:"a2"});T.pico(32,13,32,6.6+l,3.6,1.4,RJ,flat(1),{ink:"a3"})},
 cuerpo:function(k){var B=k.B;/* propulsor */B.rect(9,52,9,20,GR,flat(3),{ink:"j1"});B.rect(46,52,9,20,GR,flat(1),{ink:"j2"});B.rect(9,55,9,2.4,RJ,flat(2),{on:1,nocast:1});B.rect(46,55,9,2.4,RJ,flat(1),{on:1,nocast:1});B.poly([12,76,14,62,22,56,42,56,50,62,52,76],GR,function(x){return x<23?3:x>42?1:2},{ink:"to"});B.poly([20,58,32,68,44,58,48,62,32,76,16,62],RJ,function(x){return x<32?3:1},{ink:"v"});cuello(k,{piel:GR})},
 cabeza:function(k){var T=k.H,p=k.p,q=p.mo||["s"],t=q[0],o=/[goab]/.test(t)?mn(9,q[2]||4):0;
  /* barbilla con rejilla: se abre al gritar */var y=o*.55;T.poly([19,40+y,45,40+y,44,48+y,39,52+y,25,52+y,20,48+y],BLA,function(x,b){return b>49.4+y?1:x>40?1:x<25?3:2},{ink:"ba"});if(o)T.poly([20,36,44,36,43,43+y,21,43+y],"#0a0716",null,FX("hu"));
  T.poly([26,42.6+y,38,42.6+y,36.6,48.4+y,27.4,48.4+y],"#171233",null,FX("re"));var L={s:["C....C",".CCCC."],S:["C......C",".CCCCCC."],g:["CCCCCCCC","C.CCCC.C",".CCCCCC."],n:["CCCCCC"],r:[".CCCC.","C....C"],z:[".CC.CC.","C..C..C"],u:["C..C..C",".CC.CC."],q:["CC.","..C","CC.","..C"],m:[".CCCC.",".CCCC."],o:[".CC.","C..C","C..C",".CC."],a:[".CCCCC.","CC...CC","C.....C"],e:["C.C.C.C","CCCCCCC","C.C.C.C"],b:[".CCC.","C...C",".CCC."]}[t]||["CCCC"];T.mapa(32+(q[3]||0)*.6,45.4+y,L,{C:t==="e"?"#ff5a4a":"#5ff4ff"});
  T.fill(function(a,b){var u=(a-32)/19,v2=(b-29.6)/18.4;return u*u+v2*v2<=1&&b<42.6-(ab(a-32)<10?0:(ab(a-32)-10)*.1)},[12,10,52,44],RJ,sph(25,20,22,21,.02),{ink:"hd"});T.poly([28.4,10.6,35.6,10.6,37,26,27,26],BLA,function(a,b){return a<30?3:a>34.6?1:2},{on:1,onm:[RJ],ink:"hd"});T.raya(27.6,11.4,26.4,26,RJ,"#6e1430",0,.6);T.raya(36.4,11.4,37.6,26,RJ,"#6e1430",0,.6);
  T.cap(20.6,17.6,17,23.6,1,"#ffc4a8",null,{fx:1,on:1,onm:[RJ],nocast:1});
  /* visor */T.poly([17,26,24,23.8,40,23.8,47,26,48,33,45,39.6,38,41.6,26,41.6,19,39.6,16,33],VI,function(a,b){return b<26.4?3:a>43.4||b>39.4?1:2},{ink:"vi"});if(p.ti)T.fill(function(a,b){return b>p.ti[1]-5},[15,p.ti[1]-5,49,42],p.ti[0]===D.pal?"#8fa4c8":"#e8402e",function(a,b){return a>43.4||b>39.4?1:2},{on:1,onm:[VI],ink:"vi",nocast:1});T.poly([18.6,27,23.4,25.4,20.6,37,18.2,34],VI,flat(4),{on:1,onm:[VI],nocast:1});T.raya(43.6,27.4,45.4,33,VI,"#92f6ff",0,.6);T.ell(15.6,33.6,2.6,3.8,GR,sph(14.6,32,3,4,.2),{ink:"t1"});T.ell(48.4,33.6,2.6,3.8,GR,flat(1),{ink:"t2"});ojos(k,D)}}})();
/* ---------- GLITCHY: duende digital que se desacomoda ---------- */
(function(){var SK=M(["#0c2c38","#1a7462","#4cd290","#92f4ba","#dcffe6"]),HA=M(["#25104a","#46208c","#7a40e2","#a97aff","#dcc0ff"]),CU=M(["#0c3d2e","#168a48","#2fe37a","#92ffae","#e6ffdc"]),GV=M(["#0d0a1c","#191434","#2a2254","#43387e","#6d5fb4"]);
var D=H.glitchy={go:[5,14],dy:3,su:.45,ac:"#3dff7a",piel:SK,mano:SK,manga:GV,puno:CU,iris:["#ff62c8","#b01880"],som:"#1a7462",lid:"#35a878",ceja:"#25104a",cr:1.2,colmillo:1,sinoreja:1,
 atras:function(k){var T=k.L,l=k.p.lg,w=sn(k.p.ph);T.poly([18,14,6,17+l,13,23,2.6+w,29+l,12,33,5+w,43+l,16,44,15,51+l,24,47,40,47,49,51+l,48,44,59-w,43+l,52,33,61.4-w,29+l,51,23,58,17+l,46,14],HA,function(x,y){return x<20&&y<26?2:x>46?0:1},{ink:"hb"});T.raya(17,24,8,29.6+l,HA,"#7a40e2",0,.7);T.raya(17,36,9,42+l,HA,"#5a2cb0",0,.7)},
 cuerpo:function(k){var B=k.B;B.poly([9,76,11,61,20,55,44,55,53,61,55,76],GV,function(x){return x<21?3:x>43?1:2},{ink:"to"});B.poly([27,55,37,55,36,76,28,76],GV,flat(0),{ink:"t2"});B.raya(25.8,57,27,76,CU,2,GV,.8);B.raya(38.2,57,37,76,CU,1,GV,.8);cuello(k,D);B.poly([19,58,20.6,48.6,28.6,53,30.6,59],GV,flat(3),{ink:"c1"});B.poly([45,58,43.4,48.6,35.4,53,33.4,59],GV,flat(1),{ink:"c2"});[[13,66,CU],[47,63,CU]].forEach(function(q){B.rect(q[0],q[1],4,1.8,q[2],flat(2),{on:1,onm:[GV],nocast:1})})},
 encima:function(k){var i=k.p.i||0,Q=[[4,12],[58,20],[7,48],[56,50],[52,8]],C=["#2cf5ff","#ff3db8","#3dff7a"];for(var j=0;j<3;j++){var q=Q[(i*2+j*2)%5];k.G.rect(q[0],q[1]-(i%3),3,3,C[(i+j)%3],null,FX("px"+j))}},
 frente:function(k){var T=k.L;/* orejas de pico */k.H.poly([20,33,7.6,28.6+k.p.lg*.5,18.6,41],SK,function(x,y){return y<34?3:2},{ink:"o1"});k.H.poly([44,33,56.4,28.6+k.p.lg*.5,45.4,41],SK,flat(1),{ink:"o2"});k.H.raya(18.6,36.4,12.6,31.8,SK,"#1a7462",0,.6);
  /* cuernos */T.pico(22,16,17.4,8.6,3.6,2.4,CU,function(x,y){return x<19?3:2},{ink:"q1"});T.pico(17.4,8.6,20.4,2,2.4,.7,CU,flat(3),{ink:"q1"});T.pico(42,16,46.6,8.6,3.6,2.4,CU,flat(2),{ink:"q2"});T.pico(46.6,8.6,43.6,2,2.4,.7,CU,flat(1),{ink:"q2"});T.raya(16,12,20.6,10.6,CU,"#168a48",0,.6);T.raya(43.4,10.6,48,12,CU,"#168a48",0,.6);
  T.poly([15.6,37,14.6,25,19.6,16.6,27,12.4,37,12.4,44.4,16.6,49.4,25,48.4,37,45.6,29.6,43,34,40,27.6,36,33.6,33,27.2,28.4,33.4,25,27.8,21,34,19,29.4],HA,sph(25,18,20,18,-.02),{ink:"ht"});T.raya(24.6,15.6,20,23,HA,"#c8a4ff",0,.8);T.raya(29.6,14.6,28,21,HA,"#a97aff",0,.7);T.raya(34,14,33.4,25,HA,"#46208c",0,.6);T.raya(41,17,44,26,HA,"#46208c",0,.6)},
 post:function(c,em,f){var R={jaja:[3,5,7],arde:[3,6],valio:[1,3,9],grr:[5,8],ayuda:[4,7],zzz:[11],love:[6],bien:[3],gg:[3,8],miau:[2],buu:[4],elote:[5]}[em];if(!R||R.indexOf(f)<0)return c;var o=lienzo(64,64),g=o.getContext("2d"),a=PX.flash(c,"#2cf5ff"),b=PX.flash(c,"#ff3db8");for(var y=0,i=0;y<64;y+=4,i++){var d=[0,0,2,0,0,0,-3,0,0,0,0,3,-2,0,0,0][(i+f*5)%16];if(d)g.drawImage(d>0?a:b,0,y,64,4,d+(d>0?1:-1),y,64,4);g.drawImage(c,0,y,64,4,d,y,64,4)}return o}}})();
/* ---------- BOMBO: afro enorme y audífonos ---------- */
(function(){var SK=M(["#1e0f1c","#4e2b25","#80503a","#ab7854","#d8ab80"]),HA=M(["#0d0918","#191227","#2b2240","#4a3a68","#7a64a2"]),MO=M(["#3c1c10","#8a4c14","#e0a220","#ffcf50","#fff0b8"]),RS=M(["#4c0f3c","#a81f68","#ff3f9a","#ff8ac2","#ffd6ea"]),PA=M(["#0c0a1a","#18142e","#29224c","#443a78","#6d60ac"]);
var D=H.bombo={go:[12,6],dy:4.6,su:.3,ac:"#ff3f9a",piel:SK,mano:SK,manga:MO,puno:RS,iris:["#c07a3c","#4a2414"],som:"#4e2b25",lid:"#633a2b",ceja:"#140c20",cr:1.35,sinoreja:1,
 atras:function(k){var T=k.L,l=k.p.lg*.7,i,Q=[[11,30,7],[9.6,21,7.4],[14,12.6,7.6],[22.6,7.4+l,7.6],[32,5.8+l,7.8],[41.4,7.4+l,7.6],[50,12.6,7.6],[54.4,21,7.4],[53,30,7]];for(i=0;i<9;i++)T.ell(Q[i][0],Q[i][1],Q[i][2],Q[i][2],HA,sph(Q[i][0]-2,Q[i][1]-2.6,Q[i][2]+1,Q[i][2]+1,i>5?-.4:-.05),{ink:"hb"});T.ell(32,24,22,19.6,HA,sph(24,15,26,24,-.12),{ink:"hb"});[[18,16],[25,11],[34,9.6],[21,23],[43,14]].forEach(function(q,j){T.raya(q[0]-2,q[1]+1,q[0]+2,q[1]-1,HA,j>3?"#3c2f58":"#7a64a2",0,.8)})},
 cuerpo:function(k){var B=k.B;B.poly([8,76,10,61,20,54.6,44,54.6,54,61,56,76],MO,function(x){return x<21?3:x>43?1:2},{ink:"to"});B.poly([25,55,39,55,36.6,76,27.4,76],PA,flat(1),{ink:"t2"});cuello(k,D);B.poly([19,59,22,50,29,56.6,27,63],RS,flat(3),{ink:"c1"});B.poly([45,59,42,50,35,56.6,37,63],RS,flat(1),{ink:"c2"});B.raya(14,64,17,74,MO,"#8a4c14");B.raya(50,64,47,74,MO,"#5e3010")},
 frente:function(k){var T=k.L,H2=k.H;T.fill(function(x,y){var a=(x-32)/15.4,b=(y-31)/15;return a*a+b*b<=1&&y<27.6+ab(x-32)*.16+Math.sin(x*1.1)*.7},[15,14,49,34],HA,flat(1),{ink:"ht"});
  /* diadema y copas */T.fill(function(x,y){var a=(x-32)/21.6,b=(y-33)/22.6,c=(x-32)/18.2,d=(y-33)/19;return y<33&&a*a+b*b<=1&&c*c+d*d>1},[10,9,54,34],RS,function(x,y){return x<22?3:x<42?2:1},{ink:"dd"});T.raya(17,20,24,13.4,RS,"#ffd6ea",0,.7);[[15,0],[49,1]].forEach(function(q){H2.ell(q[0],36,5.4,7,RS,q[1]?flat(1):sph(13.6,34,6,8,.12),{ink:"cp"+q[1]});H2.ell(q[0]+(q[1]?-.4:.4),36,3.2,4.6,CIA,function(x,y){return x+y<q[0]+34.4?4:q[1]?1:2},{ink:"cq"+q[1]})})}}})();
/* ---------- GRAFI: boina, trenza y pintura en el cachete ---------- */
(function(){var SK=M(["#4a2030","#b06850","#eaac84","#ffd4a8","#fff0d8"]),HA=M(["#2c1254","#5a2698","#8b45e0","#bb80ff","#e8ccff"]),BO=M(["#0d3b3a","#187a52","#2dc66c","#78f090","#d4ffc8"]),OV=M(["#0b1026","#182660","#2a479e","#4a72da","#88aaf6"]),BL=M(["#5a4a80","#a898cc","#ece6fa","#ffffff","#ffffff"]);
var D=H.grafi={go:[12,9],dy:2,su:.5,ac:"#ff4fd8",piel:SK,mano:SK,manga:SK,puno:BLA,iris:["#4af0a0","#127a58"],som:"#c27e5e",lid:"#cc8c68",ceja:"#4a1e86",cr:1.1,rubor:"#ff9a86",
 atras:function(k){var T=k.L,l=k.p.lg,i;T.ell(32,31,17,16.4,HA,sph(26,24,20,18,-.4),{ink:"hb"});T.poly([15,32,16,48,22,47,42,47,48,48,49,32],HA,flat(0),{ink:"hb"})},
 cuerpo:function(k){var B=k.B,l=k.p.lg,i;B.poly([10,76,12,61.6,20,55.4,44,55.4,52,61.6,54,76],BL,function(x){return x<21?3:x>43?1:2},{ink:"to"});B.poly([20,76,20.6,63,43.4,63,44,76],OV,function(x){return x<25?3:x>40?1:2},{ink:"ov"});B.cap(22.4,65,20,56,1.9,OV,flat(3),{ink:"t1"});B.cap(41.6,65,44,56,1.9,OV,flat(1),{ink:"t2"});B.ell(22.8,65,1.5,1.5,ORO,flat(3),{ink:"b1"});B.ell(41.2,65,1.5,1.5,ORO,flat(2),{ink:"b2"});cuello(k,D);[[28,68,"#ff4fd8"],[35,70,"#2cf5ff"],[14,66,"#ffd95e"],[47,60,"#ff4fd8"]].forEach(function(q){B.ell(q[0],q[1],1.6,1.2,q[2],null,{fx:1,on:1,nocast:1})});
  /* trenza al hombro */for(i=0;i<5;i++)B.ell(46.6+[0,1.6,2.4,2.2,1.4][i],46+i*5+l*(.3+i*.2),4.3-i*.3,3.6,HA,sph(44+i*.4,43.6+i*5,5,5,.02),{ink:"tr"+i})},
 encima:function(k){var T=k.H;T.poly([39,39.6,44.6,38.4,44,41,39.8,42],"#ff4fd8",null,{fx:1,on:1,onm:[SK],nocast:1});T.ell(41,43.4,.9,.8,"#2cf5ff",null,{fx:1,on:1,onm:[SK],nocast:1})},
 frente:function(k){var T=k.L;T.poly([15.4,30,20,26,21.6,34,20.4,43,17.6,48+k.p.lg,15,41],HA,function(x){return x<18?3:2},{ink:"hs"});T.poly([48.6,30,44,26,43.4,34,44.6,43,46.8,46,49,41],HA,flat(1),{ink:"hs"});T.poly([17,30,17.6,21,46.4,21,47,31,44.6,28,40,33,35,28.4,28,29.6,22,33.6,20.6,29],HA,function(x,y){return x<24?3:x>41?1:2},{ink:"ht"});T.raya(34,22,27,29,HA,"#5a2698",0,.6);T.raya(38,22,40,31,HA,"#5a2698",0,.6);T.raya(26,22,21,30,HA,"#d8b4ff",0,.7);
  var S=new Eje(k.s,T.x,T.y-(k.p.som||0),T.a-5,T.sx,T.sy,32,48);S.fill(function(x,y){var a=(x-30)/22,b=(y-15.6)/(y<15.6?9.4:7.4);return a*a+b*b<=1&&y<21.6+(x-30)*.03},[7,5,53,24],BO,function(x,y){var u=(x-30)/22,w=(y-15)/9;return u*.7+w*.8<-.62?3:u*.6+w*.7<.42?2:1},{ink:"bo"});S.cap(16.6,21.6,46,21.4,1.7,BO,flat(1),{ink:"b2"});S.pico(29,7,26.6,2.8,1.6,1.1,BO,flat(3),{ink:"rb"});S.raya(15,12.4,23,8.6,BO,"#d4ffc8",0,.9);S.ell(38,12,2.6,1.6,"#ff4fd8",null,{fx:1,on:1,onm:[BO],nocast:1});S.ell(41,14,1,.9,"#ff4fd8",null,{fx:1,on:1,onm:[BO],nocast:1})}}})();
/* ---------- DOÑA LUPE: chongo con flores, lentes y rebozo ---------- */
(function(){var SK=M(["#4a2434","#a86a56","#e0aa88","#f8d6b2","#fff0de"]),HA=M(["#484464","#8d8ab0","#c6c4dc","#eeecfa","#ffffff"]),RZ=M(["#08242e","#0f525c","#1a9a94","#58dcc4","#c8fff0"]),RS=M(["#4c0f3c","#a01c5e","#ff4f96","#ff9cc4","#ffdcea"]),VE=M(["#0d4030","#1a9448","#3be272","#96ffa4","#e6ffd8"]);
function flor(T,x,y,r,i){for(var j=0;j<5;j++){var a=j/5*TAU-.3;T.ell(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.56,r*.56,RS,function(u,v){return u+v<x+y-r*.3?3:u+v>x+y+r*.7?1:2},{ink:"fl"+i})}T.ell(x,y,r*.36,r*.36,ORO,flat(3),{ink:"fc"+i})}
var D=H.lupe={go:[12,17],dy:3,su:.45,ac:"#1fd0b8",piel:SK,mano:SK,manga:RZ,puno:RS,iris:["#a06a44","#3c2014"],som:"#b67c62",lid:"#c48e70",ceja:"#77749c",cr:1.1,cy:-1.4,ex:7.4,ojo:"chico",rubor:"#f29482",
 atras:function(k){var T=k.L,l=k.p.lg;T.ell(32,9.6+l,10.4,8.8,HA,sph(28,5,12,10,-.02),{ink:"ch"});T.raya(24.6,8+l,30,3.4+l,HA,W,0,.8);T.raya(27,13+l,38,5+l,HA,"#8d8ab0",0,.6);T.raya(33,15+l,41,8+l,HA,"#8d8ab0",0,.6);T.ell(32,30,16.8,16,HA,sph(26,23,20,18,-.4),{ink:"hb"})},
 cuerpo:function(k){var B=k.B;B.poly([7,76,9,61,19,54.6,45,54.6,55,61,57,76],RZ,function(x,y){return x<20?3:x>44?1:2},{ink:"to"});cuello(k,D);B.poly([17,57,24,50.6,32,57.6,40,50.6,47,57,37,72,27,66],RZ,function(x,y){return x<28?3:x>38?1:2},{ink:"rb"});B.raya(16,60,28,69,RZ,"#ff4f96",0,.8);B.raya(48,60,36.6,71.6,RZ,"#ff4f96",0,.8);B.raya(15,63.4,27,72,RZ,"#ffd257",0,.6);B.raya(24.6,52,32,58.6,RZ,"#0f525c",0,.6)},
 encima:function(k){var T=k.H,y=35.4+(k.p.eyy||0);/* patas de gallo y cachetes */T.raya(20.4,39.4,22.4,40.4,SK,"#a86a56",0,.5);T.raya(25,42,24,44.6,SK,"#b87a62",0,.5);T.raya(39,42,40,44.6,SK,"#a86a56",0,.5);
  /* lentes */[[24.6,0],[39.4,1]].forEach(function(q){T.fill(function(a,b){var u=(a-q[0])/6.9,v=(b-y)/6.9,c=(a-q[0])/5.9,d=(b-y)/5.9;return u*u+v*v<=1&&c*c+d*d>1},[q[0]-8,y-8,q[0]+8,y+8],"#e8ac30",null,{fx:1,nocast:1});T.raya(q[0]-4,y-4.6,q[0]-1,y-5.6,"#e8ac30","#fff2b4",0,.6)});T.cap(31.4,y-1.4,32.6,y-1.4,.6,"#e8ac30",null,{fx:1,nocast:1});[[18.6,0],[45.4,1]].forEach(function(q){T.ell(q[0],42.6+k.p.lg*.5,1.8,2.1,ORO,flat(q[1]?2:4),{ink:"ar"+q[1]})})},
 frente:function(k){var T=k.L;T.fill(function(x,y){var a=(x-32)/16.6,b=(y-29.6)/16;if(a*a+b*b>1)return false;return ab(x-32)>11?y<36-(13.6-mn(13.6,ab(x-32)))*2:y<23.4+ab(x-32)*.55},[15,13,49,37],HA,sph(26,21,20,17,.02),{ink:"ht"});T.raya(31,15,21,23.4,HA,"#8d8ab0",0,.6);T.raya(28,14.6,18.6,26,HA,W,0,.7);T.raya(33,15,43,23.4,HA,"#8d8ab0",0,.6);T.raya(37,15.4,46,27,HA,"#77749c",0,.6);T.raya(32,14,32,23,HA,"#77749c",0,.6);
  flor(T,21.6,15,5,0);flor(T,30.6,12.8,4.2,1);T.poly([36,15,41.6,11.4,40.6,16.4],VE,flat(2),{ink:"hj"});T.poly([15.6,18.6,12,14,17.6,13.6],VE,flat(3),{ink:"hk"})}}})();
/* ---------- XOLO: orejas de murciélago y cempasúchil ---------- */
(function(){var PE=M(["#161b34","#33406a","#51659a","#7e96cc","#b4caf0"]),OS=M(["#141a36","#3a4a78","#6b82b8","#98b0dc","#c6d8f6"]),CR=M(["#6a5a5e","#b8a898","#efe6d2","#fffaf0","#ffffff"]),FL=M(["#6a2410","#c25c10","#ff9a1f","#ffc83c","#fff0a8"]),IN=M(["#4a2440","#7e4a68","#b06e8c","#d69cb0","#f0c8d0"]);
var D=H.xolo={ny:38,go:[5,17],dy:4,su:.4,ac:"#ffa52e",piel:PE,mano:PE,manga:PE,cojin:IN,pata:1,iris:["#ffd24a","#c86a12"],som:"#273157",lid:"#3c4a78",ceja:"#1a2140",cr:1.2,ex:6.4,ey:31.4,my:47,pest:"#0b0d1c",
 pose:function(p){var q=p.mo||["s"];if(/[goab]/.test(q[0]))p.hy-=(q[2]||4)*.75},
 cuerpo:function(k){var B=k.B,i;B.poly([16,76,17,62,23,54,41,54,47,62,48,76],PE,function(x){return x<24?3:x>40?1:2},{ink:"to"});B.cap(32,46,32,58,7.4,PE,function(x){return x<29?2:1},{ink:"cu"});for(i=0;i<7;i++){var x=18.4+i*4.6,y=56.4+Math.sin(i/6*Math.PI)*4.6;B.ell(x,y,3.7,3.4,FL,i%2?sph(x-1,y-1.4,4,4,.35):sph(x-1,y-1.4,4,4,-.05),{ink:"f"+i});B.ell(x,y,1.1,1,FL,flat(1),{on:1,nocast:1})}B.ell(32,65.6,2.4,2.6,CIA,sph(31,64,3,3,.3),{ink:"md"})},
 cabeza:function(k){var T=k.H,L=k.L,l=k.p.lg,p=k.p,oa=p.oa||0;
  function oreja(e,b){var x=32+e*9,a=e*(oa*7);L.poly([x-e*6.4,23,x-e*2+a*.3,8+l*.6+oa*3,x+e*5+a,-1+l+oa*9,x+e*8.6+a*.6,12+l*.4+oa*5,x+e*5.6,27],PE,function(u){return e<0?u<x-3?3:2:u>x+3?1:2},{ink:"o"+b});L.poly([x-e*2.6,21,x+e*.6+a*.4,10+l*.6+oa*3.4,x+e*4.6+a,3+l+oa*9,x+e*6+a*.5,13+oa*5,x+e*3.6,23],IN,flat(e<0?2:1),{on:1,onm:[PE],nocast:1})}
  oreja(1,1);oreja(-1,0);
  T.fill(function(x,y){var a=(x-32)/(13-(y>32?(y-32)*.42:0)),b=(y-30)/(y<30?11:14);return a*a+b*b<=1},[18,18,46,46],PE,function(x,y){var u=(x-32)*.8+(y-30)*.45;return u<-8.6?3:u>9?1:2},{ink:"hd"});
  if(p.ti)T.fill(function(x,y){var a=(x-32)/13.1,b=(y-30)/(y<30?11.1:14.1);return y>p.ti[1]&&a*a+b*b<=1},[17,p.ti[1],47,46],p.ti[0],function(x,y){return(x-32)>8?1:2},{on:1,onm:[PE],ink:"hd",nocast:1});
  var q=p.mo||["s"],o=/[goab]/.test(q[0])?q[2]||4:0;/* quijada: el hocico sube y abajo queda la boca con su orilla */var ho=o?1.4+o*.2:0;
  if(o){T.ell(32,45+o*.5,7,3+o*.52,OS,function(x,y){return x<28?2:1},{ink:"qj"});T.ell(32,44+o*.46,5.4,2.2+o*.48,"#3a0c26",null,FX("bo"));T.ell(32,44.6+o*.8,3.7,1+o*.32,"#ff6a86",null,{fx:1,on:1,onm:["#3a0c26"],nocast:1})}
  T.fill(function(x,y){var a=(x-32)/(y<37-ho?6.4:8.4),b=(y-40.4+ho)/(y<40.4-ho?7.6:o?4.6:6.4);return a*a+b*b<=1},[23,30,41,48],OS,function(x,y){var u=(x-32)*.8+(y-40+ho)*.5;return u<-3.4?3:u>4.6?1:2},{ink:"hc"});if(o){T.poly([27,43.4-ho,30,43.4-ho,28.6,47.6-ho],"#fff6ee",null,FX("d1"));T.poly([34,43.4-ho,37,43.4-ho,35.4,47.6-ho],"#fff6ee",null,FX("d2"))}
  T.raya(32,39-ho,32,44.6-ho,OS,"#10142a",0,.6);if(!o){var Q={s:["K...K..K...K".slice(0,9),".KKK.KKK."],S:["K...K...K",".KKK.KKK."],r:[".KKK.KKK.","K...K...K"]}[/[szr]/.test(q[0])&&q[0]!=="s"?"r":"S"];T.mapa(32,44.6,Q,{K:"#0b0d1c"});if(q[0]==="e")T.mapa(32,45,["KwKwKwKwK","wKwKwKwKw"],{K:"#0b0d1c",w:"#fff6ee"})}
  T.poly([28.6,35.6-ho,35.4,35.6-ho,34.4,38.8-ho,32,40-ho,29.6,38.8-ho],"#0b0d1c",null,FX("nz"));T.ell(30.6,36.8-ho,1,.7,"#6c7498",null,{fx:1,on:1,nocast:1});
  ojos(k,D);
  L.poly([24,21,22.6,13.6+l,26.6,16.4,28.6,8.6+l,32,14.4,35.4,8.6+l,37.4,16.4,41.4,13.6+l,40,21,36.6,24.6,32,22.4,27.4,24.6],CR,function(x,y){return x<30?3:x>37?1:2},{ink:"tf"});L.raya(28.6,12,28.4,21,CR,"#b8a898",0,.6);L.raya(35.4,12,35.4,21,CR,"#b8a898",0,.6);cejas(k,D);
  /* puntos de guía de almas */[[32,27.4],[24.4,40.2],[39.6,40.2]].forEach(function(q2){T.ell(q2[0],q2[1],.9,.9,"#8df6f2",null,{fx:1,on:1,nocast:1})})}}})();
/* ---------- gatos: cabeza ancha, bigotes y hocico ---------- */
function gato(k,D){var T=k.H,L=k.L,p=k.p,l=p.lg,oa=p.oa||0,m=D.piel;
 function oreja(e,b){var x=32+e*11.4,a=e*oa*5,c=D.orejas[b];L.poly([x-e*7,24,x+e*2.6+a,8+l+oa*7,x+e*7.6+a*.5,28+oa*2],c,function(u){return e<0?u<x-3?3:2:u>x+3?1:2},{ink:"o"+b});L.poly([x-e*3,23,x+e*2.4+a,13+l+oa*6,x+e*5,26+oa*2],D.cojin,flat(e<0?2:1),{on:1,onm:[c],nocast:1})}
 oreja(1,1);oreja(-1,0);
 /* cachetes peludos */[[-1,14.6,39,8.6,42],[-1,16,44,11,48.6],[1,49.4,39,55.4,42],[1,48,44,53,48.6]].forEach(function(q){T.poly([q[1]-q[0]*3,q[2]-3.6,q[3],q[4],q[1]-q[0]*4,q[2]+4],m,flat(q[0]<0?2:1),{ink:"hd"})});
 T.ell(32,35,18.6,14.6,m,function(x,y){var u=(x-32)*.62+(y-35)*.6;return u<-9.4?3:u>9.8?1:2},{ink:"hd"});if(D.manchas)D.manchas(k);
 if(p.ti)T.fill(function(x,y){var a=(x-32)/18.7,b=(y-35)/14.7;return y>p.ti[1]&&a*a+b*b<=1},[11,p.ti[1],53,52],p.ti[0],function(x,y){return x>44?1:2},{on:1,onm:[m],ink:"hd",nocast:1});
 T.ell(32,42.4,8.4,5.4,D.hoc||m,function(x,y){return y>45.6?2:3},{on:1,ink:"hd",nocast:1});if(D.rubor||p.bl>0){T.ell(18.6,42,2.8,1.6,D.rubor||"#f0a090",null,{fx:1,on:1,nocast:1});T.ell(45.4,42,2.8,1.6,D.rubor||"#f0a090",null,{fx:1,on:1,nocast:1})}
 var q=p.mo||["s"];if(q[0]==="s"||q[0]==="S")k.p.mo=["u"];boca(k,D);if(!/[ga]/.test(q[0])||1)T.mapa(32,39.4,["NNNN",".NN."],{N:D.nariz});
 ojos(k,D);if(D.ceja)cejas(k,D);
 var w=sn(p.ph)*.8;[[-1,40.6,-1],[-1,43.4,1.6],[1,40.6,-1],[1,43.4,1.6]].forEach(function(b){var x=32+b[0]*16;T.cap(x,b[1],x+b[0]*11,b[1]+b[2]+w*b[0],.5,D.bigote,null,{fx:1,nol:1,nocast:1})})}
/* ---------- POMEO: blanco con parches grises, melena y ojos de aceituna ---------- */
(function(){var BL=M(["#7a6a66","#c2b2a2","#f2e8d8","#fffaf0","#ffffff"]),GR=M(["#241c24","#40363e","#5e5058","#82747a","#a89a9e"]),RO=M(["#5a2c34","#a4646a","#dc9a96","#f4c0b8","#ffe0d8"]);
var D=H.pomeo={ny:39.4,gatoya:1,ac:"#c2ae52",piel:BL,hoc:BL,gris:GR,mano:BL,manga:BL,cojin:RO,pata:1,orejas:[GR,GR],iris:["#d8c666","#7a6a24"],som:"#c2b2a2",lid:"#5e5058",ex:8,ey:33.6,my:43.4,nariz:"#1c161c",pest:"#1c141c",bigote:"#efe8e2",cr:1.1,ceja:null,
 cuerpo:function(k){var B=k.B,l=k.p.lg,i;B.poly([12,76,14,60,21,53,43,53,50,60,52,76],GR,function(x){return x<20?3:2},{ink:"to"});B.poly([17,76,19,60,25,50,39,50,45,60,47,76],BL,function(x,y){return x<26?3:x>40?1:2},{ink:"pc"});for(i=0;i<5;i++)B.poly([18.6+i*5.4,56+Math.sin(i/4*Math.PI)*4,24+i*5.4,56+Math.sin(i/4*Math.PI)*4,20.6+i*5.4,65+Math.sin(i/4*Math.PI)*5+l*.5],BL,flat(i<2?3:i>3?1:2),{ink:"mc"+i})},
 manchas:function(k){var T=k.H;/* gorro oscuro con flecha blanca al centro */T.fill(function(x,y){var a=(x-32)/18.6,b=(y-35)/14.6;if(a*a+b*b>1)return false;var d=ab(x-32);return y<29.4+(d>9?(d-9)*1.5:0)&&d>(y-20.6)*.55-1.2},[12,20,52,46],GR,function(x,y){var u=(x-32)*.62+(y-35)*.6;return u<-10?3:u>6?1:2},{on:1,onm:[BL],ink:"hd",nocast:1});T.raya(24,22.6,21,27,GR,"#a89a9e",0,.7);T.raya(27.6,21.6,26.6,25,GR,"#82747a",0,.6);T.raya(41,22.6,43,27,GR,"#241c24",0,.6);T.ell(34.4,37.4,2.6,1.8,GR,flat(2),{on:1,onm:[BL],nocast:1})},
 cabeza:function(k){gato(k,D)}}})();
/* ---------- PAPITAS: tricolor con aureola y alas ---------- */
(function(){var CR=M(["#8a6a5e","#d2b49c","#f6ead8","#fffaf0","#ffffff"]),NA=M(["#6a2c14","#b45a20","#f0943e","#ffbe70","#ffe2b0"]),CA=M(["#2c1614","#4e2e26","#7a5040","#a67a62","#cca68c"]),AL=M(["#5a6490","#9aa6cc","#dfe6f6","#ffffff","#ffffff"]),RO=M(["#5a2c34","#b0646a","#f0a0a0","#ffc8c0","#ffe4dc"]),NU=M(["#4a5688","#8492c4","#c6d2f0","#eef4ff","#ffffff"]);
var D=H.papitas={ny:39.4,gatoya:1,dy:2,su:.6,ac:"#ffd23c",piel:CR,hoc:CR,gris:NA,mano:CR,manga:CR,cojin:RO,pata:1,orejas:[NA,CA],iris:["#8a5a44","#3a2020"],som:"#d2b49c",lid:"#e0c4a8",ex:7.8,ey:35,my:43.6,nariz:"#f07f96",pest:"#2c1a20",bigote:"#efe8e2",rubor:"#ffb0a0",ceja:null,
 atras:function(k){var T=k.B,w=(k.p.al!=null?k.p.al:sn(k.p.ph)*2),i;for(var e=-1;e<2;e+=2)for(i=0;i<5;i++){var a=(-62+i*24+w*(5-i))*RD,L=19-i*2.4;T.pico(32+e*15,56+i*.8,32+e*(15+Math.cos(a)*L),56+i*.8+Math.sin(a)*L,3,1.8,AL,flat(e<0?i%2?2:3:i%2?1:2),{ink:"al"+e+i%2})}},
 cuerpo:function(k){var B=k.B,i;B.ell(32,64,13,14,CR,function(x,y){return x<24?3:x>40?1:2},{ink:"to"});B.ell(23,68,6,8,NA,flat(2),{on:1,onm:[CR],nocast:1});[[14,66,8],[50,66,8],[25,69,8],[39,69,8.6]].forEach(function(q,j){B.ell(q[0],q[1],q[2],6.6,NU,sph(q[0]-2.4,q[1]-4,q[2]+1,8,.1),{ink:"nu"+j})})},
 manchas:function(k){var T=k.H;T.ell(20,23,11,10,NA,function(x,y){return x+y<38?3:2},{on:1,onm:[CR],ink:"hd",nocast:1});T.ell(45.6,23.6,9.6,9,CA,function(x,y){return x>47?1:2},{on:1,onm:[CR],ink:"hd",nocast:1});T.raya(21,22.6,17.6,27,NA,"#b45a20",0,.7);T.raya(25,22,23,26,NA,"#b45a20",0,.7)},
 cabeza:function(k){gato(k,D)},
 frente:function(k){var T=k.L,y=8+k.p.lg-(k.p.som||0)*.5;T.fill(function(a,b){var u=(a-32)/11.4,v=(b-y)/3.8,c=(a-32)/8.4,d=(b-y)/1.7;return u*u+v*v<=1&&c*c+d*d>1},[20,y-4,44,y+4],"#ffd23c",null,FX("au"));T.cap(23.6,y-1.6,28,y-3,.6,"#fffbe0",null,{fx:1,on:1,onm:["#ffd23c"],nocast:1})}}})();

/* ================= EFECTOS DIBUJADOS ================= */
var FXD={
 lag:function(k,x,y,r,a){/* lágrima que vuela */var T=new Eje(k.s,x,y,a||0,1,1,0,0);T.poly([0,-r*1.9,r*.95,-.2,-r*.95,-.2],"#4fc8ff",null,FX("lg"));T.ell(0,.2,r,r,"#4fc8ff",null,FX("lg"));if(r>1.4)T.ell(-r*.3,.1,r*.42,r*.42,"#d8f8ff",null,FX("lg"))},
 cor:function(k,x,y,r,c,a){var T=new Eje(k.s,x,y,a||0,1,1,0,0);c=c||"#ff3d6a";T.ell(-r*.5,-r*.22,r*.56,r*.56,c,null,FX("cr"));T.ell(r*.5,-r*.22,r*.56,r*.56,c,null,FX("cr"));T.poly([-r*1.02,-r*.04,r*1.02,-r*.04,0,r*1.05],c,null,FX("cr"));if(r>2.4){T.ell(-r*.55,-r*.35,r*.24,r*.24,"#ffd8e6",null,FX("cr"));T.cap(r*.1,r*.7,r*.8,0,r*.16,"#b8184a",null,{fx:1,on:1,onm:[c],nocast:1})}},
 est:function(k,x,y,r,c){var T=new Eje(k.s,x,y,0,1,1,0,0);c=c||"#ffd23c";T.poly([0,-r,r*.28,-r*.28,r,0,r*.28,r*.28,0,r,-r*.28,r*.28,-r,0,-r*.28,-r*.28],c,null,FX("st"));if(r>2)T.ell(0,0,r*.26,r*.26,"#fffbe0",null,FX("st"))},
 raya:function(k,x1,y1,x2,y2,r,c){k.G.cap(x1,y1,x2,y2,r,c,null,FX("ry"))},
 /* rayitas de impacto alrededor de un punto */
 golpe:function(k,x,y,r0,r1,n,c,a){for(var i=0;i<n;i++){var u=(a||0)+i/n*TAU;k.G.pico(x+Math.cos(u)*r0,y+Math.sin(u)*r0,x+Math.cos(u)*r1,y+Math.sin(u)*r1,1.3,.5,c||"#fff3a8",null,FX("gp"))}},
 flama:function(k,x,y,h,w,q){var e=q*w*.55,F=function(z,c,ik){var a=w*z,b=h*z;k.G.poly([x-a,y,x-a*.95,y-b*.3,x-a*.3+e*.5,y-b*.62,x+e*1.3,y-b,x+a*.35+e*.5,y-b*.55,x+a*.95,y-b*.26,x+a,y],c,null,FX(ik))};F(1,"#ff3d2e","fa");F(.72,"#ff8a1f","fa");F(.42,"#ffe06a","fa")},
 nube:function(k,x,y,r,c){k.G.ell(x,y,r,r*.86,c||"#f2f0ff",null,FX("nu"));k.G.ell(x+r*.8,y+r*.2,r*.62,r*.56,c||"#f2f0ff",null,FX("nu"));k.G.ell(x-r*.7,y+r*.3,r*.55,r*.5,c||"#f2f0ff",null,FX("nu"));k.G.ell(x+r*.3,y+r*.34,r*.6,r*.36,"#b9b4dc",null,{fx:1,on:1,onm:[c||"#f2f0ff"],nocast:1})},
 vena:function(k,x,y,g){k.G.mapa(x,y,g?["...RR.RR...","...RR.RR...","..RRR.RRR..","RRRR...RRRR","RR.......RR","RRRR...RRRR","..RRR.RRR..","...RR.RR...","...RR.RR..."]:["..R.R..",".RR.RR.","RR...RR",".......","RR...RR",".RR.RR.","..R.R.."],{R:"#ff2440"},0,"ve")},
 zeta:function(k,x,y,g,c){k.G.mapa(x,y,g>1?["WWWWWWW","WWWWWWW","....WW.","...WW..","..WW...",".WW....","WWWWWWW","WWWWWWW"]:g?["WWWWW","...WW","..WW.",".WW..","WWWWW"]:["WWW","..W",".W.","WWW"],{W:c},0,"ze")},
 nota:function(k,x,y,c){k.G.ell(x-1.4,y+3,2.1,1.7,c,null,FX("no"));k.G.rect(x,y-4,1.3,7,c,null,FX("no"));k.G.poly([x,y-4,x+4,y-2.4,x+3.6,y+.8,x,y-1.4],c,null,FX("no"))},
 moco:function(k,x,y,q){k.G.ell(x,y,q,q,"#7fd6f4",null,FX("mc"));k.G.ell(x-q*.12,y-q*.14,q*.8,q*.8,"#b4ecff",null,{fx:1,on:1,nocast:1,onm:["#7fd6f4"]});if(q>2.4)k.G.ell(x-q*.4,y-q*.42,q*.26,q*.2,W,null,{fx:1,on:1,nocast:1})},
 /* elote en vaso no: elote con palo, mayonesa y chile */
 elote:function(k,x,y,a,mor){var T=new Eje(k.s,x,y,a,1,1,0,0),AM="#ffd23c";T.cap(0,9,0,20,1.7,"#c08a5a",null,FX("e0"));var B=mor>0?[[-4.6,-7,4.6],[1.4,-11,4.4]].slice(0,mor):[];
  T.fill(function(u,v){var t=v<-8?-8:v>9?9:v,d=u*u+(v-t)*(v-t),r=5.7+(v>-6?0:(v+6)*.12);if(d>r*r)return false;for(var i=0;i<B.length;i++){var p=u-B[i][0],q=v-B[i][1];if(p*p+q*q<B[i][2]*B[i][2])return false}return true},[-6,-15,6,15],AM,null,FX("e1"));
  if(mor)T.fill(function(u,v){return ab(u)<2.6&&v>-11&&v<-2},[-3,-12,3,-1],"#fff0c0",null,FX("e1"));
  T.fill(function(u,v){return fl(u+20.5)%3===0},[-6,-14,6,12],"#e08a18",null,{fx:1,on:1,onm:[AM],nocast:1});T.fill(function(u,v){return fl(v+40+(fl(u+20.5)/3|0)%2*1.5)%3===0&&u>-3},[-6,-14,6,12],"#f2a828",null,{fx:1,on:1,onm:[AM],nocast:1});T.fill(function(u,v){return u<-3.4},[-6,-14,-3.4,12],"#fff08a",null,{fx:1,on:1,onm:[AM],nocast:1});
  T.fill(function(u,v){return ab(v+4-u*.5)<1.3||ab(v-2.6-u*.5)<1.3},[-6,-12,6,8],"#fffaf0",null,{fx:1,on:1,onm:[AM,"#e08a18","#fff08a","#f2a828"],nocast:1});[[-3,-6.4],[2,-3.6],[-1.4,.4],[3,4]].forEach(function(q){T.rect(q[0],q[1],1.6,1.6,"#f0301c",null,{fx:1,on:1,nocast:1})});
  T.poly([-6.6,3,-4,14,4,14,1,10,-3,9],"#5ad86a",null,FX("e2"));T.poly([6.8,1,4.6,14,-3,14.6,1,9.6,4,8],"#2aa052",null,FX("e2"))},
 /* alma: sale por la boca, con la cara del susto */
 alma:function(k,x,y,z,q,c,br){var T=new Eje(k.s,x,y,q*8,z,z,0,0);T.poly([-3,6,3,6,1.4+q*2,12,-1+q*4,17],"#e8f0ff",null,FX("al"));T.fill(function(u,v){var t=v<0?0:v,r=7.4;if(v>7+Math.sin(u*1.3+q*3)*1.4)return false;return v<0?u*u+v*v*1.1<r*r:ab(u)<r+.2-v*.14},[-8,-8,8,9],"#e8f0ff",null,FX("al"));T.fill(function(u,v){return u>3.2||v>5.6},[-8,-8,8,9],"#a9b8e8",null,{fx:1,on:1,onm:["#e8f0ff"],nocast:1});
  if(br){T.cap(-7,1.6,-11,br>1?-4:-1.4,1.7,"#e8f0ff",null,FX("al"));T.cap(7,1.6,11,br>1?-1.4:-4,1.7,"#a9b8e8",null,FX("al"))}
  T.rect(-3.6,-2.6,1.8,3.4,INK,null,FX("al"));T.rect(1.8,-2.6,1.8,3.4,INK,null,FX("al"));T.ell(0,3,1.3,1.5,"#4a2a6a",null,{fx:1,on:1,nocast:1});T.rect(-5.6,1.2,1.8,1.1,c,null,{fx:1,on:1,nocast:1});T.rect(3.8,1.2,1.8,1.1,c,null,{fx:1,on:1,nocast:1});T.fill(function(u,v){var a=u/6,b=(v+10.6)/2,d=u/4,e=(v+10.6)/.8;return a*a+b*b<=1&&d*d+e*e>1},[-6,-13,6,-8],"#ffd23c",null,FX("ha"))},
 G:function(k,x,y,b){var a=b?"#fff7c0":"#ffd23c",d=b?"#ffd23c":"#ff9a1f";k.G.mapa(x,y,["..AAAAAA..",".AAAAAAAA.","AAAA..AAAA","AAA....AAA","AAA.......","AAA.......","DDD..DDDDD","DDD..DDDDD","DDD....DDD","DDDD..DDDD",".DDDDDDDD.","..DDDDDD.."],{A:a,D:d},0,"GG")},
 alto:function(k,x,y,g){k.G.mapa(x,y,g?[".RRR.","RRRRR","RRRRR","RRRRR",".RRR.",".RRR.",".RRR.","..R..",".....",".RRR.","RRRRR",".RRR."]:[".WWW.","WWWWW","WWWWW","WWWWW",".WWW.",".WWW.",".WWW.","..W..",".....",".WWW.","WWWWW",".WWW."],{R:"#ff2a4a",W:"#fff3a8"},0,"al")},
 /* chorro de llanto en arco */
 chorro:function(k,e,x,y,f){var P=[[7,3],[12,-1.4],[17,1],[21.4,7],[24,15],[25,25]],i,a=[0,4];for(i=0;i<P.length;i++){var b=P[i],o=Math.sin((i+f)*2.1)*.8;k.G.cap(x+e*a[0],y+a[1],x+e*b[0],y+b[1]+o,1.9+i*.12,"#4fc8ff",null,FX("ch"));a=[b[0],b[1]+o]}a=[0,4];for(i=0;i<P.length;i++){b=P[i];if((i+f)%3)k.G.cap(x+e*a[0]-.5,y+a[1]-.7,x+e*b[0]-.5,y+b[1]-.7,.7,"#d8f8ff",null,{fx:1,on:1,onm:["#4fc8ff"],nocast:1});a=b}for(i=0;i<3;i++){var u=((f*.27+i*.33)%1);k.G.ell(x+e*(22+u*7*(i-1)),y+24-u*9+u*u*12,1.3,1.4,"#a8ecff",null,FX("cs"))}}};
E2.FXD=FXD;

/* ================= ACTUACIONES =================
   n cuadros dibujados · sq: orden y tiempo [cuadro, ms] · p(f): pose · b/f: efectos detrás y delante */
var AC={};E2.AC=AC;
function v(a,f){return a[f<a.length?f:a.length-1]}
AC.jaja={n:13,k:4,bg:["#ffcf3a","#ff9a2e"],sq:[[0,70],[1,110],[2,150],[3,80],[4,70],[5,80],[6,70],[7,80],[4,70],[5,80],[6,70],[7,80],[4,70],[5,80],[6,70],[7,80],[8,150],[9,110],[10,110],[9,110],[10,110],[11,140],[12,420]],
 p:function(f){return{hy:v([0,2,4,-7,-6,-2,-6,-2,3,1,1,0,0],f),hx:v([0,0,0,0,-1,0,1,0,2,0,0,0,0],f),ha:v([0,2,-2,-12,-11,-6,11,6,9,5,5,-3,-4],f),hs:v([1,.93,.88,1.1,1.05,.95,1.05,.95,.94,1,1,1.02,1],f),by:v([0,1,2,-3,-2,0,-2,0,2,1,1,0,0],f),
  ey:v(["o","h","H","H","H","H","H","H","h","hH","hH","h","ho"],f),bw:v([[0,0],[0,2],[2,0],[-3,3],[-3,3],[-3,1],[-3,3],[-3,1],[-3,1],[-2,1],[-2,1],[0,2],[0,2]],f),
  mo:v([["s"],["m"],["z"],["g",7,10,0,-1.6],["g",6.6,9,0,-1.4],["g",6,6.4,0,-.6],["g",6.6,9,0,-1.4],["g",6,6.4,0,-.6],["g",5.4,5],["g",4.6,3.6],["g",4.6,3.6],["S"],["S"]],f),bl:f>1?1:0,
  hd:f>=4&&f<=7?[["puno",50,v([0,0,0,0,56,48,56,48],f),0,1]]:f===8?[["puno",49,55,0,1]]:f===9?[["dedo",47,45,-48,1]]:f===10?[["dedo",49,43,-40,1]]:null}},
 f:function(k,f){var X=k.p.hx,Y=k.p.hy;if(f===2){FXD.lag(k,20,33+Y,1.6,-20);FXD.lag(k,44,33+Y,1.6,20)}
  if(f>=3&&f<=7){var u=[.1,.35,.6,.85,1.1][f-3],i;for(i=0;i<3;i++){var t=(u+i*.33)%1,x=8+t*16,y=33+Y+t*t*30-t*20;FXD.lag(k,20-x+4+X,y,i===1?2.2:1.7,-60+t*70);FXD.lag(k,44+x-4+X,y,i===1?2.2:1.7,60-t*70)}}
  if(f===5||f===7){FXD.raya(k,42,60,39,62,.8,"#fff3a8");FXD.raya(k,58,60,61,62,.8,"#fff3a8");FXD.raya(k,58,53,61,51,.8,"#fff3a8")}
  if(f>7&&f<11)FXD.lag(k,46+X,40+Y,1.8,10);if(f===12)FXD.est(k,51,24,3.4,W)}};

AC.love={n:14,k:6,bg:["#ff8ac0","#ff4f96"],sq:[[0,70],[1,150],[2,170],[3,110],[4,90],[5,100],[6,110],[7,100],[8,110],[9,100],[6,110],[7,100],[10,150],[11,110],[12,220],[13,400]],
 p:function(f){return{hy:v([0,1,2,4,-4,-3,-1,-3,-1,-3,2,-2,-1,0],f),ha:v([0,-3,3,0,-6,-9,-3,6,9,3,6,-8,-7,-3],f),hs:v([1,.97,.95,.88,1.08,1.03,.97,1.03,.97,1.03,.94,1.05,1.02,1],f),by:v([0,1,1,2,-2,-1,0,-1,0,-1,1,0,0,0],f),ey:v(["o","t","t","b","C","c","C","c","C","c","b","hb","hb","h"],f),bw:v([[0,0],[-2,2],[-3,2],[0,0],[-2,3],[-2,2],[-2,3],[-2,2],[-2,3],[-2,2],[0,0],[-1,2],[-1,2],[-1,2]],f),
  mo:v([["s"],["o",1.6,2],["z"],["z"],["g",5.6,6.4,0,-.6],["g",5,5],["g",5.6,6],["g",5,5],["g",5.6,6],["g",5,5],["q"],["q"],["q"],["S"]],f),bl:f>0?1.5:0,hd:f>1&&f<10?[["gato",18,v([0,0,57,59,50,51,53,51,53,51],f),14,1,.95],["gato",46,v([0,0,57,59,50,51,53,51,53,51],f),-14,0,.95]]:f>9&&f<13?[["abre",47,v([0,0,0,0,0,0,0,0,0,0,56,52,53],f),52,0]]:null}},
 b:function(k,f){if(f<4||f>9)return;for(var i=0;i<5;i++){var u=((f-4)/6+i*.37)%1,x=[6,57,14,50,32][i]+Math.sin(u*6+i)*2,y=56-u*56;FXD.cor(k,x,y,1.8+[2.2,1.6,1.2,2.4,1.4][i]*Math.sin(mn(1,u*1.6)*1.57),i%2?"#ff3d6a":"#ff7ab0",i%2?-10:10)}},
 f:function(k,f){if(f===4)FXD.golpe(k,32,36+k.p.hy,24,30,8,"#ffe0ee",.3);if(f===11)FXD.cor(k,46,42,3.6,"#ff3d6a",12);if(f===12){FXD.cor(k,52,30,7,"#ff3d6a",14);FXD.cor(k,43,41,2.2,"#ff9ac4",0)}if(f===13){FXD.cor(k,54,16,4.6,"#ff3d6a",10);FXD.cor(k,46,24,2,"#ff9ac4",0)}}};
AC.bien={n:12,k:5,bg:["#5ad8ff","#2a8ae8"],sq:[[0,80],[1,120],[2,170],[3,70],[4,90],[5,110],[6,110],[7,110],[5,110],[6,110],[7,140],[8,140],[9,80],[10,120],[11,130],[10,120],[11,520]],
 p:function(f){return{hy:v([0,3,5,-5,-3,-2,-2,-2,3,-4,-2,-1],f),hx:v([0,1,2,-2,-1,-1,-1,-1,0,0,0,0],f),ha:v([0,4,7,-11,-8,-7,-7,-7,2,-3,0,2],f),hs:v([1,.93,.88,1.1,1.02,1,1,1,.92,1.07,1.01,1],f),by:v([0,1,2,-2,-1,0,0,0,1,-2,0,0],f),ey:v(["o","b","b","ho","ho","ho","ho","ho","b","h","h","h"],f),bw:v([[0,0],[1,0],[2,-1],[0,3],[0,2],[0,2],[0,2],[0,2],[0,0],[0,3],[0,2],[0,2]],f),
  mo:v([["s"],["n"],["n"],["g",6,5.4],["g",5.4,4.4],["g",5.4,4.4],["g",5.4,4.4],["g",5.4,4.4],["n"],["g",6.4,7,0,-1],["g",5.8,5.6],["g",5.8,5.6]],f),
  hd:f<2?null:f===2?[["puno",50,60,0,0,.9]]:f<9?[["ok",v([0,0,0,49,50,50,50,50,50],f),v([0,0,0,42,46,47,47,47,51],f),v([0,0,0,-4,8,4,6,4,4],f),0,v([0,0,0,1.75,1.45,1.35,1.35,1.35,1.3],f)]]:[["ok",50,v([0,0,0,0,0,0,0,0,0,43,47,46],f),6,0,f===9?1.6:1.4],["ok",14,v([0,0,0,0,0,0,0,0,0,43,47,46],f),-6,1,f===9?1.6:1.4]]}},
 f:function(k,f){if(f===3)FXD.golpe(k,48,34,15,21,7,W,.2);if(f>4&&f<8)FXD.est(k,56,26,[3,6,4][f-5],W);if(f===9){FXD.golpe(k,50,34,14,19,6,W,.2);FXD.golpe(k,14,34,14,19,6,W,.2)}if(f>9){FXD.est(k,57,26,f===10?5:3,W);FXD.est(k,7,26,f===10?3:5,W)}}};
AC.gg={n:13,k:9,bg:["#b07aff","#6a3ae0"],sq:[[0,110],[1,70],[2,110],[3,70],[4,120],[5,170],[6,190],[7,60],[8,90],[9,140],[10,140],[9,140],[10,140],[11,140],[12,560]],
 p:function(f){return{hy:v([0,0,3,1,3,2,3,-2,-1,0,0,1,0],f),hx:v([0,0,1,0,-1,0,2,-1,0,0,0,0,0],f),ha:v([0,0,4,0,-4,0,9,-7,-5,-3,-3,-1,0],f),hs:v([1,1,.93,1,.93,.97,.94,1.06,1,1,1,.98,1],f),by:v([0,0,1,0,1,1,1,-1,0,0,0,0,0],f),ey:v(["o","o","H","o","H","h","f","f","f","ho","ho","h","h"],f),lk:f<4?[f<2?-1:1,-1]:null,bw:v([[0,3],[0,4],[0,0],[0,4],[0,0],[0,2],[3,-1],[3,-1],[2,0],[0,2],[0,2],[0,2],[0,2]],f),
  mo:v([["o",1.4,1.6],["o",2,2.4],["e",4,3],["o",2,2.4],["e",4,3],["S"],["n"],["g",6,7,0,-1],["g",5.6,5.6],["g",5,4.4],["g",5,4.4],["S"],["S"]],f),
  hd:f<6?null:[["frente",v([0,0,0,0,0,0,50,34,33,33,33,33,33],f),v([0,0,0,0,0,0,60,53,54,55,55,56,56],f),0,0,v([0,0,0,0,0,0,.8,2.1,1.75,1.55,1.55,1.5,1.5],f),0,46]]}},
 b:function(k,f){if(f===7)FXD.golpe(k,34,50,18,30,12,"#ffe06a",.1);if(f===8)FXD.golpe(k,34,51,22,29,12,"#fff3a8",.3)},
 f:function(k,f){var a=v([-20,2,17,13,15,14,14,12,14,14,13,14,14],f),b=v([-20,-20,-20,2,17,13,14,12,14,13,14,14,14],f),g=f>8&&f%2;FXD.G(k,7,a,g);FXD.G(k,57,b,!g&&f>8);if(f===2)FXD.golpe(k,7,24,6,10,5,W,.2);if(f===4)FXD.golpe(k,57,24,6,10,5,W,.2);if(f>8)FXD.est(k,f%2?13:52,f%2?6:6,f%2?4:3,W)}};
AC.grr={b:function(k,f){if(f===9||f===10)FXD.golpe(k,32,34+k.p.hy,24,f===9?36:33,12,"#ffe06a",f*.3)},n:13,k:6,bg:["#ff7a5a","#d8203a"],sq:[[0,90],[1,140],[2,150],[3,120],[4,120],[5,70],[6,70],[7,70],[8,70],[5,70],[6,70],[7,70],[8,70],[9,110],[10,90],[9,90],[10,110],[11,190],[12,560]],
 p:function(f){var R="#d83a24";return{hy:v([0,1,-2,-1,0,2,1,2,1,-4,-3,3,2],f),hx:v([0,0,0,1,-1,1.6,-1.6,1.4,-1.4,0,1,0,0],f),ha:v([0,2,-3,-2,2,3,-3,4,-2,-5,5,3,2],f),hs:v([1,.97,1.06,1.03,1,.94,.97,.93,.97,1.1,1.07,.92,.96],f),by:v([0,0,-2,-2,-1,1,0,1,0,-2,-1,2,1],f),ey:v(["o","f","b","f","f","f","f","f","f","H","H","f","f"],f),bw:v([[2,-1],[4,-2],[4,-1],[5,-2],[5,-2],[6,-3],[6,-2.4],[6,-3],[6,-2.4],[5,0],[5,0],[5,-2],[4,-2]],f),
  mo:v([["n"],["r"],["n"],["e",4.6,4],["e",5,4.6],["e",6,5.6],["e",5.6,5],["e",6,5.6],["e",5.6,5],["g",7,10,0,-2],["g",6.6,9,0,-2],["r"],["r"]],f),ti:v([null,null,[R,45],[R,39],[R,32],[R,10],[R,10],[R,10],[R,10],[R,10],[R,10],[R,34],[R,42]],f),oa:.5,
  hd:f>4&&f<11?[["puno",f%2?12:13,f>8?44:f%2?51:54,8,0,1.1],["puno",f%2?52:51,f>8?44:f%2?54:51,-8,1,1.1]]:null}},
 f:function(k,f){if(f>2&&f<11)FXD.vena(k,46+k.p.hx,21+k.p.hy,f%2);if(f>3&&f<11){var u=(f-4)%4;FXD.nube(k,9-u*2,30-u*3,2+u*1.1);FXD.nube(k,55+u*2,30-u*3,2+u*1.1)}if(f===11||f===12){var z=f-11;FXD.nube(k,24-z*7,46+z*3,3.4-z*.4);FXD.nube(k,41+z*7,46+z*3,3.4-z*.4)}}};
AC.buu={n:14,k:6,bg:["#7aa8ff","#3a5ad8"],sq:[[0,90],[1,130],[2,130],[1,110],[3,170],[4,90],[5,90],[6,90],[7,90],[8,90],[9,90],[4,90],[5,90],[6,90],[7,90],[10,130],[11,130],[10,130],[12,170],[13,460]],
 p:function(f){return{hy:v([0,1,1,-3,2,0,2,0,2,0,2,2,-1,1],f),hx:v([0,-.6,.6,0,0,-1,0,1,0,-1,1,-1,0,0],f),ha:v([0,2,3,-4,0,-5,-2,5,2,-3,7,5,-3,4],f),hs:v([1,.98,.97,1.07,.93,1.02,.94,1.02,.94,1.02,.95,.96,1.05,.98],f),by:v([0,0,1,-2,1,-1,1,-1,1,-1,1,1,-1,0],f),ey:v(["t","t","t","b","H","H","H","H","H","H","bt","bt","t","t"],f),bw:v([[-3,1],[-4,1],[-4,1],[-4,3],[-6,2],[-6,3],[-6,2],[-6,3],[-6,2],[-6,3],[-4,1],[-4,1],[-4,2],[-4,1]],f),
  mo:v([["r"],["z"],["z",0,0,1],["o",2.4,2.6],["a",7,8,0,-1.6,0],["a",6.6,7,0,-1.4,1.6],["a",7,8,0,-1.6,3.2],["a",6.6,7,0,-1.4,4.8],["a",7,8,0,-1.6,0],["a",6.6,7,0,-1.4,1.6],["z"],["r"],["r"],["z"]],f),oa:.8,hd:f===10||f===11?[["puno",f===10?24:26,f===10?41:39,34,0,1]]:null}},
 f:function(k,f){var X=k.p.hx,Y=k.p.hy;if(f>3&&f<10){FXD.chorro(k,-1,26+X,33+Y,f);FXD.chorro(k,1,38+X,33+Y,f+1);var q=mn(1,(f-3)/4);k.G.ell(32,65,20+q*12,3+q*3.4,"#4fc8ff",null,FX("pu"));k.G.ell(26,63.4-q,12+q*4,1,"#d8f8ff",null,{fx:1,on:1,onm:["#4fc8ff"],nocast:1})}
  if(f>9)k.G.ell(32,65.4,30-(f-10)*3,5.4-(f-10)*.6,"#4fc8ff",null,FX("pu"));if(f<3)FXD.lag(k,40+f*.6,40+f*2.4,1.3+f*.3);if(f===12||f===13)FXD.moco(k,35+X,43+Y+(f-12)*2,1.9+(f-12)*.8)}};
AC.elote={n:14,k:3,bg:["#7ae06a","#2a9a4a"],sq:[[0,90],[1,130],[2,240],[3,190],[4,70],[5,130],[6,110],[7,110],[8,110],[9,110],[10,110],[7,110],[8,110],[9,110],[10,110],[11,150],[12,220],[13,440]],
 p:function(f){return{hy:v([0,1,-1,-4,3,3,0,1,0,1,0,-3,1,0],f),hx:v([0,1,-1,-4,5,4,-1,-1,-1,-1,-1,0,0,0],f),ha:v([0,6,-4,-13,12,10,-3,-5,0,5,0,-4,5,-3],f),hs:v([1,.97,1.02,1.08,.92,.94,1,.96,1.02,.96,1.02,1.08,.98,1],f),by:v([0,0,-1,-2,1,1,0,0,0,0,0,-1,0,0],f),ey:v(["o","o","s","s","H","H","h","h","h","h","h","b","ho","h"],f),lk:f===1?[2,1]:null,bw:v([[0,1],[0,3],[-1,4],[-1,4],[2,0],[2,0],[0,2],[0,2],[0,3],[0,2],[0,3],[0,3],[0,3],[0,2]],f),
  mo:v([["s"],["o",1.6,2],["g",5,5],["g",7,10,0,-2],["e",5.4,4,2],["e",5,3.4,2],["m",0,0,0],["m",0,0,-2],["m",0,0,0],["m",0,0,2],["m",0,0,0],["n"],["l"],["S"]],f),bl:f>5?1:0,cc:f>5&&f<11?f%2?1:2:0,hd:f<1?null:[["toma",v([0,54,54,55,48,48,53,54,54,54,54,54,54,54],f),v([0,70,57,57,65,64,60,60,59,60,59,60,59,59],f),-20,0,1,0,58]]}},
 m:function(k,f){if(!f)return;var h=k.p.hd[0];FXD.elote(k,h[1]-4.4,h[2]-10.4,-24,f<5?0:f<9?1:2)},
 f:function(k,f){var i;if(f===4||f===5)for(i=0;i<5;i++){var a=-.4-i*.55,q=f===4?9:15;k.G.ell(41+Math.cos(a)*q,46+Math.sin(a)*q+(f-4)*3,1.6,1.5,"#ffd23c",null,FX("gr"))}if(f===2||f===3){FXD.est(k,11,24,f===2?4:2.6,"#fff3a8");FXD.est(k,16,10,f===2?2.4:4,"#fff3a8")}if(f>10)k.G.ell(24+k.p.hx,46+k.p.hy,1.8,1.3,"#fffaf0",null,{fx:1,on:1,nocast:1});if(f===12)FXD.est(k,12,18,4,"#fff3a8")}};
AC.arde={n:13,k:5,bg:["#ffd23c","#ff5a1f"],sq:[[0,80],[1,150],[2,170],[3,80],[4,80],[5,80],[6,80],[7,80],[8,80],[4,80],[5,80],[6,80],[7,80],[8,80],[9,140],[10,140],[9,120],[11,190],[12,540]],
 p:function(f){return{hy:v([0,1,4,-4,-2,0,-2,0,-2,0,0,1,0],f),ha:v([0,-3,2,0,-6,-2,5,3,-4,-6,-5,8,5],f),hs:v([1,.98,.88,1.1,1.03,.97,1.03,.97,1.03,1,1,.97,1],f),by:v([0,0,2,-3,-1,0,-1,0,-1,0,0,0,0],f),ey:v(["o","f","b","f","s","s","s","s","s","ho","ho","b","ho"],f),bw:v([[0,0],[2,0],[3,-1],[3,2],[2,2],[2,2],[2,2],[2,2],[2,2],[1,2],[1,2],[0,1],[1,2]],f),
  mo:v([["s"],["S"],["n"],["g",7,8,0,-1.4],["g",6.4,6.6,0,-1],["g",6,5.4],["g",6.4,6.6,0,-1],["g",6,5.4],["g",6.4,6.6,0,-1],["S"],["S"],["q"],["S"]],f),lg:f>2&&f<9?-2.4+f%2:null,
  hd:f===2?[["puno",15,60,6],["puno",49,60,-6,1]]:f>2&&f<9?[["puno",f%2?12:13,f%2?50:47,10,0,1.15],["puno",f%2?52:51,f%2?47:50,-10,1,1.15]]:f>8?[["dedo",49,f>10?48:50,-6,0,1.15]]:null}},
 b:function(k,f){if(f<3||f>8)return;for(var i=0;i<7;i++){var q=sn(f*.21+i*.37),h=f===3?22+i%2*8:44+q*7-ab(i-3)*5;FXD.flama(k,2+i*10,68,h+8,8.4,sn(f*.27+i*.61)*.9)}},
 f:function(k,f){var i;if(f>2&&f<9)for(i=0;i<5;i++){var u=(f*.17+i*.29)%1;k.G.rect(rd(6+i*13+Math.sin(u*7+i)*3),rd(50-u*48),i%2?2:3,i%2?2:3,i%2?"#ffe06a":"#ff8a1f",null,FX("bz"))}
  if(f===9||f===10)FXD.flama(k,49.6,38,f===9?15:12,5,f===9?.4:-.5);if(f===11)FXD.flama(k,51.6,38,10,4.4,1.8);if(f===12){FXD.nube(k,50,31,2.6,"#cfc8e8");FXD.nube(k,53,23,3.6,"#cfc8e8");FXD.nube(k,49,14,2.6,"#cfc8e8")}}};
AC.valio={n:14,k:7,bg:["#a9b4e0","#5a5a98"],sq:[[0,80],[1,150],[2,90],[1,80],[2,90],[3,170],[4,120],[5,110],[6,120],[7,120],[8,120],[9,120],[6,120],[7,120],[10,150],[11,150],[12,130],[13,560]],
 p:function(f,D){return{hy:v([0,-3,-2,1,3,3,4,4,3,4,4,4,8,9],f),hx:v([0,0,1,0,0,0,0,0,0,0,0,0,1,1],f),ha:v([0,0,2,4,8,9,10,9,10,11,10,10,16,17],f),hs:v([1,1.08,1.05,1,.96,.96,.96,.97,.96,.96,.96,.96,.88,.9],f),by:v([0,-1,-1,0,1,1,1,1,1,1,1,1,3,3],f),ey:v(["o","w","w","v","v","v","x","x","x","x","x","x","x","x"],f),bw:v([[0,0],[-3,4],[-3,4],[-4,3],[-4,2],[-4,2],[-3,1]],f),
  mo:v([["s"],["o",2.4,3],["e",5,4],["b",3,4],["b",4,6],["b",4.4,7],["b",3.4,5],["b",3.4,5],["b",3.4,5],["b",3.4,5],["b",3.4,5],["b",3,4],["l"],["l"]],f),ti:f>1?["pal",f===2?24:0]:null,oa:f>3?1.2:0}},
 f:function(k,f){var c=k.D.ac;if(f===1||f===2){FXD.lag(k,12,22+f*3,2,10);FXD.lag(k,53,18+f*3,1.7,-10)}if(f>3&&f<13){var q=sn(f*.24),P=[[40,48,.42],[46,40,.62],[50,30,.86],[51,25,.92],[50,21,.92],[51,18,.92],[52,14,.92],[53,10,.9],[54,3,.86]][f-4];if(f<7)k.G.cap(36+k.p.hx,49+k.p.hy,P[0]-2,P[1]+8,1.5,"#a9b8e8",null,FX("al"));FXD.alma(k,P[0],P[1],P[2],q,c,f>9?1+f%2:f>6?1:0)}if(f>10)FXD.lag(k,20,30+(f-11)*4,1.6,0)}};
AC.miau={b:function(k,f){if(f===3)FXD.golpe(k,32,34+k.p.hy,24,33,12,W,.13)},n:12,k:4,bg:["#ffb0d8","#c85ae0"],sq:[[0,80],[1,170],[2,70],[3,90],[4,130],[5,120],[6,120],[7,120],[8,120],[5,120],[6,120],[7,120],[8,120],[9,150],[10,150],[11,520]],
 p:function(f){return{hy:v([0,6,1,-4,-1,0,-1,0,-1,3,0,-1],f),hx:v([0,0,0,0,0,-2,-2,2,2,3,-2,0],f),ha:v([0,0,0,-3,0,-11,-9,11,9,8,-9,7],f),hs:v([1,.86,1,1.1,1.02,.99,1,.99,1,.93,1.04,1],f),by:v([0,3,0,-2,0,0,0,0,0,1,0,0],f),ey:v(["o","b","o","o","o","h","o","h","o","f","f","ho"],f),bw:v([[0,0],[0,0],[0,3],[0,4],[0,3],[0,3],[0,3],[0,3],[0,3],[3,-1],[3,0],[0,3]],f),oa:v([0,1.3,.4,-.2,0,0,.2,0,.2,.8,.3,0],f),
  mo:v([["s"],["n"],["o",1.6,1.6],["u"],["u"],["g",4.6,5],["u"],["g",4.6,5],["u"],["n"],["g",5,5],["u"]],f),bl:f>2?1:0,
  hd:f<3?null:f<9?[["gato",15,v([0,0,0,42,45,38,40,50,49],f),-10,1,1.15],["gato",49,v([0,0,0,42,45,50,49,38,40],f),10,0,1.15]]:f===9?[["gato",16,52,-10,1,1.1],["gato",55,30,26,0,1.2]]:f===10?[["gato",16,50,-10,1,1.1],["gato",45,53,-26,0,1.6,0,58]]:[["gato",16,49,-10,1,1.15],["gato",49,41,10,0,1.2]]}},
 m:function(k,f){var D=k.D,z=v([0,0,.55,1.25,1,1,1,1,1,1,1,1],f);if(!z||D.gatoya)return;var g=D.go||[11,15],T=k.L,e;for(e=-1;e<2;e+=2){var x=32+e*g[0],y=g[1]+5;T.poly([x-e*7,y+4,x+e*1.6,y-13*z,x+e*7,y+4],"#2a2036",flat(e<0?3:1),{ink:"g"+e});T.poly([x-e*3.4,y+3,x+e*1.4,y-8*z,x+e*3.8,y+3],"#ff7ab8",null,{fx:1,on:1,nocast:1})}},
 f:function(k,f){var i;if(f===5||f===7){var x=f===5?56:8;FXD.nota(k,x,16,"#ffe06a")}if(f===10)for(i=0;i<3;i++)k.G.pico(24-i*7,7+i*3,15-i*7,34+i*2,.6,1.9,W,null,FX("za"));if(!k.D.pata&&f>2){var T=k.H,q=k.D.my||42.6;[[-1,-1],[1,-1],[-1,1.8],[1,1.8]].forEach(function(b){T.cap(32+b[0]*9,q-1+b[1],32+b[0]*15.4,q-1.4+b[1]*1.7,.55,"#2a1a2e",null,{fx:1,on:1,nocast:1})})}}};
AC.ayuda={n:12,k:4,bg:["#ffe06a","#ff3d4d"],sq:[[0,140],[1,160],[0,90],[2,130],[3,75],[4,75],[5,75],[6,75],[7,75],[8,75],[3,75],[4,75],[5,75],[6,75],[7,75],[8,75],[9,130],[10,130],[9,130],[10,130],[11,440]],
 p:function(f){return{hy:v([0,0,-3,-2,0,-2,0,-2,0,1,0,2],f),hx:v([-1,1,0,-1,1,-1,1,-1,1,0,0,0],f),ha:v([-4,4,0,-7,-3,6,7,-5,4,2,-2,3],f),hs:v([1,1,1.1,1.04,.96,1.04,.96,1.04,.96,.97,1.02,.95],f),by:v([0,0,-2,-1,0,-1,0,-1,0,1,0,1],f),ey:v(["w","w","w","w","H","w","H","w","H","w","w","d"],f),lk:f<2?[f?1.4:-1.4,0]:null,bw:v([[-3,2],[-3,2],[-4,4],[-5,4],[-5,2],[-5,4],[-5,2],[-5,4],[-5,2],[-5,3],[-5,4],[-3,1]],f),
  mo:v([["z"],["z"],["o",2.4,3],["o",5,7,0,-2],["g",7,9,0,-1.8],["o",5,7,0,-2],["g",7,9,0,-1.8],["o",5,7,0,-2],["g",7,9,0,-1.8],["o",3.4,6.4,0,-1],["o",3.6,7,0,-1.4],["b",3.4,5]],f),oa:f>2?.7:0,
  hd:f<3?null:f<9?[["abre",f%2?9:12,f%2?26:36,f%2?-16:-30,1,1.1,0,14],["abre",f%2?55:52,f%2?36:26,f%2?30:16,0,1.1,0,50]]:f<11?[["abre",18,48,16,1,1.05],["abre",46,48,-16,0,1.05]]:null}},
 f:function(k,f){if(f>2&&f<9){var g=f%2;FXD.alto(k,g?5:59,8,g);for(var i=0;i<3;i++){var u=((f-3)*.33+i*.33)%1;FXD.lag(k,20-u*12+i*2,18-u*8+u*u*14,1.6,-50);FXD.lag(k,46+u*12-i*2,18-u*8+u*u*14,1.6,50)}}if(f===1||f===2)FXD.lag(k,48+k.p.hx,25+f*3,1.9,0);if(f>8){FXD.alto(k,f%2?6:58,9,f%2);FXD.lag(k,46+k.p.hx,26+(f-9)*4,2,0);if(f===11)FXD.nube(k,47,47,2.6)}}};
AC.zzz={n:14,k:7,bg:["#5a6ad8","#2a2a78"],sq:[[0,120],[1,120],[2,260],[3,150],[4,130],[5,130],[6,130],[7,150],[8,130],[9,130],[4,130],[5,130],[6,130],[10,190],[11,110],[12,130],[13,360]],
 p:function(f){return{hy:v([1,-2,-4,3,5,5,4,3,4,5,3,-4,0,5],f),hx:v([0,0,0,1,1,1,1,1,1,1,1,-1,0,1],f),ha:v([2,-4,-9,6,9,9,8,7,8,9,7,-6,2,9],f),hs:v([.99,1.05,1.1,.96,.93,.95,.99,1.03,.99,.95,1.05,1.08,1,.94],f),by:v([0,-1,-2,1,2,1,0,-1,0,1,-1,-2,0,2],f),ey:v(["d","d","H","b","b","b","b","b","b","b","b","w","d","b"],f),bw:v([[-1,1],[-2,3],[-3,4],[-1,1],[-1,0],[-1,0],[-1,1],[-1,1],[-1,1],[-1,0],[-1,2],[-3,4],[-1,1],[-1,0]],f),
  mo:v([["n"],["o",3,4,0,-.6],["o",5,8,0,-2],["n"],["b",2.6,3],["b",2.6,3],["b",2.4,2.6],["b",2.2,2],["b",2.4,2.6],["b",2.6,3],["n"],["o",2.6,3],["n"],["b",2.6,3]],f),oa:f>2&&f!==11?.6:0,hd:f===1||f===2?[["abre",45,f===1?55:51,-14,0,1]]:null}},
 f:function(k,f){var X=k.p.hx,Y=k.p.hy,q=v([0,0,0,0,1.4,2.8,4.6,6.4,5,3,8.2,0,0,1.6],f),m=k.H.va(35,(k.D.ny||40.4));if(q)FXD.moco(k,m[0]+q*.7,m[1]+q*.5,q);if(f===11)FXD.golpe(k,m[0]+5,m[1]+3,5,11,8,"#b4ecff",.2);
  if(f>3&&f!==11&&f!==12){var u=f<10?(f-4)/6:f===10?.5:.2,i;for(i=0;i<3;i++){var t=(u+i*.34)%1;FXD.zeta(k,46+t*11+Math.sin(t*6)*2,24-t*21,t<.3?0:t<.66?1:2,i%2?"#cfc6ff":W)}}if(f>3&&f<10&&!k.D.led){var b=k.H.va(29,46);k.G.rect(rd(b[0]),rd(b[1]),1.4,2+(f-4)*.5,"#8fdcff",null,{fx:1,nocast:1,ink:"bb"})}}};
/* ================= DIBUJO DE UN CUADRO ================= */
var P0={hx:0,hy:0,ha:0,hs:1,bx:0,by:0,ey:"o",mo:["s"],lg:0,ph:0};
function pose(em,f,D){var A=AC[em],p={},q=A.p(f),k;if(q.ti&&q.ti[0]==="pal")q.ti=[D.pal||(D.pal=PX.mix(PX.ramp(D.piel)[2],"#a8b8ea",.62)),q.ti[1]];for(k in P0)p[k]=P0[k];for(k in q)if(q[k]!=null)p[k]=q[k];var a=A.p((f+A.n-1)%A.n);/* lo que cuelga llega un cuadro tarde */if(q.lg==null)p.lg=f?cl(((a.hy||0)-(p.hy||0))*.42,-3,3):0;p.lx=f?cl(((a.hx||0)-(p.hx||0))*.4+((a.ha||0)-(p.ha||0))*.12,-2.5,2.5):0;p.ph=f/A.n*2;p.i=f;return p}
function busto(id,em,f){var D=H[id],A=AC[em],s=new PX.S(64,64,{}),p=pose(em,f,D),k={s:s,p:p,D:D},ix=2-p.hs;ix=1+(ix-1)*.8;
 if(D.pose)D.pose(p,em,f);
 /* encuadre: a quien trae sombrero u orejas altas se le baja la cabeza y salta menos */
 var su=D.su==null?1:D.su;if(p.hy<0)p.hy*=su;p.hy+=D.dy||0;if(p.hs>1)p.hs=1+(p.hs-1)*su;p.by+=mn(0,p.hy)*.4-3;
 k.B=new Eje(s,32+p.bx,64+p.by,p.ba||0,1,p.bs||1,32,64);k.H=new Eje(s,32+p.hx,48+p.hy,p.ha,ix,p.hs,32,48);k.L=new Eje(s,32+p.hx+p.lx*.4,48+p.hy,p.ha+p.lx,ix,p.hs,32,48);k.G=new Eje(s,0,0,0,1,1,0,0);
 if(A.b)A.b(k,f);if(D.atras)D.atras(k);D.cuerpo(k);
 if(D.cabeza)D.cabeza(k);else{cara(k,D);if(D.boca)D.boca(k);else boca(k,D);nariz(k,D);if(D.visor)D.visor(k);ojos(k,D)}
 if(D.frente)D.frente(k);if(!D.cabeza)cejas(k,D);if(D.encima)D.encima(k);if(A.m)A.m(k,f);manos(k,D);if(A.f)A.f(k,f);
 var c=pinta(s);if(D.post)c=D.post(c,em,f);return c}
E2.busto=busto;
/* ================= BAILES =================
   Poses clave exageradas; los intermedios se dibujan con las mismas articulaciones del héroe (muslo, rodilla, pie, hombro, codo).
   Pose: [muslo, rodilla, pie] cercano · [muslo, rodilla, pie] lejano · brazo cercano [hombro, codo] · brazo lejano · inclinación · x · salto ·
   cabeza [x, y] · giro (0 frente, 1 espejo, 2 de espaldas, 3 de espaldas y espejo). */
var BA={},ORD=["cumbia","robot","zapa","sacu","giro","brinca"];E2.BA=BA;E2.ORD=ORD;
/* cumbia de barrio: paso atrás, cadera y vuelta de mano */
BA.cumbia={t:"Cumbia",n:16,cyc:1.12,ez:.35,ey:"o",mo:"g",sp:.35,K:[
 [[-30,16,-22],[20,30,0],[-34,84],[58,78],7,-1.6,0,[.6,0],0],
 [[-10,10,0],[14,18,0],[-6,92],[34,96],1,-.4,1.2,[0,-.4],0],
 [[14,30,0],[8,12,-6],[36,92],[-8,86],-7,1,0,[-.8,.4],0],
 [[-6,10,0],[16,20,0],[6,96],[20,98],0,.2,1.2,[0,-.4],0],
 [[-12,18,0],[30,20,8],[-30,96],[104,62],7,1.6,0,[.8,.2],0],
 [[-8,8,0],[14,14,0],[-44,108],[122,40],2,.4,1.4,[0,-.4],0],
 [[12,32,0],[10,10,-8],[-46,110],[126,8],-8,-1.2,0,[-1,.4],0],
 [[-8,12,0],[16,20,0],[-20,98],[96,60],0,-.8,1.2,[0,-.4],0]]};
/* robot de la esquina: ángulos rectos, golpe y pausa */
BA.robot={t:"Robot",n:24,cyc:2.24,ez:.86,ey:"b",mo:"t",sp:.1,K:[
 [[-4,4,0],[8,8,0],[-88,88],[88,88],0,0,0,[0,0],0],
 [[-4,4,0],[8,8,0],[-88,-88],[88,-88],0,0,0,[0,.8],0],
 [[-4,4,0],[34,62,6],[-88,-88],[88,88],-6,-.8,0,[0,0],0],
 [[-4,4,0],[8,8,0],[-88,88],[88,-88],0,0,0,[0,.8],1],
 [[-30,56,-8],[10,8,0],[-88,88],[88,88],8,.8,0,[0,0],1],
 [[-4,4,0],[8,8,0],[-88,-88],[88,88],0,0,0,[0,.8],1],
 [[-14,30,0],[26,34,0],[-50,-60],[60,60],12,0,0,[1,.6],0],
 [[-4,4,0],[8,8,0],[-20,0],[128,0],-4,0,0,[0,0],0]]};
/* zapateado: torso firme, manos a la cintura y tacón */
BA.zapa={t:"Zapateado",n:16,cyc:1.12,ez:.6,ey:"o",mo:"s",sp:.2,pol:1,K:[
 [[36,76,14],[8,10,0],[-46,108],[52,-112],-3,0,0,[0,-.4],0],
 [[2,8,22],[8,10,0],[-46,108],[52,-112],1,0,0,[0,.7],0],
 [[-6,8,0],[46,84,12],[-46,108],[52,-112],3,.3,0,[0,-.4],0],
 [[-6,8,0],[16,8,24],[-46,108],[52,-112],-1,.3,0,[0,.7],0],
 [[-34,70,-34],[10,12,0],[-46,108],[52,-112],4,0,.6,[.4,-.4],0],
 [[30,20,30],[4,10,0],[-46,108],[108,70],-5,-.4,0,[-.6,.4],0],
 [[-6,8,0],[-22,64,-30],[-46,108],[112,66],3,.4,.6,[.4,-.4],0],
 [[-10,12,0],[24,10,24],[-46,108],[108,70],-4,.2,0,[-.6,.6],0]]};
/* sacudida: hombros, manos sueltas y bajadita */
BA.sacu={t:"Sacudida",n:16,cyc:1.12,ez:.2,ey:"h",mo:"g",sp:.55,K:[
 [[-24,26,0],[34,32,0],[-70,30],[74,40],8,-1.4,0,[1,0],0],
 [[-24,34,0],[34,40,0],[-50,60],[96,20],-8,1.4,0,[-1,.4],0],
 [[-24,44,0],[36,52,0],[-80,24],[66,50],9,-1.4,0,[1,.4],0],
 [[-24,56,0],[38,66,0],[-52,64],[98,18],-9,1.4,0,[-1,.8],0],
 [[-22,68,0],[40,80,0],[-84,20],[64,54],9,-1.2,0,[1,.8],0],
 [[-24,54,0],[38,64,0],[-54,62],[100,16],-9,1.4,0,[-1,.6],0],
 [[-22,36,0],[34,42,0],[-100,-20],[116,24],8,-1.2,0,[1,0],0],
 [[-14,10,-10],[20,16,-8],[-146,-14],[130,20],-4,.8,2.4,[-.4,-.6],0]]};
/* giro con pose: se enrosca, da dos vueltas y remata con el brazo arriba */
BA.giro={t:"Giro",n:24,cyc:2.24,ez:.3,ey:"o",mo:"s",sp:.7,cuadro:function(f){
 var K2=[[[-10,14,0],[18,22,0],[-20,40],[30,60],0,0,0,[0,0],0],[[-18,44,0],[32,54,0],[-60,20],[-20,40],-12,-1.4,0,[-1,.6],0],[[-18,54,0],[34,62,0],[-76,10],[-40,30],-15,-2,0,[-1.2,.9],0],[[-18,54,0],[34,62,0],[-76,10],[-40,30],-15,-2,0,[-1.2,.9],0]];
 if(f<4)return K2[f];
 if(f<13){var q=(f-4)%8,a=f<6?.4:1;return[[-2,6,-16],[26,72,20],q%2?[24,112]:[14,120],q%2?[36,112]:[44,106],q%4<2?2:-2,0,1.6*a,[0,-.4],[0,1,3,2,0,1,3,2][q]]}
 return[[[-30,20,-14],[30,34,0],[-70,30],[112,20],-8,1,0,[-.8,.6],0],[[-34,14,-22],[26,36,0],[-48,106],[134,2],9,-1,0,[1,-.4],0],[[-32,12,-20],[24,30,0],[-48,106],[130,4],6,-.4,0,[.6,-.2],0],[[-32,12,-20],[24,30,0],[-48,106],[131,2],5,-.4,0,[.6,0],0]][mn(3,f-13)]},est:14};
/* brinquito de celebración: se agacha, salta con el puño arriba y cae */
BA.brinca={t:"Brinquito",n:16,cyc:1.12,ez:.25,ey:"h",mo:"g",sp:.4,pol:2,K:[
 [[-18,54,0],[34,60,0],[-60,30],[40,70],9,0,0,[.6,.9],0],
 [[-14,8,-34],[8,12,-34],[-140,-20],[128,14],-3,0,5.4,[0,-.6],0],
 [[-52,96,-30],[56,92,10],[-116,-40],[136,6],-6,.4,8.4,[-.4,-.4],0],
 [[-12,18,-12],[20,24,-8],[-100,-10],[110,30],2,.2,3,[0,0],0],
 [[-20,56,0],[34,60,0],[-70,40],[66,40],-7,0,0,[-.6,.9],0],
 [[-10,10,-34],[12,10,-34],[-162,-10],[60,80],4,0,5.4,[0,-.6],0],
 [[-60,100,-20],[50,96,0],[-172,-4],[70,90],7,-.4,8.4,[.4,-.4],0],
 [[-14,20,-10],[20,22,-10],[-130,-20],[60,50],-2,-.2,3,[0,0],0]]};
function mez(a,b,t){if(a.pop)return a.map(function(q,i){return mez(q,b[i],t)});return a+(b-a)*t}
/* suaviza: 0 parejo, 1 golpe seco con pausa */
function suave(t,e){t=t*t*(3-2*t);var k=1/(1-e*.72);return mn(1,t*k)}
function clave(B,f){if(B.cuadro)return B.cuadro(f);var K2=B.K,u=f/B.n*K2.length,i=fl(u),t=u-i,a=K2[i%K2.length],b=K2[(i+1)%K2.length],q=[],j;t=suave(t,B.ez);for(j=0;j<8;j++)q[j]=mez(a[j],b[j],t);q[8]=t<.5?a[8]:b[8];return q}
/* Las articulaciones de cada héroe viven dentro de g_arte_heroes.js. Se piden una sola vez, mientras él mismo se dibuja: al pintar la pierna
   consulta un dato opcional ("liso") y ahí se sabe quién es. Si algún día expone AH.ST, se usa eso. */
var STE={},BP=null;
function piezas(id){if(STE[id]!==undefined)return STE[id];var c=AH.ST&&AH.ST[id]||null;
 if(!c)try{Object.defineProperty(Object.prototype,"liso",{configurable:true,get:function(){if(this.hip&&this.comp&&!c)c=this;return undefined}});AH.raw(id,"atk",0,0)}catch(e){fallo(e)}finally{delete Object.prototype.liso}
 if(c&&!c.e2){c.e2=1;var o=c.pose;c.pose=function(an,f){return an==="&&"&&BP?BP:o.apply(this,arguments)}}
 return STE[id]=c}
var PEL={kumo:1,nova:1,volt:1,pixa:1,brinco:1};
function poseB(id,d,f){var B=BA[d],q=clave(B,f),g=q[8]|0,e=B.ey,m=B.mo,i=f/B.n,p={k:"baile",i:f%8,n:q[0].slice(),f:q[1].slice(),an:q[2].slice(),af:q[3].slice(),lean:q[4],x:q[5],air:0,sube:q[6],hd:[q[7][0],mx(0,q[7][1])],ho:q[7][1]>0?q[7][1]:0,sq:0,ph:i*2,sp:B.sp+(g?.2:0),lag:[-q[4]*.12,(q[6]?1:0)-q[7][1]],vuelta:g};
 if(e==="h"||d==="cumbia"&&f>8&&f<13||d==="giro"&&f>14)p.ey=PEL[id]?"b":"h";else p.ey=e==="b"&&f%6<4?"o":e;if(d==="giro"&&f<4)p.ey="f";if(d==="giro"&&f>13){p.mo="g"}else p.mo=m;
 if(id==="lupe")p.ch=[.6,-3,-6+q[4]*2];if(id==="grafi")p.can=[.8,-.7,-8+q[4]*2];if(id==="bombo"){p.box=q[3][0]>100?[0,-3.4,q[4]]:[1,4.6,q[4]];p.beat=f%4<2?1:0}if(id==="turbo")p.fl=q[6]>1?1.4:.3;
 if(id==="kumo"){var a=q[3][0];p.af=null;p.st=[cl(q[4]*.12,-1.4,1.4),-cl((a-40)*.035,0,4)-q[6]*.1]}if((id==="xolo"||id==="pomeo")&&p.af[0]>100){/* cabezota: el brazo en alto es el de enfrente */p.an=[-152,d==="cumbia"?-24:-6];p.af=[44,34]}return p}
/* de espaldas: el mismo dibujo, con la cara cubierta por su pelo, casco o capucha */
var NU={nova:["#b0bcc8","#76858f"],volt:["#1c2636","#0f1622"],kumo:["#6f7682","#434955"],pixa:["#2a2126","#141014"],brinco:["#1b2630","#0e141b"],zafira:["#232a7a","#141650"],turbo:["#b32234","#701a30"],glitchy:["#5e30b4","#341a72"],bombo:["#221a34","#130e20"],grafi:["#7038c0","#46208a"],lupe:["#bcb9d6","#8481a8"],xolo:["#4d5f8e","#36426a"],pomeo:["#574a50","#3c3138"],papitas:["#e6d6c0","#b88a60"]};
function nuca(c,id,h){var w=c.width,g=c.getContext("2d"),im=g.getImageData(0,0,w,h),d=im.data,a=NU[id].map(u32),x,y,D=new Uint32Array(d.buffer),sx=0,n=0,i;for(i=0;i<w*mn(h,16);i++)if(d[i*4+3]){sx+=i%w;n++}var cx=n?sx/n:w/2;
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;var o=i*4;if(!d[o+3])continue;var R=d[o],G=d[o+1],B=d[o+2],M=mx(R,G,B),m=mn(R,G,B),s=M?(M-m)/M:0;if(M<34)continue;var piel=R>G&&G>=B*.8&&R>70&&s>.2&&s<.72&&R-B>24,vivo=s>.45&&M>120&&(B>R||G>R);
  if(id==="turbo"?vivo||M>200:id==="kumo"?piel&&y>h*.62||vivo:id==="glitchy"?G>R&&y>h*.45||R>200:id==="nova"?(piel||vivo)&&y>h*.4:id==="grafi"||id==="zafira"?(piel||vivo)&&y>h*.54:piel&&y>h*.34||vivo&&y>h*.4||id==="lupe"&&R>190&&B<90&&y>h*.45||id==="pomeo"&&M>110&&y>h*.3||id==="papitas"&&M<96&&y>h*.4)D[i]=x<cx+2?a[0]:a[1]}
 g.putImageData(im,0,0);return c}
E2.LA=60;E2.AL=60;
function monta(c,p,hip,id){var o=lienzo(60,60),g=o.getContext("2d"),v2=p.vuelta|0,dx=6;if(v2>1){c=copia(c);nuca(c,id,{pomeo:28,xolo:26,papitas:30}[id]||22)}if(v2&1){g.translate(60,0);g.scale(-1,1);dx=54-rd(2*hip)}g.drawImage(c,dx,rd(12-p.sube));return o}
function copia(c){var o=lienzo(c.width,c.height);o.getContext("2d").drawImage(c,0,0);return o}
var KU=null;
function cuadroB(id,d,f){if(MB[id])return MB[id](d,f);var C=piezas(id),p=poseB(id,d,f);if(!C)return reserva(id,d,f);BP=p;
 if(id==="kumo"){if(!KU)KU=[[M(["#242833","#454b59","#6b7381","#959daa","#c4cbd3"]),0,1.35,.2],[M(["#08090d","#15171d","#262a34","#3b3f4d","#5a6072"]),1.3,1.95]];C.arm=KU;C.aw=[2.6,2.3,1.9]}
 var c;try{c=AH.raw(id,"&&",0,0)}finally{BP=null;if(id==="kumo"){delete C.arm;delete C.aw}}return limpio(monta(c,p,C.hip[0]+(p.x||0),id))}
/* sin articulaciones a la mano: se arma con sus cuadros de siempre */
function reserva(id,d,f){var B=BA[d],q=clave(B,f),a=["idle","spc","idle","atk"][fl(f/B.n*4)],c=AH.get(id,a,a==="idle"?f%8:mn(3,f%4),0);return monta(c,{vuelta:q[8]&1,sube:q[6]},24,id)}
/* ningún pixel suelto */
function limpio(cv){var w=cv.width,h=cv.height,g=cv.getContext("2d"),im=g.getImageData(0,0,w,h),D=new Uint32Array(im.data.buffer),t=0;for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var i=y*w+x;if(D[i]&&!D[i-1]&&!D[i+1]&&!D[i-w]&&!D[i+w]&&!D[i-w-1]&&!D[i-w+1]&&!D[i+w-1]&&!D[i+w+1]){D[i]=0;t=1}}if(t)g.putImageData(im,0,0);return cv}
/* ---------- mascotas: bailan en dos patas con su propia cabeza ---------- */
var MB={};E2.MB=MB;
function dos(a){return[Math.sin(a*RD),Math.cos(a*RD)]}
function patas(s,x,y,q,l1,l2,r,m,b,ik){var a=dos(q[0]),c=dos(q[0]+q[1]),kx=x+a[0]*l1,ky=y+a[1]*l1;AH.limb(s,x,y,kx,ky,r,r*.86,m,b,{ink:ik});AH.limb(s,kx,ky,kx+c[0]*l2,ky+c[1]*l2,r*.86,r*.76,m,b,{ink:ik});return[kx+c[0]*l2,ky+c[1]*l2]}
function piso(q,l1,l2){return dos(q[0])[1]*l1+dos(q[0]-q[1])[1]*l2}
/* usa el dibujo del propio personaje, pero solo de la cabeza para arriba */
function cabezaDe(s,id,q,ox,oy,desde,fuera){var F=s.fill,w=s.w,on=0,x=s.ox,y=s.oy;s.w=0;s.fill=function(t,b,m,f,op){var k=op&&op.ink;if(!on){if(k!==desde)return this;on=1;s.w=w}if(k&&fuera.test(k))return this;return F.call(this,t,b,m,f,op)};s.ox=x+ox;s.oy=y+oy;try{AH.H[id].draw(s,q,"idle",0)}finally{s.fill=F;s.w=w;s.ox=x;s.oy=y}}
function qcab(p,o){var q={an:"idle",f:0,ph:p.ph/2,b:0,sp:0,hb:0,hx:0,hy:0,tl:0,er:0,br:0,run:0,jaw:0,ey:p.ey,go:0,sit:1,lick:0};for(var k in o)q[k]=o[k];return q}
function claro(cx,cy,rx,ry,b,m){var q=PX.sph(cx,cy,rx,ry,b);return function(x,y){var t=q(x,y);if(t<m){t=m;PX.lv(m+.3)}return t}}
/* cola: cadena con onda que llega tarde a la punta */
function colita(s,x,y,a,da,n,L,r0,r1,ph,w,m,m2){for(var i=0;i<n;i++){var k=(i+1)/n,q=(a+da*k+w*k*sn(ph-k*.42))*RD,x2=x+Math.sin(q)*L,y2=y-Math.cos(q)*L;AH.limb(s,x,y,x2,y2,r0+(r1-r0)*i/n,r0+(r1-r0)*k,i%2?m2||m:m,.05,{ink:"t"});x=x2;y=y2}}
var EY={o:"o",b:"b",h:"h",f:"f"};
MB.xolo=function(d,f){var p=poseB("xolo",d,f),s=AH.sheet(0),u=f/BA[d].n,x=23+p.x,A=4.7,B=4.2,hy=45-mx(piso(p.n,A,B),piso(p.f,A,B)),a=dos(180-p.lean*.8),px=x+a[0]*9,py=hy+a[1]*9,i,q;
 s.pal={fur:"#4d5f8e",dk:"#3a4772",in_:"#a86a86",tuft:"#efe6d2",ho:"#ff9a1f",ha:"#ffc42e",lf:"#2f9a5c",gem:"#46e0ea"};s.tx={fur:"piel",dk:"piel",in_:"x",tuft:"cabello",ho:"flor",ha:"flor",lf:"x",gem:"x"};s.gk="xolo";
 colita(s,x-3,hy-1,-50-p.lean,50,5,2.9,1.4,.6,u*2,26,"fur");
 q=patas(s,px+3.4,py+.6,p.af,4.4,4.2,1.7,"dk",-.4,"b2");s.ell(q[0],q[1],1.9,1.7,"dk",sph(q[0]-.6,q[1]-.6,2,2,-.2),{ink:"b2"});
 function pierna(P,X,m,b,ik){var e=dos(P[0]),c=dos(P[0]-P[1]),kx=X+e[0]*A,ky=hy+e[1]*A,fx=kx+c[0]*B,fy=ky+c[1]*B;AH.limb(s,X,hy,kx,ky,2.5,1.7,m,b,{ink:ik});AH.limb(s,kx,ky,fx,fy,1.7,1.4,m,b,{ink:ik});s.ell(fx+1.2,fy+.5,2.6,1.4,m,sph(fx,fy-.4,3,1.8,.15+b),{ink:ik})}
 pierna(p.f,x+1.9,"dk",-.2,"l2");pierna(p.n,x-1.9,"fur",.12,"l1");
 s.poly([x-3.6,hy+1.6,px-4.6,py+1,px-2.6,py-3,px+3,py-3,px+4.8,py+1,x+3.6,hy+1.6],"fur",sph(px-1,py+1,9,14,.34),{ink:"c"});s.ell(px+.2,py+1.4,4.9,4.6,"fur",sph(px-1.6,py-.2,6.4,6.4,.3),{ink:"c"});
 AH.limb(s,px+.6,py-2,px+2,py-6.6,2.7,2.4,"fur",0,{ink:"n"});for(i=0;i<4;i++){var g=i/3;s.ell(px-3+g*7,py-2.8+Math.sin(g*Math.PI)*2,1.7,1.6,i%2?"ha":"ho",sph(px-3.4+g*7,py-3.4,1.9,1.9,.25),{ink:"q"+i%2})}
 cabezaDe(s,"xolo",qcab(p,{hx:p.hd[0],hy:0,er:p.sube>4?.9:sn(u*2)*.25,ey:p.ey,jaw:p.mo==="g"?.7:0,ph:.2}),px+2.6-33.2,py-9.4+p.ho*.6-17.6,"o1",/^(cl|md)/);
 q=patas(s,px-3.4,py+.8,p.an,4.4,4.2,1.8,"fur",.06,"b1");s.ell(q[0],q[1],2,1.8,"fur",sph(q[0]-.6,q[1]-.6,2.2,2,.2),{ink:"b1"});
 return limpio(monta(s.render({ol:INK}),p,x,"xolo"))};
MB.pomeo=function(d,f){var p=poseB("pomeo",d,f),s=AH.sheet(0),u=f/BA[d].n,x=23.4+p.x,A=3.5,B=3.1,hy=44.6-mx(piso(p.n,A,B),piso(p.f,A,B)),a=dos(180-p.lean*.7),px=x+a[0]*8,py=hy+a[1]*8,q,i;
 s.pal={wh:"#f1e4d0",gr:"#574a50",g2:"#463b44",ear:"#c98a86",nose:"#1c161c"};s.tx={wh:"x",gr:"x",g2:"x",ear:"x",nose:"x"};s.gk="pomeo";
 colita(s,x-4,hy-.6,-66-p.lean,62,5,3.2,2.3,2,u*2,28,"gr","g2");
 q=patas(s,px+4.2,py+.8,p.af,3.9,3.6,2.1,"wh",-.4,"b2");s.ell(q[0],q[1],2.3,2.1,"wh",sph(q[0]-.6,q[1]-.6,2.6,2.4,-.1),{ink:"b2"});
 function pierna(P,X,b,ik){var e=dos(P[0]),c=dos(P[0]-P[1]),kx=X+e[0]*A,ky=hy+e[1]*A,fx=kx+c[0]*B,fy=ky+c[1]*B;AH.limb(s,X,hy,kx,ky,3,2.4,"wh",b,{ink:ik});AH.limb(s,kx,ky,fx,fy,2.4,2,"wh",b,{ink:ik});s.ell(fx+1.1,fy+.5,3,1.7,"wh",sph(fx,fy-.4,3.4,2.2,.2+b),{ink:ik})}
 pierna(p.f,x+2.6,-.4,"l2");pierna(p.n,x-2.6,.08,"l1");
 s.ell((x*1.3+px*.7)/2,(hy*1.3+py*.7)/2-1,6.7,7,"wh",claro(x-2,hy-6,9,10,.3,1),{ink:"c"});s.ell(px,py+1,6,5.6,"wh",claro(px-2,py-2,8,8,.3,1),{ink:"c"});s.ell(x-5,hy-5,3.4,5.6,"gr",claro(x-6,hy-7,5,7,.1,1),{on:1,onm:["wh"]});s.ell(x+1.6,hy-1.6,3.6,3.6,"wh",3,{on:1,onm:["wh"],nocast:1});
 for(i=0;i<3;i++)s.poly([px-3.4+i*2.6,py-1,px-.6+i*2.6,py-1,px-2.2+i*2.6,py+3.6],"wh",claro(px-3+i*2.6,py-1,4,4,.3,1),{ink:"ph",nocast:1});
 cabezaDe(s,"pomeo",qcab(p,{hx:p.hd[0],hy:0,er:p.sube>4?.8:0,ey:p.ey,jaw:p.mo==="g"?.7:0}),px+1.2-26.4,py-7.6+p.ho*.6-21.8,"o1",/^(pw)/);
 q=patas(s,px-4.2,py+1,p.an,3.9,3.6,2.2,"wh",.1,"b1");s.ell(q[0],q[1],2.5,2.3,"wh",claro(q[0]-.6,q[1]-.6,2.8,2.6,.3,2),{ink:"b1"});
 return limpio(monta(s.render({ol:INK}),p,x,"pomeo"))};
/* Papitas no toca el piso: baila sobre su nube, con alas y bolsa de papas */
MB.papitas=function(d,f){var p=poseB("papitas",d,f),s=AH.sheet(0),B=BA[d],u=f/B.n,w=d==="sacu"?sn(u*4):sn(u),q={an:"baile",f:f%8,ph:u,run:0,ey:p.ey==="f"?"o":p.ey,fl:-1.4-ab(sn(u*(d==="zapa"?4:2)))*2.4+(d==="robot"?1:0),wu:u*(d==="brinca"||d==="giro"?4:2),am:d==="robot"?1.6:p.sube>2?7:4.4,px:p.x*1.4+w*1.2,mun:0,tl:sn(u*2),up:p.af[0]>96||p.an[0]<-130?.85:p.af[0]>70?.35:0,ti:p.lean*.09};
 if(d==="robot"){q.px=rd(p.lean*.25);q.tl=p.vuelta?1:-1}AH.H.papitas.draw(s,q);return limpio(monta(s.render({ol:INK}),{vuelta:p.vuelta,sube:p.sube*.8,hd:[0,8]},24,"papitas"))};
E2.cuadroB=cuadroB;
/* ================= HORNOS =================
   Nada se dibuja a media pelea: cada cuadro se hornea una vez, de a poquito (un cuadro por vuelta), y se guarda. Se tira lo más viejo. */
var TI={},NT=0,TOPE=28,RE=0,TR=[],SK={};
function aspecto(id,sk){return sk!=null?sk|0:(N.S&&N.S.skin&&N.S.skin[id])|0}
function tira(t,id,q,sk){var k=t+id+"|"+q+"|"+sk,z=TI[k];if(!z){z=TI[k]={k:k,t:t,id:id,q:q,sk:sk,n:t==="e"?AC[q].n:BA[q].n,f:[],h:0};if(++NT>TOPE){var v0=null,j;for(j in TI)if(j!==k&&(!v0||TI[j].u<v0.u))v0=TI[j];if(v0){delete TI[v0.k];NT--}}}z.u=++RE;return z}
function cuece(z,f){if(z.f[f])return z.f[f];var t0=performance.now(),c;try{c=z.t==="e"?busto(z.id,z.q,f):cuadroB(z.id,z.q,f);if(z.sk&&N.X&&N.X.skinF)c=N.X.skinF(c,z.sk)}catch(e){fallo(e);c=lienzo(z.t==="e"?64:60,z.t==="e"?64:60)}z.f[f]=c;z.h++;t0=performance.now()-t0;E2.ms+=(t0-E2.ms)*.08;if(t0>E2.mxm)E2.mxm=t0;E2.nh=(E2.nh|0)+1;return c}
function encarga(z,fs,ya){var L=[],i;for(i=0;i<fs.length;i++)if(!z.f[fs[i]])L.push([z,fs[i]]);TR=ya?L.concat(TR):TR.concat(L);if(TR.length>900)TR.length=900;arranca()}
function todos(z){for(var a=[],i=0;i<z.n;i++)a.push(i);return a}
function hornada(ms){var t0=performance.now();while(TR.length){var j=TR.shift();if(j[0].f[j[1]])continue;cuece(j[0],j[1]);if(performance.now()-t0+E2.ms>ms)break}}
/* el cuadro más cercano que ya esté listo; si no hay ninguno, se hornea ese y ya */
function listo(z,f){if(z.f[f])return z.f[f];for(var i=f-1;i>=0;i--)if(z.f[i])return z.f[i];return cuece(z,f)}
/* ---------- tiempo de cada actuación ---------- */
var DU={};function dura(em){var d=DU[em];if(!d){d=DU[em]=0;AC[em].sq.forEach(function(q){d+=q[1]});DU[em]=d}return d}
function enT(em,ms){var S=AC[em].sq,i=0;while(i<S.length-1&&ms>=S[i][1]){ms-=S[i][1];i++}return S[i][0]}

/* ================= GLOBO ================= */
var MR={},NM=0;
function hexn(h){return u32(h)}
/* marco: tinta, color del héroe, filo claro y rayos de fondo que giran */
function marco(em,ac,S,v2){var k=em+ac+S+"|"+v2,c=MR[k];if(c)return c;if(++NM>160){MR={};NM=1}c=MR[k]=lienzo(S,S);var g=c.getContext("2d"),im=g.createImageData(S,S),D=new Uint32Array(im.data.buffer),q=AC[em].bg,A=hexn(PX.mix(q[0],q[1],.18)),B=hexn(PX.mix(q[0],q[1],.62)),C=hexn(PX.mix(q[1],"#1a0f3a",.28)),K=IX,F=hexn("#fffaf0"),H1=hexn(ac),H2=hexn(PX.mix(ac,INK,.38)),x,y,co=[5,3,2,1,1];
 for(y=0;y<S;y++)for(x=0;x<S;x++){var e=mn(y,S-1-y),d=mn(x,S-1-x),r=e<5?co[e]:0;if(d<r)continue;var z=mn(d-r,e<5?mn(e,d-r<=0?0:99):e);if(e<5&&d<5)z=mn(d-r,e);/* anillos */if(e<5&&d>=5)z=e;else if(e>=5)z=d;
  var p;if(z<=0)p=K;else if(z<=2)p=x+y<S||e<3&&y<5?H1:H2;else if(z===3)p=F;else{var a=Math.atan2(y-S*.56,x-S*.5)/TAU+1+v2/36,w=fl(a*12)&1;p=w?A:B;if(y>S*.8&&((x+(fl(y/2)&1)*2)%4<(y>S*.9?3:2))&&y%2===0)p=C}
  D[y*S+x]=p}
 g.putImageData(im,0,0);return c}
var CO={};function cola(ac,d){var k=ac+d,c=CO[k];if(c)return c;var R=["kaaaaaaak","kaaaaaaak",".kaaaaak.","..kaaak..","...kak...","....k...."];c=CO[k]=d?lienzo(6,9):lienzo(9,6);var g=c.getContext("2d");R.forEach(function(r,j){for(var i=0;i<9;i++){var q=r.charAt(i);if(q==="."||!q)continue;g.fillStyle=q==="k"?INK:ac;if(!d)g.fillRect(i,j,1,1);else g.fillRect(d>0?5-j:j,i,1,1)}});return c}
/* cx = centro, by = orilla de abajo. e = {id,em,sk}; ms = edad. Regresa 0 cuando ya terminó */
function globo(g,cx,by,e,ms,lado){var D=H[e.id]||H.nova,T0=dura(e.em),q=rm()?72:ms<45?22:ms<90?48:ms<135?78:ms<180?69:ms<225?74:ms<T0?72:ms<T0+45?48:ms<T0+90?22:0;if(!q)return 0;
 var S=q,k=ms<T0?enT(e.em,ms):AC[e.em].n-1,z=tira("e",e.id,e.em,e.sk),c=listo(z,k),i=mn(64,S-8),x=rd(cx-S/2),y=rd(by-S),v2=S===72&&!rm()?fl(ms/170)%6:0;
 if(!rm()&&S===72&&/grr|ayuda/.test(e.em)&&ms>500&&ms<T0-600)x+=fl(ms/45)&1;
 if(lado)y+=rd((72-S)/-2);g.drawImage(marco(e.em,D.ac,S,v2),x,y);g.drawImage(c,(64-i)>>1,64-i,i,i,x+((S-i)>>1),y+S-4-i,i,i);
 if(lado)g.drawImage(cola(D.ac,lado),lado>0?x-5:x+S-1,y+S-24);else g.drawImage(cola(D.ac,0),rd(cx-(e.dx||0))-4,y+S-1);return 1}
E2.globo=globo;E2.marco=marco;

/* ================= VOZ ================= */
var FO={a:[820,1240],e:[520,1850],i:[320,2350],o:[490,860],u:[340,680],m:[260,900]};
/* garganta de cada quien: tono, onda, tamaño de boca, prisa, vibrato [Hz, semitonos], volumen */
var GA={nova:[330,"sawtooth",1.12,1,[6,.25],1],volt:[232,"sawtooth",1,1.12,[0,0],1],kumo:[118,"triangle",.78,.84,[4,.3],1.5],pixa:[392,"square",1.15,1.05,[0,0],.62],brinco:[290,"sawtooth",1.05,1.3,[7,.35],.95],zafira:[296,"triangle",1.14,.92,[5.6,.7],1.6],turbo:[172,"sawtooth",.92,1.15,[0,0],.95],glitchy:[430,"square",1.2,1.1,[0,0],.55],bombo:[104,"sawtooth",.74,.94,[0,0],1.25],grafi:[402,"sawtooth",1.22,1.16,[8,.3],.85],lupe:[246,"sawtooth",.96,.86,[6.4,.95],1],xolo:[210,"sawtooth",.86,1,[0,0],1.15],pomeo:[560,"sawtooth",1.24,.9,[5,.3],.85],papitas:[690,"triangle",1.36,1,[6,.4],1.35]};
/* sílabas: [inicio, duración, semitono inicial, final, vocal, vocal final, fuerza] */
var FR={jaja:[[0,.09,3,6,"a"],[.13,.09,7,4,"a"],[.26,.09,6,3,"a"],[.39,.09,5,1,"a"],[.52,.09,3,-1,"a"],[.7,.28,6,-4,"a","e"]],
 love:[[0,.46,0,7,"o","a"],[.52,.4,7,2,"a","u",.8]],bien:[[0,.13,0,2,"a"],[.17,.34,6,10,"i","e"]],gg:[[0,.16,0,2,"i","e"],[.24,.26,0,5,"i","e"]],
 grr:[[0,.95,-7,-3,"m","a"]],buu:[[0,.26,4,1,"u"],[.31,.2,3,-1,"u"],[.55,.55,2,-6,"u","o"]],elote:[[0,.14,0,0,"e"],[.17,.42,5,7,"o"],[.62,.3,4,-2,"e","a"]],
 arde:[[0,.42,-3,9,"u","a"],[.46,.4,9,6,"a","e"]],valio:[[0,.17,5,3,"a","i"],[.26,.86,3,-13,"o","u"]],miau:[[0,.15,0,6,"i"],[.13,.5,7,-4,"a","u"]],
 ayuda:[[0,.11,6,7,"a"],[.14,.13,9,11,"u"],[.3,.24,12,8,"a"],[.62,.1,6,7,"a"],[.75,.11,9,11,"u"],[.89,.24,13,8,"a"]],zzz:[[.02,.42,-12,-9,"m","o",.5],[.62,.5,7,1,"i","u",.35]]};
/* una sílaba: cuerda vocal → dos formantes → sobre */
function silaba(A,d,t,G,s,o){o=o||{};var f=G[0]*Math.pow(2,s[2]/12),h=G[0]*Math.pow(2,s[3]/12),D=mx(.045,s[1]),v0=FO[s[4]],v1=FO[s[5]||s[4]],os=A.createOscillator(),g=A.createGain(),V=(s[6]||1)*G[5]*.5,i;os.type=G[1];os.frequency.setValueAtTime(f,t);if(o.pasos)for(i=1;i<4;i++)os.frequency.setValueAtTime(f*Math.pow(h/f,i/3),t+D*i/4);else os.frequency.exponentialRampToValueAtTime(mx(30,h),t+D);
 if(G[4][0]&&D>.2){var l=A.createOscillator(),lg=A.createGain();l.frequency.value=G[4][0];lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*G[4][1]*.06,t+D*.6);l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+D+.05)}
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(V,t+mn(.022,D*.3));g.gain.setValueAtTime(V*.86,t+D*.62);g.gain.exponentialRampToValueAtTime(.0006,t+D+.03);
 for(i=0;i<2;i++){var b=A.createBiquadFilter(),bg=A.createGain();b.type="bandpass";b.Q.value=i?7:5;b.frequency.setValueAtTime(v0[i]*G[2],t);b.frequency.linearRampToValueAtTime(v1[i]*G[2],t+D);bg.gain.value=i?.75:1.15;os.connect(b);b.connect(bg);bg.connect(g)}
 var lp=A.createBiquadFilter(),dg=A.createGain();lp.type="lowpass";lp.frequency.value=mn(2400,f*3);dg.gain.value=.16;os.connect(lp);lp.connect(dg);dg.connect(g);
 if(o.ronca){var m=A.createOscillator(),mg=A.createGain();m.type="square";m.frequency.setValueAtTime(o.ronca,t);m.frequency.linearRampToValueAtTime(o.ronca*1.4,t+D);mg.gain.value=V*.5;m.connect(mg);mg.connect(g.gain);m.start(t);m.stop(t+D)}
 g.connect(d);os.start(t);os.stop(t+D+.06)}
var NB=null;function soplo(A,d,t,D,v,f0,f1,q,ty){if(!NB||NB.sampleRate!==A.sampleRate){NB=A.createBuffer(1,A.sampleRate,A.sampleRate);var a=NB.getChannelData(0),h=1;for(var i=0;i<a.length;i++){h=h*16807%2147483647;a[i]=h/1073741823.5-1}}var s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=NB;b.type=ty||"bandpass";b.Q.value=q||1;b.frequency.setValueAtTime(f0,t);if(f1)b.frequency.exponentialRampToValueAtTime(f1,t+D);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+mn(.02,D*.25));g.gain.exponentialRampToValueAtTime(.0005,t+D);s.connect(b);b.connect(g);g.connect(d);s.start(t,(D*7.3)%.4);s.stop(t+D+.02)}
function nota2(A,d,t,ty,f,h,D,v){var o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(h)o.frequency.exponentialRampToValueAtTime(h,t+D);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+D);o.connect(g);g.connect(d);o.start(t);o.stop(t+D+.02)}
/* adorno de la acción, igual para todos */
var AD={love:function(A,d,t){nota2(A,d,t+.12,"sine",92,58,.13,.34);nota2(A,d,t+.27,"sine",82,50,.16,.26);nota2(A,d,t+.66,"sine",92,58,.13,.3);nota2(A,d,t+.81,"sine",82,50,.16,.22)},bien:function(A,d,t){nota2(A,d,t+.26,"triangle",1568,0,.3,.13);nota2(A,d,t+.33,"triangle",2093,0,.42,.12)},
 gg:function(A,d,t){nota2(A,d,t+.24,"sine",190,48,.16,.5);soplo(A,d,t+.24,.07,.22,2400,500,1);nota2(A,d,t+.36,"square",784,0,.07,.05);nota2(A,d,t+.44,"square",1047,0,.18,.05)},grr:function(A,d,t){soplo(A,d,t+.1,.8,.1,500,1300,2);soplo(A,d,t+.82,.28,.12,5200,2600,.8,"highpass")},
 buu:function(A,d,t){soplo(A,d,t+.5,.1,.08,1800,3200,2);nota2(A,d,t+1.02,"sine",900,1500,.07,.08)},elote:function(A,d,t){for(var i=0;i<3;i++)soplo(A,d,t+.74+i*.12,.055,.26,2600-i*300,1200,2)},arde:function(A,d,t){soplo(A,d,t+.12,.85,.17,420,1500,.8);for(var i=0;i<5;i++)soplo(A,d,t+.35+i*.13,.02,.2,3800+i*300,0,4)},
 valio:function(A,d,t){nota2(A,d,t+.5,"sine",1100,2300,.5,.05);nota2(A,d,t+.58,"sine",1320,2760,.45,.035)},ayuda:function(A,d,t){nota2(A,d,t+.5,"square",1180,0,.05,.05);nota2(A,d,t+.57,"square",1180,0,.05,.05)},zzz:function(A,d,t){soplo(A,d,t,.44,.13,240,520,3);soplo(A,d,t+.6,.5,.045,2600,1500,6)}};
/* toque propio de cada quien: cambia el ritmo de las sílabas y le suma su sonido */
var TQ={nova:function(L,A,d,t,F){nota2(A,d,t+F*.9,"triangle",2349,0,.22,.07)},
 volt:function(L,A,d,t){soplo(A,d,t,.05,.1,5200,2600,3);L.forEach(function(s,i){if(i%2)nota2(A,d,t+s[0],"sawtooth",98,0,.05,.09)})},
 kumo:function(L,A,d,t){L.forEach(function(s){soplo(A,d,t+s[0],s[1]+.06,.1,700,420,1.4)})},
 pixa:function(L,A,d,t){L.forEach(function(s,i){s[2]=rd(s[2]/4)*4;s[3]=rd(s[3]/4)*4;nota2(A,d,t+s[0],"square",1568*Math.pow(2,(i%3)*4/12),0,.03,.045)})},
 brinco:function(L,A,d,t,F){L.push([F+.02,.07,12,15,"i"])},
 zafira:function(L,A,d,t,F){[1319,1568,1976].forEach(function(f,i){nota2(A,d,t+F*.55+i*.06,"sine",f,0,.24,.07)})},
 turbo:function(L,A,d,t,F){nota2(A,d,t,"sawtooth",70,150,F+.1,.1);soplo(A,d,t,.04,.1,3000,0,2)},
 glitchy:function(L,A,d,t){var a=L[0],b=a[1]*.34;L.splice(0,1,[a[0],b,a[2],a[2],a[4]],[a[0]+b*1.25,b,a[2]+12,a[2]+12,a[4]],[a[0]+b*2.5,b*1.3,a[2],a[3],a[4],a[5]]);L.forEach(function(s,i){if(i%3===2)s[3]+=7});soplo(A,d,t+L[L.length-1][0],.05,.12,6000,1200,5)},
 bombo:function(L,A,d,t){L.forEach(function(s,i){if(i<4)nota2(A,d,t+s[0],"sine",i%2?120:150,46,.11,.34)})},
 grafi:function(L,A,d,t,F){soplo(A,d,t+F*.86,.2,.12,7000,5200,.8,"highpass")},
 lupe:function(L){var u=L[L.length-1];u[1]*=1.22;u[3]-=2}};
/* arma el sonido completo en el contexto A (sirve igual en vivo que fuera de línea) */
function compon(A,dst,t,id,em){var G=GA[id]||GA.nova,r=G[3],L,F=0,o={},d=A.createGain(),i,s;d.gain.value=1;d.connect(dst);
 if(MA[id]){MA[id](A,d,t,em,G)}
 else{L=FR[em].map(function(q){return[q[0]/r,q[1]/r,q[2],q[3],q[4],q[5],q[6]]});F=0;L.forEach(function(q){F=mx(F,q[0]+q[1])});var cu=mn(1,1.06/F);if(cu<1)L.forEach(function(q){q[0]*=cu;q[1]*=cu});F*=cu;
  if(em==="miau")L.forEach(function(q){q[2]+=5;q[3]+=5});if(id==="pixa"||id==="glitchy")o.pasos=1;if(em==="grr")o.ronca=id==="bombo"||id==="kumo"?22:31;
  if(TQ[id])TQ[id](L,A,d,t,F);for(i=0;i<L.length;i++){s=L[i];if(s[0]+s[1]>1.17)s[1]=1.17-s[0];if(s[1]>.02)silaba(A,d,t+s[0],G,s,o)}}
 if(AD[em])AD[em](A,d,t)}
/* ---------- mascotas ---------- */
function guau(A,d,t,G,k,v,L){silaba(A,d,t,G,[0,L||.13,8+k,-7+k,"a","u",v||1],{});soplo(A,d,t,.05,.22*(v||1),1500,600,1.4)}
function maullo(A,d,t,G,D,a,b,c,v){/* m-i-a-u: sube, se abre y cae */silaba(A,d,t,G,[0,D*.3,a,b,"m","i",v||1],{});silaba(A,d,t+D*.26,G,[0,D*.34,b,b+1,"i","a",(v||1)],{});silaba(A,d,t+D*.55,G,[0,D*.45,b+1,c,"a","u",(v||1)*.9],{})}
function ronron(A,d,t,D,v,f){var n=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain(),m=A.createOscillator(),mg=A.createGain(),o=A.createOscillator(),og=A.createGain();soplo(A,d,t,.02,.01,300);n.buffer=NB;n.loop=true;b.type="lowpass";b.frequency.value=f||420;b.Q.value=2;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.1);g.gain.setValueAtTime(v,t+D-.14);g.gain.linearRampToValueAtTime(.0001,t+D);m.type="sawtooth";m.frequency.setValueAtTime(23,t);m.frequency.linearRampToValueAtTime(28,t+D*.5);m.frequency.linearRampToValueAtTime(21,t+D);mg.gain.value=v*.85;m.connect(mg);mg.connect(g.gain);o.type="triangle";o.frequency.value=74;og.gain.value=.5;n.connect(b);b.connect(g);o.connect(og);og.connect(g);g.connect(d);n.start(t);n.stop(t+D);m.start(t);m.stop(t+D);o.start(t);o.stop(t+D)}
var MA={
 xolo:function(A,d,t,em,G){var i;if(em==="jaja")for(i=0;i<5;i++)guau(A,d,t+i*.17,G,[4,7,5,8,3][i],.8,.09);else if(em==="love"){silaba(A,d,t,G,[0,.3,14,19,"i","u",.5]);silaba(A,d,t+.36,G,[0,.42,19,11,"u","m",.5])}else if(em==="grr"){silaba(A,d,t,G,[0,.74,-10,-6,"m","a",.9],{ronca:27});guau(A,d,t+.8,G,0,1.1,.16)}
  else if(em==="buu"||em==="valio"){silaba(A,d,t,G,[0,.24,2,12,"a","u",.7]);silaba(A,d,t+.22,G,[0,.5,12,12.6,"u","u",.8]);silaba(A,d,t+.7,G,[0,.4,12,em==="valio"?-8:5,"u","m",.6])}else if(em==="zzz"){silaba(A,d,t+.02,G,[0,.42,-14,-10,"m","o",.6],{ronca:24});silaba(A,d,t+.72,G,[0,.08,12,14,"u","i",.25])}
  else{var P={bien:[0,.2],gg:[0,.18,.42],elote:[0,.36,.5],arde:[0,.14,.28,.6],miau:[0,.34],ayuda:[0,.13,.26,.55,.68,.81]}[em]||[0,.2];for(i=0;i<P.length;i++)guau(A,d,t+P[i],G,em==="ayuda"?6+i%3*2:em==="arde"?2+i*2:i%2?4:0,1,i===P.length-1?.2:.11);if(em==="miau")silaba(A,d,t+.66,G,[0,.3,16,9,"i","u",.35])}},
 pomeo:function(A,d,t,em,G){var i;if(em==="jaja")for(i=0;i<5;i++)silaba(A,d,t+i*.16,G,[0,.1,[2,6,4,7,1][i],[5,2,1,3,-4][i],"i","a",.85]);else if(em==="grr"){soplo(A,d,t+.5,.6,.24,5200,3400,.7,"highpass");silaba(A,d,t,G,[0,.95,-12,-7,"m","a",.8],{ronca:29})}else if(em==="zzz"){ronron(A,d,t,1.1,.3,380);silaba(A,d,t+.5,G,[0,.2,2,-2,"m","i",.25])}
  else if(em==="love"){ronron(A,d,t,1.05,.17,420);maullo(A,d,t+.1,G,.62,-2,5,0,.75)}else if(em==="ayuda"){maullo(A,d,t,G,.4,3,9,6,1);maullo(A,d,t+.5,G,.55,5,12,4,1)}else if(em==="buu"||em==="valio"){maullo(A,d,t,G,em==="buu"?.55:1.05,2,4,em==="buu"?-5:-14,.95);if(em==="buu")maullo(A,d,t+.6,G,.5,0,2,-8,.8)}
  else if(em==="gg"){silaba(A,d,t,G,[0,.14,0,4,"i","a"]);maullo(A,d,t+.24,G,.4,2,7,3)}else if(em==="arde"){maullo(A,d,t,G,.95,-5,10,8,1)}else if(em==="elote"){silaba(A,d,t,G,[0,.12,4,6,"m","i"]);maullo(A,d,t+.16,G,.5,3,8,2);ronron(A,d,t+.62,.5,.16)}else if(em==="bien"){silaba(A,d,t,G,[0,.12,-2,3,"m","a"]);maullo(A,d,t+.16,G,.42,2,9,7)}else maullo(A,d,t,G,.82,-1,6,-5,1.05)},
 papitas:function(A,d,t,em,G){var P={jaja:[[0,4,7],[.18,7,3],[.36,5,2],[.54,3,8]],love:[[.3,0,7]],bien:[[.12,2,9]],gg:[[0,0,3],[.22,3,8]],grr:[[.62,-6,-10]],buu:[[.1,3,-3],[.5,1,-7]],elote:[[0,2,6],[.24,6,9]],arde:[[.1,0,12]],valio:[[.12,4,-9]],miau:[[.16,2,7]],ayuda:[[0,7,10],[.2,9,12],[.5,7,13],[.7,10,14]],zzz:[[.72,5,2]]}[em]||[[0,0,5]],
   ag=/ayuda|grr|jaja/.test(em);ronron(A,d,t,em==="zzz"||em==="love"?1.15:.98,em==="grr"?.34:ag?.15:.25,em==="grr"?620:460);P.forEach(function(q,i){silaba(A,d,t+q[0],G,[0,P.length>2?.14:.34,q[1],q[2],"m",i%2?"a":"i",em==="zzz"?.3:.8])})}};
E2.compon=compon;E2.FR=FR;
/* volumen parejo: décimas medidas fuera de línea (pico y promedio) para cada héroe y emote */
var NV={nova:[10,8,9,8,11,6,10,13,11,13,12,25],volt:[15,10,7,6,11,11,13,10,11,9,10,20],kumo:[18,10,12,9,16,14,15,13,13,12,9,30],pixa:[16,9,14,5,16,7,6,10,7,7,11,30],brinco:[13,8,8,7,12,8,12,13,11,14,12,23],zafira:[14,11,4,7,12,4,9,11,11,7,9,9],turbo:[16,11,14,8,14,12,13,16,13,10,8,27],glitchy:[11,10,13,5,8,8,6,9,8,6,10,21],bombo:[12,10,9,7,10,9,11,11,11,10,10,13],grafi:[12,10,14,5,13,8,8,15,14,10,12,30],lupe:[14,8,6,9,11,9,12,11,10,11,11,20],xolo:[12,11,9,8,10,16,10,10,12,11,9,21],pomeo:[10,10,11,8,9,12,12,14,12,11,14,11],papitas:[8,10,11,8,6,6,9,11,10,11,9,12]},NB2={cumbia:13,robot:30,zapa:17,sacu:5,giro:30,brinca:13},NE="jaja love bien gg grr buu elote arde valio miau ayuda zzz".split(" ");E2.NV=NV;
var UV=[];/* las veces que ha sonado, para que nadie lo use de molestia */
function voz(id,em,v,quien){try{if(!AC[em]||SFX._dorm)return;var A=SFX._ctx&&SFX._ctx();if(!A||A.state!=="running"&&A.state!=="suspended")return;var o=N.S&&N.S.opts||{};if(o.mudo)return;var now=performance.now(),k=quien||"yo",n=0,i;UV=UV.filter(function(q){return now-q[1]<12000});for(i=0;i<UV.length;i++)if(UV[i][0]===k){n++;if(now-UV[i][1]<900)return}if(n>=5)v*=.35;UV.push([k,now]);
 var g=A.createGain(),V=(SFX.vol&&SFX.vol.sfx!=null?SFX.vol.sfx:.8)*.62*v*(NV[id]?NV[id][NE.indexOf(em)]/10:1);if(!(V>.001))return;g.gain.value=V;g.connect(SFX._master());compon(A,g,A.currentTime+.012,id,em);setTimeout(function(){try{g.disconnect()}catch(e){}},1700)}catch(e){fallo(e)}}
E2.voz=voz;
/* arranque de cada baile: dos tiempos de ritmo */
var RI={cumbia:function(A,d,t){for(var i=0;i<4;i++){soplo(A,d,t+i*.28,.05,.12,5200,4200,3);soplo(A,d,t+i*.28+.14,.03,.08,6200,0,3);soplo(A,d,t+i*.28+.21,.03,.07,6200,0,3)}[[0,98],[.28,147],[.56,98],[.84,131]].forEach(function(q){nota2(A,d,t+q[0],"triangle",q[1],0,.22,.3)});[[.14,659],[.28,784],[.42,880],[.7,784],[.84,659]].forEach(function(q){nota2(A,d,t+q[0],"square",q[1],0,.1,.05)})},
 robot:function(A,d,t){[[0,110],[.28,110],[.56,165],[.84,82]].forEach(function(q,i){nota2(A,d,t+q[0],"square",q[1],0,.12,.11);nota2(A,d,t+q[0]+.12,"square",[880,1175,988,1319][i],0,.05,.05);soplo(A,d,t+q[0],.03,.14,3000,900,3)})},
 zapa:function(A,d,t){[0,.14,.28,.49,.56,.7,.84,.98].forEach(function(q,i){soplo(A,d,t+q,.045,i%2?.17:.3,i%2?1500:950,420,2.4);nota2(A,d,t+q,"sine",i%2?210:150,70,.05,i%2?.12:.24)});[[0,392],[.28,494],[.56,587],[.84,494]].forEach(function(q){nota2(A,d,t+q[0],"sawtooth",q[1],0,.12,.045)})},
 sacu:function(A,d,t){for(var i=0;i<8;i++)soplo(A,d,t+i*.14,.05,i%2?.1:.18,7000,4600,.9,"highpass");[0,.42,.56,.98].forEach(function(q){nota2(A,d,t+q,"sine",140,48,.13,.36)});[[.14,523],[.28,622],[.7,523],[.84,784]].forEach(function(q){nota2(A,d,t+q[0],"square",q[1],0,.07,.05)})},
 giro:function(A,d,t){soplo(A,d,t+.3,.6,.16,500,3600,1.6);[523,659,784,1047,1319].forEach(function(f,i){nota2(A,d,t+.36+i*.1,"triangle",f,0,.12,.13)});nota2(A,d,t+.95,"triangle",1568,0,.24,.13)},
 brinca:function(A,d,t){[[0,392],[.14,523],[.28,659],[.56,440],[.7,587],[.84,784]].forEach(function(q){nota2(A,d,t+q[0],"square",q[1],q[1]*1.12,.12,.07);nota2(A,d,t+q[0],"triangle",q[1]/2,0,.13,.15)});[.42,.98].forEach(function(q){nota2(A,d,t+q,"sine",160,50,.12,.36)})}};
E2.RI=RI;
function ritmo(d,v,quien){try{var A=SFX._ctx&&SFX._ctx();if(!A||SFX._dorm||N.S&&N.S.opts&&N.S.opts.mudo)return;var now=performance.now(),k="b"+(quien||"yo"),i;for(i=0;i<UV.length;i++)if(UV[i][0]===k&&now-UV[i][1]<1600)return;UV.push([k,now]);var g=A.createGain();g.gain.value=(SFX.vol&&SFX.vol.sfx!=null?SFX.vol.sfx:.8)*.6*v*(NB2[d]||10)/10;g.connect(SFX._master());RI[d](A,g,A.currentTime+.012);setTimeout(function(){try{g.disconnect()}catch(e){}},1900)}catch(e){fallo(e)}}

/* ================= EN PARTIDA ================= */
var YO=null,BL=null,PE=null,UE=0,CY=1.12;/* YO: mi emote · BL: mi baile · PE: baile pedido mientras camino */
function esEmo(em){return em&&typeof em[0]==="string"&&em[0].charAt(0)==="~"&&AC[em[0].slice(1)]?em[0].slice(1):null}
function jugando(){var R=N.R;return R&&R.P&&N.scr==="game"&&!R.over&&!R.paused&&!R.choosing?R:null}
EMO.send=function(id){var R=jugando(),now=performance.now();if(!AC[id]||!R||now-UE<1100)return false;UE=now;EMO.last=now;var P=R.P,sk=aspecto(P.id);YO={R:R,id:P.id,em:id,sk:sk,t0:now};encarga(tira("e",P.id,id,sk),todos({n:AC[id].n}),1);
 if(R.coop){R.em=["~"+id,Date.now()];R.emT=2.8;R.emL=0;YO.red=R.em}voz(P.id,id,1);return true};
function corta(){if(!BL)return;var P=BL.R&&BL.R.P;BL=null;if(P&&String(P.an).charAt(0)==="&"){P.anT=0;P.an=P.moving?"run":"idle";P.f=0}}
E2.corta=corta;E2.estado=function(){return{yo:YO,baile:BL&&BL.d,cola:TR.length,tiras:NT,ms:E2.ms,max:E2.mxm,err:E2.err}};
E2.baila=function(d){var R=jugando();if(!BA[d]||!R||R.P.down)return false;if(BL&&BL.d===d){corta();return true}var P=R.P;if(P.moving){PE={d:d,t:performance.now(),R:R};return false}
 encarga(tira("b",P.id,d,aspecto(P.id)),todos({n:BA[d].n}),1);BL={R:R,d:d,t:0,hp:P.hp,u:performance.now()};P.an="&"+d;P.anT=.3;P.f=0;ritmo(d,1);return true};
/* reloj común de 2.24 s: cerca de un amigo que baila, los dos se acomodan al mismo tiempo */
function avanza(q,k,dt,cerca){q.t+=dt;if(!cerca)return;var c=BA[k].cyc,m=performance.now()/1000%2.24%c,e=((m-q.t)%c+c*1.5)%c-c*.5;q.t+=cl(e,-dt*.75,dt*1.1)}
var UC=0,NN=0;
function pulsoB(){var R=N.R,now=performance.now(),dt=mn(.1,mx(0,(now-UC)/1000));UC=now;if(!R||!R.P)return;var P=R.P,L=[],k,o,i,j;
 if(PE){if(PE.R!==R||now-PE.t>1300)PE=null;else if(!P.moving&&jugando()){var d=PE.d;PE=null;E2.baila(d)}}
 if(BL){if(BL.R!==R||R.over||P.down||P.moving||P.an!=="&"+BL.d||P.hp<BL.hp-.01||P.roll>0||P.nitro>0)corta();else{BL.hp=P.hp;P.anT=.3;if(!R.paused&&!R.choosing)L.push([BL,BL.d,P.x,P.y])}}
 else if(String(P.an).charAt(0)==="&"){P.an="idle";P.anT=0}
 if(YO&&(YO.R!==R||now-YO.t0>3600)){if(YO.red&&R.em===YO.red)R.em=null;YO=null}
 if(R.coop)for(k in NET.fr){o=NET.fr[k];if(o._bd&&!o.dn&&!o.out)L.push([o,o._bd,o.x,o.y])}
 var ce=0;for(i=0;i<L.length;i++){var c=0;for(j=0;j<L.length;j++)if(j!==i){var X=L[i][2]-L[j][2],Y=L[i][3]-L[j][3];if(X*X+Y*Y<4900)c=1}if(c)ce=1;L[i][4]=c}
 for(i=0;i<L.length;i++){var q=L[i][0],h=q===BL?BL:q._bc||(q._bc={t:0});avanza(h,L[i][1],dt,L[i][4])}
 if(BL)P.f=(BL.t%BA[BL.d].cyc+1e-4)*8;
 if(ce&&now-NN>330&&N.VIVO&&N.VIVO.pon&&!rm()){NN=now;var D=L.filter(function(q){return q[4]}),z=D[fl(now/330)%D.length];N.VIVO.pon("nota",z[2]+(Math.random()*26-13),z[3]-40,Math.random()*16-8,-20,1.4,9,5,"#ffd23c")}}
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments);try{pulsoB()}catch(e){fallo(e)}return r};
/* lo que mandan los amigos: el baile viaja en «an» (las versiones viejas lo leen como reposo) */
var oT=NET.tick;NET.tick=function(dt){var r=oT.apply(NET,arguments);try{var R=N.R;if(R&&R.coop&&NET.rj)NET.list().forEach(function(p){if(p.me)return;var o=NET.fr[p.id||p.n];if(!o)return;var a=String(p.pr&&p.pr.an||""),d=a.charAt(0)==="&"&&BA.hasOwnProperty(a.slice(1))?a.slice(1):null;if(o.dn||o.out||ab(o.vx)+ab(o.vy)>14)d=null;
  if(d&&o._bd!==d){o._bc={t:0};encarga(tira("b",o.h,d,o.sk|0),todos({n:BA[d].n}),1);if(enPantalla(o.x,o.y))ritmo(d,.5,o.n)}o._bd=d;
  var e=esEmo(o.em),k=e?o.em[0]+"|"+o.em[1]:"";if(e&&o._ek!==k){o._ek=k;o._e={id:H[o.h]?o.h:"nova",em:e,sk:o.sk|0,t0:performance.now()};encarga(tira("e",o._e.id,e,o._e.sk),todos({n:AC[e].n}),1);if(enPantalla(o.x,o.y))voz(o._e.id,e,.55,o.n)}else if(!e){o._ek=""}})}catch(e){fallo(e)}return r};
function enPantalla(x,y){var c=N.R&&N.R.cam;return c&&x>c.x-20&&x<c.x+N.LW+20&&y>c.y-20&&y<c.y+N.LH+90}
/* cuadros de baile para quien los pida con el nombre "&id" */
function cuadroD(id,d,f,sk){var z=tira("b",id,d,aspecto(id,sk)),n=BA[d].n;f=((fl(f)%n)+n)%n;return listo(z,f)}
var oSA=N.sprAnim,oSH=N.sprHas,oHF=N.heroF,VA=lienzo(1,1),SU=null;
N.sprAnim=function(id,an){if(typeof an==="string"&&an.charAt(0)==="&"&&BA[an.slice(1)]){var B=BA[an.slice(1)];return{n:B.n,cyc:B.cyc}}return oSA.apply(this,arguments)};
N.heroF=function(id,an,f,sk){if(SU)return VA;if(typeof an==="string"&&an.charAt(0)==="&"){if(BA[an.slice(1)])try{return cuadroD(id,an.slice(1),f,sk)}catch(e){fallo(e)}arguments[1]="idle";return oHF.call(this,id,"idle",0,sk)}return oHF.apply(this,arguments)};
var oDO=NET.drawOne;NET.drawOne=function(g,o,t){var em=o.em,d=o._bd;if(esEmo(em))o.em=null;try{if(d&&!o.dn){var B=BA[d],c=cuadroD(o.h,d,(o._bc?o._bc.t:0)/B.cyc*B.n,o.sk|0),x=rd(o.x),y=rd(o.y);g.fillStyle="rgba(8,4,20,.45)";g.beginPath();g.ellipse(x,y,9,3,0,0,TAU);g.fill();if(o.fc<0){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-30,y+3-60);g.restore()}else g.drawImage(c,x-30,y+3-60);SU=1}return oDO.apply(NET,arguments)}finally{SU=null;o.em=em}};
/* globos: van al final, sin que la noche los apague */
var GL=[];function pintaGlobos(g){for(var i=0;i<GL.length;i++){var q=GL[i],e=q[0],ms=performance.now()-e.t0,c=N.R.cam,x=q[1],y=q[2]-(q[3]?58:52),W0=N.LW,ar=c.y+mx(30,rd(58*N.LW/mx(1,innerWidth))),bx=x+(q[4]||0),l=0;
  if(y-78<ar){/* arriba no cabe: al lado del héroe */l=x+100<c.x+W0?1:-1;bx=x+l*62;y=mx(ar+76,q[2]+4)}else{bx=cl(bx,c.x+40,c.x+W0-40);e.dx=cl(bx-x,-26,26)}
  globo(g,bx,y,e,ms,l)}}
if(N.MAP){var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){var r=oDA?oDA.apply(this,arguments):undefined,R=N.R;if(top&&R&&R.P)try{GL.length=0;var P=R.P,k,o,e,b=0;if(YO&&YO.R===R&&performance.now()-YO.t0<dura(YO.em)+95){GL.push([YO,P.x,P.y,BL,0]);b=1}
  if(R.coop)for(k in NET.fr){o=NET.fr[k];e=o._e;if(!e||o.out||performance.now()-e.t0>dura(e.em)+95||!enPantalla(o.x,o.y))continue;var ju=b&&ab(o.x-P.x)<74&&ab(o.y-P.y)<74?1:0;GL.push([e,o.x,o.y,o._bd,ju?(o.x<P.x?-38:38):0]);if(ju)GL[0][4]=o.x<P.x?30:-30}
  if(GL.length){var Z=N.LUZ;if(Z&&Z.activa&&Z.activa()&&!(R.ev&&R.ev.k==="apagon")&&Z.cola)Z.cola.push(pintaGlobos);else pintaGlobos(g)}}catch(x){fallo(x)}return r}}

/* ================= RUEDA PARA ELEGIR ================= */
var CEL=[],TAB=0,PA=null,UP=0,RAF=0,TP=0;
function E1(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function mio(){var R=N.R;return N.scr==="game"&&R&&R.P?R.P.id:N.S.sel}
var PI={};function pisoB(){if(PI.c)return PI.c;var c=PI.c=lienzo(76,60),g=c.getContext("2d"),i,j;g.fillStyle="#1d1640";g.fillRect(0,0,76,60);g.fillStyle="#2a2058";for(i=0;i<9;i++)g.fillRect(i*9+(i%2),4+(i*13)%22,2,2);for(j=0;j<3;j++)for(i=-1;i<9;i++){g.fillStyle=(i+j)&1?"#c23a94":"#5a2a9c";g.fillRect(i*10+j*3,44+j*5,10,5)}g.fillStyle=INK;g.fillRect(0,43,76,1);return c}
function pintaCel(q,now){var g=q.g,id=q.id||mio(),sk=aspecto(id),z=tira(q.b?"b":"e",id,q.k,sk),f;if(q.id0!==z.k){q.id0=z.k;q.u=-1;encarga(z,[q.b?0:AC[q.k].k||4])}
 if(q.b){f=fl((now/1000+q.o)/BA[q.k].cyc*z.n)%z.n;if(z.h<z.n)f=0;if(!z.f[f]||q.u===f)return;q.u=f;g.drawImage(pisoB(),0,0);g.drawImage(z.f[f],8,-2);return}
 var K2=AC[q.k].k||4;if(z.h<z.n||rm())f=K2;else{var T0=dura(q.k)+900;f=enT(q.k,mn(dura(q.k)-1,(now+q.o*1000)%T0))}if(!z.f[f]||q.u===f)return;q.u=f;g.drawImage(marco(q.k,H[id].ac,72,0),8,8,56,56,0,0,56,56);g.drawImage(z.f[f],4,8,56,56,0,0,56,56)}
/* primero la cara clave de cada uno; ya con eso, el resto de los cuadros */
function rellena(b){var id=mio(),sk=aspecto(id),K3=[];if(b)ORD.forEach(function(d){K3.push([tira("b",id,d,sk),0])});else EMO.LIST.forEach(function(q){K3.push([tira("e",id,q[0],sk),AC[q[0]].k||4])});TR=K3.concat(TR);if(b)ORD.forEach(function(d){encarga(tira("b",id,d,sk),todos({n:BA[d].n}))});else EMO.LIST.forEach(function(q){encarga(tira("e",id,q[0],sk),todos({n:AC[q[0]].n}))})}
function rejilla(b,alElegir){var r=E1("div",b?"emoR-b":"emoR-e"),L=b?ORD:EMO.LIST.map(function(q){return q[0]});L.forEach(function(k,i){var c=E1("button","emoR-c");c.type="button";c.setAttribute("tabindex","-1");c.setAttribute("aria-label",b?BA[k].t:EMO.LIST[i][1]);c.title=(b?BA[k].t:EMO.LIST[i][1])+(i<10?" · "+(b?"Mayús + ":"tecla ")+(i===9?0:i+1):"");var cv=lienzo(b?76:56,b?60:56);c.appendChild(cv);if(b)c.appendChild(E1("span",null,BA[k].t));var q={c:cv,g:cv.getContext("2d"),k:k,b:b,o:i*.37,u:-1};CEL.push(q);c.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();c.classList.add("ya");setTimeout(function(){c.classList.remove("ya")},160);alElegir(k,b)});c.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if(e.detail===0)alElegir(k,b)});c.addEventListener("contextmenu",function(e){e.preventDefault()});r.appendChild(c);try{pintaCel(q,performance.now())}catch(e){fallo(e)}});rellena(b);arranca();return r}
function pestanas(alCambiar){var t=E1("div","emoR-t");["Emotes","Bailes"].forEach(function(n,i){var b=E1("button",i===TAB?"on":"",n);b.type="button";b.setAttribute("tabindex","-1");b.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();if(TAB===i)return;TAB=i;try{SFX.play("mover")}catch(x){}[].forEach.call(t.children,function(q,j){q.classList.toggle("on",j===i)});alCambiar()});t.appendChild(b)});return t}
function cierra(){if(PA){PA.remove();PA=null}}
E2.cierra=cierra;
function abre(tab){var HU=document.getElementById("hud"),R=jugando();if(!HU||!R)return;if(tab!=null&&PA&&TAB!==tab){TAB=tab;cierra()}else if(PA){cierra();return}if(tab!=null)TAB=tab;PA=E1("div","emoR emoR-p");UP=performance.now();var cu=null;
 function arma(){if(cu)cu.remove();cu=rejilla(TAB,function(k,b){if(b)E2.baila(k);else EMO.send(k);cierra()});PA.insertBefore(cu,PA.children[1]||null);UP=performance.now()}PA.appendChild(pestanas(arma));arma();
 if(R.coop&&NET.ping){var x=E1("div","emoR-x"),p=E1("button",null,"📍 ¡Aquí!");p.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();NET.ping();cierra()});x.appendChild(p);if(NET.voice&&NET.voice.active){var m=E1("button"),lb=function(){m.textContent=NET.voice.muted?"🔇 Prender mic":"🎙 Silenciar"};lb();m.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();NET.voice.mute(!NET.voice.muted);lb();UP=performance.now()});x.appendChild(m)}PA.appendChild(x)}
 PA.addEventListener("pointerdown",function(e){e.stopPropagation();UP=performance.now()});HU.appendChild(PA)}
E2.abre=abre;
function boton(){var HU=document.getElementById("hud");if(!HU||!N.R)return;var v0=HU.querySelector(".emo");if(v0)v0.remove();if(HU.querySelector(".emoR-a"))return;var b=E1("button","emoR emoR-a"),c=lienzo(24,22),g=c.getContext("2d");b.type="button";b.setAttribute("tabindex","-1");b.setAttribute("aria-label","Emotes y bailes");
 ["...kkkkkkkkkkkkkkkkkk...","..kwwwwwwwwwwwwwwwwwwk..",".kwwwwwwwwwwwwwwwwwwwwk.",".kwwwwwwwwwwwwwwwwwwwwk.",".kwwwwkkwwwwwwwwkkwwwwk.",".kwwwkkkkwwwwwwkkkkwwwk.",".kwwwkwwkwwwwwwkwwkwwwk.",".kwwwwwwwwwwwwwwwwwwwwk.",".kwwrrwwkkkkkkkkwwrrwwk.",".kwwwwwwkttttttkwwwwwwk.",".kwwwwwwwkmppmkwwwwwwwk.",".kwwwwwwwwkkkkwwwwwwwwk.",".kwwwwwwwwwwwwwwwwwwwwk.","..kwwwwwwwwwwwwwwwwwwk..","...kkkkwwwwkkkkkkkkkk...","......kwwwk.............","......kwwk..............","......kwk...............","......kk................"].forEach(function(r,j){for(var i=0;i<r.length;i++){var q={k:INK,w:j>11?"#cfc6f4":"#f6f2ff",r:"#ff7ab8",t:"#ffffff",m:"#5a1030",p:"#ff5a7a"}[r.charAt(i)];if(q){g.fillStyle=q;g.fillRect(i,j+1,1,1)}}});
 b.appendChild(c);b.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();abre()});b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation()});b.addEventListener("contextmenu",function(e){e.preventDefault()});HU.appendChild(b)}
if(U&&U.SCR&&U.SCR.game){var oG=U.SCR.game;U.SCR.game=function(){cierra();YO=null;BL=null;PE=null;var r=oG.apply(this,arguments);try{boton();CA0=performance.now();var L=N.LORE;if(L&&L.habla&&!L.habla.e2){var oh=L.habla;L.habla=function(){if(YO&&YO.R===N.R&&performance.now()-YO.t0<dura(YO.em))return;return oh.apply(this,arguments)};L.habla.e2=1}}catch(e){fallo(e)}return r}}
var CA0=0;
/* teclas: 1–9 y 0 emotes, Mayús + número (o número con la pestaña de bailes abierta) bailes, T abre emotes, B abre bailes */
var oK=N.onKey;N.onKey=function(k,e){var R=jugando();if(R&&!(e&&(e.ctrlKey||e.metaKey||e.altKey))&&!document.querySelector("#ov .lotx,#ov .antx,#ov .tgx")){var c=e&&e.code||"",m=/^(?:Digit|Numpad)(\d)$/.exec(c),n=m?+m[1]:k>="0"&&k<="9"&&k.length===1?+k:-1;
  if(n>=0){if(e&&e.repeat)return;n=n===0?9:n-1;if(e&&e.shiftKey&&/^Digit/.test(c)||PA&&TAB===1){if(ORD[n])E2.baila(ORD[n]);cierra()}else if(EMO.LIST[n]){EMO.send(EMO.LIST[n][0]);cierra()}return}
  if(k==="t"||k==="b"){if(!(e&&e.repeat))abre(k==="b"?1:0);return}if(k==="escape"&&PA){cierra();return}}
 return oK?oK.apply(this,arguments):undefined};

/* ================= SALA ================= */
var CS2={},SAL=[];
function porTitulo(s){for(var i=0;i<ORD.length;i++)if(s===BA[ORD[i]].t)return ORD[i];return null}
if(U&&U.SCR&&U.SCR.amigos){var oA=U.SCR.amigos;U.SCR.amigos=function(u){var r=oA.apply(this,arguments);try{sala(u)}catch(e){fallo(e)}return r}}
function sala(u){var w=u.querySelector(".lobby"),X=NET.X2;if(!w||!NET.rj||!X)return;var ro=w.querySelector(".emrow");if(ro){var bx=E1("div","emoR emoR-s"),cu=null,arma=function(){if(cu)cu.remove();cu=rejilla(TAB,function(k,b){var now=performance.now();if(now-UE<1100)return;UE=now;X.ch=[b?"💃 "+BA[k].t:"~"+k,++X.chN];CS2[NET.me+"|"+X.chN]=1;if(b)ritmo(k,1);else voz(N.S.sel,k,1);NET.push({st:"lobby",go:null});if(N.debug)N.debug.lobby()});bx.appendChild(cu)};bx.appendChild(pestanas(arma));arma();ro.parentNode.replaceChild(bx,ro)}
 var L=NET.list();L.sort(function(a,b){return(b.host-a.host)||((+a.pr.jt||9e15)-(+b.pr.jt||9e15))});var T=w.querySelectorAll(".plist .pc:not(.empty)");SAL=[];
 L.forEach(function(p,i){var ch=p.pr&&p.pr.ch,c=T[i];if(!c||!ch||!ch[0])return;var s=String(ch[0]),k=(p.id||p.n)+"|"+ch[1],t0=X.seen&&X.seen[k],ed=t0?Date.now()-t0:0,em=esEmo([s]),d=s.indexOf("💃 ")===0?porTitulo(s.slice(3)):null,h=H[p.h]?p.h:"nova",sk=(p.pr.sk|0);if(!em&&!d)return;
  if(!p.me&&!CS2[k]&&ed<900){CS2[k]=1;if(em)voz(h,em,.6,p.n);else ritmo(d,.55,p.n)}
  if(em){var b=c.querySelector(".bub");if(b)b.remove();if(ed>dura(em))return;var g=E1("div","emoR emoR-g"),cv=lienzo(80,86);g.appendChild(cv);c.appendChild(g);encarga(tira("e",h,em,sk),todos({n:AC[em].n}),1);SAL.push({c:cv,g:cv.getContext("2d"),e:{id:h,em:em,sk:sk},t0:performance.now()-ed,n:g})}
  else{if(ed>6700)return;var hc=c.querySelector("canvas.hc");if(!hc)return;var v2=lienzo(60,60);v2.className="emoR-d";hc.style.display="none";c.insertBefore(v2,hc);encarga(tira("b",h,d,sk),todos({n:BA[d].n}),1);SAL.push({c:v2,g:v2.getContext("2d"),b:d,id:h,sk:sk,t0:performance.now()-ed,hc:hc,n:v2})}})
 arranca()}
function pintaSala(now){for(var i=SAL.length-1;i>=0;i--){var q=SAL[i],ms=now-q.t0;if(!q.n.isConnected){SAL.splice(i,1);continue}q.g.clearRect(0,0,q.c.width,q.c.height);if(q.b){if(ms>6720){q.hc.style.display="";q.n.remove();SAL.splice(i,1);continue}var B=BA[q.b],z=tira("b",q.id,q.b,q.sk);q.g.drawImage(listo(z,fl(now/1000%2.24%B.cyc/B.cyc*B.n)%B.n),0,0)}else if(!globo(q.g,40,79,q.e,ms,0)){q.n.remove();SAL.splice(i,1)}}}

/* ================= VUELTA =================
   Un solo reloj para hornear y para las vistas previas; se duerme cuando no hay nada que hacer. */
function arranca(){if(!RAF)RAF=requestAnimationFrame(vuelta)}
function vuelta(now){RAF=0;try{now=performance.now();var i,ju=N.scr==="game",le=N.GFX&&N.GFX.q<2;
  if(TR.length&&!(le&&ju&&(TP&1)))hornada(ju?4:9);TP++;
  for(i=CEL.length-1;i>=0;i--)if(!CEL[i].c.isConnected&&now-(CEL[i].nc||(CEL[i].nc=now))>400)CEL.splice(i,1);
  if(PA&&(!jugando()||now-UP>5200))cierra();if(CEL.length&&TP%3===0)for(i=0;i<CEL.length;i++)if(CEL[i].c.isConnected)pintaCel(CEL[i],now);if(SAL.length)pintaSala(now)}catch(e){fallo(e)}
 if(TR.length||CEL.length||SAL.length||PA)arranca()}
/* a los pocos segundos de empezar deja lista la cara clave de cada emote, un cuadro cada tantito */
setInterval(function(){var R=N.R;if(!R||N.scr!=="game"||!R.P||TR.length||document.hidden||!CA0||performance.now()-CA0<5000)return;var id=R.P.id,sk=aspecto(id),i,L=EMO.LIST;if(!MB[id]&&STE[id]===undefined){piezas(id);return}for(i=0;i<L.length;i++){var z=tira("e",id,L[i][0],sk),k=AC[L[i][0]].k||4;if(!z.f[k]){encarga(z,[k]);return}}CA0=0},260);

/* ---------- estilos: todo cuelga de .emoR ---------- */
var st=document.createElement("style");st.id="emoR-css";st.textContent=
"#hud .emoR-a{pointer-events:auto;position:absolute;bottom:max(100px,calc(env(safe-area-inset-bottom) + 100px));right:max(28px,env(safe-area-inset-right));width:52px;height:52px;padding:0;border:0;background:#1b1230cc;box-shadow:inset 0 0 0 2px #3a2f70,0 0 0 2px #07050e;display:grid;place-items:center;touch-action:none;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#hud .emoR-a:active{background:#3a2a78}#hud .emoR-a canvas{width:36px;height:33px;image-rendering:pixelated;display:block}"+
"#hud .emoR-p{pointer-events:auto;position:absolute;right:calc(max(20px,env(safe-area-inset-right)) + 80px);bottom:max(12px,env(safe-area-inset-bottom));background:#140e30f2;box-shadow:inset 0 0 0 2px #3a2f70,0 0 0 3px #07050e,0 6px 0 3px #07050e88;padding:7px;touch-action:none;-webkit-user-select:none;user-select:none;z-index:6}body:has(#hud .bossbar:not([hidden])) #hud .emoR-p{bottom:calc(max(18px,env(safe-area-inset-bottom)) + 42px)}"+
".emoR .emoR-t{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:0 0 6px}.emoR .emoR-t button{font:600 15px var(--px);height:32px;padding:0;border:0;background:#241a50;color:#b9b0e6;box-shadow:inset 0 -3px 0 #07050e66;cursor:pointer;touch-action:none}.emoR .emoR-t button.on{background:#4a2f9a;color:#fff;box-shadow:inset 0 -3px 0 #2cf5ff}"+
".emoR .emoR-e{display:grid;grid-template-columns:repeat(4,56px);gap:4px;justify-content:center}.emoR .emoR-b{display:grid;grid-template-columns:repeat(3,76px);gap:4px;justify-content:center}.emoR .emoR-c{padding:0;border:0;margin:0;background:#241a50;display:block;line-height:0;cursor:pointer;touch-action:none;box-shadow:0 0 0 1px #07050e;min-width:0}.emoR .emoR-c canvas{display:block;image-rendering:pixelated;width:100%;height:auto}.emoR .emoR-c span{display:block;font:600 11px/15px var(--px);color:#e8e2ff;text-align:center;white-space:nowrap;overflow:hidden}.emoR .emoR-c:hover,.emoR .emoR-c:focus-visible{box-shadow:0 0 0 2px #2cf5ff;outline:0}.emoR .emoR-c.ya{box-shadow:0 0 0 3px #fff}"+
".emoR .emoR-x{display:flex;gap:4px;margin-top:6px}.emoR .emoR-x button{flex:1;height:36px;border:0;background:#2a2058;color:#fff;font:600 14px var(--px);box-shadow:inset 0 0 0 2px #3a2f70;cursor:pointer;touch-action:none}"+
".lobby .emoR-s{margin:0 auto 12px;padding:7px;background:#140e30;box-shadow:inset 0 0 0 2px #3a2f70,0 0 0 2px #07050e;width:max-content;max-width:100%;box-sizing:border-box}.lobby .emoR-g{position:absolute;right:6px;bottom:20px;width:80px;height:86px;z-index:6;pointer-events:none}.lob2 .pc .emoR-g canvas{display:block;width:80px;height:86px;image-rendering:pixelated}.lob2 .pc canvas.emoR-d{width:60px;height:60px;margin:-14px -10px -6px;image-rendering:pixelated;flex:none}"+
"@media(max-width:359px){.emoR .emoR-e{grid-template-columns:repeat(4,46px)}.emoR .emoR-b{grid-template-columns:repeat(3,62px)}}@media(min-width:700px){.lobby .emoR-s .emoR-e{grid-template-columns:repeat(6,56px)}.lobby .emoR-s .emoR-b{grid-template-columns:repeat(6,76px)}}";
document.head.appendChild(st);
})(typeof N!=="undefined"?N:null);
