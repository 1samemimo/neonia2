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
function bulto(L,C,P,o){o=o||{};var W=264,H=232,T=12,i,x,y,k,n=P.length,kg=o.kg==null?3:o.kg,Zb=new Float32Array(W*H),Tn=new Int8Array(W*H).fill(-1),Rr=new Array(W*H),ID=new Int16Array(W*H).fill(-1),Nz=new Float32Array(W*H),E=[],LL=o.luz||LK,LR=o.lreb||LB,rb=o.reb==null?.8:o.reb,ag=o.agua,mo=[];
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
   if(som)v=mn(v,-.02)-.12;if(ao<.62)v-=(.62-ao)*.7;v+=(p.lz||0)+(o.lz||0);
   var tn=v>(o.c4||.76)?4:v>.1?3:v>-.42?2:1,R=p.R||o.R||ROS,RB=p.RB||o.RB,w=p3(N,LR);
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
/* ═════════ 04 · CABEZA ═════════ ancha y aplanada. H={p centro,yw,pi,ro,k,ab boca,sm sonrisa,par[2] párpado,fe[2] párpado de abajo,mx,my mirada,cj[2] ceño,ca cachetes,pa papada,sq aplasta} */
function cabezaP(H,o){o=o||{};var sq_=H.sq||0,M=marco3(H.p,H.yw,H.pi,H.ro,H.k||1),a=H.ab||0,ca=H.ca||0,J=M.sub(0,-7,-20,0,-a*.62,0),R=o.R||ROS,V=o.V||CRE,g=o.g||0,w=1+sq_*.12,h=1-sq_*.16,pa=H.pa||0,px=H.px||0;
 function vi(l){return function(u,v,s,N,vv,t){return v<l+.1*sin(u*5)?{R:V,t:t}:null}}
 var P=[EL(M,0,8*h,-6,53*w,27*h,42,{g:g}),EL(M,0,1,16,47*w,21*h,37,{g:g,k:14}),EL(M,-37*w,-6,8,21+ca*9,18+ca*8,26+ca*8,{g:g,k:14}),EL(M,37*w,-6,8,21+ca*9,18+ca*8,26+ca*8,{g:g,k:14}),
  EL(M,0,-9-a*9,10,42,9+a*9,34,{g:g,k:8}),EL(J,0,-8-a*2,32,43-a*4,12.5,36,{g:g,k:9,mt:vi(-.12)}),EL(M,px,-25-pa-a*10,-4,37,13,24,{g:g,k:13,mt:vi(.35)}),
  EL(M,-39*w,20*h,22,13.5,13,13.5,{g:g,k:7}),EL(M,39*w,20*h,22,13.5,13,13.5,{g:g,k:7})];
 return{P:P,M:M,J:J,H:H,w:w,h:h,R:R,V:V}}
/* pinta la cara sobre la cabeza ya dibujada. F = resultado de bulto (F.g capa) */
function cara(L,F,K,C,o){o=o||{};var M=K.M,H=K.H,P=K.P,g=F.g,R=K.R,a=H.ab||0,O=M.w(0,-3,-2),k=(H.k||1)*C.pro(H.p)[3],B0=cabezaP(asi(H,{ab:0}),{}).P,i,s;
 function pr(p){var q=C.pro(p);return[q[0],q[1]]}
 function su(x,y,z){return sup(P,O,M.d(x,y,z))}
 function an(l,v,Pp){var d=M.d(sin(l*GR)*cos(v*GR),sin(v*GR),cos(l*GR)*cos(v*GR));return sup(Pp||P,O,d)}
 if(o.antes)o.antes(su,an,pr);
 /* manchas de la frente y sonrojo de crayón */
 (o.pecas||[[-14,44,3.4],[4,56,2.4],[24,40,2.8],[-34,52,2.6],[40,58,2.2],[-4,34,1.8]]).forEach(function(q){var p=an(q[0],q[1]),n=normal(P,p),f=mira(C,p,n);if(f<.25)return;var c=pr(p);L.ell(c[0],c[1],q[2]*k,q[2]*k*(.45+.5*f),o.pR||R,o.pt==null?2:o.pt,{en:g})});
 [-1,1].forEach(function(s){var p=an(s*62,-7),n=normal(P,p),f=mira(C,p,n);if(f<.12)return;var c=pr(p),r=8.4*k;L.ell(c[0],c[1],r*mx(.35,f),r*.62,o.cR||BRA,o.ct==null?4:o.ct,{en:g});for(var i=-1;i<2;i++)L.ln([c[0]+(i*4.4+1.6)*k*f,c[1]-3*k,c[0]+(i*4.4-1.6)*k*f,c[1]+3*k],o.cR||BRA,(o.ct==null?4:o.ct)-1,{en:g})});
 (o.bri||[[-30,60,-6,66],[-52,18,-46,6]]).forEach(function(q){var t=[],j;for(j=0;j<=5;j++){var p=an(mz(q[0],q[2],j/5),mz(q[1],q[3],j/5)),c=pr(p);if(mira(C,p,normal(P,p))<.12)continue;t.push(c[0],c[1],(q[4]||1.7)*k*sin(PI*(.12+.76*j/5)))}if(t.length>8)L.f(tubT(t).te,tubT(t).bb,R,o.bt==null?5:o.bt,{en:g})});
 /* boca */
 var sm=H.sm==null?1:H.sm,N=30,up=[],dn=[],W_=H.an||74,U=[],bz=H.bz||0;
 for(i=0;i<=N;i++){var u=i/N*2-1,l=u*W_,q=ab(u),y=-15+sm*(17*Math.pow(q,3)-2*(1-q*q))+bz*sin(u*3),y2=y-3*a*0,p1=an(l,y+a*5*(1-q*q*q),B0),p2=an(l,y-1.2,B0),j=M.l(p2),m=marcoE([0,0,0],[1,0,0],[0,1,0],[0,0,1],1);
  /* labio de abajo: gira con la quijada */var jx=j[0],jy=j[1]+7,jz=j[2]+20,t=-a*.62*(1-Math.pow(q,5)),cy=cos(t),sy=sin(t),p2b=M.w(jx,-7+jy*cy+jz*sy,-20-jy*sy+jz*cy);
  var n=normal(B0,p1),f=mira(C,p1,n);if(f<-.02)continue;up.push(pr(p1));dn.push(pr(p2b));U.push(u)}
 var pu=[],mo;for(i=0;i<up.length;i++)pu.push(up[i][0],up[i][1]);mo=pu.slice();for(i=dn.length-1;i>=0;i--)mo.push(dn[i][0],dn[i][1]+1);
 function en(A,t){t=cl(t,0,1)*(A.length-1);var i=mn(A.length-2,fl(t));return[mz(A[i][0],A[i+1][0],t-i),mz(A[i][1],A[i+1][1],t-i)]}
 var bo=0,BC=o.bR||BOC;if(up.length>3){
  if(a>.05){bo=L.poly(mo,BC,function(x,y){return 1},{en:g});
   /* garganta y lengua */
   var c0=en(up,.5),c1=en(dn,.5),x0=(c0[0]+c1[0])/2,al=c1[1]-c0[1],an_=ab(en(up,.86)[0]-en(up,.14)[0]);
   var mk=enP(mo),bb=cj(mo);function dent(f){return function(x,y){return mk(x,y)&&f(x,y)}}
   L.f(dent(function(x,y){var u=(x-x0)/(an_*.36),v=(y-(c0[1]+al*.42))/(al*.36);return u*u+v*v<1}),bb,BC,0,{en:g});
   if(al>7){var lx=x0+(H.lx||0),ly=c1[1]-al*.06-(H.ls||0),lr=an_*.27,lh=al*.36;L.f(dent(function(x,y){var u=(x-lx)/lr,v=(y-ly)/lh;return u*u+v*v<1}),bb,BC,function(x,y){var v=(y-ly)/lh;return v<-.45||x<lx-lr*.5&&v<0?4:3},{en:g});L.ln([lx+1,ly-lh*.6,lx,ly+2],BC,2,{en:g})}
   if(o.luzB)o.luzB(L,g,mk,bb,x0,c0,c1,an_,al)}
  /* dientitos: chiquitos, parejos y con uno chueco */
  var nd=o.nd||17;for(i=0;i<nd;i++){var t0=(i+.12)/nd,t1=(i+.88)/nd;[[up,1,1],[dn,-1,a>.1?1:0]].forEach(function(z,zi){if(!z[2])return;var A1=en(z[0],t0),B1=en(z[0],t1),w=Math.hypot(B1[0]-A1[0],B1[1]-A1[1]);if(w<1.6)return;var h=(zi?3:3.8)*k*(.8+hh(i,zi,8)*.5)*(i===nd-5&&!zi?1.5:1)*mn(1,w/3.2)*(a>.05?1:.72),mxh=ab(en(dn,(t0+t1)/2)[1]-en(up,(t0+t1)/2)[1]);if(a>.05)h=mn(h,mxh*.48);if(h<1)return;var mxx=(A1[0]+B1[0])/2,myy=(A1[1]+B1[1])/2+z[1]*h;L.poly([A1[0],A1[1]-z[1],B1[0],B1[1]-z[1],B1[0]-w*.12,mz(B1[1],myy,.7),mxx,myy,A1[0]+w*.12,mz(A1[1],myy,.7)],BLA,zi?2:3,{en:g})})}
  /* labio: línea que manda, y comisura con cachete encima */
  L.ln(pu,R,0,{en:g});if(a>.05){var pd=[];dn.forEach(function(q){pd.push(q[0],q[1]+1)});L.ln(pd,R,0,{en:g});L.ln(pd.map(function(v,i){return i%2?v+1:v}),K.V,4,{en:g})}
  [0,1].forEach(function(e){var q=en(up,e?.99:.01),z=e?1:-1;if(e&&U[U.length-1]<.93||!e&&U[0]>-.93)return;L.ln([q[0]-z*3*k,q[1]-2.4*k,q[0]+z*1.5*k,q[1]-2.8*k,q[0]+z*2.4*k,q[1]+1.6*k],R,1,{en:g,sp:1})})}
 /* narinas */
 [-1,1].forEach(function(s){var p=an(s*11,12),n=normal(P,p);if(mira(C,p,n)<.15)return;var c=pr(p);L.ell(c[0],c[1],1.7*k,1.1*k,R,1,{en:g});L.pt(c[0],c[1]-1.6*k,R,4,{en:g})});
 [-1,1].forEach(function(s){ojo(L,g,K,C,s,o)});
 return{an:an,su:su,pr:pr,up:up,dn:dn,k:k,en:en,M:M,P:P}}
/* ojo: disco en su propio plano, así gira con la cabeza sin deformarse de más */
function ojo(L,g,K,C,s,o){var M=K.M,H=K.H,i=s<0?0:1,d=u3([s*.55,.16+(o.oy||0),.8]),D=M.d(d[0],d[1],d[2]),e1=u3(x3(M.Y,D)),e2=x3(D,e1),kk=H.k||1,c=M.w(s*39*K.w+d[0]*11,20.5*K.h+d[1]*11,22+d[2]*11),r=(o.or||11.6)*kk,f=mira(C,c,D);if(f<.1)return;
 var pr=function(a,b){var q=C.pro(s3(s3(c,e1,a*r),e2,b*r));return[q[0],q[1]]};
 function disco(cx,cy,rx,ry,R,t,n){var p=[];n=n||26;for(var j=0;j<n;j++){var q=pr(cx+cos(j/n*TAU)*rx,cy+sin(j/n*TAU)*ry);p.push(q[0],q[1])}return[p,R,t]}
 var OJ=o.OJ||OJO,BL=o.BL||BLA,R=K.R,par=H.par?H.par[i]:.1,fe=H.fe?H.fe[i]:0,cj_=(H.cj?H.cj[i]:0)*s,z=disco(0,0,1.12,1.12,OJ,0);L.poly(z[0],R,0,{en:g});z=disco(0,0,1,1);
 if(par<.97){var W=L.poly(z[0],BL,3,{en:g,g:++L.n});/* sombra del párpado sobre el blanco */
  var te=enP(z[0]),bb=cj(z[0]);function q2(R_,t_,cx,cy,rx,ry,t2){var e=disco(cx,cy,rx,ry)[0],ti=enP(e);L.f(function(x,y){return te(x,y)&&ti(x,y)},cj(e),R_,t2||t_,{en:g})}
  L.f(function(x,y){var q=pr(0,.52-par*.6);return te(x,y)&&y<q[1]},bb,BL,2,{en:g});
  var pi_=(H.pin&&H.pin[i])||0,mx_=H.mx*.34,my_=H.my*.3,ir=.74+(o.ir||0);q2(OJ,1,mx_,my_,ir,ir);q2(OJ,2,mx_,my_,ir*.88,ir*.88);q2(OJ,3,mx_,my_-ir*.34,ir*.72,ir*.5);if(o.glow)q2(OJ,4,mx_,my_-ir*.42,ir*.5,ir*.3);var pu=ir*(.56-pi_*.3);q2(OJ,0,mx_,my_+.02,pu,pu);
  var h1=pr(mx_-.3,my_+.36),h2=pr(mx_+.32,my_-.3);L.ell(h1[0],h1[1],mx(1.3,2.9*kk*(.5+.5*f)),2.6*kk,OJ,5,{en:g});L.ell(h2[0],h2[1],1.4*kk,1.3*kk,OJ,4,{en:g})}
 /* párpados: la piel baja con curva y ceño */
 var n=12,j,A1=[],y0=1.08-par*2.02,ce=cj_*.42;for(j=0;j<=n;j++){var x=-1.16+2.32*j/n,yy=y0+ce*x*-1+(1-x*x)*(par>.8?-.34*(par-.8)*5+.2*(1-(par-.8)*5):.2),q=pr(x,yy);A1.push(q[0],q[1])}
 var top=A1.slice();for(j=n;j>=0;j--){var x=-1.16+2.32*j/n,q=pr(x,mx(sq(mx(0,1.36-x*x)),0)+.02);top.push(q[0],q[1])}
 var z0=disco(0,0,1.13,1.13)[0],tz=enP(z0),tt=enP(top);L.f(function(x,y){return tz(x,y)&&tt(x,y)},cj(z0),R,function(x,y){var q=pr(-.2,.9);return y<q[1]+2.4*kk&&x<q[0]+6*kk?4:3},{en:g});
 A1=dentro(A1);L.ln(A1,R,0,{en:g});if(par>.3)L.ln(A1.map(function(v,j){return j%2?v+1:v}),R,0,{en:g});
 if(fe>0){var B1=[];for(j=0;j<=n;j++){var x=-1.16+2.32*j/n,q=pr(x,-1.14+fe*.72+(1-x*x)*.3*fe);B1.push(q[0],q[1])}var bo=B1.slice();for(j=n;j>=0;j--){var q=pr(-1.2+2.4*j/n,-1.5);bo.push(q[0],q[1])}var tb=enP(bo);L.f(function(x,y){return tz(x,y)&&tb(x,y)},cj(z0),R,3,{en:g});B1=dentro(B1);L.ln(B1,R,1,{en:g})}
 function dentro(P){var o=[];for(var j=0;j<P.length;j+=2)if(tz(P[j],P[j+1]))o.push(P[j],P[j+1]);return o.length>3?o:P.slice(0,2)}}
/* ═════════ 05 · BRANQUIAS ═════════ pluma: tallo que adelgaza y barbas gruesas a los dos lados. q=[x,y,…] de la raíz a la punta */
function branquia(L,q,r,fl_,R,o){o=o||{};var T=ruta(q,8),paso=o.pa||6.6,n=mx(4,fl(T.L/paso)),B=[],i,s;for(i=1;i<=n;i++){var u=i/n;[-1,1].forEach(function(z){var e=T.at(mn(1,u-.02+(z<0?0:.4/n))),pf=Math.pow(sin(PI*(.16+.72*Math.pow(u,.85))),.8)*(1-.25*u),l=fl_*pf*(.86+hh(i,z+3,o.se||1)*.3)*(o['l'+(z<0?0:1)]||1),a=at(e[3],e[2])+z*((o.ang||62)-22*u)*GR+(o.vi||0)*sin((o.ph||0)-u*5+z)*.1,x1=e[0]+cos(a)*l*.55,y1=e[1]+sin(a)*l*.55,b=a-z*.38+(o.cae||0)*(cos(a)>0?1:-1)*.3;B.push([z,u,[e[0],e[1],o.g||1.7,x1,y1,(o.g||1.7)*.95,x1+cos(b)*l*.5,y1+sin(b)*l*.5+(o.cae||0)*2,.5]])})}
 /* la punta termina en barba */var e=T.at(1);B.push([1,1,[e[0],e[1],1.8,e[0]+e[2]*fl_*.34,e[1]+e[3]*fl_*.34,.6]]);
 var g=++L.n,to=o.t||0;B.forEach(function(b){var p=b[2].slice();for(var j=2;j<p.length;j+=3)p[j]+=.95;L.tubo(p,R,1,{g:g,li:0,lr:o.lr||R,D:3})});
 var lu=o.lu==null?-1:o.lu;B.forEach(function(b,i){L.tubo(b[2],R,function(x,y,A){var c=(b[0]===lu?3:2)+to;return A.u>.62?mn(5,c+1):c},{en:g,D:3})});
 var S=[];for(i=0;i<=8;i++){var e=T.at(i/8);S.push(e[0],e[1],r*(1-.66*i/8))}L.tubo(S,R,luzT(.1,4+to>5?5:4+to,3+to,2),{li:1,g:g,D:3});
 if(o.punta)B.forEach(function(b){if(b[1]>.35){var p=b[2],m=p.length;L.pt(p[m-3],p[m-2],o.punta,3,{en:g});L.pt(p[m-3],p[m-2]-1,o.punta,3,{en:g})}});return g}
/* ═════════ 06 · CUERPO ═════════ */
function brazoP(a,e,m,r,g,o){o=o||{};return[CO(a,e,r[0],r[1],asi({g:g,k:9},o)),CO(e,m,r[1]*1.02,r[2],asi({g:g,k:7},o))]}
/* mano gordita de cuatro dedos sin garras. M en la muñeca: Z hacia los dedos, Y el dorso. d={c:[4] cuánto se dobla cada dedo, ab apertura} */
function manoP(M,k,g,d,o){o=o||{};d=d||{};var P=[EL(M,0,0,6*k,9.6*k,5.6*k,9.4*k,asi({g:g,k:6},o))],c=d.c||[.5,.5,.5,.5],ab_=d.ab==null?1:d.ab,i,yema=o.yema===undefined?function(h){return h>.45?{R:o.Y||BRA}:null}:o.yema;for(i=0;i<4;i++){var x=(i-1.5)*5*k,a=(i-1.5)*.36*ab_+(d.ld||0),q=c[i],l=(i===0||i===3?10.5:13)*k*(d.l||1),p0=M.w(x,0,12*k),d1=M.d(sin(a)*cos(q),-sin(q),cos(a)*cos(q)),p1=s3(p0,d1,l),q2=q*1.9+.1,d2=M.d(sin(a)*cos(q2),-sin(q2),cos(a)*cos(q2)),p2=s3(p1,d2,l*.8);P.push(CO(p0,p1,3.9*k,3.5*k,asi(o,{g:g+i+1,k:4})),CO(p1,p2,3.5*k,4.3*k,asi(o,{g:g+i+1,k:4,mt:yema})))}return P}
/* aleta: membrana a los lados de la cola. S puntos 3D, h(u) alto, dir(i) hacia dónde sale */
function aleta(L,C,S,h,dir,R,o){o=o||{};var q=sp([].concat.apply([],S),3,0,6),n=q.length/3,T=[],B_=[],i;for(i=0;i<n;i++){var u=i/(n-1),p=[q[i*3],q[i*3+1],q[i*3+2]],d=dir(u),a=C.pro(p),b=C.pro(s3(p,d,h(u)));T.push(b[0],b[1]);B_.push(a[0],a[1])}
 return malla(L,T,B_,function(e,v){var u=e/(n-1),ry=md(e*(o.nr||.62)+v*1.4,3);if(v<.13)return[R,4];return[R,ry<.62&&v<.8?2:v<.5?3:(o.os||2)+(v<.72?1:0)]},{li:0,so:o.so,sb:o.sb})}
function colaP(S,r,g,o){var q=sp([].concat.apply([],S.map(function(p,i){return[p[0],p[1],p[2],r[i]]})),4,0,2),n=q.length/4,P=[],i;for(i=0;i<n-1;i++)P.push(CO([q[i*4],q[i*4+1],q[i*4+2]],[q[i*4+4],q[i*4+5],q[i*4+6]],q[i*4+3],q[i*4+7],asi({g:g,k:5},o)));return P}
/* ═════════ 07 · CHINAMPA Y MAQUETA ═════════ */
function flor(L,x,y,r,R,o){o=o||{};var n=o.n||8,p=[],i,g;for(i=0;i<n*2;i++){var a=i/(n*2)*TAU+(o.a||0),k=i%2?r*.72:r;p.push(x+cos(a)*k,y+sin(a)*k*(o.ap||.9))}g=L.cur(p,R,function(X,Y){return Y>y+r*.42?1:X<x+r*.2&&Y<y-r*.05?3:2},{li:o.li||0,D:2});if(r>3.4){L.ell(x-r*.08,y-r*.1,r*.46,r*.4,o.C||R,o.ct==null?4:o.ct,{en:g});L.pt(x-r*.1,y,o.C||R,o.ct==null?2:mx(0,o.ct-2),{en:g})}return g}
function hoja(L,x,y,a,l,w,R,t){var c=cos(a),s=sin(a);L.cur([x,y,x+c*l*.5-s*w,y+s*l*.5+c*w,x+c*l,y+s*l,x+c*l*.5+s*w,y+s*l*.5-c*w],R,function(X,Y){return(X-x)*-s+(Y-y)*c<0?t+1:t},{li:0,D:3})}
function pasto(L,x,y,n,h,ph,R){for(var i=0;i<n;i++){var X=x+(i-(n-1)/2)*3,l=h*(.7+hh(i,rd(x),4)*.5),v=(i-(n-1)/2)*.9+sin(ph+i*.8)*1.2;L.poly([X-1.4,y+1,X+v,y-l,X+1.6,y+1],R||CHI,i%2?3:4,{li:0})}}
/* ahuejote: el árbol flaco de Xochimilco, en chiquito */
function ahuejote(L,x,y,h,ve,o){o=o||{};var w=o.w||mx(2.6,h*.1),i,n=7,p=[];function ej(u){return x+ve*u*u}for(i=0;i<=n;i++){var u=i/n,z=.16+u*.84,a=w*Math.pow(sin(PI*(.12+.8*Math.pow(u,.8))),.6)*(1.08-.3*u);p.push(ej(z)-a*(i%2?1.12:.8),y-h*z);}
 var r=[];for(i=0;i<=7;i++){var u=1-i/7,z=.16+u*.84,a=w*Math.pow(sin(PI*(.12+.8*Math.pow(u,.8))),.6)*(1.08-.3*u);r.push(ej(z-.03)+a*(i%2?.8:1.15),y-h*(z-.03))}
 L.tubo([x,y,1.6,ej(.3),y-h*.3,1.1],TIE,2,{li:0});return L.cur(p.concat(r),o.R||CHI,function(X,Y){var u=(y-Y)/h,v=(X-ej(cl(u,0,1)))/w+(md(Y+X*.8,9)<4?.3:-.15);return v<-.3?4:v<.45?3:2},{li:0,D:4})}
function casita(L,x,y,k,o){o=o||{};var w=9*k,h=8*k;L.rec(rd(x-w),rd(y-h),rd(w*2),rd(h),o.R||BLA,function(X){return X<x-w+w*.7?3:2},{li:0});L.rec(rd(x-w*.55),rd(y-h*.72),rd(w*.42),rd(h*.42),FLO,o.ap?1:4,{li:0});L.rec(rd(x+w*.25),rd(y-h*.7),rd(w*.42),rd(h*.7),TIE,2,{li:0});L.poly([x-w*1.3,y-h,x-w*.5,y-h*1.85,x+w*.7,y-h*1.85,x+w*1.35,y-h],BRA,function(X,Y){return md(X+Y*.4,4)<1.2?2:Y<y-h*1.5?4:3},{li:0})}
function vela(L,x,y,h,R,ph,o){o=o||{};x=rd(x);y=rd(y);L.rec(x-1,y-h,3,h,BLA,3,{li:0});for(var i=0;i<h;i+=3)L.rec(x-1,y-h+i,3,1,R,3,{on:1});var f=[0,1,0,-1][md(rd(ph),4)];if(!o.ap){L.cur([x-1.6,y-h-1.5,x+.4+f*.5,y-h-7.6,x+2.6,y-h-1.8,x+.5,y-h+.4],FLO,3,{li:0,D:3});L.rec(x,y-h-3,1,2,FLO,4,{on:1})}}
/* ═════════ 08 · AGUA ═════════ */
function charco(L,C,q,w,o){o=o||{};var c=C.pro([q.x,0,q.z||0]),a=C.pro([q.x,0,(q.z||0)-q.rz]),b=C.pro([q.x,0,(q.z||0)+q.rz]),cy=(a[1]+b[1])/2,ry=mx(3,(b[1]-a[1])/2),rx=q.rx*c[3],cx=c[0],R=o.R||AGU,f=w/TAU;
 L.f(function(x,y){var u=(x-cx)/rx,v=(y-cy)/ry,an=at(v,u),d=sq(u*u+v*v),b=1+.035*sin(an*5+w)+.03*sin(an*9-w*2+1);A.d=d/b;A.an=an;A.vv=v;return d<=b},[mx(3,cx-rx*1.08),cy-ry*1.1,mn(261,cx+rx*1.08),mn(229,cy+ry*1.1)],R,function(x,y,A){var d=A.d;if(d>.93)return hh(fl(A.an*9),3,1)<.7?4:3;if(d>.84)return 2;var e=md(d*3.2-f,1);if(e<.13&&hh(fl(A.an*6+d*3),5,fl(d*3.2-f+9))<.62)return A.vv>.1?4:3;return d>.6?2:1},{li:0});return{cx:cx,cy:cy,rx:rx,ry:ry}}
/* espuma donde la piel entra al agua, más su reflejo roto */
function espuma(L,F,f,o){o=o||{};var W=264,H=232,R=o.R||AGU,RR=o.RR||ROB,i,k;if(MG)return;F.mo.forEach(function(i){var x=i%W;if(F.T[i-W]>=0){for(k=2;k<(o.re||9);k++){var j=i+k*W,y=fl(j/W);if(y<228&&L.r[j]===R&&md(y+rd(sin(x*.21+f*1.05)*1.2),3)!==0){L.r[j]=RR;L.t[j]=k<4?1:2}}}});
 F.mo.forEach(function(i){var x=i%W;if(F.T[i-W]>=0||F.T[i-1]>=0||F.T[i+1]>=0){L.r[i]=R;L.t[i]=5;L.l[i]=-3;if(i+W<W*H&&L.r[i+W]===R||L.r[i+W]===RR){L.r[i+W]=R;L.t[i+W]=hh(fl((x+f)/3),7,2)<.6?4:3}}})}
/* chorro con memoria: cada punto salió de donde estaba la pieza hace k cuadros y desde entonces cae. an(k)→[x,y] */
function chorro(L,an,o){o=o||{};var n=o.n||6,g=o.g||2.3,q=[],k,py=o.piso||214,fin=0,r=o.r||2.2,R=o.R||AGU;for(k=0;k<=n;k+=.5){var a=an(k),x=a[0]+(o.vx||0)*k,y=a[1]+(o.vy||0)*k+.5*g*k*k;if(y>py){y=py;fin=1}q.push(x,y,r*(1-.45*k/n)*(1+.22*sin(k*3.1-(o.ph||0))));if(fin)break}if(q.length<6)return;
 var T=tubT(q,4);L.f(function(x,y){if(!T.te(x,y))return false;return A.u<(o.ro||.62)||md(A.s-(o.ph||0)*(o.v||6)/TAU*2,9)<5.4},T.bb,R,function(x,y,A){return A.w*(o.es||1)>.25?4:A.w*(o.es||1)>-.4?3:2},{li:o.li==null?1:o.li,sb:o.sb});
 if(fin)salpica(L,q[q.length-3],py,o.sr||3,o.ph||0,R)}
function salpica(L,x,y,r,ph,R){R=R||AGU;L.ell(x,y,r*1.5,r*.5,R,5,{fx:1,li:-1});for(var i=0;i<3;i++){var u=md(ph/TAU+i/3,1),s=i%2?1:-1;L.ell(x+s*(2+u*r*1.6),y-sin(u*PI)*r*1.9,1.3,1.3,R,4,{fx:1,li:-1})}}
/* gotas que brincan. t 0..1 */
function gotas(L,x,y,n,r,t,se,a0,a1,R,gv){for(var i=0;i<n;i++){var a=mz(a0==null?-PI*.95:a0,a1==null?-PI*.05:a1,(i+hh(i,se,1))/n),v=r*(.55+hh(i,se,2)*.6),X=x+cos(a)*v*t,Y=y+sin(a)*v*t*1.15+t*t*(gv==null?r*.9:gv),q=(1+hh(i,se,3)*1.9)*(1.15-t*.8);if(X<5||X>258||Y<5||Y>227||q<.7)continue;var a2=at(sin(a)*v*1.15+2*t*(gv==null?r*.9:gv),cos(a)*v);L.tubo([X,Y,q,X-cos(a2)*q*2.6,Y-sin(a2)*q*2.6,.4],R||AGU,function(x,y,A){return A.w<0?5:4},{li:1,v:1})}}
/* corona de agua: lengüetas que suben y se doblan. t 0..1 */
function corona(L,x,y,w,h,t,se,o){o=o||{};var n=o.n||9,R=o.R||AGU,i,al=sin(PI*mn(1,.12+t*.9));for(i=0;i<n;i++){var u=(i+.5)/n*2-1,X=x+u*w*(.55+.45*t),z=h*al*(1-.55*u*u)*(.62+hh(i,se,1)*.6),in_=u*(8+18*t)*(w/60),b=(5.5-ab(u)*2)*(w/60)*(1.15-t*.5);if(z<3)continue;L.tubo([X,y+2,b*1.3,X+in_*.35,y-z*.6,b*.8,X+in_*1.2,y-z,b*.4,X+in_*1.9,y-z*(.96-t*.25),.6],R,function(x,y,A){return A.w*(u<0?1:1)<-.3?5:A.w<.3?4:3},{li:2,g:o.g,D:4,sb:o.sb})}}
/* burbuja */
function burbuja(L,x,y,r,R,o){R=R||AGU;o=o||{};if(x-r<4||x+r>259||y-r<4||y+r>227)return;L.f(function(X,Y){var d=Math.hypot(X-x,Y-y);return d<=r&&d>r-mx(1.05,r*.16)},[x-r-1,y-r-1,x+r+1,y+r+1],R,function(X,Y){return X<x&&Y<y?5:4},{fx:1,li:-1});if(r>2.6){L.ell(x-r*.4,y-r*.42,mx(.8,r*.2),mx(.8,r*.2),R,5,{fx:1,li:-1})}if(r>6)L.ln([x+r*.2,y+r*.66,x+r*.5,y+r*.5,x+r*.66,y+r*.2],R,4,{fx:1,sp:1})}
/* ═════════ 09 · TRAJINERA DE JUGUETE ═════════ T={x,y,z,ro,yw,k}. Primero el fondo con su arco; el costado va encima de la barbilla */
function trajM(T){return marco3([T.x,T.y||0,T.z],T.yw||0,0,T.ro||0,T.k||1)}
function trajPt(C,M){return function(p){var o=[];for(var i=0;i<p.length;i+=3){var q=C.pro(M.w(p[i],p[i+1],p[i+2]));o.push(q[0],q[1])}return o}}
var TL=-90,TR=92,TH=23;
function trajAtras(L,C,T,o){o=o||{};var M=trajM(T),Q=trajPt(C,M),zf=-22,zc=22;
 L.poly(Q([TL,TH,zf,TR-8,TH,zf,TR,TH+4,0,TR-6,TH,zc,TL,TH,zc,TL-5,TH+2,0]),TIE,function(x,y){return md(x,11)<1?1:2},{li:0});
 /* arco de flores, medio volteado hacia nosotros */
 if(o.arco!==0){var A2=M.sub(74,TH-3,-4,-.38+(T.ay||0),0,T.ar||0,1),K=trajPt(C,A2),S=function(p){var q=[];for(var i=0;i<p.length;i+=2)q.push(p[i],p[i+1],0);return K(q)},e=[],i,I=[];
  for(i=0;i<=12;i++){var a=PI-i/12*PI;e.push(cos(a)*21,27+sin(a)*17);I.push(cos(PI-a)*13.5,24+sin(PI-a)*11)}
  var ex=enP(S([].concat([-13.5,-2],I.slice().reverse().reduce(function(r,v,i,A){if(i%2===0)r.push(A[i+1],v);return r},[]),[13.5,-2])));
  var g,ep=enP(S([-21,0].concat(e,[21,0])));g=L.f(function(x,y){return ep(x,y)&&!ex(x,y)},cj(S([-24,-2,24,-2,24,48,-24,48])),FLO,3,{li:0});
  /* tablero con rayos pintados y corona de pompones */
  for(i=0;i<9;i++){var a=PI*(.06+i*.11),q=S([cos(a)*14.4,25+sin(a)*11.6,cos(a)*19.4,27+sin(a)*15.6]);L.ln(q,i%2?BRA:AZT,3,{en:g,g:2})}
  [-1,1].forEach(function(s){for(var j=0;j<3;j++){var q=S([s*17.4,5+j*8]);L.rec(rd(q[0]-2),rd(q[1]-2),4,4,j%2?AZT:BRA,3,{en:g})}});
  for(i=0;i<=8;i++){var a=PI-i/8*PI,q=S([cos(a)*21,28+sin(a)*18]);flor(L,q[0],q[1],3.5+(i===4?1.6:0),i%3===0?BRA:i%3===1?FLO:BLA,{n:5,C:FLO,ct:i%3===1?4:3})}
  [-1,1].forEach(function(s){var q=S([s*21,12]);flor(L,q[0],q[1],3.2,s<0?FLO:BRA,{n:5})})}
 /* sillitas */
 (o.sillas||[[-62],[-44]]).forEach(function(s,i){var q=Q([s[0],TH,-8]),x=rd(q[0]),y=rd(q[1]);L.rec(x-3,y-11,7,7,i%2?AZT:FLO,3,{li:0});L.rec(x-3,y-4,2,5,i%2?AZT:FLO,2,{li:0});L.rec(x+2,y-4,2,5,i%2?AZT:FLO,2,{li:0})});return M}
function trajFrente(L,C,T,o){o=o||{};var M=trajM(T),Q=trajPt(C,M),z=22,g,i,yb=-3;
 /* casco en tres franjas */
 g=L.poly(Q([TL-6,TH+3,z*.6,TL,TH,z,TR-6,TH,z,TR+1,TH+5,z*.5,TR-8,yb,z*.8,TL+10,yb,z*.8]),AZT,2,{li:0,so:o.so});
 L.poly(Q([TL-6,TH+4,z,TR+3,TH+4,z,TR+3,TH-3,z,TL-6,TH-3,z]),FLO,function(x,y){return 3},{en:g});
 L.poly(Q([TL-6,TH-3.4,z,TR+3,TH-3.4,z,TR+3,TH-6,z,TL-6,TH-6,z]),FLO,1,{en:g});
 L.poly(Q([TL-6,TH-6,z,TR+3,TH-6,z,TR+3,TH-17,z,TL-6,TH-17,z]),BRA,2,{en:g});
 for(i=0;i<13;i++){var X=TL+4+i*14.6,q=Q([X-6,TH-11.4,z,X,TH-6.4,z,X+6,TH-11.4,z,X,TH-16.4,z]);L.poly(q,i%2?FLO:AGU,i%2?3:3,{en:g});q=Q([X,TH-11.4,z]);L.rec(rd(q[0])-1,rd(q[1])-1,3,2,i%2?BRA:BLA,3,{en:g})}
 L.poly(Q([TL-6,TH-17,z,TR+3,TH-17,z,TR+3,TH-19,z,TL-6,TH-19,z]),AZT,4,{en:g});
 /* costillas de sombra hacia la popa */var r=Q([TL-8,TH+4,z,TL+22,TH+4,z,TL+30,yb,z,TL-8,yb,z]);L.tonoP(r,-1,{en:g,mi:1});
 return g}
/* ═════════ 10 · FASE 1 · BUENOS DÍAS, EMBARCADERO ═════════ */
var C1=camara(56,560,.03,560,200);
/* H(k) = la pose hace k cuadros. Todo lo blando lee el pasado: cola, branquias, papada, flores, chorros */
function base1(w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8);return{w:w,
 cz:{p:[0+c*.5,58+b*1.6,34],yw:.4,pi:.02+c*.012,ro:.07+d*.012,k:1.14,ab:.3+mx(0,b)*.08,sm:1,par:[.42,.4],fe:[.16,.16],mx:.35,my:-.1,cj:[-.35,-.35],ca:0,pa:0,sq:.18-b*.06,lx:0},
 cu:[0,b*1.4,0],br:b,co:[-82,0,-60, -110,44,-58, -118,104,-54, -100,156,-50, -62,176,-46, -38,156,-42],
 bI:{e:[-86,20,52],m:[-60,29,92],yw:.2,pi:-1.0,ro:.12,c:[.25,.2,.25,.35],ab:1},bD:{e:[88,18,54],m:[64,27,94],yw:-.15,pi:-1.05,ro:-.12,c:[.2,.25,.2,.3],ab:1},
 bq:{al:[0,0,0],ab:1,vi:0},tr:{x:4,y:0+b*.8,z:70,ro:.012*c,yw:0},pl:0,niv:0}}
var D1={};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
var CIC={idle:1,run:1,tired:1};
function hist(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,mn(i,n-1),n))}return function(k){var x=f-(k||0),i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)}}
function pt3(a,i){return[a[i*3],a[i*3+1],a[i*3+2]]}
/* cola con retraso hacia la punta */
function colaH(H,n,lg,off){var S=[],i;for(i=0;i<n;i++){var E=H(i*lg);S.push(s3(pt3(E.co,i),i<2&&off?off:[0,0,0]))}return S}
/* branquias: tres por lado, salen de atrás de la quijada. La raíz va con la cabeza de hoy; la dirección, con la de hace uno o dos cuadros */
function branquias(L,C,H,lado,o){o=o||{};var K=marcoCz(H(0).cz),lg=o.lg||1.1,A_=o.A||[[62,-6,30],[33,-4,38],[4,-2,32]],R=o.R||BRA,n=o.n||5,q0=o.q0||1;(o.or||[0,1,2]).forEach(function(i){var a=A_[i],q=[],j,s=lado,ra=[s*(43-i*2),12-i*9,-16+i*3],bq=H(0).bq,sg=lado<0?0:1;for(j=0;j<=n;j++){var u=j/n,E=H(u*2*lg),M=marcoCz(E.cz),b=E.bq,l=a[2]*(b.l||1)*(o.k||1),ang=(a[0]+(b.al[i]||0)+(b['a'+sg]||0))*b.ab*GR,cu=(o.cu==null?.7:o.cu)*(b.cu==null?1:b.cu),aa=ang+cu*u*u*(1.15-i*.45)-(b.cae||0)*u*1.1+sin((E.w||0)*(1)-u*2.2+i*1.3+s)*.07*(1+b.vi),r=ra;
   /* se integra a pasos para que haga curva */if(j===0){q.push(r.slice())}else{var p=q[j-1],dl=l/n;q.push([p[0]+s*cos(aa)*dl,p[1]+sin(aa)*dl,p[2]+(a[1]/n)*(o.pr==null?1:o.pr)-1])}}
  var pts=[];for(j=0;j<=n;j++){var M=marcoCz(H(j/n*2*lg).cz),M0=j===0?K:M,p=C.pro(M0.w(q[j][0],q[j][1],q[j][2]));pts.push(p[0],p[1])}
  branquia(L,pts,(o.r||3.6)*(1-i*.08),(o.fl||17)*(1-i*.06),R,{se:i+3+(s>0?5:0),ph:H(0).w,vi:1+(bq.vi||0),t:(o.t||0)+(o.at&&s>0?-0:0),lu:s<0?1:-1,punta:o.punta,cae:(bq.cae||0)*.6,g:o.g,pa:o.pa,ang:o.ang,lr:o.lr})})}
function marcoCz(c){return marco3(c.p,c.yw,c.pi,c.ro,c.k)}
function cuerpo1(L,E,H,f){var C=C1,w=E.w,cz=E.cz,cu=E.cu,E2=H(1.3),M=marcoCz(cz),i,ag=E.niv;
 var PZ=charco(L,C,{x:-4,z:24,rx:114,rz:128},w,{});
 /* cola */
 var S=colaH(H,6,.55,cu),rr=[17,15,12.5,10,7,3.4],F0;
 function dirC(sg){return function(u){var i=mn(4,fl(u*5)),a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,0]}}
 if(E.cola!==0){aleta(L,C,S,function(u){return u<.12?u*60:mn(15,7+u*22)*(u>.8?1-(u-.8)*2.2:1)},dirC(1),BRA,{sb:0});aleta(L,C,S,function(u){return u<.2?u*30:mn(14,6+u*14)*(u>.8?1-(u-.8)*2:1)},dirC(-1),BRA,{os:2});
  F0=bulto(L,C,colaP(S,rr,0,{mt:null}),{RB:ROB,agua:ag});espuma(L,F0,f)}
 gotea1(L,C,H,w,ag);
 /* lomo con chinampa */
 var lo=[cu[0],cu[1]+E2.cu[1]*.3,cu[2]],by=E.br||0,MT=marco3(s3([-26,80,-46],lo),.25,0,.1,1),P=[EL(MT,0,0,0,54,46+by,46,{g:0}),EL(MT,34,-20,34,48,36+by*.6,36,{g:0,k:16}),EL(MT,-48,-52,-14,42,44,36,{g:0,k:16})];
 var F1=bulto(L,C,P,{RB:ROB,agua:ag});espuma(L,F1,f);
 chinampa1(L,C,MT,H,w,F1);
 var bl={n:5};branquias(L,C,H,1,{t:-1,k:1.3,A:[[60,-8,44],[34,-8,48],[4,-4,42]]});
 var TM=trajAtras(L,C,H(.6).tr,{arco:1});
 branquias(L,C,H,-1,{A:[[70,-4,50],[38,-4,58],[6,0,46]]});
 [["I",-1],["D",1]].forEach(function(z){var b=E["b"+z[0]],s=z[1];bulto(L,C,[CO(s3([s*44-4,34,16],cu),b.e,15,11.4,{g:0})],{RB:ROB,agua:ag})});
 var K=cabezaP(asi(cz,{pa:(cz.pa||0)+(E2.cz.p[1]-cz.p[1])*.6}),{}),FC=bulto(L,C,K.P,{RB:ROB,so:[-3,5,1]});cara(L,FC,K,C,{});
 var FT=trajFrente(L,C,H(.6).tr,{so:0});
 /* antebrazos por encima de la borda */
 [["I",-1],["D",1]].forEach(function(z){var b=E["b"+z[0]],MH=marco3(b.m,b.yw,b.pi,b.ro,1);bulto(L,C,[CO(b.e,b.m,11.4,8.4,{g:0,k:5})].concat(manoP(MH,b.k||1.05,1,{c:b.c,ab:b.ab})),{RB:ROB,so:[1,4,1],agua:ag,kg:.8})});
 maqueta1(L,C,w);
}
function chinampa1(L,C,MT,H,w,F1){var lag=(H(1.6).cz.p[1]-H(.4).cz.p[1])*.8+(H(1.6).cu[0]-H(.2).cu[0])*.6,s=sin(w-1)*1.2+lag;function p(x,z,y){var q=C.pro(sup(F1.P,MT.o,[x,y||60,z]));return q}
 /* tapete de tierra y pasto */
 var a=[],i;for(i=0;i<=8;i++){var q=p(mz(-52,46,i/8),-14,46);a.push(q[0],q[1]-3-(i%2)*2)}var b=[];for(i=8;i>=0;i--){var q=p(mz(-52,46,i/8),26,34);b.push(q[0],q[1]+(i%2?5:0))}
 L.cur(a.concat(b),CHI,function(x,y){return vn(x/6,y/4,3)>.6?4:3},{li:0,D:3});
 [[-40,46,0],[-22,54,1],[10,44,2]].forEach(function(t){var q=p(t[0],-10,46);ahuejote(L,q[0],q[1],t[1],s*(t[1]/30))});
 [[-46,20,4.4,FLO],[-30,24,5.2,BRA],[-14,18,4.6,FLO],[2,24,5,LIL],[22,10,4.4,FLO],[-4,4,3.8,BLA]].forEach(function(t,i){var q=p(t[0],t[1],44);hoja(L,q[0],q[1]+2,2.7,7,2,CHI,3);hoja(L,q[0],q[1]+2,.4,7,2,CHI,2);flor(L,q[0]+s*.5,q[1]-3,t[2],t[3],{C:t[3]===FLO?FLO:FLO,ct:4})});
 [[-52,12,8],[-8,14,9],[32,2,7]].forEach(function(t,i){var q=p(t[0],t[1],50);vela(L,q[0]+s*.3,q[1],t[2],i%2?AZT:BRA,w/TAU*4+i)})}
function maqueta1(L,C,w){var a=C.pro([-88,0,78]);L.ell(a[0],a[1]+3,25,6,CHI,function(x,y,A){return A.ny<-.1?3:2},{li:0});pasto(L,a[0]-20,a[1]+2,3,6,w);casita(L,a[0]+9,a[1]+2,.95,{});ahuejote(L,a[0]-13,a[1]+2,42,sin(w)*1);ahuejote(L,a[0]-2,a[1]+1,31,sin(w-.7)*.8)}
function gotea1(L,C,H,w,ag){var py=C.pro([0,ag||0,-50])[1],pz=C.pro([0,0,96])[1];
 chorro(L,function(k){var E=H(k+2.2),p=C.pro(s3(pt3(E.co,5),[0,-4,0]));return p},{n:10,g:2.1,piso:py,r:2.5,ph:w*2,sb:0,no:1});
 chorro(L,function(k){var E=H(k+1.4),p=C.pro(s3(pt3(E.co,3),[-4,-10,0]));return p},{n:9,g:2.2,piso:py,r:1.7,ph:w*2+2,ro:.3})}
function fase1(st,f,n){var L=lienzoM(),H=hist(pose1,st,f,n);cuerpo1(L,H(0),H,f);return L}
function fase2(st,f,n){var L=lienzoM(),H=hist(pose2,st,f,n);cuerpo2(L,H(0),H,f);return L}
function fase3(st,f,n){var L=lienzoM(),H=hist(pose3,st,f,n);cuerpo3(L,H(0),H,f);return L}
/* ═════════ 12 · FASE 2 · BAJO EL AGUA ═════════ nada hacia ti en espiral: se le ve la barbilla, la panza clara y todo lo que se ha tragado */
var ROW=["#2b0b32","#413a8c","#3f8fc0"],PAN=["#4a1f4c","#a0567e","#ef9a86","#ffc79a","#ffeab8","#fffbe4"],JAD=["#07222a","#0f5148","#1c8f6e","#4fd09a","#b8f7d0"];
var C2=camara(60,430,.0,430,200);
function base2(w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8),e=sin(w-2.7);return{w:w,br:b,
 cz:{p:[30+c*1.5,126+b*2.4,92],yw:.12+d*.03,pi:.3+c*.03,ro:.2+d*.03,k:.92,ab:.5+b*.06,sm:.9,par:[.12,.12],fe:[0,0],mx:-.1,my:-.5,cj:[.25,.25],ca:0,pa:0,sq:.05},
 es:[8+c,128+b*2,54, -34,132+b*1.6,26, -66,106+c*1.4,8, -70,68+c*1.4,-4, -44,34+d*1.6,-8, 2,18+d*2,0, 50,22+e*2.4,16, 88,46+e*3,30, 98,80+e*3.4,38],
 bI:{e:[-44,150,84],m:[-70+c*2,150+d*3,128],yw:-.5,pi:.7,ro:.5,c:[-.1,-.15,-.1,.05],ab:1.25,k:.92},bD:{e:[22,82,70],m:[30+c,64+d*2,88],l:1},
 pI:{r:[-92,54,16],t:[-104+c*2,30+d*3,40],a:-.7},pD:{r:[-22,58,34],t:[2+c*2,56+d*3,58],a:.6},
 bq:{al:[0,0,0],ab:1,vi:.3,cae:.1},rz:0,niv:0}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return K?K(f,n,E,w):E}
var R2=[24,33,39,36,27,19,13,8.5,3.4];
function cuerpo2(L,E,H,f){var C=C2,w=E.w,cz=E.cz,i,S=[],BD=u3([.42,-.3,.86]);for(i=0;i<9;i++)S.push(pt3(H(mx(0,i-1)*.5).es,i));
 function dirC(sg){return function(u){var i=mn(3,fl(u*4))+4,a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,-.2]}}
 var S4=S.slice(4);remolino(L,C,w,E,0);
 raices(L,C,S,H,w);
 aleta(L,C,S4,function(u){return mn(16,3+u*30)*(u>.8?1-(u-.8)*2:1)},dirC(1),BRA,{});aleta(L,C,S4,function(u){return mn(17,2+u*34)*(u>.8?1-(u-.8)*2:1)},dirC(-1),BRA,{});
 function pz(N){return p3(N,BD)}
 var vi=function(h,a,b,N,v,t){var q=pz(N);return q>.5?{R:CRE,t:t}:null};
 /* pierna de atrás */
 pata2(L,C,E,"I",S);
 var P=colaP(S,R2,0,{mt:vi,k:9});var br=E.br||0;P.push(EL(marco3(s3(m3(S[2],S[3],.42),[13,-4,12]),0,0,.5,1),0,0,0,32+br*1.6,38+br,30+br*2,{g:0,k:14,mt:function(x,y,z,N,v,t){var q=pz(N);return q>.2?{R:CRE,t:t}:null}}));
 var F=bulto(L,C,P,{RB:ROW});barriga(L,C,F,S,w,E);
 pata2(L,C,E,"D",S);
 branquias(L,C,H,1,{t:-1,k:1.2,A:[[58,-26,46],[28,-24,50],[-4,-14,44]],cu:.4});branquias(L,C,H,-1,{k:1.2,A:[[60,-26,46],[30,-24,50],[-2,-14,44]],cu:.4});
 collar(L,C,S,w);
 var K=cabezaP(cz,{}),FC=bulto(L,C,K.P,{RB:ROW,so:[-4,5,1]});cara(L,FC,K,C,{bri:[[-30,40,-10,46]]});
 /* brazo grande hacia nosotros y el bracito que le está volviendo a salir */
 var b=E.bI,MH=marco3(b.m,b.yw,b.pi,b.ro,1);bulto(L,C,[CO(s3(S[1],[14,8,18]),b.e,14,11.5,{g:0}),CO(b.e,b.m,11.5,8.6,{g:0,k:5})].concat(manoP(MH,b.k||1,1,{c:b.c,ab:b.ab})),{RB:ROW,kg:.8,so:[2,4,1]});
 brote(L,C,E,S,w);burbujas2(L,w,E);remolino(L,C,w,E,1)}
function pata2(L,C,E,s,S){var p=E["p"+s],h=s3(S[3],s==="I"?[-14,-8,-6]:[20,-8,20]),M=haciaM(p.r,p.t,[0,.4,1],1);bulto(L,C,[CO(h,p.r,18,12.5,{g:0,k:9}),CO(p.r,p.t,12.5,8.5,{g:0,k:6})].concat(manoP(marcoE(p.t,M.X,M.Y,M.Z,1),.95,1,{c:[.1,.05,.05,.1],ab:1.2})),{RB:ROW,kg:.8,so:s==="D"?[2,4,1]:0})}
/* panza a contraluz: adentro nadan la trajinera que se tragó y dos pescaditos */
function barriga(L,C,F,S,w,E){var c=C.pro(s3(m3(S[2],S[3],.42),[20,-4,40])),x=c[0],y=c[1],br=E.br||0,r=27+br,g=F.g;
 L.f(function(X,Y){var a=(X-x)/r,b=(Y-y)/(r*1.18);return a*a+b*b<1&&L.r[fl(Y)*264+fl(X)]===CRE},[x-r-2,y-r*1.3,x+r+2,y+r*1.3],PAN,function(X,Y){var a=(X-x)/r,b=(Y-y)/(r*1.18),d=a*a+b*b;return d<.42?4:d<.8?3:2},{en:g});
 var bx=x-3+sin(w)*2,by=y+4+cos(w)*1.5;L.cur([bx-14,by-2,bx-9,by+5,bx+8,by+5,bx+14,by-4,bx+6,by-1,bx-6,by-1],PAN,1,{en:g});L.rec(bx-8,by-10,2,9,PAN,1,{en:g});L.rec(bx+6,by-10,2,9,PAN,1,{en:g});L.cur([bx-11,by-9,bx-1,by-15,bx+11,by-9,bx,by-10],PAN,1,{en:g});
 [[0,-20,1],[9,17,-1]].forEach(function(q,i){var a=w+i*2.6,X=x+q[0]+cos(a)*7*q[2],Y=y+q[1]+sin(a)*3,s=sin(a)*q[2]>0?-1:1;L.ell(X,Y,4.4,2.3,PAN,2,{en:g});L.poly([X-s*3,Y,X-s*7.4,Y-2.8,X-s*7.4,Y+2.8],PAN,2,{en:g})})}
/* cuentas de jade tejidas con raíz */
function collar(L,C,S,w){var a=S[0],b=S[1],n=9;for(var i=0;i<n;i++){var u=i/(n-1),an=mz(-2.7,.5,u),p=m3(a,b,.35),q=C.pro([p[0]+cos(an)*30*.75-6,p[1]+sin(an)*33,p[2]+22+cos(an*1.1)*6]);if(i%3===1)hoja(L,q[0],q[1]+3,1.6+sin(w+i)*.25,9,2.4,CHI,3);L.ell(q[0],q[1],i%2?4.6:3.6,i%2?4.8:3.8,JAD,function(x,y,A){return A.nx*.5+A.ny*.7<-.35?4:A.ny>.45?2:3},{li:0})}}
/* la chinampa cuelga de cabeza por fuera de la curva: raíces y hojas como algas */
function raices(L,C,S,H,w){var i,B=[[1,-12,34,0],[1.5,-24,26,1],[2,-34,14,2],[2.5,-38,2,3],[2.9,-36,-6,4],[3.3,-30,-16,5]];B.forEach(function(b,i){var k=fl(b[0]),p=m3(S[k],S[mn(8,k+1)],b[0]-k),q=C.pro(s3(p,[b[1],b[2],-14])),n=6,P=[],l=[34,46,38,52,40,30][i],a0=[-2.5,-2.75,2.95,2.75,2.6,2.3][i],x=q[0],y=q[1];P.push(x,y,2.6);for(var j=1;j<=n;j++){var a=a0+sin(w-j*.9+i*1.1)*.34+j*.1*(i<2?-1:-1)*-1;x+=cos(a)*l/n;y+=sin(a)*l/n+j*.5;P.push(x,y,2.6*(1-j/n*.75))}
  L.tubo(P,i%2?CHI:TIE,function(x,y,A){return A.w<0?3:2},{li:0});for(j=1;j<n;j++){var X=P[j*3],Y=P[j*3+1],a=at(P[j*3+4]-P[j*3+1],P[j*3+3]-P[j*3]);hoja(L,X,Y,a+(j%2?1:-1)*.9+sin(w-j)*.2,8-j*.7,2.2,CHI,j%2?3:2)}});
 B.forEach(function(b,i){var k=fl(b[0]),p=m3(S[k],S[mn(8,k+1)],b[0]-k),q=C.pro(s3(p,[b[1]*.86,b[2]*.86,-10]));L.ell(q[0],q[1],11,10,CHI,function(x,y,A){return A.nx+A.ny<-.5?4:A.ny>.4?2:3},{li:0});if(i%2===0)flor(L,q[0]-5,q[1]-6+(i>3?6:0),5,[FLO,LIL,BRA][i/2],{C:FLO,ct:4})})}
/* brote de luz: el brazo que se regenera */
function brote(L,C,E,S,w){var b=E.bD,l=b.l==null?1:b.l,h=C.pro(s3(S[0],[4,-20,18])),e=C.pro(m3(s3(S[0],[4,-20,18]),b.e,l)),m=C.pro(m3(s3(S[0],[4,-20,18]),b.m,l)),i,pu=.5+.5*sin(w*2);
 for(i=0;i<8;i++){var a=i/8*TAU+w*.25,r=15+pu*3+(i%2)*3;L.ln([m[0]+cos(a)*r,m[1]+4+sin(a)*r,m[0]+cos(a)*(r+4),m[1]+4+sin(a)*(r+4)],LUZ,i%2?2:3,{fx:1,sb:1})}
 L.tubo([h[0],h[1],13,mz(h[0],e[0],.6),mz(h[1],e[1],.6),10,e[0],e[1],7.6],ROS,luzT(0),{li:0});
 L.tubo([mz(h[0],e[0],.78),mz(h[1],e[1],.78),8.2,e[0],e[1],7.8,m[0],m[1],6.6],LUZ,function(x,y,A){return A.d<.42?4:A.d<.78?3:2},{li:0});
 for(i=0;i<4;i++){var a=(i-1.5)*.52+PI/2-.1,q=6+(i===1||i===2?3.4:1)*(.8+.3*pu);L.tubo([m[0]+cos(a)*3,m[1]+sin(a)*3,3,m[0]+cos(a)*q,m[1]+sin(a)*q,2.6],LUZ,function(x,y,A){return A.d<.5?4:3},{li:1})}}
function burbujas2(L,w,E){var B=[[150,150,5],[176,120,3.4],[206,152,7],[186,176,3],[232,96,4],[128,176,3],[214,122,2.6],[158,186,2.4]];B.forEach(function(b,i){var u=md(w/TAU+i*.37,1),x=b[0]+sin(u*TAU+i)*3,y=b[1]+16-u*32,r=b[2]*(u<.12?u/.12:u>.9?(1-u)/.1:1);if(r>1)burbuja(L,x,y,r,AGU)})}
/* remolino que lo sostiene: listones de agua en espiral. fr 0 atrás, 1 enfrente */
function remolino(L,C,w,E,fr){var c=C.pro([0,0,10]),i,cx=c[0]-4,cy=212;if(!fr){L.ell(cx,cy+3,86,10,AGU,function(x,y,A){var e=md(sq(A.d)*3-w/TAU,1);return A.d>.86?4:e<.2?3:A.d>.5?2:1},{li:0})}
 for(i=0;i<3;i++){var a0=w/3+i*TAU/3,P=[],j,n=14;for(j=0;j<=n;j++){var u=j/n,a=a0+u*3.3,r=mz(80,34,u),z=sin(a)>0;if(z!==!!fr){if(P.length>8)break;P=[];continue}P.push(cx+cos(a)*r,cy-u*34+sin(a)*r*.13,(1-ab(u-.4)*1.4)*4.2+.6)}if(P.length>8)L.tubo(P,AGU,function(x,y,A){return A.w<-.3?5:A.w<.35?4:3},{li:2,sb:0})}}
/* ═════════ 13 · FASE 3 · LA LAGUNA QUE BRILLA ═════════ altísimo y visto desde el agua: abre los brazos para que lo carguen */
var C3=camara(20,430,.05,430,212);
function base3(w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8);return{w:w,br:b,
 cz:{p:[6+c*1.2,146+b*2,26],yw:-.16+d*.02,pi:-.02+c*.02,ro:-.1+d*.02,k:.92,ab:.55+b*.07,sm:1.05,par:[.1,.1],fe:[.1,.1],mx:-.1,my:-.5,cj:[.2,.2],ca:0,pa:0,sq:0},
 cu:[-2+c*.8,b*1.2,0],pa:[0,0],
 bI:{e:[-72,104+c*2,34],m:[-90+c*2,134+d*3,64],yw:-.35,pi:.95,ro:.3,c:[-.1,-.12,-.08,.1],ab:1.2,k:1},bD:{e:[70,92+c*2,38],m:[92+c,112+d*3,72],yw:.4,pi:.7,ro:-.35,c:[.05,-.1,-.12,-.05],ab:1.2,k:1},
 pI:{p:[-38,0,26],a:-.28},pD:{p:[40,0,18],a:.3},co:[14,26,-34, 52,12,-44, 88,10,-40, 112,26,-34, 112,54,-30, 98,72,-28],
 bq:{al:[0,0,0],ab:1,vi:.2},cl_:[1,1],niv:0}}
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(st!=="idle"&&!CIC[st])E=base3(0),E.w=w;return K?K(f,n,E,w):E}
var OP={R:NOC,RB:NOB,V:NOP};
function pec(x,y,z,l){for(var i=0;i<l.length;i+=4){var a=x-l[i],b=y-l[i+1],c=z-l[i+2];if(a*a+b*b+c*c<l[i+3]*l[i+3])return true}return false}
function cuerpo3(L,E,H,f){var C=C3,w=E.w,cz=E.cz,cu=E.cu,E2=H(1.3),i,s,by=E.br||0,pb=(E2.cu[1]-cu[1])*.9,px=(E2.cu[0]-cu[0])*.9;
 charco(L,C,{x:0,z:0,rx:112,rz:112},w,{});columna(L,C,-1,E,w,0);columna(L,C,1,E,w,0);
 var S=colaH(H,6,.6,cu),rr=[22,17,13,10,7,3];function dirC(sg){return function(u){var i=mn(4,fl(u*5)),a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,0]}}
 aleta(L,C,S,function(u){return mn(14,4+u*20)*(u>.8?1-(u-.8)*2.2:1)},dirC(1),NBR,{});var F0=bulto(L,C,colaP(S,rr,0,{}),{R:NOC,RB:NOB,agua:E.niv});espuma(L,F0,f,{RR:NOB});
 branquias(L,C,H,1,A3);branquias(L,C,H,-1,A3b);
 function bv(l){return function(x,y,z,N,v,t){if(z>l-ab(x)*.2&&y<.8)return{R:NOP,t:t};return null}}
 var MT=marco3(s3([0,0,0],cu),-.08,0,E.gi||0,1),P=[EL(MT,px,70+pb,8,52+by*1.4,48+by,44+by*1.6,{g:0,k:16,mt:bv(.42)}),EL(MT,2,108,0,43+by*.6,34,34,{g:0,k:18,mt:bv(.5)}),EL(MT,0,40,-6,46,30,36,{g:0,k:14})];
 [["I",-1],["D",1]].forEach(function(z){var p=E["p"+z[0]],s=z[1],g=z[1]<0?1:2;P.push(CO(s3([s*28,46,4],cu),[p.p[0],p.p[1]+16,p.p[2]-8],25,19,{g:g,k:9}));P=P.concat(pieP(p,g))});
 var F=bulto(L,C,P,{R:NOC,RB:NOB,agua:E.niv,kg:2,reb:.6,luz:LK});F.cu=cu;espuma(L,F,f,{RR:NOB});pecas3(L,C,F,MT,w);
 [["I",-1],["D",1]].forEach(function(z){var b=E["b"+z[0]],s=z[1],MH=marco3(b.m,b.yw,b.pi,b.ro,1),FB=bulto(L,C,[CO(s3([s*36,116,6],cu),b.e,17,13,{g:0}),CO(b.e,b.m,13,9,{g:0,k:5})].concat(manoP(MH,b.k||1,1,{c:b.c,ab:b.ab},{Y:NBR})),{R:NOC,RB:NOB,kg:.8,reb:.6,so:[1,5,1]})});
 var K=cabezaP(asi(cz,{pa:4+(cz.pa||0)+(E2.cz.p[1]-cz.p[1])*.7}),OP),FC=bulto(L,C,K.P,{R:NOC,RB:NOB,so:[0,7,1],reb:.6});cara(L,FC,K,C,CARA3);
 maqueta3(L,C,w);columna(L,C,-1,E,w,1);columna(L,C,1,E,w,1)}
var BO3=["#0b1234","#0f6a86","#22c8c0","#8ff7df","#f4fff8"],OJ3=["#070a22","#2b2288","#a86af8","#ffa0ec","#fff0fa","#ffffff"];
var CARA3={R:NOC,bR:BO3,cR:NBR,ct:3,pR:LUZ,pt:3,OJ:OJ3,pecas:[[-20,40,2.2],[-8,54,1.6],[6,42,2.6],[20,52,1.5],[32,38,2],[-36,46,1.5],[14,28,1.4],[-6,30,1.3]]};
var A3={R:NBR,t:-1,k:1.25,A:[[74,-6,50],[42,-6,56],[8,-4,50]],punta:LUZ,cu:.35,fl:15},A3b={R:NBR,k:1.25,A:[[78,-4,52],[46,-4,58],[12,-2,52]],punta:LUZ,cu:.35,fl:15};
function pieP(p,g){var M=marco3(s3(p.p,[0,9,0]),p.a,-(p.pi||0),0,1),P=[EL(M,0,0,4,17,10,20,{g:g,k:8})],i;for(i=0;i<5;i++){var x=(i-2)*6.6;P.push(EL(M,x,-3.4,21-ab(i-2)*1.8,4.4,4.8,6,{g:g,k:2.4,mt:function(x,y,z){return z>.25?{R:NBR}:null}}))}return P}
function pecas3(L,C,F,MT,w){[[-40,96,10,2.4],[-46,78,6,1.8],[-34,112,8,1.6],[42,92,12,2.2],[46,70,8,1.7],[36,108,10,1.5],[-48,56,8,1.9],[48,50,8,1.6]].forEach(function(q,i){var p=sup(F.P,MT.w(0,q[1],0),MT.d(q[0],0,q[2]+14)),c=C.pro(p);if(!F.ve(p))return;var r=q[3]+.4*sin(w+i*1.7);L.ell(c[0],c[1],r,r,LUZ,i%3?2:3,{en:F.g})})}
/* columna de agua: sube en espiral y arriba se abre como ala. s lado · fr 0 fuste, 1 espuma de abajo */
function columna(L,C,s,E,w,fr){var a=E.cl_[s<0?0:1],b=C.pro([s*106,0,-6]),x=b[0],y=b[1]+2,h=a*172,i;if(a<.04)return;x=cl(x,30,234);if(fr){for(i=-2;i<3;i++){var u=.5+.5*sin(w+i*1.9);L.ell(x+i*7.5,y+1-ab(i)*.6,6.4-ab(i),4.6+u*1.8,AGU,function(X,Y,A){return A.ny<-.1?5:4},{li:2})}return}
 var P=[],n=8;for(i=0;i<=n;i++){var u=i/n;P.push(cl(x-s*sin(u*2.4)*9+s*u*u*u*22+sin(w-u*4)*2.2*u,18,246),y-h*(u<.9?u:.9+(u-.9)*.6),mz(12,9,u)*(1+.12*sin(w*2-u*7))*(u>.92?.8:1))}
 L.tubo(P,AGU,function(X,Y,A){var e=md(A.s*.07+A.w*s*.55-w/TAU*2,1);if(A.w<-.72)return 5;return e<.16?5:e<.4?4:e<.72?3:2},{li:1,D:6});
 /* cresta que se dobla hacia afuera: plumas de agua */
 var t=[P[n*3],P[n*3+1]];for(i=0;i<5;i++){var an=-PI/2+s*(-.75+i*.5)+sin(w-i)*.08,l=(26-ab(i-2)*3)*a,x1=t[0]+cos(an)*l*.6,y1=t[1]+sin(an)*l*.6,x2=cl(x1+cos(an+s*.6)*l*.6,7,256),y2=y1+sin(an+s*.6)*l*.55+3;L.tubo([t[0],t[1]+6,6,x1,y1,5,x2,y2,1],AGU,function(X,Y,A){return A.w*s<-.2?5:A.w*s<.4?4:3},{li:2})}}
function maqueta3(L,C,w){var a=C.pro([-66,0,66]),b=C.pro([74,0,66]),x=a[0],y=a[1]+1;L.ell(x,y+1,24,5,CHI,function(X,Y,A){return A.ny<-.1?3:2},{li:0});ahuejote(L,x-14,y+1,40,sin(w)*1.2);ahuejote(L,x+13,y+1,30,sin(w-.8));casita(L,x-1,y+1,.9,{});pasto(L,x+20,y+2,3,5,w);
 barquita(L,b[0]+4,b[1]+1+sin(w)*1,1,sin(w-.6)*.05)}
function barquita(L,x,y,k,a){var M=function(p){var o=[],c=cos(a),s=sin(a);for(var i=0;i<p.length;i+=2){var X=p[i]*k,Y=p[i+1]*k;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o};L.poly(M([-19,-6,-14,2,15,2,21,-8,14,-6]),BRA,function(X,Y){return Y<y-3?3:2},{li:0});L.poly(M([-19,-7,21,-9,21,-6,-19,-4]),FLO,3,{li:0});[-13,12].forEach(function(u){L.poly(M([u-1,-7,u-1,-20,u+1,-20,u+1,-7]),AZT,3,{li:0})});L.cur(M([-17,-19,-8,-24,8,-24,17,-19,8,-20,-8,-20]),FLO,function(X,Y){return Y<y-21*k?4:2},{li:0,D:3});flor(L,M([12,-24])[0],M([12,-24])[1],3.4,BRA,{C:FLO,ct:4,n:5});flor(L,M([-12,-23])[0],M([-12,-23])[1],2.8,BLA,{C:FLO,ct:3,n:5})}
/* ═════════ REGISTRO ═════════ */
function fin(L){L.junta([OJO,BLA],1);return L.sal()}
var NFR={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12,hunde:8,sale:10},CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7,hunde:14,sale:14},VUE={tele:[.5,1],esp:[.334,.75]};
function FA(fn,cara){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFR,cps:CPS,vuelta:VUE,u:20,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.ajolote={fases:[FA(fase1,[140,140]),FA(fase2,[150,80]),FA(fase3,[135,70])]};
})();
