/* EL VIRUS REY · jefe de la zona 5 (la nube). Tres fases: Su majestad (reclinado en trono de ventanas), Se copió (tres células pegadas por membranas), Sin formato (flor de espinas).
   Motor de rampas compartido con antenon.js y saul.js: cada pixel guarda rampa + tono + capa; la luz se decide por planos duros y nada sale de la paleta.
   Todo cuelga de articulaciones y parámetros: base1/2/3 es el reposo y las claves de cada estado se suman encima. Se dibuja viendo a la derecha. */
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
function N2(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
function luzN(nx,ny){return-.55*nx-.75*ny}
function sq2(v){return sq(mx(0,v))}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],r);return o}
function m2(a,b,t){return[mz(a[0],b[0],t),mz(a[1],b[1],t)]}
function ik(H,T,l1,l2,s){var dx=T[0]-H[0],dy=T[1]-H[1],d=mx(1,Math.hypot(dx,dy)),D=mn(d,(l1+l2)*.998),a=(l1*l1-l2*l2+D*D)/(2*D),h=sq2(l1*l1-a*a),k=d/D;return[H[0]+dx/d*a*k-dy/d*h*s,H[1]+dy/d*a*k+dx/d*h*s]}
/* marco local: gira, escala y espeja listas de puntos (es=-1 espejo) */
function mco(x,y,a,k,es){k=k||1;es=es||1;var c=cos(a||0),s=sin(a||0);var F=function(p){var o=[];for(var i=0;i<p.length;i+=2){var X=p[i]*k,Y=p[i+1]*k*es;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o};F.inv=function(X,Y){X-=x;Y-=y;return[(X*c+Y*s)/k,(-X*s+Y*c)/k*es]};F.a=a||0;F.k=k;F.es=es;return F}
/* contraluz de neón por tramos largos, solo en la silueta de afuera. zs: zonas [x0,y0,x1,y1] */
function neon(L,zs,R,se,o){o=o||{};var w=L.w,h=L.h,ai=o.ai||12,hit=[],x,y,i,j;for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!L.r[i]||L.k[i]&1||L.r[i+1])continue;var z=0;for(j=0;j<zs.length;j++){var q=zs[j];if(x>=q[0]&&x<=q[2]&&y>=q[1]&&y<=q[3]){z=1;break}}if(!z)continue;for(j=2;j<=ai&&x+j<w;j++)if(L.r[i+j]){z=0;break}if(!z||vn(x/40,y/9,se)<(o.co||.4))continue;hit.push(i)}
 hit.forEach(function(i){L.r[i]=R;L.t[i]=o.t==null?2:o.t;L.l[i]=-1})}
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a amarillo o rosa */
var GEL=["#1b0a33","#43176e","#7a2bb4","#b04fe4","#e39bff","#fff0ff"],     /* membrana morada */
 GOX=["#22081f","#5a1449","#a3286a","#e25488","#ffa3ac","#fff0dc"],        /* membrana enojada (fase 2) */
 NUC=["#0c0518","#1f0f38","#38205e","#5b3a8c","#8d68bd"],                  /* núcleo oscuro */
 OJR=["#2a0412","#8a0f2c","#e0243c","#ff6a48","#ffd08a"],                  /* iris rojo */
 OJB=["#37274f","#8d7fb0","#d8d0e8","#fffdf2"],                            /* blanco del ojo */
 ORO=["#2b1016","#7d3a18","#c97b1c","#f6bb34","#ffe884","#fffce4"],        /* corona */
 VEN=["#1e1842","#4b4482","#7f77b2","#b7aed8","#e2dcf2","#fbf8ff"],        /* lámina de ventana */
 BAZ=["#101a4c","#2440a8","#3f78f0","#8fc4ff"],BRO=["#3c0a30","#a01c5c","#f0407e","#ffa2b8"],BNA=["#40140f","#a84416","#f58a28","#ffd27a"],BVE=["#06302c","#0f7a58","#2ad07c","#a8f8a8"],BVI=["#241050","#5a2cb0","#9458f0","#d0a8ff"], /* barras de título */
 CAB=["#0e0a20","#272049","#463c7e","#7a6fba","#b9b0ea"],                  /* forro de cable */
 MET=["#10101f","#2f3154","#5b638f","#95a2c2","#d0dae8","#fcfdf4"],        /* enchufe */
 TER=["#1e0620","#4c0c3e","#8c1a56","#cc3c70"],                            /* terciopelo del forro */
 PIE=["#4a3a66","#9a8cb4","#d9d2e4","#fdf8f0"],                            /* armiño */
 NEO=["#4a0f5e","#a81f9c","#ff48c8","#ff9ce4","#fff0fb"],                  /* neón rosa */
 NAN=["#4a1410","#b03c14","#ff7a24","#ffc06a","#fff6da"],                  /* neón naranja */
 NVE=["#083a34","#128a50","#3cf07c","#b4ffa0","#f8ffe4"],                  /* neón verde */
 CEL=["#0c2a4e","#1560a0","#2fb4f0","#9beaff","#f2ffff"];
/* ═════════ 03 · PINCELES ═════════ */
/* MASA: mancha blanda con distancia a la orilla (A.e, en pixeles) y normal suave (A.nx, A.ny). Es la base del gel y de la carne */
Z.masa=function(p,R,fo,op){op=op||{};var te=typeof p==="function"?p:enP(p),bb=op.bb||cj(p),gx=fl(bb[0])-2,gy=fl(bb[1])-2,gw=Math.ceil(bb[2])-gx+3,gh=Math.ceil(bb[3])-gy+3,n=gw*gh,D=new Float32Array(n),i,x,y,rr=op.rr||16;
 var fx=this.ox-fl(this.ox),fy=this.oy-fl(this.oy);
 for(y=0;y<gh;y++)for(x=0;x<gw;x++)D[y*gw+x]=te(x+gx+.5-fx,y+gy+.5-fy)?999:0;
 if(op.sua){var K=new Float32Array(D),K2,qq;for(qq=0;qq<op.sua;qq++){K2=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;K2[i]=(K[i]*2+(K[i-1]+K[i+1]+K[i-gw]+K[i+gw])*1.5+(K[i-gw-1]+K[i-gw+1]+K[i+gw-1]+K[i+gw+1]))/12}K=K2}for(i=0;i<n;i++)D[i]=K[i]>(op.um||.42)*999?999:0}
 for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i-1]+1,D[i-gw]+1,D[i-gw-1]+1.41,D[i-gw+1]+1.41)}
 for(y=gh-2;y>0;y--)for(x=gw-2;x>0;x--){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i+1]+1,D[i+gw]+1,D[i+gw+1]+1.41,D[i+gw-1]+1.41)}
 var S=new Float32Array(D),b=op.bl==null?3:op.bl,T;for(var q=0;q<b;q++){T=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;T[i]=(S[i]*2+S[i-1]+S[i+1]+S[i-gw]+S[i+gw])/6}S=T}
 function ix(X,Y){return(fl(Y+fy)-gy)*gw+fl(X+fx)-gx}
 return this.f(function(X,Y){var u=fl(X+fx)-gx,v=fl(Y+fy)-gy;if(u<1||v<1||u>=gw-1||v>=gh-1)return false;var i=v*gw+u;if(!D[i])return false;A.e=D[i];var dx=S[i-1]-S[i+1],dy=S[i-gw]-S[i+gw],l=Math.hypot(dx,dy)||1,m=1-mn(1,D[i]/rr);m=sq2(1-(1-m)*(1-m));A.nx=dx/l*m;A.ny=dy/l*m;A.m=m;return true},bb,R,fo,op)};
/* luminosidad aproximada de lo que ya está pintado (para el gel) */
function lumA(L,x,y){var X=fl(x+L.ox),Y=fl(y+L.oy);if(X<0||Y<0||X>=L.w||Y>=L.h)return-1;var i=Y*L.w+X,r=L.r[i];if(!r)return-1;var c=parseInt(r[L.t[i]].slice(1),16);return((c>>16)*.3+(c>>8&255)*.59+(c&255)*.11)/255}
/* GEL: membrana de doble orilla; la luz entra arriba a la izquierda y se junta del lado contrario. p: polígono o unión une([...]) */
function une(P,T,H){var te=[],bb=[1e9,1e9,-1e9,-1e9];function ad(t,c){te.push(t);bb=[mn(bb[0],c[0]),mn(bb[1],c[1]),mx(bb[2],c[2]),mx(bb[3],c[3])]}(P||[]).forEach(function(p){ad(enP(p),cj(p))});(T||[]).forEach(function(p){var t=tubT(p,6);ad(t.te,t.bb)});var no=(H||[]).map(function(h){var c=cos(h[4]||0),s=sin(h[4]||0);return function(x,y){var X=x-h[0],Y=y-h[1],a=(X*c+Y*s)/h[2],b=(-X*s+Y*c)/h[3];return a*a+b*b<1}});return{te:function(x,y){for(var i=0;i<no.length;i++)if(no[i](x,y))return false;for(i=0;i<te.length;i++)if(te[i](x,y))return true;return false},bb:bb}}
function gel(L,p,R,o){o=o||{};var rr=o.rr||26,b=o.b||0,U=p.te?p:null;return L.masa(U?U.te:p,R,function(x,y,A){var v=luzN(A.nx,A.ny),e=A.e;if(e<2.1)return(v>.25?4:v>-.45?3:2)+b;if(e<3.6)return 1+b;return(o.pl?2:v>.44&&e<9?3:v<-.52&&e<13?3:v<-.3&&e<8?3:2)+b},{rr:rr,g:o.g,so:o.so,bl:4,li:o.li,sua:o.sua,um:o.um,bb:U?U.bb:null})}
/* VENTANA en perspectiva: q=[arriba izq, arriba der, abajo der, abajo izq], w×h en pixeles propios. o.C barra · o.ic x|a|l|b · o.b luz · o.z grueso [dx,dy] */
function vent(L,q,w,h,o){o=o||{};var H=homo(q),C=o.C||BAZ,b=o.b||0,th=o.th||mx(4,mn(9,h*.24)),ic=o.ic,g=++L.n,i,V=o.V||VEN;
 if(o.z){var zx=o.z[0],zy=o.z[1];for(i=0;i<4;i++){var a=i*2,c=(i*2+2)%8,ex=q[c]-q[a],ey=q[c+1]-q[a+1],nx=ey,ny=-ex,l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(nx*zx+ny*zy<=0)continue;var t=ny<-.5?(o.zt==null?3:o.zt):nx<-.4?2:1;L.poly([q[a],q[a+1],q[c],q[c+1],q[c]+zx,q[c+1]+zy,q[a]+zx,q[a+1]+zy],V,cl(t+b,0,5),{g:g,li:0});}}
 var X0=0,Y0=0,RR=V,TT=3,lx=1e9,ly=1e9;
 function P(x,y){if(lx===x&&ly===y)return;lx=x;ly=y;var u=H(x,y),X=X0=u[0]*w,Y=Y0=u[1]*h;RR=V;TT=3+b;
  if(X<1||Y<1){TT=5+b;return}if(X>w-1.2||Y>h-1.2){TT=1+b;return}
  if(Y<th){RR=C;TT=(Y<2&&th>5?3:2)+(b<0?b*.75:0);var bx=w-X;if(bx>1.4&&bx<th&&Y>1&&Y<th-1){RR=V;TT=4+b;if(th>6&&(ab((w-(th+1.4)/2)-X-(Y-th/2-.2))<.8||ab((w-(th+1.4)/2)-X+(Y-th/2-.2))<.8)){RR=BRO;TT=1}}return}
  if(Y<th+1.1){TT=1+b;return}
  var m=(h+th)/2,r=mn((h-th)*.36,w*.17,11),cx=ic==="g"?w*.5:mx(r+4,w*.22);if(ic==="g")r=mn((h-th)*.4,w*.3);
  if(ic==="x"||ic==="g"){var d=Math.hypot(X-cx,Y-m);if(d<r){RR=BRO;TT=(d>r-1.3?1:X<cx&&Y<m-r*.2?2.6:2)+(b<0?b*.5:0);if(d<r*.68&&(ab(X-cx-Y+m)<r*.27||ab(X-cx+Y-m)<r*.27)){RR=V;TT=5+b}return}}
  if(ic==="a"){var f=(Y-(m-r))/(r*2);if(f>0&&f<1&&ab(X-cx)<f*r*1.12){RR=BNA;TT=f>.9||ab(X-cx)>f*r*1.12-1.2?1:X<cx?3:2;if(ab(X-cx)<mx(.8,r*.13)&&f>.36&&(f<.68||f>.77&&f<.9)){RR=NUC;TT=0}return}}
  if(ic==="b"){if(X>w*.1&&X<w*.9&&ab(Y-m)<mn(4,h*.13)){var fu=(X-w*.1)/(w*.8);if(ab(Y-m)>mn(4,h*.13)-1.1||X<w*.1+1.1||X>w*.9-1.1){TT=1+b;return}RR=fu<(o.pr==null?.7:o.pr)?BVE:V;TT=RR===V?2+b:md(X,4)<1?1:2;return}}
  if(ic&&ic!=="b"&&ic!=="g"){var x0=ic==="l"?w*.12:cx+r+3,yy=Y-(th+(h-th)*.26);if(X>x0&&yy>0){var n=fl(yy/mx(3.4,(h-th)*.2)),z=yy-n*mx(3.4,(h-th)*.2);if(n<(ic==="l"?3:3)&&z<mx(1.1,h*.045)&&X<w*[.9,.76,.84][n]){TT=2+b-(b<0?0:0);return}}}
  if(o.pl&&o.pl(X,Y))TT--}
 return L.poly(q,function(x,y){P(x,y);return RR},function(x,y){P(x,y);return cl(TT,0,5)},{g:g,so:o.so,li:o.z?-1:0,fx:0})}
/* cable corrugado: anillo oscuro cada pocos pixeles. o.R forro, o.pa paso, o.R2 y o.cada: tramo de color */
function cable(L,p,o){o=o||{};var T=tubT(p,8),R=o.R||CAB,pa=o.pa||5,b=o.b||0,R2=o.R2,nn=o.R2a||[.3,.62];var id=L.f(T.te,T.bb,R2?function(x,y){T.te(x,y);return A.u>nn[0]&&A.u<nn[1]?R2:R}:R,function(x,y,A){var v=luzN(A.nx,A.ny),z=md(A.s+(1-A.w*A.w)*1.8+(o.f||0),pa);if(z<1.25)return(v>.2?2:0)+b;return(v>.5?4:v>-.2?3:v>-.68?2:1)+b},{so:o.so,g:o.g,cl:o.cl});T.id=id;return T}
/* conector USB: caja de metal con dos ventanitas. Boca hacia +x, nace en el origen */
function usb(L,x,y,a,k,o){o=o||{};var M=mco(x,y,a,k,o.es),b=o.b||0,g,C=o.C||NEO,H=o.R||MET;L.poly(M([-4,-3.4,3,-4.6,3,4.6,-4,3.4]),o.G||CAB,function(X,Y){return(M.inv(X,Y)[1]*M.es*cos(a)<-1?3:2)+b},{so:o.so});
 g=L.poly(M([3,-5.2,13,-5.2,13,5.2,3,5.2]),H,function(X,Y){var q=M.inv(X,Y),n=luzN(-sin(a)*q[1]/5*M.es,cos(a)*q[1]/5*M.es);return(q[0]>11.6?5:n>.4?5:n>-.35?4:2)+b},{});L.poly(M([6,-3.2,9,-3.2,9,-.7,6,-.7]),H,1,{en:g});L.poly(M([6,.7,9,.7,9,3.2,6,3.2]),H,1,{en:g});
 if(o.lz)L.poly(M([3,-4.4,4.2,-4.4,4.2,4.4,3,4.4]),C,3,{en:g});return M}
/* espina de la célula: tallo que sale de la membrana y conector en la punta */
function espina(L,x,y,a,l,k,R,o){o=o||{};var c=cos(a),s=sin(a),cu=o.cu||0,q=[x,y,4.6*k,x+c*l*.55-s*cu,y+s*l*.55+c*cu,2.6*k,x+c*l-s*cu*.6,y+s*l+c*cu*.6,2.5*k];L.tubo(q,R,luzT(o.b||0,4,3,2),{});var b=at(q[7]-q[4],q[6]-q[3]);usb(L,q[6],q[7],b,k*.92,{b:o.b2||0,C:o.C,lz:o.lz,G:R})}
/* MANO DE ENCHUFE: muñeca en el origen, dedos hacia +x. Palma = cuerpo de la clavija; dedos = dos navajas dobladas en una coyuntura; pulgar = perno de tierra dorado.
   d=[[ángulo1,ángulo2],[…]] · t=[…] pulgar · es=-1 espejo · o.pf pulgar por delante · o.df dedos por delante de la palma */
var MANOS={abierta:{d:[[-.42,-.12],[.2,.34]],t:[1.35,.75]},garra:{d:[[-.5,.75],[.16,1.15]],t:[1.5,-.1]},puno:{d:[[-.15,2.1],[.12,2.35]],t:[.75,-.55]},chasca:{d:[[-.62,.42],[.55,1.75]],t:[1.02,.02]},truena:{d:[[-.3,-.16],[1.25,2.7]],t:[.5,-.1]},senala:{d:[[-.08,-.02],[.5,2.4]],t:[1.0,-.4]},floja:{d:[[.18,.95],[.5,1.35]],t:[1.2,.95]},toma:{d:[[-.3,1.1],[.05,1.35]],t:[1.0,.2]},posa:{d:[[-.02,.55],[.3,.95]],t:[1.35,.9]},plana:{d:[[-.16,-.05],[.16,.12]],t:[1.0,.5]}};
function mano(L,x,y,a,pose,es,k,o){o=o||{};k=k||1;var M=mco(x,y,a,k,es),b=o.b||0,Q=typeof pose==="string"?MANOS[pose]:pose,G=o.G||CAB,H=o.H||MET;
 function lz(X,Y,g){var u=M.inv(X,Y)[1]/g*M.es;return luzN(-sin(a)*u,cos(a)*u)}
 function dedo(bx,by,A1,A2,l1,l2,w,fr){var p1=[bx+cos(A1)*l1,by+sin(A1)*l1],p2=[p1[0]+cos(A2)*l2,p1[1]+sin(A2)*l2];
  function seg(P,q,w0,w1,pu){var d=N2(q[0]-P[0],q[1]-P[1]),n=[-d[1],d[0]],pp=[P[0]-n[0]*w0,P[1]-n[1]*w0,q[0]-n[0]*w1-d[0]*(pu?2.4:0),q[1]-n[1]*w1-d[1]*(pu?2.4:0)];if(pu)pp.push(q[0]-n[0]*w1*.45,q[1]-n[1]*w1*.45,q[0]+n[0]*w1*.45,q[1]+n[1]*w1*.45);pp.push(q[0]+n[0]*w1-d[0]*(pu?2.4:0),q[1]+n[1]*w1-d[1]*(pu?2.4:0),P[0]+n[0]*w0,P[1]+n[1]*w0);
   var W=M(pp),c0=M(P),c1=M([P[0]+n[0],P[1]+n[1]]),nn=N2(c1[0]-c0[0],c1[1]-c0[1]);
   return L.poly(W,H,function(X,Y){var u=((X-c0[0])*nn[0]+(Y-c0[1])*nn[1])/(w0*k),v=luzN(nn[0]*u,nn[1]*u);return(v>.34?5:v>-.3?4:2)+b+(fr||0)},{so:[1,2,1]})}
  var s1=seg([bx,by],p1,w,w,0),s2=seg(p1,p2,w,w*.94,1),h=M([mz(p1[0],p2[0],.66),mz(p1[1],p2[1],.66)]);if(k>.7)L.rec(rd(h[0])-1,rd(h[1])-1,2,2,H,0,{en:s2});return s2}
 var d=Q.d,t=Q.t,l1=o.l1||12,l2=o.l2||12,g;
 function pul(){var A1=t[0],A2=t[1],bx=6,by=7,p=[bx,by,bx+cos(A1)*9,by+sin(A1)*9];p.push(p[2]+cos(A2)*9,p[3]+sin(A2)*9);var W=M(p);L.tubo([W[0],W[1],3.5*k,W[2],W[3],3.3*k,W[4],W[5],2.7*k],ORO,function(X,Y,A){var v=luzN(A.nx,A.ny);return(v>.4?4:v>-.3?3:2)+b},{so:[1,2,1]})}
 function palma(){g=L.poly(M([-6,-4.6,1,-5,4,-9.4,8,-11,16,-10.4,18,-8.6,18,8.6,16,10,8,10.4,4,8.6,1,5,-6,4.6]),G,function(X,Y){var q=M.inv(X,Y),v=lz(X,Y,10);if(q[0]>15.4)return(v>-.2?4:3)+b;return(v>.34?4:v>-.3?3:2)+b},{so:[1,2,1]});
  L.ln(M([15.2,-10,15.2,9.6]),G,0,{en:g});[-3.6,-.8].forEach(function(u){L.ln(M([u,-5,u,5]),G,1,{en:g})});[7,10.4].forEach(function(u){L.ln(M([u,-5.4,u,5]),G,1,{en:g})})}
 if(!o.pf)pul();if(!o.df){dedo(16,-5.2,d[0][0],d[0][1],l1,l2,3.7);dedo(16,4.4,d[1][0],d[1][1],l1*.94,l2*.94,3.7)}palma();if(o.df){dedo(15,-5.2,d[0][0],d[0][1],l1,l2,3.7);dedo(15,4.4,d[1][0],d[1][1],l1*.94,l2*.94,3.7)}if(o.pf)pul();return M}
/* PIE: bota de conector. Tobillo en el origen, punta hacia +x, suela en y=+9 */
function pie(L,x,y,a,k,o){o=o||{};k=k||1;var M=mco(x,y,a,k,o.es),b=o.b||0,G=o.G||CAB,g,H=o.H||MET;
 function lz(X,Y,g){var u=(M.inv(X,Y)[1]-1)/g*M.es;return luzN(-sin(a)*u,cos(a)*u)}
 g=L.poly(M([9,-7.4,26,-6.4,28,-4.6,28,8,9,9]),H,function(X,Y){var q=M.inv(X,Y),v=lz(X,Y,8);if(q[0]>25.6)return 5+b;return(v>.3?5:v>-.34?4:2)+b},{so:[1,2,1]});
 L.poly(M([15,-3.4,19.4,-3.2,19.4,.2,15,.2]),H,0,{en:g});L.poly(M([15,3,19.4,3,19.4,6,15,6]),H,0,{en:g});L.ln(M([12,-7,12,9]),H,2,{en:g});
 g=L.poly(M([-5,-7,3,-7.4,8,-9,11,-8.6,11,9.4,-4,9.4,-7,6]),G,function(X,Y){var q=M.inv(X,Y),v=lz(X,Y,9);if(q[1]>6.6)return 1+b;return(v>.3?4:v>-.3?3:2)+b},{so:[1,2,1]});
 L.ln(M([8,-9,8,9]),G,1,{en:g});L.ln(M([-1,-7,-1,5]),G,1,{en:g});L.ln(M([2.4,-7,2.4,5]),G,1,{en:g});
 if(o.he)L.poly(M([3,-9.6,9,-10.6,9.6,-4,3.6,-3]),ORO,function(X,Y){return M.inv(X,Y)[1]<-6.6?4:3},{});return M}
/* CORONA en tres cuartos: aro con espesor, picos que abren hacia afuera, perlas y gemas. (x,y) centro de la base; ang = giro alrededor del aro. o.sin: picos que faltan; o.de/ha: pedazo de aro */
function corona(L,x,y,a,r,o){o=o||{};var es=o.es==null?.34:o.es,h=o.h||r*.36,gi=o.gi||0,n=o.n||7,M=mco(x,y,a,1,1),R=ORO,b=o.b||0,al=o.al||[1.1,.8,1.35,.85,1.2,.75,1],de=o.de==null?-PI:o.de,ha=o.ha==null?PI:o.ha,i;
 function P(t,Y,q){return[sin(t)*r*q,-Y+cos(t)*r*q*es]}
 function tr(t0,t1,Y0,Y1,q0,q1,fo,op){var p=[],j;for(j=0;j<=5;j++)p=p.concat(P(mz(t0,t1,j/5),Y0,q0));for(j=5;j>=0;j--)p=p.concat(P(mz(t0,t1,j/5),Y1,q1));return L.poly(M(p),R,fo,op)}
 function plano(t){var u=sin(t);return u<-.62?4:u<.05?3:u<.62?3:2}
 function pico(i,ad){var t=md((i+.5)/n*TAU+gi+PI,TAU)-PI;if((cos(t)>=0)!==ad||t<de||t>ha||(o.sin&&o.sin.indexOf(i)>=0))return;var w=TAU/n*.46,H=h+r*.62*al[i%al.length],A0=P(t-w,h*.9,1.03),A1=P(t+w,h*.9,1.03),T=P(t+(o.du||0),H,1.2),m=P(t,h*.9,1.03);
  if(ad){L.poly(M([A0[0],A0[1],T[0],T[1],m[0],m[1]+1]),R,plano(t-w)+b,{});L.poly(M([m[0],m[1]+1,T[0],T[1],A1[0],A1[1]]),R,plano(t+w)-1+b,{li:-1})}else L.poly(M([A0[0],A0[1],T[0],T[1],A1[0],A1[1]]),R,(sin(t)>.2?2:1)+b,{});
  var q=M(T);L.ell(q[0],q[1],o.pe||2.5,o.pe||2.5,o.RP||R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.2?5:v>-.4?4:2},{})}
 var k0=mx(de,-PI),k1=mn(ha,PI);
 for(i=0;i<n;i++)pico(i,false);
 if(k0<-PI/2)tr(k0,mn(k1,-PI/2),0,h,.94,1,1+b);if(k1>PI/2)tr(mx(k0,PI/2),k1,0,h,.94,1,1+b);
 for(i=0;i<n;i++)pico(i,true);
 var f0=mx(k0,-PI/2),f1=mn(k1,PI/2);if(f1>f0){var g=++L.n,s=8,j;for(j=0;j<s;j++){var u0=mz(f0,f1,j/s),u1=mz(f0,f1,(j+1)/s),um=(u0+u1)/2;tr(u0-.01,u1+.01,0,h,.97,1.04,plano(um)+b,{g:g})}
  tr(f0,f1,h*.84,h*1.02,1.05,1.05,function(X){return 4+b},{en:g});tr(f0,f1,-.4,h*.18,.98,1,1+b,{en:g});
  /* gemas de seis lados */
  for(j=0;j<n;j++){var t=md((j)/n*TAU+gi+PI,TAU)-PI;if(cos(t)<.12||t<f0+.1||t>f1-.1)continue;var q=M(P(t,h*.5,1.03)),w=mx(1.4,h*.3*cos(t)),v=h*.32;L.poly([q[0]-w,q[1],q[0]-w*.5,q[1]-v,q[0]+w*.5,q[1]-v,q[0]+w,q[1],q[0]+w*.5,q[1]+v,q[0]-w*.5,q[1]+v],o.GM||NEO,function(X,Y){return X<q[0]&&Y<q[1]?3:Y<q[1]?2:1},{lr:R})}}
 return M}
/* OJO: cuenca, blanco con sombra del párpado, iris de dos tonos, pupila, brillo; párpados que actúan. pt/pb cuánto tapa arriba y abajo (0..1), pa inclinación del párpado de arriba */
function ojo(L,x,y,r,o){o=o||{};var RP=o.RP||NUC,ri=r*(o.ri||.58),mxx=(o.mx||0)*(r-ri*.72),my=(o.my||0)*(r-ri*.72),ax=o.ax||1,I=o.I||OJR,pt=o.pt==null?.3:o.pt,pb=o.pb==null?.12:o.pb,pa=o.pa||0,pq=o.pq||0,b=o.b||0;
 L.ell(x,y,(r+1.6)*ax,r+1.6,RP,function(X,Y,A){return luzN(A.nx,A.ny)<-.3?3+b:1},{});
 var yt=function(X){return y-r+pt*2*r+(X-x)*Math.tan(pa)-(o.pc||.16)*r*(1-Math.pow((X-x)/r,2))},yb=function(X){return y+r-pb*2*r+(X-x)*Math.tan(pq)+.14*r*(1-Math.pow((X-x)/r,2))};
 var g=L.ell(x,y,r*ax,r,OJB,function(X,Y,A){var d=Y-yt(X);if(d<r*.3)return 1;return A.d>.8&&X>x?1:A.d>.6&&Y>y?2:3},{li:-1});
 var cx=x+mxx*ax,cy=y+my;
 L.ell(cx,cy,ri*ax,ri,I,function(X,Y,A){if(A.d>.72)return 1;if(Y-yt(X)<r*.2)return 1;return A.ny>.3?3:2},{en:g});
 if(o.pupila==="x"){[[1],[-1]].forEach(function(s){L.ln([cx-ri*.6,cy-ri*.6*s[0],cx+ri*.6,cy+ri*.6*s[0]],I,0,{en:g,g:2})})}else L.f(function(X,Y){var u=ab(X-cx)/(ri*ax),v=ab(Y-cy)/ri;return u<(o.pu||.3)&&v<.74&&u/(o.pu||.3)*.6+v<1.02},[cx-ri,cy-ri,cx+ri,cy+ri],I,0,{en:g});
 var bw=mx(1,rd(r*.24)),bx=rd(cx-ri*.5),by=rd(cy-ri*.55);L.rec(bx,by,bw,bw,OJB,3,{en:g});if(r>6)L.pt(bx+rd(ri*.95),by+rd(ri*1.05),I,4,{en:g});
 /* párpados */
 if(pt>.01)L.ell(x,y,(r+.7)*ax,r+.7,RP,function(X,Y,A){var d=yt(X)-Y;if(d<0)return null;return d<1.1?0:d<2.6?4+b:luzN(A.nx,A.ny)>.4?3+b:2+b},{li:-1});
 if(pb>.01)L.ell(x,y,(r+.7)*ax,r+.7,RP,function(X,Y,A){var d=Y-yb(X);if(d<0)return null;return d<1?0:d<2.4?3+b:2+b},{li:-1});
 return g}
/* hexágono de neón: línea de 2 con halo sobre la capa en. p de se: puntos */
function hexa(cx,cy,r,ax,a){var p=[];for(var i=0;i<6;i++){var t=i/6*TAU+PI/6;p.push(cos(t)*r*ax,sin(t)*r)}return mv(p,cx,cy,a||0)}
function neonL(L,p,R,o){o=o||{};var q=p.concat(p.slice(0,2));if(o.halo){L.tubo(tr3(p.concat(p.slice(0,2)),o.halo).concat(),R,1,{en:o.halo_en,D:1})}for(var i=0;i<q.length-2;i+=2)L.tubo([q[i],q[i+1],o.g||1.25,q[i+2],q[i+3],o.g||1.25],R,o.t==null?3:o.t,{D:1,li:-1});for(i=0;i<q.length-2;i+=2){if(o.nu!==0&&(i/2)%3!==1)L.ln([mz(q[i],q[i+2],.2),mz(q[i+1],q[i+3],.2),mz(q[i],q[i+2],.7),mz(q[i+1],q[i+3],.7)],R,4,{})}}
/* rayo quebrado de neón */
function rayo(L,p,R,w,o){o=o||{};var i;for(i=0;i<p.length-2;i+=2)L.tubo([p[i],p[i+1],w,p[i+2],p[i+3],w],R,2,{D:1,li:-1,fx:1});for(i=0;i<p.length-2;i+=2)L.tubo([p[i],p[i+1],w*.5,p[i+2],p[i+3],w*.5],R,4,{D:1,li:-1,fx:1})}
/* chispa del chasquido: estrella dura de cuatro u ocho puntas */
function chispa(L,x,y,r,R,n,a){n=n||8;[[1,2],[.72,3],[.42,4]].forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var t=i/(n*2)*TAU+(a||0),k=(i%2?.3:(i%4?.62:1))*r*q[0];p.push(x+cos(t)*k,y+sin(t)*k)}L.poly(p,R,q[1],{fx:1,li:-1})})}

/* ═════════ 04 · CARA, GOTA Y ROPA ═════════ */
var PAR=["#170a2e","#3d1c6b","#6b36aa","#a565e0","#dcaeff"],                 /* párpado morado */
 PAX=["#2a0a22","#661a4c","#b23a72","#ec7a94","#ffc4b4"],                   /* párpado enojado */
 BOC=["#12040f","#4a0d2c","#9c2448","#e8586e","#ffa8a0"],                   /* boca y lengua */
 DIE=["#4d3f6e","#a597c0","#e9e0f2","#ffffff"];
function punt(p,F){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i],p[i+1]);o.push(q[0],q[1])}return o}
/* GOTA: medidas propias u,v de -1 a 1 (v hacia abajo). q: x,y centro · a giro · w,h medias medidas · be dobla la parte alta · pa panza · on,of ola de gelatina */
var GOT=[0,-1,.36,-.94,.64,-.7,.82,-.3,.97,.16,1,.58,.76,.9,.24,1,-.32,1,-.78,.88,-1,.5,-.95,.04,-.8,-.4,-.58,-.75,-.3,-.95];
function gota(q){var c=cos(q.a),s=sin(q.a);return function(u,v){var t=mx(0,.6-v),X=u*q.w*(1+(q.pa||0)*mx(0,v+.1)-(q.ta||0)*t*.4)+(q.be||0)*t*t*.42,Y=v*q.h,o=q.on?q.on*sin(v*3.1+(q.of||0)+u*.8):0;X+=o;return[q.x+X*c-Y*s,q.y+X*s+Y*c]}}
/* reflejo de vidrio: gajo entre dos anillos de la misma gota */
function gajo(F,a0,a1,r0,r1,n){var o=[],i,t;n=n||8;for(i=0;i<=n;i++){t=mz(a0,a1,i/n);o.push(cos(t)*r1,sin(t)*r1)}for(i=n;i>=0;i--){t=mz(a0,a1,i/n);o.push(cos(t)*r0,sin(t)*r0)}return punt(o,F)}
function burb(L,x,y,r,R,g){if(r<1.3){L.pt(x,y,R,4,{en:g});return}L.ell(x,y,r,r,R,function(X,Y,A){if(A.d<(r<2.4?.2:.46))return null;var v=luzN(A.nx,A.ny);return v>.3?4:v<-.35?3:1},{en:g});if(r>2.2)L.pt(x-r*.3,y-r*.3,R,5,{en:g})}
/* luna de luz: gajo que nace en punta, engorda y se cierra, siguiendo la orilla de la gota */
function luna(F,a0,a1,r1,g,n){var o=[],i,t;n=n||14;for(i=0;i<=n;i++){t=mz(a0,a1,i/n);o.push(cos(t)*r1,sin(t)*r1)}for(i=n;i>=0;i--){t=mz(a0,a1,i/n);var k=r1-g*Math.pow(sin(i/n*PI),.7);o.push(cos(t)*k,sin(t)*k)}return punt(o,F)}
/* cable visto a través del pellejo: mismo color de la gota, en sombra, con sus anillos */
function dentro(L,p,R,g){var T=tubT(p,8);L.f(T.te,T.bb,R,function(x,y,A){var z=md(A.s+(1-A.w*A.w)*1.6,5);return z<1.4||ab(A.w)>.86?0:luzN(A.nx,A.ny)>.3?2:1},{en:g})}
/* BOCA. M marco de la cara · w ancho · c sonrisa · sk ladeo · ab abertura · di/db dientes arriba y abajo · pi puntiagudos · oro cuál es de oro · le lengua */
function boca(L,M,o){var w=o.w||30,c=o.c==null?5:o.c,sk=o.sk||0,ab_=o.ab==null?7:o.ab,x=o.x||0,y=o.y||16,n=12,i,p=[],q=[],as=o.as||0;
 function T(t){return y-c*t*t-sk*t}function Bt(t){return T(t)+ab_*Math.pow(mx(0,1-Math.pow(ab(t),o.cu||2.6)),.8)*(1+as*t)}
 if(ab_<2){for(i=0;i<=n;i++){var t0=i/n*2-1;p.push(x+t0*w/2,T(t0))}L.ln(M(p),BOC,0,{sp:1,g:2});L.ln(M(p.map(function(v,k){return k%2?v+2:v})),o.RP||PAR,2,{sp:1});return}
 for(i=0;i<=n;i++){var t=i/n*2-1;p.push(x+t*w/2,T(t))}for(i=n;i>=0;i--){t=i/n*2-1;q.push(x+t*w/2,Bt(t))}
 var g=L.poly(M(p.concat(q)),BOC,function(X,Y){var e=M.inv(X,Y),t=(e[0]-x)/(w/2),m=(e[1]-T(t))/mx(1,Bt(t)-T(t));return m>.55&&ab_>9?1:0},{lr:o.RP||PAR,li:0});
 if(o.le){var lx=x+(o.lx||0);L.ell(M([lx,0])[0],M([lx,Bt(0)-ab_*.1])[1],w*.27*M.k,ab_*.42*M.k,BOC,function(X,Y,A){return A.ny<-.35?4:A.nx>.5?2:3},{en:g})}
 function fila(N,ar,al){for(var j=0;j<N;j++){var a=(j+.04)/N*2-1,b=(j+.96)/N*2-1,m=(a+b)/2,h=mn(al,(Bt(m)-T(m))*.62)*(j%2?1:.86),P,f=ar?T:Bt,s=ar?1:-1;if(h<1)continue;a=x+a*w/2;b=x+b*w/2;m=x+m*w/2;var ya=f((a-x)/(w/2)),yb=f((b-x)/(w/2));
   if(o.pi)P=[a,ya-s,b,yb-s,m+(o.pi>1?1.5:0),(ya+yb)/2+s*h*1.25];else P=[a,ya-s,b,yb-s,b-.3,yb+s*h*.94,b-1,yb+s*h,a+1,ya+s*h,a+.3,ya+s*h*.94];
   var oro=o.oro===j&&ar;L.poly(M(P),oro?ORO:DIE,function(X,Y){var e=M.inv(X,Y);return oro?(e[0]<m?4:3):e[0]>m+(b-a)*.18?1+(ar?1:0):ar?3:2},{en:g})}}
 if(o.db)fila(o.db,0,o.hb||ab_*.34);if(o.di)fila(o.di,1,o.hd||ab_*.5);
 L.ln(M(p),BOC,0,{});return g}
/* ARMIÑO: rollo de peluche con mechones disparejos en la orilla y manchitas en forma de cursor */
function armino(L,p,o){o=o||{};var T=tubT(p,8),b=o.b||0,se=o.se||3;function on(s,k){var i=fl(s/5.2),u=s/5.2-i,h=.45+.55*hh(i,k,se);return h*(u<.72?u/.72:(1-u)/.28)}
 var g=L.f(function(x,y){if(!T.te(x,y))return false;return ab(A.w)<=.8+.2*on(A.s,A.w>0?1:2)},T.bb,PIE,function(x,y,A){var v=luzN(A.nx,A.ny);if(ab(A.w)>.62&&on(A.s,A.w>0?1:2)<.1&&hh(fl(A.s/5.2),7,se)>.35)return(v>0?2:1)+b;return(v>.02?3:v>-.5?2:1)+b},{so:o.so||[1,3,1]});
 var pa=o.pm||17,n=fl((T.L-6)/pa)+1,i;for(i=0;i<n;i++){var e=enTubo(T,7+i*pa,(i%2?-.34:.3));if(e[3]<4.4)continue;var m=mco(e[0],e[1],e[2]-PI/2+.55+(hh(i,2,se)-.5)*.6,1);L.poly(m([-.6,-3,2.6,.8,.9,1.1,1.5,3.4,.1,3.8,-.7,1.6,-2,2.2]),NUC,1,{en:g})}
 return g}
/* puño: anillo de membrana donde el cable sale del pellejo */
function puno(L,x,y,a,r,R,o){o=o||{};var c=cos(a),s=sin(a),n=[-s,c],b=o.b||0;L.tubo([x-n[0]*r,y-n[1]*r,1.9,x+c*2.2,y+s*2.2,2.3,x+n[0]*r,y+n[1]*r,1.9],R,function(X,Y){var u=((X-x)*n[0]+(Y-y)*n[1])/r,v=-(.55*n[0]+.75*n[1])*u;return(v>.25?5:v>-.4?4:2)+b},{D:5,so:[1,2,1]})}
/* broche: hexágono de oro con gema */
function broche(L,x,y,r,a,R){L.poly(hexa(x,y,r,1,a),ORO,function(X,Y){var v=-.55*(X-x)-.75*(Y-y);return v>r*.3?5:v>-r*.35?3:2},{so:[1,2,1]});L.poly(hexa(x,y,r*.58,1,a),R,function(X,Y){return Y-y<-(X-x)*.5?4:2},{lr:ORO});L.pt(x-1,y-1.4,R,4,{})}
/* CAPA de ventanas emergentes: I orilla de adentro, O orilla de afuera (curvas de hombro a piso). Cada renglón tapa al de arriba, como cascada de ventanas trabadas */
function capaV(L,I,O,o){o=o||{};var a=sp(I,2,0,10),b=sp(O,2,0,10),na=a.length/2-1,nb=b.length/2-1,N=o.n||8,i,j,se=o.se||1,bb=o.b||0,W=o.w||25;
 function pt(p,n,v){v=cl(v,0,1)*n;var k=mn(n-1,fl(v)),t=v-k;return[mz(p[k*2],p[k*2+2],t),mz(p[k*2+1],p[k*2+3],t)]}
 function S(u,v){var A1=pt(a,na,v),B1=pt(b,nb,v),w=Math.hypot(A1[0]-B1[0],A1[1]-B1[1]);return[mz(A1[0],B1[0],u),mz(A1[1],B1[1],u)+(o.pl||0)*sin(u*PI*(o.kp||2)+v*2+(o.fa||0))*v+sin(u*PI)*w*(o.co||.06)]}
 var C=o.C||[BVI,BVI,BRO,BVI,BRO,BVI,BAZ],ic=["l","x","l","a","l","l","x","b"];
 for(i=0;i<N;i++){if(o.cv!=null&&i>=N*o.cv)break;var v0=i/N-.03,v1=v0+(o.al||1.55)/N,p0=S(0,(v0+v1)/2),p1=S(1,(v0+v1)/2),n=mx(1,rd(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])/W));
  for(j=n-1;j>=0;j--){var r=hh(i,j,se),r2=hh(j,i,se+3),u0=(j-(i%2)*.32+(r-.5)*.16)/n,u1=u0+1.12/n,dv=(r2-.5)*.32/N,q0=S(u1,v0+dv),q1=S(u0,v0+dv),q2=S(u0,v1+dv),q3=S(u1,v1+dv),h=(Math.hypot(q0[0]-q3[0],q0[1]-q3[1])+Math.hypot(q1[0]-q2[0],q1[1]-q2[1]))/2,w=(Math.hypot(q0[0]-q1[0],q0[1]-q1[1])+Math.hypot(q3[0]-q2[0],q3[1]-q2[1]))/2;
   if(w<5||h<5)continue;var k=(i*3+j*5+se)%ic.length;vent(L,[q0[0],q0[1],q1[0],q1[1],q2[0],q2[1],q3[0],q3[1]],w,h,{C:C[(i*2+j*3)%C.length],ic:w>15&&h>16?ic[k]:"l",th:mn(7,mx(5,h*.24)),b:bb+(o.som?o.som(i/N,j/n):0),so:[-1,3,1]})}}
 return S}
/* ventana girada: centro, tamaño, giro; pe achica la orilla derecha (tres cuartos), sk la inclina */
function ven(L,x,y,w,h,a,o){o=o||{};var p=o.pe||0,k=o.sk||0,M=mco(x,y,a||0,o.k||1),W=w/2,H=h/2;return vent(L,M([-W+k,-H,W+k,-H*(1-p),W-k,H*(1-p),-W-k,H]),w*(o.k||1),h*(o.k||1),o)}
/* cadena de oro */
function cadena(L,p,o){o=o||{};var T=tubT(tr3(p,1),8),n=fl(T.L/6),i;for(i=0;i<=n;i++){var e=enTubo(T,i*T.L/n,0),m=mco(e[0],e[1],e[2],1);if(i%2)L.poly(m([-4,-1,4,-1,4,1,-4,1]),ORO,3,{});else{L.poly(m([-4,-1.6,-2.4,-3,2.4,-3,4,-1.6,4,1.6,2.4,3,-2.4,3,-4,1.6]),ORO,function(X,Y){return m.inv(X,Y)[1]<-.6?4:2},{so:[1,2,1]});L.pt(e[0],e[1],ORO,0,{})}}}
/* CARA COMPLETA dentro del hexágono. F: x,y,a,k · e: gestos {oi,od,ot,bo} · RN neón */
function cara(L,q,e,o){o=o||{};var M=mco(q.x,q.y,q.a||0,q.k||1),RN=o.RN||NEO,RP=o.RP||PAR,ax=q.ax||1,hx=hexa(0,0,q.r||34,ax,0),i,g,gg=o.g;
 /* núcleo: masa oscura un poco más grande que el hexágono */
 var B=[];for(i=0;i<14;i++){var t=i/14*TAU,r=(q.r||34)*(1.1+.05*sin(t*3+(q.f||0))+.03*sin(t*5-(q.f||0)));B.push(cos(t)*r*ax,sin(t)*r)}
 g=L.masa(sp(M(B),2,1,5),o.RN2||NUC,function(x,y,A){var v=luzN(A.nx,A.ny);if(A.e<1.8)return v>.1?3:1;return v>.35&&A.e<7?2:v<-.55&&A.e<8?0:1},{rr:14,li:0,lr:o.lr});
 /* neón */
 var H=M(hx),HI=M(hexa(0,0,(q.r||34)-3.4,ax,0));if(o.roto){for(i=0;i<6;i++){if(o.roto.indexOf(i)>=0)continue;var a=i*2,b=(i*2+2)%12;L.tubo([H[a],H[a+1],2.6,H[b],H[b+1],2.6],RN,1,{en:g,D:1});L.tubo([H[a],H[a+1],1.3,H[b],H[b+1],1.3],RN,3,{D:1,li:-1});L.ln([mz(H[a],H[b],.2),mz(H[a+1],H[b+1],.2),mz(H[a],H[b],.7),mz(H[a+1],H[b+1],.7)],RN,4,{})}}
 else{for(i=0;i<12;i+=2){b=(i+2)%12;L.tubo([H[i],H[i+1],3.1,H[b],H[b+1],3.1],RN,o.apa?0:1,{en:g,D:1})}neonL(L,H,RN,{t:o.apa?1:o.br?4:3,nu:o.apa?0:1})}
 /* ojos: primero el de allá, luego el tercero, luego el de acá */
 function oj(k,d){var z=e[k];if(!z)return;var c=M([z.x,z.y]),r=z.r*(q.k||1);if(z.eq){ojoX(L,c[0],c[1],r,z,q.a||0,o);return}ojo(L,c[0],c[1],r,{mx:z.mx,my:z.my,pt:z.pt,pb:z.pb,pa:(z.pa||0)+(q.a||0),pq:(z.pq||0)+(q.a||0),RP:RP,ax:z.ax||1,ri:z.ri,pu:z.pu,I:z.I||o.I,pupila:z.pupila,b:o.b})}
 oj("od");oj("ot");oj("oi");if(e.bo)boca(L,M,suma({RP:RP},e.bo));return{M:M,g:g}}
/* ojos de historieta: ^ feliz · x tronado · - dormido · > apretado */
function ojoX(L,x,y,r,z,a,o){var M=mco(x,y,a,1),R=o.RX||OJB,t=3,g=z.g||2,p=z.eq==="^"?[-r,r*.4,-r*.5,-r*.4,0,-r*.62,r*.5,-r*.4,r,r*.4]:z.eq==="-"?[-r,-r*.1,-r*.4,r*.4,r*.4,r*.4,r,-r*.1]:z.eq===">"?[-r*.8,-r*.7,r*.7,0,-r*.8,r*.7]:z.eq==="<"?[r*.8,-r*.7,-r*.7,0,r*.8,r*.7]:null;
 if(p)L.tubo(tr3(M(p),g*.7),R,t,{D:z.eq==="^"||z.eq==="-"?5:1,li:-1});else[1,-1].forEach(function(s){var q=M([-r*.7,-r*.7*s,r*.7,r*.7*s]);L.tubo([q[0],q[1],g*.8,q[2],q[3],g*.8],z.R||OJR,z.t||2,{D:1,li:-1})})}

/* ═════════ 05 · MOVIMIENTO ═════════ */
/* pone encima sin sumar: lo que b trae manda, lo demás queda como en a */
function pon(a,b){if(b==null)return a;if(a==null||typeof b!=="object"||Array.isArray(b)&&!b.some(function(v){return v==null}))return b;if(Array.isArray(b))return a.map(function(v,i){return b[i]==null?v:b[i]});var r={},k;for(k in a)r[k]=k in b?pon(a[k],b[k]):a[k];for(k in b)if(!(k in r))r[k]=b[k];return r}
function dif(a,b){if(b==null)return b;if(typeof b==="string"||typeof b==="boolean"||a==null||typeof a==="string")return b;if(typeof b==="number")return b-a;if(Array.isArray(b))return b.map(function(v,i){return dif(a[i],v)});var r={},k;for(k in b)r[k]=dif(a[k],b[k]);return r}
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
function gira(p,o,a,dx,dy){var c=cos(a),s=sin(a),X=p[0]-o[0],Y=p[1]-o[1];return[o[0]+X*c-Y*s+(dx||0),o[1]+X*s+Y*c+(dy||0)]}
/* brazo o pierna de cable: hombro, mano, largos, lado del codo → curva suave que pasa por el codo */
function brazoP(S,W,l1,l2,s,r0,r1,o){o=o||{};var K=ik(S,W,l1,l2,s),b=o.bl==null?.62:o.bl;return[S[0],S[1],r0,mz(S[0],K[0],b),mz(S[1],K[1],b),mz(r0,r1,.3),mz(mz(S[0],K[0],.95),mz(W[0],K[0],.95),.5),mz(mz(S[1],K[1],.95),mz(W[1],K[1],.95),.5),mz(r0,r1,.52),mz(W[0],K[0],b),mz(W[1],K[1],b),mz(r0,r1,.76),W[0],W[1],r1]}
/* poses absolutas parciales sobre la de reposo; lag: qué lee la misma curva con retraso */
function anima(B,K,f,lag){var D=K.map(function(k){return[k[0],dif(B,k[1]),k[2]]}),E=suma(B,claves(f,D)),k;for(k in lag||{}){var q=claves(f-lag[k],D);if(q&&k in q)E[k]=suma(B[k],q[k]);else E[k]=B[k]}return E}
/* pose a medio camino */
function entre(B,X,Y,t){return pon(B,mezcla(pon(B,X),pon(B,Y),t))}
/* ═════════ EFECTOS DIBUJADOS ═════════ */
var POL=["#2c2150","#6a5c93","#a79cc4","#dcd2ea"],BLA=["#4d3f6e","#a597c0","#e9e0f2","#ffffff"];
/* energía que se junta: astillas que entran hacia un punto. t 0..1 */
function carga(L,x,y,r,t,R,n,se,sb){n=n||9;for(var i=0;i<n;i++){var a=i/n*TAU+(i%2)*.24+(se||0)*.3,u=1-md(t+i*.37,1),q=r*(.3+u*.7),l=r*(.08+.26*sin(u*PI)),c=cos(a),s=sin(a)*.92,g=u>.5?1.5:1.1;L.poly([x+c*q-s*g,y+s*q+c*g,x+c*(q+l),y+s*(q+l),x+c*q+s*g,y+s*q-c*g,x+c*(q-l*.5),y+s*(q-l*.5)],R,u>.6?2:u>.25?3:4,{fx:1,li:-1,sb:sb})}}
/* destello picudo irregular en tres planos */
function destello(L,x,y,rx,ry,n,se,R,o){[[1,2],[.72,3],[.42,4]].forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var a=i/(n*2)*TAU+.1,k=(i%2?.4:.7+hh(i,se,1)*.45)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,R,q[1],{fx:1,li:-1,sb:o&&o.sb})})}
/* polvo del piso en bolas planas. t 0..1 */
function polvo(L,x,y,w,t,n){n=n||7;for(var i=0;i<n;i++){var u=(i/(n-1)-.5)*2,X=x+u*w*(.5+t*.6),Y=y-(1-ab(u))*5*(1-t)-t*4-hh(i,3,5)*3,r=(2.6+hh(i,2,1)*3.6)*(1-t*.8)*(w>40?1.35:1);if(r<1)continue;L.ell(X,Y,r*1.3,r,POL,1,{li:-1});L.ell(X-r*.3,Y-r*.35,r*.8,r*.55,POL,3,{li:-1})}}
/* líneas de velocidad */
function rayas(L,x,y,r0,r1,n,a0,a1,R,se,t){for(var i=0;i<n;i++){var a=mz(a0,a1,(i+.5)/n)+(hh(i,se||1,4)-.5)*.12,k=.8+hh(i,se||1,2)*.4,c=cos(a),s=sin(a),x0=x+c*r0*k,y0=y+s*r0*k,x1=x+c*r1*k,y1=y+s*r1*k;L.poly([x0-s*.9,y0+c*.9,x1,y1,x0+s*.9,y0-c*.9,x0-c*3,y0-s*3],R,t==null?3:t,{fx:1,li:-1})}}
/* barrido del brazo: cinta que nace en punta y engorda hacia donde va el golpe */
function barrido(L,p,R,o){o=o||{};var T=tubT(p,8);L.f(T.te,T.bb,R,function(x,y,A){if(A.w<-.5&&md(A.s+A.w*9,13)<4&&A.u<.75)return null;return A.w<-.3?2:A.w<.4?4:3},{fx:1,li:-1,sb:o.sb})}
/* aro de onda aplastado que se abre y se rompe en renglones. t 0..1 */
function onda(L,x,y,r,t,R,k){k=k||.3;for(var q=0;q<2;q++){var u=t-q*.25;if(u<=0||u>1)continue;var rr=r*(.25+.75*u);L.f(function(X,Y){var dx=X-x,dy=(Y-y)/k,d=Math.hypot(dx,dy);if(ab(d-rr)>(q?2.6:4.4)*(1.2-u*.6))return false;return hh(fl(X/4),fl(Y),q*7+fl(t*20))>(.15+u*.4)},[x-rr-7,y-rr*k-4,x+rr+7,y+rr*k+4],R,function(X,Y){return hh(fl(X/4),fl(Y),9)>.5?4:3},{fx:1,li:-1})}}
/* estrellita de brillo de cuatro puntas */
function brillo(L,x,y,r,R){var p=[];for(var i=0;i<8;i++){var a=i/8*TAU,k=i%2?r*.24:r;p.push(x+cos(a)*k,y+sin(a)*k)}L.poly(p,R||ORO,5,{li:0,lt:1})}
/* limpia un recuadro (lo que quedaría bajo el piso) */
function borra(L,x0,y0,x1,y1){for(var y=mx(0,y0);y<mn(L.h,y1);y++)for(var x=mx(0,x0);x<mn(L.w,x1);x++){var i=y*L.w+x;L.r[i]=undefined;L.k[i]=0;L.l[i]=0;L.t[i]=0}}
/* rasgón digital: corre renglones completos. B=[[y0,y1,dx],…] */
function rasga(L,B,R){var w=L.w;B.forEach(function(b){for(var y=mx(0,fl(b[0]));y<mn(L.h,b[1]);y++){var r=L.r.slice(y*w,y*w+w),t=L.t.slice(y*w,y*w+w),l=L.l.slice(y*w,y*w+w),k=L.k.slice(y*w,y*w+w);for(var x=0;x<w;x++){var X=x-b[2],i=y*w+x;if(X<0||X>=w){L.r[i]=undefined;L.k[i]=0;L.l[i]=0;L.t[i]=0}else{L.r[i]=r[X];L.t[i]=t[X];L.l[i]=l[X];L.k[i]=k[X]}}}if(R){[b[0],b[1]-1].forEach(function(y,j){y=fl(y);if(y<0||y>=L.h)return;for(var x=1;x<w-1;x++){var i=y*w+x;if(L.r[i]&&hh(fl(x/9),y,3)>.62){L.r[i]=R;L.t[i]=3}}})}})}
/* copia una lámina ya dibujada; fn(x,y) decide qué se queda, tx cambia de rampa */
function calca(L,P,dx,dy,fn,tx){dx=rd(dx);dy=rd(dy);for(var y=0;y<L.h;y++)for(var x=0;x<L.w;x++){var X=x-dx,Y=y-dy;if(X<0||Y<0||X>=P.w||Y>=P.h)continue;var j=Y*P.w+X,k=y*L.w+x;if(!P.r[j]||fn&&!fn(X,Y))continue;L.r[k]=tx||P.r[j];L.t[k]=tx?mn(tx.length-1,mx(1,P.t[j])):P.t[j];L.l[k]=P.l[j];L.k[k]=P.k[j]}}
/* barra de progreso pegada a la panza: sigue la gota. p 0..1 lleno */
function barraP(L,F,u0,u1,v0,v1,p,g,o){o=o||{};var q=[F(u0,v0),F(u1,v0),F(u1,v1),F(u0,v1)],Q=[];q.forEach(function(e){Q.push(e[0],e[1])});var w=Math.hypot(Q[2]-Q[0],Q[3]-Q[1]),h=Math.hypot(Q[6]-Q[0],Q[7]-Q[1]),H=homo(Q),R0=o.R||BVE;
 function P(x,y){var e=H(x,y);return[e[0]*w,e[1]*h]}
 L.poly(Q,function(x,y){var e=P(x,y);if(e[0]<1.6||e[1]<1.6||e[0]>w-1.6||e[1]>h-1.6)return VEN;return e[0]<3+(w-6)*p?R0:NUC},function(x,y){var e=P(x,y);if(e[1]<1.6)return 5;if(e[0]<1.6)return 4;if(e[0]>w-1.6||e[1]>h-1.6)return 2;if(e[0]<3+(w-6)*p)return md(e[0]+(o.co||0),7)<1.5?1:e[1]<h*.42?3:2;return e[1]<3?0:1},{so:[1,2,1]})}
/* ═════════ 06 · FASE 1 · SU MAJESTAD ═════════ */
var G1={oi:{x:-13,y:-2,r:11.5,mx:.55,my:.25,pt:.42,pb:.12,pa:.16,pq:0},od:{x:13.5,y:-1,r:9.6,mx:.6,my:.25,pt:.34,pb:.14,pa:-.2,pq:0},ot:{x:3,y:-20,r:6.6,mx:.4,my:.1,pt:.3,pb:.1,pa:0,pq:0},bo:{x:3,y:20,w:34,c:5,sk:3,ab:8,di:6,oro:4,as:.35}};
function base1(w){return{w:w,c:{x:114,y:117,a:-.36,w:50,h:64,be:0,pa:.06,ta:.1,on:0,of:0},n:{u:.16,v:-.2,a:.3,r:35,ax:.94},cr:{u:-.02,v:-.98,dx:0,dy:0,a:.02,r:26},
 SN:[-1.0,-.36],WN:[42,72],aN:-.42,mN:"toma",lN:[38,38],eN:-1,pg:1,SF:[.84,-.36],WF:[204,84],aF:1.2,mF:"floja",lF:[30,30],eF:-1,kF:.96,
 HN:[.66,.6],KN:[205,128],AN:[222,166],fN:.42,HF:[.4,.86],KF:[186,172],AF:[184,204],fF:0,
 I:[58,124,54,146,66,174,88,199,116,220],O:[46,94,28,122,20,158,15,192,10,220],cf:0,cv:1,
 T:{x:0,y:0,a:0},tk:[1,1,1,1,1],ty:[0,0,0,0,0],ta:[0,0,0,0,0],v1:[236,32,.14,1],v2:[20,38,-.2,1],g:G1}}
var B1=base1(0),F10=gota(B1.c),CR0=F10(B1.cr.u,B1.cr.v);
/* ventanas del trono: k crece desde su centro, ty cae, ta se ladea */
var TRO=[[152,112,82,112,.13,"BRO","l",-2],[145,120,78,108,.05,"BAZ","l",-2],[138,128,74,100,-.03,"BVI","l",-2],[138,192,92,42,.03,"BAZ","x",-1],[122,215,162,14,0,"BVI",null,-1]],BARR={BRO:BRO,BAZ:BAZ,BVI:BVI};
function troV(L,E,i){var t=E.T,z=TRO[i],k=E.tk[i];if(k<.08)return;var q=gira([z[0],z[1]+E.ty[i]],[132,224],t.a,t.x,t.y),C=BARR[z[5]];if(E.tr&&E.tr[i])C=BRO;ven(L,q[0],q[1],z[2]*k,z[3]*k,z[4]+t.a+E.ta[i],{C:C,ic:E.tr&&E.tr[i]?"g":k<.5?null:z[6],b:z[7]+(E.tr&&E.tr[i]?1:0),z:i===4?[5,4]:i===3?[5,3]:[4,3],th:i===4?6:null})}
/* mueve trono y rey juntos: gira a alrededor de p; la capa solo sigue por arriba */
function todo1(E,a,p,dx,dy){function g(q){return gira(q,p,a,dx,dy)}var c=g([E.c.x,E.c.y]);E.c.x=c[0];E.c.y=c[1];E.c.a+=a;["WN","WF","KN","AN","KF","AF"].forEach(function(k){E[k]=g(E[k])});E.aN+=a;E.aF+=a;E.fN+=a;E.fF+=a;
 var P0=[132,224],P1=g(P0);E.T.x+=P1[0]-P0[0];E.T.y+=P1[1]-P0[1];E.T.a+=a;["I","O"].forEach(function(k){var o=E[k].slice(),W=[1,.9,.62,.3,.05];for(var i=0;i<5;i++){var q=g([o[i*2],o[i*2+1]]);o[i*2]=mz(o[i*2],q[0],W[i]);o[i*2+1]=mz(o[i*2+1],q[1],W[i])}E[k]=o});return E}
/* lo que vive adentro de la gota: cables que van al núcleo, lunas de luz y burbujas que suben */
function vida1(L,F,g,E,hp,ha,w){var R=E.R||GEL,c=F(E.n.u,E.n.v),h=[hp[0]-cos(ha)*8,hp[1]-sin(ha)*8],k=F(.16,.62),k2=F(-.3,.5),s=F(-.86,-.1);
 if(!E.sinL)dentro(L,[h[0],h[1],8,mz(h[0],k[0],.6),k[1]+1,6.4,k[0],k[1]-6,5,c[0]+4,c[1]+22,4],R,g);dentro(L,[s[0],s[1],5,k2[0]-9,mz(s[1],k2[1],.5),4.4,k2[0],k2[1]-6,4,c[0]-16,c[1]+18,3.4],R,g);
 L.poly(luna(F,2.5,3.75,.92,.2),R,3,{en:g});L.poly(luna(F,.12,2.1,.92,.24),R,3,{en:g});L.poly(luna(F,.35,1.1,.9,.1),R,4,{en:g});
 [[-.55,3.6,0,.1],[-.2,2.4,.34,-.06],[.3,2.8,.62,.05],[-.72,2,.8,.03],[.02,1.8,.16,.08]].forEach(function(b,i){var u=md(b[2]+w/TAU,1),v=.86-u*1.1,r=b[1]*(u<.12?u/.12:u>.9?(1-u)/.1:1);if(r<.6)return;var p=F(b[0]+b[3]*sin(u*9+i),v);burb(L,p[0],p[1],r,R,g)})}
function fase1(st,f,n){var L=new Lz(264,232),E=pose1(st,f,n),q=E.c,F=gota(q),w=E.w,i,g,e,RG=E.R||GEL;L.oy=E.oy||0;
 if(E.antes)E.antes(L,F,E);
 if(E.v1&&E.v1[3]>.1)ven(L,E.v1[0],E.v1[1],36*E.v1[3],28*E.v1[3],E.v1[2],{C:BRO,ic:"x",z:[3,2]});if(E.v2&&E.v2[3]>.1)ven(L,E.v2[0],E.v2[1],28*E.v2[3],22*E.v2[3],E.v2[2],{C:BAZ,ic:"a",z:[-3,2]});
 for(i=0;i<3;i++)troV(L,E,i);
 /* cuello de armiño por detrás */
 if(!E.sinR&&E.cv>.3){e=[F(.3,-.92),F(.98,-.56),F(1.16,-.06),F(1.12,.3)];armino(L,[e[0][0],e[0][1],7,e[1][0],e[1][1],8.4,e[2][0],e[2][1],8,e[3][0],e[3][1],6],{b:-1,se:8})}
 troV(L,E,4);troV(L,E,3);
 if(E.medio)E.medio(L,F,E);
 if(!E.sinR){
 /* brazo tirado sobre el respaldo */
 var sf=F(E.SF[0],E.SF[1]);if(!E.sinB&&!E.fd){cable(L,brazoP(sf,E.WF,E.lF[0],E.lF[1],E.eF,7,5),{so:[1,3,1]});if(!E.pfr)mano(L,E.WF[0],E.WF[1],E.aF,E.mF,1,E.kF,{})}
 /* pierna de allá */
 if(!E.sinL){var hf=F(E.HF[0],E.HF[1]);cable(L,[hf[0],hf[1],9,mz(hf[0],E.KF[0],.6),mz(hf[1],E.KF[1],.6),8.4,E.KF[0],E.KF[1],8,mz(E.KF[0],E.AF[0],.6)+2,mz(E.KF[1],E.AF[1],.6),7,E.AF[0],E.AF[1],6.4],{b:-1});pie(L,E.AF[0],E.AF[1],E.fF,.95,{b:-1})}
 /* espinas de atrás */
 [[.46,-.88,-1.0,21,0],[.8,-.6,-.42,24,3]].forEach(function(s,i){var p=F(s[0],s[1]),l=E.es==null?1:E.es;if(l>.2)espina(L,p[0],p[1],s[2]+q.a+.36+(E.ev||0)*(i?1:-.7),s[3]*l,1,RG,{cu:s[4],lz:1,C:E.RN||NEO})});
 /* pierna cruzada: sale del pellejo por un puño */
 var hn=F(E.HN[0],E.HN[1]),ha=at(E.KN[1]-4-hn[1],E.KN[0]-hn[0]),hp=[hn[0]+cos(ha)*20,hn[1]+sin(ha)*20];
 if(!E.sinL){cable(L,[hp[0]-cos(ha)*6,hp[1]-sin(ha)*6,10,mz(hp[0],E.KN[0],.6),mz(hp[1],E.KN[1],.6)-3,9.6,E.KN[0],E.KN[1],8.8,mz(E.KN[0],E.AN[0],.55)+3,mz(E.KN[1],E.AN[1],.5),7.8,E.AN[0],E.AN[1],6.6],{so:[1,3,1]});pie(L,E.AN[0],E.AN[1],E.fN,1.08,{he:1})}
 /* cuerpo: gota y nacimiento de la pierna son la misma membrana */
 g=gel(L,une([sp(punt(GOT,F),2,1,6)],E.sinL?[]:[[hn[0]-cos(ha)*10,hn[1]-sin(ha)*10,16,hn[0]+cos(ha)*8,hn[1]+sin(ha)*8,13.6,hp[0],hp[1],11.4]]),RG,{so:[2,4,1],pl:1});E.gel=g;
 if(!E.sinL)puno(L,hp[0],hp[1],ha,10.6,RG,{});
 vida1(L,F,g,E,hp,ha,w);
 if(!E.sinN){var c0=F(E.n.u,E.n.v);cara(L,{x:c0[0],y:c0[1],a:q.a+E.n.a,r:E.n.r,ax:E.n.ax},E.g,{RN:E.RN,RN2:E.RN2,RP:E.RP,br:E.br,apa:E.apa,RX:E.RX})}
 L.poly(gajo(F,-2.66,-2.12,.82,.92),RG,5,{en:g});L.poly(gajo(F,-2.0,-1.88,.82,.92),RG,5,{en:g});
 if(E.bar)barraP(L,F,-.62,.56,.42,.66,E.bar.p,g,{co:E.bar.co,R:E.bar.R});
 if(!E.sinB&&E.fd){var bp=brazoP(sf,E.WF,E.lF[0],E.lF[1],E.eF,7,5),ba=at(bp[4]-sf[1],bp[3]-sf[0]);cable(L,bp,{so:[1,3,1],cl:tapa({x:sf[0],y:sf[1],a:ba})});puno(L,sf[0],sf[1],ba,7,RG,{});if(!E.pfr)mano(L,E.WF[0],E.WF[1],E.aF,E.mF,1,E.kF,{})}
 }
 /* capa: cuelga del hombro y lo sigue */
 var h0=F10(-1.02,-.1),h1=F(-1.02,-.1),I=E.I.slice(),O=E.O.slice(),W=[1,.62,.26,.06,0];if(!E.cSuelta)for(i=0;i<5;i++){I[i*2]+=(h1[0]-h0[0])*W[i];I[i*2+1]+=(h1[1]-h0[1])*W[i];O[i*2]+=(h1[0]-h0[0])*W[i];O[i*2+1]+=(h1[1]-h0[1])*W[i]}
 if(E.cv>.06)capaV(L,I,O,{fa:E.cf,pl:3,n:7,W:27,cv:E.cv,som:function(v,u){return v<.3?-1:0}});
 /* corona y brazo que la detiene */
 var cr=F(E.cr.u,E.cr.v),ca=q.a+E.cr.a;cr=[cr[0]+E.cr.dx,cr[1]+E.cr.dy];if(E.cl){cr=[E.cl[0],E.cl[1]];ca=E.cl[2]}
 var d=ca-(B1.c.a+B1.cr.a),wn=E.WN,an=E.aN;if(E.pg){var r=gira([cr[0]+B1.WN[0]-CR0[0],cr[1]+B1.WN[1]-CR0[1]],cr,d);wn=m2(E.WN,r,E.pg);an=mz(E.aN,B1.aN+d,E.pg)}
 if(!E.sinC)corona(L,cr[0],cr[1],ca,E.cr.r,{gi:E.cr.gi||0});
 if(!E.sinR&&!E.sinB){var sn=F(E.SN[0],E.SN[1]);cable(L,brazoP(sn,wn,E.lN[0],E.lN[1],E.eN,7,5),{so:[1,3,1],cl:E.clN});if(!E.pnr)mano(L,wn[0],wn[1],an,E.mN,1,1,{})}
 /* armiño de una sola pieza: del cuello al piso */
 if(E.cv>.06&&!E.sinR){e=[F(-.52,-.82),F(-.98,-.52),F(-1.06,-.12)];var ar=[e[0][0],e[0][1],5,e[1][0],e[1][1],8.4,e[2][0],e[2][1],9].concat(tr3(I,8).map(function(v,k){return k%3===2?[8.6,8.4,8,7.4,6][(k-2)/3]:v}));if(E.cv<1)ar=ar.slice(0,mx(9,rd(ar.length/3*mz(.4,1,E.cv))*3));armino(L,ar,{se:5});e=F(-1.0,-.32);broche(L,e[0],e[1],7.6,.2,NEO)}
 if(E.despues)E.despues(L,F,E);
 neon(L,[[150,20,264,224]],E.RN||NEO,5,{co:.42});if(E.ras)rasga(L,E.ras,E.RN||NEO);
 return L}
var D1={};
function ojos(E,o){["oi","od","ot"].forEach(function(k){if(o[k]!==null)E.g[k]=pon(E.g[k],o[k]||o)});return E}
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];E.g=pon(G1,{oi:{}});return K?K(f,n,E,w):E}
/* ── reposo: respira, tamborilea en el aire, columpia el pie, mira de reojo y parpadea con cada ojo a su tiempo ── */
D1.idle=function(f,n,E,w){var s=sin(w),c=E.c,b=[0,0,0,0,0,0,0,0,.5,1,.45,0][f],b3=[0,0,.5,1,.4,0,0,0,0,0,0,0][f],mi=[.55,.55,.5,.1,-.55,-.7,-.7,-.4,.2,.5,.55,.55][f];
 c.h+=1.7*s;c.w+=1.5*s;c.y-=1.5*s;c.pa+=.03*s;c.a+=.012*sin(w-.5);c.on=.7;c.of=-w;E.n.u+=.018*sin(w-1.1);E.n.v+=.02*sin(w-.9);E.n.a-=.02*sin(w-.8);E.cr.a+=.022*sin(w-1.3);
 var g=E.g;["oi","od"].forEach(function(k){g[k].mx=mi;g[k].pt=mz(g[k].pt,.62,b);g[k].pb=mz(g[k].pb,.4,b)});g.oi.pt-=[0,0,0,0,.08,.12,.12,.06,0,0,0,0][f];g.ot.pt=mz(.3,.6,b3);g.ot.pb=mz(.1,.42,b3);g.ot.mx=[.4,.4,.4,.4,.4,.2,-.2,-.5,-.6,-.4,.1,.4][f];g.ot.my=[.1,.1,.1,.1,.2,.3,.3,.2,-.2,-.2,0,.1][f];
 g.bo.sk+=[0,0,0,.3,1,1.6,1.6,1,.3,0,0,0][f];g.bo.w+=[0,0,0,1,2,3,3,2,0,0,0,0][f];
 E.mF={d:[[.18+.2*mx(0,sin(w*2)),.95+.35*mx(0,sin(w*2))],[.5+.2*mx(0,sin(w*2-1.2)),1.35+.3*mx(0,sin(w*2-1.2))]],t:[1.2,.95]};E.aF+=.05*sin(w-.6);E.WF[1]+=.8*sin(w-.6);
 var k=.1*sin(w*2-.4);E.AN=gira(E.AN,E.KN,-k);E.fN-=k*1.3+.05*sin(w*2-1.2);E.ev=.06*sin(w-1.6);E.cf=w;E.I[4]+=1.2*sin(w-1);E.I[6]+=1.4*sin(w-1.6);E.O[4]+=1.4*sin(w-1.2);E.O[6]+=1.6*sin(w-1.8);
 E.v1=[236+1.2*sin(w+1),32+2.6*sin(w),.14+.05*sin(w-.8),1];E.v2=[20+sin(w+2.4),38+2.2*sin(w+2),-.2-.06*sin(w+1.2),1];return E};
/* ── avanza: el trono camina a brincos, una esquina y luego la otra; él manda con el dedo ── */
D1.run=function(f,n,E,w){var s=sin(w),r=ab(s),a=s*.085,L0=s>0,l2=sin(w-.7),p=L0?[212,222]:[38,222];
 E.c.a+=.05;E.mF="senala";E.WF=[214,86+4*sin(w*2-1)];E.aF=-.16+.1*sin(w*2-1.4);E.eF=1;E.lF=[32,32];E.c.h+=3.4*(r-.5)*2*.7;E.c.w-=2.8*(r-.5);E.c.y-=2.4*(r-.5);E.c.on=1.4;E.c.of=-w*2;E.n.v+=.05*sin(w*2-1.2);E.n.u+=.03;E.cr.a+=.07*sin(w*2-1.6);E.cr.dy=-2.4*mx(0,sin(w*2-1.4));
 E.KN=[205,124];E.AN=gira([222,162],E.KN,-.24*sin(w*2-1));E.fN=.3-.3*sin(w*2-1.6);
 E.c.y+=3;todo1(E,a,p,0,-3.6*Math.pow(r,1.2));E.I[4]-=4+2*l2;E.I[6]-=8+3*l2;E.I[8]-=8;E.O[4]-=2;E.cf=w*2;E.ev=.14*sin(w*2-1.8);
 ["oi","od"].forEach(function(k){E.g[k]=pon(E.g[k],{mx:.95,my:.1,pt:.34})});E.g.bo.ab=8+3*mx(0,sin(w*2-1));E.g.bo.w=36;E.v1=[232-4*r,34+4*sin(w-1),.1-.12*s,1];E.v2=[18,40+4*sin(w+1),-.2+.1*s,1];
 E.despues=function(L){if(f===0||f===6)polvo(L,f?46:204,222,26,.12,5);if(f===1||f===7)polvo(L,f>5?42:206,222,32,.5,5)};return E};
/* ── aviso: se echa para atrás, sube los dedos listos para tronar y la luz se junta en la mano ── */
var T1={v1:[246,74,.34,.8],c:{x:107,y:120,a:-.47,w:53,h:61},n:{u:.12,v:-.16},cr:{a:-.07},WF:[190,62],aF:-1.2,mF:"chasca",lF:[30,30],eF:1,kF:1.05,KN:[204,122],AN:[230,152],fN:.12,g:{oi:{pt:.56,pb:.2,pa:.3,mx:.9,my:.1},od:{pt:.5,pb:.2,pa:-.34,mx:.9,my:.1},ot:{pt:.1,mx:.8,my:.2},bo:{w:38,c:4,sk:4,ab:7,di:8}}};
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,T1,"o"],[3,T1]],f,{cr:.8,n:.8});if(f>2){var t=tiembla(f,1.7);E.c.x+=t[0];E.c.y+=t[1];E.WF[0]+=t[1];E.WF[1]+=t[0];E.ev=.1*(f%2?1:-1);E.br=f%2;E.cf=f*1.3}
 E.despues=function(L){if(f>=2)carga(L,E.WF[0]+12,E.WF[1]-34,38,f<4?f/8:(f-4)/4,NEO,9,1)};return E};
/* ── ataque: truena los dedos y del núcleo salen disparadas las ventanas ── */
var A1={v1:[262,70,.5,0],c:{x:124,y:117,a:-.1,w:52,h:63,be:5},n:{u:.3,v:-.2},cr:{a:.12,dy:-4,dx:-2},WF:[212,74],aF:-.3,mF:"truena",lF:[36,36],eF:1,kF:1.12,KN:[206,132],AN:[232,164],fN:.2,I:[62,124,52,146,62,174,86,199,114,220],O:[44,96,20,120,12,156,12,192,9,220],
 g:{oi:{pt:.06,pb:.02,pa:.1,mx:.8,my:.1,r:12.4},od:{pt:.06,pb:.02,pa:-.1,mx:.8,my:.1,r:10.6},ot:{pt:0,mx:.7,my:.1,r:7.4},bo:{x:2,y:12,w:38,c:4,sk:2,ab:19,di:7,le:1,as:.1}}};
function lanza(L,x,y,a,t,k,C,ic){/* ventana disparada con su estela */var c=cos(a),s=sin(a),X=x+c*t,Y=y+s*t;rayas(L,X-c*16*k,Y-s*16*k,2,24*k,4,a+PI-.24,a+PI+.24,NEO,3,3);ven(L,X,Y,30*k,24*k,a*.5+.1,{C:C,ic:ic,z:[-3,2]})}
D1.ata=function(f,n,E,w){var X=pon(T1,{c:{x:104,y:122,a:-.52},WF:[184,58],aF:-1.42});E=anima(E,[[-1,{}],[1.8,X,"o"],[2.4,X],[3.6,entre(E,X,A1,.55),"i"],[4.8,A1,"o"],[6.6,A1],[9,entre(E,{},A1,.3),"io"],[11.6,{},"io"]],f,{cr:1.1,n:.7,I:.8,O:1.1});
 if(f===5)E.WF[0]+=3;E.fd=f>2&&f<9;E.br=f>=4&&f<=6;E.ev=[0,.05,.08,-.2,-.34,-.2,.16,.12,-.08,.04,0,0][f];E.cf=f;
 E.antes=function(L){if(f===4)barrido(L,[186,44,1,206,42,5,226,56,8,234,84,9],NEO)};
 E.despues=function(L,F){var c=F(E.n.u,E.n.v);if(f===3)barrido(L,[178,30,1,196,26,4,214,34,6],NEO);if(f===5||f===6){chispa(L,E.WF[0]+36,E.WF[1]-2,f===5?28:17,NEO,8,f===5?.1:.4)}if(f>=5&&f<9){var t=[40,60,72,80][f-5],k=[1,1.05,.9,.6][f-5];[[.2,1.15,BRO,"x",0,16],[-.98,.95,BAZ,"a",-12,-8]].forEach(function(e,i){lanza(L,c[0]+16,c[1]+e[5],e[0],t+e[4],k*e[1],e[2],e[3])})}};return E};
/* ── segundo ataque: mete el brazo en una ventana del piso y la mano sale gigante por otra ── */
function portal(L,x,y,k,R){/* ventana acostada con el hoyo encendido */if(k<.12)return;vent(L,[x-26*k,y-9*k,x+24*k,y-9*k,x+32*k,y+10*k,x-32*k,y+10*k],58*k,24*k,{C:BVI,ic:null,z:[0,3],th:5});L.ell(x,y+3*k,20*k,5.6*k,R||NEO,2,{});L.ell(x,y+3.4*k,18*k,4.4*k,BOC,0,{})}
function salida(L,x,y,k,h,a,C,o){o=o||{};if(k<.12)return;ven(L,x,y,54*k,60*k,.08,{C:C||BRO,ic:null,z:[-4,3]});var M=mco(x,y+4*k,.08,k);L.poly(M([-22,-20,22,-20,22,22,-22,22]),BOC,0,{});L.poly(M([-22,-20,22,-20,18,-16,-18,-16]),o.R||NEO,2,{});L.poly(M([-22,-20,-18,-16,-18,19,-22,22]),o.R||NEO,1,{});
 if(h>.1){var c=cos(a),s=sin(a),l=16*h;cable(L,[x-c*6,y+6-s*6,9.4*k,x+c*l*.5,y+6+s*l*.5,9,x+c*l,y+6+s*l,8.6],{so:[2,3,1]});mano(L,x+c*l,y+6+s*l,a,o.p||"garra",1,mz(.9,1.62,h),{})}}
D1.atb=function(f,n,E,w){var A={pg:0,WN:[26,42],aN:-1.75,mN:"plana",lN:[42,42],eN:-1,c:{x:117,y:115,a:-.26,w:49,h:66},cr:{a:-.1},g:{oi:{pt:.5,mx:-.6,my:.5},od:{pt:.46,mx:-.6,my:.5},ot:{pt:.1,mx:-.6},bo:{w:36,ab:6,di:8,sk:5}}},
  MED={pg:0,WN:[30,112],aN:2.35,mN:"plana",lN:[50,50],eN:-.2,c:{x:108,y:121,a:-.46,w:53,h:60}},G={pg:0,WN:[40,196],aN:1.62,mN:"plana",lN:[54,54],eN:1,c:{x:104,y:124,a:-.56,w:55,h:57,be:-4},cr:{a:-.2,dx:-2,dy:1},n:{u:.14,v:-.14},KN:[198,132],AN:[200,172],fN:1.0,g:{oi:{pt:.08,pa:.2,mx:.9,my:.3},od:{pt:.08,pa:-.2,mx:.9,my:.3},ot:{pt:0,mx:.9,my:.3},bo:{x:2,y:12,w:38,c:4,sk:3,ab:18,di:7,le:1}}};
 E=anima(E,[[-1,{}],[1.8,A,"o"],[2.4,A],[3,MED,"i"],[4,G,"o"],[7.2,G],[9.4,entre(E,A,{},.4),"io"],[11.6,{},"io"]],f,{cr:.9,n:.8});E.v1=[250,30+f*.4,.2,f>1&&f<10?.0:.8];E.cf=f;E.ev=[0,.06,.1,-.2,-.3,-.1,.16,.1,-.05,0,0,0][f];
 var k=[.2,.7,1,1,1,1,1,1,1,.6,.2,0][f],h=[0,0,0,0,.25,1.06,1,.94,.6,.15,0,0][f];E.pnr=f>=4&&f<=8;if(f>=4&&f<=8)E.clN=function(X,Y){return Y<201};
 E.despues=function(L){if(f===3)barrido(L,[42,26,1,24,44,4,16,72,7,18,100,8],NEO,{sb:1});if(f===5)destello(L,224,142,38,40,9,4,NEO);salida(L,220,186,k*(f===5?1.06:1),h,[0,0,0,0,-1.3,-1.42,-1.36,-1.3,-1.2,-1.1,0,0][f]);if(f===5||f===6)rayas(L,232,130,f===5?34:38,f===5?50:48,6,-2.3,-.5,NEO,5,4)};
 E.antes=null;var des=E.despues;E.despues=function(L,F,E){portal(L,42,206,k);if(f>=4&&f<=8){var wn=E.WN;cable(L,[wn[0]-1,wn[1]-34,6.4,wn[0]-2,wn[1]-10,6,42,210,5.6],{cl:function(X,Y){return Y<207&&Y>178}})}if(f===4)destello(L,42,200,26,14,8,2,NEO);des(L)};return E};
/* ── descarga: se infla cargando con la barra en la panza… y revienta ── */
D1.esp=function(f,n,E,w){var S={c:{x:112,y:124,a:-.4,w:46,h:57},g:{oi:{pt:.6,pb:.3},od:{pt:.6,pb:.3},bo:{w:12,ab:4,di:0,oro:-1,c:0,sk:0,y:18}}},
  I={c:{x:122,y:113,a:-.16,w:75,h:67,pa:0,ta:0},n:{u:.02,v:-.24,a:.16,r:36},cr:{a:-.02},WF:[230,70],aF:-.7,mF:"abierta",eF:1,lF:[28,28],KN:[214,136],AN:[238,170],fN:.3,HN:[.72,.56],v1:[250,24,.2,0],I:[42,140,40,160,58,182,86,201,116,220],O:[22,110,14,134,12,162,12,192,9,220],
   g:{oi:{r:12.6,pt:0,pb:0,my:.7,mx:.1,pa:0},od:{r:11,pt:0,pb:0,my:.7,mx:0,pa:0},ot:{pt:0,pb:0,my:.8,mx:0,r:7},bo:{x:0,y:17,w:13,c:0,sk:0,ab:6,di:0,oro:-1,cu:2}}},
  P={c:{x:112,y:118,a:-.3,w:44,h:68},cr:{dy:-2,a:.1},WF:[222,62],aF:-.9,mF:"abierta",eF:1,lF:[32,32],v1:[250,24,.2,0],g:{oi:{r:12.4,pt:0,pb:0,my:-.1,mx:.3},od:{r:10.6,pt:0,pb:0,mx:.3,my:-.1},ot:{pt:0,r:7.2},bo:{x:2,y:12,w:38,c:4,sk:2,ab:19,di:7,le:1}}};
 E=anima(E,[[-1,{}],[1.3,S,"o"],[3.4,I,"x"],[8.5,I],[9.3,P,"o"],[11.7,{},"io"]],f,{cr:.5});E.fd=f>2&&f<11;E.cf=f*1.3;
 if(f>=3&&f<=8){var t=tiembla(f,1.6),u=(f-4)/5*TAU;E.c.x+=t[0];E.c.w+=2*sin(u);E.c.h-=1.2*sin(u);E.c.on=1.2;E.c.of=-u*1;E.WF[1]+=t[0];E.ev=.12*(f%2?1:-1);E.bar={p:f===3?.12:[.3,.48,.64,.8,.97][f-4],co:f*2};E.br=f%2}
 E.despues=function(L,F,E){var c=F(0,0);if(f>=3&&f<=8)carga(L,c[0],c[1],130,f<4?.2:(f-4)/5,NEO,13,2,1);if(f===9){destello(L,c[0],c[1]-4,124,104,13,5,NEO,{sb:1});rayas(L,c[0],c[1],84,120,12,0,TAU,NEO,4,4)}if(f===9||f===10){[[-.5,BAZ,"a"],[.35,BRO,"x"],[-2.5,BVI,"l"],[2.75,BNA,"x"]].forEach(function(e,i){var d=f===9?88:108,X=c[0]+cos(e[0])*d,Y=c[1]+sin(e[0])*d*.8;ven(L,X,Y,(f===9?30:22),(f===9?24:17),e[0]*.4,{C:e[1],ic:e[2],z:[-3,2]})})}if(f===10||f===11)onda(L,130,216,120,f===10?.55:.9,NEO,.2)};return E};
/* ── cansado: pantalla azul. Se quedó trabado repitiendo dos cuadros ── */
var GAZ=["#081440","#10308c","#1d57d0","#4f96f4","#aadcff","#f6fdff"],NAZ=["#0a1030","#13224f","#20407c","#3a68ac","#6f9cd4"],PAZ=["#0c1c4e","#1c4496","#3f80dc","#82baff","#d0ecff"],NEB=["#14306e","#3a78d0","#8ccaff","#d6f0ff","#ffffff"];
function azul(E){E.R=GAZ;E.RN=NEB;E.RN2=NAZ;E.RP=PAZ;E.RX=BLA;return E}
D1.tired=function(f,n,E,w){var b=[0,1,0,1,0,1,0,1,0,1][f],P={c:{x:112,y:131,a:-.5,w:57,h:50,be:-5,pa:.1},n:{u:.2,v:-.1,a:.42,r:33},cr:{u:.12,v:-.86,a:.2,dx:0,dy:3},pg:0,WN:[24,150],aN:1.35,mN:"floja",lN:[34,34],eN:-1,WF:[210,126],aF:1.45,mF:"floja",lF:[34,30],eF:-1,KN:[202,140],AN:[212,184],fN:.75,v1:[238,46,.5,1],v2:[24,52,.3,1],
   g:{oi:{x:-13,y:-3,r:8.6,eq:"x",g:2.4,R:NEB,t:3},od:{x:13,y:-2,r:7.4,eq:"x",g:2.4,R:NEB,t:3},ot:{x:3,y:-19,r:6,eq:"-",g:2},bo:{x:3,y:20,w:24,c:-5,sk:-1,ab:1,di:0,oro:-1}}};
 E=pon(E,P);if(b){E.c.y+=2;E.c.h-=2;E.c.w+=2;E.c.a-=.02;E.WN[1]+=3;E.WF[1]+=3;E.aF+=.08;E.AN[1]+=1;E.cr.dy+=1;E.g.bo.ab=5;E.g.bo.w=20;E.g.bo.cu=2.2;E.v1[1]+=2;E.cf=.6}azul(E);E.apa=f===4||f===9;
 E.ras=f===4?[[60,82,7],[118,131,-9],[176,186,6]]:f===5?[[84,96,-6]]:f===9?[[44,58,-8],[136,156,10]]:null;
 E.despues=function(L,F){var c=F(E.n.u,E.n.v);for(var i=0;i<3;i++){var a=(b?1.05:0)+i*TAU/3-1.2;L.ell(c[0]+cos(a)*47,c[1]-4+sin(a)*40,2.4,2.4,NEB,i===0?4:2,{})}};return E};
/* ── golpe ── */
D1.hit=function(f,n,E,w){var A={c:{x:102,y:121,a:-.6,w:58,h:56,be:-9},n:{u:-.04,v:-.12},cr:{dy:-6,a:-.22,dx:-3},pg:.4,WF:[214,72],aF:-.9,mF:"abierta",AN:[236,142],KN:[206,122],fN:-.3,v1:[250,26,.6,1],v2:[16,34,-.6,1],g:{oi:{r:9,eq:">",g:2.6},od:{r:8,eq:"<",g:2.6},ot:{pt:0,mx:0,my:0,ri:.4},bo:{x:1,y:16,w:26,c:-3,sk:0,ab:12,di:6,db:0,oro:-1}}};
 E=anima(E,[[0,A],[1,entre(E,A,{c:{x:107,y:118,w:47,h:66}},.45),"o"],[2.2,{c:{x:120,y:116,a:-.28,w:52,h:62}},"io"],[3.8,{},"io"]],f);if(f<2){E.g=pon(E.g,A.g);E.br=!f}E.ev=[.5,-.4,.2,0][f];E.ras=f===0?[[70,84,6],[120,130,-7]]:null;E.despues=function(L,F){if(f<2){var p=F(.7,-.2);rayas(L,p[0],p[1],f?22:16,f?36:34,6,-1.0,1.0,BLA,4,3)}};return E};
/* ── burla: se toma una ventana de espejo, se acomoda la corona y se guiña el ojo ── */
function retrato(L,x,y,k,a,gu){var M=mco(x,y,a,k),g=L.poly(sp(M([-11,13,-12,4,-9,-6,-3,-11,4,-11,10,-5,12,4,11,13]),2,1,4),GEL,function(X,Y){var q=M.inv(X,Y);return q[0]<-6?4:q[1]>8?3:2},{});L.poly(M([-6,-6,0,-9,7,-5,7,4,1,8,-6,4]),NUC,0,{en:g});L.ln(M([-6,-6,0,-9,7,-5,7,4,1,8,-6,4]),NEO,3,{ce:1,en:g});var e=M([-2.4,-2]),d=M([3.6,-1.6]);L.rec(rd(e[0])-1,rd(e[1])-1,3,gu?1:3,gu?BLA:OJR,gu?3:2,{en:g});L.rec(rd(d[0])-1,rd(d[1])-1,3,3,OJR,2,{en:g});L.ln(M([-3,3.4,1,4.4,5,2.4]),BLA,3,{en:g});L.poly(M([-7,-10,-9,-18,-4,-14,0,-20,3,-14,8,-17,7,-9]),ORO,function(X,Y){return M.inv(X,Y)[0]<0?4:3},{})}
D1.burla=function(f,n,E,w){var e=f<2?0:1,A={c:{x:110,y:116,a:-.28,w:49,h:65},n:{u:.24,v:-.2},WF:[190,104],aF:-.75,mF:"toma",lF:[26,26],eF:1,KN:[204,130],AN:[224,166],v1:[214,66,.12,0],g:{oi:{pt:.36,mx:.95,my:-.1},od:{pt:.3,mx:.95,my:-.1},ot:{pt:.2,mx:.9,my:0},bo:{x:4,w:32,c:6,sk:4,ab:7,di:6}}};
 E=anima(E,[[-1,{}],[2,A,"x"],[9,A],[11.6,{},"io"]],f,{n:.6});var u=f>=3&&f<=8?sin((f-3)/6*TAU*2):0;E.cr.a+=.1*u;E.cr.dx+=1.6*u;E.c.a+=.02*u;E.fd=f>0&&f<11;E.pfr=E.fd;E.cf=f;E.ev=.05*u;var gu=f>=6&&f<=8;if(gu)E.g.oi=pon(E.g.oi,{eq:"^",r:9.5,g:2.4});E.AN=gira(E.AN,E.KN,-.12*sin(f*1.05));
 var k=[.0,.5,1.06,1,1,1,1,1,1,1,.7,.2][f];E.despues=function(L){if(k>.1){var x=E.WF[0]+24,y=E.WF[1]-36;ven(L,x,y,46*k,58*k,.1,{C:BVI,ic:null,z:[4,3],so:[2,4,1]});if(k>.6){var M=mco(x,y,.1,k),g=L.poly(M([-19,-17,19,-17,19,25,-19,25]),CEL,function(X,Y){var q=M.inv(X,Y);return md(q[0]+q[1],30)<5?3:md(q[0]+q[1],30)<8?2:1},{});retrato(L,x+1,y+10,1.12,.1+.06*u,gu)}ganchos(L,x-15*k,y+30*k,.1+PI,.92,2);
   if(f===6||f===7){brillo(L,x+16,y-20,f===6?8:5);brillo(L,x-22,y+4,f===6?4:7)}if(f===4||f===8)brillo(L,E.c.x-34,E.c.y-86+(f===8?6:0),5)}};return E};
/* ── estreno: se abre una ventana, luego otra, luego el trono entero; cae la gota, prende el núcleo y ataja la corona ── */
D1.entra=function(f,n,E,w){var k=[[0,0,0,0,.35],[0,0,0,0,1],[0,0,0,.6,1],[0,.0,.5,1.08,1],[.0,.6,1.06,1,1],[.7,1.08,1,1,1],[1.06,1,1,1,1]][mn(6,f)];E.tk=k;E.sinR=f<6;E.sinC=f<9;E.v1[3]=[0,0,0,0,.5,1,1,1,1,1,1,1,1,1][f];E.v2[3]=[0,0,.5,1,1,1,1,1,1,1,1,1,1,1][f];E.T.y=f===7?3:0;
 E.cv=[0,0,0,0,0,0,0,0,.0,.35,.7,1,1,1][f];
 var C={6:{c:{x:118,y:78,a:-.04,w:35,h:78,ta:.5}},7:{c:{x:116,y:138,a:-.1,w:74,h:38,ta:-.3}},8:{c:{x:114,y:106,a:-.24,w:42,h:74}},9:{c:{x:114,y:121,a:-.36,w:54,h:60}},10:{c:{x:114,y:115,a:-.36,w:49,h:66}}}[f];if(C)E=pon(E,C);
 E.sinL=f<8;E.sinB=f<8;E.sinN=f<8;E.es=[0,0,0,0,0,0,0,0,.4,1.1,1,1,1,1][f];E.apa=f===8;E.br=f===9;E.cf=f;
 if(f===8){E.WN=[30,84];E.pg=0;E.mN="abierta";E.aN=-1.2;E.WF=[212,70];E.aF=-.8;E.mF="abierta";E.KN=[200,150];E.AN=[222,182]}
 if(f===9||f===10){E.pg=0;E.WN=f===9?[34,58]:[42,60];E.aN=f===9?-1.2:-.7;E.mN="abierta";E.cl=f===9?[98,8,.5]:[94,38,.1];E.cr.r=26}if(f===9){E.WF=[212,76];E.aF=-.3;E.mF="abierta"}
 if(f===8)E.g=pon(E.g,{oi:{pt:.9,pb:.3},od:{pt:.9,pb:.3},ot:{pt:.9,pb:.3},bo:{ab:1,w:16,c:0,di:0,oro:-1}});if(f===9)E.g=pon(E.g,{oi:{pt:0,pb:0,mx:-.4,my:-.9,r:12.4},od:{pt:0,pb:0,mx:-.5,my:-.9},ot:{pt:0,my:-.9,mx:-.4},bo:{w:14,ab:9,di:0,oro:-1,c:0,sk:0,cu:2}});if(f===10)E.g=pon(E.g,{oi:{pt:.1,mx:-.3,my:-.7},od:{pt:.1,mx:-.4,my:-.7},ot:{pt:0,my:-.6},bo:{ab:14,di:7,le:1}});if(f===11)E.g=pon(E.g,{oi:{pt:.7,pb:.3},od:{pt:.7,pb:.3}});if(f===11)E.cr.a-=.08;if(f===12)E.g=pon(E.g,{oi:{pt:.3},bo:{ab:11,sk:4}});
 E.despues=function(L,F,E){if(f===0)rayas(L,122,206,20,40,8,-PI,0,NEO,3,3);if(f===2||f===3||f===4||f===5){var q=[[138,188],[138,120],[146,112],[152,104]][f-2];rayas(L,q[0],q[1],[50,48,54,58][f-2],[64,62,68,74][f-2],10,-PI-.2,.2,NEO,f,3)}if(f===6)rayas(L,118,10,-4,26,5,.9,2.2,GEL,3,4);if(f===7){destello(L,116,166,96,26,11,4,GEL,{sb:1});rayas(L,116,150,70,100,8,-PI-.1,.1,GEL,3,4)}if(f===9)destello(L,F(E.n.u,E.n.v)[0],F(E.n.u,E.n.v)[1],96,90,12,7,NEO,{sb:1});if(f===11){brillo(L,76,18,8);brillo(L,124,28,5)}if(f===12)brillo(L,80,24,4)};return E};
/* ── derrota: le cierran las ventanas una por una, se queda un segundo en el aire y termina hecho charco… con corona ── */
D1.ko=function(f,n,E,w){var su={oi:{pt:0,pb:0,mx:.2,my:.8,r:12.6},od:{pt:0,pb:0,mx:.1,my:.8,r:11},ot:{pt:0,my:.8,mx:0},bo:{w:12,ab:7,di:0,oro:-1,c:0,sk:0,cu:2}},do_={oi:{r:9,eq:">",g:2.6},od:{r:8,eq:"<",g:2.6},ot:{pt:0,mx:0,my:0,ri:.4},bo:{x:1,y:16,w:26,c:-3,ab:12,di:6,oro:-1}},
  CH={x:126,y:201,a:0,w:86,h:20,pa:0,ta:-.6},nc={u:0,v:-.62,a:0,r:25,ax:1.12},mu={oi:{x:-10,y:-4,r:8,mx:0,my:-.7,pt:.4,pb:.1,pa:-.25},od:{x:10,y:-4,r:7.2,mx:0,my:-.7,pt:.4,pb:.1,pa:.25},ot:{x:0,y:-15,r:4.6,mx:0,my:-.8,pt:.3,pb:.1},bo:{x:0,y:9,w:16,c:-3.4,sk:0,ab:1,di:0,oro:-1}};
 E.cf=f;if(f===0){E=pon(E,{c:{x:103,y:121,a:-.58,w:58,h:56},cr:{dy:-5,a:-.2},v1:[250,26,.5,1]});E.g=pon(E.g,do_);E.br=1;E.ev=.4;return E}
 if(f<4){E.tr=[0,f>=1,f>=1,f>=2,f>=3];E.tk=[f>1?0:1,f>1?0:1,f>1?0:1,f>2?0:1,1];E.g=pon(E.g,su);E.v1[3]=f>1?0:1;E.v2[3]=f>2?0:1;E.pg=0;E=pon(E,{c:{x:114,y:114,a:-.2,w:47,h:66},WN:[30,f===3?48:60],aN:-1.3,mN:"abierta",WF:[214,f===3?60:70],aF:-.9,mF:"abierta",lF:[34,34],eF:1,KN:[202,140],AN:[214,f===3?186:176],fN:.6,cr:{dy:f===3?-4:0}});if(f===3){E.AN[1]=190;E.cv=.6;E.KF=[176,176];E.AF=[176,206]}E.ev=.1*(f%2?1:-1);
  E.despues=function(L){if(f>=2)rayas(L,140,f===2?120:194,f===2?50:44,f===2?68:62,10,0,TAU,BRO,f,3)};return E}
 if(f===4){E.tk=[0,0,0,0,0];E.v1=E.v2=null;E.cv=0;E.pg=0;E=pon(E,{c:{x:118,y:140,a:-.06,w:40,h:78,ta:.5},WN:[70,54],aN:-1.6,mN:"abierta",lN:[40,40],WF:[172,50],aF:-1.5,mF:"abierta",lF:[36,36],eF:1,KN:[176,176],AN:[186,206],fN:.9,KF:[150,190],AF:[140,208],fF:.8,cl:[112,34,.3]});E.g=pon(E.g,su);E.despues=function(L){rayas(L,118,58,-6,34,6,1.1,2.0,GEL,3,3)};return E}
 E.tk=[0,0,0,0,0];E.v1=E.v2=null;E.cv=0;E.sinL=1;E.sinB=1;E.es=0;E.g=pon(E.g,mu);E.c=pon(E.c,CH);E.n=nc;E.cr.r=24;var b=[0,0,0,0,0,1,-.6,.3,-.25,.1,0,0][f];E.c.w+=b*12;E.c.h-=b*6;E.c.y+=b*5;E.cl=f===5?[122,20,.6]:f===6?[128,66,2.2]:f===7?[126,176,.1]:f===8?[126,174,-.32]:[126,175,-.24];if(f===7){E.c.h-=5;E.c.y+=5;E.c.w+=7}
 if(f===5)E.g=pon(E.g,do_);if(f>=10){E.g.oi.mx=.7;E.g.oi.my=-.1;E.g.od.mx=.7;E.g.od.my=-.1;E.g.ot.mx=.8;E.g.ot.my=0}
 E.antes=function(L){[[-70,6,9],[-46,8,12],[60,7,10],[86,5,8],[34,8,11]].forEach(function(e,i){var X=126+e[0]*(f===5?.8:1.12),Y=216+(i%2)*2;L.ell(X,Y,e[2],e[1]*.42,GEL,function(x,y,A){return A.d>.7?1:luzN(A.nx,A.ny)>.2?4:2},{})})};
 E.despues=function(L){if(f===5){polvo(L,126,221,96,.2,9);[[-1.9,40],[-1.2,46],[-2.6,58],[-.5,60]].forEach(function(e,i){L.ell(126+cos(e[0])*e[1]*1.3,196+sin(e[0])*e[1],4-i*.4,4.6-i*.4,GEL,function(x,y,A){return luzN(A.nx,A.ny)>.1?4:2},{})})}if(f===6)polvo(L,126,222,108,.7,9);
  if(f>=9){var k=[.5,1.08,1][f-9],x=216,y=162;ven(L,x,y,62*k,46*k,.06,{C:BAZ,ic:null,z:[3,3]});if(k>.8){L.ln([x-20,y+16,x-20,y-8],MAD,2,{g:1});L.poly([x-19,y-9,x-2,y-7+(f===11?1:0),x+2,y-1,x-3,y+4,x-19,y+3],BLA,function(X,Y){return Y<y-3?3:2},{})[0];L.ell(x+15,y+5,8,8,GEL,function(X,Y,A){return A.d>.7?1:luzN(A.nx,A.ny)>.2?3:2},{});L.pts([x+12,y+3,x+12,y+4,x+18,y+3,x+18,y+4],BLA,3,{});L.ln([x+12,y+9,x+15,y+7.6,x+18,y+9],BLA,3,{})}}};return E};
var MAD=["#2b1016","#6b3a24","#a8683c"];
/* ═════════ 07 · FASE 2 · SE COPIÓ ═════════ tres reyes en un solo pellejo: el original furioso, la copia que se burla y la copia de la copia, que salió mal */
var NUX=["#12041a","#2a0b30","#4a1a4a","#7e3468","#b56088"];
var G2={a:{oi:{x:-13,y:-6,r:12,mx:.5,my:.25,pt:.34,pb:.06,pa:.42,pq:0},od:{x:14,y:-6,r:10.4,mx:.45,my:.25,pt:.32,pb:.06,pa:-.46,pq:0},ot:{x:2,y:-23,r:6.4,mx:.4,my:.3,pt:.2,pb:.1,pa:0,pq:0},bo:{x:2,y:9,w:41,c:-3,sk:1,ab:20,di:7,db:6,pi:2,oro:5,as:.1,hd:9,hb:7}},
 b:{oi:{x:-9,y:-3,r:7,eq:"^",g:2.2},od:{x:9.6,y:-3.6,r:6,eq:"^",g:2.2},ot:{x:1,y:-14.5,r:5,mx:.8,my:.3,pt:.3,pb:.1,pa:0,pq:0},bo:{x:1,y:4,w:27,c:2,sk:1,ab:13,di:6,le:1,as:0,hd:3.6}},
 c:{oi:{x:-5.4,y:-2.6,r:5.4,mx:-.5,my:-.3,pt:0,pb:0,pa:0},od:{x:6,y:-4.4,r:3.8,mx:.8,my:.5,pt:0,pb:0,pa:0},ot:{x:1.4,y:8.4,r:2.8,mx:0,my:0,pt:.1,pb:0,pa:0},bo:{x:-5,y:5,w:7,c:-1.4,sk:.6,ab:1}}};
function base2(w){return{w:w,tr:{x:112,y:156,a:.16,w:38,h:32,be:0,pa:0,ta:0,on:0,of:0},A:{x:160,y:108,a:.14,w:49,h:48,be:0,pa:.02,ta:.05,on:0,of:0},B:{x:68,y:64,a:-.24,w:32,h:33,be:0,pa:0,ta:.05,on:0,of:0},C:{x:214,y:38,a:.24,w:18.5,h:19.5,be:0,pa:0,ta:.05,on:0,of:0},
 nA:{u:.08,v:.02,r:35,a:0},nB:{u:.04,v:.02,r:22.5,a:0},nC:{u:0,v:.02,r:13,a:0},
 L1:[-.62,.6],K1:[62,172],P1:[28,206],f1:.34,L2:[.72,.62],K2:[188,164],P2:[198,206],f2:0,L3:[.1,.86],K3:[128,192],P3:[120,206],f3:.05,
 S1:[-.8,-.2],W1:[44,120],e1:-1,l1:[30,30],S2:[.72,.6],W2:[220,154],a2:-.74,m2:"garra",e2:-1,l2:[24,26],k2:1.1,
 es:{x:36,y:140,w:44,h:58,a:-.16,k:1},cA:{dx:0,dy:0,a:0},cB:{dx:0,dy:0,a:0},cC:{dx:0,dy:0,a:0},hi:0,ev:0,g:G2}}
function espinas(L,F,A,R,C,b){A.forEach(function(s){var p=F(s[0],s[1]);espina(L,p[0],p[1],s[2],s[3],s[5]||1,R,{cu:s[4],lz:1,C:C,b:b||0})})}
/* cable que sale del cuerpo: deja un tocón de pellejo en la lista U y regresa cómo pintarlo. H nace, K rodilla o codo, P termina */
function sale(U,H,K,r0,l){var a=at(K[1]-H[1],K[0]-H[0]);U.push([H[0]-cos(a)*6,H[1]-sin(a)*6,r0*1.35,H[0]+cos(a)*l*.5,H[1]+sin(a)*l*.5,r0*1.15,H[0]+cos(a)*l,H[1]+sin(a)*l,r0]);return{a:a,x:H[0]+cos(a)*l,y:H[1]+sin(a)*l,r:r0}}
function piernaC(L,o,K,P,a,r,b,k,he){var c=cos(o.a),s=sin(o.a);cable(L,[o.x-c*5,o.y-s*5,r+1.2,mz(o.x,K[0],.62),mz(o.y,K[1],.62)-2,r+.8,K[0],K[1],r,mz(K[0],P[0],.6),mz(K[1],P[1],.5),r*.88,P[0],P[1],r*.76],{b:b,so:[1,3,1]});pie(L,P[0],P[1],a,k,{b:b,he:he})}
/* recorta lo que quedaría detrás del puño */
function tapa(o){var c=cos(o.a),s=sin(o.a);return function(X,Y){return(X-o.x)*c+(Y-o.y)*s>-.6}}
/* dedos de navaja que abrazan una orilla: puntos a lo largo, hacia adentro n */
function ganchos(L,x,y,a,k,n){var M=mco(x,y,a,k||1);for(var i=0;i<(n||2);i++){var u=i*9.4-4.7*((n||2)-1),g=L.poly(M([u-3.6,-3,u-2.4,-4.6,u+2.4,-4.6,u+3.6,-3,u+3.4,8,u+1.8,10,u-1.8,10,u-3.4,8]),MET,function(X,Y){var q=M.inv(X,Y);return q[1]<-1.4?5:q[0]-u<-.6?4:q[0]-u<1.6?4:3},{so:[1,2,1]});var h=M([u,5.4]);L.rec(rd(h[0])-1,rd(h[1])-1,2,2,MET,0,{en:g})}}
function fase2(st,f,n){var L=new Lz(264,232),E=pose2(st,f,n);if(E.solo)return E.solo();var w=E.w,T=gota(E.tr),A=gota(E.A),Bb=gota(E.B),Cc=gota(E.C),g,p,q,c,U=[],h1,h2,h3,s2,R=E.R||GOX,RN=E.RN||NAN,N2_=E.RN2||NUX,RP=E.RP||PAX,sin_=E.sin||{};
 if(E.antes)E.antes(L,E);
 if(!sin_.L){h1=sale(U,T(E.L1[0],E.L1[1]),E.K1,9.4,15);h2=sale(U,T(E.L2[0],E.L2[1]),E.K2,9.4,16);h3=sale(U,T(E.L3[0],E.L3[1]),E.K3,7.6,8)}
 var B2;if(!sin_.B){p=A(E.S2[0],E.S2[1]);B2=brazoP(p,E.W2,E.l2[0],E.l2[1],E.e2,7.2,5.2);s2=sale(U,p,[B2[6],B2[7]],7.6,10)}
 /* pierna de allá y brazo del escudo */
 if(!sin_.L)piernaC(L,h3,E.K3,E.P3,E.f3,6.6,-1,.86);
 if(!sin_.E){p=T(E.S1[0],E.S1[1]);cable(L,brazoP(p,E.W1,E.l1[0],E.l1[1],E.e1,7,5.4),{b:-1})}
 /* espinas de atrás */
 var ev=E.ev,le=E.le==null?1:E.le;function ee(P){return P.map(function(s,i){return[s[0],s[1],s[2]+ev*(i%2?1:-.8),s[3]*le,s[4],s[5]]})}
 if(le>.25){if(!sin_.A)espinas(L,A,ee([[-.5,-.88,-2.0,18,2],[.24,-1,-1.35,18,-2],[.98,-.14,-.12,18,-3],[.9,.36,.4,15,2]]),R,RN,0);
 if(!sin_.Bb)espinas(L,Bb,ee([[-.98,.1,-3.0,15,2,.9],[-.74,.66,2.5,13,0,.9],[-.7,-.66,-2.35,13,1,.9]]),R,RN,0);
 if(!sin_.C)espinas(L,Cc,ee([[.98,.2,.1,10,0,.76],[.6,-.8,-1.0,9,0,.76]]),R,RN,0)}
 if(!sin_.L){piernaC(L,h1,E.K1,E.P1,E.f1,8,0,1);piernaC(L,h2,E.K2,E.P2,E.f2,8.6,0,1.1)}
 /* membrana: una sola piel estirada con agujeros */
 var a0=A(-.2,.7),b0=Bb(.06,.7),t0=T(-.5,-.5),t1=T(.3,-.5),c0=Cc(-.2,.72),a1=A(.62,-.62),M_=[sp(punt(GOT,T),2,1,5)];function hilo(P,Q,ca,r0,rm,r1){var d=Math.hypot(P[0]-Q[0],P[1]-Q[1]);rm*=mx(.45,mn(1.5,1.35-d/110));U.push([P[0],P[1],r0,mz(P[0],Q[0],.3),mz(P[1],Q[1],.3)+ca*.8,mz(r0,rm,.75),mz(P[0],Q[0],.5),mz(P[1],Q[1],.5)+ca,rm,mz(P[0],Q[0],.7),mz(P[1],Q[1],.7)+ca*.8,mz(r1,rm,.75),Q[0],Q[1],r1])}
 if(!sin_.A){M_.push(sp(punt(GOT,A),2,1,5));var nk=E.nk||1;U.push([t1[0],t1[1],28*nk,mz(t1[0],a0[0],.6),mz(t1[1],a0[1],.6),27*nk,a0[0],a0[1],30*nk])}
 if(!sin_.Bb){M_.push(sp(punt(GOT,Bb),2,1,5));U.push([t0[0],t0[1]+6,20,mz(t0[0],b0[0],.45)-4+E.hi,mz(t0[1],b0[1],.4),12,mz(t0[0],b0[0],.8)+E.hi*.5,mz(t0[1],b0[1],.8),10.6,b0[0],b0[1],16])}
 if(!sin_.C){M_.push(sp(punt(GOT,Cc),2,1,5));var nc=E.nk||1;U.push([a1[0],a1[1],13*nc,mz(a1[0],c0[0],.5),mz(a1[1],c0[1],.5)+2,4,c0[0],c0[1],9])}
 if(!sin_.A&&!sin_.Bb&&!E.sinH){hilo(Bb(.84,-.2),A(-.74,-.56),5+(E.ca||0),6,2.1,7);hilo(Bb(.74,.5),A(-.86,-.02),7+(E.ca||0),7,2.5,8)}
 g=gel(L,une(M_,U),R,{pl:1,so:[2,4,1],sua:3,um:.4});E.gel=g;
 if(!sin_.L){puno(L,h1.x,h1.y,h1.a,h1.r-.6,R,{});puno(L,h2.x,h2.y,h2.a,h2.r-.6,R,{})}
 /* por dentro comparten cableado */
 if(!E.sinD){p=T(.0,.25);dentro(L,[a0[0]-6,a0[1]-4,6,mz(a0[0],p[0],.5),mz(a0[1],p[1],.5)+6,6,p[0],p[1],6.4,mz(p[0],b0[0],.45)-3+E.hi,mz(p[1],b0[1],.42),5,b0[0]+1,b0[1]+2,4.4],R,g);if(h1){dentro(L,[p[0]+3,p[1],6,mz(p[0],h1.x,.5),mz(p[1],h1.y,.5)+3,5.6,h1.x+3,h1.y,5.6],R,g);dentro(L,[p[0],p[1]+3,5,mz(p[0],h2.x,.5),mz(p[1],h2.y,.5)+6,5.4,h2.x-3,h2.y,5.6],R,g)}}
 [[A,1,"A"],[Bb,.8,"Bb"]].forEach(function(e){if(sin_[e[2]])return;L.poly(luna(e[0],2.6,3.9,.9,.17*e[1]),R,3,{en:g});L.poly(luna(e[0],.1,1.7,.9,.2*e[1]),R,3,{en:g})});L.poly(luna(T,1.0,2.5,.9,.24),R,3,{en:g});
 if(!sin_.A)L.poly(luna(A,.3,1.0,.88,.08),R,4,{en:g});
 [[-.3,.0,3.4],[.1,-.5,2.4],[-.5,.4,2.2]].forEach(function(b,i){var u=md(i*.37+w/TAU,1),e=T(b[0],b[1]+.4-u*.9);burb(L,e[0],e[1],b[2]*(u<.15?u/.15:u>.85?(1-u)/.15:1),R,g)});
 [[A,"A"],[Bb,"Bb"]].forEach(function(e){if(sin_[e[1]])return;L.poly(gajo(e[0],-2.7,-2.2,.84,.93),R,5,{en:g});L.poly(gajo(e[0],-2.08,-1.96,.84,.93),R,5,{en:g})});
 if(E.medio)E.medio(L,A,Bb,Cc,T,E);
 /* caras y pedazos de corona */
 var oc={RN:RN,RN2:N2_,RP:RP,RX:E.RX,br:E.br,apa:E.apa};function cor(k,F,u,v,a,r,o){var z=E[k],q=z.abs||F(u,v);if(z.no)return;corona(L,q[0]+z.dx,q[1]+z.dy,z.abs?z.a:a+z.a,r,o)}
 if(!sin_.C&&!E.sinN){c=Cc(E.nC.u,E.nC.v);cara(L,{x:c[0],y:c[1],a:E.C.a+E.nC.a,r:E.nC.r,ax:.96},E.g.c,oc)}
 if(!sin_.Bb&&!E.sinN){c=Bb(E.nB.u,E.nB.v);cara(L,{x:c[0],y:c[1],a:E.B.a+E.nB.a,r:E.nB.r,ax:.95},E.g.b,oc)}
 if(!sin_.A&&!E.sinN){c=A(E.nA.u,E.nA.v);cara(L,{x:c[0],y:c[1],a:E.A.a+E.nA.a,r:E.nA.r,ax:.95},E.g.a,oc)}
 cor("cA",A,-.06,-.93,E.A.a+.1,26,{de:-1.5,ha:.35,al:[1.1,.9,1.3,.8,1.2,.75,1],GM:NAN});
 cor("cB",Bb,.0,-.92,E.B.a-.12,20,{de:-1.1,ha:1.5,gi:.35,GM:NAN,al:[1.2,1.0,1.4,.9,1.1,1,1]});
 cor("cC",Cc,.05,-.9,E.C.a+.15,13,{de:-.55,ha:.6,gi:.45,n:6,GM:NAN,al:[1.4,1.4,1.4,1.4,1.4,1.4]});
 if(E.bar)barraP(L,E.bar.F==="A"?A:T,E.bar.u0,E.bar.u1,E.bar.v0,E.bar.v1,E.bar.p,g,{co:E.bar.co});
 /* escudo y mano que araña */
 if(!sin_.E){var es=E.es;ven(L,es.x,es.y,es.w*es.k,es.h*es.k,es.a,{C:es.C||BNA,ic:"g",z:[5,3],so:[3,4,1]});q=mco(es.x,es.y,es.a,1)([es.w*es.k*.12,-es.h*es.k/2]);ganchos(L,q[0],q[1],es.a,1,2)}
 if(!sin_.B){cable(L,[s2.x-cos(s2.a)*3,s2.y-sin(s2.a)*3,7].concat(B2.slice(6)),{so:[1,3,1],cl:tapa(s2)});puno(L,s2.x,s2.y,s2.a,s2.r-.4,R,{});mano(L,E.W2[0],E.W2[1],E.a2,E.m2,1,E.k2,{})}
 if(E.despues)E.despues(L,A,Bb,Cc,T,E);
 neon(L,[[120,10,264,224]],RN,5,{co:.42});if(E.ras)rasga(L,E.ras,RN);
 return L}
/* ═════════ 07b · FASE 2 EN MOVIMIENTO ═════════ */
var D2={};
function gira2(E,a,p,dx,dy,ks){function g(q){return gira(q,p,a,dx,dy)}(ks||["tr","A","B","C","es"]).forEach(function(k){var z=E[k],q=g([z.x,z.y]);z.x=q[0];z.y=q[1];z.a+=a});["W1","W2","K1","K2","K3"].forEach(function(k){if(!ks||ks.indexOf(k)>=0)E[k]=g(E[k])});if(!ks||ks.indexOf("W2")>=0)E.a2+=a;return E}
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];E.g={a:pon(G2.a,{oi:{}}),b:pon(G2.b,{oi:{}}),c:pon(G2.c,{oi:{}})};return K?K(f,n,E,w):E}
/* ── reposo: cada cabeza respira a su tiempo; la chiquita se bambolea, la burlona se ríe a sacudidas y la grande resopla ── */
D2.idle=function(f,n,E,w){var s=sin(w),s1=sin(w-.9),s2=sin(w-1.9),b=[0,0,0,.6,1,.4,0,0,0,0,0,0][f],bc=[0,0,0,0,0,0,0,0,.6,1,.3,0][f];
 E.tr.h+=1.2*s;E.tr.w+=1.4*s;E.tr.y-=.8*s;E.A.x+=1.6*s1;E.A.y+=1.8*s1-1.2*s;E.A.a+=.02*s1;E.A.w+=1.4*s;E.A.h+=1.2*s;E.A.on=.8;E.A.of=-w;E.B.x+=2.6*s2;E.B.y+=1.6*sin(w-1.4)*1.2;E.B.a+=.05*s2;E.B.on=.6;E.B.of=-w;E.C.x+=2.8*sin(w-2.2);E.C.y+=2.2*sin(w*2-1.4)*.8;E.C.a+=.12*sin(w-2.6);E.hi=2*sin(w-1.4);E.ca=1.6*sin(w-2);
 E.nA.u+=.014*sin(w-1.6);E.nA.v+=.016*sin(w-1.4);E.nB.v+=.03*sin(w*3);E.nC.u+=.05*sin(w-2.8);E.cA.dy=.5*sin(w-2);E.cB.a=.05*sin(w-2.6);E.cC.a=.14*sin(w-3);E.ev=.07*sin(w-1.8);
 E.g.b.bo.ab=13+2.6*sin(w*3);E.g.a.bo.ab=20+2*sin(w-.4);E.g.a.bo.w=41+1*s;["oi","od"].forEach(function(k){E.g.a[k].pt=mz(E.g.a[k].pt,.68,b);E.g.a[k].pb=mz(.06,.34,b)});E.g.a.ot.pt=mz(.2,.62,bc);E.g.a.ot.pb=mz(.1,.4,bc);var m=[.5,.5,.5,.5,.5,.1,-.4,-.5,-.4,.2,.5,.5][f];E.g.a.oi.mx=E.g.a.od.mx=m;E.g.b.ot.mx=[.8,.8,.6,0,-.6,-.8,-.8,-.3,.4,.8,.8,.8][f];
 E.g.c.oi.mx=-.6*sin(w*1);E.g.c.oi.my=.5*cos(w);E.g.c.od.mx=.6*cos(w*1);E.g.c.od.my=-.5*sin(w);
 E.W2[0]+=1.6*sin(w-1.2);E.W2[1]+=2.2*sin(w-1.2);E.a2+=.08*sin(w-1.7);E.m2={d:[[-.5+.1*sin(w-2),.75+.22*sin(w-2.2)],[.16+.1*sin(w-2.4),1.15+.22*sin(w-2.6)]],t:[1.5+.1*sin(w-2),-.1]};E.es.y+=1.4*s1;E.es.a+=.02*s2;E.K1[1]+=.8*s;E.K2[1]+=.8*s;return E};
/* pie que camina: apoya hacia atrás y se alza al frente. u 0..1 → [dx,dy,giro] */
function paso(u,am,al){u=md(u,1);if(u<.55){var t=u/.55;return[mz(am,-am,t),0,mx(0,t-.72)*1.2]}t=(u-.55)/.45;return[mz(-am,am,io_(t)),-sin(t*PI)*al,mz(.42,-.3,t)]}
function io_(t){return t*t*(3-2*t)}
/* ── avanza: galope torcido de tres patas; las cabezas van jalando para lados distintos ── */
D2.run=function(f,n,E,w){var u=f/n,a=paso(u,22,18),b=paso(u+.5,22,18),c=paso(u+.28,14,12),s=sin(w*2),k=sin(w*2-1);E.P1=[44+a[0],206+a[1]];E.f1=.1+a[2];E.P2=[184+b[0],206+b[1]];E.f2=b[2];E.P3=[122+c[0],204+c[1]];E.f3=c[2];E.K1=[66+a[0]*.5+6,168+a[1]*.55];E.K2=[186+b[0]*.55+6,162+b[1]*.6];E.K3=[132+c[0]*.4,188+c[1]*.4];
 E.tr.y+=-3*s+1;E.tr.a+=.04*sin(w);E.tr.h+=2*s;E.tr.w-=1.6*s;E.A.x+=5+2.4*sin(w*2-.8);E.A.y+=4-4.4*sin(w*2-.7);E.A.a+=.08+.04*k;E.A.h+=2.2*sin(w*2-.5);E.A.w-=1.8*sin(w*2-.5);E.B.x+=-6+4*sin(w-1.4);E.B.y+=5-5*sin(w*2-1.6);E.B.a+=-.14+.1*sin(w-1.6);E.C.x+=-6+4*sin(w*2-2.4);E.C.y+=3-5*sin(w*2-2.1);E.C.a+=-.3+.24*sin(w*2-2.7);E.hi=-6+3*sin(w-1.2);E.ca=3*sin(w*2-1.6);
 E.cA.dy=-2*mx(0,sin(w*2-1.9));E.cB.dy=-3*mx(0,sin(w*2-2.4));E.cB.a=.1*sin(w*2-2.4);E.cC.dy=-4*mx(0,sin(w*2-3));E.cC.a=.25*sin(w*2-3);E.ev=.16*sin(w*2-1.8);E.W2=[214+3*sin(w*2-1),144-5*sin(w*2-1.2)];E.a2=-.3+.16*sin(w*2-1.6);E.m2="abierta";E.es.x+=-2+2*sin(w-1);E.es.y+=2-4*sin(w*2-1.2);E.es.a+=.08*sin(w-1.4);
 E.g.a=pon(E.g.a,{oi:{mx:.8,my:.1},od:{mx:.7,my:.1}});E.g.a.bo.ab=19+3*s;E.g.b=pon(E.g.b,{bo:{ab:13+3*sin(w*2-1)}});E.g.c=pon(E.g.c,{oi:{mx:-.8*cos(w*2),my:.6*sin(w*2)},od:{mx:.8*cos(w*2),my:-.6*sin(w*2)},bo:{w:8,ab:6,c:0,di:0}});
 E.despues=function(L){if(f===0||f===1)polvo(L,206,224,24,f?.6:.15,4);if(f===6||f===7)polvo(L,66,224,24,f>6?.6:.15,4)};return E};
/* ── aviso: se encoge hacia atrás, las tres se aprietan y la mano se carga ── */
var T2={tr:{x:104,y:160,a:.02,w:42,h:28},A:{x:134,y:112,a:-.16,w:47,h:50},B:{x:60,y:84,a:-.42},C:{x:166,y:44,a:-.3},W2:[196,96],a2:-1.5,m2:"garra",l2:[34,34],K1:[56,172],K2:[182,158],es:{x:38,y:148,a:-.05},hi:-8,
 g:{a:{oi:{pt:.5,pb:.2,mx:.8,my:.1},od:{pt:.48,pb:.2,mx:.8,my:.1},ot:{pt:.3,mx:.8},bo:{ab:11,w:38,di:8,db:7,hd:6,hb:5,y:14,c:-2}},b:{oi:{eq:">",r:7.4},od:{eq:"<",r:6.4},bo:{ab:7,w:22,le:0,c:-1,y:7}},c:{oi:{mx:.6,my:0},od:{mx:.6,my:0},bo:{w:8,ab:1}}}};
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,T2,"o"],[3,T2]],f,{B:.9,C:1.2,cB:1,cC:1.3});if(f>2){var t=tiembla(f,1.8);E.A.x+=t[0];E.A.y+=t[1];E.B.x-=t[1];E.B.y+=t[0];E.C.x+=t[1]*1.4;E.C.y-=t[0];E.W2[0]+=t[1];E.W2[1]+=t[0];E.ev=.14*(f%2?1:-1);E.br=f%2}
 E.despues=function(L){if(f>=2)carga(L,E.W2[0]+4,E.W2[1]-34,36,f<4?f/8:(f-4)/4,NAN,9,1)};return E};
/* ── ataque: el original se avienta con la boca y la garra; las copias llegan tarde ── */
var A2={tr:{x:122,y:158,a:.3,w:40,h:31},A:{x:186,y:122,a:.3,w:54,h:44},B:{x:62,y:60,a:-.5,w:30,h:35},C:{x:216,y:44,a:.5},W2:[214,176],a2:.2,m2:"garra",l2:[26,26],e2:-1,k2:1.24,K1:[66,178],P1:[24,207],f1:.5,K2:[204,176],es:{x:38,y:146,a:-.34},hi:6,ca:-3,nA:{u:.12,r:36},
 g:{a:{oi:{pt:.12,pa:.4,mx:.7,my:.4,r:12.6},od:{pt:.12,pa:-.44,mx:.6,my:.4,r:11},ot:{pt:0,mx:.6},bo:{y:6,w:45,ab:29,di:7,db:6,hd:11,hb:9,le:1,c:-2}},b:{oi:{eq:"^"},bo:{ab:16,w:28}},c:{oi:{mx:0,my:-.6},od:{mx:0,my:-.6},bo:{w:10,ab:8,di:0,c:0,cu:2,y:6,x:-1},ot:{r:.01}}}};
D2.ata=function(f,n,E,w){var X=pon(T2,{tr:{x:100},A:{x:126,y:114,a:-.24},W2:[186,84],a2:-1.7});var M2=pon(entre(E,X,A2,.34),{W2:[222,86],a2:.05,m2:"abierta"}),M3=pon(entre(E,X,A2,.8),{W2:[232,136],a2:.5});E=anima(E,[[-1,{}],[1.8,X,"o"],[2.4,X],[3,M2,"i"],[4,M3],[4.8,A2,"o"],[6.6,A2],[9,entre(E,{},A2,.28),"io"],[11.6,{},"io"]],f,{B:1.2,C:1.6,cB:1.3,cC:1.7,es:.6});
 if(f===5){E.A.x+=3}if(f===5||f===6)E.ev=f===5?-.2:.14;E.br=f>=4&&f<=6;
 E.despues=function(L,A,Bb,Cc,T,E){if(f===3)barrido(L,[190,34,1,212,38,4,232,54,7,240,72,7],NAN,{sb:1});if(f===4)barrido(L,[214,50,1,240,70,6,250,96,9,250,124,9],NAN,{sb:1});if(f===5||f===6){destello(L,250,206,f===5?30:20,f===5?24:16,8,3,NAN);var e=A(1.0,.1);rayas(L,e[0]-2,e[1]-6,f===5?8:14,f===5?30:28,5,-.9,.5,NAN,2,4)}if(f===5||f===6||f===7)polvo(L,206,224,40,[.1,.45,.8][f-5],6)};return E};
/* ── segundo ataque: clava la garra en el piso y los cables brotan del otro lado ── */
function brote(L,x,h,a,k,b,R){/* cable que revienta el piso y termina en conector */if(h<4)return;var c=cos(a),s=sin(a);L.poly([x-11*k,224,x-6*k,218,x+1,221,x+7*k,217,x+12*k,224],POL,2,{});cable(L,[x,226,7*k,x+c*h*.4-s*6,224+s*h*.4,6.4*k,x+c*h*.78+s*7,224+s*h*.78,5.6*k,x+c*h,224+s*h,5*k],{b:b,R:R||CAB,cl:function(X,Y){return Y<224.5}});var tx=x+c*h,ty=224+s*h;usb(L,tx,ty,at(h*.22*s,h*.22*c-s*7),1.25*k,{b:b,C:NAN,lz:1});L.poly([x-9*k,225,x-5*k,221,x,224,x+5*k,220,x+10*k,225],POL,1,{})}
D2.atb=function(f,n,E,w){var A={A:{x:150,y:98,a:.0,h:52,w:46},tr:{x:108,y:154},W2:[208,60],a2:-1.2,m2:"plana",l2:[40,40],B:{x:62,y:74,a:-.36},g:{a:{oi:{pt:.42,my:.6},od:{pt:.4,my:.6},bo:{ab:12,w:38,di:8,db:7,hd:6,hb:5}}}},
  G={A:{x:152,y:120,a:.28,w:53,h:44},tr:{x:106,y:160,h:29,w:42},W2:[176,196],a2:1.5,m2:"plana",l2:[34,34],e2:1,B:{x:74,y:76,a:-.1},C:{x:206,y:52,a:.4},K2:[176,170],P2:[158,207],hi:3,g:{a:{oi:{pt:.06,mx:.9,my:.0},od:{pt:.06,mx:.9,my:.0},bo:{y:7,w:44,ab:25,hd:10,hb:8}},b:{bo:{ab:16}},c:{bo:{w:9,ab:7,c:0,cu:2}}}};
 E=anima(E,[[-1,{}],[1.8,A,"o"],[2.4,A],[3.2,entre(E,A,G,.5),"i"],[4,G,"o"],[7.4,G],[11.6,{},"io"]],f,{B:1,C:1.4,cB:1.1,cC:1.5});E.ev=[0,0,.1,-.2,-.3,.2,-.1,.06,0,0,0,0][f];
 E.antes=function(L){var h=[0,0,0,0,.2,1.08,1,.96,.8,.4,0,0][f];brote(L,230,h*92,-1.72,1,-1);brote(L,247,h*56,-1.44,.72,-1)};
 E.despues=function(L){var h=[0,0,0,0,.12,1.1,1,.94,.7,.3,0,0][f];if(f===3)barrido(L,[214,30,1,226,70,6,214,130,9,190,176,8],NAN);brote(L,210,h*66,-1.35,1.1,0);if(f>=4&&f<=8){borra(L,140,224,216,232);L.poly([160,222,166,214,176,218,186,213,194,222,186,226,168,226],POL,1,{});L.poly([164,222,168,217,176,220,185,216,190,222],POL,3,{li:-1})}if(f===4)destello(L,178,210,26,18,8,2,NAN);if(f===5){destello(L,232,206,34,30,9,5,NAN);rayas(L,230,190,34,58,7,-2.6,-.4,NAN,3,4)}if(f===5||f===6||f===7)polvo(L,226,224,40,[.1,.4,.8][f-5],6)};
 return E};
/* ── descarga: las tres se hacen una sola bola con la barra en la panza y vuelven a tronar ── */
D2.esp=function(f,n,E,w){var J={tr:{x:118,y:158,w:60,h:42,a:0},A:{x:150,y:112,a:.04,w:62,h:56},B:{x:92,y:92,a:-.1,w:42,h:42},C:{x:178,y:62,a:.1,w:24,h:24},W2:[232,110],a2:-.8,m2:"abierta",es:{x:34,y:128,a:-.3},K1:[56,174],K2:[196,168],hi:0,ca:0,nA:{r:34},nB:{u:-.16,v:-.12},
   g:{a:{oi:{pt:0,pa:0,my:.7,r:12.4},od:{pt:0,pa:0,my:.7,r:11},ot:{pt:0,my:.7},bo:{y:14,w:15,ab:7,c:0,di:0,db:0,oro:-1,cu:2}},b:{oi:{eq:">"},od:{eq:"<"},bo:{w:14,ab:5,c:0,di:0,le:0}},c:{oi:{my:.8,mx:0},od:{my:.8,mx:0}}}},
  P={A:{x:166,y:104,a:.2,w:46,h:52},B:{x:56,y:60,a:-.4},C:{x:222,y:40,a:.5},W2:[226,130],a2:-.6,m2:"abierta",g:{a:{oi:{pt:.05},od:{pt:.05},bo:{ab:28,y:6,w:44,hd:10,hb:9}},b:{bo:{ab:17}}}};
 E=anima(E,[[-1,{}],[1.2,T2,"o"],[3.4,J,"x"],[8.5,J],[9.4,P,"o"],[11.7,{},"io"]],f,{B:.4,C:.7});
 if(f>=3&&f<=8){var t=tiembla(f,1.7),u=(f-4)/5*TAU;E.tr.w+=2*sin(u);E.A.w+=2*sin(u-.6);E.A.x+=t[0];E.B.x-=t[0];E.C.y+=t[1];E.ev=.14*(f%2?1:-1);E.br=f%2;E.bar={F:"T",u0:-.62,u1:.66,v0:-.02,v1:.4,p:f===3?.12:[.3,.48,.64,.8,.97][f-4],co:f*2}}
 E.despues=function(L){if(f>=3&&f<=8)carga(L,128,122,134,f<4?.2:(f-4)/5,NAN,13,2,1);if(f===9){destello(L,130,122,130,112,13,5,NAN,{sb:1});rayas(L,130,122,92,126,12,0,TAU,NAN,4,4)}if(f===10||f===11)onda(L,120,216,120,f===10?.55:.9,NAN,.2)};return E};
/* ── cansado: tres pantallas azules trabadas en dos cuadros ── */
D2.tired=function(f,n,E,w){var b=[0,1,0,1,0,1,0,1,0,1][f],P={tr:{x:114,y:170,a:.02,w:52,h:28},A:{x:158,y:146,a:.34,w:50,h:42},B:{x:70,y:126,a:-.7,w:34,h:30},C:{x:212,y:112,a:1.3},K1:[54,184],P1:[36,208],f1:.1,K2:[196,186],P2:[204,208],W2:[226,190],a2:1.2,m2:"floja",e2:-1,es:{x:30,y:172,a:-.5},hi:-10,ca:10,cA:{a:.3,dx:4,dy:2},cB:{a:-.3,dy:2},cC:{a:.4},
   g:{a:{oi:{eq:"x",r:9,g:2.6,R:NEB,t:3},od:{eq:"x",r:8,g:2.6,R:NEB,t:3},ot:{eq:"-",r:5.6,g:2},bo:{x:2,y:16,w:26,c:-5,ab:1,di:0,db:0,oro:-1}},b:{oi:{eq:"x",r:6,g:2,R:NEB,t:3},od:{eq:"x",r:5.4,g:2,R:NEB,t:3},ot:{eq:"-",r:4,g:1.8},bo:{y:10,w:16,c:-3,ab:1,le:0,di:0}},c:{oi:{eq:"x",r:4,g:1.6,R:NEB,t:3},od:{eq:"x",r:3.2,g:1.6,R:NEB,t:3},ot:{r:.01},bo:{x:0,w:7,c:-1.6,ab:1}}}};
 E=pon(E,P);if(b){E.A.y+=2;E.A.h-=2;E.B.y+=2;E.C.y+=2;E.C.a+=.08;E.W2[1]+=2;E.a2+=.1;E.g.a.bo.ab=5;E.g.a.bo.w=20;E.ev=.08;E.es.a-=.03}azul(E);E.apa=f===4||f===9;E.ras=f===4?[[104,124,8],[150,164,-9]]:f===5?[[132,142,-6]]:f===9?[[116,130,-8],[176,192,9]]:null;return E};
/* ── golpe ── */
D2.hit=function(f,n,E,w){var A={tr:{x:102,a:.04},A:{x:140,y:112,a:-.2,w:54,h:42},B:{x:46,y:74,a:-.6},C:{x:186,y:42,a:-.4},W2:[210,122],a2:-1.2,m2:"abierta",es:{x:34,y:130,a:-.4},hi:-8,cA:{dy:-7,a:-.3},cB:{dy:-6},cC:{dy:-5,a:.5},g:{a:{oi:{eq:">",r:9.6,g:2.8},od:{eq:"<",r:8.6,g:2.8},bo:{ab:13,w:32,c:-4,y:14}},b:{oi:{eq:">",r:6.4},od:{eq:"<",r:5.6},bo:{ab:9,w:18,le:0,c:-2,y:7}},c:{oi:{mx:0,my:0,r:6},od:{mx:0,my:0},bo:{w:9,ab:7,c:0,cu:2}}}};
 E=anima(E,[[0,A],[1,entre(E,A,{A:{w:44,h:52}},.4),"o"],[2.2,{A:{x:166,y:104,a:.24}},"io"],[3.8,{},"io"]],f,{B:.5,C:.8});if(f<2){E.g=pon(E.g,A.g);E.br=!f}E.ev=[.5,-.4,.2,0][f];E.ras=f===0?[[84,98,6],[136,146,-7]]:null;E.despues=function(L,A){if(f<2){var p=A(.8,-.1);rayas(L,p[0],p[1],f?22:14,f?38:36,6,-1.0,1.0,BLA,4,3)}};return E};
/* ── burla: se pelean la corona. La copia se la quita al original y la chiquita se muere de risa ── */
D2.burla=function(f,n,E,w){var q=[[-1,{}],[2,{A:{a:.0,x:154,y:106},B:{x:92,y:58,a:.3},hi:10},"io"],[4,{A:{a:-.24,x:152,y:110},B:{x:62,y:60,a:-.3},hi:-4},"x"],[8.6,{A:{a:-.28,x:150,y:110},B:{x:60,y:62,a:-.24},hi:-4}],[11.6,{},"io"]];E=anima(E,q,f,{C:.6});var r=f>=4&&f<=8,s=sin(f*2.1);
 if(f>=3&&f<=9){E.g.a=pon(E.g.a,{oi:{mx:-.8,my:-.5,pt:.2},od:{mx:-.9,my:-.5,pt:.2},ot:{mx:-.9,my:-.4},bo:{ab:22+3*s}});E.cA.no=f>2&&f<9;if(r){E.B.y+=3*s;E.g.b.bo.ab=15+3*s;E.C.y+=3*sin(f*2.1+1);E.C.a+=.2*s;E.g.c=pon(E.g.c,{oi:{eq:"^",r:5,g:1.7},od:{eq:"^",r:4,g:1.7},bo:{x:0,w:10,ab:7,c:1,di:0,le:1}});E.W2=[226+3*s,122-7*s];E.a2=-1.5+.16*s;E.l2=[26,28];E.m2="puno"}}
 E.despues=function(L,A,Bb,Cc,T,E){if(f>=3&&f<9){var c=Bb(.02,-.95),k=f===3?.5:f===8?.6:1,o=A(-.06,-.93),x=mz(o[0],c[0]-2,k),y=mz(o[1],c[1]-16,k)-(f===3||f===8?26:0);corona(L,x,mx(20,y),mz(E.A.a,E.B.a+.2+.16*s,k),24,{de:-1.5,ha:.35,al:[1.1,.9,1.3,.8,1.2,.75,1],GM:NAN})}};return E};
/* ── estreno: el trono truena, la gota se hincha, se parte en dos… y luego en tres ── */
function escena1(f1,mod){var K=D1._t;D1._t=function(f,n,E,w){return mod(E)};var L=fase1("_t",0,12);if(K)D1._t=K;else delete D1._t;return L}
D2.entra=function(f,n,E,w){var X=122,Y=128;
 if(f<4){E.solo=function(){return escena1(0,function(E){var t=tiembla(f*3+1,f*1.5);E.c.x+=t[0]+f*2;E.c.y+=t[1];E.c.w+=f*4;E.c.h+=f*1;E.c.a+=f*.07;E.pg=f<2?1:0;E.R=f>=2?(f%2?GOX:GEL):GEL;E.RN=f>=2?NAN:NEO;E.br=f%2;E.ev=.2*(f%2?1:-1);E.v1[3]=[1,1,.5,0][f];E.v2[3]=[1,1,.6,0][f];E.tr=[0,f>1,f>0,0,0];E.tk=[f>2?0:1,f>2?.6:1,1,1,1];E.ta=[.02*f,-.05*f,.04*f,-.03*f,0];E.ty=[0,0,-f*2,0,0];if(f>1){E.WN=[34,f===3?46:56];E.aN=-1.2;E.mN="abierta";E.WF=[216,f===3?58:70];E.aF=-.8;E.mF="abierta";E.lF=[34,34];E.eF=1}
   E.g=pon(E.g,f<1?{oi:{pt:.1,pa:.3},od:{pt:.1,pa:-.3},ot:{pt:0}}:{oi:{pt:.1,pa:.42,r:12.4,mx:.2},od:{pt:.1,pa:-.46,r:10.8,mx:.2},ot:{pt:0},bo:{ab:10+f*3,w:36,di:7,db:6,pi:2,c:-2,y:12}});E.ras=[null,[[96,106,5]],[[70,84,-7],[130,142,8]],[[52,66,9],[104,118,-10],[166,178,8]]][f];E.despues=function(L,F){var c=F(0,0);if(f>0)rayas(L,c[0],c[1],70+f*4,88+f*8,10,0,TAU,f>1?NAN:NEO,f,3)};return E})};return E}
 var k=[0,0,0,0,.0,.24,.55,1.12,.94,1.05,.98,1.02,1,1][f],kc=[0,0,0,0,0,0,0,0,.2,1.3,.86,1.08,.98,1][f],kl=[0,0,0,0,.0,.5,.8,1.1,1,1,1,1,1,1][f],Z=E;
 function jn(z,x,y,w_,h_,a,t){z.x=mz(x,z.x,t);z.y=mz(y,z.y,t);z.w=mz(w_,z.w,mn(1,t));z.h=mz(h_,z.h,mn(1,t));z.a=mz(a,z.a,t)}
 jn(E.A,X+10,Y-4,52,52,.1,k);jn(E.B,X-10,Y-6,46,48,-.1,k);jn(E.tr,X,Y+22,54,40,.05,k);var c0=[E.A.x+20,E.A.y-32];jn(E.C,c0[0],c0[1],10,10,.6,kc);
 E.sin={C:f<8,L:f<5,B:f<6,E:f<9,A:0,Bb:0};E.sinH=f<6;E.sinD=f<6;E.le=[0,0,0,0,0,0,.5,1.2,1,1,1,1,1,1][f];E.hi=[0,0,0,0,0,0,-6,-10,4,-3,2,0,0,0][f];
 E.K1=[mz(96,E.K1[0],kl),mz(190,E.K1[1],kl)];E.K2=[mz(150,E.K2[0],kl),mz(190,E.K2[1],kl)];E.P1=[mz(90,E.P1[0],kl),206-(f===5?14:0)];E.P2=[mz(150,E.P2[0],kl),206-(f===5?10:0)];E.P3=[120,206];E.es.k=[0,0,0,0,0,0,0,0,0,.5,1.1,1,1,1][f];E.es.k=E.es.k||1;
 if(f<7){E.nA.r=mz(30,35,k);E.nB.r=mz(28,22.5,k)}if(f===4){E.nA.u=.02;E.nB.u=-.1}
 E.cA.no=f<8;E.cB.no=f<8;E.cC.no=f<10;if(f===8){E.cA.dy=-26;E.cB.dy=-18;E.cA.a=.5;E.cB.a=-.4}if(f===10)E.cC.dy=-16;if(f===6||f===7){E.W2=[206,f===6?96:86];E.a2=-1.1;E.m2="abierta";E.l2=[32,32]}
 var gr={oi:{pt:.05,pa:.3,r:12.6},od:{pt:.05,pa:-.3,r:11},ot:{pt:0},bo:{ab:26,y:6,w:42,hd:10,hb:8}};if(f<9)E.g.a=pon(E.g.a,gr);if(f<7)E.g.b={oi:{x:-9,y:-3,r:8,mx:.4,my:0,pt:0,pb:0,pa:0},od:{x:9,y:-3,r:7,mx:.3,my:0,pt:0,pb:0,pa:0},ot:{x:1,y:-14,r:5,mx:.3,my:0,pt:0,pb:0},bo:{x:0,y:12,w:12,ab:8,c:0,di:0,cu:2}};if(f===11||f===12)E.g.a=pon(E.g.a,{bo:{ab:25,y:7,w:43}});E.br=f<8&&f%2===0;E.ev=[0,0,0,0,0,0,.3,-.3,.2,-.15,.1,0,0,0][f];
 E.ras=f===4?[[70,84,10],[120,132,-12],[170,182,8]]:f===6?[[92,102,-7]]:null;
 E.antes=function(L){if(f===4)destello(L,X,Y,126,108,13,3,NAN);if(f===7)destello(L,128,110,130,104,14,6,NAN)};
 E.despues=function(L,A,Bb,Cc,T,E){if(f===4){[[-2.4,96,BVI,"l"],[-.7,100,BRO,"x"],[.4,98,BAZ,"a"],[2.8,98,BNA,"x"],[-1.5,88,BVI,"l"]].forEach(function(e,i){ven(L,X+cos(e[0])*e[1],Y+sin(e[0])*e[1]*.85,34,27,e[0],{C:e[2],ic:e[3],z:[-3,2]})})}if(f===5||f===6)[[-2.5,112,BVI,"l"],[-.5,116,BRO,"x"],[.3,112,BAZ,"a"]].forEach(function(e,i){var d=e[1]+(f-5)*8;ven(L,mx(14,mn(250,X+cos(e[0])*d)),Y+sin(e[0])*d*.8+(f-5)*14,f===5?26:18,f===5?20:14,e[0]+f*.5,{C:e[2],ic:e[3]})});if(f===5||f===7)polvo(L,X,224,90,f===5?.15:.6,8);if(f===9){var c=Cc(0,0);rayas(L,c[0],c[1],24,36,8,0,TAU,NAN,3,4)}if(f===7)rayas(L,128,120,104,132,12,-PI,0,NAN,3,4);if(f===8){brillo(L,150,30,8);brillo(L,62,22,6)}};return E};
/* ── derrota: se desinflan una por una; el charco se queda con las tres caras y una sola corona ── */
D2.ko=function(f,n,E,w){var do_={a:{oi:{eq:">",r:9.6,g:2.8},od:{eq:"<",r:8.6,g:2.8},bo:{ab:13,w:32,c:-4,y:14}},b:{oi:{eq:">",r:6.4},od:{eq:"<",r:5.6},bo:{ab:9,w:18,le:0,c:-2,y:7}},c:{oi:{mx:0,my:0,r:6},od:{mx:0,my:0},bo:{w:9,ab:7,c:0,cu:2}}},
  tr_={a:{oi:{pt:.42,pa:-.26,my:-.2,mx:0,r:10},od:{pt:.42,pa:.26,my:-.2,mx:0,r:9},ot:{pt:.4,my:-.3},bo:{y:14,w:18,c:-4,ab:1,di:0,db:0,oro:-1}},b:{oi:{eq:"-",r:6},od:{eq:"-",r:5.4},ot:{pt:.6,pb:.3},bo:{y:9,w:12,c:-2.4,ab:1,le:0,di:0}},c:{oi:{pt:.4,my:.2,mx:0},od:{pt:.4,my:.2,mx:0},bo:{x:0,w:7,c:-1.4,ab:1}}},
  F1={tr:{x:104,y:160,a:.04},A:{x:142,y:112,a:-.2,w:54,h:43},B:{x:50,y:74,a:-.6},C:{x:190,y:44,a:-.4},W2:[210,122],a2:-1.2,m2:"abierta",hi:-8,g:do_},
  F2={tr:{x:112,y:168,w:52,h:30,a:0},A:{x:150,y:130,a:.1,w:50,h:46},B:{x:64,y:120,a:-.9,w:28,h:27},C:{x:206,y:84,a:.9,w:16,h:17},W2:[214,170],a2:.8,m2:"floja",K1:[54,184],K2:[194,186],es:{x:28,y:160,a:-.8},hi:-12,g:do_},
  F3={tr:{x:124,y:200,w:96,h:20,a:0},A:{x:150,y:184,a:.06,w:40,h:32},B:{x:72,y:198,a:-.2,w:28,h:20},C:{x:212,y:202,a:.2,w:17,h:15},hi:0,ca:0,nA:{r:27,v:-.1},nB:{r:18,v:-.2},nC:{r:11.5,v:-.2},g:tr_};
 E=anima(E,[[0,F1],[1.6,entre(E,F1,F2,.3),"io"],[4,F2,"io"],[6,F3,"i"],[7,pon(F3,{A:{y:186,h:28,w:44}})],[8,F3],[11,F3]],f,{});E.g=f<2?pon(E.g,do_):f<5?pon(E.g,do_):pon(E.g,tr_);E.ev=[.5,-.3,.2,-.1,0,0,0,0,0,0,0,0][f];
 E.sin={L:f>=5,B:f>=5,E:f>=5,C:0,A:0,Bb:0};E.sinH=f>=5;E.sinD=f>=5;E.nk=f>=6?.42:f===5?.7:1;E.le=f<4?1:f===4?.6:0;E.cA.no=f>=2;E.cB.no=f>=4;E.cC.no=f>=6;if(f===0){E.cA.dy=-8;E.cB.dy=-6;E.cC.dy=-9}if(f===5)E.cC.dy=-8;
 E.despues=function(L,A,Bb,Cc,T,E){var o=A(-.04,-.9),y=[0,0,40,18,22,60,110,o[1]+1,o[1]-3,o[1]+1,o[1],o[1]][f],x=[0,0,150,154,156,154,152,o[0],o[0],o[0],o[0],o[0]][f],a=[0,0,-.4,.6,1.8,3.2,4.9,6.4,6.1,6.2,6.16,6.16][f];if(f>=2)corona(L,x,y,a,23,{GM:NAN});if(f===5||f===6){polvo(L,124,223,110,f===5?.25:.7,9)}if(f===3||f===4){var c=f===3?Bb(0,-1):Cc(0,-1);rayas(L,c[0],c[1],4,20,5,-2.4,-.6,GOX,3,4)}
  if(f>=9){var k=[.5,1.08,1][f-9];ven(L,34,150,50*k,40*k,-.08,{C:BRO,ic:"g",z:[-3,3]})}};return E};
/* ═════════ 08 · FASE 3 · SIN FORMATO ═════════ ya no hay célula: flor de espinas, boca vertical con dientes de circuito, colgada de sus tentáculos */
var PUA=["#091022","#10333c","#1a5f4c","#2fa35a","#7dea78","#eeffc4"],
 CAR=["#0e0622","#25123f","#40225f","#633a84","#9166ac","#cfb0dc"],         /* carne */
 GEV=["#07141f","#0f2e3e","#16514e","#228a5c","#6ee07c","#e2ffc0"],         /* pellejo podrido */
 CAX=["#0a081a","#1c1a40","#34386c","#5a6699","#93aec2"],                  /* forro de cable, fase 3 */
 CIR=["#3a2a1c","#8a6a34","#d8c27a","#f6f0c8","#fffff0"];                    /* diente de circuito */
/* PÚA: espina curva de dos planos con filo de neón, muescas y punta. x,y base · a rumbo · l largo · w ancho · cu curva */
function pua(L,x,y,a,l,w,cu,o){o=o||{};var M=mco(x,y,a,1),b=o.b||0,n=10,i,p=[],q=[],m=[];function ej(t){return[l*t,cu*t*t]}function an(t){return w*(1-Math.pow(t,1.35))*(t<.12?.72+t*2.3:1)}
 for(i=0;i<=n;i++){var t=i/n,e=ej(t),N=N2(l/n,cu*(2*t+1/n)/n),k=an(t);p.push(e[0]+N[1]*k,e[1]-N[0]*k);q.unshift(e[0]-N[1]*k,e[1]+N[0]*k);m.push(e[0],e[1])}
 var up=cos(a)*-.75+sin(a)*.55,li=-cos(a)*.75*1+sin(a)*.55,R=o.R||PUA,lu=luzN(sin(a),-cos(a))>0?1:-1,g;
 if(o.mu!==0)[[.34,1],[.52,-1]].forEach(function(z){var t=z[0],e=ej(t),k=an(t)*z[1],h=w*.62;L.poly(M([e[0]-h*.7,e[1]-k*.7,e[0]+h*.9,e[1]-k-h*.95*z[1],e[0]+h*.8,e[1]-k*.6]),R,(z[1]*lu>0?3:2)+b,{})});
 g=L.poly(M(p.concat(q)),R,function(X,Y){var c=M.inv(X,Y),t=c[0]/l,d=c[1]-cu*t*t,s=d<0?1:-1;if(t>.74)return(s*lu>0?5:4)+b;if(t<.1)return 1+b;return(s*lu>0?(t>.42?4:3):(t>.42?3:2)+(t<.24?-1:0))+b},{so:o.so});
 L.ln(M(m.slice(2,m.length-4)),R,1+mx(0,b),{en:g});return M(ej(1))}
/* TENTÁCULO: cable grueso que se apoya en su punta de conector */
function tenta(L,p,o){o=o||{};var n=p.length,T=cable(L,p,{b:o.b||0,so:o.so||[1,3,1],R:o.R||CAB,R2:o.R2,R2a:o.R2a,pa:5}),e=enTubo(T,T.L,0),q=enTubo(T,T.L-7,0),a=at(e[1]-q[1],e[0]-q[0]);usb(L,p[n-3],p[n-2],a,(p[n-1]*2)/8.4,{b:o.b||0,C:NVE,lz:1,so:[1,2,1]});return T}
/* BOCA VERTICAL. M marco (y a lo largo) · h medio largo · w medio ancho · ab abertura 0..1 */
function bocaV(L,M,h,w,ab_,o){o=o||{};var n=16,i,p=[],q=[],W=function(t){return mx(.6,w*ab_*Math.pow(mx(0,1-Math.pow(ab(t),2.3)),.8))+(o.as||0)*t},R=o.R||CAR;
 for(i=0;i<=n;i++){var t=i/n*2-1;p.push(W(t),t*h);q.unshift(-W(t),t*h)}
 /* labio: carne con pliegues que nacen de la boca */
 var lb=[];for(i=0;i<28;i++){t=i/28*TAU;var r=1+.05*sin(i*2.4+(o.f||0));lb.push(cos(t)*(w*mx(.35,ab_)+13)*r,sin(t)*(h+11)*r)}
 var gl=L.masa(sp(M(lb),2,1,4),R,function(x,y,A){var v=luzN(A.nx,A.ny),c=M.inv(x,y),z=at(c[1]/h,c[0]/(w*mx(.3,ab_)));if(A.e<1.7)return v>.1?4:1;var k=md(z*13/PI+.5,1);if(A.e>4&&k<.2)return 1;return v>.36&&A.e<9?4:v<-.5?1:v>-.05?3:2},{rr:12,so:[2,4,1]});
 if(ab_<.08){L.ln(M(p),BOC,0,{sp:1,g:2,gx:1});return gl}
 var g=L.poly(M(p.concat(q)),BOC,0,{lr:o.RL||NVE,li:1});
 /* garganta: hexágonos que se van para adentro hasta el núcleo rosa */
 [[.8,.82,1],[.56,.58,0],[.42,.44,2],[.22,.24,3],[.1,.12,4]].forEach(function(z,k){var H=[];for(i=0;i<6;i++){t=i/6*TAU+PI/2;H.push(cos(t)*w*ab_*z[0]*1.1+(o.dx||0)*(1-z[0]),sin(t)*h*z[1])}L.poly(M(H),k>1?NEO:BOC,k>1?[0,0,1,2,4][k]:z[2],{en:g})});
 if(o.fi)L.f(function(X,Y){var c=M.inv(X,Y);return c[1]>h*(1-2*o.fi)},[-999,-999,999,999],BVE,function(X,Y){var c=M.inv(X,Y),l=h*(1-2*o.fi);return c[1]<l+2.6?3:md(c[1]+(o.fr||0)*1.4,8)<1.6?1:c[0]<-w*ab_*.3?3:2},{en:g});
 /* dientes de circuito: pista de cobre y puntito de soldadura */
 var N=o.n||6;[1,-1].forEach(function(s){for(i=0;i<N;i++){var t0=(i+.12+(s<0?.5:0))/(N+.5)*2-1,t1=t0+1.62/(N+.5),tm=(t0+t1)/2,l=mn(W(tm)*1.02,w*.92)*(.8+.3*hh(i,s+2,4)),x0=W(tm)*s;if(l<2)continue;var P=[W(t0)*s+s*1.5,t0*h,W(t1)*s+s*1.5,t1*h,x0-s*l*.55,(tm+.1/N)*h+1.6,x0-s*l,tm*h+(o.pu||0),x0-s*l*.55,(tm-.1/N)*h-2.2];
   var d=L.poly(M(P),CIR,function(X,Y){var c=M.inv(X,Y);return c[1]<tm*h-.4?3:2},{en:g});L.ln(M([W(tm)*s-s*1,tm*h,x0-s*l*.5,tm*h]),BVE,1,{en:g});var e=M([x0-s*l*.2,tm*h]);if(l>7)L.rec(rd(e[0])-1,rd(e[1])-1,2,2,ORO,3,{en:g})}});
 return g}
/* pixeles que se desprenden: cuadros parejos que suben y se achican. L0 lista [x,y,rumbo] · t 0..1 */
function migas(L,x,y,a,t,n,se,R,al){for(var i=0;i<n;i++){var u=md(t+i/n+hh(i,se,3)*.3,1),d=u*(al||34),z=u<.3?4:u<.6?3:u<.85?2:1,X=x+cos(a+(hh(i,se,1)-.5)*.9)*d,Y=y+sin(a+(hh(i,se,2)-.5)*.9)*d-u*u*6;L.rec(rd(X/2)*2,rd(Y/2)*2,z,z,R,u<.35?4:u<.7?3:2,{fx:u>.5?1:0,li:-1})}}
var G3={e1:{r:13.4,mx:.4,my:.3,pt:.24,pb:.06,pa:.34,pu:.2},e2:{r:10.6,mx:.1,my:.35,pt:.24,pb:.06,pa:-.42,pu:.22},e3:{r:7,mx:.6,my:-.2,pt:.12,pb:.08,pa:.1,pu:.24}};
/* púas: [rumbo, largo, ancho, curva] atrás (varas largas) y adelante (pétalos anchos) */
var P3A=[[-2.86,56,9,10],[-2.4,58,10,-9],[-1.98,50,8.6,8],[-1.44,62,10,-10],[-1.0,72,10,9],[-.52,52,9,-8],[-.1,66,9.6,8],[.5,48,9,9],[2.74,50,9,-9]],
 P3B=[[-2.7,42,14,-9],[-2.3,34,12,8],[-1.72,34,12,-6],[-1.24,46,14,8],[-.74,40,13.6,-7],[-.28,46,14,8],[.2,36,13,8],[.74,34,12.6,8],[2.36,32,12.6,-7],[2.96,38,13.4,8]];
/* cola de alacrán: cable que engorda a media espalda y termina en conector con púa */
function aguijon(L,t,o){o=o||{};var r=[9,10,9,7.4,5.6],p=[],k;for(k=0;k<t.length;k++)p.push(t[k][0],t[k][1],r[k]);var T=cable(L,p,{R:o.R||CAX,R2:o.R2||NVE,R2a:[.8,.86],so:[1,3,1],b:o.b||0,cl:o.cl}),e=enTubo(T,T.L,0),q=enTubo(T,T.L-7,0),a=at(e[1]-q[1],e[0]-q[0]),c=cos(a),s=sin(a);if(o.sp)return a;pua(L,e[0]+c*13,e[1]+s*13,a,25,7.4,7,{mu:0,R:o.RP});usb(L,e[0],e[1],a,1.5,{C:o.R2||NVE,lz:1,so:[1,2,1],G:o.R||CAX});return a}
function base3(w){return{w:w,c:{x:152,y:98,a:.2,k:1,ax:.9},ab:.8,bo:{h:45,w:25,dx:4,dy:0},ex:1,gi:0,pe:0,ej:-2.7,g:G3,
 e1:[-37,-18],e2:[36,-13],e3:[-31,25],cr:{x:-40,y:-42,a:-.78,r:22,dx:0,dy:0},
 T:[[[120,136],[78,112],[38,142],[17,200]],[[166,138],[212,118],[238,154],[230,200]],[[140,142],[134,168],[148,186],[136,202]],[[126,144],[92,138],[66,166],[58,208]],[[156,146],[190,144],[206,176],[190,208]]],
 co:[[114,134],[64,124],[24,92],[22,48],[50,26]],hi:0,cg:1,le:0,fa:1}}
function fase3(st,f,n){var L=new Lz(264,232),E=pose3(st,f,n);if(E.solo)return E.solo();var w=E.w,q=E.c,M=mco(q.x,q.y,q.a,q.k),c,i,j,g,t,r,pt=[],dX=q.x-152,dY=q.y-98,RP_=E.RP||PUA,RC_=E.RCA||CAR,RX_=E.RCX||CAX,RN=E.RN||NVE,no=E.no||{};
 if(E.antes)E.antes(L,E);
 function P(x,y){return M([x*q.ax,y])}
 function rad(a,d){return P(cos(a)*d,sin(a)*d)}
 var W4=[1,.5,.1,0],W5=[1,.8,.55,.4,.35];
 function ten(t,b,r0,r1,i){var p=[],m=t.length;for(var k=0;k<m;k++)p.push(t[k][0]+dX*W4[k],t[k][1]+dY*W4[k],mz(r0,r1,Math.pow(k/(m-1),.85)));tenta(L,p,{b:b,R:RX_,R2:RN,R2a:[.84,.9]})}
 if(!no.T){ten(E.T[0],-1,7.6,3.8);ten(E.T[1],-1,7.6,3.8);ten(E.T[2],-1,6.6,3.6)}
 if(!no.co)aguijon(L,E.co.map(function(e,k){return[e[0]+dX*W5[k],e[1]+dY*W5[k]]}),{R:RX_,R2:RN,RP:RP_,cl:E.coC,sp:E.coS});
 /* púas de atrás. pe: qué tan peinadas hacia el rumbo ej */
 function corola(PL,d,op,k0){PL.forEach(function(e,i){var a=e[0]+E.gi,b=rad(a,d*(E.dp||1)),r=q.a+at(sin(a),cos(a)*q.ax);r+=(md(E.ej-r+PI,TAU)-PI)*E.pe*(.8+.4*hh(i,3,k0));op.R=RP_;pt.push(pua(L,b[0],b[1],r,e[1]*E.ex*(1-.14*cos(a)),e[2]*mn(1,.4+.6*E.ex),e[3]+3*sin(w+i*1.3+k0)+(E.cp||0),op))})}
 if(E.ex>.12)corola(P3A,28,{b:-1},0);
 /* pellejo que cuelga y su cablería: lo que quedó de la célula */
 if(!no.cg){[[-30,40,2.6,0],[-16,58,2.8,1],[-3,46,2.4,2],[10,64,2.8,3],[24,42,2.4,4]].forEach(function(e,i){var x=138+e[0]+dX,y=138+dY,s=sin(w-e[3]*.7)*3+E.hi*8,l=e[1]*E.cg;l=mn(l,218-y);if(l<8)return;var p=[x,y,e[2]+.6,x+s*.3,y+l*.45,e[2],x+s*1.1+(i%2?3:-3),y+l*.78,e[2]-.2,x+s*2,y+l,e[2]-.4];L.tubo(p,RX_,function(X,Y,A){return md(A.s,6)<1.2?1:luzN(A.nx,A.ny)>.1?3:2},{});L.poly(mco(p[9],p[10],at(p[10]-p[7],p[9]-p[6]),1)([-1,-2.6,5,-2.6,5,2.6,-1,2.6]),i%2?RN:MET,function(X,Y){return X<p[9]?4:3},{})})}
 if(E.fa){var fa=[],u;for(i=0;i<=8;i++){u=i/8;fa.push(mz(96,180,u)+dX,mz(120,124,u)-12*sin(u*PI)+dY)}for(i=12;i>=0;i--){u=i/12;fa.push(mz(90,186,u)+dX,dY+134+(i%2?20:3)*(.55+.6*hh(i,3,2))+12*sin(u*PI)+1.6*sin(w+i))}
 g=gel(L,sp(fa,2,1,4),E.RG||GEV,{pl:1,so:[2,4,1]});L.tono(function(X,Y){return Y>140+dY+6*sin(X*.2)},[90+dX,120+dY,190+dX,180+dY],1,{en:g})}
 if(!no.T){ten(E.T[3],0,9,4.4);ten(E.T[4],0,9,4.4)}
 /* corona encajada, luego pétalos de adelante */
 if(E.ex>.12)corola(P3B.slice(0,3),31,{so:[2,3,1]},1);
 if(!no.cr){c=P(E.cr.x,E.cr.y);corona(L,c[0]+E.cr.dx,c[1]+E.cr.dy,q.a+E.cr.a,E.cr.r*(E.cr.k||1),{GM:RN,sin:[4],al:[1.2,.8,1.35,.7,1.2,.9,1]})}
 if(E.ex>.12)corola(P3B.slice(3),31,{so:[2,3,1]},4);
 if(!no.ca){
 /* carne: abraza la boca y los tres ojos */
 function el(x,y,rx,ry){var p=[];for(var k=0;k<18;k++){var a=k/18*TAU;p.push(x+cos(a)*rx,y+sin(a)*ry)}return punt(p,P)}
 var z=E.g,cw=(E.bo.w*mx(.45,E.ab)+17)/37,ch=(E.bo.h+8)/53;g=L.masa(une([el(E.bo.dx*.5,E.bo.dy,37*cw,53*ch),el(E.e1[0],E.e1[1],z.e1.r+6.5,z.e1.r+6),el(E.e2[0],E.e2[1],z.e2.r+5.5,z.e2.r+5),el(E.e3[0],E.e3[1],z.e3.r+5,z.e3.r+5)]).te,RC_,function(x,y,A){var v=luzN(A.nx,A.ny);if(A.e<1.8)return v>.1?4:1;return v>.42&&A.e<8?3:v<-.5&&A.e<11?1:2},{rr:18,so:[2,4,1],sua:4,um:.42,bb:[q.x-76*q.k,q.y-76*q.k,q.x+76*q.k,q.y+76*q.k]});
 var mb=P(E.bo.dx,E.bo.dy);bocaV(L,mco(mb[0],mb[1],q.a,q.k),E.bo.h,E.bo.w,E.ab,{dx:4,f:0,n:7,R:RC_,RL:RN,fi:E.fi,fr:E.fr});
 if(E.lengua)E.lengua(L,mb,M);
 /* hexágono roto que sigue prendido encima */
 if(!no.hx){var H=M(hexa(0,0,47*(E.hk||1),q.ax,.06));[[0,.05,.62],[2,.3,.95],[3,.1,.75],[5,.35,1.0]].forEach(function(e){var a=e[0]*2,b=(e[0]*2+2)%12,x0=mz(H[a],H[b],e[1]),y0=mz(H[a+1],H[b+1],e[1]),x1=mz(H[a],H[b],e[2]),y1=mz(H[a+1],H[b+1],e[2]);L.tubo([x0,y0,1.5,x1,y1,1.5],RN,E.apa?1:E.br?4:3,{D:1});if(!E.apa)L.ln([mz(x0,x1,.15),mz(y0,y1,.15),mz(x0,x1,.7),mz(y0,y1,.7)],RN,4,{})})}
 [["e2",E.e2],["e3",E.e3],["e1",E.e1]].forEach(function(e){var z=E.g[e[0]],p=P(e[1][0],e[1][1]);if(z.eq){L.ell(p[0],p[1],z.r+1,z.r+1,RC_,1,{});ojoX(L,p[0],p[1],z.r*.8,z,q.a,{RX:E.RX});return}ojo(L,p[0],p[1],z.r*q.k,{mx:z.mx,my:z.my,pt:z.pt,pb:z.pb,pa:(z.pa||0)+q.a,pq:0,RP:RC_,ri:z.ri||.62,pu:z.pu})})}
 /* pixeles que se sueltan de las puntas */
 if(E.ex>.5&&!no.mi)[[4,0],[6,.4],[14,.7]].forEach(function(e,i){var p=pt[e[0]];if(p)migas(L,p[0],p[1],at(p[1]-q.y,p[0]-q.x),w/TAU+e[1],3,i+2,i%2?RN:RP_,20)});
 if(E.despues)E.despues(L,P,E,pt);
 neon(L,[[150,10,264,200]],RN,5,{co:.5,t:3});if(E.ras)rasga(L,E.ras,RN);
 return L}
/* ═════════ 08b · FASE 3 EN MOVIMIENTO ═════════ */
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];E.g={e1:pon(G3.e1,{}),e2:pon(G3.e2,{}),e3:pon(G3.e3,{})};return K?K(f,n,E,w):E}
/* ── reposo: la flor respira abriéndose, los ojos brincan cada quien por su lado, la cola acecha ── */
D3.idle=function(f,n,E,w){var s=sin(w),s1=sin(w-.9),b1=[0,0,0,0,0,.7,1,.4,0,0,0,0][f],b2=[0,0,.7,1,.3,0,0,0,0,0,0,0][f],b3=[0,0,0,0,0,0,0,0,.8,1,.3,0][f];
 E.c.y+=2*sin(w);E.c.x+=1.4*sin(w-1.2);E.c.a+=.03*sin(w-.6);E.ab+=.09*sin(w-.5);E.bo.h+=1.4*sin(w-.5);E.ex+=.055*sin(w-.8);E.pe=.05+.05*sin(w-1.4);E.gi=.02*sin(w-1);E.hi=.3*sin(w-1.6);E.cr.a+=.03*sin(w-1.4);E.cp=2*sin(w-1.8);
 var g=E.g,m1=[.4,.4,.4,.4,.4,.1,-.5,-.6,-.6,-.6,.2,.4][f],m2=[.1,.1,.1,.3,.7,.7,.7,.7,-.2,-.4,-.4,.1][f];g.e1.mx=m1;g.e1.my=[.3,.3,.3,.3,.3,.2,.1,.1,.1,.1,.2,.3][f];g.e2.mx=m2;g.e2.my=[.35,.35,.3,.1,-.1,-.1,-.1,0,.3,.4,.4,.35][f];g.e3.mx=.6*cos(w);g.e3.my=-.6*sin(w);
 g.e1.pt=mz(.24,.62,b1);g.e1.pb=mz(.06,.4,b1);g.e2.pt=mz(.24,.62,b2);g.e2.pb=mz(.06,.4,b2);g.e3.pt=mz(.12,.6,b3);g.e3.pb=mz(.08,.42,b3);
 var C=E.co;C[4][0]+=7*sin(w-1.2);C[4][1]+=5*sin(w*2-1.2)*.8+1;C[3][0]+=4*sin(w-.7);C[3][1]+=2*sin(w-.6);C[2][0]+=2*sin(w-.2);
 E.T.forEach(function(t,i){t[1][1]-=2*sin(w-.3-i*.5);t[2][0]+=1.4*sin(w-.8-i*.6)});return E};
/* ── avanza: camina en puntas, tentáculo por tentáculo, con las púas peinadas para atrás ── */
D3.run=function(f,n,E,w){var u=f/n,s=sin(w*2);E.c.y+=4-3*s;E.c.x+=4+2*sin(w*2-1);E.c.a+=.14+.04*sin(w*2-.8);E.pe=.34+.07*sin(w*2-1.4);E.ex=1.02+.04*s;E.ab=.7+.2*sin(w*2-.4);E.hi=-1.1+.4*sin(w*2-1.6);E.cp=-3+3*sin(w*2-1.8);
 [[0,26,20,0],[1,20,20,.5],[2,18,14,.26],[3,28,24,.62],[4,24,24,.14]].forEach(function(e){var t=E.T[e[0]],p=paso(u+e[3],e[1],e[2]);if(e[0]===0)t[3][0]+=16;if(e[0]===1)t[3][0]-=8;if(e[0]===3)t[3][0]+=10;t[3][0]+=p[0];t[3][1]+=p[1];t[2][0]+=p[0]*.7+(e[0]===0?6:0);t[2][1]+=p[1]*.7;t[1][0]+=p[0]*.2;t[1][1]+=p[1]*.4});
 var C=E.co;C[4][0]+=-6+9*sin(w*2-2.2);C[4][1]+=4+6*sin(w*2-2);C[3][0]+=-2+5*sin(w*2-1.6);C[3][1]+=4*sin(w*2-1.4);C[2][1]+=3*sin(w*2-.9);C[2][0]+=2;
 E.g.e1.mx=E.g.e2.mx=.8;E.g.e1.my=E.g.e2.my=.2;E.g.e1.pt=.3;E.g.e3.mx=.6*cos(w*2);E.g.e3.my=.6*sin(w*2);
 return E};
/* ── aviso: se recoge, aprieta los dientes, peina las púas hacia atrás y la garganta se enciende ── */
var T3={c:{x:133,y:104,a:-.16},ab:.2,bo:{h:41},pe:.62,ex:.86,ej:-2.75,cp:-6,e1:[-31,-18],e2:[28,-14],e3:[-25,25],co:[[114,134],[62,122],[30,84],[42,42],[78,32]],hi:-1,
 T:[[[120,136],[74,122],[38,156],[15,201]],[[166,138],[204,122],[232,158],[232,200]],null,[[126,144],[88,146],[60,174],[50,208]],[[156,146],[184,146],[202,178],[196,208]]],
 g:{e1:{pt:.46,pb:.2,mx:.8,my:.2},e2:{pt:.46,pb:.2,mx:.8,my:.2},e3:{pt:.4,pb:.2,mx:.8}}};
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,T3,"o"],[3,T3]],f,{co:.7,pe:.4});if(f>2){var t=tiembla(f,1.8);E.c.x+=t[0];E.c.y+=t[1];E.co[4][0]+=t[1]*1.5;E.co[4][1]+=t[0]*1.5;E.ab+=.06*(f%2);E.cp+=f%2?4:-3;E.br=f%2;E.gi=.03*(f%2?1:-1)}
 E.despues=function(L,P){if(f>=2){var c=P(4,0);carga(L,c[0]+4,c[1],92,f<4?f/8:(f-4)/4,NVE,12,1,1);if(f>3)carga(L,c[0]+30,c[1],30,(f-4)/4,NEO,7,3)}};return E};
/* ── ataque: se avienta con la boca abierta y dispara la lengua de cable ── */
var A3={c:{x:170,y:112,a:.34},ab:1.12,bo:{h:48,w:27},pe:-.1,ex:1.14,cp:5,e1:[-41,-20],e2:[37,-35],e3:[-35,28],co:[[114,134],[70,132],[26,112],[8,74],[22,38]],hi:1,
 T:[[[120,136],[80,120],[40,152],[17,201]],[[166,138],[214,136],[240,168],[232,200]],null,[[126,144],[98,146],[70,176],[58,208]],[[156,146],[190,156],[206,184],[190,208]]],
 g:{e1:{pt:.04,pb:0,mx:.7,my:.2,r:14.4,pu:.16},e2:{pt:.04,pb:0,mx:.7,my:.2,r:11.6,pu:.16},e3:{pt:0,pb:0,mx:.7,my:0,r:7.8,pu:.18}}};
function lenguaC(l,cu,k){/* lengua: cable rosa que sale de la garganta con conector en la punta */return function(L,m){if(l<8)return;var x=m[0]+4,y=m[1]+2,X=x+l,Y=y+cu;cable(L,[x,y,7*k,x+l*.35,y+cu*1.4+4,6.6*k,x+l*.7,y+cu*.4-3,6*k,X,Y,5.4*k],{R:LEN,pa:5,so:[1,4,1]});usb(L,X,Y,at(Y-(y+cu*.4-3),X-(x+l*.7)),1.35*k,{C:NEO,lz:1,G:LEN,so:[1,3,1]})}}
var LEN=["#2a0620","#6a1248","#b82a78","#f05aa4","#ffb0d0"];
D3.ata=function(f,n,E,w){var X=pon(T3,{c:{x:122,y:106,a:-.24},ab:.12,pe:.7});E=anima(E,[[-1,{}],[1.8,X,"o"],[2.4,X],[3.5,entre(E,X,A3,.55),"i"],[4.6,A3,"o"],[6.6,A3],[9,entre(E,{},A3,.28),"io"],[11.6,{},"io"]],f,{co:1.3,cr:.6,hi:1.2});
 if(f===5)E.c.x+=3;E.br=f>=4&&f<=6;E.cp+=[0,-2,-3,-8,-6,6,3,-3,1,0,0,0][f];var l=[0,0,0,0,34,62,66,46,20,0,0,0][f],cu=[0,0,0,0,2,-2,3,12,14,0,0,0][f];if(l)E.lengua=lenguaC(l,cu,1);
 E.antes=function(L){if(f===3||f===4)rayas(L,f===3?120:140,104,60,f===3?96:112,9,PI-.6,PI+.7,NVE,3,3)};
 E.despues=function(L,P){var m=P(4,0);if(f===5||f===6){destello(L,m[0]+(f===5?86:88),m[1]+2,f===5?20:13,f===5?24:15,8,3,NEO);rayas(L,m[0]+20,m[1]-4,46,f===5?84:76,7,-.8,.7,NVE,5,4)}};return E};
/* ── segundo ataque: hunde la cola atrás y el aguijón revienta el piso adelante ── */
function broteP(L,x,h,b,R){if(h<4)return;L.poly([x-15,224,x-9,216,x-3,220,x+3,214,x+10,219,x+16,224],POL,2,{});var a=aguijon(L,[[x-2,232],[x-8,224-h*.3],[x-2,224-h*.6],[x+6,224-h*.82],[x+3,224-h]],{cl:function(X,Y){return Y<224.5},b:b});L.poly([x-13,225,x-6,219,x,224,x+6,218,x+14,225],POL,1,{})}
D3.atb=function(f,n,E,w){var A={c:{x:146,y:94,a:.06},ab:.4,pe:.2,co:[[114,134],[72,110],[36,72],[40,28],[70,18]],g:{e1:{pt:.4,mx:-.6,my:-.2},e2:{pt:.4,mx:-.6,my:-.2},e3:{mx:-.7}}},
  G={c:{x:144,y:108,a:-.02},ab:1.0,pe:.1,ex:1.06,co:[[114,134],[70,120],[34,130],[24,176],[24,222]],hi:.4,g:{e1:{pt:.06,mx:.9,my:.3,r:14},e2:{pt:.06,mx:.9,my:.3,r:11.2},e3:{pt:0,mx:.9,my:.2}}};
 E=anima(E,[[-1,{}],[1.8,A,"o"],[2.4,A],[3,pon(entre(E,A,G,.5),{co:[[114,134],[66,108],[22,84],[12,116],[16,150]]}),"i"],[4,G,"o"],[7.4,G],[9.4,entre(E,A,{},.5),"io"],[11.6,{},"io"]],f,{cr:.6,hi:1});
 if(f>=4&&f<=8){E.coS=1;E.coC=function(X,Y){return Y<222}}var h=[0,0,0,0,.14,1.1,1,.95,.72,.25,0,0][f];E.T[1][2][0]-=[0,0,0,0,10,22,22,20,12,4,0,0][f];E.T[1][3][0]-=[0,0,0,0,14,30,30,28,16,6,0,0][f];E.br=f===5;
 E.antes=function(L){if(f===3)barrido(L,[84,12,1,44,20,5,18,48,8,8,92,8],NVE)};
 E.despues=function(L){if(f>=4&&f<=8){L.poly([8,225,13,217,20,221,27,215,34,220,40,225],POL,1,{});L.poly([14,225,18,220,24,223,30,219,35,225],POL,3,{li:-1})}if(f===4)destello(L,24,212,26,18,8,2,NVE);broteP(L,232,h*92,0);if(f===5){destello(L,232,206,34,30,9,5,NVE);rayas(L,232,190,40,66,7,-2.7,-.5,NVE,3,4)}if(f>=5&&f<=7)polvo(L,232,224,34,[.1,.4,.8][f-5],6)};return E};
/* ── descarga: cierra la boca, se llena de luz de abajo hacia arriba como barra y revienta ── */
D3.esp=function(f,n,E,w){var J={c:{x:138,y:100,a:.02,ax:1.0},ab:.62,bo:{h:50,w:32},pe:-.05,ex:.74,cp:0,dp:1.12,e1:[-46,-22],e2:[45,-18],e3:[-40,28],co:[[114,134],[62,126],[25,96],[20,54],[44,32]],T:[[[120,136],[70,112],[30,146],[14,201]],[[166,138],[214,114],[246,152],[242,200]],null,null,null],g:{e1:{pt:0,pb:0,mx:.7,my:.5,r:14.4},e2:{pt:0,pb:0,mx:-.7,my:.5,r:11.6},e3:{pt:0,pb:0,mx:.7,my:-.2}}},
  P={c:{x:144,y:100,a:.2},ab:1.2,bo:{h:50,w:29},pe:-.12,ex:1.32,cp:3,co:[[114,134],[60,116],[20,80],[18,42],[46,24]],g:{e1:{pt:0,r:14.4,pu:.14},e2:{pt:0,r:11.6,pu:.14},e3:{pt:0,r:8}}};
 E=anima(E,[[-1,{}],[1.2,T3,"o"],[3.4,J,"x"],[8.5,J],[9.3,P,"o"],[10,P],[11.8,{},"io"]],f,{co:.5});
 if(f>=3&&f<=8){var t=tiembla(f,1.9),u=(f-4)/5*TAU;E.c.x+=t[0];E.c.y+=t[1];E.ex+=.04*sin(u);E.gi=.04*(f%2?1:-1);E.cp=f%2?4:-3;E.br=f%2;E.fi=f===3?.12:[.3,.48,.64,.82,1][f-4];E.fr=f}
 E.despues=function(L,P){var c=P(4,0);if(f===9||f===10){rayas(L,c[0],c[1],76,120,14,0,TAU,NVE,4,4)}if(f===10||f===11)onda(L,132,216,122,f===10?.55:.9,NVE,.2)};E.antes=function(L){if(f>=3&&f<=8)carga(L,138,100,134,f<4?.2:(f-4)/5,NVE,14,2,1);if(f===9)destello(L,146,102,130,106,15,5,NVE)};return E};
/* ── cansado: pantalla azul, todo cuelga y se traba en dos cuadros ── */
D3.tired=function(f,n,E,w){var b=[0,1,0,1,0,1,0,1,0,1][f],P={c:{x:146,y:140,a:.5},ab:.34,bo:{h:42,w:24},pe:.5,ej:1.9,ex:.84,cp:4,e1:[-34,-18],e2:[33,-13],e3:[-29,25],co:[[114,134],[62,148],[28,164],[15,184],[34,199]],hi:.4,cg:.6,cr:{a:-.5,dx:-2,dy:3},
   T:[[[120,136],[72,128],[34,164],[11,203]],[[166,138],[216,140],[244,176],[246,202]],[[140,142],[128,178],[116,196],[104,206]],[[126,144],[88,164],[64,192],[44,210]],[[156,146],[196,170],[214,196],[214,210]]],g:{e1:{eq:"x",g:2.8,R:NEB,t:3},e2:{eq:"x",g:2.4,R:NEB,t:3},e3:{eq:"x",g:2,R:NEB,t:3}}};
 E=pon(E,P);if(b){E.c.y+=2;E.c.a+=.03;E.ab=.44;E.co[4][0]+=2;E.co[4][1]+=2;E.pe=.54;E.hi=.7}E.RP=PAZ2;E.RCA=NAZ2;E.RCX=NAZ;E.RN=NEB;E.RG=GAZ;E.RX=BLA;E.no={mi:1};E.apa=f===4||f===9;E.ras=f===4?[[112,128,9],[158,170,-10]]:f===5?[[140,150,-6]]:f===9?[[124,138,-9],[186,200,8]]:null;return E};
var PAZ2=["#0a1a48","#16388c","#2f6cd0","#64a4f2","#b0d8ff","#f0faff"],NAZ2=["#0a1236","#152a66","#25489c","#4478cc","#80b0ee","#c8e4ff"];
/* ── golpe ── */
D3.hit=function(f,n,E,w){var A={c:{x:128,y:92,a:-.2},ab:.5,pe:-.2,ex:.8,cp:-9,co:[[114,134],[58,130],[22,108],[15,66],[26,34]],hi:-1.6,cr:{dy:-7,a:-1.1},g:{e1:{eq:">",g:3},e2:{eq:"<",g:2.6},e3:{pt:0,ri:.4,mx:0,my:0}}};
 E=anima(E,[[0,A],[1,entre(E,A,{ex:1.2,c:{x:136}},.4),"o"],[2.2,{c:{x:158,y:102,a:.28},ex:1.08},"io"],[3.8,{},"io"]],f,{co:.4});if(f<2){E.g=pon(E.g,A.g);E.br=!f}E.ras=f===0?[[70,84,6],[118,130,-8]]:null;E.despues=function(L,P){if(f<2){var p=P(34,0);rayas(L,p[0],p[1],f?26:18,f?44:42,7,-1.0,1.0,BLA,4,3)}};return E};
/* ── burla: la cola le trae una ventana, se la come de dos mordidas y eructa pixeles ── */
D3.burla=function(f,n,E,w){var K=[[-1,{}],[2,{co:[[114,134],[62,118],[40,74],[72,44],[104,62]],c:{a:.02,x:146},ab:.95,g:{e1:{pt:0,mx:-.7,my:0},e2:{pt:0,mx:-.8,my:.1},e3:{mx:-.6,my:-.4}}},"io"],[3.4,{co:[[114,134],[62,116],[44,72],[84,48],[126,72]],c:{a:.04,x:144},ab:1.12,g:{e1:{pt:0,mx:.3,my:.5},e2:{pt:0,mx:-.6,my:.5}}},"io"],[4.4,{c:{a:.1,x:148,y:102},ab:.1,co:[[114,134],[60,122],[26,86],[34,46],[62,34]]},"i"],[8,{c:{a:.12,x:150,y:101},ab:.1}],[9,{c:{a:.3,x:154,y:96},ab:1.1,ex:1.12},"o"],[9.8,{c:{a:.28,x:154,y:97},ab:1.0}],[11.7,{},"io"]];E=anima(E,K,f,{});
 if(f>=5&&f<=8){var m=f%2;E.ab=m?.34:.06;E.bo.h=m?47:42;E.c.y+=m?-2:3;E.cp=m?3:-3;["e1","e2","e3"].forEach(function(k){E.g[k]=pon(E.g[k],m?{pt:.4,pb:.3}:{pt:.52,pb:.42})})}if(f===10||f===11)E.g.e1=pon(E.g.e1,{pt:.5});
 E.despues=function(L,P,E){var c=E.co,dx=(E.c.x-152)*.35,dy=(E.c.y-98)*.35;if(f>=1&&f<=3){var x=c[4][0]+dx+[0,20,26,24][f],y=c[4][1]+dy+[0,10,14,14][f];ven(L,x,y,36,28,[0,-.3,.1,.3][f],{C:BAZ,ic:"x",z:[-3,2],so:[1,3,1]})}if(f===4||f===5){var m=P(4,0);[[-14,-10],[12,-16],[16,10],[-12,14]].forEach(function(e,i){L.rec(rd(m[0]+e[0]*(f===5?2.2:1.4)),rd(m[1]+e[1]*(f===5?1.8:1.2)),f===5?3:5,f===5?3:4,i%2?BAZ:VEN,3,{})})}
  if(f===9||f===10||f===11){var m2_=P(20,-2),R_=[VEN,BAZ,BRO,NVE];for(var i=0;i<9;i++){var u=(f-9)*.3+.14+hh(i,4,2)*.3,a=-.5+hh(i,7,1)*1.0,d=20+u*74,z=f===9?5:f===10?4:3;if(m2_[0]+cos(a)*d<256)L.rec(rd(m2_[0]+cos(a)*d),rd(m2_[1]+sin(a)*d-u*16),z,z,R_[i%4],3,{})}}};return E};
/* ── estreno: las tres cabezas se tragan a sí mismas, silencio… y revienta la flor ── */
function escena2(mod){var K=D2._t;D2._t=function(f,n,E,w){return mod(E)};var L=fase2("_t",0,12);if(K)D2._t=K;else delete D2._t;return L}
var GOV=["#0c0a1c","#1a1236","#331a52","#5a2c78","#9060ac","#d8b8e4"];
D3.entra=function(f,n,E,w){
 if(f<5){E.solo=function(){return escena2(function(E){var k=[0,.1,.34,.66,.96][f],t=tiembla(f*5+2,1+f*.6),X=132,Y=124;["A","B","C"].forEach(function(z,i){var q=E[z];q.x=mz(q.x,X+(i-1)*6,k)+t[i%2];q.y=mz(q.y,Y+i*4,k)+t[(i+1)%2];var s=[1,1,.96,.86,.62][f];q.w*=mz(1,i?1.1:.92,k)*s;q.h*=mz(1,i?1.1:.9,k)*s;q.a+=[.1,-.3,.6][i]*k*2});E.tr.y=mz(E.tr.y,Y+16,k);E.tr.x=mz(E.tr.x,X,k);E.tr.w*=[1,1,1,.9,.7][f];E.R=f>2?GOV:f===2?(GOX):GOX;E.br=f%2;E.ev=.3*(f%2?1:-1);E.le=1-k*.8;E.sin={L:f>3,B:f>2,E:f>1,C:f>3,Bb:f>3,A:0};E.sinH=f>2;E.sinD=f>2;E.nk=mz(1,.7,k);E.cA.no=f>2;E.cB.no=f>2;E.cC.no=f>1;E.hi=-10*k;
   E.g.a=pon(E.g.a,{oi:{pt:0,r:12.6,mx:0,my:0,ri:.42},od:{pt:0,r:11,mx:0,my:0,ri:.42},ot:{pt:0},bo:{ab:20+f*2,c:-4}});E.g.b=pon(E.g.b,{oi:{x:-9,y:-3,r:7.6,eq:null,mx:.6,my:.3,pt:0,pb:0,pa:0},od:{x:9,y:-3,r:6.6,eq:null,mx:.6,my:.3,pt:0,pb:0,pa:0},bo:{w:14,ab:10,di:0,le:0,cu:2,y:8}});E.g.c=pon(E.g.c,{bo:{w:9,ab:7,c:0,cu:2,di:0}});if(f>3)E.nA.r=26;
   E.ras=[null,[[90,100,5]],[[70,84,-8],[130,140,7]],[[96,110,10],[126,136,-9]],[[104,114,-8],[132,142,9]]][f];E.despues=function(L){if(f>0)carga(L,X,Y,[0,150,140,120,96][f],[0,.1,.3,.55,.8][f],f>2?NVE:NAN,14,f,1);if(f===3||f===4){var c=[[X-30,56],[X+22,40],[X+60,84]];c.forEach(function(e,i){corona(L,mz(e[0],X,(f-3)*.6),mz(e[1],Y-30,(f-3)*.6),i*1.4+f,[24,18,12][i]*(f>3?.7:1),i?{de:-1.1,ha:1.2,GM:NAN}:{de:-1.5,ha:.35,GM:NAN})})}};return E})};return E}
 if(f===5){/* silencio: un punto negro con una rendija verde */E.no={T:1,co:1,cg:1,cr:1,ca:1,hx:1,mi:1};E.ex=0;E.fa=0;E.despues=function(L){L.ell(132,124,25,27,CAR,function(X,Y,A){return A.d>.84?(luzN(A.nx,A.ny)>.2?3:1):0},{});L.poly([132,103,137,124,132,145,127,124],NVE,2,{});L.poly([132,108,134.6,124,132,140,129.4,124],NVE,4,{li:-1});carga(L,132,124,70,.85,NVE,10,3,1)};return E}
 var k=[0,0,0,0,0,0,.35,1.16,1.04,.98,1.02,1,1,1][f],kt=[0,0,0,0,0,0,.12,.7,1.06,1,1,1,1,1][f];
 E.ex=[0,0,0,0,0,0,1.5,1.34,1.1,.94,1.05,1.12,1.02,1][f];E.ab=[0,0,0,0,0,0,.5,1.2,1.1,.5,.7,1.2,1.0,.82][f];E.c.k=1;E.c.x=mz(134,152,mn(1,k))+(f===7?-4:0);E.c.y=mz(126,98,k);E.c.a=[0,0,0,0,0,0,-.5,-.2,.1,.3,.2,.32,.24,.2][f];E.gi=[0,0,0,0,0,0,-.5,-.2,.06,0,0,0,0,0][f];E.pe=[0,0,0,0,0,0,-.2,-.1,.1,.2,.05,-.08,0,.03][f];
 E.no={T:f<7,co:f<7,cg:f<8,cr:f<8,hx:f<9,mi:f<9};E.fa=f>7?1:0;E.bo.h=f===6?36:45;E.cr.dy=f===8?-22:f===9?2:0;E.cr.a+=f===8?.6:0;
 if(kt<1.05&&f<9)E.T.forEach(function(t,i){for(var j=1;j<4;j++){t[j][0]=mz(t[0][0],t[j][0],kt);t[j][1]=mz(t[0][1]+(j-1)*20,t[j][1],mn(1,kt*1.2))}});
 if(f===7||f===8)E.co=f===7?[[114,134],[84,120],[66,96],[60,72],[72,56]]:[[114,134],[60,116],[20,80],[20,40],[48,22]];if(f===11){E.co[4]=[62,16];E.co[3]=[30,38]}
 E.g=pon(E.g,f<9?{e1:{pt:0,r:14,mx:-.3,my:-.2,pu:.14},e2:{pt:0,r:11,mx:.5,my:-.2,pu:.14},e3:{pt:0}}:f<11?{e1:{pt:.5,pb:.3},e2:{pt:.5,pb:.3},e3:{pt:.5,pb:.3}}:f===11?{e1:{pt:.04,r:14},e2:{pt:.04,r:11.2}}:{});
 E.antes=function(L){if(f===6)destello(L,134,126,134,112,15,4,NVE);if(f===7){destello(L,140,110,120,104,13,8,NVE);rayas(L,138,108,110,140,14,0,TAU,NVE,4,3)}};
 E.despues=function(L,P){if(f===6||f===7)for(var i=0;i<14;i++){var a=i/14*TAU+hh(i,2,1),d=(f===6?66:104)+hh(i,3,3)*20,z=f===6?6:4;L.rec(rd(136+cos(a)*d),rd(112+sin(a)*d*.9),z,z,[NVE,GOX,VEN,PUA][i%4],3,{})}if(f===7||f===8)polvo(L,132,224,100,f===7?.2:.65,9);if(f===11||f===12){var m=P(4,0);rayas(L,m[0],m[1],f===11?70:84,f===11?112:104,10,-1.2,1.1,NVE,3,4)}};return E};
/* ── derrota: se deshace en pixeles y queda lo que siempre fue: una célula chiquita con una corona que le queda grande ── */
function chiquito(L,x,y,o){o=o||{};var sq_=o.sq||0,q={x:x,y:y-25*(1-sq_),a:o.a||0,w:24*(1+sq_*.7),h:25*(1-sq_),be:0,pa:.05,ta:.1},F=gota(q),g,c;
 [[-.4,-1],[.4,1]].forEach(function(e){var h=F(e[0],.8);L.tubo([h[0],h[1],3.4,h[0]+e[1]*4,y+1,3],CAB,luzT(0),{});L.poly([h[0]+e[1]*4-4,y-1,h[0]+e[1]*4+6,y-1,h[0]+e[1]*4+7,y+5,h[0]+e[1]*4-4,y+5],MET,function(X,Y){return Y<y+1?4:3},{})});
 if(o.br_){var s=F(.9,.1),W=o.br_;cable(L,[s[0],s[1],3.4,mz(s[0],W[0],.5)+3,mz(s[1],W[1],.5)+4,3.2,W[0],W[1],3],{pa:4});if(o.band){L.tubo([W[0]-1,W[1]+6,1.1,W[0]+5,W[1]-34,1.1],MAD,1,{D:1});var v=o.band;L.poly([W[0]+5,W[1]-34,W[0]+16,W[1]-37+v*2,W[0]+28,W[1]-32-v*2,W[0]+27,W[1]-19-v,W[0]+15,W[1]-23+v*2,W[0]+3,W[1]-19],BLA,function(X,Y){return Y<W[1]-28+ (X>W[0]+16?3:0)?3:2},{so:[1,2,1]})}mano(L,W[0],W[1],-1.2,"puno",1,.5,{})}
 if(o.bl){s=F(-.9,.15);cable(L,[s[0],s[1],3.4,s[0]-9,s[1]+6,3.2,o.bl[0],o.bl[1],3],{pa:4});mano(L,o.bl[0],o.bl[1],o.al||-1.4,"toma",1,.5,{})}
 g=gel(L,sp(punt(GOT,F),2,1,5),GEL,{pl:1,so:[1,3,1]});L.poly(luna(F,.2,2.0,.9,.22),GEL,3,{en:g});L.poly(gajo(F,-2.7,-2.2,.78,.9),GEL,5,{en:g});c=F(.06,-.04);cara(L,{x:c[0],y:c[1],a:q.a,r:16.6,ax:.98},o.g,{});if(o.co)corona(L,o.co[0],o.co[1],o.co[2],21,{});return F}
var GC1={oi:{x:-6.4,y:-1,r:6.2,mx:.2,my:-.4,pt:.24,pb:0,pa:-.3},od:{x:6.6,y:-1,r:5.6,mx:.2,my:-.4,pt:.24,pb:0,pa:.3},ot:{x:0,y:-10.6,r:3.4,mx:.2,my:-.4,pt:.2,pb:0,pa:0},bo:{x:0,y:9,w:9,c:-2,sk:0,ab:1,di:0,oro:-1}};
D3.ko=function(f,n,E,w){
 if(f<5){var A=pon(D3h,{}),B={c:{x:140,y:112,a:-.05},ab:.9,pe:.3,ej:1.7,ex:.8,cp:6,co:[[114,134],[60,132],[20,130],[10,160],[24,190]],cg:.8,g:{e1:{pt:0,mx:0,my:-.8,ri:.44},e2:{pt:0,mx:0,my:-.8,ri:.44},e3:{pt:0,ri:.44}}},C={c:{x:138,y:138,a:.1},ab:.5,pe:.5,ej:1.8,ex:.5,co:[[114,134],[62,160],[28,186],[12,206],[36,212]],cg:.4,T:[[[120,136],[72,140],[34,176],[11,205]],[[166,138],[214,150],[240,184],[246,205]],[[140,142],[126,186],[112,200],[100,208]],[[126,144],[86,176],[60,200],[40,212]],[[156,146],[194,184],[214,204],[216,212]]],g:{e1:{eq:">",g:3},e2:{eq:"<",g:2.6},e3:{pt:.6,pb:.3}}};
  E=anima(E,[[0,A],[1.6,B,"io"],[3.2,C,"i"],[4,C]],f,{co:.4});if(f===0){E.g=pon(E.g,A.g);E.br=1}E.ras=[[[70,84,7],[118,130,-8]],null,[[90,104,-8],[140,150,9]],[[110,122,12],[150,164,-14],[186,196,9]],[[92,104,-16],[118,130,20],[146,158,-22],[176,190,18]]][f];E.br=f%2===0;if(f===4){E.RP=GOV;E.RCA=GOV;E.RCX=GOV;E.no={mi:1}}
  E.despues=function(L,P){if(f>=2)for(var i=0;i<f*9;i++){var x=40+hh(i,f,1)*190,y=60+hh(i,f,2)*150-f*8,z=2+fl(hh(i,f,3)*4);L.rec(rd(x/2)*2,rd(y/2)*2,z,z,[NVE,PUA,GEL,VEN][i%4],3,{})}if(f===4){/* huecos: ya se está borrando */for(i=0;i<46;i++){x=rd((30+hh(i,8,1)*210)/4)*4;y=rd((60+hh(i,8,2)*160)/4)*4;for(var a=0;a<7;a++)for(var b=0;b<7;b++){var j=(y+b)*L.w+x+a;if(x+a<L.w&&y+b<L.h){L.r[j]=undefined;L.k[j]=0;L.l[j]=0}}}}};return E}
 E.solo=function(){var L=new Lz(264,232),i,x=134,y=[0,0,0,0,0,0,150,219,219,219,219,219][f],u=f-5;
  if(f<8)for(i=0;i<[40,26,14][u];i++){var a=hh(i,6,1)*TAU,d=(24+hh(i,6,2)*60)*(1+u*.55),z=[6,4,3][u]-(i%3?1:0),X=134+cos(a)*d*1.15,Y=140+sin(a)*d*.85+u*10;if(Y<222)L.rec(rd(X/2)*2,rd(Y/2)*2,z,z,[NVE,PUA,GEL,VEN,NEO][i%5],[4,3,3][u],{})}
  if(f===5){destello(L,134,142,86,78,12,4,NVE);destello(L,134,142,46,42,9,6,NEO);return L}
  var g=GC1,o={g:g};if(f===6){o.sq=-.22;o.g=pon(g,{oi:{pt:0,my:.7},od:{pt:0,my:.7},ot:{pt:0},bo:{w:8,ab:6,cu:2,c:0}});rayas(L,134,96,0,30,5,-2.0,-1.1,GEL,3,3)}if(f===7){o.sq=.36;o.g=pon(g,{oi:{eq:">",r:5.6},od:{eq:"<",r:5},ot:{pt:.6,pb:.4}});polvo(L,134,222,40,.15,6)}if(f===8){o.sq=-.06;o.co=[134,150,.5];o.g=pon(g,{oi:{pt:0,my:-.9},od:{pt:0,my:-.9},ot:{pt:0,my:-.9}})}
  if(f===9){o.sq=.14;o.co=[134,186,.06];o.g=pon(g,{oi:{pt:.7,pb:.2},od:{pt:.7,pb:.2},ot:{pt:.8,pb:.2}});o.br_=[164,200]}if(f===10){o.co=[131,176,-.14];o.bl=[104,186];o.al=-.7;o.br_=[166,190];o.band=.6}if(f===11){o.co=[131,175,-.16];o.bl=[104,185];o.al=-.7;o.br_=[167,188];o.band=-.6;o.g=pon(g,{oi:{pt:.12,my:-.2,mx:.5},od:{pt:.12,my:-.2,mx:.5},ot:{my:-.2,mx:.5}})}
  chiquito(L,x,y,o);if(f===9)rayas(L,134,176,26,38,6,-2.8,-.3,ORO,3,4);return L};return E};
var D3h={c:{x:128,y:92,a:-.2},ab:.5,pe:-.2,ex:.8,cp:-9,co:[[114,134],[58,130],[22,108],[15,66],[26,34]],hi:-1.6,cr:{dy:-7,a:-1.1},g:{e1:{eq:">",g:3},e2:{eq:"<",g:2.6},e3:{pt:0,ri:.4,mx:0,my:0}}};
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJR,OJB,DIE],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
TALLER.virus={fases:[{w:264,h:232,ox:132,oy:224,cara:[126,96],nf:NF(D1),cps:CPS,vuelta:VUE,u:22,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},{w:264,h:232,ox:132,oy:224,cara:[162,104],nf:NF(D2),cps:CPS,vuelta:VUE,u:22,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},{w:264,h:232,ox:132,oy:224,cara:[152,98],nf:NF(D3),cps:CPS,vuelta:VUE,u:22,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}]};

/*DEV*/
})();
