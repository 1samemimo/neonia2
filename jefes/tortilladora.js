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
function neon(L,zs,R,se,o){o=o||{};var w=L.w,h=L.h,ai=o.ai||12,hit=[],x,y,i,j;for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i]||L.k[i]&1||L.r[i+1])continue;var z=0;for(j=0;j<zs.length;j++){var q=zs[j];if(x>=q[0]&&x<=q[2]&&y>=q[1]&&y<=q[3]){z=1;break}}if(!z)continue;for(j=2;j<=ai&&x+j<w;j++)if(L.r[i+j]){z=0;break}if(!z||vn(x/40,y/9,se)<(o.co||.4))continue;hit.push(i)}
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
function masaB(L,C,R,o){o=o||{};var k=o.k||3,e=o.e||7,a=1e9,b=1e9,c=-1e9,d=-1e9,B=o.b||0;C.forEach(function(q){a=mn(a,q[0]-q[2],q[3]-q[5]);b=mn(b,q[1]-q[2],q[4]-q[5]);c=mx(c,q[0]+q[2],q[3]+q[5]);d=mx(d,q[1]+q[2],q[4]+q[5])});
 var te=function(X,Y){var S=0,gx=0,gy=0;for(var i=0;i<C.length;i++){var q=C[i],dx=q[3]-q[0],dy=q[4]-q[1],l2=dx*dx+dy*dy,t=l2?cl(((X-q[0])*dx+(Y-q[1])*dy)/l2,0,1):0,ex=X-q[0]-dx*t,ey=Y-q[1]-dy*t,l=sq(ex*ex+ey*ey)||1e-4,r=q[2]+(q[5]-q[2])*t;if(l-r>k*5)continue;var w=Math.exp(-(l-r)/k);S+=w;gx+=w*ex/l;gy+=w*ey/l}if(!S)return false;var D=-k*Math.log(S);if(D>0)return false;var g=sq(gx*gx+gy*gy)||1;A.d=-D;A.nx=gx/S;A.ny=gy/S;return true};
 return L.f(te,[a-3,b-3,c+3,d+3],R,o.fo||function(X,Y,A){var h=1-cl(A.d/e,0,1),v=(-.55*A.nx-.78*A.ny)*h;return(v>.3?4:v>-.24?3:v>-.62?2:1)+B},o)}
/* bocanadas de vapor o humo: P=[[x,y,r],…] sin contorno negro */
function humo(L,P,R,o){o=o||{};P=P.filter(function(p){return p[2]>1.3});if(!P.length)return;R=R||VAP;var q={k:1.4,e:o.e||5,b:o.b==null?-1:o.b,fx:1,li:-1,sb:o.sb},k;for(k in o)q[k]=o[k];return masaB(L,P.map(function(p){return[p[0],p[1],p[2],p[0]+.01,p[1],p[2]]}),R,q)}
/* chorro de vapor desde una válvula: a rumbo, l largo, t 0..1 (sale a presión, se ensancha y se rompe) */
function chorro(L,x,y,a,l,t,se,o){o=o||{};if(t<=0||t>=1)return;var P=[],i,n=7,c=cos(a),s=sin(a),k=o.g||1,l0=l*Math.pow(mx(0,t*1.6-.6),1.2),l1=l*(1-Math.pow(1-t,3));for(i=0;i<n;i++){var u=i/(n-1),d=mz(l0,l1,u),w=(hh(i,se,3)-.5)*l*.24*u,r=(1.4+u*l*.17)*(t<.55?1:1.9-t*1.7)*(.8+hh(i,se,5)*.45)*k;P.push([x+c*d-s*w,y+s*d+c*w-(o.sube||6)*t*u*u,r])}humo(L,P,o.R||VAP,o)}
/* hilo de vapor que sube serpenteando */
function hilo(L,x,y,h,w,k,o){var p=[],i;for(i=0;i<=5;i++){var u=i/5;p.push(x+sin(u*4.4-w)*2.6*u*(k||1),y-h*u,mx(.3,1.7*sin(PI*cl(u*.9+.12,0,1))*(k||1)))}L.tubo(p,VAP,function(X,Y,A){return A.w<.1?3:2},{fx:1,li:-1,D:4,sb:o&&o.sb})}
/* lengua de lumbre con tres planos; a rumbo (−PI/2 sube), w fase */
function flama(L,x,y,h,g,a,w,o){o=o||{};var q=[[1,2],[.7,3],[.42,4]],R=o.R||LUM;q.forEach(function(e,i){if(o.n&&i>=o.n)return;var hh_=h*e[0],r=g*e[0]*(i?.92:1),p=[],j,c=cos(a+PI/2),s=sin(a+PI/2),so=sin(w)*g*.45,s2=sin(w-1.3)*g*.8;function P(X,Y){p.push(x+X*c-Y*s,y+X*s+Y*c)}
  P(-r*.7,0);P(-r,-hh_*.26);P(-r*.62+so*.5,-hh_*.56);P(s2,-hh_);P(r*.5+so*.6,-hh_*.6);P(r*.92,-hh_*.3);P(r*.7,0);L.cur(p,R,e[1]+(o.b||0),{D:3,fx:o.fx,li:i||o.li===-1?-1:0,so:i?null:o.so,sb:o.sb,no:o.no})})}
/* brazo de fierro: viga hidráulica, codo de latón y antebrazo telescópico. o={r grueso, R, n tramos, so} */
function brazo(L,S,K,W,o){o=o||{};var r=o.r||8,R=o.R||FIE,b=o.b||0,d=N2(K[0]-S[0],K[1]-S[1]),l=dist(S,K);
 /* pistón que acompaña a la viga */
 var pn=o.pn==null?1:o.pn,P0=[S[0]+d[0]*l*.12-d[1]*r*1.15*pn,S[1]+d[1]*l*.12+d[0]*r*1.15*pn],P1=[K[0]-d[0]*4-d[1]*r*.7*pn,K[1]-d[1]*4+d[0]*r*.7*pn];telesc(L,P0,P1,r*.42,r*.26,2,{R:R,b:b});
 L.tubo([S[0],S[1],r*1.12,(S[0]+K[0])/2,(S[1]+K[1])/2,r*.92,K[0],K[1],r*.86],R,function(x,y,A){var v=luzN(A.nx,A.ny);if(ab(A.w)<.3)return(A.s%9<1.4?0:v>0?2:1)+b;return(v>.4?4:v>-.3?3:v>-.6?2:1)+b},{so:o.so});
 telesc(L,K,W,r*.98,r*.6,o.n||3,{R:R,b:b});
 gozne(L,K[0],K[1],r*1.12,LAT,{so:[1,2,1]})}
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
