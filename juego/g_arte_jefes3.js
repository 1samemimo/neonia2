/* NEONIA 2 · Arte de jefes de stage (1 de 2): Rey Bache, Piñatota, Antenón, Gusano Tren, Virus Rey, Rueda Loca, Catrina Neón y Enmascarado Bug.
   Dibujo nativo con PX (sin escalar ni rotar imágenes). Cada jefe tiene 3 fases que cambian la silueta y seis estados:
   reposo (respira y parpadea), avanzar, anticipación, golpe sostenido, cansado y transición de fase.
   Solo mira e.bid, e.ph, e.st, e.tired, e.dash, e.trans, la posición y el reloj: en multijugador cada celular lo calcula solo.
   No toca daño, ataques ni e.r. Todos los cuadros quedan en caché y se preparan de a poquito. */
(function(N){"use strict";
var BO=N.BOSS;if(!BO||!BO.D||typeof PX==="undefined"||typeof EN==="undefined")return;
var TAU=Math.PI*2,PI=Math.PI,K="#1b1230",sph=PX.sph,cyl=PX.cyl,flat=PX.flat,sin=Math.sin,cos=Math.cos,rd=Math.round,ab=Math.abs,mx=Math.max,mn=Math.min,pw=Math.pow;
var M={},C={};N.JEFES3=M;
function cl(v,a,b){return v<a?a:v>b?b:v}
function tn(v){PX.lv(v>.55?3+(v-.55)/.4:v>.1?2+(v-.1)/.45:v>-.28?1+(v+.28)/.38:mx(0,1+(v+.28)/.5));return v>.9?4:v>.55?3:v>.1?2:v>-.28?1:0}
function hz(a,b){var v=sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v)}
/* ---------- pinceles con volumen ---------- */
function E(s,x,y,rx,ry,m,b,op){return s.ell(x,y,rx,ry,m,sph(x,y,rx,ry,b||0),op)}
function F(s,x,y,rx,ry,m,t,op){op=op||{};if(op.nol==null)op.nol=1;return s.ell(x,y,rx,ry,m,flat(t),op)}
function RC(s,x,y,w,h,m,b,op){return s.rect(x,y,w,h,m,cyl(x+w/2,w/2,y,y+h,b||0),op)}
function bb(p){var a=1e9,c=-1e9,d=1e9,e=-1e9;for(var i=0;i<p.length;i+=2){a=mn(a,p[i]);c=mx(c,p[i]);d=mn(d,p[i+1]);e=mx(e,p[i+1])}return[a,d,c,e]}
function PL(s,p,m,b,op){var q=bb(p);return s.poly(p,m,sph((q[0]+q[2])/2,(q[1]+q[3])/2,(q[2]-q[0])/2*1.1,(q[3]-q[1])/2*1.1,b||0),op)}
function PG(s,p,m,t,op){return s.poly(p,m,typeof t==="function"?t:flat(t),op)}
/* degradado por planos: tono t0 en (x0,y0) hasta t1 en (x1,y1) */
function gr(x0,y0,x1,y1,t0,t1){var dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1;return function(x,y){return cl(rd(t0+(t1-t0)*cl(((x-x0)*dx+(y-y0)*dy)/l,0,1)),0,4)}}
function T(s,x1,y1,x2,y2,r1,r2,m,b,op){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6,R=mx(r1,r2),q=sph(0,0,1,1,b||0),nx=0,ny=0,nr=1;
 return s.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;t=t<0?0:t>1?1:t;nx=x-x1-dx*t;ny=y-y1-dy*t;nr=r1+(r2-r1)*t;return nx*nx+ny*ny<=nr*nr},[mn(x1,x2)-R-1,mn(y1,y2)-R-1,mx(x1,x2)+R+1,mx(y1,y2)+R+1],m,function(){return q(nx/nr,ny/nr)},op)}
function TB(s,p,m,b,op){for(var i=0;i+5<p.length;i+=3)T(s,p[i],p[i+1],p[i+3],p[i+4],p[i+2],p[i+5],m,b,op);return s}
function LN(s,x1,y1,x2,y2,r,c,op){op=op||{};op.fx=1;if(op.nol==null)op.nol=1;return s.cap(x1,y1,x2,y2,r,c,null,op)}
/* línea quebrada; o=1 solo sobre lo dibujado */
function LL(s,p,r,c,o,m){for(var i=0;i+3<p.length;i+=2)LN(s,p[i],p[i+1],p[i+2],p[i+3],r,c,m?{on:1,onm:m}:o?{on:1}:null);return s}
function FX(s,x,y,w,h,c,op){op=op||{};op.fx=1;op.nol=1;return s.rect(x,y,w,h,c,null,op)}
function rot(cx,cy,a){var c=cos(a),n=sin(a);return function(x,y){return[cx+x*c-y*n,cy+x*n+y*c]}}
function pts(r,l){var o=[];for(var i=0;i<l.length;i+=2){var q=r(l[i],l[i+1]);o.push(q[0],q[1])}return o}
function off(l,x,y){var o=l.slice();for(var i=0;i<o.length;i+=2){o[i]+=x;o[i+1]+=y}return o}
function R5(c){return PX.ramp(c)}
/* curva suave por tres puntos → tubo cónico */
function CV(s,x0,y0,x1,y1,x2,y2,r0,r1,m,b,op,n){n=n||8;var q=[];for(var i=0;i<=n;i++){var t=i/n,u=1-t;q.push(u*u*x0+2*u*t*x1+t*t*x2,u*u*y0+2*u*t*y1+t*t*y2,r0+(r1-r0)*t)}TB(s,q,m,b,op);return q}
/* ojo que brilla */
function OJ(s,x,y,r,c,p,d){var e=p.eye;x=rd(x);y=rd(y);
 if(e==="c"){FX(s,x-r,y,r*2,1,R5(c)[0]);return}
 s.ell(x,y,r,e==="t"?r*.62:r,c,flat(e==="t"?1:3),{nol:1});
 if(e==="t"){FX(s,x-r,y-r,r*2,r*.9,K,{on:1});FX(s,x-r*.4,y,r*.8,1,R5(c)[3]);return}
 s.rect(x-1+(p.lk||0),y-(r>2.8?1.5:1),2,r>2.8?3:2,"#fffbe8",null,{fx:1,nol:1});
 if(e==="m"){var q=d||1;s.poly([x-r-1,y-r-1.5,x+r+1,y-r-1.5,x+r+1,q>0?y-r*.1:y-r*1.05,x-r-1,q>0?y-r*1.05:y-r*.1],K,null,{fx:1,nol:1,on:1})}}
/* flor de cempasúchil: holanes en aros, centro claro */
function CE(s,x,y,r,m,b){var a0=x*.7+y;return s.fill(function(X,Y){var dx=X-x,dy=Y-y,d=Math.sqrt(dx*dx+dy*dy),a=Math.atan2(dy,dx);return d<=r*(.86+.16*cos(a*7+a0))},[x-r-2,y-r-2,x+r+2,y+r+2],m||"ce",function(X,Y){var dx=X-x,dy=Y-y,d=Math.sqrt(dx*dx+dy*dy)/r,a=Math.atan2(dy,dx),z=cos(a*(d>.62?7:5)+a0+(d>.62?0:1.4));return cl((d<.3?4:d<.62?(z>-.2?3:2):(z>.1?2:1))+(-dx*.5-dy*.7)/r*.9+(b||0),0,4)|0})}
/* pluma arqueada con barbas */
function PM(s,x0,y0,x1,y1,x2,y2,w,m,c,b){var n=12,i,P=[];for(i=0;i<=n;i++){var t=i/n,u=1-t;P.push([u*u*x0+2*u*t*x1+t*t*x2,u*u*y0+2*u*t*y1+t*t*y2,w*(.28+1.1*pw(sin(PI*(.12+t*.8)),.8))*(i%2?1:.86)])}
 for(i=0;i<n;i++)T(s,P[i][0],P[i][1],P[i+1][0],P[i+1][1],P[i][2],P[i+1][2],m,b||0);
 for(i=2;i<n;i+=3){var a=Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0]);LN(s,P[i][0],P[i][1],P[i][0]+cos(a+2.3)*P[i][2],P[i][1]+sin(a+2.3)*P[i][2],.35,R5(s.hex(m))[1],{on:1,onm:[m]})}
 for(i=0;i<n;i++)LN(s,P[i][0],P[i][1],P[i+1][0],P[i+1][1],.45,c,{on:1});return P}
/* llama: gota con dos tonos */
function FL(s,x,y,h,w,k,c1,c2){k=k||0;s.poly([x-w,y,x-w*.9,y-h*.35,x-w*.2+k,y-h*.62,x+k*1.6,y-h,x+w*.7+k*.4,y-h*.5,x+w,y-h*.15,x+w*.6,y+w*.4,x-w*.6,y+w*.4],c1||"#ff7a1f",gr(x,y,x,y-h,3,1),{nocast:1});s.poly([x-w*.5,y,x-w*.2+k*.5,y-h*.4,x+k*.8,y-h*.62,x+w*.45,y-h*.25,x+w*.4,y+w*.2,x-w*.3,y+w*.2],c2||"#ffe08a",flat(4),{nol:1,nocast:1})}
/* vela con cera, flama y resplandor */
function VE(s,x,y,h,w,k,f){RC(s,x-w,y-h,w*2,h,"cr",.2);F(s,x,y-h,w,1.2,"cr",4);s.rect(x-w-.6,y-h,1.6,h*.35,"cr",flat(3));s.rect(x+w-1,y-h,1.4,h*.5,"cr",flat(1));FX(s,x-.5,y-h-2,1,2,K);if(f!==0)FL(s,x,y-h-2,f||7,2.2,k)}
/* flecos de papel en tira horizontal */
function FC(s,x0,x1,y,h,m,ph,op,w){w=w||4;op=op||{};return s.fill(function(X,Y){if(X<x0||X>=x1||Y<y)return false;var z=(((X+(ph||0))%w)+w)%w;return Y<y+h-ab(z-w/2)*(4/w)*.9},[x0-1,y-1,x1+1,y+h+2],m,function(X,Y){var z=(((X+(ph||0))%w)+w)%w,v=(Y-y)/h,u=(X-(x0+x1)/2)/((x1-x0)/2);return tn(.42-u*.35-v*.35+(z<1?-.3:z<2.2?.22:0)+(v<.22?.3:0))},op)}
/* tornillo/remache */
function RV(s,x,y){FX(s,x,y,2,2,"#2a2140",{on:1});FX(s,x,y,1,1,"#f0ecff",{on:1})}
/* rayas de peligro sobre lo dibujado */
function RY(s,x,y,w,h,ph,m,o){s.fill(function(X,Y){return X>=x&&X<x+w&&Y>=y&&Y<y+h&&(((X+Y+(ph||0))%8)+8)%8<4},[x,y,x+w,y+h],o||"ng",function(X,Y){return Y<y+h*.35?2:1},{on:1,onm:m,nocast:1})}
/* rayo quebrado */
function ZP(s,x1,y1,x2,y2,k,c,r){var px=x1,py=y1,n=5,L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L;for(var i=1;i<=n;i++){var u=i/n,j=i<n?(hz(i,k)-.5)*L*.3:0,qx=x1+(x2-x1)*u+nx*j,qy=y1+(y2-y1)*u+ny*j;LN(s,px,py,qx,qy,(r||.8)+.5,c||"#2cf5ff");px=qx;py=qy}px=x1;py=y1;for(i=1;i<=n;i++){u=i/n;j=i<n?(hz(i,k)-.5)*L*.3:0;qx=x1+(x2-x1)*u+nx*j;qy=y1+(y2-y1)*u+ny*j;LN(s,px,py,qx,qy,.4,"#ffffff");px=qx;py=qy}}
/* elipse girada, con luz propia */
function ER(s,x,y,rx,ry,an,m,b,op){var c=cos(an),n=sin(an),R=mx(rx,ry),q=sph(0,0,1,1,b||0);return s.fill(function(X,Y){var dx=X-x,dy=Y-y,u=(dx*c+dy*n)/rx,v=(-dx*n+dy*c)/ry;return u*u+v*v<=1},[x-R-1,y-R-1,x+R+1,y+R+1],m,function(X,Y){var dx=X-x,dy=Y-y,u=(dx*c+dy*n)/rx,v=(-dx*n+dy*c)/ry;return q(u*c-v*n,u*n+v*c)},op)}
/* humo: listón que ondula y se adelgaza arriba */
function HU(s,x0,y0,h,am,w,a,m,dr){s.fill(function(X,Y){var k=(y0-Y)/h;if(k<0||k>1)return false;return ab(X-x0-(dr||0)*k-sin(a+k*6.5)*am*(.3+k))<w*(.45+sin(k*PI)*.7)*(1-k*.45)},[x0-am*2-w-ab(dr||0),y0-h-1,x0+am*2+w+ab(dr||0),y0+1],m,function(X,Y){var k=(y0-Y)/h;return X<x0+(dr||0)*k+sin(a+k*6.5)*am*(.3+k)?4:2},{nol:1,nocast:1})}
/* ---------- poses ---------- */
var NF={idle:8,run:6,tele:4,hit:3,tired:4,trans:4};
function pose(st,f,ph){var n=st==="idle"?6:NF[st],g=st==="idle"?f%6:f,a=g/n*TAU,p={st:st,f:g,ph:ph||1,a:a,s:sin(a),c:cos(a),x:0,y:0,eye:"n",sh:0,lk:0,wi:0,at:0,td:0,tr:0,go:0};
 if(st==="idle"){p.y=rd(1-cos(a));p.eye=f>=6?"c":"n"}
 else if(st==="run"){p.y=-rd(ab(sin(a))*2);p.x=1;p.lk=1;p.go=1}
 else if(st==="tele"){p.wi=[.45,1,1,1][f];p.sh=f>1?(f===2?-1:1):0;p.x=-rd(3*p.wi)+p.sh;p.y=rd(2*p.wi);p.eye="m"}
 else if(st==="hit"){p.at=[1,.85,.6][f];p.x=[5,4,3][f];p.y=[1,0,0][f];p.eye="m";p.lk=1}
 else if(st==="tired"){p.td=1;p.y=4+rd(1-cos(a));p.eye="t"}
 else if(st==="trans"){p.tr=1;p.at=.7;p.y=-rd(f%2);p.sh=f%2?1:-1;p.x=p.sh;p.eye="m"}
 return p}
var PD=null;
function mk(id,st,f,ph,poco){var k=id+"|"+st+f+"|"+ph;if(C[k])return C[k];var m=M[id],s,p,q;if(PD&&PD.k===k){s=PD.s;p=PD.p;PD=null}else{s=new PX.S(m.w,m.h,{});p=PX.tween(pose,st,f,ph,st==="idle"?6:NF[st],{fin:st==="hit"?"idle":0});s.tx=N.TEXJ&&N.TEXJ[id];s.gk=id+ph;s.sub=st==="idle"||st==="run"||st==="tired"?sin(p.a||0)*.34:0;for(q in m.pal)s.pal[q]=m.pal[q];if(m["pal"+ph])for(q in m["pal"+ph])s.pal[q]=m["pal"+ph][q];
 s.ox=m.ox||0;s.oy=m.oy||0;m.draw(s,p);if(!s.tx)tres(s,m);if(poco){PD={k:k,s:s,p:p};return null}}var cv=s.render({rim:m.rim[ph-1],vivo:1});if(m.al)alfa(s,cv,m.al,p);if(m.post)cv=m.post(cv,p,s)||cv;if(!s.tx)pocos(cv);else cv._rel=1;cv._j3=k;return C[k]=cv}
/* acabado Nova: tres tonos planos por material (sombra, base y brillo); el 0 queda para huecos */
var T3=[0,1,2,2,4];function tres(s,m){var t=s.t,q=m.ton||T3;for(var i=0;i<t.length;i++)if(s.m[i])t[i]=q[t[i]]}
/* paleta corta: los colores casi iguales se juntan en el que más se usa */
function pocos(cv){var g=cv.getContext("2d"),im=g.getImageData(0,0,cv.width,cv.height),d=im.data,H=new Map(),i,k;for(i=0;i<d.length;i+=4)if(d[i+3]){k=d[i]<<16|d[i+1]<<8|d[i+2];H.set(k,(H.get(k)||0)+1)}
 var L=Array.from(H.keys()).sort(function(a,b){return H.get(b)-H.get(a)}),Q=[],Z=new Map();L.forEach(function(c){var r=c>>16,v=c>>8&255,b=c&255,lm=(r+v+b)/3,lim=lm<60?300:560,bj=-1,bd=1e9;for(var j=0;j<Q.length;j++){var o=Q[j],x=r-(o>>16),y=v-(o>>8&255),z=b-(o&255),q=x*x*.9+y*y*1.4+z*z*.7;if(q<bd){bd=q;bj=j}}if(bd<lim)Z.set(c,Q[bj]);else Q.push(c)});
 for(i=0;i<d.length;i+=4)if(d[i+3]){k=Z.get(d[i]<<16|d[i+1]<<8|d[i+2]);if(k!==undefined){d[i]=k>>16;d[i+1]=k>>8&255;d[i+2]=k&255}}g.putImageData(im,0,0)}
function alfa(s,cv,fn,p){var g=cv.getContext("2d"),im=g.getImageData(0,0,s.w,s.h),d=im.data,i,q;for(var y=0;y<s.h;y++)for(var x=0;x<s.w;x++){i=y*s.w+x;if(!s.m[i])continue;q=fn(s.m[i],x-s.ox,y-s.oy,p);if(q!=null&&q<1)d[i*4+3]=rd(255*q)}g.putImageData(im,0,0)}
/* ======================= LA CATRINA NEÓN =======================
   1 dama de gala con abanico · 2 altar vivo: corona de velas y dos abanicos · 3 alas de monarca y vestido de humo */
function abanico(s,x,y,a0,a1,r,m1,m2,ne,tk){var n=mx(3,rd((a1-a0)/.2)),am=(a1-a0);if(am<.25){T(s,x,y,x+cos(a0)*r,y+sin(a0)*r,1.6,2.6,m1,.1);LN(s,x,y,x+cos(a0)*r,y+sin(a0)*r,.4,ne,{on:1});return}
 function A(X,Y){var a=Math.atan2(Y-y,X-x);while(a<a0-.5)a+=TAU;while(a>a0-.5+TAU)a-=TAU;return a}
 s.fill(function(X,Y){var d=Math.hypot(X-x,Y-y),a=A(X,Y);if(a<a0||a>a1)return false;var z=(a-a0)/am*n;return d<r+1.8*ab(sin(z*PI))&&d>r*.42},[x-r-3,y-r-3,x+r+3,y+r+3],m1,function(X,Y){var d=Math.hypot(X-x,Y-y)/r,z=(A(X,Y)-a0)/am*n,q=z-Math.floor(z);return cl((q<.5?3:1)+(d>.86?1:0)-(d<.55?1:0),0,4)},{ink:"ab"});
 s.fill(function(X,Y){var d=Math.hypot(X-x,Y-y)/r,a=A(X,Y);if(a<a0||a>a1)return false;var z=(a-a0)/am*n,q=ab(z-Math.floor(z)-.5);return d>.6&&d<.6+.2*(1-q*2)+.02},[x-r,y-r,x+r,y+r],m2,function(X,Y){var z=(A(X,Y)-a0)/am*n;return z-Math.floor(z)<.5?3:2},{on:1,nocast:1});
 for(var i=0;i<=n;i++){var a=a0+am*i/n;LN(s,x,y,x+cos(a)*r*.94,y+sin(a)*r*.94,.5,i%2?"#ffe9c0":"#c89a6a")}
 for(i=0;i<n*4;i++){a=a0+am*(i+.5)/(n*4);var rr=r+1.8*ab(sin((i+.5)/4*PI))-.4;s.dot(x+cos(a)*rr,y+sin(a)*rr,ne)}
 E(s,x,y,2,2,"oo",.3)}
/* falda acampanada: pliegues que siguen la caída, orilla en ondas */
function campana(s,o,m,b,op,test){var cx=o.cx,H=o.y1-o.y0;function hw(v){return o.w0+(o.w1-o.w0)*pw(cl(v,0,1),o.e||.62)}
 return s.fill(function(X,Y){var v=(Y-o.y0)/H;if(v<0||v>1.2)return false;var sw=(o.sw||0)*v*v,dx=X-cx-sw,L=hw(v)+(o.tr||0)*pw(cl(v,0,1),3),R=hw(v),u=dx<0?dx/L:dx/R;if(u<-1||u>1)return false;var ed=o.y1-(o.cu||6)*u*u+1.6*ab(sin(u*(o.on||9)*PI/2));return Y<ed&&(!test||test(u,v,X,Y))},[cx-o.w1-(o.tr||0)-6,o.y0-1,cx+o.w1+6,o.y1+4],m,function(X,Y){var v=(Y-o.y0)/H,sw=(o.sw||0)*v*v,dx=X-cx-sw,u=dx/(hw(v)+(dx<0?(o.tr||0)*pw(cl(v,0,1),3):0)),f=cos(u*(o.n||5)*PI+(o.ph||0)+v*.8);return tn(.36-u*.42+f*(.2+.32*v)-v*.12+(b||0))},op)}
function orilla(s,o,m,ne,n){function hw(v){return o.w0+(o.w1-o.w0)*pw(cl(v,0,1),o.e||.62)}for(var i=-n;i<=n;i++){var u=i/n*.97,y=o.y1-(o.cu||6)*u*u,v=(y-o.y0)/(o.y1-o.y0),x=o.cx+(o.sw||0)*v*v+u*(hw(v)+(u<0?(o.tr||0)*pw(cl(v,0,1),3):0));s.ell(x,y,2.5,2.4,m,flat(u<.3?3:2),{nocast:1});s.dot(x,y+.4,m,0,1);if(ne){s.dot(x-1,y-3,ne);s.dot(x+.6,y-3,ne)}}}
/* ala de monarca */
function monarca(s,bx,by,d,k,L,mo,b){function P2(l){var o=[];for(var i=0;i<l.length;i+=2)o.push(bx+d*l[i]*k*L,by+l[i+1]*L*(1.06-.06*k));return o}
 var up=[0,0,8,-20,22,-42,40,-56,56,-60,63,-54,62,-42,56,-26,46,-10,30,0,12,6],lo=[2,4,14,2,34,2,50,8,56,20,50,34,38,46,26,48,14,36,6,20];
 PL(s,P2(lo),"nm",b-.1);PL(s,P2([9,9,22,6,34,8,34,20,24,24]),mo,b-.05,{on:1});PL(s,P2([37,9,47,13,49,22,38,22]),mo,b,{on:1});PL(s,P2([13,15,23,28,20,34]),mo,b-.15,{on:1});PL(s,P2([27,27,36,25,44,26,38,36,29,40]),mo,b-.1,{on:1});
 PL(s,P2(up),"nm",b);PL(s,P2([8,-4,14,-18,25,-36,31,-32,28,-14,18,-2]),mo,b+.1,{on:1});PL(s,P2([30,-38,40,-49,49,-52,46,-42,35,-30]),mo,b+.15,{on:1});PL(s,P2([32,-25,45,-38,53,-40,50,-28,42,-15,31,-10]),mo,b+.05,{on:1});PL(s,P2([22,-3,30,-7,40,-11,32,-3]),mo,b-.05,{on:1});
 [[55,-54],[59,-48],[58,-40],[55,-31],[50,-21],[53,18],[51,26],[45,35],[37,42],[28,43]].forEach(function(q){var z=P2(q);F(s,z[0],z[1],1.5,1.5,"cr",4)});
 var e1=P2([22,-42,40,-56,56,-60,63,-54,62,-42,56,-26]);LL(s,e1,.5,"#ff4fd8",1);LL(s,P2([50,8,56,20,50,34,38,46]),.5,"#ff4fd8",1)}
M.catrina={w:168,h:148,ox:4,oy:10,fly:1,eh:96,face:[88,56],rim:["#ff4fd8","#ffd23c","#2cf5ff"],
 pal:{ve:"#3f2c74",vi:"#c42f9c",en:"#f2e2ff",co:"#251a42",hu:"#f6ead2",so:"#3a2968",pl:"#4d3392",p2:"#ff3f9c",ce:"#ff9a1f",cr:"#fff0d0",oo:"#ffc83c",hm:"#b9a4e8",nm:"#2a1a3c",pe:"#241640",gl:"#2a1e4c"},
 pal2:{ve:"#4a1a34",vi:"#f07a1c",en:"#ffe9b8",co:"#30122a",so:"#3a162e",pl:"#6a1c38",p2:"#ffc83c",hm:"#ffc890",gl:"#3e1630"},
 pal3:{ve:"#302b66",vi:"#3c3488",en:"#d8f4ff",co:"#201a44",so:"#241c48",pl:"#2c3282",p2:"#2cd8f0",hm:"#8fd8ff",gl:"#2a2458"},
 al:function(m,x,y,p){return m==="hm"?.5:p.ph===3&&(m==="vi"||m==="ve")&&y>112?cl(1-(y-112)/30,.35,1):null},
 draw:function(s,p){var ph=p.ph,i,k,a=p.a,cx=80,tl=p.wi,at=p.at,td=p.td,sw=p.s*1.6+(at?-3:0)+(p.go?-4:0)+tl*3,NE=["#ff5ae0","#ffd23c","#2cf5ff"][ph-1],by=rd(p.y*.5)+(td?3:0),bx=cx+rd(p.x*.6)+(td?-1:0);
  /* humo de velas que sube en listones */
  if(ph<3)[[9,-2],[151,3]].forEach(function(q,j){HU(s,q[0],114-j*2,74,3.2,2.2,a+j*2,"hm",q[1])});
  /* fase 3: alas de monarca */
  if(ph===3){var ak=td?.72:tl?.62:at?1.06:.94+.06*p.s,wy=70+by+(td?10:0);monarca(s,bx-3,wy,-1,ak,1.06,"#ff7a1f",-.02);monarca(s,bx+3,wy,1,ak,1.06,"#ff8a1f",.02)}
  /* fase 2: resplandor de altar con velas detrás */
  if(ph===2){for(i=0;i<9;i++){var aa=-PI/2+(i-4)*.36,r1=46+(i%2?0:5),qx=bx+2+cos(aa)*r1,qy=52+by+sin(aa)*(r1-9);T(s,bx+2+cos(aa)*20,48+by+sin(aa)*18,qx,qy,2.4,1.5,"oo",.1);VE(s,qx,qy+1,7,2.1,sin(a+i*1.7),td?4:6.5+sin(a+i)*1.2)}
   s.fill(function(X,Y){var d=Math.hypot(X-bx-2,(Y-48-by)*1.1);return d>30&&d<34.5&&Y<58+by},[bx-36,10,bx+40,62],"oo",function(X,Y){return tn(.7-(X-bx)/50-(Y-40)/60)})}
  /* cabello recogido */
  var hx=bx+3+(at?3:0)-tl*3+(td?-4:0),hy=49+by+(td?5:0)-tl;E(s,hx-2,hy+1,14,14.5,"pe",.05);T(s,hx-10,hy+8,hx-13+sw*.4,hy+24,5,2.2,"pe",.1);
  /* falda en holanes: la de abajo primero */
  var F0={cx:bx,y0:91+by,w0:7,sw:sw};function O(y1,w1,tr,cu,n,on,b){return{cx:bx,y0:90+by,y1:y1,w0:7,w1:w1,tr:tr,cu:cu,n:n,on:on,sw:sw,ph:p.s*.5,e:.6}}
  if(ph<3){var f3=O(133,46,13,8,7,15),f2=O(121,37,7,6,6,12),f1=O(109,27,3,4,5,9);campana(s,f3,"vi",-.12);orilla(s,f3,"en",NE,15);campana(s,f2,"vi",.02);orilla(s,f2,"en",NE,12);campana(s,f1,"vi",.12);orilla(s,f1,"en",null,8);
   /* sobrefalda abierta al frente */
   var fo=O(130,49,17,14,6,7);campana(s,fo,"ve",.05,{ink:"fo"},function(u,v){return ab(u+.04)>.1+.62*pw(v,1.25)});
   for(i=0;i<46;i++){k=i/45;var yy=92+by+k*33,v=(yy-90-by)/(130-90-by),w=(7+42*pw(v,.6)),q0=(.1+.62*pw(v,1.25));if(yy<128-12*q0){s.dot(bx+sw*v*v-(q0+.04)*(w+17*v*v*v),yy,NE);s.dot(bx+sw*v*v+(q0-.04)*w,yy,NE)}}
   if(ph===2)for(i=0;i<5;i++){CE(s,bx-19-i*5.4+sw*.4,101+i*6+by,4.2-i*.2,"ce");CE(s,bx+17+i*5+sw*.4,101+i*6+by,4.2-i*.2,"ce",-1)}
   else for(i=0;i<3;i++){CE(s,bx-15-i*8+sw*.4,102+i*8+by,3.6,"ce");}}
  else{/* vestido de humo: tiras que se deshacen */
   for(i=0;i<7;i++){var u=(i-3)/3,x1=bx+u*20,x2=bx+u*44+sw*2+sin(a+i*1.3)*4,x3=bx+u*(40+(i%2)*14)+sw*3+sin(a+i)*5;TB(s,[bx+u*6,96+by,6,x1,108+by,8.5,x2,122,6,x3,134-(i%2)*4,1.4],i%2?"ve":"vi",.06-u*.12,{ink:"v"+i})}
   var f4=O(116,26,2,6,5,7);campana(s,f4,"ve",.12);orilla(s,f4,"en",NE,8);CE(s,bx-9,101+by,4.4);CE(s,bx+9,101+by,4.4,"ce",-1);CE(s,bx,104+by,5)}
  /* brazo de atrás: mano en la cadera o segundo abanico */
  var sx=bx-13,sy=72+by,hbx,hby;if(ph===2||at||tl||p.tr){hbx=bx-34-at*4+tl*6;hby=86+by-tl*22-(p.tr?20:0);if(td){hbx=bx-26;hby=108}var ex=bx-28+tl*2,ey=84+by-tl*4;T(s,sx,sy,ex,ey,3.6,2.8,"gl",.1,{ink:"br"});T(s,ex,ey,hbx,hby,2.8,2.2,"gl",.1,{ink:"br"});E(s,hbx,hby,2.6,2.6,"hu",.3);
    if(ph===2){var c0=PI-(-.95),am=tl?.55:td?.5:1.5+at*.5;abanico(s,hbx,hby,PI+.1-am*.55,PI+.1+am*.6,25,"p2","pl",NE)}else for(i=0;i<3;i++)LN(s,hbx,hby,hbx-3-i*.6,hby-1.5+i*1.8,.6,"#f6ead2")}
  else{T(s,sx,sy,bx-29,86+by,3.6,2.8,"gl",.1,{ink:"br"});T(s,bx-29,86+by,bx-11,93+by,2.8,2.2,"gl",.1,{ink:"br"});E(s,bx-10,93+by,2.4,2.6,"hu",.3)}
  /* corpiño con varillas y escote de encaje */
  PG(s,[bx-13,70+by,bx-6,67+by,bx+7,67+by,bx+14,70+by,bx+11,80+by,bx+7.5,92+by,bx-7.5,92+by,bx-11,80+by],"co",function(X,Y){var u=(X-bx)/13;return tn(.42-u*.55+(ab(u*3.2-Math.floor(u*3.2)-.5)>.36?-.45:0)+(Y<76+by?.2:0))});
  if(ph===3){for(i=0;i<4;i++){LN(s,bx-7+i*.8,75+i*3.6+by,bx+7-i*.8,75+i*3.6+by,.7,i<2?"#f6ead2":"#d8c4b0");}FX(s,bx-.5,73+by,1.6,15,"#fff6e0");F(s,bx+.3,80+by,2.2,2.6,NE,4)}
  else{for(i=0;i<5;i++){LN(s,bx-2.4,75+i*3.2+by,bx+2.4,76.6+i*3.2+by,.35,NE);LN(s,bx+2.4,75+i*3.2+by,bx-2.4,76.6+i*3.2+by,.35,NE)}}
  for(i=-4;i<5;i++){s.ell(bx+i*3,70.6+by-ab(i)*.35+(ab(i)<2?1:0),2.1,2,"en",flat(i<1?4:3),{nocast:1});s.dot(bx+i*3,71+by-ab(i)*.35+(ab(i)<2?1:0),"en",1)}
  RC(s,bx-8,90+by,16,3.4,"oo",.1);F(s,bx,91.6+by,2.4,2.4,NE,3);
  /* cuello y gargantilla */
  T(s,bx+1,69+by,hx-.5,hy+11,2.6,2.6,"hu",0);RC(s,bx-2.4,64+by,6,2.6,"co",.2);FX(s,bx,65+by,2,2,NE);
  /* mangas de globo con encaje */
  E(s,sx-.5,sy,6.4,6,"ve",.14,{ink:"mg"});E(s,bx+14,72+by,6.4,6,"ve",.05,{ink:"mg"});for(i=0;i<4;i++){s.ell(sx-5+i*2.6,sy+5.2-ab(i-1.4)*.6,1.6,1.4,"en",flat(3),{nocast:1});s.ell(bx+10.5+i*2.6,77+by-ab(i-1.4)*.6,1.6,1.4,"en",flat(2),{nocast:1})}
  /* cráneo pintado */
  E(s,hx+1,hy-2,11.6,11.4,"hu",.16);PG(s,[hx-8,hy+4,hx+10,hy+4,hx+7,hy+12.5,hx+4,hy+14.5,hx-2,hy+14.5,hx-5,hy+12.5],"hu",function(X){return X<hx-3?3:X<hx+6?2:1});s.poly([hx-10.5,hy+4,hx-7,hy+5.4,hx-6,hy+9,hx-9,hy+7],"pe",flat(1),{nol:1});
  [[-4,1],[6.4,-1]].forEach(function(q){var ox=hx+q[0],oy=hy+.4;for(i=0;i<9;i++){k=i/9*TAU;F(s,ox+cos(k)*4.1,oy+sin(k)*4.3,1.25,1.25,ph===2?"#ff7a1f":"#e8389a",i%2?3:2)}F(s,ox,oy,3.7,4,"#1c0d30",1);
   if(p.eye==="c")FX(s,ox-2.6,oy+1,5.2,1,NE);else{F(s,ox+(p.lk?.8:0),oy+.5,2.5,p.eye==="t"?1.3:2.3,NE,p.eye==="t"?1:3);if(p.eye!=="t")FX(s,ox-1+(p.lk?1:0),oy-.4,2,2,"#ffffff");
    PG(s,q[1]>0?[ox-4.4,oy-4.4,ox+4.2,oy-3.4,ox+4.2,oy-(p.eye==="m"?.2:1),ox-4.4,oy-(p.eye==="m"?2.4:1.6)]:[ox-4.2,oy-3.4,ox+4.4,oy-4.4,ox+4.4,oy-(p.eye==="m"?2.4:1.6),ox-4.2,oy-(p.eye==="m"?.2:1)],"#1c0d30",1,{nol:1,on:1})}});
  LN(s,hx-8.4,hy-2.6,hx-10.6,hy-4.4,.5,"#1c0d30",{on:1});
  PG(s,[hx+1.2,hy+3.4,hx+3,hy+6.4,hx-.4,hy+6.4],"#1c0d30",1,{nol:1});
  if(at){F(s,hx+1.4,hy+11,4.6,2.6,"#1c0d30",0);for(i=-1;i<3;i++){FX(s,hx-1.4+i*2.2,hy+8.8,1.4,1.6,"#fff6e0");FX(s,hx-1.4+i*2.2,hy+12,1.4,1.2,"#e0cdb8")}}
  else{LN(s,hx-5,hy+9.6,hx+7.4,hy+9.2,.4,"#5a2a4a",{on:1});LN(s,hx-5,hy+9.6,hx-7.4,hy+8.2,.4,"#5a2a4a",{on:1});for(i=0;i<5;i++)FX(s,hx-3+i*2.2,hy+8.4,1,2.6,"#5a2a4a",{on:1});F(s,hx+1.4,hy+9.8,2.6,1.2,"#e8283a",3)}
  s.dots([hx-7,hy+6,hx-6,hy+7,hx+9,hy+6],"#e8389a",3,1);s.dots([hx+1,hy+13,hx+2,hy+13],"#e8389a",2,1);
  /* flor de la frente */[[0,-1.6],[1.6,0],[0,1.6],[-1.6,0]].forEach(function(q){s.dot(hx+1.4+q[0],hy-7+q[1],"#e8389a",3,1)});s.dot(hx+1.4,hy-7,"oo",4,1);
  /* sombrero: plumas, copa, ala y flores */
  var kx=hx+3,ky=hy-12.5+(td?2:0),tk=-.13+p.s*.012+tl*.1-at*.05+(td?.2:0),RR=ph===3?46:51;function alaY(u){return RR*u*tk+7*u*u*ab(u)}
  var pf=p.s*1.6+(at?-4:0)+tl*4;
  PM(s,kx+8,ky-12,kx-20,ky-40+pf*.3,kx-46+pf,ky-16+pf,5.2,"pl","#e8b8ff",-.05);PM(s,kx+10,ky-12,kx-6,ky-46+pf*.3,kx-32+pf,ky-31+pf*.6,5,"p2","#ffe0f4",.05);PM(s,kx+11,ky-12,kx+10,ky-44,kx-12+pf*.7,ky-36+pf*.3,4.2,"pl","#e8b8ff",.12);
  s.fill(function(X,Y){var u=(X-kx)/RR,yy=Y-ky-alaY(u);if(u*u>1)return false;return yy>-4.6*Math.sqrt(1-u*u)-.6&&yy<6.6*Math.sqrt(1-u*u)+.6},[kx-RR-1,ky-16,kx+RR+1,ky+24],"so",function(X,Y){var u=(X-kx)/RR,yy=Y-ky-alaY(u),e=Math.sqrt(1-u*u);return yy>4.2*e?(u<0?1:0):yy>2.6*e?(u<-.1?4:3):(u<-.35?3:u<.45?2:1)-(yy<-1.5&&ab(u)<.36?1:0)},{ink:"al"});
  for(i=-24;i<25;i++){var u2=i/24.4,ee=Math.sqrt(1-u2*u2);s.dot(kx+RR*u2,ky+alaY(u2)+6.2*ee,i%3?NE:"#ffffff");if(i%2===0&&ab(i)<24){s.ell(kx+RR*u2,ky+alaY(u2)+6.8*ee+1.2,1.4,1.4,"en",flat(i<4?3:2),{nocast:1})}}
  s.fill(function(X,Y){var yy=Y-ky-(X-kx)*tk,v=(yy+17)/18;if(v<0||v>1)return false;return ab(X-kx-2)<12.5-2.4*v+(v<.12?-1.5:0)},[kx-14,ky-22,kx+18,ky+4],"so",cyl(kx+1,13,ky-22,ky+4,.2));
  s.fill(function(X,Y){var yy=Y-ky-(X-kx)*tk;return yy>-6&&yy<-1&&ab(X-kx-2)<12.4},[kx-14,ky-10,kx+18,ky+4],"p2",cyl(kx+1,13,ky-8,ky+2,.1),{on:1});
  if(ph===2){for(i=-2;i<3;i++)VE(s,kx+2+i*5.2,ky-15+ab(i)*1.2-(i)*.6,6-ab(i)*.6,1.9,sin(a+i*2)*.9,td?4:7)}
  CE(s,kx-13,ky+.5,5.6);CE(s,kx-4.6,ky+2,6.6);CE(s,kx+5,ky+1.4,5.8,"ce",0);CE(s,kx+13,ky-1,4.6,"ce",-1);CE(s,kx-20,ky+3.6,3.8);[[-9,5],[1,6.4],[9.6,4.6]].forEach(function(q){F(s,kx+q[0],ky+q[1],1.6,1.6,"p2",3)});
  /* brazo del abanico */
  var hax,hay,f0,f1,fr;if(td){hax=bx+26;hay=104;f0=.6;f1=1.5;fr=24}else if(tl){hax=bx+27;hay=58+by;f0=-1.75+(1-tl)*.2;f1=f0+.22+(1-tl)*1.2;fr=30}else if(at){hax=bx+27+at*3;hay=80+by;f0=-1.45;f1=1.05;fr=29}else{hax=bx+30;hay=86+by+p.s;f0=-1.5+p.s*.06;f1=.62+p.s*.1;fr=29}
  var eex=bx+25+at*2,eey=(tl?80:td?88:84)+by;T(s,bx+15,74+by,eex,eey,3.6,2.8,"gl",.1,{ink:"bd"});if(!tl)abanico(s,hax,hay,f0,f1,fr,"p2","pl",NE);T(s,eex,eey,hax,hay,2.8,2.2,"gl",.15,{ink:"bd"});if(tl)abanico(s,hax,hay,f0,f1,fr,"p2","pl",NE);RC(s,eex-2.6,eey-2,5,3,"en",.2);E(s,hax,hay,2.8,2.8,"hu",.3);LN(s,hax,hay,hax+2.6,hay+2.4,.6,"#f6ead2");
  /* velas de piso */
  if(ph<3){VE(s,9,130,15,3,p.s,td?4:7+p.c);VE(s,17,133,8,2.6,p.c,td?3:6);VE(s,151,130,17,3,p.c,td?4:7-p.c)}
  /* pétalos del golpe */
  if(at&&!p.tr)for(i=0;i<9;i++){var q9=-1.3+i*.29,rr=33+((i*7+p.f*4)%7);s.ell(hax+cos(q9)*rr,hay+sin(q9)*rr,2.1,1.3,i%2?"ce":"p2",flat(3),{nocast:1})}
  if(tl===1)for(i=0;i<8;i++){q9=i/8*TAU+p.f;rr=13+((i*5+p.f*3)%6);s.ell(hax+cos(q9)*rr,hay-20+sin(q9)*rr*.8,1.5,1.2,i%2?"ce":"p2",flat(3),{nocast:1})}}};
/* ======================= EL REY BACHE =======================
   1 coloso de asfalto y banqueta con mandíbula de concreto · 2 caparazón y rodillo de aplanadora · 3 chapopote hirviendo con tentáculos y lava */
function cono(s,x,y,h,an,b,ap){var R=rot(x,y,an),w=h*.36;function P(l){return pts(R,l)}var q=P([-w*1.5,1.5,w*1.5,1.5,w*1.35,-2,-w*1.35,-2]);PG(s,q,"cd",gr(x-w,y,x+w,y,3,1),{ink:"cn"+x});
 PG(s,P([-w,-2,-w*.16,-h,w*.16,-h,w,-2]),"cn",function(X,Y){var dx=X-x,dy=Y-y,u=dx*cos(an)+dy*sin(an),v=-(-dx*sin(an)+dy*cos(an))/h,hw=w*(1-v*.86);return tn(.5-u/hw*.75+(b||0))},{ink:"cn"+x});
 [[.26,.42],[.6,.74]].forEach(function(z){s.fill(function(X,Y){var dx=X-x,dy=Y-y,u=dx*cos(an)+dy*sin(an),v=(-(-dx*sin(an)+dy*cos(an))+u*u*.02)/h;return v>z[0]&&v<z[1]&&ab(u)<w},[x-h,y-h-2,x+h,y+2],"bl",function(X,Y){var dx=X-x,dy=Y-y,u=dx*cos(an)+dy*sin(an);return u<-1?4:u<w*.35?3:1},{on:1,onm:["cn"]})});
 if(ap){var t=R(0,-h-1);F(s,t[0],t[1],2.2,1.6,"#3a1424",1)}}
/* placa de pavimento levantada: cara de arriba, canto con grava y filo de luz */
function placa(s,x,y,w,h,k,m,pt){var t=[x-w,y,x-w*.72+k*.4,y-h*.82,x+w*.12+k,y-h,x+w*.8+k*.6,y-h*.62,x+w,y+h*.12];PG(s,[x-w,y-.5,x+w,y+h*.1,x+w*.8,y+h*.34+2.5,x-w*.1,y+h*.42+3,x-w*.85,y+3],"co",gr(x-w,y,x+w,y,2,0),{ink:"pl"+x});PG(s,t,m||"as",gr(x-w,y-h,x+w,y,3.4,1.2),{ink:"pl"+x});LL(s,[t[0],t[1],t[2],t[3],t[4],t[5]],.5,R5(s.hex(m||"as"))[4],1);if(pt)PG(s,[x-w*.3+k*.5,y-h*.82,x+w*.1+k*.6,y-h*.9,x+w*.3,y-h*.05,x-w*.12,y-h*.05],"am",gr(x,y-h,x,y,3,1),{on:1,onm:[m||"as"]})}
/* varilla corrugada doblada */
function varilla(s,l,r){for(var i=0;i+3<l.length;i+=2)T(s,l[i],l[i+1],l[i+2],l[i+3],r||1.5,r||1.5,"va",.15);for(i=0;i+3<l.length;i+=2){var d=Math.hypot(l[i+2]-l[i],l[i+3]-l[i+1]);for(var k=1;k<d;k+=3){var u=k/d;s.dot(l[i]+(l[i+2]-l[i])*u,l[i+1]+(l[i+3]-l[i+1])*u,"va",0,1)}}}
function punoB(s,x,y,d,ph,op){var m=ph===3?"as":"co";PG(s,[x-15,y-6,x-9,y-14,x+8,y-15,x+15,y-7,x+15,y+6,x+9,y+12,x-10,y+12,x-15,y+6],m,sph(x-1,y-2,18,17,.02),{ink:"pu"+d});
 for(var i=0;i<4;i++){var X=x-14+i*7.4;PG(s,[X,y+1,X+1.6,y-3,X+6,y-3,X+7,y+1,X+6.4,y+11,X+.8,y+11],m,gr(X,y-3,X+7,y+11,i<2?3.6:3,.8),{ink:"d"+i+d});if(ph===3)LL(s,[X+2,y+8,X+4,y+4,X+3,y+1],.5,"#ffb02e",1)}
 if(ph===2){PG(s,[x-14,y-13,x+13,y-14,x+15,y-6,x-15,y-5],"am",gr(x-14,y-14,x+15,y-5,4,1),{ink:"gu"+d});RY(s,x-14,y-13,29,8,0,["am"]);RV(s,x-12,y-8);RV(s,x+10,y-8)}
 else if(ph===1){LL(s,[x-8,y-13,x-4,y-9,x-6,y-6],.45,"#5a5068",1);LL(s,[x+6,y-13,x+9,y-8],.45,"#5a5068",1);varilla(s,[x+d*12,y-10,x+d*17,y-17],1.2)}
 else LL(s,[x-10,y-10,x-4,y-7,x,y-11,x+7,y-6],.7,"#ff8a1f",1)}
M.bache={w:180,h:147,ox:6,oy:13,eh:76,face:[91,65],face56:[91,65],rim:["#ff9a3a","#ffd23c","#ff5a1f"],
 pal:{as:"#454262",cp:"#3a3654",co:"#a0969a",cn:"#ff7420",cd:"#c24a1c",bl:"#f4f0ff",am:"#f0b429",ng:"#2b2438",va:"#b4552a",tu:"#4fa394",la:"#a9b2d2",bo:"#2a1030",ag:"#6fe8ff",hm:"#cfc4e8"},
 pal2:{as:"#403c5a",am:"#ffb71f",co:"#918a94"},pal3:{as:"#30223e",co:"#5e4650",cn:"#d8401c",cd:"#7a1f1c",am:"#b8641c",bo:"#6a1420",va:"#ff6a24"},
 al:function(m){return m==="hm"?.55:null},
 draw:function(s,p){var ph=p.ph,i,k,a=p.a,cx=84,wi=p.wi,at=p.at,td=p.td,x=cx+p.x,y=p.y-wi*5+(td?5:0),hx=x+(at?2:0),hy=y+(p.tr?-3:0),jo=td?6:at?11:wi?1:4+p.s*1.2,L=ph===3;
  /* hoyo: placas de atrás, fondo */
  [[26,108,11,13,-4,0],[46,104,13,11,-3,1],[68,102,12,9,-1,0],[101,102,13,10,2,0],[124,104,12,12,4,0],[143,109,10,13,5,1]].forEach(function(q){placa(s,q[0],q[1],q[2],q[3],q[4],"as",q[5])});
  F(s,cx,115,64,13,"#0c0716",0,{nol:0});F(s,cx,116,58,10.5,L?"#ff5a1f":"#1a1028",L?2:1);if(L){F(s,cx,117,50,8,"#ffb02e",3);for(i=0;i<5;i++){k=((p.f/6+i*.21)%1);E(s,44+i*20,121-k*5,2+k*2.6,1.6+k*1.8,"#ffd25a",.3)}}
  /* tubo roto que gotea */
  if(!L){TB(s,[x-34,92+y,6.4,x-52,80+y,6.4,x-56,66+y,6.2],"tu",.08,{ink:"tb"});RC(s,x-63.5,60+y,15,6,"tu",.25);F(s,x-56,60+y,6.4,2.2,"#0f1a28",0);for(i=0;i<3;i++)s.poly([x-62+i*4.4,60+y,x-60+i*4.4,56+y-(i%2)*2,x-58+i*4.4,60+y],"tu",flat(3-i),{nol:0});k=(p.f%6)/6;TB(s,[x-60,60+y,2,x-65,65+y,1.8,x-66,76+y,1.2],"ag",.2,{nol:1});F(s,x-66,82+k*22+y*.5,1.4,2,"ag",4);F(s,x-65.4,82+((k+.5)%1)*22,1.1,1.6,"ag",3)}
  /* fase 3: tentáculos de chapopote */
  if(L)[[-1,0],[1,1.8]].forEach(function(q){var d=q[0],w=sin(a+q[1])*5,up=td?26:at?-4:wi?-8:0;CV(s,x+d*40,104,x+d*(78+w*.4),88+y,x+d*(66+w),40+y+up,12,6,"as",.05,{ink:"te"+d});CV(s,x+d*(66+w),42+y+up,x+d*(60+w),24+y+up,x+d*(46+w*1.4),32+y+up,6.4,1.6,"as",.12,{ink:"te"+d});LL(s,[x+d*52,98+y,x+d*62,86+y,x+d*64,74+y,x+d*(66+w*.6),62+y+up*.5],.8,"#ff7a1f",1);F(s,x+d*(63+w*.6),56+y+up,2,2.6,"#ffb02e",3);F(s,x+d*66,72+y+up*.6,1.6,2.2,"#ffb02e",3)});
  /* fase 2: caparazón de aplanadora detrás */
  if(ph===2){[-1,1].forEach(function(d){RC(s,x+d*46-3.5,16+y,7,30,"la",.1,{ink:"es"});RC(s,x+d*46-5,13+y,10,5,"ng",.25);for(i=0;i<3;i++){k=((p.f/6+i/3)%1);s.ell(x+d*46+d*k*6,10+y-k*12,2.6+k*2.6,2.2+k*2.2,"hm",flat(k<.5?3:2),{nol:1,nocast:1})}});
   PG(s,[x-58,98+y,x-60,64+y,x-50,44+y,x-28,33+y,x+28,33+y,x+50,44+y,x+60,64+y,x+58,98+y],"cp",sph(x-8,60+y,64,56,.05),{ink:"cp"});s.rect(x-60,86+y,120,10,"am",gr(x-60,0,x+60,0,3,1),{on:1,onm:["cp"]});RY(s,x-60,86+y,120,10,0,["am"]);for(i=0;i<4;i++){FX(s,x-56,60+y+i*5,11,2,"#14101f",{on:1});FX(s,x+45,60+y+i*5,11,2,"#14101f",{on:1})}[[-50,50],[47,50],[-57,80],[54,80]].forEach(function(q){RV(s,x+q[0],q[1]+y)})}
  /* cuerpo de asfalto que sale del hoyo */
  s.ell(x,98+y,46,34,"as",sph(x-3,92+y,48,38,-.02),{clip:function(X,Y){return Y<117+ab(X-cx)*.04},ink:"cu"});E(s,x-37,87+y,17,16,"as",.1,{ink:"h1"});E(s,x+38,87+y,17,16,"as",-.06,{ink:"h2"});
  if(!L){PG(s,[x-42,76+y,x-34,73+y,x-29,80+y,x-37,83+y],"am",3,{on:1,onm:["as"]});PG(s,[x-46,86+y,x-40,85+y,x-40,92+y,x-47,92+y],"am",2,{on:1,onm:["as"]});PG(s,[x+32,75+y,x+40,76+y,x+42,83+y,x+34,82+y],"am",2,{on:1,onm:["as"]})}
  /* coladera en el pecho */
  F(s,x+1,109+y,13,8,"la",1,{nol:0});F(s,x+.4,108.2+y,11.6,6.8,L?"#ff8a1f":"la",3);for(i=-2;i<3;i++){FX(s,x+i*4.4,102+y,1.4,13,L?"#5a1a24":"#6a6f92",{onm:L?["#ff8a1f"]:["la"],on:1})}FX(s,x-11,107+y,23,1.4,L?"#5a1a24":"#6a6f92",{on:1});
  if(L)[[-34,78,-28,86,-33,94,-26,102],[30,76,36,84,31,92,37,101],[-16,100,-20,107,-15,113]].forEach(function(q){q=off(q,x,y);LL(s,q,1.1,"#ff5a1f",1);LL(s,q,.5,"#ffd25a",1)});
  else [[-30,96,-24,100,-26,107],[26,92,31,98,28,106,33,110]].forEach(function(q){LL(s,off(q,x,y),.6,"#2c2440",1)});
  /* fauces */
  PG(s,[hx-33,66+hy,hx+34,66+hy,hx+31,90+hy+jo,hx-30,90+hy+jo],"bo",gr(hx,66+hy,hx,96+hy,0,2),{ink:"fa"});if(L){F(s,hx,88+hy+jo*.6,24,7,"#ff5a1f",3);F(s,hx,90+hy+jo*.6,17,4.6,"#ffd25a",3)}else{E(s,hx+2,90+hy+jo*.7,17,7,"#8a2a5a",.05);LN(s,hx+2,85+hy+jo*.7,hx+3,92+hy+jo*.7,.5,"#5a1444",{on:1})}
  /* mandíbula: concreto con varilla, o rodillo */
  var jy=hy+jo;if(ph===2){[-1,1].forEach(function(d){PG(s,off([d*47,60,d*37,62,d*38,88,d*46,92],hx,hy+jo*.6),"am",d<0?3:1,{ink:"br"+d});RV(s,hx+d*42-1,66+hy+jo*.6)});
    s.fill(function(X,Y){var u=(X-hx)/43,v=(Y-88-jy)/14;return ab(u)<=1&&v*v+pw(ab(u),9)<=1},[hx-44,72+jy,hx+44,104+jy],"la",function(X,Y){var v=(Y-88-jy)/14,u=(X-hx)/43;return cl((v<-.72?3:v<-.42?4:v<-.08?3:v<.4?2:v<.75?1:0)-(u>.86?1:0),0,4)},{ink:"ro"});for(i=0;i<9;i++){k=((i/9+(p.go||at||wi?p.f/6:0))%1);var ry=74.5+jy+k*27;FX(s,hx-34+((i*23)%62),ry,7,1.4,"#6d7398",{on:1,onm:["la"]})}
    [-1,1].forEach(function(d){F(s,hx+d*40.5,88+jy,4,9,"ng",2,{nol:0});F(s,hx+d*40.5,88+jy,1.8,3.6,"am",3)});for(i=0;i<8;i++){var tx=hx-26+i*7.4;PG(s,[tx-3,76+jy,tx,68+jy-(i%2)*2,tx+3,76+jy],"co",gr(tx-3,0,tx+3,0,4,1))}}
  else{varilla(s,[hx-39,84+jy,hx-46,72+jy,hx-43,58+jy],1.9);varilla(s,[hx+40,84+jy,hx+47,73+jy,hx+45,60+jy],1.9);
   for(i=0;i<7;i++){tx=hx-25+i*8.4;varilla(s,[tx,88+jy-ab(i-3),tx+(i%2?2:-1.4),78+jy-(i%3)*2-ab(i-3)],1.5)}
   PG(s,off([-44,70,-36,73,-31,81,-22,79.5,-14,85,-5,82,4,86,14,82,22,84,31,79,36,73,45,69,42,88,33,99,16,104,-15,104,-33,99,-42,88],hx,jy),"co",function(X,Y){var u=(X-hx)/44,v=(Y-70-jy)/34;return tn(.5-u*.42-v*.75+(Y<84+jy+ab(X-hx)*-.1?.28:0))},{ink:"ma"});
   LL(s,off([-44,70,-36,73,-31,81,-22,79.5,-14,85,-5,82,4,86,14,82,22,84,31,79,36,73,45,69],hx,jy+.6),.6,L?"#c88a7a":"#f6ecd8",1,["co"]);
   PG(s,off([-28,99,-34,94,-20,97,-6,99,12,98,30,94,28,99,14,104,-14,104],hx,jy),"as",gr(hx,94+jy,hx,104+jy,2,0),{on:1,onm:["co"]});
   (L?[["#ff5a1f",1.2],["#ffd25a",.5]]:[["#5e4f58",.6]]).forEach(function(c){LL(s,off([-24,80,-20,88,-25,93,-21,98],hx,jy),c[1],c[0],1);LL(s,off([12,84,9,90,15,95,12,101],hx,jy),c[1],c[0],1);LL(s,off([32,80,28,86,31,91],hx,jy),c[1],c[0],1)});
   if(L)[[-16,0],[4,.4],[22,.75]].forEach(function(q){k=(p.f/6+q[1])%1;T(s,hx+q[0],84+jy,hx+q[0]-1,96+jy+k*6,2.6,1.6,"#ffa02e",.3)})}
  /* cráneo: bloque de pavimento con filo roto */
  var sk=[-39,64,-40,50,-33,38,-20,31,16,30,31,36,40,48,39,64,31,62,25,69,17,64,8,71,-1,65,-10,71,-19,64,-27,69,-33,62],bo=ph===2?"am":"as";PG(s,off(sk,hx,hy),bo,sph(hx-3,54+hy,43,31,ph===2?.06:.1),{ink:"cr"});
  /* capas del corte: grava y concreto */
  s.fill(function(X,Y){var z=Y-hy-60-3.5*ab(((X-hx+200)%18)/9-1);return z>-2},[hx-42,54+hy,hx+42,74+hy],"co",function(X,Y){return X<hx-8?3:X<hx+18?2:1},{on:1,onm:[bo]});
  if(ph===2){RY(s,hx-36,33+hy,74,8,0,["am"]);FX(s,hx-24,43+hy,50,1,"#c87a14",{on:1,onm:["am"]});[[-30,46],[28,46]].forEach(function(q){RV(s,hx+q[0],q[1]+hy)})}
  else{[[-6,31,2,31,3,38,-6,38],[-6.4,42,3.4,42,3.6,50,-6.6,50]].forEach(function(q){PG(s,off(q,hx,hy),"am",L?1:3,{on:1,onm:["as"]})});(L?[["#ff5a1f",1.2],["#ffd25a",.5]]:[["#322a48",.6]]).forEach(function(c){LL(s,off([-24,33,-20,40,-26,46],hx,hy),c[1],c[0],1);LL(s,off([18,31,21,38,16,43,20,49],hx,hy),c[1],c[0],1)})}
  /* faros */
  var fc=L?"#ff4a2a":"#ffd23c";[[-18,1],[20,-1]].forEach(function(q){var ox=hx+q[0],oy=56+hy;E(s,ox,oy,10,9.6,"la",.05,{ink:"fo"});F(s,ox,oy,7.8,7.4,"#2a1838",0);if(p.eye==="c"){FX(s,ox-7,oy+1,14,1.4,fc);FX(s,ox-7,oy+2.4,14,1,"#8a5a1a")}
   else if(p.eye==="t"){F(s,ox,oy+2,6.6,4.4,fc,1);s.fill(function(X,Y){return Y<oy+1},[ox-8,oy-8,ox+8,oy+1],"as",flat(1),{on:1,onm:["#2a1838",fc]});FX(s,ox-3,oy+3,6,1,fc)}
   else{E(s,ox,oy,6.8,6.4,fc,.45);F(s,ox+(p.lk||0),oy,3.6,3.4,"#fff7c8",4);FX(s,ox-1+(p.lk||0),oy-1,3,3,"#ffffff");for(i=-1;i<2;i++)FX(s,ox+i*4,oy-7,.8,14,R5(fc)[1],{on:1,onm:[fc]})}});
  /* ceño de banqueta amarilla */
  var bd=p.eye==="m"?3:p.eye==="t"?-1:1;[[-1,3.4],[1,2]].forEach(function(q){var d=q[0],z=off([d*37,41-bd*.4,d*33,37-bd*.4,d*5,48+bd,d*6,55+bd*.7,d*10,56+bd*.6,d*38,48-bd*.3],hx,hy);PG(s,z,"co",gr(hx,38+hy,hx,56+hy,d<0?4:3,1),{ink:"ce"+d});s.fill(function(X,Y){var u=(X-hx)*d;return u>8&&u<34&&Y-hy<51.5+bd-(u-5)*.33-1&&!((u|0)>18&&(u|0)<21)},[hx-38,34+hy,hx+38,58+hy],"am",function(X,Y){return d<0?3:2},{on:1,onm:["co"],clip:function(X,Y){return Y<56+hy&&Y<60+hy}})});
  /* corona de conos */
  var cw=p.s*.02+(at?.06:0)-wi*.05+(td?.16:0);
  if(ph===2){cono(s,hx-25,34+hy,16,-.3+cw,.05);cono(s,hx+26,34+hy,16,.34+cw,-.1);RC(s,hx-8,25+hy,17,7,"ng",.2);s.ell(hx,25+hy,7,8,p.f%2?"#ffd23c":"#ff7a1f",sph(hx-1,21+hy,7,8,.35),{clip:function(X,Y){return Y<25+hy}});FX(s,hx-3,19+hy,2,3,"#ffffff")}
  else{cono(s,hx-25,35+hy,21,-.36+cw,.05,1);cono(s,hx+26,35+hy,21,.38+cw,-.1,1);cono(s,hx+1,31+hy,31,cw,.08,1);if(L){FL(s,hx+1,4+hy,12+p.s*2,4,p.c*2);FL(s,hx-32,16+hy,9+p.c*2,3,p.s*2-2);FL(s,hx+34,16+hy,9-p.s*2,3,p.c*2+2)}}
  /* placas del frente y puños sobre la orilla */
  [[44,124,13,9,-2,0],[66,127,12,7,0,0],[88,128,13,7,1,1],[110,127,12,8,2,0],[128,123,11,10,3,0]].forEach(function(q){placa(s,q[0],q[1],q[2],q[3],q[4],"as",q[5])});
  var f1=[24+p.x*.4-(td?4:0),112],f2=[146+p.x*.4+(td?4:0),112];if(wi){f1=[26+p.x-4*wi,112-44*wi];f2=[144+p.x+4*wi,112-44*wi]}else if(at){var z0=p.tr?-34:4;f1=[22+p.sh,112+z0];f2=[150+p.sh,112+z0]}else if(p.go){f1[1]-=mx(0,p.s)*7;f2[1]-=mx(0,-p.s)*7}else f1[1]=f2[1]=112-rd(.5+p.s*.5);
  [[f1,-1,x-40],[f2,1,x+41]].forEach(function(q){var f=q[0],d=q[1],ex=(q[2]+f[0])/2+d*5,ey=(88+y+f[1])/2-(wi?-4:5);T(s,q[2],88+y,ex,ey,12.5,11,"as",d<0?.1:-.05,{ink:"b"+d});T(s,ex,ey,f[0],f[1]-6,11,10.5,L?"as":"co",d<0?.05:-.12,{ink:"b"+d});if(L)LL(s,[q[2],84+y,ex-2,ey-2,f[0]+2,f[1]-12],.9,"#ff7a1f",1);punoB(s,f[0],f[1],d,ph)});
  /* cascajo que vuela con el golpe */
  if(at)for(i=0;i<10;i++){k=(p.tr?i/10*TAU:PI+.25+i*.29);var r0=p.tr?70:62+((i*7)%11)+p.f*4,qx=84+cos(k)*r0*1.06,qy=106+sin(k)*r0*(p.tr?.7:.42);PG(s,[qx-2.6,qy+1,qx-.6,qy-2.6,qx+2.6,qy-.6,qx+1.4,qy+2.4],i%3?"co":"as",i%2?3:2,{nocast:1})}}};
/* ======================= EL ENMASCARADO BUG =======================
   1 campeón con capa y máscara de escarabajo · 2 sin capa: coraza de quitina y púas · 3 máscara rota, luz debajo, élitros y patas */
function punoE(s,x,y,d,m,b){E(s,x,y,7.6,7.2,m,b||.12,{ink:"pn"+d});for(var i=0;i<3;i++)LN(s,x-3+i*3,y-5,x-3.4+i*3.1,y+.5,.42,R5(s.hex(m))[0],{on:1,onm:[m]});LN(s,x-5,y+1.6,x+4.6,y+1.8,.45,R5(s.hex(m))[0],{on:1,onm:[m]});T(s,x-4,y+3.4,x+2.6,y+3.8,2.3,2,m,.3)}
function garraE(s,x,y,an,m,l){for(var i=0;i<4;i++){var a=an+(i-1.5)*.4,x1=x+cos(a)*6,y1=y+sin(a)*6;T(s,x1,y1,x1+cos(a)*l,y1+sin(a)*l,2.7,1.8,m,.1,{ink:"g"+i});T(s,x1+cos(a)*l,y1+sin(a)*l,x1+cos(a)*(l+3),y1+sin(a)*(l+3)+1,1.4,.5,"hu",.3,{ink:"g"+i})}T(s,x+cos(an+1.6)*4,y+sin(an+1.6)*4,x+cos(an+1)*11,y+sin(an+1)*10,2.7,1.9,m,.2,{ink:"gp"});E(s,x,y,7.4,7.2,m,.12,{ink:"gm"})}
/* placa de quitina con filo claro */
function quit(s,x,y,rx,ry,an,b,k){ER(s,x,y,rx,ry,an,"qu",b,{ink:"q"+k+x});ER(s,x-rx*.12,y-ry*.2,rx*.62,ry*.42,an,"qu",b+.4,{on:1,onm:["qu"]})}
function pata3(s,x,y,d,ax,ay,bx,by,cx,cy,k){T(s,x,y,x+d*ax,y+ay,3.6,3,"qu",.05,{ink:"pt"+k});E(s,x+d*ax,y+ay,3.8,3.8,"qu",.3,{ink:"pt"+k});T(s,x+d*ax,y+ay,x+d*bx,y+by,3,1.9,"qu",.1,{ink:"pt"+k});T(s,x+d*bx,y+by,x+d*cx,y+cy,1.8,.6,"hu",.2,{ink:"pt"+k});for(var i=1;i<4;i++){var u=i/4,X=x+d*(ax+(bx-ax)*u),Y=y+ay+(by-ay)*u;LN(s,X,Y,X+d*2.6,Y-3,.6,R5(s.hex("qu"))[3])}}
M.enmascarado={w:188,h:148,ox:8,oy:10,eh:96,face:[95,48],face56:[95,45],rim:["#5aff8a","#ffb03a","#d8ff3d"],
 pal:{pi:"#bd6b3e",ma:"#35c45a",mb:"#13452f",ca:"#33235e",li:"#f02a78",tr:"#20264c",bo:"#26384c",oo:"#ffc531",vn:"#f1e6da",qu:"#286a4e",hu:"#fff0d0",oj:"#ff3d4d",al:"#7dffe0",lu:"#e8ff5a",el:"#3fbf4a"},
 pal2:{oj:"#ff8a1f",qu:"#2c6248"},pal3:{pi:"#563a66",qu:"#204a40",ma:"#2c9a4e",oj:"#eaff4a",tr:"#1c1a3c",bo:"#1f3a40",el:"#1f8a4e"},
 al:function(m){return m==="al"?.55:null},
 draw:function(s,p){var ph=p.ph,i,k,a=p.a,cx=86,wi=p.wi,at=p.at,td=p.td,tr=p.tr,hit=at&&!tr,x=cx+p.x+(hit?6:0)-wi*3,y=p.y+wi*4+(td?5:0),w=p.s,L=ph===3,G=PX.ramp(s.hex("pi"));
  /* fase 3: élitros abiertos, alas y patas */
  if(L){var oa=td?.5:tr?1.15:at?1.05:wi?.72:.88+w*.05;[-1,1].forEach(function(d){var wx=x+d*16,wy=56+y;for(k=0;k<2;k++){var an=-PI/2+d*(oa+.32+k*.42+sin(a*2+k)*.05),l=k?33:38;ER(s,wx+cos(an)*l,wy+sin(an)*l,l,8.5-k,an,"al",.1,{nol:0});LN(s,wx,wy,wx+cos(an)*l*1.9,wy+sin(an)*l*1.9,.5,"#ffffff",{on:1,onm:["al"]});LN(s,wx+cos(an)*l*.7,wy+sin(an)*l*.7,wx+cos(an+.13)*l*1.7,wy+sin(an+.13)*l*1.7,.4,"#d8fff4",{on:1,onm:["al"]})}
    var a2=-PI/2+d*oa*.72;ER(s,wx+cos(a2)*31,wy+sin(a2)*31,34,14,a2,"el",d<0?.12:0,{ink:"el"+d});LN(s,wx+cos(a2)*8,wy+sin(a2)*8,wx+cos(a2)*62,wy+sin(a2)*62,.6,"#0f5a3a",{on:1,onm:["el"]});for(k=0;k<4;k++){var r=20+k*11,o=(k%2?5:-5);F(s,wx+cos(a2)*r-sin(a2)*o,wy+sin(a2)*r+cos(a2)*o,2.2,2.2,"lu",k%2?3:4,{on:1,onm:["el"]})}
    pata3(s,x+d*20,66+y,d,30,-6+w*2-(at?8:0),42+(at?6:0),20+w*2-wi*22,(at?56:47),40-wi*30,"a"+d);pata3(s,x+d*18,78+y,d,30,8-w*2,40,32-w*2-wi*10,43+(at?6:0),50-wi*12,"b"+d)})}
  /* capa: pliegues que nacen del cuello */
  function cap(P,m,b,ik){return s.poly(P,m,function(X,Y){var q=Math.atan2(X-x,Y-(30+y));return tn(.32+.55*cos(q*13+w*.5)-(X-x)/150-(Y-40)/330+(b||0))},{ink:ik})}
  if(ph===1){var v=w*3+(at?-14:0)+wi*8+(p.go?-9:0),lf=td?8:0;cap([x-25,46+y,x-36,58+y,x-50+v*.4,84+y,x-64+v,112+lf,x-72+v*1.3,130+w*1.4,x-60+v,127-w*2,x-52+v,135,x-42+v*.8,129+w*2,x-31+v*.6,136,x-16+v*.3,130,x,134,x+16,130,x+30-v*.2,136,x+40-v*.2,129-w,x+50-v*.3,133,x+44,104,x+37,72+y,x+27,46+y],"ca",.02,"cp");
   s.poly([x-24,56+y,x-34+v*.3,86+y,x-40+v*.7,126,x-30+v*.5,132,x-14,128,x+16,127,x+28,132,x+36-v*.2,126,x+33,86+y,x+24,56+y],"li",function(X,Y){return tn(.05+.45*cos((X-x)*.32+w*.4)-(Y-60)/190)});
   LL(s,[x-72+v*1.3,130+w*1.4,x-60+v,127-w*2,x-52+v,135,x-42+v*.8,129+w*2,x-31+v*.6,136],.8,"#ffc531",1)}
  /* piernas: muslo, rodilla, bota con agujetas */
  var st=hit?13:wi?6:p.go?4:7,g1=p.go?w*6:0;[[-1,x-13,cx-18-st+g1,.06],[1,x+13,cx+20+st+(hit?6:0)-g1,-.12]].forEach(function(q){var d=q[0],fx=q[2],up=p.go?mx(0,d<0?p.c:-p.c)*5:0,kx=(q[1]+fx)/2+d*(wi||td?8:4),ky=110+y*.4-up;
   T(s,q[1],92+y,kx,ky,13.4,10,"pi",q[3],{ink:"lg"+d});ER(s,(q[1]+kx)/2-2,99+y*.7-up*.5,7,9,d*-.25,"pi",q[3]+.22,{on:1,onm:["pi"]});LN(s,(q[1]+kx)/2+d*4,95+y,kx+d*5,ky-4,.5,G[0],{on:1,onm:["pi"]});
   T(s,kx,ky+3,fx,127-up,9.4,8,"bo",q[3]+.04,{ink:"bt"+d});T(s,fx-1,131-up,fx+(d>0?9:5),132.4-up,5.4,4.4,"bo",q[3]+.1,{ink:"bt"+d});FX(s,fx-7,135.4-up,20,1.6,"#f1e6da",{on:1,onm:["bo"]});
   E(s,kx,ky,8,6.4,L||ph===2?"qu":"ma",q[3]+.1,{ink:"rd"+d});F(s,kx-1,ky-1,3,2.4,"oo",3);for(i=0;i<4;i++){LN(s,fx-3,115+i*3.6-up,fx+3,117+i*3.6-up,.45,"#f1e6da",{on:1,onm:["bo"]});LN(s,fx+3,115+i*3.6-up,fx-3,117+i*3.6-up,.45,"#ffc531",{on:1,onm:["bo"]})}});
  /* brazo de atrás */
  var B=ph>1||L;function brazo(sx,sy,ex,ey,hx,hy,d,b,open){T(s,sx,sy,ex,ey,10.6,8.6,"pi",b,{ink:"br"+d});ER(s,(sx+ex)/2-1,(sy+ey)/2-1.5,9,6.6,Math.atan2(ey-sy,ex-sx),"pi",b+.2,{on:1,onm:["pi"]});T(s,ex,ey,hx,hy,9.2,6.2,"pi",b,{ink:"br"+d});
    var ux=(hx-ex),uy=(hy-ey),l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;if(B){var mx0=ex+ux*l*.42,my0=ey+uy*l*.42,A=Math.atan2(uy,ux);for(i=0;i<3;i++){var z=.1+i*.3,px=ex+ux*l*z,py=ey+uy*l*z,sd=d*(ux*d>.3||uy<-.4?1:1);LN(s,px-uy*7*-d,py+ux*7*-d,px-uy*13*-d-ux*3,py+ux*13*-d-uy*3,1.3,R5(s.hex("hu"))[2],{nol:0})}quit(s,mx0,my0,l*.5+4,8.6,A,b,"b"+d);LN(s,mx0-ux*l*.3,my0-uy*l*.3,mx0+ux*l*.4,my0+uy*l*.4,.5,"#124a34",{on:1,onm:["qu"]})}
    else{T(s,ex+ux*l*.62,ey+uy*l*.62,ex+ux*l*.92,ey+uy*l*.92,7.2,6.8,"vn",b+.05,{ink:"vn"+d});for(i=0;i<3;i++){var q0=.64+i*.13;LN(s,ex+ux*l*q0-uy*6.4,ey+uy*l*q0+ux*6.4,ex+ux*l*(q0+.05)+uy*6.4,ey+uy*l*(q0+.05)-ux*6.4,.4,"#a88a8a",{on:1,onm:["vn"]})}}
    if(open)garraE(s,hx+ux*5,hy+uy*5,Math.atan2(uy,ux),"pi",5);else punoE(s,hx+ux*4,hy+uy*4,d,"pi",b+.08)}
  var S1=[x-29,55+y],S2=[x+30,55+y],a1,a2b;
  if(tr){a1=[x-50,58+y,x-54,30+y];a2b=[x+51,58+y,x+55,30+y]}else if(wi){a1=[x-47,66+y,x-40-wi*2,46+y];a2b=[x+36,76+y,x+18,66+y]}else if(hit){a1=[x-48,70+y,x-42,90+y];a2b=[x+42,63+y,x+56+at*4,60+y]}else if(td){a1=[x-40,76+y,x-27,100+y*.6];a2b=[x+42,76+y,x+32,100+y*.6]}
  else if(ph===1){a1=[x-50,70+y,x-27,86+y];a2b=[x+51,70+y+w,x+46,45+y+w]}else{a1=[x-49,71+y,x-46,92+y+w];a2b=[x+50,70+y,x+47,49+y+w]}
  brazo(S1[0],S1[1],a1[0],a1[1],a1[2],a1[3],-1,.02,L||wi===1);
  /* torso: dorsales, abdomen, pectorales */
  T(s,x+1,44+y,x+1,52+y,12,17,"pi",-.1);PG(s,[x-30,52+y,x-12,46+y,x+13,46+y,x+31,52+y,x+27,70+y,x+17,88+y,x+17,95+y,x-16,95+y,x-16,88+y,x-26,70+y],"pi",function(X,Y){var u=(X-x)/28;return tn(.42-u*.6-(Y-52-y)/110)},{ink:"to"});
  E(s,x-12.5,60+y,16.4,12,"pi",.2,{on:1,onm:["pi"]});E(s,x+14.5,60+y,15.4,12,"pi",.02,{on:1,onm:["pi"]});LL(s,[x-27,65+y,x-20,70+y,x-10,71.4+y,x-1,68+y],.6,G[0],1);LL(s,[x+3,68+y,x+12,71.4+y,x+22,70+y,x+28,64+y],.6,G[0],1);LN(s,x+1,50+y,x+1,68+y,.55,G[0],{on:1});F(s,x-13,67+y,1.4,1,"#7a3428",1);F(s,x+16,67+y,1.4,1,"#7a3428",1);
  for(i=0;i<3;i++){E(s,x-5,75+i*5.6+y,5.4,3.3,"pi",.2,{on:1,onm:["pi"],ink:"ab"});E(s,x+6.4,75+i*5.6+y,5,3.3,"pi",.04,{on:1,onm:["pi"],ink:"ab"})}for(i=0;i<3;i++){LN(s,x-22+i*1.6,73+i*4.4+y,x-14,75+i*4.6+y,.45,G[1],{on:1,onm:["pi"]});LN(s,x+24-i*1.6,73+i*4.4+y,x+16,75+i*4.6+y,.45,G[0],{on:1,onm:["pi"]})}
  if(ph===2){PG(s,[x-26,72+y,x+26,64+y,x+25,70+y,x-24,78+y],"vn",gr(x-26,0,x+26,0,4,1),{on:1,onm:["pi"]});PG(s,[x-23,80+y,x+21,73+y,x+20,79+y,x-20,86+y],"vn",gr(x-26,0,x+26,0,3,1),{on:1,onm:["pi"]});F(s,x-8,75+y,4,2.4,"#d8283a",2,{on:1,onm:["vn"]})}
  if(L){[["#8aa818",1.4],["#eaff4a",.6]].forEach(function(c){LL(s,off([-3,52,3,58,-2,64,2,70,-6,78,-3,86],x,y),c[1],c[0],1);LL(s,off([3,58,14,56,20,62],x,y),c[1],c[0],1);LL(s,off([-2,64,-13,62,-20,66],x,y),c[1],c[0],1);LL(s,off([2,70,12,78,10,86],x,y),c[1],c[0],1)})}
  /* calzón y cinturón de campeón */
  PG(s,[x-17,90+y,x+18,90+y,x+22,99+y,x+9,106+y,x+1,109+y,x-8,106+y,x-21,99+y],"tr",gr(x-20,0,x+22,0,3,0),{ink:"cz"});PG(s,[x-14,95+y,x-6,97+y,x-10,100+y,x-5,103+y,x-13,101+y,x-11,98+y],"ma",3,{on:1,onm:["tr"]});
  PG(s,[x-19,85+y,x+20,85+y,x+20,93+y,x-19,93+y],"mb",gr(x-19,0,x+20,0,3,1),{ink:"ci"});E(s,x-12.6,89+y,5,5.4,"oo",.05,{ink:"c1"});E(s,x+14.4,89+y,4.6,5.2,"oo",-.1,{ink:"c2"});E(s,x+1,90+y,11.4,9.6,"oo",.16,{ink:"c3"});E(s,x+1,90+y,8,6.4,"oo",-.35);
  /* escarabajo grabado en la hebilla */E(s,x+1,91+y,3.8,4.2,"oj",.25,{ink:"c4"});LN(s,x+1,87+y,x+1,95+y,.4,"#5a0f24",{on:1});[-1,1].forEach(function(d){LN(s,x+1+d*4,89+y,x+1+d*6.4,87+y,.5,"#8a4a12");LN(s,x+1+d*4,92.4+y,x+1+d*6.4,94.4+y,.5,"#8a4a12")});
  /* hombreras */
  if(ph===1){E(s,S1[0]-1,S1[1]-1,12,11,"pi",.2,{ink:"d1"});E(s,S2[0]+1,S2[1]-1,12,11,"pi",.04,{ink:"d2"});LN(s,S1[0]-7,S1[1]+7,S1[0]+3,S1[1]+4,.45,G[1],{on:1});
   /* broche y cuello alto de la capa */[-1,1].forEach(function(d){PG(s,[x+d*8,48+y,x+d*27,48+y,x+d*30,37+y,x+d*22,20+y,x+d*14,34+y],"ca",gr(x+d*8,40+y,x+d*30,30+y,d<0?2:1,d<0?4:2),{ink:"cu"+d});PG(s,[x+d*8,48+y,x+d*20,46+y,x+d*21,26+y,x+d*13,36+y],"li",d<0?3:2,{nol:1});LL(s,[x+d*30,37+y,x+d*22,20+y],.6,"#ffc531",1);PG(s,[x+d*6,46+y,x+d*30,47+y,x+d*34,53+y,x+d*18,53+y],"ca",d<0?3:2,{ink:"cv"+d})});
   LL(s,[x-20,51+y,x-8,55+y,x+1,56+y,x+10,55+y,x+22,51+y],1,"#ffc531");E(s,x-20,50+y,4,4,"oo",.3);E(s,x+22,50+y,4,4,"oo",.1);F(s,x-20,50+y,1.6,1.6,"oj",3);F(s,x+22,50+y,1.6,1.6,"oj",3)}
  else{[[S1,-1,.1],[S2,1,-.05]].forEach(function(q){var z=q[0],d=q[1];[[-.2,17],[.35,19],[.9,16]].forEach(function(t){var an=-PI/2+d*t[0]*1.1;PG(s,[z[0]+cos(an-.32)*9,z[1]+sin(an-.32)*9,z[0]+cos(an)*(t[1]+3),z[1]-2+sin(an)*(t[1]+3),z[0]+cos(an+.32)*9,z[1]+sin(an+.32)*9],"hu",d<0?3:2,{ink:"pu"+d+t[0]})});quit(s,z[0]+d,z[1],14,11,d*.45,q[2],"h"+d);LN(s,z[0]-8,z[1]+4,z[0]+9,z[1]+5,.5,"#124a34",{on:1,onm:["qu"]})})}
  /* brazo de enfrente */
  brazo(S2[0]+2,S2[1]+2,a2b[0],a2b[1],a2b[2],a2b[3],1,.05,hit||L||tr);if(ph===1)E(s,S2[0]+2,S2[1],10.6,9.4,"pi",.14);else quit(s,S2[0]+2,S2[1]-1,13,10,.45,0,"hh");
  /* cabeza */
  var hx=x+1+(hit?6:0)-wi*2+(td?2:0),hy=31+y+(td?9:0)+wi*3;T(s,x+1,46+y,hx,hy+8,9.4,9,L?"pi":"pi",-.12);
  /* agujetas de la máscara */if(!L)for(i=0;i<2;i++)TB(s,[hx-10,hy+2,2,hx-17,hy+4+i*4+w,1.6,hx-24-(p.go?4:0),hy+3+i*7-w*2,1],"li",.1);
  /* antenas articuladas */
  [[-1,0],[1,.8]].forEach(function(q){var d=q[0],an=sin(a+q[1])*2.4,brk=L&&d>0;if(brk){TB(s,[hx+7,hy-11,2.4,hx+13,hy-19,2,hx+18,hy-18,1.2],"mb",.2);return}var P=[hx+d*6,hy-11,2.6,hx+d*11,hy-20,2.2,hx+d*17+an*.5-(at?5:0),hy-28+(td?5:0),2,hx+d*25+an-(at?9:0),hy-31+ab(an)*.4+(td?11:0),1.7,hx+d*31+an*1.3-(at?12:0),hy-26+an*d*.6+(td?14:0),1.3];TB(s,P,"ma",.1,{ink:"an"+d});for(k=3;k<12;k+=3)F(s,P[k],P[k+1],2.2,2.2,"mb",3,{nol:0});E(s,P[12],P[13],3.4,3.4,"lu",.4)});
  E(s,hx,hy,14,15.4,"ma",.14,{ink:"hd"});PG(s,[hx-11,hy+6,hx+12,hy+6,hx+9,hy+15,hx+4,hy+18,hx-3,hy+18,hx-8,hy+15],"ma",gr(hx-10,0,hx+12,0,3,1),{ink:"hd"});
  /* casco: cresta y costura */
  PG(s,[hx-3.4,hy-15.6,hx+4,hy-15.6,hx+5.6,hy-4,hx+.6,hy+4,hx-4.6,hy-4],"mb",gr(hx-5,0,hx+6,0,3,1),{on:1,onm:["ma"]});LN(s,hx+.4,hy-15,hx+.4,hy-1,.5,"#ffc531",{on:1});
  /* ojos de insecto: gota con panal */
  [[-1,.02],[1,0]].forEach(function(q){var d=q[0],hid=L&&d>0;if(hid)return;var P=[hx+d*2,hy+3.6,hx+d*5,hy-3.6,hx+d*13.6,hy-8.4,hx+d*14.6,hy-1,hx+d*9.6,hy+5.4];PG(s,off(P,0,0),"#1a0f2c",1,{ink:"oe"+d});var P2=[hx+d*3.8,hy+2.6,hx+d*6,hy-2.2,hx+d*12.4,hy-6,hx+d*12.8,hy-1.2,hx+d*9,hy+3.8];
   if(p.eye==="c"){LN(s,hx+d*4,hy+1,hx+d*12,hy-3,.7,s.hex("oj"));return}PG(s,P2,"oj",gr(hx+d*4,hy-6,hx+d*12,hy+4,4,2),{nol:1});if(p.eye==="t"){PG(s,[hx+d*2,hy-9,hx+d*15,hy-9,hx+d*15,hy-1.4,hx+d*2,hy+1.4],"ma",d<0?2:1,{on:1,onm:["oj","#1a0f2c"]});return}
   for(k=0;k<3;k++)LN(s,hx+d*(5.4+k*2.6),hy-6,hx+d*(3.8+k*2.8),hy+4,.35,R5(s.hex("oj"))[1],{on:1,onm:["oj"]});F(s,hx+d*8.4+(p.lk||0),hy-1.6,1.8,1.6,"#fffbe8",4)});
  if(ph===2){LL(s,[hx+5,hy-15,hx+8,hy-9,hx+4,hy-5,hx+9,hy],.6,"#0f3a28",1);F(s,hx+9,hy-1.4,3.4,2.8,"#1a0f2c",0);F(s,hx+9.4,hy-1.2,1.5,1.6,"#fffbe8",4)}
  /* fase 3: media máscara menos y la luz de abajo */
  if(L){PG(s,[hx+2,hy-16,hx+5,hy-9,hx+1,hy-4,hx+4,hy+2,hx+1,hy+8,hx+6,hy+13,hx+4,hy+18,hx+11,hy+15,hx+15,hy+5,hx+15,hy-6,hx+10,hy-13],"lu",function(X,Y){return tn(.75-(X-hx)/22-(Y-hy)/60)},{ink:"lz"});LL(s,[hx+2,hy-16,hx+5,hy-9,hx+1,hy-4,hx+4,hy+2,hx+1,hy+8,hx+6,hy+13,hx+4,hy+18],.7,"#ffffff",1);
   F(s,hx+9,hy-1.6,4.8,5.4,"#3a5a10",0);if(p.eye==="c")FX(s,hx+6,hy-1,7,1.4,"#ffffff");else{F(s,hx+9.4,hy-1.6,3.4,p.eye==="t"?1.8:3.8,"#ff4fd8",3);F(s,hx+9.8,hy-2,1.4,1.6,"#ffffff",4)}LL(s,[hx+12,hy+6,hx+9,hy+9,hx+13,hy+11],.6,"#6a8a14",1);
   [[17,-12],[21,-4],[19,6]].forEach(function(q,j){var z=(p.f+j*2)%6;PG(s,[hx+q[0]+z*.4,hy+q[1]-z*.6,hx+q[0]+4+z*.4,hy+q[1]-2-z*.6,hx+q[0]+3+z*.4,hy+q[1]+2-z*.6],"ma",3-j%2)})}
  /* boca: quijada humana y mandíbulas de tela o de verdad */
  F(s,hx+.6,hy+11,6.4,(at||wi)?5.4:3.8,"pi",2,{nol:0,on:0});if(at||tr){F(s,hx+.8,hy+11.4,4.8,4,"#3a0f24",1);FX(s,hx-3,hy+8.2,7.6,1.8,"#fff6e6",{on:1});FX(s,hx-2,hy+14,5.6,1.2,"#e8d4c8",{on:1})}else{FX(s,hx-3.4,hy+10,8.4,1.6,td?"#3a0f24":"#fff6e6");FX(s,hx-3.4,hy+11.6,8.4,.9,"#5a2430");LN(s,hx-3,hy+15,hx+4,hy+15,.5,G[1],{on:1})}
  if(L)[-1,1].forEach(function(d){var o=at||tr?4:0;TB(s,[hx+d*8,hy+9,2.6,hx+d*(12+o),hy+15,2.2,hx+d*(6+o),hy+21,.8],"hu",.2,{ink:"mn"+d})});
  else[-1,1].forEach(function(d){PG(s,[hx+d*13,hy+5,hx+d*8,hy+7,hx+d*7,hy+12,hx+d*3.4,hy+16.4,hx+d*8.4,hy+15.4,hx+d*12.4,hy+11],"mb",d<0?3:1,{on:1,onm:["ma","pi"]})});
  /* estela del golpe */
  if(hit)for(i=0;i<4;i++)LN(s,a2b[2]-20-i*7,44+i*9+y,a2b[2]-2+i,46+i*8.6+y,.6,i%2?"#ffffff":s.hex("lu"),{nocast:1});
  if(td)for(i=0;i<2;i++)F(s,hx+16+i*3,hy-8+((p.f*3+i*6)%14),1.2,1.8,"#9fe8ff",4)}};
/* ======================= LA PIÑATOTA GLITCH =======================
   1 estrella de siete picos de papel de china con cara de cartón · 2 reventada: palo clavado y dulces · 3 por dentro es código */
/* pico de papel: tiras con flecos que se enciman de la punta hacia adentro */
function pico(s,cx,cy,an,r0,r1,w0,cs,ph,o){o=o||{};var c=cos(an),n=sin(an),L=r1-r0,N=o.n||6,bw=L/N,li=(-.52*-n)+(-.62*c),le=(-.52*c)+(-.62*n);for(var k=(o.t||N)-1;k>=0;k--)(function(k){var u0=r0+k*bw,u1=u0+bw,m=cs[k%cs.length];
  s.fill(function(X,Y){var dx=X-cx,dy=Y-cy,u=dx*c+dy*n,v=-dx*n+dy*c;if(u<u0)return false;var f=(u-u0)/bw,w=w0*(1-(u-r0)/L*.93)+1.4+f*1.5;if(ab(v)>w)return false;var z=(((v+ph+k*1.7)%5)+5)%5;return u<u1+(k===N-1?0:3.4)-ab(z-1.8)*1.7},[mn(cx+c*r0,cx+c*(r1+4))-w0-6,mn(cy+n*r0,cy+n*(r1+4))-w0-6,mx(cx+c*r0,cx+c*(r1+4))+w0+6,mx(cy+n*r0,cy+n*(r1+4))+w0+6],m,function(X,Y){var dx=X-cx,dy=Y-cy,u=dx*c+dy*n,v=-dx*n+dy*c,f=(u-u0)/bw,w=w0*(1-(u-r0)/L*.93)+3,l=cl(v/w,-1,1),z=(((v+ph+k*1.7)%5)+5)%5;return tn(li*l*1.1+.5*Math.sqrt(1-l*l)+le*.18+.12+(f<.22?-.42:f>.62?.2:0)+(z<.8&&f>.35?-.42:0)+(o.b||0))},{ink:(o.k||"p")+k})})(k)}
/* serpentinas de la punta */
function borla(s,x,y,an,n,l,a,cs){for(var i=0;i<n;i++){var q=an+(i-(n-1)/2)*.42,x1=x+cos(q)*l*.5,y1=y+sin(q)*l*.5+1,x2=x+cos(q)*l+sin(a+i*1.4)*3,y2=y+sin(q)*l+5+cos(a+i)*1.5;TB(s,[x,y,1.5,x1,y1,1.5,x2,y2,.9],cs[i%cs.length],i%2?.25:0,{ink:"bo"+i})}}
function dulce(s,x,y,m,k,r){r=r||3;if(k===1){LN(s,x,y,x+2,y+7,.7,"#fff0dc",{nol:0});E(s,x,y,r+.8,r+.8,m,.2,{ink:"d"+x});s.dots([x-1,y-1,x+1,y+1,x+1,y-1],"#ffffff");return}
 PG(s,[x-r,y,x-r-3.4,y-2.6,x-r-2.8,y+2.8],m,3,{ink:"d"+x});PG(s,[x+r,y,x+r+3.4,y-2.6,x+r+2.8,y+2.8],m,1,{ink:"d"+x});E(s,x,y,r+.4,r,m,.2,{ink:"d"+x});FX(s,x-.5,y-r+.6,1.2,r*2-1.4,"#fff4e4",{on:1,onm:[m]})}
M.pinatota={w:188,h:154,ox:8,oy:12,eh:104,face:[94,85],face56:[94,84],rim:["#ffd23c","#ff7ad8","#3dffb0"],
 pal:{r:"#ff3f86",y:"#ffcc33",c:"#25c9e6",g:"#45d468",o:"#ff8426",v:"#9a4df0",b:"#fff1dc",ca:"#c8935a",cb:"#8a5a34",cu:"#d8b06a",ba:"#c0603a",nk:"#1c1238",dv:"#33265a",pa:"#b9824e",ne:"#e9e2d6"},
 pal3:{r:"#e02c8a",v:"#7a35e0",ca:"#a87850"},
 draw:function(s,p){var ph=p.ph,i,j,k,a=p.a,wi=p.wi,at=p.at,td=p.td,tr=p.tr,L=ph===3,hit=at&&!tr,cx=86+p.x+(hit?3:0),cy=72+p.y+(td?5:0)-wi*2,tw=p.s*.025-wi*.2+(hit?.16:0)+(p.go?p.s*.07:0),CO=[["dv","r"],["dv","y"],["dv","c"],["dv","g"],["dv","v"],["dv","o"],["dv","c"]],R1=(td?55:wi?52:60)+at*6,gap=L?10+p.s*1.5+at*5:0,tip=[];
  if(L)CO=[["nk","r","nk"],["nk","y","nk"],["nk","c","nk"],["nk","g","nk"],["nk","v","nk"],["nk","o","nk"],["nk","c","nk"]];
  /* cuerda reventada que cuelga */
  function pos(i){var an=-PI/2+i*TAU/7+tw+sin(a+i*1.9)*.02,R=R1;if(td)an+=cos(an)*.16;if(i===3||i===4){an=(i===3?1.13:2.01)+p.s*.008;R=R1+1;if(p.go){R-=mx(0,(i===3?1:-1)*p.s)*10}else if(!td)R=61}return[an,R]}
  /* orden: atrás los de arriba, al frente las patas */
  [0,1,6,2,5,3,4].forEach(function(i){var q=pos(i),an=q[0],R=q[1],ox=cx+(L?cos(an)*gap*.5:0),oy=cy+(L?sin(an)*gap*(i===3||i===4?-.1:.5):0),w=i===3||i===4?16:15,o={k:"p"+i,b:i===1||i===2||i===3?-.08:.06},R2=R;
   if(ph===2&&i===1){o.t=4}if(ph===2&&i===5){an+=.42+p.s*.05}
   pico(s,ox,oy,an,L?28:19,R2,w,CO[i],p.s*1.2+i,o);var tx=ox+cos(an)*R2,ty=oy+sin(an)*R2;tip[i]=[tx,ty,an];
   if(ph===2&&i===1){/* pico roto: rollo de cartón y periódico */var r9=19+41*4/6+1,X=ox+cos(an)*r9,Y=oy+sin(an)*r9;ER(s,X,Y,4,8.4,an,"cb",.1,{ink:"rt"});ER(s,X+1,Y-.6,2.4,6,an,"nk",0);for(j=0;j<4;j++){var z=an-.7+j*.42;PG(s,[X+cos(z)*3-sin(an)*(j-1.5)*4,Y+sin(z)*3+cos(an)*(j-1.5)*4,X+cos(z)*11-sin(an)*(j-1.5)*4,Y+sin(z)*11+cos(an)*(j-1.5)*4,X+cos(z)*4-sin(an)*(j-.5)*4,Y+sin(z)*4+cos(an)*(j-.5)*4],j%2?"ne":"ca",3-j%2)}}
   else if(i===3||i===4){borla(s,tx,ty,PI/2,5,8,a+i,["y","r","c","b","o"])}
   else borla(s,tx,ty,an,4,11+at*3,a+i*1.3,["y","c","r","g"]);
   if(L)for(j=0;j<5;j++){var u=30+hz(i,j)*(R2-34),vv=(hz(j,i+3)-.5)*10*(1-u/70);FX(s,ox+cos(an)*u-sin(an)*vv,oy+sin(an)*u+cos(an)*vv,2+j%3,1,["#3dff9a","#2cf5ff","#ff4fd8"][(j+(p.f|0))%3],{on:1,onm:["nk"]})}});
  var t0=tip[0];if(!L){CV(s,t0[0],t0[1]-1,t0[0]-24+p.s*2,t0[1]-14,t0[0]-31+p.s*4,t0[1]+15,1.9,1.7,"cu",.15,{ink:"cu"},10);for(i=0;i<4;i++)LN(s,t0[0]-31+p.s*4,t0[1]+15,t0[0]-35+i*2.6+p.s*5,t0[1]+21,.5,"#d8b06a",{nol:0});E(s,t0[0],t0[1],3.6,3,"cu",.3,{ink:"nu"})}
  /* cuerpo redondo en hileras */
  var R=29;if(!L){for(j=8;j>=0;j--)(function(j){var y0=cy-R+j*6.7,m=["dv","r","dv","r","dv","r","dv","r","dv"][j];s.fill(function(X,Y){var dx=X-cx,dy=Y-cy,z=(((X+p.s*1.2+j*2)%4)+4)%4;return dx*dx+dy*dy<R*R&&Y>=y0-1&&Y<y0+9.4-ab(z-2)*1.5},[cx-R,y0-2,cx+R,y0+11],m,function(X,Y){var nx=(X-cx)/R,ny=(Y-cy)/R,z=(((X+p.s*1.2+j*2)%4)+4)%4,f=(Y-y0)/7;return tn(-.52*nx-.62*ny+.58*Math.sqrt(mx(0,1-nx*nx-ny*ny))+(f<.25?-.4:f>.7?.18:0)+(z<.9&&f>.4?-.4:0))},{ink:"ba"+j})})(j)}
  else{E(s,cx,cy,R,R,"nk",.02,{ink:"co"});for(j=0;j<11;j++){var yy=cy-24+j*4.6,hw=Math.sqrt(mx(0,26*26-pw(yy-cy,2))),xx=cx-hw+2;for(k=0;xx<cx+hw-3&&k<7;k++){var wd=2+Math.floor(hz(j+p.f*.5,k)*7);if(xx+wd>cx+hw-1)break;FX(s,xx,yy,wd,1.6,["#3dff9a","#2cf5ff","#ff4fd8","#1f8a5a"][Math.floor(hz(k+j*3,2+Math.floor(p.f/2))*4)],{on:1,onm:["nk"]});xx+=wd+2}}}
  /* cara de cartón: recorte torcido, canto acanalado, cinta y grapas */
  var fx=cx+(hit?3:0),fy=cy+1+(td?3:0),fk=p.s*.01;
  function cara(P,cl2,ik){PG(s,off(P,fx+1.4,fy+2.2),"cb",1,{ink:ik,clip:cl2});PG(s,off(P,fx,fy),"ca",function(X,Y){return tn(.52-(X-fx)/58-(Y-fy)/62)},{ink:ik,clip:cl2})}
  var FP=[-24,-13,-15,-20,-3,-18.4,8,-20.4,19,-16,25,-8,23,4,25,12,15,19,4,17.6,-6,20,-18,17,-24,9,-22,-1];
  if(!L)cara(FP,null,"fa");else{/* solo queda media cara */var zz=function(X,Y){var y=Y-fy;return X<fx+1+4*(ab(((y+40)%10)/5-1)-.5)};var ox0=fx,oy0=fy;fx-=3;fy-=1+p.c;cara(FP,zz,"fa");fx=ox0;fy=oy0}
  for(i=0;i<9;i++)FX(s,fx-20+i*5,fy+16.4+ab(i-4)*-.2,1.4,1.6,"#6a4226",{on:1,onm:["ca"]});
  [[-13,1],[13,-1]].forEach(function(q){var ex=fx+q[0],ey=fy-4,d=q[1];if(L&&d<0){/* ojo de código */F(s,ex-1,ey+.5,7.6,7.6,"#050210",0);if(p.eye==="c")FX(s,ex-6,ey+1,11,2,"#3dff9a");else{FX(s,ex-6,ey-4+(p.eye==="t"?4:0),10,p.eye==="t"?4:9,"#3dff9a");FX(s,ex-4,ey-2+(p.eye==="t"?2:0),6,p.eye==="t"?2:5,"#eafff4");FX(s,ex-2+(p.lk||0)*2,ey-1+(p.eye==="t"?1:0),3,3,"#08301c")}return}
   var P=d>0?[ex-7,ey-6.4,ex+7.4,ey+.4,ex+5.4,ey+5.6,ex-3,ey+6.4,ex-8,ey+1]:[ex+7,ey-6.4,ex-7.4,ey+.4,ex-5.4,ey+5.6,ex+3,ey+6.4,ex+8,ey+1];if(p.eye!=="m"&&p.eye!=="t")P[1]=ey-6.4,P[3]=ey-2.4;PG(s,P,"nk",1,{ink:"oj"+d});LL(s,[P[0],P[1],P[2],P[3]],.6,"#f0cf9a",1,["ca"]);
   if(p.eye==="c")FX(s,ex-4,ey+1.6,8,1.4,"#ffe45a");else{var c0=L?"#ff4fd8":"#ffe45a";F(s,ex+(p.lk||0),ey+1.6,3.9,p.eye==="t"?1.7:3.5,c0,3);if(p.eye!=="t"){F(s,ex+(p.lk||0),ey+1.4,2,1.9,"#fffbe0",4);s.fill(function(X,Y){return d>0?Y<ey-6.4+(X-ex+7)*(p.eye==="m"?.47:.28)+1:Y<ey-6.4+(ex+7-X)*(p.eye==="m"?.47:.28)+1},[ex-8,ey-8,ex+8,ey+3],"ca",flat(2),{on:1,onm:[c0,"#fffbe0"]})}}});
  /* boca recortada con dientes de cartón */
  var mo=at||tr?6.5:wi?1.4:td?2:3.4,my=fy+9;PG(s,[fx-13,my-3,fx+14,my-3,fx+11,my+mo+1,fx,my+mo+3,fx-10,my+mo+1],"nk",1,{ink:"bo"});F(s,fx+1,my+mo*.7,8,mo*.5,L?"#1f8a5a":"#c8246a",2,{on:1,onm:["nk"]});for(i=0;i<5;i++)PG(s,[fx-12+i*5,my-3.4,fx-7+i*5,my-3.4,fx-9.5+i*5,my+.6+mo*.12],L&&i>2?"#3dff9a":"ca",i<3?4:3,{nol:1});if(mo>3)for(i=0;i<4;i++)PG(s,[fx-9+i*5,my+mo+2.6,fx-4+i*5,my+mo+2.6,fx-6.5+i*5,my+mo-1.4],L&&i>1?"#3dff9a":"ca",2,{nol:1});
  if(!L){/* grapas y cinta */[[-20,3],[-20,7],[21,2]].forEach(function(q){FX(s,fx+q[0],fy+q[1],3,1,"#f4f6ff");FX(s,fx+q[0],fy+q[1]+1,3,1,"#6a4a4a")});PG(s,off([12,-19,18,-22,24,-12,18,-10],fx,fy),"ne",3,{ink:"ci"});F(s,fx-19,fy+6.4,0,0,"r",3)}
  F(s,fx-18.5,fy+7,3,2.2,"r",3,{on:1,onm:["ca"]});F(s,fx+19,fy+7,2.6,2.2,"r",2,{on:1,onm:["ca"]});
  if(ph===2){/* palo clavado, grieta y dulces */
   var b0=[cx+15,cy-19],b1=[cx+50,cy-58];for(i=0;i<8;i++){var u0=i/8,u1=(i+1)/8;T(s,b0[0]+(b1[0]-b0[0])*u0,b0[1]+(b1[1]-b0[1])*u0,b0[0]+(b1[0]-b0[0])*u1,b0[1]+(b1[1]-b0[1])*u1,3.5,3.5,["r","b","c","b","y","b","g","b"][i],.15,{ink:"pl"})}borla(s,b1[0],b1[1],-.7,4,10,a,["r","y","c","g"]);
   PG(s,[b0[0]-9,b0[1]+3,b0[0]-3,b0[1]-4,b0[0]+2,b0[1]-1,b0[0]+9,b0[1]-3,b0[0]+6,b0[1]+4,b0[0]+1,b0[1]+3,b0[0]-3,b0[1]+7],"nk",1);LL(s,[b0[0]-2,b0[1]+4,b0[0]-6,b0[1]+11,b0[0]-1,b0[1]+16,b0[0]-4,b0[1]+21],.8,"#4a2a1c",1);
   PG(s,[cx-20,cy+20,cx-10,cy+17,cx+3,cy+20,cx+16,cy+17,cx+20,cy+23,cx+9,cy+33,cx-10,cy+34],"nk",1,{ink:"pz"});E(s,cx,cy+25,13,6,"ba",-.1,{on:1,onm:["nk"]});PG(s,[cx-20,cy+20,cx-10,cy+17,cx-12,cy+23],"ca",3);PG(s,[cx+6,cy+19,cx+16,cy+17,cx+12,cy+24],"ca",2);
   var mt=["y","r","c","g","o","v"];for(i=0;i<7;i++){k=((p.f/6+i/7)%1);dulce(s,cx-9+i*3+((i*5)%4),cy+25+k*30,mt[i%6],i%4===3?1:0,2.8)}
   for(j=2;j>=0;j--)for(i=0;i<7-j*2;i++)dulce(s,86-24+j*8+i*8+(j%2)*1.5,136-j*5.4+((i+j)%2),mt[(i*2+j)%6],(i+j)%4===2?1:0,3.2)}
  if(L){for(i=0;i<12;i++){var q=i/12*TAU+hz(i,1),rr=42+hz(i,5)*26+p.s*2,sz=2+(i%3);FX(s,cx+cos(q)*rr,cy+sin(q)*rr*.92,sz,sz,["#3dff9a","#2cf5ff","#ff4fd8"][i%3])}}
  if(hit)for(i=0;i<8;i++){q=-1.2+i*.32;dulce(s,cx+4+cos(q)*(62+p.f*4),cy+4+sin(q)*(50+p.f*3),["y","r","c","g","o"][i%5],i%3===1?1:0,2.6)}},
 /* rebanadas corridas: la imagen falla por renglones enteros */
 post:function(cv,p){if(p.ph<3)return cv;var v=document.createElement("canvas"),g,w=cv.width,h=cv.height,y=0,i=0;v.width=w;v.height=h;g=v.getContext("2d");while(y<h){var b=5+Math.floor(hz(i,p.f+7)*13),q=hz(i+3,p.f+p.at*5),d=q>.8?4:q<.14?-4:q>.68?1:0;g.drawImage(cv,0,y,w,mn(b,h-y),d,y,w,mn(b,h-y));y+=b;i++}return v}};
/* ======================= ANTENÓN =======================
   1 titán de torres con tele vieja por cabeza · 2 plato gigante de respaldo y rayos de señal · 3 tele reventada, cuatro patas y teles esclavas */
function celosia(s,x1,y1,x2,y2,w1,w2,n,b,ik,m1,m2){m1=m1||"ro";m2=m2||"tz";var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,i;function q(u,d){var w=(w1+(w2-w1)*u)*d;return[x1+dx*u+nx*w,y1+dy*u+ny*w]}
 for(i=0;i<n;i++){var u=i/n,v=(i+1)/n,A=q(u,-1),B=q(v,1),D=q(u,1),G=q(v,-1);T(s,A[0],A[1],B[0],B[1],.9,.9,"ac",-.1,{ink:ik});T(s,D[0],D[1],G[0],G[1],.9,.9,"ac",.15,{ink:ik});T(s,G[0],G[1],B[0],B[1],1.1,1.1,"ac",.2,{ink:ik})}
 for(i=0;i<n;i++){u=i/n;v=(i+1)/n;[-1,1].forEach(function(d){var a=q(u,d),c=q(v,d);T(s,a[0],a[1],c[0],c[1],2.2,2.2,i%2?m2:m1,b+(d*nx<0?.15:-.12),{ink:ik})})}}
/* plato parabólico: canto claro, cuenco con luz invertida, costillas y foco */
function plato(s,x,y,rx,ry,an,k,on,r9){ER(s,x+cos(an)*-2.4,y+sin(an)*-2.4+1.2,rx,ry,an+PI/2,"ac",-.2,{ink:"pk"+k});ER(s,x,y,rx,ry,an+PI/2,"bl",.3,{ink:"pk"+k});var c=cos(an+PI/2),n=sin(an+PI/2);s.fill(function(X,Y){var dx=X-x,dy=Y-y,u=(dx*c+dy*n)/(rx-2),v=(-dx*n+dy*c)/(ry-1.8);return u*u+v*v<=1},[x-rx,y-rx,x+rx,y+rx],"pt",function(X,Y){var dx=(X-x)/rx,dy=(Y-y)/rx;return tn(.32+dx*.75+dy*.7)},{nocast:1});
 for(var i=0;i<8;i++){var q=i/8*TAU,u=cos(q)*(rx-2.4),v=sin(q)*(ry-2);LN(s,x,y,x+u*c-v*n,y+u*n+v*c,.4,R5(s.hex("pt"))[i%2?1:0],{on:1,onm:["pt"]})}
 var fx=x+cos(an)*r9,fy=y+sin(an)*r9;[-.7,0,.7].forEach(function(t){var u=t*(rx-3);T(s,x+u*c,y+u*n,fx,fy,.8,.8,"ac",.2,{ink:"fo"+k})});E(s,fx,fy,3.4,3.4,"ro",.2,{ink:"fo"+k});F(s,fx,fy,1.9,1.9,on,4)}
function cableA(s,x1,y1,x2,y2,cu,m,r){return CV(s,x1,y1,(x1+x2)/2,mx(y1,y2)+cu,x2,y2,r||1.5,r||1.5,m||"ng",.25,{ink:"cb"+x1},9)}
/* mano: antena yagi */
function yagi(s,x1,y1,x2,y2,k){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;T(s,x1,y1,x2,y2,1.7,1.3,"bl",.1,{ink:"ya"+k});for(var i=0;i<6;i++){var u=.12+i*.17,w=11-i*1.3,X=x1+dx*u,Y=y1+dy*u;T(s,X-nx*w,Y-ny*w,X+nx*w,Y+ny*w,1.1,1.1,i%2?"ro":"ac",.2,{ink:"yb"+k+i})}E(s,x2,y2,2.4,2.4,"cy",.5)}
function tele(s,x,y,w,h,p,ph,ey){/* mueble de madera, bisel, bulbo y perillas */
 PG(s,[x-w,y-h+3,x-w+3,y-h,x+w-3,y-h,x+w,y-h+3,x+w,y+h-3,x+w-3,y+h,x-w+3,y+h,x-w,y+h-3],"ma",function(X,Y){return tn(.45-(X-x)/w*.42-(Y-y)/h*.35+(Math.floor(Y*.5+sin(X*.16)*1.4)%4===0?-.3:0))},{ink:"tv"});RC(s,x-w+2,y+h-1,6,4,"ng",.2);RC(s,x+w-8,y+h-1,6,4,"ng",0);
 PG(s,[x-w+3,y-h+4,x+w-3,y-h+4,x+w-3,y+h-4,x-w+3,y+h-4],"bs",gr(x-w,y-h,x+w,y+h,3,1),{nol:1});
 var sx=x-6.4,sw=w-10.4,sh=h-6.4;s.fill(function(X,Y){var u=(X-sx)/(sw+1.6),v=(Y-y)/(sh+1.6);return pw(ab(u),4)+pw(ab(v),4)<1},[sx-w,y-h,sx+w,y+h],"ng",flat(0),{ink:"bz"});s.fill(function(X,Y){var u=(X-sx)/sw,v=(Y-y)/sh;return pw(ab(u),4)+pw(ab(v),4)<1},[sx-w,y-h,sx+w,y+h],"pz",function(X,Y){var u=(X-sx)/sw,v=(Y-y)/sh;return((Y|0)%3===0?0:1)+(u*u+v*v<.45?1:0)},{nol:1});
 E(s,x+w-7.6,y-h+10,3.6,3.6,"ac",.2,{ink:"k1"});FX(s,x+w-8,y-h+7.4,1.2,3,"#2a2140");E(s,x+w-7.6,y-h+19,3,3,"ac",.1,{ink:"k2"});FX(s,x+w-8.4,y-h+17.4,2.4,1.2,"#2a2140");for(var i=0;i<4;i++)FX(s,x+w-11,y+h-13+i*2.4,7,1.2,"#6a4a4a");
 return[sx,sw,sh]}
M.antenon={w:184,h:158,ox:8,oy:14,eh:104,face:[88,52],face56:[88,52],rim:["#2cf5ff","#ffe45a","#ff4a5e"],
 pal:{ro:"#e2433a",bl:"#cfd4ea",tz:"#4a5482",ac:"#7883b0",pt:"#727da8",ng:"#2f2947",ma:"#9a4e34",bs:"#574d68",pz:"#1b5a7a",cy:"#4af4ff",ca:"#46537f",cb:"#d8a13a",am:"#ffc531",ce:"#a9a0a6"},
 pal2:{pz:"#235a5a",cy:"#ffe45a"},pal3:{ro:"#c8283f",bl:"#c8b8d0",pz:"#5a1230",cy:"#ff5068",pt:"#4e4468",ma:"#4a2834",ca:"#332a4a",bs:"#40344c"},
 al:function(m){return m==="sg"?.6:null},
 draw:function(s,p){var ph=p.ph,i,k,a=p.a,wi=p.wi,at=p.at,td=p.td,tr=p.tr,hit=at&&!tr,L=ph===3,w=p.s,cx=84,x=cx+p.x,y=8+p.y+wi*3+(td?4:0),NE=s.hex("cy"),bk=p.f%2;s.pal.sg=NE;
  /* plato gigante de respaldo */
  if(ph>=2){var gy=46+y;ER(s,x+3,gy+2,54,50,0,"ac",-.25,{ink:"g0"});E(s,x,gy,54,50,"ac",.18,{ink:"g0"});s.fill(function(X,Y){var u=(X-x)/50.5,v=(Y-gy)/46.5;return u*u+v*v<1},[x-52,gy-50,x+52,gy+50],"pt",function(X,Y){var u=(X-x)/50,v=(Y-gy)/46,r=Math.sqrt(u*u+v*v);return cl((tn(.2+u*.62+v*.6))-(ab(r-.72)<.02?1:0),0,4)},{nocast:1});for(i=0;i<16;i++){var q=i/16*TAU+.1;LN(s,x+cos(q)*20,gy+sin(q)*18,x+cos(q)*50,gy+sin(q)*46,.5,R5(s.hex("pt"))[1],{on:1,onm:["pt"]})}for(i=0;i<16;i++){q=i/16*TAU;F(s,x+cos(q)*52,gy+sin(q)*48,1.7,1.7,(i+p.f)%4===0?NE:"ac",(i+p.f)%4===0?4:1)}
   if(L){PG(s,[x+22,gy-54,x+30,gy-34,x+24,gy-26,x+36,gy-20,x+34,gy-10,x+60,gy-16,x+62,gy-54],"ng",0);for(var Y0=gy-58;Y0<gy-6;Y0++)for(var X0=x+18;X0<x+66;X0++){if(s.has(X0,Y0)==="ng")s.del(X0,Y0)}LL(s,[x-30,gy-38,x-24,gy-26,x-32,gy-16,x-26,gy-6],.8,"#4a3a5c",1,["pt"]);LL(s,[x-44,gy+4,x-34,gy+8,x-36,gy+18],.8,"#4a3a5c",1,["pt"])}}
  /* patas de torre */
  var g1=p.go?w*7:0;function pata(hx,fx,b,ik,up){fx=fx;celosia(s,hx,90+y,fx,130-up,6.4,8,5,b,ik);PG(s,[fx-13,138-up,fx-11,129-up,fx+11,129-up,fx+13,138-up],"ce",gr(fx-13,0,fx+13,0,3,1),{ink:"zp"+ik});FX(s,fx-10,130-up,20,1.4,"#d8d0d0",{on:1,onm:["ce"]});RY(s,fx-12,133-up,24,3.4,0,["ce"],"am");RV(s,fx-8,131-up);RV(s,fx+6,131-up)}
  if(L){pata(x-16,cx-66+(td?-3:0)-g1*.6,-.1,"l3",p.go?mx(0,p.c)*6:0);pata(x+18,cx+68+(td?3:0)+g1*.6,-.25,"l4",p.go?mx(0,-p.c)*6:0)}
  pata(x-13,cx-(L?28:32)-(td?4:0)+g1,.08,"l1",p.go?mx(0,p.c)*7:0);pata(x+14,cx+(L?30:34)+(td?4:0)-g1,-.12,"l2",p.go?mx(0,-p.c)*7:0);
  /* cables que cuelgan atrás */
  cableA(s,x-20,62+y,x-24,100+y,14+w*3,"ng",1.7);cableA(s,x+22,62+y,x+28,98+y,12-w*3,"ro",1.5);
  /* brazo de atrás */
  function brazo(d,ex,ey,hx,hy,b){var sx=x+d*27,sy=62+y;celosia(s,sx,sy,ex,ey,4,3.4,3,b,"br"+d,"ca","ac");E(s,ex,ey,5,5,"am",b+.1,{ink:"cd"+d});F(s,ex,ey,2,2,"ng",1);yagi(s,ex,ey,hx,hy,d);if(!td)cableA(s,sx+d*3,sy+5,ex-d*2,ey+4,8+w*2,"ng",1.2)}
  var A1,A2;if(tr){A1=[x-52,50+y,x-62,14+y];A2=[x+53,50+y,x+63,14+y]}else if(wi){A1=[x-50,58+y,x-46,24+y];A2=[x+50,58+y,x+48,24+y]}else if(hit){A1=[x-50,78+y,x-66,100+y];A2=[x+46,68+y,x+68,62+y+p.f*2]}else if(td){A1=[x-46,88+y,x-58,116];A2=[x+47,88+y,x+58,116]}else{A1=[x-51,82+y+w,x-64+w,54+y-w];A2=[x+52,82+y-w,x+66+w,56+y+w]}
  brazo(-1,A1[0],A1[1],A1[2],A1[3],.05);
  /* torso: gabinete de transmisión */
  PG(s,[x-24,56+y,x+25,56+y,x+27,64+y,x+20,96+y,x-19,96+y,x-26,64+y],"ca",function(X,Y){return tn(.45-(X-x)/42-(Y-60-y)/95)},{ink:"to"});PG(s,[x-24,56+y,x+25,56+y,x+27,62+y,x-26,62+y],"ca",gr(x-25,0,x+26,0,4,2),{on:1});FX(s,x-26,62+y,53,1,R5(s.hex("ca"))[0],{on:1});
  PG(s,[x-17,66+y,x+5,66+y,x+5,80+y,x-17,80+y],"ng",1,{ink:"pn"});for(i=0;i<6;i++){k=2+Math.floor(4.4+4.4*sin(a*2+i*1.4)*(td?.2:1));for(var j=0;j<k&&j<11;j+=2)FX(s,x-15.4+i*3.3,78+y-j,2.4,1.2,j>7?"#ff4a5e":j>4?"#ffe45a":NE)}
  F(s,x+14,72+y,6.4,6.4,"ng",1,{nol:0});E(s,x+14,72+y,4.6,4.6,"bs",.15);LN(s,x+14,72+y,x+14+cos(-1.9+at*2+w*.3)*4,72+y+sin(-1.9+at*2+w*.3)*4,.5,"#e2433a");
  for(i=0;i<3;i++)FX(s,x+9,83+y+i*3.4,12,1.6,"#26323e",{on:1,onm:["ca"]});PG(s,[x-14,93+y,x-8,83.4+y,x-2,93+y],"am",gr(x-14,0,x-2,0,4,2),{ink:"av"});FX(s,x-8.5,86.4+y,1.4,3.6,K);FX(s,x-8.5,91+y,1.4,1.2,K);RV(s,x-22,64.5+y);RV(s,x+21,64.5+y);RV(s,x-17,92+y);RV(s,x+16,92+y);
  RC(s,x-17,95+y,36,6,"ac",.1,{ink:"ca"});RY(s,x-17,96+y,36,4,0,["ac"],"am");
  /* hombros: platos, o teles esclavas en la fase 3 */
  if(!L){var pa=wi?-.5:at?.25:td?.5:w*.06;plato(s,x-33,56+y,19,14,PI+.42-pa,"i",bk?NE:"#ffffff",14);plato(s,x+34,56+y,19,13,-.42+pa,"d",bk?"#ffffff":NE,14)}
  else[[-1,x-37,54+y,-.1],[1,x+38,54+y,0]].forEach(function(q){var X=q[1],Y=q[2]+(q[0]>0?w:-w);RC(s,X-14,Y-12,28,23,"ma",.05,{ink:"mt"+q[0]});RC(s,X-11,Y-9,22,17,"ng",-.2);FX(s,X-9,Y-7,18,13,"#6a1230");F(s,X,Y-.5,6.4,p.eye==="c"?1:p.eye==="t"?2.4:4.8,"#ff5068",3);F(s,X+(p.lk||0)*2,Y-.5,2,p.eye==="c"?.6:p.eye==="t"?2:4,"#fff0e0",4);LL(s,[X-14+q[0]*3,Y-12,X-18+q[0]*4,Y-22],.8,"#8d97bd");LL(s,[X+6,Y-12,X+12,Y-21],.8,"#8d97bd");F(s,X+12,Y-22,1.6,1.6,NE,4);F(s,X-18+q[0]*4,Y-23,1.6,1.6,NE,4)});
  PG(s,[x-21,46+y,x+22,46+y,x+19,57+y,x-18,57+y],"ng",1,{ink:"cw"});RC(s,x-7,49+y,15,9,"ac",.1,{ink:"cu"});for(i=0;i<3;i++)FX(s,x-7,50.6+y+i*2.6,15,1,"#3a3a5a",{on:1,onm:["ac"]});
  /* cabeza: tele con antenas de conejo */
  var tx=x+1+(hit?6:0)-wi*2,ty=27+y+(td?6:0)-wi*2+(hit?2:0);
  [[-1,-13,-30],[1,14,-31]].forEach(function(q){var d=q[0],e=sin(a+d)*1.6,X=tx+q[1]+d*3+e+(td?d*12:0)-(at?5:0),Y=ty+q[2]-4+(td?13:0);T(s,tx+d*3,ty-20,X,Y,1.7,1.1,"ac",.3,{ink:"cj"+d});E(s,X,Y,2.8,2.8,"cy",.5);if(wi===1||at||L)ZP(s,X,Y,tx+d*3,ty-24+((p.f*5)%7),p.f+d+3,NE,.4)});E(s,tx,ty-20,7,4,"ng",.3,{ink:"bj"});
  var S=tele(s,tx,ty,29,20,p,ph),sx=S[0],e=p.eye;
  if(L){/* cristal estrellado y criatura de estática */for(i=0;i<16;i++)FX(s,sx-15+hz(i,p.f)*27,ty-11+hz(p.f+2,i)*21,2+(i%3)*2,1,i%2?"#ff5068":"#ffb8c0",{on:1,onm:["pz"]});
   [[-8,1],[8,-1]].forEach(function(q){var X=sx+q[0],d=q[1];if(e==="c"){FX(s,X-5,ty-2,10,2,"#ffe0d0");return}PG(s,d>0?[X-7,ty-9,X+6,ty-3,X+4,ty+2.6,X-4,ty+2]:[X+7,ty-9,X-6,ty-3,X-4,ty+2.6,X+4,ty+2],"#ffe0d0",4,{nol:1});if(e!=="t")F(s,X+(p.lk||0),ty-2,2,2.4,"#c81838",1);else FX(s,X-7,ty-9,14,8,"#5a1230",{on:1,onm:["#ffe0d0"]})});
   PG(s,[sx-13,ty+5,sx-8,ty+7,sx-4,ty+4.6,sx,ty+7,sx+4,ty+4.6,sx+8,ty+7,sx+13,ty+5,sx+9,ty+12+(at?2:0),sx-9,ty+12+(at?2:0)],"#1a0610",0,{nol:1});for(i=0;i<6;i++)PG(s,[sx-10+i*3.6,ty+5.4,sx-7+i*3.6,ty+5.4,sx-8.5+i*3.6,ty+9],"#ffe0d0",4,{nol:1});
   PG(s,[sx+12,ty-14,sx+20,ty-13,sx+18,ty-5,sx+13,ty-8],"#0a0410",0,{nol:1});LL(s,[sx+13,ty-8,sx+6,ty-11,sx+2,ty-7],.45,"#ffffff",1);LL(s,[sx+16,ty-6,sx+13,ty+2,sx+17,ty+8],.45,"#ffffff",1);LL(s,[sx-19,ty+9,sx-13,ty+4,sx-15,ty-2],.45,"#ffffff",1)}
  else{var c1=NE,c2="#f4ffff";[[-8,1],[8,-1]].forEach(function(q){var X=sx+q[0],d=q[1];if(e==="c"){FX(s,X-5,ty-1.6,10,2,c1);return}if(e==="t"){FX(s,X-5,ty-1,10,3,c1);FX(s,X-2,ty,4,2,c2);return}var t=e==="m"?4.4:1.6;PG(s,d>0?[X-6,ty-8.6,X+6,ty-8.6+t+1.6,X+6,ty+2.4,X-5,ty+2.4]:[X+6,ty-8.6,X-6,ty-8.6+t+1.6,X-6,ty+2.4,X+5,ty+2.4],c1,3,{nol:1});FX(s,X-1.6+(p.lk||0)*2,ty-3,4,4,c2)});
   if(at){PG(s,[sx-9,ty+4.6,sx+9,ty+4.6,sx+6,ty+12,sx-6,ty+12],c1,3,{nol:1});for(i=0;i<3;i++)FX(s,sx-6+i*5,ty+4.6,2.4,2.4,c2)}else if(td)LL(s,[sx-9,ty+8,sx-3,ty+7,sx+3,ty+9,sx+9,ty+8],.7,c1);else{k=wi?1.8:1;for(i=0;i<6;i++)LN(s,sx-10+i*3.4,ty+7.4+(i%2?-1.6:1.6)*k,sx-6.6+i*3.4,ty+7.4+(i%2?1.6:-1.6)*k,.8,c1)}
   LL(s,[sx-14,ty-9,sx-11,ty-11.4,sx-6,ty-12],.6,"#d8fbff",1,["pz"]);if(ph===2)[["#ff4fd8",0],["#2cf5ff",1],["#3dff7a",2],["#ff8a1f",3]].forEach(function(q){FX(s,sx-18,ty+11.4+0*q[1],0,0,q[0])})}
  if(td)for(i=0;i<3;i++)FX(s,sx-12+((p.f*7+i*11)%24),ty-10+i*8,7,1,"#f4ffff",{on:1,onm:["pz"]});
  cableA(s,tx+26,ty+16,x+26,66+y,12+w*2,"ng",1.6);cableA(s,tx-25,ty+17,x-22,64+y,10-w*2,"ro",1.3);
  /* brazo de enfrente */
  brazo(1,A2[0],A2[1],A2[2],A2[3],-.08);
  /* ondas de señal */
  if(at||wi===1||ph===2){var X=hit?A2[2]:tx,Y=hit?A2[3]:ty-42;for(i=0;i<3;i++){k=((p.f/4+i/3)%1);if(hit)for(j=-5;j<6;j++){q=j*.13;FX(s,X+cos(q)*(5+k*9),Y+sin(q)*(5+k*16)*1.6,1.6,1.6,NE)}}}
  if(tr||hit&&L)for(i=0;i<3;i++)ZP(s,A1[2],A1[3],A2[2],A2[3],p.f*3+i,NE,.5)}};
/* ======================= LA RUEDA LOCA =======================
   1 rueda de feria con cara de sol y canastillas-garra · 2 aro mordido, cuatro garras y rayos largos · 3 el sol crece y el aro se parte */
/* viga de feria con focos */
function viga(s,x1,y1,x2,y2,r1,r2,m,b,ik,f,nb){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;PG(s,[x1+nx*r1,y1+ny*r1,x2+nx*r2,y2+ny*r2,x2-nx*r2,y2-ny*r2,x1-nx*r1,y1-ny*r1],m,function(X,Y){var u=((X-x1)*dx+(Y-y1)*dy)/(l*l),v=((X-x1)*nx+(Y-y1)*ny)/(r1+(r2-r1)*u),q=v*(nx*-.52+ny*-.62);return q+b>.3?4:q+b>-.25?2:1},{ink:ik});for(var i=0;i<(nb||0);i++){var t=(i+.5)/nb,o=(i+f)%2;F(s,x1+dx*t,y1+dy*t,1.5,1.5,o?"fo":"fa",o?4:2)}}
function canasta(s,x,y,m,k,on){PG(s,[x-7,y,x,y-7,x+7,y],m,x&&k%2?2:4,{ink:"cn"+k});PG(s,[x,y-7,x+7,y,x+2,y],m,1,{on:1,onm:[m]});FX(s,x-5,y,1.4,5,"#8f97bd",{nol:0});FX(s,x+4,y,1.4,5,"#8f97bd");PG(s,[x-7,y+4,x+7,y+4,x+5,y+11,x-5,y+11],"da",gr(x-7,0,x+7,0,4,1),{ink:"cn"+k});FX(s,x-6,y+5.6,12,1.4,s.hex(m));if(on)F(s,x,y+2.4,1.6,1.6,"fo",4)}
/* garra: canastilla con toldo y tres ganchos */
function garraR(s,x,y,op,m,d){PG(s,[x-15,y-5,x-11,y-13,x,y-18,x+11,y-13,x+15,y-5],m,2,{ink:"gt"+d+y});PG(s,[x-9,y-5,x-6,y-15,x,y-18,x-2,y-5],"cr",2,{on:1,onm:[m]});PG(s,[x+4,y-5,x+3,y-17,x+8,y-14,x+10,y-5],"cr",1,{on:1,onm:[m]});for(var i=0;i<6;i++)PG(s,[x-15+i*5,y-5,x-10+i*5,y-5,x-12.5+i*5,y-1],i%2?"cr":m,i<3?2:1,{ink:"gt"+d+y});
 PG(s,[x-12,y-2,x+12,y-2,x+10,y+8,x-10,y+8],"da",gr(x-12,0,x+12,0,4,1),{ink:"gb"+d+y});FX(s,x-9,y+1,18,2,"#ffd23c",{on:1});[[-1,-9],[0,0],[1,9]].forEach(function(q){var a=q[0]*op*5,X=x+q[1];PG(s,[X-4,y+7,X+4,y+7,X+4+a*1.6,y+14,X+a*.5-q[0]*3,y+23+(q[0]?0:2),X-3+a*1.5,y+14],"ac",q[0]<0?4:q[0]?1:2,{ink:"gg"+q[1]+d+y})})}
M.rueda={w:184,h:160,ox:6,oy:14,eh:104,face:[92,78],face56:[92,78],rim:["#ff4fd8","#ffb02e","#ff5a2e"],
 pal:{st:"#353a5e",ac:"#8088b4",so:"#ffb52c",ra:"#ff6a1f",rb:"#b8321e",da:"#231c40",t1:"#2b2150",t2:"#4a1c4c",cr:"#efe4e8",fo:"#fff0a0",fa:"#c8408a",r:"#ff3f7c",c:"#25c9e6",g:"#3fd46a",o:"#ff8426",v:"#8a4df0",oj:"#2cf5ff"},
 pal2:{so:"#ff9420",oj:"#fff36b",t2:"#5a1a34"},pal3:{so:"#ff5a26",ra:"#ffb02e",rb:"#e02c1c",st:"#2c2640",oj:"#fff6c0",t1:"#24142e",t2:"#3c1424",ac:"#7a6a90"},
 draw:function(s,p){var ph=p.ph,i,j,k,a=p.a,wi=p.wi,at=p.at,td=p.td,tr=p.tr,hit=at&&!tr,L=ph===3,w=p.s,cx=86+p.x,cy=66+p.y+(td?7:0)+wi*3,R=50,n8=TAU/8,gi=(p.go?p.f/6*n8*2:p.st==="idle"?p.f/6*n8:td?p.f/4*.12:hit?p.f*.3:p.f*.2)-PI/2,f=p.f,CO=["r","c","o","g","v","r","c","o"],fr=function(q){return ph===2?!(q>5.35&&q<6.15):true};
  /* rayos de sol de la fase 3: detrás de todo */
  if(L)for(i=0;i<16;i++){k=i/16*TAU+gi*.25;var rl=(i%2?56:66)+sin(a+i*2)*3+at*4-(td?8:0),b0=.13;PG(s,[cx+cos(k-b0)*28,cy+sin(k-b0)*28,cx+cos(k-.05)*rl*.72,cy+sin(k-.05)*rl*.72,cx+cos(k+.07)*rl,cy+sin(k+.07)*rl*.94,cx+cos(k+.12)*rl*.66,cy+sin(k+.12)*rl*.66,cx+cos(k+b0)*28,cy+sin(k+b0)*28],i%2?"ra":"rb",i%2?2:2,{ink:"rs"+i})}
  /* aro de 16 lados con lona a rayas */
  function pt(r,q){return[cx+cos(q)*r,cy+sin(q)*r]}
  if(!L)for(i=0;i<16;i++){var q0=i/16*TAU+gi,q1=q0+TAU/16,A=pt(24,q0),B=pt(R-6,q0),C=pt(R-6,q1),D=pt(24,q1),qm=((q0+.2)%TAU+TAU)%TAU;if(fr(qm))PG(s,A.concat(B,C,D),i%2?"t1":"t2",i%4===1?2:2,{nocast:1})}
  for(i=0;i<16;i++){q0=i/16*TAU+gi;q1=q0+TAU/16;qm=((q0+.2)%TAU+TAU)%TAU;if(!fr(qm)||L&&i%5===4)continue;var rr=R+(L?6+((i/5|0)%2)*4+w*1.5:0),P0=pt(rr,q0),P1=pt(rr,q1),li=-cos(q0+.2)*.52-sin(q0+.2)*.62,z=ph===2&&(qm>5.0||qm<.2)?[2+(qm>5?-5:5),0]:[0,0];
   T(s,P0[0]+z[0]*(qm>5?0:1),P0[1],P1[0],P1[1],3.4,3.4,"st",li*.5+.1,{ink:"ar"});if(!L){var Q0=pt(R-8,q0),Q1=pt(R-8,q1);T(s,Q0[0],Q0[1],Q1[0],Q1[1],1.4,1.4,"ac",-.1,{ink:"ar"})}k=(i+f)%2;F(s,P0[0],P0[1],1.9,1.9,k?"fo":"fa",k?4:2)}
  for(i=0;i<8;i++){q0=i*n8+gi;if(L){if(i%2)continue}A=pt(20,q0);B=pt(R,q0);T(s,A[0],A[1],B[0],B[1],1.5,1.5,"ac",.05,{ink:"ry"})}
  if(ph===2)[[5.3,-1],[6.2,1]].forEach(function(q){A=pt(R,q[0]);T(s,A[0],A[1],A[0]+q[1]*-3+4,A[1]-9*-q[1]-4,2.6,1,"st",.2);});
  if(!L)for(i=0;i<8;i++){q0=i*n8+gi;qm=((q0%TAU)+TAU)%TAU;if(!fr(qm))continue;B=pt(R+4,q0);canasta(s,B[0]+(td?0:sin(a+i)*.8),B[1]+1,CO[i],i,(i+f)%2)}
  /* patas de tijera que caminan */
  [[-1,.1,0],[1,-.15,PI]].forEach(function(q){var d=q[0],up=p.go?mx(0,sin(a+q[2]))*8:0,sw=p.go?cos(a+q[2])*6:0,kx=cx+d*(30+(wi||td?8:0))+sw*.5,ky=112+p.y*.5+(td?5:0)-up*.6,fx=86+d*(38+(wi?5:0))+sw+(hit?d*3:0),fy=138-up;viga(s,cx+d*8,cy+10,kx,ky,7,5.4,"st",q[1],"pa"+d,f,4);viga(s,kx,ky,fx,fy-6,6,4.6,"st",q[1],"pb"+d,f+1,2);
   PG(s,[kx-7,ky-3,kx,ky-8,kx+7,ky-3,kx+6,ky+5,kx-6,ky+5],"so",gr(kx-7,ky-7,kx+7,ky+5,4,1),{ink:"ro"+d});F(s,kx,ky-1,2,2,"da",1);
   PG(s,[fx-13,fy+4,fx-11,fy-5,fx-4,fy-9,fx+5,fy-9,fx+13,fy-3,fx+15,fy+4],"da",gr(fx-13,fy-9,fx+15,fy+4,4,1),{ink:"pi"+d});FX(s,fx-12,fy+2,27,2,"#ff3f7c",{on:1,onm:["da"]});for(i=0;i<3;i++)PG(s,[fx-1+i*5,fy+4,fx+1+i*5,fy-1,fx+4+i*5,fy+4],"cr",2,{on:1})});
  /* brazos con canastilla */
  function brazo(d,ex,ey,hx,hy,op,m,b,k){viga(s,cx+d*18,cy+4,ex,ey,5,4.2,"st",b,"b"+k+d,f,3);viga(s,ex,ey,hx,hy-16,4.6,3.6,"st",b,"c"+k+d,f+1,2);PG(s,[ex-5,ey,ex,ey-5,ex+5,ey,ex,ey+5],"so",gr(ex-5,ey-5,ex+5,ey+5,4,1),{ink:"ro"+k+d});garraR(s,hx,hy,op,m,d)}
  var op=hit?1.1:wi?0:td?.3:.45+w*.2,H1,H2;if(tr){H1=[-46,-30,-66,-22];H2=[46,-30,66,-22];op=1.2}else if(wi){H1=[-50,-22,-60,-34];H2=[50,-22,60,-34]}else if(hit){H1=[-48,20,-56,44];H2=[48,2,66,24+f*3]}else if(td){H1=[-46,28,-62,38];H2=[46,28,62,38]}else{H1=[-52,6+w,-66+w,30-w*2];H2=[52,6-w,67+w,30+w*2]}
  if(ph===2)[[-1,H1],[1,H2]].forEach(function(q){var h=q[1];brazo(q[0],cx+h[0]*.86,cy+h[1]-34+(wi?10:0),cx+h[2]*.98,mx(9,cy+h[3]-52+(wi?16:0)+w*2),op,"v",-.1,"z")});
  brazo(-1,cx+H1[0],cy+H1[1],cx+H1[2],cy+H1[3],op,"r",.1,"a");
  /* cara de sol antigua */
  var r0=L?29:24,sx=cx+(hit?3:0),sy=cy+(td?2:0),nR=L?0:12;for(i=0;i<nR;i++){k=i/12*TAU+w*.04+(p.go?gi*.5:0)-PI/2;rl=(i%2?31:38)+(ph===2?6:0)+at*3-(td?5:0);b0=.24;PG(s,[sx+cos(k-b0)*21,sy+sin(k-b0)*21,sx+cos(k+(i%2?0:.07))*rl,sy+sin(k+(i%2?0:.07))*rl,sx+cos(k+b0)*21,sy+sin(k+b0)*21],i%2?"rb":"ra",i%2?2:(cos(k)+sin(k)<-.3?4:2),{ink:"ry"+i})}
  E(s,sx,sy,r0,r0,"so",.06,{ink:"so"});s.fill(function(X,Y){var d2=Math.hypot(X-sx,Y-sy);return d2<r0-1&&d2>r0-3},[sx-r0,sy-r0,sx+r0,sy+r0],"rb",flat(2),{on:1,onm:["so"],nocast:1});
  /* chapetes, ceño, ojos, nariz y dentadura */
  var z1=L?1.18:1;[[-1,1],[1,1]].forEach(function(q){var d=q[0];F(s,sx+d*14*z1,sy+6*z1,4.4,3.6,"r",d<0?2:1,{on:1,onm:["so"]})});
  [[-1,0],[1,0]].forEach(function(q){var d=q[0],X=sx+d*8.6*z1,Y=sy-4*z1;PG(s,[X-d*7,Y-2.4,X+d*7.4,Y-6,X+d*8,Y+2,X+d*3,Y+5.4,X-d*5,Y+4.6],"da",0,{nol:1});if(p.eye==="c")LN(s,X-5,Y+1.6,X+5,Y+1.6,.8,s.hex("oj"));else{F(s,X+(p.lk||0),Y+.6,3.8,p.eye==="t"?1.7:3.8,"oj",p.eye==="t"?1:2,{on:1,onm:["da"]});if(p.eye!=="t")FX(s,X-1+(p.lk||0)*1.4,Y-.8,3,3,"#ffffff")}
   var bz=p.eye==="m"?3.4:p.eye==="t"?-1.4:1.2;PG(s,[X-d*8.4,Y-2+bz,X-d*8,Y-6.4+bz,X+d*8.4,Y-9.6,X+d*10,Y-5,X+d*2,Y-3.6+bz*.3],"rb",d<0?2:1,{ink:"cj"+d})});
  PG(s,[sx-2.6,sy+4,sx,sy-4,sx+3.4,sy+5,sx+1,sy+6.6],"so",function(X){return X<sx?4:1},{ink:"nz"});
  var mo=at?9:wi?2.4:td?2.4:5,my=sy+8.6*z1,mw=12*z1;PG(s,[sx-mw,my-2.4,sx-mw*.4,my,sx+mw*.4,my,sx+mw,my-2.4,sx+mw*.8,my+mo*.6,sx+mw*.3,my+mo+1,sx-mw*.3,my+mo+1,sx-mw*.8,my+mo*.6],"da",0,{nol:1});for(i=-3;i<4;i++)if(i!==2||ph<2)PG(s,[sx+i*3.4*z1-1.6,my-.6+ab(i)*-.4,sx+i*3.4*z1+1.6,my-.6+ab(i)*-.4,sx+i*3.4*z1+(L?0:1.2),my+2.6+mo*.12,sx+i*3.4*z1-(L?0:1.2),my+2.6+mo*.12],"cr",2,{on:1,onm:["da"],nol:1});if(mo>4)F(s,sx,my+mo*.8,5,mo*.28,"r",2,{on:1,onm:["da"]});
  if(ph>=2)LL(s,[sx+7,sy-r0+1,sx+4,sy-r0+7,sx+9,sy-r0+11,sx+6,sy-r0+14],.6,L?"#fff0a0":"#5a1c14",1,["so"]);if(L){LL(s,[sx-r0+1,sy+3,sx-r0+7,sy+6,sx-r0+6,sy+12],.7,"#fff0a0",1);LL(s,[sx+r0-2,sy-4,sx+r0-8,sy+1,sx+r0-6,sy+8],.7,"#fff0a0",1)}
  brazo(1,cx+H2[0],cy+H2[1],cx+H2[2],cy+H2[3],op,"c",-.05,"a");
  if(hit)for(i=0;i<6;i++){k=-.5+i*.34;var ra=68+((i*5)%7);LN(s,cx+cos(k)*ra*.8,cy+sin(k)*ra*.7,cx+cos(k)*ra*.98,cy+sin(k)*ra*.86,.9,i%2?"#fff0a0":"#ff6a1f",{nocast:1})}}};
/* ======================= EL GUSANO TREN =======================
   1 convoy oscuro con puertas por mandíbula · 2 pantógrafo con rayos y quitapiedras · 3 descarrilado: techo abierto, sierras y fuego */
function vagon(s,x,y,w,h,an,k,b,p,L){var R=rot(x,y,an);function Q(l){return pts(R,l)}
 PG(s,Q([-w-4,-h+5,-w-4,h-5,-w+3,h-3,-w+3,-h+3]),"fu",1,{ink:"vf"+k});PG(s,Q([-w,-h+4,-w+4,-h,w-4,-h,w,-h+4,w,h-3,w-3,h,-w+3,h,-w,h-3]),"ne",function(X,Y){var dx=X-x,dy=Y-y,v=(-dx*sin(an)+dy*cos(an))/h;return v<-.72?4:v<.45?2:1},{ink:"vg"+k});
 PG(s,Q([-w,h*.32,w,h*.32,w,h*.58,-w,h*.58]),"te",2,{on:1,onm:["ne"]});PG(s,Q([-w,h*.66,w,h*.66,w,h*.78,-w,h*.78]),"am",2,{on:1,onm:["ne"]});
 for(var i=0;i<2;i++){var o=-w*.5+i*w*.95,on=!L||(p.f+k+i)%3;PG(s,Q([o-w*.3,-h*.5,o+w*.26,-h*.5,o+w*.26,h*.12,o-w*.3,h*.12]),on?"ve":"da",on?2:1,{ink:"vv"+k+i});PG(s,Q([o-w*.3,-h*.5,o+w*.05,-h*.5,o-w*.3,h*.02]),on?"ve":"da",on?4:2,{on:1,onm:["ve"]})}}
function rueda3(s,x,y,r,f,m,k){F(s,x,y,r,r,"da",0,{nol:0,ink:"rw"+k});E(s,x,y,r-1.4,r-1.4,m||"ac",.05);F(s,x,y,r*.42,r*.42,"da",1);for(var i=0;i<4;i++){var q=f+i*PI/2;LN(s,x,y,x+cos(q)*(r-2),y+sin(q)*(r-2),.6,"#1c1734",{on:1})}}
function sierra(s,x,y,r,f,k){var P=[],n=9;for(var i=0;i<n;i++){var q=i/n*TAU+f;P.push(x+cos(q)*r,y+sin(q)*r,x+cos(q+.16)*(r*.74),y+sin(q+.16)*(r*.74))}PG(s,P,"ac",function(X,Y){return(X-x)+(Y-y)<-r*.2?4:(X-x)+(Y-y)<r*.5?2:1},{ink:"si"+k});F(s,x,y,r*.36,r*.36,"te",2,{nol:0});F(s,x,y,r*.15,r*.15,"da",0)}
M.tren={w:180,h:150,ox:-3,oy:10,eh:96,face:[109,70],face56:[109,64],rim:["#2cf5c8","#ffe45a","#ff5a2e"],
 pal:{ne:"#2c3152",fu:"#191630",te:"#1fd0a0",am:"#ffc62e",ve:"#ffd98a",da:"#120d24",ac:"#8890b6",cr:"#e8ecfa",oj:"#fff0a0",ro:"#ff3f5a",bo:"#3a0f2c"},
 pal2:{te:"#1fa8d8",oj:"#ffe45a"},pal3:{ne:"#2e2440",te:"#e02c40",am:"#ff8a1f",ve:"#ff9a4a",oj:"#ff4a3a",cr:"#e8d4d8",ac:"#8a7c98",bo:"#7a1c14"},
 draw:function(s,p){var ph=p.ph,i,j,k,a=p.a,wi=p.wi,at=p.at,td=p.td,tr=p.tr,hit=at&&!tr,L=ph===3,w=p.s,f=p.f,hx=112+p.x+(hit?5:0)-wi*7+w*.8,hy=58+p.y+(td?(ph===2?5:14):0)-wi*5+(hit?6:0)-(tr?5:0),TE=s.hex("te");
  /* cuerpo: vagones enroscados; las ruedas pisan la vía */
  var bx=[[100,127,0],[64,126,.06],[33,111,.95],[31+w-wi*4,78+(hy-58)*.5,1.75]];
  function fuelle(A,B,r){for(var i=0;i<=4;i++){var u=i/4;ER(s,A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,3,r,Math.atan2(B[1]-A[1],B[0]-A[0]),"fu",i%2?.3:-.5,{ink:"fu"+i+r})}}
  fuelle([31,96],[31,88],12);fuelle([31+w-wi*4,74+(hy-58)*.5],[hx-64,hy+2],14);
  for(i=0;i<4;i++){var b=bx[i];vagon(s,b[0],b[1],i===3?14:17,14,b[2]+(i===3?PI:0),i,0,p,L)}
  [[110,137],[91,137],[74,137],[55,136],[38,131]].forEach(function(q,j){rueda3(s,q[0],q[1],5,(p.go||at?f*.9:f*.26)+j,"ac",j)});
  if(L){FL(s,20,84,16+w*3,5,p.c*2-2);FL(s,22,108,14-w*3,4.4,w*2-3);FL(s,62,112,12+p.c*3,4,w*2)}
  for(i=0;i<(p.go||at||wi?8:3);i++){k=((f*3+i*5)%9);FX(s,44+((i*23)%66)-k*1.6,139-k*1.3-(i%3)*2,2,1.4,i%2?"#fff6c0":s.hex("am"))}
  /* pantógrafo, techo rasgado, púas y sierras */
  if(ph===2){var pz=wi||at?-4:w;LL(s,[hx-22,hy-32,hx-32,hy-43+pz,hx-16,hy-51+pz],1.7,"#8890b6");LL(s,[hx+4,hy-34,hx+12,hy-43+pz,hx-4,hy-51+pz],1.7,"#8890b6");T(s,hx-38,hy-52+pz,hx+20,hy-52+pz,2.2,2.2,"te",.1,{ink:"pn"});ZP(s,hx-38,hy-52+pz,hx-54,hy-36+pz+((f*5)%9),f+1,"#ffe45a",.8);ZP(s,hx+20,hy-52+pz,hx+40,hy-38+pz-((f*5)%9),f+4,"#ffe45a",.8);
   [[hx-44,hy-29,-6],[hx-56,hy-25,-7]].forEach(function(q,i){PG(s,[q[0]-6,q[1]+4,q[0]+q[2],q[1]-13,q[0]+7,q[1]+4],"am",gr(q[0]-6,0,q[0]+6,0,4,1),{ink:"pu"+i})})}
  if(L){for(i=0;i<7;i++)FL(s,hx-52+i*12,hy-26-mn(i,3)*2.4,16+((i*7+f*4)%9)+at*4,6,((i+f)%3-1)*2-2);sierra(s,hx-32-at*5,hy+22,15,f*.5,"a")}
  /* costado del convoy en perspectiva */
  PG(s,[hx-20,hy-34,hx-58,hy-24,hx-66,hy-14,hx-66,hy+20,hx-60,hy+27,hx-26,hy+38],"ne",function(X,Y){var u=(hx-20-X)/46,z=(Y-hy+34-u*11)/(72-u*20);return z<.14?4:z<.72?2:1},{ink:"ld"});function sd(u,v){return[hx-26-u*40,hy-34+u*11+v*(72-u*21)]}function sq(l,m,t,o){var q=[];for(var i=0;i<l.length;i+=2){var z=sd(l[i],l[i+1]);q.push(z[0],z[1])}PG(s,q,m,t,o||{on:1})}
  sq([0,.62,1,.62,1,.72,0,.72],"te",2);sq([0,.78,1,.78,1,.84,0,.84],"am",2);[[.1,.44],[.56,.9]].forEach(function(q,i){var on=!L||(f+i)%3;sq([q[0],.2,q[1],.2,q[1],.52,q[0],.52],on?"ve":"da",on?2:1,{ink:"vl"+i});sq([q[0],.2,q[0]+.2,.2,q[0],.48],on?"ve":"da",on?4:1,{on:1,onm:["ve"]})});
  if(L)sierra(s,hx+42+at*4,hy+18,15,-f*.5,"b");
  /* frente anguloso */
  var FR=[-30,-19,-21,-34,23,-34,35,-19,39,26,31,39,-26,39,-34,26];PG(s,off(FR,hx,hy),"ne",function(X,Y){return Y<hy-28?4:X>hx+27?1:2},{ink:"fr"});
  if(L)PG(s,off([-21,-35,-13,-27,-6,-32,2,-25,10,-32,16,-27,24,-35],hx,hy),"am",2,{on:1,onm:["ne"]});else{PG(s,off([-15,-39,18,-39,21,-28,-18,-28],hx,hy),"da",1,{ink:"le"});for(i=0;i<5;i++){k=(i+(f>>1))%5;PG(s,off([-12+i*5.6,-36.6,-8+i*5.6,-33.4,-12+i*5.6,-30.2],hx,hy),k<3?"am":"te",k<3?2:1,{nol:1})}}
  /* visor con ojos afilados */
  PG(s,off([-28,-18,-20,-26,24,-26,33,-18,35,2,9,5,2,-2,-5,5,-31,2],hx,hy),"da",1,{ink:"vi"});PG(s,off([-26,-18,-19,-24.6,-8,-24.6,-17,-14,-27,-14],hx,hy),"ne",4,{on:1,onm:["da"]});
  [[-1,-13],[1,18]].forEach(function(q){var d=q[0],X=hx+q[1],Y=hy-9,O=s.hex("oj");if(p.eye==="c"){LN(s,X-8,Y+3,X+8,Y+3,1,O);return}var P=p.eye==="t"?[X-d*12,Y+7,X-d*11,Y+3.4,X+d*11,Y+2,X+d*11,Y+7,X,Y+9]:[X-d*14,Y+8,X-d*13,Y+3,X+d*13,Y-10,X+d*14,Y+3,X+d*4,Y+10];PG(s,P,"oj",p.eye==="t"?1:2,{ink:"oj"+d});if(p.eye!=="t"){PG(s,[X-d*4,Y+8,X-d*2,Y-1,X+d*7,Y-5,X+d*7,Y+6,X+d*2,Y+9],"#fffdf0",4,{on:1,onm:["oj"],nol:1});FX(s,X+d*1.4-1+(p.lk||0)*2,Y-1.6,2.6,8,"#120d24",{on:1})}if(p.eye==="m")LN(s,X-d*14,Y+1.6,X+d*14,Y-11.6,1.5,"#120d24")});
  if(L){F(s,hx+2,hy-17,5.4,5.4,"da",0,{nol:0});F(s,hx+2,hy-17,3.9,p.eye==="t"?1.4:3.9,"am",2);FX(s,hx+1,hy-18,2,2,"#ffffff");LL(s,off([33,-20,26,-14,30,-8,25,-3],hx,hy),.6,"#e8d4d8",1)}
  /* cachetes de color con faros redondos */
  [-1,1].forEach(function(d){PG(s,d<0?off([-32,7,-15,9,-15,37,-26,37,-33,25],hx,hy):off([37,7,20,9,20,37,31,37,38,25],hx,hy),"te",d<0?2:1,{on:1,onm:["ne"]})});
  /* fauces: dos puertas corredizas con dientes de lámina */
  var ab0=at?19:wi?1:td?6:8+w*1.2,mt=hy+8,mb=hy+40,mx0=hx+2;PG(s,[mx0-ab0-14,mt,mx0+ab0+14,mt,mx0+ab0+12,mb,mx0-ab0-12,mb],"bo",1,{ink:"fz"});if(ab0>4){PG(s,[mx0-ab0*.7,mt+9,mx0,mt+4,mx0+ab0*.7,mt+9,mx0+ab0*.5,mb-4,mx0-ab0*.5,mb-4],L?"am":"ro",2,{on:1,onm:["bo"]});F(s,mx0,mt+16,ab0*.36,7,"#fff0c0",4,{on:1,onm:["am","ro"]})}
  [-1,1].forEach(function(d){var X=mx0+d*ab0,W=17;PG(s,[X,mt-2,X+d*W,mt-2,X+d*(W+(at?4:1)),mb-6,X+d*(W-4),mb+2,X,mb+2],"ac",d<0?function(q){return q<X-W+3?4:2}:function(q){return q>X+W-4?1:2},{ink:"pt"+d});PG(s,[X+d*5,mt+2,X+d*13.6,mt+2,X+d*13.6,mt+16,X+d*5,mt+16],"da",1,{ink:"vp"+d});PG(s,[X+d*5,mt+2,X+d*11,mt+2,X+d*5,mt+10],"ne",4,{on:1,onm:["da"]});FX(s,d>0?X+4:X-15,mt+21,11,3,TE,{on:1,onm:["ac"]});
   for(i=0;i<5;i++)PG(s,[X+d*1.4,mt-1+i*6.8,X-d*6.4,mt+2.6+i*6.8,X+d*1.4,mt+5.8+i*6.8],"cr",d<0?2:i%2?2:1,{ink:"dt"+d})});
  [[-27,16],[33,16]].forEach(function(q,i){var X=hx+q[0]-(at&&!i?3:0)+(at&&i?3:0),Y=hy+q[1]+4;F(s,X,Y,5.8,5.8,"da",0,{nol:0,ink:"fa"+i});F(s,X,Y,4.2,4.2,"oj",td?1:2);if(!td)F(s,X-.6,Y-.6,2.2,2.2,"#ffffff",4)});
  /* defensa; quitapiedras de cuña en la fase 2 */
  if(ph===2){PG(s,off([-37,36,42,36,49,46,30,58,6,68,-20,58,-44,46],hx,hy),"ac",function(X){return X<hx-14?4:X<hx+6?2:1},{ink:"qp"});RY(s,hx-44,hy+36,94,7,0,["ac"],"da");LL(s,off([-44,46,-20,58,6,68,30,58,49,46],hx,hy-1),1.2,"#ffe45a",1);LL(s,off([6,43,6,66],hx,hy),.8,"#120d24",1)}
  else{PG(s,off([-30,38,36,38,31,47,-25,47],hx,hy),"fu",gr(hx-36,0,hx+37,0,4,1),{ink:"de"});for(i=0;i<6;i++)PG(s,off([-24+i*9.4,46,-15+i*9.4,46,-19.5+i*9.4,L?57:53],hx,hy),"cr",i<4?2:1,{ink:"dd"})}
  if(hit)for(i=0;i<5;i++)LN(s,hx+45+(i%2)*3,hy-20+i*13,hx+50+((i*7+f*3)%7),hy-22+i*13.6,.9,i%2?"#ffffff":TE,{nocast:1});
  if(td)for(i=0;i<3;i++){k=(f/4+i/3)%1;F(s,hx-34+i*24,hy-36-k*12,3+k*2,2.4+k*1.6,"ac",k<.5?2:1)}}};
/* ======================= EL VIRUS REY =======================
   1 cápside oscura en membrana translúcida, corona de alertas · 2 coraza de ventanas y garras de enchufe · 3 la membrana revienta y el núcleo se abre */
function ventV(s,x,y,w,h,c,k,t){x=rd(x);y=rd(y);RC(s,x-w,y-h,w*2,h*2,"vn",0,{ink:"vn"+k});s.rect(x-w,y-h,w*2,h*2,"vn",flat(2),{nocast:1});FX(s,x-w,y-h,w*2,4,c);FX(s,x+w-4,y-h+1,2.4,2,"#ffffff");if(t===1){PG(s,[x-4,y+h-2,x,y-h+6,x+4,y+h-2],"am",2,{nol:1});FX(s,x-.5,y-h+8,1.4,h-3,"#120a26")}else if(t===2){LN(s,x-3.4,y-1,x+3.4,y+h-3,1,"#ff3f5a");LN(s,x+3.4,y-1,x-3.4,y+h-3,1,"#ff3f5a")}else{FX(s,x-w+3,y-1,w*2-7,1.6,"#7f7aa8");FX(s,x-w+3,y+2.6,w*1.2,1.6,c)}}
/* cable-tentáculo con enchufe */
function cabV(s,x0,y0,x1,y1,x2,y2,r,k,t){var q=CV(s,x0,y0,x1,y1,x2,y2,r,r*.72,"cb",.05,{ink:"cv"+k},9),n=q.length,a=Math.atan2(y2-q[n-5],x2-q[n-6]),R=rot(x2,y2,a);T(s,q[12],q[13],q[15],q[16],r*.95,r*.92,"ac",0,{on:1,onm:["cb"]});PG(s,pts(R,[-2,-r-1.4,5,-r-1.4,7,-r+.6,7,r-.6,5,r+1.4,-2,r+1.4]),"vn",function(X,Y){return Y<y2?2:1},{ink:"en"+k});if(t){PG(s,pts(R,[6,-3.4,15,-6,10,-1]),"mt",2,{ink:"en"+k});PG(s,pts(R,[6,3.4,15,6,10,1]),"mt",1,{ink:"en"+k})}else{var u=R(7,-2),v=R(11.4,-2),u2=R(7,2),v2=R(11.4,2);T(s,u[0],u[1],v[0],v[1],1,1,"mt",.2);T(s,u2[0],u2[1],v2[0],v2[1],1,1,"mt",0)}}
function ojoV(s,x,y,r,p,d,k,c){var e=p.eye;PG(s,[x-r-1,y+1,x-r*.5,y-r*.9,x+r*.5,y-r*.9,x+r+1,y+1,x+r*.5,y+r*.9,x-r*.5,y+r*.9],"da",0,{ink:"ov"+k});if(e==="c"){FX(s,x-r+1,y,r*2-2,1.4,c);return}F(s,x,y,r-1,e==="t"?r*.42:r-1.4,"bo",2);var lx=(p.lk||0)*1.4+d*-.6;F(s,x+lx,y+(e==="t"?1:.4),r*.56,e==="t"?r*.3:r*.6,"ir",2,{on:1,onm:["bo"]});FX(s,x+lx-.6,y-r*.42,1.6,r*.95,"#120a26",{on:1});FX(s,x+lx-r*.4,y-r*.42,1.4,1.4,"#ffffff",{on:1});if(e!=="t")PG(s,d>0?[x-r-2,y-r-1,x+r+2,y-r-1,x+r+2,y+(e==="m"?.6:-r*.35),x-r-2,y-r*(e==="m"?.7:.95)]:d<0?[x+r+2,y-r-1,x-r-2,y-r-1,x-r-2,y+(e==="m"?.6:-r*.35),x+r+2,y-r*(e==="m"?.7:.95)]:[x-r-2,y-r-1,x+r+2,y-r-1,x+r+2,y-r*.55,x-r-2,y-r*.55],"cp",1,{on:1,onm:["bo","ir","da","#120a26"]})}
M.virus={w:180,h:160,ox:4,oy:16,fly:1,eh:104,face:[90,100],face56:[90,100],rim:["#ff5ae0","#ff7a3a","#5aff8a"],
 pal:{me:"#c03ae0",mf:"#7a28b8",cp:"#2a1a4e",ce:"#ff4fd8",es:"#4a2288",ep:"#ff4fd8",cb:"#221a40",ac:"#ff4fd8",mt:"#a8b0d4",vn:"#d8dcf2",am:"#ffc62e",oo:"#ffb01f",da:"#0d0720",bo:"#f6f2ff",ir:"#ff3f7c",or:"#5affa0"},
 pal2:{me:"#e03a5a",mf:"#a02848",cp:"#36153c",ce:"#ff7a3a",ep:"#ff7a3a",es:"#6a1c48",ac:"#ff7a3a",ir:"#ff7a1f"},pal3:{me:"#28a85a",mf:"#187a48",cp:"#1c1430",ce:"#4aff8a",ep:"#4aff8a",es:"#1c4a40",ac:"#4aff8a",ir:"#ff2f4f",am:"#ff3f4f",oo:"#c8283f",bo:"#eaffdc"},
 al:function(m,x,y,p){return m==="me"?.5:m==="mf"?.68:null},
 draw:function(s,p){var ph=p.ph,i,j,k,a=p.a,wi=p.wi,at=p.at,td=p.td,tr=p.tr,hit=at&&!tr,L=ph===3,w=p.s,f=p.f,cx=86+p.x+(hit?3:0),cy=85+p.y+(td?8:0)+wi*3,NE=s.hex("ce"),pu=1+(p.st==="idle"?w*.025:0)-wi*.08+at*.05,R=43*pu,N1=12;
  /* tentáculos de cable: atrás */
  var TT=[[-26,24,-50,38,-62,49,0],[26,24,50,38,63,49,1.5],[-12,34,-22,50,-32,55,3],[12,34,24,49,33,56,4.2],[0,36,3,50,-1,57,5]];TT.forEach(function(q,i){var z=sin(a+q[6]),sx=q[0]<0?-1:1,X=cx+q[4]+z*4,Y=mn(140,cy+q[5]+cos(a+q[6])*2-(at&&i<2?16:0)-(wi&&i<2?30:0)+(td?-4:0));if(td)X=cx+q[4]*1.1;cabV(s,cx+q[0],cy+q[1],cx+q[2]-z*5,cy+q[3]-(wi&&i<2?14:0),X,Y,i<2?4.6:4,"a"+i,0)});
  /* brazos-garra en fases 2 y 3 */
  if(ph>=2)[[-1,0],[1,2]].forEach(function(q){var d=q[0],z=sin(a+q[1])*3,X=cx+d*(hit?66:70),Y=cy+(wi?-44:at?(tr?-46:-2):td?40:-30)+z;cabV(s,cx+d*30,cy-10,cx+d*(66+z*.4),cy+(at&&!tr?-26:td?0:8),X,Y,5.6,"g"+d,1)});
  /* púas de proteína */
  function pt(r,q){return[cx+cos(q)*r,cy+sin(q)*r*.94]}for(i=0;i<N1;i++){k=(i+.5)/N1*TAU+w*.02;var l=(L?20:ph===2?17:12)+(i%2?0:3)+at*4,A=pt(R-4,k),B=pt(R+l,k),R9=rot(B[0],B[1],k);if(sin(k)>.88)continue;T(s,A[0],A[1],B[0],B[1],2.4,1.8,"es",.05,{ink:"pu"+i});if(L)PG(s,pts(R9,[-3,-5,9,0,-3,5]),"ep",cos(k)+sin(k)<0?4:2,{ink:"pv"+i});else PG(s,pts(R9,[-2,-6,4,-5,2,0,4,5,-2,6]),"ep",cos(k)+sin(k)<0?4:2,{ink:"pv"+i})}
  /* membrana: polígono de doce lados con doble borde */
  function poli(r,j,q){var o=[];for(var i=0;i<N1;i++){var k=i/N1*TAU,z=r*(1+sin(a+i*1.9)*.02)*(L&&i%2?.62:1);var A=pt(z*(j||1),k+(q||0));o.push(A[0],A[1])}return o}
  if(L){PG(s,poli(R*1.12),"mf",2,{ink:"mb"});PG(s,poli(R*.98),"me",function(X,Y){return(X-cx)+(Y-cy)<-20?4:2},{nocast:1})}else{PG(s,poli(R),"mf",2,{ink:"mb"});PG(s,poli(R*.91),"me",function(X,Y){var u=(X-cx)/R,v=(Y-cy)/R;return u+v<-.75?4:u+v>.7?1:2},{nocast:1});PG(s,[cx-R*.62,cy-R*.5,cx-R*.36,cy-R*.72,cx-R*.22,cy-R*.7,cx-R*.54,cy-R*.36],"#ffffff",4,{nol:1,nocast:1});
   /* archivitos flotando dentro */[[-34,10,0],[33,-16,1],[30,22,2],[-28,-18,3]].forEach(function(q){var X=cx+q[0]*pu+sin(a+q[2])*1.4,Y=cy+q[1]*pu+cos(a+q[2])*1.4;PG(s,[X-3,Y-4,X+1,Y-4,X+3.4,Y-1.6,X+3.4,Y+4,X-3,Y+4],"or",q[2]%2?2:4,{ink:"or"})})}
  /* núcleo: cápside de seis lados con facetas y filo neón */
  var r=(L?33:29)*pu,H=[];for(i=0;i<6;i++){k=i/6*TAU+PI/6;H.push(cx+cos(k)*r,cy+2+sin(k)*r)}PG(s,H,"cp",2,{ink:"nu"});PG(s,[H[6],H[7],H[8],H[9],cx,cy-r*.38,cx-r*.6,cy+r*.1],"cp",4,{on:1,onm:["cp"]});PG(s,[H[0],H[1],H[2],H[3],cx,cy+r*.7,cx+r*.55,cy+r*.1],"cp",1,{on:1,onm:["cp"]});LL(s,H.concat([H[0],H[1]]),1,NE);
  
  /* tres ojos con intención y boca de píxeles */
  var ey=cy-1;if(L){/* el núcleo se abre de arriba abajo */PG(s,[cx-3,cy-r*.9,cx+4,cy-r*.9,cx+9,cy-6,cx+15,cy+10,cx+7,cy+r*.84,cx-6,cy+r*.84,cx-14,cy+10,cx-8,cy-6],"da",0,{on:1,onm:["cp"],ink:"rj"});for(i=0;i<5;i++){k=cy-2+i*5.4;var hw=[10,13,14.6,12,8][i]+at*1.5;PG(s,[cx-hw,k-2.6,cx-hw+7,k,cx-hw,k+2.8],"bo",2,{ink:"dn"});PG(s,[cx+hw,k-2.6,cx+hw-7,k,cx+hw,k+2.8],"bo",1,{ink:"dn"})}F(s,cx,cy+9,3.4+at*2,8,"ce",4);
   ojoV(s,cx-19,ey-4,8,p,1,"1",NE);ojoV(s,cx+20,ey-4,8,p,-1,"2",NE);ojoV(s,cx+.5,cy-19,7,p,0,"3",NE)}
  else{ojoV(s,cx-12,ey,8.4,p,1,"1",NE);ojoV(s,cx+13,ey,8.4,p,-1,"2",NE);ojoV(s,cx+.5,cy-15.5,6,p,0,"3",NE);var mo=at?9:wi?2:td?2.4:4.4,my=cy+13;PG(s,[cx-13,my-2,cx+14,my-2,cx+10,my+mo,cx-9,my+mo],"da",0,{ink:"bc"});for(i=0;i<6;i++)PG(s,[cx-12+i*4.2,my-2.4,cx-8+i*4.2,my-2.4,cx-10+i*4.2,my+1.4],"bo",2,{nol:1});if(mo>4)for(i=0;i<4;i++)PG(s,[cx-8+i*4.4,my+mo+.6,cx-4+i*4.4,my+mo+.6,cx-6+i*4.4,my+mo-3],NE,3,{nol:1})}
  /* ventanas pegadas */
  var V=ph===1?[[-37,27,13,9,"#3a5aff",1],[38,24,11,8,"#ff3f7c",2]]:ph===2?[[-40,-20,13,9,"#ff3f7c",2],[41,-18,13,9,"#3a5aff",1],[-42,16,14,10,"#3a5aff",0],[43,18,14,10,"#ff7a1f",2],[-16,37,13,8,"#ff7a1f",1],[17,38,13,8,"#ff3f7c",0]]:[[-48,32,11,8,"#ff2f4f",2],[50,28,11,8,"#18a058",1]];
  V.forEach(function(q,i){ventV(s,cx+q[0]*pu+(at?q[0]*.06:0),cy+q[1]*pu+sin(a+i*1.3)*1.4,q[2],q[3],q[4],i,q[5])});
  /* corona de alertas que flota */
  var ky=cy-R-(L?17:14)+cos(a)*1.4+(td?9:0)+wi*3,kx=cx+(td?6:0),nk=L?7:5;for(i=0;i<nk;i++){var o=i-(nk-1)/2,X=kx+o*(L?9.4:11),Y=ky-(3-ab(o))*2.4+ab(o)*.6+sin(a+i)*1,h=(L?17:14)-ab(o)*1.4;PG(s,[X-7,Y+3,X,Y-h,X+7,Y+3],"am",function(x1,y1){return x1<X-1?4:x1<X+3?2:1},{ink:"ko"+i});FX(s,X-.8,Y-h+6,1.8,h-9.5,"#120a26");FX(s,X-.8,Y-.6,1.8,1.8,"#120a26")}
  PG(s,[kx-(L?38:31),ky+1,kx+(L?39:32),ky+1,kx+(L?35:28),ky+9,kx-(L?34:27),ky+9],"oo",gr(kx-30,0,kx+30,0,4,1),{ink:"kb"});for(i=-2;i<3;i++)PG(s,[kx+i*12-2.4,ky+5,kx+i*12,ky+2.6,kx+i*12+2.4,ky+5,kx+i*12,ky+7.6],i%2?"ce":"da",2,{nol:1});
  if(hit||tr)for(i=0;i<10;i++){k=i/10*TAU+f;var rr=62+((i*7)%9)+f*3;FX(s,cx+cos(k)*rr,cy+sin(k)*rr*.86,3,3,i%2?NE:"#ffffff")}}};
/* ======================= MOTOR DE ANIMACIÓN ======================= */
function now(){return performance.now()/1000}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
function mio(e){return e&&e.boss&&!e.mini&&M[e.bid]}
/* qué cuadro toca: solo mira st, dash, tired, trans, ph y cuánto se movió en pantalla */
function cual(e,t){var tl=e.st==="tele",ph=cl(e.ph||1,1,3),z=e._a3||(e._a3={tl:false,t0:t,hit:0,x:e.x,y:e.y,v:0,tm:t,ph:ph,op:ph,tt:0,tr:false}),dt=t-z.tm;
 if(dt>.004){var v=Math.hypot(e.x-z.x,e.y-z.y)/dt;z.v+=(mn(v,400)-z.v)*mn(1,dt*7);z.x=e.x;z.y=e.y;z.tm=t}
 if(ph!==z.ph){z.op=z.ph;z.ph=ph;z.pt=t}
 var tr=e.trans>0;if(tr!==z.tr){z.tr=tr;z.tt=t;z.tl=tl;z.hit=0;if(tr&&!(t-z.pt<.3))z.op=ph}
 if(tr){var k=t-z.tt;if(k<.55)return["tele",rm()?1:2+Math.floor(t*15)%2,z.op,Math.floor(k*9)%2];if(k<.68)return["trans",0,ph,1];return["trans",Math.floor(t*9)%4,ph,0]}
 if(tl!==z.tl){if(!tl)z.hit=t+.5;z.tl=tl;z.t0=t}
 if(e.dash>0)return["hit",Math.floor(t*11)%3,ph];
 if(e.tired>0)return["tired",PX.paso(t*3.3)%4,ph];
 if(tl){k=t-z.t0;return["tele",k<.05?0:k<.11?PX.paso(.5):k<.22?1:rm()?1:2+Math.floor(t*15)%2,ph]}
 if(t<z.hit){k=.5-(z.hit-t);return["hit",mn(PX.paso(2.5),PX.paso(k/.5*3.2)),ph]}
 if(z.v>14)return["run",PX.paso(t*(z.v>60?12:8))%6,ph];
 var c=PX.paso(t*6.5),f=c%6;return["idle",Math.floor(c/6)%3===2&&f<1?6+f:f,ph]}
/* ---------- horno: un cuadro a la vez, con tiempo de sobra antes de la pelea ---------- */
var COOK=[],hT=0,HR=null;
function cocer(id,phs){phs.forEach(function(ph){[0,.5].forEach(function(m2){if(m2&&PX.paso(.5)!==.5)return;["idle","tele","hit","run","tired","trans"].forEach(function(st){if(m2&&st==="trans")return;for(var f=m2;f<(st==="idle"?7:st==="tele"&&m2?1:NF[st]);f++)COOK.push([id,st,f,ph])})})})}
function horno(cada){var t=now(),q;if(t-hT<cada)return;while(q=COOK.shift()){if(C[q[0]+"|"+q[1]+q[2]+"|"+q[3]])continue;hT=t;if(!mk(q[0],q[1],q[2],q[3],1)){COOK.unshift(q);hT=t-cada}return}}
/* si el cuadro exacto no está listo, usa un hermano del mismo estado para no trabar el celular */
function toma(id,st,f,ph){var k=C[id+"|"+st+f+"|"+ph];if(k)return k;if(f%1){k=C[id+"|"+st+Math.floor(f)+"|"+ph];if(k){if(!COOK.length||COOK[0][1]!==st||COOK[0][2]!==f||COOK[0][3]!==ph)COOK.unshift([id,st,f,ph]);return k}}for(var i=NF[st]-1;i>=0;i--)if(C[id+"|"+st+i+"|"+ph]){var q=COOK[0];if(!q||q[1]!==st||q[2]!==f||q[3]!==ph)COOK.unshift([id,st,f,ph]);return C[id+"|"+st+i+"|"+ph]}return mk(id,st,f,ph)}
/* entrada: brota del piso por renglones enteros (sin estirar) */
function brota(src,k){var c=src._br||(src._br={});if(c[k])return c[k];var v=document.createElement("canvas"),h=src.height,q=rd(h*(1-k/8));v.width=src.width;v.height=h;v.getContext("2d").drawImage(src,0,q);v._j3=src._j3+"b"+k;return c[k]=v}
function cuadro(e){var t=now(),q=cual(e,t),s=toma(e.bid,q[0],q[1],q[2]),c=N.R&&N.R.cine;e._ck=e._ck&&!e._ck.length?e._ck:[];
 if(q[3]&&N.S&&N.S.opts&&N.S.opts.flash!==false)return N.flashF(s,"tr","#ffffff");
 if(c&&c.e===e&&c.k==="jefe"&&c.t<.7&&!rm())return brota(s,cl(Math.ceil(c.t/.7*8),1,8));return s}
N.jefe3Cuadro=mk;var oJC=N.jefeCocer;N.jefeCocer=function(id){if(M[id])cocer(id,[1,2,3]);else if(oJC)oJC(id)};N.jefe3Cuantos=NF;
var oBS=N.bossSpr;N.bossSpr=function(e){if(mio(e))try{return cuadro(e)}catch(x){if(!N.J3_ERR){N.J3_ERR=String(x&&x.stack||x);console.error("jefes3",x)}}return oBS?oBS.apply(this,arguments):null};
/* siluetas de golpe: viven con su cuadro para no llenar la memoria */
var oFF=N.flashF;N.flashF=function(src,key,col){if(src&&src._j3){var c=src._fc||(src._fc={}),k=col||"#ffffff";if(!c[k]){c[k]=PX.flash(src,k);c[k]._j3=src._j3+k}return c[k]}return oFF.apply(this,arguments)};
/* altura: el centro de choque y la boca quedan en el cuerpo nuevo; e.r no cambia */
var oSp=BO.spawn;BO.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(mio(e)){e.h=M[id].eh;if(!C[id+"|idle0|1"])mk(id,"idle",0,1);if(!N.HOJAS_Z||N.HOJAS_Z.falta(id)){COOK.length=0;cocer(id,[1,2,3])}}return e};
var AN=N.ANIM;if(AN&&AN.e){var oAE=AN.e;AN.e=function(e,t){if(!mio(e))return oAE.apply(this,arguments);var dx=0;if(!rm()&&e.fl>0)dx=Math.floor(t*40)%2?1:-1;return{sx:1,sy:1,r:0,dx:dx}}}
if(AN&&AN.draw){var oAD=AN.draw;AN.draw=function(g,t){var R=N.R;if(R&&R!==HR&&R.t>5&&R.S){HR=R;COOK.length=0;var b=R.S.boss;Object.keys(C).forEach(function(k){if(k.indexOf("|idle0|1")<0&&k.indexOf(b+"|")!==0)delete C[k]});if(M[b]&&!(N.HOJA&&N.HOJA[b]))cocer(b,[1,2,3])}if(COOK.length)horno(R&&R.boss?.16:1.1);return oAD.apply(this,arguments)}}
/* acercamiento de la entrada y del cambio de fase: que enfoque la cara, no la panza */
if(AN&&AN.post){var oAP=AN.post;AN.post=function(){var c=N.R&&N.R.cine,e=c&&c.e;if(!mio(e)||!C[e.bid+"|idle0|1"])return oAP.apply(this,arguments);var h=e.h,m=M[e.bid];e.h=(C[e.bid+"|idle0|1"].height-3-m.face[1])*2;try{return oAP.apply(this,arguments)}finally{e.h=h}}}
var F2=N.FX2;if(F2){if(F2.bob){var oB=F2.bob;F2.bob=function(e,t){var m=mio(e);if(!m)return oB.apply(this,arguments);return m.fly&&!(e.tired>0)?rd(2+1.6*sin(t*2.2)):0}}
 /* los accesorios y el velo rojo de antes iban sobre el dibujo viejo: con el nuevo ya están dentro de cada cuadro */
 if(F2.post){var oPo=F2.post;F2.post=function(g,e){if(!mio(e))return oPo.apply(this,arguments);var ph=e.ph,d=e.dead;e.ph=mn(ph||1,2);e.dead=1;try{return oPo.apply(this,arguments)}finally{e.ph=ph;e.dead=d}}}}
/* globos de texto y estrellitas de cansado, arriba de la cabeza nueva */
function caja(src){if(src._bx)return src._bx;var w=src.width,h=src.height,d=src.getContext("2d").getImageData(0,0,w,h).data,a=w,b=h,c=0,e=0;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}return src._bx=[a,b,c+1,e+1]}
var oBD=BO.draw;BO.draw=function(){var R=N.R,b=R&&R.boss,h;if(!mio(b)||b.dead||!C[b.bid+"|idle0|1"])return oBD.apply(this,arguments);h=b.h;var s=C[b.bid+"|idle0|1"];b.h=mx(h,s.height-caja(s)[1]-4);try{return oBD.apply(this,arguments)}finally{b.h=h}};
/* ======================= RETRATOS ======================= */
var oRJ=N.retratoJefe;N.retratoJefe=function(id,size,oculto){var m=M[id];if(!m)return oRJ?oRJ.apply(this,arguments):null;size=size||72;var c=document.createElement("canvas");c.className="cxs";c.width=c.height=size;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 try{var s=mk(id,"idle",0,1),b=caja(s),w=b[2]-b[0],h=b[3]-b[1],f=m["face"+size]||m.face,sx=w<=size-2?b[0]-Math.floor((size-w)/2):cl(rd(f[0]-size/2),b[0]-1,b[2]+1-size),sy=h<=size-2?b[1]-Math.floor((size-h)/2):cl(rd(f[1]-size*.5),b[1]-1,b[3]+1-size);
  g.drawImage(oculto?PX.flash(s,"#2a2058"):s,-sx,-sy)}catch(e){g.fillStyle="#2a2058";g.fillRect(size/4,size/4,size/2,size/2)}return c};
/* un solo acceso a los cuadros de todos los jefes */
var _k0=N._mk;N._mk=function(id,st,f,ph){return M[id]?mk(id,st,f,ph):_k0?_k0(id,st,f,ph):null};
})(N);
