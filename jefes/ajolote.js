/* EL AJOLOTE KAIJU · jefe de la zona 10 (Xochimilco). Un niño enorme que salió de un dibujo de cumpleaños; homenaje al género de los monstruos gigantes, diseño propio.
   Tres fases: Buenos días, embarcadero (S acostada: barbilla en una trajinera de juguete), Bajo el agua (C vertical: nada en espiral, visto desde abajo)
   y La laguna que brilla (altísimo, brazos abiertos pidiendo que lo carguen, corona de branquias y dos columnas de agua).
   Los cuerpos se arman con bultos en el espacio y una cámara muy baja; cada pixel se decide en planos duros de rampa + tono + capa. */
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
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],r);return o}
var GR=PI/180;
/* ═════════ 02 · PALETA ═════════ 0 es la línea del material; la sombra se va a violeta, la luz a durazno */
var ROS=["#2b0b32","#55246e","#93418f","#de6a9f","#ff9fb6","#ffdccf"],      /* piel */
 ROB=["#2b0b32","#5a2f86","#6f62c4"],                                       /* rebote del agua en la sombra */
 CRE=["#4a1f4c","#8a5590","#cf8f9f","#f6c6ab","#ffe7ca","#fffaf0"],         /* panza */
 BRA=["#2c0630","#6d1160","#b91f74","#f03f80","#ff86a0","#ffd0c4"],         /* branquias y cachetes */
 AGU=["#062338","#0d4a66","#14829a","#27c0c0","#84ecd8","#f0fffa"],
 CHI=["#0a1f24","#154438","#23733f","#4fa63c","#9bd44a","#e6f48a"],
 TIE=["#1c0d1c","#3a1f2c","#63382f","#935c3a"],
 FLO=["#4a1018","#b03a10","#f07a12","#ffb92e","#ffe98a"],                   /* cempasúchil, focos, amarillo de trajinera */
 LIL=["#230a3a","#4a1d78","#8242b8","#c07ae4","#f0c4ff"],
 AZT=["#0b1238","#1d3a86","#2f6cc8","#6fb4f2"],
 BOC=["#1a0416","#45102e","#86203f","#d2566a","#ff9a94"],
 BLA=["#3a2f5c","#7d719c","#b9aec6","#fff6e4","#ffffff"],
 OJO=["#0a0614","#1c1440","#1f6f86","#35d6c4","#c4fbe0","#ffffff"],
 /* fase 3: azul noche */
 NOC=["#070a22","#161a52","#26348a","#3e5cc4","#6f9cf0","#bfe6ff"],
 NOB=["#070a22","#1a3a78","#2fb0c8"],
 NOP=["#0b1234","#1f3a80","#2f72bc","#52bfe0","#a4f4ec","#f4fff8"],
 NBR=["#0c0a34","#2b2288","#5a3fd0","#a86af8","#ffa0ec","#fff0fa"],
 LUZ=["#0b3a4e","#0f8f98","#35e6c8","#a8ffe0","#ffffff"];
/* lienzo de trabajo; con MG>0 se dibuja con margen para medir qué se sale */
var MG=0;function lienzoM(){var L=new Lz(264+2*MG,232+2*MG);L.ox=L.oy=MG;return L}
function lut(a,u){for(var i=0;i<a.length-2&&u>a[i+2];i+=2);return i>=a.length-2?a[a.length-1]:mz(a[i+1],a[i+3],cl((u-a[i])/((a[i+2]-a[i])||1),0,1))}
/* ═════════ 03 · BULTOS ═════════ y hacia arriba, z hacia quien mira, el piso es y=0 */
function marco3(o,yw,pi,ro,k){var cy=cos(yw||0),sy=sin(yw||0),cp=cos(pi||0),sp_=sin(pi||0),cr=cos(ro||0),sr=sin(ro||0);k=k||1;
 function g(x,y,z){var a=x*cr+y*sr,b=-x*sr+y*cr,c=b*cp+z*sp_,d=-b*sp_+z*cp;return[a*cy+d*sy,c,-a*sy+d*cy]}
 var X=g(1,0,0),Y=g(0,1,0),Zz=g(0,0,1),M={o:o,X:X,Y:Y,Z:Zz,k:k};
 M.w=function(x,y,z){return[o[0]+k*(X[0]*x+Y[0]*y+Zz[0]*z),o[1]+k*(X[1]*x+Y[1]*y+Zz[1]*z),o[2]+k*(X[2]*x+Y[2]*y+Zz[2]*z)]};
 M.d=function(x,y,z){return[X[0]*x+Y[0]*y+Zz[0]*z,X[1]*x+Y[1]*y+Zz[1]*z,X[2]*x+Y[2]*y+Zz[2]*z]};
 M.l=function(p){var a=p[0]-o[0],b=p[1]-o[1],c=p[2]-o[2];return[(a*X[0]+b*X[1]+c*X[2])/k,(a*Y[0]+b*Y[1]+c*Y[2])/k,(a*Zz[0]+b*Zz[1]+c*Zz[2])/k]};
 M.sub=function(x,y,z,yw,pi,ro,kk){var q=marco3([0,0,0],yw,pi,ro,1),a=M.d(q.X[0],q.X[1],q.X[2]),b=M.d(q.Y[0],q.Y[1],q.Y[2]),c=M.d(q.Z[0],q.Z[1],q.Z[2]);return marcoE(M.w(x,y,z),a,b,c,k*(kk||1))};return M}
function marcoE(o,X,Y,Zz,k){k=k||1;var M={o:o,X:X,Y:Y,Z:Zz,k:k};M.w=function(x,y,z){return[o[0]+k*(X[0]*x+Y[0]*y+Zz[0]*z),o[1]+k*(X[1]*x+Y[1]*y+Zz[1]*z),o[2]+k*(X[2]*x+Y[2]*y+Zz[2]*z)]};M.d=function(x,y,z){return[X[0]*x+Y[0]*y+Zz[0]*z,X[1]*x+Y[1]*y+Zz[1]*z,X[2]*x+Y[2]*y+Zz[2]*z]};M.l=function(p){var a=p[0]-o[0],b=p[1]-o[1],c=p[2]-o[2];return[(a*X[0]+b*X[1]+c*X[2])/k,(a*Y[0]+b*Y[1]+c*Y[2])/k,(a*Zz[0]+b*Zz[1]+c*Zz[2])/k]};return M}
/* marco cuyo eje Z va de a hacia b; up decide su Y */
function haciaM(a,b,up,k){var z=u3([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),x=u3(x3(up||[0,1,0],z)),y=x3(z,x);return marcoE(a,x,y,z,k)}
function u3(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
function x3(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function p3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function s3(a,b,t){t=t==null?1:t;return[a[0]+b[0]*t,a[1]+b[1]*t,a[2]+b[2]*t]}
function m3(a,b,t){return[mz(a[0],b[0],t),mz(a[1],b[1],t),mz(a[2],b[2],t)]}
function d3(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])}
/* elipsoide en el marco M y miembro cónico en el mundo. op: g grupo, R rampa, k cuánto se funde con su grupo, b luz extra, mt pintura */
function EL(M,x,y,z,rx,ry,rz,op){op=op||{};var o={t:0,c:M.w(x,y,z),X:M.X,Y:M.Y,Z:M.Z,rx:rx*M.k,ry:ry*M.k,rz:rz*M.k,g:0,k:10};for(var i in op)o[i]=op[i];o.R0=mx(o.rx,o.ry,o.rz);return o}
function CO(a,b,ra,rb,op){op=op||{};var o={t:1,a:a,b:b,ra:ra,rb:rb,d:[b[0]-a[0],b[1]-a[1],b[2]-a[2]],g:0,k:7};for(var i in op)o[i]=op[i];o.l2=p3(o.d,o.d)||1e-6;o.c=m3(a,b,.5);o.R0=sq(o.l2)/2+mx(ra,rb);return o}
/* cámara: parada en c, ve con inclinación pi; el origen del piso siempre cae en (132,oy) */
function camara(cy,cz,pi,D,oy){var cp=cos(pi),sp_=sin(pi),C={c:[0,cy,cz],F:[0,sp_,-cp],U:[0,cp,sp_],D:D,hy:0,hx:132};function q(p){var x=p[0]-C.c[0],y=p[1]-cy,z=p[2]-cz,Z=y*C.F[1]+z*C.F[2],s=D/mx(20,Z);return[C.hx+x*s,C.hy-(y*C.U[1]+z*C.U[2])*s,Z,s]}C.pro=q;C.hy=(oy||214)-q([0,0,0])[1];
 C.rayo=function(X,Y){return u3([(X-C.hx)/D,C.F[1]-(Y-C.hy)/D*C.U[1],C.F[2]-(Y-C.hy)/D*C.U[2]])};return C}
function sdP(p,x,y,z){if(p.t===0){var a=x-p.c[0],b=y-p.c[1],c=z-p.c[2],u=(a*p.X[0]+b*p.X[1]+c*p.X[2])/p.rx,v=(a*p.Y[0]+b*p.Y[1]+c*p.Y[2])/p.ry,w=(a*p.Z[0]+b*p.Z[1]+c*p.Z[2])/p.rz,k0=sq(u*u+v*v+w*w);if(k0<1e-4)return-mn(p.rx,p.ry,p.rz);u/=p.rx;v/=p.ry;w/=p.rz;var k1=sq(u*u+v*v+w*w);return k0*(k0-1)/k1}
 var a=x-p.a[0],b=y-p.a[1],c=z-p.a[2],h=(a*p.d[0]+b*p.d[1]+c*p.d[2])/p.l2;h=h<0?0:h>1?1:h;a-=p.d[0]*h;b-=p.d[1]*h;c-=p.d[2]*h;return sq(a*a+b*b+c*c)-(p.ra+(p.rb-p.ra)*h)}
var IDP=0,GD=[];
/* distancia a un montón de bultos: dentro del grupo se funden suave, entre grupos kg */
function sdL(Ls,x,y,z,kg,fu){var n=Ls.length,i,g=-1,d=1e9,D=1e9,b=1e9,id=0;for(i=0;i<n;i++){var p=Ls[i];if(p.g!==g){if(g>=0){D=une(D,d,kg)}g=p.g;d=1e9}var s=sdP(p,x,y,z);if(s<b){b=s;id=i}if(d>1e8)d=s;else{var k=p.k,h=.5+.5*(d-s)/k;h=h<0?0:h>1?1:h;d=d+(s-d)*h-k*h*(1-h)}}D=une(D,d,kg);IDP=id;return D}
function une(a,b,k){if(a>1e8)return b;if(!k)return a<b?a:b;var h=.5+.5*(a-b)/k;h=h<0?0:h>1?1:h;return a+(b-a)*h-k*h*(1-h)}
var LK=u3([-.5,.62,.6]),LB=u3([.32,-.86,.42]);
/* pinta un montón de bultos de una sola vez. o: R rampa base, RB rampa del rebote, kg, agua (y del nivel), luz, reb, so, y2t(p,n,prim)→{R,t,d} por primitiva mt */
function bulto(L,C,P,o){o=o||{};var W=264,H=232,T=12,i,x,y,k,n=P.length,kg=o.kg==null?3:o.kg,Zb=new Float32Array(W*H),Tn=new Int8Array(W*H).fill(-1),Rr=new Array(W*H),ID=new Int16Array(W*H).fill(-1),Nz=new Float32Array(W*H),E=[],LL=o.luz||LK,LR=o.lreb||LB,rb=o.reb==null?.62:o.reb,ag=o.agua,mo=[];
 P.sort(function(a,b){return a.g-b.g});
 for(i=0;i<n;i++){var q=C.pro(P[i].c),r=(P[i].R0+6)*q[3]*1.12+3;P[i].q=q;E.push([q[0]-r,q[1]-r,q[0]+r,q[1]+r,q[2]-P[i].R0-6,q[2]+P[i].R0+6])}
 var X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;E.forEach(function(e){X0=mn(X0,e[0]);Y0=mn(Y0,e[1]);X1=mx(X1,e[2]);Y1=mx(Y1,e[3])});X0=mx(0,fl(X0/T)*T);Y0=mx(0,fl(Y0/T)*T);X1=mn(W,X1);Y1=mn(H,Y1);
 for(var ty=Y0;ty<Y1;ty+=T)for(var tx=X0;tx<X1;tx+=T){var Q=[],a=1e9,b=-1e9;for(i=0;i<n;i++){var e=E[i];if(e[0]>tx+T||e[2]<tx||e[1]>ty+T||e[3]<ty)continue;Q.push(P[i]);a=mn(a,e[4]);b=mx(b,e[5])}if(!Q.length)continue;
  for(y=ty;y<mn(H,ty+T);y++)for(x=tx;x<mn(W,tx+T);x++){var d=C.rayo(x+.5,y+.5),f=d[1]*C.F[1]+d[2]*C.F[2],t=mx(10,a/f),tf=b/f,s=1,hit=0,cx=C.c[0],cyy=C.c[1],cz=C.c[2],px,py,pz;
   for(k=0;k<56;k++){px=cx+d[0]*t;py=cyy+d[1]*t;pz=cz+d[2]*t;s=sdL(Q,px,py,pz,kg);if(s<.12){hit=1;break}t+=s*.88;if(t>tf)break}
   if(!hit)continue;if(ag!=null&&py<ag+(o.ola?o.ola(px,pz):0)){mo.push(y*W+x);continue}
   var id=IDP,p=Q[id],e_=.6,n1=sdL(Q,px+e_,py-e_,pz-e_,kg),n2=sdL(Q,px-e_,py-e_,pz+e_,kg),n3=sdL(Q,px-e_,py+e_,pz-e_,kg),n4=sdL(Q,px+e_,py+e_,pz+e_,kg),N=u3([n1-n2-n3+n4,-n1-n2+n3+n4,-n1+n2-n3+n4]),v=p3(N,LL),j=y*W+x;
   var ao=sdL(Q,px+N[0]*8,py+N[1]*8,pz+N[2]*8,kg)/8,som=0;
   if(v>-.15&&o.som!==0){var tt=5;for(k=0;k<9;k++){var S=sdL(P,px+N[0]*2+LL[0]*tt,py+N[1]*2+LL[1]*tt,pz+N[2]*2+LL[2]*tt,kg);if(S<.5){som=1;break}tt+=mx(4,S);if(tt>(o.som||64))break}}
   if(som)v=mn(v,-.02)-.12;if(ao<.62)v-=(.62-ao)*.7;v+=(p.b||0)+(o.b||0);
   var tn=v>.62?4:v>.06?3:v>-.42?2:1,R=p.R||o.R||ROS,RB=p.RB||o.RB,w=p3(N,LR);
   if(p.mt){var u=mtx(p,px,py,pz),m=p.mt(u[0],u[1],u[2],N,v,tn);if(m){if(m.R){R=m.R;RB=m.RB===undefined?RB:m.RB}if(m.t!=null)tn=m.t;if(m.d)tn=cl(tn+m.d,1,5)}}
   if(RB&&v<.02&&w>rb&&ao>.35){R=RB;tn=2}
   if(o.fin){var z_=o.fin(px,py,pz,N,R,tn,p,som,ao);if(z_){R=z_[0];tn=z_[1]}}
   Zb[j]=t*f;Tn[j]=tn;Rr[j]=R;ID[j]=P.indexOf(p);Nz[j]=mx(.08,-(N[0]*d[0]+N[1]*d[1]+N[2]*d[2]))}}
 moda(Tn,Rr,W,H,2);
 /* líneas internas: donde algo tapa a otra cosa. grosor 1, del tono oscuro de su propio material */
 var ln=[],J4=[-1,1,-W,W];for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;if(Tn[i]<0)continue;var bg=0;for(k=0;k<4;k++){var j=i+J4[k];if(Tn[j]<0)continue;var dz=Zb[i]-Zb[j],pa=2.4*sq(1-Nz[i]*Nz[i])/Nz[i]+1.6;if(dz>pa+3&&dz>5)bg=mx(bg,2);else if(dz>pa&&P[ID[i]].g!==P[ID[j]].g)bg=mx(bg,1)}if(bg)ln.push([i,bg])}
 ln.forEach(function(q){Tn[q[0]]=q[1]===2?0:mn(Tn[q[0]],1)});
 var any=0;for(i=0;i<W*H;i++)if(Tn[i]>=0){any=1;break}
 function at_(x,y){x=fl(x);y=fl(y);return x<0||y<0||x>=W||y>=H?-1:y*W+x}
 var g=any?L.f(function(x,y){var z=at_(x,y);return z>=0&&Tn[z]>=0},[mx(0,X0-1),mx(0,Y0-1),X1+1,Y1+1],function(x,y){return Rr[at_(x,y)]},function(x,y){return Tn[at_(x,y)]},{li:o.li==null?0:o.li,so:o.so,lr:o.lr||o.R||ROS,g:o.g}):0;
 return{g:g,Z:Zb,T:Tn,P:P,C:C,mo:mo,ve:function(p,ma){var q=C.pro(p),z=at_(q[0],q[1]);return z>=0&&Tn[z]>=0&&q[2]<Zb[z]+(ma||6)}}}
function mtx(p,x,y,z){if(p.t===0){var a=x-p.c[0],b=y-p.c[1],c=z-p.c[2];return[(a*p.X[0]+b*p.X[1]+c*p.X[2])/p.rx,(a*p.Y[0]+b*p.Y[1]+c*p.Y[2])/p.ry,(a*p.Z[0]+b*p.Z[1]+c*p.Z[2])/p.rz]}var h=((x-p.a[0])*p.d[0]+(y-p.a[1])*p.d[1]+(z-p.a[2])*p.d[2])/p.l2;return[h,x-p.a[0]-p.d[0]*h,z-p.a[2]-p.d[2]*h]}
/* el racimo manda: un pixel rodeado de otra cosa se vuelve de los demás */
function moda(T,R,W,H,v){for(;v--;){var Q=[];for(var y=1;y<H-1;y++)for(var x=1;x<W-1;x++){var i=y*W+x,t=T[i];if(t<0)continue;var ig=0,C=[],k,q;for(k=0;k<8;k++){var j=i+[-1,1,-W,W,-W-1,-W+1,W-1,W+1][k];if(T[j]<0)continue;if(T[j]===t&&R[j]===R[i]){ig++;continue}for(q=0;q<C.length;q++)if(C[q][0]===R[j]&&C[q][1]===T[j])break;if(q===C.length)C.push([R[j],T[j],0]);C[q][2]++}if(ig>=3||!C.length)continue;C.sort(function(a,b){return b[2]-a[2]});if(C[0][2]>ig+1)Q.push([i,C[0][0],C[0][1]])}Q.forEach(function(q){R[q[0]]=q[1];T[q[0]]=q[2]})}}
/* punto de la piel: desde o (mundo) en la dirección d, por fuera */
function sup(P,o,d,Tm){d=u3(d);var T=Tm||170,i;for(i=0;i<26;i++){var s=sdL(P,o[0]+d[0]*T,o[1]+d[1]*T,o[2]+d[2]*T,0);if(s<.15)break;T-=s*.9;if(T<1)break}return s3(o,d,T)}
function normal(P,p){var e=.8;function f(a,b,c){return sdL(P,p[0]+a*e,p[1]+b*e,p[2]+c*e,0)}return u3([f(1,0,0)-f(-1,0,0),f(0,1,0)-f(0,-1,0),f(0,0,1)-f(0,0,-1)])}
function mira(C,p,n){return-(n[0]*(p[0]-C.c[0])+n[1]*(p[1]-C.c[1])+n[2]*(p[2]-C.c[2]))/d3(p,C.c)}
