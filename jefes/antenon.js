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
 var B=[0],s=0,lg=[];while(s<T-.01){var h=en(s).w*2*ca;h=mx(5,h);s+=h;B.push(s)}if(B.length>2&&(B[B.length-1]-T)>.5*(B[B.length-1]-B[B.length-2]))B.pop();var f=T/B[B.length-1];B=B.map(function(v){return v*f});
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
  if(mad&&i!==3){var k;for(k=0;k<3;k++){var u=[-.5,.08,.6][k],z0=[-.9,-.5,-.95][k],z1=[.5,.95,.35][k];L.ln(pr(i<2?[(i?W:-W),u*H,z0*Dp,(i?W:-W),u*H+1,z1*Dp]:[u*W,H,z0*Dp,u*W+2,H,z1*Dp]),R,-1,{en:gb,rel:1})}}
  if(mad&&i<1)for(k=0;k<4;k++)L.ln(pr([-W,-H*(.3+k*.13),-Dp*.6,-W,-H*(.3+k*.13),Dp*.1]),R,1+b,{en:gb});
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
 [[e.di||0,-1],[e.db||0,1]].forEach(function(d){if(!d[0])return;for(var i=0;i<d[0];i++){var x0=-e.w*.42+i*e.w*.84/d[0],w=e.w*.84/d[0],yy=d[1]*e.h*.5,a=R(x0+.4,yy*1.05),b=R(x0+w-.4,yy*1.05),t=R(x0+w*.5,yy-d[1]*e.h*(e.ld||.34));L.poly(G.P([a[0],a[1],b[0],b[1],t[0],t[1]]),G.RP,5,{en:G.sc,cl:u})}});return P}
/* ═════════ 05 · FASE 1 · EL VECINO CHISMOSO ═════════ */
/* marco local: gira, escala y espeja listas de puntos (es=-1 espejo) */
function mco(x,y,a,k,es){k=k||1;es=es||1;var c=cos(a||0),s=sin(a||0);var F=function(p){var o=[];for(var i=0;i<p.length;i+=2){var X=p[i]*k*es,Y=p[i+1]*k;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o};F.inv=function(X,Y){X-=x;Y-=y;return[(X*c+Y*s)/k*es,(-X*s+Y*c)/k]};F.a=a||0;F.k=k;F.es=es;return F}
/* GUANTE de carnaza. Muñeca en el origen, dedos hacia +x, pulgar hacia +y. tipo: perilla (pellizca con el meñique parado) · agarra · abierta · senala */
function guante(L,x,y,a,tipo,es,k,o){o=o||{};k=k||1;var M=mco(x,y,a,k,1),g=++L.n,E=es||1,R=o.R||GUA;function m(p){var q=[];for(var i=0;i<p.length;i+=2)q.push(p[i],p[i+1]*E);return M(q)}
 function dedo(p,r,b){var q=m(p),t=[],n=q.length/2;for(var i=0;i<n;i++)t.push(q[i*2],q[i*2+1],(r-(i===n-1?.5:0))*k);L.tubo(t,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return(v>.42?4:v>-.3?3:2)+(b||0)},{})}
 function palma(p,b){var q=m(p),c=[0,0],n=q.length/2,i;for(i=0;i<n;i++){c[0]+=q[i*2]/n;c[1]+=q[i*2+1]/n}return L.cur(q,R,function(X,Y){var v=luzN((X-c[0])/(10*k),(Y-c[1])/(10*k));return(v>.32?4:v>-.42?3:2)+(b||0)},{D:5,so:[1,2,1]})}
 function puno(){/* puño de punto: vuelta azul con canto claro */var q=L.poly(m([-6,-7.6,3,-6.6,4,6.6,-6,7.6]),CEL,function(X,Y){var p=M.inv(X,Y);return p[0]<-3.6?2:md(p[1],3)<1?0:1},{so:[1,2,1]});L.ln(m([-6,-7.4,-6,7.4]),CEL,3,{en:q})}
 var P;
 if(tipo==="perilla"){dedo([7,-7,8,-15,12,-21],2.5,-0);dedo([10,-6,15,-13,21,-15],2.8);dedo([12,-4,20,-10,26,-8],3);P=palma([1,-6,8,-8.6,14,-5,15,1,12,6.5,5,8,0,5.6]);dedo([13,-2,21,-5,26,-1],3.1);dedo([5,6,14,9,24,3],3.3)}
 else if(tipo==="agarra"){P=palma([0,-7,7,-10,13,-9,15,0,13,9,6,9.6,0,6]);[[8.6,.96],[3.2,1],[-2.4,1],[-7.8,.9]].forEach(function(e){dedo([8,e[0]*.96,14.4,e[0],15.4,e[0]+.4,9.6,e[0]+1.2].slice(0,6),3*e[1])});dedo([3,-6,9,-12.6,16.4,-11],3.1)}
 else if(tipo==="senala"){P=palma([0,-7,8,-8.6,13,-5,14,3,10,8,3,8,0,6]);dedo([12,-5,21,-6,30,-5],3);[[0,1],[4.4,.95],[8,.85]].forEach(function(e){dedo([8,e[0],15,e[0],11,e[0]+1.6],2.9*e[1])});dedo([4,-6.6,11,-11,18,-9],3)}
 else{var c=o.cur||0;dedo([10,8-1,19-c,14,26-c*4,16+c*2],2.6);dedo([13,3.6,24-c,6,32-c*5,6.4+c*2],2.9);dedo([13.6,-1.4,25-c,-2.4,34-c*5,-3.6+c*3],3);dedo([12.6,-6,23-c,-11,30.6-c*5,-14+c*4],2.9);P=palma([0,-6,8,-9.4,14,-7,16,0,14,6,8,9.6,0,6.4]);dedo([4,-6,8,-14,14,-20],3.1)}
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
function pata(L,H,K,T,w0,w1,o){o=o||{};var b=o.b||0,q={pf:o.pf==null?.45:o.pf,b:b,c0:o.c0||0,ca:o.ca||1.15,nb:o.nb||2,r:.26,cm:99};pluma2(L,H,K,w0,q);q.c0++;q.pf=-q.pf;pluma2(L,K,T,w1,q);gozne(L,K[0],K[1],w0*.8,b<0?PLA:MET,{so:[1,2,1]})}
/* TINACO: panza de anillos. M marco local, W medio ancho, Hh medio alto */
function tinaco(L,M,W,Hh,o){o=o||{};var pr=function(y){var t=y/Hh;return W*(ab(t)>.8?1-(ab(t)-.8)*1.15:1)*(1-.05*t*t)},an=Hh*2/5;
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
/* descarga del láser: lengua de luz con orilla rota y ondas que se abren. a rumbo */
function descarga(L,x,y,a,RP,f,k,lg){k=k||1;lg=lg||60;var M=mco(x,y,a,k),o={fx:1,li:-1},j=f%2?1:-1;
 L.poly(M([-6,-9,10,-13,22,-20,20,-12,40,-19,34,-10,lg,-13-j,46,-4,lg+3,1,45,5,lg-5,12+j,34,10,38,19,20,12,21,21,9,13,-6,9]),RP,2,o);
 L.poly(M([-6,-7,12,-9,20,-14,20,-8,36,-12,32,-6,lg-8,-7,42,-2,lg-3,1,41,3,lg-12,7,31,6,32,12,18,8,17,14,8,9,-6,7]),RP,4,o);
 L.poly(M([-6,-5,16,-6,32,-3.4,lg-14,1,32,4,15,6,-6,5]),RP,5,o)}
function base1(w){var b=sin(w),c=cos(w),d=sin(w-.9);return{w:w,ti:{x:91+d*.6,y:112+b*1.4,a:-.27},HN:[101,149],KN:[133,176],AN:[101,209],HF:[117,146],KF:[160,168],AF:[151,206],fN:0,fF:.3,
 SN:[93,98],EN:[121,140],WN:[136,96],aN:-.5,mN:'perilla',SF:[114,96],EF:[162,142],WF:[219,124],aF:-1.0,
 tv:{x:180,y:79+c*1.2,yaw:.56,pit:.3,rol:-.2+b*.02,k:1,w:80,h:60,d:44},cu:[-.35,44,0],ya:[-46,-82],yg:0,
 pl:{x:239,y:87,r:22,a:.12,sq:.6},v:-.25+b*.2,per:b*.5,or:[-2.25,33,-.8,30],
 g:{oi:{x:-14,y:-4,w:20,h:19,ar:[.1,.0],ab:[0,.08],mx:.85,my:.1},od:{x:14.5,y:-2,w:17,h:15,ar:[.36,.36],ab:[.16,.05],mx:.85,my:.1,pu:.5},ci:{x:-15,y:-18.6,w:18,a:-.2,c:2.6},cd:{x:15.4,y:-9.4,w:19,a:.1},bo:[-15,14,-9,14,-7,11.6,-3.6,17.4,0,11.4,3,16,7,12.4,12,11.6,17,8.6,19.4,4.6]}}}
/* las claves se escriben en absoluto y se guardan como diferencia contra el reposo */
function dif(a,b){if(b==null)return b;if(typeof b==="string"||typeof b==="boolean"||a==null||typeof a==="string")return b;if(typeof b==="number")return b-a;if(Array.isArray(b))return b.map(function(v,i){return dif(a[i],v)});var r={},k;for(k in b)r[k]=dif(a[k],b[k]);return r}
var D1={},B1=base1(0);
D1.ata=[[-1,{}],[5,dif(B1,{ti:{x:90,y:122,a:.46},HN:[74,149],KN:[52,181],AN:[27,206],fN:.46,HF:[94,151],KF:[138,163],AF:[151,209],fF:0,
  SN:[86,103],EN:[56,118],WN:[29,100],aN:-2.75,mN:"abierta",eN:-1,kN:1.08,SF:[112,102],EF:[132,152],WF:[172,152],aF:-.5,
  tv:{x:190,y:76,yaw:.74,pit:.2,rol:-.1,k:1.08,d:36},cu:[-.62,30,.9],ya:[-46,-64],yg:-.8,pl:{x:197,y:144,r:22,a:.2,sq:.5},v:-2.1,or:[-2.8,33,-2.35,32],
  g:{oi:{x:-15,y:-10,w:21,h:16,ar:[.05,.5],ab:[0,0],mx:.7,my:.2},od:{x:14,y:-10,w:19,h:16,ar:[.5,.05],ab:[0,0],mx:.5,my:.2},ci:{x:-15,y:-19,w:22,a:.42,c:0},cd:{x:14,y:-19,w:20,a:-.4,c:0},ba:{x:0,y:12,w:40,h:22,lz:1,ce:2}}})],[11.5,{}]];
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(typeof K==="function")return K(f,n,E,w);if(K)E=suma(E,claves(f,K));return E}
function fase1(st,f,n){var L=new Lz(264,232),J=pose1(st,f,n),M=mco(J.ti.x,J.ti.y,J.ti.a,1),W=26,Hh=28,q,i;
 /* atrás: antena de azotea con el tendedero */
 var a0=M([-10,-10]),mt=J.ya?[a0[0]+J.ya[0],a0[1]+J.ya[1]]:M([-37,-92]);yagi(L,a0[0],a0[1],mt[0],mt[1],(J.yg||0)+J.ti.a+.1,46,{});
 var yb=(J.yg||0)+J.ti.a+.1,c0=[mt[0]-cos(yb)*19,mt[1]-sin(yb)*19+1],c1=M([-10,-46]),sg=13;function cu(u){return[mz(c0[0],c1[0],u),mz(c0[1],c1[1],u)+sin(u*PI)*sg*(1-ab(J.v)*.4)]}
 var cp=[];for(i=0;i<=8;i++){q=cu(i/8);cp.push(q[0],q[1])}
 [["calceta",.14,1.05],["playera",.5,1.12],["calzon",.94,1.1]].forEach(function(e,i){q=cu(e[1]);prenda(L,e[0],q[0],q[1],J.v,e[2],i*1.7+J.w)});L.ln(cp,BLA,3,{sp:1});
 /* pierna y brazo de allá */
 pata(L,J.HF,J.KF,J.AF,6.2,5.4,{b:-1,c0:1,pf:0});block(L,J.AF[0],J.AF[1]+15,J.fF,.92,-1);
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
 pata(L,J.HN,J.KN,J.AN,7,6.4,{c0:0,pf:0});gozne(L,J.HN[0],J.HN[1],7,MET,{so:[1,2,1]});block(L,J.AN[0],J.AN[1]+15,J.fN,1.05,0);
 /* tele */
 var G=tele(L,{x:tv.x,y:tv.y,yaw:tv.yaw,pit:tv.pit,rol:tv.rol,k:tv.k,w:tv.w,h:tv.h,d:tv.d,D:330,per:J.per,RP:CIA});
 var g=J.g;ojo(L,G,g.oi);ojo(L,G,g.od);ceja(L,G,g.ci);ceja(L,G,g.cd);if(g.ba)bocaA(L,G,g.ba);else trazo(L,G,g.bo,1.3,{sp:0});reflejo(L,G);
 q=V(2,tv.h/2,-4);orejas(L,q[0],q[1],J.or[0],J.or[1],J.or[2],J.or[3],CIA,0);papelAlu(L,q[0]-3+cos(J.or[0])*J.or[1]*.62,q[1]+sin(J.or[0])*J.or[1]*.62,J.or[0]);
 if(J.g.ba&&J.g.ba.lz){q=G.Q(J.g.ba.x+4,J.g.ba.y);descarga(L,q[0],q[1],.16,CIA,f,1,52)}
 /* brazo de acá con la perilla */
 telesc(L,J.SN,J.EN,5,4.4,2,{so:[2,2,1]});telesc(L,J.EN,J.WN,4.2,3.4,3,{so:[2,2,1]});gozne(L,J.EN[0],J.EN[1],5.6,MET,{so:[1,2,1]});gozne(L,J.SN[0],J.SN[1],7,ROJ,{so:[1,2,1]});
 guante(L,J.WN[0],J.WN[1],J.aN,J.mN,J.eN||1,J.kN||.95);
 neon(L,[[96,92,128,150],[120,150,150,196],[150,150,176,212],[230,60,262,112],[104,200,122,226]],NEO,5);
 return L}
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([CIA,AMB,ROS],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
function FA(fn,D,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NF(D),cps:CPS,vuelta:VUE,u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.antenon={fases:[FA(fase1,D1,[178,76],24)]};
})();
