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
 var w=this.w,h=this.h,en=op.en?[].concat(op.en):null,id=op.g2||++this.n,fn=typeof t==="function",N=P.length;for(i=0;i<N;i++)for(var j=0;j<(op.g||1);j++){var X=P[i][0]+(op.gx?j:0),Y=P[i][1]+(op.gx?0:j);if(X<0||Y<0||X>=w||Y>=h)continue;var k=Y*w+X;if(en&&en.indexOf(this.l[k])<0)continue;if(op.on&&!this.r[k])continue;if(op.sb&&this.r[k])continue;var v=fn?t(i/(N-1||1),i,j):t;if(v==null)continue;this.r[k]=R;this.t[k]=cl(rd(v),0,R.length-1);if(!op.mg&&!en)this.l[k]=id;this.k[k]=op.fx?3:0}return id};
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
 PEL=["#07050e","#1a1034","#342060","#5b3c98","#9a78dc"],                 /* cabellera */
 OJ1=["#0a0614","#4a1408","#b84a0c","#ff9a1c","#ffe072","#b4a4c8","#f8efe0","#ffffff"], /* 0 tinta 1-4 iris 5-6 blanco 7 brillo */
 GR=PI/180;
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
 if(ab_>.06||o.di){var dd=mx(d,o.di?2.6:0);cu([-wl,yb+e,-wl*.45,yb-1.8-e*.1,0,yb-1.2,wl*.45,yb-1.8-e*.1,wl,yb+e-sk,wl*.84,yb+1.4+dd*.75+e*.4,0,yb+2.6+dd,-wl*.84,yb+1.4+dd*.75+e*.4],0,BOC,C);
  var n=6,f=mn(2.6,1.4+dd*.3);if(d>4)cu([-wl*.5,yb+dd*.95,0,yb+dd*.6,wl*.5,yb+dd*.95,wl*.3,yb+1.4+dd,-wl*.3,yb+1.4+dd],3,BOC,C);
  for(i=0;i<n;i++){var a0=mz(-wl*.86,wl*.86,i/n)+.2,a1=mz(-wl*.86,wl*.86,(i+1)/n)-.35,yy=yb-.9+e*.75*Math.pow(ab((a0+a1)/2/wl),1.6);pl([a0,yy,a1,yy,a1,yy+f,a0,yy+f],i===4?4:i<4?3:2,i===4?ORO:BLA,C);if(o.di||d>5)pl([a0,yb+dd-.2,a1,yb+dd-.2,a1,yb+1.4+dd,a0,yb+1.4+dd],i<4?2:1,BLA,C)}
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
function calzon(L,B,o){o=o||{};var a=B.F(.88,-1),b=B.F(.88,1),c=B.F(1,.86),d=B.F(1.12,.3),e=B.F(1.12,-.34),f=B.F(1,-.9);return L.cur([a[0],a[1],b[0],b[1],c[0],c[1],d[0],d[1],e[0],e[1],f[0],f[1]],AZU,function(x,y){return x<a[0]+14?3:x<b[0]-16?2:1},{li:0})}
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
   var ca=cos(a),sa=sin(a);x+=ca*l*v-sa*(m+sin(g)*fz*.5);y+=sa*l*v+ca*(m+sin(g)*fz*.5);if(c.pi&&y>c.pi){x+=(y-c.pi)*(c.px||-.5);y=c.pi+(y-c.pi)*.12}return[x,y,z+lut(Cz,u)*v]}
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
  cz:{dx:9+c*.6,dy:-33-b*.4,a:.04+c*.018,yw:.6,k:1.24,par:[.12,.12],pin:[.16,.16],mx:.8,my:.35,cj:[0,0,.55,.55],sm:.7,ab:.1,sk:1},
  bI:{a:[150,60],l:[36,30],f:[59,143,1],r:1,k:[1,1,1],ha:2.0,h:"puno",hk:1.12,es:-1},bD:{a:[8+c*1.4,13+c*2],l:[24,20],r:1,k:[1,1.18,1.36],ha:.3+c*.03,h:"senala",hk:1.38,es:1},
  pI:{p:[104,168],l:[47,43],r:1,k:[1.04,1.04,1],fa:2.6,fx:.8,es:1},pD:{p:[165,181],l:[45,45],r:-1,k:[1.04,1.1,1.1],fa:.3,fx:.95,es:-1},
  capa:{a:[0,98,.24,121,.56,184,.8,178,1,150],l:[0,96,.24,136,.4,116,.56,110,.8,98,1,84],z:[0,0,.5,0,.7,14,1,22],on:7,fz:6.4,pl:4.4,nw:1.3},an:[-6,-27,-15,-37,-31,-38,-47,-29,-57,-15],an2:[8,-28,8,-37,-4,-44,-20,-45,-34,-41],pisa:[166,9]}}
var D1={};
function brazo_(L,E,J,s,o){var b=E["b"+s];o=o||{};var q={k:b.k,es:b.eb||(s==="I"?1:-1),so:o.so,b:b.b,qu:E.qui};brazoS(L,J["h"+s],J["e"+s],q);deltoide(L,J["h"+s],J["e"+s],{k:b.k,es:q.es,b:b.b});if(E.qui)hombrera(L,J["h"+s],J["e"+s],{k:b.k,es:q.es,b:b.b,cr:E.qcr});(E.qui?antebrazoQ:antebrazo)(L,J["e"+s],J["m"+s],asi(q,{so:[1,3,1],cr:E.qcr}));if(o.mano!==0)mano_(L,E,J,s)}
function mano_(L,E,J,s){var b=E["b"+s],m=J["m"+s];(b.h==="puno"?puno:b.h==="senala"?senala:function(L,x,y,a,o){return mano(L,x,y,a,b.h,o)})(L,m[0],m[1],b.ha,{k:b.hk,es:b.es,ve:1,pa:b.pa,so:[2,3,1],l:b.lar,ga:E.qui?ESP:null})}
function pierna_(L,E,J,s,o){o=o||{};var p=E["p"+s],H=J["c"+s],K=J["r"+s],T_=J["p"+s],q={k:p.k,es:p.es};function m(){muslo(L,H,K,asi(q,{so:o.so}))}function b(){bota(L,K,T_,asi(q,{es:p.eb||p.es,fa:p.fa,fx:p.fx,fr:p.fr,col:o.col,pa:p.pa}))}if(p.or){m();b()}else{b();m()}rodillera(L,K[0]+(p.rx||0),K[1]+(p.ry||0),p.ra==null?at(T_[1]-K[1],T_[0]-K[0])-PI/2:p.ra,(p.k?p.k[1]:1)*.92,{so:[1,2,1]})}
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
function cuerpo1(L,E,J,H,w){
 if(E.capa)capa(L,H,E.capa,E.wc==null?w:E.wc);
 if(E.sinCuello!==1)cuelloCapa(L,J.B,{a:(E.to[0]-8)*GR*.6});
 if(E.poste!==0)poste1(L,E,w);
 var an=function(z){var q=H(z);return marcoZ(q)};
 if(E.oD===0)brazo_(L,E,J,"D");
 calzon(L,J.B);pierna_(L,E,J,"D",{});var B=torso(L,J.T,{});cinturon(L,B);pierna_(L,E,J,"I",{so:[1,2,1]});
 cuello(L,B,J.cz);
 brazo_(L,E,J,"I",{so:[2,3,1]});broches(L,B);
 antena(L,an,E.an,{ph:w});mascara(L,J.cz.x,J.cz.y,J.cz,{});antena(L,an,E.an2,{ph:w+.7});
 if(E.oD!==0)brazo_(L,E,J,"D",{so:[2,4,1]})}
function fase1(st,f,n){var L=new Lz(264,232),E=pose1(st,f,n),w=E.w,H=historia(pose1,st,f,n),J=H(0);if(E.antes)E.antes(L,E,J,H);if(!E.solo)cuerpo1(L,E,J,H,w);else E.solo(L,E,J,H);if(E.despues)E.despues(L,E,J,H);neonO(L,{R:CEN,lado:1,x0:120,y0:16,y1:222,se:7,u:.45,no:[ORO,BLA,OJ1]});neonO(L,{R:NEO,lado:-1,x0:0,x1:150,y0:14,y1:214,se:4,u:.56,no:[ORO,BLA,FOR,OJ1]});return L}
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
  cz:{dx:13+c*.8,dy:-23+b*.8,a:.1+c*.02,yw:.5,k:1.3,par:[.1,.1],pin:[.2,.2],mx:.8,my:-.1,cj:[-.4,-.4,1,1],sm:-.3,di:1,ab:.12,aw:1.1,mn:.6+b*.4},
  bI:{a:[128+d*2,160+d*3],l:[38,34],r:1,k:[1,1.06,1.16],ha:2.75+d*.06,h:"garra",hk:1.3,es:-1},bD:{a:[40,120],l:[36,36],f:[196,206,1],r:-1,k:[1.06,1.08,1.1],ha:1.0,h:"plana",hk:1.22,es:-1},
  pI:{p:[34,186],l:[122,122],r:1,es:1,et:1,k:[1.08,1,1],t:[-14,30]},pD:{p:[232,182],l:[116,106],r:-1,es:-1,et:-1,k:[.9,.84,.84],t:[14,26],b:-.3},
  cw:[-.7,.7],cs:.86,trapo:{a:[0,120,.3,150,.62,192,1,205],l:[0,56,.3,72,.62,76,1,54],on:5,fz:5,pl:3.2,nw:1.1,rota:1},an:[-6,-27,-14,-36,-32,-36,-50,-26,-62,-10],an2:[8,-28,13,-38,28,-42,44,-34,56,-20]}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return K?K(f,n,E,w):E}
function cuerpo2(L,E,J,H,w){var an=function(z){return marcoZ(H(z))};
 if(E.trapo)capa(L,H,E.trapo,E.wc==null?w:E.wc);
 piernaQ(L,E,J,"D");piernaQ(L,E,J,"I");calzon(L,J.B);
 if(E.oI===0)brazo_(L,E,J,"I");var B=torso(L,J.T,{});vendas(L,B,.56,.76,3);cinturon(L,B);
 brazo_(L,E,J,"D",{so:[2,3,1]});cuello(L,B,J.cz);
 antena(L,an,E.an,{ph:w});mascara(L,J.cz.x,J.cz.y,J.cz,{});antena(L,an,E.an2,{ph:w+.7});
 if(E.oI!==0)brazo_(L,E,J,"I",{so:[2,3,1]})}
function fase2(st,f,n){var L=new Lz(264,232),E=pose2(st,f,n),w=E.w,H=historia(pose2,st,f,n),J=H(0);if(E.antes)E.antes(L,E,J,H);if(!E.solo)cuerpo2(L,E,J,H,w);else E.solo(L,E,J,H);if(E.despues)E.despues(L,E,J,H);neonO(L,{R:CEN,lado:1,x0:120,y0:16,y1:222,se:7,u:.45,no:[ORO,BLA,OJ1,ESP]});neonO(L,{R:NEO,lado:-1,x0:0,x1:150,y0:14,y1:214,se:4,u:.52,no:[ORO,BLA,FOR,OJ1,ESP]});return L}
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJ1,BOC,NEO,CEN,BLA],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.enmascarado={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[142,50],nf:NF(D1),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[166,122],nf:NF(D2),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase2(st,f,n))}}
]};
})();
