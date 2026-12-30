/* EL ÁRBITRO GLITCH · jefe de la zona 11 (Estadio). No pita el final para que nadie pierda. Tres fases:
   El señor del silbato (X en plena carrera, tarjeta gigante a cámara), La cabina del VAR (araña ancha de monitores y grúas con su cara repetida)
   y Tiempo extra (el estadio mismo: reflectores por hombros, red calada por capa, balón de luz por corazón, tarjetas por dedos).
   Motor de enmascarado.js: cada pixel guarda rampa + tono + capa. Todo sale de un esqueleto y parámetros: nada de imágenes giradas.
   Su motivo son las rayas: la playera, el pasto recién podado y las barras de los tableros son la misma idea. Sin letras ni números. */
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
function dif(A,B){if(Array.isArray(B))return Array.isArray(A)?B.map(function(v,i){return typeof v==="number"&&typeof A[i]==="number"?A[i]-v:v&&typeof v==="object"&&A[i]&&typeof A[i]==="object"?dif(A[i],v):null}):null;if(B&&typeof B==="object"){var r={},k;for(k in A)r[k]=k in B?dif(A[k],B[k]):A[k];return r}return typeof A==="number"&&typeof B==="number"?A-B:A}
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
/* ═════════ 02 · PALETA ═════════ sombra a violeta o azul, luz a amarillo o rosa. Nada grande en blanco: la luz del juego lo quema */
var PIL=["#2a0d22","#5a2132","#93433a","#c87642","#eaa561","#fdd89c"],   /* piel morena */
 RUB=["#3a0d22","#7a2436","#ab4240","#d9704c","#f29a72","#ffc8a0"],       /* cachete colorado de soplar */
 RAL=["#1a1432","#4d4576","#8580ae","#b1adce","#d0cde4","#eceaf8"],       /* raya clara: gris lavanda */
 RAO=["#080614","#110f26","#1c1b3c","#2b2d5a","#43487e","#7a82ba"],       /* raya oscura: azul tinta */
 GOR=["#0b0818","#261a3c","#463460","#6c5585","#9d86b0","#d2c4dc"],       /* gorra */
 NEG=["#07050e","#151128","#262044","#3c3562","#5c548a","#8c85b8"],       /* calzón, zapatos, plástico */
 AMA=["#2b1020","#6b3018","#a8641c","#d5952a","#f8c94c","#fff0a4"],       /* tarjeta amarilla y vivos */
 ROJ=["#23061c","#5a0f2e","#931f3e","#cb394a","#f7705f","#ffbf9c"],       /* tarjeta roja */
 MET=["#10101f","#2b3152","#55618a","#8d9dbb","#c9d6e0","#fbfdf2"],       /* silbato, cromo */
 BLA=["#2a2048","#6d629c","#b9b0da","#efeafc","#ffffff"],
 PLA=["#07060f","#161528","#2a2a44","#464766","#6e7090","#a4a8c4"],
 BIG=["#07050e","#170f28","#2e2044","#54406e","#8a74a4","#c0add0"],       /* bigote y pelo */
 BOC=["#14030e","#3c0a20","#7a1a34","#c4485a","#f08a86"],
 CEN=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],
 FUA=["#5c1c14","#b04a18","#f59422","#ffd65e","#fff8d4"],                 /* fogonazo ámbar */
 OJ1=["#0a0614","#6a2c08","#c87a0c","#ffc824","#fff09a","#b9a9cc","#f3ebe4","#ffffff"], /* 0 tinta 1-4 iris 5-6 blanco 7 brillo */
 GR=PI/180;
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
/* ═════════ 04b · FIERRO ═════════ */
function homo(q){var x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],x3=q[6],y3=q[7],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,h=(dx1*dy3-dx3*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0,
 A1=e-f*h,B1=c*h-b,C1=b*f-c*e,D1=f*g-d,E1=a-c*g,F1_=c*d-a*f,G1=d*h-e*g,H1=b*g-a*h,I1=a*e-b*d;return function(x,y){var w=G1*x+H1*y+I1;return[(A1*x+B1*y+C1)/w,(D1*x+E1*y+F1_)/w]}}
function camara(o){var cy=cos(o.yaw),sy=sin(o.yaw),cp=cos(o.pit),sp_=sin(o.pit),cr=cos(o.rol||0),sr=sin(o.rol||0),D=o.D||190,k=o.k||1,z0=o.z0||0;
 return function(x,y,z){var X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp_;Z=y*sp_+Z*cp+z0;var f=D/mx(26,D-Z);var U=X*cr-Y*sr,V=X*sr+Y*cr;return[o.x+k*U*f,o.y-k*V*f,Z,f*k]}}
function N2(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
function luzN(nx,ny){return-.55*nx-.75*ny}
function luzW(A){var v=luzN(A.nx,A.ny),w=sq(A.nx*A.nx+A.ny*A.ny);return ab(v)<w*.5?(A.ny>0||A.ny===0&&A.nx>0?-1:1)*w*.6:v}
function luzB(b){b=b||0;return function(x,y,A){var v=luzW(A);return(v>.3?4:v>-.35?3:2)+b}}
function barra(L,x1,y1,x2,y2,g,R,tt,op){var st=ab(y2-y1)>ab(x2-x1),o={g:g,gx:st?1:0},k,d=(g-1)/2;for(k in op||{})o[k]=op[k];return L.ln(st?[x1-d,y1,x2-d,y2]:[x1,y1-d,x2,y2-d],R,typeof tt==="number"?tt:function(u,i,j){return tt[mn(j,tt.length-1)]},o)}
function torre(L,p,o){o=o||{};var q=sp(p,3,0,10),n=q.length/3,S=[0],i,j,ca=o.ca||1.15,pf=o.pf==null?.55:o.pf,sg=pf<0?-1:1,nb=o.nb||2,b=o.b||0,c0=o.c0||0,R1=o.R1||ROJ,R2=o.R2||BLA;
 for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]));var T=S[n-1];
 function en(s){s=cl(s,0,T);for(var i=0;i<n-2&&S[i+1]<s;i++);var t=(s-S[i])/((S[i+1]-S[i])||1),d=N2(q[i*3+3]-q[i*3],q[i*3+4]-q[i*3+1]),i2=mn(n-2,i+1),e=N2(q[i2*3+3]-q[i2*3],q[i2*3+4]-q[i2*3+1]);d=N2(mz(d[0],e[0],t),mz(d[1],e[1],t));return{x:mz(q[i*3],q[i*3+3],t),y:mz(q[i*3+1],q[i*3+4],t),w:mz(q[i*3+2],q[i*3+5],t),n:[-d[1]*sg,d[0]*sg],t:d}}
 /* tramos proporcionales al ancho (se ven más largos donde la torre engorda). o.nt fija cuántos son: así las franjas no brincan cuando el hueso respira */
 var B=[0],C=[0],NN=80,s;for(i=1;i<=NN;i++){s=(i-.5)/NN*T;C.push(C[i-1]+T/NN/(2*ca*mx(2.2,en(s).w)))}var nt=o.nt||mx(1,rd(C[NN]));if(torre.mira)torre.mira(o.id,nt);for(i=1;i<nt;i++){var cc=C[NN]*i/nt;for(j=1;j<NN&&C[j]<cc;j++);B.push((j-1+(cc-C[j-1])/((C[j]-C[j-1])||1))/NN*T)}B.push(T);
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
function telesc(L,A1,B1,r0,r1,n,o){o=o||{};var i,d=N2(B1[0]-A1[0],B1[1]-A1[1]),l=Math.hypot(B1[0]-A1[0],B1[1]-A1[1]),R=o.R||MET,b=o.b||0;for(i=n-1;i>=0;i--){var s0=l*i/n,s1=l*(i+1)/n,r=mz(r0,r1,n>1?i/(n-1):0);L.f(function(x,y){var X=x-A1[0],Y=y-A1[1],s=X*d[0]+Y*d[1],w=-X*d[1]+Y*d[0];A.s=s;A.w=w/r;A.nx=-d[1]*A.w;A.ny=d[0]*A.w;return s>=s0-(i?1:0)&&s<=s1&&ab(w)<=r},[mn(A1[0],B1[0])-r0-2,mn(A1[1],B1[1])-r0-2,mx(A1[0],B1[0])+r0+2,mx(A1[1],B1[1])+r0+2],R,function(x,y,A){var v=luzW(A);if(A.s>s1-2.2)return v>0?4+b:2+b;return(v>.62?3:v>.2?5:v>-.2?3:v>-.62?2:1)+b},{so:i===0?o.so:null})}}
function gozne(L,x,y,r,R,o){R=R||MET;L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},o||{});if(r>3){L.ell(x,y,r*.46,r*.46,R,1,{});L.pt(x-.5,y-.5,R,4,{})}}
function sq2(v){return sq(mx(0,v))}
function cable(L,p,r,R,o){return L.tubo(p.length%3===0&&r==null?p:tr3(p,r),R||PLA,function(x,y,A){return luzN(A.nx,A.ny)>.25?3:1},o)}
function se4(w,h,n,k){var p=[];for(var i=0;i<n;i++){var a=i/n*TAU,c=cos(a),s=sin(a);p.push((c<0?-1:1)*Math.pow(ab(c),k||.42)*w,(s<0?-1:1)*Math.pow(ab(s),k||.42)*h)}return p}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function gira(p,o,a,dx,dy){var c=cos(a),s=sin(a),X=p[0]-o[0],Y=p[1]-o[1];return[o[0]+X*c-Y*s+(dx||0),o[1]+X*s+Y*c+(dy||0)]}
/* ═════════ 05 · PINCELES PROPIOS ═════════ */
/* como L.f, pero pix regresa [rampa,tono] por pixel (rayas, tableros, césped) */
function pinx(L,te,bb,pix,op){var M=new Map();return L.f(te,bb,function(x,y){return M.get(fl(y)*4096+fl(x))},function(x,y,A){var r=pix(x,y,A);if(!r)return null;M.set(fl(y)*4096+fl(x),r[0]);return r[1]},op)}
function pxP(L,p,pix,op){return pinx(L,enP(p),cj(p),pix,op)}
function lz(nx,ny,b){return planos(-.55*nx-.7*ny+(b||0))}
/* unidad de rayas: 0 clara, 1 oscura. an=ángulo alrededor de la pieza */
var RAY=[RAL,RAO],PASO=.47;
function franja(an,R){return(R||RAY)[md(fl(an/PASO+.5),2)]}
/* MANGA con rayas a lo largo, puño oscuro con vivo; la boca abierta se ve por dentro */
function manga(L,S,E,o){o=o||{};var k=o.k||1,u1=o.u1||.66,P=o.P||[-.24,6,6,-.1,10.4,9.6,.1,11.6,10.6,.4,11.6,11.4,u1,12.6,12.6],H=geoH(S,E,P,{k:k,es:o.es||1}),a=H.a,q=H.pt(u1,0),b=o.b||0;
 var r1=12.6*k,c=cos(a),s=sin(a);L.f(function(x,y){var X=(x-q[0])*c+(y-q[1])*s,Y=-(x-q[0])*s+(y-q[1])*c;return X*X/10/k/k+Y*Y/(r1*r1)<=1},[q[0]-r1-2,q[1]-r1-2,q[0]+r1+2,q[1]+r1+2],NEG,0,{li:0});
 H.g=pinx(L,H.te,H.bb,function(x,y,A){var t=lz(A.nx,A.ny,b+(A.U>.3&&ab(A.W+.1-A.U*.5)<.16?-.5:0)),z=u1-A.U+.035*(1-A.w*A.w);if(z<.085)return[AMA,mx(1,t-(o.vt||0))];if(z<.2)return[NEG,t];return[franja(Math.asin(cl(A.w,-1,1))+(o.gi||0),o.RA),t]},{li:0,so:o.so||[1,3,1]});return H}
/* brazo flaco: codo huesudo, tendón y muñequera */
var PBF=[-.1,5.4,5.4,.12,7,6.4,.42,7.2,6.4,.74,5.6,5.2,.94,6,6.4,1.06,5,5.4],PAF=[-.1,5.4,5.6,.06,6.4,6.6,.26,7.6,6.4,.55,6.2,5.4,.86,4.7,4.5,1.06,4.6,4.6];
function brazoF(L,S,E,W,o){o=o||{};var k=o.k||[1,1,1],es=o.es||1,R=o.R||PIL,H=hueso(L,S,E,PBF,R,{k0:k[0],k1:k[1],es:es,b:o.b,so:o.so});if(o.arr)o.arr();
 var F=hueso(L,E,W,PAF,R,{k0:k[1],k1:k[2],es:es,b:o.b,so:o.so2});raya(L,F,[.14,-F.lu*.1,.4,-F.lu*.24,.72,-F.lu*.1],2);raya(L,F,[.2,F.lu*.5,.46,F.lu*.5],5);
 var c=H.pt(1,-.1*es);L.ell(c[0],c[1],3.2*k[1],2.8*k[1],R,3+(o.b?-1:0),{on:1,mg:1,li:-1});L.rec(rd(c[0]-1.6),rd(c[1]-1.8),2,1,R,4,{on:1,mg:1,li:-1});
 if(o.mu!==0){var RM=o.RM||NEG,G=hueso(L,E,W,PAF.map(function(v,i){return i%3?v+1.5:v}),RM,{k0:k[1],k1:k[2],es:es,b:o.b,cl:function(){return A.U>.72+.04*(1-A.w*A.w)&&A.U<.95+.04*(1-A.w*A.w)}});L.f(G.te,G.bb,AMA,function(x,y,A){var u=A.U-.04*(1-A.w*A.w);return u>.79&&u<.87?lz(A.nx,A.ny,-.1):null},{en:G.g})}return{H:H,F:F}}
/* PLAYERA: manto de rayas verticales que se tuerce. Las rayas viven en el ángulo del cuerpo; yH y yC son cuánto giran hombros y cadera */
var WPL=[0,15,15,.05,20,20,.12,22.6,22.6,.3,21,20.6,.55,16.6,16.4,.78,16.4,16.8,.92,18.6,19,1.04,20.6,21];
function playera(L,B,o){o=o||{};var yH=o.yH||0,yC=o.yC||0,tw=yH-yC,s1=o.s1||1.04,on=o.on||0,ph=o.ph||0,RA=o.RA,b=o.b||0;
 function yaw(s){return mz(yH,yC,cl(s*1.05,0,1))}
 return telaZ(L,30,26,function(u,v){var s=v*s1,an=mz(-PI/2,PI/2,u),w=sin(an),p=B.F(mn(s,1),w),q=B.F(1,w),e=s>1?s-1:0,dn=B.F(1,0),up=B.F(.9,0),dx=(dn[0]-up[0])*10,dy=(dn[1]-up[1])*10;
   var a=an-yaw(s),pl=sin(a*4.4+s*6.4*(tw<0?-1:1)*1.0+ph*.0)*1.5*sin(PI*cl((s-.16)/.9,0,1))*(.5+ab(tw)*.7);/* pliegues que nacen del giro */
   var vu=s>.74?(s-.74)*on*sin(an*2.2+ph)*3.4:0;return[p[0]+dx*e+vu*.8,p[1]+dy*e+vu*.45+(s>.98?sin(an*3+ph)*1.2:0),cos(an)*(o.pr||17)+pl*(o.pl||1)+vu]},
  function(u,v,de,l){var s=v*s1,an=mz(-PI/2,PI/2,u),t=l+b>.77?4:l+b>.34?3:l+b>.02?2:1;if(s>s1-.035)return[NEG,mx(1,t-1)];return[franja(an-yaw(s),RA),t]},{li:0,so:o.so,lr:RAO})}
/* CALZÓN: pierna suelta con vuelo y vivo de lado */
function pernera(L,H_,K,o){o=o||{};var k=o.k||1,u1=o.u1||.56,G=geoH(H_,K,[-.2,9,9,-.02,13.4,13,.2,14.4,13.6,.44,14.2,14,u1,15.4,15],{k:k,es:o.es||1}),q=G.pt(u1,0),c=cos(G.a),s=sin(G.a),r1=15.2*k,b=o.b||0;
 L.f(function(x,y){var X=(x-q[0])*c+(y-q[1])*s,Y=-(x-q[0])*s+(y-q[1])*c;return X*X/18/k/k+Y*Y/(r1*r1)<=1},[q[0]-r1-3,q[1]-r1-3,q[0]+r1+3,q[1]+r1+3],NEG,0,{li:0});
 G.g=pinx(L,G.te,G.bb,function(x,y,A){var e=u1-A.U+.05*(1-A.w*A.w)*1+.018*sin(A.w*7+(o.ph||0)),f=.32*sin(A.w*5+A.U*6),t=lz(A.nx,A.ny,b+f-.12);if(e<0)return null;if(e<.055)return[AMA,mx(1,t)];var z=A.W-(o.vi==null?.5:o.vi);if(ab(z)<.13)return[AMA,mx(1,t-1)];return[NEG,t]},{li:0,so:o.so||[1,3,1]});return G}
/* PIERNA flaca: muslo, rodilla de hueso, calceta a franjas */
var PMF=[-.1,7,7,.2,9,8.4,.6,7.8,7,.9,6.4,6.4,1.06,6.4,6.4],PEF=[-.1,6,6,.06,7,6.4,.28,9,6.4,.55,7.4,5.8,.84,5.4,5.2,1.05,5.4,5.4];
function piernaF(L,H_,K,T_,o){o=o||{};var k=o.k||[1,1,1],es=o.es||1,b=o.b||0;
 function mus(){var g=hueso(L,H_,K,PMF,PIL,{k0:k[0],k1:k[1],es:es,b:b-.1});raya(L,g,[.62,-g.lu*.2,.9,-g.lu*.1],2)}
 function esp(){var g=hueso(L,K,T_,PEF,PIL,{k0:k[1],k1:k[2],es:es,b:b,so:o.so}),G=geoH(K,T_,PEF.map(function(v,i){return i%3?v+1.2:v}),{k0:k[1],k1:k[2],es:es});
  pinx(L,G.te,G.bb,function(x,y,A){var u=A.U-.05*(1-A.w*A.w);if(u<.17)return null;var t=lz(A.nx,A.ny,b);if(u<.24)return[RAL,t];if(u<.33)return[AMA,t];if(u<.42)return[RAL,t];return[RAO,t]},{li:0});
  var q=g.pt(0,0);L.ell(q[0],q[1],6.4*k[1],6*k[1],PIL,function(x,y){return lz((x-q[0])/6.4/k[1],(y-q[1])/6/k[1],b)},{on:1,mg:1,li:-1});var z=g.pt(.03,-.5*es);L.ln([q[0]-3*k[1],q[1]+3.4*k[1],q[0]+1,q[1]+5*k[1],q[0]+4*k[1],q[1]+3*k[1]],PIL,2,{sp:1,on:1,mg:1});L.ell(q[0]-2*k[1],q[1]-2.4*k[1],2*k[1],1.6*k[1],PIL,mn(5,5+rd(b*2)),{on:1,mg:1,li:-1})}
 if(o.or){esp();mus()}else{mus();esp()}}
/* TACHÓN: zapato de futbol enorme. fa rumbo de la punta, su 0..1 cuánto se le ve la suela */
function tachon(L,x,y,fa,k,o){o=o||{};k=k||1;var es=o.es||1,su=o.su||0,b=o.b||0,c=cos(fa),s=sin(fa);function P(p){var r=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*k*es;r.push(x+u*c-v*s,y+u*s+v*c)}return r}
 var h=su*11,i,R=o.R||NEG;
 [[-7,8],[0,9],[12,9],[18,8.4],[24,7]].forEach(function(q,i){if(su>.3)return;L.poly(P([q[0]-2,q[1],q[0]+2,q[1],q[0]+1.3,q[1]+4.4,q[0]-1.3,q[1]+4.4]),MET,i%2?3:4,{li:0})});
 var sl=L.cur(P([-10.4,3,-11,9+h*.7,-5,11+h,5,8.4+h*.86,14,10+h,24,9.4+h*.9,29.4,5+h*.6,28.4,1,12,-2]),AMA,su>.3?2:3,{li:0,D:4,so:o.so});
 if(su>.3){L.cur(P([-8.6,6,-9,8+h*.7,-4.4,9+h,5,6.4+h*.86,14,8+h,23,7.4+h*.9,27,4+h*.6,26,3.4,8,4]),PLA,2,{en:sl,D:4});[[-5,.35],[-3,.9],[13,.45],[12,.95],[21,.3],[21,.86]].forEach(function(q){var z=P([q[0],7+h*q[1]*.92]);L.ell(z[0],z[1],2.7*k,2.5*k,MET,2,{li:0});L.ell(z[0]-.6,z[1]-.7,1.6*k,1.4*k,MET,4,{on:1,mg:1,li:-1})})}
 var g=L.cur(P([-7,-9,-9.6,-3,-10.4,4.6,-5,7.4,6,7,17,7.6,25,7,28.4,3.6,25.6,-.6,18.6,-3,11,-5.4,6.4,-10]),R,3+(b<0?-1:0),{li:0,D:5});
 L.cur(P([-10,2,0,4,12,4,29,3,28,9,-9,9]),R,2+(b<0?-1:0),{en:g});if(es*cos(fa)>0)L.cur(P([-5.6,-8,-7.6,-2,-5,0,-2,-7]),R,4,{en:g});L.cur(P([15,-2.6,22,-1.6,25.4,1,20,1.4]),R,4,{en:g});
 L.poly(P([2,7.4,7,-3.4,10,-3,5.4,7.6]),AMA,3,{en:g});L.poly(P([8.4,7.4,12.8,-2.4,15.2,-1.8,11.4,7.6]),AMA,3,{en:g});
 [[4,-7,9.4,-4.4],[6.8,-8.6,11.6,-5.2]].forEach(function(q){L.ln(P(q),BLA,2,{en:g})});return g}
/* TARJETA en perspectiva. q = esquinas [arriba-izq, arriba-der, abajo-der, abajo-izq]; gl=[[v0,v1,corrimiento],…] rebanadas que se le barren */
function tarjeta(L,q,R,o){o=o||{};var H=homo(q),gl=o.gl||[],bb=cj(q),r=o.r||.1,asp=o.asp||.7,gz=o.gz==null?3:o.gz,W=0;function red(u,v){if(u<0||u>1||v<0||v>1)return false;var a=mn(u,1-u)*asp,b=mn(v,1-v);if(a<r&&b<r){a=r-a;b=r-b;return a*a+b*b<=r*r}return true}
 function sh(v){for(var i=0;i<gl.length;i++)if(v>=gl[i][0]&&v<gl[i][1])return gl[i][2];return 0}
 function UV(x,y){var p=H(x,y);W=sh(p[1]);return[p[0]-W,p[1]]}
 var ca=[bb[0]-14,bb[1]-4,bb[2]+14,bb[3]+6];
 if(gz)L.f(function(x,y){var p=UV(x-gz*.7,y-gz*.75);return red(p[0],p[1])||(p=UV(x-gz*.35,y-gz*.4),red(p[0],p[1]))},ca,R,1,{li:0,so:o.so});
 var g=L.f(function(x,y){var p=UV(x,y);A.u=p[0];A.v=p[1];return red(p[0],p[1])},ca,R,function(x,y,A){var u=A.u,v=A.v,e=mn(u*asp,(1-u)*asp,v,1-v);if(e<.035)return u*asp+v<.75?5:2;if(e<.075)return u+v<1?4:3;var d=u*.55+v;if(d>.5&&d<.64||d>.7&&d<.745)return 4;return d>1.18?2:3},{li:0});
 /* empate: dos barras iguales */
 if(o.ba!==0)L.f(function(x,y){var p=UV(x,y);A.u=p[0];A.v=p[1];return p[0]>.27&&p[0]<.73&&(ab(p[1]-(o.bv||.3))<.045||ab(p[1]-(o.bv||.3)-.17)<.045)},ca,R,1,{en:g});
 gl.forEach(function(z){if(!z[2])return;var e=z[2]>0?1:-1;[[1,NEO],[0,CEN]].forEach(function(w){L.f(function(x,y){var p=H(x,y);if(p[1]<z[0]||p[1]>=z[1])return false;var u=p[0]-z[2],d=w[0]?u-1:-u;return d>0&&d<.045},ca,w[1],2,{fx:1,li:-1})})});return g}
/* MANO QUE AGARRA la tarjeta: palma al frente, pulgar encima, índice y medio por detrás. car() pinta la tarjeta a media mano */
function agarra(L,x,y,a,k,car,o){o=o||{};var R=o.R||PIL,M=marcoP(x,y,a,k,o.es||1);function T(p,r0,r1,b){var q=M(p),n=q.length/2,t=[],i;for(i=0;i<n;i++)t.push(q[i*2],q[i*2+1],mz(r0,r1,i/(n-1))*k);return L.tubo(t,R,function(X,Y,A){return lz(A.nx,A.ny,b||0)},{li:0,so:o.so})}
 T([12,2,22,8,29,14.4],4,3.6,-.1);T([13,6,18.6,12,23,18],4,3.5,-.2);car();
 var G=L.cur(M([-6,-6.6,1,-9.6,9,-11,15,-8,17,-1,17,7,12,12.4,3,12,-5,7.4]),R,3,{li:0,so:o.so2,D:5});L.cur(M([-4,-6,3,-9,10,-9.6,12,-4,6,-1,-1,-1]),R,4,{en:G});L.cur(M([-6,8,2,5,8,4,8,14,0,14]),R,2,{en:G});L.ln(M([2,3,7,-1,9,-6]),R,2,{en:G,sp:1});
 [[8.4,3.6],[3.8,2.8]].forEach(function(q,i){var g=T([17-i,q[0],8,q[0]-.6],3.7-i*.1,3.3,i?.08:-.12)});
 var g=T([2,-7.4,11,-13.6,20,-12,27,-6.4],4.8,3.8,.06),n=M([24.6,-8.6]);L.ell(n[0],n[1],2.7*k,2.2*k,R,5,{en:g});var z=M([15,-13.4]);return{g:G,M:M}}
DED.apunta=[11,-6.6,22,-8,33,-8.6, 12.4,-1.4,19,1.4,13.6,5, 12,3,17.4,6.4,11.4,8.6, 10,7,14,10.6,8,11.6, 2,-7.6,8,-16,15.6,-19];
/* SILBATO: boquilla, caracol, ranura y argolla. a = rumbo de la boquilla hacia el caracol. Regresa la argolla */
function silbato(L,x,y,a,k,o){o=o||{};var M=marcoP(x,y,a,k,o.es||1),c=M([14.6,2.6]),R=MET,G;
 var b=L.poly(M([-2,-3.6,11,-4.6,18,-4.4,18,3,6,3.4,-2,3]),R,3,{li:0,so:o.so});L.poly(M([-2,-3.6,11,-4.6,18,-4.4,18,-2.6,-2,-1.8]),R,5,{en:b});L.poly(M([-2,1.4,12,1.6,12,4,-2,4]),R,2,{en:b});
 G=L.ell(c[0],c[1],7.6*k,7.4*k,R,function(X,Y,A){var v=-.55*A.nx-.7*A.ny;return v>.6?5:v>.12?4:v>-.4?3:v>-.76?2:1},{li:0});L.ell(c[0]+.4,c[1]+.6,3.7*k,3.6*k,AMA,function(X,Y,A){return A.nx+A.ny<-.3?4:A.d>.6?2:3},{en:G});L.poly(M([6,-4.4,11,-4.8,10,-.6,7,-.6]),R,0,{on:1,mg:1,li:-1});
 var r=M([22.6,4.4]);L.ell(r[0],r[1],2.6*k,2.6*k,R,4,{li:0});L.ell(r[0],r[1],1.1*k,1.1*k,R,0,{on:1,mg:1,li:-1});return r}
/* cordón: cae con su propio peso */
function cordon(L,p,R,g){return L.tubo(tr3(p,g||1.3),R||NEO,function(x,y,A){return A.nx+A.ny<0?2:1},{li:0,D:7})}
/* GLITCH: rebanadas de la imagen que se barren de lado, con orilla cian y rosa. z=[[y,alto,dx,x0,x1],…] */
function falla(L,z){var w=L.w;(z||[]).forEach(function(q){var dx=rd(q[2]);if(!dx)return;for(var y=rd(q[0]);y<q[0]+q[1];y++){if(y<1||y>=L.h-1)continue;var R=[],T=[],K=[],N=[],x,i,a=mx(1,rd(q[3]==null?1:q[3])),b=mn(w-2,rd(q[4]==null?w-2:q[4]));for(x=0;x<w;x++){i=y*w+x;R.push(L.r[i]);T.push(L.t[i]);K.push(L.k[i]);N.push(L.l[i])}
  for(x=a;x<=b;x++){i=y*w+x;var s=x-dx;if(s<a||s>b||x<4||x>259){if(s<a||s>b)L.r[i]=undefined;continue}L.r[i]=R[s];L.t[i]=T[s];L.k[i]=K[s];L.l[i]=N[s]}
  for(x=a;x<=b;x++){i=y*w+x;if(x<5||x>258)continue;if(!L.r[i]&&L.r[i+1]&&!(K[x+1-dx]&1)){L.r[i]=dx>0?NEO:CEN;L.t[i]=2;L.k[i]=3;if(!L.r[i-1]){L.r[i-1]=L.r[i];L.t[i-1]=1;L.k[i-1]=3}}else if(!L.r[i]&&L.r[i-1]&&!(L.k[i-1]&1)){L.r[i]=dx>0?CEN:NEO;L.t[i]=2;L.k[i]=3;x++}}}})}
/* ═════════ 06 · CABEZA ═════════ x derecha, y abajo, centro entre los ojos. O = contorno (no gira), M = piel (rasgos que giran con yw)
   o={a giro, yw, k, ca cachetes 0..1, sil silbato en la boca, ab boca, sm sonrisa, di dientes apretados, par,pin párpados, mx,my mirada, cj cejas [alza,alza,enojo,enojo], vi visera alza, go gorra chueca} */
var TUA=[-1,.12,-.72,-.6,-.2,-.96,.32,-1,.76,-.7,1,-.05],BUA=[-1,.12,-.6,.7,0,.94,.56,.78,1,-.05];
function marcoC(X,Y,o){var a=o.a||0,k=o.k||1,yw=o.yw||0,c=cos(a),s=sin(a),cy=cos(yw*.9),sy=sin(yw*.9)*17;function pon(x,y,r){x*=k;y*=k;r.push(X+x*c-y*s,Y+x*s+y*c)}
 function O(p){var r=[];for(var i=0;i<p.length;i+=2){var y=p[i+1];pon(p[i]+yw*5*cl((y+6)/34,-.3,1),y,r)}return r}
 function M(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i],z=sq(mx(0,1-x*x/620));pon(x*cy+z*sy,p[i+1],r)}return r}
 return{O:O,M:M,k:k,a:a,X:X,Y:Y,yw:yw}}
function ojoC(L,m,G,cx,cy,s,w,h,o){var M=m.M,k=m.k,Oj=o.R||OJ1,Rv=o.RS||PIL,par=o.par||0,pin=o.pin||0,an=o.an||0,N=12,i,u,al=[],ex=[];function P(p){return M(p.map(function(v,i){return i%2?cy+v:cx+s*v}))}function Tt(u){return lut(TUA,u)*h}function Bb(u){return lut(BUA,u)*h}
 for(i=0;i<=N;i++){u=-1+2*i/N;al.push(u*w,Tt(u))}for(i=N-1;i>0;i--){u=-1+2*i/N;al.push(u*w,Bb(u))}for(i=0;i<al.length;i+=2)ex.push(al[i]*(1+1.7/w),al[i+1]*(1+1.8/h));
 L.poly(P(ex),Rv,1,{en:G});var poly=P(al),de=enP(poly),bb=cj(poly);function en(p,R,t){var r=P(p),q=enP(r);L.f(function(X,Y){return q(X,Y)&&de(X,Y)},cj(r),R,t,{en:G})}function ly(u,z){return mx(Tt(u),mz(Tt(u),Bb(u),z)+an*-u*2.6*(1-z*.6))}
 L.poly(poly,Oj,6,{en:G});
 if(par<.93){var lp=[],ip=[];for(i=0;i<=N;i++){u=-1+2*i/N;lp.push(u*w,ly(u,par));ip.push(u*w,mz(Bb(u),Tt(u),pin*.75))}
  en([-w-2,-h-6].concat(lp.map(function(v,i){return i%2?v+2.2:v}),[w+2,-h-6]),Oj,5);
  var ci=P([(o.mx||0)*w*.42*s+w*.02,(o.my||0)*h*.36]),r=(o.ir||4)*k;function cc(rx,ry,t,ox,oy){L.f(function(X,Y){var a=(X-ci[0]-(ox||0))/rx,b=(Y-ci[1]-(oy||0))/ry;return a*a+b*b<=1&&de(X,Y)},[ci[0]-9*k,ci[1]-9*k,ci[0]+9*k,ci[1]+9*k],Oj,t,{en:G})}
  cc(r,r*1.06,1);cc(r*.8,r*.86,2);cc(r*.72,r*.58,3,0,r*.32);cc(r*.44,r*.28,4,0,r*.58);cc(r*(o.pu||.46),r*(o.pu||.46)*1.12,0,0,-r*.04);L.rec(rd(ci[0]-r*.74),rd(ci[1]-r*.8),2,2,Oj,7,{en:G});
  en([-w-2,-h-6].concat(lp,[w+2,-h-6]),Rv,s<0?3:2);if(pin>.04){en([-w-2,h+6].concat(ip,[w+2,h+6]),Rv,s<0?3:2);var ii=P(ip);L.f(function(X,Y){return de(X,Y)&&lin(ii,X,Y)<.6*k},bb,Rv,1,{en:G})}
  var li=P(lp);L.f(function(X,Y){return lin(li,X,Y)<.95*k},[bb[0]-3,bb[1]-3,bb[2]+3,bb[3]+3],TINTA,0,{en:G})}
 else{L.poly(poly,Rv,s<0?3:2,{en:G});var cz=o.ri?[-w*.9,h*.4,-w*.4,-h*.2,w*.2,-h*.34,w*.7,-h*.1,w,h*.3]:[-w*.94,h*.1,-w*.4,h*.56,w*.2,h*.6,w*.7,h*.3,w,-h*.1],l2=sp(P(cz),2,0,6),b2=cj(l2);L.f(function(X,Y){return lin(l2,X,Y)<1.2*k},[b2[0]-2,b2[1]-2,b2[2]+2,b2[3]+2],TINTA,0,{en:G})}}
function cejaC(L,m,cx,cy,s,w,al,an,g,RB){var us=[-1.04,-.5,.1,.7,1.3],th=[1.4,2.5,2.4,1.7,.6],t=[];us.forEach(function(u,i){var p=m.M([cx+s*u*w,cy-8.6-al-(1-u*u)*1.6+an*-u*2.8]);t.push(p[0],p[1],th[i]*(g||1)*m.k)});L.tubo(t,RB||BIG,function(x,y,A){return A.ny<-.25?3:1},{li:0})}
function gorra(L,m,o){var O=m.O,k=m.k,yw=m.yw,R=o.RG||GOR,V=o.RV||AMA,g,i,vi=o.vi||0;
 g=L.cur(O([-21.6,-10,-23.4,-20,-19.6,-30,-10,-37,2,-39,13,-36.4,20.6,-28.6,22.4,-18,21.4,-10]),R,3,{li:0,D:5});
 L.cur(O([9,-42,14,-30,14.6,-18,13,-6,30,-6,30,-42]),R,2,{en:g});L.cur(O([17,-40,19.4,-26,19,-6,34,-6,34,-40]),R,1,{en:g});L.cur(O([-21,-18,-18,-28,-9,-35,-3,-36,-9,-30,-14,-22,-16,-14]),R,4,{en:g});L.cur(O([-17,-25,-11,-32.4,-6,-34.6,-10,-29,-14,-23]),R,5,{en:g});
 var cu=m.M([0,0])[0]-m.X;function g2(p){return O(p)}
 L.ln(O([1+yw*3,-39,-4+yw*8,-30,-3+yw*12,-19]),R,1,{en:g,sp:1});L.ln(O([1+yw*3,-39,12+yw*4,-31,17+yw*3,-19]),R,0,{en:g,sp:1});L.ln(O([-1+yw*3,-39,-13,-31,-18,-19]),R,2,{en:g,sp:1});
 /* cinta y marca de empate: dos barritas iguales */
 L.poly(O([-26,-18,-10,-16.4,8,-16.6,26,-18.6,26,-13.4,8,-11.6,-10,-11.4,-26,-13]),V,function(x,y){return x<m.X-6*k?4:x<m.X+13*k?3:2},{en:g});
 var b=O([1+yw*12,-26]);L.poly(O([-3+yw*10,-27.6,6+yw*10,-28,6.4+yw*10,-25.6,-2.6+yw*10,-25.2]),V,3,{en:g});L.poly(O([-2.4+yw*10,-23.4,6.6+yw*10,-23.8,7+yw*10,-21.4,-2+yw*10,-21]),V,3,{en:g});
 var bo=O([1+yw*3,-39.4]);L.ell(bo[0],bo[1],3.4*k,2*k,V,3,{li:0});
 /* visera: sale hacia la cámara y tapa el sol */
 var x0=-19+yw*8,x1=21+yw*16,pf=-6+vi*-7,mm=(x0+x1)/2+yw*6,v=L.cur(O([x0,-15,x0+5,-18.4,mm-4,-20.4,x1-10,-19.6,x1,-15+vi*-2,x1+2+yw*3,pf-3,x1-3,pf+.6,mm+4,pf-2.6,mm-10,pf-3.4,x0+4,-10]),R,3,{li:0,so:[1,4,1],D:5});
 L.cur(O([x0+2,-15,x0+7,-17.8,mm-4,-19.6,x1-14,-18.8,mm+2,-15,mm-12,-13]),R,4,{en:v});L.cur(O([mm+4,-20,x1-8,-19,x1+4,-12,x1+4,pf+2,mm+10,pf+1,mm+16,-12]),R,2,{en:v});
 L.ln(O([x0+4,-10.8,mm-10,pf-4.4,mm+4,pf-3.6,x1-3,pf-.6,x1+1.4,pf-3.6]),V,function(u){return u<.45?4:u<.75?3:2},{en:v,sp:1});return v}
function cabeza(L,X,Y,o){var m=marcoC(X,Y,o),O=m.O,M=m.M,k=m.k,yw=m.yw,ca=o.ca||0,ab_=mx(0,o.ab||0),dj=ab_*6,G,p,i,q,sm=o.sm||0,sil=o.sil||0,R=o.RS||PIL,RB=o.RB||BIG,RU=o.RU||RUB;
 function cu(p,t,Rr,e){L.cur(p,Rr||R,t,{en:e||G,D:5})}
 /* nuca, patilla y oreja */
 L.cur(O([-19,-14,-24,-10,-24.6,2,-21,10,-12,12,-8,-10]),RB,2,{li:0,D:4});
 function oreja(s){var e=O([s*22.4-yw*2,-1]),w=(s<0?5.6:mx(1.5,5-yw*6))*k;var g=L.ell(e[0],e[1],w,8*k,R,s<0?3:2,{li:0});L.ell(e[0]+s*-.4*k,e[1]+.6*k,w*.55,5*k,R,s<0?2:1,{en:g});if(s<0)L.ell(e[0]-1.6*k,e[1]-3.4*k,w*.5,2.6*k,R,4,{en:g})}
 oreja(1);oreja(-1);
 G=L.cur(O([-20,-14,-20.6,-2,-19,8,-15.4,18+dj*.5,-8.4,27+dj,1,30+dj,10,27.4+dj,16.6,18+dj*.5,19.6,8,20.6,-2,20,-14]),R,3,{li:0,D:5});
 cu(O([8,-16,13,-4,12,8,14,18+dj*.5,7,29+dj,30,34+dj,34,-16]),2);cu(O([15.6,-16,18,0,16,12+dj*.4,11,28+dj,34,30+dj,34,-16]),1);
 cu(O([-19.6,2,-14,3,-12,9,-14.6,14,-18.4,9]),4);cu(O([-9,24+dj,-3,22.4+dj,3,24+dj,1,28+dj,-5,28+dj]),4);cu(O([-7,24.6+dj,-3.4,23.6+dj,-1,25+dj,-4,26.6+dj]),5);L.ln(O([1.4+yw*4,25+dj,1.2+yw*4,28+dj]),R,2,{en:G});
 /* sombra de la visera */
 cu(O([-24,-16,-24,-8.6,-10,-6.6,6,-6.8,24,-8,24,-16]),2);cu(O([4,-16,8,-7,24,-6.4,30,-16]),1);
 /* cachetes de trompetista */
 if(ca>.12){[-1,1].forEach(function(s){var e=O([s*(11+ca*4.6)+yw*(s>0?4.4:3),14.6+dj*.4]),rx=(6+ca*7.4)*(s>0?mx(.55,1-yw*.3):1+yw*.06)*k,ry=(6+ca*5.4)*k,g=L.ell(e[0],e[1],rx,ry,R,function(x,y,A){return lz(A.nx,A.ny,s<0?.02:-.32)},{li:-1,g:G});L.ell(e[0]+(s<0?-.8:.4)*k,e[1]+1.6*k,rx*.62,ry*.52,RU,s<0?3:2,{en:G});L.ell(e[0]-rx*.36,e[1]-ry*.44,rx*.3,ry*.2,R,s<0?5:4,{en:G});
   var a0=s<0?.1:2.0,t=[],n=9;for(var i=0;i<=n;i++){var a=mz(s<0?.05:PI*.98,s<0?PI*.8:PI*.28,i/n);t.push(e[0]+cos(a)*rx*.98,e[1]+sin(a)*ry*.98)}L.ln(t,R,s<0?2:1,{en:G})})}
 /* ojos */
 var pr=o.par||[0,0],pi=o.pin||[0,0],c=o.cj||[0,0,0,0];
 ojoC(L,m,G,9.4,-.6,1,6.8,6.2,{par:pr[1],pin:pi[1],an:c[3],mx:o.mx,my:o.my,R:o.RO,RS:R,ri:o.ri,pu:o.pu,ir:o.ir});ojoC(L,m,G,-9.2,-.4,-1,7.4,6.6,{par:pr[0],pin:pi[0],an:c[2],mx:o.mx,my:o.my,R:o.RO,RS:R,ri:o.ri,pu:o.pu,ir:o.ir});
 cejaC(L,m,9.4,-.6,1,6.6,c[1],c[3],.95,RB);cejaC(L,m,-9.2,-.4,-1,7.4,c[0],c[2],1.1,RB);
 /* boca */
 var yb=18.6,wl=8.6*(o.aw==null?1:o.aw),d=ab_*9,di=o.di>.5;
 if(sil<.5){if(ab_>.06||di){var dd=mx(d,di?3:0),e=-sm*2.6;cu(M([-wl,yb+e,-wl*.4,yb-1.4,0,yb-1,wl*.4,yb-1.4,wl,yb+e,wl*.8,yb+1.4+dd*.8+e*.4,0,yb+2.6+dd,-wl*.8,yb+1.4+dd*.8+e*.4]),0,BOC);if(d>3.4)cu(M([-wl*.5,yb+dd,0,yb+dd*.62,wl*.5,yb+dd,wl*.3,yb+1.6+dd,-wl*.3,yb+1.6+dd]),3,BOC);
   var f=mn(3,1.6+dd*.3);L.poly(M([-wl*.8,yb-.6+e*.5,0,yb-.8,wl*.8,yb-.6+e*.5,wl*.72,yb-.6+f+e*.3,0,yb-.6+f,-wl*.72,yb-.6+f+e*.3]),BLA,function(x){return x<m.X+9*k?3:2},{en:G});for(i=-2;i<3;i++)L.ln(M([i*wl*.27,yb-1,i*wl*.27,yb-.8+f]),BLA,1,{en:G});if(di)L.poly(M([-wl*.72,yb+dd+.4,wl*.72,yb+dd+.4,wl*.6,yb+1.8+dd,-wl*.6,yb+1.8+dd]),BLA,2,{en:G})}
  else L.ln(M([-wl*.8,yb-sm*2.2,-wl*.3,yb+.6,wl*.3,yb+.6,wl*.8,yb-sm*2.2]),BOC,0,{en:G,sp:1})}
 else{q=M([1,yb+.4]);L.ell(q[0],q[1],4.4*k,3.4*k,BOC,1,{en:G})}
 /* nariz grandota */
 p=M([0,0]);var nx=p[0]-X;function N(p){var c_=cos(m.a),s_=sin(m.a),r=[];for(var i=0;i<p.length;i+=2){var x=p[i]*k*(1),y=p[i+1]*k;r.push(X+(x+yw*17*k)*c_-y*s_,Y+(x+yw*17*k)*s_+y*c_)}return r}
 var ng=L.cur(N([-2.6,-4,-3.4,3,-6.4,8,-6,12,-1.6,13.4,2,14.2+yw,5.4+yw*3,12.6,6.4+yw*4,9,3.4+yw*3,3,2,-4]),R,3,{li:-1,g:G,D:5});L.cur(N([1.6,-4,3+yw*3,4,6+yw*4,9,5+yw*3,14,-3,14.4,2,11,2.4+yw*2,6]),R,2,{en:G,cl:enP(N([-9,-6,12,-6,14,16,-9,16]))});L.ln(N([-6.4,8.4,-6,12,-1.6,13.4,2.4,14,5.6+yw*3,12.4,6.4+yw*4,9.4]),R,1,{en:G,sp:1});L.ln(N([-1,-3,-1.6,2,-2.6,7]),R,4,{en:G,sp:1});var z=N([-1,8.4]);L.ell(z[0],z[1],2.3*k,1.9*k,R,5,{en:G});z=N([1.6,12.6]);L.rec(rd(z[0]),rd(z[1]),2,1,R,0,{en:G});
 /* bigote de puntas enroscadas */
 var by=15.2-(o.bi||0)-ca*1.2,bl=(o.bl||1)*(1-ca*.12);[-1,1].forEach(function(s){var w=s>0?1-yw*.25:1,b=M([s*1,by-.6,s*6,by+1.2,s*11*w,by+.2])
  ,e=O([s*17.4*w*bl+yw*7,by-1.6-ca*1.2,s*20.4*w*bl+yw*7,by-6.4-ca*1.4,s*17*w*bl+yw*7,by-8.8-ca]),t=[],r=[1.6,3.1,2.7,1.9,1.3,.8];b.concat(e).forEach(function(v,i){t.push(v);if(i%2)t.push(r[(i-1)/2]*k)});L.tubo(t,RB,function(x,y,A){return A.ny<-.3?(s<0?4:3):A.ny<.35?2:1},{li:0,D:6})});
 if(sil>=.5){q=M([2,yb+.6]);m.arg=silbato(L,q[0],q[1],m.a+.34-yw*.1,k*1.0,{so:[1,2,1]})}
 gorra(L,m,o);
 /* audífono */
 var au=O([-22.4-yw*2,0]);if(o.au!==0){if(o.au===2){L.tubo([O([-25,-2])[0],O([-25,-2])[1],2.6*k,O([-20,-34])[0],O([-20,-34])[1],2.8*k,O([1,-43])[0],O([1,-43])[1],3*k,O([20,-35])[0],O([20,-35])[1],2.6*k,O([25,-8])[0],O([25,-8])[1],2.4*k],o.RA||NEG,luzT(0),{li:0});
   var r2=O([24.4+yw,0]);L.ell(r2[0],r2[1],mx(2,(5-yw*4))*k,9*k,NEG,2,{li:0})}
  var a2=o.au===2?1.5:.86;L.ell(au[0],au[1],7*k*a2,8.6*k*a2,NEG,function(x,y,A){return lz(A.nx,A.ny,0)},{li:0});L.ell(au[0]-.6,au[1]-.4,4.6*k*a2,5.8*k*a2,o.RL||AMA,function(x,y,A){return A.nx+A.ny<-.2?4:3},{li:0});L.ell(au[0]-.4,au[1],2.6*k*a2,3.4*k*a2,NEG,1,{on:1,mg:1,li:-1})}
 m.G=G;return m}
/* ═════════ 07 · ESQUELETO ═════════ */
function marcoT(t){var N=t.N,C=t.C,dx=C[0]-N[0],dy=C[1]-N[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,Qx=(N[0]+C[0])/2+nx*(t.cb||0)*2,Qy=(N[1]+C[1])/2+ny*(t.cb||0)*2,W=sp(t.W||WPL,3,0,4),k0=t.k0||1,k1=t.k1==null?k0:t.k1,yw=t.yw||0,ab1=t.br||0;
 function an(s,q){var i=0,n=W.length/3;while(i<n-2&&W[i*3+3]<s)i++;var u=cl((s-W[i*3])/((W[i*3+3]-W[i*3])||1),0,1);return mz(W[i*3+q],W[i*3+3+q],u)*mz(k0,k1,s)+ab1*mx(0,1-ab(s-.34)*3.2)}
 function F(s,w){var a=1-s,x=a*a*N[0]+2*s*a*Qx+s*s*C[0],y=a*a*N[1]+2*s*a*Qy+s*s*C[1],tx=2*a*(Qx-N[0])+2*s*(C[0]-Qx),ty=2*a*(Qy-N[1])+2*s*(C[1]-Qy),m=Math.hypot(tx,ty)||1,e=w*(w<0?an(s,1):an(s,2));return[x+ty/m*e,y-tx/m*e]}
 function wf(f){return sin(cl(f*PI/2+yw,-PI/2,PI/2))}
 function G(p){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i],wf(p[i+1]));o.push(q[0],q[1])}return o}
 function Gw(p){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i],p[i+1]);o.push(q[0],q[1])}return o}
 return{F:F,G:G,Gw:Gw,wf:wf,yw:yw,l:l,k:k0,gi:at(-dx,dy)}}
var CIC={idle:1,run:1,tired:1};
function pol(a,l){return[cos(a*GR)*l,sin(a*GR)*l]}
function juntas(E){var ca=E.ca,t=E.to,N=ma(ca,pol(t[0]-90,t[1])),T=asi(E.tz||{},{N:N,C:ca,cb:E.cb,yw:E.yt,br:E.br}),B=marcoT(T),hw=E.hw||[-1,1],J={ca:ca,N:N,T:T,B:B};J.hI=ma(B.F(.13,hw[0]),E.dI||[0,0]);J.hD=ma(B.F(.13,hw[1]),E.dD||[0,0]);
 J.cz=asi(E.cz,{x:N[0]+E.cz.dx,y:N[1]+E.cz.dy});["I","D"].concat(E.b2?["K","L"]:[]).forEach(function(s){var b=E["b"+s],h=s==="I"?J.hI:s==="D"?J.hD:J["h"+s]=ma(B.F(b.s||.3,b.w||0),[0,0]),e=ma(h,pol(b.a[0],b.l[0])),m=ma(e,pol(b.a[1],b.l[1]));if(b.f&&b.f[2]>0){m=[mz(m[0],b.f[0],b.f[2]),mz(m[1],b.f[1],b.f[2])];var e2=codo(h,m,b.l[0],b.l[1],b.r||1);e=[mz(e[0],e2[0],b.f[2]),mz(e[1],e2[1],b.f[2])]}J["e"+s]=e;J["m"+s]=m});
 var q=E.cw||[-.62,.62],sc=E.cs||.94;J.cI=B.F(sc,q[0]);J.cD=B.F(sc,q[1]);["I","D"].forEach(function(s){var p=E["p"+s];J["p"+s]=p.p;J["r"+s]=codo(J["c"+s],p.p,p.l[0],p.l[1],p.r)});
 J.cA=B.F(.07,-.86);J.cB=B.F(.05,.8);return J}
function historia(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=juntas(CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,i,n)))}return function(k){var x=f-k,i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)}}
function onda(L,x,y,rx,ry,a0,a1,g,R,t,se){var n=26,p=[],i;for(i=0;i<=n;i++){var u=i/n,a=mz(a0,a1,u);p.push(x+cos(a)*rx,y+sin(a)*ry,mx(.5,g*sin(PI*(.06+.88*u))))}var T=tubT(p,2);L.f(T.te,T.bb,R,function(X,Y,A){if(hh(fl(A.s/11),se||1,3)<.2)return null;return ab(A.w)<.4?t:mx(0,t-1)},{fx:1,li:-1})}
function aroPiso(L,x,y,rx,R,t,se,g){var ry=rx*.24;L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry,d=sq(a*a+b*b);return ab(d-1)<(g||1.4)/rx*(1+ab(a)*.2)+ (g||1.4)/ry*ab(b)*.45},[mx(3,x-rx-3),y-ry-3,mn(260,x+rx+3),mn(229,y+ry+3)],R,function(X,Y){return hh(fl(at((Y-y)/ry,(X-x)/rx)*5),se||1,2)<.24||X<4||X>259||Y>228?null:t},{fx:1,li:-1,sb:1})}
function grietas(L,x,y,n,l,se){for(var i=0;i<n;i++){var a=(i+.5+(hh(i,se,1)-.5)*.6)/n*TAU,d=l*(.7+hh(i,se,2)*.6),X=x,Y=y-1,p=[X,Y],j;for(j=1;j<5;j++){var q=a+(j%2?.5:-.5)*(hh(j,se+i,3)*.8+.3);X+=cos(q)*d/4;Y=mn(227,Y+sin(q)*d/4*.26);p.push(X,Y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}}
function sudor(L,x,y,n,t,se,k){for(var i=0;i<n;i++){var a=mz(-2.7,-.45,(i+hh(i,se,1)*.6)/n),r=(k||26)*(.5+t*.8),X=x+cos(a)*r,Y=y+sin(a)*r*.8+t*t*16;if(X<6||X>257||Y<6)continue;L.tubo([X,Y,1.7*(1.1-t*.6),X-cos(a)*4,Y-sin(a)*4+2,.4],CEN,3,{li:0,v:1})}}
function velocidad(L,n,t,se,R,o){o=o||{};var a=o.a==null?.5:o.a,c=cos(a),s=sin(a);for(var i=0;i<n;i++){var h=hh(i,se,1),u=md(hh(i,se,2)+t,1),d=(h-.5)*(o.w||200),r=mz(o.de||110,-(o.at||130),u),l=22+hh(i,se,3)*34,X=(o.x||126)+c*r-s*d,Y=(o.y||110)+s*r+c*d;if(X-c*l<5||X>257||Y-s*l<5||Y>225||Y<5||X<5)continue;L.tubo([X,Y,1.5,X-c*l*.5,Y-s*l*.5,1.1,X-c*l,Y-s*l,.4],R||CEN,u<.6?2:1,{fx:1,li:-1,sb:1})}}
function monta(L,E,J,H,w,fn){if(E.antes)E.antes(L,E,J,H);if(E.solo)E.solo(L,E,J,H);else if(E.dx||E.dy){var Q=lienzoM();fn(Q,E,J,H,w);pegaT(L,Q,rd(E.dx||0),rd(E.dy||0))}else fn(L,E,J,H,w);if(E.despues)E.despues(L,E,J,H)}
/* ═════════ 08 · FASE 1 · EL SEÑOR DEL SILBATO ═════════ la X: tarjeta arriba a la derecha, dedo arriba a la izquierda, tachón que empuja abajo a la izquierda, rodilla al frente */
function base1(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6);return{w:w,ca:[119,151+b*1.6],to:[12+c*.6,64+b*1.2],cb:6+b*.4,br:b*.5,yH:.62,yC:-.5,hw:[-.98,.9],
  cz:{dx:7+c*.7,dy:-38-b*.5,a:.03+c*.02,yw:.62,k:1.07,ca:.95,sil:1,ab:0,sm:0,di:0,par:[.1,.1],pin:[.2,.2],mx:.9,my:.15,cj:[.6,.6,.7,.7],vi:.1,au:1},
  bI:{a:[206+c*1.2,213+d*2.4],l:[38,36],f:[46,60,0],r:-1,k:[1.02,.98,1.02],ha:-2.72+d*.05,h:"apunta",hk:1.16,es:-1},
  dD:[0,3],bD:{a:[46-c*1.4,-26-b*1.6],l:[29,31],f:[205,95,0],r:1,k:[1.08,1.26,1.5],ha:-1.46+c*.03,h:"tarjeta",hk:1.42,es:1},
  t:{w:50,h:78,a:.14+d*.02,pe:.15,sh:.05,R:AMA},
  pI:{p:[50,201],l:[47,45],r:-1,k:[1.02,1,.98],fa:.62,es:-1,fk:1.06,su:0},pD:{p:[194,188-b*1.6],l:[52,46],r:-1,k:[1.1,1.16,1.12],fa:-.32+d*.05,su:.5,es:1,fk:1.14},
  cs:.97,cw:[-.5,.52],on:1}}
function brazo1(L,E,J,s,o){var b=E["b"+s],h=J["h"+s],e=J["e"+s],m=J["m"+s];o=o||{};var q={k:b.k,es:b.eb||(s==="I"?-1:1),so:o.so,b:b.b,RM:o.RM};brazoF(L,h,e,m,q);manga(L,h,e,{k:b.k[0]*1.02,es:q.es,b:b.b,so:o.so,gi:b.gi||0,RA:E.RA})}
function esquinas(H,t){var a=H.a+(t.a||0),c=cos(a),s=sin(a),w=t.w/2,h=t.h,pe=t.pe||0,sh=(t.sh||0)*h,ini=t.ini==null?.0:t.ini;function P(u,v){/* u a la derecha de la tarjeta, v hacia arriba */return[H.x+c*v-s*u,H.y+s*v+c*u]}
 return[].concat(P(-w*(1+pe)-sh,ini+h),P(w*(1+pe)-sh,ini+h*(1-(t.in||0))),P(w*(1-pe),ini),P(-w*(1-pe),ini))}
function mano1(L,E,J,s,o){var b=E["b"+s],m=J["m"+s];o=o||{};if(b.h==="tarjeta"){var c=pol(b.ha/GR,9*b.hk),q=esquinas({x:m[0]+c[0],y:m[1]+c[1],a:b.ha},E.t);E.qT=q;return agarra(L,m[0],m[1],b.ha,b.hk,function(){tarjeta(L,q,E.t.R||AMA,{gl:E.gl,so:[3,5,1]})},{es:b.es})}
 if(b.h==="apoyo")return apoyo(L,m[0],m[1],0,{k:b.hk,es:-1});if(b.h==="puno")return puno(L,m[0],m[1],b.ha,{k:b.hk,es:b.es,so:o.so});return mano(L,m[0],m[1],b.ha,b.h,{k:b.hk,es:b.es,pa:b.pa,so:o.so})}
function pata1(L,E,J,s,o){var p=E["p"+s],H=J["c"+s],K=J["r"+s],T_=J["p"+s];o=o||{};var kk=p.k||[1,1,1];if(!p.pd)tachon(L,T_[0],T_[1],p.fa,(p.fk||1.06)*1,{su:p.su,b:p.b,es:p.ef||1});piernaF(L,H,K,T_,{k:kk,es:p.es,b:p.b,or:p.or,so:o.so});if(p.pd)tachon(L,T_[0],T_[1],p.fa,(p.fk||1.06)*1,{su:p.su,b:p.b,es:p.ef||1});pernera(L,H,K,{k:(p.kc||1)*kk[0],es:p.es,b:p.b,ph:E.w+(s==="I"?1:0),vi:p.vi})}
function cuelloF(L,B,cz){var a=B.F(.03,0),M=marcoC(cz.x,cz.y,cz),b=M.O([1,20]),k=cz.k,T=tubT([a[0],a[1]+6,9.6*k,mz(a[0],b[0],.5),mz(a[1],b[1],.5),7.8*k,b[0],b[1],8.4*k],5),g=pinta(L,T,PIL,function(x,y,A){return A.nx<-.45?3:A.nx<.3?2:1},{li:0});var n=[mz(a[0],b[0],.42)+3.4*k,mz(a[1],b[1],.42)];L.ell(n[0],n[1],2.4*k,2.8*k,PIL,3,{en:g});L.rec(rd(n[0]-1),rd(n[1]-2),2,1,PIL,4,{en:g});return g}
/* cuello de la playera, cierre y bolsa con la roja asomada */
function solapa(L,B,E){var G=B.G;L.cur(G([.0,-1.1,.05,-.78,.19,-.02,.05,.62,0,.9,-.05,.5,-.02,-.2,-.05,-.7]),NEG,function(x,y){return x<G([.1,0])[0]?3:2},{li:0,so:[1,2,1]});L.ln(G([.05,-.8,.2,-.02,.05,.64]),AMA,function(u){return u<.5?4:3},{sp:0});
 var p=G([.25,.34,.24,.72,.39,.72,.42,.52,.4,.34]);if(E.bolsa!==0){L.poly(G([.17,.4,.155,.62,.3,.64,.3,.42]),ROJ,function(x){return x<G([.2,.5])[0]?4:3},{li:0});L.poly(p,NEG,2,{li:0});L.ln(G([.25,.34,.24,.72]),AMA,3,{on:1,mg:1})}}
function cordon1(L,E,J,H,m){var B=J.B,a=B.G([.03,-.72]),b=B.G([.03,.5]),q=H(1.3),q2=H(2.4),dx=cl(J.cz.x-q.cz.x,-9,9),dy=cl(J.cz.y-q.cz.y,-8,8),r=m.arg;if(r){var c=B.G([.42,-.1]);cordon(L,[a[0],a[1],mz(a[0],c[0],.55)-3-dx*.5,mz(a[1],c[1],.6)-dy*.4,c[0]-dx,c[1]-dy,mz(c[0],r[0],.6)+1-dx*.6,mz(c[1],r[1],.45)+5-dy,r[0],r[1]+1],NEO)}
 else{var z=E.pc||[0,0],d=B.G([.5,.02]),X=d[0]-dx*1.4+z[0],Y=d[1]-dy*1.2+z[1];cordon(L,[a[0],a[1],mz(a[0],X,.6)-2,mz(a[1],Y,.6),X,Y],NEO);cordon(L,[b[0],b[1],mz(b[0],X,.5)+2,mz(b[1],Y,.6),X,Y],NEO);silbato(L,X,Y+4,PI*.42-dx*.05+(E.pa||0),.95*J.cz.k,{so:[1,2,1]})}}
function cuerpo1(L,E,J,H,w){if(E.tras)E.tras(L,E,J,H);
 if(E.oI!==1){brazo1(L,E,J,"I",{});mano1(L,E,J,"I")}
 if(E.oP===1){pata1(L,E,J,"D");pata1(L,E,J,"I",{so:[1,2,1]})}else{pata1(L,E,J,"I");pata1(L,E,J,"D",{so:[1,2,1]})}
 if(E.oD===0){brazo1(L,E,J,"D",{});mano1(L,E,J,"D")}
 cuelloF(L,J.B,J.cz);playera(L,J.B,{yH:E.yH,yC:E.yC,on:E.on,ph:w,RA:E.RA});solapa(L,J.B,E);
 if(E.oM===1&&E.oI===1)brazo1(L,E,J,"I",{so:[2,3,1]});
 if(!J.cz.sil)cordon1(L,E,J,H,{});
 if(E.oD===2){brazo1(L,E,J,"D",{so:[2,3,1]});mano1(L,E,J,"D",{so:[1,2,1]})}
 var m=cabeza(L,J.cz.x,J.cz.y,J.cz);if(m.arg)cordon1(L,E,J,H,m);E.m=m;
 if(E.oI===1){if(E.oM!==1)brazo1(L,E,J,"I",{so:[2,3,1]});mano1(L,E,J,"I",{so:[2,3,1]})}
 if(E.oD!==0&&E.oD!==2){brazo1(L,E,J,"D",{so:[2,4,1]});mano1(L,E,J,"D",{so:[2,3,1]})}
 if(E.sobre)E.sobre(L,E,J,H)}
var D1={};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
function borde(L,no,R1,R2,se){no=[AMA,ROJ,BLA,OJ1,CEN,NEO,FUA,MET].concat(no||[]);neonO(L,{R:R1||CEN,lado:1,x0:110,y0:8,y1:224,se:se||7,u:.42,no:no});neonO(L,{R:R2||NEO,lado:-1,x0:0,x1:156,y0:8,y1:222,se:(se||7)+2,u:.55,no:no})}
function fase1(st,f,n){var L=lienzoM(),E=pose1(st,f,n),w=E.w,H=historia(pose1,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo1);borde(L);falla(L,E.fa);return L}
/* ═════════ 09 · FASE 1 EN MOVIMIENTO ═════════ */
/* pitido: arcos de sonido que salen del silbato. t 0..1, n arcos */
function pitido(L,x,y,a,r0,r1,t,n,R,ap){for(var i=0;i<(n||3);i++){var u=t-i*.2;if(u<=0||u>1)continue;var r=mz(r0,r1,u),g=u<.75?1.9:1.1;onda(L,x-cos(a)*4,y-sin(a)*4,r,r,a-(ap||.6),a+(ap||.6),g,R||FUA,3-(u>.7?1:0),i+3)}}
/* pisada: pasto y tierra que salta */
function terron(L,x,y,t,se,s,k){k=k||1;for(var i=0;i<6;i++){var a=-PI/2-s*(.35+hh(i,se,1)*.9),v=(12+hh(i,se,2)*16)*k,X=x+cos(a)*v*t,Y=y+sin(a)*v*t+t*t*15*k,r=(2.3-t*1.5)*(.6+hh(i,se,3)*.6)*mn(k,1.15);if(r<.7||Y>226||X<6||X>257)continue;L.ell(X,Y,r,r*.8,i%2?PST:TIE,i%3?3:2,{fx:1,li:-1})}}
var PST=["#04140f","#0c3a2c","#1c6640","#3c9a4c","#8ad06a"],TIE=["#160a14","#3a2030","#64404a","#96685c","#c89a78"];
/* paso de carrera: u 0..1 → tobillo relativo a la cadera en x y en alto, rumbo del pie y suela */
var ZAN=[/* u,x,alto,fa,su */0,34,2,-.42,.3, .1,24,0,0,0, .25,-8,0,0,0, .36,-34,1,.25,0, .46,-52,14,.85,0, .56,-52,36,1.15,0, .68,-20,44,.8,0, .8,18,36,.2,.1, .92,40,18,-.35,.4, 1,34,2,-.42,.3];
function zancada(u){u=md(u,1);var i=0;while(i<ZAN.length-10&&ZAN[i+5]<u)i+=5;var t=(u-ZAN[i])/((ZAN[i+5]-ZAN[i])||1);t=t*t*(3-2*t)*.5+t*.5;return[1,2,3,4].map(function(k){return mz(ZAN[i+k],ZAN[i+5+k],t)})}
function pon1(E,s,u,x,k){var q=zancada(u),p=E["p"+s];k=k||1;p.p=[x+q[0]*k,210.6-q[1]*k];p.fa=q[2]*(k<0?-1:1);p.su=q[3];p.ef=1;p.l=[46,44];p.r=-1;return q}
D1.idle=function(f,n,E,w){/* en equilibrio sobre la punta: infla, pita, vuelve a tomar aire */
 var ca=[.9,1,1.08,1.14,1.18,1.2,.62,.42,.5,.64,.76,.84][f],pi=[0,0,0,0,0,0,1,1,1,0,0,0][f],q=[.1,.1,.08,.05,0,0,.3,.36,.2,1,.5,.16][f],dd=[0,0,1,3,1,0,2,4,1,0,0,0][f];
 E.cz.ca=ca;E.cz.par=[q,q];E.cz.pin=[.2+pi*.3,.2+pi*.3];E.cz.cj=[.6+ca*1.2-1,.6+ca*1.2-1,.7+pi*.5,.7+pi*.5];E.cz.mx=[.9,.9,.8,.5,.3,.3,.9,1,1,.9,.9,.9][f];
 var z=sin(w-.4),z2=sin(w-1.3);E.ca[1]+=z*1.4;E.to[0]+=z2*2.2+pi*2.4;E.cz.a+=z2*.035+pi*.05;E.cz.dx+=pi*2;E.bI.a=[E.bI.a[0]-z2*4,E.bI.a[1]-sin(w-1.9)*6];E.bI.ha-=sin(w-2.2)*.12;E.br+=(ca-.8)*2;E.bI.l=[E.bI.l[0]+dd*.4,E.bI.l[1]+dd*.6];E.t.a+=[0,0,0,0,0,.02,-.05,.05,-.03,.02,0,0][f];
 E.gl=f===7?[[.42,.56,.09],[.7,.78,-.07]]:f===8?[[.5,.58,-.06]]:null;E.pD.p[1]-=[0,1,3,4,3,1,0,-1,0,2,2,1][f];E.pD.fa+=[0,0,-.05,-.08,-.05,0,.05,.08,.04,0,0,0][f];
 E.antes=function(L){if(pi)halo1(L,158,82,f-6)};return E};
/* el pitido se ve por detrás de todo: aros grandes que se abren */
function halo1(L,x,y,t){[0,1].forEach(function(i){var r=50+t*20+i*20;[[-1.25,-.2],[.35,1.35],[1.9,2.7],[-2.75,-1.9]].forEach(function(a,j){onda(L,x,y,r,r,a[0],a[1],(i?2:3)*(1-t*.22),i?NEO:FUA,i?2:3,j+t+i)})})}
/* ── corre: zancadas largas con la tarjeta por delante ── */
D1.run=function(f,n,E,w){var u=f/n,bo=-ab(sin(TAU*u+.5))*9+4,g=sin(TAU*u),h=sin(TAU*u-.7);E.ca=[119,152+bo];E.to=[20+h*2,63];E.cb=5;E.yH=.62+g*.34;E.yC=-.1-g*.4;E.cw=[-.34,.36];E.on=2;
 E.cz.a=.1+h*.03;E.cz.ca=.8+.2*g;E.cz.par=[.1,.1];E.cz.mx=1;E.cz.dy=-37-sin(TAU*u*2-.6)*1.6;E.cz.dx=6;E.cz.cj=[0,0,1,1];
 pon1(E,"I",u,118);pon1(E,"D",u+.5,128);E.pI.es=-1;E.pI.k=[1.02,1,.98];E.pD.k=[1.06,1.1,1.04];E.pD.fk=1.08;
 E.bI={a:[192-g*22,200-g*30],l:[37,34],f:[46,60,0],r:-1,k:[1.02,.98,1.02],ha:(200-g*34)*GR,h:"apunta",hk:1.14,es:-1};E.bD.a=[44-g*10,-34-g*8];E.bD.ha=-1.36+h*.1;E.t.a=.1-h*.1;E.t.h=74;E.t.w=48;
 E.antes=function(L){if(f===1||f===2)terron(L,118,222,(f)*.36,3,-1,1.1);if(f===7||f===8)terron(L,126,222,(f-6)*.36,6,-1,1.1)};return E};
var CA1={ca:[121,160],to:[-11,60],cb:-3,yH:.0,yC:-.1,cz:{dx:12,dy:-36,a:-.02,yw:.66,ca:1.15,par:[.12,.12],pin:[.35,.35],mx:1,my:.2,cj:[-.8,-.8,1.6,1.6]},bI:{a:[118,20],l:[34,30],ha:-.4,hk:1.12,h:"abierta"},bD:{a:[238,192],l:[36,32],ha:3.92,hk:1.3,k:[1.04,1.04,1.1]},t:{w:46,h:66,a:-.06,pe:.06,sh:0},
  pI:{p:[84,212],fa:-.02,fk:1.06},pD:{p:[166,190],fa:-.3,su:.35}},
 ME1={ca:[106,156],to:[10,64],cb:2,yH:.6,yC:-.2,cz:{dx:8,dy:-36,a:.06,yw:.7,ca:.8,par:[0,0],mx:1,my:.2,cj:[-1,-1,1.8,1.8]},bI:{a:[160,190],l:[34,30],ha:-2.9,h:"puno",hk:1.05},bD:{a:[318,326],l:[26,20],ha:5.35,hk:1.5,k:[1.1,1.25,1.4]},t:{w:58,h:44,a:.05,pe:.3,sh:0},pI:{p:[52,207],fa:.35},pD:{p:[164,196],fa:-.2,su:.3}},
 GO1={ca:[98,161],to:[27,62],cb:6,yH:1.05,yC:.15,cz:{dx:6,dy:-37,a:.12,yw:.8,ca:.5,par:[0,0],pin:[.3,.3],mx:1,my:.4,cj:[-1,-1,1.9,1.9]},bI:{a:[190,204],l:[36,33],ha:-2.8,h:"puno",hk:1.05},bD:{a:[388,340],l:[25,20],f:[173,120,1],ha:5.98,hk:1.7,k:[1.15,1.4,1.7]},t:{w:74,h:52,a:.1,pe:.2,sh:.0},pI:{p:[34,206],fa:.45},pD:{p:[158,211],fa:0,su:0}};
/* ── aviso: echa la tarjeta atrás y se llena de aire; la tarjeta empieza a fallar ── */
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,CA1,"o"],[7,CA1]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.2):[0,0];E.ca=[E.ca[0]+t[0],E.ca[1]+(f>3?1:0)];E.oD=f>0?0:1;E.t.a+=t[1]*.03;if(f<2){E.t.h*=[.72,.84][f];E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.84]}E.cz.ca=[.9,1,1.1,1.2,1.24,1.2,1.24,1.2][f];E.w=f*.5;
 E.gl=f<3?null:[[[.2,.34,.12]],[[.5,.62,-.14],[.1,.18,.08]],[[.3,.42,.1],[.7,.8,-.1]],[[.6,.74,.14]],[[.16,.3,-.12],[.8,.88,.1]]][f-3];
 E.sobre=function(L,E,J){if(f<2)return;var q=E.qT,x=(q[0]+q[4])/2,y=(q[1]+q[5])/2,i;for(i=0;i<7;i++){var u=md((f<4?f*.2:v)+i/7,1),a=i*2.4+.4,r=(1-u)*30+34,X=x+cos(a)*r,Y=y+sin(a)*r*.9;if(X>7&&Y>7&&u>.15)L.tubo([X,Y,1.6*u+.4,X+cos(a)*8*(1-u),Y+sin(a)*8*(1-u),.4],FUA,2+i%2,{fx:1,li:-1,sb:1})}};return E};
/* ── tarjetazo en arco ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,CA1,"o"],[2,CA1],[3,entre(E,CA1,ME1,.8),"i"],[4,entre(E,ME1,GO1,.55),"l"],[5,GO1,"o"],[6.8,GO1],[8.6,{t:{w:52,h:64,pe:.18,a:.1},bD:{ha:5.0,hk:1.5,a:[412,328],l:[27,28],f:[190,100,.5]},ca:[114,155]},"io"],[11.7,{bD:{a:[406,334],ha:-1.46+TAU}},"io"]],f);E.oD=f<3?0:1;E.w=f*.5;if(f===3){E.t.h*=.8;E.t.w*=.86;E.bD.l=[22,14];E.ca[1]+=4}if(f<2){E.t.h*=[.8,.84][f];E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.84]}E.on=[1,1,2,4,5,4,3,2,1,1,1,1][f];
 if(f===5){E.ca=[E.ca[0]+3,E.ca[1]+1];E.gl=[[.3,.46,.12]]}if(f===6)E.gl=[[.55,.7,-.08]];
 E.antes=function(L){if(f>4&&f<9)grietas(L,166,222,7,40,5)};E.despues=function(L,E,J){if(f===3)media(L,120,108,96,82,-2.7,-1.0,20,FUA);if(f===4)media(L,122,116,114,96,-2.2,-.05,27,FUA);if(f===5){media(L,130,116,118,98,-1.4,.6,17,FUA);destello(L,238,92,16,34,9,3,FUA);rafaga(L,214,104,9,46,62,4,FUA,3,-1.7,1.3)}if(f===6){media(L,130,116,120,100,-.4,.68,7,FUA);rafaga(L,214,104,8,52,66,4,FUA,2,-1.6,1.2)}};return E};
/* ── se infla como globo y suelta el silbatazo ── */
var IN1={ca:[112,158],to:[-16,64],cb:-9,yH:.35,yC:-.05,br:5,cz:{dx:2,dy:-36,a:-.26,yw:.5,ca:1.5,par:[.75,.75],pin:[0,0],mx:.6,my:-.4,cj:[1.6,1.6,-.4,-.4]},bI:{a:[150,250],l:[34,30],ha:-1.9,h:"puno",hk:1.05},bD:{a:[118,66],l:[29,24],ha:.7,hk:1.2,k:[1.06,1.06,1.1]},t:{w:44,h:58,a:.5,pe:.04},pI:{p:[84,212],fa:0},pD:{p:[158,211],fa:0,su:0}},
 PI1={ca:[108,162],to:[33,58],cb:10,yH:.75,yC:.1,br:-2,cz:{dx:15,dy:-30,a:.2,yw:.72,ca:.9,par:[.55,.55],pin:[.5,.5],mx:1,my:.2,cj:[-.6,-.6,1.9,1.9]},bI:{a:[212,236],l:[37,34],ha:-2.2,h:"abierta",hk:1.12},bD:{a:[128,154],l:[30,26],ha:2.7,hk:1.2,k:[1.06,1.06,1.1]},t:{w:44,h:52,a:-.1,pe:.05},pI:{p:[52,206],fa:.35},pD:{p:[160,212],fa:0,su:0}};
D1.atb=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,IN1,"o"],[3,entre(E,IN1,PI1,.55),"i"],[4,PI1,"o"],[7,PI1],[8.6,{t:{h:50},bD:{a:[90,20],l:[26,24]}},"io"],[9.8,{cz:{ca:.3,par:[.4,.4],cj:[1,1,0,0]},to:[4,60]},"io"],[11.7,{},"io"]],f);E.oD=f>0&&f<10?0:1;E.w=f*.5;E.cz.ca=[1.1,1.4,1.6,1.4,1.1,.9,.7,.5,.3,.3,.6,.85][f];
 if(f===3){E.t.h*=.76;E.bD.l=[26,22]}if(f===10)E.ca[0]+=2;if(f>3&&f<8){var t=tiembla(f,1.4);E.cz.dx+=t[0];E.cz.dy+=t[1]}
 E.despues=function(L,E,J){var r=E.m.arg;if(!r)return;var x=r[0],y=r[1]-2;if(f===1||f===2){for(var i=0;i<6;i++){var a=-.9+i*.36,d=(f===1?40:24)+hh(i,2,1)*8;L.tubo([x+cos(a)*d,y+sin(a)*d,1.6,x+cos(a)*(d-11),y+sin(a)*(d-11),.5],CEN,3,{fx:1,li:-1})}}
  if(f>=4&&f<9){[0,1,2].forEach(function(i){var R=[20,42,64][i]+(f-4)*15;if(R>104)return;onda(L,x-10,y,R,R*1.12,-1,1.05,(i===0?6:4.6)*(f>7?.6:1),i%2?NEO:FUA,3,f+i);onda(L,x-10,y,R-5,(R-5)*1.1,-.8,.85,1.6,FUA,4,f+i+3)});if(f<6)destello(L,x+7,y,13,13,8,f,FUA)}};return E};
/* ── pide el VAR: dibuja el cuadro con los dedos y se abre una pantalla ── */
var EV1={ca:[108,158],to:[-4,62],cb:2,yH:.5,yC:-.1,cz:{dx:10,dy:-37,a:.0,yw:.6,ca:.1,sil:0,sm:.3,par:[.1,.1],pin:[.3,.3],mx:1,my:.3,cj:[.4,-.6,.8,1.4]},bI:{a:[40,-24],l:[30,30],ha:-.5,h:"apunta",hk:1.16,k:[1.02,1.05,1.12]},bD:{a:[34,6],l:[30,27],ha:-.1,h:"apunta",hk:1.24,k:[1.06,1.12,1.2]},pI:{p:[84,212],fa:0},pD:{p:[142,212],fa:0,su:0,fk:1.06}};
function cuadroVAR(L,x,y,w,h,u,im,f,o){o=o||{};var p=[x,y,x+w,y,x+w,y+h,x,y+h,x,y],T=2*(w+h),d=T*mn(1,u),i,q=[p[0],p[1]];if(u>1){var a=mn(1,(u-1)*2)*h/2,cy=y+h/2;pxP(L,[x,cy-a,x+w,cy-a,x+w,cy+a,x,cy+a],function(X,Y){var t=im((X-x)/w,(Y-y)/h);if(t<2&&md(fl(Y),4)<1)return null;if(t<1)t=1;if(ab(Y-(y+md(f*7,h)))<2)t=mn(5,t+1);return[o.R||VID.c,t]},{fx:1,li:-1})}
 for(i=0;i<8&&d>0;i+=2){var l=Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1]),t=mn(1,d/l);q.push(p[i]+(p[i+2]-p[i])*t,p[i+1]+(p[i+3]-p[i+1])*t);d-=l}L.tubo(tr3(q,2.6),CEN,1,{fx:1,li:-1,D:1});L.tubo(tr3(q,1.3),CEN,3,{fx:1,li:-1,D:1});if(u>1)[[x,y,1,1],[x+w,y,-1,1],[x+w,y+h,-1,-1],[x,y+h,1,-1]].forEach(function(c){L.tubo([c[0]+c[2]*12,c[1],2.2,c[0],c[1],2.2,c[0],c[1]+c[3]*12,2.2],FUA,3,{fx:1,li:-1,D:1})});return[q[q.length-2],q[q.length-1]]}
D1.esp=function(f,n,E,w){E=anima(E,[[-1,{}],[1,EV1,"o"],[9,EV1],[11.7,{},"io"]],f);var x=164,y=46,W=90,H=64,u=[0,.3,.66,1.1,1.6,1.6,1.6,1.6,1.6,1.2,.5,0][f],v=(f-4)/5;if(f>10)E.cz.sil=1;else E.cz.sil=0;
 var pt=[[x,y],[x+W*.8,y],[x+W,y+H],[x,y+H],[x+4,y+H]][mn(4,f)];if(f<11&&f>0){E.bD.f=[mn(214,pt[0]-26),pt[1]+16,f<4?1:0];E.bD.ha=f<4?-.5:-.1+sin(v*TAU)*.12;E.bD.r=1}if(f>=4&&f<10){E.bD.f=[x+14,y+H+20+sin(v*TAU)*2,1];E.bD.ha=-1.0+sin(v*TAU)*.1;E.bD.h="abierta";E.bD.es=-1;E.bI.f=[82,122+sin(v*TAU)*2,1];E.bI.r=1;E.bI.ha=.5;E.bI.h="puno";E.oI=1;E.cz.mx=cos(v*TAU)>0?1:.3;E.cz.ab=.35+.25*sin(v*TAU*2);E.to[0]+=sin(v*TAU)*1.4}else if(f>0&&f<4){E.oI=0;E.bI.a=[150,60];E.bI.h="puno";E.bI.ha=1.4}
 E.cz.par=[.1,.1];E.w=f*.5;E.despues=function(L,E,J){if(f<1||f>10)return;var im=f<8?cancha(v):cancha(.6),t=toma(90,64,{k:1.15,y:9,yw:.0,ca:0,cj:[-.5,-.5,1.5,1.5],mx:sin(v*TAU),par:[.05,.05],di:f%2,ab:.4,au:0});cuadroVAR(L,x,y,W,H,u,f%5<2||f>8?t:im,f,{R:f%5<2?VID.a:VID.c});if(f<4){chispa_(L,pt[0]-4+(f===2?2:0),pt[1]+2,8,CEN)}};return E};
/* ── manos en las rodillas: ya no puede ── */
D1.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9);E=suma(E,dif({ca:[92,164],to:[50+b*3,60],cb:12,yH:.5,yC:.2,br:b*2,cz:{dx:22,dy:-14+b*1.6,a:.34+c*.05,yw:.5,ca:.1,sil:0,ab:.5+b*.3,sm:-.5,par:[.6,.6],pin:[.1,.1],mx:.6,my:.8,cj:[1.6,1.6,-1.6,-1.6],vi:-.3},pI:{p:[70,212],fa:0,l:[42,42]},pD:{p:[142,212],fa:0,su:0,l:[46,44],fk:1.06}},E));E.cw=[-.5,.5];E.pD.r=-1;E.pI.r=-1;var j0=juntas(E);
 E.bI={a:[90,90],l:[36,34],f:[j0.rI[0]-8,j0.rI[1]-15,1],r:1,k:[1,1,1.02],ha:.75,h:"floja",hk:1.12,es:1};E.bD={a:[90,90],l:[36,34],f:[j0.rD[0]-10,j0.rD[1]-15,1],r:-1,k:[1.04,1.06,1.1],ha:.7,h:"floja",hk:1.2,es:1};E.oI=0;E.oD=1;
 E.pc=[6,12+c*2];E.antes=function(L){/* la tarjeta quedó tirada */var y=0;tarjeta(L,[196,206,238,208,250,224,202,224],AMA,{gz:2,ba:0})};
 E.sobre=function(L,E,J){var t=md(f/10,1),x=J.cz.x+16,y=J.cz.y+2;[[0,0],[.5,-30]].forEach(function(q){var u=md(t+q[0],1);if(u<.8)L.tubo([x+q[1],y-6+u*u*40-5,.5,x+q[1],y+u*u*40,2.1],CEN,3,{li:0,v:1})});if(b>.2)onda(L,x+16,y+22,8+b*6,6+b*4,-.6,.7,1.8,BLA,2,4)};return E};
D1.hit=function(f,n,E,w){var H={ca:[118,160],to:[-22,60],cb:-8,yH:.2,yC:.1,cz:{dx:-3,dy:-34,a:-.36,yw:.45,ca:0,sil:0,ab:.9,sm:-.6,par:[1,1],ri:1,cj:[1.6,1.6,-1.6,-1.6],vi:1},bI:{a:[214,244],l:[34,31],ha:-1.9,h:"abierta"},bD:{a:[16,-44],l:[28,26],ha:-.9,hk:1.3},t:{h:60,w:44},pI:{p:[78,212],fa:0},pD:{p:[182,184],fa:-.6,su:.5}};E=anima(E,[[-.6,{}],[0,H,"o"],[1.3,H],[4,{},"io"]],f);E.cz.sil=f>2?1:0;E.cz.ri=1;E.pc=[14-f*4,-26+f*6];E.pa=-1.4+f*.4;E.fa=f<2?[[60,9,7-f*3],[112,7,-8+f*3],[168,6,6]]:null;E.sobre=function(L,E,J){if(f<2)rafaga(L,J.cz.x+18,J.cz.y+4,7,26,40+f*6,5,FUA,3,-1.2,1.6)};return E};
/* ── corre hacia atrás mirándote y dice que no con el dedo ── */
D1.burla=function(f,n,E,w){var u=1-f/n,g=sin(TAU*u*2),e=mn(1,mn((f+1)/2,(n-f)/2)),bo=-ab(sin(TAU*u*2+.5))*7+3,B=mezcla({},E,1),q;E=suma(E,mezcla({},dif({ca:[126,156],to:[-7,63],cb:-3,yH:.3,yC:.0,cz:{dx:6,dy:-37,a:-.08,yw:.32,ca:.1,sm:1,ab:.55,par:[.3,.3],pin:[.45,.45],mx:.5,my:.1,cj:[1.2,-.4,.4,1.2]},bI:{a:[150,300],l:[34,30],ha:-1.5,hk:1.14},bD:{a:[60,-50],l:[30,28],ha:-1.35,hk:1.34,k:[1.06,1.14,1.24]}},E),e));E.ca[1]+=bo*e;E.cz.sil=f===0||f===11?1:0;
 var a=[E.pI.p.slice(),E.pD.p.slice(),E.pI.fa,E.pD.fa];pon1(E,"I",u*2,112,.62);pon1(E,"D",u*2+.5,132,.62);if(f===0||f===11){E.pI.p=[mz(a[0][0],E.pI.p[0],.5),mz(a[0][1],E.pI.p[1],.5)];E.pD.p=[mz(a[1][0],E.pD.p[0],.5),mz(a[1][1],E.pD.p[1],.5)]}E.cw=[-.36,.36];E.pD.fk=1.06;
 var z=[0,-.36,0,.36][f%4];if(f>0&&f<11){E.bI.f=[58,84,1];E.bI.r=1;E.bI.ha=-1.5+z*.7;E.bI.hk=1.24;E.bI.h="apunta";E.oI=0;E.bI.a=[150,290]}E.t.a=.1+sin(w*2)*.16*e;E.w=w;E.cz.a+=sin(w*2)*.04;
 E.sobre=function(L,E,J){if(f%4===1||f%4===3){var s=f%4===1?-1:1,m=J.mI;onda(L,m[0]+s*4,m[1]-26,17,15,s<0?PI*.85:-.5,s<0?PI*1.4:.05,1.6,FUA,3,f)}};E.antes=function(L){if(f%3===1)terron(L,132,222,.5,f,1,.8)};return E};
/* ── entra: una tarjeta gigante se para en la cancha y él sale de atrás ── */
D1.entra=function(f,n,E,w){var S={ca:[134,166],to:[6,58],cz:{dx:8,dy:-34,a:0,yw:.6,ca:0,sil:0,sm:.8,ab:.0,par:[.1,.1],cj:[1.2,1.2,.4,.4]},pI:{p:[96,212],fa:0},pD:{p:[172,212],fa:0,su:0}},A={ca:[126,145],to:[12,62],yH:.7,yC:-.5,cz:{dx:8,dy:-37,a:.06,yw:.62,ca:.2,ab:.8,sm:.4,par:[0,0],cj:[.4,.4,1,1]},pI:{p:[62,184],fa:.9},pD:{p:[198,164],fa:-.4,su:.6}},P={ca:[122,166],to:[22,54],cb:9,cz:{dx:9,dy:-32,a:.14,ca:.2,par:[.6,.6],cj:[0,0,1,1]},pI:{p:[70,211],fa:.1},pD:{p:[186,211],fa:0,su:0}};
 E=anima(E,[[5,S],[6,entre(E,S,A,.5),"i"],[7,A,"o"],[8.6,P,"i"],[10,{cz:{ca:1.3,par:[0,0]}},"io"],[13,{},"io"]],f);E.cz.sil=f>8?1:0;if(f===10||f===11)E.cz.ca=f===10?1.3:.6;E.w=f*.5;E.bD.k=E.bD.k;
 if(f<7){var an=[.06,.34,.78,1,1,.96,.8][f],X=[132,132,132,130,126,124,150][f],W=122*an,Hh=[150,196,192,196,196,186,150][f],yb=[222,223,223,223,223,223,214][f],sk=[0,3,-3,0,2,8,30][f],q=[X-W/2-sk*.3,yb-Hh+ (an<1?4:0),X+W/2+sk,yb-Hh-4+sk*.5,X+W/2,yb,X-W/2,yb-2],gl=[[[.2,.5,.6],[.7,.8,-.8]],[[.1,.26,.2],[.6,.72,-.2]],[[.3,.44,-.12]],[[.62,.72,.08]],null,[[.2,.3,-.08]],[[.4,.56,.12]]][f];
  E.solo=function(L,E,J,H){if(f>3){/* se asoma por el canto */if(f===4||f===5){var c=asi(J.cz,{x:X+W/2+(f===4?8:20),y:78,a:.24,k:1.14,yw:.7,sil:0,mx:1});cabeza(L,c.x,c.y,c);}else cuerpo1(L,E,J,H,E.w)}
   if(f<6)tarjeta(L,q,AMA,{gl:gl,gz:4,asp:W/Hh,r:.06});else tarjeta(L,[178,22,236,30,226,100,176,92],AMA,{gl:gl,gz:3});
   if(f===4||f===5){/* los dedos agarran el canto */var hx=X+W/2-1;[0,1,2,3].forEach(function(i){L.tubo([hx+6,118+i*9,5,hx-9,117+i*9,4.6],PIL,function(x,y,A){return lz(A.nx,A.ny)},{li:0})})}
   if(f<4){var r=[30,60,70,60][f];for(var i=0;i<7;i++){var a=i/7*TAU+f,u=hh(i,f,2);chispa(L,132+cos(a)*(W/2+12+u*14),130+sin(a)*(70+u*16),a,7,1.6,i%2?FUA:CEN)}}
   if(f===3)terron(L,132,222,.5,3,0,1.6)}}
 E.despues=function(L,E,J){if(f>=8&&f<11){[-1,1].forEach(function(s,i){terron(L,s<0?74:190,222,(f-7)*.28,4+i,s,1.5)})}if(f===11||f===12){}};var an0=E.antes;E.antes=function(L){if(an0)an0(L,E);if(f===11||f===12)halo1(L,158,82,f-11)};return E};
/* ── ko: por fin pita el final ── */
var SE1={ca:[98,206],to:[2,56],cb:4,yH:.45,yC:.2,cz:{dx:9,dy:-35,a:.05,yw:.5,ca:.1,sil:0,sm:1,ab:0,par:[1,1],ri:1,cj:[1,1,-.8,-.8]},bI:{a:[118,74],l:[36,32],f:[58,200,1],ha:1.4,h:"apoyo",hk:1.02},bD:{a:[70,36],l:[32,30],f:[134,192,1],ha:.5,hk:1.14,k:[1.04,1.04,1.06]},pI:{p:[176,212],fa:-1.2,l:[44,42],r:-1},pD:{p:[202,209],fa:-1.05,su:0,l:[48,44],r:-1,fk:1.08}};
D1.ko=function(f,n,E,w){var R={ca:[112,184],to:[-4,60],cz:{dx:5,dy:-36,a:-.06,yw:.5,ca:0,sil:0,ab:.3,sm:-.4,par:[.5,.5],cj:[1.6,1.6,-1.6,-1.6],mx:.4,my:.5},bI:{a:[120,60],l:[36,32],ha:1.2,h:"floja"},bD:{a:[60,-40],l:[30,28],ha:-.8,hk:1.24},pI:{p:[62,204],fa:.2,l:[40,40]},pD:{p:[150,212],fa:0,su:0,l:[44,42]}},U={ca:[112,178],to:[-3,62],cb:-4,br:3,cz:{dx:4,dy:-37,a:-.14,yw:.5,ca:1.3,sil:1,ab:0,par:[1,1],ri:0,cj:[1.4,1.4,-1,-1]},bI:{a:[236,262],l:[36,33],f:[46,60,0],ha:-1.7,h:"abierta",hk:1.14},bD:{a:[-54,-82],l:[34,31],ha:-1.45,hk:1.3},pI:{p:[62,204],fa:.2,l:[40,40]},pD:{p:[150,212],fa:0,su:0,l:[44,42]}};
 E=anima(E,[[-.6,{}],[0,{ca:[118,158],to:[-16,60],bI:{l:[30,28],a:[200,230]},t:{h:62},cz:{a:-.3,par:[1,1],ca:0,sil:0,ab:.8,cj:[1.6,1.6,-1.6,-1.6]}},"o"],[2.4,R,"i"],[3.6,R],[4.6,U,"o"],[7,U],[9,SE1,"i"],[11,SE1]],f);E.cz.sil=f>3&&f<8?1:0;E.cz.ri=f>8?1:0;E.w=f*.4;E.oP=f>7?1:0;if(f>1){E.pD.k=[1.04,1.06,1.02]}
 if(f>1){E.bD.h=f<4||f>7?"floja":"abierta";E.bD.es=1;if(f>7)E.oD=2;if(f<9)E.bI.h=f<4?"floja":"abierta"}
 if(f>3&&f<8)E.cz.ca=[1.3,1,.8,.6][f-4];if(f===8){E.cz.ca=.15;E.cz.sm=.6}if(f===8){E.pI.p=[E.pI.p[0],201];E.ca[1]-=2};if(f===9)E.ca=[E.ca[0],E.ca[1]+1.5];if(f>8)E.cz.vi=-.6;
 E.antes=function(L){if(f>1){var u=mn(1,(f-1)/3),x=mz(216,214,u),y=mz(120,214,u*u),a=(1-u)*2.4,q=mv([-24,-9,18,-10,28,9,-18,9],x,y,a,1,1);tarjeta(L,q,AMA,{gz:2,ba:0})}};
 E.despues=function(L,E,J){var r=E.m&&E.m.arg;if(r&&f>3&&f<8){pitido(L,r[0],r[1],-.1,12,64,[.4,.7,.95,1][f-4],4,f%2?FUA:NEO,.75)}if(f>8){/* tres puntitos de papel picado: se acabó */for(var i=0;i<12;i++){var t=(f-8)/3,X=40+hh(i,2,1)*190,Y=20+hh(i,2,2)*120+t*50;L.poly(mv([-2.4,-1.4,2.4,-1.4,2.4,1.4,-2.4,1.4],X,Y,i+t*3,1,1),[AMA,ROJ,CEN,NEO][i%4],3,{fx:1,li:-1,sb:1})}}if(f===0)rafaga(L,J.cz.x+18,J.cz.y+4,7,26,44,5,FUA,3,-1.2,1.6)};return E};
/* ═════════ 10 · FIERRO DEL VAR: pantallas, cámaras, grúas, banderines ═════════ */
var VID={c:["#04121c","#0b2f42","#12606e","#23a9a4","#74eacb","#eafff2"],a:["#160814","#43201c","#8a4a16","#d98a1e","#ffcf52","#fff6cc"],r:["#16051a","#45102e","#8e1c42","#df3f54","#ff8d7c","#ffe4d2"],v:["#04140f","#0c3a2c","#17704a","#3cb45a","#a2ea7a","#f0ffd8"],m:["#0e0620","#2e1450","#5e2a90","#a04fd0","#e08cf0","#ffe6ff"]},
 NAR=["#1e0a1c","#55201f","#9a4320","#cf7422","#f3ab3a","#ffe08a"];
var LUM_={};function lumi(c){var v=LUM_[c];if(v==null){var n=parseInt(c.slice(1),16);v=LUM_[c]=(.3*(n>>16&255)+.55*(n>>8&255)+.15*(n&255))/255}return v}
/* su cara (o un acercamiento) pintada en luz de pantalla: se dibuja la cabeza de verdad y se traduce a cinco luces */
function toma(w,h,o){var T=new Lz(rd(w),rd(h)),c=asi({yw:.0,k:.62,a:0,par:[.1,.1],pin:[.1,.1],mx:0,my:0,cj:[0,0,1,1],au:1},o);cabeza(T,w/2+(c.x||0),h/2+(c.y||0),c);return function(u,v){var x=fl(u*T.w),y=fl(v*T.h);if(x<0||y<0||x>=T.w||y>=T.h)return 1;var i=y*T.w+x;if(!T.r[i])return 1;var l=lumi(T.r[i][T.t[i]]);return l<.07?0:l<.2?1:l<.38?2:l<.58?3:l<.8?4:5}}
/* cancha vista desde arriba con la línea del fuera de lugar y puntos por jugadores */
function cancha(t){return function(u,v){var x=u*2-1,y=v*2-1;var L_=ab(x)<.03||ab(sq(x*x*1.7+y*y)-.42)<.05||ab(x)>.9&&ab(x)<.95&&ab(y)<.9||ab(y)>.84&&ab(y)<.92||ab(x)>.68&&ab(x)<.72&&ab(y)<.42||ab(x)>.68&&ab(ab(y)-.42)<.05;var li=.18+sin(t*TAU)*.34;if(ab(x-li)<.035)return 5;
 for(var i=0;i<6;i++){var a=(hh(i,3,1)*2-1)*.8+sin(t*TAU+i)*.05,b=(hh(i,3,2)*2-1)*.65+cos(t*TAU+i*2)*.06;if(ab(x-a)<.065&&ab(y-b)<.1)return i%2?5:4}return L_?3:md(fl((x+1)*4),2)?2:1}}
/* barras de color de prueba y nieve */
function carta(t){return function(u,v){return v<.7?[5,4,3,2,1,3][mn(5,fl(u*6))]:hh(fl(u*16),fl(v*20)+fl(t*12),3)>.5?3:1}}
function nieve(f){return function(u,v){return hh(fl(u*22),fl(v*18),f+5)>.55?3:hh(fl(u*22),fl(v*18),f+9)>.6?2:1}}
/* MONITOR plano. o={x,y,w,h,d,yaw,pit,rol,k, RP rampa, im(u,v)→tono, on 0..1, b, RC} */
function monitor(L,o){var V=camara({x:o.x,y:o.y,yaw:o.yaw||0,pit:o.pit||0,rol:o.rol||0,k:o.k||1,D:260}),W=o.w/2,H=o.h/2,D=(o.d||9)/2,R=o.RC||PLA,b=o.b||0,g=++L.n,ch=2.6;
 function pr(p){var r=[];for(var i=0;i<p.length;i+=3){var q=V(p[i],p[i+1],p[i+2]);r.push(q[0],q[1])}return r}
 function vis(p){var q=pr(p),a=0,n=q.length;for(var i=0;i<n;i+=2){var j=(i+2)%n;a+=q[i]*q[j+1]-q[j]*q[i+1]}return a<0}
 [[[-W,H,-D,-W,-H,-D,-W,-H,D,-W,H,D],3],[[W,H,D,W,-H,D,W,-H,-D,W,H,-D],1],[[-W,H,-D,-W,H,D,W,H,D,W,H,-D],4],[[-W,-H,D,-W,-H,-D,W,-H,-D,W,-H,D],1]].forEach(function(q){if(vis(q[0]))L.poly(pr(q[0]),R,cl(q[1]+b,0,5),{g:g,li:0,so:o.so})});
 var F=[-W+ch,H,D,-W,H-ch,D,-W,-H+ch,D,-W+ch,-H,D,W-ch,-H,D,W,-H+ch,D,W,H-ch,D,W-ch,H,D];L.poly(pr(F),R,cl(3+b,0,5),{g:g,li:-1,so:o.so});
 L.ln(pr([-W+.7,-H+ch,D,-W+.7,H-ch,D,-W+ch,H-.7,D,W-ch,H-.7,D]),R,cl(5+b,0,5),{en:g});L.ln(pr([-W+ch,-H+.8,D,W-ch,-H+.8,D,W-.8,-H+ch,D,W-.8,H-ch,D]),R,cl(1+b,0,5),{en:g});
 var m=3.4,sc=pr([-W+m,H-m,D,W-m,H-m,D,W-m,-H+m+1.4,D,-W+m,-H+m+1.4,D]),hq=homo(sc),RP=o.RP||VID.c,on=o.on==null?1:o.on,im=o.im,s=L.poly(sc,RP,function(x,y){var p=hq(x,y),u=p[0],v=p[1];if(on<=0)return 0;if(on<1&&(ab(v-.5)>on*.5))return 0;var t=im?im(u,v):1;if(o.ba!=null){var z=md(v-o.ba,1);if(z<.07)t=mn(5,t+1)}if(t>0&&md(fl(v*(o.h-7)),4)===3)t=mx(t>3?t-1:t,0);if(u-v*.6>-.12&&u-v*.6<-.02&&t<2)t++;return cl(t+(b<-1?-1:0),0,5)},{li:0});
 var l=pr([W-6,-H+2,D]);L.rec(rd(l[0]),rd(l[1])-1,2,2,on>0?CEN:ROJ,3,{on:1,mg:1,li:-1});o.V=V;o.sc=s;o.pr=pr;return o}
/* CÁMARA de televisión: caja, parasol y un lente que mira como ojo. a rumbo, fr 0..1 qué tan de frente está el lente */
function camTV(L,x,y,a,k,o){o=o||{};var M=marcoP(x,y,a,k,o.es||1),R=o.R||PLA,g,c,fr=o.fr==null?.6:o.fr,pa=o.pa||0,b=o.b||0;
 L.poly(M([-15,-13,-6,-16,2,-14,1,-9,-14,-8]),R,2+b,{li:0});
 g=L.poly(M([-20,-8,-17,-10,8,-10,10,-7,10,8,8,10,-17,10,-20,7]),R,3+b,{li:0,so:o.so});L.poly(M([-19,-8,8,-9.4,9,-6,-19,-5]),R,5+b,{en:g});L.poly(M([-20,5,10,4,10,10,-20,10]),R,2+b,{en:g});L.poly(M([-16,-3,-4,-3,-4,3,-16,3]),NAR,3+b,{en:g});L.ln(M([-13,-3,-16,1]),NAR,1,{en:g});L.ln(M([-8,-3,-12,3]),NAR,1,{en:g});
 c=M([12,0]);var rx=(5+fr*7.4),e=M([12+rx*.3,0]);L.poly(M([8,-6.6,15,-10.6,17,-10,17,10,15,10.6,8,6.6]),R,2+b,{li:0,so:o.so});c=M([16,0]);
 function el(r,q,t,op){var ca=cos(a),sa=sin(a);return L.f(function(X,Y){var u=((X-c[0])*ca+(Y-c[1])*sa)/(r*k*mx(.35,fr)),v=(-(X-c[0])*sa+(Y-c[1])*ca)/(r*k);A.nx=(X-c[0])/r/k;A.ny=(Y-c[1])/r/k;return u*u+v*v<=1},[c[0]-r*k-1,c[1]-r*k-1,c[0]+r*k+1,c[1]+r*k+1],q,t,op)}
 el(11,R,function(X,Y,A){return A.nx+A.ny<-.4?5:3},{li:0});var v=el(8.8,PLA,0,{li:-1});el(7,o.RL||VID.a,function(X,Y,A){return A.nx+A.ny>.2?3:2},{en:v});el(4.6,o.RL||VID.a,function(X,Y,A){return A.nx+A.ny>.0?4:3},{en:v});el(2.6*(o.pu||1),PLA,0,{en:v});L.rec(rd(c[0]-4*k),rd(c[1]-5*k),3,2,BLA,4,{en:v});
 if(pa>0){var q=c[1]-11*k+pa*22*k;L.f(function(X,Y){return Y<q},[c[0]-14*k,c[1]-14*k,c[0]+14*k,c[1]+14*k],R,2,{en:v})}
 var t=M([-2,-13]);L.ell(t[0],t[1],2.6*k,2.4*k,ROJ,o.rec===0?1:4,{li:0});if(o.rec!==0)L.rec(rd(t[0]-1),rd(t[1]-1),1,1,ROJ,5,{on:1,mg:1,li:-1})}
/* GRÚA: brazo de sección cuadrada, telescópico, con pesas en el codo y pata de hule. o.b sombra */
function viga(L,a,b,r0,r1,o){o=o||{};var d=N2(b[0]-a[0],b[1]-a[1]),l=dist(a,b),B=o.b||0,R=o.R||PLA,n=[-d[1],d[0]],lz_=-n[0]*.55-n[1]*.75;function te(x,y){var X=x-a[0],Y=y-a[1],s=X*d[0]+Y*d[1],w=-X*d[1]+Y*d[0],r=mz(r0,r1,s/l);if(s<-1||s>l+1||ab(w)>r)return false;A.s=s;A.w=w/r;A.U=s/l;return true}
 return pinx(L,te,[mn(a[0],b[0])-r0-2,mn(a[1],b[1])-r0-2,mx(a[0],b[0])+r0+2,mx(a[1],b[1])+r0+2],function(x,y,A){var v=A.w*(lz_>0?1:-1),t=v>.5?4:v>-.35?3:v>-.6?1:2;t+=B;if(o.fr&&A.U>o.fr[0]&&A.U<o.fr[1]){return md(A.s+A.w*r0*.9,9)<4.5?[NAR,cl(t,0,5)]:[PLA,cl(t-2,0,5)]}return[R,cl(t,0,5)]},{li:0,so:o.so})}
function grua(L,H,K,T,o){o=o||{};var k=o.k||1,b=o.b||0,d=N2(K[0]-H[0],K[1]-H[1]),e=N2(T[0]-K[0],T[1]-K[1]),l=dist(K,T);
 var z=[K[0]+d[0]*15*k,K[1]+d[1]*15*k];if(o.pe!==0){viga(L,K,z,3.4*k,3.4*k,{b:b});[5,10].forEach(function(s){viga(L,[K[0]+d[0]*s*k,K[1]+d[1]*s*k],[K[0]+d[0]*(s+4)*k,K[1]+d[1]*(s+4)*k],(9-s*.2)*k,(9-s*.2)*k,{R:NAR,b:b-1})})}
 viga(L,H,K,7*k,5.6*k,{b:b,fr:[.5,.86],so:o.so});
 var m=[K[0]+e[0]*l*.55,K[1]+e[1]*l*.55];viga(L,m,T,2.8*k,2.6*k,{b:b,R:MET});viga(L,K,[K[0]+e[0]*l*.62,K[1]+e[1]*l*.62],5.2*k,4*k,{b:b,so:o.so});
 /* manguera que acompaña */
 L.tubo([H[0]+d[1]*5*k,H[1]-d[0]*5*k,1.5,mz(H[0],K[0],.6)+d[1]*14*k,mz(H[1],K[1],.6)-ab(d[0])*12*k,1.5,K[0]+e[0]*9*k,K[1]+e[1]*9*k,1.5],o.RM||ROJ,function(x,y,A){return A.ny<0?mx(1,3+b):mx(1,2+b)},{li:0});
 gozne(L,K[0],K[1],6.6*k,b<0?PLA:MET,{li:0,so:o.so});
 if(o.pie!==0){var f=o.fl||0;L.cur([T[0]-9*k,T[1]+4.6,T[0]-7.6*k,T[1]-1,T[0]-3*k,T[1]-5,T[0]+3*k,T[1]-5,T[0]+7.6*k,T[1]-1,T[0]+9*k,T[1]+4.6],PLA,function(x,y){return cl((y<T[1]-2?4:x<T[0]?3:2)+b,0,5)},{li:0,D:3});L.rec(T[0]-8.4*k,T[1]+1.6,16.8*k,1.4,NAR,cl(3+b,1,4),{on:1,mg:1,li:-1})}}
/* BANDERÍN de abanderado a cuadros: asta y paño que ondea. a rumbo del asta, l largo, on fuerza, ph fase */
var CUA=[["#2a0a1e","#6a1a2c","#a52c3a","#d8493f","#ff8a5a","#ffc890"],["#2b1424","#7a4020","#b8761f","#e2a531","#ffd868","#fff2ae"]];
function banderin(L,x,y,a,l,w,h,ph,o){o=o||{};var c=cos(a),s=sin(a),X=x+c*l,Y=y+s*l,es=o.es||1,ca=o.ca||0,b=o.b||0;L.tubo([x,y,1.8,X,Y,1.7],MET,function(x,y,A){return A.nx+A.ny<0?3:2},{li:0});L.ell(X,Y,2.6,2.6,AMA,3,{li:0});
 telaZ(L,18,10,function(u,v){var bx=x+c*(l-2-v*h),by=y+s*(l-2-v*h),z=sin(u*5.4-ph+v*.7)*(2+u*5)*(o.am||1),dx=es*u*w*(.92+.05*cos(u*5-ph)),dy=ca*u*u*w+z*.62-u*2;return[bx+dx*(1)+z*.12,by+dy,z*1.6]},function(u,v,de,li){var t=li>.7?4:li>.42?3:li>.12?2:1;return[CUA[md(fl(u*3)+fl(v*2),2)],cl(t+b,0,5)]},{li:0,lr:CUA[0]})}
/* ═════════ 11 · FASE 2 · LA CABINA DEL VAR ═════════ */
var RA2=[NAR,RAO];
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w-2.3);return{w:w,ca:[122,146+b*2.2],to:[13+c*1.4,54+b*.8],cb:5,br:b*.7,yH:.5,yC:.0,hw:[-.98,.96],RA:RA2,
  cz:{dx:5+c*1,dy:-35-b*.5,a:.07+c*.04,yw:.5,k:1.04,ca:.1,sil:0,ab:.7,sm:-.2,di:0,par:[0,0],pin:[.2,.2],mx:.8,my:.3,cj:[-.6,-.6,1.4,1.4],au:2,RL:VID.r,RG:GOR,vi:.25},
  bI:{a:[158,-72],l:[34,32],f:[96,92,0],r:1,k:[1,1,1],ha:-1.1+c*.03,h:"oreja",hk:1.06,es:1},bD:{a:[30+c*2,-8+d*4],l:[30,27],f:[210,100,0],r:1,k:[1.04,1.12,1.24],ha:-.12+d*.05,h:"apunta",hk:1.28,es:1},t:{w:44,h:68,a:.1,pe:.12,sh:.04},
  nido:[126,155+b*1.7,-.05+c*.014],
  pa:[{K:[31,108+b*1.4],T:[15,213]},{K:[43,146+b*1.2],T:[50,221]},{K:[215,150+b*1.2],T:[202,221]},{K:[232,112+b*1.4],T:[249,213]}],
  cm:[{K:[56,90+b*2],C:[30+c*3,56+d*4],a:.5+c*.16,fr:.8,pa:0,pu:1},{K:[216,90+b*2],C:[230+d*2,51+c*4],a:2.45+d*.16,fr:.8,pa:0,pu:1}],
  pm:[0,1,2,3,4,5,6].map(function(i){var q=sin(w-.5-i*.8);return[sin(w-1-i)*.6,q*1.3,q*.018,sin(w-i*1.1)*.05,1,1]}),
  ban:[[-2.66+e*.03,70],[-2.1+d*.03,84],[-1.02+c*.03,82]],bw:1,bam:1}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return K?K(f,n,E,w):E}
/* qué sale en cada pantalla: siempre él */
function programa(E,i,t){var c=J_c(E);return[function(){return toma(52,32,{k:.86,y:7,cj:[-1,-1,1.6,1.6],di:1,sm:-.4,mx:c.mx,my:c.my,par:c.par,au:0,vi:.6})},function(){return toma(58,38,{k:.98,y:6,x:-3,ca:.7+.3*ab(sin(t*TAU)),sil:1,yw:.35,par:[.2,.2],mx:.6,au:1})},function(){return cancha(t)},
  function(){return toma(32,22,{k:1.5,x:15,y:2,mx:c.mx,my:c.my,par:c.par,cj:[-1,-1,1.6,1.6],vi:1.2,au:0})},function(){return toma(32,24,{k:.6,y:5,ab:.8,sm:1,par:[1,1],ri:1,cj:[.8,.8,-.5,-.5],au:0})},function(){return carta(t)},function(){return toma(34,24,{k:.62,y:5,yw:-.6,ab:.5,cj:[-1,-1,1.4,1.4],mx:-.8,au:1})}][i]()}
function J_c(E){return E.cz}
var PAN2=[/* dx,dy,w,h,yaw,pit,rol,color */[-46,-2,60,40,-.42,.06,-.13,"r"],[3,13,66,46,.08,-.1,.04,"a"],[50,-6,56,40,.5,.05,.16,"v"],[-74,-34,40,30,-.5,.1,-.3,"c"],[76,-38,40,32,.55,.1,.3,"c"],[-34,-34,44,32,-.2,.15,.12,"m"],[42,-36,42,32,.25,.12,-.1,"r"]];
function pantalla2(L,E,i,b){var q=PAN2[i],n=E.nido,e=(E.pm||[])[i]||[0,0,0,0],c=cos(n[2]),s=sin(n[2]),X=q[0]+e[0],Y=q[1]+e[1],t=md(E.w/TAU,1);if(e[4]===0)return;monitor(L,{x:n[0]+X*c-Y*s,y:n[1]+X*s+Y*c,w:q[2],h:q[3],yaw:q[4]+(e[3]||0),pit:q[5],rol:-q[6]-n[2]-(e[2]||0),RP:VID[(E.vc||[])[i]||q[7]],im:E.im&&E.im[i]?E.im[i]:programa(E,i,t),on:e[5]==null?1:e[5],b:b||0,ba:md(t+i*.37,1),so:[1,3,1]})}
function cables2(L,E,b){var n=E.nido,w=E.w;[[-60,10,-40,34,-18,20],[-14,34,8,44,30,30],[34,18,52,36,70,8]].forEach(function(p,i){var z=sin(w-1.2-i)*1.6;L.tubo([n[0]+p[0],n[1]+p[1],2,n[0]+p[2]+z,mn(221,n[1]+p[3]),2,n[0]+p[4],mn(221,n[1]+p[5]),2],[ROJ,NEG,AMA][i],function(x,y,A){return A.ny<-.2?3:1},{li:0})})}
function cuerpo2(L,E,J,H,w){var n=E.nido,i,B=J.B,at_=B.F(.2,0);
 E.ban.forEach(function(q,i){var s=cos(q[0])<0?-1:1;if(E.bw>.1)banderin(L,at_[0]+s*8,at_[1]+6,q[0],q[1]*E.bw,36*mn(1,E.bw),32*mn(1,E.bw),w+i*1.3,{es:s,ca:.05,b:i===0?-1:0,am:E.bam})});
 function pata(i,b){var q=E.pa[i],s=i<2?-1:1;if(q.no)return;grua(L,[n[0]+s*(i%3?36:34),n[1]+(i%3?24:12)],q.K,q.T,{b:b,k:i%3?1.06:1,so:[1,3,1]})}
 pata(0,-1);pata(3,-1);
 E.cm.forEach(function(q,i){var s=i?1:-1;if(q.no)return;grua(L,[n[0]+s*30,n[1]-14],q.K,q.C,{pie:0,k:.82,b:0,pe:1});camTV(L,q.C[0],q.C[1],q.a,q.k||1,{fr:q.fr,es:i?-1:1,pa:q.pa,rec:E.rec,RL:VID.a,pu:q.pu})});
 pantalla2(L,E,3,-1);pantalla2(L,E,4,-1);pantalla2(L,E,5,-1);pantalla2(L,E,6,-1);
 L.ell(n[0],n[1]+22,38,mx(4,mn(20,226-n[1]-22)),PLA,function(x,y,A){return A.ny<-.1?2:1},{li:0});
 if(E.oD===0){brazo1(L,E,J,"D",{});mano1(L,E,J,"D")}cuelloF(L,B,J.cz);playera(L,B,{yH:E.yH,yC:E.yC,on:0,ph:w,RA:E.RA});solapa(L,B,E);if(!J.cz.sil)cordon1(L,E,J,H,{});
 if(E.oD===2){brazo1(L,E,J,"D",{so:[2,3,1]});mano1(L,E,J,"D",{so:[1,2,1]})}
 E.m=cabeza(L,J.cz.x,J.cz.y,J.cz);if(E.m.arg)cordon1(L,E,J,H,E.m);
 brazo1(L,E,J,"I",{so:[2,3,1]});mano1(L,E,J,"I",{so:[1,2,1]});if(E.oD!==2&&E.oD!==0){brazo1(L,E,J,"D",{so:[2,4,1]});mano1(L,E,J,"D",{so:[2,3,1]})}
 cables2(L,E);pata(1,0);pata(2,0);pantalla2(L,E,0);pantalla2(L,E,2);pantalla2(L,E,1);if(E.sobre)E.sobre(L,E,J,H)}
function juntas2(E){E.pI=E.pD={p:[0,0],l:[40,40],r:1};return E}
function fase2(st,f,n){var L=lienzoM(),P=function(s,f,n){return juntas2(pose2(s,f,n))},E=P(st,f,n),w=E.w,H=historia(P,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo2);borde(L,[VID.c,VID.a,VID.r,VID.v,VID.m,CUA[0],CUA[1]],CEN,NEO,5);falla(L,E.fa);return L}
/* ═════════ 11b · FASE 2 EN MOVIMIENTO ═════════ */
/* mueve la cabina entera; las patas se quedan plantadas y los codos ceden */
function cabina(E,dx,dy,r){r=r||0;E.ca=[E.ca[0]+dx,E.ca[1]+dy];E.nido=[E.nido[0]+dx,E.nido[1]+dy,E.nido[2]+r];E.to=[E.to[0]+r*60,E.to[1]];E.pa=E.pa.map(function(q){return{K:[q.K[0]+dx*.6,q.K[1]+dy*.8],T:q.T,no:q.no}});E.cm=E.cm.map(function(q){return asi(q,{K:[q.K[0]+dx,q.K[1]+dy],C:[q.C[0]+dx,q.C[1]+dy]})});return E}
function todas(v){return[v,v,v,v,v,v,v]}
/* la misma cara repartida en todas las pantallas: un solo rostro enorme en pedazos */
function mosaico(E,o){function T(i,k,x,y,q){var p=PAN2[i];return toma(p[2]-7,p[3]-8,asi(asi({k:k,x:x,y:y,yw:0,au:0,ca:.1},o),q||{}))}return[T(0,2.5,24,3),T(1,2.1,0,-41,{di:0}),T(2,2.5,-24,3),T(3,1.9,44,0),T(4,1.9,-44,0),T(5,1.7,18,44),T(6,1.7,-18,44)]}
D2.idle=function(f,n,E,w){var q=[0,0,0,0,.1,1,.4,0,0,0,0,0][f];E.cz.par=[q,q];E.cz.mx=[.8,.8,.7,.2,-.4,-.7,-.7,-.4,.3,.8,.9,.9][f];E.cz.ab=.55+.3*mx(0,sin(w*2));E.cm[0].pa=[0,0,0,.4,1,.5,0,0,0,0,0,0][f];E.cm[1].pa=[0,0,0,0,0,0,0,0,.4,1,.5,0][f];E.cm[0].pu=1+.35*sin(w+1);E.bD.ha+=[0,-.05,-.1,-.05,.05,.1,.04,0,0,0,0,0][f];
 E.vc=["r","a","v","c",f<6?"c":"a","m","r"];E.im=[];if(f===4||f===9)E.im[f===4?5:6]=nieve(f);if(f>6)E.im[4]=nieve(f);return E};
/* pata de araña: u 0..1, recorre sr y levanta alt */
function andar(E,i,u,sr,alt){var q=E.pa[i],x,y;u=md(u,1);if(u<.6){x=mz(sr,-sr,u/.6);y=0}else{var t=(u-.6)/.4;t=t*t*(3-2*t);x=mz(-sr,sr,t);y=-sin(t*PI)*alt}E.pa[i]={T:[cl(q.T[0]+x,14,250),q.T[1]+y],K:[cl(q.K[0]+x*.55,14,250),q.K[1]+y*.62]}}
D2.run=function(f,n,E,w){var u=f/n;[0,.5,.0,.5].forEach(function(p,i){andar(E,i,u+p+(i%2?.06:0),i%3?18:12,i%3?32:24)});E=cabina(E,sin(w+.6)*3,-ab(sin(w+.3))*9+5,.05+sin(w)*.055);E.to[0]+=5;E.cz.ab=.4;E.cz.di=1;E.cz.mx=1;E.bam=1.5;E.bD.l=[27,21];E.bD.a=[E.bD.a[0]-4,-14+sin(w*2)*8];E.pm=E.pm.map(function(p,i){return[p[0],p[1]+sin(w*2-i*.9)*1.6,p[2]*2,p[3],1,1]});
 E.antes=function(L){[[1,.62],[2,.12]].forEach(function(q){var t=md(u+[0,.5,0,.5][q[0]]+(q[0]%2?.06:0),1);if(t<.2)terron(L,E.pa[q[0]].T[0],223,.2+t*3,q[0]+3,q[0]===1?1:-1,.8)})};return E};
var CA2={ca:[116,154],to:[-7,56],cb:-3,yH:.15,cz:{dx:9,dy:-36,a:-.05,yw:.6,ca:1.1,sil:0,ab:0,di:1,par:[.1,.1],pin:[.4,.4],mx:1,my:.3,cj:[-1,-1,1.9,1.9]},nido:[120,162,-.13],bI:{a:[168,-66]},bD:{a:[238,186],l:[33,29],ha:3.9,h:"tarjeta",hk:1.2,k:[1.04,1.04,1.08]},t:{w:42,h:54,a:-.05,pe:.05,sh:0},pa:[{K:[26,118]},{K:[46,152]},{K:[206,154]},{K:[228,118]}],cm:[{K:[50,96],C:[34,70],a:.36,fr:.95},{K:[212,98],C:[226,74],a:2.7,fr:.95}]},
 ME2={ca:[122,150],to:[12,58],yH:.6,cz:{dx:8,dy:-36,a:.08,yw:.66,ca:.4,ab:.6,di:0,par:[0,0],mx:1,my:.3,cj:[-1,-1,1.9,1.9]},nido:[126,158,.0],bD:{a:[318,328],l:[27,22],ha:5.4,h:"tarjeta",hk:1.44,k:[1.1,1.22,1.36]},t:{w:54,h:44,a:.05,pe:.24,sh:0}},
 GO2={ca:[126,158],to:[30,58],cb:7,yH:1.0,yC:.2,cz:{dx:7,dy:-34,a:.17,yw:.8,ca:.1,ab:1,di:0,par:[0,0],pin:[.3,.3],mx:1,my:.5,cj:[-1,-1,2,2]},nido:[134,163,.12],bI:{a:[176,-60]},bD:{a:[388,340],l:[24,20],f:[196,124,1],ha:6.06,h:"tarjeta",hk:1.62,k:[1.12,1.36,1.6]},t:{w:72,h:42,a:.1,pe:.22,sh:0},pa:[{K:[36,112]},{K:[60,148]},{K:[218,150]},{K:[236,116]}],cm:[{K:[64,98],C:[42,66],a:.36},{K:[222,98],C:[236,62],a:2.7}]};
function ojos2(E,c,k){E.vc=todas(c);E.im=PAN2.map(function(q,i){return toma(q[2]-7,q[3]-8,{k:k||1.3,x:i%2?13:-13,y:3,mx:E.cz.mx,my:E.cz.my,cj:[-1,-1,1.9,1.9],vi:1.4,au:0})});return E}
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,CA2,"o"],[7,CA2]],f);var t=f>=3?tiembla(f,1.3):[0,0];cabina(E,t[0],f>3?1:0);E.oD=f>0?0:1;E.bD.h=f>0?"tarjeta":"apunta";E.t.R=ROJ;E.t.a+=t[1]*.03;if(f>2)ojos2(E,f%2?"r":"a",1.3);E.w=f*.5;E.cm.forEach(function(q){q.pu=f>2?.6+.3*(f%2):1});if(f<2){E.t.h*=[.7,.86][f];E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.84]}
 E.gl=f<3?null:[[[.2,.34,.12]],[[.5,.62,-.14]],[[.3,.42,.1],[.7,.8,-.1]],[[.6,.74,.14]],[[.16,.3,-.12]]][f-3];E.fa=f>4&&f%2?[[150,6,4],[172,5,-4]]:null;
 E.sobre=function(L,E,J){if(f<3)return;E.cm.forEach(function(q,i){var c=cos(q.a),s=sin(q.a);chispa(L,q.C[0]+c*24,q.C[1]+s*24,q.a,f%2?22:14,2,VID.r)})};return E};
D2.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,CA2,"o"],[2,CA2],[3,entre(E,CA2,ME2,.85),"i"],[4,entre(E,ME2,GO2,.6),"l"],[5,GO2,"o"],[6.8,GO2],[8.6,{bD:{a:[414,318],ha:5.3,hk:1.36,l:[25,22]},t:{w:46,h:52}},"io"],[11.7,{bD:{a:[386,354],ha:-.12+TAU}},"io"]],f);E.oD=f>0&&f<3?0:1;E.bD.h=f>0&&f<9?"tarjeta":"apunta";E.t.R=ROJ;E.w=f*.5;E.bam=[1,1,1.4,2,2.2,2,1.6,1.3,1,1,1,1][f];if(f<8)ojos2(E,f<3?"a":"r",f<5?1.3:1.0);if(f<2){E.t.h*=[.8,.86][f];E.bD.l=[E.bD.l[0]*.9,E.bD.l[1]*.84]}
 if(f===4){E.bD.l=[20,14];E.t.h*=.72;E.t.w*=.8}if(f===3){E.ca[1]+=3;E.t.h*=.76;E.t.w*=.86;E.bD.l=[22,16]}if(f===8)E.bD.l=[22,18];if(f===5){cabina(E,3,3,.02);E.gl=[[.3,.46,.12]];E.fa=[[140,6,5],[180,5,-6]]}
 E.despues=function(L,E,J){if(f===3)media(L,132,116,92,86,-2.7,-1.0,20,FUR);if(f===4)media(L,134,122,112,98,-2.2,-.05,27,FUR);if(f===5){media(L,134,126,116,100,-1.4,.6,17,FUR);destello(L,240,102,16,34,9,3,FUR);rafaga(L,214,112,8,40,54,4,FUR,3,-1.6,1.3)}if(f===6){media(L,134,126,117,101,-.4,.68,7,FUR)}};return E};
var FUR=["#4a0a30","#a01c40","#f0484c","#ff9a7a","#fff0dc"];
/* ── silbatazo por todas las bocinas ── */
var IN2={ca:[122,148],to:[-9,60],cb:-8,br:4,yH:.3,cz:{dx:3,dy:-36,a:-.24,yw:.45,ca:1.45,sil:1,ab:0,par:[.7,.7],mx:.5,my:-.3,cj:[1.6,1.6,-.4,-.4]},nido:[126,154,-.12],bI:{a:[170,-90],ha:-1.4},bD:{a:[10,-60],l:[30,28],ha:-1.2,h:"abierta",hk:1.2}},
 PI2={ca:[122,158],to:[30,54],cb:9,br:-2,yH:.6,cz:{dx:11,dy:-31,a:.2,yw:.6,ca:.9,sil:1,ab:0,par:[.6,.6],pin:[.5,.5],mx:1,my:.3,cj:[-.6,-.6,1.9,1.9]},nido:[126,164,.07],bI:{a:[166,-60]},bD:{a:[96,150],l:[30,28],ha:2.6,h:"puno",hk:1.14}};
D2.atb=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,IN2,"o"],[3,entre(E,IN2,PI2,.55),"i"],[4,PI2,"o"],[7.4,PI2],[9.4,{cz:{ca:.2,ab:.5,par:[.4,.4]}},"io"],[11.7,{},"io"]],f);E.cz.sil=f<10?1:0;E.cz.ca=[1,1.4,1.55,1.4,1.1,.95,.8,.6,.4,.2,.1,.1][f];E.w=f*.5;E.cm.forEach(function(q,i){if(f>3&&f<9){q.pa=1;q.a+=(i?1:-1)*.2}});
 if(f<10){E.vc=f<4?["a","a","a","c","c","m","m"]:todas(f%2?"a":"r");E.im=PAN2.map(function(q,i){return toma(q[2]-7,q[3]-8,{k:i<3?.95:.66,y:4,ca:E.cz.ca,sil:1,par:f<4?[.6,.6]:[1,1],yw:.2,cj:[0,0,1,1],au:0})})}
 if(f>3&&f<8){var t=tiembla(f,1.6);cabina(E,t[0],t[1]);E.pm=E.pm.map(function(p,i){var z=tiembla(f+i*5,2);return[z[0],z[1],p[2],p[3],1,1]})}
 E.antes=function(L){if(f>=4&&f<10)[0,1,2].forEach(function(i){var r=[44,68,92][i]+(f-4)*8;if(r>117)return;[[-1.1,-.15],[.1,.95],[1.35,1.9],[2.2,3.05],[-3.0,-2.05],[-1.9,-1.3]].forEach(function(a,j){onda(L,132,113,r,r*.92,a[0],a[1],(f>7?2.6:4.4),i%2?NEO:FUA,3,f+j+i*3)})})};
 E.despues=function(L,E,J){var r=E.m.arg;if(!r)return;if(f===1||f===2)for(var i=0;i<6;i++){var a=-.9+i*.36,d=(f===1?40:24)+hh(i,2,1)*8;L.tubo([r[0]+cos(a)*d,r[1]+sin(a)*d,1.6,r[0]+cos(a)*(d-11),r[1]+sin(a)*(d-11),.5],CEN,3,{fx:1,li:-1})}if(f>=4&&f<6)destello(L,r[0]+6,r[1],15,15,8,f,FUA);if(f>3&&f<8){var R=20+(f-4)*14;onda(L,r[0]-8,r[1],R,R*1.1,-.9,.95,5,FUA,3,f);onda(L,r[0]-8,r[1],R-5,(R-5)*1.1,-.7,.7,1.5,FUA,4,f+3)}};return E};
/* ── revisión total: todas las pantallas arman una sola cara gigante ── */
var EV2={ca:[126,149],to:[4,58],cb:0,yH:.3,cz:{dx:4,dy:-37,a:-.06,yw:.3,ab:.5,sm:.8,par:[.1,.1],mx:0,my:.4,cj:[.6,.6,1,1]},nido:[128,154,0],bI:{a:[192,-78],l:[34,32],ha:-1.5,h:"abierta",hk:1.2,es:-1},bD:{a:[-10,-98],l:[34,32],ha:-1.6,h:"abierta",hk:1.24,k:[1.04,1.06,1.1]}};
D2.esp=function(f,n,E,w){E=anima(E,[[-1,{}],[2,EV2,"o"],[9,EV2],[11.7,{},"io"]],f);var v=(f-4)/5,on=f>1&&f<10;if(f>0&&f<11){E.bD.es=-1;E.bI.es=1}E.w=f*.5;cabina(E,0,sin(v*TAU)*1.6,0);
 E.pm=PAN2.map(function(q,i){var k=[0,.3,.8,1,1,1,1,1,1,.9,.4,0][f];return[q[0]*.1*k,(q[1]<0?-5:2)*k+sin(v*TAU+i)*1.2*k,q[6]*k*1.0,-q[4]*k*.75,1,f===1||f===10?.12:1]});
 if(on){E.vc=todas(f===4||f===7?"r":"a");E.im=mosaico(E,{mx:sin(v*TAU)*.9,my:.2,par:f===6?[1,1]:[.05,.05],pin:[.2,.2],cj:[-1,-1,1.8,1.8],ab:.7,di:f%2?1:0,sm:-.2})}
 E.despues=function(L,E,J){if(!on)return;var g=f<4?(f-1)/3:1,a=44*g,b_=34*g,X=128,Y=152;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(c,i){var x=X+c[0]*(96*g+10),y=Y+c[1]*(46*g+8)+ (c[1]>0?-6:-12);L.tubo([x-c[0]*16,y,2.6,x,y,2.6,x,y-c[1]*16,2.6],CEN,1,{fx:1,li:-1,D:1});L.tubo([x-c[0]*16,y,1.3,x,y,1.3,x,y-c[1]*16,1.3],CEN,3,{fx:1,li:-1,D:1})})};return E};
/* ── se le cuelga el sistema: patas abiertas, pantallas en nieve ── */
D2.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9);E=suma(E,dif({ca:[124,166+b*1.4],to:[38+b*2,46],cb:9,yH:.4,br:b*2,cz:{dx:17,dy:-12+b*1.4,a:.4+c*.05,yw:.45,ca:.1,ab:.4+b*.3,sm:-.5,par:[.65,.65],pin:[.1,.1],mx:.4,my:.8,cj:[1.6,1.6,-1.6,-1.6],vi:-.2},nido:[126,175+b*1.6,.06+c*.012],bI:{a:[120,96],l:[33,30],ha:1.6,h:"floja",hk:1.08},bD:{a:[62,70],l:[28,24],ha:1.0,h:"floja",hk:1.12}},E));
 E.pa=[{K:[28,150+b],T:[15,213]},{K:[48,176+b],T:[36,221]},{K:[208,178+b],T:[214,221]},{K:[234,152+b],T:[249,213]}];E.cm=[{K:[52,132+b],C:[30,150+c*2],a:1.1+c*.06,fr:.7,pa:.6,pu:.7},{K:[212,132+b],C:[234,152+c*2],a:2.0+c*.06,fr:.7,pa:.6,pu:.7}];E.ban=[[-2.9+c*.03,62],[-2.5+c*.03,70],[-.5+c*.03,70]];E.bam=.5;E.rec=0;
 var N=nieve(f>>1);E.im=[null,null,N,N,null,null,N];E.vc=["r","a","v","c","c","m","m"];E.pm=E.pm.map(function(p,i){return[p[0],p[1],p[2]+[.1,-.05,.14,-.2,.2,.1,0][i],p[3],1,i===4||i===5?0:1]});E.im[0]=toma(52,32,{k:.86,y:7,par:[.7,.7],cj:[1.6,1.6,-1.6,-1.6],my:1,sm:-.6,ab:.3,au:0});E.im[1]=toma(58,38,{k:.98,y:6,par:[.7,.7],cj:[1.6,1.6,-1.6,-1.6],my:1,sm:-.6,ab:.3+b*.2,au:0});
 E.sobre=function(L,E,J){var t=md(f/10,1);[[14,0],[-14,.5]].forEach(function(q){var u=md(t+q[1],1);if(u<.8)L.tubo([J.cz.x+q[0],J.cz.y-10+u*u*36-5,.5,J.cz.x+q[0],J.cz.y-10+u*u*36,2.1],CEN,3,{li:0,v:1})});if(f%5===2)for(var i=0;i<5;i++)chispa(L,84+i*3,172,-2.6+i*.5,9,1.4,FUA)};return E};
D2.hit=function(f,n,E,w){var H={ca:[118,152],to:[-14,54],cb:-6,yH:.1,cz:{dx:0,dy:-34,a:-.3,yw:.4,ab:.9,sm:-.6,par:[1,1],ri:1,cj:[1.6,1.6,-1.6,-1.6],vi:.9},nido:[120,162,-.16],bI:{a:[186,-100],ha:-1.7},ban:[[-2.4,60],[-1.9,74],[-.9,74]],bD:{a:[6,-70],l:[30,28],ha:-1.3,h:"abierta"},cm:[{a:-.3,C:[34,64]},{a:3.3,C:[226,60]}]};E=anima(E,[[-.6,{}],[0,H,"o"],[1.3,H],[4,{},"io"]],f);E.cz.ri=1;if(f<3){E.im=todas(nieve(f));E.vc=todas(f%2?"a":"c")}E.bD.h=f<3?"abierta":"apunta";E.fa=f<2?[[66,8,6-f*3],[128,7,-8+f*3],[160,9,7-f*2]]:null;E.sobre=function(L,E,J){if(f<2)rafaga(L,J.cz.x+18,J.cz.y+4,7,26,40+f*6,5,FUA,3,-1.2,1.6)};return E};
/* ── se ríe en todos los canales y camina para atrás ── */
D2.burla=function(f,n,E,w){var e=mn(1,mn((f+1)/2,(n-f)/2)),u=1-f/n,r=ab(sin(w*2));E=suma(E,mezcla({},dif({ca:[122,151],to:[-6,55],cb:-4,yH:.3,cz:{dx:4,dy:-36,a:-.14,yw:.3,ab:.7,sm:1,par:[1,1],ri:1,cj:[1,1,-.6,-.6]},bI:{a:[150,28],l:[32,28],ha:.3,h:"abierta"},bD:{a:[-6,-84],l:[32,30],ha:-1.5,h:"apunta",hk:1.3}},E),e));if(e>=1||f>0&&f<11){[0,.5,0,.5].forEach(function(p,i){andar(E,i,u*2+p,i%3?8:6,i%3?16:12)})}cabina(E,0,-r*3*e,sin(w*2)*.03*e);E.cz.ab=.45+.45*r;E.cz.dy-=r*2.4*e;E.br+=r*2*e;E.cz.ri=1;
 if(e>=1){E.bD.ha=-1.5+[0,-.34,0,.34][f%4];E.bD.es=1;E.bI.h="abierta"}else{E.bI.h="oreja"}
 if(f>0&&f<11){E.vc=["r","a","v","c","c","m","r"];E.im=PAN2.map(function(q,i){return toma(q[2]-7,q[3]-8,{k:i<3?.92:.64,y:3-ab(sin(w*2+i))*3,par:[1,1],ri:1,ab:.4+.6*ab(sin(w*2+i*.8)),sm:1,cj:[1,1,-.6,-.6],yw:i%2?.25:-.25,au:0})})}
 E.sobre=function(L,E,J){if(e>=1&&f%2){var s=f%4===1?-1:1,m=J.mD;onda(L,m[0]+s*4,m[1]-28,18,16,s<0?PI*.85:-.5,s<0?PI*1.4:.05,1.6,FUA,3,f)}};return E};
/* ── transformación: la cabina lo levanta de la cancha ── */
D2.entra=function(f,n,E,w){var y0=[0,0,30,29,25,15,3,-6,-4,2,3,1,0,0][f],g=function(a,b){return cl((f-a)/(b-a),0,1)},re=function(t){return mn(1,CUR.x(t))};
 if(f<3){E.solo=function(L,EE,J){var e1=f===0?D1.esp(3,12,base1(0),0):suma(D1.esp(4,12,base1(0),0),{ca:[8,-2]});if(f===2){e1.cz.ab=.9;e1.cz.par=[0,0];e1.cz.cj=[1.8,1.8,0,0]}e1.despues=null;var H1=historia(pose1,"idle",0,12),J1=juntas(e1);cuerpo1(L,e1,J1,function(){return J1},0);
   /* las pantallas caen del cielo y le brotan cables del piso */
   for(var i=0;i<4;i++){var X=[48,206,84,186][i],t=(f+1)/3,Y=[96,84,160,170][i]-(1-t)*[80,60,130,150][i];monitor(L,{x:X,y:mx(24,Y),w:[44,40,50,48][i],h:[32,30,36,36][i],yaw:[-.4,.5,-.3,.4][i],pit:.1,rol:(1-t)*(i%2?-.7:.7)+[.13,-.2,.1,-.1][i],RP:VID[["r","c","a","v"][i]],im:nieve(f+i),so:null})}
   for(i=0;i<6;i++){var x=[70,96,120,140,166,190][i],h=[20,50,66][f]*(.7+hh(i,2,1)*.5),z=sin(f*1.4+i)*7;L.tubo([x,224,2.6,x+z*.4,224-h*.5,2.3,x+z,224-h,1.8],[ROJ,NEG,AMA][i%3],function(x,y,A){return A.nx<0?3:1},{li:0});L.ell(x+z,224-h,2.8,2.8,MET,4,{li:0})}
   for(i=0;i<5;i++)chispa(L,60+i*36,200-f*14+hh(i,f,3)*20,-1.2-i*.2,8,1.4,i%2?CEN:FUA)};E.fa=[[70,7,5],[126,9,-7],[180,6,6]];return E}
 cabina(E,0,y0,[0,0,0,-.05,.06,-.05,.05,.03,-.03,.02,0,0,0,0][f]);var a=re(g(2,6.5)),b=re(g(4,8)),c=re(g(5,9)),nn=E.nido;
 E.pa=E.pa.map(function(q,i){var s=i<2?-1:1,H=[nn[0]+s*36,nn[1]+18];return{K:[mz(H[0]+s*10,q.K[0],a),mz(mn(206,H[1]),q.K[1],a)],T:[mz(H[0]+s*14,q.T[0],a),mz(i%3?221:213,q.T[1],mn(1,a))],no:f<4&&i%3===0?1:0}});
 E.cm=E.cm.map(function(q,i){var H=[nn[0]+(i?30:-30),nn[1]-14];return asi(q,{K:[mz(H[0],q.K[0],b),mz(H[1],q.K[1],b)],C:[mz(H[0],q.C[0],b),mz(H[1]-6,q.C[1],b)],no:f<5?1:0,k:mn(1,.5+b*.5)})});E.bw=mx(0,mn(1.08,c));E.bam=1+(1-g(6,11))*1.4;
 E.pm=PAN2.map(function(q,i){var t=re(g(1.6+i*.35,5+i*.45)),d=[[-90,-60],[0,60],[90,-60],[-70,-90],[80,-80],[-40,-90],[50,-100]][i];t=mn(1.04,t);var X=(1-t)*d[0]*.42,Y=(1-t)*d[1]*.7;return[X,Y,(1-t)*(i%2?1.1:-1.1),0,t<.1?0:1,g(3.6+i*.5,5+i*.5)]});E.im=[];if(f<8)E.im=todas(nieve(f));
 var e=1-g(8,12);if(f<11)E=suma(E,mezcla({},dif({cz:{ab:.95,sm:.6,par:[0,0],cj:[1.4,1.4,.6,.6],a:-.12,mx:.2,my:-.2},bI:{a:[212,248],l:[34,32],ha:-1.8,h:"abierta"},bD:{a:[-24,-70],l:[32,31],ha:-1.3,h:"abierta"}},E),e));E.bI.h=f<11?"abierta":"oreja";E.bD.h=f<11?"abierta":"apunta";
 E.fa=f<6?[[100+f*12,6,6-f],[170,7,-5]]:null;E.despues=function(L,E,J){if(f===8||f===7)E.pa.forEach(function(q,i){terron(L,q.T[0],223,(f-6)*.35,i+3,i%2?1:-1,1.1)});if(f===9||f===10)rafaga(L,132,120,12,104,124,f,FUA,3)};return E};
/* ── ko: se apaga pantalla por pantalla; pita el final y se sienta entre los fierros ── */
D2.ko=function(f,n,E,w){var y=[0,4,14,25,31,29,30,30,31,31,31,31][f],off=[9,1,2,3,4,4,5,5,6,6,6,6][f];if(f===0)E=suma(E,dif({to:[-12,54],cz:{a:-.3,ab:.9,par:[1,1],cj:[1.6,1.6,-1.6,-1.6]}},E));
 var s=mn(1,f/4);cabina(E,0,y,[0,-.06,.08,.02,0,0,0,0,0,0,0,0][f]);E.pa=E.pa.map(function(q,i){var sg=i<2?-1:1;return{K:[mz(q.K[0],[24,42,218,238][i],s),mz(q.K[1]-y*.8,[176,190,192,178][i],s)],T:[mz(q.T[0],[15,28,228,249][i],s),q.T[1]]}});
 E.cm=E.cm.map(function(q,i){return asi(q,{K:[mz(q.K[0],i?206:50,s),mz(q.K[1],168,s)],C:[mz(q.C[0],i?232:28,s),mz(q.C[1],188,s)],a:mz(q.a,i?2.2:.95,s),pa:f>5?1:s*.5,fr:.7})});E.rec=f>4?0:1;E.ban=[[-2.66-s*.3,70-s*6],[-2.1-s*.5,84-s*10],[-1.02+s*.5,82-s*10]];E.bam=1-s*.6;
 var or=[4,5,3,6,2,0];E.pm=E.pm.map(function(p,i){var k=or.indexOf(i),z=off===9?1:k>=0&&k<off?0:k===off?.12:1;return[p[0],p[1]*(1-s),p[2]+s*[.12,0,.1,-.24,.2,.1,-.1][i],p[3],1,z]});
 var P=f>3&&f<8?{to:[-2,56],cb:-3,br:2,cz:{dx:3,dy:-37,a:-.12,yw:.45,ab:0,sil:1,par:[1,1],cj:[1.4,1.4,-1,-1]},bI:{a:[228,262],l:[34,32],ha:-1.7},bD:{a:[-46,-84],l:[32,30],ha:-1.5}}:f>=8?{to:[20,46],cz:{dx:12,dy:-24,a:.16,yw:.4,ab:0,sm:1,par:[1,1],ri:1,ca:.1,cj:[1,1,-.8,-.8]},bI:{a:[118,30],l:[33,29],ha:.3},bD:{a:[74,150],l:[32,28],ha:3.0}}:null;
 if(P)E=suma(E,dif(P,E));if(f>1&&f<4)E=suma(E,dif({to:[16,48],cz:{a:.2,dy:-28,ab:.3,sm:-.5,par:[.6,.6],cj:[1.6,1.6,-1.6,-1.6]}},E));E.cz.sil=f>3&&f<8?1:0;E.cz.ca=f>3&&f<8?[1.4,1,.8,.6][f-4]:.1;E.cz.ri=f>7?1:0;if(f>3&&f<8){E.bI.h=E.bD.h="abierta";E.bI.es=-1;E.bD.es=1}else if(f>1)E.bI.h=E.bD.h="floja";
 E.vc=["r","a","v","c","c","m","r"];E.im=[];E.im[1]=f<4?nieve(f):f<8?toma(58,38,{k:.98,y:6,ca:E.cz.ca,sil:1,par:[1,1],au:0}):toma(58,38,{k:.98,y:5+(f%2),par:[1,1],ri:1,sm:1,cj:[1,1,-.8,-.8],au:0});if(f<4)E.im[0]=E.im[2]=nieve(f+2);
 E.antes=function(L){if(f>3&&f<8)halo1(L,150,102,(f-4)*.8)};E.despues=function(L,E,J){if(f>8)for(var i=0;i<12;i++){var t=(f-8)/3,X=40+hh(i,2,1)*190,Y=20+hh(i,2,2)*110+t*46;L.poly(mv([-2.4,-1.4,2.4,-1.4,2.4,1.4,-2.4,1.4],X,Y,i+t*3,1,1),[AMA,ROJ,CEN,NEO][i%4],3,{fx:1,li:-1,sb:1})}if(f===0)rafaga(L,J.cz.x+18,J.cz.y+4,7,26,44,5,FUA,3,-1.2,1.6);if(f===3||f===4)E.pa.forEach(function(q,i){terron(L,q.T[0],223,(f-2)*.35,i+3,i%2?1:-1,1)})};return E};
/* ═════════ 12 · FASE 3 · TIEMPO EXTRA ═════════ él es el estadio */
var PA1=["#04140f","#0e3a2c","#1d6a3e","#36964a","#6cbf5c","#bcea8e"],PA2=["#031018","#08222c","#0e3a34","#17553e","#2c7a4a","#74c070"],
 NOC=["#0a0622","#22155a","#3c2a94","#5f4bcc","#9586f4","#cfc8ff"],RUN=["#1a0a3a","#4a1f6e","#7a2f92","#b04cb4","#e08ad0","#ffd0ee"],
 CON=["#120e22","#2c2644","#4c4568","#716a90","#a09abc","#d8d4e8"],   /* concreto y fierro del estadio */
 OJ3=["#04101c","#0b5a78","#16a8b4","#5cf0dc","#d8fff0","#2a4a8c","#bfeaf2","#ffffff"],PEN=["#0a0620","#241a54","#4c3a92","#a896ec","#ece6ff","#ffffff"],
 RY1=["#17122a","#4c4668","#8a86a6","#b9b6cc","#d6d4e2","#eceaf4"],RY2=["#07060f","#100e20","#191831","#262747","#3b3e68","#7a82ba"],RA3=[RY1,RY2],W3=[0,30,30,.05,52,54,.14,63,66,.3,62,64,.5,49,51,.72,36,38,.9,30,31,1.04,31,32];
/* tarjeta filosa: dedo. base b, rumbo a, largo l, ancho w */
function filo(L,b,a,l,w,R,o){o=o||{};var c=cos(a),s=sin(a),e=o.e||0;function P(u,v){return[b[0]+c*u-s*v,b[1]+s*u+c*v]}var q=[].concat(P(l,-w*.5*(1+e)),P(l*.86,w*.5*(1+e)),P(-2,w*.4),P(-2,-w*.4));
 var g=L.poly(q.map(function(v,i){return v+(i%2?1.8:1.4)}),R,1,{li:0,so:o.so});g=L.poly(q,R,3+(o.b||0),{li:0});L.poly([].concat(P(l,-w*.5*(1+e)),P(l*.95,-w*.2),P(0,-w*.12),P(-2,-w*.4)),R,4+(o.b||0),{en:g});L.poly([].concat(P(l*.86,w*.5*(1+e)),P(l*.9,w*.26),P(0,w*.2),P(-2,w*.4)),R,2+(o.b||0),{en:g});L.ln([].concat(P(l,-w*.5*(1+e)),P(l*.86,w*.5*(1+e))),R,5,{en:g});L.ln([].concat(P(l-1,-w*.5*(1+e)+1),P(1,-w*.4+.6)),R,5,{en:g});return P(l*.93,0)}
/* mano de tarjetas: palma de concreto y cinco filos en abanico */
function manoF(L,x,y,a,k,o){o=o||{};var es=o.es||1,ab_=o.ab==null?1:o.ab,D=[[-1.02,24,13],[-.42,36,15],[-.08,40,16],[.27,36,15],[.62,28,13]],or=[4,3,2,1],G;
 function d(i){var q=D[i],r=a+q[0]*ab_*es,cv=(o.cu||0)*es*(i?1:-1),b=[x+cos(r)*9*k,y+sin(r)*9*k];filo(L,b,r+cv,q[1]*k*(o.l||1),q[2]*k,i%2?AMA:ROJ,{e:o.e==null?.18:o.e,so:[1,3,1],b:o.b})}
 or.forEach(d);G=L.ell(x,y,11.6*k,11*k,CON,function(X,Y,A){return lz(A.nx,A.ny,(o.b||0)*.4)},{li:0,so:[1,3,1]});L.ell(x,y,6.4*k,6*k,CON,2,{en:G});L.ell(x+.6,y+.8,4.4*k,4.2*k,o.RL||CEN,function(X,Y,A){return A.nx+A.ny<0?3:2},{en:G});d(0)}
/* REFLECTOR: torre de celosía y tablero de focos */
function reflector(L,x,y,a,h,k,o){o=o||{};var c=sin(a),s=-cos(a),X=x+c*h,Y=y+s*h,ya=o.ya||0,V,i,j,on=o.on==null?1:o.on;torre(L,[x,y,9*k,(x+X)/2,(y+Y)/2,7*k,X,Y,5.4*k],{R1:CON,R2:CON,pf:o.es<0?-.5:.5,ca:1.1,nb:9,cm:99,b:o.b||0});
 V=camara({x:X,y:Y,yaw:ya,pit:o.pt==null?-.25:o.pt,rol:-a*.8-(o.ro||0),k:k,D:220});function pr(p){var r=[];for(var i=0;i<p.length;i+=3){var q=V(p[i],p[i+1],p[i+2]);r.push(q[0],q[1])}return r}
 var W=28,H=17,g=++L.n;L.poly(pr([-W+3,H-3,-9,W-3,H-3,-9,W-3,-H+3,-9,-W+3,-H+3,-9]),CON,1,{li:0});L.poly(pr([-W,H,0,-W+3,H-3,-9,W-3,H-3,-9,W,H,0]),CON,3,{li:0});L.poly(pr([-W,-H,0,-W+3,-H+3,-9,W-3,-H+3,-9,W,-H,0]),CON,1,{li:0});var sx=ya>0?-1:1;L.poly(pr([sx*W,H,0,sx*(W-3),H-3,-9,sx*(W-3),-H+3,-9,sx*W,-H,0]),CON,2,{li:0});
 g=L.poly(pr([-W,H,0,W,H,0,W,-H,0,-W,-H,0]),CON,2,{li:0,so:[2,3,1]});L.ln(pr([-W,-H,0,-W,H,0,W,H,0]),CON,4,{en:g});
 for(j=0;j<2;j++)for(i=0;i<4;i++){var q=V(-W+7.4+i*13.8,H-8.6-j*16.6,1),r=6*k*q[3]/k*.98,z=on*(o.fo?o.fo[j*4+i]:1);L.ell(q[0],q[1],r+.6,r+.6,CON,1,{li:-1});L.ell(q[0],q[1],r-.4,r-.4,z>.5?LUZ:CON,z>.5?(function(X,Y,A){return A.d<.34?4:A.d<.7?3:2}):2,{li:-1})}return[X,Y]}
var LUZ=["#3a1c3a","#8a4a34","#e09a3c","#ffe07a","#fffbe6"];
/* RED calada: P(u,v)→[x,y]; solo hilos, por los huecos se ve la cancha */
function red(L,P,nu,nv,o){o=o||{};var i,j,R=o.R||CON,m=o.m||6;function hilo(f,n,t,g){var p=[];for(var i=0;i<=n;i++){var q=f(i/n);p.push(q[0],q[1])}L.ln(p,R,t,{sb:1,g:g||1})}
 hilo(function(t){return P(0,t)},nv*2,4,2);hilo(function(t){return P(1,t)},nv*2,4,2);hilo(function(t){return P(t,1)},nu*2,4,2);for(i=1;i<nu;i++)(function(i){hilo(function(t){return P(i/nu,t)},nv*2,i%4===0?4:3)})(i);for(j=0;j<nv;j++)(function(j){hilo(function(t){return P(t,j/nv)},nu*2,j%4===0?4:3)})(j)}
/* BALÓN DE LUZ */
function balon(L,x,y,r,gi,o){o=o||{};var g=L.ell(x,y,r,r,o.R||VID.c,function(X,Y,A){return A.d>.8?2:A.nx+A.ny>.5?3:4},{li:0,lr:NOC}),i;var c=cos(gi)*r*.16,s=sin(gi)*r*.12;function pe(cx,cy,q,a){var p=[];for(var i=0;i<5;i++){var b=a+i/5*TAU;p.push(cx+cos(b)*q,cy+sin(b)*q)}L.poly(p,VID.c,1,{en:g})}
 pe(x+c,y+s,r*.34,gi);for(i=0;i<5;i++){var a=gi+i/5*TAU;pe(x+c+cos(a)*r*.86,y+s+sin(a)*r*.86,r*.27,a);L.ln([x+c+cos(a)*r*.34,y+s+sin(a)*r*.34,x+c+cos(a)*r*.62,y+s+sin(a)*r*.62],VID.c,2,{en:g})}L.ell(x-r*.36,y-r*.42,r*.22,r*.17,VID.c,5,{en:g});return g}
/* TRIBUNA: n escalones de gente apilados detrás de una fachada curva. a ladeo, w fase de la ola. El de más atrás se pinta primero */
var GEN=[[AMA,3],[RAL,3],[ROJ,3],[NOC,4],[RAL,2],[CEN,2],[NOC,3],[AMA,2]];
function tribuna(L,x,y,rx,ry,a,o){o=o||{};var c=cos(a),s=sin(a),n=o.n||4,h=o.h||5.6,b=o.b||0,w=o.w||0,fa=o.fa==null?13:o.fa,i,j;function P(u,v){return[x+u*c-v*s,y+u*s+v*c]}
 function aro(k,dy,R,t,op){var p=[];for(var i=0;i<30;i++){var z=i/30*TAU,q=P(cos(z)*rx*k,sin(z)*ry*k+dy);p.push(q[0],q[1])}return L.poly(p,R,t,op)}
 for(i=n;i>=1;i--){var k=1-(i-1)*.035+(o.ce||0)*i,dy=-i*h,g=aro(k,dy,CON,function(X,Y){return cl((X-x)*c+(Y-y)*s<-rx*.25?4+b:(X-x)*c+(Y-y)*s<rx*.45?3+b:2+b,1,5)},{li:0,so:i===n?o.so:null});aro(k*.95,dy+2.2,CON,1,{en:g});
  var m=rd(rx*k*PI/6.6);for(j=0;j<=m;j++){var z=-PI*.985+j/m*PI*.97,e=hh(j,i,o.se||3);if(e<.1)continue;var ola=mx(0,cos((j/m)*3.2-w+i*.18-.4)-.62)*7*(o.am==null?1:o.am),G=GEN[fl(e*97)%GEN.length],q=P(cos(z)*rx*k*.9,sin(z)*ry*k*.86+dy+1.6-ola),X=rd(q[0]),Y=rd(q[1]);L.rec(X-1,Y,3,3,G[0],mx(1,G[1]+(b<0?-1:0)),{on:1,mg:1,li:-1});L.rec(X-1+(e>.5?1:0),Y-2,2,2,PIL,mx(1,(e>.4?3:2)+(b<0?-1:0)),{li:-1});if(ola>1.4){L.pt(X-2,Y-2,PIL,3,{});L.pt(X+2,Y-2,PIL,3,{})}}}
 if(fa>4){aro(.9,1.4,PA1,2,{li:0});aro(.62,1.6,PA1,3,{on:1,mg:1,li:-1})}
 /* fachada: costillas de concreto y cintillo de luz */
 var p=[],N=22,q;for(i=0;i<=N;i++){z=PI-i/N*PI;q=P(cos(z)*rx,sin(z)*ry-1);p.push(q[0],q[1])}for(i=N;i>=0;i--){z=PI-i/N*PI;q=P(cos(z)*rx*.88,sin(z)*ry*.9+fa);p.push(q[0],q[1])}
 function loc(X,Y){var u=(X-x)*c+(Y-y)*s,v=-(X-x)*s+(Y-y)*c,t=cl(u/rx,-.999,.999),y0=ry*sq(1-t*t)-1;return[t,(v-y0)/fa]}
 g=pxP(L,p.concat([]),function(X,Y){var q=loc(X,Y),an=Math.acos(-q[0]),l=q[0]<-.45?4:q[0]<.3?3:q[0]<.72?2:1;l=cl(l+b,0,5);if(q[1]<.1)return[CON,mn(5,l+1)];if(q[1]<.4){var z=md(fl(an*rx/3.6)-fl(w*2.4),9);return[z<4?VID.c:PLA,z<4?(z===0?4:z<3?3:2):1]}var f=md(an*rx/7.2,1);return[CON,f<.3?mx(0,l-2):f<.5?mn(5,l+1):l]},{li:0,so:o.so2||[2,4,1]});
 return g}
/* brazo de portería: tubos paralelos con abrazaderas */
function brazo3(L,S,E,W,k,o){o=o||{};var b=o.b||0;L.tubo([S[0],S[1],15*k,mz(S[0],E[0],.5),mz(S[1],E[1],.5),13*k,E[0],E[1],9.4*k],RY2,1,{li:0,so:o.so});var T=geoH(S,E,[-.1,15,15,.3,15,14,.7,12,11.4,1.02,9.6,9.4],{k:k});pinx(L,T.te,T.bb,function(x,y,A){var t=lz(A.nx,A.ny,b);if(A.U>.84)return[AMA,mx(1,t-(A.U>.92?1:0))];return[franja(Math.asin(cl(A.w,-1,1))*1.15+(o.gi||0),RA3),t]},{li:0,so:o.so});
 var d=N2(W[0]-E[0],W[1]-E[1]),l=dist(E,W),n=[-d[1],d[0]];[-1,1,0].forEach(function(j){var r=[4.4,4.4,5.2][j<0?0:j?1:2]*k,o1=j*6*k,o2=j*4.4*k;L.tubo([E[0]+n[0]*o1,E[1]+n[1]*o1,r,W[0]+n[0]*o2,W[1]+n[1]*o2,r*.9],CON,function(x,y,A){var v=luzN(A.nx,A.ny);return(v>.45?5:v>-.1?4:v>-.5?3:2)+(j?b-1:b)},{li:0})});
 [.3,.68].forEach(function(u){var c=[mz(E[0],W[0],u),mz(E[1],W[1],u)],r=(12-u*2.4)*k;L.poly([c[0]+n[0]*r-d[0]*3.4*k,c[1]+n[1]*r-d[1]*3.4*k,c[0]+n[0]*r+d[0]*3.4*k,c[1]+n[1]*r+d[1]*3.4*k,c[0]-n[0]*r+d[0]*3.4*k,c[1]-n[1]*r+d[1]*3.4*k,c[0]-n[0]*r-d[0]*3.4*k,c[1]-n[1]*r-d[1]*3.4*k],PLA,3+b,{li:0});for(var i=-2;i<3;i++){var q=[c[0]+n[0]*i*r*.38,c[1]+n[1]*i*r*.38];L.rec(rd(q[0]-1),rd(q[1]-1),2,2,VID.c,(i+fl(o.f||0)+9)%3===0?4:2,{on:1,mg:1,li:-1})}});
 gozne(L,E[0],E[1],10*k,CON,{li:0,so:[1,3,1]})}
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6);return{w:w,ca:[112,204],to:[17+c*.8,114+b*2],cb:-8,br:b*1.4,yH:.44,yC:-.12,hw:[-.8,.82],bx:112,by:197,red:1,
  cz:{dx:10+c*1.4,dy:-3-b*1,a:.1+c*.025,yw:.52,k:1.46,ca:.1,sil:0,ab:.7,sm:.4,di:0,par:[.05,.05],pin:[.15,.15],mx:.7,my:.6,cj:[-.6,-.6,1.4,1.4],au:0,RS:NOC,RU:RUN,RO:OJ3,RB:PEN,RG:CON,RV:VID.c,vi:.2},
  S:[[56,112+b*1.6],[203,106+b*1.6]],
  aI:{E:[28,150+b],W:[42,180],a:1.66,k:1.08,l:.86,ab:1.1,es:-1,cu:0},aD:{E:[236,144+c*1.8],W:[212+c,166+d*1.8],a:1.96+c*.05,k:1.28,l:.9,ab:1.3,es:1,cu:0},
  tI:[58,82+b*1.6,-.4+c*.014,48],tD:[200,76+b*1.6,.38+c*.014,46],lu:1}}
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(st!=="idle"&&!CIC[st])E=base3(0),E.w=w;return K?K(f,n,E,w):E}
function jun3(E){var N=ma(E.ca,pol(E.to[0]-90,E.to[1])),T={N:N,C:E.ca,cb:E.cb,yw:E.yH,br:E.br,W:W3},J={N:N,T:T,B:marcoT(T)};J.cz=asi(E.cz,{x:N[0]+E.cz.dx,y:N[1]+E.cz.dy});J.ca=E.ca;J.mI=E.aI.W;J.mD=E.aD.W;return J}
/* la capa es la red: cuelga de las dos torres, se comba en la nuca y arrastra */
function capa3(L,E,J,w){var a=E.pI_||[40,40],b=E.pD_||[222,34],on=E.ca_||0,c=[J.N[0]-4,J.N[1]+2];red(L,function(u,v){var x0=u<.5?mz(a[0],c[0],CUR.o(u*2)):mz(c[0],b[0],1-CUR.o(1-(u-.5)*2)),y0=u<.5?mz(a[1],c[1],Math.pow(u*2,.7)):mz(c[1],b[1],1-Math.pow(1-(u-.5)*2,.7)),x1=mz(9,254,u),s=sin(v*4.6-w+u*7)*(2.6+on*2.6)*sin(v*PI*.62),y1=223-ab(sin(u*PI*5+w*.0))*5-mx(0,on)*4;var k=Math.pow(v,1.15);return[cl(mz(x0,x1,Math.pow(v,.7))+s,5,258),mn(224,mz(y0,y1,k)+sin(u*9+w)*1.2*v)]},17,15,{})}
function cuerpo3(L,E,J,H,w){var B=J.B,i,ca=E.ca;if(E.nada)return;
 E.pI_=[E.tI[0]+sin(E.tI[2])*E.tI[3]*.96,E.tI[1]-cos(E.tI[2])*E.tI[3]*.96];E.pD_=[E.tD[0]+sin(E.tD[2])*E.tD[3],E.tD[1]-cos(E.tD[2])*E.tD[3]];if(E.red!==0)capa3(L,E,J,w);
 reflector(L,E.tI[0],E.tI[1],E.tI[2],E.tI[3],.96,{ya:-.35,es:-1,fo:E.fo1,on:E.lu,ro:E.tr});reflector(L,E.tD[0],E.tD[1],E.tD[2],E.tD[3],1.0,{ya:.3,es:1,fo:E.fo2,on:E.lu,ro:E.tr});
 /* atrás de la herradura */
 var bx=(E.bx==null?ca[0]:E.bx)+2,by=E.by||197;tribuna(L,bx,by,56,12,0,{n:3,h:5,fa:1,w:w,se:9,b:-1,am:E.ola});
 brazo3(L,E.S[0],E.aI.E,E.aI.W,1.12,{so:[2,4,1],f:w*2,b:0});
 playera(L,B,{yH:E.yH,yC:E.yC,on:0,ph:w,RA:RA3,pr:44,pl:1.2,s1:1.02,b:-.14});bolsa3(L,J.B);cal3(L,E,J,w);
 fachada(L,bx,by,58,13,20,w);
 tribuna(L,E.S[0][0],E.S[0][1]-1,34,8.4,-.28+(E.gI||0),{n:4,fa:19,se:3,w:w,am:E.ola});brazo3(L,E.S[1],E.aD.E,E.aD.W,1.2,{so:[3,5,1],f:w*2+1});tribuna(L,E.S[1][0],E.S[1][1]-1,34,8.4,.25+(E.gD||0),{n:4,fa:19,se:5,w:w+1.6,am:E.ola});
 if(E.oI!==1)manoF(L,E.aI.W[0],E.aI.W[1],E.aI.a,E.aI.k,{es:E.aI.es,ab:E.aI.ab,l:E.aI.l,cu:E.aI.cu});
 E.m=cabeza(L,J.cz.x,J.cz.y,J.cz);luces3(L,E.m,w,E);
 if(E.oI===1)manoF(L,E.aI.W[0],E.aI.W[1],E.aI.a,E.aI.k,{es:E.aI.es,ab:E.aI.ab,l:E.aI.l,cu:E.aI.cu});
 manoF(L,E.aD.W[0],E.aD.W[1],E.aD.a,E.aD.k,{es:E.aD.es,ab:E.aD.ab,l:E.aD.l,cu:E.aD.cu,RL:NEO});if(E.sobre)E.sobre(L,E,J,H)}
/* fachada del frente: arcos con luz adentro y el túnel de los vestidores */
function fachada(L,x,y,rx,ry,h,w){var p=[],i,N=26;for(i=0;i<=N;i++){var z=PI-i/N*PI;p.push(x+cos(z)*rx,y+sin(z)*ry-2)}for(i=N;i>=0;i--){z=PI-i/N*PI;p.push(x+cos(z)*rx*.95,mn(224,y+sin(z)*ry*.7+h-6))}
 pxP(L,p,function(X,Y){var t=cl((X-x)/rx,-.999,.999),y0=y+ry*sq(1-t*t)-2,v=(Y-y0),an=Math.acos(-t)*rx,l=t<-.5?4:t<.3?3:t<.7?2:1;if(v<2)return[CON,mn(5,l+1)];if(v<5)return md(fl(an/4)-fl(w*2.4),8)<3?[VID.a,3]:[PLA,1];var f=md(an/11,1)-.5,ar=ab(f)*11<3.4&&v>7+(ab(f)*11)*(ab(f)*11)*.32;if(ab(t)<.13&&v>6)return[PLA,v>8&&ab(t)<.1?0:3];return ar?(v>12?[NAR,2]:[NAR,md(fl(an/11),3)===1?4:3]):[CON,l]},{li:0,so:[0,-4,1]})}
/* focos en la orilla de la visera: marquesina */
function luces3(L,m,w,o){var x0=-19+m.yw*8,x1=21+m.yw*16,mm=(x0+x1)/2+m.yw*6,pf=-6+(o.cz.vi||0)*-7,q=sp([x0+5,-11.4,mm-10,pf-5.4,mm+4,pf-4.8,x1-3,pf-1.6],2,0,8),n=q.length/2,i;for(i=0;i<7;i++){var k=rd((i+.5)/7*(n-1)),p=m.O([q[k*2],q[k*2+1]]),z=md(i-fl(w/TAU*7+.01),3)===0;L.rec(rd(p[0]-1),rd(p[1]-1),3,3,LUZ,z?4:2,{on:1,mg:1,li:-1})}}
/* bolsa del pecho con las dos tarjetas asomadas y el cuello de la playera */
function bolsa3(L,B){var G=B.G,a=[.0,-1.02,.06,-.7,.2,-.1,.07,.5,0,.9,-.06,.4,-.06,-.5];L.cur(G(a),PLA,function(x,y){return x<G([.1,-.4])[0]?3:2},{li:0,so:[1,3,1]});L.ln(G([.065,-.72,.2,-.1,.075,.5]),VID.c,function(u){return u<.5?4:3},{sp:0,g:2});
 L.poly(G([.23,-.72,.215,-.5,.4,-.48,.4,-.72]),AMA,3,{li:0});L.poly(G([.23,-.72,.227,-.66,.4,-.66,.4,-.72]),AMA,4,{on:1,mg:1,li:-1});L.poly(G([.26,-.56,.245,-.34,.42,-.34,.42,-.55]),ROJ,3,{li:0});L.poly(G([.26,-.56,.256,-.5,.42,-.49,.42,-.55]),ROJ,4,{on:1,mg:1,li:-1});
 var g=L.cur(G([.33,-.8,.32,-.54,.33,-.28,.43,-.28,.47,-.54,.43,-.8]),NEG,3,{li:0,D:3,so:[1,3,1]});L.ln(G([.352,-.78,.342,-.54,.352,-.3]),VID.c,2,{en:g,g:1,sp:1})}
/* líneas de cal sobre el pasto del pecho y el balón en el punto central */
function cal3(L,E,J,w){var G=J.B.G,i,p=[];function cal(q,o){L.ln(G(q),VID.c,3,asi({sp:1,g:2,on:1,mg:1},o||{}))}
 cal([.5,-.98,.52,-.5,.53,0,.52,.5,.5,.98]);for(i=0;i<=24;i++){var a=i/24*TAU;p.push(.53+sin(a)*.19,cos(a)*.36)}cal(p,{sp:0});cal([.98,-.52,.84,-.5,.83,0,.84,.5,.98,.52],{sp:0});var c=G([.53,0]),r=14+(E.pul||0);E.cor=c;
 L.ell(c[0],c[1],r+4.6,r+4.4,VID.c,1,{on:1,mg:1,li:-1});L.f(function(X,Y){var d=Math.hypot(X-c[0],Y-c[1]);return d>r+2.4&&d<r+4.4&&md(at(Y-c[1],X-c[0])/TAU*3+w/TAU,1)<.72},[c[0]-r-6,c[1]-r-6,c[0]+r+6,c[1]+r+6],VID.c,function(X,Y){return X+Y<c[0]+c[1]?3:2},{on:1,mg:1,li:-1});balon(L,c[0],c[1],r,(E.gb||0)+sin(w)*.3,{})}
/* nada se pinta por debajo del pasto */
function suelo(L){for(var i=226*L.w;i<L.r.length;i++)L.r[i]=undefined}
function enciende(L,R,t0){for(var i=0;i<L.r.length;i++)if(L.r[i]&&!(L.k[i]&1)){L.t[i]=mn(R.length-1,mx(t0||1,rd(L.t[i]/(L.r[i].length-1)*(R.length-1))));L.r[i]=R}}
function fase3(st,f,n){var L=lienzoM(),E=pose3(st,f,n),w=E.w,J=jun3(E);monta(L,E,J,function(k){return J},w,cuerpo3);suelo(L);borde(L,[VID.c,LUZ,PEN,OJ3],CEN,NEO,3);falla(L,E.fa);return L}
/* ═════════ 12b · FASE 3 EN MOVIMIENTO ═════════ */
/* mueve el cuerpo; las manos y la herradura se quedan donde están si no se dice otra cosa */
function mueve3(E,dx,dy,r,ma_){r=r||0;function P(p,k){return[p[0]+dx*k,p[1]+dy*k]}E.ca=[E.ca[0]+dx,E.ca[1]+dy];E.to=[E.to[0]+r*60,E.to[1]];var t=r*100;E.S=[[E.S[0][0]+dx+t*.95,E.S[0][1]+dy-r*46],[E.S[1][0]+dx+t*.95,E.S[1][1]+dy+r*46]];E.tI=[E.tI[0]+dx+t*1.1,E.tI[1]+dy-r*46,E.tI[2]+r,E.tI[3]];E.tD=[E.tD[0]+dx+t*1.1,E.tD[1]+dy+r*46,E.tD[2]+r,E.tD[3]];
 [["aI",.55],["aD",.55]].forEach(function(q){var a=E[q[0]];E[q[0]]=asi(a,{E:[a.E[0]+(dx+t)*q[1],a.E[1]+dy*q[1]],W:ma_?P(a.W,1):a.W})});E.gI=(E.gI||0)+r*.6;E.gD=(E.gD||0)+r*.6;return E}
D3.idle=function(f,n,E,w){var q=[.05,.05,.05,.05,.3,1,.4,.05,.05,.05,.05,.05][f],lat=[0,2,3,1,0,0,0,2.4,3.4,1.4,.4,0][f];E.cz.par=[q,q];E.cz.mx=[.7,.7,.8,.9,.9,.6,.2,-.2,-.3,.1,.5,.7][f];E.pul=lat;E.gb=w*.0;E.cz.ab=.6+.2*sin(w*2-.6);E.aD.ab=1.3+.12*sin(w-1.2);E.aI.ab=1.1-.1*sin(w-.6);E.ola=1;E.fo1=[1,1,1,1,1,1,1,1];E.fo2=[1,1,1,1,1,f===3||f===5||f===8?0:1,1,1];if(f===3||f===8)E.fo1[2]=0;mueve3(E,0,0,sin(w-.5)*.012);return E};
/* ── se arrastra a manotazos: planta, jala, cae ── */
function brazada(u){u=md(u,1);if(u<.55){var t=u/.55;return[mz(17,-17,t),0,0]}t=(u-.55)/.45;t=t*t*(3-2*t);return[mz(-17,17,t),-sin(t*PI)*34,sin(t*PI)]}
D3.run=function(f,n,E,w){var u=f/n,a=brazada(u),b=brazada(u+.5),y=-ab(sin(w+.4))*7+5,r=sin(w+.9)*.04;mueve3(E,sin(w*2)*2,y,r+.03);
 [["aI",a,1],["aD",b,1]].forEach(function(q){var A1=E[q[0]],z=q[1],s=q[0]==="aI"?-1:1;E[q[0]]=asi(A1,{W:[A1.W[0]+z[0]*(s<0?.8:.9)+(s<0?6:-7),A1.W[1]+z[1]*(s<0?1:.8)],E:[A1.E[0]+z[0]*.4,A1.E[1]+z[1]*.62],a:A1.a-s*z[2]*.9*(s<0?-1:1)*-.6,ab:A1.ab*(1+z[2]*.12),cu:z[2]*.3})});
 E.cz.a+=sin(w-.4)*.06;E.cz.dy+=sin(w*2-.8)*2;E.cz.ab=.3;E.cz.di=1;E.cz.mx=1;E.ca_=1.2;E.ola=1.6;E.bx=112+sin(w*2-.4)*2;
 E.despues=function(L,E,J){var k=f===1||f===2?0:f===7||f===8?1:-1;if(k<0)return;var A1=k?E.aD:E.aI,t=(f%6-.4)*.3;terron(L,A1.W[0]-8,223,t,f+3,1,1.5);terron(L,A1.W[0]+10,223,t,f+5,-1,1.5)};return E};
var CA3={ca:[106,205],to:[4,116],cb:4,yH:.2,cz:{dx:12,dy:-1,a:-.04,yw:.6,ab:.5,di:1,sm:-.3,par:[.1,.1],pin:[.35,.35],mx:1,my:.4,cj:[-1,-1,1.9,1.9]},S:[[46,112],[184,102]],aD:{E:[232,84],W:[212,64],a:-2.02,k:1.26,l:.86,ab:1.0},aI:{E:[20,154],W:[40,184],ab:1.3},tI:[56,84,-.42,48],tD:[188,76,.4,44],gI:-.05,gD:-.06},
 ME3={ca:[110,205],to:[14,116],cb:-2,yH:.5,cz:{dx:10,dy:-1,a:.08,yw:.6,ab:.8,di:0,sm:-.2,par:[0,0],mx:1,my:.5,cj:[-1,-1,1.9,1.9]},aD:{E:[230,98],W:[202,66],a:-1.1,k:1.4,l:.84,ab:.9}},
 GO3={ca:[116,206],to:[27,110],cb:-10,yH:.75,yC:.1,cz:{dx:4,dy:4,a:.2,yw:.68,ab:1,di:0,sm:-.2,par:[0,0],pin:[.3,.3],mx:1,my:.7,cj:[-1,-1,2,2]},S:[[68,108],[208,122]],aD:{E:[232,138],W:[202,168],a:1.12,k:1.5,l:.84,ab:.9},aI:{E:[30,146],W:[44,182]},tI:[70,78,-.26,48],tD:[206,90,.56,40],gI:.08,gD:.1};
function carga3(L,x,y,r,t,R,n){for(var i=0;i<(n||9);i++){var u=md(t+i/(n||9),1),a=i*2.4,q=(1-u)*r+16,X=x+cos(a)*q,Y=y+sin(a)*q;if(X<7||X>256||Y<7||Y>222||u<.12)continue;L.tubo([X,Y,2*u+.5,X+cos(a)*10*(1-u),Y+sin(a)*10*(1-u),.4],R||VID.c,3+(i%2),{fx:1,li:-1})}}
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,CA3,"o"],[7,CA3]],f);var t=f>=3?tiembla(f,1.4):[0,0];mueve3(E,t[0],t[1]*.6,0,1);E.w=f*.7;E.pul=[0,1,2,3,4,2.4,4,2.4][f];E.ola=f>2?1.8:1;E.fo1=E.fo2=todas(f>3?f%2:1).concat([f>3?(f+1)%2:1]);E.aD.ab*=f>3&&f%2?1.12:1;E.ca_=f*.3;E.fa=f>4&&f%2?[[88,7,5],[150,6,-5]]:null;
 E.despues=function(L,E){if(f>1&&E.cor)carga3(L,E.cor[0],E.cor[1],58,(f%4)/4,VID.c,9);if(f>3){var p=E.aD.W,a=E.aD.a;chispa_(L,p[0]+cos(a)*50+(f%2?6:-4),p[1]+sin(a)*34+4,f%2?8:5,FUA)}};return E};
D3.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,CA3,"o"],[2,CA3],[3,entre(E,CA3,ME3,.9),"i"],[4,entre(E,ME3,GO3,.6),"l"],[5,GO3,"o"],[6.9,GO3],[9.4,{aD:{E:[236,132],W:[208,150],a:1.8}},"io"],[11.7,{},"io"]],f);E.w=f*.6;E.ca_=[0,.4,.6,1.4,2,2.2,1.6,1,.6,.3,.1,0][f];E.ola=[1,1,1,2,2,2.2,2,1.6,1.2,1,1,1][f];if(f===4)E.aD=asi(E.aD,{W:[E.aD.W[0]-10,E.aD.W[1]]});if(f===5){mueve3(E,2,3,.01);E.fa=[[120,6,5],[170,6,-6]]}E.pul=f===5?5:f===6?3:0;
 E.antes=function(L){if(f>4&&f<10)grietas(L,206,223,8,46,7)};
 E.despues=function(L,E,J){if(f===3)media(L,146,108,104,96,-2.5,-.75,24,FUA);if(f===4)media(L,142,112,118,106,-1.9,.3,33,FUA);if(f===5){media(L,142,114,120,106,-1.0,.95,22,FUA);destello(L,222,204,28,20,10,3,FUA);rafaga(L,220,204,9,28,54,4,FUA,3,-2.9,.1)}if(f===6){media(L,142,114,121,107,-.1,1.0,9,FUA);rafaga(L,226,204,8,40,62,4,FUA,2,-2.8,0)}if(f>4&&f<9)[-1,1].forEach(function(s,i){terron(L,214+s*10,222,(f-4)*.24,9+i,s,1.9)})};return E};
/* ── silbatazo de estadio lleno ── */
var IN3={ca:[108,204],to:[2,118],cb:6,br:4,yH:.3,cz:{dx:8,dy:-3,a:-.2,yw:.5,ca:1.35,sil:1,ab:0,di:0,sm:0,par:[.75,.75],my:-.3,mx:.4,cj:[1.6,1.6,-.4,-.4]},S:[[48,108],[190,100]],aI:{E:[22,138],W:[44,164],a:1.85},aD:{E:[232,126],W:[210,150],a:1.6,ab:1.0},tI:[58,78,-.42,48],tD:[188,74,.46,46],gI:-.08,gD:-.04},
 PI3={ca:[114,207],to:[27,110],cb:-10,br:-2,yH:.6,cz:{dx:6,dy:2,a:.2,yw:.62,ca:.9,sil:1,ab:0,di:0,sm:0,par:[.55,.55],pin:[.5,.5],mx:1,my:.4,cj:[-.6,-.6,1.9,1.9]},S:[[66,112],[210,120]],aI:{E:[24,150],W:[44,180],a:1.74,ab:1.3},aD:{E:[238,152],W:[218,176],a:1.5,ab:1.2,k:1.2},tI:[68,82,-.24,48],tD:[208,90,.5,42],gI:.08,gD:.06};
D3.atb=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,IN3,"o"],[3,entre(E,IN3,PI3,.6),"i"],[4,PI3,"o"],[7.6,PI3],[9.6,{cz:{ca:.3,sil:0,ab:.4}},"io"],[11.7,{},"io"]],f);E.cz.sil=f>0&&f<10?1:0;E.cz.ca=[.9,1.25,1.4,1.2,1,.9,.75,.6,.4,.2,.1,.1][f];E.w=f*.6;E.ca_=[0,-.4,-.6,1,2.6,3,2.8,2.2,1.4,.8,.3,0][f];E.ola=f>3&&f<9?2.4:1;E.pul=f>3&&f<8?(f%2?4:1):0;if(f>3&&f<8){var t=tiembla(f,1.8);mueve3(E,t[0],t[1],0)}E.fo1=E.fo2=todas(f>3&&f<8?f%2:1).concat([1]);
 E.despues=function(L,E,J){var r=E.m.arg;if(!r)return;if(f===1||f===2)for(var i=0;i<7;i++){var a=-1.2+i*.42,d=(f===1?48:30)+hh(i,2,1)*8;L.tubo([r[0]+cos(a)*d,r[1]+sin(a)*d,2,r[0]+cos(a)*(d-14),r[1]+sin(a)*(d-14),.5],CEN,3,{fx:1,li:-1})}
  if(f>=4&&f<10){[0,1,2].forEach(function(i){var R=[24,50,78][i]+(f-4)*16;if(R>120)return;onda(L,r[0]-12,r[1],R,R*1.05,-1.15,1.2,(i?5:7)*(f>7?.6:1),i%2?NEO:FUA,3,f+i);onda(L,r[0]-12,r[1],R-6,(R-6)*1.05,-.95,1,1.8,FUA,4,f+i+3)});if(f<6)destello(L,r[0]+8,r[1],19,18,9,f,FUA)}};return E};
/* ── VAR gigante entre las dos manos ── */
var EV3={ca:[112,204],to:[8,117],cb:-2,yH:.15,cz:{dx:10,dy:-9,a:.0,yw:.3,k:1.36,ab:.6,sm:.6,par:[.1,.1],mx:0,my:.9,cj:[.4,.4,1.2,1.2]},aI:{E:[24,148],W:[44,128],a:.5,ab:.8,k:1.0,l:.7},aD:{E:[240,148],W:[222,126],a:2.6,ab:.8,k:1.12,l:.7}};
D3.esp=function(f,n,E,w){E=anima(E,[[-1,{}],[2,EV3,"o"],[9,EV3],[11.7,{},"io"]],f);var v=(f-4)/5,u=[0,.35,.75,1.12,1.6,1.6,1.6,1.6,1.6,1.25,.6,0][f],x=62,y=134,W=138,H=76;E.w=f*.6;E.ola=1.8;if(f>3&&f<9){E.aI=asi(E.aI,{W:[E.aI.W[0],E.aI.W[1]+sin(v*TAU)*3]});E.aD=asi(E.aD,{W:[E.aD.W[0],E.aD.W[1]-sin(v*TAU)*3]});E.cz.mx=sin(v*TAU)*.6}
 E.despues=function(L,E){if(f<1||f>10)return;var im=f===5||f===8?toma(138,76,{k:2.2,y:0,yw:0,ca:.1,au:0,par:[.05,.05],cj:[-1,-1,1.8,1.8],ab:.6,di:1,RS:PIL}):f===6?toma(138,76,{k:4.4,x:40,y:0,yw:0,au:0,par:[0,0],cj:[-1,-1,1.8,1.8]}):cancha(v);cuadroVAR(L,x,y,W,H,u,im,f,{R:f===5||f===8?VID.a:f===6?VID.r:VID.c})};return E};
/* ── se va la luz: medio estadio apagado ── */
D3.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9);E=suma(E,dif({ca:[110,210],to:[30+b*2,92+b*2],cb:-14,yH:.35,br:b*2,cz:{dx:8,dy:20+b*2,a:.3+c*.05,yw:.4,ab:.4+b*.3,sm:-.6,par:[.65,.65],pin:[.1,.1],mx:.3,my:.9,cj:[1.6,1.6,-1.6,-1.6],vi:-.1},S:[[60,142+b*1.8],[196,144+b*1.8]],aI:{E:[24,170],W:[36,200],a:1.1,ab:1.3,k:1,l:.8},aD:{E:[236,172],W:[222,200],a:2.2,ab:1.3,k:1.12,l:.8},tI:[64,116+b*1.8,-.56+c*.03,46],tD:[194,118+b*1.8,.6+c*.03,44],gI:-.14,gD:.16},E));E.ola=.2;E.pul=-3+b*1.4;E.ca_=-.4;E.fo1=[0,1,0,0,0,0,f%5===1?0:1,0];E.fo2=[0,0,f%5===3?1:0,0,1,0,0,0];
 E.despues=function(L,E,J){var t=md(f/10,1);[[22,0],[-10,.5]].forEach(function(q){var u=md(t+q[1],1);if(u<.75)L.tubo([J.cz.x+q[0],J.cz.y-4+u*u*36-6,.5,J.cz.x+q[0],J.cz.y-4+u*u*36,2.6],CEN,3,{li:0,v:1})})};return E};
D3.hit=function(f,n,E,w){var H={ca:[106,205],to:[-6,112],cb:6,yH:.1,cz:{dx:4,dy:-4,a:-.26,yw:.4,ab:.9,sm:-.6,par:[1,1],ri:1,cj:[1.6,1.6,-1.6,-1.6],vi:.8},S:[[42,114],[182,104]],aI:{E:[18,146],W:[38,170],ab:1.4},aD:{E:[230,122],W:[206,144],a:1.2,ab:1.4},tI:[58,86,-.44,46],tD:[184,76,.56,46]};E=anima(E,[[-.6,{}],[0,H,"o"],[1.3,H],[4,{},"io"]],f);E.cz.ri=1;E.pul=f<2?-3:0;E.fo1=E.fo2=todas(f<2?0:1).concat([1]);E.ola=2;E.fa=f<3?[[56,10,8-f*4],[118,8,-9+f*4],[172,9,7-f*2]]:null;E.sobre=function(L,E,J){if(f<2)rafaga(L,J.cz.x+24,J.cz.y+6,8,34,52+f*6,5,FUA,3,-1.2,1.6)};return E};
/* ── dirige la ola como maestro de orquesta y se carcajea ── */
D3.burla=function(f,n,E,w){var e=mn(1,mn((f+1)/2,(n-f)/2)),g=sin(w*2),r=ab(sin(w*2+.5));E=suma(E,mezcla({},dif({ca:[112,205],to:[8,116],cb:0,yH:.2,cz:{dx:8,dy:-4,a:-.1,yw:.3,ab:.8,sm:1,par:[1,1],ri:1,cj:[1.2,1.2,-.6,-.6]},aI:{E:[22,142-g*10],W:[40,122-g*24],a:-1.7+g*.35,ab:.85,k:1,l:.76},aD:{E:[240,140+g*10],W:[226,122+g*24],a:4.88+g*.35,ab:.85,k:1.12,l:.76}},E),e));mueve3(E,0,-r*3*e,g*.03*e);E.cz.a+=g*.05*e;E.cz.ab=.5+.45*r;E.cz.ri=1;E.ola=1+2*e;E.w=w*2;E.pul=r*3;E.fo1=[0,1,2,3,0,1,2,3].map(function(v){return md(v+f,4)<2?1:0});E.fo2=E.fo1.slice().reverse();
 E.despues=function(L){if(e<1)return;for(var i=0;i<14;i++){var t=md(f/12+hh(i,4,1),1),X=20+hh(i,2,1)*224,Y=16+t*150;L.poly(mv([-2.4,-1.4,2.4,-1.4,2.4,1.4,-2.4,1.4],X,Y,i+t*5,1,1),[AMA,ROJ,CEN,NEO][i%4],3,{fx:1,li:-1,sb:1})}};return E};
/* ── transformación: el estadio entero se levanta del pasto ── */
D3.entra=function(f,n,E,w){var i;
 if(f<4){E.solo=function(L){var P2=juntas2(D2.tired(f,10,pose2("idle",f,12),f*.6)),J2=juntas(P2);P2.im=todas(nieve(f));P2.vc=todas(f%2?"c":"a");if(f>0)P2.dy=[0,3,8,0][f];var T=lienzoM();cuerpo2(T,P2,J2,function(){return J2},f);if(f===3)enciende(T,VID.c,2);L.pega(T,0,[0,2,6,14][f]);suelo(L);
   if(f>0){for(i=0;i<9;i++){var X=18+i*28.5,h=[0,26,70,150][f]*(.6+hh(i,2,1)*.5);L.poly([X-3,224,X+3,224,X+7+f*2,224-h,X-7-f*2,224-h],VID.c,f===3?2:1,{fx:1,li:-1,sb:1});L.poly([X-1.4,224,X+1.4,224,X+2.4,224-h*.8,X-2.4,224-h*.8],VID.c,4,{fx:1,li:-1,sb:1})}}
   if(f>1){var g=(f-1)*22;tribuna(L,112,224-(f-1)*6,40+g*.4,9,0,{n:1+f-1,h:5,fa:1,w:f,se:9,b:0,am:2});suelo(L)}};E.fa=f===3?null:[[60+f*8,8,7],[120,9,-9],[176,8,6+f*2]];return E}
 var y=[0,0,0,0,120,78,34,-1,-2,4,2,0,0,0][f],g=function(a,b){return cl((f-a)/(b-a),0,1)};mueve3(E,0,y,[0,0,0,0,.0,-.05,-.04,.04,.05,.02,0,0,0,0][f]);
 var k=1-g(4,7),z=1-g(7,11);E.tI[3]*=mn(1.04,CUR.x(g(4,8))*.8+.2);E.tD[3]*=mn(1.04,CUR.x(g(5,9))*.8+.2);E.cz.par=f<7?[1,1]:[0,0];E.cz.ab=f<7?0:mz(.7,1,z);E.cz.dy+=k*26;
 /* las manos salen primero y se agarran del pasto */
 var up=g(7,8.4)*(1-g(9,12.4));E.aI=asi(E.aI,{W:[mz(E.aI.W[0],50,k),mz(mz(E.aI.W[1],206,k),100,up)],E:[24,mz(mz(E.aI.E[1],214,k),130,up)],a:mz(1.66,-1.8,mx(k*.0,up)),ab:1.1+k*.3});E.aD=asi(E.aD,{W:[mz(mz(E.aD.W[0],206,k),208,up)-20*sin(PI*up),mz(mz(E.aD.W[1],206,k),92,up)],E:[238,mz(mz(E.aD.E[1],214,k),128,up)],a:mz(1.96,-1.56,up),l:.9-.2*sin(PI*up)});if(f<6)E.oI=1;
 E.lu=1;E.fo1=[0,1,2,3,4,5,6,7].map(function(v){return f>7+v*.35?1:0});E.fo2=[7,6,5,4,3,2,1,0].map(function(v){return f>7.6+v*.35?1:0});E.ola=2.2;E.ca_=(1-g(7,12))*2;E.red=f>5?1:0;E.w=f*.6;E.pul=f>6&&f<11?(f%2?5:2):0;E.fa=f<8?[[90,7,6-f],[150,8,-5]]:null;
 E.despues=function(L,E){for(i=0;i<5;i++)terron(L,20+i*54,223,md(f*.28+i*.2,1),f+i,i%2?1:-1,1.8);if(f===8||f===9)rafaga(L,132,112,14,108,126,f,FUA,3);if((f===8||f===10)&&E.cor)destello(L,E.cor[0],E.cor[1],30,30,10,f,VID.c)};return E};
/* ── ko: apaga las luces, pita el final y se queda dormido sobre las manos ── */
D3.ko=function(f,n,E,w){var K={ca:[112,214],to:[22,96],cb:-12,yH:.3,cz:{dx:10,dy:12,a:.12,yw:.42,ab:.3,sm:-.4,par:[.6,.6],mx:.3,my:.6,cj:[1.6,1.6,-1.6,-1.6]},S:[[58,136],[198,138]],aI:{E:[22,166],W:[38,196],a:1.0,ab:1.3,l:.8},aD:{E:[238,168],W:[220,192],a:2.2,k:1.12,l:.8},tI:[62,110,-.5,46],tD:[196,112,.54,44],gI:-.1,gD:.12},
  U={ca:[110,212],to:[6,102],cb:4,br:3,yH:.3,cz:{dx:8,dy:2,a:-.12,yw:.45,ca:1.3,sil:1,ab:0,sm:0,par:[1,1],cj:[1.4,1.4,-1,-1]},S:[[50,128],[190,124]],aI:{E:[20,140],W:[38,98],a:-1.66,ab:.9,k:1,l:.76},aD:{E:[238,138],W:[222,94],a:4.78,ab:.9,k:1.12,l:.76},tI:[59,102,-.46,46],tD:[192,96,.52,44],gI:-.06,gD:.04},
  D_={ca:[112,220],to:[24,82],cb:-14,yH:.3,cz:{dx:-2,dy:26,a:.1,yw:.3,k:1.4,ca:.1,sil:0,ab:0,sm:1,par:[1,1],ri:1,cj:[1,1,-.8,-.8],vi:-.2},S:[[56,152],[196,154]],aI:{E:[30,190],W:[84,206],a:.1,ab:.7,k:1,l:.8},aD:{E:[232,192],W:[196,206],a:3.04,ab:.7,k:1.1,l:.8},tI:[65,126,-.62,44],tD:[194,128,.66,42],gI:-.16,gD:.18};
 E=anima(E,[[-.6,{}],[0,{to:[-4,110],cz:{a:-.24,par:[1,1],ab:.9,cj:[1.6,1.6,-1.6,-1.6]}},"o"],[2.4,K,"i"],[3.4,K],[4.6,U,"o"],[7.2,U],[9,D_,"i"],[11,D_]],f);E.cz.sil=f>3&&f<8?1:0;E.cz.ri=f>7?1:0;E.cz.ca=f>3&&f<8?[1.3,1,.8,.6][f-4]:.1;E.w=f*.5;E.oI=f>7?1:0;E.ola=f>3&&f<8?2.6:f>8?1.4:.4;
 var ap=[8,6,5,4,4,3,3,2,2,1,1,1][f];E.fo1=[0,1,2,3,4,5,6,7].map(function(v){return md(v*3,8)<ap?1:0});E.fo2=[0,1,2,3,4,5,6,7].map(function(v){return md(v*5+2,8)<ap-(f>8?1:0)?1:0});E.pul=f>8?-4:f>3&&f<8?(f%2?3:0):-1;E.ca_=f>3&&f<8?1.4:-.4;
 E.antes=function(L){if(f>3&&f<8)halo1(L,150,118,(f-4)*.7)};E.despues=function(L,E,J){var r=E.m&&E.m.arg;if(r&&f>3&&f<8)pitido(L,r[0],r[1],-.1,16,60,[.4,.7,.95,1][f-4],3,FUA,.7);if(f>4)for(var i=0;i<18;i++){var t=(f-4)/7,X=20+hh(i,2,1)*224,Y=hh(i,2,2)*90+t*100;if(Y<6)continue;L.poly(mv([-2.6,-1.5,2.6,-1.5,2.6,1.5,-2.6,1.5],X,Y,i+t*5,1,1),[AMA,ROJ,CEN,NEO][i%4],3,{fx:1,li:-1,sb:1})}if(f===0)rafaga(L,J.cz.x+24,J.cz.y+6,8,34,56,5,FUA,3,-1.2,1.6);if(f===2||f===3||f===9)[0,1,2,3].forEach(function(i){terron(L,40+i*52,223,f===2?.3:.6,i+3,i%2?1:-1,1.5)})};return E};
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJ1,OJ3,BOC,NEO,CEN,BLA,VID.c,VID.a,VID.r,VID.v,VID.m],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.arbitro={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[140,52],nf:NF(D1),cps:CPS,vuelta:VUE,u:26,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[140,58],nf:NF(D2),cps:CPS,vuelta:VUE,u:26,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[156,94],nf:NF(D3),cps:CPS,vuelta:VUE,u:26,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}
]};
})();
