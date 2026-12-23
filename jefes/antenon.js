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
function ojo(L,G,e){if(e.f){trazo(L,G,[e.x-e.w/2,e.y+(e.f>0?2:-2),e.x,e.y-e.f*3,e.x+e.w/2,e.y+(e.f>0?2:-2)],1.6);return}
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
 var P=G.P(p);L.cur(G.P(crece(p,1.5)),G.RP,2,{en:G.sc});L.cur(P,G.RP,4,{en:G.sc});var I=G.P(crece(p,-1.7)),u,id=L.n;L.cur(I,G.RP,e.lz?5:0,{en:G.sc});u=enP(sp(I,2,1,6));
 if(e.lz)return P;
 [[e.di||0,-1],[e.db||0,1]].forEach(function(d){if(!d[0])return;for(var i=0;i<d[0];i++){var x0=-e.w*.43+i*e.w*.86/d[0],w=e.w*.86/d[0],yy=d[1]*e.h*.5,a=R(x0+.3,yy*.86),b=R(x0+w-.3,yy*.86),t=R(x0+w*.5,yy-d[1]*e.h*(e.ld||.34));L.poly(G.P([a[0],a[1],b[0],b[1],t[0]+.7,t[1],t[0]-.7,t[1]]),G.RP,d[1]<0?5:4,{en:G.sc,cl:u})}});return P}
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
function orejas(L,x,y,a1,l1,a2,l2,RP,b){[[a1,l1],[a2,l2]].forEach(function(e,i){var X=x+(i?3:-3),q=[X+cos(e[0])*e[1]*.55,y+sin(e[0])*e[1]*.55],r=[X+cos(e[0]+(b||0)*(i?1:-1))*e[1],y+sin(e[0]+(b||0)*(i?1:-1))*e[1]];barra(L,q[0],q[1],r[0],r[1],1,MET,4);barra(L,X,y,q[0],q[1],2,MET,[5,3]);L.ell(r[0],r[1],3,3,RP,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:3},{});L.pt(r[0]-1,r[1]-1,RP,5,{})});L.ell(x,y+1,7,3.6,PLA,function(X,Y,A){return A.ny<-.2?4:2},{so:[0,2,1]})}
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
 SN:[93,98],EN:[121,140],WN:[136,96],aN:-.5,mN:'perilla',SF:[114,96],EF:[162,142],WF:[219,124],aF:-1.0,
 tv:{x:180,y:79+c*1.2,yaw:.56,pit:.3,rol:-.2+b*.02,k:1,w:80,h:60,d:44},cu:[-.35,44,0],ya:[-46,-82],yg:0,
 pl:{x:239,y:87,r:22,a:.12,sq:.6},v:-.25+b*.2,per:b*.5,or:[-2.25,33,-.8,30],
 g:{oi:{x:-14,y:-4,w:20,h:19,ar:[.1,.0],ab:[0,.08],mx:.85,my:.1},od:{x:14.5,y:-2,w:17,h:15,ar:[.36,.36],ab:[.16,.05],mx:.85,my:.1,pu:.5},ci:{x:-15,y:-18.6,w:18,a:-.2,c:2.6},cd:{x:15.4,y:-9.4,w:19,a:.1},bo:[-15,14,-9,14,-7,11.6,-3.6,17.4,0,11.4,3,16,7,12.4,12,11.6,17,8.6,19.4,4.6]}}}
/* las claves se escriben en absoluto y se guardan como diferencia contra el reposo */
function dif(a,b){if(b==null)return b;if(typeof b==="string"||typeof b==="boolean"||a==null||typeof a==="string")return b;if(typeof b==="number")return b-a;if(Array.isArray(b))return b.map(function(v,i){return dif(a[i],v)});var r={},k;for(k in b)r[k]=dif(a[k],b[k]);return r}
var D1={},B1=base1(0);
D1.ata=[[-1,{}],[5,dif(B1,{ti:{x:90,y:122,a:.46},HN:[74,149],KN:[52,181],AN:[27,206],fN:.46,HF:[94,151],KF:[138,163],AF:[151,209],fF:0,
  SN:[86,103],EN:[60,120],WN:[40,103],aN:-2.75,mN:"abierta",eN:-1,kN:1.08,SF:[112,102],EF:[132,152],WF:[172,152],aF:-.5,
  tv:{x:190,y:76,yaw:.74,pit:.2,rol:-.1,k:1.08,d:36},cu:[-.34,27,.72],ya:[-46,-64],yg:-.8,pl:{x:197,y:144,r:22,a:.2,sq:.5},v:-2.1,or:[-2.8,33,-2.35,32],
  g:{oi:{x:-15,y:-10,w:21,h:16,ar:[.05,.5],ab:[0,0],mx:.7,my:.2},od:{x:14,y:-10,w:19,h:16,ar:[.5,.05],ab:[0,0],mx:.5,my:.2},ci:{x:-15,y:-19,w:22,a:.42,c:0},cd:{x:14,y:-19,w:20,a:-.4,c:0},ba:{x:0,y:12,w:40,h:22,lz:1,ce:2}}})],[11.5,{}]];
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(typeof K==="function")return K(f,n,E,w);if(K)E=suma(E,claves(f,K));return E}
function fase1(st,f,n){var L=new Lz(264,232),J=pose1(st,f,n),M=mco(J.ti.x,J.ti.y,J.ti.a,1),W=26,Hh=28,q,i;
 /* atrás: antena de azotea con el tendedero */
 var a0=M([-10,-10]),mt=J.ya?[a0[0]+J.ya[0],a0[1]+J.ya[1]]:M([-37,-92]);yagi(L,a0[0],a0[1],mt[0],mt[1],(J.yg||0)+J.ti.a+.1,46,{});
 var yb=(J.yg||0)+J.ti.a+.1,c0=[mt[0]-cos(yb)*19,mt[1]-sin(yb)*19+1],c1=M([-10,-46]),sg=13;function cu(u){return[mz(c0[0],c1[0],u),mz(c0[1],c1[1],u)+sin(u*PI)*sg*(1-ab(J.v)*.4)]}
 var cp=[];for(i=0;i<=8;i++){q=cu(i/8);cp.push(q[0],q[1])}
 [["calceta",.14,1.05],["playera",.5,1.12],["calzon",.94,1.1]].forEach(function(e,i){q=cu(e[1]);prenda(L,e[0],q[0],q[1],J.v,e[2],i*1.7+J.w)});L.ln(cp,BLA,3,{sp:1});
 /* pierna y brazo de allá */
 pata(L,J.HF,J.KF,J.AF,6.2,5.4,{b:-1,c0:1,pf:0,n1:3,n2:4});block(L,J.AF[0],J.AF[1]+15,J.fF,.92,-1);
 telesc(L,J.SF,J.EF,4.6,4,2,{b:-1});telesc(L,J.EF,J.WF,3.8,3,3,{b:-1});gozne(L,J.EF[0],J.EF[1],5,MET);
 /* plato en la oreja */
 var pl=J.pl;barra(L,J.WF[0]+2,J.WF[1],pl.x-6,pl.y+8,3,MET,[4,3,1]);platoP(L,pl.x,pl.y,pl.r,pl.a,pl.sq,{fo:15,so:[2,3,1]});guante(L,J.WF[0],J.WF[1],J.aF,"agarra",1,.9);
 /* cuello */
 var tv=J.tv,V=camara(tv),nb=V(0,-4,-tv.d*.5-14),nk=M([0,-Hh-6]),cu1=[nk[0]+cos(-PI/2+J.cu[0])*J.cu[1],nk[1]+sin(-PI/2+J.cu[0])*J.cu[1]],cu2=[mz(cu1[0],nb[0],.5)+6,mn(cu1[1],nb[1])-18*(1-J.cu[2])];
 poliducto(L,[nk[0],nk[1],7.4,cu1[0],cu1[1],6.8,cu2[0],cu2[1],6.4,nb[0],nb[1],6]);
 /* coaxial: de la tele a la panza, y uno que cuelga con su clavija */
 q=V(-tv.w*.3,-tv.h*.36,-tv.d*.8);var tp=M([16,-Hh+4]);cable(L,[q[0],q[1],mz(q[0],tp[0],.35),mz(q[1],tp[1],.5)+20+J.v*4,mz(q[0],tp[0],.75),mz(q[1],tp[1],.8)+14+J.v*3,tp[0],tp[1]],1.5);
 var k0=M([-14,Hh+6]),kv=J.v*14,ku=1-mn(.6,mx(0,ab(J.v)-.4)*.26);cable(L,[k0[0],k0[1],k0[0]-10+kv*.3,k0[1]+22*ku,k0[0]-6+kv*.7,k0[1]+42*ku,k0[0]-11+kv,k0[1]+54*ku],1.6);clavija(L,k0[0]-11+kv,k0[1]+55*ku,1.9-mn(0,J.v+.3)*.5);
 /* base de fierro y panza */
 pelvis(L,M,W,Hh);
 tinaco(L,M,W,Hh,{});
 medidor(L,M,-7,9,.95,J.w,CIA);
 pata(L,J.HN,J.KN,J.AN,7,6.4,{c0:0,pf:0,n1:3,n2:3});gozne(L,J.HN[0],J.HN[1],7,MET,{so:[1,2,1]});block(L,J.AN[0],J.AN[1]+15,J.fN,1.05,0);
 /* tele */
 var G=tele(L,{x:tv.x,y:tv.y,yaw:tv.yaw,pit:tv.pit,rol:tv.rol,k:tv.k,w:tv.w,h:tv.h,d:tv.d,D:330,per:J.per,RP:CIA});
 var g=J.g;ojo(L,G,g.oi);ojo(L,G,g.od);ceja(L,G,g.ci);ceja(L,G,g.cd);if(g.ba)bocaA(L,G,g.ba);else trazo(L,G,g.bo,1.3,{sp:0});reflejo(L,G);
 q=V(2,tv.h/2,-4);orejas(L,q[0],q[1],J.or[0],J.or[1],J.or[2],J.or[3],CIA,0);papelAlu(L,q[0]-3+cos(J.or[0])*J.or[1]*.62,q[1]+sin(J.or[0])*J.or[1]*.62,J.or[0]);
 if(J.g.ba&&J.g.ba.lz){q=G.Q(J.g.ba.x+4,J.g.ba.y);descarga(L,q[0],q[1],.16,CIA,f,43,23)}
 /* brazo de acá con la perilla */
 telesc(L,J.SN,J.EN,5,4.4,2,{so:[2,2,1]});telesc(L,J.EN,J.WN,4.2,3.4,3,{so:[2,2,1]});gozne(L,J.EN[0],J.EN[1],5.6,MET,{so:[1,2,1]});gozne(L,J.SN[0],J.SN[1],7,ROJ,{so:[1,2,1]});
 guante(L,J.WN[0],J.WN[1],J.aN,J.mN,J.eN||1,J.kN||.95);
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
function pavo(L,F,w){var n=F.n||9,i,or=[],am=(F.a0+F.a1)/2;for(i=0;i<n;i++)or.push(i);or.sort(function(a,b){return ab(b-(n-1)/2)-ab(a-(n-1)/2)});
 or.forEach(function(i){var u=i/(n-1),a=mz(am,mz(F.a0,F.a1,u),F.ab),r=F.r*(i%2?F.al||.9:1)*(1+sin(w+i*.8)*.015);gajo(L,F.x,F.y,a+sin(w+i*.7)*.012,F.r*.2,r,F.r*(i%2?.106:.128)*(F.an||1),{b:0,hi:i<n/2?1:0,lu:i>0&&i<n*.42?1:0,lz:F.lz&&F.lz[i],so:null})});L.ell(F.x,F.y,F.r*.24,F.r*.24,PAV,function(X,Y,A){return A.d>.72?(luzN(A.nx,A.ny)>0?4:2):A.d>.5?0:luzN(A.nx,A.ny)>-.2?2:1},{})}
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
 F:{x:122,y:112+b,a0:-3.62,a1:-.2,ab:1,r:106,n:11,al:.9},
 P:{NI:{H:[102,157],K:[42,112+b],A:[24,206],f:0,pk:1},FI:{H:[110,150],K:[78,124+b],A:[70,193],f:0,pk:.84},FD:{H:[146,150],K:[190,122+b],A:[194,196],f:0,pk:.88},ND:{H:[159,162],K:[221,113+b*1.4],A:[238,165+b*2.4],f:.32+b*.04,pk:1,pp:1.3}},
 T:[{x:139+d*1.2,y:42+b*1.6,yaw:.52,pit:.1,rol:-.17},{x:121+d*.8,y:74+b*1.5,yaw:.34,pit:.1,rol:.09},{x:132,y:114+b*1.3,yaw:.44,pit:.18,rol:-.08}],
 or:[-2.7,33,-.5,29],
 g:{ci:{x:-9,y:-1,w:16,a:.42,c:0,g:2.2},cd:{x:9,y:-1,w:16,a:-.42,c:0,g:2.2},oi:{x:-13.5,y:0,w:21,h:20,ar:[.0,.3],ab:[0,.05],mx:.75,my:.1,pu:.4},od:{x:13.5,y:0,w:19,h:19,ar:[.32,.0],ab:[.05,0],mx:.75,my:.1,pu:.4},ba:{x:0,y:0,w:52,h:22,ce:5,di:6,db:5,ld:.5}}}}
var D2={},B2=base2(0);
D2.ata=[[-1,{}],[5,dif(B2,{hub:{x:104,y:156,a:.16},F:{x:112,y:122,a0:-4.0,a1:-1.35,ab:.9,r:108,al:.76},
 P:{NI:{H:[84,158],K:[40,116],A:[17,205]},FI:{H:[92,150],K:[62,130],A:[56,192]},FD:{H:[124,152],K:[166,146],A:[172,195]},ND:{H:[134,164],K:[196,160],A:[232,203],f:0,pp:1.12}},
 T:[{x:146,y:52,yaw:.62,pit:.05,rol:.14},{x:158,y:82,yaw:.66,pit:.12,rol:-.12},{x:178,y:120,yaw:.72,pit:.24,rol:-.2}],or:[-2.9,33,-2.5,34],nk:1,
 g:{ci:{a:.6,y:1},cd:{a:-.6,y:1},oi:{ar:[.05,.5],mx:.6,pu:.34},od:{ar:[.5,.05],mx:.6,pu:.34},ba:{x:0,y:1,w:54,h:28,lz:1,ce:0}}})],[11.5,{}]];
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(typeof K==="function")return K(f,n,E,w);if(K)E=suma(E,claves(f,K));return E}
var MO2=[{mod:"plast",RC:BLA,w:46,h:27,d:24,pw:0,vi:3.4,ch:4},{mod:"plast",RC:ROJ,w:66,h:35,d:30,pw:0,vi:4.2,ch:7},{mod:"madera",RC:MAD,w:80,h:44,d:36,pw:11,vi:4.4}];
function fase2(st,f,n){var L=new Lz(264,232),J=pose2(st,f,n),i,G=[],M=mco(J.hub.x,J.hub.y,J.hub.a,1);
 if(!J.F.lz)J.F.lz=barre(J.F.n,J.w);pavo(L,J.F,J.w);
 pataA(L,J.P.FI,{b:-1,c0:1,n1:3,n2:6});pataA(L,J.P.FD,{b:-1,c0:0,pf:-.5,n1:3,n2:6});
 pelvis(L,M,30,16);tinaco(L,M,30,17,{na:3});medidor(L,M,4,3,.9,J.w,AMB);
 /* cuello: en reposo queda escondido; en el latigazo se estira */
 if(J.nk>.05){var T2=J.T[2],nb=camara({x:T2.x,y:T2.y,yaw:T2.yaw,pit:T2.pit,rol:T2.rol,D:300})(0,2,-28),nk=M([4,-22]);poliducto(L,[nk[0],nk[1],8.4,mz(nk[0],nb[0],.3)-2,mn(nk[1],nb[1])-4,8,mz(nk[0],nb[0],.7),mn(nk[1],nb[1])-8,7.6,nb[0],nb[1],7.4])}
 /* torre de teles: de abajo hacia arriba, cada una encima de la otra */
 [2,1,0].forEach(function(i){var o={},k,t=J.T[i];for(k in MO2[i])o[k]=MO2[i][k];for(k in t)o[k]=t[k];o.D=300;o.RP=AMB;o.per=J.w;G[i]=tele(L,o)});
 var g=J.g;ceja(L,G[0],g.ci);ceja(L,G[0],g.cd);ojo(L,G[1],g.oi);ojo(L,G[1],g.od);bocaA(L,G[2],g.ba);reflejo(L,G[2]);
 var q=G[0].V(1,13.5,-2);orejas(L,q[0],q[1],J.or[0],J.or[1],J.or[2],J.or[3],AMB,0);
 if(g.ba.lz){q=G[2].Q(g.ba.x+6,g.ba.y);descarga(L,q[0],q[1],.22,AMB,f,50,28)}
 pataA(L,J.P.NI,{c0:0,n1:4,n2:7});pataA(L,J.P.ND,{c0:1,pf:-.5,n1:4,n2:4});gozne(L,J.P.NI.H[0],J.P.NI.H[1],7.6,MET,{so:[1,2,1]});gozne(L,J.P.ND.H[0],J.P.ND.H[1],7.6,MET,{so:[1,2,1]});
 neon(L,[[140,0,264,232]],CEL,5,{co:.45});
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
 [bL,bR,oL,oR].forEach(function(p){P(crece(p,2),2)});P([-3,-56,0,-56,1,-45,-1,-43],3);P([8,-56,11,-56,8,-43,6,-45],3);
 [bL,bR].forEach(function(p){P(p,3);P(crece(p,-1.3),4)});[oL,oR].forEach(function(p){P(p,3);P(crece(p,-1.2),5)});
 [[-22,-6,oL],[27,-8,oR]].forEach(function(q){var X=q[0]+mu[0]*9,Y=q[1]+mu[1]*3,u=enP(crece(q[2],-1.2)),c=[X-9,Y-9,X+9,Y+9];T.push([function(x,y){return Math.hypot((x-X)/6.6,(y-Y)/7.6)<1&&u(x,y)},3,c]);T.push([function(x,y){return Math.hypot((x-X)/3.9,(y-Y)/5.4)<1&&u(x,y)},0,c]);T.push([function(x,y){return x>=X-3.4&&x<X-.8&&y>=Y-4&&y<Y-1.4&&u(x,y)},5,c])});
 /* boca: mueca de sierra. arr y abj son sus dos labios de izquierda a derecha */
 var d=ab_*14,u,arr=[-55,4,-42,10-d*.1,-24,13-d*.4,-2,14-d*.5,20,12-d*.4,40,7-d*.1,56,-2],abj=[-55,8,-44,23+d*.5,-24,34+d,-2,38+d,22,35+d,42,23+d*.6,56,3];
 function rv(p){var o=[];for(var i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o}
 var bo=arr.concat(rv(abj));P(crece(bo,2.4),2);P(bo,3);P(crece(bo,-1.7),e.lz?5:0);
 function en(q,u){var i=cl(u,0,1)*(q.length/2-1),a=mn(q.length/2-2,fl(i)),t=i-a;return[mz(q[a*2],q[a*2+2],t),mz(q[a*2+1],q[a*2+3],t)]}
 if(!e.lz){var N1=9,N3=8;for(n=0;n<N1;n++){var u0=(n+.5)/N1,p0=en(arr,(n+.04)/N1),p1=en(arr,(n+.96)/N1),q=en(abj,u0),m=en(arr,u0),h=q[1]-m[1];P([p0[0],p0[1]+1.4,m[0],m[1]+1.4,p1[0],p1[1]+1.4,m[0]+.6,m[1]+h*(n%2?.62:.5),m[0]-.6,m[1]+h*(n%2?.62:.5)],5)}}
 else{N1=9;for(n=0;n<N1;n++){u0=(n+.5)/N1;p0=en(arr,(n+.08)/N1);p1=en(arr,(n+.92)/N1);m=en(arr,u0);P([p0[0],p0[1]+1,p1[0],p1[1]+1,m[0],m[1]+13],2);p0=en(abj,(n+.08)/N1);p1=en(abj,(n+.92)/N1);m=en(abj,u0);P([p0[0],p0[1]-1,p1[0],p1[1]-1,m[0],m[1]-11],2)}}
 if(!e.lz){N1=9;
  for(n=0;n<N3;n++){u0=(n+1)/N1;p0=en(abj,(n+.6)/N1);p1=en(abj,(n+1.4)/N1);q=en(arr,u0);m=en(abj,u0);h=m[1]-q[1];P([p0[0],p0[1]-1.4,m[0],m[1]-1.4,p1[0],p1[1]-1.4,m[0]+.6,m[1]-h*.42,m[0]-.6,m[1]-h*.42],4)}}
 return function(x,y){for(var i=T.length-1;i>=0;i--){var c=T[i][2];if(x<c[0]||x>c[2]||y<c[1]||y>c[3])continue;if(T[i][0](x,y))return T[i][1]}return 1}}
/* las pantallas de la cabeza: lugar y giro en medidas de la cabeza, modelo y qué tan corrida trae la señal */
var PAN=[{x:-55,y:4,w:22,h:20,d:16,r:.24,RC:PAV,mod:"lata",ti:"nieve",RP:CIA},{x:57,y:-3,w:20,h:18,d:14,r:-.3,RC:BLA,mod:"plast",ti:"barras"},
 {x:7,y:-53,w:42,h:24,d:20,r:-.1,RC:BLA,mod:"plast",dx:3},{x:6,y:53,w:40,h:22,d:16,r:.1,RC:PLA,mod:"lata",ti:"eq"},
 {x:38,y:19,w:42,h:38,d:20,r:-.16,RC:PAV,mod:"lata",dx:2,dy:1,gr:1},{x:-39,y:22,w:42,h:38,d:22,r:.12,RC:MET,mod:"lata",dx:-2},
 {x:-1,y:26,w:46,h:38,d:22,r:-.03,RC:GUA,mod:"plast",dy:1},
 {x:29,y:-19,w:50,h:42,d:24,r:-.09,RC:ROJ,mod:"plast",dx:1,q:1},{x:-24,y:-18,w:58,h:46,d:26,r:.07,RC:MAD,mod:"madera",gr:2,q:1}];
function cabezaP(L,H,g,w){var R0=rostro(g),M=mco(H.x,H.y,H.a,1),ex=1+(H.ex||0),i,Gs=[];
 PAN.forEach(function(p,i){var q=M([p.x*ex+(H.mo?H.mo[i]&&H.mo[i][0]||0:0),p.y*ex+(H.mo?H.mo[i]&&H.mo[i][1]||0:0)]),t=1,o={x:q[0],y:q[1]+sin(w+i*1.3)*.7,yaw:H.yaw+p.x*.0022,pit:H.pit+p.y*-.0016,rol:-H.a+p.r+(H.dr||0)*(i%2?1:-1),D:260,w:p.w,h:p.h,d:p.d,mod:p.mod,RC:p.RC,RP:p.RP||ROS,pw:0,vi:2.6,ch:p.mod==="plast"?4:2,jb:0,sq:.34},G=tele(L,o),W=L.w,k,X,Y,u;
  /* cada pantalla enseña el pedazo de cara que le toca, corrido por su propia falla */
  var cb=cj(G.scp),yy,xx;for(yy=mx(0,fl(cb[1]));yy<=mn(L.h-1,cb[3]);yy++)for(xx=mx(0,fl(cb[0]));xx<=mn(W-1,cb[2]);xx++){k=yy*W+xx;if(L.l[k]!==G.sc)continue;X=xx+.5;Y=yy+.5;u=M.inv(X-(q[0]-M([p.x,p.y])[0]),Y-(o.y-M([p.x,p.y])[1]));
   if(p.ti==="nieve"){var n=hh(fl(X/2),fl(Y),fl(w*3)+3);L.t[k]=n>.72?5:n>.45?3:n>.2?2:1}
   else if(p.ti==="barras"){var z=fl((G.uv(X,Y)[0]+1)*2.6);L.r[k]=[BLA,AMB,CEL,PAV,NEO,ROS][cl(z,0,5)];L.t[k]=[3,4,2,3,2,3][cl(z,0,5)]}
   else if(p.ti==="eq"){var e=G.uv(X,Y),c8=fl((e[0]+1)*5),h8=.25+.65*ab(sin(c8*1.7+w*2+1));L.t[k]=ab(e[0])>.84||ab(e[1])>.78?1:md((e[0]+1)*5,1)<.22||e[1]<.78-h8*1.5?1:md(Y,3)<1?2:e[1]<.1?5:4}
   else{var fi=!p.q&&md(fl(u[1]+w*3+i*7),19)<2?5:0;L.t[k]=R0(u[0]+(p.dx||0)+fi,u[1]+(p.dy||0))}}
  if(p.gr)estrella(L,G,p.gr);if(p.ti)reflejo(L,G);Gs.push(G)});return{M:M,G:Gs}}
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
 bI:{S:[42,92],E:[17,104+b],W:[24,48+b*2],a:-1.5,cur:.25},bD:{S:[76,98],E:[112,140+b],W:[166,166+b*2],a:.3,cur:.55},
 g:{ab:.1,ri:0,mu:[.5,.6],par:0}}}
var D3={},B3=base3(0);
D3.ata=[[-1,{}],[5,dif(B3,{to:[62,136,13, 32,112,15.5, 24,72,14, 50,42,12, 142,76,10],ti:{x:64,y:141,a:.16},
 P:{I:{H:[50,154],K:[27,175],A:[20,206]},D:{H:[78,154],K:[108,166],A:[112,206]}},
 H:{x:174,y:104,a:.36,yaw:.44,pit:.3,ex:.16,dr:.05},bI:{S:[62,40],E:[92,18],W:[136,24],a:.12,cur:-.1},bD:{S:[66,112],E:[112,140],W:[148,176],a:.75,cur:.75},
 g:{ab:1.3,ri:3,mu:[.7,.9],lz:1}})],[11.5,{}]];
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(typeof K==="function")return K(f,n,E,w);if(K)E=suma(E,claves(f,K));return E}
function fase3(st,f,n){var L=new Lz(264,232),J=pose3(st,f,n),M=mco(J.ti.x,J.ti.y,J.ti.a,1),t=J.to,H=J.H,q,w=J.w,B;
 halo(L,H.x-4,H.y+2,w,ROS);
 /* brazo del cielo */
 B=J.bI;q=aislador(L,B.S[0],B.S[1],at(B.E[1]-B.S[1],B.E[0]-B.S[0]),3,8);
 pataA(L,J.P.D,{b:-1,c0:1,pf:-.45,n1:2,n2:3});
 torre(L,t,{pf:.42,c0:0,nb:2,r:.21,nt:7});
 pelvis(L,M,24,17);tinaco(L,M,24,18,{na:3});medidor(L,M,3,2,.95,w,ROS);
 pataA(L,J.P.I,{c0:0,n1:2,n2:3});gozne(L,J.P.I.H[0],J.P.I.H[1],7.6,MET,{so:[1,2,1]});
 rayoB(L,[q[0],q[1],B.E[0],B.E[1],B.W[0],B.W[1]+6],4.6,fl(w*2)+1,ROS,{ra:1});q=aislador(L,B.W[0],B.W[1]+10,B.a,2,6);manoAn(L,q[0],q[1],B.a,B.cur,1,-1,ROS);
 /* cabeza */
 var C=cabezaP(L,H,J.g,w);q=C.G[2].V(0,12,-2);orejas(L,q[0],q[1],-2.5,24,-.7,22,ROS,0);
 q=C.G[0].V(-11,0,0);estatica(L,q[0]+2,q[1]-9,15,18,fl(w*2)+3,CIA,10,1);
 if(J.g.lz){q=C.M([4,30]);descarga(L,q[0],q[1],.42,ROS,f,74,38)}
 /* brazo que se acerca al jugador */
 B=J.bD;q=aislador(L,B.S[0],B.S[1],at(B.E[1]-B.S[1],B.E[0]-B.S[0]),3,8.6);rayoB(L,[q[0],q[1],B.E[0],B.E[1],B.W[0]-6,B.W[1]],5.4,fl(w*2)+5,ROS,{ra:1});q=aislador(L,B.W[0]-6,B.W[1],B.a,2,7);manoAn(L,q[0],q[1],B.a,B.cur,1.4,1,ROS);
 neon(L,[[60,20,264,232]],CEL,8,{co:.5,ai:10});
 return L}
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([CIA,AMB,ROS],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
function FA(fn,D,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NF(D),cps:CPS,vuelta:VUE,u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.antenon={fases:[FA(fase1,D1,[178,76],24),FA(fase2,D2,[130,84],24),FA(fase3,D3,[177,84],24)]};
})();
