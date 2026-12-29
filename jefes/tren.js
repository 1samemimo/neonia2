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
  (o.win||[[.07,.25,1],[.29,.47,'p'],[.51,.69,1],[.73,.93,1]]).forEach(function(w,i){var on=w[2],p=on==='p',y0=.46,y1=p?-.62:.02,AMt=o.lu==null?3:o.lu;
   if(p){L.poly(C(caja(w[0],.56,w[1],-.66)),FIE,t(3),{en:g});L.ln(C([[w[0],.56],[w[0],-.66]],0,0),FIE,0,{en:g});L.ln(C([[w[1],.56],[w[1],-.66]],0,0),FIE,0,{en:g});var m=(w[0]+w[1])/2;L.ln(C([[m,.56],[m,-.66]],0,0),FIE,0,{en:g});L.ln(C([[w[0]+.012,.5],[w[0]+.012,-.6]],0,0),FIE,t(4),{en:g});
    [[w[0]+.03,m-.022],[m+.022,w[1]-.03]].forEach(function(q){L.poly(C(caja(q[0],.42,q[1],-.02)),AMA,T(o.apag?1:AMt),{en:g})})}
   else{var R=on?(o.RV||AMA):HUL,v=on?AMt:2;L.poly(C(caja(w[0],y0,w[1],y1)),R,on?cl(v,1,5):T(2),{en:g});
    /* luz que cae de la lámpara del techo y reflejo en diagonal */
    if(on){L.poly(C(caja(w[0],y0,w[1],y0-.13)),R,cl(v+1,1,5),{en:g});if(o.gente)o.gente(L,C,w,i,g,s);if(v>2)L.poly(C([[w[0]+.02,y1],[w[0]+.06,y1],[w[0]+.12,y0],[w[0]+.08,y0]]),R,cl(v+2,1,5),{en:g})}else L.ln(C([[w[0]+.03,y1+.06],[w[0]+.09,y0-.08]],0,0),HUL,4,{en:g});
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
/* RUEDA de fierro en el espacio: c centro, a eje, u arriba, r radio, e grueso, ro giro */
function rueda3(L,V,c,a,u,r,e,ro,o){o=o||{};a=vu(a);if(V.mira(c,a)<0)a=[-a[0],-a[1],-a[2]];u=vu(vk(u,a,-vp(u,a)));var w=vx(a,u),g=o.g||++L.n,b=o.b||0,R=o.R||FIE,q0=V(c),kk=q0[3]*r;
 function aro(z,k,n){var p=[],i;n=n||20;for(i=0;i<n;i++){var t=i/n*TAU,v=V(vk(vk(vk(c,a,z),u,cos(t)*r*k),w,sin(t)*r*k));p.push(v[0],v[1])}return p}
 function pt(z,k,t){return V(vk(vk(vk(c,a,z),u,cos(t)*r*k),w,sin(t)*r*k))}
 var m=mx(2,mn(6,rd(e*.5))),i,cz=V(vk(c,a,e/2));for(i=0;i<=m;i++)L.poly(aro(-e/2+e*i/m,1),R,function(x,y){var v=luzN((x-q0[0])/kk,(y-q0[1])/kk);return cl((v>.45?3:v>-.2?2:1)-b,1,4)},{g:g});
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
/* costado de la cabina: s lado. (z,y) → pantalla */
function lados(L,M,s,o){var PF=M.PF,Zb=-66,i;function pt(z,y){var q=interY(PF,y),z0=q[1]-15,t=cl((z0-z)/(z0-Zb),0,1);return M.Q(s*q[0]*mz(1,.84,t),y*mz(1,.93,t),mz(z0,Zb,t))}
 function P(a){var r=[];for(var i=0;i<a.length;i+=2){var q=pt(a[i],a[i+1]);r.push(q[0],q[1])}return r}
 var ar=[],ab_=[],g=++L.n,R=o.R||VER,b=o.b||0;PF.forEach(function(r){ar.push(20,r[0]);ab_.unshift(-66,r[0])});function lin(y0,y1){var a=[],c=[];for(var i=0;i<=6;i++){var y=mz(y0,y1,i/6);a.push(20,y);c.unshift(y,-66)}return a.concat(c.reduce(function(r,v,i){return r},[])).concat((function(){var r=[];for(var i=6;i>=0;i--)r.push(-66,mz(y0,y1,i/6));return r})())}
 L.poly(P(lin(58,-62)),R,2-b,{g:g});L.poly(P(lin(58,40)),R,4-b,{en:g});L.poly(P(lin(40,30)),R,3-b,{en:g});L.poly(P(lin(-44,-62)),R,1,{en:g});
 L.poly(P(lin(-5,-20)),CRE,3-b,{en:g});L.ln(P([20,-5,-66,-5]),CRE,4-b,{en:g});L.ln(P([20,-21,-66,-21]),ORO,2,{en:g});
 /* ventanilla del conductor */
 L.poly(P([-20,29,-56,28,-57,1,-20,0]),FIE,1,{en:g});L.poly(P([-22,27,-54,26,-55,3,-22,2]),AMA,3-b,{en:g});L.poly(P([-22,27,-54,26,-54,20,-22,21]),AMA,2,{en:g});L.poly(P([-30,3,-35,3,-46,26,-41,26]),AMA,4-b,{en:g});L.ln(P([-20,0,-57,1]),FIE,4,{en:g});
 /* rejilla de ventilación, pasamanos y remaches */
 for(i=0;i<4;i++){L.ln(P([-28,-28-i*4,-60,-28-i*4]),R,0,{en:g});L.ln(P([-28,-29-i*4,-60,-29-i*4]),R,3-b,{en:g})}
 L.ln(P([-12,24,-13,-38]),R,0,{en:g,gx:1,g:2});L.ln(P([-11,24,-12,-38]),FIE,4,{en:g});
 [46,32,14,-26,-42,-54].forEach(function(y){var q=pt(-2,y);L.pt(q[0],q[1],R,4,{en:g})});
 L.ln(P([-60,1,-61,-4]),OXI,2,{en:g,g:1});L.ln(P([-60,-22,-62,-34,-61,-44]),OXI,2,{en:g});
 M.G.lado=g;return pt}
/* cabeza completa. o: p,yaw,pit,rol,k · ab puertas 0..1 · qj cuánto baja la defensa · mi [mx,my] · pa,pb párpados [izq,der] · pu pupila · cj [subeI,subeD,giroI,giroD]
   bi [abre,sube] bigote · fa [grande,chico] faros 0..2 · fl fase de las flechas · go gorra {x,y,a,b} · mg vaivén de mangueras · or orejas */
function cabina(L,V,o){var M=marco3(L,V,o,PF1),G=M.G={},S=M.S,PS=M.PS,Q=M.Q,PQ=M.PQ,k=M.esc,i,s;
 /* cornetas del techo, detrás de todo */
 if(!o.sinCor)cornetas(L,M,o);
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
 if(!o.sinGorra)gorra(L,M,o.go||{});
 return M}
/* letrero de flechas: corren hacia donde ve el tren */
function letrero(L,M,o){var g=L.poly(M.PS([-29,47.5,29,47.5,31,32,-31,32],1),FIE,2,{}),i;L.ln(M.PS([-29,47.5,29,47.5],1),FIE,4,{en:g});L.poly(M.PS([-27,45.6,27,45.6,28.6,34,-28.6,34],1.5),HUL,0,{en:g});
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
function boca1(L,M,o){var ab_=o.ab||0,qj=o.qj||0,y0=-20,y1=-58-qj,w=27,s,i,g=M.G.bo=L.poly(M.PS([-w-2,y0,w+2,y0,w+2,y1,-w-2,y1],.6),HUL,0,{});
 if(ab_>.02){L.poly(M.PS([-w,y0,w,y0,w,y1,-w,y1],.6),BOC,2,{en:g});/* pasillo hacia el fondo */
  L.poly(M.PQ([-17,-26,-12,17,-26,-12,17,-50-qj*.6,-12,-17,-50-qj*.6,-12]),BOC,1,{en:g});L.poly(M.PQ([-10,-29,-34,10,-29,-34,10,-46-qj*.4,-34,-10,-46-qj*.4,-34]),BOC,0,{en:g});L.poly(M.PQ([-3,-33,-34,3,-33,-34,3,-40,-34,-3,-40,-34]),AMA,o.luzB?4:2,{en:g});
  L.ln(M.PS([-w,y0-3,w,y0-3],.6),BOC,3,{en:g});
  /* lengua: tapete del andén con su raya amarilla */
  var lg=L.poly(M.PQ([-19,y1-1,10,-12,y1+9,-6,12,y1+9,-6,19,y1-1,10,15,y1-3-(o.le||0),17+(o.le||0),-15,y1-3-(o.le||0),17+(o.le||0)]),ROJ,3,{en:o.le?null:g});L.poly(M.PQ([-19,y1-1,10,-16,y1+3,3,16,y1+3,3,19,y1-1,10]),AMA,3,{en:o.le?lg:g});L.ln(M.PQ([0,y1+9,-6,0,y1-2,14]),ROJ,1,{en:o.le?lg:g});
  /* agarraderas que cuelgan como campanillas */
  [-9,3,13].forEach(function(x,i){var v=(o.mg||0)*.5+(i-1)*.6,a=M.PQ([x,y0+1,0]),b=M.PQ([x+v*2,y0-12-i%2*3,0]);L.ln([a[0],a[1],b[0],b[1]],CRE,2,{en:g});L.poly([b[0],b[1],b[0]-2.6*M.esc,b[1]+4.4*M.esc,b[0]+2.6*M.esc,b[1]+4.4*M.esc],CRE,4,{en:g});L.pt(b[0],b[1]+3,BOC,1,{en:g})})}
 [1,-1].forEach(function(s){var a=ab_*1.95,ca=cos(a),sa=sin(a),z0=function(y){return M.zf(w,y)+1.4};function X(u){return s*(w-(w-.5)*u*ca)}function Z(u,y){return mz(z0(y),mz(M.zf(0,y)+1.4,z0(y),1-ca),u)+(w-.5)*u*sa}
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
 [[-17,-1],[16,1]].forEach(function(e,i){var v=(o.mg||0)*(i?.8:1),a=M.S(e[0],-68+q,8),b=M.S(e[0]+e[1]*2+v*3,-79+q,10),c=M.S(e[0]+e[1]*-2+v*6,-90+q-(i?-4:3),8);L.tubo([a[0],a[1],2.5,b[0],b[1],2.5,c[0],c[1],2.3],HUL,luzT(0,4,2,1),{});L.ell(c[0],c[1],3.2*M.esc*.9,3*M.esc*.9,ORO,function(x,y,A){return A.nx+A.ny<.1?4:2},{})});
 g=L.poly(sp(M.PS([-49,-60+q,-34,-57+q,-14,-54+q,0,-53.4+q,14,-54+q,34,-57+q,48,-60+q,48,-68+q,35,-70+q,14,-68+q,0,-67+q,-14,-68+q,-36,-71+q,-49,-69+q],9),2,1,2),FIE,3,{});
 L.poly(M.PS([-49,-60+q,-34,-57+q,-14,-54+q,0,-53.4+q,14,-54+q,34,-57+q,48,-60+q,48,-62+q,34,-60+q,14,-57+q,0,-56.4+q,-14,-57+q,-34,-60+q,-49,-63+q],9),FIE,4,{en:g});L.poly(M.PS([-49,-66+q,-34,-67+q,-14,-64.4+q,0,-63.6+q,14,-64.4+q,34,-67+q,48,-65+q,50,-74+q,-50,-74+q],9),FIE,1,{en:g});L.poly(M.PS([26,-54+q,50,-54+q,50,-74+q,28,-74+q],9),FIE,2,{en:g});
 [[-37,1],[36,0]].forEach(function(e){var c=M.S(e[0],-64+q,16);L.ell(c[0],c[1],5.4*M.esc,5*M.esc,HUL,function(x,y,A){return A.nx*.6+A.ny<-.35?4:A.nx*.6+A.ny<.3?3:1},{});L.ell(c[0],c[1],2*M.esc,1.8*M.esc,HUL,1,{li:-1})});
 echa(L,g,1,3,1);M.G.de=g}
/* faro: barril de fierro, aro cromado y vidrio. lz: 0 apagado, 1 prendido, 2 encandila */
function faro(L,M,x,y,r,la,lz,o){o=o||{};var g=++L.n,i,n=20,z0=M.zf(x,y);function C(d,k,ox,oy){var p=[];for(i=0;i<n;i++){var t=i/n*TAU;p.push(x+(ox||0)+cos(t)*r*k,y+(oy||0)+sin(t)*r*k,z0+d)}return M.PQ(p)}
 for(var q=0;q<=la;q+=1.5)L.poly(C(q,1),FIE,function(X,Y){var c=M.Q(x,y,z0+q),v=luzN((X-c[0])/(r*M.esc),(Y-c[1])/(r*M.esc));return v>.4?3:v>-.3?2:1},{g:g});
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
 for(j=0;j<=3;j++)L.poly(aro(28,25,j*2,0),HUL,luzC(28,j*2),{g:g});
 for(j=0;j<=2;j++)L.poly(aro(28.4,25.4,5+j,0),ORO,function(f){return function(X,Y){return mn(4,f(X,Y))}}(luzC(28,7)),{g:g});
 for(j=0;j<=7;j++){var u=j/7;L.poly(aro(mz(28,39,Math.pow(u,.7)),mz(25,34,Math.pow(u,.7)),7.6+u*8.6,.2*u),AZU,luzC(39,8+u*8),{g:g})}
 L.poly(aro(39,34,16.4,.2),AZU,4,{g:g,li:1});L.poly(aro(35.6,30.6,16.8,.2),AZU,3,{en:g});L.poly(P([0,17,32,37,17,6,34,17,-14,10,13,-31,6,16,0]),AZU,2,{en:g});L.poly(P([-20,18,14,-6,20,20,-10,16,4,-24,15,-2]),AZU,4,{en:g});
 /* costura, remaches y abolladura */
 for(i=0;i<5;i++){t=mz(.35,PI-.35,i/4);var r=q(cos(t)*35.6,12.6+sin(t)*4,sin(t)*32);L.pt(r[0],r[1],AZU,4,{en:g})}
 L.ln(P([24,15,24,22,11.6,24,25,9,26]),AZU,0,{en:g});L.ln(P([25,15,23,23,11.6,23]),AZU,4,{en:g});
 /* insignia: rueda con flecha */
 var e=q(-2,11.6,31.5),z=7*M.esc;L.ell(e[0],e[1],z,z,ORO,function(x,y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},{});L.ell(e[0],e[1],z*.62,z*.62,VER,1,{li:-1});L.poly([e[0]-z*.34,e[1]-z*.42,e[0]+z*.1,e[1]-z*.42,e[0]+z*.5,e[1],e[0]+z*.1,e[1]+z*.42,e[0]-z*.34,e[1]+z*.42,e[0]+z*.02,e[1]],ORO,4,{li:-1});
 M.G.go=g;M.gq=q;return g}
/* cornetas de latón: dos trompetas de perfil sobre el techo, apuntando hacia atrás y arriba; hc las hincha cuando silba */
function cornetas(L,M,o){var h=o.hc||0,k=M.esc;M.cor=[];[[-13,57,-46,1,.42],[-13,57,-30,.82,.12]].forEach(function(e,i){var a=e[4]+h*.12,ca=cos(a),sa=sin(a),l=(34+h*3)*e[3];function q(s,n){return M.Q(e[0]-ca*s*l,e[1]+sa*s*l+n,e[2])}var g=++L.n,p=[],u;for(u=0;u<=8;u++){var t=u/8,c=q(t,0),r=(t<.6?2.6-t*.6:2.2+Math.pow((t-.6)/.4,2.2)*(6.6+h*1.4))*k*e[3];p.push(c[0],c[1],r)}
  L.tubo([q(-.1,-4)[0],q(-.1,-4)[1],2.6*k,q(.1,0)[0],q(.1,0)[1],2.6*k],FIE,2,{});L.tubo(p,ORO,luzT(.05,4,3,2),{g:g});var z=q(1,0),y=q(.8,0),an=at(z[1]-y[1],z[0]-y[0]),R=p[p.length-1];
  L.poly(mv(ovalo(3.2*k*e[3],R+.6),z[0],z[1],an),ORO,4,{g:g});L.poly(mv(ovalo(2.2*k*e[3],R-1),z[0]-.4,z[1]+.3,an),ORO,0,{li:-1});L.poly(mv(ovalo(1.1*k*e[3],R-3),z[0]+1,z[1]+.6,an),ORO,1,{li:-1});L.ln([q(.3,0)[0],q(.3,0)[1]-2,q(.34,0)[0]+1,q(.34,0)[1]+3],ORO,1,{en:g,g:2,gx:1});M.cor.push([z[0],z[1],an])})}
function ovalo(a,b,n){var p=[];n=n||16;for(var i=0;i<n;i++){var t=i/n*TAU;p.push(cos(t)*a,sin(t)*b)}return p}
/* orejas: espejos laterales, chuecos; se mueven tarde cuando voltea */
function oreja(L,M,s,o){var h=(o.or||[0,0])[s<0?0:1],R=s<0?.78:.92,cx=s*(56+h*2),cy=(s<0?37:30)+h*4,cz=s<0?-26:-10,a=M.Q(s*42,cy-9,cz-6),b=M.Q(s*50,cy-1,cz),k=M.esc,ti=(s<0?.16:-.3)+h*.12;L.tubo([a[0],a[1],1.9*k,b[0],b[1],1.7*k,M.Q(cx,cy,cz)[0],M.Q(cx,cy,cz)[1],1.7*k],FIE,luzT(0,4,3,1),{});
 var ct=cos(ti),st=sin(ti),P=function(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i]*R,z=p[i+1]*R;r.push(cx+x*ct-z*st,cy+x*st+z*ct,cz+x*.3)}return M.PQ(r)},g=L.poly(P([-6,11,5,12,8,9,8,-11,5,-14,-5,-13,-7,-10,-8,8]),FIE,s<0?3:2,{});L.poly(P([-4,8.6,4.4,9.4,5.6,7.4,5.6,-9.4,3.4,-11,-3.6,-10,-5,-8,-5.6,6.4]),AZU,3,{en:g});L.poly(P([-5.6,2,5.6,9,5.6,3,-5,-5]),AZU,4,{en:g});L.ln(P([-7,8,-6,11,5,12]),FIE,5,{en:g})}
/* ═════════ 06 · FASE 1 · SALE DEL TÚNEL ═════════ cobra: cabeza enorme hacia la cámara, el cuello sube por la izquierda, el vagón de enfrente cruza el piso y la cola se pierde atrás */
function base1(w){return{w:w,
 H:{p:[28,95,50],yaw:.42,pit:.16,rol:-.09,k:[.86,.86,.86]},
 /* espina: del cogote a la cola. El giro de lomo pasa entero en el fuelle de la esquina */
 E:[[7,106,3,-.6,1,-.5,29,28],[-30,124,-30,-.6,1,-.1,27,26],[-76,112,-44,-1,.45,.3,25,25],[-100,72,-36,-1,.05,.35,22,22],[-92,34,-16,-.8,.5,.4,20,20],[-64,18,14,-.05,1,0,17,17],[-20,17,34,0,1,0,17,16],[26,17,36,0,1,0,16,16],[70,18,16,0,1,0,14.6,14.6],[102,24,-28,-.2,1,0,12.6,12.6],[126,50,-56,-1,.3,-.2,11,11],[130,86,-52,-1,.05,-.25,9.6,9.6],[118,116,-34,-.8,-.6,-.1,8.4,8.4]],
 /* hombros en medidas de la cabeza, manos en el mundo */
 B:{I:{s:[-34,-60,-36],T:[-30,37,44],po:[-1,.75,.2],a:[-.35,.2,1],r:11.5,g:.2,n:4},D:{s:[32,-60,-34],T:[64,13,50],po:[1,.75,0],a:[.15,.2,1],r:12.5,g:.5,n:5}},
 g:{ab:0,qj:0,mi:[.2,-.3],pa:[.24,.28],pb:[0,0],pu:1,cj:[0,0,0,0],bi:[0,0],fa:[1,1],fl:0,go:{a:.26,x:-7},mg:0,or:[0,0]}}}
var W1={x:128,y:205,pit:.3,D:340,e:.97};
function plano8(E){var r=[];E.forEach(function(p){r=r.concat(p)});return r}
var CA1=[[.10,.33],[.43,.61],[.67,.79],[.84,1]];
function cuerpo(L,V,E,CA,o){o=o||{};var IT=[],pr=0;function pon(a,b,fn){IT.push([V(E((a+b)/2).c)[2],fn])}
 CA.forEach(function(c,i){var a=pr,b=c[0];if(b-a>.01)pon(a,b,function(){fuelle(L,V,E,a,b,{n:o.nf?o.nf[i]:3,b:o.b?o.b[i]:0})});pon(c[0],c[1],function(){var q={s0:c[0],s1:c[1],b:o.b?o.b[i]:0,cola:i===CA.length-1},k;for(k in o.v||{})q[k]=o.v[k];if(o.vi&&o.vi[i])for(k in o.vi[i])q[k]=o.vi[i][k];(L.gCar=L.gCar||[]).push(vagon(L,V,E,q))});pr=c[1]});
 (o.mas||[]).forEach(function(m){IT.push(m)});IT.sort(function(a,b){return a[0]-b[0]});IT.forEach(function(q){q[1]()})}
function fase1(st,f,n){var L=new Lz(264,232),J=base1(f/(n||12)*TAU),V=mundo(W1),g=J.g,o={},k;for(k in J.H)o[k]=J.H[k];for(k in g)o[k]=g[k];
 var E=espina(plano8(J.E));cuerpo(L,V,E,CA1,{b:[0,0,0,1],nf:[4,3,3,2]});
 var M0=marco3(L,V,o,PF1);["I","D"].forEach(function(k){var B=J.B[k];B.S=M0.w(B.s[0],B.s[1],B.s[2]);B.C=codo(B.S,B.T,31,36,B.po);brazo(L,V,B,0)});
 var M=cabina(L,V,o),d=M.S(0,-68-(g.qj||0),9);/* sombra de la barba sobre el vagón de enfrente */L.tono(function(x,y){var a=(x-d[0])/58,b=(y-d[1]-3)/13;return a*a+b*b<1},[d[0]-60,d[1]-2,d[0]+60,d[1]+18],-1,{en:L.gCar,mi:1});
 ["D","I"].forEach(function(k){brazo(L,V,J.B[k],1)});
 neon(L,[[196,10,204,30],[218,66,226,84],[200,100,212,150],[214,196,222,216],[246,96,264,150]],NEO,2);
 return L}
/* ═════════ 07 · FASE 2 · HORA PICO ═════════ */
function base2(w){return{w:w,H:{p:[70,50,50],yaw:.85,pit:.05,rol:.05,k:[.86,.72,.86]},
 E:[[24,56,8,-.3,1,0,27,26],[-6,92,-2,-.8,.8,0,23,23],[-42,110,-12,0,1,0,21,21],[-80,96,-22,.7,.8,0,20,20],[-104,58,-30,1,.4,0,18,18],[-112,24,-40,.7,.8,0,15,15],[-104,14,-66,0,1,0,12,12]],
 g:{ab:0,qj:0,mi:[.2,-.3],pa:[.26,.3],pb:[0,0],pu:1,cj:[0,0,.1,.1],bi:[0,0],fa:[1,1],fl:0,go:{a:.17},mg:0,or:[0,0],sinGorra:1,sinCor:1}}}
var W2={x:126,y:206,pit:.2,D:440},CA2=[[.07,.24],[.29,.45],[.50,.66],[.71,.86],[.89,1]];
function fase2(st,f,n){var L=new Lz(264,232),J=base2(f/(n||12)*TAU),V=mundo(W2),g=J.g,o={},k;for(k in J.H)o[k]=J.H[k];for(k in g)o[k]=g[k];
 var E=espina(plano8(J.E)),mas=[];
 CA2.forEach(function(c,i){[.2,.55,.85].forEach(function(a,j){[1,-1].forEach(function(s){var f=E(mz(c[0],c[1],a)),h=en3(f,s*.8,-1),t=vk(vk(h,f.u,-20),f.r,s*10),m=vk(vk(h,f.u,-6),f.r,s*13);t[1]=mx(7,t[1]);mas.push([V(m)[2]+(s>0?0:0),function(){var a=V(h),b=V(m),d=V(t);L.tubo([a[0],a[1],3.6,b[0],b[1],3.2,d[0],d[1],2.6],FIE,luzT(0,3,2,1),{});rueda3(L,V,t,[f.r[0]*s,f.r[1]*s,f.r[2]*s],f.u,6.6,5,0,{})}])})})});
 cuerpo(L,V,E,CA2,{b:[0,0,0,0,1],mas:mas});
 /* pantógrafo */
 var c=E(.36),b=V(en3(c,0,1));L.ln([b[0]-10,b[1],b[0]-22,b[1]-20,b[0]-4,b[1]-40],FIE,3,{g:3});L.ln([b[0]+8,b[1],b[0]+16,b[1]-20,b[0]-4,b[1]-40],FIE,3,{g:3});L.ln([b[0]-34,b[1]-41,b[0]+28,b[1]-46],FIE,4,{g:4});
 var M=cabina(L,V,o);
 L.poly(M.PQ([-52,-30,14,-40,-46,26,0,-50,44,40,-46,26,52,-30,14,46,-66,20,0,-78,58,-46,-66,20]),FIE,3,{});
 return L}
/* ═════════ 08 · FASE 3 · SIN FRENOS ═════════ */
function base3(w){var E=[],i;E.push([4,118,2,0,1,0,20,20]);for(i=0;i<=9;i++){var u=i/9,a=-1.2+u*TAU*1.45,R=mz(24,82,Math.pow(u,.8)),y=mz(98,17,Math.pow(u,.9));E.push([cos(a)*R*(u<.1?.8:1),y,sin(a)*R*.95-6,cos(a)*-.2,1,sin(a)*-.2,mz(18,17,u),mz(18,17,u)])}
 E.push([-104,30,10,.6,1,0,15,15],[-116,62,10,1,.3,0,13,13]);
 return{w:w,F:{p:[14,136,34],yaw:.35,pit:.25,rol:0},E:E}}
var W3={x:126,y:206,pit:.3,D:430},CA3=[[.05,.19],[.23,.38],[.42,.57],[.61,.76],[.80,.90],[.93,1]];
function fase3(st,f,n){var L=new Lz(264,232),J=base3(f/(n||12)*TAU),V=mundo(W3),E=espina(plano8(J.E));cuerpo(L,V,E,CA3,{});
 var M=marco3(L,V,J.F,PF1);
 [[2.35,66,1],[.75,58,1],[-2.2,54,1],[-.75,64,1]].forEach(function(p){var a=p[0],l=p[1],c=cos(a),s=sin(a);function q(r,w,d){return[c*r-s*w,s*r+c*w,d]}L.poly(sp(M.PQ([].concat(q(20,-22,0),q(20+l*.4,-32,16),q(20+l*.8,-26,18),q(22+l,-10,8),q(20+l,10,8),q(20+l*.75,28,18),q(20+l*.4,31,16),q(20,20,0))),2,1,3),VER,3,{})});
 L.poly(M.PQ((function(){var r=[];for(var i=0;i<20;i++)r.push(cos(i/20*TAU)*28,sin(i/20*TAU)*28,6);return r})()),FUE,4,{});
 return L}
/* ═════════ REGISTRO ═════════ */
function solos(L){return L}
function fin(L){return L.junta([AMA,IRI],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,dash:16,tired:7,hit:12,burla:10,entra:11,ko:7},NFS={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,dash:8,tired:10,hit:4,burla:12,entra:14,ko:12};
function FA(fn,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFS,cps:CPS,vuelta:{},u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.tren={fases:[FA(fase1,[160,96],24),FA(fase2,[190,140],24),FA(fase3,[150,70],24)]};
})();
