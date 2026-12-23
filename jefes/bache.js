/* EL REY BACHE · primer jefe. Tres fases: El que sale del hoyo, Se tragó la aplanadora, Chapopote hirviendo.
   Motor de planos (el mismo de saul.js): cada pixel guarda rampa + tono + capa. Luz de luna arriba a la izquierda; la línea, la sombra
   arrojada y el contraluz se calculan sobre tonos. Todo cuelga de articulaciones: ninguna pieza está fija al lienzo. */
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
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a crema. 0 siempre es la línea de su material */
var ASF=["#0f0b1b","#251f38","#413957","#625975","#8f86a0","#d3c8c9"],   /* asfalto */
 CON=["#191424","#433d50","#726b7c","#a49d9d","#d2cab5","#f8f0d2"],       /* banqueta */
 TIE=["#1b0f19","#3c2430","#66413f","#996c53","#c99f78"],                 /* tierra y grava de abajo de la calle */
 AMA=["#3b1a26","#8a4720","#db8d1a","#ffc62e","#ffeb8f"],                 /* pintura amarilla */
 NEG=["#07050e","#17111f","#2e2539","#51455c"],                           /* franja negra */
 NAR=["#3a0c22","#861f20","#d6451a","#ff7d1f","#ffb45a","#ffe3a6"],       /* cono */
 BLA=["#4b4263","#a097b8","#e0dae8","#ffffff"],                           /* franja blanca */
 VAR=["#240e1a","#612825","#a8522a","#e0924a","#ffd28c"],                 /* varilla oxidada */
 MET=["#0e1224","#29324c","#53607f","#8c9eb5","#d5e4e6"],                 /* fierro galvanizado */
 OJO=["#12060d","#7a2413","#e0701a","#ffb722","#ffe66b","#ffffff"],       /* ojo ámbar */
 BOC=["#0a0412","#220a21","#481431","#7d2540"],                           /* adentro de la boca */
 PLA=["#0f2226","#1d4a38","#3a7a3c","#79ad3f","#c8d95a"],                 /* quelite que ya le creció */
 PLT=["#0b2030","#1a4a55","#2f7f7c","#63b8a2","#b8ecc8"],                 /* tubo de drenaje */
 AGU=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],                 /* agua de la fuga y contraluz frío */
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],                 /* contraluz rosa */
 LUZ=["#8a4720","#ffb92e","#ffe988","#fffbe0"],                           /* foco */
 POZ=["#05030b","#0c0818","#171027","#261a38"],                           /* lo hondo */
 HUM=["#2b2140","#4b3d63","#776689","#a899b3","#d8cbd2"],                  /* humo de escape */
 POL=["#30233f","#6d5b6e","#a8937f","#dccbaa","#fff3d6"];                 /* polvo */
/* ═════════ 03 · PINCELES ═════════ */
/* despostilla: mete puntos en cada lado y los hunde un poco; se aplica en medidas de la pieza para que viaje con ella. pa: paso, am: hondura */
function quie(p,pa,am,se){var o=[],n=p.length,i,ar=0,j;for(i=0;i<n;i+=2){j=(i+2)%n;ar+=p[i]*p[j+1]-p[j]*p[i+1]}var sg=ar>0?-1:1;
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=p[j]-p[i],ey=p[j+1]-p[i+1],l=Math.hypot(ex,ey)||1,m=rd(l/pa),nx=ey/l*sg,ny=-ex/l*sg;o.push(p[i],p[i+1]);
  for(var q=1;q<m;q++){var u=(q+(hh(i,q,se)-.5)*.7)/m,h=hh(q,i,se+7),d=h>.62?am*(.5+h*.7):h<.25?-am*.25:am*.12;o.push(p[i]+ex*u+nx*d,p[i+1]+ey*u+ny*d);if(h>.8)o.push(p[i]+ex*(u+1.6/l)+nx*d*.2,p[i+1]+ey*(u+1.6/l)+ny*d*.2)}}return o}
function cen(p){var x=0,y=0,n=p.length/2;for(var i=0;i<p.length;i+=2){x+=p[i]/n;y+=p[i+1]/n}return[rd(x),rd(y)]}
/* bloque labrado: cada canto recibe luz según hacia dónde mira; el grano va anclado al centro de la pieza */
function bloque(L,p,o){o=o||{};var n=p.length,E=[],ar=0,i,j;for(i=0;i<n;i+=2){j=(i+2)%n;ar+=p[i]*p[j+1]-p[j]*p[i+1]}var sg=ar>0?1:-1,bv=o.bv==null?2.2:o.bv,t0=o.t==null?3:o.t,se=o.se||1,R=o.R||ASF,tx=o.tx==null?1:o.tx,A0=cen(p),M=R.length-1,mi=o.mi==null?1:o.mi;
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=p[j]-p[i],ey=p[j+1]-p[i+1],l=Math.hypot(ex,ey)||1,nx=ey/l*sg,ny=-ex/l*sg;E.push([p[i],p[i+1],nx,ny,-.6*nx-.8*ny,ex/l,ey/l,l])}var hl=o.hl==null?9:o.hl;
 return L.poly(p,R,function(x,y){var m=1e9,k=0;for(var i=0;i<E.length;i++){var e=E[i],d=(e[0]-x)*e[2]+(e[1]-y)*e[3];if(d<m){var s=(x-e[0])*e[5]+(y-e[1])*e[6];if(s<-hl||s>e[7]+hl)continue;m=d;k=e[4]}}x-=A0[0];y-=A0[1];
  if(m<bv+(vn(x/4,y/4,se)-.5)*1.5*tx)return cl(k>.72?t0+2:k>.2?t0+1:k>-.25?t0:k>-.7?t0-1:t0-2,mi,M);
  if(!tx)return t0;var v=vn(x/7,y/5,se+3);return cl(v>.8?t0+1:v<.16?t0-1:t0,mi,M)},o)}
/* marcos: la pieza se dibuja en sus medidas y se coloca con hueso o con giro */
function marco(x,y,k,a,es,ky){var c=cos(a||0),s=sin(a||0);es=es||1;ky=ky||1;return function(p){var o=[];for(var i=0;i<p.length;i+=2){var X=p[i]*k*es,Y=p[i+1]*k*ky;o.push(x+X*c-Y*s,y+X*s+Y*c)}return o}}
/* hueso a→b: s de 0 a 100 a lo largo, w en pixeles a lo ancho (positivo = a la derecha de quien camina de a hacia b) */
function hueso(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;return function(p){var o=[];for(var i=0;i<p.length;i+=2)o.push(a[0]+dx*p[i]/100-uy*p[i+1],a[1]+dy*p[i]/100+ux*p[i+1]);return o}}
/* grieta dentro de una capa: tajo oscuro que quiebra y una luz en su labio de abajo */
function raja(L,en,p,R,o){R=R||ASF;o=o||{};var q=p.slice();L.ln(q.map(function(v,i){return i%2?v+1:v}),R,o.b==null?4:o.b,{en:en});L.ln(q,R,o.t||0,{en:en});if(o.g)L.ln(q.slice(0,o.g*2),R,0,{en:en,g:2})}
/* varilla corrugada: tres planos y un anillo en diagonal cada tanto */
function varilla(L,p,r,o){o=o||{};var T=tubT(tr3(p,r),7),k=o.pa||4;return L.f(T.te,T.bb,o.R||VAR,function(x,y,A){var v=-.6*A.nx-.7*A.ny,t=v>.3?3:v>-.4?2:1;if(md(A.s+A.w*1.3,k)<1.1&&T.L-A.s>2)t=t>2?4:t-1;return t},o)}
function tr3(p,r){var o=[];for(var i=0;i<p.length;i+=2)o.push(p[i],p[i+1],typeof r==="number"?r:r[i/2]);return o}
/* pintura de carril sobre una capa: polígono despostillado; conserva la luz de abajo */
function carril(L,en,p,o){o=o||{};var R=o.R||AMA,t=enP(p),b=cj(p),w=L.w,se=o.se||3,A0=cen(p);for(var y=mx(0,fl(b[1]+L.oy));y<=mn(L.h-1,b[3]+L.oy);y++)for(var x=mx(0,fl(b[0]+L.ox));x<=mn(w-1,b[2]+L.ox);x++){var i=y*w+x;if(L.l[i]!==en)continue;var X=x+.5-L.ox,Y=y+.5-L.oy;if(!t(X,Y))continue;if(vn((X-A0[0])/3.2,(Y-A0[1])/2.6,se)>(o.ga==null?.8:o.ga))continue;var q=L.t[i];if(L.r[i]!==(o.de||ASF)||q<1)continue;L.r[i]=R;L.t[i]=cl(q-1+(o.d||0),0,R.length-1)}}
/* losa de calle con canto: la tapa p y, hacia d, el corte con capas (asfalto, grava, tierra) */
function losa(L,p,d,o){o=o||{};var n=p.length,ar=0,i,j,S=[];for(i=0;i<n;i+=2){j=(i+2)%n;ar+=p[i]*p[j+1]-p[j]*p[i+1]}var sg=ar>0?1:-1,D=Math.hypot(d[0],d[1])||1,g=++L.n;
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=p[j]-p[i],ey=p[j+1]-p[i+1],l=Math.hypot(ex,ey)||1,nx=ey/l*sg,ny=-ex/l*sg;if(nx*d[0]+ny*d[1]>.02*D)S.push([i,j,nx,ny])}S.sort(function(a,b){return a[3]-b[3]});
 S.forEach(function(q){var a=q[0],b=q[1],lu=-.6*q[2]-.5*q[3],x0=p[a],y0=p[a+1],ex=p[b]-x0,ey=p[b+1]-y0,D2=ex*d[1]-ey*d[0];L.poly([x0,y0,p[b],p[b+1],p[b]+d[0],p[b+1]+d[1],x0+d[0],y0+d[1]],function(x,y){var v=((ex)*(y-y0)-(ey)*(x-x0))/(D2||1),w=vn(x/5,y/9,3)*.16;return v<.3+w?ASF:TIE},function(x,y){var v=(ex*(y-y0)-ey*(x-x0))/(D2||1),w=vn(x/5,y/9,3)*.16,b0=lu>.15?1:0;if(v<.3+w)return 1+b0;if(v<.38+w)return 0;var c=vn(x/2.1,y/1.9,o.se||4);if(v<.7+w)return c>.68?3+b0:c<.3?1:2;return c>.76?2+b0:1},{g:g,li:0})});
 return bloque(L,p,o)}
/* cono de obra: x,y base; a giro; k tamaño. bl: la punta se vence (−1..1) · ro: punta mordida · el rayado sigue la curva del cono */
function cono(L,x,y,a,k,o){o=o||{};var M=marco(x,y,k,a),H=44,W=13.5,bl=o.bl||0,ce=o.ce==null?.26:o.ce,g=++L.n,R=NAR;
 /* base cuadrada en escorzo */
 bloque(L,M([-20,1,-15,-5.4,15,-5.4,20,1,19,5,-19,5]),{R:R,t:2,bv:1.4,tx:0,so:o.so});
 function eje(v){return bl*v*v*17}
 var c=cos(a),s=sin(a);function loc(X,Y){var u=((X-x)*c+(Y-y)*s)/k,v=(-(X-x)*s+(Y-y)*c)/k;return[u,v]}
 var hs=o.ro?.8:1,bb=cj(M([-22,8,22,8,22+ab(bl)*17,-H-4,-22-ab(bl)*17,-H-4]));
 function te(X,Y){var q=loc(X,Y),v=-q[1]/H;if(v<-.12||v>hs)return false;var w=W*(1-v)+2.2*v,u=(q[0]-eje(v))/w;if(ab(u)>1)return false;var cv=ce*sq(1-u*u)*w/H;if(v<-cv+.02)return false;if(o.ro&&v>hs-.06-.05*sin(u*7))return false;A.u=v+cv;A.w=u;return true}
 g=L.f(te,bb,function(X,Y){te(X,Y);var z=A.u;return z>.3&&z<.47||z>.62&&z<.76?BLA:R},function(X,Y){te(X,Y);var u=A.w,z=A.u,b=z>.3&&z<.47||z>.62&&z<.76,t=u<-.72?3:u<-.3?4:u<.32?3:u<.74?2:1;if(b)t=u<-.3?3:u<.3?2:1;if(o.b)t+=o.b;return t},{so:[2,1,1]});
 if(!o.ro){var p=M([eje(1),-H]);L.ell(p[0],p[1],2.3*k,1.7*k,R,3,{g:g})}
 return{g:g,p:function(u,v){return M([u+eje(v),-H*v])}}}
/* cinta de precaución que ondea: franjas en diagonal, reverso oscuro en los dobleces */
function cinta(L,p,w,o){o=o||{};var T=tubT(tr3(p,w),7);return L.f(T.te,T.bb,function(x,y){T.te(x+0,y+0);return md(A.s+A.w*w*.9+(o.de||0),9)<4.5?AMA:NEG},function(x,y,A){var a=md(A.s+A.w*w*.9+(o.de||0),9)<4.5,v=sin(A.a)*.5-cos(A.a)*.1+(o.b||0);return a?(v>.25?2:A.w<-.2?4:3):(A.w<-.2?2:1)},o)}
/* tope de calle: ceja gruesa con franjas; p=[x,y,r,…] */
function tope(L,p,o){o=o||{};var T=tubT(p,6);return L.f(T.te,T.bb,function(x,y){T.te(x,y);return md(A.s+A.w*A.r*.8+(o.de||0),12)<6.6?AMA:NEG},function(x,y,A){var a=md(A.s+A.w*A.r*.8+(o.de||0),12)<6.6,v=-.35*A.nx-.85*A.ny;return a?(v>.5?4:v>-.12?3:v>-.6?2:1):(v>.5?3:v>-.12?2:1)},o)}
/* gravilla: pocos racimos de dos pixeles, solo en la zona que se pida */
function grava(L,en,p,n,se,o){o=o||{};var t=enP(p),b=cj(p);for(var i=0;i<n;i++){var x=mz(b[0],b[2],hh(i,1,se)),y=mz(b[1],b[3],hh(i,2,se)),d=hh(i,3,se)>.45?1:-1,q=[[0,0],[1,0],[hh(i,4,se)>.5?0:1,1]];if(!t(x,y))continue;q.forEach(function(e,j){if(j===2&&hh(i,5,se)>.6)return;var X=fl(x+e[0]+L.ox),Y=fl(y+e[1]+L.oy),z=Y*L.w+X;if(X<0||Y<0||X>=L.w||Y>=L.h||L.l[z]!==en||L.r[z]!==(o.R||ASF)||L.t[z]<2)return;L.t[z]=cl(L.t[z]+d,1,L.r[z].length-1)})}}
/* tubo roto de la fuga: barro verde con boca, y el chorro que cae en arco */
function fuga(L,p,r,ph,ch){var n=p.length,g=L.tubo(tr3(p,r),PLT,function(x,y,A){return A.w<-.45?1:A.w<-.1?3:A.w<.5?2:1},{}),x=p[n-2],y=p[n-1],a=at(y-p[n-3],x-p[n-4]);var M=marco(x,y,1,a);L.poly(M([-5,-r-1.6,-1,-r-1.6,-1,r+1.6,-5,r+1.6]),PLT,function(X,Y){return Y<y?3:2},{});L.poly(M([-1,-r,3,-r*.4,1,r*.2,3.4,r*.7,-1,r]),PLT,1,{});L.poly(M([-1,-r*.6,1.4,-r*.2,.6,r*.6,-1,r*.6]),POZ,0,{});
 if(ch){var c=cos(a),s=sin(a),q=[x+c*1,y+s*1,x+c*ch*.5,y+s*ch*.5-3,x+c*ch*.9,y+s*ch*.7+8,x+c*ch,y+s*ch*.6+24];var T=tubT([q[0],q[1],r*.55,q[2],q[3],r*.6,q[4],q[5],r*.5,q[6],q[7],r*.3],8);L.f(T.te,T.bb,AGU,function(X,Y,A){if(A.u>.62&&md(A.s-ph*3,9)<3)return null;return A.w*(c<0?1:-1)>.2?1:md(A.s-ph*3,7)<2.4?4:3},{fx:1,li:-1,sb:1});L.ell(q[6],q[7]+3+md(ph*2,6),1.6,2.2,AGU,3,{fx:1,li:-1,sb:1})}return g}
/* mata de quelite: hojas que nacen de un punto */
function mata(L,x,y,k,ph,se){var n=7;[0,1].forEach(function(z){for(var i=0;i<n;i++){if(i%2!==z)continue;var a=-PI/2+(i-(n-1)/2)*.36+sin(ph+i)*.07,l=k*(8+hh(i,se,1)*6),x1=x+cos(a)*l*.55,y1=y+sin(a)*l*.62,x2=x+cos(a)*l*1.1,y2=y+sin(a)*l*.7+(ab(i-3))*k*1.1;L.tubo([x,y,.8*k,x1,y1,1.7*k,x2,y2,.3],PLA,z?3:2,{li:0});if(z)L.ln([x,y,x1,y1-1],PLA,4,{on:1})}})}
/* piedrita con tres caras */
function lasca(L,x,y,r,se,R){R=R||ASF;var p=[],n=6;for(var i=0;i<n;i++){var a=i/n*TAU+se,q=r*(.7+hh(i,rd(se*10),4)*.5);p.push(x+cos(a)*q*1.15,y+sin(a)*q*.9)}var g=L.poly(p,R,3,{});L.poly([x-r*2,y+r*.2,x+r*2,y-r*.3,x+r*2,y+r*2,x-r*2,y+r*2],R,2,{en:g});L.poly([x-r*2,y-r*2,x+r*.2,y-r*2,x-r*.4,y-r*.1,x-r*2,y+r*.1],R,4,{en:g});return g}

/* nube de polvo: coliflor continua que nace flaca en el impacto y engorda; la luz solo toca los copetes de arriba. p=[x,y,r,…] */
function polvo(L,p,se,R){R=R||POL;var o={fx:1,li:-1},q=sp(p,3,0,8),n=q.length/3,B=[],i,ac=0,pr=0;for(i=0;i<n;i++){if(i)ac+=Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]);if(i&&ac<pr)continue;var r=q[i*3+2];pr=ac+r*.75;var k=B.length;B.push([q[i*3]+(hh(k,se,1)-.5)*r*.7,q[i*3+1]+(hh(k,se,2)-.5)*r*.5,r*(.8+hh(k,se,3)*.35)]);B.push([q[i*3]+(hh(k,se,5)-.5)*r*1.3,q[i*3+1]-r*(.5+hh(k,se,4)*.35),r*(.42+hh(k,se,6)*.25)])}
 function T(dx,dy,kx,ky,t,mi){B.forEach(function(b){if(b[2]>(mi||0))L.ell(b[0]+b[2]*dx,b[1]+b[2]*dy,b[2]*kx,b[2]*ky,R,t,o)})}
 B.forEach(function(b){L.ell(b[0],b[1],b[2]+1,b[2]*.9+1,R,0,o)});T(0,0,1,.9,1);T(-.12,-.2,.86,.68,2);T(-.2,-.36,.66,.46,3);B.forEach(function(b,i){if(i%2&&b[2]>1.8||b[2]>5)L.ell(b[0]-b[2]*.28,b[1]-b[2]*.5,b[2]*.42,b[2]*.26,R,4,o)})}
/* grieta en el piso: quiebra en zigzag y adelgaza */
function grieta(L,x,y,a,l,se){var p=[x,y],n=4;for(var i=1;i<=n;i++){var q=a+(i%2?.45:-.45)*(hh(i,se,3)*.8+.3);x+=cos(q)*l/n;y+=sin(q)*l/n*.62;p.push(x,y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}
/* chispa: rombo largo de luz */
function chispa(L,x,y,a,l,g,R){R=R||LUZ;var c=cos(a),s=sin(a);L.poly([x-c*l*.3,y-s*l*.3,x-s*g,y+c*g,x+c*l,y+s*l,x+s*g,y-c*g],R,3,{fx:1});L.ln([x-c*l*.1,y-s*l*.1,x+c*l*.6,y+s*l*.6],R,4,{fx:1})}
/* barrido: media luna que nace en punta y engorda hacia donde va el golpe. p=[x,y,grueso,…] */
function barrido(L,p,R,op){var T=tubT(p,8),o={fx:1,li:-1};for(var k in op||{})o[k]=op[k];L.f(T.te,T.bb,R,function(x,y,A){if(A.w<-.55&&md(A.s+A.w*9,13)<4&&A.u<.8)return null;if(A.w>.62&&A.u<.6&&md(A.s,17)<6)return null;return A.w<-.25?2:A.w<.45?4:3},o)}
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
/* ═════════ 04 · CABEZA ═════════ se arma con losas en tres dimensiones y una cámara: puede voltear, agacharse y abrir la quijada.
   o={x,y,k, yaw,pit,rol, ab:quijada 0..1, par:[izq,der] párpado 0..1, mx,my mirada, cj:[alzaI,alzaD,giroI,giroD], co:corona, ci:[viento de la cinta], fa:fase} */
function camara(o){var cy=cos(o.yaw),sy=sin(o.yaw),cp=cos(o.pit),sp_=sin(o.pit),cr=cos(o.rol||0),sr=sin(o.rol||0),D=o.D||300,k=o.k||1;
 return function(x,y,z){var X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp_;Z=y*sp_+Z*cp;var f=D/mx(60,D-Z),U=X*cr-Y*sr,V=X*sr+Y*cr;return[o.x+k*U*f,o.y-k*V*f,Z,f*k]}}
function cabeza(L,o){var V=camara(o),k=o.k||1,G={V:V},i,fa=o.fa||1,ca=cos(o.ab||0),sa=sin(o.ab||0),HY=-14,HZ=-10,rol=-(o.rol||0),w=o.w||0;
 function P(a){var r=[];for(var i=0;i<a.length;i+=3){var q=V(a[i],a[i+1],a[i+2]);r.push(q[0],q[1])}return r}
 function Q(x,y,z){return V(x,y,z)}
 function jw(x,y,z){y-=HY;z-=HZ;return[x,HY+y*ca-z*sa,HZ+z*ca+y*sa]}
 function JQ(x,y,z){var q=jw(x,y,z);return V(q[0],q[1],q[2])}
 function JP(a){var r=[];for(var i=0;i<a.length;i+=3){var q=JQ(a[i],a[i+1],a[i+2]);r.push(q[0],q[1])}return r}
 G.Q=Q;G.JQ=JQ;
 /* masa de fondo */
 var F=G.fondo=L.poly(quie(P([-34,28,10,-30,31,-18,-38,8,-26,-39,-16,-20,-37,-32,14,-20,-38,26,22,-38,26,37,-30,18,38,8,20,31,29,10,8,33,15,-9,33,15]),9,2,5),ASF,1,{so:[2,3,1]});
 /* techo y sien iluminada */
 bloque(L,P([-31,29,12,-9,33,15,8,33,15,29,30,11,24,31,-18,-26,32,-20]),{t:4,bv:1.4,se:3});
 G.sien=bloque(L,quie(P([-35,7,23,-32,28,11,-29,31,-19,-38,10,-26,-39,-13,-21,-37,-14,20]),10,2,8),{t:4,bv:2,se:7});
 /* frente: tres losas y la raya del carril que le baja hasta el ceño */
 G.f1=bloque(L,quie(P([-35,5,25,-32,28,12,-10,32,16,-8,4,31]),9,1.6,11),{t:3,bv:2.2,se:12});
 G.f3=bloque(L,quie(P([9,4,31,8.6,32,16,29,29,12,36,5,23]),9,1.8,15),{t:3,bv:2.2,se:16});
 G.f2=bloque(L,P([-8,4,31.5,-9,32.6,16,7.6,32.6,16,8.6,4,31.5]),{t:3,bv:1.6,se:19});
 carril(L,G.f2,P([-4.6,31.6,17,4.4,31.6,17,5,19,24,-4.8,19,24]),{se:5,d:1});carril(L,G.f2,P([-4.8,14.5,26,5.2,14.5,26,5.6,3,32,-5,3,32]),{se:6,d:1});
 raja(L,G.f1,P([-26,29,13,-23,23,16,-25,17,20,-19,12,25]),ASF,{g:2});raja(L,G.f3,P([22,30,13,20,24,16,24,19,18,21,12,24]),ASF);
 /* cuencas */
 L.poly(P([-37,6,24,-5,3,33,-4,-14,31,-13,-19,31,-36,-16,21]),ASF,0,{});L.poly(P([5,3,33,37,6,22,36,-16,20,13,-19,31,4,-14,31]),ASF,0,{});
 ojo(L,Q,-1,o);ojo(L,Q,1,o);
 /* rama de la quijada: tapa la bisagra */
 bloque(L,quie(P([-38,-12,14,-39,-12,-20,-40,-30,-14,-42,-44,4,-41,-36,18]),10,2,33),{t:2,bv:2,se:34});var bi=Q(-41,-22,-6);L.ell(bi[0],bi[1],4.4*k,4.4*k,MET,function(x,y,A){return A.nx+A.ny<-.3?4:A.nx+A.ny>.7?1:3},{});L.rec(fl(bi[0])-1,fl(bi[1])-1,3,2,MET,0,{li:-1});
 /* pómulos y ojeras: dos lajas flojas por lado */
 [[-1,4,3],[1,3,2]].forEach(function(e,j){var s=e[0];
  bloque(L,P([s*37,-12,20,s*27,-15,28,s*13,-13.6,33,s*10,-18,34,s*18,-22,33,s*34,-19,22]),{t:e[1],bv:1.3,se:22+j,tx:0});
  G["p"+j]=bloque(L,quie(P([s*38,-17,18,s*27,-21,29,s*13,-20,34,s*11,-30,34,s*22,-39,30,s*37,-33,17]),9,1.6,25+j),{t:e[1],bv:2,se:27+j,so:null})});
 /* boca por dentro */
 var bA=[-31,-26,29,-12,-26,34,12,-26,34,31,-26,28];L.poly(P(bA).concat(JP([35,-33,26,12,-34,38,-12,-34,38,-36,-33,28])),BOC,function(x,y){return vn(x/6,y/4,9)>.72?1:0},{});
 /* garganta con lengua de tierra cuando grita */
 if((o.ab||0)>.25){var lg=JP([-24,-33,26,-16,-29,16,14,-29,16,22,-33,26,16,-33,40,0,-32,45,-14,-33,40]),bg=L.cur(lg,BOC,2,{});L.poly(JP([-14,-31,30,-2,-29,24,-1,-31,42,-10,-32,38]),BOC,3,{en:bg});L.ln(JP([1,-29,18,1,-31,44]),BOC,1,{en:bg})}
 if(o.quijada!==false)dientesA(L,Q,k,-24,1);
 /* labio de arriba: canto roto de la calle */
 G.labio=bloque(L,P([-30,-19,29,-12,-18,35,12,-18,35,30,-19,28,31,-27,28,24,-30,30,17,-27,33,10,-31,35,3,-27.6,36,-5,-31.4,36,-12,-27.6,35,-19,-31,32,-26,-28,30,-32,-29,27]),{t:2,bv:1.6,se:31});
 nariz(L,P,Q,k);if(o.argolla){var ar=Q(0,-31,43),ag=o.argolla;L.f(function(x,y){var u=(x-ar[0]-(y-ar[1])*.12*sin(ag))/(7*k),v=(y-ar[1])/(7.6*k),d=sq(u*u+v*v);return d<=1&&d>.6},[ar[0]-10*k,ar[1]-10*k,ar[0]+10*k,ar[1]+10*k],MET,function(x,y){var v=-(x-ar[0])*.6-(y-ar[1])*.8;return v>3*k?4:v>-1*k?3:v>-4*k?2:1},{so:[1,2,1]})}
 /* cejas: topes */
 var cj=o.cj||[0,0,0,0];[[-1,0],[1,1]].forEach(function(e){var s=e[0],j=e[1],al=cj[j],gi=cj[2+j],a=Q(s*3.4,3.4+al-gi*3,38),b=Q(s*20,9+al,36),c=Q(s*37,12+al*.7+gi*4,24);G["cj"+j]=tope(L,[a[0],a[1],6*k,b[0],b[1],6.6*k,c[0],c[1],4.8*k],{so:[1,3,1],de:s<0?0:5})});
 if(o.corona!==false)corona(L,o,G,Q,rol);
 if(o.quijada!==false)quijada(L,o,G,JQ,JP,k);
 return G}
/* dientes de arriba: puntas de varilla. y0: de dónde salen, e: qué tanto */
function dientesA(L,Q,k,y0,e){[[-24,8],[-15,10.5],[-5,7],[8,11],[17,7.5],[26,9]].forEach(function(d,j){var a=Q(d[0],y0,32),b=Q(d[0]+(j%2?1.4:-1),y0-d[1]*e,33);varilla(L,[a[0],a[1],b[0],b[1]],[2.2*k,1.7*k],{})})}
/* ojo de ámbar viejo: párpado de asfalto que pesa, iris que arde por abajo, chispa de luz */
function ojo(L,Q,s,o){var c=Q(s*19.5,-5,29),a=Q(s*8,-5,33),b=Q(s*31,-5,24),rx=ab(b[0]-a[0])/2,k=o.k||1,ry=8*k,X=(a[0]+b[0])/2,Y=c[1],p=o.par==null?.3:(o.par[s<0?0:1]),m=(o.mx||0)*rx*.36,n=(o.my||0)*2.4*k,r0=o.rol||0,E=o.ojos||OJO,g;
 L.ell(X,Y,rx+1.6,ry+1.4,ASF,0,{li:-1});
 g=L.ell(X,Y,rx,ry,E,function(x,y,A){return A.ny<-.3?2:A.ny>.5||A.nx*s*-1>.72?4:3},{li:-1});
 L.ell(X+m,Y+.6*k+n,rx*.52,ry*.62,E,2,{en:g});L.ell(X+m,Y+1.6*k+n,rx*.42,ry*.46,E,1,{en:g});
 L.ell(X+m,Y+.8*k+n,mx(1.6,rx*.26),ry*.42,E,0,{en:g});
 L.rec(fl(X+m-rx*.34),fl(Y-1.6*k+n),2,2,E,5,{en:g});L.pt(X+m+rx*.3,Y+3.4*k+n,E,4,{en:g});
 /* párpado: laja que baja; su filo va inclinado hacia la nariz */
 var y0=Y-ry-2,h=(ry*2+2)*p,t=s*2.2*k;L.poly([X-rx-3,y0-3,X+rx+3,y0-3,X+rx+3,y0+h-t,X-rx-3,y0+h+t],ASF,function(x,y){return y>y0+h-t*(x-X)/rx-2?1:2},{en:g});
 L.ln([X-rx-1,y0+h+t,X+rx+1,y0+h-t],E,0,{en:g});return g}
/* nariz de cascote: puente, bola de tres caras y dos poros */
function nariz(L,P,Q,k){var g=L.poly(P([-5,5,33,-8,-3,33,-14,-11,33,-15,-18,35,-10,-23.6,38,-3,-26,41,5,-25.6,41,12,-22,37,16,-16,33,13,-9,32,7,-3,32,5,5,33]),ASF,3,{so:[2,2,1]});
 L.poly(P([-5,5,33,-8,-3,33,-14,-11,33,-15,-17,35,-6,-19,46,-2,-10,45,-1,5,35]),ASF,4,{en:g});L.poly(P([-10,-9,37,-13,-14,36,-8,-16.6,43,-4,-10,44]),ASF,5,{en:g});L.poly(P([-4.6,4,33,-6,-3,35,-3.4,-4,37,-2.4,4,34]),ASF,5,{en:g});
 L.poly(P([5,5,33,2,5,35,3,-8,45,5,-18,46,15,-18,36,16,-12,31,8,-3,31]),ASF,2,{en:g});L.poly(P([9,-10,38,14,-10,33,15,-17,34,10,-18,40]),ASF,1,{en:g});
 L.poly(P([-15,-18,35,-6,-19,46,5,-18.4,46,15,-18,35,8,-28,39,-6,-28,39]),ASF,1,{en:g});
 [[-9,-3.4],[3,8.6]].forEach(function(z){L.poly(P([z[0],-20.4,42,z[1],-20.6,43,z[1]-1,-24,41,z[0]+1,-23.4,40]),ASF,0,{en:g})})}
/* quijada de banqueta: sobresale, guarnición pintada de amarillo, dientes de varilla y una tuerca de oro */
function quijada(L,o,G,JQ,JP,k){var i,t=o.ti||0;
 G.jl=bloque(L,quie(JP([-43,-33,30,-43,-52,27,-41,-48,-2,-39,-30,-4]),11,1.8,41),{R:CON,t:3,bv:1.8,se:42});carril(L,G.jl,JP([-43,-31,31,-43,-41,29,-41,-39,-4,-39,-28,-6]),{de:CON,se:9});
 L.poly(JP([-43,-33,30,-24,-33,46,0,-33,50,23,-33,46,41,-33,29,35,-33,22,18,-33,34,0,-33,38,-18,-33,35,-37,-33,24]),AMA,function(x,y){return vn(x/5,y/3,6)>.74?2:4},{lr:CON});
 [[-34,13,-3,2.5],[-25,19,2,2.7],[-14.6,14,-1.6,2.5],[8,17,2.6,2.7],[18,21,-2.4,2.6],[29,13,3,2.4]].forEach(function(d,j){var z=44-Math.pow(ab(d[0])/40,2)*15,a=JQ(d[0],-34,z),b=JQ(d[0]+d[2]*.3,-34+d[1]*.6,z+1.6),c=JQ(d[0]+d[2],-34+d[1],z+.6);varilla(L,[a[0],a[1],b[0],b[1],c[0],c[1]],d[3]*k,{so:[2,1,1]});L.ell(c[0]-.4,c[1]-.6*k,1.5*k,1*k,VAR,4,{li:-1})});
 var q=JQ(-3.4,-26,46),r=6*k,h=[],tn=o.rol||0;for(i=0;i<6;i++)h.push(q[0]+cos(i*PI/3+.12-tn)*r,q[1]+sin(i*PI/3+.12-tn)*r*.94);i=L.poly(h,AMA,3,{so:[2,1,1]});L.poly([q[0]-9,q[1]-9,q[0]+9,q[1]-9,q[0]+4,q[1]-r*.3,q[0]-r*.4,q[1]+1,q[0]-9,q[1]+3],AMA,4,{en:i});L.poly([q[0]+9,q[1]-1,q[0]+3,q[1]+2,q[0]-3,q[1]+r*.55,q[0]-4,q[1]+9,q[0]+9,q[1]+9],AMA,2,{en:i});L.ell(q[0],q[1],2.3*k,2.2*k,AMA,0,{li:-1});L.ell(q[0]+.6,q[1]+.9,1.3*k,1*k,AMA,1,{li:-1});
 var A1=[-43,-33,30,-24,-33,46.4,-22,-52,43,-41,-52,27],B1=[-23.4,-33,46.4,1,-33,50,2,-54,46.6,-21.4,-52,43],C1=[1.8,-33,50,23.6,-33,46.4,22,-51,43,2.8,-54,46.6],D1=[24.4,-33,46.2,41,-33,29,39,-49,26,22.8,-51,43];
 [[A1,3,51],[D1,2,57],[C1,3,55],[B1,3,53]].forEach(function(z,j){var g=G["j"+j]=bloque(L,quie(JP(z[0]),8,1.7,z[2]),{R:CON,t:z[1],bv:2,se:z[2]})});
 [[A1,0],[D1,1],[C1,2],[B1,3]].forEach(function(z){var a=z[0],b=[a[0],a[1]+2,a[2],a[3],a[4]+2,a[5],mz(a[3],a[6],.5),mz(a[4],a[7],.5),mz(a[5],a[8],.5),mz(a[0],a[9],.5),mz(a[1],a[10],.5),mz(a[2],a[11],.5)];carril(L,G["j"+z[1]],JP(b),{de:CON,se:20+z[1],ga:.76,d:1})});
 raja(L,G.j3,JP([-9,-34,49,-11,-40,48,-7,-44,47,-9,-51,46]),CON,{g:2});raja(L,G.j2,JP([14,-53,45,12,-47,46,15,-43,47]),CON)}
/* corona de conos, chueca, amarrada con cinta de precaución */
function corona(L,o,G,Q,rol){var c=o.co||{},k=o.k||1,a=rol+(c.a||0),q,b=c.bl||0,v=o.ci||[0,0],cy=c.y||0;
 if(o.fa===2){/* cuernos de toro */
  q=Q(1,31+cy*1.2,-10);G.c0=cono(L,q[0],q[1],a-.2,.8*k,{bl:-.2+b,ro:1});
  q=Q(-31,24+cy*.6,2);G.c1=cono(L,q[0],q[1],a-1.08,1.02*k,{bl:.75+b,so:[2,2,1]});
  q=Q(31,25+cy*.6,4);G.c2=cono(L,q[0],q[1],a+.98,.98*k,{bl:-.75+b})}
 else{q=Q(3,31+cy*1.3,-6);G.c0=cono(L,q[0],q[1],a+.16,1.08*k,{bl:.16+b});
  q=Q(-22,28.6+cy*.9,3);G.c1=cono(L,q[0],q[1],a-.36,.72*k,{bl:-.5+b,so:[2,1,1]});
  q=Q(23,28.6+cy,4);G.c2=cono(L,q[0],q[1],a+.62,.78*k,{ro:1,bl:b*.6})}
 var l=Q(-34,25,12),m1=Q(-20,24,19),m2=Q(0,28,22),r=Q(30,25,14);G.ci=cinta(L,[l[0],l[1],m1[0],m1[1],m2[0],m2[1],r[0],r[1]],2.7*k,{so:[0,2,1]});
 /* puntas sueltas en la sien */
 cinta(L,[l[0]+1,l[1],l[0]-7+v[0]*.4,l[1]+7+v[1]*.3,l[0]-9+v[0],l[1]+18+v[1],l[0]-16+v[0]*1.4,l[1]+26+v[1]],2.2*k,{b:.2});cinta(L,[l[0]+1,l[1],l[0]-9+v[0]*.6,l[1]+1+v[1]*.3,l[0]-17+v[0]*1.2,l[1]+7+v[1]*.8,l[0]-26+v[0]*1.6,l[1]+5+v[1]],2.2*k,{b:-.1});
 L.ell(l[0]+.5,l[1]+.3,3*k,3*k,AMA,3,{})}
/* ═════════ 05 · FASE 1 · EL QUE SALE DEL HOYO ═════════ */
/* orilla levantada: corona de losas quebradas. Atrás se les ve el corte con sus capas; adelante, la calle con pintura.
   [ángulo, medio ancho en grados, altura, tira hacia un lado] */
var PLA_A=[[184,13,16,-2],[211,12,24,3],[237,13,19,-3],[262,12,26,2],[287,12,17,-2],[312,12,13,3],[336,11,9,-2],[360,10,14,2]],
 PLA_F=[[14,12,15,2],[166,12,15,-2],[38,12,12,-3],[142,12,13,2],[62,12,14,2],[118,13,10,-2],[90,14,13,1]];
function aroP(E,a,r,z){return[E.po[0]+cos(a*RD)*E.po[2]*r,E.po[1]+sin(a*RD)*E.po[3]*r-z]}
function pozoAtras(L,E){var x=E.po[0],y=E.po[1],rx=E.po[2],ry=E.po[3],lv=E.lv==null?1:E.lv,g;
 [[196,.1,30],[222,-.3,34],[250,.2,30],[300,-.2,34],[330,.2,32],[352,-.1,26],[172,.15,24],[8,-.15,24]].forEach(function(c,i){var p=aroP(E,c[0],1.05,0);grieta(L,p[0],p[1],c[0]*RD+c[1],c[2],i+3)});
 PLA_A.forEach(function(p,i){var h=p[2]*lv,a=p[0],w=p[1],A1=aroP(E,a-w,1.02,-3),B1=aroP(E,a+w,1.02,-3),A2=aroP(E,a-w*.9,1.06,h*(.7+.3*hh(i,1,9))),B2=aroP(E,a+w*.8,1.06,h),q=quie([A1[0],A1[1],A2[0]+p[3],A2[1],(A2[0]+B2[0])/2+p[3],mn(A2[1],B2[1])-2-hh(i,4,4)*3,B2[0]+p[3],B2[1],B1[0],B1[1]],8,2.4,60+i),yb=(A1[1]+B1[1])/2,m=h+3;
  /* espesor hacia atrás */
  L.poly(mv(q,3,-2),ASF,4,{});
  L.poly(q,function(X,Y){var v=(yb-Y)/m+vn(X/5,Y/9,i)*.14;return v>.62?ASF:TIE},function(X,Y){var v=(yb-Y)/m+vn(X/5,Y/9,i)*.14;if(v>.62)return v>.9?4:v<.7?1:3;if(v>.54)return 1;var c=vn(X/2.3,Y/1.9,i+5);return v>.3?(c>.66?4:c<.3?1:2):(c>.74?2:1)},{li:0,lr:ASF})});
 g=L.ell(x,y,rx,ry,POZ,function(X,Y,A){return A.ny<-.55?2:A.ny<-.1?1:0},{li:-1});
 /* pared del fondo */
 L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry;var b2=(Y-y-8)/ry;return a*a+b*b<=1&&a*a+b2*b2>1&&Y<y},[x-rx,y-ry,x+rx,y],TIE,function(X,Y){var a=(X-x)/rx,b=sq(mx(0,1-a*a))*-ry+y,d=Y-b,c=vn(X/3,Y/2,5);return d<1.4?0:d<5?(c>.62?2:1):c>.55?1:0},{en:g});return g}
function pozoFrente(L,E){var lv=E.lv==null?1:E.lv;
 [[24,.2,20],[48,-.2,24],[76,.3,18],[104,-.3,18],[130,.1,24],[156,-.2,22]].forEach(function(c,i){var p=aroP(E,c[0],1.12,0);grieta(L,p[0],p[1],c[0]*RD+c[1],c[2],i+13)});
 PLA_F.forEach(function(p,i){var h=p[2]*lv,a=p[0],w=p[1],A1=aroP(E,a-w,.96,h*.7),B1=aroP(E,a+w,.96,h),mi=aroP(E,a+p[3],.95,h*1.15),B2=aroP(E,a+w*.96,1.17,0),A2=aroP(E,a-w*.96,1.17,0),mo=aroP(E,a,1.2,0),q=quie([A1[0],A1[1],mi[0],mi[1],B1[0],B1[1],B2[0],B2[1],mo[0],mo[1],A2[0],A2[1]],9,2,80+i);
  G=losa(L,q,[0,3],{t:a>120?3:2,bv:1.7,se:80+i,so:[0,2,1]});if(i===6)carril(L,G,[A2[0],mz(A1[1],A2[1],.42),B2[0],mz(B1[1],B2[1],.42),B2[0],mz(B1[1],B2[1],.78),A2[0],mz(A1[1],A2[1],.78)],{se:i,ga:.72});else if(i===3||i===2)carril(L,G,[A2[0]-6,mz(A1[1],A2[1],.42),B2[0]+6,mz(B1[1],B2[1],.42),B2[0]+6,mz(B1[1],B2[1],.8),A2[0]-6,mz(A1[1],A2[1],.8)],{se:i,ga:.6})});var G}
/* poste doblado: el fuste, la quebradura y el farol que cuelga. po={b:[x,y], a:giro, d:cuánto se dobla, l:balanceo del farol, on:luz} */
function poste(L,p){var M=marco(p.b[0],p.b[1],1,p.a),T=[0,8,0,-26,1,-40,-8-p.d*6,-52,-26-p.d*8,-54+p.d*8],q=M(T);
 L.tubo(tr3(q,[4.4,3.8,3.4,3,2.6]),MET,function(x,y,A){return A.w*-1<-.35?1:A.w<-.45?4:A.w<.25?3:2},{D:6});
 /* abolladura y zuncho */
 var z=M([0,-37]);L.ell(z[0],z[1],5,3,MET,function(x,y,A){return A.ny<0?3:1},{});L.tubo(tr3(M([-4,-12,4,-12]),2),MET,3,{});
 var f=[q[8],q[9]],N=marco(f[0],f[1],1,p.l);
 L.ln([f[0],f[1]].concat(N([-1,4])),NEG,1,{g:2});
 if(p.on)L.poly(N([-7,14,7,14,17,46,-17,46]),LUZ,function(x,y){return null},{});
 bloque(L,N([-4,3,4,3,10,10,11,15,-11,15,-10,10]),{R:MET,t:3,bv:1.6,tx:0});
 L.poly(N([-8.6,14,8.6,14,6,18.4,-6,18.4]),LUZ,p.on?function(x,y){return ab(x-f[0])<4?3:2}:0,{});
 /* cable pelón */
 var c=M([2,-41]);L.ln([c[0],c[1],c[0]+6,c[1]-6,c[0]+11+sin(p.w||0),c[1]-2,c[0]+15+sin(p.w||0)*2,c[1]-7],NEG,2,{sp:1});return f}
function brazoCerca(L,E){var J=E.J,e=J.ER,w=[J.FR[0]-2,J.FR[1]-34*E.fk],U=hueso(J.SR,e),A=hueso(e,w),g;
 bloque(L,U(quie([0,-20,60,-20,98,-13,104,8,60,18,0,20],14,2.4,90)),{t:2,bv:3,se:91});
 bloque(L,U(quie([26,-21,94,-15,98,-2,34,0],14,2,92)),{t:3,bv:2.4,se:93});
 /* codo: varillas a la vista entre las dos losas */
 L.ell(e[0]+2,e[1]+1,15,14,ASF,0,{});[[-8,-10,-13,2,-7,13],[0,-12,-4,1,1,13],[9,-10,8,2,11,12]].forEach(function(d){varilla(L,[e[0]+d[0],e[1]+d[1],e[0]+d[2],e[1]+d[3],e[0]+d[4],e[1]+d[5]],2,{})});
 /* antebrazo: una losa entera que se ensancha hacia nosotros, con la raya del carril a todo lo largo */
 bloque(L,A(quie([22,-20,70,-29,110,-32,112,28,70,23,16,17],16,2.6,95)),{t:2,bv:3,se:96});
 g=bloque(L,A(quie([20,-20,70,-29,108,-32,110,9,64,10,18,6],16,2.4,97)),{t:3,bv:3,se:98});
 carril(L,g,A([10,-13,120,-14,120,0,10,-3]),{se:4,ga:.84,d:1});grava(L,g,A([20,-20,108,-32,110,12,18,8]),10,7);
 varilla(L,A([52,30,58,40,50,45]),1.9,{});return A}
/* PUÑO plantado: nudillos al piso. El dorso se va hacia atrás, los dedos de concreto pesan adelante */
function puno(L,x,y,k,a,es,o){o=o||{};var M=marco(x,y,k,a,es),i,X,g,al=[1,0,-2,1],ds,v,r=11*k;
 L.poly(M([-48,0,48,0,46,28,-46,28]),CON,0,{});
 for(i=3;i>=0;i--){X=-50+i*25;bloque(L,M(quie([X+2,12+al[i],X+23.4,12+al[i],X+22.6,27+al[i],X+18,32+al[i],X+6,32+al[i],X+2.6,28+al[i]],10,2,110+i)),{R:CON,t:1,bv:2*k,se:111+i})}
 ds=bloque(L,M(quie([-46,-14,-40,-34,-30,-45,24,-47,40,-34,47,-12,42,-2,-42,-1],12,3,120)),{t:3,bv:3*k,se:121,so:[2,2,1]});
 bloque(L,M(quie([-42,-16,-36,-35,-28,-43,-8,-44,-12,-12],12,2.4,122)),{t:4,bv:2.4*k,se:123});
 carril(L,ds,M([-12,-48,4,-48,8,0,-11,0]),{se:8,ga:.84,d:1});v=M([32,-26,38,-38,34,-47]);varilla(L,v,1.8,{});
 [0,3,1,2].forEach(function(i){X=-50+i*25;var u=[1,-5,-6,0][i],h=[13,16,16,13][i];g=bloque(L,M(quie([X+.6,-9+u,X+5,-19+u,X+20,-19.6+u,X+24.6,-9+u,X+24.4,h-3,X+20,h+2,X+4.4,h+2,X+.4,h-3],11,2.4,130+i)),{R:CON,t:i===3?2:3,bv:3.4*k,se:131+i*3,so:[2,3,1]});
  if(i===1)raja(L,g,M([X+7,-26,X+10,-14,X+6,-6,X+11,2,X+9,8]),CON,{g:3});if(i===3)raja(L,g,M([X+20,-16,X+13,-8,X+16,1]),CON);if(i===0)L.poly(M([X+3,h-6,X+12,h-8,X+10,h+4,X+2,h+4]),CON,1,{en:g})});
 var pg=M([54,-14,57,6,42,22,14,25]),T1=hueso([pg[0],pg[1]],[pg[2],pg[3]]),T2=hueso([pg[2],pg[3]],[pg[4],pg[5]]),T3=hueso([pg[4],pg[5]],[pg[6],pg[7]]);
 bloque(L,T1([-20,-r*.9,90,-r,110,0,90,r,-10,r*.8]),{R:CON,t:2,bv:2.4*k,se:141});bloque(L,T2([-5,-r*.7,20,-r,80,-r,100,-r*.6,100,r*.6,80,r,10,r]),{R:CON,t:2,bv:2.4*k,se:143});g=bloque(L,T3([0,-r*.7,20,-r,80,-r*.9,105,-r*.4,105,r*.5,80,r*.9,10,r*.9]),{R:CON,t:3,bv:3*k,se:145,so:[1,2,1]});return M}
/* brazo de atrás: palma de losa y cinco varillas. ag 1 = clavadas en la orilla, 0 = garra abierta que gira con aH */
function brazoLejos(L,E){var J=E.J,U=hueso(J.SL,J.EL),A=hueso(J.EL,J.HL),e=J.EL,h=J.HL,i,ag=E.ag==null?1:E.ag,M=marco(h[0],h[1],1,E.aH||0);
 bloque(L,U(quie([-10,-15,60,-13,100,-9,100,9,50,13,-10,14],14,2,150)),{t:1,bv:2.4,se:151});
 L.ell(e[0],e[1],9,9,ASF,0,{});varilla(L,[e[0]-7,e[1]-5,e[0]+7,e[1]-5,e[0]+8,e[1]+7],1.6,{});varilla(L,[e[0]-7,e[1]-1,e[0]+2,e[1],e[0]+1,e[1]+8],1.6,{});
 bloque(L,A(quie([10,-10,60,-13,96,-15,100,14,56,13,12,10],14,2,152)),{t:2,bv:2.4,se:153});
 function dedos(){for(i=0;i<5;i++){var x=-14+i*6.8,d=(i-2)*1.6,g=[0,2,3,2,-1][i];varilla(L,M([x,0,x+mz((i-2)*3.4,d*.4,ag),mz(-10,-6-(i%2),ag),x+mz((i-2)*6.6,d+1,ag),mz(-19-g,4,ag),x+mz((i-2)*6,d,ag),mz(-28-g*1.6,14+g,ag)]),2.1,{so:[1,1,1]})}}
 if(ag<.5)dedos();bloque(L,M(quie([-17,-9,13,-11,17,2,14,8,-13,9,-17,4],9,1.8,155)),{R:CON,t:2,bv:2,se:156});if(ag>=.5)dedos()}
/* torso: lomo de calle rota, pecho de lajas en sombra, corbata de doble raya. Se angosta y se pierde en lo negro del pozo */
function torso(L,E){var J=E.J,T=J.T,B=J.B,W=J.W,g;
 L.poly(quie([W[0]-36,W[1]+16,T[0]-38,T[1]+16,J.SR[0]+22,J.SR[1]+22,J.SR[0]-2,J.SR[1]+12,J.SR[0]-4,J.SR[1]-16,B[0]-34,B[1]+8,B[0],B[1]-14,B[0]+40,B[1]-6,J.SL[0]+2,J.SL[1]-14,J.SL[0]+8,J.SL[1]+12,T[0]+46,T[1]+20,W[0]+38,W[1]+16],12,3,160),ASF,1,{});
 g=losa(L,quie([B[0]-42,B[1]+24,B[0]-34,B[1]-2,B[0]-10,B[1]-20,B[0]+2,B[1]-16,B[0]+6,B[1]+14],10,3.4,161),[5,4],{t:3,bv:2.6,se:162});grava(L,g,[B[0]-40,B[1]-20,B[0],B[1]-20,B[0],B[1]+20,B[0]-40,B[1]+20],12,5);
 g=losa(L,quie([B[0]+4,B[1]+12,B[0]+6,B[1]-26,B[0]+22,B[1]-30,B[0]+40,B[1]-14,B[0]+50,B[1]+16],10,3.4,163),[5,3],{t:3,bv:2.6,se:164,so:[2,2,1]});
 carril(L,g,[B[0]+12,B[1]-32,B[0]+22,B[1]-32,B[0]+30,B[1]+18,B[0]+18,B[1]+18],{se:7});
 g=losa(L,quie([J.SL[0]-38,J.SL[1]+14,J.SL[0]-32,J.SL[1]-22,J.SL[0]-10,J.SL[1]-24,J.SL[0]+10,J.SL[1]-6,J.SL[0]+6,J.SL[1]+18],10,3,165),[3,4],{t:2,bv:2.6,se:166});
 /* pecho */
 bloque(L,quie([T[0]-38,T[1]-8,T[0]-4,T[1]-4,T[0]-8,T[1]+24,T[0]-26,T[1]+30,T[0]-36,T[1]+18],10,2.4,167),{t:1,bv:2.4,se:168});
 bloque(L,quie([T[0]+3,T[1]-4,T[0]+44,T[1]-8,T[0]+42,T[1]+16,T[0]+24,T[1]+28,T[0]+5,T[1]+25],10,2.4,169),{t:1,bv:2.4,se:170});
 bloque(L,quie([W[0]-34,W[1]-20,W[0]-10,W[1]-24,W[0]-5,W[1]-20,W[0]-6,W[1]-4,W[0]-31,W[1]-6],9,2,171),{t:1,bv:2,se:172});
 bloque(L,quie([W[0]+7,W[1]-20,W[0]+34,W[1]-26,W[0]+33,W[1]-7,W[0]+8,W[1]-4],9,2,173),{t:1,bv:2,se:174});
 bloque(L,quie([W[0]-31,W[1]-4,W[0]-5,W[1]-2,W[0]-7,W[1]+16,W[0]-30,W[1]+14],9,2,175),{t:1,bv:2,se:176});
 bloque(L,quie([W[0]+9,W[1]-2,W[0]+34,W[1]-5,W[0]+34,W[1]+14,W[0]+8,W[1]+16],9,2,177),{t:1,bv:2,se:178});
 /* corbata: la doble raya de la avenida, con su nudo */
 [-1,1].forEach(function(s){L.tubo([T[0]-1+s*3.2,T[1]-8,1.9,T[0]-3+s*3.6,T[1]+20,2.1,W[0]+1+s*4.2,W[1]+16,2.7],AMA,function(x,y,A){var t=vn(x/3,y/3,5)>.76?1:A.w<0?3:2;return y>W[1]-2?t-1:t},{li:0})})}
function hombro(L,x,y,k,se,es){var M=marco(x,y,k,0,es||1);
 bloque(L,M(quie([-30,8,-28,-14,-10,-28,14,-26,30,-8,28,14,8,27,-18,24],10,3,se)),{t:3,bv:3,se:se+1,so:[2,3,1]});
 var g=losa(L,M(quie([-26,-2,-22,-20,-4,-31,18,-27,24,-10,4,-3],9,2.6,se+2)),[1,5],{t:4,bv:2.4,se:se+3});
 carril(L,g,M([-14,-28,-5,-32,4,-2,-8,0]),{se:se,ga:.76});return g}
/* contraluz de neón por tramos: [rampa,x0,x1,y0,y1,semilla] */
function luces(L,a){a.forEach(function(q){L.contra(function(X,Y,l,e){if(!e||X<q[1]||X>q[2]||Y<q[3]||Y>q[4])return null;var v=vn(X/50,Y/10,q[5]);return v>.48?[q[0],v>.64?2:1]:null})})}
/* losas que se paran alrededor del golpe: [ángulo, distancia, ancho, alto, avienta] desde el centro del impacto */
function astillas(L,x,y,a,k,se){a.forEach(function(p,i){var g=p[0]*RD,cx=x+cos(g)*p[1],cy=y+sin(g)*p[1]*.3,w=p[2]/2,h=p[3]*k,dx=cos(g)*h*.55+p[4],p1=quie([cx-w,cy+2,cx-w*.7+dx,cy-h*.8,cx-w*.1+dx*1.2,cy-h,cx+w*.8+dx,cy-h*.72,cx+w,cy+3],8,2.4,se+i);
 G=losa(L,p1,[cos(g)>0?-3:3,3],{t:3,bv:2,se:se+i});if(i%2===0)carril(L,G,[cx-w*.3,cy+4,cx-w*.2+dx,cy-h-3,cx+w*.35+dx,cy-h-3,cx+w*.3,cy+4],{se:i+3})});var G}
function base1(w){var b=sin(w),c=sin(w-.8);return{w:w,po:[132,196,106,24],lv:1,
 J:{W:[138,196],T:[144,146+b*1.2],B:[112,72+b*1.6],SR:[68,104+b*1.4],ER:[25,129+b],FR:[67,197],SL:[206,120+b*1.4],EL:[240,143+b*.6],HL:[228,176]},fk:.86,fa:.04,ag:1,aH:0,
 cz:{x:162,y:101+b*2,k:1,yaw:.42,pit:.24,rol:-.09+c*.01,ab:.1+c*.03,par:[.36,.4],mx:.3,my:0,cj:[0,0,0,0],co:{a:0,bl:c*.05,y:0},ci:[c*2,b*1.4]},
 pt:{b:[88,72+b*1.6],a:-.34+c*.015,d:1+c*.06,l:c*.09,on:1,w:w}}}
var D1={};
/* puñetazo al piso: se cuelga hacia atrás, suelta todo el lomo y el puño cae al frente */
D1.ata=[[-1,{}],
 [2,{J:{W:[-3,0],T:[-12,-4],B:[-8,4],SR:[-6,-16],ER:[-2,-46],FR:[-10,-140],SL:[4,6],EL:[2,4]},fk:-.06,fa:-.5,cz:{x:-14,y:4,yaw:-.1,pit:-.18,rol:.16,ab:.1,par:[-.1,-.1],cj:[1,1,1,1],co:{a:-.06},ci:[4,-2]},pt:{b:[-6,4],a:.22,l:-.3}},"io"],
 [3,{J:{W:[0,0],T:[2,0],B:[4,2],SR:[2,-14],ER:[6,-44],FR:[14,-116],SL:[4,-4],EL:[4,-6]},fk:.06,fa:.2,cz:{x:6,y:0,yaw:0,pit:.02,ab:.4,par:[-.3,-.3]},pt:{b:[2,2],a:-.2,l:.3}},"i"],
 [5,{J:{W:[3,0],T:[12,4],B:[10,-2],SR:[16,-2],ER:[25,-6],FR:[38,-9],SL:[12,2],EL:[8,-12],HL:[6,-1]},fk:.32,fa:-.05,cz:{x:26,y:-7,k:.03,yaw:.04,pit:-.02,rol:-.02,ab:.5,par:[-.2,-.24],my:.5,mx:.1,cj:[1.6,1.6,.8,.8],co:{a:.04,bl:-.3,y:5},ci:[-8,-16]},pt:{b:[8,0],a:-.42,d:-.35,l:.95}},"o"],
 [6,{J:{W:[3,1],T:[12,6],B:[10,1],SR:[16,1],ER:[25,-3],FR:[38,-8],SL:[12,4],EL:[8,-10],HL:[6,0]},fk:.3,fa:-.05,cz:{x:26,y:-4,k:.03,yaw:.04,pit:.02,rol:-.02,ab:.46,par:[-.2,-.24],my:.5,mx:.1,cj:[1,1,1,1],co:{a:.08,bl:.2,y:2},ci:[-5,-10]},pt:{b:[8,2],a:-.3,d:-.2,l:.4}}],
 [8,{J:{T:[6,3],B:[6,3],SR:[10,-4],ER:[10,-14],FR:[20,-14],SL:[4,0],EL:[4,-4]},fk:.12,cz:{x:9,y:-3,ab:.2,co:{a:.05},ci:[3,2]},pt:{b:[4,3],a:.06,l:-.3}},"io"],
 [11.5,{},"io"]];
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(typeof K==="function")return K(f,n,E,w);if(K)E=suma(E,claves(f,K));return E}
function fase1(st,f,n){var L=new Lz(264,232),E=pose1(st,f,n),J=E.J,w=E.w,gol=st==="ata"&&f>=5&&f<=8,t=f-5,fx=J.FR[0],fy=J.FR[1]+30*E.fk;
 pozoAtras(L,E);if(gol)[[.05,54],[-.25,46],[.3,40],[2.9,54],[3.3,46],[2.7,38]].forEach(function(g,i){grieta(L,fx+cos(g[0])*60,fy-6+sin(g[0])*20,g[0],g[1],i+2)});
 poste(L,E.pt);
 brazoLejos(L,E);fuga(L,[J.SL[0]+3,J.SL[1]-4,J.SL[0]+11,J.SL[1]-20,J.SL[0]+17,J.SL[1]-32],4.6,w/TAU*2,16);torso(L,E);mata(L,J.SL[0]-3,J.SL[1]-15,.9,w,3);
 if(!gol)cabeza(L,E.cz);brazoCerca(L,E);hombro(L,J.SR[0],J.SR[1],1,180);mata(L,J.SR[0]+22,J.SR[1]-20,1.05,w+1,5);if(gol)cabeza(L,E.cz);
 pozoFrente(L,E);
 if(gol){var z=[1,.94,.7,.4][t];L.ell(fx,fy-4,76,13,POZ,function(X,Y,A){return A.ny<-.4?1:0},{});
  astillas(L,fx,fy-4,[[196,76,30,48,-2],[-12,82,30,40,8],[172,82,22,28,-4]],z,300);
  polvo(L,[[fx-104-t*3,fy+1,3,fx-88-t*3,fy-5,8,fx-68,fy,6],[fx-106-t*3,fy,3,fx-90-t*3,fy-9,8,fx-70,fy-3,6]][t%2],2);polvo(L,[fx+66,fy,6,fx+84+t*2,fy-7,9,fx+102+t*3,fy+1,4],3)}
 puno(L,fx,J.FR[1],E.fk,E.fa,1,{});
 if(gol){var u=t+.7;[[-86,-84,5,1],[-100,-50,3.4,2],[98,-70,6.4,3],[116,-48,4,4],[-66,-110,3,5],[122,-24,3,6]].forEach(function(q){lasca(L,fx+q[0]*(.8+u*.12),fy+q[1]*(.8+u*.12)+u*u*6,q[2],q[3])});
  if(t<2)[[-2.98,40],[-2.62,34],[-.5,36],[-.14,42]].forEach(function(q){chispa(L,fx+cos(q[0])*66,fy-12+sin(q[0])*34,q[0],q[1]*(t?.6:1),t?1.6:2.8,LUZ)})}
 luces(L,[[NEO,120,264,20,150,31],[NEO,20,120,60,200,33],[AGU,196,264,60,130,37]]);
 return L}
/* ═════════ 06 · FASE 2 · SE TRAGÓ LA APLANADORA ═════════ */
/* RODILLO: tapa de cerca en (x,y), radio R, eje hacia la tapa de lejos (ex,ey), ro: giro. Todo lo que trae pegado gira con él */
function rodillo(L,o){var x=o.x,y=o.y,R=o.R,rx=R*(o.cr||.62),ex=o.ex,ey=o.ey,a=ex/rx,b=ey/R,q=a*a+b*b,ro=o.ro||0,g;
 function sup(X,Y){var u=(X-x)/rx,v=(Y-y)/R,h=u*a+v*b,D=h*h-q*(u*u+v*v-1);if(D<0)return null;var t=(h-sq(D))/q;if(t<0||t>1)return null;return[t,at(v-b*t,u-a*t)]}
 g=L.f(function(X,Y){return!!sup(X,Y)},[mn(x,x+ex)-rx-1,mn(y,y+ey)-R-1,mx(x,x+ex)+rx+1,mx(y,y+ey)+R+1],function(X,Y){var s=sup(X,Y),h=s[1]+ro,c=vn(s[0]*5+3,md(h,TAU)*2.2,9);if(s[0]>.4&&s[0]<.56&&md(h,TAU/3)<1.25&&vn(s[0]*22,h*7,4)<.72)return AMA;return c>.8?NEG:MET},
  function(X,Y){var s=sup(X,Y),t=s[0],h=s[1],k=h<-1.35?3:h<-1.02?4:h<-.55?3:h<-.05?2:h<.75?1:2,H=h+ro,c=vn(t*5+3,md(H,TAU)*2.2,9);if(c>.8)return h<-.5?2:1;if(t<.07||t>.93)return mn(4,k+1);if(ab(t-.1)<.022||ab(t-.9)<.022)return mx(0,k-2);if(ab(md(H+.4,TAU)-.4)<.05)return mx(0,k-1);var r=vn(t*16,md(H,TAU)*3,17);return cl(r>.8?k+1:r<.2?k-1:k,1,4)},{so:o.so});
 /* tapa: aro de acero, disco hundido con gajos de peligro, masa con tornillos */
 var c=L.ell(x,y,rx,R,MET,function(X,Y,A){var d=sq(A.d),v=-.6*A.nx-.75*A.ny;return d>.93?(v>.1?4:v>-.5?3:2):d>.84?(v>.2?3:v>-.4?2:1):d>.8?0:v<-.1?2:1},{lr:MET});
 L.f(function(X,Y){var u=(X-x)/rx,v=(Y-y)/R,d=sq(u*u+v*v);return d<.77&&d>.47},[x-rx,y-R,x+rx,y+R],function(X,Y){return md(at((Y-y)/R,(X-x)/rx)+ro,TAU/6)<TAU/12?AMA:NEG},function(X,Y){var u=(X-x)/rx,v=(Y-y)/R,e=u+v;return(md(at(v,u)+ro,TAU/6)<TAU/12?2:1)+(e>.25?1:0)},{en:c});
 L.f(function(X,Y){var u=(X-x)/rx,v=(Y-y)/R;return u*u+v*v<.2},[x-rx,y-R,x+rx,y+R],MET,function(X,Y){var u=(X-x)/rx,v=(Y-y)/R;return u*u+v*v>.15?(u+v>0?1:4):u+v>.18?2:3},{en:c});
 for(var i=0;i<6;i++){var n=i/6*TAU-ro+.3;L.ell(x+cos(n)*rx*.63*1.4*.0+cos(n)*rx*.3,y+sin(n)*R*.3,1.3,1.5,NEG,0,{en:c})}return g}
/* pata de losas: cadera, rodilla, tobillo; pezuña de guarnición */
function pata(L,H,K,T,k,t,se,o){o=o||{};var U=hueso(H,K),D=hueso(K,T),a=o.a||0,g;
 bloque(L,U(quie([-20,-13*k,40,-15*k,100,-9*k,106,0,100,9*k,40,14*k,-16,13*k],12,2.2,se)),{t:t,bv:2.6*k,se:se});
 L.ell(K[0],K[1],9*k,9*k,ASF,0,{});varilla(L,[K[0]-7*k,K[1]-6*k,K[0]-1,K[1]-2,K[0]-6*k,K[1]+7*k],1.6,{});varilla(L,[K[0]+1,K[1]-8*k,K[0]+6*k,K[1],K[0]+1,K[1]+8*k],1.6,{});
 bloque(L,D(quie([10,-9*k,60,-10*k,96,-13*k,104,13*k,60,11*k,12,9*k],12,2,se+3)),{t:t,bv:2.4*k,se:se+4});
 var M=marco(T[0],T[1],k,a);bloque(L,M(quie([-14,-4,12,-5,18,4,20,13,-17,13,-17,3],9,1.6,se+6)),{R:CON,t:t,bv:2*k,se:se+7,so:[0,2,1]});
 [[0,3],[8,4]].forEach(function(v){L.ln(M([v[0],v[1],v[0]+1.6,13]),CON,0,{on:1})})}
/* humo de escape: bocanadas que crecen y se acuestan con el viento */
function humo(L,x,y,ph,k,dx,n){var i,B=[],o={fx:1,li:-1};n=n||6;for(i=0;i<n;i++){var u=(i+md(ph,1))/n,r=(2.4+u*8.6)*k*(u>.8?(1-u)*5:1);if(r<1)continue;B.push([x+dx*u*u+sin(u*7+i%2)*2.4*u,y-u*46*k,r])}
 [[0,0,1.12,1,0,1],[0,0,.96,.88,1,0],[-.14,-.2,.74,.62,2,0],[-.26,-.4,.42,.3,3,3.2]].forEach(function(q){B.forEach(function(b){if(b[2]>q[5]*(q[5]>1?1:.1))L.ell(b[0]+b[2]*q[0],b[1]+b[2]*q[1],b[2]*q[2]+(q[4]?0:.8),b[2]*q[3]+(q[4]?0:.8),HUM,q[4],o)})})}
/* tubo de escape con tapa que brinca */
function escape(L,x,y,a,l,k,tp){var M=marco(x,y,k,a);L.tubo(tr3(M([0,6,0,-l*.5,0,-l]),[4.6*k,4.2*k,4.2*k]),MET,function(X,Y,A){return A.w<-.5?1:A.w<-.05?2:A.w<.45?3:1},{so:[2,1,1]});
 L.tubo(tr3(M([0,-l*.22,0,-l*.62]),5.6*k),VAR,function(X,Y,A){if(md(A.s,5)<1.6&&ab(A.w)<.6)return 0;return A.w<-.4?1:A.w<.1?2:A.w<.5?3:1},{});
 L.poly(M([-6,-l+2,6,-l+2,6.4,-l-2.6,-6.4,-l-2.6]),MET,function(X,Y){return X<x-2?2:3},{});var q=M([0,-l-2.6]);L.ell(q[0],q[1],5.4*k,1.8*k,POZ,0,{li:-1});
 var N=marco(M([-6,-l-3])[0],M([-6,-l-3])[1],k,a-(tp||.5));L.poly(N([0,-1.4,12,-1.4,12,1,0,1]),MET,3,{});return q}
/* torreta: domo ámbar con el espejo que da vuelta */
function torreta(L,x,y,k,ph){L.poly([x-9*k,y+4,x+9*k,y+4,x+7.4*k,y-1,x-7.4*k,y-1],NEG,2,{});var g=L.f(function(X,Y){var u=(X-x)/(6.6*k),v=(Y-y)/(10*k);return v<=0&&u*u+v*v<=1},[x-8*k,y-11*k,x+8*k,y+1],NAR,function(X,Y){var u=(X-x)/(6.6*k);return u<-.5?4:u<.4?3:2},{});
 var s=sin(ph),v=cos(ph);if(v>-.3)L.rec(x+s*4*k-1.6*k,y-7.6*k,3.4*k,6*k,LUZ,3,{en:g});
 [[-1,-.5],[-1.15,-1.1],[1,-.5],[1.15,-1.1],[-.45,-1.5],[.45,-1.5]].forEach(function(r,i){if((i<2||i===4)!==(s<0))return;var l=hh(i,3,3)*3+4,X=x+r[0]*10*k,Y=y+r[1]*9*k;L.ln([X,Y,X+r[0]*l,Y+r[1]*l*.8],LUZ,i%2?2:1,{fx:1})})}
/* barrera de obra partida: tablas rayadas con su farolito, colgada del pescuezo */
function barrera(L,p,w,se,o){var A=hueso([p[0],p[1]],[p[2],p[3]]),l=Math.hypot(p[2]-p[0],p[3]-p[1]),q=A([0,-w,30,-w,62,-w,100,-w,97,-w*.3,101,w*.2,98,w,60,w,28,w,0,w,2,0]),g=L.poly(q,function(X,Y){var u=((X-p[0])*(p[2]-p[0])+(Y-p[1])*(p[3]-p[1]))/l,v=(-(X-p[0])*(p[3]-p[1])+(Y-p[1])*(p[2]-p[0]))/l;return md(u+v*.9,15)<7.5?NAR:BLA},function(X,Y){var u=((X-p[0])*(p[2]-p[0])+(Y-p[1])*(p[3]-p[1]))/l,v=(-(X-p[0])*(p[3]-p[1])+(Y-p[1])*(p[2]-p[0]))/l,n=md(u+v*.9,15)<7.5,e=v<-w+1.6?1:v>w-2?-1:0;return n?3+e:2+(e<0?-1:0)},o||{});
 [[4,0],[95,0]].forEach(function(z){var b=A([z[0],z[1]]);L.ell(b[0],b[1],1.6,1.6,NEG,0,{li:-1})});return A}
/* cuerpo de toro entre la cadera R y la joroba B */
function lomo(L,E){var J=E.J,A=hueso(J.R,J.B),g,i,q;
 L.poly(A(quie([-16,-12,16,-26,62,-36,100,-34,126,-10,130,40,100,62,58,58,16,48,-14,30],14,3,200)),ASF,1,{});
 /* panza */
 bloque(L,A(quie([12,30,52,34,54,56,18,48],10,2,201)),{t:1,bv:2.2,se:202});bloque(L,A(quie([56,36,100,40,98,62,58,58],10,2,203)),{t:1,bv:2.2,se:204});
 /* costillar */
 bloque(L,A(quie([22,2,52,4,52,34,18,30],10,2.2,205)),{t:2,bv:2.4,se:206});bloque(L,A(quie([55,2,92,-2,92,38,56,34],10,2.2,207)),{t:2,bv:2.4,se:208});
 /* anca */
 g=losa(L,A(quie([-16,-10,-2,-22,20,-28,26,-4,22,20,2,30,-14,20],10,3,209)),[3,4],{t:3,bv:2.8,se:210});carril(L,g,A([-20,-6,28,-16,28,-6,-20,4]),{se:12});grava(L,g,A([-14,-20,24,-24,22,20,-10,22]),8,12);
 /* cofre de la aplanadora: lámina doblada, remaches, rejilla */
 g=bloque(L,A([22,-25,40,-33,63,-39,78,-38,80,-8,60,1,38,4,25,-2]),{R:AMA,t:2,bv:2.2,tx:0,se:211,so:[2,3,1]});
 L.poly(A([23,-25,40,-32,63,-38,78,-37,78,-31,62,-31,40,-24,25,-17]),AMA,3,{en:g});L.ln(A([25,-16,40,-23,62,-30,79,-30]),AMA,1,{en:g});
 L.poly(A([44,-20,72,-25,73,-9,46,-3]),NEG,1,{en:g});for(i=0;i<5;i++){L.ln(A([48+i*5.4,-20-i*.9,49+i*5.4,-5-i*1.1]),AMA,i<2?3:2,{en:g})}
 [[28,-9],[33,2],[38,-20]].forEach(function(z){q=A(z);L.pt(q[0],q[1],AMA,4,{en:g});L.pt(q[0]+1,q[1]+1,AMA,0,{en:g})});
 L.poly(A([25,-6,38,-1,60,-4,80,-12,80,-5,60,2,38,5,25,0]),function(X,Y){return md(X+Y,8)<4?NEG:AMA},function(X,Y){return md(X+Y,8)<4?1:2},{en:g});
 /* lomo de calle antes de la cabeza */
 g=losa(L,A(quie([76,-34,92,-46,118,-40,130,-14,118,6,84,0],10,3,213)),[3,5],{t:3,bv:2.8,se:214,so:[-2,3,1]});carril(L,g,A([84,-50,96,-50,104,8,92,8]),{se:15});return A}
/* cola: cable con puntas de cinta */
function cola(L,E){var p=E.co2;L.tubo(tr3(p,[3,2.6,2.2,2]),NEG,function(x,y,A){return A.w<-.1?3:2},{});var n=p.length,x=p[n-2],y=p[n-1],v=E.cv||[0,0];
 [[-13,-7],[-15,3],[-8,12]].forEach(function(d,i){cinta(L,[x,y,x+d[0]*.5+v[0]*.3,y+d[1]*.4-1,x+d[0]+v[0],y+d[1]+v[1],x+d[0]*1.5+v[0]*1.6,y+d[1]*1.3+(i%2?-3:3)+v[1]],2.1,{b:i===2?-.2:.1,de:i*4})});L.ell(x,y,3,3,MET,3,{})}
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6);return{w:w,
 J:{R:[46,116+b*.8],B:[116,92+b*1.6],HF:[102,128+b*1.4],KF:[112,168+b*.6],TF:[104,210],HT:[42,140+b],KT:[56,172],TT:[36,211],HF2:[126,140],KF2:[140,170],TF2:[136,204],HT2:[66,142],KT2:[82,168],TT2:[72,204]},
 ro_:{x:160,y:187,R:36,ex:58,ey:-13,ro:w/TAU*(TAU/3)},
 cz:{fa:2,x:182,y:104+b*1.8,k:.96,yaw:.46,pit:.3,rol:-.04+c*.015,ab:.1,par:[.26,.28],mx:.3,my:.2,cj:[0,0,.4,.4],co:{a:0,bl:c*.05,y:0},ci:[-4+c*2,b*1.4],quijada:false,argolla:.01+c},
 co2:[34,112+b,20,104+c*2,14,90+c*3,18,78+d*3],cv:[c*2,d*2],hu:w/TAU}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(typeof K==="function")return K(f,n,E,w);if(K)E=suma(E,claves(f,K));return E}
function fase2(st,f,n){var L=new Lz(264,232),E=pose2(st,f,n),J=E.J,w=E.w,r=E.ro_,A,G,e1,e2,q;
 A=hueso(J.R,J.B);e1=A([40,-30]);e2=A([64,-36]);
 cola(L,E);
 pata(L,J.HT2,J.KT2,J.TT2,.84,1,230);pata(L,J.HF2,J.KF2,J.TF2,.84,1,240);
 q=escape(L,e2[0]+4,e2[1]+4,-.2,44,.94,.5+sin(w*3)*.3);humo(L,q[0],q[1]-2,E.hu+.4,.86,-34);
 q=escape(L,e1[0]-2,e1[1]+4,-.3,42,1.06,.5+cos(w*3)*.3);humo(L,q[0],q[1]-2,E.hu,1,-34);
 lomo(L,E);
 pata(L,J.HT,J.KT,J.TT,1.08,3,250);
 q=A([104,-46]);torreta(L,q[0],q[1]+3,1.05,w*2);
 pata(L,J.HF,J.KF,J.TF,1.24,3,260);
 G=cabeza(L,E.cz);
 rodillo(L,r);dientesA(L,G.Q,E.cz.k,-28,1.7);
 luces(L,[[NEO,120,264,20,150,31],[NEO,0,120,60,200,33],[AGU,196,264,60,210,37]]);
 return L}
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJO,BOC,LUZ,AGU,NEO],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7,hunde:14,sale:14},VUE={tele:[.5,1],esp:[.334,.75]};
var NF={idle:12,ata:12};
TALLER.bache={fases:[{w:264,h:232,ox:132,oy:224,cara:[165,95],nf:NF,cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},{w:264,h:232,ox:132,oy:224,cara:[186,100],nf:NF,cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase2(st,f,n))}}]};
})();
