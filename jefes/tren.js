/* EL GUSANO TREN · jefe de la zona 4 (metro). Tres fases: Sale del túnel (cobra enroscada con cara de conductor), Hora pico (ciempiés arqueado con quitapiedras),
   Sin frenos (la cabina abierta en cuatro pétalos con la caldera adentro). El último de la línea: el tren de las 11:58 al que le quitaron los frenos.
   Motor de rampas de los otros jefes: cada pixel guarda rampa + tono + capa y la luz se decide por planos duros. El cuerpo es una espina en el espacio:
   los vagones y fuelles se doblan sobre ella, así que mover al gusano es mover los puntos de su espina. Se dibuja viendo a la derecha. */
(function(){"use strict";
/* ═════════ 01 · MOTOR ═════════ */
var TAU=Math.PI*2,PI=Math.PI,RD=PI/180,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round,sq=Math.sqrt,at=Math.atan2;
var INK="#07050e";
function cl(v,a,b){return v<a?a:v>b?b:v}
function mz(a,b,t){return a+(b-a)*t}
function md(a,b){a%=b;return a<0?a+b:a}
function hh(a,b,c){var h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul((c||0)|0,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn(x,y,s){var a=fl(x),b=fl(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=hh(a,b,s),q=hh(a+1,b,s),r=hh(a,b+1,s),t=hh(a+1,b+1,s);return p+(q-p)*u+(r-p)*v+(p-q-r+t)*u*v}
/* curva suave (Catmull-Rom) sobre listas planas de k números por punto */
function sp(p,k,cerr,D){k=k||2;D=D||6;var n=p.length/k,o=[],i,j,q,N=cerr?n:n-1;function g(i,q){i=cerr?md(i,n):cl(i,0,n-1);return p[i*k+q]}
 for(i=0;i<N;i++)for(j=0;j<D;j++){var t=j/D,t2=t*t,t3=t2*t;for(q=0;q<k;q++){var a=g(i-1,q),b=g(i,q),c=g(i+1,q),d=g(i+2,q);o.push(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3))}}
 if(!cerr)for(q=0;q<k;q++)o.push(g(n-1,q));return o}
/* articulación: gira, espeja y mueve una lista de puntos */
function mv(p,X,Y,a,ex,ey){var c=cos(a||0),s=sin(a||0),o=[];if(ex==null)ex=1;if(ey==null)ey=ex<0?-ex:ex;for(var i=0;i<p.length;i+=2){var x=p[i]*ex,y=p[i+1]*ey;o.push(X+x*c-y*s,Y+x*s+y*c)}return o}
function Lz(w,h){var n=w*h;this.w=w;this.h=h;this.r=new Array(n);this.t=new Int8Array(n);this.l=new Int32Array(n);this.k=new Uint8Array(n);this.s=new Int32Array(n);this.q=new Int32Array(n);this.n=1000;this.ox=0;this.oy=0}
var A={u:0,w:0,d:0,nx:0,ny:0,s:0,r:1},Z=Lz.prototype;
/* núcleo. op: en=solo sobre esas capas · no=nunca sobre esas · g=capa propia · li=tono de la línea (0 por defecto, -1 sin línea) · lt=tinta total
   so=[dx,dy,cuánto] sombra arrojada · sb=solo debajo de lo ya pintado · fx=sin contorno */
Z.f=function(te,bb,R,fo,op){op=op||{};var w=this.w,h=this.h,ox=this.ox,oy=this.oy,id=op.g||++this.n,st=++this.n,S=this.s,I=[],Tn=[],i,j,x,y,k,en=op.en?[].concat(op.en):null,no=op.no?[].concat(op.no):null,
 x0=mx(0,fl(bb[0]+ox)),y0=mx(0,fl(bb[1]+oy)),x1=mn(w-1,Math.ceil(bb[2]+ox)),y1=mn(h-1,Math.ceil(bb[3]+oy)),fn=typeof fo==="function";if(fo==null)fo=2;
 for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){i=y*w+x;if(en&&en.indexOf(this.l[i])<0)continue;if(no&&no.indexOf(this.l[i])>=0)continue;if(op.sb&&this.r[i])continue;var X=x+.5-ox,Y=y+.5-oy;if(this.cp&&!this.cp(X,Y))continue;if(!te(X,Y))continue;if(op.cl&&!op.cl(X,Y))continue;var v=fn?fo(X,Y,A):fo;if(v==null)continue;S[i]=st;I.push(i);Tn.push(v)}
 if(op.so){var q=this.q,dd=op.so[1]*w+op.so[0],sn=op.sno?[].concat(op.sno):null;for(k=0;k<I.length;k++){j=I[k]+dd;if(j<0||j>=w*h||!this.r[j]||S[j]===st||this.k[j]&2||q[j]===st||(sn&&sn.indexOf(this.l[j])>=0))continue;q[j]=st;this.t[j]=mx(this.t[j]>0?1:0,this.t[j]-(op.so[2]||1))}}
 var RR=typeof R==="function"?null:R;
 for(k=0;k<I.length;k++){i=I[k];this.r[i]=RR||R(i%w+.5-ox,fl(i/w)+.5-oy);this.t[i]=cl(rd(Tn[k]),0,this.r[i].length-1);if(!op.mg&&!en)this.l[i]=id;this.k[i]=op.fx?3:op.v?2:0}
 if(op.li!==-1&&!en&&!op.fx){var li=op.li||0,N=[-1,1,-w,w];for(k=0;k<I.length;k++)for(j=0;j<4;j++){i=I[k]+N[j];if(i<0||i>=w*h||S[i]===st||!this.r[i]||this.l[i]===id||(op.nl&&op.nl.indexOf(this.l[i])>=0))continue;this.r[i]=op.lt?TINTA:(op.lr||RR||this.r[I[k]]);this.t[i]=op.lt?0:li;this.l[i]=-1;this.k[i]=0}}
 return id};
var TINTA=[INK];
Z.poly=function(p,R,fo,op){var a=1e9,b=1e9,c=-1e9,d=-1e9,n=p.length;for(var i=0;i<n;i+=2){a=mn(a,p[i]);c=mx(c,p[i]);b=mn(b,p[i+1]);d=mx(d,p[i+1])}
 return this.f(function(x,y){var q=false;for(var i=0,j=n-2;i<n;j=i,i+=2){var yi=p[i+1],yj=p[j+1];if((yi>y)!==(yj>y)&&x<(p[j]-p[i])*(y-yi)/(yj-yi)+p[i])q=!q}return q},[a-1,b-1,c+1,d+1],R,fo,op)};
Z.cur=function(p,R,fo,op){return this.poly(sp(p,2,1,(op&&op.D)||6),R,fo,op)};
Z.ell=function(cx,cy,rx,ry,R,fo,op){return this.f(function(x,y){var a=(x-cx)/rx,b=(y-cy)/ry;A.nx=a;A.ny=b;A.d=a*a+b*b;return A.d<=1},[cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1],R,fo,op)};
Z.rec=function(x,y,w,h,R,fo,op){return this.f(function(a,b){return a>=x&&a<x+w&&b>=y&&b<y+h},[x-1,y-1,x+w+1,y+h+1],R,fo,op)};
/* tubo de grosor variable: p=[x,y,r,…]. A.u a lo largo (0..1), A.w a lo ancho (-1..1), A.s en pixeles, A.nx/ny normal */
function tubT(p,D){var q=sp(p,3,0,D||5),n=q.length/3,L=[0],i,M=0,a=1e9,b=1e9,c=-1e9,d=-1e9;for(i=1;i<n;i++)L.push(L[i-1]+Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]));for(i=0;i<n;i++){var r=q[i*3+2]=mx(.3,q[i*3+2]);a=mn(a,q[i*3]-r);c=mx(c,q[i*3]+r);b=mn(b,q[i*3+1]-r);d=mx(d,q[i*3+1]+r)}
 /* rejilla por tramos: mismo resultado que medir contra toda la curva, muchísimo más rápido (se consulta en centros de pixel) */
 var gx=fl(a)-1,gy=fl(b)-1,gw=mn(420,Math.ceil(c)-gx+2),gh=mn(420,Math.ceil(d)-gy+2),GB=null,Gi,Gt;
 function arma(){GB=new Float32Array(gw*gh).fill(1.0001);Gi=new Int16Array(gw*gh).fill(-1);Gt=new Float32Array(gw*gh);for(var i=0;i<n-1;i++){var x1=q[i*3],y1=q[i*3+1],dx=q[i*3+3]-x1,dy=q[i*3+4]-y1,l2=dx*dx+dy*dy||1e-6,r1=q[i*3+2],dr=q[i*3+5]-r1,M=mx(r1,q[i*3+5]),X0=mx(0,fl(mn(x1,x1+dx)-M)-gx),X1=mn(gw-1,Math.ceil(mx(x1,x1+dx)+M)-gx),Y0=mx(0,fl(mn(y1,y1+dy)-M)-gy),Y1=mn(gh-1,Math.ceil(mx(y1,y1+dy)+M)-gy);for(var y=Y0;y<=Y1;y++)for(var x=X0;x<=X1;x++){var px=x+gx+.5,py=y+gy+.5,t=((px-x1)*dx+(py-y1)*dy)/l2;t=t<0?0:t>1?1:t;var ex=px-x1-dx*t,ey=py-y1-dy*t,r=r1+dr*t,k=(ex*ex+ey*ey)/(r*r),z=y*gw+x;if(k<GB[z]){GB[z]=k;Gi[z]=i;Gt[z]=t}}}}
 var te=function(x,y){if(!GB)arma();var u=fl(x)-gx,v=fl(y)-gy;if(u<0||v<0||u>=gw||v>=gh)return false;var z=v*gw+u,i=Gi[z];if(i<0)return false;var t=Gt[z],x1=q[i*3],y1=q[i*3+1],dx=q[i*3+3]-x1,dy=q[i*3+4]-y1,l=sq(dx*dx+dy*dy||1e-6),r=q[i*3+2]+(q[i*3+5]-q[i*3+2])*t,ex=x-x1-dx*t,ey=y-y1-dy*t;A.d=GB[z];A.nx=ex/r;A.ny=ey/r;A.w=(ex*-dy+ey*dx)/l/r;A.s=L[i]+l*t;A.u=A.s/L[n-1];A.r=r;A.a=at(dy,dx);return true};
 return{te:te,bb:[a-1,b-1,c+1,d+1],L:L[n-1],q:q,n:n}}
Z.tubo=function(p,R,fo,op){var T=tubT(p,op&&op.D);return this.f(T.te,T.bb,R,fo||luzT(0),op)};
/* luz de tubo en tres planos duros; b sube o baja el corte */
function luzT(b,hi,m,lo){b=b||0;if(hi==null)hi=4;if(m==null)m=3;if(lo==null)lo=2;return function(x,y,A){var v=-.55*A.nx-.7*A.ny+b;return v>.52?hi:v>-.28?m:v>-.72?lo:lo-1}}
/* línea limpia de 1 pixel (sin escalones dobles); op.sp curva, op.g grosor · op.rel: t es cuánto sube o baja el tono que ya está */
Z.ln=function(p,R,t,op){op=op||{};if(op.sp)p=sp(p,2,op.ce,op.D||6);var P=[],ox=this.ox,oy=this.oy,i;for(i=0;i<p.length-2;i+=2){var x0=fl(p[i]+ox),y0=fl(p[i+1]+oy),x1=fl(p[i+2]+ox),y1=fl(p[i+3]+oy),dx=ab(x1-x0),dy=-ab(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(;;){var m=P.length;if(!m||P[m-1][0]!==x0||P[m-1][1]!==y0)P.push([x0,y0]);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
 for(i=1;i<P.length-1;i++){var a=P[i-1],b=P[i],c=P[i+1];if((a[0]===b[0]||a[1]===b[1])&&(c[0]===b[0]||c[1]===b[1])&&a[0]!==c[0]&&a[1]!==c[1]){P.splice(i,1);i--}}
 var w=this.w,h=this.h,en=op.en?[].concat(op.en):null,id=op.g2||++this.n,fn=typeof t==="function",N=P.length;for(i=0;i<N;i++)for(var j=0;j<(op.g||1);j++){var X=P[i][0]+(op.gx?j:0),Y=P[i][1]+(op.gx?0:j);if(X<0||Y<0||X>=w||Y>=h||this.cp&&!this.cp(X-ox,Y-oy))continue;var k=Y*w+X;if(en&&en.indexOf(this.l[k])<0)continue;if(op.on&&!this.r[k])continue;if(op.sb&&this.r[k])continue;var v=fn?t(i/(N-1||1),i,j):t;if(v==null)continue;if(op.rel){if(this.r[k]&&this.l[k]!==-1)this.t[k]=cl(this.t[k]+v,op.mi||0,this.r[k].length-1);continue}this.r[k]=R;this.t[k]=cl(rd(v),0,R.length-1);if(!op.mg&&!en)this.l[k]=id;this.k[k]=op.fx?3:0}return id};
Z.pt=function(x,y,R,t,op){op=op||{};var X=fl(x+this.ox),Y=fl(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h||this.cp&&!this.cp(x,y))return this;var i=Y*this.w+X;if(op.en&&[].concat(op.en).indexOf(this.l[i])<0)return this;if(op.on&&!this.r[i])return this;this.r[i]=R;this.t[i]=cl(t,0,R.length-1);if(op.fx){this.k[i]=3;this.l[i]=++this.n}else if(!op.en&&(!this.l[i]||op.g))this.l[i]=op.g||++this.n;return this};
Z.pts=function(a,R,t,op){for(var i=0;i<a.length;i+=2)this.pt(a[i],a[i+1],R,t,op);return this};
/* mapa a mano: letra → [rampa,tono] */
Z.mapa=function(x,y,rows,key,op){op=op||{};var g=op.g||++this.n;x=rd(x);y=rd(y);for(var j=0;j<rows.length;j++)for(var i=0;i<rows[j].length;i++){var c=key[rows[j][op.es?rows[j].length-1-i:i]];if(c)this.pt(x+i,y+j,c[0],c[1],{g:g,en:op.en,on:op.on,fx:op.fx})}return g};
Z.capa=function(x,y){var X=fl(x+this.ox),Y=fl(y+this.oy);return X<0||Y<0||X>=this.w||Y>=this.h?0:this.l[Y*this.w+X]};
/* sube o baja tonos de una zona sin salirse de su rampa */
Z.tono=function(te,bb,d,op){op=op||{};var w=this.w,en=op.en?[].concat(op.en):null,x0=mx(0,fl(bb[0]+this.ox)),x1=mn(w-1,Math.ceil(bb[2]+this.ox)),y0=mx(0,fl(bb[1]+this.oy)),y1=mn(this.h-1,Math.ceil(bb[3]+this.oy));for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var i=y*w+x;if(!this.r[i]||this.l[i]===-1&&!op.li||this.k[i]&2||(en&&en.indexOf(this.l[i])<0))continue;if(te(x+.5-this.ox,y+.5-this.oy))this.t[i]=cl(this.t[i]+d,op.mi||0,this.r[i].length-1)}return this};
function enP(p){var n=p.length;return function(x,y){var q=false;for(var i=0,j=n-2;i<n;j=i,i+=2){var yi=p[i+1],yj=p[j+1];if((yi>y)!==(yj>y)&&x<(p[j]-p[i])*(y-yi)/(yj-yi)+p[i])q=!q}return q}}
function cj(p){var a=1e9,b=1e9,c=-1e9,d=-1e9;for(var i=0;i<p.length;i+=2){a=mn(a,p[i]);c=mx(c,p[i]);b=mn(b,p[i+1]);d=mx(d,p[i+1])}return[a-1,b-1,c+1,d+1]}
Z.tonoP=function(p,d,op){return this.tono(enP(p),cj(p),d,op)};
/* contraluz: 1 pixel por dentro del borde derecho/inferior, solo donde sel(x,y,capa) diga. sel regresa [rampa,tono] */
Z.contra=function(sel,op){op=op||{};var w=this.w,h=this.h,L=[],dx=op.iz?-1:1;for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var i=y*w+x;if(!this.r[i]||this.k[i]&1)continue;var a=!this.r[i+dx],b=op.ab&&!this.r[i+w];if(!a&&!b)continue;var c=sel(x-this.ox,y-this.oy,this.l[i],a,b);if(c)L.push([i,c])}for(i=0;i<L.length;i++){this.r[L[i][0]]=L[i][1][0];this.t[L[i][0]]=L[i][1][1]}return this};
/* cambia de rampa sin tocar el tono (vidrio, luz de color) */
Z.tinte=function(te,bb,de,a,d,en){var w=this.w,x0=mx(0,fl(bb[0]+this.ox)),x1=mn(w-1,Math.ceil(bb[2]+this.ox)),y0=mx(0,fl(bb[1]+this.oy)),y1=mn(this.h-1,Math.ceil(bb[3]+this.oy));for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var i=y*w+x;if(this.r[i]!==de||en&&this.l[i]!==en||!te(x+.5-this.ox,y+.5-this.oy))continue;this.r[i]=a;this.t[i]=cl(this.t[i]+(d||0),0,a.length-1)}return this};
/* junta pixeles sueltos en racimos: el que no tiene ningún vecino igual toma el color que más lo rodea. fijas: rampas intocables (ojos, boca) */
Z.junta=function(fijas,v){var w=this.w,h=this.h,N=[-1,1,-w,w,-w-1,-w+1,w-1,w+1];for(v=v||2;v--;){var L=[];for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var i=y*w+x,r=this.r[i],t=this.t[i];if(!r||fijas.indexOf(r)>=0||this.k[i]&1)continue;var ig=0,C=[],k,j;for(k=0;k<8;k++){j=i+N[k];if(this.r[j]===r&&this.t[j]===t){ig=1;break}}if(ig)continue;for(k=0;k<8;k++){j=i+N[k];if(!this.r[j]||fijas.indexOf(this.r[j])>=0)continue;for(var q=0;q<C.length;q++)if(C[q][0]===this.r[j]&&C[q][1]===this.t[j])break;if(q===C.length)C.push([this.r[j],this.t[j],0]);C[q][2]+=(k<4?1.4:1)+(this.r[j]===r?.9:0)-ab(this.t[j]-t)*.1}C.sort(function(a,b){return b[2]-a[2]});if(C[0])L.push([i,C[0][0],C[0][1]])}for(k=0;k<L.length;k++){this.r[L[k][0]]=L[k][1];this.t[L[k][0]]=L[k][2]}}return this};
Z.pega=function(o,x,y){for(var j=0;j<o.h;j++)for(var i=0;i<o.w;i++){var k=j*o.w+i;if(!o.r[k])continue;var X=i+x,Y=j+y;if(X<0||Y<0||X>=this.w||Y>=this.h)continue;var q=Y*this.w+X;this.r[q]=o.r[k];this.t[q]=o.t[k];this.l[q]=o.l[k];this.k[q]=o.k[k]}return this};
/* salida: contorno de tinta parejo y colores */
var CC={};function n32(c){var v=CC[c];if(v===undefined){var n=parseInt(c.slice(1),16);v=CC[c]=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16&255)>>>0}return v}
Z.sal=function(){var w=this.w,h=this.h,n=w*h,cv=document.createElement("canvas");cv.width=w;cv.height=h;var g=cv.getContext("2d"),id=g.createImageData(w,h),D=new Uint32Array(id.data.buffer),i,x,y,K=n32(INK),r=this.r,k=this.k;
 for(i=0;i<n;i++)if(r[i])D[i]=n32(r[i][this.t[i]]);
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(r[i])continue;if(x>0&&r[i-1]&&!(k[i-1]&1)||x<w-1&&r[i+1]&&!(k[i+1]&1)||y>0&&r[i-w]&&!(k[i-w]&1)||y<h-1&&r[i+w]&&!(k[i+w]&1))D[i]=K}
 g.putImageData(id,0,0);return cv};
function homo(q){var x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],x3=q[6],y3=q[7],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,h=(dx1*dy3-dx3*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0,
 A1=e-f*h,B1=c*h-b,C1=b*f-c*e,D1=f*g-d,E1=a-c*g,F1_=c*d-a*f,G1=d*h-e*g,H1=b*g-a*h,I1=a*e-b*d;return function(x,y){var w=G1*x+H1*y+I1;return[(A1*x+B1*y+C1)/w,(D1*x+E1*y+F1_)/w]}}
function camara(o){var cy=cos(o.yaw),sy=sin(o.yaw),cp=cos(o.pit),sp_=sin(o.pit),cr=cos(o.rol||0),sr=sin(o.rol||0),D=o.D||190,k=o.k||1,z0=o.z0||0;
 return function(x,y,z){var X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp_;Z=y*sp_+Z*cp+z0;var f=D/mx(26,D-Z);var U=X*cr-Y*sr,V=X*sr+Y*cr;return[o.x+k*U*f,o.y-k*V*f,Z,f*k]}}
function enTubo(T,s,w){var q=T.q,n=T.n,a=0,i;s=cl(s,0,T.L);for(i=0;i<n-1;i++){var dx=q[i*3+3]-q[i*3],dy=q[i*3+4]-q[i*3+1],l=Math.hypot(dx,dy);if(a+l>=s||i===n-2){var t=l?(s-a)/l:0,r=mz(q[i*3+2],q[i*3+5],t);return[q[i*3]+dx*t-dy/l*r*w,q[i*3+1]+dy*t+dx/l*r*w,at(dy,dx),r]}a+=l}}
function mezcla(a,b,t){if(a==null&&b==null)return null;if(typeof a==="string"||typeof b==="string"||typeof a==="boolean"||typeof b==="boolean")return t<.5?a:b;if(typeof a==="number"||typeof b==="number")return(a||0)+((b||0)-(a||0))*t;
 if(Array.isArray(a)||Array.isArray(b)){a=a||[];b=b||[];var o=[];for(var i=0;i<mx(a.length,b.length);i++)o.push(mezcla(a[i],b[i],t));return o}
 var r={},k;for(k in a||{})r[k]=mezcla(a[k],b&&b[k],t);for(k in b||{})if(!(k in r))r[k]=mezcla(a&&a[k],b[k],t);return r}
function suma(a,b){if(b==null)return a;if(a==null)return b;if(typeof b==="string"||typeof b==="boolean"||typeof a==="string")return b;if(typeof a==="number")return a+(b||0);if(Array.isArray(a)){return a.map(function(v,i){return suma(v,b[i])})}var r={},k;for(k in a)r[k]=k in b?suma(a[k],b[k]):a[k];for(k in b)if(!(k in r))r[k]=b[k];return r}
/* curvas: i arranca lento · o frena · io ambas · x se pasa y regresa · l pareja · c corta */
var CUR={i:function(t){return t*t*t},o:function(t){return 1-Math.pow(1-t,3)},io:function(t){return t*t*(3-2*t)},x:function(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},l:function(t){return t},c:function(){return 1}};
/* K=[[cuadro,diferencia,curva con la que se llega],…] */
function claves(f,K){if(f<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(f<=K[i][0]){var t=(f-K[i-1][0])/(K[i][0]-K[i-1][0]);return mezcla(K[i-1][1],K[i][1],(CUR[K[i][2]||"io"])(t))}return K[K.length-1][1]}
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a crema. 0 es siempre la línea de su material */
var VER=["#071722","#0f3547","#1b6672","#36a394","#86dab2","#e2f9d6"],   /* pintura verde agua */
 CRE=["#2c1f38","#6f5a72","#ab9590","#dcc9a6","#fbf0cd","#ffffff"],       /* franja crema */
 FIE=["#0d0f20","#252b4c","#4a567c","#8494b2","#c6d4de","#fbfef2"],       /* fierro */
 HUL=["#07060f","#15132a","#2a2749","#4b4774","#8583ae"],                 /* hule, fuelle y vidrio apagado */
 AMA=["#30121f","#8a3f1e","#df8a1a","#ffc740","#ffee9a","#fffef0"],       /* luz de vagón, faros */
 AZU=["#090b20","#182153","#2c4392","#5574cf","#a9c2f7","#f0f6ff"],       /* gorra de lámina */
 ORO=["#2e1220","#7c3d1c","#c77d22","#f6bd48","#fff0a8"],                 /* latón */
 ROJ=["#22071a","#61102f","#bb2432","#f45a40","#ffb487"],                 /* rojo de calavera y lengua */
 IRI=["#07050e","#0d3a4c","#17757c","#3cc3a8","#c4f7d8"],                 /* iris */
 BOC=["#0a0412","#230a22","#4a1532","#80283f","#c2543f"],                 /* adentro de la boca */
 BIG=["#0a0713","#221a33","#453a59","#7d7090","#c2b6cc"],                 /* bigote de escobilla */
 OXI=["#240e1a","#5e2826","#a4542c","#de944c"],                           /* óxido */
 VAP=["#54507e","#8f8fbb","#c5cbe4","#f1f6fb","#ffffff"],                 /* vapor */
 POL=["#30233f","#6d5b6e","#a8937f","#dccbaa","#fff3d6"],                 /* polvo */
 ELE=["#0c2a5c","#1560b4","#2fb4f6","#9bf0ff","#f6ffff"],                 /* arco eléctrico */
 FUE=["#2e0814","#8a1a1c","#e2460f","#ff8a16","#ffce3e","#fffac4"],       /* lumbre */
 HUM=["#1a1428","#30263f","#4f4260","#7d6c88","#b3a3b2"],                 /* humo */
 SOM=["#07050e","#140f26","#241c40","#3a3160"],                           /* gente de sombra */
 BOL=["#4a1f3a","#c05a4a","#ffa65a","#ffe2a0"],                           /* boletos */
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"];                 /* neón de la calle */
/* tonos casi iguales entre rampas se juntan aquí, siempre en el mismo orden: así ningún estado cambia de matiz según cómo se hornee */
var CON=["#191424","#433d50","#726b7c","#a49d9d","#d2cab5"];                    /* andén de concreto */
(function(){var U=24,Q=[INK];function rg(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}function lj(a,b){a=rg(a);b=rg(b);var r=a[0]-b[0],g=a[1]-b[1],z=a[2]-b[2],m=(a[0]+b[0])/2;return Math.sqrt((2+m/256)*r*r+4*g*g+(2+(255-m)/256)*z*z)}
 [VER,CRE,FIE,HUL,AMA,AZU,ORO,ROJ,IRI,BOC,BIG,OXI,VAP,POL,ELE,FUE,HUM,SOM,BOL,NEO,CON].forEach(function(P){for(var i=0;i<P.length;i++){var b=1e9,q=P[i];Q.forEach(function(c){var d=lj(P[i],c);if(d<b){b=d;q=c}});if(b<=U)P[i]=q;else Q.push(P[i])}})})();
/* ═════════ 03 · ESPACIO ═════════ x derecha, y arriba, z hacia quien mira */
function vk(a,b,k){return[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]}
function vp(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function vx(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function vu(a){var l=sq(vp(a,a))||1;return[a[0]/l,a[1]/l,a[2]/l]}
function vm(a,b,t){return[mz(a[0],b[0],t),mz(a[1],b[1],t),mz(a[2],b[2],t)]}
function vd(a,b){return sq((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1])+(a[2]-b[2])*(a[2]-b[2]))}
/* cámara del mundo: o={x,y pantalla del origen, pit, yaw, D}. V(p)→[x,y,hondura,escala]; V.n gira una normal; V.mira dice si una cara voltea hacia nosotros */
function mundo(o){var es=o.e||1,cp=cos(o.pit),sp_=sin(o.pit),cy=cos(o.yaw||0),sy=sin(o.yaw||0),D=o.D||420,cr=cos(o.rol||0),sr=sin(o.rol||0);
 function cam(p){var X=p[0]*cy+p[2]*sy,Z=-p[0]*sy+p[2]*cy;return[X,p[1]*cp-Z*sp_,p[1]*sp_+Z*cp]}
 var V=function(p){var c=cam(p),f=es*D/mx(60,D-c[2]),X=c[0]*cr-c[1]*sr,Y=c[0]*sr+c[1]*cr;return[o.x+X*f,o.y-Y*f,c[2],f]};
 V.n=function(v){var c=cam(v);return[c[0]*cr-c[1]*sr,c[0]*sr+c[1]*cr,c[2]]};V.mira=function(p,n){var c=cam(p),m=cam(n);return m[0]*-c[0]+m[1]*-c[1]+m[2]*(D-c[2])};return V}
var LUZ=vu([-.6,.7,.5]);
function luzP(n,b){var v=vp(n,LUZ)+(b||0);return v>.74?4:v>.36?3:v>-.06?2:1}
/* espina: puntos de 8 números [x,y,z, arriba x,y,z, medio ancho, medio alto] de la cabeza a la cola. E(s) con s de 0 a 1 → cuadro local */
function espina(p,D){var q=sp(p,8,0,D||12),n=q.length/8,S=[0],i;for(i=1;i<n;i++)S.push(S[i-1]+vd([q[i*8],q[i*8+1],q[i*8+2]],[q[i*8-8],q[i*8-7],q[i*8-6]]));var T=S[n-1];
 function pto(i){return[q[i*8],q[i*8+1],q[i*8+2]]}
 function tan(i){return vu(vk(pto(mn(n-1,i+1)),pto(mx(0,i-1)),-1))}
 var E=function(s){s=cl(s,0,1)*T;var a=0,b=n-1;while(b-a>1){var m=(a+b)>>1;if(S[m]<=s)a=m;else b=m}var t=(s-S[a])/((S[a+1]-S[a])||1),c=vm(pto(a),pto(a+1),t),d=vu(vm(tan(a),tan(a+1),t)),h=[0,0,0,0,0],k;for(k=0;k<5;k++)h[k]=mz(q[a*8+3+k],q[a*8+11+k],t);
  var u=vu([h[0],h[1],h[2]]);u=vu(vk(u,d,-vp(u,d)));return{c:c,t:d,u:u,r:vx(u,[-d[0],-d[1],-d[2]]),w:h[3],h:h[4]}};E.T=T;return E}
function en3(f,x,y,k){k=k||1;return[f.c[0]+(f.r[0]*f.w*x+f.u[0]*f.h*y)*k,f.c[1]+(f.r[1]*f.w*x+f.u[1]*f.h*y)*k,f.c[2]+(f.r[2]*f.w*x+f.u[2]*f.h*y)*k]}
function P2(V,L3){var o=[];for(var i=0;i<L3.length;i++){var q=V(L3[i]);o.push(q[0],q[1])}return o}
function N2(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
function luzN(nx,ny){return-.55*nx-.75*ny}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],typeof r==="number"?r:r[i/2]);return o}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function sq2(v){return sq(mx(0,v))}
/* codo en el espacio: hombro S, mano T, largos l1 l2; po hacia dónde se dobla. Si no alcanza, el brazo se estira un poco */
function codo(S,T,l1,l2,po){var d=vk(T,S,-1),l=mx(1,sq(vp(d,d))),u=[d[0]/l,d[1]/l,d[2]/l],D=mn(l,(l1+l2)*.995),a=(l1*l1-l2*l2+D*D)/(2*D),h=sq2(l1*l1-a*a),q=vu(vk(po,u,-vp(po,u)));return vk(vk(S,u,a*l/D),q,h)}
/* temblor en pixeles enteros, sin azar entre corridas */
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
/* sombra que una capa completa echa sobre lo que ya estaba pintado (una sola vez por pixel) */
function echa(L,g,dx,dy,k,sal){var w=L.w,h=L.h,J=[],x,y,i,j;g=[].concat(g);for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(!L.r[i]||g.indexOf(L.l[i])<0)continue;var X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;j=Y*w+X;if(!L.r[j]||g.indexOf(L.l[j])>=0||L.l[j]===-1||L.k[j]&2||sal&&sal.indexOf(L.l[j])>=0)continue;J.push(j)}J.forEach(function(j){L.t[j]=mx(L.t[j]>0?1:0,L.t[j]-(k||1))})}
/* ═════════ 04 · VAGONES, FUELLES Y RUEDAS ═════════ */
/* sección del vagón: techo, hombros, costado, faldón y panza */
var SEC=[[-.6,1],[.6,1],[1,.6],[1,-.62],[.84,-1],[-.84,-1],[-1,-.62],[-1,.6]];
function nSec(k,w,h){var p=SEC[k],q=SEC[(k+1)%8],n=N2(-(q[1]-p[1])*h,(q[0]-p[0])*w);return n}
/* dibuja un tramo de espina de s0 a s1 con la sección SEC; pin(k,cara,tono,j)→[rampa,tono] */
function tramo(L,V,E,s0,s1,N,g,pin,esc){var F=[],j,k,or=[];for(j=0;j<=N;j++){var f=E(mz(s0,s1,j/N)),e=esc?esc(j):1;f.w*=e;f.h*=e;f.q=SEC.map(function(c){return V(en3(f,c[0],c[1]))});F.push(f)}
 for(j=0;j<N;j++)or.push([j,F[j].q[0][2]+F[j].q[3][2]+F[j].q[5][2]+F[j+1].q[0][2]+F[j+1].q[3][2]+F[j+1].q[5][2]]);or.sort(function(a,b){return a[1]-b[1]});
 or.forEach(function(o){var a=F[o[0]],b=F[o[0]+1];for(k=0;k<8;k++){var k2=(k+1)%8,n2=nSec(k,a.w,a.h),n=vu([a.r[0]*n2[0]+a.u[0]*n2[1],a.r[1]*n2[0]+a.u[1]*n2[1],a.r[2]*n2[0]+a.u[2]*n2[1]]);
   /* si el tramo se abre o se cierra, la cara se ladea */if(esc){var dw=(b.w-a.w)/(vd(a.c,b.c)||1);n=vu(vk(n,a.t,-dw*1.1))}
   var m=vk(a.c,[a.r[0]*n2[0]*a.w+a.u[0]*n2[1]*a.h,a.r[1]*n2[0]*a.w+a.u[1]*n2[1]*a.h,a.r[2]*n2[0]*a.w+a.u[2]*n2[1]*a.h],1);if(V.mira(m,n)<=0)continue;
   var z=pin(k,V.n(n),o[0]);if(!z)continue;L.poly([a.q[k][0],a.q[k][1],a.q[k2][0],a.q[k2][1],b.q[k2][0],b.q[k2][1],b.q[k][0],b.q[k][1]],z[0],z[1],{g:g,li:z[2]==null?0:z[2]})}});return F}
/* pieza plana sobre el costado: a a lo largo (0 cabeza, 1 cola), y de -1 a 1 en la altura, sa cuánto sobresale. Lista de [a,y] → pantalla */
function costado(V,E,s0,s1,la){return function(P,sa,cierra){var o=[],n=P.length,i,j;function q(a,y){var f=E(mz(s0,s1,a)),x=y>.6?mz(1,.6,(y-.6)/.4):y<-.62?mz(1,.84,(-.62-y)/.38):1,r=V(vk(en3(f,la*x,y),f.r,la*(sa||0)));o.push(r[0],r[1])}
 for(i=0;i<n;i++){var A1=P[i],B1=P[(i+1)%n],m=cierra===0&&i===n-1?0:mx(1,rd(ab(A1[0]-B1[0])*8));for(j=0;j<m;j++)q(mz(A1[0],B1[0],j/m),mz(A1[1],B1[1],j/m))}if(cierra===0)q(P[n-1][0],P[n-1][1]);return o}}
function caja(a0,y0,a1,y1){return[[a0,y0],[a1,y0],[a1,y1],[a0,y1]]}
/* techo: x de -.6 a .6 */
function techo(V,E,s0,s1){return function(P,sa,abierta){var o=[],n=P.length,i,j;function q(a,x){var f=E(mz(s0,s1,a)),r=V(vk(en3(f,x,1),f.u,sa||0));o.push(r[0],r[1])}for(i=0;i<n;i++){var A1=P[i],B1=P[(i+1)%n],m=abierta&&i===n-1?0:mx(1,rd(ab(A1[0]-B1[0])*8));for(j=0;j<m;j++)q(mz(A1[0],B1[0],j/m),mz(A1[1],B1[1],j/m))}if(abierta)q(P[n-1][0],P[n-1][1]);return o}}
/* VAGÓN. o: s0,s1 tramo · g capa · b baja tonos (lejos) · win lista de ventanas [a0,a1,estado] estado 1 prendida, 0 apagada, 'p' puerta, 2 parpadea · gente fn · rueda giro · fre brillo · quem quemado 0..1 */
function vagon(L,V,E,o){var g=o.g||(o.g=++L.n),b=o.b||0,RP=o.R||VER,N=o.n||7,F,i,A1=E(o.s0),B1=E(o.s1),M=E((o.s0+o.s1)/2),RT=o.RT||FIE,qm=o.quem||0;
 function T(t){return cl(t-b,1,5)}
 /* ruedas que asoman por debajo: van antes si no se ve la panza */
 var panza=V.mira(en3(M,0,-1),[-M.u[0],-M.u[1],-M.u[2]])>0,la=V.mira(en3(M,1,0),M.r)>0?1:-1;
 function ruedas(){if(o.sinR)return;[.2,.8].forEach(function(a){var f=E(mz(o.s0,o.s1,a));[-la,la].forEach(function(s){if(s===-la&&!panza)return;var c=vk(en3(f,s*.86,-1),f.u,-(o.rb||.12)*f.h);rueda3(L,V,c,[f.r[0]*s,f.r[1]*s,f.r[2]*s],f.u,(o.rr||.36)*f.h,f.w*.26,(o.gira||0)+a*3,{b:b+(s===-la?1:0),f:o.fuego})})})}
 if(!panza)ruedas();
 /* planos limpios: el costado manda, el hombro va un tono arriba, el faldón uno abajo; nada de facetas sueltas */
 var PT={};function medio(k){if(PT[k]!=null)return PT[k];var v=0,z;for(z=0;z<3;z++){var f=E(mz(o.s0,o.s1,(z+.5)/3)),n2=nSec(k,f.w,f.h);v+=vp(V.n(vu([f.r[0]*n2[0]+f.u[0]*n2[1],f.r[1]*n2[0]+f.u[1]*n2[1],f.r[2]*n2[0]+f.u[2]*n2[1]])),LUZ)/3}v+=o.bl||0;return PT[k]=v>.74?4:v>.3?3:v>-.12?2:1}
 var tI=mn(3,medio(6)),tD=mn(3,medio(2)),tT=mx(2,medio(0));
 F=tramo(L,V,E,o.s0,o.s1,N,g,function(k,n,j){if(k===0)return[RT,T(tT)];if(k===4)return[HUL,T(1)];if(k===3||k===5)return[FIE,T(mx(1,(k===3?tD:tI)-1))];if(k===1)return[RP,T(mn(4,tD+1))];if(k===7)return[RP,T(mn(4,tI+1))];return[RP,T(k===2?tD:tI)]});
 /* testeros */
 [[A1,-1],[B1,1]].forEach(function(e){var f=e[0],n=[f.t[0]*e[1],f.t[1]*e[1],f.t[2]*e[1]];if(V.mira(f.c,n)<=0)return;L.poly(P2(V,SEC.map(function(c){return en3(f,c[0],c[1])})),HUL,T(2),{g:g});L.poly(P2(V,SEC.map(function(c){return en3(f,c[0],c[1],.82)})),HUL,T(1),{en:g});
  if(e[1]===1&&o.cola){/* cola: calaveras rojas y puerta trasera */L.poly(P2(V,SEC.map(function(c){return en3(f,c[0],c[1],.94)})),RP,T(luzP(V.n(n))),{en:g});L.poly(P2(V,[[-.3,.55],[.3,.55],[.3,-.75],[-.3,-.75]].map(function(c){return en3(f,c[0],c[1])})),HUL,1,{en:g});L.poly(P2(V,[[-.22,.45],[.22,.45],[.22,-.05],[-.22,-.05]].map(function(c){return en3(f,c[0],c[1])})),AMA,2,{en:g});[-.66,.66].forEach(function(x){L.poly(P2(V,[[x-.2,-.2],[x+.2,-.2],[x+.2,-.5],[x-.2,-.5]].map(function(c){return en3(f,c[0],c[1])})),ROJ,o.calav==null?3:o.calav,{en:g})})}});
 /* costados con cara */
 [-1,1].forEach(function(s){if(V.mira(en3(M,s,0),[M.r[0]*s,M.r[1]*s,M.r[2]*s])<=0)return;var C=costado(V,E,o.s0,o.s1,s),lz=s>0?tD:tI,d=lz-3;
  function t(v){return T(mx(1,v+(d<0?d:0)))}
  /* franja crema con su filete */
  L.poly(C(caja(0,-.12,1,-.4)),CRE,t(4),{en:g});L.ln(C([[0,-.12],[1,-.12]],0,0),CRE,t(5),{en:g});L.ln(C([[0,-.42],[1,-.42]],0,0),ORO,t(2),{en:g});
  /* cinta de ventanas */
  L.poly(C(caja(.03,.56,.97,-.06)),HUL,T(1),{en:g});
  (o.win||[[.07,.25,1],[.29,.47,'p'],[.51,.69,1],[.73,.93,1]]).forEach(function(w,i){var on=w[2],p=on==='p',y0=o.vy?o.vy[0]:.46,y1=p?-.62:o.vy?o.vy[1]:.02,AMt=o.lu==null?3:o.lu;
   if(p){L.poly(C(caja(w[0],.56,w[1],-.66)),FIE,t(3),{en:g});L.ln(C([[w[0],.56],[w[0],-.66]],0,0),FIE,0,{en:g});L.ln(C([[w[1],.56],[w[1],-.66]],0,0),FIE,0,{en:g});var m=(w[0]+w[1])/2;L.ln(C([[m,.56],[m,-.66]],0,0),FIE,0,{en:g});L.ln(C([[w[0]+.012,.5],[w[0]+.012,-.6]],0,0),FIE,t(4),{en:g});
    [[w[0]+.03,m-.022],[m+.022,w[1]-.03]].forEach(function(q){L.poly(C(caja(q[0],.42,q[1],-.02)),AMA,T(o.apag?1:AMt),{en:g})})}
   else{var R=on?(o.RV||AMA):HUL,v=on?AMt:2;L.poly(C(caja(w[0],y0,w[1],y1)),R,on?cl(v,1,5):T(2),{en:g});
    /* luz que cae de la lámpara del techo y reflejo en diagonal */
    if(on){L.poly(C(caja(w[0],y0,w[1],y0-.13)),R,cl(v+1,1,5),{en:g});if(o.gente)o.gente(L,C,w,i,g,s);if(v>2&&!o.gente)L.poly(C([[w[0]+.02,y1],[w[0]+.06,y1],[w[0]+.12,y0],[w[0]+.08,y0]]),R,cl(v+2,1,5),{en:g})}else L.ln(C([[w[0]+.03,y1+.06],[w[0]+.09,y0-.08]],0,0),HUL,4,{en:g});
    L.ln(C([[w[0],y1],[w[1],y1]],0,0),FIE,t(3),{en:g})}});
  /* juntas de lámina y remaches abajo de la franja */
  [.27,.49,.71].forEach(function(a){L.ln(C([[a,-.44],[a,-.62]],0,0),RP,1,{en:g})});L.ln(C([[0,.6],[1,.6]],0,0),RP,T(5),{en:g});L.ln(C([[0,-.62],[1,-.62]],0,0),FIE,0,{en:g});
  if(o.deta)o.deta(L,C,g,s,t,T)});
 /* techo: nervaduras y ventilador */
 if(V.mira(en3(M,0,1),M.u)>0){var Q=techo(V,E,o.s0,o.s1),tl=T(tT),an=dist(V(en3(M,-.6,1)),V(en3(M,.6,1)));if(an>9)[-.24,.28].forEach(function(x){L.ln(Q([[.02,x],[.98,x]],0,1),RT,mx(1,tl-1),{en:g})});if(an>15){L.poly(Q([[.34,-.42],[.66,-.42],[.66,.42],[.34,.42]],0),RT,mx(1,tl-2),{en:g});L.poly(Q([[.34,-.42],[.66,-.42],[.66,.42],[.34,.42]],3),RT,tl,{en:g});[.42,.5,.58].forEach(function(a){L.ln(Q([[a,-.3],[a,.3]],3,1),RT,mx(1,tl-2),{en:g})})}}
 if(panza)ruedas();return g}
/* FUELLE: acordeón de hule entre dos vagones; cada cresta agarra un filo de luz */
function fuelle(L,V,E,s0,s1,o){o=o||{};var g=o.g||++L.n,n=(o.n||4)*2,b=o.b||0,F=tramo(L,V,E,s0,s1,n,g,function(k,m,j){var t=luzP(m,-.05);return[o.R||HUL,cl(mn(3,t)-b-(j%2?1:0)+(o.lz||0),0,4)]},function(j){return j%2?.72:.92}),j,k;
 for(j=2;j<n;j+=2){var f=F[j],pr=null;for(k=0;k<8;k++){var n2=nSec(k,f.w,f.h),nn=[f.r[0]*n2[0]+f.u[0]*n2[1],f.r[1]*n2[0]+f.u[1]*n2[1],f.r[2]*n2[0]+f.u[2]*n2[1]];if(V.mira(f.c,nn)<=0)continue;var t=mn(2,luzP(V.n(vu(nn))));L.ln([f.q[k][0],f.q[k][1],f.q[(k+1)%8][0],f.q[(k+1)%8][1]],o.R||HUL,cl(mn(4,t+1)-b,1,4),{en:g})}}return g}
/* envolvente de una nube de puntos de pantalla: sirve para tambores, barriles y conos vistos de cualquier lado */
function casco(p){var q=[],i,o,h=[];for(i=0;i<p.length;i+=2)q.push([p[i],p[i+1]]);q.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});function cr(o,a,b){return(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])}function m(L){var r=[];L.forEach(function(c){while(r.length>1&&cr(r[r.length-2],r[r.length-1],c)<=0)r.pop();r.push(c)});r.pop();return r}h=m(q).concat(m(q.slice().reverse()));o=[];h.forEach(function(c){o.push(c[0],c[1])});return o}
/* RUEDA de fierro en el espacio: c centro, a eje, u arriba, r radio, e grueso, ro giro */
function rueda3(L,V,c,a,u,r,e,ro,o){o=o||{};a=vu(a);if(V.mira(c,a)<0)a=[-a[0],-a[1],-a[2]];u=vu(vk(u,a,-vp(u,a)));var w=vx(a,u),g=o.g||++L.n,b=o.b||0,R=o.R||FIE,q0=V(c),kk=q0[3]*r;
 function aro(z,k,n){var p=[],i;n=n||20;for(i=0;i<n;i++){var t=i/n*TAU,v=V(vk(vk(vk(c,a,z),u,cos(t)*r*k),w,sin(t)*r*k));p.push(v[0],v[1])}return p}
 function pt(z,k,t){return V(vk(vk(vk(c,a,z),u,cos(t)*r*k),w,sin(t)*r*k))}
 var i,cz=V(vk(c,a,e/2));L.poly(casco(aro(-e/2,1).concat(aro(e/2,1))),R,function(x,y){var v=luzN((x-q0[0])/kk,(y-q0[1])/kk);return cl((v>.45?3:v>-.2?2:1)-b,1,4)},{g:g});
 function L2(x,y){return luzN((x-cz[0])/kk,(y-cz[1])/kk)}
 L.poly(aro(e/2,1),R,function(x,y){return cl((L2(x,y)>.1?4:3)-b,1,5)},{g:g});if(kk>4){L.poly(aro(e/2,.78),R,function(x,y){return cl((L2(x,y)>.2?1:2)-b,1,4)},{en:g});
  if(kk>6.5){for(i=0;i<(o.ra||5);i++){var t=ro+i/(o.ra||5)*TAU,A2=pt(e/2,.2,t),B2=pt(e/2,.8,t);L.ln([A2[0],A2[1],B2[0],B2[1]],R,cl(3-b,1,4),{en:g,g:kk>9?2:1})}}
  L.poly(aro(e/2,.3,12),o.RC||ORO,cl(3-b,1,4),{en:g});var h=pt(e/2,.16,5.4);L.pt(h[0],h[1],o.RC||ORO,cl(4-b,1,4),{en:g})}
 return{g:g,x:cz[0],y:cz[1],r:kk,aro:aro,pt:pt}}

/* SALPICADERA de lámina sobre una rueda: canto de arriba y cara; hace que la rueda se lea como pata */
function salpica(L,w,e,o){o=o||{};var i,g=++L.n,A1=-1.75,B1=1.5,n=14,T1=[],b=o.b||0,R=o.R||VER;function ar(z,k,a,b){var p=[];for(var i=0;i<=n;i++){var q=w.pt(z,k,mz(a,b,i/n));p.push(q[0],q[1])}return p}
 L.poly(ar(-e/2-2,1.34,A1,B1).concat(rev(ar(e/2+2,1.34,A1,B1))),R,4-b,{g:g});L.poly(ar(e/2+2,1.34,A1,B1).concat(rev(ar(e/2+2,1.06,A1,B1))),R,3-b,{g:g,li:-1});L.ln(ar(e/2+2,1.34,A1,B1),R,5-b,{en:g});L.ln(ar(e/2+2,1.1,A1,B1),CRE,3-b,{en:g});return g}
function rev(p){var o=[];for(var i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o}
/* perno: disco chico de fierro con su centro hundido */
function perno(L,x,y,r,R,o){R=R||FIE;var b=o&&o.b||0;L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return cl((v>.35?5:v>-.35?3:2)-b,1,5)},{});if(r>2.6){L.ell(x,y,r*.5,r*.5,R,1,{li:-1});L.pt(x-r*.6,y-r*.6,R,5-b,{on:1})}}
/* RESORTE: varilla y vueltas de latón entre dos puntos de pantalla */
function resorte(L,a,b,r,n,o){o=o||{};var d=N2(b[0]-a[0],b[1]-a[1]),l=dist(a,b),i,bj=o.b||0,R=o.R||ORO;L.tubo([a[0],a[1],r*.5,b[0],b[1],r*.5],FIE,luzT(0,4-bj,3-bj,2-bj),{});for(i=0;i<n;i++){var s=(i+.35)/n*l,s2=s+l/n*.52,x0=a[0]+d[0]*s,y0=a[1]+d[1]*s,x1=a[0]+d[0]*s2,y1=a[1]+d[1]*s2;L.tubo([x0+d[1]*r,y0-d[0]*r,1.5,x1-d[1]*r,y1+d[0]*r,1.5],R,function(x,y,A){return cl((A.u<.32?4:A.u<.75?3:2)-bj,1,4)},{})}}
/* BRAZO de rueda. S hombro, T mano (mundo). parte 0: hombro y brazo (van detrás de la cabeza) · parte 1: antebrazo de resorte y rueda */
function brazo(L,V,B,parte,o){o=o||{};var a=V(B.S),b=V(B.C),d=V(B.T),bj=o.b||0;if(parte===0){var u=N2(b[0]-a[0],b[1]-a[1]),m=[mz(a[0],b[0],.5),mz(a[1],b[1],.5)];L.tubo([a[0],a[1],5.4*a[3],m[0],m[1],6.4*b[3],b[0],b[1],4.6*b[3]],FIE,luzT(0,3-bj,2-bj,1),{});L.ln([m[0]-u[0]*9,m[1]-u[1]*9,m[0]+u[0]*9,m[1]+u[1]*9],FIE,1,{on:1});return}
 var w0=[mz(d[0],b[0],.32),mz(d[1],b[1],.32)];resorte(L,b,w0,5.6*d[3],B.n||4,{b:bj});perno(L,b[0],b[1],5.4*b[3],FIE,{b:bj});
 var w=rueda3(L,V,B.T,B.a,B.u||[0,1,0],B.r,B.r*.62,B.g||0,{b:bj});var hq=salpica(L,w,B.r*.62,{b:bj});echa(L,hq,0,2,1);var c=w.pt(0,1.3,B.ta||0);perno(L,c[0],c[1],3.4*d[3],FIE,{b:bj});B.w=w;return w}
/* CONTRALUZ de neón por tramos: zs=[[x0,y0,x1,y1],…] en pixeles de lienzo; R rampa, t tono. Solo muerde el borde derecho y nunca más de unos pixeles seguidos en vertical */
function neon(L,zs,R,t){L.contra(function(x,y,l,a,b){if(!a)return null;for(var i=0;i<zs.length;i++){var z=zs[i];if(x>=z[0]&&x<=z[2]&&y>=z[1]&&y<=z[3])return[R,t]}return null})}
/* ═════════ 04b · MOVIMIENTO ═════════ */
/* diferencia entre dos poses completas, para mezclarlas */
function dif(a,b){if(b==null)return b;if(typeof b==="string"||typeof b==="boolean"||a==null||typeof a==="string")return b;if(typeof b==="number")return b-a;if(Array.isArray(b))return b.map(function(v,i){return dif(a[i],v)});var r={},k;for(k in b)r[k]=dif(a[k],b[k]);return r}
/* lo blando: un punto colgado de un resorte. ancla(f)→[x,y] en pantalla; se simula desde antes del cuadro para que llegue tarde, se pase y regrese.
   ci=1: estado que da vuelta (se dejan pasar dos vueltas para que cierre). k dureza, d freno. Regresa [dx,dy] respecto a su lugar */
function blando(ancla,f,n,ci,k,d){var q=4,i0=ci?-n*2:-2,N=rd((f-i0)*q),x=0,y=0,vx_=0,vy=0,h=1/q,i,a0=ancla(ci?md(i0-h,n):0),a1=ancla(ci?md(i0,n):0),a2;for(i=1;i<=N;i++){var t=i0+i*h;a2=ancla(ci?md(t,n):mx(0,t));var ax=(a2[0]-2*a1[0]+a0[0])/(h*h),ay=(a2[1]-2*a1[1]+a0[1])/(h*h);vx_+=(-k*x-d*vx_-ax)*h;vy+=(-k*y-d*vy-ay)*h;x+=vx_*h;y+=vy*h;a0=a1;a1=a2}return[x,y]}
/* EFECTOS */
/* líneas de velocidad: tiras afiladas de a hacia b, con grosor g; siempre detrás de lo pintado */
function estela(L,L3,R,o){L3.forEach(function(q){var d=N2(q[2]-q[0],q[3]-q[1]),g=q[4],x=mz(q[0],q[2],.72),y=mz(q[1],q[3],.72);L.poly([q[0],q[1],x-d[1]*g,y+d[0]*g,q[2],q[3],x+d[1]*g,y-d[0]*g],R,q[5]==null?3:q[5],{fx:1,li:-1,sb:o&&o.sb===0?0:1})})}
/* chispas de rueda: rayitas que salen en abanico y caen; t de 0 a 1 */
function chispas(L,x,y,a,ab_,r,t,n,se,R){for(var i=0;i<n;i++){var u=hh(i,se,1),v=.5+hh(i,se,2)*.6,an=a+(u-.5)*ab_,s=r*v*(.25+t*.9),X=x+cos(an)*s,Y=y+sin(an)*s+t*t*r*.45*v,l=(1-t)*7*v+1.5;if(t>.85&&i%2)continue;L.ln([X,Y,X-cos(an)*l,Y-sin(an)*l+t*2],R||FUE,t<.4?5:t<.7?4:3,{fx:1,g:t<.5&&i%3===0?2:1})}}
/* estrella de choque: puntas disparejas en tres capas */
function golpe(L,x,y,rx,ry,n,se,R,ti){R=R||AMA;(ti||[[1,3],[.72,4],[.42,5]]).forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var a=i/(n*2)*TAU+hh(se,1,1),k=(i%2?.4:.68+hh(i,se,1)*.5)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,R,q[1],{fx:1,li:-1})})}
/* nube (vapor, humo o polvo): bolas que se juntan, luz arriba a la izquierda. B=[[x,y,r],…] */
function nube(L,B,R,b,o){o=o||{};b=b||0;var g=++L.n,op={g:g,fx:o.fx==null?0:o.fx,sb:o.sb,li:o.li==null?1:o.li,lr:R};B.forEach(function(q){if(q[2]>.7)L.ell(q[0],q[1],q[2],q[2]*.9,R,mx(0,2+b),op)});B.forEach(function(q){if(q[2]>2)L.ell(q[0]-q[2]*.16,q[1]-q[2]*.18,q[2]*.76,q[2]*.68,R,mx(0,3+b),{en:g})});B.forEach(function(q){if(q[2]>3.4)L.ell(q[0]-q[2]*.3,q[1]-q[2]*.34,q[2]*.42,q[2]*.34,R,mx(0,4+b),{en:g})});return g}
/* chorro: vapor que sale de (x,y) hacia a; t avanza 0..1 (nace, crece y se deshace) */
function chorro(L,x,y,a,l,r,t,se,R,o){var B=[],n=o&&o.n||7;for(var i=0;i<n;i++){var u=i/(n-1),d=u*l*mn(1,t*1.7),v=(hh(i,se,1)-.5)*r*u*1.5,k=(.28+u*.85)*r*(t<.6?mn(1,t*2.6):1-(t-.6)/.4*(.45+.5*(1-u)));if(u>t*1.9)continue;if(t>.55&&hh(i,se,4)<(t-.55)*1.3)continue;B.push([x+cos(a)*d-sin(a)*v,y+sin(a)*d+cos(a)*v-t*t*6*u,k])}if(B.length)nube(L,B,R||VAP,0,o)}
/* polvareda a ras de piso, de x-w a x+w: montones disparejos de bolas encimadas que se abren hacia los lados y se deshacen */
function polvo(L,x,y,w,t,n,se,R,o){var B=[],m=mx(2,rd(n/2.6)),i,j;for(i=0;i<m;i++){var u=m===1?0:(i/(m-1)-.5)*2+(hh(i,se,3)-.5)*.3,k=.7+hh(i,se,1)*.6,X=x+u*w*(.55+t*.55),r0=mn(9.5,3.4+w*.085)*k*(t<.25?.55+t*1.8:1-(t-.25)*1.15);if(r0<1.2)continue;[[0,0,1],[-1.15,.18,.66],[1.1,.24,.6],[.35,-.72,.62]].forEach(function(q,j){if(t>.6&&j>1)return;var r=r0*q[2];B.push([X+q[0]*r0*(1+t*.4)*(u<0?-1:1),y-r*.72+q[1]*r0*.7-t*r0*.7,r])})}if(B.length)nube(L,B,R||POL,0,o)}
/* boletos: papelitos sin letras, con su picado */
function boletos(L,B){B.forEach(function(b){var c=cos(b[2]),s=sin(b[2]),k=b[3]||1,f=b[4]==null?1:b[4],P=function(p){return mv(p.map(function(v,i){return i%2?v*f*k:v*k}),b[0],b[1],b[2])},g=L.poly(P([-6,-3.4,6,-3.4,6,3.4,-6,3.4]),BOL,ab(f)>.5?3:2,{});if(ab(f)>.35){L.ln(P([-1.6,-3,-1.6,3]),BOL,1,{en:g});L.poly(P([1,-1.4,4.4,-1.4,4.4,1.2,1,1.2]),BOL,1,{en:g})}})}
/* piedra del piso que salta */
function cascajo(L,B){B.forEach(function(b,i){var r=b[2],p=[];for(var j=0;j<6;j++){var a=j/6*TAU+b[3];p.push(b[0]+cos(a)*r*(.75+hh(i,j,3)*.4),b[1]+sin(a)*r*(.65+hh(j,i,4)*.35))}L.poly(p,CON,function(x,y){return y<b[1]-r*.15?4:x<b[0]?3:2},{})})}
/* llamarada: lenguas que salen de una boca hacia a; l largo, w grueso, fu 0..1 */
function llamarada(L,x,y,a,l,w,ph,se,fu,o){o=o||{};var c=cos(a),s=sin(a),TT=[[-.42,.72,.55],[.44,.78,.6],[-.2,.9,.8],[.22,.94,.8],[0,1.06,1]];fu=fu==null?1:fu;[[1,2],[.76,3],[.52,4],[.28,5]].forEach(function(q,k){TT.forEach(function(t,i){var L2=l*t[1]*(1-k*.13)*fu*(1+.07*sin(ph*2.3+i*2+se)),d=t[0]*(.55+.1*sin(ph+i)),r=w*t[2]*q[0]*.62,n=[-s,c],m1=.34,m2=.7,o1=sin(ph*1.7+i*1.9+se)*w*.18,o2=sin(ph*1.7+i*1.9+se-1.2)*w*.4;function P(u,off,rr){var X=u*L2,Y=d*X*.62+off;return[x+c*X-s*Y,y+s*X+c*Y,mx(.4,rr)]}L.tubo([].concat(P(0,0,w*.42*q[0]+.6),P(m1,o1,r*.92),P(m2,o2,r*.74),P(1,o2*1.6,.4)),FUE,q[1],{fx:1,li:-1,sb:o.sb})})})}
/* ondas del silbatazo: arcos que se abren desde (x,y) hacia a */
function silbo(L,x,y,a,r0,r1,t,R,n,ab_){n=n||3;ab_=ab_||.62;for(var i=0;i<n;i++){var u=md(t+i/n,1),r=mz(r0,r1,u),g=u<.55?1.5:.8;L.f(function(X,Y){var dx=X-x,dy=Y-y,d=Math.hypot(dx,dy);if(ab(d-r)>g)return false;var q=at(dy,dx)-a;q=at(sin(q),cos(q));return ab(q)<ab_},[x-r-2,y-r-2,x+r+2,y+r+2],R||VAP,u<.4?4:u<.75?3:2,{fx:1,li:-1})}}
/* vagoncito de juguete que sale rodando por la boca; fu=1 va en llamas */
function vagoncito(L,x,y,a,k,w,fu){var P=function(p){return mv(p.map(function(v){return v*k}),x,y,a)},g=L.poly(P([-11,-4,-9,-7,9,-7,11,-4,11,5,-11,5]),VER,3,{});L.poly(P([-11,-4,-9,-7,9,-7,11,-4]),VER,4,{en:g});L.poly(P([-11,1.6,11,1.6,11,3.6,-11,3.6]),CRE,4,{en:g});[[-9,-3],[-2.4,3.4],[4.6,9.6]].forEach(function(q,i){L.poly(P([q[0],-3.6,q[1],-3.6,q[1],.8,q[0],.8]),fu?FUE:AMA,i===2?5:3,{en:g})});[-6.4,6.4].forEach(function(q){var c=P([q,6]);L.ell(c[0],c[1],2.9*k,2.9*k,FIE,function(x,y,A){return luzN(A.nx,A.ny)>0?4:2},{});L.pt(c[0]+cos(w*4)*1.2,c[1]+sin(w*4)*1.2,ORO,3,{on:1})});if(fu)llama(L,P([-4,-6])[0],P([-4,-6])[1],3.4*k,13*k,w*2,x,-3)}
/* BOCA DE TÚNEL: arco de dovelas con lo negro adentro. t 0..1 qué tan levantada está · lz dos faros [x,y,r] que se acercan */
function tunel(L,cx,y0,W,H,t,o){o=o||{};var r=W,yc=y0-H*t+W*mn(1,t*1.6),i,n=11,g=++L.n,k=mn(1,t*1.6);function arco(R,m){var p=[cx-R,y0],i;m=m||16;for(i=0;i<=m;i++){var a=PI+i/m*PI;p.push(cx+cos(a)*R,yc+sin(a)*R*k)}p.push(cx+R,y0);return p}
 var ex=arco(r+13),inn=arco(r);L.poly(ex,CON,2,{g:g});for(i=0;i<=n;i++){var a=PI+i/n*PI,a2=PI+(i+1)/n*PI;if(i<n)L.poly([cx+cos(a+.03)*(r+12),yc+sin(a+.03)*(r+12)*k,cx+cos(a2-.03)*(r+12),yc+sin(a2-.03)*(r+12)*k,cx+cos(a2-.03)*(r+1),yc+sin(a2-.03)*(r+1)*k,cx+cos(a+.03)*(r+1),yc+sin(a+.03)*(r+1)*k],CON,i<n*.6?(i%2?4:3):(i%2?2:1),{en:g});L.ln([cx+cos(a)*r,yc+sin(a)*r*k,cx+cos(a)*(r+13),yc+sin(a)*(r+13)*k],CON,0,{en:g})}
 [y0-18,y0-40,y0-62].forEach(function(y){if(y<yc)return;L.ln([cx-r-13,y,cx-r,y],CON,0,{en:g});L.ln([cx+r,y,cx+r+13,y],CON,0,{en:g})});
 var b=L.poly(inn,HUL,0,{});L.poly(arco(r*.8),HUL,1,{en:b});L.poly(arco(r*.62),HUL,0,{en:b});L.poly(arco(r*.42),BOC,0,{en:b});L.poly([cx-r*.5,y0,cx-r*.42,y0,cx-r*.08,y0-H*.24*t,cx-r*.12,y0-H*.24*t],FIE,2,{en:b});L.poly([cx+r*.42,y0,cx+r*.5,y0,cx+r*.12,y0-H*.24*t,cx+r*.08,y0-H*.24*t],FIE,2,{en:b});
 (o.lz||[]).forEach(function(q){L.ell(q[0],q[1],q[2]*2.3,q[2]*2.1,AMA,0,{en:b});L.ell(q[0],q[1],q[2]*1.7,q[2]*1.6,AMA,1,{en:b});L.ell(q[0],q[1],q[2]*1.2,q[2]*1.2,AMA,3,{en:b});L.ell(q[0],q[1],q[2]*.8,q[2]*.8,AMA,5,{en:b})});return b}
/* pega un dibujo ya hecho debajo o encima */
function calca(L,P,dx,dy,fn){for(var y=0;y<L.h;y++)for(var x=0;x<L.w;x++){var X=x-dx,Y=y-dy;if(X<0||Y<0||X>=P.w||Y>=P.h)continue;var j=Y*P.w+X,k=y*L.w+x;if(!P.r[j])continue;L.r[k]=P.r[j];L.t[k]=P.t[j];L.l[k]=P.l[j];L.k[k]=P.k[j]}L.n=mx(L.n,P.n)}
/* ═════════ 05 · CABEZA ═════════ frente de lámina abombada: cada rasgo vive sobre su superficie (x, y, y cuánto sobresale), así que al voltear se deforma de verdad.
   PF: renglones [y, medio ancho, z]. Dos frentes: el del túnel (alto, cachetón) y el de hora pico (ancho y chaparro). */
var PF1=[[58,27,-14],[48,35,-8],[36,41,-3],[20,46,4],[2,50,8],[-18,52,10],[-38,50,10],[-54,45,7],[-62,38,2]];
function interY(T,y){var i;if(y>=T[0][0])return[T[0][1],T[0][2]];for(i=1;i<T.length;i++)if(y>=T[i][0]){var t=(y-T[i][0])/(T[i-1][0]-T[i][0]);return[mz(T[i][1],T[i-1][1],t),mz(T[i][2],T[i-1][2],t)]}i=T.length-1;return[T[i][1],T[i][2]]}
/* ejes de la cabeza en el mundo: yaw voltea a la derecha, pit agacha, rol ladea (positivo sube su lado derecho) */
function ejes(o){var cy=cos(o.yaw||0),sy=sin(o.yaw||0),cp=cos(o.pit||0),sp_=sin(o.pit||0),cr=cos(o.rol||0),sr=sin(o.rol||0),ez=[sy*cp,-sp_,cy*cp],e0=[cy,0,-sy],e1=vx(ez,e0);return{x:vk([e0[0]*cr,e0[1]*cr,e0[2]*cr],e1,sr),y:vk([e1[0]*cr,e1[1]*cr,e1[2]*cr],e0,-sr),z:ez}}
function marco3(L,V,o,PF){var A3=ejes(o),K=o.k||[1,1,1],M={V:V,o:o,ej:A3,PF:PF};
 M.w=function(x,y,z){return[o.p[0]+A3.x[0]*x*K[0]+A3.y[0]*y*K[1]+A3.z[0]*z*K[2],o.p[1]+A3.x[1]*x*K[0]+A3.y[1]*y*K[1]+A3.z[1]*z*K[2],o.p[2]+A3.x[2]*x*K[0]+A3.y[2]*y*K[1]+A3.z[2]*z*K[2]]};
 M.v=function(x,y,z){return vk(vk([A3.x[0]*x,A3.x[1]*x,A3.x[2]*x],A3.y,y),A3.z,z)};
 M.Q=function(x,y,z){return V(M.w(x,y,z))};M.zf=function(x,y){var q=interY(PF,y);return q[1]-15*Math.pow(mn(1.2,ab(x)/q[0]),3)};M.W=function(y){return interY(PF,y)[0]};
 M.S=function(x,y,d){return M.Q(x,y,M.zf(x,y)+(d||0))};
 M.PS=function(a,d){var r=[];for(var i=0;i<a.length;i+=2){var q=M.S(a[i],a[i+1],d);r.push(q[0],q[1])}return r};
 M.PQ=function(a){var r=[];for(var i=0;i<a.length;i+=3){var q=M.Q(a[i],a[i+1],a[i+2]);r.push(q[0],q[1])}return r};
 M.ve=function(x,y,z,nx,ny,nz){return V.mira(M.w(x,y,z),M.v(nx,ny,nz))>0};M.luz=function(nx,ny,nz,b){return luzP(V.n(vu(M.v(nx,ny,nz))),b)};
 M.esc=M.Q(0,0,8)[3]*(K[0]+K[1])/2;return M}
function esp_(p){var o=[];for(var i=0;i<p.length;i+=2)o.push(-p[i],p[i+1]);return o}
/* costado de la cabina: s lado. (z,y) → pantalla. Toma su alto del frente que le toque */
function lados(L,M,s,o){var PF=M.PF,Zb=-66,i,yt=PF[0][0],yb=PF[PF.length-1][0];function pt(z,y){var q=interY(PF,y),z0=q[1]-15,t=cl((z0-z)/(z0-Zb),0,1);return M.Q(s*q[0]*mz(1,.84,t),y*mz(1,.93,t),mz(z0,Zb,t))}
 function P(a){var r=[];for(var i=0;i<a.length;i+=2){var q=pt(a[i],a[i+1]);r.push(q[0],q[1])}return r}
 var g=++L.n,R=o.R||VER,b=o.b||0;function lin(y0,y1){var a=[],i;for(i=0;i<=6;i++)a.push(20,mz(y0,y1,i/6));for(i=6;i>=0;i--)a.push(-66,mz(y0,y1,i/6));return a}
 L.poly(P(lin(yt,yb)),R,2-b,{g:g});L.poly(P(lin(yt,yt-17)),R,4-b,{en:g});L.poly(P(lin(yt-17,yt-26)),R,3-b,{en:g});L.poly(P(lin(yb+17,yb)),R,1,{en:g});
 L.poly(P(lin(-5,-20)),CRE,3-b,{en:g});L.ln(P([20,-5,-66,-5]),CRE,4-b,{en:g});L.ln(P([20,-21,-66,-21]),ORO,2,{en:g});
 /* ventanilla del conductor */
 L.poly(P([-20,27,-56,26,-57,0,-20,-1]),FIE,1,{en:g});var gv=P([-22,25,-54,24,-55,2,-22,1]);L.poly(gv,AMA,3-b,{en:g});L.poly(P([-22,25,-54,24,-54,18,-22,19]),AMA,2,{en:g});if(o.adentro)o.adentro(L,P,gv,g);L.poly(P([-30,2,-35,2,-46,24,-41,24]),AMA,4-b,{en:g});L.ln(P([-20,-1,-57,0]),FIE,4,{en:g});
 /* rejilla de ventilación, pasamanos y remaches */
 var n=yb<-55?4:3;for(i=0;i<n;i++){L.ln(P([-28,-26-i*4,-60,-26-i*4]),R,0,{en:g});L.ln(P([-28,-27-i*4,-60,-27-i*4]),R,3-b,{en:g})}
 L.ln(P([-12,24,-13,yb+22]),R,0,{en:g,gx:1,g:2});L.ln(P([-11,24,-12,yb+22]),FIE,4,{en:g});
 [yt-12,14,-26,yb+16,yb+6].forEach(function(y){var q=pt(-2,y);L.pt(q[0],q[1],R,4,{en:g})});
 L.ln(P([-60,1,-61,-4]),OXI,2,{en:g,g:1});L.ln(P([-60,-22,-62,-32,-61,-40]),OXI,2,{en:g});
 M.G.lado=g;return pt}
/* cabeza completa. o: p,yaw,pit,rol,k · ab puertas 0..1 · qj cuánto baja la defensa · mi [mx,my] · pa,pb párpados [izq,der] · pu pupila · cj [subeI,subeD,giroI,giroD]
   bi [abre,sube] bigote · fa [grande,chico] faros 0..2 · fl fase de las flechas · go gorra {x,y,a,b} · mg vaivén de mangueras · or orejas */
function cabina(L,V,o){var M=marco3(L,V,o,PF1),G=M.G={},S=M.S,PS=M.PS,Q=M.Q,PQ=M.PQ,k=M.esc,i,s;
 /* cornetas del techo, detrás de todo; si la gorra se quedó en el aire, también */
 if(o.go&&o.go.z<-30&&!o.sinGorra)gorra(L,M,o.go);if(!o.sinCor)cornetas(L,M,o);
 if(M.ve(50,0,-30,1,0,0))lados(L,M,1,{b:1});
 oreja(L,M,1,o);
 if(M.ve(-50,0,-30,-1,0,0))lados(L,M,-1,{});
 /* techo */
 if(M.ve(0,57,-40,0,1,0)){var te=L.poly(PQ([-28,57.5,-30,0,58,-14,28,57.5,-30,24,54,-66,-24,54,-66]),VER,4,{});[-14,0,14].forEach(function(x){L.ln(PQ([x,58,-16,x*.9,54,-64]),VER,3,{en:te})})}
 /* frente */
 var ou=[],b2=[];PF1.forEach(function(r){ou.push(r[1],r[0]);b2.unshift(r[0]);b2.unshift(-r[1])});var g=G.fr=L.poly(sp(PS(ou.concat(b2)),2,1,3),VER,3,{});
 L.poly(PS([-40,60,20,60,28,40,34,22,-46,22]),VER,4,{en:g});L.poly(PS([14,60,30,60,60,20,60,-70,30,-70,37,-30,36,0,33,24,24,40]),VER,2,{en:g});
 L.poly(PS([-60,-42,60,-42,60,-70,-60,-70]),VER,2,{en:g});L.poly(PS([32,-42,60,-42,60,-70,28,-70]),VER,1,{en:g});
 /* franja crema que cruza los cachetes */
 L.poly(PS([-56,-5,-20,-5,20,-5,56,-5,56,-20,20,-20,-20,-20,-56,-20]),CRE,4,{en:g});L.poly(PS([34,-5,56,-5,56,-20,35,-20]),CRE,3,{en:g});L.ln(PS([-56,-21,-20,-21,20,-21,56,-21]),ORO,2,{en:g});L.ln(PS([-56,-4.4,-20,-4.4]),CRE,5,{en:g});
 /* canto izquierdo que agarra la luna */
 var ca=[];PF1.forEach(function(r){ca.push(-r[1]+1.2,r[0])});L.ln(PS(ca.slice(0,14)),VER,5,{en:g});
 letrero(L,M,o);
 /* antifaz: hule negro alrededor de los dos parabrisas */
 var an=G.an=L.poly(PS([-46,27,-20,24,0,16,20,24,45,26,47,5,40,-7,10,-8,0,-4,-10,-8,-41,-8,-48,4]),HUL,1,{});
 L.poly(PS([-3.4,22,3.4,22,4.4,-4,-4.4,-4]),VER,3,{en:an});L.ln(PS([-3.4,20,-4.4,-4]),VER,5,{en:an});
 ojo1(L,M,-1,o);ojo1(L,M,1,o);
 boca1(L,M,o);
 defensa(L,M,o);
 faro(L,M,37,-13,7.6,5,(o.fa||[1,1])[1],{chico:1});faro(L,M,-40,-14,13,8,(o.fa||[1,1])[0],{});
 bigote(L,M,o);nariz1(L,M,o);
 ceja1(L,M,1,o);ceja1(L,M,-1,o);
 oreja(L,M,-1,o);
 if(!o.sinGorra&&!(o.go&&o.go.z<-30))gorra(L,M,o.go||{});
 return M}
/* letrero de flechas: corren hacia donde ve el tren */
function letrero(L,M,o){if(o.leY)return letrero2(L,M,o);var g=L.poly(M.PS([-29,47.5,29,47.5,31,32,-31,32],1),FIE,2,{}),i;L.ln(M.PS([-29,47.5,29,47.5],1),FIE,4,{en:g});L.poly(M.PS([-27,45.6,27,45.6,28.6,34,-28.6,34],1.5),HUL,0,{en:g});
 for(i=0;i<5;i++){var x=-22+i*10,p=md(i-(o.fl||0),5),t=p<1?5:p<2?4:p<3?3:1,R=o.RL||AMA;if(o.fl===-1)t=1;L.poly(M.PS([x-3,44,x+.6,44,x+5,40,x+.6,35.6,x-3,35.6,x+1.4,40],1.5),R,t,{en:g})}M.G.le=g}
/* parabrisas = ojo: vidrio prendido, iris de dos tonos y persiana de lámina que baja con el limpiador */
function ojo1(L,M,s,o){var j=s<0?0:1,PS=M.PS,E=s<0?[-7,11,-42,22.6,-43,2,-31,-6,-9,-4.6]:[7,11,40,21.6,41,3,30,-5.4,9,-4.6],R=o.RO||AMA,pa=(o.pa||[.2,.2])[j],pb=(o.pb||[0,0])[j],mi=o.mi||[0,0],pu=o.pu||1,k=M.esc;
 var g=L.poly(PS(E,1),R,4,{li:-1});M.G['o'+j]=g;
 L.poly(PS([E[0],E[1]+3,E[2],E[3]+3,E[2],E[3]-5.4,E[0],E[1]-3.4],1),R,2,{en:g});L.poly(PS([E[2]-s*0,E[3]+3,E[2]-s*5,E[3],E[4]-s*4,E[5]-9,E[4]+s*4,E[5]-9,E[4]+s*4,E[3]],1),R,3,{en:g});
 L.poly(PS([E[0]+s*4,-9,E[0]+s*3,1,s*20,-1,s*34,2,E[4]-s*4,-9],1),R,5,{en:g});
 /* iris */
 var cx=s*23+(mi[0]||0)*9,cy=4+(mi[1]||0)*4,rx=6.6*pu,ry=8*pu;function el(X,Y,a,b){var p=[];for(var i=0;i<16;i++){var t=i/16*TAU;p.push(X+cos(t)*a,Y+sin(t)*b)}return PS(p,1)}
 L.poly(el(cx,cy,rx+1.3,ry+1.3),R,2,{en:g});L.poly(el(cx,cy,rx,ry),IRI,2,{en:g});L.poly(el(cx+.6,cy-ry*.42,rx*.72,ry*.5),IRI,3,{en:g});L.poly(el(cx+.3,cy+.4,rx*.5,ry*.62),IRI,0,{en:g});
 var b=M.S(cx-rx*.5,cy+ry*.45,1);L.rec(fl(b[0]),fl(b[1]),k>1.05?3:2,2,AMA,5,{en:g});var c=M.S(cx+rx*.45,cy-ry*.5,1);L.pt(c[0],c[1],IRI,4,{en:g});
 /* persianas */
 function per(a,arriba){var y1=mz(E[1],E[9],a),y2=mz(E[3],E[5],a);if(arriba){var q=PS([E[0]-s*4,E[1]+8,E[2]+s*4,E[3]+8,E[2]+s*4,y2,E[0]-s*4,y1],1);L.poly(q,VER,2,{en:g});for(var z=4;z<30;z+=4)if(z<a*28+6)L.ln(PS([E[0]-s*4,y1+z,E[2]+s*4,y2+z],1),VER,1,{en:g});L.ln(PS([E[0]-s*4,y1+1.4,E[2]+s*4,y2+1.4],1),FIE,3,{en:g});L.ln(PS([E[0]-s*4,y1,E[2]+s*4,y2],1),HUL,0,{en:g,g:2})}
  else{L.poly(PS([E[0]-s*4,-12,E[2]+s*4,-12,E[2]+s*4,mz(E[7],E[3],a),E[0]-s*4,mz(E[9],E[1],a)],1),VER,2,{en:g});L.ln(PS([E[0]-s*4,mz(E[9],E[1],a),E[2]+s*4,mz(E[7],E[3],a)],1),HUL,0,{en:g})}}
 if(pb>.02)per(pb,0);if(pa>.02)per(pa,1);
 /* marco de abajo y ojera */
 L.ln(PS([E[4],E[5]-1,E[6],E[7]-1.4,E[8],E[9]-1.2],1.6),FIE,s<0?4:3,{});L.ln(PS([E[4]+s*0,E[5]-5,E[6],E[7]-5,E[8]+s*4,E[9]-4.4],1),VER,1,{en:M.G.fr});return g}
/* ceja: visera de lámina crema, gruesa, con canto de luz */
function ceja1(L,M,s,o){var j=s<0?0:1,c=o.cj||[0,0,0,0],dy=c[j]||0,a=(c[2+j]||0)*s,cx=s*25,cy=23+dy,ca=cos(a),sa=sin(a);function R(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i]*s,y=p[i+1];r.push(cx+x*ca-y*sa,cy+x*sa+y*ca)}return r}
 var ab1=[-22,-1,-6,6,10,11.4,21,13],fr=ab1.concat([25,9,22,3.4,8,1,-8,-4.6,-20,-10.6,-24,-7]),T1=M.PS(R(ab1),1),T2=M.PS(R(ab1),11),te=T1.slice(),i;for(i=ab1.length-2;i>=0;i-=2)te.push(T2[i],T2[i+1]);
 var g=L.poly(te,CRE,s<0?5:4,{});L.poly(M.PS(R(fr),11),CRE,s<0?4:3,{g:g,li:-1});L.poly(M.PS(R([25,9,22,3.4,8,1,-8,-4.6,-20,-10.6,-24,-7,-23,-5,-8,-1,8,4,20,6]),11),CRE,s<0?3:2,{en:g});L.ln(M.PS(R(ab1),11),CRE,5,{en:g});
 [[-15,-3.4],[15,8]].forEach(function(p){var q=M.PS(R(p),11);L.pt(q[0],q[1],CRE,1,{en:g});L.pt(q[0]+1,q[1],CRE,1,{en:g})});
 echa(L,g,1,3,1,[M.G.fr,M.G.le]);return g}
/* nariz: enganche de fierro que viene hacia la cámara */
function nariz1(L,M,o){var g=L.poly(M.PQ([-6,1,9,6,1,9,9,-1,28,10,-9,30,7,-15,28,-7,-15,28,-11,-9,30,-9,-1,28,-9,-6,9]),FIE,3,{});
 L.poly(M.PQ([-6,1,9,6,1,9,9,-1,28,-9,-1,28]),FIE,5,{en:g});L.poly(M.PQ([-9,-1,28,-6,1,9,-9,-10,9,-11,-9,30]),FIE,4,{en:g});L.poly(M.PQ([2,-1,28,9,-1,28,10,-9,30,7,-15,28,2,-15,28]),FIE,2,{en:g});L.poly(M.PQ([-11,-11,30,10,-11,30,7,-15,28,-7,-15,28]),FIE,1,{en:g});
 L.poly(M.PQ([-3,-3,30,1,-3,30,1,-8,30,4,-8,30,4,-13,29,-1,-13,29,-3,-11,29]),FIE,0,{en:g});L.ln(M.PQ([-9,-1.6,29,-1,-1.6,29]),FIE,5,{en:g});echa(L,g,1,3,1);M.G.na=g;return g}
/* bigote de escobilla: cerdas en mechones que nacen del enganche; ab abre las puntas, su las levanta */
function bigote(L,M,o){var bi=o.bi||[0,0];[1,-1].forEach(function(s){var a=(bi[1]||0)*-.5,e=1+(bi[0]||0)*.25,ca=cos(a),sa=sin(a),j;function R(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i]*e,y=p[i+1]+12,u=Math.max(0,x/46);r.push(s*x,-12+y+(bi[1]||0)*u*u*22)}return r}
  /* contorno con puntas de cerda */
  var up=[0,-6,10,-5,22,-8,33,-14,43,-24,52,-26,57,-22],lo=[56,-29,51,-35,47,-33,46,-41,41,-36,38,-41,34,-33,30,-36,26,-29,22,-31,18,-25,13,-27,9,-22,4,-23,0,-19];
  var g=L.poly(M.PS(R(up.concat(lo)),13),BIG,2,{});
  L.poly(M.PS(R([0,-6,10,-5,22,-8,33,-14,43,-24,52,-26,57,-22,50,-29,41,-28,31,-19,21,-13,10,-10,0,-11]),13),BIG,s<0?4:3,{en:g});L.poly(M.PS(R([0,-11,10,-10,21,-13,31,-19,41,-28,50,-29,44,-31,38,-29,30,-22,20,-16.4,10,-13.6,0,-14.4]),13),BIG,s<0?3:2,{en:g});
  [[6,-9,7,-21],[14,-10,17,-24],[22,-13,27,-28],[30,-18,36,-35],[37,-24,44,-35]].forEach(function(z){L.ln(M.PS(R(z),13),BIG,1,{en:g})});L.ln(M.PS(R([10,-13,12,-26]),13),BIG,s<0?4:3,{en:g});L.ln(M.PS(R([26,-17,32,-32]),13),BIG,s<0?4:3,{en:g});
  echa(L,g,1,3,1);M.G['bi'+s]=g})}
/* boca: las puertas corredizas son la quijada y se abren de lado, con dientes en el canto */
function boca1(L,M,o){var ab_=mx(0,o.ab||0),qj=o.qj||0,y0=-20,y1=(o.yb||-58)-qj,w=o.wb||27,s,i,g=M.G.bo=L.poly(M.PS([-w-2,y0,w+2,y0,w+2,y1,-w-2,y1],.6),HUL,0,{});
 if(ab_>.02){L.poly(M.PS([-w,y0,w,y0,w,y1,-w,y1],.6),BOC,2,{en:g});/* pasillo hacia el fondo */
  L.poly(M.PQ([-17,-26,-12,17,-26,-12,17,-50-qj*.6,-12,-17,-50-qj*.6,-12]),BOC,1,{en:g});L.poly(M.PQ([-10,-29,-34,10,-29,-34,10,-46-qj*.4,-34,-10,-46-qj*.4,-34]),BOC,0,{en:g});L.poly(M.PQ([-3,-33,-34,3,-33,-34,3,-40,-34,-3,-40,-34]),AMA,o.luzB?4:2,{en:g});
  L.ln(M.PS([-w,y0-3,w,y0-3],.6),BOC,3,{en:g});
  /* lengua: tapete del andén con su raya amarilla */
  var lg=L.poly(M.PQ([-19,y1-1,10,-12,y1+9,-6,12,y1+9,-6,19,y1-1,10,15,y1-3-(o.le||0),17+(o.le||0),-15,y1-3-(o.le||0),17+(o.le||0)]),ROJ,3,{en:o.le?null:g});L.poly(M.PQ([-19,y1-1,10,-16,y1+3,3,16,y1+3,3,19,y1-1,10]),AMA,3,{en:o.le?lg:g});L.ln(M.PQ([0,y1+9,-6,0,y1-2,14]),ROJ,1,{en:o.le?lg:g});
  /* agarraderas que cuelgan como campanillas */
  [-9,3,13].forEach(function(x,i){var v=(o.mg||0)*.5+(i-1)*.6,a=M.PQ([x,y0+1,0]),b=M.PQ([x+v*2,y0-12-i%2*3,0]);L.ln([a[0],a[1],b[0],b[1]],CRE,2,{en:g});L.poly([b[0],b[1],b[0]-2.6*M.esc,b[1]+4.4*M.esc,b[0]+2.6*M.esc,b[1]+4.4*M.esc],CRE,4,{en:g});L.pt(b[0],b[1]+3,BOC,1,{en:g})})}
 [1,-1].forEach(function(s){var a=ab_*1.62,ca=cos(a),sa=sin(a),z0=function(y){return M.zf(w,y)+1.4};function X(u){return s*(w-(w-.5)*u*ca)}function Z(u,y){return mz(z0(y),mz(M.zf(0,y)+1.4,z0(y),1-ca),u)+(w-.5)*u*sa}
  function P(q){var r=[];for(var i=0;i<q.length;i+=2)r.push(X(q[i]),q[i+1],Z(q[i],q[i+1]));return M.PQ(r)}
  var fu=V3v(M,X,Z,s)>0,t=fu?(s<0?4:3):1,d=L.poly(P([0,y0,1,y0,1,y1,0,y1]),FIE,t,{});
  if(fu){L.poly(P([.3,y0-9,.72,y0-9,.72,y0-24,.3,y0-24]),HUL,1,{en:d});L.poly(P([.3,y0-9,.72,y0-9,.72,y0-13,.3,y0-13]),HUL,0,{en:d});L.ln(P([.36,y0-23,.56,y0-13]),HUL,3,{en:d});L.ln(P([.3,y0-25,.72,y0-25]),FIE,5,{en:d});L.ln(P([.12,y0,.12,y1]),FIE,t-2,{en:d});L.poly(P([0,y1+7,1,y1+7,1,y1,0,y1]),FIE,t-1,{en:d});L.ln(P([.06,y0-3,.06,y1]),FIE,5,{en:d})}
  else L.ln(P([.5,y0,.5,y1]),FIE,2,{en:d});
  /* dientes: triángulos de lámina que cierran encontrados */
  var n=4,h=(y0-y1)/n;for(i=0;i<n;i++){var ym=y0-h*(i+(s<0?.32:.82));if(ym<y1+3)continue;var ex=function(k){var u=1+k*.37;return[s*(w-(w-.5)*u*ca),Z(1,ym)+(u-1)*(w-.5)*sa]},e0=ex(0),e1=ex(1);L.poly(M.PQ([e0[0],ym+h*.44,e0[1],e1[0],ym,e1[1]+1,e0[0],ym-h*.44,e0[1]]),FIE,function(x,y){return 5},{});}
  M.G['pu'+s]=d})}
function V3v(M,X,Z,s){var A1=M.w(X(0),-40,Z(0,-40)),B1=M.w(X(1),-40,Z(1,-40)),C1=M.w(X(0),-50,Z(0,-50)),n=vx(vk(B1,A1,-1),vk(C1,A1,-1));if(s<0)n=[-n[0],-n[1],-n[2]];n=vu(n);return M.V.mira(vm(A1,B1,.5),n)}
/* defensa: labio de abajo, de fierro, en arco de puchero; topes de hule y mangueras de aire */
function defensa(L,M,o){var q=-(o.qj||0),g;
 /* mangueras */
 [[-17,-1],[16,1]].forEach(function(e,i){var v=(o.mg||0)*(i?.8:1),my=o.my||0,a=M.S(e[0],-68+q,8),b=M.S(e[0]+e[1]*2+v*3,-79+q+my*.8,10-my*.5),c=M.S(e[0]+e[1]*-2+v*6,-90+q-(i?-4:3)+my*2.2,8-my*1.4);L.tubo([a[0],a[1],2.5,b[0],b[1],2.5,c[0],c[1],2.3],HUL,luzT(0,4,2,1),{});L.ell(c[0],c[1],3.2*M.esc*.9,3*M.esc*.9,ORO,function(x,y,A){return A.nx+A.ny<.1?4:2},{})});
 g=L.poly(sp(M.PS([-49,-60+q,-34,-57+q,-14,-54+q,0,-53.4+q,14,-54+q,34,-57+q,48,-60+q,48,-68+q,35,-70+q,14,-68+q,0,-67+q,-14,-68+q,-36,-71+q,-49,-69+q],9),2,1,2),FIE,3,{});
 L.poly(M.PS([-49,-60+q,-34,-57+q,-14,-54+q,0,-53.4+q,14,-54+q,34,-57+q,48,-60+q,48,-62+q,34,-60+q,14,-57+q,0,-56.4+q,-14,-57+q,-34,-60+q,-49,-63+q],9),FIE,4,{en:g});L.poly(M.PS([-49,-66+q,-34,-67+q,-14,-64.4+q,0,-63.6+q,14,-64.4+q,34,-67+q,48,-65+q,50,-74+q,-50,-74+q],9),FIE,1,{en:g});L.poly(M.PS([26,-54+q,50,-54+q,50,-74+q,28,-74+q],9),FIE,2,{en:g});
 [[-37,1],[36,0]].forEach(function(e){var c=M.S(e[0],-64+q,16);L.ell(c[0],c[1],5.4*M.esc,5*M.esc,HUL,function(x,y,A){return A.nx*.6+A.ny<-.35?4:A.nx*.6+A.ny<.3?3:1},{});L.ell(c[0],c[1],2*M.esc,1.8*M.esc,HUL,1,{li:-1})});
 echa(L,g,1,3,1);M.G.de=g}
/* faro: barril de fierro, aro cromado y vidrio. lz: 0 apagado, 1 prendido, 2 encandila */
function faro(L,M,x,y,r,la,lz,o){o=o||{};var g=++L.n,i,n=20,z0=M.zf(x,y);function C(d,k,ox,oy){var p=[];for(i=0;i<n;i++){var t=i/n*TAU;p.push(x+(ox||0)+cos(t)*r*k,y+(oy||0)+sin(t)*r*k,z0+d)}return M.PQ(p)}
 L.poly(casco(C(0,1).concat(C(la,1))),FIE,function(X,Y){var c=M.Q(x,y,z0+la*.4),v=luzN((X-c[0])/(r*M.esc),(Y-c[1])/(r*M.esc));return v>.4?3:v>-.3?2:1},{g:g});
 L.poly(C(la,1),FIE,function(X,Y){var c=M.Q(x,y,z0+la),v=luzN((X-c[0])/(r*M.esc),(Y-c[1])/(r*M.esc));return v>.35?5:v>-.25?4:2},{g:g});
 L.poly(C(la,.78),FIE,0,{en:g});var R=o.RF||AMA,t=lz<=.1?0:lz<1.5?1:2;
 L.poly(C(la,.7),t?R:HUL,t===2?5:t?3:2,{en:g});if(t){L.poly(C(la,.54,-r*.1,r*.1),R,t===2?5:4,{en:g});L.poly(C(la,.26,-r*.18,r*.2),R,5,{en:g});if(!o.chico){[-.34,0,.34].forEach(function(e){L.ln(M.PQ([x+r*e,y-r*.62,z0+la,x+r*e,y-r*.2,z0+la]),R,2,{en:g})})}}
 else{L.ln(M.PQ([x-r*.4,y,z0+la,x-r*.05,y+r*.45,z0+la]),HUL,4,{en:g})}
 echa(L,g,2,2,1);M.G[o.chico?'f2':'f1']=g;return g}
/* gorra de conductor en lámina: plato chueco, cinta con filete, visera de charol e insignia de rueda */
function gorra(L,M,c){var a=(c.a==null?.16:c.a),b=c.b||0,X0=(c.x==null?-3:c.x),Y0=56+(c.y||0),Z0=-17+(c.z||0),ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),g=++L.n,i,j;
 function T(x,y,z){var Y=y*cb-z*sb,Z=y*sb+z*cb;return[X0+x*ca-Y*sa,Y0+x*sa+Y*ca,Z0+Z]}
 function q(x,y,z){var p=T(x,y,z);return M.Q(p[0],p[1],p[2])}
 function P(l){var r=[];for(var i=0;i<l.length;i+=3){var p=q(l[i],l[i+1],l[i+2]);r.push(p[0],p[1])}return r}
 function aro(rx,rz,y,in_,n){var l=[];n=n||26;for(var i=0;i<n;i++){var t=i/n*TAU;l.push(cos(t)*rx,y+sin(t)*rz*in_,sin(t)*rz)}return P(l)}
 function luzC(rx,y,s4){var c=q(0,y,0),r=rx*M.esc;return function(X,Y){var u=((X-c[0])*ca-(Y-c[1])*-sa)/r;return u<-.86?2:u<-.62?4:u<-.18?3:u<.5?2:1}}
 /* visera: se dibuja antes que la cinta */
 var vi=[],vo=[];for(i=0;i<=12;i++){var t=mz(-.12,PI+.12,i/12);vi.push(cos(t)*28,-1,sin(t)*25);vo.unshift(sin(t)*41+0);vo.unshift(-5-sin(t)*4.4);vo.unshift(cos(t)*35)}
 var gv=L.poly(P(vi.concat(vo)),HUL,2,{});L.poly(P(vi.concat(vo).map(function(v,i){return i%3===0?v*.82-5:i%3===2?v*.9:v})),HUL,3,{en:gv});var bo=[];for(i=1;i<12;i++){t=mz(0,PI,i/12);bo.push(cos(t)*34.4,-9+0-0*sin(t),sin(t)*40.4)}bo=bo.map(function(v,i){return i%3===1?-5-sin(mz(0,PI,(fl(i/3)+1)/12))*4.4:v});L.ln(P(bo),HUL,4,{en:gv});L.cur(P([-24,-4,24,-15,-4,31,-4,-4.6,34,-5,-6,37,-16,-6,35,-26,-5,27]),HUL,4,{en:gv});
 M.G.vi=gv;echa(L,gv,1,3,1);
 L.poly(casco(aro(28,25,-1,0).concat(aro(28,25,6,0))),HUL,luzC(28,3),{g:g});
 L.poly(casco(aro(28.4,25.4,4.6,0).concat(aro(28.4,25.4,7.6,0))),ORO,function(f){return function(X,Y){return mn(4,f(X,Y))}}(luzC(28,6)),{g:g,li:-1});
 L.poly(casco(aro(28,25,7.6,0).concat(aro(35.6,31.2,10.6,.08),aro(39,34,16,.2))),AZU,luzC(39,12),{g:g});
 L.poly(aro(39,34,16.4,.2),AZU,4,{g:g,li:1});L.poly(aro(35.6,30.6,16.8,.2),AZU,3,{en:g});L.poly(P([0,17,32,37,17,6,34,17,-14,10,13,-31,6,16,0]),AZU,2,{en:g});L.poly(P([-20,18,14,-6,20,20,-10,16,4,-24,15,-2]),AZU,4,{en:g});
 /* costura, remaches y abolladura */
 for(i=0;i<5;i++){t=mz(.35,PI-.35,i/4);var r=q(cos(t)*35.6,12.6+sin(t)*4,sin(t)*32);L.pt(r[0],r[1],AZU,4,{en:g})}
 L.ln(P([24,15,24,22,11.6,24,25,9,26]),AZU,0,{en:g});L.ln(P([25,15,23,23,11.6,23]),AZU,4,{en:g});
 /* insignia: rueda con flecha */
 var e=q(-2,11.6,31.5),z=7*M.esc;L.ell(e[0],e[1],z,z,ORO,function(x,y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},{});L.ell(e[0],e[1],z*.62,z*.62,VER,1,{li:-1});L.poly([e[0]-z*.34,e[1]-z*.42,e[0]+z*.1,e[1]-z*.42,e[0]+z*.5,e[1],e[0]+z*.1,e[1]+z*.42,e[0]-z*.34,e[1]+z*.42,e[0]+z*.02,e[1]],ORO,4,{li:-1});
 M.G.go=g;M.gq=q;return g}
/* cornetas de latón, de perfil. Cada una: [x,y,z base, largo, ángulo, tamaño, curva]; hc las hincha cuando silba. M.cor guarda sus bocas para el vapor */
var CO1=[[-32,50,-50,30,.62,1,.5],[-30,46,-34,22,.2,.8,.3]];
function cornetas(L,M,o,CL){var h=o.hc||0,k=M.esc;M.cor=[];(CL||CO1).forEach(function(e,i){var l=e[3]+h*3,p=[],u,x=e[0],y=e[1],a=e[4]+h*.1-(o.ho||0),g=++L.n,q0=M.Q(x,y,e[2]),an=0,c=q0;for(u=0;u<=8;u++){var t=u/8,r=(t<.62?2.5-t*.5:2.2+Math.pow((t-.62)/.38,2)*(6.4+h*1.5))*k*e[5];c=M.Q(x,y,e[2]);p.push(c[0],c[1],r);var aa=a+e[6]*t;x-=cos(aa)*l/8*(e[7]||1);y+=sin(aa)*l/8}
  var n=p.length;an=at(p[n-2]-p[n-5],p[n-3]-p[n-6]);var R=p[n-1],z=[p[n-3],p[n-2]];L.ell(q0[0],q0[1],3.4*k,3.4*k,FIE,2,{});var I_=[],D_=[],m;for(u=0;u<n;u+=3){m=mn(n-3,u+3);var d_=N2(p[m]-p[mx(0,u-3)],p[m+1]-p[mx(0,u-3)+1]);I_.push(p[u]-d_[1]*(p[u+2]+1),p[u+1]+d_[0]*(p[u+2]+1));D_.unshift(p[u]+d_[1]*(p[u+2]+1),p[u+1]-d_[0]*(p[u+2]+1))}var Tb=tubT(p.concat([p[n-3]+cos(an)*R*.7,p[n-2]+sin(an)*R*.7,R]),5),cz_=enP(I_.concat(D_));L.f(function(x,y){return cz_(x,y)&&Tb.te(x,y)},Tb.bb,ORO,luzT(.05,4,3,2),{g:g});
  L.poly(mv(ovalo(3.4*k*e[5],R+.8),z[0],z[1],an),ORO,4,{g:g});L.poly(mv(ovalo(2.4*k*e[5],R-.8),z[0]+cos(an)*.5,z[1]+sin(an)*.5,an),ORO,0,{li:-1});L.poly(mv(ovalo(1.2*k*e[5],R-2.6),z[0]+cos(an),z[1]+sin(an),an),ORO,1,{li:-1});M.cor.push([z[0],z[1],an])})}
function ovalo(a,b,n){var p=[];n=n||16;for(var i=0;i<n;i++){var t=i/n*TAU;p.push(cos(t)*a,sin(t)*b)}return p}
/* orejas: espejos laterales, chuecos; se mueven tarde cuando voltea */
function oreja(L,M,s,o){var h=(o.or||[0,0])[s<0?0:1],R=s<0?.78:.92,cx=s*(56+h*2),cy=(s<0?37:30)+h*4,cz=s<0?-26:-10,a=M.Q(s*42,cy-9,cz-6),b=M.Q(s*50,cy-1,cz),k=M.esc,ti=(s<0?.16:-.3)+h*.12;L.tubo([a[0],a[1],1.9*k,b[0],b[1],1.7*k,M.Q(cx,cy,cz)[0],M.Q(cx,cy,cz)[1],1.7*k],FIE,luzT(0,4,3,1),{});
 var ct=cos(ti),st=sin(ti),P=function(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i]*R,z=p[i+1]*R;r.push(cx+x*ct-z*st,cy+x*st+z*ct,cz+x*.3)}return M.PQ(r)},g=L.poly(P([-6,11,5,12,8,9,8,-11,5,-14,-5,-13,-7,-10,-8,8]),FIE,s<0?3:2,{});L.poly(P([-4,8.6,4.4,9.4,5.6,7.4,5.6,-9.4,3.4,-11,-3.6,-10,-5,-8,-5.6,6.4]),AZU,3,{en:g});L.poly(P([-5.6,2,5.6,9,5.6,3,-5,-5]),AZU,4,{en:g});L.ln(P([-7,8,-6,11,5,12]),FIE,5,{en:g})}
/* boca de hora pico: por dentro va llena; si abre la quijada se asoman los ojitos de los pasajeros. Dientes de puerta colgando arriba */
function boca2(L,M,o){var qa=o.qa||0,y1=-46-qa*30,i,g=M.G.bo=L.poly(M.PS([-38,-18,38,-18,40,-30,36,y1,-36,y1,-42,-30],.6),BOC,0,{});if(qa>.12){L.poly(M.PS([-38,-18,38,-18,30,-26,-30,-26],.6),BOC,2,{en:g});L.poly(M.PS([-40,-24,-30,-26,-26,y1,-36,y1],.6),BOC,2,{en:g});L.poly(M.PS([40,-24,30,-26,26,y1,36,y1],.6),BOC,1,{en:g});
  [[-19,-33,0],[-4,-30,1],[12,-34,2],[24,-31,3],[-11,-41,4],[4,-43,5],[17,-44,6]].forEach(function(p){if(p[1]<y1+7)return;var x=p[0]+sin((o.w||0)+p[2]*2)*1.2,q=M.PS([x,p[1]],.6),r=5.4*M.esc;L.ell(q[0],q[1]+1,r,r*1.1,SOM,p[2]%2?1:2,{en:g});if(sin((o.w||0)*2+p[2]*1.7)>-.8){L.rec(rd(q[0]-3),rd(q[1]-1),2,2,AMA,5,{en:g});L.rec(rd(q[0]+1),rd(q[1]-1),2,2,AMA,5,{en:g})}});
  [-26,-16,-6,4,14,24].forEach(function(x,i){L.poly(M.PS([x-4.6,-17,x+4.6,-17,x+.4,-27-(i%2)*2.4],6),FIE,i<4?5:4,{})})}}
/* letrero de hora pico: caja suelta sobre el techo, como marquesina */
function letrero2(L,M,o){var y=o.leY,a=o.leA||0,ca=cos(a),sa=sin(a),i,z=-8;function P(p,d){var r=[];for(var i=0;i<p.length;i+=2)r.push(p[i]*ca-p[i+1]*sa,y+p[i]*sa+p[i+1]*ca,z+(d||0));return M.PQ(r)}
 [-20,20].forEach(function(x){var a=P([x,-9],-6),b=M.Q(x,y-20,z-6);L.tubo([a[0],a[1],1.8*M.esc,b[0],b[1],1.8*M.esc],FIE,2,{})});L.poly(P([-32,9,32,9,32,9,-32,9],0).slice(0,4).concat(P([32,9,-32,9],-16)),FIE,4,{});var g=L.poly(P([-32,9,32,9,32,-9,-32,-9]),FIE,2,{});L.poly(P([-32,9,-32,-9],0).concat(P([-32,-9,-32,9],-16)),FIE,3,{});L.ln(P([-32,9,32,9]),FIE,5,{en:g});L.poly(P([-29.6,6.6,29.6,6.6,29.6,-6.8,-29.6,-6.8]),HUL,0,{en:g});
 for(i=0;i<6;i++){var x=-25+i*9.6,p=md(i-(o.fl||0),3),t=o.fl===-1?1:p<1?5:p<2?3:1;L.poly(P([x-3,5,x+.6,5,x+5,0,x+.6,-5,x-3,-5,x+1.4,0]),o.RL||AMA,t,{en:g})}M.G.le=g;return g}
/* quitapiedras: quijada de bulldog. qa abre girando en la bisagra; viga roja, barrotes de fierro y colmillos que le salen para arriba */
function quita(L,M,o){var qa=o.qa||0,ca=cos(qa),sa=sin(qa),hy=-20,hz=-14;function J(x,y,z){y-=hy;z-=hz;return[x,hy+y*ca-z*sa,hz+z*ca+y*sa]}function P(a){var r=[];for(var i=0;i<a.length;i+=3){var q=J(a[i],a[i+1],a[i+2]);r.push(q[0],q[1],q[2])}return M.PQ(r)}
 var Lp=[-56,-41,8],Cp=[0,-51,44],Rp=[55,-41,8],Lb=[-42,-70,-2],Cb=[0,-80,31],Rb=[42,-70,-2],g=++L.n;function m(a,b,t){return[mz(a[0],b[0],t),mz(a[1],b[1],t),mz(a[2],b[2],t)]}
 /* piso oscuro entre barrotes, por lado */
 [[Lp,Cp,Lb,Cb,0],[Cp,Rp,Cb,Rb,1]].forEach(function(e){L.poly(P([].concat(e[0],e[1],e[3],e[2])),HUL,e[4]?0:1,{g:g});for(var i=0;i<5;i++){var u=(i+.5)/5,a=m(e[0],e[1],u),b=m(e[2],e[3],u),d=e[4]?1:0,dw=2.5;function pt(q,k){return[q[0]+k*(e[1][0]-e[0][0])/60,q[1]+k*(e[1][1]-e[0][1])/60,q[2]+k*(e[1][2]-e[0][2])/60+1.5]}
   L.poly(P([].concat(pt(a,-dw),pt(a,dw),pt(b,dw*.9),pt(b,-dw*.9))),FIE,3-d,{en:g});L.ln(P([].concat(pt(a,-dw),pt(b,-dw*.9))),FIE,5-d,{en:g})}});
 /* viga de abajo y filo */
 L.poly(P([].concat(Lb,Cb,Rb,[44,-76,-2],[0,-87,34],[-44,-76,-2])),ROJ,2,{g:g});L.ln(P([].concat(Lb,Cb)),ROJ,3,{en:g});L.poly(P([].concat(Cb,Rb,[44,-76,-2],[0,-87,34])),ROJ,1,{en:g});
 /* viga de arriba con su canto */
 var gv=L.poly(P([].concat(Lp,[-55,-32,5],[0,-42,40],[54,-32,5],Rp,Cp)),ROJ,3,{});L.poly(P([].concat([-55,-32,5],[0,-42,40],[0,-40,32],[-50,-31,-2])),ROJ,4,{g:gv,li:-1});L.poly(P([].concat(Cp,[0,-42,40],[54,-32,5],Rp)),ROJ,2,{en:gv});L.ln(P([].concat([-55,-32,5],[0,-42,40])),ROJ,4,{en:gv});
 [[-40,-39,18],[-20,-43,31],[20,-43,31]].forEach(function(p){var q=P([p[0],p[1]-3,p[2]+2]);L.ell(q[0],q[1],1.8*M.esc,1.7*M.esc,FIE,4,{li:-1});L.pt(q[0],q[1],FIE,2,{on:1})});
 /* colmillos */
 [[-42,27,8,0],[-24,12,5.4,1],[-10,9,4.6,2],[4,10,4.6,3],[17,9,4.6,4],[29,13,5.4,5],[43,24,7.6,6]].forEach(function(d){var t=(d[0]<0?d[0]/-54:d[0]/54),z=mz(38,4,t),y=mz(-41,-32,t),a=P([d[0]-d[2],y,z,d[0]+d[2],y,z,d[0]+d[2]*.1+(d[0]<0?-2:2),y+d[1],z+3]),gt=L.poly(a,FIE,5,{});L.poly(P([d[0]+d[2]*.2,y,z+.5,d[0]+d[2],y,z,d[0]+d[2]*.1+(d[0]<0?-2:2),y+d[1],z+3]),FIE,4,{en:gt});L.poly(P([d[0]-d[2],y,z,d[0]+d[2],y,z,d[0]+d[2]*.7,y+2.4,z,d[0]-d[2]*.7,y+2.4,z]),FIE,3,{en:gt})});
 M.G.qu=g;M.G.qv=gv;M.QJ=function(x,y,z){var q=J(x,y,z);return M.Q(q[0],q[1],q[2])};return g}
/* CABEZA DE HORA PICO: más ancha y chaparra, sin gorra, cornetas de cuernos */
var PF2=[[45,30,-14],[36,41,-7],[22,48,2],[4,53,8],[-14,55,11],[-30,53,11],[-44,47,8],[-50,42,4]];
var CO2=[[34,34,-20,34,.05,1.15,1.25,-1]],CO3=[[-36,34,-20,36,.0,1.25,1.3,1]];
function cabina2(L,V,o){var M=marco3(L,V,o,PF2),G=M.G={},PS=M.PS,PQ=M.PQ,i;
 cornetas(L,M,o,CO2);
 if(M.ve(50,0,-30,1,0,0))lados(L,M,1,{b:1});
 oreja(L,M,1,o);
 if(M.ve(-50,0,-30,-1,0,0))lados(L,M,-1,{});
 if(M.ve(0,44,-40,0,1,0)){var te=L.poly(PQ([-31,44.5,-30,0,45,-14,31,44.5,-30,26,42,-66,-26,42,-66]),VER,4,{});[-14,0,14].forEach(function(x){L.ln(PQ([x,45,-16,x*.9,42,-64]),VER,3,{en:te})})}
 if(o.leY)letrero(L,M,o);
 var ou=[],b2=[];PF2.forEach(function(r){ou.push(r[1],r[0]);b2.unshift(r[0]);b2.unshift(-r[1])});var g=G.fr=L.poly(sp(PS(ou.concat(b2)),2,1,3),VER,3,{});
 L.poly(PS([-46,50,20,50,28,38,34,22,-52,22]),VER,4,{en:g});L.poly(PS([14,50,34,50,64,20,64,-60,32,-60,39,-30,38,0,35,24,26,36]),VER,2,{en:g});L.poly(PS([-64,-36,64,-36,64,-60,-64,-60]),VER,1,{en:g});
 L.poly(PS([-60,-5,-20,-5,20,-5,60,-5,60,-20,20,-20,-20,-20,-60,-20]),CRE,4,{en:g});L.poly(PS([36,-5,60,-5,60,-20,37,-20]),CRE,3,{en:g});L.ln(PS([-60,-21,-20,-21,20,-21,60,-21]),ORO,2,{en:g});
 var ca=[];PF2.forEach(function(r){ca.push(-r[1]+1.2,r[0])});L.ln(PS(ca.slice(0,12)),VER,5,{en:g});
 var an=G.an=L.poly(PS([-48,27,-20,24,0,16,20,24,47,26,49,5,42,-7,10,-8,0,-4,-10,-8,-43,-8,-50,4]),HUL,1,{});L.poly(PS([-3.4,22,3.4,22,4.4,-4,-4.4,-4]),VER,3,{en:an});L.ln(PS([-3.4,20,-4.4,-4]),VER,5,{en:an});
 ojo1(L,M,-1,o);ojo1(L,M,1,o);
 boca2(L,M,o);
 faro(L,M,41,-12,7.6,5,(o.fa||[1,1])[1],{chico:1});faro(L,M,-43,-13,12.4,9,(o.fa||[1,1])[0],{});
 bigote(L,M,o);if(!o.sinQ)quita(L,M,o);if(o.le>0&&!o.sinQ){/* lengua de tapete sobre la viga */var lz=M.PQ,J=M.QJ,le=o.le,tp=[J(-17,-30,34),J(-2,-34,40),J(12,-31,36),J(13,-44-le*.5,50),J(11,-51-le,51),J(4,-56-le,54),J(-6,-56-le,54),J(-14,-51-le,51),J(-16,-44-le*.5,49)],tq=[];tp.forEach(function(q){tq.push(q[0],q[1])});var tl=L.cur(tq,ROJ,3,{});L.ln([J(-2,-36,42)[0],J(-2,-36,42)[1],J(-1,-52-le,56)[0],J(-1,-52-le,56)[1]],ROJ,1,{en:tl});L.ln([J(-15,-46,50)[0],J(-15,-46,50)[1],J(-13,-51-le,52)[0],J(-13,-51-le,52)[1]],ROJ,4,{en:tl})}nariz1(L,M,o);ceja1(L,M,1,o);ceja1(L,M,-1,o);
 cornetas(L,M,{hc:o.hc,no:1},CO3);
 return M}
/* ═════════ 06 · FASE 1 · SALE DEL TÚNEL ═════════ cobra: cabeza enorme hacia la cámara, el cuello sube por la izquierda, el vagón de enfrente cruza el piso y la cola se pierde atrás */
function base1(w){return{w:w,
 H:{p:[28,94.4,50],yaw:.42,pit:.16,rol:-.09,k:[.86,.86,.86]},
 /* espina: del cogote a la cola. El giro de lomo pasa entero en el fuelle de la esquina */
 E:[[7,106,3,-.6,1,-.5,29,28],[-30,124,-30,-.6,1,-.1,27,26],[-76,112,-44,-1,.45,.3,25,25],[-100,72,-36,-1,.05,.35,22,22],[-92,34,-16,-.8,.5,.4,20,20],[-64,18,14,-.05,1,0,17,17],[-20,17,34,0,1,0,17,16],[26,17,36,0,1,0,16,16],[70,18,16,0,1,0,14.6,14.6],[102,24,-28,-.2,1,0,12.6,12.6],[126,50,-56,-1,.3,-.2,11,11],[130,86,-52,-1,.05,-.25,9.6,9.6],[118,116,-34,-.8,-.6,-.1,8.4,8.4]],
 /* hombros en medidas de la cabeza, manos en el mundo */
 B:{I:{s:[-34,-60,-36],T:[-30,37,44],po:[-1,.75,.2],a:[-.35,.2,1],r:11.5,g:.2,n:4},D:{s:[32,-60,-34],T:[64,13,50],po:[1,.75,0],a:[.15,.2,1],r:12.5,g:.5,n:5}},
 g:{ab:0,qj:0,mi:[.2,-.3],pa:[.24,.28],pb:[0,0],pu:1,cj:[0,0,0,0],bi:[0,0],fa:[1,1],fl:0,go:{a:.26,x:-7},mg:0,or:[0,0]}}}
var W1={x:125,y:204,pit:.3,D:340,e:.97};
function plano8(E){var r=[];E.forEach(function(p){r=r.concat(p)});return r}
var CA1=[[.10,.33],[.43,.61],[.67,.79],[.84,1]];
function cuerpo(L,V,E,CA,o){o=o||{};var IT=[],pr=0;function pon(a,b,fn){IT.push([V(E((a+b)/2).c)[2],fn])}
 CA.forEach(function(c,i){var a=pr,b=c[0];if(b-a>.01)pon(a,b,function(){fuelle(L,V,E,a,b,{n:o.nf?o.nf[i]:3,b:o.b?o.b[i]:0})});pon(c[0],c[1],function(){var q={s0:c[0],s1:c[1],b:o.b?o.b[i]:0,cola:i===CA.length-1},k;for(k in o.v||{})q[k]=o.v[k];if(o.vi&&o.vi[i])for(k in o.vi[i])q[k]=o.vi[i][k];(L.gCar=L.gCar||[]).push(vagon(L,V,E,q))});pr=c[1]});
 (o.mas||[]).forEach(function(m){IT.push(m)});IT.sort(function(a,b){return a[0]-b[0]});IT.forEach(function(q){q[1]()})}
/* CONTROLES → pose. h=[x,y,z,voltea,agacha,ladea,escala] de la cabeza · e=lista de [x,y,z,gordo] para cada punto de la espina · mi,md manos [x,y,z,giro]
   g cara · t cola [x,y,z]. El cuello sigue a la cabeza: cada punto con menos fuerza y un cuadro más tarde */
var SIG1=[1,.62,.3,.1],D1={};
function prim1(st,f,n){var w=f/n*TAU,J=base1(w),K=D1[st]||{},c=K.k?claves(f,K.k):{},q={},k;for(k in c)q[k]=c[k];q.S=K.k?[c,claves(f-.6,K.k),claves(f-1.3,K.k),claves(f-2,K.k)]:null;if(K.f)K.f(q,f,n,w,J);return{J:J,c:q}}
function cab1(J,c){var h=c.h||[],H=J.H;return{p:[H.p[0]+(h[0]||0),H.p[1]+(h[1]||0),H.p[2]+(h[2]||0)],yaw:H.yaw+(h[3]||0),pit:H.pit+(h[4]||0),rol:H.rol+(h[5]||0),k:H.k.map(function(v,i){return v*(1+(h[6]||0))*(i===1?1+(c.ey||0):1-(c.ey||0)*.5)})}}
var CIC={idle:1,run:1,tired:1,dash:1};
function forma(B,P){return P.map(function(p,i){return p?[p[0]-B[i][0],p[1]-B[i][1],p[2]-B[i][2]].concat(p.length>3?[p[3]-B[i][3],p[4]-B[i][4],p[5]-B[i][5]]:[]):[0,0,0]})}
function peso(F,k){return F.map(function(d){return d.map(function(v){return v*k})})}
/* mezcla de caras: suma varias diferencias */
function caras(){var r={},i;for(i=0;i<arguments.length;i++)if(arguments[i])r=suma(r,arguments[i]);return r}
function pose1(st,f,n){var P=prim1(st,f,n),J=P.J,c=P.c,H=cab1(J,c),A3=ejes(H),i,k,ci=CIC[st],V=mundo(W1);
 var e0=vk(vk(H.p,A3.z,-62*H.k[2]),A3.y,5*H.k[1]);J.E[0]=[e0[0],e0[1],e0[2]].concat(J.E[0].slice(3));
 if(c.E)c.E.forEach(function(d,i){if(!i||!d)return;for(var k=0;k<d.length;k++)J.E[i][k]+=d[k]||0});else for(i=1;i<4;i++){var t_=f-i*.75,q=prim1(st,ci?md(t_,n):mx(0,t_),n).c.h||[],m=SIG1[i];for(k=0;k<3;k++)J.E[i][k]+=(q[k]||0)*m}
 (c.e||[]).forEach(function(d,i){if(!d)return;for(var k=0;k<3;k++)J.E[i][k]+=d[k]||0;if(d[3]){J.E[i][6]*=1+d[3];J.E[i][7]*=1-d[3]*.7}});
 if(c.t)[[9,.25],[10,.6],[11,1],[12,1.35]].forEach(function(z){for(var k=0;k<3;k++)J.E[z[0]][k]+=(c.t[k]||0)*z[1]});
 [["I",c.mi],["D",c.md]].forEach(function(z){if(!z[1])return;var B=J.B[z[0]];B.T=B.T.map(function(v,i){return v+(z[1][i]||0)});B.g+=z[1][3]||0});
 J.H=H;if(c.g)J.g=suma(J.g,c.g);
 /* lo que cuelga de la cabeza */
 function an(x,y,z){return function(t){var p=prim1(st,t,n),h=cab1(p.J,p.c),M=marco3(null,V,h,PF1),q=M.Q(x,y,z);return[q[0],q[1]]}}
 if(!c.quieto){var g1=blando(an(0,70,-17),f,n,ci,.55,.62),g2=blando(an(0,-70,10),f,n,ci,.32,.34),g3=blando(an(-40,-20,10),f,n,ci,.9,.7),kk=V(H.p)[3]*H.k[0];
  J.g.go={a:J.g.go.a-g1[0]*.012/kk,x:(J.g.go.x||0)+cl(g1[0]*.2,-9,9)/kk,y:cl(-g1[1]*.32,0,4)/kk+(J.g.go.y||0),b:(J.g.go.b||0),z:J.g.go.z||0};J.g.mg+=cl(g2[0]*.16,-5,5);J.g.my=(J.g.my||0)+cl(-g2[1]*.1,-4,5);J.g.bi=[J.g.bi[0],J.g.bi[1]+cl(-g3[1]*.05,-.7,.9)];J.g.or=[J.g.or[0]+cl(g3[0]*.09,-1,1),J.g.or[1]+cl(g3[0]*.09,-1,1)]}
 J.c=c;return J}
var SUS1={h:[-22,8,-40,-.08,-.1,.08]};
D1.ata={k:[[0,{}],[2,{h:[-20,8,-44,-.12,-.14,.1],e:[null,null,[-4,6,0],[0,0,0,.1],[4,-2,6,.12],[10,-2,-4,.1],[6,-2,-8,.12],[0,-2,-8,.1]],t:[-10,14,0],mi:[-4,0,-4],md:[-8,0,-6],g:{pa:[.2,.2],cj:[-3,-3,.1,.1],fa:[.6,0],qj:-2,bi:[-.2,.2],mi:[0,.2]}},"o"],
 [3.2,{h:[0,-7,-4,0,0,0],g:{go:{y:-5,a:.08},ho:.4,ab:.35,cj:[-2,-2,.1,.1]},t:[4,-4,0]},"i"],
 [5,{h:[12,-12,50,.0,.05,-.05],ey:.02,e:[null,null,[8,14,8],[2,8,8],[-4,2,4],[-8,0,-4]],t:[3,-26,-6],mi:[-26,-10,2,1],md:[34,-1,-24,1],g:{ab:1,qj:12,pa:[-.1,-.12],cj:[5,5,-.08,-.08],fa:[1,.6],pu:-.25,mi:[.2,-.3],bi:[.3,.5],my:7,ho:.55,go:{y:-20,a:.36,x:-30,z:-86}}},"o"],
 [6,{h:[10,-9,45,.0,.03,-.04],e:[null,null,[8,12,8],[2,7,8],[-4,2,4],[-8,0,-4]],t:[2,-22,-4],mi:[-26,-10,2,1.4],md:[33,-1,-24,1.4],g:{ab:.92,qj:9,pa:[-.1,-.12],cj:[4,4,-.06,-.06],fa:[1,.6],pu:-.25,mi:[.2,-.3],bi:[.3,.3],my:4,ho:.5,go:{y:-15,a:.6,x:-28,z:-84}}}],
 [8.4,{h:[-6,-3,-8,-.02,-.03,.02],e:[null,null,[-2,2,0]],t:[-4,6,0],mi:[2,0,0,2],md:[-4,0,0,2],g:{ab:.1,pa:[.1,.1],cj:[-1,-1,.03,.03],go:{y:0,a:-.2,x:-4,z:-8}}},"io"],[11,{},"io"]],
 f:function(c,f){c.ve=[0,0,0,.6,1,.85,.35,0,0,0,0,0][f]||0;c.ch=[0,0,0,0,.1,.3,.5,.7,.9,0,0,0][f]||0;c.va=[0,0,0,0,0,.2,.45,.7,.95,0,0,0][f]||0;if(f===6){var t=tiembla(f,2);c.h=c.h.slice();c.h[0]+=t[0];c.h[1]+=t[1]}}};
var E1B=base1(0).E,F1={
 tele:forma(E1B,[null,[-46,129,-84],[-80,111,-80],[-99,74,-60],[-94,36,-32],[-68,19,2],[-25,16,25],[20,16,30],[62,18,12],[90,32,-22],[104,66,-40],[104,102,-36],[92,128,-22]]),
 dash:forma(E1B,[null,[-8,96,6],[-50,94,-20],[-86,70,-36],[-101,40,-33],[-86,20,-8],[-45,16,16],[0,16,22],[44,17,4],[74,21,-32],[54,30,-76],[8,40,-98],[-40,54,-104]]),
 cansa:forma(E1B,[null,[-32,96,-34],[-78,86,-46],[-102,56,-38],[-94,27,-16],[-64,17,14],[-20,15,34],[26,15,36],[68,15,18],[96,15,-12],[106,13,14],[90,12,44],[60,11,58]]),
 azota:forma(E1B,[null,null,null,null,null,null,null,[24,17,30],[60,20,14],[86,42,8],[88,48,38],[66,30,68],[34,17,86]]),
 arma:forma(E1B,[null,null,null,null,null,null,null,null,[72,20,8],[100,40,-26],[116,82,-40],[106,124,-28],[74,146,-6]]),
 caido:forma(E1B,[null,[-30,74,-30],[-76,66,-44],[-102,44,-36],[-94,24,-14],[-64,16,14],[-20,15,34],[26,15,36],[68,15,18],[96,15,-12],[106,13,14],[90,12,44],[60,11,58]])};
var C1={enojo:{cj:[-3,-3,.1,.1],pa:[-.02,-.02]},furia:{cj:[-4,-4,.16,.16],pa:[-.16,-.18],pu:-.24},dolor:{pa:[.7,.68],pb:[.22,.22],cj:[6,6,-.2,-.2],ab:.45,qj:8,bi:[.2,.7]},
 risa:{pa:[-.1,-.1],pb:[.6,.6],cj:[7,7,-.14,-.14],bi:[.35,.55]},cansa:{pa:[.42,.5],pb:[.08,.08],cj:[2,1,-.24,-.18],bi:[-.12,-.45],ab:.62,qj:7,le:8,fa:[-.35,-1],mi:[-.1,-.7]},susto:{pa:[-.24,-.28],pu:-.36,cj:[8,8,-.16,-.16],ab:.3,qj:6,mi:[-.2,.3]},frio:{pa:[.76,.72],pb:[.02,.02],cj:[1,1,-.1,-.1],bi:[-.1,-.5],fa:[-1,-1],fl:-1}};
D1.idle={f:function(c,f,n,w,J){var pa=[0,0,0,.42,.76,.34,0,0,0,0,0,0][fl(f)]||0,tp=[0,0,0,0,0,0,0,4,0,4,0,0][fl(f)]||0,mx_=[0,0,0,0,0,.2,.7,.9,.9,.7,.3,0][fl(f)]||0;
  c.h=[2.4*sin(w-.3),3*sin(w),3.4*sin(w-.5),.035*sin(w-.4),.025*sin(w-.9),.022*sin(w-.2)];c.t=[5*sin(w-1.4),3.4*cos(w-1.4),3*sin(w)];c.e=[null,null,null,null,null,[0,.6*sin(w),0,.02*sin(w-.6)],[0,1.1*sin(w-.4),0,.03*sin(w-.6)],[0,1.1*sin(w-.8),0,.03*sin(w-.8)]];
  c.mi=[0,tp,0,tp?.3:0];c.g={pa:[pa,pa],mi:[mx_*.8,mx_*.2],cj:[mx_*2,mx_*1.2,0,0],qj:1+sin(w+.6),bi:[.05*sin(w),0],fl:w/TAU*5};c.par=fl(f)===10}};
D1.tele={k:[[0,{}],[3,{h:[-26,12,-64,-.16,-.12,.1],E:F1.tele,mi:[2,-20,18],md:[-14,0,2],g:caras(C1.furia,{fa:[1,1],bi:[-.15,.15],qj:-2,fl:0})},"o"],[7,{h:[-28,13,-66,-.17,-.13,.11],E:F1.tele,mi:[2,-20,18],md:[-14,0,2],g:caras(C1.furia,{fa:[1,1],bi:[-.15,.15],qj:-2,fl:0})}]],
 f:function(c,f,n){if(f>2.6){var t=tiembla(f,1.7),i=fl(f);c.h=c.h.slice();c.h[0]+=t[0];c.h[1]+=t[1];c.gi=f*2.1;c.mi=[c.mi[0]+(i%2?1:-1),c.mi[1],c.mi[2],f*2.4];c.md=[c.md[0]+(i%2?-1:1),0,c.md[2],f*2.4];c.quema=(i-3)%4;c.va2=(i%4)/4+.12;c.g=caras(c.g,{fa:i%2?[0,0]:[.2,-1.4],fl:i%2?-.5:2,ab:i%2?.1:0})}}};
D1.atb={k:[[0,{}],[2.4,{h:[-12,2,-14,-.34,-.06,.16],E:F1.arma,md:[-6,2,0],g:caras(C1.enojo,{mi:[.7,.2],bi:[.2,.4]})},"o"],[3.6,{h:[-4,0,0,-.1,0,.06],E:forma(E1B,[null,null,null,null,null,null,null,[26,17,34],[68,24,18],[92,64,4],[96,106,18],[80,130,42],[56,122,62]]),md:[0,50,-50],g:caras(C1.enojo,{ab:.4})},"i"],
 [5,{h:[-14,4,-22,.02,.1,-.06],E:F1.azota,md:[6,66,-62],g:caras(C1.furia,{ab:.8,qj:9,mi:[.2,-.9]})},"i"],[6.4,{h:[-13,5,-21,.02,.1,-.05],E:F1.azota,md:[6,64,-62],g:caras(C1.furia,{ab:.7,qj:8,mi:[.2,-.9]})}],[9,{h:[2,-2,2,0,0,-.02],E:peso(F1.arma,.35),md:[4,8,-6],g:{ab:.05}},"io"],[11,{},"io"]],
 f:function(c,f){c.gordo=[0,0,0,.25,.7,1,1,.7,.35,.1,0,0][fl(f)]||0;c.lat=f===3||f===4?f-2:0;c.im=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0;if(f===5||f===6){var t=tiembla(f+3,1.6);c.h=c.h.slice();c.h[0]+=t[0];c.h[1]+=t[1]}}};
D1.esp=(function(){var P={h:[-8,-9,-6,.02,-.28,.04],e:[null,[-4,-4,-4],[-2,2,0]],t:[-5,8,0],mi:[-34,66,-14,0],md:[27,76,-22,0],g:caras(C1.susto,{ab:1,qj:9,pa:[-.02,-.02],pu:.3,cj:[-2,-2,.2,.2],bi:[.5,.9],hc:1.5,fa:[1,1],le:8,mi:[-.2,.8]})};return{k:[[0,{}],[2,{h:[-10,-16,-20,-.05,.2,.02],e:[null,[0,-14,0],[0,-8,0]],mi:[4,0,4],md:[-8,0,0],g:caras(C1.enojo,{ab:0,qj:-3,bi:[-.25,-.2],pa:[.5,.5],hc:-.6})},"o"],[3.8,P,"x"],[8.2,P],[9.6,{h:[2,-6,6,0,.06,0],mi:[-4,10,0],md:[4,10,0],g:{ab:0,qj:-2,pa:[.4,.4],bi:[.1,.1]}},"i"],[11,{},"io"]],
 f:function(c,f,n){if(f>=4&&f<=8){var u=(f-4)/5,q=u*TAU;c.son=u;c.h=c.h.slice();c.h[1]+=1.8*sin(q);c.h[4]+=.03*sin(q);c.mi=[-34+2*sin(q),66+5*sin(q),-14,q];c.md=[27-2*sin(q),76-5*sin(q),-22,-q];c.t=[-5+3*sin(q-1),8+4*cos(q-1),0];c.g=caras(c.g,{fl:u*5,hc:.3*sin(q*2),qj:1.4*sin(q*2)})}else if(f===3)c.son=-1;else if(f>8)c.son=null}}})();
D1.run={f:function(c,f,n,w,J){function pie(p){var u=md(p,1),t;if(u<.55){t=u/.55;return[mz(15,-15,t),0]}t=(u-.55)/.45;return[mz(-15,15,t),sin(t*PI)*17]}var p=f/n,a=pie(p),b=pie(p+.5);
  c.h=[4*sin(w*2-.4)+4,3*cos(w*2)-8,9+3*sin(w*2),.03+.05*sin(w),.1+.03*cos(w*2),-.03+.06*sin(w)];c.mi=[a[0]-4,-25+a[1],20,-w*1-a[0]*.06];c.md=[b[0]+2,b[1],4,-w*1-b[0]*.06];c.t=[-6+9*sin(w-1.6),-6+7*cos(w*2-1.2),8*cos(w-1.6)];
  c.e=[null,null,[0,2.4*cos(w*2-1),0],[-2*sin(w-1),1.6*cos(w*2-1.4),0],[-3*sin(w-1.4),0,0],[-3*sin(w-1.8),1.4+1.4*cos(w*2-1.6),2*sin(w-1.8)],[0,1.6+1.6*cos(w*2-2),3*sin(w-2.2),.02],[0,1.6+1.6*cos(w*2-2.4),3*sin(w-2.6),.02],[2*sin(w-3),1.4,0]];c.gi=-w*2;c.g=caras(C1.enojo,{ab:.1+.08*cos(w*2),qj:2+2*cos(w*2),mi:[.3,.1],fl:w/TAU*5,fa:[.2,0]});c.pol=1}};
D1.dash={f:function(c,f,n,w){var i=fl(f),z=i%2?1:-1;c.h=[17+z*.8,-22+z*1.2,30+2*sin(w),.06+.02*sin(w),.02,-.1+.02*z];c.E=F1.dash.map(function(d,i){var q=d.slice();if(i>1&&i<9)q[1]+=1.6*sin(w*2-i*.9);if(i>8){q[0]+=5*sin(w-i);q[1]+=4*cos(w-i)}return q});c.mi=[-52,-25,16,-w*3];c.md=[24,0,-34,-w*3];c.gi=-w*4;c.bl=-.08;c.g=caras(C1.furia,{ab:.32+.06*z,qj:5+z,fa:[1,1],bi:[.35,.75],mi:[.2,-.2],fl:-w/TAU*10,my:7,mg:-3,go:{a:.12,x:-5,y:-1}});c.vel=f/n}};
D1.hit={k:[[-1,{}],[0,{h:[-20,-2,-34,-.3,-.16,.3],e:[null,[-6,-8,0],[0,-8,0],[4,-4,0,.08],null,[0,-2,0,.1],[0,-3,0,.14],[0,-3,0,.14]],t:[-14,-20,0],mi:[-4,14,-10,.6],md:[14,22,-16,.6],g:caras(C1.dolor,{go:{y:3,a:-.4,x:8}})}],[1,{h:[-24,-6,-38,-.36,-.1,.36],e:[null,[-8,-12,0],[0,-10,0],[4,-6,0,.08],null,[0,-2,0,.08],[0,-2,0,.1],[0,-2,0,.1]],t:[-18,-8,0],mi:[-6,8,-10,1],md:[16,12,-14,1],g:caras(C1.dolor,{go:{y:3,a:-.7,x:12}})}],[3.9,{},"o"]],
 f:function(c,f){c.im=f===0?1:f===1?2:0;c.golpeado=1}};
D1.tired={f:function(c,f,n,w){c.h=[2,-25+2.2*sin(w),12,-.02,.26+.035*sin(w-.5),-.17+.012*sin(w)];c.E=F1.cansa.map(function(d,i){var q=d.slice();if(i>0&&i<4)q[1]+=2.4*sin(w-.5*i);return q});c.mi=[-28,-25,22,.4];c.md=[16,0,16,.9];c.g=caras(C1.cansa,{qj:1.8*sin(w-.4),pa:[.04*sin(w),.04*sin(w)],bi:[0,.08*sin(w)],le:1.5*sin(w-.8),fl:f%5<2?-1:0,go:{a:.12,x:-7,y:-3}});c.humo=f/n;c.lu=2}};
D1.burla=(function(){var A={h:[-6,3,-4,.1,-.04,.16],mi:[2,0,2],md:[18,62,-12,.6],t:[0,2,0],g:caras(C1.susto,{pu:.36,pa:[.24,.28],ab:1.1,qj:8,cj:[-2,-3,-.02,-.02],bi:[.2,.5],mi:[.2,-.4]})},B={h:[4,-4,8,-.04,.06,-.1],md:[2,6,0,0],mi:[0,0,0],g:caras(C1.risa,{ab:0,qj:-3})};return{k:[[0,{}],[2,A,"o"],[5,A],[5.7,{h:[8,-6,14,0,.1,-.06],md:[10,30,-6],g:{ab:0,qj:-4,pa:[-.1,-.1],bi:[-.2,-.3],cj:[-2,-2,.1,.1]}},"i"],[7,B,"o"],[10,B],[11,{},"io"]],
 f:function(c,f){var i=fl(f);if(i>1&&i<6){c.md=c.md.slice();c.md[0]+=i%2?-9:0;c.md[1]+=i%2?6:0;c.g=caras(c.g,{fl:i%2?0:2,cj:i%2?[0,0,0,0]:[2,2,0,0]});c.pasa=i}if(i===6)c.cierra=1;if(i===7)c.cierra=2;if(i>6&&i<11){var z=i%2;c.h=c.h.slice();c.h[1]+=z?5:-2;c.h[4]+=z?-.08:.03;c.g=caras(c.g,{ab:z?.34:.08,qj:z?9:2,bi:[0,z?.4:-.1]});c.t=[z?6:-4,z?5:-3,0]}}}})();
D1.entra={k:[[0,{solo:1}],[3,{solo:1,h:[4,-22,-86,-.14,-.02,.03],g:caras(C1.enojo,{fa:[1,1]})}],[4,{solo:1,h:[4,-12,-6,-.06,.02,0],g:caras(C1.furia,{ho:.4,ab:.6,qj:6,fa:[1,1],my:5})},"i"],[5,{solo:1,h:[8,-12,48,-.02,.05,-.06],g:caras(C1.furia,{ho:.6,ab:1,qj:12,fa:[1,1],bi:[.3,.5],my:7})},"o"],
 [6,{h:[2,-20,22,0,.12,-.05],e:[null,[0,-26,0],[4,-20,0],[2,-8,0]],t:[-20,-50,20],mi:[-8,0,4],md:[8,0,0],g:caras(C1.enojo,{ab:.4,qj:5,fa:[1,1]})}],[8,{h:[-8,4,-16,-.05,-.08,.05],t:[-4,8,0],g:caras(C1.enojo,{ab:0,qj:-1,fa:[.4,.4]})},"x"],[9.4,{h:[-2,-3,-4],t:[0,2,0],g:{pa:[-.1,-.1],mi:[-.1,.9],cj:[4,4,0,0]}}],[10,{h:[1,-7,3,0,.05,0],g:{pa:[.62,.6],cj:[-3,-3,.05,.05],bi:[0,-.4]}},"i"],[11.4,{h:[0,2,0],g:{pa:[.1,.1]}},"x"],[13,{},"io"]],
 f:function(c,f,n){c.f0=f;c.g=c.g||{};if(f<9){c.sinG=f<5?0:1;if(f>=5){/* la gorra viene cayendo */c.vuela=[[-56,150,0,-.6],[-70,158,0,.4],[-60,150,0,1.2],[-18,153,10,.5]][f-5]}}if(f===5||f===6){var t=tiembla(f,2);c.h=(c.h||[0,0,0]).slice();c.h[0]+=t[0];c.h[1]+=t[1]}}};
D1.ko={k:[[-1,{}],[0,{h:[-18,-2,-30,-.3,-.14,.3],t:[-10,-16,0],mi:[-4,14,-10],md:[14,20,-16],g:C1.dolor}],[2,{h:[6,2,-10,.12,-.16,-.2],t:[6,6,0],mi:[-10,20,0],md:[12,16,-8],g:caras(C1.susto,{fa:[-1,0]})},"o"],[3.3,{h:[-10,0,-14,-.12,-.1,.2],t:[-6,2,0],mi:[-6,12,0],md:[6,6,-4],g:caras(C1.susto,{fa:[-.2,-1]})},"io"],[5,{h:[8,-24,12,.04,.22,-.38],E:F1.caido,mi:[-32,-25,24],md:[18,0,16],g:caras(C1.dolor,{fa:[-1,-1],ab:.2,fl:-1})},"io"],[6,{h:[9,-28,12,.04,.12,-.3],E:peso(F1.caido,.86),mi:[-32,-21,24],md:[18,4,16],g:caras(C1.susto,{fa:[-1,-1],fl:-1})},"o"],[7,{h:[8,-23,12,.04,.22,-.36],E:F1.caido,mi:[-32,-25,24],md:[18,0,16],g:caras(C1.cansa,{fa:[-.65,0],fl:-1,le:0,ab:-.3})},"i"],[9,{h:[8,-23,12,.04,.22,-.36],E:F1.caido,mi:[-32,-25,24],md:[18,0,16],g:caras(C1.cansa,{fa:[-.65,0],fl:-1,le:0,ab:-.3,pa:[.1,.06]})}],[10,{h:[8,-24.2,12,.04,.24,-.38],E:F1.caido,mi:[-32,-25,24],md:[18,0,16],g:caras(C1.frio,{ab:.3,qj:4,le:6})},"i"],[11,{h:[8,-23,12,.04,.22,-.36],E:F1.caido,mi:[-32,-25,24],md:[18,0,16],g:caras(C1.frio,{ab:.3,qj:4,le:6})}]],
 f:function(c,f){c.quieto=f>4;c.im=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0;if(f>3&&f<10){c.sinG=1;c.vuela=[[36,127,30,.4],[41,139,30,1.2],[43,143,30,2.2],[43,143,30,3.2],[41,136,30,4.4],[38,122,34,5.6]][f-4]}c.lu=f<2?3:[3,3,2,3,2,2,3,2,2,2,1,1][f];c.ulti=f>=10?f-9:0;if(f>9)c.g=caras(c.g,{go:{a:-.62,x:-2,y:-19,z:14,b:.3}})}};
/* gorra en el aire: mismo dibujo en su propio marco; d=[x,y,z,giro] del mundo */
function gorraSola(L,V,H,d){var o={p:[d[0],d[1]-48,d[2]],yaw:.2,pit:.1,rol:0,k:H.k},M=marco3(L,V,o,PF1);M.G={};gorra(L,M,{a:sin(d[3])*.55,b:cos(d[3])*.25-.1,x:0,y:0})}
function fase1(st,f,n){var L=new Lz(264,232),J=pose1(st,f,n),V=mundo(W1),g=J.g,o={},k,c=J.c,i,q;for(k in J.H)o[k]=J.H[k];for(k in g)o[k]=g[k];if(c.sinG)o.sinGorra=1;
 /* llega: boca de túnel, dos luces disparejas y el cabezazo */
 if(st==="entra"&&f<8){var tt=[.34,1,1,1,1,1,.62,.24][f],lz=[[[140,190,3],[160,190,2]],[[136,150,5],[164,149,3]],[[128,142,10],[168,141,6]],null,null,null,null,null][f];tunel(L,150,224,78,176,tt,{lz:lz});if(f<3){polvo(L,150,226,92,.2+f*.2,11,f,POL);return L}
  if(f<6){if(f>3){var z0=V(J.H.p);estela(L,[[-16,20],[-8,90],[-14,160],[60,-6],[256,10],[270,80],[268,170],[30,224]].map(function(e,i){return[e[0],e[1],mz(e[0],z0[0],.62),mz(e[1],z0[1],.62),i%2?3:5,i%3?3:4]}),VAP,{sb:0})}if(c.vuela)gorraSola(L,V,J.H,c.vuela);cabina(L,V,o);if(f===3)L.tono(function(){return true},[0,0,264,232],-1,{mi:0});else polvo(L,150,227,104,(f-3)*.24,12,3,POL);return L}}
 if(c.lat){/* barrido del coletazo */var tj=[[[250,40],[262,96],[250,150]],[[262,60],[266,130],[236,196],[190,222]]][c.lat-1],pp=[];tj.forEach(function(e,i){pp.push(e[0],e[1],[2,9,13,8][i])});L.tubo(pp,VAP,function(x,y,A){return ab(A.w)<.35?4:3},{fx:1,li:-1})}
 if(c.vel!=null)estela(L,[0,1,2,3,4,5,6].map(function(i){var u=md(c.vel+hh(i,3,1),1),y=26+i*30+hh(i,5,2)*10,x=mz(170,-60,u);return[x-70,y,x+60,y+2,i%2?2.4:4,i%3?3:4]}),VAP,{sb:0});
 var E=espina(plano8(J.E.map(function(p,i){if(!c.gordo||i<9)return p;p=p.slice();p[6]*=1+c.gordo*(i-8)*.17;p[7]*=1+c.gordo*(i-8)*.17;return p}))),W=null;if(c.par)W=[[.07,.25,1],[.29,.47,'p'],[.51,.69,0],[.73,.93,1]];
 cuerpo(L,V,E,CA1,{b:[0,0,0,c.gordo>.5?0:1],nf:[4,3,3,2],v:{bl:c.bl||0,gira:c.gi||0,lu:c.lu||3,apag:c.lu===1},vi:[null,W?{win:W}:null]});
 var M0=marco3(L,V,o,PF1);["I","D"].forEach(function(k){var B=J.B[k];B.S=M0.w(B.s[0],B.s[1],B.s[2]);B.C=codo(B.S,B.T,31,36,B.po);brazo(L,V,B,0)});
 if(c.vuela&&st==="ko"&&f<6)gorraSola(L,V,J.H,c.vuela);
 var M=cabina(L,V,o),d=M.S(0,-68-(g.qj||0),9);/* sombra de la barba sobre el vagón de enfrente */L.tono(function(x,y){var a=(x-d[0])/58,b=(y-d[1]-3)/13;return a*a+b*b<1},[d[0]-60,d[1]-2,d[0]+60,d[1]+18],-1,{en:L.gCar,mi:1});
 /* la cola se le adelanta en el coletazo */if(c.gordo>.6){var L2=L;fuelle(L,V,E,.79,.84,{n:2});vagon(L,V,E,{s0:.84,s1:1,cola:true,lu:3})}
 ["D","I"].forEach(function(k){brazo(L,V,J.B[k],1)});
 if(c.vuela&&!(st==="ko"&&f<6))gorraSola(L,V,J.H,c.vuela);
 /* efectos */
 if(c.ve){q=V(J.H.p);var v=c.ve;estela(L,[[-10,20,60],[6,50,34],[-6,96,86],[20,8,110],[-14,140,70],[30,176,50],[40,206,90]].map(function(e,i){var a=at(q[1]-e[1],q[0]-e[0]);return[e[0],e[1],e[0]+cos(a)*(60+e[2])*v,e[1]+sin(a)*(60+e[2])*v,i%2?2.6:4.4,i%3===0?4:3]}),VAP)}
 if(c.ch){["I","D"].forEach(function(k,i){var w=J.B[k].w;chispas(L,w.x-(i?-6:6),w.y+w.r-2,i?-.5:PI+.5,1.2,40,c.ch,8,i*5+fl(f),FUE)})}
 if(c.vel!=null||c.quema!=null)["I","D"].forEach(function(k,i){var w=J.B[k].w,u=(c.vel!=null?fl(f)%3:c.quema%3)/3+.12;chispas(L,w.x,w.y+w.r-2,PI+.35,.7,46,u,7,i*7+fl(f)%3,FUE);if(c.quema!=null)polvo(L,w.x-8,226,20,u,4,i*3+fl(f)%4,VAP)});
 if(c.pol)[["I",0],["D",.5]].forEach(function(e,i){var u=md(f/n+e[1]-.02,1);if(u<.36)polvo(L,J.B[e[0]].w.x+4,226,13,u/.36,4,i+2,POL)});
 if(c.va)[[-40,-66],[38,-66]].forEach(function(p,i){var z=M.S(p[0],p[1],4);chorro(L,z[0],z[1],i?.25:PI-.25,30,8,c.va,i+3,VAP,{})});
 if(c.va2)(M.cor||[]).forEach(function(z,i){chorro(L,z[0],z[1],z[2],20,6,c.va2,i+fl(f)%4,VAP,{n:5})});
 if(c.im&&st==="atb"){q=V(E(1).c);var u=[.14,.36,.62,.86][c.im-1];if(c.im<3){golpe(L,q[0]-8,q[1]+8,46-c.im*6,24-c.im*4,9,f,AMA);cascajo(L,[[-34,-20,4,1],[-46,-6,3,2],[20,-26,4,.4],[-14,-34,3,2]].map(function(b){return[q[0]+b[0]*(.7+u),q[1]+b[1]*(.7+u)+u*u*20,b[2],b[3]+u]}))}polvo(L,q[0],227,44,u,8,5,POL)}
 if(c.im&&st==="hit"){q=M.S(30,6,18);if(c.im===1)golpe(L,q[0],q[1],34,30,8,3,AMA);boletos(L,[[q[0]+26,q[1]-34+c.im*9,.6+c.im,.9,.9],[q[0]+40,q[1]+c.im*10,2+c.im,.8,.5]])}
 if(c.im&&st==="ko"){u=[.16,.4,.66,.9][c.im-1];if(c.im===1)golpe(L,170,214,84,26,11,2,AMA);polvo(L,150,227,96,u,12,6,POL)}
 /* silbatazo: vapor por las cornetas, ondas y vagoncitos que bajan por la lengua */
 if(c.son!=null&&c.son>=0){(M.cor||[]).forEach(function(z,i){[0,.5].forEach(function(e){var u=md(c.son+e+i*.25,1);chorro(L,z[0],z[1],z[2]+(i?-.1:.12)-.35,28,9,u,i*3+(e?7:1),VAP,{n:6})})});q=M.S(0,-40,10);silbo(L,q[0],q[1],.5,34,96,c.son,CRE,3,.8);
  [0,1,2].forEach(function(i){var u=md(c.son+i/3,1);if(u<.08)return;var x=mz(q[0]+4,248,Math.pow(u,.8)),y=mz(q[1]+22,212,Math.pow(u,1.5));vagoncito(L,x,y-ab(sin(u*9))*4*(1-u),mz(.5,0,u),mz(.55,1.05,u),c.son*TAU)})}
 if(c.humo!=null){(M.cor||[]).forEach(function(z,i){var u=md(c.humo+i*.5,1);chorro(L,z[0],z[1]-1,-1.5+.2*sin(c.humo*TAU+i),24,7,u,i+4,HUM,{n:6})})}
 if(c.pasa){q=M.S(0,-40,24);silbo(L,q[0]+20,q[1],.1,20,44,c.pasa%2?.2:.6,AMA,1,.5)}
 if(c.cierra){q=M.S(0,-40,20);if(c.cierra===1)golpe(L,q[0],q[1],38,34,9,4,AMA);[[-1,PI],[1,0]].forEach(function(e,i){var z=M.S(e[0]*26,-54,8);chorro(L,z[0],z[1],e[1],22,6,c.cierra===1?.3:.7,i+2,VAP,{n:5})})}
 if(c.ulti){q=M.cor&&M.cor[0];if(q)chorro(L,q[0],q[1],-1.6,30,6,c.ulti===1?.35:.72,3,VAP,{n:5})}
 if(st==="entra"&&f<9&&f>5)polvo(L,146,227,112,(f-5)*.28,13,4,POL);
 if(!c.sinN)neon(L,[[196,10,204,30],[218,66,226,84],[200,100,212,150],[214,196,222,216],[246,96,264,150]],NEO,2);
 return L}
/* ═════════ 07 · FASE 2 · HORA PICO ═════════ ciempiés: el lomo en arco, la cola plantada atrás y la cabeza baja con quijada de quitapiedras. Todos los asientos ocupados */
/* gente de sombra contra el vidrio: dos por ventana, bien apretados; ojitos que ven para afuera y una palma pegada. ph los menea */
function pasaje(ph,vy,hu){vy=vy||[.5,-.04];hu=hu||{};if(hu.vacio)return null;return function(L,C,w,i,g,s){var a0=w[0],an=w[1]-w[0],W1=enP(C(caja(w[0]+.012,vy[0]-.02,w[1]-.012,vy[1]+.02))),o={en:g,cl:W1},se=fl(w[0]*97)+i*13+(w[3]||0);function U(u,y){return[a0+an*u,y]}function di(u,y,ra,ry,t){var p=[];for(var k=0;k<14;k++){var q=k/14*TAU;p.push(U(u+cos(q)*ra,y+sin(q)*ry))}L.poly(C(p),SOM,t,o)}
 function pi_(u,y,t,R){var q=C([U(u,y)],0,0);L.pt(q[0],q[1],R||SOM,t,{en:g})}
 [[.68,1],[.3,0]].forEach(function(e,k){var h=hh(se,k,3),u=e[0]+(h-.5)*.1+sin(ph+k*2.4+se)*.035+(hu.lado||0),y=mz(vy[1],vy[0],.5+(k?.0:.1)+hh(k,se,4)*.12)+sin(ph*2+k*1.7+se)*(hu.fiesta?.07:.02)-(hu.dor?.05:0)+(hu.lado?0:0),ti=fl(hh(k,se,9)*4.99),t=e[1];di(u,y-.36,.28,.27,t);di(u,y,.155,.155,t);
  if(ti===1)L.poly(C([U(u-.27,y+.07),U(u-.13,y+.1),U(u-.1,y+.24),U(u+.1,y+.24),U(u+.13,y+.1),U(u+.27,y+.07)]),SOM,t,o);else if(ti===2)L.poly(C([U(u-.15,y+.02),U(u-.15,y+.25),U(u-.03,y+.13),U(u+.03,y+.13),U(u+.15,y+.25),U(u+.15,y+.02)]),SOM,t,o);else if(ti===3)di(u+.12,y+.15,.08,.08,t);
  if(!hu.dor&&sin(ph+h*6)>-.86){pi_(u-.06,y+.02,5,AMA);pi_(u+.06,y+.02,5,AMA)}})}}
/* rayo: quebrado de tramos disparejos que va de a a b. w grueso, se cambia el quiebre, am cuánto se desvía */
function quiebro(a,b,se,am,n){var d=N2(b[0]-a[0],b[1]-a[1]),p=[a[0],a[1]],i;for(i=1;i<n;i++){var u=(i+(hh(i,se,3)-.5)*.7)/n,k=(i%2?1:-1)*(.45+hh(i,se,5)*.75)*am*(1-ab(u-.5)*.6);p.push(a[0]+(b[0]-a[0])*u-d[1]*k,a[1]+(b[1]-a[1])*u+d[0]*k)}p.push(b[0],b[1]);return p}
function tira(L,p,g0,g1,R,t,op){var n=p.length/2-1,i,I=[],D=[];for(i=0;i<=n;i++){var a=mx(0,i-1),b=mn(n,i+1),d=N2(p[b*2]-p[a*2],p[b*2+1]-p[a*2+1]),g=mz(g0,g1,i/n);I.push(p[i*2]-d[1]*g,p[i*2+1]+d[0]*g);D.unshift(p[i*2+1]-d[0]*g);D.unshift(p[i*2]+d[1]*g)}return L.poly(I.concat(D),R,t,op)}
function rayo(L,a,b,w,se,o){o=o||{};var l=dist(a,b),n=o.n||mx(3,rd(l/13)),p=quiebro(a,b,se,o.am==null?5.5:o.am,n),R=o.R||ELE,op={fx:1,li:-1,sb:o.sb},f=o.punta?0:1,m;tira(L,p,w+1.3,(w+1.3)*f,R,1,op);tira(L,p,w+.3,(w+.3)*f,R,2,op);tira(L,p,w*.5,w*.5*f,R,3,op);L.ln(p,R,4,op);
 for(m=0;m<(o.ra||0);m++){var i=1+fl(hh(m,se,8)*(n-1)),x=p[i*2],y=p[i*2+1],an=at(b[1]-a[1],b[0]-a[0])+(m%2?.9:-.9),q=quiebro([x,y],[x+cos(an)*l*.24,y+sin(an)*l*.24],se+m,3,3);tira(L,q,w*.6,0,R,2,op);L.ln(q,R,3,op)}return p}
/* greña de rayo: mechón que nace gordo del aislador y se afila */
function grena(L,x,y,a,l,w,se,o){return rayo(L,[x,y],[x+cos(a)*l,y+sin(a)*l],w,se,{punta:1,n:4,am:4.4,sb:o&&o.sb})}
/* aislador de porcelana en el lomo */
function aisla(L,V,f,h,b){var a=V(en3(f,0,.96)),c=V(vk(en3(f,0,1),f.u,h)),k=a[3],d=N2(c[0]-a[0],c[1]-a[1]),l=dist(a,c),i;L.tubo([a[0],a[1],1.8*k,c[0],c[1],1.6*k],FIE,2,{});for(i=0;i<3;i++){var u=(i+.7)/3.4,x=mz(a[0],c[0],u),y=mz(a[1],c[1],u),r=(4.6-i*.6)*k;L.poly(mv([-1.5,-r,1.5,-r+1,1.5,r-1,-1.5,r],x,y,at(d[1],d[0])),ROJ,function(X,Y){var v=(X-x)*-d[1]*-1+(Y-y)*d[0];return v<-r*.2?3-b:v<r*.45?2:1},{})}L.ell(c[0],c[1],2.6*k,2.6*k,FIE,function(x,y,A){return luzN(A.nx,A.ny)>0?5:3},{});return c}
/* PATA de ciempiés: cadera en el faldón, rodilla afuera, rueda al final. ph paso (−1..1 atrás-adelante), al alza */
function pataC(L,V,f,s,o){var b=o.b||0,h=en3(f,s*.86,-.86),l=o.l||26,ph=(o.ph||0)*.7-(o.ab||0),al=o.al||0,k=vk(vk(vk(h,f.u,-l*.18+al*5),f.r,s*l*.46),f.t,-ph*l*.24),t=vk(vk(vk(h,f.u,-l*.86+al*9),f.r,s*l*.34),f.t,-ph*l*.6);if(o.piso!=null&&t[1]<o.r*.98)t[1]=o.r*.98;
 var a=V(h),c=V(k),d=V(t);L.tubo([a[0],a[1],4*a[3],c[0],c[1],3.6*c[3]],FIE,luzT(0,4-b,3-b,mx(1,2-b)),{});L.tubo([c[0],c[1],3.4*c[3],d[0],d[1],2.6*d[3]],FIE,luzT(0,4-b,3-b,mx(1,2-b)),{});rueda3(L,V,t,vk([f.r[0]*s,f.r[1]*s,f.r[2]*s],[0,0,1],.35),f.u,o.r,o.r*.7,o.g||0,{b:b,RC:o.RC})}
/* PANTÓGRAFO sobre el lomo: rombo de tubo con patín arriba. al altura 0..1 */
function panto(L,V,f,o){var al=o.al==null?1:o.al,H=44*al+6,K=H*.48,w=mz(27,17,al),i;function P(a,b,h){return V(vk(vk(vk(en3(f,0,1),f.t,-a),f.r,b),f.u,h))}
 function bar(a,b,r,t){L.tubo([a[0],a[1],r,b[0],b[1],r],FIE,luzT(0,t,t-1,t-2),{})}
 [-1,1].forEach(function(z){var b=z*7,q=z<0?4:5;bar(P(-9,b,2),P(-w,b,K),1.7,q);bar(P(9,b,2),P(w,b,K),1.7,q);bar(P(-w,b,K),P(2,b*.5,H),1.4,q);bar(P(w,b,K),P(-2,b*.5,H),1.4,q);[-w,w].forEach(function(a){var c=P(a,b,K);L.ell(c[0],c[1],2.5,2.5,ORO,3,{})})});
 [-10,10].forEach(function(a){var c=P(a,0,1);L.ell(c[0],c[1],4.6,3.4,ROJ,function(x,y,A){return luzN(A.nx,A.ny)>.1?3:2},{})});
 var ti=o.ti||0,A1=P(-25,0,H+1-ti*8),A2=P(-29,0,H-4-ti*8),B1=P(25,0,H+1+ti*8),B2=P(29,0,H-4+ti*8),m=P(0,0,H+2.5);L.tubo([A2[0],A2[1],1.6,A1[0],A1[1],2.2,m[0],m[1],2.4,B1[0],B1[1],2.2,B2[0],B2[1],1.6],CRE,luzT(0,5,4,2),{});return{a:A2,b:B2,m:m}}
function base2(w){return{w:w,H:{p:[64,68,52],yaw:.55,pit:.05,rol:.04,k:[.8,.8,.8]},
 E:[[40,67,9,.1,1,0,25,24],[18,76,-8,.5,.9,0,24,24],[-2,101,-14,.8,.7,0,23.5,23.5],[-32,118,-18,.05,1,0,23,23],[-66,107,-24,-.7,.7,0,22,22],[-85,77,-30,-1,.3,0,20.5,20.5],[-90,44,-34,-1,.1,0,18.5,18.5],[-100,20,-36,-.5,.9,0,16,16],[-122,14,-40,0,1,0,12.4,12.4]],
 B:{I:{s:[26,58,24],T:[-4,14,52],po:[-1,.35,.1],a:[-.3,.15,1],r:12.6,g:.2,n:4,l:[31,34]},D:{s:[80,52,12],T:[106,13,30],po:[1,.5,0],a:[.3,.15,1],r:11.6,g:.5,n:4,l:[30,30]}},
 g:{ab:0,qa:0,mi:[.25,-.2],pa:[.16,.18],pb:[0,0],pu:.82,cj:[-3,-3,.12,.12],bi:[.12,.35],fa:[1.6,1],fl:0,mg:0,or:[0,0],leY:51,leA:.06},
 pan:{al:.66,ti:-.3}}}
var W2={x:126,y:206,pit:.2,D:420},CA2=[[.09,.29],[.35,.55],[.61,.79],[.85,1]],VY2=[.54,-.08],AI2=[.115,.185,.255,.32];
/* CONTROLES → pose. h cabeza como en la fase 1 · E espina completa [x,y,z] por punto (diferencia) · mi,md patas de adelante · pan pantógrafo {al,ti}
   pa patas {am vaivén, ad adelanto, al alzadas} · me greña · g cara */
var D2={},E2B=base2(0).E;
function forma2(P){return P.map(function(p,i){return p?[p[0]-E2B[i][0],p[1]-E2B[i][1],p[2]-E2B[i][2]].concat(p.length>3?[p[3]-E2B[i][3],p[4]-E2B[i][4],p[5]-E2B[i][5]]:[]):[0,0,0]})}
var F2C=forma2([null,[4,94,-8],[-14,121,-14],[-42,134,-18],[-70,118,-22],[-84,85,-28],[-86,48,-32],[-93,21,-34],[-113,14,-38]]),
 F2X=forma2([null,[40,80,4,.4,1,0],[10,96,-6,.5,1,0],[-22,111,-14,.5,1,0],[-50,125,-20,.5,1,0],[-70,137,-24,.6,1,0],[-84,149,-28,.7,1,0],[-93,159,-32,.8,1,0],[-99,167,-36,.8,1,0]]);
function prim2(st,f,n){var w=f/n*TAU,J=base2(w),K=D2[st]||{},c=K.k?claves(f,K.k):{},q={},k;for(k in c)q[k]=c[k];q.S=K.k?claves(f-1.2,K.k):null;if(K.f)K.f(q,f,n,w,J);return{J:J,c:q}}
function pose2(st,f,n){var P=prim2(st,f,n),J=P.J,c=P.c,H=cab1(J,c),A3=ejes(H),i,k,ci=CIC[st],V=mundo(W2),h=c.h||[],hs=c.S?c.S.h||[]:h;
 var e0=vk(vk(H.p,A3.z,-62*H.k[2]),A3.y,3*H.k[1]);J.E[0]=[e0[0],e0[1],e0[2]].concat(J.E[0].slice(3));
 (c.E||[]).forEach(function(d,i){if(!i||!d)return;for(var k=0;k<d.length;k++)J.E[i][k]+=d[k]||0});if(!c.E)for(k=0;k<3;k++){J.E[1][k]+=(hs[k]||0)*.6;J.E[2][k]+=(hs[k]||0)*.22}
 (c.e||[]).forEach(function(d,i){if(!d)return;for(var k=0;k<3;k++)J.E[i][k]+=d[k]||0});
 [["I",c.mi],["D",c.md]].forEach(function(z){var B=J.B[z[0]],q=z[1]||[],s=ejes({yaw:h[3]||0,pit:0,rol:0});B.T=B.T.map(function(v,i){return v+(q[i]||0)});B.g+=q[3]||0;B.s=B.s.map(function(v,i){return v+(h[i]||0)*.8})});
 J.H=H;if(c.g)J.g=suma(J.g,c.g);if(c.pan)J.pan=suma(J.pan,c.pan);
 function an(x,y,z){return function(t){var p=prim2(st,t,n),h=cab1(p.J,p.c),M=marco3(null,V,h,PF2),q=M.Q(x,y,z);return[q[0],q[1]]}}
 if(st!=="ko"||f<6){var g1=blando(an(0,50,-10),f,n,ci,.8,.6),g3=blando(an(-40,-20,10),f,n,ci,.9,.7),kk=V(H.p)[3]*H.k[0];J.g.leA+=cl(-g1[0]*.012,-.3,.3)/kk;J.g.leY+=cl(-g1[1]*.12,-1,6)/kk;J.g.bi=[J.g.bi[0],J.g.bi[1]+cl(-g3[1]*.05,-.8,.9)];J.g.or=[0,J.g.or[1]+cl(g3[0]*.09,-1,1)];J.pan.ti+=cl(g1[0]*.02,-.5,.5)}
 J.c=c;return J}
D2.ata={k:[[0,{}],[2,{h:[-22,10,-24,-.12,-.1,.1],E:F2C,mi:[-6,0,-4],md:[-10,0,0],pan:{al:-.3},pa:{am:-.6},g:{pa:[.2,.2],cj:[-2,-2,.1,.1],qa:.12,pu:-.1,fa:[.4,.4]}},"o"],
 [3.4,{h:[-5,7,4,-.06,-.12,.04],E:F2C.map(function(d,i){return d.map(function(v,j){return mz(v,F2X[i][j]||0,.45)})}),mi:[-10,26,6],md:[-4,20,4],pan:{al:-.4,ti:.5},g:{qa:.75,cj:[2,2,0,0],pu:-.2,fa:[.4,.4]}},"i"],
 [5,{h:[4,-3,12,-.06,.12,-.12],E:F2X,mi:[-22,0,-8,1],md:[0,0,-10,1],pan:{al:-.42,ti:.6},pa:{am:.6,al:1},me:1.4,g:{qa:.02,pa:[-.05,-.05],cj:[-3,-3,.12,.12],pu:-.25,bi:[.2,.4],fa:[.4,.4]}},"i"],
 [6,{h:[3,-1,11,-.06,.1,-.1],E:F2X,mi:[-22,0,-8,1],md:[0,0,-10,1],pan:{al:-.42,ti:.4},pa:{am:.6,al:1},me:1.4,g:{qa:.08,cj:[-3,-3,.12,.12],pu:-.25,bi:[.2,.2],fa:[.4,.4]}}],
 [8.6,{h:[-6,2,-8,0,-.03,.03],E:F2C.map(function(d){return d.map(function(v){return v*.45})}),pan:{al:-.12,ti:-.2},g:{qa:.1}},"io"],[11,{},"io"]],
 f:function(c,f){c.ve=[0,0,0,.7,1,.8,.3,0,0,0,0,0][f]||0;c.im=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0;if(f===6){var t=tiembla(f,2);c.h=c.h.slice();c.h[0]+=t[0];c.h[1]+=t[1]}}};
var F2={tele:forma2([null,[4,92,-10],[-12,117,-16],[-37,128,-20],[-63,114,-24],[-78,83,-30],[-82,49,-34],[-92,21,-36],[-114,14,-40]]),
 dash:forma2([null,[32,66,0],[4,64,-8],[-30,66,-14],[-60,61,-18],[-84,54,-22],[-100,46,-24],[-110,38,-26],[-120,32,-28]]),
 alza:forma2([null,[4,106,-10,-.5,.9,0],[-15,80,-16,-1,.4,0],[-27,50,-20,-1,.3,0],[-47,28,-24,-.6,.8,0],[-72,23,-28,0,1,0],[-92,20,-32,0,1,0],[-107,17,-36,0,1,0],[-123,13,-40,0,1,0]]),
 cansa:forma2([null,[22,46,-6,.3,1,0],[-4,35,-12,.1,1,0],[-34,32,-16,0,1,0],[-62,30,-20,0,1,0],[-85,26,-24,0,1,0],[-101,20,-28,0,1,0],[-112,15,-32,0,1,0],[-123,12,-36,0,1,0]]),
 arma:forma2([null,[10,84,-10],[-10,108,-16],[-40,120,-20],[-70,112,-26],[-91,98,-34],[-104,112,-42,-1,.1,0],[-106,138,-46,-1,-.2,0],[-94,158,-44,-1,-.5,0]]),
 azota:forma2([null,[14,80,-8],[-8,100,-10],[-40,108,-8],[-72,92,-2],[-82,62,12],[-73,34,40,-.3,1,0],[-42,25,58,0,1,0],[-2,21,66,0,1,0]]),
 estira:forma2([null,[24,78,-6],[4,97,-12],[-28,106,-17],[-62,97,-23],[-88,70,-29],[-97,42,-33],[-106,20,-35],[-124,14,-39]])};
var CE={furia:{cj:[-3,-3,.12,.12],pa:[-.06,-.06],pu:-.24},enojo:{cj:[-2,-2,.08,.08],pa:[.04,.04]},dolor:{pa:[.74,.72],pb:[.2,.2],cj:[6,6,-.26,-.26],qa:.42,bi:[.1,.5]},risa:{pa:[-.1,-.1],pb:[.58,.58],cj:[7,7,-.24,-.24],bi:[.2,.4]},cansa:{pa:[.5,.56],pb:[.06,.06],cj:[4,3,-.3,-.26],qa:.3,le:4,bi:[-.2,-.5],mi:[-.2,-.6],fa:[-.9,-1]},susto:{pa:[-.16,-.18],pu:-.3,cj:[8,8,-.26,-.26],qa:.3},frio:{pa:[.84,.82],cj:[3,3,-.3,-.3],qa:.27,le:3,bi:[-.2,-.5],fa:[-1.6,-1],fl:-1}};
D2.idle={f:function(c,f,n,w){var i=fl(f),pa=[0,0,0,0,0,0,0,.4,.82,.36,0,0][i]||0,mx_=[0,0,.1,.4,.5,.4,.1,0,0,-.5,-.6,-.2][i]||0;c.h=[2*sin(w-.4),2.8*sin(w),2.4*sin(w-.5),.03*sin(w-.5),.025*sin(w-.8),.022*sin(w)];c.e=[null,null,[1.6*sin(w-.8),2.2*sin(w-.6),0],[2*sin(w-1),3.4*sin(w-.9),0],[1.4*sin(w-1.2),2.6*sin(w-1.2),0],[0,1.4*sin(w-1.5),0],null,[-2*sin(w-2),1+sin(w-2),0],[-4*sin(w-2.3),2+2*sin(w-2.3),0]];c.pan={al:.03*sin(w-1),ti:.12*sin(w-1.3)};c.g={pa:[pa,pa],mi:[mx_,.1*mx_],qa:.045*(1+sin(w*2)),fl:w/TAU*3,cj:[sin(w)*.8,sin(w)*.8,0,0]};c.md=[0,i===4||i===6?2:0,0]}};
D2.tele={k:[[0,{}],[3,{h:[-20,5,-24,-.1,.03,.1],E:F2.tele,mi:[-8,0,0],md:[-6,0,0],pan:{al:.12},pa:{am:-.5},me:1.5,g:caras(CE.furia,{qa:.08,bi:[.1,.3]})},"o"],[7,{h:[-22,6,-25,-.1,.03,.11],E:F2.tele,mi:[-8,0,0],md:[-6,0,0],pan:{al:.12},pa:{am:-.5},me:1.6,g:caras(CE.furia,{qa:.08,bi:[.1,.3]})}]],
 f:function(c,f){if(f>=3){var i=fl(f)-3,t=tiembla(fl(f),1.6),u=(i%4)/4;c.h=c.h.slice();c.h[0]+=t[0];c.h[1]+=t[1];/* escarba con la pata como toro */c.mi=[[6,10,2],[10,3,4],[-6,0,2],[-20,0,0],[-8,8,0]][i%4===0&&i?4:i%4].concat([f]);c.esc=u;c.g=caras(c.g,{qa:i%2?.16:0,fl:-i});c.bola=.5+.5*((i%4)/3)}}};
D2.atb={k:[[0,{}],[2.4,{h:[-8,3,-8,-.3,-.04,.1],E:F2.arma,md:[-4,0,0],pan:{al:-.2,ti:-.4},pa:{al:.6},g:caras(CE.enojo,{mi:[-.9,.4],qa:.1})},"o"],[3.6,{h:[-2,2,0,-.14,0,.06],E:forma2([null,[12,82,-9],[-9,105,-14],[-40,116,-16],[-74,104,-18],[-100,84,-14],[-112,66,10,-1,.3,0],[-106,50,40,-.7,.8,0],[-84,34,62,-.3,1,0]]),mi:[8,26,-26],pan:{al:-.24,ti:.5},g:caras(CE.enojo,{qa:.3})},"i"],
 [5,{h:[-4,9,-14,.06,.02,-.02],E:F2.azota,mi:[12,40,-40],pan:{al:-.24,ti:.4},pa:{al:.4},g:caras(CE.furia,{qa:.5,mi:[-.5,-1]})},"o"],[6.4,{h:[-3,10,-13,.05,.02,-.01],E:F2.azota.map(function(d,i){return i>6?[d[0]+(i-6)*5,d[1],d[2]]:d}),mi:[12,38,-40],pan:{al:-.24,ti:.3},pa:{al:.4},g:caras(CE.furia,{qa:.44,mi:[-.5,-1]})}],[9,{h:[2,-1,2,0,0,-.02],E:peso(F2.arma,.3),mi:[2,8,-8],pan:{ti:-.2},g:{qa:.05}},"io"],[11,{},"io"]],
 f:function(c,f){c.gordo=[0,0,0,.3,.8,1,1,.6,.25,0,0,0][fl(f)]||0;c.lat=f===3||f===4?f-2:0;c.im2=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0}};
D2.esp=(function(){var P={h:[-18,45,-16,-.08,-.2,.06],E:F2.alza,mi:[10,62,-14,.6],md:[-6,58,-6,.6],pan:{al:.3,ti:-.3},pa:{am:.4},me:1.5,g:caras(CE.furia,{qa:.8,hc:1.2,bi:[.3,.7],pu:.1})};return{k:[[0,{}],[2,{h:[-6,-1,-8,.02,.16,-.04],E:peso(F2C,.8),mi:[-4,0,0],pan:{al:-.3},g:caras(CE.enojo,{qa:.05,pa:[.4,.4],hc:-.5})},"o"],[3.9,P,"x"],[8.2,P],[9.6,{h:[4,0,6,0,.1,-.06],E:peso(F2X,.18),mi:[0,2,2],pan:{al:-.2},g:{qa:0,pa:[.3,.3]}},"i"],[11,{},"io"]],
 f:function(c,f){if(f>=4&&f<=8){var u=(f-4)/5,q=u*TAU;c.son=u;c.h=c.h.slice();c.h[0]+=2*sin(q);c.h[1]+=2*cos(q);c.h[5]+=.03*sin(q);c.mi=[10+3*sin(q),62+7*sin(q*2),-14,q];c.md=[-6,58-7*sin(q*2),-6,-q];c.g=caras(c.g,{qa:.07*sin(q*2),fl:u*3});c.pan={al:.3+.06*sin(q),ti:-.3}}if(f===10)c.im2=1;if(f===11)c.im2=3}}})();
D2.run={f:function(c,f,n,w){function pie(p){var u=md(p,1),t;if(u<.55){t=u/.55;return[mz(17,-17,t),0]}t=(u-.55)/.45;return[mz(-17,17,t),sin(t*PI)*18]}var p=f/n,a=pie(p),b=pie(p+.5),s2=.5+.5*sin(w);c.h=[5*sin(w-.3)-6,3+4*sin(w*2+.4),5*sin(w-.3),0,.05+.06*sin(w*2-.4),.03*sin(w)];c.e=F2C.map(function(d,i){return[d[0]*(.95*s2-.15)+F2.estira[i][0]*(1-s2)*.9,d[1]*(.95*s2-.15)+F2.estira[i][1]*(1-s2)*.9+(i>1&&i<7?2*cos(w*2-i*.7):0),0]});c.mi=[a[0]-2,a[1],0,-w*1];c.md=[b[0]*.7-9,b[1],0,-w*1];c.pf=w*2;c.pa={am:1.5};c.pan={al:-.1+.05*cos(w*2),ti:.35+.2*sin(w*2-1)};c.g=caras(CE.enojo,{qa:.1+.1*sin(w*2),mi:[.4,.1],fl:w/TAU*3});c.pol=1}};
D2.dash={f:function(c,f,n,w){var z=fl(f)%2?1:-1;c.h=[7+z*.8,1+z,11,-.02,.055+.015*z,-.05];c.E=F2.dash.map(function(d,i){var q=d.slice();q[1]+=(i>1?3.4:0)*sin(w*1-i*.95);return q});c.mi=[-34,30,-20,-w*3];c.md=[-6,4,-6,-w*3];c.pf=w*3;c.pa={am:1.9};c.pan={al:-.5,ti:.9};c.me=1.35;c.g=caras(CE.furia,{qa:.12+.05*z,bi:[.3,.6],fl:-w/TAU*6,mi:[.3,-.2]});c.vel=f/n;c.ras=fl(f)%3}};
D2.hit={k:[[-1,{}],[0,{h:[-16,9,-22,-.24,-.18,.24],E:peso(F2C,1.15),mi:[-6,16,-8,.6],md:[-4,12,-6,.6],pan:{al:-.2,ti:.9},pa:{am:1.4,al:.5},me:.3,g:CE.dolor}],[1,{h:[-20,6,-26,-.3,-.12,.3],E:peso(F2C,1.3),mi:[-8,10,-8,1],md:[-4,6,-6,1],pan:{al:-.3,ti:-.7},pa:{am:1.4,al:.3},me:.2,g:CE.dolor}],[3.9,{},"o"]],f:function(c,f){c.hu={lado:f<2?.12:0};c.gol=f===0?1:0}};
D2.tired={f:function(c,f,n,w){c.h=[2,0+1.8*sin(w),4,-.04,.2+.03*sin(w-.5),-.12];c.E=F2.cansa.map(function(d,i){var q=d.slice();if(i>1&&i<6)q[1]+=2.2*sin(w-.4*i);return q});c.mi=[-16,0,6,.4];c.md=[2,0,2,.8];c.pan={al:-.42+.02*sin(w),ti:.7+.05*sin(w)};c.pa={am:.25,al:.25};c.pf=w;c.me=0;c.sinArco=1;c.pl=.62;c.hu={dor:1};c.lu=2;c.g=caras(CE.cansa,{qa:.06*sin(w-.3),le:1.6*sin(w-.8),bi:[0,.08*sin(w)],fl:f%5<2?-1:0});c.humo=f/n;c.cor2=f%5===1||f%5===2}};
D2.burla=(function(){var A={h:[-6,4,-6,-.12,-.1,.1],E:peso(F2.tele,.5),pan:{al:.34,ti:-.4},g:caras(CE.risa,{pb:[-.4,-.4],pa:[.2,.2],qa:.1,mi:[-.4,.3]})},B={h:[6,-2,8,0,.18,-.08],E:peso(F2X,.12),pan:{al:-.24,ti:.7},g:caras(CE.risa,{qa:.1})};return{k:[[0,{}],[2,A,"o"],[3.2,A],[4.6,B,"i"],[6,{h:[-4,5,-4,-.04,-.08,.08],E:peso(F2.tele,.6),pan:{al:.2,ti:-.2},g:caras(CE.risa,{qa:.5})},"o"],[10,{h:[-4,5,-4,-.04,-.08,.08],E:peso(F2.tele,.6),pan:{al:.1,ti:-.1},g:caras(CE.risa,{qa:.5})}],[11,{},"io"]],
 f:function(c,f){var i=fl(f);c.hu={fiesta:1};c.pp=f*1.6;if(i>5&&i<11){var z=i%2;c.h=c.h.slice();c.h[1]+=z?4:-3;c.h[4]+=z?-.06:.05;c.g=caras(c.g,{qa:z?.1:-.34});c.pan={al:z?.06:-.14,ti:z?.2:-.2};c.e=[null,null,[0,z?5:-3,0],[0,z?8:-4,0],[0,z?6:-3,0]];c.md=[0,z?9:0,0]}}}})();
D2.entra={k:[[0,{}],[4,{h:[-26,-4,-30,-.1,.2,.05],E:peso(F2.cansa,.9),mi:[-4,0,0],md:[-6,0,0],pan:{al:-.6},me:0,pl:0,g:caras(CE.dolor,{qa:-.42})}],[5.4,{h:[-20,8,-26,-.1,-.05,.08],E:peso(F2C,1.1),pan:{al:-.6},me:0,pl:.2,g:caras(CE.furia,{qa:0})},"x"],[7,{h:[-14,10,-20,-.06,-.12,.06],E:peso(F2C,.7),pan:{al:-.55},me:0,pl:1,g:caras(CE.furia,{qa:0})},"x"],[8,{h:[-8,1,-6,0,.12,-.05],E:peso(F2C,.4),pan:{al:-.5},me:0,g:caras(CE.dolor,{qa:-.3,pb:[0,0]})},"i"],[9,{h:[-10,6,-10,-.04,-.04,.04],E:peso(F2.tele,.6),pan:{al:.16},me:1,g:caras(CE.furia,{qa:.1})},"x"],[10,{h:[-6,12,2,-.02,-.2,.04],E:peso(F2.tele,.7),mi:[0,14,0],pan:{al:.1},me:1.8,g:caras(CE.furia,{qa:.85,bi:[.3,.7]})},"o"],[11.4,{h:[-5,11,2,-.02,-.18,.04],E:peso(F2.tele,.6),pan:{al:.08},me:1.6,g:caras(CE.furia,{qa:.75,bi:[.3,.6]})}],[13,{},"io"]],
 f:function(c,f){c.sinQ=f<7;if(f===7)c.viene=1;c.gol2=f===8?1:0;c.sinArco=f<9;c.des=[.35,.6,1,1.12,.8,.4,0,0,0,0,0,0,0,0][f]||0;c.truena=f<5?f+1:f===9||f===10?9:0;if(f>3&&f<8)c.vuela=[[52,150,20,.4],[72,151,10,1.6],[84,150,0,2.8],[90,132,-20,4]][f-4]}};
D2.ko={k:[[-1,{}],[0,{h:[-16,9,-22,-.24,-.18,.24],E:peso(F2C,1.15),mi:[-6,16,-8],pan:{al:-.2,ti:.9},pa:{al:.5},me:.4,g:CE.dolor}],[2,{h:[4,6,-4,.06,-.1,-.12],E:peso(F2.tele,.7),mi:[-6,8,0],pan:{al:.1,ti:-.6},pa:{am:1.4,al:.4},me:.9,g:CE.susto},"o"],[3.3,{h:[-10,6,-12,-.1,-.06,.12],E:peso(F2C,.8),pan:{al:-.1,ti:.6},pa:{am:1.2},me:.5,g:CE.susto}],[5,{h:[4,-3,6,-.02,.2,-.14],E:F2.cansa,mi:[-16,0,6],md:[2,0,2],pan:{al:-.5,ti:.8},pa:{al:.3},pl:.6,me:0,g:caras(CE.dolor,{qa:-.2})},"io"],[6,{h:[3,2,4,-.02,.1,-.08],E:peso(F2.cansa,.86),mi:[-16,4,6],md:[2,4,2],pan:{al:-.42,ti:.6},pa:{al:.5},pl:.62,me:0,g:caras(CE.susto,{fa:[-1.6,-1],fl:-1})},"o"],[7,{h:[4,-2,6,-.02,.2,-.13],E:F2.cansa,mi:[-16,0,6],md:[2,0,2],pan:{al:-.5,ti:.8},pa:{al:.3},pl:.6,me:0,g:caras(CE.cansa,{fa:[-1.6,-1],fl:-1})},"i"],[9,{h:[4,-2,6,-.02,.2,-.13],E:F2.cansa,mi:[-16,0,6],md:[2,0,2],pan:{al:-.5,ti:.8},pa:{al:.3},pl:.6,me:0,g:caras(CE.cansa,{fa:[-1.6,-1],fl:-1,mi:[-.6,0]})}],[10.4,{h:[4,-3,6,-.02,.22,-.14],E:F2.cansa,mi:[-16,0,6],md:[2,0,2],pan:{al:-.5,ti:.8},pa:{al:.3},pl:.6,me:0,g:CE.frio},"io"]],
 f:function(c,f){c.quieto=f>4;c.sinArco=f>2;c.gol=f===0?1:0;c.truena=f===1||f===2?9:0;c.lu=[3,3,2,3,1,1,1,2,2,2,1,1][f];c.pol2=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0;c.hu={lado:f===0?.12:0,vacio:f>6?1:0};c.bajan=f>6?f-6:0;c.pf=0}};
/* pasajero de sombra que se baja caminando. h alto, ph paso, ti sombrero o mochila, sal saluda */
function persona(L,x,y,h,ph,ti,sal){var k=h/22,g=++L.n,a=sin(ph)*3.6*k,o={g:g},T=function(b){return function(X,Y,A){return A.nx>.45||A.ny<-.6?b+1:b}};x=rd(x);L.tubo([x,y-9*k,2.2*k,x-a,y-1,1.9*k],HUL,2,o);L.tubo([x,y-9*k,2.2*k,x+a,y-1,1.9*k],HUL,3,o);var p=[x-4*k,y-16.4*k,x+3.8*k,y-16.4*k,x+3.4*k,y-7.6*k,x-3.4*k,y-7.6*k];L.poly(p,HUL,3,o);L.ln([x+3*k,y-16*k,x+2.8*k,y-8*k],HUL,4,{en:g});L.ell(x+.6*k,y-19.4*k,3.7*k,3.8*k,HUL,3,o);L.ln([x+3.4*k,y-21.6*k,x+4*k,y-19*k],HUL,4,{en:g});
 if(ti===1){L.poly([x-6*k,y-21*k,x+7*k,y-21*k,x+4*k,y-22.8*k,x+3*k,y-26*k,x-2.4*k,y-26*k,x-3*k,y-22.8*k],CRE,2,o);L.ln([x-6*k,y-21*k,x+7*k,y-21*k],CRE,3,{en:g})}else if(ti===2){L.poly([x-8*k,y-16.6*k,x-3*k,y-17*k,x-3*k,y-8.6*k,x-8*k,y-9.4*k],ROJ,2,o);L.ln([x-7*k,y-15.6*k,x-4*k,y-15.8*k],ROJ,3,{en:g})}else if(ti===3)L.poly([x-3.4*k,y-21*k,x-3*k,y-26*k,x,y-22.6*k,x+1.6*k,y-22.6*k,x+4.4*k,y-26*k,x+4.4*k,y-20*k],HUL,3,o);
 if(sal)L.tubo([x+2*k,y-15*k,1.6*k,x+7*k,y-20*k,1.5*k,x+(6+sal)*k,y-26*k,1.7*k],HUL,3,o);else L.tubo([x,y-15*k,1.6*k,x+a*.9,y-9*k,1.4*k],HUL,2,o);L.rec(rd(x+1*k),rd(y-20*k),1,2,AMA,5,{en:g});L.rec(rd(x+3*k),rd(y-20*k),1,2,AMA,5,{en:g});return g}
/* destello de transformación: bola de luz con picos */
function destello(L,x,y,rx,ry,n,se,R){golpe(L,x,y,rx,ry,n,se,R,[[1,2],[.86,3],[.62,4],[.44,4]])}
function fase2(st,f,n){var L=new Lz(264,232),J=pose2(st,f,n),V=mundo(W2),g=J.g,o={w:J.w},k,w=J.w,se=fl(f)*7+3,c=J.c,pp=c.pa||{},am=pp.am==null?1:pp.am;for(k in J.H)o[k]=J.H[k];for(k in g)o[k]=g[k];if(c.sinQ||c.viene)o.sinQ=1;
 /* se transforma: al de antes le cae el rayo */
 if(st==='entra'&&f<4){calca(L,fase1(f<1?'tele':'hit',f<1?4:mn(1,f-1),f<1?8:4),0,0);[[60,0,96,60],[196,0,150,66],[120,0,140,40]].slice(0,f+1).forEach(function(q,i){rayo(L,[q[0],q[1]],[q[2],q[3]],2.4+f*.5,se+i*4,{ra:2,am:10})});if(f>1)destello(L,134,122,128*c.des,112*c.des,13,f,ELE);return L}
 var E=espina(plano8(J.E.map(function(p,i){if(!c.gordo||i<6)return p;p=p.slice();p[6]*=1+c.gordo*(i-5)*.15;p[7]*=1+c.gordo*(i-5)*.15;return p}))),lej=[],cer=[],i,pl=c.pl==null?1:c.pl,hu=c.hu;
 ["I","D"].forEach(function(k){var B=J.B[k];B.S=B.s;B.C=codo(B.S,B.T,B.l[0],B.l[1],B.po)});
 if(c.ve){var qv=V(J.H.p);estela(L,[[-20,30,70],[-10,70,60],[0,120,90],[-20,166,60],[10,206,70]].map(function(e,i){var a=at(qv[1]-e[1],qv[0]-e[0]);return[e[0],e[1],e[0]+cos(a)*(70+e[2])*c.ve,e[1]+sin(a)*(70+e[2])*c.ve,i%2?2.6:4.4,i%3===0?4:3]}),ELE,{sb:0})}
 /* patas: las del lado de allá van antes que el cuerpo, las de acá después */
 if(pl>.12)CA2.forEach(function(ca,i){(i===3?[.3,.8]:[.2,.8]).forEach(function(a,j){if(!i&&!j)return;var s0=mz(ca[0],ca[1],a),pz=(c.pf==null?w:c.pf)-s0*9,ph=sin(pz)*am,al=mx(0,cos(pz))*(pp.am==null?1:ab(am))+(pp.al||0);[1,-1].forEach(function(s){var fr=E(s0),z=V.n(fr.r)[2]*s;if(z<0&&j)return;(z>0?cer:lej).push([s0,function(){pataC(L,V,fr,s,{b:z>0?0:1,l:mz(30,20,s0)*pl,r:mz(9,6.6,s0)*(.4+.6*pl),ph:ph*(z>0?1:-1),al:al,g:-(c.pf==null?w:c.pf),piso:1,ab:i<2?(a-.5)*(i?1.5:1):0})}])})})});
 if(c.vel!=null)estela(L,[0,1,2,3,4,5].map(function(i){var u=md(c.vel+hh(i,3,1),1),y=40+i*32+hh(i,5,2)*10,x=mz(170,-60,u);return[x-70,y,x+60,y+2,i%2?2.4:4,i%3?3:4]}),i%2?ELE:VAP,{sb:0});
 lej.forEach(function(q){q[1]()});brazo(L,V,J.B.D,0,{b:1});brazo(L,V,J.B.D,1,{b:1});
 cuerpo(L,V,E,CA2,{b:[0,0,0,0],v:{sinR:1,vy:VY2,lu:c.lu||3,gente:pasaje(c.pp==null?w:c.pp,VY2,hu),win:[[.05,.47,1],[.53,.95,1]]},vi:[null,null,null,{win:[[.1,.62,1]]}]});
 cer.reverse().forEach(function(q){q[1]()});
 /* lomo: aisladores y melena de rayos */
 var pa=panto(L,V,E(.45),J.pan),ais=AI2.map(function(s){return aisla(L,V,E(s),7,0)}),me=c.me==null?1:c.me;
 if(me>.05)ais.forEach(function(c,i){grena(L,c[0],c[1]-2,-2.5+i*.1,16*me,1.5,se+i*3);grena(L,c[0],c[1]-2,-1.95+i*.12,(28-i*2)*me,2.4,se+i*5)});
 brazo(L,V,J.B.I,0);
 var M=cabina2(L,V,o);
 brazo(L,V,J.B.I,1);
 if(M.cor&&!c.sinArco){var c2=M.cor[M.cor.length-1];rayo(L,[pa.b[0],pa.b[1]],[c2[0],c2[1]-4],1.6,se,{ra:2,am:8})}
 if(c.lat){var tj=[[[60,40],[10,60],[8,110]],[[10,70],[6,140],[40,200],[96,224]]][c.lat-1],ppt=[];tj.forEach(function(e,i){ppt.push(e[0],e[1],[2,9,13,7][i])});L.tubo(ppt,VAP,function(x,y,A){return ab(A.w)<.35?4:3},{fx:1,li:-1})}
 /* el último vagón pasa por delante */if(c.gordo>.6){[.3,.8].forEach(function(a){var fr=E(mz(.85,1,a));pataC(L,V,fr,V.n(fr.r)[2]>0?1:-1,{l:22,r:8.4,ph:.4,al:0,g:f,piso:1,ab:0})});fuelle(L,V,E,.79,.85,{n:2});vagon(L,V,E,{s0:.85,s1:1,sinR:1,cola:true,vy:VY2,gente:pasaje(w,VY2),win:[[.1,.62,1]]})}
 if(c.im2){var qz=st==='esp'?[170,226]:(function(){var q=V(E(1).c);return[q[0],q[1]+12]})(),ui=[.14,.36,.62,.86][c.im2-1];if(c.im2<3)golpe(L,qz[0]+8,qz[1]-2,48-c.im2*6,24-c.im2*4,9,f,AMA);if(c.im2<4)cascajo(L,[[-24,-26,4,1],[26,-22,4,2],[38,-8,3,.4],[6,-36,3,2]].map(function(b){return[qz[0]+b[0]*(.7+ui),qz[1]+b[1]*(.7+ui)+ui*ui*22,b[2],b[3]+ui]}));polvo(L,qz[0],228,50,ui,8,5,POL)}
 if(c.bola){var pt=[pa.m[0],pa.m[1]-3],rb=9*c.bola+3;golpe(L,pt[0],pt[1],rb*1.9,rb*1.9,8,f,ELE,[[1,2],[.7,3],[.45,4]]);[0,1,2].forEach(function(i){var a=f*1.7+i*2.1;rayo(L,[pt[0]+cos(a)*rb*2.6,pt[1]+sin(a)*rb*2.2],pt,1,se+i,{n:3,am:4})})}
 if(c.esc!=null){var wI=J.B.I.w;if(wI)chispas(L,wI.x+4,wI.y+wI.r-2,-.5,.9,38,c.esc*.8+.1,6,fl(f)%4,FUE)}
 if(c.vel!=null){[[J.B.I.w,2],[J.B.D.w,5]].forEach(function(e){if(e[0])chispas(L,e[0].x,e[0].y+e[0].r-2,PI+.3,.6,44,c.ras/3+.12,6,e[1]+c.ras,FUE)});var zq=M.QJ(-20,-80,20);chispas(L,zq[0],mn(226,zq[1]),PI+.35,.8,60,c.ras/3+.1,9,11+c.ras,FUE)}
 if(c.pol)[["I",0],["D",.5]].forEach(function(e,i){var u=md(f/n+e[1]-.02,1);if(u<.36)polvo(L,J.B[e[0]].w.x-4,227,14,u/.36,4,i+2,POL)});
 if(c.gol){var gq=M.S(20,6,20);golpe(L,gq[0],gq[1],36,32,8,3,AMA)}
 if(c.viene){/* la quijada llega volando */var Mq={},km;for(km in M)Mq[km]=M[km];var of={qa:.1},M3=marco3(L,V,{p:vk(vk(vk(J.H.p,M.ej.y,-10),M.ej.z,20),M.ej.x,-8),yaw:J.H.yaw,pit:-.3,rol:-.42,k:J.H.k},PF2);M3.G={};quita(L,M3,of);var zz3=M3.Q(0,-50,30);estela(L,[[zz3[0]-70,228,zz3[0]-24,zz3[1]+20,4,4],[zz3[0]-20,232,zz3[0]-4,zz3[1]+28,3,3],[zz3[0]+40,230,zz3[0]+20,zz3[1]+20,3,3]],VAP,{sb:1})}
 if(c.gol2){var gz=M.QJ(0,-46,44);golpe(L,gz[0]-44,gz[1],26,24,7,5,AMA);golpe(L,gz[0]+36,gz[1]-8,22,20,7,8,AMA)}
 if(c.des&&st==='entra')destello(L,120,130,124*c.des,108*c.des,13,f,ELE);
 if(c.truena===9){rayo(L,[pa.a[0]-10,0],[pa.a[0],pa.a[1]],2.6,se+2,{ra:2,am:9});rayo(L,[pa.b[0]+40,0],[pa.b[0],pa.b[1]],2.2,se+6,{ra:2,am:9})}
 if(c.vuela)gorraSola(L,V,{k:[.86,.86,.86]},c.vuela);
 if(c.son!=null){(M.cor||[]).forEach(function(z,i){[0,.5].forEach(function(e){var u=md(c.son+e+i*.25,1);chorro(L,z[0],z[1],z[2]-.2,25,8,u,i*3+(e?7:1),VAP,{n:6})})});var bq=M.S(0,-34,10);silbo(L,bq[0],bq[1],.7,30,90,c.son,CRE,3,.8);[0,1,2].forEach(function(i){var u=md(c.son+i/3,1);if(u<.1)return;vagoncito(L,mz(bq[0]+6,mz(196,250,i/2),u),mz(bq[1]+20,214,u*u)-sin(u*PI)*10,mz(.9,0,u),mz(.6,1.05,u),c.son*TAU)})}
 if(c.humo!=null){(M.cor||[]).forEach(function(z,i){var u=md(c.humo+i*.5,1);chorro(L,z[0],z[1]-1,-1.5+.2*sin(c.humo*TAU+i),32,7,u,i+4,HUM,{n:6})});if(c.cor2)grena(L,ais[1][0],ais[1][1]-2,-1.6,14,1.4,se)}
 if(c.pol2){var uk=[.16,.4,.66,.9][c.pol2-1];if(c.pol2===1)golpe(L,150,218,96,22,11,2,AMA);polvo(L,140,228,108,uk,14,6,POL)}
 if(c.bajan){/* todos bajan */[[0,0,1],[1.1,1,0],[2.1,2,2],[3,3,3]].forEach(function(e,i){var u=c.bajan-e[0];if(u<=0)return;var x=150-u*28*(i%2?.92:.84)-i*3;if(x<10)return;persona(L,x,227-(i%2)*4,[26,23,27,22][i],u*2.4+i,e[2],c.bajan===5&&i===3?2:0)})}
 if(c.im){var z=M.QJ(0,-84,30),u=[.12,.34,.6,.86][c.im-1];if(c.im<3){golpe(L,z[0],z[1]-2,54-c.im*8,30-c.im*5,9,f,AMA);cascajo(L,[[-44,-16,5,1],[-30,-34,4,2],[34,-30,5,.4],[46,-12,4,2.2],[14,-40,3,.8]].map(function(b){return[z[0]+b[0]*(.7+u),z[1]+b[1]*(.7+u)+u*u*20,b[2],b[3]+u]}))}polvo(L,z[0]-6,228,62,u,10,3,POL)}
 neon(L,[[236,96,250,124],[226,176,246,222],[246,196,264,214]],NEO,2);
 return L}
/* ═════════ 08 · FASE 3 · SIN FRENOS ═════════ la cabina se abrió en cuatro pétalos de lámina: ojos en los de arriba, puertas con dientes en los de abajo, la caldera en medio */
/* llama: tres lenguas que se afilan; corazón amarillo, orilla roja. v la avienta de lado */
function llama(L,x,y,r,h,ph,se,v,o){o=o||{};var op={fx:1,li:-1,sb:o.sb};[[1.0,1.3,1,2],[.78,.4,.82,3],[.48,-.3,.6,4],[.24,-.7,.36,5]].forEach(function(q){if(o.top&&q[3]>o.top)return;[[-.62,.62,0],[.6,.72,2.1],[0,1,4]].forEach(function(l,i){var H=h*l[1]*q[2]*(1+.13*sin(ph*2+l[2]+se)),s=sin(ph+l[2]+se)*r*.5+(v||0),X=x+l[0]*r*.8,R=r*q[0]*(i===2?1:.66);if(q[3]>4&&i<2)return;L.tubo([X*.4+x*.6,y,mx(.6,R*.8+q[1]*.4),X,y-H*.28,mx(.6,R+q[1]*.3),X+s*.6+l[0]*r*.3,y-H*.64,mx(.5,R*.6),X+s*1.6,y-H,.4],FUE,q[3],op)})})}
/* PÉTALO de lámina: a lugar en el aro, th cuánto abre desde el frente, cu cuánto se dobla la punta, l largo, w ancho. S(u,v,h) punto en medidas de la flor */
function petalo(L,M,p){var ca=cos(p.a),sa=sin(p.a),r0=p.r0||27,N=9,C=[[r0,p.z0||0,p.th]],i,r=r0,z=p.z0||0;for(i=1;i<=N;i++){var th=p.th+p.cu*Math.pow((i-.5)/N,1.3),d=p.l/N;r+=sin(th)*d;z+=cos(th)*d;C.push([r,z,p.th+p.cu*Math.pow(i/N,1.3)])}
 var W=p.W||[.62,.9,1.02,1.04,.98,.86,.66];function an(u){var x=cl(u,0,1)*(W.length-1),k=mn(W.length-2,fl(x));return mz(W[k],W[k+1],x-k)*p.w}
 function S(u,v,h){var x=cl(u,0,1)*N,k=mn(N-1,fl(x)),t=x-k,R=mz(C[k][0],C[k+1][0],t),Z1=mz(C[k][1],C[k+1][1],t),th=mz(C[k][2],C[k+1][2],t),w=an(u)*v,c=(p.cup==null?.22:p.cup)*v*v*an(u)+(h||0),R2=R-cos(th)*c,Z2=Z1+sin(th)*c;return[ca*R2-sa*w,sa*R2+ca*w,Z2]}
 function Sd(u){/* u>1 sigue derecho */}
 function nz(u){var x=cl(u,0,1)*N,k=mn(N-1,fl(x)),th=mz(C[k][2],C[k+1][2],x-k);return[-cos(th)*ca,-cos(th)*sa,sin(th)]}
 function Q(u,v,h){var q=S(u,v,h);return M.Q(q[0],q[1],q[2])}
 function P(a,h){var o=[];for(var i=0;i<a.length;i+=2){var q=Q(a[i],a[i+1],h);o.push(q[0],q[1])}return o}
 function den(u){var q=S(u,0),n=nz(u);return M.V.mira(M.w(q[0],q[1],q[2]),M.v(n[0],n[1],n[2]))>0}
 return{S:S,Q:Q,P:P,n:nz,den:den,an:an,p:p,C:C}}
/* orilla rasgada en (u,v): dientes de lámina siempre en el mismo lugar */
function rasga(se,k){var o=[],i,n=9;for(i=0;i<=n;i++)o.push(mz(0,1,i/n),-(k+(hh(i,se,1)-.5)*.13*(i?1:0)));[[1.0,-.62],[1.09,-.4],[1.0,-.22],[1.07,.02],[.99,.2],[1.1,.44],[1.0,.66]].forEach(function(q,i){o.push(q[0]*(1-hh(i,se,6)*.05),q[1])});for(i=n;i>=0;i--)o.push(mz(0,1,i/n),k+(hh(i,se,2)-.5)*.13*(i?1:0));return o}
function hoja(L,T,se,o){o=o||{};var g=++L.n,b=o.b||0,i,den=T.den(.55),R=o.R||VER;
 /* puntas que pasan de 1: se estiran a mano */
 function P(a,h){var r=[];for(var i=0;i<a.length;i+=2){var u=a[i],q=T.Q(mn(1,u),a[i+1],h);if(u>1){var q0=T.Q(.86,a[i+1],h);q=[q[0]+(q[0]-q0[0])*(u-1)/.14,q[1]+(q[1]-q0[1])*(u-1)/.14]}r.push(q[0],q[1])}return r}
 var B=rasga(se,1);if(!den){/* por fuera: pintura con su franja crema */L.poly(P(B,-1),R,3-b,{g:g});L.poly(P([.0,-1.2,1.2,-1.2,1.2,-.5,0,-.5]),R,4-b,{en:g});L.poly(P([.34,-1.3,.52,-1.3,.52,1.3,.34,1.3]),CRE,4-b,{en:g});L.ln(P([.53,-1.2,.53,1.2]),ORO,2,{en:g});L.poly(P([0,-1.2,.1,-1.2,.13,0,.1,1.2,0,1.2]),FUE,2,{en:g});if(o.i<2){var e=o.i?1:-1;L.poly(P([.56,-.7,.9,-.55,.98,0,.9,.55,.56,.7,.6,0]),HUL,0,{en:g});L.tubo(tr3(P([.62,-.5*e,.76,-.05*e,.9,.36*e]),2.2),AMA,3,{en:g});L.ln(P([.62,-.5*e,.76,-.05*e,.9,.36*e]),AMA,5,{en:g})}else{var q=T.Q(.72,0,-1);L.ell(q[0],q[1],7,7,FIE,function(x,y,A){return luzN(A.nx,A.ny)>0?4:2},{en:g});L.ell(q[0],q[1],4.6,4.6,FUE,4,{en:g})}L.ln(P(B.slice(2,B.length-2),-1),R,5-b,{en:g});return{g:g,P:P,den:0}}
 /* canto grueso de pintura que se ve alrededor y, adentro, costillas */
 L.poly(P(B,0),R,4-b,{g:g});var I=[];for(i=0;i<B.length;i+=2)I.push(B[i]>.99?.93+(B[i]-1)*.5:B[i],B[i+1]*(B[i]>.99?.92:.84));L.poly(P(I,-2),R,1,{en:g});
 L.poly(P([0,-.8,.9,-.8,.9,-.1,0,-.1],-2),R,2-b,{en:g});var Ip=enP(P(I,-2)),op={en:g};
 [-.36,.36].forEach(function(v){L.ln(P([.05,v*1.1,.3,v*1.1,.6,v,.92,v*.9],-2),R,0,op);L.ln(P([.05,v*1.1-.05,.3,v*1.1-.05,.6,v-.05,.92,v*.9-.05],-2),R,3-b,op)});[.42,.74].forEach(function(u){L.ln(P([u,-.8,u+.02,-.4,u+.03,0,u+.02,.4,u,.8],-2),R,0,op);L.ln(P([u-.028,-.8,u-.008,-.4,u+.002,0,u-.008,.4,u-.028,.8],-2),R,3-b,op);[-.36,.36].forEach(function(v){var q=T.Q(u,v,-2);L.pt(q[0],q[1],R,4,op)})});
 /* resplandor de la caldera en la base: lenguas, no franjas */
 [[.25,1,.09],[.15,2,.07]].forEach(function(e,k){var r=[0,-1.1],i;for(i=0;i<=10;i++){var v=mz(-1,1,i/10);r.push(e[0]*(1-.35*v*v)+(i%2?e[2]:-e[2]*.4)*(1+.5*sin(se+i*2+(o.w||0)*2+k)),v)}r.push(0,1.1);L.poly(P(r,-2),FUE,e[1],{en:g})});
 L.ln(P(B.slice(2,B.length-2),0),R,5-b,{en:g});return{g:g,P:P,den:1}}
/* ojo del pétalo: el parabrisas partido, almendra que apunta al centro. s=-1 izquierdo, 1 derecho (de qué lado queda la ceja) */
function ojo3(L,T,h,s,o,j){var P=function(a,k){for(var i=1,b=a.slice();i<b.length;i+=2)b[i]*=s;return h.P(b,k==null?1:k)},mi=o.mi||[0,0],pa=(o.pa||[.1,.1])[j],pu=o.pu||1;
 L.poly(P([.2,.12,.34,.62,.62,.8,.92,.62,.95,.1,.84,-.44,.56,-.56,.32,-.3]),HUL,0,{en:h.g});
 var g=L.poly(P([.25,.12,.38,.52,.62,.68,.86,.52,.89,.1,.8,-.34,.56,-.44,.34,-.22],1),AMA,4,{li:-1});L.poly(P([.2,.8,1,.8,1,.44,.62,.5,.36,.3]),AMA,2,{en:g});L.poly(P([.2,.3,.36,.34,.62,.52,.92,.44,.92,.3,.62,.38,.36,.2]),AMA,3,{en:g});L.poly(P([.3,-.1,.5,.02,.7,.0,.84,-.2,.7,-.5,.4,-.5]),AMA,5,{en:g});
 var u=.56+mi[0]*.1,v=.02+mi[1]*.14,cx=u;function el(a,b){var r=[];for(var i=0;i<14;i++){var t=i/14*TAU;r.push(u+cos(t)*a,v+sin(t)*b)}return P(r)}L.poly(el(.135*pu,.27*pu),AMA,2,{en:g});L.poly(el(.115*pu,.23*pu),ROJ,2,{en:g});L.poly(el(.095*pu,.17*pu),ROJ,3,{en:g});L.poly(el(.055*pu,.13*pu),HUL,0,{en:g});var q=P([u+.03,v+.1]);L.rec(fl(q[0]),fl(q[1]),2,2,AMA,5,{en:g});
 if(pa>.02){var e=.7-pa*1.25;L.poly(P([.1,.9,1,.9,1,e+.05,.1,e-.1]),VER,2,{en:g});L.ln(P([.1,e-.1,1,e+.05]),HUL,0,{en:g,g:2})}
 /* cuarteadura y ceja */
 L.ln(P([.86,.1,.74,.2,.7,.05,.62,.24]),AMA,2,{en:g});
 var dy=((o.cj||[0,0])[j]||0)*.02,c=L.poly(P([.2,.3+dy,.26,.56+dy,.56,.9+dy,.94,.84+dy,1.0,.6+dy,.62,.66+dy,.34,.36+dy,.24,.16+dy],4),CRE,s<0?3:4,{});L.poly(P([.2,.3+dy,.26,.56+dy,.56,.9+dy,.94,.84+dy,.96,.72+dy,.6,.79+dy,.3,.46+dy],4),CRE,s<0?4:5,{en:c});echa(L,c,1,2,1,[h.g]);return g}
/* pétalo de abajo: media puerta con dientes en su canto y su faro */
function quijada3(L,T,h,s,o,j){var P=function(a,k){for(var i=1,b=a.slice();i<b.length;i+=2)b[i]*=s;return h.P(b,k==null?1:k)},i;
 var d=L.poly(P([.16,.05,.16,.8,.74,.86,.76,.05],2),FIE,s<0?3:2,{});L.poly(P([.26,.2,.26,.66,.56,.7,.56,.2],2),HUL,1,{en:d});L.poly(P([.26,.2,.26,.3,.56,.32,.56,.2],2),FUE,2,{en:d});L.ln(P([.17,.8,.74,.85],2),FIE,5,{en:d});L.ln(P([.62,.1,.62,.8],2),FIE,1,{en:d});
 for(i=0;i<5;i++){var u=.13+i*.15;L.poly(P([u-.06,.78,u+.07,.8,u+.01,1.2-(i%2)*.08],5),FIE,i%2?4:5,{})}
 var q=P([.5,-.42],4),r=(j?6:9.6)*M_esc(T),lz=(o.fa||[1,1])[j];L.ell(q[0],q[1],r,r,FIE,function(x,y,A){var v=luzN(A.nx,A.ny);return v>.35?5:v>-.3?3:2},{});L.ell(q[0],q[1],r*.74,r*.74,FIE,0,{li:-1});L.ell(q[0],q[1],r*.66,r*.66,lz>.1?FUE:HUL,lz>.1?4:2,{li:-1});if(lz>.1)L.ell(q[0]-r*.12,q[1]-r*.12,r*.36,r*.36,FUE,5,{li:-1})}
function M_esc(T){return T.M?T.M.esc:1.1}
/* engrane plano en el plano de la flor */
function engrane(L,M,x,y,z,r,n,ro,R,t,o){o=o||{};var p=[],i;for(i=0;i<n;i++){var a=ro+i/n*TAU,d=TAU/n;[[-.30,.82],[-.18,1.08],[.18,1.08],[.30,.82]].forEach(function(e){p.push(x+cos(a+d*e[0])*r*e[1],y+sin(a+d*e[0])*r*e[1],z)})}var g=L.poly(M.PQ(p),R,t,o.op||{});if(o.hub!==0){var h=[];for(i=0;i<14;i++)h.push(x+cos(i/14*TAU)*r*.36,y+sin(i/14*TAU)*r*.36,z);L.poly(M.PQ(h),o.RH||R,o.th==null?0:o.th,{en:g})}return g}
/* CALDERA: aro remachado, lumbre por capas, engranes a contraluz y corona de dientes que gira hacia adentro. bo abre la boca, fu fuerza */
function caldera(L,M,o){var i,R0=29,ro=o.ro||0,w=o.w||0,g;function C(r,z,n,f){var p=[];n=n||26;for(var i=0;i<n;i++){var a=i/n*TAU,q=f?f(a,i):1;p.push(cos(a)*r*q,sin(a)*r*q,z)}return M.PQ(p)}
 for(i=0;i<=4;i++)L.poly(C(R0+1,-8+i*2.4),FIE,i<4?2:3,{g:g||(g=++L.n)});L.poly(C(R0+1,2),FIE,function(x,y){var c=M.Q(0,0,2);return luzN((x-c[0])/32,(y-c[1])/32)>.1?4:3},{g:g});L.ln(C(R0,2).concat(C(R0,2).slice(0,2)),FIE,5,{en:g});
 for(i=0;i<12;i++){var a=i/12*TAU+.1,q=M.Q(cos(a)*(R0-1.6),sin(a)*(R0-1.6),2.5);L.pt(q[0],q[1],FIE,1,{en:g});L.pt(q[0]-1,q[1]-1,FIE,5,{en:g})}
 var b=L.poly(C(R0-4,2),FUE,0,{});M.G.bo=b;
 [[25,1,.05],[22.5,2,.07],[19,3,.1],[14.5,4,.13],[9,5,.16]].forEach(function(e,k){L.poly(C(e[0]*(o.fu==null?1:.8+.2*o.fu),1,30,function(a){return 1+e[2]*sin(a*5+w*2+k)*.6+e[2]*sin(a*8-w*3+k*2)*.5}),FUE,e[1],{en:b})});
 /* engranes a contraluz */
 (function(){var X=-.5,Y=.5,r=15.4,n=9,p=[],i,g2;for(i=0;i<n;i++){var a=ro*7/3+i/n*TAU,d=TAU/n;[[-.31,.8],[-.2,1.1],[.2,1.1],[.31,.8]].forEach(function(e){p.push(X+cos(a+d*e[0])*r*e[1],Y+sin(a+d*e[0])*r*e[1],3)})}var ho=[];for(i=0;i<16;i++)ho.push([X+cos(i/16*TAU)*r*.66,Y+sin(i/16*TAU)*r*.66]);var hp=[];ho.forEach(function(q){hp.push(q[0],q[1],3)});var H2=enP(M.PQ(hp));
  L.poly(M.PQ(p),HUL,1,{en:b,cl:function(x,y){return!H2(x,y)}});for(i=0;i<3;i++){var a2=ro*7/3+i/3*PI,q1=M.Q(X+cos(a2)*r*.7,Y+sin(a2)*r*.7,3),q2=M.Q(X-cos(a2)*r*.7,Y-sin(a2)*r*.7,3);L.ln([q1[0],q1[1],q2[0],q2[1]],HUL,1,{en:b})}
  engrane(L,M,X,Y,3,4.4,6,-ro*7/3,HUL,1,{op:{en:b},th:4,RH:FUE})})();
 /* dientes de lamprea */
 for(i=0;i<14;i++){a=ro+i/14*TAU;var l=i%2?9:12.5,d=.17,t=[cos(a-d)*(R0-3.4),sin(a-d)*(R0-3.4),3,cos(a+d)*(R0-3.4),sin(a+d)*(R0-3.4),3,cos(a+.03)*(R0-3.4-l),sin(a+.03)*(R0-3.4-l),6],v=luzN(cos(a),-sin(a));L.poly(M.PQ(t),FIE,v<0?5:4,{})}
 return g}
/* espiral cónica: arriba delgada y empinada, abajo ancha y pegada al piso; el giro va de la flor a la cola */
function espiral(o){var E=[],i,n=11;for(i=0;i<=n;i++){var u=i/n,a=(o.fin==null?PI:o.fin)-(1-u)*(o.vt||1.32)*TAU,R=mz(o.r0||6,o.r1||78,Math.pow(u,1.5)),y=mz(o.y1||15,o.y0||108,Math.pow(1-u,1.25));E.push([(o.x||0)+cos(a)*R+(1-u)*(o.ix||0),y,sin(a)*R*.95+(o.z||0),cos(a)*-.35*(1-u),1,sin(a)*-.35*(1-u),mz(o.w0||20,16.5,u),mz(o.w0||20,16.5,u)])}return E}
function base3(w){return{w:w,F:{p:[16,108,30],yaw:.26,pit:.2,rol:.04,k:[.84,.84,.84]},
 pe:[{a:2.3,th:1.42,cu:.35,l:60,w:29,z0:-4},{a:.84,th:1.36,cu:.45,l:56,w:28,z0:-4},{a:3.42,th:1.3,cu:.5,l:50,w:25,z0:-4},{a:-.22,th:1.34,cu:.2,l:57,w:25,z0:-4}],
 S:{ix:10,y0:98,y1:15,r1:80,vt:1.3,fin:PI*1.02},co:[[-98,27,-24,.5,1,0,14.5,14.5],[-108,50,-32,1,.5,.1,13,13]],
 g:{mi:[0,0],pa:[.12,.12],pu:.8,cj:[0,0],fa:[1,1],fu:1,ro:0}}}
var W3={x:141,y:200,pit:.3,D:430},CA3=[[.10,.26],[.31,.46],[.51,.65],[.70,.83],[.88,1]];
function flor(L,V,J,o){var M=marco3(L,V,J.F,PF1),T;M.G={};var at_=[],ad=[];J.pe.forEach(function(p,i){T=petalo(L,M,p);T.M=M;T.i=i;(p.th+p.cu*.5<.85?ad:at_).push(T)});
 function pinta(T){var i=T.i,s=i%2?1:-1,h=hoja(L,T,11+i*7,{b:0,i:i,w:J.w});M.G['p'+i]=h;if(!h.den)return;if(i<2)ojo3(L,T,h,s,o,i);else quijada3(L,T,h,i===2?-1:1,o,i-2)}
 at_.sort(function(a,b){return b.i-a.i});at_.forEach(pinta);o.w=J.w;caldera(L,M,o);if(J.c&&J.c.adentro)J.c.adentro(L,M);ad.sort(function(a,b){return b.i-a.i});ad.forEach(pinta);return M}
/* daño del incendio sobre un vagón: hollín arriba de las ventanas, pintura ampollada y la rajadura encendida que lo parte a lo largo */
function quemado(w,k,br){br=br==null?1:br;return function(L,C,g,s,t,T){var i,se=k*17+(s>0?3:0);
 [[.16,.1],[.6,.12],[.84,.1]].forEach(function(e,i){var a=e[0]+(hh(i,se,2)-.5)*.08,r=e[1];L.poly(C([[a-r,.5],[a-r*.7,.7],[a-r*.2,.86],[a+r*.1,.74],[a+r*.6,.9],[a+r,.5]]),HUL,2,{en:g})});
 L.poly(C([[0,.6],[.05,.5],[.03,.1],[.07,-.2],[.03,-.62],[0,-.62]]),HUL,1,{en:g});L.poly(C([[1,.6],[.95,.4],[.97,.05],[.92,-.3],[.96,-.62],[1,-.62]]),HUL,1,{en:g});
 /* rajadura */
 var P=[],Q=[],R=[],n=11;for(i=0;i<=n;i++){var a=i/n,y=-.2+(hh(i,se,5)-.5)*.34+(i%2?.09:-.09),d=.1+.08*hh(i,se,6),z=.5+.5*sin(w*2+i*1.3+k);P.push([a,y+d]);Q.unshift([a,y-d]);R.push([a,y+(z-.5)*.03])}L.poly(C(P.concat(Q)),HUL,0,{en:g});
 var P2=P.map(function(p){return[p[0],p[1]-.05]}),Q2=Q.map(function(p){return[p[0],p[1]+.05]});L.poly(C(P2.concat(Q2)),FUE,2,{en:g});L.ln(C(R,0,0),FUE,function(u){return br<.2?1:br<.6?(sin(w*2+u*14+k)>.2?3:2):.5+.5*sin(w*2+u*14+k)>.35?5:4},{en:g});L.ln(C(R.map(function(p){return[p[0],p[1]-.05]}),0,0),FUE,br<.2?1:br<.6?2:3,{en:g})}}
/* vidrio con lumbre adentro */
function brasa(w,br){if(br!=null&&br<.2)return null;return function(L,C,q,i,g,s){var a0=q[0],an=q[1]-q[0],W1=enP(C(caja(q[0]+.006,.46,q[1]-.006,.02))),o={en:g,cl:W1};[[2,.44,.9],[3,.3,.74],[4,.17,.5]].forEach(function(e,k){if(br!=null&&br<.6&&k>1)return;var p=[[a0,-.02]],j;for(j=0;j<=6;j++){var u=j/6;p.push([a0+an*u,.02+e[1]*(.35+.65*ab(sin(u*7+w*2+k+i*2+a0*9)))])}p.push([a0+an,-.02]);L.poly(C(p),FUE,e[0]+(k===2?1:1),o)})}}
/* CONTROLES → pose. F flor [x,y,z,voltea,agacha,ladea,escala] · S espiral (diferencia de sus medidas) · pe cuatro pétalos [lugar,abre,dobla,largo,ancho] · co cola [[x,y,z],…] · g cara */
var D3={};
function prim3(st,f,n){var w=f/n*TAU,J=base3(w),K=D3[st]||{},c=K.k?claves(f,K.k):{},q={},k;for(k in c)q[k]=c[k];q.A=K.k?claves(f-1.2,K.k):null;q.B=K.k?claves(f-2.2,K.k):null;if(K.f)K.f(q,f,n,w,J);return{J:J,c:q}}
function flo3(J,c){var h=c.F||[],F=J.F;return{p:[F.p[0]+(h[0]||0),F.p[1]+(h[1]||0),F.p[2]+(h[2]||0)],yaw:F.yaw+(h[3]||0),pit:F.pit+(h[4]||0),rol:F.rol+(h[5]||0),k:F.k.map(function(v){return v*(1+(h[6]||0))})}}
function pose3(st,f,n){var P=prim3(st,f,n),J=P.J,c=P.c,F=flo3(J,c),A3=ejes(F),i,k;J.F=F;if(c.S)J.S=suma(J.S,c.S);if(c.g)J.g=suma(J.g,c.g);
 var A_=c.A&&c.A.pe||c.pe;(c.pe||[]).forEach(function(d,i){if(!d)return;var q=J.pe[i],e=A_&&A_[i]||d;q.a+=d[0]||0;q.th+=d[1]||0;q.cu+=(e[2]||0)+((d[1]||0)-(e[1]||0))*-1.1;q.l+=d[3]||0;q.w+=d[4]||0});
 J.E=espiral(J.S);var h0=c.F||[],h1=c.A?c.A.F||[]:h0,h2=c.B?c.B.F||[]:h0;var e0=vk(F.p,A3.z,-20*F.k[2]);J.E[0]=[e0[0],e0[1],e0[2]].concat(J.E[0].slice(3));for(k=0;k<3;k++){J.E[1][k]+=(h1[k]||0)*.72;J.E[2][k]+=(h1[k]||0)*.45;J.E[3][k]+=(h2[k]||0)*.22;J.E[4][k]+=(h2[k]||0)*.08}
 J.co=J.co.map(function(p,i){var d=c.co&&c.co[i];return d?p.map(function(v,j){return v+(d[j]||0)}):p});J.c=c;return J}
function pes(a,b,c2,d){return[[0,a,b,c2,d],[0,a,b,c2,d],[0,a,b,c2,d],[0,a,b,c2,d]]}
D3.ata={k:[[0,{}],[2.2,{F:[-16,8,-26,-.2,-.22,.08],pe:pes(-.95,-.5,0,0),S:{y0:4,r1:-6},co:[[4,4,0],[8,8,0]],g:{pa:[.3,.3],fu:-.4,cj:[-2,-2]}},"o"],
 [3.4,{F:[6,-4,10,.05,-.04,0],pe:pes(-.4,-.2,2,0),S:{y0:2},co:[[0,2,0],[0,0,0]],g:{fu:.3,cj:[2,2]}},"i"],
 [5,{F:[-8,-6,22,.34,.2,-.1],pe:pes(.32,.3,4,1),S:{y0:-8,r1:4,ix:6},co:[[-2,-4,0],[-8,-14,0]],g:{fu:.9,pa:[-.1,-.1],pu:-.2,cj:[4,4],mi:[.3,-.2]}},"o"],
 [6.4,{F:[-10,-5,18,.31,.17,-.08],pe:pes(.27,.2,3,1),S:{y0:-7,r1:4,ix:5},co:[[-2,-4,0],[-6,-10,0]],g:{fu:.9,pa:[-.1,-.1],pu:-.2,cj:[3,3],mi:[.3,-.2]}}],
 [8.8,{F:[-5,3,-6,-.04,-.04,.02],pe:pes(-.16,-.1,0,0),S:{y0:2},g:{pa:[.12,.12]}},"io"],[11,{},"io"]],
 f:function(c,f){c.ju=[0,0,0,0,.55,1,1,.5,0,0,0,0][f]||0;c.g=c.g||{};c.g.ro=(c.g.ro||0)+[0,-.1,-.2,.2,.7,1.2,1.7,2,2.2,2.35,2.42,2.45][f];if(f===6){var t=tiembla(f,2);c.F=c.F.slice();c.F[0]+=t[0];c.F[1]+=t[1]}}};
var F3={bud:function(k){return pes(-1.46*k,-.78*k,-4*k,1*k)}};
function brisa(w,a,b){var r=[],i;for(i=0;i<4;i++)r.push([b*sin(w-i*1.1-.7),a*sin(w-i*1.1),a*1.2*sin(w-i*1.1-1),0,0]);return r}
function masp(A,B){return A.map(function(d,i){return d.map(function(v,j){return v+(B[i]&&B[i][j]||0)})})}
D3.idle={f:function(c,f,n,w){var i=fl(f),pa=[0,0,0,0,0,.4,.86,.4,0,0,0,0][i]||0,mx_=[0,.3,.6,.7,.6,.2,0,-.3,-.6,-.6,-.4,-.1][i]||0;c.F=[2.6*sin(w-.4),3.2*sin(w),2.4*sin(w-.6),.06*sin(w-.5),.035*sin(w-.9),.05*sin(w-.2)];c.pe=brisa(w,.075,.03);c.S={y0:1.6*sin(w-.8),r1:1.6*sin(w-1.4),fin:.03*sin(w-1.6)};c.co=[[2*sin(w-1.8),1.4*sin(w-1.8),0],[5*sin(w-2.2),3*cos(w-2.2),2*sin(w-2)]];c.g={pa:[pa,pa],mi:[mx_,.2*mx_],ro:w/7,fu:.22*sin(w*2),cj:[sin(w),sin(w)]}}};
D3.tele={k:[[0,{}],[3,{F:[-18,3,-26,-.16,-.08,.1],pe:F3.bud(1),S:{y0:2,r1:-7},co:[[4,6,0],[10,10,4]],g:{fu:.5}},"o"],[7,{F:[-19,4,-27,-.16,-.08,.1],pe:F3.bud(1.02),S:{y0:2,r1:-7},co:[[4,6,0],[10,10,4]],g:{fu:.6}}]],
 f:function(c,f){c.g=c.g||{};c.g.ro=-.12*f;if(f>=3){var i=fl(f)-3,t=tiembla(fl(f),1.8);c.F=c.F.slice();c.F[0]+=t[0];c.F[1]+=t[1];c.pe=masp(c.pe,[[0,i%2?.1:0],[0,i%2?0:.12],[0,i%2?0:.1],[0,i%2?.12:0]]);c.fuga=md(i,4)/4;c.cf=1.15+.15*(i%2);c.lf=1.2}}};
D3.atb={k:[[0,{}],[2.4,{F:[8,2,-6,.2,-.06,-.1],pe:pes(-.2,-.1,0,0),S:{fin:.34,vt:.054,r1:2},co:[[2,14,-22],[-2,34,-30]],g:{mi:[-1,.2],cj:[-2,-2]}},"o"],[3.6,{F:[0,2,-6,.04,-.04,0],pe:pes(.1,.1,0,0),S:{fin:-1.25,vt:-.199,y1:13,r1:-10},co:[[66,2,84],[26,-6,80]],g:{mi:[-.6,-.6],fu:.4}},"i"],
 [5,{F:[-12,6,-16,-.02,.04,.1],pe:pes(.24,.25,2,0),S:{fin:-2.85,vt:-.454,r1:-6,y1:6},co:[[164,-1,72],[138,-18,96]],g:{mi:[.6,-.9],fu:.6,cj:[4,4],pa:[-.1,-.1]}},"o"],[6.4,{F:[-11,6,-15,-.02,.04,.09],pe:pes(.22,.2,2,0),S:{fin:-2.95,vt:-.47,r1:-6,y1:6},co:[[166,-2,66],[144,-19,92]],g:{mi:[.6,-.9],fu:.6,cj:[4,4],pa:[-.1,-.1]}}],
 [9,{F:[3,-1,2,.02,0,-.02],pe:pes(-.08,0,0,0),S:{fin:-.5,vt:-.08,y1:10,r1:-7},co:[[28,3,32],[12,0,30]],g:{}},"io"],[11,{},"io"]],
 f:function(c,f){c.g=c.g||{};c.g.ro=.1*f;c.lat=f===3||f===4?f-2:0;c.im=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0;c.cf=[1,.8,.7,1.2,1.4,1.3,1.1,.9,.8,.9,1,1][fl(f)];c.gordo=[0,0,0,.2,.35,.45,.45,.3,.15,0,0,0][fl(f)]||0}};
D3.esp=(function(){var P={F:[-12,-13,-14,-.22,-.62,.02],pe:pes(.26,.2,2,0),S:{y0:-10,r1:5},co:[[0,-2,0],[-4,-4,0]],g:{fu:1.1,mi:[0,.8],cj:[3,3],pa:[-.08,-.08],pu:.1}};return{k:[[0,{}],[2.2,{F:[-6,-16,-10,-.06,.28,.02],pe:F3.bud(.66),S:{y0:-14,r1:7},co:[[0,-4,0],[-2,-8,0]],g:{fu:-.4,pa:[.3,.3]}},"o"],[3.9,P,"x"],[8.2,P],[9.8,{F:[2,-6,4,0,.1,0],pe:F3.bud(.36),S:{y0:-4},g:{fu:-.3,pa:[.3,.3]}},"io"],[11,{},"io"]],
 f:function(c,f){c.g=c.g||{};if(f>=4&&f<=8){var u=(f-4)/5,q=u*TAU;c.son=u;c.F=c.F.slice();c.F[0]+=2*sin(q);c.F[1]+=1.6*cos(q);c.pe=masp(c.pe,brisa(q*2,.09,.02));c.g=caras(c.g,{ro:-u*TAU/7*2,fu:.2*sin(q*2)});c.co=[[2*sin(q),-2,0],[5*sin(q-.6)-3,-3+3*cos(q-.6),0]]}else c.g=caras(c.g,{ro:f<4?-.1*f:0});c.suelta=f===3?.35:f===9?.5:0;c.lf=f>3&&f<9?1.25:.8}}})();
D3.run={f:function(c,f,n,w){c.F=[5+4*sin(w-.3),-3+3.4*cos(w*2),8+3*sin(w),.08+.07*sin(w),.1+.04*sin(w*2),-.08+.06*sin(w)];c.pe=masp(pes(.16,.2,0,0),brisa(w*2,.1,.02));c.S={fin:.16*sin(w-1.2),r1:4*sin(w-.8),y0:-3+2*cos(w*2-.6)};c.co=[[-4+5*sin(w-2),2*sin(w-2),4*cos(w-2)],[-8+8*sin(w-2.5),-4+5*cos(w-2.5),6*cos(w-2.4)]];c.ond=w;c.gi=-w*2;c.bl=-.03;c.vi=-6;c.g={ro:w/7*2,fu:.3+.2*sin(w*2),cj:[2,2],mi:[.4,-.1],pa:[-.04,-.04]};c.pol=f/n}};
D3.dash={f:function(c,f,n,w){var z=fl(f)%2?1:-1;c.F=[8+z,-22+z*1.2,30,.2,.12+.02*z,-.12];c.pe=masp(pes(.46,.62,5,0),brisa(w*2,.07,.03));c.S={y0:-22,r1:6,ix:-6,fin:.1*sin(w)};c.co=[[-6,4+2*sin(w),-4],[-4+3*sin(w-1),-10+5*sin(w-.7),-8]];c.ond=w;c.gi=-w*4;c.vi=-13;c.cf=1.35;c.lf=1.25;c.g={ro:w/7*4,fu:.8,cj:[4,4],mi:[.5,-.4],pa:[-.1,-.1],pu:-.12};c.vel=f/n}};
D3.hit={k:[[-1,{}],[0,{F:[-18,3,-26,-.34,-.26,.24],pe:[[.1,-.5,.3,0,0],[-.05,.3,.4,0,0],[-.15,-.3,.4,0,0],[.12,.36,.5,0,0]],S:{y0:4,r1:3},co:[[0,-6,0],[-6,-14,0]],g:{fu:-.5,pa:[.7,.7],cj:[6,6],ro:.3}}],[1,{F:[-22,1,-30,-.4,-.2,.3],pe:[[.12,-.3,.4,0,0],[-.05,.1,.5,0,0],[-.16,-.1,.5,0,0],[.12,.1,.6,0,0]],S:{y0:3,r1:3},co:[[0,-3,0],[-8,-6,0]],g:{fu:-.6,pa:[.78,.78],cj:[6,6],ro:.2}}],[3.9,{},"o"]],f:function(c,f){c.gol=f===0?1:0;c.cf=f<2?.6:.9;c.vi=f<2?6:0}};
D3.tired={f:function(c,f,n,w){c.F=[12+1.6*sin(w-.6),-41+2.4*sin(w),20,.02,.44+.05*sin(w-.5),-.2+.02*sin(w)];c.pe=masp([[.12,-.2,1.0,-2,0],[-.02,-.3,1.0,-4,0],[-.06,-.2,.7,0,0],[.06,-.3,.8,-4,0]],brisa(w,.05,.03));c.S={y0:-6+1.6*sin(w-.8),r1:4};c.e=[null,[-26,50+1.6*sin(w-.7),-18],[-24,30+1.4*sin(w-.9),-12],[-12,12,-4],[-4,4,0]];c.co=[[0,-10,0],[-6,-32,6]];c.g={pa:[.42+.04*sin(w),.46+.04*sin(w)],fu:-.72+.05*sin(w*2),ro:.04*sin(w),fa:[-.4,-1],cj:[-1,-1],mi:[-.2,-.6]};c.cf=.42;c.lf=.45;c.br=.4;c.humo=f/n}};
D3.burla=(function(){var A={F:[-4,2,-4,-.1,.04,.12],pe:[[0,-1.5,-.7,0,0],[0,-1.46,-.7,0,0],[.1,.1,.2,0,0],[-.1,.1,.2,0,0]],g:{pa:[.6,.6],fu:-.3}},B={F:[6,-3,12,.06,.02,-.1],pe:[[0,.22,.3,5,1],[0,.22,.3,5,1],[.16,.2,.2,0,0],[-.16,.2,.2,0,0]],g:{pa:[-.12,-.12],pu:.4,cj:[7,7],fu:.8}};return{k:[[0,{}],[1.8,A,"o"],[4,A],[5,B,"x"],[6,B],[10,{F:[0,-3,2,0,-.08,0],pe:pes(.02,.05,0,0),g:{cj:[6,6],fu:.4}}],[11,{},"io"]],
 f:function(c,f){var i=fl(f);c.g=c.g||{};c.g.ro=.15*f;if(i===3){c.pe=masp(c.pe,[[0,.3],[0,.02],[0,0],[0,0]])}if(i>6&&i<11){var z=i%2;c.F=c.F.slice();c.F[1]+=z?3:-4;c.F[5]+=z?.12:-.12;c.pe=masp(c.pe,[[0,z?-.34:.16],[0,z?.16:-.34],[z?.2:-.1,z?-.3:.2],[z?.1:-.2,z?.2:-.3]]);c.g=caras(c.g,{pa:z?[.5,.02]:[.02,.5]})}c.susto=i===5?1:0}}})();
D3.entra={k:[[0,{}],[4,{F:[-4,-64,-10,0,-.5,0],pe:F3.bud(1),S:{y0:-66,r1:-18},co:[[10,-10,0],[14,-30,0]],g:{fu:.8}}],[6,{F:[-10,8,-22,-.1,-.24,.06],pe:F3.bud(1),S:{y0:8,r1:-10},co:[[4,8,0],[8,14,0]],g:{fu:.6}},"x"],[7.4,{F:[-14,-4,-24,-.12,.06,.08],pe:F3.bud(1),S:{y0:-3,r1:-3},co:[[2,2,0],[6,4,0]],g:{fu:.9}}],[8,{F:[-6,0,-6,-.06,-.1,.02],pe:[[0,.2,.3,4,1],[0,-1.46,-.78,-4,1],[0,-1.46,-.78,-4,1],[0,-1.46,-.78,-4,1]],g:{fu:1,pa:[-.1,-.1]}},"x"],[9,{F:[0,2,4,0,-.1,-.02],pe:[[0,.24,.3,5,1],[0,.26,.3,5,1],[0,-1.4,-.7,-4,1],[0,.2,.3,4,1]],g:{fu:1.1,pa:[-.1,-.1],cj:[4,4]}}],[10,{F:[2,-4,14,.06,-.04,-.04],pe:pes(.34,.34,6,2),S:{y0:3,r1:4},co:[[-3,2,0],[-5,8,0]],g:{fu:1.3,pa:[-.12,-.12],pu:-.2,cj:[5,5]}},"o"],[11.4,{F:[1,-3,11,.05,-.03,-.03],pe:pes(.26,.24,4,1),S:{y0:2,r1:3},g:{fu:1.1,pa:[-.1,-.1],pu:-.16,cj:[4,4]}}],[13,{},"io"]],
 f:function(c,f){c.g=c.g||{};c.g.ro=.2*(f-13);c.des=[0,.3,.7,1.12,.9,0,0,0,0,0,0,0,0,0][f]||0;c.pilar=f===4?1:f===5?.86:f===6?.5:0;c.ju=f===10||f===11?.62:0;c.revienta=f===8||f===9||f===10?f-7:0;c.lf=f<7?.4:1;c.cf=f<6?.4:1;if(f===7){var t=tiembla(f,2);c.F=c.F.slice();c.F[0]+=t[0]}}};
D3.ko={k:[[-1,{}],[0,{F:[-18,3,-26,-.34,-.26,.24],pe:[[.1,-.5,.3,0,0],[-.05,.3,.4,0,0],[-.15,-.3,.4,0,0],[.12,.36,.5,0,0]],S:{y0:4,r1:3},co:[[0,-6,0],[-6,-14,0]],g:{fu:-.4,pa:[.7,.7],cj:[6,6]}}],[2,{F:[10,-1,-6,.3,-.24,-.24],pe:[[0,.2,.4,0,0],[0,-.4,.4,0,0],[0,.3,.4,0,0],[0,-.3,.5,0,0]],S:{y0:6},g:{fu:.3,pa:[-.1,-.1],pu:-.3,cj:[6,6]}},"o"],[3.4,{F:[-14,0,-10,-.3,-.1,.26],pe:[[0,-.4,.4,0,0],[0,.1,.5,0,0],[0,-.3,.4,0,0],[0,.2,.5,0,0]],g:{fu:-.4,pa:[-.05,.3],pu:-.3,cj:[5,5]}}],[5,{F:[12,-46,38,.0,.26,-.26],pe:pes(.1,.5,-4,0),S:{y0:-46,r1:1,y1:2},co:[[0,-10,0],[-6,-32,6]],g:{fu:-.55,pa:[.6,.6],cj:[2,2]}},"io"],[6,{F:[11,-42,38,.0,.12,-.2],pe:pes(-.1,.5,-4,0),S:{y0:-42,r1:1,y1:2},co:[[0,-8,0],[-6,-26,6]],g:{fu:-.6,pa:[.1,.1],pu:-.3,cj:[5,5]}},"o"],[7,{F:[12,-44,38,.0,.24,-.24],pe:pes(.06,.55,-4,0),S:{y0:-46,r1:1,y1:2},co:[[0,-10,0],[-6,-33,6]],g:{fu:-.8,pa:[.3,.34],cj:[1,1]}},"i"],[9,{F:[12,-44,38,.0,.24,-.24],pe:pes(.04,.6,-4,0),S:{y0:-46,r1:1,y1:2},co:[[0,-10,0],[-6,-33,6]],g:{fu:-.96,pa:[.5,.56],cj:[0,0]}}],[10.4,{F:[12,-45,38,.0,.26,-.25],pe:pes(.04,.64,-4,0),S:{y0:-46,r1:1,y1:2},co:[[0,-10,0],[-6,-33,6]],g:{fu:-.99,pa:[.86,.86],fa:[-1,-1]}},"io"]],
 f:function(c,f){c.g=c.g||{};c.g.ro=.3*mn(5,f)-(f>5?0:0);c.gol=f===0?1:0;c.cf=[.6,.9,.6,.4,.3,.24,.16,0,0,0,0,0][fl(f)]||0;c.lf=[1,1.2,.7,.5,.4,.3,.2,0,0,0,0,0][fl(f)]||0;c.br=f<3?1:f<7?.4:0;c.apaga=f>6;c.pol2=[0,0,0,0,0,1,2,3,4,0,0,0][f]||0;c.humo=f>4?md(f/5,1):null;c.brota=f===9?.35:f===10?.75:f===11?1:0}};
/* margarita que le brota de la cola apagada; t de 0 a 1 */
function margarita(L,x,y,t){var h=26*t,k=mx(.2,t),i,X=x+4*t,Y=y-h;L.ln([x,y,x+1,y-h*.5,X,Y],VER,4,{sp:1,g:2,gx:1});if(t>.5){L.poly([x+1,y-h*.42,x+8*k,y-h*.62,x+10*k,y-h*.5,x+5*k,y-h*.34],VER,4,{});L.poly([x,y-h*.3,x-7*k,y-h*.48,x-9*k,y-h*.36,x-4*k,y-h*.22],VER,3,{})}var g=++L.n;for(i=0;i<7;i++){var a=i/7*TAU-.3,r=(t<.7?3:6.4)*k,b=t<.7?1.8:3;L.ell(X+cos(a)*r,Y+sin(a)*r,b,b*.94,CRE,i>1&&i<5?4:5,{g:g})}L.ell(X,Y,t<.7?2:3.2,t<.7?2:3,AMA,3,{});L.pt(X-1,Y-1,AMA,5,{on:1})}
function fase3(st,f,n){var L=new Lz(264,232),J=pose3(st,f,n),V=mundo(W3),w=J.w,mas=[],c=J.c,vi=c.vi||0,lf=c.lf==null?1:c.lf,cf=c.cf==null?1:c.cf,i,q;
 /* se transforma: al de hora pico se le revienta la caldera */
 if(st==='entra'&&f<4){calca(L,fase2('hit',[0,1,0,1][f],4),tiembla(f,2)[0],0);[[96,150],[60,120],[150,110],[190,150]].slice(0,f+2).forEach(function(z,i){llama(L,z[0],z[1],6+f*2,26+f*10,f+i,i*3,0,{sb:0})});if(c.des)golpe(L,130,130,126*c.des,112*c.des,13,f,FUE,[[1,2],[.88,3],[.7,4],[.5,5]]);return L}
 if(c.e)c.e.forEach(function(d,i){if(d)for(var k=0;k<3;k++)J.E[i][k]+=d[k]});
 if(c.ond!=null)J.E.forEach(function(p,i){if(i>3){p[1]+=2.6*mx(0,sin(c.ond*2-i*1.15));p[0]+=2.2*sin(c.ond-i*.9)}});
 var P=J.E.concat(J.co).map(function(p,i){if(!c.gordo||i<11)return p;p=p.slice();p[6]*=1+c.gordo;p[7]*=1+c.gordo;return p}),E=espina(plano8(P));
 if(c.vel!=null)estela(L,[0,1,2,3,4,5,6].map(function(i){var u=md(c.vel+hh(i,3,1),1),y=30+i*29+hh(i,5,2)*10,x=mz(180,-60,u);return[x-70,y,x+60,y+2,i%2?2.4:4,i%3?3:4]}),FUE,{sb:0});
 if(c.lat){var tj=[[[24,110],[8,150],[30,190]],[[10,150],[36,200],[110,226],[176,222]]][c.lat-1],pq=[];tj.forEach(function(e,i){pq.push(e[0],e[1],[3,11,14,8][i])});[[1,2],[.72,3],[.42,5]].forEach(function(z){L.tubo(pq.map(function(v,i){return i%3===2?v*z[0]:v}),FUE,z[1],{fx:1,li:-1})})}
 if(c.pilar){[[104,1],[140,1.25],[178,1]].forEach(function(z,i){llama(L,z[0],228,26*c.pilar*z[1],186*c.pilar*z[1]*(i===1?1:.74),f*1.6+i,i*3,0,{sb:0})})}
 if(lf>.08)CA3.forEach(function(ca,i){[[.16,1],[.62,.8],[.84,1.1]].forEach(function(e,j){if((i+j)%2)return;var a=mz(ca[0],ca[1],e[0]),f2=E(a);[1,-1].forEach(function(s){if(V.mira(en3(f2,s,0),[f2.r[0]*s,f2.r[1]*s,f2.r[2]*s])<=0)return;var q=V(en3(f2,s*1.02,.42));mas.push([q[2]+22,function(){llama(L,q[0],q[1]+1,4.4*e[1]*(.5+.5*lf),17*e[1]*lf,w+i*2+j,i*3+j,2*sin(w+j)+vi*.6)}])})})});
 cuerpo(L,V,E,CA3,{v:{bl:c.bl||0,RV:FUE,lu:c.apaga?1:2,RT:HUL,gira:c.gi||0,gente:brasa(w,c.br),win:[[.07,.29,1],[.33,.45,'p'],[.5,.7,1],[.74,.93,1]]},vi:CA3.map(function(ca,i){return{deta:quemado(w,i,c.br)}}),nf:[5,3,3,3,3],mas:mas});
 /* la cola quedó abierta: antorcha */
 var t=E(1),qt=V(t.c);if(cf>.1)llama(L,qt[0]+2,qt[1]+5,10*(.45+.55*cf),40*cf,w,5,-7+vi*1.3);
 if(c.brota)margarita(L,qt[0]+1,qt[1]+2,c.brota);
 if(c.fuga!=null)c.adentro=function(L,M){/* la lumbre se escapa entre los pétalos cerrados */[0,1,2,3].forEach(function(i){var a=[1.57,3.05,-.9,.2][i],z=M.Q(cos(a)*25,sin(a)*25,18),u=md(c.fuga+i*.25,1);llama(L,z[0],z[1]+4,5+3*u,20+20*u,f+i,i,(i-1.5)*3,{sb:0})})};
 var M=flor(L,V,J,J.g),z,z2,a;
 if(c.fuga!=null){z=M.Q(0,0,56);golpe(L,z[0],z[1],12+8*c.fuga,12+8*c.fuga,7,f,FUE,[[1,3],[.62,5]])}
 if(c.ju){z=M.Q(2,-2,8);z2=M.Q(2,-2,60);a=mx(st==='entra'?.5:.72,at(z2[1]-z[1]+6,z2[0]-z[0]+14));llamarada(L,z[0],z[1],a,mn(116,(258-z[0])/mx(.12,cos(a)))*c.ju,24*(.5+.5*c.ju),f*1.3,f,1,{sb:0})}
 if(c.suelta){z=M.Q(0,0,8);llamarada(L,z[0],z[1],-1.5,90*c.suelta,16,f,2,1,{sb:0})}
 /* géiser: columna de lumbre, chispas que llueven y vagoncitos encendidos */
 if(c.son!=null){z=M.Q(0,2,8);llamarada(L,z[0],z[1],-1.42+.08*sin(c.son*TAU),mn(118,z[1]+22),27,c.son*TAU*2,3,1,{sb:0});[0,1,2,3].forEach(function(i){var u=md(c.son+i/4,1),d=i%2?1:-1,x=z[0]+d*(8+u*(74+i*7)),y=z[1]-54*sin(mn(1,u*1.25)*PI*.62)*1.2+u*u*u*120;if(u<.08||y>222)return;vagoncito(L,x,y,d*(u*2.4-.8),.72,c.son*TAU,1)});for(i=0;i<9;i++){var u=md(c.son+hh(i,2,2),1),x=z[0]+(hh(i,4,1)-.5)*180*(.3+u*.7),y=8+u*150*(.5+hh(i,7,1)*.6);L.ln([x,y,x-(x-z[0])*.03,y-5],FUE,u<.4?5:u<.75?4:3,{fx:1,sb:1,g:i%3?1:2})}}
 if(c.revienta){z=M.Q([0,-30,30,0][c.revienta],[0,30,-10,0][c.revienta],10);chispas(L,z[0],z[1],-PI/2,TAU,96,.28,18,c.revienta*5,FUE)}
 if(c.im){q=V(t.c);var u=[.14,.36,.62,.86][c.im-1];if(c.im<3)golpe(L,q[0],q[1]+6,50-c.im*6,30-c.im*4,9,f,FUE,[[1,3],[.7,4],[.42,5]]);if(c.im<4){chispas(L,q[0],q[1]+4,-1.3,2.4,70,u,12,f,FUE);[-26,-4,20].forEach(function(d,i){llama(L,q[0]+d,228,8*(1-u*.7),(34-i*5)*(1-u*.8),f+i,i*2,d*.12,{sb:0})})}polvo(L,q[0],228,46,u,8,5,HUM)}
 if(c.gol){q=M.Q(26,20,20);golpe(L,q[0],q[1],38,34,8,3,AMA)}
 if(c.pol!=null)[[70,0],[180,.5]].forEach(function(e,i){var u=md(c.pol+e[1],1);if(u<.4)polvo(L,e[0],229,18,u/.4,4,i+2,POL)});
 if(c.vel!=null){var fc=fl(f)%3/3+.12;chispas(L,108,226,PI+.3,.6,60,fc,8,3+fl(f)%3,FUE);chispas(L,190,224,PI+.3,.6,56,fc,8,9+fl(f)%3,FUE)}
 if(c.susto){z=M.Q(0,0,8);llamarada(L,z[0],z[1],.55,52,18,f,1,1,{sb:0})}
 if(c.pol2){var uk=[.16,.4,.66,.9][c.pol2-1];if(c.pol2===1)golpe(L,190,214,64,26,11,2,AMA);polvo(L,150,229,100,uk,13,6,POL)}
 if(c.humo!=null){z=M.Q(0,0,10);[0,.5].forEach(function(e,i){var u=md(c.humo+e,1);chorro(L,z[0]+4,z[1]-4,-1.35,46,9,u,i+4,HUM,{n:7})});u=md(c.humo+.3,1);if(!c.brota)chorro(L,qt[0],qt[1]-2,-1.5,26,6,u,7,HUM,{n:5})}
 neon(L,[[196,14,232,60],[226,90,244,120],[180,170,214,210]],NEO,2);
 return L}
/* ═════════ REGISTRO ═════════ */
function solos(L){return L}
function fin(L){return L.junta([AMA,IRI],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,dash:16,tired:7,hit:12,burla:10,entra:11,ko:7},NFS={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,dash:8,tired:10,hit:4,burla:12,entra:14,ko:12};
function FA(fn,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFS,cps:CPS,vuelta:{esp:[.334,.75],tele:[.5,1]},u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.tren={fases:[FA(fase1,[152,100],24),FA(fase2,[192,132],24),FA(fase3,[158,88],24)]};
})();
