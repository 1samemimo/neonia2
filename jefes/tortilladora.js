/* LA TORTILLADORA 3000 · jefa de la zona 9 (tortillería). Tres fases: Turno de la mañana (buey de fierro recargado en su brazo de prensa, con la banda de lengua),
   Producción al 300 % (torre de charolas en acordeón sobre dos bandas-oruga, cuatro prensas a destiempo), El comal (sol al rojo vivo, cuerpo de masa, la cara es la puerta del horno).
   Motor de rampas compartido con rueda.js. base1/2/3 es el reposo y D1/D2/D3 las claves de cada estado. Se dibuja viendo a la derecha. */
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
/* ═════════ 02 · PALETA ═════════ 0 es la línea del material; sombra a violeta, luz a amarillo */
var FIE=["#0e0c20","#231f42","#3d3d6c","#62699a","#93a2c8","#d5e2f2"],     /* fierro azul (fase 1) */
 FIV=["#120a20","#2c1a42","#4f3266","#7d568e","#b088b4","#ecd2e4"],         /* fierro violeta, ya caliente (fase 2) */
 FIQ=["#10070f","#2a1326","#4a2438","#77404c","#b06c62","#ecb698"],         /* fierro quemado (fase 3) */
 LAT=["#2b1220","#6d381c","#b36f1f","#eab43a","#ffeb94"],                   /* latón */
 ESM=["#35234a","#86698c","#cfb3ae","#f5e3c2","#fffbea"],                   /* esmalte crema */
 MAS=["#4e2a44","#a4705e","#dca878","#f7dcaa","#fff8dc"],                   /* masa */
 TOR=["#3e1c28","#8e4e30","#d8984a","#f4cf82","#fff0be"],                   /* tortilla */
 LUM=["#2c0818","#861a1e","#de4418","#ff8a20","#ffd24a","#fff8be"],         /* lumbre */
 ROJ=["#320a20","#78142e","#c42c3c","#f0604c","#ffa488"],                   /* rojo del delantal */
 BAN=["#260a24","#5e1436","#a42a48","#d8545c","#ff9a88"],                   /* hule de la banda-lengua */
 HUL=["#0a0714","#1a1430","#30284e","#4c4274","#7a70a4"],                   /* hule negro */
 VAP=["#5a5286","#908cba","#c6c6e4","#f4f4ff"],                             /* vapor */
 NEO=["#7a1a6a","#c8309a","#ff5cc0","#ffa8e0"],NEC=["#0f4a80","#1c8ec8","#4fdcf4","#c0fbff"],
 MET=FIE,PLA=HUL,ORO=LAT,FOC=LUM;
/* ═════════ 03 · PINCELES ═════════ */
function N2(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
function luzN(nx,ny){return-.55*nx-.75*ny}
function sq2(v){return sq(mx(0,v))}
function luzW(A){var v=luzN(A.nx,A.ny),w=sq(A.nx*A.nx+A.ny*A.ny);return ab(v)<w*.5?(A.ny>0||A.ny===0&&A.nx>0?-1:1)*w*.6:v}
function luzB(b){b=b||0;return function(x,y,A){var v=luzW(A);return(v>.3?4:v>-.35?3:2)+b}}
function barra(L,x1,y1,x2,y2,g,R,tt,op){var st=ab(y2-y1)>ab(x2-x1),o={g:g,gx:st?1:0},k,d=(g-1)/2;for(k in op||{})o[k]=op[k];return L.ln(st?[x1-d,y1,x2-d,y2]:[x1,y1-d,x2,y2-d],R,typeof tt==="number"?tt:function(u,i,j){return tt[mn(j,tt.length-1)]},o)}
function telesc(L,A1,B1,r0,r1,n,o){o=o||{};var i,d=N2(B1[0]-A1[0],B1[1]-A1[1]),l=Math.hypot(B1[0]-A1[0],B1[1]-A1[1]),R=o.R||MET,b=o.b||0;for(i=n-1;i>=0;i--){var s0=l*i/n,s1=l*(i+1)/n,r=mz(r0,r1,n>1?i/(n-1):0);L.f(function(x,y){var X=x-A1[0],Y=y-A1[1],s=X*d[0]+Y*d[1],w=-X*d[1]+Y*d[0];A.s=s;A.w=w/r;A.nx=-d[1]*A.w;A.ny=d[0]*A.w;return s>=s0-(i?1:0)&&s<=s1&&ab(w)<=r},[mn(A1[0],B1[0])-r0-2,mn(A1[1],B1[1])-r0-2,mx(A1[0],B1[0])+r0+2,mx(A1[1],B1[1])+r0+2],R,function(x,y,A){var v=luzW(A);if(A.s>s1-2.2)return v>0?4+b:2+b;return(v>.62?3:v>.2?5:v>-.2?3:v>-.62?2:1)+b},{so:i===0?o.so:null})}}
function gozne(L,x,y,r,R,o){R=R||MET;L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},o||{});if(r>3){L.ell(x,y,r*.46,r*.46,R,1,{});L.pt(x-.5,y-.5,R,4,{})}}
function cable(L,p,r,R,o){return L.tubo(p.length%3===0&&r==null?p:tr3(p,r),R||PLA,function(x,y,A){return luzN(A.nx,A.ny)>.25?3:1},o)}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],r);return o}
function neon(L,zs,R,se,o){o=o||{};var w=L.w,h=L.h,ai=o.ai||12,hit=[],x,y,i,j;for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i]||L.k[i]&1||L.r[i+1])continue;var z=0;for(j=0;j<zs.length;j++){var q=zs[j];if(x>=q[0]&&x<=q[2]&&y>=q[1]&&y<=q[3]){z=1;break}}if(!z)continue;for(j=2;j<=ai&&x+j<w;j++)if(L.r[i+j]){z=0;break}if(!z||L.r[i]===LUM||L.r[i]===TOR||vn(x/40,y/9,se)<(o.co||.4))continue;hit.push(i)}
 /* solo tramos de tres pixeles o más */var H={};hit.forEach(function(i){H[i]=1});function ve(i,d){var n=0;for(;n<3;n++){var k=i+d*w;if(H[k])i=k;else if(H[k-1])i=k-1;else if(H[k+1])i=k+1;else break}return n}hit=hit.filter(function(i){return ve(i,1)+ve(i,-1)>=2});
 hit.forEach(function(i){L.r[i]=R;L.t[i]=o.t==null?2:o.t;L.l[i]=-1})}
function ik(H,T,l1,l2,s){var dx=T[0]-H[0],dy=T[1]-H[1],d=mx(1,Math.hypot(dx,dy)),D=mn(d,(l1+l2)*.998),a=(l1*l1-l2*l2+D*D)/(2*D),h=sq2(l1*l1-a*a),k=d/D;return[H[0]+dx/d*a*k-dy/d*h*s,H[1]+dy/d*a*k+dx/d*h*s]}
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function gira(p,o,a,dx,dy){var c=cos(a),s=sin(a),X=p[0]-o[0],Y=p[1]-o[1];return[o[0]+X*c-Y*s+(dx||0),o[1]+X*s+Y*c+(dy||0)]}
function m2(a,b,t){return[mz(a[0],b[0],t),mz(a[1],b[1],t)]}
function carga(L,x,y,r,t,R,n,k){n=n||9;k=k||1;var o={fx:1,li:-1};for(var i=0;i<n;i++){var a=i/n*TAU+(i%2)*.2+k*.3,u=1-md(t+i*.37,1),q=r*(.74+u*.42),l=r*(.1+.3*u*(1-u)*2),c=cos(a),s=sin(a)*.92;if(y+s*(q+l)<3||x+c*(q+l)>261||x+c*(q+l)<3)continue;L.poly([x+c*q-s*1.3,y+s*q+c*1.3,x+c*(q+l),y+s*(q+l),x+c*q+s*1.3,y+s*q-c*1.3,x+c*(q-l*.4),y+s*(q-l*.4)],R,u>.6?3:4,o)}}
function calca(L,P,dx,dy,fn){for(var y=0;y<L.h;y++)for(var x=0;x<L.w;x++){var X=x-dx,Y=y-dy;if(X<0||Y<0||X>=P.w||Y>=P.h)continue;var j=Y*P.w+X,k=y*L.w+x;if(!P.r[j])continue;if(fn&&!fn(X,Y))continue;L.r[k]=P.r[j];L.t[k]=P.t[j];L.l[k]=P.l[j];L.k[k]=P.k[j]}}
function destello(L,x,y,rx,ry,n,se,R){[[1,3],[.74,4],[.46,5]].forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var a=i/(n*2)*TAU+.1,k=(i%2?.36:.7+hh(i,se,1)*.5)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,R,q[1],{fx:1,li:-1})})}
function mco(x,y,a,k,es){k=k||1;es=es||1;var c=cos(a||0),s=sin(a||0);var F=function(p){var o=[];for(var i=0;i<p.length;i+=2){var X=p[i]*k*es,Y=p[i+1]*k;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o};F.inv=function(X,Y){X-=x;Y-=y;return[(X*c+Y*s)/k*es,(-X*s+Y*c)/k]};F.a=a||0;F.k=k;F.es=es;return F}
var POL=["#3a2f5c","#7d719c","#b9aec6","#e6dde2"];
function polvo(L,x,y,w,t,n,sb){n=n||6;for(var i=0;i<n;i++){var u=(i/(n-1)-.5)*2,X=x+u*w*(.55+t*.6),Y=y-(1-ab(u))*5*(1-t)-t*4-hh(i,3,5)*3,r=(2.6+hh(i,2,1)*3.4)*(1-t*.75)*(w>40?1.35:1);if(r<1)continue;L.ell(X,Y,r*1.25,r,POL,2,{fx:0,li:-1,sb:sb});L.ell(X-r*.3,Y-r*.35,r*.7,r*.5,POL,3,{li:-1,sb:sb})}}
function solos(L){var w=L.w,h=L.h,N=[-1,1,-w,w,-w-1,-w+1,w-1,w+1],v,x,y,i,k,j;for(v=0;v<2;v++){var Q=[];for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i])continue;var ig=0,C=[];for(k=0;k<8;k++){j=i+N[k];if(L.r[j]===L.r[i]&&L.t[j]===L.t[i]){ig=1;break}}if(ig)continue;for(k=0;k<8;k++){j=i+N[k];if(!L.r[j])continue;for(var q=0;q<C.length;q++)if(C[q][0]===L.r[j]&&C[q][1]===L.t[j])break;if(q===C.length)C.push([L.r[j],L.t[j],0]);C[q][2]+=k<4?1.5:1}C.sort(function(a,b){return b[2]-a[2]});if(C[0])Q.push([i,C[0][0],C[0][1]])}Q.forEach(function(e){L.r[e[0]]=e[1];L.t[e[0]]=e[2]})}return L}
/* ═════════ 08 · MOVIMIENTO ═════════ cada estado son claves (diferencias contra el reposo) y encima física: lo que cuelga y lo blando se calcula con péndulos y resortes
   sobre la serie completa de cuadros; por eso llega tarde, se pasa y cierra la vuelta solo. */
var VU={idle:1,run:1,tired:1},NFR={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};
/* resorte: sigue una serie con retraso y se pasa de largo */
function amort(S,vu,k,c){var n=S.length,o=[],x=S[0],v=0,i,q,j,T=vu?6:1;for(q=0;q<T;q++)for(i=0;i<n;i++){var p=S[i?i-1:vu?n-1:0];for(j=1;j<=6;j++){var a=p+(S[i]-p)*j/6;v+=(k*(a-x)-c*v)/6;x+=v/6}o[i]=x}return o}
/* péndulo: X,Y serie del ancla. o: L largo, g gravedad, c freno, fx,fy fuerza extra por cuadro, lim tope. Regresa ángulo (0 cuelga recto, positivo a la derecha) */
function pendulo(X,Y,o){var n=X.length,vu=o.vu,L=o.L||16,g=(o.g||.44)*L,c=o.c==null?.24:o.c,lim=o.lim||1.5,th=o.th||0,w=0,R=[],q,i,j,T=vu?7:1,tp=o.tp||9;function v(A,i){return vu?A[md(i,n)]:A[cl(i,0,n-1)]}
 for(q=0;q<T;q++)for(i=0;i<n;i++){var ax=cl(v(X,i+1)-2*v(X,i)+v(X,i-1),-tp,tp)*.8,ay=cl(v(Y,i+1)-2*v(Y,i)+v(Y,i-1),-tp,tp)*.8,fx=(o.fx?v(o.fx,i):0)-ax,fy=g+(o.fy?v(o.fy,i):0)-ay;for(j=0;j<8;j++){w+=((fx*cos(th)-fy*sin(th))/L-c*w)/8;th+=w/8;if(th>lim){th=lim;w*=-.2}if(th<-lim){th=-lim;w*=-.2}if(o.piso){/* no se entierra: lo que toca el suelo se arrastra hacia atrás */var m=Math.acos(cl((o.piso-v(Y,i))/o.lp,-1,1)),tt=md(th+PI,TAU)-PI;if(ab(tt)<m){var q2=tt>-.5?m:-m;w+=(q2-tt)*.3;th+=q2-tt}}}R[i]=th}return R}
/* las claves se escriben en absoluto y se guardan como diferencia contra el reposo */
function dif(a,b){if(b==null)return b;if(typeof b==="string"||typeof b==="boolean"||a==null||typeof a==="string")return b;if(typeof b==="number")return b-a;if(Array.isArray(b))return b.map(function(v,i){return dif(a[i],v)});var r={},k;for(k in b)r[k]=dif(a[k],b[k]);return r}
function serie(P,fn){return P.map(fn)}
/* lámina nueva; margen sólo lo usa la prueba de desborde */
var MG=TALLER.margen||0;function lamina(J){var L=new Lz(264+2*MG,232+2*MG);L.ox=MG+rd(J.ox||0);L.oy=MG+rd(J.oy||0);return L}
var SER={};
function series(k,st,n,pose,fis){var id=k+st;if(SER[id])return SER[id];var P=[],f;for(f=0;f<n;f++)P.push(pose(st,f,n));return SER[id]={P:P,F:fis(P,!!VU[st],st),n:n}}
/* ═════════ EFECTOS ═════════ */
/* barrido: cinta por donde de verdad pasó la pieza entre el cuadro anterior y éste. pos(u) → [x,y] en el cuadro fraccionario u */
function barrido(L,pos,f0,f1,w,C,o){o=o||{};var p=[],i,n=o.n||4;for(i=0;i<=n;i++){var u=i/n,a_=mz(f0,f1,u),q=pos(a_);if(i<n){/* se redondea la trayectoria: arco, no esquina */var h_=.55*(1-u*.4),qa=pos(a_-h_),qb=pos(a_+h_);q=[(q[0]+qa[0]+qb[0])/3,(q[1]+qa[1]+qb[1])/3]}p.push(q[0],q[1],mx(.6,w*Math.pow(u,1.15)*(1-.25*Math.pow(u,8))))}
 L.tubo(p,C,function(x,y,A){var e=A.u<.35?1:0;return A.w>.5?1:A.w>.02?2:A.w>-.5?3-e:4-e*2},{fx:1,li:-1,D:4,sb:o.sb==null?1:o.sb});
 /* hilos sueltos: no se ve parejo ni de máquina */
 [[1.35,.35],[-1.25,.5]].forEach(function(e,j){var l=[];for(i=rd(n*e[1]);i<=n-1;i++){var a=p[i*3],b=p[i*3+1],d=N2(p[mn(n,i+1)*3]-a,p[mn(n,i+1)*3+1]-b);l.push(a-d[1]*w*e[0],b+d[0]*w*e[0])}if(l.length>3)L.ln(l,C,j?3:2,{fx:1,sb:1,sp:1})})}
/* líneas de velocidad */
function rayas(L,x,y,w,h,n,se,C,es,sb){for(var i=0;i<n;i++){var Y=rd(y+(i+hh(i,se,1)*.8)/n*h),l=w*(.3+hh(i,se,2)*.7),X=x+hh(i,se,3)*(w-l);L.rec(rd(X),Y,rd(l),hh(i,se,4)>.6?2:1,C,hh(i,se,5)>.5?4:3,{fx:1,li:-1,sb:sb==null?1:sb})}}
/* grieta del piso que se abre desde el golpe */
function rajada(L,x,y,w,se){var C=["#07050e","#1a1030","#2c1e48"];for(var s=-1;s<=1;s+=2){var p=[x,y],X=x,i;for(i=1;i<5;i++){X+=s*w*(.14+hh(i,se,s+3)*.14);p.push(X,y+(hh(i,se,s+7)-.5)*7)}L.ln(p,C,0,{fx:1,g:2,sb:1})}}
/* chispas que saltan del fierro: rayitas con caída. t 0..1 */
function chispas(L,x,y,r,t,n,se,C,o){o=o||{};for(var i=0;i<n;i++){var a=(o.a==null?-PI/2:o.a)+(hh(i,se,1)-.5)*(o.ab||2.6),v=r*(.45+hh(i,se,2)*.75),X=x+cos(a)*v*t,Y=y+sin(a)*v*t+t*t*r*.45,X2=x+cos(a)*v*mx(0,t-.16),Y2=y+sin(a)*v*mx(0,t-.16)+Math.pow(mx(0,t-.16),2)*r*.45;if(t>.55+hh(i,se,5)*.45)continue;L.ln([X2,Y2,X,Y],C||FOC,3,{fx:1,g:hh(i,se,3)>.5&&t<.6?2:1});L.pt(X,Y,C||FOC,4,{fx:1})}}
/* destello de cuatro puntas */
function brillo(L,x,y,r,C){[[1,3],[.6,4]].forEach(function(q){var p=[],i;for(i=0;i<8;i++){var a=i/8*TAU,k=(i%2?.2:i%4?.7:1)*r*q[0];p.push(x+cos(a)*k,y+sin(a)*k)}L.poly(p,C,q[1],{fx:1,li:-1})})}
/* polvareda: bolas planas que se abren a los lados y se deshacen. t 0..1 · w hasta dónde llega */
function nube(L,x,y,w,t,n,sb,R){n=n||5;R=R||POL;var e=1-Math.pow(1-t,2.2),i,s,l=[],k=w/34;for(s=-1;s<=1;s+=2)for(i=0;i<n;i++){if(t>.6&&hh(i,s+4,6)<.5)continue;var u=(i+.6)/n,X=x+s*w*u*(.35+e*.95),r=(8.5-u*4+hh(i,s+2,3)*2.4)*(t<.2?.7+t*1.5:t<.6?1.12-t*.7:1.5-t*1.25)*k,Y=y-r*.72-(hh(i,s+5,1)*5+5*(1-u))*e*(t>.6?2.4:1);if(t>.6)r*=.55+hh(i,s+6,2)*.8;if(r>2)l.push([X,Y,r])}
 l.forEach(function(e){L.ell(e[0],e[1],e[2]*1.2,e[2],R,1,{li:-1,sb:sb})});l.forEach(function(e){L.ell(e[0]-.6,e[1]-.8,e[2]*1.05,e[2]*.82,R,2,{li:-1,sb:sb})});l.forEach(function(e){L.ell(e[0]-e[2]*.28,e[1]-e[2]*.36,e[2]*.56,e[2]*.44,R,3,{li:-1,sb:sb})})}
/* ═════════ 04 · ESPACIO ═════════ cada pieza trae su cámara: x derecha, y arriba, z hacia el frente de la pieza. ky/kx aplastan o estiran */
function cam(o){var cy=cos(o.yaw||0),sy=sin(o.yaw||0),cp=cos(o.pit||0),sp_=sin(o.pit||0),cr=cos(o.rol||0),sr=sin(o.rol||0),D=o.D||340,k=o.k||1,ky=o.ky||1,kx=o.kx||1;
 function c(x,y,z){x*=kx;y*=ky;z*=kx;var X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp_;Z=y*sp_+Z*cp;return[X*cr-Y*sr,X*sr+Y*cr,Z]}
 var V=function(x,y,z){var q=c(x,y,z),f=D/mx(40,D-q[2])*k;return[o.x+q[0]*f,o.y-q[1]*f,q[2],f]};V.c=c;V.D=D;V.o=o;return V}
var LZ3=[-.532,.697,.484];
function n3(a,b,c){var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=sq(x*x+y*y+z*z)||1;return[x/l,y/l,z/l]}
function tn3(n,b){var v=n[0]*LZ3[0]+n[1]*LZ3[1]+n[2]*LZ3[2]+(b||0);return v>.82?4:v>.4?3:v>-.06?2:1}
function pS(e,a){var c=cos(a),s=sin(a),ex=e[5]==null?.6:e[5];return[e[1]+e[3]*(c<0?-1:1)*Math.pow(ab(c),ex),e[2]+e[4]*(s<0?-1:1)*Math.pow(ab(s),ex)]}
/* cuerpo por estaciones de atrás hacia adelante: E=[[z,cx,cy,ancho,alto,cuadratura,rampa?,tono extra?],…]. Planos duros, sin degradado */
function casco(L,V,E,R,op){op=op||{};var M=op.M||30,g=op.g||++L.n,i,j,Q=[],F=E.map(function(e){var p=[];for(var i=0;i<M;i++){var q=pS(e,(i+.5)/M*TAU);p.push([V(q[0],q[1],e[0]),V.c(q[0],q[1],e[0])])}return p});
 for(j=0;j<E.length-1;j++)for(i=0;i<M;i++){var k=(i+1)%M,a=F[j][i],b=F[j][k],c=F[j+1][k],d=F[j+1][i],n=dist3(a[1],b[1])<.01?n3(a[1],c[1],d[1]):n3(a[1],b[1],d[1]),m=[(a[1][0]+c[1][0])/2,(a[1][1]+c[1][1])/2,(a[1][2]+c[1][2])/2];if(-n[0]*m[0]-n[1]*m[1]+n[2]*(V.D-m[2])<=0)continue;Q.push([m[2],[a[0][0],a[0][1],b[0][0],b[0][1],c[0][0],c[0][1],d[0][0],d[0][1]],tn3(n,(op.b||0)+(E[j][7]||0)),E[j][6]||R])}
 Q.sort(function(a,b){return a[0]-b[0]});Q.forEach(function(q){L.poly(q[1],q[3],q[2]+(op.t||0),{g:g,li:-1})});if(op.li!==-1)orilla(L,g,R);return g}
function dist3(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])}
/* línea de tinta alrededor de una capa ya pintada, solo donde toca otra cosa */
function orilla(L,g,R,t){var w=L.w,h=L.h,J=[],i,x,y;for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i]||L.l[i]===g)continue;if(L.l[i-1]===g||L.l[i+1]===g||L.l[i-w]===g||L.l[i+w]===g)J.push(i)}J.forEach(function(i){if(L.k[i]&1)return;L.r[i]=R;L.t[i]=t||0;L.l[i]=-1;L.k[i]=0})}
function esta(E,z){for(var j=0;j<E.length-2&&E[j+1][0]<z;j++);var a=E[j],b=E[j+1],t=cl((z-a[0])/((b[0]-a[0])||1),0,1),r=[z];for(var i=1;i<6;i++)r.push(mz(a[i],b[i],t));return r}
/* punto sobre la lámina: z a lo largo, a ángulo (0 derecha, PI/2 arriba, PI izquierda), sa cuánto sobresale */
function piel(V,E){return function(z,a,sa){var e=esta(E,z);e[3]+=sa||0;e[4]+=sa||0;var p=pS(e,a);return V(p[0],p[1],z)}}
function tapa(L,V,e,R,t,op){var p=[],M=34;for(var i=0;i<M;i++){var q=pS(e,(i+.5)/M*TAU),s=V(q[0],q[1],e[0]);p.push(s[0],s[1])}return L.poly(p,R,t,op)}
/* plano de la cara: F(u,v,sale) → pantalla; F.inv regresa */
function marco(V,z){var E=60;function q(x,y){var p=V(x,y,z);return[p[0],p[1]]}var h=homo([].concat(q(-E,E),q(E,E),q(E,-E),q(-E,-E))),F=function(u,v,d){var p=V(u,v,z+(d||0));return[p[0],p[1]]};F.inv=function(X,Y){var p=h(X,Y);return[(p[0]*2-1)*E,-(p[1]*2-1)*E]};F.P=function(l,d){var o=[];for(var i=0;i<l.length;i+=2){var p=F(l[i],l[i+1],d);o.push(p[0],p[1])}return o};F.C=function(x,y,r,d,n,ry){var o=[];n=n||28;for(var i=0;i<n;i++){var a=i/n*TAU,p=F(x+cos(a)*r,y+sin(a)*(ry||r),d);o.push(p[0],p[1])}return o};F.k=V(0,0,z)[3];return F}
/* ═════════ 05 · PINCELES DE TORTILLERÍA ═════════ */
function remache(L,q,R,g){var x=rd(q[0]),y=rd(q[1]),o=g?{en:g}:{on:1};L.pts([x-1,y,x+1,y,x,y+1],R,1,o);L.pts([x-1,y-1,x,y-1,x,y],R,5,o)}
/* disco macizo visto como sea: N normal en pantalla (x derecha, y abajo, z hacia quien mira), t grueso. cara(u,v)→tono en coordenadas del disco (gira con o.sp) */
function disco(L,x,y,N,r,t,R,o){o=o||{};var l=Math.hypot(N[0],N[1],N[2])||1,nx=N[0]/l,ny=N[1]/l,nz=N[2]/l,s=nz<0?-1:1,q=Math.hypot(nx,ny)||1e-6,mX=nx/q,mY=ny/q,m=mx(.04,ab(nz)),ex=nx*t*s/2,ey=ny*t*s/2,T=q*t,g=o.g||++L.n,cs=cos(o.sp||0),sn=sin(o.sp||0),b=o.b||0,ry=o.ry||1;
 function loc(X,Y,cx,cy){var dx=X-cx,dy=Y-cy;return[(-dx*mY+dy*mX)/r,(dx*mX+dy*mY)/r]}
 if(T>.7)L.f(function(X,Y){var p=loc(X,Y,x,y);if(ab(p[0])>=1)return false;var e=m*sq(1-p[0]*p[0]),h=T/2/r;A.a=p[0];return p[1]>=-h-e&&p[1]<=h+e},[x-r-T-1,y-r-T-1,x+r+T+1,y+r+T+1],o.RC||R,function(X,Y,A){var c=sq2(1-A.a*A.a),vx=-mY*A.a-mX*s*c,vy=mX*A.a-mY*s*c,v=-.55*vx-.75*vy;return(v>.45?3:v>-.25?2:1)+b+(o.cb||0)},{g:g,so:o.so,li:o.li,no:o.no,sb:o.sb,sno:o.sno});
 var fr=L.f(function(X,Y){var p=loc(X,Y,x+ex,y+ey);p[1]/=m;A.u=p[0]*cs-p[1]*sn;A.v=p[0]*sn+p[1]*cs;A.d=p[0]*p[0]+p[1]*p[1];A.p=p;return A.d<=1},[x+ex-r-1,y+ey-r-1,x+ex+r+1,y+ey+r+1],o.RF||R,function(X,Y,A){var t=o.cara?o.cara(A.u,A.v,A.d,X,Y):3;if(o.filo!==0&&A.d>(1-2.2/r)*(1-2.2/r)){var dx=(X-x-ex)/r,dy=(Y-y-ey)/r;return-.55*dx-.75*dy>.12?4+b:-.55*dx-.75*dy<-.5?1+b:2+b}return t+b},{li:T>.7?-1:o.li,g:++L.n,so:T>.7?null:o.so,no:o.no,sb:o.sb});
 return{g:fr,gc:g,P:function(u,v){/* punto de la cara en pantalla */var a=u*cs+v*sn,c=(-u*sn+v*cs)*m;return[x+ex+(-mY*a+mX*c)*r,y+ey+(mX*a+mY*c)*r]},c:[x+ex,y+ey],s:s}}
/* tortilla: orilla más tostada y manchas de comal que viajan con ella */
var MAN=[[.3,.32,.27],[-.38,.1,.2],[.05,-.46,.24],[-.2,.58,.16],[.58,-.18,.17]];
function carT(k){return function(u,v,d){for(var i=0;i<MAN.length;i++){var a=u-MAN[i][0],b=v-MAN[i][1],q=(a*a+b*b)/(MAN[i][2]*MAN[i][2]);if(q<(k||1))return q<.3?1:2}return u+v<-.55?4:3}}
function tortilla(L,x,y,N,r,sp,o){var q={sp:sp,filo:0,cara:carT(r<7?.8:1),RC:TOR,cb:-0},k;for(k in o||{})q[k]=o[k];return disco(L,x,y,N,r,q.t||2.2,q.R||TOR,q)}
/* masa: cápsulas que se funden. C=[[x1,y1,r1,x2,y2,r2],…]. Luz de un solo lado en planos duros */
function masaB(L,C,R,o){o=o||{};var k=o.k||3,e=o.e||7,a=1e9,b=1e9,c=-1e9,d=-1e9,B=o.b||0;C=C.map(function(q){/* la masa se aplasta contra el piso, no lo atraviesa */function X(x,r){return cl(x,r+4,259-r)}function Y(y,r){return cl(y,r+4,224.4-r)}return[X(q[0],q[2]),Y(q[1],q[2]),q[2],X(q[3],q[5]),Y(q[4],q[5]),q[5]]});C.forEach(function(q){a=mn(a,q[0]-q[2],q[3]-q[5]);b=mn(b,q[1]-q[2],q[4]-q[5]);c=mx(c,q[0]+q[2],q[3]+q[5]);d=mx(d,q[1]+q[2],q[4]+q[5])});
 var te=function(X,Y){var S=0,gx=0,gy=0;for(var i=0;i<C.length;i++){var q=C[i],dx=q[3]-q[0],dy=q[4]-q[1],l2=dx*dx+dy*dy,t=l2?cl(((X-q[0])*dx+(Y-q[1])*dy)/l2,0,1):0,ex=X-q[0]-dx*t,ey=Y-q[1]-dy*t,l=sq(ex*ex+ey*ey)||1e-4,r=q[2]+(q[5]-q[2])*t;if(l-r>k*5)continue;var w=Math.exp(-(l-r)/k);S+=w;gx+=w*ex/l;gy+=w*ey/l}if(!S)return false;var D=-k*Math.log(S);if(D>0)return false;var g=sq(gx*gx+gy*gy)||1;A.d=-D;A.nx=gx/S;A.ny=gy/S;return true};
 return L.f(te,[a-3,b-3,c+3,d+3],R,o.fo||function(X,Y,A){var h=1-cl(A.d/e,0,1),v=(-.55*A.nx-.78*A.ny)*h;return(v>.3?4:v>-.24?3:v>-.62?2:1)+B},o)}
/* bocanadas de vapor o humo: P=[[x,y,r],…] sin contorno negro */
function humo(L,P,R,o){o=o||{};P=P.filter(function(p){return p[2]>1.3}).map(function(p){return[cl(p[0],p[2]+4,259-p[2]),cl(p[1],p[2]+4,224-p[2]),p[2]]});if(!P.length)return;R=R||VAP;var q={k:.8,e:o.e||4,b:o.b==null?-1:o.b,fx:1,li:-1,sb:o.sb},k;for(k in o)q[k]=o[k];return masaB(L,P.map(function(p){return[p[0],p[1],p[2],p[0]+.01,p[1],p[2]]}),R,q)}
/* chorro de vapor desde una válvula: a rumbo, l largo, t 0..1 (sale a presión, se ensancha y se rompe) */
function chorro(L,x,y,a,l,t,se,o){o=o||{};if(t<=0||t>=1)return;var P=[],i,n=9,c=cos(a),s=sin(a),k=o.g||1,l0=l*Math.pow(mx(0,t*1.6-.6),1.2),l1=l*(1-Math.pow(1-t,3));for(i=0;i<n;i++){var u=i/(n-1),d=mz(l0,l1,u),w=(hh(i,se,3)-.5+(i%2?.3:-.3))*l*.3*u,r=(1.3+u*l*.115)*(t<.55?1:1.9-t*1.7)*(.62+hh(i,se,5)*.85)*k;P.push([x+c*d-s*w,y+s*d+c*w-(o.sube||6)*t*u*u,r])}humo(L,P,o.R||VAP,o)}
/* hilo de vapor que sube serpenteando */
function hilo(L,x,y,h,w,k,o){var p=[],i;for(i=0;i<=5;i++){var u=i/5;p.push(x+sin(u*4.4-w)*2.6*u*(k||1),y-h*u,mx(.3,1.7*sin(PI*cl(u*.9+.12,0,1))*(k||1)))}L.tubo(p,VAP,function(X,Y,A){return A.w<.1?3:2},{fx:1,li:-1,D:4,sb:o&&o.sb})}
/* lengua de lumbre con tres planos; a rumbo (−PI/2 sube), w fase */
function flama(L,x,y,h,g,a,w,o){o=o||{};var q=[[1,2],[.7,3],[.42,4]],R=o.R||LUM;q.forEach(function(e,i){if(o.n&&i>=o.n)return;var hh_=h*e[0],r=g*e[0]*(i?.92:1),p=[],j,c=cos(a+PI/2),s=sin(a+PI/2),so=sin(w)*g*.45,s2=sin(w-1.3)*g*.8;function P(X,Y){p.push(cl(x+X*c-Y*s,4,259),cl(y+X*s+Y*c,4,225))}
  P(-r*.7,0);P(-r,-hh_*.26);P(-r*.62+so*.5,-hh_*.56);P(s2,-hh_);P(r*.5+so*.6,-hh_*.6);P(r*.92,-hh_*.3);P(r*.7,0);L.cur(p,R,e[1]+(o.b||0),{D:3,fx:o.fx,li:i||o.li===-1?-1:0,so:i?null:o.so,sb:o.sb,no:o.no})})}
/* brazo de fierro: viga hidráulica, codo de latón y antebrazo telescópico. o={r grueso, R, n tramos, so} */
function brazo(L,S,K,W,o){o=o||{};var r=o.r||8,R=o.R||FIE,b=o.b||0,d=N2(K[0]-S[0],K[1]-S[1]),l=dist(S,K);
 /* pistón que acompaña a la viga */
 var pn=o.pn==null?1:o.pn,P0=[S[0]+d[0]*l*.12-d[1]*r*1.15*pn,S[1]+d[1]*l*.12+d[0]*r*1.15*pn],P1=[K[0]-d[0]*4-d[1]*r*.7*pn,K[1]-d[1]*4+d[0]*r*.7*pn];telesc(L,P0,P1,r*.42,r*.26,2,{R:R,b:b});
 L.tubo([S[0],S[1],r*1.12,(S[0]+K[0])/2,(S[1]+K[1])/2,r*.92,K[0],K[1],r*.86],R,function(x,y,A){var v=luzN(A.nx,A.ny);if(ab(A.w)<.3)return(A.s%9<1.4?0:v>0?2:1)+b;return(v>.4?4:v>-.3?3:v>-.6?2:1)+b},{so:o.so});
 telesc(L,K,W,r*.98,r*.6,o.n||3,{R:R,b:b});
 codo(L,K[0],K[1],r*1.14)}
function codo(L,x,y,r){L.ell(x,y,r,r,LAT,function(X,Y,A){var v=luzN(A.nx,A.ny);return A.d>.66?(v>.2?4:v>-.5?3:2):v>.25?2:3},{so:[1,2,1]});L.ell(x,y,r*.42,r*.42,FIE,function(X,Y,A){return luzN(A.nx,A.ny)>0?5:3},{})}
function hombro(L,x,y,r,R,g,b){L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return(A.d>.7?(v>.2?5:v>-.4?3:1):v>.4?3:2)+(b||0)},{so:[2,3,1]});for(var i=0;i<6;i++){var a=g+i/6*TAU;remache(L,[x+cos(a)*r*.68,y+sin(a)*r*.68],R)}L.ell(x,y,r*.36,r*.36,LAT,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:2},{})}
/* cara exterior de una prensa: aro y cruz de refuerzo */
function carP(u,v,d){if(d<.12)return 4;if(d<.2)return 1;if(d>.62&&d<.74)return u+v<0?4:1;if((ab(u)<.09||ab(v)<.09)&&d<.62)return 4;return 3}
function carQ(u,v,d){return d>.66&&d<.76?1:u+v<-.5?4:3}
/* PRENSA de castañuela. c centro cuando está cerrada, a rumbo de la mano, ab apertura, e hacia la cámara, tu vuelta de muñeca, r radio, ma bola de masa 0..1 */
function prensa(L,x,y,a,ap,o){o=o||{};var r=o.r||17,e=o.e||0,R=o.R||FIE,t=o.t||5.5,d=[cos(a)*cos(e),sin(a)*cos(e),sin(e)],h0=[-d[0]*d[2],-d[1]*d[2],1-d[2]*d[2]],lh=Math.hypot(h0[0],h0[1],h0[2])||1;h0=h0.map(function(v){return v/lh});
 var p0=[h0[1]*d[2]-h0[2]*d[1],h0[2]*d[0]-h0[0]*d[2],h0[0]*d[1]-h0[1]*d[0]],tu=o.tu==null?.55:o.tu,c=cos(tu),s=sin(tu),H=[h0[0]*c+p0[0]*s,h0[1]*c+p0[1]*s,h0[2]*c+p0[2]*s],n=[d[1]*H[2]-d[2]*H[1],d[2]*H[0]-d[0]*H[2],d[0]*H[1]-d[1]*H[0]];
 var hx=x-d[0]*(r+3),hy=y-d[1]*(r+3),g=[];
 function hoja(q){var A2=q*ap/2,ca=cos(A2),sa=sin(A2),dd=[d[0]*ca+n[0]*sa,d[1]*ca+n[1]*sa,d[2]*ca+n[2]*sa],nn=[(n[0]*ca-d[0]*sa)*q,(n[1]*ca-d[1]*sa)*q,(n[2]*ca-d[2]*sa)*q],f=t*.5+.4;return{q:q,d:dd,n:nn,x:hx+dd[0]*(r+3)+nn[0]*f,y:hy+dd[1]*(r+3)+nn[1]*f,z:dd[2]*(r+3)+nn[2]*f}}
 var P=[hoja(1),hoja(-1)];P.sort(function(a,b){return a.z-b.z});
 function pinta(p){/* palanca con perilla */var fu=p.n[2]>0,ha=[p.x+p.d[0]*r*.5+p.n[0]*t*.6,p.y+p.d[1]*r*.5+p.n[1]*t*.6],hb=[p.x+p.d[0]*(r+9)+p.n[0]*(t*.8+3),p.y+p.d[1]*(r+9)+p.n[1]*(t*.8+3)];function man(){if(p.q<0&&!o.dos||o.man===0)return;L.tubo([ha[0],ha[1],2.4,hb[0],hb[1],2],R,luzT(0),{});L.ell(hb[0],hb[1],3.6,3.6,ROJ,function(X,Y,A){return luzN(A.nx,A.ny)>.25?4:2},{})}
  if(!fu)man();disco(L,p.x,p.y,p.n,r,t,R,{cara:fu?carP:carQ,so:[1,3,1],RF:fu?R:o.RI||R,sno:o.sno});if(fu)man()}
 pinta(P[0]);if(o.ma){var m=o.ma*r*.5,cx=hx+d[0]*(r+3),cy=hy+d[1]*(r+3);if(ap<.2)tortilla(L,cx,cy,n,r*.96,.4,{t:2.4});else masaB(L,[[cx-d[0]*m*.4,cy-d[1]*m*.4,m,cx+d[0]*m*.4,cy+d[1]*m*.4,m*.86]],MAS,{e:5})}pinta(P[1]);
 /* bisagra */L.tubo([hx-n[0]*(t+1),hy-n[1]*(t+1),4,hx+n[0]*(t+1),hy+n[1]*(t+1),4],LAT,luzT(0),{so:[1,2,1]});return{h:[hx,hy],d:d,n:n}}
/* centro de la prensa a partir de la muñeca */
function deMu(W,a,e,r){return[W[0]+cos(a)*cos(e||0)*((r||17)+5),W[1]+sin(a)*cos(e||0)*((r||17)+5)]}
/* MAZO: plato que pega, columnas de resorte y plato de arriba. (x,y) centro de la cara que pega, N hacia la muñeca, ga separación */
function mazo(L,x,y,N,ga,o){o=o||{};var r=o.r||20,R=o.R||FIE,l=Math.hypot(N[0],N[1],N[2])||1,n=[N[0]/l,N[1]/l,N[2]/l],fr=n[2]>=0,q=Math.hypot(n[0],n[1])||1e-6,M=[-n[1]/q,n[0]/q];function P(d){return[x+n[0]*d,y+n[1]*d]}
 var t=o.t||7,ps=[function(){var c=P(t/2);if(o.to)tortilla(L,P(-1.6)[0],P(-1.6)[1],n,r+3,.3,{t:3});disco(L,c[0],c[1],n,r,t,R,{cara:fr?carQ:carP,so:[2,3,1],b:o.b,sno:o.sno})},
  function(){var A1=P(t),B1=P(t+ga);[-.52,0,.52].forEach(function(u,i){var dx=M[0]*r*u,dy=M[1]*r*u+(i===1?r*.3*ab(n[2]):0);resorte(L,[A1[0]+dx,A1[1]+dy],[B1[0]+dx*.86,B1[1]+dy],3.2,LAT)})},
  function(){var c=P(t+ga+3);disco(L,c[0],c[1],n,r*.8,6,R,{cara:carP,so:[1,3,1],b:o.b})},
  function(){var c=P(t+ga+9);disco(L,c[0],c[1],n,r*.36,8,LAT,{cara:function(){return 3}})}];if(!fr)ps.reverse();ps.forEach(function(f){f()});return P(t+ga+13)}
/* resorte de alambre entre dos puntos */
function resorte(L,a,b,g,R,o){var l=dist(a,b),n=mx(2,rd(l/(o&&o.pa||4.2))),d=N2(b[0]-a[0],b[1]-a[1]),i,A1=[],B1=[];for(i=0;i<n;i++){var s0=l*i/n,s1=l*(i+.5)/n,s2=l*(i+1)/n;A1.push([a[0]+d[0]*s0-d[1]*g,a[1]+d[1]*s0+d[0]*g,a[0]+d[0]*s1+d[1]*g,a[1]+d[1]*s1-d[0]*g]);B1.push([a[0]+d[0]*s1+d[1]*g,a[1]+d[1]*s1-d[0]*g,a[0]+d[0]*s2-d[1]*g,a[1]+d[1]*s2+d[0]*g])}
 var gr=(o&&o.gr)||1.1;B1.forEach(function(p){L.tubo([p[0],p[1],gr,p[2],p[3],gr],R,1,{li:-1,D:1})});A1.forEach(function(p){L.tubo([p[0],p[1],gr,p[2],p[3],gr],R,function(X,Y,A){return A.u<.5?4:3},{li:-1,D:1})})}
/* ═════════ 06 · CARA ═════════ todo vive en el plano de la lámina (u derecha, v arriba) y se proyecta: al girar la pieza no se deforma */
/* párpado de persiana: listones de lámina. li(u) altura de la orilla */
function persiana(L,F,e,g,li,R,arr){L.f(function(X,Y){var q=F.inv(X,Y);return arr?q[1]>li(q[0]-e.x):q[1]<li(q[0]-e.x)},cj(F.C(e.x,e.y,e.r+1)),R,function(X,Y){var q=F.inv(X,Y),d=ab(q[1]-li(q[0]-e.x));if(d<1.1)return 5;if(d<2)return 1;var s=md(d-2,3.6);return s<1?1:s<2.1?4:3},{en:g});
 /* sombra que echa sobre el esmalte */if(arr)L.f(function(X,Y){var q=F.inv(X,Y),d=li(q[0]-e.x)-q[1];return d>=0&&d<1.7},cj(F.C(e.x,e.y,e.r+1)),ESM,1,{en:g})}
/* ojo de esmalte con bisel de latón. e={x,y,r,a abierto 0..1,la inclinación,lo párpado de abajo,mx,my,pu,f:0 normal 1 feliz 2 espiral 3 apretado 4 dormido,ca enojo de ceja,ce alto,la_ lado -1/1,man manómetro,ag aguja,pes pestañas} */
function ojo(L,F,e,T){var r=e.r,es=e.es,R=T.F,g,i,p;
 /* pestañas de lámina */
 if(e.pes)for(i=0;i<3;i++){var a0=PI/2-es*(.42+i*.36)+(e.pa||0)*es*.0,al=(e.pes)*(r*.85-i*1.6),q0=F(e.x+cos(a0-.16)*(r+2),e.y+sin(a0-.16)*(r+2),1),q1=F(e.x+cos(a0+.16)*(r+2),e.y+sin(a0+.16)*(r+2),1),q2=F(e.x+cos(a0-es*.2)*(r+2+al),e.y+sin(a0-es*.2)*(r+2+al)-(1-e.a)*3,5);L.poly([q0[0],q0[1],q2[0],q2[1],q1[0],q1[1]],HUL,1,{})}
 L.poly(F.C(e.x,e.y,r+3.6,0),R,1,{so:[1,2,1]});
 L.poly(F.C(e.x,e.y,r+3,2),T.B||LAT,function(X,Y){var q=F.inv(X,Y),x=q[0]-e.x,y=q[1]-e.y,l=Math.hypot(x,y)||1,v=(-x*.6+y*.75)/l;return v>.62?4:v>-.3?3:v>-.75?2:1},{});
 g=L.poly(F.C(e.x,e.y,r,2),ESM,function(X,Y){var q=F.inv(X,Y),x=(q[0]-e.x)/r,y=(q[1]-e.y)/r;return y>.45+.2*x&&x*x+y*y>.6?2:x*x+y*y>.8&&x>.3?2:3},{});
 function en(f){return function(X,Y){var q=F.inv(X,Y);return f((q[0]-e.x)/r,(q[1]-e.y)/r)}}var bb=cj(F.C(e.x,e.y,r+1,2));
 if(e.man){/* manómetro: zona roja y rayitas */L.f(en(function(x,y){var d=x*x+y*y,a=at(y,x);return d>.56&&d<.9&&a>-.5&&a<1.15}),bb,ROJ,function(X,Y){var q=F.inv(X,Y);return q[1]-e.y>q[0]-e.x?3:2},{en:g});
  for(i=0;i<5;i++){var am=PI*1.08-i*.42;L.ln(F.P([e.x+cos(am)*r*.76,e.y+sin(am)*r*.76,e.x+cos(am)*r*.94,e.y+sin(am)*r*.94],2),ESM,0,{en:g})}}
 if(!e.f||e.f<1){var k=r*.4,cx=e.x+cl(e.mx||0,-1,1)*k,cy=e.y+cl(e.my||0,-1,1)*k,ri=r*.54*(e.pu||1);
  if(e.man){var ag=e.ag==null?.6:e.ag,ca=cos(ag),sa=sin(ag),rr=r*.92;ri*=1.04;L.poly(F.P([cx-sa*3,cy+ca*3,e.x+ca*rr,e.y+sa*rr,cx+sa*3,cy-ca*3],2),ROJ,1,{en:g})}
  L.poly(F.C(cx,cy,ri,2),LUM,0,{en:g});L.poly(F.C(cx,cy,ri*.82,2),e.man?ROJ:LUM,function(X,Y){var q=F.inv(X,Y);return q[1]>cy+ri*.25?2:q[1]>cy-ri*.35?3:4},{en:g});
  L.poly(F.C(cx,cy,ri*(e.man?.56:.42),2),LUM,0,{en:g});
  var b=F(cx-ri*.36,cy+ri*.42,2);L.rec(rd(b[0])-1,rd(b[1])-1,r>9?3:2,r>9?3:2,ESM,4,{en:g});if(r>10){b=F(cx+ri*.42,cy-ri*.42,2);L.rec(rd(b[0]),rd(b[1]),2,1,ESM,4,{en:g})}}
 var a=e.f===1||e.f===4||e.f===3?0:e.a==null?1:e.a,la=(e.la||0)*r;
 if(a<.99||la)persiana(L,F,e,g,function(u){return e.y-r+2*r*a+la*u/r},T.P||R,1);
 if(e.lo>0)persiana(L,F,e,g,function(u){var q=u/r;return e.y-r+2*r*e.lo*(1-.45*q*q)},T.P||R,0);
 if(e.f===2){p=[];for(i=0;i<=22;i++){var t=i/22*TAU*1.9+(e.gi||0),d=r*.1+i/22*r*.72;p.push(e.x+cos(t)*d,e.y+sin(t)*d)}L.ln(F.P(p,2),LUM,0,{en:g,g:r>9?2:1})}
 if(e.f===1||e.f===4||e.f===3){p=e.f===1?[-.68,-.22,-.36,.24,0,.4,.36,.24,.68,-.22]:e.f===4?[-.68,.12,-.36,-.2,0,-.3,.36,-.2,.68,.12]:[-.5*-es,.5,.34*-es,0,-.5*-es,-.5];for(i=0;i<p.length;i+=2){p[i]=e.x+p[i]*r;p[i+1]=e.y+p[i+1]*r}L.tubo(tr3(F.P(p,2),1.5*F.k),HUL,0,{en:g,D:e.f===3?1:4});if(e.f===1)L.tubo(tr3(F.P(p.map(function(v,i){return i%2?v-2.2:v}),2),.7),T.P||R,5,{en:g,D:4})}
 return g}
/* ceja: barra de lámina doblada que actúa */
function ceja(L,F,e,T){var r=e.r,es=e.es,ca=e.ca||0,ce=(e.ce||0)*r,y=e.y+r+3+ce,xi=e.x-es*r*.82,xo=e.x+es*r*1.2,p=[xi,y-ca*r*.62,e.x+es*r*.2,y+1.6-ca*r*.05,xo,y-1.5+ca*r*.36],q=F.P(p,5),g=2.9*(T.cg||1)*F.k;L.tubo([q[0],q[1],g*1.12,q[2],q[3],g,q[4],q[5],g*.5],T.C||HUL,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.25?3:1},{so:[1,2,1],lt:1})}
/* boca de horno: labio de fierro, lumbre viva y barrotes por dientes.
   m={x,y,w medio ancho,h abertura máxima,ab 0..1,s sonrisa -1..1,n barrotes,di largo del barrote 0..1,fu lumbre 0..1,t fase 0..1,di2 dientes de abajo} */
function boca(L,F,m,T){var H=m.h*m.ab+3.4,w=m.w,c=(m.s||0)*8,x0=m.x,i,N=16,up=[],dn=[],g,R=T.F;
 function top(u){var q=u/w;return m.y+c*(q*q-.35)+(1-q*q)*(m.ar||0)}function bot(u){var q=mn(1,ab(u/w));return top(u)-H*Math.pow(1-q*q*q,.6)}
 function cont(k){var p=[],i,u;for(i=0;i<=N;i++){u=-w-k+2*(w+k)*i/N;p.push(x0+u,top(cl(u,-w,w))+k)}for(i=N;i>=0;i--){u=-w-k+2*(w+k)*i/N;p.push(x0+u,bot(cl(u,-w,w))-k)}return p}
 L.poly(F.P(cont(3.4),2),T.L||R,function(X,Y){var q=F.inv(X,Y),u=q[0]-x0;return q[1]>top(cl(u,-w,w))+1.2?5:q[1]<bot(cl(u,-w,w))-1.6?4:u<0?4:2},{so:[1,2,1]});
 var fu=m.fu==null?.7:m.fu,W=(m.t||0)*TAU;
 g=L.poly(F.P(cont(0),2),LUM,function(X,Y){var q=F.inv(X,Y),u=q[0]-x0,t=top(cl(u,-w,w)),b=bot(cl(u,-w,w)),k=(q[1]-b)/mx(6,t-b),f=fu*(.66+.2*sin(u*.27+W)+.17*sin(u*.61-W*2+1)+.1*sin(u*1.1+W*3));return k<f*.36?5:k<f*.62?4:k<f*.86?3:k<f*1.12?2:k>.93?0:1},{});
 var n=m.n||6,bw=2*w/n*.44;for(i=0;i<n;i++){var u=-w+(i+.5)*2*w/n,t=top(u),b=mz(t,bot(u),m.di==null?1:m.di)-(m.di>=1?1:0),h=t-b;if(h<2)continue;L.poly(F.P([x0+u-bw/2,t+1,x0+u+bw/2,t+1,x0+u+bw/2,b+mn(2,h*.4),x0+u+bw/4,b,x0+u-bw/4,b,x0+u-bw/2,b+mn(2,h*.4)],3),T.D||R,(function(u){return function(X,Y){var q=F.inv(X,Y);return q[0]-x0-u<-bw*.12?5:q[0]-x0-u<bw*.25?3:2}})(u),{cl:function(X,Y){var q=F.inv(X,Y);return ab(q[0]-x0)<w},lt:1,nl:null})}
 return{g:g,top:top,bot:bot,H:H}}
/* gestos de la cara, absolutos: oi/od={a,la,lo,mx,my,pu,f} ojo izquierdo y derecho en pantalla; ci/cd=[enojo,alto]; b=[abertura,sonrisa,barrote,lumbre] */
function G_(o){return o}
var GS={
 venta:{oi:[.86,-.06,.1,.45,-.1,1,0],od:[.9,.06,.08,.45,-.1,1,0],ci:[-.35,.16],cd:[-.2,.26],b:[.42,.9,.42,.7]},
 risa:{oi:[0,0,0,0,0,1,1],od:[0,0,0,0,0,1,1],ci:[-.5,.4],cd:[-.5,.4],b:[.8,1.15,.34,.95]},
 enojo:{oi:[.72,-.42,.16,.4,-.2,.9,0],od:[.72,.42,.16,.4,-.2,.9,0],ci:[1,-.1],cd:[1,-.1],b:[.5,-.2,.6,.9]},
 aprieta:{oi:[.52,-.36,.3,.3,-.1,.85,0],od:[.52,.36,.3,.3,-.1,.85,0],ci:[1.15,-.35],cd:[1.15,-.35],b:[.16,.1,1,.8]},
 prisa:{oi:[.92,-.22,.1,.35,-.05,.94,0],od:[.96,.2,.08,.35,-.05,.94,0],ci:[.62,.2],cd:[.3,.36],b:[.62,.95,1,.95]},
 venta3:{oi:[.9,-.14,.12,.3,-.1,.92,0],od:[.8,.22,.1,.3,-.1,.92,0],ci:[.2,.2],cd:[.5,.2],b:[.55,.95,.5,1]},
 grito:{oi:[1,-.26,0,.5,-.1,.72,0],od:[1,.26,0,.5,-.1,.72,0],ci:[.9,.24],cd:[.9,.24],b:[1.1,.55,.26,1.15]},
 susto:{oi:[1,0,0,.2,.2,.55,0],od:[1,0,0,.2,.2,.55,0],ci:[-.8,.6],cd:[-.8,.6],b:[.6,-.7,.3,.5]},
 dolor:{oi:[0,0,0,0,0,1,3],od:[0,0,0,0,0,1,3],ci:[-.5,-.2],cd:[-.5,-.2],b:[.5,-.8,.8,.45]},
 mareo:{oi:[1,0,0,0,0,1,2],od:[1,0,0,0,0,1,2],ci:[-.9,.3],cd:[-.4,.1],b:[.4,-.9,.5,.35]},
 cansada:{oi:[.42,.16,0,-.1,-.6,1,0],od:[.36,-.16,0,-.1,-.6,1,0],ci:[-.95,-.05],cd:[-.95,-.05],b:[.24,-.8,.7,.25]},
 dormida:{oi:[0,0,0,0,0,1,4],od:[0,0,0,0,0,1,4],ci:[-.5,.1],cd:[-.5,.1],b:[.04,.7,1,.2]},
 risa2:{oi:[.96,-.1,.14,.4,-.05,.95,0],od:[1,.1,.12,.4,-.05,.95,0],ci:[-.1,.2],cd:[.1,.3],b:[.7,1.05,.4,.95]},
 grito2:{oi:[.95,-.05,.1,.45,0,.95,0],od:[.95,.1,.1,.45,0,.95,0],ci:[-.4,.4],cd:[-.2,.45],b:[.95,.75,.3,1]},
 guino:{oi:[.92,-.05,.12,.5,0,1,0],od:[0,0,0,0,0,1,1],ci:[-.4,.4],cd:[-.1,-.1],b:[.5,1.05,.4,.75]},
 amor:{oi:[.95,0,.16,.1,.3,1.12,0],od:[.95,0,.16,.1,.3,1.12,0],ci:[-.7,.4],cd:[-.7,.4],b:[.3,1.1,.5,.6]}};
function mezG(a,b,t){var g=mezcla(a,b,t);g.oi[6]=(t<.5?a:b).oi[6];g.od[6]=(t<.5?a:b).od[6];return g}
/* cara del cuadro f: cruza un cuadro al cambiar de gesto, parpadea (pe), mira (mi), abre (bo), sonríe (so), cejas (ce) */
function cara_(P,f,vu){var n=P.length,c=P[f],a=c.g||c.g0||"venta",z=P[f>0?f-1:vu?n-1:0],p=z.g||z.g0||"venta",g=a===p?mezG(GS[a],GS[a],1):mezG(GS[p],GS[a],.62);["oi","od"].forEach(function(k,i){g[k]=g[k].slice();if(c.pe){var q=Array.isArray(c.pe)?c.pe[i]:c.pe;g[k][0]*=1-q;g[k][2]*=1-q*.5}if(c.mi){g[k][3]+=c.mi[0];g[k][4]+=c.mi[1]}if(c.pu)g[k][5]*=c.pu});g.b=g.b.slice();if(c.bo)g.b[0]=mx(0,g.b[0]+c.bo);if(c.so)g.b[1]+=c.so;if(c.fu)g.b[3]=mx(.1,g.b[3]+c.fu);if(c.ce){g.ci=[g.ci[0],g.ci[1]+c.ce];g.cd=[g.cd[0],g.cd[1]+c.ce]}g.gi=c.gi||0;return g}
function pOjo(o,q,c,es,k){o.a=q[0];o.la=q[1];o.lo=q[2];o.mx=q[3];o.my=q[4];o.pu=q[5];o.f=q[6];o.ca=c[0];o.ce=c[1];o.es=es;o.gi=k||0;return o}
/* ═════════ 07 · BANDA, DELANTAL, MASA QUE ESCURRE ═════════ */
/* banda transportadora: C=[x,y,…] centro, W=[wx,wy,…] medio ancho en cada punto de control. fa 0..1 avance del listón */
function banda(L,C,W,o){o=o||{};var q=sp(C,2,0,10),v=sp(W,2,0,10),n=q.length/2,S=[0],i,R=o.R||BAN,pa=o.pa||9,gr=o.gr==null?5:o.gr;for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*2]-q[i*2-2],q[i*2+1]-q[i*2-1]));var T=S[n-1];
 function en(s){s=cl(s,0,T);var i=0;while(i<n-2&&S[i+1]<s)i++;var t=(s-S[i])/((S[i+1]-S[i])||1),d=N2(q[i*2+2]-q[i*2],q[i*2+3]-q[i*2+1]);return{x:mz(q[i*2],q[i*2+2],t),y:mz(q[i*2+1],q[i*2+3],t),w:[mz(v[i*2],v[i*2+2],t),mz(v[i*2+1],v[i*2+3],t)],d:d}}
 function P(s,k,h){var e=en(s);return[e.x+e.w[0]*k,e.y+e.w[1]*k+(h||0)]}
 function tira(s0,s1,k0,k1,h){var p=[],j,m=mx(1,Math.ceil((s1-s0)/4)),a;for(j=0;j<=m;j++){a=P(mz(s0,s1,j/m),k0,h);p.push(a[0],a[1])}for(j=m;j>=0;j--){a=P(mz(s0,s1,j/m),k1,h);p.push(a[0],a[1])}return p}
 var g=++L.n,j;
 /* canto de abajo: grueso de la banda */
 L.poly(tira(0,T,-1.02,1.02,gr),HUL,function(X,Y){return 1},{g:g,so:o.so});
 L.poly(tira(0,T,-1,1,0),R,2,{g:g,li:-1});
 for(j=-1;j<T/pa+1;j++){var a=(j+(o.fa||0))*pa,s0=mx(0,a),s1=mn(T,a+pa-1.6);if(s1-s0<.8)continue;var e=en((s0+s1)/2),pend=ab(e.w[0]*e.d[1]-e.w[1]*e.d[0])/(Math.hypot(e.w[0],e.w[1])||1),t=e.d[1]>.75?2:e.d[1]>.1?3:3;L.poly(tira(s0,s1,-.9,.9,0),R,(function(t,s0,s1){return function(X,Y){return t}})(t,s0,s1),{en:g});var l=[],b=P(s0+.6,-.88),c=P(s0+.6,.4);if(s0>0)L.ln([b[0],b[1],c[0],c[1]],R,4,{en:g})}
 /* rieles */
 [[-1.12,-.84,4],[.84,1.12,2]].forEach(function(e){L.poly(tira(0,T,e[0],e[1],-1.4),o.RR||LAT,function(X,Y){return e[2]===4?3:2},{so:[0,1,1]})});
 return{en:en,P:P,T:T,g:g,R:function(s,r){/* rodillo de la punta */var a=P(s,-1.16,1),b=P(s,1.16,1);L.tubo([a[0],a[1]+1,r,b[0],b[1]+1,r],LAT,luzT(0),{});L.ell(a[0],a[1]+1,r*.62,r*.8,HUL,2,{})}}}
/* tortilla acostada en la banda */
function enBanda(L,B,s,r,h,sp_,o){var e=B.en(s),l=Math.hypot(e.w[0],e.w[1])||1,wx=e.w[0]/l,wy=e.w[1]/l,N=[e.d[1]*.55*(e.d[0]<0?-1:1)*0+wy*-.4,-.62-.2*(1-ab(e.d[1])),mx(.34,.3+.62*ab(e.d[1]))];return tortilla(L,e.x,e.y-(h||0)-1,N,r,sp_,o)}
/* tela de cuadros: P(u,v) 0..1 → pantalla; ondas de pliegue */
function cuadros(L,P,nu,nv,o){o=o||{};var i,j,g=++L.n,S=o.S||8;for(j=0;j<nv;j++)for(i=0;i<nu;i++){var p=[],u0=i/nu,u1=(i+1)/nu,v0=j/nv,v1=(j+1)/nv;[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].forEach(function(q){var a=P(q[0],q[1]);p.push(a[0],a[1])});var k=(i%2)+(j%2),so=o.pl?o.pl((i+.5)/nu,(j+.5)/nv):0;L.poly(p,k===0?ESM:ROJ,cl((k===0?3:k===1?3:2)+so,1,4),{g:g,li:-1})}orilla(L,g,ROJ);return g}
/* masa que escurre de una orilla: gotas largas con la panza abajo. D=[[x,y,largo,r,atraso],…] */
function escurre(D,sw){var C=[];D.forEach(function(d){var x=d[0],y=d[1],l=mx(1,d[2]),r=d[3],s=(sw||0)*l*.5*(d[4]||1);C.push([x,y,r*.95,x+s*.4,y+l*.6,r*.6]);C.push([x+s*.4,y+l*.6,r*.6,x+s,y+l,r*(l>10?1.05:.9)])});return C}
/* ═════════ 08 · FASE 1 · TURNO DE LA MAÑANA ═════════ buey de fierro: lomo alto atrás, frente baja, todo el peso en el mazo derecho; el otro brazo truena la prensa allá arriba */
function base1(){return{ca:[106,140],yaw:.66,pit:.15,rol:-.2,ky:1,kx:1,
 m1:[226,212],n1:-1.76,nz:.42,ga1:9,b1:-1,
 p2:[40,38],a2:-1.5,ab2:1.15,e2:.12,t2:.72,b2:-1,
 f1:[96,221],f2:[44,221],f3:[146,219],
 le:[[2,13],[5,25],[10,36],[17,44]],lw:[[16,0],[17,-1],[18,-3],[18,-5]],ll:1,lf:0,
 tr:-.2,ty:0,ch:.0,pi:0,ni:1,sma:1}}
var CU1=[[-74,0,-6,18,18,.8],[-68,0,-3,32,33,.72],[-48,0,10,46,53,.64],[-16,0,11,51,54,.56],[20,0,4,50,49,.52],[29,0,2,47,47,.5],[29,0,2,52,52,.48],[37,0,2,52,52,.48],[37,0,2,46.5,46.5,.46]];
var T1={F:FIE,B:LAT,P:FIE,L:FIE,D:FIE,C:LAT};
/* pata de estufa: muslo de fierro vaciado y garra de latón */
function pata(L,H,P,k,R,b,no){b=b||0;var kx=(H[0]+P[0])/2-7*k,ky=(H[1]+P[1])/2-2*k;L.tubo([H[0],H[1],12*k,kx,ky,9.5*k,P[0]-2*k,P[1]-7*k,5.4*k],R,function(x,y,A){var v=luzN(A.nx,A.ny);return(v>.42?4:v>-.3?3:v>-.68?2:1)+b},{no:no});
 L.cur([P[0]-9*k,P[1]+2.6*k,P[0]-8*k,P[1]-5*k,P[0]-2*k,P[1]-9*k,P[0]+7*k,P[1]-7*k,P[0]+12*k,P[1]-1*k,P[0]+11*k,P[1]+2.6*k],LAT,function(X,Y){var y=(Y-P[1])/k;return cl((y<-5?4:y<-.5?3:2)+b,1,4)},{D:5,no:no});
 [-1,5].forEach(function(d){L.ln([P[0]+d*k,P[1]-3*k,P[0]+(d+1.4)*k,P[1]+2.4*k],LAT,0,{})})}
/* moño del delantal: dos orejas y dos colas que llegan tarde. co=[ángulo,ángulo] */
function mono(L,x,y,k,a,co){function lazo(s,gi){var c=cos(gi),q=sin(gi);function P(p){var o=[];for(var i=0;i<p.length;i+=2)o.push(x+(p[i]*s*c-p[i+1]*q)*k,y+(p[i]*s*q*s+p[i+1]*c)*k);return o}
   L.cur(P([1,1,7,-9,16,-11,19,-3,16,6,7,5]),ROJ,function(X,Y){return Y<y-5*k?4:Y<y+1?3:2},{so:[1,2,1]});L.ln(P([4,0,10,-3,15,-3]),ROJ,1,{})}
 co.forEach(function(t,i){var l=(i?30:24)*k,s1=sin(t),c1=cos(t),t2=t+(co.b||[0,0])[i],x1=x+s1*l*.5,y1=y+c1*l*.5,x2=mx(x1+sin(t2)*l*.5,9),y2=mn(y1+cos(t2)*l*.5,221);x1=mx(x1,10);L.poly([x-2*k,y,x+2*k,y,x1+3.4*k,y1,x2+5*k,y2-1,x2+.5,y2-3*k,x2-4*k,y2+2*k,x1-3*k,y1],ROJ,i?3:2,{so:[1,1,1]})});
 lazo(-1,a);lazo(1,a*.6);L.ell(x,y,4*k,4.6*k,ROJ,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:2},{})}
function arma1(J){var Q={};var tm=J.tm||[0,0];Q.V=cam({x:J.ca[0]+tm[0],y:J.ca[1]+tm[1],yaw:J.yaw,pit:J.pit,rol:J.rol,ky:J.ky,kx:J.kx,D:330});Q.S=piel(Q.V,CU1);Q.F=marco(Q.V,37);
 Q.s1=Q.V(44,30,0);Q.s2=Q.S(-20,PI*.9,1);
 var N=[cos(J.n1)*.92,sin(J.n1)*.92,J.nz];Q.N1=N;Q.w1=[J.m1[0]+N[0]*(20+J.ga1),J.m1[1]+N[1]*(20+J.ga1)];
 var d=dist(Q.s1,Q.w1);Q.e1=ik(Q.s1,Q.w1,mx(46,d*.52),mx(44,d*.52),J.b1);Q.e1[0]=mn(Q.e1[0],245);Q.e1[1]=mx(Q.e1[1],18);
 var c=cos(J.e2);Q.w2=[J.p2[0]-cos(J.a2)*c*22,J.p2[1]-sin(J.a2)*c*22];d=dist(Q.s2,Q.w2);Q.e2=ik(Q.s2,Q.w2,mx(40,d*.52),mx(38,d*.52),J.b2);Q.e2[0]=mx(Q.e2[0],15);
 Q.tb=Q.V(2,56,4);Q.cb=Q.V(-6,54,-52);Q.mo=Q.S(-58,PI*1.02,0);Q.mo=[mx(Q.mo[0],33),Q.mo[1]];return Q}
/* chimenea chueca con sombrerete; ch la ladea y la dobla */
function chimenea(L,x,y,h,r,a,ch,R,b){b=b||0;var s=sin(a),c=cos(a),x1=x+s*h*.42,y1=y-c*h*.42,s2=sin(a+.34+ch),c2=cos(a+.34+ch),x2=x1+s2*h*.24,y2=y1-c2*h*.24,s3=sin(a-.06+ch*1.6),c3=cos(a-.06+ch*1.6),x3=x2+s3*h*.36,y3=y2-c3*h*.36;
 L.tubo([x,y+6,r*1.2,x1,y1,r,x2,y2,r,x3,y3,r],R,function(X,Y,A){var v=luzN(A.nx,A.ny),q=md(A.s,17);if(q<1.3)return 0;return(v>.4?4:v>-.3?3:v>-.7?2:1)+(q<3.4?1:0)+b},{D:5});
 var g=a-.06+ch*1.6,N=[s3*.86,-c3*.86,.5];disco(L,x3,y3,N,r+3.4,4,R,{cara:function(u,v,d){return d>.62?4:0},filo:0});
 /* sombrerete de lámina sobre tres varillas */
 var tx=x3+s3*8,ty=y3-c3*8;[-.7,.05,.7].forEach(function(u){L.ln([x3+c3*r*u,y3+s3*r*u,tx+c3*r*u,ty+s3*r*u],R,3,{g:2,gx:1})});
 var P=function(u,v){return[tx+c3*u+s3*v,ty+s3*u-c3*v]},a1=P(-r-4,0),b1=P(r+4,0),t1=P(0,9),m1=P(0,-4),h1=P(-r*.6,-3),h2=P(r*.6,-3);L.poly([a1[0],a1[1],t1[0],t1[1],b1[0],b1[1],h2[0],h2[1],m1[0],m1[1],h1[0],h1[1]],R,function(X,Y){var u=(X-tx)*c3+(Y-ty)*s3;return u<-r*.35?4:u<r*.3?3:2},{});return[x3+s3*4,y3-c3*4,s3,c3]}
/* tolva: embudo de fierro con zunchos de latón y masa que se desborda. sw balanceo, ni nivel, go largos de los escurrimientos */
var TO1=[[0,0,0,11,11,.8],[7,0,0,12,12,.8],[7,0,0,15,15,.7],[34,0,0,31,29,.66],[34,0,0,34,32,.62,LAT],[40,0,0,34,32,.62,LAT],[40,0,0,29,27,.62]];
function tolva(L,x,y,k,rol,R,o){o=o||{};var gz=o.gz||0,cz=cos(gz),sz=sin(gz),V=cam({x:x,y:y,yaw:0,pit:-1.16,rol:rol,k:k,ky:1,D:300}),G=function(X,Y,Z){return V(X*cz-Y*sz,X*sz+Y*cz,Z)},g,i,j;G.c=function(X,Y,Z){return V.c(X*cz-Y*sz,X*sz+Y*cz,Z)};G.D=V.D;g=casco(L,G,TO1,R,{b:o.b||0});
 /* zunchos y remaches que giran con ella */
 [[17,LAT],[29,LAT]].forEach(function(z){var e=esta(TO1,z[0]),e2=esta(TO1,z[0]+3.4),p=[],q=[];for(i=0;i<=20;i++){var a=PI+i/20*PI-gz,u=pS(e,a),v=pS(e2,a),s=G(u[0]*1.02,u[1]*1.02,z[0]),t=G(v[0]*1.02,v[1]*1.02,z[0]+3.4);p.push(s[0],s[1]);q.unshift(t[0],t[1])}L.poly(p.concat(q),z[1],function(X,Y){var u=((X-x)*cos(rol)-(Y-y)*sin(rol))/(k*24);return u<-.55?3:u<-.2?4:u<.45?3:2},{so:[0,1,1]})});
 var e=TO1[5];for(i=0;i<10;i++){var a=i*PI/5+.3,aa=md(a+gz,TAU);if(aa<PI*1.08||aa>PI*1.92)continue;var u=pS(e,a);remache(L,G(u[0]*1.02,u[1]*1.02,37),R)}
 var b0=V(0,0,40);tapa(L,G,[40.2,0,0,28,26,.62],MAS,1,{li:0});
 var ni=o.ni==null?1:o.ni,sw=o.sw||0,C=[],P=function(X,Y,Z){var q=V(X,Y,Z);return[q[0],q[1]]};
 if(ni>0){var m1=P(-9+sw*8,2,46*1+ni*4-4),m2=P(8+sw*10,-2,44+ni*3),m3=P(-15,4,41),m4=P(16,4,41);C=[[m3[0],m3[1],7*k,m4[0],m4[1],7*k],[m1[0],m1[1],12*k*ni,m1[0]+3,m1[1]+4,10*k],[m2[0],m2[1],10*k*ni,m2[0]-2,m2[1]+3,8*k]];
  if(o.pi){var t=P(sw*20,0,48+o.pi*22),t0=P(sw*4,0,46);C.push([t0[0],t0[1],9*k,t[0],t[1],4*k])}
  var D=(o.go||[[-21,14,5.4],[17,22,5.6]]).map(function(d){var ax=d[0],yy=-26*Math.pow(mx(0,1-Math.pow(ab(ax)/32,3)),.4),q=P(ax,yy-3,41);return[q[0],q[1],d[1]*k,d[2]*k,1]});C=C.concat(escurre(D,(o.sd||0)-rol*.0));
  masaB(L,C,MAS,{e:6,k:2.2,so:[1,3,1]});
  /* dobleces de la masa */
  L.ln([m1[0]-7*k,m1[1]+3*k,m1[0]-1*k,m1[1]+6*k,m1[0]+7*k,m1[1]+5*k],MAS,2,{sp:1,on:1});L.ln([m2[0]-3*k,m2[1]+4*k,m2[0]+4*k,m2[1]+4.6*k],MAS,2,{on:1})}
 return{V:V,b:b0}}
var TOP1=[[.0,9.5],[.34,8.5],[.66,9]];
function dib1(J,Z,f,n,w){var L=lamina(J),Q=J.Q,V=Q.V,S=Q.S,F=Q.F,R=FIE,i,j,q,g,sw=Z.sw,t=f/n;
 /* humo de la chimenea, detrás de todo */
 var chh=[Q.cb[0],Q.cb[1]];
 /* pata del otro lado y mazo de apoyo: van detrás del cuerpo */
 pata(L,V(38,-42,14),J.f3,1,R,-1);
 var ch=chimenea(L,chh[0],chh[1],J.chh||42,7.5,-.1+J.ch+sw.ch,sw.ch*.8,R,0);
 if(J.hum==null||J.hum>0)bocanada(L,ch[0]+ch[2]*7,ch[1]-ch[3]*7,t*1,(J.hum==null?1:J.hum)*1.2,J.vi_||0);
 (J.fz||[]).forEach(function(q){q(L,J)});
 brazo(L,Q.s1,Q.e1,Q.w1,{r:10.5,R:R,n:2,b:0,pn:-1});
 /* moño a la espalda */
 var gm=Q.mo;mono(L,gm[0]-1,gm[1]+2,1.3,-.1+sw.mo*.4,Object.assign([sw.c1-.35,sw.c1-.75],{b:[sw.c2-sw.c1-.2,sw.c2-sw.c1-.3]}));
 pata(L,V(-26,-34,-46),J.f2,1.2,R,0);pata(L,V(-30,-38,14),J.f1,1.16,R,0);
 /* cuerpo */
 g=casco(L,V,CU1,R,{});
 /* costuras de la lámina: línea hundida y filo de luz */
 [[-46,1],[-14,1],[29,0]].forEach(function(z){var p=[],q=[],a;for(i=0;i<=26;i++){a=PI*.3+i/26*PI*.98;var s=S(z[0],a,.4),s2=S(z[0]+2,a,.4);p.push(s[0],s[1]);q.push(s2[0],s2[1])}L.ln(p,R,0,{en:g});L.ln(q,R,1,{en:g,rel:1});if(z[1])for(i=0;i<5;i++)remache(L,S(z[0]-5,PI*(.52+i*.14),.6),R,g)});
 /* cinta del delantal que rodea el lomo */
 q=[];var q2=[];for(i=0;i<=16;i++){var a=PI*.52+i/16*PI*.5,z=mz(8,-52,i/16),s=S(24,PI*1.17,1);q.push(mz(s[0],gm[0],i/16),mz(s[1],gm[1],i/16)+sin(i/16*PI)*8)}L.tubo(tr3(q,2.6),ROJ,function(X,Y,A){return A.ny<0?3:2},{so:[0,2,1]});
 /* puerta de esmalte con azulejo en el costado */
 (function(){function caja(z0,z1,a0,a1,sa){var p=[];for(i=0;i<=6;i++)p.push([mz(z0,z1,i/6),a0]);for(i=0;i<=6;i++)p.push([z1,mz(a0,a1,i/6)]);for(i=6;i>=0;i--)p.push([mz(z0,z1,i/6),a1]);for(i=6;i>=0;i--)p.push([z0,mz(a0,a1,i/6)]);var o=[];p.forEach(function(q){var s=S(q[0],q[1],sa);o.push(s[0],s[1])});return o}
  L.poly(caja(-42,16,PI*.9,PI*1.12,1),R,1,{});var ge=L.poly(caja(-40,14,PI*.915,PI*1.105,1.6),ESM,2,{li:0});L.poly(caja(-40,14,PI*.915,PI*1.03,1.6),ESM,3,{en:ge});
  /* azulejo: dos flores, cenefa y jaladera de latón */[[-29,PI*.99],[-7,PI*1.045]].forEach(function(z,k){var c=S(z[0],z[1],1.7);[[-4,-1.6],[4,1.6],[.8,-5],[-.8,5]].forEach(function(o){L.ell(c[0]+o[0],c[1]+o[1],3,3.2,k?ROJ:FIE,k?3:3,{en:ge})});L.ell(c[0],c[1],2.3,2.3,LAT,3,{en:ge})});
  [PI*.93,PI*1.09].forEach(function(a){var p=[];for(i=0;i<=8;i++){var s=S(mz(-40,14,i/8),a,1.7);p.push(s[0],s[1])}L.ln(p,FIE,3,{en:ge})});
  /* despostillado */var d=S(8,PI*1.09,1.7);L.cur([d[0]-6,d[1]+3,d[0]-2,d[1]-2,d[0]+3,d[1]-1,d[0]+6,d[1]-5,d[0]+8,d[1]+4,d[0],d[1]+6],R,1,{en:ge})})();
 /* aro del frente con remaches y lámina de la cara */
 var fr=CU1[7],pl=tapa(L,V,fr,R,4,{g:++L.n,li:-1});tapa(L,V,[37,0,2,47.6,47.6,.46],R,0,{en:pl});var ca=tapa(L,V,[37,0,2,46,46,.46],R,function(X,Y){var q=F.inv(X,Y);return q[1]>33+q[0]*.1?3:2},{en:pl});
 L.tono(function(X,Y){var q=F.inv(X,Y);return q[0]*.5-q[1]>54},cj(tpt(V,fr)),-1,{en:pl});
 for(i=0;i<12;i++){var e=pS([0,0,2,49.6,49.6,.48],i/12*TAU+.26),s=V(e[0],e[1],38);remache(L,s,R,pl)}
 /* delantal colgado del faldón */
 var dl=Z.de;(function(){var P=function(u,v){var x=mz(-40,40,u),b=V(x*(1+v*.1),-30-5*sin(u*PI),41),l=29+3*sin(u*PI*2+.5),s=dl[0]*v+dl[1]*v*v;var yy=b[1]+l*v*cos(s)+(u*4-2)*v,tp=212+v*5;return[b[0]+l*v*sin(s)+sin(u*9+v*2)*v*1.6+(yy>tp?(yy-tp)*(u-.5)*.8:0),mn(yy,tp)]};cuadros(L,P,12,5,{pl:function(u,v){var k=sin(u*13+.6);return k<-.45?-1:0}});
  /* holán */var p=[],p2=[],k;for(i=0;i<=24;i++){k=P(i/24,1);p.push(k[0],k[1]-1);p2.unshift(k[0]+sin(dl[0])*5,k[1]+5+(i%4<2?1.6:-.6))}var pp=[];for(i=0;i<p2.length;i+=2)pp.push(p2[i+1-1],p2[i+1]);var o=[];for(i=24;i>=0;i--){k=P(i/24,1);o.push(k[0]+sin(dl[0]+dl[1])*5,k[1]+4.5+(i%4<2?1.6:-.6))}L.poly(p.concat(o),ESM,function(X,Y){return md(X,7)<2?2:3},{});L.ln(p,ROJ,1,{})})();
 cara1(L,F,J,Z,f,t);
 if(!(J.tz>.4)){/* tolva de gorro */
 var tb=Q.tb;tolva(L,tb[0]+3,tb[1]+2+(J.tz||0)*34,.92,J.tr+J.rol*.5+sw.to,R,{sw:sw.ma,sd:sw.ma*.8,go:Z.go,pi:J.pi||0,ni:J.ni})}
 if(J.rs)resortes1(L,J,w);
 /* la lengua */
 lengua1(L,Q,J,Z,f,t);
 /* mazo plantado */
 mazo(L,J.m1[0],J.m1[1],Q.N1,J.ga1,{r:22,R:R});
 (J.fm||[]).forEach(function(q){q(L,J)});
 /* brazo de la castañuela */
 hombro(L,Q.s2[0],Q.s2[1],13,R,.3);brazo(L,Q.s2,Q.e2,Q.w2,{r:8.5,R:R,n:3,so:[2,3,1]});
 prensa(L,J.p2[0],J.p2[1],J.a2,mx(0,J.ab2),{e:J.e2,tu:J.t2,r:19,R:R,ma:mx(0,J.sma),RI:FIE});
 (J.cho||[]).forEach(function(e,i){chorro(L,J.ca[0]+e[0],J.ca[1]+e[1],e[2],e[3],e[4],i+2,{})});
 (J.fx||[]).forEach(function(q){q(L,J)});
 neon(L,[[150,60,262,226]],NEC,3,{co:.46});return L}
/* resortes que se le salen del lomo y del costado */
function resortes1(L,J,w){var Q=J.Q,k=J.rs;[[-40,PI*.62,-1.9,26,0],[-30,PI*.98,-2.7,20,1.4],[14,PI*.56,-1.1,22,2.6]].forEach(function(e){var p=Q.S(e[0],e[1],-2),a=e[2]+.24*sin(w-e[4]),l=(e[3]+3*sin(w*2-e[4]))*k,b=[p[0]+cos(a)*l,p[1]+sin(a)*l];resorte(L,p,b,4,LAT,{pa:4});L.ell(b[0],b[1],3,3,FIE,4,{})})}
function tpt(V,e){var p=[];for(var i=0;i<20;i++){var q=pS(e,i/20*TAU),s=V(q[0],q[1],e[0]);p.push(s[0],s[1])}return p}
function cara1(L,F,J,Z,f,t){var c=Z.ca,ei=pOjo({x:-19,y:17,r:14.5,pes:1.1},c.oi,c.ci,-1,c.gi),ed=pOjo({x:18,y:18,r:12.5,pes:1.1},c.od,c.cd,1,c.gi);
 var m=boca(L,F,{x:-1,y:-6,w:33,h:26,ab:c.b[0],s:c.b[1],di:c.b[2],fu:c.b[3],n:7,t:t},T1);J.mo_=m;
 /* chapitas de quemador */[[-35,-2],[33,-1]].forEach(function(p){L.poly(F.C(p[0],p[1],6,1),ROJ,function(X,Y){var q=F.inv(X,Y);return q[0]-p[0]<q[1]-p[1]?4:3},{});L.poly(F.C(p[0],p[1],2.6,1.2),LUM,4,{})});
 ojo(L,F,ei,T1);ojo(L,F,ed,T1);ceja(L,F,ei,T1);ceja(L,F,ed,T1);
 /* nariz: llave de gas */var s=F(1,3,4);L.ell(s[0],s[1],4.4,3.8,LAT,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:2},{so:[1,2,1]})}
function lengua1(L,Q,J,Z,f,t){var m=J.mo_,F=Q.F,b0=F(-1,mx(m.bot(0),-34)+3,-2),b1=F(-1,mx(m.bot(0),-34)-3,5),l=J.ll,C=[b0[0],b0[1],b1[0],b1[1]],W=[13,-1,15,-1],i,le=J.le;for(i=0;i<le.length;i++){C.push(b1[0]+le[i][0]*l,b1[1]+le[i][1]*l);W.push(J.lw[i][0],J.lw[i][1])}
 if(J.ct&&W.length&&dist([C[0],C[1]],[C[C.length-2],C[C.length-1]])<16)return;
 /* la punta se apoya en el piso, no lo atraviesa */var ym=0;for(i=2;i<C.length;i+=2)ym=mx(ym,C[i+1]+ab(W[i+1])*1.1);if(ym>217){var y0=C[3],kk=mx(.1,(217-y0)/(ym-y0));for(i=4;i<C.length;i+=2)C[i+1]=y0+(C[i+1]-y0)*kk}
 var nT=J.nt||3,B=banda(L,C,W,{fa:md(J.lf,1),pa:9,so:[2,3,1]});B.R(B.T,3.6);J.B=B;var nq=mx(1,rd(B.T/27)),k,s,e;
 if(J.ult){if(J.ult>1){e=B.en(B.T*.62);enBanda(L,B,B.T*.62,14,1.5,.5);[[-6,16],[2,24],[9,18]].forEach(function(h,i){hilo(L,e.x+h[0],e.y-7,h[1]*(J.ult===3?.8:1),t*TAU*2+i*2,1)});if(J.ult===2)brillo(L,e.x+15,e.y-12,8,LUM)}else enBanda(L,B,B.T*.26,12,1.5,.5);return}
 if(J.nt===1)return;for(k=0;k<=nq;k++){s=(k+md(J.lf/3,1))*27;if(s<8||s>B.T-3)continue;enBanda(L,B,s,11.5,1.2,.4)}
 if(!J.ct)for(k=0;k<=nq;k++){s=(k+md(J.lf/3,1))*27;if(s<14||s>B.T-8)continue;e=B.en(s);hilo(L,e.x+3,e.y-6,20,t*TAU+k*2,1)}}
/* ═════════ 08b · FASE 1 EN MOVIMIENTO ═════════ */
var BB1=base1();function AB1(o){return dif(BB1,o)}
/* un paso: apoyo que jala hacia atrás y regreso en arco. p 0..1 · a zancada, h alza, q fracción de apoyo → [dx,dy] */
function paso(p,a,h,q){q=q||.5;var u=md(p,1),t;if(u<q){t=u/q;return[mz(a,-a,t),0]}t=(u-q)/(1-q);return[mz(-a,a,t*t*(3-2*t)),-sin(Math.pow(t,.8)*PI)*h]}
function pon_(c,o){for(var k in o)c[k]=o[k]}
/* estrella de golpe con anillo de vapor */
function golpe(L,x,y,r,k,se){if(k===0){destello(L,x,y,r*1.15,r,9,se,LUM);chispas(L,x,y,r*1.5,.45,8,se,LUM)}else if(k===1){destello(L,x,y,r*.7,r*.62,8,se+3,LUM);chispas(L,x,y,r*1.9,.7,7,se,LUM)}else if(k===2)chispas(L,x,y,r*2,.86,5,se,LUM)}
/* tortilla que sale volando como disco, con estela */
function volada(L,x,y,dx,dy,r,sp_,k){x=cl(x,r+5,257-r);y=mx(y,r*.8+5);var d=N2(-dx,-dy),l=Math.hypot(dx,dy);if(l>4)L.tubo([x+d[0]*l,y+d[1]*l,.6,x+d[0]*l*.5,y+d[1]*l*.5,r*.4,x,y,r*.66],k?LUM:VAP,function(X,Y,A){return A.w<0?(k?4:2):(k?3:1)},{fx:1,li:-1,sb:1,D:2});tortilla(L,x,y,[.12,-.72,.68],r,sp_,{t:2.4})}
/* humo de la chimenea en bocanadas */
function bocanada(L,x,y,t,k,vi){var P=[],i;for(i=0;i<4;i++){var u=(i+t)/4,e=(u>.72?(1-u)/.28:1);P.push([x-u*u*20*(1+vi*1.6)+sin(u*6+i)*2+3,y-2-u*26*(1-vi*.5),(2.8+u*5.4)*e*k])}humo(L,P.map(function(p){return[mx(p[0],p[2]+5),mx(p[1],p[2]+4),p[2]]}),VAP,{sb:1,b:-.9,e:5})}
var D1={};
var CLAP=[1.02,1.12,1.22,1.32,.02,.0,.62,.04,.0,.46,.86,.98];
D1.idle={f:function(c,f,n,w){var b=sin(w),d=sin(w-.9);c.ca=[.9*d+.9*sin(.9),1.6*b];c.ky=.012*sin(w+.4)-.012*sin(.4);c.kx=-.008*b;c.rol=.018*sin(w-.7)+.018*sin(.7);c.yaw=.03*d+.03*sin(.9);c.ga1=-1.4*b;
  c.ab2=CLAP[f]-1.15;c.sma=[0,0,0,0,0,0,-.2,-.1,0,-.3,-.1,0][f];c.p2=[1.5*sin(w-1)+[0,0,-1,-2,1,1,0,1,1,0,0,0][f],-2*b+[0,-1,-2,-3,2,2,0,1,1,0,0,0][f]];c.a2=.06*sin(w-1.2)+[0,0,-.05,-.1,.08,.06,0,.05,.04,0,0,0][f];
  c.mi=[[0,0],[0,0],[-.5,.4],[-1.1,.9],[-1.1,.9],[-1,.8],[-.6,.5],[-.1,0],[0,0],[0,0],[0,0],[0,0]][f];c.pe=[0,0,0,0,.35,0,0,.5,1,.55,0,0][f];c.ce=[0,0,.08,.16,-.04,0,.06,0,-.06,0,.05,.02][f];c.bo=[0,0,.04,.1,.22,.16,.04,.16,.12,0,0,0][f];
  c.le=[[0,0],[.6*d,0],[1.2*d,-.6*d],[1.6*sin(w-1.4),-1.6*sin(w-1.4)]];c.lf=f/n*3;if(f===4||f===7)c.fx=[function(L,J){var x=J.p2[0],y=J.p2[1];[-2.5,-1.57,-.6].forEach(function(a){L.ln([x+cos(a)*22,y+sin(a)*22,x+cos(a)*28,y+sin(a)*28],LUM,5,{fx:1,g:2})})}]}};
D1.run={f:function(c,f,n,w){var p=f/n,a=paso(p,23,36,.46),b1=paso(p+.62,17,20,.5),b2=paso(p+.1,19,24,.5),b3=paso(p+.4,14,16,.5),z=cos(w-.5),v=sin(w-.6);c.m1=[-12+a[0],a[1]];c.n1=a[1]<-2?.5*(-a[1]/30):.02;c.nz=a[1]<-2?-.1:0;c.ga1=a[1]<-2?3:-3;
  c.ca=[4*v,-6+7*z];c.rol=-.03+.17*sin(w+.3);c.yaw=.09*v;c.ky=.045*sin(w-1.2);c.kx=-.03*sin(w-1.2);c.f1=[b1[0]-2,b1[1]];c.f2=[b2[0]+2,b2[1]];c.f3=[b3[0],b3[1]];
  c.p2=[5+8*sin(w-1),8+10*cos(w-1.4)];c.a2=-.16+.42*sin(w-1.6);c.ab2=-.35+.4*sin(w*2-1);c.tr=.02-.05*v;c.lf=p*9;c.vi_=.8;c.g="risa2";c.le=[[-1,-2],[-6+2*v,-7+3*z],[-13+4*v,-11+5*sin(w-1)],[-22+6*v,-14+8*sin(w-1.4)]];c.lw=[[0,0],[0,2],[-1,4],[-2,7]];
  if(f===0||f===1||f===2)c.fz=[function(L){nube(L,204,224,20,.2+f*.26,4)}]}};
var ANT1=AB1({ca:[94,143],yaw:.8,rol:.09,ky:.96,m1:[224,120],n1:-2.75,nz:.25,ga1:12,p2:[43,92],a2:2.75,ab2:.7,tr:.12,e2:0,t2:.6,le:[[1,9],[2,17],[4,25],[9,30]],f1:[92,221],f2:[40,221],g:"aprieta"});
var GOL1=AB1({ca:[120,147],yaw:.52,rol:-.3,ky:.97,kx:1.02,m1:[208,172],n1:-.22,nz:.32,ga1:2,b1:-1,p2:[180,178],a2:.12,ab2:.03,e2:.16,t2:1.35,b2:1,sma:0,tr:-.4,le:[[-7,10],[-14,20],[-20,30],[-26,38]],lw:[[16,1],[17,2],[17,4],[16,6]],f1:[108,221],f2:[42,221],g:"grito"});
D1.tele={k:[[0,{}],[3,ANT1,"o"],[7,ANT1]],f:function(c,f){c.lf=f/8*3;if(f>2){var t=tiembla(f,1.5);c.ca=[c.ca[0]+t[0]*.6,c.ca[1]+t[1]*.4];c.p2=[c.p2[0]+t[0],c.p2[1]+t[1]];c.m1=[c.m1[0]-t[0],c.m1[1]+t[1]];c.ab2+=f%2?.2:0;c.fu=[0,0,0,0,.2,.45,.3,.5][f];c.hum=1.25;c.bo=f%2?.16:.06;c.fx=[function(L,J){carga(L,232,122,22,((f-4)%4)/4+.05,LUM,8,1);carga(L,38,96,22,((f-4)%4)/4+.3,LUM,8,2)}];if(f>3)c.cho=[[-60,-10,PI+.5,24,.25+((f-4)%4)*.2]]}}};
D1.ata={k:[[0,{}],[2,ANT1,"o"],[3,AB1({ca:[104,138],yaw:.7,rol:-.02,ky:1.05,m1:[238,128],n1:-1.3,nz:.3,p2:[60,150],a2:1.7,ab2:.3,t2:.9,tr:.08,g:"grito"}),"l"],[4,AB1({ca:[114,142],yaw:.58,rol:-.18,ky:1.02,m1:[226,150],n1:-.7,nz:.32,p2:[122,186],a2:.7,ab2:.1,t2:1.2,b2:1,sma:0,tr:-.1,le:[[-4,8],[-10,16],[-16,22],[-24,26]],g:"grito"}),"l"],[5,GOL1,"i"],[6.3,suma(GOL1,{ca:[1,2]})],[7.6,AB1({ca:[114,140],yaw:.6,rol:-.2,m1:[222,164],n1:-.5,p2:[150,170],a2:.2,ab2:.5,t2:1.1,b2:1,tr:-.16,g:"risa"}),"o"],[9.4,AB1({ca:[102,138],rol:-.15,m1:[228,206],p2:[36,50],a2:-1.8,ab2:1.3,tr:-.12,g:"venta"}),"io"],[11.6,{}]],
 f:function(c,f){c.lf=f/12*3;if(f===5||f===6){var t=tiembla(f,1.2);c.ca=[c.ca[0]+t[0],c.ca[1]]}c.hum=f>=5&&f<=8?1.4:1;
  if(f>=3&&f<=5)c.fm=[function(L){var P=function(u){var J=claves(u,D1.ata.k),B=suma(BB1,J);return[B.p2[0],B.p2[1]]},Q=function(u){var B=suma(BB1,claves(u,D1.ata.k));return[B.m1[0],B.m1[1]]};barrido(L,P,mx(1.8,f-1.8),f,13,LUM,{sb:0});barrido(L,Q,mx(1.8,f-1.8),f,12,LUM,{sb:1})}];
  c.fx=[function(L){if(f===5)golpe(L,197,172,30,0,3);if(f===6){golpe(L,197,170,30,1,3);chorro(L,197,152,-PI/2-.5,34,.36,2);chorro(L,204,152,-PI/2+.5,34,.36,4)}if(f===7){golpe(L,197,170,28,2,3);chorro(L,194,146,-PI/2-.5,40,.62,2);chorro(L,206,146,-PI/2+.5,40,.62,4)}if(f===8){chorro(L,192,140,-PI/2-.5,42,.84,2);chorro(L,208,140,-PI/2+.5,42,.84,4)}}]}};
/* latigazo de lengua: se la traga, y sale como látigo aventando tortillas */
var LAT1=[[[2,9],[4,17],[9,22],[16,22]],[[16,0],[16,2],[14,6],[11,9]]];
D1.atb={k:[[0,{}],[2.2,AB1({ca:[92,146],yaw:.78,rol:.02,ky:.93,kx:1.04,m1:[218,212],p2:[47,60],a2:-1.7,ab2:.2,le:[[0,3],[1,5],[2,7],[3,9]],lw:[[15,0],[14,0],[13,0],[12,0]],tr:.02,g:"aprieta"}),"o"],[3.2,AB1({ca:[104,136],yaw:.66,rol:-.02,ky:1.06,kx:.97,m1:[222,186],n1:-1.2,p2:[36,54],le:[[10,-4],[24,-14],[36,-26],[42,-38]],lw:[[13,6],[9,10],[9,9],[10,8]],g:"grito"}),"l"],[4,AB1({ca:[112,140],yaw:.56,rol:-.12,m1:[206,150],n1:-.5,nz:.2,p2:[34,62],a2:-2,ab2:.4,le:[[16,-2],[42,-12],[68,-26],[90,-34]],lw:[[11,8],[6,11],[6,11],[7,10]],g:"grito"}),"l"],
  [5,AB1({ca:[116,144],yaw:.5,rol:-.22,m1:[200,126],n1:-.6,nz:.1,p2:[34,72],a2:-2.2,ab2:.2,le:[[20,6],[50,12],[82,14],[104,8]],lw:[[10,9],[5,12],[4,13],[5,13]],tr:-.34,g:"grito"}),"i"],[6.2,AB1({ca:[117,145],yaw:.5,rol:-.24,m1:[202,124],n1:-.6,nz:.1,p2:[34,74],a2:-2.2,ab2:.2,le:[[20,10],[48,20],[78,26],[100,24]],lw:[[10,9],[5,12],[4,13],[5,13]],tr:-.36,g:"grito"})],
  [8,AB1({ca:[108,138],rol:-.12,m1:[216,176],n1:-1.2,p2:[36,48],le:[[8,14],[22,26],[36,28],[46,16]],lw:[[14,3],[11,7],[8,10],[9,10]],tr:-.1,g:"risa"}),"o"],[9.6,AB1({ca:[104,141],m1:[227,213],p2:[41,36],le:[[2,12],[5,24],[9,36],[14,46]],tr:-.24,g:"venta"}),"io"],[11.6,{}]],
 f:function(c,f){c.lf=[0,0,0,1,3,5,6,6.6,7.2,7.8,8.4,9][f];c.ct=f>=2&&f<=7?1:0;c.hum=1.2;if(f>=4&&f<=5)c.fz=[function(L){barrido(L,function(u){var B=suma(BB1,claves(u,D1.atb.k)),e=B.le[3];return[mn(242,B.ca[0]+34+e[0]),mn(206,B.ca[1]+26+e[1])]},mx(2.4,f-1.6),f,13,LUM,{sb:1})}];c.fx=[function(L){var T=[[5,196,176,26,-7],[5,176,146,22,-12],[6,232,158,26,-9],[6,210,122,20,-14],[7,240,112,14,-14]];
   if(f===4)volada(L,214,132,20,-12,9,1);if(f===5){volada(L,240,160,26,-4,10,2);volada(L,222,116,20,-16,9,1);destello(L,232,178,16,13,8,2,LUM)}if(f===6){volada(L,247,128,16,-14,9,3,0);volada(L,238,82,12,-22,8,2);volada(L,206,100,14,-20,8,1);chispas(L,232,180,34,.7,6,4,LUM)}if(f===7){volada(L,246,96,6,-16,7,4);volada(L,214,72,8,-16,6.5,3)}}]}};
/* silbatazo: se comprime como olla y la tolva hace erupción */
var SIL1=AB1({ca:[108,147],yaw:.56,pit:.08,rol:-.06,ky:1.02,kx:.99,m1:[230,64],n1:2.1,nz:.45,ga1:12,b1:1,p2:[42,44],a2:-1.9,ab2:1.4,tr:-.06,pi:1.25,ch:-.1,le:[[2,12],[4,23],[8,33],[14,42]],g:"grito"});
D1.esp={k:[[0,{}],[1.8,AB1({ca:[104,153],yaw:.66,rol:-.12,ky:.82,kx:1.08,m1:[222,212],ga1:3,p2:[40,84],a2:-1.4,ab2:.1,tr:-.2,ni:.7,le:[[2,7],[4,14],[8,20],[14,25]],ch:.1,g:"aprieta"}),"o"],[3.6,SIL1,"x"],[8.4,SIL1],[10,AB1({ca:[105,145],ky:.95,kx:1.02,m1:[226,206],p2:[40,48],ab2:.8,pi:.1,tr:-.26,g:"venta"}),"io"],[11.7,{}]],
 f:function(c,f){c.lf=f;c.hum=f>=3&&f<=9?1.5:1;if(f===2){var t=tiembla(f,2);c.ca=[c.ca[0]+t[0],c.ca[1]]}if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.ca=[c.ca[0]+1.6*sin(u),c.ca[1]+2.2*cos(u)];c.rol+=.03*sin(u);c.pi+=.22*sin(u*2);c.p2=[c.p2[0]+2*cos(u),c.p2[1]+3*sin(u)];c.m1=[c.m1[0]-2*cos(u),c.m1[1]-3*sin(u)];c.ab2+=.25*sin(u*2);c.bo=.14*sin(u);c.a2+=.1*sin(u)}
  if(f>=3&&f<=9)c.fx=[function(L,J){var q=(f-3)/6,b=J.Q.tb;/* pedazos de masa y tortillas que salen de la tolva */for(var i=0;i<7;i++){var t=md((f-4)/5+i/7,1);if(f===3&&i>2||f===9&&t<.4)continue;var s=[-1.75,1.2,-1.3,1.7,-.95,1.45,1.95][i],x=b[0]+6+s*(8+t*54),y=mx(15,b[1]-36-44*sin(PI*mn(1,t*.94+.06))+t*t*150);if(x<14||x>250||y>210)continue;if(i%2)volada(L,x,y,s*6,(t-.45)*22,7.4,i+t*4);else masaB(L,[[x,y,4.6,x-s*5,y-(t-.45)*14,2.2]],MAS,{e:3})}
    var ps=[[-64,-14,PI+.35],[-46,-52,PI+1.0],[48,-50,-1.0]],V=J.Q.V;ps.forEach(function(p,i){chorro(L,J.ca[0]+p[0],J.ca[1]+p[1],p[2],34,md(q*2+i*.33,1),i+3,{g:.9})})}]}};
/* agotada: se le salen los resortes y baja las persianas */
D1.tired={f:function(c,f,n,w){var s=sin(w),d=sin(w-.9),e=sin(w-1.6);pon_(c,AB1({ca:[104,157+2.4*s],yaw:.6,rol:-.24-.02*d,ky:.9+.02*s,kx:1.04-.01*s,m1:[222,213],n1:-1.9,ga1:3-1.2*s,p2:[34+1*e,192+1.4*d],a2:1.75+.05*e,ab2:.75+.08*e,e2:.1,t2:.7,b2:-1,sma:.7,tr:-.44+.03*e,ch:.34+.05*e,le:[[0,9],[0,18],[3+d,27],[8+2*e,33]],lw:[[15,0],[15,1],[15,2],[14,3]],f1:[96,221],f2:[40,221],g:"cansada"}));c.lf=f/n*3;c.hum=.55;c.rs=1;c.pe=[0,0,0,.3,.5,.3,0,0,0,0][f];c.bo=.08*s;c.nt=1}};
D1.hit={k:[[-1,{}],[0,AB1({ca:[90,134],yaw:.86,rol:.16,ky:.93,kx:1.04,m1:[212,196],n1:-2.2,p2:[50,54],a2:-2.1,ab2:1.5,tr:.24,ch:-.3,le:[[8,2],[20,2],[30,8],[34,18]],lw:[[14,5],[10,8],[9,9],[9,9]],g:"dolor"})],[1,AB1({ca:[90,137],yaw:.86,rol:.12,ky:.96,m1:[212,204],n1:-2.1,p2:[50,58],a2:-2.1,ab2:1.4,tr:.3,ch:-.34,le:[[7,4],[17,8],[26,16],[30,26]],lw:[[14,4],[12,6],[11,8],[10,8]],g:"dolor"})],[2.4,AB1({ca:[108,143],rol:-.24,tr:-.3,g:"aprieta"}),"io"],[3.8,{}]],f:function(c,f){c.lf=f*.3;if(f<2)c.fx=[function(L){golpe(L,160,100,24,f,5)}]}};
/* «¡Calientitas! ¡Llévelas!»: ofrece una, la avienta, la cacha y se ríe */
D1.burla={k:[[0,{}],[2,AB1({ca:[108,144],yaw:.5,rol:-.16,p2:[120,184],a2:.5,ab2:.55,e2:.5,t2:1.0,b2:1,sma:0,tr:-.26,g:"venta"}),"io"],[3,AB1({ca:[108,146],yaw:.48,rol:-.2,ky:.96,p2:[126,192],a2:.35,ab2:.6,e2:.55,t2:1.0,b2:1,sma:0,tr:-.3,g:"guino"})],[4.4,AB1({ca:[110,137],yaw:.48,rol:-.1,ky:1.04,p2:[126,170],a2:.2,ab2:.7,e2:.5,t2:1.0,b2:1,sma:0,tr:-.1,g:"guino"}),"x"],[9.2,AB1({ca:[108,142],yaw:.5,rol:-.14,p2:[124,186],a2:.3,ab2:.6,e2:.5,t2:1.0,b2:1,sma:0,tr:-.22,g:"risa"})],[11.7,{},"io"]],
 f:function(c,f){c.lf=f/12*3;c.nt=1;c.ct=f<2||f>10?0:1;if(f>=5&&f<=9){var b=f%2?1:-1;c.ca=[c.ca[0],c.ca[1]+b*2];c.rol+=b*.03;c.ky=(c.ky||0)-b*.02;c.bo=b*.12;c.tr+=b*.05;c.m1=[0,0]}
  c.fx=[function(L,J){var x=J.p2[0]+4,y=J.p2[1]-9;if(f>=2&&f<=9){var h=[0,0,0,0,26,58,70,58,28,0][f];if(f===9||f<4){tortilla(L,x,y+1,[.1,-.72,.68],13,.4+f*.3,{t:3});hilo(L,x+3,y-6,20,f*.6,1);hilo(L,x-6,y-5,15,f*.6+2,1)}else{volada(L,x+6,mx(100,y-h)+0,0,(f<6?-1:f>6?1:0)*12,12,f*1.3)}}if(f===3)brillo(L,J.Q.F(33,31,8)[0]+6,J.Q.F(33,31,8)[1],9,LUM)}]}};
/* abre la tortillería: caja cerrada que despierta, saca chimenea, tolva y brazos, y azota el mazo */
D1.entra={f:function(c,f,n){var Z0={ca:[106,152],yaw:.6,rol:0,ky:.9,kx:1.02,m1:[188,186],n1:-1.9,ga1:2,p2:[56,150],a2:1.6,ab2:0,sma:0,f1:[94,221],f2:[46,221],le:[[0,3],[1,5],[2,7],[3,9]],lw:[[14,0],[13,0],[12,0],[12,0]],tr:0,g:"dormida"};function m(o){var r={},k;for(k in Z0)r[k]=Z0[k];for(k in o)r[k]=o[k];pon_(c,AB1(r))}c.ct=1;c.lf=f*.5;c.ll_=f>=10?0:1;c.tz=0;c.chh=42;c.hum=1;c.nob=0;
  if(f===0){m({});c.tz=1;c.chh=8;c.hum=0;c.nob=1}
  if(f===1){m({ca:[107,155],ky:.84,kx:1.05,g:"susto"});c.tz=1;c.chh=8;c.hum=0;c.nob=1;c.pe=[0,1];c.fx=[function(L){chorro(L,70,96,-PI/2-.5,30,.3,2)}]}
  if(f===2){m({ca:[104,141],ky:1.08,kx:.95,rol:.05,g:"susto"});c.tz=.55;c.chh=26;c.hum=.8;c.nob=1;c.fx=[function(L){chorro(L,66,86,-PI/2-.7,40,.55,2);chorro(L,130,78,-PI/2+.6,30,.35,5)}]}
  if(f===3){m({ca:[108,146],ky:.97,rol:-.06,p2:[40,120],a2:2.6,ab2:.2,m1:[206,160],n1:-2.4,g:"susto"});c.tz=-.22;c.chh=50;c.hum=1.3;c.mi=[-.6,.5];c.fx=[function(L){chorro(L,126,58,-PI/2+.8,34,.66,5);chorro(L,60,80,-PI/2-.8,40,.8,2)}]}
  if(f===4){m({ca:[104,140],ky:1.03,rol:.04,p2:[36,78],a2:-2.4,ab2:.9,m1:[226,130],n1:-2.7,nz:.2,tr:-.3,g:"venta"});c.tz=.1;c.chh=38;c.hum=1.4;c.mi=[-.9,.8]}
  if(f===5){m({ca:[98,138],ky:1.05,rol:.12,p2:[38,42],a2:-1.7,ab2:1.4,m1:[232,96],n1:-2.6,nz:.3,ga1:12,tr:.1,g:"grito"});c.chh=43}
  if(f===6){m({ca:[98,136],ky:1.06,rol:.15,p2:[40,38],a2:-1.6,ab2:1.5,m1:[234,84],n1:-2.4,nz:.35,ga1:13,tr:.16,g:"grito"})}
  if(f===7){m({ca:[108,146],ky:.95,kx:1.03,rol:-.24,m1:[228,213],n1:-1.76,ga1:1,p2:[44,62],a2:-1.2,ab2:.5,tr:-.36,g:"aprieta"});c.fz=[function(L){var P=function(u){return[mz(232,228,u-6),mz(84,196,u-6)]};barrido(L,P,6.1,7,18,LUM,{})}];c.fx=[function(L){golpe(L,226,206,18,0,6);nube(L,222,224,20,.12,4)}]}
  if(f===8){m({ca:[107,148],ky:.93,kx:1.04,rol:-.26,m1:[228,213],n1:-1.76,ga1:3,p2:[43,56],a2:-1.3,ab2:.9,tr:-.4,sma:1,g:"grito"});c.fx=[function(L){golpe(L,212,212,18,2,6);nube(L,206,224,24,.4,4)}]}
  if(f===9){m({ca:[104,137],ky:1.03,rol:-.16,m1:[226,212],n1:-1.76,ga1:10,p2:[38,34],a2:-1.6,ab2:1.4,tr:-.1,sma:1,g:"risa"});c.fx=[function(L){nube(L,214,224,28,.72,4)}]}
  if(f===10){m({ca:[106,142],ky:.99,rol:-.21,m1:[226,212],n1:-1.76,ga1:8,p2:[41,40],a2:-1.5,ab2:.1,tr:-.24,sma:1,le:[[3,8],[8,14],[14,16],[18,8]],lw:[[16,1],[15,3],[13,6],[11,8]],g:"risa"})}
  if(f===11){pon_(c,AB1({ca:[106,139],rol:-.19,p2:[40,37],ab2:1.3,le:[[3,14],[8,26],[16,34],[26,34]],lw:[[16,0],[17,0],[16,2],[14,5]],g:"venta"}))}
  if(f===12)pon_(c,AB1({ca:[106,140.6],rol:-.204,ab2:1.0,le:[[2,13],[5,27],[11,40],[20,46]],g:"venta"}));if(f===13)pon_(c,{lf:0});if(f===13)c.lf=0;if(f>9)c.ct=f<12?1:0;if(f===11||f===12)c.chh=42}};
/* derrota: se le va el gas, se sienta… y todavía suelta una última tortilla perfecta */
D1.ko={f:function(c,f){var S={ca:[108,166],yaw:.54,rol:-.1,ky:.86,kx:1.06,m1:[222,214],n1:-2.0,ga1:1,p2:[36,196],a2:1.9,ab2:.5,e2:.1,t2:.7,b2:-1,sma:.6,tr:-.5,ch:.5,f1:[84,221],f2:[36,221],le:[[0,3],[1,5],[2,7],[3,9]],lw:[[14,0],[13,0],[12,0],[12,0]],g:"cansada"};function m(o){var r={},k;for(k in S)r[k]=S[k];for(k in o)r[k]=o[k];pon_(c,AB1(r))}c.nt=1;c.rs=0;c.hum=0;c.lf=0;
  if(f===0){pon_(c,AB1({ca:[90,134],yaw:.86,rol:.16,ky:.93,kx:1.04,m1:[212,196],n1:-2.2,p2:[50,54],a2:-2.1,ab2:1.5,tr:.24,ch:-.3,le:[[8,2],[20,2],[30,8],[34,18]],lw:[[14,5],[10,8],[9,9],[9,9]],g:"dolor"}));c.fx=[function(L){golpe(L,160,100,26,0,5)}];c.hum=1}
  if(f===1){pon_(c,AB1({ca:[112,146],rol:-.3,ky:.95,m1:[226,212],p2:[44,70],a2:-1,ab2:1.2,tr:-.5,ch:.3,g:"mareo"}));c.rs=.5;c.hum=1.3;c.cho=[[-60,-10,PI+.4,34,.4],[20,-58,-1.1,34,.3]]}
  if(f===2){pon_(c,AB1({ca:[98,142],rol:-.02,ky:1.02,m1:[222,212],p2:[38,96],a2:-2.6,ab2:1,tr:.1,ch:-.2,g:"mareo"}));c.gi=1.2;c.rs=.8;c.hum=1;c.cho=[[-60,-10,PI+.4,40,.72],[20,-58,-1.1,40,.66],[60,6,.2,30,.3]]}
  if(f===3){m({ca:[106,150],rol:-.16,ky:.96,p2:[32,150],a2:2.4,m1:[222,213],f1:[92,221],f2:[42,221],tr:-.2,g:"mareo"});c.gi=2.4;c.rs=1;c.hum=.8;c.cho=[[60,6,.2,36,.7]]}
  if(f===4){m({ca:[108,172],ky:.74,kx:1.12,g:"dolor",tr:-.2});c.rs=1;c.fz=[function(L){nube(L,110,224,72,.16,5)}]}
  if(f===5){m({ca:[108,164],ky:.9,kx:1.03,tr:-.56,g:"cansada"});c.rs=1;c.fz=[function(L){nube(L,110,224,80,.5,5)}]}
  if(f===6){m({ca:[108,168],ky:.84});c.rs=1;c.pe=.4;c.fz=[function(L){nube(L,112,224,76,.8,5)}]}
  if(f===7){m({ca:[107,162],ky:.93,kx:1.02,g:"susto",tr:-.4});c.rs=1;c.mi=[.3,-.6]}
  if(f===8){m({ca:[108,166],le:[[1,8],[5,16],[12,24],[20,28]],lw:[[16,0],[17,0],[17,-1],[17,-3]],g:"venta"});c.rs=1;c.ult=1;c.mi=[.1,-.7]}
  if(f===9){m({ca:[108,167],le:[[1,9],[5,18],[12,26],[20,31]],lw:[[16,0],[17,0],[17,-1],[17,-3]],g:"amor"});c.rs=1;c.ult=2;c.mi=[.2,-1]}
  if(f===10){m({ca:[108,167.6],le:[[1,9],[5,18],[12,26],[20,31]],lw:[[16,0],[17,0],[17,-1],[17,-3]],g:"dormida"});c.rs=1;c.ult=2}
  if(f===11){m({ca:[108,168],le:[[1,9],[5,18],[12,26],[20,31]],lw:[[16,0],[17,0],[17,-1],[17,-3]],g:"dormida"});c.rs=1;c.ult=3}}};
function pose1(st,f,n){var K=D1[st]||{},c=K.k?claves(f,K.k):{},J;c=mezcla({},c||{},1);if(K.f)K.f(c,f,n,f/n*TAU);J=suma(base1(),c);for(var k in c)if(!(k in J))J[k]=c[k];J.Q=arma1(J);return J}
function fis1(P,vu,st){var F={},x=P.map(function(J){return J.Q.tb[0]}),y=P.map(function(J){return J.Q.tb[1]}),X2=P.map(function(J){return J.Q.mo[0]}),Y2=P.map(function(J){return J.Q.mo[1]}),B=P.map(function(J){return J.Q.F(0,-34,0)});
 F.ma=pendulo(x,y,{L:16,vu:vu,c:.22,lim:.9});F.ma2=amort(F.ma,vu,.5,.4);F.co=pendulo(X2,Y2,{L:22,vu:vu,c:.24,g:.34,lim:1.4});F.co2=amort(F.co,vu,.5,.4);F.de=pendulo(B.map(function(b){return b[0]}),B.map(function(b){return b[1]}),{L:20,vu:vu,c:.3,g:.42,lim:.9});F.de2=amort(F.de,vu,.5,.4);
 var ro=P.map(function(J){return J.rol*20+J.Q.tb[0]*.12});F.to=amort(ro,vu,.42,.42).map(function(v,i){return(ro[i]-v)*.03});F.ch=amort(ro,vu,.3,.36).map(function(v,i){return(ro[i]-v)*.028});return F}
function goteo(f,n,d){return d.map(function(e,i){var u=md(f/n+e[3],1),k=u<.7?mz(.75,1.45,u/.7):u<.78?.62:mz(.62,.75,(u-.78)/.22);return[e[0],e[1]*k,e[2]*(u<.7?mz(1,.86,u/.7):.95)]})}
var GO1=[[-22,13,5.2,0],[13,25,5.8,.3]];
function fase1(st,f,n){var E=series("a",st,n,pose1,fis1),J=E.P[f],F=E.F,Z={ca:cara_(E.P,f,!!VU[st]),sw:{ma:F.ma2[f],to:F.to[f],ch:F.ch[f],mo:F.co[f],c1:F.co[f],c2:F.co2[f]},de:[F.de[f],F.de2[f]-F.de[f]],go:goteo(f,n,GO1)};return dib1(J,Z,f,n,f/n*TAU)}
/* ═════════ 09 · FASE 2 · PRODUCCIÓN AL 300 % ═════════ se abrió en charolas como acordeón: torre inclinada sobre dos bandas-oruga, ojos de manómetro y cuatro prensas a destiempo */
var T2={F:FIV,B:LAT,P:FIV,L:FIV,D:FIV,C:LAT,cg:1.05};
function base2(){return{ba:[111,180],yw:.62,pt:.2,br:0,
 /* columna: x,y de la cabeza respecto a la base; curvatura; estirón del acordeón */
 cz:[36,-111],cu:-15,es:1,hr:-.2,hy:.5,hp:.05,g0:"prisa",
 P:[[41,50,-2.05,.9,.15,.7],[38,132,2.75,.7,.2,.7],[230,70,-.92,.9,.1,.75],[216,152,.5,.7,.45,.8]],gb:[0,0,0,0],
 fo:0,gt:0,lu:.6,tk:1}}
/* oruga: banda sin fin entre rodillos. x0,x1 ancho; zl medio largo; rr radio */
function oruga(L,V,x0,x1,zl,rr,yb,fa,R,b){var P_=2*(2*zl)+TAU*rr,n=22,pa=P_/n,i,Q=[];b=b||0;
 function pto(s,h){s=md(s,P_);h=h||0;var a;if(s<2*zl)return[-zl+s,yb+rr*2+h,0,1];s-=2*zl;if(s<PI*rr){a=PI/2-s/rr;return[zl+cos(a)*(rr+h),yb+rr+sin(a)*(rr+h),cos(a),sin(a)]}s-=PI*rr;if(s<2*zl)return[zl-s,yb-h,0,-1];s-=2*zl;a=-PI/2-s/rr;return[-zl+cos(a)*(rr+h),yb+rr+sin(a)*(rr+h),cos(a),sin(a)]}
 var g=++L.n,nl=V.c(-1,0,0)[2]>0,lado=[];for(i=0;i<44;i++){var q=pto(i/44*P_,0),s=V(nl?x0:x1,q[1],q[0]);lado.push(s[0],s[1])}
 for(i=0;i<n;i++){var s0=(i+fa)*pa,s1=s0+pa*.82,a=pto(s0,1.4),c=pto(s1,1.4),m=pto((s0+s1)/2),e=pto(s1,0),d=pto(s0+pa,0),nn=V.c(0,m[3],m[2]),o=V.c(0,0,0);nn=[nn[0]-o[0],nn[1]-o[1],nn[2]-o[2]];var mc=V.c((x0+x1)/2,m[1],m[0]);if(-nn[0]*mc[0]-nn[1]*mc[1]+nn[2]*(V.D-mc[2])<=0)continue;
  function cu(a,c){var p=V(x0,a[1],a[0]),q=V(x1,a[1],a[0]),r=V(x1,c[1],c[0]),t=V(x0,c[1],c[0]);return[p[0],p[1],q[0],q[1],r[0],r[1],t[0],t[1]]}Q.push([mc[2],cu(e,d),1,HUL],[mc[2]+.1,cu(a,c),cl(tn3(nn,.02)+b,1,4),R])}
 Q.sort(function(a,b){return a[0]-b[0]});Q.forEach(function(q){L.poly(q[1],q[3],q[2],{g:g,li:q[3]===R?1:-1})});orilla(L,g,R);
 var gl=L.poly(lado,HUL,1,{});var x=nl?x0-.5:x1+.5;[-zl,-zl*.02,zl].forEach(function(z,i){var r=rr*(i===1?.62:.78),y=yb+rr-(i===1?rr*.3:0),p=[],k;for(k=0;k<20;k++){var a=k/20*TAU,s=V(x,y+sin(a)*r,z+cos(a)*r);p.push(s[0],s[1])}L.poly(p,FIV,function(X,Y){return 3+b},{});var c=V(x-.5,y,z);for(k=0;k<4;k++){var a=-fa*pa/rr*TAU*0-fa*TAU/4+k*PI/2,s=V(x,y+sin(a)*r*.62,z+cos(a)*r*.62);L.ell(s[0],s[1],r*.17+.4,r*.2+.4,FIV,1,{})}L.ell(c[0],c[1],r*.28,r*.34,LAT,3+b,{})});
 return{lado:lado,V:V}}
/* una charola del acordeón */
function charola(L,x,y,yaw,pit,rol,w,h,d,R,b){var V=cam({x:x,y:y,yaw:yaw,pit:pit,rol:rol,D:330}),E=[[-d,0,0,w-3,h-2,.3],[-d+3,0,0,w,h,.28],[d-3,0,0,w,h,.28],[d,0,0,w-2.5,h-2,.3]];var g=casco(L,V,E,R,{M:36,b:b||0});var fr=tapa(L,V,E[3],R,3+(b?-1:0),{g:g,li:-1});return{V:V,F:marco(V,d),g:g,E:E,w:w,h:h,d:d}}
function fuelleR(L,a,b,r,N,n,tq){for(var i=0;i<n;i++){var u=(i+.5)/n;disco(L,mz(a[0],b[0],u),mz(a[1],b[1],u),N,r*(i%2?.86:1),mx(2,dist(a,b)/n*.8),HUL,{cara:function(u,v,d){return d>.7?3:1},filo:0,cb:tq?1:0,RC:tq||HUL})}}
var CH2=[[42,6.6,27],[36,5.6,24],[38,6,25],[37,6.6,25]];
function eje2(J,u){/* punto de la columna: S inclinada */var x=J.ba[0]+J.cz[0]*Math.pow(u,1.05)+J.cu*sin(u*PI)+(J.cv||0)*sin(u*TAU),y=J.ba[1]-18+(J.cz[1]+18)*u;return[x,y]}
function arma2(J){var Q={},i;Q.c=[];for(i=0;i<4;i++){var u=.015+i*.205,p=eje2(J,u),a=eje2(J,u-.06),b=eje2(J,u+.06),r=at(b[0]-a[0],-(b[1]-a[1]));Q.c.push([p[0],p[1],-r*.8])}
 Q.H=[J.ba[0]+J.cz[0],J.ba[1]+J.cz[1]];Q.VH=cam({x:Q.H[0],y:Q.H[1],yaw:J.hy,pit:J.hp,rol:J.hr,D:330,ky:1+(J.hk||0),kx:J.hx||1});Q.F=marco(Q.VH,27);
 var c4=Q.c[3],c2=Q.c[1],co=function(c,x,y){return[c[0]+x*cos(c[2])+y*sin(c[2]),c[1]-x*sin(c[2])+y*cos(c[2])]};
 Q.S=[co(c4,-36,2),co(c2,-38,2),co(c4,34,0),co(c2,30,4)];Q.W=[];Q.E=[];J.P.forEach(function(p,i){p[3]=mx(0,p[3]);var c=cos(p[4]),r=RP2[i]+5,W=[p[0]-cos(p[2])*c*r,p[1]-sin(p[2])*c*r],d=dist(Q.S[i],W),l=LP2[i];Q.W.push(W);var E_=ik(Q.S[i],W,mx(l[0],d*.52),mx(l[1],d*.52),l[2]);E_[0]=cl(E_[0],13,250);E_[1]=cl(E_[1],14,214);Q.E.push(E_)});return Q}
var RP2=[17,15,16,22],LP2=[[34,34,-1],[30,30,1],[34,32,1],[34,34,-1]];
function cabeza2(L,Q,J,Z,f,t){var V=Q.VH,F=Q.F,R=FIV,E=[[-24,0,-1,30,15,.5],[-18,0,0,38,20,.42],[18,0,0,41,22,.36],[27,0,0,41,22,.36],[27,0,0,37.5,18.5,.36]],i,g=casco(L,V,E,R,{M:36}),S=piel(V,E);
 [[-2,1]].forEach(function(z){var p=[],q=[];for(i=0;i<=22;i++){var a=PI*.3+i/22*PI*.9,s=S(z[0],a,.4),s2=S(z[0]+2,a,.4);p.push(s[0],s[1]);q.push(s2[0],s2[1])}L.ln(p,R,0,{en:g});L.ln(q,R,1,{en:g,rel:1})});
 var ca=tapa(L,V,E[4],R,function(X,Y){return F.inv(X,Y)[1]>10?3:2},{});
 var c=Z.ca,ei=pOjo({x:-20,y:21,r:15,man:1,ag:c.agi},c.oi,c.ci,-1,c.gi),ed=pOjo({x:19,y:23,r:13,man:1,ag:c.agd},c.od,c.cd,1,c.gi);
 boca(L,F,{x:0,y:3,w:33,h:18,ab:c.b[0],s:c.b[1]*.7,di:c.b[2],fu:c.b[3],n:8,t:t},T2);
 /* bote de cada manómetro */[ei,ed].forEach(function(e){L.tubo([F(e.x,e.y,-13)[0],F(e.x,e.y,-13)[1],(e.r+2)*F.k,F(e.x,e.y,-1)[0],F(e.x,e.y,-1)[1],(e.r+3.4)*F.k],R,luzT(.05,4,3,2),{})});
 ojo(L,F,ei,T2);ojo(L,F,ed,T2);ceja(L,F,ei,T2);ceja(L,F,ed,T2);
 for(i=0;i<8;i++){var a=[PI*.86,PI*1.06,PI*1.2,PI*1.36,PI*1.64,PI*1.8,PI*1.94,PI*.12][i],e=pS([0,0,0,39.6,20.6,.36],a);remache(L,V(e[0],e[1],27.6),R)}
 var s=F(0,8,3);L.ell(s[0],s[1],3.6,3.2,LAT,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:2},{so:[1,2,1]})}
function dib2(J,Z,f,n,w){var L=lamina(J),Q=J.Q,R=FIV,i,t=f/n,V0=cam({x:J.ba[0],y:J.ba[1],yaw:J.yw,pit:J.pt,rol:J.br,D:340}),sw=Z.sw;
 function brz(i){brazo(L,Q.S[i],Q.E[i],Q.W[i],{r:[7.5,6.5,7.5,8][i],R:R,n:3,b:i===0||i===2?0:0,so:[2,3,1]})}
 function pre(i){var p=J.P[i];prensa(L,p[0],p[1],p[2],p[3],{e:p[4],tu:p[5],r:RP2[i],R:R,ma:J.ma&&J.ma[i]!=null?J.ma[i]:1,man:1})}
 /* tubos de escape detrás */
 var H=Q.H,c4=Q.c[3];[[-30,-6,52,-.42],[-16,-16,44,-.2]].forEach(function(e,i){var x=c4[0]+e[0],y=c4[1]+e[1],h=e[2],a=e[3]+sw.es*.6;L.tubo([x,y+8,5,x+sin(a)*h*.5,y-cos(a)*h*.5,5,x+sin(a+.3)*h,y-cos(a)*h,5.4],R,function(X,Y,A){var q=md(A.s,13);return q<1.2?0:luzN(A.nx,A.ny)>.4?4:luzN(A.nx,A.ny)>-.3?3:1},{});var tx=x+sin(a+.3)*h,ty=y-cos(a)*h;L.ell(tx,ty,6.6,3,R,function(X,Y,A){return A.d>.5?4:0},{});flama(L,tx,ty+1,(11+5*sin(w*2+i*2))*(.5+J.lu),4.6,-PI/2-.25,w*2+i*2,{sb:0})});
 (J.fz||[]).forEach(function(q){q(L,J)});
 oruga(L,V0,20,42,48,14,-27,J.fo,BAN,-1);
 /* chasis */(function(){var E=[[-40,0,0,24,8,.3],[40,0,0,24,8,.3]];casco(L,V0,E,HUL,{M:24,b:.1})})();
 oruga(L,V0,-42,-20,48,14,-27,J.fo,BAN,0);
 brz(0);
 /* torre: de abajo hacia arriba */
 var ya=[J.yw,J.yw-.05,J.yw-.1,J.hy+.05];
 for(i=0;i<4;i++){var c=Q.c[i],m=CH2[i],N=[sin(-c[2]),-cos(c[2])*.96,.3];
  if(i>0){var p=Q.c[i-1],a=[p[0],p[1]-CH2[i-1][1]+1],b=[c[0],c[1]+m[1]-1];if(i===2){/* quemador encendido entre charolas */fuelleR(L,a,b,m[0]*.62,N,2,LUM);for(var k=0;k<5;k++){var u=(k-2)/2;flama(L,mz(a[0],b[0],.1)+u*m[0]*.8,a[1]+3+ab(u)*-2,(12+3*sin(w*3+k*2.1))*(.55+J.lu*.8)*(dist(a,b)/12),4.6,-PI/2+u*.5,w*2+k*1.7,{})}}else{fuelleR(L,a,b,m[0]*.68,N,3);[-.72,.7].forEach(function(u){resorte(L,[a[0]+u*m[0],a[1]+2],[b[0]+u*m[0],b[1]-1],2.6,LAT,{pa:3.6})})}}
  var q=charola(L,c[0],c[1],ya[i],J.pt-.03*i,c[2],m[0],m[1],m[2],i===2?ESM:R,i===2?0:0);adorno2(L,q,i,J,f,w)}
 brz(1);pre(1);
 /* cuello y cabeza */
 (function(){var a=[c4[0],c4[1]-6],b=[H[0]-2,H[1]+16],N=[.1,-.95,.3];fuelleR(L,a,b,19,N,3)})();
 tolva(L,H[0]-2,H[1]-16,.8,J.hr*.7+sw.to,R,{gz:J.gt,sw:sw.ma,sd:sw.ma*.8+(J.cf||0),go:Z.go,pi:J.pi||0,ni:J.ni});
 cabeza2(L,Q,J,Z,f,t);
 if(J.rs2)[[1,-1,-2.6,22],[2,1,-.5,20],[3,-1,-2.2,24]].forEach(function(e){var c=Q.c[e[0]],p=[c[0]+e[1]*CH2[e[0]][0]*.8,c[1]-2],a=e[2]+.22*sin(w-e[0]),l=(e[3]+3*sin(w*2-e[0]))*J.rs2,b=[p[0]+cos(a)*l,p[1]+sin(a)*l];resorte(L,p,b,4,LAT,{pa:4});L.ell(b[0],b[1],3,3,FIV,4,{})});
 (J.fm||[]).forEach(function(q){q(L,J)});
 pre(0);brz(2);pre(2);brz(3);pre(3);
 /* chorros de las válvulas */
 (J.cho||[]).forEach(function(e){var c=Q.c[e[0]],s=e[1],m=CH2[e[0]],x=c[0]+s*(m[0]+4),y=c[1];chorro(L,x,y,s>0?-.25-(e[4]||0):PI+.25+(e[4]||0),e[3]||26,e[2],e[0]*7+s,{g:.8})});vaporP(L,J);
 (J.fx||[]).forEach(function(q){q(L,J)});if(J.des)destello(L,122,132,J.des*1.1,J.des,13,7,LUM);neon(L,[[130,20,262,226]],NEO,2,{co:.45});return L}
function adorno2(L,q,i,J,f,w){if(i===3)i=4;var F=q.F,V=q.V,k,g;if(i===0){/* franjas de peligro */for(k=-3;k<4;k++)L.poly(F.P([k*11-5,-4,k*11+1,-4,k*11+6,4,k*11,4],.3),LAT,3,{en:q.g});for(k=-2;k<3;k++);}
 if(i===1){for(k=0;k<6;k++)L.poly(F.P([-29+k*11,2.6,-23+k*11,2.6,-23+k*11,-2.6,-29+k*11,-2.6],.4),LUM,((k+f)%6<2)?4:2,{li:0})}
 if(i===2){for(k=-2;k<=2;k++){var c=F(k*13,0,.4);for(var j=0;j<4;j++)L.ell(c[0]+[-3,3,0,0][j],c[1]+[0,0,-3,3][j],2,2,k%2?ROJ:FIE,k%2?2:3,{en:q.g});L.ell(c[0],c[1],1.5,1.5,LAT,3,{en:q.g})}}
 if(i===3){for(k=0;k<5;k++){L.poly(F.P([-24+k*11,3.4,-17+k*11,3.4,-19+k*11,-3.4,-26+k*11,-3.4],.3),FIV,1,{en:q.g});}}
 if(i===4){[-28,-14,0,14,28].forEach(function(u){remache(L,F(u,3,.5),FIV,0);remache(L,F(u,-3.4,.5),FIV,0)})}
 if(i!==2)[-1,1].forEach(function(s){remache(L,F(s*(q.w-6),0,.5),i===2?ESM:FIV,0)})}
/* ciclo de una prensa: sube despacio, se carga, azota y rebota. t 0..1 → apertura 0..1.15 */
function chomp(t){t=md(t,1);if(t<.5)return mz(.35,1,1-Math.pow(1-t/.5,2));if(t<.68)return mz(1,1.16,(t-.5)/.18);if(t<.75)return mz(1.16,0,(t-.68)/.07);if(t<.84)return 0;if(t<.92)return .22;return mz(.12,.35,(t-.92)/.08)}
var D2={};
/* ═════════ 09b · FASE 2 EN MOVIMIENTO ═════════ */
var BB2=base2();function AB2(o){return dif(BB2,o)}
/* las cuatro prensas trabajan a destiempo: arriba-izquierda, arriba-derecha, abajo-izquierda, abajo-derecha. Regresa aperturas, bolas de masa y a quién le toca golpe */
var OFF=[.583,.083,.333,-.167];
function turno(c,u,k){k=k||1;c.P=c.P||[];c.ma=[];c.gp=[];for(var i=0;i<4;i++){var t=md(u+OFF[i],1),a=chomp(t),q=c.P[i]||[0,0,0,0,0,0],s=t>=.72&&t<.84?1:0,al=t>.5&&t<.72?(t-.5)/.22:0,b=BB2.P[i];q=q.slice();q[3]=(q[3]||0)+(a-1)*b[3]*k;q[0]+=cos(b[2])*(s*4-al*4)*k;q[1]+=(sin(b[2])*(s*4-al*4)+(s?3:0)-al*4)*k;q[2]+=(s*.12-al*.16)*(i%2?-1:1)*k;c.P[i]=q;c.ma[i]=t<.5?.35+t*1.3:1;c.gp[i]=t>=.74&&t<.82?1:t>=.82&&t<.9?2:0}return c}
function vaporP(L,J){for(var i=0;i<4;i++){var g=J.gp&&J.gp[i];if(!g)continue;var p=J.P[i],s=RP2[i];if(g===1){[-.9,0,.9].forEach(function(d){var a=p[2]+d;L.ln([p[0]+cos(a)*(s+4),p[1]+sin(a)*(s+4),p[0]+cos(a)*(s+9),p[1]+sin(a)*(s+9)],LUM,5,{fx:1,g:2})})}else chorro(L,p[0]+cos(p[2]+1.5)*s*.8,p[1]+sin(p[2]+1.5)*s*.8,p[2]+1.2,26,.34,i,{g:.9})}}
D2.idle={f:function(c,f,n,w){var b=sin(w),d=sin(w-.9),v=sin(w*2);c.cz=[2.6*d+2.6*sin(.9),2.4*sin(w-.4)+2.4*sin(.4)+[0,0,1,0,0,1,0,0,1,0,0,1][f]];c.cu=2.4*sin(w-1.6)+2.4*sin(1.6);c.cv=1.6*v;c.hr=.03*sin(w-1.3)+.03*sin(1.3);c.hy=.07*d+.07*sin(.9);c.gt=f/n*PI/2;c.fo=0;c.lu=.12*sin(w*2);
  turno(c,f/n);c.mi=[[-1,.45],[-1.15,.55],[-1.1,.5],[.4,.6],[.5,.7],[.4,.5],[-1,-.6],[-1.15,-.7],[-1,-.6],[.4,-.8],[.45,-.9],[.2,-.5]][f];c.pe=[0,0,.5,.3,0,.4,0,0,0,.95,.4,0][f];c.ce=[0,0,-.12,.1,.12,-.1,.05,.05,-.12,.1,.05,-.08][f];c.bo=[0,.04,.2,.1,.04,.2,.08,.04,.2,.1,.04,.16][f];
  c.cho=[[1,-1,md(f/n+.1,1)*2,34,.2]]}};
D2.run={f:function(c,f,n,w){var b=sin(w*2),d=sin(w*2-1);c.fo=f/n*3;c.ba=[1.2*b,1.4*sin(w*2+.6)];c.br=-.035+.03*b;c.ba[0]-=5;c.cz=[7+3*d,2+3*sin(w*2-.8)];c.cu=-4+3*sin(w*2-1.6);c.cv=2*b;c.hr=-.07+.05*sin(w*2-1.9);c.hy=.05*d;c.gt=f/n*PI;c.lu=.4+.15*b;c.g="risa2";
  c.P=[[5*sin(w)-2,5+4*d,-.25+.2*sin(w-.5),0,0,0],[3*sin(w+1.5),4*d,.15*sin(w+1),0,0,0],[-4+3*sin(w+3),2+5*sin(w+3),.2*sin(w+2.4),0,0,0],[-3+4*sin(w+4.5),4*sin(w+4),.2*sin(w+4),0,0,0]];turno(c,f/n);c.mi=[.2,-.1];
  c.fz=[function(L){for(var i=0;i<3;i++){var t=md(f/n*2+i/3,1);humo(L,[[56-t*34,219-t*9-i*2,(3+6*t)*(t>.7?(1-t)*3.3:1)]],POL,{sb:1,b:0})}}]}};
var ANT2=AB2({cz:[8,-84],cu:-8,hr:.16,hy:.62,yw:.7,br:.03,P:[[34,62,-2.4,1.1,.1,.7],[34,128,2.9,.9,.2,.7],[196,34,-1.5,1.1,.1,.75],[196,176,.4,.9,.4,.8]],g:"aprieta"});
var GOL2=AB2({ba:[108,181],cz:[60,-90],cu:-2,hr:-.42,hy:.4,yw:.56,br:-.05,P:[[186,182,.1,.04,.3,1.2],[158,204,.05,.04,.3,1.2],[216,176,-2.9,.04,.1,1.2],[214,202,-3.0,.04,.2,1.1]],g:"grito"});
D2.tele={k:[[0,{}],[3,ANT2,"o"],[7,ANT2]],f:function(c,f){var t=tiembla(f,1.6),q=(f-4)%4;c.gt=f*.5;c.lu=.1+.08*f;c.fu=[0,0,0,0,.2,.4,.25,.45][f];if(f>2){c.cz=[c.cz[0]+t[0],c.cz[1]+t[1]*.7+(f%2?2:-2)];c.P=c.P.map(function(p,i){p=p.slice();p[0]+=t[(i+f)%2];p[1]+=t[(i+1+f)%2];p[3]+=(f+i)%2?.12:-.06;return p});c.ag=[1.05-(f%2)*.22,.95-(f%2)*.2];c.bo=f%2?.2:.06}
  if(f>3){c.cho=[[0,-1,.2+q*.2,30],[2,1,.3+q*.18,26],[3,-1,.12+q*.2,30,.5]];c.fx=[function(L,J){J.P.forEach(function(p,i){if(i%2===f%2)return;carga(L,p[0],p[1],24,q/4+i*.2,LUM,7,i+1)})}]}}};
D2.ata={k:[[0,{}],[2,ANT2,"o"],[3,AB2({cz:[24,-108],cu:-16,hr:.02,hy:.55,P:[[52,84,2.4,.7,.1,.8],[60,162,1.8,.6,.2,.8],[238,74,-.6,.8,.1,.8],[230,150,.2,.7,.3,.8]],g:"grito"}),"l"],[4,AB2({ba:[110,180],cz:[46,-104],cu:-12,hr:-.2,hy:.46,P:[[110,166,1.3,.3,.3,1],[104,196,.7,.3,.3,1],[231,122,.6,.5,.1,1],[236,180,1.6,.4,.2,1]],g:"grito"}),"l"],[5,GOL2,"i"],[6.3,suma(GOL2,{cz:[1,3]})],[7.6,AB2({cz:[50,-100],cu:-10,hr:-.28,P:[[150,150,.0,.5,.3,1.1],[126,186,.2,.5,.3,1.1],[234,140,-1.8,.6,.1,1],[230,190,-2.4,.6,.2,1]],g:"risa"}),"o"],[9.4,AB2({cz:[37,-114],cu:-18,hr:-.15,P:[[46,58,-1.9,1,.15,.7],[42,138,2.7,.8,.2,.7],[230,78,-1,1,.1,.75],[220,158,.5,.8,.45,.8]],g:"prisa"}),"io"],[11.7,{}]],
 f:function(c,f){c.gt=f/12*PI;c.lu=f>2&&f<8?.45:.1;if(f===5||f===6){var t=tiembla(f,1.6);c.cz=[c.cz[0]+t[0],c.cz[1]+t[1]]}c.cho=f>=5&&f<=8?[[1,-1,(f-4.4)/4,30],[2,1,(f-4.6)/4,24],[3,-1,(f-4.6)/4,28,.4]]:null;
  if(f>=3&&f<=5)c.fm=[function(L){[0,2].forEach(function(i){barrido(L,function(u){var B=suma(BB2,claves(u,D2.ata.k));return[mx(12,mn(246,B.P[i][0])),B.P[i][1]]},mx(1.9,f-1.7),f,13,LUM,{sb:0})})}];
  c.fx=[function(L){if(f===5){golpe(L,201,182,30,0,4)}if(f===6){golpe(L,201,182,30,1,4);chorro(L,194,166,-PI/2-.5,36,.4,2);chorro(L,208,166,-PI/2+.5,34,.4,4)}if(f===7){golpe(L,201,182,28,2,4);chorro(L,190,158,-PI/2-.5,40,.64,2);chorro(L,210,158,-PI/2+.5,38,.64,4)}}]}};
/* aventón: gira la torre y las prensas sueltan tortillas como discos */
D2.atb={k:[[0,{}],[2.2,AB2({cz:[14,-100],cu:-26,hr:.1,hy:.8,yw:.78,P:[[40,96,2.8,.05,.1,.7],[42,150,2.6,.05,.2,.7],[212,32,-2.0,.05,.1,.8],[96,198,2.4,.05,.3,.9]],g:"aprieta"}),"o"],[3.2,AB2({cz:[30,-116],cu:-20,hr:-.05,hy:.6,P:[[52,60,-2,.2,.1,.7],[44,144,2.7,.2,.2,.7],[222,34,-1.5,.1,.1,.8],[160,200,1.4,.1,.3,.9]],g:"grito"}),"l"],[4.1,AB2({ba:[110,180],cz:[50,-108],cu:-10,hr:-.24,hy:.36,yw:.54,P:[[48,66,-2.2,.6,.1,.7],[42,150,2.8,.5,.2,.7],[233,76,-.4,.9,.15,.8],[222,188,.5,.9,.3,.9]],g:"grito"}),"l"],[5,AB2({ba:[108,181],cz:[58,-98],cu:-4,hr:-.38,hy:.28,yw:.5,P:[[40,78,-2.5,.8,.1,.7],[38,144,2.9,.7,.2,.7],[234,122,.7,1.2,.2,.8],[222,170,-.2,1.2,.3,.9]],g:"grito"}),"o"],[6.3,AB2({ba:[108,181],cz:[59,-96],cu:-4,hr:-.4,hy:.28,yw:.5,P:[[40,82,-2.5,.8,.1,.7],[38,144,2.9,.7,.2,.7],[232,130,.8,1.2,.2,.8],[222,166,-.3,1.2,.3,.9]],g:"grito"})],[8.4,AB2({cz:[36,-112],cu:-18,hr:-.14,P:[[44,48,-2,.7,.15,.7],[40,134,2.75,.6,.2,.7],[228,66,-1.1,.7,.1,.75],[216,150,.5,.6,.45,.8]],g:"risa"}),"io"],[11.6,{}]],
 f:function(c,f){c.gt=f/12*PI*2;c.lu=.3;c.ma=[f>8?.8:0,f>8?.8:0,f<4||f>8?.9:0,f<5||f>8?.9:0];if(f>=3&&f<=5)c.fm=[function(L){barrido(L,function(u){var B=suma(BB2,claves(u,D2.atb.k));return[mn(244,B.P[2][0]),mx(14,B.P[2][1])]},mx(2.1,f-1.7),f,14,LUM,{sb:0});if(f>3)barrido(L,function(u){var B=suma(BB2,claves(u,D2.atb.k));return[B.P[3][0],mn(206,B.P[3][1])]},mx(2.1,f-1.6),f,12,LUM,{sb:0})}];
  c.fx=[function(L){if(f===4){volada(L,240,84,14,14,9,1);volada(L,200,34,20,2,9,3)}if(f===5){volada(L,246,150,8,20,9,2);volada(L,240,84,16,8,9,4);volada(L,226,28,22,2,8,3);volada(L,246,196,16,6,8,1)}if(f===6){volada(L,248,182,4,18,8,2);volada(L,248,108,10,10,8,4);volada(L,247,44,14,6,7,3)}if(f===7){volada(L,249,136,6,10,6.5,4);volada(L,250,70,6,8,6,3)}}]}};
var SIL2=AB2({cz:[36,-108],cu:-14,hr:-.06,hy:.42,P:[[42,42,-2.3,1.2,.1,.7],[36,150,2.6,1.2,.2,.7],[230,44,-.8,1.2,.1,.75],[224,164,.6,1.2,.4,.8]],g:"grito"});
D2.esp={k:[[0,{}],[1.8,AB2({cz:[34,-70],cu:-6,hr:-.24,P:[[52,104,-2.6,.1,.15,.7],[46,166,2.6,.1,.2,.7],[214,114,-.6,.1,.1,.75],[204,182,.5,.1,.45,.8]],g:"aprieta"}),"o"],[3.6,SIL2,"x"],[8.4,SIL2],[10,AB2({cz:[42,-102],P:[[44,60,-2.1,.7,.15,.7],[40,140,2.7,.6,.2,.7],[226,80,-1,.7,.1,.75],[214,158,.5,.6,.45,.8]],g:"prisa"}),"io"],[11.7,{}]],
 f:function(c,f){c.gt=[0,.1,.3,.8,1.4,1.4+PI/2.5*1,1.4+PI/2.5*2,1.4+PI/2.5*3,1.4+PI/2.5*4,6.9,7.4,7.8][f];if(f===11)c.gt=2.5*PI-.05;c.lu=f>2&&f<10?.55:.2;c.ma=[.8,.8,.8,.8];if(f===2){var t=tiembla(f,2);c.cz=[c.cz[0]+t[0],c.cz[1]]}c.fu=f>=3&&f<=9?.25:0;
  if(f>=3&&f<=9){c.pi=.5;c.cf=.9}if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.cz=[c.cz[0]+3*sin(u),c.cz[1]+7*cos(u)+4];c.cu+=4*sin(u-.6);c.cv=4*cos(u);c.hr+=.05*sin(u);c.ag=[1.1+.12*sin(u*2),1.05+.12*cos(u*2)];c.bo=.16*sin(u);c.P=c.P.map(function(p,i){p=p.slice();p[0]+=3*cos(u+i*1.6);p[1]+=4*sin(u+i*1.6);p[2]+=.14*sin(u+i);p[3]+=(i+f)%2?-.7:0;return p})}
  if(f>=3&&f<=9){var q=(f-4)/5;c.cho=[];for(var i=0;i<4;i++)[-1,1].forEach(function(s,j){c.cho.push([i,s,mx(.06,md(q+i*.27+j*.5,1)),36-i*2,.1+i*.16])});c.fz=[function(L,J){/* discos y masa que salen girando de la tolva */var b=J.Q.H;for(var i=0;i<8;i++){var t=md(q+i/8,1),a=i*2.4+t*1.4,R=20+t*86,x=b[0]-2+cos(a)*R*1.15,y=b[1]-30+sin(a)*R*.4+t*t*46;if(x<13||x>251||y<14)continue;if(i%2)volada(L,x,y,-sin(a)*14,cos(a)*7,7.6,t*5+i);else masaB(L,[[x,y,4.4,x+sin(a)*7,y-cos(a)*4,2]],MAS,{e:3})}}]}}};
D2.tired={f:function(c,f,n,w){var s=sin(w),d=sin(w-.9),e=sin(w-1.7);pon_(c,AB2({ba:[112,181],br:-.02,cz:[52+2*d,-58+2.4*s],cu:-24-2*s,hr:-.46-.03*d,hy:.44,hp:.12,P:[[44+2*e,176+2*d,1.9+.06*e,.6,.15,.7],[48,190+1.6*d,1.6+.06*e,.5,.2,.7],[232+1.5*e,178+2*d,1.3+.06*e,.7,.1,.75],[206,196+1.4*s,1.0+.05*e,.6,.45,.8]],g:"cansada"}));c.lu=-.45+.06*s;c.gt=0;c.ma=[.6,.5,.7,.5];c.ag=[2.9+.08*s,2.8+.1*e];c.pe=[0,0,0,.4,.6,.3,0,0,0,0][f];c.rs2=1;c.cho=[[2,-1,md(f/n+.1,1)*1.5,20]];c.bo=.07*s;c.ni=.8}};
D2.hit={k:[[-1,{}],[0,AB2({ba:[108,180],br:.05,cz:[4,-104],cu:-10,cv:7,hr:.26,hy:.7,P:[[44,66,-2.5,1.4,.15,.7],[40,160,2.4,1.2,.2,.7],[200,40,-1.4,1.4,.1,.75],[196,140,.1,1.2,.45,.8]],g:"dolor"})],[1,AB2({ba:[108,180],br:.03,cz:[6,-98],cu:-12,cv:-6,hr:.3,hy:.7,P:[[42,74,-2.6,1.3,.15,.7],[40,166,2.3,1.1,.2,.7],[204,50,-1.3,1.3,.1,.75],[198,148,.2,1.1,.45,.8]],g:"dolor"})],[2.4,AB2({cz:[48,-108],cu:-18,hr:-.28,g:"aprieta"}),"io"],[3.8,{}]],f:function(c,f){c.ag=[2.4,.2];if(f<2)c.fx=[function(L){golpe(L,186,86,24,f,5)}];c.gt=f*.3;c.ma=[1,1,1,1]}};
/* malabares: las cuatro prensas se avientan las tortillas y ella se ríe */
D2.burla={f:function(c,f,n,w){var t=[0,.6,1,1,1,1,1,1,1,1,.55,.1][f],b=f%2?1:-1,P=AB2({cz:[38,-108+b*3],cu:-15-b*2,cv:b*3,hr:-.12+(f%4<2?.08:-.08),hy:.42,P:[[50,84-(b>0?7:0),-1.7,.8,.35,1.0],[52,150-(b<0?7:0),-1.9,.8,.35,1.0],[224,92-(b<0?7:0),-1.4,.8,.35,1.0],[212,164-(b>0?7:0),-1.2,.8,.35,1.0]]}),k;for(k in P)c[k]=mezcla(Array.isArray(P[k])?P[k].map(function(v){return Array.isArray(v)?v.map(function(){return 0}):0}):0,P[k],t);
  c.g=f<1||f>10?"prisa":f<9?"risa":"guino";c.bo=b*.12;c.gt=f/n*PI;c.ma=[0,0,0,0];if(f===0||f===11)c.ma=[1,1,1,1];c.fx=[function(L,J){if(f<1||f>10)return;var S_=[J.P[0],J.P[2],J.P[3],J.P[1]];for(var i=0;i<4;i++){var u=(f-1)/10*2+i/4*4,a=md(fl(u),4),q=u-fl(u),A1=S_[a],B1=S_[(a+1)%4],x=mz(A1[0],B1[0],q),y=mz(A1[1],B1[1],q)-20-sin(q*PI)*(a%2?14:46);y=mx(16,y);volada(L,x,y,(B1[0]-A1[0])*.1,(A1[1]-B1[1]>0?-8:8)*(1-q*2)*-1,9.5,f*1.1+i)}}]}};
/* se transforma: la caja se comprime, truena y las charolas suben una por una */
D2.entra={f:function(c,f){var C0={ba:[113,180],cz:[8,-40],cu:0,hr:0,hy:.6,P:[[84,150,-2.4,0,0,.7],[88,168,2.6,0,0,.7],[146,150,-.8,0,0,.7],[142,170,.5,0,0,.8]],g:"aprieta"};function m(o){var r={},k;for(k in C0)r[k]=C0[k];for(k in o)r[k]=o[k];pon_(c,AB2(r))}c.lu=.2;c.gt=f*.5;c.ma=[0,0,0,0];
  if(f===0){c.F1=["hit",0];return}if(f===1){c.F1=["esp",2];c.te=2;return}if(f===2){c.F1=["esp",3];c.te=3;c.des=46;return}if(f===3){c.F1=["esp",2];c.te=2;c.des=78;return}
  if(f===4){m({cz:[8,-46],hr:.1,g:"susto"});c.des=78;c.cho=[[0,-1,.2,40],[0,1,.25,40],[2,-1,.2,40,.5],[2,1,.2,40,.5]]}
  if(f===5){m({cz:[18,-76],cu:-20,hr:.2,P:[[60,122,-2.4,.2,0,.7],[88,160,2.6,0,0,.7],[146,130,-.8,0,0,.7],[150,166,.5,0,0,.8]],g:"grito"});c.des=26;c.cho=[[0,-1,.45,44],[0,1,.5,44],[1,-1,.3,40,.3],[2,1,.4,40,.5]]}
  if(f===6){m({cz:[34,-108],cu:-26,cv:6,hr:.12,P:[[38,64,-2.2,1.2,.1,.7],[62,150,2.7,.3,.1,.7],[170,96,-1.2,.2,0,.7],[170,160,.5,.1,0,.8]],g:"grito"});c.cho=[[0,-1,.7,44],[0,1,.72,44],[1,-1,.5,40,.3],[2,1,.6,40,.5],[3,-1,.3,30,.5]]}
  if(f===7){m({cz:[30,-88],cu:-6,cv:-5,hr:-.3,P:[[44,54,-2,.4,.15,.7],[36,136,2.75,1.2,.2,.7],[222,62,-1,.9,.1,.75],[176,170,.5,.3,.2,.8]],g:"aprieta"});c.cho=[[1,-1,.76,40,.3],[2,1,.8,40,.5],[3,-1,.6,34,.5]]}
  if(f===8){m({cz:[44,-114],cu:-22,cv:4,hr:-.1,P:[[40,48,-2.1,1.1,.15,.7],[40,130,2.75,.5,.2,.7],[230,66,-1,1.3,.1,.75],[222,150,.5,1.2,.45,.8]],g:"grito"});c.cho=[[3,-1,.8,34,.5]]}
  if(f===9){m({cz:[46,-98],cu:-8,hr:-.34,hy:.44,P:[[46,58,-2,0,.15,.7],[42,136,2.75,0,.2,.7],[226,78,-1,0,.1,.75],[214,156,.5,0,.45,.8]],g:"prisa"});c.gp=[1,1,1,1];c.fz=[function(L){nube(L,122,224,92,.2,5)}]}
  if(f===10){m({cz:[42,-106],cu:-13,hr:-.24,hy:.47,P:[[46,56,-2,.1,.15,.7],[42,136,2.75,.1,.2,.7],[226,76,-1,.1,.1,.75],[214,156,.5,.1,.45,.8]],g:"prisa"});c.gp=[2,2,2,2];c.fz=[function(L){nube(L,122,224,98,.42,5)}]}
  if(f===11){m({cz:[40,-114],cu:-17,hr:-.17,hy:.5,P:BB2.P.map(function(p,i){return[p[0]+(i<2?8:-2),p[1]-3,p[2],[.9,.5,1,.4][i],p[4],p[5]]}),g:"risa"});c.ma=[.6,.5,.6,.4];c.fz=[function(L){nube(L,122,224,86,.76,5)}]}
  if(f===12){m({cz:[41,-111.6],cu:-15,hr:-.2,hy:.5,P:BB2.P,g:"prisa"});c.P=null;turno(c,0)}
  if(f===13){for(var k in c)if(k!=="lu")delete c[k];c.lu=0;c.gt=0;turno(c,0);c.mi=[-.6,.4];c.g="prisa"}}};
/* derrota: se le va la presión, las charolas se cierran de golpe y queda el montoncito con su última tortilla */
D2.ko={f:function(c,f){var S={ba:[113,181],cz:[16,-46],cu:-2,hr:-.1,hy:.5,hp:.06,P:[[46,192,1.9,.5,.15,.7],[62,200,1.6,.4,.2,.7],[232,196,1.2,.6,.1,.75],[204,202,1.0,.5,.45,.8]],g:"cansada"};function m(o){var r={},k;for(k in S)r[k]=S[k];for(k in o)r[k]=o[k];pon_(c,AB2(r))}c.lu=[.2,.1,-.1,-.2,-.35,-.45,-.5,-.55,-.6,-.6,-.6,-.6][f];c.ma=[.6,.5,.6,.5];c.gt=[0,.8,1.4,1.8,2,2.1,2.1,2.1,2.1,2.1,2.1,2.1][f];c.ag=[[2.4,.2],[.4,2],[2.6,.4],[1.6,2.6],[3,2.9],[2.9,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3]][f];
  if(f===0){m({ba:[108,180],br:.05,cz:[4,-104],cu:-10,cv:7,hr:.26,hy:.7,P:[[44,66,-2.5,1.4,.15,.7],[40,160,2.4,1.2,.2,.7],[200,40,-1.4,1.4,.1,.75],[196,140,.1,1.2,.45,.8]],g:"dolor"});c.fx=[function(L){golpe(L,186,86,26,0,5)}]}
  if(f===1){m({cz:[54,-104],cu:-30,cv:-7,hr:-.4,P:[[50,60,-1.6,1.2,.15,.7],[40,190,1.9,.6,.2,.7],[232,100,-.4,1.2,.1,.75],[218,160,.8,1,.45,.8]],g:"mareo"});c.cho=[[0,-1,.3,36],[2,1,.35,34]]}
  if(f===2){m({cz:[14,-112],cu:-8,cv:9,hr:.22,P:[[44,96,2.4,1,.15,.7],[52,196,1.7,.5,.2,.7],[226,60,-1.4,1.2,.1,.75],[222,190,1.1,.8,.45,.8]],g:"mareo"});c.gi=1.4;c.cho=[[0,-1,.6,38],[2,1,.65,36],[1,1,.3,30],[3,-1,.3,30,.5]]}
  if(f===3){m({cz:[34,-90],cu:-22,cv:-8,hr:-.2,P:[[46,170,2,.7,.15,.7],[60,200,1.6,.4,.2,.7],[234,140,.6,1,.1,.75],[208,200,1.0,.6,.45,.8]],g:"mareo"});c.gi=2.6;c.cho=[[1,1,.7,34],[3,-1,.7,34,.5],[0,1,.4,36]]}
  if(f===4){m({cz:[16,-32],hr:.12,g:"dolor"});c.hk=-.1;c.fz=[function(L){nube(L,126,224,94,.2,5)}];c.cho=[[0,-1,.3,46],[0,1,.3,46],[2,-1,.34,40,.5],[2,1,.34,40,.5]]}
  if(f===5){m({cz:[16,-54],cu:-4,hr:-.16,g:"cansada"});c.fz=[function(L){nube(L,126,224,94,.46,5)}];c.cho=[[0,-1,.62,46],[0,1,.62,46],[2,-1,.66,40,.5],[2,1,.66,40,.5]];c.rs2=.6}
  if(f===6){m({cz:[16,-42]});c.fz=[function(L){nube(L,128,224,84,.8,5)}];c.rs2=1}
  if(f===7){m({cz:[16,-50],g:"susto"});c.rs2=1;c.mi=[-.2,1];c.pi=.35}
  if(f===8){m({cz:[16,-44],hr:-.14,g:"susto"});c.rs2=1;c.mi=[.2,1.1];c.fx=[function(L,J){volada(L,J.Q.H[0]+34,46,8,-14,12,1)}]}
  if(f===9){m({cz:[16,-46],P:[[46,192,1.9,.5,.15,.7],[62,200,1.6,.4,.2,.7],[224,150,-1.5,.7,.5,1.05],[204,202,1.0,.5,.45,.8]],g:"amor"});c.ma=[.6,.5,0,.5];c.rs2=1;c.mi=[.6,-.1];c.ult=1}
  if(f===10||f===11){m({cz:[16,-45+(f-10)],P:[[46,192,1.9,.5,.15,.7],[62,200,1.6,.4,.2,.7],[224,154,-1.5,.7,.5,1.05],[204,202,1.0,.5,.45,.8]],g:"dormida"});c.ma=[.6,.5,0,.5];c.rs2=1;c.ult=2}
  if(c.ult)c.fx=[function(L,J){var p=J.P[2],x=p[0]+1,y=p[1]-13;tortilla(L,x,y,[.08,-.72,.68],14,.5,{t:3});[[-6,16],[1,24],[8,18]].forEach(function(h,i){hilo(L,x+h[0],y-6,h[1],f*1.2+i*2,1)});if(c.ult===1)brillo(L,x+14,y-10,8,LUM)}]}};
function pose2(st,f,n){var K=D2[st]||{},c=K.k?claves(f,K.k):{},J;c=mezcla({},c||{},1);if(K.f)K.f(c,f,n,f/n*TAU);J=suma(base2(),c);for(var k in c)if(!(k in J))J[k]=c[k];J.Q=arma2(J);return J}
function fis2(P,vu,st){var F={},x=P.map(function(J){return J.Q.H[0]}),y=P.map(function(J){return J.Q.H[1]});F.ma=amort(pendulo(x,y,{L:16,vu:vu,c:.22,lim:.9}),vu,.5,.4);var ro=P.map(function(J){return J.hr*20+J.Q.H[0]*.12});F.to=amort(ro,vu,.42,.42).map(function(v,i){return(ro[i]-v)*.03});var es=P.map(function(J){return J.Q.c[3][0]});F.es=amort(es,vu,.35,.36).map(function(v,i){return(v-es[i])*.03});return F}
var GO2=[[-20,11,4.8,0],[15,18,5.2,.4]];
function agujas(J,f,w){return[J.ag?J.ag[0]:.75+.12*sin(w*3),J.ag?J.ag[1]:.6+.14*sin(w*3+1.4)]}
function fase2(st,f,n){var E=series("b",st,n,pose2,fis2),J=E.P[f],F=E.F,ca=cara_(E.P,f,!!VU[st]),ag=agujas(J,f,f/n*TAU);ca.agi=ag[0];ca.agd=ag[1];if(J.F1){var N1=NFR[J.F1[0]],L1=fase1(J.F1[0],J.F1[1],N1),L2=lamina({}),q=tiembla(f,J.te||0);calca(L2,L1,q[0],q[1]);if(J.des)destello(L2,120,140,J.des*1.05,J.des,13,7,LUM);return L2}return dib2(J,{ca:ca,sw:{ma:F.ma[f],to:F.to[f],es:F.es[f]},go:goteo(f,n,GO2)},f,n,f/n*TAU)}
/* ═════════ 10 · FASE 3 · EL COMAL ═════════ reventó la carcasa: comal al rojo vivo por sol, esqueleto de fierro, cuerpo de masa que escurre; la cara es la puerta del horno colgando de cadenas */
var T3={F:FIQ,B:LAT,P:FIQ,L:FIQ,D:FIQ,C:LAT,cg:1.1};
function base3(){return{co:[124,101],cr:80,cn:[.26,-.1],ca_:.95,llz:0,
 dr:[142,100],pr:.14,py:.26,pp:.0,gk:[[-16,-68],[36,-58]],
 pc:[136,154],ci:[122,190],hb:[[90,136],[180,136]],
 b1:[[45,137],[38,78],-1.8,.55],b2:[[223,149],[212,167],1.9,.3],hk:[1.05,1.25],de:[.5,.3],
 mv:[0,0],th:0,dl:0,ho:1,chr:1,or_:0,ob:[132,132,106,26,-.14],nt:5,ch:1,su:1,pz:0,fu:0,g0:"venta3"}}
function lumC(L,D,c,r,f,w,cal,R){}
/* el comal: aro de fierro remachado y lámina al rojo vivo con manchas de calor que respiran */
function comal(L,J,w){var r=J.cr,N=[J.cn[0],J.cn[1],1],l=Math.hypot(N[0],N[1],1),c=J.co,cal=J.ca_,i,n=18;
 /* corona de lumbre: lenguas desiguales que se peinan hacia arriba */
 var qq=Math.hypot(N[0],N[1])/l||1e-6,mX=N[0]/l/qq,mY=N[1]/l/qq,mm=1/l;
 for(i=0;i<n;i++){var j=(i*7)%n,a=j/n*TAU+.12,du=cos(a),dv=sin(a),pj=du*mX+dv*mY,qj=-du*mY+dv*mX,x_=(qj*-mY+pj*mm*mX)*(r-5),y_=(qj*mX+pj*mm*mY)*(r-5),m=[c[0]+x_,c[1]+y_],ln_=Math.hypot(x_,y_)||1,ca=x_/ln_,sa=y_/ln_;if(sa>.72&&mm>.7||y_>r*.3&&mm<=.7)continue;var h=(15+5*sin(w*2+j*2.4)+(j%3)*3.4)*mx(0,cal*1.15-.3)*(1-mx(0,sa)*.45);if(h<4)continue;var al=mm>.7?at(sa-.62,ca)+.16*sin(w+j*1.7):-PI/2+.2*sin(w+j);h=mn(h,m[1]-9,m[0]-7,257-m[0]);if(h<4)continue;flama(L,m[0],m[1],h+5,7.4+(j%2)*1.6,al,w*2+j*1.3,{})}
 var d=disco(L,c[0],c[1],N,r,13,FIQ,{cara:function(u,v,d){return d>.93?4:d>.9?1:d>.8?(u+v<-.2?4:3):0},filo:0});
 for(i=0;i<16;i++){var a2=i/16*TAU+.1,p=d.P(cos(a2)*.922,sin(a2)*.922);remache(L,p,FIQ,d.g)}
 var q=disco(L,d.c[0],d.c[1],N,r*.875,.1,LUM,{li:0,filo:0,cara:function(u,v,dd){var a=at(v,u),uu=u-.18,vv=v-.02,e=sq(uu*uu+vv*vv),z=e+.055*sin(a*5+w)+.045*sin(a*8-w*2+1)+.03*sin(a*3-w);z/=cal*1.12;return cl((z<.34?5:z<.56?4:z<.78?3:z<.97?2:1),0,cal<.56?(cal<.47?2:3):5)}});
 /* rajaduras de fierro frío y brillo en arco */
 [[.2,.66,.92],[1.5,.72,.95],[2.7,.62,.9],[3.6,.7,.94],[4.7,.66,.93],[5.6,.74,.95]].forEach(function(e,i){var a=e[0],p=[],k;for(k=0;k<4;k++){var s=d.P(cos(a+[0,.05,-.03,.04][k])*mz(e[2],e[1],k/3)*.9,sin(a+[0,.05,-.03,.04][k])*mz(e[2],e[1],k/3)*.9);p.push(s[0],s[1])}L.ln(p,LUM,1,{g:i%2?1:2,en:q.g})});
 return d}
function cadena(L,a,b,R,f){var l=dist(a,b),d=N2(b[0]-a[0],b[1]-a[1]),n=mx(2,rd(l/6)),i;for(i=0;i<n;i++){var u=(i+.5)/n,x=mz(a[0],b[0],u),y=mz(a[1],b[1],u),h=l/n*.62;if((i+(f||0))%2)L.tubo([x-d[0]*h,y-d[1]*h,1.5,x+d[0]*h,y+d[1]*h,1.5],R,4,{});else{L.tubo([x-d[0]*h,y-d[1]*h,2.9,x+d[0]*h,y+d[1]*h,2.9],R,function(X,Y,A){return A.nx+A.ny<0?4:2},{});L.ln([x-d[0]*h*.4,y-d[1]*h*.4,x+d[0]*h*.4,y+d[1]*h*.4],R,0,{})}}}
/* mano de masa: palma y cuatro dedos que gotean. M=[x,y], a rumbo, k escala, de curva de dedos, sw balanceo, es lado del pulgar */
function manoM(L,M,a,k,de,sw,es,go){var C=[],i,c=cos(a),s=sin(a);function P(x,y){return[M[0]+(x*c-y*s*es)*k,M[1]+(x*s+y*c*es)*k]}var p0=P(-3,0),p1=P(9,0);C.push([p0[0],p0[1],8.5*k,p1[0],p1[1],9.5*k]);
 [[13,-8,-.62,19],[17,-2.9,-.2,23],[17,3.4,.2,22],[12,8.8,.66,17]].forEach(function(d,i){var b=P(d[0]-3,d[1]),q=d[2]+de*.7+sw[0]*(.6+i*.12),m=P(d[0]+cos(q)*d[3]*.55,d[1]+sin(q)*d[3]*.55),r=q+de*1.1+sw[1]*(.8+i*.1),t=P(d[0]+cos(q)*d[3]*.55+cos(r)*d[3]*.6,d[1]+sin(q)*d[3]*.55+sin(r)*d[3]*.6);C.push([b[0],b[1],4.4*k,m[0],m[1],3.5*k],[m[0],m[1],3.5*k,t[0],t[1],2.7*k]);var g=(go[i]||0)*k;if(g>1)C.push([t[0],t[1],2.6*k,t[0]+sw[0]*g*.4,t[1]+g,1.4*k],[t[0]+sw[0]*g*.4,t[1]+g,2.5*k,t[0]+sw[0]*g*.4,t[1]+g+.5,2.5*k])});
 var t0=P(1,-7),t1=P(7,-15-de*2),t2=P(14,-17+de*5);C.push([t0[0],t0[1],5*k,t1[0],t1[1],4*k],[t1[0],t1[1],4*k,t2[0],t2[1],3.2*k]);
 var g=masaB(L,C,MAS,{e:5*k+1,k:.9*k,so:[2,3,1]});
 /* pliegues de la palma */var a1=P(2,-3),a2=P(8,-1),a3=P(12,3);L.ln([a1[0],a1[1],a2[0],a2[1],a3[0],a3[1]],MAS,2,{sp:1,en:g});return g}
/* brazo: hueso de fierro, manga de masa colgada del hombro al codo y guante de masa en la muñeca; entre los dos se ve el pistón y cuelgan hebras */
function brazoM(L,S,E,M,r,sg,D,o){E=[cl(E[0],20,243),cl(E[1],20,208)];M=[cl(M[0],16,247),cl(M[1],18,214)];var d=N2(M[0]-E[0],M[1]-E[1]),l=dist(E,M),m1=m2(S,E,.5),E2=[E[0]+d[0]*l*o.ma,E[1]+d[1]*l*o.ma],M2=[M[0]-d[0]*l*o.gu,M[1]-d[1]*l*o.gu];
 telesc(L,E,M,r[2]*.62,r[2]*.46,2,{R:FIQ,b:0});
 /* hebra que une guante y manga */var hb=m2(E2,M2,.5);masaB(L,[[E2[0],E2[1]+r[1]*.5,2.6,hb[0]+(o.sw||0)*6,hb[1]+r[1]*.9+sg,1.7],[hb[0]+(o.sw||0)*6,hb[1]+r[1]*.9+sg,1.7,M2[0],M2[1]+r[3]*.5,2.6]],MAS,{e:4});
 masaB(L,[[S[0],S[1],r[0],m1[0],m1[1]+sg*.6,r[1]*1.06],[m1[0],m1[1]+sg*.6,r[1]*1.06,E[0],E[1]+sg*.3,r[1]],[E[0],E[1]+sg*.3,r[1],E2[0],E2[1],r[2]*.92]].concat(escurre(D.map(function(e){var p=m2(S,E,e[0]);return[p[0],p[1]+sg*.5+r[1]*.35,e[1]+r[1]*.6,e[2],1]}),o.sw||0)),MAS,{e:7,k:2.4,so:[2,4,1],nl:o.nl});
 /* burbujas y tostado que viajan con el brazo */var gm=L.n-1;[[m2(S,E,.42),2.6,1.8,0],[m2(S,E,.78),3.4,2.4,1]].forEach(function(b){L.ell(b[0][0],b[0][1]+sg*.4-1,b[1],b[2],MAS,2,{en:L.capa(b[0][0],b[0][1]+sg*.4-1)});if(b[3])L.ell(b[0][0]+.5,b[0][1]+sg*.4-1,b[1]*.5,b[2]*.5,TOR,1,{en:L.capa(b[0][0],b[0][1]+sg*.4-1)})});
 masaB(L,[[M2[0],M2[1],r[3]*.82,M[0]+d[0]*2,M[1]+d[1]*2,r[3]]].concat(escurre([[M2[0],M2[1]+r[3]*.4,o.dg||7,2.8,1]],o.sw||0)),MAS,{e:5,k:1.6,so:[1,3,1]})}
function arma3(J){var Q={};Q.V=cam({x:J.dr[0],y:J.dr[1],yaw:J.py,pit:J.pp,rol:-J.pr,D:330,k:J.pk||1});Q.F=marco(Q.V,3);
 Q.g1=[J.co[0]+J.gk[0][0],J.co[1]+J.gk[0][1]];Q.g2=[J.co[0]+J.gk[1][0],J.co[1]+J.gk[1][1]];var a=Q.V(-34,33,0),b=Q.V(33,33,0);Q.a=[a[0],a[1]];Q.b=[b[0],b[1]];return Q}
function arco3(w,h,k){/* puerta de arco: x,y */var p=[-w+3,-h-k,-w-k,-h+3,-w-k,h*.4];for(var i=0;i<=10;i++){var a=PI-i/10*PI;p.push(cos(a)*(w+k),h*.42+sin(a)*(h*.58+k))}p.push(w+k,h*.4,w+k,-h+3,w-3,-h-k);return p}
function puerta(L,Q,J,Z,f,t){var F=Q.F,R=FIQ,W=40,H=36,i,g;
 L.poly(F.P(arco3(W,H,0),-6),R,1,{so:[3,5,1]});g=L.poly(F.P(arco3(W,H,0),0),R,function(X,Y){var q=F.inv(X,Y);return-q[0]*.6+q[1]>-4?4:3},{});
 var gi=L.poly(F.P(arco3(W-5,H-5,0),0),R,function(X,Y){var q=F.inv(X,Y);return q[1]>12-q[0]*.12?2:1},{li:0});
 for(i=0;i<9;i++){var p=[[-37.4,-28],[-37.4,-10],[-37,9],[-30,24],[-13,33],[13,33],[30,24],[37,8],[37.4,-28]][i];remache(L,F(p[0],p[1],.4),R,g)}
 /* bisagras rotas */[[-W-1,-14],[-W-1,12]].forEach(function(p,i){var a=F(p[0],p[1],0),b=F(p[0]-7,p[1]+(i?3:-2),0);L.tubo([a[0]+2,a[1],3.4,b[0],b[1],3],LAT,luzT(0),{})});
 var c=Z.ca,ei=pOjo({x:-16,y:9,r:13.5},c.oi,c.ci,-1,c.gi),ed=pOjo({x:16,y:11,r:11.5,man:1,ag:c.agd},c.od,c.cd,1,c.gi);
 boca(L,F,{x:0,y:-9,w:29,h:16,ab:c.b[0],s:c.b[1]*.62,di:c.b[2],fu:c.b[3],n:7,t:t},T3);
 ojo(L,F,ei,T3);ojo(L,F,ed,T3);
 /* esmalte estrellado */if(!ei.f){var q=F.P([ei.x-8,ei.y-9,ei.x-5,ei.y-5,ei.x-6.5,ei.y-2,ei.x-4,ei.y+0],2.2);L.ln(q,ESM,1,{on:1})}
 ceja(L,F,ei,T3);ceja(L,F,ed,T3)}
function tortiO(J,i,w){var a=J.or_+i/J.nt*TAU,o=J.ob,x=cos(a)*o[2],y=sin(a)*o[3],c=cos(o[4]),s=sin(o[4]);return{x:cl(o[0]+x*c-y*s,17,246),y:cl(o[1]+x*s+y*c,18,214),z:sin(a),a:a,d:[-sin(a)*c*o[2]-cos(a)*s*o[3],-sin(a)*s*o[2]+cos(a)*c*o[3]]}}
function tortillaF(L,q,i,w,k,fr){var d=N2(q.d[0],q.d[1]),s=1,r=(9.5+q.z*2.4)*(k||1);if(r<3)return;if(!fr)for(var j=0;j<3;j++)flama(L,q.x-d[0]*s*r*.4+(j-1)*d[1]*r*.5,q.y-d[1]*s*r*.4-(j-1)*d[0]*r*.5,r*(1.5+.3*sin(w*3+q.a*2+j*2)),r*.42,at(-d[1]*s-.35,-d[0]*s),w*3+q.a*2+j*2,{li:j?-1:0});tortilla(L,q.x,q.y,[sin(q.a)*.4,-.62,.62],r,w+q.a,{t:2.6})}
function dib3(J,Z,f,n,w){var L=lamina(J),Q=J.Q,i,t=f/n,sw=Z.sw,go=Z.go;
 for(i=0;i<J.nt;i++){var q=tortiO(J,i,w);if(q.z<0&&!J.nt_)tortillaF(L,q,i,w,J.tk3,J.fr)}
 (J.fz||[]).forEach(function(q){q(L,J)});
 if(J.cr>6)comal(L,J,w);
 /* esqueleto: columna, yugo y costillas de fierro */
 var P=J.pc,c=J.co,H=J.hb;
 L.tubo([J.ci[0],mn(J.ci[1]+20,212),8,P[0]+2,mn(P[1]+16,208),7,c[0]+6,c[1]+10,6.5],FIQ,function(X,Y,A){var q=md(A.s,9);return q<1.4&&A.u<.94?0:luzN(A.nx,A.ny)>.3?4:luzN(A.nx,A.ny)>-.3?3:1},{});
 /* viga de hombros: de ahí cuelga la masa */
 telesc(L,[H[0][0]-10,H[0][1]-9],[H[1][0]+8,H[1][1]-10],5.5,5.5,1,{R:FIQ});
 /* cuerpo de masa: hombros, pecho hueco, panza recargada y charco */
 var y0=221,I=J.ci,yp=sw.pz,ch=J.chr==null?1:J.chr,C=[[H[0][0],H[0][1],12,P[0]-18,P[1]-10,14],[H[1][0],H[1][1],12,P[0]+18,P[1]-10,14],[P[0]-22,P[1]-4,14,P[0]-24,P[1]+14,13],[P[0]+22,P[1]-4,13,P[0]+20,P[1]+15,12],[P[0]-22,P[1]+17+yp*.6,14,I[0]-20,I[1]+yp,17],[P[0]+16,P[1]+20+yp*.6,14,I[0]+20,I[1]+yp,16],[I[0]-14,I[1]+2+yp,17,I[0]+16,I[1]+2+yp,17],[I[0]-34*ch,y0-9,8,I[0]+36*ch,y0-9,8],[I[0]-62*ch,y0-3,4.4,I[0]-20*ch,y0-7,8],[I[0]+24*ch,y0-7,8,I[0]+74*ch,y0-3,4]];
 C=C.concat(escurre([[H[0][0]-4,H[0][1]+7,go[0],4.2],[P[0]-34,P[1]+12,go[1]*1.2,4.6],[P[0]+31,P[1]+10,go[2]*1.2,4.8],[H[1][0]+4,H[1][1]+7,go[3],4]],sw.a));
 var gb=masaB(L,C,MAS,{e:9,k:3,so:[3,4,1]});
 /* tostado del comal en la panza y el hombro */
 [[P[0]-25,P[1]+13+yp*.6,5,7],[P[0]+25,P[1]-3+yp*.5,5,6],[I[0]+42,y0-7,9,3],[I[0]-40,y0-5,7,2.6]].forEach(function(e,i){L.ell(e[0],e[1],e[2],e[3],MAS,2,{en:gb});L.ell(e[0]-1,e[1],e[2]*.5,e[3]*.5,TOR,1,{en:gb})});
 /* pecho abierto: fogón, esternón y costillas de fierro */
 var hx=P[0]-1,ho=J.ho==null?1:J.ho,hy=mn(P[1]+3+yp*.4,221-19*ho);L.cur([hx-17,hy-13*ho,hx-2,hy-19*ho,hx+16,hy-13*ho,hx+19,hy+3,hx+9,hy+17*ho,hx-7,hy+18*ho,hx-19,hy+5],LUM,function(X,Y){var x=(X-hx)/19,y=(Y-hy)/19,k=.5-y*.5,f=.55+.2*sin(x*5+w*2)+.14*sin(x*9-w*3);return k<f*.45?5:k<f*.72?4:k<f?3:k<f*1.3?2:1},{li:0});
 for(i=0;i<4;i++){var dy=(-10+i*7.4)*ho,rr=18-ab(i-1.4)*2.4;[-1,1].forEach(function(s){L.tubo([hx+s*2,hy+dy+3,2,hx+s*rr*.62,hy+dy+4.6,1.9,hx+s*rr,hy+dy-1.6,1.5],FIQ,luzT(.1),{D:4})})}L.tubo([hx,hy-15*ho,2.6,hx,hy+13*ho,2.2],FIQ,luzT(.2),{});
 /* pliegues: la masa se junta al recargarse */
 [[-30,-6,-10,3,16,-3],[-24,8,2,14,30,6]].forEach(function(p){L.ln([I[0]+p[0],I[1]+p[1]+yp,I[0]+p[2],I[1]+p[3]+yp,I[0]+p[4],I[1]+p[5]+yp],MAS,1,{sp:1,en:gb});L.ln([I[0]+p[0]+3,I[1]+p[1]+1.6+yp,I[0]+p[2],I[1]+p[3]+1.4+yp,I[0]+p[4]-4,I[1]+p[5]+1.6+yp],MAS,4,{sp:1,en:gb})});
 /* lo que quedó del delantal */
 (function(){var s1=sw.a,X0=I[0]-32,Y0=I[1]-7+yp,P2=function(u,v){var l=33-5*ab(sin(u*7))-u*4,s=s1*v;var yy=Y0+7*sin(u*PI)+cos(s)*l*v,tp=211+v*6;return[X0+u*64+sin(s)*l*v+(u-.5)*(10*v+(yy>tp?(yy-tp)*.7:0)),mn(yy,tp)]};cuadros(L,P2,9,4,{pl:function(u,v){return sin(u*15+.8)<-.4?-1:0}});var p=[],k,o=[];for(k=0;k<=22;k++){var z=P2(k/22,1);p.push(z[0],z[1]-1)}for(k=22;k>=0;k--){z=P2(k/22,1);o.push(z[0]+sin(s1)*4,z[1]+4+(k%4<2?1.5:-.6))}L.poly(p.concat(o),ESM,function(X,Y){return md(X,7)<2?2:3},{});p=[];mono(L,X0-1,Y0+1,.95,-.1,Object.assign([s1-.3,s1-.62],{b:[-.1,-.2]}));for(k=0;k<=12;k++)p.push(X0-2+k/12*68,Y0+7*sin(k/12*PI)-1.5-(k===0||k===12?2:0));L.tubo(tr3(p,2.4),ROJ,function(X,Y,A){return A.ny<0?3:2},{D:3})})();
 /* brazo de atrás (izquierda) */
 var b=J.b1;if(!J.na){brazoM(L,H[0],[b[0][0]+sw.e1[0],b[0][1]+sw.e1[1]],b[1],[13,11,9.5,8],J.sg==null?6:J.sg,[[.35,go[0]*.8,3.8],[.8,go[1]*.9,3.2]],{sw:sw.a,ma:.26,gu:.24,dg:go[2]*.6,nl:[gb]});manoM(L,b[1],b[2],1.0*J.hk[0],J.de[0],sw.d1,1,[go[2]*.4,0,go[0]*.6,0])}
 (J.fz2||[]).forEach(function(q){q(L,J)});if(!J.nd){
 /* cadenas y puerta */
 if(!J.pl)cadena(L,Q.g1,Q.a,LAT);if(!J.pl)cadena(L,Q.g2,Q.b,LAT,1);if(!J.pl)[Q.g1,Q.g2].forEach(function(g){L.ell(g[0],g[1],4.2,4.2,LAT,function(X,Y,A){return A.d<.2?1:luzN(A.nx,A.ny)>0?4:2},{})});
 puerta(L,Q,J,Z,f,t)}
 (J.fm||[]).forEach(function(q){q(L,J)});
 /* brazo del frente, en escorzo */
 b=J.b2;if(!J.na){brazoM(L,H[1],[b[0][0]+sw.e2[0],b[0][1]+sw.e2[1]],b[1],[14,12.5,12,11],J.sg==null?6:J.sg,[[.3,go[3]*.9,3.8],[.66,go[0]*.8,4]],{sw:sw.a,ma:.3,gu:.26,dg:go[1]*.8,nl:[gb]});manoM(L,b[1],b[2],1.0*J.hk[1],J.de[1],sw.d2,-1,[0,go[1]*.3,0,go[2]*.4])}
 for(i=0;i<J.nt;i++){q=tortiO(J,i,w);if(q.z>=0&&!J.nt_)tortillaF(L,q,i,w,J.tk3,J.fr)}
 (J.fx||[]).forEach(function(q){q(L,J)});if(J.des)destello(L,130,136,J.des*1.1,J.des,13,7,LUM);neon(L,[[120,90,262,226]],NEC,2,{co:.42});return L}
var D3={};
/* ═════════ 10b · FASE 3 EN MOVIMIENTO ═════════ */
var BB3=base3();function AB3(o){return dif(BB3,o)}
D3.idle={f:function(c,f,n,w){var b=sin(w),d=sin(w-.9),e=sin(w-1.7);c.mv=[1.4*d+1.4*sin(.9),2.4*b];c.co=[-.8*b,1.2*sin(w+.5)-1.2*sin(.5)];c.ci=[-1*e-1*sin(1.7),1.2*d];c.ca_=.06*sin(w*2);c.ho=.05*b;c.th=.055*sin(w-1.1)+.055*sin(1.1);c.chr=.025*d;
  c.b1=[[1.5*d,1.5*b],[3*sin(w-.8)+3*sin(.8),-3.4*sin(w-.3)-3.4*sin(.3)],.12*sin(w-1.3)+.12*sin(1.3),0];c.b2=[[1.6*e,1.6*d],[-3*sin(w-.6)-3*sin(.6),4*b],.12*sin(w-1.2)+.12*sin(1.2),0];
  c.de=[[0,.05,.15,.35,.5,.45,.25,.05,-.1,-.1,-.05,0][f],[0,-.1,-.15,-.1,.1,.35,.6,.7,.55,.3,.1,0][f]];c.or_=-f/n*TAU/5;c.pe=[0,0,0,0,0,0,.5,1,.45,0,0,0][f];c.mi=[[0,0],[0,0],[.3,-.4],[.6,-.7],[.6,-.7],[.3,-.4],[0,0],[0,0],[-.3,.2],[-.6,.5],[-.5,.4],[-.2,.1]][f];c.ce=[0,0,.05,.08,.05,0,-.08,-.1,0,.1,.08,.03][f];c.bo=.1*sin(w*2-.5);c.fu=.12*sin(w*2)}};
/* se arrastra: jala con un brazo y luego con el otro, el charco patina y el comal va atrasado */
D3.run={f:function(c,f,n,w){var b=sin(w*2),d=sin(w*2-1),A1=[cos(w),mx(0,sin(w))],B1=[cos(w+PI),mx(0,sin(w+PI))];c.co=[-10+3*d,3+2.5*sin(w*2-1.4)];c.cn=[.1,.05];c.mv=[10+3.5*b,5+4*d];c.ci=[-6-3*b,2+2*b];c.chr=.06*b;c.th=-.22+.16*sin(w*2-1.8);c.ho=.05*d;c.ca_=.12;
  var P=AB3({b2:[[224+8*B1[0],138-14*B1[1]],[214+26*B1[0],182-40*B1[1]],1.3+.5*B1[1]*1.6,.3],b1:[[62+14*A1[0],150-20*A1[1]],[58+34*A1[0],188-44*A1[1]],1.5-.5*A1[1],.3]});c.b1=P.b1;c.b2=P.b2;c.de=[.1+.5*A1[1],.1+.5*B1[1]];c.or_=-f/n*TAU/5*2;c.g="risa2";c.bo=.12*b;c.mi=[.2,0]}};
var ANT3=AB3({co:[118,102],ca_:1.12,cn:[.1,-.14],mv:[-8,-2],ci:[118,192],th:-.12,b1:[[34,118],[34,64],-2.2,.5],b2:[[228,112],[226,64],-.9,.5],de:[-.2,-.2],ho:1.1,g:"grito"});
var GOL3=AB3({co:[134,103],cn:[.36,.02],ca_:1.05,mv:[14,8],ci:[130,192],th:.22,b1:[[80,172],[150,188],-.12,.5],b2:[[238,152],[212,182],2.75,.5],de:[-.1,-.15],hk:[1.25,1.2],g:"grito"});
D3.tele={k:[[0,{}],[3,ANT3,"o"],[7,ANT3]],f:function(c,f){c.or_=-f*.28;if(f>2){var t=tiembla(f,1.6),q=(f-4)%4;c.co=[c.co[0]+t[0]*.6,c.co[1]+t[1]*.5];c.mv=[c.mv[0]-t[0]*.5,c.mv[1]+t[1]*.6];c.b1=[c.b1[0],[c.b1[1][0]+t[1],c.b1[1][1]+t[0]],c.b1[2]+(f%2?.1:0),0];c.b2=[c.b2[0],[c.b2[1][0]-t[1],c.b2[1][1]-t[0]],c.b2[2]-(f%2?.1:0),0];c.ca_+=f%2?.14:0;c.de=[c.de[0]+(f%2?.2:0),c.de[1]+(f%2?0:.2)];c.fu=f%2?.35:.15;c.th+=f%2?.05:-.05;if(f>3)c.fx=[function(L,J){carga(L,J.b1[1][0],J.b1[1][1]-14,24,q/4,LUM,8,1);carga(L,J.b2[1][0]+4,J.b2[1][1]-14,24,q/4+.3,LUM,8,2)}]}}};
D3.ata={k:[[0,{}],[2,ANT3,"o"],[3,AB3({co:[122,102],ca_:1.05,mv:[-2,0],th:-.2,b1:[[34,136],[30,104],-2.6,.5],b2:[[236,128],[238,98],-.2,.5],hk:[1.1,1.3],de:[-.1,0],g:"grito"}),"l"],[4,AB3({co:[128,102],mv:[6,4],th:-.1,b1:[[50,164],[80,190],.35,.5],b2:[[240,142],[236,152],1.5,.4],hk:[1.2,1.25],de:[0,.1],g:"grito"}),"l"],[5,GOL3,"i"],[6.3,suma(GOL3,{mv:[1,2],hk:[.04,.04]})],[8,AB3({co:[130,101],mv:[8,2],th:.1,b1:[[60,160],[112,186],-.1,.5],b2:[[238,146],[230,176],2.3,.4],hk:[1.12,1.2],de:[.3,.4],g:"risa"}),"o"],[9.8,AB3({co:[123,100],mv:[-3,-2],th:-.05,b1:[[42,132],[40,96],-1.6,.5],b2:[[224,142],[214,166],1.9,.3],de:[.6,.4],g:"venta3"}),"io"],[11.7,{}]],
 f:function(c,f){c.or_=-f/12*TAU/5;if(f===5||f===6){var t=tiembla(f,1.6);c.co=[c.co[0]+t[0],c.co[1]+t[1]]}
  if(f>=3&&f<=5)c.fz2=[function(L){var P=function(k){return function(u){var B=suma(BB3,claves(u,D3.ata.k));return[cl(B[k][1][0],14,248),B[k][1][1]]}};barrido(L,P("b1"),mx(1.9,f-1.7),f,15,LUM,{sb:0});barrido(L,P("b2"),mx(1.9,f-1.7),f,14,LUM,{sb:0})}];
  c.fx=[function(L){if(f===5){golpe(L,182,184,32,0,5);salpica(L,182,184,.4,8)}if(f===6){golpe(L,182,184,32,1,5);salpica(L,182,186,.55,7)}if(f===7){golpe(L,182,184,28,2,5);salpica(L,182,186,.8,7);hebras(L,150,196,.4)}if(f===8)hebras(L,166,190,.9)}]}};
/* gotas de masa que brincan del golpe */
function salpica(L,x,y,t,n){for(var i=0;i<n;i++){var a=-PI/2+(i/(n-1)-.5)*2.7,v=66*(.45+hh(i,4,2)*.95),X=cl(x+cos(a)*v*t,10,252),Y=y+sin(a)*v*t+t*t*52,r=3.8*(1.15-t*.6);if(Y>219)continue;masaB(L,[[X,Y,r,X-cos(a)*7*(1-t),Y-sin(a)*7*(1-t)+t*3,r*.5]],MAS,{e:3})}}
/* hebras de masa que quedan entre las palmas */
function hebras(L,x,y,t){[-9,0,9].forEach(function(d,i){L.tubo([x-22*t,y+d,2.6*(1.2-t),x+4,y+d+6+t*10,1.4*(1.3-t)+.4,x+34*t,y+d-2,2.6*(1.2-t)],MAS,luzT(0),{D:4})})}
D3.atb={k:[[0,{}],[2.2,AB3({co:[116,102],cn:[.02,-.12],mv:[-10,2],th:-.18,b1:[[44,140],[46,104],-1.9,.5],b2:[[204,104],[150,58],-2.7,.5],hk:[1,1.1],de:[.5,.6],g:"aprieta"}),"o"],[3.1,AB3({co:[120,102],mv:[-2,0],th:-.24,b2:[[226,92],[204,44],-1.5,.4],hk:[1,1.15],de:[.4,.1],g:"grito"}),"l"],[4,AB3({co:[130,102],cn:[.34,-.04],mv:[8,3],th:.0,b1:[[36,132],[28,102],-2.3,.5],b2:[[224,122],[238,84],-.5,.3],hk:[1,1.3],de:[.1,-.2],g:"grito"}),"l"],[5,AB3({co:[134,103],cn:[.4,0],mv:[13,6],th:.24,b1:[[34,140],[26,118],-2.5,.5],b2:[[216,146],[229,156],.55,.3],hk:[1,1.4],de:[-.1,-.3],g:"grito"}),"i"],[6.3,AB3({co:[134,103],cn:[.4,0],mv:[14,7],th:.26,b1:[[34,142],[26,120],-2.5,.5],b2:[[216,152],[228,166],.8,.3],hk:[1,1.4],de:[-.1,-.1],g:"grito"})],[8.4,AB3({co:[126,101],mv:[4,0],th:.05,b1:[[42,130],[36,88],-1.8,.5],b2:[[224,140],[216,164],1.6,.3],hk:[1.05,1.3],de:[.4,.6],g:"risa"}),"o"],[11.6,{}]],
 f:function(c,f){c.or_=[0,.1,.2,-.4,-1.1,-1.8,-2.3,-2.7,-3.1,-3.4,-3.6,-TAU*.6][f];c.ca_=(c.ca_||0)+(f>2&&f<8?.12:0);
  if(f>=3&&f<=5)c.fm=[function(L){barrido(L,function(u){var B=suma(BB3,claves(u,D3.atb.k));return[cl(B.b2[1][0]+4,14,242),mx(16,B.b2[1][1])]},mx(2,f-1.7),f,16,LUM,{sb:0})}];
  c.fx=[function(L){if(f===4){volada(L,240,60,20,8,9,1,1)}if(f===5){volada(L,246,110,14,14,9.5,2,1);volada(L,236,44,22,4,9,3,1);salpica(L,238,168,.35,5)}if(f===6){volada(L,248,140,8,14,9,3,1);volada(L,247,84,16,8,9,1,1);volada(L,228,28,20,0,8,4,1);salpica(L,238,172,.6,5)}if(f===7){volada(L,249,118,6,10,7,1,1);volada(L,246,54,10,6,7,4,1)}}]}};
/* el sol: el comal ruge, se abre el pecho y las tortillas giran prendidas */
var SOL3=AB3({co:[124,102],ca_:1.3,cn:[.12,-.06],mv:[-2,-3],ho:1.16,th:.0,b1:[[30,112],[30,56],-1.9,.4],b2:[[234,112],[230,58],-1.25,.4],hk:[1.12,1.12],de:[-.25,-.25],ob:[132,130,108,40,-.1],g:"grito"});
D3.esp={k:[[0,{}],[1.8,AB3({co:[124,106],ca_:.62,mv:[0,12],ci:[122,196],chr:1.08,ho:.84,th:.08,b1:[[52,160],[86,170],.1,.6],b2:[[216,164],[182,176],2.9,.6],hk:[1,1],de:[.8,.8],ob:[132,150,70,18,-.1],g:"aprieta"}),"o"],[3.6,SOL3,"x"],[8.4,SOL3],[10,AB3({co:[124,102],ca_:1.05,mv:[1,3],b1:[[42,124],[38,86],-1.7,.5],b2:[[224,140],[216,160],1.6,.3],de:[.3,.3],g:"venta3"}),"io"],[11.7,{}]],
 f:function(c,f){c.or_=-[0,.1,.2,.7,1.4,1.4+TAU/25*2,1.4+TAU/25*4,1.4+TAU/25*6,1.4+TAU/25*8,3.9,4.5,TAU*.8-.02][f];if(f===2){var t=tiembla(f,2);c.mv=[c.mv[0]+t[0],c.mv[1]]}c.fu=f>2&&f<10?.35:0;
  if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.mv=[c.mv[0]+2*sin(u),c.mv[1]+3*cos(u)];c.co=[c.co[0]+1.2*cos(u),c.co[1]+1.5*sin(u)];c.ca_+=.1*sin(u*2);c.ho+=.06*sin(u*2);c.th+=.08*sin(u);c.b1=[c.b1[0],[c.b1[1][0]+2.5*sin(u),c.b1[1][1]+4*cos(u)],c.b1[2]+.14*sin(u-.6),0];c.b2=[c.b2[0],[c.b2[1][0]-2.5*sin(u),c.b2[1][1]-4*cos(u)],c.b2[2]-.14*sin(u-.6),0];c.de=[c.de[0]+.2*sin(u-1),c.de[1]-.2*sin(u-1)];c.bo=.14*sin(u*2)}
  if(f>=3&&f<=9){var q=(f-4)/5;c.fz=[function(L,J){for(var i=0;i<9;i++){var t=md(q+i/9,1),a=-PI*.98+i*PI*.96/8+.1*sin(i*3),R=J.cr+4+t*44,x=J.co[0]+cos(a)*R,y=J.co[1]+sin(a)*R;if(x<14||x>250||y<15||t<.05)continue;flama(L,x,y,(16-t*10),6.5*(1-t*.6),a,i+q*9,{})}}]}}};
D3.tired={f:function(c,f,n,w){var s=sin(w),d=sin(w-.9),e=sin(w-1.7);pon_(c,AB3({co:[122,118+1.2*s],cn:[.3,-.3],ca_:.5+.03*sin(w*2),mv:[2+1.5*d,20+2.4*s],ci:[122,200+1.2*d],chr:1.08+.02*s,ho:.84+.04*s,b1:[[58+1*d,172+1.5*s],[52+1.5*e,196+1*d],1.75+.05*e,.4],b2:[[220+1.5*d,166+2*s],[224+2*e,190+1.4*d],1.6+.06*e,.3],de:[.15+.08*e,.1+.08*e],ob:[132,204,96,11,0],g:"cansada"}));c.th=.3+.08*e;c.hk=[0,-.1];c.or_=-f/n*TAU/5;c.fr=1;c.pe=[0,0,0,.4,.6,.3,0,0,0,0][f];c.bo=.08*s;c.ag=2.8+.1*e}};
D3.hit={k:[[-1,{}],[0,AB3({co:[114,99],cn:[-.05,-.2],ca_:.8,mv:[-18,-4],ci:[118,190],b1:[[36,104],[40,58],-1.1,.3],b2:[[204,112],[216,84],-.4,.3],de:[-.3,-.3],g:"dolor"})],[1,AB3({co:[113,100],cn:[-.08,-.2],ca_:.8,mv:[-20,-1],ci:[118,190],b1:[[36,110],[38,66],-1.1,.3],b2:[[200,122],[214,96],-.2,.3],de:[-.2,-.2],g:"dolor"})],[2.4,AB3({co:[127,102],mv:[5,3],g:"aprieta"}),"io"],[3.8,{}]],f:function(c,f){c.th=[-.5,-.34,.26,.08][f];c.or_=-f*.2;c.ag=2.2;if(f<2)c.fx=[function(L){golpe(L,178,104,26,f,5);salpica(L,184,116,.3+f*.25,5)}]}};
/* pregón: se hace bocina con una mano y con la otra te la ofrece */
D3.burla={f:function(c,f,n,w){var t=[0,.55,1,1,1,1,1,1,1,1,.5,.1][f],b=f%2?1:-1,P=AB3({mv:[2,-1+b*2.4],b1:[[52,142],[90,130],-.5,.4],b2:[[226,140],[218,166+b*3],.0,.3],hk:[.95,1.25],de:[-.15,-.35],th:-.06+b*.05}),k;for(k in P)c[k]=mezcla(cero(P[k]),P[k],t);c.g=f<2?"venta3":f<6?"grito2":f<9?"guino":"venta3";c.bo=f>1&&f<6?b*.2:f<9?b*.06:0;c.or_=-f/n*TAU/5;c.mi=[.2,-.1];
  c.fx=[function(L,J){if(f>1&&f<10){var p=J.b2[1],x=p[0]+15,y=p[1]-10;tortilla(L,x,y,[.1,-.7,.7],14,.5,{t:3});[[-6,18],[2,24],[9,16]].forEach(function(h,i){hilo(L,x+h[0],y-6,h[1],w*2+i*2,1)});if(f>5&&f<9)brillo(L,x+13,y-9,7,LUM)}}]}};
function cero(v){return Array.isArray(v)?v.map(cero):0}
D3.entra={f:function(c,f){function m(o){pon_(c,AB3(o))}c.or_=-f*.2;
  if(f===0){c.F2=["hit",0];return}if(f===1){c.F2=["tele",5];c.te=2;return}if(f===2){c.F2=["esp",2];c.te=3;c.des=44;return}if(f===3){c.F2=["ko",5];c.te=2;c.des=84;return}
  if(f===4){m({co:[126,186],cr:46,ca_:1.2,cn:[.1,-1.2],mv:[-8,56],ci:[124,212],chr:.7,g:"susto"});c.na=1;c.nd=1;c.nt_=1;c.des=70;return}
  if(f===5){m({co:[126,150],cr:66,ca_:1.25,cn:[.2,-.5],mv:[-6,50],ci:[124,206],chr:.9,g:"susto"});c.na=1;c.nd=1;c.nt_=1;c.des=26;c.fx=[function(L){salpica(L,130,170,.45,9)}];return}
  if(f===6){m({co:[126,96],cr:80,ca_:1.35,cn:[.3,.05],mv:[-4,28],ci:[122,200],chr:1.12,ho:.7});c.na=1;c.nd=1;c.nt_=1;c.fx=[function(L){salpica(L,130,160,.85,9)}];return}
  if(f===7){m({co:[124,106],ca_:1.15,mv:[-2,-6],ci:[122,188],chr:.92,ho:1.12,b1:[[36,110],[40,52],-1.3,.2],b2:[[232,112],[224,60],-1.5,.2],hk:[1.15,1.2],de:[-.4,-.4]});c.nd=1;c.nt_=1}
  if(f===8){m({co:[124,100],ca_:1.1,mv:[0,2],b1:[[40,128],[30,84],-2,.4],b2:[[230,128],[232,96],-.6,.3],hk:[1.12,1.25],de:[-.2,-.2],g:"susto"});c.dl=-47;c.th=.14;c.tk3=.5}
  if(f===9){m({co:[124,104],mv:[1,6],ci:[122,192],b1:[[42,140],[34,104],-2.1,.4],b2:[[226,142],[224,130],.2,.3],g:"dolor"});c.dl=7;c.th=-.12;c.tk3=.8;c.fx=[function(L,J){golpe(L,J.dr[0]+30,J.dr[1]-34,15,0,3)}]}
  if(f===10){m({co:[124,100],mv:[0,-2],b1:[[42,122],[38,74],-1.9,.4],b2:[[226,138],[218,150],1.1,.3],de:[-.2,-.2],g:"susto"});c.dl=-5;c.th=.12}
  if(f===11){m({b1:[[43,126],[37,76],-1.95,.5],b2:[[224,140],[214,160],1.6,.3],de:[0,-.1],g:"grito"});c.dl=2;c.th=-.05;c.ca_=.15}
  if(f===12){m({b2:[[222,140],[212,162],1.8,.3],de:[.3,.1],g:"risa2"});c.th=.03;c.ca_=.06}
  if(f>=8)c.or_=(f-13)*.12;if(f===13){c.or_=0}}};
/* derrota: el comal cae de plano, ella se desparrama encima… y de la masa sale la mano con la última, perfecta */
D3.ko={f:function(c,f){var S={co:[132,188],cr:92,cn:[.06,-2.9],ca_:.5,mv:[-6,52],ci:[128,206],chr:.75,ho:.6,b1:[[74,196],[50,204],2.8,.3],b2:[[196,180],[216,150],-1.3,.3],hk:[.9,1.05],de:[.2,.9],g:"dormida"};function m(o){var r={},k;for(k in S)r[k]=S[k];for(k in o)r[k]=o[k];pon_(c,AB3(r))}c.or_=-f*.3;c.nt_=f>3?1:0;c.ag=2.9;c.tk3=[1,.95,.85,.6][f]||0;
  if(f===0){pon_(c,AB3({co:[114,99],cn:[-.05,-.2],ca_:.8,mv:[-18,-4],ci:[118,190],b1:[[36,104],[40,58],-1.1,.3],b2:[[204,112],[216,84],-.4,.3],de:[-.3,-.3],g:"dolor"}));c.th=-.5;c.fx=[function(L){golpe(L,178,104,28,0,5);salpica(L,184,116,.3,6)}]}
  if(f===1){pon_(c,AB3({co:[128,104],cn:[.4,.1],ca_:.7,mv:[10,8],ci:[124,196],b1:[[48,140],[40,110],-2,.3],b2:[[232,150],[226,176],1.4,.3],g:"mareo"}));c.th=.4}
  if(f===2){pon_(c,AB3({co:[118,110],cn:[.0,-.4],ca_:.6,mv:[-8,22],ci:[122,202],chr:1.12,ho:.8,b1:[[50,164],[40,176],2,.3],b2:[[216,166],[222,186],1.5,.3],g:"mareo"}));c.gi=1.5;c.th=-.24}
  if(f===3){pon_(c,AB3({co:[128,150],cr:86,cn:[.1,-1.1],ca_:.6,mv:[-4,40],ci:[126,208],chr:1.1,ho:.7,b1:[[56,186],[46,200],2.4,.3],b2:[[212,184],[222,200],1.4,.3],hk:[.95,1.05],g:"susto"}));c.th=.05;c.dl=-6}
  if(f===4){m({co:[132,190],chr:.86,b2:[[200,196],[214,204],.6,.3],de:[.1,-.2],g:"dolor"});c.pl=[132,166,.2];c.fz=[function(L){nube(L,132,224,96,.14,5)}];c.fx=[function(L){salpica(L,132,196,.4,9)}]}
  if(f===5){m({co:[132,185],b2:[[200,190],[212,202],.5,.3],de:[.1,-.1],g:"cansada"});c.pl=[132,154,-.12];c.fz=[function(L){nube(L,132,224,96,.5,5)}];c.fx=[function(L){salpica(L,132,196,.75,9)}]}
  if(f===6){m({b2:[[200,192],[212,203],.5,.3],de:[.1,0],g:"cansada"});c.pl=[132,160,-.04];c.pe=.5}
  if(f===7){m({b2:[[202,184],[218,170],-1.0,.3],de:[.1,.3],g:"susto"});c.pl=[132,157,.02];c.mi=[.6,-.2]}
  if(f>=8){var q=[0,1,.6,0][f-8];m({ca_:[.46,.44,.42,.4][f-8],b2:[[204,178],[218,152-q*2],-1.2,.3],hk:[.9,1.05],de:[.2,-.15],g:f===8?"venta3":f===9?"amor":"dormida"});c.pl=[132,158.5+(f>9?1.5:0),.05];c.mi=[.7,.2];c.ult=1}
  if(c.ult)c.fx=[function(L,J){var p=J.b2[1],x=p[0]+7,y=p[1]-27;tortilla(L,x,y,[.08,-.72,.68],14,.5,{t:3});[[-6,16],[1,24],[8,18]].forEach(function(h,i){hilo(L,x+h[0],y-6,h[1],f*1.2+i*2,1)});if(f<11)brillo(L,x+14,y-10,8,LUM)}]}};
function pose3(st,f,n){var K=D3[st]||{},c=K.k?claves(f,K.k):{},J;c=mezcla({},c||{},1);if(K.f)K.f(c,f,n,f/n*TAU);J=suma(base3(),c);for(var k in c)if(!(k in J))J[k]=c[k];if(J.mv){var v=J.mv;J.pc=[J.pc[0]+v[0],J.pc[1]+v[1]];J.hb=[[J.hb[0][0]+v[0],J.hb[0][1]+v[1]],[J.hb[1][0]+v[0],J.hb[1][1]+v[1]]]}return J}
function fis3(P,vu,st){var F={},s=function(fn){return P.map(fn)};function re(fn,k,c,g){var o=s(fn);return amort(o,vu,k,c).map(function(v,i){return(v-o[i])*g})}
 F.e1x=re(function(J){return(J.b1[1][0]+J.hb[0][0])/2},.34,.42,.6);F.e1y=re(function(J){return(J.b1[1][1]+J.hb[0][1])/2},.34,.42,.6);F.e2x=re(function(J){return(J.b2[1][0]+J.hb[1][0])/2},.34,.42,.6);F.e2y=re(function(J){return(J.b2[1][1]+J.hb[1][1])/2},.34,.42,.6);
 F.th=pendulo(s(function(J){return J.co[0]+J.mv[0]*.4}),s(function(J){return J.co[1]}),{L:40,vu:vu,c:.34,g:.36,lim:.26});F.a=pendulo(s(function(J){return J.pc[0]}),s(function(J){return J.pc[1]}),{L:18,vu:vu,c:.24,lim:1});F.pz=re(function(J){return J.pc[1]},.4,.36,.8);
 function de(b){var x=s(function(J){return J[b][1][0]*cos(J[b][2]+1.57)+J[b][1][1]*sin(J[b][2]+1.57)}),u=amort(x,vu,.42,.4),v=amort(u,vu,.42,.4);return[x.map(function(q,i){return cl((u[i]-q)*.045,-.8,.8)}),x.map(function(q,i){return cl((v[i]-q)*.05,-1,1)})]}F.d1=de("b1");F.d2=de("b2");return F}
var GO3=[[0,13,1,0],[0,10,1,.4],[0,15,1,.7],[0,9,1,.2]];
/* la puerta cuelga de sus ganchos: péndulo del comal más lo que pida la pose */
function cuelga3(J,th){var K=J.cr/80,mx_=J.co[0]+10*K,my=J.co[1]-63*K,a=.13+J.th+th,l=62.5*K+J.dl,q={},k;for(k in J)q[k]=J[k];if(J.pl){q.dr=[J.pl[0],J.pl[1]];q.pr=J.pl[2]}else{q.dr=[mx_+sin(a)*l,my+cos(a)*l];q.pr=.14+(J.th+th)*1.15}q.gk=[[-16*K,-68*K],[36*K,-58*K]];q.Q=arma3(q);return q}
function fase3(st,f,n){var E=series("c",st,n,pose3,fis3),J=cuelga3(E.P[f],E.F.th[f]),F=E.F,ca=cara_(E.P,f,!!VU[st]);ca.agd=J.ag==null?.7+.14*sin(f/n*TAU*2):J.ag;if(J.F2){var L1=fase2(J.F2[0],J.F2[1],NFR[J.F2[0]]),L2=lamina({}),q=tiembla(f,J.te||0);calca(L2,L1,q[0],mn(0,q[1]));if(J.des)destello(L2,124,130,J.des*1.1,J.des,13,7,LUM);return L2}return dib3(J,{ca:ca,sw:{a:F.a[f],x:0,pz:cl(F.pz[f],-5,6),e1:[F.e1x[f],F.e1y[f]],e2:[F.e2x[f],F.e2y[f]],d1:[F.d1[0][f],F.d1[1][f]],d2:[-F.d2[0][f],-F.d2[1][f]]},go:goteo(f,n,GO3).map(function(g){return g[1]})},f,n,f/n*TAU)}
/* ═════════ REGISTRO ═════════ */
function fin(L){return solos(L.junta([ESM],1)).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function FA(fn,cara){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFR,cps:CPS,vuelta:VUE,u:24,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.tortilladora={fases:[FA(fase1,[135,131]),FA(fase2,[164,47]),FA(fase3,[144,91])]};
})();
