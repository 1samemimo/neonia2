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
function carga(L,x,y,r,t,R,n,k){n=n||9;k=k||1;var o={fx:1,li:-1};for(var i=0;i<n;i++){var a=i/n*TAU+(i%2)*.2+k*.3,u=1-md(t+i*.37,1),q=r*(.74+u*.42),l=r*(.1+.3*u*(1-u)*2),c=cos(a),s=sin(a)*.92;L.poly([x+c*q-s*1.3,y+s*q+c*1.3,x+c*(q+l),y+s*(q+l),x+c*q+s*1.3,y+s*q-c*1.3,x+c*(q-l*.4),y+s*(q-l*.4)],R,u>.6?3:4,o)}}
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
 function te(X,Y){var p=iv(X,Y),r=Math.hypot(p[0],p[1]);if(r<r0||r>r1)return false;var a=at(p[1],p[0]);if(a0!=null){var q=md(a-a0,TAU),dj=op.dj?op.dj((r-r0)/(r1-r0)):0;if(q>da-dj)return false;if(q<dj)return false;a=a0+q}A.r=r;A.a=a;A.u=(r-r0)/(r1-r0);A.nx=X;A.ny=Y;return true}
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
function tira(L,p,w,C){var q=[],i;for(i=0;i<p.length;i+=2)q.push(p[i],p[i+1],w);return L.tubo(q,C,function(x,y,A){var z=md(A.s,10);if(z<1.1)return 1;if(ab(A.w)>.72)return 2;if(z>3.6&&z<7.4&&ab(A.w)<.42)return 1;return A.nx*-.5-A.ny*.6>-.2?4:3},{D:6})}
/* cohete: trazo que sube y estalla. r radio, u 0..1 madurez */
function estallido(L,x,y,r,u,C,n,se){n=n||9;var o={fx:1,li:-1};for(var i=0;i<n;i++){var a=(i+hh(i,se,2)*.3)/n*TAU,q=r*(.82+hh(i,se,1)*.3),c=cos(a),s=sin(a),r0=q*mz(.12,.55,u),r1=q;L.tubo([x+c*r0,y+s*r0,.5,x+c*mz(r0,r1,.7),y+s*mz(r0,r1,.7)+u*2,1.1*(1.2-u*.4),x+c*r1,y+s*r1+u*3.4,.8],C,function(x,y,A){return A.u>.62?4:A.u>.3?3:2},o);L.pt(x+c*(r1+3),y+s*(r1+3)+u*4,C,3,{fx:1})}if(u<.7)L.ell(x,y,r*.13+1,r*.13+1,C,4,o)}
/* impacto en el piso: estrella de picos aplastada */
function golpe(L,x,y,rx,ry,C,se){[[1,2],[.72,3],[.42,4]].forEach(function(q){var p=[];for(var i=0;i<18;i++){var a=i/18*TAU+.1,k=(i%2?.4:.75+hh(i,se,1)*.45)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,C,q[1],{fx:1,li:-1})})}
/* estela del latigazo: media luna que engorda hacia el golpe. p=[x,y,…] curva, w ancho máximo */
function estela(L,p,w,C){var q=[],n=p.length/2;for(var i=0;i<n;i++)q.push(p[i*2],p[i*2+1],mx(.5,w*Math.pow(i/(n-1),1.3)));L.tubo(q,C,function(x,y,A){return A.w>.35?1:A.w>-.35?2:A.w>-.75?3:4},{fx:1,li:-1,D:8,sb:1})}
/* ═════════ 05 · CARA DE SOL ═════════ disco de madera pintada con domo; los rasgos viven en coordenadas de cara (u derecha, v arriba, -1..1) y se proyectan,
   así voltea sin deformarse. o={x,y,r,yaw,pit,rol,k · ra giro de rayos · g gesto · R rampa}
   g={ci,cd:[alto,giro,arco] cejas · oi,od:[apertura,mirada x,mirada y] · b:[apertura 0..1,sonrisa,ladeo,mueca] · bi giro del bigote · le lengua} */
function sol(L,o){var r=o.r,V=camara({x:o.x,y:o.y,yaw:o.yaw||0,pit:o.pit||0,rol:o.rol||0,k:o.k||1,D:300}),k=o.k||1,G={V:V},R=o.R||SOL,b=o.b||0,do_=.36,i,j,g=o.g,u,v,p,q;
 function P(u,v,e){var h=sq2(1-u*u-v*v)*do_+(e||0);return V(u*r,v*r,h*r)}
 function pr(l,e){var a=[];for(var i=0;i<l.length;i+=2){var q=P(l[i],l[i+1],typeof e==="function"?e(l[i],l[i+1]):e);a.push(q[0],q[1])}return a}
 function prT(l,e){var a=[];for(var i=0;i<l.length;i+=3){var q=P(l[i],l[i+1],e);a.push(q[0],q[1],l[i+2]*k*r/34)}return a}
 function F0(a,l,z){return V(cos(a)*l*r,sin(a)*l*r,z)}
 G.P=P;var C=V(0,0,0),c0=V(0,0,do_*r);G.C=C;
 /* rayos: picos de dos caras y llamas rojas */
 var nr=o.nr||14;for(j=1;j>=0;j--)for(i=0;i<nr;i++){if(i%2!==j)continue;var a=i/nr*TAU+(o.ra||0),e=TAU/nr,l=j?1.38+hh(i,2,1)*.12:1.5+hh(i,5,1)*.24;if(o.rl)l*=o.rl(a,i);
  if(j){var w=.09,pp=[];[[.9,0,.17],[1.06,.05,.15],[1.2,-.06,.1],[l,.06,.012]].forEach(function(z){var q=F0(a+z[1],z[0],-3);pp.push(q[0],q[1],z[2]*r*k)});L.tubo(pp,ROJ,function(x,y,A){return(A.w<-.12?3:2)+(luzN(A.nx,A.ny)>.45?1:0)+b},{})}
  else{var m=F0(a,.88,-2),t=F0(a,l,-2),s1=F0(a-e*.52,.9,-2),s2=F0(a+e*.52,.9,-2),gg=++L.n;[s1,s2].forEach(function(s){var d=N2(s[0]-m[0],s[1]-m[1]),v=luzN(d[0],d[1]);L.poly([m[0],m[1],t[0],t[1],s[0],s[1]],R,(v>.2?4:v>-.35?3:2)+b,{g:gg})})}}
 /* canto, filo de oro y tabla */
 var gc=++L.n;for(i=-8;i<=0;i+=1.5)L.poly(circ(V,i,r),R,1,{g:gc,li:i<-7?0:-1});
 function lz(X,Y){return luzN((X-C[0])/r/k,(Y-C[1])/r/k)}
 G.f=L.poly(circ(V,0,r),ORO,function(X,Y){var l=lz(X,Y);return(l>.35?4:l>-.3?3:2)+b},{});
 var iv=plano(V,0,r*1.1),ivz=plano(V,do_*r*.8,r*1.1);G.iv=function(X,Y){var p=iv(X,Y);return[p[0]/r,p[1]/r]};
 /* la cara se talla en 12 facetas: luz arriba a la izquierda, sombra en gajo */
 var c=G.c=L.poly(circ(V,1.5,r*.9),R,function(X,Y){var dx=(X-c0[0]*.55-C[0]*.45)/r/k,dy=(Y-c0[1]*.55-C[1]*.45)/r/k,h=Math.hypot(dx,dy),an=rd((at(dy,dx)+.2)/(TAU/12))*(TAU/12)-.2,l=luzN(cos(an),sin(an))*h;return(l>.6?5:l>-.34?4:l>-.64?3:2)+b},{li:0,lr:R});
 var ON={en:c};function en(o){o=o||{};o.en=c;return o}
 /* planos de la cara: cuencas, pómulos, barbilla */
 L.cur(pr([-.74,.3,-.4,.46,-.1,.3,-.12,.02,-.4,-.08,-.68,.06]),R,3+b,en());L.cur(pr([.72,.3,.4,.46,.1,.3,.12,.02,.4,-.08,.66,.06]),R,3+b,en());
 /* pintura descarapelada: tres racimos con la madera abajo */
 (o.des||[[-.5,.62,1],[.3,-.8,.8],[.74,.34,.7]]).forEach(function(d,n){var l=[];for(var i=0;i<7;i++){var a=i/7*TAU,q=(.06+hh(i,n,7)*.07)*d[2];l.push(d[0]+cos(a)*q*1.5,d[1]+sin(a)*q)}L.poly(pr(l),R,2+b,en());L.poly(pr(l.map(function(v,i){return i%2?v+.03:v-.02})),R,1,en())});
 /* cachetes */
 [[-.64,-.14,.18],[.63,-.14,.18]].forEach(function(e,i){var l=[],m=[];for(var j=0;j<16;j++){var a=j/16*TAU;l.push(e[0]+cos(a)*e[2],e[1]+sin(a)*e[2]);m.push(e[0]-.05+cos(a)*e[2]*.5,e[1]+.05+sin(a)*e[2]*.46)}L.poly(pr(l),ROS,2+b,en());L.poly(pr(m),ROS,3+b,en())});
 /* boca: se resuelve pixel por pixel en el plano de la cara */
 var B1=g.b,ap=B1[0],sm=B1[1],la=B1[2]||0,mu=B1[3]||0,U0=-.6+mu*.1,U1=.6+mu*.1,ivb=plano(V,do_*r*.72,r*1.1),yb=-.27-(1-ap)*.02;
 function vt(s){var z=2*s-1;return yb+sm*.24*z*z+la*z*.12}function vb(s){var z=ab(2*s-1);return vt(s)-(.1+ap*.52)*Math.pow(1-Math.pow(z,2.6),.62)}
 function sb_(X,Y){var p=ivb(X,Y),u=p[0]/r,v=p[1]/r;return[(u-U0)/(U1-U0),v]}
 var bb=cj(pr([-.72,.1,.72,.1,.72,-1,-.72,-1])),nd=8,dl=o.dl||0;
 function zona(X,Y){var q=sb_(X,Y),s=q[0],v=q[1];if(s<0||s>1)return null;var t=vt(s),d=vb(s);if(v>t||v<d)return null;var h=t-d,ta=mn(h*.56,.24),tb=mn(h*.4,.17),fr=md(s*nd,1),z=2*s-1;
  if(v>t-ta*(dl?1-ab(fr-.5)*1.1*dl:1))return[DIE,fr<.13?0:v<t-ta+.05?2:fr>.78?2:3,fl(s*nd)===5];var f2=md(s*nd+.5,1);if(v<d+tb*(1-z*z*.3)*(dl?1-ab(f2-.5)*1.1*dl:1))return[DIE,f2<.14?0:v<d+.05?1:2,0];
  if(g.le!==0&&v<d+h*.46&&ab(z)<.62)return[BOC,v>d+h*.4?4:3,0];return[BOC,ab(z)>.7?0:1,0]}
 G.b=L.f(function(X,Y){return!!zona(X,Y)},bb,function(X,Y){var z=zona(X,Y);return z[2]?ORO:z[0]},function(X,Y){return zona(X,Y)[1]},{lr:BIG,li:0,no:[]});
 /* comisuras y labio de abajo */
 [[0,-1],[1,1]].forEach(function(e){var u=mz(U0,U1,e[0]),v=vt(e[0]);L.ln(pr([u-e[1]*.02,v-.03,u+e[1]*.07,v+.06,u+e[1]*.08,v+.15]),BIG,1,en({sp:1}))});
 var lb=[];for(i=2;i<=8;i++)lb.push(mz(U0,U1,i/10),vb(i/10)-.05);L.ln(pr(lb),R,2+b,en({sp:1}));lb=[];for(i=3;i<=6;i++)lb.push(mz(U0,U1,i/10),vb(i/10)-.1);L.ln(pr(lb),R,5+b,en({sp:1}));
 /* ojos */
 [[-.36,.17,g.oi,-1],[.35,.17,g.od,1]].forEach(function(E){var x=E[0],y=E[1],ap=E[2][0],mxx=E[2][1],my=E[2][2],s=E[3],w=.235,h=.2;
  if(E[2][3]){/* espiral de mareado */}
  if(ap<.12){L.ln(pr([x-w,y-.02,x,y-.1,x+w,y-.02]),BIG,0,{sp:1,g:2});L.ln(pr([x-w*.8,y-.1,x,y-.17,x+w*.8,y-.1]),R,2+b,en({sp:1}));return}
  var top=h*(ap*1.35-.35),o1=[x-w,y-.03,x-w*.62,mn(y+h*.8,y+top+.02),x,y+top+.03,x+w*.62,mn(y+h*.8,y+top+.02),x+w,y-.03,x+w*.6,y-h*.75,x,y-h,x-w*.6,y-h*.75];
  L.cur(pr(crece(o1.map(function(v){return v*r}),.05*r).map(function(v){return v/r})),BIG,0,en({D:4}));
  var gs=L.cur(pr(o1),OJO,function(X,Y){var p=G.iv(X,Y);return 3},{li:-1,D:5}),ir=[],pu=[],I=.125,ix=x+mxx*.1,iy=y-.02+my*.08;for(i=0;i<14;i++){var a=i/14*TAU;ir.push(ix+cos(a)*I,iy+sin(a)*I);pu.push(ix+cos(a)*I*.5,iy+sin(a)*I*.55)}
  /* sombra del párpado sobre el globo */
  L.ln(pr([x-w*.9,y+.0,x-w*.55,mn(y+h*.74,y+top-.03),x,y+top-.02,x+w*.55,mn(y+h*.74,y+top-.03),x+w*.9,y+.0]),OJO,1,{en:gs,sp:1});
  var RI=o.RI||CIA,cy=P(ix,iy)[1];L.poly(pr(ir),RI,function(X,Y){return Y<cy-.5?1:2},{en:gs});var gi=L.poly(pr(ir.map(function(v,i){return i%2?iy+(v-iy)*.78:ix+(v-ix)*.78})),RI,function(X,Y){return Y>cy+1?3:2},{en:gs});L.poly(pr(pu),BIG,0,{en:gs});q=P(ix-.055,iy+.07);L.rec(rd(q[0])-1,rd(q[1])-1,2*mx(1,rd(k)),2,OJO,3,{en:gs});
  /* párpado grueso */
  L.ln(pr([x-w-.03,y-.0,x-w*.6,mn(y+h*.84,y+top+.05),x,y+top+.07,x+w*.6,mn(y+h*.84,y+top+.05),x+w+.03,y-.0]),BIG,0,{sp:1,g:2,gx:0,li:-1});
  if(ap<.95)L.ln(pr([x-w*.7,y+h*.95,x,y+h*1.2,x+w*.7,y+h*.95]),R,2+b,en({sp:1}));L.ln(pr([x-w*.5,y-h*1.2,x+w*.1,y-h*1.42,x+w*.6,y-h*1.2]),R,2+b,en({sp:1}))});
 /* nariz: lomo claro, costado y base en sombra */
 var no=L.poly([].concat(pr([-.05,.28],.02),pr([-.09,.02],.16),pr([-.17,-.1],.2),pr([-.13,-.2],.2),pr([.02,-.25],.24),pr([.15,-.19],.2),pr([.17,-.08],.16),pr([.08,.04],.1),pr([.05,.28],.02)),R,4+b,{lr:R,li:1,so:[2,2,1]});
 L.poly([].concat(pr([.04,.26],.1),pr([.03,.04],.3),pr([.05,-.1],.36),pr([.2,-.08],.1),pr([.1,.06],.04),pr([.07,.28],.0)),R,2+b,{en:no});L.poly([].concat(pr([-.16,-.17],.2),pr([0,-.16],.34),pr([.18,-.14],.16),pr([.1,-.3],.2),pr([-.1,-.3],.2)),R,2+b,{en:no});
 q=P(-.02,-.04,.34);L.rec(rd(q[0])-1,rd(q[1])-1,3,2,R,5,{en:no});q=P(-.03,.12,.12);L.ln([q[0],q[1]-2,q[0],q[1]+3],R,5,{en:no});
 /* bigote de feriante: dos guías que se enroscan */
 if(o.big!==0){var bg=g.bi||0,z=.22;[-1,1].forEach(function(s){var t=s*bg;L.tubo(prT([s*.02,-.27,2.6,s*.18,-.31,3.5,s*.36,-.27,2.9,s*.52,-.15+t*.05,2,s*.62,.0+t*.1,1.4,s*.55,.1+t*.12,1.1,s*.46,.05+t*.12,.9],z),BIG,function(x,y,A){var v=luzN(A.nx,A.ny);return v>.4?4:v>-.1?3:2},{D:6,so:[1,2,1],li:0})})}
 /* cejas: bloque rojo con punta, actúan */
 [[-.38,.5,g.ci,-1],[.38,.5,g.cd,1]].forEach(function(E){var s=E[3],x=E[0],y=E[1]+E[2][0],a=E[2][1],ar=E[2][2]==null?.08:E[2][2],c=cos(a),n=sin(a);function R2(u,v){return[x+u*c-v*n,y+u*n+v*c]}
  var l=[].concat(R2(-s*.29,-.07),R2(-s*.24,.07),R2(-s*.0,.09+ar),R2(s*.22,.05+ar*.5),R2(s*.36,-.07),R2(s*.18,-.01+ar*.3),R2(0,-.03+ar*.6)),gb=L.poly(pr(sp(l,2,1,3),.1),ROJ,function(X,Y){return 2+b},{so:[1,2,1]});
  var h=[].concat(R2(-s*.25,.0),R2(-s*.22,.06),R2(0,.08+ar),R2(s*.2,.04+ar*.5),R2(s*.0,.03+ar*.8));L.poly(pr(h,.1),ROJ,3+b,{en:gb})});
 return G}
/* CANOTIER de paja: x,y centro del ala, a giro */
function canotier(L,x,y,a,k,b){var M=mco(x,y,a,k,1),g;b=b||0;function el(rx,ry,cy){var p=[];for(var i=0;i<30;i++){var t=i/30*TAU;p.push(cos(t)*rx,cy+sin(t)*ry)}return p}
 L.poly(M(el(24,6.4,1.6)),SOL,1,{});g=L.poly(M(el(24,6.4,0)),CRE,function(X,Y){var p=M.inv(X,Y);return p[0]<-6&&p[1]<1?4:p[0]>9?2:3},{li:-1});L.poly(M(el(18.4,4.2,.4)),CRE,2,{en:g});
 g=L.poly(M([-14,0,-13,-13,13,-13,14,0,8,2.6,0,3.4,-8,2.6]),CRE,function(X,Y){var p=M.inv(X,Y);return(p[0]<-3?4:p[0]<7?3:2)+b},{});
 L.poly(M([-14.4,-7,-14,0,-8,2.6,0,3.6,8,2.6,14,0,14.4,-7,8,-4.6,0,-3.6,-8,-4.6]),ROJ,function(X,Y){var p=M.inv(X,Y);return p[0]<-3?3:p[0]<7?2:1},{en:g});
 L.poly(M(el(13,3.4,-13)),CRE,function(X,Y){return 3},{lr:CRE,li:1});return M}
/* estados: base(w) + claves */
function pose(base,D,st,f,n){var w=st==="idle"?f/n*TAU:0,J=base(w),K=D[st];J.c={};if(K){J=suma(J,claves(f,K)||{});J.c=J.c||{}}return J}
