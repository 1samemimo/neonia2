/* EL ENMASCARADO BUG · jefe de la zona 8 (Arena de lucha). Tres fases: Entrada triunfal (triángulo: trepado en su esquina con la capa al viento),
   A ras de lona (bajísimo y anchísimo: rodillas de chapulín más altas que la espalda) y Máscara contra cabellera (plancha en diagonal, cuatro brazos, élitros y puño gigante).
   Motor de catrina.js: cada pixel guarda rampa + tono + capa. Todo sale de un esqueleto y parámetros: nada de imágenes giradas.
   Su motivo es la espiga del muslo del chapulín: cheurones en la cresta, la capa, el cinturón y los élitros. */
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
 if(op.fx){x0=mx(x0,3+ox);x1=mn(x1,260+ox);y0=mx(y0,3+oy);y1=mn(y1,228+oy)}
 for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){i=y*w+x;if(en&&en.indexOf(this.l[i])<0)continue;if(no&&no.indexOf(this.l[i])>=0)continue;if(op.sb&&this.r[i])continue;var X=x+.5-ox,Y=y+.5-oy;if(!te(X,Y))continue;if(op.cl&&!op.cl(X,Y))continue;var v=fn?fo(X,Y,A):fo;if(v==null)continue;S[i]=st;I.push(i);Tn.push(v)}
 if(op.so){var q=this.q,dd=op.so[1]*w+op.so[0],sn=op.sno?[].concat(op.sno):null;for(k=0;k<I.length;k++){j=I[k]+dd;if(j<0||j>=w*h||!this.r[j]||S[j]===st||this.k[j]&2||q[j]===st||(sn&&sn.indexOf(this.l[j])>=0))continue;q[j]=st;this.t[j]=mx(this.t[j]>0?1:0,this.t[j]-(op.so[2]||1))}}
 var RR=typeof R==="function"?null:R;
 for(k=0;k<I.length;k++){i=I[k];this.r[i]=RR||R(i%w+.5-ox,fl(i/w)+.5-oy);this.t[i]=cl(rd(Tn[k]),0,this.r[i].length-1);if(!op.mg&&!en)this.l[i]=id;this.k[i]=op.fx?3:op.v?2:en?this.k[i]&2:0}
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
/* línea limpia de 1 pixel (sin escalones dobles); op.sp curva, op.g grosor 2 */
Z.ln=function(p,R,t,op){op=op||{};if(op.sp)p=sp(p,2,op.ce,op.D||6);var P=[],ox=this.ox,oy=this.oy,i;for(i=0;i<p.length-2;i+=2){var x0=fl(p[i]+ox),y0=fl(p[i+1]+oy),x1=fl(p[i+2]+ox),y1=fl(p[i+3]+oy),dx=ab(x1-x0),dy=-ab(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(;;){var m=P.length;if(!m||P[m-1][0]!==x0||P[m-1][1]!==y0)P.push([x0,y0]);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
 for(i=1;i<P.length-1;i++){var a=P[i-1],b=P[i],c=P[i+1];if((a[0]===b[0]||a[1]===b[1])&&(c[0]===b[0]||c[1]===b[1])&&a[0]!==c[0]&&a[1]!==c[1]){P.splice(i,1);i--}}
 var w=this.w,h=this.h,en=op.en?[].concat(op.en):null,id=op.g2||++this.n,fn=typeof t==="function",N=P.length;for(i=0;i<N;i++)for(var j=0;j<(op.g||1);j++){var X=P[i][0]+(op.gx?j:0),Y=P[i][1]+(op.gx?0:j);if(X<0||Y<0||X>=w||Y>=h||op.fx&&(X-ox<3||X-ox>260||Y-oy>228))continue;var k=Y*w+X;if(en&&en.indexOf(this.l[k])<0)continue;if(op.on&&!this.r[k])continue;if(op.sb&&this.r[k])continue;var v=fn?t(i/(N-1||1),i,j):t;if(v==null)continue;this.r[k]=R;this.t[k]=cl(rd(v),0,R.length-1);if(!op.mg&&!en)this.l[k]=id;this.k[k]=op.fx?3:0}return id};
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
function enTubo(T,s,w){var q=T.q,n=T.n,a=0,i;s=cl(s,0,T.L);for(i=0;i<n-1;i++){var dx=q[i*3+3]-q[i*3],dy=q[i*3+4]-q[i*3+1],l=Math.hypot(dx,dy);if(a+l>=s||i===n-2){var t=l?(s-a)/l:0,r=mz(q[i*3+2],q[i*3+5],t);return[q[i*3]+dx*t-dy/l*r*w,q[i*3+1]+dy*t+dx/l*r*w,at(dy,dx),r]}a+=l}}
function sobre(L,T,R,g,fo){L.f(T.te,T.bb,R,function(x,y,A){return fo(A.s,A.w,A)},{en:g})}
function pinta(L,T,R,fo,op){return L.f(T.te,T.bb,R,fo||luzT(0),op)}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],r);return o}
/* ═════════ EFECTOS DIBUJADOS ═════════ */
var POL=["#3a2b4b","#7b6779","#b7a290","#e4d5b2","#fff7de"];
/* nube de polvo: coliflor continua que nace flaca en el impacto y engorda; la luz solo toca los copetes de arriba. p=[x,y,r,…] */
function polvo(L,p,se,R){R=R||POL;var o={fx:1,li:-1},q=sp(p,3,0,8),n=q.length/3,B=[],i,ac=0,pr=0;for(i=0;i<n;i++){if(i)ac+=Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]);if(i&&ac<pr)continue;var r=q[i*3+2];pr=ac+r*.75;var k=B.length;B.push([q[i*3]+(hh(k,se,1)-.5)*r*.7,q[i*3+1]+(hh(k,se,2)-.5)*r*.5,r*(.8+hh(k,se,3)*.35)]);B.push([q[i*3]+(hh(k,se,5)-.5)*r*1.3,q[i*3+1]-r*(.5+hh(k,se,4)*.35),r*(.42+hh(k,se,6)*.25)])}
 function T(dx,dy,kx,ky,t,mi){B.forEach(function(b){if(b[2]>(mi||0))L.ell(b[0]+b[2]*dx,b[1]+b[2]*dy,b[2]*kx,b[2]*ky,R,t,o)})}
 B.forEach(function(b){L.ell(b[0],b[1],b[2]+1,b[2]*.9+1,R,0,o)});T(0,0,1,.9,1);T(-.12,-.2,.86,.68,2);T(-.2,-.36,.66,.46,3);B.forEach(function(b,i){if(i%2&&b[2]>1.8||b[2]>5)L.ell(b[0]-b[2]*.28,b[1]-b[2]*.5,b[2]*.42,b[2]*.26,R,4,o)})}
/* grieta en el piso: quiebra en zigzag y adelgaza */
/* chispa: rombo largo de luz */
function chispa(L,x,y,a,l,g,R){R=R||CEN;var c=cos(a),s=sin(a);L.poly([x-c*l*.3,y-s*l*.3,x-s*g,y+c*g,x+c*l,y+s*l,x+s*g,y-c*g],R,3,{fx:1});L.ln([x-c*l*.1,y-s*l*.1,x+c*l*.6,y+s*l*.6],R,4,{fx:1})}
/* barrido: media luna que nace en punta y engorda hacia donde va el golpe. p=[x,y,grueso,…] */
function barrido(L,p,R,op){var T=tubT(p,8),o={fx:1,li:-1};for(var k in op||{})o[k]=op[k];L.f(T.te,T.bb,R,function(x,y,A){if(A.w<-.55&&md(A.s+A.w*9,13)<4&&A.u<.8)return null;if(A.w>.62&&A.u<.6&&md(A.s,17)<6)return null;return A.w<-.25?2:A.w<.45?4:3},o)}
/* destello picudo: estrella irregular en tres planos */
function destello(L,x,y,rx,ry,n,se,R){[[1,2],[.72,3],[.42,4]].forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var a=i/(n*2)*TAU+.1,k=(i%2?.36:.7+hh(i,se,1)*.5)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,R,q[1],{fx:1,li:-1})})}
/* ═════════ 04b · POSES ═════════ una pose es la de reposo más una diferencia. Las diferencias se ponen en cuadros clave y se mezclan; lo blando lee la misma curva con retraso. */
function mezcla(a,b,t){if(a==null&&b==null)return null;if(typeof a==="string"||typeof b==="string"||typeof a==="boolean"||typeof b==="boolean")return t<.5?a:b;if(typeof a==="number"||typeof b==="number")return(a||0)+((b||0)-(a||0))*t;
 if(Array.isArray(a)||Array.isArray(b)){a=a||[];b=b||[];var o=[];for(var i=0;i<mx(a.length,b.length);i++)o.push(mezcla(a[i],b[i],t));return o}
 var r={},k;for(k in a||{})r[k]=mezcla(a[k],b&&b[k],t);for(k in b||{})if(!(k in r))r[k]=mezcla(a&&a[k],b[k],t);return r}
function suma(a,b){if(b==null)return a;if(a==null)return b;if(typeof b==="string"||typeof b==="boolean"||typeof a==="string")return b;if(typeof a==="number")return a+(b||0);if(Array.isArray(a)){if(!b.some||!b.some(function(v){return v!=null}))return a;return a.map(function(v,i){return suma(v,b[i])})}var r={},k;for(k in a)r[k]=k in b?suma(a[k],b[k]):a[k];for(k in b)if(!(k in r))r[k]=b[k];return r}
/* curvas: i arranca lento · o frena · io ambas · x se pasa y regresa · l pareja · c corta */
var CUR={i:function(t){return t*t*t},o:function(t){return 1-Math.pow(1-t,3)},io:function(t){return t*t*(3-2*t)},x:function(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},l:function(t){return t},c:function(){return 1}};
/* K=[[cuadro,diferencia,curva con la que se llega],…] */
function claves(f,K){if(f<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(f<=K[i][0]){var t=(f-K[i-1][0])/(K[i][0]-K[i-1][0]);return mezcla(K[i-1][1],K[i][1],(CUR[K[i][2]||"io"])(t))}return K[K.length-1][1]}
/* temblor en pixeles enteros, sin azar entre corridas */
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
/* K=[[cuadro,pose absoluta parcial,curva],…] sobre la pose de reposo B. Las extremidades leen la misma curva con retraso hacia la punta */
function anima(B,K,f,bl,lag){var D=K.map(function(k){return[k[0],dif(k[1],B),k[2]]}),E=suma(B,claves(f,D));(bl||[]).forEach(function(k){var a=B[k],n=a.length/2,o=a.slice(),i;for(i=0;i<n;i++){var q=claves(f-(lag==null?.9:lag)*i/(n-1),D);q=q&&q[k];if(q){o[i*2]+=q[i*2]||0;o[i*2+1]+=q[i*2+1]||0}}E[k]=o});return E}
/* gira y mueve la pose entera alrededor de un punto */
function giro(E,ks,a,x,y,dx,dy){var c=cos(a),s=sin(a);dx=dx||0;dy=dy||0;ks.forEach(function(k){var p=E[k];if(!p)return;var o=p.slice();for(var i=0;i+1<p.length&&i<(k==="co"?2:99);i+=2){var u=p[i]-x,v=p[i+1]-y;o[i]=x+u*c-v*s+dx;o[i+1]=y+u*s+v*c+dy}E[k]=o});["cz","mI","mD"].forEach(function(k){var z=E[k];if(!z||z.x==null)return;var u=z.x-x,v=z.y-y;z=E[k]=mezcla(z,z,0);z.x=x+u*c-v*s+dx;z.y=y+u*s+v*c+dy;z.a+=a});return E}
/* pose a medio camino entre dos absolutas; lo que una no menciona se toma del reposo */
function entre(E,X,Y,t){return suma(E,mezcla(dif(X,E),dif(Y,E),t))}
function lin(p,x,y){var m=1e9;for(var i=0;i<p.length-2;i+=2){var dx=p[i+2]-p[i],dy=p[i+3]-p[i+1],t=cl(((x-p[i])*dx+(y-p[i+1])*dy)/(dx*dx+dy*dy||1),0,1);m=mn(m,Math.hypot(x-p[i]-dx*t,y-p[i+1]-dy*t))}return m}
function liston(L,p,w,R,o){o=o||{};var v=o.v==null?1.4:o.v,ph=o.ph||0,q=sp(p,2,0,8),n=q.length/2,t=[],i;
 for(i=0;i<n;i++){var u=i/(n-1),c=cos(u*v*TAU+ph);t.push(q[i*2],q[i*2+1],w*(o.af?mz(1,.6,u):1)*mx(.42,ab(c)))}
 var T=tubT(t,1);return L.f(function(X,Y){if(!T.te(X,Y))return false;return!(A.u>.93&&ab(A.w)<(A.u-.93)*13)},T.bb,R,function(X,Y,A){var c=cos(A.u*v*TAU+ph),lz=-A.nx*.5-A.ny*.7;var z=A.w*(sin(A.a)*.5-cos(A.a)*.7);if(c<0)return ab(c)<.3||z<-.3?1:2;return ab(c)<.3?2:z>.25&&c>.5?4:3},{li:0,so:o.so,sb:o.sb,g:o.g,v:1})}
function dif(A,B){if(Array.isArray(B))return B.map(function(v,i){return typeof v==="number"&&typeof A[i]==="number"?A[i]-v:null});if(B&&typeof B==="object"){var r={},k;for(k in A)r[k]=k in B?dif(A[k],B[k]):A[k];return r}return typeof A==="number"&&typeof B==="number"?A-B:A}
function rayitas(L,x,y,r0,r1,n,a0,a1,R){for(var i=0;i<n;i++){var a=mz(a0,a1,n>1?i/(n-1):.5),c=cos(a),s=sin(a);L.tubo([x+c*r0,y+s*r0,1.5,x+c*r1,y+s*r1,.5],R||AMA,function(){return 3},{li:0,v:1})}}
function chispa_(L,x,y,r,R){R=R||AMA;var p=[];for(var i=0;i<8;i++){var a=i/8*TAU,k=i%2?r*.26:r;p.push(x+cos(a)*k,y+sin(a)*k)}L.poly(p,R,4,{li:0,v:1})}
/* ═════════ PINCELES HEREDADOS ═════════ */
function ruta(p,D,ce){if(!Array.isArray(p))return p;var q=sp(p,2,ce,D||8);if(ce)q.push(q[0],q[1]);var n=q.length/2,S=[0],i;for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*2]-q[i*2-2],q[i*2+1]-q[i*2-1]));var T=S[n-1]||1;
 return{L:T,at:function(t){var s=cl(t,0,1)*T,a=0,b=n-2;while(a<b){var m=(a+b+1)>>1;if(S[m]<=s)a=m;else b=m-1}var k=(s-S[a])/((S[a+1]-S[a])||1),dx=q[a*2+2]-q[a*2],dy=q[a*2+3]-q[a*2+1],l=Math.hypot(dx,dy)||1;return[q[a*2]+dx*k,q[a*2+1]+dy*k,dx/l,dy/l]}}}
function malla(L,T,B,pix,op){op=op||{};var n=T.length/2,a=1e9,b=1e9,c=-1e9,d=-1e9,i,x,y;for(i=0;i<n*2;i+=2){a=mn(a,T[i],B[i]);c=mx(c,T[i],B[i]);b=mn(b,T[i+1],B[i+1]);d=mx(d,T[i+1],B[i+1])}
 var gx=fl(a)-1,gy=fl(b)-1,w=mn(700,Math.ceil(c)-gx+2),h=mn(700,Math.ceil(d)-gy+2),G=new Int16Array(w*h).fill(-1),U=new Float32Array(w*h),V=new Float32Array(w*h),RR=new Array(w*h);
 function dl(ax,ay,bx,by,X,Y){return((bx-ax)*(Y-ay)-(by-ay)*(X-ax))/(Math.hypot(bx-ax,by-ay)||1)}
 for(var q=0;q<n-1;q++){i=op.or?op.or(q):q;var j=i*2,x0=T[j],y0=T[j+1],x1=T[j+2],y1=T[j+3],x2=B[j+2],y2=B[j+3],x3=B[j],y3=B[j+1],ar=(x2-x0)*(y3-y1)-(x3-x1)*(y2-y0),s=ar<0?-1:1;if(ab(ar)<.02)continue;
  for(y=mx(0,fl(mn(y0,y1,y2,y3))-gy);y<=mn(h-1,fl(mx(y0,y1,y2,y3))-gy);y++)for(x=mx(0,fl(mn(x0,x1,x2,x3))-gx);x<=mn(w-1,fl(mx(x0,x1,x2,x3))-gx);x++){var X=x+gx+.5,Y=y+gy+.5,e0=dl(x0,y0,x1,y1,X,Y)*s,e1=dl(x1,y1,x2,y2,X,Y)*s,e2=dl(x2,y2,x3,y3,X,Y)*s,e3=dl(x3,y3,x0,y0,X,Y)*s;if(e0<-.05||e2<-.05||e1<-.35||e3<-.35)continue;var z=y*w+x;G[z]=i;U[z]=cl(e3/((e1+e3)||1),0,1);V[z]=cl(e0/((e0+e2)||1),0,1)}}
 function zz(x,y){x=fl(x)-gx;y=fl(y)-gy;return x<0||y<0||x>=w||y>=h?-1:y*w+x}
 return L.f(function(x,y){var z=zz(x,y);return z>=0&&G[z]>=0},[a-1,b-1,c+1,d+1],function(x,y){return RR[zz(x,y)]},function(x,y){var z=zz(x,y),r=pix(G[z]+U[z],V[z],x,y);if(!r)return null;RR[z]=r[0];return r[1]},op)}
function neonO(L,o){var w=L.w,h=L.h,d=o.lado||1,M={},E=[],x,y,i,x0=mx(1,o.x0||1),x1=mn(w-1,o.x1||w),y0=mx(1,o.y0||1),y1=mn(h-1,o.y1||h),u=o.u||.47;for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){i=y*w+x;if(!L.r[i]||L.k[i]||L.r[i+d]||o.no&&o.no.indexOf(L.r[i])>=0)continue;M[i]=1;E.push([x,y,i])}
 E.forEach(function(e){var n=1;[-1,1].forEach(function(q){var X=e[0],Y=e[1];for(var k=0;k<6;k++){Y+=q;var a=[0,-1,1].find(function(z){return M[Y*w+X+z]});if(a==null)break;X+=a;n++}});if(n<(o.mi||6))return;var v=vn(e[0]/34,e[1]/16,o.se||1);if(v<u)return;L.r[e[2]]=o.R;L.t[e[2]]=v>u+.13?2:1})}
function codo(a,b,l1,l2,s){var dx=b[0]-a[0],dy=b[1]-a[1],d=mx(1,Math.hypot(dx,dy)),D=mn(d,l1+l2-.2),k=(l1*l1-l2*l2+D*D)/(2*D),h=sq(mx(0,l1*l1-k*k))*s;return[a[0]+dx/d*k-dy/d*h,a[1]+dy/d*k+dx/d*h]}
function pegaT(L,o,dx,dy){dx=dx||0;dy=dy||0;var w=L.w,h=L.h,x,y;for(y=0;y<h;y++)for(x=0;x<w;x++){var k=y*w+x;if(o.r[k])continue;if(x>0&&o.r[k-1]&&!(o.k[k-1]&1)||x<w-1&&o.r[k+1]&&!(o.k[k+1]&1)||y>0&&o.r[k-w]&&!(o.k[k-w]&1)||y<h-1&&o.r[k+w]&&!(o.k[k+w]&1)){var X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;var q=Y*w+X;if(L.r[q]){L.r[q]=TINTA;L.t[q]=0;L.l[q]=-1;L.k[q]=0}}}L.pega(o,dx,dy)}
function media(L,x,y,rx,ry,a0,a1,g,R){var p=[],i,n=10;for(i=0;i<=n;i++){var t=i/n,a=mz(a0,a1,t);p.push(x+cos(a)*rx*(.93+.07*t),y+sin(a)*ry*(.93+.07*t),mx(.5,g*Math.pow(sin(PI*(.04+t*.66)),1.2)))}var T=tubT(p,8);L.f(T.te,T.bb,R,function(X,Y,A){var w=a1>a0?A.w:-A.w,k=fl((w+1)*4),c=.62*hh(k,3,5)+(k%2?.12:0);if(A.u<c)return null;return w<-.62?4:w<-.1?3:w<.5?2:1},{fx:1,li:-1})}
function cuelga(an,l,n,lk,o){o=o||{};var p=[],q0=an(0),j,m=o.m||13;for(j=0;j<=n;j++){var q=an(j*lk),u=j/n,dx=cl(q[0]-q0[0],-m,m),dy=cl(q[1]-q0[1],-m,m);p.push(q0[0]+dx+(o.dx||0)*u*u+sin((o.ph||0)-j*1.15)*(o.am||0)*u,q0[1]+dy*.8+l*u*(1-.0*u))}return p}
function gr(v,a){var c=cos(a),s=sin(a);return[v[0]*c-v[1]*s,v[0]*s+v[1]*c]}
function ma(a,b){return[a[0]+b[0],a[1]+b[1]]}
function asi(a,b){var r={},k;for(k in a)r[k]=a[k];for(k in b)r[k]=b[k];return r}
function grieta(L,x,y,a,l,se){var p=[x,y],n=4;for(var i=1;i<=n;i++){var q=a+(i%2?.45:-.45)*(hh(i,se,3)*.8+.3);x+=cos(q)*l/n;y+=sin(q)*l/n*.62;p.push(x,y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}
function rafaga(L,x,y,n,r0,r1,se,R,t,a0,a1){for(var i=0;i<n;i++){var a=a0==null?i/n*TAU+hh(i,se,1)*.4:mz(a0,a1,(i+.5)/n)+(hh(i,se,1)-.5)*.12,p=r0*(1+hh(i,se,2)*.3),q=r1*(.7+hh(i,se,3)*.3),c=cos(a),s=sin(a),g=1.1+hh(i,se,4)*1.1;L.poly([x+c*p,y+s*p,x+c*mz(p,q,.4)-s*g,y+s*mz(p,q,.4)+c*g,x+c*q,y+s*q,x+c*mz(p,q,.4)+s*g,y+s*mz(p,q,.4)-c*g],R,t,{fx:1,li:-1,sb:1})}}
/* ═════════ 02 · PALETA ═════════ sombra a violeta o azul, luz a amarillo */
var PIL=["#2a0d22","#5a2132","#93433a","#c87642","#eaa561","#fdd89c"],   /* piel morena curtida */
 VER=["#061420","#0b3540","#12654b","#2c9c49","#82d843","#e4fb88"],       /* licra de la máscara */
 QUI=["#080a1c","#12263f","#174e52","#23805a","#58be66","#c8f6a4"],       /* quitina */
 ORO=["#2b1020","#6e3018","#b8691c","#eaa92e","#ffdf6b","#fff8c8"],
 CAP=["#0d0619","#220f3d","#3b1c68","#5c319c","#8a5acd","#c79df2"],       /* capa por fuera */
 FOR=["#25062a","#560b48","#97175f","#d83384","#ff78ac","#ffc4d8"],       /* forro */
 AZU=["#070a1c","#121a3c","#203463","#345793","#648bcc","#b0cbf2"],       /* calzón y botas */
 BLA=["#2a2048","#6d629c","#b9b0da","#efeafc","#ffffff"],                 /* vendas */
 ROJ=["#1d0618","#4d0f2c","#8f2036","#cf3f3c","#f4804c","#ffc48c"],       /* colchoneta */
 ACE=["#0c0b1c","#23233f","#454868","#777da0","#b4bcd6","#eef2ff"],       /* acero */
 CEN=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],
 AMA=["#3a0f22","#8f2c14","#dd5f0e","#ff941c","#ffc838","#fff0a0"],
 BOC=["#14030e","#3c0a20","#7a1a34","#c4485a","#f08a86"],
 PEL=["#07050e","#1b1036","#36205c","#66409e","#a884e4"],                 /* cabellera */
 OJ1=["#0a0614","#4a1408","#b84a0c","#ff9a1c","#ffe072","#b4a4c8","#f8efe0","#ffffff"], /* 0 tinta 1-4 iris 5-6 blanco 7 brillo */
 GR=PI/180;
/* lienzo de trabajo; con MG>0 se dibuja con margen para medir qué se sale */
var MG=0;function lienzoM(){var L=new Lz(264+2*MG,232+2*MG);L.ox=L.oy=MG;return L}
/* ═════════ 03 · PINCELES NUEVOS ═════════ */
function lut(a,u){for(var i=0;i<a.length-2&&u>a[i+2];i+=2);return i>=a.length-2?a[a.length-1]:mz(a[i+1],a[i+3],cl((u-a[i])/((a[i+2]-a[i])||1),0,1))}
function planos(v){return v>.5?4:v>-.2?3:v>-.68?2:1}
/* HUESO: miembro de a hacia b con perfil distinto de cada lado. P=[u,izq,der,…] en px×k (izq = arriba si apunta a la derecha).
   o.mb=[u,b,…] músculo: abre o cierra el plano de luz a lo largo · o.es=-1 voltea el perfil · o.cv curva del eje. Regresa {g,pt(u,w)} */
function hueso(L,a,b,P,R,o){o=o||{};var H=geoH(a,b,P,o),B=o.b||0,mb=o.mb,fo=o.fo||function(x,y,A){return planos(-.55*A.nx-.7*A.ny+B+(mb?lut(mb,A.U):0))};H.R=R;H.g=L.f(H.te,H.bb,R,fo,{li:o.li,so:o.so,g:o.g,cl:o.cl,en:o.en,no:o.no,sb:o.sb,fx:o.fx});return H}
function geoH(a,b,P,o){o=o||{};var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 var q=sp(P,3,0,8),n=q.length/3,u0=q[0],u1=q[n*3-3],N=90,l1=new Float32Array(N+2),l2=new Float32Array(N+2),i,j=0,M=0,k0=o.k0==null?(o.k||1):o.k0,k1=o.k1==null?k0:o.k1,es=o.es||1,cv=o.cv||0;
 for(i=0;i<=N+1;i++){var u=mz(u0,u1,mn(1,i/N));while(j<n-2&&q[j*3+3]<u)j++;var t=cl((u-q[j*3])/((q[j*3+3]-q[j*3])||1e-6),0,1),k=mz(k0,k1,cl(u,0,1)),a1=mx(.3,mz(q[j*3+1],q[j*3+4],t))*k,a2=mx(.3,mz(q[j*3+2],q[j*3+5],t))*k;l1[i]=es<0?a2:a1;l2[i]=es<0?a1:a2;M=mx(M,a1,a2)}
 function ej(u){return cv*4*u*(1-u)}
 function te(x,y){var X=x-a[0],Y=y-a[1],U=(X*dx+Y*dy)/l,V=-X*dy+Y*dx;if(U<u0||U>u1)return false;V-=ej(U);var z=(U-u0)/(u1-u0)*N,i=fl(z),f=z-i,p=mz(l1[i],l1[i+1],f),r=mz(l2[i],l2[i+1],f);if(V<-p||V>r)return false;A.U=U;A.u=(U-u0)/(u1-u0);A.w=V<0?V/p:V/r;A.nx=-dy*A.w;A.ny=dx*A.w;A.s=U*l;A.v=V;A.W=A.w*es;return true}
 function pt(u,w){var z=cl((u-u0)/(u1-u0),0,1)*N,i=fl(z),V=(w*es<0?w*es*mz(l1[i],l1[i+1],z-i):w*es*mz(l2[i],l2[i+1],z-i))+ej(u);return[a[0]+dx*l*u-dy*V,a[1]+dy*l*u+dx*V]}
 var E=ab(u0)*l+ab(cv)+2,bb=[mn(a[0],b[0])-M-E,mn(a[1],b[1])-M-E,mx(a[0],b[0])+M+E,mx(a[1],b[1])+M+E];
 /* lu: de qué lado (en w) pega la luz */
 return{pt:pt,te:te,bb:bb,l:l,a:at(dy,dx),A:a,B:b,lu:(dy*.55-dx*.7>0?1:-1)*es,es:es}}
function mapaH(H,p){var o=[];for(var i=0;i<p.length;i+=2){var q=H.pt(p[i],p[i+1]);o.push(q[0],q[1])}return o}
function raya(L,H,p,t,R){L.ln(mapaH(H,p),R||H.R,t,{en:H.g,sp:p.length>4})}
function mancha(L,H,p,t,R){L.cur(mapaH(H,p),R||H.R,t,{en:H.g})}
/* TELA CON DOBLEZ: rejilla de puntos P(u,v)→[x,y,z]. Cada pixel sabe si es derecho o revés, su luz y su fondo; donde un doblez se encima sale la línea.
   pix(u,v,derecho,luz)→[rampa,tono] */
function telaZ(L,nu,nv,P,pix,op){op=op||{};var X=[],Y=[],Zz=[],i,j,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,W1=nu+1;
 for(j=0;j<=nv;j++)for(i=0;i<=nu;i++){var p=P(i/nu,j/nv);X.push(p[0]);Y.push(p[1]);Zz.push(p[2]);x0=mn(x0,p[0]);x1=mx(x1,p[0]);y0=mn(y0,p[1]);y1=mx(y1,p[1])}
 var gx=fl(x0)-1,gy=fl(y0)-1,w=mn(420,Math.ceil(x1)-gx+2),h=mn(420,Math.ceil(y1)-gy+2),n=w*h,D=new Float32Array(n).fill(-1e9),U=new Float32Array(n),V=new Float32Array(n),S=new Int8Array(n),Lu=new Float32Array(n),NX=new Float32Array(X.length),NY=new Float32Array(X.length),NZ=new Float32Array(X.length);
 function cara(a,b,c){var ax=X[b]-X[a],ay=Y[b]-Y[a],az=Zz[b]-Zz[a],bx=X[c]-X[a],by=Y[c]-Y[a],bz=Zz[c]-Zz[a],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;[a,b,c].forEach(function(k){NX[k]+=nx;NY[k]+=ny;NZ[k]+=nz})}
 var Q=[];for(j=0;j<nv;j++)for(i=0;i<nu;i++){var a=j*W1+i,b=a+1,c=a+W1+1,d=a+W1;Q.push([a,b,c],[a,c,d])}Q.forEach(function(t){cara(t[0],t[1],t[2])});
 for(i=0;i<X.length;i++){var m=Math.hypot(NX[i],NY[i],NZ[i])||1;NX[i]/=m;NY[i]/=m;NZ[i]/=m}
 var sg=op.sg||1;
 Q.forEach(function(t){var a=t[0],b=t[1],c=t[2],ax=X[a]-gx,ay=Y[a]-gy,bx=X[b]-gx,by=Y[b]-gy,cx=X[c]-gx,cy=Y[c]-gy,ar=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(ab(ar)<.01)return;var de=ar*sg>0?1:0,ua=(a%W1)/nu,ub=(b%W1)/nu,uc=(c%W1)/nu,va=fl(a/W1)/nv,vb=fl(b/W1)/nv,vc=fl(c/W1)/nv;
  for(var y=mx(0,fl(mn(ay,by,cy)));y<=mn(h-1,fl(mx(ay,by,cy)));y++)for(var x=mx(0,fl(mn(ax,bx,cx)));x<=mn(w-1,fl(mx(ax,bx,cx)));x++){var px=x+.5,py=y+.5,w0=((bx-px)*(cy-py)-(by-py)*(cx-px))/ar,w1=((cx-px)*(ay-py)-(cy-py)*(ax-px))/ar,w2=1-w0-w1;if(w0<-.02||w1<-.02||w2<-.02)continue;var z=w0*Zz[a]+w1*Zz[b]+w2*Zz[c],k=y*w+x;if(z<=D[k])continue;D[k]=z;U[k]=w0*ua+w1*ub+w2*uc;V[k]=w0*va+w1*vb+w2*vc;S[k]=de;var nx=w0*NX[a]+w1*NX[b]+w2*NX[c],ny=w0*NY[a]+w1*NY[b]+w2*NY[c],nz=w0*NZ[a]+w1*NZ[b]+w2*NZ[c],q=nz<0?-1:1,mm=Math.hypot(nx,ny,nz)||1;Lu[k]=(-.5*nx*q-.58*ny*q+.64*ab(nz))/mm}});
 var RR=new Array(n),T=new Int8Array(n).fill(-1),N4=[-1,1,-w,w];
 for(i=0;i<n;i++)if(D[i]>-1e8){var r=pix(U[i],V[i],S[i],Lu[i]);if(!r)continue;RR[i]=r[0];T[i]=r[1]}
 /* línea donde una vuelta tapa a otra: la pinta la que queda atrás */
 for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){i=y*w+x;if(T[i]<0)continue;for(var k=0;k<4;k++){j=i+N4[k];if(D[j]<-1e8||D[j]<=D[i])continue;if((S[j]!==S[i]&&D[j]-D[i]>.8)||(ab(U[j]-U[i])*nu+ab(V[j]-V[i])*nv>3.2&&D[j]-D[i]>1.5)){T[i]=0;break}}}
 function zz(x,y){x=fl(x)-gx;y=fl(y)-gy;return x<0||y<0||x>=w||y>=h?-1:y*w+x}
 return L.f(function(x,y){var z=zz(x,y);return z>=0&&T[z]>=0},[x0-1,y0-1,x1+1,y1+1],function(x,y){return RR[zz(x,y)]},function(x,y){return T[zz(x,y)]},{li:op.li==null?0:op.li,so:op.so,sb:op.sb,g:op.g,lr:op.lr||CAP})}
/* cheurones: la espiga del muslo del chapulín, en medidas de una pieza M(puntos) */
function espiga(L,M,x,y0,n,paso,w,al,gr,R,t,en){for(var i=0;i<n;i++){var y=y0+i*paso;L.poly(M([x-w,y,x,y+al,x+w,y,x+w,y+gr,x,y+al+gr,x-w,y+gr]),R,t,{en:en})}}
/* ═════════ 04 · MANOS ═════════ x hacia los dedos, y al lado contrario del pulgar; (x,y) = muñeca. es=-1 voltea el pulgar */
function marcoP(x,y,a,k,es){var c=cos(a),s=sin(a);es=es||1;k=k||1;function M(p){var o=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*k*es;o.push(x+u*c-v*s,y+u*s+v*c)}return o}return M}
/* índice, medio, anular, meñique y pulgar: nudillo, falange y punta */
var DED={garra:[11,-7,20,-12.6,25.4,-8, 13,-2.4,24,-4.6,29,1.4, 12.4,2.8,22,5,25.4,11, 10.4,7,17,12.4,18.2,18.4, 2,-7.6,7.6,-16,15,-18],
 abierta:[11,-6.8,19.6,-9.6,27.6,-11, 12.6,-2.2,22.6,-2.8,31.4,-3, 12,2.6,21.4,3.8,29,5, 10,6.8,17,9.6,23.4,12, 2,-7.6,8.6,-14.4,15.6,-17.4],
 oreja:[11,-6.4,19,-7.8,26,-5.8, 12.4,-2,21.4,-2,29,.4, 12,2.4,20.4,3.4,26.6,6, 10,6.4,16,8.4,21,11, 3,-7.6,10,-12.6,16.6,-12.4],
 plana:[10,-7,17,-13,24,-16.6, 12.4,-2.4,21.6,-4.4,29.6,-6, 12.4,2.4,21.4,4.4,28.6,7, 10,6.8,16,12.6,21.6,18, 1,-7.4,3,-15.6,6,-22],
 floja:[10.4,-6,17,-5,21,.4, 11.4,-1.6,18.6,.6,21.8,6.4, 10.8,2.4,17,5.4,19,11, 9,6,13.6,10,14.6,15, 3,-7,9.4,-9,14.6,-5.4],
 pinza:[10.6,-6,18.6,-6.6,21.6,.2, 11,-1.4,18,1.4,16.8,7, 10.4,2.6,16,6.4,13.6,10.6, 8.8,6,13,10,10.4,13, 3.4,-6.4,11.6,-6.6,18.6,-2.4]};
function dedo(L,p,r,R,o){o=o||{};var T=tubT([p[0],p[1],r*1.06,p[2],p[3],r,p[4],p[5],r*.82],5),g=pinta(L,T,R,function(x,y,A){return planos(-.55*A.nx-.7*A.ny+(o.b||0))},{li:0,so:o.so});sobre(L,T,R,g,function(s,w,A){return ab(s-T.L*.5)<.6&&ab(w)<.9?mx(1,planos(-.55*A.nx-.7*A.ny+(o.b||0))-1):null});
 if(o.ga){var a=at(p[5]-p[3],p[4]-p[2]),c=cos(a),s=sin(a),z=r*1.05;L.poly([p[4]-s*z,p[5]+c*z,p[4]+c*r*3.4,p[5]+s*r*3.4,p[4]+s*z,p[5]-c*z],o.ga,function(X,Y){return(X-p[4])*s-(Y-p[5])*c>0?4:2},{li:0})}return g}
function mano(L,x,y,a,tipo,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,es),d=Array.isArray(tipo)?tipo:DED[tipo],i,G,r=[3.4,3.6,3.4,2.9,3.8];
 function D(i){dedo(L,M(d.slice(i*6,i*6+6)),r[i]*k,R,{ga:o.ga,b:i===3?-.12:0})}
 if(o.pa){D(4)}(o.or||[3,2,1,0]).forEach(D);
 G=L.cur(M([-4,-6,2,-9.2,9.4,-10.4,14,-7.4,15,-.4,13.6,6.4,9.4,10,2,8.8,-4,6.2]),R,3,{li:0,so:o.so,D:5});
 var up=sin(a)*es>=0?0:0,cu=cos(a)*es>0?1:-1;/* cu: el lado del pulgar mira arriba */
 L.cur(M([-4,-7*cu,3,-10*cu,11,-10.6*cu,14,-5*cu,8,-3.6*cu,1,-3*cu]),R,4,{en:G});L.cur(M([-3,7*cu,4,4.4*cu,12,5*cu,15,8*cu,9,12*cu,0,11*cu]),R,2,{en:G});
 if(o.pa){L.cur(M([.4,-6,5,-7.4,7.6,-3,5,1.4,.4,1]),R,4,{en:G});L.ln(M([8.6,-7.4,7.4,-2,3.4,2.4]),R,2,{en:G,sp:1});L.ln(M([11.6,-3.6,8.6,1.4,4.4,4.8]),R,2,{en:G,sp:1})}
 else{[[11,-6.6],[12.6,-2.2],[12,2.4],[10,6.6]].forEach(function(q,i){var p=M(q);L.ell(p[0],p[1],2.1*k,1.9*k,R,i<2?5:4,{en:G});p=M([q[0]+1.6,q[1]+1.2]);L.rec(rd(p[0]),rd(p[1]),2,1,R,2,{en:G})})}
 if(o.ve){L.poly(M([4.6,-12,8.4,-12,9.6,12,5.4,12]),BLA,3,{en:G});L.poly(M([4.6,2*cu,9.4,2*cu,9.6,12*cu,5.4,12*cu]),BLA,2,{en:G});L.ln(M([6.4,-11,7.6,11]),BLA,1,{en:G})}
 if(!o.pa)D(4);return{g:G,M:M}}
/* PUÑO visto por fuera, con el pulgar cruzado */
function puno(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,es),cu=cos(a)*es>0?1:-1,i,G;
 for(i=3;i>=0;i--){var yy=-7.2+i*4.75,xx=[20.4,21.4,20.6,18.6][i],p=M([10,yy,xx,yy+.3]);L.tubo([p[0],p[1],3*k,p[2],p[3],2.9*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny-(i*cu*.0)+(cu>0?[.22,.05,-.1,-.25][i]:[-.25,-.1,.05,.22][i]))},{li:0})}
 G=L.cur(M([-4,-6.4,3,-9.8,10,-10.6,15.4,-8.4,16.4,-1,15.4,6.2,9,9.6,1,8.6,-4,6.2]),R,3,{li:0,so:o.so,D:5});
 L.cur(M([-4,-7*cu,3,-10.4*cu,11,-11*cu,15.6,-6*cu,9,-3.8*cu,1,-3*cu]),R,4,{en:G});L.cur(M([-3,7*cu,4,4*cu,12,4.6*cu,16.4,7*cu,9,12*cu,0,11*cu]),R,2,{en:G});
 for(i=0;i<4;i++){var q=M([13.6-(i===3?1.4:0),-7+i*4.7]);L.ell(q[0],q[1],2.2*k,2*k,R,(cu>0?i<2:i>1)?5:4,{en:G});q=M([10.4,-4.8+i*4.6]);if(i<3)L.ln(M([8.6,-4.7+i*4.6,11.4,-4.7+i*4.6]),R,2,{en:G})}
 if(o.ve){L.poly(M([3.6,-12,8.6,-12,9.4,12,4.4,12]),BLA,3,{en:G});L.poly(M([3.6,1.6*cu,9.4,1.6*cu,9.4,12*cu,4.4,12*cu]),BLA,2,{en:G});L.ln(M([6,-11,6.9,11]),BLA,1,{en:G})}
 if(o.pul!==0){var t=M([3,8.6,10.6,11,17.4,6.6]);L.tubo([t[0],t[1],3.7*k,t[2],t[3],3.6*k,t[4],t[5],3*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny+.02)},{li:0});t=M([16,7]);L.rec(rd(t[0]-1),rd(t[1]-1),2,2,R,5,{on:1,mg:1})}
 return{g:G,M:M}}
/* TE SEÑALA A TI: el índice viene hacia la cámara y crece; los otros tres van doblados y el pulgar arriba */
function senala(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,es),G,p,i;
 for(i=2;i>=0;i--){p=M([8,1+i*4.8,16.6-i*1.4,2.2+i*5,12.4-i*1.2,5+i*4.8]);L.tubo([p[0],p[1],3.4*k,p[2],p[3],3.7*k,p[4],p[5],3.1*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny-.08-i*.12)},{li:0})}
 G=L.cur(M([-4,-6.6,2,-10,9,-11,13.4,-8,13.8,0,12.4,8,8,13,1,12,-4,7]),R,3,{li:0,so:o.so,D:5});
 L.cur(M([-4,-7.6,3,-10.6,11,-11.6,13.6,-5,7,-3.4,0,-2.4]),R,4,{en:G});L.cur(M([-3,8,3,5,10,6,13,10,7,15,-1,13]),R,2,{en:G});
 [[12,1.8],[11.4,6.4],[9.8,10.6]].forEach(function(q,i){q=M(q);L.ell(q[0],q[1],2.3*k,2*k,R,i?3:4,{en:G})});
 if(o.ve){L.poly(M([2.6,-13,7,-13,6.6,15,1.6,15]),BLA,3,{en:G});L.poly(M([2.4,3,6.8,3,6.6,15,1.6,15]),BLA,2,{en:G});L.ln(M([4.8,-12,4.2,14]),BLA,1,{en:G})}
 /* pulgar */
 p=M([2.6,-9.4,8,-15.4,14.6,-17]);L.tubo([p[0],p[1],4*k,p[2],p[3],3.7*k,p[4],p[5],3.1*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny+.05)},{li:0});
 /* índice en escorzo: cada falange más grande */
 var l=o.l||1,f=M([9,-6.6,19,-7,30*l,-6.4,33*l,-6.2]),T=tubT([f[0],f[1],3.9*k,f[2],f[3],4.3*k,f[4],f[5],5.1*k,f[6],f[7],5*k],6),g=pinta(L,T,R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny+.06)},{li:0,so:[1,3,1]});
 p=M([19.6,-7]);sobre(L,T,R,g,function(s,w,A){return ab(A.u-.42)<.028?2:ab(A.u-.72)<.026&&ab(w)<.8?2:null});
 p=M([31.6*l,-6.4]);L.ell(p[0],p[1],3.9*k,3.9*k,R,4,{en:g});L.ell(p[0]-.8*k,p[1]-1.1*k,2*k,1.7*k,R,5,{en:g});return{g:G,M:M}}
/* MANO PLANTADA en la lona: la muñeca arriba, los dedos se abren en abanico; (x,y) muñeca, el piso queda 22·k abajo */
function apoyo(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,G,i;function M(p){var r=[];for(var i=0;i<p.length;i+=2)r.push(x+p[i]*k*es,y+p[i+1]*k);return r}
 var d=[[8,7,17,9.6,24.6,14.6,3],[5.4,11,12,16,16.4,21,3.5],[0,12,2,18.6,3,23,3.7],[-5.4,11,-9.6,16.6,-12,21.6,3.5]],t=[-8.4,5.4,-16.6,8,-22,14];
 dedo(L,M(t),3.8*k,R,{ga:o.ga});[0,1,3,2].forEach(function(j){dedo(L,M(d[j].slice(0,6)),d[j][6]*k,R,{ga:o.ga,b:j===0?-.15:0})});
 G=L.cur(M([-7.4,-4,-9,3,-9.4,9,-5,13.6,1,14.6,7,13,10,8,8.6,2,7,-4]),R,3,{li:0,so:o.so,D:5});L.cur(M([-8,-4,-9.6,5,-6,11,-3.4,5,-3,-4].map(function(v,i){return i%2?v:v*es})),R,4,{en:G});L.cur(M([4*es,-4,5*es,5,2*es,12,8*es,15,13*es,8,10*es,-4]),R,2,{en:G});
 [[-5.2,10.4],[0,11.4],[5,10.4]].forEach(function(q,i){q=M(q);L.ell(q[0],q[1],2*k,1.7*k,R,i===2?4:5,{en:G})});if(o.ve){L.poly(M([-12,2.6,12,1.6,12,6,-12,7]),BLA,function(X){return X<x+2?3:2},{en:G});L.ln(M([-12,5,12,4]),BLA,1,{en:G})}return{g:G,M:M}}
/* PUÑO A CÁMARA: nudillos al frente, falanges dobladas y pulgar cruzado; mide unos 60 px con k=1 */
function punoCam(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,1),i,G;function E_(p){return M(p.map(function(v,i){return i%2?v:v*es}))}
 G=L.cur(M([-29,-8,-25,-20,-13,-27,6,-28,21,-23,29,-11,30,6,25,18,12,25,-10,26,-24,19,-30,5]),R,3,{li:0,so:o.so,D:5});
 /* dorso: venda y plano de luz */
 L.cur(M([-30,-10,-25,-22,-12,-29,7,-30,22,-24,30,-12,16,-15,0,-17,-17,-14]),R,4,{en:G});
 L.cur(M([-31,-6,-24,-17,-10,-21.6,6,-22,20,-18,31,-8,31,-15,22,-25,7,-29.4,-12,-28.4,-26,-21]),BLA,function(X,Y){return X<x-9*k?3:X<x+10*k?3:2},{en:G});L.ln(M([-29,-10,-17,-21.4,0,-25.4,16,-23.4,29,-14]),BLA,1,{en:G,sp:1});L.ln(M([-24,-20,-11,-26,4,-28,18,-26]),BLA,2,{en:G,sp:1});
 /* cuatro dedos: falange de frente y la que dobla hacia la palma */
 var X=[-20.6,-6.8,7,20],Yt=[-14,-18,-17.4,-12.6],hh_=[23,26.6,25.4,21],T=[4,4,3,2];
 for(i=3;i>=0;i--){var c=X[i],t=Yt[i],b=t+hh_[i],w=6.7-(i===3?.8:0);(function(c,t,b,w,n){var g=L.cur(M([c-w,b-7,c-w*.9,b+6,c,b+9,c+w*.9,b+6,c+w,b-7]),R,mx(1,n-2),{li:0,D:5});L.ln(M([c-w*.7,b+4.6,c,b+6.8,c+w*.6,b+4.6]),R,mx(1,n-1),{en:g,sp:1});
   g=L.cur(M([c-w,t+5,c-w*.8,t+.4,c,t-1.4,c+w*.8,t+.4,c+w,t+5,c+w,b-4,c+w*.7,b+.6,c,b+2,c-w*.7,b+.6,c-w,b-4]),R,n,{li:0,D:5});L.cur(M([c+w*.35,t-2,c+w*.45,b-6,c-w*.5,b-1,c,b+4,c+w*1.4,b+3,c+w*1.4,t-2]),R,mx(1,n-1),{en:g});if(n>2)L.cur(M([c-w*.7,t+4,c-w*.3,t+1,c+w*.3,t+1.4,c,t+5,c-w*.4,t+8]),R,mn(5,n+1),{en:g})})(c,t,b,w,T[i])}
 if(o.nu)for(i=3;i>=0;i--){var q=M([X[i],Yt[i]+1]),q2=M([X[i]*1.12,Yt[i]-12]);L.ell(q[0],q[1],5.6*k,4.8*k,QUI,function(U,V){return U+V<q[0]+q[1]-1.6*k?4:U+V<q[0]+q[1]+3*k?3:2},{li:0});pua(L,q[0],q[1]-1.4*k,at(q2[1]-q[1],q2[0]-q[0]),(i===1||i===2?16:13)*k,3.6*k)}
 /* pulgar cruzado */
 var p=E_([-27,8,-15,18.6,0,20.4,11,17.4]);L.tubo([p[0],p[1],8*k,p[2],p[3],8*k,p[4],p[5],7*k,p[6],p[7],5.4*k],R,function(U,V,A){return planos(-.55*A.nx-.7*A.ny+.02)},{li:0,so:[1,-2,1]});p=E_([9,14.6]);L.cur(E_([5,13.6,10,12.4,15,14.6,14,17.6,8,17.6]),R,5,{on:1,mg:1,li:-1});p=E_([-9,14,-7.4,17.6]);L.ln(p,R,2,{on:1,mg:1});return{g:G,M:M}}
/* ═════════ 05 · MÁSCARA ═════════ licra con ojos que actúan: el párpado y la placa de la ceja son de la máscara. o={a giro, yw -1..1 a dónde ve, k escala,
   par:[izq,der] párpado 0..1, pin:[izq,der] de abajo, mx,my mirada, cj:[alza,alza,enojo,enojo] (enojo − = triste), ab boca, sm sonrisa, di dientes apretados, aw ancho} */
var CRA=[-20,-7,-19.7,-18,-13.6,-26.4,0,-30,13.6,-26.4,19.7,-18,20,-7,19.6,3,18,12,14.8,19.6,9,24.4,0,26,-9,24.4,-14.8,19.6,-18,12,-19.6,3],
 TU=[-1,.34,-.86,-.08,-.66,-.44,-.36,-.76,0,-.94,.32,-1.04,.64,-1.08,.86,-1.02,1,-.82],BU=[-1,.34,-.8,.58,-.5,.78,-.2,.84,.1,.8,.4,.6,.7,.12,.88,-.4,1,-.82];
function marcoM(X,Y,o){var a=o.a||0,k=o.k||1,yw=o.yw||0,c=cos(a),s=sin(a);function M(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i],z=mx(0,1-x*x/600),y=p[i+1]*k;x=(x*(1-.15*ab(yw)*(x*yw>0?1:.1))+yw*5.6*z)*k;r.push(X+x*c-y*s,Y+x*s+y*c)}return r}M.k=k;M.a=a;M.X=X;M.Y=Y;return M}
function mascara(L,X,Y,o,T){T=T||{};var M=marcoM(X,Y,o),k=M.k,ab_=mx(0,o.ab||0),dj=ab_*5.6,G,C,i,q,Rv=T.v||VER,Oj=T.ojo||OJ1;
 function pl(p,t,R,e){L.poly(M(p),R||Rv,t,{en:e||G})}function cu(p,t,R,e){L.cur(M(p),R||Rv,t,{en:e||G,D:5})}
 G=L.cur(M(CRA),Rv,3,{li:0,D:5,so:o.so});
 /* planos: luna en la sien izquierda, el lado derecho se apaga en dos cortes */
 pl([8.6,-34,12.4,-21,14.6,-8,14,4,12,14,8,30,34,30,34,-34],2);pl([15.4,-32,18,-14,17.8,0,15.6,12,12,22,34,30,34,-32],1);
 cu([-18.8,-13,-16.4,-20.6,-10.6,-25.8,-4.6,-27.6,-6.4,-21.6,-12,-17.6,-16.4,-10.6],4);cu([-15.2,-18.6,-11.2,-23.4,-6.8,-25.4,-9,-21.6,-13,-18],5);
 cu([-19.4,-3,-16.4,1.6,-13.6,8.6,-15,14.6,-18.4,9],4);pl([-18,13,-12,15,-9,22,-10,28,-20,24],2);
 /* costura de la sien y espiráculos */
 [-1,1].forEach(function(s){L.ln(M([s*19.6,-9,s*16.4,-1,s*14.8,8,s*14,17]),Rv,s<0?2:0,{en:G,sp:1});[2.4,6.8,11.2].forEach(function(y,i){var p=M([s*(17.4-i*.7),y]);L.rec(rd(p[0]-1),rd(p[1]),2,2,Rv,s<0?1:0,{en:G})})});
 /* cresta de espiga */
 pl([-5,-34,5,-34,5.8,-21,4,-11,0,-6.4,-4,-11,-5.8,-21],1);for(i=0;i<4;i++){var y0=-28.8+i*5.2,w=4.3-ab(i-1)*.35;pl([-w,y0,0,y0+2.6,w,y0,w,y0+2.8,0,y0+5.6,-w,y0+2.8],i<2?5:4,T.cr||Rv);pl([.6,y0+2.6,w,y0,w,y0+2.8,.6,y0+5.6],i<2?4:3,T.cr||Rv)}
 /* parche remendado: ya le han querido quitar la máscara */
 if(T.parche!==0){cu([-15.8,-15.6,-10.4,-18.4,-8.4,-13.4,-13.6,-10.8],2,AZU);L.ln(M([-15.8,-15.6,-10.4,-18.4,-8.4,-13.4,-13.6,-10.8,-15.8,-15.6]),AZU,1,{en:G});[[-16,-14],[-13.4,-17.6],[-9,-16.6],[-11,-11.6]].forEach(function(p){p=M(p);L.rec(rd(p[0]-.6),rd(p[1]-.6),2,1,BLA,3,{en:G})})}
 /* nariz bajo la licra */
 cu([-1.6,-5,-3.8,2.4,-3,5.4,0,5.8,-.4,0],4);cu([.4,-4,3,2,3.8,4.6,1,5.8,.2,1],2);[[-1.8,4.8],[2,4.8]].forEach(function(p){p=M(p);L.rec(rd(p[0]-.6),rd(p[1]-.4),1,1,Rv,0,{en:G})});
 /* boca al aire: vivo dorado, quijada de piel y barba de tres días */
 L.cur(M([-12.6,9,-7,5.8,0,5,7,5.8,12.6,9,15.4,15,14.8,22+dj*.7,12.6,26+dj*.8,-12.6,26+dj*.8,-14.8,22+dj*.7,-15.4,15]),ORO,function(x,y){return x<X-2?4:x<X+7*k?3:2},{li:0,D:5});
 C=L.cur(M([-11,10.4,-6,7.8,0,7,6,7.8,11,10.4,13.6,15.4,13.6,22+dj*.7,11.4,28+dj*.9,6.4,31.4+dj,0,32+dj,-6.4,31.4+dj,-11.4,28+dj*.9,-13.6,22+dj*.7,-13.6,15.4]),PIL,3,{li:0,D:5});
 pl([7,5,9,15,7.6,24+dj,4.4,36+dj,30,36+dj,30,5],2,PIL,C);pl([11.4,8,12,18,9.6,28+dj,30,36+dj,30,8],1,PIL,C);cu([-11,11.6,-7,9,-2,8.8,-4,11.6,-9,13.4],4,PIL,C);cu([-12.4,14.6,-9.6,14.4,-9.4,19,-11.6,20],4,PIL,C);
 /* barba de tres días y barbilla partida */
 cu([-14,21+dj*.6,-9.4,22.4+dj*.7,-7,25+dj,-3.6,21.8+dj,0,21.2+dj,4,22+dj,7,25+dj,10,22+dj*.7,14,20+dj*.6,13,36+dj,-13,36+dj],2,PIL,C);pl([7.4,22+dj,5.4,34+dj,20,34+dj,20,20],1,PIL,C);
 cu([-5.6,24.4+dj,-2.4,22.8+dj,1,23.4+dj,1.6,26.8+dj,-1.6,29+dj,-5,27.8+dj],3,PIL,C);cu([-4.6,24.8+dj,-2.2,23.8+dj,-.8,25+dj,-3.2,26.8+dj],4,PIL,C);L.ln(M([1.6,25.6+dj,1.4,29+dj]),PIL,1,{en:C});
 /* boca */
 var sm=o.sm||0,wl=7.6*(o.aw==null?1:o.aw),yb=15.6,e=-sm*2.4,sk=o.sk||0,d=ab_*7.6;
 var di=o.di>.5;if(ab_>.06||di){var dd=mx(d,di?2.6:0);cu([-wl,yb+e,-wl*.45,yb-1.8-e*.1,0,yb-1.2,wl*.45,yb-1.8-e*.1,wl,yb+e-sk,wl*.84,yb+1.4+dd*.75+e*.4,0,yb+2.6+dd,-wl*.84,yb+1.4+dd*.75+e*.4],0,BOC,C);
  var n=6,f=mn(2.6,1.4+dd*.3);if(d>4)cu([-wl*.5,yb+dd*.95,0,yb+dd*.6,wl*.5,yb+dd*.95,wl*.3,yb+1.4+dd,-wl*.3,yb+1.4+dd],3,BOC,C);
  for(i=0;i<n;i++){var a0=mz(-wl*.86,wl*.86,i/n)+.2,a1=mz(-wl*.86,wl*.86,(i+1)/n)-.35,yy=yb-.9+e*.75*Math.pow(ab((a0+a1)/2/wl),1.6);pl([a0,yy,a1,yy,a1,yy+f,a0,yy+f],i===4?4:i<4?3:2,i===4?ORO:BLA,C);if(di||d>5)pl([a0,yb+dd-.2,a1,yb+dd-.2,a1,yb+1.4+dd,a0,yb+1.4+dd],i<4?2:1,BLA,C)}
  L.ln(M([-wl*.7,yb+3.6+dd,0,yb+4.4+dd,wl*.6,yb+3.6+dd]),PIL,2,{en:C,sp:1})}
 else{L.ln(M([-wl,yb+e,-wl*.45,yb+.5+e*.2,wl*.4,yb+.5+e*.2,wl,yb+e-sk]),BOC,0,{en:C,sp:1});L.ln(M([-wl-1.4,yb+e-1.2-sm,-wl,yb+e]),PIL,1,{en:C});L.ln(M([-wl*.5,yb+3,0,yb+3.5,wl*.5,yb+3]),PIL,2,{en:C,sp:1});L.ln(M([-wl*.55,yb+1.7,wl*.4,yb+1.7]),BOC,3,{en:C});L.ln(M([-wl*.5,yb-1.2,0,yb-.6,wl*.4,yb-1.2]),PIL,2,{en:C})}
 /* mandíbulas bordadas que abrazan la boca */
 if(T.mandi!==0)[-1,1].forEach(function(s){var ap=(o.mn||0)*1.6;L.cur(M([s*(12+ap*.3),4.6,s*(16+ap*.3),5.6,s*(19+ap),11,s*(18.4+ap),18,s*(15+ap),23.6,s*(11.2+ap*1.4),25.6,s*(14+ap),19.4,s*(14.4+ap*.6),13.4,s*(11.8+ap*.3),8.6]),T.rm||ORO,function(x,y){return s<0?(x<M.X-15.6*k+yw_(o)*k?4:3):2},{li:0,D:4});L.ln(M([s*(13.4+ap*.3),6.2,s*(17+ap),11.4,s*(16.6+ap),16.6]),T.rm||ORO,s<0?5:4,{on:1,mg:1,sp:1})});
 /* ojos */
 function ojo(cx,cy,s,w,h,par,pin,al,an,ti){function P(p){return M(p.map(function(v,i){return i%2?cy+v:cx+s*v}))}function Tt(u){return lut(TU,u)*h}function Bb(u){return lut(BU,u)*h}
  var al_=[],i,N=12,u,ex=[];for(i=0;i<=N;i++){u=-1+2*i/N;al_.push(u*w,Tt(u))}for(i=N-1;i>0;i--){u=-1+2*i/N;al_.push(u*w,Bb(u))}for(i=0;i<al_.length;i+=2)ex.push(al_[i]*(1+2.7/w),(al_[i+1]+.6)*(1+2.7/h)-.6);
  L.poly(P(ex),ORO,s<0?4:3,{en:G});L.poly(P(al_.map(function(v,i){return i%2?(v+.6)*(1+1.2/h)-.6:v*(1+1.2/w)})),Rv,0,{en:G});
  var poly=P(al_),de=enP(poly),bb=cj(poly);function en(p,R,t){var r=P(p),q=enP(r);L.f(function(X,Y){return q(X,Y)&&de(X,Y)},cj(r),R,t,{en:G})}function ly(u,z){return mx(Tt(u),mz(Tt(u),Bb(u),z)+an*-u*2.7*(1-z*.6))}
  L.poly(poly,Oj,6,{en:G});
  if(par<.93){var lp=[],ip=[];for(i=0;i<=N;i++){u=-1+2*i/N;lp.push(u*w,ly(u,par));ip.push(u*w,mz(Bb(u),Tt(u),(pin||0)*.75))}
   en([-w-2,-h-6].concat(lp.map(function(v,i){return i%2?v+2.4:v}),[w+2,-h-6]),Oj,5);
   var ci=P([(o.mx||0)*w*.4*s+w*.04,(o.my||0)*h*.36-.4]),r=4.5*k*(o.ir||1)*(ti||1);function cc(rx,ry,t,ox,oy){L.f(function(X,Y){var a=(X-ci[0]-(ox||0))/rx,b=(Y-ci[1]-(oy||0))/ry;return a*a+b*b<=1&&de(X,Y)},[ci[0]-9*k,ci[1]-9*k,ci[0]+9*k,ci[1]+9*k],Oj,t,{en:G})}
   cc(r,r*1.06,1);cc(r*.8,r*.86,2);cc(r*.72,r*.58,3,0,r*.32);cc(r*.44,r*.28,4,0,r*.58);cc(r*(o.pu||.48),r*(o.pv||.56),0,0,-r*.04);
   L.rec(rd(ci[0]-r*.74),rd(ci[1]-r*.8),2,2,Oj,7,{en:G});L.rec(rd(ci[0]+r*.34),rd(ci[1]+r*.32),1,1,Oj,6,{en:G});
   /* párpado de licra */
   en([-w-2,-h-6].concat(lp,[w+2,-h-6]),Rv,s<0?2:1);if(pin>.04){en([-w-2,h+6].concat(ip,[w+2,h+6]),Rv,s<0?3:2);var ii=P(ip);L.f(function(X,Y){return de(X,Y)&&lin(ii,X,Y)<.6*k},bb,Rv,1,{en:G})}
   var li=P(lp);L.f(function(X,Y){return de(X,Y)&&lin(li,X,Y)<1.05*k},[bb[0]-2,bb[1]-2,bb[2]+2,bb[3]+2],TINTA,0,{en:G})}
  else{L.poly(poly,Rv,s<0?3:2,{en:G});en([-w-2,-h-6,w+2,-h-6,w+2,-h*.5,0,-h*.1,-w-2,h*.1],Rv,s<0?4:3);var cz=o.ri?[-w*.9,h*.5,-w*.4,-h*.12,w*.2,-h*.34,w*.7,-h*.3,w,-h*.5]:[-w*.94,h*.36,-w*.4,h*.62,w*.2,h*.5,w*.7,h*.02,w,-h*.7],l2=sp(P(cz),2,0,6),b2=cj(l2);L.f(function(X,Y){return lin(l2,X,Y)<1.3*k},[b2[0]-2,b2[1]-2,b2[2]+2,b2[3]+2],TINTA,0,{en:G})}
  /* placa de la ceja */
  var lo=[],up=[],th=[.8,3,4.1,4.3,3.4,.5],us=[-1.06,-.62,-.12,.4,.92,1.42];us.forEach(function(u,i){var y=lut(TU,cl(u,-1,1))*h*(u>1?1.15:1)-2.9-al+an*-u*2.6+mn(1,par)*1.2;lo.push(u*w,y);up.unshift(u*w,y-th[i])});
  var b=L.cur(P(lo.concat(up)),Rv,s<0?5:4,{li:0,D:4,nl:null});L.ln(P(lo.slice(2,10).map(function(v,i){return i%2?v-.9:v})),Rv,s<0?3:2,{en:b,sp:1});return b}
 var pr=o.par||[0,0],pi=o.pin||[0,0],c=o.cj||[0,0,0,0];if(T.der!==0)ojo(9.4,-3.6,1,7.2,6.9,pr[1],pi[1],c[1],c[3]);ojo(-9.4,-3.4,-1,7.9,7.3,pr[0],pi[0],c[0],c[2]);
 return{M:M,G:G,C:C}}
function yw_(o){return(o.yw||0)*3}
/* antena: p en medidas de la cabeza, base primero; la punta llega tarde. an(z) → marco de hace z cuadros */
function antena(L,an,p,o){o=o||{};var n=p.length/2,q=[],M0=an(0),i,k=M0.k,am=o.am==null?3:o.am,ph=o.ph||0,R=o.R||VER;for(i=0;i<n;i++){var z=i/(n-1),c=[p[i*2],p[i*2+1]],a=M0(c),b=an(z*(o.lag==null?2.6:o.lag))(c),x=a[0]+cl(b[0]-a[0],-16,16)*z+cos(ph-z*2.8)*am*z*z,y=a[1]+cl(b[1]-a[1],-14,14)*z+sin(ph-z*2.8)*am*.8*z*z;q.push(cl(x,6,257),mx(7,y),mz(2.5,1.25,z)*k)}
 var T=tubT(q,7),g=pinta(L,T,R,function(x,y,A){var t=planos(-.55*A.nx-.7*A.ny+.1);return md(A.s,7)<1.7&&A.u>.06?mx(0,t-2):t},{li:0});
 var m=n*3-3,x=q[m],y=q[m+1],r=3.3*k;L.ell(x,y,r,r,R,4,{li:0});L.ell(x+r*.25,y+r*.3,r*.7,r*.66,R,3,{on:1,mg:1});L.ell(x-r*.24,y-r*.28,r*.6,r*.58,R,5,{on:1,mg:1});
 var s=M0([p[0],p[1]]);L.ell(s[0],s[1],3.1*k,2.5*k,ORO,3,{li:0});L.rec(rd(s[0]-2*k),rd(s[1]-1.4*k),2,1,ORO,5,{on:1,mg:1});return g}
/* ═════════ 06 · TORSO ═════════ marco propio: s del cuello (0) a la entrepierna (1); f = ángulo alrededor del cuerpo (0 = esternón, ±1 = costados) que gira con yw */
var WT=[0,10,10,.05,19,19,.12,30,30,.24,36,35,.4,34,34,.56,31.4,32.4,.72,32,35,.86,30,32.4,1,24,25];
function marcoT(t){var N=t.N,C=t.C,dx=C[0]-N[0],dy=C[1]-N[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,Qx=(N[0]+C[0])/2+nx*(t.cb||0)*2,Qy=(N[1]+C[1])/2+ny*(t.cb||0)*2,W=sp(t.W||WT,3,0,4),k0=t.k0||1,k1=t.k1==null?k0:t.k1,yw=t.yw||0,ab1=t.br||0;
 function an(s,q){var i=0,n=W.length/3;while(i<n-2&&W[i*3+3]<s)i++;var u=cl((s-W[i*3])/((W[i*3+3]-W[i*3])||1),0,1);return mz(W[i*3+q],W[i*3+3+q],u)*mz(k0,k1,s)+ab1*mx(0,1-ab(s-.34)*3.2)}
 function F(s,w){var a=1-s,x=a*a*N[0]+2*s*a*Qx+s*s*C[0],y=a*a*N[1]+2*s*a*Qy+s*s*C[1],tx=2*a*(Qx-N[0])+2*s*(C[0]-Qx),ty=2*a*(Qy-N[1])+2*s*(C[1]-Qy),m=Math.hypot(tx,ty)||1,e=w*(w<0?an(s,1):an(s,2));return[x+ty/m*e,y-tx/m*e]}
 function wf(f){return sin(cl(f*PI/2+yw,-PI/2,PI/2))}
 function G(p){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i],wf(p[i+1]));o.push(q[0],q[1])}return o}
 function Gw(p){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i],p[i+1]);o.push(q[0],q[1])}return o}
 return{F:F,G:G,Gw:Gw,wf:wf,yw:yw,l:l,k:k0,gi:at(-dx,dy)}}
function torso(L,t,o){o=o||{};var B=marcoT(t),R=o.R||PIL,p=[],i,g,s0=.03;for(i=0;i<=20;i++){var q=B.F(mz(s0,1,i/20),-1);p.push(q[0],q[1])}for(i=20;i>=0;i--){q=B.F(mz(s0,1,i/20),1);p.push(q[0],q[1])}
 g=L.poly(p,R,3,{li:0,so:o.so});function pg(a,t,R2){L.cur(B.G(a),R2||R,t,{en:g})}function pw(a,t){L.cur(B.Gw(a),R,t,{en:g})}function ra(a,t){L.ln(B.G(a),R,t,{en:g,sp:1})}
 /* lado en sombra en dos cortes, siguiendo pecho y panza */
 L.poly(B.Gw([0,.5,.12,.62,.26,.66,.42,.56,.5,.42,.6,.5,.74,.62,.88,.52,1,.4,1.05,1.2,0,1.2]),R,2,{en:g});L.poly(B.Gw([.1,.9,.26,.92,.44,.84,.5,.72,.6,.8,.76,.88,.92,.8,1,.7,1.05,1.2,0,1.2]),R,1,{en:g});
 /* cuello y clavículas */
 pw([.02,-.7,.1,-.86,.15,-.5,.11,-.2,.03,-.2],4);ra([.05,-.06,.085,-.24,.1,-.5,.09,-.72],2);ra([.05,.06,.085,.24,.1,.5],1);
 /* pectorales: cada uno es una placa con su filo de abajo */
 var P1=[.135,-.62,.12,-.3,.17,-.05,.3,-.035,.41,-.08,.46,-.3,.445,-.56,.36,-.76,.23,-.78],P2=P1.map(function(v,i){return i%2?-v:v}),a=B.wf(-.4),b=B.wf(.4);
 pg(P1,a<.2?4:a<.6?3:2);pg(P2,b<.2?4:b<.62?3:2);if(b<.75)pg([.16,.1,.14,.3,.2,.42,.26,.24,.24,.07],b<.45?4:3);
 if(a<.35){pg([.165,-.58,.15,-.34,.19,-.16,.235,-.3,.24,-.56],5)}
 [[P1,a,-1],[P2,b,1]].forEach(function(z){var s=z[2];pg([.36,s*.8,.45,s*.62,.475,s*.32,.42,s*.06,.47,s*.045,.53,s*.3,.51,s*.66,.42,s*.9],z[1]<.35?2:1);ra([.35,s*.82,.445,s*.6,.47,s*.31,.405,s*.05],z[1]<.35?1:0);if(ab(z[1])<.93){var q=B.G([.375,s*.46]);L.rec(rd(q[0]-1),rd(q[1]-1),2,2,R,z[1]<.35?2:1,{en:g})}});
 ra([.13,0,.24,.01,.4,0],2);
 /* panza: un solo volumen firme con luz arriba a la izquierda, ombligo y pliegue del cinturón */
 var c=B.wf(0);pw([.56,-.8,.525,-.44,.55,mn(c-.1,.2),.66,mn(c-.04,.26),.79,mn(c-.16,.12),.83,-.44,.75,-.84,.65,-.94],4);pw([.585,-.62,.565,-.4,.6,-.18,.65,-.36,.665,-.6],5);
 ra([.5,.0,.58,.01,.69,.0],2);var q0=B.G([.73,0]),q1=B.G([.775,0]);L.tubo([q0[0],q0[1],1.7*B.k,q1[0],q1[1],1.5*B.k],R,1,{en:g});L.rec(rd(q0[0]),rd(q0[1]),1,3,R,0,{en:g});L.ln([q1[0]-2,q1[1]+2.4,q1[0]+1.4,q1[1]+2.6],R,4,{en:g});
 ra([.56,-.98,.585,-.8,.6,-.66],2);ra([.64,-1,.66,-.86],2);pw([.835,-1,.85,-.5,.87,0,.86,.6,.84,1,1,1,1,-1],2);
 B.g=g;return B}
/* cuello grueso con nuez y sombra de la quijada */
function cuello(L,B,cz,o){o=o||{};var a=B.F(.045,0),M=marcoM(cz.x,cz.y,cz),b=M([-1,17]),k=(cz.k||1),T=tubT([a[0],a[1]+2,15.4*k,mz(a[0],b[0],.5),mz(a[1],b[1],.5),12.4*k,b[0],b[1],12.6*k],5),g=pinta(L,T,o.R||PIL,function(x,y,A){return A.nx<-.5?3:A.nx<.35?2:1},{li:0});var p=[mz(a[0],b[0],.0)-4*k,a[1]+1,mz(a[0],b[0],.5)-7*k,mz(a[1],b[1],.5)];L.ln(p,o.R||PIL,1,{en:g});return g}
/* ═════════ 07 · BRAZOS, PIERNAS, CINTURÓN ═════════ */
var PBR=[-.16,8,8,0,12.4,12,.2,13,13.4,.45,13.4,12.4,.66,12.6,10.6,.88,9.6,8.8,1.04,8.4,8,1.14,6,6],
 PAN=[-.14,7,7,.02,9.6,9.4,.22,12.4,10.6,.42,11.6,10,.66,8.8,8.2,.86,7,6.8,1.02,6.6,6.4],
 PDE=[-.4,6,7,-.26,12.6,11.6,-.06,16,14.2,.18,15.6,13.6,.4,12,10.4,.6,6.4,6,.7,2,2],
 PMU=[-.16,11,11,0,17,16.4,.24,20.4,18.4,.52,19,17,.8,14.6,13.6,.98,11.8,11.6,1.1,8,8],
 PES=[-.12,9,9,.04,11.4,11,.26,14,11,.5,12.4,9.6,.78,9,8.6,1,8.2,8.2,1.06,7.4,7.4];
/* antebrazo con venda; S hombro, E codo, W muñeca, o.k=[hombro,codo,muñeca], o.es lado del bíceps */
function antebrazo(L,E,W,o){var k=o.k||[1,1,1],g=hueso(L,E,W,PAN,o.R||PIL,{k0:k[1],k1:k[2],es:o.es||1,mb:[-.1,-.3,.2,.14,.5,.02,.9,-.12],so:o.so,b:o.b});raya(L,g,[.08,-g.lu*.3,.34,-g.lu*.16,.62,-g.lu*.3],2);raya(L,g,[.16,g.lu*.34,.4,g.lu*.5],4);
 if(o.ven!==0){var v0=o.ven||.56,H=hueso(L,E,W,PAN.map(function(v,i){return i%3?v+.9:v}),BLA,{k0:k[1],k1:k[2],es:o.es||1,cl:function(){return A.U>v0+.05*A.w&&A.U<1.02},fo:function(x,y,A){var t=-.55*A.nx-.7*A.ny,f=md(A.s*.9+A.w*3.4,5.4);return f<.9?1:t>.2?4:t>-.4?3:2}});return H}return g}
function brazoS(L,S,E,o){var k=o.k||[1,1,1],g=hueso(L,S,E,PBR,o.R||PIL,{k0:k[0],k1:k[1],es:o.es||1,mb:[-.1,-.1,.1,-.12,.45,.16,.7,.06,.95,-.32],so:o.so,b:o.b});raya(L,g,[.24,.2,.5,.34,.84,.24],2);if(o.vena!==0)raya(L,g,[.5,g.lu*.3,.72,g.lu*.12],4);return g}
function deltoide(L,S,E,o){var k=o.k||[1,1,1],g=hueso(L,S,E,PDE,o.R||PIL,{k0:k[0],k1:k[1],es:o.es||1,mb:[-.4,.12,.1,.1,.5,-.2],so:o.so||[1,3,1],b:o.b});raya(L,g,[-.2,-g.lu*.34,.12,-g.lu*.42,.44,-g.lu*.2],2);mancha(L,g,[-.16,g.lu*.74,-.08,g.lu*.46,.14,g.lu*.42,.24,g.lu*.62,.06,g.lu*.82],5);return g}
/* muslo con calzón, espinilla con bota, rodillera */
function muslo(L,H,K,o){var k=o.k||[1,1,1],es=o.es||1,g=hueso(L,H,K,PMU,o.R||PIL,{k0:k[0],k1:k[1],es:es,mb:[0,-.08,.35,.14,.7,.04,1,-.3],so:o.so,b:o.b});raya(L,g,[.3,-g.lu*.16,.6,-g.lu*.24,.9,-g.lu*.08],2);raya(L,g,[.44,g.lu*.36,.7,g.lu*.3],4);
 var c=o.cal==null?.3:o.cal;if(c>0){var h=hueso(L,H,K,PMU.map(function(v,i){return i%3?v+.8:v}),AZU,{k0:k[0],k1:k[1],es:es,b:(o.b||0),cl:function(){return A.U<c+.05*(1-A.w*A.w)}});sobre(L,h,h.R,h.g,function(s,w,A){return A.U>c+.05*(1-w*w)-3.4/h.l?null:null});L.f(h.te,h.bb,VER,function(x,y,A){return A.U>c+.05*(1-A.w*A.w)-4.4/h.l?planos(-.55*A.nx-.7*A.ny):null},{en:h.g});L.f(h.te,h.bb,ORO,function(x,y,A){var z=A.U-(c+.05*(1-A.w*A.w)-4.4/h.l);return z>-1.6/h.l&&z<=0?(A.nx+A.ny<0?4:2):null},{en:h.g})}return g}
function rodillera(L,x,y,a,k,o){o=o||{};var c=cos(a),s=sin(a);function Q(p){return mv(p,x,y,a,k,k)}var g=L.cur(Q([-10,-9.4,0,-12.4,10,-9.4,12,0,10,10,0,13.4,-10,10,-12,0]),VER,function(X,Y){var u=(X-x)*-.6-(Y-y)*.7;return u>4.6*k?4:u>-5*k?3:2},{li:0,so:o.so});
 L.ln(Q([-9.6,-8.6,0,-11.4,9.6,-8.6,11.2,0,9.4,9.2,0,12.4,-9.4,9.2,-11.2,0,-9.6,-8.6]),ORO,function(u){return u<.18||u>.72?4:2},{en:g,sp:1});espiga(L,Q,0,-6.4,3,5,6,3,2.4,VER,5,g);return g}
/* bota de agujeta. fa ángulo de la punta, fx escorzo del pie, fr dónde queda el frente de la caña (-1..1), col=[dx,dy] arrastre de las agujetas */
function bota(L,K,T_,o){o=o||{};var k=o.k||[1,1,1],es=o.es||1,fa=o.fa||0,fx=(o.fx==null?1:o.fx)*(o.pes||1),kk=k[2],x=T_[0],y=T_[1],R=o.R||AZU,fr=o.fr==null?.1:o.fr;
 function P(p){var r=[],c=cos(fa),s=sin(fa);for(var i=0;i<p.length;i+=2){var u=p[i]*fx*kk,v=p[i+1]*kk;r.push(x+u*c-v*s,y+u*s+v*c)}return r}
 function pie(){var su=L.cur(P([-9,5.4,-9.4,10.6,-4,12.4,6,12.6,16,12.4,22.4,11,23,7,14,5]),BLA,2,{li:0,D:4,so:o.so});L.ln(P([-8.4,8.4,4,9.6,21.6,8.2]),BLA,3,{en:su,sp:1});L.ln(P([-8.6,11,6,12,20,11]),BLA,1,{en:su,sp:1});
  var c=L.cur(P([-7.6,-7,-9.2,0,-8.8,7.6,0,8.6,12,8.6,21.4,7.6,21.6,3.4,16.4,-.8,9.4,-3.4,6.4,-8]),R,3,{li:0,D:5}),fl_=fx<0;L.cur(P([-9,2,-2,4.6,8,4.8,22,3.6,22,9,-9,9]),R,2,{en:c});L.cur(P([-6,-6,-7.4,0,-4,1,-2,-6]),R,fl_?2:4,{en:c});
  var pu=L.cur(P([13.6,-1,17.6,.4,21.6,3.6,21.6,7.6,16,8.6,12,8.4,11,3.6]),VER,function(X,Y){return Y<y+3.4*kk&&(X-x)*(fx<0?-1:1)*1<17*kk*ab(fx)?4:3},{li:0,D:4});L.ln(P([12.4,7.4,21,6.4]),VER,2,{en:pu});
  [[4,-5,9.4,-1.6],[7,-3.4,12.2,.4]].forEach(function(q){L.ln(P(q),ORO,4,{en:c})})}
 function cana(){var g=hueso(L,K,T_,PES,R,{k0:k[1],k1:k[2],es:es,mb:[0,-.1,.28,.12,.6,0,1,-.2],b:o.b,so:o.so});var n=6,i;for(i=0;i<n;i++){var u=.24+i*.125,v=u+.125,w=.42*(1-i*.03);raya(L,g,[u,fr-w,v,fr+w],i%2?3:4,ORO);raya(L,g,[u,fr+w,v,fr-w],3,ORO)}raya(L,g,[.22,fr-.5,.98,fr-.42],1);raya(L,g,[.22,fr+.5,.98,fr+.42],1);
  L.f(g.te,g.bb,VER,function(x,y,A){return A.U<.2&&A.U>.02?(A.U>.165?1:planos(-.55*A.nx-.7*A.ny)):null},{en:g.g});
  if(o.col!==0){var c=o.col||[0,0],q=g.pt(.22,fr);[[-1,0],[1,1]].forEach(function(e){var s=e[0],p=[q[0],q[1],q[0]+s*4+c[0]*.3,q[1]+4+c[1]*.3,q[0]+s*5.4+c[0]*.7,q[1]+10+c[1]*.7+e[1],q[0]+s*3.6+c[0],q[1]+16+c[1]+e[1]*2];L.ln(p,ORO,function(u){return u<.7?4:3},{sp:1});L.pt(p[6],p[7]+1,ORO,5)});L.ell(q[0],q[1]+.4,1.9*kk,1.6*kk,ORO,4,{li:0})}
  return g}
 if(o.pa===0){pie();return cana()}var g=cana();pie();return g}
/* cinturón de campeón: correa, dos placas de lado y la grande con espiga y una gema */
function cinturon(L,B,o){o=o||{};var i,p=[],k=B.k,yk=o.dy||0;function so(w){var c=B.wf(0);return .872+yk+.03*(1-(w-c)*(w-c))}for(i=0;i<=16;i++){var w=-1.04+i*.13,q=B.F(so(w),w);p.push(q[0],q[1])}for(i=16;i>=0;i--){w=-1.04+i*.13;q=B.F(so(w)+.115,w);p.push(q[0],q[1])}
 var g=L.poly(p,ORO,function(x,y){return x<B.F(.9,-.3)[0]?2:1},{li:0,so:[0,3,1]});var t=[],u=[];for(i=0;i<=16;i++){w=-1.04+i*.13;q=B.F(so(w)+.012,w);t.push(q[0],q[1]);q=B.F(so(w)+.1,w);u.push(q[0],q[1])}L.ln(t,ORO,function(a){return a<.6?4:3},{en:g});L.ln(u,ORO,3,{en:g});
 function pla(f,rx,ry,gem){var w=B.wf(f),e=mx(.3,cos(cl(f*PI/2+B.yw,-1.5,1.5))),c=B.F(so(w)+.056,w),a=B.gi*.5+w*-.16;function Q(p){var r=[];for(var i=0;i<p.length;i+=2){var X=p[i]*rx*e*k,Y=p[i+1]*ry*k,co=cos(a),s=sin(a);r.push(c[0]+X*co-Y*s,c[1]+X*s+Y*co)}return r}
  if(ab(f*PI/2+B.yw)>1.3)return;var h=L.cur(Q([-1,-.2,-.78,-.8,-.3,-.72,0,-1.05,.3,-.72,.78,-.8,1,-.2,.82,.52,.42,.8,0,1.12,-.42,.8,-.82,.52]),ORO,3,{li:0,so:[1,2,1],D:5});
  L.cur(Q([-1.2,-1.2,.3,-1.2,-.1,-.2,-.5,.6,-1.2,1]),ORO,4,{en:h});L.cur(Q([.5,-1.2,.8,-.2,.4,.6,-.2,1.2,1.3,1.3,1.3,-1.2]),ORO,2,{en:h});
  if(gem){/* dos élitros grabados que se abren desde la gema */[-1,1].forEach(function(s){L.ln(Q([s*.2,-.62,s*.62,-.5,s*.8,-.12,s*.62,.3,s*.24,.6]),ORO,1,{en:h,sp:1});L.ln(Q([s*.3,-.26,s*.6,-.1]),ORO,s<0?2:1,{en:h});L.ln(Q([s*.3,.12,s*.52,.22]),ORO,s<0?2:1,{en:h})});espiga(L,Q,0,-.86,1,.4,.24,.16,.14,ORO,5,h);espiga(L,Q,0,.62,1,.4,.22,.16,.14,ORO,5,h);
   var z=Q([0,0]);L.ell(z[0],z[1],4*k*mx(.6,e),4.6*k,VER,3,{li:0});L.ell(z[0]+1*k,z[1]+1.4*k,2.6*k*e,2.7*k,VER,2,{on:1,mg:1});L.ell(z[0]-1.2*k,z[1]-1.6*k,1.6*k*e,1.6*k,VER,5,{on:1,mg:1});z=Q([-.72,-.5]);L.rec(rd(z[0]),rd(z[1]),2,1,ORO,5,{on:1,mg:1})}
  else{z=Q([0,0]);L.ell(z[0],z[1],2.4*k*e,2.6*k,VER,4,{li:0});L.rec(rd(z[0]-1),rd(z[1]-1.4),1,1,VER,5,{on:1,mg:1})}}
 pla(-.66,8,8.4,0);pla(.66,8,8.4,0);pla(0,14.6,12.6,1);return g}
function calzon(L,B,o){o=o||{};var z=o.e||0,a=B.F(.88,-1),b=B.F(.88,1),c=B.F(1+z*.4,.86),d=B.F(1.12+z,.3),e=B.F(1.12+z,-.34),f=B.F(1+z*.4,-.9);return L.cur([a[0],a[1],b[0],b[1],c[0],c[1],d[0],d[1],e[0],e[1],f[0],f[1]],AZU,function(x,y){return x<a[0]+14?3:x<b[0]-16?2:1},{li:0})}
/* ═════════ 08 · LA ESQUINA: poste, cuerdas de neón, capa ═════════ */
var PX_=126;
function cuerda(L,x0,y0,x1,y1,R,o){o=o||{};var p=[],i,n=14,s=x1>x0?1:-1;for(i=0;i<=n;i++){var u=i/n,z=sin(u*PI),d=o.pi?mx(0,1-ab(mz(x0,x1,u)-o.pi[0])/o.pi[2])*o.pi[1]:0;p.push(mz(x0,x1,u),mz(y0,y1,u)+(o.ca||2)*z+(o.vi||0)*sin(u*PI*3+(o.ph||0))*z+d,2.3)}var T=tubT(p,2);
 function luz(A){var u=A.u;if(u>.7){var z=(u-.7)/.3,c=md(A.s,13);if(c/13<z*.86)return 0}return 1}
 L.f(T.te,T.bb,R,function(x,y,A){if(!luz(A))return null;return A.w*s<-.45?2:ab(A.w)<.34?4:3},{fx:1,li:0,so:o.so});return T}
function poste1(L,E,w){var x=PX_,q=E.apl||0,yT=172+q*7+(E.py||0),yB=210+q*1.4+(E.py||0),b=q*2.4,g,i,y0=E.py||0;
 /* base de fierro */
 g=L.rec(x-7,yB-2,14,18-q,ACE,function(X){return X<x-4?4:X<x+1?3:X<x+4?2:1},{li:0});L.poly([x-26,223+y0,x-20,216+y0,x+20,216+y0,x+26,223+y0],ACE,function(X,Y){return Y<218.4+y0?4:X<x-6?3:2},{li:0,so:0});L.poly([x-26,223+y0,x+26,223+y0,x+26,226+y0,x-26,226+y0],ACE,1,{li:0});[-17,17].forEach(function(d){L.ell(x+d,219.4+y0,2.6,1.7,ACE,4,{li:0});L.rec(x+d-1,218+y0,2,1,ACE,5,{on:1,mg:1})});
 /* cuerdas y tensores */
 [[-1,yT+10,13,190+(E.cy||0),NEO,0],[1,yT+10,251,188+(E.cy||0),NEO,.7],[-1,yT+29,22,214,CEN,1.6],[1,yT+29,243,213,CEN,2.3]].forEach(function(c,i){var s=c[0],X=x+s*(17+b);cuerda(L,X+s*9,c[1],c[2],c[3]+y0*.4,c[4],{vi:(E.vib||0)*(i>1?.6:1),ph:(E.vph||0)+c[5]*2,ca:3,pi:i===1&&E.pisa?[E.pisa[0],E.pisa[1],54]:null});
  var t=L.tubo([X-s*2,c[1],3.6,X+s*5,c[1],3,X+s*11,c[1]+.4,2.6],ACE,function(a,b,A){return A.ny<-.3?4:A.ny<.4?3:1},{li:0});L.ln([X+s*3,c[1]-3,X+s*3,c[1]+3],ACE,0,{en:t});L.ln([X+s*6,c[1]-3,X+s*6,c[1]+3],ACE,0,{en:t})});
 /* colchoneta */
 g=L.cur([x-15,yT-1,x-17,yT+3,x-18-b,mz(yT,yB,.5),x-17-b*.4,yB-3,x-14,yB,x+14,yB,x+17+b*.4,yB-3,x+18+b,mz(yT,yB,.5),x+17,yT+3,x+15,yT-1],ROJ,3,{li:0,D:4});
 L.cur([x+4,yT-4,x+7+b*.5,mz(yT,yB,.5),x+4,yB+3,x+30,yB+3,x+30,yT-4],ROJ,2,{en:g});L.cur([x+13,yT-4,x+15+b,mz(yT,yB,.5),x+13,yB+3,x+30,yB+3,x+30,yT-4],ROJ,1,{en:g});L.cur([x-15,yT+3,x-16-b,mz(yT,yB,.5),x-14.4,yB-4,x-10.6,yB-4,x-11.6-b,mz(yT,yB,.5),x-11,yT+3],ROJ,4,{en:g});
 if(q>.3)[[-8,.42,6,.5],[-6,.6,8,.56]].forEach(function(r){L.ln([x+r[0]-6,mz(yT,yB,r[1]),x+r[0]+4,mz(yT,yB,r[1]+.05),x+r[2]+6,mz(yT,yB,r[3])],ROJ,1,{en:g,sp:1})});
 /* costura, cinchos y espiga bordada */
 [.17,.83].forEach(function(u){var y=mz(yT,yB,u),bb=b*(u<.5?.4:.6);L.poly([x-18-bb,y-1.8,x,y,x+18+bb,y-1.8,x+18+bb,y+2,x,y+3.8,x-18-bb,y+2],BLA,function(X,Y){return X<x-8?3:X<x+7?2:1},{en:g});L.ln([x-18-bb,y+2.4,x,y+4.2,x+18+bb,y+2.4],ROJ,1,{en:g})});
 for(i=0;i<3;i++){var ye=mz(yT,yB,.36+i*.125),W=8.6-i*1.4;L.poly([x-1-W,ye,x-1,ye+3.4,x-1+W,ye,x-1+W,ye+2.6,x-1,ye+6,x-1-W,ye+2.6],ORO,function(X){return X<x-1?4:3},{en:g})}
 /* tapa de arriba, donde se para */
 var t=L.cur([x-16,yT+1,x-13,yT-5,x-4,yT-7,x+8,yT-7,x+15,yT-4,x+17,yT+1,x+8,yT+3,x-8,yT+3],ROJ,function(X,Y){return X<x+4?4:3},{li:0,D:4});L.ln([x-14,yT,x-2,yT+1.6,x+14,yT],ROJ,2,{en:t,sp:1});return yT}
/* capa al viento. a: ángulos (grados) de la orilla baja y la alta; l: largos */
function suave(a){return Array.isArray(a)&&a.length>4?sp(a,2,0,8):a}
function capa(L,H,c,w){var nu=c.nu||44,nv=c.nv||26,R=[],i,j,la=c.lag==null?2.4:c.lag,Ca=suave(c.a),Cl=suave(c.l),Cz=suave(c.z||[0,0,1,0]);for(j=0;j<=nv;j++)R.push(H(j/nv*la));var n2=c.pl||3.4,on=c.on==null?8:c.on,ve=c.ve||1,nw=c.nw||1.15,cv=c.cv||0,J0=R[0];
 function P(u,v){var J=R[rd(v*nv)],A1=J.cA,B1=J.cB,a=(lut(Ca,u)+cv*v)*GR,l=lut(Cl,u),x=mz(A1[0],B1[0],u),y=mz(A1[1],B1[1],u)+(c.hu||0)*sin(u*PI),
   f=v*nw*TAU-w*ve+u*2.2,e=Math.pow(v,.85),m=sin(f)*on*e,z=cos(f)*on*1.7*e,g=u*n2*TAU+v*1.5+sin(w*ve-v*3)*.4,fz=(c.fz==null?5:c.fz)*(.3+.7*v);z+=cos(g)*fz*1.5;l*=1+.045*sin(g+.6)*v;
   var ca=cos(a),sa=sin(a);x+=ca*l*v-sa*(m+sin(g)*fz*.5);y+=sa*l*v+ca*(m+sin(g)*fz*.5);var pi=c.pi||219;if(y>pi){x+=(y-pi)*(c.px||-.4);y=pi+(y-pi)*.1}if(x<16)x=mx(5,16-(16-x)*.32);if(y<14)y=mx(5,14-(14-y)*.3);if(x>246)x=mn(258,246+(x-246)*.3);return[x,y,z+lut(Cz,u)*v]}
 return telaZ(L,nu,nv,P,function(u,v,de,l){var t=de?(l>.86?4:l>.62?3:l>.34?2:1):(l>.93?4:l>.77?3:l>.48?2:1);if(v<.12)t=mx(1,t-1);
   if(c.rota){var z=u*7.3,h=hh(fl(z),3,7),zf=z-fl(z);if(v>1-.42*h-.5*ab(zf-.5)*(.4+h))return null;if(v>.95-.42*h-.5*ab(zf-.5)*(.4+h))return[de?CAP:FOR,1];return[de?CAP:FOR,t]}
   if(de){if(v>.945||u<.022||u>.978)return[ORO,mn(4,t+1)];if(v>.925)return[CAP,0];var e=v*7.2+ab(u-.5)*5.2,q=e-fl(e);if(q<.17&&v>.2)t=mn(5,t+1);return[CAP,t]}
   if(v>.955)return[ORO,mx(1,t)];return[FOR,t]},{li:0,sg:c.sg||1,sb:c.sb,lr:CAP})}
/* cuello alto de la capa: dos hojas de forro con filo de oro que enmarcan la cabeza */
function cuelloCapa(L,B,o){o=o||{};var N=B.F(.03,0),a=o.a||0;[[1,[7,2,13,-14,25,-34,39,-46,40,-24,34,-4,24,8],2],[-1,[-6,3,-13,-14,-27,-36,-44,-50,-46,-24,-38,-3,-26,8],3]].forEach(function(e){var M=marcoP(N[0],N[1],a,o.k||1,1),g=L.cur(M(e[1]),FOR,function(X,Y){return e[2]},{li:0,D:6}),s=e[0],c=M([s*10,4]),d=e[1];
  for(var i=0;i<4;i++){var t=(i+.7)/4.4,q=M([mz(d[4],d[10],t),mz(d[5],d[11],t)]);L.tubo([c[0],c[1],.6,mz(c[0],q[0],.55),mz(c[1],q[1],.55),1.1,q[0],q[1],1.7],FOR,s<0?(i<2?4:2):(i<1?3:1),{en:g})}
  L.ln(M(d.slice(2,10)),ORO,s<0?4:3,{en:g,sp:1,g:2});L.ln(M(d.slice(6,14)),ORO,s<0?3:2,{en:g,sp:1})})}
function broches(L,B){var a=B.F(.085,-.56),b=B.F(.085,.74),c=B.F(.25,B.wf(-.04)),T=tubT([a[0],a[1],1.3,mz(a[0],c[0],.5)-1,mz(a[1],c[1],.62)+2,1.3,c[0],c[1],1.3,mz(b[0],c[0],.5)+1,mz(b[1],c[1],.62)+2,1.3,b[0],b[1],1.3],6);pinta(L,T,ORO,function(x,y,A){return md(A.s,4)<1.3?1:A.w<0?4:3},{li:0,so:[0,2,1]});[a,b].forEach(function(p,i){L.ell(p[0],p[1],4.6,4.4,ORO,i?3:4,{li:0});L.ell(p[0]+.5,p[1]+.5,2.4,2.2,VER,4,{on:1,mg:1});L.rec(rd(p[0]-1),rd(p[1]-1),1,1,VER,5,{on:1,mg:1})})}
/* ═════════ 09 · ESQUELETO ═════════ */
var CIC={idle:1,run:1,tired:1};
function pol(a,l){return[cos(a*GR)*l,sin(a*GR)*l]}
function juntas(E){var ca=E.ca,t=E.to,N=ma(ca,pol(t[0]-90,t[1])),T=asi(E.tz||{},{N:N,C:ca,cb:E.cb,yw:E.yt,br:E.br}),B=marcoT(T),hw=E.hw||[-1,1],J={ca:ca,N:N,T:T,B:B};J.hI=ma(B.F(.13,hw[0]),E.dI||[0,0]);J.hD=ma(B.F(.13,hw[1]),E.dD||[0,0]);
 J.cz=asi(E.cz,{x:N[0]+E.cz.dx,y:N[1]+E.cz.dy});["I","D"].concat(E.b2?["K","L"]:[]).forEach(function(s){var b=E["b"+s],h=s==="I"?J.hI:s==="D"?J.hD:J["h"+s]=ma(B.F(b.s||.3,b.w||0),[0,0]),e=ma(h,pol(b.a[0],b.l[0])),m=ma(e,pol(b.a[1],b.l[1]));if(b.f&&b.f[2]>0){m=[mz(m[0],b.f[0],b.f[2]),mz(m[1],b.f[1],b.f[2])];var e2=codo(h,m,b.l[0],b.l[1],b.r||1);e=[mz(e[0],e2[0],b.f[2]),mz(e[1],e2[1],b.f[2])]}J["e"+s]=e;J["m"+s]=m});
 var q=E.cw||[-.62,.62],sc=E.cs||.94;J.cI=B.F(sc,q[0]);J.cD=B.F(sc,q[1]);["I","D"].forEach(function(s){var p=E["p"+s];J["p"+s]=p.p;J["r"+s]=codo(J["c"+s],p.p,p.l[0],p.l[1],p.r)});
 J.cA=B.F(.07,-.86);J.cB=B.F(.05,.8);return J}
function historia(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=juntas(CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,i,n)))}return function(k){var x=f-k,i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)}}
function marcoZ(J,E){return marcoM(J.cz.x,J.cz.y,{a:J.cz.a,yw:J.cz.yw,k:J.cz.k})}
/* ═════════ 10 · FASE 1 · ENTRADA TRIUNFAL ═════════ */
function base1(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.5);return{w:w,ca:[117,152+b*.5],to:[13+c*.5,61+b*1.1],cb:4+b*.5,br:b*.7,yt:.36,tz:{k0:1.06},
  cz:{dx:9+c*.6,dy:-33-b*.4,a:.04+c*.018,yw:.6,k:1.24,par:[.12,.12],pin:[.16,.16],mx:.8,my:.35,cj:[0,0,.55,.55],sm:.7,ab:.1,sk:1,aw:1,di:0,mn:0},hw:[-1,1],
  bI:{a:[150,60],l:[36,30],f:[59,143,1],r:1,k:[1,1,1],ha:2.0,h:"puno",hk:1.12,es:-1},bD:{a:[8+c*1.4,13+c*2],l:[24,20],r:1,k:[1,1.18,1.36],ha:.3+c*.03,h:"senala",hk:1.38,es:1},
  pI:{p:[104,168],l:[47,43],r:1,k:[1.04,1.04,1],fa:2.6,fx:.8,es:1},pD:{p:[165,181],l:[45,45],r:-1,k:[1.04,1.1,1.1],fa:.3,fx:.95,es:-1},
  dD:[0,0],dI:[0,0],capa:{a:[0,98,.24,121,.56,184,.8,178,1,150],l:[0,96,.24,136,.4,116,.56,110,.8,98,1,84],z:[0,0,.5,0,.7,14,1,22],on:7,fz:6.4,pl:4.4,nw:1.3},an:[-6,-27,-15,-37,-31,-38,-47,-29,-57,-15],an2:[8,-28,8,-37,-4,-44,-20,-45,-34,-41],pisa:[166,9]}}
var D1={};
function brazo_(L,E,J,s,o){var b=E["b"+s];o=o||{};var q={k:b.k,es:b.eb||(s==="I"||s==="K"?-1:1),so:o.so,b:b.b,qu:E.qui};brazoS(L,J["h"+s],J["e"+s],q);deltoide(L,J["h"+s],J["e"+s],{k:b.k,es:q.es,b:b.b});if(E.qui)hombrera(L,J["h"+s],J["e"+s],{k:b.k,es:q.es,b:b.b,cr:E.qcr});(E.qui?antebrazoQ:antebrazo)(L,J["e"+s],J["m"+s],asi(q,{so:[1,3,1],cr:E.qcr}));if(o.mano!==0)mano_(L,E,J,s)}
function mano_(L,E,J,s){var b=E["b"+s],m=J["m"+s];(b.h==="puno"?puno:b.h==="senala"?senala:b.h==="apoyo"?apoyo:b.h==="cam"?punoCam:function(L,x,y,a,o){return mano(L,x,y,a,b.h,o)})(L,m[0],m[1],b.ha,{k:b.hk,es:b.es,ve:1,pa:b.pa,so:[2,3,1],l:b.lar,nu:E.b2,ga:E.qui?ESP:null})}
function pierna_(L,E,J,s,o){o=o||{};var p=E["p"+s],H=J["c"+s],K=J["r"+s],T_=J["p"+s],q={k:p.k,es:p.es};function m(){muslo(L,H,K,asi(q,{so:o.so}))}function b(){bota(L,K,T_,asi(q,{es:p.eb||p.es,fa:p.fa,fx:p.fx,fr:p.fr,col:o.col,pa:p.pa}))}if(p.or){m();b()}else{b();m()}rodillera(L,K[0]+(p.rx||0),K[1]+(p.ry||0),p.ra==null?at(T_[1]-K[1],T_[0]-K[0])-PI/2:p.ra,(p.k?p.k[1]:1)*.92,{so:[1,2,1]})}
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
/* tendido boca arriba en la lona: la panza es la montaña */
function tendido(L,E,J,H,w){var an=function(z){return marcoZ(H(z))};if(E.capa)capa(L,H,E.capa,E.wc==null?w:E.wc);pierna_(L,E,J,"I",{});calzon(L,J.B);pierna_(L,E,J,"D",{});var B=torso(L,J.T,{});cinturon(L,B);brazo_(L,E,J,"I",{so:[1,2,1]});cuello(L,B,J.cz);broches(L,B);antena(L,an,E.an,{ph:w,am:1});mascara(L,J.cz.x,J.cz.y,J.cz,{});antena(L,an,E.an2,{ph:w+.7,am:1});brazo_(L,E,J,"D",{so:[1,2,1]})}
function cuerpo1(L,E,J,H,w){if(E.lado===1){poste1(L,E,w);return tendido(L,E,J,H,w)}
 if(E.capa&&E.capaD!==1)capa(L,H,E.capa,E.wc==null?w:E.wc);if(E.tras)E.tras(L,E,J,H);
 if(E.sinCuello!==1)cuelloCapa(L,J.B,{a:(E.to[0]-8)*GR*.6});
 if(E.poste!==0&&E.posteA!==1)poste1(L,E,w);
 var an=function(z){var q=H(z);return marcoZ(q)};
 if(E.oD===0)brazo_(L,E,J,"D");
 calzon(L,J.B);pierna_(L,E,J,"D",{});var B=torso(L,J.T,{});cinturon(L,B);pierna_(L,E,J,"I",{so:[1,2,1]});
 cuello(L,B,J.cz);if(E.lado!==1){if(E.oI!==1)brazo_(L,E,J,"I",{so:[2,3,1]});broches(L,B)}
 antena(L,an,E.an,{ph:w});mascara(L,J.cz.x,J.cz.y,J.cz,{});antena(L,an,E.an2,{ph:w+.7});
 if(E.oI===1&&E.lado!==1)brazo_(L,E,J,"I",{so:[2,3,1]});if(E.oD!==0)brazo_(L,E,J,"D",{so:[2,4,1]})}
/* pinta en lienzo aparte cuando todo el cuerpo se corre; así el piso y el polvo no se mueven con él */
var AJ={1:{atb:{9:[-2,0]},hit:{1:[1,0]}},2:{run:{0:[3,0]},esp:{0:[5,-4],10:[0,-6],11:[0,-3]},burla:{0:[-2,0],11:[0,-4]},entra:{8:[2,0],11:[-1,0],12:[0,-3]},atb:{5:[0,-1],9:[0,-2]}},
 3:{tele:{7:[0,2]},ata:{5:[0,-1]},atb:{0:[0,3],1:[0,3],2:[0,4],4:[0,5],5:[0,-4]},esp:{9:[-4,0]},hit:{0:[0,5]},burla:{0:[0,-1],10:[0,3]},entra:{6:[-4,0],10:[0,-3]},ko:{0:[0,2],1:[0,2],2:[0,4]}}};
/* corrimientos finos para que nada toque la orilla en los cuadros de paso */
function ajusta(E,ph,st,f){var z=AJ[ph][st]&&AJ[ph][st][f];if(st==="tired"&&ph===3)z=[0,-2];if(z){E.dx=(E.dx||0)+z[0];E.dy=(E.dy||0)+z[1]}return E}
function monta(L,E,J,H,w,fn){if(E.antes)E.antes(L,E,J,H);if(E.solo)E.solo(L,E,J,H);else if(E.dx||E.dy){var Q=lienzoM();fn(Q,E,J,H,w);pegaT(L,Q,rd(E.dx||0),rd(E.dy||0))}else fn(L,E,J,H,w);if(E.despues)E.despues(L,E,J,H)}
function borde(L,no){no=[ORO,BLA,OJ1,ESP,CEN,FUZ].concat(no||[]);neonO(L,{R:CEN,lado:1,x0:118,y0:10,y1:222,se:7,u:.45,no:no});neonO(L,{R:NEO,lado:-1,x0:0,x1:150,y0:10,y1:218,se:4,u:.55,no:no.concat([FOR,NEO])})}
function fase1(st,f,n){var L=lienzoM(),E=ajusta(pose1(st,f,n),1,st,f),w=E.w,H=historia(pose1,st,f,n),J=H(0);if(E.posteA)poste1(L,E,w);monta(L,E,J,H,w,cuerpo1);borde(L);return L}
/* ═════════ EFECTOS PROPIOS ═════════ */
var FUZ=["#5a0b4a","#b3246a","#ff5a8a","#ffc27a","#fff6d0"]; /* fogonazo del golpe */
function onda(L,x,y,rx,ry,a0,a1,g,R,t,se){var n=26,p=[],i;for(i=0;i<=n;i++){var u=i/n,a=mz(a0,a1,u);p.push(x+cos(a)*rx,y+sin(a)*ry,mx(.5,g*sin(PI*(.06+.88*u))))}var T=tubT(p,2);L.f(T.te,T.bb,R,function(X,Y,A){if(hh(fl(A.s/11),se||1,3)<.2)return null;return ab(A.w)<.4?t:mx(0,t-1)},{fx:1,li:-1})}
function aroPiso(L,x,y,rx,R,t,se,g){var ry=rx*.24;L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry,d=sq(a*a+b*b);return ab(d-1)<(g||1.4)/rx*(1+ab(a)*.2)+ (g||1.4)/ry*ab(b)*.45},[mx(3,x-rx-3),y-ry-3,mn(260,x+rx+3),mn(229,y+ry+3)],R,function(X,Y){return hh(fl(at((Y-y)/ry,(X-x)/rx)*5),se||1,2)<.24||X<4||X>259||Y>228?null:t},{fx:1,li:-1,sb:1})}
/* golpe seco: fogonazo, rayos cortos y polvo que se abre a ras de piso. t 0,1,2,… */
function porrazo(L,x,y,k,t,se){if(t===0){rafaga(L,x,y-4*k,11,16*k,44*k,se,FUZ,3,-PI*1.02,PI*.02);destello(L,x,y-3*k,27*k,17*k,9,se,FUZ)}else if(t===1){rafaga(L,x,y-4*k,9,34*k,58*k,se,FUZ,2,-PI*1.02,PI*.02);destello(L,x,y-3*k,17*k,9*k,8,se+1,FUZ)}
 var r=[0,.8,1,.86,.6,.34][t],d=[0,16,28,38,46,52][t]*k,h=[0,2,5,8,11,14][t]*k;if(r){[-1,1].forEach(function(s,i){var X=x+s*d,p=[x+s*d*.35,y-1,4*k*r,X,y-2-h*.4,8.4*k*r,x+s*(d+13*k),y-1-h*.2,4.6*k*r];if(s<0)p=[p[6],p[7],p[8],p[3],p[4],p[5],p[0],p[1],p[2]];polvo(L,p.map(function(v,j){return j%3===0?cl(v,16,247):v}),se+i)})}}
/* grietas a ras de piso, en perspectiva: se abren a los lados, casi nada hacia abajo */
function grietas(L,x,y,n,l,se){for(var i=0;i<n;i++){var a=(i+.5+(hh(i,se,1)-.5)*.6)/n*TAU,d=l*(.7+hh(i,se,2)*.6),X=x,Y=y-1,p=[X,Y],j;for(j=1;j<5;j++){var q=a+(j%2?.5:-.5)*(hh(j,se+i,3)*.8+.3);X+=cos(q)*d/4;Y=mn(227,Y+sin(q)*d/4*.26);p.push(X,Y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}}
/* sudor y gotas de esfuerzo */
function sudor(L,x,y,n,t,se,k){for(var i=0;i<n;i++){var a=mz(-2.7,-.45,(i+hh(i,se,1)*.6)/n),r=(k||26)*(.5+t*.8),X=x+cos(a)*r,Y=y+sin(a)*r*.8+t*t*16;if(X<6||X>257||Y<6)continue;L.tubo([X,Y,1.7*(1.1-t*.6),X-cos(a)*4,Y-sin(a)*4+2,.4],CEN,3,{li:0,v:1})}}
/* ═════════ 10b · FASE 1 EN MOVIMIENTO ═════════ */
var AN1={ca:[112,157],to:[-8,57],cb:1,yt:-.3,hw:[-.92,1],cz:{dx:13,dy:-31,a:.03,yw:.85,par:[.2,.2],mx:1,my:.25,cj:[-1.2,-1.2,1.5,1.5],sm:-.4,di:1,ab:.1,aw:1.1},bI:{a:[200,268],l:[38,33],f:[59,143,0],k:[1,1.08,1.1],ha:-1.5,hk:1.2},bD:{a:[2,-4],l:[26,22],h:"abierta",ha:-.1,hk:1.16}},
 ME1={ca:[118,155],to:[8,58],yt:.35,hw:[-.8,.96],cz:{dx:8,dy:-31,a:.04,yw:.8,par:[0,0],mx:1,my:.2,cj:[-1,-1,1.6,1.6],sm:-.3,di:0,ab:.7,aw:1.1},bI:{a:[150,14],l:[27,24],f:[59,143,0],k:[1.1,1.35,1.6],ha:.1,hk:1.7},bD:{a:[60,120],l:[28,26],h:"puno",ha:2,hk:1.06}},
 GO1={ca:[126,155],to:[31,60],cb:0,yt:.95,hw:[-.42,.62],cz:{dx:3,dy:-32,a:.14,yw:1,par:[0,0],mx:1,my:.15,cj:[-1,-1,1.6,1.6],sm:-.3,di:0,ab:1,aw:1.15},bI:{a:[0,-3],l:[42,34],f:[59,143,0],k:[1.12,1.16,1.24],ha:-.05,hk:1.32},bD:{a:[146,-164],l:[30,30],h:"puno",ha:-2.9,hk:1.06}};
D1.idle=function(f,n,E,w){var q=[.12,.12,.1,.08,.1,.12,.4,1,.55,.2,.12,.12][f],m=[.8,.8,.85,.9,.95,1,1,.9,.7,.7,.75,.8][f];E.cz.par=[q,q];E.cz.mx=m;E.vib=1.2;E.vph=w*2;/* el dedo insiste: tú, sí, tú */var t=[0,0,0,0,0,0,0,0,1.6,-1,1,0][f];E.bD.l=[E.bD.l[0]-t,E.bD.l[1]-t*.6];E.bD.ha+=t*-.03;E.cz.ab=.1+mx(0,sin(w-.6))*.05;return E};
/* ── avanza: brinca con todo y poste; cae pesado ── */
D1.run=function(f,n,E,w){var aire=f>=2&&f<=9,u=(f-1.4)/8.2,y=aire?-19*4*u*(1-u):0,ap=[1.15,.7,-.1,-.22,-.16,-.06,0,0,-.06,-.12,.35,1][f],ba=[13,10,4,1,3,5,7,8,7,6,8,12][f],lv=[12,4,-6,-10,-8,-3,2,7,11,13,16,16][f];
 var br=[26,20,4,-14,-24,-26,-20,-10,2,14,22,27][f];E=anima(E,[[0,{to:[19+[3,1,-3,-6,-5,-3,0,3,5,6,6,5][f],58],cz:{dx:13,dy:-30,par:[.08,.08],mx:1,my:.3,cj:[-.4,-.4,1,1],sm:.2,di:1,ab:.1},bD:{a:[14+br,-6+br*1.3],l:[27,26],h:"puno",ha:-.3+br*.022,hk:1.2},an:[-6,-27,-18,-33,-36,-31,-52,-20,-62,-7],an2:[8,-28,6,-35,-10,-38,-30,-35,-46,-26]}]],0);
 E.ca[1]+=ba;E.to[1]-=ba*.5;E.cz.a+=ba*.008;E.cz.dy+=ba*.45;E.bI.f=[59-ba*.2,143+ba*.9,1];E.bD.a=[E.bD.a[0]-lv*1.4,E.bD.a[1]-lv*1.8];E.apl=ap;E.dy=y;E.vib=[8,6,4,3,2,2,1,1,2,2,5,8][f]*(f%2?-1:1);E.vph=0;E.cy=[7,4,-2,-5,-3,1,4,6,8,8,9,9][f];
 E.wc=w*1;E.capa.a=E.capa.a.map(function(v,i){return i%2?v+lv*1.3+4:v});E.capa.on=8.4;E.pisa=[165,9+ap*3];
 E.antes=function(L){if(f<4||f===11){var t=(f+1)%12+0;if(t>0&&t<5){[[96,-1],[158,1]].forEach(function(p,i){var r=[0,.7,1,.8,.45][t],d=[0,6,14,22,28][t];polvo(L,p[1]<0?[p[0]-d-10,223,4*r,p[0]-d,222-t,7.4*r,p[0]-2,223,4*r]:[p[0]+2,223,4*r,p[0]+d,222-t,7.4*r,p[0]+d+10,223,4*r],7+i)})}}if(aire)aroPiso(L,126,223,30-ab(y)*.3,CAP,1,3,1)};return E};
/* ── aviso: tuerce el torso hacia atrás, brazo cargado, las cuerdas zumban ── */
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,AN1,"o"],[7,AN1]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.3):[0,0];E.ca=[E.ca[0]+t[0],E.ca[1]+(f>3?1:0)];E.bI.a=[E.bI.a[0]+t[1]*1.6,E.bI.a[1]+t[0]*2.2];E.w=f<4?f*.4:v*TAU;E.apl=[.1,.3,.5,.6,.6,.7,.6,.7][f];E.vib=[1,2,3,4,5,5,5,5][f];E.vph=f*2.2;E.capa.on=f<4?6.4:8.4;
 E.despues=function(L,E,J){var x=J.mI[0]+2,y=J.mI[1]-16,i;if(f>1)for(i=0;i<7;i++){var u=md((f<4?f*.2:v)+i/7,1),a=i*2.4,r=(1-u)*40+15,X=x+cos(a)*r,Y=y+sin(a)*r*.9;if(X>6&&Y>6&&u>.15)L.tubo([X,Y,1.6*u+.4,X+cos(a)*7*(1-u),Y+sin(a)*7*(1-u),.4],FUZ,2+i%2,{fx:1,li:-1})}if(f>3)chispa_(L,x+(f%2?10:-9),y-(f%2?6:2),f%2?7:4,AMA)};return E};
/* ── lazo al cuello: gira todo el torso y el brazo barre el frente ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN1,"o"],[2,AN1],[3,ME1,"i"],[4,entre(E,ME1,GO1,.8),"l"],[5,GO1,"o"],[6.7,GO1],[8.6,entre(E,GO1,{bI:{f:[59,143,.4]},bD:{a:[58,-78],l:[26,24],h:"puno",ha:-1.4}},.7),"io"],[10,{bD:{a:[20,-16],h:"puno",ha:-.2},bI:{f:[59,143,.9]}},"io"],[11.7,{},"io"]],f);if(f===5)E.ca=[E.ca[0]+2,E.ca[1]];E.apl=[.3,.6,.7,.1,-.1,.5,.4,.2,0,0,0,0][f];E.vib=[1,2,3,6,8,9,7,5,3,2,1,1][f]*(f%2?-1:1);E.w=f*.55;
 var g=[0,10,14,-20,-46,-52,-34,-10,6,8,4,0][f];E.capa.a=E.capa.a.map(function(v,i){return i%2?v+g*(1-i/12):v});E.capa.on=[6,7,8,12,13,11,9,8,7,7,6,6][f];
 if(f>4&&f<9)E.oD=0;E.antes=function(L){if(f===3)media(L,122,96,96,40,PI*1.06,PI*.62,16,FUZ)};
 E.despues=function(L,E,J){if(f===4)media(L,126,98,112,44,PI*.98,PI*.12,20,FUZ);if(f===5){media(L,130,98,116,42,PI*.8,-.1,15,FUZ);destello(L,234,J.mI[1],22,22,9,3,FUZ);rafaga(L,234,J.mI[1],8,18,34,4,FUZ,3,-1.9,1.9)}if(f===6){media(L,130,98,117,43,PI*.5,-.06,7,FUZ);rafaga(L,234,J.mI[1],7,26,40,4,FUZ,2,-1.7,1.7)}};return E};
/* ── azotón: brinca del poste y cae de codo; rebota y se vuelve a trepar ── */
D1.atb=function(f,n,E,w){var A={ca:[116,160],to:[20,50],cz:{dx:12,dy:-29,a:.1,par:[.3,.3],my:.8,cj:[-1,-1,1.2,1.2],di:1,sm:-.2},bI:{a:[160,200],l:[36,30],f:[59,143,0],ha:3.4},bD:{a:[60,120],l:[28,28],h:"puno",ha:2,hk:1.1}},
  V={ca:[128,122],to:[46,56],cz:{dx:17,dy:-18,a:.2,par:[0,0],my:.9,cj:[-1,-1,1.4,1.4],ab:.8,di:0,sm:-.2,k:1.18},bI:{a:[200,238],l:[36,30],f:[59,143,0],ha:-1.9,k:[1,1,1]},bD:{a:[-46,-150],l:[34,28],h:"puno",ha:-2.4,hk:1.08,k:[1,1.05,1]},pI:{p:[62,126],l:[44,40],fa:2.2,r:1},pD:{p:[92,154],l:[46,42],fa:1.5,r:-1}},
  C={ca:[128,176],to:[70,56],cb:-3,yt:.1,cz:{dx:19,dy:-8,a:.34,par:[0,0],my:.6,cj:[-1,-1,1.6,1.6],ab:1,di:0,sm:-.3},bI:{a:[214,256],l:[34,32],f:[59,143,0],ha:-1.6,k:[1,1,1]},bD:{a:[58,-66],l:[32,30],h:"puno",ha:-1.2,hk:1.12,k:[1.1,1.2,1.1]},pI:{p:[46,146],l:[46,42],fa:2.6,r:1},pD:{p:[70,196],l:[48,44],fa:2.4,r:1}},
  R={ca:[126,162],to:[24,52],cz:{dx:12,dy:-29,a:.1,par:[.2,.2],my:.6,di:1,sm:0},bI:{a:[166,60],l:[36,30],f:[62,150,.6]},bD:{a:[40,70],l:[28,26],h:"puno",ha:1.4,hk:1.1}};
 E=anima(E,[[-1,{}],[1.4,A,"o"],[2,A],[3,V,"o"],[4,entre(E,V,C,.62),"i"],[5,C,"l"],[7.3,C],[8.2,entre(E,C,V,.45),"io"],[9,entre(E,V,R,.5),"io"],[9.8,R,"i"],[11.3,{},"o"]],f);
 E.apl=[.3,.9,1,-.4,-.1,.4,.2,.1,0,-.1,1.1,.4][f];E.vib=[1,3,3,9,7,9,8,6,4,3,8,5][f]*(f%2?-1:1);E.pisa=f>2&&f<10?null:E.pisa;E.w=f*.6;
 var g=[0,-6,-8,50,72,96,64,24,10,60,30,8][f];E.capa.a=E.capa.a.map(function(v,i){return i%2?v+g*(.4+i/16):v});E.capa.l=E.capa.l.map(function(v,i){return i%2?v*[1,1,1,.86,.8,.72,.8,.9,.9,.8,.9,1][f]:v});E.capa.on=8;if(f===5||f===6){E.ca=[E.ca[0],E.ca[1]+(f===5?3:1)]}
 E.antes=function(L){if(f>4&&f<11)grietas(L,196,221,7,44,5)};
 E.despues=function(L,E,J){if(f===3)rafaga(L,126,176,7,10,46,3,BLA,2,-2.5,-.6);if(f===4){media(L,136,150,96,104,-1.1,.4,13,FUZ)}if(f>=5&&f<10)porrazo(L,J.eD[0],220,1.12,f-5,6)};return E};
/* ── especial: truena los nudillos y ruge; tiemblan cuerdas y lona ── */
D1.esp=function(f,n,E,w){var N={ca:[118,152],to:[4,63],yt:.12,cz:{dx:7,dy:-31,a:.06,yw:.4,par:[.45,.45],my:.7,mx:.2,cj:[0,0,1,1],sm:.5,sk:1,di:1,ab:.05},bI:{a:[118,24],l:[38,34],f:[59,143,0],h:"puno",ha:.25,hk:1.26,k:[1,1.12,1.2]},bD:{a:[70,164],l:[33,33],h:"puno",ha:2.95,hk:1.26,k:[1,1.12,1.2]}},
  S={ca:[118,151],to:[2,66],yt:.2,br:2.4,cz:{dx:6,dy:-31,a:-.12,yw:.5,par:[.75,.75],pin:[.5,.5],mx:.3,my:-.6,cj:[-1.8,-1.8,1.9,1.9],sm:-.2,di:0,ab:1.5,aw:1.3,mn:1},bI:{a:[166,96],l:[38,34],f:[59,143,0],h:"puno",ha:1.5,hk:1.26,k:[1.06,1.12,1.12]},bD:{a:[14,84],l:[36,34],h:"puno",ha:1.6,hk:1.26,k:[1.06,1.12,1.12]}},v=f>=4&&f<=8,q=(f-4)/5,t=v?tiembla(f,1.3):[0,0];
 E=anima(E,[[-1,{}],[.9,N,"o"],[2.4,N],[3.8,S,"x"],[8.4,S],[11.7,{},"io"]],f);E.bD.es=f>0&&f<10?-1:1;E.w=v?q*TAU:f*.3;E.ca=[E.ca[0]+t[0],E.ca[1]];E.cz.a+=v?sin(q*TAU*2)*.04:0;E.apl=v?.2+(f%2)*.2:0;E.vib=[1,2,2,6,9,9,9,9,9,6,3,1][f]*(f%2?-1:1);E.vph=v?q*TAU*2:0;E.capa.on=v?11:7;if(v){E.capa.a=E.capa.a.map(function(x,i){return i%2?x+10:x})}
 E.antes=function(L){if(f>2&&f<11)for(var i=0;i<3;i++){var u=md(q+i/3,1);if(v||f===3&&i===0||f>8&&u<.3+0*i)aroPiso(L,126,220,26+u*104,i%2?CEN:NEO,u<.7?2:1,i+2,1.8-u)}};
 E.despues=function(L,E,J){if(f===1||f===2){var x=(J.mI[0]+J.mD[0])/2,y=(J.mI[1]+J.mD[1])/2;rayitas(L,x,y,24,f===1?34:38,3,-2.2,-1,AMA);rayitas(L,x,y,24,f===1?33:36,3,.9,2.2,AMA)}
  if(v||f===3){var c=marcoZ(J)([4,18]);for(var i=0;i<3;i++){var u=md(q+i/3+.01,1),r=36+u*78;if(f===3&&i)continue;onda(L,c[0]+6,c[1],r,r*.9,-.62,.62,3.4*(1-u*.6),i%2?CEN:FUZ,3,i+2);onda(L,c[0]-4,c[1]-4,r,r*.8,PI-.5-0,PI+.42,3*(1-u*.6),i%2?CEN:FUZ,3,i+5)}
   for(i=0;i<8;i++){var z=md(q+i*.37,1),X=[34,58,84,168,190,212,234,20][i],Y=219-z*[26,40,30,34,46,28,36,20][i];L.ell(X,Y,2.1*(1-z*.6),1.7*(1-z*.6),POL,z<.5?3:2,{fx:1,li:-1})}}};return E};
/* ── cansado: hincado al pie del poste, colgado de la cuerda, se jala la máscara para que entre aire ── */
D1.tired=function(f,n,E,w){var b=(1-cos(w))*.5,s=sin(w),c=sin(w-.9);E=anima(E,[[0,{ca:[112,178],to:[10,54],cb:5,yt:.3,cz:{dx:12,dy:-24,a:.22,yw:.55,par:[.62,.62],mx:.3,my:1,cj:[.4,.4,-1.3,-1.3],sm:-.8,ab:.5},bI:{a:[96,-20],l:[36,36],f:[106,126,1],r:1,h:"pinza",ha:-.35,hk:1.1,es:1},bD:{a:[26,76],l:[34,30],h:"floja",ha:1.5,hk:1.1,k:[1,1,1]},pI:{p:[38,206],l:[44,46],fa:2.95,fx:1,r:-1},pD:{p:[164,208],l:[46,42],fa:.08,fx:1,r:-1},capa:{a:[0,94,.24,106,.56,146,.8,140,1,122],l:[0,104,.24,116,.4,118,.56,108,.8,96,1,84],on:3},an:[-6,-27,-18,-33,-34,-28,-46,-12,-50,6],an2:[8,-28,20,-36,34,-32,44,-16,46,0]}]],0);
 E.pisa=[188,14];E.ca[1]-=b*1;E.to[1]+=b*3.4;E.br=b*2.2;E.cz.dy-=b*.6;E.cz.a+=c*.03;var j=f>4&&f<8?[1,.6,1][f-5]:0;E.bI.f=[107+c*.6-j*5,124-b*3.4+j*4,1];E.cz.ab=.35+b*.5;E.cz.mn=j*.8;E.capa.pi=219;E.capa.px=-.6;E.vib=1;E.vph=w;E.oI=1;E.des=1;
 E.despues=function(L,E,J){if(f>2&&f<7){var y=(f-2)*7,p=marcoZ(J)([-22,-10]);L.tubo([p[0]-2,p[1]+y,2.2,p[0]-2,p[1]+y-5,.5],CEN,3,{li:0,v:1})}};return E};
/* ── golpe ── */
D1.hit=function(f,n,E,w){E=anima(E,[[0,{ca:[110,151],to:[-16,63],cb:7,yt:.1,cz:{dx:-3,dy:-33,a:-.34,yw:.3,par:[1,1],cj:[-1.6,-1.6,1.8,1.8],sm:-1,di:1,ab:.5,aw:1.2},bI:{a:[200,256],l:[30,28],f:[59,143,0],h:"garra",ha:-1.9,hk:1.05},bD:{a:[-26,-58],l:[30,24],h:"garra",ha:-1,hk:1.1,k:[1,1.05,1.08]},pD:{p:[165,181],l:[47,47]}}],[1,{ca:[111,152],to:[-10,62],cb:6,cz:{dx:0,dy:-32,a:-.24,par:[.9,1],cj:[-1,-1,1,1],sm:-1,di:1,ab:.4},bI:{a:[192,240],l:[31,28],f:[59,143,0],h:"garra",ha:-2.1,hk:1.05},bD:{a:[-22,-50],l:[30,26],h:"garra",ha:-.9,hk:1.16}},"o"],[2,{ca:[118,155],to:[18,58],cz:{a:.1,par:[.5,.5],di:1,sm:-.4,cj:[0,0,1.4,1.4]},bI:{f:[59,144,.7]},bD:{a:[16,20],h:"puno"}},"io"],[3,{cz:{par:[.2,.2]}},"io"]],f);
 E.vib=[10,-8,5,-2][f];E.apl=[.5,.2,.3,0][f];E.capa.a=E.capa.a.map(function(v,i){return i%2?v+[-26,-18,8,2][f]:v});E.w=f;
 E.despues=function(L,E,J){if(f===0){destello(L,J.cz.x+26,J.cz.y+20,22,20,9,2,BLA);rafaga(L,J.cz.x+26,J.cz.y+20,8,16,36,5,FUZ,3)}if(f<2)sudor(L,J.cz.x,J.cz.y-14,6,f?.8:.35,3,34)};return E};
/* ── pide aplausos: mano a la oreja y la otra que dice «no los oigo» ── */
D1.burla=function(f,n,E,w){var e=f<2?[.5,.96][f]:f>9?[.7,.28][f-10]:1,b=f>1&&f<10?ab(sin((f-2)/8*PI*2)):0,s=sin(w*2);E=anima(E,[[0,{}],[1,{ca:[118,148],to:[6,66],yt:.2,cz:{dx:12,dy:-30,a:.2,yw:.75,par:[.2,.2],mx:1,my:-.5,cj:[2,2.6,-.2,.2],sm:1,ab:.35,di:0},bD:{a:[-22,-118],l:[36,29],h:"oreja",ha:-2.0,hk:1.12,k:[1,1,1],es:-1},bI:{a:[158,208],l:[32,28],f:[59,143,0],h:"abierta",ha:-2.5,hk:1.14,es:1,pa:1}}]],e);
 E.bD.es=f>0&&f<11?-1:1;if(f>1&&f<10){E.bI.a=[E.bI.a[0]+b*10,E.bI.a[1]+b*44];E.bI.ha+=b*.9}E.ca[1]+=b*2.2;E.to[1]-=b*2;E.cz.a+=s*.05*e;E.cz.dy+=b;var g=[0,0,0,0,.4,1,1,.4,0,0,0,0][f];E.cz.par=[mx(E.cz.par[0],g),mx(E.cz.par[1],g)];E.cz.ri=g>.9?1:0;E.apl=b*.3;E.vib=2;E.vph=w*2;
 E.despues=function(L,E,J){if(f>1&&f<10){var c=marcoZ(J)([20,-2]);for(var i=0;i<2;i++){var u=md(f/4+i*.5,1),r=52-u*22;onda(L,c[0]+4,c[1],r,r*.86,-.5,.42,2.6*(.4+u*.6),CEN,u>.4?3:2,i+2)}}};return E};
/* envuelto en su capa, hecho bola */
function bola(L,x,y,r,a){var g=L.ell(x,y,r,r*.94,CAP,3,{li:0}),i;for(i=0;i<5;i++){var p=[],j;for(j=0;j<=6;j++){var u=j/6,t=a+i*TAU/5+u*2.5,q=r*(.12+u*.96);p.push(x+cos(t)*q,y+sin(t)*q*.94,mx(.6,r*.2*u*(1.35-u)))}L.tubo(p,i%2?FOR:CAP,function(X,Y,A){var v=-.55*(X-x)/r-.7*(Y-y)/r;return A.w>.5?1:v>.3?4:v>-.25?3:2},{en:g});}
 L.f(function(X,Y){var d=Math.hypot(X-x,(Y-y)/.94);return d<=r&&d>r-2.2},[x-r-1,y-r-1,x+r+1,y+r+1],ORO,function(X,Y){return X+Y<x+y?4:2},{en:g});L.tono(function(X,Y){return(X-x)*.55+(Y-y)*.7>r*.52},[x-r,y-r,x+r,y+r],-1,{en:g});
 [0,1].forEach(function(i){var t=a+.6+i*.7;L.tubo([x+cos(t)*r*.9,y+sin(t)*r*.86,2.4,x+cos(t-.5)*r*1.24,y+sin(t-.5)*r*1.2,1.9,x+cos(t-1.1)*r*1.36,y+sin(t-1.1)*r*1.3,1.3],VER,luzT(0,4,3,2),{li:0});L.ell(x+cos(t-1.15)*r*1.38,y+sin(t-1.15)*r*1.32,3,3,VER,5,{li:0})})}
/* ── llega: cae el poste, él entra hecho bola, truena encima y abre la capa ── */
D1.entra=function(f,n,E,w){var B={ca:[118,166],to:[26,44],cb:0,cz:{dx:12,dy:-24,a:.3,par:[.5,.5],my:.8,mx:.6,cj:[0,0,1.4,1.4],sm:0,ab:0},bI:{a:[120,50],l:[34,30],f:[70,156,1]},bD:{a:[60,120],l:[28,26],h:"puno",ha:2,hk:1.1}},G={ca:[117,148],to:[-2,68],br:2,yt:.1,cz:{dx:6,dy:-31,a:-.1,yw:.4,par:[.1,.1],mx:.4,my:-.3,cj:[-1,-1,1.2,1.2],sm:.6,ab:.7,aw:1.2},bI:{a:[204,262],l:[37,32],f:[59,143,0],h:"puno",ha:-1.6,hk:1.2},bD:{a:[-18,-86],l:[34,30],h:"puno",ha:-1.5,hk:1.2,k:[1,1.05,1.05]}};
 E=anima(E,[[-1,B],[6,B],[8.6,G,"x"],[10.2,G],[12.4,{},"x"],[13,{}]],f);E.bD.es=f>6&&f<11?-1:1;E.w=f<8?f*.7:(f-13)*.5;E.apl=[0,0,1.5,-.2,.1,1.7,1.2,.8,.1,0,.1,0,0,0][f];E.py=[-150,-74,0,-9,0,0,0,0,0,0,0,0,0,0][f];E.vib=[0,0,11,8,5,12,9,6,4,4,3,2,2,1][f]*(f%2?-1:1);E.capa.on=[7,7,7,7,7,7,8,9,12,11,9,8,7,7][f];
 if(f<8)E.capa.a=E.capa.a.map(function(v,i){return i%2?v+[0,0,0,0,0,58,30,6][f]:v});if(f===8)E.capa.a=E.capa.a.map(function(v,i){return i%2?v+34:v});
 if(f<5){E.solo=function(L){if(f===0)for(var i=0;i<4;i++)L.rec(112+i*9,8+hh(i,1,2)*6,2,8+hh(i,3,2)*8,BLA,2,{fx:1});if(f===1)for(i=0;i<5;i++)L.rec(108+i*9,14+hh(i,1,2)*20,2,50+hh(i,3,2)*14,BLA,i%2?1:2,{fx:1});if(f===2)grietas(L,126,222,7,34,3);poste1(L,E,0);if(f>=2)porrazo(L,126,223,.9,f-2,4);
   if(f===3){rafaga(L,226,34,6,18,40,2,CAP,4,-.9,.1);bola(L,206,48,25,1)}if(f===4){media(L,150,140,96,108,-.72,-1.46,14,CAP);bola(L,158,58,27,3.2)}};if(f<2)E.antes=function(L){aroPiso(L,126,222,f?34:22,NEO,2,2,1.6)}}
 else E.antes=function(L){if(f<11)grietas(L,126,222,7,34,3)};
 E.despues=function(L,E,J){if(f>=5&&f<10)porrazo(L,126,222,1.25,f-5,9);if(f===5)rafaga(L,120,150,10,60,104,8,FUZ,2,-PI,0);if(f===9||f===10)[[36,44],[226,60],[206,26]].forEach(function(p,i){chispa_(L,p[0],p[1],f===9?8:5,AMA)})};return E};
/* ── derrota: se va de espaldas, tres palmadas en la lona y se queda dormido ── */
D1.ko=function(f,n,E,w){var S={ca:[112,150],to:[-14,62],cb:6,yt:.1,cz:{dx:0,dy:-32,a:-.26,par:[.3,.8],mx:-.2,my:-.7,cj:[1.6,1.6,-1,-1],sm:-.4,ab:.6},bI:{a:[200,258],l:[32,29],f:[59,143,0],h:"garra",ha:-1.9,hk:1.05},bD:{a:[-30,-80],l:[32,28],h:"garra",ha:-1.2,hk:1.12,k:[1,1.05,1.05]}},
  V={ca:[120,150],to:[60,58],cb:4,cz:{dx:18,dy:-14,a:.6,par:[.9,.9],cj:[1,1,-1,-1],sm:-.6,ab:.8},bI:{a:[230,250],l:[34,30],f:[59,143,0],h:"garra",ha:-2,hk:1.1},bD:{a:[-20,-50],l:[34,28],h:"garra",ha:-.6,hk:1.12},pI:{p:[70,168],l:[46,42],fa:2.4},pD:{p:[86,190],l:[46,42],fa:2,r:1}},
  T={ca:[92,184],to:[85,72],cb:-5,yt:-.42,cz:{dx:27,dy:0,a:.86,yw:-.2,par:[1,1],mx:0,my:0,cj:[1.4,1.4,-1,-1],sm:.2,ab:.1,k:1.18},bI:{a:[210,150],l:[34,30],f:[112,146,1],r:-1,h:"abierta",ha:2.9,hk:1.05},bD:{a:[-10,-6],l:[25,28],h:"abierta",ha:.06,hk:1.12,k:[1,1.06,1.1],es:-1},pI:{p:[36,204],l:[44,46],fa:2.9,fx:1,r:1},pD:{p:[22,212],l:[42,42],fa:-1.9,fx:1,r:1}};
 E=anima(E,[[-1,{}],[.6,S,"o"],[1.4,S],[2.4,V,"i"],[3,T,"i"],[11,T]],f);E.lado=f>2?1:0;var pal=[0,0,0,-34,-34,4,-30,4,-28,4,3,3][f];if(f>2){E.bD.a=[E.bD.a[0]+pal*.4,E.bD.a[1]+pal*.9];E.bD.ha=.06+pal*GR*.8;E.tz=asi(E.tz,{W:[0,10,10,.05,19,18,.12,29,27,.24,35,32,.4,34,30,.56,37,29,.72,41,28,.86,36,28,1,25,24]})}
 E.br=f>8?[0,1.4,2.8][f-9]:0;E.poste=1;E.apl=[.4,.2,.5,.2,0,0,0,0,0,0,0,0][f];E.vib=[5,6,9,8,5,4,3,3,2,2,1,1][f]*(f%2?-1:1);E.pisa=f<3?E.pisa:null;E.w=f<3?f:3;E.cz.ri=f>8?1:0;E.cz.ab=f>8?.24:E.cz.ab;
 if(f>2){E.capa.a=[0,150,.24,166,.4,180,.56,196,.8,204,1,212];E.capa.l=[0,96,.24,128,.4,146,.56,150,.8,138,1,112];E.capa.on=f===3?8:2.4;E.capa.fz=4;E.capa.z=[0,0,1,0];E.capa.pi=226;E.capa.px=-.4;E.an=[-6,-27,-4,-40,4,-54,16,-60,28,-54];E.an2=[8,-28,16,-40,28,-46,40,-42,50,-32]}
 E.despues=function(L,E,J){if(f>=3&&f<7)porrazo(L,128,221,1.3,f-3,5);if(f===5||f===7||f===9){var x=J.mD[0]+20,y=J.mD[1]+8;rayitas(L,x,y,16,25,3,-2.6,-1.9,AMA);rayitas(L,x,y,16,25,3,-1.2,-.4,AMA)}
  if(f>9){var c=marcoZ(J)([-6,8]),r=f===10?6:10.4,X0=c[0]-r*.5-1,Y0=c[1]-r*1.1-15;L.ell(X0,Y0,r,r,CEN,function(X,Y){var d=Math.hypot(X-X0,Y-Y0)/r;return d>.84?(X+Y<X0+Y0?3:2):d>.5&&X+Y<X0+Y0-r*.7?4:null},{li:-1,fx:1})}};return E};
/* ═════════ 11 · QUITINA ═════════ */
var ESP=["#2a1030","#7c3c4c","#cc9068","#f4dcaa","#fffae0"]; /* púas y garras */
function pua(L,x,y,a,l,g,o){var c=cos(a),s=sin(a),k=o&&o.cu==null?.16:(o&&o.cu||.16);function P(p){var r=[];for(var i=0;i<p.length;i+=2)r.push(x+c*p[i]*l-s*p[i+1]*g,y+s*p[i]*l+c*p[i+1]*g);return r}
 return L.poly(P([-.12,1,.3,.86,.68,.5+k*2,1,k*5,.6,-.16+k,.28,-.7,-.12,-1]),ESP,function(X,Y){var u=((X-x)*c+(Y-y)*s)/l,v=(-(X-x)*s+(Y-y)*c)/g,z=v*(c*-.7+s*.55);return u<.16?1:z>-.1?(u>.55?4:3):2},{li:0})}
/* muslo de chapulín con su espiga; brillo duro en el lomo */
var PFE=[-.07,7,7,.05,15,13.4,.2,19.4,16.4,.4,17,14,.62,10.6,9,.82,6.2,6,.94,7.6,7,1.04,5.4,5.4];
function femur(L,a,b,k,o){o=o||{};var es=o.es||1,H=hueso(L,a,b,PFE,QUI,{k0:k[0],k1:k[1],es:es,b:o.b,so:o.so,mb:[0,.02,.3,.14,.7,0,1,-.1],fo:function(x,y,A){var w=A.w,t=planos(-.55*A.nx-.7*A.ny+.06+(o.b||0)),u=A.U,e;if(u>.05&&u<.74&&ab(w)<.84){e=(u+.075*ab(w))*13.5;e-=fl(e);if(e<.24)return mx(0,t-2);if(e<.44&&t>1)return mn(5,t+1)}return t}});
 raya(L,H,[.03,0,.78,0],1);raya(L,H,[.08,H.lu*.9,.3,H.lu*.92,.6,H.lu*.88],5);var q=H.pt(.95,0);L.ell(q[0],q[1],4.4*k[1],4.4*k[1],QUI,function(X,Y){return X+Y<q[0]+q[1]-1?4:2},{li:0});L.rec(rd(q[0]-1.6*k[1]),rd(q[1]-1.8*k[1]),2,1,QUI,5,{on:1,mg:1});return H}
/* espinilla con dos hileras de púas; ro = dónde empieza lo que quedó de la bota */
function tibia(L,a,b,k,o){o=o||{};var es=o.es||1,l=Math.hypot(b[0]-a[0],b[1]-a[1]),G=geoH(a,b,[-.02,5,5,.1,4.8,4.8,.5,4.2,4.2,.9,4.8,4.8,1.03,4,4],{k0:k[0],k1:k[1],es:es}),i;
 for(i=0;i<5;i++){var u=.2+i*.115,q=G.pt(u,.7);pua(L,q[0],q[1],G.a+es*(PI/2)*.62,(11-ab(i-2)*1.2)*k[1],2.5*k[1])}
 var H=hueso(L,a,b,[-.02,5,5,.1,4.8,4.8,.5,4.2,4.2,.9,4.8,4.8,1.03,4,4],QUI,{k0:k[0],k1:k[1],es:es,b:o.b,fo:function(x,y,A){var t=planos(-.55*A.nx-.7*A.ny+.05+(o.b||0));return md(A.s,13)<1.6?mx(0,t-2):t}});raya(L,H,[.1,H.lu*.4,.5,H.lu*.4],5);
 if(o.ro){var r0=o.ro,B=hueso(L,a,b,[r0-.12,9,9.6,r0+.1,10,10.6,.8,8.6,8.8,1,8.4,8.4,1.05,7,7],AZU,{k0:k[0],k1:k[1],es:es,b:o.b,so:[1,2,1],cl:function(){var z=A.w*2.6+.3;z=ab(z-rd(z))*2;return A.U>r0-.02+z*.12}});
  for(i=0;i<3;i++){var v=r0+.2+i*.1;raya(L,B,[v,-.5,v+.07,.4],4,ORO);raya(L,B,[v,.4,v+.07,-.5],3,ORO)}
  var c=o.col||[0,0],p=B.pt(r0+.16,.1);[[-1,0],[1,3]].forEach(function(e){var P=[p[0],p[1],p[0]+e[0]*6+c[0]*.3,p[1]+3+c[1]*.3,p[0]+e[0]*8+c[0]*.7,p[1]+11+c[1]*.7+e[1],p[0]+e[0]*5+c[0],p[1]+18+c[1]+e[1]];L.ln(P,ORO,function(u){return u<.6?4:3},{sp:1})})}return H}
/* pie de insecto que se asoma por la punta reventada de la bota */
function pieQ(L,p,t,k,o){o=o||{};var x=p[0],y=p[1],X=x+t[0],Y=y+t[1],s=t[0]<0?-1:1;
 L.cur([x-s*7*k,y+1*k,x-s*8*k,Y+1*k,x+s*2*k,Y+3*k,mz(x,X,.62),Y+3.4*k,mz(x,X,.7),Y+.6*k,x+s*3*k,Y-1*k,x+s*6*k,y-2*k],AZU,function(a,b){return b>Y+.8*k?1:a<x-1?(s>0?4:2):(s>0?2:3)},{li:0,D:4});L.ln([x-s*7.4*k,Y+2.4*k,x+s*2*k,Y+3.8*k,mz(x,X,.6),Y+4*k],BLA,2,{sp:1});
 pua(L,X-s*2*k,Y-1*k,s>0?.35:PI-.35,10*k,2.6*k);pua(L,X-s*3*k,Y+1.6*k,s>0?.9:PI-.9,7.6*k,2.4*k);
 L.tubo([x,y,4.6*k,mz(x,X,.45),mz(y,Y,.62)-2*k,4.2*k,X,Y,3.4*k],QUI,function(a,b,A){var t=planos(-.55*A.nx-.7*A.ny+(o.b||0));return md(A.s,8*k)<1.6?mx(0,t-2):t},{li:0});pua(L,X,Y,s>0?.05:PI-.05,11*k,2.8*k)}
/* hombrera: tres placas encimadas con púas */
function hombrera(L,S,E,o){var k=o.k||[1,1],es=o.es||1,P=[-.62,5,5,-.44,15,11,-.12,20.6,15,.14,19,14,.34,12,9,.44,5,5].map(function(v,i){return i%3?v*(o.cr==null?1:o.cr):v}),G=geoH(S,E,P,{k0:k[0],k1:k[1],es:es}),cr=o.cr==null?1:o.cr;
 [[-.36,-.96,15],[-.1,-1,19],[.16,-.94,14]].forEach(function(z){var a=G.pt(z[0],z[1]*.86),b=G.pt(z[0],z[1]*1.2);pua(L,a[0],a[1],at(b[1]-a[1],b[0]-a[0])+.12*es,z[2]*k[0]*cr,4*k[0]*cr,{cu:.1*es})});
 var H=hueso(L,S,E,P,QUI,{k0:k[0],k1:k[1],es:es,b:o.b,so:[1,3,1],fo:function(x,y,A){var t=planos(-.55*A.nx-.7*A.ny+.02+(o.b||0)),e=(A.U+.62+.1*A.w*A.w)/.34;e=e-fl(e);return e<.1?0:e<.24?mn(5,t+1):e>.86?mx(1,t-1):t}});mancha(L,H,[-.3,H.lu*.72,-.2,H.lu*.5,.02,H.lu*.5,.04,H.lu*.74],5);return H}
var PAQ=[-.2,6,6,-.06,11,10.6,.16,15,13,.42,14,12,.7,10.6,9.8,.92,8.6,8.4,1.04,7,7];
function antebrazoQ(L,E,W,o){var k=o.k||[1,1,1],es=o.es||1,cr=o.cr==null?1:o.cr,G=geoH(E,W,PAQ,{k0:k[1],k1:k[2],es:es});[[.02,16],[.26,15],[.5,12],[.72,9]].forEach(function(z){var a=G.pt(z[0],-.8),b=G.pt(z[0],-1.3);pua(L,a[0],a[1],at(b[1]-a[1],b[0]-a[0])-.5*es,z[1]*k[1]*cr,3.4*k[1]*cr,{cu:-.1*es})});
 var H=hueso(L,E,W,PAQ,QUI,{k0:k[1],k1:k[2],es:es,b:o.b,so:o.so,fo:function(x,y,A){var t=planos(-.55*A.nx-.7*A.ny+.04+(o.b||0)),e=(A.U+.2-.1*A.w*A.w)/.25;e=e-fl(e);return e<.13?mx(0,t-3):e<.3?mn(5,t+1):t}});raya(L,H,[.06,H.lu*.55,.4,H.lu*.6],5);
 var v=hueso(L,E,W,PAQ.map(function(v,i){return i%3?v+.6:v}),BLA,{k0:k[1],k1:k[2],es:es,cl:function(){return A.U>.8+.06*A.w&&A.U<1.03},fo:function(x,y,A){var t=-.55*A.nx-.7*A.ny,f=md(A.s*.9+A.w*3.4,5.4);return f<.9?1:t>.2?4:t>-.4?3:2}});return H}
/* pierna completa de chapulín */
function piernaQ(L,E,J,s,o){o=o||{};var p=E["p"+s],k=p.k||[1,1,1];if(p.ti!==1){tibia(L,J["r"+s],J["p"+s],[k[1],k[2]],{es:p.et||p.es,b:p.b,ro:p.ro==null?.56:p.ro,col:o.col||p.col});pieQ(L,J["p"+s],p.t,k[2],{b:p.b});femur(L,J["c"+s],J["r"+s],[k[0],k[1]],{es:p.es,b:p.b})}else{femur(L,J["c"+s],J["r"+s],[k[0],k[1]],{es:p.es,b:p.b});tibia(L,J["r"+s],J["p"+s],[k[1],k[2]],{es:p.et||p.es,b:p.b,ro:p.ro==null?.56:p.ro,col:o.col||p.col});pieQ(L,J["p"+s],p.t,k[2],{b:p.b})}}
/* vendas del torso */
function vendas(L,B,a,b,n){for(var i=0;i<n;i++){var u=mz(a,b,i/n),d=(b-a)/n,s=(i%2?1:-1)*.02,p=B.Gw([u-s,-1.04,u+.02,-.4,u+.03,.2,u+s,1.04,u+s+d,1.04,u+.03+d,.2,u+.02+d,-.4,u-s+d,-1.04]);L.poly(p,BLA,function(x,y){var q=B.F(u,-.1)[0];return x<q-10?3:x<q+12?2:1},{en:B.g});L.ln(p.slice(8,16),BLA,1,{en:B.g})}}
/* ═════════ 12 · FASE 2 · A RAS DE LONA ═════════ */
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6);return{w:w,qui:1,ca:[120,190+b*.6],to:[33+c*.8,53+b*1.2],cb:-2+b*.5,br:b*.8,yt:.2,tz:{k0:1.14,k1:.86},hw:[-.94,.94],
  cz:{dx:13+c*.8,dy:-23+b*.8,a:.1+c*.02,yw:.5,k:1.3,par:[.1,.1],pin:[.2,.2],mx:.8,my:-.1,cj:[-.4,-.4,1,1],sm:-.3,di:1,ab:.12,aw:1.1,mn:.6+b*.4,sk:0},
  bI:{a:[128+d*2,160+d*3],l:[38,34],r:1,k:[1,1.06,1.16],ha:2.75+d*.06,h:"garra",hk:1.3,es:-1},bD:{a:[40,120],l:[36,36],f:[196,185,1],r:-1,k:[1.06,1.08,1.1],ha:1.5,h:"apoyo",hk:1.22,es:1},
  pI:{p:[34,186],l:[122,122],r:1,es:1,et:1,k:[1.08,1,1],t:[-14,30]},pD:{p:[232,182],l:[116,106],r:-1,es:-1,et:-1,k:[.9,.84,.84],t:[14,26],b:-.3},
  cw:[-.7,.7],cs:.86,dD:[0,0],dI:[0,0],trapo:{a:[0,186,.4,206,.7,228,1,246],l:[0,62,.3,92,.62,84,1,60],on:5,fz:4.6,pl:3.2,nw:1.1,rota:1},an:[-6,-27,-14,-36,-32,-36,-50,-26,-62,-10],an2:[8,-28,13,-38,28,-42,44,-34,56,-20]}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return K?K(f,n,E,w):E}
function cuerpo2(L,E,J,H,w){var B,an=function(z){return marcoZ(H(z))};
 if(E.trapo)capa(L,H,E.trapo,E.wc==null?w:E.wc);
 if(E.tras)E.tras(L,E,J,H);if(E.lado===1){piernaQ(L,E,J,"I");piernaQ(L,E,J,"D");calzon(L,J.B,{e:.1});B=torso(L,J.T,{});vendas(L,B,.56,.76,3);cinturon(L,B);brazo_(L,E,J,"I",{so:[1,2,1]});cuello(L,B,J.cz);antena(L,an,E.an,{ph:w,am:1});mascara(L,J.cz.x,J.cz.y,J.cz,{});antena(L,an,E.an2,{ph:w+.7,am:1});return brazo_(L,E,J,"D",{so:[1,2,1]})}
 piernaQ(L,E,J,"D");piernaQ(L,E,J,"I");calzon(L,J.B,{e:.1});
 if(E.oI===0)brazo_(L,E,J,"I");if(E.oD===0)brazo_(L,E,J,"D");var B=torso(L,J.T,{});vendas(L,B,.56,.76,3);cinturon(L,B);
 if(!E.oD)if(E.oD!==0)brazo_(L,E,J,"D",{so:[2,3,1]});cuello(L,B,J.cz);
 antena(L,an,E.an,{ph:w});mascara(L,J.cz.x,J.cz.y,J.cz,{});antena(L,an,E.an2,{ph:w+.7});
 if(E.oI!==0)brazo_(L,E,J,"I",{so:[2,3,1]});if(E.oD===1)brazo_(L,E,J,"D",{so:[2,3,1]})}
function fase2(st,f,n){var L=lienzoM(),E=ajusta(pose2(st,f,n),2,st,f),w=E.w,H=historia(pose2,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo2);borde(L);return L}
/* ═════════ 12b · FASE 2 EN MOVIMIENTO ═════════ */
var AN2={ca:[108,197],to:[17,47],cb:0,yt:-.12,cz:{dx:19,dy:-19,a:.06,yw:.75,par:[.3,.3],pin:[.3,.3],mx:1,my:.1,cj:[-1.2,-1.2,1.8,1.8],sm:-.4,di:1,ab:.16,mn:1.6},bI:{a:[198,262],l:[36,32],ha:-1.62,hk:1.34,k:[1,1.08,1.18]},bD:{a:[40,120],l:[38,36],f:[206,185,1]},pI:{p:[40,186],l:[124,124]},pD:{p:[226,182],l:[118,110]}},
 ME2={ca:[118,190],to:[30,52],yt:.45,hw:[-.8,.9],cz:{dx:10,dy:-26,a:.06,yw:.8,par:[0,0],mx:1,my:.1,cj:[-1,-1,1.8,1.8],sm:-.3,di:0,ab:.8,mn:1.6},bI:{a:[140,20],l:[30,26],ha:.1,h:"garra",hk:1.9,k:[1.1,1.35,1.6],es:1},bD:{a:[40,120],l:[34,34],f:[200,185,1]}},
 GO2={ca:[126,186],to:[38,55],yt:1,hw:[-.4,.62],cz:{dx:4,dy:-27,a:.12,yw:1,par:[0,0],mx:1,my:.05,cj:[-1,-1,1.8,1.8],sm:-.3,di:0,ab:1.15,aw:1.15,mn:2},bI:{a:[-10,-4],l:[36,24],ha:-.1,h:"garra",hk:1.36,k:[1.12,1.16,1.22],es:1},bD:{a:[60,120],l:[32,32],f:[176,185,1]},pI:{p:[46,186],l:[118,116]},pD:{p:[236,182],l:[108,102]}};
D2.idle=function(f,n,E,w){var q=[.1,.1,.1,.08,.06,.1,.45,1,.5,.16,.1,.1][f],m=[.8,.8,.85,.95,1,1,.9,.8,.6,.55,.6,.7][f],t=.5+.5*sin(w-1.2);E.cz.par=[q,q];E.cz.mx=m;E.bI.h=mezcla(DED.garra,DED.pinza,t*.55);E.pI.col=[sin(w-2)*3,0];E.pD.col=[sin(w-2.6)*3,0];return E};
/* ── avanza: brincos a ras de piso; empujan las patas, caen las manos ── */
D2.run=function(f,n,E,w){function v(a){return a[f]}var aire=f>4&&f<9;
 E.ca=[v([110,112,118,126,132,134,134,132,128,122,116,112]),v([193,191,183,173,167,165,167,171,177,185,191,194])];E.to=[v([28,33,43,51,53,51,47,43,39,35,31,28]),v([50,52,56,58,58,57,56,55,53,51,50,49])];
 E.pI.p=[v([53,48,44,42,40,40,41,45,51,58,59,57]),v([187,187,187,187,184,174,162,155,158,168,180,187])];E.pI.l=[v([120,120,116,110,104,98,94,94,100,110,118,120]),v([120,120,116,110,104,98,92,92,98,108,116,120])];E.pI.t=aire||f===4?[-24,v([0,0,0,0,24,16,12,12,16,0,0,0])]:[-14,30];
 E.pD.p=[v([236,232,226,220,215,211,212,218,226,234,238,238]),v([183,183,183,182,178,168,156,150,153,163,175,183])];E.pD.l=[v([114,114,110,104,98,94,90,90,96,104,112,114]),v([106,106,102,96,92,88,84,84,90,98,104,106])];E.pD.t=aire?[20,14]:[14,26];
 E.bD.f=[v([192,186,186,190,196,202,206,208,208,205,201,197]),v([185,185,174,160,152,154,166,178,185,185,185,185]),1];E.bD.h=f>1&&f<8?"garra":"apoyo";E.bD.ha=f>1&&f<8?v([0,0,1.2,.5,.2,.4,.8,1.2,0,0,0,0]):1.5;E.bD.es=f>1&&f<8?-1:1;
 E.bI.a=[140+sin(w-.4)*14,184+sin(w-1.1)*22];E.bI.ha=2.75+sin(w-1.4)*.5;E.cz.a+=sin(w+.6)*.07;E.cz.dy+=sin(w-.6)*2.4;E.cz.par=[.05,.05];E.cz.my=.1;E.cz.cj=[-.6,-.6,1.4,1.4];
 E.trapo.a=E.trapo.a.map(function(z,i){return i%2?z-14+sin(w)*8:z});E.pI.col=[-6,v([0,0,2,4,-4,-8,-8,-4,2,4,2,0])];E.pD.col=E.pI.col;
 E.antes=function(L){if(f>1&&f<6)polvo(L,[mx(12,30-f*2),221,3,mx(20,46-f*3),218-f,(7-f)*1.7,64-f*2,221,2.4],3);if(f>7&&f<12)polvo(L,[214,222,2.4,226+(f-8)*3,219-(f-8)*2,(12-f)*1.5,244,222,2],5)};return E};
/* ── aviso: se hunde, el lomo tiembla, garra cargada y uñas que rasgan la lona ── */
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,AN2,"o"],[7,AN2]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.4):[0,0];E.ca=[E.ca[0]+t[0],E.ca[1]];E.bI.a=[E.bI.a[0]+t[1]*1.6,E.bI.a[1]+t[0]*2.4];E.pI.p=[E.pI.p[0]+(f>3?(f%2?1.4:-1.4):0),E.pI.p[1]];E.w=f<4?f*.4:v*TAU;
 E.antes=function(L){if(f>1)[[-9,-16],[0,-19],[9,-15]].forEach(function(p){L.ln([208+p[0],221,208+p[0]*1.3-mn(f,4)*3.4,223],TINTA,0,{fx:1,sb:1,g:2})})};
 E.despues=function(L,E,J){var x=J.mI[0]-6,y=J.mI[1]-14;for(var i=0;i<7;i++){var u=md((f<4?f*.2:v)+i/7,1),a=i*2.4,r=(1-u)*42+16,X=x+cos(a)*r,Y=y+sin(a)*r*.9;if(f>1&&X>6&&Y>6&&u>.15)L.tubo([X,Y,1.6*u+.4,X+cos(a)*7*(1-u),Y+sin(a)*7*(1-u),.4],FUZ,2+i%2,{fx:1,li:-1})}if(f>3)chispa_(L,J.cz.x+(f%2?-12:14),J.cz.y-10,f%2?6:4,AMA)};return E};
/* ── lazo desde la lona: pivotea en la mano plantada y la garra barre todo el frente ── */
D2.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN2,"o"],[2,AN2],[3,ME2,"i"],[4,entre(E,ME2,GO2,.8),"l"],[5,GO2,"o"],[6.7,GO2],[8.8,entre(E,GO2,{bI:{a:[70,96],h:"garra",ha:1.6},hw:[-.94,.94]},.75),"io"],[11.7,{},"io"]],f);if(f===5)E.ca=[E.ca[0]+2,E.ca[1]];if(f===9||f===10)E.bI.l=[E.bI.l[0]*.74,E.bI.l[1]*.66];E.bI.es=f>2&&f<9?1:-1;E.w=f*.5;E.pI.col=[[0,2,3,-8,-12,-10,-4,2,4,2,0,0][f],0];E.pD.col=E.pI.col;
 E.trapo.a=E.trapo.a.map(function(z,i){return i%2?z+[0,8,12,-16,-40,-46,-30,-8,6,4,0,0][f]:z});
 E.antes=function(L){if(f===3)media(L,122,146,104,46,PI*1.08,PI*.6,17,FUZ)};
 E.despues=function(L,E,J){if(f===4)media(L,126,146,120,52,PI*.98,PI*.1,24,FUZ);if(f===5){media(L,128,142,121,50,PI*.8,-.12,18,FUZ);destello(L,234,J.mI[1],20,20,9,3,FUZ);rafaga(L,226,J.mI[1],9,18,32,4,FUZ,3,-2,2)}if(f===6){media(L,128,142,122,51,PI*.5,-.06,8,FUZ);rafaga(L,234,J.mI[1],8,28,42,4,FUZ,2,-1.8,1.8)}if(f>4&&f<9)polvo(L,[34,222,2.4,48+f*2,219-(f-5)*2,(10-f)*1.5,74+f*2,222,2.4],4)};return E};
/* ── azotón: resorte de chapulín, sube y cae de codo ── */
D2.atb=function(f,n,E,w){var A_={ca:[116,202],to:[20,46],cz:{dx:16,dy:-19,a:.05,my:-.6,par:[.2,.2],cj:[0,0,1.6,1.6],di:1},bI:{a:[160,142],l:[29,26],ha:2.6,hk:1.3},bD:{f:[196,186,1]}},
  V={ca:[126,124],to:[36,54],cb:0,cz:{dx:16,dy:-22,a:.16,par:[0,0],my:.9,cj:[-1,-1,1.6,1.6],ab:.9,di:0,mn:2},bI:{a:[190,216],l:[34,28],ha:-2.2,hk:1.16,k:[1,1,1]},bD:{a:[-34,-140],l:[36,30],f:[196,187,0],h:"puno",ha:-2.3,hk:1.16,es:-1},pI:{p:[78,196],l:[66,64],t:[-12,24]},pD:{p:[128,200],l:[62,60],t:[-8,22]}},
  C={ca:[126,178],to:[70,55],cb:-3,yt:.1,cz:{dx:20,dy:-10,a:.32,par:[0,0],my:.6,cj:[-1,-1,1.8,1.8],ab:1.2,di:0,mn:2},bI:{a:[212,248],l:[36,34],ha:-1.7,hk:1.24,k:[1,1,1]},bD:{a:[54,-70],l:[34,32],f:[196,187,0],h:"puno",ha:-1.25,hk:1.24,k:[1.1,1.2,1.1],es:-1},pI:{p:[30,166],l:[86,82],t:[-14,24]},pD:{p:[92,72],l:[84,74],t:[18,-14],r:-1}},
  R={ca:[118,196],to:[24,48],bD:{f:[198,185,1]},pI:{p:[36,186],l:[116,116]},pD:{p:[230,182],l:[110,102]},cz:{di:1,ab:.1}};
 E=anima(E,[[-1,{}],[1.3,A_,"o"],[2,A_],[3,V,"o"],[4,entre(E,V,C,.6),"i"],[5,C,"l"],[7.4,C],[9.4,R,"io"],[11.4,{},"io"]],f);if(f===9)E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.86];if(f>2&&f<9){E.bD.h="puno";E.bD.es=-1}else{E.bD.h="apoyo";E.bD.es=1}if(f===5||f===6)E.ca=[E.ca[0],E.ca[1]+(f===5?2:0)];E.pD.r=-1;E.w=f*.6;E.oD=f>2&&f<9?1:null;
 E.trapo.a=E.trapo.a.map(function(z,i){return i%2?z+[0,-4,-8,30,50,64,40,16,4,0,0,0][f]:z});E.pI.col=[0,[0,0,2,8,-14,-18,-8,0,2,0,0,0][f]];
 E.antes=function(L){if(f>4&&f<12)grietas(L,192,221,8,46,5);if(f>2&&f<7)porrazo(L,100,222,.8,mn(5,f-3+1),7)};
 E.despues=function(L,E,J){if(f===3)rafaga(L,110,200,9,14,60,3,BLA,2,-2.4,-.7);if(f===4)media(L,130,158,102,104,-1.1,.36,14,FUZ);if(f>=5&&f<10)porrazo(L,J.eD[0],221,1.25,f-5,6)};return E};
/* ── especial: se sienta en las patas, truena nudillos, ruge y chirría con las piernas ── */
D2.esp=function(f,n,E,w){var P_={pI:{p:[42,186],l:[118,120]},pD:{p:[226,182],l:[112,106]}},N={ca:[126,190],to:[6,56],cb:2,yt:.12,dD:[17,8],dI:[-15,7],cz:{dx:7,dy:-34,a:.08,yw:.4,par:[.45,.45],my:.7,mx:.2,cj:[0,0,1.2,1.2],sm:.5,di:1,ab:.05},bI:{a:[116,18],l:[38,34],h:"puno",ha:.2,hk:1.36,k:[1,1.08,1.16],es:-1},bD:{a:[66,166],l:[34,34],f:[196,187,0],h:"puno",ha:2.95,hk:1.36,k:[1,1.08,1.16],es:-1},pI:P_.pI,pD:P_.pD},
  S={ca:[126,190],to:[2,59],cb:2,yt:.15,br:2.6,dD:[17,8],dI:[-15,7],cz:{dx:6,dy:-36,a:-.1,yw:.45,par:[.75,.75],pin:[.5,.5],mx:.3,my:-.6,cj:[-1.8,-1.8,2,2],sm:-.2,di:0,ab:1.6,aw:1.3,mn:3},bI:{a:[172,104],l:[36,34],h:"puno",ha:1.6,hk:1.36,k:[1.06,1.1,1.1],es:-1},bD:{a:[8,76],l:[36,34],f:[196,187,0],h:"puno",ha:1.5,hk:1.36,k:[1.06,1.1,1.1],es:-1},pI:P_.pI,pD:P_.pD},v=f>=4&&f<=8,q=(f-4)/5,t=v?tiembla(f,1.4):[0,0];
 E=anima(E,[[-1,{}],[.9,N,"o"],[2.4,N],[3.8,S,"x"],[8.4,S],[11.7,{},"io"]],f);if(f>0&&f<11){E.bD.h=f===10?"garra":"puno";E.bD.es=-1;E.bI.h=f>9?"garra":"puno"}else{E.bD.h="apoyo";E.bD.es=1;E.bI.h="garra"}E.oD=f>0&&f<11?1:null;if(f===0||f>9){E.bD.l=[E.bD.l[0]*(f>10?.94:.84),E.bD.l[1]*(f>10?.9:.72)];E.bI.l=[E.bI.l[0]*.8,E.bI.l[1]*.74];E.bI.a=f?f===10?[156,176]:[140,168]:[142,152];E.bI.ha=2.75}E.w=v?q*TAU:f*.3;E.ca=[E.ca[0]+t[0],E.ca[1]];if(v){var z=f%2?5:-5;E.pI.p=[E.pI.p[0]+z,E.pI.p[1]];E.pD.p=[E.pD.p[0]+z,E.pD.p[1]];E.cz.a+=sin(q*TAU*2)*.04}
 E.antes=function(L){if(f>2&&f<11)for(var i=0;i<3;i++){var u=md(q+i/3,1);if(v||f===3&&i===0)aroPiso(L,130,219,30+u*102,i%2?CEN:NEO,u<.7?2:1,i+2,1.8-u)}};
 E.despues=function(L,E,J){if(f===1||f===2){var x=(J.mI[0]+J.mD[0])/2,y=(J.mI[1]+J.mD[1])/2;rayitas(L,x,y,26,f===1?37:41,3,-2.2,-1,AMA);rayitas(L,x,y,26,f===1?36:39,3,.9,2.2,AMA)}
  if(v||f===3){[[J.rI,PI],[J.rD,0]].forEach(function(k,j){for(var i=0;i<2;i++){var u=md(q*2+i/2,1),r=12+u*34;if(f===3&&i)continue;onda(L,k[0][0],k[0][1],r,r,k[1]-.9-(j?.5:-.5),k[1]+.9-(j?.5:-.5),2.8*(1-u*.6),u<.6?AMA:FUZ,3,i+j)}});var c=marcoZ(J)([4,18]);for(var i=0;i<2;i++){var u=md(q+i/2,1),r=40+u*62;onda(L,c[0]+4,c[1],r,r*.8,-.5,.5,3*(1-u*.6),CEN,3,i+2);onda(L,c[0]-4,c[1],r,r*.8,PI-.5,PI+.5,3*(1-u*.6),CEN,3,i+5)}
   for(i=0;i<8;i++){var z=md(q+i*.37,1),X=[34,62,90,120,160,190,212,238][i],Y=219-z*[26,40,30,34,46,28,36,20][i];L.ell(X,Y,2.1*(1-z*.6),1.7*(1-z*.6),POL,z<.5?3:2,{fx:1,li:-1})}}};return E};
/* ── cansado: hincado, las rodillas de bicho se le abren, se jala la máscara ── */
D2.tired=function(f,n,E,w){var b=(1-cos(w))*.5,s=sin(w),c=sin(w-.9);E=anima(E,[[0,{ca:[126,196],to:[16,48],cb:4,yt:.25,cz:{dx:14,dy:-22,a:.26,yw:.55,par:[.62,.62],mx:.3,my:1,cj:[.4,.4,-1.3,-1.3],sm:-.8,ab:.5,di:0,mn:.4},bI:{a:[100,-20],l:[40,38],f:[118,146,1],r:1,h:"pinza",ha:-.3,hk:1.2,es:1},bD:{a:[40,110],l:[36,36],f:[196,185,1]},pI:{p:[26,192],l:[86,84],t:[-10,24]},pD:{p:[236,188],l:[76,72],t:[12,22]},an:[-6,-27,-18,-33,-34,-28,-46,-12,-50,6],an2:[8,-28,20,-36,34,-32,44,-16,46,0]}]],0);
 E.ca[1]-=b;E.to[1]+=b*3.2;E.br=b*2.4;E.cz.a+=c*.03;E.cz.ab=.35+b*.5;var j=f>4&&f<8?[1,.6,1][f-5]:0;E.bI.f=[118+c*.6-j*5,146-b*3+j*4,1];E.cz.mn=.4+j;E.pI.p[0]+=s*1.2;E.trapo.a=[0,150,.4,164,.7,178,1,190];E.trapo.on=2;E.trapo.pi=214;E.pI.col=[sin(w-1)*2,0];
 E.despues=function(L,E,J){if(f>2&&f<7){var y=(f-2)*7,p=marcoZ(J)([-22,-10]);L.tubo([p[0]-2,p[1]+y,2.2,p[0]-2,p[1]+y-5,.5],CEN,3,{li:0,v:1})}};return E};
/* ── golpe ── */
D2.hit=function(f,n,E,w){E=anima(E,[[0,{ca:[110,190],to:[-4,56],cb:7,yt:.0,dD:[17,8],dI:[-15,7],cz:{dx:-2,dy:-36,a:-.34,yw:.3,par:[1,1],cj:[-1.6,-1.6,1.8,1.8],sm:-1,di:1,ab:.5,aw:1.2},bI:{a:[194,250],l:[27,25],h:"abierta",ha:-1.9,hk:1.08},bD:{a:[-16,-56],l:[32,26],f:[196,187,0],h:"garra",ha:-.9,hk:1.2,es:-1}}],[1,{ca:[112,190],to:[4,55],cb:5,dD:[17,8],cz:{dx:3,dy:-33,a:-.22,par:[.9,1],sm:-1,di:1,ab:.4},bI:{a:[184,234],l:[28,26],h:"abierta",ha:-2.2,hk:1.12},bD:{a:[2,-24],l:[32,24],f:[196,187,0],h:"garra",ha:-.4,es:-1}},"o"],[2,{ca:[121,193],to:[36,50],cz:{a:.16,par:[.5,.5],di:1}},"io"],[3,{cz:{par:[.2,.2]}},"io"]],f);E.bD.h=f<2?"garra":"apoyo";E.bD.es=f<2?-1:1;E.oD=f<2?1:null;E.w=f;E.trapo.a=E.trapo.a.map(function(v,i){return i%2?v+[-30,-20,8,2][f]:v});
 E.despues=function(L,E,J){if(f===0){destello(L,J.cz.x+28,J.cz.y+20,22,20,9,2,BLA);rafaga(L,J.cz.x+28,J.cz.y+20,8,16,36,5,FUZ,3)}if(f<2)sudor(L,J.cz.x,J.cz.y-14,6,f?.8:.35,3,34)};return E};
/* ── pide aplausos ── */
D2.burla=function(f,n,E,w){var e=f<2?[.5,.96][f]:f>9?[.7,.28][f-10]:1,b=f>1&&f<10?ab(sin((f-2)/8*PI*2)):0,s=sin(w*2);E=anima(E,[[0,{}],[1,{ca:[126,190],to:[10,58],cb:2,yt:.2,dD:[17,8],dI:[-15,7],cz:{dx:10,dy:-35,a:.2,yw:.75,par:[.2,.2],mx:1,my:-.5,cj:[2,2.6,-.2,.2],sm:1,ab:.4,di:0,mn:1.4},bD:{a:[-20,-116],l:[38,31],f:[196,187,0],h:"oreja",ha:-2,hk:1.22,es:-1,k:[1,1,1]},bI:{a:[166,214],l:[26,21],h:"abierta",ha:-2.4,hk:1.2,es:1,pa:1,k:[1,1,1.06]}}]],e);
 if(f>0&&f<11){E.bD.h="oreja";E.bD.es=-1;E.oD=1;E.bI.es=1;E.bI.pa=1}else{E.bD.h="apoyo";E.bD.es=1;E.bI.es=-1;E.bI.pa=0}if(f>1&&f<10){E.bI.a=[E.bI.a[0]+b*8,E.bI.a[1]+b*40];E.bI.ha+=b*.8}if(f===11){E.bI.a=[140,172];E.bD.l=[E.bD.l[0]*.92,E.bD.l[1]*.86]}E.ca[1]+=b*2;E.to[1]-=b*2;E.cz.a+=s*.05*e;var g=[0,0,0,0,.4,1,1,.4,0,0,0,0][f];E.cz.par=[mx(E.cz.par[0],g),mx(E.cz.par[1],g)];E.cz.ri=g>.9?1:0;
 E.despues=function(L,E,J){if(f>1&&f<10){var c=marcoZ(J)([20,-2]);for(var i=0;i<2;i++){var u=md(f/4+i*.5,1),r=54-u*22;onda(L,c[0]+4,c[1],r,r*.86,-.5,.42,2.6*(.4+u*.6),CEN,u>.4?3:2,i+2)}}};return E};
/* pedazos de capa, licra y agujetas que salen volando. t 0..1 */
function jirones(L,x,y,n,r,t,se){for(var i=0;i<n;i++){var a=hh(i,se,1)*TAU,v=r*(.35+hh(i,se,2)*.7)*(1-Math.pow(1-t,2)),X=x+cos(a)*v,Y=y+sin(a)*v*.8+t*t*46;if(X<9||X>254||Y<9||Y>224)continue;var R=[FOR,CAP,AZU,VER,ORO][i%5],g=a+t*7*(i%2?1:-1),k=(3.4+hh(i,se,4)*4)*(1.1-t*.5),c=cos(g),s=sin(g),q=.4+.6*ab(sin(t*9+i));L.poly([X-c*k,Y-s*k,X+s*k*q,Y-c*k*q,X+c*k*1.1,Y+s*k*1.1,X-s*k*q*.8,Y+c*k*q*.8],R,function(U,V){return(U-X)+(V-Y)<0?3:2},{li:0})}}
/* silueta encendida: lo que ya está pintado se vuelve luz (para los reventones) */
function enciende(L,R,t0){for(var i=0;i<L.r.length;i++)if(L.r[i]&&!(L.k[i]&1)){L.t[i]=mn(R.length-1,mx(t0||1,rd(L.t[i]/(L.r[i].length-1)*(R.length-1))));L.r[i]=R}}
/* ── transformación: tiembla en su poste, se le revienta el traje, cae y la lona truena ── */
D2.entra=function(f,n,E,w){if(f<5){E.solo=function(L){var D=lienzoM(),g=[["tele",3],["tele",5],["esp",2],["esp",6],["esp",7]][f],d=[0,1,-2,2,0][f];D.pega(fase1(g[0],g[1],12),d,0);if(f===3)enciende(D,AMA,1);if(f===4)enciende(D,FUZ,3);L.pega(D,0,0);
   if(f>0&&f<4){var J=[[88,96],[164,96],[84,150],[166,150],[126,60]];J.forEach(function(p,i){if(i>f+1)return;for(var j=0;j<2+f;j++){var a=at(p[1]-120,p[0]-126)+(j-1)*.5;pua(L,p[0]+cos(a)*6,p[1]+sin(a)*6,a,5+f*5,2.4+f*.5)}})}
   if(f===4){destello(L,126,118,118,98,16,4,FUZ);jirones(L,126,118,16,110,.3,3)}if(f>1&&f<4)rafaga(L,126,112,10,64,100,f,FUZ,2)};return E}
 var B={ca:[122,150],to:[22,54],dD:[17,8],cz:{dx:10,dy:-32,a:.1,par:[.1,.1],my:.9,cj:[-1,-1,1.6,1.6],ab:1,di:0,mn:2},bI:{a:[190,236],l:[34,30],ha:-1.95,hk:1.24},bD:{a:[-10,-62],l:[25,20],f:[196,187,0],ha:-.8,h:"garra",hk:1.26,es:-1},pI:{p:[64,196],l:[74,70],t:[-12,22]},pD:{p:[196,196],l:[70,66],t:[12,20]}},C={ca:[122,206],to:[38,42],cz:{dx:16,dy:-15,a:.3,par:[.8,.8],cj:[0,0,1.6,1.6],di:1,ab:.1},bI:{a:[162,152],l:[30,26],ha:2.7},bD:{f:[196,186,1]},pI:{p:[28,188],l:[126,126]},pD:{p:[238,184],l:[120,110]}},
  G={ca:[122,186],to:[8,60],br:2.4,dD:[17,8],dI:[-15,7],cz:{dx:7,dy:-36,a:-.08,yw:.5,par:[.2,.2],my:-.2,cj:[-1.6,-1.6,1.9,1.9],di:0,ab:1.5,aw:1.25,mn:3},bI:{a:[194,254],l:[29,27],ha:-1.85,h:"garra",hk:1.32,k:[1,1.08,1.16]},bD:{a:[-12,-70],l:[29,25],f:[196,187,0],h:"garra",ha:-1.1,hk:1.3,es:-1}};
 E=anima(E,[[-1,B],[5,B],[6,C,"i"],[7.2,C],[9,G,"x"],[10.6,G],[12.4,{},"io"],[13,{}]],f);if(f===12)E.bD.l=[E.bD.l[0]*.92,E.bD.l[1]*.86];if(f===11)E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.9];if(f===5||f>7&&f<12){E.bD.h="garra";E.bD.es=-1;E.oD=1}else{E.bD.h="apoyo";E.bD.es=1}E.w=(f-13)*.5;E.trapo.a=E.trapo.a.map(function(v,i){return i%2?v+[60,30,8,-6,-10,-6,-2,0,0][f-5]:v});E.pI.col=[0,[-14,10,4,0,0,0,0,0,0][f-5]];E.pD.col=E.pI.col;
 E.antes=function(L){if(f>5&&f<13)grietas(L,126,221,9,60,4);if(f===9||f===10)aroPiso(L,126,219,f===9?70:112,NEO,2,2,1.8)};
 E.despues=function(L,E,J){if(f<11)jirones(L,126,112,[18,16,13,10,7,4][f-5],[116,124,128,130,132,134][f-5],[.42,.54,.66,.78,.9,1][f-5],3);if(f===5)rafaga(L,126,150,9,70,112,8,FUZ,2);if(f>5&&f<11)porrazo(L,126,222,1.5,f-6,9)};return E};
/* ── derrota: panza arriba como bicho, tres palmadas y a dormir ── */
D2.ko=function(f,n,E,w){var S={ca:[112,188],to:[-6,56],cb:6,yt:0,dD:[17,8],dI:[-15,7],cz:{dx:-2,dy:-36,a:-.28,par:[.3,.8],mx:-.2,my:-.7,cj:[1.6,1.6,-1,-1],sm:-.4,di:0,ab:.7},bI:{a:[196,256],l:[28,26],h:"abierta",ha:-1.9,hk:1.08},bD:{a:[-20,-66],l:[32,26],f:[196,187,0],h:"garra",ha:-1,hk:1.2,es:-1}},V={ca:[114,170],to:[50,52],cb:3,cz:{dx:18,dy:-14,a:.6,par:[.9,.9],sm:-.6,di:0,ab:.9},bI:{a:[220,250],l:[34,30],h:"abierta",ha:-1.9},bD:{a:[-20,-56],l:[34,30],f:[196,187,0],h:"garra",ha:-.8,es:-1},pI:{p:[30,176],l:[92,90],t:[-16,18]},pD:{p:[120,196],l:[80,76],t:[4,24]}},
  T={ca:[100,187],to:[86,70],cb:-5,yt:-.42,cz:{dx:27,dy:-2,a:.86,yw:-.2,par:[1,1],mx:0,my:0,cj:[1.4,1.4,-1,-1],sm:.2,di:0,ab:.16,k:1.24,mn:.4},bI:{a:[210,150],l:[34,32],f:[126,152,1],r:-1,h:"abierta",ha:2.9,hk:1.15},bD:{a:[-18,-10],l:[25,28],f:[196,187,0],h:"abierta",ha:.06,hk:1.2,k:[1,1.06,1.1],es:-1},pI:{p:[74,118],l:[76,64],r:1,t:[22,12],col:[0,6]},pD:{p:[40,142],l:[70,62],r:1,t:[20,14]}};
 E=anima(E,[[-1,{}],[.6,S,"o"],[1.4,S],[2.4,V,"i"],[3,T,"i"],[11,T]],f);E.trapo=f<4?E.trapo:null;E.lado=f>2?1:0;if(f>0&&f<3){E.bD.h="garra";E.bD.es=-1;E.oD=1}else if(f===0){E.bD.h="garra";E.bD.es=-1;E.oD=1}var pal=[0,0,0,-34,-34,4,-30,4,-28,4,3,3][f];if(f>2){E.pI.r=1;E.pD.r=1;E.pI.es=E.pD.es=1;E.pD.et=1;E.pD.b=0;E.bD.h="abierta";E.bI.h="abierta";E.bD.a=[E.bD.a[0]+pal*.4,E.bD.a[1]+pal*.9];E.bD.ha=.06+pal*GR*.8;E.qcr=.6;E.tz=asi(E.tz,{k0:1.06,k1:1,W:[0,10,10,.05,19,18,.12,29,27,.24,35,32,.4,34,30,.56,37,29,.72,41,28,.86,36,28,1,25,24]});
  var z=[0,0,0,0,4,-3,2,-2,1,0,3,6][f];E.pI.p=[E.pI.p[0]+z,E.pI.p[1]+ab(z)+(f>9?[8,14][f-10]:0)];E.pD.p=[E.pD.p[0]-z,E.pD.p[1]+(f>9?[8,16][f-10]:0)];E.an=[-6,-27,-4,-40,4,-54,16,-60,28,-54];E.an2=[8,-28,16,-40,28,-46,40,-42,50,-32]}
 E.br=f>8?[0,1.4,2.8][f-9]:0;E.w=f<3?f:3;E.cz.ri=f>8?1:0;
 E.despues=function(L,E,J){if(f>=3&&f<8)porrazo(L,128,221,1.4,f-3,5);if(f===5||f===7||f===9){var x=J.mD[0]+20,y=J.mD[1]+8;rayitas(L,x,y,17,26,3,-2.6,-1.9,AMA);rayitas(L,x,y,17,26,3,-1.2,-.4,AMA)}
  if(f>9){var c=marcoZ(J)([-6,8]),r=f===10?6:10.4,X0=c[0]-r*.5-1,Y0=c[1]-r*1.1-15;L.ell(X0,Y0,r,r,CEN,function(X,Y){var d=Math.hypot(X-X0,Y-Y0)/r;return d>.84?(X+Y<X0+Y0?3:2):d>.5&&X+Y<X0+Y0-r*.7?4:null},{li:-1,fx:1})}};return E};
/* ═════════ 13 · ÉLITROS, ALAS Y CABELLERA ═════════ */
var PEL_=[-.02,2,2,.06,7,6,.2,17,14,.42,24,19,.64,25,20,.82,20,15,.94,11,8,1.01,3,2];
/* élitro: la capa partida en dos; por dentro forro magenta con nervaduras de espiga, por fuera filo verde y oro. ab = qué tan de canto se ve (1 abierto) */
function elitro(L,x,y,a,l,k,o){o=o||{};var b=[x+cos(a)*l,y+sin(a)*l],es=o.es||1,q=PEL_.map(function(v,i){return i%3?v*(o.ab==null?1:o.ab):v}),op={k:k,es:es,cv:o.cv||0},n=o.n||8,B=o.b||0;
 var H=hueso(L,[x,y],b,q,FOR,{k:k,es:es,cv:o.cv||0,so:o.so,fo:function(x,y,A){var w=A.W,u=A.U,e=(u-.13*ab(w))*n,t=w<0?3:2;e-=fl(e);if(u<.2)t--;if(ab(w)<.5&&u>.24&&u<.86&&w<0)t=mn(4,t+(e>.45&&e<.8?1:0));if(e>.82)t--;return cl(t+B,0,5)}});
 L.f(H.te,H.bb,QUI,function(x,y,A){var w=A.W,u=A.U,r=.8;if(ab(w)>r||u>.93)return planos(-.55*A.nx-.7*A.ny+(w<0?.3:-.1))+(ab(w)>.93?0:0);return null},{en:H.g});
 L.f(H.te,H.bb,ORO,function(x,y,A){var w=ab(A.W),u=A.U,e=(u-.13*w)*n;e-=fl(e);if(w>.72&&w<=.8&&u<.95)return A.W<0?4:3;if(w<.045&&u<.93)return 4;if(w<.72&&e<.085&&u>.1)return A.W<0?3:2;return null},{en:H.g});
 [[.3,.0],[.5,0],[.7,0]].forEach(function(p,i){var c=H.pt(p[0],-.42),r=(3.4-i*.5)*k*mx(.5,o.ab==null?1:o.ab);L.ell(c[0],c[1],r,r,VER,4,{en:H.g});L.rec(rd(c[0]-r*.5),rd(c[1]-r*.6),mx(1,rd(r*.7)),1,VER,5,{en:H.g})});return H}
/* ala transparente: orilla y venas de luz; entre celda y celda se ve el fondo */
var PAL_=[0,1.4,1.4,.08,5,4,.24,12,9,.5,18,13,.76,19,13,.92,13,9,1.01,3,2.4];
function ala(L,x,y,a,l,k,o){o=o||{};var b=[x+cos(a)*l,y+sin(a)*l],q=PAL_.map(function(v,i){return i%3?v*(o.ab==null?1:o.ab):v}),H=geoH([x,y],b,q,{k:k,es:o.es||1,cv:o.cv||0}),se=o.se||1,R=o.R||CEN,ti=o.ti||0;
 function celda(u,w){return fl((u+w*w*.05)*9.4)*7+fl((w+1)*3.2)}
 L.f(H.te,H.bb,R,function(x,y,A){var u=A.U,w=A.W,h=hh(celda(u,w),se,3),e=(u+w*w*.05)*9.4,f=(w+1)*3.2;e-=fl(e);f-=fl(f);if(u<.1)return 1;var z=u*1.3+w*.25-ti;z-=fl(z);if(z<.2&&h>.25)return 2;return h<.36?0:h<.5?1:null},{fx:1,li:-1,sb:o.sb});
 L.f(H.te,H.bb,R,function(x,y,A){var u=A.U,w=A.W,e=(u+w*w*.05)*9.4,f=(w+1)*3.2,an=1.15/mx(3,A.r||12*k);e-=fl(e);f-=fl(f);if(ab(w)>1-1.5/(mx(4,13*k)))return null;if(u>.08&&f<.15)return 2;if(u>.16&&e<.13&&u<.97)return 1;return null},{fx:1,li:-1,sb:o.sb});
 L.f(H.te,H.bb,R,function(x,y,A){return ab(A.w)>1-1.7/(mx(4,14*k))||A.U<.07||A.U>.985?(A.W<0?3:2):null},{li:o.sb?-1:0,sb:o.sb});return H}
/* cabellera: mechones con hebras que nacen en la rajadura, van casi parejos y llegan tarde. an(z) marco de la cabeza de hace z cuadros */
function melena(L,an,ms,w,o){o=o||{};ms.forEach(function(m,i){var n=m.p.length/2,q=[],M0=an(0),j,g=m.g;for(j=0;j<n;j++){var z=j/(n-1),c=[m.p[j*2],m.p[j*2+1]],gi=(o.gi||0)*mn(1,z*1.6);if(gi){var c0=cos(gi),s0=sin(gi),u_=(c[0]-m.p[0])*(o.la||1),v_=(c[1]-m.p[1])*(o.la||1);c=[m.p[0]+u_*c0-v_*s0,m.p[1]+u_*s0+v_*c0]}var a=M0(c),b=an(z*(o.lag==null?2.6:o.lag))(c),ph=w-z*3.2+i*.55;q.push(a[0]+cl(b[0]-a[0],-18,18)*z+cos(ph)*(o.am||3)*z*z,a[1]+cl(b[1]-a[1],-16,16)*z+sin(ph)*(o.am||3)*z*z,g*(z<.3?.82+z*.6:1-Math.pow((z-.3)/.7,1.3)*.95)*M0.k)}
  var T=tubT(q,7);pinta(L,T,PEL,function(x,y,A){var v=-.5*A.nx-.75*A.ny,h=A.w*(g>4?1.7:1.2)+sin(A.u*5+i)*.4+.5+i*.37,f=h-fl(h),t=v>-.15?2:1;if(f<.2&&A.u<.86)return A.u<.1?1:0;if(v>.25&&A.u>.18&&A.u<.56&&f>.3&&f<.78)t=A.u>.26&&A.u<.42?4:3;return t},{li:0});if(m.n){var N=[];for(j=Math.ceil(T.n*.3);j<T.n*.86;j+=2){var e=enTubo(T,T.L*j/(T.n-1),.62*m.n);N.push(e[0],e[1])}L.ln(N,NEO,function(u){return u>.2&&u<.75?2:1},{on:1,mg:1})}})}
/* lo que hay bajo la máscara: quitina, un ojo de facetas encendido y la mandíbula de verdad */
function rajada(L,m,o,T){var M=m.M,k=M.k,G=m.G,en=T.en==null?1:T.en,q,i;function cu(p,t,R){L.cur(M(p),R||PIL,t,{en:G,D:5})}
 var bo=[-1,-33,-5.6,-26,.4,-22,-3.6,-16,1.6,-11.6,-2.4,-6.6,1.4,-2,-3.4,2.8,-1.4,7,-8,8.6,-9.4,13,-15,17],to=bo.concat([-27,20,-27,-36]);
 L.poly(M(to),PIL,3,{en:G});cu([-19,-16,-14,-24,-7,-26.6,-5,-20,-10,-16,-16,-9],4);cu([-20,2,-14,5,-8,5,-6,10,-14,17,-20,14],2);cu([-15,-20.6,-11,-24,-8,-23.4,-11,-20],5);
 /* patilla y quitina que le rodea el ojo */
 cu([-22,-22,-15.4,-24,-17.4,-12,-18.4,2,-22,4],1,PEL);cu([-23,-20,-17.6,-21,-19,-8,-22,-4],2,PEL);
 L.cur(M([-21,-12,-17,-18.6,-10,-20.4,-3.4,-16.6,-.6,-9.6,-3,1,-7,8,-13,9.4,-19,5,-21.6,-3]),QUI,function(X,Y){var p=(X-M.X)*-.6-(Y-M.Y)*.7;return p>12*k?4:p>2*k?3:2},{en:G});
 [[-18,-16,-19,-22],[-11,-19,-10.6,-26],[-4,-15,-1.6,-20.4]].forEach(function(p){var u=M(p);pua(L,u[0],u[1],at(u[3]-u[1],u[2]-u[0]),7.4*k,2.3*k)});
 /* orilla rota de la licra: canto claro, sombra e hilos sueltos */
 L.ln(M(bo.map(function(v,i){return i%2?v:v-1.2})),PIL,1,{en:G});L.ln(M(bo),VER,5,{en:G,gx:1,g:2});[[-5.6,-26,-9.6,-27.4],[-3.6,-16,-7.6,-14.4],[-2.4,-6.6,-6,-7.4],[-3.4,2.8,-6.8,4.4],[-8,8.6,-10.4,6.6]].forEach(function(p){L.ln(M(p),VER,4,{on:1,mg:1})});
 /* ojo de facetas */
 var c=M([-10.8,-5]),rx=8.2*k,ry=9.8*k,R=T.oj||NEO;L.ell(c[0],c[1],rx+1.8*k,ry+1.8*k,QUI,0,{li:-1,on:1});L.f(function(X,Y){var a=(X-c[0])/rx,b=(Y-c[1])/ry;return a*a+b*b<=1},[c[0]-rx-1,c[1]-ry-1,c[0]+rx+1,c[1]+ry+1],R,function(X,Y){var a=(X-c[0])/rx,b=(Y-c[1])/ry,d=sq(a*a+b*b),r=fl((Y-c[1]+200)/3),x=(X-c[0]+200+(r%2)*2)/4,f=x-fl(x),h=md(Y-c[1]+200,3),v=-.5*a-.6*b,t=d>.86?1:v>.12?3:2;if((f<.25||h<1)&&d>.34)t=mx(1,t-1);return en<.3?mx(0,t-2):t},{li:-1});
 if(en>.2){var mxx=(o.mx||0)*2.4*k,my_=(o.my||0)*2*k;L.ell(c[0]+mxx,c[1]+my_,(3+en*.8)*k,(3.4+en*.9)*k,R,3,{on:1,mg:1,li:-1});L.ell(c[0]+mxx,c[1]+my_,2.5*k,2.9*k,R,4,{on:1,mg:1,li:-1})}q=M([-14.6,-10.4]);L.ell(q[0],q[1],1.9*k,1.4*k,R,4,{on:1,mg:1,li:-1});return c}
function mandibula(L,m,s,ab_,k2){var M=m.M,k=M.k,d=ab_||0,p=M([s*12.6,10,s*(18.4+d*2.4),15,s*(16.6+d*2.6),23+d*2,s*(8+d*3),27.4+d*3]);L.tubo([p[0],p[1],4*k,p[2],p[3],3.8*k,p[4],p[5],2.9*k,p[6],p[7],.6*k],ESP,function(x,y,A){return A.u<.2?1:planos(-.55*A.nx-.7*A.ny+.1)},{li:0,so:[1,2,1]});p=M([s*(16+d*2.4),20+d*1.4]);pua(L,p[0],p[1],s>0?PI-.2:.2,6*k,2*k)}
/* ═════════ 14 · FASE 3 · MÁSCARA CONTRA CABELLERA ═════════ plancha en diagonal: los pies allá arriba, el puño aquí encima */
var MEL=[{p:[-3,-27,-16,-39,-34,-42,-56,-50,-72,-50],g:5.2,n:-1},{p:[-18,-10,-34,-14,-54,-8,-74,-14,-92,-6],g:4.8},{p:[-17,-16,-32,-24,-50,-23,-72,-32,-94,-28],g:6,n:-1},{p:[0,-28,-10,-43,-28,-49,-44,-62,-58,-68],g:4.4},{p:[-12,-23,-27,-33,-45,-34,-66,-43,-86,-42],g:6.4,n:-1},{p:[-20,-5,-34,-6,-50,2,-66,0,-80,8],g:4},{p:[-9,-26,-20,-37,-36,-39,-50,-48],g:4.4}];
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w*2),dy=b*2.4;return{w:w,qui:1,b2:1,ca:[90,104+dy*.5],to:[114+c*.8,58],cb:0,br:b*.6,yt:-.1,tz:{k0:1.18,k1:.76},hw:[-.9,.9],
  cz:{dx:22+c*.7,dy:-13+b*.6,a:.16+c*.02,yw:.5,k:1.3,par:[0,.02],pin:[0,.1],mx:.7,my:.5,cj:[.4,.4,1,1],sm:-.2,ab:.62,aw:1.1,mn:1,di:0,sk:0},dD:[0,0],dI:[0,0],mg:-.26+c*.03,ml:1,
  bI:{a:[-26+d*2,-46+d*3],l:[36,32],f:[126,152,0],r:1,k:[.98,1,1.06],ha:-.95+d*.05,h:"garra",hk:1.16,es:-1,eb:1},bD:{a:[34+c,14+c],l:[48,42],f:[196,187,0],r:-1,k:[1.1,1.4,1.8],ha:.12+c*.02,h:"cam",hk:1.08,es:1,eb:-1},
  bK:{s:.42,w:.96,a:[98+c*3,36+d*4],l:[36,34],k:[1,1,.95],ha:.75,es:1},bL:{s:.42,w:-.9,a:[-70+c*3,-22+d*4],l:[42,40],k:[.92,.92,.86],ha:-.2,es:-1},
  pI:{p:[22,82+dy*.3+d],l:[58,48],r:1,es:1,et:1,k:[.76,.7,.64],t:[-10,-17],ro:.6},pD:{p:[42,38+dy*.3+c],l:[56,48],r:-1,es:-1,et:-1,k:[.7,.64,.58],t:[-14,-10],b:-.2,ro:.6},cw:[-.7,.7],cs:.92,
  el:[-2.12+d*.05,1.06,104],er:[2.78-d*.05,1,104],al:[-1.5+e*.05,1,86],ar:[2.3-e*.05,1,92],an:[-7,-27,-22,-34,-44,-34,-66,-24,-84,-28],an2:[9,-28,18,-40,34,-48,50,-44],di:0}}
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(st!=="idle"&&!CIC[st])E=base3(0),E.w=w;return K?K(f,n,E,w):E}
/* brazos de insecto que le salieron de las costillas */
function brazoQ2(L,E,J,s){var b=E["b"+s],h=J["h"+s],e=J["e"+s],m=J["m"+s],k=b.k;tibia(L,h,e,[k[0]*1.25,k[1]*1.2],{es:-b.es,b:b.b});L.ell(e[0],e[1],5*k[1],5*k[1],QUI,3,{li:0});tibia(L,e,m,[k[1]*1.2,k[2]*1.1],{es:-b.es,b:b.b});var a=b.ha;[[-.62,17],[.0,19],[.6,15]].forEach(function(q){pua(L,m[0],m[1],a+q[0]*(b.ap==null?1:b.ap),q[1]*k[2]*1.3,3.2*k[2]*1.3)});L.ell(m[0],m[1],4.4*k[2],4.4*k[2],QUI,4,{li:0})}
function espalda3(L,E,J,w){var B=J.B,u=B.F(.12,-.5),d=B.F(.14,.6);if(E.al)ala(L,u[0],u[1],E.al[0],E.al[2],1.12,{ab:E.al[1],se:2,ti:w/TAU,es:1});if(E.ar)ala(L,d[0],d[1],E.ar[0],E.ar[2],1.08,{ab:E.ar[1],se:5,ti:w/TAU+.4,es:-1});if(E.er)elitro(L,d[0],d[1],E.er[0],E.er[2],1.1,{ab:E.er[1],es:-1,cv:-8,b:-1});if(E.el)elitro(L,u[0],u[1],E.el[0],E.el[2],1.16,{ab:E.el[1],es:1,cv:-9})}
function cabeza3(L,E,J,H,w){var an=function(z){return marcoZ(H(z))},m;if(E.mel!==0)melena(L,an,E.MEL||MEL,w,{am:E.melA,gi:E.mg,la:E.ml});antena(L,an,E.an,{ph:w});m=mascara(L,J.cz.x,J.cz.y,J.cz,{mandi:0,parche:0});if(E.sana!==1)rajada(L,m,J.cz,{en:E.ojo==null?1:E.ojo});mandibula(L,m,1,J.cz.mn);mandibula(L,m,-1,J.cz.mn);antena(L,an,E.an2,{ph:w+.7,am:1.4});return m}
function cuerpo3(L,E,J,H,w){var B;if(E.lado===1){if(E.cama)E.cama(L,E,J,w);brazoQ2(L,E,J,"L");piernaQ(L,E,J,"I");piernaQ(L,E,J,"D");calzon(L,J.B,{e:.1});B=torso(L,J.T,{});vendas(L,B,.56,.74,3);cinturon(L,B);brazoQ2(L,E,J,"K");if(E.cobija)E.cobija(L,E,J,w);brazo_(L,E,J,"I",{so:[1,2,1]});cuello(L,B,J.cz);cabeza3(L,E,J,H,w);if(E.manoCara)E.manoCara(L,E,J,w);return brazo_(L,E,J,"D",{so:[1,2,1]})}
 espalda3(L,E,J,w);if(E.oL!==1)brazoQ2(L,E,J,"L");piernaQ(L,E,J,"D");piernaQ(L,E,J,"I");calzon(L,J.B,{e:.12});if(E.oI!==1)brazo_(L,E,J,"I");B=torso(L,J.T,{});vendas(L,B,.52,.7,3);cinturon(L,B);if(E.oK!==1)brazoQ2(L,E,J,"K");cuello(L,B,J.cz);if(E.oD===0)brazo_(L,E,J,"D",{so:[1,3,1]});cabeza3(L,E,J,H,w);if(E.oD!==0)brazo_(L,E,J,"D",{so:[1,3,1]});if(E.oL===1)brazoQ2(L,E,J,"L");if(E.oK===1)brazoQ2(L,E,J,"K");if(E.oI===1)brazo_(L,E,J,"I",{so:[1,3,1]})}
function fase3(st,f,n){var L=lienzoM(),E=ajusta(pose3(st,f,n),3,st,f),w=E.w,H=historia(pose3,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo3);borde(L);return L}
/* ═════════ 14b · FASE 3 EN MOVIMIENTO ═════════ */
/* de pie en el aire: alas en X, cuatro brazos */
var UP3={ca:[126,161],to:[4,60],yt:.15,cb:1,tz:{k0:1.08,k1:.92},dD:[16,8],dI:[-15,7],cz:{dx:6,dy:-37,a:-.02,yw:.45,k:1.26},hw:[-.94,.94],an:[-7,-27,-20,-34,-40,-34,-60,-22,-74,-8],an2:[9,-28,20,-37,38,-39,56,-28],
  bK:{s:.46,w:.92,a:[34,118],l:[34,32],k:[.95,.95,.9],ha:2.2},bL:{s:.46,w:-.92,a:[146,62],l:[34,32],k:[.95,.95,.9],ha:.9},
  pI:{p:[92,204],l:[60,54],r:1,k:[.98,.92,.86],t:[-13,18]},pD:{p:[172,198],l:[58,52],r:-1,k:[.94,.88,.82],t:[13,18]},el:[-2.42,1,108],er:[-.72,1,104],al:[-2.78,1,100],ar:[-.36,1,98],mg:-.3},
 AN3={ca:[92,104],to:[94,54],yt:-.45,cb:2,cz:{dx:26,dy:-14,a:.02,yw:.7,par:[0,.25],mx:1,my:.2,cj:[.2,-.6,1,1.8],di:1,ab:.24,sm:-.4,mn:1.8},bD:{a:[158,64],l:[34,24],k:[1.08,1.12,1.2],ha:.06,hk:.86},bI:{a:[-2,-10],l:[38,30],ha:-.12,h:"abierta",hk:1.2,k:[1,1.04,1.1]},bK:{a:[128,70]},bL:{a:[-60,-10]},el:[-1.9,1,92],er:[2.5,1,102],mg:-.12},
 ME3={ca:[92,104],to:[106,56],yt:.1,cz:{dx:23,dy:-16,a:.08,par:[0,0],my:.7,di:0,ab:1.1,cj:[.2,-.6,1,1.8],mn:2.4},bD:{a:[74,36],l:[22,22],k:[1.15,1.5,1.9],ha:.1,hk:1.4},bI:{a:[-26,-70],l:[32,25],h:"garra",ha:-1.35}},
 GO3={ca:[86,106],to:[116,64],yt:.55,cz:{dx:21,dy:-15,a:.2,yw:.75,par:[0,0],mx:1,my:.3,di:0,ab:1.5,aw:1.2,cj:[.2,-.8,1,1.9],mn:3},bD:{a:[18,-10],l:[52,44],k:[1.15,1.4,1.7],ha:-.06,hk:1.16},bI:{a:[-62,-118],l:[32,27],h:"garra",ha:-2},bK:{a:[122,78],l:[30,27]},bL:{a:[-80,-40]},el:[-2.3,1,98],er:[3,1,104],mg:-.42};
function zumba(E,f,k){var z=(f%2?1:-1)*(k||.1);E.al=[E.al[0]+z,E.al[1],E.al[2]];E.ar=[E.ar[0]-z,E.ar[1],E.ar[2]];return E}
/* rayas de velocidad: van en el sentido del vuelo y corren hacia atrás */
function velocidad(L,n,t,se,R,o){o=o||{};var a=o.a==null?.5:o.a,c=cos(a),s=sin(a);for(var i=0;i<n;i++){var h=hh(i,se,1),u=md(hh(i,se,2)+t,1),d=(h-.5)*(o.w||200),r=mz(o.de||110,-(o.at||130),u),l=22+hh(i,se,3)*34,X=(o.x||126)+c*r-s*d,Y=(o.y||110)+s*r+c*d;if(X-c*l<5||X>257||Y-s*l<5||Y>225||Y<5||X<5)continue;L.tubo([X,Y,1.5,X-c*l*.5,Y-s*l*.5,1.1,X-c*l,Y-s*l,.4],R||CEN,u<.6?2:1,{fx:1,li:-1,sb:1})}}
D3.idle=function(f,n,E,w){zumba(E,f,.12);E.ojo=.85+.35*sin(w*2);var q=[.02,.02,.02,.05,.1,.4,1,.5,.1,.02,.02,.02][f];E.cz.par=[0,q];E.cz.ab=.62+.12*sin(w-.5);E.bI.h=mezcla(DED.garra,DED.pinza,.3+.3*sin(w-1));E.pI.col=[sin(w-1)*3,0];E.pD.col=[sin(w-1.7)*3,0];return E};
/* ── avanza: plancha a toda velocidad ── */
D3.run=function(f,n,E,w){var s=sin(w),s2=sin(w*2);E=anima(E,[[0,{to:[107,60],cz:{a:.1,ab:.9,mn:2,cj:[.2,-.6,1,1.8]},bD:{a:[28,8],l:[52,44]},bI:{a:[-48,-150],l:[34,30],h:"puno",ha:-2.6,hk:1.1},bK:{a:[130,92],l:[33,31]},bL:{a:[-110,-150]},pI:{p:[23,76],l:[56,46]},pD:{p:[34,46],l:[54,44]},el:[-2.42,.92,100],er:[3.05,.9,102],mg:-.42}]],0);
 E.ca=[E.ca[0]+s*2,E.ca[1]+s2*2.4];E.to[0]+=s2*2.4;E.bD.a=[E.bD.a[0]+s2*2,E.bD.a[1]+s2*3];E.el=[E.el[0]+s2*.09,E.el[1],E.el[2]];E.er=[E.er[0]-s2*.09,E.er[1],E.er[2]];zumba(E,f,.16);E.pI.p=[E.pI.p[0],E.pI.p[1]+sin(w*2-1)*3];E.pD.p=[E.pD.p[0],E.pD.p[1]+sin(w*2-1.8)*3];E.ojo=1.1;E.melA=4.4;E.pI.col=E.pD.col=[-6,sin(w*2)*2];
 E.antes=function(L){velocidad(L,12,-f/12*2,3,CEN,{a:.42})};return E};
/* ── aviso: se echa atrás en el aire y arma el puñetazo; apunta con la otra mano ── */
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,AN3,"o"],[7,AN3]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.4):[0,0];E.ca=[E.ca[0]+t[0],E.ca[1]+t[1]];zumba(E,f,.2);E.ojo=f<4?1+f*.1:1.4;E.w=f<4?f*.4:v*TAU;
 E.despues=function(L,E,J){var x=J.mD[0]+2,y=J.mD[1]+2;for(var i=0;i<8;i++){var u=md((f<4?f*.2:v)+i/8,1),a=i*2.4,r=(1-u)*46+26,X=x+cos(a)*r,Y=y+sin(a)*r*.9;if(f>1&&X>6&&Y<226&&u>.15)L.tubo([X,Y,1.7*u+.4,X+cos(a)*8*(1-u),Y+sin(a)*8*(1-u),.4],FUZ,2+i%2,{fx:1,li:-1})}if(f>3)chispa_(L,J.cz.x-14*E.cz.k,J.cz.y-8,f%2?10:6,NEO)};return E};
/* ── lazo de media vuelta: el puño gigante pasa pegado a la cámara ── */
D3.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN3,"o"],[2,AN3],[3,ME3,"i"],[4,entre(E,ME3,GO3,.7),"l"],[5,GO3,"o"],[6.7,GO3],[11.7,{},"io"]],f);if(f===5){E.ca=[E.ca[0]+2,E.ca[1]+1]}zumba(E,f,.16);E.ojo=[1,1.2,1.3,1.4,1.4,1.4,1.3,1.2,1.1,1,1,1][f];E.w=f*.5;E.melA=f>2&&f<7?6:3;if(f>0&&f<8)E.bI.h=f<3?"abierta":"garra";
 E.antes=function(L){if(f>2&&f<7)velocidad(L,10,f*.21,5,FUZ,{a:.3})};
 E.despues=function(L,E,J){if(f===3)media(L,130,142,110,62,PI*1.02,PI*.56,26,FUZ);if(f===4)media(L,130,140,116,66,PI*.96,PI*.16,30,FUZ);if(f===5){media(L,128,138,118,68,PI*.8,-.02,20,FUZ);destello(L,236,J.mD[1]-4,18,24,9,3,FUZ);rafaga(L,J.mD[0]+2,J.mD[1],10,34,46,4,FUZ,3,-1.5,1.5)}if(f===6){media(L,128,138,119,69,PI*.5,.02,9,FUZ);rafaga(L,J.mD[0]+6,J.mD[1],9,40,52,4,FUZ,2,-1.4,1.4)}};return E};
/* ── azotón: se cuelga del aire y cae de codo con todo ── */
D3.atb=function(f,n,E,w){var A_={ca:[104,122],to:[60,48],yt:.2,cz:{dx:18,dy:-22,a:.12,par:[0,.1],my:.9,cj:[.2,-.6,1,1.8],di:1,ab:.2,mn:2},bD:{a:[-24,-140],l:[35,27],k:[1.05,1.1,1.1],h:"puno",ha:-2.3,hk:1.2},bL:{a:[-30,24]},bI:{a:[-168,-120],l:[26,24],h:"puno",ha:-2,hk:1.1},pI:{p:[52,158],l:[56,48],t:[-14,12],k:[.86,.8,.74]},pD:{p:[84,176],l:[56,48],t:[-8,16],k:[.82,.76,.7]},el:[-2.5,1,92],er:[3.6,1,96],mg:-.3},
  C={ca:[98,142],to:[96,60],yt:.1,cb:-2,cz:{dx:24,dy:-10,a:.3,par:[0,0],my:.7,cj:[.2,-.8,1,1.9],di:0,ab:1.4,mn:3},bD:{a:[64,-62],l:[34,32],k:[1.12,1.24,1.14],h:"puno",ha:-1.15,hk:1.3},bI:{a:[-70,-110],l:[34,30],h:"garra",ha:-1.9,hk:1.16},ar:[3.05,1,78],bK:{a:[150,60],l:[28,24]},bL:{a:[-60,-20]},pI:{p:[24,120],l:[58,48],t:[-12,-14]},pD:{p:[46,84],l:[56,48],t:[-14,-10]},el:[-1.8,1,96],er:[3.5,1,96],mg:.3};
 E=anima(E,[[-1,{}],[1.4,A_,"o"],[2.2,A_],[4,entre(E,A_,C,.72),"i"],[5,C,"l"],[7.2,C],[9.4,{ca:[92,100],bD:{a:[40,10],l:[42,34],h:"cam"}},"io"],[11.7,{},"io"]],f);E.bD.h=f<9?"puno":"cam";E.bD.es=f<9?-1:1;if(f===5)E.ca=[E.ca[0],E.ca[1]+3];zumba(E,f,.16);E.w=f*.6;E.melA=f>3&&f<8?6:3;E.ojo=1.2;
 E.antes=function(L){if(f>4&&f<12)grietas(L,190,221,9,52,5);if(f===4||f===3)velocidad(L,12,f*.3,7,FUZ,{a:.95,w:150})};
 E.despues=function(L,E,J){if(f===4)media(L,118,150,108,108,-1.05,.42,16,FUZ);if(f>=5&&f<10)porrazo(L,J.eD[0],221,1.45,f-5,6);if(f===5||f===6)aroPiso(L,188,220,f===5?56:88,NEO,f===5?3:2,2,2)};return E};
/* ── especial: de pie en el aire, cuatro brazos truenan los nudillos, ruge y las alas hacen vibrar todo ── */
D3.esp=function(f,n,E,w){var N=asi(UP3,{ca:[126,165],to:[8,55],cz:{dx:7,dy:-35,a:.1,yw:.4,k:1.26,par:[0,.4],my:.7,mx:.2,cj:[.2,0,1,1.2],di:1,ab:.05,sm:.4,mn:1},bI:{a:[116,18],l:[38,34],h:"puno",ha:.2,hk:1.36,k:[1,1.08,1.16],es:-1},bD:{a:[66,166],l:[34,34],h:"puno",ha:2.95,hk:1.36,k:[1,1.08,1.16],es:-1},bK:{s:.6,w:.9,a:[70,166],l:[30,26],k:[.95,.95,.9],ha:3},bL:{s:.6,w:-.9,a:[110,14],l:[30,26],k:[.95,.95,.9],ha:.15},el:[-2.7,.8,100],er:[-.5,.8,96],al:[-2.9,.8,90],ar:[-.3,.8,88]}),
  S=asi(UP3,{br:2.6,cz:{dx:5,dy:-37,a:-.12,yw:.42,k:1.26,par:[0,.7],pin:[0,.5],mx:.3,my:-.6,cj:[.2,-1.8,1,2],di:0,ab:1.7,aw:1.3,sm:-.2,mn:4},bI:{a:[178,108],l:[36,34],h:"puno",ha:1.65,hk:1.36,k:[1.06,1.1,1.1],es:-1},bD:{a:[2,72],l:[36,34],h:"puno",ha:1.45,hk:1.36,k:[1.06,1.1,1.1],es:-1},bK:{s:.54,w:.92,a:[50,2],l:[36,36],k:[1,1,.95],ha:-.2},bL:{s:.54,w:-.92,a:[130,178],l:[36,36],k:[1,1,.95],ha:-2.94},mg:-.5}),v=f>=4&&f<=8,q=(f-4)/5,t=v?tiembla(f,1.4):[0,0];
 E=anima(E,[[-1,{}],[1.4,N,"o"],[2.4,N],[3.8,S,"x"],[8.2,S],[11.2,{},"io"]],f);if(f>0&&f<11){E.bD.h=E.bI.h="puno";E.bD.es=-1;E.bI.es=-1;E.bI.eb=-1;E.bD.eb=1;E.oI=1;if(f<4)E.oK=E.oL=1}E.w=v?q*TAU:f*.3;E.ca=[E.ca[0]+t[0],E.ca[1]+t[1]+(v?sin(q*TAU)*2:0)];zumba(E,f,.22);E.ojo=1.5;E.melA=6;if(f===10){E.dy=-7;E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.86]}if(v){E.el=[E.el[0]+(f%2?.07:-.07),1,E.el[2]];E.er=[E.er[0]-(f%2?.07:-.07),1,E.er[2]]}
 E.antes=function(L,E,J){if(f>2&&f<11)for(var i=0;i<3;i++){var u=md(q+i/3,1);if(v||f===3&&i===0)aroPiso(L,130,220,30+u*102,i%2?CEN:NEO,u<.7?2:1,i+2,1.8-u)}};
 E.despues=function(L,E,J){if(f===1||f===2){var x=(J.mI[0]+J.mD[0])/2,y=(J.mI[1]+J.mD[1])/2;rayitas(L,x,y,27,f===1?38:42,3,-2.2,-1,AMA);rayitas(L,x,y,27,f===1?37:40,3,.9,2.2,AMA)}
  if(v||f===3){var c=marcoZ(J)([4,18]);for(var i=0;i<3;i++){var u=md(q+i/3,1),r=38+u*80;if(f===3&&i)continue;onda(L,c[0]+4,c[1],r,r*.84,-.5,.6,3.6*(1-u*.6),i%2?CEN:FUZ,3,i+2);onda(L,c[0]-4,c[1],r,r*.84,PI-.6,PI+.5,3.6*(1-u*.6),i%2?CEN:FUZ,3,i+5)}}};return E};
/* ── cansado: hincado, alas caídas; se tapa la cara con lo que queda de máscara ── */
D3.tired=function(f,n,E,w){var b=(1-cos(w))*.5,s=sin(w),c=sin(w-.9);E=anima(E,[[0,{ca:[122,192],to:[14,50],cb:4,yt:.25,tz:{k0:1.1,k1:.9},hw:[-.94,.94],dD:[4,3],cz:{dx:14,dy:-24,a:.24,yw:.5,k:1.28,par:[0,.62],mx:.4,my:1,cj:[.4,.4,1,-1.3],sm:-.8,ab:.5,mn:.6},bI:{a:[110,-30],l:[40,38],f:[122,130,1],r:1,h:"plana",ha:-1.05,hk:1.2,es:1,k:[1,1,1]},bD:{a:[34,104],l:[34,34],f:[194,187,1],h:"apoyo",ha:1.5,hk:1.22,es:1,k:[1.04,1.06,1.1]},bK:{s:.56,w:.9,a:[40,96],l:[22,18],k:[.95,.95,.9],ha:1.9},bL:{s:.56,w:-.9,a:[140,90],l:[24,20],k:[.95,.95,.9],ha:1.2},pI:{p:[44,206],l:[62,56],r:1,k:[1,.94,.88],t:[-15,12]},pD:{p:[212,204],l:[60,54],r:-1,k:[.96,.9,.84],t:[15,14]},el:[-3.62,.86,96],er:[.5,.86,92],al:[-3.95,.8,84],ar:[.8,.8,80],mg:-1.15,ml:.72,an:[-6,-27,-18,-33,-34,-28,-46,-12,-50,6],an2:[8,-28,20,-36,34,-32,44,-16]}]],0);
 E.bD.es=1;E.bD.eb=1;E.bI.eb=-1;E.oI=1;E.ca[1]-=b;E.to[1]+=b*3.2;E.br=b*2.4;E.cz.a+=c*.03;E.cz.ab=.35+b*.5;E.bI.f=[123+c*.6,132-b*3,1];E.el[0]+=s*.03;E.er[0]-=s*.03;E.ojo=.4+.3*ab(sin(w*1.5));E.melA=1.6;E.bD.a[1]+=0;
 E.despues=function(L,E,J){if(f>2&&f<7){var y=(f-2)*7,p=marcoZ(J)([22,-10]);L.tubo([p[0]+2,p[1]+y,2.2,p[0]+2,p[1]+y-5,.5],CEN,3,{li:0,v:1})}};return E};
/* ── golpe: sale volteado hacia atrás ── */
D3.hit=function(f,n,E,w){E=anima(E,[[0,{ca:[100,134],to:[62,56],yt:-.3,cb:6,cz:{dx:14,dy:-26,a:-.4,yw:.2,par:[0,1],cj:[.4,-1.6,1,1.8],sm:-1,di:1,ab:.5,aw:1.2,mn:3},bI:{a:[-140,-108],l:[28,25],h:"abierta",ha:-1.9},bD:{a:[-2,-48],l:[30,24],k:[1.08,1.12,1.16],h:"garra",ha:-.9,hk:1.16,es:-1},bK:{a:[30,-20]},bL:{a:[-168,-196],l:[34,30]},pI:{p:[64,176],l:[56,48],t:[-10,16],k:[.86,.8,.74]},pD:{p:[118,186],l:[54,46],t:[10,16],k:[.82,.76,.7]},el:[-2.1,.8,94],er:[3.4,.8,94],mg:.2}],[1,{ca:[97,120],to:[74,56],yt:-.2,cb:4,cz:{dx:18,dy:-22,a:-.24,par:[0,1],sm:-1,di:1,ab:.4,mn:2},bI:{a:[-164,-138],l:[26,23],h:"abierta",ha:-2.3},bD:{a:[8,-30],l:[32,24],k:[1.08,1.14,1.2],h:"garra",ha:-.6,hk:1.16,es:-1},mg:0},"o"],[2,{ca:[91,108],bD:{h:"cam"},cz:{par:[0,.5],di:1,ab:.3}},"io"],[3,{cz:{par:[0,.2]}},"io"]],f);E.bD.h=f<2?"garra":"cam";E.bD.es=f<2?-1:1;zumba(E,f,.2);E.w=f;E.ojo=[.2,.6,1.2,1][f];
 E.despues=function(L,E,J){if(f===0){destello(L,J.cz.x+30,J.cz.y+20,22,20,9,2,BLA);rafaga(L,J.cz.x+30,J.cz.y+20,8,16,36,5,FUZ,3)}if(f<2)sudor(L,J.cz.x,J.cz.y-14,6,f?.8:.35,3,34)};return E};
/* ── pide aplausos y se aplaude solo con los brazos que le sobran ── */
D3.burla=function(f,n,E,w){var e=f<2?[.4,.96][f]:f>9?[.55,.12][f-10]:1,b=f>1&&f<10?ab(sin((f-2)/8*PI*2)):0,s=sin(w*2),cl_=f%2?1:0;E=anima(E,[[0,{}],[1,asi(UP3,{cz:{dx:9,dy:-36,a:.18,yw:.7,k:1.26,par:[0,.2],mx:1,my:-.5,cj:[.4,2.6,1,.2],sm:1,ab:.5,di:0,mn:1.6},bD:{a:[-22,-116],l:[37,31],k:[1,1,1],h:"oreja",ha:-2,hk:1.22,es:-1},bI:{a:[172,220],l:[24,21],h:"abierta",ha:-2.2,hk:1.18,es:1,k:[1,1,1.06]},bK:{s:.62,w:.86,a:[78,176],l:[30,24],k:[.95,.95,.92],ha:-2.6},bL:{s:.62,w:-.86,a:[102,4],l:[30,24],k:[.95,.95,.92],ha:-.55},mg:-.62})]],e);
 if(f===0){E.bD.h="abierta";E.bD.es=-1}if(f>0&&f<11){E.bD.h="oreja";E.bD.es=-1;E.bI.h="abierta";E.bI.es=1;E.bI.pa=1;E.bI.eb=-1;E.bD.eb=1;E.oI=1;E.oK=E.oL=1}if(f>1&&f<10){E.bI.a=[E.bI.a[0]+b*8,E.bI.a[1]+b*40];E.bI.ha+=b*.8;E.bK.a=[E.bK.a[0]-cl_*10,E.bK.a[1]-cl_*16];E.bL.a=[E.bL.a[0]+cl_*10,E.bL.a[1]+cl_*16]}E.ca[1]+=b*3;E.cz.a+=s*.05*e;zumba(E,f,.14);var g=[0,0,0,0,.4,1,1,.4,0,0,0,0][f];E.cz.par=[0,mx(E.cz.par[1],g)];E.cz.ri=g>.9?1:0;E.ojo=1+g*.4;
 if(f===0||f>9)E.bD.l=[E.bD.l[0]*.86,E.bD.l[1]*.8];if(f===0){E.dy=-6;E.bD.l=[E.bD.l[0]*.82,E.bD.l[1]*.78]}E.despues=function(L,E,J){if(f>1&&f<10){var c=marcoZ(J)([20,-2]);for(var i=0;i<2;i++){var u=md(f/4+i*.5,1),r=54-u*22;onda(L,c[0]+4,c[1],r,r*.86,-.5,.42,2.6*(.4+u*.6),CEN,u>.4?3:2,i+2)}if(!cl_){var x=(J.mK[0]+J.mL[0])/2,y=(J.mK[1]+J.mL[1])/2;rayitas(L,x,y,12,19,3,.7,2.4,AMA)}}};return E};
/* ── transformación: se le parte el lomo, truena la máscara, brotan melena, élitros y dos brazos más ── */
D3.entra=function(f,n,E,w){if(f<4){E.solo=function(L){var D=lienzoM(),g=[["tele",3],["tele",5],["tele",6],["tele",7]][f];D.pega(fase2(g[0],g[1],8),[0,1,-2,1][f],0);if(f===2)enciende(D,AMA,1);if(f===3)enciende(D,FUZ,3);L.pega(D,0,0);
   if(f>0&&f<3)[[-2.3,46],[-1.75,58],[-1.2,50],[-2.8,34]].forEach(function(p,i){if(i>f*2)return;var x=122,y=132,a=p[0],l=p[1]*(.5+f*.35);L.tubo([x,y,3.6,x+cos(a)*l*.5+3,y+sin(a)*l*.5,2.4,x+cos(a)*l,y+sin(a)*l,.5],CEN,function(X,Y,A){return ab(A.w)<.5?4:3},{fx:1,li:-1})});
   if(f===3){destello(L,130,128,120,96,17,5,FUZ);jirones(L,130,128,14,110,.3,8)}else if(f)rafaga(L,130,128,10,66,104,f,FUZ,2)};return E}
 var i=f-4,Z={ca:[128,170],to:[14,44],yt:.1,cb:-3,cz:{dx:12,dy:-24,a:.34,yw:.4,k:1.26,par:[0,1],cj:[0,0,1,1.6],di:1,ab:.1,mn:.4,sm:-.4},hw:[-.94,.94],tz:{k0:1.06,k1:.92},bI:{a:[118,10],l:[34,30],h:"puno",ha:.2,hk:1.24,k:[1,1,1],es:-1},bD:{a:[62,172],l:[32,30],h:"puno",ha:3,hk:1.24,k:[1,1,1],es:-1},bK:{s:.6,w:.9,a:[70,160],l:[16,14],k:[.7,.7,.7],ha:2.8},bL:{s:.6,w:-.9,a:[110,20],l:[16,14],k:[.7,.7,.7],ha:.3},pI:{p:[96,206],l:[58,52],r:1,k:[.98,.92,.86],t:[-12,14]},pD:{p:[166,204],l:[56,50],r:-1,k:[.94,.88,.82],t:[12,14]},el:[-2.9,.3,60],er:[-.2,.3,58],al:[-3,.2,40],ar:[-.1,.2,40],mg:.9,ml:.4},
  S=asi(UP3,{br:2.6,cz:{dx:5,dy:-37,a:-.14,yw:.42,k:1.26,par:[0,.2],mx:.3,my:-.4,cj:[.2,-1.6,1,2],di:0,ab:1.7,aw:1.3,sm:-.2,mn:4},bI:{a:[190,240],l:[28,25],h:"garra",ha:-1.95,hk:1.26,k:[1.04,1.08,1.1],es:-1},bD:{a:[-10,-62],l:[30,25],h:"garra",ha:-1.1,hk:1.26,k:[1.04,1.08,1.1],es:-1},bK:{s:.46,w:.92,a:[40,-10],l:[37,33],k:[1,1,.95],ha:-.4},bL:{s:.46,w:-.92,a:[140,190],l:[37,33],k:[1,1,.95],ha:-2.75},mg:-.5,ml:1.05}),
  D_={ca:[98,112],to:[96,54],bD:{a:[70,40],l:[36,30],k:[1.1,1.2,1.3],h:"cam",ha:.1,hk:.8},cz:{ab:1.2,mn:3,a:.05}};
 E=anima(E,[[-1,Z],[5,Z],[6,entre(E,Z,S,.55),"i"],[7,S,"x"],[9,S],[10.6,D_,"io"],[12.4,{},"x"],[13,{}]],f);if(f<10){E.bD.h=E.bI.h=f<6?"puno":"garra";E.bD.es=E.bI.es=-1;E.bI.eb=-1;E.bD.eb=1;E.oI=1;if(f<6)E.oK=E.oL=1}else{E.bD.h="cam";E.bD.es=1;E.bD.eb=-1;E.bI.h="garra"}zumba(E,f,f>6?.2:.1);E.ojo=[1.6,1.6,1.5,1.5,1.5,1.4,1.3,1.2,1.1,1][i];E.w=(f-13)*.5;E.melA=f<10?7:4;
 E.antes=function(L){if(f===4){destello(L,130,130,104,92,17,6,CEN)}if(f===5)destello(L,130,130,84,76,15,7,CEN);if(f<11)aroPiso(L,130,220,[30,52,74,92,104,112,118][i],i%2?CEN:NEO,i<4?3:2,2,2);if(f>9&&f<13)velocidad(L,12,f*.2,3,CEN,{a:.45})};
 E.despues=function(L,E,J){if(f<11)jirones(L,130,124,[16,16,13,10,8,5,3][i],[110,120,126,130,132,134,134][i],[.36,.5,.62,.74,.86,.95,1][i],8);if(f===7||f===8){var c=marcoZ(J)([4,18]);[0,1].forEach(function(j){var r=(f===7?46:70)+j*24;onda(L,c[0]+4,c[1],r,r*.84,-.55,.6,3.4,j?CEN:FUZ,3,j+2);onda(L,c[0]-4,c[1],r,r*.84,PI-.6,PI+.55,3.4,j?CEN:FUZ,3,j+5)})}};return E};
/* ── derrota: cae de espaldas sobre sus alas, tres palmadas; se vuelve a acomodar la máscara y se duerme bien tapado ── */
D3.ko=function(f,n,E,w){var S={ca:[100,140],to:[60,56],yt:-.3,cb:6,cz:{dx:14,dy:-26,a:-.36,yw:.2,par:[0,.8],cj:[.4,1.6,1,-1],sm:-.6,di:0,ab:.8,mn:2},bI:{a:[-140,-108],l:[28,25],h:"abierta",ha:-1.9},bD:{a:[-4,-50],l:[30,24],k:[1.08,1.12,1.16],h:"garra",ha:-.9,hk:1.16,es:-1},bK:{a:[30,-20]},bL:{a:[-168,-196],l:[34,30]},pI:{p:[66,178],l:[56,48],t:[-10,16],k:[.86,.8,.74]},pD:{p:[120,188],l:[54,46],t:[10,16],k:[.82,.76,.7]},el:[-2.1,.8,94],er:[3.4,.8,94],mg:.2},
  T={ca:[100,186],to:[86,70],cb:-5,yt:-.42,hw:[-1,1],tz:{k0:1.06,k1:1},cz:{dx:27,dy:-2,a:.86,yw:-.2,k:1.24,par:[0,1],mx:0,my:0,cj:[1.4,1.4,1,-1],sm:.2,di:0,ab:.16,mn:.4},bI:{a:[210,150],l:[34,32],f:[126,152,0],r:-1,h:"abierta",ha:2.9,hk:1.15,k:[1,1,1],es:-1},bD:{a:[-18,-10],l:[25,28],h:"abierta",ha:.06,hk:1.2,k:[1,1.06,1.1],es:-1},bK:{s:.5,w:.7,a:[200,250],l:[26,22],k:[.9,.9,.86],ha:-2},bL:{s:.5,w:-.8,a:[240,300],l:[28,22],k:[.9,.9,.86],ha:-1.1},pI:{p:[74,120],l:[72,62],r:1,k:[1,.96,.9],t:[22,12]},pD:{p:[40,144],l:[68,60],r:1,k:[1,.96,.9],t:[20,14]},el:[-2.6,1,96],er:[2.9,1,96],mg:-.9,ml:.7,an:[-6,-27,-4,-40,4,-54,16,-60,28,-54],an2:[8,-28,16,-40,28,-46,40,-42]};
 E=anima(E,[[-1,{}],[.6,S,"o"],[1.5,S],[3,T,"i"],[11,T]],f);E.lado=f>2?1:0;var pal=[0,0,0,-34,-34,4,-30,4,-28,4,3,3][f];zumba(E,f,f<3?.2:0);
 if(f<3){E.bD.h="garra";E.bD.es=-1;E.bI.h="abierta"}else{E.pI.es=E.pD.es=1;E.pD.et=1;E.pD.b=0;E.qcr=.6;E.bD.h=E.bI.h="abierta";E.bI.es=-1;E.bI.eb=-1;E.bD.eb=1;E.bD.es=-1;E.bD.a=[E.bD.a[0]+pal*.4,E.bD.a[1]+pal*.9];E.bD.ha=.06+pal*GR*.8;E.tz=asi(E.tz,{W:[0,10,10,.05,19,18,.12,29,27,.24,35,32,.4,34,30,.56,37,29,.72,41,28,.86,36,28,1,25,24]});
  /* se acomoda la máscara: la mano de arriba va a la cara y al quitarse ya está completa */
  var m=[0,0,0,0,0,0,0,.35,1,1,.3,0][f],c=marcoM(J0(E).x,J0(E).y,J0(E))([-12,2]);E.bI.f=[mz(126,c[0]-10,m),mz(152,c[1]-6,m),1];E.bI.ha=mz(2.9,.5,m);E.sana=f>8?1:0;if(f>8)E.cz.par=[1,1];
  E.cama=function(L,E,J){var d=J.B.F(.1,.2);ala(L,d[0]-10,d[1]-6,f===3?-2.3:-2.9,104,1.2,{se:2,ti:.2,es:1});elitro(L,d[0],d[1]+2,f===3?3.6:3.02,f===3?100:124,1.24,{es:-1,b:-1});elitro(L,d[0]+4,d[1]-14,f===3?-1.2:-.42,f===3?90:70,1,{es:1,b:-1})};
  if(f>9)E.cobija=function(L,E,J){elitro(L,J.N[0]-2,J.N[1]-4,f===10?-2.5:3.06,f===10?92:112,1.34,{es:1,so:[1,2,1]})}}
 E.br=f>8?[0,1.4,2.8][f-9]:0;E.w=f<3?f:3;E.cz.ri=f>8?1:0;E.ojo=f<3?.6:.1;E.melA=1;
 E.despues=function(L,E,J){if(f>=3&&f<8)porrazo(L,128,221,1.5,f-3,5);if(f===5||f===7||f===9){var x=J.mD[0]+20,y=J.mD[1]+8;rayitas(L,x,y,17,26,3,-2.6,-1.9,AMA);rayitas(L,x,y,17,26,3,-1.2,-.4,AMA)}
  if(f>9){var c=marcoZ(J)([-6,8]),r=f===10?6:10.4,X0=c[0]-r*.5-1,Y0=c[1]-r*1.1-17;L.ell(X0,Y0,r,r,CEN,function(X,Y){var d=Math.hypot(X-X0,Y-Y0)/r;return d>.84?(X+Y<X0+Y0?3:2):d>.5&&X+Y<X0+Y0-r*.7?4:null},{li:-1,fx:1})}};return E};
/* dónde quedaría la cabeza de una pose (para mandarle la mano) */
function J0(E){return juntas(asi(E,{bI:asi(E.bI,{f:null})})).cz}
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJ1,BOC,NEO,CEN,BLA],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.enmascarado={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[140,60],nf:NF(D1),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[162,122],nf:NF(D2),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[165,114],nf:NF(D3),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}
]};
/* cuánto se sale cada cuadro: [cuerpo izq,arriba,der,abajo, efectos izq,arriba,der,abajo] */
TALLER.enmascarado.sale=function(ph,st,f){MG=40;var L=[fase1,fase2,fase3][ph-1](st,f,TALLER.enmascarado.fases[ph-1].nf[st]),b=[999,999,0,0],e=[999,999,0,0],i;MG=0;for(i=0;i<L.r.length;i++)if(L.r[i]){var x=i%L.w-40,y=fl(i/L.w)-40,q=L.k[i]&1?e:b;q[0]=mn(q[0],x);q[1]=mn(q[1],y);q[2]=mx(q[2],x);q[3]=mx(q[3],y)}return b.concat(e)};
})();
