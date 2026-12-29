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
 for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){i=y*w+x;if(en&&en.indexOf(this.l[i])<0)continue;if(no&&no.indexOf(this.l[i])>=0)continue;if(op.sb&&this.r[i])continue;var X=x+.5-ox,Y=y+.5-oy;if(this.cp&&!this.cp(X,Y))continue;if(!te(X,Y))continue;if(op.cl&&!op.cl(X,Y))continue;var v=fn?fo(X,Y,A):fo;if(v==null)continue;S[i]=st;I.push(i);Tn.push(v)}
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
 var w=this.w,h=this.h,en=op.en?[].concat(op.en):null,id=op.g2||++this.n,fn=typeof t==="function",N=P.length;for(i=0;i<N;i++)for(var j=0;j<(op.g||1);j++){var X=P[i][0]+(op.gx?j:0),Y=P[i][1]+(op.gx?0:j);if(X<0||Y<0||X>=w||Y>=h||this.cp&&!this.cp(X,Y))continue;var k=Y*w+X;if(en&&en.indexOf(this.l[k])<0)continue;if(op.on&&!this.r[k])continue;if(op.sb&&this.r[k])continue;var v=fn?t(i/(N-1||1),i,j):t;if(v==null)continue;this.r[k]=R;this.t[k]=cl(rd(v),0,R.length-1);if(!op.mg&&!en)this.l[k]=id;this.k[k]=op.fx?3:0}return id};
Z.pt=function(x,y,R,t,op){op=op||{};var X=fl(x+this.ox),Y=fl(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h||this.cp&&!this.cp(X,Y))return this;var i=Y*this.w+X;if(op.en&&[].concat(op.en).indexOf(this.l[i])<0)return this;if(op.on&&!this.r[i])return this;this.r[i]=R;this.t[i]=cl(t,0,R.length-1);if(op.fx){this.k[i]=3;this.l[i]=++this.n}else if(!op.en&&(!this.l[i]||op.g))this.l[i]=op.g||++this.n;return this};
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
 OJ2=["#12060d","#5e1018","#cf3a18","#ff941e","#ffdc58","#ffffff"],       /* ojo encendido */
 OJ3=["#2a0a12","#d2401a","#ff9a22","#ffe070","#fff7cc","#ffffff"],       /* ojo al rojo blanco */
 LAV=["#2e0814","#7c1620","#d63c14","#ff7f16","#ffc639","#fff4b4"],       /* lava */
 CHA=["#07050e","#151021","#2a1e3b","#4d3a60","#9a82ab","#ecdcea"],       /* chapopote */
 VAH=["#36101a","#8e2a1e","#dc5a20","#ff9d38","#ffe08a"],                 /* varilla caliente */
 BOC=["#0a0412","#220a21","#481431","#7d2540"],                           /* adentro de la boca */
 PLA=["#0f2226","#1d4a38","#3a7a3c","#79ad3f","#c8d95a"],                 /* quelite que ya le creció */
 PLT=["#0b2030","#1a4a55","#2f7f7c","#63b8a2","#b8ecc8"],                 /* tubo de drenaje */
 AGU=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],                 /* agua de la fuga y contraluz frío */
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],                 /* contraluz rosa */
 LUZ=["#8a4720","#ffb92e","#ffe988","#fffbe0"],                           /* foco */
 POZ=["#05030b","#0c0818","#171027","#261a38"],                           /* lo hondo */
 HUM=["#2b2140","#4c3a68","#756394","#a78fbe","#d9c6e0"],                  /* humo de escape */
 POL=["#30233f","#6d5b6e","#a8937f","#dccbaa","#fff3d6"];                 /* polvo */
/* ═════════ 03 · PINCELES ═════════ */
/* despostilla: mete puntos en cada lado y los hunde un poco; se aplica en medidas de la pieza para que viaje con ella. pa: paso, am: hondura */
function quie(p,pa,am,se){var o=[],n=p.length,i,ar=0,j;for(i=0;i<n;i+=2){j=(i+2)%n;ar+=p[i]*p[j+1]-p[j]*p[i+1]}var sg=ar>0?-1:1;
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=p[j]-p[i],ey=p[j+1]-p[i+1],l=Math.hypot(ex,ey)||1,m=rd(l/pa),nx=ey/l*sg,ny=-ex/l*sg;o.push(p[i],p[i+1]);
  for(var q=1;q<m;q++){var u=(q+(hh(i,q,se)-.5)*.7)/m,h=hh(q,i,se+7),d=h>.62?am*(.5+h*.7):h<.25?-am*.25:am*.12;o.push(p[i]+ex*u+nx*d,p[i+1]+ey*u+ny*d);if(h>.8)o.push(p[i]+ex*(u+1.6/l)+nx*d*.2,p[i+1]+ey*(u+1.6/l)+ny*d*.2)}}return o}
function cen(p){var x=0,y=0,n=p.length/2;for(var i=0;i<p.length;i+=2){x+=p[i]/n;y+=p[i+1]/n}return[rd(x),rd(y)]}
/* bloque labrado: cada canto recibe luz según hacia dónde mira; el grano va anclado al centro de la pieza */
function bloque(L,p,o){o=o||{};var n=p.length,E=[],ar=0,i,j;for(i=0;i<n;i+=2){j=(i+2)%n;ar+=p[i]*p[j+1]-p[j]*p[i+1]}var sg=ar>0?1:-1,bv=o.bv==null?2.2:o.bv,t0=o.t==null?3:o.t,se=o.se||1,R=o.R||ASF,tx=o.tx==null?1:o.tx,A0=cen(p),M=R.length-1,mi=o.mi==null?1:o.mi;
 for(i=0;i<n;i+=2){j=(i+2)%n;var ex=p[j]-p[i],ey=p[j+1]-p[i+1],l=Math.hypot(ex,ey)||1,nx=ey/l*sg,ny=-ex/l*sg;E.push([p[i],p[i+1],nx,ny,-.6*nx-.8*ny,ex/l,ey/l,l])}var bx=cj(p),hl=o.hl==null?cl(mn(bx[2]-bx[0],bx[3]-bx[1])*.24,1.5,9):o.hl;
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
 var ro=fa===3?1:0,f3=[9,4,31,8.6,32,16,29,29,12,36,5,23];if(ro){L.poly(P(f3),LAV,function(x,y){return vn(x/4,y/3,3)>.5?4:3},{});f3=f3.map(function(v,i){return i%3===0?v+4:i%3===1?v+5:v+2})}G.f3=bloque(L,quie(P(f3),9,1.8,15),{t:3,bv:2.2,se:16});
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
  if(ro&&j===0)L.poly(P([s*38,-17,18,s*13,-20,34,s*11,-30,34,s*22,-38,30,s*37,-33,17]),LAV,3,{});
  G["p"+j]=bloque(L,quie(P([s*38,-17,18,s*27,-21,29,s*13,-20,34,s*11,-30,34,s*22,-39,30,s*37,-33,17]),9,1.6,25+j),{t:e[1],bv:2,se:27+j,so:null})});
 /* boca por dentro */
 var bA=[-31,-26,29,-12,-26,34,12,-26,34,31,-26,28];L.poly(P(bA).concat(JP([35,-33,26,12,-34,38,-12,-34,38,-36,-33,28])),fa===3?LAV:BOC,fa===3?function(x,y){var u=(y-Q(0,-25,34)[1])/(JQ(0,-33,38)[1]-Q(0,-25,34)[1])+(vn(x/6,y/4,9)-.5)*.34;return u<.2?1:u<.42?2:u<.66?3:u<.95?4:5}:function(x,y){return vn(x/6,y/4,9)>.72?1:0},{});
 /* garganta con lengua de tierra cuando grita */
 if((o.ab||0)>.25&&fa!==3){var lg=JP([-24,-33,26,-16,-29,16,14,-29,16,22,-33,26,16,-33,40,0,-32,45,-14,-33,40]),bg=L.cur(lg,BOC,2,{});L.poly(JP([-14,-31,30,-2,-29,24,-1,-31,42,-10,-32,38]),BOC,3,{en:bg});L.ln(JP([1,-29,18,1,-31,44]),BOC,1,{en:bg})}
 if(o.quijada!==false)dientesA(L,Q,k,-24,fa===3?1.4:1);
 if(o.antesLabio)o.antesLabio(G,k);
 /* labio de arriba: canto roto de la calle */
 G.labio=bloque(L,P([-30,-19,29,-12,-18,35,12,-18,35,30,-19,28,31,-27,28,24,-30,30,17,-27,33,10,-31,35,3,-27.6,36,-5,-31.4,36,-12,-27.6,35,-19,-31,32,-26,-28,30,-32,-29,27]),{t:2,bv:1.6,se:31});
 nariz(L,P,Q,k);if(o.argolla){var ar=Q(0,-31,43),ag=o.argolla;L.f(function(x,y){var u=(x-ar[0]-(y-ar[1])*.12*sin(ag))/(7*k),v=(y-ar[1])/(7.6*k),d=sq(u*u+v*v);return d<=1&&d>.6},[ar[0]-10*k,ar[1]-10*k,ar[0]+10*k,ar[1]+10*k],MET,function(x,y){var v=-(x-ar[0])*.6-(y-ar[1])*.8;return v>3*k?4:v>-1*k?3:v>-4*k?2:1},{so:[1,2,1]})}
 /* cejas: topes */
 var cj=o.cj||[0,0,0,0];[[-1,0],[1,1]].forEach(function(e){var s=e[0],j=e[1],al=cj[j],gi=cj[2+j],a=Q(s*3.4,3.4+al-gi*3,38),b=Q(s*20,9+al,36),c=Q(s*37,12+al*.7+gi*4,24);G["cj"+j]=tope(L,[a[0],a[1],6*k,b[0],b[1],6.6*k,c[0],c[1],4.8*k],{so:[1,3,1],de:s<0?0:5})});
 if(fa===3)[[G.sien,[-36,2,22,-37,-4,12,-34,4,2,-37,-2,-10],2],[G.f1,[-30,8,24,-22,14,21,-24,21,18,-15,30,15],2],[G.f3,[14,31,15,18,22,18,13,15,22,24,8,26],2],[G.f2,[-1,32,16,2,24,21,-2,16,26,1,5,31],1],[G['p0'],[-34,-22,20,-27,-26,26,-24,-33,28],2],[G['p1'],[34,-20,18,26,-26,27,20,-34,30],1]].forEach(function(q){vena(L,q[0],P(q[1]),q[2])});
 if(o.corona!==false)corona(L,o,G,Q,rol);
 if(o.quijada!==false)quijada(L,o,G,JQ,JP,k);
 return G}
/* dientes de arriba: puntas de varilla. y0: de dónde salen, e: qué tanto */
function dientesA(L,Q,k,y0,e,R){[[-24,8],[-15,10.5],[-5,7],[8,11],[17,7.5],[26,9]].forEach(function(d,j){var a=Q(d[0],y0,32),b=Q(d[0]+(j%2?1.4:-1),y0-d[1]*e,33);varilla(L,[a[0],a[1],b[0],b[1]],[2.2*k,1.7*k],{R:R})})}
/* ojo de ámbar viejo: párpado de asfalto que pesa, iris que arde por abajo, chispa de luz */
function ojo(L,Q,s,o){var c=Q(s*19.5,-5,29),a=Q(s*8,-5,33),b=Q(s*31,-5,24),rx=ab(b[0]-a[0])/2,k=o.k||1,ry=8*k,X=(a[0]+b[0])/2,Y=c[1],p=o.par==null?.3:(o.par[s<0?0:1]),m=(o.mx||0)*rx*.36,n=(o.my||0)*2.4*k,r0=o.rol||0,E=o.ojos||OJO,g;
 L.ell(X,Y,rx+1.6,ry+1.4,ASF,0,{li:-1});
 g=L.ell(X,Y,rx,ry,E,function(x,y,A){return A.ny<-.3?2:A.ny>.5||A.nx*s*-1>.72?4:3},{li:-1});
 var pz=o.pu||1;L.ell(X+m,Y+.6*k+n,rx*.52*pz,ry*.62*pz,E,2,{en:g});L.ell(X+m,Y+1.6*k*pz+n,rx*.42*pz,ry*.46*pz,E,1,{en:g});
 L.ell(X+m,Y+.8*k*pz+n,mx(1.4,rx*.26*pz),ry*.42*pz,E,0,{en:g});
 L.rec(fl(X+m-rx*.34),fl(Y-1.6*k+n),2,2,E,5,{en:g});L.pt(X+m+rx*.3,Y+3.4*k+n,E,4,{en:g});
 /* párpado: laja que baja; su filo va inclinado hacia la nariz */
 var y0=Y-ry-2,h=(ry*2+2)*p,t=s*2.2*k;L.poly([X-rx-3,y0-3,X+rx+3,y0-3,X+rx+3,y0+h-t,X-rx-3,y0+h+t],ASF,function(x,y){return y>y0+h-t*(x-X)/rx-2?1:2},{en:g});
 L.ln([X-rx-1,y0+h+t,X+rx+1,y0+h-t],E,0,{en:g});return g}
/* nariz de cascote: puente, bola de tres caras y dos poros */
function nariz(L,P,Q,k){var g=L.poly(P([-5,5,33,-8,-3,33,-14,-11,33,-15,-18,35,-10,-23.6,38,-3,-26,41,5,-25.6,41,12,-22,37,16,-16,33,13,-9,32,7,-3,32,5,5,33]),ASF,3,{so:[2,2,1]});
 L.poly(P([-5,5,33,-8,-3,33,-14,-11,33,-15,-17,35,-6,-19,46,-2,-10,45,-1,5,35]),ASF,4,{en:g});L.poly(P([-10,-9,37,-13,-14,36,-8,-16.6,43,-4,-10,44]),ASF,5,{en:g});L.poly(P([-4.6,4,33,-6,-3,35,-3.4,-4,37,-2.4,4,34]),ASF,5,{en:g});
 L.poly(P([5,5,33,2,5,35,3,-8,45,5,-18,46,15,-18,36,16,-12,31,8,-3,31]),ASF,2,{en:g});L.poly(P([9,-10,38,14,-10,33,15,-17,34,10,-18,40]),ASF,1,{en:g});
 L.poly(P([-15,-18,35,-6,-19,46,5,-18.4,46,15,-18,35,8,-28,39,-6,-28,39]),ASF,1,{en:g});
 raja(L,g,P([-7,-9,40,-3,-12,45,-4.4,-15.6,46,.6,-18,46]),ASF,{b:5});
 [[-9,-3.4],[3,8.6]].forEach(function(z){L.poly(P([z[0],-20.4,42,z[1],-20.6,43,z[1]-1,-24,41,z[0]+1,-23.4,40]),ASF,0,{en:g})})}
/* quijada de banqueta: sobresale, guarnición pintada de amarillo, dientes de varilla y una tuerca de oro */
function quijada(L,o,G,JQ,JP,k){var i,t=o.ti||0;
 G.jl=bloque(L,quie(JP([-43,-33,30,-43,-52,27,-41,-48,-2,-39,-30,-4]),11,1.8,41),{R:CON,t:3,bv:1.8,se:42});carril(L,G.jl,JP([-43,-31,31,-43,-41,29,-41,-39,-4,-39,-28,-6]),{de:CON,se:9});
 L.poly(JP([-43,-33,30,-24,-33,46,0,-33,50,23,-33,46,41,-33,29,35,-33,22,18,-33,34,0,-33,38,-18,-33,35,-37,-33,24]),AMA,function(x,y){return(vn(x/5,y/3,6)>.74?2:4)-(o.fa===3?1:0)},{lr:CON});
 [[-34,13,-3,2.5],[-25,19,2,2.7],[-14.6,14,-1.6,2.5],[8,17,2.6,2.7],[18,21,-2.4,2.6],[29,13,3,2.4]].forEach(function(d,j){var z=44-Math.pow(ab(d[0])/40,2)*15,a=JQ(d[0],-34,z),b=JQ(d[0]+d[2]*.3,-34+d[1]*.6,z+1.6),c=JQ(d[0]+d[2],-34+d[1],z+.6);varilla(L,[a[0],a[1],b[0],b[1],c[0],c[1]],d[3]*k,{so:[2,1,1]});L.ell(c[0]-.4,c[1]-.6*k,1.5*k,1*k,o.fa===3?LAV:VAR,4,{li:-1})});
 var q=JQ(-3.4,-26,46),r=6*k,h=[],tn=o.rol||0;for(i=0;i<6;i++)h.push(q[0]+cos(i*PI/3+.12-tn)*r,q[1]+sin(i*PI/3+.12-tn)*r*.94);var TU=o.fa===3?MET:AMA;i=L.poly(h,TU,3,{so:[2,1,1]});L.poly([q[0]-9,q[1]-9,q[0]+9,q[1]-9,q[0]+4,q[1]-r*.3,q[0]-r*.4,q[1]+1,q[0]-9,q[1]+3],TU,4,{en:i});L.poly([q[0]+9,q[1]-1,q[0]+3,q[1]+2,q[0]-3,q[1]+r*.55,q[0]-4,q[1]+9,q[0]+9,q[1]+9],TU,2,{en:i});L.ell(q[0],q[1],2.3*k,2.2*k,AMA,0,{li:-1});L.ell(q[0]+.6,q[1]+.9,1.3*k,1*k,AMA,1,{li:-1});
 var A1=[-43,-33,30,-24,-33,46.4,-22,-52,43,-41,-52,27],B1=[-23.4,-33,46.4,1,-33,50,2,-54,46.6,-21.4,-52,43],C1=[1.8,-33,50,23.6,-33,46.4,22,-51,43,2.8,-54,46.6],D1=[24.4,-33,46.2,41,-33,29,39,-49,26,22.8,-51,43];
 [[A1,3,51],[D1,2,57],[C1,3,55],[B1,3,53]].forEach(function(z,j){if(o.fa===3)z[1]--;var g=G["j"+j]=bloque(L,quie(JP(z[0]),8,1.7,z[2]),{R:CON,t:z[1],bv:2,se:z[2]})});
 [[A1,0],[D1,1],[C1,2],[B1,3]].forEach(function(z){var a=z[0],b=[a[0],a[1]+2,a[2],a[3],a[4]+2,a[5],mz(a[3],a[6],.5),mz(a[4],a[7],.5),mz(a[5],a[8],.5),mz(a[0],a[9],.5),mz(a[1],a[10],.5),mz(a[2],a[11],.5)];carril(L,G["j"+z[1]],JP(b),{de:CON,se:20+z[1],ga:o.fa===3?.55:.76,d:o.fa===3?0:1})});if(o.fa===3)vena(L,G.j3,JP([-9,-34,49,-12,-40,48,-7,-46,47,-9,-52,46]),1);
 raja(L,G.j3,JP([-9,-34,49,-11,-40,48,-7,-44,47,-9,-51,46]),CON,{g:2});raja(L,G.j2,JP([14,-53,45,12,-47,46,15,-43,47]),CON)}
/* vena de lava que parte una losa: borde rojo y centro que arde */
function vena(L,en,p,g){L.ln(p.map(function(v,i){return i%2?v-1:v}),LAV,1,{en:en});L.ln(p.map(function(v,i){return i%2?v+(g>1?2:1):v}),LAV,2,{en:en});L.ln(p,LAV,function(u){return u<.55?4:3},{en:en,g:g>1?2:1})}
/* llama: tres lenguas que se afilan; el corazón es amarillo y la orilla roja */
function llama(L,x,y,r,h,ph,se,v){var o={fx:1,li:-1};[[1.0,1.6,1,2],[.8,.4,.84,3],[.5,-.4,.6,4],[.26,-.8,.36,5]].forEach(function(q){[[-.62,.62,0],[.6,.7,2.1],[0,1,4]].forEach(function(l,i){var H=h*l[1]*q[2]*(1+.14*sin(ph*2+l[2]+se)),s=sin(ph+l[2]+se)*r*.5+(v||0),X=x+l[0]*r*.8,R=r*q[0]*(i===2?1:.66);if(q[3]>4&&i<2)return;L.tubo([X*.4+x*.6,y,R*.8+q[1]*.4,X,y-H*.28,R+q[1]*.3,X+s*.6+l[0]*r*.3,y-H*.64,R*.6,X+s*1.6,y-H,.4],LAV,q[3],o)})})}
/* corona de conos, chueca, amarrada con cinta de precaución */
function corona(L,o,G,Q,rol){var c=o.co||{},k=o.k||1,a=rol+(c.a||0),q,b=c.bl||0,v=o.ci||[0,0],cy=c.y||0;
 if(o.fa===2){/* cuernos de toro */
  q=Q(1,31+cy*1.2,-10);G.c0=cono(L,q[0],q[1],a-.2,.8*k,{bl:-.2+b,ro:1});
  q=Q(-31,24+cy*.6,2);G.c1=cono(L,q[0],q[1],a-1.08,1.02*k,{bl:.75+b,so:[2,2,1]});
  q=Q(31,25+cy*.6,4);G.c2=cono(L,q[0],q[1],a+.98,.98*k,{bl:-.75+b})}
 else{var fu=o.fa===3,qk=fu?.74:1,fL=c.fl==null?1:c.fl;q=Q(3,31+cy*1.3,-6);G.c0=cono(L,q[0],q[1],a+.16,1.08*k*qk,{bl:.16+b});
  q=Q(-22,28.6+cy*.9,3);G.c1=cono(L,q[0],q[1],a-.36,.72*k*(fu?.95:1),{bl:-.5+b,so:[2,1,1]});
  q=Q(23,28.6+cy,4);G.c2=cono(L,q[0],q[1],a+.62,.78*k,{ro:!fu,bl:fu?.4+b:b*.6});if(fu&&fL>.12)[[G.c0,15,21],[G.c1,11,19],[G.c2,12,20]].forEach(function(z,i){var u=z[0].p(0,.96);llama(L,u[0],u[1]+4,z[1]*.42*k*(.5+.5*fL),z[2]*k*fL,(o.w||0)+i*2.1,i,(o.vf||0))})}
 var l=Q(-34,25,12),m1=Q(-20,24,19),m2=Q(0,28,22),r=Q(30,25,14);G.ci=cinta(L,[l[0],l[1],m1[0],m1[1],m2[0],m2[1],r[0],r[1]],2.7*k,{so:[0,2,1]});
 /* puntas sueltas en la sien */
 cinta(L,[l[0]+1,l[1],l[0]-7+v[0]*.4,l[1]+7+v[1]*.3,l[0]-9+v[0],l[1]+18+v[1],l[0]-16+v[0]*1.4,l[1]+26+v[1]],2.2*k,{b:.2});if(o.fa!==2)cinta(L,[l[0]+1,l[1],l[0]-9+v[0]*.6,l[1]+1+v[1]*.3,l[0]-17+v[0]*1.2,l[1]+7+v[1]*.8,l[0]-26+v[0]*1.6,l[1]+5+v[1]],2.2*k,{b:-.1});
 L.ell(l[0]+.5,l[1]+.3,3*k,3*k,AMA,3,{})}
/* ═════════ 05 · FASE 1 · EL QUE SALE DEL HOYO ═════════ */
/* orilla levantada: corona de losas quebradas. Atrás se les ve el corte con sus capas; adelante, la calle con pintura.
   [ángulo, medio ancho en grados, altura, tira hacia un lado] */
var PLA_A=[[184,12,8,-2],[211,12,17,3],[237,13,19,-3],[262,12,26,2],[287,12,17,-2],[312,12,13,3],[336,11,9,-2],[360,10,14,2]],
 PLA_F=[[12,11,13,2],[168,11,8,-2],[35,11,8,-3],[143,12,9,2],[60,12,9,2],[117,12,6,-2],[88,14,7,1]];
function aroP(E,a,r,z){return[E.po[0]+cos(a*RD)*E.po[2]*r,E.po[1]+sin(a*RD)*E.po[3]*r-z]}
/* cuando el hoyo camina, la orilla de adelante se levanta y la de atrás se acuesta */
function onda(E,a){return E.on==null?1:mx(.25,1+.45*cos(a*RD)+.22*sin(a*RD*3-E.on))}
function pozoAtras(L,E){var x=E.po[0],y=E.po[1],rx=E.po[2],ry=E.po[3],lv=E.lv==null?1:E.lv,g;
 [[196,.1,30],[222,-.3,34],[250,.2,30],[300,-.2,34],[330,.2,32],[352,-.1,26],[172,.15,24],[8,-.15,24]].forEach(function(c,i){var p=aroP(E,c[0],1.05,0);grieta(L,p[0],p[1],c[0]*RD+c[1],c[2],i+3)});
 PLA_A.forEach(function(p,i){var h=p[2]*lv*onda(E,p[0]),a=p[0],w=p[1],A1=aroP(E,a-w,1.02,-3),B1=aroP(E,a+w,1.02,-3),A2=aroP(E,a-w*.9,1.06,h*(.7+.3*hh(i,1,9))),B2=aroP(E,a+w*.8,1.06,h),q=quie([A1[0],A1[1],A2[0]+p[3],A2[1],(A2[0]+B2[0])/2+p[3],mn(A2[1],B2[1])-2-hh(i,4,4)*3,B2[0]+p[3],B2[1],B1[0],B1[1]],8,2.4,60+i),yb=(A1[1]+B1[1])/2,m=h+3;
  /* espesor hacia atrás */
  L.poly(mv(q,3,-2),ASF,4,{});
  L.poly(q,function(X,Y){var v=(yb-Y)/m+vn(X/5,Y/9,i)*.14;return v>.62?ASF:TIE},function(X,Y){var v=(yb-Y)/m+vn(X/5,Y/9,i)*.14;if(v>.62)return v>.9?4:v<.7?1:3;if(v>.54)return 1;var c=vn(X/2.3,Y/1.9,i+5);return v>.3?(c>.66?4:c<.3?1:2):(c>.74?2:1)},{li:0,lr:ASF})});
 g=L.ell(x,y,rx,ry,POZ,function(X,Y,A){return A.ny<-.55?2:A.ny<-.1?1:0},{li:-1});
 /* pared del fondo */
 L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry;var b2=(Y-y-8)/ry;return a*a+b*b<=1&&a*a+b2*b2>1&&Y<y},[x-rx,y-ry,x+rx,y],TIE,function(X,Y){var a=(X-x)/rx,b=sq(mx(0,1-a*a))*-ry+y,d=Y-b,c=vn(X/3,Y/2,5);return d<1.4?0:d<5?(c>.62?2:1):c>.55?1:0},{en:g});return g}
function pozoFrente(L,E){var lv=E.lv==null?1:E.lv;
 [[24,.2,20],[48,-.2,24],[76,.3,18],[104,-.3,18],[130,.1,24],[156,-.2,22]].forEach(function(c,i){var p=aroP(E,c[0],1.12,0);grieta(L,p[0],p[1],c[0]*RD+c[1],c[2],i+13)});
 PLA_F.forEach(function(p,i){var h=p[2]*lv*onda(E,p[0]),a=p[0],w=p[1],A1=aroP(E,a-w,.96,h*.7),B1=aroP(E,a+w,.96,h),mi=aroP(E,a+p[3],.95,h*1.15),B2=aroP(E,a+w*.96,1.17,0),A2=aroP(E,a-w*.96,1.17,0),mo=aroP(E,a,1.2,0),q=quie([A1[0],A1[1],mi[0],mi[1],B1[0],B1[1],B2[0],B2[1],mo[0],mo[1],A2[0],A2[1]],9,2,80+i);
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
 return A}
/* PUÑO plantado: nudillos al piso. El dorso se va hacia atrás, los dedos de concreto pesan adelante */
function puno(L,x,y,k,a,es,o){o=o||{};var M=marco(x,y,k,a,es),i,X,g,al=[1,0,-2,1],ds,v,r=11*k,W=o.RL,dt=o.dt||0;
 L.poly(M([-48,0,48,0,46,28,-46,28]),W||CON,W?3:0,{});
 for(i=3;i>=0;i--){X=-50+i*25;bloque(L,M(quie([X+2,12+al[i],X+23.4,12+al[i],X+22.6,27+al[i],X+18,32+al[i],X+6,32+al[i],X+2.6,28+al[i]],10,2,110+i)),{R:CON,t:1,bv:2*k,se:111+i})}if(W)L.poly(M([-48,5,48,5,48,14,-48,14]),W,function(X,Y){return vn(X/5,Y/3,4)>.5?4:3},{});
 ds=bloque(L,M(quie([-46,-14,-40,-34,-30,-45,24,-47,40,-34,47,-12,42,-2,-42,-1],12,3,120)),{t:3+dt,bv:3*k,se:121,so:[2,2,1]});
 bloque(L,M(quie([-42,-16,-36,-35,-28,-43,-8,-44,-12,-12],12,2.4,122)),{t:4+dt,bv:2.4*k,se:123});
 carril(L,ds,M([-12,-48,4,-48,8,0,-11,0]),{se:8,ga:.84,d:1});if(o.va!==0)varilla(L,M([32,-26,38,-38,34,-47]),1.8,{});
 [0,3,1,2].forEach(function(i){X=-50+i*25;var u=[1,-5,-6,0][i],h=[13,16,16,13][i];g=bloque(L,M(quie([X+.6,-9+u,X+5,-19+u,X+20,-19.6+u,X+24.6,-9+u,X+24.4,h-3,X+20,h+2,X+4.4,h+2,X+.4,h-3],11,2.4,130+i)),{R:CON,t:(i===3?2:3)+dt,bv:3.4*k,se:131+i*3,so:[2,3,1]});
  if(i===1)(W?vena(L,g,M([X+7,-26,X+10,-14,X+6,-6,X+11,2,X+9,8]),k>.7?2:1):raja(L,g,M([X+7,-26,X+10,-14,X+6,-6,X+11,2,X+9,8]),CON,{g:3}));if(i===3)raja(L,g,M([X+20,-16,X+13,-8,X+16,1]),CON);if(i===0)L.poly(M([X+3,h-6,X+12,h-8,X+10,h+4,X+2,h+4]),CON,1,{en:g})});
 if(W&&k>.6)vena(L,ds,M([26,-6,20,-18,26,-28,18,-44]),1);
 var pg=M([54,-14,57,6,42,22,14,25]),T1=hueso([pg[0],pg[1]],[pg[2],pg[3]]),T2=hueso([pg[2],pg[3]],[pg[4],pg[5]]),T3=hueso([pg[4],pg[5]],[pg[6],pg[7]]);
 bloque(L,T1([-20,-r*.9,90,-r,110,0,90,r,-10,r*.8]),{R:CON,t:2,bv:2.4*k,se:141});bloque(L,T2([-5,-r*.7,20,-r,80,-r,100,-r*.6,100,r*.6,80,r,10,r]),{R:CON,t:2,bv:2.4*k,se:143});g=bloque(L,T3([0,-r*.7,20,-r,80,-r*.9,105,-r*.4,105,r*.5,80,r*.9,10,r*.9]),{R:CON,t:3+dt,bv:3*k,se:145,so:[1,2,1]});return M}
/* brazo de atrás: palma de losa y cinco varillas. ag 1 = clavadas en la orilla, 0 = garra abierta que gira con aH */
function brazoLejos(L,E){var J=E.J,U=hueso(J.SL,J.EL),A=hueso(J.EL,J.HL),e=J.EL,h=J.HL,i,ag=E.ag==null?1:E.ag,M=marco(h[0],h[1],1,E.aH||0);
 bloque(L,U(quie([-10,-15,60,-13,100,-9,100,9,50,13,-10,14],14,2,150)),{t:1,bv:2.4,se:151});
 L.ell(e[0],e[1],9,9,ASF,0,{});varilla(L,[e[0]-7,e[1]-5,e[0]+7,e[1]-5,e[0]+8,e[1]+7],1.6,{});varilla(L,[e[0]-7,e[1]-1,e[0]+2,e[1],e[0]+1,e[1]+8],1.6,{});
 bloque(L,A(quie([10,-10,60,-13,96,-15,100,14,56,13,12,10],14,2,152)),{t:2,bv:2.4,se:153});
 var se=E.se||0;function dedos(){for(i=0;i<5;i++){var x=-14+i*6.8;if(se){var ex=i===1||se>1.5&&i===2;varilla(L,M(ex?[x,0,x,-12,x+.5,-22,x+(se>1.5?1:-.5),se>1.5?-26:-33]:[x,0,x-1,-9,x+3,-13,x+5,-5]),ex?2.4:2.1,{so:[1,1,1]});continue}var d=(i-2)*1.6,g=[0,2,3,2,-1][i];varilla(L,M([x,0,x+mz((i-2)*3.4,d*.4,ag),mz(-10,-6-(i%2),ag),x+mz((i-2)*6.6,d+1,ag),mz(-19-g,4,ag),x+mz((i-2)*6,d,ag),mz(-28-g*1.6,14+g,ag)]),2.1,{so:[1,1,1]})}}
 if(ag<.5)dedos();bloque(L,M(quie([-17,-9,13,-11,17,2,14,8,-13,9,-17,4],9,1.8,155)),{R:CON,t:2,bv:2,se:156});if(ag>=.5)dedos()}
/* torso: lomo de calle rota, pecho de lajas en sombra, corbata de doble raya. Se angosta y se pierde en lo negro del pozo */
function torso(L,E){var J=E.J,T=J.T,B=J.B,W=J.W,g;
 L.poly(quie([W[0]-30,W[1]+4,T[0]-38,T[1]+16,J.SR[0]+22,J.SR[1]+22,J.SR[0]-2,J.SR[1]+12,J.SR[0]-4,J.SR[1]-16,B[0]-34,B[1]+8,B[0],B[1]-14,B[0]+40,B[1]-6,J.SL[0]+2,J.SL[1]-14,J.SL[0]+8,J.SL[1]+12,T[0]+46,T[1]+20,W[0]+32,W[1]+4],12,3,160),ASF,1,{});
 g=losa(L,quie([B[0]-42,B[1]+24,B[0]-34,B[1]-2,B[0]-10,B[1]-20,B[0]+2,B[1]-16,B[0]+6,B[1]+14],10,3.4,161),[5,4],{t:3,bv:2.6,se:162});grava(L,g,[B[0]-40,B[1]-20,B[0],B[1]-20,B[0],B[1]+20,B[0]-40,B[1]+20],12,5);
 g=losa(L,quie([B[0]+4,B[1]+12,B[0]+6,B[1]-26,B[0]+22,B[1]-30,B[0]+40,B[1]-14,B[0]+50,B[1]+16],10,3.4,163),[5,3],{t:3,bv:2.6,se:164,so:[2,2,1]});
 carril(L,g,[B[0]+12,B[1]-32,B[0]+22,B[1]-32,B[0]+30,B[1]+18,B[0]+18,B[1]+18],{se:7});
 g=losa(L,quie([J.SL[0]-38,J.SL[1]+14,J.SL[0]-32,J.SL[1]-22,J.SL[0]-10,J.SL[1]-24,J.SL[0]+10,J.SL[1]-6,J.SL[0]+6,J.SL[1]+18],10,3,165),[3,4],{t:2,bv:2.6,se:166});
 /* pecho */
 bloque(L,quie([T[0]-38,T[1]-8,T[0]-4,T[1]-4,T[0]-8,T[1]+24,T[0]-26,T[1]+30,T[0]-36,T[1]+18],10,2.4,167),{t:1,bv:2.4,se:168});
 bloque(L,quie([T[0]+3,T[1]-4,T[0]+44,T[1]-8,T[0]+42,T[1]+16,T[0]+24,T[1]+28,T[0]+5,T[1]+25],10,2.4,169),{t:1,bv:2.4,se:170});
 bloque(L,quie([W[0]-34,W[1]-20,W[0]-10,W[1]-24,W[0]-5,W[1]-20,W[0]-6,W[1]-6,W[0]-30,W[1]-8],9,2,171),{t:1,bv:2,se:172});
 bloque(L,quie([W[0]+7,W[1]-20,W[0]+34,W[1]-26,W[0]+31,W[1]-9,W[0]+8,W[1]-6],9,2,173),{t:1,bv:2,se:174});
 /* lo de abajo ya casi no recibe luz: siluetas sueltas y varillas que cuelgan */
 L.poly(quie([W[0]-27,W[1]-6,W[0]-6,W[1]-4,W[0]-9,W[1]+7,W[0]-20,W[1]+4],8,2,175),ASF,1,{});L.poly(quie([W[0]+9,W[1]-4,W[0]+30,W[1]-7,W[0]+24,W[1]+5,W[0]+12,W[1]+7],8,2,177),ASF,1,{});
 [[-22,9,-2],[-14,13,1],[15,12,-1],[23,9,2]].forEach(function(d){varilla(L,[W[0]+d[0],W[1]+3,W[0]+d[0]+d[2],W[1]+3+d[1]],1.4,{})});
 /* corbata: la doble raya de la avenida, con su nudo */
 [-1,1].forEach(function(s){L.tubo([T[0]-1+s*3.2,T[1]-8,1.9,T[0]-3+s*3.6,T[1]+20,2.1,W[0]+1+s*4.2,W[1]+11,2.7],AMA,function(x,y,A){var t=vn(x/3,y/3,5)>.76?1:A.w<0?3:2;return y>W[1]+3?0:y>W[1]-6?t-1:t},{li:0})})}
function hombro(L,x,y,k,se,es){var M=marco(x,y,k,0,es||1);
 bloque(L,M(quie([-30,8,-28,-14,-10,-28,14,-26,30,-8,28,14,8,27,-18,24],10,3,se)),{t:3,bv:3,se:se+1,so:[2,3,1]});
 var g=losa(L,M(quie([-26,-2,-22,-20,-4,-31,18,-27,24,-10,4,-3],9,2.6,se+2)),[1,5],{t:4,bv:2.4,se:se+3});
 carril(L,g,M([-14,-28,-5,-32,4,-2,-8,0]),{se:se,ga:.76});return g}
/* despega un miembro de lo que tiene atrás: línea de luz en su orilla de arriba y de la derecha, solo donde pisa cuerpo */
function filo(L,n0,n1,R,t){var w=L.w,h=L.h,C=[];function mio(i){return L.l[i]>n0&&L.l[i]<=n1}for(var y=2;y<h-1;y++)for(var x=1;x<w-2;x++){var i=y*w+x;if(!mio(i)||L.r[i].length<4)continue;var a=L.l[i-w]===-1&&!mio(i-2*w)&&L.r[i-2*w]&&!mio(i-w)&&L.l[i-2*w]!==-1,b=L.l[i+1]===-1&&!mio(i+2)&&L.r[i+2]&&L.l[i+2]!==-1;if(a||b)C.push(i)}C.forEach(function(i){L.r[i]=R;L.t[i]=t})}
/* contraluz de neón por tramos: [rampa,x0,x1,y0,y1,semilla] */
function luces(L,a){a.forEach(function(q){L.contra(function(X,Y,l,e){if(!e||X<q[1]||X>q[2]||Y<q[3]||Y>q[4])return null;var v=vn(X/50,Y/10,q[5]);return v>.48?[q[0],v>.64?2:1]:null})})}
/* losas que se paran alrededor del golpe: [ángulo, distancia, ancho, alto, avienta] desde el centro del impacto */
function astillas(L,x,y,a,k,se){a.forEach(function(p,i){var g=p[0]*RD,cx=x+cos(g)*p[1],cy=y+sin(g)*p[1]*.3,w=p[2]/2,h=p[3]*k,dx=cos(g)*h*.55+p[4],p1=quie([cx-w,cy+2,cx-w*.7+dx,cy-h*.8,cx-w*.1+dx*1.2,cy-h,cx+w*.8+dx,cy-h*.72,cx+w,cy+3],8,2.4,se+i);
 G=losa(L,p1,[cos(g)>0?-3:3,3],{t:3,bv:2,se:se+i});if(i%2===0)carril(L,G,[cx-w*.3,cy+4,cx-w*.2+dx,cy-h-3,cx+w*.35+dx,cy-h-3,cx+w*.3,cy+4],{se:i+3})});var G}
function base1(w){var b=sin(w),c=sin(w-.8);return{w:w,po:[132,195,107,25],lv:1,
 J:{W:[138,196],T:[144,146+b*1.2],B:[112,72+b*1.6],SR:[68,104+b*1.4],ER:[28,129+b],FR:[77,198],SL:[206,120+b*1.4],EL:[240,143+b*.6],HL:[228,176]},fk:.86,fa:.04,ag:1,aH:0,
 cz:{x:162,y:101+b*2,k:1,yaw:.42,pit:.24,rol:-.09+c*.01,ab:.1+c*.03,par:[.36,.4],mx:.3,my:0,cj:[0,0,0,0],co:{a:0,bl:c*.05,y:0},ci:[c*2,b*1.4]},
 pt:{b:[88,72+b*1.6],a:-.34+c*.015,d:1+c*.06,l:c*.09,on:1,w:w}}}
var D1={};
/* puñetazo al piso: se cuelga hacia atrás, suelta todo el lomo y el puño cae al frente */
D1.ata=[[-1,{}],
 [2,{J:{W:[-3,0],T:[-12,-4],B:[-8,4],SR:[-6,-16],ER:[-2,-46],FR:[-12,-134],SL:[4,6],EL:[2,4]},fk:-.06,fa:-.5,cz:{x:-14,y:4,yaw:-.1,pit:-.18,rol:.16,ab:.1,par:[-.1,-.1],cj:[1,1,1,1],co:{a:-.06},ci:[4,-2]},pt:{b:[-6,4],a:.22,l:-.3}},"io"],
 [3,{J:{W:[0,0],T:[2,0],B:[4,2],SR:[2,-14],ER:[6,-44],FR:[4,-112],SL:[4,-4],EL:[4,-6]},fk:.06,fa:.2,cz:{x:6,y:0,yaw:0,pit:.02,ab:.4,par:[-.3,-.3]},pt:{b:[2,2],a:-.2,l:.3}},"i"],
 [5,{J:{W:[3,0],T:[12,4],B:[10,-2],SR:[16,-2],ER:[25,-6],FR:[30,-10],SL:[12,2],EL:[8,-12],HL:[6,-1]},fk:.32,fa:-.05,cz:{x:26,y:-7,k:.03,yaw:.04,pit:-.02,rol:-.02,ab:.5,par:[-.2,-.24],my:.5,mx:.1,cj:[1.6,1.6,.8,.8],co:{a:.04,bl:-.3,y:5},ci:[-8,-16]},pt:{b:[8,0],a:-.42,d:-.35,l:.95}},"o"],
 [6,{J:{W:[3,1],T:[12,6],B:[10,1],SR:[16,1],ER:[25,-3],FR:[30,-9],SL:[12,4],EL:[8,-10],HL:[6,0]},fk:.3,fa:-.05,cz:{x:26,y:-4,k:.03,yaw:.04,pit:.02,rol:-.02,ab:.46,par:[-.2,-.24],my:.5,mx:.1,cj:[1,1,1,1],co:{a:.08,bl:.2,y:2},ci:[-5,-10]},pt:{b:[8,2],a:-.3,d:-.2,l:.4}}],
 [8,{J:{T:[6,3],B:[6,3],SR:[10,-4],ER:[10,-14],FR:[14,-14],SL:[4,0],EL:[4,-4]},fk:.12,cz:{x:9,y:-3,ab:.2,co:{a:.05},ci:[3,2]},pt:{b:[4,3],a:.06,l:-.3}},"io"],
 [11.5,{},"io"]];
/* K puede ser: función · lista de claves · {k:claves, p:función que remata}. Lo blando lee la misma curva con retraso */
function posa(B,D,st,f,n){var w=f/(n||12)*TAU,E=B(w),K=D[st],k,p;if(typeof K==="function")return K(f,n,E,w)||E;if(!K)return E;k=K.k||K;p=K.p;if(!Array.isArray(k))k=[[0,k]];var d=claves(f,k),l=claves(mx(k[0][0],f-1.3),k),R=suma(E,d);if(l&&l.cz&&d&&d.cz){["ci"].forEach(function(q){if(l.cz[q])R.cz[q]=suma(E.cz[q],l.cz[q])})}if(l&&l.pt&&l.pt.l!=null)R.pt.l=E.pt.l+mz(l.pt.l,(d.pt||{}).l||0,.5);if(l&&l.cv)R.cv=suma(E.cv,l.cv);if(p)R=p(R,f,n,w)||R;return R}
/* baja todo el cuerpo k pixeles */
function hundir(E,k,q){q=q||{};for(var j in E.J)if(!q[j])E.J[j]=[E.J[j][0],E.J[j][1]+k];E.cz.y+=k;if(E.pt)E.pt.b=[E.pt.b[0],E.pt.b[1]+k];if(E.ro_)E.ro_.y+=k;if(E.co2)E.co2=E.co2.map(function(v,i){return i%2?v+k:v});if(E.col)E.col=E.col.map(function(v,i){return i%3===1?mn(v+k,216):v});if(E.ca)E.ca=E.ca.map(function(v,i){return i%3===1?v+k:v});if(E.br)E.br.forEach(function(b){["s","e","h"].forEach(function(z){b[z]=[b[z][0],b[z][1]+k]})});return E}
/* boca del hoyo: solo se ve lo que está arriba del labio de adelante */
function boca(E){var x=E.po[0],y=E.po[1],rx=E.po[2]*.98,ry=E.po[3];return function(X,Y){var a=(X-x)/rx;return a*a<1?Y<y+ry*.96*sq(1-a*a):Y<y-2}}
function pose1(st,f,n){var E=posa(base1,D1,st,f,n);if(st==="idle"){E.cz.par=[[.36,.4],[.36,.4],[.36,.4],[.36,.4],[.36,.4],[.36,.4],[.4,.44],[.72,.76],[1,1],[.6,.64],[.36,.4],[.36,.4]][f];E.cz.mx=[.3,.3,.3,.2,-.3,-.4,-.4,-.4,0,.3,.3,.3][f];if(f===4||f===5)E.cz.cj=[1,.4,0,0];if(f===10)E.pt.on=0}return E}
function fase1(st,f,n,E0){var L=new Lz(264,232),E=E0||pose1(st,f,n),J=E.J,w=E.w;if(st==="ata"&&f>=5&&f<=8)E.gol=f-5;var gol=E.gol!=null,t=E.gol||0,fx=J.FR[0],fy=J.FR[1]+30*E.fk,cf=gol||E.cf,n0,n1,cue=!E.vacio;
 if(E.fondo)E.fondo(L,E);
 pozoAtras(L,E);if(gol)[[.05,54],[-.25,46],[.3,40],[2.9,54],[3.3,46],[2.7,38]].forEach(function(g,i){grieta(L,fx+cos(g[0])*60,fy-6+sin(g[0])*20,g[0],g[1],i+2)});
 if(E.corte)L.cp=boca(E);
 if(cue){poste(L,E.pt);
 if(!E.af)brazoLejos(L,E);if(E.fu!==0)fuga(L,[J.SL[0]+3,J.SL[1]-4,J.SL[0]+11,J.SL[1]-20,J.SL[0]+17,J.SL[1]-32],4.6,w/TAU*2,16);torso(L,E);mata(L,J.SL[0]-3,J.SL[1]-15,.9,w,3);
 if(!cf)cabeza(L,E.cz);if(E.af){n0=L.n;brazoLejos(L,E);filo(L,n0,L.n,VAR,4)}n0=L.n;brazoCerca(L,E);n1=L.n;hombro(L,J.SR[0],J.SR[1],1,180);mata(L,J.SR[0]+22,J.SR[1]-20,1.05,w+1,5);if(cf){filo(L,n0,n1,LUZ,1);cabeza(L,E.cz)}}
 if(E.medio)E.medio(L,E);
 L.cp=null;pozoFrente(L,E);
 if(gol){var z=[1,.94,.7,.4][t];L.ell(fx,fy-4,76,13,POZ,function(X,Y,A){return A.ny<-.4?1:0},{});
  astillas(L,fx,fy-4,[[196,76,30,48,-2],[-12,82,30,40,8],[172,82,22,28,-4]],z,300);
  polvo(L,[[fx-94-t*3,fy+1,3,fx-80-t*3,fy-5,8,fx-62,fy,6],[fx-96-t*3,fy,3,fx-82-t*3,fy-9,8,fx-64,fy-3,6]][t%2],2);polvo(L,[fx+66,fy,6,fx+84+t*2,fy-7,9,fx+102+t*3,fy+1,4],3)}
 if(cue){if(E.corte&&!E.pf)L.cp=boca(E);n0=L.n;puno(L,fx,J.FR[1],E.fk,E.fa,1,{va:gol?0:1});if(gol)filo(L,n0,L.n,LUZ,t<2?2:1);L.cp=null}
 if(gol){var u=t+.7;[[-86,-84,5,1],[-100,-50,3.4,2],[140,-104,5,3],[150,-70,3.4,4],[-66,-110,3,5],[-108,-24,3,6]].forEach(function(q){lasca(L,fx+q[0]*(.8+u*.12),fy+q[1]*(.8+u*.12)+u*u*6,q[2],q[3])});
  if(t<2)[[-2.98,40],[-2.62,34],[-.5,36],[-.14,42]].forEach(function(q){chispa(L,fx+cos(q[0])*66,fy-12+sin(q[0])*34,q[0],q[1]*(t?.6:1),t?1.6:2.8,LUZ)})}
 if(E.despues)E.despues(L,E);
 luces(L,[[NEO,120,264,20,150,31],[NEO,60,130,60,160,33],[AGU,196,264,60,130,37]]);
 return L}
/* ═════════ 05b · FASE 1 EN MOVIMIENTO ═════════ */
function env(f,a,b,c,d){return f<a?0:f<b?CUR.io((f-a)/(b-a)):f<=c?1:f<d?1-CUR.io((f-c)/(d-c)):0}
/* piedritas que brincan del piso mientras avisa: u de 0 a 1 en vuelta */
function brincan(L,a,u,R){a.forEach(function(p,i){var q=md(u+hh(i,3,7),1),y=p[1]-p[3]*4*q*(1-q);lasca(L,p[0],y,p[2],i+1,R)})}
/* pedazos de calle que salen volando: [x,y,vx,vy,radio,giro] en el tiempo t */
function vuelan(L,a,t,g){a.forEach(function(p,i){var x=p[0]+p[2]*t,y=p[1]+p[3]*t+(g||9)*t*t,r=p[4],k=p[5]*t+i,c=ab(cos(k))*.6+.4;if(y>228||x<-20||x>284)return;var q=mv(quie([-r,-r*.5,r*.7,-r*.6,r,r*.3,-r*.6,r*.6],r*.7,1.6,340+i),x,y,k*.5,1,c),e=losa(L,q,[1,3],{t:i%3?3:4,bv:1.6,se:341+i});if(i%2)carril(L,e,mv([-r,-r*.16,r,-r*.2,r,r*.16,-r,r*.2],x,y,k*.5,1,c),{se:i,ga:.9})})}
/* nube baja de polvo alrededor de la orilla */
function ruedo(L,x,y,rx,t,se){if(t<0||t>5)return;var r=[5,8,8,6,4,2][fl(t)],d=t*4;polvo(L,[x-rx-10-d,y+2,r*.5,x-rx+6-d,y-3-t*1.5,r,x-rx+26-d,y+3,r*.6],se+fl(t));polvo(L,[x+rx-26+d,y+3,r*.6,x+rx-6+d,y-3-t*1.5,r,x+rx+10+d,y+2,r*.5],se+3+fl(t))}
/* arcos de sonido que salen de un punto hacia a */
function chiflido(L,x,y,a,m,n,R){for(var i=0;i<n;i++){var u=md(m+i/n,1),r=6+u*30;L.f(function(X,Y){var d=Math.hypot(X-x,Y-y),q=at(Y-y,X-x)-a;q-=TAU*rd(q/TAU);return ab(d-r)<(u<.6?1.1:.7)&&ab(q)<.62-u*.12},[x-r-2,y-r-2,x+r+2,y+r+2],R||LUZ,u<.35?3:u<.7?2:1,{fx:1,li:-1})}}
var ALZA1={J:{W:[-3,0],T:[-12,-4],B:[-8,4],SR:[-6,-16],ER:[-4,-46],FR:[-12,-134],SL:[4,6],EL:[2,4]},fk:-.06,fa:-.5,cz:{x:-14,y:4,yaw:-.1,pit:-.18,rol:.16,ab:.1,par:[-.1,-.1],cj:[1,1,1,1],co:{a:-.06},ci:[4,-2]},pt:{b:[-6,4],a:.22,l:-.3}};
/* camina: el hoyo se desliza y él se jala, un brazo y luego el otro */
D1.run=function(f,n,E,w){var u=f/n,v=md(u+.5,1),J=E.J;function pasoB(u,x0,x1,h){if(u<.58)return[mz(x0,x1,u/.58),0];var t=(u-.58)/.42;return[mz(x1,x0,CUR.io(t)),-sin(t*PI)*h]}
 var a=pasoB(u,112,56,40),b=pasoB(v,248,206,34),s=sin(w-.5),c=cos(w*2-.6);
 J.FR=[a[0],197+a[1]];E.fa=a[1]<0?-.18:.04;E.fk=.86-a[1]*-.0012;J.HL=[b[0],180+b[1]];E.ag=b[1]<0?0:1;E.aH=b[1]<0?.5:0;
 J.T=[150+s*4,147+c*2];J.B=[118+s*4,74+c*3];J.SR=[76+s*7,106+c*3-s*4];J.SL=[210-s*4,120+c*3+s*4];J.ER=[mz(J.SR[0],J.FR[0],.35)-34,132+c*2+a[1]*.5];J.EL=[mz(J.SL[0],J.HL[0],.5)+18,146+b[1]*.4];J.W=[142+s*2,196];
 E.cz=suma(E.cz,{x:9+s*4,y:4+c*3,yaw:s*-.06,rol:-.05-s*.04,pit:.02,ab:.04+.05*c,cj:[0,0,.3,.3],co:{a:-s*.04,y:mx(0,c)*2},ci:[-9-sin(w*2)*3,-4+cos(w*2)*5]});E.pt=suma(E.pt,{b:[6+s*4,2+c*3],a:-.1-s*.05,l:.2+sin(w-1.6)*.22});E.on=w*2;E.po=[132,195,107,25];
 E.despues=function(L){[[18,212,0],[34,220,.5]].forEach(function(p,i){var q=md(u*2+p[2],1);if(q<.85)polvo(L,[p[0]-q*14,p[1]+2,2,p[0]-q*8,p[1]-4-q*7,6.4*(1-q*.6),p[0]+6,p[1]+2,2.6],i+2)});brincan(L,[[244,206,3,16],[226,214,2.4,20],[252,198,2.2,12]],u*2)};return E};
D1.tele={k:[[-1,{}],[3,ALZA1,"o"],[8,ALZA1]],p:function(E,f){if(f<2)return E;var d=tiembla(f%4+4,f<4?1:2);E.cz.x+=d[0]*.6;E.cz.y+=d[1]*.6;E.J.FR=[E.J.FR[0]+d[0],E.J.FR[1]+d[1]];E.J.ER=[E.J.ER[0]+d[0]*.5,E.J.ER[1]+d[1]*.5];if(f>3)E.cz.ojos=OJ2;E.pt.on=f%2;
 E.despues=function(L){brincan(L,[[40,214,3.4,30],[70,222,2.6,22],[206,222,3,26],[236,210,3.6,32],[120,226,2.2,18]],f%4/4);if(f>3){var q=(f%4)/4,F=E.J.FR;[[-.6,0],[.5,.33],[2.6,.6],[3.9,.15]].forEach(function(r){var m=1-md(q+r[1],1);chispa(L,F[0]+cos(r[0])*(44+m*16),F[1]+sin(r[0])*(36+m*14),r[0]+PI,9+m*7,1.4,LUZ)})}}}};
/* chifla con dos dedos y manda la aplanadora */
D1.atb={k:[[-1,{}],
 [2,{J:{T:[-6,-3],B:[-4,-1],SR:[-3,2],SL:[-2,-6],EL:[8,-6],HL:[-20,-37]},cz:{x:-6,y:-3,rol:.1,pit:-.1,ab:-.06,par:[.2,.2],cj:[2,2,-.6,-.6],mx:-.1,ci:[3,2]},pt:{b:[-3,0],a:.08,l:-.2},aH:-1.32},"io"],
 [3,{J:{T:[-7,-5],B:[-5,-3],SR:[-3,1],SL:[-2,-8],EL:[8,-8],HL:[-21,-38]},cz:{x:-7,y:-5,rol:.13,pit:-.14,ab:-.07,par:[.45,.45],cj:[3,3,-.8,-.8],mx:-.1,ci:[4,3]},pt:{b:[-3,-1],a:.1,l:-.1},aH:-1.32}],
 [5,{J:{T:[-14,2],B:[-16,2],SR:[-16,2],ER:[-4,6],FR:[-10,0],W:[-6,0],SL:[-16,-4],EL:[-24,-4],HL:[-4,-58]},cz:{x:-19,y:0,rol:-.02,yaw:.1,pit:-.04,ab:.34,par:[-.2,-.2],cj:[1,1,.8,.8],mx:.35,co:{bl:-.2,y:3},ci:[-9,-10]},pt:{b:[-14,2],a:-.24,l:.6},aH:1.5},"o"],
 [7,{J:{T:[-12,3],B:[-14,3],SR:[-14,3],ER:[-4,6],FR:[-10,0],W:[-6,0],SL:[-14,-3],EL:[-22,-3],HL:[-3,-56]},cz:{x:-17,y:1,rol:-.03,yaw:.1,pit:0,ab:.28,par:[-.1,-.1],cj:[.6,.6,.8,.8],mx:.35,ci:[-4,0]},pt:{b:[-12,3],a:-.1,l:-.2},aH:1.44}],
 [11.5,{},"io"]],p:function(E,f){E.se=f>=1&&f<=4?2:f>4&&f<9?1:0;E.ag=E.se||f>=9&&f<10?0:1;E.af=f>=1&&f<9;if(f>=2&&f<=4)E.despues=function(L){chiflido(L,208,126,-.8,(f-2)/3,3)};if(f===5||f===6)E.despues=function(L){var h=E.J.HL;[[-.16,20],[.16,20],[0,28]].forEach(function(r){chispa(L,h[0]+30,h[1]+r[0]*90,r[0],r[1]*(f===5?.6:.4),1.5,LUZ)})}}};
/* escupe conos: gárgara y ráfaga */
function conoVuela(L,x,y,a,k){cono(L,x,y,a,k,{so:null})}
D1.esp={k:[[-1,{}],
 [2.6,{J:{T:[-10,-5],B:[-10,2],SR:[-7,3],ER:[-3,2],SL:[-2,5]},cz:{x:-16,y:-6,yaw:-.08,pit:-.24,rol:.2,ab:-.06,par:[.5,.5],cj:[2,2,0,0],ci:[5,4]},pt:{b:[-9,2],a:.18,l:-.3}},"o"],
 [4,{J:{T:[8,3],B:[8,0],SR:[8,4],ER:[4,4],SL:[6,2]},cz:{x:10,y:-2,pit:-.2,rol:.02,ab:.5,par:[-.2,-.2],cj:[1,1,.7,.7],mx:.2,ci:[-7,-8]},pt:{b:[8,0],a:-.18,l:.4}},"o"],
 [8,{J:{T:[8,3],B:[8,0],SR:[8,4],ER:[4,4],SL:[6,2]},cz:{x:10,y:-2,pit:-.2,rol:.02,ab:.5,par:[-.2,-.2],cj:[1,1,.7,.7],mx:.2,ci:[-7,-8]},pt:{b:[8,0],a:-.18,l:.1}}],
 [11.5,{},"io"]],p:function(E,f){if(f<4||f>9)return;var r=[0,1,.3,.9,.4,.6][f-4]||0;E.cz.x-=r*5;E.cz.pit-=r*.06;E.cz.co.y+=r*3;E.J.T[0]-=r*3;E.pt.l+=r*.2;E.despues=function(L){var x=E.cz.x+22,y=E.cz.y+32;for(var j=0;j<5;j++){var u=md((f-4)/5+j/5,1);if(f===9&&u<.3)continue;var a=[-.95,-.15,.5,-.55,.95][j],d=20+u*88,X=x+cos(a)*d,Y=y+sin(a)*d+u*u*20;conoVuela(L,X,Y,a+PI/2+u*2.4,.46+u*.4)}
  if(f<9)[[-1.1,20],[-.4,24],[.2,20],[.8,16]].forEach(function(q,i){if((i+f)%2)chispa(L,x+cos(q[0])*14,y+sin(q[0])*12,q[0],q[1],1.8,LUZ)})}}};
D1.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9),J=E.J;E=suma(E,{J:{W:[0,0],T:[6,14+b*2.6],B:[4,14+b*3],SR:[2,18+b*3],ER:[-6,24+b],FR:[-6,2],SL:[2,18+b*2.6],EL:[4,14+b]},fa:.1,cz:{x:4,y:24+b*4,yaw:-.12,pit:.16+b*.03,rol:.14+c*.02,ab:.3+b*.1,par:[.2-b*.05,.28-b*.05],mx:-.3,my:.6,cj:[1.6,1.6,-1.5,-1.5],co:{a:.1,bl:.1},ci:[3+c*2,8]},pt:{b:[-2,14+b*3],a:-.5+c*.03,d:-.2,l:.4+c*.12}});E.cz.cj=[1.6,1.6,-1.6,-1.6];E.pt.on=[1,1,0,1,0,0,1,1,1,1][f];
 E.despues=function(L){[[.0,1],[.5,-1]].forEach(function(p){var q=md(f/n+p[0],1),x=E.cz.x+30+q*22,y=E.cz.y+34-q*14;if(q<.8)L.ell(x,y,2+q*4*(1-q)*2,1.6+q*3*(1-q)*2,POL,q<.4?3:2,{fx:1,li:-1})})};return E};
D1.hit=function(f,n,E){var k=[1,.55,-.22,-.05][f];E=suma(E,{J:{T:[-12*k,-3*k],B:[-14*k,2*k],SR:[-12*k,5*k],ER:[-6*k,4*k],SL:[-8*k,-6*k],EL:[2*k,-8*k]},cz:{x:-20*k,y:-7*k,yaw:-.12*k,pit:-.2*k,rol:.24*k,ab:.32*mx(0,k),co:{a:-.1*k,y:9*mx(0,k)},ci:[12*k,-10*k]},pt:{b:[-12*k,2*k],a:.24*k,l:-.7*k}});E.cz.par=f<2?[.86,.9]:[.4,.4];if(f<2)E.cz.cj=[-1,-1,1.4,1.4];E.pt.on=f%2;
 E.despues=function(L){if(f<3)vuelan(L,[[206,70,14,-10,5,2],[196,100,17,-4,4,3],[180,58,8,-16,3.6,1]],f*.8+.4,4);if(f<2)[[-.9,26],[-.3,30],[.3,22],[-1.6,20]].forEach(function(q){chispa(L,E.cz.x+34+cos(q[0])*12,E.cz.y-4+sin(q[0])*14,q[0],q[1]*(f?.5:1),f?1.4:2.4,LUZ)})};return E};
/* se carcajea y niega con el dedo: no, no, no */
D1.burla=function(f,n,E,w){var e=env(f,0,2,9,11.6),p=f*TAU/3,j=.5+.5*sin(p),d=sin(f*TAU/4);E=suma(E,{J:{T:[-8*e,-3*e-j*3*e],B:[-6*e,-2*e-j*4*e],SR:[-4*e,-j*5*e],ER:[-2*e,-j*2*e],SL:[-12*e,(4-j*4)*e],EL:[0,-2*e],HL:[6*e,-72*e]},cz:{x:-12*e,y:(-3-j*5)*e,yaw:-.06*e,pit:-.14*e,rol:(.1+.03*d)*e,ab:(.1+.3*j)*e,cj:[2*e,2.6*e,-.4*e,.2*e],co:{a:-.03*d*e,y:j*3*e},ci:[4*d*e,-4*j*e]},pt:{b:[-6*e,(-2-j*4)*e],a:.06*e,l:.2*sin(p-1)*e}});if(e>.3){E.ag=0;E.se=1;E.aH=d*.42;E.af=1}E.cz.par=[mz(.36,.62,e),mz(.4,.1,e)];return E};
/* ── por el drenaje: se cuelga del aire, se va, los dedos son lo último ── */
D1.hunde=function(f,n,E,w){var k=[-7,-10,14,56,104,150,205,240][f],q=[.3,1,1,.9,.7,.5,.2,0][f],a={J:{SR:[0,-10*q],ER:[-2,-34*q],FR:[-26*q,-118*q]},fa:-.4*q,cz:{pit:-.2*q,ab:.3*q,rol:.08*q,par:[-.2,-.2],cj:[2*q,2*q,-1*q,-1*q],co:{y:[0,0,8,12,10,8,0,0][f]},ci:[2,-14*q]},pt:{a:.3*q,l:-.6*q}};
 E=suma(E,a);if(f>1&&f<5)E.cz.par=[-.2,-.2];hundir(E,k,f<6?{HL:1}:{});if(f>1&&f<6){E.J.EL=[mz(E.J.SL[0],E.J.HL[0],.6)+10,mn(E.J.HL[1]+30,E.J.EL[1])];if(f===5)E.J.HL[1]+=8}E.corte=1;E.lv=[1,1.1,1.1,1,.9,.7,.5,.2][f];E.po=[132,195,107*[1,1,1,1,.96,.86,.66,.34][f],25*[1,1,1,1,.96,.86,.66,.34][f]];if(f>5)E.vacio=1;E.fu=f<2?1:0;
 E.despues=function(L){if(f>1&&f<7)ruedo(L,132,210,100*[0,0,1,1,.95,.8,.66][f],f-2,3);if(f===7){polvo(L,[108,206,3,124,201,6,142,202,6,156,206,3],4);lasca(L,118,205,2.4,1);lasca(L,150,208,2,3)}};return E};
/* revienta el piso desde abajo. u: cuadro (puede llevar decimales) */
function sale1(E,u){var k=claves(u,[[0,[240]],[1.4,[200]],[2,[120]],[3,[16],"o"],[4,[-10],"o"],[5,[-9]],[6,[6],"i"],[7,[2]],[9,[0]]])[0],q=claves(u,[[0,[1]],[4.4,[1]],[6,[0],"i"],[9,[0]]])[0],z=claves(u,[[0,[.4]],[1,[.6]],[2,[.94]],[3,[1.04]],[4,[1]],[9,[1]]])[0],g=claves(u,[[0,[0]],[5.4,[0]],[6,[1],"i"],[7,[.5]],[9,[0]]])[0];
 E=suma(E,{J:{SR:[0,-14*q+4*g],ER:[-2,-44*q+6*g],FR:[-24*q,-124*q],SL:[0,-6*q+4*g],EL:[6*q,-40*q],HL:[12*q,-112*q],T:[0,3*g],B:[0,4*g]},fk:-.04*q+.05*g,fa:-.44*q,cz:{pit:-.22*q+.06*g,ab:.42*q+.2*g,rol:.08*q,par:[-.2*q,-.2*q],cj:[1.6*q,1.6*q,.4,.4],co:{y:-2*q+7*g},ci:[-2,22*q-14*g]},pt:{a:.24*q-.2*g,l:-.4*q+.5*g}});
 if(q>.5){E.ag=0;E.aH=.16}hundir(E,k);E.corte=1;E.po=[132,195,107*z,25*z];E.lv=claves(u,[[0,[.3]],[1.5,[.9]],[2,[1.9]],[3,[1.6]],[5,[1.1]],[9,[1]]])[0];if(u<1.8)E.vacio=1;E.pf=k<8?1:0;
 E.despues=function(L){if(u<2)brincan(L,[[112,204,3,20],[150,206,3.4,26],[132,196,2.4,30],[96,210,2.2,14],[172,210,2.6,16]],u*.7+.2);if(u>=1.9&&u<6)vuelan(L,[[120,180,-22,-46,13,1.4],[150,176,20,-52,11,-1.6],[90,190,-30,-30,9,2],[186,190,30,-34,10,-1.2],[134,170,3,-62,8,2.2],[70,196,-24,-18,7,1],[206,196,24,-20,7,-2]],(u-1.7)*1.05,8);
  if(u>=1.9)ruedo(L,132,212,104,u-2,5);if(u>=5.8&&u<8)ruedo(L,E.J.FR[0],224,46,(u-6)*1.8,8);if(u>=1.9&&u<2.6)[[-2.6,44],[-2.1,50],[-1.57,54],[-1.05,50],[-.5,44]].forEach(function(r){chispa(L,132+cos(r[0])*62,186+sin(r[0])*44,r[0],r[1],2.8,LUZ)})};return E}
D1.sale=function(f,n,E){return sale1(E,f)};
D1.entra=function(f,n,E){if(f>3)return sale1(E,claves(f,[[4,[2]],[9,[6.2],"l"],[13,[9]]])[0]);
 /* la calle todavía entera: una grieta, un chipote, dos ojos en lo negro */
 E.vacio=1;var z=[.12,.26,.42,.62][f];E.po=[132,198,107*z,25*z];E.lv=[.15,.45,.7,.9][f];E.despues=function(L){var g=[0,34,50,64][f];if(f)[[.1,1],[3,1],[.6,.7],[2.5,.7],[-.4,.6],[3.6,.6]].forEach(function(q,i){grieta(L,132+cos(q[0])*107*z*1.1,198+sin(q[0])*25*z*1.1,q[0],g*q[1],i+3)});
  if(f>1){var y=200,k=f===2?.5:.8;[-1,1].forEach(function(s){L.ell(138+s*13*k*1.6,y,8*k,4*k,OJO,3,{li:-1});L.ell(140+s*13*k*1.6,y,2.4*k,3.4*k,OJO,0,{li:-1});L.poly([138+s*13*k*1.6-10*k,y-6*k,138+s*13*k*1.6+10*k,y-6*k,138+s*13*k*1.6+10*k,y-(s<0?.5:3)*k,138+s*13*k*1.6-10*k,y-(s<0?3:.5)*k],POZ,0,{li:-1})})}
  brincan(L,[[108,204,2.6,10+f*6],[156,206,3,14+f*6],[128,210,2,8+f*5]],f*.37);if(f)ruedo(L,132,208,107*z,f+1,f)};return E};
/* derrota: se mete despacito y se queda asomado, ofendido, con la corona de lado */
D1.ko=function(f,n,E,w){if(f<2){E=D1.hit(f?1:0,4,E);return E}var k=claves(f,[[2,[4]],[4,[12]],[5,[8]],[8,[84],"io"],[9,[95]],[10,[92]],[11,[93]]])[0],q=cl((f-3)/5,0,1),s=f<5?sin(f*2.2):0;
 E=suma(E,{J:{SR:[4*s,8*q],SL:[4*s,6*q],T:[5*s,0],B:[6*s,0]},cz:{x:8*s,yaw:-.1*q,rol:.16*s+.1*q,pit:-.08*q,ab:.2*(1-q),mx:-.3*q,my:-.2*q,co:{a:.22*q,y:0},ci:[0,-4*q]},pt:{a:.2*s-.9*q,d:-.2*q,l:.3*s+.7*q}});E.cz.par=[mz(.7,.5,q),mz(.7,.55,q)];E.cz.cj=[1.8*q,1.8*q,-1.5*q,-1.5*q];if(f===10)E.cz.par=[1,1];E.pt.on=f<5?f%2:0;hundir(E,k,f<10?{FR:1,HL:1}:{FR:1,HL:1});
 E.J.ER=[mz(E.J.ER[0],34,q),mz(E.J.ER[1],176,q)];E.J.FR=[mz(77,58,q),198];E.fk=mz(.86,.7,q);E.J.EL=[mz(240,238,q),mz(E.J.EL[1],206,q)];E.corte=1;E.pf=1;E.fu=f<6?1:0;E.lv=mz(1,.8,q);E.despues=function(L){if(f>=7&&f<=10)ruedo(L,132,210,98,f-6,2);if(f===11||f===9){var x=E.cz.x+40;L.ell(x,E.cz.y+6,4,3,POL,3,{fx:1,li:-1});L.ell(x+7,E.cz.y+2,2.6,2,POL,3,{fx:1,li:-1})}};return E};
/* ═════════ 06 · FASE 2 · SE TRAGÓ LA APLANADORA ═════════ */
/* RODILLO: tapa de cerca en (x,y), radio R, eje hacia la tapa de lejos (ex,ey), ro: giro. Todo lo que trae pegado gira con él */
function rodillo(L,o){var x=o.x,y=o.y,R=o.R,rx=R*(o.cr||.62),ex=o.ex,ey=o.ey,a=ex/rx,b=ey/R,q=a*a+b*b,ro=o.ro||0,g;
 function sup(X,Y){var u=(X-x)/rx,v=(Y-y)/R,h=u*a+v*b,D=h*h-q*(u*u+v*v-1);if(D<0)return null;var t=(h-sq(D))/q;if(t<0||t>1)return null;return[t,at(v-b*t,u-a*t)]}
 g=L.f(function(X,Y){return!!sup(X,Y)},[mn(x,x+ex)-rx-1,mn(y,y+ey)-R-1,mx(x,x+ex)+rx+1,mx(y,y+ey)+R+1],function(X,Y){var s=sup(X,Y),h=s[1]+ro,c=vn(s[0]*5+3,md(h,TAU/3)*2.2,9);if(s[0]>.4&&s[0]<.56&&md(h,TAU/3)<1.25&&vn(s[0]*22,md(h,TAU/3)*7,4)<.72)return AMA;return c>.8?NEG:MET},
  function(X,Y){var s=sup(X,Y),t=s[0],h=s[1],k=h<-1.35?3:h<-1.02?4:h<-.55?3:h<-.05?2:h<.75?1:2,H=h+ro,c=vn(t*5+3,md(H,TAU/3)*2.2,9);if(c>.8)return h<-.5?2:1;if(t<.07||t>.93)return mn(4,k+1);if(ab(t-.1)<.022||ab(t-.9)<.022)return mx(0,k-2);if(ab(md(H+.4,TAU/3)-.4)<.05)return mx(0,k-1);var r=vn(t*16,md(H,TAU/3)*3,17);return cl(r>.8?k+1:r<.2?k-1:k,1,4)},{so:o.so});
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
/* humo de escape: una sola nube que se acuesta con el viento; dos planos y copetes de luz */
function humo(L,x,y,ph,k,dx,al){var i,B=[],o={fx:1,li:-1},n=9;for(i=0;i<n;i++){var u=(i+md(ph*3,1))/n,r=(2.6+u*7.4)*k*(u>.82?(1-u)*5.5:1)*(.82+hh(i-fl(ph*3),2,5)*.4);if(r<1.2)continue;B.push([x+dx*Math.pow(u,1.25)+sin(u*8+ph*TAU)*2*u,y-(1-Math.pow(1-u,1.7))*al,r])}
 [[0,0,1,1,0,1.4],[0,0,1,.94,1,0],[-.16,-.24,.8,.62,2,0]].forEach(function(q){B.forEach(function(b){L.ell(b[0]+b[2]*q[0],b[1]+b[2]*q[1],b[2]*q[2]+q[5]*.7,b[2]*q[3]+q[5]*.7,HUM,q[4],o)})});
 B.forEach(function(b,i){if(b[2]>4&&i%2)L.ell(b[0]-b[2]*.3,b[1]-b[2]*.5,b[2]*.42,b[2]*.26,HUM,3,o)})}
/* tubo de escape con tapa que brinca */
function escape(L,x,y,a,l,k,tp){var M=marco(x,y,k,a);L.tubo(tr3(M([0,6,0,-l*.5,0,-l]),[4.6*k,4.2*k,4.2*k]),MET,function(X,Y,A){return A.w<-.5?1:A.w<-.05?2:A.w<.45?3:1},{so:[2,1,1]});
 L.tubo(tr3(M([0,-l*.22,0,-l*.62]),5.6*k),VAR,function(X,Y,A){if(md(A.s,5)<1.6&&ab(A.w)<.6)return 0;return A.w<-.4?1:A.w<.1?2:A.w<.5?3:1},{});
 L.poly(M([-6,-l+2,6,-l+2,6.4,-l-2.6,-6.4,-l-2.6]),MET,function(X,Y){return X<x-2?2:3},{});var q=M([0,-l-2.6]);L.ell(q[0],q[1],5.4*k,1.8*k,POZ,0,{li:-1});
 var N=marco(M([-6,-l-3])[0],M([-6,-l-3])[1],k,a-(tp||.5));L.poly(N([0,-1.4,12,-1.4,12,1,0,1]),MET,3,{});return q}
/* torreta: domo ámbar con el espejo que da vuelta */
function torreta(L,x,y,k,ph){L.poly([x-9*k,y+4,x+9*k,y+4,x+7.4*k,y-1,x-7.4*k,y-1],NEG,2,{});var g=L.f(function(X,Y){var u=(X-x)/(6.6*k),v=(Y-y)/(10*k);return v<=0&&u*u+v*v<=1},[x-8*k,y-11*k,x+8*k,y+1],NAR,function(X,Y){var u=(X-x)/(6.6*k);return(u<-.5?4:u<.4?3:2)-(ph===null?1:0)},{});
 var s=sin(ph),v=cos(ph);if(ph===null)return;if(v>-.3)L.rec(x+s*4*k-1.6*k,y-7.6*k,3.4*k,6*k,LUZ,3,{en:g});
 [[-1,-.5],[-1.15,-1.1],[1,-.5],[1.15,-1.1],[-.45,-1.5],[.45,-1.5]].forEach(function(r,i){if((i<2||i===4)!==(s<0))return;var l=hh(i,3,3)*3+4,X=x+r[0]*10*k,Y=y+r[1]*9*k;L.ln([X,Y,X+r[0]*l,Y+r[1]*l*.8],LUZ,i%2?2:1,{fx:1})})}
/* barrera de obra partida: tablas rayadas con su farolito, colgada del pescuezo */
function barrera(L,p,w,se,o){var A=hueso([p[0],p[1]],[p[2],p[3]]),l=Math.hypot(p[2]-p[0],p[3]-p[1]),q=A([0,-w,30,-w,62,-w,100,-w,97,-w*.3,101,w*.2,98,w,60,w,28,w,0,w,2,0]),g=L.poly(q,function(X,Y){var u=((X-p[0])*(p[2]-p[0])+(Y-p[1])*(p[3]-p[1]))/l,v=(-(X-p[0])*(p[3]-p[1])+(Y-p[1])*(p[2]-p[0]))/l;return md(u+v*.9,15)<7.5?NAR:BLA},function(X,Y){var u=((X-p[0])*(p[2]-p[0])+(Y-p[1])*(p[3]-p[1]))/l,v=(-(X-p[0])*(p[3]-p[1])+(Y-p[1])*(p[2]-p[0]))/l,n=md(u+v*.9,15)<7.5,e=v<-w+1.6?1:v>w-2?-1:0;return n?3+e:2+(e<0?-1:0)},o||{});
 [[4,0],[95,0]].forEach(function(z){var b=A([z[0],z[1]]);L.ell(b[0],b[1],1.6,1.6,NEG,0,{li:-1})});return A}
/* cuerpo de toro entre la cadera R y la joroba B */
function lomo(L,E){var J=E.J,A=hueso(J.R,J.B),g,i,q;
 L.poly(A(quie([-14,-10,16,-24,62,-36,100,-38,128,-14,134,46,104,74,58,66,18,52,-12,32],14,3,200)),ASF,1,{});
 /* panza */
 bloque(L,A(quie([14,30,52,36,54,64,20,50],10,2,201)),{t:1,bv:2.2,se:202});bloque(L,A(quie([56,38,100,42,100,72,58,64],10,2,203)),{t:1,bv:2.2,se:204});
 /* costillar */
 bloque(L,A(quie([22,2,52,4,52,34,18,30],10,2.2,205)),{t:2,bv:2.4,se:206});bloque(L,A(quie([55,2,92,-2,92,38,56,34],10,2.2,207)),{t:2,bv:2.4,se:208});
 /* cofre de la aplanadora: lámina doblada, remaches, rejilla */
 g=bloque(L,A([22,-25,40,-33,63,-39,78,-38,80,-8,60,1,38,4,25,-2]),{R:AMA,t:2,bv:2.2,tx:0,se:211,so:[2,3,1]});
 L.poly(A([23,-25,40,-32,63,-38,78,-37,78,-31,62,-31,40,-24,25,-17]),AMA,3,{en:g});L.ln(A([25,-16,40,-23,62,-30,79,-30]),AMA,1,{en:g});
 L.poly(A([44,-20,72,-25,73,-9,46,-3]),NEG,1,{en:g});for(i=0;i<5;i++){L.ln(A([48+i*5.4,-20-i*.9,49+i*5.4,-5-i*1.1]),AMA,i<2?3:2,{en:g})}
 [[28,-9],[33,2],[38,-20]].forEach(function(z){q=A(z);L.pt(q[0],q[1],AMA,4,{en:g});L.pt(q[0]+1,q[1]+1,AMA,0,{en:g})});
 L.poly(A([25,-6,38,-1,60,-4,80,-12,80,-5,60,2,38,5,25,0]),function(X,Y){return md(X+Y,8)<4?NEG:AMA},function(X,Y){return md(X+Y,8)<4?1:2},{en:g});
 /* lomo de calle antes de la cabeza */
 g=losa(L,A(quie([76,-34,92,-46,118,-40,130,-14,118,6,84,0],10,3,213)),[3,5],{t:3,bv:2.8,se:214,so:[-2,3,1]});carril(L,g,A([84,-50,96,-50,104,8,92,8]),{se:15});return A}
function anca(L,E){var J=E.J,A=hueso(J.R,J.B),g;
 g=losa(L,A(quie([-17,-6,-4,-20,20,-29,27,-6,25,22,8,38,-14,30],10,3,209)),[3,4],{t:2,bv:2.8,se:210});carril(L,g,A([-20,-6,28,-16,28,-6,-20,4]),{se:12});grava(L,g,A([-14,-20,24,-24,22,20,-10,22]),8,12);}
/* yugo: quijada de acero que carga al rodillo de la bisagra a la masa */
function yugo(L,a,c,k){var m=[a[0]-7*k,a[1]+29*k],U=hueso(a,m),D=hueso(m,c),g;
 g=bloque(L,D([-12,-5.5*k,30,-6.5*k,100,-5.5*k,112,0,100,5.5*k,30,6.5*k,-10,5*k]),{R:AMA,t:3,bv:1.6,tx:0,se:220,so:[1,3,1]});L.poly(D([30,-9*k,48,-9*k,36,9*k,18,9*k]),NEG,2,{en:g});L.poly(D([62,-9*k,80,-9*k,68,9*k,50,9*k]),NEG,2,{en:g});
 bloque(L,U([-6,-6*k,100,-8*k,122,-3*k,120,7*k,100,8*k,-6,6*k]),{R:AMA,t:3,bv:1.8,tx:0,se:221,so:[1,2,1]});
 [[a,6.4],[m,4],[c,5.6]].forEach(function(z,i){var p=z[0],r=z[1]*k;L.ell(p[0],p[1],r,r,MET,function(x,y,A){var v=A.nx+A.ny;return A.d>.6?(v<0?4:1):v<-.2?3:2},{so:[1,2,1]});if(i!==1)L.poly([p[0]-r*.45,p[1],p[0]-r*.2,p[1]-r*.4,p[0]+r*.3,p[1]-r*.35,p[0]+r*.45,p[1]+r*.05,p[0]+r*.15,p[1]+r*.42,p[0]-r*.3,p[1]+r*.38],MET,0,{li:-1})})}
/* cola: cable con puntas de cinta */
function cola(L,E){var p=E.co2;L.tubo(tr3(p,[3,2.6,2.2,2]),NEG,function(x,y,A){return A.w<-.1?3:2},{});var n=p.length,x=p[n-2],y=p[n-1],v=E.cv||[0,0];
 [[-13,-7],[-15,3],[-8,12]].forEach(function(d,i){cinta(L,[x,y,x+d[0]*.5+v[0]*.3,y+d[1]*.4-1,x+d[0]+v[0],y+d[1]+v[1],x+d[0]*1.5+v[0]*1.6,y+d[1]*1.3+(i%2?-3:3)+v[1]],2.1,{b:i===2?-.2:.1,de:i*4})});L.ell(x,y,3,3,MET,3,{})}
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6);return patas({w:w,
 J:{R:[49,124+b*.8],B:[118,91+b*1.6],S:[121,131+b*1.5],HF:[110,142+b*1.4],KF:[121,178+b*.6],TF:[112,212],HT:[55,152+b],KT:[68,180],TT:[48,212],HF2:[136,140],KF2:[150,170],TF2:[146,204],HT2:[78,152],KT2:[94,176],TT2:[84,205]},
 ro_:{x:172,y:188,R:35.5,ex:58,ey:-13,ro:w/3},
 cz:{fa:2,x:192,y:110+b*1.8,k:1.02,yaw:.46,pit:.32,rol:-.05+c*.015,ab:.1,par:[.24,.26],mx:.3,my:.2,cj:[-.6,-.6,.7,.7],co:{a:0,bl:c*.05,y:0},ci:[-4+c*2,b*1.4],quijada:false,argolla:.01+c,ojos:OJ2},
 co2:[38,120+b,25,115+c*2,18,102+c*3,24,88+d*3],aT:0,aT2:0,aF:0,cv:[c*2,d*2],hu:w/TAU,bq:0})}
var D2={};
/* rodillazo: se sienta en las ancas con el rodillo arriba y se deja caer con todo; las patas de atrás se despegan */
D2.ata=[[-1,{}],
 [2,{J:{R:[-2,14],B:[-12,-20],S:[-12,-22],HF:[-10,-20],KF:[-2,-18],TF:[4,-8],HF2:[-10,-20],KF2:[-4,-18],TF2:[2,-10],HT:[2,8],KT:[2,6],HT2:[2,6],KT2:[2,4]},ro_:{x:-6,y:-52,ro:.8},cz:{x:-14,y:-36,pit:-.2,rol:.16,par:[-.1,-.1],co:{bl:.1},ci:[2,8]},co2:[0,8,0,14,0,20,-2,26],dA:-.3},"io"],
 [3,{J:{R:[-2,0],B:[-4,-14],S:[-4,-14],HF:[-2,-12],KF:[-2,-8],HF2:[-2,-12]},ro_:{x:-4,y:-30,R:4,ro:1.4},cz:{x:-4,y:-22,pit:0,rol:.02,par:[-.3,-.3]},dA:-.1},"i"],
 [5,{J:{R:[17,-40],B:[-6,6],S:[-10,4],HF:[-10,4],KF:[-26,2],TF:[-26,1],HF2:[-12,4],KF2:[-26,2],TF2:[-24,0],HT:[11,-44],KT:[-26,-50],TT:[-29,-92],HT2:[8,-34],KT2:[-28,-32],TT2:[-42,-58]},ro_:{x:-19,y:-11,R:11,ex:-4,ey:1,ro:2},cz:{x:-10,y:-13,k:.05,pit:.02,rol:-.03,par:[-.3,-.3],mx:.1,my:.6,cj:[1,1,.6,.6],co:{a:.06,bl:-.3,y:7},ci:[-10,-14]},co2:[24,-40,8,-54,4,-72,16,-72],cv:[3,-4],aT:2.1,aT2:1.5,aF:0,bq:20},"o"],
 [6,{J:{R:[16,-34],B:[-6,9],S:[-10,7],HF:[-10,7],KF:[-26,4],TF:[-26,1],HF2:[-12,6],KF2:[-26,3],TF2:[-24,0],HT:[10,-38],KT:[-25,-42],TT:[-29,-82],HT2:[8,-28],KT2:[-26,-26],TT2:[-41,-50]},ro_:{x:-19,y:-10,R:10,ex:-4,ey:1,ro:2.2},cz:{x:-10,y:-10,k:.05,pit:.06,rol:-.02,par:[-.3,-.3],mx:.1,my:.6,cj:[.6,.6,.8,.8],co:{a:.08,bl:.2,y:2},ci:[-6,-6]},co2:[23,-34,8,-44,2,-58,8,-62],cv:[4,2],aT:2,aT2:1.4,aF:0,bq:20}],
 [8,{J:{R:[-2,-6],B:[-4,0],S:[-4,0],HT:[-2,-6],KT:[-8,-6],TT:[-10,-8],HT2:[-4,-6],KT2:[-6,-6],TT2:[-8,-6],KF:[-8,0],TF:[-8,0]},ro_:{x:-6,y:-2,R:2,ro:2.6},cz:{x:-3,y:2,ci:[4,4]},co2:[-2,-6,-2,-4,-2,0,-2,4],aT:.2,aT2:.2},"io"],
 [11.5,{ro_:{ro:2.8}},"io"]];
function pose2(st,f,n){var E=posa(base2,D2,st,f,n);if(st==="idle"){E.cz.par=[[.24,.26],[.24,.26],[.24,.26],[.24,.26],[.24,.26],[.24,.26],[.6,.62],[1,1],[.5,.52],[.24,.26],[.24,.26],[.24,.26]][f];E.cz.mx=[.3,.3,.3,.3,.3,0,-.3,-.3,.1,.3,.3,.3][f];patas(E)}return E}
function fase2(st,f,n,E0){var L=new Lz(264,232),E=E0||pose2(st,f,n);if(E instanceof Lz)return E;if(st==="ata"&&f>=5&&f<=8)E.gol=f-5;var J=E.J,w=E.w,r=E.ro_,A,G,e1,e2,q,gol=E.gol!=null,t=E.gol||0,cx=r.x+r.ex*.5,cy=222,da=at(J.B[1]-J.R[1],J.B[0]-J.R[0])+.445,z,hm=E.hm||1,Pz=E.pozo;
 A=hueso(J.R,J.B);e1=A([42,-30]);e2=A([66,-36]);
 if(E.fondo)E.fondo(L,E);
 if(Pz){pozoAtras(L,Pz);if(!Pz.f)pozoFrente(L,Pz);if(E.corte)L.cp=boca(Pz)}
 if(gol&&E.aire!==0){z=[1,.94,.7,.4][t];[[.03,60],[-.22,48],[.3,40],[2.95,70],[3.25,56],[2.7,40]].forEach(function(g,i){grieta(L,cx+cos(g[0])*52,cy-8+sin(g[0])*18,g[0],g[1],i+2)});
  L.ell(cx-4,cy-8,72,17,POZ,function(X,Y,Q){return Q.ny<-.4?2:Q.ny<.1?1:0},{});
  astillas(L,cx,cy-10,[[-24,62,26,64,-20],[-8,68,22,40,-6],[186,72,24,26,-8]],z,320)}
 if(!E.vacio){
 cola(L,E);
 pata(L,J.HT2,J.KT2,J.TT2,.95,1,230,{a:E.aT2});pata(L,J.HF2,J.KF2,J.TF2,.95,1,240,{a:E.aF2});
 q=escape(L,e2[0]+4,e2[1]+4,-.22+da+(E.ae||0),38,.98,gol||hm>1.2?1.3:.5+sin(w*3)*.3);E.q2=q;if(!E.corte)humo(L,q[0],q[1]-2,E.hu+.4,.8*hm,gol?-64:-44,(gol?11:20)*(hm<.8?.7:1));
 q=escape(L,e1[0]-2,e1[1]+4,-.34+da-(E.ae||0),36,1.12,gol||hm>1.2?1.5:.5+cos(w*3)*.3);E.q1=q;if(!E.corte)humo(L,q[0],q[1]-2,E.hu,.95*hm,gol?-64:-44,(gol?16:26)*(hm<.8?.7:1));
 lomo(L,E);pata(L,J.HT,J.KT,J.TT,1.1,2,250,{a:E.aT});anca(L,E);
 q=A([100,-48]);E.qt=q;torreta(L,q[0],q[1]+3,1.05,E.to===0?null:w*2+(E.tg||0));
 pata(L,J.HF,J.KF,J.TF,1.42,3,260,{a:E.aF});
 var Z=E.cz;hombro(L,J.S[0]-14,J.S[1]-2,.98,280);
 barrera(L,[Z.x-66+E.bq*.72,Z.y-22+E.bq,Z.x-22,Z.y+40],7.4,8,{so:[-1,4,1]});
 Z.antesLabio=function(G,k){rodillo(L,r);var h=G.Q(-41,-22,-6);yugo(L,h,[r.x,r.y],1);dientesA(L,G.Q,k,-24,2);if(!gol&&E.ch!==0)[[-9,-39,4],[13,-41,1],[26,-38,2]].forEach(function(c,i){if((fl(f)+i)%3)return;var p=G.Q(c[0],c[1],34);chispa(L,p[0],p[1],-2.4+i*.9,6,1.1,LUZ)})};
 cabeza(L,Z)}
 L.cp=null;if(Pz&&Pz.f)pozoFrente(L,Pz);
 if(gol){polvo(L,[[cx-84-t*4,cy+1,3,cx-68-t*4,cy-7,8,cx-50-t*2,cy-1,5],[cx-86-t*4,cy,3,cx-70-t*4,cy-11,8,cx-52-t*2,cy-4,6]][t%2],2);polvo(L,[cx+14,cy+3,4,cx+34+t*2,cy-4,8,cx+56+t*3,cy-10,9,cx+72+t*3,cy-5,4],3);
  var u=t+.7;[[-64,-60,4,2],[70,-104,6,3],[84,-70,4,4],[60,-130,3,5],[-80,-30,3,6],[52,-34,4,1]].forEach(function(p){lasca(L,cx+p[0]*(.8+u*.12),cy+p[1]*(.8+u*.12)+u*u*6,p[2],p[3])});
  if(t<2)[[-2.96,46],[-2.6,34],[-.62,34],[-.2,40],[-1.0,26]].forEach(function(p){chispa(L,cx+cos(p[0])*60,cy-10+sin(p[0])*34,p[0],p[1]*(t?.6:1),t?1.6:2.8,LUZ)})}
 if(E.despues)E.despues(L,E);
 luces(L,[[NEO,120,264,20,150,31],[NEO,0,120,60,200,33],[AGU,196,264,60,210,37]]);
 return L}
/* ═════════ 06b · FASE 2 EN MOVIMIENTO ═════════ */
/* rodilla que cumple con el largo de los huesos: siempre dobla hacia adelante */
function rodilla(H,T,a,b){var dx=T[0]-H[0],dy=T[1]-H[1],D=Math.hypot(dx,dy)||1,d=cl(D,ab(a-b)+1,a+b-.4),m=(a*a-b*b+d*d)/(2*d),h=sq(mx(0,a*a-m*m)),ux=dx/D,uy=dy/D,s=uy>=0?1:-1;return[H[0]+ux*m+uy*h*s,H[1]+uy*m-ux*h*s]}
function patas(E){var J=E.J;J.KF=rodilla(J.HF,J.TF,38,36);J.KT=rodilla(J.HT,J.TT,31,38);J.KF2=rodilla(J.HF2,J.TF2,33,35);J.KT2=rodilla(J.HT2,J.TT2,29,32);return E}
function solo(E,k){for(var q in E.J)if(q.charAt(0)!=="T")E.J[q]=[E.J[q][0]+k[0],E.J[q][1]+k[1]];return E}
/* trote pesado: cada pata pisa atrás y se levanta adelante; el rodillo de veras rueda */
D2.run=function(f,n,E,w){var p=f/n,J=E.J,c=cos(w*2),s=sin(w);solo(E,[0,2+c*3]);[["TF",0,22,18],["TT",.5,20,15],["TF2",.5,20,15],["TT2",0,18,13]].forEach(function(q){var u=md(p+q[1],1),o=E.J[q[0]],x,y=0,a=0;if(u<.56)x=mz(1,-1,u/.56);else{var t=(u-.56)/.44;x=mz(-1,1,CUR.io(t));y=-sin(t*PI)*q[3];a=.5*cos(t*PI)*(1)}E.J[q[0]]=[o[0]+x*q[2],o[1]+y];E["a"+q[0].slice(1)]=a});
 J.R=[J.R[0],J.R[1]-s*2.4];J.B=[J.B[0],J.B[1]+s*2.4];patas(E);E.ro_.ro=p*TAU*2/3;E.ro_.y-=mx(0,c)*1.4;E.cz=suma(E.cz,{y:3+cos(w*2-.7)*3,x:-1,rol:-.03+s*.03,pit:.05,co:{y:mx(0,-c)*2},ci:[-10,-8+c*5],mx:.1});E.co2=[J.R[0]-11,J.R[1]-4,27,J.R[1]-16+c*3,20,J.R[1]-26+cos(w*2-1)*5,24,J.R[1]-38+cos(w*2-2)*8];E.cv=[-1,cos(w*2-2.6)*6];E.hu=p;E.hm=1.15;
 E.despues=function(L){[[J.TT,0],[J.TF,.5]].forEach(function(z,i){var q=md(p+.5-z[1]+.06,1);if(q<.42)polvo(L,[z[0][0]-20-q*20,225,2,z[0][0]-12-q*16,220-q*10,6*(1-q*1.4),z[0][0]-2,224,2.4],i+2)});chispa(L,E.ro_.x+8,222,PI+.25,12+c*5,1.5,LUZ);chispa(L,E.ro_.x-2,220,PI+.6,8-c*4,1.3,LUZ)};return E};
var ALZA2=null;
D2.tele={k:[[-1,{}],[3,D2.ata[1][1],"o"],[8,D2.ata[1][1]]],p:function(E,f){if(f<2)return E;var d=tiembla(f%4+4,f<4?1:2),v=f<4?f*.4:(f-4)*TAU/12;solo(E,[d[0]*.5,d[1]*.5]);E.cz.x+=d[0];E.cz.y+=d[1];E.ro_.x+=d[0];E.ro_.y+=d[1];E.ro_.ro=1+v;E.hm=1.35;E.hu=f%4/12;E.ae=d[0]*.03;E.tg=f*1.4;if(f>3)E.cz.ojos=OJ3;
 E.despues=function(L){brincan(L,[[150,222,3,24],[190,220,3.4,30],[226,222,2.6,20],[20,220,2.6,16]],f%4/4);if(f>3){var x=E.ro_.x,y=E.ro_.y;[[2.6,18],[2.2,13],[3.0,14]].forEach(function(r,i){chispa(L,x+cos(r[0])*24+i,y+sin(r[0])*38,r[0]-.6,r[1]*(((f+i)%3)*.3+.6),2,LUZ)});chispa(L,x+34,y+34,.9,16*((f%2)*.4+.6),2,LUZ);chispa(L,x+56,y+22,.5,13*(((f+1)%2)*.4+.6),1.8,LUZ)}}}};
/* topetazo con cláxon: se echa para atrás, barre de abajo hacia arriba y pita */
D2.atb={k:[[-1,{}],
 [2,{J:{R:[-4,8],B:[-10,10],S:[-10,10],HF:[-8,10],HF2:[-8,10],HT:[-3,8],HT2:[-3,8]},ro_:{x:-14,y:0,ro:-.6},cz:{x:-16,y:8,rol:.12,pit:.1,cj:[-.4,-.4,.6,.6],par:[.1,.1],ci:[4,4]},co2:[-4,8,0,2,2,-6,4,-10]},"io"],
 [3,{J:{R:[-2,6],B:[-2,8],S:[-2,8],HF:[-2,8],HF2:[-2,8],HT:[-2,6],HT2:[-2,6]},ro_:{x:-4,y:1,ro:.2},cz:{x:-5,y:8,rol:.14,pit:.12,par:[-.1,-.1],ci:[-3,0]},co2:[-2,6,0,4,0,0,0,0]},"i"],
 [5,{J:{R:[2,4],B:[2,-12],S:[2,-10],HF:[2,-8],HF2:[2,-8],HT:[2,3],HT2:[2,3]},ro_:{x:0,y:-32,ro:1.6},cz:{x:-2,y:-22,rol:-.24,pit:-.16,yaw:-.08,par:[-.3,-.3],cj:[1.4,1.4,.8,.8],co:{bl:-.16,y:4},ci:[-6,12]},co2:[2,4,0,14,-4,20,-6,26],cv:[-2,8],hm:0},"o"],
 [6,{J:{R:[2,4],B:[2,-11],S:[2,-9],HF:[2,-7],HF2:[2,-7],HT:[2,3],HT2:[2,3]},ro_:{x:0,y:-30,ro:2},cz:{x:-2,y:-20,rol:-.2,pit:-.12,yaw:-.08,par:[-.2,-.2],cj:[1,1,.8,.8],co:{bl:.1,y:1},ci:[-2,4]},co2:[2,4,0,10,-4,10,-6,12],cv:[-2,2]}],
 [8,{J:{B:[0,2],S:[0,2],HF:[0,2],HF2:[0,2]},ro_:{x:0,y:0,ro:2.4},cz:{x:0,y:4,rol:.03},co2:[0,0,0,-4,2,-6,4,-6]},"i"],
 [11.5,{ro_:{ro:TAU*5/12}},"io"]],p:function(E,f){patas(E);E.tg=f*1.6;if(f>=4&&f<=7)E.hm=1.5;E.despues=function(L){var r=E.ro_;
  if(f===3)barrido(L,[r.x-30,226,1,r.x+10,232,3,r.x+56,222,5],LUZ);if(f===4)barrido(L,[r.x-10,228,1,r.x+46,226,5,r.x+82,196,7,r.x+88,160,3],LUZ);
  if(f===4||f===5)[[-.9,30],[-.4,34],[.1,26]].forEach(function(q){chispa(L,r.x+58+cos(q[0])*26,r.y-6+sin(q[0])*26,q[0],q[1]*(f===4?1:.6),2.2,LUZ)});
  if(f>=4&&f<=7){var t=E.qt;chiflido(L,t[0],t[1]-6,-1.9,(f-4)/3,2);chiflido(L,t[0],t[1]-6,-.8,(f-4)/3+.2,2)}if(f===8)ruedo(L,r.x+28,222,34,1,4)}}};
/* escapes de mortero: truena y avienta conos */
D2.esp={k:[[-1,{}],
 [3,{J:{R:[0,16],B:[-2,18],S:[-2,18],HF:[0,18],HF2:[0,18],HT:[0,15],HT2:[0,15]},cz:{x:-2,y:12,pit:.1,rol:.04,par:[.6,.6],cj:[1,1,.8,.8],ci:[2,6]},co2:[0,16,0,20,0,26,-2,30],ae:-.05},"o"],
 [4,{J:{R:[-2,2],B:[-3,4],S:[-3,4],HF:[-2,4],HF2:[-2,4],HT:[-1,2],HT2:[-1,2]},cz:{x:-3,y:0,pit:-.02,rol:-.03,par:[-.2,-.2],cj:[1,1,.6,.6],ci:[-3,-8]},co2:[-2,2,0,-6,2,-14,2,-18]},"o"],
 [8,{J:{R:[-2,2],B:[-3,4],S:[-3,4],HF:[-2,4],HF2:[-2,4],HT:[-1,2],HT2:[-1,2]},cz:{x:-3,y:0,pit:-.02,rol:-.03,par:[-.2,-.2],cj:[1,1,.6,.6],ci:[-3,-8]},co2:[-2,2,0,-6,2,-14,2,-18]}],
 [11.5,{},"io"]],p:function(E,f){var r=f>=4&&f<=8?[20,14,21,13,17][f-4]:0;solo(E,[0,r]);E.cz.y+=r*.7;E.cz.co.y+=mx(0,r-13)*.8;patas(E);if(f>=4&&f<=9){E.hm=1.4;E.ae=[.1,-.06,.12,-.08,.02,0][f-4];E.tg=f*1.3;E.ro_.ro=(f-4)*TAU/15;E.despues=function(L){[[E.q1,-2.3],[E.q2,-1.05],[E.q1,-1.75],[E.q2,-.6],[E.q1,-2.75]].forEach(function(c,j){var u=md((f-4)/5+[0,.4,.8,.2,.6][j],1);if(f===9&&u<.4)return;var q=c[0],d=8+u*78,X=q[0]+cos(c[1])*d,Y=q[1]+sin(c[1])*d*.62+u*u*40;conoVuela(L,X,Y,c[1]+PI/2+u*(j%2?2:-2),.4+u*.36);if(u<.25)[[c[1],22],[c[1]-.5,14],[c[1]+.5,14]].forEach(function(z){chispa(L,q[0],q[1],z[0],z[1],2.6,LUZ)})})}}}};
D2.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.8);E=suma(E,{J:{R:[4,20+b*2],B:[0,24+b*3],S:[0,22+b*2.6],HF:[0,24+b*2],HF2:[0,24+b*2],HT:[2,20+b*1.6],HT2:[2,20+b*1.6],TF:[-8,0],TT:[-6,0]},cz:{x:-3,y:12+b*2.4,rol:.1+c*.015,pit:.08,yaw:-.06,mx:-.2,my:.4,co:{a:.05,bl:.22},ci:[4+c*2,8]},co2:[4,20,-2,40,-6,66,-8,92+c*2],cv:[c*2,3],bq:4});E.cz.par=[.34-b*.06,.4-b*.06];E.cz.cj=[1.4,1.4,-1.5,-1.5];E.ro_.ro=.4;patas(E);E.hm=.62;E.ch=0;E.to=f%5<2?1:0;E.tg=2;
 E.despues=function(L){[0,.5].forEach(function(p){var q=md(f/n+p,1),s=E.cz;if(q<.75)L.ell(s.x+24+q*20,s.y+30-q*6,2+q*5*(1-q)*2,1.5+q*3*(1-q)*2,POL,q<.4?3:2,{fx:1,li:-1})})};return E};
D2.hit=function(f,n,E){var k=[1,.5,-.2,-.05][f];E=suma(E,{J:{R:[-5*k,2*k],B:[-10*k,-8*k],S:[-9*k,-6*k],HF:[-7*k,-5*k],HF2:[-7*k,-5*k],HT:[-3*k,2*k],HT2:[-3*k,2*k]},ro_:{x:-7*k,y:-8*mx(0,k),ro:-.4*k},cz:{x:-13*k,y:-9*k,yaw:-.1*k,pit:-.12*k,rol:.16*k,co:{a:-.08*k,bl:.2*k,y:7*mx(0,k)},ci:[10*k,-9*k]},co2:[-5*k,2*k,-6*k,-8*k,-4*k,-12*k,4*k,-14*k],cv:[4*k,-6*k]});if(f<2){E.cz.par=[.9,.92];E.cz.cj=[-1,-1,1.6,1.6]}patas(E);E.tg=f*2;
 E.despues=function(L){if(f<3)vuelan(L,[[224,84,12,-10,5,2],[214,110,14,-4,4,3],[196,66,6,-15,3.6,1]],f*.8+.4,4);if(f<2)[[-.9,26],[-.3,28],[.3,20],[-1.6,20]].forEach(function(q){chispa(L,E.cz.x+36+cos(q[0])*10,E.cz.y-2+sin(q[0])*12,q[0],q[1]*(f?.5:1),f?1.4:2.4,LUZ)})};return E};
/* escarba con la mano y pita como camión: ya se la saben */
D2.burla=function(f,n,E,w){var e=env(f,0,2,9,11.6),u=md(f/4,1),x,y=0;if(u<.5)x=mz(12,-14,u/.5);else{x=mz(-14,12,(u-.5)*2);y=-sin((u-.5)*TAU)*14}var s=sin(f*TAU/4);E=suma(E,{J:{R:[0,3*e],B:[-3*e,(-3+s*2)*e],S:[-3*e,(-3+s*2)*e],HF:[-2*e,(-3+s*2)*e],HF2:[-2*e,-2*e],HT:[0,3*e],HT2:[0,3*e],TF:[x*e,y*e]},cz:{x:-3*e,y:(-7-s*4)*e,rol:(-.06+s*.06)*e,pit:-.1*e,cj:[(1.4+s)*e,(1.8-s)*e,-.2*e,0],co:{y:mx(0,s)*3*e},ci:[-3*s*e,-5*e]},ro_:{y:-3*e},co2:[0,3*e,s*2*e,-6*e,s*4*e,-12*e,s*8*e,-14*e],cv:[s*5*e,0]});E.cz.par=[mz(.24,.6,e),mz(.26,0,e)];E.aF=y*e*-.03;patas(E);E.tg=f*1.3;if(e>.5)E.hm=1.25;
 E.despues=function(L){if(e<.5)return;var T=E.J.TF;if(u<.5)polvo(L,[T[0]-34-u*20,216-u*14,3*(1-u),T[0]-24-u*12,219-u*8,5.4,T[0]-12,224,3],f);if(f%4<2)brincan(L,[[T[0]-30,218,3,26],[T[0]-42,220,2.2,18]],u+.2);if(f%4===2||f%4===3){var t=E.qt;chiflido(L,t[0],t[1]-6,-1.9,f%2*.4+.2,2);chiflido(L,t[0],t[1]-6,-.8,f%2*.4+.3,2)}};return E};
function hoyo(z,lv,fr,on){return{po:[134,204,118*z,20*z],lv:lv==null?1:lv,f:fr,on:null}}
D2.hunde=function(f,n,E,w){var k=[0,-10,18,62,112,166,214,240][f],z=[0,.7,1,1,1,.9,.62,.32][f];if(f===0){E=suma(E,{J:{R:[0,10],B:[0,12],S:[0,12],HF:[0,12],HF2:[0,12],HT:[0,10],HT2:[0,10]},cz:{y:6,par:[.2,.2]}});return patas(E)}
 E=suma(E,{cz:{rol:[0,-.04,-.08,-.12,-.16,-.18,0,0][f],pit:-.1,cj:[2,2,-.8,-.8],par:[-.4,-.4],co:{y:[0,2,9,12,10,6,0,0][f]},ci:[2,-16]},J:{R:[0,f*3]},co2:[0,f*3,0,-10,0,-24,0,-30]});patas(E);hundir(E,k);if(f===1)E.J.TF=[E.J.TF[0]+6,E.J.TF[1]-4];E.pozo=hoyo(z,[0,.6,1.1,1,.9,.8,.5,.2][f],f>1);E.corte=f>1;if(f>5)E.vacio=1;E.tg=f*1.5;E.despues=function(L){if(f<7)ruedo(L,134,216,114*z,f-1,3);else polvo(L,[112,210,3,128,205,6,144,206,6,158,210,3],4)};return E};
function sale2(E,u){var k=claves(u,[[0,[240]],[1.6,[190]],[2,[110]],[3,[0],"o"],[4,[-28],"o"],[5,[-24]],[6,[4],"i"],[7,[6]],[9,[0]]])[0],q=claves(u,[[0,[1]],[4.6,[1]],[6,[0],"i"],[9,[0]]])[0],g=claves(u,[[0,[0]],[5.4,[0]],[6,[1],"i"],[7,[.7]],[9,[0]]])[0],z=claves(u,[[0,[.4]],[1,[.6]],[2,[1]],[5,[1]],[7,[.6]],[8,[0]]])[0];
 E=suma(E,{J:{R:[0,8*q+10*g],B:[0,-8*q+14*g],S:[0,-8*q+14*g],HF:[0,-4*q+14*g],HF2:[0,14*g],HT:[0,8*q+10*g],HT2:[0,8*q+10*g],TF:[14*q-4*g,-14*q],TF2:[12*q,-12*q],TT:[-14*q-6*g,-6*q],TT2:[-12*q,-6*q]},ro_:{y:-8*q,ro:u*.7},cz:{y:-5*q+9*g,rol:-.16*q+.05*g,pit:-.16*q+.08*g,par:[-.3*q,-.3*q],cj:[1.4*q,1.4*q,.4,.4],co:{y:7*g,bl:-.1*g},ci:[-4,16*q-12*g]},co2:[0,8*q,0,20*q,0,30*q,0,34*q],aF:-.4*q,aT:.4*q});patas(E);hundir(E,k);if(z>.05)E.pozo=hoyo(z,claves(u,[[0,[.3]],[1.5,[.9]],[2,[1.9]],[3,[1.6]],[5,[1]],[8,[.1]]])[0],k>16);E.corte=k>16;if(u<1.8)E.vacio=1;E.tg=u*2;E.hm=1.3;
 E.despues=function(L){if(u<2)brincan(L,[[112,210,3,20],[150,212,3.4,26],[132,204,2.4,30],[96,214,2.2,14],[172,214,2.6,16]],u*.7+.2);if(u>=.9&&u<1.8)torreta(L,122,206-u*3,1.05,u*5);if(u>=1.9&&u<6)vuelan(L,[[120,190,-22,-46,13,1.4],[150,186,20,-52,11,-1.6],[90,200,-30,-30,9,2],[186,200,30,-34,10,-1.2],[70,204,-24,-18,7,1],[206,204,24,-20,7,-2]],(u-1.7)*1.05,8);if(u>=1.9&&u<4)ruedo(L,134,218,112,u-2,5);if(u>=5.9&&u<9){ruedo(L,112,226,90,(u-6)*1.6,8);if(u<7)[[-2.9,40],[-.24,40]].forEach(function(r){chispa(L,134+cos(r[0])*112,218,r[0],r[1],2.4,LUZ)})}};return E}
D2.sale=function(f,n,E){return sale2(E,f)};
/* transformación: hace berrinche, se mete a tragar fierro y revienta hecho aplanadora */
D2.entra=function(f,n,E){if(f<4){var g=[0,1,3,5][f],e=D1.hunde(g,8,base1(0),0);if(f<2){e=suma(base1(0),D1.tele.k[1][1]);D1.tele.p(e,4+f)}e.cz.ojos=OJ2;return fase1("x",f,n,e)}
 if(f===4){E=sale2(E,1.3);E.pozo.po[2]=107;E.pozo.po[0]=132;E.pozo.po[1]=197;E.pozo.po[3]=24;return E}return sale2(E,claves(f,[[5,[2]],[7,[3.6],"l"],[9,[6],"l"],[13,[9]]])[0])};
/* derrota: se le doblan las patas, tose el escape y se queda dormido sobre el rodillo */
D2.ko=function(f,n,E,w){if(f<2)return D2.hit(f,4,E);var t=claves(f,[[2,[0]],[4,[.25]],[6,[1],"i"],[7,[.88]],[8,[1]],[11,[1]]])[0],s=f<6?sin(f*2)*(1-t):0,b=f>7?sin(f*1.6)*1.2:0;E=suma(E,{J:{R:[4*t+4*s,30*t+b],B:[-2*t+7*s,36*t+b],S:[-2*t+7*s,34*t+b],HF:[-4*t+5*s,38*t+b],HF2:[5*s,34*t],HT:[4*t+3*s,28*t+b],HT2:[3*s,28*t],TF:[-26*t,1*t],TT:[-22*t,1*t],TF2:[-10*t,2*t],TT2:[14*t,2*t]},cz:{x:-4*t+9*s,y:15*t+b,rol:.12*t+.1*s,pit:.05*t,yaw:-.1*t,co:{a:.08*t,bl:.42*t},ci:[-6*s,9*t]},ro_:{x:4*s},co2:[4*t,30*t,-4*t,58*t,-2*t,90*t,2*t,114*t],bq:8*t});E.cz.par=[mz(.5,1,t),mz(.5,1,t)];if(f===9)E.cz.par=[.8,1];E.cz.cj=[1.6*t,1.6*t,-1.6*t,-1.6*t];E.ro_.ro=.3;patas(E);E.ch=0;E.hm=f<7?.8:.55;E.to=f<6?1:0;E.tg=f*1.7;
 E.despues=function(L){if(f>=6&&f<=9)ruedo(L,110,224,96,f-6,4);if(f>8){var q=f-9;L.ell(E.cz.x+30+q*5,E.cz.y+28-q*3,3+q,2.2+q*.6,POL,3,{fx:1,li:-1})}};return E};
/* ═════════ 07 · FASE 3 · CHAPOPOTE HIRVIENDO ═════════ */
/* CALLE: listón de avenida que se enrolla. pts=[x,y,vx,vy,…]: centro y medio ancho como vector. Se ve la cara de arriba (asfalto y raya) o la de
   abajo (tierra y varilla) según hacia dónde quede. de,ha: qué tramo se pinta (0..1), para pasar por atrás y por delante del cuerpo */
function banda(pts){var q=sp(pts,4,0,9),n=q.length/4,S=[0],i,W=264,H=232,B={s:new Float32Array(W*H).fill(-1),u:new Float32Array(W*H),c:new Int8Array(W*H),i:new Int16Array(W*H)};for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*4]-q[i*4-4],q[i*4+1]-q[i*4-3]));B.L=S[n-1];B.q=q;B.n=n;B.S=S;return B}
function calle(L,B,de,ha,o){o=o||{};var q=B.q,n=B.n,W=L.w,H=L.h,s=B.s.fill(-1),i;function tri(a,b,c){var x0=mx(0,fl(mn(a[0],b[0],c[0]))),x1=mn(W-1,Math.ceil(mx(a[0],b[0],c[0]))),y0=mx(0,fl(mn(a[1],b[1],c[1]))),y1=mn(H-1,Math.ceil(mx(a[1],b[1],c[1]))),D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(ab(D)<.01)return;for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var X=x+.5,Y=y+.5,l=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/D,m=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/D,k=1-l-m;if(l<-.001||m<-.001||k<-.001)continue;var z=y*W+x;s[z]=l*a[2]+m*b[2]+k*c[2];B.u[z]=l*a[3]+m*b[3]+k*c[3];B.c[z]=a[4];B.i[z]=a[5]}}
 var i0=fl(de*(n-1)),i1=Math.ceil(ha*(n-1));for(i=i0;i<i1;i++){var a=i*4,b=a+4,tx=q[b]-q[a],ty=q[b+1]-q[a+1],ca=(tx*q[a+3]-ty*q[a+2])>0?1:-1;var P0=[q[a]-q[a+2],q[a+1]-q[a+3],B.S[i],-1,ca,i],P1=[q[a]+q[a+2],q[a+1]+q[a+3],B.S[i],1,ca,i],P2=[q[b]+q[b+2],q[b+1]+q[b+3],B.S[i+1],1,ca,i],P3=[q[b]-q[b+2],q[b+1]-q[b+3],B.S[i+1],-1,ca,i];tri(P0,P1,P2);tri(P0,P2,P3)}
 function g(X,Y){return fl(Y)*W+fl(X)}var se=o.se||1,ro=o.roto==null?1:o.roto,LL=B.L;
 function roto(z){var S=s[z],u=B.u[z],e=S<0?9:0;if(S<0)return true;var f=LL-S,h=vn(u*3.2+5,1,se)*20*ro;if(ha>=1&&f<h)return true;if(ab(u)>.93-vn(S/4,u>0?1:7,se)*.14)return true;return false}
 var id=L.f(function(X,Y){return!roto(g(X,Y))},[0,0,W,H],function(X,Y){var z=g(X,Y),u=B.u[z],S=s[z];if(B.c[z]<0)return TIE;if(ab(u)<.13&&md(S,24)<14)return AMA;if(ab(ab(u)-.76)<.05&&vn(S/6,u*2,3)<.7)return BLA;return ASF},
  function(X,Y){var z=g(X,Y),u=B.u[z],S=s[z],i=B.i[z]*4,tx=q[i+4]-q[i],ty=q[i+5]-q[i+1],l=Math.hypot(tx,ty)||1,v=(-ty*.2-ab(tx)*.0+tx*.0)/l,lu=(q[i+2]*.0),k,vz=q[i+3],vx=q[i+2],wl=Math.hypot(vx,vz)||1;
   /* luz: tramos que miran arriba a la izquierda */
   k=B.c[z]>0?(ty/l<-.55?3:tx/l>.3?3:2):(tx/l<-.2?2:1);if(o.som)k+=o.som(X,Y,S);var c=vn(S/9,u*2.2,se+2);
   if(B.c[z]<0){var gr=ab(md(u*3.4+3,1)-.5)<.07;return gr?mx(0,k-1):cl(k+(c>.7?1:c<.25?-1:0),0,4)}
   if(ab(u)<.13&&md(S,24)<14)return cl(k,1,4);if(ab(ab(u)-.76)<.05&&vn(S/6,u*2,3)<.7)return cl(k-1,0,3);return cl(k+(c>.76?1:c<.2?-1:0),1,5)},{li:0,lr:ASF,so:o.so,g:o.g});
 /* canto: grosor de la carpeta en la orilla que da hacia abajo */
 var E=[];for(var y=1;y<H-3;y++)for(var x=1;x<W-1;x++){var z=y*W+x;if(L.l[z]===id&&L.l[z+W]!==id)E.push(z)}E.forEach(function(z){for(var j=0;j<3;j++){var w=z-W*j;if(L.l[w]===id&&B.c[w]>0){L.r[w]=TIE;L.t[w]=j===0?1:j===1?(vn((w%W)/3,2,se)>.5?3:2):0}}});return id}
/* tira de chapopote entre dos puntos: se adelgaza al centro, brilla y gotea */
function brea(L,a,b,r0,r1,cg,ph,o){o=o||{};var mxx=mz(a[0],b[0],.5),my=mz(a[1],b[1],.5)+cg,m=o.m==null?.45:o.m,p=[a[0],a[1],r0,mz(a[0],mxx,.6),mz(a[1],my,.7),mz(r0,r1,.3)*(m+.25),mxx,my,mz(r0,r1,.5)*m,mz(b[0],mxx,.5),mz(b[1],my,.6),mz(r0,r1,.7)*(m+.2),b[0],b[1],r1],T=tubT(p,7),g=L.f(T.te,T.bb,CHA,function(x,y,A){var v=-.55*A.nx-.75*A.ny;return A.r>2.4&&v>.5&&v<.86?4:v>.1?3:v>-.5?2:1},{so:o.so});
 if(o.ve!==0)L.f(T.te,T.bb,LAV,function(x,y,A){var c=sin(A.s*.16+ph)*.34+.18;if(ab(A.w-c)>(A.r>5?.17:.26)||A.r<1.6)return null;return md(A.s-ph*8,22)<9?4:3},{en:g});
 [[.3,8],[.62,11]].forEach(function(d,i){if(o.go===0)return;var s=enT(T,d[0]*T.L),l=d[1]*(.75+.25*sin(ph+i*2));L.tubo([s[0],s[1],1.9,s[0]+.4,s[1]+l*.6,1,s[0]+.4,s[1]+l,1.9],CHA,function(x,y,A){return A.w>.1?3:2},{})});return g}
function enT(T,s){var q=T.q,n=T.n,a=0,i;for(i=0;i<n-1;i++){var l=Math.hypot(q[i*3+3]-q[i*3],q[i*3+4]-q[i*3+1]);if(a+l>=s||i===n-2){var t=cl((s-a)/(l||1),0,1);return[mz(q[i*3],q[i*3+3],t),mz(q[i*3+1],q[i*3+4],t),mz(q[i*3+2],q[i*3+5],t)]}a+=l}}
/* escurrido de lava */
function chorro(L,x,y,l,r,ph,o){L.tubo([x,y,r,x+.6,y+l*.5,r*.62,x+.4,y+l*.86,r*.7,x+.4,y+l,r*1.05],LAV,function(X,Y,A){return A.w>.35?5:A.w>-.3?4:3},o||{lr:LAV,li:1})}
/* costra: losa con brasa asomándose por la orilla */
function costra(L,p,o){L.poly(mv(p,.8,1.8),LAV,function(x,y){return vn(x/5,y/4,7)>.55?4:3},{li:1,lr:LAV});var g=bloque(L,p,o);return g}
/* columna: chapopote que sube en S, espeso y con poco brillo; los ríos de lava bajan serpenteando y se juntan en el charco */
function columna(L,E){var T=tubT(E.col,9),ph=E.w,bx=E.col[0],pie=function(X,Y){var u=(X-bx)/34;return Y<211+7*sq(mx(0,1-u*u))},g=L.f(T.te,T.bb,CHA,function(x,y,A){var w=A.w,v=vn(A.s/11,w*2.2,3);/* w: -1 derecha .. 1 izquierda según sube */return w>.62&&w<.8&&v>.42?4:w>.34?3:w>-.3?(v>.7?3:2):1},{cl:pie});
 L.f(T.te,T.bb,LAV,function(x,y,A){var s=A.s,b=null;[[-.52,.12,1.3,.16],[.02,.15,2.6,.2],[.5,.09,.4,.14]].forEach(function(r){var c=r[0]+sin(s*.085+r[2]+ph)*r[3],gr=r[1]*(.5+.8*vn(s/12,r[2]*3,5)),d=ab(A.w-c)/gr;if(d<1){var f=md(s+ph/TAU*52+r[2]*20,26)<9;b=d<.4?(f?5:4):d<.74?3:2}});return b},{en:g});return{T:T,g:g}}
/* charco que hierve */
function charco(L,x,y,rx,ry,ph){var g=L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry,t=at(b,a);return sq(a*a+b*b)<.9+.1*sin(t*5+1)+.05*sin(t*9)},[x-rx*1.1,y-ry*1.1,x+rx*1.1,y+ry*1.1],CHA,function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry;return b<-.62?3:vn(X/14,Y/3,3)>.66?2:1},{});
 [[-.62,.1,20,3],[.5,.42,26,3],[.02,.5,24,2.6],[.72,-.12,14,2],[-.3,.62,16,2]].forEach(function(q,i){L.ell(x+q[0]*rx,y+q[1]*ry,q[2],q[3],LAV,2,{en:g});L.ell(x+q[0]*rx,y+q[1]*ry+.4,q[2]*.8,q[3]*.66,LAV,3,{en:g});L.ell(x+q[0]*rx-2,y+q[1]*ry+.4,q[2]*.5,q[3]*.36,LAV,4,{en:g})});
 [[-.74,-.3,3.4,0],[.36,-.05,2.6,2],[.84,.3,3,4],[-.12,.86,2.6,1]].forEach(function(q){var t=md(ph/TAU+q[3]/5,1),r=q[2]*sin(t*PI);if(r<1)return;var X=x+q[0]*rx,Y=y+q[1]*ry;L.f(function(u,v){var a=(u-X)/r,b=(v-Y)/(r*.9);return a*a+b*b<=1&&v<=Y+r*.4},[X-r-1,Y-r-1,X+r+1,Y+r+1],LAV,function(u,v){return u<X&&v<Y-r*.2?5:u<X+r*.4?4:3},{li:1})});return g}
/* MANO ABIERTA de losas, brasa en las coyunturas. cur 0 abierta .. 1 garra */
function manoL(L,x,y,k,a,es,o){o=o||{};var M=marco(x,y,k,a,es),c=o.cur||0,dt=o.dt||0,g;function D(p,w,se){p=M(p);w*=k;var n=p.length/2,i;for(i=1;i<n-1;i++)L.ell(p[i*2],p[i*2+1],w*.8,w*.8,LAV,3,{li:1});for(i=0;i<n-1;i++){var A=[p[i*2],p[i*2+1]],B=[p[i*2+2],p[i*2+3]],H=hueso(A,B),q=1-i*.1,u=i===n-2;bloque(L,H(quie(u?[8,-w*q,60,-w*q*.94,100,-w*.34,103,w*.3,64,w*q*.94,8,w*q]:[4,-w*q,92,-w*q,94,w*q,4,w*q],8*k,1.6*k,se+i)),{R:CON,t:3+dt,bv:2*k,tx:0,se:se+i*3})}}
 L.poly(M([-26,-8,26,-10,18,30,-18,30]),LAV,3,{li:1});
 D([-18,-14,-30-c*2,-34,-38+c*8,-56+c*12,-32+c*14,-74+c*30],8.8,510);D([-6,-19,-10,-42,-13+c*3,-66+c*14,-8+c*4,-86+c*36],9.4,520);D([8,-19,12,-42,15,-64+c*14,12-c*2,-82+c*36],9.2,530);D([20,-12,30,-31,38-c*4,-48+c*10,38-c*10,-64+c*26],8.4,540);
 g=bloque(L,M(quie([-27,-8,-24,-18,-8,-23,10,-23,25,-15,27,2,18,28,-16,28,-25,10],10,2.4,550)),{t:3,bv:3*k,se:551,so:[1,2,1]});vena(L,g,M([-14,-20,-8,-8,-13,2,-4,12,-8,26]),k>.6?2:1);
 bloque(L,M(quie([4,2,22,-2,24,8,12,26,-2,22],9,2,552)),{t:4+dt,bv:2.2*k,se:553});
 D([18,14,36,8,48-c*8,-8+c*4,48-c*18,-26+c*12],9.4,560);return M}
/* un brazo flotante. pa 1: la tira de brea que nace del cuerpo (va detrás de la cara); pa 2: losa del antebrazo y mano */
function brazoF(L,b,ph,i,pa){var h=b.h,k=b.k,M=marco(h[0],h[1],k,b.a||0,b.es||1),w=M(b.t==="mano"?[0,26]:[-2,-42]),e=b.e,dt=b.dt||0;
 if(pa===1)return brea(L,b.s,e,7*k+2,6*k+2,b.cg==null?6:b.cg,ph+i,{so:[1,2,1]});
 brea(L,[e[0],e[1]],w,7*k+1,12*k,b.cg2==null?5:b.cg2,ph+i+1,{ve:1});
 var a=at(w[1]-e[1],w[0]-e[0]),N=marco(mz(e[0],w[0],.1),mz(e[1],w[1],.1),k,a),g=costra(L,N(quie([-19,-13,4,-17,20,-10,22,8,2,16,-18,11],10,2.6,570+i*4)),{t:(i%2?2:3)+dt,bv:2.8*k,se:571+i*4});vena(L,g,N([-12,-14,-6,-4,-10,3,-3,12]),1);
 if(b.t==="mano")manoL(L,h[0],h[1],k,b.a||0,b.es||1,{cur:b.cur,dt:dt});else puno(L,h[0],h[1],k,b.a||0,b.es||1,{RL:LAV,dt:dt})}
/* grieta con lava adentro */
function grietaL(L,x,y,a,l,se){var p=[x,y],n=5;for(var i=1;i<=n;i++){var q=a+(i%2?.45:-.45)*(hh(i,se,3)*.8+.3);x+=cos(q)*l/n;y+=sin(q)*l/n*.5;p.push(x,y)}L.ln(p.map(function(v,i){return i%2?v-1:v}),LAV,1,{fx:1,sb:1,g:3});L.ln(p,LAV,function(u){return u<.5?4:3},{fx:1})}
/* salpicadura de lava: dedos gruesos con cabeza de gota que suben, se abren y se rompen. t de 0 (nace) a 1 (cae) */
var LAS=["#7c1620","#d63c14","#ff7f16","#ffc639","#fff4b4"];
function salpica(L,x,y,w,h,t,se,n){var o={fx:1,li:-1},i,E=LAS,al=Math.pow(sin(mn(1,mx(0,t)*1.02)*PI),.7),D=[],k;n=n||6;if(t<=0||t>=1)return;
 for(i=0;i<n;i++){var u=(i+.5)/n*2-1,H=h*al*(.5+.5*hh(i,se,1))*(1-.3*u*u),X=x+u*w*(.45+t*.3),X2=x+u*w*(.8+t*.75),g=mx(1.2,w*.15*(.8+.5*hh(i,se,2))*(1-t*.45));if(H>5)D.push([X,X2,H,g,i])}
 function pas(dr,te,dx,dy,ma){D.forEach(function(d){var X=d[0]+dx,X2=d[1]+dx,H=d[2],g=d[3]*ma;L.tubo([X,y+2+dy,g*1.5+dr,mz(X,X2,.2),y-H*.4+dy,g*.85+dr,mz(X,X2,.62),y-H*.78+dy,mx(.5,g*.5*(1-t*.5))+dr,X2,y-H+dy,g*.86+dr],E,te,o)})}
 pas(1,0,0,0,1);pas(0,1,0,0,1);pas(0,2,-.7,-.7,.72);D.forEach(function(d,i){var X=d[0],X2=d[1],H=d[2],g=d[3];L.tubo([mz(X,X2,.1)-1.2,y-H*.3,.6,mz(X,X2,.34)-1.4,y-H*.52,g*.32,mz(X,X2,.66)-1,y-H*.8,mx(.5,g*.2),X2-1,y-H-1,g*.42],E,3,o);if(i)L.tubo([X-g*1.15,y+1,.9,X-g*1.05,y-H*.18,1.3,X-g*.9,y-H*.4,.5],E,1,o)});D.forEach(function(d){L.ell(d[1]-1.2,y-d[2]-1.2,d[3]*.34,d[3]*.34,E,4,o)});for(i=0,k=rd(w*.42)+3;i<k;i++){var ux=(i+.5)/k*2-1,rr=1.8+hh(i,se,11)*1.9;L.ell(x+ux*w*(.86+t*.3),y+3+sq(1-ux*ux)*w*.09,rr*1.7,rr,E,1,o);L.ell(x+ux*w*(.86+t*.3)-.6,y+2+sq(1-ux*ux)*w*.09,rr*1.3,rr*.66,E,i%3?3:4,o)}
 for(i=0;i<n;i++)for(k=0;k<2;k++){var q=hh(i,k,se+5),p=hh(i,k,se+9),v=t*(.9+q*.5),u2=(i+.5)/n*2-1,gx=x+u2*w*(.7+v*1.5)+(q-.5)*8,gy=y-h*(2.6+p)*v+h*3*v*v-4,r=(1.3+p*1.9)*(1-t*.4);if(gy<y+2&&t>.12){L.ell(gx,gy,r+.8,r*1.2+.8,E,0,o);L.ell(gx,gy,r,r*1.2,E,2,o);L.pt(gx-.6,gy-.8,E,4,{fx:1})}}}
/* brasa que ilumina por abajo a la piedra que toca la lava */
function brasa(L){var w=L.w,h=L.h,C=[],x,y,i;for(y=1;y<h-2;y++)for(x=1;x<w-1;x++){i=y*w+x;var r=L.r[i];if(r!==ASF&&r!==CON||L.t[i]<1)continue;var a=L.r[i+w]===LAV&&L.t[i+w]>1||L.r[i+2*w]===LAV&&L.t[i+2*w]>2,b=L.r[i+1]===LAV&&L.t[i+1]>1;if(a||b&&(x+y)%5)C.push([i,a?2:1])}C.forEach(function(c){L.r[c[0]]=LAV;L.t[c[0]]=c[1]})}
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6);return{w:w,
 col:[134,218,27, 139,204,20, 143,186,15, 142,163,14, 132,139+b*.6,20, 124,115+b*1.2,27, 126,95+b*1.6,25, 136,80+b*1.8,16],
 cz:{fa:3,x:146,y:66+b*2,k:.84,yaw:.4,pit:.16,rol:-.12+c*.02,ab:.46+c*.04,par:[-.1,.1],pu:.62,mx:.3,my:.1,cj:[2,0,.6,.6],co:{a:-.02,bl:c*.05,y:0,fl:1},ci:[-3+c*2,b*1.4],ojos:OJ3,vf:-2+c,w:w},
 ca:ondea([238,214,5.4, 206,212,10, 172,203,12.6, 130,186,13.4, 95,162,16.3, 72,128,19.3, 64,92,20, 56,60,20.6, 36,36,19.4, 10,28,17],w,3.4),fr:0,chr:1,
 br:[{t:"mano",s:[144,102],e:[190,105+b],h:[224,78+c*2],k:.66,a:.36,es:1,cur:.45,z:0,dt:-1},{t:"puno",s:[104,106],e:[70,124+b],h:[34,144+c*2],k:.5,a:.26,z:0,dt:-1},{t:"puno",s:[140,112],e:[180,140+b],h:[214,176+d*2],k:.72,a:-.08,z:1,dt:0},{t:"puno",s:[106,124],e:[84,162],h:[62,198+c],k:.56,a:.1,z:1,dt:0}]}}
/* la calle ondea: onda que viaja del cuerpo a la punta. ca=[x,y,medio ancho,…]; el ancho siempre va cruzado a la dirección */
function ondea(p,w,am){return p.map(function(v,i){var j=fl(i/3),q=mx(0,j-4)/5;return i%3===0?v+sin(w-j*.8)*am*q:i%3===1?v+cos(w-j*.8)*am*.6*q:v})}
function camino(p){var o=[],n=p.length/3;for(var i=0;i<n;i++){var a=mx(0,i-1)*3,b=mn(n-1,i+1)*3,dx=p[b]-p[a],dy=p[b+1]-p[a+1],l=Math.hypot(dx,dy)||1,W=p[i*3+2];o.push(p[i*3],p[i*3+1],-dy/l*W,dx/l*W)}return o}
var D3={};
/* cuatro puños: sube todo como ola, se cierra la calle atrás y caen los cuatro al mismo tiempo */
D3.ata=[[-1,{}],
 [2,{col:[0,0,0,-2,0,0,-6,-2,0,-10,-4,0,-14,-6,2,-14,-8,2,-12,-6,0,-8,-4,0],cz:{x:-8,y:-3,yaw:-.1,pit:-.14,rol:.14,ab:-.2,cj:[1,1,1,1],ci:[6,6],vf:4},ca:[0,0,0,0,0,0,0,0,0,0,0,0,-4,0,0,-6,4,0,-8,10,0,-8,18,0,-6,26,0,-4,34,0],br:[{e:[-2,-30],h:[-4,-30],k:-.04},{e:[-4,-40],h:[2,-84],k:.02},{e:[4,-50],h:[8,-122],k:-.06,z:-1},{e:[-8,-50],h:[-10,-130],k:-.02,z:-1}]},"io"],
 [3,{cz:{x:0,y:2,ab:.1,pit:-.06},br:[{e:[0,-10],h:[4,10]},{e:[0,-20],h:[2,-40]},{e:[6,-24],h:[4,-70],k:.06},{e:[-6,-24],h:[-2,-70],k:.1}]},"i"],
 [5,{col:[0,0,0,0,0,1,2,2,1,4,6,1,8,8,2,12,10,3,14,12,3,14,12,1],cz:{x:10,y:10,k:.07,yaw:-.06,pit:-.06,rol:.05,ab:.12,par:[-.1,-.2],pu:-.1,my:.5,cj:[1,1,.4,.4],co:{a:.05,bl:-.3,y:3},ci:[-10,-16],vf:-9},
  ca:[0,0,0,0,0,0,0,0,0,2,0,0,-6,-2,0,-10,-8,0,-10,-18,0,6,-22,0,40,-16,0,82,8,0],
  br:[{t:"puno",e:[14,6],h:[3,80],k:-.16,a:-.46},{e:[-4,2],h:[-4,20],k:0,a:-.16},{e:[12,6],h:[-14,20],k:.18,a:.02,cg:0},{e:[-2,-12],h:[0,-4],k:.24,a:-.04,cg:0}]},"o"],
 [6,{col:[0,0,0,0,0,1,2,2,1,4,8,1,8,10,2,12,12,3,14,14,3,14,14,1],cz:{x:10,y:12,k:.07,yaw:-.06,pit:-.02,rol:.05,ab:.08,par:[-.1,-.2],pu:-.1,my:.5,cj:[1,1,.4,.4],co:{a:.05,bl:.2,y:2},ci:[-6,-6],vf:-5},
  ca:[0,0,0,0,0,0,0,0,0,2,0,0,-6,0,0,-10,-4,0,-10,-14,0,4,-18,0,34,-12,0,72,8,0],
  br:[{t:"puno",e:[14,8],h:[3,81],k:-.16,a:-.46},{e:[-4,4],h:[-4,21],k:0,a:-.16},{e:[12,8],h:[-14,21],k:.16,a:.02,cg:0},{e:[-2,-10],h:[0,-3],k:.22,a:-.04,cg:0}]}],
 [8,{cz:{x:4,y:3,ab:-.1,ci:[4,4]},ca:[0,0,0,0,0,0,0,0,0,0,0,0,-2,0,0,-4,0,0,-4,-4,0,0,-6,0,10,-4,0,20,2,0],br:[{e:[4,4],h:[4,30],k:-.04},{e:[0,2],h:[2,8]},{e:[0,2],h:[-6,0],k:.06},{e:[0,-2],h:[4,-6],k:.08}]},"io"],
 [11.5,{},"io"]];
function pose3(st,f,n){var E=posa(base3,D3,st,f,n);if(st==="idle"){E.cz.par=[[-.1,.1],[-.1,.1],[-.1,.1],[0,.2],[.1,.3],[-.1,.1],[-.1,.1],[-.1,.1],[.5,.55],[1,1],[.4,.45],[-.1,.1]][f];E.cz.mx=[.3,.3,.3,.3,.3,-.3,-.4,-.4,-.2,.2,.3,.3][f];E.br[0].cur=.45+.2*sin(E.w)}return E}
/* se enfría: la lava se vuelve costra por manchones */
function enfria(L,q){if(q<=0)return;var w=L.w;for(var i=0;i<L.r.length;i++)if(L.r[i]===LAV&&vn((i%w)/9,fl(i/w)/8,7)<q*1.15){L.r[i]=CHA;L.t[i]=[0,1,2,2,3,3][L.t[i]]}}
function orillaC(E){var rx=90*E.chr;return function(X,Y){var u=(X-132)/rx;return u*u<1?Y<214+11*E.chr*sq(1-u*u):Y<213}}
function fase3(st,f,n,E0){var L=new Lz(264,232),E=E0||pose3(st,f,n);if(E instanceof Lz)return E;if(st==="ata"&&f>=5&&f<=8)E.gol=f-5;var w=E.w,B=banda(camino(E.ca)),c=E.col,gol=E.gol!=null,t=E.gol||0,O=E.br,G,z=[1,.86,.55,.28][t],U,gc,fF=E.caF||1;
 if(E.fondo)E.fondo(L,E);
 if(gol)[[2,.08,54],[2,-.35,44],[3,3.05,52],[3,3.5,40],[1,3.2,30],[0,-.2,30],[2,.5,40]].forEach(function(q,i){var h=O[q[0]].h;grietaL(L,h[0]+cos(q[1])*30,h[1]+24*O[q[0]].k,q[1],q[2],i+4)});
 if(E.chr>.05)charco(L,132,214,(gol?104:90)*E.chr,(gol?14:12.5)*E.chr,w);
 if(E.corte)L.cp=orillaC(E);
 if(!E.vacio){
 gc=++L.n;calle(L,B,.5,fF,{se:3,g:gc});
 calle(L,B,0,.24,{se:3,g:gc});
 O.forEach(function(b,i){if(b.z<.5)brazoF(L,b,w,i,1)});O.forEach(function(b,i){if(b.z<.5)brazoF(L,b,w,i,2)});
 /* raíces de brea que agarran el piso */
 if(!E.corte)[[139,200,108,205,84,215,9],[141,200,168,204,194,216,8],[137,204,122,212,112,222,8],[142,204,152,212,160,222,8]].forEach(function(r,i){var T=tubT([r[0],r[1],r[6],r[2],r[3],r[6]*.62,r[4],r[5],2.4],8),g=L.f(T.te,T.bb,CHA,function(x,y,A){var v=-.4*A.nx-.8*A.ny;return v>.5&&v<.8?4:v>.1?3:v>-.5?2:1},{});L.f(T.te,T.bb,LAV,function(x,y,A){var d=ab(A.w-sin(A.s*.2+i+w)*.3);return d<.16?4:d<.32?3:null},{en:g})});
 columna(L,E);
 /* costras: la piel de calle que ya no le queda */
 var X=c[15],Y=c[16],V=[c[9],c[10]];
 costra(L,quie([X-26,Y-6,X-20,Y-20,X-3,Y-19,X-5,Y+3,X-20,Y+7],10,2.6,580),{t:3,bv:2.8,se:581});
 costra(L,quie([X+6,Y-19,X+24,Y-20,X+28,Y-3,X+20,Y+8,X+5,Y+2],10,2.6,582),{t:2,bv:2.8,se:583});
 costra(L,quie([X-18,Y+12,X+1,Y+8,X+5,Y+24,X-8,Y+30],9,2.2,584),{t:2,bv:2.4,se:585});costra(L,quie([X+10,Y+12,X+23,Y+11,X+20,Y+26,X+11,Y+28],9,2.2,586),{t:2,bv:2.4,se:587});
 costra(L,quie([V[0]-13,V[1]+16,V[0]-2,V[1]+12,V[0]+2,V[1]+24,V[0]-7,V[1]+29],8,1.8,588),{t:2,bv:2,se:589});
 calle(L,B,.1,.52,{se:3,g:gc,so:[0,4,1]});
 O.forEach(function(b,i){if(b.z>=.5)brazoF(L,b,w,i,1)});
 G=cabeza(L,E.cz);[[-20,16,2.4,0],[-3,24,3,2],[13,13,2.2,4]].forEach(function(q){var p=G.JQ(q[0],-32,45),l=q[1]*(1+.14*sin(w+q[3]))*(E.ba==null?1:E.ba);if(l>3)chorro(L,p[0],p[1],l,q[2],w)});E.G=G;
 if(E.medio)E.medio(L,E);
 if(gol){U=.36+t*.17;var hm=(O[3].h[0]+O[2].h[0])/2;L.ell(134,220,124-t*16,9-t*1.6,LAV,1,{fx:1,li:-1,sb:1});L.ell(134,220,118-t*18,7-t*1.6,LAV,2,{fx:1,li:-1,sb:1});salpica(L,hm,220,13,34,U,3,4)}
 O.forEach(function(b,i){if(b.z>=.5)brazoF(L,b,w,i,2)});
 if(fF<1)calle(L,B,fF-.02,1,{se:3,g:gc,so:[0,3,1]})}
 L.cp=null;
 if(gol){[[3,-1],[2,1]].forEach(function(q){var h=O[q[0]].h,k=O[q[0]].k;salpica(L,cl(h[0]+q[1]*50*k,22,242),h[1]+31*k,20,50,U,q[0]+7,5)});
  U=t+.7;[[30,120,4,2],[118,52,3,3],[238,118,5,4],[250,86,3,5],[16,96,3,6],[214,60,4,1]].forEach(function(p){lasca(L,p[0],p[1]-U*6+U*U*4,p[2],p[3])})}
 if(E.despues)E.despues(L,E);
 /* pavesas */
 if(!E.vacio&&E.fr<.5)[[98,40,0],[180,30,2],[206,120,4],[24,110,1],[112,20,3],[248,140,5]].forEach(function(p,i){var u=md(w/TAU+p[2]/6,1),x=p[0]+sin(u*6+i)*4,y=p[1]-u*22+8;L.pt(x,y,LAV,u>.6?3:4,{fx:1});if(i%2)L.pt(x+1,y,LAV,3,{fx:1})});
 brasa(L);enfria(L,E.fr);
 luces(L,[[NEO,150,264,10,150,31],[AGU,20,120,10,120,33]]);
 return L}
/* ═════════ 07b · FASE 3 EN MOVIMIENTO ═════════ */
function brs(a){return a.map(function(b){return b||{}})}
/* avanza como ola: el charco se escurre, dos puños caminan y la calle va volando atrás */
D3.run=function(f,n,E,w){var u=f/n;function paso(v,x0,x1,h){v=md(v,1);if(v<.56)return[mz(x0,x1,v/.56),0];var t=(v-.56)/.44;return[mz(x1,x0,CUR.io(t)),-sin(t*PI)*h]}var a=paso(u,226,176,34),b=paso(u+.5,104,48,34),s=sin(w-.4),c=cos(w*2-.5);
 E=suma(E,{col:[0,0,0,1,0,0,3,0,0,6,0,0,10+s*2,c,0,14+s*3,c*2,0,17+s*3,c*2,0,18+s*3,c*3,0],cz:{x:18+s*4,y:5+c*3,rol:.1+s*.03,pit:.04,yaw:-.06,ab:c*.08,co:{y:mx(0,c)*2},ci:[-14,-8+c*4],vf:-9},br:[{t:"puno",s:[12,4],e:[6+s*6,10],h:[-2+s*12,44-s*10],a:-.3},{s:[10,2],e:[-2,c*2],h:[-2-s*6,-6+s*8]},{s:[12,2],e:[mz(180,a[0],.45)-180+4,a[1]*.4],h:[a[0]-214,18+a[1]],k:.04},{s:[10,2],e:[mz(84,b[0],.5)-84,b[1]*.5],h:[b[0]-62,b[1]],k:.06}]});
 E.ca=ondea([238,214,5.4,206,212,10,172,203,12.6,132,186,13.4,98,164,16,72,140,18.6,48,118,19,28,96,19,18,70,18,16,46,16],w*2,7);E.w=w;
 E.despues=function(L){[[22,0],[44,.5]].forEach(function(p,i){var q=md(u*2+p[1],1);salpica(L,p[0]+4-q*10,220,9,20,.2+q*.7,i+3,3)});chispa(L,214,214,-.5,10+c*5,1.6,LAV)};return E};
D3.tele={k:[[-1,{}],[3,D3.ata[1][1],"o"],[8,D3.ata[1][1]]],p:function(E,f,n,w){if(f<2)return E;var d=tiembla(f%4+4,f<4?1:2);E.w=f<4?w:(f%4)/4*TAU;E.br.forEach(function(b,i){var q=tiembla(f%4+4+i,f<4?1:2);b.h=[b.h[0]+q[0],b.h[1]+q[1]]});E.cz.x+=d[0]*.6;E.cz.y+=d[1]*.6;E.cz.co.fl=1.15+(f%2)*.15;E.cz.w=E.w;E.ba=1.2;
 E.despues=function(L){if(f>1)[[70,.0],[196,.5],[104,.75],[232,.25]].forEach(function(p,i){salpica(L,p[0],217,10,26,.12+md((f%4)/4+p[1],1)*.8,i+2,3)});if(f>3)E.br.forEach(function(b,i){var q=1-md((f%4)/4+i*.25,1);[-2.4,-.7].forEach(function(a){chispa(L,b.h[0]+cos(a)*(30*b.k/.6+q*10),b.h[1]+sin(a)*(26*b.k/.6+q*8),a+PI,7+q*6,1.5,LUZ)})})}}};
/* latigazo: la calle entera pasa por arriba de la cabeza y truena adelante */
D3.atb={k:[[-1,{}],
 [2,{col:[0,0,0,0,0,0,-3,0,0,-6,0,0,-10,2,0,-12,3,0,-12,3,0,-12,3,0],cz:{x:-14,y:3,rol:.16,pit:-.06,ab:-.16,cj:[-1,1,.4,.4],ci:[5,5],vf:4},ca:[0,0,0,0,0,0,0,0,0,0,0,0,-6,4,0,-18,4,0,-30,8,0,-36,14,0,-22,4,0,24,-10,0],br:brs([{h:[-8,6],e:[-6,4],s:[-10,3]},{h:[4,10],s:[-10,3]},{h:[-6,6],s:[-10,3]},{h:[4,0],s:[-8,2]}])},"io"],
 [3,{cz:{x:-4,y:2,rol:.02,ab:.05,ci:[-6,4],vf:-4},ca:[0,0,0,0,0,0,0,0,0,0,0,0,-4,0,0,-2,-8,0,8,-34,0,34,-42,0,92,-24,0,160,-8,0],br:brs([{h:[-30,40],e:[-16,20]},{h:[4,4]},{h:[-14,8]},{}])},"i"],
 [5,{col:[0,0,0,0,0,0,1,0,0,3,0,0,7,2,0,10,3,0,12,4,0,12,4,0],cz:{x:12,y:6,rol:.06,pit:.06,yaw:-.02,ab:.12,par:[-.1,-.1],cj:[0,1,.6,.6],ci:[-10,-12],vf:-8,mx:.1,my:.3},ca:[0,0,0,0,0,0,0,0,0,0,0,0,0,-2,0,4,-16,0,24,-52,0,96,-40,1,178,40,0,220,170,3],br:brs([{t:"puno",h:[-66,40],e:[-34,18],s:[8,3],k:-.16},{h:[-2,-8],e:[-6,-6],s:[8,3]},{h:[-34,14],e:[-14,8],s:[8,3]},{h:[-4,0],s:[6,2]}]),caF:.8},"o"],
 [6,{col:[0,0,0,0,0,0,1,0,0,3,0,0,6,2,0,9,3,0,11,4,0,11,4,0],cz:{x:11,y:7,rol:.05,pit:.08,yaw:-.02,ab:.08,par:[-.1,-.1],cj:[0,1,.6,.6],ci:[-4,-4],vf:-4,mx:.1,my:.3},ca:[0,0,0,0,0,0,0,0,0,0,0,0,0,-2,0,4,-15,0,22,-50,0,92,-38,1,174,46,0,217,170,3],br:brs([{t:"puno",h:[-66,41],e:[-34,18],s:[8,3],k:-.16},{h:[-2,-6],e:[-6,-5],s:[8,3]},{h:[-34,14],e:[-14,8],s:[8,3]},{h:[-4,0],s:[6,2]}])}],
 [8,{cz:{x:4,y:2,ci:[4,4]},ca:[0,0,0,0,0,0,0,0,0,0,0,0,-2,0,0,0,-10,0,12,-34,0,44,-34,0,96,-12,0,150,18,0],br:brs([{t:"puno",h:[-30,24],e:[-14,10],k:-.08},{h:[0,-2]},{h:[-14,6]},{}])},"io"],
 [11.5,{},"io"]],p:function(E,f){E.caF=f===5||f===6||f===4?.8:1;E.despues=function(L){if(f===3||f===4)barrido(L,f===3?[60,20,1,110,4,4,168,10,6,214,34,3]:[120,6,1,196,10,5,244,60,9,254,130,5],LUZ);if(f>=5&&f<=8){var t=f-5;[[-2.9,40],[.2,24],[-.3,20],[2.7,36]].forEach(function(g,i){grietaL(L,232+cos(g[0])*16,206+sin(g[0])*8,g[0],g[1],i+2)});polvo(L,[196-t*4,214,3,208-t*3,206-t*2,[8,8,6,3][t],220,212,4],t+3);salpica(L,236,216,18,48,.34+t*.18,5,5);if(t<2)[[-2.6,34],[-2.0,30],[-1.3,28]].forEach(function(q){chispa(L,232+cos(q[0])*20,200+sin(q[0])*16,q[0],q[1]*(t?.6:1),2.4,LUZ)})}}}};
/* volcán: la cabeza se echa para atrás y salen conos prendidos */
D3.esp={k:[[-1,{}],
 [3,{col:[0,0,0,0,0,0,-1,3,1,-2,8,3,-4,12,4,-6,14,4,-6,14,2,-7,14,0],cz:{x:-10,y:14,pit:.06,rol:.12,ab:-.3,par:[.5,.5],cj:[-1,1,.4,.4],ci:[3,6],vf:3},br:brs([{h:[-8,22],e:[-4,12],s:[-5,12]},{h:[6,14],s:[-5,12]},{h:[-8,8],s:[-5,12]},{s:[-4,10]}])},"io"],
 [4,{col:[0,0,0,0,0,0,0,0,0,2,-1,0,4,2,0,6,2,0,6,2,0,6,2,0],cz:{x:6,y:3,pit:-.2,rol:-.08,ab:.12,par:[-.2,-.2],cj:[0,2,.4,.4],ci:[-6,-10],vf:-6},br:brs([{h:[14,-6],e:[6,-4],cur:-.3},{h:[-8,-22],e:[-8,-12]},{h:[8,2]},{h:[-8,-2]}])},"o"],
 [8,{col:[0,0,0,0,0,0,0,0,0,2,-1,0,4,2,0,6,2,0,6,2,0,6,2,0],cz:{x:6,y:3,pit:-.2,rol:-.08,ab:.12,par:[-.2,-.2],cj:[0,2,.4,.4],ci:[-6,-10],vf:-6},br:brs([{h:[14,-6],e:[6,-4],cur:-.3},{h:[-8,-22],e:[-8,-12]},{h:[8,2]},{h:[-8,-2]}])}],
 [11.5,{},"io"]],p:function(E,f){if(f<4||f>9)return;var r=[1,.2,.9,.1,.6,.4][f-4];E.cz.x-=r*4;E.cz.y+=r*2;E.cz.co.y+=r*3;E.cz.co.fl=1+r*.4;E.ba=.4;E.despues=function(L){var x=E.cz.x+20,y=E.cz.y+30;if(f<9)[[-.5,40],[.05,46],[-1,30],[.6,30]].forEach(function(q,i){var l=q[1]*(.6+.5*hh(i,f,2)),c=cos(q[0]),s=sin(q[0]);L.tubo([x,y,5.5,x+c*l*.5,y+s*l*.5,4,x+c*l,y+s*l+l*l*.006,1.2],LAV,2,{fx:1,li:-1});L.tubo([x,y,4,x+c*l*.5,y+s*l*.5,2.6,x+c*l*.9,y+s*l*.9+l*l*.005,.6],LAV,4,{fx:1,li:-1});L.ell(x+c*l*1.2,y+s*l*1.2+l*l*.008,2,2.4,LAV,3,{fx:1,li:-1})});
  for(var j=0;j<6;j++){var u=md((f-4)/5+j/6,1);if(f===9&&u<.3)continue;var a=[-.95,-.1,.55,-.5,.95,-1.25][j],d=22+u*92,X=x+cos(a)*d,Y=y+sin(a)*d+u*u*22,g=a+PI/2+u*2.4,q;llama(L,X-cos(a)*8,Y-sin(a)*8+4,5,13,f+j,j,-cos(a)*6);conoVuela(L,X,Y,g,.44+u*.36)}}}};
D3.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9);E=suma(E,{col:[0,0,4,0,1,5,-2,6,5,0,13,6,3,20+b*2,5,8,26+b*2.6,3,12,28+b*3,0,14,29+b*3,0],cz:{x:15,y:30+b*3.4,rol:.24+c*.02,pit:.16,yaw:-.1,ab:-.02+b*.08,cj:[1.4,1.4,-1.4,-1.4],mx:-.4,my:.5,co:{fl:-.62+b*.08,a:.06,bl:.2},ci:[4+c*2,9],vf:3},br:[{t:"mano",cur:.3,s:[6,24],e:[12,44+b*2],h:[8,112],a:1.5,k:-.06},{s:[6,24],e:[-4,40+b*2],h:[4,54],k:0},{s:[6,24],e:[8,26+b*2],h:[6,20],a:.1},{s:[4,16],e:[0,14+b],h:[2,2]}]});E.cz.cj=[1.6,1.6,-1.6,-1.6];E.cz.par=[.22-b*.05,.32-b*.05];E.ca=ondea([238,214,5.4,206,212,10,172,206,12.6,134,196,13,102,184,14.6,76,172,15.6,54,166,15.6,34,174,15,18,190,13,8,208,9],w,2);E.fr=.28+b*.05;E.ba=.8;
 E.despues=function(L){[0,.5].forEach(function(p){var q=md(f/n+p,1);if(q<.8)L.ell(E.cz.x+26+q*20,E.cz.y+30-q*16,2+q*5*(1-q)*2,1.8+q*4*(1-q)*2,HUM,q<.4?3:2,{fx:1,li:-1})})};return E};
D3.hit=function(f,n,E){var k=[1,.5,-.2,-.05][f];E=suma(E,{col:[0,0,0,0,0,0,-2*k,0,0,-6*k,0,0,-10*k,2*k,0,-14*k,2*k,0,-15*k,0,0,-16*k,0,0],cz:{x:-18*k,y:-2*k,yaw:-.12*k,pit:-.14*k,rol:.26*k,co:{y:7*mx(0,k),a:-.1*k,fl:.3*mx(0,k)},ci:[12*k,-8*k],vf:8*k},br:[{s:[-12*k,0],e:[-4*k,-8*k],h:[8*k,-10*k],cur:-.5*mx(0,k)},{s:[-12*k,0],e:[-10*k,-6*k],h:[-4*k,-14*k]},{s:[-12*k,0],e:[-4*k,-8*k],h:[8*k,-12*k]},{s:[-10*k,0],e:[-6*k,-4*k],h:[-6*k,-8*k]}],ca:[0,0,0,0,0,0,0,0,0,-2*k,0,0,-4*k,0,0,-4*k,2*k,0,2*k,4*k,0,10*k,8*k,0,18*k,8*k,0,24*k,6*k,0]});if(f<2){E.cz.par=[.88,.9];E.cz.cj=[-1,-1,1.6,1.6]}
 E.despues=function(L){if(f<3)salpica(L,E.cz.x+30,E.cz.y+24,14,34,.25+f*.25,4,4);if(f<2)[[-.9,26],[-.3,30],[.3,22]].forEach(function(q){chispa(L,E.cz.x+30+cos(q[0])*12,E.cz.y-4+sin(q[0])*14,q[0],q[1]*(f?.5:1),f?1.4:2.4,LUZ)})};return E};
/* «vente, vente»: se carcajea y llama con la mano */
D3.burla=function(f,n,E,w){var e=env(f,0,2,9,11.6),j=.5+.5*sin(f*TAU/3),v=.5+.5*sin(f*TAU/4),d=sin(f*TAU/4-1);E=suma(E,{col:[0,0,0,0,0,0,-1*e,0,0,-3*e,0,0,-6*e,-j*2*e,0,-8*e,-j*3*e,0,-8*e,-j*3*e,0,-9*e,-j*4*e,0],cz:{x:-10*e,y:(-j*5+2)*e,rol:(.14+.04*d)*e,pit:-.14*e,yaw:-.06*e,ab:(-.2+.34*j)*e,cj:[0,2*e,-.6*e,-.2*e],co:{y:j*3*e,fl:j*.25*e},ci:[4*d*e,-5*j*e]},br:[{s:[-6*e,-j*2*e],e:[-2*e,-2*e],h:[-6*e+d*3*e,-2*e],cur:(-.55+v*1.35)*e,k:.06*e,a:(.1-v*.2)*e},{s:[-6*e,-j*2*e],e:[-4*e,-j*4*e],h:[0,(-8-j*6)*e]},{s:[-6*e,-j*2*e],h:[-4*e,(-2-j*5)*e]},{h:[-2*e,-j*2*e]}]});E.cz.par=[mz(-.1,.56,e),mz(.1,-.05,e)];return E};
/* hierve y se tapa solo: solo queda un charquito con una burbuja */
D3.hunde=function(f,n,E,w){var k=[0,-8,22,70,118,168,215,240][f],q=mn(1,f/2),z=[1,1.08,1.1,1.05,.95,.78,.5,.24][f];E=suma(E,{cz:{pit:-.12*q,rol:.1*q,co:{y:[0,1,6,8,6,0,0,0][f],fl:.4*q},vf:0,ci:[0,-14*q],par:[-.1,-.1]},br:[{h:[-6*q,-22*q],e:[-4*q,-14*q],cur:-.4*q},{t:"mano",h:[6*q,-60*q],e:[0,-34*q],a:-.5*q,cur:.3},{h:[-10*q,-70*q],e:[-2*q,-30*q]},{h:[-4*q,-70*q],e:[-4*q,-30*q]}],ca:[0,0,0,0,0,0,-8*q,0,0,0,0,0,4*q,0,0,8*q,-4*q,0,10*q,-10*q,0,12*q,-14*q,0,22*q,-12*q,0,38*q,-6*q,0]});hundir(E,k);E.chr=z;E.corte=1;if(f>5)E.vacio=1;
 E.despues=function(L){if(f>1&&f<7){salpica(L,132-70*z,219,18,44*z,.12+(f-1)*.15,3,5);salpica(L,132+70*z,219,18,44*z,.12+(f-1)*.15,6,5)}if(f===7)L.ell(134,212,4,3.4,LAV,4,{li:1})};return E};
function sale3(E,u){var k=claves(u,[[0,[240]],[1.8,[200]],[3,[70],"o"],[4,[0],"o"],[5,[-4],"o"],[6,[3]],[7,[-1]],[9,[0]]])[0],q=claves(u,[[0,[1]],[4.6,[1]],[6.2,[0],"x"],[9,[0]]])[0],z=claves(u,[[0,[.3]],[1,[.55]],[2,[1]],[3,[1.15]],[6,[1.05]],[9,[1]]])[0];
 E=suma(E,{cz:{pit:-.2*q,rol:.08*q,ab:.12*q,co:{fl:.2*q,y:1*q},ci:[-2,14*q],par:[-.1*q,-.2*q]},br:[{h:[2*q,-18*q],e:[0,-14*q],cur:-.4*q},{t:q>.5?"mano":"puno",h:[4*q,-70*q],e:[-2*q,-36*q],a:-.55*q,cur:.1*q,k:.06*q},{h:[6*q,-84*q],e:[4*q,-34*q]},{h:[-16*q,-96*q],e:[-10*q,-36*q]}],ca:[0,0,0,0,0,0,0,0,0,0,0,0,0,-2*q,0,2*q,-6*q,0,10*q,-10*q,0,22*q,-14*q,0,44*q,-8*q,0,72*q,4*q,0]});hundir(E,k);E.chr=z;E.corte=k>2;if(u<2.2)E.vacio=1;E.w=u;
 E.despues=function(L){if(u<1.9){[[112,.2],[150,.6],[132,0]].forEach(function(p,i){salpica(L,p[0],214,9,18+u*14,.15+md(u*.45+p[1],1)*.75,i+2,3)})}if(u>=1.9&&u<5.5){var t=(u-1.9)/3.7;salpica(L,132,220,52,150,.18+t*.8,8,9);salpica(L,62,221,24,74,.12+t*.82,4,5);salpica(L,206,221,24,74,.12+t*.82,6,5)}if(u>=5.9&&u<8){var v=.2+(u-5.9)*.34;salpica(L,E.br[3].h[0]-26,222,16,34,v,5,4);salpica(L,E.br[2].h[0]+20,222,16,34,v,7,4)}};return E}
D3.sale=function(f,n,E){return sale3(E,f)};
/* transformación: a la aplanadora se le parte la costra, escurre lava y truena la columna */
D3.entra=function(f,n,E){if(f<4){var e=f===0?D2.hit(0,4,base2(0)):D2.tired(f*2,10,base2(f*1.2),f*1.2),d=tiembla(f+3,2);e.cz.ojos=OJ3;solo(e,d);e.cz.x+=d[0];e.hm=1.2;e.ch=0;e.fondo=function(L){if(f)charco(L,132,216,[0,50,80,100][f],[0,7,10,13][f],f)};
  e.despues=function(L){var a=hueso(e.J.R,e.J.B);[[[18,-20],1],[[58,-34],1],[[92,-40],2],[[40,10],2],[[76,20],3]].forEach(function(p,i){if(f<p[1])return;var q=a(p[0]);salpica(L,q[0],q[1]+4,10+f*2,22+f*14,.3+hh(i,f,2)*.2,i+f,4)});if(f===3){salpica(L,e.cz.x-6,e.cz.y-20,34,62,.34,5,6);salpica(L,60,222,30,96,.4,4,6);salpica(L,200,222,30,96,.4,7,6)}};
  var L=fase2("x",f,n,e);if(f){for(var i=0;i<L.r.length;i++){var x=i%L.w,y=fl(i/L.w);if((L.r[i]===ASF||L.r[i]===CON)&&L.t[i]>0){var v=ab(vn(x/11,y/10,21)-.5);if(v<[0,.018,.04,.075][f]){L.r[i]=LAV;L.t[i]=v<[0,.008,.02,.04][f]?4:2}}}}return L}
 return sale3(E,claves(f,[[4,[1.9]],[9,[6],"l"],[13,[9]]])[0])};
/* bien tapado, por fin: carpeta nueva, raya derechita, corona de aviso y cara de descanso */
function parche(L,q,f){var x=132,y=206,rx=100*q,ry=21*q,g=L.ell(x,y+3,rx+2,ry+1,TIE,1,{});g=L.ell(x,y,rx,ry,ASF,function(X,Y,A){return A.d>.9?(A.ny<0?4:1):vn((X-x)/16,(Y-y)/4,3)>.78?3:2},{});
 [-3.4,0].forEach(function(d){L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry;return a*a+b*b<.88&&ab(Y-y-15-d)<.95},[x-rx,y-ry,x+rx,y+ry+4],AMA,function(X){return X<x-10?3:2},{en:g})});
 /* cara dormida en relieve: cejas flojas, dos párpados y media sonrisa */
 [-1,1].forEach(function(s){var c=x+6+s*25;L.poly([c-12,y-7-s*-1.5,c+12,y-7-s*1.5,c+12,y-4-s*1.5,c-12,y-4-s*-1.5],ASF,4,{en:g});L.ln([c-10,y-1,c-5,y+2.6,c+5,y+2.6,c+10,y-1],POZ,0,{en:g,sp:1,g:2});L.ln([c-8,y+3.6,c,y+5.4,c+8,y+3.6],ASF,3,{en:g,sp:1})});L.ln([x-6,y+6.4,x+2,y+8.6,x+14,y+8.4,x+22,y+4.8],POZ,0,{en:g,sp:1,g:2});
 return g}
D3.ko=function(f,n,E,w){if(f<2){E=D3.hit(f,4,E);E.fr=f*.12;return E}if(f<7){var t=(f-2)/4,k=[0,6,34,86,150][f-2],s=sin(f*2.4)*(1-t);E=suma(E,{col:[0,0,0,0,0,2,0,0,4,2*s,0,5,6*s,0,5,8*s,0,2,8*s,0,0,8*s,0,0],cz:{x:9*s,y:4*t,rol:.2*s+.12*t,pit:.1*t,ab:-.3*t,co:{fl:-.9*mn(1,t*1.8),a:.1*t},ci:[-6*s,6*t],cj:[0,2*t,-1.2*t,-1.2*t]},br:[{cur:.4*t,h:[4*s,40*t],e:[0,16*t]},{h:[4*s,20*t]},{h:[-4*s,16*t]},{h:[0,4*t]}],ca:[0,0,0,0,0,0,0,0,0,0,0,0,0,4*t,0,2*s,12*t,0,-2,26*t,0,-6,40*t,0,-4,60*t,0,4,84*t,0]});E.cz.par=[mz(.2,.9,t),mz(.3,.9,t)];hundir(E,k);E.fr=.2+t*.85;E.corte=1;E.ba=1-t*.8;E.chr=1.05;E.despues=function(L){[[60,.1],[132,.5],[206,.8]].forEach(function(p){humo(L,p[0],208,f/12+p[1],.7,-14,60)});if(f===6)ruedo(L,132,218,100,0,3)};return E}
 E.vacio=1;E.chr=0;var q=[.98,1.03,1,1,1][f-7],y=[-7,3,0,0,0][f-7];E.despues=function(L){parche(L,q,f);var a=[-.12,.1,.03,0,0][f-7];cono(L,161,191+y,.5+a,.56,{ro:1});cono(L,113,191+y,-.34+a,.56,{bl:-.4});cono(L,137,189+y,.08+a,.86,{bl:.1});cinta(L,[108,190+y,124,193+y,148,193+y,166,190+y],2.2,{});cinta(L,[108,190+y,100,193+y,92+(f%2),191,84,195+(f%2)],1.9,{b:-.1});if(f<10)ruedo(L,132,218,100,f-6,3);if(f>8)[[70,0],[188,.4]].forEach(function(p){humo(L,p[0],204,f/12+p[1],.42,-8,30)});if(f>=10){var c=[214,192],l=f===10?8:5;[0,PI/2,PI,-PI/2].forEach(function(r){chispa(L,c[0]+cos(r)*2,c[1]+sin(r)*2,r,l,1.5,LUZ)})}};return E};
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJO,OJ2,OJ3,BOC,LUZ,AGU,NEO],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7,hunde:14,sale:14},VUE={tele:[.5,1],esp:[.334,.75]};
var NF={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12,hunde:8,sale:10};
TALLER.bache={fases:[{w:264,h:232,ox:132,oy:224,cara:[172,115],nf:NF,cps:CPS,vuelta:VUE,u:20,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},{w:264,h:232,ox:132,oy:224,cara:[187,128],nf:NF,cps:CPS,vuelta:VUE,u:20,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},{w:264,h:232,ox:132,oy:224,cara:[153,77],nf:NF,cps:CPS,vuelta:VUE,u:20,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}]};
})();
