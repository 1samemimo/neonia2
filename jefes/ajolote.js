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
 if(this.cy!=null)y1=mn(y1,rd(this.cy+oy)-1);if(op.fx){x0=mx(x0,3+ox);x1=mn(x1,260+ox);y0=mx(y0,3+oy);y1=mn(y1,228+oy)}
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
 var w=this.w,h=this.h,en=op.en?[].concat(op.en):null,id=op.g2||++this.n,fn=typeof t==="function",N=P.length;for(i=0;i<N;i++)for(var j=0;j<(op.g||1);j++){var X=P[i][0]+(op.gx?j:0),Y=P[i][1]+(op.gx?0:j);if(X<0||Y<0||X>=w||Y>=h||this.cy!=null&&Y-oy>=this.cy||op.fx&&(X-ox<3||X-ox>260||Y-oy>228))continue;var k=Y*w+X;if(en&&en.indexOf(this.l[k])<0)continue;if(op.on&&!this.r[k])continue;if(op.sb&&this.r[k])continue;var v=fn?t(i/(N-1||1),i,j):t;if(v==null)continue;this.r[k]=R;this.t[k]=cl(rd(v),0,R.length-1);if(!op.mg&&!en)this.l[k]=id;this.k[k]=op.fx?3:0}return id};
Z.pt=function(x,y,R,t,op){op=op||{};if(this.cy!=null&&y>=this.cy)return this;var X=fl(x+this.ox),Y=fl(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return this;var i=Y*this.w+X;if(op.en&&[].concat(op.en).indexOf(this.l[i])<0)return this;if(op.on&&!this.r[i])return this;this.r[i]=R;this.t[i]=cl(t,0,R.length-1);if(op.fx){this.k[i]=3;this.l[i]=++this.n}else if(!op.en&&(!this.l[i]||op.g))this.l[i]=op.g||++this.n;return this};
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
 ROB=["#2b0b32","#5a2f86","#6f62c4"],CRB=["#4a1f4c","#8a5590","#b79ad4"],                                       /* rebote del agua en la sombra */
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
var AMA=FLO,CEN=LUZ;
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
function bulto(L,C,P,o){o=o||{};var W=264+2*MG,H=232+2*MG,T=12,i,x,y,k,n=P.length,kg=o.kg==null?3:o.kg,Zb=new Float32Array(W*H),Tn=new Int8Array(W*H).fill(-1),Rr=new Array(W*H),ID=new Int16Array(W*H).fill(-1),Nz=new Float32Array(W*H),E=[],LL=o.luz||LK,LR=o.lreb||LB,rb=o.reb==null?.8:o.reb,ag=o.agua,mo=[];
 P.sort(function(a,b){return a.g-b.g});
 for(i=0;i<n;i++){var q=C.pro(P[i].c),r=(P[i].R0+6)*q[3]*1.12+3;q[0]+=MG;q[1]+=MG;P[i].q=q;E.push([q[0]-r,q[1]-r,q[0]+r,q[1]+r,q[2]-P[i].R0-6,q[2]+P[i].R0+6])}
 var X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;E.forEach(function(e){X0=mn(X0,e[0]);Y0=mn(Y0,e[1]);X1=mx(X1,e[2]);Y1=mx(Y1,e[3])});X0=mx(0,fl(X0/T)*T);Y0=mx(0,fl(Y0/T)*T);X1=mn(W,X1);Y1=mn(H,Y1);
 for(var ty=Y0;ty<Y1;ty+=T)for(var tx=X0;tx<X1;tx+=T){var Q=[],a=1e9,b=-1e9;for(i=0;i<n;i++){var e=E[i];if(e[0]>tx+T||e[2]<tx||e[1]>ty+T||e[3]<ty)continue;Q.push(P[i]);a=mn(a,e[4]);b=mx(b,e[5])}if(!Q.length)continue;
  for(y=ty;y<mn(H,ty+T);y++)for(x=tx;x<mn(W,tx+T);x++){var d=C.rayo(x+.5-MG,y+.5-MG),f=d[1]*C.F[1]+d[2]*C.F[2],t=mx(10,a/f),tf=b/f,s=1,hit=0,cx=C.c[0],cyy=C.c[1],cz=C.c[2],px,py,pz;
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
 function at_(x,y){x=fl(x)+MG;y=fl(y)+MG;return x<0||y<0||x>=W||y>=H?-1:y*W+x}
 var g=any?L.f(function(x,y){var z=at_(x,y);return z>=0&&Tn[z]>=0},[X0-1-MG,Y0-1-MG,X1+1-MG,Y1+1-MG],function(x,y){return Rr[at_(x,y)]},function(x,y){return Tn[at_(x,y)]},{li:o.li==null?0:o.li,so:o.so,lr:o.lr||o.R||ROS,g:o.g}):0;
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
 function vi(l){return function(u,v,s,N,vv,t){return v<l+.1*sin(u*5)?{R:V,t:t,RB:V===CRE?CRB:NOB}:null}}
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
 (o.bri||[[-30,60,-6,66]]).forEach(function(q){var t=[],j;for(j=0;j<=5;j++){var p=an(mz(q[0],q[2],j/5),mz(q[1],q[3],j/5)),c=pr(p);if(mira(C,p,normal(P,p))<.12)continue;t.push(c[0],c[1],(q[4]||1.7)*k*sin(PI*(.12+.76*j/5)))}if(t.length>8)L.f(tubT(t).te,tubT(t).bb,R,o.bt==null?5:o.bt,{en:g})});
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
 var OJ=o.OJ||OJO,BL=o.BL||BLA,R=K.R,par=H.par?H.par[i]:.1,fe=H.fe?H.fe[i]:0,cj_=-(H.cj?H.cj[i]:0)*s,z=disco(0,0,1.12,1.12,OJ,0);L.poly(z[0],R,0,{en:g});if(par>=.9)L.poly(disco(0,0,1.06,1.06)[0],R,3,{en:g});z=disco(0,0,1,1);
 if(par<.9){var W=L.poly(z[0],BL,3,{en:g,g:++L.n});/* sombra del párpado sobre el blanco */
  var te=enP(z[0]),bb=cj(z[0]);function q2(R_,t_,cx,cy,rx,ry,t2){var e=disco(cx,cy,rx,ry)[0],ti=enP(e);L.f(function(x,y){return te(x,y)&&ti(x,y)},cj(e),R_,t2||t_,{en:g})}
  L.f(function(x,y){var q=pr(0,.52-par*.6);return te(x,y)&&y<q[1]},bb,BL,2,{en:g});
  var pi_=(H.pin&&H.pin[i])||0,mx_=H.mx*.34,my_=H.my*.3,ir=.74+(o.ir||0);q2(OJ,1,mx_,my_,ir,ir);q2(OJ,2,mx_,my_,ir*.88,ir*.88);q2(OJ,3,mx_,my_-ir*.34,ir*.72,ir*.5);if(o.glow)q2(OJ,4,mx_,my_-ir*.42,ir*.5,ir*.3);var pu=ir*(.56-pi_*.3);q2(OJ,0,mx_,my_+.02,pu,pu);
  var h1=pr(mx_-.3,my_+.36),h2=pr(mx_+.32,my_-.3);L.ell(h1[0],h1[1],mx(1.3,2.9*kk*(.5+.5*f)),2.6*kk,OJ,5,{en:g});L.ell(h2[0],h2[1],1.4*kk,1.3*kk,OJ,4,{en:g})}
 /* párpados: la piel baja con curva y ceño */
 var n=12,j,A1=[],y0=par<=.8?1.08-par*2.02:mz(-.536,-.12,(par-.8)*5),ce=cj_*.42;for(j=0;j<=n;j++){var x=-1.16+2.32*j/n,yy=y0+ce*x*-1+(1-x*x)*(par>.8?mz(.2,-.46,(par-.8)*5):.2),q=pr(x,yy);A1.push(q[0],q[1])}
 var top=A1.slice();for(j=n;j>=0;j--){var x=-1.16+2.32*j/n,q=pr(x,mx(sq(mx(0,1.36-x*x)),0)+.02);top.push(q[0],q[1])}
 var z0=disco(0,0,1.13,1.13)[0],tz=enP(z0),tt=enP(top);L.f(function(x,y){return tz(x,y)&&tt(x,y)},cj(z0),R,function(x,y){var q=pr(-.2,.9);return y<q[1]+2.4*kk&&x<q[0]+6*kk?4:3},{en:g});
 A1=dentro(A1);L.ln(A1,R,0,{en:g});if(par>.3)L.ln(A1.map(function(v,j){return j%2?v+1:v}),R,0,{en:g});if(par>.9&&A1.length>5){/* ojo cerrado: raya gorda y dos pestañas */L.ln(A1.map(function(v,j){return j%2?v+2:v}),R,1,{en:g});[.12,.88].forEach(function(u){var j=rd(u*(A1.length/2-1)),x=A1[j*2],y=A1[j*2+1],z=u<.5?-1:1;L.ln([x,y+1,x+z*2.4*kk,y+3.4*kk],R,0,{en:g})})}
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
function manoP(M,k,g,d,o){o=o||{};d=d||{};var P=[EL(M,0,0,6*k,9.6*k,5.6*k,9.4*k,asi({g:g,k:6},o))],c=d.c||[.5,.5,.5,.5],ab_=d.ab==null?1:d.ab,i,yema=o.yema===undefined?function(h){return h>.45?{R:o.ye||BRA}:null}:o.yema;for(i=0;i<4;i++){var x=(i-1.5)*5*k,a=(i-1.5)*.36*ab_+(d.ld||0),q=c[i],l=(i===0||i===3?10.5:13)*k*(d.l||1),p0=M.w(x,0,12*k),d1=M.d(sin(a)*cos(q),-sin(q),cos(a)*cos(q)),p1=s3(p0,d1,l),q2=q*1.9+.1,d2=M.d(sin(a)*cos(q2),-sin(q2),cos(a)*cos(q2)),p2=s3(p1,d2,l*.8);P.push(CO(p0,p1,3.9*k,3.5*k,asi(o,{g:g+i+1,k:4})),CO(p1,p2,3.5*k,4.3*k,asi(o,{g:g+i+1,k:4,mt:yema})))}return P}
function pun(u){return u<.72?1:sq(mx(0,1-Math.pow((u-.72)/.28,2)))}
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
 /* primero listón, después se rompe en gotas */
 var ro=o.ro||.55,N=q.length/3,m=mx(2,rd(N*ro)),es=o.es||1,li=o.li==null?1:o.li,t=[],i;for(i=0;i<m;i++)t.push(q[i*3],q[i*3+1],i===m-1?.7:q[i*3+2]);L.tubo(t,R,function(x,y,A){return A.w*es>.2?4:A.w*es>-.5?3:2},{li:li,D:4});
 var ce=ruta(q.filter(function(v,i){return i%3<2}),3),pa=13,s0=ce.L*ro*.9,ph=md((o.ph||0)/TAU,1)*pa;for(var z=s0+ph;z<ce.L;z+=pa){var a=ce.at(z/ce.L),g_=r*(1.05-.45*z/ce.L);L.tubo([a[0],a[1],g_,a[0]-a[2]*g_*3,a[1]-a[3]*g_*3,.4],R,function(x,y,A){return A.w*es>.1?5:4},{li:li,D:3})}
 if(fin)salpica(L,q[q.length-3],py,o.sr||3,o.ph||0,R)}
function salpica(L,x,y,r,ph,R){R=R||AGU;L.ell(x,y,r*1.5,r*.5,R,5,{fx:1,li:-1});for(var i=0;i<3;i++){var u=md(ph/TAU+i/3,1),s=i%2?1:-1;L.ell(x+s*(2+u*r*1.6),y-sin(u*PI)*r*1.9,1.3,1.3,R,4,{fx:1,li:-1})}}
/* gotas que brincan. t 0..1 */
function gotas(L,x,y,n,r,t,se,a0,a1,R,gv){for(var i=0;i<n;i++){var a=mz(a0==null?-PI*.95:a0,a1==null?-PI*.05:a1,(i+hh(i,se,1))/n),v=r*(.55+hh(i,se,2)*.6),X=x+cos(a)*v*t,Y=y+sin(a)*v*t*1.15+t*t*(gv==null?r*.9:gv),q=(1+hh(i,se,3)*1.9)*(1.15-t*.8);if(X<5||X>258||Y<5||Y>227||q<.7)continue;var a2=at(sin(a)*v*1.15+2*t*(gv==null?r*.9:gv),cos(a)*v);L.tubo([X,Y,q,X-cos(a2)*q*2.6,Y-sin(a2)*q*2.6,.4],R||AGU,function(x,y,A){return A.w<0?5:4},{li:1,v:1})}}
/* corona de agua: pocas lenguas gordas pegadas por la base, que se doblan hacia afuera y rematan en gota. t 0..1 */
function corona(L,x,y,w,h,t,se,o){o=o||{};var R=o.R||AGU,al=sin(PI*mn(1,.14+t*.86)),n=o.n?mn(5,mx(3,rd(o.n*.7))):5,g=++L.n,Q=[],i,op={g:g,li:1,sb:o.sb,D:4};if(al<.08)return;y=mn(y,221);w=mn(w,(x-5)/1.18,(259-x)/1.18);if(w<4)return;
 for(i=0;i<n;i++){var u=n>1?i/(n-1)*2-1:0,q=hh(i,se,1),z=h*.84*al*(1.08-.5*u*u)*(.42+q*.74),b=(w/n*1.1+h*.05)*(1.2-t*.5)*(.8+hh(i,se,4)*.45),X=x+(u+(hh(i,se,7)-.5)*.34)*w*(.6+.28*t),d=(u*1.15+(q-.5)*.5)*(w*.2+h*.3)*(.45+t*.9);Q.push([X,z,mx(1.6,mn(b,z*.27+1.6)),d])}
 Q.sort(function(a,b){return b[1]-a[1]});
 Q.forEach(function(q){var a=6+q[2]*.6,b=q[0]+q[3]*1.15,c=cl(b,a,263-a);q[3]=(c-q[0])/1.15});
 function ln(q,k,dx,fo,oo){L.tubo([q[0],y+4-q[2]*.95,q[2]*.95*k,q[0]+q[3]*.22+dx,y-q[1]*.45,q[2]*.74*k,q[0]+q[3]*.7+dx,y-q[1]*.84,q[2]*.42*k,q[0]+q[3]*1.15+dx,y-q[1]*(1-t*.2),q[2]*.26*k],R,fo,oo)}
 var hd=h*al*(.6-.34*t);L.f(function(X,Y){var u=(X-x)/(w*(.8+t*.22));return ab(u)<1&&Y<=y+2&&Y>y-hd*sq(1-u*u)*(1+.14*sin(X*.42+se))},[x-w*1.1,y-hd*1.2,x+w*1.1,y+3],R,function(X,Y){return Y>y-hd*.3?2:3},op);L.ell(x,y+1,w*(.86+t*.3),mx(2.5,w*.1),R,3,op);Q.forEach(function(q){ln(q,1,0,2,op)});
 Q.forEach(function(q){ln(q,.74,-q[2]*.2,function(X,Y,A){return A.u>.9?5:A.u>.34?4:3},{en:g,D:4});L.ell(q[0]+q[3]*1.15-q[2]*.1,y-q[1]*(1-t*.2)-.4,mx(1,q[2]*.3),mx(1,q[2]*.28),R,5,{en:g})});
 L.ell(x-w*.1,y+1.6,w*(.7+t*.3),mx(1.6,w*.05),R,5,{en:g});
 /* gotas que se le desprenden */Q.forEach(function(q,i){if(i%2||t<.12||t>.85)return;var X=cl(q[0]+q[3]*(1.3+t),7,256),Y=y-q[1]*1.06-7*(1-t)-3;if(Y>6)L.ell(X,Y,q[2]*.3+.6,q[2]*.34+.6,R,4,{li:1,sb:o.sb})})}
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
 cz:{p:[0+c*.5,58+b*1.6,34],yw:.4,pi:.02+c*.012,ro:.07+d*.012,k:1.14,ab:.3+mx(0,b)*.08,sm:1,par:[.42,.4],fe:[.16,.16],mx:.35,my:-.1,cj:[-.35,-.35],ca:0,pa:0,sq:.18-b*.06,lx:0,an:74},
 cu:[0,b*1.4,0],br:b,co:[-82,0,-60, -110,44,-58, -118,104,-54, -100,156,-50, -62,176,-46, -38,156,-42],
 bI:{e:[-86,20,52],m:[-60,29,92],yw:.2,pi:-1.0,ro:.12,c:[.25,.2,.25,.35],ab:1},bD:{e:[88,18,54],m:[64,27,94],yw:-.15,pi:-1.05,ro:-.12,c:[.2,.25,.2,.3],ab:1},
 bq:{al:[0,0,0],ab:1,vi:0},tr:{x:4,y:0+b*.8,z:70,ro:.012*c,yw:0},pl:0,niv:0}}
var D1={};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
var CIC={idle:1,run:1,tired:1};
function hist(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,mn(i,n-1),n))}var H=function(k){var x=f-(k||0),i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)};
 /* resorte: cuánto se quedó atrás (y luego se pasa) lo blando respecto a lo que lo carga */
 H.re=function(get,k,c){var S=[],i,cy=CIC[st],a=cy?-n*2:-7,x,v=0,j;for(i=a;i<=f;i++)S.push(get(g(i)));x=S[0];for(i=1;i<S.length;i++)for(j=1;j<=6;j++){var t=S[i-1]+(S[i]-S[i-1])*j/6;v+=((k||.5)*(t-x)-(c||.5)*v)/6;x+=v/6}return x-S[S.length-1]};H.f=f;H.st=st;return H}
/* la figura entera se hunde d pixeles de mundo; el agua se queda en su lugar */
function bajaC(C,d){if(!d)return C;return{c:[0,C.c[1]+d,C.c[2]],F:C.F,U:C.U,D:C.D,hy:C.hy,hx:C.hx,pro:function(p){return C.pro([p[0],p[1]-d,p[2]])},rayo:C.rayo}}
/* estela por donde de veras pasó la pieza: nace en hilo, engorda y se cierra en punta. get(E)→punto 3D */
function estela(L,C,H,get,k0,g,R,o){var p=[],k,n=12;for(k=0;k<=n;k++){var u=k/n,q=C.pro(get(H(k0*(1-u))));p.push(q[0],q[1],mx(.5,g*Math.pow(sin(PI*(.04+u*.9)),1.1)*(.35+u*.65)))}var T=tubT(p,3);L.f(T.te,T.bb,R||AGU,function(x,y,A){return A.w<-.45?5:A.w<.2?4:A.w<.7?3:null},asi({fx:1,li:-1,sb:1},o||{}));if(o&&o.sb===0)return}
function pt3(a,i){return[a[i*3],a[i*3+1],a[i*3+2]]}
/* cola con retraso hacia la punta */
function colaH(H,n,lg,off){var S=[],i;for(i=0;i<n;i++){var E=H(i*lg);S.push(s3(pt3(E.co,i),i<2&&off?off:[0,0,0]))}return S}
/* branquias: tres por lado, salen de atrás de la quijada. La raíz va con la cabeza de hoy; la dirección, con la de hace uno o dos cuadros */
function branquias(L,C,H,lado,o){o=o||{};var K=marcoCz(H(0).cz),lg=o.lg||1.1,A_=o.A||[[62,-6,30],[33,-4,38],[4,-2,32]],R=o.R||BRA,n=o.n||5,q0=o.q0||1;(o.or||[0,1,2]).forEach(function(i){var a=A_[i],q=[],j,s=lado,ra=[s*(43-i*2),12-i*9,-16+i*3],bq=H(0).bq,sg=lado<0?0:1;for(j=0;j<=n;j++){var u=j/n,E=H(u*2*lg),M=marcoCz(E.cz),b=E.bq,l=a[2]*(b.l||1)*(o.k||1),ang=(a[0]+(b.al[i]||0)+(b['a'+sg]||0))*b.ab*GR,cu=(o.cu==null?.7:o.cu)*(b.cu==null?1:b.cu),aa=ang+cu*u*u*(1.15-i*.45)-(b.cae||0)*u*1.1+sin((E.w||0)*(1)-u*2.2+i*1.3+s)*.07*(1+b.vi),r=ra;
   /* se integra a pasos para que haga curva */if(j===0){q.push(r.slice())}else{var p=q[j-1],dl=l/n;q.push([p[0]+s*cos(aa)*dl,p[1]+sin(aa)*dl,p[2]+(a[1]/n)*(o.pr==null?1:o.pr)-1])}}
  var pts=[];for(j=0;j<=n;j++){var M=marcoCz(H(j/n*2*lg).cz),M0=j===0?K:M,p=C.pro(M0.w(q[j][0],q[j][1],q[j][2]));pts.push(p[0],p[1])}
  branquia(L,pts,(o.r||3.6)*(1-i*.08),(o.fl||17)*(1-i*.06),R,{se:i+3+(s>0?5:0),ph:H(0).w,vi:1+(bq.vi||0),t:(o.t||0)+(o.at&&s>0?-0:0),lu:s<0?1:-1,punta:o.punta,cae:(bq.cae||0)*.6,g:o.g,pa:o.pa,ang:o.ang,lr:o.lr})})}
function marcoCz(c){return marco3(c.p,c.yw,c.pi,c.ro,c.k)}
function cuerpo1(L,E,H,f){var hu=E.hun||0,sb=E.sb||0,CT=bajaC(C1,hu),C=bajaC(C1,hu+sb),w=E.w,cz=E.cz,cu=E.cu,i,ag=E.niv+hu+sb,ly=H.re(function(e){return e.cz.p[1]},.55,.45),lx=H.re(function(e){return e.cz.p[0]},.5,.45),by_=H.re(function(e){return e.cu[1]},.4,.4);
 function ras(z){L.cy=C1.pro([0,0,z])[1]+1}
 var PZ=charco(L,C1,{x:-4,z:24,rx:114*(E.po||1),rz:128*(E.po||1)},w,{});if(E.antes)E.antes(L,E,C,H);
 if(E.solo){E.solo(L,E,C,H);L.cy=null;if(E.despues)E.despues(L,E,C,H);return}
 /* cola */
 var S=colaH(H,6,E.lg==null?.55:E.lg,cu),rr=[17,15,12.5,10,7,3.4],F0;
 function dirC(sg){return function(u){var i=mn(4,fl(u*5)),a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,0]}}
 function cola(){ras(-58);aleta(L,C,S,function(u){return u<.12?u*60:mn(15,7+u*22)*pun(u)},dirC(1),BRA,{sb:0});aleta(L,C,S,function(u){return u<.2?u*30:mn(14,6+u*14)*pun(u)},dirC(-1),BRA,{os:2});L.cy=null;
  F0=bulto(L,C,colaP(S,rr,0,{}),{RB:ROB,agua:ag});espuma(L,F0,f);if(E.gotea!==0&&!hu&&!sb)gotea1(L,C,H,w,ag)}
 if(!E.colaF)cola();
 /* lomo con chinampa */
 var by=E.br||0,MT=marco3(s3([-26,80,-46],cu),.25,0,.1+lx*.004,1),P=[EL(MT,0,by_*.4,0,54,46+by,46,{g:0}),EL(MT,34,-20,34,48,36+by*.6,36,{g:0,k:16}),EL(MT,-48,-52,-14,42,44,36,{g:0,k:16})];
 var F1=bulto(L,C,P,{RB:ROB,agua:ag});espuma(L,F1,f);
 ras(-20);if(hu+sb<120)chinampa1(L,C,MT,H,w,F1,lx*.5+by_*.3);
 ras(24);branquias(L,C,H,1,{t:-1,k:1.3,A:[[60,-8,44],[34,-8,48],[4,-4,42]],punta:E.lu?LUZ:null});
 ras(70);if(E.bote!==0)trajAtras(L,CT,H(.6).tr,{arco:1});
 ras(24);branquias(L,C,H,-1,{A:[[70,-4,50],[38,-4,58],[6,0,46]],punta:E.lu?LUZ:null});L.cy=null;
 [["I",-1],["D",1]].forEach(function(z){var b=E["b"+z[0]],s=z[1];bulto(L,C,[CO(s3([s*44-4,34,16],[cu[0]*.7,cu[1]*.7,0]),b.e,15,11.4,{g:0})],{RB:ROB,agua:ag})});
 var K=cabezaP(asi(cz,{pa:(cz.pa||0)+cl(-ly*.45,-6,11),px:cl(lx*.35,-9,9)}),{}),FC=bulto(L,C,K.P,{RB:ROB,so:[-3,5,1],agua:ag});if(FC.g)cara(L,FC,K,C,{});if(hu+sb)espuma(L,FC,f);
 if(E.colaF)cola();
 if(E.bote!==0){ras(94);trajFrente(L,CT,H(.6).tr,{so:0});L.cy=null}
 /* antebrazos por encima de la borda */
 [["I",-1],["D",1]].forEach(function(z){var b=E["b"+z[0]],MH=marco3(b.m,b.yw,b.pi,b.ro,1);bulto(L,C,[CO(b.e,b.m,11.4,8.4,{g:0,k:5})].concat(manoP(MH,b.k||1.05,1,{c:b.c,ab:b.ab})),{RB:ROB,so:[1,4,1],agua:ag,kg:.8})});
 ras(112);if(E.isla!==0)maqueta1(L,bajaC(C1,E.is||0),w);L.cy=null;if(E.despues)E.despues(L,E,C,H,K)}
function chinampa1(L,C,MT,H,w,F1,lag){var s=sin(w-1)*1.2+lag;function p(x,z,y){var q=C.pro(sup(F1.P,MT.o,[x,y||60,z]));return q}
 /* tapete de tierra y pasto */
 var a=[],i;for(i=0;i<=8;i++){var q=p(mz(-52,46,i/8),-14,46);a.push(q[0],q[1]-3-(i%2)*2)}var b=[];for(i=8;i>=0;i--){var q=p(mz(-52,46,i/8),26,34);b.push(q[0],q[1]+(i%2?5:0))}
 L.cur(a.concat(b),CHI,function(x,y){return vn(x/6,y/4,3)>.6?4:3},{li:0,D:3});
 [[-40,46,0],[-22,54,1],[10,44,2]].forEach(function(t){var q=p(t[0],-10,46);ahuejote(L,q[0],q[1],t[1],s*(t[1]/30))});
 [[-46,20,4.4,FLO],[-30,24,5.2,BRA],[-14,18,4.6,FLO],[2,24,5,LIL],[22,10,4.4,FLO],[-4,4,3.8,BLA]].forEach(function(t,i){var q=p(t[0],t[1],44);hoja(L,q[0],q[1]+2,2.7,7,2,CHI,3);hoja(L,q[0],q[1]+2,.4,7,2,CHI,2);flor(L,q[0]+s*.5,q[1]-3,t[2],t[3],{C:t[3]===FLO?FLO:FLO,ct:4})});
 [[-52,12,8],[-8,14,9],[32,2,7]].forEach(function(t,i){var q=p(t[0],t[1],50);vela(L,q[0]+s*.3,q[1],t[2],i%2?AZT:BRA,w/TAU*4+i)})}
function maqueta1(L,C,w){var a=C.pro([-88,0,78]);L.ell(a[0],a[1]+3,25,6,CHI,function(x,y,A){return A.ny<-.1?3:2},{li:0});pasto(L,a[0]-20,a[1]+2,3,6,w);casita(L,a[0]+9,a[1]+2,.95,{});ahuejote(L,a[0]-13,a[1]+2,42,sin(w)*1);ahuejote(L,a[0]-2,a[1]+1,31,sin(w-.7)*.8)}
function gotea1(L,C,H,w,ag){var py=C.pro([0,ag||0,-50])[1],pz=C.pro([0,0,96])[1];
 chorro(L,function(k){var E=H(k+2.2),p=C.pro(s3(pt3(E.co,5),[0,-4,0]));return p},{n:10,g:2.1,piso:py,r:3.2,ph:w*2,ro:.45});
 chorro(L,function(k){var E=H(k+1.4),p=C.pro(s3(pt3(E.co,3),[-4,-10,0]));return p},{n:9,g:2.2,piso:py,r:2.4,ph:w*2+2,ro:.3})}
function fase1(st,f,n){var L=lienzoM(),H=hist(pose1,st,f,n);cuerpo1(L,H(0),H,f);return L}
function fase2(st,f,n){var L=lienzoM(),H=hist(pose2,st,f,n);cuerpo2(L,H(0),H,f);return L}
function fase3(st,f,n){var L=lienzoM(),H=hist(pose3,st,f,n);cuerpo3(L,H(0),H,f);return L}
/* ═════════ 11 · EFECTOS PROPIOS ═════════ */
/* onda en el agua: aro acostado que se abre y se rompe. k 0..1 */
function aro(L,x,y,rx,k,R,g){var q=rx*k,ry=q*.17;if(q<4)return;L.f(function(X,Y){var a=(X-x)/q,b=(Y-y)/ry,d=sq(a*a+b*b),t=(g||2.4)*(1.15-k);return ab(d-1)<t/q*1.2+t/ry*.34*ab(b)&&hh(fl(at(b,a)*4),fl(q/16),3)>.2*k*1.6},[mx(3,x-q-4),y-ry-3,mn(260,x+q+4),mn(228,y+ry+3)],R||AGU,k<.6?5:4,{fx:1,li:-1})}
/* ola que revienta: lomo de agua con cresta que se dobla hacia es. t 0..1 */
function ola(L,x,y,w,h,t,es,se){var e=sin(PI*mn(1,.15+t*.85)),H_=h*e,W_=w*(.7+.5*t),X=x+es*w*.5*t,p=[X-es*W_,y+2,X-es*W_*.5,y-H_*.45,X-es*W_*.05,y-H_*.95,X+es*W_*.34,y-H_*1.02,X+es*W_*.62,y-H_*.72,X+es*W_*.66,y-H_*.48,X+es*W_*.42,y-H_*.56,X+es*W_*.3,y-H_*.3,X+es*W_*.55,y+2];if(H_<4)return;for(var i=0;i<p.length;i+=2)p[i]=cl(p[i],6,257);
 var g=L.cur(p,AGU,function(a,b){var u=(a-X)*es/W_,v=(y-b)/H_,z=v-.9*sin(cl(u+.6,0,1.4)*2)*.8+.12*sin(a*.3+se);return v>.8-ab(u)*.3?5:z>.08?4:v>.12&&ab(v-.62+u*.55+.05*sin(a*.4))<.05?4:v<.2||z<-.75?2:3},{li:1,D:5});for(i=0;i<5;i++){var q=hh(i,se,2);L.ell(cl(X+es*W_*(.2+q*.6),6,257),mx(6,y-H_*(1.02+hh(i,se,5)*.3)),2.6-i*.3,2.4-i*.3,AGU,i%2?4:5,{li:1})}return g}
/* brillitos de cuatro puntas que suben */
function brillos(L,x,y,rx,ry,n,t,se,R){for(var i=0;i<n;i++){var u=md(t+i/n,1),a=hh(i,se,1)*TAU,X=x+cos(a)*rx*(.5+.5*hh(i,se,2)),Y=y+sin(a)*ry*.5-u*ry*.9,q=4.6*sin(PI*u)*(.6+hh(i,se,3)*.6);if(q<1.4||X<9||X>254||Y<9||Y>222)continue;chispa_(L,X,Y,q,R||LUZ)}}
/* sueño: burbuja que crece y se achica con la respiración */
function roncada(L,x,y,r){L.ell(x,y,r,r,AGU,function(X,Y,A){return A.d>.8?4:A.nx+A.ny<-.7?5:3},{li:1});if(r>4)L.ell(x-r*.35,y-r*.4,r*.24,r*.2,AGU,5,{li:-1})}
/* dormido boca arriba, flotando: la panza es la isla. o={y sube,br,fase,k} */
function flota(L,C,E,o){var f3=o.fase===3,R=f3?NOC:ROS,RB=f3?NOB:ROB,V=f3?NOP:CRE,VB=f3?NOB:CRB,BR=f3?NBR:BRA,by=o.br||0,y=o.y||0,ag=o.ag==null?6:o.ag,w=o.w||0,op={R:R,RB:RB,agua:ag,kg:1.5};
 function cla(l){return function(u,v,z,N,vv,t){return N[1]>l?{R:V,t:t,RB:VB}:null}}
 function H0(){return{cz:cz,bq:{al:[0,0,0],ab:1,vi:0,cae:.5},w:w}}
 /* cola que asoma */var S=[[-52,2+y,-20],[-80,10+y,-24],[-100,26+y+sin(w)*1.5,-26],[-108,44+y+sin(w-.6)*2.4,-26],[-100,58+y+sin(w-1.2)*3,-26]];L.cy=C.pro([0,ag,-24])[1]+1;function dr(sg){return function(u){var i=mn(3,fl(u*4)),a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,0]}}aleta(L,C,S,function(u){return mn(12,4+u*16)*pun(u)},dr(1),BR,{});aleta(L,C,S,function(u){return mn(9,3+u*10)*pun(u)},dr(-1),BR,{});L.cy=null;espuma(L,bulto(L,C,colaP(S,[14,12,9.5,7,3],0,{}),op),o.f||0,{RR:RB});
 var cz={p:[50,26+y+by*.5,28],yw:-.12,pi:.34,ro:.6,k:f3?.86:.9,ab:.02+mx(0,by)*.06,sm:1.15,an:60,par:[1,1],fe:[.2,.2],mx:0,my:0,cj:[0,0],ca:.1,pa:0,sq:.1};
 var BM=marco3([-8,16+y,0],0,0,0,1),P=[EL(BM,0,0,0,56,34+by*2.2,38,{g:0,mt:cla(.12)}),EL(BM,34,-4,8,32,28+by,32,{g:0,k:16,mt:cla(.2)})];
 [[-54,24,26,-.5],[-48,28,-10,-.2]].forEach(function(q,i){var a=[-36,12+y,q[2]*.7],b=[q[0],q[1]+y+by+sin(w-i)*.8,q[2]];P.push(CO(a,b,15,11,{g:1+i*7,k:6}));P=P.concat(manoP(marco3([b[0]-3,b[1],b[2]],q[3],1.25,-.25,1),.86,2+i*7,{c:[.1,.05,.05,.1],ab:1.2},{ye:BR}).map(function(p){p.g=2+i*7;return p}))});
 L.cy=C.pro([0,ag,10])[1]+1;var HH=function(){return H0()};branquias(L,C,HH,1,{t:-1,R:BR,k:.7,A:[[70,-2,40],[36,-2,44],[4,-2,38]],punta:f3?LUZ:null});branquias(L,C,HH,-1,{t:0,R:BR,k:.95,A:[[70,-2,40],[36,-2,44],[4,-2,38]],punta:f3?LUZ:null});L.cy=null;
 var F=bulto(L,C,P,op);espuma(L,F,o.f||0,{RR:RB});
 if(f3)[[-30,30],[-12,40],[8,30],[20,42],[-20,20],[30,26],[-2,22]].forEach(function(t,i){var c=C.pro([t[0],t[1]+y+by*2,30-ab(t[1]-30)]),r=1.5+.5*sin(w+i*2);L.ell(c[0],c[1],r,r,LUZ,i%2?4:3,{en:F.g})});
 var K=cabezaP(cz,{R:R,V:V}),FC=bulto(L,C,K.P,asi(op,{so:[-2,3,1]}));cara(L,FC,K,C,f3?CARA3:{bri:[]});espuma(L,FC,o.f||0,{RR:RB});
 /* manitas sobre la panza */
 [[30,30,34,-.7],[6,44,30,-.95]].forEach(function(q,i){var m=[q[0],q[1]+y+by*1.8,q[2]],M=marco3(m,-1.2+i*.2,-.2-i*.1,.2,1);if(i&&o.brote){var a=C.pro([40,26+y+by,34]),b=C.pro(m);L.tubo([a[0],a[1],7,b[0],b[1],5],LUZ,function(x,y,A){return A.d<.4?4:3},{li:0});L.ell(b[0],b[1],6,5.4,LUZ,function(x,y,A){return A.d<.5?4:3},{li:0});return}
  bulto(L,C,[CO([48-i*6,20+y,30],m,10,7.6,{g:0,k:5})].concat(manoP(M,.88,1,{c:[.3,.25,.25,.3],ab:1},{ye:BR})),asi(op,{kg:.8,so:[1,3,1]}))});
 if(o.sobre)o.sobre(L,C.pro([-14,48+y+by*2.2,10]));
 var n=C.pro(K.M.w(0,2,54));if(o.ro)roncada(L,n[0]+5+o.ro*.7,n[1]-3-o.ro*.7,o.ro);return{F:F,K:K}}
/* ═════════ 11b · FASE 1 EN MOVIMIENTO ═════════ */
var AN1={cz:{p:[-12,80,10],yw:.3,pi:.26,ro:-.05,ab:.05,sm:.75,par:[.04,.04],fe:[.32,.32],mx:.7,my:-.1,cj:[1,1],sq:0},cu:[-8,6,-6],tr:{y:4,ro:-.045},bq:{al:[14,12,10],ab:1.12,cae:-.35},co:[-82,0,-60, -112,48,-58, -120,106,-54, -104,154,-50, -72,178,-46, -48,168,-42]},
 ME1={cz:{p:[4,90,52],yw:.36,pi:.34,ro:.02,k:1.16,ab:1.4,sm:.95,par:[.3,.3],fe:[0,0],mx:.6,my:-.5,cj:[1.1,1.1],sq:-.7},cu:[4,12,6],tr:{y:-3,ro:.02},bq:{al:[-22,-26,-20],ab:.95,cae:.2}},
 GO1={cz:{p:[10,56,92],yw:.42,pi:-.16,ro:.1,k:1.18,ab:.03,sm:1.15,par:[.96,.96],fe:[.5,.5],mx:.3,my:0,cj:[.6,.6],sq:1.1,ca:.3},cu:[8,-4,8],tr:{y:-7,ro:.05},bq:{al:[26,24,18],ab:1.1,cae:-.3,l:.94}};
function lucha(E,a){return E}
/* respira, parpadea, una oreja se le va, y la mirada persigue algo chiquito que pasa por el arco */
D1.idle=function(f,n,E,w){var q=[0,0,0,0,0,0,.35,1,.5,.1,0,0][f],m=[.35,.4,.55,.75,.85,.85,.8,.6,.3,.2,.25,.3][f];E.cz.par=E.cz.par.map(function(v){return mn(1,mx(v,q))});E.cz.mx=m;E.bq.a0=[0,0,-16,-22,-8,6,3,0,0,0,0,0][f];for(var i=2;i<6;i++){E.co[i*3]+=sin(w-i*.62)*(i-1)*1.7;E.co[i*3+1]+=cos(w-i*.62)*(i-1)*1.1}E.bI.c=[.25+mx(0,sin(w))*.2,.2+mx(0,sin(w-.7))*.2,.25,.35];return E};
/* ── avanza: patalea agarrado de la trajinera, como niño con su tabla ── */
D1.run=function(f,n,E,w){var s=sin(w),c=cos(w),s2=sin(w*2),k=[];E.cz.p=[10+s*3,62+s2*3.4,40];E.cz.yw=.44+s*.05;E.cz.ro=.05-s*.05;E.cz.pi=.08;E.cz.ab=.5+s2*.16;E.cz.par=[.1,.1];E.cz.mx=.9;E.cz.sq=-s2*.45;E.cu=[s*5,s2*4,0];E.tr={x:8,y:3+s2*4,z:70,ro:-.05+s2*.045,yw:0};E.bI.e=[-86+s*3,20,50];
 E.bq={al:[-26,-24,-18],ab:1,vi:1.6,cae:.35};for(var i=0;i<6;i++){var a=sin(w-i*.62),b=[[-78,0],[-102,34],[-108,82],[-94,124],[-62,142],[-38,128]][i];k.push(b[0]+(i<2?a*3:a*(i-1)*9)+(i>1?8:0),b[1]+cos(w-i*.62)*(i)*3,-60+i*3.5)}E.co=k;E.gotea=0;
 E.despues=function(L,E,C){var y=C1.pro([0,0,96])[1],i;for(i=0;i<3;i++){var u=md(w/TAU+i/3,1),x=238+u*14;corona(L,x-12,y-1,9,16,u,4+i,{n:3});gotas(L,232,y-6,3,18,u,i+2,-1.5,-.3)}
  for(i=0;i<5;i++){var u=md(-w/TAU+i*.2,1);L.rec(rd(26+u*190),rd(y+3+(i%3)*3),rd(20-ab(u-.5)*22),1,AGU,5,{fx:1})}};
 E.antes=function(L,E,C){var y=C1.pro([0,0,-60])[1],u=md(w/TAU*2,1);corona(L,40,y+2,20,30,u,9,{n:6});gotas(L,38,y,6,44,u,5)};return E};
/* ── aviso: se echa para atrás como gato, baja la barbilla, tiembla la cola ── */
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,AN1,"o"],[7,AN1]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.4):[0,0],m=sin(v*TAU*2);E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1]+t[1]*.6-(f>3?2:0),E.cz.p[2]];if(f>3){E.cu=[E.cu[0]+m*3,E.cu[1],E.cu[2]];E.co=E.co.map(function(x,i){return i%3===0&&i>5?x+sin(v*TAU*2-i*.5)*4:x})}E.w=f<4?f*.4:v*TAU;E.cz.ab=f>3?.05+(f%2)*.04:E.cz.ab;
 E.despues=function(L,E,C,H,K){if(f<2)return;for(var i=0;i<3;i++)aro(L,134,C1.pro([0,0,60])[1]+4,122,1-md((f<4?f*.25:v)+i/3,1),AGU,1.8);var e=C.pro(K.M.w(39,38,34));if(f>3)chispa_(L,e[0]+4,e[1]-4,f%2?8:5,FLO)};return E};
/* ── mordida: todo el cuerpo se avienta por encima de la trajinera ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.7,AN1,"o"],[2,AN1],[3,ME1,"o"],[4,entre(E,ME1,GO1,.5),"l"],[5,GO1,"i"],[6.8,GO1],[8.4,{cz:{p:[2,66,44],pi:.06,ab:.12,ca:.7,par:[.7,.7],fe:[.4,.4],sq:.1},tr:{y:3,ro:-.02}},"io"],[11.7,{},"io"]],f);
 if(f===4){E.cz.ab=1.5;E.cz.par=[0,0]}if(f>7&&f<11){E.cz.ab=[.2,.04,.16][f-8];E.cz.ca=[.4,1,.7][f-8];E.cz.bz=[1.5,-1.5,0][f-8]}E.w=f*.5;E.cz.k=mn(1.2,E.cz.k);
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(6,-12,54)),y=C1.pro([0,0,96])[1];if(f===3)rayas_(L,c[0]-70,c[1]+30,-.9,5,60,AGU);if(f===4)rafaga(L,c[0],c[1]+10,9,60,96,4,AGU,4,-PI*.98,-.02);
  if(f===5){destello(L,c[0],c[1]+6,44,24,11,3,FLO);rafaga(L,c[0],c[1]+6,12,46,84,4,FLO,3)}if(f===6)rafaga(L,c[0],c[1]+6,10,58,92,4,FLO,2);
  if(f>4&&f<10){var t=(f-5)/4.4;[[52,1],[214,2]].forEach(function(q){corona(L,q[0],y+3,30,46,mn(1,t),q[1]+3,{n:6});gotas(L,q[0],y-4,8,66,t,q[1]+8)})}
  if(f>4)for(var i=0;i<7;i++){var u=(f-5)/6.5,a=-2.8+i*.42,x=c[0]+cos(a)*(30+u*70),yy=c[1]+sin(a)*(30+u*46)+u*u*70;if(yy<y&&x>8&&x<256&&u<.95)L.ell(x,yy,2.6,1.6+ab(sin(u*9+i)),i%2?FLO:BRA,3,{li:0})}};return E};
/* líneas de velocidad en abanico */
function rayas_(L,x,y,a,n,l,R){for(var i=0;i<n;i++){var b=a+(i-(n-1)/2)*.3,c=cos(b),s=sin(b),r=l*(.7+hh(i,3,4)*.5);L.ln([x+c*20,y+s*20,x+c*r,y+s*r],R||AGU,5,{fx:1,g:i%2?1:2,sb:1})}}
/* ── coletazo: la cola se enrosca, le pasa por encima de la cabeza y cae del otro lado levantando la ola ── */
D1.atb=function(f,n,E,w){var A={cz:{p:[-6,54,34],yw:.55,ro:.12,par:[.2,.2],mx:-.8,my:.6,sm:1.2,ab:.12},cu:[-4,-4,0],co:[-82,0,-60, -112,40,-60, -122,92,-60, -116,136,-60, -92,150,-58, -84,128,-54]},
  V={cz:{p:[2,50,36],yw:.4,ro:.02,par:[.6,.6],mx:.3,my:.8,sm:1.2,ab:.1,sq:.5},cu:[6,4,0],co:[-78,0,-56, -92,70,-48, -58,136,-34, 2,166,-12, 56,168,6, 98,146,14]},
  G={cz:{p:[4,54,34],yw:.3,ro:-.04,par:[1,1],fe:[.4,.4],sm:1.3,ab:.35,sq:.6},cu:[10,6,0],tr:{y:-8,ro:.09},co:[-74,2,-54, -78,80,-44, -28,140,-28, 40,132,-10, 82,76,4, 102,12,16]},
  R_={cz:{p:[2,60,34],par:[.1,.1],mx:1,my:-.3,sm:1.2,ab:.4},tr:{y:7,ro:-.05},co:[-76,2,-54, -90,74,-48, -50,138,-34, 14,156,-18, 62,128,-6, 92,76,4]};
 E=anima(E,[[-1,{}],[1.8,A,"o"],[2.2,A],[3.4,V,"i"],[5,G,"i"],[6.6,G],[7.8,R_,"o"],[9.6,entre(E,R_,{},.6),"io"],[11.7,{},"io"]],f);E.colaF=f>2&&f<10;E.gotea=0;E.lg=[.5,.5,.4,.3,.14,.08,.08,.2,.35,.5,.55,.55][f];E.w=f*.5;if(f===5)E.cz.p=[E.cz.p[0],E.cz.p[1]-3,E.cz.p[2]];
 function pt(k){return function(e){return pt3(e.co,k)}}
 E.antes=function(L,E,C,H){if(f===4||f===5){var H2=function(k){return H(k+(f===4?.7:.4))};estela(L,C,H2,pt(5),1.5,13,AGU)}};
 E.despues=function(L,E,C,H){var y=C1.pro([0,0,20])[1]+8;if(f===5){destello(L,232,y-6,28,20,9,3,AGU);rafaga(L,232,y-6,9,24,48,4,AGU,5,-PI*.98,-.1)}if(f>=5&&f<11){var t=(f-5)/5.2;ola(L,206,y+6,44,66,t,-1,3);gotas(L,226,y-10,10,86,t,6);aro(L,214,y+4,150,.25+t*.7,AGU,2.4)}};return E};
/* ── especial: se llena de aire, le brillan las branquias y se cura solito ── */
D1.esp=function(f,n,E,w){var v=f>=4&&f<=8,q=(f-4)/5,S={cz:{p:[-2,72,28],yw:.36,pi:.14,ro:.03,ab:0,sm:.55,ca:1.6,par:[1,1],fe:[.45,.45],sq:-.4,k:1.16,an:40},cu:[0,8,0],bq:{al:[12,10,10],ab:1.16,l:1.16,vi:1,cae:-.3},tr:{y:-4,ro:0}},P={cz:{p:[0,60,32],ab:.5,sm:-.3,ca:.1,par:[.2,.2],an:50}};
 E=anima(E,[[-1,{}],[1.2,{cz:{p:[-4,66,24],pi:.24,ab:.7,sm:.3,ca:0,par:[.5,.5]},cu:[-2,6,0]},"o"],[3,S,"x"],[8.4,S],[9.6,P,"o"],[11.7,{},"io"]],f);var pu=v?sin(q*TAU*2):0;if(v){E.cz.ca+=pu*.16;E.cz.k+=pu*.012;E.cz.p=[E.cz.p[0],E.cz.p[1]+pu*1.4,E.cz.p[2]];E.w=q*TAU}else E.w=f*.4;E.lu=f>1&&f<10;
 E.antes=function(L,E,C,H){if(f>2&&f<10){var c=C.pro(E.cz.p);[0,1].forEach(function(i){var u=md(v?q+i/2:.5+i*.3,1);L.f(function(X,Y){var d=Math.hypot(X-c[0],(Y-c[1]+14)*1.25),r=70+u*52;return ab(d-r)<2.6*(1.1-u)&&hh(fl(at(Y-c[1],X-c[0])*7),i,2)>.28},[4,4,259,190],LUZ,u<.5?3:2,{fx:1,li:-1})})}};
 E.despues=function(L,E,C,H){var c=C.pro(E.cz.p);if(f>1&&f<11)brillos(L,c[0],c[1]-14,96,72,9,v?q:f*.2,5,LUZ);if(f>8)for(var i=0;i<4;i++)burbuja(L,c[0]+30+i*11+(f-9)*8,c[1]+6-i*9-(f-9)*12,[4,6,3,5][i],AGU)};return E};
/* ── cansado: la barbilla ya no se levanta, se le caen las orejas y la cola ── */
D1.tired=function(f,n,E,w){var b=(1-cos(w))*.5,c=sin(w-.9);E=anima(E,[[0,{cz:{p:[4,51,38],yw:.42,pi:-.08,ro:.17,ab:.42,sm:.05,par:[.72,.76],fe:[.1,.1],mx:.2,my:-.7,cj:[-1.1,-1.1],sq:.85,lx:9,ls:0},cu:[0,-8,0],bq:{al:[-34,-40,-34],ab:.95,vi:0,cae:.95},tr:{y:-3,ro:.03},co:[-80,0,-60, -104,34,-58, -114,68,-54, -106,96,-50, -88,98,-46, -80,78,-42]}]],0);E.cz.p[1]+=b*4;E.cz.sq-=b*.7;E.cz.ab+=b*.14;E.cu[1]+=b*6;E.br=b*3;E.cz.ro+=c*.012;for(var i=2;i<6;i++)E.co[i*3+1]+=sin(w-i*.6)*i*.9;E.gotea=1;return E};
/* ── golpe ── */
D1.hit=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[-20,70,14],yw:.1,pi:.2,ro:-.22,ab:.75,sm:-.9,par:[1,.96],fe:[.5,.5],cj:[1,1],sq:.5},cu:[-10,4,-6],tr:{y:7,ro:-.09},bq:{al:[30,34,30],ab:1.1,cae:-.5}}],[1,{cz:{p:[-14,66,20],yw:.16,ro:-.14,ab:.5,sm:-.9,par:[.96,.96],fe:[.4,.4]},cu:[-6,2,-4],tr:{y:-4,ro:.05},bq:{al:[-10,-10,-10],cae:.4}},"o"],[2,{cz:{p:[4,57,36],ro:.12,ab:.2,par:[.5,.5],sm:-.2},tr:{y:3,ro:-.02}},"io"],[3,{cz:{par:[.4,.4]}},"io"]],f);E.w=f;
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(46,6,36));if(f===0){destello(L,c[0],c[1],22,22,9,2,BLA);rafaga(L,c[0],c[1],8,18,38,5,FLO,3)}gotas(L,c[0],c[1],9,60,.25+f*.24,7,-3,0)};return E};
/* ── burla: hace una bombota de chicle… de agua, se le truena en la nariz y se muere de risa ── */
D1.burla=function(f,n,E,w){var a=f<6,ri=f>6&&f<11?ab(sin((f-7)*PI*.5+.6)):0,P={cz:{p:[-4,64,30],yw:.5,pi:.1,ab:.1,sm:-.5,an:44,ca:1.1,par:[.1,.1],mx:.9,my:-.6,cj:[-.6,-.6]},cu:[-2,4,0],bq:{al:[8,8,8],cae:-.2}},J={cz:{p:[-6,72,26],yw:.36,pi:.22,ro:-.06,ab:1.05,sm:1.35,ca:.25,par:[.94,.94],fe:[.7,.7],sq:-.2},cu:[-4,8,0],bq:{al:[14,12,10],ab:1.1,vi:2}};
 E=anima(E,[[-1,{}],[1.4,P,"o"],[4.8,P],[5.6,{cz:{p:[-10,68,24],yw:.3,ab:.3,sm:-.4,par:[0,0],ca:0,pi:.1},bq:{al:[34,34,34]}},"o"],[7,J,"o"],[10,J],[11.8,{},"io"]],f);if(ri){E.cz.p=[E.cz.p[0],E.cz.p[1]+ri*8,E.cz.p[2]];E.cz.ro+=ri*.05;E.cz.ab-=ri*.3;E.cu=[E.cu[0],E.cu[1]+ri*6,0];E.tr.y+=ri*3-2;E.bI.m=[-60,29+ri*13,92]}E.w=f*.55;
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(0,-12,58)),r=[0,5,11,17,22,0][f]||0;if(r){L.f(function(x,y){var d=Math.hypot(x-c[0]-r*.7,y-c[1]);return d<=r&&(d>r-1.9||md((x-y)*.5+f*2,8)<1.4&&d<r*.86&&x<c[0]+r*.5)},[c[0]-r,c[1]-r-2,c[0]+r*2,c[1]+r+2],AGU,function(x,y){return y<c[1]-r*.1?5:4},{li:-1,fx:1});if(r>8){L.ell(c[0]+r*.35,c[1]-r*.45,r*.2,r*.14,AGU,5,{fx:1,li:-1})}}if(f===5){rafaga(L,c[0]+12,c[1],11,14,34,3,AGU,5);gotas(L,c[0]+12,c[1],10,50,.35,4,-PI,PI)}if(f===6)gotas(L,c[0]+12,c[1],10,50,.7,4,-PI,PI);if(f>6&&f<11){var e=C.pro(K.M.w(-52,26,30));gotas(L,e[0]-4,e[1]-4,3,26,md((f-7)*.5,1)*.8+.1,3,-2.9,-1.9)}};return E};
/* ── llega: la trajinera está sola; el agua se abomba y sale él, con todo y chinampa ── */
D1.entra=function(f,n,E,w){var sb=[250,236,206,150,74,4,-22,-14,0,0,0,0,0,0][f],arr={cz:{p:[-4,96,16],yw:.3,pi:.4,ro:-.04,ab:.9,sm:1.2,par:[1,1],fe:[.3,.3],sq:-.9},bI:{e:[-78,44,52],m:[-64,84,82],pi:.5},bD:{e:[82,42,54],m:[78,80,84],pi:.5},bq:{al:[-34,-36,-30],cae:.5}},cae={cz:{p:[0,51,38],pi:-.06,ab:.1,sm:1.2,sq:1.2,par:[.8,.8]},cu:[0,-5,0],bq:{al:[26,24,18],cae:-.3}},bos={cz:{p:[-2,70,28],pi:.2,ro:.02,ab:1.25,sm:.5,par:[1,1],fe:[.3,.3],sq:-.5},cu:[0,5,0],bq:{al:[-14,-14,-10],cae:.2}};
 E=anima(E,[[0,arr],[5.6,arr],[7.4,cae,"i"],[8,cae],[9.8,bos,"io"],[11,bos],[13,{},"io"]],f);E.sb=sb;E.tr={x:4,y:[0,2,5,10,13,4,-6,-12,-4,5,2,-2,0,0][f],z:70,ro:[0,.02,-.04,-.07,.06,.09,-.05,.07,-.04,.03,-.02,.01,0,0][f],yw:0};E.w=f*.5;E.gotea=f>10?1:0;if(f<2)E.solo=function(L,E,C){trajSola(L,E)};
 E.antes=function(L,E,C,H){var y=C1.pro([0,0,-10])[1];if(f>0&&f<4){var h=[0,8,20,34][f];L.cur([134-94,y+4,134-60,y-h*.7,134,y-h,134+58,y-h*.7,134+90,y+4],AGU,function(X,Y){return Y<y-h*.62+ab(X-134)*.1?5:Y<y-h*.3?4:3},{li:1})}};
 E.despues=function(L,E,C,H,K){var y=C1.pro([0,0,96])[1],yb=C1.pro([0,0,-20])[1],i;if(f>1&&f<9){var t=(f-2)/6.4;[[40,1],[222,2],[70,4]].forEach(function(q){corona(L,q[0],yb+12,28,70,t,q[1]+3,{n:6})});gotas(L,132,yb-20,16,130,t,3)}
  if(f>3&&f<8&&K){[[-50,10,6],[52,8,6],[-30,-16,40],[26,-20,40]].forEach(function(q,i){chorro(L,function(k){var e=H(k+.4),c=marcoCz(e.cz);return bajaC(C1,e.sb||0).pro(c.w(q[0],q[1],q[2]))},{n:f===7?2.5:4,g:5,piso:y-2,r:3.2,ph:f*2+i,ro:.45})})}
  if(f===7||f===8){[[70,1],[206,2]].forEach(function(q){corona(L,q[0],y+4,20,24,f===7?.2:.7,q[1],{n:5})})}};return E};
function trajSola(L,E){L.cy=C1.pro([0,0,70])[1]+1;trajAtras(L,C1,E.tr,{});L.cy=C1.pro([0,0,94])[1]+1;trajFrente(L,C1,E.tr,{});L.cy=C1.pro([0,0,112])[1]+1;maqueta1(L,C1,E.w);L.cy=null;for(var i=0;i<4;i++)burbuja(L,90+i*30+(E.w*6),150-i*7-E.w*20,3+i%3,AGU)}
/* ── fuera: bosteza, se va de espaldas y se queda dormido flotando, con la trajinera en la panza ── */
D1.ko=function(f,n,E,w){if(f>4){var t=mn(1,(f-4)/3),b=sin((f-7)/5*TAU);E.w=(f-5)*.7;E.po=1;E.solo=function(L,E,C){flota(L,C1,E,{fase:1,y:[-34,-10,3,-1,0,0,0][f-5],br:f>7?b:0,w:E.w,f:f,ro:f>8?[0,3.4,6.4][f-9]:0,sobre:function(L,p){if(f>5)barquita(L,p[0],p[1]+1-(f===6?10:0),1.15,[-.3,.12,-.05,.02,0,0][f-6])}});L.cy=C1.pro([0,0,112])[1]+1;maqueta1(L,C1,E.w);L.cy=null};
  E.despues=function(L){var y=C1.pro([0,0,30])[1];if(f<9){var u=(f-5)/4+.08;[[60,1],[130,2],[204,3]].forEach(function(q){corona(L,q[0],y+4,34,84*(1-(f-5)*.12),u,q[1]+2,{n:7})});gotas(L,132,y-20,14,120,u,5)}if(f>6)for(var i=0;i<2;i++)aro(L,132,y+2,122,md((f-7)*.2+i*.5,1),AGU,1.6)};return E}
 E=anima(E,[[0,{cz:{p:[-16,68,20],ro:-.2,yw:.2,ab:.5,sm:-.6,par:[.9,.5],mx:-.5,my:.6},tr:{y:5,ro:-.06},bq:{al:[20,20,20]}}],[1.4,{cz:{p:[12,60,30],ro:.2,yw:.5,ab:.3,sm:-.2,par:[.5,.8],mx:.6,my:.4},tr:{y:-3,ro:.05},bq:{al:[-20,-20,-20],cae:.6}},"io"],[2.8,{cz:{p:[-6,76,16],ro:-.1,pi:.4,yw:.2,ab:1.25,sm:.5,par:[1,1],fe:[.2,.2]},cu:[-4,6,-4],bI:{m:[-64,48,84],pi:-.3},bD:{m:[68,46,86],pi:-.3}},"o"],[4,{cz:{p:[-20,80,-6],ro:-.26,pi:.7,yw:0,ab:.6,sm:1,par:[1,1]},cu:[-14,-4,-14],bI:{e:[-90,40,30],m:[-84,86,50],pi:.7},bD:{e:[70,40,30],m:[62,88,50],pi:.7},co:[-82,-20,-60,-104,10,-58,-112,44,-54,-100,76,-50,-76,86,-46,-60,74,-42]},"i"]],f);if(f===4)E.sb=46;E.gotea=0;E.w=f;return E};
/* ── se hunde: toma aire, jala la trajinera y se va para abajo ── */
D1.hunde=function(f,n,E,w){var P={cz:{p:[0,70,30],pi:.12,ab:0,sm:.6,ca:1.3,par:[.96,.96],fe:[.4,.4]},cu:[0,8,0],bq:{al:[20,20,18],cae:-.4,ab:1.1}};E=anima(E,[[-1,{}],[1.2,P,"o"],[7,P]],f);E.hun=[-2,-9,16,62,112,156,196,240][f];E.is=mx(0,E.hun*.3);if(f>5)E.isla=0;E.tr={x:4,y:0,z:70,ro:[0,-.02,.04,.09,.13,.16,.18,.2][f],yw:0};E.gotea=0;E.w=f*.5;E.po=[1,1,1,1,.96,.84,.66,.42][f];if(f>6)E.solo=function(){};
 E.despues=function(L,E,C,H){var y=C1.pro([0,0,40])[1],yb=C1.pro([0,0,-20])[1];if(f>1&&f<7){var t=(f-1.6)/5;[[46,1],[218,2]].forEach(function(q){corona(L,q[0]+(q[0]<132?1:-1)*f*5,yb+14,30,52,t,q[1]+3,{n:6})})}if(f>2)for(var i=0;i<5;i++)burbuja(L,96+i*18+hh(i,f,2)*8,y-8-hh(i,f,1)*[0,0,0,26,30,28,18,8][f],2.4+i%3*1.5*(f>6?.5:1),AGU);if(f===7){flor(L,140,y-2,5,FLO,{n:7,ct:4});hoja(L,136,y,2.7,8,2.4,CHI,3)}};return E};
/* ── sale: remolino, bulto de agua y brinca con salpicón ── */
D1.sale=function(f,n,E,w){var A={cz:{p:[0,86,24],pi:.36,ab:1.1,sm:1.2,par:[.1,.1],cj:[.6,.6],sq:-.9},cu:[0,8,0],bI:{e:[-84,46,52],m:[-74,82,80],pi:.6},bD:{e:[86,44,54],m:[80,80,82],pi:.6},bq:{al:[-36,-36,-30],cae:.5}},B={cz:{p:[0,50,38],pi:-.05,ab:.12,sm:1.2,sq:1.2,par:[.7,.7]},cu:[0,-6,0],bq:{al:[28,24,18],cae:-.4}};E=anima(E,[[0,A],[4.4,A],[6,B,"i"],[6.6,B],[9,{},"io"]],f);E.hun=[240,206,120,34,-16,-6,0,0,0,0][f];E.is=mx(0,E.hun*.3);if(f<2)E.isla=0;E.po=[.5,.8,1,1,1,1,1,1,1,1][f];E.tr={x:4,y:[0,0,0,0,6,-10,-4,4,1,0][f],z:70,ro:[.2,.2,-.1,-.14,-.08,.07,-.04,.02,0,0][f],yw:0};E.w=f*.5;E.gotea=0;if(f<1)E.solo=function(){};
 E.antes=function(L){var y=C1.pro([0,0,-10])[1];if(f===1||f===2){var h=[0,22,34][f];L.cur([50,y+6,80,y-h*.7,134,y-h,190,y-h*.7,220,y+6],AGU,function(X,Y){return Y<y-h*.62+ab(X-134)*.1?5:Y<y-h*.3?4:3},{li:1})}};
 E.despues=function(L,E,C,H){var y=C1.pro([0,0,40])[1],yb=C1.pro([0,0,-20])[1],i;if(f<2){for(i=0;i<3;i++)aro(L,132,y,96,md(1-f*.3-i/3,1),AGU,2.4);for(i=0;i<5;i++)burbuja(L,98+i*17,y-6-hh(i,f,1)*20,2.4+i%3,AGU)}if(f>1){var t=(f-2)/7;[[38,1],[224,2],[84,4],[180,5]].forEach(function(q){corona(L,q[0],yb+14,30,96,t,q[1]+3,{n:7})});gotas(L,132,yb-24,18,150,t,3)}};return E};
/* ═════════ 12 · FASE 2 · BAJO EL AGUA ═════════ nada hacia ti en espiral: se le ve la barbilla, la panza clara y todo lo que se ha tragado */
var ROW=["#2b0b32","#413a8c","#3f8fc0"],PAN=["#4a1f4c","#a0567e","#ef9a86","#ffc79a","#ffeab8","#fffbe4"],JAD=["#07222a","#0f5148","#1c8f6e","#4fd09a","#b8f7d0"];
var C2=camara(60,430,.0,382,202);C2.hx=138;
function base2(w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8),e=sin(w-2.7);return{w:w,br:b,
 cz:{p:[36+c*1.5,124+b*2.4,92],yw:.12+d*.03,pi:.3+c*.03,ro:.2+d*.03,k:.84,ab:.5+b*.06,sm:.9,par:[.12,.12],fe:[0,0],mx:-.1,my:-.5,cj:[.1,.1],ca:0,pa:0,sq:.05,an:74,lx:0,bz:0},
 es:[8+c,128+b*2,54, -34,132+b*1.6,26, -66,106+c*1.4,8, -70,68+c*1.4,-4, -44,34+d*1.6,-8, 2,18+d*2,0, 50,22+e*2.4,16, 88,46+e*3,30, 98,80+e*3.4,38],
 bI:{e:[-44,140,86],m:[-60+c*2,126+d*3,122],yw:-.5,pi:.95,ro:.45,c:[-.15,-.2,-.15,0],ab:1.3,k:1.16},bD:{e:[22,82,70],m:[30+c,64+d*2,88],l:1},
 pI:{r:[-88,46,16],t:[-94+c*2,23+d*3,44]},pD:{r:[-30,32,46],t:[-6+c*2,24+d*3,84],m:[.5,.55,-.5]},
 bq:{al:[0,0,0],ab:1,vi:.3,cae:.1},rz:0,niv:0}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return mece(K?K(f,n,E,w):E)}
/* gira y sube la figura entera alrededor de la panza: E.rz en grados (positivo: baja el lado de la cola), E.dy en pixeles */
function mece(E){var a=(E.rz||0)*GR,c=cos(a),s=sin(a),dy=E.dy||0;function g(p){var o=p.slice();for(var i=0;i<p.length;i+=3){var x=p[i],y=p[i+1]-88;o[i]=x*c+y*s;o[i+1]=88-x*s+y*c+dy}return o}E.es=g(E.es);E.cz.p=g(E.cz.p);E.cz.ro+=a;["bI","bD"].forEach(function(k){E[k].e=g(E[k].e);E[k].m=g(E[k].m)});E.bI.ro=(E.bI.ro||0)+a;["pI","pD"].forEach(function(k){E[k].r=g(E[k].r);E[k].t=g(E[k].t)});var q=E.pI;q.t[1]=mx(q.t[1],23);q.r[1]=mx(q.r[1],43);q.t[0]=mx(q.t[0],-97);E.pD.t[1]=mx(E.pD.t[1],20);return E}
var R2=[24,33,39,36,27,19,13,8.5,3.4];
function cuerpo2(L,E,H,f){var hu=E.hun||0,C=bajaC(C2,hu),w=E.w,cz=E.cz,i,S=[],BD=u3([.42,-.3,.86]),lg=E.lg==null?.5:E.lg,ly=H.re(function(e){return e.cz.p[1]},.55,.45),lx=H.re(function(e){return e.cz.p[0]},.5,.45),by_=H.re(function(e){return e.es[7]},.45,.4);for(i=0;i<9;i++)S.push(pt3(H(mx(0,i-1)*lg).es,i));
 function ras(){if(hu)L.cy=213}
 function dirC(sg){return function(u){var i=mn(3,fl(u*4))+4,a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,-.2]}}
 var S4=S.slice(4);if(E.po!==0)remolino(L,C2,E.wr==null?w:E.wr,E,0);if(E.antes)E.antes(L,E,C,H,S);if(E.solo){E.solo(L,E,C,H);L.cy=null;if(E.despues)E.despues(L,E,C,H);return}
 ras();raices(L,C,S,H,w,lx);
 function cola(){aleta(L,C,S4,function(u){return mn(16,3+u*30)*pun(u)*(E.al||1)},dirC(1),BRA,{});aleta(L,C,S4,function(u){return mn(17,2+u*34)*pun(u)*(E.al||1)},dirC(-1),BRA,{})}
 cola();
 function pz(N){return p3(N,BD)}
 var vi=function(h,a,b,N,v,t){var q=pz(N);return q>.5?{R:CRE,t:t,RB:CRB}:null};
 pata2(L,C,E,"I",S);
 var R2b=R2.map(function(v,i){return v*(E.gr?E.gr[i]||1:1)}),P=colaP(E.colaF?S.slice(0,6):S,E.colaF?R2b.slice(0,6):R2b,0,{mt:vi,k:9}),br=E.br||0;P.push(EL(marco3(s3(m3(S[2],S[3],.42),[13+lx*.2,-4+by_*.35,12]),0,0,.5,1),0,0,0,32+br*1.6,38+br,30+br*2,{g:0,k:14,mt:function(x,y,z,N,v,t){var q=pz(N);return q>.2?{R:CRE,t:t,RB:CRB}:null}}));
 var F=bulto(L,C,P,{RB:ROW});if(F.g)barriga(L,C,F,S,w,E,[lx*.2,by_*.35]);
 pata2(L,C,E,"D",S);
 branquias(L,C,H,1,{t:-1,k:1.2,A:[[58,-26,46],[28,-24,50],[-4,-14,44]],cu:.4,punta:E.lu?LUZ:null});branquias(L,C,H,-1,{k:1.2,A:[[60,-26,46],[30,-24,50],[-2,-14,44]],cu:.4,punta:E.lu?LUZ:null});
 collar(L,C,S,w);if(E.colaF&&!E.colaT)colaFr();
 function colaFr(){/* la cola pasa por delante, en escorzo */aleta(L,C,S4,function(u){return mn(20,3+u*34)*pun(u)*(E.al||1)},dirC(1),BRA,{so:[2,5,1]});aleta(L,C,S4,function(u){return mn(20,2+u*38)*pun(u)*(E.al||1)},dirC(-1),BRA,{});bulto(L,C,colaP(S4,R2b.slice(4),0,{mt:vi,k:9}),{RB:ROW,so:[2,5,1]})}
 var K=cabezaP(asi(cz,{pa:(cz.pa||0)+cl(-ly*.45,-6,11),px:cl(lx*.35,-9,9)}),{}),FC=bulto(L,C,K.P,{RB:ROW,so:[-4,5,1]});if(FC.g)cara(L,FC,K,C,{bri:[[-30,40,-10,46]]});
 var b=E.bI,MH=marco3(b.m,b.yw,b.pi,b.ro,1);bulto(L,C,[CO(s3(S[1],[14,8,18]),b.e,14,11.5,{g:0}),CO(b.e,b.m,11.5,8.6,{g:0,k:5})].concat(manoP(MH,b.k||1,1,{c:b.c,ab:b.ab})),{RB:ROW,kg:.8,so:[2,4,1]});
 brote(L,C,E,S,w);if(E.colaF&&E.colaT)colaFr();L.cy=null;if(hu)corte(L,213,E,f);if(E.bu!==0)burbujas2(L,w,E);if(E.po!==0)remolino(L,C2,E.wr==null?w:E.wr,E,1);if(E.despues)E.despues(L,E,C,H,K,S)}
/* donde el cuerpo entra al remolino: labio de espuma */
function corte(L,y,E,f){var W=L.w,x,Y=y+MG;for(x=3+MG;x<W-3-MG;x++){var i=(Y-1)*W+x;if(L.r[i]&&L.r[i]!==AGU&&L.t[i]!=null){var d=rd(1.4*sin(x*.35+f));for(var k=-2;k<2;k++){var j=(Y+k+d)*W+x;L.r[j]=AGU;L.t[j]=k<0?5:4;L.l[j]=-3;L.k[j]=0}}}}
function pata2(L,C,E,s,S){var p=E["p"+s],h=s3(S[3],s==="I"?[-14,-8,-6]:[24,-26,18]),M=haciaM(p.r,p.t,[0,.4,1],1);bulto(L,C,[CO(h,p.r,18,12.5,{g:0,k:9}),CO(p.r,p.t,12.5,8.5,{g:0,k:6})].concat(manoP(p.m?marco3(p.t,p.m[0],p.m[1],p.m[2],1):marcoE(p.t,M.X,M.Y,M.Z,1),.95,1,{c:[.1,.05,.05,.1],ab:1.2})),{RB:ROW,kg:.8,so:s==="D"?[2,4,1]:0})}
/* panza a contraluz: adentro nadan la trajinera que se tragó y dos pescaditos */
function barriga(L,C,F,S,w,E,d){var c=C.pro(s3(m3(S[2],S[3],.42),[20+d[0],-4+d[1],40])),x=c[0],y=c[1],br=E.br||0,r=27+br,g=F.g;
 L.f(function(X,Y){var a=(X-x)/r,b=(Y-y)/(r*1.18);return a*a+b*b<1&&L.r[(fl(Y)+MG)*L.w+fl(X)+MG]===CRE},[x-r-2,y-r*1.3,x+r+2,y+r*1.3],PAN,function(X,Y){var a=(X-x)/r,b=(Y-y)/(r*1.18),d=a*a+b*b;return d<.42?4:d<.8?3:2},{en:g});
 var bx=x-3+sin(w)*2,by=y+4+cos(w)*1.5;L.cur([bx-14,by-2,bx-9,by+5,bx+8,by+5,bx+14,by-4,bx+6,by-1,bx-6,by-1],PAN,1,{en:g});L.rec(bx-8,by-10,2,9,PAN,1,{en:g});L.rec(bx+6,by-10,2,9,PAN,1,{en:g});L.cur([bx-11,by-9,bx-1,by-15,bx+11,by-9,bx,by-10],PAN,1,{en:g});
 [[0,-20,1],[9,17,-1]].forEach(function(q,i){var a=w+i*2.6,X=x+q[0]+cos(a)*7*q[2],Y=y+q[1]+sin(a)*3,s=sin(a)*q[2]>0?-1:1;L.ell(X,Y,4.4,2.3,PAN,2,{en:g});L.poly([X-s*3,Y,X-s*7.4,Y-2.8,X-s*7.4,Y+2.8],PAN,2,{en:g})})}
/* cuentas de jade tejidas con raíz */
function collar(L,C,S,w){var a=S[0],b=S[1],n=9;for(var i=0;i<n;i++){var u=i/(n-1),an=mz(-2.7,.5,u),p=m3(a,b,.35),q=C.pro([p[0]+cos(an)*30*.75-6,p[1]+sin(an)*33,p[2]+22+cos(an*1.1)*6]);if(i%3===1)hoja(L,q[0],q[1]+3,1.6+sin(w+i)*.25,9,2.4,CHI,3);L.ell(q[0],q[1],i%2?4.6:3.6,i%2?4.8:3.8,JAD,function(x,y,A){return A.nx*.5+A.ny*.7<-.35?4:A.ny>.45?2:3},{li:0})}}
/* la chinampa cuelga de cabeza por fuera de la curva: raíces y hojas como algas */
function raices(L,C,S,H,w,lx){var i,B=[[1,-22,38,0],[1.5,-38,30,1],[2,-46,16,2],[2.5,-50,2,3],[2.9,-46,-10,4],[3.3,-36,-22,5]];B.forEach(function(b,i){var k=fl(b[0]),p=m3(S[k],S[mn(8,k+1)],b[0]-k),q=C.pro(s3(p,[b[1],b[2],-14])),n=6,P=[],l=[24,30,24,28,26,24][i],a0=[-2.5,-2.75,2.95,2.75,2.6,2.3][i],x=q[0],y=q[1];P.push(x,y,2.6);for(var j=1;j<=n;j++){var a=a0+sin(w-j*.9+i*1.1)*.34+j*.1-cl(lx*.012*j,-.8,.8);x+=cos(a)*l/n;y+=sin(a)*l/n+j*.5;P.push(x,y,2.6*(1-j/n*.75))}
  L.tubo(P,i%2?CHI:TIE,function(x,y,A){return A.w<0?3:2},{li:0});for(j=1;j<n;j++){var X=P[j*3],Y=P[j*3+1],a=at(P[j*3+4]-P[j*3+1],P[j*3+3]-P[j*3]);hoja(L,X,Y,a+(j%2?1:-1)*.9+sin(w-j)*.2,8-j*.7,2.2,CHI,j%2?3:2)}});
 B.forEach(function(b,i){var k=fl(b[0]),p=m3(S[k],S[mn(8,k+1)],b[0]-k),q=C.pro(s3(p,[b[1]*.96,b[2]*.96,-10]));L.ell(q[0],q[1],11,10,CHI,function(x,y,A){return A.nx+A.ny<-.5?4:A.ny>.4?2:3},{li:0});if(i%2===0)flor(L,q[0]-5,q[1]-6+(i>3?6:0),5,[FLO,LIL,BRA][i/2],{C:FLO,ct:4})})}
/* brote de luz: el brazo que se regenera */
function brote(L,C,E,S,w){var b=E.bD,l=b.l==null?1:b.l,h=C.pro(s3(S[0],[4,-20,18])),e=C.pro(m3(s3(S[0],[4,-20,18]),b.e,l)),m=C.pro(m3(s3(S[0],[4,-20,18]),b.m,l)),i,pu=.5+.5*sin(w*2);
 for(i=0;i<8;i++){var a=i/8*TAU+w*.25,r=15+pu*3+(i%2)*3;L.ln([m[0]+cos(a)*r,m[1]+4+sin(a)*r,m[0]+cos(a)*(r+4),m[1]+4+sin(a)*(r+4)],LUZ,i%2?2:3,{fx:1,sb:1})}
 L.tubo([h[0],h[1],12,mz(h[0],e[0],.5),mz(h[1],e[1],.5),9.4,e[0],e[1],6.6],ROS,luzT(0),{li:0});
 var M=marcoP(m[0],m[1],at(m[1]-e[1],m[0]-e[0]),.9+pu*.08);function lz(x,y,A){return A.d<.34?4:A.d<.74?3:2}
 var g=L.tubo([mz(h[0],e[0],.72),mz(h[1],e[1],.72),7.4,e[0],e[1],6.6,m[0],m[1],5.4],LUZ,lz,{li:0});
 [[-6.4,8,-10,13],[-2.4,10,-3.4,18],[2.4,10,3.6,17.4],[6.2,7.6,10.4,12]].forEach(function(q){var a=M([2,q[0]*.5]),b=M([q[1],q[0]]),c=M([q[3],q[2]]);L.tubo([a[0],a[1],3,b[0],b[1],2.7,c[0],c[1],3.1],LUZ,lz,{li:1})});
 var a=M([2,0]);L.ell(a[0],a[1],6.2,6.2,LUZ,lz,{li:-1})}
function marcoP(x,y,a,k){var c=cos(a),s=sin(a);return function(p){var o=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*k;o.push(x+u*c-v*s,y+u*s+v*c)}return o}}
function burbujas2(L,w,E){var B=[[150,150,5],[176,120,3.4],[206,152,7],[186,176,3],[232,96,4],[128,176,3],[214,122,2.6],[158,186,2.4]];B.forEach(function(b,i){var u=md(w/TAU+i*.37,1),x=b[0]+sin(u*TAU+i)*3,y=b[1]+16-u*32,r=b[2]*(u<.12?u/.12:u>.9?(1-u)/.1:1);if(r>1)burbuja(L,x,y,r,AGU)})}
/* remolino que lo sostiene: listones de agua en espiral. fr 0 atrás, 1 enfrente */
function remolino(L,C,w,E,fr){var am=E.rm==null?1:E.rm,hr=E.rh==null?34:E.rh;var c=C.pro([0,0,10]),i,cx=c[0]-4,cy=212;if(!fr){L.ell(cx,cy+3,86*(E.po||1),10*(.4+.6*(E.po||1)),AGU,function(x,y,A){var e=md(sq(A.d)*3-w/TAU,1);return A.d>.86?4:e<.2?3:A.d>.5?2:1},{li:0})}
 for(i=0;i<3;i++){var a0=w/3+i*TAU/3,P=[],j,n=14;for(j=0;j<=n;j++){var u=j/n,a=a0+u*3.3,r=mz(80,34+hr*.12,u)*(E.po||1),z=sin(a)>0;if(z!==!!fr){if(P.length>8)break;P=[];continue}P.push(cx+cos(a)*r,cy-u*hr+sin(a)*r*.13,(1-ab(u-.4)*1.4)*4.2*am+.6)}if(P.length>8)L.tubo(P,AGU,function(x,y,A){return A.w<-.3?5:A.w<.35?4:3},{li:2,sb:0})}}
/* ═════════ 12b · FASE 2 EN MOVIMIENTO ═════════ */
function va(a,fn){return a.map(function(v,i){return fn(v,i%3,fl(i/3))})}
var AN2={cz:{p:[4,140,58],yw:-.02,pi:.46,k:.8,ro:.06,ab:.04,sm:.8,par:[0,0],fe:[.3,.3],mx:.1,my:-.6,cj:[1,1]},es:[-10,132,32, -42,128,14, -66,102,2, -66,68,-6, -46,42,-8, -12,32,0, 20,44,16, 34,68,28, 20,86,36],bI:{e:[-56,112,80],m:[-34,122,108],yw:.3,pi:.7,ro:.2,c:[.7,.7,.7,.8]},bD:{e:[8,84,62],m:[22,72,82]},bq:{al:[14,12,10],ab:1.15,cae:-.3}},
 ME2={cz:{p:[22,126,116],yw:.08,pi:.34,ro:.1,ab:1.45,sm:.95,par:[0,0],mx:0,my:-.5,cj:[1.1,1.1],k:.86,sq:-.7},es:[0,138,74, -34,142,40, -62,122,12, -70,86,-6, -50,48,-12, -8,26,-6, 42,22,8, 84,38,20, 100,68,28],bI:{e:[-40,120,100],m:[-60,96,140],yw:-.3,pi:.5,ro:.2,c:[.1,.1,.1,.1],k:1.1},bq:{al:[-24,-22,-18],cae:.3}},
 GO2={cz:{p:[10,90,148],yw:.12,pi:.0,ro:.14,ab:.03,sm:1.2,par:[1,1],fe:[.5,.5],k:1.04,sq:1.1,ca:.3,cj:[.6,.6]},es:[-2,116,92, -34,138,52, -62,126,18, -70,90,-4, -52,52,-12, -10,30,-6, 40,24,8, 82,40,20, 98,70,28],bI:{e:[-64,106,70],m:[-68,80,96],yw:-.5,pi:-.4,ro:.3,c:[.5,.5,.5,.5],k:1.1},bq:{al:[26,24,18],ab:1.1,cae:-.3,l:.9}};
D2.idle=function(f,n,E,w){var q=[0,0,0,0,0,0,0,.3,1,.5,.1,0][f],m=[-.1,-.1,0,.15,.25,.3,.2,.05,-.1,-.2,-.2,-.15][f];E.cz.par=E.cz.par.map(function(v){return mx(v,q)});E.cz.mx=m;E.bq.a1=[0,0,0,12,20,8,-6,-3,0,0,0,0][f];E.es=va(E.es,function(v,k,i){return k===1?v+sin(w-i*.55)*(1+i*.9):k===0?v+cos(w-i*.55)*i*.5:v});E.rz=sin(w-.5)*2.6;E.dy=sin(w)*3;var sa=sin(w*2);E.bI.m=[E.bI.m[0]+sa*4,E.bI.m[1]-2+cos(w*2)*2,E.bI.m[2]];E.bI.ro+=sa*.2;E.pD.t=[E.pD.t[0]+sin(w-1)*4,E.pD.t[1]+cos(w-1)*3,E.pD.t[2]];E.pI.t=[E.pI.t[0],E.pI.t[1]+sin(w-2)*4,E.pI.t[2]];E.bI.c=E.bI.c.map(function(v,i){return v+mx(0,sin(w-i*.5))*.25});return E};
/* ── nada: la onda le corre de la nariz a la punta de la cola ── */
D2.run=function(f,n,E,w){var s=sin(w),c=cos(w);E.es=va(E.es,function(v,k,i){return k===0?v-(i>5?5:0)+sin(w-i*.75)*(1.5+i*1.1)*(i===8?.7:1):k===1?v+cos(w-i*.75)*(1+i*1.1)+2:v});E.cz.p=[33+s*3,126+c*4,96];E.cz.ro=.12+s*.12;E.cz.yw=.2+c*.06;E.cz.ab=.35+s*.12;E.cz.my=0;E.cz.mx=.4;E.bq={al:[-24,-20,-14],ab:1,vi:1.5,cae:.45};E.bI.e=[-46,140+s*10,86];E.bI.m=[-58+c*9,114+s*13,114+c*9];E.bI.pi=.7+s*.7;E.bI.yw=-.5+c*.3;E.pD.t=[-6+s*8,24+c*8,84];E.pI.t=[-91-s*4,24-c*9,44];E.bD.m=[30+c*6,64+s*6,88];E.wr=w*2;E.rm=1.25;E.rz=-3+sin(w-.4)*6;E.dy=cos(w)*4;
 E.despues=function(L,E,C){for(var i=0;i<5;i++){var u=md(w/TAU+i*.21,1),x=30+i*46-u*34,y=[40,96,150,60,120][i]+u*8,l=16*sin(PI*u);if(l>4&&x>8)L.rec(rd(x),rd(y),rd(l),i%2?1:2,AGU,i%2?4:3,{fx:1,sb:1})}};return E};
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.7,AN2,"o"],[7,AN2]],f);var v=f>=4?(f-4)/4:0,t=f>2?tiembla(f,1.5):[0,0],m=sin(v*TAU*2);E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1]+t[1],E.cz.p[2]];if(f>3)E.es=va(E.es,function(x,k,i){return k===0&&i>4?x+sin(v*TAU*2-i*.6)*4:x});E.wr=w*2;E.rm=1+f*.08;E.rz=[-4,-8,-11,-12,-12,-13,-12,-13][f];E.dy=[-1,-3,-5,-6,-6,-5,-6,-5][f];E.w=f<4?f*.4:v*TAU;
 E.despues=function(L,E,C,H,K){var c=C.pro(E.cz.p),i;if(f>1)for(i=0;i<8;i++){var a=i/8*TAU+.3,u=1-md((f<4?f*.25:v)+i*.37,1),q=88+u*36,X=c[0]+cos(a)*q,Y=c[1]+sin(a)*q*.7;if(X>8&&X<256&&Y>8&&Y<200)burbuja(L,X,Y,2.4+u*2.4,AGU)}var e=C.pro(K.M.w(39,38,34));if(f>3)chispa_(L,e[0]+3,e[1]-3,f%2?8:5,FLO)};return E};
D2.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.7,AN2,"o"],[2,AN2],[3,ME2,"o"],[4,entre(E,ME2,GO2,.45),"l"],[5,GO2,"i"],[6.8,GO2],[8.6,{cz:{p:[32,118,104],ab:.1,ca:.8,par:[.6,.6],fe:[.4,.4],pi:.2}},"io"],[11.7,{},"io"]],f);if(f===4){E.cz.ab=1.55;E.cz.par=[0,0];E.cz.sq=-.8}if(f>7&&f<11){E.cz.ab=[.22,.04,.2][f-8];E.cz.ca=[.4,1,.5][f-8]}E.lg=[.5,.5,.5,.3,.25,.3,.5,.7,.6,.5,.5,.5][f];E.rz=[-6,-11,-12,0,7,9,8,6,4,2,1,0][f];E.dy=[-2,-5,-6,4,2,-4,-3,-1,1,2,1,0][f];E.w=f*.5;E.wr=f*.9;
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(4,-12,54));if(f===4)rafaga(L,c[0],c[1],11,74,112,4,AGU,4);if(f===5){destello(L,c[0],c[1]+4,46,26,11,3,FLO);rafaga(L,c[0],c[1]+4,13,50,92,4,FLO,3)}if(f===6)rafaga(L,c[0],c[1]+4,10,64,100,4,FLO,2);if(f>4&&f<11){var t=(f-5)/5.2;for(var i=0;i<9;i++){var a=i/9*TAU+.2,q=50+t*62;burbuja(L,c[0]+cos(a)*q,c[1]+sin(a)*q*.7-t*14,(3+i%3*1.6)*(1.15-t),AGU)}gotas(L,c[0],210,10,70,t,3)}};return E};
/* ── coletazo: recoge la cola y la pasa por enfrente, grandota ── */
D2.atb=function(f,n,E,w){var A={cz:{p:[22,130,84],yw:.34,ro:.0,par:[.15,.15],mx:.9,my:-.5,ab:.12,sm:1.1,cj:[.8,.8]},es:[2,130,50, -38,132,24, -68,106,8, -72,68,-6, -46,34,-10, 4,18,-6, 54,30,0, 86,70,0, 74,112,-4]},
  V={cz:{p:[30,134,84],yw:.3,ro:.06,par:[.3,.3],mx:.9,my:-.8,ab:.35,sm:1.1},es:[6,132,52, -36,136,26, -66,110,10, -70,70,-4, -44,36,-8, 8,24,4, 58,44,18, 98,80,30, 112,120,30]},
  G={cz:{p:[37,132,86],yw:.26,ro:.3,par:[.96,.96],fe:[.4,.4],ab:.5,sm:1.3},es:[12,134,52, -32,140,26, -64,112,10, -68,72,-4, -42,32,-6, 8,18,10, 52,16,28, 86,14,44, 108,14,56]},
  R_={cz:{p:[36,128,88],yw:.2,ro:.2,par:[.1,.1],ab:.6,sm:1.2,mx:.8,my:-.8},es:[10,130,52, -34,134,26, -66,108,10, -70,70,-4, -44,34,-8, 6,18,6, 54,26,26, 90,42,42, 110,72,50]};
 E=anima(E,[[-1,{}],[1.8,A,"o"],[2.2,A],[3.3,V,"i"],[5,G,"i"],[6.6,G],[7.9,R_,"o"],[9.6,entre(E,R_,{},.6),"io"],[11.7,{},"io"]],f);E.al=f>2&&f<9?1.2:1;E.lg=[.5,.4,.3,.12,.06,.04,.06,.25,.4,.5,.5,.5][f];E.rz=[-4,-9,-10,-6,-1,2,2,0,-3,-3,-1,0][f];E.dy=[1,3,4,3,0,-2,-1,1,2,1,0,0][f];E.w=f*.5;E.wr=f*.8;
 E.despues=function(L,E,C,H){if(f===4||f===5)estela(L,C,function(k){return H(k+.3)},function(e){return pt3(e.es,8)},1.5,14,AGU,{sb:1});if(f===5){destello(L,232,206,30,22,10,3,AGU);rafaga(L,232,206,10,28,54,4,AGU,5,-PI,-.1)}if(f>=5&&f<11){var t=(f-5)/5.2;ola(L,204,219,42,70,t,-1,3);gotas(L,224,200,12,96,t,6);aro(L,126,214,128,.2+t*.78,AGU,2.6)}};return E};
/* ── especial: se hace bolita, brilla, y el bracito de luz le crece completo ── */
D2.esp=function(f,n,E,w){var v=f>=4&&f<=8,q=(f-4)/5,S={cz:{p:[16,132,82],yw:.14,pi:.2,ro:.06,ab:0,sm:.7,ca:1.5,an:40,par:[1,1],fe:[.4,.4],sq:-.3},es:[-2,130,46, -38,132,22, -66,106,6, -68,70,-6, -46,38,-8, -4,24,0, 40,28,14, 70,50,26, 76,78,34],bI:{e:[-54,136,80],m:[-70,122,108],pi:1.1},bD:{e:[42,84,92],m:[72,98,108],l:1.12},bq:{al:[12,10,10],ab:1.15,l:1.15,vi:1,cae:-.3}};
 E=anima(E,[[-1,{}],[1.2,{cz:{pi:.42,ab:.7,sm:.3,par:[.5,.5]},bD:{l:.7}},"o"],[3.2,S,"x"],[8.4,S],[9.6,{cz:{ab:.6,sm:1.2,par:[.1,.1]},bD:{e:[40,90,92],m:[64,112,106],l:1.05}},"o"],[11.7,{},"io"]],f);var pu=v?sin(q*TAU*2):0;if(v){E.cz.ca+=pu*.15;E.bD.m=[E.bD.m[0]+pu*2,E.bD.m[1]+pu*3,E.bD.m[2]];E.w=q*TAU}else E.w=f*.4;E.wr=v?q*TAU*2:f*.6;E.rm=v?1.4:1.1;E.rh=v?60:34;E.lu=f>1&&f<10;E.br=v?pu:0;E.rz=[-2,-5,-7,-7,-7,-7,-7,-7,-7,-2,2,1][f]+(v?pu*1.6:0);E.dy=[0,1,2,3,3,3,3,3,3,2,1,0][f]+(v?pu*1.5:0);
 E.antes=function(L,E,C){if(f>2&&f<10){var c=C.pro([-4,92,20]);[0,1].forEach(function(i){var u=md(v?q+i/2:.4+i*.3,1);L.f(function(X,Y){var d=Math.hypot(X-c[0],Y-c[1]),r=78+u*40;return ab(d-r)<2.8*(1.1-u)&&hh(fl(at(Y-c[1],X-c[0])*7),i,2)>.28},[4,4,259,206],LUZ,u<.5?3:2,{fx:1,li:-1})})}};
 E.despues=function(L,E,C){var m=C.pro(E.bD.m);if(f>1&&f<11){brillos(L,m[0],m[1],44,44,6,v?q:f*.2,5,LUZ);brillos(L,120,120,100,80,6,v?q:f*.2,9,LUZ)}if(v)rafaga(L,m[0],m[1],8,22,30+pu*3,3,LUZ,3)};return E};
D2.tired=function(f,n,E,w){var b=(1-cos(w))*.5;E=anima(E,[[0,{cz:{p:[36,108,90],yw:.2,pi:.06,ro:.34,ab:.4,sm:.05,par:[.72,.74],fe:[.1,.1],mx:.1,my:-.7,cj:[-1.1,-1.1],sq:.5},es:[14,114,50, -28,122,24, -60,98,8, -66,62,-4, -44,32,-8, 0,16,0, 46,12,14, 84,18,26, 106,34,34],bI:{e:[-36,104,88],m:[-54,74,112],yw:-.3,pi:-.9,ro:.2,c:[.3,.35,.4,.5],ab:.9},bD:{e:[20,64,72],m:[24,44,86],l:.96},pD:{r:[-36,28,40],t:[-20,16,70]},bq:{al:[-34,-38,-34],ab:.95,vi:0,cae:.9}}]],0);E.es=va(E.es,function(v,k,i){return k===1?v+b*(i<4?4:1)+sin(w-i*.5)*i*.35:v});E.cz.p[1]+=b*4;E.cz.ab+=b*.12;E.br=b*2.4-1;E.rz=6+sin(w-.8)*1.4;E.dy=-4+b*3;E.wr=w;E.rm=.7;E.rh=16;return E};
D2.hit=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[12,138,70],yw:-.2,pi:.5,ro:-.1,ab:.8,sm:-.9,par:[1,1],fe:[.5,.5]},bI:{m:[-70,120,100],c:[-.3,-.3,-.3,-.2],k:1.05},bD:{l:.8},bq:{al:[30,32,28],ab:1.1,cae:-.5}}],[1,{cz:{p:[18,134,76],ro:0,ab:.5,sm:-.9,par:[1,1]},bq:{al:[-10,-12,-10],cae:.4}},"o"],[2,{cz:{p:[38,122,94],ab:.2,par:[.5,.5],sm:-.2}},"io"],[3,{cz:{par:[.4,.4]}},"io"]],f);E.es=va(E.es,function(v,k,i){return k===1?v+[8,-5,2,0][f]*sin(i*.9):k===0?v+[-4,-3,1,0][f]:v});E.w=f;E.rz=[-13,-8,4,1][f];E.dy=[0,-2,1,0][f];
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(40,0,40));if(f===0){destello(L,c[0],c[1],24,24,9,2,BLA);rafaga(L,c[0],c[1],8,20,42,5,FLO,3)}for(var i=0;i<6;i++)burbuja(L,c[0]+cos(i*1.1-2)*(20+f*14),c[1]+sin(i*1.1-2)*(20+f*12)-f*5,4.4-f*.8,AGU)};return E};
/* ── burla: se agarra la panza de risa, patalea y la trajinera de adentro brinca ── */
D2.burla=function(f,n,E,w){var ri=f>1&&f<11?ab(sin((f-2)*PI/3+.4)):0,J={cz:{p:[30,132,86],yw:.05,pi:.42,ro:-.02,ab:.95,sm:1.35,par:[.95,.95],fe:[.7,.7],ca:.2},bI:{e:[-50,112,84],m:[-28,94,96],yw:.5,pi:.1,ro:.4,c:[.2,.2,.2,.3]},bq:{al:[12,10,8],ab:1.1,vi:2}};E=anima(E,[[-1,{}],[2,J,"o"],[10,J],[11.8,{},"io"]],f);E.cz.p=[E.cz.p[0],E.cz.p[1]+ri*8-2,E.cz.p[2]];E.cz.ro+=sin(f*1.05)*.12;E.cz.ab-=ri*.3;E.br=ri*1.6;E.es=va(E.es,function(v,k,i){return k===1&&i<5?v+ri*3:k===0&&i>5?v+sin(f*1.05-i)*4:v});E.pD.t=[-6+sin(f*2.1)*7,24+ri*12,84];E.pI.t=[-94,22+(1-ri)*14,44];E.w=f*.55;var on=f>0&&f<11?1:.3;E.rz=sin(f*1.05)*6*on;E.dy=(ri*5-2)*on;
 E.despues=function(L,E,C,H,K){if(f>1&&f<11){var c=C.pro(K.M.w(0,-14,56));for(var i=0;i<6;i++){var u=md(f/8+i/6,1);burbuja(L,c[0]+30+sin(u*8+i)*8+u*20,c[1]+4-u*70,(3+i%3*2)*sin(PI*mx(.1,u)),AGU)}}};return E};
/* ── transformación: la fase 1 se deja ir al fondo y el remolino lo devuelve nadando ── */
D2.entra=function(f,n,E,w){if(f<4){var g=[1,3,4,6][f];E.po=0;E.bu=0;E.solo=function(L){var H=hist(pose1,"hunde",g,8);cuerpo1(L,H(0),H,g)};return E}
 var A={cz:{p:[22,134,90],yw:.0,pi:.6,ro:0,ab:1.2,sm:1.2,par:[0,0],cj:[.6,.6],sq:-.8},bI:{e:[-56,136,70],m:[-64,130,90],pi:1.2},bD:{l:.4},bq:{al:[-34,-34,-28],cae:.5}},B={cz:{p:[40,112,96],ro:.3,ab:.3,sm:1.2,par:[.9,.9],fe:[.4,.4],sq:.7},bD:{l:1.15},bq:{al:[22,20,16],cae:-.3}};E=anima(E,[[4,A],[7.6,A],[9.6,B,"io"],[10.2,B],[13,{},"io"]],f);E.hun=[0,0,0,0,190,140,64,8,-4,-3,0,0,0,0][f];E.wr=f*1.5;E.rh=[0,0,0,0,40,90,130,140,110,76,54,42,36,34][f];E.rm=[0,0,0,0,1.5,1.9,2,1.9,1.6,1.4,1.2,1.1,1,1][f];E.w=f*.5;E.lu=f<11;E.bu=f>10?1:0;E.rz=[0,0,0,0,-16,-14,-10,-8,-2,5,5,2,0,0][f];
 E.despues=function(L,E,C){var i;if(f<11){var t=(f-4)/6.8;[[48,1],[206,2]].forEach(function(q){corona(L,q[0],218,30,100,t,q[1]+3,{n:7})});gotas(L,126,190,16,150,t,3);brillos(L,126,120,110,90,8,f*.13,3,LUZ)}if(f===8||f===9)for(i=0;i<8;i++)burbuja(L,132+cos(i*.785)*(100+f*2-16),110+sin(i*.785)*78,5-(f-8)*2+i%2,AGU)};return E};
D2.hunde=function(f,n,E,w){E=anima(E,[[-1,{}],[1.2,AN2,"o"],[7,entre(E,AN2,GO2,.3)]],f);E.hun=[-3,-9,20,66,112,150,190,240][f];E.wr=f*1.5;E.rh=[34,44,70,90,84,60,36,14][f];E.rm=[1,1.3,1.6,1.7,1.6,1.3,.9,.5][f];E.po=[1,1,1,1,1,.9,.7,.42][f];E.bu=0;E.rz=[-3,-8,-2,8,16,20,22,22][f];E.w=f*.5;if(f>6)E.solo=function(){};
 E.despues=function(L,E,C){if(f>1&&f<7){var t=(f-1.6)/5;[[60,1],[196,2]].forEach(function(q){corona(L,q[0],218,28,60,t,q[1]+3,{n:6})})}if(f>2)for(var i=0;i<6;i++)burbuja(L,92+i*15+hh(i,f,2)*8,206-hh(i,f,1)*[0,0,0,40,40,32,20,10][f],(2.4+i%3*1.5)*(f>6?.6:1),AGU);if(f===7){hoja(L,132,214,2.7,8,2.4,CHI,3);flor(L,136,212,4.6,LIL,{n:7,C:FLO,ct:4})}};return E};
D2.sale=function(f,n,E,w){var A={cz:{p:[24,133,92],pi:.6,ro:.02,ab:1.25,sm:1.2,par:[0,0],cj:[.6,.6],sq:-.9},bI:{e:[-56,134,72],m:[-64,128,92],pi:1.2},bq:{al:[-34,-34,-28],cae:.5}},B={cz:{p:[40,112,96],ro:.3,ab:.2,sm:1.2,par:[.8,.8],sq:.8},bq:{al:[24,22,16],cae:-.4}};E=anima(E,[[0,A],[4.4,A],[6.4,B,"io"],[7,B],[9.2,{},"io"]],f);E.hun=[240,196,112,28,-4,-3,0,0,0,0][f];E.wr=f*1.5;E.rh=[20,60,110,130,110,80,56,42,36,34][f];E.rm=[.8,1.4,1.8,1.9,1.7,1.4,1.2,1.1,1,1][f];E.po=[.5,.85,1,1,1,1,1,1,1,1][f];E.bu=f>7?1:0;E.w=f*.5;E.rz=[-14,-14,-12,-9,-6,2,6,4,1,0][f];if(f<1)E.solo=function(){};
 E.despues=function(L){var i;if(f<2)for(i=0;i<6;i++)burbuja(L,96+i*14,206-hh(i,f,1)*30,2.4+i%3,AGU);if(f>0){var t=(f-1)/7.6;[[46,1],[84,3],[206,2]].forEach(function(q){corona(L,q[0],218,28,104,t,q[1]+3,{n:7})});gotas(L,126,190,18,160,t,3)}};return E};
D2.ko=function(f,n,E,w){if(f>4){var b=sin((f-7)/5*TAU);E.w=(f-5)*.7;E.po=0;E.bu=0;E.solo=function(L,E){charco(L,C1,{x:-4,z:24,rx:114,rz:128},E.w,{});flota(L,C1,E,{fase:2,y:[-34,-10,3,-1,0,0,0][f-5],br:f>7?b:0,w:E.w,f:f,brote:1,ro:f>8?[0,3.4,6.4][f-9]:0,sobre:function(L,p){if(f>5)[[-16,2,5,FLO],[-5,-3,6,LIL],[7,-2,5.4,FLO],[17,3,4.6,BRA]].forEach(function(q){hoja(L,p[0]+q[0],p[1]+q[1]+2,2.4,8,2.4,CHI,3);flor(L,p[0]+q[0],p[1]+q[1],q[2],q[3],{C:FLO,ct:4})})}})};
  E.despues=function(L){if(f<9){var u=(f-5)/4+.08;[[60,1],[130,2],[204,3]].forEach(function(q){corona(L,q[0],214,34,84*(1-(f-5)*.12),u,q[1]+2,{n:7})});gotas(L,132,180,14,120,u,5)}if(f>6)for(var i=0;i<2;i++)aro(L,132,212,122,md((f-7)*.2+i*.5,1),AGU,1.6)};return E}
 E=anima(E,[[0,{cz:{p:[14,136,74],pi:.4,ro:-.06,ab:.6,sm:-.6,par:[.9,.5]},bq:{al:[20,20,20]}}],[1.4,{cz:{p:[40,120,90],ro:.4,ab:.3,sm:-.2,par:[.5,.8]},bI:{m:[-64,96,112],pi:-.4},bq:{al:[-24,-24,-20],cae:.7}},"io"],[2.8,{cz:{p:[24,136,82],pi:.5,ro:.06,ab:1.2,sm:.5,par:[1,1],fe:[.2,.2]}},"o"],[4,{cz:{p:[16,132,70],pi:.7,ro:-.3,ab:.3,sm:1,par:[1,1]},bI:{e:[-56,136,60],m:[-70,146,80],pi:1.2}},"i"]],f);E.hun=[0,0,-4,16,84][f];E.wr=f*.8;E.rm=[1,.9,.8,.8,.8][f];E.rz=[-9,7,-7,-12,-16][f];E.w=f;return E};

/* ═════════ 13 · FASE 3 · LA LAGUNA QUE BRILLA ═════════ altísimo y visto desde el agua: abre los brazos para que lo carguen */
var C3=camara(20,430,.05,430,212);
function base3(w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8);return{w:w,br:b,
 cz:{p:[6+c*1.2,137+b*2,24],yw:-.16+d*.02,pi:-.04+c*.02,ro:-.1+d*.02,k:.82,ab:.55+b*.07,sm:1.05,par:[.1,.1],fe:[.1,.1],mx:-.1,my:-.5,cj:[-.25,-.25],ca:0,pa:0,sq:0,an:74,lx:0,bz:0},
 cu:[-2+c*.8,b*1.2,0],pa:[0,0],
 bI:{e:[-66,98+c*2,30],m:[-80+c*2,122+d*3,58],yw:-.35,pi:1.05,ro:.35,c:[-.15,-.2,-.12,.05],ab:1.3,k:1.05},bD:{e:[60,84+c*2,38],m:[70+c,92+d*3,80],yw:.25,pi:.75,ro:-.3,c:[.05,-.1,-.12,-.05],ab:1.3,k:1.05},
 pI:{p:[-38,0,26],a:-.28},pD:{p:[40,0,18],a:.3},co:[14,26,-34, 52,12,-44, 88,10,-40, 112,26,-34, 112,54,-30, 98,72,-28],
 bq:{al:[0,0,0],ab:1,vi:.2},cl_:[1,1],niv:0}}
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(st!=="idle"&&!CIC[st])E=base3(0),E.w=w;return K?K(f,n,E,w):E}
var OP={R:NOC,RB:NOB,V:NOP};
function pec(x,y,z,l){for(var i=0;i<l.length;i+=4){var a=x-l[i],b=y-l[i+1],c=z-l[i+2];if(a*a+b*b+c*c<l[i+3]*l[i+3])return true}return false}
function cuerpo3(L,E,H,f){var hu=E.hun||0,C=bajaC(C3,hu),w=E.w,cz=E.cz,cu=E.cu,i,s,by=E.br||0,ag=E.niv+hu,ly=H.re(function(e){return e.cz.p[1]},.55,.42),lx=H.re(function(e){return e.cz.p[0]},.5,.45),pb=H.re(function(e){return e.cu[1]},.5,.36),px=H.re(function(e){return e.cu[0]},.5,.36);
 function ras(z){L.cy=C3.pro([0,0,z])[1]+1}
 if(E.po!==0)charco(L,C3,{x:0,z:0,rx:112*(E.po||1),rz:112*(E.po||1)},w,{});if(E.antes)E.antes(L,E,C,H);if(E.colu!==0){columna(L,C3,-1,E,w,0);columna(L,C3,1,E,w,0)}
 if(E.solo){E.solo(L,E,C,H);L.cy=null;if(E.despues)E.despues(L,E,C,H);return}
 var S=colaH(H,6,E.lg==null?.6:E.lg,cu),rr=[22,17,13,10,7,3];function dirC(sg){return function(u){var i=mn(4,fl(u*5)),a=S[i],b=S[i+1],t=u3([b[0]-a[0],b[1]-a[1],0]);return[-t[1]*sg,t[0]*sg,0]}}
 function cola(q){ras(q?60:-30);aleta(L,C,S,function(u){return mn(14,4+u*20)*pun(u)},dirC(1),NBR,{});if(q)aleta(L,C,S,function(u){return mn(10,3+u*14)*pun(u)},dirC(-1),NBR,{});L.cy=null;var F0=bulto(L,C,colaP(S,rr,0,{}),{R:NOC,RB:NOB,agua:ag,so:q?[1,5,1]:0});espuma(L,F0,f,{RR:NOB})}
 if(!E.colaF)cola(0);
 ras(24);branquias(L,C,H,1,A3);branquias(L,C,H,-1,A3b);L.cy=null;
 function bv(l){return function(x,y,z,N,v,t){if(z>l-ab(x)*.2&&y<.8)return{R:NOP,t:t};return null}}
 var MT=marco3(s3([0,0,0],cu),E.yt==null?-.08:E.yt,E.it||0,E.gi||0,1),P=[EL(MT,px*.8,70+pb,8,52+by*1.4,48+by,44+by*1.6,{g:0,k:16,mt:bv(.42)}),EL(MT,2,108,0,43+by*.6,34,34,{g:0,k:18,mt:bv(.5)}),EL(MT,0,40,-6,46,30,36,{g:0,k:14})];
 [["I",-1],["D",1]].forEach(function(z){var p=E["p"+z[0]],s=z[1],g=z[1]<0?1:2;P.push(CO(s3([s*28,46,4],cu),[p.p[0],p.p[1]+16,p.p[2]-8],25,19,{g:g,k:9}));P=P.concat(pieP(p,g))});
 var F=bulto(L,C,P,{R:NOC,RB:NOB,agua:ag,kg:2,reb:.6,luz:LK});espuma(L,F,f,{RR:NOB});
 if(F.g){L.cy=C3.pro([0,0,50])[1]+1;panza3(L,C,F,MT,w,by);guirnalda(L,C,H,w,lx,ly);L.cy=null}if(!hu)escurre3(L,C,H,w,E);
 if(E.colaF)cola(1);
 function brazos(){[["I",-1],["D",1]].forEach(function(z){var b=E["b"+z[0]],s=z[1],MH=marco3(b.m,b.yw,b.pi,b.ro,1),hb=MT.w(s*36,116,6);bulto(L,C,[CO(hb,b.e,17,13,{g:0}),CO(b.e,b.m,13,9,{g:0,k:5})].concat(manoP(MH,b.k||1,1,{c:b.c,ab:b.ab},{ye:NBR})),{R:NOC,RB:NOB,kg:.8,reb:.6,so:[1,5,1],agua:ag})})}
 if(!E.brF)brazos();
 var K=cabezaP(asi(cz,{pa:4+(cz.pa||0)+cl(-ly*.45,-6,10),px:cl(lx*.35,-9,9)}),OP),FC=bulto(L,C,K.P,{R:NOC,RB:NOB,so:[0,7,1],reb:.6,agua:ag});if(FC.g)cara(L,FC,K,C,CARA3);if(hu)espuma(L,FC,f,{RR:NOB});
 if(E.brF)brazos();
 L.cy=C3.pro([0,0,74])[1]+1;if(E.isla!==0)maqueta3(L,bajaC(C3,E.is||0),w);L.cy=null;if(E.despues)E.despues(L,E,C,H,K)}
var BO3=["#0a1030","#0f5f86","#17a3a8","#5fe6d0","#c8fff0"],OJ3=["#070a22","#2b2288","#a86af8","#ffa0ec","#fff0fa","#ffffff"];
var CARA3={R:NOC,bR:BO3,cR:NBR,ct:3,pR:LUZ,pt:3,OJ:OJ3,pecas:[[-20,40,2.2],[-8,54,1.6],[6,42,2.6],[20,52,1.5],[32,38,2],[-36,46,1.5],[14,28,1.4],[-6,30,1.3]]};
var A3={R:NBR,t:-1,k:1.2,A:[[74,-6,50],[42,-6,56],[8,-4,50]],punta:LUZ,cu:.35,fl:15},A3b={R:NBR,k:1.2,A:[[78,-4,52],[46,-4,58],[12,-2,52]],punta:LUZ,cu:.35,fl:15};
function pieP(p,g){var M=marco3(s3(p.p,[0,9,0]),p.a,-(p.pi||0),0,1),P=[EL(M,0,0,4,17,10,20,{g:g,k:8})],i;for(i=0;i<5;i++){var x=(i-2)*6.6;P.push(EL(M,x,-3.4,21-ab(i-2)*1.8,4.4,4.8,6,{g:g,k:2.4,mt:function(x,y,z){return z>.25?{R:NBR}:null}}))}return P}
/* lonjitas y ombligo: dos líneas que respiran y nada más */
function panza3(L,C,F,MT,w,by){function p(x,y){return C.pro(sup(F.P,MT.w(0,y,0),MT.d(x,0,60)))}
 var a=[],b=[],i;for(i=0;i<=6;i++){var u=i/6*2-1,q=p(u*34,38-by*.8-6*(1-u*u));a.push(q[0],q[1]);q=p(u*17+5,98+by-4*(1-u*u));b.push(q[0],q[1])}L.ln(a,NOP,2,{en:F.g,sp:1});L.ln(b,NOP,2,{en:F.g,sp:1});
 var o=p(3,60+by*.5);L.ln([o[0]-4,o[1]-2,o[0],o[1]+1,o[0]+4,o[1]-2],NOP,1,{en:F.g,sp:1});L.ln([o[0]-1,o[1]+3,o[0]+2,o[1]+3],NOP,4,{en:F.g});
 [[-30,82],[-36,72],[-27,64],[32,84],[37,74],[29,56],[-22,52]].forEach(function(t,i){var q=p(t[0],t[1]),r=1.5+(i%3)*.45+.35*sin(w+i*2);L.ell(q[0],q[1],r,r,LUZ,i%2?4:3,{en:F.g})})}
/* guirnalda de cempasúchil: lo que queda de la chinampa, colgada del cuello; se mece tarde */
function guirnalda(L,C,H,w,lx,ly){var E=H(0),c=E.cu,d=[cl(lx*.7,-16,16),cl(ly*.5,-10,16)],n=9,i,P=[];for(i=0;i<n;i++){var u=i/(n-1)*2-1,k=1-u*u;P.push(C.pro([c[0]+u*44+d[0]*k+sin(w-1)*1.6*k,c[1]+122-k*45+d[1]*k,30+k*24]))}
 for(i=0;i<n-1;i++)L.ln([P[i][0],P[i][1],P[i+1][0],P[i+1][1]],CHI,1,{g:2});
 P.forEach(function(q,i){hoja(L,q[0],q[1]+2,1.9+sin(w+i)*.2,10,2.6,CHI,3);hoja(L,q[0],q[1]+2,1.1+sin(w+i+1)*.2,9,2.4,CHI,2)});
 P.forEach(function(q,i){flor(L,q[0],q[1],i%2?5.2:6.4,i%2?BRA:FLO,{C:FLO,ct:4,n:7,a:i})})}
/* agua que le escurre: del codo, del cachete y de la muñeca, con memoria de por dónde pasó */
function escurre3(L,C,H,w,E){if(E.seco)return;var py=C.pro([0,0,30])[1];[["I",0],["D",2]].forEach(function(z){chorro(L,function(k){var b=H(k+.8)["b"+z[0]];return C.pro(s3(b.e,[0,-10,0]))},{n:8,g:3,piso:py,r:3,ph:w*2+z[1],ro:.5})})}
/* columna de agua: brota a su espalda y arriba se abre en plumas que se doblan y caen, como ala. s lado · fr 0 atrás, 1 espuma de abajo */
function veta(w,s){return function(X,Y,A){if(A.w*s<-.7)return 4;var v=sin(A.w*5.2+1.3*sin(A.s*.075-w)+s)+.55*sin(A.s*.16-w*2+A.w*3);return v>1.02?5:v>.35?4:v>-.75?3:2}}
function columna(L,C,s,E,w,fr){var a=E.cl_[s<0?0:1],b=C.pro([s*77,0,-34]),x=b[0],y=b[1]+4,h=a*150,i;if(a<.04)return;if(fr)return;
 function eje(u){return[x+s*(sin(u*2.6)*4+u*u*20)+sin(w-u*4)*1.8*u,y-h*u]}
 var K=[[.5,.62,30,18],[.66,.4,36,22],[.82,.12,38,24],[.97,-.3,34,24],[1,-1.15,26,16]];
 /* plumas: cada una sale de la columna, sube un poco y cae hacia afuera */
 K.forEach(function(k,i){var p=eje(k[0]),l=k[2]*mn(1,a*1.2)*(1+.05*sin(w-i*1.2)),an=-PI/2+s*(PI/2-.75+k[1]*.55-.2)+sin(w-i*.9)*.07,x1=p[0]+cos(an)*l*.55,y1=p[1]+sin(an)*l*.55,b2=an+s*.75,x2=x1+cos(b2)*l*.42,y2=y1+sin(b2)*l*.42,b3=b2+s*.75;var x3=x2+cos(b3)*l*.34,y3=y2+sin(b3)*l*.34,g=[7,7.6,7.6,7,5.6][i]*(.5+.5*a);if(x3>254||x3<9){x3=cl(x3,9,254)}
  L.tubo([p[0]-s*3,p[1]+8,g*.9,x1,y1,g,cl(x2,12,251),y2,g*.72,x3,y3,.8],AGU,function(X,Y,A){var q=A.w*s;return q<-.45?5:q<-.05?4:q<.55?3:2},{li:1,D:6});
  /* gotas que se desprenden de la punta */var u=md(w/TAU+i*.29,1),dy=u*u*46;if(y3+dy<214&&a>.5)L.tubo([x3+s*u*3,y3+4+dy,2.1*(1.1-u*.5),x3+s*u*2,y3-1+dy-u*4,.4],AGU,4,{li:1,v:1})});
 var P=[],n=8;for(i=0;i<=n;i++){var u=i/n,e=eje(u);P.push(e[0],e[1],mz(13,8,u)*(1+.09*sin(w*2-u*7)))}
 L.tubo(P,AGU,veta(w,s),{li:1,D:6});
 for(i=-2;i<3;i++){var u=.5+.5*sin(w*2+i*1.9);L.ell(x+i*6.6,y-1+ab(i)*1,6.4-ab(i)*.8,4.6+u*2.2,AGU,function(X,Y,A){return A.ny<-.1?5:4},{li:2})}}
/* ═════════ 13b · FASE 3 EN MOVIMIENTO ═════════ */
var AN3={cz:{p:[0,146,4],yw:-.22,pi:.2,ro:-.18,ab:.05,sm:.8,par:[0,0],fe:[.3,.3],mx:0,my:-.7,cj:[1,1]},cu:[-6,4,-8],bI:{e:[-74,112,16],m:[-84,146,34],pi:1.3,c:[.4,.4,.4,.5]},bD:{e:[68,104,20],m:[80,138,44],pi:1.25,c:[.4,.4,.4,.5]},bq:{al:[10,8,6],ab:1.1,cae:-.3},cl_:[1.08,1.08]},
 ME3={cz:{p:[6,140,62],yw:-.1,pi:.12,ro:-.04,ab:1.4,sm:.95,par:[0,0],mx:0,my:-.6,cj:[1.1,1.1],k:.84,sq:-.7},cu:[0,4,4],bI:{e:[-68,98,34],m:[-68,112,72],pi:.5,c:[.1,.1,.1,.1]},bD:{e:[66,92,36],m:[66,102,82],pi:.45,c:[.1,.1,.1,.1]},bq:{al:[-22,-20,-14],cae:.3}},
 GO3={cz:{p:[4,82,100],yw:-.02,pi:-.14,ro:.05,ab:.03,sm:1.2,par:[1,1],fe:[.5,.5],k:.94,sq:1.1,ca:.3,cj:[.6,.6]},cu:[2,-8,4],bI:{e:[-66,74,46],m:[-64,50,84],yw:-.2,pi:-.7,ro:.1,c:[.3,.3,.3,.4]},bD:{e:[64,70,48],m:[66,44,90],yw:.2,pi:-.7,ro:-.1,c:[.3,.3,.3,.4]},bq:{al:[24,20,16],ab:1.08,cae:-.3,l:.95}};
/* pide que lo carguen: abre y cierra las manos */
D3.idle=function(f,n,E,w){var q=[0,0,0,0,0,0,0,0,.3,1,.5,.1][f],g=mx(0,sin(w*2-.4))*.75,g2=mx(0,sin(w*2-1.1))*.75;E.cz.par=E.cz.par.map(function(v){return mx(v,q)});E.cz.mx=[-.1,-.1,.05,.2,.3,.25,.1,-.1,-.2,-.3,-.25,-.15][f];E.bI.c=E.bI.c.map(function(v,i){return v+g*(1-.1*i)});E.bD.c=E.bD.c.map(function(v,i){return v+g2*(1-.1*i)});E.bq.a1=[0,0,-10,-16,-6,4,2,0,0,0,0,0][f];for(var i=2;i<6;i++){E.co[i*3]+=sin(w-i*.6)*(i-1)*1.1;E.co[i*3+1]+=cos(w-i*.6)*(i-1)*1.3}return E};
/* ── camina como quien apenas aprendió: se bambolea y cada paso suena ── */
D3.run=function(f,n,E,w){var s=sin(w),c=cos(w),u1=mx(0,s),u2=mx(0,-s),bo=ab(s)*5;E.cu=[-2-s*9,bo-3,0];E.gi=s*.07;E.pI={p:[-38-u1*4,u1*17,26-c*13],a:-.28,pi:u1*.4};E.pD={p:[40+u2*4,u2*17,22+c*13],a:.3,pi:u2*.4};E.cz.p=[4-s*13,134+bo,26];E.cz.ro=-.04-s*.13;E.cz.yw=-.1+s*.1;E.cz.ab=.5+ab(s)*.2;E.bI.e=[-66-s*5,96+c*6,30];E.bI.m=[-80-s*6,116+c*14,58];E.bI.ro=.35+s*.2;E.bD.e=[60-s*5,84-c*6,38];E.bD.m=[70-s*5,96-c*14,76];E.bD.ro=-.3+s*.2;E.bq={al:[c*6,c*8,c*8],ab:1,vi:1.2,cae:.15};for(var i=1;i<6;i++){E.co[i*3]+=cos(w-i*.5)*(i)*1.6;E.co[i*3+1]+=ab(sin(w-i*.4))*i*1.4}
 E.despues=function(L,E,C){[[94,0],[176,6]].forEach(function(q){var t=md(f-q[1]-6,12);if(t<6){var u=(t+.4)/6;corona(L,q[0],222,24,30,u,q[1]+3,{n:5});gotas(L,q[0],214,6,50,u,q[1]+1)}})};return E};
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.7,AN3,"o"],[7,AN3]],f);var v=f>=4?(f-4)/4:0,t=f>2?tiembla(f,1.5):[0,0];E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1]+t[1]*.7-(f>3?1:0),E.cz.p[2]];E.w=f<4?f*.4:v*TAU;if(f>3){E.cz.ab=.04+(f%2)*.05;E.cu=[E.cu[0]+sin(v*TAU*2)*2,E.cu[1],E.cu[2]]}
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(0,-10,50));if(f>1)for(var i=0;i<8;i++){var a=i/8*TAU+.2,u=1-md((f<4?f*.25:v)+i*.37,1),q=30+u*52,X=c[0]+cos(a)*q*1.2,Y=c[1]+sin(a)*q*.8,g=1+u*1.4;if(X>8&&X<256&&Y>8)L.tubo([X,Y,g,X+cos(a)*8*u,Y+sin(a)*6*u,.4],LUZ,3,{fx:1,li:-1})}var e=C.pro(K.M.w(39,38,34));if(f>3)chispa_(L,e[0]+3,e[1]-3,f%2?8:5,LUZ);if(f>2)for(var i=0;i<2;i++)aro(L,132,216,120,1-md(v+i/2,1),AGU,1.8)};return E};
/* ── se deja caer con la boca por delante ── */
D3.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.7,AN3,"o"],[2,AN3],[3,ME3,"o"],[4,entre(E,ME3,GO3,.5),"l"],[5,GO3,"i"],[6.8,GO3],[8.8,{cz:{p:[6,122,44],pi:-.08,ab:.1,ca:.8,par:[.6,.6],fe:[.4,.4]},cu:[0,-3,2]},"io"],[11.7,{},"io"]],f);if(f===4){E.cz.ab=1.55;E.cz.par=[0,0];E.cz.sq=-.8}if(f>7&&f<11){E.cz.ab=[.2,.04,.22][f-8];E.cz.ca=[.4,1,.5][f-8]}E.w=f*.5;var ch=[1,1.05,1.1,1.06,1,.8,.84,.92,.98,1,1,1][f];E.cl_=[ch,ch];
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(2,-12,54));if(f===4)rafaga(L,c[0],c[1]-10,11,80,116,4,LUZ,3,-PI*.98,-.02);if(f===5){destello(L,c[0],c[1]+4,48,28,11,3,LUZ);rafaga(L,c[0],c[1]+4,13,52,96,4,LUZ,3)}if(f===6)rafaga(L,c[0],c[1]+4,10,66,102,4,LUZ,2);if(f>4&&f<11){var t=(f-5)/5.4;[[40,1],[224,2]].forEach(function(q){corona(L,q[0],221,28,74,t,q[1]+3,{n:6})});gotas(L,132,206,14,110,t,5);aro(L,132,219,126,.25+t*.7,AGU,2.6)}};return E};
/* ── coletazo: tuerce la panza y la cola barre el frente, levantando la laguna ── */
D3.atb=function(f,n,E,w){var A={cz:{p:[-4,140,18],yw:.3,ro:-.2,par:[.1,.1],mx:.9,my:-.8,ab:.12,sm:1.1},cu:[-6,2,0],yt:.25,gi:-.05,bI:{e:[-74,104,24],m:[-86,130,44]},bD:{e:[58,82,50],m:[60,62,86],pi:-.2},co:[18,28,-34, 60,18,-44, 98,18,-40, 112,42,-34, 112,76,-30, 100,98,-28]},
  V={cz:{p:[2,142,22],yw:.05,ro:-.02,par:[.3,.3],mx:0,my:-.9,ab:.4,sm:1.1},cu:[0,3,0],yt:0,co:[22,28,-16, 60,20,20, 92,20,52, 98,34,76, 82,46,92, 60,52,98]},
  G={cz:{p:[14,138,22],yw:-.4,ro:.12,par:[.95,.95],fe:[.4,.4],ab:.5,sm:1.35},cu:[6,-3,0],yt:-.35,gi:.05,bI:{e:[-62,108,40],m:[-72,128,64],pi:1.1},bD:{e:[72,96,20],m:[88,120,40],pi:1},co:[22,26,-10, 58,18,40, 40,14,86, -8,18,100, -56,28,94, -88,46,82]},
  R_={cz:{p:[10,136,24],yw:-.2,ro:.02,par:[.1,.1],ab:.7,sm:1.2,mx:-.6},cu:[2,1,0],yt:-.2,co:[22,26,-10, 60,18,34, 56,16,78, 14,20,96, -30,34,92, -52,56,86]};
 E=anima(asi(E,{yt:-.08,gi:0}),[[-1,{}],[1.8,A,"o"],[2.2,A],[3.3,V,"i"],[5,G,"i"],[6.6,G],[7.9,R_,"o"],[9.6,entre(asi(E,{yt:-.08,gi:0}),R_,{},.6),"io"],[11.7,{},"io"]],f);E.colaF=f>2&&f<10;E.seco=E.colaF;E.lg=[.5,.4,.3,.12,.08,.06,.08,.25,.4,.5,.6,.6][f];E.w=f*.5;
 E.despues=function(L,E,C,H){if(f===4||f===5)estela(L,C,function(k){return H(k+.4)},function(e){return pt3(e.co,5)},1.5,9,LUZ,{sb:0});if(f===5){destello(L,38,176,32,26,10,3,LUZ);rafaga(L,38,176,10,28,54,4,LUZ,3,-PI,PI*.2)}if(f>=5&&f<11){var t=(f-5)/5.2;ola(L,60,222,48,92,t,-1,3);gotas(L,48,190,12,110,t,6);aro(L,132,219,126,.2+t*.75,AGU,2.8)}};return E};
/* ── especial: se abraza solo, se infla y la laguna entera le contesta ── */
D3.esp=function(f,n,E,w){var v=f>=4&&f<=8,q=(f-4)/5,S={cz:{p:[4,136,30],yw:-.06,pi:.06,ro:-.03,ab:0,sm:.8,ca:1.6,an:40,par:[1,1],fe:[.45,.45],sq:-.3},cu:[-2,4,0],bI:{e:[-64,86,40],m:[-24,84,78],yw:1.25,pi:.15,ro:.1,c:[.2,.2,.2,.3]},bD:{e:[62,80,44],m:[26,72,84],yw:-1.25,pi:.15,ro:-.1,c:[.2,.2,.2,.3]},bq:{al:[6,4,4],ab:1.1,l:1.08,vi:1,cae:-.3},cl_:[1.12,1.12]};
 E=anima(E,[[-1,{}],[1.2,{cz:{p:[4,142,18],pi:.2,ab:.8,sm:.4,par:[.5,.5]},bI:{e:[-74,100,20],m:[-90,118,40]},bD:{e:[72,92,24],m:[84,104,52]}},"o"],[3.2,S,"x"],[8.4,S],[9.5,{cz:{p:[6,140,26],ab:1,sm:1.3,par:[.9,.9],fe:[.5,.5]},bI:{e:[-72,108,24],m:[-86,140,44],pi:1.2},bD:{e:[70,100,28],m:[80,130,56],pi:1.1}},"o"],[11.7,{},"io"]],f);var pu=v?sin(q*TAU*2):0;if(v){E.cz.ca+=pu*.15;E.cu=[E.cu[0],E.cu[1]+pu*1.6,0];E.br=pu*1.4;E.w=q*TAU}else E.w=f*.4;
 E.antes=function(L,E,C){if(f>2&&f<11){var c=C.pro([0,110,0]);[0,1].forEach(function(i){var u=md(v?q+i/2:.4+i*.3,1);L.f(function(X,Y){var d=Math.hypot(X-c[0],Y-c[1]),r=84+u*38;return ab(d-r)<3*(1.1-u)&&hh(fl(at(Y-c[1],X-c[0])*7),i,2)>.28},[4,4,259,206],LUZ,u<.5?3:2,{fx:1,li:-1})})}};
 E.despues=function(L,E,C){if(f>1&&f<11)brillos(L,132,120,112,96,12,v?q:f*.2,5,LUZ);if(v)for(var i=0;i<2;i++)aro(L,132,219,124,md(q+i/2,1),LUZ,2.2)};return E};
D3.tired=function(f,n,E,w){var b=(1-cos(w))*.5;E=anima(E,[[0,{cz:{p:[10,112,40],yw:-.1,pi:-.16,ro:.2,ab:.42,sm:.05,par:[.72,.76],fe:[.1,.1],mx:.1,my:-.8,cj:[-1.1,-1.1],sq:.6},cu:[2,-13,0],bI:{e:[-64,76,18],m:[-72,42,44],yw:0,pi:-1.15,ro:.1,c:[.3,.35,.4,.5],ab:.8},bD:{e:[62,70,22],m:[72,36,48],yw:0,pi:-1.15,ro:-.1,c:[.3,.35,.4,.5],ab:.8},bq:{al:[-38,-34,-26],ab:.95,vi:0,cae:.95},cl_:[.5,.46],co:[14,18,-34, 54,8,-44, 90,6,-40, 112,8,-34, 118,20,-30, 116,30,-28]}]],0);E.cz.p[1]+=b*5;E.cu[1]+=b*4;E.br=b*3-1;E.cz.ab+=b*.14;E.bI.m[1]+=b*3;E.bD.m[1]+=b*3;return E};
D3.hit=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[-14,144,4],yw:-.4,pi:.2,ro:-.34,ab:.8,sm:-.9,par:[1,1],fe:[.5,.5]},cu:[-9,3,-6],bI:{m:[-86,142,40],c:[-.3,-.3,-.3,-.2]},bD:{m:[84,122,60],c:[-.3,-.3,-.3,-.2]},bq:{al:[18,20,20],cae:-.5}}],[1,{cz:{p:[-8,140,10],ro:-.24,ab:.5,sm:-.9,par:[1,1]},cu:[-5,-2,-3],bq:{al:[-10,-12,-10],cae:.4}},"o"],[2,{cz:{p:[10,135,28],ro:-.04,ab:.2,par:[.5,.5],sm:-.2}},"io"],[3,{cz:{par:[.4,.4]}},"io"]],f);E.w=f;
 E.despues=function(L,E,C,H,K){var c=C.pro(K.M.w(44,0,40));if(f===0){destello(L,c[0],c[1],24,24,9,2,BLA);rafaga(L,c[0],c[1],8,20,42,5,LUZ,3)}gotas(L,c[0],c[1],10,70,.25+f*.24,7,-3,0)};return E};
/* ── burla: se ríe con las dos manos en la panza y chapotea con un pie ── */
D3.burla=function(f,n,E,w){var ri=f>1&&f<11?ab(sin((f-2)*PI/3+.4)):0,pi_=f>1&&f<11?mx(0,sin((f-2)*PI/1.5)):0,J={cz:{p:[2,142,20],yw:-.1,pi:.16,ro:-.12,ab:1,sm:1.35,par:[.95,.95],fe:[.7,.7],ca:.2},cu:[-3,2,0],bI:{e:[-66,82,40],m:[-34,70,72],yw:1.1,pi:.1,ro:.1,c:[.2,.2,.2,.3]},bD:{e:[64,76,44],m:[38,62,78],yw:-1.1,pi:.1,ro:-.1,c:[.2,.2,.2,.3]},bq:{al:[6,4,4],ab:1.06,vi:2}};E=anima(E,[[-1,{}],[2,J,"o"],[10,J],[11.8,{},"io"]],f);E.cz.p=[E.cz.p[0],E.cz.p[1]+ri*6-2,E.cz.p[2]];E.cz.ab-=ri*.35;E.cz.ro+=sin(f*1.05)*.06;E.cu=[E.cu[0],E.cu[1]+ri*5,0];E.br=ri*1.6;E.bI.m=[E.bI.m[0],E.bI.m[1]+ri*7,E.bI.m[2]];E.bD.m=[E.bD.m[0],E.bD.m[1]+ri*7,E.bD.m[2]];E.pD={p:[42,pi_*15,24],a:.4,pi:pi_*.5};E.w=f*.55;
 E.despues=function(L,E,C,H,K){if(f>1&&f<11){var c=C.pro(K.M.w(0,-12,54)),i;for(i=0;i<5;i++){var u=md(f/8+i/5,1);burbuja(L,c[0]-34-sin(u*8+i)*8-u*14,c[1]+6-u*50,(3+i%3*2)*sin(PI*mx(.1,u)),LUZ)}if(pi_<.3)gotas(L,186,216,7,46,.3+pi_,f,-2.4,-.3)}};return E};
/* ── transformación: el agua se apaga, se prende azul y él se levanta entre dos columnas ── */
D3.entra=function(f,n,E,w){if(f<4){var g=[1,3,5,6][f];E.po=0;E.colu=0;E.solo=function(L){var H=hist(pose2,"hunde",g,8);cuerpo2(L,H(0),H,g)};return E}
 var A={cz:{p:[4,150,14],yw:-.1,pi:.3,ro:-.06,ab:.1,sm:.8,par:[1,1],fe:[.2,.2]},bI:{e:[-60,84,40],m:[-40,70,76],yw:.9,pi:.3},bD:{e:[60,80,44],m:[42,62,80],yw:-.9,pi:.3},bq:{al:[-20,-30,-40],cae:.8,ab:.9}},B={cz:{p:[4,146,10],yw:-.12,pi:.24,ro:-.08,ab:1.35,sm:1.25,par:[0,0],cj:[.6,.6],sq:-.6},cu:[-2,4,0],bI:{e:[-74,114,20],m:[-86,148,40],pi:1.3,c:[-.2,-.2,-.2,0]},bD:{e:[70,106,24],m:[82,138,50],pi:1.2,c:[-.2,-.2,-.2,0]},bq:{al:[4,4,4],ab:1.08,l:1.08,vi:2}};E=anima(E,[[4,A],[7.6,A],[9,B,"x"],[11,B],[13,{},"io"]],f);E.hun=[0,0,0,0,220,168,100,34,-6,-2,0,0,0,0][f];var c=[0,0,0,0,.22,.55,.86,1.08,1.12,1.1,1.1,1.06,1.02,1][f];E.cl_=[c,c*.96];E.is=mx(0,E.hun*.2);if(f<6)E.isla=0;E.seco=f<9;E.w=f*.5;if(f>8&&f<12){var t=tiembla(f,1.4);E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1],E.cz.p[2]]}
 E.antes=function(L,E,C){if(f<9){var r=[46,74,98,110,116][f-4];L.f(function(X,Y){var a=(X-132)/r,b=(Y-212)/(r*1.5),d=a*a+b*b;var an=at(Y-212,X-132);return Y<214&&d<1&&d>.06&&md(an/PI*9+.25*sin(an*7),1)<.4},[6,6,257,214],LUZ,function(X,Y){var a=(X-132)/r,b=(Y-212)/(r*1.5);return a*a+b*b<.5?2:1},{fx:1,li:-1})}};
 E.despues=function(L,E,C,H,K){if(f<11){var t=(f-4)/6.8;[[70,1],[194,2]].forEach(function(q){corona(L,q[0],222,30,110,t,q[1]+3,{n:7})});gotas(L,132,196,18,160,t,3)}brillos(L,132,120,112,100,10,f*.13,3,LUZ);if(f>8&&f<12){var c=C.pro(K.M.w(0,-10,50));rafaga(L,c[0],c[1],12,72+(f%2)*6,104,f,LUZ,3,-PI,PI);aro(L,132,219,126,(f-8)*.3,LUZ,3)}};return E};
D3.hunde=function(f,n,E,w){var P={cz:{p:[4,140,14],pi:.1,ab:0,sm:.6,ca:1.4,an:44,par:[1,1],fe:[.4,.4]},cu:[-2,4,0],bI:{e:[-70,106,24],m:[-78,128,44],pi:1.25},bD:{e:[66,100,28],m:[74,126,54],pi:1.2},bq:{al:[10,6,4],ab:1.08,cae:-.4}};E=anima(E,[[-1,{}],[1.2,P,"o"],[7,P]],f);E.hun=[-2,-6,22,76,126,172,214,260][f];var c=[1,1.08,1.1,.94,.7,.44,.2,0][f];E.cl_=[c,c*.94];E.is=mx(0,E.hun*.25);if(f>4)E.isla=0;E.seco=1;E.w=f*.5;E.po=[1,1,1,1,.96,.86,.68,.42][f];if(f>6){E.solo=function(){};E.colu=0}
 E.despues=function(L){if(f>1&&f<7){var t=(f-1.6)/5;[[70,1],[194,2]].forEach(function(q){corona(L,q[0],221,30,64,t,q[1]+3,{n:6})})}if(f>2)for(var i=0;i<6;i++)burbuja(L,92+i*15+hh(i,f,2)*8,210-hh(i,f,1)*[0,0,0,40,40,32,20,10][f],(2.4+i%3*1.5)*(f>6?.6:1),LUZ);if(f===7){flor(L,134,211,4.8,FLO,{n:7,ct:4});hoja(L,130,213,2.7,8,2.4,CHI,3)}};return E};
D3.sale=function(f,n,E,w){var B={cz:{p:[4,146,10],yw:-.12,pi:.24,ro:-.08,ab:1.3,sm:1.25,par:[0,0],cj:[.6,.6],sq:-.7},cu:[-2,4,0],bI:{e:[-74,110,20],m:[-86,136,40],pi:1.3},bD:{e:[70,102,24],m:[80,126,50],pi:1.2},bq:{al:[-24,-24,-16],cae:.5}},P={cz:{p:[8,126,34],pi:-.12,ab:.15,sm:1.2,par:[.8,.8],sq:.7},cu:[0,-9,0],bI:{e:[-68,84,30],m:[-78,96,58],pi:.7},bD:{e:[62,74,40],m:[66,74,76],pi:.5},bq:{al:[18,14,8],cae:-.4}};E=anima(E,[[0,B],[4.4,B],[6,P,"i"],[6.7,P],[9.2,{},"io"]],f);E.hun=[260,214,120,30,-7,0,0,0,0,0][f];var c=[0,.3,.8,1.08,1.12,1.08,.92,.96,1,1][f];E.cl_=[c,c*.95];E.is=mx(0,E.hun*.25);if(f<2)E.isla=0;E.seco=f<5;E.po=[.5,.85,1,1,1,1,1,1,1,1][f];E.w=f*.5;if(f<1){E.solo=function(){};E.colu=0}
 E.despues=function(L){var i;if(f<2){for(i=0;i<3;i++)aro(L,132,217,96,md(1-f*.3-i/3,1),LUZ,2.4);for(i=0;i<6;i++)burbuja(L,96+i*14,206-hh(i,f,1)*30,2.4+i%3,LUZ)}if(f>0){var t=(f-1)/7.6;[[66,1],[132,3],[198,2]].forEach(function(q){corona(L,q[0],222,28,q[1]===3?60:110,t,q[1]+3,{n:7})});gotas(L,132,196,18,160,t,3)}};return E};
D3.ko=function(f,n,E,w){if(f>4){var b=sin((f-7)/5*TAU);E.w=(f-5)*.7;E.po=0;E.colu=0;E.solo=function(L,E){charco(L,C1,{x:-4,z:24,rx:114,rz:128},E.w,{});flota(L,C1,E,{fase:3,y:[-34,-10,3,-1,0,0,0][f-5],br:f>7?b:0,w:E.w,f:f,ro:f>8?[0,3.4,6.4][f-9]:0,sobre:function(L,p){if(f>5)[[-14,1,5.4,FLO],[-3,-3,4.8,BRA],[8,-1,5.4,FLO],[18,4,4.6,BRA]].forEach(function(q){hoja(L,p[0]+q[0],p[1]+q[1]+2,2.4,8,2.4,CHI,3);flor(L,p[0]+q[0],p[1]+q[1],q[2],q[3],{C:FLO,ct:4})})}});L.cy=C1.pro([0,0,112])[1]+1;barquita(L,30,210+sin(E.w),.9,.04*sin(E.w));L.cy=null};
  E.despues=function(L){if(f<9){var u=(f-5)/4+.08;[[60,1],[130,2],[204,3]].forEach(function(q){corona(L,q[0],214,34,96*(1-(f-5)*.12),u,q[1]+2,{n:7})});gotas(L,132,180,16,130,u,5)}if(f>6)for(var i=0;i<2;i++)aro(L,132,212,122,md((f-7)*.2+i*.5,1),LUZ,1.6);if(f>8)brillos(L,120,150,90,60,6,f*.17,3,LUZ)};return E}
 E=anima(E,[[0,{cz:{p:[-10,142,6],ro:-.3,ab:.6,sm:-.6,par:[.9,.5]},cu:[-8,2,-4],bq:{al:[10,14,14]}}],[1.4,{cz:{p:[18,130,24],ro:.24,ab:.3,sm:-.2,par:[.5,.8]},cu:[8,-4,0],bI:{e:[-60,90,24],m:[-70,66,50],pi:-.6},bD:{e:[70,86,24],m:[76,70,56],pi:-.4},bq:{al:[-24,-24,-20],cae:.7}},"io"],[2.8,{cz:{p:[2,140,10],pi:.26,ro:-.1,ab:1.25,sm:.5,par:[1,1],fe:[.2,.2]},cu:[-3,2,-6]},"o"],[4,{cz:{p:[-6,126,-30],pi:.6,ro:-.24,ab:.4,sm:1,par:[1,1]},cu:[-8,-10,-34],bI:{e:[-72,110,10],m:[-86,146,20],pi:1.3},bD:{e:[66,104,10],m:[78,140,26],pi:1.3}},"i"]],f);E.hun=[0,0,0,4,70][f];E.cl_=[[1,.9,.78,.56,.24][f],[1,.86,.7,.46,.16][f]];E.seco=1;E.w=f;if(f>3)E.isla=0;return E};

function maqueta3(L,C,w){var a=C.pro([-66,0,66]),b=C.pro([74,0,66]),x=a[0],y=a[1]+1;L.ell(x,y+1,24,5,CHI,function(X,Y,A){return A.ny<-.1?3:2},{li:0});ahuejote(L,x-14,y+1,40,sin(w)*1.2);ahuejote(L,x+13,y+1,30,sin(w-.8));casita(L,x-1,y+1,.9,{});pasto(L,x+20,y+2,3,5,w);
 barquita(L,b[0]+4,b[1]+1+sin(w)*1,1,sin(w-.6)*.05)}
function barquita(L,x,y,k,a){var M=function(p){var o=[],c=cos(a),s=sin(a);for(var i=0;i<p.length;i+=2){var X=p[i]*k,Y=p[i+1]*k;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o};L.poly(M([-19,-6,-14,2,15,2,21,-8,14,-6]),BRA,function(X,Y){return Y<y-3?3:2},{li:0});L.poly(M([-19,-7,21,-9,21,-6,-19,-4]),FLO,3,{li:0});[-13,12].forEach(function(u){L.poly(M([u-1,-7,u-1,-20,u+1,-20,u+1,-7]),AZT,3,{li:0})});L.cur(M([-17,-19,-8,-24,8,-24,17,-19,8,-20,-8,-20]),FLO,function(X,Y){return Y<y-21*k?4:2},{li:0,D:3});flor(L,M([12,-24])[0],M([12,-24])[1],3.4,BRA,{C:FLO,ct:4,n:5});flor(L,M([-12,-23])[0],M([-12,-23])[1],2.8,BLA,{C:FLO,ct:3,n:5})}
/* ═════════ REGISTRO ═════════ */
function fin(L){L.junta([OJO,BLA],1);var x,y,w=L.w,h=L.h;if(MG)return L.sal();for(y=0;y<h;y++)for(x=0;x<w;x++)if(x<2||y<2||x>w-3||y>h-3)L.r[y*w+x]=undefined;return L.sal()}
TALLER.ajoloteMG=function(v){MG=v};
var NFR={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12,hunde:8,sale:10},CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7,hunde:14,sale:14},VUE={tele:[.5,1],esp:[.334,.75]};
function FA(fn,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFR,cps:CPS,vuelta:VUE,u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.ajolote={fases:[FA(fase1,[147,115],22),FA(fase2,[185,43],33),FA(fase3,[131,43],40)]};
})();
