/* ANTENÓN · jefe de la zona 3 (azoteas). Tres fases: El vecino chismoso (tele con cuello de poliducto), Señal al cien (araña de torre con plato de pavorreal),
   Frecuencia máxima (torre doblada con un rostro partido en muchas pantallas).
   Motor de rampas compartido con saul.js: cada pixel guarda rampa + tono + capa; la luz se decide a mano por planos duros y nada sale de la paleta.
   Todo cuelga de articulaciones y parámetros: base1/2/3(w) es el reposo y D1/D2/D3 las claves de cada estado. Se dibuja viendo a la derecha. */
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
 for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){i=y*w+x;if(en&&en.indexOf(this.l[i])<0)continue;if(no&&no.indexOf(this.l[i])>=0)continue;if(op.sb&&this.r[i])continue;var X=x+.5-ox,Y=y+.5-oy;if(!te(X,Y))continue;if(op.cl&&!op.cl(X,Y))continue;var v=fn?fo(X,Y,A):fo;if(v==null)continue;S[i]=st;I.push(i);Tn.push(v)}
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
 var w=this.w,h=this.h,en=op.en?[].concat(op.en):null,id=op.g2||++this.n,fn=typeof t==="function",N=P.length;for(i=0;i<N;i++)for(var j=0;j<(op.g||1);j++){var X=P[i][0]+(op.gx?j:0),Y=P[i][1]+(op.gx?0:j);if(X<0||Y<0||X>=w||Y>=h)continue;var k=Y*w+X;if(en&&en.indexOf(this.l[k])<0)continue;if(op.on&&!this.r[k])continue;if(op.sb&&this.r[k])continue;var v=fn?t(i/(N-1||1),i,j):t;if(v==null)continue;if(op.rel){if(this.r[k]&&this.l[k]!==-1)this.t[k]=cl(this.t[k]+v,op.mi||0,this.r[k].length-1);continue}this.r[k]=R;this.t[k]=cl(rd(v),0,R.length-1);if(!op.mg&&!en)this.l[k]=id;this.k[k]=op.fx?3:0}return id};
Z.pt=function(x,y,R,t,op){op=op||{};var X=fl(x+this.ox),Y=fl(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return this;var i=Y*this.w+X;if(op.en&&[].concat(op.en).indexOf(this.l[i])<0)return this;if(op.on&&!this.r[i])return this;this.r[i]=R;this.t[i]=cl(t,0,R.length-1);if(op.fx){this.k[i]=3;this.l[i]=++this.n}else if(!op.en&&(!this.l[i]||op.g))this.l[i]=op.g||++this.n;return this};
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
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a amarillo */
var MAD=["#1c0b14","#4a1c1f","#8a3b22","#c4682a","#eda04a","#ffd88c"],   /* madera de la tele */
 PLA=["#0b0a18","#1a1a33","#2f3157","#4e5587","#8088b8"],                 /* plástico y tinaco */
 MET=["#10101f","#2b3152","#55618a","#8d9dbb","#c9d6e0","#fbfdf2"],      /* cromo y aluminio */
 ROJ=["#2a0a1c","#741631","#c22f30","#ef5a3a","#ffa066"],                 /* pintura roja de torre */
 BLA=["#2c2742","#6f698f","#afabc2","#e2dfdc","#fffbe8"],                 /* pintura blanca de torre */
 NAR=["#260c1a","#632022","#a3421f","#d86f24","#ffb65a"],                 /* poliducto naranja */
 CON=["#1b1828","#3f3a54","#6b6780","#9b97a5","#cfcabd"],                 /* block de concreto */
 GUA=["#2b1420","#6d3826","#b8722e","#e8aa45","#ffe08a"],                 /* guante de carnaza */
 CIA=["#04121f","#0a2f45","#0f6179","#1fb0bd","#6af4ea","#f0fff6"],       /* pantalla cian */
 AMB=["#160a10","#3d1c14","#80450f","#dc8c12","#ffd34a","#fffbe0"],       /* pantalla ámbar */
 ROS=["#16040f","#420c28","#94163f","#ee3350","#ff9a94","#fff4ea"],       /* pantalla roja */
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],                 /* neón de la calle */
 CEL=["#0c2a4e","#1560a0","#2fb4f0","#9beaff","#f2ffff"],                 /* neón cian */
 PAV=["#0b1230","#143250","#1b5a70","#3b979c","#a8dfca"],                 /* lámina de pavorreal */
 TEL=["#3a2350","#8a5a9c","#d79ac4","#f7d3de","#fffaf0"];                 /* ropa tendida */
/* ═════════ 03 · PINCELES ═════════ */
function N2(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
function luzN(nx,ny){return-.55*nx-.75*ny}
/* luz de barra redonda delgada: canto claro, cuerpo, canto oscuro. b corre todo */
/* la barra que corre en la dirección de la luz también lleva su canto claro */
function luzW(A){var v=luzN(A.nx,A.ny),w=sq(A.nx*A.nx+A.ny*A.ny);return ab(v)<w*.5?(A.ny>0||A.ny===0&&A.nx>0?-1:1)*w*.6:v}
function luzB(b){b=b||0;return function(x,y,A){var v=luzW(A);return(v>.3?4:v>-.35?3:2)+b}}
/* barra recta de g pixeles, tt=tono de cada hilera (de la luz a la sombra) */
function barra(L,x1,y1,x2,y2,g,R,tt,op){var st=ab(y2-y1)>ab(x2-x1),o={g:g,gx:st?1:0},k,d=(g-1)/2;for(k in op||{})o[k]=op[k];return L.ln(st?[x1-d,y1,x2-d,y2]:[x1,y1-d,x2,y2-d],R,typeof tt==="number"?tt:function(u,i,j){return tt[mn(j,tt.length-1)]},o)}
/* TORRE DE CELOSÍA. p=[x,y,medioAncho,…] eje (curvo si se quiere). Dos caras: la de frente recibe luz y la de canto queda en sombra; largueros gruesos,
   travesaños en zigzag con un solo claro, cartelas en los nudos y huecos limpios. La pintura va en franjas rojas y blancas, como torre de radio.
   o: ca=qué tan largo es cada tramo (en anchos) · pf=ancho de la cara de canto (+ a la derecha del eje, - a la izquierda; el eje se lee de p[0] hacia el final)
   · nb=tramos por franja · c0=franja inicial · b=corre tonos · x=1 cruz en vez de zigzag · r=grueso del larguero · R1,R2 pinturas · tr=dibuja larguero trasero */
function torre(L,p,o){o=o||{};var q=sp(p,3,0,10),n=q.length/3,S=[0],i,j,ca=o.ca||1.15,pf=o.pf==null?.55:o.pf,sg=pf<0?-1:1,nb=o.nb||2,b=o.b||0,c0=o.c0||0,R1=o.R1||ROJ,R2=o.R2||BLA;
 for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]));var T=S[n-1];
 function en(s){s=cl(s,0,T);for(var i=0;i<n-2&&S[i+1]<s;i++);var t=(s-S[i])/((S[i+1]-S[i])||1),d=N2(q[i*3+3]-q[i*3],q[i*3+4]-q[i*3+1]),i2=mn(n-2,i+1),e=N2(q[i2*3+3]-q[i2*3],q[i2*3+4]-q[i2*3+1]);d=N2(mz(d[0],e[0],t),mz(d[1],e[1],t));return{x:mz(q[i*3],q[i*3+3],t),y:mz(q[i*3+1],q[i*3+4],t),w:mz(q[i*3+2],q[i*3+5],t),n:[-d[1]*sg,d[0]*sg],t:d}}
 /* tramos proporcionales al ancho (se ven más largos donde la torre engorda). o.nt fija cuántos son: así las franjas no brincan cuando el hueso respira */
 var B=[0],C=[0],NN=80,s;for(i=1;i<=NN;i++){s=(i-.5)/NN*T;C.push(C[i-1]+T/NN/(2*ca*mx(2.2,en(s).w)))}var nt=o.nt||mx(1,rd(C[NN]));if(torre.mira)torre.mira(o.id,nt);for(i=1;i<nt;i++){var cc=C[NN]*i/nt;for(j=1;j<NN&&C[j]<cc;j++);B.push((j-1+(cc-C[j-1])/((C[j]-C[j-1])||1))/NN*T)}B.push(T);
 var m=B.length-1,K=B.map(function(s){var e=en(s),W=e.w,a=ab(pf);return{s:s,e:e,a:[e.x-e.n[0]*W,e.y-e.n[1]*W],b:[e.x+e.n[0]*W,e.y+e.n[1]*W],c:[e.x+e.n[0]*W*(1+a*2)-e.t[0]*W*a*.5,e.y+e.n[1]*W*(1+a*2)-e.t[1]*W*a*.5],d:[e.x-e.n[0]*W*(1-a*1.5)-e.t[0]*W*a*.6,e.y-e.n[1]*W*(1-a*1.5)-e.t[1]*W*a*.6],w:W}});
 function R(i){return md(fl(i/nb)+c0,2)?R2:R1}
 function lado(k,s){var e=en(s),W=e.w,a=ab(pf);return k==="a"?[e.x-e.n[0]*W,e.y-e.n[1]*W]:k==="b"?[e.x+e.n[0]*W,e.y+e.n[1]*W]:[e.x+e.n[0]*W*(1+a*2)-e.t[0]*W*a*.5,e.y+e.n[1]*W*(1+a*2)-e.t[1]*W*a*.5]}
 /* larguero por franjas */
 function largo(k,g,tb,fr,so){for(var i=0;i<m;i=j){for(j=i+1;j<m&&R(j)===R(i);j++);var pt=[],u;for(var z=0;z<=6;z++){u=mz(B[i],B[j],z/6);var P=lado(k,u),e=en(u);pt.push(P[0],P[1],mx(1.15,(o.r||.2)*e.w)*fr)}L.tubo(pt,R(i),luzB(tb),{g:g,D:2,so:so})}}
 function gr(w){return w*fr_>9?3:w*fr_>3.6?2:1}var fr_=o.gd||1;
 function dz(P,Q,w,Rr,tt,g){barra(L,P[0],P[1],Q[0],Q[1],gr(w),Rr,tt,{g2:g})}
 var A1=++L.n,A2=++L.n;
 /* trasero: solo se asoma, casi negro */
 if(o.tr)for(i=0;i<m;i++)dz(K[i].d,K[i+1].d,K[i].w*.8,R(i),[mx(0,1+b),0,0],A1);
 /* cara de canto */
 if(pf)for(i=0;i<m;i++){var P=md(i,2)?K[i].b:K[i].c,Q=md(i,2)?K[i+1].c:K[i+1].b;if(K[i].w>6)dz(P,Q,K[i].w*.8,R(i),[mx(1,2+b),1,1],A1);if(i)dz(K[i].b,K[i].c,K[i].w*.8,R(i),[mx(1,2+b),1,1],A1)}
 if(pf)largo("c",A1,b-1,.86);
 /* cara de frente */
 for(i=0;i<m;i++){P=md(i,2)?K[i].b:K[i].a;Q=md(i,2)?K[i+1].a:K[i+1].b;if(o.x){var P2=md(i,2)?K[i].a:K[i].b,Q2=md(i,2)?K[i+1].b:K[i+1].a;dz(P2,Q2,K[i].w,R(i),[2+b,1+b,1],A2)}dz(P,Q,K[i].w,R(i),[4+b,3+b,2+b],A2);if(i)dz(K[i].a,K[i].b,K[i].w,R(i),[3+b,2+b,1+b],A2)}
 largo("a",A2,b,1,o.so);largo("b",A2,b,1);
 /* cartelas en los cambios de franja */
 for(i=0;i<=m;i++)if(K[i].w>(o.cm||6)&&(md(i,nb)===0||o.ct)){var z=mx(2,K[i].w*.3),R0=R(mn(i,m-1));[K[i].a,K[i].b].forEach(function(c,k){var e=K[i].e;L.poly(mv([-z*1.15,-z,z*1.15,-z,z*1.15,z,-z*1.15,z],c[0],c[1],at(e.t[1],e.t[0])),R0,k?3+b:4+b,{g:A2,li:-1});if(z>2.6){L.pt(c[0],c[1],R0,1,{en:A2})}})}
 return{K:K,en:en,L:T,f:A2,c:A1,lado:lado}}
/* TELESCÓPICA: tramos de cromo que se meten uno en otro, con su aro en cada unión */
function telesc(L,A1,B1,r0,r1,n,o){o=o||{};var i,d=N2(B1[0]-A1[0],B1[1]-A1[1]),l=Math.hypot(B1[0]-A1[0],B1[1]-A1[1]),R=o.R||MET,b=o.b||0;for(i=n-1;i>=0;i--){var s0=l*i/n,s1=l*(i+1)/n,r=mz(r0,r1,n>1?i/(n-1):0);L.f(function(x,y){var X=x-A1[0],Y=y-A1[1],s=X*d[0]+Y*d[1],w=-X*d[1]+Y*d[0];A.s=s;A.w=w/r;A.nx=-d[1]*A.w;A.ny=d[0]*A.w;return s>=s0-(i?1:0)&&s<=s1&&ab(w)<=r},[mn(A1[0],B1[0])-r0-2,mn(A1[1],B1[1])-r0-2,mx(A1[0],B1[0])+r0+2,mx(A1[1],B1[1])+r0+2],R,function(x,y,A){var v=luzW(A);if(A.s>s1-2.2)return v>0?4+b:2+b;return(v>.62?3:v>.2?5:v>-.2?3:v>-.62?2:1)+b},{so:i===0?o.so:null})}}
/* bisagra: disco con tornillo */
function gozne(L,x,y,r,R,o){R=R||MET;L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},o||{});if(r>3){L.ell(x,y,r*.46,r*.46,R,1,{});L.pt(x-.5,y-.5,R,4,{})}}
/* PLATO PARABÓLICO. (x,y) centro de la boca, r radio, a hacia dónde apunta, sq qué tan de canto se ve (1 de frente), o.R lámina, o.RL luz del cuerno, o.fo largo del brazo */
function platoP(L,x,y,r,a,sq,o){o=o||{};var R=o.R||MET,c=cos(a),s=sin(a),G={},i;function P(u,v,z){/* u a lo largo del canto, v hacia arriba/lado, z hacia afuera */var X=v*sq*r+(z||0),Y=u*r;return[x+X*c-Y*s,y+X*s+Y*c]}
 function el(k,z,n){var p=[];for(var i=0;i<(n||36);i++){var t=i/(n||36)*TAU,q=P(sin(t)*k,cos(t)*k,z);p.push(q[0],q[1])}return p}
 /* concha de atrás: casquete que se asoma por el lado contrario */
 var hd=r*.42*sq2(1-sq*sq),cp=[];for(i=0;i<=16;i++){var t=i/16*PI;var q=P(cos(t),0,-sin(t)*hd*1.0-0);cp.push(q[0],q[1])}for(i=0;i<=16;i++){t=PI+i/16*PI;q=P(cos(t),-sin(t)*.0,0);cp.push(q[0],q[1])}
 if(hd>1.5){G.co=L.poly(cp,R,function(X,Y){var u=((X-x)*-s+(Y-y)*c)/r,w=((X-x)*c+(Y-y)*s)/-hd,v=luzN(-s*u-c*w*.8,c*u-s*w*.8);return v>.35?4:v>-.15?3:v>-.55?2:1},{so:o.so})}
 /* labio y boca */
 G.la=L.poly(el(1,0),R,function(X,Y){var v=luzN((X-x)/r,(Y-y)/r);return v>.2?5:v>-.35?4:3},{so:hd>1.5?null:o.so});
 var g=G.bo=L.poly(el(.9,0),R,function(X,Y){var dx=X-x,dy=Y-y,u=(-dx*s+dy*c)/r,v=(dx*c+dy*s)/(r*sq),e=luzN(-(-s*u+c*v),-(c*u+s*v)),d=u*u+v*v;/* adentro la luz cae del lado contrario */return e>.42?4:e>-.02?3:e>-.5?2:1},{});
 /* costillas y aros de la malla */
 for(i=0;i<(o.n||8);i++){t=(i+.5)/(o.n||8)*TAU;var q0=P(sin(t)*.16,cos(t)*.16),q1=P(sin(t)*.88,cos(t)*.88);L.ln([q0[0],q0[1],q1[0],q1[1]],R,-1,{en:g,rel:1,mi:1})}
 if(r>13){var e1=el(.56,0,44);L.ln(e1.concat(e1.slice(0,2)),R,-1,{en:g,rel:1,mi:1})}
 /* trípode y cuerno */
 var fo=o.fo==null?r*.75:o.fo,F=P(0,0,fo);if(fo){[[-.82,.3],[.82,.3],[0,-.95]].forEach(function(e,i){var q=P(e[0],e[1]);barra(L,q[0],q[1],F[0],F[1],1,R,i===2?2:4,{})});
  var rc=mx(2.4,r*.15);L.ell(F[0],F[1],rc+1,rc+1,PLA,2,{});L.ell(F[0],F[1],rc,rc,o.RL||CIA,o.lz==null?3:o.lz,{li:-1});if(rc>2)L.ell(F[0]-rc*.25,F[1]-rc*.25,rc*.5,rc*.5,o.RL||CIA,5,{li:-1})}
 G.F=F;G.P=P;return G}
function sq2(v){return sq(mx(0,v))}
/* cable: forro oscuro de un solo claro */
function cable(L,p,r,R,o){return L.tubo(p.length%3===0&&r==null?p:tr3(p,r),R||PLA,function(x,y,A){return luzN(A.nx,A.ny)>.25?3:1},o)}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],r);return o}
/* contraluz de neón por tramos largos, solo en la silueta de afuera (nunca dentro de los huecos de la celosía). zs: zonas [x0,y0,x1,y1] */
function neon(L,zs,R,se,o){o=o||{};var w=L.w,h=L.h,ai=o.ai||12,hit=[],x,y,i,j;for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i]||L.k[i]&1||L.r[i+1])continue;var z=0;for(j=0;j<zs.length;j++){var q=zs[j];if(x>=q[0]&&x<=q[2]&&y>=q[1]&&y<=q[3]){z=1;break}}if(!z)continue;for(j=2;j<=ai&&x+j<w;j++)if(L.r[i+j]){z=0;break}if(!z||vn(x/40,y/9,se)<(o.co||.4))continue;hit.push(i)}
 hit.forEach(function(i){L.r[i]=R;L.t[i]=o.t==null?2:o.t;L.l[i]=-1})}
/* ═════════ 04 · TELES ═════════ caja con cámara propia (x derecha, y arriba, z hacia el vidrio): se ladea, se asoma y voltea sin deformarse */
function se4(w,h,n,k){var p=[];for(var i=0;i<n;i++){var a=i/n*TAU,c=cos(a),s=sin(a);p.push((c<0?-1:1)*Math.pow(ab(c),k||.42)*w,(s<0?-1:1)*Math.pow(ab(s),k||.42)*h)}return p}
/* o={x,y,yaw,pit,rol,k,D · w,h,d · mod:'madera'|'plast'|'lata' · RC gabinete · RP pantalla · pw ancho del tablero de perillas (izquierda) · vi margen del vidrio · per giro de perilla}
   regresa V (cámara), Q(x,y) en pixeles de pantalla desde su centro, y la capa del vidrio */
function tele(L,o){var V=camara(o),W=o.w/2,H=o.h/2,Dp=o.d/2,R=o.RC||MAD,RP=o.RP||CIA,G={V:V,o:o},ch=o.ch==null?(o.mod==="plast"?5:2.4):o.ch,mad=o.mod==="madera"||!o.mod,pw=o.pw==null?11:o.pw,b=o.b||0;
 function pr(p){var r=[];for(var i=0;i<p.length;i+=3){var q=V(p[i],p[i+1],p[i+2]);r.push(q[0],q[1])}return r}
 function vis(p){var q=pr(p),a=0,n=q.length;for(var i=0;i<n;i+=2){var j=(i+2)%n;a+=q[i]*q[j+1]-q[j]*q[i+1]}return a<0}
 function cara4(a,t,op){return L.poly(pr(a),R,cl(t+b,0,5),op)}
 /* joroba del cinescopio: tronco de pirámide oscuro atrás */
 var jb=o.jb==null?.5:o.jb;if(jb){var Z0=-Dp,Z1=-Dp-o.d*jb,a=W*.8,c=H*.8,e=W*.42,f=H*.44;
  [[[-a,c,Z0,-a,-c,Z0,-e,-f,Z1,-e,f,Z1],2],[[a,c,Z0,e,f,Z1,e,-f,Z1,a,-c,Z0],1],[[-a,c,Z0,-e,f,Z1,e,f,Z1,a,c,Z0],3],[[-a,-c,Z0,a,-c,Z0,e,-f,Z1,-e,-f,Z1],1],[[-e,f,Z1,-e,-f,Z1,e,-f,Z1,e,f,Z1],1]].forEach(function(q){if(vis(q[0])){var g=L.poly(pr(q[0]),PLA,q[1],{});if(q[1]===2)for(var i=0;i<4;i++){var y=c*(.6-i*.4),y2=f*(.6-i*.4);L.ln(pr([-a*.92,y,Z0-1,mz(-a,-e,.7),mz(y,y2,.7),mz(Z0,Z1,.7)]),PLA,0,{en:g})}}})}
 var F=[-W+ch,H,Dp,-W,H-ch,Dp,-W,-H+ch,Dp,-W+ch,-H,Dp,W-ch,-H,Dp,W,-H+ch,Dp,W,H-ch,Dp,W-ch,H,Dp];
 /* costados, techo y piso */
 var S1=[-W,H-ch,-Dp,-W,-H+ch,-Dp,-W,-H+ch,Dp,-W,H-ch,Dp],S2=[W,H-ch,Dp,W,-H+ch,Dp,W,-H+ch,-Dp,W,H-ch,-Dp],T1=[-W+ch,H,-Dp,-W+ch,H,Dp,W-ch,H,Dp,W-ch,H,-Dp],T2=[-W+ch,-H,Dp,-W+ch,-H,-Dp,W-ch,-H,-Dp,W-ch,-H,Dp],
  C=[[[-W,H-ch,-Dp,-W,H-ch,Dp,-W+ch,H,Dp,-W+ch,H,-Dp],4],[[W-ch,H,-Dp,W-ch,H,Dp,W,H-ch,Dp,W,H-ch,-Dp],3],[[-W+ch,-H,-Dp,-W+ch,-H,Dp,-W,-H+ch,Dp,-W,-H+ch,-Dp],1],[[W,-H+ch,-Dp,W,-H+ch,Dp,W-ch,-H,Dp,W-ch,-H,-Dp],1]];
 var gb=++L.n;C.forEach(function(q){if(vis(q[0]))cara4(q[0],q[1],{g:gb,li:-1})});
 [[S1,3],[S2,1],[T1,4],[T2,1]].forEach(function(q,i){if(!vis(q[0]))return;cara4(q[0],q[1],{g:gb,li:-1});var g=[];
  var an=pr([-W,0,-Dp,-W,0,Dp]),ve=mad&&i<1&&ab(an[2]-an[0])>20;if(mad&&i!==3){var k;for(k=ve?1:0;k<3;k++){var u=[-.5,.08,.6][k],z0=[-.9,-.5,-.95][k],z1=[.5,.95,.35][k];L.ln(pr(i<2?[(i?W:-W),u*H,z0*Dp,(i?W:-W),u*H+1,z1*Dp]:[u*W,H,z0*Dp,u*W+2,H,z1*Dp]),R,-1,{en:gb,rel:1})}}
  if(ve)for(k=0;k<3;k++)L.ln(pr([-W,-H*(.26+k*.2),-Dp*.55,-W,-H*(.26+k*.2),Dp*.15]),R,1+b,{en:gb});
  if(!mad&&i<1)for(k=0;k<4;k++)L.ln(pr([-W,H*(.45-k*.3),-Dp*.7,-W,H*(.45-k*.3),Dp*.2]),R,1+b,{en:gb})});
 G.caja=gb;
 /* marco de frente */
 var fr=G.fr=L.poly(pr(F),R,3+b,{li:-1,g:gb});
 /* canto con luz arriba y a la izquierda, canto en sombra abajo */
 var e1=.7;L.ln(pr([W-e1,H-ch,Dp,W-e1,-H+ch,Dp,W-ch,-H+e1,Dp,-W+ch,-H+e1,Dp]),R,2+b,{en:gb});L.ln(pr([-W+e1,-H+ch,Dp,-W+e1,H-ch,Dp,-W+ch,H-e1,Dp,W-ch,H-e1,Dp]),R,5,{en:gb});
 if(mad){L.ln(pr([-W+ch,-H+2.6,Dp,W*.1,-H+2.2,Dp]),R,2+b,{en:gb});L.ln(pr([W*.3,H-2.4,Dp,W-ch*1.5,H-2.6,Dp]),R,2+b,{en:gb})}
 /* vidrio: marco de plástico hundido y bulbo de esquinas redondas */
 var vi=o.vi==null?4.6:o.vi,cx=pw/2,sw=W-vi-pw/2,sh=H-vi,sc=[],mo=[],i,q;var M=se4(sw,sh,40,o.sq),N=se4(sw-2.4,sh-2.4,40,o.sq);for(i=0;i<M.length;i+=2){q=V(cx+M[i],M[i+1],Dp);mo.push(q[0],q[1]);q=V(cx+N[i],N[i+1],Dp);sc.push(q[0],q[1])}
 L.poly(mo,PLA,function(X,Y){return 1},{});var c0=V(cx,0,Dp);
 var hq=homo([].concat(pr([cx-sw,sh,Dp]),pr([cx+sw,sh,Dp]),pr([cx+sw,-sh,Dp]),pr([cx-sw,-sh,Dp])));
 function uv(X,Y){var p=hq(X,Y);return[p[0]*2-1,p[1]*2-1]}
 L.ln(mo.concat(mo.slice(0,2)),PLA,function(u){var i=mn(39,fl(u*40)),p=uv(mo[i*2],mo[i*2+1]);return p[1]>.4||p[0]>.8?3:0},{});
 G.sc=L.poly(sc,RP,function(X,Y){var p=uv(X,Y),d=Math.pow(ab(p[0]),4)+Math.pow(ab(p[1]),4);if(o.apagada)return d>.55?0:0;return d>.62?0:1},{li:-1});
 G.uv=uv;G.sw=sw-2.4;G.sh=sh-2.4;G.RP=RP;G.Q=function(x,y){var k=1-(x*x/(sw*sw)+y*y/(sh*sh))*.5;return V(cx+x,-y,Dp+(o.bul==null?1.5:o.bul)*k)};G.P=function(p){var r=[];for(var i=0;i<p.length;i+=2){var a=G.Q(p[i],p[i+1]);r.push(a[0],a[1])}return r};G.k=V(0,0,Dp)[3];
 G.scp=sc;
 /* tablero: dos perillas y rejilla de la bocina */
 if(pw>6){var px=-W+vi*.55+pw*.5,g=L.poly(pr([px-pw*.46,H-vi,Dp,px-pw*.46,-H+vi,Dp,px+pw*.4,-H+vi,Dp,px+pw*.4,H-vi,Dp]),PLA,2,{});G.per=[];
  [[.52,1],[.02,.86]].forEach(function(e,i){var q=V(px,e[0]*H,Dp+1.6),r=pw*.36*e[1]*q[3];L.ell(q[0]+.6,q[1]+.8,r+.4,r+.4,PLA,0,{en:g});L.ell(q[0],q[1],r,r,MET,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.3?5:v>-.3?4:3},{});var an=(o.per||0)*(i?-.6:1)-.9+i;L.ln([q[0]-cos(an)*r*.7,q[1]-sin(an)*r*.7,q[0]+cos(an)*r*.7,q[1]+sin(an)*r*.7],MET,1,{});G.per.push([q[0],q[1],r])});
  for(i=0;i<3;i++)L.ln(pr([px-pw*.28,-H*(.42+i*.17),Dp,px+pw*.24,-H*(.42+i*.17),Dp]),PLA,0,{en:g})}
 return G}
/* reflejo del vidrio: dos tiras en diagonal y una ceja de luz en la esquina. Va al final, encima de la cara */
function reflejo(L,G,k){var w=G.sw,h=G.sh,en=G.sc;[[-.98,-.8,.2],[-.7,-.64,.1]].forEach(function(q){var u=enP(G.P([w*q[0],-h,w*q[1],-h,w*(q[1]-.3),h,w*(q[0]-.3),h])),cj_=L.w;for(var i=0;i<L.r.length;i++)if(L.l[i]===en&&L.t[i]<2&&u(i%cj_+.5-L.ox,fl(i/cj_)+.5-L.oy))L.t[i]++});L.ln(G.P([-w*.86,-h*.5,-w*.8,-h*.78,-w*.5,-h*.88]),G.RP,4,{en:en})}
/* CARA DE LÍNEA. Todo se define en pixeles de pantalla desde el centro del vidrio y se proyecta con la tele.
   ojo: {x,y,w,h, ar:[izq,der] párpado de arriba (0 abierto..1), ab:[izq,der] párpado de abajo, mx,my mirada -1..1, pu tamaño de pupila, f:1 cerrado en arco}
   ceja: {x,y,w,a giro,c curva} · boca: puntos de una línea + {ab: abierta (polígono) , di: dientes} */
function brillo(L,G,p,cerr,dT,w){/* halo: racimo de un tono alrededor del trazo */L.tubo(tr3(p,w),G.RP,2,{en:G.sc,D:3})}
function trazo(L,G,p,w,o){o=o||{};var q=G.P(p),k=G.k,s=o.sp===0?q:sp(q,2,0,5);if(o.halo!==0)L.tubo(tr3(s,(w+(o.ha==null?1.2:o.ha))*k),G.RP,2,{en:G.sc,D:2});L.tubo(tr3(s,w*k),G.RP,o.t||4,{en:G.sc,D:2});if(w>1.5&&o.nu!==0)L.tubo(tr3(s,w*k*.42),G.RP,5,{en:G.sc,D:2})}
function ojoP(e){var w=e.w/2,h=e.h/2,a=e.ar||[0,0],b=e.ab||[0,0],c=mn(w,h)*.42;return[e.x-w,e.y-h+a[0]*e.h+(a[0]>0?0:c),e.x-w+(a[0]>0?1:c),e.y-h+a[0]*e.h,e.x+w-(a[1]>0?1:c),e.y-h+a[1]*e.h,e.x+w,e.y-h+a[1]*e.h+(a[1]>0?0:c),e.x+w,e.y+h-b[1]*e.h-c,e.x+w-c,e.y+h-b[1]*e.h,e.x-w+c,e.y+h-b[0]*e.h,e.x-w,e.y+h-b[0]*e.h-c]}
function crece(p,d){var n=p.length/2,cx=0,cy=0,i,o=[];for(i=0;i<n;i++){cx+=p[i*2]/n;cy+=p[i*2+1]/n}for(i=0;i<n;i++){var dx=p[i*2]-cx,dy=p[i*2+1]-cy;o.push(p[i*2]+(dx<0?-d:d)*(ab(dx)>1?1:0),p[i*2+1]+(dy<0?-d:d)*(ab(dy)>1?1:0))}return o}
function ojo(L,G,e){if(ab(e.do||0)>.5){var s_=e.do>0?1:-1;trazo(L,G,[e.x-s_*e.w*.42,e.y-e.h*.34,e.x+s_*e.w*.36,e.y,e.x-s_*e.w*.42,e.y+e.h*.34],1.7,{sp:0});return}if(ab(e.f||0)>.5){trazo(L,G,[e.x-e.w/2,e.y+(e.f>0?2:-2),e.x,e.y-e.f*3,e.x+e.w/2,e.y+(e.f>0?2:-2)],1.6);return}
 var p=ojoP(e),P=G.P(p);L.poly(G.P(crece(p,1.6)),G.RP,2,{en:G.sc});var id=++L.n;L.poly(P,G.RP,4,{en:G.sc});
 /* cuenca de luz: borde de abajo en tono medio, barrido de líneas */
 var u=enP(P);L.tono(function(x,y){return u(x,y)&&!u(x,y+1.6)},cj(P),-1,{en:G.sc});
 var pu=e.pu==null?.42:e.pu,r=e.h*pu/2+1,mxx=(e.mx||0)*(e.w/2-r-1.2),my=(e.my||0)*(e.h/2-r)+((e.ar||[0,0])[0]+(e.ar||[0,0])[1])*e.h*.2,q=G.Q(e.x+mxx,e.y+my),k=G.k;
 L.f(function(x,y){return u(x,y)&&ab(x-q[0])<=r*k&&ab(y-q[1])<=r*k*1.15&&ab(x-q[0])+ab(y-q[1])<=r*k*1.7},[q[0]-r*2,q[1]-r*2,q[0]+r*2,q[1]+r*2],G.RP,0,{en:G.sc});
 if(r*k>2.2){L.f(function(x,y){return u(x,y)&&x>=q[0]-r*k*.8&&x<q[0]-r*k*.8+mx(1.5,r*k*.66)&&y>=q[1]-r*k*.9&&y<q[1]-r*k*.9+mx(1.5,r*k*.66)},[q[0]-r*2,q[1]-r*2,q[0]+r*2,q[1]+r*2],G.RP,5,{en:G.sc})}
 }
function ceja(L,G,e){var c=cos(e.a||0),s=sin(e.a||0),w=e.w/2;trazo(L,G,[e.x-w*c,e.y-w*s,e.x-(e.c||0)*s*-1,e.y-(e.c||0),e.x+w*c,e.y+w*s],e.g||1.6,{sp:e.c?1:0})}
/* BOCA ABIERTA de línea: hueco oscuro con orilla encendida y dientes en sierra. {x,y,w,h,a giro,di dientes arriba,db abajo, on orilla:temblor, lz:1 echa luz} */
function bocaA(L,G,e){var n=e.n||14,p=[],i,c=cos(e.a||0),s=sin(e.a||0);function R(x,y){return[e.x+x*c-y*s,e.y+x*s+y*c]}
 for(i=0;i<n;i++){var a=i/n*TAU,X=cos(a),Y=sin(a),sq_=Math.pow(ab(X),.6)*(X<0?-1:1),sy=Math.pow(ab(Y),.7)*(Y<0?-1:1),q=R(sq_*e.w/2+(e.ap||0)*sy*e.w*.08,sy*e.h/2+(Y<0?(e.ce||0)*(1-X*X):0));p.push(q[0],q[1])}
 var P=G.P(p);L.cur(G.P(crece(p,1.5)),G.RP,2,{en:G.sc});L.cur(P,G.RP,4,{en:G.sc});var I=G.P(crece(p,-1.7)),u,id=L.n;L.cur(I,G.RP,e.lz>.5?5:0,{en:G.sc});u=enP(sp(I,2,1,6));
 if(e.lz>.5)return P;
 [[e.di||0,-1],[e.db||0,1]].forEach(function(d){if(!d[0])return;for(var i=0;i<d[0];i++){var x0=-e.w*.43+i*e.w*.86/d[0],w=e.w*.86/d[0],yy=d[1]*e.h*.5,a=R(x0+.3,yy*.86),b=R(x0+w-.3,yy*.86),t=R(x0+w*.5,yy-d[1]*e.h*(e.ld||.34));L.poly(G.P([a[0],a[1],b[0],b[1],t[0]+.7,t[1],t[0]-.7,t[1]]),G.RP,d[1]<0?5:4,{en:G.sc,cl:u})}});return P}
/* ═════════ 04b · MOVIMIENTO ═════════ */
/* codo o rodilla: dos huesos l1 y l2 de H a T, doblando hacia el lado s. Si no alcanza se estira derecho */
function ik(H,T,l1,l2,s){var dx=T[0]-H[0],dy=T[1]-H[1],d=mx(1,Math.hypot(dx,dy)),D=mn(d,(l1+l2)*.998),a=(l1*l1-l2*l2+D*D)/(2*D),h=sq2(l1*l1-a*a),k=d/D;return[H[0]+dx/d*a*k-dy/d*h*s,H[1]+dy/d*a*k+dx/d*h*s]}
function lado_(H,K,T){return(T[0]-H[0])*(K[1]-H[1])-(T[1]-H[1])*(K[0]-H[0])>0?1:-1}
/* temblor en pixeles enteros, sin azar entre corridas */
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function gira(p,o,a,dx,dy){var c=cos(a),s=sin(a),X=p[0]-o[0],Y=p[1]-o[1];return[o[0]+X*c-Y*s+(dx||0),o[1]+X*s+Y*c+(dy||0)]}
function m2(a,b,t){return[mz(a[0],b[0],t),mz(a[1],b[1],t)]}
/* modos de la pantalla: nieve, barras de color, línea que se encoge, punto que se apaga, apagada */
function modoTV(L,G,m,t,w){var en=G.sc,c=cj(G.scp),x,y,k,e,W=L.w,R=G.RP;if(m==="cara"||!m)return;for(y=mx(0,fl(c[1]));y<=mn(L.h-1,c[3]);y++)for(x=mx(0,fl(c[0]));x<=mn(W-1,c[2]);x++){k=y*W+x;if(L.l[k]!==en)continue;L.r[k]=R;e=G.uv(x+.5,y+.5);
  if(m==="nieve"){var n=hh(fl((x+(y%3)*2)/3),fl(y/1),fl(w*3)+3);L.t[k]=n>.76?5:n>.5?3:n>.24?2:0;if(ab(e[1]-md(w*.7,2)+1)<.16)L.t[k]=4}
  else if(m==="barras"){var z=cl(fl((e[0]+1)*3),0,5);L.r[k]=[BLA,AMB,CEL,MUV,NEO,ROS][z];L.t[k]=[3,4,2,2,2,3][z]-(e[1]>.55?1:0)-(ab(e[1]-md(w/TAU*4+z*0,2.4)+1.2)<.12?-1:0)}
  else if(m==="linea"){var h=ab(e[1]),a=ab(e[0]);L.t[k]=a<t*.92?(h<.07?5:h<.16?4:h<.3?2:0):0}
  else if(m==="punto"){var d=Math.hypot(e[0]*G.sw,e[1]*G.sh)/(3.4*t+.01);L.t[k]=t<=0?0:d<.62?5:d<1?4:d<1.9?2:0}
  else L.t[k]=0}}
var MUV=["#1d1440","#3c2a80","#6e4fc4","#a78bea","#dccbff"];
/* energía que se junta: trazos que entran hacia el centro. t 0..1 avanza */
function carga(L,x,y,r,t,R,n,k){n=n||9;k=k||1;var o={fx:1,li:-1};for(var i=0;i<n;i++){var a=i/n*TAU+(i%2)*.2+k*.3,u=1-md(t+i*.37,1),q=r*(.74+u*.42),l=r*(.1+.3*u*(1-u)*2),c=cos(a),s=sin(a)*.92;L.poly([x+c*q-s*1.3,y+s*q+c*1.3,x+c*(q+l),y+s*(q+l),x+c*q+s*1.3,y+s*q-c*1.3,x+c*(q-l*.4),y+s*(q-l*.4)],R,u>.6?3:4,o)}}
/* ondas de estática en el piso: aros aplastados hechos de renglones cortados. t 0..1 */
function ondas(L,x,y,r,t,R,k){k=k||.3;for(var q=0;q<3;q++){var u=t-q*.2;if(u<=0||u>1)continue;var rr=r*(.25+.75*u),g=u>.75?1:2;L.f(function(X,Y){var dx=X-x,dy=(Y-y)/k,d=Math.hypot(dx,dy);if(ab(d-rr)>(q?3.2:4.6)*(1.2-u*.5))return false;return hh(fl(X/4),fl(Y),q*7+fl(t*20))>(.22+u*.42)},[x-rr-7,y-rr*k-4,x+rr+7,y+rr*k+4],R,function(X,Y){return hh(fl(X/4),fl(Y),9)>.5?4:3},{fx:1,li:-1})}}
/* polvo de azotea en bolas planas */
var POL=["#3a2f5c","#7d719c","#b9aec6","#e6dde2"];
function polvo(L,x,y,w,t,n,sb){n=n||6;for(var i=0;i<n;i++){var u=(i/(n-1)-.5)*2,X=x+u*w*(.55+t*.6),Y=y-(1-ab(u))*5*(1-t)-t*4-hh(i,3,5)*3,r=(2.6+hh(i,2,1)*3.4)*(1-t*.75)*(w>40?1.35:1);if(r<1)continue;L.ell(X,Y,r*1.25,r,POL,2,{fx:0,li:-1,sb:sb});L.ell(X-r*.3,Y-r*.35,r*.7,r*.5,POL,3,{li:-1,sb:sb})}}
/* estela del latigazo: cinta que se adelgaza, detrás de todo */
function cinta(L,p,R,t,sb){L.tubo(p,R,function(x,y,A){return ab(A.w)<.4?t:t-1},{fx:1,li:-1,sb:sb==null?1:sb})}
/* aros que suben al cielo o salen de un plato: medios arcos de señal. a rumbo */
function senal(L,x,y,a,r0,r1,t,R,n){for(var i=0;i<(n||3);i++){var u=md(t+i/(n||3),1),r=mz(r0,r1,u),g=u<.7?1.2:.7;L.f(function(X,Y){var dx=X-x,dy=Y-y,d=Math.hypot(dx,dy);if(ab(d-r)>g)return false;var q=at(dy,dx)-a;q=md(q+PI,TAU)-PI;return ab(q)<.62},[x-r-2,y-r-2,x+r+2,y+r+2],R,u<.35?5:u<.7?4:3,{fx:1,li:-1})}}
/* copia otra lámina ya dibujada (para las transformaciones) */
function calca(L,P,dx,dy,fn){for(var y=0;y<L.h;y++)for(var x=0;x<L.w;x++){var X=x-dx,Y=y-dy;if(X<0||Y<0||X>=P.w||Y>=P.h)continue;var j=Y*P.w+X,k=y*L.w+x;if(!P.r[j])continue;if(fn&&!fn(X,Y))continue;L.r[k]=P.r[j];L.t[k]=P.t[j];L.l[k]=P.l[j];L.k[k]=P.k[j]}}
/* destello de transformación: estrella irregular en tres planos */
function destello(L,x,y,rx,ry,n,se,R){[[1,3],[.74,4],[.46,5]].forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var a=i/(n*2)*TAU+.1,k=(i%2?.36:.7+hh(i,se,1)*.5)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,R,q[1],{fx:1,li:-1})})}
/* ═════════ 05 · FASE 1 · EL VECINO CHISMOSO ═════════ */
/* marco local: gira, escala y espeja listas de puntos (es=-1 espejo) */
function mco(x,y,a,k,es){k=k||1;es=es||1;var c=cos(a||0),s=sin(a||0);var F=function(p){var o=[];for(var i=0;i<p.length;i+=2){var X=p[i]*k*es,Y=p[i+1]*k;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o};F.inv=function(X,Y){X-=x;Y-=y;return[(X*c+Y*s)/k*es,(-X*s+Y*c)/k]};F.a=a||0;F.k=k;F.es=es;return F}
/* GUANTE de carnaza. Muñeca en el origen, dedos hacia +x, pulgar hacia +y. tipo: perilla (pellizca con el meñique parado) · agarra · abierta · senala */
function guante(L,x,y,a,tipo,es,k,o){o=o||{};k=k||1;var M=mco(x,y,a,k,1),g=++L.n,E=es||1,R=o.R||GUA;function m(p){var q=[];for(var i=0;i<p.length;i+=2)q.push(p[i],p[i+1]*E);return M(q)}
 function dedo(p,r,b){var q=m(p),t=[],n=q.length/2;for(var i=0;i<n;i++)t.push(q[i*2],q[i*2+1],(r-(i===n-1?.5:0))*k);L.tubo(t,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return(v>.42?4:v>-.3?3:2)+(b||0)},{g:++L.n});
  /* arruga del nudillo */
  if(n>2&&r>2.7){var X=q[2],Y=q[3],d=N2(q[4]-q[0],q[5]-q[1]),h=r*k*.75;L.ln([X-d[1]*h,Y+d[0]*h,X+d[1]*h*.1,Y-d[0]*h*.1],R,-1,{en:L.n-1,rel:1,mi:1})}}
 function palma(p,b){var q=m(p),c=[0,0],n=q.length/2,i;for(i=0;i<n;i++){c[0]+=q[i*2]/n;c[1]+=q[i*2+1]/n}return L.cur(q,R,function(X,Y){var v=luzN((X-c[0])/(10*k),(Y-c[1])/(10*k));return(v>.32?4:v>-.42?3:2)+(b||0)},{D:5,so:[1,2,1]})}
 function puno(){/* puño de punto: vuelta azul con canto claro */var q=L.poly(m([-6,-7.6,3,-6.6,4,6.6,-6,7.6]),CEL,function(X,Y){var p=M.inv(X,Y);return p[0]<-3.6?2:md(p[1],3)<1?0:1},{so:[1,2,1]});L.ln(m([-6,-7.4,-6,7.4]),CEL,3,{en:q})}
 var P;
 if(tipo==="perilla"){dedo([7,-7,8,-15,12,-21],2.5,-0);dedo([10,-6,15,-13,21,-15],2.8);dedo([12,-4,20,-10,26,-8],3);P=palma([1,-6,8,-8.6,14,-5,15,1,12,6.5,5,8,0,5.6]);dedo([13,-2,21,-5,26,-1],3.1);dedo([5,6,14,9,24,3],3.3)}
 else if(tipo==="agarra"){P=palma([0,-7,7,-10,13,-9,15,0,13,9,6,9.6,0,6]);[[8.6,.96],[3.2,1],[-2.4,1],[-7.8,.9]].forEach(function(e){dedo([8,e[0]*.96,14.4,e[0],15.4,e[0]+.4,9.6,e[0]+1.2].slice(0,6),3*e[1])});dedo([3,-6,9,-12.6,16.4,-11],3.1)}
 else if(tipo==="senala"){P=palma([0,-7,8,-8.6,13,-5,14,3,10,8,3,8,0,6]);dedo([12,-5,21,-6,30,-5],3);[[0,1],[4.4,.95],[8,.85]].forEach(function(e){dedo([8,e[0],15,e[0],11,e[0]+1.6],2.9*e[1])});dedo([4,-6.6,11,-11,18,-9],3)}
 else{var c=o.cur||0;dedo([10,8-1,19-c,14,26-c*4,16+c*2],2.6);dedo([13,3.6,24-c,6,32-c*5,6.4+c*2],2.9);dedo([13.6,-1.4,25-c,-2.4,34-c*5,-3.6+c*3],3);dedo([12.6,-6,23-c,-11,30.6-c*5,-14+c*4],2.9);P=palma([0,-6,8,-9.4,14,-7,16,0,14,6,8,9.6,0,6.4]);dedo([4,-6,8,-14,14,-20],3.1);L.ln(m([5,5,9,1,8,-4]),R,2,{en:P,sp:1});L.ln(m([11,5,12,0,11,-4]),R,2,{en:P,sp:1})}
 puno();
 /* costura del dorso */
 if(tipo!=="agarra"){var u=m([5,-3.6,10,-2.4]),v=m([5,1.6,10,2]);L.ln(u,R,1,{en:P});L.ln(v,R,1,{en:P})}
 return M}
/* ZAPATO DE BLOCK: tabicón hueco con la pata metida en un hoyo. (x,y) punta de apoyo, a giro del pie */
function block(L,x,y,a,k,b){var M=mco(x,y,a,k||1),g;b=b||0;
 L.poly(M([-15,-12,-10.6,-17,18.6,-17,14,-12]),CON,4+b,{});L.poly(M([14,-12,18.6,-17,18.6,-4.6,14,0]),CON,1+b,{li:-1});g=L.poly(M([-15,-12,14,-12,14,0,-15,0]),CON,3+b,{li:-1});
 L.ln(M([-15,-12,14,-12]),CON,4+b,{en:g});L.poly(M([-15,-2.4,14,-2.4,14,0,-15,0]),CON,2+b,{en:g});
 [[-11.4,-3],[2.6,11]].forEach(function(e){L.poly(M([e[0],-9.4,e[1],-9.4,e[1],-3,e[0],-3]),CON,0,{en:g});L.ln(M([e[0],-9.4,e[0],-3.6]),CON,1+b,{en:g})});
 L.poly(M([-6,-13.2,-3.4,-15.8,8,-15.8,5.4,-13.2]),CON,0,{li:-1});return g}
/* pierna de torre: cada hueso es una pluma de grúa que se adelgaza en las bisagras. cadera → rodilla → tobillo */
function pluma2(L,A1,B1,w,o){function m(u){return[mz(A1[0],B1[0],u),mz(A1[1],B1[1],u)]}var a=m(.22),b=m(.74);return torre(L,[A1[0],A1[1],w*.42,a[0],a[1],w,b[0],b[1],w*.92,B1[0],B1[1],w*.36],o)}
function pata(L,H,K,T,w0,w1,o){o=o||{};var b=o.b||0,q={pf:o.pf==null?.45:o.pf,b:b,c0:o.c0||0,ca:o.ca||1.15,nb:o.nb||2,r:.26,cm:99,nt:o.n1,id:'femur'};pluma2(L,H,K,w0,q);q.c0++;q.pf=-q.pf;q.nt=o.n2;q.id='tibia';pluma2(L,K,T,w1,q);gozne(L,K[0],K[1],w0*.8,b<0?PLA:MET,{so:[1,2,1]})}
/* TINACO: panza de anillos. M marco local, W medio ancho, Hh medio alto */
function tinaco(L,M,W,Hh,o){o=o||{};var pr=function(y){var t=y/Hh;return W*(ab(t)>.8?1-(ab(t)-.8)*1.15:1)*(1-.05*t*t)},an=Hh*2/(o.na||5);
 function cu(x,w){return(1-sq2(1-x*x/(w*w)))*-W*.2}
 var g=L.f(function(X,Y){var p=M.inv(X,Y),w=pr(p[1]),z=md(p[1]+cu(p[0],W+1)+Hh,an)/an;w+=sin(z*PI)*1.5;A.w=p[0]/w;A.s=z;A.u=p[1]/Hh;return ab(p[0])<=w&&ab(p[1])<=Hh+sq2(1-p[0]*p[0]/(W*W))*W*.12},cj(M([-W-3,-Hh-8,W+3,-Hh-8,W+3,Hh+8,-W-3,Hh+8])),o.R||PLA,function(X,Y,A){var t=A.w<-.5?3:A.w<.34?2:1;if(A.s<.13)return mx(0,t-2+(A.w<-.5?0:0));if(A.s>.13&&A.s<.36&&A.w<.1&&A.w>-.86)t++;if(A.u>.82)t=mn(t,1);return t},{so:o.so});
 /* tapa y cuello */
 L.poly(M([-W*.5,-Hh-1,-W*.42,-Hh-9,W*.42,-Hh-9,W*.5,-Hh-1]),PLA,2,{});L.poly(M([-W*.5,-Hh-1,-W*.42,-Hh-9,-W*.12,-Hh-9,-W*.16,-Hh-1]),PLA,3,{li:-1});L.ln(M([-W*.42,-Hh-9,W*.42,-Hh-9]),PLA,4,{});
 return g}
/* POLIDUCTO: tubo corrugado naranja */
function poliducto(L,p,o){o=o||{};var T=tubT(p,9),R=o.R||NAR;L.f(T.te,T.bb,R,function(x,y,A){var v=luzN(A.nx,A.ny),z=md(A.s+(1-A.w*A.w)*1.6,5);if(z<1.3)return v>.1?1:0;return v>.5&&z>2?4:v>-.05?3:v>-.55?2:1},{so:o.so||[2,3,1]});return T}
/* MEDIDOR DE LUZ con su disco que gira */
function medidor(L,M,x,y,k,w,RP){function P(p){return M(p.map(function(v,i){return(i%2?y:x)+v*k}))}
 L.poly(P([-9,-12,9,-12,11,-9,11,12,-11,12,-11,-9]),MET,3,{so:[2,3,1]});L.ln(P([-11,-9,-9,-12,9,-12]),MET,5,{});L.poly(P([-11,9,11,9,11,12,-11,12]),MET,2,{li:-1});
 var c=P([0,-1]);L.ell(c[0],c[1],8.4*k,8.4*k,MET,function(X,Y,A){return luzN(A.nx,A.ny)>0?4:1},{});var g=L.ell(c[0],c[1],7*k,7*k,RP,1,{li:-1});
 L.f(function(X,Y){var u=(X-c[0])/(5.4*k),v=(Y-c[1]-2)/(1.7*k);return u*u+v*v<=1},[c[0]-8,c[1]-4,c[0]+8,c[1]+6],RP,function(X,Y){return md(at((Y-c[1]-2)*3,X-c[0])+w,PI)<.8?5:3},{en:g});
 L.ln([c[0]-4*k,c[1]-2.4*k,c[0]+3*k,c[1]-2.4*k],RP,4,{en:g});L.ln([c[0]-5*k,c[1]-1*k,c[0]-4*k,c[1]-4*k,c[0]-1*k,c[1]-5.6*k],RP,5,{en:g});
 [[-8,9.4],[8,9.4]].forEach(function(e){var q=P(e);L.pt(q[0],q[1],MET,0,{})})}
/* ANTENA DE AZOTEA: mástil, larguero y varillas que se acortan */
function yagi(L,x0,y0,x1,y1,a,l,o){o=o||{};barra(L,x0,y0,x1,y1,3,MET,[4,3,1]);var c=cos(a),s=sin(a),n=o.n||6,i;barra(L,x1-c*l*.42,y1-s*l*.42,x1+c*l*.58,y1+s*l*.58,2,MET,[4,2]);for(i=0;i<n;i++){var u=i/(n-1),X=x1+c*l*(u-.42),Y=y1+s*l*(u-.42),h=mz(o.h0||15,o.h1||7,u);barra(L,X-(o.dx||4)*h/15,Y-h,X+(o.dx||4)*h/15,Y+h,i===1?2:1,MET,i===1?[5,3]:4)}
 gozne(L,x1,y1,3,ROJ)}
/* ROPA TENDIDA: cada prenda cuelga de la cuerda y se vuela con v */
function prenda(L,t,x,y,v,k,se){var gi=-v*.34,cg=cos(gi),sg=sin(gi),M=function(p){var o=[];for(var i=0;i<p.length;i+=2){var u=p[i+1]/26,X=p[i]*k+v*u*u*5+sin(u*3+se)*u*(1.2+ab(v)),Y=p[i+1]*k,Z=p[i]*k;/* la orilla de arriba sigue a la cuerda, lo demás se levanta */o.push(x+mz(Z,X*cg+Y*sg*-1,mn(1,u*3)),y+mz(Y,Y*cg+X*sg,mn(1,u*3)))}return o},g;
 if(t==="playera"){g=L.poly(M([-10,0,-4,1,0,3,4,1,10,0,15,8,10,11,9,9,9.6,24,0,25.4,-9.6,24,-9,9,-10,11,-15,8]),BLA,3,{});L.poly(M([4,1,10,0,15,8,10,11,9,9,9.6,24,3,25,5,12]),BLA,2,{en:g});L.ln(M([-4,1,0,3.4,4,1]),BLA,1,{en:g});L.ln(M([-3,22,-2,14]),BLA,2,{en:g});L.poly(M([-10,0,-6,1,-8,8,-14,8.6]),BLA,4,{en:g})}
 else if(t==="calzon"){g=L.poly(M([-9,0,9,0,11,15,2,16,0,9,-2,16,-11,15]),TEL,3,{});L.poly(M([-9,0,9,0,9.4,3,-9.4,3]),NEO,2,{en:g});L.poly(M([4,3,9.4,3,11,15,2,16,1,10]),TEL,2,{en:g});[[-6,7],[-7,12],[4,6],[7,12],[-2,6]].forEach(function(e){var q=M(e);L.pts([q[0],q[1],q[0]+2,q[1],q[0]+1,q[1]+1,q[0],q[1]+1,q[0]+2,q[1]+1,q[0]+1,q[1]+2],NEO,2,{en:g})})}
 else{g=L.cur(M([-3,0,4,0,4.4,9,4,16,10,20,9,24,2,24,-3.6,19,-3,9]),CEL,2,{D:4});for(var i=0;i<3;i++)L.poly(M([-6,3+i*5.4,8,3+i*5.4,8,5.6+i*5.4,-6,5.6+i*5.4]),BLA,3,{en:g});L.poly(M([5,18,12,18,11,26,5,26]),NAR,3,{en:g})}
 /* pinzas */
 [[t==="calceta"?0:-7],[t==="calceta"?null:7]].forEach(function(e){if(e[0]==null)return;var q=M([e[0],0]);L.rec(q[0]-1,q[1]-3,2,5,MAD,4,{})});return g}
/* papel aluminio arrugado en la antena: el remedio de siempre */
function papelAlu(L,x,y,a){var M=mco(x,y,a,1),g=L.poly(M([-7,-1,-5,-4,-1,-3.4,2,-5.4,6,-3,7.4,.6,5,4,.6,3.4,-3,5,-6.4,3]),MET,3,{});L.poly(M([-7,-1,-5,-4,-1,-3.4,1,0,-3,1]),MET,5,{en:g});L.poly(M([2,-5.4,6,-3,3,0]),MET,4,{en:g});L.poly(M([-3,1,1,0,.6,3.4,-3,5]),MET,2,{en:g});L.poly(M([3,0,7.4,.6,5,4]),MET,2,{en:g})}
/* orejas de conejo: dos telescópicas con bola en la punta */
function orejas(L,x,y,a1,l1,a2,l2,RP,b){[[a1,l1],[a2,l2]].forEach(function(e,i){var X=x+(i?3:-3),q=[X+cos(e[0])*e[1]*.55,y+sin(e[0])*e[1]*.55],r=[X+cos(e[0]+(b||0)*(i?1:-1))*e[1],mx(5-L.oy,y+sin(e[0]+(b||0)*(i?1:-1))*e[1])];barra(L,q[0],q[1],r[0],r[1],1,MET,4);barra(L,X,y,q[0],q[1],2,MET,[5,3]);L.ell(r[0],r[1],3,3,RP,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:3},{});L.pt(r[0]-1,r[1]-1,RP,5,{})});L.ell(x,y+1,7,3.6,PLA,function(X,Y,A){return A.ny<-.2?4:2},{so:[0,2,1]})}
/* BASE DE FIERRO del tinaco: aro de ángulo con antióxido y su barandal */
function pelvis(L,M,W,Hh){var i,y=Hh+2;L.poly(M([-W+2,y-3,W-2,y-3,W-7,y+11,-W+7,y+11]),ROJ,0,{});for(i=0;i<7;i++){var x=-W+5+i*(W*2-10)/6;L.ln(M([x,y,x*.8,y+10]),ROJ,i<4?2:1,{g:2,gx:1})}
 L.poly(M([-W+1,y-4,W-1,y-4,W-2,y+.6,-W+2,y+.6]),ROJ,function(X,Y){var p=M.inv(X,Y);return p[1]<y-2.4?3:p[0]<0?2:1},{});L.poly(M([-W+5,y+8,W-5,y+8,W-7,y+12,-W+7,y+12]),ROJ,function(X,Y){var p=M.inv(X,Y);return p[1]<y+9.6?3:p[0]<0?2:1},{})}
function clavija(L,x,y,a){var M=mco(x,y,a,1);L.poly(M([6,-2.6,11,-2.6,11,-1.2,6,-1.2]),MET,4,{});L.poly(M([6,1.2,11,1.2,11,2.6,6,2.6]),MET,4,{});L.poly(M([0,-2.4,3,-4.4,7,-4.4,7,4.4,3,4.4,0,2.4]),BLA,3,{});L.ln(M([4,3.2,6,3.2]),BLA,1,{})}
/* descarga del láser: lengua de luz con orilla rota. a rumbo, lg largo, an ancho, f alterna las lenguas para que hierva */
function descarga(L,x,y,a,RP,f,lg,an){var t0=RP===CIA?2:3,M=mco(x,y,a,1),o={fx:1,li:-1},j=f%2;function P(p){return M(p.map(function(v,i){return i%2?v*an*(j?-1:1):v*lg}))}
 L.poly(P([-.1,-.32,.12,-.44,.3,-.78,.3,-.52,.56,-.82,.5,-.5,.84,-.62,.72,-.3,1.02,-.24,.84,-.06,1.12,.1,.82,.16,.94,.46,.68,.34,.66,.72,.46,.46,.34,.86,.24,.5,.1,.4,-.1,.32]),RP,t0,o);
 L.poly(P([-.1,-.26,.16,-.36,.33,-.52,.34,-.36,.56,-.5,.53,-.31,.76,-.32,.66,-.16,.9,-.1,.76,.02,.98,.08,.74,.12,.76,.28,.58,.22,.52,.44,.4,.3,.3,.5,.2,.34,-.1,.26]),RP,4,o);
 L.poly(P([-.1,-.18,.2,-.24,.46,-.2,.66,-.08,.88,.05,.62,.12,.4,.2,.16,.22,-.1,.18]),RP,5,o);
 /* astillas de luz que se sueltan */
 [[.72,-.86,.14],[1.0,-.5,.12],[1.06,.36,.12],[.86,.78,.12],[.5,.98,.1]].forEach(function(e,i){if((i+j)%2&&an<30)return;L.poly(P([e[0],e[1],e[0]+e[2]*.6,e[1]+.02*(e[1]<0?-1:1)-.05,e[0]+e[2]*1.3,e[1]*1.1,e[0]+e[2]*.5,e[1]+.07]),RP,4,o)})}
function base1(w){var b=sin(w),c=cos(w),d=sin(w-.9);return{w:w,ti:{x:91+d*.6,y:112+b*1.4,a:-.27},HN:[101,149],KN:[133,176],AN:[101,209],HF:[117,146],KF:[160,168],AF:[151,206],fN:0,fF:.3,
 SN:[93,98],EN:[121,140],WN:[136,96],aN:-.5,mN:'perilla',eN:1,kN:.95,SF:[114,96],EF:[162,142],WF:[219,124],aF:-1.0,
 tv:{x:180,y:79+c*1.2,yaw:.56,pit:.3,rol:-.2+b*.02,k:1,w:80,h:60,d:44},cu:[-.35,44,0],ya:[-46,-82],yg:0,
 pl:{x:239,y:87,r:22,a:.12,sq:.6},v:-.25+b*.2,per:b*.5,or:[-2.25,33,-.8,30],
 g:{oi:{x:-14,y:-4,w:20,h:19,ar:[.1,.0],ab:[0,.08],mx:.85,my:.1},od:{x:14.5,y:-2,w:17,h:15,ar:[.36,.36],ab:[.16,.05],mx:.85,my:.1,pu:.5},ci:{x:-15,y:-18.6,w:18,a:-.2,c:2.6},cd:{x:15.4,y:-9.4,w:19,a:.1},bo:[-15,14,-9,14,-7,11.6,-3.6,17.4,0,11.4,3,16,7,12.4,12,11.6,17,8.6,19.4,4.6]}}}
/* las claves se escriben en absoluto y se guardan como diferencia contra el reposo */
function dif(a,b){if(b==null)return b;if(typeof b==="string"||typeof b==="boolean"||a==null||typeof a==="string")return b;if(typeof b==="number")return b-a;if(Array.isArray(b))return b.map(function(v,i){return dif(a[i],v)});var r={},k;for(k in b)r[k]=dif(a[k],b[k]);return r}
var B1=base1(0);
/* pose del golpe ya aprobada, guardada como diferencia completa */
var A1=dif(B1,{ti:{x:90,y:122,a:.46},HN:[74,149],KN:[52,181],AN:[27,206],fN:.46,HF:[94,151],KF:[138,163],AF:[151,209],fF:0,
  SN:[86,103],EN:[60,120],WN:[43,103],aN:-2.75,mN:"abierta",eN:-1,kN:1.08,SF:[112,102],EF:[132,152],WF:[172,152],aF:-.5,
  tv:{x:190,y:76,yaw:.74,pit:.2,rol:-.1,k:1.08,d:36},cu:[-.34,27,.72],ya:[-46,-64],yg:-.8,pl:{x:197,y:144,r:22,a:.2,sq:.5},v:-2.1,or:[-2.8,33,-2.35,32],
  g:{oi:{x:-15,y:-10,w:21,h:16,ar:[.05,.5],ab:[0,0],mx:.7,my:.2},od:{x:14,y:-10,w:19,h:16,ar:[.5,.05],ab:[0,0],mx:.5,my:.2},ci:{x:-15,y:-19,w:22,a:.42,c:0},cd:{x:14,y:-19,w:20,a:-.4,c:0},ba:{x:0,y:12,w:40,h:22,lz:1,ce:2}}});
/* gestos de la pantalla, como diferencia */
var C1={enojo:dif(B1.g,{oi:{x:-14,y:-5,w:20,h:17,ar:[.05,.45],ab:[.05,.05],mx:.7,my:.3},od:{x:14.5,y:-5,w:18,h:17,ar:[.45,.05],ab:[.05,.05],mx:.6,my:.3},ci:{x:-14,y:-16,w:21,a:.4,c:0},cd:{x:14.5,y:-16,w:20,a:-.4,c:0},bo:[-13,13,-10,16,-6,12,-2.5,16,1,12,4.5,16,8,12,12,16,14,13,16,12]}),
 aprieta:dif(B1.g,{oi:{x:-13,y:-5,w:19,h:14,ar:[.4,.6],ab:[.2,.2],mx:.4,my:0},od:{x:14,y:-5,w:18,h:14,ar:[.6,.4],ab:[.2,.2],mx:.4,my:0},ci:{x:-13,y:-12,w:21,a:.36,c:0},cd:{x:14,y:-12,w:20,a:-.36,c:0},ba:{x:1,y:13,w:15,h:9,lz:1,ce:0}}),
 susto:dif(B1.g,{oi:{x:-14,y:-3,w:21,h:24,ar:[0,0],ab:[0,0],mx:.2,my:0,pu:.3},od:{x:14,y:-3,w:21,h:24,ar:[0,0],ab:[0,0],mx:.2,my:0,pu:.3},ci:{x:-15,y:-20.5,w:15,a:-.25,c:2},cd:{x:15,y:-20.5,w:15,a:.25,c:2},ba:{x:1,y:17,w:13,h:10,ce:0}}),
 dolor:dif(B1.g,{oi:{x:-14,y:-4,do:1},od:{x:14,y:-4,do:-1},ci:{x:-14,y:-17,w:16,a:.3,c:0},cd:{x:14,y:-17,w:16,a:-.3,c:0},ba:{x:1,y:14,w:26,h:12,di:4,db:0,ce:2,ld:.4}}),
 risa:dif(B1.g,{oi:{x:-14,y:-4,f:1,w:18},od:{x:14,y:-4,f:1,w:18},ci:{x:-14,y:-15,w:16,a:-.2,c:2},cd:{x:14,y:-15,w:16,a:.2,c:2},ba:{x:1,y:12,w:32,h:18,ce:4,di:0}}),
 grita:dif(B1.g,{oi:{x:-14,y:-6,w:20,h:19,ar:[.0,.2],ab:[0,0],mx:.2,my:-.8,pu:.36},od:{x:14,y:-6,w:19,h:19,ar:[.2,.0],ab:[0,0],mx:.2,my:-.8,pu:.36},ci:{x:-14,y:-19,w:18,a:.1,c:1},cd:{x:14,y:-19,w:18,a:-.1,c:1},ba:{x:0,y:14,w:30,h:18,di:5,db:0,ce:3,ld:.36}})};
/* murmullo: la línea de la boca vibra como osciloscopio, sin perder la sonrisa de lado */
function murmura(k,s){var b=B1.g.bo.slice(),y=[14,14,11.6,17.4,11.4,16,12.4,11.6,8.6,4.6],m=[14,14,13.8,13.9,13.4,13.2,12.6,11.4,8.6,4.6];for(var i=0;i<10;i++)b[i*2+1]=m[i]+(y[i]-m[i])*(i<7?k*(.6+hh(i,s,2)*.9)*(hh(s,i,4)>.75?-1:1):1);return b}
var LG=(function(){var b=B1;return{fN:dist(b.HN,b.KN),tN:dist(b.KN,b.AN),fF:dist(b.HF,b.KF),tF:dist(b.KF,b.AF),bN:dist(b.SN,b.EN),aN:dist(b.EN,b.WN),bF:dist(b.SF,b.EF),aF:dist(b.EF,b.WF),sN:lado_(b.SN,b.EN,b.WN),sF:lado_(b.SF,b.EF,b.WF),kN:lado_(b.HN,b.KN,b.AN),kF:lado_(b.HF,b.KF,b.AF)}})();
/* CONTROLES → pose. dx,dy,da cuerpo · tx,ty,tr,tw,tp tele (respecto al cuerpo) · nl suelta la mano de la perilla hacia wn, na giro · fl suelta la del plato hacia wf, pr giro de la mano al plato, pa hacia dónde ve el plato
   an,af pies · fn,ff su giro · v viento · o1,o2 orejas · yx,yy,yg antena · c1,c2 cuello · g gesto · A golpe aprobado · oy todo el cuerpo */
function ctl1(E,c,s){var z=c,t0=[E.ti.x,E.ti.y],k,da=z.da||0,dx=z.dx||0,dy=z.dy||0;s=s||c;["HN","HF","SN","SF"].forEach(function(k){E[k]=gira(E[k],t0,da,dx,dy)});E.ti.x+=dx;E.ti.y+=dy;E.ti.a+=da;
 var T=E.tv,o=[T.x,T.y],n=[T.x+dx+(z.tx||0),T.y+dy+(z.ty||0)],tr=z.tr||0;function con(p){return gira(p,o,-tr,n[0]-o[0],n[1]-o[1])}
 var hN=con(E.WN),hF=con(E.WF),dp=[E.pl.x-E.WF[0],E.pl.y-E.WF[1]];T.x=n[0];T.y=n[1];T.rol+=tr;T.yaw+=z.tw||0;T.pit+=z.tp||0;T.k+=z.tk||0;
 E.WN=z.wn?m2(hN,z.wn,z.nl||0):hN;E.WF=z.wf?m2(hF,z.wf,z.fl||0):hF;var q=gira([E.WF[0]+dp[0],E.WF[1]+dp[1]],E.WF,(z.pr||0)-tr*(1-(z.fl||0)));E.pl.x=q[0];E.pl.y=q[1];E.pl.a+=(z.pa||0)-tr*(1-(z.fl||0));E.pl.sq+=z.ps||0;E.aN+=(z.na||0)-tr*(1-(z.nl||0));E.aF+=(z.pr||0)-tr*(1-(z.fl||0));
 if(z.mN)E.mN=z.mN;if(z.eN)E.eN=z.eN;if(z.an)E.AN=[E.AN[0]+z.an[0],E.AN[1]+z.an[1]];if(z.af)E.AF=[E.AF[0]+z.af[0],E.AF[1]+z.af[1]];E.fN+=z.fn||0;E.fF+=z.ff||0;
 E.v+=s.v||0;E.or=[E.or[0]+(s.o1||0),E.or[1]*(1-(z.oc||0)),E.or[2]+(s.o2||0),E.or[3]*(1-(z.oc||0))];E.ya=[E.ya[0]+(s.yx||0),E.ya[1]+(s.yy||0)];E.yg+=s.yg||0;E.cu=[E.cu[0]+(z.c1||0),E.cu[1]+(z.c3||0),E.cu[2]+(z.c2||0)];
 var tN=[E.AN[0],E.AN[1]],tF=[E.AF[0],E.AF[1]];E.KN=ik(E.HN,tN,LG.fN,LG.tN,LG.kN);E.KF=ik(E.HF,tF,LG.fF,LG.tF,LG.kF);E.EN=ik(E.SN,E.WN,LG.bN,LG.aN,(z.dn||0)>.5?-LG.sN:LG.sN);E.EF=ik(E.SF,E.WF,LG.bF,LG.aF,(z.df||0)>.5?-LG.sF:LG.sF);
 if(z.g)E.g=suma(E.g,z.g);if(z.A)E=suma(E,mezcla({},A1,z.A));if(z.A>.02&&z.A<.6)E.mN="abierta";
 if(E.g.ba&&(E.g.ba.w<7||E.g.ba.h<4))E.g.ba=null;E.c=z;return E}
var D1={};
var ANT1={dx:-10,dy:8,da:-.17,tx:-24,ty:12,tr:.36,tw:-.12,tp:-.2,g:C1.aprieta,v:.8,o1:.35,o2:.3,yx:5,yy:6,an:[-6,0],c3:-6};
D1.idle={f:function(c,f,n,w,E){var bl=[0,0,0,0,0,0,0,.5,1,.4,0,0][f];c.g=dif({},{});E.g.bo=murmura([1,.5,.9,1.2,.4,.2,.3,.8,1.1,.6,.3,.7][f],f+3);if(f===0)E.g.bo=B1.g.bo.slice();
  var mi=[.85,.85,.9,.9,.6,-.5,-.7,-.5,.2,.7,.85,.85][f];E.g.oi.mx=E.g.od.mx=mi;E.g.oi.my=E.g.od.my=[.1,.1,.1,0,0,.2,.2,.2,.1,.1,.1,.1][f];if(bl){E.g.oi.ar=[mx(E.g.oi.ar[0],bl*.62),bl*.6];E.g.oi.ab=[bl*.36,bl*.36];E.g.od.ar=[mz(.36,.62,bl),mz(.36,.62,bl)];E.g.od.ab=[bl*.34,bl*.34]}
  E.g.ci.y+=[0,0,-.8,-1.4,-.6,.6,1,1.6,2.4,1.2,0,0][f];E.g.cd.a+=[0,0,0,-.1,-.1,0,.1,.1,0,0,0,0][f];
  c.tx=2*sin(w-.4)+2*sin(.4);c.ty=1.4*sin(w);c.tr=-.035*sin(w);c.na=.16*sin(w*2)*-1;c.pr=.05*sin(w-1)+.05*sin(1);c.o1=.05*sin(w*2);c.o2=-.06*sin(w*2-.8)-.06*sin(.8)}};
D1.run={f:function(c,f,n,w,E){function pie(p){/* apoyo atrás y alza al frente */var u=md(p,1);if(u<.55){var t=u/.55;return[mz(24,-24,t),0,mx(0,t-.7)*1.3]}t=(u-.55)/.45;return[mz(-24,24,t),-sin(t*PI)*17,mz(.4,-.35,t)]}
  var a=pie(f/n),b=pie(f/n+.5);c.an=[a[0]+4,a[1]];c.af=[b[0]-8,b[1]];c.fn=a[2];c.ff=b[2]-.3;c.dy=3-3.2*cos(w*2);c.da=.14+.03*sin(w*2);c.dx=-1;c.tx=2+2*sin(w*2-1);c.ty=2.4*sin(w*2-1.4);c.tr=.05*sin(w*2-.6)+.04;c.v=-.75+.3*sin(w*2-1.6);c.o1=-.25+.12*sin(w*2-1.8);c.o2=-.22+.14*sin(w*2-2);c.yx=-4;c.yg=-.14+.05*sin(w*2-1.5);
  c.g=C1.enojo;c.g=dif(B1.g,{oi:{mx:.9,my:.1},od:{mx:.9,my:.1}});E.g.bo=murmura(f%3?.9:.3,f)}};
D1.tele={k:[[0,{}],[3,ANT1,"o"],[7,ANT1]],f:function(c,f){if(f>2){var t=tiembla(f,1.6);c.tx+=t[0];c.ty+=t[1];c.dx+=t[1]*.4;c.o1+=.12*(f%2?1:-1);c.o2+=.12*(f%2?-1:1);c.carga=(f%4)/4+.05}}};
D1.ata={k:[[0,{}],[2,ANT1,"o"],[3.1,{A:.5,dx:-4,ty:6,tr:.12,v:1}],[4,{A:.92,tx:6,v:.6}],[5,{A:1}],[6,{A:1,dx:-2,tx:-3,ty:-2,tr:.04}],[8,{A:.34,dx:-6,dy:2,ty:3,tr:.14,v:-.4},"o"],[9.6,{A:.05,tx:-4,ty:4,tr:.05,v:.35}],[11.6,{}]],
 f:function(c,f,n,w,E){c.lz=[0,0,0,0,0,1,1,.5,0,0,0,0][f];if(f===3||f===4)E.est=1}};
D1.atb={k:[[0,{}],[2.3,{dx:-8,dy:2,da:-.2,tx:2,ty:2,tr:.16,tp:-.15,fl:1,wf:[150,72],pr:-.35,pa:-.9,df:0,g:C1.enojo,v:.9,o1:.3,o2:.2,an:[-4,0]},"o"],[3.5,{dx:4,dy:8,da:.2,tx:2,ty:4,fl:1,wf:[204,92],pr:.6,pa:.4,g:C1.enojo,v:.6}],[4.5,{dx:9,dy:20,da:.36,tx:-8,ty:14,tr:-.14,tp:.1,fl:1,wf:[200,172],pr:2.0,pa:1.32,ps:-.1,g:C1.enojo,v:-1.2,o1:-.3,o2:-.3,af:[10,3],ff:-.3},"i"],[6.4,{dx:9,dy:21,da:.36,tx:-8,ty:15,tr:-.14,tp:.1,fl:1,wf:[200,173],pr:2.0,pa:1.32,ps:-.1,g:C1.enojo,v:-.9,af:[10,3],ff:-.3}],[8.6,{dx:2,dy:6,da:.08,tx:-4,ty:4,fl:.6,wf:[186,150],pr:.5,pa:.3,v:.4}],[11.6,{}]],
 f:function(c,f){if(f>=5&&f<=9)c.on=[.34,.55,.75,.92,1.1][f-5]}};
D1.esp=(function(){var P={dx:4,dy:-7,da:.1,tx:-18,ty:-2,tr:.34,tp:-.5,tw:-.12,fl:1,wf:[205,88],pr:.05,pa:-1.45,nl:1,wn:[52,92],na:-1.3,mN:"abierta",eN:-1,g:C1.grita,v:.6,o1:.2,o2:-.2,fn:.26,an:[0,-1],ff:.06,yx:-2,c3:-4};return{k:[[0,{}],[1.6,{dy:9,da:-.06,tx:-6,ty:8,v:-.4,fl:.3,wf:[205,130],nl:.4,wn:[100,130],mN:"abierta",eN:-1,g:C1.aprieta},"o"],[3.6,P,"x"],[8.4,P],[11.6,{},"io"]],
 f:function(c,f){if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.dy+=1.6*sin(u);c.ty+=1.6*sin(u-.6);c.pa+=.12*sin(u);c.na+=.2*sin(u);c.o1+=.16*sin(u*1);c.o2-=.16*sin(u);c.senal=(f-4)/5}}}})();
D1.tired=(function(){var P={dx:4,dy:20,da:.38,tx:-22,ty:62,tr:-.22,tp:.2,tw:-.1,nl:1,wn:[116,186],na:1.9,mN:"abierta",eN:1,fl:1,wf:[198,188],pr:.75,pa:.6,v:.3,o1:-.5,o2:.55,yx:14,yy:10,yg:.25,an:[-6,0],af:[10,3],ff:-.3,c1:.5,c3:4,tvm:"barras"};return{k:[[0,P],[9,P]],f:function(c,f,n,w){c.dy+=2.4*sin(w);c.ty+=1.8*sin(w-.8);c.da+=.02*sin(w);c.tr+=.03*sin(w-.8);c.wn=[116,186+1.4*sin(w-1)];c.o1-=.08*sin(w-1.4);c.o2+=.08*sin(w-1.4);c.v+=.1*sin(w-1)}}})();
D1.hit={k:[[-1,{}],[0,{dx:-9,dy:2,da:-.24,tx:-16,ty:-6,tr:.4,tw:-.2,v:1.7,o1:.5,o2:.5,yg:.2,g:C1.dolor,an:[-3,0],ff:-.2}],[1,{dx:-11,dy:4,da:-.26,tx:-20,ty:-2,tr:.44,tw:-.2,v:1.9,o1:-.4,o2:-.3,yg:.24,g:C1.dolor,an:[-4,0]}],[3.8,{},"io"]],f:function(c,f){if(f===0)c.tvm="nieve"}};
D1.burla={k:[[0,{}],[2,{dx:3,dy:4,da:.1,tx:1,ty:4,tr:-.06,tw:.1,nl:1,wn:[134,114],na:-.1,mN:"abierta",eN:-1,g:dif(B1.g,{oi:{mx:1,ar:[.3,.3]},ci:{y:-16}}),v:-.3},"x"],[4,{dx:3,dy:4,da:.1,tx:1,ty:5,tr:-.06,tw:.1,nl:1,wn:[134,114],na:-.1,mN:"abierta",eN:-1,g:dif(B1.g,{oi:{mx:1,ar:[.3,.3]},ci:{y:-16}}),v:-.1}],[5.4,{dx:-7,dy:0,da:-.16,tx:-10,ty:-2,tr:.26,nl:1,wn:[150,150],na:.55,mN:"senala",g:C1.risa,v:.7,o1:.2,o2:.2},"x"],[9.6,{dx:-7,dy:2,da:-.14,tx:-10,ty:0,tr:.24,nl:1,wn:[150,150],na:.55,mN:"senala",g:C1.risa,v:.6}],[11.7,{}]],
 f:function(c,f,n,w,E){if(f>=5&&f<=9){var b=f%2?-3.4:2;c.ty+=b;c.dy+=b*-.5;c.tr+=f%2?.05:-.03;c.wn=[150+(f%2?3:0),150-(f%2?2:0)];c.o1+=f%2?.14:-.1;c.o2+=f%2?-.14:.1}else E.g.bo=murmura(f%2?1.3:.5,f)}};
D1.entra={f:function(c,f,n,w,E){var q=[[-128,46],[-52,46],[0,49],[-9,46],[0,46],[0,18],[0,-9],[0,5],[0,-2],[0,1],[0,0],[0,0],[0,0],[0,0]][f];c.oy=q[0];c.dy=q[1];c.da=[.5,.3,.27,.2,.27,.1,-.04,.04,0,0,0,0,0,0][f];
  c.sinP=f<5;c.sinB=f<8;c.sinT=f<5;c.v=[-2.2,-2,1.2,-1,.4,1.4,1.6,.4,-.4,.2,0,0,0,0][f];c.yg=[0,0,.2,-.2,.1,0,0,0,0,0,0,0,0,0][f];
  c.an=[0,0];c.af=[0,0];var t=[0,0,0,0,0,[-70,-18,.5],[-52,-14,.42],[-8,-6,-.1],[8,2,-.2],[2,3,.05],[-2,0,.03],[0,0,0],[0,0,0],[0,0,0]][f];if(t){c.tx=t[0];c.ty=t[1];c.tr=t[2]}
  if(f===8){c.nl=1;c.wn=[120,60];c.mN="abierta";c.na=-1;c.fl=.6;c.wf=[190,40]}if(f===9){c.nl=.35;c.wn=[130,70];c.fl=.2;c.wf=[200,60]}
  c.tvm=f<8?"off":f===8?"punto":f===9?"linea":f===10?"nieve":"cara";c.tvt=f===8?1:.9;if(f===11)c.g=C1.susto;if(f===12){E.g.od.f=1;E.g.od.ar=[0,0]}c.o1=[0,0,0,0,0,.4,-.3,.2,-.1,.1,0,0,0,0][f];c.o2=-c.o1;
  if(f===2||f===3||f===4)c.pol=[.1,.45,.85][f-2];if(f===5||f===6)c.pol2=[.15,.6][f-5];if(f<2)c.cae=1}};
D1.ko={k:[[-1,{}],[0,{dx:-10,da:-.22,tx:-14,ty:-6,tr:.4,v:1.6,g:C1.dolor,o1:.4,o2:.4}],[2,{dx:4,dy:4,da:.12,tx:-6,ty:12,tr:-.2,v:-.8,g:C1.susto}],[3.6,{dx:-6,dy:10,da:-.1,tx:-14,ty:20,tr:.24,v:.8,g:C1.susto,nl:1,wn:[110,150],na:1,mN:"abierta",fl:1,wf:[200,140],pr:.4}],[5.4,{dx:-4,dy:46,da:.12,tx:0,ty:56,tr:-.16,nl:1,wn:[64,196],na:2.6,mN:"abierta",eN:-1,fl:1,wf:[204,194],pr:1.0,pa:.7,v:-1.4,an:[22,0],af:[14,3],ff:-.3,c3:-8,c1:.3,o1:-.4,o2:.5},"i"],[6.4,{dx:-4,dy:44,da:.1,tx:2,ty:48,tr:-.08,nl:1,wn:[64,190],na:2.6,mN:"abierta",eN:-1,fl:1,wf:[201,197],pr:1.1,pa:.9,v:.6,an:[26,0],af:[16,3],ff:-.3,c3:-8,c1:.3,o1:.3,o2:.2}],[7.4,{dx:-4,dy:47,da:.14,tx:2,ty:57,tr:-.1,nl:1,wn:[62,192],na:2.6,mN:"abierta",eN:-1,fl:1,wf:[201,198],pr:1.2,pa:1,v:.25,an:[26,0],af:[16,3],ff:-.3,c3:-10,c1:.3,o1:-.5,o2:.6,yx:8,yg:.2}],[11,{dx:-4,dy:47,da:.16,tx:2,ty:57,tr:-.1,nl:1,wn:[62,192],na:2.6,mN:"abierta",eN:-1,fl:1,wf:[201,198],pr:1.2,pa:1,v:.25,an:[26,0],af:[16,3],ff:-.3,c3:-10,c1:.3,o1:-.55,o2:.7,yx:8,yg:.2}]],
 f:function(c,f){c.tvm=["nieve","cara","cara","cara","cara","nieve","nieve","linea","linea","punto","punto","punto"][f];c.tvt=[0,0,0,0,0,0,0,.95,.45,1.2,.8,.4][f];if(f===5||f===6)c.pol2=[.15,.55][f-5];c.calc=f>=7?mn(1,(f-6)/3):0}};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st]||{},c=K.k?claves(f,K.k):{},s=K.k?claves(f-1.2,K.k):null,q={};for(var k in c)q[k]=c[k];if(K.f)K.f(q,f,n,w,E);if(s&&(st==="tele"||st==="hit"||st==="tired"||st==="ko"&&f<2))s=null;if(s){var s2={};["v","o1","o2","yx","yy","yg"].forEach(function(k){s2[k]=(s[k]||0)+((q[k]||0)-(c[k]||0))});s=s2}E=ctl1(E,q,s||q);E.st=st;return E}
function fase1(st,f,n){var L=new Lz(264,232),J=pose1(st,f,n),c=J.c;L.oy=c.oy||0;L.ox=-2;var M=mco(J.ti.x,J.ti.y,J.ti.a,1),W=26,Hh=28,q,i;
 if(J.est){var tx_=J.tv.x,ty_=J.tv.y;[[-14,3],[4,2],[20,3]].forEach(function(e,i){cinta(L,[tx_-(f===3?92:120)+i*9,ty_+e[0]+(f===3?16:4),.6,tx_-70+i*6,ty_+e[0]-6+(f===3?6:0),4.6-i*.5,tx_-30,ty_+e[0],7],CIA,e[1],1)})}
 if(c.cae)[[74,-30,34],[92,-44,40],[110,-34,30]].forEach(function(e){L.poly([J.ti.x-91+e[0]-1.5,J.ti.y+e[1],J.ti.x-91+e[0],J.ti.y+e[1]-e[2],J.ti.x-91+e[0]+1.5,J.ti.y+e[1]],CEL,3,{fx:1,li:-1})});
 /* atrás: antena de azotea con el tendedero */
 var a0=M([-10,-10]),mt=J.ya?[a0[0]+J.ya[0],a0[1]+J.ya[1]]:M([-37,-92]);mt[0]=mx(27+mx(0,-J.v)*5,mt[0]);mt[1]=mx(24-(c.oy||0)*0,mt[1]);yagi(L,a0[0],a0[1],mt[0],mt[1],(J.yg||0)+J.ti.a+.1,46,{});
 var yb=(J.yg||0)+J.ti.a+.1,c0=[mt[0]-cos(yb)*19,mt[1]-sin(yb)*19+1],c1=M([-10,-46]),sg=13;function cu(u){return[mz(c0[0],c1[0],u),mz(c0[1],c1[1],u)+sin(u*PI)*sg*(1-ab(J.v)*.4)]}
 var cp=[];for(i=0;i<=8;i++){q=cu(i/8);cp.push(q[0],q[1])}
 (c.calc?[]:[["calceta",.14,1.05]]).concat([["playera",.5,1.12],["calzon",.94,1.1]]).forEach(function(e,i){q=cu(e[1]);prenda(L,e[0],q[0],q[1],J.v,e[2],i*1.7+J.w)});L.ln(cp,BLA,3,{sp:1});
 /* pierna y brazo de allá */
 if(!c.sinP){pata(L,J.HF,J.KF,J.AF,6.2,5.4,{b:-1,c0:1,pf:0,n1:3,n2:4});block(L,J.AF[0],J.AF[1]+15,J.fF,.92,-1)}
 if(!c.sinB){telesc(L,J.SF,J.EF,4.6,4,2,{b:-1});telesc(L,J.EF,J.WF,3.8,3,3,{b:-1});gozne(L,J.EF[0],J.EF[1],5,MET);
 /* plato en la oreja */
 var pl=J.pl;barra(L,J.WF[0]+2,J.WF[1],pl.x-6,pl.y+8,3,MET,[4,3,1]);platoP(L,pl.x,pl.y,pl.r,pl.a,pl.sq,{fo:15,so:[2,3,1]});guante(L,J.WF[0],J.WF[1],J.aF,"agarra",1,.9)}
 /* cuello */
 var tv=J.tv;if(!c.sinT){var V=camara(tv),nb=V(0,-4,-tv.d*.5-14),nk=M([0,-Hh-6]),cu1=[nk[0]+cos(-PI/2+J.cu[0])*J.cu[1],nk[1]+sin(-PI/2+J.cu[0])*J.cu[1]],cu2=[mz(cu1[0],nb[0],.5)+6,mn(cu1[1],nb[1])-18*(1-J.cu[2])];
 poliducto(L,[nk[0],nk[1],7.4,cu1[0],cu1[1],6.8,cu2[0],cu2[1],6.4,nb[0],nb[1],6]);
 /* coaxial: de la tele a la panza, y uno que cuelga con su clavija */
 q=V(-tv.w*.3,-tv.h*.36,-tv.d*.8);var tp=M([16,-Hh+4]);cable(L,[q[0],q[1],mz(q[0],tp[0],.35),mz(q[1],tp[1],.5)+20+J.v*4,mz(q[0],tp[0],.75),mz(q[1],tp[1],.8)+14+J.v*3,tp[0],tp[1]],1.5)}
 var k0=M([-14,Hh+6]),kv=J.v*14,ku=1-mn(.6,mx(0,ab(J.v)-.4)*.26),pi=c.cae?999:221,ye=k0[1]+54*ku,so=mx(0,ye-pi);function ky(y){return mn(pi,y)}cable(L,[k0[0],k0[1],k0[0]-10+kv*.3-so*.2,ky(k0[1]+22*ku),k0[0]-6+kv*.7-so*.45,ky(k0[1]+42*ku),k0[0]-11+kv-so*.7,ky(ye)],1.6);clavija(L,k0[0]-11+kv-so*.7,so>6?ky(ye+1):mn(ye+1,c.cae?999:213),so>6?PI:1.9-mn(0,J.v+.3)*.5);
 /* base de fierro y panza */
 pelvis(L,M,W,Hh);
 tinaco(L,M,W,Hh,{});
 medidor(L,M,-7,9,.95,J.w,CIA);
 if(!c.sinP){pata(L,J.HN,J.KN,J.AN,7,6.4,{c0:0,pf:0,n1:3,n2:3});gozne(L,J.HN[0],J.HN[1],7,MET,{so:[1,2,1]});block(L,J.AN[0],J.AN[1]+15,J.fN,1.05,0)}
 /* tele */
 if(!c.sinT){var G=tele(L,{x:tv.x,y:tv.y,yaw:tv.yaw,pit:tv.pit,rol:tv.rol,k:tv.k,w:tv.w,h:tv.h,d:tv.d,D:330,per:J.per,RP:CIA});
 var g=J.g,V=G.V;if(!c.tvm||c.tvm==='cara'){ojo(L,G,g.oi);ojo(L,G,g.od);ceja(L,G,g.ci);ceja(L,G,g.cd);if(g.ba)bocaA(L,G,g.ba);else trazo(L,G,g.bo,1.3,{sp:0})}else modoTV(L,G,c.tvm,c.tvt==null?1:c.tvt,J.w);reflejo(L,G);
 if(c.carga)carga(L,G.Q(-3,2)[0],G.Q(-3,2)[1],54,c.carga,CIA,10,f);
 q=V(2,tv.h/2,-4);orejas(L,q[0],q[1],J.or[0],J.or[1],J.or[2],J.or[3],CIA,0);papelAlu(L,q[0]-3+cos(J.or[0])*J.or[1]*.62,q[1]+sin(J.or[0])*J.or[1]*.62,J.or[0]);
 if(c.calc){q=[V(2,tv.h/2,-4)[0]+3+cos(J.or[2])*J.or[3]*.6,V(2,tv.h/2,-4)[1]+sin(J.or[2])*J.or[3]*.6];prenda(L,'calceta',q[0],mz(q[1]-70,q[1]+2,c.calc),c.calc<1?.8:.1,1,1)}
 if(c.lz&&J.g.ba){q=G.Q(J.g.ba.x+4,J.g.ba.y);descarga(L,q[0],q[1],.16,CIA,f,43*(.5+c.lz*.5),23*c.lz)}}
 /* brazo de acá con la perilla */
 if(!c.sinB){telesc(L,J.SN,J.EN,5,4.4,2,{so:[2,2,1]});telesc(L,J.EN,J.WN,4.2,3.4,3,{so:[2,2,1]});gozne(L,J.EN[0],J.EN[1],5.6,MET,{so:[1,2,1]});gozne(L,J.SN[0],J.SN[1],7,ROJ,{so:[1,2,1]});
 guante(L,J.WN[0],J.WN[1],J.aN,J.mN,J.eN<0?-1:1,mx(.8,J.kN))}
 if(c.on)ondas(L,204,213,56,mn(1,c.on),CIA,.25);if(c.senal!=null)senal(L,J.pl.x,J.pl.y,J.pl.a,14,36,c.senal,CIA,3);
 if(c.pol!=null)polvo(L,92,222,46,c.pol,9);if(c.pol2!=null)polvo(L,128,223,70,c.pol2,9);
 neon(L,[[96,92,128,150],[120,150,150,196],[150,150,176,212],[230,60,262,112],[104,200,122,226]],NEO,5);
 return L}
/* ═════════ 06 · FASE 2 · SEÑAL AL CIEN ═════════ */
/* GAJO del plato: pluma de lámina doblada por el nervio (media en luz, media en sombra), con su ojo de pavorreal en la punta */
function gajo(L,x,y,a,r0,r1,w,o){o=o||{};var M=mco(x,y,a,1),b=o.b||0,R=PAV,RL=o.RL||AMB,i,m=r0+(r1-r0)*.8;function e(s){return[r0,s*w*.3,r0+(r1-r0)*.5,s*w*.58,m,s*w,m+(r1-m)*.62,s*w*.82,r1,s*w*.3]}
 function rv(p){var o=[];for(var i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o}
 var up=luzN(sin(a),-cos(a))>luzN(-sin(a),cos(a))?-1:1,A1=e(-1),B1=e(1),g=L.poly(M(A1.concat(rv(B1))),R,1+b,{so:o.so}),C=up<0?A1:B1;
 L.poly(M(C.concat([r1,0,r0,0])),R,2+b+(o.lu||0),{en:g});
 /* nervio y costillas */
 for(i=0;i<3;i++){var u=r0+(r1-r0)*(.3+i*.2),v=w*(.3+.28*(.3+i*.2)/.5)*.98+(i===2?w*.12:0);v=mn(v,w*.98);L.ln(M([u-2,-v,u+1.6,0,u-2,v]),R,-1,{en:g,rel:1})}
 L.ln(M([r0,0,r1-w*1.1,0]),R,3+b+(o.lu||0),{en:g});
 /* orilla que recibe luz */
 L.ln(M(C.map(function(q,i){return i%2?q-(C===A1?-1:1)*.8:q-(i===8?.8:0)})),R,3+b+(o.hi||0),{en:g});
 /* ojo */
 var q=M([m-w*.02,0]),k=w*.62;L.ell(q[0],q[1],k,k,R,3+b,{li:0});L.ell(q[0],q[1],k*.74,k*.74,PLA,0,{li:-1});L.ell(q[0],q[1],k*.52,k*.52,RL,o.lz==null?3:o.lz,{li:-1});if(k>3)L.ell(q[0]-k*.14,q[1]-k*.16,k*.24,k*.24,RL,5,{li:-1});return g}
/* abanico de gajos: de a0 a a1, ab apertura 0..1 (cerrado los junta en am) */
function pavo(L,F,w){var n=F.n||9,i,or=[],am=(F.a0+F.a1)/2;for(i=0;i<n;i++)or.push(i);var gp=F.gp||0,NT=n-1+2*gp;or.sort(function(a,b){return ab(b-(n-1)/2)-ab(a-(n-1)/2)});
 or.forEach(function(i){var u=(i+(i>n*.3?gp:0)+(i>n*.6?gp:0))/NT,a=mz(am,mz(F.a0,F.a1,u),F.ab),r=F.r*(i%2?F.al||.9:1)*(1+sin(w+i*.8)*.015);gajo(L,F.x,F.y,a+sin(w+i*.7)*.012,F.r*.2,r,F.r*(i%2?.106:.128)*(F.an||1),{b:0,hi:i<n/2?1:0,lu:i>0&&i<n*.42?1:0,lz:F.lz&&F.lz[i],so:null})});L.ell(F.x,F.y,F.r*.24,F.r*.24,PAV,function(X,Y,A){return A.d>.72?(luzN(A.nx,A.ny)>0?4:2):A.d>.5?0:luzN(A.nx,A.ny)>-.2?2:1},{})}
/* pata de araña: fémur y tibia de grúa; el pie es un tabicón */
function pataA(L,P,o){o=o||{};var b=o.b||0,k=P.pk||1,kp=k*(P.pp||1),q={pf:o.pf==null?.5:o.pf,b:b,c0:o.c0||0,ca:1.05,nb:2,r:.23,cm:99,nt:o.n1,id:'femur'};var H=P.H,K=P.K,T=P.A;
 function m(A1,B1,u){return[mz(A1[0],B1[0],u),mz(A1[1],B1[1],u)]}var a=m(H,K,.3),c=m(H,K,.8);
 function pie(){var z=mv([0,16*kp],T[0],T[1],P.f||0);block(L,z[0],z[1],P.f||0,1.02*kp,b)}if(!P.pp)pie();
 var a2=m(K,T,.16),c2=m(K,T,.6),q2={};for(var i in q)q2[i]=q[i];q2.pf=-q.pf;q2.c0=q.c0+1;q2.nt=o.n2;q2.id='tibia';
 torre(L,[K[0],K[1],3.4*k,a2[0],a2[1],8*k,c2[0],c2[1],5.8*kp,T[0],T[1],2.6*kp],q2);if(P.pp)pie();
 torre(L,[H[0],H[1],3.6*k,a[0],a[1],8*k,c[0],c[1],8*k,K[0],K[1],4*k],q);
 gozne(L,K[0],K[1],8.4*k,b<0?PLA:MET,{so:[1,2,1]});var g=N2(T[0]-K[0],T[1]-K[1]);if(b===0)L.ell(K[0],K[1],2,2,AMB,4,{li:-1})}
/* qué ojos del plato están prendidos: la señal corre de un lado al otro */
function barre(n,w,k){var r=[],c=((w/TAU*1+.3)%1)*(n+3)-1.5;for(var i=0;i<n;i++){var d=ab(i-c);r.push(d<.8?4:d<1.9?3:2)}return r}
function base2(w){var b=sin(w),c=cos(w),d=sin(w-.9);return{w:w,hub:{x:126,y:152+b*1.2,a:-.07},
 F:{x:122,y:112+b,a0:-3.62,a1:-.2,ab:1,r:106,n:11,al:.9,gp:0,an:1},
 P:{NI:{H:[102,157],K:[42,112+b],A:[24,206],f:0,pk:1},FI:{H:[110,150],K:[78,124+b],A:[70,193],f:0,pk:.84},FD:{H:[146,150],K:[190,122+b],A:[194,196],f:0,pk:.88},ND:{H:[159,162],K:[215,113+b*1.4],A:[232,165+b*2.4],f:.32+b*.04,pk:1,pp:1.3}},
 T:[{x:139+d*1.2,y:42+b*1.6,yaw:.52,pit:.1,rol:-.17},{x:121+d*.8,y:74+b*1.5,yaw:.34,pit:.1,rol:.09},{x:132,y:114+b*1.3,yaw:.44,pit:.18,rol:-.08}],
 or:[-2.7,33,-.5,29],
 g:{ci:{x:-9,y:-1,w:16,a:.42,c:0,g:2.2},cd:{x:9,y:-1,w:16,a:-.42,c:0,g:2.2},oi:{x:-13.5,y:0,w:21,h:20,ar:[.0,.3],ab:[0,.05],mx:.75,my:.1,pu:.4},od:{x:13.5,y:0,w:19,h:19,ar:[.32,.0],ab:[.05,0],mx:.75,my:.1,pu:.4},ba:{x:0,y:0,w:52,h:22,lz:0,ce:5,di:6,db:5,ld:.5}}}}
var B2=base2(0);
/* golpe aprobado, como diferencia; en el latigazo el plato se abre en tres abanicos */
var A2=dif(B2,{hub:{x:104,y:156,a:.16},F:{x:112,y:122,a0:-4.05,a1:-1.3,ab:.94,r:108,al:.84,gp:1.5,an:.8},
 P:{NI:{H:[84,158],K:[40,116],A:[17,205]},FI:{H:[92,150],K:[62,130],A:[56,192]},FD:{H:[124,152],K:[166,146],A:[172,195]},ND:{H:[134,164],K:[196,160],A:[232,203],f:0,pp:1.12}},
 T:[{x:146,y:52,yaw:.62,pit:.05,rol:.14},{x:158,y:82,yaw:.66,pit:.12,rol:-.12},{x:178,y:120,yaw:.72,pit:.24,rol:-.2}],or:[-2.9,33,-2.5,34],nk:1,
 g:{ci:{a:.6,y:1},cd:{a:-.6,y:1},oi:{ar:[.05,.5],mx:.6,pu:.34},od:{ar:[.5,.05],mx:.6,pu:.34},ba:{x:0,y:1,w:54,h:28,lz:1,ce:0}}});
var C2={enojo:dif(B2.g,{ci:{a:.62,y:1},cd:{a:-.62,y:1},oi:{ar:[.05,.45],pu:.36},od:{ar:[.45,.05],pu:.36},ba:{h:22,w:54}}),
 aprieta:dif(B2.g,{ci:{a:.6,y:2},cd:{a:-.6,y:2},oi:{ar:[.4,.6],ab:[.15,.2],mx:.4},od:{ar:[.6,.4],ab:[.2,.15],mx:.4},ba:{w:26,h:13,di:0,db:0,ce:0,lz:1}}),
 dolor:dif(B2.g,{ci:{a:.7,y:0},cd:{a:-.7,y:0},oi:{do:1},od:{do:-1},ba:{w:40,h:18}}),
 susto:dif(B2.g,{ci:{a:-.3,y:-2},cd:{a:.3,y:-2},oi:{ar:[0,0],ab:[0,0],mx:.1,pu:.26,h:23},od:{ar:[0,0],ab:[0,0],mx:.1,pu:.26,h:23},ba:{w:24,h:22,di:0,db:0,ce:0}}),
 risa:dif(B2.g,{ci:{a:-.32,y:0},cd:{a:.32,y:0},oi:{f:1.4},od:{f:1.4},ba:{w:56,h:29,di:6,db:0,ce:8}}),
 grita:dif(B2.g,{ci:{a:.35,y:-2},cd:{a:-.35,y:-2},oi:{ar:[0,.12],my:-.7},od:{ar:[.12,0],my:-.7},ba:{w:58,h:31,ce:2}}),
 suenio:dif(B2.g,{ci:{a:-.25,y:2},cd:{a:.25,y:2},oi:{ar:[.62,.55],ab:[.05,.05],my:.4,mx:.2},od:{ar:[.55,.62],ab:[.05,.05],my:.4,mx:.2}})};
var LP=(function(){var r={},k;for(k in B2.P){var p=B2.P[k];r[k]=[dist(p.H,p.K),dist(p.K,p.A),lado_(p.H,p.K,p.A)]}return r})();
/* CONTROLES → pose. dx,dy,da panza · tl ladeo de la torre (las de arriba llegan tarde), tx,ty, tw,tp · t0,t1,t2 [x,y,giro] de cada tele · p0,p1 [x,y,giro,peso] lugar absoluto
   ni,fi,fd,nd [x,y,giro] de cada pie, np escala del pie alzado · fa gira el plato, fb lo abre o cierra, fr radio, fd2 lo recorre · A golpe aprobado */
function ctl2(E,c,s){var z=c,o=[126,140],da=z.da||0,dx=z.dx||0,dy=z.dy||0,k,i;s=s||c;E.hub.x+=dx;E.hub.y+=dy;E.hub.a+=da;
 [["NI",z.ni],["FI",z.fi],["FD",z.fd],["ND",z.nd]].forEach(function(e){var P=E.P[e[0]],d=e[1]||[0,0,0],l=LP[e[0]];P.H=gira(P.H,o,da,dx,dy);P.A=[P.A[0]+(d[0]||0),P.A[1]+(d[1]||0)];P.f+=d[2]||0;if(e[0]==="ND")P.pp+=z.np||0;var q=1-(e[0]==='NI'?z.ln||0:e[0]==='ND'?z.ld||0:0);P.K=ik(P.H,P.A,l[0]*q,l[1]*q,l[2])});
 var L=[s.tl||0,((s.tl||0)+(z.tl||0))/2,z.tl||0];E.T.forEach(function(T,i){var a=da+L[i],q=gira([T.x,T.y],o,a,dx+(z.tx||0),dy+(z.ty||0)),d=[z.t0,z.t1,z.t2][i]||[0,0,0];T.x=q[0]+(d[0]||0);T.y=q[1]+(d[1]||0);T.rol-=a+(d[2]||0);T.yaw+=z.tw||0;T.pit+=z.tp||0;var p=[z.p0,z.p1,z.p2][i];if(p&&p[3]){T.x=mz(T.x,p[0],p[3]);T.y=mz(T.y,p[1],p[3]);T.rol=mz(T.rol,p[2],p[3])}});
 E.or=[E.or[0]+(s.o1||0),E.or[1],E.or[2]+(s.o2||0),E.or[3]];var F=E.F;F.x+=dx+(z.fx||0);F.y+=dy+(z.fy||0);F.a0+=da+(s.fa||0);F.a1+=da+(s.fa||0);F.ab=mx(.02,F.ab+(s.fb||0));F.r+=s.fr||0;if(z.lzT)F.lz=z.lzT;
 if(z.g)E.g=suma(E.g,z.g);if(z.A)E=suma(E,mezcla({},A2,z.A));if(z.nk)E.nk=mx(E.nk||0,z.nk);E.c=z;return E}
var ANT2={dx:-10,dy:5,da:-.06,tl:-.2,tx:-4,ty:4,tp:-.1,nd:[-8,-14,-.1],fb:.07,fr:4,fa:.1,o1:.3,o2:.2,g:C2.aprieta},D2={};
function prende(n,f){var r=[];for(var i=0;i<n;i++)r.push(md(i+f,3)===0?4:md(i+f,3)===1?3:2);return r}
D2.idle={f:function(c,f,n,w,E){var bl=[0,0,0,0,.5,1,.5,0,0,0,0,0][f];E.g.oi.mx=E.g.od.mx=[.75,.75,.7,.3,.0,-.5,-.6,-.6,-.2,.4,.75,.75][f];if(bl){E.g.oi.ar=[bl*.5,mx(.3,bl*.52)];E.g.oi.ab=[bl*.42,bl*.42];E.g.od.ar=[mx(.32,bl*.52),bl*.5];E.g.od.ab=[bl*.42,bl*.42]}
  E.g.ci.a+=[0,0,.05,.1,0,-.1,-.15,-.1,0,.05,0,0][f];E.g.ba.h+=1.6*sin(w);E.g.ba.w+=1.2*sin(w);c.tl=.03*sin(w);c.fb=.03*sin(w-.6)+.03*sin(.6);c.t0=[2*sin(w-.5)+2*sin(.5),0,.05*sin(w)];c.t1=[-1.4*sin(w),0,-.03*sin(w)];c.o1=.07*sin(w*2);c.o2=-.07*sin(w*2);c.nd=[2*sin(w),2*sin(w),.06*sin(w*2)]}};
D2.run={f:function(c,f,n,w,E){function pie(p){var u=md(p,1),t;if(u<.56){t=u/.56;return[mz(15,-15,t),0,0]}t=(u-.56)/.44;return[mz(-15,15,t),-sin(t*PI)*17,-.22*sin(t*PI)]}var a=pie(f/n+.1),b=pie(f/n+.6);
  c.ni=[a[0]+10,a[1],a[2]];c.fd=[a[0]-2,a[1]*.8,a[2]];c.fi=[b[0]*.9,b[1]*.8,b[2]];c.nd=[b[0]-16,40+b[1],b[2]-.32];c.np=-.2;c.dy=2+2.4*cos(w*2);c.dx=2*sin(w*2);c.da=.03*sin(w);c.tl=.1+.04*sin(w*2-.8);c.t0=[1.6*sin(w*2-1.6),1.4*cos(w*2-1.2),.07*sin(w*2-1.2)];c.t1=[0,1.2*cos(w*2-.6),-.05*sin(w*2-.6)];
  c.fb=-.1+.06*sin(w*2-1.4);c.fa=-.1+.05*sin(w*2-1.2);c.o1=.16*sin(w*2-1.8);c.o2=.16*sin(w*2-1.8);c.g=dif(B2.g,{oi:{mx:.9},od:{mx:.9}});E.g.ba.h+=f%6<3?2:-1}};
D2.tele={k:[[0,{}],[3,ANT2,"o"],[7,ANT2]],f:function(c,f){if(f>2){var t=tiembla(f,1.5);c.tx+=t[0];c.t0=[t[1],t[0],.04*(f%2?1:-1)];c.t1=[-t[1],0,0];c.carga=(f%4)/4+.05;c.lzT=prende(11,f)}}};
D2.ata={k:[[0,{}],[2,ANT2,"o"],[3.1,{A:.45,tl:-.05}],[4,{A:.9}],[5,{A:1}],[6,{A:1,dx:-2,tx:-3}],[8,{A:.35,dx:-3,dy:3,tl:-.08},"o"],[9.6,{A:.06,tl:.05,dy:2}],[11.6,{}]],f:function(c,f){c.lz=[0,0,0,0,0,1,1,.5,0,0,0,0][f];if(f===3||f===4)c.est=1;if(f>1&&f<8)c.lzT=prende(11,f)}};
D2.atb={k:[[0,{}],[2.4,{dx:-9,dy:-3,da:-.09,tl:-.14,nd:[-14,-64,-.42],fb:.05,g:C2.grita,o1:.3},"o"],[3.4,{dx:0,dy:-5,da:0,tl:0,nd:[-8,-30,-.4],g:C2.grita,fb:.05}],[4.4,{dx:9,dy:9,da:.09,tl:.16,nd:[-18,41,-.32],np:-.12,fb:-.2,fa:-.12,g:C2.enojo,o1:-.4,o2:-.4},"i"],[6.4,{dx:9,dy:10,da:.09,tl:.14,nd:[-18,41,-.32],np:-.12,fb:-.1,fa:-.06,g:C2.enojo}],[8.8,{dx:2,dy:2,tl:-.03,nd:[-12,18,-.16],fb:.04}],[11.6,{}]],
 f:function(c,f){if(f>=5&&f<=9)c.on=[.34,.55,.75,.92,1.1][f-5];if(f>=5&&f<=7)c.pol=[.1,.45,.8][f-5];if(f===5){c.t0=[3,4,.12];c.t1=[-3,2,-.08]}if(f===6){c.t0=[-2,-3,-.05]}}};
D2.esp=(function(){var P={dx:0,dy:-9,da:0,tl:-.04,ty:4,tp:-.26,ni:[8,-134,.62],nd:[-5,-70,-.78],ln:.27,ld:.08,fy:8,fi:[-8,2],fd:[6,2],fb:.09,fr:-3,g:C2.grita,o1:.35,o2:-.35};return{k:[[0,{}],[1.6,{dy:12,tl:.05,nd:[-6,20,-.2],ni:[8,-6,0],ln:.05,fb:-.35,g:C2.aprieta},"o"],[3.6,P,"x"],[8.4,P],[11.6,{},"io"]],
 f:function(c,f){if(f>=3&&f<=9)c.lzT=prende(11,-f);if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.dy+=1.6*sin(u);c.fa=.05*sin(u);c.ni=[8+3*sin(u),-134+4*sin(u),.62+.08*sin(u)];c.nd=[-5-3*sin(u),-70+4*sin(u),-.78-.08*sin(u)];c.t0=[2*sin(u-1),-2*mx(0,sin(u)),.08*sin(u)];c.t1=[-1.5*sin(u),0,-.05*sin(u)];c.aro=(f-4)/5}}}})();
D2.tired={f:function(c,f,n,w){c.dy=35+2*sin(w);c.da=.05;c.tl=.17+.015*sin(w-.6);c.t0=[4,6+1.4*sin(w-1),.24+.03*sin(w-1)];c.t1=[-4,1+sin(w-.5),-.12];c.t2=[0,2,0];c.ni=[2,0,0];c.fi=[-14,2,0];c.fd=[14,2,0];c.nd=[4,41,-.32];c.np=-.15;c.fb=-.5+.02*sin(w-1);c.fa=-.62-.02*sin(w-1);c.fr=-6;c.o1=.55;c.o2=.75;c.tp=.12;c.g=C2.suenio;c.tm=["nieve",null,"barras"];c.lzT=[2,2,2,2,2,2,2,2,2,2,2]}};
D2.hit={k:[[-1,{}],[0,{dx:-10,dy:3,da:-.1,tl:-.2,t0:[-6,-8,-.34],t1:[6,-3,.16],nd:[-10,-16,-.2],fb:-.3,fa:-.1,g:C2.dolor,o1:.4,o2:.6}],[1,{dx:-12,dy:6,da:-.12,tl:-.24,t0:[-8,-3,-.3],t1:[4,0,.12],nd:[-12,-10,-.2],fb:-.22,fa:-.1,g:C2.dolor,o1:-.4,o2:-.2}],[3.8,{}]],f:function(c,f){if(f===0)c.tm=["nieve",null,null]}};
D2.burla={k:[[0,{}],[1.8,{dy:6,tl:.08,g:C2.risa,nd:[-8,30,-.3],np:-.1}],[9.4,{dy:4,tl:-.06,g:C2.risa,nd:[-8,30,-.3],np:-.1}],[11.7,{}]],f:function(c,f){if(f>=2&&f<=9){function h(d){return-9*mx(0,sin((f-2)/4*TAU-d))}c.t2=[0,h(0)*.45,.03*(f%2?1:-1)];c.t1=[0,h(.7)*.9,-.05*(f%2?1:-1)];c.t0=[0,h(1.4)*1.1,.1*(f%2?1:-1)];c.nd=[-8,f%4<2?41:18,f%4<2?-.32:-.1];c.fb=.06*(f%2?1:-1.4);c.o1=.2*(f%2?1:-1);c.o2=-.2*(f%2?1:-1)}}};
D2.entra={f:function(c,f,n,w,E){if(f<4){c.F1=[["tele",3],["tele",5],["hit",0],["hit",1]][f]}
  c.dy=[0,0,0,30,40,-10,-4,4,3,1,0,0,0,0][f];var q=[0,0,0,1,1,-.12,0,0,0,0,0,0,0,0][f];c.ni=[46*q,0,0];c.fi=[26*q,0,0];c.fd=[-24*q,0,0];c.nd=f<5?[-52,40,-.32]:f<9?[-6,40,-.32]:f===9?[-4,20,-.16]:[0,0,0];c.np=f<9?-.2:0;
  c.sinM=f<6;c.sinA=f<7;c.p1=null;if(f===6)c.t1=[4,-58,.3];if(f===7){c.t1=[0,3,0];c.t2=[0,3,0];c.t0=[-6,-46,-.4]}if(f===8){c.t0=[0,4,.08];c.t1=[0,2,0]}if(f===9)c.t0=[0,-3,-.05];
  c.fb=[0,0,0,-1,-1,-1,-.96,-.9,-.7,-.3,.06,.05,-.02,0][f];c.fr=[0,0,0,-70,-60,-40,-20,-8,-2,0,1,1,0,0][f];c.tm=f<8?["off","off","off"]:f===8?["punto","punto","punto"]:f===9?["nieve","nieve","nieve"]:null;if(f===10)c.g=C2.susto;if(f===11)c.g=C2.enojo;
  if(f===5||f===6)c.pol=[.12,.55][f-5];if(f===4||f===3)c.lzT=null;c.des=[0,0,.5,.96,.62,0,0,0,0,0,0,0,0,0][f];if(f>8)c.lzT=null}};
D2.ko={k:[[-1,{}],[0,{dx:-10,da:-.1,tl:-.22,t0:[-6,-8,-.3],t1:[5,-2,.14],fb:-.3,g:C2.dolor}],[2,{dx:6,dy:4,da:.08,tl:.16,t0:[4,0,.2],nd:[-6,40,-.32],np:-.15,g:C2.susto,fb:-.1}],[3.4,{dx:-4,dy:12,da:-.06,tl:-.12,t0:[-4,-2,-.2],nd:[0,41,-.32],np:-.15,g:C2.susto,fb:-.35}],[4.6,{dy:40,da:.05,tl:.06,t0:[10,-10,.4],t1:[-4,-3,-.1],nd:[6,41,-.32],np:-.15,ni:[2,0,0],fi:[-14,2,0],fd:[14,2,0],g:C2.susto,fb:-.5,fa:-.5},"i"],[6.4,{dy:37,da:.05,tl:.02,p0:[213,195,-1.35,1],t1:[-10,2,-.3],nd:[7,41,-.32],np:-.15,ni:[2,0,0],fi:[-14,2,0],fd:[14,2,0],g:C2.susto,fb:-.6,fa:-.8,fr:-8}],[7.6,{dy:40,da:.05,p0:[211,203,-1.57,1],p1:[68,193,.5,1],nd:[7,41,-.32],np:-.15,ni:[2,0,0],fi:[-14,2,0],fd:[14,2,0],g:C2.susto,fb:-.68,fa:-1.0,fr:-10}],[11,{dy:40,da:.05,p0:[211,203,-1.57,1],p1:[68,199,.28,1],nd:[7,41,-.32],np:-.15,ni:[2,0,0],fi:[-14,2,0],fd:[14,2,0],g:C2.susto,fb:-.7,fa:-1.05,fr:-10}]],
 f:function(c,f){c.lzT=f<4?null:[2,2,2,2,2,2,2,2,2,2,2];if(f===5||f===6||f===8)c.pol=[.15,.55,0,.3][f-5];c.tm=[[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,"nieve"],[null,null,"nieve"],["nieve",null,"linea"],["nieve","linea","linea"],["linea","linea","punto"],["punto","punto","punto"],["off","punto","punto"],["off","off","punto"]][f];c.tmt=[0,0,0,0,0,0,.95,.8,f===8?1.2:.5,1.1,.8,.45][f]}};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st]||{},c=K.k?claves(f,K.k):{},s=null,q={},k;for(k in c)q[k]=c[k];if(K.k&&st!=="tele"&&st!=="hit"&&st!=="ko"){var s0=claves(f-1.2,K.k);s={}}if(K.f)K.f(q,f,n,w,E);if(s)["tl","o1","o2","fa","fb","fr"].forEach(function(k){s[k]=(s0[k]||0)+((q[k]||0)-(c[k]||0))});E=ctl2(E,q,s||q);return E}
var MO2=[{mod:"plast",RC:BLA,w:46,h:27,d:24,pw:0,vi:3.4,ch:4},{mod:"plast",RC:ROJ,w:66,h:35,d:30,pw:0,vi:4.2,ch:7},{mod:"madera",RC:MAD,w:80,h:44,d:36,pw:11,vi:4.4}];
function fase2(st,f,n){var L=new Lz(264,232),J=pose2(st,f,n),c=J.c,i,G=[];if(c.F1){calca(L,fase1(c.F1[0],c.F1[1],8),0,0);if(c.des)destello(L,136,114,120*c.des,104*c.des,11,f,AMB);if(f<3)carga(L,150,112,86,f*.3+.2,AMB,12,f);return L}
 var M=mco(J.hub.x,J.hub.y,J.hub.a,1);
 if(!J.F.lz)J.F.lz=barre(J.F.n,J.w);
 if(c.est){var tx_=J.T[2].x,ty_=J.T[2].y;[[-12,3],[4,3],[18,2]].forEach(function(e,i){cinta(L,[tx_-110+i*10,ty_+e[0]-8,.6,tx_-70,ty_+e[0]-6,4.5,tx_-24,ty_+e[0],7],AMB,e[1],0)})}
 if(c.aro!=null)[0,.5].forEach(function(d){var u=md(c.aro+d,1),R0=70+u*44;L.f(function(X,Y){var q=Math.hypot(X-J.F.x,Y-J.F.y);return ab(q-R0)<(u<.6?1.9:1)&&md(at(Y-J.F.y,X-J.F.x)*24/TAU+f*.5,1)<.6&&Y<150},[0,0,264,150],AMB,u<.5?4:3,{fx:1,li:-1})});
 pavo(L,J.F,J.w);
 pataA(L,J.P.FI,{b:-1,c0:1,n1:3,n2:6});pataA(L,J.P.FD,{b:-1,c0:0,pf:-.5,n1:3,n2:6});
 pelvis(L,M,30,16);tinaco(L,M,30,17,{na:3});medidor(L,M,4,3,.9,J.w,AMB);
 /* cuello: en reposo queda escondido; en el latigazo se estira */
 if(J.nk>.05){var T2=J.T[2],nb=camara({x:T2.x,y:T2.y,yaw:T2.yaw,pit:T2.pit,rol:T2.rol,D:300})(0,2,-28),nk=M([4,-22]);poliducto(L,[nk[0],nk[1],8.4,mz(nk[0],nb[0],.3)-2,mn(nk[1],nb[1])-4,8,mz(nk[0],nb[0],.7),mn(nk[1],nb[1])-8,7.6,nb[0],nb[1],7.4])}
 /* torre de teles: de abajo hacia arriba, cada una encima de la otra */
 [2,1,0].forEach(function(i){if(i===1&&c.sinM||i===0&&c.sinA)return;var o={},k,t=J.T[i];for(k in MO2[i])o[k]=MO2[i][k];for(k in t)o[k]=t[k];o.D=300;o.RP=AMB;o.per=J.w;G[i]=tele(L,o)});
 var g=J.g,tm=c.tm||[],q;if(G[0]){if(tm[0])modoTV(L,G[0],tm[0],c.tmt==null?1:c.tmt,J.w);else{ceja(L,G[0],g.ci);ceja(L,G[0],g.cd)}}if(G[1]){if(tm[1])modoTV(L,G[1],tm[1],c.tmt==null?1:c.tmt,J.w+1);else{ojo(L,G[1],g.oi);ojo(L,G[1],g.od)}}
 if(tm[2])modoTV(L,G[2],tm[2],c.tmt==null?1:c.tmt,J.w+2);else bocaA(L,G[2],g.ba);reflejo(L,G[2]);
 if(G[0]){q=G[0].V(1,13.5,-2);var ro=-(J.T[0].rol+.17)*(c.p0&&c.p0[3]?1:0);orejas(L,q[0],q[1],J.or[0]+ro,J.or[1],J.or[2]+ro,J.or[3],AMB,0)}
 if(c.carga){q=G[2].Q(0,0);carga(L,q[0],q[1],56,c.carga,AMB,10,f)}
 if(c.lz){q=G[2].Q(g.ba.x+6,g.ba.y);descarga(L,q[0],q[1],.22,AMB,f,50*(.5+c.lz*.5),28*c.lz)}
 pataA(L,J.P.NI,{c0:0,n1:4,n2:7});pataA(L,J.P.ND,{c0:1,pf:-.5,n1:4,n2:4});gozne(L,J.P.NI.H[0],J.P.NI.H[1],7.6,MET,{so:[1,2,1]});gozne(L,J.P.ND.H[0],J.P.ND.H[1],7.6,MET,{so:[1,2,1]});
 if(c.on)ondas(L,210,213,46,mn(1,c.on),AMB,.28);if(c.pol!=null)polvo(L,st==='atb'?206:128,223,st==='atb'?44:92,c.pol,st==='atb'?7:11);
 neon(L,[[140,0,264,232]],CEL,5,{co:.45});if(c.des)destello(L,130,130,120*c.des,100*c.des,11,f,AMB);
 return L}
/* ═════════ 07 · FASE 3 · FRECUENCIA MÁXIMA ═════════ */
/* RAYO: brazo de corriente. Pasa por los puntos p; se quiebra sin perder el rumbo y cambia de quiebre con se */
function rayoB(L,p,w,se,R,o){o=o||{};var i,j,q=[],n=p.length/2,am=o.am==null?w*1.25:o.am;for(i=0;i<n-1;i++){var x0=p[i*2],y0=p[i*2+1],x1=p[i*2+2],y1=p[i*2+3],d=N2(x1-x0,y1-y0),l=Math.hypot(x1-x0,y1-y0),m=mx(2,rd(l/(w*2.1)));for(j=0;j<m;j++){var u=j/m,k=i===0&&j===0?0:(j%2?1:-1)*(.5+hh(i*9+j,se,4)*.6)*am;q.push(x0+(x1-x0)*u-d[1]*k,y0+(y1-y0)*u+d[0]*k)}}q.push(p[n*2-2],p[n*2-1]);
 function franja(g,t,op){for(var i=0;i<q.length-2;i+=2){var d=N2(q[i+2]-q[i],q[i+3]-q[i+1]),e=g*.55,X0=q[i]-d[0]*e,Y0=q[i+1]-d[1]*e,X1=q[i+2]+d[0]*e,Y1=q[i+3]+d[1]*e;L.poly([X0-d[1]*g,Y0+d[0]*g,X1-d[1]*g,Y1+d[0]*g,X1+d[1]*g,Y1-d[0]*g,X0+d[1]*g,Y0-d[0]*g],R,t,op)}}
 var op={fx:o.ti?0:1,li:-1};franja(w,2,{li:o.ti?0:-1,fx:o.ti?0:1});franja(w*.66,3,{li:-1,fx:o.ti?0:1});franja(w*.3,5,{li:-1,fx:o.ti?0:1});
 /* ramas que se escapan */
 for(i=0;i<(o.ra||0);i++){var z=2*rd(1+hh(i,se,7)*(q.length/2-3)),a=at(q[z+3]-q[z+1],q[z+2]-q[z])+(i%2?1.1:-1.1),X=q[z],Y=q[z+1],r=[X,Y];for(j=1;j<4;j++){a+=(j%2?.7:-.8);X+=cos(a)*w*1.5;Y+=sin(a)*w*1.5;r.push(X,Y)}L.ln(r,R,3,{fx:1,g:2,sb:1});L.ln(r,R,4,{fx:1})}return q}
/* AISLADOR de porcelana: discos apilados */
function aislador(L,x,y,a,n,r,o){var M=mco(x,y,a,1),i;L.poly(M([-3,-r*.4,n*4.4+3,-r*.4,n*4.4+3,r*.4,-3,r*.4]),MET,2,o||{});for(i=0;i<n;i++){var X=i*4.4,R0=r*(1-i*.06);L.poly(M([X,-R0,X+2.4,-R0+1.6,X+2.4,R0-1.6,X,R0]),MAD,function(px,py){var p=M.inv(px,py),v=luzN(-sin(a)*p[1]/R0,cos(a)*p[1]/R0);return v>.3?5:v>-.2?3:2},{})}return M([n*4.4+4,0])}
/* MANO DE ANTENAS: palma de bisagra y varillas telescópicas que se cierran como garra */
function manoAn(L,x,y,a,cur,k,es,RP,o){o=o||{};var i;[[-.95,.8],[-.42,1],[.02,1.05],[.46,.96],[1.25,.72]].forEach(function(e,i){var a1=a+e[0]*es*(1+(o.ab||0)),l=22*e[1]*k,c=cur*(e[0]<.6?1:-1)*es,p=[x+cos(a1)*l*.62,y+sin(a1)*l*.62],a2=a1+c*(e[0]<.6?.9:.7),q=[p[0]+cos(a2)*l*.72,p[1]+sin(a2)*l*.72];barra(L,x,y,p[0],p[1],3,MET,[5,3,2],{li:0});barra(L,p[0],p[1],q[0],q[1],2,MET,[4,3],{li:0});L.ell(p[0],p[1],2.2*k,2.2*k,MET,4,{});L.ell(q[0],q[1],2.8*k,2.8*k,RP,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:3},{});L.pt(q[0]-1,q[1]-1,RP,5,{})});gozne(L,x,y,6.4*k,MET,{})}
/* ROSTRO: una sola cara en medidas de la cabeza; cada pantalla enseña su pedazo. Regresa f(x,y)→tono.
   ab abre la boca · ri sube el enojo de las cejas · mu mirada · par párpados · lz la boca echa luz */
function rostro(e){var T=[],i,n;function P(p,t){T.push([enP(p),t,cj(p)])}var ab_=e.ab||0,ri=e.ri||0,mu=e.mu||[0,0],pa=(e.par||0)*9;
 var bL=[-49,-34-ri,-44,-38-ri,-4,-20+ri*.6,-3,-14+ri*.6,-8,-13+ri*.6,-47,-28-ri],bR=[51,-39-ri,46,-42-ri,5,-21+ri*.6,4,-15+ri*.6,9,-14+ri*.6,49,-32-ri],
  oL=[-45,-19+pa,-8,-7+pa*.4,-11,-1,-23,2,-37,-1,-45,-9],oR=[47,-24+pa,10,-8+pa*.4,13,-1,27,0,41,-4,48,-13];
 var oj=rd(e.oj||0);if(oj){oL=oj===1?[-45,-7,-27,-23,-8,-7,-13,-3,-27,-15,-40,-3]:[-44,-22,-11,-9,-44,3,-46,-3,-25,-9.4,-46,-16];oR=oL.map(function(v,i){return i%2?v-1:3-v})}
 [bL,bR,oL,oR].forEach(function(p){P(crece(p,2),2)});P([-3,-56,0,-56,1,-45,-1,-43],3);P([8,-56,11,-56,8,-43,6,-45],3);
 [bL,bR].forEach(function(p){P(p,3);P(crece(p,-1.3),4)});[oL,oR].forEach(function(p){P(p,3);P(crece(p,-1.2),5)});
 (oj?[]:[[-22,-6,oL],[27,-8,oR]]).forEach(function(q){var X=q[0]+mu[0]*9,Y=q[1]+mu[1]*3,u=enP(crece(q[2],-1.2)),c=[X-9,Y-9,X+9,Y+9];T.push([function(x,y){return Math.hypot((x-X)/6.6,(y-Y)/7.6)<1&&u(x,y)},3,c]);T.push([function(x,y){return Math.hypot((x-X)/3.9,(y-Y)/5.4)<1&&u(x,y)},0,c]);T.push([function(x,y){return x>=X-3.4&&x<X-.8&&y>=Y-4&&y<Y-1.4&&u(x,y)},5,c])});
 /* boca: mueca de sierra. arr y abj son sus dos labios de izquierda a derecha */
 var d=ab_*14,u,sz=e.lz?1:0,arr=[-55,4+sz*8,-42,10-d*.1+sz*1,-24,13-d*.4-sz*1,-2,14-d*.5,20,12-d*.4,40,7-d*.1,56,-2],abj=[-55,8+sz*10,-44,23+d*.5-sz*2,-24,34+d-sz*14,-2,38+d,22,35+d,42,23+d*.6,56,3];
 function rv(p){var o=[];for(var i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o}
 var bo=arr.concat(rv(abj));P(crece(bo,2.4),2);P(bo,3);P(crece(bo,-1.7),e.lz?5:0);
 function en(q,u){var i=cl(u,0,1)*(q.length/2-1),a=mn(q.length/2-2,fl(i)),t=i-a;return[mz(q[a*2],q[a*2+2],t),mz(q[a*2+1],q[a*2+3],t)]}
 if(!e.lz){var N1=9,N3=8;for(n=0;n<N1;n++){var u0=(n+.5)/N1,p0=en(arr,(n+.04)/N1),p1=en(arr,(n+.96)/N1),q=en(abj,u0),m=en(arr,u0),h=q[1]-m[1];P([p0[0],p0[1]+1.4,m[0],m[1]+1.4,p1[0],p1[1]+1.4,m[0]+.6,m[1]+h*(n%2?.62:.5),m[0]-.6,m[1]+h*(n%2?.62:.5)],5)}}
 else{var uB=enP(crece(bo,-1.7));T.push([function(x,y){return x<-22&&uB(x,y)},4,cj(bo)]);T.push([function(x,y){return x<-26&&uB(x,y)},0,cj(bo)]);
  for(n=0;n<9;n++){u0=(n+.5)/9;p0=en(arr,(n+.04)/9);p1=en(arr,(n+.96)/9);m=en(arr,u0);if(m[0]<-16||m[0]>24)P([p0[0],p0[1]+1,p1[0],p1[1]+1,m[0]+.6,m[1]+(m[0]<-16?7.5:12),m[0]-.6,m[1]+(m[0]<-16?7.5:12)],m[0]<-16?5:3);p0=en(abj,(n+.04)/9);p1=en(abj,(n+.96)/9);m=en(abj,u0);if(m[0]<-16||m[0]>24)P([p0[0],p0[1]-1,p1[0],p1[1]-1,m[0]+.6,m[1]-(m[0]<-16?6.5:11),m[0]-.6,m[1]-(m[0]<-16?6.5:11)],m[0]<-16?5:3)}}
 if(!e.lz){N1=9;
  for(n=0;n<N3;n++){u0=(n+1)/N1;p0=en(abj,(n+.6)/N1);p1=en(abj,(n+1.4)/N1);q=en(arr,u0);m=en(abj,u0);h=m[1]-q[1];P([p0[0],p0[1]-1.4,m[0],m[1]-1.4,p1[0],p1[1]-1.4,m[0]+.6,m[1]-h*.42,m[0]-.6,m[1]-h*.42],4)}}
 return function(x,y){for(var i=T.length-1;i>=0;i--){var c=T[i][2];if(x<c[0]||x>c[2]||y<c[1]||y>c[3])continue;if(T[i][0](x,y))return T[i][1]}return 1}}
/* las pantallas de la cabeza: lugar y giro en medidas de la cabeza, modelo y qué tan corrida trae la señal */
var PAN=[{x:-55,y:4,w:22,h:20,d:16,r:.24,RC:PAV,mod:"lata",ti:"nieve",RP:CIA},{x:57,y:-3,w:20,h:18,d:14,r:-.3,RC:BLA,mod:"plast",ti:"barras"},
 {x:7,y:-53,w:42,h:24,d:20,r:-.1,RC:BLA,mod:"plast",dx:3},{x:6,y:53,w:40,h:22,d:16,r:.1,RC:PLA,mod:"lata",ti:"eq"},
 {x:38,y:19,w:42,h:38,d:20,r:-.16,RC:PAV,mod:"lata",dx:2,dy:1,gr:1},{x:-39,y:22,w:42,h:38,d:22,r:.12,RC:MET,mod:"lata",dx:-2},
 {x:-1,y:26,w:46,h:38,d:22,r:-.03,RC:GUA,mod:"plast",dy:1},
 {x:29,y:-19,w:50,h:42,d:24,r:-.09,RC:ROJ,mod:"plast",dx:1,q:1},{x:-24,y:-18,w:58,h:46,d:26,r:.07,RC:MAD,mod:"madera",gr:2,q:1}];
/* montón final: dónde acaba cada pantalla */
var PILA=[[148,212,.3],[246,210,-.5],[232,176,.28],[206,214,.05],[232,206,-.2],[134,196,.24],[186,204,-.06],[222,168,-.22],[182,160,.1]];
function cabezaP(L,H,g,w){var R0=rostro(g),M=mco(H.x,H.y,H.a,1),ex=1+(H.ex||0),i,Gs=[];
 PAN.forEach(function(p,i){var q=M([p.x*ex+(H.mo?H.mo[i]&&H.mo[i][0]||0:0),p.y*ex+(H.mo?H.mo[i]&&H.mo[i][1]||0:0)]),pl=H.pi?mx(0,mn(1,H.pi*1.5-i*.06)):0;if(H.sin&&H.sin>i){Gs.push(null);return}if(pl){q=[mz(q[0],PILA[i][0],pl),mz(q[1],PILA[i][1],pl)-sin(pl*PI)*10]}var o={x:q[0],y:q[1]+sin(w+i*1.3)*.7,yaw:H.yaw+p.x*.0022,pit:H.pit+p.y*-.0016,rol:mz(-H.a+p.r+(H.dr||0)*(i%2?1:-1),PILA[i][2],pl),D:260,w:p.w,h:p.h,d:p.d,mod:p.mod,RC:p.RC,RP:p.RP||ROS,pw:0,vi:2.6,ch:p.mod==="plast"?4:2,jb:0,sq:.34},G=tele(L,o),W=L.w,k,X,Y,u;
  /* cada pantalla enseña el pedazo de cara que le toca, corrido por su propia falla */
  var cb=cj(G.scp),yy,xx;for(yy=mx(0,fl(cb[1]));yy<=mn(L.h-1,cb[3]);yy++)for(xx=mx(0,fl(cb[0]));xx<=mn(W-1,cb[2]);xx++){k=yy*W+xx;if(L.l[k]!==G.sc)continue;X=xx+.5;Y=yy+.5;u=M.inv(X-(q[0]-M([p.x,p.y])[0]),Y-(o.y-M([p.x,p.y])[1]));
   if(p.ti==="nieve"){var n=hh(fl(X/2),fl(Y),fl(w*3)+3);L.t[k]=n>.72?5:n>.45?3:n>.2?2:1}
   else if(p.ti==="barras"){var z=fl((G.uv(X,Y)[0]+1)*2.6);L.r[k]=[BLA,AMB,CEL,PAV,NEO,ROS][cl(z,0,5)];L.t[k]=[3,4,2,3,2,3][cl(z,0,5)]}
   else if(p.ti==="eq"){var e=G.uv(X,Y),c8=fl((e[0]+1)*5),h8=.25+.65*ab(sin(c8*1.7+w*2+1));L.t[k]=ab(e[0])>.84||ab(e[1])>.78?1:md((e[0]+1)*5,1)<.22||e[1]<.78-h8*1.5?1:md(Y,3)<1?2:e[1]<.1?5:4}
   else{var fi=!p.q&&md(fl(u[1]+w*3+i*7),19)<2?5:0;L.t[k]=R0(u[0]+(p.dx||0)+fi,u[1]+(p.dy||0))}}
  if(H.tm&&H.tm[i])modoTV(L,G,H.tm[i],H.tmt==null?1:H.tmt,w+i);
  if(p.gr&&!(H.tm&&H.tm[i]))estrella(L,G,p.gr);if(p.ti)reflejo(L,G);Gs.push(G)});return{M:M,G:Gs}}
/* vidrio roto. k=1 le falta un pedazo en la esquina (se ve lo oscuro de adentro) · k=2 una grieta que se bifurca */
function estrella(L,G,k){var en=G.sc,R=G.RP,w=G.sw,h=G.sh;if(k===1){var p=[w*.02,h+3,w*.12,h*.62,w*.3,h*.7,w*.42,h*.26,w*.62,h*.34,w*.74,h*.02,w+4,h*.1,w+4,h+4];L.poly(G.P(p),PLA,0,{en:en});L.ln(G.P(p.slice(0,14)),R,5,{en:en});L.ln(G.P([w*.5,h*.86,w*.58,h*.6,w*.8,h*.56]),PLA,3,{en:en});L.ln(G.P([w*.66,h*.9,w*.72,h*.7,w,h*.66]),PLA,2,{en:en});L.ln(G.P([w*.42,h*.26,w*.3,-h*.1,w*.36,-h*.4]),R,5,{en:en});L.ln(G.P([w*.12,h*.62,-w*.2,h*.5]),R,5,{en:en})}
 else{L.ln(G.P([w,h*.3,w*.78,h*.52,w*.6,h*.98]),R,5,{en:en});L.ln(G.P([w*.78,h*.52,w*.74,h*.1,w*.86,-h*.2]),R,5,{en:en})}}
/* aro de señal: elipse ladeada en trazos; atrás delgada, adelante gruesa */
function aroS(L,x,y,rx,ry,a,ph,R,fr){var M=mco(x,y,a,1),n=64,i;for(i=0;i<n;i++){var t=i/n*TAU,s=sin(t);if((s>0)!==!!fr||md(i+rd(ph),8)>5)continue;var t2=(i+1.1)/n*TAU,p=M([cos(t)*rx,s*ry,cos(t2)*rx,sin(t2)*ry]);L.ln(p,R,fr?4:3,{fx:1,g:fr?2:1,sb:fr?0:1})}}
/* aros de señal detrás de la cabeza: arcos en trazos que se abren hacia el jugador */
function halo(L,x,y,w,R){[[68,62,3,.0],[76,71,2,.5],[84,80,2,1.1]].forEach(function(q,i){L.f(function(X,Y){var u=(X-x)/q[0],v=(Y-y)/q[1],d=(Math.hypot(u,v)-1)*q[1],a=at(v,u);if(ab(d)>(i?.8:1.3))return false;return md(a*9/TAU*1.0-w/TAU*3+q[3],1)<.72&&(a>-1.35&&a<1.25)},[x-q[0]-3,y-q[1]-3,x+q[0]+3,y+q[1]+3],R,q[2]+(i?0:0),{fx:1,li:-1})})}
/* estática que se le sale: renglones cortados, en racimos */
function estatica(L,x,y,w,h,se,R,n,es){for(var i=0;i<n;i++){var u=hh(i,se,1),v=hh(i,se,2),l=3+fl(hh(i,se,3)*13),X=x-es*u*w,Y=y+fl(v*h/3)*3;L.rec(rd(X),rd(Y),l,hh(i,se,5)>.7?2:1,hh(i,se,4)>.75?CEL:R,hh(i,se,6)>.5?4:3,{fx:1,li:-1,sb:1})}}
function base3(w){var b=sin(w),c=cos(w),d=sin(w-.9);return{w:w,
 to:[72,130,13, 52+d,92+b,15.5, 57+d*1.4,54+b*1.6,14, 88+d*1.6,28+b*1.8,12, 148+d*1.8,54+b*2,9.5],
 ti:{x:71,y:132+b*.8,a:-.08},
 P:{I:{H:[57,146],K:[33,170],A:[22,206],pk:1.05},D:{H:[85,146],K:[112,167],A:[121,206],pk:1}},
 H:{x:180+d*2,y:82+b*2.2,a:.13+c*.012,yaw:.36,pit:.26,ex:0},
 bI:{S:[42,92],E:[19,104+b],W:[27,48+b*2],a:-1.5,cur:.25},bD:{S:[76,98],E:[112,140+b],W:[166,166+b*2],a:.3,cur:.55},
 g:{ab:.1,ri:0,mu:[.5,.6],par:0}}}
var B3=base3(0);
var A3=dif(B3,{to:[62,136,13, 32,112,15.5, 24,72,14, 50,42,12, 142,76,10],ti:{x:64,y:141,a:.16},
 P:{I:{H:[50,154],K:[27,175],A:[20,206]},D:{H:[78,154],K:[108,166],A:[112,206]}},
 H:{x:174,y:104,a:.36,yaw:.44,pit:.3,ex:.16,dr:.05},bI:{S:[62,40],E:[92,18],W:[136,24],a:.12,cur:-.1},bD:{S:[66,112],E:[112,140],W:[148,176],a:.75,cur:.75},
 g:{ab:1.3,ri:3,mu:[.7,.9]}});
var LT={I:[dist(B3.P.I.H,B3.P.I.K),dist(B3.P.I.K,B3.P.I.A),lado_(B3.P.I.H,B3.P.I.K,B3.P.I.A)],D:[dist(B3.P.D.H,B3.P.D.K),dist(B3.P.D.K,B3.P.D.A),lado_(B3.P.D.H,B3.P.D.K,B3.P.D.A)]};
/* CONTROLES → pose. dx,dy,da cuerpo · tb dobla la torre (más arriba, más dobla) · tg crecimiento de la torre · hx,hy,ha cabeza respecto a la punta · tw,tp · ex separa pantallas, dr las ladea
   wi,wd [x,y,giro,cierre] manos (diferencia) · pi,pd [x,y,giro] pies · g rostro · A golpe aprobado */
function brazoE(B,S,W){var d=[B.W[0]-B.S[0],B.W[1]-B.S[1]],l2=d[0]*d[0]+d[1]*d[1],e=[B.E[0]-B.S[0],B.E[1]-B.S[1]],u=(e[0]*d[0]+e[1]*d[1])/l2,v=(e[1]*d[0]-e[0]*d[1])/l2,D=[W[0]-S[0],W[1]-S[1]];return[S[0]+D[0]*u-D[1]*v,S[1]+D[1]*u+D[0]*v]}
function ctl3(E,c,s){var z=c,o=[71,140],da=z.da||0,dx=z.dx||0,dy=z.dy||0,i,p=[],t=E.to,tb=z.tb||0,tg=z.tg==null?1:z.tg;s=s||c;E.ti.x+=dx;E.ti.y+=dy;E.ti.a+=da;
 for(i=0;i<5;i++)p.push([t[i*3],t[i*3+1]]);var q=[gira(p[0],o,da,dx,dy)],ac=da;for(i=1;i<5;i++){ac+=tb*[0,.12,.26,.32,.3][i];var v=gira([p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]],[0,0],ac);q.push([q[i-1][0]+v[0]*tg,q[i-1][1]+v[1]*tg])}
 var pun=q[4],hd=gira([E.H.x-p[4][0],E.H.y-p[4][1]],[0,0],ac);E.H.x=pun[0]+hd[0]+(z.hx||0);E.H.y=pun[1]+hd[1]+(z.hy||0);E.H.a+=ac+(z.ha||0);E.H.yaw+=z.tw||0;E.H.pit+=z.tp||0;E.H.ex+=z.ex||0;E.H.dr=(E.H.dr||0)+(z.dr||0);
 var o1=gira([E.bI.S[0]-p[1][0],E.bI.S[1]-p[1][1]],[0,0],da+tb*.12),o2=gira([E.bD.S[0]-p[1][0],E.bD.S[1]-p[1][1]],[0,0],da+tb*.12);for(i=0;i<5;i++){t[i*3]=q[i][0];t[i*3+1]=q[i][1]}
 [["bI",z.wi,o1],["bD",z.wd,o2]].forEach(function(e){var B=E[e[0]],d=e[1]||[0,0,0,0],S=[q[1][0]+e[2][0],q[1][1]+e[2][1]],W=[B.W[0]+(d[0]||0),B.W[1]+(d[1]||0)],N;if(e[0]==='bI')W[0]=mx(27+mx(0,-(B.cur+(d[3]||0)))*10+(ab(d[2]||0)>.25?3:0),W[0]);N=brazoE(B,S,W);if(e[0]==='bI')N[0]=mx(13,N[0]);B.S=S;B.W=W;B.E=N;B.a+=d[2]||0;B.cur+=d[3]||0});
 [["I",z.pi],["D",z.pd]].forEach(function(e){var P=E.P[e[0]],d=e[1]||[0,0,0],l=LT[e[0]];P.H=gira(P.H,o,da,dx,dy);P.A=[P.A[0]+(d[0]||0),P.A[1]+(d[1]||0)];P.f=(P.f||0)+(d[2]||0);P.K=ik(P.H,P.A,l[0],l[1],l[2])});
 if(z.g)E.g=suma(E.g,z.g);if(z.A)E=suma(E,mezcla({},A3,z.A));E.c=z;if(!z.pil&&!z.lib)E.H.y=mx(E.H.y,79+(E.H.ex||0)*54);E.H.tm=z.tm;E.H.tmt=z.tmt;E.H.pi=z.pil||0;E.H.sin=z.sinP||0;if(z.lz>.4)E.g.lz=1;return E}
var ANT3={dx:-3,dy:4,da:-.05,tb:-.34,hx:-4,hy:12,ha:-.02,tp:-.12,ex:.02,wi:[2,14,.2,.5],wd:[-22,-10,-.5,.3],g:{ab:-.3,ri:3,mu:[.2,0],par:.35}},D3={};
function todas(m){var r=[];for(var i=0;i<9;i++)r.push(m);return r}
D3.idle={f:function(c,f,n,w,E){var bl=[0,0,0,0,0,0,.6,1.3,.6,0,0,0][f];if(bl)E.g.par=bl;E.g.mu=[[.5,.5,.4,.1,-.4,-.7,-.7,-.6,-.2,.2,.5,.5][f],[.6,.6,.6,.4,.3,.3,.3,.3,.4,.6,.6,.6][f]];E.g.ab+=.1*sin(w);E.g.ri=1.2*sin(w-.5)+1.2*sin(.5);c.tb=.035*sin(w-.3)+.035*sin(.3);c.ha=.03*sin(w-.9)+.03*sin(.9);c.ex=.012*sin(w);
  c.wi=[2*sin(w),3*sin(w-.7)+3*sin(.7),.1*sin(w),.14*sin(w*2)];c.wd=[3*sin(w-.4)+3*sin(.4),3*sin(w),.08*sin(w),.18*sin(w*2-.5)+.18*sin(.5)];if(f===4)c.tm=[null,null,"nieve"];if(f===9)c.tm=[null,null,null,null,"nieve"]}};
D3.run={f:function(c,f,n,w,E){function pie(p){var u=md(p,1),t;if(u<.58){t=u/.58;return[mz(18,-18,t),0,mx(0,t-.75)*1.2]}t=(u-.58)/.42;return[mz(-18,18,t),-sin(t*PI)*19,mz(.3,-.3,t)]}var a=pie(f/n+.05),b=pie(f/n+.55);c.pi=[a[0]+14,a[1],a[2]];c.pd=[b[0]-6,b[1],b[2]];c.dy=2+3*cos(w*2);c.da=.05+.03*sin(w);c.tb=.05+.05*sin(w*2-.9);c.ha=.05*sin(w*2-1.5);c.hy=2*cos(w*2-.9);c.ex=.02+.02*mx(0,cos(w*2));
  c.wi=[4*sin(w)+2,8+6*sin(w-.5),.25*sin(w),.1];c.wd=[-10*sin(w)-6,5*cos(w),.2*sin(w),-.1];E.g.mu=[.9,.5];E.g.ab=.25+.15*cos(w*2)}};
D3.tele={k:[[0,{}],[3,ANT3,"o"],[7,ANT3]],f:function(c,f){if(f>2){var t=tiembla(f,2);c.hx+=t[0];c.hy+=t[1];c.dr=.03*(f%2?1:-1);c.lz=1;c.carga=(f%4)/4+.05}}};
D3.ata={k:[[0,{}],[2,ANT3,"o"],[3.1,{A:.42,tb:-.1}],[4,{A:.9}],[5,{A:1}],[6,{A:1,hx:-3,hy:-2}],[8,{A:.36,tb:-.06,dy:3},"o"],[9.6,{A:.06,tb:.04,dy:1}],[11.6,{}]],f:function(c,f){c.lz=[0,0,.6,1,1,1,1,.5,0,0,0,0][f];c.ch=[0,0,0,0,0,1,1,.5,0,0,0,0][f];if(f===3||f===4)c.est=1;if(f===5)c.dr=(c.dr||0)+.04;if(f===6)c.dr=(c.dr||0)-.04}};
D3.atb={k:[[0,{}],[2.3,{dx:-3,da:-.05,tb:-.16,ha:-.06,wd:[-68,-112,-1.6,-.5],wi:[2,30,.2,.6],g:{ab:.5,ri:3,mu:[.4,0]}},"o"],[3.4,{tb:0,wd:[-46,-58,-.9,-.5],g:{ab:.7,ri:3,mu:[.4,.4]}}],[4.4,{dx:4,dy:7,da:.1,tb:.12,ha:.04,wd:[30,5,1.05,.35],wi:[-4,4,-.2,-.3],g:{ab:1,ri:4,mu:[.6,1]}},"l"],[6.4,{dx:4,dy:8,da:.1,tb:.13,ha:.04,wd:[30,6,1.05,.35],wi:[-4,2,-.2,-.3],g:{ab:.9,ri:4,mu:[.6,1]}}],[8.8,{dy:2,tb:-.02,wd:[12,4,.3,.1]}],[11.6,{}]],
 f:function(c,f){if(f>=5&&f<=9)c.on=[.34,.55,.75,.92,1.1][f-5];if(f>=5&&f<=7)c.pol=[.1,.45,.8][f-5];if(f===5)c.dr=.09;if(f===6)c.dr=-.05;if(f===3)c.est2=1}};
D3.esp=(function(){var P={dy:-4,da:-.02,tb:-.16,ha:-.1,hy:8,tp:-.24,ex:.17,wi:[-2,2,-.1,-.5],wd:[42,4,-.75,-.55],pi:[-2,0,0],pd:[4,0,0],g:{ab:.9,ri:1,mu:[0,-.6]}};return{k:[[0,{}],[1.6,{dy:7,tb:.06,ex:-.03,wi:[10,40,.3,.8],wd:[-30,-4,-.2,.6],g:{ab:-.2,par:.5}},"o"],[3.6,P,"x"],[8.4,P],[11.6,{},"io"]],
 f:function(c,f){if(f>=3&&f<=9)c.lz=0;if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.dy+=1.5*sin(u);c.ex+=.03*sin(u);c.mo=[];for(var i=0;i<9;i++)c.mo.push([2.4*sin(u+i*2.1),2.4*cos(u+i*2.1)]);c.wi=[-2+2*cos(u),2+3*sin(u),-.1+.12*sin(u),-.5];c.wd=[42+2*sin(u),4+3*cos(u),-.75+.12*sin(u),-.55];c.aro=(f-4)/5}}}})();
D3.tired={f:function(c,f,n,w){c.dy=14+2*sin(w);c.da=.04;c.tb=.36+.012*sin(w-.5);c.ha=-.26+.02*sin(w-1);c.hx=20;c.hy=6+1.2*sin(w-.9);c.ex=.02;c.dr=.05;c.wi=[0,130+1.5*sin(w),2.7,.5];c.wd=[-50,6+1.2*sin(w-.6),.9,.5];c.pi=[-2,0,0];c.pd=[2,0,0];c.g={ab:-.1+.12*sin(w),ri:-9,mu:[-.3,.5],par:1.15+.12*sin(w)};c.tm=["nieve","off","barras","off","barras",null,null,null,null]}};
D3.hit={k:[[-1,{}],[0,{dx:-3,da:-.04,tb:-.2,hx:-4,ha:-.08,ex:.2,dr:.16,wi:[0,-4,-.3,-.5],wd:[-14,-20,-.6,-.5],g:{oj:2,ab:.6}}],[1,{dx:-4,da:-.05,tb:-.24,hx:-6,ha:-.1,ex:.12,dr:-.12,wi:[0,4,-.3,-.4],wd:[-18,-14,-.6,-.4],g:{oj:2,ab:.4}}],[3.8,{}]],f:function(c,f){c.hx=(c.hx||0);if(f<2)c.g={oj:2,ab:c.g.ab,ri:2};if(f===0)c.tm=["nieve","nieve","nieve",null,"nieve",null,null,null,null]}};
D3.burla={k:[[0,{}],[1.8,{tb:-.1,ha:-.1,dy:3,wi:[2,6,0,-.3],wd:[-26,-6,-.3,.5],g:{ab:1,ri:-4}}],[9.4,{tb:-.1,ha:-.1,dy:3,wi:[2,6,0,-.3],wd:[-26,-6,-.3,.5],g:{ab:1,ri:-4}}],[11.7,{}]],f:function(c,f){if(f>=2&&f<=9){var k=f%2?1:-1;c.hy=k*3-1;c.ha+=k*.035;c.dy+=k*-1.4;c.dr=k*.045;c.ex=.03+k*.025;c.g={oj:1,ab:.95+k*.3,ri:-5};c.wd=[-26+k*3,-6-k*7,-.3,.5+k*.2];c.wi=[2,6+k*6,.1*k,-.3]}}};
D3.entra={f:function(c,f,n,w,E){if(f<4)c.F2=[["tele",4],["tele",6],["hit",0],["hit",1]][f];c.des=[0,0,.5,.96,.7,.3,0,0,0,0,0,0,0,0][f];c.tg=[0,0,0,.1,.16,.5,1.03,.97,1.01,1,1,1,1,1][f];c.dy=[0,0,0,26,30,20,-7,4,0,0,0,3,0,0][f];c.tb=[0,0,0,0,0,-.3,-.2,.1,-.05,.02,-.12,.12,.04,0][f];
  c.sinP=f<6?9:0;c.hx=[0,0,0,0,0,0,-16,-9,0,0,0,0,0,0][f];c.ex=[0,0,0,0,0,0,.5,.32,-.03,.03,0,.14,.03,0][f];c.dr=[0,0,0,0,0,0,.5,-.25,.08,-.04,0,.05,0,0][f];c.sinB=f<8;c.tm=f<9?todas("nieve"):f===9?["nieve",null,"nieve",null,"nieve",null,"nieve",null,null]:null;if(f<8)c.tm=todas("off");c.g=f===9?{par:1.4}:f===10?{ab:-.1,par:.7,ri:2}:f===11?{ab:1.2,ri:4}:f===12?{ab:.5,ri:2}:{};
  if(f===8){c.wi=[8,34,0,.8];c.wd=[-30,-20,0,.8]}if(f===11){c.wi=[-2,-6,0,-.5];c.wd=[20,-4,-.3,-.5]}if(f===6||f===7)c.pol=[.12,.55][f-6];if(f===11||f===12)c.aro=[.15,.6][f-11]}};
D3.ko={k:[[-1,{}],[0,{tb:-.2,ex:.2,dr:.16,g:{ab:.6}}],[2,{tb:.1,ha:.08,dy:3,ex:.03,dr:-.06,wi:[4,40,.6,.4],wd:[-20,9,.5,.4],g:{ab:.7,ri:-8,mu:[-.8,-.4]}}],[3.4,{dx:-3,da:-.06,tb:-.12,dy:8,ex:.06,dr:.08,g:{ab:.3,ri:-8,mu:[.4,.6]}}],[5,{dy:22,da:.02,tb:.42,ha:-.2,hx:20,ex:.1,pi:[-2,0,0],pd:[4,0,0],g:{ab:.8,ri:-8}},"i"],[7,{dy:32,da:0,tb:.62,pil:1,pi:[-2,0,0],pd:[4,0,0]}],[11,{dy:33,da:0,tb:.64,pil:1,pi:[-2,0,0],pd:[4,0,0]}]],
 f:function(c,f){if(f===0)c.g={oj:2,ab:.6,ri:2};c.sinB=f>3;c.cae=f>3?mn(1,(f-3)/3):0;var N="nieve",X=null,O="off",U="punto",Li="linea";c.tm=[todas(N),[N,X,X,N,X,X,X,X,X],[N,O,X,N,X,N,X,X,X],[O,O,N,O,X,O,X,X,X],[O,O,O,O,N,O,X,X,X],[O,O,O,O,O,O,N,N,X],[O,O,O,O,O,O,Li,Li,N],[O,O,O,O,O,O,U,U,Li],[O,O,O,O,O,O,O,U,Li],[O,O,O,O,O,O,O,O,U],[O,O,O,O,O,O,O,O,U],[O,O,O,O,O,O,O,O,U]][f];c.tmt=[1,1,1,1,1,1,.9,.9,.4,1.3,.85,.45][f];if(f===6||f===7||f===8)c.pol=[.12,.5,.85][f-6]}};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st]||{},c=K.k?claves(f,K.k):{},q={};for(var k in c)q[k]=c[k];if(K.f)K.f(q,f,n,w,E);E=ctl3(E,q);if(q.mo)E.H.mo=q.mo;return E}
function fase3(st,f,n){var L=new Lz(264,232),J=pose3(st,f,n),c=J.c;
 if(c.F2){calca(L,fase2(c.F2[0],c.F2[1],8),0,0);if(c.des)destello(L,134,116,124*c.des,108*c.des,12,f+3,ROS);else carga(L,134,110,92,f*.3+.2,ROS,13,f);return L}
 var M=mco(J.ti.x,J.ti.y,J.ti.a,1),t=J.to,H=J.H,q,w=J.w,B;
 if(c.aro!=null)[0,.5].forEach(function(d){var u=md(c.aro+d,1),R0=58+u*22;L.f(function(X,Y){var q=Math.hypot(X-H.x,Y-H.y);return ab(q-R0)<(u<.6?1.9:1)&&md(at(Y-H.y,X-H.x)*20/TAU+f*.5,1)<.64},[0,0,264,232],ROS,u<.5?3:2,{fx:1,li:-1})});else if(!H.sin&&!H.pi&&st!=='tired'&&st!=='ko')halo(L,mn(174,H.x-4),H.y+2,w,ROS);
 if(c.est){[[-26,2],[0,3],[26,2]].forEach(function(e,i){cinta(L,[H.x-96+i*8,H.y-70+e[0]*.6,.6,H.x-70,H.y-40+e[0],6,H.x-20,H.y-10+e[0],11],ROS,e[1],0)})}
 /* brazo del cielo */
 B=J.bI;q=[0,0];if(!c.sinB)q=aislador(L,B.S[0],B.S[1],at(B.E[1]-B.S[1],B.E[0]-B.S[0]),3,8);
 pataA(L,J.P.D,{b:-1,c0:1,pf:-.45,n1:2,n2:3});
 torre(L,t,{pf:.42,c0:0,nb:2,r:.21,nt:7});
 pelvis(L,M,24,17);tinaco(L,M,24,18,{na:3});medidor(L,M,3,2,.95,w,ROS);
 pataA(L,J.P.I,{c0:0,n1:2,n2:3});gozne(L,J.P.I.H[0],J.P.I.H[1],7.6,MET,{so:[1,2,1]});
 if(!c.sinB){rayoB(L,[q[0],q[1],B.E[0],B.E[1],B.W[0]-cos(B.a)*0,B.W[1]-sin(B.a)*6],4.6,fl(w*2)+1,ROS,{ra:1});q=aislador(L,B.W[0]-cos(B.a)*8,B.W[1]-sin(B.a)*9,B.a,2,6);manoAn(L,q[0],q[1],B.a,B.cur,1,-1,ROS)}
 if(c.cae){var u=c.cae*c.cae;manoAn(L,30,mz(60,199,u),mz(-1.4,2.2,u),.9,1,-1,ROS)}
 /* cabeza */
 var C=cabezaP(L,H,J.g,w);if(C.G[2]&&!H.pi){q=C.G[2].V(0,12,-2);orejas(L,q[0],q[1],-2.5-(H.a-.13)*0,24,-.7,22,ROS,0)}
 if(C.G[0]&&!H.pi&&!(c.tm&&c.tm[0])){q=C.G[0].V(-11,0,0);estatica(L,q[0]+2,q[1]-9,15,18,fl(w*2)+3,CIA,10,1)}
 if(c.carga){q=C.M([0,26]);carga(L,q[0],q[1],80,c.carga,ROS,12,f)}
 if(c.ch){q=C.M([4,30]);descarga(L,q[0],q[1],.42,ROS,f,74*(.5+c.ch*.5),38*c.ch)}
 /* brazo que se acerca al jugador */
 if(!c.sinB){B=J.bD;q=aislador(L,B.S[0],B.S[1],at(B.E[1]-B.S[1],B.E[0]-B.S[0]),3,8.6);var W0=[B.W[0]-6-cos(B.a)*2,B.W[1]-sin(B.a)*2];rayoB(L,[q[0],q[1],B.E[0],B.E[1],W0[0],W0[1]],5.4,fl(w*2)+5,ROS,{ra:1});q=aislador(L,W0[0],W0[1],B.a,2,7);manoAn(L,q[0],q[1],B.a,B.cur,1.4,1,ROS)}
 if(c.cae){u=c.cae*c.cae;manoAn(L,mz(150,104,u),mz(160,208,u),mz(.3,-2.6,u),.8,1.2,1,ROS)}
 if(c.on)ondas(L,198,212,58,mn(1,c.on),ROS,.27);if(c.pol!=null){if(st==="atb")polvo(L,196,223,46,c.pol,8);else polvo(L,st==="ko"?190:72,224,60,c.pol,9)}
 if(c.des)destello(L,120,130,124*c.des,100*c.des,12,f+3,ROS);
 neon(L,[[60,20,264,232]],CEL,8,{co:.5,ai:10});
 return L}
/* limpieza final: ningún pixel solo */
function solos(L){var w=L.w,h=L.h,N=[-1,1,-w,w,-w-1,-w+1,w-1,w+1],v,x,y,i,k,j;for(v=0;v<2;v++){var Q=[];for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i])continue;var ig=0,C=[];for(k=0;k<8;k++){j=i+N[k];if(L.r[j]===L.r[i]&&L.t[j]===L.t[i]){ig=1;break}}if(ig)continue;for(k=0;k<8;k++){j=i+N[k];if(!L.r[j])continue;for(var q=0;q<C.length;q++)if(C[q][0]===L.r[j]&&C[q][1]===L.t[j])break;if(q===C.length)C.push([L.r[j],L.t[j],0]);C[q][2]+=k<4?1.5:1}C.sort(function(a,b){return b[2]-a[2]});if(C[0])Q.push([i,C[0][0],C[0][1]])}Q.forEach(function(e){L.r[e[0]]=e[1];L.t[e[0]]=e[2]})}return L}
/* ═════════ REGISTRO ═════════ */
function fin(L){return solos(L.junta([CIA,AMB,ROS],2)).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
function FA(fn,D,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NF(D),cps:CPS,vuelta:VUE,u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.antenon={fases:[FA(fase1,D1,[178,76],24),FA(fase2,D2,[130,84],24),FA(fase3,D3,[177,84],24)]};
})();
