/* LA RUEDA LOCA · jefe de la zona 6 (feria). Tres fases: El que cobra los boletos (animador con la rueda de cola de pavorreal), ¡Una vuelta más! (corre dentro
   de su rueda como hámster), Se zafó el tornillo (ave rota: medias lunas por alas, colgado de sus propios cables).
   Motor de rampas compartido con antenon.js. Todo cuelga de articulaciones: base1/2/3(w) es el reposo y D1/D2/D3 las claves de cada estado. Se dibuja viendo a la derecha. */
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
var SOL=["#2a0f22","#7a2b20","#c65a1c","#f0952a","#ffca3c","#fff0a0"],   /* sol pintado */
 ROJ=["#2a0a1c","#6e1230","#b8263a","#e8483c","#ff8f62"],                 /* rojo de toldo y cejas */
 CRE=["#352444","#8a6c8c","#cbb0b4","#f5e4cc","#fffdf0"],                 /* crema de toldo */
 ACE=["#131026","#2d2750","#545083","#8d89bb","#cdc9ea","#faf7ff"],       /* fierro lila */
 ARO=["#170b28","#34174c","#5b2674","#8c409a","#c878c4"],                 /* aro pintado */
 ORO=["#2b1220","#7c3b1a","#c8791e","#f6bd38","#ffeb94"],                 /* filo dorado */
 FOC=["#2a1430","#7a3a3a","#ffb02e","#ffe870","#fffdE6".toLowerCase()],   /* foquitos */
 ROS=["#3c0a34","#8e1a60","#e0387e","#ff84a8","#ffe0e6"],
 CIA=["#0b1f3e","#0f5a80","#1fa8c4","#6aeaf0","#e6fffb"],
 VIO=["#1d1040","#46228c","#7d45d0","#b98cff","#ead8ff"],
 VER=["#0a2a2a","#12614a","#2ba860","#86e070","#e4ffb0"],
 NAR=["#301020","#8a3418","#de6a1c","#ffab40","#ffe6a0"],
 PAN=["#0b0918","#1a1532","#2d2552","#48407c","#776db0"],                 /* pantalón ciruela */
 BIG=["#0e060f","#2a0f22","#532034","#8a3a3e","#c8704a"],                 /* bigote */
 BOC=["#12040f","#360a24","#861a3c","#d03a58","#ff8a90"],
 DIE=["#3c2440","#9c8496","#dccfc4","#fff6e0","#ffffff"],
 OJO=["#2a1230","#a890b4","#f0e6d8","#fffdf6"],
 MET=ACE,PLA=PAN,TOL=[ROS,CIA,NAR,VIO,VER];
var LON=["#1a0b26","#3c1444","#70205a","#a4376f","#d9739a"],LOC=["#1f1430","#4a3a5c","#7d6a88","#ae9aa8","#dccbc8"],   /* lona de atrás, apagada */
 AZU=["#120c30","#271c5c","#40318c","#6a5abf","#a89cec"];
var MAD=["#1c0d1e","#4a2230","#864028","#c0692e","#e8a050","#ffd98c"];   /* duelas del piso */
var NEO=["#7a1a6a","#c8309a","#ff5cc0","#ffa8e0"],NEC=["#0f4a80","#1c8ec8","#4fdcf4","#c0fbff"];   /* contraluz de neón */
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
/* ═════════ 04 · PINCELES DE FERIA ═════════ */
/* tubo con rampa por pixel (rayas que viajan pegadas a la pieza) */
function tuboR(L,p,fR,fo,op){var T=tubT(p,op&&op.D);return L.f(T.te,T.bb,function(x,y){T.te(x,y);return fR(x,y,A)},fo,op)}
/* inversa de un plano z=cte de la cámara V: pixel → coordenadas del plano (x derecha, y arriba) */
function plano(V,z,E){function q(x,y){var p=V(x,y,z);return[p[0],p[1]]}var h=homo(q(-E,E).concat(q(E,E),q(E,-E),q(-E,-E)));return function(X,Y){var p=h(X,Y);return[(p[0]*2-1)*E,-(p[1]*2-1)*E]}}
function circ(V,z,r,n){var p=[];n=n||40;for(var i=0;i<n;i++){var a=i/n*TAU,q=V(cos(a)*r,sin(a)*r,z);p.push(q[0],q[1])}return p}
function foco(L,x,y,r,on,op){op=op||{};if(r<1.3){L.rec(rd(x)-1,rd(y)-1,2,2,FOC,on?3:1,{li:-1,g:op.g});if(on)L.pt(rd(x)-1,rd(y)-1,FOC,4,{});return}L.ell(rd(x)+.5,rd(y)+.5,r,r,FOC,on?3:1,{lr:ORO});if(on)L.ell(rd(x)-r*.25+.5,rd(y)-r*.25+.5,r*.5,r*.5,FOC,4,{li:-1})}
/* ARO en perspectiva. V cámara, r0..r1 banda, z plano, a0..a1 tramo (si está roto) · A.r radio, A.a ángulo del plano, A.u 0 adentro..1 afuera */
function anillo(L,V,z,r0,r1,R,fo,op){op=op||{};var iv=plano(V,z,r1+4),b=cj(circ(V,z,r1+1)),a0=op.a0,da=a0==null?0:op.a1-op.a0;
 function te(X,Y){var p=iv(X,Y),r=Math.hypot(p[0],p[1]);if(r<r0||r>r1)return false;var a=at(p[1],p[0]);if(a0!=null){var q=md(a-a0,TAU),uu=(r-r0)/(r1-r0);if(q>da-(op.dj?op.dj(uu,1):0))return false;if(q<(op.dj?op.dj(uu,0):0))return false;a=a0+q}A.r=r;A.a=a;A.u=(r-r0)/(r1-r0);A.nx=X;A.ny=Y;return true}
 var fR=typeof R==="function"?function(x,y){te(x,y);return R(x,y,A)}:R;return L.f(te,b,fR,fo,op)}
/* la rueda: aro pintado con filo de oro, canto grueso, armazón en zigzag, rayos y foquitos que corren.
   o: R radio, w ancho, t medio grueso, n rayos, sp giro, a0/a1 tramo, fa fase de foquitos, cx/cy centro para la luz, b corre tonos, sr sin rayos */
function aroF(L,V,o){var R=o.R,w=o.w,t=o.t,n=o.n,sp=o.sp||0,c=V(0,0,0),b=o.b||0,g=++L.n,z,k=o.op||{},i,q={g:g,a0:o.a0,a1:o.a1,dj:o.dj};
 function luz(X,Y){return luzN((X-c[0])/R,(Y-c[1])/R)}
 for(z=-t;z<t;z+=1.6)anillo(L,V,z,R-w,R,o.RC||ARO,function(X,Y,A){var s=md((A.a-sp)*n*2/TAU,1);if(s<.1)return 0;return A.u>.5?(luz(X,Y)>.1?2:1):1},{g:g,a0:o.a0,a1:o.a1,dj:o.dj,li:z===-t?0:-1});
 return anillo(L,V,t,R-w,R,function(X,Y,A){return A.u>.78||A.u<.2?ORO:o.RC||ARO},function(X,Y,A){var l=luz(X,Y),s=fl((A.a-sp)*n/TAU+.5+99);if(A.u>.78)return(l>.25?4:l>-.35?3:2)+b;if(A.u<.2)return(l>.25?2:l>-.5?1:2)+b;return(md(s,2)?3:2)-(l<-.45?1:0)+(l>.5?1:0)+b},{g:++L.n,a0:o.a0,a1:o.a1,dj:o.dj,so:o.so,li:0})}
function focos(L,V,o){var i,n=o.nf||24,rr=o.R-o.w*.5,P=[];for(i=0;i<n;i++){var a=(i+.5)/n*TAU+(o.sp||0);if(o.a0!=null){var q=md(a-o.a0,TAU);if(q>o.a1-o.a0-.08||q<.08)continue}var p=V(cos(a)*rr,sin(a)*rr,o.t+.5);foco(L,p[0],p[1],o.rf||1.7,o.apa?hh(i,3,7)>o.apa:md(i+(o.fa||0),3)!==0)}}
/* armazón: aro interior, zigzag y rayos con doble fierro. z plano */
function armazon(L,V,o,z,b){var n=o.n,R=o.R-o.w,ri=R*(o.ri||.6),sp=o.sp||0,i,g=++L.n,g2=++L.n;b=b||0;function P(a,r){return V(cos(a)*r,sin(a)*r,z)}
 for(i=0;i<n;i++){var a=i/n*TAU+sp,e=TAU/n;if(o.falta&&o.falta(i))continue;var p=P(a,o.hub||6),q=P(a,R+1),m=P(a+e*.5,R+1),u=P(a,ri),v=P(a+e,ri);
  barra(L,u[0],u[1],m[0],m[1],1,ACE,2+b,{g2:g2});barra(L,v[0],v[1],m[0],m[1],1,ACE,2+b,{g2:g2});barra(L,u[0],u[1],v[0],v[1],2,ACE,[3+b,2+b],{g2:g2})}
 for(i=0;i<n;i++){a=i/n*TAU+sp;if(o.falta&&o.falta(i))continue;p=P(a,o.hub||6);q=P(a,R+1);L.tubo([p[0],p[1],2.1,q[0],q[1],1.6],ACE,luzB(b),{g:g,D:1})}}
/* CANASTILLA de feria: cuelga de (x,y), eje local +y. a giro, k tamaño, C color del toldo · o.garra abre 0..1 y pone las uñas · o.rota */
function canasta(L,x,y,a,k,C,o){o=o||{};var M=mco(x,y,a,k,1),b=o.b||0,g,i;function P(u,v){return M([u,v])}
 function n(X,Y,cx,cy,r){return luzN((X-cx)/r,(Y-cy)/r)}
 var W=o.garra!=null?13:11,H=o.garra!=null?12:10,c0=P(0,H),c1=P(0,H+13);
 /* uñas de atrás */
 if(o.garra!=null){var op=o.garra;una(L,M,k,-1,op,-1+b);una(L,M,k,1,op,b);}
 /* fondo y postes */
 L.poly(M([-W*.7,H,W*.7,H,W*.7,H+9,-W*.7,H+9]),PAN,1,{});if(k>.9)L.poly(M([-W*.7,H,-W*.1,H,-W*.5,H+9,-W*.7,H+9]),PAN,2,{li:-1});
 [-1,1].forEach(function(s){L.poly(M([s*W*.72-1.1,H-1,s*W*.72+1.1,H-1,s*W*.66+1.1,H+9,s*W*.66-1.1,H+9]),ORO,s<0?3:2,{li:-1})});
 /* tina: canto de oro y panza con franja */
 var y0=H+6,y1=H+(o.garra!=null?17:15),ti=[-W*.86,y0,W*.86,y0,W*.8,y0+5,W*.52,y1,-W*.52,y1,-W*.8,y0+5];
 g=L.poly(M(ti),o.RT||C,function(X,Y){var p=M.inv(X,Y),u=p[0]/W;return(u<-.35?3:u<.42?2:1)+b},{});
 L.poly(M([-W*.92,y0-1.2,W*.92,y0-1.2,W*.88,y0+2,-W*.88,y0+2]),ORO,function(X,Y){var p=M.inv(X,Y);return(p[1]<y0+.3?4:p[0]>W*.45?1:2)+b},{});
 if(k>1){L.poly(M([-3.4,y0+4.6,0,y0+2.8,3.4,y0+4.6,0,y0+8]),ORO,3,{en:g});foco(L,c1[0],c1[1]+0,1.5*k,o.on!==0)}
 /* toldo: gajos curvos, faldón ondeado y perilla */
 var ga=6;g=L.f(function(X,Y){var p=M.inv(X,Y),v=(p[1]-1)/H;if(v<0)return false;var hw=W*(v<1?Math.pow(v,.62):1+(v-1)*.2);if(ab(p[0])>hw)return false;var u=p[0]/hw,th=(Math.asin(cl(u,-1,1))/PI+.5)*ga;return v<=1+.26*sq2(1-Math.pow((md(th,1)-.5)*2,2))},[mn(x,c1[0])-W*k*1.9,mn(y,c1[1])-W*k*1.9,mx(x,c1[0])+W*k*1.9,mx(y,c1[1])+W*k*1.9],
  function(X,Y){var p=M.inv(X,Y),v=(p[1]-1)/H,hw=W*(v<1?Math.pow(mx(.001,v),.62):1+(v-1)*.2),th=(Math.asin(cl(p[0]/hw,-1,1))/PI+.5)*ga;return md(fl(th),2)?CRE:C},
  function(X,Y){var p=M.inv(X,Y),v=(p[1]-1)/H,u=p[0]/W,l=luzN(cos(a)*u-sin(a)*(v-.6),sin(a)*u+cos(a)*(v-.6));return(v>1?2:l>.22?3:l>-.28?2:1)+(v<=1&&l>.55?1:0)+b},{so:[1,2,1]});
 var h=P(0,0);L.ell(h[0],h[1],2.3*mx(.8,k),2.3*mx(.8,k),ORO,function(X,Y,A){return luzN(A.nx,A.ny)>.1?4:2},{});
 /* uña de enfrente */
 if(o.garra!=null)una(L,M,k,0,o.garra,b);
 return M}
/* uña de garra: hombro de fierro, dos huesos y punta afilada. s=-1 izquierda, 1 derecha, 0 al frente */
function una(L,M,k,s,ab_,b){var o=ab_,y=27,p,A1;if(s){p=[s*5,y-1,s*(11+o*6),y+4+(1-o)*2,s*(12.5+o*9),y+11-o*1,s*(5+o*13),y+20-o*3]}else p=[1.2,y-2,2.4,y+5,3+o*.6,y+11,1.6+o,y+19-o*2];p=M(p);
 L.tubo([p[0],p[1],3*k,p[2],p[3],3.3*k,p[4],p[5],2.7*k,p[6],p[7],.5],ACE,function(x,y,A){var v=luzW(A);return(v>.3?5:v>-.3?4:v>-.7?3:2)+b},{so:s===0?[1,2,1]:null,D:4});
 L.ell(p[0],p[1],3.1*k,3.1*k,ORO,function(X,Y,A){return(luzN(A.nx,A.ny)>.2?3:2)+b},{});L.ell(p[2],p[3],1.7*k,1.7*k,ACE,1,{})}
/* cable torcido de acero */
function cableA(L,p,r,o){return L.tubo(p,(o&&o.R)||ACE,function(x,y,A){var z=md(A.s+A.w*1.6,5);return(A.w<-.3?5:A.w<.45?4:2)-(z<1.4?2:0)},o)}
/* pierna de pantalón con galón */
function pierna(L,H,K,T,r,b,o){b=b||0;function q(P,Q,t){return[mz(P[0],Q[0],t),mz(P[1],Q[1],t)]}var u=q(H,K,.86),v=q(K,T,.14),p=[H[0],H[1],r[0],u[0],u[1],r[1],v[0],v[1],r[1],T[0],T[1],r[2]];
 tuboR(L,p,function(x,y,A){return ab(A.w-.12)<.15?ROJ:PAN},function(x,y,A){var v=luzN(A.nx,A.ny);return ab(A.w-.12)<.15?2+b:(v>.34?4:v>-.2?3:v>-.62?2:1)+b},o||{});
 /* arrugas de la corva */
 var d=N2(T[0]-H[0],T[1]-H[1]);L.ln([K[0]-r[1]*.9,K[1]-2,K[0]+r[1]*.2,K[1]+1],PAN,1+b,{on:1})}
/* zapato puntiagudo de dos colores con polaina. (x,y) tobillo, a giro (0 plano), es sentido */
function zapato(L,x,y,a,k,b,es){var M=mco(x,y,a,k,es||1),g;b=b||0;
 L.poly(M([-6.5,10,-7,14,9,14,24,13,25,11.4,10,11.6]),ROJ,1+b,{});
 g=L.cur(M([-6.4,2,-7.6,8,-6.6,12,3,12.4,16,12.4,25,11,27,7.6,22,7.4,14,6,7,1.6,5,-1,-4,-1]),CRE,function(X,Y){var p=M.inv(X,Y);return(p[1]<5.4-p[0]*-.02&&p[0]<12?3:p[1]<9.4?2:1)+b},{D:5});
 L.poly(M([14,4,28,4,28,14,16.6,14,15,9]),ROJ,function(X,Y){var p=M.inv(X,Y);return(p[1]<9?3:p[1]<11?2:1)+b},{en:g});L.poly(M([-9,2,-3.4,2,-1.4,8,-3,14,-9,14]),ROJ,1+b,{en:g});
 L.ln(M([4,3.6,8,2.4]),PAN,1,{en:g});L.ln(M([6.4,5.6,10.6,4.4]),PAN,1,{en:g});L.pts(M([22,8.4]),CRE,3,{en:g});return g}
/* boleto con muescas y estrella */
function boleto(L,x,y,a,k,C,o){var M=mco(x,y,a,k,1),g;g=L.poly(M([-8,-5,8,-5,8,-1.6,6.4,0,8,1.6,8,5,-8,5,-8,1.6,-6.4,0,-8,-1.6]),C,function(X,Y){return M.inv(X,Y)[1]<2?3:2},o||{});L.poly(M([-5.4,-3.2,5.4,-3.2,5.4,3.2,-5.4,3.2]),C,4,{en:g});var s=[];for(var i=0;i<10;i++){var t=i/10*TAU-PI/2,r=i%2?1.2:3;s.push(cos(t)*r,sin(t)*r)}L.poly(M(s),ROJ,2,{en:g});return g}
/* tira de boletos que cuelga por una curva p=[x,y,…] */
function tira(L,p,w,C){var q=[],i;for(i=0;i<p.length;i+=2)q.push(p[i],p[i+1],w);var T=tubT(q,6);return L.f(function(x,y){return T.te(x,y)&&A.u<.995},T.bb,C,function(x,y,A){var z=md(A.s,10.5);if(z<1.2)return ab(A.w)>.5?1:2;if(z>4&&z<7.6&&ab(A.w)<.36)return 1;var v=-sin(A.a)*.7-cos(A.a)*.2;return v>.25?4:v>-.62?3:2},{})}
/* cohete: trazo que sube y estalla. r radio, u 0..1 madurez */
function estallido(L,x,y,r,u,C,n,se){n=n||9;var o={fx:1,li:-1};for(var i=0;i<n;i++){var a=(i+hh(i,se,2)*.3)/n*TAU,q=r*(.82+hh(i,se,1)*.3),c=cos(a),s=sin(a),r0=q*mz(.12,.55,u),r1=q;L.tubo([x+c*r0,y+s*r0,.5,x+c*mz(r0,r1,.7),y+s*mz(r0,r1,.7)+u*2,1.1*(1.2-u*.4),x+c*r1,y+s*r1+u*3.4,.8],C,function(x,y,A){return A.u>.62?4:A.u>.3?3:2},o);L.pt(x+c*(r1+3),y+s*(r1+3)+u*4,C,3,{fx:1})}if(u<.7)L.ell(x,y,r*.13+1,r*.13+1,C,4,o)}
/* impacto en el piso: estrella de picos aplastada */
function golpe(L,x,y,rx,ry,C,se){[[1,2],[.72,3],[.42,4]].forEach(function(q){var p=[];for(var i=0;i<18;i++){var a=i/18*TAU+.1,k=(i%2?.4:.75+hh(i,se,1)*.45)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,C,q[1],{fx:1,li:-1})})}
/* estela del latigazo: media luna que engorda hacia el golpe. p=[x,y,…] curva, w ancho máximo */
function estela(L,p,w,C){var q=[],n=p.length/2;for(var i=0;i<n;i++)q.push(p[i*2],p[i*2+1],mx(.5,w*Math.pow(i/(n-1),1.3)));L.tubo(q,C,function(x,y,A){return A.w>.35?1:A.w>-.35?2:A.w>-.75?3:4},{fx:1,li:-1,D:8,sb:1})}
/* ═════════ 05 · CARA DE SOL ═════════ tabla de feria tallada en domo y pintada a mano; los rasgos viven en coordenadas de cara (u derecha, v arriba, -1..1) y se proyectan,
   así voltea sin deformarse. o={x,y,r,yaw,pit,rol · ra giro de rayos · rv arrastre de rayos · rl(a,i) largo · g gesto · R rampa · big bigote · b tono}
   g={ci,cd:[alto,giro,arco] cejas · oi,od:[apertura,mirada x,mirada y,modo,pupila] · b:[apertura,sonrisa,ladeo,corrida] · bi giro del bigote · le lengua · es fase de la espiral}
   modos de ojo: 0 abierto · 1 feliz ∩ · 2 espiral · 3 dolor > < · 4 dormido ∪ */
function crece(p,d){var n=p.length/2,cx=0,cy=0,i,o=[];for(i=0;i<n;i++){cx+=p[i*2]/n;cy+=p[i*2+1]/n}for(i=0;i<n;i++){var dx=p[i*2]-cx,dy=p[i*2+1]-cy;o.push(p[i*2]+(dx<0?-d:d)*(ab(dx)>1?1:0),p[i*2+1]+(dy<0?-d:d)*(ab(dy)>1?1:0))}return o}
function sol(L,o){var r=o.r,V=camara({x:o.x,y:o.y,yaw:o.yaw||0,pit:o.pit||0,rol:o.rol||0,k:1,D:320}),G={V:V,r:r},R=o.R||SOL,b=o.b||0,dm=.36,g=o.g,i,j,q;
 function P(u,v,e){var h=sq2(1-u*u-v*v)*dm+(e||0);return V(u*r,v*r,h*r)}
 function pr(l,e){var a=[];for(var i=0;i<l.length;i+=2){var q=P(l[i],l[i+1],typeof e==="function"?e(l[i],l[i+1]):e);a.push(q[0],q[1])}return a}
 function prT(l,e,s){var a=[];s=s||1;for(var i=0;i<l.length;i+=3){var q=P(l[i]*s,l[i+1],typeof e==="function"?e(l[i],l[i+1]):e);a.push(q[0],q[1],mx(.45,l[i+2]*r))}return a}
 function F0(a,l,z){return V(cos(a)*l*r,sin(a)*l*r,z)}
 G.P=P;G.pr=pr;var C=G.C=V(0,0,0),c0=V(0,0,dm*r);
 /* rayos: picos de dos caras y llamas; ninguno mide igual. rv los deja atrás cuando gira o frena */
 var nr=o.nr||16,rv=o.rv||0;if(o.rayos!==0)for(j=1;j>=0;j--)for(i=0;i<nr;i++){if(i%2!==j)continue;var a=PI/2+i/nr*TAU+(o.ra||0),e=TAU/nr,h1=hh(i,3,11),l=j?1.27+h1*.17:1.4+h1*.3;if(i%4===2)l+=.05;if(o.rl)l=1+(l-1)*o.rl(a,i);if(l<1.04)continue;
  if(o.sinr&&o.sinr(a,i))continue;
  if(j){var pp=[];[[.88,0,.185],[1.03,.055,.165],[1.16,-.045,.11],[l,.05,.014]].forEach(function(z,n){var q=F0(a+z[1]-rv*n*n*.05,z[0],-3);pp.push(q[0],q[1],z[2]*r)});L.tubo(pp,ROJ,function(x,y,A){return(A.w<-.1?3:2)+(luzN(A.nx,A.ny)>.42?1:0)+b},{})}
  else{var m=F0(a,.86,-2),t=F0(a-rv*.2,l,-2),s1=F0(a-e*.6,.88,-2),s2=F0(a+e*.6,.88,-2),gg=++L.n;[s1,s2].forEach(function(s){var d=N2(s[0]-m[0],s[1]-m[1]),v=luzN(d[0],d[1]);L.poly([m[0],m[1],t[0],t[1],s[0],s[1]],R,(v>.2?4:v>-.35?3:2)+b,{g:gg})})}}
 /* canto de la tabla, marco dorado con gajos tallados */
 var gc=++L.n;for(i=-7;i<=0;i+=1.4)L.poly(circ(V,i,r),R,1,{g:gc,li:i<-6?0:-1});
 function lz(X,Y){return luzN((X-C[0])/r,(Y-C[1])/r)}
 var iv=plano(V,0,r*1.1);G.iv=function(X,Y){var p=iv(X,Y);return[p[0]/r,p[1]/r]};
 G.f=L.poly(circ(V,0,r),ORO,function(X,Y){var l=lz(X,Y),p=iv(X,Y),z=md(at(p[1],p[0])*11/PI+.2,1);return(l>.3?4:l>-.36?3:2)-(z<.24?1:0)+b},{});
 /* la cara se talla en facetas: luz arriba a la izquierda, sombra en gajo */
 var c=G.c=L.poly(circ(V,1.5,r*.885),R,function(X,Y){var dx=(X-c0[0]*.55-C[0]*.45)/r,dy=(Y-c0[1]*.55-C[1]*.45)/r,h=Math.hypot(dx,dy),an=rd((at(dy,dx)+.2)/(TAU/12))*(TAU/12)-.2,l=luzN(cos(an),sin(an))*h;return(l>.62?5:l>-.36?4:l>-.7?3:2)+b},{li:1,lr:R});
 function en(o){o=o||{};o.en=c;return o}
 /* cuencas y surcos: planos, no difuminado */
 [-1,1].forEach(function(s){L.cur(pr([s*.68,.34,s*.4,.5,s*.12,.34,s*.1,.1,s*.36,-.0,s*.64,.12]),R,3+b,en());L.cur(pr([s*.2,.3,s*.1,.36,s*.1,.02,s*.17,.0]),R,2+b,en())});
 /* pintura descarapelada: se ve la madera */
 (o.des||[[-.42,.72,1.1],[.34,-.8,.8],[.76,.36,.7]]).forEach(function(d,n){var l=[];for(var i=0;i<7;i++){var a=i/7*TAU,q=(.05+hh(i,n,7)*.07)*d[2];l.push(d[0]+cos(a)*q*1.6,d[1]+sin(a)*q)}L.poly(pr(l),R,2+b,en());L.poly(pr(l.map(function(v,i){return i%2?v+.03:v-.02})),R,1,en())});
 /* rombo rojo de la frente */
 if(o.rombo){L.poly(pr([0,.86,.075,.73,0,.6,-.075,.73]),ROJ,2+b,en());L.poly(pr([0,.86,-.075,.73,0,.6]),ROJ,3+b,en())}
 /* cachetes */
 (o.cach===0?[]:[[-.6,-.06,.175],[.6,-.06,.175]]).forEach(function(e){var l=[],m=[];for(var j=0;j<16;j++){var a=j/16*TAU;l.push(e[0]+cos(a)*e[2],e[1]+sin(a)*e[2]);m.push(e[0]-.05+cos(a)*e[2]*.5,e[1]+.055+sin(a)*e[2]*.42)}L.poly(pr(l),ROS,2+b,en());L.poly(pr(m),ROS,3+b,en())});
 /* boca: se resuelve pixel por pixel en el plano de la cara */
 var B1=g.b,ap=B1[0],sm=B1[1],la=B1[2]||0,co=B1[3]||0,U0=-.56+co*.1,U1=.56+co*.1,ivb=plano(V,dm*r*.72,r*1.1),yb=-.385;
 function vt(s){var z=2*s-1;return yb+sm*.3*Math.pow(ab(z),1.8)+la*z*.12}function vb(s){var z=ab(2*s-1);return vt(s)-(.12+ap*.4)*Math.pow(1-Math.pow(z,2.5),.6)}
 function sb_(X,Y){var p=ivb(X,Y),u=p[0]/r,v=p[1]/r;return[(u-U0)/(U1-U0),v]}
 var bb=cj(pr([-.72,.1,.72,.1,.72,-1,-.72,-1])),nd=8,dl=o.dl||0;
 function zona(X,Y){var q=sb_(X,Y),s=q[0],v=q[1];if(s<0||s>1)return null;var t=vt(s),d=vb(s);if(v>t||v<d)return null;var z=2*s-1,h=t-d,cer=ap<.52,ta=cer?h*.56:mn(h*.46,.21),tb=cer?h*.4:mn(h*.2,.085)*(1-z*z),fr=md(s*nd,1);
  if(v>t-ta*(dl?1-ab(fr-.5)*1.1*dl:1))return[DIE,fr<.14?0:v<t-ta+.045?1:fr>.8||ab(z)>.8?2:4,fl(s*nd)===5];var f2=md(s*nd+.5,1);if(v<d+tb*(1-z*z*.3)*(dl?1-ab(f2-.5)*1.1*dl:1))return[DIE,f2<.15?0:v<d+.04?1:ab(z)>.7?1:2,0];
  if(g.le!==0&&v<d+h*(.56-z*z*.5)&&ab(z)<.7)return[BOC,v>d+h*(.47-z*z*.5)&&ab(z)>.08?4:3,0];return[BOC,ab(z)>.72?0:1,0]}
 if(g.b[4]!==1){G.b=L.f(function(X,Y){return!!zona(X,Y)},bb,function(X,Y){var z=zona(X,Y);return z[2]?ORO:z[0]},function(X,Y){return zona(X,Y)[1]},{lr:BIG,li:0,no:[]});
  /* comisuras, labio y barbilla */
  [[0,-1],[1,1]].forEach(function(e){var u=mz(U0,U1,e[0]),v=vt(e[0]);L.ln(pr([u-e[1]*.02,v-.03,u+e[1]*.06,v+.05,u+e[1]*.07,v+.13]),BIG,1,en({sp:1}))});
  var lb=[];for(i=2;i<=8;i++)lb.push(mz(U0,U1,i/10),vb(i/10)-.055);L.ln(pr(lb),R,2+b,en({sp:1}));lb=[];for(i=3;i<=6;i++)lb.push(mz(U0,U1,i/10),vb(i/10)-.105);L.ln(pr(lb),R,5+b,en({sp:1}))}
 /* ojos */
 [[-.35,.25,g.oi,-1],[.35,.25,g.od,1]].forEach(function(E){var x=E[0],y=E[1],ap=E[2][0],mxx=E[2][1]||0,my=E[2][2]||0,mo=rd(E[2][3]||0),pu_=E[2][4]||1,s=E[3],w=.225,h=.185;
  if(mo===1||mo===4){var t=mo===1?1:-1;L.ln(pr([x-w,y-.08*t,x-w*.55,y+.1*t,x,y+.16*t,x+w*.55,y+.1*t,x+w,y-.08*t]),BIG,0,{sp:1,g:3});L.ln(pr([x-w*.7,y-.12*t,x,y+.03*t,x+w*.7,y-.12*t]),R,2+b,en({sp:1}));
   if(mo===4)[-.7,0,.7].forEach(function(k){L.ln(pr([x+w*k,y-.13+ab(k)*.05,x+w*k*1.25,y-.24+ab(k)*.06]),BIG,0,{li:-1})});return}
  if(mo===3){L.ln(pr([x-s*w*-1,y+.16,x-s*w*.75,y,x+s*w,y-.15]),BIG,0,{g:3});L.ln(pr([x-s*w*1.1,y+.2,x-s*w*1.25,y+.02]),R,2+b,en());return}
  if(ap<.12){L.ln(pr([x-w,y,x,y-.07,x+w,y]),BIG,0,{sp:1,g:2});L.ln(pr([x-w*.8,y+.1,x,y+.15,x+w*.8,y+.1]),R,2+b,en({sp:1}));return}
  var top=h*(ap*1.4-.4),o1=[x-w,y-.03,x-w*.62,mn(y+h*.8,y+top+.02),x,y+top+.03,x+w*.62,mn(y+h*.8,y+top+.02),x+w,y-.03,x+w*.6,y-h*.78,x,y-h*1.02,x-w*.6,y-h*.78];
  L.cur(pr(crece(o1.map(function(v){return v*r}),.045*r).map(function(v){return v/r})),BIG,0,en({D:4}));
  var gs=L.cur(pr(o1),OJO,3,{li:-1,D:5});
  if(mo===2){/* espiral de mareado */
   var es=g.es||0,cc=P(x,y);L.f(function(X,Y){var p=G.iv(X,Y);return false},[0,0,0,0],BIG,0);var ce=P(x,y-.01),rx=w*r*.86;L.f(function(X,Y){var dx=(X-ce[0])/rx,dy=(Y-ce[1])/(h*r*.95),d=Math.hypot(dx,dy);if(d>1)return false;return md(d*2.1-at(dy,dx)/TAU-es,1)<.42},[ce[0]-rx,ce[1]-rx,ce[0]+rx,ce[1]+rx],BIG,0,{en:gs});return}
  var ir=[],pu=[],I=.122,ix=x+mxx*.095,iy=y-.015+my*.07;for(i=0;i<14;i++){var a=i/14*TAU;ir.push(ix+cos(a)*I,iy+sin(a)*I);pu.push(ix+cos(a)*I*.52*pu_,iy+sin(a)*I*.56*pu_)}
  L.ln(pr([x-w*.9,y+.0,x-w*.55,mn(y+h*.74,y+top-.03),x,y+top-.02,x+w*.55,mn(y+h*.74,y+top-.03),x+w*.9,y+.0]),OJO,1,{en:gs,sp:1});
  var RI=o.RI||CIA,cy=P(ix,iy)[1];L.poly(pr(ir),RI,function(X,Y){return Y<cy-.5?1:2},{en:gs});L.poly(pr(ir.map(function(v,i){return i%2?iy+(v-iy)*.78:ix+(v-ix)*.78})),RI,function(X,Y){return Y>cy+1?3:2},{en:gs});L.poly(pr(pu),BIG,0,{en:gs});q=P(ix-.055,iy+.065);L.rec(rd(q[0])-1,rd(q[1])-1,2,2,OJO,3,{en:gs});
  /* párpado grueso y pliegue */
  L.ln(pr([x-w-.03,y-.0,x-w*.6,mn(y+h*.84,y+top+.05),x,y+top+.07,x+w*.6,mn(y+h*.84,y+top+.05),x+w+.03,y-.0]),BIG,0,{sp:1,g:2,gx:0,li:-1});
  if(ap<.95)L.ln(pr([x-w*.7,y+h*.95,x,y+h*1.2,x+w*.7,y+h*.95]),R,2+b,en({sp:1}));L.ln(pr([x-w*.6,y-h*1.25,x+w*.1,y-h*1.5,x+w*.7,y-h*1.25]),R,2+b,en({sp:1}))});
 /* bigote de feriante: dos guías gruesas que se enroscan por fuera de los ojos */
 if(o.big!==0){var bg=g.bi||0,bd=g.bd||0;G.mb=[];[-1,1].forEach(function(s){var t=bg+bd*s,p=prT([.0,-.215,.06,.12,-.262,.095,.28,-.275,.1,.45,-.225+t*.02,.086,.61,-.135+t*.07,.064,.745,-.045+t*.15,.05,.81,.07+t*.22,.04,.765,.155+t*.24,.034,.68,.13+t*.2,.03],.13,s),g1=L.tubo(p,BIG,function(x,y,A){var v=luzN(A.nx,A.ny);return v>.45?4:v>-.05?3:v>-.6?2:1},{D:6,so:[1,2,1],li:0});G.mb.push(g1);
   /* hebras */
   L.ln(prT([.1,-.25,1,.3,-.262,1,.47,-.21+t*.02,1,.62,-.11+t*.08,1],.2,s).filter(function(v,i){return i%3!==2}),BIG,1,{en:g1,sp:1});L.ln(prT([.14,-.32,1,.3,-.35,1,.46,-.3,1],.16,s).filter(function(v,i){return i%3!==2}),BIG,1,{en:g1,sp:1})})}
 /* nariz: puente corto, bola que se sale de la tabla y dos aletas */
 if(o.nar!==0){var nz=o.nz||0,nb=P(.01,-.04,.28),na=r*.18;L.tubo(prT([0,.33,.045,0,.2,.06,.0,.06,.09],function(u,v){return .06+(.33-v)*.5}),R,function(x,y,A){return A.w<-.05?5:A.w<.5?4:3},{D:3,li:1,lr:R});
 [-1,1].forEach(function(s){var q=P(s*.135,-.1,.17);L.ell(q[0],q[1],r*.085,r*.075,R,s<0?4:2,{lr:R,li:1})});
 L.ell(nb[0],nb[1]+nz,na*1.05,na*.96,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.55?5:v>-.18?4:v>-.62?3:2},{lr:R,li:0,so:[1,2,1]});L.ell(nb[0]+na*.1,nb[1]+na*.16,na*.62,na*.5,ROS,3,{en:L.n-1});L.rec(rd(nb[0]-na*.5),rd(nb[1]-na*.56),2,2,R,5,{li:-1})}
 /* cejas: brochazo rojo con punta y hebras; actúan */
 [[-.37,.52,g.ci,-1],[.37,.52,g.cd,1]].forEach(function(E){var s=E[3],x=E[0],y=E[1]+E[2][0],a=E[2][1],ar=E[2][2]==null?.08:E[2][2],c=cos(a),n=sin(a);function R2(u,v){return[x+u*c-v*n,y+u*n+v*c]}
  var l=[].concat(R2(-s*.28,-.08),R2(-s*.25,.065),R2(-s*.02,.095+ar),R2(s*.2,.06+ar*.5),R2(s*.37,-.06),R2(s*.17,-.02+ar*.3),R2(0,-.035+ar*.6)),gb=L.poly(pr(sp(l,2,1,3),.1),ROJ,2+b,{so:[1,2,1]});
  L.poly(pr([].concat(R2(-s*.25,.0),R2(-s*.23,.055),R2(0,.085+ar),R2(s*.2,.045+ar*.5),R2(s*.0,.03+ar*.8)),.1),ROJ,3+b,{en:gb});
  [[-.17,.0],[-.03,.02],[.1,.01]].forEach(function(h){L.ln(pr([].concat(R2(s*h[0],h[1]-.03+ar*.6),R2(s*(h[0]+.09),h[1]+.05+ar*.7)),.1),ROJ,1,{en:gb})})});
 return G}
/* CANOTIER de paja: x,y centro del ala, a giro */
function canotier(L,x,y,a,k,b){var M=mco(x,y,a,k,1),g;b=b||0;function el(rx,ry,cy){var p=[];for(var i=0;i<30;i++){var t=i/30*TAU;p.push(cos(t)*rx,cy+sin(t)*ry)}return p}
 L.poly(M(el(24,6.4,1.6)),SOL,1,{});g=L.poly(M(el(24,6.4,0)),CRE,function(X,Y){var p=M.inv(X,Y);return p[0]<-6&&p[1]<1?4:p[0]>9?2:3},{li:-1});L.poly(M(el(18.4,4.2,.4)),CRE,2,{en:g});
 g=L.poly(M([-14,0,-13,-13,13,-13,14,0,8,2.6,0,3.4,-8,2.6]),CRE,function(X,Y){var p=M.inv(X,Y);return(p[0]<-3?4:p[0]<7?3:2)+b},{});
 L.poly(M([-14.4,-7,-14,0,-8,2.6,0,3.6,8,2.6,14,0,14.4,-7,8,-4.6,0,-3.6,-8,-4.6]),ROJ,function(X,Y){var p=M.inv(X,Y);return p[0]<-3?3:p[0]<7?2:1},{en:g});
 L.poly(M(el(13,3.4,-13)),CRE,function(X,Y){return 3},{lr:CRE,li:1});return M}
/* ═════════ 06 · ROPA Y MECANISMOS ═════════ */
function dA(a){return[sin(a),-cos(a)]}          /* rumbo medido desde arriba, positivo a la derecha */
function mas(p,d,l){return[p[0]+d[0]*l,p[1]+d[1]*l]}
function lado_(H,K,T){return(T[0]-H[0])*(K[1]-H[1])-(T[1]-H[1])*(K[0]-H[0])>0?1:-1}
/* espina: cadera, inclinación y curvatura por tramo → puntos y rumbo */
function espina(c,inc,cu,ls){var P=[[c[0],c[1],inc]],a=inc,p=c,i;for(i=0;i<ls.length;i++){p=mas(p,dA(a),ls[i]);a+=cu;P.push([p[0],p[1],a])}return P}
/* CHALECO de toldo: rayas que siguen la torsión del cuerpo, botones de latón, arrugas del lado que se dobla */
function chaleco(L,p,o){o=o||{};var T=tubT(p,6),n=o.n||7,tw=o.tw||0,b=o.b||0,C=o.C||ROJ,D=o.D||CRE;
 function th(A){return(Math.asin(cl(A.w,-1,1))/PI+.5)*n+tw*(A.u-.5)+(o.of||0)}
 var g=L.f(T.te,T.bb,function(x,y){T.te(x,y);return md(fl(th(A)),2)?D:C},function(x,y,A){var v=luzN(A.nx,A.ny),t=v>.4?4:v>-.24?3:v>-.64?2:1,q=md(th(A),1);if(md(fl(th(A)),2)===0&&t>3)t=3;if(q<.13&&t>1)t--;return t+b},{so:o.so});
 /* abertura y botones */
 if(o.fr!=null){var l=[],i;for(i=0;i<=8;i++){var q=enTubo(T,T.L*(.04+.9*i/8),o.fr);l.push(q[0],q[1])}L.ln(l,BIG,1,{en:g});for(i=0;i<(o.nb||4);i++){q=enTubo(T,T.L*(.16+.72*i/((o.nb||4)-1)),o.fr);L.rec(rd(q[0])-1,rd(q[1])-1,3,3,ORO,3,{en:g});L.pt(rd(q[0])-1,rd(q[1])-1,ORO,4,{en:g})}}
 (o.ar||[]).forEach(function(e){var a=enTubo(T,T.L*e[0],e[1]),c=enTubo(T,T.L*(e[0]+e[3]),e[2]);L.ln([a[0],a[1],c[0],c[1]],C,-1,{en:g,rel:1,mi:1})});
 return{T:T,g:g}}
/* faldón ondeado: cada raya termina en su lengüeta con vivo dorado. A→B orilla, l largo, sw vaivén */
function faldon(L,A1,B1,n,l,sw,o){o=o||{};var b=o.b||0,C=o.C||ROJ,D=o.D||CRE,d=[B1[0]-A1[0],B1[1]-A1[1]],W=Math.hypot(d[0],d[1])/n,u=N2(d[0],d[1]),v=[-u[1],u[0]],i,g=++L.n;
 for(i=0;i<n;i++){var c=[A1[0]+d[0]*(i+.5)/n,A1[1]+d[1]*(i+.5)/n],k=i/(n-1)*2-1,s=(sw||0)+k*(o.ab||.16),e=[v[0]*cos(s)-v[1]*sin(-s)*0+u[0]*sin(s),v[1]*cos(s)+u[1]*sin(s)],R=(i+(o.of||0))%2?D:C,le=l*(1-ab(k)*.18),p=[c[0]-u[0]*W*.52,c[1]-u[1]*W*.52,c[0]+u[0]*W*.52,c[1]+u[1]*W*.52,c[0]+u[0]*W*.5+e[0]*le*.62,c[1]+u[1]*W*.5+e[1]*le*.62,c[0]+e[0]*le,c[1]+e[1]*le,c[0]-u[0]*W*.5+e[0]*le*.62,c[1]-u[1]*W*.5+e[1]*le*.62];
  L.poly(p,R,(k<-.4?3:k<.5?2:1)+b+(R===D?1:0),{g:++L.n,so:o.so});L.ln([p[4],p[5],p[6],p[7],p[8],p[9]],ORO,k<.2?3:2,{})}
 L.tubo([A1[0],A1[1],1.5,(A1[0]+B1[0])/2+v[0]*1.5,(A1[1]+B1[1])/2+v[1]*1.5,1.6,B1[0],B1[1],1.4],ORO,function(x,y,A){return A.w<-.1?4:A.u>.7?2:3},{D:3})}
/* MANGA de camisa: globo de tela, liga roja y puño. S hombro, E codo */
function manga(L,S,E,r,b,o){o=o||{};b=b||0;var d=N2(E[0]-S[0],E[1]-S[1]),l=dist(S,E),m=[S[0]+d[0]*l*.42-d[1]*(o.cu||0),S[1]+d[1]*l*.42+d[0]*(o.cu||0)],li=.62,q=[S[0]+(E[0]-S[0])*li,S[1]+(E[1]-S[1])*li];
 var g=L.tubo([S[0],S[1],r*.92,m[0],m[1],r*1.22,q[0],q[1],r*.74,q[0]+(E[0]-q[0])*.55,q[1]+(E[1]-q[1])*.55,r*.92,E[0],E[1],r*.66],CRE,function(x,y,A){var v=luzN(A.nx,A.ny);return(v>.28?4:v>-.3?3:v>-.68?2:1)+b},{D:5,so:o.so});
 /* pliegues que nacen de la liga */
 [[-.55,.5],[.05,.36],[.55,.52]].forEach(function(e){var a=[q[0]-d[1]*r*.6*e[0],q[1]+d[0]*r*.6*e[0]],c=[a[0]-d[0]*l*e[1]*.62-d[1]*r*.5*e[0],a[1]-d[1]*l*e[1]*.62+d[0]*r*.5*e[0]];L.ln([a[0],a[1],c[0],c[1]],CRE,1+b,{en:g});var h=[a[0]+d[0]*l*.2-d[1]*r*.3*e[0],a[1]+d[1]*l*.2+d[0]*r*.3*e[0]];L.ln([a[0],a[1],h[0],h[1]],CRE,1+b,{en:g})});
 L.tubo([q[0]-d[1]*r*.86,q[1]+d[0]*r*.86,2,q[0]+d[1]*r*.86,q[1]-d[0]*r*.86,2],ROJ,function(x,y,A){return(A.u>.6?3:A.u>.25?2:1)+b},{D:1});return g}
/* moño de lunares: dos alas que se mueven y nudo */
function mono(L,x,y,a,k,R,al){var M=mco(x,y,a,k,1);al=al||0;[[-1,1],[1,1]].forEach(function(e){var s=e[0],M2=mco(x,y,a+s*al,k,1),g=L.poly(M2([s*2,-2.4,s*8,-7,s*15,-8.4,s*16.4,-1,s*15,7.6,s*8,6,s*2,2.4]),R,function(X,Y){var p=M2.inv(X,Y);return(s<0?p[1]<-1?4:3:p[1]<-2?3:2)},{so:[1,2,1]});L.poly(M2([s*2,-1,s*9,-1.6,s*13,1.6,s*8,3,s*2,2]),R,1,{en:g});L.pts(M2([s*11,-5,s*13.4,3.6]),R,4,{en:g})});L.poly(M([-3,-3.6,3,-3.6,3.6,3.4,-3.6,3.4]),R,function(X,Y){var p=M.inv(X,Y);return p[1]<-1?4:p[0]<1?3:2},{})}
/* colas de la levita: dos puntas largas con forro rayado. p=[x,y,…] eje, w ancho */
function cola_(L,p,w,b,vu){var n=p.length/2,T=[],i;for(i=0;i<n;i++)T.push(p[i*2],p[i*2+1],w*[.7,1,.86,.12][i]);var g=tuboR(L,T,function(x,y,A){return vu&&A.w*vu>.1?(md(A.s,12)<6?ROJ:CRE):PAN},function(x,y,A){var v=luzN(A.nx,A.ny);if(vu&&A.w*vu>.1)return 1+(md(A.s,12)<6?0:1)+b;return(v>.3?4:v>-.3?3:2)+b},{D:7});
 L.ln(p,PAN,1+b,{en:g,sp:1});return g}
/* RESORTE: hélice en zigzag; lo de atrás oscuro, lo de adelante con brillo */
function resorte(L,A1,B1,r,n,o){o=o||{};var d=N2(B1[0]-A1[0],B1[1]-A1[1]),l=dist(A1,B1),R=o.R||ACE,b=o.b||0,i,at0=[],fr=[];function P(u,s){var c=o.cu?sin(u*PI)*o.cu:0;return[A1[0]+d[0]*l*u-d[1]*(r*s+c),A1[1]+d[1]*l*u+d[0]*(r*s+c)]}
 for(i=0;i<n;i++){var a=P((i+.5)/n,1),q=P((i+1)/n,-1);L.tubo([a[0],a[1],(o.g||1.4)*.8,q[0],q[1],(o.g||1.4)*.8],R,1+b,{D:1})}
 for(i=0;i<n;i++){a=P(i/n,-1);q=P((i+.5)/n,1);L.tubo([a[0],a[1],o.g||1.4,q[0],q[1],o.g||1.4],R,function(x,y,A){return(A.w>.35?2:A.u<.35?5:A.u<.7?4:3)+b},{D:1})}}
/* BASTÓN de caramelo con pomo dorado. A→B */
function baston(L,A1,B1,b){b=b||0;tuboR(L,[A1[0],A1[1],2.3,B1[0],B1[1],2],function(x,y,A){return md(A.s+A.w*2.4,11)<5?ROJ:CRE},function(x,y,A){var v=luzN(A.nx,A.ny);return(v>.1?3:2)+b},{D:1});var d=N2(A1[0]-B1[0],A1[1]-B1[1]);
 L.ell(A1[0]+d[0]*3,A1[1]+d[1]*3,4.6,4.6,ORO,function(X,Y,A){var v=luzN(A.nx,A.ny);return(v>.5?4:v>-.2?3:2)+b},{});L.tubo([B1[0],B1[1],2.4,B1[0]-d[0]*4,B1[1]-d[1]*4,1.8],ACE,3+b,{D:1})}
/* GUANTE blanco. Muñeca en el origen, dedos hacia +x, pulgar hacia -y. tipo: agarra · abierta · senala · puno */
function guante(L,x,y,a,tipo,es,k,o){o=o||{};k=k||1;var M=mco(x,y,a,k,1),E=es||1,R=o.R||CRE,b=o.b||0;function m(p){var q=[];for(var i=0;i<p.length;i+=2)q.push(p[i],p[i+1]*E);return M(q)}
 function dedo(p,r){var q=m(p),t=[],n=q.length/2;for(var i=0;i<n;i++)t.push(q[i*2],q[i*2+1],(r-(i===n-1?.5:0))*k);L.tubo(t,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return(v>.3?4:v>-.34?3:2)+b},{g:++L.n})}
 function palma(p){var q=m(p),c=[0,0],n=q.length/2,i;for(i=0;i<n;i++){c[0]+=q[i*2]/n;c[1]+=q[i*2+1]/n}return L.cur(q,R,function(X,Y){var v=luzN((X-c[0])/(10*k),(Y-c[1])/(10*k));return(v>.24?4:v>-.46?3:2)+b},{D:5,so:o.so||null})}
 var P;
 if(tipo==="agarra"){P=palma([0,-7,7,-10,13,-9,15,0,13,9,6,9.6,0,6]);[[8.6,.96],[3.2,1],[-2.4,1],[-7.8,.9]].forEach(function(e){dedo([8,e[0]*.96,14.4,e[0],15.4,e[0]+.4],3*e[1])});dedo([3,-6,9,-12.6,16.4,-11],3.1)}
 else if(tipo==="puno"){P=palma([0,-7,7,-9,13,-8,14,0,12,8,6,9,0,6]);[[7.4,.96],[2.6,1],[-2.4,1],[-7,.9]].forEach(function(e){dedo([12,e[0],14.6,e[0]],3.1*e[1])});dedo([4,-6,11,-8,14,-3],3)}
 else if(tipo==="senala"){P=palma([0,-7,8,-8.6,13,-5,14,3,10,8,3,8,0,6]);dedo([12,-5,21,-6,30,-5],3);[[0,1],[4.4,.95],[8,.85]].forEach(function(e){dedo([8,e[0],15,e[0],11,e[0]+1.6],2.9*e[1])});dedo([4,-6.6,11,-11,18,-9],3)}
 else{var c=o.cur||0;dedo([10,7,19-c,13,26-c*4,15+c*2],2.7);dedo([13,3.6,24-c,6,32-c*5,6.4+c*2],3);dedo([13.6,-1.4,25-c,-2.4,34-c*5,-3.6+c*3],3.1);dedo([12.6,-6,23-c,-11,30.6-c*5,-14+c*4],3);P=palma([0,-6,8,-9.4,14,-7,16,0,14,6,8,9.6,0,6.4]);dedo([4,-6,8,-14,14,-20],3.2)}
 /* puño de la camisa con mancuernilla y dos costuras */
 var q=L.poly(m([-6,-7.4,2.6,-6.4,3.4,6.4,-6,7.4]),o.RP||CRE,function(X,Y){var p=M.inv(X,Y);return(p[0]<-3.4?4:p[1]*E<2?3:2)+b},{so:[1,2,1]});L.pts(m([-1.6,1,-1.6,0]),ORO,3,{en:q});
 if(tipo!=="agarra"){L.ln(m([5,-3.6,10,-2.6]),R,1+b,{en:P});L.ln(m([5,1.6,10,2]),R,1+b,{en:P})}return M}
/* banderín de feria: palito y triángulo de tela que ondea. a rumbo del palito, v viento */
function banderin(L,x,y,a,l,C,v,b,ph){b=b||0;var d=dA(a),t=mas([x,y],d,l),w=l*.95;barra(L,x,y,t[0],t[1],1,ORO,2+b,{});var e=[cos(v),sin(v)],o1=sin(ph)*1.4,o2=sin(ph-1.3)*1.8;L.poly([t[0],t[1],t[0]+e[0]*w*.5+o1*-e[1],t[1]+e[1]*w*.5+o1*e[0]+1,t[0]+e[0]*w+o2*-e[1],t[1]+e[1]*w+o2*e[0]+l*.3,t[0]+e[0]*w*.4+o1*-e[1]-d[0]*l*.55,t[1]+e[1]*w*.4+o1*e[0]-d[1]*l*.55,t[0]-d[0]*l*.62,t[1]-d[1]*l*.62],C,function(X,Y){return((X-t[0])*e[0]+(Y-t[1])*e[1]<w*.42?3:2)+b},{});L.pt(t[0],t[1]-1,ORO,4,{})}
/* ═════════ 07 · LA RUEDA ═════════ aro de madera pintada en perspectiva: canto con duelas, filo dorado a los dos lados y tableros alternados (liso, rombo, liso, flor)
   que viajan con el giro. o: R radio · w ancho · t medio grueso · n gajos · sp giro · a0,a1,dj tramo si está roto · b tono · RC pintura */
function tablero(k,pu,pv){/* dibujo pintado a mano dentro de cada gajo. regresa [rampa,tono] o null */
 var a=ab(pu),v=ab(pv);if(k%2)return null;var d=a*1.15+v*.92;return d<.34?[ORO,4]:d<.86?[k?CIA:ROS,2]:null}
function aroP(L,V,o){var R=o.R,w=o.w,t=o.t,n=o.n,sp=o.sp||0,c=V(0,0,0),b=o.b||0,g=++L.n,z,RC=o.RC||ARO,st=o.st||1.6;
 function luz(X,Y){return luzN((X-c[0])/R,(Y-c[1])/R)}
 for(z=-t;z<t;z+=st)anillo(L,V,z,R-w,R,z>t*.2&&z<t*.6?ORO:RC,function(X,Y,A){var s=md((A.a-sp)*n*2/TAU,1);if(s<.1)return 0;return(A.u>.5?(luz(X,Y)>.1?2:1):1)+(b<0?0:0)},{g:g,a0:o.a0,a1:o.a1,dj:o.dj,li:z===-t?0:-1});
 return anillo(L,V,t,R-w,R,function(X,Y,A){if(A.u>.8||A.u<.17)return ORO;var s=(A.a-sp)*n/TAU+99,k=md(fl(s),4),q=tablero(k,(md(s,1)-.5)*2*(R*TAU/n)/(w*1.0),(A.u-.485)/.315);return q?q[0]:k%2?(o.RC2||AZU):RC},
  function(X,Y,A){var l=luz(X,Y),s=(A.a-sp)*n/TAU+99,k=md(fl(s),4);if(A.u>.8)return(l>.25?4:l>-.35?3:2)+b;if(A.u<.17)return(l>.25?2:l>-.5?1:2)+b;var q=tablero(k,(md(s,1)-.5)*2*(R*TAU/n)/(w*1.0),(A.u-.485)/.315),f=md(s,1);
   if(q)return mx(1,q[1]+(l<-.4?-1:l>.35?1:0)+b);
   var ju=f<.06||f>.95?-1:0;/* junta entre tableros, y raspones que viajan pegados */
   var rs=vn((A.a-sp)*R*.13,A.u*2.2,5)>.8?-1:0;return mx(0,(l>.42?4:l>-.45?3:2)+ju+rs+b)},{g:++L.n,a0:o.a0,a1:o.a1,dj:o.dj,so:o.so,li:0})}
/* foquitos sobre el filo de adentro; los prendidos corren */
function luces(L,V,o){var i,n=o.nf||24,rr=o.rr||o.R-o.w*.5,sp=o.sp||0;for(i=0;i<n;i++){var a=(i+(o.de||0))/n*TAU+sp;if(o.a0!=null){var q=md(a-o.a0,TAU);if(q>o.a1-o.a0-.08||q<.08)continue}var p=V(cos(a)*rr,sin(a)*rr,o.t+1),on=o.on?o.on(i):md(i+(o.fa||0),3)!==0;foco(L,p[0],p[1],o.rf||1.7,on)}}
/* rosetón de lona: gajos rayados con orilla ondeada, como toldo visto de frente */
function roseton(L,V,z,r,n,sp,b,C){var iv=plano(V,z,r*1.3),bb=cj(circ(V,z,r*1.16)),c=V(0,0,z);b=b||0;function q(X,Y){var p=iv(X,Y),h=Math.hypot(p[0],p[1]),s=md((at(p[1],p[0])-sp)*n/TAU,n);return[h,s]}
 return L.f(function(X,Y){var p=q(X,Y);return p[0]<=r*(1+.13*sq2(1-Math.pow((md(p[1],1)-.5)*2,2)))},bb,function(X,Y){var p=q(X,Y);return p[0]>r*.94&&p[0]<r*1.02?ORO:md(fl(p[1]),2)?LOC:C||LON},function(X,Y){var p=q(X,Y),l=luzN((X-c[0])/r,(Y-c[1])/r),f=md(p[1],1);if(p[0]>r*.94&&p[0]<r*1.02)return 2+b;return mx(0,(l>.2?3:l>-.4?2:1)+(f<.14||p[0]>r?-1:0)+b)},{})}
/* rayo de fierro: viga con filo claro; en su tercio un ojo de pluma pintado con foco */
function rayoF(L,V,a,r0,r1,z,g1,b,o){o=o||{};var p=V(cos(a)*r0,sin(a)*r0,z),q=V(cos(a)*r1,sin(a)*r1,z);L.tubo([p[0],p[1],g1,q[0],q[1],g1*.8],ACE,luzB(b||0),{D:1,g:o.g});
 if(o.ojo){var i,m=[],rr=o.ojo,h=o.oh||7;for(i=0;i<14;i++){var t=i/14*TAU,u=cos(t)*h*1.35,v=sin(t)*h*(1-.28*cos(t));m.push(V(cos(a)*(rr+u)-sin(a)*v,sin(a)*(rr+u)+cos(a)*v,z+2))}function pl(k){var c=V(cos(a)*rr,sin(a)*rr,z+2),e=[];m.forEach(function(s){e.push(c[0]+(s[0]-c[0])*k,c[1]+(s[1]-c[1])*k)});return e}
  var R=o.R||CIA;L.poly(pl(1),ORO,function(X,Y){return 3+(b||0)},{});L.poly(pl(.78),R,2+(b||0),{li:-1});var c=V(cos(a)*rr,sin(a)*rr,z+2);foco(L,c[0],c[1],2.2,o.on)}}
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
/* gestos de la cara, absolutos */
var GS={venta:{ci:[0,-.08,.08],cd:[.05,.08,.1],oi:[1,.3,0,0,1],od:[.9,.3,0,0,1],b:[.5,1,0,0],bi:0},
 risa:{ci:[.03,.16,.07],cd:[.03,-.16,.07],oi:[1,0,0,1,1],od:[1,0,0,1,1],b:[1,1.15,0,0],bi:.7},
 carca:{ci:[-.02,-.28,.04],cd:[-.0,.24,.06],oi:[1,.2,.1,0,.62],od:[1,.2,.1,0,.62],b:[1.08,1.2,0,0],bi:.8},
 enojo:{ci:[-.08,-.4,0],cd:[-.08,.4,0],oi:[.85,.5,-.2,0,.7],od:[.8,.5,-.2,0,.7],b:[.75,.75,0,0],bi:-.2},
 aprieta:{ci:[-.12,-.34,-.02],cd:[-.12,.34,-.02],oi:[.5,.5,0,0,.8],od:[.5,.5,0,0,.8],b:[.34,.7,0,0],bi:.35},
 grito:{ci:[.07,-.2,.08],cd:[.07,.2,.08],oi:[1.05,.3,.1,0,.5],od:[1.05,.3,.1,0,.5],b:[1.12,.85,0,0],bi:.5},
 susto:{ci:[.1,.3,.1],cd:[.1,-.3,.1],oi:[1.05,0,0,0,.45],od:[1.05,0,0,0,.45],b:[.62,-.2,0,0],bi:-.5},
 dolor:{ci:[-.03,.26,0],cd:[-.03,-.26,0],oi:[1,0,0,3,1],od:[1,0,0,3,1],b:[.6,.1,0,0],bi:-.3},
 mareo:{ci:[.06,.32,.08],cd:[.02,-.2,.08],oi:[1,0,0,2,1],od:[1,0,0,2,1],b:[.56,.1,.5,0],bi:-1.1},
 dormido:{ci:[.04,.2,.05],cd:[.04,-.2,.05],oi:[1,0,0,4,1],od:[1,0,0,4,1],b:[.0,.8,0,0],bi:-.9},
 guino:{ci:[.05,.1,.1],cd:[-.06,.2,.02],oi:[1,.4,.1,0,1],od:[1,0,0,1,1],b:[.6,1.1,.25,0],bi:.3},
 duda:{ci:[.1,.1,.12],cd:[-.06,.3,0],oi:[1,.6,.2,0,.9],od:[.6,.6,.2,0,.9],b:[.2,.4,-.3,0],bi:-.2}};
function mezG(a,b,t){var g=mezcla(a,b,t);g.oi[3]=(t<.5?a:b).oi[3];g.od[3]=(t<.5?a:b).od[3];return g}
/* cara del cuadro f: cruza un cuadro al cambiar de gesto, parpadea (pe), mira (mi), y sube boca (bo) o cejas (ce) */
function cara_(P,f,vu){var n=P.length,a=P[f].g||P[f].g0||"venta",p=P[f>0?f-1:vu?n-1:0].g||P[f].g0||"venta",g=a===p?mezG(GS[a],GS[a],1):mezG(GS[p],GS[a],.62),c=P[f];["oi","od"].forEach(function(k,i){g[k]=g[k].slice();if(c.pe)g[k][0]*=1-(Array.isArray(c.pe)?c.pe[i]:c.pe);if(c.mi){g[k][1]+=c.mi[0];g[k][2]+=c.mi[1]}});if(c.bo){g.b=g.b.slice();g.b[0]=mx(0,g.b[0]+c.bo)}if(c.bl){g.b=g.b.slice();g.b[2]+=c.bl}if(c.ce){g.ci=[g.ci[0]+c.ce,g.ci[1],g.ci[2]];g.cd=[g.cd[0]+c.ce,g.cd[1],g.cd[2]]}g.es=c.es||0;return g}
/* arma la serie de un estado una sola vez: E.P poses por cuadro, E.F física */
/* lámina nueva; margen sólo lo usa la prueba de desborde */
var MG=TALLER.margen||0;function lamina(J){var L=new Lz(264+2*MG,232+2*MG);L.ox=MG+rd(J.ox||0);L.oy=MG+rd(J.oy||0);return L}
var SER={};
function series(k,st,n,pose,fis){var id=k+st;if(SER[id])return SER[id];var P=[],f;for(f=0;f<n;f++)P.push(pose(st,f,n));return SER[id]={P:P,F:fis(P,!!VU[st],st),n:n}}
/* ═════════ EFECTOS ═════════ */
/* barrido: cinta por donde de verdad pasó la pieza entre el cuadro anterior y éste. pos(u) → [x,y] en el cuadro fraccionario u */
function barrido(L,pos,f0,f1,w,C,o){o=o||{};var p=[],i,n=o.n||9;for(i=0;i<=n;i++){var u=i/n,q=pos(mz(f0,f1,u));p.push(q[0],q[1],mx(.6,w*Math.pow(u,1.15)*(1-.25*Math.pow(u,8))))}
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
/* arcos de luz que giran con la rueda: nacen en punta y engordan hacia donde va el giro */
function arcos(L,x,y,r,a,sy,n,sb){n=n||3;for(var i=0;i<n;i++){var a0=-a*1+i*TAU/n,p=[],k,C=[ORO,CIA,ROS,VER][i%4],R=r+(i%2)*7;for(k=0;k<=8;k++){var t=a0-1.15+k/8*1.15;p.push(x+cos(t)*R,y+sin(t)*R*(sy||1),mx(.4,2.7*Math.pow(k/8,1.2)*(k===8?.4:1)))}L.tubo(p,C,function(X,Y,A){return A.u>.6?4:A.u>.3?3:2},{fx:1,li:-1,D:3,sb:sb==null?1:sb})}}
/* polvareda: bolas planas que se abren a los lados y se deshacen. t 0..1 · w hasta dónde llega */
function nube(L,x,y,w,t,n,sb,R){n=n||5;R=R||POL;var e=1-Math.pow(1-t,2.2),i,s,l=[],k=w/34;for(s=-1;s<=1;s+=2)for(i=0;i<n;i++){if(t>.6&&hh(i,s+4,6)<.5)continue;var u=(i+.6)/n,X=x+s*w*u*(.35+e*.95),r=(8.5-u*4+hh(i,s+2,3)*2.4)*(t<.2?.7+t*1.5:t<.6?1.12-t*.7:1.5-t*1.25)*k,Y=y-r*.72-(hh(i,s+5,1)*5+5*(1-u))*e*(t>.6?2.4:1);if(t>.6)r*=.55+hh(i,s+6,2)*.8;if(r>2)l.push([X,Y,r])}
 l.forEach(function(e){L.ell(e[0],e[1],e[2]*1.2,e[2],R,1,{li:-1,sb:sb})});l.forEach(function(e){L.ell(e[0]-.6,e[1]-.8,e[2]*1.05,e[2]*.82,R,2,{li:-1,sb:sb})});l.forEach(function(e){L.ell(e[0]-e[2]*.28,e[1]-e[2]*.36,e[2]*.56,e[2]*.44,R,3,{li:-1,sb:sb})})}
/* foquito, estrella o canastilla que sale volando se dibujan con sus pinceles; confeti: papelitos planos */
function confeti(L,x,y,r,t,n,se){for(var i=0;i<n;i++){var a=hh(i,se,1)*TAU,v=r*(.3+hh(i,se,2)*.8),X=x+cos(a)*v*(1-Math.pow(1-t,2)),Y=y+sin(a)*v*.8*(1-Math.pow(1-t,2))+t*t*r*.5,g=sin(t*14+i*2)*2.2;if(t>.5+hh(i,se,4)*.5)continue;L.poly([X-2,Y-g,X+2,Y-g*.4,X+2,Y+g+1,X-2,Y+g*.4+1],[ROS,CIA,ORO,VER,VIO][i%5],3,{fx:1,li:-1})}}
/* ═════════ 09 · FASE 1 · EL QUE COBRA LOS BOLETOS ═════════ reverencia torcida: espalda en C, pierna estirada con la punta al cielo, garra que ofrece el boleto,
   bastón clavado atrás y la rueda a la espalda, ladeada, como cola de pavorreal. */
var N_G=8,TC=[ROS,CIA,NAR,VER,ROS,CIA,NAR,VER];
function base1(){return{ca:[96,161],inc:-.02,cu:.36,hd:[37,-5],hr:.2,hy:.44,hp:.06,cl:0,
 w1:[196,163],g1:-1.12,k1:1.34,ab:.4,cd1:1,
 w2:[46,146],a2:2.0,cn:[24,222],
 ru:[-22,-26],rr:-.2,ry:.6,rp:.1,sp:.37,
 p1:[90,212,0],p2:[157,209,-.44],vi:0,rb:0,rk:1,rc:[90,148],cf:0,sx:0,sy:0,sr:0,apa:0}}
/* controles → articulaciones */
function arma1(J){var S=espina(J.ca,J.inc,J.cu,[18,17,16,15,13]),ch=S[3],to=S[4],nk=S[5],d3=dA(ch[2]),n3=[-d3[1],d3[0]],Q={S:S};
 Q.nk=nk;Q.H=[nk[0]+J.hd[0],nk[1]+J.hd[1]];
 Q.s1=[to[0]+n3[0]*10-d3[0]*6,to[1]+n3[1]*10-d3[1]*6];Q.s2=[to[0]-n3[0]*9-d3[0]*9,to[1]-n3[1]*9-d3[1]*9];
 Q.w1=J.w1;Q.w2=J.w2;var d=dist(Q.s1,Q.w1);Q.e1=ik(Q.s1,Q.w1,42,mx(52,d-36),1);Q.e2=ik(Q.s2,Q.w2,43,47,1);
 Q.h1=[J.ca[0]-5,J.ca[1]+2];Q.h2=[J.ca[0]+6,J.ca[1]+3];Q.a1=[J.p1[0],J.p1[1]];Q.a2=[J.p2[0],J.p2[1]];Q.k1=ik(Q.h1,Q.a1,36,37,-1);Q.k2=ik(Q.h2,Q.a2,37,38,-1);
 Q.R=[ch[0]+J.ru[0],ch[1]+J.ru[1]];if(J.rb)Q.R=m2(Q.R,J.rc,J.rb);Q.V=camara({x:Q.R[0],y:Q.R[1],yaw:J.ry,pit:J.rp,rol:J.rr,k:J.rk,D:360});return Q}
var RU1={R:72,w:14,t:5,n:16,nf:16,rf:1.9};
function pinG(V,sp,i,n,R){var a=sp+i/n*TAU+PI/2;return V(cos(a)*R,sin(a)*R,1)}
var D1={};
function pose1(st,f,n){var K=D1[st]||{},c=K.k?claves(f,K.k):{},J;c=mezcla({},c||{},1);if(K.f)K.f(c,f,n,f/n*TAU);J=suma(base1(),c);for(var k in c)if(!(k in J))J[k]=c[k];J.Q=arma1(J);return J}
function fis1(P,vu,st){var F={g:[],co:[],bo:[]},i;for(i=0;i<N_G;i++){var X=[],Y=[],fx=[],fy=[];P.forEach(function(J){var p=pinG(J.Q.V,J.sp,i,N_G,RU1.R+2),q=pinG(J.Q.V,J.sp,i,N_G,RU1.R+12),d=N2(q[0]-p[0],q[1]-p[1]);X.push(p[0]);Y.push(p[1]);fx.push(d[0]*J.cf*8);fy.push(d[1]*J.cf*8)});F.g.push(pendulo(X,Y,{L:17,vu:vu,c:.2,fx:fx,fy:fy,lim:9,piso:223,lp:20}))}
 var hx=P.map(function(J){return J.ca[0]}),hy=P.map(function(J){return J.ca[1]}),vi=P.map(function(J){return J.vi*8});F.co=[pendulo(hx,hy,{L:26,vu:vu,c:.3,g:.32,fx:vi})];F.co.push(amort(F.co[0],vu,.5,.45));
 var wx=P.map(function(J){return J.w1[0]}),wy=P.map(function(J){return J.w1[1]});F.bo=[pendulo(wx,wy,{L:14,vu:vu,c:.26,g:.4,fx:vi})];F.bo.push(amort(F.bo[0],vu,.5,.4));F.bo.push(amort(F.bo[1],vu,.5,.4));
 var hr=P.map(function(J){return J.hr});F.hr=amort(hr,vu,.45,.5);F.vh=amort(P.map(function(J){return J.Q.H[1]}),vu,.4,.45);
 return F}
/* la rueda con su lona, ojos de pluma, focos, banderines y canastillas */
function rueda1(L,J,F,f,n){var V=J.Q.V,o=RU1,R=o.R,sp=J.sp,i,p;
 for(i=0;i<N_G;i++){var ab_=sp+i/N_G*TAU+PI/2+PI/N_G,b0=V(cos(ab_)*(R-1),sin(ab_)*(R-1),0),ou=V(cos(ab_)*(R+9),sin(ab_)*(R+9),0),aa=at(ou[0]-b0[0],-(ou[1]-b0[1]));if(cos(aa)>.62)banderin(L,b0[0],b0[1],aa,13,TC[(i*3+1)%8],PI-.25-J.vi*.5+.12*sin(f/n*TAU+i),-1,f/n*TAU*2+i*1.7)}
 for(i=0;i<16;i++){if(i%2===0)continue;var ar=sp+i/16*TAU+PI/2;rayoF(L,V,ar,26,R-o.w+1,-3,1.5,-2)}
 aroP(L,V,{R:R,w:o.w,t:o.t,n:o.n,sp:sp+PI/2-PI/16,b:0});
 roseton(L,V,-1,R*.4,16,sp,0);
 for(i=0;i<N_G;i++)rayoF(L,V,sp+i/N_G*TAU+PI/2,8,R-o.w+1,2,2.1,0,{ojo:R*.61,oh:7,R:TC[(i+1)%8],on:J.apa>(i+.5)/N_G?0:1});
 luces(L,V,{R:R,w:o.w,t:o.t,nf:o.nf,rf:o.rf,sp:sp+PI/2-PI/16,rr:R-o.w*.5,fa:J.fa==null?f:J.fa,on:J.apa?function(i){return J.apa<hh(i,3,7)&&md(i+f,3)!==0}:J.on});
 for(i=0;i<N_G;i++){p=pinG(V,sp,i,N_G,R+2);canasta(L,p[0],p[1]-1,-F.g[i][f],(.8+.06*(p[3]/J.rk-1)*8)*J.rk,TC[i],{b:-1})}
}
function fase1(st,f,n){var E=series("a",st,n,pose1,fis1),J=E.P[f],F=E.F,Q=J.Q,L=lamina(J),V=Q.V,S=Q.S,i,q,p,sp=J.sp,T;

 if(!J.fr&&J.rk>.3)rueda1(L,J,F,f,n);if(J.sinB){if(J.co)J.co.forEach(function(e){if(e[4]===0){L.tubo([e[0],e[1]+e[2],.6,e[0]+1,e[1]+e[2]*.4,2,e[0],e[1],3],FOC,function(x,y,A){return A.u>.6?4:3},{fx:1,li:-1});brillo(L,e[0],e[1],12,FOC)}else{estallido(L,e[0],e[1],e[2],e[3],[ROS,CIA,ORO][e[4]-1],e[5],e[4]+2)}});if(J.des)destello(L,J.Q.R[0],J.Q.R[1],J.des,J.des,11,f+3,SOL);if(J.nu!=null)nube(L,J.nx||J.Q.R[0],225,44,J.nu,6);return L}
 /* ── lo de atrás: bastón, brazo, colas, pierna de apoyo ── */
 q=dA(0);baston(L,mas(J.w2,N2(J.w2[0]-J.cn[0],J.w2[1]-J.cn[1]),15),J.cn,0);
 var h0=Q.h1,w=F.co[0][f]-.28+(J.cw||0),w2=F.co[1][f]*1.25-.5+(J.cw||0);[[1,-1,0,0],[0,0,-.16,3]].forEach(function(e){var a=w+e[2],b2=w2+e[2]*1.6,p0=[S[1][0]-7+e[3],S[1][1]+2],p1=[p0[0]+sin(a)*20,p0[1]+cos(a)*20],p2=[p1[0]+sin(b2)*22,p1[1]+cos(b2)*22],p3=[p2[0]+sin(b2*1.25-.1)*17,p2[1]+cos(b2*1.25-.1)*17];cola_(L,[].concat(p0,p1,p2,p3),8.5,e[1],e[0]?1:-1)});
 pierna(L,Q.h1,Q.k1,Q.a1,[8.5,6.6,5.4],-1);zapato(L,Q.a1[0],Q.a1[1],J.p1[2],1,-1,1);
 manga(L,Q.s2,Q.e2,8.6,-1,{cu:3});L.tubo([Q.e2[0],Q.e2[1],5.4,Q.w2[0],Q.w2[1],4.6],CRE,luzB(-1),{D:1});guante(L,Q.w2[0],Q.w2[1],J.a2,"puno",1,.86,{b:-1+1});
 /* ── pierna estirada ── */
 pierna(L,Q.h2,Q.k2,Q.a2,[9,6.8,5.4],0,{so:[2,2,1]});zapato(L,Q.a2[0],Q.a2[1],J.p2[2],1.08,0,1);
 /* ── chaleco ── */
 L.ell(J.ca[0],J.ca[1]+1,11.5,8,PAN,function(x,y,A){return luzN(A.nx,A.ny)>0?3:2},{});
 var tp=[S[0][0],S[0][1]-1,11.4,S[1][0],S[1][1],9.8,S[2][0]+1,S[2][1],12.4,S[3][0],S[3][1]+1,15.6,S[4][0],S[4][1],13.6,mz(S[4][0],S[5][0],.6),mz(S[4][1],S[5][1],.6),8.6];
 var CH=chaleco(L,tp,{tw:.9,fr:.42,nb:4,ar:[[.3,.98,.4,-.03],[.38,.98,.35,.0],[.46,.98,.5,.04]],so:[2,2,1]});
 var d0=dA(S[0][2]),n0=[-d0[1],d0[0]];faldon(L,[S[0][0]-n0[0]*12.6,S[0][1]-n0[1]*12.6-1],[S[0][0]+n0[0]*12.6,S[0][1]+n0[1]*12.6-1],7,11,F.co[0][f]*.35,{});
 /* arnés de la rueda */
 T=CH.T;[[.94,-.7,.2,.9],[.86,.75,.42,-.9]].forEach(function(e){var a=enTubo(T,T.L*e[0],e[1]),c=enTubo(T,T.L*e[2],e[3]),m=enTubo(T,T.L*(e[0]+e[2])/2,(e[1]+e[3])/2+.12);L.tubo([a[0],a[1],1.7,m[0],m[1],1.7,c[0],c[1],1.7],BIG,function(x,y,A){return A.w<0?4:3},{en:CH.g,D:4})});
 q=enTubo(T,T.L*.62,-.02);L.ell(q[0],q[1],3.6,3.6,ORO,function(x,y,A){return luzN(A.nx,A.ny)>.1?4:2},{});L.ell(q[0],q[1],1.5,1.5,BIG,1,{li:-1});
 /* cuello: poste de carrusel */
 cableA(L,[S[4][0]+2,S[4][1]-1,4.6,Q.nk[0],Q.nk[1],4.6,mz(Q.nk[0],Q.H[0],.62),mz(Q.nk[1],Q.H[1],.62),4.4],0,{R:ORO});
 /* ── brazo que ofrece ── */
 manga(L,Q.s1,Q.e1,10.6,0,{so:[2,3,1],cu:-2});
 var u1=N2(Q.w1[0]-Q.e1[0],Q.w1[1]-Q.e1[1]);telesc(L,mas(Q.e1,u1,2),Q.w1,5.6,3.6,3,{so:[1,2,1]});gozne(L,Q.e1[0],Q.e1[1],6.4,ORO,{});
 /* moño y cabeza */
 q=dA(S[5][2]);mono(L,Q.nk[0]+2,Q.nk[1]+5,S[5][2]-PI/2+.25+J.hr*.4,1.05,CIA,.12*sin(f/n*TAU));
 var g=cara_(E.P,f,VU[st]),rv=cl((J.hr-F.hr[f])*3.2,-1.2,1.2);
 if(J.gd)garra1(L,J,F,f);
 var G=sol(L,{x:Q.H[0],y:Q.H[1],r:33,yaw:J.hy,pit:J.hp,rol:-J.hr,ra:J.ra||0,rv:-rv,g:g,sinr:function(a){return ab(md(a-PI/2-.22+PI,TAU)-PI)<.3}});
 /* sombrero */
 var hv=cl((F.vh[f]-Q.H[1])*.16,-3,5),hc=G.V((J.sx||0)-2,33*.92+hv+(J.sy||0),6);canotier(L,hc[0],hc[1],J.hr-.12+(J.sr||0)-rv*.1,1.08,0);
 if(J.es_)barrido(L,function(u){var q=pose1(st,u,n);return mas(q.w1,[-sin(q.g1),cos(q.g1)],34*q.k1)},f-1.15,f-.05,13,ROS,{sb:0});
 if(J.carga)carga(L,J.w1[0]-sin(J.g1)*22,J.w1[1]+cos(J.g1)*22,42,J.carga,CIA,11,f);
 var im=mas(J.w1,[-sin(J.g1),cos(J.g1)],42*J.k1);im[1]=mn(im[1],220);if(J.go===1)golpe(L,mn(im[0],226),mn(im[1],212),34,20,FOC,3);
 /* ── garra con boleto ── */
 if(!J.gd)garra1(L,J,F,f);
 if(J.go){chispas(L,im[0],im[1],44,[0,.22,.5,.8][J.go],J.go===3?8:13,5);nube(L,mn(im[0],222),225,34,[0,.12,.45,.8][J.go],5)}
 if(J.er)barrido(L,function(u){var q=pose1(st,u,n).Q.R;return[q[0]+30,q[1]-26]},f-1.1,f-.05,17,VIO,{sb:1});if(J.fr)rueda1(L,J,F,f,n);if(J.nu!=null)nube(L,J.nx||J.Q.R[0],225,J.nw||46,J.nu,6);if(J.gp)golpe(L,J.nx||J.Q.R[0],218,48,13,FOC,4);if(J.ch!=null)chispas(L,J.nx||J.Q.R[0],218,60,J.ch,16,7);if(J.lu!=null)lluvia1(L,J,f);
 neon(L,[[120,20,264,150]],NEO,8,{co:.42,ai:9});neon(L,[[0,150,264,232]],NEC,5,{co:.46,ai:9});
 return L}
/* especial: la rueda avienta foquitos y chispas en espiral */
function lluvia1(L,J,f){var c=J.Q.R,i,o={fx:1,li:-1};arcos(L,c[0],c[1],86,J.sp,.96);for(i=0;i<20;i++){var u=md(J.lu+i*.379,1),a=i*2.399+u*1.7-f*.25,r=58+u*70,x=c[0]+cos(a)*r,y=c[1]+sin(a)*r*.94,b=a+1.75-u*.5,l=(27-u*12);if(y<11||x<11||x>253)continue;if(i%3===0){foco(L,x,y,4.4*(1.1-u*.45),1);continue}
  L.tubo([x-cos(b)*l,y-sin(b)*l,.5,x-cos(b)*l*.4,y-sin(b)*l*.4,2.1*(1.2-u*.5),x,y,3.2*(1.15-u*.5)],[ROS,CIA,VER,ORO,NAR][i%5],function(X,Y,A){return A.u>.7?4:A.u>.35?3:2},o)}}
function garra1(L,J,F,f){var a=J.g1,k=J.k1,w=J.w1,u=[-sin(a),cos(a)],t=mas(w,u,40*k),b=F.bo;
 canasta(L,w[0],w[1],a,k,ROS,{garra:J.ab,on:1});if(J.tk===0)return;
 /* boleto de muestra entre las uñas y la tira que le sigue, ondeando */
 var ga=a+.5+b[0][f]*.25,M=mco(t[0],t[1],ga,1.45,1),p=M([-1,4]),i,x=p[0],y=p[1],q=[x,y],h=ga;[0,1,2].forEach(function(i){h=mz(h,b[i][f]*(1.1+i*.35)+(i===1?-.75:i===2?.55:-.1),.62);x+=sin(h)*10.5;y+=cos(h)*10.5;q.push(x,y)});tira(L,q,4.8,ORO);boleto(L,t[0],t[1],ga,1.45,ORO)}
/* ═════════ 09b · FASE 1 EN MOVIMIENTO ═════════ */
/* cuánto sube el tobillo para que la suela girada no se entierre */
function suela(g,k){k=k||1;return(mx(26*sin(g)+11*cos(g),-7*sin(g)+12.4*cos(g))-12)*k}
/* un paso de carrera: apoyo que jala hacia atrás, se despega y alza en arco. p 0..1 · a zancada, h alza, q fracción de apoyo → [dx,dy,giro] */
function paso(p,a,h,q){q=q||.42;var u=md(p,1),t;var g;if(u<q){t=u/q;g=mz(-.42,0,mn(1,t*3.4))+mx(0,t-.62)*2.1;return[mz(a,-a*.92,t),-mx(0,suela(g)),g]}t=(u-q)/(1-q);var e=t*t*(3-2*t);g=mz(.95,-.42,Math.pow(t,.8));return[mz(-a*.92,a,e),-mx(mx(0,suela(g)),sin(Math.pow(t,.72)*PI)*h*(1-.25*t)),g]}
var ANT1={ca:[2,6],inc:-.2,cu:-.07,hd:[-17,6],hr:-.42,hy:-.06,w1:[-40,-106],g1:-1.5,k1:-.24,ab:.5,l1:0,w2:[2,-3],cn:[2,0],rr:-.1,ru:[3,3],sp:-.3,p2:[-18,-12,.12],g:"aprieta"};
var GOL1={ca:[3,9],inc:.4,cu:-.07,hd:[1,7],hr:.16,hy:.05,w1:[9,-11],g1:.6,k1:.32,ab:.12,w2:[-5,-36],cn:[-9,-58],a2:.5,rr:.24,ru:[3,-3],sp:.34,p1:[-14,-3,.5],p2:[5,3,.44],g:"grito"};
D1.idle={f:function(c,f,n,w){var b=sin(w),d=sin(w-.9);c.ca=[.8*sin(w-.4)+.8*sin(.4),1.5*(1-cos(w))*.5];c.cu=.022*b;c.inc=-.014*b;c.hd=[1.2*d+1.2*sin(.9),1.6*sin(w-.6)+1.6*sin(.6)];c.hr=.055*sin(w-1.1)+.055*sin(1.1);c.hy=.05*sin(w-.5)+.05*sin(.5);
  c.w1=[2.4*sin(w-.7)+2.4*sin(.7),-2.6*b];c.g1=.07*sin(w-1.2)+.07*sin(1.2);c.ab=[0,.12,.3,.36,.1,-.16,-.1,.16,.34,.2,.04,0][f];c.rr=.05*sin(w-1.4)+.05*sin(1.4);c.sp=.09*sin(w-1)+.09*sin(1);
  c.p2=[0,0,[0,0,0,0,0,0,0,.16,.2,.03,.17,.06][f]];c.pe=[0,0,0,0,0,.55,1,.4,0,0,0,0][f];c.mi=[[0,0],[0,0],[.1,.1],[.5,.6],[.6,.8],[.5,.7],[0,0],[-.2,-.1],[-.2,-.1],[-.1,0],[0,0],[0,0]][f];c.ce=[0,0,0,-.02,-.03,0,.0,.06,.09,.06,.02,0][f];c.bl=[0,0,0,0,0,0,0,.1,.16,.1,0,0][f]}};
D1.run={f:function(c,f,n,w){var a=paso(f/n+.0,41,27),b=paso(f/n+.5,41,27),z=cos(w*2-1.05),v=sin(w*2-1.05),k=cos(w);c.p1=[a[0]+16,a[1],a[2]];c.p2=[b[0]-48,b[1]+3,b[2]+.44];c.ca=[2+2*v,-3+5*z];c.inc=.3+.07*cos(w*2-1.9);c.cu=-.15+.04*cos(w*2-2.4);c.hd=[-6+3*cos(w*2-2.6),-1+3.4*cos(w*2-2.2)];c.hr=.0+.1*cos(w*2-2.7);c.hy=.12+.1*k;
  c.w1=[-21+16*k,-22+7*cos(w*2-1.9)-6*k];c.g1=-.12-.26*k+.08*sin(w*2);c.ab=.05+.24*sin(w*2-1);c.w2=[7-19*k,-16+9*k];c.cn=[13-27*k,-10+14*k];c.a2=.1-.5*k;c.rr=.08+.11*cos(w*2-2.5);c.ru=[2+2*cos(w*2-2.4),7+2.6*cos(w*2-2)];c.sp=-f/n*PI;c.vi=1.3;c.mi=[.25,.05];c.bo=.3+.2*z}};
D1.tele={k:[[0,{}],[3,ANT1,"io"],[7,ANT1]],f:function(c,f,n){if(f>2){var t=tiembla(f,1.4);c.w1=[c.w1[0]+t[0]*1.6,c.w1[1]+t[1]*1.6];c.hd=[c.hd[0]+t[0]*.7,c.hd[1]];c.ca=[c.ca[0]+t[1]*.4,c.ca[1]];c.sp-=(f-3)*.12;c.ab+=f%2?.3:0;c.carga=(f%4)/4+.05}}};
D1.ata={k:[[0,{}],[2,ANT1,"o"],[3,{ca:[-2,0],inc:.02,cu:.0,hd:[-8,-4],hr:-.2,w1:[6,-98],g1:-.72,k1:-.06,ab:.95,w2:[0,-10],cn:[-4,-14],rr:-.14,sp:-.1,p1:[-6,0,.1],p2:[4,-12,.1],g:"grito"},"l"],[4,{ca:[4,4],inc:.28,cu:-.03,hd:[3,0],hr:.06,w1:[6,-64],g1:.1,k1:.06,ab:.7,w2:[-5,-26],cn:[-12,-42],a2:.3,rr:.0,sp:.14,p1:[-13,-2,.4],p2:[5,0,.2],g:"grito"},"l"],[5,GOL1,"i"],[6.3,suma(GOL1,{w1:[-1,1],hd:[1,2],ca:[1,1]})],[8,{ca:[3,4],inc:.1,hd:[-3,4],hr:.05,w1:[-6,-22],g1:.12,k1:.0,ab:-.15,w2:[-4,-18],cn:[-7,-26],p1:[-7,0,.1],p2:[8,2,.32],rr:.12,sp:.1,g:"aprieta"},"o"],[9.6,{ca:[-4,-2],inc:-.05,hd:[-4,-3],hr:-.07,w1:[-5,4],g1:-.08,ab:.1,rr:-.05,sp:-.04}],[11.6,{}]],
 f:function(c,f){if(f===5||f===6){var t=tiembla(f,1);c.w1=[c.w1[0]+t[0],c.w1[1]+t[1]*.5]}c.tk=f>=2&&f<=9?0:1;c.go=f===5?1:f===6?2:f===7?3:0;c.es_=f===3||f===4||f===5}};
/* resto de la fase 1 */
var BB1=base1();function AB1(o){return dif(BB1,o)}
/* guillotina: se quita la rueda de la espalda, la pasa por encima y la deja caer de canto */
D1.atb={k:[[0,{}],[2.2,AB1({ca:[92,172],inc:-.16,cu:.34,hd:[27,4],hr:-.1,w1:[112,34],g1:.35,k1:1.1,ab:.5,w2:[52,120],cn:[20,166],a2:1.6,rb:.3,rc:[86,74],rr:.12,ry:.7,sp:-.3,p2:[146,211,-.1],g:"aprieta"}),"o"],[3.4,AB1({ca:[100,152],inc:.0,cu:.16,hd:[24,-16],hr:-.24,w1:[166,16],g1:.1,k1:1.12,ab:.2,w2:[44,104],cn:[16,150],a2:1.4,rb:1,rc:[150,86],rr:-.2,ry:1.0,sp:.3,p1:[84,208,.3],p2:[140,203,-.2],g:"grito"}),"l"],[5,AB1({ca:[84,166],inc:.16,cu:.32,hd:[27,-5],hr:.12,hy:.52,w1:[196,26],g1:.05,k1:1.2,ab:.12,w2:[36,112],cn:[12,160],a2:1.2,rb:1,rc:[202,147],rr:-.05,ry:1.18,sp:1.5,p1:[72,209,.3],p2:[138,212,0],g:"carca"}),"i"],[6,AB1({ca:[85,163],inc:.12,cu:.3,hd:[27,-7],hr:.06,hy:.52,w1:[197,14],g1:.05,k1:1.2,ab:.12,w2:[36,108],cn:[12,156],a2:1.2,rb:1,rc:[203,136],rr:.1,ry:1.12,sp:1.6,p1:[72,209,.3],p2:[138,212,0],g:"carca"})],[7,AB1({ca:[85,167],inc:.16,cu:.32,hd:[27,-4],hr:.1,hy:.5,w1:[196,25],g1:.05,k1:1.2,ab:.12,w2:[38,114],cn:[13,164],a2:1.3,rb:1,rc:[202,147],rr:.02,ry:1.15,sp:1.7,p1:[74,210,.2],p2:[138,212,0],g:"risa"})],[8.8,AB1({ca:[94,160],inc:-.06,cu:.2,hd:[26,-10],hr:-.12,w1:[160,22],g1:.2,k1:1.16,ab:.2,w2:[44,120],cn:[18,180],a2:1.6,rb:.9,rc:[150,96],rr:.05,ry:.95,sp:1.2,p1:[86,212,0],p2:[146,211,-.2],g:"aprieta"}),"io"],[10.3,{ca:[-3,4],inc:-.06,cu:.03,hd:[-5,4],hr:-.08,w1:[-14,-26],g1:.1,ab:.1,rr:.1,sp:.4,ru:[-1,3]}],[11.8,{}]],
 f:function(c,f){c.fr=f>=5&&f<=8;c.gd=f<=4||f>=9;c.er=f===4||f===5;c.tk=f>=1&&f<=10?0:1;if(f===5){c.nu=.12;c.gp=1;c.ch=.18}if(f===6){c.nu=.42;c.ch=.45}if(f===7){c.nu=.72;c.ch=.75}if(f>=5&&f<=7){c.nx=200;c.nw=44;c.raj=1}c.es_=0;c.ba=f===4||f===5}};
/* especial de showman: se para de puntas, abre los brazos y la rueda gira como fuego artificial */
D1.esp=(function(){var P=AB1({ca:[112,162],inc:-.1,cu:.05,hd:[12,-23],hr:-.08,hy:.2,hp:.0,w1:[196,96],g1:-2.32,k1:1.12,ab:1,w2:[42,106],cn:[16,68],a2:3.7,ru:[-3,3],rr:-.06,ry:.26,rp:.04,p1:[94,207,.32],p2:[134,208,.2],g:"risa"});return{k:[[0,{}],[1.7,AB1({ca:[98,174],inc:.12,cu:.42,hd:[26,6],hr:.16,w1:[172,160],g1:.3,k1:1.2,ab:0,w2:[78,160],cn:[52,220],a2:1.4,rr:-.3,sp:-.2,p2:[142,212,0],g:"aprieta"}),"o"],[3.7,P,"x"],[8.4,P],[10,AB1({ca:[96,168],inc:.02,cu:.36,hd:[34,0],hr:.22,w1:[190,162],g1:-1,ab:.2,w2:[48,150],cn:[25,222],rr:-.22,p2:[154,210,-.3]}),"io"],[11.8,{}]],
 f:function(c,f){c.tk=f>=1&&f<=9?0:1;c.sp=[0,-.15,-.3,.2,1.4566,2.7133,3.97,5.2266,6.4832,7.3,7.75,7.854][f];if(f===11)c.sp=PI*2.5-.03;if(f>=3&&f<=9){c.cf=f>=4&&f<=8?.8:.4}if(f>=4&&f<=8){var u=(f-4)/5*TAU;c.lu=(f-4)/5;c.ca=[c.ca[0]+1.5*sin(u),c.ca[1]+1.6*cos(u)];c.hd=[c.hd[0]+1.4*sin(u-1),c.hd[1]+1.6*cos(u-.8)];c.hr+=.05*sin(u-1);c.w1=[c.w1[0]+2*cos(u),c.w1[1]+3*sin(u)];c.w2=[c.w2[0]-2*cos(u),c.w2[1]-3*sin(u)];c.cn=[c.cn[0]-3*cos(u),c.cn[1]-5*sin(u)];c.bo=.1*sin(u);c.fa=f*2}}}})();
/* cansado: colgado del bastón, mareado; los focos se apagan de a poco */
D1.tired=(function(){var P=AB1({ca:[104,176],inc:.18,cu:.36,hd:[27,20],hr:.42,hy:.3,hp:.25,w1:[196,192],g1:-1.5,k1:1.26,ab:.85,w2:[62,152],cn:[44,222],a2:1.7,ru:[-24,-14],rr:.2,ry:.7,sp:.1,p1:[84,212,0],p2:[146,212,.02],sx:5,sy:-3,sr:.3,g:"mareo"});return{f:function(c,f,n,w){for(var k in P)c[k]=Array.isArray(P[k])?P[k].slice():P[k];var s=sin(w),d=sin(w-.8);c.ca[1]+=2.2*s;c.ca[0]+=2*sin(w-.5);c.cu+=.03*s;c.hd[0]+=4*sin(w-.9);c.hd[1]+=2.6*cos(w-.9);c.hr+=.09*sin(w-1.2);c.w1[0]+=1.5*d;c.g1+=.03*d;c.ab+=.1*s;c.rr+=.05*sin(w-1.3);c.sp+=.08*sin(w-1);c.sr+=.06*sin(w-1.8);c.es=f/n*2;c.apa=.3+.45*(f/n);c.tk=0;c.bo=.12*s}}})();
D1.hit={k:[[-1,{}],[0,AB1({ca:[96,166],inc:-.32,cu:.22,hd:[24,-8],hr:-.5,hy:.2,w1:[180,106],g1:-2,k1:1.24,ab:1,w2:[44,130],cn:[18,196],a2:1.6,ru:[-9,-22],rr:.08,sp:-.2,p2:[146,197,-.6],sy:16,sx:-8,sr:-.5,g:"dolor"})],[1,AB1({ca:[94,168],inc:-.36,cu:.24,hd:[22,-4],hr:-.54,hy:.2,w1:[176,114],g1:-1.8,k1:1.24,ab:.9,w2:[43,132],cn:[17,198],a2:1.6,ru:[-6,-22],rr:.1,sp:-.26,p2:[146,199,-.6],sy:22,sx:-12,sr:-.7,g:"dolor"})],[2.3,AB1({ca:[92,165],inc:-.08,cu:.33,hd:[33,-1],hr:.1,w1:[188,158],ab:.3,rr:-.1,p2:[154,209,-.4],sy:6,sr:-.1,g:"aprieta"}),"io"],[3.8,{}]],f:function(c,f){c.tk=f<3?0:1}};
/* burla: te ofrece el boleto, te lo quita y se ríe */
D1.burla={k:[[0,{}],[2.2,{ca:[5,4],inc:.08,hd:[4,6],hr:.08,w1:[1,-6],g1:-.08,k1:.06,ab:-.1,g:"venta"}],[3,{ca:[5,4],inc:.08,hd:[4,6],hr:.12,w1:[0,-5],g1:-.08,k1:.06,ab:-.1,ce:.08,g:"venta"}],[4.4,AB1({ca:[96,164],inc:-.24,cu:.26,hd:[27,-14],hr:-.2,hy:.4,w1:[166,64],g1:-2.5,k1:1.14,ab:.1,w2:[88,150],cn:[60,216],a2:.4,rr:-.05,p2:[148,209,-.2],g:"guino"}),"x"],[5.2,AB1({ca:[97,165],inc:-.22,cu:.26,hd:[27,-13],hr:-.16,hy:.4,w1:[168,66],g1:-2.45,k1:1.14,ab:.1,w2:[90,150],cn:[60,216],a2:.4,rr:-.05,p2:[148,209,-.2],g:"guino"})],[9.8,AB1({ca:[97,166],inc:-.2,cu:.26,hd:[27,-12],hr:-.12,hy:.36,w1:[168,68],g1:-2.4,k1:1.14,ab:.1,w2:[92,150],cn:[62,217],a2:.4,rr:-.05,p2:[148,209,-.2],g:"risa"})],[11.7,{},"io"]],
 f:function(c,f){if(f>=6&&f<=9){var b=f%2?1:-1;c.ca[1]+=b*2;c.hd[1]+=-b*2.4;c.hr+=b*.07;c.cu-=b*.02;c.w1[0]+=b*4;c.g1+=b*.16;c.sy+=b>0?3:0;c.bo=b*.14;c.rr+=b*.03}}};
/* llega: la rueda entra rodando sola, frena, y el animador brota de atrás como muñeco de caja */
D1.entra={f:function(c,f,n){function pon(o){o=AB1(o);for(var k in o)c[k]=o[k]}
  if(f<=4){var q=[{co:[[96,150,60,0,0]],rk:.06},{co:[[96,104,44,.12,1,13],[96,104,26,.1,3,9]],rk:.06,des:30},{co:[[96,104,84,.5,2,15],[96,104,62,.4,1,11]],rk:.56,ry:.95,rr:.5,rc:[96,104],sp:0,cf:1.4},{co:[[96,108,104,.78,3,14]],rk:.94,ry:.2,rr:.1,rc:[104,118],sp:.9,cf:1.5},{rk:1,ry:.7,rr:-.24,rc:[94,146],sp:1.5,cf:.2,nu:.14}][f];q.rb=1;if(!q.rc)q.rc=[96,104];pon(q);c.co=q.co;c.nu=q.nu;c.des=q.des;c.sinB=1;return}
  if(f===5)pon({rb:1,rc:[92,144],rr:-.02,sp:1.65,ca:[112,176],inc:-.24,cu:.02,hd:[6,-34],hr:-.22,hy:.2,w1:[176,96],g1:-2.4,k1:1.0,ab:1,w2:[48,96],cn:[22,56],a2:3.6,p1:[98,209,.2],p2:[132,209,.1],sy:300,g:"carca"});
  if(f===6)pon({rb:1,rc:[90,124],rr:-.12,sp:1.78,ca:[110,148],inc:-.06,cu:.08,hd:[10,-30],hr:-.1,hy:.24,w1:[196,84],g1:-2.4,k1:1.12,ab:1,w2:[38,92],cn:[14,54],a2:3.6,p1:[92,196,.7],p2:[146,192,.2],sy:300,g:"risa"});
  if(f===7)pon({rb:.6,rc:[90,108],rr:-.16,sp:1.9,ca:[106,148],inc:.04,cu:.16,hd:[18,-22],hr:.0,w1:[200,92],g1:-2,k1:1.2,ab:.9,w2:[36,104],cn:[12,70],a2:3,p1:[88,196,.6],p2:[152,194,-.1],sy:300,g:"risa"});
  if(f===8)pon({ca:[100,176],inc:.14,cu:.4,hd:[32,8],hr:.3,w1:[192,176],g1:-.7,k1:1.3,ab:.2,w2:[50,156],cn:[26,222],rr:-.32,p1:[86,212,0],p2:[150,212,0],sy:30,sr:-.3,sp:1.95,g:"aprieta"});
  if(f===9)pon({ca:[97,168],inc:.04,cu:.39,hd:[36,2],hr:.28,w1:[196,170],g1:-.98,ab:.1,rr:-.26,p2:[156,211,-.2],sy:-4,sr:.1,sp:1.96,g:"venta"});
  if(f===10)pon({ca:[95,158],inc:-.06,cu:.34,hd:[36,-9],hr:.14,w1:[197,156],g1:-1.2,ab:.5,rr:-.16,p2:[157,207,-.52],sy:3,sp:1.95,g:"venta"});
  if(f===11)pon({ca:[96,162],inc:-.01,cu:.37,hd:[37,-3],hr:.23,w1:[195,165],g1:-1.08,ab:.36,rr:-.22,sp:1.942,g:"guino"});if(f===12)pon({ca:[96,160.4],hr:.19,sp:1.942,g:"guino"});if(f===13)pon({sp:1.9408});
  c.tk=f<10?0:1;if(f===8)c.nu=.15;if(f===9)c.nu=.5;if(f===10)c.nu=.82;c.nx=118}};
/* derrota: se marea, la rueda se le suelta y acaba sentado recargado en ella; todavía te ofrece su último boleto */
D1.ko={f:function(c,f){function pon(o){o=AB1(o);for(var k in o)c[k]=o[k]}
  if(f===0)pon({ca:[96,166],inc:-.32,cu:.22,hd:[24,-8],hr:-.5,hy:.2,w1:[180,106],g1:-2,ab:1,w2:[44,130],cn:[18,196],a2:1.6,ru:[-14,-22],rr:.08,p2:[146,197,-.6],sy:16,sx:-8,sr:-.5,g:"dolor"});
  if(f===1)pon({ca:[104,168],inc:.2,cu:.4,hd:[34,10],hr:.46,hy:.3,w1:[190,186],g1:-1.2,ab:.7,w2:[60,150],cn:[40,222],a2:1.8,rr:-.34,p2:[150,212,0],p1:[92,212,0],sx:4,sr:.2,g:"mareo",es:.2});
  if(f===2)pon({ca:[100,166],ru:[-18,-24],inc:-.2,cu:.24,hd:[27,-4],hr:-.24,hy:.2,w1:[176,150],g1:-1.6,ab:.8,w2:[46,128],cn:[28,206],a2:1.8,rr:.12,p2:[142,208,.1],p1:[82,212,0],sx:-3,sr:-.2,g:"mareo",es:.7});
  if(f===3)pon({rb:.7,rc:[78,138],ca:[106,164],inc:.12,cu:.34,hd:[33,4],hr:.34,hy:.3,w1:[192,170],g1:-1.1,ab:.7,w2:[62,136],cn:[60,214],a2:1.2,rr:.26,sp:.2,p2:[152,210,-.1],p1:[96,209,.2],sx:3,sr:.2,g:"mareo",es:1.2});
  var s={rb:1,rc:[76,142],rr:.2,ry:.74,sp:.0,inc:-.3,cu:.33,hy:.3,w2:[66,190],cn:[34,214],a2:1.5,cw:-1.15,p1:[156,212,-.62],p2:[176,211,-.76]};
  function m(o){var r={},k;for(k in s)r[k]=s[k];for(k in o)r[k]=o[k];pon(r)}
  if(f===4)m({ca:[116,180],hd:[26,-10],hr:-.14,w1:[190,140],g1:-1.9,ab:1,rc:[76,143],rr:.26,p1:[148,205,-.4],p2:[172,198,-.7],sy:14,sr:-.3,g:"susto"});
  if(f===5)m({ca:[116,204],hd:[24,8],hr:.4,w1:[196,184],g1:-1.2,ab:.6,rr:.3,sy:-5,sr:.3,p1:[156,209,-.8],p2:[176,206,-.95],g:"dolor"});
  if(f===6)m({ca:[116,199],hd:[27,-2],hr:.1,w1:[196,172],g1:-1.4,ab:.7,rr:.17,sy:4,sr:.1,g:"mareo",es:1.8});
  if(f===7)m({ca:[116,202],hd:[27,4],hr:.24,w1:[196,184],g1:-1.36,ab:.4,sy:0,sr:.2,g:"mareo",es:2.1});
  if(f===8)m({ca:[116,201],hd:[28,1],hr:.16,w1:[194,168],g1:-1.55,ab:.16,sr:.12,g:"venta",pe:.45});
  if(f===9)m({ca:[116,201],hd:[28,2],hr:.2,w1:[195,166],g1:-1.56,ab:.12,sr:.14,g:"guino"});
  if(f===10)m({ca:[116,202],hd:[27,6],hr:.34,w1:[194,176],g1:-1.5,ab:.2,sy:-5,sr:.34,sx:5,g:"dormido"});
  if(f===11)m({ca:[116,202],hd:[27,7],hr:.38,w1:[193,180],g1:-1.5,ab:.24,sy:-7,sr:.4,sx:7,g:"dormido"});
  c.tk=f>=8?1:0;c.apa=[0,0,.1,.2,.35,.5,.6,.7,.8,.9,.96,1.1][f];if(f===5){c.nu=.15;c.nx=112}if(f===6)c.nu=.5;if(f===7)c.nu=.85;if(f>=5)c.nx=116}};
/* ═════════ 10 · FASE 2 · ¡UNA VUELTA MÁS! ═════════ se metió en su rueda y corre como hámster: tambor de dos aros con piso de duelas, inclinado en plena carrera;
   cuatro garras que salen como rayos y las canastillas volando hacia afuera. */
var RU2={R:77,w:14,t:15,n:16,nf:16,nd:28};
function base2(){return{g0:"carca",C:[122,139],ry:.52,rp:.24,rr:-.13,sp:.1,cf:1.5,
 ca:[100,152],inc:.62,cu:.08,hd:[16,-15],hr:.34,hy:.3,hp:.1,
 p1:[139,181,-.3],p2:[78,170,.95],
 A1:[215,165,-.42,1.28,.4],E1:[209,130],A2:[216,64,-2.6,1.0,.7],E2:[199,95],A3:[46,66,2.25,.86,.7],E3:[72,92],A4:[46,172,.7,.94,.3],E4:[52,140],vi:.6,sq:0,rk:1,hk:0,b1:1,b2:1,b3:1,b4:1,apa:0,rv:0,ra:0}}
/* duelas del tambor: las de adentro se ven a la derecha y abajo, las de afuera a la izquierda y arriba */
function duelas(L,V,o,de){var N=o.nd,sp=o.sp||0,i,r=de?o.R-o.w*.42:o.R-1.5,t=o.t,c=V(0,0,0),g=++L.n;for(i=0;i<N;i++){var a1=sp+i/N*TAU,a2=a1+TAU/N*(o.gap||.86),q=[V(cos(a1)*r,sin(a1)*r,-t),V(cos(a2)*r,sin(a2)*r,-t),V(cos(a2)*r,sin(a2)*r,t),V(cos(a1)*r,sin(a1)*r,t)],z=(q[1][0]-q[0][0])*(q[3][1]-q[0][1])-(q[1][1]-q[0][1])*(q[3][0]-q[0][0]);if(de?z<=1:z>=-1)continue;
  var m=(a1+a2)/2,l=luzN(cos(m)*(de?-1:1),-sin(m)*(de?-1:1)),tn=l>.45?4:l>-.1?3:l>-.55?2:1;if(hh(i,4,2)>.72)tn=mx(1,tn-1);var p=[];q.forEach(function(e){p.push(e[0],e[1])});L.poly(p,de?MAD:(o.RC||ARO),de?tn:mn(3,tn-(i%2)),{g:++L.n,li:0});
  if(de){var h=V(cos(m)*r,sin(m)*r,-t*.7),k=V(cos(m)*r,sin(m)*r,t*.6);L.pt(h[0],h[1],MAD,0,{});L.pt(k[0],k[1],MAD,0,{})}}}
/* cadena corta */
function cadena(L,a,b,n){for(var i=0;i<n;i++){var u=i/n,v=(i+1)/n;if(i%2)L.ln([mz(a[0],b[0],u),mz(a[1],b[1],u),mz(a[0],b[0],v),mz(a[1],b[1],v)],ACE,2,{});else L.ell(mz(a[0],b[0],(u+v)/2),mz(a[1],b[1],(u+v)/2),1.7,1.7,ACE,4,{})}}
/* brazo de fierro: hueso grueso, codo de latón y antebrazo telescópico con garra. A=[x,y,rumbo,escala,abertura] */
function brazoG(L,S,E,A1,C,b,o){o=o||{};if(o.br!=null&&o.br<.98){var z=o.br;if(z<.12)return;E=m2(S,E,z);A1=[mz(S[0],A1[0],z),mz(S[1],A1[1],z),A1[2],A1[3]*mz(.5,1,z),A1[4]]}var u=N2(A1[0]-E[0],A1[1]-E[1]),k=A1[3];L.tubo([S[0],S[1],6*k*.8,mz(S[0],E[0],.5),mz(S[1],E[1],.5),4.6*k,E[0],E[1],5*k*.9],ACE,function(x,y,A){var v=luzW(A);return(v>.55?5:v>.1?4:v>-.4?3:2)+b-(ab(A.u-.5)<.03?2:0)},{D:4,so:o.so});
 telesc(L,mas(E,u,1),[A1[0],A1[1]],5*k,3.4*k,3,{b:b,so:o.so});gozne(L,E[0],E[1],6.2*k,ORO,{});canasta(L,A1[0],A1[1],A1[2],k,C,{garra:A1[4],b:b,on:1})}
function arma2(J){var S=espina(J.ca,J.inc,J.cu,[15,15,12]),Q={S:S};Q.nk=S[3];Q.H=[S[3][0]+J.hd[0],S[3][1]+J.hd[1]];Q.h1=[J.ca[0]+3,J.ca[1]+1];Q.h2=[J.ca[0]-3,J.ca[1]+1];var V0=camara({x:J.C[0],y:J.C[1],yaw:J.ry,pit:J.rp,rol:J.rr,k:1,D:380}),sx=1+(J.sq||0)*.5,sy=1-(J.sq||0),by=J.C[1]+RU2.R;Q.V=J.sq?function(x,y,z){var p=V0(x,y,z);return[J.C[0]+(p[0]-J.C[0])*sx,by+(p[1]-by)*sy,p[2],p[3]]}:V0;
 if(J.tr!=null){J.p1=pieT(Q.V,J.tr,J.ta||.42,J.th||15);J.p2=pieT(Q.V,J.tr+.5,J.ta||.42,J.th||15)}Q.k1=ik(Q.h1,J.p1,28,30,-1);Q.k2=ik(Q.h2,J.p2,28,30,-1);return Q}
/* pie sobre el piso del tambor: mientras apoya viaja con las duelas (no patina), luego alza por dentro. p fase, th0 medio arco de apoyo, h alza */
function pieT(V,p,th0,h){var u=md(p,1),q=.44,r=RU2.R-8,t,a,lz,g;if(u<q){t=u/q;a=mz(th0,-th0*1.05,t);lz=0;g=mx(0,t-.6)*2.2-mx(0,.25-t)*1.4}else{t=(u-q)/(1-q);var e=t*t*(3-2*t);a=mz(-th0*1.05,th0,e);lz=sin(Math.pow(t,.75)*PI)*h;g=mz(.9,-.35,Math.pow(t,.8))}
 var b=-PI/2+a+.12,c=V(cos(b)*r,sin(b)*r,2),n=V(cos(b)*(r-20),sin(b)*(r-20),2),d=N2(n[0]-c[0],n[1]-c[1]),up=12+lz+mx(0,suela(g));return[c[0]+d[0]*up,c[1]+d[1]*up,g+at(d[0],-d[1])]}
/* foquitos, cometas y canastillas que avienta la sierra */
function lluvia2(L,J,f){var c=J.C,i,o={fx:1,li:-1};for(i=0;i<18;i++){var u=md(J.lu2+i*.379,1),a=i*2.399+u*1.2-f*.3,r=88+u*46,x=c[0]+cos(a)*r,y=c[1]+sin(a)*r*.98,b=a+1.7-u*.5,l=26-u*12;if(y<11||x<11||x>253||y>222)continue;if(i%3===0){foco(L,x,y,4.2*(1.1-u*.45),1);continue}
  L.tubo([x-cos(b)*l,y-sin(b)*l,.5,x-cos(b)*l*.4,y-sin(b)*l*.4,2*(1.2-u*.5),x,y,3*(1.15-u*.5)],[ROS,CIA,VER,ORO,NAR][i%5],function(X,Y,A){return A.u>.7?4:A.u>.35?3:2},o)}}
function pose2(st,f,n){var K=D2[st]||{},c=K.k?claves(f,K.k):{},J;c=mezcla({},c||{},1);if(K.f)K.f(c,f,n,f/n*TAU);J=suma(base2(),c);for(var k in c)if(!(k in J))J[k]=c[k];J.Q=arma2(J);return J}
function fis2(P,vu,st){var F={g:[]},i;for(i=0;i<8;i++){var X=[],Y=[],fx=[],fy=[];P.forEach(function(J){var p=pinG(J.Q.V,J.sp,i,8,RU2.R+1),q=pinG(J.Q.V,J.sp,i,8,RU2.R+11),d=N2(q[0]-p[0],q[1]-p[1]);X.push(p[0]);Y.push(p[1]);fx.push(d[0]*J.cf*8);fy.push(d[1]*J.cf*8)});F.g.push(pendulo(X,Y,{L:16,vu:vu,c:.55,g:.3,fx:fx,fy:fy,lim:9,tp:3,piso:223,lp:27}))}
 F.hr=amort(P.map(function(J){return J.hr}),vu,.45,.5);return F}
function fase2(st,f,n){var E=series("b",st,n,pose2,fis2),J=E.P[f],F=E.F,Q=J.Q,L=lamina(J),V=Q.V,S=Q.S,i,p,q,o=RU2,R=o.R,sp=J.sp;
 var hb=J.hb||[J.C[0]-4,J.C[1]-6];
 if(J.F1){calca(L,fase1(J.F1[0],J.F1[1],NFR[J.F1[0]]),0,0);if(J.car)carga(L,134,120,96,J.car,ORO,14,f);if(J.des)destello(L,130,124,J.des*1.1,J.des,12,f+3,SOL);return L}
 if(J.arc)arcos(L,J.C[0],J.C[1],J.arc,J.sp,1,4);if(J.ray)rayas(L,2,70,58,140,9,f,CRE);if(J.lu2!=null)lluvia2(L,J,f);
 brazoG(L,[hb[0]-14,hb[1]-4],J.E3,J.A3,VIO,-1,{br:J.b3});brazoG(L,[hb[0]-16,hb[1]+10],J.E4,J.A4,NAR,-1,{br:J.b4});
 /* tambor: aro de atrás con sus rayos, piso */
 var VB=function(x,y,z){return V(x,y,z-o.t)},VF=function(x,y,z){return V(x,y,z+o.t)};
 function gon(i,b){var p=pinG(V,sp,i,8,R+1),t=F.g[i][f],e=[p[0]+sin(t)*9,p[1]+cos(t)*9];cadena(L,p,e,4);canasta(L,e[0],e[1],-t,.82,i%2?CIA:ROS,{b:b})}
 for(i=0;i<8;i++){p=pinG(V,sp,i,8,R);if(p[1]<J.C[1]-30)gon(i,-1)}
 if(J.vac){if(J.des)destello(L,J.C[0],J.C[1]-6,J.des*1.1,J.des,12,f+3,SOL);return L}
 aroP(L,VB,{R:R,w:o.w,t:3,n:o.n,sp:sp,b:-1});
 for(i=0;i<8;i++)rayoF(L,VB,sp+i/8*TAU+PI/8,6,R-o.w+1,0,2,-2);
 duelas(L,V,{R:R,w:o.w,t:o.t,nd:o.nd,sp:sp},1);duelas(L,V,{R:R,w:o.w,t:o.t,nd:o.nd,sp:sp,gap:.9},0);
 if(J.tina)aroP(L,VF,{R:R,w:o.w,t:3,n:o.n,sp:sp,b:0,a0:.02,a1:PI-.02});
 /* corredor */
 if(!J.sinC){
 pierna(L,Q.h2,Q.k2,[J.p2[0],J.p2[1]],[8,6.2,5],0);zapato(L,J.p2[0],J.p2[1],J.p2[2],1.02,-1,1);
 pierna(L,Q.h1,Q.k1,[J.p1[0],J.p1[1]],[8.4,6.6,5.2],1);zapato(L,J.p1[0],J.p1[1],J.p1[2],1.12,0,1);
 chaleco(L,[S[0][0],S[0][1],9.6,S[1][0],S[1][1],10.4,S[2][0],S[2][1],12,S[3][0],S[3][1],8],{tw:.7,fr:.4,nb:3});
 var d0=dA(S[0][2]),n0=[-d0[1],d0[0]];faldon(L,[S[0][0]-n0[0]*10.5,S[0][1]-n0[1]*10.5],[S[0][0]+n0[0]*10.5,S[0][1]+n0[1]*10.5],6,9,-.5,{});}
 /* aro de enfrente */
 if(J.tina)aroP(L,VF,{R:R,w:o.w,t:3,n:o.n,sp:sp,b:0,a0:PI,a1:TAU});else aroP(L,VF,{R:R,w:o.w,t:3,n:o.n,sp:sp,b:0});luces(L,VF,{R:R,w:o.w,t:3,nf:o.nf,rf:1.9,sp:sp,fa:J.fa==null?f:J.fa,on:J.apa?function(i){return J.apa<hh(i,3,7)&&md(i+f,3)!==0}:J.on});
 for(i=0;i<8;i++){p=pinG(V,sp,i,8,R);if(p[1]>=J.C[1]-30&&!(J.menos&&i===J.menos-1))gon(i,0)}
 if(J.sinC){if(J.des)destello(L,J.C[0],J.C[1]-6,J.des*1.1,J.des,12,f+3,SOL);return L}
 cableA(L,[S[2][0],S[2][1],4,Q.nk[0],Q.nk[1],4,Q.H[0],Q.H[1],4],0,{R:ORO});
 if(J.es_)[["A1",ROS],["A2",CIA]].forEach(function(e){barrido(L,function(u){var q=pose2(st,u,n)[e[0]];return mas(q,[-sin(q[2]),cos(q[2])],38*q[3])},f-1.1,f-.05,12,e[1],{sb:0})});
 if(!J.bf){brazoG(L,[hb[0]+20,hb[1]-14],J.E2,J.A2,CIA,0,{br:J.b2});brazoG(L,[hb[0]+22,hb[1]+4],J.E1,J.A1,ROS,0,{so:[1,2,1],br:J.b1})}
 var g=cara_(E.P,f,VU[st]),rv=cl((J.hr-F.hr[f])*3.2,-1.2,1.2)+(J.rv||0);
 sol(L,{x:Q.H[0],y:Q.H[1],r:38+(J.hk||0),yaw:J.hy,pit:J.hp,rol:-J.hr,ra:J.ra||0,rv:-rv,g:g});
 if(J.bf){brazoG(L,[hb[0]+20,hb[1]-14],J.E2,J.A2,CIA,0,{br:J.b2});brazoG(L,[hb[0]+22,hb[1]+4],J.E1,J.A1,ROS,0,{so:[1,2,1],br:J.b1})}
 if(J.som){/* canastilla de sombrero */var hg=[Q.H[0]+J.som[0],Q.H[1]+J.som[1]];canasta(L,hg[0],hg[1],J.som[2],1.2,CIA,{})}
 if(J.nu!=null)nube(L,J.nx||J.C[0],225,J.nw||60,J.nu,7);if(J.gp)golpe(L,J.nx||J.C[0],219,62,12,FOC,4);if(J.ch!=null)chispas(L,J.nx||J.C[0],219,64,J.ch,16,7);if(J.car)carga(L,226,112,34,J.car,CIA,10,f);if(J.des)destello(L,J.C[0],J.C[1]-6,J.des*1.1,J.des,12,f+3,SOL);
 if(J.go){var im=[mn(240,(J.A1[0]+J.A2[0])/2+42),(J.A1[1]+J.A2[1])/2+2];if(J.go===1)golpe(L,im[0]-4,im[1],22,30,FOC,3);chispas(L,im[0]-4,im[1],46,[0,.2,.5,.8][J.go],J.go===3?8:14,5,null,{a:-.2,ab:4})}
 neon(L,[[130,0,264,130]],NEO,8,{co:.42,ai:9});neon(L,[[0,130,264,232]],NEC,5,{co:.46,ai:9});
 return L}
/* ═════════ 10b · FASE 2 EN MOVIMIENTO ═════════ */
function vaiv(c,w,k){/* cada brazo respira a su tiempo */[["A1",.3,3],["A2",1.6,4],["A3",2.6,4],["A4",4.1,3]].forEach(function(e,i){var s=sin(w+e[1])-sin(e[1]),q=cos(w+e[1])-cos(e[1]);var a=c[e[0]]||[0,0,0,0,0];c[e[0]]=[a[0]+s*e[2]*k,a[1]+q*e[2]*k,a[2]+.09*q*k,a[3],a[4]+.14*(sin(w*2+e[1])-sin(e[1]))*k];var b=c["E"+(i+1)]||[0,0];c["E"+(i+1)]=[b[0]+s*e[2]*.4*k,b[1]+q*e[2]*.5*k]})}
var BB2=base2();function AB2(o){return dif(BB2,o)}
var ANT2=AB2({C:[116,139],rr:.03,sp:.6,cf:.7,ca:[93,155],inc:.26,hd:[2,-10],hr:-.1,hy:.18,A1:[212,170,-.62,1.18,1],E1:[204,134],A2:[204,50,-2.75,1,1.1],E2:[204,84],A3:[48,82,1.95,.84,.4],E3:[70,98],A4:[44,180,.9,.94,.6],E4:[50,146],g:"aprieta"});
var GOL2=AB2({C:[116,139],rr:-.24,sp:-.4,cf:2.2,ca:[100,150],inc:.84,hd:[20,-16],hr:.36,hy:.42,hk:3,A1:[196,177,-2.38,1.46,0],E1:[172,206],A2:[198,90,-.7,1.42,0],E2:[202,58],A3:[47,56,2.3,.88,.8],E3:[68,86],A4:[40,176,.95,.98,.5],E4:[48,142],g:"grito"}),D2={
idle:{f:function(c,f,n,w){c.sp=-f/n*PI/2;c.tr=f/n+.06;c.ta=.36;c.th=13;var z=cos(w*2-.9);c.ca=[1.4*sin(w*2),2.2*z];c.inc=.03*sin(w*2-.6);c.hd=[1.6*sin(w*2-1),2*cos(w*2-1.8)];c.hr=.06*sin(w-.4)+.05*sin(w*2-1.4);c.hy=.08*sin(w);c.rr=.02*sin(w*2);c.ra=-.07*sin(w-.8);vaiv(c,w,1);c.bo=.1*sin(w*3)-.05;c.pe=[0,0,0,0,0,0,0,.6,1,.3,0,0][f];c.mi=[[0,0],[0,0],[.1,0],[.3,.2],[.3,.2],[0,.1],[-.4,0],[-.4,0],[0,0],[0,0],[0,0],[0,0]][f]}},
ata:{k:[[0,{}],[2,ANT2,"o"],[3,AB2({C:[116,139],rr:-.06,sp:.4,ca:[96,153],inc:.5,hd:[10,-13],hr:.1,A1:[206,180,-1.2,1.24,.9],E1:[196,172],A2:[210,64,-1.7,1.08,1],E2:[206,72],g:"grito"}),"l"],[4,AB2({C:[116,139],rr:-.17,sp:0,ca:[99,151],inc:.72,hd:[17,-15],hr:.26,hk:2,A1:[204,184,-1.9,1.38,.7],E1:[184,198],A2:[206,80,-1,1.24,.6],E2:[207,62],g:"grito"}),"l"],[5,GOL2,"i"],[6.3,suma(GOL2,{A1:[-1,2,0,0,.05],A2:[-1,-2,0,0,.05]})],[8.2,{C:[-3,0],rr:-.05,sp:-.8,ca:[-2,1],hd:[0,3],hr:.1,A1:[-8,8,-.6,.02,-.2],E1:[-8,26],A2:[-12,8,.4,.05,-.2],E2:[4,-10],A3:[4,4,0,0,0],g:"aprieta"},"o"],[9.8,{sp:-1.2,rr:.02,hr:-.05,hd:[-2,-1],A1:[0,-3,.1,0,.1],A2:[0,-3,-.1,0,.1]}],[12,{sp:-PI/2}]],
 f:function(c,f){c.tr=.06-(c.sp||0)/(PI/2);c.ta=.36;c.th=13;c.go=f===5?1:f===6?2:f===7?3:0;c.es_=f>=3&&f<=5;if(f===5||f===6){var t=tiembla(f,1.2);c.C=[c.C[0]+t[0],c.C[1]]}}}};
/* resto de la fase 2 */
/* a toda velocidad: el tambor se clava hacia delante, las garras de enfrente nadan y todo lo demás se queda atrás */
D2.run={f:function(c,f,n,w){var k=cos(w),s=sin(w),z=cos(w*2-.9);function pon(o){o=AB2(o);for(var q in o)c[q]=o[q]}
  pon({C:[118,138-1.6*mx(0,z)],rr:-.34+.025*z,sp:-f/n*PI,cf:2.8,ca:[98+1.4*z,150+2.4*z],inc:.86+.05*z,hd:[19+1.4*sin(w*2-1),-15+2*cos(w*2-1.8)],hr:.4+.06*sin(w*2-1.4),hy:.42,rv:-.55+.12*z,A1:[199+10*k,150+24*s,-1.0+.5*s,1.22,.4-.28*k],E1:[197+7*k,118+16*s],A2:[199-11*k,82-20*s,-1.75-.45*s,1.0,.45+.28*k],E2:[196-6*k,84-12*s],A3:[45,78+5*sin(w*2),1.75+.12*sin(w*2-1),.84,.15],E3:[68,92+3*sin(w*2)],A4:[47,150+6*sin(w*2-1.6),1.35+.14*sin(w*2-2.4),.92,.1],E4:[56,134+3*sin(w*2-1.6)],vi:1.4});
  c.tr=2*f/n+.06;c.ta=.44;c.th=19;c.ray=1;c.ra=-.1*z;c.mi=[.4,.1];c.bo=.06*z;c.nu=md(f/4,1)*.8+.12;c.nx=88;c.nw=40;c.ch=md(f/3,1)*.8+.1;c.nx=92}};
D2.tele={k:[[0,{}],[3,ANT2,"io"],[7,ANT2]],f:function(c,f){c.tr=.06-(c.sp||0)/(PI/2);c.ta=.36;c.th=13;if(f>2){var t=tiembla(f,1.7);c.hd=[c.hd[0]+t[0],c.hd[1]+t[1]*.6];c.A1=c.A1.slice();c.A2=c.A2.slice();c.A1[0]+=t[0];c.A1[1]+=t[1];c.A2[0]-=t[1];c.A2[1]+=t[0];c.sp-=(f-3)*.24;c.rr+=.015*(f%2?1:-1);c.car=(f%4)/4+.05}}};
/* brinca con todo y rueda y aplasta: se encoge, vuela, cae, rebota */
D2.atb={k:[[0,{}],[2.2,AB2({C:[122,140],sq:.13,sp:.25,cf:.3,rr:-.02,ca:[101,166],inc:.4,hd:[13,-3],hr:.12,A1:[212,174,-.5,1.2,.9],E1:[212,138],A2:[210,108,-1.15,1,.4],E2:[212,74],A3:[42,104,1.3,.86,.3],E3:[62,82],A4:[46,180,.5,.94,.9],E4:[42,156],g:"aprieta"}),"o"],[3.4,AB2({C:[126,106],sq:-.07,sp:-.3,cf:.8,rr:-.08,ca:[106,116],inc:.6,hd:[16,-15],hr:.3,A1:[206,158,.1,1.16,.2],E1:[206,122],A2:[214,58,-2.3,1,.8],E2:[200,60],A3:[48,40,2.6,.84,.8],E3:[74,50],A4:[58,166,-.1,.92,.2],E4:[56,124],g:"grito"}),"l"],[4.1,AB2({C:[126,101],sq:-.04,sp:-.8,cf:1.2,rr:.1,ca:[107,109],inc:.5,hd:[16,-13],hr:.1,A1:[204,130,-1.5,1.2,1],E1:[200,106],A2:[206,58,-2.2,1,.9],E2:[198,64],A3:[52,50,2.4,.84,.9],E3:[76,58],A4:[46,120,1.4,.92,.9],E4:[56,96],g:"grito"})],[5,AB2({C:[124,142],sq:.2,sp:-1.4,cf:.4,rr:-.06,ca:[102,168],inc:.66,hd:[17,1],hr:.4,hk:3,A1:[200,168,-1.1,1.34,.8],E1:[200,114],A2:[204,78,-2,1.06,1],E2:[198,96],A3:[50,84,2.2,.88,1],E3:[70,104],A4:[50,178,1.2,1,.9],E4:[50,146],g:"carca"}),"i"],[6,AB2({C:[124,126],sq:-.05,sp:-1.6,cf:1,rr:.05,ca:[103,140],inc:.55,hd:[16,-16],hr:.26,A1:[208,146,-.8,1.3,.6],E1:[208,114],A2:[214,52,-2.4,1.04,.8],E2:[199,80],A3:[46,54,2.4,.87,.8],E3:[72,80],A4:[46,160,.9,.96,.5],E4:[52,128],g:"risa"}),"o"],[7,AB2({C:[122,140],sq:.08,sp:-1.7,cf:.9,rr:-.1,ca:[100,158],inc:.6,hd:[16,-9],hr:.34,A1:[215,168,-.5,1.28,.5],E1:[209,132],A2:[216,72,-2.4,1,.7],E2:[199,100],A3:[46,72,2.1,.86,.7],E3:[72,98],A4:[46,178,.75,.94,.4],E4:[52,146],g:"risa"}),"i"],[8.4,{C:[0,-3],sq:-.02,sp:-1.75,rr:.02,hd:[0,-3],A1:[0,-3,0,0,.1],A2:[0,-4,-.1,0,.1]}],[10,{sp:-1.62,sq:.01}],[12,{sp:-PI/2}]],
 f:function(c,f){c.tr=.06-(c.sp||0)/(PI/2);c.ta=.36;c.th=f>2&&f<6?20:13;if(f===5){c.nu=.1;c.gp=1;c.ch=.18}if(f===6){c.nu=.4;c.ch=.45}if(f===7){c.nu=.7;c.ch=.75}if(f===7)c.nw=62;c.nx=126}};
/* sierra de feria: se despega tantito y gira como hélice con las cuatro garras */
D2.esp={k:[[0,{}],[1.7,AB2({C:[124,142],sq:.08,sp:.4,cf:.2,rr:-.02,ry:.4,ca:[104,164],inc:.3,hd:[14,-6],hr:.1,A1:[196,150,.6,1.1,0],E1:[206,122],A2:[190,84,.5,.95,0],E2:[200,62],A3:[62,80,-.4,.82,0],E3:[56,58],A4:[56,150,-.6,.9,0],E4:[46,122],g:"aprieta"}),"o"],[8.4,{}],[10,AB2({C:[122,141],sq:.05,rr:-.04,hd:[15,-11],hr:.2,A1:[214,176,-.2,1.2,.1],A2:[212,92,-1.6,1,.2],A3:[48,92,1.4,.86,.2],A4:[46,184,.4,.94,.1]})],[11.8,{}]],
 f:function(c,f){c.tr=.06;c.ta=.36;c.th=13;if(f>=3&&f<=9){var u=f-3,a=u*TAU/5,rad=f===3?56:f===9?62:69,cx=130,cy=119;var P=AB2({C:[cx,cy+(f===3||f===9?10:0)],ry:.12,rp:.05,rr:0,cf:2.4,ca:[112,142],inc:.34,hd:[8,-10],hr:.12+.16*sin(a),hy:.12,hk:2,g:"risa"});for(var q in P)c[q]=P[q];["A1","A2","A3","A4"].forEach(function(e,i){var t=a+[.9,-.75,-2.4,2.35][i],x=cx+cos(t)*rad,y=cy+sin(t)*rad,m=AB2((function(){var o={};o[e]=[x,y,at(sin(t),cos(t))-PI/2+.5,[1.06,.98,.95,.98][i],.8];o["E"+(i+1)]=[cx+cos(t-.18)*rad*.62,cy+sin(t-.18)*rad*.62];return o})());c[e]=m[e];c["E"+(i+1)]=m["E"+(i+1)]});c.hb=[cx,cy];c.sp=-a;c.ra=-a*.0;c.rv=.8;c.arc=f>3&&f<9?92:0;c.lu2=f>3&&f<9?(f-4)/5:null}else c.sp=[0,.24,.4,0,0,0,0,0,0,0,-1.5,-1.56][f]}};
/* mareado: el tambor se mece como cuna, él despatarrado en el fondo */
D2.tired={f:function(c,f,n,w){var s=sin(w),d=sin(w-.9),x=10*s;function pon(o){o=AB2(o);for(var q in o)c[q]=o[q]}
  pon({C:[122+x,140],rr:-.02-.03*s,sp:.1+x/RU2.R*-1,cf:0,ca:[106+x*.9,184],inc:-.12+.05*d,cu:.34,hd:[15+3*d,3+1.6*cos(w-.9)],hr:.5+.1*d,hy:.26,hp:.24,A1:[203+x*.35,195+1*s,-1.42,1.2,.85],E1:[206+x*.6,158],A2:[212+x*.7,116+2*s,-.1-.12*d,.98,.2],E2:[200+x*.9,82],A3:[44+x*.7,122-2*s,.12-.12*d,.84,.2],E3:[56+x*.9,88],A4:[52+x*.3,200,1.3,.9,.8],E4:[44+x*.6,164],g:"mareo"});c.p1=[158-139+x*.9,192-181,-.7];c.p2=[172-78+x*.9,184-170,-.9-.95];c.es=f/n*2;c.apa=.3+.5*f/n;c.bo=.1*s;c.sinT=1}};
D2.hit={k:[[-1,{}],[0,AB2({C:[118,137],sq:.05,rr:.2,sp:.4,cf:.2,ca:[100,154],inc:.1,hd:[-2,-16],hr:-.5,hy:.05,hk:1,A1:[203,118,-2.1,1.24,1],E1:[198,148],A2:[202,51,-3,1,1],E2:[204,82],A3:[46,104,1.3,.86,1],E3:[70,84],A4:[49,150,2,.94,1],E4:[54,168],g:"dolor"})],[1,AB2({C:[116,138],sq:.02,rr:.24,sp:.5,cf:.2,ca:[98,155],inc:.04,hd:[-4,-14],hr:-.56,hy:.05,A1:[202,124,-2,1.24,.8],E1:[200,150],A2:[200,48,3.1-6.28,1,.8],E2:[203,84],A3:[48,108,1.2,.86,.8],E3:[69,86],A4:[49,154,1.9,.94,.8],E4:[53,170],g:"dolor"})],[3.8,{}]],f:function(c,f){c.tr=.06;c.ta=.36;c.th=f<2?26:13;if(f===0)c.ch=.3;c.nx=150}};
/* burla: se recuesta en su rueda como en hamaca y te llama con la garra */
D2.burla={f:function(c,f,n,w){var P=AB2({C:[120,139],rr:.12,sp:.5,cf:.15,ca:[92,170],inc:-.2,cu:.2,hd:[20,-24],hr:-.16,hy:.42,A1:[207,142,-2.6,1.26,.3],E1:[188,168],A2:[176,54,.9,.96,.1],E2:[204,40],A3:[66,58,-.8,.86,.1],E3:[44,56],A4:[46,182,.4,.92,.4],E4:[46,150],g:"guino"}),t=[0,.4,1.08,1,1,1,1,1,1,1,.45,.05][f],q;for(q in P)c[q]=q==="g"?P[q]:mezcla(Array.isArray(P[q])?[0,0,0,0,0]:0,P[q],t);if(f===0||f>10)delete c.g;if(f===1||f===10){c.g="venta";c.A1[0]-=11}
  c.p1=[mz(0,160-139,t),mz(0,182-181,t),mz(0,-.5,t)];c.p2=[mz(0,168-78,t),mz(0,170-170,t),mz(0,-.75-.95,t)];if(f>=3&&f<=9){var b=f%2?1:-1;c.A1=c.A1.slice();c.A1[4]+=b>0?.75:-.1;c.A1[2]+=b*.22;c.A1[0]+=b*-3;if(f>=6){c.g="risa";c.hd=[c.hd[0],c.hd[1]-b*2.6];c.hr+=b*.07;c.bo=b*.12;c.ca=[c.ca[0],c.ca[1]+b*1.6];c.p2[1]+=b*4}}c.sp+=.05*sin(f*.9);c.ta=null}};
/* la transformación: la rueda se lo traga, gira y le revientan los cuatro brazos */
D2.entra={f:function(c,f,n){function pon(o){o=AB2(o);for(var q in o)c[q]=o[q]}c.tr=.06;c.ta=.36;c.th=13;
  if(f===0){c.F1=["hit",0];return}if(f===1){c.F1=["tele",5];c.car=.3;return}if(f===2){c.F1=["atb",4];c.car=.7;c.des=34;return}if(f===3){c.F1=["atb",4];c.des=92;return}
  if(f===4){pon({C:[128,120],ry:1.1,rp:.1,rr:.5,sp:0,cf:1});c.sinC=1;c.b1=c.b2=c.b3=c.b4=-1;c.des=112;c.vac=1;return}
  if(f===5){pon({C:[128,124],ry:.1,rp:.05,rr:.1,sp:1.1,cf:2.2});c.sinC=1;c.b1=c.b2=c.b3=c.b4=-1;c.arc=92;c.des=26;return}
  if(f===6)pon({C:[124,132],ry:.3,rr:.0,sp:.7,cf:1.8,ca:[106,150],inc:.4,hd:[12,-14],hr:.0,hk:-10,b1:.0,b2:.0,b3:.0,b4:.0,g:"aprieta"});
  if(f===7)pon({C:[122,140],sq:.06,sp:.4,cf:1.2,ca:[102,160],inc:.5,hd:[14,-10],hr:.2,hk:7,b1:.0,b2:1.12,b3:.55,b4:.0,A2:[216,52,-2.7,1.12,1.1],g:"grito"});
  if(f===8)pon({C:[122,136],sq:-.02,sp:.24,cf:1.4,ca:[100,150],inc:.6,hd:[16,-16],hr:.34,hk:4,b1:1.06,b2:.94,b3:1.1,b4:.5,A1:[214,164,-.2,1.32,1],A3:[46,62,2.4,.92,1.1],g:"grito"});
  if(f===9)pon({C:[122,140],sq:.03,sp:.14,ca:[100,154],hd:[16,-13],hr:.4,hk:2,b1:.95,b2:1.03,b3:.96,b4:1.1,A4:[46,176,.5,1.02,1],g:"carca"});
  if(f===10)pon({C:[122,138],sp:.08,ca:[100,151],hd:[16,-17],hr:.3,hk:1,b1:1.02,b2:.99,b3:1.01,b4:.97,A1:[212,162,-.5,1.28,.6],A2:[216,60,-2.7,1.02,.9],g:"risa"});
  if(f===11)pon({sp:.04,hd:[16,-14],hr:.36,b4:1.01,g:"risa"});if(f===12)pon({sp:.02,hd:[16,-15.6],hr:.335,g:"carca"});
  if(f===7){c.nu=.2;c.nx=122}if(f===8)c.nu=.5;if(f===9)c.nu=.8;c.nx=122;if(f===6)c.arc=94}};
/* derrota: la rueda pierde vuelo, se acuesta como moneda y él queda en medio como en tina; le cae una canastilla de sombrero y se duerme */
D2.ko={f:function(c,f,n){function pon(o){o=AB2(o);for(var q in o)c[q]=o[q]}c.tr=.06;c.ta=.36;c.th=13;
  if(f===0){pon({C:[118,137],sq:.05,rr:.2,sp:.4,cf:.2,ca:[100,154],inc:.1,hd:[-2,-16],hr:-.5,hy:.05,A1:[203,118,-2.1,1.24,1],E1:[198,148],A2:[202,51,-3,1,1],E2:[204,82],A3:[46,104,1.3,.86,1],E3:[70,84],A4:[49,150,2,.94,1],E4:[54,168],g:"dolor"});return}
  if(f===1){pon({C:[126,139],rr:-.3,sp:.1,cf:.4,ca:[106,154],inc:.7,hd:[16,-10],hr:.5,g:"mareo",es:.2,A1:[206,172,-.9,1.24,.7],A2:[206,92,-1.7,1,.6]});return}
  if(f===2){pon({C:[118,139],rr:.26,sp:.4,cf:.1,ca:[98,154],inc:.3,hd:[10,-12],hr:-.1,g:"mareo",es:.7,A1:[203,150,-1.6,1.24,.7],A2:[204,70,-2.6,1,.6],A3:[46,96,1.6,.86,.4]});return}
  if(f===3){pon({C:[122,146],rp:-.42,ry:.3,rr:-.06,sp:.6,cf:0,ca:[106,166],inc:.2,hd:[12,-16],hr:.14,g:"susto",A1:[204,140,-1.9,1.2,1],E1:[196,168],A2:[206,60,-2.8,1,1],E2:[202,96],A3:[48,84,2.3,.86,1],E3:[62,110],A4:[50,150,1.9,.94,1],E4:[50,176]});return}
  var T={rp:-1.08,ry:.06,rr:.02,sp:.7,cf:0,inc:-.02,cu:.04,hy:.2,hp:.05,E1:[204,164],A1:[216,184,-.7,1.12,.45],E2:[190,152],A2:[202,158,-.35,.9,.15],E3:[62,150],A3:[44,168,.05,.82,.2],E4:[52,160],A4:[45,184,.6,.88,.45]};
  function m(o){var r={},q;for(q in T)r[q]=T[q];for(q in o)r[q]=o[q];pon(r);c.tina=1;c.ta=null;c.tr=null;c.p1=[-9,16,0];c.p2=[48,28,-.95];c.hb=[114,172];c.bf=1}
  if(f===4){m({C:[126,163],ca:[122,156],hd:[8,-30],hr:-.1,g:"dolor",A1:[208,134,-2.1,1.12,1],E1:[196,152],A3:[48,124,2.2,.82,1],E3:[66,134]});c.nu=.12;c.nw=92}
  if(f===5){m({C:[126,168],ca:[122,174],hd:[7,-12],hr:.18,g:"dolor"});c.nu=.42;c.nw=92}
  if(f===6){m({C:[126,167],ca:[122,168],hd:[8,-22],hr:-.06,g:"mareo",es:1.3});c.nu=.75;c.nw=92}
  if(f===7){m({C:[126,168],ca:[122,171],hd:[8,-17],hr:.1,g:"mareo",es:1.7});c.som=[-6,-96,.2]}
  if(f===8){m({C:[126,168],ca:[122,177],hd:[8,-5],hr:.24,g:"dolor"});c.som=[-8,-52,-.1];c.ch=.3;c.sc=1}
  if(f===9){m({C:[126,168],ca:[122,171],hd:[8,-17],hr:.06,g:"venta"});c.pe=.4;c.som=[-6,-64,.06]}
  if(f===10){m({C:[126,168],ca:[122,172],hd:[8,-14],hr:.2,g:"dormido"});c.som=[-10,-60,.22]}
  if(f===11){m({C:[126,168],ca:[122,173],hd:[8,-12],hr:.26,g:"dormido"});c.som=[-13,-58,.28]}
  c.menos=f>=7?3:0;c.apa=[0,0,0,0,.2,.35,.5,.6,.7,.85,.95,1.1][f]}};
/* ═════════ 11 · FASE 3 · SE ZAFÓ EL TORNILLO ═════════ ave rota: la rueda partida en dos medias lunas por alas (los rayos son las plumas), la cara se abre a lo ancho y brinca con resortes
   como caja sorpresa, y el cuerpo cuelga de sus propios cables. */
/* pega una lámina aparte, sólo donde fn diga, con su contorno sobre lo que ya hay */
function pegaL(L,P,fn,o){o=o||{};var w=L.w,h=L.h,S=new Uint8Array(w*h),I=[],x,y,i,k,N=[-1,1,-w,w],dx=o.dx||0,dy=o.dy||0;for(y=0;y<P.h;y++)for(x=0;x<P.w;x++){var j=y*P.w+x;if(!P.r[j]||fn&&!fn(x+.5-P.ox,y+.5-P.oy,P.l[j],j))continue;var X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;i=Y*w+X;L.r[i]=P.r[j];L.t[i]=P.t[j];L.l[i]=P.l[j]<0?-1:P.l[j]+(o.id||200000);L.k[i]=P.k[j];S[i]=1;I.push(i)}
 if(o.li!==0)I.forEach(function(i){for(k=0;k<4;k++){j=i+N[k];if(j<0||j>=w*h||S[j]||!L.r[j]||L.k[j]&1)continue;L.r[j]=TINTA;L.t[j]=0;L.l[j]=-1;L.k[j]=0}});return S}
/* la grieta en medidas de cara: pasa debajo de los ojos y encima de la nariz, en dientes */
var GRI=[-1.9,-.02,-1.02,-.08,-.8,.04,-.6,-.1,-.42,.02,-.22,-.05,-.1,.13,.04,.07,.17,.13,.26,-.03,.44,.05,.6,-.1,.8,.03,1.02,-.06,1.9,.02];
function grieta(u){for(var i=0;i<GRI.length-2;i+=2)if(u<=GRI[i+2])return mz(GRI[i+1],GRI[i+3],(u-GRI[i])/(GRI[i+2]-GRI[i]));return 0}
/* CABEZA PARTIDA. o: x,y,r,yaw,pit,rol · ab cuánto se abre · dx corrimiento · ti ladeo de la tapa · g gesto · ra,rv rayos · f cuadro (foquitos y engranes) */
function cabezaR(L,o){var r=o.r,V=camara({x:o.x,y:o.y,yaw:o.yaw,pit:o.pit,rol:o.rol,k:1,D:320}),up=[-sin(o.rol),-cos(o.rol)],ri=[cos(o.rol),-sin(o.rol)],ab_=o.ab,x2=o.x+up[0]*ab_+ri[0]*(o.dx||0),y2=o.y+up[1]*ab_+ri[1]*(o.dx||0),ro2=o.rol+(o.ti||0),i,q,p,u,v,h,n=(GRI.length-6)/2;
 if(o.es!=null)o.g.es=o.es;
 var A1=new Lz(L.w,L.h),B1=new Lz(L.w,L.h);A1.ox=B1.ox=L.ox;A1.oy=B1.oy=L.oy;
 var GA=sol(A1,{x:o.x,y:o.y,r:r,yaw:o.yaw,pit:o.pit,rol:o.rol,g:o.g,ra:o.ra,rv:o.rv,des:[[.3,-.8,.9],[-.72,-.36,.9]],rl:o.rl});
 var GB=sol(B1,{big:0,nar:0,cach:0,x:x2,y:y2,r:r,yaw:o.yaw+(o.dyaw||0),pit:o.pit+(o.dpit||0),rol:ro2,g:o.g,ra:o.ra,rv:o.rv2==null?o.rv:o.rv2,des:[[-.42,.72,1.1],[.5,.68,1.2],[.76,.36,.7]],rl:o.rl});
 function abajo(X,Y,l){if(GA.mb&&GA.mb.indexOf(l)>=0)return true;var e=GA.iv(X,Y);return e[1]<grieta(e[0])}function arriba(X,Y){var e=GB.iv(X,Y);return e[1]>grieta(e[0])}
 function rv(p){var o=[];for(var i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o}
 function orilla(G,k,dv,z){var c=[];for(i=0;i<=n;i++){u=cl(GRI[2+i*2],-.985,.985)*k;v=GRI[3+i*2]+dv;h=sq2(1-u*u)*.36*.6;q=G.V(u*r,v*r,z==null?h*r:z*r);c.push(q[0],q[1])}return c}
 /* ── adentro, antes que nada: hueco, luz y maquinaria ── */
 var bA=orilla(GA,.93,-.3,-.1),bB=orilla(GB,.93,.3,-.1),e0=GA.V(0,.06*r,0),e1=GB.V(0,.06*r,0),mi=m2(e0,e1,.5),es=mx(0,dist(e0,e1)),an=at(e1[1]-e0[1],e1[0]-e0[0]);
 if(es>3){var hu=L.poly(bA.concat(rv(bB)),NEO,0,{});var lu=mn(r*.7,es*.75);[[1.5,1],[1.08,2],[.6,3]].forEach(function(e,i){L.f(function(X,Y){var dx=X-mi[0],dy=Y-mi[1],c=cos(an),s=sin(an),a=(dx*c+dy*s)/(es*.62+3),t=(-dx*s+dy*c)/lu/e[0];return a*a+t*t<=1},[mi[0]-r*1.4,mi[1]-r*1.4,mi[0]+r*1.4,mi[1]+r*1.4],NEO,e[1],{en:hu,li:-1,mg:1})});
  if(o.luz&&es>24){var bs=GA.V(0,-.3*r,0),c0_=cos(an),s0_=sin(an);for(i=0;i<4;i++){var ax=((i+.5)/4-.5)*2+.1*sin((o.f||0)*1.1+i*2),lw=r*(.1+.05*(i%2)),tx=e1[0]-s0_*ax*-r*.95,ty=e1[1]+c0_*ax*-r*.95;L.poly([bs[0]-1,bs[1],tx-lw,ty-6*0,tx+lw,ty,bs[0]+1,bs[1]],NEO,3,{en:hu,mg:1})}for(i=0;i<7;i++){var uu=md((o.f||0)*.21+i*.37,1),px=mz(e0[0],e1[0],uu)+(hh(i,2,9)-.5)*r*1.2,py=mz(e0[1],e1[1],uu);L.rec(rd(px),rd(py),2,2,FOC,uu<.7?4:3,{en:hu,mg:1})}}
  /* engranes al fondo y un resorte grande de caja sorpresa */
  var nx=-sin(an),ny=cos(an);engrane(L,mi[0]-nx*r*.5+0,mi[1]-ny*r*.5,mn(9,3+es*.22),8,(o.f||0)*.2618,ORO,-1);engrane(L,mi[0]+nx*r*.52,mi[1]+ny*r*.52,mn(8,2.6+es*.2),7,-(o.f||0)*.2992,ACE,-1);
  var a0=GA.V(.02*r,-.12*r,0),b0=GB.V(.02*r,.26*r,0);resorte(L,a0,b0,r*.3,mx(3,rd((es+12)/8.6)),{g:2.1,cu:(o.cu||0)})}
 pegaL(L,A1,abajo,{id:200000});
 /* canto roto de abajo: madera astillada */
 var c1=orilla(GA,1,0),c2=orilla(GA,.97,.03,-.12);for(i=0;i<n;i++)L.poly([c1[i*2],c1[i*2+1],c1[i*2+2],c1[i*2+3],c2[i*2+2],c2[i*2+3],c2[i*2],c2[i*2+1]],MAD,c1[i*2+3]>c1[i*2+1]?5:3,{li:-1,no:(GA.mb||[]).map(function(l){return l+200000})});
 if(o.tor!==0){var ct=GB.V((o.tu||-.3)*r,.8*r,0),at_=(o.tu||-.3)*.9-ro2+(o.ta||0);tornillo(L,ct[0],ct[1],at_,1,o.tl==null?1:o.tl,o.f||0)}
 pegaL(L,B1,arriba,{id:300000});
 var d1=orilla(GB,1,0),d2=orilla(GB,.98,-.07);for(i=0;i<n;i++)L.poly([d1[i*2],d1[i*2+1],d1[i*2+2],d1[i*2+3],d2[i*2+2],d2[i*2+3],d2[i*2],d2[i*2+1]],MAD,d1[i*2+3]<d1[i*2+1]?3:2,{li:0,lr:MAD,g:L.n+1});
 /* cables pelones con foquito que se botaron por los lados */
 [[-.97,-1,ROJ],[.97,1,CIA]].forEach(function(e,i){var a=GA.V(e[0]*r*.96,-.02*r,-.1*r),b=GB.V(e[0]*r*.96,.04*r,-.1*r),l=es*.5+7,sw=(o.cu||0)*.6;L.tubo([b[0],b[1],1.4,b[0]+e[1]*l*.42,b[1]-l*.16+sw*.4,1.4,b[0]+e[1]*l*.86,b[1]+l*.16+sw,1.4,b[0]+e[1]*l*.84,b[1]+l*.62+sw,1.4],e[2],function(x,y,A){return A.w<0?3:2},{D:6});foco(L,b[0]+e[1]*l*.84,b[1]+l*.62+sw+3,3.2,md((o.f||0),4)!==i*2)});
 return{A:GA,B:GB,c:mi}}
/* tornillo de cabeza ranurada medio salido. (x,y) por donde sale, a rumbo (0 arriba), s qué tanto se salió */
function tornillo(L,x,y,a,k,s,f){var d=dA(a),n=[-d[1],d[0]],l=(11+13*s)*k,p=mas([x,y],d,l);L.tubo([x,y,3.6*k,p[0],p[1],3.6*k],ACE,function(X,Y,A){var z=md(A.s+A.w*1.5+f*.9,4.2);return(A.w<-.25?5:A.w<.4?4:2)-(z<1.5?2:0)},{D:1});
 L.poly([p[0]-n[0]*8*k,p[1]-n[1]*8*k,p[0]-n[0]*7*k+d[0]*4.6*k,p[1]-n[1]*7*k+d[1]*4.6*k,p[0]-n[0]*3*k+d[0]*7*k,p[1]-n[1]*3*k+d[1]*7*k,p[0]+n[0]*3*k+d[0]*7*k,p[1]+n[1]*3*k+d[1]*7*k,p[0]+n[0]*7*k+d[0]*4.6*k,p[1]+n[1]*7*k+d[1]*4.6*k,p[0]+n[0]*8*k,p[1]+n[1]*8*k],ORO,function(X,Y){var s=(X-p[0])*n[0]+(Y-p[1])*n[1];return s<-3*k?4:s<3.4*k?3:2},{});
 var c=mas(p,d,4.8*k),w=cos(f*.5)*4.4*k;L.ln([c[0]-n[0]*w,c[1]-n[1]*w,c[0]+n[0]*w,c[1]+n[1]*w],BIG,0,{g:2,li:-1})}
function engrane(L,x,y,r,n,a,R,b){b=b||0;L.f(function(X,Y){var dx=X-x,dy=Y-y,h=Math.hypot(dx,dy),q=md((at(dy,dx)-a)*n/TAU,1);return h<r*(q<.5?1:.74)},[x-r-1,y-r-1,x+r+1,y+r+1],R,function(X,Y){return(luzN((X-x)/r,(Y-y)/r)>.1?4:2)+b},{});L.ell(x,y,r*.34,r*.34,BIG,1,{li:-1})}
/* ALA: media luna del aro prendida del hombro S. es -1 izquierda / 1 derecha, fi cuánto sube. La punta de afuera acaba en filo de guadaña; por dentro, plumas separadas */
function alaG(S,es,fi,o){var R=o.R,ar=o.ar||2.9,aS=es<0?0:PI,cm={x:0,y:0,yaw:o.yaw,pit:o.pit||0,rol:es*fi,k:1,D:420},p0=camara(cm)(cos(aS)*R,sin(aS)*R,0);cm.x=S[0]-p0[0];cm.y=S[1]-p0[1];var V=camara(cm),a0=es<0?0:PI-ar,a1=a0+ar;function A2(u){return es<0?a0+ar*u:a1-ar*u}
 return{V:V,a0:a0,a1:a1,A2:A2,P:function(u,k,z){var a=A2(u);return V(cos(a)*(R+(k||0)),sin(a)*(R+(k||0)),z||0)}}}
function ala3(L,S,es,fi,o){var R=o.R,ar=o.ar||2.9,b=o.b||0,i,p,q,n=o.np||6,w=o.w||16,G=alaG(S,es,fi,o),V=G.V,a0=G.a0,a1=G.a1,A2=G.A2;
 function dj(u,fin_){var pt=(es<0)===!!fin_;if(pt)return .42*(1-u)*(1-u*.2)+(u>.9?.02:0);return .02+.07*((u*4|0)%2)}
 for(i=0;i<n;i++){var u=(i+.55)/(n+.35),l=mz(.86,.42,u)*(i%3===1?.8:1)*(o.pl||1),a=A2(u),r1=R-w+2,r0=mx(4,r1-R*l),de=(o.pd||0)*es*(.4+u);p=V(cos(a)*r1,sin(a)*r1,-1);q=V(cos(a+de)*r0,sin(a+de)*r0,-1);plumaF(L,p,q,(o.C||[ROS,CIA])[i%(o.C||[1,2]).length],b,o.f*.5+i,o.lp||1)}
 var ob={R:R,w:w,t:5,n:16,sp:o.sp||.2,a0:a0,a1:a1,dj:dj,b:b};aroP(L,V,ob);luces(L,V,{R:R,w:w,t:5,nf:16,rf:2,sp:o.sp||.2,a0:a0+(es>0?.4:.08),a1:a1-(es<0?.4:.08),on:o.on});
 return G}
/* pluma de ala: rayo de fierro con jirón de lona que se angosta y punta quebrada. de la raíz p a la punta q */
function plumaF(L,p,q,C,b,ph,lp){var d=N2(q[0]-p[0],q[1]-p[1]),n=[-d[1],d[0]],l=dist(p,q);function P(u,s){return[p[0]+d[0]*l*u+n[0]*s,p[1]+d[1]*l*u+n[1]*s]}var w=mn(8.5,4+l*.085)*lp,o=sin(ph)*1.4;
 L.poly([].concat(P(.0,-w*.9),P(.3,-w),P(.55,-w*.8+o*.4),P(.72,-w*.95+o),P(.76,-w*.3),P(.93,-w*.3+o*.5),P(.84,w*.24),P(.88,w*.7+o),P(.62,w*.62),P(.46,w*1.0+o*.4),P(.24,w*.95),P(.0,w*.9)),C,function(X,Y){var s=(X-p[0])*n[0]+(Y-p[1])*n[1],u=((X-p[0])*d[0]+(Y-p[1])*d[1])/l,v=s*(n[0]*-.55+n[1]*-.75)>0;return mx(0,(u<.14?1:v?3:2)+b)},{});
 L.tubo([p[0],p[1],1.9,q[0],q[1],1.3],ACE,luzB(b),{D:1})}
function base3(){return{g0:"carca",S:[119,118],inc:.5,cu:.05,fL:.5,fR:-.3,yL:-.56,yR:.3,pL:.1,pR:.06,spL:.3,spR:.9,
 H:[147,107],hr:.16,hy:.34,hp:.1,ab:27,dx:3,tt:.2,
 K1:[165,151],W1:[185,160,-.34,1.2,.55],K2:[82,132],W2:[47,142,1.05,.93,.15],
 a1:[64,189,.62],a2:[106,195,.12],vi:0,dL:0,dR:0,pLa:[112,212],pRa:[160,212],apa:0,tl:1,ta_:0,co:[[206,34,26,0,9,1,11],[24,112,17,5,8,0,9]]}}
var OR3={R:67,w:18,np:6,C:[VIO,LON,AZU],b:-1,ar:3.3},OL3={R:69,w:18,np:7,C:[ROS,CIA,NAR],ar:3.25};
function pose3(st,f,n){var K=D3[st]||{},c=K.k?claves(f,K.k):{},J;c=mezcla({},c||{},1);if(K.f)K.f(c,f,n,f/n*TAU);J=suma(base3(),c);for(var k in c)if(!(k in J))J[k]=c[k];if("co" in c)J.co=c.co;return J}
function hueso3(J){var S=J.S,E1=espina([S[0],S[1]],PI+J.inc,J.cu,[14,15,15]),w=[];var SL=[S[0]-4,S[1]-2],SR=[S[0]+8,S[1]+1];return{E:E1,hi:E1[3],SL:SL,SR:SR,WL:J.dL?m2(SL,J.pLa,J.dL):SL,WR:J.dR?m2(SR,J.pRa,J.dR):SR}}
function op3(o,y,p,sp,f){var r={},k;for(k in o)r[k]=o[k];r.yaw=y;r.pit=p;r.sp=sp;r.f=f;return r}
var CUEL=[["L",.4,CIA],["L",.7,NAR],["R",.46,VER]];
/* lo que cuelga: piernas, canastillas de las alas, tapa de la cabeza y garras de cable */
function fis3(P,vu,st){var F={g:[]},H=P.map(hueso3),hx=H.map(function(h){return h.hi[0]}),hy=H.map(function(h){return h.hi[1]}),vi=P.map(function(J){return-(J.vi||0)*9});
 F.pi=pendulo(hx,hy,{L:30,vu:vu,c:.2,g:.3,fx:vi});F.p2=pendulo(hx,hy,{L:24,vu:vu,c:.13,g:.36,fx:vi});F.pp=amort(F.pi,vu,.4,.4);
 CUEL.forEach(function(e,i){var X=[],Y=[];P.forEach(function(J,f){var p=alaG(H[f][e[0]==="L"?"WL":"WR"],e[0]==="L"?-1:1,e[0]==="L"?J.fL:J.fR,e[0]==="L"?op3(OL3,J.yL,J.pL,0,0):op3(OR3,J.yR,J.pR,0,0)).P(e[1],-3,6);X.push(p[0]);Y.push(p[1])});F.g.push(pendulo(X,Y,{L:17,vu:vu,c:.2,fx:vi}))});
 F.hr=amort(P.map(function(J){return J.hr}),vu,.45,.5);var y=P.map(function(J){return J.H[1]}),x=P.map(function(J){return J.H[0]}),yy=amort(y,vu,.5,.3),xx=amort(x,vu,.42,.3);F.ab=P.map(function(J,f){return J.abx?J.ab:cl(J.ab+(y[f]-yy[f])*1.1,-1,60)});F.dx=P.map(function(J,f){return J.dx+cl(xx[f]-x[f],-12,12)*.7});F.tt=P.map(function(J,f){return J.tt+cl((xx[f]-x[f])*.03,-.5,.5)});
 F.w1=[amort(P.map(function(J){return J.W1[2]}),vu,.5,.5)];return F}
/* cohetes: cada uno nace, truena y se apaga dentro de la vuelta. [x,y,r,cuadro de salida,duración,color,rayos] */
function cohetes(L,f,n,l){l.forEach(function(e,i){var t=md(f-e[3],n)/e[4];if(t>=1)return;var u=1-Math.pow(1-t,2.4);if(t<.14){brillo(L,e[0],e[1],e[2]*.62,[ROS,CIA,VER,NAR][e[5]%4]);return}estallido(L,e[0],e[1]+t*4,e[2]*(.45+.55*u),t,[ROS,CIA,VER,NAR][e[5]%4],e[6]||10,i*3+e[5])})}
function fase3(st,f,n){var E=series("c",st,n,pose3,fis3),J=E.P[f],F=E.F,L=lamina(J),i,p,q;
 /* el cuerpo cuelga del pecho: del hombro a la cadera */
 var S=J.S,B3=hueso3(J),E1=B3.E,hi=B3.hi,SL=B3.SL,SR=B3.SR;
 if(J.co)cohetes(L,f,n,J.co);
 if(J.F2){calca(L,fase2(J.F2[0],J.F2[1],NFR[J.F2[0]]),0,0);if(J.car)carga(L,134,120,98,J.car,ROS,14,f);if(J.des)destello(L,130,120,J.des*1.1,J.des,12,f+3,SOL);return L}
 var oR=op3(OR3,J.yR,J.pR,J.spR,f),oL=op3(OL3,J.yL,J.pL,J.spL,f);if(J.apa)oR.on=oL.on=function(i){return J.apa<hh(i,3,7)&&md(i+f,3)!==0};
 if(J.er)barrido(L,function(u){var q=pose3(st,u,n),h=hueso3(q);return alaG(h.WR,1,q.fR,op3(OR3,q.yR,q.pR,0,0)).P(.97,-9,0)},f-1.1,f-.05,15,VIO,{sb:1});
 var WR=ala3(L,B3.WR,1,J.fR,oR),WL=ala3(L,B3.WL,-1,J.fL,oL);
 CUEL.forEach(function(e,i){p=(e[0]==="L"?WL:WR).P(e[1],-3,6);canasta(L,p[0],p[1],-F.g[i][f],.82,e[2],{b:i===2?-1:0})});
 if(J.sinB){if(J.tor)tornillo(L,J.tor[0],J.tor[1],J.tor[2],1.1,.8,f*3);if(J.des)destello(L,J.dx_||132,J.dy_||116,J.des*1.1,J.des,12,f+3,SOL);return L}
 /* cables de marioneta */
 if(!J.rot||J.rot<1){p=WL.P(.45,-14,4);cableA(L,[p[0],p[1],1.6,mz(p[0],hi[0],.5)-4,mz(p[1],hi[1],.5)+6,1.5,hi[0]-4,hi[1]-4,1.6],-1)}if(!J.rot||J.rot<2){p=WR.P(.4,-14,4);cableA(L,[p[0],p[1],1.6,mz(p[0],hi[0],.5),mz(p[1],hi[1],.5)+10,1.5,hi[0]+6,hi[1]-6,1.6],-1)}
 /* brazo de allá */
 cableA(L,[SL[0]+2,SL[1]+8,3,J.K2[0],J.K2[1],3,J.W2[0],J.W2[1],2.8],0);canasta(L,J.W2[0],J.W2[1],J.W2[2],J.W2[3],NAR,{garra:J.W2[4],b:0});
 /* piernas: bambolean desde la cadera; la de resorte se alarga */
 var k1=J.a1,k2=J.a2,t1=J.fijo?0:F.pi[f],t2=J.fijo?0:F.p2[f],a1=J.fijo?k1:gira([k1[0]-base3().S[0]+S[0],k1[1]-base3().S[1]+S[1]],hi,-t1*.9),a2=J.fijo?k2:gira([k2[0]-base3().S[0]+S[0],k2[1]-base3().S[1]+S[1]],hi,-t2*1.05);
 resorte(L,[hi[0]+6,hi[1]+2],a2,5,6,{cu:4+t2*8});zapato(L,a2[0],a2[1],k2[2]-t2*1.3,1.04,0,1);
 pierna(L,[hi[0]-3,hi[1]+1],ik([hi[0]-3,hi[1]+1],a1,25,26,-1),a1,[8.4,6.4,5.2],0);zapato(L,a1[0],a1[1],k1[2]-(J.fijo?0:F.pp[f]*1.2),1.04,0,1);
 /* torso */
 chaleco(L,[hi[0],hi[1],10,E1[2][0],E1[2][1],10,E1[1][0],E1[1][1],14.5,S[0],S[1],14.5,S[0]+5,S[1]-8,9],{tw:.8,fr:.36,nb:4,so:[2,2,1]});var d0=dA(E1[3][2]),n0=[d0[1],-d0[0]];faldon(L,[hi[0]-n0[0]*11,hi[1]-n0[1]*11],[hi[0]+n0[0]*11,hi[1]+n0[1]*11],6,12,.1,{});
 gozne(L,SL[0]-2,SL[1]-2,7.6,ORO,{});gozne(L,SR[0]+5,SR[1]-1,7.6,ORO,{});
 cableA(L,[S[0]+3,S[1]-5,4.6,mz(S[0],J.H[0],.6),mz(S[1],J.H[1],.4),4.6,J.H[0]-4,J.H[1]+8,4.6],0,{R:ORO});
 cableA(L,[S[0]+8,S[1]+8,3.6,J.K1[0],J.K1[1],3.6,J.W1[0],J.W1[1],3.2],0);
 var g=cara_(E.P,f,VU[st]),rv=cl((J.hr-F.hr[f])*3.2,-1.2,1.2);
 if(J.vol!=null)volcan(L,J,F,f);
 cabezaR(L,{x:J.H[0],y:J.H[1],r:34,yaw:J.hy,pit:J.hp,rol:-J.hr,ab:F.ab[f],dx:F.dx[f],ti:-F.tt[f],cu:(F.dx[f]-J.dx)*.8,g:g,rv:-rv,f:f,tl:J.tl,ta:J.ta_||0,tor:J.tor===undefined?1:0,es:J.es,luz:J.vol!=null});
 /* garra grande */
 if(J.es_)barrido(L,function(u){var q=pose3(st,u,n).W1;return mas(q,[-sin(q[2]),cos(q[2])],36*q[3])},f-1.1,f-.05,14,ROS,{sb:0});
 if(J.go){var im=mas(J.W1,[-sin(J.W1[2]),cos(J.W1[2])],42*J.W1[3]);im[0]=mn(im[0],238);if(J.go===1)golpe(L,im[0]-2,im[1],26,30,FOC,3);chispas(L,im[0]-4,im[1],50,[0,.2,.5,.8][J.go],J.go===3?8:14,5,null,{a:-.4,ab:4})}
 canasta(L,J.W1[0],J.W1[1],J.W1[2],J.W1[3],ROS,{garra:J.W1[4],on:1});
 if(J.tor)tornillo(L,J.tor[0],J.tor[1],J.tor[2],1.1,J.tor[3]==null?.8:J.tor[3],f*3);
 if(J.nu!=null)nube(L,J.nx||122,225,J.nw||56,J.nu,7);if(J.gp)golpe(L,J.nx||122,218,J.gp,13,FOC,4);if(J.ch!=null)chispas(L,J.nx||122,218,62,J.ch,15,7);if(J.br_)brillo(L,J.br_[0],J.br_[1],J.br_[2],[FOC,CIA,ROS][J.br_[3]||0]);if(J.car){q=[J.H[0]+4,J.H[1]-16];carga(L,q[0],q[1],58,J.car,ROS,12,f)}if(J.des)destello(L,J.dx_||132,J.dy_||116,J.des*1.1,J.des,12,f+3,SOL);
 neon(L,[[130,0,264,140]],NEO,8,{co:.42,ai:9});neon(L,[[0,140,264,232]],NEC,5,{co:.46,ai:9});
 return L}
/* especial: la cabeza hace erupción. cohetes, focos y canastillas salen del hueco en abanico y caen */
function volcan(L,J,F,f){var x0=J.H[0]+6,y0=J.H[1]-16-F.ab[f]*.6,i,o={fx:1,li:-1};for(i=0;i<20;i++){var u=md(J.vol+i*.381,1),s=i%2?1:-1,vx=(.3+hh(i,3,5)*.85)*s,X=function(u){return x0+vx*112*u+s*17},Y=function(u){return y0-(1.5+hh(i,7,2)*.9)*74*u+118*u*u},x=X(u),y=Y(u),u2=mx(0,u-.17);if(x<12||x>252||y<11||y>222)continue;if(i%5===0){canasta(L,x,y-7,-vx*u*2.4,.66,TC[(i/5)%4],{});continue}if(i%5===3){foco(L,x,y,4.2-u*1.4,1);continue}
  L.tubo([X(u2),Y(u2),.5,mz(X(u2),x,.6),mz(Y(u2),y,.6),2.8-u,x,y,4-u*1.5],[ROS,CIA,VER,ORO][i%4],function(X,Y,A){return A.u>.7?4:A.u>.35?3:2},o)}}
/* ═════════ 11b · FASE 3 EN MOVIMIENTO ═════════ */
var BB3=base3();function AB3(o){return dif(BB3,o)}
/* todo el cuerpo se mueve junto: hombro, cabeza y garras van con el pecho; h extra para la cabeza */
function cuerpo3(c,dx,dy,k){["S","H","K1","K2"].forEach(function(e){var v=c[e]||[0,0];c[e]=[v[0]+dx,v[1]+dy]});["W1","W2"].forEach(function(e){var v=(c[e]||[0,0,0,0,0]).slice();v[0]+=dx*(k||.8);v[1]+=dy*(k||.8);c[e]=v});return c}
var D3={
idle:{f:function(c,f,n,w){var s=sin(w),z=sin(w-.7);c.fL=.2*s;c.fR=.2*sin(w-.25)+.2*sin(.25);c.yL=.1*cos(w)-.1;c.yR=.14*cos(w)-.14;c.pL=.12*cos(w)-.12;c.pR=.14*cos(w)-.14;cuerpo3(c,1.6*sin(w-.4)+1.6*sin(.4),5*(z+sin(.7))*-1,.7);
  c.inc=.07*sin(w-1.2)+.07*sin(1.2);c.hr=.05*sin(w-1)+.05*sin(1);c.hy=.05*s;c.W1[2]+=.12*sin(w-1.3)+.12*sin(1.3);c.W1[4]+=[0,.1,.25,.1,-.2,-.25,0,.2,.2,.1,0,0][f];c.W2[2]+=.14*sin(w-1.6)+.14*sin(1.6);c.W2[4]+=[0,0,0,.1,.3,.1,0,0,.2,.3,.1,0][f];c.mi=[[0,0],[0,0],[-.2,.1],[-.5,.2],[-.5,.2],[-.2,0],[0,0],[.2,.1],[.2,.1],[0,0],[0,0],[0,0]][f];c.pe=[0,0,0,0,0,0,0,0,0,.6,1,.4][f];c.bo=.08*sin(w*2)}},
/* latigazo por debajo: enrolla la garra atrás, barre el piso y truena arriba a la derecha */
ata:{k:[[0,{}],[2,AB3({S:[126,108],inc:.18,cu:.1,H:[142,92],hr:-.24,hy:.1,ab:7,tt:.02,dx:0,fL:.78,yL:-.78,fR:.1,yR:.62,K1:[118,168],W1:[72,190,1.15,1.05,.9],K2:[88,96],W2:[60,110,1.7,.86,.6],g:"aprieta"}),"o"],[3,AB3({S:[122,112],inc:.34,H:[146,98],hr:0,ab:16,fL:.6,yL:-.7,fR:.0,yR:.5,K1:[128,176],W1:[138,186,1.0,1.12,.9],K2:[84,110],W2:[54,122,1.5,.9,.6],g:"grito"}),"l"],[4,AB3({S:[118,115],inc:.66,H:[147,106],hr:.16,ab:30,fL:.42,yL:-.7,fR:-.1,yR:.36,K1:[164,174],W1:[188,168,-.9,1.22,.7],K2:[80,122],W2:[48,138,1.2,.92,.5],g:"grito"}),"l"],[5,AB3({S:[113,116],inc:.95,cu:.12,H:[146,112],hr:.26,hy:.42,ab:36,tt:.3,fL:.36,yL:-.74,fR:-.12,yR:.34,K1:[154,154],W1:[190,147,-1.5,1.5,.1],K2:[78,128],W2:[46,150,1,.93,.3],g:"grito"}),"i"],[6.3,AB3({S:[113,117],inc:.98,cu:.12,H:[146,106],hr:.28,hy:.42,ab:38,tt:.24,fL:.32,yL:-.76,fR:-.14,yR:.36,K1:[154,155],W1:[189,149,-1.48,1.48,.16],K2:[78,130],W2:[46,152,.95,.93,.3],g:"grito"})],[8.4,AB3({S:[118,118],inc:.42,H:[146,108],hr:.06,ab:18,fL:.6,yL:-.72,fR:-.3,yR:.46,K1:[166,158],W1:[190,162,-.8,1.3,.5],W2:[50,142,1.2,.93,.2],g:"aprieta"}),"o"],[10,{S:[0,-2],H:[1,-3],ab:-4,hr:-.04,W1:[-3,3,.1,0,.1]}],[11.6,{}]],
 f:function(c,f){c.go=f===5?1:f===6?2:f===7?3:0;c.es_=f>=3&&f<=5;if(f===5||f===6){var t=tiembla(f,1.4);c.W1[0]+=t[0];c.W1[1]+=t[1]}}}};
/* resto de la fase 3 */
/* vuela de lado: aletea dos veces por vuelta, el cuerpo se le queda atrás */
D3.run={f:function(c,f,n,w){var s=sin(w*2),k=cos(w*2),d=sin(w*2-1);function pon(o){o=AB3(o);for(var q in o)c[q]=o[q]}
  pon({S:[116,119-5*k],inc:.98+.08*d,cu:.12,H:[148+1.5*d,109-5*cos(w*2-.6)],hr:.3+.06*sin(w*2-1.2),hy:.44,ab:23,dx:-4,tt:-.02,fL:.42+.26*s,yL:-.68+.12*k,pL:.1+.22*k,fR:-.2+.34*sin(w*2-.3),yR:.42+.14*k,pR:.06+.22*k,K1:[170,141-4*k],W1:[188+5*sin(w*2-.8),151-6*cos(w*2-.8),-1.0+.16*sin(w*2-1.4),1.2,.5+.25*d],K2:[82,119-4*cos(w*2-1)],W2:[51,125-6*cos(w*2-1.4),1.55+.14*sin(w*2-2),.9,.2],vi:1.3});
  c.mi=[.4,.1];c.bo=.08*k;c.co=[[28,176,14,0,9,0,9],[222,40,17,6,9,2,10]]}};
var ANT3=AB3({S:[126,112],inc:.2,cu:.1,H:[144,98],hr:-.22,hy:.12,ab:6,tt:.0,dx:0,fL:.72,yL:-.8,fR:.02,yR:.62,K1:[120,166],W1:[78,184,1.1,1.05,.9],K2:[90,104],W2:[62,116,1.7,.86,.6],g:"aprieta"});
D3.tele={k:[[0,{}],[3,ANT3,"io"],[7,ANT3]],f:function(c,f){if(f>2){var t=tiembla(f,1.7);c.H=[c.H[0]+t[0],c.H[1]+t[1]];c.W1=c.W1.slice();c.W1[0]+=t[1];c.W1[1]+=t[0];c.ab+=f%2?5:0;c.tt+=.05*(f%2?1:-1);c.fL+=.05*(f%2?1:-1);c.fR+=.05*(f%2?-1:1);c.car=(f%4)/4+.05}c.co=null}};
/* guillotina: alza la media luna y la deja caer con todo el cuerpo; rebota dos veces */
D3.atb={k:[[0,{}],[2.3,AB3({S:[112,132],inc:.12,cu:.12,H:[134,116],hr:-.26,hy:.2,ab:8,dx:0,tt:0,fL:.06,yL:-.9,fR:.82,yR:.46,pR:.4,K1:[146,158],W1:[158,174,.2,1.14,.1],K2:[82,146],W2:[60,162,.7,.9,.7],g:"aprieta"}),"o"],[3.4,AB3({S:[116,120],inc:.36,H:[142,104],hr:.0,ab:18,fL:.3,yL:-.8,fR:.36,yR:.36,pR:.24,K1:[156,150],W1:[170,166,.1,1.16,.4],K2:[80,136],W2:[52,150,1,.9,.8],g:"grito"}),"l"],[4.2,AB3({S:[119,116],inc:.6,H:[146,104],hr:.18,ab:30,fL:.5,yL:-.76,fR:-.3,yR:.24,K1:[150,146],W1:[160,160,.3,1.14,.5],K2:[78,126],W2:[48,138,1.3,.9,.8],g:"grito"}),"l"],[5,AB3({S:[116,117],inc:.98,cu:.14,H:[143,112],hr:.36,hy:.46,ab:40,dx:7,tt:.36,fL:.78,yL:-.86,fR:-.84,yR:.2,pR:-.1,K1:[142,148],W1:[148,164,.5,1.12,.2],K2:[74,120],W2:[46,124,1.7,.9,.8],g:"grito"}),"i"],[6.1,AB3({S:[117,113],inc:.86,cu:.12,H:[145,106],hr:.26,hy:.44,ab:16,dx:0,tt:.1,fL:.56,yL:-.8,fR:-.62,yR:.24,K1:[144,144],W1:[152,160,.4,1.12,.3],K2:[76,122],W2:[47,128,1.6,.9,.6],g:"risa"}),"o"],[7,AB3({S:[116,117],inc:.92,cu:.13,H:[143,111],hr:.32,hy:.44,ab:30,dx:4,tt:.26,fL:.7,yL:-.84,fR:-.82,yR:.2,pR:-.08,K1:[142,148],W1:[149,165,.45,1.12,.2],K2:[74,122],W2:[46,128,1.6,.9,.6],g:"risa"}),"i"],[9,AB3({S:[118,118],inc:.6,H:[145,108],hr:.14,ab:22,fL:.5,yL:-.66,fR:-.46,yR:.28,W1:[176,162,-.1,1.18,.4],W2:[47,138,1.2,.92,.3],g:"aprieta"}),"io"],[10.4,{S:[0,-2],H:[0,-3],fR:.05,ab:3}],[11.8,{}]],
 f:function(c,f){c.er=f>=3&&f<=5;c.nx=204;c.nw=44;if(f===5){c.nu=.12;c.gp=44;c.ch=.18}if(f===6){c.nu=.42;c.ch=.45}if(f===7){c.nu=.7;c.ch=.75}c.co=null}};
/* erupción: aprieta la tapa, y la cabeza truena como volcán de feria */
D3.esp=(function(){var P=AB3({S:[122,126],inc:.16,cu:.06,H:[142,124],hr:.04,hy:.2,ab:50,dx:0,tt:.04,fL:.66,yL:-.62,pL:.3,fR:.5,yR:.34,pR:.3,K1:[172,152],W1:[204,146,-1.9,1.14,1],K2:[84,154],W2:[52,154,1.8,.92,1],g:"grito"});return{k:[[0,{}],[1.8,AB3({S:[121,126],inc:.3,H:[142,124],hr:.14,ab:1,dx:0,tt:0,fL:-.1,yL:-.8,fR:-.7,yR:.6,K1:[162,166],W1:[170,176,.5,1.14,0],K2:[92,152],W2:[78,176,-.4,.9,0],g:"aprieta"}),"o"],[3.5,P,"x"],[8.4,P],[10.2,AB3({S:[120,120],ab:12,H:[146,112],hr:.2,fL:.3,fR:-.4,g:"risa"}),"io"],[11.8,{}]],
 f:function(c,f){c.co=null;if(f===2){var t=tiembla(f,2);c.H=[c.H[0]+t[0],c.H[1]+t[1]]}if(f>=3&&f<=9){var u=(f-4)/5,a=u*TAU;c.vol=u;if(f>3&&f<9){c.S=[c.S[0]+1.4*sin(a),c.S[1]+2.4*cos(a)];c.H=[c.H[0]+2*sin(a-1),c.H[1]+2.6*cos(a-.8)];c.ab+=5*sin(a);c.tt+=.1*sin(a-1);c.fL+=.12*sin(a);c.fR+=.12*sin(a-.4);c.W1=c.W1.slice();c.W2=c.W2.slice();c.W1[1]+=4*sin(a);c.W1[2]+=.2*cos(a);c.W2[1]-=4*sin(a);c.W2[2]+=.2*sin(a)}}}}})();
/* marioneta sin quien la mueva: todo cuelga, la tapa de lado, ojos de espiral */
D3.tired={f:function(c,f,n,w){var s=sin(w),d=sin(w-.8),e=sin(w-1.5);function pon(o){o=AB3(o);for(var q in o)c[q]=o[q]}
  pon({S:[122+3*s,117+1.6*cos(w*2)],inc:.05-.07*d,cu:.02-.03*d,H:[148+4*d,140+1.6*cos(w*2-.8)],hr:.52+.07*e,hy:.24,hp:.24,ab:19+2*cos(w*2-1),dx:20+3*e,tt:.72+.12*e,fL:-.36+.05*s,yL:-.8,pL:.0,fR:-.92+.05*d,yR:.66,pR:.1,K1:[160+3*d,154],W1:[172+4*e,173,-.02+.1*e,1.18,.3],K2:[92+2*d,142],W2:[80+4*e,172,.06+.12*e,.92,.3],a1:[104,177,1.05],a2:[128,175,.95],g:"mareo"});
  c.es=f/n*2;c.apa=.35+.45*f/n;c.abx=1;c.bo=.1*s;c.co=null}};
D3.hit={k:[[-1,{}],[0,AB3({S:[110,114],inc:.92,cu:.1,H:[132,100],hr:-.36,hy:.12,ab:46,dx:-14,tt:-.5,fL:.8,yL:-.92,fR:.16,yR:.6,K1:[152,128],W1:[190,114,-1.9,1.18,1],K2:[78,112],W2:[52,98,2.1,.9,1],g:"dolor"})],[1,AB3({S:[108,116],inc:1,cu:.1,H:[128,104],hr:-.42,hy:.12,ab:36,dx:-16,tt:-.56,fL:.7,yL:-.9,fR:.1,yR:.6,K1:[150,132],W1:[188,120,-1.8,1.18,.9],K2:[78,116],W2:[52,104,2,.9,.9],g:"dolor"})],[3.8,{}]],f:function(c,f){c.co=null;if(f===0)c.br_=[172,92,20,0]}};
/* burla: la cabeza le aplaude sola como muñeco de ventrílocuo y las garras le siguen el ritmo */
D3.burla={f:function(c,f,n,w){var t=[0,.5,1,1,1,1,1,1,1,1,.5,.06][f],b=f%2?1:0,P=AB3({S:[122,118-b*5],inc:.3-b*.1,H:[146,114-b*7],hr:.02+(f%4<2?.16:-.1),hy:.26,ab:b?42:2,dx:b?(f%4<2?6:-4):0,tt:b?(f%4<2?.26:-.2):0,fL:.36+b*.24,yL:-.7,fR:-.52+b*.3,yR:.44,K1:[190,160],W1:[176-b*-10,176,1.0-b*.3,1.16,b?.7:.1],K2:[82,150],W2:[96-b*12,176,-1.0+b*.3,1.02,b?.7:.1]}),q;for(q in P)c[q]=mezcla(Array.isArray(P[q])?[0,0,0,0,0]:0,P[q],t);
  c.g=f<2||f>10?"carca":"risa";if(f>1&&f<10&&!b)c.br_=[136,200,11,1];c.co=null;if(f===0)delete c.g}};
/* la transformación: la sierra se parte en dos, las mitades se alzan y la tapa truena */
D3.entra={f:function(c,f,n){function pon(o){o=AB3(o);for(var q in o)c[q]=o[q]}c.co=null;
  if(f===0){c.F2=["hit",0];return}if(f===1){c.F2=["esp",5];c.car=.3;return}if(f===2){c.F2=["esp",6];c.car=.7;c.des=40;return}if(f===3){c.F2=["esp",7];c.des=112;return}
  if(f===4){pon({dL:1,pLa:[112,150],dR:1,pRa:[142,152],fL:-.1,yL:-.78,fR:-.5,yR:.6});c.sinB=1;c.des=74;c.dy_=126;c.tor=[150,58,.5];return}
  if(f===5){pon({dL:1,pLa:[114,140],dR:1,pRa:[138,146],fL:.3,yL:-.62,fR:-.1,yR:.42});c.sinB=1;c.des=24;c.dy_=120;c.tor=[176,34,1.2];return}
  if(f===6){pon({S:[122,122],inc:.16,H:[146,116],hr:.3,ab:0,dx:0,tt:0,fL:.72,yL:-.66,fR:.4,yR:.4,K1:[164,160],W1:[176,172,0,1.16,0],K2:[88,146],W2:[70,164,.4,.9,0],g:"dormido"});c.abx=1;c.tor=[198,22,2]}
  if(f===7){pon({S:[120,108],inc:.42,H:[146,100],hr:.0,ab:3,dx:0,tt:.02,fL:.1,yL:-.78,fR:-.6,yR:.4,K1:[164,138],W1:[182,146,-.5,1.18,.3],K2:[80,120],W2:[48,128,1.1,.92,.2],g:"susto"});c.abx=1;c.tor=[186,20,3];c.nu=.2;c.nx=128}
  if(f===8){pon({S:[119,122],inc:.6,H:[146,122],hr:.2,ab:58,dx:3,tt:.12,fL:.66,yL:-.6,fR:.0,yR:.32,K1:[168,140],W1:[196,132,-1.7,1.22,1],K2:[78,122],W2:[46,120,1.9,.93,1],g:"grito"});c.abx=1;c.vol=.12;c.nu=.55;c.nx=128}
  if(f===9){pon({S:[119,112],H:[147,102],hr:.1,ab:12,dx:0,tt:.02,fL:.4,fR:-.36,W1:[190,150,-.8,1.2,.7],g:"risa"});c.abx=1;c.vol=.36}
  if(f===10){pon({S:[119,117],H:[147,108],hr:.2,ab:38,dx:5,tt:.3,fL:.6,fR:-.2,W1:[186,160,-.3,1.2,.4],g:"risa"});c.abx=1;c.vol=.62}
  if(f===11){pon({ab:22,tt:.14,H:[147,103],fL:.46,fR:-.33,g:"carca"});c.abx=1}if(f===12){pon({ab:29,tt:.22,g:"carca"});c.abx=1}if(f===13)c.abx=1}};
/* derrota: se le revientan los cables, cae sentado entre sus dos medias lunas… y le cae el tornillo: por fin embona, y se duerme entero */
D3.ko={f:function(c,f,n){function pon(o){o=AB3(o);for(var q in o)c[q]=o[q]}c.co=null;c.abx=1;c.apa=[0,.1,.2,.35,.5,.6,.7,.8,.88,.94,1.1,1.1][f];
  if(f===0){pon({S:[110,114],inc:.92,H:[132,100],hr:-.36,hy:.12,ab:46,dx:-14,tt:-.5,fL:.8,yL:-.92,fR:.16,yR:.6,K1:[152,128],W1:[190,114,-1.9,1.18,1],K2:[78,112],W2:[52,98,2.1,.9,1],g:"dolor"});c.br_=[172,92,20,0];return}
  if(f===1){pon({S:[119,116],inc:.3,H:[146,106],hr:.04,ab:24,tt:.1,fL:.3,fR:-.4,W1:[184,170,-.1,1.2,.8],W2:[52,154,.8,.93,.8],g:"susto"});c.mi=[-.8,.6];c.br_=[96,64,16,1];return}
  if(f===2){pon({S:[126,120],inc:-.1,H:[152,112],hr:.34,ab:30,dx:8,tt:.4,dL:1,pLa:[112,152],fL:-.22,yL:-.84,fR:-.24,K2:[104,142],W2:[88,166,.3,.93,.8],W1:[182,172,0,1.2,.8],a1:[118,190,.3],a2:[146,186,.2],g:"susto"});c.rot=1;return}
  if(f===3){pon({S:[122,134],inc:.1,H:[148,120],hr:.0,ab:40,dx:0,tt:-.1,dL:1,pLa:[108,196],fL:-.05,yL:-.78,dR:1,pRa:[152,168],fR:-.5,yR:.6,K2:[92,132],W2:[74,112,2.4,.93,1],K1:[176,132],W1:[196,116,-2.4,1.18,1],a1:[128,196,-.2],a2:[156,190,-.3],g:"grito"});c.rot=2;c.br_=[176,120,16,1];return}
  var T={dL:1,pLa:[110,214],fL:.02,yL:-.8,pL:.04,dR:1,pRa:[162,214],fR:.02,yR:.8,pR:.04,S:[122,158],inc:.16,cu:.1,H:[146,142],hr:.2,hy:.26,hp:.14,dx:0,tt:0,ab:0,K1:[172,178],W1:[200,192,-1.3,1.12,.35],K2:[92,178],W2:[66,196,1.25,.92,.3],a1:[166,207,-.7],a2:[184,205,-.85]};
  function m(o){var r={},q;for(q in T)r[q]=T[q];for(q in o)r[q]=o[q];pon(r);c.rot=2;c.fijo=1}
  if(f===4){m({S:[122,150],H:[146,132],ab:52,dx:-2,tt:-.16,hr:0,fL:-.04,fR:.3,yR:.7,pRa:[158,204],K1:[180,150],W1:[200,134,-2.2,1.12,1],K2:[84,150],W2:[62,132,2.3,.92,1],a1:[164,192,-.9],a2:[182,184,-1.1],g:"susto"})}
  if(f===5){m({S:[122,164],H:[146,152],ab:3,tt:.04,hr:.3,fL:.1,fR:-.03,g:"dolor"});c.nu=.12;c.nw=74;c.gp=54}
  if(f===6){m({S:[122,155],H:[146,138],ab:34,dx:4,tt:.3,hr:.1,fL:-.02,fR:.08,g:"mareo"});c.es=.3;c.nu=.42;c.nw=74}
  if(f===7){m({S:[122,159],H:[146,144],ab:0,hr:.2,g:"mareo"});c.es=.7;c.nu=.72;c.nw=74;c.tor=[140,30,.3]}
  if(f===8){m({S:[122,158],H:[146,143],hr:.06,g:"duda"});c.mi=[-.5,1];c.tor=[137,72,-.1]}
  if(f===9){m({S:[122,161],H:[146,147],hr:.1,tl:.0,g:"susto"});c.br_=[139,106,17,0]}
  if(f===10){m({tl:0,hr:.18,g:"dormido"})}
  if(f===11){m({S:[122,159],H:[146,143.4],tl:0,hr:.24,g:"dormido"});c.br_=[206,70,9,2]}}};
/* ═════════ REGISTRO ═════════ */
function fin(L){return solos(L.junta([CIA,OJO,FOC],2)).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function FA(fn,cara){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFR,cps:CPS,vuelta:VUE,u:24,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.rueda={fases:[FA(fase1,[180,98]),FA(fase2,[140,106]),FA(fase3,[148,92])]};
})();
