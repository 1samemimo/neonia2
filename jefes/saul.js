/* SAÚL · jefe amigo. Tres fases: De Mérida (hamaca y estelas), Rankeada (consola y manos de piedra), Guardián del cenote (serpiente emplumada).
   Motor propio: cada pixel guarda rampa + tono + capa. La luz se decide a mano por planos; sombra arrojada, línea entre piezas,
   contorno de tinta y contraluz se calculan sobre tonos, así nunca salen colores fuera de la paleta. Todo sale de articulaciones y parámetros. */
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
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a amarillo */
var PI6=["#2a1022","#5b2a33","#8f4c3c","#bd764b","#dfa069","#f7cd95"], /* piel morena */
 PEL=["#090613","#151028","#26204a","#454080","#7f7cc4"],                /* pelo negro */
 GUA=["#2d2950","#5f5c8e","#9c9cc6","#d6d6e6","#fdfbee"],                /* guayabera */
 MAN=["#33253f","#6b5566","#a08a7c","#cfba94","#f1e4bd"],                /* manta */
 PIE=["#110e20","#29263f","#474663","#6f7189","#a0a2a6","#d8d5bd"],      /* piedra */
 MUS=["#0f2226","#1d4a38","#3a7a3c","#79ad3f","#c8d95a"],                /* musgo */
 CEN=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],                /* luz de cenote */
 RAI=["#1c1120","#3d2734","#694638","#9c7348"],                          /* raíz */
 CUE=["#22101f","#4d2530","#844636","#b9743f","#e6ab5d"],                /* cuero */
 OJO=["#140a18","#3a1c24","#7a4526","#fdf6e6","#cbb9c9","#ffffff"];      /* ojo: 0 tinta 1 pupila 2 iris 3 blanco 4 blanco en sombra 5 brillo */
/* ═════════ 03 · CABEZA ═════════
   o={a:giro, yw:-1..1 hacia dónde ve la cara, par:0 abierto..1 cerrado, mx,my: mirada, cj:[alzaI,alzaD,ángI,ángD], bo:'sonrisa|plana|grito|diente|o', aud:0|'cuello'|'puestos', vis:0..1, dia:0..1, pe:[dx,dy] arrastre del pelo} */
function cabeza(L,X,Y,o){o=o||{};var a=o.a||0,yw=o.yw||0,G={},c=cos(a),s=sin(a);
 function P(p){return mv(p,X,Y,a)}
 function Q(x,y){return[X+x*c-y*s,Y+x*s+y*c]}
 var pd=o.pe||[0,0],f=yw*2.2;
 /* masa de atrás del pelo */
 var MS=[[-11,-7,5.4],[-12.4,-12.5,5.6],[-8.4,-17.6,6.4],[-1,-19.6,6.8],[6.6,-17.6,6.4],[11.6,-12.4,5.6],[11.4,-6.6,4.6],[0,-11,9],[-11.8,-2.6,3.4],[11.8,-2,2.8]];
 var gp=++L.n;
 MS.forEach(function(m,i){var k=mx(0,-(m[1]+4)/18),q=Q(m[0]+pd[0]*k,m[1]+pd[1]*k);L.ell(q[0],q[1],m[2],m[2]*.95,PEL,1,{g:gp})});
 G.pelo=gp;
 /* oreja del lado de la luz */
 var e=Q(-11.6+f*.35,2.2);G.or=L.ell(e[0],e[1],3,4.6,PI6,3,{});L.ell(e[0]+.6,e[1]+.4,1.5,2.7,PI6,1,{en:G.or});L.ell(e[0]-.4,e[1]-3,2,1.4,PI6,4,{en:G.or});
 /* cara: sien, pómulo, quijada en ángulo, barba partida */
 var fc=[-10.8,-10, -11,-3, -10.8,4, -10.2,9.2, -7,13, -4+f*.5,15.4, 0+f*.6,16, 4.6+f*.5,15.2, 8+f*.3,12, 10.2+f*.2,8, 10.8+f*.2,1, 10.8,-6, 9.6,-11, 0,-14];
 var F=G.cara=L.cur(P(fc),PI6,3,{D:5});
 /* plano de luz: frente, pómulo y quijada izquierda */
 L.cur(P([-11,-10,-9.6,2,-8.6,7,-5,5.6,-2.6,2.6,-3,-2,2,-5,2,-12]),PI6,4,{en:F});
 /* plano de sombra: costado derecho, baja por el pómulo a la quijada */
 L.cur(P([7.2+f*.4,-14,7+f*.4,-4,8.4+f*.4,1,5.6+f*.5,5.4,6.6+f*.4,9,3+f*.5,13,-2,14.4,-1,20,14,18,16,-10]),PI6,2,{en:F});
 L.cur(P([10+f*.3,-8,9.6+f*.3,2,8+f*.3,9,4+f*.4,14.6,0,15.6,4,20,16,10,14,-8]),PI6,1,{en:F});
 /* cuencas bajo la ceja */
 L.cur(P([-8.6+f,-3.4,-1.8+f,-2.6,-2+f,-.2,-8.4+f,0]),PI6,2,{en:F});L.cur(P([2+f,-2.6,8.4+f*.8,-3.4,8.4+f*.8,0,2.2+f,-.2]),PI6,2,{en:F});
 /* sombra que echa el pelo en la frente */
 L.cur(P([-13,-14,-11,-9.8,-6,-9.6,0,-10,6,-9.4,12,-8.6,13,-16]),PI6,1,{en:F});
 cara(L,Q,F,o,f);
 if(o.vis)visor(L,Q,P,F,o);
 /* flequillo y volumen de encima */
 peinado(L,Q,gp,pd,o);
 if(o.aud==="puestos")audPuestos(L,Q,P,o);
 return G}
var VIS=["#07283c","#0c566e","#1595aa","#3bd6da","#9ff8ec","#f3fffb"],NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"];
/* visor de vidrio: tiñe la piel, deja ver los ojos, marco de metal y reflejo en diagonal */
function visor(L,Q,P,F,o){var p=P([-11.4,-2.8,0,-3.4,11.4,-2.8,11.2,3.6,6,5.2,2,3.8,-2,3.8,-6,5.2,-11.2,3.6]),t=enP(p);L.tinte(t,cj(p),PI6,VIS,-1,F);
 var g=P([-7,-5,-4,-5,-9,7,-12,7]),g2=P([5,-5,6.6,-5,1.6,7,0,7]);[g,g2].forEach(function(q){var u=enP(q);L.tinte(function(x,y){return u(x,y)&&t(x,y)},cj(q),VIS,VIS,1,F)});
 L.ln(P([-11.6,-3.6,0,-4.2,11.6,-3.6]),VIS,5,{en:F});L.ln(P([-11.2,4,-6,5.6,-2,4.4,2,4.4,6,5.6,11.2,4]),VIS,1,{en:F})}
/* audífonos puestos: diadema sobre los rizos, copa con aro de luz y micrófono */
function audPuestos(L,Q,P,o){var b=P([-13.8,-2,-13.6,-11,-8.6,-18.4,0,-21,8.6,-18.4,13.6,-11,14,-2]),T=tr3(b,1.7),g=L.tubo(T,CHA,function(x,y,A){return A.w<-.1?3:2},{so:[1,2,1]});L.ln(sp(b,2,0,6),NEO,2,{en:g});
 [[-13.6,2.6,1],[14,2.6,.72]].forEach(function(e,i){var q=Q(e[0],e[1]),rx=5.2*e[2],ry=7.4;L.ell(q[0],q[1],rx,ry,CHA,function(x,y,A){return A.nx*-.5-A.ny*.7>.3?3:2},{so:[1,2,1]});L.ell(q[0],q[1]+.3,rx*.66,ry*.68,CHA,0,{});L.f(function(x,y){var d=Math.hypot((x-q[0])/(rx*.66),(y-q[1]-.3)/(ry*.68));return d<=1&&d>.55},[q[0]-7,q[1]-9,q[0]+7,q[1]+9],NEO,function(x,y){return y<q[1]?3:2},{li:-1})});
 var m=P([-13,8,-10,13,-4.4,13.4]);L.ln(m,CHA,1,{sp:1,g:2});var c=Q(-3.4,13.2);L.ell(c[0],c[1],1.8,1.6,CHA,3,{});L.pt(c[0]-.5,c[1]-.5,NEO,2,{})}
var CHA=["#0a0a1b","#171a38","#272d5e","#3f4e90","#7387ca"];
/* rasgos: se plantan pixel a pixel sobre su ancla girada */
function cara(L,Q,F,o,f){var q,par=o.par==null?.45:o.par,mxx=o.mx||0,cjj=o.cj||[0,1,0,0],i,K={},b=o.bo||"sonrisa";
 for(i=0;i<6;i++)K[i]=[PI6,i];K.K=[OJO,0];K.p=[OJO,1];K.i=[OJO,2];K.W=[OJO,3];K.w=[OJO,4];K.b=[OJO,5];K.h=[PEL,1];K.H=[PEL,2];K.n=[PEL,0];K.r=[BOC,1];K.R=[BOC,2];K.d=[BOC,3];K.D=[BOC,0];
 function M(ax,ay,rows,ox,oy){q=Q(ax,ay);L.mapa(q[0]+ox,q[1]+oy,rows,K,{en:F,g:F})}
 /* nariz ancha */
 M(f*1.3,4.4,[
 "...442...",
 "...4421..",
 "..444211.",
 ".44554221",
 ".13543211",
 "..1D11D1."],-4,-4);
 /* ojos: párpado con peso, pestaña gruesa, iris oscuro de dos tonos con brillo */
 function ojo(ax,d){var m=cl(rd(mxx),-1,1),est=par>.85?3:par>.3?1:par>-.5?0:-1,rows;
  function fila(t){var r="";for(var x=0;x<7;x++){var ch=x===0||x===6?(t===2?".":"w"):(d>0&&x>4||d<0&&x<1)?"w":"W",k=x-2-m;if(k>=0&&k<3)ch=t===0?(k===1?"K":est<1&&k===0?"b":"p"):t===1?(k===1?"K":"i"):"i";r+=ch}return r}
  if(est===3)rows=["........",".22222.","2222222","KKKKKKK",".1KKK1."];
  else if(est===1)rows=[".22222.","2222222","KKKKKKK",fila(0),fila(1).replace(/^w|w$/g,"."),".12221."];
  else if(est===0)rows=["2222222","KKKKKKK",fila(0),fila(1),fila(2).replace(/W/g,"w"),".11111."];
  else rows=["KKKKKKK",fila(0),fila(1),fila(1),fila(2),".11111."];
  M(ax,1,rows,-3.5,-3)}
 ojo(-5+f,-1);ojo(5.2+f*.8,1);
 /* cejas gruesas que actúan */
 function ceja(ax,al,an,d){var p=[],q1=Q(ax-(d<0?4.6:3),-4.2-al-an*d*-1),q2=Q(ax-d*-.6,-5.6-al),q3=Q(ax+(d<0?3:4.6),-4.2-al-an*d);L.tubo([q1[0],q1[1],d<0?.7:1.4,q2[0],q2[1],1.5,q3[0],q3[1],d<0?1.4:.7],PEL,1,{en:F});}
 ceja(-5.2+f,cjj[0],cjj[2],-1);ceja(5.2+f*.8,cjj[1],cjj[3],1);
 /* boca */
 if(b==="sonrisa")M(f*1.1+.6,10,["........K.","1.......1.","KKK...KK1.",".1KKKKK1..","..rRRr1...","...222...."],-5,-1);
 else if(b==="plana")M(f*1.1,10,["1.......1","KKKKKKKKK",".1rRRr1..","..2222..."],-4.5,-1);
 else if(b==="diente")M(f*1.1,9.6,["K.......K","KKKKKKKKK","KdddddddK",".KdddddK.","..KKKKK..","...222..."],-4.5,-1);
 else if(b==="grito")M(f*1.1,9,[".KKKKKKK.","KdddddddK","KDDDDDDDK","KDrrrrrDK","KDrRRRrDK",".KDDDDDK.","..KKKKK.."],-4.5,-1);
 else M(f*1.1,9.8,["..KKK..",".KDDDK.",".KDrDK.","..KKK..","..222.."],-3.5,-1);}
var BOC=["#1c0714","#7d2f3a","#c46a58","#fff4e4"];
/* rizos: silueta de copetes y comas de luz en hileras que siguen el cráneo */
function peinado(L,Q,gp,pd,o){var i,q,R=[
 /* x, y, radio, hacia dónde abre el rizo, tono del brillo */
 [-13.8,-4,3.2,2.6,2],[13.4,-5,3,5,1],[-15,-10,4.4,2.3,3],[14.2,-11,4,4.7,1],[-12,-17,4.8,2.7,3],[11.2,-17.6,4.6,4.2,2],[-5.6,-22,5,3.1,3],[4.4,-22.6,5.2,3.7,3],
 [-9.6,-11.6,4,2.4,3],[8.8,-12.4,4.2,4.1,1],[-2.4,-15.8,5,3,4],[4.8,-15,4.2,3.6,2],
 [-6,-11.4,2.8,2.6,3],[0,-12.2,3.2,3.2,2],[5.4,-11.4,2.6,3.8,2],[-11.6,-7.6,2.2,2.2,2]];
 for(i=0;i<R.length;i++)(function(r){var k=mx(0,-(r[1]+4)/18);q=Q(r[0]+pd[0]*k,r[1]+pd[1]*k);var X=q[0],Y=q[1],z=r[2],g=r[3],bb=[X-z-1,Y-z-1,X+z+1,Y+z+1],O={en:gp};
  L.ell(X,Y,z,z,PEL,1,{g:gp});
  function an(x,y){var a=at(y-Y,x-X)-g;a-=TAU*fl((a+PI)/TAU);return a}
  /* hueco del rizo: gancho de tinta que se enrosca */
  L.f(function(x,y){var d=Math.hypot(x-X,y-Y),a=an(x,y);return a>.9||a<-1.5?d<=z+.3&&d>z-.9:false},bb,PEL,0,O);
  L.f(function(x,y){var d=Math.hypot(x-X-cos(g)*-.6,y-Y-sin(g)*-.6);return d<z*.36},bb,PEL,0,O);
  /* banda de luz en coma, del grueso del mechón */
  L.f(function(x,y){var d=Math.hypot(x-X,y-Y),a=an(x,y),b=at(y-Y,x-X);return d<=z-.5&&d>z*.45&&ab(a)<1.3&&(b<-1||b>2.4)},bb,PEL,mn(r[4],2),O);
  if(r[4]>2)L.f(function(x,y){var d=Math.hypot(x-X,y-Y),a=an(x,y),b=at(y-Y,x-X);return d<=z-.7&&d>z*.45&&ab(a)<.9&&(b<-1.4||b>2.7)},bb,PEL,r[4],O)})(R[i])}
/* ═════════ 04 · PIEDRA TALLADA ═════════
   La talla es un mapa de alturas en medidas propias de la pieza; la luz sale de comparar alturas. Se puede inclinar, estirar en escorzo o agrandar y siempre se vuelve a tallar. */
function dens(p,x,y){var t=p[0],h=p[p.length-1],a,b,d,k;
 if(t==="r"){var X=ab(x-p[1]-p[3]/2)-p[3]/2+p[5],Y=ab(y-p[2]-p[4]/2)-p[4]/2+p[5];return mx(X,Y)<=p[5]&&Math.hypot(mx(X,0),mx(Y,0))<=p[5]?h:null}
 if(t==="o"){d=Math.hypot(x-p[1],y-p[2]);return d<=p[4]&&d>=p[3]?h:null}
 if(t==="d"){a=(x-p[1])/p[3];b=(y-p[2])/p[4];return a*a+b*b<=1?h:null}
 if(t==="l"){a=p[3]-p[1];b=p[4]-p[2];k=cl(((x-p[1])*a+(y-p[2])*b)/(a*a+b*b||1),0,1);return Math.hypot(x-p[1]-a*k,y-p[2]-b*k)<=p[5]?h:null}
 if(t==="v"){/* voluta: cx,cy,radio,sentido,ángulo de salida,grueso */a=x-p[1];b=(y-p[2]);d=Math.hypot(a,b);if(d>p[3]+p[6])return null;var q=(at(b,a)-p[5])*p[4];q-=TAU*fl(q/TAU);for(k=0;k<2;k++){var r=p[3]*(1-(q+k*TAU)/(TAU*1.55));if(r>0&&ab(d-r)<=p[6])return h}return null}
 if(t==="p")return p[1](x,y)?h:null;
 if(t==="a"){d=Math.hypot(x-p[1],y-p[2]);if(ab(d-p[3])>p[6])return null;var g=at(y-p[2],x-p[1])-p[4];g-=TAU*fl(g/TAU);return g<=p[5]?h:null}
 return null}
function pcaja(p){var t=p[0];if(t==="r")return[p[1],p[2],p[1]+p[3],p[2]+p[4]];if(t==="o")return[p[1]-p[4],p[2]-p[4],p[1]+p[4],p[2]+p[4]];if(t==="d")return[p[1]-p[3],p[2]-p[4],p[1]+p[3],p[2]+p[4]];if(t==="l")return[mn(p[1],p[3])-p[5],mn(p[2],p[4])-p[5],mx(p[1],p[3])+p[5],mx(p[2],p[4])+p[5]];if(t==="v")return[p[1]-p[3]-p[6],p[2]-p[3]-p[6],p[1]+p[3]+p[6],p[2]+p[3]+p[6]];if(t==="a")return[p[1]-p[3]-p[6],p[2]-p[3]-p[6],p[1]+p[3]+p[6],p[2]+p[3]+p[6]];return p[2]}
/* hornea la talla a una escala: alturas H y número de luz E */
function talla(W,H,e,P,se){var w=Math.ceil(W*e),h=Math.ceil(H*e),M=new Int8Array(w*h).fill(1),E=new Uint8Array(w*h),i,x,y;
 P.forEach(function(p){var lz=0,q=p;if(typeof p[0]==="number"){lz=p[0];q=p.slice(1)}var b=pcaja(q),x0=mx(0,fl(b[0]*e)-1),y0=mx(0,fl(b[1]*e)-1),x1=mn(w-1,Math.ceil(b[2]*e)+1),y1=mn(h-1,Math.ceil(b[3]*e)+1);for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){var v=dens(q,(x+.5)/e,(y+.5)/e);if(v!=null){i=y*w+x;if(v<0){M[i]=mx(0,M[i]+v)}else M[i]=v;E[i]=lz}}});
 /* desgaste: despostilla en racimos */
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(M[i]>1&&!E[i]&&vn(x/3.4/mx(1,e*.8),y/3/mx(1,e*.8),se||5)>.86)M[i]--}
 return{w:w,h:h,e:e,H:M,E:E,v:function(x,y){x=fl(x*e);y=fl(y*e);return x<0||y<0||x>=w||y>=h?-1:M[y*w+x]},g:function(x,y){x=fl(x*e);y=fl(y*e);return x<0||y<0||x>=w||y>=h?0:E[y*w+x]}}}
/* tono de la piedra en un punto de la talla */
function luzTalla(K,x,y,o){var e=1/K.e,h=K.v(x,y),a=K.v(x-e,y-e),b=K.v(x+e,y+e),t=h<=0?1:h===1?2:3;if(a<0)a=h;if(b<0)b=h;if(h>a&&h>1)t=h-a>1?5:4;else if(h>b&&h>1)t=2;else if(a>h&&h<=1)t=a-h>1?0:1;return t}
/* glifos inventados en 22 × 16: cartucho redondo con caras, barras, puntos, volutas, manos y agua */
function glifo(k,X,Y,lz){var q=[["r",0,0,22,16,4,3]],m=[lz];function l(a,b,c,d,r){q.push([lz,"l",a,b,c,d,r||.55,0])}function o(x,y,r){q.push([lz,"o",x,y,r-.55,r+.55,0])}function d(x,y,r){q.push([lz,"d",x,y,r,r,0])}
 function v(x,y,r,s,a){q.push([lz,"v",x,y,r,s,a,.6,0])}
 switch(k%9){
 case 0:o(8,8,4);d(8,8,1.2);l(14,3,14,13);l(17,5,20,5);l(17,8,20,8);l(17,11,20,11);break;
 case 1:l(3,11,19,11);l(3,13.4,19,13.4);d(5,5,1.7);d(11,5,1.7);d(17,5,1.7);break;
 case 2:v(7,8,4.6,1,0);v(15.5,8,4.2,-1,PI);break;
 case 3:/* perfil */l(5,4,13,3);l(13,3,17,7);l(17,7,14,9);l(14,9,15,12);l(15,12,8,13);d(10,7,1.4);v(5,9,2.6,1,0);break;
 case 4:l(4,4,18,4);l(4,12,18,12);l(4,8,8,6);l(8,6,12,9);l(12,9,18,7);break;
 case 5:o(11,8,5);l(11,3,11,13);l(6,8,16,8);d(3,3.4,.9);d(19,3.4,.9);d(3,12.6,.9);d(19,12.6,.9);break;
 case 6:/* mano */l(5,12,16,12);l(6,4,6,9);l(9,3,9,9);l(12,3,12,9);l(15,4,15,9);l(17.6,8,19,11);break;
 case 7:o(6.4,8,3.2);o(15.6,8,3.2);d(6.4,8,1);d(15.6,8,1);l(11,3,11,13);break;
 case 8:v(11,8,5.4,1,-1.2);d(4,4,1.1);d(18,12,1.1);l(17,4,20,4);break}
 return q.map(function(p){var n=typeof p[0]==="number"?1:0,t=p[n],r=p.slice();if(t==="r"||t==="o"||t==="d"||t==="v"){r[n+1]+=X;r[n+2]+=Y}else{r[n+1]+=X;r[n+2]+=Y;r[n+3]+=X;r[n+4]+=Y}return r})}
/* mascarón inventado de frente, 54 de ancho × 62 de alto: tocado, orejeras, ojos de lámpara, nariz de gancho, colmillos en voluta */
function mascaron(X,Y,v,lz){var q=[],M=function(){q.push([].slice.call(arguments))};
 /* tocado de plumas cortas y banda de cuentas */
 for(var i=0;i<7;i++){var a=-PI/2+(i-3)*.36,cx=27+cos(a)*12,cy=15+sin(a)*3;M("l",cx,cy,27+cos(a)*27,17+sin(a)*17,2.9,2);M("l",cx,cy,27+cos(a)*24,17+sin(a)*14.6,.5,0)}
 M("r",7,13,40,8,2,3);for(i=0;i<6;i++)M("d",11+i*6.4,17,1.9,1.9,i%2?1:0);
 /* orejeras */
 [[5.5,34],[48.5,34]].forEach(function(e){M("d",e[0],e[1],6,6.6,3);M("o",e[0],e[1],2.4,3.6,1);M(lz,"d",e[0],e[1],1.5,1.5,0);M("l",e[0],e[1]+8,e[0],e[1]+14,2.2,2);M("l",e[0],e[1]+17,e[0],e[1]+18,1.8,3)});
 /* cara */
 M("r",11,22,32,36,6,2);
 M("l",13,25.5,23,24,2.2,3);M("l",41,25.5,31,24,2.2,3);
 if(v===0){[[17.6,32],[36.4,32]].forEach(function(e,k){M("r",e[0]-5.4,e[1]-4.4,10.8,8.8,2.6,0);M("r",e[0]-4.6,e[1]-3.6,9.2,7.2,2,3);M(lz,"r",e[0]-3.4,e[1]-2.6,6.8,5.2,1.4,1);M("r",e[0]-1.1+(k?-1.2:1.2),e[1]-2.6,2.2,2.6,.3,3)})}
 else{[[17.6,32],[36.4,32]].forEach(function(e){M("r",e[0]-5.6,e[1]-3,11.2,7,3,3);M(lz,"l",e[0]-4.4,e[1]+2,e[0]+4.4,e[1]+2,.9,0);M("l",e[0]-4,e[1]-1.6,e[0]+4,e[1]-1.6,.5,2)})}
 /* nariz de gancho */
 M("r",23.4,26,7.2,14,2,3);M("d",27,41,6.4,4.6,3);M("d",23.6,42.2,1.3,1,0);M("d",30.4,42.2,1.3,1,0);M("l",27,28,27,37,.5,2);
 /* boca con diente en T y volutas */
 M("r",14.4,47.4,25.2,8.4,2.6,0);M("r",20,48,4.6,5.2,1,3);M("r",29.4,48,4.6,5.2,1,3);M("r",25.2,48,3.6,7,1,3);
 M("v",12,52.4,4.4,-1,.2,1.2,3);M("v",42,52.4,4.4,1,PI-.2,1.2,3);
 return q.map(function(p){var n=typeof p[0]==="number"?1:0,t=p[n],r=p.slice();r[n+1]+=X;r[n+2]+=Y;if(t==="l"){r[n+3]+=X;r[n+4]+=Y}return r})}
/* greca escalonada */
function greca(X,Y,W,h){var q=[],n=rd(W/12),p=W/n;for(var i=0;i<n;i++){var x=X+i*p;q.push(["r",x+.5,Y,p-1,h,0,2],["r",x+1.5,Y+1.4,p-3.4,1.6,0,0],["r",x+1.5,Y+1.4,1.6,h-3,0,0],["r",x+1.5,Y+h-3.2,p-6.4,1.6,0,0],["r",x+p-6.2,Y+5,1.6,h-6.6,0,0])}return q}
/* musgo en racimos con luz arriba y gotas que cuelgan. pts=[x,y,ancho,…] */
function musgo(L,pts,se,op){op=op||{};var g=++L.n;for(var i=0;i<pts.length;i+=3){var X=pts[i],Y=pts[i+1],W=pts[i+2],n=mx(2,rd(W/3.2));for(var j=0;j<n;j++){var x=X+(j+.5)*W/n-W/2,r=1.9+hh(i,j,se)*1.7,c=hh(j,i,se+3);L.ell(x,Y+c*1.4,r*1.15,r*.85,MUS,2,{g:g,en:op.en});if(c>.45)L.rec(rd(x)-1,Y,hh(j,2,se)>.6?1:2,3+rd(hh(i,j+9,se)*6),MUS,1,{g:g,en:op.en})}
  for(j=0;j<n;j++){x=X+(j+.5)*W/n-W/2;r=1.9+hh(i,j,se)*1.7;c=hh(j,i,se+3);L.ell(x-.5,Y+c*1.4-r*.32,r*.85,r*.42,MUS,3,{en:g});if(c>.55)L.rec(rd(x)-1,rd(Y+c*1.4-r*.6),2,1,MUS,4,{en:g})}}return g}
/* raíces que cuelgan: lista de [x,y,largo,ladeo,grueso], ph mueve la punta */
function raices(L,a,ph,R){a.forEach(function(r,i){var k=sin(ph+i*1.7)*1.6,x=r[0],y=r[1],l=r[2],d=r[3],g=r[4]||1.6;L.tubo([x,y,g,x+d*.3+(i%2?1.5:-1.5),y+l*.4,g*.8,x+d*.6-(i%2?1.4:-1.4)+k*.4,y+l*.72,g*.55,x+d+k,y+l,.45],R||RAI,luzT(0,3,2,1),{})})}
/* anillos de luz de cenote en el piso: elipses rotas en tramos */
function levita(L,x,y,rx,ry,ph,b){for(var k=0;k<2;k++){var q=1-k*.36,A0=ph*(k?-1:1);L.f(function(X,Y){var a=(X-x)/(rx*q),c=(Y-y)/(ry*q),d=sq(a*a+c*c),t=at(c,a)+A0;if(ab(d-1)>1.15/(ry*q)*(.55+.45*ab(c/d))+.02)return false;return md(t*(k?3:4)/TAU,1)<.74},[x-rx-2,y-ry-2,x+rx+2,y+ry+2],CEN,function(X,Y){return Y<y?1:k?3:2},{fx:1,sb:1})}}
/* lasca flotante con canto iluminado */
function lasca(L,x,y,r,se,R){var p=[],n=6;for(var i=0;i<n;i++){var a=i/n*TAU+se,q=r*(.7+hh(i,rd(se*10),4)*.5);p.push(x+cos(a)*q*1.15,y+sin(a)*q*.9)}var g=L.poly(p,R||PIE,3,{});L.poly([x-r*2,y+r*.2,x+r*2,y-r*.3,x+r*2,y+r*2,x-r*2,y+r*2],R||PIE,2,{en:g});L.poly([x-r*2,y-r*2,x+r*.2,y-r*2,x-r*.4,y-r*.1,x-r*2,y+r*.1],R||PIE,4,{en:g});return g}
/* ESTELA. o={x,y pie; w,h; a giro; d:[dx,dy] canto; K talla; borde:[puntos locales], lz:[brillo por número], som(x,y local)→tono extra} */
function estela(L,o){var c=cos(o.a),s=sin(o.a),G={},ct=mv(o.borde,o.x,o.y,o.a),n=ct.length,i;
 G.p=function(x,y){return[o.x+x*c-y*s,o.y+x*s+y*c]};
 /* canto: cada lado que mira hacia d */
 var ar=0;for(i=0;i<n;i+=2){var j=(i+2)%n;ar+=ct[i]*ct[j+1]-ct[j]*ct[i+1]}var sg=ar>0?1:-1;G.canto=++L.n;var lados=[];
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=ct[j]-ct[i],ey=ct[j+1]-ct[i+1],l=Math.hypot(ex,ey)||1,nx=ey/l*sg,ny=-ex/l*sg;if(nx*o.d[0]+ny*o.d[1]>.01)lados.push([i,j,nx,ny])}
 lados.sort(function(a,b){return a[3]-b[3]});
 lados.forEach(function(q){var a=q[0],b=q[1],t=q[3]<-.75?5:q[2]<-.4?4:q[3]<-.35?4:1,p=[ct[a],ct[a+1],ct[b],ct[b+1],ct[b]+o.d[0],ct[b+1]+o.d[1],ct[a]+o.d[0],ct[a+1]+o.d[1]];L.poly(p,PIE,function(x,y){var v=vn(x/5,y/7,o.se+20);return t===1?(v>.7?2:1):t===5?(v>.55?4:5):(v>.62?3:4)},{g:G.canto,li:0})});
 var K=o.K,W=o.w,H=o.h,lz=o.lz||[];
 function loc(x,y){var X=x-o.x,Y=y-o.y;return[X*c+Y*s+W/2,-X*s+Y*c+H]}
 G.cara=L.poly(ct,function(x,y){var q=loc(x,y),e=K.g(q[0],q[1]);return e&&lz[e]>0?CEN:PIE},function(x,y){var q=loc(x,y),e=K.g(q[0],q[1]);if(e&&lz[e]>0){var k1=1/K.e,ed=K.g(q[0]-k1,q[1])!==e||K.g(q[0]+k1,q[1])!==e||K.g(q[0],q[1]-k1)!==e||K.g(q[0],q[1]+k1)!==e;return(ed?2:3)+(lz[e]>.85?1:lz[e]>.4?0:-1)-(ed&&lz[e]>.85?1:0)}var t=luzTalla(K,q[0],q[1]);if(o.som){var d=o.som(q[0],q[1]);if(d)t=mx(t>0?1:0,t+d)}return t},{li:0});
 /* filo de luz arriba e izquierda del frente */
 for(i=0;i<n;i+=2){j=(i+2)%n;ex=ct[j]-ct[i];ey=ct[j+1]-ct[i+1];l=Math.hypot(ex,ey)||1;nx=ey/l*sg;ny=-ex/l*sg;var li=-.55*nx-.8*ny;if(li>.35)L.ln([ct[i],ct[i+1],ct[j],ct[j+1]],PIE,li>.7?5:4,{en:G.cara})}
 return G}
/* enredadera que cuelga por una orilla: p=[x,y,…] y hojas alternadas */
function enredadera(L,p,ph,se){var q=sp(p,2,0,6),n=q.length/2,i;for(i=0;i<n;i++)q[i*2]+=sin(ph+i*.35)*i/n*1.8;L.ln(q,MUS,1,{});for(i=2;i<n;i+=3){var x=q[i*2],y=q[i*2+1],d=(i/3|0)%2?1:-1,r=2.2+hh(i,1,se)*1.1;var g=L.cur([x,y,x+d*r*.9,y-r*.8,x+d*r*2,y+.4,x+d*r*1.1,y+r*.9],MUS,2,{D:4});L.cur([x,y-.4,x+d*r*.9,y-r,x+d*r*2,y,x+d*r,y+.2],MUS,3,{en:g,D:4})}}
/* proyección: cuadrilátero en pantalla → (u,v) de 0 a 1 en orden (0,0)(1,0)(1,1)(0,1) */
function homo(q){var x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],x3=q[6],y3=q[7],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,h=(dx1*dy3-dx3*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0,
 A1=e-f*h,B1=c*h-b,C1=b*f-c*e,D1=f*g-d,E1=a-c*g,F1_=c*d-a*f,G1=d*h-e*g,H1=b*g-a*h,I1=a*e-b*d;return function(x,y){var w=G1*x+H1*y+I1;return[(A1*x+B1*y+C1)/w,(D1*x+E1*y+F1_)/w]}}
/* cara tallada en escorzo: la talla K (W×H) se proyecta al cuadrilátero q y la luz se mide en pixeles de pantalla */
function losa(L,q,K,W,H,o){o=o||{};var h=homo(q),lz=o.lz||[],R=o.R||PIE,d=o.d||0;function at2(x,y){var p=h(x,y);return[p[0]*W,p[1]*H]}
 return L.poly(o.borde?o.borde:q,function(x,y){var p=at2(x,y),e=K.g(p[0],p[1]);return e&&lz[e]>0?CEN:R},function(x,y){var p=at2(x,y),e=K.g(p[0],p[1]);if(e&&lz[e]>0){var s=0,n=[[1,0],[-1,0],[0,1],[0,-1]];for(var i=0;i<4;i++){var z=at2(x+n[i][0],y+n[i][1]);if(K.g(z[0],z[1])!==e)s=1}return(s?2:3)+(lz[e]>.85?1:0)-(s&&lz[e]>.85?1:0)}
  var a=at2(x-1,y-1),b=at2(x+1,y+1),v=K.v(p[0],p[1]),va=K.v(a[0],a[1]),vb=K.v(b[0],b[1]);if(va<0)va=v;if(vb<0)vb=v;var t=v<=0?1:v===1?2:3;if(v>va&&v>1)t=v-va>1?5:4;else if(v>vb&&v>1)t=2;else if(va>v&&v<=1)t=va-v>1?0:1;t+=d;if(o.som)t+=o.som(p[0],p[1])||0;return cl(t,0,5)},{li:o.li==null?0:o.li,g:o.g,so:o.so})}
/* ═════════ EFECTOS DIBUJADOS ═════════ */
var POL=["#3a2b4b","#7b6779","#b7a290","#e4d5b2","#fff7de"];
/* nube de polvo: coliflor continua que nace flaca en el impacto y engorda; la luz solo toca los copetes de arriba. p=[x,y,r,…] */
function polvo(L,p,se,R){R=R||POL;var o={fx:1,li:-1},q=sp(p,3,0,8),n=q.length/3,B=[],i,ac=0,pr=0;for(i=0;i<n;i++){if(i)ac+=Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]);if(i&&ac<pr)continue;var r=q[i*3+2];pr=ac+r*.75;var k=B.length;B.push([q[i*3]+(hh(k,se,1)-.5)*r*.7,q[i*3+1]+(hh(k,se,2)-.5)*r*.5,r*(.8+hh(k,se,3)*.35)]);B.push([q[i*3]+(hh(k,se,5)-.5)*r*1.3,q[i*3+1]-r*(.5+hh(k,se,4)*.35),r*(.42+hh(k,se,6)*.25)])}
 function T(dx,dy,kx,ky,t,mi){B.forEach(function(b){if(b[2]>(mi||0))L.ell(b[0]+b[2]*dx,b[1]+b[2]*dy,b[2]*kx,b[2]*ky,R,t,o)})}
 B.forEach(function(b){L.ell(b[0],b[1],b[2]+1,b[2]*.9+1,R,0,o)});T(0,0,1,.9,1);T(-.12,-.2,.86,.68,2);T(-.2,-.36,.66,.46,3);B.forEach(function(b,i){if(i%2&&b[2]>1.8||b[2]>5)L.ell(b[0]-b[2]*.28,b[1]-b[2]*.5,b[2]*.42,b[2]*.26,R,4,o)})}
/* grieta en el piso: quiebra en zigzag y adelgaza */
function grieta(L,x,y,a,l,se){var p=[x,y],n=4;for(var i=1;i<=n;i++){var q=a+(i%2?.45:-.45)*(hh(i,se,3)*.8+.3);x+=cos(q)*l/n;y+=sin(q)*l/n*.62;p.push(x,y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}
/* chispa: rombo largo de luz */
function chispa(L,x,y,a,l,g,R){R=R||CEN;var c=cos(a),s=sin(a);L.poly([x-c*l*.3,y-s*l*.3,x-s*g,y+c*g,x+c*l,y+s*l,x+s*g,y-c*g],R,3,{fx:1});L.ln([x-c*l*.1,y-s*l*.1,x+c*l*.6,y+s*l*.6],R,4,{fx:1})}
/* barrido: media luna que nace en punta y engorda hacia donde va el golpe. p=[x,y,grueso,…] */
function barrido(L,p,R,op){var T=tubT(p,8),o={fx:1,li:-1};for(var k in op||{})o[k]=op[k];L.f(T.te,T.bb,R,function(x,y,A){if(A.w<-.55&&md(A.s+A.w*9,13)<4&&A.u<.8)return null;if(A.w>.62&&A.u<.6&&md(A.s,17)<6)return null;return A.w<-.25?2:A.w<.45?4:3},o)}
/* ═════════ 05 · CUERPO ═════════ */
var HMG=["#2a0b2f","#66154f","#ab1f5f","#e5465f","#ff9478"], /* magenta */
 HNA=["#47182c","#93382d","#d76a2a","#f7ab3e","#ffe291"],     /* naranja */
 HVI=["#160c30","#2f1c56","#523685","#7d59b4","#b08fdc"],     /* violeta */
 HTU=["#0b2c3e","#125a69","#1f9294","#58cdb8","#bdf4d8"],     /* turquesa */
 HCR=["#4a3a58","#93808c","#d9c6a6","#fff3d2","#ffffff"],     /* hilo crudo */
 MET=["#0d0c1a","#232338","#454663","#7b7f9c","#c3c8d6"],     /* metal oscuro */
 BOR=["#8d1f4e","#e0336a","#ff8a4c","#ffd257","#2f8f6a","#3fb7c9"]; /* bordado */
/* punto (s,w) de un tubo a pixeles */
function enTubo(T,s,w){var q=T.q,n=T.n,a=0,i;s=cl(s,0,T.L);for(i=0;i<n-1;i++){var dx=q[i*3+3]-q[i*3],dy=q[i*3+4]-q[i*3+1],l=Math.hypot(dx,dy);if(a+l>=s||i===n-2){var t=l?(s-a)/l:0,r=mz(q[i*3+2],q[i*3+5],t);return[q[i*3]+dx*t-dy/l*r*w,q[i*3+1]+dy*t+dx/l*r*w,at(dy,dx),r]}a+=l}}
/* adorno que vive sobre un tubo ya pintado: fo(s,w,A) → tono o null */
function sobre(L,T,R,g,fo){L.f(T.te,T.bb,R,function(x,y,A){return fo(A.s,A.w,A)},{en:g})}
function pinta(L,T,R,fo,op){return L.f(T.te,T.bb,R,fo||luzT(0),op)}
/* pliegues de tela: cada uno nace en un punto de tensión y se abre; lista de [x1,y1,cx,cy,x2,y2,grueso,tono] */
function pliegues(L,g,R,a){a.forEach(function(f){L.tubo([f[0],f[1],.5,f[2],f[3],f[6]||1,f[4],f[5],.3],R,f[7]==null?1:f[7],{en:g})})}
/* flor bordada de 5x5 */
var FLOR=[["..a..",".aba.","abcba",".aba.","..a.."],[".a.a.","abcba",".cdc.","abcba",".a.a."],[".aa.","abca","acba",".aa."],["a.a",".c.","a.a"]];
function flor(L,x,y,k,g,v){var c=[[1,0,3],[2,1,3],[5,1,3],[1,2,0]][v%4],K={a:[BOR,c[0]],b:[BOR,c[0]],c:[BOR,c[2]],d:[BOR,c[1]]},m=FLOR[k];L.mapa(x-m[0].length/2,y-m.length/2,m,K,{en:g});}
/* MANO de persona. x,y muñeca · a hacia dónde salen los dedos · es espejo del pulgar · R rampa. Regresa el centro de la palma */
function mano(L,x,y,a,tipo,es,R,k){R=R||PI6;k=k||1;es=es||1;var c=cos(a),s=sin(a),g=++L.n;function q(X,Y){return[x+(X*c-Y*es*s)*k,y+(X*s+Y*es*c)*k]}function dedo(p,r,t,op){var o=[];for(var i=0;i<p.length;i+=2){var u=q(p[i],p[i+1]);o.push(u[0],u[1],r*k*(i===0?1.05:i===p.length-2?.88:1))}return L.tubo(o,R,luzT(t||0),op||{})}
 function palma(p){var o=[];for(var i=0;i<p.length;i+=2){var u=q(p[i],p[i+1]);o.push(u[0],u[1])}return o}
 if(tipo==="puno"){L.cur(palma([-1,-3.2,3,-4.8,7.4,-4.6,8.6,0,7.4,4.6,3,4.8,-1,3.2]),R,3,{g:g});L.cur(palma([3,-5,9,-5,9,-1.6,3,-1.4]),R,4,{en:g});for(var i=0;i<4;i++)dedo([5.6,-3.7+i*2.5,8.2,-3.6+i*2.4],1.35,i<2?.2:-.1);dedo([1.6,4.6,5.2,4.4,7.8,1.8],1.6,0)}
 else if(tipo==="agarra"){L.cur(palma([-1,-3,2.6,-4.6,6.6,-4.2,7.4,0,6.6,4.2,2.6,4.6,-1,3]),R,3,{g:g});for(i=0;i<4;i++)dedo([4.4,-3.9+i*2.6,8,-4+i*2.55,9.4,-3.2+i*2.3],1.35,i<2?.2:-.1)}
 else if(tipo==="abierta"){dedo([1.4,4,4.6,7,6.6,9.4],1.6,0);L.cur(palma([-1,-3,2.6,-4.4,7,-4.2,8,0,7,4.2,2.6,4.6,-1,3]),R,3,{g:g});L.cur(palma([0,-4,8,-5,8,-1,1,-.6]),R,4,{en:g});var ab_=[-7.4,-2.6,2,6.4];for(i=0;i<4;i++)dedo([6.4,-3.2+i*2.1,10.4,-4.8+i*3,13.6+(i===1||i===2?1.4:0),ab_[i]],1.3,.05)}
 else{/* floja: dedos que caen */L.cur(palma([-1,-3,3,-4,7,-3.4,7.6,0,6.4,3.6,2.6,4,-1,3]),R,3,{g:g});for(i=0;i<4;i++)dedo([5.6,-2.6+i*1.9,9,-1.6+i*1.9,11,1+i*1.6],1.25,.05);dedo([2,3.4,5,5.6,7.4,6.6],1.4,0)}
 return q(5,0)}
/* pie con huarache: x,y tobillo · a hacia dónde apunta la punta */
function huarache(L,x,y,a,es,k){k=k||1;function M(p){return mv(p,x,y,a,(es||1)*k,k)}
 var s=L.cur(M([-6,4,-6,8.8,2,9.8,12,9.6,18,8.6,18.4,5.8,8,4]),CUE,1,{D:4});L.ln(M([-5.4,7,4,8,17,7]),CUE,3,{en:s});
 var p=L.cur(M([-3.6,-3,-5,2,-4.8,5.4,0,6.4,8,6.4,15,6.2,16.8,4.4,14,1.8,8,-.4,4.4,-3]),PI6,3,{D:4});
 L.cur(M([-1,-4,2,-1,8,.8,15,3.6,17,2,8,-3,4,-5]),PI6,4,{en:p});L.cur(M([-5,3.4,0,5,9,5.2,17,5,17,8,-5,8]),PI6,2,{en:p});
 L.ln(M([13.4,5.6,14.6,3]),PI6,1,{en:p});
 L.tubo(tr3(M([-4.8,1.8,0,2,4,-.6]),1.5*k),CUE,luzT(0,4,3,3),{});L.tubo(tr3(M([4.4,6.6,7.6,3.4,11.6,2.4]),1.6*k),CUE,luzT(0,4,3,3),{});L.tubo(tr3(M([5.4,-.6,8.6,2.6,11.6,6.4]),1.6*k),CUE,luzT(.1,4,3,3),{})}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],r);return o}
/* brazo: hombro, codo, muñeca. mg: qué tanto cubre la manga (0..1) */
function brazo(L,S,E,W,o){o=o||{};var g=++L.n,R=o.R||PI6,k=o.k||1,T=tubT([S[0],S[1],5.6*k,mz(S[0],E[0],.5)+(o.cb||[0,0])[0],mz(S[1],E[1],.5)+(o.cb||[0,0])[1],5.2*k,E[0],E[1],4*k,mz(E[0],W[0],.35),mz(E[1],W[1],.35),4.7*k,W[0],W[1],3*k],6);
 pinta(L,T,R,luzT(o.b||0),{g:g,so:o.so});var len=Math.hypot(E[0]-S[0],E[1]-S[1]);
 /* codo y antebrazo: racimos de músculo */
 sobre(L,T,R,g,function(s,w,A){var u=A.u;if(u>.58&&u<.8&&A.nx*-.55-A.ny*.7>.3&&A.nx*-.55-A.ny*.7<.62)return 5;if(ab(s-len)<2.2&&A.nx*-.55-A.ny*.7<-.2)return 1;return null});
 if(o.mg){var X=mz(S[0],E[0],o.mg),Y=mz(S[1],E[1],o.mg),dx=(E[0]-S[0])/len,dy=(E[1]-S[1])/len,M=tubT([S[0]-dx*3,S[1]-dy*3,7.4*k,mz(S[0],X,.5),mz(S[1],Y,.5),8.2*k,X,Y,8.6*k],6),lm=M.L;
  var gm=L.f(function(x,y){var r=M.te(x,y);return r&&((x-X)*dx+(y-Y)*dy)<1.4+(A.w*A.w)*-1.4},M.bb,o.RM||GUA,luzT(o.bm||.1),{so:[1,3,1]});
  sobre(L,M,o.RM||GUA,gm,function(s,w,A){var q=(M.L-s);if(q<3.4+0&&q>2.2)return 1;if(A.u>.25&&A.u<.85&&ab(w-.35+A.u*.3)<.09)return 1;if(A.u>.4&&ab(w+.2-A.u*.25)<.08)return 2;return null});
  if(o.puno)o.puno(L,M,gm)}
 return g}
/* audífonos al cuello */
function audCuello(L,x,y,a,d,b){var q=mv([-d,0,d,-1],x,y,a);[[q[0],q[1],1],[q[2],q[3],-1]].forEach(function(e,i){L.ell(e[0],e[1],5,6,MET,function(X,Y,A){return A.nx*-.5-A.ny*.7>.35?3:2},{so:[1,2,1]});L.ell(e[0]+(i?.6:-.2),e[1]+.4,3.3,4.2,MET,1,{});L.f(function(X,Y){var r=Math.hypot((X-e[0]-(i?.6:-.2))/3.3,(Y-e[1]-.4)/4.2);return r<=1&&r>.62},[e[0]-5,e[1]-6,e[0]+5,e[1]+6],CEN,function(X,Y){return Y<e[1]?2+(b||0):1+(b||0)},{});L.rec(rd(e[0])-1,rd(e[1])-1,2,2,MET,3,{})})}
/* pierna: cadera, rodilla, tobillo. El pantalón de manta termina en el dobladillo y deja ver el tobillo */
function pierna(L,H,K,A2,o){o=o||{};var R=o.R||MAN,k=o.k||1,d=o.dob==null?.8:o.dob,bx=mz(K[0],A2[0],d),by=mz(K[1],A2[1],d),lx=A2[0]-K[0],ly=A2[1]-K[1],ll=Math.hypot(lx,ly)||1;lx/=ll;ly/=ll;var g,cb=o.cb||[0,0];
 if(!o.sinpie){if(o.pie)o.pie(L,A2);else huarache(L,A2[0]+lx*1.5,A2[1]+ly*1.5,o.fa||0,o.fe);}
 L.tubo([mz(K[0],A2[0],d-.12),mz(K[1],A2[1],d-.12),4*k,A2[0],A2[1],3.5*k,A2[0]+lx*2,A2[1]+ly*2,3.4*k],o.RT||PI6,function(x,y,A){var v=-.55*A.nx-.7*A.ny;return v>.4?4:v>-.3?3:2},{so:[0,0,0]});
 var T=tubT([H[0],H[1],10.6*k,mz(H[0],K[0],.5)+cb[0],mz(H[1],K[1],.5)+cb[1],10*k,K[0],K[1],8.4*k,mz(K[0],bx,.45),mz(K[1],by,.45),8*k,bx,by,8.6*k],7);
 g=L.f(function(x,y){return T.te(x,y)&&((x-bx)*lx+(y-by)*ly)<1.6-A.w*A.w*1.8},T.bb,R,function(x,y,A){var v=-.55*A.nx-.7*A.ny+(o.b||0);return v>.5?4:v>-.2?3:v>-.66?2:1},{so:o.so||[3,4,1]});
 /* boca del dobladillo */
 sobre(L,T,R,g,function(s,w,A){var q=T.L-s;if(q>3.4&&q<4.6)return 2;return null});
 /* rodilla: corva que arruga y tapa que agarra luz */
 var hx=K[0]-H[0],hy=K[1]-H[1],hl=Math.hypot(hx,hy)||1;hx/=hl;hy/=hl;var ix=lx-hx,iy=ly-hy,il=Math.hypot(ix,iy)||1;ix/=il;iy/=il;/* hacia adentro del doblez */
 function q(u,v,m){return[K[0]+(m?lx:-hx)*u*k+ix*v*k,K[1]+(m?ly:-hy)*u*k+iy*v*k]}
 var c0=q(1,7.4),a1=q(8,3.4),a2=q(13,-1),b1=q(6,2.4,1),b2=q(12,-2.6,1),d1=q(3,1),d2=q(3.4,-3.6,1);
 pliegues(L,g,R,[[c0[0],c0[1],a1[0],a1[1],a2[0],a2[1],1.5,1],[c0[0],c0[1],b1[0],b1[1],b2[0],b2[1],1.5,1],[c0[0],c0[1],d1[0],d1[1],d2[0],d2[1],1.1,2]]);
 var t1=q(-1,-5.4),t2=q(5,-6,1);L.tubo([t1[0],t1[1],1.2,K[0]-ix*6.6*k,K[1]-iy*6.6*k,1.5,t2[0],t2[1],.6],R,4,{en:g});
 /* tela que se junta arriba del dobladillo */
 var e1=enTubo(T,T.L-7,-.9),e2=enTubo(T,T.L-9,-.1),e3=enTubo(T,T.L-7.4,.6),f1=enTubo(T,T.L-13,.95),f2=enTubo(T,T.L-12,.3),f3=enTubo(T,T.L-14.6,-.3);
 pliegues(L,g,R,[[e1[0],e1[1],e2[0],e2[1],e3[0],e3[1],1,2],[f1[0],f1[1],f2[0],f2[1],f3[0],f3[1],1.1,1]]);return g}
var PAN=["#0c0a17","#1a182d","#2c2a48","#46466b","#7072a0"];
/* tenis de bota con suela de luz. es: hacia dónde apunta */
function tenis(L,x,y,es,a,RL){function M(p){return mv(p,x,y,a||0,es,1)}RL=RL||NEO;
 var u=L.cur(M([-5.4,-6,-6,3.4,-5,5.4,4,6,12.6,5.4,14,2.6,10,-.4,5,-2,4.2,-6.4]),GUA,3,{D:4,so:[1,2,1]});L.cur(M([-7,1,-1,2,5,3.4,15,3,15,8,-7,8]),GUA,2,{en:u});L.cur(M([-5.4,-6,-1,-6,2,-1,-4,0]),GUA,4,{en:u});
 L.poly(M([-6,-3.4,-1.4,-3,-.6,3.4,-6.4,3]),CHA,2,{en:u});L.ln(M([4.4,-3,8,-1.4]),CHA,1,{en:u});L.ln(M([5.4,0,9.4,.8]),CHA,1,{en:u});
 var s=L.poly(M([-6.6,4.4,-6.6,8,2,9,13.4,8.4,15,6,14.4,4.2,4,5.4]),GUA,4,{});L.ln(M([-6.4,7.4,2,8.2,13.4,7.6]),RL,2,{en:s});return u}
/* manga larga con raya de neón y puño tejido */
function manga(L,S,E,W,o){o=o||{};var k=o.k||1,R=o.R||CHA,T=tubT([S[0],S[1],8.4*k,mz(S[0],E[0],.55),mz(S[1],E[1],.55),7.6*k,E[0],E[1],6.2*k,mz(E[0],W[0],.4),mz(E[1],W[1],.4),6.6*k,W[0],W[1],4.6*k],7),g=pinta(L,T,R,luzT(o.b||0),{so:o.so||[2,3,1]}),e=Math.hypot(E[0]-S[0],E[1]-S[1]);
 sobre(L,T,R,g,function(s,w,A){var v=-.55*A.nx-.7*A.ny,q=T.L-s;if(q<4.6)return md(w*3.2+.4,1)<.4?0:v>.2?3:2;if(ab(s-e)<1.1&&w*(o.do||1)>-.1)return 0;if(ab(s-e-4+w*3)<.8&&w*(o.do||1)>.1)return 1;if(ab(s-e+4.4-w*3)<.8&&w*(o.do||1)>.2)return 1;if(ab(s-e*.5-w*2)<.6&&w>.2)return 1;return null});
 if(o.raya!==0)sobre(L,T,o.RL||NEO,g,function(s,w,A){var q=T.L-s;if(q<5.4||s<2)return null;var z=ab(w-(o.rw==null?-.12:o.rw))*A.r;return z<1.15?(z<.6?3:2):null});return g}
/* ═════════ 06 · FASE 1 · DE MÉRIDA ═════════ */
var F1={};
F1.K1=talla(60,178,1,[["r",2,2,56,174,3,3],["r",5,5,50,168,2,1]].concat(mascaron(3,9,0,1),glifo(3,7,78,2),glifo(1,31,78,3),glifo(5,7,97,4),glifo(2,31,97,5),glifo(6,7,116,6),glifo(0,31,116,7),glifo(8,7,135,8),glifo(4,31,135,9),greca(6,157,48,13),[["l",44,70,50,92,.6,0],["l",50,92,46,110,.6,0],["l",10,150,20,158,.6,0]]),5);
F1.K2=talla(50,152,1,[["r",2,2,46,148,3,3],["r",4,4,42,144,2,1]].concat(mascaron(-2,22,1,1),glifo(7,14,92,2),glifo(8,14,111,3),greca(5,130,40,13),[["l",40,60,46,84,.6,0],["l",30,8,24,26,.6,0]]),9);
F1.B1=[-30,0,-30,-60,-28,-63,-30,-68,-30,-158,-25,-158,-25,-166,-17,-166,-17,-173,-8,-173,-8,-178,9,-178,9,-173,18,-173,18,-166,24,-167,26,-158,30,-156,30,-62,26,-57,28,-49,30,-44,30,0];
F1.B2=[-25,0,-25,-142,-16,-148,-6,-140,4,-146,12,-134,20,-128,25,-120,25,-54,23,-50,25,-46,25,0];
/* suelo arrancado: roca en facetas grandes que cuelga bajo la estela; el cenote la enciende por debajo */
function terron(L,x,y,w,a,se,h,es){var k=w/64,e=es||1;function M(p){return mv(p.map(function(v,i){return i%2?v*(v>0?h/20:1):v*k}),x,y,a,e,1)}
 var P=M([-33,-5,-33,3,-27,7,-22,6,-17,14,-9,20,-2,17,4,20.5,11,14,17,13,24,8,29,7,33,1,33,-5]),g=L.poly(P,PIE,2,{});
 [[[-33,-6,-20,-6,-17,5,-22,8,-28,9,-34,4],3],[[-20,-6,-4,-6,-6,6,-9,22,-18,15,-17,5],3],[[-4,-6,8,-6,5,8,4,23,-2,18,-9,21,-6,6],2],[[8,-6,20,-6,17,14,11,15,4,22,5,8],1],[[20,-6,34,-6,34,2,24,9,17,14],1]].forEach(function(q){L.poly(M(q[0]),PIE,q[1],{en:g})});
 L.poly(M([-26,8,-21,3,-17,5,-17,15]),PIE,1,{en:g});L.poly(M([-9,22,-12,12,-6,6,-5,16,-2,18]),PIE,1,{en:g});L.poly(M([4,23,1,14,5,8,10,14]),PIE,1,{en:g});
 [[-20,-5,-17,5,-21,6],[-4,-5,-6,6,-12,12],[8,-5,5,8,1,14],[20,-5,17,12]].forEach(function(q,i){L.ln(M(q),PIE,i<2?4:3,{en:g})});
 L.contra(function(X,Y,l,a,b){return l===g&&b?[CEN,vn(X/5,2,se)>.4?2:1]:null},{ab:1});return g}
/* hamaca: tres orillas (lejana, cercana, panza) como funciones de x */
function hamaca(o){function cu(l,r,s,q){return function(x){var t=cl((x-o.x0)/(o.x1-o.x0),0,1),b=Math.pow(t,q||1);return l+(r-l)*t+s*Math.pow(sin(b*PI),.82)}}return{F:cu(o.fl,o.fr,o.fs,o.q),E:cu(o.el,o.er,o.es,o.q),G:cu(o.gl,o.gr,o.gs,o.q),o:o}}
var FR=[[HVI,.09],[HMG,.24],[HNA,.35],[HCR,.39],[HTU,.5],[HMG,.62],[HNA,.7],[HVI,.84],[HMG,1.01]];
function franja(v){for(var i=0;i<FR.length;i++)if(v<FR[i][1])return i;return FR.length-1}
function tejido(L,A1,B1,x0,x1,lu,op){var y0=1e9,y1=-1e9;for(var x=x0;x<=x1;x+=4){y0=mn(y0,A1(x));y1=mx(y1,B1(x))}
 return L.f(function(x,y){return x>=x0&&x<=x1&&y>=A1(x)&&y<=B1(x)},[x0,y0,x1,y1],function(x,y){return FR[franja((y-A1(x))/(B1(x)-A1(x)))][0]},function(x,y){var a=A1(x),h=B1(x)-a,v=(y-a)/h,t=lu(x,y,v),d=y-a;
  /* malla: rombos de hilo de dos pixeles */
  var k=md(fl(x)+fl(d*.9)*2,6),j=md(fl(x)-fl(d*.9)*2,6);if(k<1&&j<3)t--;else if(k===3&&j>2&&t>1)t++;return t},op)}
/* brazos de la hamaca: hilos que abren del aro a la orilla */
function brazosH(L,ax,ay,x,ya,yb,n,cb,fr){for(var i=0;i<n;i++){var u=i/(n-1),y=mz(ya,yb,u),R=[HMG,HNA,HCR,HTU,HMG,HVI,HNA,HCR][i%8];L.ln([ax,ay,mz(ax,x,.5)+(cb||0)*(1-u*.6),mz(ay,y,.5)+2+u*3,x,y],R,function(t){return(fr?1:0)+(t<.12?1:t>.8?1:2)+(i%3===0?1:0)},{sp:1,D:8})}}
function aro(L,x,y,r){L.f(function(X,Y){var d=Math.hypot((X-x),(Y-y)*1.05);return d<=r&&d>=r*.46},[x-r-1,y-r-1,x+r+1,y+r+1],PIE,function(X,Y){var a=-.6*(X-x)-.7*(Y-y);return a>r*.42?5:a>-r*.1?4:a>-r*.55?3:2},{so:[2,3,1]})}
/* flecos tejidos en la orilla cercana */
function flecos(L,E,x0,x1,ph){var g=L.f(function(x,y){return x>=x0&&x<=x1&&y>=E(x)-1.4&&y<=E(x)+2.4},[x0,40,x1,220],HCR,function(x,y){var d=y-E(x);return d<.2?3:md(fl(x),4)<2?2:1},{so:[0,3,1]});
 for(var x=x0+3,i=0;x<x1-2;x+=6,i++){var y=E(x)+2.4,k=sin(ph+i*.55)*1.5,l=5.4+(i%2)*1.6;L.tubo([x,y,1.1,x+k*.4,y+l*.5,1.25,x+k,y+l,.5],HCR,function(X,Y,A){return A.nx<-.1?3:2},{lr:HMG,li:0})}return g}
/* marquesita: barquillo enrollado, queso y servilleta */
function marquesita(L,x,y,a,k){var R=["#4a1c1e","#8f4a24","#cf8330","#f3bd55","#ffe9a3"],QU=["#8f3a1a","#e8892a","#ffd04a","#fff2b0"],q=mv([0,8,0,-10,1,-28],x,y,a),T=tubT([q[0],q[1],3.6,q[2],q[3],5,q[4],q[5],5.8],6);
 var g=pinta(L,T,R,function(x,y,A){return A.w<-.35?4:A.w<.42?3:2},{so:[2,2,1]});if(cos(a)<0)g=g;
 sobre(L,T,R,g,function(s,w,A){var i=md(fl(s+w*3),6),j=md(fl(s-w*3),6);if(i===0||j===0)return A.w<-.35?3:A.w<.42?2:1;if(A.u>.93)return 2;return null});
 var e=mv([1.4,-28],x,y,a);L.ell(e[0],e[1]-.5,5.8,3,R,1,{});L.ell(e[0]-.3,e[1]-.6,3.8,1.7,QU,2,{li:-1});L.ell(e[0]-1.2,e[1]-1,1.8,.8,QU,3,{li:-1});
 var h=mv([4,-27,5.6,-20,5,-14],x,y,a);L.tubo([h[0],h[1],1.6,h[2],h[3],1.3,h[4],h[5],1.6],QU,luzT(.1,3,2,1),{lr:R});
 /* servilleta */
 var s=mv([-6,-7,-2.4,-10.4,.6,-7.4,4,-11,6.4,-6,3.6,8.4,-3,8.4],x,y,a),gs=L.poly(s,GUA,3,{so:[1,2,1]});L.poly(mv([1,-8,4,-12,8,-6,4,9,0,9],x,y,a),GUA,2,{en:gs});L.ln(mv([-2.4,-9,-1,7],x,y,a),GUA,2,{en:gs})}
/* ALUX: guardián chiquito de barro, sombrero de palma y ojos que alumbran */
function alux(L,x,y,o){o=o||{};var a=o.a||0,J=function(p){return mv(p,x,y,a,o.es||1)},BA=["#26121f","#5c2f33","#97563f","#c98a55","#efc584"],PA=["#4c3126","#97703a","#d3aa53","#f6e199"],j;
 /* piernas plantadas */
 var ZZ=o.es||1;if(o.c!=null){[[PI,2],[0,3]].forEach(function(q){var k=o.c+q[0],fx_=x+ZZ*sin(k)*8.4,fy_=y-1.4-mx(0,cos(k))*5.4,H=J([q[1]===2?-2:1.6,-6]);L.tubo([H[0],H[1],2.2,mz(H[0],fx_,.55)+ZZ*2.4,mz(H[1],fy_,.5)-.6,2,fx_,fy_,1.8],BA,q[1],{});L.ell(fx_+ZZ*1.4,fy_+.4,2.9,1.7,BA,q[1],{})})}
 else{L.tubo(tr3([x-3,y-6,x-5*ZZ,y-1.6],2),BA,2,{});L.tubo(tr3([x+2,y-6,x+4.4*ZZ,y-1.6],2),BA,3,{});L.ell(x-5.6*ZZ,y-1.2,2.8,1.6,BA,2,{});L.ell(x+5*ZZ,y-1.2,2.8,1.6,BA,3,{})}
 /* cuerpo con taparrabo de hoja */
 var c=L.cur(J([-4.6,-13,-5.4,-7,-3,-4.4,3,-4.4,5,-7,4,-13]),BA,3,{});L.cur(J([1,-14,1.6,-4,6,-4,6,-14]),BA,2,{en:c});L.poly(J([-5.6,-7.6,5.4,-7.6,3,-2.6,.6,-4.4,-2,-1.8,-3.4,-4.4]),MUS,2,{});L.ln(J([-5,-7,4.6,-7]),MUS,3,{});
 /* cabeza ancha */
 var h=L.cur(J([-8.4,-19,-7,-13.6,-2,-11,3,-11.2,7.6,-14,8.6,-19,5,-23,-5,-23]),BA,3,{});L.cur(J([2,-24,4,-17,1,-10,10,-10,10,-24]),BA,2,{en:h});L.cur(J([-9,-20,-6,-16,-3,-21,-4,-25,-9,-24]),BA,4,{en:h});
 var e1=J([-2.6,-17.4]),e2=J([4,-17.4]);[e1,e2].forEach(function(e){L.ell(e[0],e[1],2.2,2.4,BA,0,{en:h});if(o.ci)return L.ln([e[0]-1.6,e[1]+.4,e[0]+1.6,e[1]+.4],CEN,2,{en:h});L.ell(e[0],e[1],1.5,1.7,CEN,3,{en:h});L.pt(e[0]-.5,e[1]-.5,CEN,4,{en:h})});L.ln(J([-1.4,-12.8,1,-12.2,3.4,-12.8]),BA,0,{en:h});
 /* sombrero */
 var b=L.cur(J([-13,-21,-8,-24.4,0,-25.4,8,-24.6,13,-21.6,6,-20.4,-6,-20]),PA,2,{so:[1,3,1]});L.ln(J([-11.4,-21.6,-6,-23.6,1,-24.4]),PA,3,{en:b,sp:1});L.cur(J([-6,-24,-5,-30.4,0,-32,4.6,-30.6,6,-24.2,0,-22.8]),PA,2,{});L.poly(J([-5.8,-26.4,5.8,-26.6,6,-24,-6,-23.8]),HMG,3,{});L.ln(J([-4,-29.6,-1,-31]),PA,3,{});
 /* manitas en la cuerda */
 if(o.m){L.tubo([J([-3.4,-11])[0],J([-3.4,-11])[1],1.8,o.m[0]-3,o.m[1]+1.6,1.7],BA,2,{});L.tubo([J([3.4,-11])[0],J([3.4,-11])[1],1.8,o.m[0]+1,o.m[1]-1,1.7],BA,3,{});L.ell(o.m[0]-3,o.m[1]+1.6,2.2,2,BA,3,{});L.ell(o.m[0]+1,o.m[1]-1.2,2.2,2,BA,4,{})}}
/* SAÚL recostado: todo sale de las articulaciones J */
function saulHamaca(L,J,capa){var N=J.N,P=J.P,g,T;
 if(capa===0){pierna(L,J.HL,J.KL,J.AL,{fa:J.fL,k:.92,b:-.1,so:[3,3,1]});if(!J.mR)brazo(L,J.SR,J.ER,J.WR,{mg:.6,b:.1,so:[2,3,1]});return}
 if(capa===4){brazo(L,J.SR,J.ER,J.WR,{mg:.6,b:.1,so:[2,3,1]});mano(L,J.WR[0],J.WR[1],.5,"floja",1);return}
 if(capa===1){/* cuello */L.tubo([N[0]-2,N[1]+7,7.6,J.H[0]+2,J.H[1]+9,7],PI6,function(x,y,A){return A.w>.1?1:2},{});
  var C=mz(N[0],P[0],.42)+2,D=mz(N[1],P[1],.42)-2;T=tubT([N[0]+1,N[1]+9,17,C,D+5,18.5,mz(N[0],P[0],.75),mz(N[1],P[1],.75)+2,15.5,P[0],P[1],16],8);
  g=J.gT=pinta(L,T,GUA,function(x,y,A){var v=-.55*A.nx-.7*A.ny+.06;return v>.16?4:v>-.36?3:v>-.74?2:1},{so:[2,4,1]});
  guayabera(L,T,g);
  L.poly([N[0]-7,N[1]+1,N[0]+8,N[1]-2,N[0]+4,N[1]+13],PI6,2,{en:g});L.poly([N[0]-7,N[1]+2,N[0],N[1]+1,N[0]+3,N[1]+12],PI6,3,{en:g});
  L.poly([N[0]-11,N[1]-1,N[0]-6,N[1]-3,N[0]+3,N[1]+13,N[0]-4,N[1]+11],GUA,4,{so:[1,2,1]});L.poly([N[0]+8,N[1]-5,N[0]+13,N[1]-3,N[0]+11,N[1]+8,N[0]+4,N[1]+13],GUA,3,{so:[1,2,1]});return T}
 if(capa===2){/* brazo lejano: codo afuera, marquesita en alto */
  var pm=[J.WL[0]+cos(J.am)*6,J.WL[1]+sin(J.am)*6];marquesita(L,pm[0],pm[1],J.aq);
  brazo(L,J.SL,J.EL,J.WL,{mg:.6,so:[2,3,1],bm:0});mano(L,J.WL[0],J.WL[1],J.am,"agarra",-1);return}
 if(capa===3)pierna(L,J.HR,J.KR,J.AR,{fa:J.fR,so:[3,5,1],cb:[0,-1]})}
/* alforzas, botones, bordado y pliegues sobre el tubo del torso */
function guayabera(L,T,g){sobre(L,T,GUA,g,function(s,w,A){var u=w-.06;if(ab(u)<.035)return 2;if(ab(ab(u)-.4)<.03||ab(ab(u)-.62)<.03)return(-.55*A.nx-.7*A.ny)>-.1?3:2;return null});
 for(var i=0;i<4;i++){var b=enTubo(T,13+i*9,.06);L.pt(b[0],b[1],MET,2,{en:g})}
 [[9,-.5,0,0],[18,-.5,1,1],[28,-.5,0,2],[36,-.5,2,0],[12,.6,2,2],[21,.6,1,0],[31,.6,0,1]].forEach(function(f,i){var q=enTubo(T,f[0],f[1]),x=rd(q[0]),y=rd(q[1]);L.pts(i%2?[x-4,y+1,x-3,y+2,x+3,y-2]:[x+3,y+1,x+3,y+2,x-3,y-2],BOR,4,{en:g});flor(L,q[0],q[1],f[2],g,f[3])});
 var p=function(s,w){return enTubo(T,s,w)},a1=p(14,.98),a2=p(18,.7),a3=p(21,.3),c1=p(T.L-8,-.98),c2=p(T.L-11,-.55),c3=p(T.L-9,-.12),d1=p(T.L-3,-.95),d2=p(T.L-4,-.4),d3=p(T.L-8,.2);
 pliegues(L,g,GUA,[[a1[0],a1[1],a2[0],a2[1],a3[0],a3[1],1.3,2],[c1[0],c1[1],c2[0],c2[1],c3[0],c3[1],1.5,1],[d1[0],d1[1],d2[0],d2[1],d3[0],d3[1],1.3,2]])}
/* estela caída vista en escorzo: disco tallado encima y una cara que muerde en la punta */
F1.K3=talla(60,130,2,[["r",1.5,1.5,57,127,2,3],["r",4,4,52,122,1.5,1],["d",30,92,25,25,3],["o",30,92,20.5,22,0],["o",30,92,13.6,15,0],[2,"o",30,92,8,10.4,0],["d",30,92,5,5,3]].concat((function(){var q=[];for(var i=0;i<16;i++){var a=i/16*TAU;q.push(["l",30+cos(a)*16.2,92+sin(a)*16.2,30+cos(a)*19,92+sin(a)*19,.8,0])}return q})(),[[3,"d",27.6,91,1,1,0],[3,"d",32.4,91,1,1,0],["l",28,94.4,32,94.4,.5,0]],glifo(1,8,38,4),glifo(8,31,38,5),greca(6,8,48,13),glifo(0,8,22,0).slice(0,0),[["r",7,120,46,3,.6,3]]),5);
/* punta de la estela: monstruo de la tierra inventado, cejas en voluta, ojos rasgados, nariz de gancho y colmillos */
F1.K4=talla(60,22,2,(function(){var q=[["r",0,0,60,22,1.5,1],["p",enP([5,6,25,11,22,16,8,15]),[5,6,25,16],0],["p",enP([55,6,35,11,38,16,52,15]),[35,6,55,16],0],[1,"p",enP([7.4,8.4,23,12,20.6,14.6,9.4,13.6]),[7,8,23,15],1],[1,"p",enP([52.6,8.4,37,12,39.4,14.6,50.6,13.6]),[37,8,53,15],1],["d",18.4,12.4,1.5,2.2,0],["d",41.6,12.4,1.5,2.2,0],["l",6,3.4,25,9.4,1.9,3],["l",54,3.4,35,9.4,1.9,3],["v",6.6,5.4,4.4,1,-.4,1.1,3],["v",53.4,5.4,4.4,-1,PI+.4,1.1,3],
 ["r",26,1,8,13,2,3],["l",30,2.4,30,9.4,.6,1],["d",30,14,7,3.4,3],["d",26.4,14.6,1.4,1.1,0],["d",33.6,14.6,1.4,1.1,0],["r",6,16.6,48,5.4,1,0]];
 for(var i=0;i<8;i++){var x=9+i*5.3,c=i===0||i===7;q.push(["p",enP([x,16.4,x+5,16.4,x+2.6,c?22:20.6]),[x,16,x+5,22],3])}return q})(),3);
function som1(se){return function(x,y){var v=vn(x/11,y/8,se);return y>118+v*34?-1:0}}
/* ═════════ 07 · MANOS DE PIEDRA ═════════ bloques labrados: cada canto recibe luz según hacia dónde mira, y en las juntas respira la luz */
function bloque(L,p,o){o=o||{};var n=p.length,E=[],ar=0,i,j;for(i=0;i<n;i+=2){j=(i+2)%n;ar+=p[i]*p[j+1]-p[j]*p[i+1]}var sg=ar>0?1:-1,bv=o.bv==null?2.2:o.bv,t0=o.t==null?3:o.t,se=o.se||1,R=o.R||PIE,tx=o.tx==null?1:o.tx;
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=p[j]-p[i],ey=p[j+1]-p[i+1],l=Math.hypot(ex,ey)||1,nx=ey/l*sg,ny=-ex/l*sg;E.push([p[i],p[i+1],nx,ny,-.55*nx-.82*ny])}
 return L.poly(p,R,function(x,y){var m=1e9,k=0;for(var i=0;i<E.length;i++){var e=E[i],d=(e[0]-x)*e[2]+(e[1]-y)*e[3];if(d<m){m=d;k=e[4]}}
  if(m<bv+(vn(x/4,y/4,se)-.5)*1.6*tx)return cl(k>.72?t0+2:k>.2?t0+1:k>-.25?t0:k>-.7?t0-1:t0-2,0,5);
  var v=vn(x/6,y/5,se+3);return tx&&v>.77?t0+1:tx&&v<.14?t0-1:t0},o)}
/* hueso de un dedo: de a hacia b con medio ancho w0→w1 y esquinas cortadas */
function falange(L,a,b,w0,w1,o){var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;var c=mn(w0,w1)*(o.ch||.34),g=o.gap==null?1:o.gap;function q(s,w){return[a[0]+dx*s-dy*w,a[1]+dy*s+dx*w]}var P=[].concat(q(g,-w0+c),q(g+c,-w0),q(l-g-c,-w1),q(l-g,-w1+c),q(l-g,w1-c),q(l-g-c,w1),q(g+c,w0),q(g,w0-c));return bloque(L,P,o)}
/* dedo de piedra: articulaciones [x,y,…]; las juntas brillan */
function dedoP(L,p,w,o){var n=p.length/2,i;for(i=1;i<n-1;i++)L.ell(p[i*2],p[i*2+1],w*.66,w*.66,o.RL||CEN,o.lz==null?1:o.lz,{});for(i=0;i<n-1;i++){var k=1-i*.07,a=[p[i*2],p[i*2+1]],b=[p[i*2+2],p[i*2+3]];falange(L,a,b,w*k,w*(i===n-2?k-.24:k-.03),{bv:o.bv||2,ch:i===n-2?.5:.3,se:(o.se||1)+i*7,t:o.t,gap:i===0?0:.8,so:i===0?o.so:null});}}
/* punto de una mano: espejo, escala, giro */
function marco(x,y,k,a,es){var c=cos(a),s=sin(a);return function(p){var o=[];for(var i=0;i<p.length;i+=2){var X=p[i]*k*es,Y=p[i+1]*k;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o}}
/* pulsera labrada + muñeca rota con piedras sueltas: arriba=y0 en medidas de la mano */
function pulsera(L,M,k,o){var i,b=bloque(L,M([-14,18,14,18,15,32,-15,32]),{t:2,bv:2,se:21});bloque(L,M([-19,22,19,22,20,33,-20,33]),{t:3,bv:2,se:23,so:[0,2,1]});for(i=0;i<5;i++){var q=M([-14.4+i*7.2,27.5]);L.ell(q[0],q[1],2.8*k,2.8*k,PIE,1,{li:0});L.ell(q[0],q[1],1.6*k,1.6*k,i%2?PIE:o.RL||CEN,i%2?4:3,{li:-1})}
 bloque(L,M([-16,34,16,34,14,42,8,40,3,45,-4,41,-11,44,-15,40]),{t:2,bv:2,se:29})}
/* MANO ABIERTA, palma hacia nosotros. k escala · cur 0 extendida..1 garra */
function manoAbierta(L,x,y,k,a,es,o){o=o||{};var M=marco(x,y,k,a,es),c=o.cur||0,RL=o.RL||CEN;function D(p,w,se,so){dedoP(L,M(p),w*k,{se:se,RL:RL,lz:o.lz==null?2:o.lz,so:so})}
 pulsera(L,M,k,o);
 D([-19,-11,-27-c,-26,-31.6-c*2,-39+c*2,-32+c*5,-52+c*7],6,31);
 D([-8.4,-18,-12.4,-36,-14.6,-52+c*2,-13+c*4,-68+c*9],6.7,37);
 D([5,-20,6,-39,5.6,-56+c*2,2.6+c*2,-73+c*10],6.9,41);
 D([18,-16,23.4,-34,26,-49+c*2,23-c*2,-64+c*9],6.6,43);
 var P=bloque(L,M([-26,-6,-23,-15,-11,-21,7,-22.6,20,-19,26.4,-8,25,10,15,21,-14,21,-23.6,12]),{t:3,bv:2.4,se:47,so:[1,3,1]});
 bloque(L,M([-24.6,1,-15,-3,-8,5,-7,17,-14,20.4,-22.4,12]),{t:3,bv:2,se:51});
 D([16,14,30,5,39,-7+c*2,39-c*3,-22+c*4],7.8,53,[1,2,1]);
 bloque(L,M([9,2,20,0,26,7,17,19.6,5,18.6,4,10]),{t:3,bv:2,se:57});
 /* ojo de la palma: voluta tallada con luz */
 var q=M([1,-8]),r=9.4*k;L.ell(q[0],q[1],r+1.8,r+1.4,PIE,1,{li:-1});L.ell(q[0]+.6,q[1]+.8,r+.6,r+.4,PIE,2,{li:-1});L.f(function(X,Y){return dens(["v",q[0],q[1],r*.94,es,a+.6,mx(.62,.95*k),1],X,Y)},[q[0]-r-2,q[1]-r-2,q[0]+r+2,q[1]+r+2],RL,function(X,Y){return Math.hypot(X-q[0],Y-q[1])<r*.45?4:3},{li:-1});
 /* líneas de la vida */
 L.ln(M([-17,-8,-6,-13.6]),PIE,1,{en:P});L.ln(M([-16.6,-6.6,-6,-12.2]),PIE,4,{en:P});return M}
/* PUÑO de frente, nudillos hacia la cámara. fx,fy: hacia dónde se va el antebrazo (en medidas de la mano) */
function punoP(L,x,y,k,a,es,o){o=o||{};var M=marco(x,y,k,a,es),RL=o.RL||CEN,fx=o.fx==null?18:o.fx,fy=o.fy==null?-40:o.fy,i;
 /* antebrazo en escorzo: pulsera atrás, dorso adelante */
 function m2(p,t){var r=[];for(var i=0;i<p.length;i+=2)r.push(p[i]*mz(1,.62,t)+fx*t,p[i+1]*mz(1,.62,t)+fy*t);return r}
 bloque(L,M(m2([-32,-20,32,-20,34,20,-34,20],1.12)),{t:2,bv:2*k,se:61});
 var pu=bloque(L,M(m2([-42,-24,-30,-32,30,-32,42,-24,42,22,-42,22],.8)),{t:3,bv:2.4*k,se:63});
 for(i=0;i<6;i++){var q=M(m2([-33+i*13.2,-22-(i===0||i===5?0:3)],.8));L.ell(q[0],q[1],3.6*k,3.2*k,PIE,1,{li:0});L.ell(q[0],q[1],2.1*k,1.9*k,i%2?PIE:RL,i%2?4:3,{li:-1})}
 var ds=bloque(L,M([-46,-16].concat(m2([-34,-24,34,-24],.66),[46,-16,40,6,-40,6])),{t:4,bv:2*k,se:67,so:[0,3,1]});
 /* tendones tallados en el dorso */
 for(i=0;i<3;i++){var t=M([-22+i*22,-14].concat(m2([-15+i*15,-20],.6)));L.ln(t,PIE,2,{en:ds});L.ln(t.map(function(v,j){return j%2?v:v+1}),PIE,5,{en:ds})}
 /* segundos huesos, doblados hacia adentro y en sombra */
 L.poly(M([-46,8,46,8,44,33,-44,33]),PIE,0,{});
 for(i=3;i>=0;i--){var X=-48+i*24,al=[0,2,1.6,-1][i];bloque(L,M([X+1.4,12+al,X+22.8,12+al,X+22.4,30+al,X+19,34+al,X+5,34+al,X+1.8,30+al]),{t:2,bv:2.2*k,se:71+i,so:[2,3,1]})}
 for(i=0;i<4;i++){X=-48+i*24;L.poly(M([X+1,8,X+23,8,X+23,15.4+[0,2,1.6,-1][i],X+1,15.4+[0,2,1.6,-1][i]]),RL,o.lz==null?2:o.lz,{})}
 /* nudillos: cuatro bloques grandes al frente */
 [0,3,1,2].forEach(function(i){var X=-48+i*24,u=[-1,-6,-5,1][i];bloque(L,M([X+.4,-9+u,X+4,-17+u,X+20,-17.6+u,X+23.8,-9+u,X+23.8,8+u*.4,X+20.6,12.6+u*.4,X+3.4,12.6+u*.4,X+.2,8+u*.4]),{t:3,bv:2.8*k,se:81+i*3,so:[2,2,1]});
  /* numeral de barras y puntos encendido: 1 a 4 */
  for(var j=0;j<=i;j++){var q=M([X+12+(j-i/2)*4.8,-1+u*.7]);L.ell(q[0],q[1],1.75*k,1.75*k,RL,3,{li:-1});if(k>.8)L.ell(q[0],q[1],.8*k,.8*k,RL,4,{li:-1})}
  var b1=M([X+4,4+u*.7,X+20,4+u*.7]);L.tubo([b1[0],b1[1],.9*k,b1[2],b1[3],.9*k],PIE,1,{li:-1})});
 /* pulgar que cierra */
 var pg=o.pg==null?1:o.pg;dedoP(L,M([-53,2,-47,22,-26,32,4,28]),10.6*k,{se:97,bv:2.4*k,RL:RL,lz:2,so:[2,3,1]});return M}
/* ═════════ 08 · FASE 2 · RANKEADA ═════════ */
var F2={};
F2.T1=talla(76,15,1,[["r",0,0,76,15,1,2],["r",20,2,36,11,1.5,0],["r",2,2,15,11,2,3],["r",59,2,15,11,2,3],["l",5,5,14,5,.6,0],["l",5,8,14,8,.6,0],["l",5,10.6,14,10.6,.6,0],[1,"d",6.4,5,1.4,1.4,0],[2,"d",11.4,8,1.4,1.4,0],[1,"d",8,10.6,1.4,1.4,0],["o",66.5,7.5,2.6,4,0],[2,"d",66.5,7.5,1.3,1.3,0]],3);
F2.T2=talla(128,22,1,(function(){var q=[["r",0,0,128,22,1,2]];[24,104].forEach(function(x){q.push(["r",x-14,1.4,28,19.4,4,3],["d",x,11,9,9,0],["d",x,11,7.8,7.8,3],["d",x,11,6,6,1],["o",x,11,3.4,4.6,0],[1,"d",x,11,2.4,2.4,3],["d",x-11,4.4,1,1,0],["d",x+11,4.4,1,1,0],["d",x-11,17.6,1,1,0],["d",x+11,17.6,1,1,0])});q=q.concat(glifo(2,40,3,0));q.push(["r",66,2.4,20,17.4,1.6,1]);for(var i=0;i<4;i++)q.push(["l",69+i*4.6,4.6,69+i*4.6,17.4,.6,0],["r",67.4+i*4.6,[11,6,13,8][i],3.4,3.4,.6,3]);q.push(["l",3,3,3,19,1.4,3],["l",125,3,125,19,1.4,3]);return q})(),4);
F2.T3=talla(164,13,1,[["r",0,0,164,13,1,2]].concat(greca(4,1.6,48,10),greca(112,1.6,48,10),[["r",56,1.4,52,10.4,2,3],[1,"d",62,6.6,2,2,0],[2,"d",70,6.6,2,2,0],[1,"d",78,6.6,2,2,0],["r",84,4,20,5.4,1,0],[2,"r",85.4,5.4,9,2.6,.6,1]]),6);
/* cable que cuelga como raíz: forro oscuro, pulso de luz que baja y clavija */
function cable(L,p,ph,RL,g){var T=tubT(p,8),q=pinta(L,T,MET,function(x,y,A){return A.w*(p[p.length-3]>p[0]?1:-1)<-.1?3:2},{li:0});sobre(L,T,RL,q,function(s,w,A){return md(s/T.L*1.6-ph,1)<.16&&ab(w)<.75?(ab(w)<.4?3:2):null});var n=p.length,x=p[n-3],y=p[n-2];if(g)L.rec(x-1.5,y,3,3.4,MET,3,{});return q}
function plato(L,x,y,rx,ph,RL){L.ell(x,y+1.6,rx+2,rx*.36+1.6,PIE,2,{so:[1,2,1]});L.ell(x,y+.4,rx+1,rx*.36+.8,PIE,4,{li:1});var d=L.ell(x,y,rx-1,rx*.36-.4,CHA,1,{});L.f(function(X,Y){var u=Math.hypot((X-x)/(rx-1),(Y-y)/(rx*.36-.4));return ab(u-.72)<.09},[x-rx,y-rx,x+rx,y+rx],CHA,3,{en:d});L.f(function(X,Y){var u=Math.hypot((X-x)/(rx-1),(Y-y)/(rx*.36-.4)),a=at((Y-y)/.36,X-x)-ph;return u<1&&u>.3&&md(a,PI)<.5},[x-rx,y-rx,x+rx,y+rx],CHA,4,{en:d});L.ell(x,y,rx*.3,rx*.12+.3,RL,3,{li:-1})}
/* pirámide-consola flotante. eq: alturas de barras */
function consola(L,x,y,w,o){o=o||{};var i,lz=[0,1,.8];
 /* barriga de roca y cables */
 [[-52,199,-60,212,-54,221,0],[-30,204,-36,216,-28,227,1],[-10,208,-14,220,-6,229,0],[18,207,24,218,16,228,1],[40,203,46,214,40,225,0],[60,199,68,208,66,219,1]].forEach(function(c,i){cable(L,[x+c[0],c[1],1.8,x+c[2]+sin(w+i)*1.4,c[3],1.8,x+c[4]+sin(w+i+.8)*2.4,c[5],1.6],w/TAU+i*.3,c[6]?NEO:CEN,1)});
 var P=[-82,199,-70,207,-54,205,-40,214,-20,211,-4,221,14,213,34,215,48,206,66,207,82,199].map(function(v,i){return i%2?v:x+v}),g=L.poly(P,PIE,1,{});
 [[[-82,198,-60,198,-54,206,-70,208],3],[[-60,198,-34,198,-40,215,-54,206],2],[[-34,198,-8,198,-4,222,-20,211,-38,214],2],[[30,198,50,198,48,207,34,216],0]].forEach(function(q){L.poly(q[0].map(function(v,i){return i%2?v:x+v}),PIE,q[1],{en:g})});L.contra(function(X,Y,l,a,b){return l===g&&b?[vn(X/9,1,4)>.5?NEO:CEN,2]:null},{ab:1});
 function esc(yt,yf,yb,at_,af,ab_,T,W,H,l){L.poly([x-at_,yt,x+at_,yt,x+af,yf,x-af,yf],PIE,function(X,Y){var v=vn(X/7,Y/2.4,yt);return v>.7?5:v<.2?3:4},{});losa(L,[x-af,yf,x+af,yf,x+ab_,yb,x-ab_,yb],T,W,H,{lz:l||lz,li:0});L.ln([x-af,yf,x+af,yf],PIE,5,{on:1})}
 esc(182,189,202,72,80,84,F2.T3,164,13);
 esc(160,168,189,56,62,66,F2.T2,128,22);
 plato(L,x-50,163,13,w,NEO);plato(L,x+50,163,13,-w,CEN);
 esc(147,155,170,30,37,40,F2.T1,76,15);
 /* pantalla: barras de audio */
 var eq=o.eq||[4,7,9,6,8,5,3,6,9,7,4];for(i=0;i<11;i++){var X=x-17+i*3.2,h=eq[i%eq.length];for(var j=0;j<h;j+=1)L.rec(rd(X),168-j,2,1,j>6?NEO:CEN,j>6?2:j>3?3:2,{li:-1})}
 /* bocinas que laten: anillo encendido */
 [-40,40].forEach(function(d,i){var q=o.late||0;L.f(function(X,Y){return ab(Math.hypot(X-x-d,Y-179)-8.4-q*.4)<.55},[x+d-12,166,x+d+12,192],i?CEN:NEO,2,{li:-1,on:1})})}
/* chamarra abierta: espalda con vuelo y dos delanteros */
function chamarraAtras(L,J,v){var N=J.N,P=J.P;var g=L.cur([N[0]-15,N[1]+2,N[0]-20,N[1]+16,P[0]-20-v*.6,P[1]-2,P[0]-27-v*1.6,P[1]+11,P[0]-16-v,P[1]+9,P[0]-4,P[1]+6,P[0]+12,P[1]+9,P[0]+22+v*.4,P[1]+9,P[0]+20,P[1]-4,N[0]+19,N[1]+14,N[0]+15,N[1]+2],NEO,0,{D:6});L.cur([P[0]-28-v*1.6,P[1]+12,P[0]-18-v*.6,P[1]-2,P[0]-14,P[1],P[0]-17-v,P[1]+10],NEO,1,{en:g});return g}
function chamarraFrente(L,J,v){var N=J.N,P=J.P;[[-1,0],[1,0]].forEach(function(e){var s=e[0],V=s<0?v:-v*.3,g=L.cur([N[0]+s*5,N[1]-1,N[0]+s*15,N[1]+2,N[0]+s*20,N[1]+13,mz(N[0],P[0],.75)+s*18,mz(N[1],P[1],.75),P[0]+s*20-V,P[1]+4,P[0]+s*24-V*1.6,P[1]+11,P[0]+s*13-V,P[1]+10,P[0]+s*9-V*.3,P[1]+1,mz(N[0],P[0],.5)+s*9,mz(N[1],P[1],.5),N[0]+s*5.6,N[1]+11],CHA,s<0?3:2,{D:6,so:[2,3,1]});
  L.cur([N[0]+s*13,N[1]+10,mz(N[0],P[0],.7)+s*12,mz(N[1],P[1],.7),P[0]+s*15-V,P[1]+12,P[0]+s*28-V*1.6,P[1]+12,P[0]+s*22,P[1]-8,N[0]+s*21,N[1]+10],CHA,s<0?2:1,{en:g});
  pliegues(L,g,CHA,[[N[0]+s*18,N[1]+14,mz(N[0],P[0],.6)+s*13,mz(N[1],P[1],.6)-2,P[0]+s*13,P[1]-3,1.2,s<0?1:0],[P[0]+s*19-V,P[1]+8,P[0]+s*16-V*.6,P[1]+1,P[0]+s*14,P[1]-5,1,s<0?1:0]]);
  /* vivo de neón en la orilla */
  L.ln([N[0]+s*6.6,N[1]+9,mz(N[0],P[0],.5)+s*10,mz(N[1],P[1],.5),P[0]+s*10-V*.3,P[1]+1,P[0]+s*13.6-V,P[1]+8.6],NEO,s<0?3:2,{en:g,sp:1,g:2,gx:1});
  /* cuello parado */
  L.cur([N[0]+s*4,N[1]-3,N[0]+s*11,N[1]-6,N[0]+s*15,N[1]+1,N[0]+s*10,N[1]+7,N[0]+s*6,N[1]+11],CHA,s<0?4:3,{D:4,so:[0,2,1]});L.ln([N[0]+s*10.6,N[1]-4.4,N[0]+s*13.6,N[1]+1,N[0]+s*7,N[1]+9],NEO,2,{sp:1,on:1})})}
/* SAÚL de pie: piernas, guayabera y cuello; la ropa de cada fase se monta encima */
function saulPie(L,J,o){var T,g,v=o.v||0;
 if(o.atras)o.atras();
 function pn(L,A2){tenis(L,A2[0],A2[1],A2===J.AL?1:-1,A2===J.AL?J.fL||0:J.fR||0,o.RL)}
 pierna(L,J.HL,J.KL,J.AL,{R:o.RP||PAN,k:o.kp||.8,dob:.8,RT:o.RT||PAN,pie:o.pie||pn,b:-.1,so:[1,2,1]});pierna(L,J.HR,J.KR,J.AR,{R:o.RP||PAN,k:o.kp||.8,dob:.8,RT:o.RT||PAN,pie:o.pie||pn,so:[2,2,1]});
 if(o.piernas)o.piernas();
 T=tubT([J.N[0],J.N[1]+7,13,mz(J.N[0],J.P[0],.45)+(J.cx||0),mz(J.N[1],J.P[1],.45)+3,14.4,J.P[0],J.P[1]-2,12.4,J.P[0],J.P[1]+2,12.6],8);
 g=pinta(L,T,GUA,function(x,y,A){var v=-.55*A.nx-.7*A.ny+.1;return v>.3?4:v>-.34?3:v>-.7?2:1},{so:[1,3,1]});
 var tw=J.tw||0;sobre(L,T,GUA,g,function(s,w,A){var u=w-tw;if(ab(u)<.05)return 2;if(ab(ab(u)-.36)<.045||ab(ab(u)-.56)<.045)return 2;return null});
 [[14,-.46,1,0],[24,-.46,0,1],[33,-.46,2,2],[14,.46,2,2],[23,.46,1,1],[32,.46,0,0]].forEach(function(f,i){var q=enTubo(T,f[0]-6,f[1]*-1+tw);flor(L,q[0],q[1],f[2],g,f[3])});
 var a1=enTubo(T,T.L-9,.95),a2=enTubo(T,T.L-7,.3),a3=enTubo(T,T.L-10,-.4);pliegues(L,g,GUA,[[a1[0],a1[1],a2[0],a2[1],a3[0],a3[1],1.4,2]]);
 L.poly([J.N[0]-7,J.N[1]-2,J.N[0]+7,J.N[1]-2,J.N[0]+1,J.N[1]+13],PI6,2,{en:g});L.poly([J.N[0]-7,J.N[1]-1,J.N[0]-1,J.N[1]-1,J.N[0]+1,J.N[1]+12],PI6,3,{en:g});
 L.tubo([J.N[0],J.N[1]+4,7,J.H[0]+1,J.H[1]+11,6.6],PI6,function(x,y,A){return y<J.N[1]?1:A.w>.1?1:2},{});
 L.poly([J.N[0]-9,J.N[1]-3,J.N[0]-4,J.N[1]-1,J.N[0]+1,J.N[1]+12,J.N[0]-6,J.N[1]+9],GUA,4,{});L.poly([J.N[0]+9,J.N[1]-3,J.N[0]+4,J.N[1]-1,J.N[0]+1,J.N[1]+12,J.N[0]+7,J.N[1]+9],GUA,3,{});
 return T}
function aroNeon(L,x,y,rx,ry,a,ph,R,sb){var c=cos(a),s=sin(a);L.f(function(X,Y){var u=(X-x)*c+(Y-y)*s,v=-(X-x)*s+(Y-y)*c,d=Math.hypot(u/rx,v/ry),q=at(v/ry,u/rx)+ph;return ab(d-1)<1.05/mn(rx,ry)*(.5+.5*ab(v/ry/d))+.015&&md(q*3/TAU,1)<.8},[x-rx-2,y-rx-2,x+rx+2,y+rx+2],R,function(X,Y){return 2},{fx:1,sb:sb?1:0})}
/* contraluz de neón: tramos largos, solo en las capas de arriba */
function neon2(L,x0,x1,y0,y1,R,se){L.contra(function(X,Y,l,a){if(!a||X<x0||X>x1||Y<y0||Y>y1)return null;var v=vn(X/50,Y/10,se);return v>.46?[R,v>.62?2:1]:null})}
/*<F3A>*/
/* ═════════ 09 · SERPIENTE EMPLUMADA ═════════ cabeza con esqueleto propio: puntos en medidas del cráneo (x derecha, y arriba, z hacia el hocico) que una cámara
   lleva a la pantalla. Cada plano se rellena plano y a mano; nada de luz de esfera. */
var QUE=["#071a24","#0b3b3c","#14704a","#3aad4e","#a5e35c"],     /* verde quetzal */
 TUR=["#0a1b38","#114a70","#1a90a6","#4fdcc6","#d2ffe6"],        /* turquesa */
 ORO=["#38131f","#7e3a1c","#cb7f1e","#f7c23c","#fff3a6"],        /* oro */
 MAR=["#33243f","#7a6470","#bfa78c","#eddcae","#fffce2"],        /* marfil: labios, panza, colmillos */
 FAU=["#14051a","#470d35","#8e1f41","#d5505a","#ff9f8c"],        /* fauces */
 GRO=["#280821","#6b1230","#b7232f","#f0532f","#ffae5a"],        /* pluma roja de guacamaya */
 AZU=["#0f1035","#1c2f7a","#2a66c6","#6fb8f2","#d6f0ff"],        /* pluma azul */
 JAD=["#0a2a2c","#13614f","#2fa578","#86e5aa","#e4ffe4"],        /* jade */
 HON=["#050d1c","#08233a","#0c4560","#128096","#2ccfc6"];        /* agua honda */
function tab(X,Y){return function(z){for(var i=0;i<X.length-2&&z>X[i+1];i++);var t=cl((z-X[i])/(X[i+1]-X[i]),-.4,1.4);return Y[i]+(Y[i+1]-Y[i])*t}}
/* cámara de la cabeza */
function camara(o){var cy=cos(o.yaw),sy=sin(o.yaw),cp=cos(o.pit),sp_=sin(o.pit),cr=cos(o.rol||0),sr=sin(o.rol||0),D=o.D||190,k=o.k||1,z0=o.z0||0;
 return function(x,y,z){var X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp_;Z=y*sp_+Z*cp+z0;var f=D/mx(26,D-Z);var U=X*cr-Y*sr,V=X*sr+Y*cr;return[o.x+k*U*f,o.y-k*V*f,Z,f*k]}}
/* PLUMA: raíz, ángulo, largo, medio ancho, curva. Media pluma en luz y media en sombra partidas por el raquis, barbas cortadas en la orilla.
   o.pt=[rampa,desde] punta de otro color · o.oj ojo de luz · o.b luz · o.fi 1=larga y afilada (quetzal) */
var PV=[[[0,.36],[.16,.62],[.5,.92],[.76,1],[.92,.66],[1,.14]],[[0,.4],[.2,.78],[.5,1],[.78,.78],[.93,.4],[1,.06]]];
function pluma(L,x,y,a,l,w,cu,R,o){o=o||{};var c=cos(a),s=sin(a),n=-s,m=c,p=[],i,V=PV[o.fi?1:0];for(i=0;i<V.length;i++){var u=V[i][0],d=cu*l*u*u;p.push(x+c*l*u+n*d,y+s*l*u+m*d,mx(.5,w*V[i][1]))}
 var T=tubT(p,4),b=o.b||0,se=o.se||1,ci=8+hh(se,3,1)*5,q=o.pt;
 /* cortes de la barba: afuera muerden la orilla, adentro son una raya de sombra (nada de agujeros que parpadeen) */
 function co(A){return A.u>.28&&A.u<.93&&md(A.s-ab(A.w)*w*1.2+se*3.7+(A.w>0?ci*.45:0),ci)<1.2}
 function tn(A){var h=A.w*(sin(A.a)*.55-cos(A.a)*.8)<0?1:0;/* mitad que ve la luz */
  if(w>3.4&&ab(A.w)*A.r<.55&&A.u<.88)return 4;if(w>4&&ab(A.w)>.5&&co(A))return 1;if(!h)return ab(A.w)>.7?1:2;return A.u>.3&&A.w*A.w>.1&&A.w*A.w<.42&&A.u<.8&&w>4.4?4:3}
 var g=L.f(function(X,Y){if(!T.te(X,Y))return false;return!(w>3&&ab(A.w)>.76&&co(A))},T.bb,R,function(X,Y,A){return mx(0,tn(A)+b)},{li:o.li==null?0:o.li,so:o.so,g:o.g,cl:o.cl});
 if(q)L.f(T.te,T.bb,q[0],function(X,Y,A){var k=A.u-ab(A.w)*.08-q[1];if(k<0)return null;return k<1.4/l?0:mx(0,mn(3,tn(A))+b)},{en:g});
 if(o.oj){var e=enTubo(T,T.L*(q?q[1]-.09:.8),0),r=w*.5;L.ell(e[0],e[1],r*1.3,r*1.3,o.oj[0],1,{en:g});L.ell(e[0]-.3,e[1]-.3,r*.8,r*.8,o.oj[0],3,{en:g});if(r>1.8)L.ell(e[0]-.6,e[1]-.6,r*.36,r*.36,o.oj[0],4,{en:g})}
 return g}
/* CUERPO de serpiente: lomo de escamas en rombo, cinta dorada, panza de placas. pa=+1/-1 de qué lado del tubo va la panza; fa desliza las escamas (repta) */
function cuerpo(L,p,o){var T=tubT(p,8),pa=o.pa||1,fa=o.fa||0,b=o.b||0,g;if(o.cresta){var q,n=fl(T.L/o.cresta[0]);for(var i=0;i<n;i++){var s=(i+md(fa/o.cresta[0],1))*o.cresta[0];if(s<(o.cresta[2]||4)||s>T.L-(o.cresta[3]||4))continue;q=enTubo(T,s,-pa*.86);var ii=i-fl(fa/o.cresta[0]),a=q[2]-pa*PI/2+(o.cresta[4]||.75),h=o.cresta[1]*(.9+.2*(md(ii,2)))*(.6+.4*mn(1,mn(s,T.L-s)/40))*mx(0,mn(1,mn(s-(o.cresta[2]||4),T.L-(o.cresta[3]||4)-s)/13));if(h<3.4)continue;pluma(L,q[0],q[1],a+sin((o.ph||0)+s*.05)*.1,h,h*.25,(o.cresta[4]||.75)*.2,md(ii,3)?TUR:QUE,{se:md(ii,6),b:b,li:0,cl:o.cl,pt:md(ii,3)?null:[ORO,.7]})}}
 var W=o.esc||7.4;
 g=L.f(T.te,T.bb,function(x,y){T.te(x,y);var v=A.w*pa;return v>.34?MAR:v>.22||v<-.84&&md(A.s-fa,W*2)<W*1.25?ORO:QUE},function(x,y,A){var v=A.w*pa,li=-.55*A.nx-.8*A.ny,t=li>.56?4:li>-.12?3:li>-.62?2:1,s=A.s-fa;
  if(v>.34){var j=md(s+v*3,W);t=t-(j<1.1?2:j<2.3?1:0);if(li>.56&&j>2.3)t=4;return mx(0,t+b)}
  if(v>.22)return mx(1,li>.2?4:t-1)+(b<0?b:0);
  if(v<-.84&&md(s,W*2)<W*1.25)return mx(0,mx(1,md(s,W*2)<1.2?0:t)+b);
  /* rombos: orilla oscura abajo, plano de luz arriba */
  var U=s/W,H=(v+.3)*(A.r/W)*1.05,e=U+H,f=U-H,ea=md(e,1),fb=md(f,1),c=mn(ea,1-fb),d=mn(1-ea,fb);t--;
  if(c<.17||d<.12)return mx(0,t-1+b);
  if(li>-.12&&ea>.45&&fb<.5&&li<.86)t++;
  if((md(fl(e),3)===0&&md(fl(f),3)===0))t+=1;return mx(0,mn(4,t+b))},{so:o.so,li:0,cl:o.cl});return{T:T,g:g}}
/* ═ CABEZA ═ o={x,y,k,yaw,pit,rol,D, ab:quijada en radianes, le:[largo,vaivén,alza] lengua, oj:0..1 párpado, mi:mirada, br:brillo de garganta} */
var cT=tab([-22,0,20,36,46,58,72],[25,32,35,31,24,21,14]),cW=tab([-22,0,20,36,46,58,72],[25,31,32,27,18,14.5,10]),cE=tab([-22,0,20,36,46,58,72],[18,25,29,26,18,16,11]),
 lW=tab([-22,0,20,36,46,58,72],[36,43,42,36,29,22,13]),lY=tab([-22,0,20,36,46,58,72],[-18,-17,-13,-8.4,-5,-3,-4]),jX=tab([2,20,40,56,66],[37,34,27,18,8]),jY=tab([2,20,40,56,66],[2,3,4,5,5]);
function testa(L,o){var V=camara(o),K=o.k||1,G={V:V},i,j,ca=cos(o.ab),sa=sin(o.ab),HY=-15,HZ=-6,ce=o.yaw<=0?1:-1,LU=ce>0,LJ=cl(ab(o.yaw)/.35,0,1);/* LU: el lado de cerca es el de la sombra */
 function JW(x,y,z){return V(x,HY+y*ca-z*sa,HZ+z*ca+y*sa)}
 function pr(p,f){var r=[];for(var i=0;i<p.length;i+=3){var q=(f||V)(p[i],p[i+1],p[i+2]);r.push(q[0],q[1])}return r}
 function cu(p,f,D){return pr(sp(p,3,0,D||5),f)}
 function top(u,z){return[u*cW(z),cT(z)-(cT(z)-cE(z))*u*u,z]}
 function lado(v,z,e){return[e*(cW(z)+(lW(z)-cW(z))*Math.pow(mx(0,v),.6)),cE(z)+(lY(z)-cE(z))*v,z]}
 function area(p){for(var i=0,a=0,n=p.length;i<n;i+=2){var j=(i+2)%n;a+=p[i]*p[j+1]-p[j]*p[i+1]}return a}
 G.top=function(u,z){var t=top(u,z);return V(t[0],t[1],t[2])};G.pr=pr;G.JW=JW;
 function L3(v,z,e){var t=lado(v,z,e);return V(t[0],t[1],t[2])}
 function pol(a,e){var r=[];for(var i=0;i<a.length;i+=2){var q=L3(a[i],a[i+1],e);r.push(q[0],q[1])}return r}
 /* placa con cantos: filo de luz arriba-izquierda, tinta suave abajo-derecha */
 function placa(r,R,t,g,op){op=op||{};L.poly(r,R,t,g?{en:g}:{li:0,lr:op.lr,g:op.g});var n=r.length,cx=0,cy=0,k;for(k=0;k<n;k+=2){cx+=r[k]*2/n;cy+=r[k+1]*2/n}for(k=0;k<n;k+=2){var j=(k+2)%n,ex=r[j]-r[k],ey=r[j+1]-r[k+1],l=Math.hypot(ex,ey)||1,nx=ey/l,ny=-ex/l;if(((r[k]+r[j])/2-cx)*nx+((r[k+1]+r[j+1])/2-cy)*ny<0){nx=-nx;ny=-ny}var li=-.55*nx-.8*ny;if(li>.25&&op.f!==0)L.ln([r[k]-nx,r[k+1]-ny,r[j]-nx,r[j+1]-ny],R,mn(4,t+1),{en:g||undefined,on:1,mg:1});else if(li<-.1&&g)L.ln([r[k],r[k+1],r[j],r[j+1]],R,mx(0,op.s==null?1:op.s),{en:g})}}
 var RI=[2,20,40,56,66],rim=[],lab=[];for(i=0;i<5;i++)rim.push(-jX(RI[i]),jY(RI[i]),RI[i]);rim.push(0,5,69);for(i=4;i>=0;i--)rim.push(jX(RI[i]),jY(RI[i]),RI[i]);
 for(i=0;i<=10;i++){var z=-6+i*7.8;lab.push(-lW(z),lY(z),z)}lab.push(0,-4.4,75);for(i=10;i>=0;i--){z=-6+i*7.8;lab.push(lW(z),lY(z),z)}
 var rimP=cu(rim,JW,4),labP=pr(lab);
 function rev(p){var r=[];for(var i=p.length-2;i>=0;i-=2)r.push(p[i],p[i+1]);return r}
 var SG=area(pol([.5,20,.5,34,.8,34,.8,20],ce))*ce>0?1:-1;function ve(p,e){return area(p)*e*SG>0}
 /* ── quijada por fuera ── */
 G.quijada=function(){var ch=G.gq=++L.n,e2=[-ce,ce],P;
  function cara(e){var p=[],r=[0,-8,68];for(i=0;i<5;i++)p.push(e*jX(RI[i]),jY(RI[i]),RI[i]);p.push(0,5,69);for(i=4;i>=0;i--)r.push(e*jX(RI[i])*(.96-.02*i),-8-(4-i)*2.6,RI[i]-(i>2?3:0));return cu(p,JW,4).concat(cu(r,JW,4))}
  var a=cara(-ce),c=cara(ce);if(ve(a,-ce))L.poly(a,QUE,LU?3:1,{g:ch});L.poly(c,QUE,LU?1:2,{g:ch});
  e2.forEach(function(e){var cer=e===ce,t0=cer?(LU?1:3):(LU?3:1);
   /* escamas grandes de la quijada en dos hileras */
   for(j=1;j>=0;j--)for(i=0;i<6;i++){var z0=5+i*10.4+j*5.2,z1=z0+10.4,y0=-6-j*6.4+i*.3,y1=y0-7.6,f=function(z,y){var t=cl((-y-4)/20,0,1);return[e*jX(cl(z,2,66))*(1.01-.08*t),y,z]};if(z1>69)continue;var P=pr([].concat(f(z0,y0),f(z1-1,y0+.4),f(z1,mz(y0,y1,.5)),f(mz(z0,z1,.6),y1),f(z0-2,mz(y0,y1,.6))),JW);if(ve(P,e))placa(P,QUE,t0+(j===0&&i%2?1:0),ch,{s:0})}
   for(i=0;i<9;i++){var u0=3+i*7.1,u1=u0+6.9,h=function(z,y){return[e*jX(cl(z,2,66)),jY(z)+y,z]};P=pr([].concat(h(u0,0),h(u1,.4),h(u1-.8,-7.4),h(u0+.8,-7.4)),JW);if(ve(P,e))placa(P,MAR,(cer?(LU?2:3):(LU?3:2))-(i%3===2?1:0),0,{lr:MAR,g:G.gl||(G.gl=++L.n)})}});
  P=pr([-9,5.4,65.4,-5,5.6,68.6,0,5.6,70,5,5.6,68.6,9,5.4,65.4,8.6,-3.4,64,4.6,-3.8,66.8,0,-4,68,-4.6,-3.8,66.8,-8.6,-3.4,64],JW);L.poly(P,MAR,LU?3:3,{li:0,lr:MAR,g:G.gl});L.ln(pr([-4,5,69,-4,-3,67],JW),MAR,1,{en:G.gl});L.ln(pr([4,5,69,4,-3,67],JW),MAR,1,{en:G.gl});
  /* mentón */
  var m2=pr([-6,-3,67,0,-4,70,6,-3,67,3,-11,63,0,-13,64,-3,-11,63],JW);placa(m2,ORO,3,0,{lr:ORO})};
 G.hueco=function(){var g=G.gh=L.poly(labP.concat(rev(rimP)),FAU,0,{}),br=o.br||0;
  /* paladar en costillas */
  for(i=0;i<5;i++){var z=62-i*11,p=cu([-lW(z)*.8,lY(z)-1,z,0,lY(z)+6,z+4,lW(z)*.8,lY(z)-1,z],V,4);L.ln(p,FAU,i<3?2:1,{en:g,g:i<2?3:2})}
  var pi_=rim.map(function(v,i){return i%3===0?v*.88:i%3===1?v-3:v*.96});L.poly(cu(pi_,JW,4),FAU,2,{en:g});
  L.poly(cu([-26,0,4,-22,1,26,-14,2,43,0,2,53,14,2,43,22,1,26,26,0,4],JW,4),FAU,1,{en:g});
  /* garganta: hondo, con la luz del cenote que sube */
  var t=V(0,-12,-4),t2=JW(0,4,10),gx=mz(t[0],t2[0],.5),gy=mz(t[1],t2[1],.5)+1,gr=t[3];L.ell(gx,gy,20*gr,12*gr,FAU,0,{en:g});if(br>0){L.ell(gx,gy,15*gr*br,8.4*gr*br,HON,3,{en:g});L.ell(gx,gy,10.6*gr*br,5.6*gr*br,CEN,2,{en:g});L.ell(gx,gy,6.4*gr*br,3.2*gr*br,CEN,3,{en:g});if(br>.8)L.ell(gx,gy,3.4*gr*br,1.8*gr*br,CEN,4,{en:g})}
  L.ln(cu(rim.map(function(v,i){return i%3===0?v*.94:i%3===1?v-1:v*.98}),JW,4),FAU,3,{en:g,g:2});return g};
 /* diente: hoja curva con filo de luz y encía */
 function diente(f,x,y,z,l,w,cz,cx){var a=f(x,y,z),b=f(x+(cx||0)*.45,y+l*.5,z-cz*.55),c=f(x+(cx||0),y+l,z+cz*.7),k=a[3],T=[a[0],a[1],w*k,mz(a[0],b[0],.55),mz(a[1],b[1],.55),w*k*.86,b[0],b[1],w*k*.62,c[0],c[1],.4];
  var g=L.tubo(T,MAR,function(X,Y,A){var h=-.85*A.nx-.25*A.ny;return h>.12?4:h>-.5?3:2},{li:0,so:[2,2,1],lr:FAU});return g}
 G.dientesAb=function(){[22,35,48,60].forEach(function(z,i){[-ce,ce].forEach(function(e){diente(JW,e*jX(z)*.88,jY(z)-2,z*.97,[8,9,11,17][i],[1.6,1.7,2,2.5][i],-1,-e*2);var q=JW(e*jX(z)*.88,jY(z)-2.4,z*.97);L.ell(q[0],q[1],[2.6,2.8,3.2,3.8][i]*q[3],1.7*q[3],FAU,2,{li:-1})})})};
 G.dientesAr=function(cerca){var e=cerca?ce:-ce;[12,22,32,42,52].forEach(function(z,i){var p=pol([.9,z,.9,z+4,1,z+4,1,z],e);if(cerca||ve(p,e))diente(V,e*(lW(z)-2.4),lY(z)+3,z,[-9,-10,-12,-11,-9][i],[1.9,2.1,2.3,2.3,2][i],-2,0)});diente(V,e*13,3,64,-32,3.9,-10,e*2.4)};
 /* lengua partida: sale, cuelga y se riza. le=[largo,vaivén,alza] */
 G.lengua=function(){var q=o.le||[1,0,0],l=q[0],v=q[1],al=q[2]||0;if(l<.12)return;
  var P=[JW(0,1,12),JW(0,3,36),JW(-1,9+al*4,56),V(-7,-17-sa*9+al*8,76),V(-16-v*2,-21-sa*9+al*16+v*2,84),V(-25-v*3,-15-sa*7+al*24+v*5,86)],p=[],R=[5,5.2,4.6,3.8,3,2.2];P.forEach(function(a,i){var a0=P[0];p.push(mz(a0[0],a[0],l),mz(a0[1],a[1],l),R[i]*K*(.7+.3*l)*mn(1.2,a[3]/K))});
  var e=[p[15],p[16]],an=at(p[16]-p[13],p[15]-p[12]),r=1.9*K;[-.62,.5].forEach(function(d,i){var A0=an+d,x1=e[0]+cos(A0)*7*K,y1=e[1]+sin(A0)*7*K,A1=an+d*2.6+v*.2,x2=x1+cos(A1)*7*K,y2=y1+sin(A1)*7*K;L.tubo([e[0],e[1],r,x1,y1,r*.8,x2,y2,.5],GRO,luzT(.1,4,3,2),{})});
  var T=tubT(p,7),g=pinta(L,T,GRO,luzT(.05,4,3,2),{so:[2,3,1]});sobre(L,T,GRO,g,function(s,w,A){return ab(w)*A.r<.8&&A.u>.1&&A.u<.9?1:null})};
 /* ── cráneo ── */
 G.craneo=function(){var g=G.gc=++L.n,Zs=[-22,-10,0,10,20,28,36,42,46,52,58,66,72];
  function lin(fn){var r=[];Zs.forEach(function(z){var t=fn(z),v=V(t[0],t[1],t[2]);r.push(v[0],v[1])});return r}
  var eI=lin(function(z){return top(-1,z)}),eD=lin(function(z){return top(1,z)}),lI=lin(function(z){return lado(1,z,-1)}),lD=lin(function(z){return lado(1,z,1)}),far=LU?[eI,lI]:[eD,lD],nea=LU?[eD,lD]:[eI,lI],e=ce;
  L.poly(far[0].concat(rev(far[1])),QUE,LU?3:1,{g:g});
  L.poly(pr([-10,11,72,-14,16,60,0,21,60,14,16,60,10,11,72,16,-1.6,66,12,-3,73,0,-3.6,76,-12,-3,73,-16,-1.6,66]),QUE,3,{g:g});
  L.poly(nea[0].concat(rev(nea[1])),QUE,LU?2:3,{g:g});L.poly(eI.concat(rev(eD)),QUE,3,{g:g});
  /* costados en placas grandes que siguen el labio */
  [-ce,ce].forEach(function(e){var cer=e===ce,b=cer?(LU?1:2):(LU?2:1),Q=[
    [.02,-22,.02,-8,.36,-6,.4,-22,1],[.4,-22,.38,-7,.72,-4,.74,-20,0],[.02,-8,.02,8,.34,10,.36,-6,1],[.38,-7,.34,10,.72,12,.72,-4,1],[.34,10,.5,27,.72,29,.72,12,0],
    [.5,27,.42,42,.7,44,.72,29,1],[.06,44,.04,58,.34,57,.42,43,1],[.42,43,.34,57,.68,59,.7,44,0]];
   Q.forEach(function(q){var P=pol(q.slice(0,8),e);if(ve(P,e))placa(P,QUE,b+q[8],g,{s:0,f:cer&&LU&&!q[8]?0:1})})});
  /* cara de enfrente bajo la ceja: el escalón donde viven los ojos */
  [-1,1].forEach(function(e){L.poly(pr(e===ce?[e*9,25,48,e*28,29,40,e*38,24,24,e*39,8,24,e*30,4,38,e*17,9,50]:[e*8,24.4,50,e*26,29,42,e*mz(38,34,LJ),23,mz(24,37,LJ),e*mz(39,34,LJ),8,mz(24,37,LJ),e*26,3,44,e*15,8,53]),QUE,e===ce?2:LU?2:1,{g:g})});
  /* cachete: escamas traslapadas entre el ojo y el labio, base en penumbra y canto con luz */
  [-ce,ce].forEach(function(e){var cer=e===ce,b=cer?(LU?2:3):(LU?3:2);L.poly(pol([.36,-22,.36,8,.45,26,.5,46,.84,46,.84,-22],e),QUE,b-1,{en:g});for(var j=2;j>=0;j--)for(var i=0;i<9;i++){var z=-16+i*7.4+(j%2)*3.7,v0=.36+j*.13+mx(0,z-6)*.004,h=.15,z1=z+7.4;if(z1>45||j===0&&z>30)continue;var P=pol([v0,z,v0,z1,v0+h*.6,z1+1.4,v0+h,z+4,v0+h*.6,z-.6],e);if(ve(P,e)){L.poly(P,QUE,b+((i*2+j)%5===0?1:0)-(z<2?1:0),{en:g});L.ln([P[4],P[5],P[6],P[7],P[8],P[9]],QUE,mx(0,b-2),{en:g,sp:1,D:3});L.ln([P[0],P[1],P[2],P[3]],QUE,mn(4,b+(z<2?0:1)),{en:g})}}});
  /* labio de arriba */
  var gl=++L.n;[-ce,ce].forEach(function(e){var cer=e===ce;for(var i=0;i<9;i++){var z0=-16+i*9.6,z1=z0+9.4;if(z1>71)continue;var P=pol([.8,z0+.4,.8,z1-.4,1.05,z1,1.05,z0],e);if(ve(P,e))placa(P,MAR,(cer?(LU?2:3):(LU?3:2))-(i%3===1?1:0),0,{lr:MAR,g:gl})}});
  /* techo */
  function plk(a,t){var r=[];for(var i=0;i<a.length;i+=2){var t0=top(a[i],a[i+1]),q=V(t0[0],t0[1],t0[2]);r.push(q[0],q[1])}placa(r,QUE,t,g)}
  plk([-.98,-20,-.05,-21,-.04,-3,-.3,2,-.98,-2],3);plk([.05,-21,.98,-20,.98,-2,.3,2,.04,-3],2);plk([-.27,4,0,-1,.27,4,.3,20,.0,30,-.3,20],3);
  plk([-.98,2,-.35,4,-.38,20,-.98,22],3);plk([.35,4,.98,2,.98,22,.38,20],2);plk([-.96,26,-.34,23,-.05,33,-.06,42,-.9,40],3);plk([.34,23,.96,26,.9,40,.06,42,.05,33],2);plk([-.92,45,-.05,44,-.05,59,-.9,60],3);plk([.05,44,.92,45,.9,60,.05,59],3);
  /* emblema de jade y oro entre las cejas */
  L.poly(pr([0,35.4,25,-7,33,33,0,28,42,7,33,33]),ORO,3,{en:g});L.poly(pr([0,34.6,28,-4.4,32.6,33.4,0,29.4,39,4.4,32.6,33.4]),JAD,3,{en:g});L.poly(pr([0,34,29,-3,32.6,33.4,0,32.4,34]),JAD,4,{en:g});
  /* frente del hocico: nariz, narinas y labio */
  placa(pr([-10,11,72.4,-13.4,15.6,60,0,20.4,60,13.4,15.6,60,10,11,72.4,14,1,70.4,0,1.2,75.4,-14,1,70.4]),QUE,3,g,{s:1});
  placa(pr([-4.4,9,75,-6,17,64,0,19.8,61,6,17,64,4.4,8.4,75,0,4,75.8]),QUE,4,g,{s:2});
  var fx_=[-15.6,-10,-4.2,4.2,10,15.6],zf=function(x){return 75.6-x*x*.037};for(i=0;i<5;i++){var a0=fx_[i],b0=fx_[i+1];placa(pr([a0*.94,1.6,zf(a0)-.4,b0*.94,1.6,zf(b0)-.4,b0,-3-(i===2?1:0),zf(b0),(a0+b0)/2,-4.4,zf((a0+b0)/2)+.4,a0,-3-(i===2?1:0),zf(a0)]),MAR,[3,4,4,3,2][LU?i:4-i],0,{lr:MAR,g:gl});if(i)L.ln(pr([a0*.94,1.6,zf(a0)-.4,a0,-3-(i===2?1:0),zf(a0)+.4]),MAR,1,{en:gl})}
  [-1,1].forEach(function(e){L.cur(pr([e*5.4,10.4,74,e*7.6,14.4,70,e*11.4,13.6,68,e*12,9.4,70,e*9,7.6,73]),QUE,1,{en:g,D:4});L.cur(pr([e*6.2,10,74,e*8,12.8,70.4,e*10.8,12.4,69,e*11,9.8,70.4,e*8.8,8.6,73]),FAU,0,{en:g,D:4});L.ln(pr([e*5.2,11.6,74,e*7.6,15.6,69,e*11.8,14.6,67]),QUE,4,{en:g,sp:1})});
  return g};
 /* ojo: almendra de brasa en el escalón de la frente, cortada recta por la ceja; el lagrimal apunta al hocico */
 G.ojo=function(e){var g=G.gc,LE=e===ce?0:LJ,op=o.oj==null?1:o.oj,cer=e===ce;function M(a){return a.reduce(function(r,p){/* p=[u hacia afuera 0..1, v alto -1..1] */var u=p[0],v=p[1],q=V(e*mz(12-2*LE,cer?36:38-7*LE,u),mz(11.4,18,u)+(o.en||0)*mz(-2,3,u)+v*(5.8-1.2*u),mz(49.6+3*LE,25+(cer?0:14*LE),u)+(u>.3&&u<.8?2:0));r.push(q[0],q[1]);return r},[])}
  L.cur(M([[-.02,-.35],[.3,1.1],[.75,1.5],[1.04,.9],[1.0,-.4],[.7,-1.15],[.3,-1.1]]),QUE,0,{en:g,D:4});
  if(op<.12){L.ln(M([[.06,-.2],[.4,-.45],[.7,-.3],[.94,.2]]),QUE,3,{sp:1,en:g,g:2});return}
  var h=function(v){return v>0?v*op:v*(.4+.6*op)},A1=M([[.07,h(-.2)],[.3,h(.62)],[.7,h(1.05)],[.95,h(.6)],[.86,h(-.35)],[.62,h(-.8)],[.32,h(-.75)]]),A2=M([[.14,h(-.16)],[.33,h(.46)],[.68,h(.8)],[.87,h(.44)],[.79,h(-.25)],[.6,h(-.55)],[.34,h(-.5)]]),A3=M([[.24,h(0)],[.38,h(.4)],[.6,h(.62)],[.62,h(.1)],[.5,h(-.25)],[.34,h(-.25)]]);
  L.cur(A1,CEN,2,{en:g,D:4});L.cur(A2,CEN,3,{en:g,D:4});L.cur(A3,CEN,4,{en:g,D:4});var mi=(o.mi||0)*.12*e;L.cur(M([[.45+mi,h(.1)],[.51+mi,h(1.0)],[.57+mi,h(.1)],[.52+mi,h(-.78)]]),FAU,0,{en:g,D:4});
  L.ln(M([[.04,-.5],[.32,-1.0],[.64,-1.05],[.94,-.5]]),QUE,cer&&LU?2:4,{en:g,sp:1});var c=M([[.95,.3]]);G.po=c};
 /* ceja: placa de oro que pesa sobre el ojo y termina en cuerno enroscado */
 G.ceja=function(e){var fa_=e===ce?1:.84,p=e!==ce&&LJ>.4?[[11,19.6,54,1.2],[16,23.8,50,2.4],[24,27.4,44,3.6],[32,31,34,3.8],[39,38,20,3.4],[43.6,47,9,2.8],[44.6,56,5,1.9],[42,63,5,.7]]:[[13,20,50.6,1.2],[19,24.4,45,3*fa_],[28,28,35,4.6*fa_],[37,31.4,22,4.7*fa_],[43.4,38,10,4.1*fa_],[48,47,2,3.2*fa_],[49.4,56,0,2.2*fa_],[46,63,2,.8]],r=[];p.forEach(function(a){var q=V(e*a[0],a[1]+(o.en||0)*cl((a[0]-26)*.36,-4.6,4),a[2]);r.push(q[0],q[1],a[3]*q[3])});var T=tubT(r,7),g=pinta(L,T,ORO,function(x,y,A){var li=-.5*A.nx-.8*A.ny;return li>.5?4:li>-.1?3:li>-.62?2:1},{so:[1,4,2]});
  sobre(L,T,ORO,g,function(s,w,A){var li=-.5*A.nx-.8*A.ny;if(A.u>.5&&A.u<.94){var k=md(s+ab(w)*2.4,6.6);return k<1.2?(li>.5?2:1):null}return null});return g};
 /* espiga de la nariz: tres plumas cortas de oro y jade echadas hacia atrás */
 G.espiga=function(fz){[[0,22,70,15,-.0],[0,26,58,19,.1],[0,28,45,22,.2]].reverse().forEach(function(a,i){var q=V(a[0],a[1]-3,a[2]),t=V(a[0],a[1]+a[3]*.8,a[2]-a[3]*(1+(fz||0))),d=Math.hypot(t[0]-q[0],t[1]-q[1]);pluma(L,q[0],q[1],at(t[1]-q[1],t[0]-q[0]),mx(9,d),3.7*q[3],ce*.12,i%2?TUR:GRO,{pt:[ORO,.68],se:i+4,so:[1,3,1]})})};
 return G}
/* melena: abanico de plumas en dos capas alrededor del cuello. c=[x,y] centro · de..ha ángulos · l largo(a) */
function abanico(L,x,y,n,de,ha,ra,fl_,o){for(var i=0;i<n;i++){var j=o.or?o.or(i,n):i,u=n>1?j/(n-1):.5,a=mz(de,ha,u),q=fl_(u,j,a);pluma(L,x+cos(a)*ra[0],y+sin(a)*ra[1],a+(q.da||0),q.l,q.w,q.c||0,q.R,{pt:q.pt,fi:q.fi,oj:q.oj,se:j*3+(o.se||0),b:q.b||0,so:o.so})}}
/* piscina de cenote */
function cenote(L,x,y,rx,ry,ph,o){o=o||{};var O={fx:1,li:-1,g:++L.n},g=O.g;L.ell(x,y,rx,ry,HON,0,O);L.ell(x,y+.6,rx-2.4,ry-1.4,HON,1,O);L.ell(x-4,y+1.4,rx*.8,ry*.74,HON,2,O);L.ell(x-8,y+2.4,rx*.52,ry*.46,HON,3,O);
 for(var k=0;k<4;k++){var q=.95-k*.2;L.f(function(X,Y){var a=(X-x+k*2)/(rx*q),c=(Y-y-k*.6)/(ry*q),d=sq(a*a+c*c),t=at(c,a)+ph*(k%2?-1:1)*1+k*1.3;return ab(d-1)<.75/(ry*q)*(.4+.6*ab(c/d))+.006&&md(t*(3+k)/TAU,1)<.5+.16*sin(t*2)},[x-rx,y-ry,x+rx,y+ry],k%2?CEN:HON,function(X,Y){return k===0?2:k%2?(Y>y?2:1):4},O)}return g}
/* espuma donde el cuerpo corta el agua: anillo de copetes y gotas que brincan */
function espuma(L,x,y,rx,ph,se,al,ky){ky=ky||.3;var o={fx:1,li:-1},E=["#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],i,n=mx(5,rd(rx*.55));for(i=0;i<n;i++){var a=i/n*TAU+.3,c=x+cos(a)*rx,d=y+sin(a)*rx*ky,k=1.9+hh(i,se,1)*1.6+sin(ph*2+i*2.1)*.7;L.ell(c,d,k*1.6,k*.9,E,sin(a)>-.1?1:0,o)}for(i=0;i<n;i++){a=i/n*TAU+.3;if(sin(a)<-.5)continue;c=x+cos(a)*rx;d=y+sin(a)*rx*ky;k=1.9+hh(i,se,1)*1.6+sin(ph*2+i*2.1)*.7;L.ell(c-.4,d-.8,k*1.1,k*.55,E,i%3?2:3,o)}
 for(i=0;i<(al?6:3);i++){var t=md(ph/TAU+hh(i,se,5),1),h=(al||9)*(.7+hh(i,se,6)*.6),s=hh(i,se,7)<.5?-1:1;c=x+s*rx*(.8+t*.5);d=y-4*h*t*(1-t);L.ell(c,d,1.1,1.3,E,2+(t<.5?1:0),o)}}

/* corona de agua: dedos gruesos con cabeza de gota que suben, se abren y se rompen. t de 0 (nace) a 1 (cae). Tres pasadas planas: orilla honda, cuerpo, luz */
function salpica(L,x,y,w,h,t,se,n){var o={fx:1,li:-1},i,E=["#0c4560","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],al=Math.pow(sin(mn(1,mx(0,t)*1.02)*PI),.7),D=[],k;n=n||6;if(t<=0||t>=1)return;
 for(i=0;i<n;i++){var u=(i+.5)/n*2-1,H=h*al*(.5+.5*hh(i,se,1))*(1-.3*u*u),X=x+u*w*(.45+t*.3),X2=x+u*w*(.8+t*.75),g=mx(1.2,w*.15*(.8+.5*hh(i,se,2))*(1-t*.45));if(H>5)D.push([X,X2,H,g,i])}
 function pas(dr,te,dx,dy,ma){D.forEach(function(d){var X=d[0]+dx,X2=d[1]+dx,H=d[2],g=d[3]*ma;L.tubo([X,y+2+dy,g*1.5+dr,mz(X,X2,.2),y-H*.4+dy,g*.85+dr,mz(X,X2,.62),y-H*.78+dy,mx(.5,g*.5*(1-t*.5))+dr,X2,y-H+dy,g*.86+dr],E,te,o)})}
 pas(1,0,0,0,1);pas(0,1,0,0,1);pas(0,2,-.7,-.7,.72);D.forEach(function(d,i){var X=d[0],X2=d[1],H=d[2],g=d[3];L.tubo([mz(X,X2,.1)-1.2,y-H*.3,.6,mz(X,X2,.34)-1.4,y-H*.52,g*.32,mz(X,X2,.66)-1,y-H*.8,mx(.5,g*.2),X2-1,y-H-1,g*.42],E,3,o);if(i)L.tubo([X-g*1.15,y+1,.9,X-g*1.05,y-H*.18,1.3,X-g*.9,y-H*.4,.5],E,1,o)});D.forEach(function(d){L.ell(d[1]-1.2,y-d[2]-1.2,d[3]*.34,d[3]*.34,E,4,o)});for(i=0,k=rd(w*.42)+3;i<k;i++){var ux=(i+.5)/k*2-1,rr=1.8+hh(i,se,11)*1.9;L.ell(x+ux*w*(.86+t*.3),y+3+sq(1-ux*ux)*w*.09,rr*1.7,rr,E,1,o);L.ell(x+ux*w*(.86+t*.3)-.6,y+2+sq(1-ux*ux)*w*.09,rr*1.3,rr*.66,E,i%3?3:4,o)}
 for(i=0;i<n;i++)for(k=0;k<2;k++){var q=hh(i,k,se+5),p=hh(i,k,se+9),v=t*(.9+q*.5),u2=(i+.5)/n*2-1,gx=x+u2*w*(.7+v*1.5)+(q-.5)*8,gy=y-h*(2.6+p)*v+h*3*v*v-4,r=(1.3+p*1.9)*(1-t*.4);if(gy<y+2&&t>.12){L.ell(gx,gy,r+.8,r*1.2+.8,E,0,o);L.ell(gx,gy,r,r*1.2,E,2,o);L.pt(gx-.6,gy-.8,E,4,{fx:1})}}}
/* gotas que vienen hacia la cámara: gajo oscuro, cuerpo y brillo */
function goton(L,x,y,r,a){var c=cos(a),s=sin(a);L.tubo([x,y,r,x-c*r*1.5,y-s*r*1.5,r*.62,x-c*r*3,y-s*r*3,.5],HON,3,{});L.ell(x,y,r*.72,r*.72,CEN,2,{li:-1});L.ell(x-r*.25,y-r*.3,r*.34,r*.3,CEN,4,{li:-1})}
/* líneas de velocidad que salen de un punto */
function rafaga(L,x,y,n,r0,r1,se,R,t,a0,a1){for(var i=0;i<n;i++){var a=a0==null?i/n*TAU+hh(i,se,1)*.4:mz(a0,a1,(i+.5)/n)+(hh(i,se,1)-.5)*.12,p=r0*(1+hh(i,se,2)*.3),q=r1*(.7+hh(i,se,3)*.3),c=cos(a),s=sin(a),g=1.1+hh(i,se,4)*1.1;L.poly([x+c*p,y+s*p,x+c*mz(p,q,.4)-s*g,y+s*mz(p,q,.4)+c*g,x+c*q,y+s*q,x+c*mz(p,q,.4)+s*g,y+s*mz(p,q,.4)-c*g],R,t,{fx:1,li:-1,sb:1})}}
/*</F3A>*/
/*<F3B>*/
/* ═════════ 10 · FASE 3 · GUARDIÁN DEL CENOTE ═════════ */
/* esfera de agua: gajo oscuro, luz que rebota abajo, dos brillos y gotas en órbita */
function esfera(L,x,y,r,ph,b){var o={fx:1,li:-1},g=L.ell(x,y,r,r,HON,1,{});L.ell(x-.4,y+.6,r-1,r-1,HON,3,{en:g});L.ell(x-r*.12,y-r*.12,r*.74,r*.74,HON,2,{en:g});
 L.f(function(X,Y){var d=Math.hypot(X-x,Y-y)/r,w=(Y-y)+sin((X-x)*.55+ph)*1.5;return d<.94&&w>r*.08},[x-r,y-r,x+r,y+r],HON,3,{en:g});L.f(function(X,Y){var d=Math.hypot(X-x,Y-y)/r,w=(Y-y)+sin((X-x)*.55+ph)*1.5;return d<.94&&w>r*.08&&w<r*.08+1.4},[x-r,y-r,x+r,y+r],CEN,3,{en:g});
 L.f(function(X,Y){var d=Math.hypot(X-x,Y-y)/r,a=at(Y-y,X-x);return d<.9&&d>.66&&a>.2&&a<1.9},[x-r,y-r,x+r,y+r],CEN,2,{en:g});
 L.f(function(X,Y){var d=Math.hypot(X-x,Y-y)/r,a=at(Y-y,X-x);return d<.84&&d>.56&&a<-1.7&&a>-2.9},[x-r,y-r,x+r,y+r],CEN,4,{en:g});L.ell(x+r*.36,y-r*.42,1.1,1.1,CEN,3,{en:g});
 for(var i=0;i<4;i++){var a=ph*1+i*TAU/4,X=x+cos(a)*r*1.55,Y=y+sin(a)*r*.5;if(sin(a)<-.3)continue;L.ell(X,Y,1.7,1.5,CEN,3,{})}
 if(b)aroNeon(L,x,y,r*1.42,r*1.42,0,ph*.5,CEN,1)}
/* capa de guacamaya: tres hileras de plumas que cuelgan de una línea (hombro→muñeca). q=[x,y,…] línea · la largo · cae ángulo medio · ab apertura */
function capaPl(L,q,o){var s=sp(q,2,0,8),n=s.length/2,k,i;function en(u){var i=cl(u,0,1)*(n-1),a=mn(n-2,fl(i)),t=i-a;return[mz(s[a*2],s[a*2+2],t),mz(s[a*2+1],s[a*2+3],t)]}
 [[1,GRO,0,1.25],[.6,ORO,0,1],[.33,AZU,0,.8]].forEach(function(h,j){var m=o.n[j],W=o.w*h[3];for(i=0;i<m;i++){var ii=o.inv?m-1-i:i,u=(ii+.5)/m,p=en(u),a=o.cae+(u-.5)*o.abre+sin(o.ph-u*2.2-j*.5)*o.on,l=o.la*h[0]*(o.fo?o.fo(u):1)*(.94+.12*hh(ii,j,7));pluma(L,p[0],p[1],a,l,W,(o.cu||0)+sin(o.ph-u*2-j*.4-.8)*o.on*.7,h[1],{fi:j?0:1,pt:h[2]?[h[2],.8]:null,se:ii*5+j,b:o.b||0,so:[1,2,1]})}})}
/* brazalete de oro y jade sobre un brazo: entre los puntos a y b, en la fracción u */
function brazalete(L,A1,B1,u,w,h,R){var x=mz(A1[0],B1[0],u),y=mz(A1[1],B1[1],u),a=at(B1[1]-A1[1],B1[0]-A1[0]);var g=L.poly(mv([-h,-w,h,-w*.94,h,w*.94,-h,w],x,y,a),R||ORO,3,{so:[1,2,1]});L.poly(mv([-h,w*.2,h,w*.2,h,w,-h,w],x,y,a),R||ORO,2,{en:g});L.poly(mv([-h,-w,h,-w,h,-w*.6,-h,-w*.6],x,y,a),R||ORO,4,{en:g});L.ln(mv([0,-w,0,w],x,y,a),JAD,3,{en:g});return g}
/* pectoral: collar de cuentas en dos vueltas y placa de jade con rostro inventado */
function pectoral(L,N,P,tw){var i,x=N[0],y=N[1],o=L.cur([x-12,y+1,x-9,y+9,x-2,y+14,x+5,y+14,x+11,y+8,x+13,y,x+8,y-1,x+3,y+5,x-3,y+5,x-8,y],JAD,1,{so:[1,2,1]});
 for(i=0;i<9;i++){var a=PI-.18-i*(PI-.36)/8,X=x+.6+cos(a)*10.6,Y=y+1+sin(a)*10.4;L.ell(X,Y,1.9,1.9,JAD,i<4?3:2,{li:0});L.pt(X-.7,Y-.8,JAD,i<5?4:3,{on:1})}
 var c=[x+1,y+15.4];L.cur([c[0]-5.4,c[1]-4.6,c[0]+5.4,c[1]-4.6,c[0]+5,c[1]+2.6,c[0],c[1]+6,c[0]-5,c[1]+2.6],JAD,3,{so:[1,2,1],D:4});L.pts([c[0]-3,c[1]-1.6,c[0]-2,c[1]-1.6,c[0]+1.4,c[1]-1.6,c[0]+2.4,c[1]-1.6],JAD,0,{on:1});L.ln([c[0]-2,c[1]+2.4,c[0]+2,c[1]+2.4],JAD,1,{on:1});L.ln([c[0]-4,c[1]-4,c[0]+3,c[1]-4],JAD,4,{on:1})}
/* banda de la frente con jade y tres plumas de quetzal que nacen atrás de la cabeza */
function tocadoAtras(L,X,Y,a,ph,pe){[[-2.5,46,3.4,-.2],[-2.05,40,3.2,.06],[-1.68,33,3,.24]].forEach(function(p,i){var q=mv([4-i*2,-15],X,Y,a);pluma(L,q[0],q[1],-.82+i*.4+a+(pe||0)*.03,p[1]*.52,p[2]*1.05,.35-i*.1+sin(ph-i*.5)*.12,i===1?TUR:QUE,{pt:[ORO,.8],se:i*3+2})})}
function banda(L,X,Y,a,yw){function P(p){return mv(p,X,Y,a)}var f=yw*2.2,g=L.poly(P([-12.6,-10.4,-6,-12.4,0+f,-12.8,7,-12.2,12.6,-10,12.4,-6.4,7,-8.4,0+f,-9,-6,-8.6,-12.4,-6.8]),ORO,3,{so:[0,2,1]});L.poly(P([5,-14,14,-12,14,-5,5,-6]),ORO,2,{en:g});var q=P([f,-11]);L.ell(q[0],q[1],3.4,3.2,ORO,2,{li:0});L.ell(q[0],q[1],2.3,2.1,JAD,3,{li:0});L.pt(q[0]-1,q[1]-1,JAD,4,{on:1})}
/* faja bordada con nudo y dos puntas que vuelan */
function faja(L,J,v){var P=J.P,s=[-1,1];[[-14,13,2.8],[-10,18,2.8]].forEach(function(e,i){var g=L.tubo([P[0]-9,P[1]-1,2.4,P[0]-11+e[0]*.4-v,P[1]+7,e[2],P[0]-10+e[0]-v*2.2,P[1]+e[1],e[2]*1.15],HMG,luzT(0,4,3,2),{so:[1,2,1]});var T=tubT([P[0]-9,P[1]-1,2.4,P[0]-11+e[0]*.4-v,P[1]+7,e[2],P[0]-10+e[0]-v*2.2,P[1]+e[1],e[2]*1.15]);sobre(L,T,HNA,g,function(s,w,A){var q=T.L-s;return q<2?4:q>4&&q<6?3:null})});
 var g=L.poly([P[0]-13,P[1]-5,P[0]+13,P[1]-4,P[0]+13.4,P[1]+3,P[0]-13.4,P[1]+3],HMG,3,{so:[0,3,1]});L.poly([P[0]+3,P[1]-6,P[0]+15,P[1]-6,P[0]+15,P[1]+5,P[0]+3,P[1]+5],HMG,2,{en:g});for(var i=0;i<6;i++){var x=P[0]-10+i*4;L.pts([x,P[1]-1,x+1,P[1]-2,x+2,P[1]-1,x+1,P[1]],i%2?HNA:HTU,3,{en:g})}L.ell(P[0]-9,P[1]-1,3.4,3,HMG,3,{});L.pt(P[0]-10,P[1]-2,HMG,4,{on:1})}
/* delantal tejido que cuelga al frente: orilla de oro, rombo y flecos */
function delantal(L,J,v,ph){var x=J.P[0]-1,y=J.P[1]+1,k=sin(ph-1)*.8-v*.9,h=21,q=[x-6,y,x+6,y,x+7+k*.7,y+h*.55,x+6.4+k*1.6,y+h,x-6+k*1.6,y+h+1,x-7+k*.7,y+h*.55],g=L.poly(q,HMG,2,{so:[2,2,1]});
 L.poly([x-6,y,x-1,y,x-1.4+k*1.6,y+h+2,x-9+k*1.6,y+h+2,x-9+k*.7,y+h*.5],HMG,3,{en:g});
 [[-6,-4.6],[4.6,6]].forEach(function(e){L.poly([x+e[0],y,x+e[1],y,x+e[1]+k*1.6,y+h+2,x+e[0]+k*1.6,y+h+2],ORO,e[0]<0?4:3,{en:g})});
 [.36,.7].forEach(function(u,i){var X=x+k*u*1.6,Y=y+h*u;L.poly([X-3.4,Y,X,Y-3.6,X+3.4,Y,X,Y+3.6],i?ORO:HTU,3,{en:g});L.poly([X-1.4,Y,X,Y-1.6,X+1.4,Y,X,Y+1.6],HMG,0,{en:g})});
 for(var i=0;i<5;i++){var X=x-5+i*2.6+k*1.6;L.ln([X,y+h+1,X+k*.6,y+h+4],ORO,i%2?2:3,{})}}
/* SAÚL guardián. Todo cuelga de J (articulaciones) y de c (estado): capa, esfera, brazos */
function saulG(L,J,E){var ph=E.w,c=E.capa,N=J.N,k=.76;
 /* tocado y capa de atrás */
 tocadoAtras(L,J.H[0]+(E.cz.pe[0]||0),J.H[1],E.cz.a,ph,E.cz.pe[0]);
 capaPl(L,[N[0]-12,N[1]+3,N[0]-4,N[1]+1,N[0]+6,N[1]+1,N[0]+13,N[1]+3],{n:[7,6,6],la:c.la*1.04,cae:PI/2-.05-c.v*.8,abre:-.75,ph:ph,on:.07,w:4,cu:-.05,b:-1});
 /* ala que cuelga del brazo extendido */
 var A1=J.SL,B1=J.EL,C1=J.WL;
 capaPl(L,[A1[0]-3,A1[1]-1,mz(A1[0],B1[0],.5),mz(A1[1],B1[1],.5),B1[0],B1[1],mz(B1[0],C1[0],.8),mz(B1[1],C1[1],.8)],{n:[8,8,9],la:c.la,cae:PI/2-c.v,abre:-c.ab,ph:ph+.6,on:c.on,w:4.8,cu:-.12,inv:1,fo:function(u){return 1-.36*u*u}});
 function pie(L,A2){huarache(L,A2[0],A2[1],A2===J.AL?J.fL:J.fR,A2===J.AL?1:-1,k)}
 pierna(L,J.HL,J.KL,J.AL,{k:k,dob:.62,fa:J.fL,pie:pie,b:-.12,so:[1,2,1]});pierna(L,J.HR,J.KR,J.AR,{k:k,dob:.62,pie:pie,so:[2,2,1]});
 [[J.KL,J.AL],[J.KR,J.AR]].forEach(function(q){brazalete(L,q[0],q[1],.8,4.2,1.6)});
 /* cadera del pantalón */
 L.cur([J.P[0]-11,J.P[1]-5,J.P[0]+11,J.P[1]-5,J.P[0]+13,J.P[1]+4,J.HL[0]+6,J.HL[1]+7,mz(J.HR[0],J.HL[0],.5),J.HL[1]+7,J.HR[0]-6,J.HR[1]+7,J.P[0]-13,J.P[1]+4],MAN,3,{li:-1});L.cur([J.P[0]+2,J.P[1]-6,J.P[0]+14,J.P[1]-6,J.P[0]+14,J.P[1]+8,J.P[0]+4,J.P[1]+12],MAN,2,{en:L.n-1});
 var T=tubT([N[0],N[1]+7,12.4,mz(N[0],J.P[0],.45)+(J.cx||0),mz(N[1],J.P[1],.5)+2,13.2,J.P[0],J.P[1]-7,11.2,J.P[0],J.P[1]-4,11],8),g=pinta(L,T,GUA,function(x,y,A){var v=-.55*A.nx-.7*A.ny+.1;return v>.3?4:v>-.34?3:v>-.7?2:1},{so:[1,3,1]}),tw=J.tw||0;
 sobre(L,T,GUA,g,function(s,w,A){var u=w-tw;if(ab(u)<.05||ab(ab(u)-.4)<.05||ab(ab(u)-.62)<.05)return 2;return null});var a1=enTubo(T,T.L-7,.95),a2=enTubo(T,T.L-6,.3),a3=enTubo(T,T.L-9,-.4);pliegues(L,g,GUA,[[a1[0],a1[1],a2[0],a2[1],a3[0],a3[1],1.3,2]]);
 [[17,.46,0,1],[17,-.4,1,3]].forEach(function(f){var q=enTubo(T,f[0],-f[1]+tw);flor(L,q[0],q[1],f[2],g,f[3])});
 delantal(L,J,c.fj||0,ph);faja(L,J,c.fj||0);
 /* cuello */
 L.poly([N[0]-7,N[1]-2,N[0]+7,N[1]-2,N[0]+1,N[1]+10],PI6,2,{en:g});L.tubo([N[0],N[1]+4,6.8,J.H[0]+1,J.H[1]+11,6.4],PI6,function(x,y,A){return y<N[1]-1?1:A.w>.1?1:2},{});
 pectoral(L,N,J.P);
 /* hombreras de pluma corta */
 function hombro(x,y,s){for(var i=0;i<4;i++)pluma(L,x-s*1+i*s*1.4,y-3+i*1.2,PI/2-s*(.95-i*.36),12-i*.6,2.9,s*-.1,i%2?ORO:GRO,{pt:[i%2?GRO:ORO,.72],se:i+3,so:[1,2,1]});L.ell(x-s*1.4,y-2.4,3.4,3,ORO,3,{});L.ell(x-s*1.4,y-2.6,1.8,1.6,JAD,3,{li:0})}
 function brz(S,E1,W,b,m){brazo(L,S,E1,W,{k:k*1.02,b:b,so:[1,2,1]});brazalete(L,E1,W,.74,4.2,2.6);brazalete(L,S,E1,.62,4.8,1.4)}
 function izq(){brz(J.SL,J.EL,J.WL,-.05);if(E.trasMano)E.trasMano(L,J);mano(L,J.WL[0],J.WL[1],J.aL,J.mL||"abierta",J.eL||-1,PI6,.92);hombro(J.SL[0],J.SL[1],1)}
 if(!E.bzF)izq();
 E.cabeza();if(E.bzF)izq();
 if(!E.sinEsf)esfera(L,E.esf[0],E.esf[1],E.esf[2],ph,1);
 brz(J.SR,J.ER,J.WR,.05);mano(L,J.WR[0],J.WR[1],J.aR,J.mR||"abierta",J.eR||1,PI6,.92);hombro(J.SR[0],J.SR[1],-1)}
/* reposo: la serpiente se mece en ocho, respira y repta en su lugar; Saúl hace contrapeso */
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w*2);
 return{w:w,fx:{},
  s:{x:141+c*1.2,y:147+b*1.6,k:1.05+b*.012,yaw:-.35+c*.05,pit:.2+b*.03,rol:.05+c*.02,D:165,ab:.6+b*.05,le:[1,c,b*.1],oj:1,mi:c*.4,br:0},
  ml:{x:0,y:b*.6,l:1+b*.025,c:c*.03},
  cR:[[194,214,18],[218+c*.6,194,19.5],[228+c*1.4,156-b,20],[216+c*1.2,114-b*1.6,20]],
  cL:[[80,213,13],[76-c,178+b*.6,13.5],[55-c*1.4,157+c*1.4,13.5],[34-c,174+b,13],[27,213,12.4]],
  cola:[[54,212,8.6],[42+b,160,7.6],[25+c*2,120+b,6.6],[29+sin(w-1.6)*4,84+c,5.2],[43+sin(w-2.4)*6,62+c*2,3.6]],
  fa:[b*2.4,c*1.8,c*1.2],agua:1,
  J:{H:[3+c*.8,-77+b*.7],N:[3+c*.5,-56+b*.7],P:[c*.4,-34+b*.3],SR:[-10+c*.5,-49+b*.9],ER:[-30,-46+c*1],WR:[-42+c*.6,-63+c*1.4],SL:[16+c*.5,-49+b*.9],EL:[35,-47+c*1],WL:[51+c,-57+c*1.6],HR:[-6+c*.3,-32],KR:[-18,-18],AR:[-15,-3],HL:[6+c*.3,-32],KL:[17,-19],AL:[14,-1],fR:.1,fL:.05,aR:-1.9,aL:-.5+c*.08,tw:-.12,cx:2,mR:"abierta",mL:"abierta"},
  esf:[-50+c*.6,-85+sin(w-.5)*1.6,11],cz:{a:-.08+c*.02,yw:-.3,par:.2,mx:-1,cj:[-.4,.6,.5,.5],bo:"plana",pe:[2+c,0]},capa:{la:48,v:.1+c*.04,ab:.7,fj:1+c*.6,on:.09,ph:0}}}
/* diferencias clave por estado; f0 es el cuadro -1 (reposo) */
var D3={};
D3.ata=[[-1,{}],
 [2,{s:{x:17,y:-12,k:-.13,yaw:-.16,pit:.1,rol:.12,ab:-.5,oj:-.4,le:[-1,0,0],en:1},ml:{l:-.1,c:.1},cR:[[0,0],[4,2],[4,6],[2,-4]],cola:[[0,0],[2,0],[4,4],[8,4],[12,8]],J:{H:[8,7],N:[7,7],P:[4,8],KR:[-2,4],KL:[2,4],WR:[8,-9],ER:[2,-6],WL:[-6,14],EL:[-2,8],SR:[4,5],SL:[4,8]},esf:[22,-4,2],cz:{a:.1,cj:[-.6,-.8,.5,.5],bo:"plana",mx:0,yw:.1},capa:{v:-.35,fj:-1}},"io"],
 [3,{s:{x:8,y:-14,k:.1,yaw:.1,pit:-.18,rol:.04,ab:-.04,le:[-1,0,0],en:.8},ml:{l:-.05,c:.1},J:{H:[2,14],N:[4,12],P:[4,10],KR:[-3,6],KL:[3,6],WR:[2,14],ER:[0,2],WL:[2,-6],EL:[0,-2],SR:[2,10],SL:[4,10]},esf:[6,18,1],cz:{a:-.05,cj:[-.6,-.8,1,1],bo:"grito",mx:-1},capa:{v:.9,fj:-2}},"i"],
 [5,{s:{x:-12,y:-27,k:.34,yaw:.09,pit:-.17,rol:-.14,D:-24,ab:-.05,le:[-.42,0,.25],br:.9,en:1},ml:{l:.02,c:-.05},cR:[[4,0],[4,0],[2,8],[-2,4]],cL:[[-4,0],[-4,4],[-4,4],[-4,2],[-2,0]],cola:[[0,0],[-2,2],[-2,0],[-4,-6],[-8,-10]],J:{H:[-9,39],N:[-2,33],P:[5,21],SR:[-2,31],SL:[2,32],ER:[-6,25],WR:[-13,37],EL:[4,18],WL:[4,6],HR:[4,19],HL:[4,19],KR:[-10,11],KL:[10,12],AR:[-5,1],AL:[6,0],aR:-.9,aL:-.5},esf:[-20,50,1],cz:{a:-.14,cj:[-.8,-.8,1,1],bo:"grito",mx:-1,yw:-.3},capa:{v:1.7,ab:.3,fj:-5,on:.05}},"o"],
 [6,{s:{x:-12,y:-26,k:.36,yaw:.09,pit:-.16,rol:-.14,D:-24,ab:-.09,le:[-.38,0,.35],br:.75,en:1},ml:{l:.06,c:-.12},cR:[[4,0],[4,0],[2,8],[-2,4]],cL:[[-4,0],[-4,4],[-4,4],[-4,2],[-2,0]],cola:[[0,0],[-2,2],[-2,0],[-6,-6],[-12,-6]],J:{H:[-9,40],N:[-2,34],P:[5,21],SR:[-2,32],SL:[2,33],ER:[-6,26],WR:[-13,39],EL:[4,20],WL:[4,8],HR:[4,20],HL:[4,20],KR:[-10,11],KL:[10,12],AR:[-5,1],AL:[6,0],aR:-.9,aL:-.5},esf:[-20,52,1],cz:{a:-.14,cj:[-.8,-.8,1,1],bo:"grito",mx:-1,yw:-.3},capa:{v:1.5,ab:.3,fj:-5,on:.05}}],
 [8,{s:{x:6,y:2,k:.12,yaw:.05,pit:-.02,rol:.02,ab:-.3,le:[-.4,0,0]},ml:{l:0,c:.06},J:{H:[2,10],N:[2,10],P:[2,8],SR:[0,9],SL:[2,10],KR:[-2,4],KL:[2,4],WR:[-2,12],ER:[-1,8],WL:[2,8],EL:[0,8]},esf:[0,14],cz:{a:.04,bo:"plana"},capa:{v:-.3,fj:2}},"io"],
 [11.5,{},"io"]];
/* estados que dan vuelta a mano */
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(typeof K==="function")return K(f,n,E,w);
 if(st==="idle"){if(f===8)E.s.oj=.1;if(f===7||f===9)E.s.oj=.6;if(f===3)E.cz.par=1;if(f===2||f===4)E.cz.par=.6}
 if(K){var d=claves(f,K),l=claves(f-1.2,K);E=suma(E,d);/* lo blando llega tarde */E.capa=suma(base3(w).capa,l.capa);E.ml=suma(base3(w).ml,l.ml);E.cola=suma(base3(w).cola,l.cola)}
 return E}
/* cuánto cede una pluma al peso: gira hacia abajo por el lado que le queda más cerca */
function caida(a,k){if(!k)return 0;var c=cos(a),d=c>=0?PI/2-at(sin(a),c):-(PI/2-at(sin(a),-c));return d*k*.8}
/* viento de frente: las plumas del lado izquierdo se cierran y todas se peinan hacia la derecha */
function viento(a,k){if(!k)return 0;var c=cos(a),s=sin(a);return at(s*(1-k*.45),c+k*1.5)-at(s,c)+(at(s,c)<-PI*.999?0:0)}
function lam(p){var r=[];p.forEach(function(q){r.push(q[0],q[1],q[2])});return r}
var AGUA=212;
/* cola con abanico de plumas en la punta. g agranda (viene hacia la cámara) */
function cola3(L,E,w,g){if(!E.cola)return;var ct=E.cola,u=ct[ct.length-1],u0=ct[ct.length-2],ac=at(u[1]-u0[1],u[0]-u0[0]),i,ap=E.cAp||1;
 for(i=0;i<5;i++){var j=[0,4,1,3,2][i];pluma(L,u[0],u[1],ac+(j-2)*.46*ap+sin(w-1)*.08,(j===2?42:36-ab(j-2)*3)*g,5*g,(j-2)*.12+(E.cCu||0),j%2?QUE:TUR,{pt:[ORO,.74],oj:[AZU],se:j*4+1,cl:function(x,y){return g>1||y<AGUA+4}})}
 cuerpo(L,lam(ct),{pa:E.pc||1,esc:5*g,fa:E.fa[2],ph:w,cresta:[7.5*g,10*g,8,4],cl:function(x,y){return y<(g>1?231:AGUA+3)}});if(g===1&&E.agua)espuma(L,ct[0][0],AGUA,9,w,1)}
function fase3(st,f,n){var L=new Lz(264,232),LL=L,M=new Lz(264,232),E=pose3(st,f,n),J=E.J,w=E.w,s=E.s,ce=s.yaw<0?1:-1,i;
 /* el cuerpo avanza por pixeles enteros: las escamas viajan pegadas y no hierven */
 ["cR","cL","cola"].forEach(function(q){if(E[q])E[q]=E[q].map(function(p){return[rd(p[0]),rd(p[1]),p[2]]})});E.fa=E.fa.map(rd);s.x=rd(s.x);s.y=rd(s.y);
 
 if(E.antes)E.antes(L,E);var pz=E.pozo||1;cenote(L,132,212,126*pz,17*pz,w);if(E.fondo)E.fondo(L,E);
 function bajo(x,y){return y<AGUA+3}
 function tuboS(p,o){o.cl=bajo;return cuerpo(L,lam(p),o)}
 var S=testa(M,s),mc=S.V(0,6,-24);if(E.cR.length===4)E.cR.push([mz(E.cR[3][0],mc[0]+14,.62),mz(E.cR[3][1],mc[1]-24,.7),20.4],[mc[0]+8,mc[1]-8,21]);
 var nada_=E.oculta&&!E.agua;if(!E.colaFrente&&!nada_)cola3(L,E,w,1);
 if(!nada_)tuboS(E.cL,{pa:-1,esc:6,fa:E.fa[1],ph:w+1,cresta:[9,13,16,16,-.8]});
 if(!nada_)tuboS(E.cR,{pa:-1,esc:8,fa:E.fa[0],ph:w,cresta:[8,17,26,30,-.8]});
 if(E.agua){espuma(L,E.cR[0][0]+4,AGUA+1,21,w,3,12);espuma(L,E.cL[0][0],AGUA+1,14,w+2,5);espuma(L,E.cL[4][0]+1,AGUA+1,14,w+4,7)}
 var kk=mz(1.05,s.k,.4),ml=E.ml,vz=function(a){return sin(w-1+a*1.4)*.05};
 function alt(i,n){return i%2?n-1-(i-1)/2:i/2}
 var bajoCola=function(){};
 L=M;/* cabeza, melena y Saúl van en su capa: así se pueden hundir y cortar en el agua */
 /* melena: quetzal larga con ojo de luz, turquesa a media, cuello corto de guacamaya. Grande / mediana / chica */
 var cd=ml.ca||0;
 function lar(a){return .8+.2*ab(cos(a))-(sin(a)>.2?.22*sin(a):0)}
 abanico(L,mc[0]+ml.x,mc[1]+ml.y,14,-PI-.6,.6,[24*kk,20*kk],function(u,j,a){return{l:58*ml.l*kk*lar(a),w:4.6,c:(cos(a)>0?.2:-.2)+vz(a)+ml.c,da:vz(a)+ml.c*.4+caida(a,cd)+viento(a,ml.vi),R:TUR,fi:1,b:-1}},{se:30});
 abanico(L,mc[0]+ml.x,mc[1]+ml.y,15,-PI-.75,.75,[24*kk,20*kk],function(u,j,a){return{l:(j%2?54:62)*ml.l*kk*lar(a),w:7.6,c:(cos(a)>0?.2:-.2)+vz(a)+ml.c,da:vz(a)+ml.c*.4+caida(a,cd)+viento(a,ml.vi),R:QUE,pt:[ORO,.86],oj:[AZU]}},{se:1,or:alt});
 abanico(L,mc[0]+ml.x*.6,mc[1]+ml.y*.6+1,15,-PI-.85,.85,[24*kk,20*kk],function(u,j,a){return{l:(j%2?31:35)*ml.l*kk,w:6.4,c:(cos(a)>0?.2:-.2)+vz(a)+ml.c,da:vz(a)+ml.c*.4+caida(a,cd)+viento(a,ml.vi),R:TUR}},{se:60,so:[1,3,1],or:alt});
 abanico(L,mc[0]+ml.x*.3,mc[1]+ml.y*.3+2,17,-PI-.9,.9,[25*kk,21*kk],function(u,j,a){return{l:(j%2?13:16)*kk,w:5,c:(cos(a)>0?.2:-.2),da:vz(a),R:GRO}},{se:90,so:[1,3,1],or:alt});
 S.ceja(-ce);
 S.hueco();S.dientesAr(false);S.lengua();S.dientesAb();S.quijada();S.dientesAr(true);
 S.craneo();S.ojo(-ce);if(E.guino){var oj0=s.oj;s.oj=.05;S.ojo(ce);s.oj=oj0}else S.ojo(ce);S.ceja(-ce);S.ceja(ce);
 var an=S.top(.04,2),k;for(k in J)if(Array.isArray(J[k]))J[k]=[J[k][0]+an[0],J[k][1]+an[1]];E.esf=[E.esf[0]+an[0],E.esf[1]+an[1]+sin(w-.5)*1.4,E.esf[2]];
 /* agua del ataque: atrás de la cabeza */
 if(E.atras)E.atras(M,E,S);
 if(st==="ata"&&f>=3&&f<=10){var t=(f-3+.6)/7;salpica(L,198,206,30,64,t,3,7);salpica(L,62,208,26,44,mx(.04,t-.05),9,6)}
 E.cabeza=function(){cabeza(L,J.H[0],J.H[1],E.cz);banda(L,J.H[0],J.H[1],E.cz.a,E.cz.yw)};
 saulG(L,J,E);
 if(E.frente)E.frente(M,E,S,an);
 if(E.oculta){L=LL}else if(E.corte){var c0=264,c1=0,yc=fl(E.corte),q;for(q=0;q<264;q++){if(M.r[(yc-1)*264+q]){c0=mn(c0,q);c1=mx(c1,q)}}for(q=yc*264;q<264*232;q++)M.r[q]=undefined;LL.pega(M,0,0);L=LL;if(c1>c0+6)espuma(L,(c0+c1)/2,yc,(c1-c0)/2+2,w,21,E.brinca||8,.085)}else{LL.pega(M,0,0);L=LL}
 if(E.colaFrente){cola3(L,E,w,E.colaFrente);if(E.colaFx)E.colaFx(L)}
 if(E.final)E.final(L,E,S);
 if(st==="ata"){var bx=s.x-20,by=s.y+30;if(f===4)rafaga(L,bx,by,13,58,150,5,CEN,3);if(f===5){rafaga(L,bx,by,15,74,190,8,CEN,3);[[40,150,5,2.4],[214,168,6.4,.7],[232,60,4,-.6],[22,72,4.4,-2.6]].forEach(function(g){goton(L,g[0],g[1],g[2],g[3])})}
  if(f===6){[[26,166,6,2.4],[232,184,7,.7],[250,44,4,-.6],[12,58,4.6,-2.6],[70,206,4,1.9]].forEach(function(g){goton(L,g[0],g[1],g[2],g[3])})}if(f===7)[[14,186,4.4,2],[248,204,5,1]].forEach(function(g){goton(L,g[0],g[1],g[2],g[3])})}
 /* contraluz por tramos: cenote en lo verde, oro en lo alto */
 L.contra(function(X,Y,l,a){if(!a||Y>206)return null;var v=vn(X/42,Y/12,53);return v>.5?[CEN,v>.64?2:1]:null});
 return L}
/*</F3B>*/
/*<F0>*/
/* ═════════ 04b · POSES ═════════ una pose es la de reposo más una diferencia. Las diferencias se ponen en cuadros clave y se mezclan; lo blando lee la misma curva con retraso. */
function mezcla(a,b,t){if(a==null&&b==null)return null;if(typeof a==="string"||typeof b==="string"||typeof a==="boolean"||typeof b==="boolean")return t<.5?a:b;if(typeof a==="number"||typeof b==="number")return(a||0)+((b||0)-(a||0))*t;
 if(Array.isArray(a)||Array.isArray(b)){a=a||[];b=b||[];var o=[];for(var i=0;i<mx(a.length,b.length);i++)o.push(mezcla(a[i],b[i],t));return o}
 var r={},k;for(k in a||{})r[k]=mezcla(a[k],b&&b[k],t);for(k in b||{})if(!(k in r))r[k]=mezcla(a&&a[k],b[k],t);return r}
function suma(a,b){if(b==null)return a;if(a==null)return b;if(typeof b==="string"||typeof b==="boolean"||typeof a==="string")return b;if(typeof a==="number")return a+(b||0);if(Array.isArray(a)){return a.map(function(v,i){return suma(v,b[i])})}var r={},k;for(k in a)r[k]=k in b?suma(a[k],b[k]):a[k];for(k in b)if(!(k in r))r[k]=b[k];return r}
/* curvas: i arranca lento · o frena · io ambas · x se pasa y regresa · l pareja · c corta */
var CUR={i:function(t){return t*t*t},o:function(t){return 1-Math.pow(1-t,3)},io:function(t){return t*t*(3-2*t)},x:function(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},l:function(t){return t},c:function(){return 1}};
/* K=[[cuadro,diferencia,curva con la que se llega],…] */
function claves(f,K){if(f<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(f<=K[i][0]){var t=(f-K[i-1][0])/(K[i][0]-K[i-1][0]);return mezcla(K[i-1][1],K[i][1],(CUR[K[i][2]||"io"])(t))}return K[K.length-1][1]}
/* temblor en pixeles enteros, sin azar entre corridas */
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
/*</F0>*/
/*<F2B>*/
/* ═════════ 08b · FASE 2 EN MOVIMIENTO ═════════ Saúl dirige: lo que hace con su mano lo hacen las manos de piedra */
function base2(w){var b=sin(w),c=sin(w-.8),t=sin(w*2),g=mx(0,t);/* cabecea con el ritmo: dos tiempos por vuelta */
 return{w:w,b:b,v:5+sin(w-.6)*2,co:[0,0],eq:null,late:ab(t),
  J:{H:[117-g*1.2,66+g*1.6+b*.4],N:[122,91+b*.5],P:[134-t*.7,121],SR:[106,96+b*.5],ER:[88,107+b],WR:[93,84+b],SL:[139,98+b*.5],EL:[160,108],WL:[157,130-b*.6],HR:[127-t*.5,125],KR:[112-t*.6,137],AR:[99,151],HL:[142-t*.5,125],KL:[157-t*.5,137],AL:[151,152],fR:.05,fL:0,tw:-.14,cx:-3,aR:-1.6,aL:1.75,mR:"abierta",mL:"puno"},
  cz:{a:-.14+g*.05,yw:.1,par:.35,mx:0,cj:[-.5,1.4,.7,.2],bo:"sonrisa",vis:1,aud:"puestos",pe:[2+c,-g*.6]},
  mi:{x:50,y:98+b*2.4,k:1.02,a:-.16+c*.03,cur:.55+b*.3,t:"abierta",fx:-18,fy:-44,lz:2},
  md:{x:213,y:150-c*2.6,k:.86,a:.12-b*.03,fx:16,fy:-36,t:"puno",lz:2,cur:.4},ar:1}}
var D2={};
D2.ata=[[-1,{}],
 [2,{v:-4,co:[0,2],J:{H:[10,7],N:[9,5],P:[4,5],SR:[8,3],ER:[-2,-24],WR:[-2,-32],SL:[8,6],EL:[4,2],WL:[8,2],KR:[2,4],KL:[4,4],HR:[4,4],HL:[4,4],aR:.2,mR:"puno"},cz:{a:.16,yw:-.3,cj:[-.2,-1.6,.6,.8],bo:"plana",mx:-1,par:-.2,pe:[-2,2]},mi:{x:4,y:-22,k:-.1,a:-.26,cur:1.1},md:{x:6,y:6,k:-.06}},"io"],
 [3,{v:3,co:[0,1],J:{H:[2,6],N:[3,5],P:[2,4],SR:[0,3],ER:[-6,-16],WR:[-14,-14],SL:[5,2],EL:[8,-6],WL:[14,-14],KR:[0,3],KL:[3,3],HR:[2,3],HL:[2,3],aR:-1.2,mR:"puno"},cz:{a:-.05,yw:-.4,cj:[-.6,-1.6,1,1],bo:"grito",mx:-1,par:-.5,pe:[3,-2]},mi:{x:27,y:14,k:.08,a:-.2,t:"puno",fx:-10,fy:6},md:{x:8,y:2,k:-.06}},"i"],
 [5,{v:9,co:[0,5],J:{H:[-14,13],N:[-9,9],P:[-1,8],SR:[-9,10],ER:[-20,14],WR:[-32,33],SL:[-3,5],EL:[6,-10],WL:[22,-26],KR:[-3,5],KL:[4,5],HR:[-1,8],HL:[1,8],aR:1.9,aL:-1.6,mR:"puno",mL:"abierta"},cz:{a:-.12,yw:-.4,cj:[-.8,-1.8,1,1],bo:"grito",mx:-1,par:-.6,pe:[5,-3]},mi:{x:50,y:70,k:.62,a:.04,t:"puno",fx:4,fy:23,lz:1},md:{x:10,y:-10,k:-.08,a:.1}},"o"],
 [6,{v:7,co:[0,3],J:{H:[-14,14],N:[-9,10],P:[-1,9],SR:[-9,11],ER:[-20,15],WR:[-32,35],SL:[-3,6],EL:[6,-9],WL:[21,-24],KR:[-3,5],KL:[4,5],HR:[-1,8],HL:[1,8],aR:1.9,aL:-1.6,mR:"puno",mL:"abierta"},cz:{a:-.12,yw:-.4,cj:[-.8,-1.8,1,1],bo:"grito",mx:-1,par:-.6,pe:[2,3]},mi:{x:50,y:72,k:.6,a:.05,t:"puno",fx:4,fy:22,lz:1},md:{x:10,y:-8,k:-.08,a:.1}}],
 [8,{v:2,co:[0,-2],J:{H:[-8,3],N:[-5,2],P:[0,1],SR:[-5,3],ER:[-10,6],WR:[-18,14],SL:[-1,2],EL:[3,-4],WL:[10,-10],aR:.7,aL:-.8,mR:"puno",mL:"puno"},cz:{a:-.04,yw:-.2,cj:[-.2,-.4,.4,.6],bo:"diente",mx:-1,pe:[-2,1]},mi:{x:30,y:38,k:.24,a:-.06,t:"puno",fx:-2,fy:2},md:{x:4,y:-4}},"io"],
 [11.5,{},"io"]];
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(typeof K==="function")return K(f,n,E,w);
 if(st==="idle"){if(f===7)E.cz.par=1;if(f===6||f===8)E.cz.par=.75;E.cz.mx=f>8||f<2?-1:0}
 if(K){var d=claves(f,K),l=claves(f-1,K);E=suma(E,d);E.v=base2(w).v+(l.v||0);if(l.cz&&l.cz.pe)E.cz.pe=suma(base2(w).cz.pe,l.cz.pe)}
 return E}
/* ladea lo ya pintado: cada columna sube o baja pixeles enteros según su distancia al centro (sin girar imágenes) */
function ladea(L,x,y0,k){var w=L.w,h=L.h,a=["r","t","l","k"],c,d,y,i;for(c=0;c<w;c++){d=rd((c-x)*k);if(!d)continue;a.forEach(function(q){var A=L[q],v=[];for(y=0;y<h;y++)v.push(A[y*w+c]);for(y=0;y<h;y++){i=y-d;A[y*w+c]=i>=0&&i<h?v[i]:q==="r"?undefined:0}})}}
function manoP(L,m,RL){if(m.t==="puno")return punoP(L,m.x,m.y,m.k,m.a,1,{RL:RL,fx:m.fx,fy:m.fy,lz:m.lz==null?2:rd(m.lz)});return manoAbierta(L,m.x,m.y,m.k,m.a,m.es||1,{cur:m.cur,RL:RL,lz:m.lz==null?2:rd(m.lz)})}
/* rastro de velocidad: cuñas largas de piedra y luz que se afilan hacia donde venía */
function estelas(L,a){a.forEach(function(q,i){var dx=q[2]-q[0],dy=q[3]-q[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,g=q[4];L.poly([q[0],q[1],q[2]+nx*g,q[3]+ny*g,q[2]-nx*g,q[3]-ny*g],i%3===2?CEN:PIE,i%3===2?2:i%2?3:4,{fx:1,sb:1});L.poly([q[0]+dx*.3,q[1]+dy*.3,q[2]+nx*g*.3,q[3]+ny*g*.3,q[2]-nx*g*.3,q[3]-ny*g*.3],i%3===2?CEN:PIE,i%3===2?3:5,{fx:1,li:-1,en:L.n-1})})}
/* pedazos de piedra que saltan hacia la cámara */
function cascote(L,a){a.forEach(function(q){lasca(L,q[0],q[1],q[2],q[3])})}
function fase2(st,f,n){var L=new Lz(264,232),E=pose2(st,f,n),J=E.J,w=E.w,cx=rd(E.co[0]),cy=rd(E.co[1]);
 if(E.antes)E.antes(L,E);
 if(E.lev!==0)levita(L,130+cx,224,52,6,w,1);
 if(st==="ata"&&f>=5&&f<=9){/* piso tronado bajo el puño */
  [[176,222,.1,62],[170,214,-.2,50],[166,228,.35,40],[30,226,2.9,30],[34,218,3.4,30],[182,218,-.05,44]].forEach(function(g,i){grieta(L,g[0],g[1],g[2],g[3],i+2)})}
 L.ox=cx;L.oy=cy;
 if(E.verC!==false)consola(L,130,0,w,{late:E.late,eq:[4,7,9,6,8,5,3,6,9,7,4].map(function(v,i){return E.eq0?(i%3?1:2):mx(1,mn(11,v+rd(sin(w*2+i*1.9)*2+(E.eqx||0))))})});
 if(st==="entra"&&f>=4&&f<8){L.oy=0;var su=[92,58,30,12][f-4],q0,y0;for(y0=231;y0>=0;y0--)for(q0=0;q0<264;q0++){var i0=y0*264+q0,i1=(y0-su)*264+q0,ok=y0-su>=0&&y0<229;["r","t","l","k"].forEach(function(z){L[z][i0]=ok?L[z][i1]:z==="r"?undefined:0})}}
 L.ox=0;L.oy=0;if(E.lad)ladea(L,130+cx,205,E.lad);for(var k in J)if(Array.isArray(J[k]))J[k]=[J[k][0]+cx,J[k][1]+cy+(E.lad?rd((J[k==="AR"||k==="KR"?"AR":k==="AL"||k==="KL"?"AL":"P"][0]-130)*E.lad*.9):0)];
 if(E.verS!==false){
 saulPie(L,J,{v:E.v,atras:function(){chamarraAtras(L,J,E.v)}});
 chamarraFrente(L,J,E.v);
 var tr=J.mR==="puno";if(!E.bzF)cabeza(L,J.H[0],J.H[1],E.cz);
 manga(L,J.SR,J.ER,J.WR,{do:-1});mano(L,J.WR[0],J.WR[1]-(tr?0:2),J.aR,J.mR,1,PI6,1.12);
 var izq2=function(q){if(q)cabeza(L,J.H[0],J.H[1],E.cz);manga(L,J.SL,J.EL,J.WL,{do:-1,b:-.1,rw:.1});if(E.trasMano)E.trasMano(L,J);mano(L,J.WL[0],J.WL[1]+(J.mL==="puno"?2:0),J.aL,J.mL,J.mL==="puno"?1:-1,PI6,1.12)};
 if(!E.bzF)izq2();else izq2(1);
 }
 if(E.ar){aroNeon(L,J.WR[0]+.5,J.WR[1]-1,9,3.4,.1,w,CEN);aroNeon(L,J.WL[0],J.WL[1]+1,9,3.4,-.1,-w,NEO)}
 if(E.medio)E.medio(L,E);
 if(E.md.k>.05&&!E.mdF)manoP(L,E.md,NEO);
 if(st==="ata"){
  if(f===3)estelas(L,[[40,40,58,96,5],[58,44,82,92,4],[26,52,34,106,3.4],[74,56,100,100,3]]);
  if(f===4)estelas(L,[[30,34,66,120,7],[52,30,96,112,6],[14,46,36,130,5],[78,36,126,116,4],[98,50,146,122,3]]);
  if(f>=5&&f<=9){var t=f-5;polvo(L,[[6,224,3,14,214,7,24,204,6],[4,218,3,12,204,8,24,192,6],[5,210,2,12,196,7,24,184,5],[5,204,1.6,12,190,5,24,180,3],[6,196,1,12,186,3,20,180,2]][t],1);polvo(L,[[176,206,6,188,214,8,206,223,3],[178,196,6,194,206,9.4,214,220,3],[182,188,5,198,199,8,218,214,2],[186,184,3,202,192,6,220,206,1.6],[190,182,1.6,204,188,4,218,198,1]][t],2)}}
 if(E.mi.k>.05)manoP(L,E.mi,CEN);if(E.mdF)manoP(L,E.md,NEO);
 if(st==="ata"){
  if(f>=5&&f<=8){var u=f-5+.6;cascote(L,[[26-u*5,150-u*26+u*u*8,6.4,1],[14-u*2,120-u*18+u*u*8,3.6,2],[186+u*9,168-u*26+u*u*8,8,3],[204+u*11,186-u*20+u*u*7,5.4,4],[52-u*4,102-u*16+u*u*8,3,5],[182+u*4,128-u*18+u*u*8,3.6,6]].filter(function(q){return q[1]<226}))}
  if(f===5||f===6)[[-2.8,40],[-2.35,34],[-.75,36],[-.3,42],[2.9,30],[.25,30]].forEach(function(q){chispa(L,100+cos(q[0])*88,176+sin(q[0])*56,q[0],q[1]*(f===5?1:.6),f===5?2.4:1.5,CEN)});
  if(f>=5&&f<=7)polvo(L,[[24,229,2.6,46,226,7,70,228,5,96,229,6.4,122,226,7,146,229,2.4],[18,229,2,42,225,6,72,229,4,100,229,5,128,225,6,152,229,2],[12,229,1.6,34,226,4.4,70,230,3,104,230,3.4,136,226,4.4,158,229,1.6]][f-5],3)}
 if(E.pd!==0)[[30,156,3,1],[48,163,4.4,2],[64,154,2.4,3],[38,172,2,4],[212,88,3,5],[232,80,4,6],[222,68,2.2,7]].forEach(function(q,i){if(st==="ata"&&f>2&&f<10&&i<4)return;lasca(L,q[0],q[1]+sin(w+i)*1.5,q[2],q[3])});
 if(E.despues)E.despues(L,E);
 neon2(L,0,90,10,150,NEO,31);neon2(L,96,176,40,160,CEN,37);neon2(L,200,264,100,200,CEN,41);
 return L}
/* ── fase 2: carga y avance ── */
var CARGA2={v:5,co:[0,-3],J:{H:[2,2],N:[1,-1],P:[0,0],SR:[2,-3],ER:[-8,-22],WR:[4,-30],SL:[-2,-3],EL:[8,-22],WL:[6,-62],aR:.1,aL:-3.2,mL:"abierta"},cz:{a:.14,yw:-.1,par:-.4,cj:[-.6,-2,.8,1],bo:"diente",mx:0,pe:[1,3]},mi:{x:0,y:-10,k:.05,a:.22,cur:-.5,lz:2},md:{x:0,y:-46,k:.18,a:-.26,t:"abierta",cur:-.2,lz:2}};
/* energía que salta entre las dos palmas: rayo quebrado que cambia cada cuadro */
function rayo(L,x0,y0,x1,y1,se,am,R){var p=[x0,y0],n=6,i;for(i=1;i<n;i++){var u=i/n;p.push(mz(x0,x1,u)+(hh(i,se,1)-.5)*am*.5,mz(y0,y1,u)+(hh(i,se,2)-.5)*am*2+sin(u*PI)*-10)}p.push(x1,y1);L.ln(p,R,2,{fx:1,g:3});L.ln(p.map(function(v,i){return i%2?v+1:v}),R,4,{fx:1})}
D2.tele=function(f,n,E,w){var u=f<4?CUR.o((f+1)/4):1,m=f-4,tr=f>=4?tiembla(f,1.6):[0,0],k=f>=4?sin(m/4*TAU):0,e=mezcla({},CARGA2,u),q;E=suma(base2(0),e);E.w=w;E.mi.x+=tr[0];E.mi.y+=tr[1];E.md.x-=tr[1];E.md.y+=tr[0];E.co[1]-=k;E.mi.cur+=k*.12;E.md.cur=(E.md.cur||0)+k*.12;E.md.es=-1;E.late=f>=4?ab(k):u;
 E.medio=function(L){if(f>=3){q=f>=4?m:0;rayo(L,E.mi.x+6,E.mi.y-10,130,18+k*2,q+3,9,CEN);rayo(L,E.md.x-6,E.md.y-10,130,18+k*2,q+9,9,NEO)}};
 E.despues=function(L){if(f>=2){junta_(L,E.mi.x+1,E.mi.y-9,8,46,f>=4?m:f,4,3);junta_(L,E.md.x-1,E.md.y-9,8,46,f>=4?m:f,4,8);if(f>=3){var r=7+k*1.4;L.ell(130,18+k*2,r+2,r+1,CEN,1,{fx:1});L.ell(130,18+k*2,r,r-1,CEN,3,{fx:1});L.ell(129,17+k*2,r*.55,r*.5,CEN,4,{fx:1})}}};return E};
/* avanza inclinado: la consola se ladea, las manos jalan el aire como remos y los cables se arrastran */
function vuela(f,n,o){var w=f/n*TAU,E=base2(w),a=sin(w),b=cos(w),c=sin(w-.9);E.v=11+c*2.4;E.co=[-5+a*1.2,-7-ab(b)*2.4];E.late=ab(sin(w*2));E.lad=-.13-a*.012+(o.lad||0);
 E.J=suma(E.J,{H:[-11,3-ab(b)],N:[-7,3],P:[1,3],SR:[-7,4],SL:[-5,3],ER:[-16,-10+a*3],WR:[-32,-16+b*4],EL:[2,-4+a*3],WL:[14,-12-b*3],KR:[-4,3],KL:[4,2],aR:-.9,aL:-.4,mL:"abierta"});
 E.cz=suma(E.cz,{a:-.1,yw:-.35,par:-.3,mx:-1,cj:[-.4,-1,.5,.4],bo:"diente",pe:[4+c*1.4,-1]});
 var h=o.g||1;E.mi=suma(E.mi,{x:9+b*7*h,y:14+a*12*h,a:-.3+b*.12,cur:.3-a*.5,k:.02+b*.07});E.md=suma(E.md,{x:1-b*6*h,y:-8-a*12*h,a:-.12-b*.1,k:-.02-b*.06});E.pd=0;
 E.antes=function(L){for(var i=0;i<(o.ray||6);i++){var t=md(f/n*(o.vel||2)+hh(i,3,1),1),y=[40,74,108,150,186,206,60,128,168][i%9]+hh(i,5,1)*8,l=(o.la||30)*(.6+hh(i,9,1)*.6),x=-20+t*320;L.poly([x,y-.9,x+l,y,x,y+.9],i%2?CEN:NEO,2,{fx:1})}
  polvo(L,[[190,226,3,206,222,5.4,222,225,3],[198,226,3,216,220,6.4,234,224,4],[208,225,2.4,226,217,5.4,244,222,3]][f%3].map(function(v,i){return v}),4)};return E}
D2.run=function(f,n){return vuela(f,n,{})};
/*</F2B>*/
/*<F3C>*/
/* ═════════ 11 · FASE 3 · LO DEMÁS ═════════ */
/* motas de agua que se juntan en un punto; u avanza con el cuadro y cierra en m cuadros */
function junta_(L,x,y,n,R0,f,m,se){for(var i=0;i<n;i++){var a=i/n*TAU+hh(i,se,1),u=md(f/m+hh(i,se,2),1),r=R0*(1-u)*(.7+.3*hh(i,se,3))+5,c=cos(a+u*.9),s=sin(a+u*.9),X=x+c*r,Y=y+s*r*.8,l=3+9*u*(1-u)*2,g=.8+u*1.1;L.poly([X-s*g,Y+c*g,X+c*l,Y+s*l*.8,X+s*g,Y-c*g,X-c*g,Y-s*g],CEN,u>.6?4:u>.25?3:2,{fx:1,li:-1})}}
var CARGA3={s:{x:18,y:-10,k:-.1,yaw:-.12,pit:-.06,rol:.13,ab:-.2,oj:-.15,le:[-1,0,0],br:1,en:1},ml:{l:.08,c:.08},cR:[[0,0],[4,2],[4,5],[2,-4]],cola:[[0,0],[2,0],[4,2],[6,2],[10,4]],J:{H:[7,7],N:[6,7],P:[3,7],KR:[-2,3],KL:[2,3],WR:[8,-4],ER:[2,-4],WL:[-2,-12],EL:[-1,-4],SR:[3,5],SL:[4,7]},esf:[12,-1,3],cz:{a:.08,cj:[-.7,-.8,.8,.8],bo:"diente",mx:-1,yw:-.1},capa:{v:.35,ab:.3,fj:2,on:.05}};
D3.tele=function(f,n,E,w){var u=f<4?CUR.o((f+1)/4):1,m=f-4,tr=f>=4?tiembla(f,1.4):[0,0],d=mezcla({},CARGA3,u),k=f>=4?sin(m/4*TAU):0;E=suma(base3(0),d);E.w=w;
 E.s.x+=tr[0];E.s.y+=tr[1];E.s.ab+=k*.03;E.ml.l+=k*.03;E.esf[2]+=k*.8;E.ml.c+=k*.03;for(var i=2;i<5;i++)E.cola[i][0]+=k*(i-1)*1.2;E.fa=[-u*4,-u*3,-u*3];
 E.frente=function(L,E,S){if(f<2)return;var a=S.V(0,-10,62);junta_(L,a[0],a[1]+8,f<4?6:12,f<4?40:62,f>=4?m:f,4,5);junta_(L,E.esf[0],E.esf[1],7,34,f>=4?m:f,4,9)};return E};
/* ola de proa: una sola cresta que revienta contra la quijada y se tiende hacia atrás; vetas que corren y copete de espuma */
function proa(L,x,y,ph,g){var o={fx:1,li:-1},E=["#0c4560","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],H=23*g+sin(ph*TAU)*1.6,l0=34*g,l1=104;
 function cr(X){var u=(X-x)/(X<x?l0:l1);if(ab(u)>=1)return y+9;return y-H*(X<x?Math.pow(1+u,1.25):Math.pow(1-u,1.55))+ab(sin(X*.21-ph*TAU+(X<x?1:0)))*3.4-1.6}
 function su(X){return y+4-3.4*sq(mx(0,1-Math.pow((X-x-30)/90,2)))+ (X<x?(x-X)*.05:0)}
 L.f(function(X,Y){return Y>=cr(X)&&Y<=y+5+sin(X*.3+ph*TAU)*1},[x-l0-1,y-H-6,x+l1+1,y+8],E,function(X,Y){var d=Y-cr(X),u=(X-x)/(X<x?l0:l1),v=md(X*.62*(X<x?-1:1)-d*1.15-ph*18,9);if(d<2.2)return 4;if(d<4)return 3;if(Y>y+2.4)return 1;if(d>5&&v<2.6)return 1;if(d>5&&v>6.4&&d<H*.6)return 3;return 2},o);
 for(var i=0;i<10;i++){var t=md(i/10+ph,1),s=hh(i,6,2),V=x+(s<.36?-12-t*30:6+t*80*s),W=y-H*(.75+s*.7)*(4*t*(1-t))-6;var r=1.1+hh(i,8,1)*1.6;L.ell(V,W,r,r*1.1,E,s>.6?3:2,o);L.pt(V-.5,W-.6,E,4,{fx:1})}}
/* nadar: la cabeza va al frente, las jorobas corren hacia atrás y Saúl surfea */
function nado(f,n,o){var w=f/n*TAU,E=base3(w),a=sin(w),b=sin(w-1),c=sin(w-2),d=sin(w-3),e=o.e;
 E.s={x:104+a*1.5,y:143-b*3*e,k:1.04+a*.02,yaw:-.44+sin(w*2)*.03,pit:.16-a*.07,rol:-.06+b*.04,D:165,ab:.34+c*.08+(o.ab||0),le:[.62,sin(w*2),.45+a*.2],oj:.9,mi:0,br:o.br||0,en:.6};
 E.ml={x:5,y:0,l:1+b*.04,c:.1+c*.04,vi:.42+.1*b+(o.vi||0)};
 E.cR=[[204,214,17],[212,186+c*4,18],[203,152+b*5,19],[180,126+a*3,20]];E.cL=[[212,213,12],[217,186+d*5,13],[231,166+d*7,13],[244,186+d*4,12.4],[246,213,12]];
 E.cola=[[240,213,8],[243,176+d*3,7.2],[247-c*2,142+a*3,6],[240+a*3,112+b*3,5],[226+b*5,94+c*3,3.4]];E.cAp=.8;E.cCu=.1;
 E.fa=[48*f/n,36*f/n,30*f/n];
 E.J=suma(E.J,{H:[-9,10-a],N:[-4,9],P:[7,9],SR:[-4,9],SL:[-2,10],ER:[-4,6],WR:[-10,14+a*2],EL:[2,0],WL:[6,-10-b*2],HR:[6,9],HL:[7,9],KR:[-5,5],KL:[7,6],AR:[-8,1],AL:[8,-1],aR:-.7,aL:-.2});
 E.esf[0]+=-11;E.esf[1]+=15+a*2;E.cz=suma(E.cz,{a:-.06,bo:"diente",mx:0,cj:[.4,.4,0,0],pe:[5+b*1.6,-1]});E.capa={la:48,v:1.05+b*.14+(o.v||0),ab:.8,fj:-4-b,on:.12};
 E.frente=function(L){proa(L,66,214,f/n*2,1+o.h/60);for(var i=0;i<4;i++){var t=md(f/n*2+i/4,1),x=80+t*140,r=(9-6*ab(t-.3))*(1+o.h/60);espuma(L,x,216+sin(i)*2,mx(4,r*1.5),w*2,i+2,8)}};return E}
D3.run=function(f,n){return nado(f,n,{e:1,h:0})};
/*</F3C>*/
/*<F1B>*/
/* ═════════ 06b · FASE 1 EN MOVIMIENTO ═════════ */
function base1(w){var b=sin(w),m=sin(w+.6)*2,e=rd(sin(w-.4)*1.2),e2=rd(sin(w+1.6)*1.2);
 return{w:w,m:m,h:{x0:100,x1:187,fl:112,fr:106,fs:22+b*.5,el:121,er:115,es:32+b*.8,gl:141,gr:134,gs:51+b,q:.95},
  e1:{x:42,y:198+e,a:-.06},e2:{x:225,y:182+e2,a:.08,c:0,dy:0},az:[78,58+e],an:[203,54+e2],lz1:[0,1,0,.5,1,0,0,.6,1,0,0],lz2:[0,.9,.6,1],
  cz:{a:-.2+m*.012,yw:.25,par:.5,mx:0,cj:[-.2,2.2,0,.4],bo:"sonrisa",pe:[-m*.45,0]},fl:w,hilo:1,
  al:{x:191,y:223,a:.22+m*.03,es:1,m:[182-m*.8,207]},cue:[150+m*.8,192+b],
  J:{H:[99+m*.6,80+b*.6],N:[107+m*.6,101+b*.6],P:[137+m,139],SR:[89+m*.6,111+b*.6],SL:[126+m*.6,99+b*.6],ER:[64+m*.4,99],WR:[81+m*.6,78],EL:[156+m*.6,113],WL:[154+m*.6,90+b],am:-2.72,aq:.34,HL:[143+m,137],KL:[169+m,107],AL:[186+m*.8,135],HR:[133+m,146],KR:[163+m,145],AR:[172+m*1.6,186],fR:.42,fL:.1}}}
/* diferencia entre dos juegos de puntos absolutos */
function resta(a,b){var r={};for(var k in a)r[k]=Array.isArray(a[k])?a[k].map(function(v,i){return v-b[k][i]}):typeof a[k]==="number"?a[k]-b[k]:a[k];return r}
var J1={H:[99,80],N:[107,101],P:[137,139],SR:[89,111],SL:[126,99],ER:[64,99],WR:[81,78],EL:[156,113],WL:[154,90],am:-2.72,aq:.34,HL:[143,137],KL:[169,107],AL:[186,135],HR:[133,146],KR:[163,145],AR:[172,186],fR:.42,fL:.1},
 H1={x0:100,x1:187,fl:112,fr:106,fs:22,el:121,er:115,es:32,gl:141,gr:134,gs:51,q:.95};
var D1={};
/* patada: J del golpe, tal como se aprobó */
var PAT={J:resta({H:[88,68],N:[97,89],P:[124,128],SR:[79,99],SL:[116,86],ER:[54,86],WR:[71,65],EL:[141,92],WL:[131,71],am:-2.5,aq:.5,HL:[128,130],KL:[140,96],AL:[160,122],HR:[122,136],KR:[155,119],AR:[186,103],fR:-1.12,fL:.3},J1),h:resta({x0:94,x1:176,fl:104,fr:88,fs:20,el:113,er:97,es:30,gl:133,gr:116,gs:49,q:.86},H1),
 cz:{a:-.1,yw:.25,par:-.3,mx:1,cj:[-.2,-.6,.4,.4],bo:"diente",pe:[3,-1]}};
/* carga: encoge la pierna contra el pecho y la hamaca se va para atrás */
var ANT1={J:{H:[-8,2],N:[-8,3],P:[-9,2],SR:[-8,3],SL:[-8,2],ER:[-7,2],WR:[-7,2],EL:[-10,-2],WL:[-14,-10],HL:[-9,2],KL:[-10,-3],AL:[-12,2],HR:[-9,1],KR:[-20,-36],AR:[-16,-50],aq:-.2,fR:-1.1,fL:.1},h:{x0:-4,x1:-5,fl:1,fr:1,el:1,er:1,gl:2,gr:2,gs:2,es:1},cz:{a:.06,yw:.25,par:-.15,mx:1,cj:[0,-1,.2,.4],bo:"plana",pe:[-2,1]}};
D1.ata=[[-1,{}],[2,suma(ANT1,{e2:{a:0}}),"io"],
 [3,suma(PAT,{e2:{a:.03,x:1,y:-4},an:[4,-3],lz2:[0,.1,.4,0]}),"i"],
 [4,suma(PAT,{e2:{c:.5},an:[4,-10],J:{AR:[2,-3],KR:[1,-1]}}),"l"],
 [5,suma(PAT,{e2:{c:1},an:[2,-16],lz1:[0,0,.8,.5,0,.7,1,.4,0,.8,1]}),"c"],
 [6,suma(PAT,{e2:{c:1},an:[2,-16],J:{H:[1,1],N:[1,1],AR:[0,3],KR:[0,2]},cz:{pe:[-4,2]},lz1:[0,0,.8,.5,0,.7,1,.4,0,.8,1]})],
 [8,mezcla({},suma(PAT,{e2:{c:2.1,dy:-26},an:[2,-16]}),.5),"io"],
 [9,mezcla({},suma(PAT,{e2:{c:2.4,a:-.1},an:[2,-12]}),.2),"io"],
 [10,{e2:{c:0,a:-.06},J:{KR:[-3,-2],AR:[-4,2]},cz:{par:-.1},h:{gs:3,es:2}},"io"],[11.5,{},"io"]];
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(typeof K==="function")return K(f,n,E,w);
 if(st==="idle"){E.cz.par=f===4||f===5?1:f===3||f===6?.8:.5;E.cz.mx=f>7?1:0;E.al.ci=f===9}
 if(K){var d=claves(f,K),l=claves(f-1.2,K);E=suma(E,d);if(l.cz&&l.cz.pe)E.cz.pe=suma(base1(w).cz.pe,l.cz.pe);if(st==="ata")E.e2.c=f===4?.5:f===5||f===6||f===7?1:f===8?1:f===9?.42:0;if(st==="ata")E.e2.dy=f===8?-9:0;E.v=f}
 return E}
var KZ={e:F1.K2.e,v:function(x,y){return F1.K2.v(x,y*.74+16)},g:function(x,y){return F1.K2.g(x,y*.74+16)}};
/* la estela de la derecha: de pie, viniéndose encima o tirada en escorzo */
function estela2(L,E,f){var e=E.e2,c=e.c||0,w=E.w;
 if(c<.3){var x=e.x,y=e.y,a=e.a,sx=sin(a-.08)*-1;raices(L,[[x-17,y+8,13,-4,1.7],[x-4,y+13,14,2,2],[x+10,y+6,11,5,1.6]],w+1);terron(L,x-5,y-1,52,a,8,17,-1);
  var G=estela(L,{x:x,y:y,w:50,h:152,a:a,d:[-9,-5],K:F1.K2,se:8,borde:F1.B2,lz:E.lz2,som:som1(9)}),p=G.p(2,-139),q=G.p(23,-124);musgo(L,[p[0]+1,p[1]-2,14],7);enredadera(L,[q[0]+1,q[1],q[0]+2,q[1]+16,q[0],q[1]+32],w+2,5);return}
 if(c<.8){/* a medio caer: la cara tallada se nos viene encima */var t=c/.5,Q=mezcla([216,28,266,32,254,184,204,180],[128,92,252,70,242,186,206,190],t),P=mezcla([220,24,262,27,266,32,216,28],[140,64,240,46,252,70,128,92],t);
  L.poly([Q[0]-7,Q[1]+4,Q[0],Q[1],Q[6],Q[7],Q[6]-6,Q[7]-5],PIE,1,{});losa(L,Q,KZ,50,152,{lz:[0,1,1,1],d:0});losa(L,P,F1.K4,60,22,{lz:[0,1],d:1});L.ln([Q[0],Q[1],Q[2],Q[3]],PIE,5,{g:2});
  [[238,190,3.4,1],[214,196,2.4,2],[226,202,4,3],[200,184,2.2,4],[250,178,2.6,5]].forEach(function(q){lasca(L,q[0],q[1],q[2],q[3])});return}
 var dy=e.dy||0;L.oy+=dy;
 var Q=[206,98,240,95,237,175,108,188],P2=[108,188,237,175,236,208,226,214,214,209,196,218,176,214,158,223,140,219,126,229,113,225],P4=[108,188,237,175,235,214,114,228];
 losa(L,Q,F1.K3,60,130,{lz:[0,0,1,1,.6,.6],d:1,so:[-5,4,1]});L.ln([110,188,236,175],PIE,5,{g:2});losa(L,P4,F1.K4,60,22,{lz:[0,1],d:0,borde:P2});
 [[222,176,216,166,219,156,210,146],[132,186,138,176,134,168]].forEach(function(q){L.ln(q,PIE,0,{});L.ln(q.map(function(v,i){return i%2?v:v+1}),CEN,2,{})});musgo(L,[222,99,14],3);L.oy-=dy}
function fase1(st,f,n){var L=new Lz(264,232),E=pose1(st,f,n),J=E.J,w=E.w,h=hamaca(E.h),H=E.h,e1=E.e1,e2=E.e2,c2=e2.c||0,at_=st==="ata",caido=at_&&f>=5&&f<=8,t=f-5;
 if(E.antes)E.antes(L,E);
 if(E.lev!==0){levita(L,e1.x+1,221,33-(198-e1.y)*.3,7,w,1);if(c2<.3)levita(L,e2.x-3,214,26,6,-w,1)}
 if(E.sube)L.oy+=E.sube;
 /* estela izquierda, cerca y pesada */
 if(E.e1ver!==0){raices(L,[[e1.x-19,e1.y+5,15,-5,1.9],[e1.x-6,e1.y+12,13,3,2.2],[e1.x+10,e1.y+10,12,5,1.8],[e1.x+23,e1.y+2,11,6,1.6]],w);terron(L,e1.x+5,e1.y-1,66,e1.a,3,19);
 var G1=estela(L,{x:e1.x,y:e1.y,w:60,h:178,a:e1.a,d:[11,-5],K:F1.K1,se:3,borde:F1.B1,lz:E.lz1,som:som1(4)}),m1=G1.p(-12.4,-161),m2=G1.p(13.4,-172),m3=G1.p(28.4,-56),v1=G1.p(-22,-154),v2=G1.p(39,-50);
 musgo(L,[m1[0],m1[1],14,m2[0],m2[1],16],4);musgo(L,[m3[0],m3[1],9],6,{});enredadera(L,[v1[0],v1[1],v1[0]-1,v1[1]+16,v1[0],v1[1]+34,v1[0]-2,v1[1]+50],w,3);enredadera(L,[v2[0]-1,v2[1]-2,v2[0]+1,v2[1]+8,v2[0]-2,v2[1]+20],w+1,9)}
 if(E.e2ver!==0&&c2<.3)estela2(L,E,f);
 if(E.piso)for(var pq=223*264;pq<264*232;pq++)if(L.l[pq]&&!(L.k[pq]&1))L.r[pq]=undefined;
 if(E.pd!==0)[[4,214,2.4,1],[76,208,3,2],[84,216,1.8,3]].concat(c2>.3?[]:[[196,204,2.2,4],[256,196,2.6,5],[206,212,1.6,6]]).forEach(function(q){lasca(L,q[0],q[1]+sin(w+q[3])*1.4,q[2],q[3])});
 if(E.hver!==0){
 aro(L,E.az[0],E.az[1],7);aro(L,E.an[0],E.an[1],6.4);
 if(at_&&f>=4&&f<=9)L.f(function(x,y){var d=Math.hypot(x-E.an[0],y-E.an[1]),a=at(y-E.an[1],x-E.an[0])+f*.5;return ab(d-10.5)<1&&md(a*3/TAU+.1,1)<.7},[E.an[0]-18,E.an[1]-18,E.an[0]+18,E.an[1]+18],CEN,3,{fx:1,sb:1});
 brazosH(L,E.az[0]+1,E.az[1]+5,H.x0+1,h.F(H.x0+1),h.G(H.x0+1)-2,8,-5);brazosH(L,E.an[0]-1,E.an[1]+5,H.x1-1,h.F(H.x1-1)+1,h.G(H.x1-1)-1,8,E.cbh==null?4-(c2>.3?5:0):E.cbh);
 tejido(L,h.F,h.G,H.x0,H.x1,function(x,y,v){return v<.12?2:1},{})}
 if(E.sver!==0){saulHamaca(L,J,0);saulHamaca(L,J,1)}
 if(E.hver!==0){tejido(L,h.E,h.G,H.x0,H.x1,function(x,y,v){return v<.42?3:v<.76?2:1},{so:[0,-2,1]});flecos(L,h.E,H.x0+1,H.x1-1,E.fl)}
 if(caido){grieta(L,106,226,2.9,34,1);grieta(L,240,212,.1,24,2);grieta(L,176,220,1.2,22,4);
  polvo(L,[[116,224,4,100,216,8.4,88,206,7,82,194,3],[108,222,4,92,212,9,80,198,7.4,76,184,4],[100,222,3,86,208,7,76,194,6,72,180,3],[94,222,2,82,206,4.6,72,190,4,68,178,2]][t],1);polvo(L,[[236,210,5,246,202,8,253,188,5.4,254,176,2.4],[238,206,5,248,194,8,252,178,6,254,166,3],[242,200,3.4,250,188,6,253,172,4.6,254,160,2],[246,192,2,252,180,3.6,254,166,3,254,156,1.4]][t],2)}
 if(E.e2ver!==0&&c2>.3)estela2(L,E,f);
 if(caido&&t<3){polvo(L,[[134,231,3,120,229,5.4,104,229,4.6,92,230,2],[136,231,2.6,116,229,5,98,229,4.4,82,230,2],[130,231,1.6,110,230,3.6,90,230,3,74,230,1.4]][t],3);polvo(L,[[200,222,2.6,214,220,5.6,230,220,5.6,246,225,2.6],[198,224,2.4,214,220,5,234,220,5,250,224,2.4],[200,225,1.6,216,222,3.4,238,222,3.4,252,225,1.6]][t],5);if(t<2)polvo(L,[160,229,2.4,172,226,4.4,186,226,2.6],7);
  var u=t+.6;[[104-u*8,196-u*24+u*u*9,4.6,1],[92-u*7,190-u*30+u*u*9,2.8,2],[110-u*6,180-u*20+u*u*9,2.4,3],[238+u*7,192-u*28+u*u*9,4.6,4],[246+u*5,176-u*24+u*u*9,2.6,5],[232+u*8,164-u*22+u*u*9,3,6]].forEach(function(q){lasca(L,q[0],q[1],q[2],q[3]+t)})}
 if(at_&&(f===3||f===4))[[-1.9,11],[-1.1,13],[-.35,9],[1.15,8],[-2.7,7]].forEach(function(q){var k=f===3?1:.55;chispa(L,J.AR[0]+23+cos(q[0])*8,J.AR[1]-10+sin(q[0])*8,q[0],q[1]*k,1.3*k+.3,[INK,"#c46a58","#ffb45e","#ffe291","#ffffff"])});
 if(E.medio)E.medio(L,E);
 if(E.sver!==0){saulHamaca(L,J,3);audCuello(L,J.N[0],J.N[1]+3,E.au||-.12,11,E.aub||0);if(!E.bzF)saulHamaca(L,J,2);cabeza(L,J.H[0],J.H[1],E.cz);if(E.bzF)saulHamaca(L,J,2);if(J.mR)saulHamaca(L,J,4)}
 if(E.sube)L.oy-=E.sube;
 if(E.al){if(E.cue&&E.al.m&&!(at_&&f>=3&&f<=9))L.ln([E.cue[0],E.cue[1],mz(E.cue[0],E.al.m[0],.5),mz(E.cue[1],E.al.m[1],.5)+4,E.al.m[0]-2,E.al.m[1]],HCR,2,{sp:1});if(at_&&f>=3&&f<=9)alux(L,72-(f===3?-4:0),222-(f===4?5:f===3?9:0),{a:-.5,es:-1,c:f<5?f*2:null});else alux(L,E.al.x,E.al.y,E.al)}
 if(E.frente)E.frente(L,E);
 L.contra(function(X,Y,l,a,b){if(!a)return null;if(X<90||X>200||Y<40||Y>204)return null;var v=vn(X/40,Y/11,71);return v>.47?[CEN,v>.6?2:1]:null});
 return L}
/*</F1B>*/
/*<F1C>*/
/* ── fase 1: lo demás ── */
var LZT=[0,1,1,1,1,1,1,1,1,1,1];
function pulso(k){return LZT.map(function(v,i){return i?(md(i+k,3)===0?1:.7):0})}
D1.tele=function(f,n,E,w){var u=f<4?CUR.o((f+1)/4):1,m=f-4,k=f>=4?sin(m/4*TAU):0,tr=f>=4?tiembla(f,1.3):[0,0];E=suma(base1(0),mezcla({},ANT1,u));E.w=w;E.lz1=f<1?E.lz1:pulso(f);E.lz2=f<2?E.lz2:[0,1,1,1];
 E.e2.x+=tr[0]*(f>=4?1:0);E.e2.y+=tr[1]-u*3;E.e2.a+=k*.03;E.an[0]+=tr[0];E.an[1]+=tr[1]-u*3;E.h.fr+=-u*2;E.h.er+=-u*2;E.h.gr+=-u*2;E.J.AR[0]+=k*1.6;E.J.AR[1]+=k*1.2;E.J.fR+=k*.12;E.J.KR[0]+=k*.8;
 E.al={x:191-u*14,y:223,a:.22-u*.5,es:u>.6?-1:1,m:null};E.cue=null;
 E.frente=function(L){if(f<2)return;junta_(L,E.e2.x,E.e2.y-70,9,58,f>=4?m:f,4,5);[[212,2],[226,3],[240,2],[204,3],[250,2]].forEach(function(q,i){var t=md(f/4+i*.23,1);if(f>=3)lasca(L,q[0]+(i%2?1:-1)*t*3,206-t*(18+i*4),q[1]*(1-t*.4),i+t)})};return E};
/* el alux jala todo con la cuerda al hombro; estelas ladeadas, hamaca que se queda atrás */
function arrastra(f,n,o){var w=f/n*TAU,E=base1(w),p=w*2,a=ab(sin(p/2)),s=sin(p),k=o.k,c=sin(w),g=k*(1+.08*s);
 E.e1.a=-.06-.045*g;E.e1.x=49+c;E.e1.y=195-a*2;E.e2.a=.08-.13*g;E.e2.x=214+c*1.4;E.e2.y=179-sin(p-1)*1.6;E.az=[77+c-k*4,57-a*2];E.an=[187+c-k*3,50-sin(p-1)*1.6];
 var B={x0:-5,x1:-12,fl:0,fr:-2,el:1,er:-1,gl:4,gr:2,gs:2+s*1.6,es:1+s,q:.12};E.h=suma(E.h,B);
 E.J=suma(E.J,{H:[-6,-1+s*.8],N:[-7,0+s*.8],P:[-9,1+s],SR:[-7,s*.8],SL:[-8,s*.8],ER:[-6,-1],WR:[-6,-1+s*.8],EL:[-9,s],WL:[-11,-2+s*1.6],HL:[-10,1+s],KL:[-12,1+s],AL:[-16,2+s*1.6],HR:[-10,1+s],KR:[-14,2+s],AR:[-24-c*4,-1+s],fR:.12,aq:-.16});
 E.cz=suma(E.cz,{pe:[-4-s,-.6],mx:1,par:o.par==null?-.1:o.par,bo:o.bo||"sonrisa",cj:o.cj||[0,0,0,0],a:s*.02});
 E.fl=w*2;E.al={x:238,y:222-a*2,a:.5,es:1,c:p,m:[231,206-a*2]};E.cue=null;E.lz1=pulso(f>>1);
 E.medio=function(L){L.ln([E.e1.x+20,E.e1.y-8,mz(E.e1.x,232,.5),222+s,230,207-a*2],HCR,2,{sp:1});L.ln([E.e2.x-14,E.e2.y-4,E.e2.x+4,E.e2.y+16+s,231,206-a*2],HCR,3,{sp:1})};
 E.frente=function(L){for(var i=0;i<3;i++){var t=md(f/n*2+i/3,1),r=5.6*sin(t*PI);if(r>1.2)polvo(L,[232-t*34-4,226-t*5,r*.6,226-t*34,224-t*7,r,220-t*36,226-t*5,r*.5],i+3)}
  if(o.ray)for(i=0;i<o.ray;i++){t=md(f/n*3+hh(i,3,1),1);var y=[22,60,98,140,176,204,40,120][i%8]+hh(i,5,1)*8,l=46*(.6+hh(i,9,1)*.6),x=290-t*330;L.poly([x,y-1,x+l,y,x,y+1],i%2?CEN:HCR,3,{fx:1,sb:1})}};return E}
D1.run=function(f,n){return arrastra(f,n,{k:1})};
/* ── pisotón: con un gesto flojo levanta la estela de su lado y la deja caer; todo brinca ── */
D1.atb=function(f,n,E,w){var Y=[-5,-10,-13,-13,-5,6,5,2,-3,-3,-1,0][f],K=[[-1,{}],
 [2,{J:{WL:[6,-10],EL:[4,-4],H:[1,3],N:[1,3],aq:-.3,am:.1},cz:{a:.05,yw:-.5,mx:-1,par:-.1,cj:[.6,.4,.2,0],bo:"plana"},h:{fl:-3,el:-3,gl:-3}},"o"],
 [4,{J:{WL:[4,16],EL:[4,4],H:[-1,1],N:[-1,1],aq:.9,am:.3},cz:{a:-.04,yw:.1,mx:1,par:.1,cj:[0,-.4,.4,.4],bo:"diente"}},"i"],
 [5,{J:{H:[0,-11],N:[0,-10],P:[0,-9],SR:[0,-10],SL:[0,-10],ER:[-2,-16],WR:[-1,-12],EL:[4,-4],WL:[6,8],HL:[0,-10],KL:[1,-14],AL:[2,-16],HR:[0,-10],KR:[1,-14],AR:[4,-22],aq:.8,am:.2,fR:-.4},cz:{a:.04,yw:.1,mx:1,par:-.2,cj:[-.2,-.6,.5,.5],bo:"diente",pe:[0,5]},h:{gs:-8,es:-6,fs:-4}},"o"],
 [6,{J:{H:[0,-15],N:[0,-13],P:[0,-12],SR:[0,-13],SL:[0,-13],ER:[-2,-18],WR:[-1,-16],EL:[4,-6],WL:[6,4],HL:[0,-13],KL:[1,-16],AL:[2,-16],HR:[0,-13],KR:[1,-18],AR:[3,-26],aq:.6,am:.1,fR:-.5},cz:{a:.06,yw:.1,mx:1,par:-.2,cj:[-.2,-.6,.5,.5],bo:"diente",pe:[0,-1]},h:{gs:-10,es:-8,fs:-5}}],
 [8,{J:{H:[0,5],N:[0,5],P:[0,7],SR:[0,5],SL:[0,5],ER:[0,3],WR:[0,5],EL:[1,4],WL:[1,8],HL:[0,7],KL:[0,6],AL:[0,8],HR:[0,7],KR:[0,8],AR:[0,12]},cz:{pe:[0,-5],par:.3,bo:"diente"},h:{gs:9,es:8,fs:6}},"i"],
 [9.6,{J:{H:[0,-2],N:[0,-2],P:[0,-3],HR:[0,-3],HL:[0,-3],KR:[0,-3],AR:[0,-5]},h:{gs:-3,es:-3}},"io"],[11.5,{},"io"]],d=claves(f,K);E=suma(E,d);E.e1.y=198+Y;E.e1.a+=f>=2&&f<=3?.015*(f%2?1:-1):0;E.az[1]=58+Y;if(f<5)E.h.fl+=Y*.12;E.lz1=f>=1&&f<=8?pulso(f):E.lz1;
 E.al.y=f===5||f===6?212-(f-5)*3:223;if(f===5||f===6){E.al.a=.5;E.al.m=[186,192]}
 E.antes=function(L){if(f>=5&&f<=9){var t=f-5;[[74,224,.12,44],[70,228,.4,40],[60,229,1.1,20],[16,226,2.8,16]].forEach(function(g,i){grieta(L,g[0],g[1],g[2],g[3],i+3)});
  [[104,2],[140,3],[178,4],[222,5]].forEach(function(p,i){var u=t-i*.8;if(u<0||u>3)return;var h=[34,52,30,10][fl(u)]*(1-i*.08),g=[5,7,5,2.4][fl(u)];L.poly([p[0]-g,226,p[0]-g*.6,226-h*.6,p[0]-1,226-h,p[0]+g*.5,226-h*.7,p[0]+g,226],CEN,2,{fx:1,li:-1});L.poly([p[0]-g*.5,226,p[0]-g*.3,226-h*.5,p[0],226-h*.86,p[0]+g*.3,226-h*.5,p[0]+g*.5,226],CEN,4,{fx:1,li:-1});lasca(L,p[0]-9,224-h*.7,2.6,i+t);lasca(L,p[0]+10,226-h*.5,3.4,i+t+1)})}};
 E.medio=function(L){if(f===4)estelas(L,[[18,20,20,-6,1]]);if(f>=5&&f<=9){var u=f-5;polvo(L,[[30,226,4,14,220,7,4,222,3],[28,226,4,12,214,8,3,212,4],[24,224,3,12,206,6.6,4,202,4],[20,220,2,12,200,4.6,5,196,2.4],[16,212,1.4,10,196,3,5,190,1.4]][u],2);polvo(L,[[56,227,4,78,221,8,92,224,4],[60,227,4,84,217,9,102,221,5],[66,226,3,90,212,7.4,108,215,4],[74,224,2,96,206,5,112,209,2.6],[82,220,1.4,102,200,3,114,203,1.4]][u],3)}};
 E.frente=function(L){if(f===5||f===6)cascote(L,[[86+f*4-20,190-(f-5)*18,4,1],[10,176-(f-5)*20,3,2],[100+(f-5)*8,204-(f-5)*14,2.6,3]])};return E};
/* ── especial: siesta que levanta todo. Ojos cerrados, glifos de luz en órbita ── */
var SUBE={J:{WL:[10,16],EL:[4,6],aq:.5,am:.6,H:[0,3],N:[0,2]},cz:{a:-.1,par:1,bo:"sonrisa",cj:[.4,-1,0,-.4]},h:{gs:3,es:2}};
function orbita(L,x,y,rx,ry,q,n,de){for(var i=0;i<n;i++){var a=(i/n+q/n)*TAU,X=x+cos(a)*rx,Y=y+sin(a)*ry,s=sin(a);if(de?s<0:s>=0)continue;var k=s>0?1.25:1.7,G=glifo(i*2+1,0,0,0).slice(1).map(function(p){return typeof p[0]==="number"?p.slice(1):p});L.f(function(u,v){return ab(u-X)<11/k+2&&ab(v-Y)<8/k+2&&ab(u-X)+ab(v-Y)<15/k+3},[X-14,Y-12,X+14,Y+12],HON,s>0?1:0,{fx:1,li:-1});G.forEach(function(p){L.f(function(u,v){return dens(p,(u-X)*k+11,(v-Y)*k+8)!=null},[X-10,Y-8,X+10,Y+8],i%2?CEN:HNA,s>0?3:2,{fx:1,li:-1})})}}
D1.esp=function(f,n,E,w){var u=f<4?CUR.o((f+1)/4):f<9?1:1-CUR.io((f-8)/3.6),lp=f>=4&&f<9,m=lp?(f-4)/5:0,k=lp?sin(m*TAU):0;E=suma(base1(lp?m*TAU:w),mezcla({},SUBE,u));E.cz.par=mz(.5,1,u);E.sube=-rd(9*u+k*1.5);E.lz1=pulso(f);E.lz2=[0,1,1,1];E.e1.a+=.01*u;E.e2.a-=.015*u;E.al.a=-.1;E.al.y=223-ab(k)*4*u;E.al.m=null;E.cue=null;
 E.antes=function(L){if(u<.4)return;var q=lp?m:f/5;for(var i=0;i<30;i++){var x=6+i*8.8+hh(i,7,1)*5,t=md(q*(1+i%2)+hh(i,7,2),1),l=(14+hh(i,7,3)*34)*u*(1-t*.6),y=224-t*190;L.poly([x-.9,y,x,y-l,x+.9,y],i%4===1?HNA:CEN,t<.35?4:t<.7?3:2,{fx:1,li:-1})}orbita(L,132,120,112,34,q,6,0)};
 E.frente=function(L){if(u<.4)return;var q=lp?m:f/5;orbita(L,132,120,112,34,q,6,1);for(var i=0;i<12;i++){var t=md(q*(1+i%2)+hh(i,4,1),1),x=14+hh(i,4,2)*236,y=226-t*200;L.poly([x-1.2,y,x,y-6*(1-t)-2,x+1.2,y,x,y+3],CEN,t<.5?4:2,{fx:1,li:-1})}};return E};
D1.dash=function(f,n){var E=arrastra(f,n,{k:-1.3,ray:11,par:-.4,bo:"grito",cj:[-.4,-1.6,-.4,-.4]}),w=f/n*TAU,s=sin(w*2);E.cz.pe=[-7-s,-1];E.J.aq=-.7;E.e2.x=203;E.e2.a=.19;E.e1.x=46;E.J.WL[0]-=4;E.h.gl-=2;E.al={x:26+s*2,y:196+sin(w)*3,a:-1.25+s*.08,es:1,c:w*2,m:[46,186+s*2]};E.medio=function(L){L.ln([E.e1.x+14,E.e1.y-20,48,186+s*2],HCR,2,{sp:0})};
 E.frente=function(L){for(var i=0;i<3;i++){var t=md(f/n*2+i/3,1),r=7*sin(t*PI);if(r>1.2)polvo(L,[208-t*70-6,227-t*4,r*.6,200-t*70,224-t*6,r,190-t*70,226-t*4,r*.5],i+3)}for(i=0;i<10;i++){t=md(f/n*3+hh(i,3,1),1);var y=[22,44,68,96,120,146,170,196,34,130][i]+hh(i,5,1)*8,l=60*(.6+hh(i,9,1)*.6),x=290-t*350;L.poly([x,y-1.3,x+l,y,x,y+1.3],i%2?CEN:HCR,3,{fx:1,sb:1})}};return E};
/* ── agotado: las estelas se apagan y se asientan, la hamaca casi toca el piso; el alux le echa aire ── */
D1.tired=function(f,n,E,w){var b=sin(w),c=sin(w-1),v=sin(w*3);E.e1={x:41,y:203,a:-.04};E.e2={x:223,y:189,a:.09,c:0};E.az=[76,64];E.an=[202,62];E.lz1=[0,0,.3,0,0,0,.3,0,0,0,0];E.lz2=[0,.3,0,0];E.lev=0;
 E.h=suma(E.h,{fl:8,fr:10,fs:4+b,el:8,er:10,es:5+b,gl:9,gr:12,gs:5+b*1.4});E.J=suma(E.J,{H:[2,16+b*1.4],N:[1,13+b*1.2],P:[-2,11+b],SR:[1,13+b*1.4],SL:[0,13+b*1.2],ER:[-2,26],WR:[-10,52+b],EL:[6,22+b],WL:[16,62+b*1.4],am:4.2,aq:-1.05,HL:[-2,11],KL:[-2,14],AL:[4,18],HR:[-2,11],KR:[-2,12],AR:[4,16],fR:.1});
 E.cz={a:-.42-b*.04,yw:.2,par:f===4||f===5?1:.82,mx:0,cj:[.6,1.2,-.9,-.9],bo:b>.1?"o":"plana",pe:[-1,b]};E.al={x:120,y:225,a:.12,es:-1,m:[106,196+v*5]};E.cue=null;E.pd=0;
 E.frente=function(L){/* hoja que sirve de abanico */var x=104,y=194+v*5,a=-.9+v*.35,g=L.cur(mv([0,2,-5,-6,-5,-16,0,-24,6,-15,5,-5],x,y,a),MUS,2,{D:4});L.cur(mv([0,1,-4,-7,-4,-16,0,-23,0,-10],x,y,a),MUS,3,{en:g,D:4});L.ln(mv([0,3,0,-21],x,y,a),MUS,4,{en:g});[[0,-18],[.5,20]].forEach(function(q){var u=md(f/n+q[0],1),Y=E.J.H[1]-8+u*u*26;if(u<.8)L.ell(E.J.H[0]+q[1],Y,1.2,1.7,CEN,3,{})})};return E};
D1.hit=function(f,n,E,w){var K={J:{H:[-9,-5],N:[-8,-4],P:[-7,-6],SR:[-8,-4],SL:[-8,-4],ER:[-10,-12],WR:[-4,-14],EL:[-2,-12],WL:[8,-16],HL:[-7,-6],KL:[-8,-14],AL:[-2,-20],HR:[-7,-6],KR:[-10,-12],AR:[4,-26],fR:-.7,aq:.4},h:{x0:-6,x1:-8,gs:-6,es:-5,fs:-3},cz:{a:-.24,par:1,cj:[-.6,-2.2,1.2,1],bo:"diente",pe:[6,3]},e1:{a:.03},e2:{x:-5,a:.03}};
 E=suma(base1(0),f===0?K:f===1?mezcla({},K,.78):f===2?mezcla({},K,.2):{J:{H:[2,2],N:[2,2],P:[2,3],HR:[2,3],HL:[2,3],KR:[2,3],AR:[1,4]},h:{gs:3,es:3},cz:{pe:[-3,-1]}});E.cz.par=f<2?1:f===2?.7:.4;if(f<2){E.al.ci=0;E.al.a=-.3;E.al.y=223-(2-f)*4}
 E.frente=function(L){if(f<2)cascote(L,[[196+f*7,110-f*8,3,1],[78-f*6,120-f*6,2.6,2],[188+f*6,160-f*4,2.4,3]])};return E};
/* ── burla: carcajada con patadita; el alux baila ── */
D1.burla=function(f,n,E,w){var e=cl(f<2?(f+1)/3:f>9?(12-f)/3:1,0,1),g=ab(sin(w*2)),h=sin(w*2),q=sin(w*4);E=suma(E,mezcla({},{J:{WL:[4,-8],EL:[2,-4],aq:.15,H:[2,-2],WR:[34,38],ER:[14,30]},cz:{a:.14,par:.5,cj:[.4,-.8,-.5,-.5],bo:"diente"}},e));E.J.mR=e>.5?1:0;
 E.J.H[1]-=g*3*e;E.J.N[1]-=g*1.8*e;E.J.SR[1]-=g*1.8*e;E.J.SL[1]-=g*1.6*e;E.cz.a+=h*.07*e;if(e>.6)E.cz.par=1;E.cz.pe=[0,g*2.4*e];E.J.KR[1]-=mx(0,h)*10*e;E.J.AR[0]+=mx(0,h)*12*e;E.J.AR[1]-=mx(0,h)*20*e;E.J.fR-=mx(0,h)*.6*e;E.J.WL[1]-=g*5*e;E.h.gs+=g*2*e;E.h.es+=g*2*e;
 E.al={x:196+h*4*e,y:223-g*7*e,a:h*.28*e,es:h>0?1:-1,m:e>.5?null:E.al.m};E.cue=e>.5?null:E.cue;return E};
/* ── pelota: ni abre los ojos. Le cae del cielo, sube la cadera y listo ── */
D1.pelota=function(f,n,E,w){var K=[[-1,{}],[3,{J:{H:[-1,1],P:[1,5],HR:[1,5],HL:[1,5],KR:[1,4],AR:[1,6],WL:[2,3]},h:{gs:6,es:5,fs:3},cz:{mx:1,par:.35}},"io"],[5,{J:{H:[-1,2],P:[1,8],HR:[1,8],HL:[1,8],KR:[1,6],KL:[0,3],AR:[-1,8],WL:[2,4],N:[0,2]},h:{gs:9,es:8,fs:5},cz:{mx:0,par:.5}},"io"],
  [6,{J:{H:[-2,0],N:[1,-2],P:[4,-20],SR:[0,-1],SL:[2,-4],HR:[4,-20],HL:[4,-20],KR:[3,-13],KL:[4,-10],AR:[2,-2],AL:[2,-4],EL:[1,-4],WL:[0,-5]},h:{gs:-6,es:-6,fs:-5},cz:{par:.5,a:.02,pe:[0,4]}},"i"],[7,{J:{H:[-1,0],N:[1,-2],P:[3,-16],SL:[1,-3],HR:[3,-16],HL:[3,-16],KR:[2,-10],KL:[3,-8],AR:[2,0],WL:[0,-6]},h:{gs:-4,es:-4,fs:-3},cz:{par:.5,pe:[0,1]}}],
  [9,{J:{P:[0,5],HR:[0,5],HL:[0,5],KR:[0,4],AR:[0,6],H:[0,1],WL:[2,-4]},h:{gs:6,es:5,fs:3},cz:{par:.1,mx:1,bo:"diente"}},"io"],[11.5,{},"io"]];E=suma(E,claves(f,K));if(f>=4&&f<=7)E.cz.par=1;if(f>=8&&f<11)E.cz.bo="diente";
 var B=[[238,16],[222,24],[204,40],[188,62],[174,86],[162,110],[156,124],[196,84],[238,40]][f];if(f>1&&f<9){E.al.a=-.2;E.al.m=null;E.cue=null;E.al.es=f<7?1:1}
 E.frente=function(L){if(!B)return;var x=B[0],y=B[1];if(f===6){pelotaH(L,x,y-3,9.4,f*.9,.76,PI/2);truena(L,x,y+2,16,0)}else{if(f>6)L.tubo([x-34,y+38,.6,x-18,y+20,3,x-3,y+4,6],HNA,function(X,Y,A){return A.w<0?3:2},{fx:1,li:-1});pelotaH(L,x,y,9.4,f*.9,f===7?1.22:f===5?1.08:1,f===7?-.8:-1)}if(f===7)truena(L,158,120,13,.7)};return E};
/* ── marquesita: mordida, mastica, suspiro ── */
D1.come=function(f,n,E,w){var t=[.25,.8,1,1,.6,.25,0,0,0,.05][f],mas=f>3&&f<9?(f%2?1:0):0,z=.35+.65*t;E=suma(E,{J:{EL:[-4*z,8*z],WL:[-22*z,14*z],aq:-1.3*z,am:.2*z,H:[t*1.4,t*1.6]},cz:{a:.06*t,par:f>=2&&f<=5?.5:.1,mx:f>5?1:0,cj:[.3+mas*.4,-.4+mas*.4,-.2,-.2],bo:f>0&&f<4?"o":mas?"plana":"sonrisa"}});E.J.H[1]+=mas;E.bzF=1;E.al.a=f>3?-.15:.1;E.al.m=f>3?null:E.al.m;if(f>3)E.cue=null;E.al.es=f>3?-1:1;
 E.frente=function(L){if(f>=3&&f<=7)[[0,0],[5,2],[-3,4]].forEach(function(q,i){var u=f-3+i*.3;L.rec(rd(108+q[0]),rd(96+u*7+q[1]+u*u*2),2,1,HNA,i%2?3:4,{fx:1,li:-1})})};return E};
/* ── llegada: caen las estelas, se tiende la hamaca, y al último cae él, como si nada ── */
D1.entra=function(f,n,E,w){E=base1(f>11?0:w);var y1=[150,84,26,-8,3,-1,0,0,2,-1,0,0,0,0][f],y2=[200,150,84,26,-8,3,-1,0,2,-1,0,0,0,0][f],hv=f>=5,sy=[0,0,0,0,0,0,-50,-30,17,-9,6,-3,1,0][f];E.piso=f<4;
 E.e1.y=198+y1;E.e2.y=182+y2;E.az[1]=58+y1;E.an[1]=54+y2;E.hver=hv?1:0;E.sver=f>=6?1:0;E.e2ver=1;E.pd=f>4?1:0;E.lev=f>3?1:0;E.lz1=f<4?LZT.map(function(){return 0}):f<6?pulso(f):E.lz1;
 if(f===5)E.h=suma(E.h,{fs:-16,es:-24,gs:-34,gl:-14,gr:-12});if(f===6)E.h=suma(E.h,{fs:6,es:4,gs:-4});if(f===7)E.h=suma(E.h,{fs:-2,es:-4,gs:-10});if(f>=8)E.h=suma(E.h,{fs:sy*.6,es:sy*.8,gs:sy*.85});
 if(f>=6){for(var k in E.J)if(Array.isArray(E.J[k]))E.J[k]=[E.J[k][0],E.J[k][1]+sy];if(f<8)E.J=suma(E.J,{AR:[8,-26],KR:[2,-10],AL:[6,-18],KL:[2,-6],fR:-.7});if(f===8)E.J=suma(E.J,{AR:[4,-20],KR:[1,-8],AL:[4,-12],H:[0,4]});if(f===9)E.J=suma(E.J,{AR:[0,6]});E.cz.pe=[0,[0,0,0,0,0,0,7,8,-6,4,-3,1,0,0][f]];E.cz.par=f<8?1:f<10?.9:.5;E.cz.bo=f===8?"plana":"sonrisa"}
 if(f<9){E.al=null;E.cue=null}else if(f<12){E.al.y=223+[10,-7,0][f-9];E.al.m=null;E.cue=null}
 E.antes=function(L){if(f<=6)[[40,226,2.8,26],[66,224,.2,30],[30,229,1.9,14]].forEach(function(g,i){grieta(L,g[0],g[1],g[2],g[3],i+1)});if(f>=1&&f<=7)[[226,222,.3,24],[206,222,2.9,22]].forEach(function(g,i){grieta(L,g[0],g[1],g[2],g[3],i+4)})};
 E.medio=function(L){function pv(u,x,g,y){u=cl(u,0,4);polvo(L,[[x-8,y,4*g,x-24,y-5,6*g,x-34,y-2,3*g],[x-10,y,4*g,x-30,y-9,8*g,x-42,y-6,4*g],[x-14,y,4*g,x-34,y-14,8*g,x-46,y-12,4*g],[x-18,y-3,3*g,x-38,y-20,6*g,x-48,y-20,3*g],[x-24,y-8,2*g,x-42,y-26,3.6*g,x-50,y-28,2*g]][u].map(function(v,i){return i%3===0?mx(4,v):v}),2);polvo(L,[[x+8,y,4*g,x+28,y-5,6.4*g,x+40,y-2,3*g],[x+10,y,4*g,x+34,y-10,8.4*g,x+48,y-6,4*g],[x+14,y,4*g,x+40,y-16,8.4*g,x+54,y-12,4*g],[x+18,y-3,3*g,x+44,y-22,6*g,x+58,y-20,3*g],[x+24,y-8,2*g,x+48,y-28,3.6*g,x+60,y-28,2*g]][u].map(function(v,i){return i%3===0?mn(258,v):v}),3)}
  if(f<6){pv(f-1,44,1,227);pv(0,44,f<4?1:.01,229)}if(f>=1&&f<7){pv(f-2,216,.8,224);pv(0,216,f<5?.8:.01,226)}};
 E.frente=function(L){if(f>=1&&f<=4){var u=f-1;cascote(L,[[84+u*8,190-u*26+u*u*9,4.6,1+u],[14-u*3,186-u*22+u*u*9,3.2,2+u],[100+u*6,210-u*20+u*u*8,2.6,3+u]])}if(f>=2&&f<=5){u=f-2;cascote(L,[[190-u*7,194-u*24+u*u*9,3.6,4+u],[250+u*2,196-u*18+u*u*8,3,5+u]])}if(f===5)destello(L,132,74,26,26,9,4,CEN);if(f===6)L.f(function(X,Y){var d=Math.hypot(X-132,Y-78);return ab(d-58)<1.4},[70,16,194,140],CEN,3,{fx:1,li:-1,sb:1});if(f===8)polvo(L,[110,196,2,140,204,3.4,172,197,2],8)};return E};
/* ── derrota: truena el nudo, la hamaca se va al piso y él salva la marquesita ── */
D1.ko=function(f,n,E,w){E=base1(0);E.w=f<11?w:0;var c=CUR.i(cl((f-2)/3,0,1)),bo=[0,0,0,0,0,0,-6,3,0,0,0,0][f],D={J:{H:[-4,40],N:[-4,42],P:[0,44],SR:[-4,42],SL:[-4,42],ER:[-6,52],WR:[-4,72],EL:[-2,30],WL:[4,10],HL:[0,44],KL:[4,44],AL:[16,72],HR:[0,46],KR:[6,42],AR:[26,34],fR:.02,fL:.05},h:{x0:-2,x1:26,fl:34,fr:82,fs:-10,el:36,er:82,es:-20,gl:38,gr:84,gs:-28,q:-.1}};
 E=suma(E,mezcla({},D,c));if(f>=6){["H","N","P","SR","SL","HL","HR","KL","KR","EL","WL"].forEach(function(k){E.J[k][1]+=bo})}
 if(f<2)E=suma(E,mezcla({},{J:{H:[-7,-3],N:[-6,-3],P:[-6,-4],HR:[-6,-4],HL:[-6,-4],KR:[-8,-8],AR:[2,-16],WL:[4,-8]},h:{gs:-5,es:-4}},f?-.4:1));
 E.an=[203+[0,1,-1,6,14,16,15,15,15,15,15,15][f],54+[0,0,2,40,110,156,150,156,156,156,156,156][f]];E.e2.a=.08-cl(f/8,0,1)*.13;E.e2.y=182+cl(f/6,0,1)*7;E.e1.y=198+cl(f/6,0,1)*5;E.az[1]=58+cl(f/6,0,1)*5;E.lz1=f<4?pulso(f).map(function(v){return v*(f%2?.3:1)}):[0,.3,0,0,0,0,0,0,0,0,0];E.lz2=f<4?E.lz2:[0,0,0,0];E.lev=f<3?1:0;E.cbh=mz(4,8,c);E.pd=f<5?1:0;
 E.cz={a:[-.4,-.1,-.2,-.1,0,-.1,-.3,-.2,-.16,-.12,-.14,-.14][f],yw:.25,par:[1,.2,-.4,-.6,-.4,1,1,.8,.4,.3,1,.4][f],mx:f===2||f===3?1:f>7?1:0,cj:f<5?[-.4,-2,-.8,-.8]:f<8?[0,0,.4,.4]:[.4,1.6,-.4,-.2],bo:f<2?"diente":f<5?"o":f<7?"plana":f===8?"o":"sonrisa",pe:[[5,2],[-3,0],[0,0],[0,5],[0,7],[0,-7],[0,3],[0,-1],[0,0],[0,0],[0,0],[0,0]][f]};
 E.al=f<3?{x:191,y:223,a:.22,es:1,m:[182,207]}:f<6?{x:206,y:223-(f===3?9:f===4?5:0),a:.3,es:-1}:{x:216,y:226,a:-.12-(f>8?.06:0),es:-1};E.cue=f<3?E.cue:null;
 E.frente=function(L){if(f===2||f===3)chispa(L,205,54,-.8,14,2,CEN),chispa(L,205,54,2.2,12,2,CEN),chispa(L,205,54,.9,9,1.6,CEN);if(f>=5&&f<=8){var u=f-5;polvo(L,[[96,226,4,120,224,6,150,228,4],[88,226,4,116,226,5,158,227,4.6],[80,225,3,112,229,3,170,226,4],[72,225,1.6,110,230,2,180,226,2]][u],4);polvo(L,[[196,226,4,212,221,6,226,226,3],[200,226,4,218,218,6,234,224,3],[206,225,2.4,222,214,4.4,238,220,2],[212,223,1.4,226,212,2.6,240,216,1.4]][u],5)}};return E};
/*</F1C>*/
/*<F3D>*/
/* hunde: k pixeles la cabeza (con Saúl), q de 0 a 1 el cuerpo; todo se corta en el agua */
function hunde(E,k,q,c){E.s.y+=k;["cR","cL","cola"].forEach(function(n){E[n]=E[n].map(function(p){return[p[0],p[1]+q*178,p[2]]})});if(q>.7)E.agua=0;if(c)E.corte=c;return E}
/* burbujas y ondas en el lugar donde se metió */
function ondas(L,x,y,rx,t){for(var k=0;k<3;k++){var q=md(t+k/3,1),r=rx*(.35+q*.8);L.f(function(X,Y){var a=(X-x)/r,b=(Y-y)/(r*.17),d=sq(a*a+b*b);return ab(d-1)<1.5/(r*.17)*(.3+.7*ab(b/d))*(1-q*.6)+.01},[x-r-2,y-r*.2-2,x+r+2,y+r*.2+2],CEN,q<.4?3:q<.75?2:1,{fx:1,li:-1})}}
function burbujas(L,x,y,w,ph,n,se){for(var i=0;i<n;i++){var t=md(ph+hh(i,se,1),1),X=x+(hh(i,se,2)-.5)*w,r=(1.6+hh(i,se,3)*2.4)*sin(mn(1,t*1.2)*PI);if(r<.8)continue;L.ell(X,y-t*4,r+.6,r*.8+.6,HON,2,{fx:1,li:-1});L.ell(X,y-t*4,r,r*.8,CEN,2,{fx:1,li:-1});L.ell(X-r*.3,y-t*4-r*.3,r*.45,r*.35,CEN,4,{fx:1,li:-1})}}
/* géiser: cuatro chorros gruesos que laten a destiempo, vetas que suben y gotas que caen por los lados */
function geiser(L,x,y,h,g,ph,se){if(h<8)return;var o={fx:1,li:-1},E=["#0c4560","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],F=[[-1,.56],[1.05,.5],[-.36,.84],[.34,1]].map(function(q,i){var H=h*q[1]*(1+.1*sin((ph+i*.29)*TAU)),d=q[0]*g;return[x+d*.5,y+2,g*.62,x+d*.62,y-H*.45,g*.5,x+d*.9,y-H*.8,g*.42,x+d*1.5+sin((ph+i*.3)*TAU)*1.2,y-H,g*.34]});
 function pa(dr,t,dx,dy,k){F.forEach(function(p){L.tubo(p.map(function(v,i){return i%3===2?mx(.5,v*k+dr):v+(i%3?dy:dx)}),E,t,o)})}
 pa(1,0,0,0,1);pa(0,function(X,Y,A){var v=md(A.s-ph*22+ab(A.w)*3,11);return A.w<-.35?(v<4?3:2):A.w>.5?1:v<2.2?1:v>8?4:v>5.6?3:2},0,0,1);F.forEach(function(p){L.ell(p[9]-.8,p[10]-.8,g*.24,g*.22,E,4,o)});
 for(var i=0;i<7;i++){var t=md(ph+hh(i,se,4),1),s=hh(i,se,5)<.5?-1:1,X=x+s*(g*.8+t*(8+hh(i,se,6)*12)),Y=y-h*(.95-.1*s)-26*t*(1-t)+t*t*h*.75,r=1.2+hh(i,se,7)*1.4;L.ell(X,Y,r+.7,r*1.2+.7,E,0,o);L.ell(X,Y,r,r*1.2,E,2,o);L.pt(X-.5,Y-.7,E,4,{fx:1})}}
/* ── coletazo: Saúl avienta la esfera por arriba y la cola da la vuelta por el frente ── */
D3.atb=function(f,n,E,w){var K=[[-1,{}],
  [2,{s:{x:10,y:-4,k:-.04,yaw:.1,pit:.06,rol:-.06,ab:-.36,oj:-.2,le:[-1,0,0],en:.8},J:{H:[8,3],N:[8,4],P:[5,4],SR:[10,2],ER:[20,-16],WR:[30,-24],WL:[-8,12],EL:[-4,6],SL:[5,8],KL:[2,3],aR:1.2},esf:[44,2,0],cz:{a:.14,yw:0,cj:[-.2,-.8,.5,.6],bo:"plana",mx:-1,pe:[-3,1]},capa:{v:-.3,fj:-2}},"io"],
  [4,{s:{x:16,y:-10,k:-.06,yaw:-.02,pit:.04,rol:.06,ab:-.3,le:[-1,0,0],en:1},J:{H:[-4,8],N:[-1,7],P:[2,7],SR:[-4,3],ER:[-8,-12],WR:[-12,-4],SL:[2,10],WL:[4,18],EL:[4,10],KR:[-3,5],KL:[3,4],aR:-.6},esf:[-24,14,0],cz:{a:-.1,cj:[-.8,-.8,1,1],bo:"grito",mx:-1,pe:[4,-2]},capa:{v:.8,fj:-3}},"i"],
  [5,{s:{x:18,y:-13,k:-.06,yaw:-.02,pit:.02,rol:.1,ab:-.14,le:[-1,0,0],en:1},J:{H:[-10,14],N:[-5,11],P:[1,9],SR:[-9,9],ER:[-10,18],WR:[-14,40],SL:[-2,14],WL:[8,-8],EL:[4,4],KR:[-4,6],KL:[4,5],aR:.9,aL:.1},cz:{a:-.14,cj:[-.8,-.8,1,1],bo:"grito",mx:-1,pe:[5,-1]},capa:{v:1.5,fj:-5}},"o"],
  [7,{s:{x:16,y:-10,k:-.05,yaw:-.02,pit:.04,rol:.09,ab:-.2,le:[-.6,0,0],en:1},J:{H:[-9,14],N:[-5,11],P:[1,9],SR:[-9,9],ER:[-10,18],WR:[-14,38],SL:[-2,13],WL:[6,-4],EL:[4,4],KR:[-4,6],KL:[4,5],aR:.8,aL:.1},cz:{a:-.1,cj:[-.4,-.4,.6,.6],bo:"diente",mx:-1,pe:[-2,1]},capa:{v:1.1,fj:-3}}],
  [11.5,{},"io"]],d=claves(f,K),l=claves(f-1.2,K);E=suma(E,d);E.capa=suma(base3(w).capa,l.capa);
 var C={2:[[56,212,8.6],[50,152,8],[44,104,7.4],[56,64,6],[80,48,4]],3:[[56,212,9],[50,142,10],[68,94,10.4],[104,84,9],[132,104,6.6]],4:[[56,212,10],[56,140,11.6],[92,106,12.6],[134,128,12],[142,170,8.6]],5:[[56,212,10],[60,142,12],[102,116,13.8],[134,146,14],[126,182,12.6],[94,194,9.6]],6:[[56,212,10],[60,143,12],[101,118,13.8],[132,148,14],[122,185,12.6],[88,197,9.6]],7:[[56,212,10],[59,144,12],[98,120,13.2],[128,150,13.4],[120,184,12],[90,192,9]],8:[[56,212,9.4],[54,146,11],[82,116,11.6],[116,132,10.6],[126,168,7.8]],9:[[55,212,9],[46,148,9.4],[50,104,9],[76,80,7.6],[104,82,5.4]],10:[[54,212,8.8],[42,156,8],[28,114,7],[40,76,5.6],[62,60,4]]},G={3:1.2,4:1.45,5:1.7,6:1.72,7:1.6,8:1.3,9:1.1};
 E.cola=C[f]||E.cola;if(f===0)E.cola=mezcla(base3(w).cola,C[2],.35);if(f===1)E.cola=mezcla(base3(w).cola,C[2],.8);if(f===11)E.cola=mezcla(C[10],base3(0).cola,.7);
 if(G[f])E.colaFrente=G[f];E.cAp=f===4?.7:f===5||f===6?1.15:1;E.cCu=f===3?-.3:f===4?-.34:f>=8&&f<=9?.25:0;
 if(f>=5&&f<=8)E.sinEsf=1;if(f>8)E.esf[2]=[5,8,10][f-9];
 E.final=function(L){if(f===3)rafaga(L,96,120,6,60,96,4,CEN,3,-2.6,-.4);if(f===4){barrido(L,[70,58,2,110,48,7,152,76,12,172,122,15,168,170,9],CEN,{sb:1});esfera(L,34,120,10,w,0)}
  if(f===5){barrido(L,[150,96,4,176,140,10,170,190,14,128,222,16],CEN,{sb:1});esfera(L,40,186,11,w,0)}
  if(f>=5){var t=(f-5+.7)/6.4;salpica(L,46,222,38,58,t,12,8);if(f<8)[[14,150,4,-2.4],[86,150,3.4,-1.2],[20,190,5,2.8]].forEach(function(g,i){var u=f-5;goton(L,g[0]-u*4+(i===1?u*9:0),g[1]-u*9+u*u*6,g[2],g[3])})}
  if(f===5||f===6)[[2.6,30],[-2.8,34],[-2.2,30],[-.5,24]].forEach(function(q){chispa(L,54+cos(q[0])*40,210+sin(q[0])*22,q[0],q[1]*(f===5?1:.5),2,CEN)})};return E};
/* ── especial: se planta, abre la melena como sol y Saúl levanta el cenote entero ── */
var ALZA3={s:{y:27,x:2,yaw:.05,pit:-.1,rol:-.05,ab:-.06,le:[-1,0,0],br:1,en:1},ml:{l:.16,c:0},J:{H:[-3,3],N:[-3,2],P:[0,2],SR:[-2,-2],SL:[-2,-2],ER:[1,-24],WR:[19,-33],EL:[-1,-24],WL:[-27,-39],HR:[-1,2],HL:[1,2],KR:[-3,0],KL:[3,0],aR:.35,aL:-.9},esf:[50,-27,6],cz:{a:.1,yw:.3,par:-.3,mx:1,cj:[-.6,-.8,.8,.8],bo:"grito",pe:[0,2]},capa:{v:.75,ab:.5,fj:3,on:.06}};
D3.esp=function(f,n,E,w){var u=f<4?CUR.o((f+1)/4):f<9?1:1-CUR.io((f-8)/3.6),m=(f-4)/5,k=f>=4&&f<9?sin(m*TAU):0,k2=f>=4&&f<9?cos(m*TAU):0;E=suma(base3(0),mezcla({},ALZA3,u));E.w=f>=4&&f<9?m*TAU:w;
 E.s.y+=k*1.6;E.s.ab+=k2*.05;E.ml.l+=k*.03;E.ml.c+=k2*.04;E.esf[2]+=k*1.4;E.capa.v+=k2*.1;E.cz.pe=[k2*1.5,2-k];E.J.WR[1]+=k;E.J.WL[1]+=k;if(u>.25)E.corte=222;E.brinca=12;
 E.cola=E.cola.map(function(p,i){return[p[0]+k*i*.8-u*i*1.5,p[1]-u*i*2,p[2]]});E.cAp=1+u*.25;
 E.atras=function(L){if(u<.4)return;var q=f>=4&&f<9?m:f/5;[[24,62,8],[240,92,9],[66,40,6],[204,54,7]].forEach(function(g,i){geiser(L,g[0],212,(g[1]+sin((q+i*.27)*TAU)*9)*u,g[2],q+i*.2,i)})};
 E.frente=function(L,E,S,an){if(u<.5)return;var q=f>=4&&f<9?m:f/5,i;for(i=0;i<16;i++){var x=8+hh(i,5,1)*248,t=md(q*(1+i%2)+hh(i,5,2),1),y=-14+t*226,l=10+hh(i,5,3)*8;if(x>96&&x<176&&y<120)continue;L.poly([x,y-l,x+1.1,y,x-1.1,y],CEN,i%3?2:3,{fx:1,li:-1})}
  junta_(L,E.esf[0],E.esf[1],12,60,q*5,5,14);aroNeon(L,E.esf[0],E.esf[1],E.esf[2]*1.9+k*2,E.esf[2]*.6,.12,q*TAU,ORO,0)};return E};
D3.dash=function(f,n){var E=nado(f,n,{e:1.5,h:34,vi:.5,ab:.2,v:.35,br:1}),w=f/n*TAU;E.s.x-=8;E.s.y+=4;E.s.k+=.05;E.s.pit-=.05;E.J=suma(E.J,{H:[-6,9],N:[-3,8],P:[4,6],SR:[-3,8],SL:[-1,8],WR:[-4,10],WL:[4,-8],KR:[-3,4],KL:[4,4]});E.esf[1]+=9;E.cz=suma(E.cz,{bo:"grito",cj:[-.6,-.8,.6,.6],pe:[4,0]});
 E.corte=217;E.brinca=12;E.antes=function(L){for(var i=0;i<12;i++){var t=md(f/n*2+hh(i,3,1),1),y=[18,44,70,96,120,146,170,190,32,84,132,158][i]+hh(i,5,1)*6,l=54*(.6+hh(i,9,1)*.7),x=-50+t*340;L.poly([x,y-1.3,x+l,y,x,y+1.3],CEN,i%3?2:3,{fx:1})}};return E};
/* ── agotado: la cabeza flota en el agua, la melena se vence y Saúl se sienta a agarrar aire ── */
D3.tired=function(f,n,E,w){var b=sin(w),c=sin(w-1);E.s={x:134+c,y:172+b*2.2,k:1.02,yaw:-.4+c*.03,pit:.18+b*.03,rol:-.05+c*.03,D:165,ab:.2+mx(0,b)*.08,le:[.85,c*.4,-.55],oj:f===3||f===4?.05:.38+b*.08,mi:-.4,br:0};E.ml={x:0,y:3,l:.94,c:c*.03,ca:.5+b*.05};E.corte=219;E.brinca=3;
 E.cR=[[196,214,17],[216,200,18.5],[222,176+b,19],[208,150+b,19]];E.cL=[[82,213,12.6],[76,194+b,13],[56,180+c*1.4,13],[36,194+b,12.6],[28,213,12]];E.cola=[[56,212,8],[46,178+b,7.4],[32,160+b,6.4],[21,168+c*2,5],[21,184+c*2,3.6]];E.cAp=.62;E.cCu=-.1;E.pc=1;
 E.J={H:[-3+c*.6,-51+b*1.6],N:[0,-32+b*1.4],P:[3,-12],SR:[-12,-25+b*1.6],SL:[13,-25+b*1.6],ER:[-23,-14+b],WR:[-21,-1+b*.6],EL:[24,-15+b],WL:[27,-1+b*.6],HR:[-3,-9],KR:[-17,-20],AR:[-20,-3],HL:[8,-9],KL:[20,-20],AL:[23,-2],fR:.1,fL:.05,aR:1.5,aL:1.5,tw:-.1,cx:-2,mR:"floja",mL:"floja",eL:1};
 E.esf=[-46,-4+c*1.6,6.4];E.cz={a:-.12-b*.05,yw:-.15,par:f===3||f===4||f===5?1:.72,mx:0,cj:[.4,.6,-.9,-.9],bo:b>.1?"o":"plana",pe:[0,b*.8]};E.capa={la:40,v:.05+c*.03,ab:.45,fj:.4+c*.4,on:.05};
 E.final=function(L,E,S){burbujas(L,E.s.x-34,220,46,f/n,5,4);var a=E.s,t=md(f/n,1);[[-.15,0],[.35,.5]].forEach(function(q){var u=md(t+q[1],1),y=a.y-86+u*u*34;if(u<.8)L.ell(a.x+(q[0]<0?-16:22),y,1.3,1.8,CEN,3,{})})};return E};
D3.hit=function(f,n,E,w){var K=[{s:{x:14,y:-9,k:-.06,yaw:-.12,pit:-.12,rol:.2,ab:-.12,le:[-.5,0,.3],oj:-.8},ml:{l:.06,c:.22},cR:[[0,0],[3,0],[6,0],[4,-4]],cola:[[0,0],[3,0],[6,0],[10,2],[16,6]],J:{H:[11,6],N:[9,5],P:[3,5],SR:[8,6],SL:[9,3],ER:[2,-10],WR:[4,-16],EL:[4,-14],WL:[0,-26],KR:[3,3],KL:[3,3]},esf:[10,3,0],cz:{a:.26,yw:.2,par:.8,cj:[-.6,-1,1.2,1.2],bo:"diente",pe:[-5,3]},capa:{v:.7,ab:.3,fj:5}},null,null,null];
 var d=f===0?K[0]:f===1?mezcla({},K[0],.82):f===2?mezcla({},K[0],.25):{s:{x:-3,y:2},cz:{pe:[2,0]},capa:{v:-.1}};E=suma(base3(0),d);E.cz.par=f<2?1:f===2?.6:.2;
 E.final=function(L){if(f<2)[[20,120,3.6,2.6],[226,96,3,-.4],[44,178,3,2.2],[212,190,3.4,.6]].forEach(function(g){goton(L,g[0]-(g[0]<130?f*8:-f*8),g[1]+f*3,g[2]-f*.6,g[3])})};return E};
/* ── burla: Saúl se ríe con la mano en la cintura y la serpiente saca la lengua ── */
D3.burla=function(f,n,E,w){var g=ab(sin(w*2)),h=sin(w*2),e=f<2?f/2:f>9?(11.6-f)/2:1;e=cl(e,0,1);E=suma(E,mezcla({},{s:{y:3,yaw:.05,pit:-.05,rol:-.06,ab:-.12,le:[.12,0,.5]},J:{H:[2,3],N:[2,2],P:[-5,2],WL:[-32,24],EL:[1,18],SL:[-2,2],HR:[-4,2],HL:[-4,2],KR:[-3,1],KL:[-2,1],aL:2.4,WR:[-2,-3]},cz:{a:.2,par:.8,cj:[.6,.4,-.6,-.6],bo:"diente",yw:.1},capa:{v:-.2,ab:-.1,fj:-1}},e));E.J.mL=e>.5?"puno":"abierta";
 E.J.H[1]-=g*2.6*e;E.J.N[1]-=g*1.4*e;E.J.SR[1]-=g*1.8*e;E.J.SL[1]-=g*1.8*e;E.cz.a+=h*.06*e;E.cz.pe=[0,g*2];if(e>.5)E.cz.par=1;E.s.rol+=h*.05*e;E.s.y-=g*2.4*e;E.s.le=[1+.12*e,h*1.6*e+E.s.le[1]*(1-e),.5*e+g*.3*e];E.s.oj=1;if(f>3&&f<9)E.guino=1;E.esf[1]-=g*9*e;E.ml.l+=g*.05*e;E.ml.c+=h*.05*e;return E};
/* ── clavado: toma aire, se mete de cabeza, silencio, y revienta de regreso ── */
D3.buceo=function(f,n,E,w){var T=[[-5,0],[-8,0],[34,.3],[96,.75],[160,1],[190,1],[190,1],[150,.95],[34,.35],[-9,0],[-5,0],[0,0]][f],a=[{pit:-.12,ab:-.3},{pit:-.16,ab:-.42},{pit:.34,ab:-.5,rol:-.1},{pit:.42,ab:-.5,rol:-.12},{},{},{},{pit:-.1,ab:.05},{pit:-.12,ab:.16,k:.1,rol:.06},{pit:-.12,ab:.1,k:.05},{pit:0,ab:0},{}][f];
 E=suma(base3(f>9?0:w),{s:a});if(f<9)E.s.le=[0,0,0];if(f===0)E.J=suma(E.J,{H:[0,6],N:[0,5],P:[0,4],SR:[0,5],SL:[0,5]});if(f<4&&f>0){E.J=suma(E.J,{H:[0,12],N:[0,9],P:[2,8],SR:[0,9],SL:[0,9],WL:[-48,16],EL:[-10,6],WR:[-4,8],KR:[-3,5],KL:[3,5],aL:-2.6});E.cz.par=1;E.cz.bo="o";E.J.mL="puno"}
 if(f>=7&&f<=9){E.J=suma(E.J,{H:[0,10],N:[0,9],P:[0,8],SR:[0,8],SL:[0,8],WR:[0,2],WL:[0,-8],KR:[-2,2],KL:[2,2]});E.cz=suma(E.cz,{bo:"grito",cj:[-.6,-.6,.8,.8]});E.capa.v+=f===8?-.6:.5;E.s.br=1}
 hunde(E,T[0],T[1],f>=2&&f<=9?216:0);E.brinca=14;if(f>=4&&f<=6){E.sinS=0}if(f>=4&&f<=7){E.corte=0;E.oculta=f<7?1:0;if(f===7)E.corte=216}
 E.final=function(L){if(f===2||f===3)salpica(L,134,216,64,f===2?46:72,f===2?.2:.36,31,9);if(f===4)salpica(L,134,216,70,78,.6,31,9);if(f===5)salpica(L,134,216,74,70,.84,31,9);
  if(f>=4&&f<=7){ondas(L,132,214,112,f*.3);burbujas(L,132,214,f===7?90:60,f*.31,f===7?14:7,9)}
  if(f===6)L.ell(132,214,30,5,CEN,3,{fx:1,li:-1});if(f===7)salpica(L,134,216,60,60,.2,33,9);if(f===8){salpica(L,134,216,76,96,.4,33,10);salpica(L,134,222,84,44,.46,37,8)}if(f===9){salpica(L,134,216,84,92,.62,33,10);salpica(L,134,222,90,42,.68,37,8)}if(f===10)salpica(L,134,216,90,80,.84,33,10)};return E};
/*</F3D>*/
/*<F3E>*/
/* ── la pelota de hule: dura, pesada, con espiral de resina ── */
var HUL=["#1c0b14","#46211f","#733c26","#b86430","#ffb650"];
function pelotaH(L,x,y,r,ro,ap,an){ap=ap||1;an=an||0;var c=cos(an),s=sin(an);function loc(X,Y){var u=(X-x)*c+(Y-y)*s,v=-(X-x)*s+(Y-y)*c;return[u/(r*ap),v/(r*(2-ap))]}
 L.f(function(X,Y){var q=loc(X,Y);return q[0]*q[0]+q[1]*q[1]<=1},[x-r*1.6,y-r*1.6,x+r*1.6,y+r*1.6],HUL,function(X,Y){var a=(X-x)/r,b=(Y-y)/r,q=loc(X,Y),d=Math.hypot(q[0],q[1]),z=md((at(q[1],q[0])-ro+d*2.6)*3/TAU,1),li=-.55*a-.75*b;if(d<.86&&z<.2)return li>-.2?4:3;return li>.42?3:li>-.4?2:1},{});if(r>5)L.pts([x-r*.42,y-r*.5,x-r*.42+1,y-r*.5,x-r*.42,y-r*.5+1],HCR,4,{on:1})}
/* golpe seco: aro que se abre y astillas de luz */
function truena(L,x,y,r,t,R){R=R||HNA;for(var i=0;i<9;i++){var a=i/9*TAU+.3,l=r*(1-t*.5)*(i%2?1:.62);chispa(L,x+cos(a)*r*(.55+t*.6),y+sin(a)*r*(.5+t*.5),a,l,2.1*(1-t*.5),R)}L.f(function(X,Y){var d=Math.hypot(X-x,(Y-y)*1.1),q=r*(.7+t);return ab(d-q)<1.3*(1-t*.5)},[x-r*2,y-r*2,x+r*2,y+r*2],R,4,{fx:1,li:-1})}
/* cadera: la lanza con la mano, la espera de lado, truena con la cadera (cuadro 6) y se queda presumiendo */
D3.pelota=function(f,n,E,w){var K=[[-1,{}],[2,{J:{WL:[-24,-16],EL:[-6,-6],P:[4,3],H:[4,2],N:[4,2],KL:[2,1],WR:[4,10],ER:[2,6],HR:[3,3],HL:[3,3],aL:-1.1},cz:{a:.08,mx:-1,yw:-.1,par:-.2,cj:[.8,.6,0,0]},esf:[2,10,-2],capa:{v:.2}},"o"],
  [5,{s:{x:5,y:3,rol:.05},J:{WL:[-2,2],EL:[2,-2],SL:[8,4],P:[12,6],H:[-4,8],N:[4,5],SR:[2,2],HR:[10,5],HL:[11,5],KL:[8,2],KR:[6,2],WR:[2,10],ER:[0,6]},cz:{a:-.14,mx:-1,yw:-.2,par:-.1,cj:[0,0,.3,.3],bo:"plana",pe:[-2,0]},esf:[0,10,-2],capa:{v:-.3,fj:2}},"io"],
  [6,{s:{x:-9,y:-3,rol:-.07,yaw:-.04},J:{WL:[14,-20],EL:[10,-12],SL:[10,2],P:[-14,1],H:[10,4],N:[7,3],SR:[8,0],HR:[-12,2],HL:[-11,2],KL:[-10,0],KR:[-9,0],WR:[14,10],ER:[10,8]},cz:{a:.24,mx:-1,yw:-.3,par:-.4,cj:[-.4,-.6,.8,.8],bo:"grito",pe:[5,-1]},esf:[12,10,-2],capa:{v:.9,fj:-6}},"i"],
  [7,{s:{x:-8,y:-2,rol:-.06,yaw:-.04},J:{WL:[12,-18],EL:[8,-10],SL:[8,2],P:[-13,1],H:[9,4],N:[6,3],SR:[7,0],HR:[-11,2],HL:[-10,2],KL:[-9,0],KR:[-8,0],WR:[12,8],ER:[8,6]},cz:{a:.2,mx:-1,yw:-.3,par:-.2,bo:"diente",pe:[2,1]},esf:[10,8,-2],capa:{v:.7,fj:-4}}],
  [11.5,{},"io"]],d=claves(f,K),l=claves(f-1.2,K);E=suma(E,d);E.capa=suma(base3(w).capa,l.capa);if(f>7)E.cz.bo="diente";
 var B=[[30,-82],[14,-101],[-14,-102],[-33,-95],[-39,-78],[-35,-55],[-27,-34],[-72,-50],[-124,-62]][f];
 E.frente=function(L,E,S,an){if(!B)return;var x=an[0]+B[0],y=mx(10,an[1]+B[1]);if(f===6){pelotaH(L,x-3,y,9,f*.9,.72,0);truena(L,x+2,y,15,0)}else{if(f>6)L.tubo([x+44,y+12,.6,x+22,y+6,3,x+4,y+1,6],HNA,function(X,Y,A){return A.w<0?3:2},{fx:1,li:-1});pelotaH(L,x,y,9,f*.9,f===7?1.24:f===5?1.06:1,f===7?.2:1.4)}if(f===7)truena(L,an[0]-24,an[1]-34,13,.7)};return E};
/* marquesita con calma; la serpiente se saborea y pide */
D3.come=function(f,n,E,w){var t=[.2,.75,1,1,.55,.2,0,0,0,.05][f],mas=f>3&&f<9?(f%2?1:0):0;E=suma(E,{s:{yaw:.06,pit:-.1,rol:-.05,ab:-.2-(f>4&&f<8?.08:0),mi:-.5},J:{SL:[1,1],EL:[-2,18],WL:[-19-t*4,17-t*5],H:[0,t*1.2],aL:-2.2,mL:"agarra"},cz:{a:.04+t*.06,yw:.2,par:f>=2&&f<=5?.8:.2,mx:f>5?1:0,cj:[.4+mas*.4,.4+mas*.4,-.2,-.2],bo:f===1?"o":f===2||f===3?"o":mas?"plana":"sonrisa"},capa:{v:.05,ab:-.25}});E.J.mL="agarra";E.J.H[1]+=mas;E.bzF=1;
 E.s.le=[.62+.3*ab(sin(w)),sin(w*2)*1.2,.55+.35*sin(w)];E.trasMano=function(L,J){marquesita(L,J.WL[0]-4,J.WL[1]-5,-.78-t*.14)};
 E.frente=function(L,E,S,an){if(f>=3&&f<=6)[[0,0],[5,3],[-4,5]].forEach(function(q,i){var u=f-3+i*.3;L.rec(rd(an[0]+2+q[0]),rd(an[1]-62+u*6+q[1]+u*u),2,1,HNA,i%2?3:4,{fx:1,li:-1})})};return E};
/* ── transformación: la consola se hunde, silencio, dos ojos bajo el agua… y sale la serpiente ── */
D3.entra=function(f,n,E,w){var T=[0,0,0,0,0,0,0,132,44,-7,-9,-6,-2,0][f],Q=[1,1,1,1,1,1,1,.8,.3,0,0,0,0,0][f],a=[0,0,0,0,0,0,0,{pit:-.1,ab:.05,en:1},{pit:-.12,ab:.16,k:.12,rol:.06,yaw:.1,en:1},{pit:-.16,ab:.14,k:.16,yaw:.12,rol:-.04,en:1,D:-14},{pit:-.14,ab:.1,k:.13,yaw:.1,rol:-.05,en:1,D:-10},{pit:-.02,ab:-.16,k:.04,yaw:.02,en:.4},{pit:.02,ab:-.06},{}][f]||{};
 E=suma(base3(f>=12?0:f>8?0:w),{s:a});if(f<12)E.s.le=[0,0,0];if(f===9||f===10){E.J=suma(E.J,{H:[0,14],N:[0,12],P:[2,10],SR:[0,11],SL:[0,11],WR:[-2,-2],WL:[2,-14],ER:[0,4],EL:[2,-2],KR:[-4,5],KL:[4,5]});E.capa.v+=f===9?.9:.6;E.cz=suma(E.cz,{bo:"grito",par:-.4,cj:[-.6,-.8,.8,.8],pe:[2,3]});E.esf[1]+=8;E.ml.l+=.1}if(f===8){E.J=suma(E.J,{H:[0,10],N:[0,9],P:[1,8],SR:[0,8],SL:[0,8],KR:[-3,4],KL:[3,4]});E.cz.par=1;E.capa.v-=.5}if(f===11){E.J=suma(E.J,{H:[0,5],N:[0,5],P:[0,4],SR:[0,5],SL:[0,5]});E.capa.v-=.25;E.cz.bo="diente"}
 hunde(E,T,Q,f>=7&&f<=11?216:0);E.brinca=14;E.oculta=f<7?1:0;if(f<7)E.agua=0;
 E.antes=function(L){if(f<2)E.pozo=[.45,.8][f]};
 E.final=function(L){if(f<5){var P=fase2("tele",[5,6,7,4,5][f],8),dy=[4,16,44,92,150][f],q,x,y,i,k,s=tiembla(f,2.4);for(y=0;y<216;y++)for(x=0;x<264;x++){i=(y-dy)*264+x-s[0];k=y*264+x;if(y-dy<0||x-s[0]<0||x-s[0]>=264||!P.r[i])continue;L.r[k]=P.r[i];L.t[k]=P.t[i];L.l[k]=P.l[i];L.k[k]=P.k[i]}
   espuma(L,132,215,[70,84,92,96,80][f],f*2,5,14,.09)}
  if(f>=1&&f<=5){var t=[0,.1,.26,.44,.66,.88][f];salpica(L,132,216,92,96,t,41,9);salpica(L,72,216,40,64,mx(.02,t-.08),42,6);salpica(L,196,216,40,72,mx(.02,t-.05),43,6)}
  if(f>=5&&f<=7){ondas(L,132,214,110,f*.27);burbujas(L,132,214,f===6?120:70,f*.37,f===6?16:9,9)}
  if(f===5||f===6){var g=f===5?.5:1;[[102,1],[158,-1]].forEach(function(e){var x=e[0],d=e[1];L.cur([x-22*d*g,206-5*g,x-4*d,208-2*g,x+20*d*g,215+3*g,x+2*d,216+5*g,x-14*d*g,212+2*g],CEN,2,{fx:1,li:-1});L.cur([x-17*d*g,207.4-3.4*g,x-3*d,210-2*g,x+14*d*g,214.6+2*g,x+1*d,214.6+3*g,x-11*d*g,211.4+1.4*g],CEN,f===5?3:4,{fx:1,li:-1});if(f===6)L.ell(x,212,2.2,4.2,FAU,0,{fx:1,li:-1})})}
  if(f===7){salpica(L,134,216,74,100,.2,33,9);rafaga(L,134,210,11,70,190,6,CEN,3,-3,-.14)}if(f===8){salpica(L,134,216,88,118,.4,33,10);salpica(L,134,222,96,52,.46,37,9);rafaga(L,134,190,11,110,210,7,CEN,3,-3,-.14)}if(f===9){salpica(L,134,216,96,112,.6,33,10);salpica(L,134,222,100,50,.66,37,9);[[24,60,5,-2.6],[236,40,6,-.5],[214,150,5,.4],[14,150,5,2.7]].forEach(function(g){goton(L,g[0],g[1],g[2],g[3])})}if(f===10){salpica(L,134,216,100,92,.78,33,10);salpica(L,134,222,102,40,.8,37,9);[[10,96,4,-2.8],[250,80,5,-.2],[232,190,4,.6]].forEach(function(g){goton(L,g[0],g[1],g[2],g[3])})}if(f===11)salpica(L,134,216,108,70,.92,33,10)};return E};
/* ── derrota: se va hundiendo con calma y acaba de cocodrilo; Saúl sigue arriba, sentado, con su marquesita ── */
var SENTADO={H:[-3,-52],N:[0,-33],P:[3,-13],SR:[-12,-26],SL:[13,-26],ER:[-24,-14],WR:[-21,-1],EL:[25,-20],WL:[17,-30],HR:[-3,-10],KR:[-17,-21],AR:[-20,-4],HL:[8,-10],KL:[20,-20],AL:[23,-3],fR:.1,fL:.05,aR:1.5,aL:-1.9,tw:-.1,cx:-2,mR:"floja",mL:"agarra",eL:-1};
D3.ko=function(f,n,E,w){var y=[-6,-4,2,10,20,31,41,47,44,45,44,44][f],q=[0,.03,.08,.16,.26,.36,.44,.5,.5,.5,.5,.5][f],fin_=f>=8,sen=f>=6?1:f<3?0:(f-2)/4,b0=base3(0);E=b0;E.w=f<11?w:0;
 E.s=suma(E.s,{yaw:-.04-sen*.06,pit:[-.16,-.06,.04,.08,.1,.1,.08,.02,0,0,0,0][f],rol:[.2,-.12,.1,-.08,.06,-.04,0,0,0,0,0,0][f],ab:[-.1,-.2,-.3,-.36,-.42,-.46,-.5,-.52,-.52,-.52,-.52,-.52][f],mi:fin_?-.8:0});E.s.le=f<3?[.6,f,.2]:[0,0,0];E.s.oj=[.1,.9,.3,.7,.3,.5,.3,.05,.6,.6,.05,.62][f];
 E.J=mezcla(E.J,SENTADO,CUR.io(sen));E.J.mR=sen>.4?"floja":"abierta";E.J.mL=sen>.6?"agarra":"abierta";E.ml.ca=.55*CUR.io(mn(1,f/7));E.cz={a:[.24,-.16,.14,-.08,.04,0,0,-.1,-.08,-.06,-.08,-.08][f],yw:fin_?.2:-.1,par:[1,.1,.6,.1,.4,.5,1,1,.5,.4,1,.42][f],mx:fin_?0:-1,cj:f<3?[.8,.8,-.8,-.8]:[.5,.7,-.5,-.5],bo:f<3?"o":f<7?"plana":f===9?"o":"sonrisa",pe:[[5,3],[-4,0],[3,0],[-2,0],[1,-2],[0,-3],[0,-4],[0,3],[0,-1],[0,0],[0,0],[0,0]][f]};
 if(f>=4)E.sinEsf=1;else E.esf=[E.esf[0]+f*2,E.esf[1]+f*f*7,11-f*2];E.capa=suma(E.capa,{v:[.6,-.3,.1,0,0,0,0,0,0,0,0,0][f],la:-8*sen,ab:-.3*sen});hunde(E,y,q,f>=2?214:0);E.brinca=f<8?10:4;E.cola=null;if(f<8)E.cola=[[54,212+q*170,8.6],[42,160+q*178,7.6],[25,120+q*178,6.6],[29,84+q*178,5.2],[43,62+q*178,3.6]];
 if(sen>.8)E.trasMano=function(L,J){marquesita(L,J.WL[0]+(f===9?-1:0),J.WL[1]-6+(f===9?-2:0),f===9?-.72:.16)};
 E.fondo=function(L){if(f>=5)ondas(L,130,213,118,f===11?.3:f*.21)};
 E.final=function(L){if(f===3)salpica(L,40,214,24,40,.4,7,5);if(f===7){salpica(L,40,215,30,50,.4,13,6);salpica(L,222,215,30,58,.4,14,6)}if(f===8){salpica(L,36,215,34,46,.74,13,6);salpica(L,226,215,34,50,.74,14,6);[[118,60],[146,52],[160,78]].forEach(function(g){L.ell(g[0],g[1],1.6,2.2,CEN,3,{})})}if(f>=6)burbujas(L,84,218,40,f===11?.55:f*.23,6,4)};return E};
/*</F3E>*/
/*<F2C>*/
/* ── fase 2: lo demás ── */
/* ondas de sonido que salen de la consola */
function sonido(L,x,y,m,n,r0,r1){for(var i=0;i<n;i++){var t=md(m+i/n,1),r=mz(r0,r1,t);L.f(function(X,Y){var a=(X-x)/r,b=(Y-y)/(r*.36),d=sq(a*a+b*b);return ab(d-1)<(1.7-t*1.1)/(r*.36)*(.35+.65*ab(b/d))+.004},[x-r-2,y-r*.4-2,x+r+2,y+r*.4+2],i%2?NEO:CEN,t<.4?3:t<.75?2:1,{fx:1,li:-1,sb:1})}}
/* ── cachetada de piedra: la otra mano se abre y barre el frente ── */
D2.atb=function(f,n,E,w){var K=[[-1,{}],
 [2,{v:-3,co:[2,1],J:{H:[8,3],N:[7,3],P:[3,4],SL:[7,1],EL:[4,-22],WL:[22,-48],SR:[6,4],ER:[2,6],WR:[6,14],KR:[2,3],KL:[3,3],aL:-2.4,mL:"abierta"},cz:{a:.16,yw:.2,par:-.3,mx:-1,cj:[-.2,-1.6,.5,.7],bo:"plana",pe:[-3,1]},mi:{x:-2,y:12,k:-.1,cur:.4},md:{x:0,y:-50,k:.02,a:.42,t:"abierta",cur:-.4}},"io"],
 [3,{v:2,co:[0,1],J:{H:[-2,4],N:[0,4],P:[2,4],SL:[0,3],EL:[-2,-10],WL:[-6,-24],SR:[-2,3],ER:[6,2],WR:[4,18],KR:[-1,3],KL:[3,3],aL:-3.6,mL:"abierta"},cz:{a:0,yw:-.2,par:-.5,mx:-1,cj:[-.6,-1.6,1,1],bo:"grito",pe:[3,-1]},mi:{x:-4,y:20,k:-.14,cur:.6},md:{x:-6,y:-6,k:.42,a:-.7,t:"abierta",cur:-.5}},"i"],
 [4,{v:7,co:[-2,2],J:{H:[-9,6],N:[-5,5],P:[0,5],SL:[-6,5],EL:[-22,2],WL:[-52,-14],SR:[-6,5],ER:[12,4],WR:[8,22],KR:[-2,3],KL:[4,3],aL:-3.1,mL:"abierta"},cz:{a:-.1,yw:-.4,par:-.5,mx:-1,cj:[-.8,-1.8,1,1],bo:"grito",pe:[5,-1]},mi:{x:-6,y:24,k:-.2,cur:.6},md:{x:-66,y:26,k:.72,a:-1.25,t:"abierta",cur:-.4}},"l"],
 [5,{v:9,co:[-3,2],J:{H:[-13,8],N:[-8,7],P:[-1,6],SL:[-10,7],EL:[-32,10],WL:[-64,4],SR:[-8,6],ER:[14,4],WR:[8,22],KR:[-3,3],KL:[4,3],aL:-3.4,mL:"abierta"},cz:{a:-.14,yw:-.4,par:-.5,mx:-1,cj:[-.8,-1.8,1,1],bo:"grito",pe:[4,2]},mi:{x:-6,y:24,k:-.24,cur:.6},md:{x:-106,y:32,k:.74,a:-1.72,t:"abierta",cur:.1}},"o"],
 [6,{v:7,co:[-2,1],J:{H:[-13,8],N:[-8,7],P:[-1,6],SL:[-10,7],EL:[-32,11],WL:[-64,7],SR:[-8,6],ER:[14,4],WR:[8,22],KR:[-3,3],KL:[4,3],aL:-3.5,mL:"abierta"},cz:{a:-.14,yw:-.4,par:-.4,mx:-1,cj:[-.6,-1.6,1,1],bo:"grito",pe:[1,3]},mi:{x:-6,y:22,k:-.24,cur:.6},md:{x:-110,y:33,k:.72,a:-1.8,t:"abierta",cur:.35}}],
 [8,{v:3,J:{H:[-6,3],N:[-4,3],P:[0,3],SL:[-5,3],EL:[-14,0],WL:[-36,-4],SR:[-4,3],ER:[6,2],WR:[4,10],aL:-2.6,mL:"abierta"},cz:{a:-.04,yw:-.2,bo:"diente",mx:-1,pe:[-2,1]},mi:{x:-2,y:12,k:-.1,cur:.3},md:{x:-46,y:10,k:.34,a:-1,t:"abierta",cur:.4}},"io"],
 [11.5,{},"io"]],d=claves(f,K),l=claves(f-1,K);E=suma(E,d);E.v=base2(w).v+(l.v||0);E.md.es=-1;E.pd=f>2&&f<9?0:1;E.mdF=f>=3&&f<=9;
 E.medio=function(L){if(f===4)barrido(L,[228,96,3,216,140,16,186,172,28,150,178,26],NEO,{sb:0});if(f===5)barrido(L,[214,150,4,186,184,18,150,196,28,110,194,24],NEO,{sb:0})};
 E.despues=function(L){if(f===5||f===6)[[2.5,44],[2.9,56],[3.5,44],[-2.5,34],[2.1,30]].forEach(function(q){chispa(L,38+cos(q[0])*16,178+sin(q[0])*22,q[0],q[1]*(f===5?1:.55),2.2,NEO)});
  if(f>=4&&f<=8){var u=f-4;polvo(L,[[190,226,3,172,222,7,150,226,4],[176,227,3,150,221,8,120,226,5],[150,228,3,122,222,8,92,227,5],[126,229,2,98,224,6,72,228,4],[104,229,1.4,82,226,3.6,60,229,2]][u],u+3)}};return E};
/* ── especial: sube el volumen. Las manos marcan el compás y la consola avienta anillos de sonido ── */
var DROP={v:4,co:[0,-7],J:{H:[2,0],N:[2,0],P:[-2,1],SR:[2,-1],ER:[-6,-24],WR:[8,-46],SL:[2,1],EL:[4,2],WL:[2,-14],HR:[-2,1],HL:[-2,1],aR:.05,aL:.9,mL:"abierta"},cz:{a:.16,yw:.1,par:-.3,cj:[-.6,-1.8,.6,.8],bo:"diente",mx:0,pe:[0,1]},mi:{x:12,y:16,k:0,a:-.1,cur:-.4},md:{x:-6,y:-30,k:.1,a:.1,t:"abierta",cur:-.4}};
D2.esp=function(f,n,E,w){var u=f<4?CUR.o((f+1)/4):f<9?1:1-CUR.io((f-8)/3.6),lp=f>=4&&f<9,m=lp?(f-4)/5:0,k=lp?sin(m*TAU):0,c=lp?cos(m*TAU):0;E=suma(base2(lp?m*TAU:w),mezcla({},DROP,u));E.md.es=-1;
 E.co[1]+=c*2*u;E.J.H[1]+=ab(k)*3*u;E.J.H[0]+=k*2*u;E.cz.a+=k*.07*u;E.J.WR[1]-=c*3*u;E.J.P[0]+=k*2.6*u;E.mi.y-=c*9*u;E.md.y+=c*9*u;E.mi.a+=k*.1*u;E.md.a+=k*.1*u;E.mi.k+=c*.05*u;E.md.k-=c*.05*u;E.late=lp?mx(0,c):u;E.eqx=u*4;E.pd=0;
 E.antes=function(L){if(u<.3)return;var q=lp?m:f/5;sonido(L,130,196,q,4,60,132)};
 E.despues=function(L){if(u<.4)return;var q=lp?m:f/5,i;/* glifos de luz que orbitan */for(i=0;i<6;i++){var a=(i/6+q/6)*TAU,x=130+cos(a)*104,y=64+sin(a)*26-(1-u)*20,s=sin(a);if(s<-.1&&x>70&&x<190)continue;var R=i%2?NEO:CEN,G=glifo(i*2+1,0,0,0).slice(1).map(function(p){return typeof p[0]==="number"?p.slice(1):p});G.forEach(function(p){L.f(function(X,Y){return dens(p,(X-x)*1.5+11,(Y-y)*1.5+8)!=null},[x-9,y-7,x+9,y+7],R,s>0?3:2,{fx:1,li:-1,sb:s<0?1:0})})}
  rayo(L,E.J.WR[0]+4,E.J.WR[1]-12,E.J.WR[0]+4+k*8,1,rd(q*5)+2,7,CEN)};return E};
D2.dash=function(f,n){var E=vuela(f,n,{lad:-.05,vel:3,ray:9,la:60,g:.5});E.J=suma(E.J,{H:[-5,5],N:[-3,5],P:[2,4],SR:[-3,5],SL:[-2,5],ER:[-6,2],WR:[-8,8],WL:[10,-4],EL:[4,0]});E.cz=suma(E.cz,{bo:"grito",pe:[3,0]});E.mi=suma(E.mi,{x:24,y:44,k:.1,a:-.1,t:"puno",fx:44,fy:26});E.mi.t="puno";E.mi.a=.1;E.md.x-=8;E.md.k-=.06;
 E.medio=function(L){for(var i=0;i<4;i++){var y=E.mi.y-34+i*18,x=E.mi.x+20,l=120+hh(i,f,3)*40;L.poly([x,y-4,x+l,y-1+i,x,y+4],i%2?CEN:PIE,i%2?2:4,{fx:1,sb:1})}};return E};
/* ── agotado: la consola se posa, las manos se caen y Saúl se sienta en la orilla ── */
D2.tired=function(f,n,E,w){var b=sin(w),c=sin(w-1);E.v=2+c*.6;E.co=[0,5];E.late=0;E.eq0=1;E.lev=0;
 E.J=suma(E.J,{H:[8,36+b*1.6],N:[6,34+b*1.4],P:[-4,30],SR:[4,34+b*1.5],SL:[8,34+b*1.5],ER:[4,38+b],WR:[8,66],EL:[-2,40+b],WL:[0,16+b*.5],HR:[-2,29],KR:[-6,13],AR:[-2,26],HL:[-2,29],KL:[2,13],AL:[8,26],fR:.05,fL:-.05,aR:1.4,aL:1.7,mR:"floja",mL:"floja"});
 E.cz={a:-.2-b*.04,yw:-.1,par:f===4||f===5?1:.78,mx:0,cj:[.4,.6,-.8,-.8],bo:b>.2?"o":"plana",vis:1,aud:"puestos",pe:[-1,b]};
 E.mi={x:80,y:196+b*1.2,k:.92,a:-1.42+b*.02,cur:1.1+b*.12,t:"abierta",lz:b>.3?1:0};E.md={x:216,y:186,k:.84,a:.24,fx:22,fy:-26,t:"puno",lz:0,cur:0};E.ar=0;E.pd=0;
 E.despues=function(L){[[0,-14],[.5,16]].forEach(function(q){var u=md(f/n+q[0],1),y=E.J.H[1]-8+u*u*30;if(u<.8)L.ell(E.J.H[0]+q[1],y,1.2,1.7,CEN,3,{})});var t=md(f/n*2,1);L.pts([92,156-t*10,93,155-t*10,170+t*3,150-t*12],NEO,3,{fx:1})};return E};
D2.hit=function(f,n,E,w){var K={v:-5,co:[3,-3],J:{H:[12,3],N:[9,3],P:[4,3],SR:[9,4],SL:[9,1],ER:[2,-14],WR:[-4,-20],EL:[8,-20],WL:[22,-50],aR:-.2,aL:-3.4,mL:"abierta"},cz:{a:.28,yw:.2,par:.8,cj:[-.4,-1.6,1.2,1.2],bo:"diente",pe:[-6,3]},mi:{x:8,y:-14,k:-.06,a:.3,cur:-.6},md:{x:3,y:-14,k:-.06,a:.16}};
 E=suma(base2(0),f===0?K:f===1?mezcla({},K,.8):f===2?mezcla({},K,.25):{v:3,cz:{pe:[3,-1]},J:{H:[-2,1]}});if(f===3)E.cz.par=.4;if(f<3)E.lad=[.07,.05,.02][f];
 E.despues=function(L){if(f<2)cascote(L,[[60-f*8,140-f*4,3,1],[196+f*8,120-f*6,3.4,2],[150+f*4,176-f*10,2.6,3],[100-f*5,178-f*8,2.4,4]])};return E};
/* ── burla: se dobla de risa, la mano grande dice adiós y la otra tamborilea ── */
D2.burla=function(f,n,E,w){var e=cl(f<2?(f+1)/3:f>9?(12-f)/3:1,0,1),g=ab(sin(w*2)),h=sin(w*2),h3=sin(w*3);E=suma(E,mezcla({},{J:{H:[-3,6],N:[-2,5],P:[2,4],SR:[-2,5],ER:[4,8],WR:[18,30],SL:[-2,5],EL:[0,2],WL:[-14,-8],HR:[1,3],HL:[1,3],KR:[-1,2],KL:[2,2],aR:.3,aL:2.8,mL:"abierta"},cz:{a:.16,par:.9,cj:[.6,.4,-.6,-.6],bo:"diente"},mi:{x:-1,y:-8,k:-.12,cur:-.6},md:{x:-2,y:4}},e));if(e>.5)E.J.mL="abierta";
 E.J.H[1]-=g*3*e;E.J.N[1]-=g*1.6*e;E.J.SR[1]-=g*1.6*e;E.J.SL[1]-=g*1.6*e;E.cz.a+=h*.07*e;E.cz.pe=[2*(1-e),g*2.4*e];if(e>.6)E.cz.par=1;E.mi.a+=h3*.22*e;E.mi.x+=h3*3*e;E.md.y-=ab(h3)*7*e;E.md.a+=h3*.05*e;E.v+=h*2*e;return E};
/* ── pelota: arriba de la consola, con la cadera ── */
D2.pelota=function(f,n,E,w){var K=[[-1,{}],[2,{J:{WL:[4,-40],EL:[4,-12],P:[4,2],H:[4,1],N:[4,1],WR:[-4,8],ER:[-2,4],aL:-2.9,mL:"abierta",HR:[3,2],HL:[3,2]},cz:{a:.1,yw:-.1,mx:-1,par:-.3,cj:[.6,0,0,0]},mi:{x:-2,y:18,k:-.08,cur:.3},md:{x:4,y:8}},"o"],
  [5,{v:-3,co:[0,2],J:{WL:[12,-24],EL:[8,-8],SL:[7,3],P:[11,5],H:[-5,6],N:[2,4],SR:[-2,3],HR:[9,4],HL:[9,4],KL:[8,2],KR:[5,2],WR:[-10,14],ER:[-8,4],aL:-2,mL:"abierta"},cz:{a:-.16,yw:-.3,mx:-1,par:-.2,cj:[0,-1,.4,.4],bo:"plana",pe:[-2,1]},mi:{x:-4,y:26,k:-.1,cur:.5},md:{x:6,y:12}},"io"],
  [6,{v:12,co:[-3,-1],J:{WL:[24,-42],EL:[14,-16],SL:[10,1],P:[-13,0],H:[10,3],N:[7,2],SR:[8,0],HR:[-12,1],HL:[-10,1],KL:[-8,0],KR:[-10,0],WR:[10,-8],ER:[6,-8],aL:-1.2,mL:"abierta"},cz:{a:.26,yw:-.3,mx:-1,par:-.5,cj:[-.4,-1.6,.8,.8],bo:"grito",pe:[6,-1]},mi:{x:4,y:-4,k:-.04,a:-.1,cur:-.3},md:{x:4,y:-8}},"i"],
  [7,{v:9,co:[-2,0],J:{WL:[22,-38],EL:[12,-14],SL:[8,1],P:[-12,0],H:[9,3],N:[6,2],SR:[7,0],HR:[-11,1],HL:[-9,1],KL:[-7,0],KR:[-9,0],WR:[8,-6],ER:[5,-6],aL:-1.2,mL:"abierta"},cz:{a:.22,yw:-.3,mx:-1,par:-.3,bo:"diente",pe:[2,2]},mi:{x:4,y:-3,k:-.03,cur:-.3},md:{x:3,y:-6}}],
  [11.5,{},"io"]],d=claves(f,K),l=claves(f-1,K);E=suma(E,d);E.v=base2(w).v+(l.v||0);if(f>7)E.cz.bo="diente";
 var B=[[160,76],[146,44],[118,26],[96,34],[88,58],[92,90],[104,116],[52,100],[6,88]][f];E.despues=function(L){if(!B)return;var x=B[0],y=B[1];if(f===6){pelotaH(L,x-3,y,9.4,f*.9,.72,0);truena(L,x+2,y,16,0)}else{if(f>6)L.tubo([x+46,y+12,.6,x+22,y+6,3,x+4,y+1,6],HNA,function(X,Y,A){return A.w<0?3:2},{fx:1,li:-1});pelotaH(L,x,y,9.4,f*.9,f===7?1.24:f===5?1.06:1,f===7?.2:1.4)}if(f===7)truena(L,107,116,13,.7)};return E};
/* ── marquesita entre ronda y ronda; la mano grande le hace de charola ── */
D2.come=function(f,n,E,w){var t=[.2,.75,1,1,.55,.2,0,0,0,.05][f],mas=f>3&&f<9?(f%2?1:0):0;E=suma(E,{v:-1,J:{EL:[-2,8],WL:[-23-t*4,-20-t*4],aL:-2.3,H:[2,t]},cz:{a:.1+t*.05,yw:.2,par:f>=2&&f<=5?.65:.1,mx:f>5?-1:0,cj:[.4+mas*.4,.2+mas*.4,-.5,-.1],bo:f>0&&f<4?"o":mas?"plana":"sonrisa"},mi:{x:4,y:14,k:-.08,cur:.5}});E.J.mL="agarra";E.J.H[1]+=mas;E.bzF=1;E.ar=0;E.trasMano=function(L,J){marquesita(L,J.WL[0]-4,J.WL[1]-5,-.8-t*.14)};
 E.despues=function(L){if(f>=3&&f<=6)[[0,0],[5,3],[-4,5]].forEach(function(q,i){var u=f-3+i*.3;L.rec(rd(122+q[0]),rd(82+u*6+q[1]+u*u),2,1,HNA,i%2?3:4,{fx:1,li:-1})})};return E};
/* destello picudo: estrella irregular en tres planos */
function destello(L,x,y,rx,ry,n,se,R){[[1,2],[.72,3],[.42,4]].forEach(function(q){var p=[];for(var i=0;i<n*2;i++){var a=i/(n*2)*TAU+.1,k=(i%2?.36:.7+hh(i,se,1)*.5)*q[0];p.push(x+cos(a)*rx*k,y+sin(a)*ry*k)}L.poly(p,R,q[1],{fx:1,li:-1})})}
/* bloque suelto girado: el mismo labrado, otra vez dibujado en cada cuadro */
function bloqueS(L,x,y,s,a,se,t){return bloque(L,mv([-s*.62,-s,s*.62,-s,s,-s*.6,s,s*.6,s*.62,s,-s*.62,s,-s,s*.6,-s,-s*.6],x,y,a,1,.86),{bv:mx(1.4,s*.2),t:t==null?3:t,se:se,li:0,so:[1,2,1]})}
/* pedazos de una mano: de su lugar en la palma al montón del piso (u de 0 a 1) */
function desarma(L,x,y,k,gx,gy,u,se,es){var P=[[0,2,17],[-26,-22,7],[-31,-42,6.4],[-11,-30,8],[-13,-56,7],[6,-32,8],[4,-62,7],[21,-27,7.6],[25,-52,6.8],[34,6,8],[0,28,13]],Q=[[0,-9,17],[-30,-5,7],[-19,-16,6.4],[-40,-4,8],[24,-5,7],[17,-19,8],[36,-4,7],[-8,-25,7.6],[44,-3,6.8],[-24,-6,8],[8,-6,13]],R=P.map(function(p,i){var t=cl(u*1.35-hh(i,se,1)*.35,0,1),q=Q[i],X=mz(x+p[0]*k*es,gx+q[0]*k,t),Y=mz(y+p[1]*k,gy+q[1]*k,t*t);return[X,Y,p[2]*k,(hh(i,se,2)-.5)*3.4*t,i]});R.sort(function(a,b){return a[1]-b[1]}).forEach(function(r){bloqueS(L,r[0],r[1],r[2],r[3],se+r[4],3)})}
/* ── transformación desde la hamaca: las estelas truenan, los bloques se vuelven manos y la consola sube del piso ── */
D2.entra=function(f,n,E,w){var i;E=suma(base2(f>11?0:w),{});
 var J0=[null,null,null,{x:34,y:-18},{x:12,y:-30},{x:2,y:-33},{x:-1,y:-24},{x:0,y:-10},{x:0,y:5},{x:0,y:3},{x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0}][f],sb=[0,0,0,0,92,58,30,12,4,2,0,0,0,0][f],hm=[0,0,0,0,.2,.45,.72,1,1,1,1,1,1,1][f];
 E.verC=f>=4;E.verS=f>=3;E.mi.k=f<7?0:E.mi.k;E.md.k=f<7?0:E.md.k;E.pd=f>10?1:0;E.lev=f>7?1:0;E.ar=f>7?1:0;E.co=[0,f===8?3:0];
 if(J0){for(i in E.J)if(Array.isArray(E.J[i]))E.J[i]=[E.J[i][0]+J0.x,E.J[i][1]+J0.y];
  if(f<8)E.J=suma(E.J,{KR:[4,-12],AR:[14,-16],KL:[-4,-10],AL:[-12,-6],WR:[-6,-22],ER:[-4,-10],WL:[14,-34],EL:[4,-16],HR:[0,-1],HL:[0,-1],mL:"abierta",aL:-1.2,fR:.5,fL:-.4});
  if(f===8)E.J=suma(E.J,{H:[-4,10],N:[-2,9],P:[0,8],SR:[-2,9],SL:[-2,9],ER:[-6,8],WR:[-14,34],EL:[6,8],WL:[14,14],HR:[0,8],HL:[0,8],KR:[-4,3],KL:[4,3],mR:"puno",aR:1.6});
  if(f===9)E.J=suma(E.J,{H:[-2,6],N:[-1,5],P:[0,4],SR:[-1,5],SL:[-1,5],WR:[-8,16],ER:[-3,4]});
  if(f===10||f===11){var q=f===10?1:.5;E.J=suma(E.J,mezcla({},{WR:[8,-46],ER:[-6,-22],H:[2,-1],aR:.1},q));E.mi=suma(E.mi,{y:-8*q,cur:-.8*q});E.md=suma(E.md,{y:-8*q})}}
 E.v=[0,0,0,14,10,2,-6,-9,-6,14,8,5,5,5][f];E.cz=suma(E.cz,{par:f<8?-.5:f===8?.8:-.2,bo:f<8?"grito":f<11?"diente":"sonrisa",cj:f<8?[.4,-1,0,0]:[0,-.8,.3,.3],pe:[0,[0,0,0,4,3,1,-2,-5,7,-2,1,0,0,0][f]],a:f<8?.1:0});if(f>=12)E.cz=base2(0).cz;if(f===7||f===9)E.mi.lz=E.md.lz=4;
 E.antes=function(L){if(f>2)return;var P=fase1("tele",[4,5,7][f],8),s=tiembla(f+2,1.5+f),x,y,k,j;for(y=0;y<232;y++)for(x=0;x<264;x++){k=y*264+x;j=y*264+(263-x)+s[0];if((263-x)+s[0]<0||(263-x)+s[0]>263||!P.r[j])continue;L.r[k]=P.r[j];L.t[k]=mn(P.r[j].length-1,P.t[j]+(f===2&&P.r[j]===PIE?1:0));L.l[k]=P.l[j];L.k[k]=P.k[j]}
  if(f>0)[[214,60,1.9,40],[222,100,1.4,44],[232,140,1.7,40],[36,70,1.5,36],[30,110,1.8,40]].forEach(function(g,i){if(f<2&&i%2)return;var p=[g[0],g[1]];for(var a=0;a<4;a++)p.push(p[p.length-2]+cos(g[2]+(a%2?.8:-.8))*g[3]/4,p[p.length-1]+sin(g[2]+(a%2?.8:-.8))*g[3]/4);L.ln(p,CEN,f===2?4:3,{fx:1,g:f===2?2:1,on:1})})};
 E.medio=function(L){if(f>=3&&f<=7){var B=[[228,50,12],[214,74,11],[236,96,13],[218,120,12],[232,146,12],[214,168,11],[226,190,13],[238,68,9],[210,144,8],[30,70,10],[42,96,11],[26,120,11],[40,146,10],[28,170,11],[44,60,8],[22,96,8]],g=[E.mi,E.md],H=[[0,2,17],[-26,-22,7],[-31,-42,6.4],[-11,-30,8],[-13,-56,7],[6,-32,8],[4,-62,7],[21,-27,7.6],[25,-52,6.8]];
   B.forEach(function(b,i){var iz=i>=9,m=iz?{x:46,y:98,k:1.04}:{x:213,y:150,k:.86},h=iz?H[(i-9)%9]:[[-24,0,12],[0,0,12],[24,0,12],[40,0,10],[-20,-28,11],[0,-30,12],[20,-28,11],[-36,14,9],[0,26,9]][i],t=f===3?-.0:hm,ex=f===3?1:f===4?1.25:f===5?.8:0,cx=iz?34:226,X=mz(b[0],m.x+h[0]*m.k,t)+(b[0]-cx+(iz?-6:6))*ex*1.1,Y=mz(b[1],m.y+h[1]*m.k,t)+(b[1]-120)*ex*.35-ex*14;X=cl(X,12,252);Y=cl(Y,14,216);if(f===7)return;bloqueS(L,X,Y,mz(b[2],h[2]*m.k,t),(1-t)*(i*1.3+f*.9),i,3)});
   if(f===3){[[226,110],[34,110]].forEach(function(p){destello(L,p[0],p[1],30,74,13,p[0],CEN)})}
   if(f===6||f===7)[[46,98],[213,150]].forEach(function(p,i){junta_(L,p[0],p[1],10,60,f,4,i+3)})}};
 E.despues=function(L){if(f>=4&&f<=8){var u=f-4;[[60,226],[130,229],[200,226]].forEach(function(p,i){var r=[5,8,8,6,3][u];polvo(L,[p[0]-18-u*2,p[1],r*.6,p[0],p[1]-3-u,r,p[0]+18+u*2,p[1],r*.6],i+u)})}
  if(f===7||f===8)[[46,98,40],[213,150,36]].forEach(function(p){L.f(function(X,Y){var d=Math.hypot(X-p[0],Y-p[1]),q=p[2]*(f===7?1:1.5);return ab(d-q)<(f===7?2:1)},[p[0]-70,p[1]-70,p[0]+70,p[1]+70],f===7?CEN:NEO,3,{fx:1,li:-1})})};return E};
/* ── derrota: se va la luz, las manos se desarman y Saúl acaba sentado, con las palmas arriba: ta bueno ── */
D2.ko=function(f,n,E,w){var s=cl((f-2)/4,0,1),t=CUR.io(s),z=cl((f-6)/3,0,1),b0=base2(0),D={H:[8,37],N:[6,35],P:[-4,30],SR:[4,35],SL:[8,35],ER:[2,28],WR:[2,34],EL:[-2,32],WL:[2,14],HR:[-2,29],KR:[-6,13],AR:[-2,26],HL:[-2,29],KL:[2,13],AL:[8,26],aR:1.4,aL:1.7};E=b0;E.w=f<11?w:0;
 E.J=suma(E.J,mezcla({},D,t));E.J=suma(E.J,mezcla({},{ER:[4,-2],WR:[-17,-10],EL:[6,-2],WL:[20,-22],aR:-3.1,aL:-1.4},CUR.x(z)));E.J.mR=z>.3||s<.4?"abierta":"floja";E.J.mL=z>.3?"abierta":s>.4?"floja":"puno";
 if(f<3)E.J=suma(E.J,[{H:[10,2],N:[7,2],P:[3,2],WL:[16,-40],EL:[6,-16],WR:[-6,-14],SR:[6,2],SL:[7,1],mL:"abierta",aL:-1.4},{H:[-6,3],N:[-4,2],WL:[8,-14],EL:[3,-6],WR:[-10,-4],SR:[-3,2],SL:[-3,2],mL:"abierta",aL:-.6},{H:[4,3],N:[2,3],P:[0,2],WL:[4,-6]}][f]);
 E.cz={a:[.24,-.2,.1,0,-.16,-.22,-.2,-.06,.06,.1,.08,.08][f],yw:.1,par:[.9,.1,.3,.5,.8,1,1,.5,.3,.3,1,.35][f],mx:0,cj:f<4?[.8,.4,-.6,-.6]:f<7?[.2,.4,-.8,-.8]:[.8,1,-.5,-.5],bo:f<3?"o":f<8?"plana":f===8||f===9?"diente":"sonrisa",vis:1,aud:"puestos",pe:[[5,3],[-5,0],[3,0],[0,-3],[0,-4],[0,3],[0,1],[0,0],[0,0],[0,0],[0,0],[0,0]][f]};
 E.co=[0,[0,1,2,3,5,5,5,5,5,5,5,5][f]];E.lad=[.06,-.05,.03,-.03,.05,.05,.05,.05,.05,.05,.05,.05][f];E.eq0=f>1?1:0;E.late=0;E.lev=f<3?1:0;E.ar=f<2?1:0;E.pd=0;E.v=5*(1-t);
 var u=cl((f-1)/4,0,1);E.mi.lz=f%2?0:1;E.md.lz=f%2?1:0;if(f>=2){E.mi.k=0;E.md.k=0}else{E.mi.cur=1.2;E.mi.y+=f*4;E.md.y+=f*3;E.md.a+=.1*f}
 E.medio=function(L){if(f>=2){desarma(L,213,150,.8,212,226,u,60,1)}};
 E.despues=function(L){if(f>=2)desarma(L,46,98,.92,50,228,u,40,1);if(f>=4&&f<=8){var v=f-4,r=[5,8,7,5,2.4][v];polvo(L,[18-v*3,226,r*.6,40,224-v,r,70+v*4,227,r*.6],v+1);polvo(L,[184-v*3,226,r*.6,210,224-v,r,240+v*3,226,r*.6],v+2)}
  if(f===1||f===3)L.pts([86,150,87,149,88,151,172,146,173,145,174,148],NEO,4,{fx:1});if(f>=9){var a=f===11?10:f;[[92,150],[168,148]].forEach(function(p,i){L.tubo([p[0],p[1],2,p[0]+sin(a+i)*3,p[1]-10,3,p[0]+sin(a+i+1)*4,p[1]-20,1.4],MET,2,{fx:1,li:-1})})}};return E};
/*</F2C>*/
/* ═════════ REGISTRO ═════════ */
/* cierre común: racimos limpios y contorno. Las caras no se tocan */
function fin(L){return L.junta([OJO,BOC,PI6,VIS,BOR,CEN,NEO],2).sal()}
/* el juego voltea al jefe hacia el jugador; estas fases se dibujan viendo a la izquierda y salen viendo a la derecha */
function esp_(c){var o=document.createElement("canvas");o.width=c.width;o.height=c.height;var g=o.getContext("2d");g.imageSmoothingEnabled=false;g.setTransform(-1,0,0,1,c.width,0);g.drawImage(c,0,0);return o}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,dash:16,tired:7,hit:12,burla:10,entra:11,ko:7,pelota:14,come:8,buceo:12},VUE={tele:[.5,1],esp:[.334,.75]};
function NF(o,D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,dash:8,tired:10,hit:4,burla:12,entra:14,ko:12,pelota:12,come:10,buceo:12};for(var k in T)if(D[k])r[k]=T[k];return r}
TALLER.saul={fases:[{w:264,h:232,ox:132,oy:224,cara:[99,81],nf:NF({},D1),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},{w:264,h:232,ox:132,oy:224,nf:NF({},D2),cps:CPS,vuelta:VUE,u:30,cara:[146,70],dibuja:function(st,f,n){return esp_(fin(fase2(st,f,n)))}},{w:264,h:232,ox:132,oy:224,nf:NF({},D3),cps:CPS,vuelta:VUE,u:35,cara:[122,33],dibuja:function(st,f,n){return esp_(fin(fase3(st,f,n)))}}]};
})();
