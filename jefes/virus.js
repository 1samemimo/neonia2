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
 VEN=["#221c44","#5d5690","#9a93c4","#cfc9e6","#f1eefa","#ffffff"],        /* lámina de ventana */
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
 for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i-1]+1,D[i-gw]+1,D[i-gw-1]+1.41,D[i-gw+1]+1.41)}
 for(y=gh-2;y>0;y--)for(x=gw-2;x>0;x--){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i+1]+1,D[i+gw]+1,D[i+gw+1]+1.41,D[i+gw-1]+1.41)}
 var S=new Float32Array(D),b=op.bl==null?3:op.bl,T;for(var q=0;q<b;q++){T=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;T[i]=(S[i]*2+S[i-1]+S[i+1]+S[i-gw]+S[i+gw])/6}S=T}
 function ix(X,Y){return(fl(Y+fy)-gy)*gw+fl(X+fx)-gx}
 return this.f(function(X,Y){var u=fl(X+fx)-gx,v=fl(Y+fy)-gy;if(u<1||v<1||u>=gw-1||v>=gh-1)return false;var i=v*gw+u;if(!D[i])return false;A.e=D[i];var dx=S[i-1]-S[i+1],dy=S[i-gw]-S[i+gw],l=Math.hypot(dx,dy)||1,m=1-mn(1,D[i]/rr);m=sq2(1-(1-m)*(1-m));A.nx=dx/l*m;A.ny=dy/l*m;A.m=m;return true},bb,R,fo,op)};
/* luminosidad aproximada de lo que ya está pintado (para el gel) */
function lumA(L,x,y){var X=fl(x+L.ox),Y=fl(y+L.oy);if(X<0||Y<0||X>=L.w||Y>=L.h)return-1;var i=Y*L.w+X,r=L.r[i];if(!r)return-1;var c=parseInt(r[L.t[i]].slice(1),16);return((c>>16)*.3+(c>>8&255)*.59+(c&255)*.11)/255}
/* GEL: membrana de doble orilla, cuerpo translúcido; la luz entra arriba a la izquierda y se junta del lado contrario */
function gel(L,p,R,o){o=o||{};var tr=o.tr==null?1:o.tr,rr=o.rr||26,b=o.b||0;return L.masa(p,R,function(x,y,A){var v=luzN(A.nx,A.ny),e=A.e;if(e<2.1)return(v>.25?4:v>-.45?3:2)+b;if(e<3.6)return 1+b;var t=v>.42&&e<9?3:v<-.52&&e<13?3:v<-.3&&e<8?3:2;if(tr){var u=lumA(L,x,y);if(u>.6&&t<3&&e<30)t=3;else if(u>=0&&u<.2&&t>1&&e<20)t=1}return t+b},{rr:rr,g:o.g,so:o.so,bl:4,li:o.li})}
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
function cable(L,p,o){o=o||{};var T=tubT(p,8),R=o.R||CAB,pa=o.pa||5,b=o.b||0,R2=o.R2,nn=o.R2a||[.3,.62];var id=L.f(T.te,T.bb,R2?function(x,y){T.te(x,y);return A.u>nn[0]&&A.u<nn[1]?R2:R}:R,function(x,y,A){var v=luzN(A.nx,A.ny),z=md(A.s+(1-A.w*A.w)*1.8+(o.f||0),pa);if(z<1.25)return(v>.2?2:0)+b;return(v>.5?4:v>-.2?3:v>-.68?2:1)+b},{so:o.so,g:o.g});T.id=id;return T}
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

/*DEV*/
})();
