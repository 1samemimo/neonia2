/* LA CATRINA NEÓN · jefa de la zona 7 (panteón). Tres fases: La que recibe (S sentada en su tumba-altar, sombrero descomunal),
   El vals (campana en espiral, falda de carrusel, baila con nadie) y La ofrenda viva (mariposa de papel picado calado, halo de velas, copal por pelo).
   Motor de pinatota.js: cada pixel guarda rampa + tono + capa. Todo sale de un esqueleto y parámetros: nada de imágenes giradas. */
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
function antesDe(fn,st,f,n,k){var g=f-k;return fn(st,CIC[st]?md(g,n):mx(0,g),n)}
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a crema o rosa */
var HUE=["#1d1030","#56366f","#9a7cb0","#d2b9d0","#f4e6dc","#fffcf0"],   /* hueso de azúcar */
 VES=["#0e0619","#220f3d","#3d1d68","#6233a0","#9460d4","#cfa0f4"],       /* terciopelo violeta */
 MAG=["#28062a","#5a0b4a","#9c1566","#dc3488","#ff78ae","#ffc6d8"],       /* tafetán magenta */
 SOM=["#0a0614","#190d30","#301b55","#4f3284","#8159bd"],                 /* fieltro del sombrero */
 FOR=["#14041a","#2f0a33","#56114d","#851d68","#bd3c88"],                 /* forro plisado */
 AMA=["#3a0f22","#8f2c14","#dd5f0e","#ff941c","#ffc838","#fff0a0"],       /* cempasúchil */
 CER=["#35203a","#8a6874","#d6b494","#f5e4c0","#fffbe6"],                 /* cera */
 FUE=["#7a1a10","#e0481a","#ff8f1f","#ffd23e","#fff6bd"],                 /* flama */
 NEG=["#07050e","#150c25","#2a1a45","#4a3270","#8463b4"],                 /* satín negro de los guantes */
 PEL=["#07050e","#1a1034","#342060","#5b3c98","#9a78dc"],                 /* pelo */
 BLA=["#2a2048","#6d629c","#b9b0da","#efeafc","#ffffff"],                 /* encaje */
 PIE=["#0b091c","#1a1736","#2c2a55","#46447a","#6d6ca6","#a3a3d4"],       /* cantera */
 CEN=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],
 ORO=["#2b1020","#6e3018","#b8691c","#eaa92e","#ffdf6b","#fff8c8"],
 VIN=["#14051a","#360a2c","#6b123f","#a92452","#e0506b","#ffa28f"],       /* vino del vals */
 HUM=["#1d1844","#3b3a7a","#6a74b8","#a5b9e6","#e0f0ff"],                 /* copal */
 SOC=["#0c0414","#2a0c38","#521c62","#8a3c92"],                           /* cuencas y sombra de ojos */
 BOC=["#12030e","#3c0826","#6e1040","#b02a62"],
 RUB=["#1d1030","#8a3f7a","#c46a9c","#eda6c0","#fbc9d2"],                 /* rubor */
 OJ1=["#0a0614","#4a0c3c","#a3185e","#f0408c","#ffa0c4","#b9a0cc","#efe2f2","#ffffff"], /* ojo: 0 tinta 1-4 iris 5-6 blanco 7 brillo */
 OJ2=["#0a0614","#5c2008","#b8560c","#f7a21c","#ffdf72","#c0a0b8","#f6e8e2","#ffffff"],
 OJ3=["#0a0614","#0b3a4e","#0f8c98","#2ee0d0","#b0fff0","#a0a8d8","#e6eafa","#ffffff"];
/* ═════════ 03 · PINCELES DE TELA, PLUMA Y FLOR ═════════ */
/* curva con medida: at(t) → [x,y,tx,ty] a distancias parejas */
function ruta(p,D,ce){if(!Array.isArray(p))return p;var q=sp(p,2,ce,D||8);if(ce)q.push(q[0],q[1]);var n=q.length/2,S=[0],i;for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*2]-q[i*2-2],q[i*2+1]-q[i*2-1]));var T=S[n-1]||1;
 return{L:T,at:function(t){var s=cl(t,0,1)*T,a=0,b=n-2;while(a<b){var m=(a+b+1)>>1;if(S[m]<=s)a=m;else b=m-1}var k=(s-S[a])/((S[a+1]-S[a])||1),dx=q[a*2+2]-q[a*2],dy=q[a*2+3]-q[a*2+1],l=Math.hypot(dx,dy)||1;return[q[a*2]+dx*k,q[a*2+1]+dy*k,dx/l,dy/l]}}}
/* malla: tira de cuadros entre dos orillas T y B (mismo largo). pix(u,v,x,y) → [rampa,tono] o null; u = muestra con fracción, v 0 en T … 1 en B */
function malla(L,T,B,pix,op){op=op||{};var n=T.length/2,a=1e9,b=1e9,c=-1e9,d=-1e9,i,x,y;for(i=0;i<n*2;i+=2){a=mn(a,T[i],B[i]);c=mx(c,T[i],B[i]);b=mn(b,T[i+1],B[i+1]);d=mx(d,T[i+1],B[i+1])}
 var gx=fl(a)-1,gy=fl(b)-1,w=mn(700,Math.ceil(c)-gx+2),h=mn(700,Math.ceil(d)-gy+2),G=new Int16Array(w*h).fill(-1),U=new Float32Array(w*h),V=new Float32Array(w*h),RR=new Array(w*h);
 function dl(ax,ay,bx,by,X,Y){return((bx-ax)*(Y-ay)-(by-ay)*(X-ax))/(Math.hypot(bx-ax,by-ay)||1)}
 for(var q=0;q<n-1;q++){i=op.or?op.or(q):q;var j=i*2,x0=T[j],y0=T[j+1],x1=T[j+2],y1=T[j+3],x2=B[j+2],y2=B[j+3],x3=B[j],y3=B[j+1],ar=(x2-x0)*(y3-y1)-(x3-x1)*(y2-y0),s=ar<0?-1:1;if(ab(ar)<.02)continue;
  for(y=mx(0,fl(mn(y0,y1,y2,y3))-gy);y<=mn(h-1,fl(mx(y0,y1,y2,y3))-gy);y++)for(x=mx(0,fl(mn(x0,x1,x2,x3))-gx);x<=mn(w-1,fl(mx(x0,x1,x2,x3))-gx);x++){var X=x+gx+.5,Y=y+gy+.5,e0=dl(x0,y0,x1,y1,X,Y)*s,e1=dl(x1,y1,x2,y2,X,Y)*s,e2=dl(x2,y2,x3,y3,X,Y)*s,e3=dl(x3,y3,x0,y0,X,Y)*s;if(e0<-.05||e2<-.05||e1<-.35||e3<-.35)continue;var z=y*w+x;G[z]=i;U[z]=cl(e3/((e1+e3)||1),0,1);V[z]=cl(e0/((e0+e2)||1),0,1)}}
 function zz(x,y){x=fl(x)-gx;y=fl(y)-gy;return x<0||y<0||x>=w||y>=h?-1:y*w+x}
 return L.f(function(x,y){var z=zz(x,y);return z>=0&&G[z]>=0},[a-1,b-1,c+1,d+1],function(x,y){return RR[zz(x,y)]},function(x,y){var z=zz(x,y),r=pix(G[z]+U[z],V[z],x,y);if(!r)return null;RR[z]=r[0];return r[1]},op)}
/* holán: tira fruncida que nace en la curva p y cae hasta la curva o.a (o a distancia o.h). o.n pliegues · am vuelo · fa fase · R tela · Ri revés · en encaje px · b luz · ir irregular */
function holan(L,p,o){var C=ruta(p),D=o.a&&ruta(o.a),n=o.n,K=mx(6,rd(n*7)),T=[],B=[],H=[],i,am=o.am==null?2.4:o.am,fa=o.fa||0,se=o.se||1,ir=o.ir==null?1:o.ir,b=o.b||0,Ri=o.Ri||o.R,en=o.en||0,Re=o.Re||BLA,W=(D||C).L;
 function fi(t){var z=t*n+ir*(.3*sin(t*9+se)+.15*sin(t*23+se*2))+fa;return z-fl(z)}
 for(i=0;i<=K;i++){var t=i/K,q=C.at(t),f=(fi(t)-.5)*TAU,d,h,e;if(D){e=D.at(t);d=[e[0]-q[0],e[1]-q[1]];h=Math.hypot(d[0],d[1])||1;d=[d[0]/h,d[1]/h];h+=(o.ex||0)}else{h=typeof o.h==="function"?o.h(t):o.h;d=o.d?o.d(t,q):[-q[3],q[2]]}
  var c=cos(f),s=sin(f),l=mx(1,h+am*c),lx=d[1],ly=-d[0];if(lx*q[2]+ly*q[3]<0){lx=-lx;ly=-ly}T.push(q[0],q[1]);B.push(q[0]+d[0]*l+lx*am*.6*s,q[1]+d[1]*l+ly*am*.6*s);H.push(l)}
 return malla(L,T,B,function(u,v,x,y){var t=u/K,f=fi(t),h=H[mn(K,rd(u))],dn=(1-v)*h,z,ab_=.5+.5*mn(1,v*1.3);
  /* .5 es la cresta: antes mira a la luz, después se va a la sombra; el fruncido nace apretado y se abre */
  z=f<.09*ab_+.03||f>.93?0:f<.5-.27*ab_?2:f<.5?3:f<.5+.2*ab_?2:1;if(o.hi&&z===3&&f>.34&&f<.47&&v>.24&&v<.8&&hh(fl(t*n+fa+.5),se,7)>.42)z=4;if(o.lar&&z<2&&v<o.lar*hh(rd(t*n),se,3))z=2;if(v<.1&&z>0)z--;z+=b;
  if(en&&dn<en)return[Re,f<.08||f>.95?1:f<.62?3:2];if(en&&dn<en+1.1)return[o.R,mx(0,z-2)];
  if(z<=b&&v>.5)return[Ri,mx(0,(o.ri||0))];return[o.R,mx(0,z)]},{so:o.so,li:o.li==null?0:o.li,g:o.g,cl:o.cl,sb:o.sb,no:o.no,sno:o.sno})}
/* pluma de avestruz: p eje de la raíz a la punta · r medio ancho · hoja suave con muescas; encima, mechones de barba que cuelgan y se rizan */
function pluma(L,p,o){var C=ruta(p,10),r=o.r||14,R=o.R||MAG,K=110,T=[],B=[],i,m=o.m||13,id;
 function an(t){return r*(t<.3?.26+.74*sin(t/.3*PI/2):t<.72?1:t<.96?1-.42*Math.pow((t-.72)/.24,1.4):.58*sq(mx(.02,1-Math.pow((t-.96)/.04,2))))}
 function fr(z){return z-fl(z)}function R_(t,e){return o.Rp&&t+e*.05>(o.pu||.74)?o.Rp:R}
 for(i=0;i<=K;i++){var t=i/K,q=C.at(t),W=an(t)*(.8+.05*sin(t*41)),W2=an(t)*(.72+.05*sin(t*37+2)),d=.25;T.push(q[0]+q[3]*W+q[2]*W*d,q[1]-q[2]*W+q[3]*W*d);B.push(q[0]-q[3]*W2+q[2]*W2*d,q[1]+q[2]*W2+q[3]*W2*d)}
 id=malla(L,T,B,function(u,v){var t=u/K,e=ab(v-.5)*2,s=v<.5?1:-1,q=C.at(t),l=s*q[3]*-.52-s*q[2]*-.64;return[R_(t,e),mx(1,(l>.1?3:l>-.4?2:1)-(e<.4?1:0))]},{li:0,so:o.so,v:o.v});
 /* mechones: de la punta hacia la raíz, alternando lados; cada uno nace en el raquis, corre hacia la punta y se abre */
 for(i=m*2;i>=0;i--){var s=i%2?1:-1,h=hh(i,3,5),t0=(i+h*.5)/(m*2+1)*.93+.015,ql=C.at(t0),l=(17+h*9)*mn(1,.55+an(t0)/r*.5)/C.L,q1=C.at(mn(1,t0+l*.55)),q2=C.at(mn(1,t0+l)),w0=an(t0),w1=an(mn(1,t0+l*.55)),w2=an(mn(1,t0+l))*(s>0?1.02:1.16)*(.9+.24*hh(i,7,2)),
   P=[ql[0]+ql[3]*s*w0*.1,ql[1]-ql[2]*s*w0*.1,r*.1, q1[0]+q1[3]*s*w1*.52,q1[1]-q1[2]*s*w1*.52,r*.27, q2[0]+q2[3]*s*w2*.88,q2[1]-q2[2]*s*w2*.88,r*.2, q2[0]+q2[3]*s*w2+q2[2]*r*.36,q2[1]-q2[2]*s*w2+q2[3]*r*.36+(s<0?1:0),.6],
   lu=s*q1[3]*-.52-s*q1[2]*-.64,b=lu>.1?3:lu>-.4?2:1;if(t0+l>.97&&i%3)continue;(function(b,t0,s){L.tubo(P,R_(t0+l*.6,.5),function(x,y,A){var z=A.w*s;return A.u<.16?mx(1,b-1):z>.38&&A.u>.3?b+2:z>-.3?b+1:b},{li:1,D:5})})(b,t0,s)}
 var rq=[];for(i=0;i<=14;i++){q=C.at(i/14*.94);rq.push(q[0],q[1])}L.ln(rq,R,5,{on:1});return id}
/* tirabuzón: mechón torcido que se adelgaza; v vueltas, fa giro */
function rizo(L,p,r,o){o=o||{};var C=ruta(p,8),v=o.v||mx(2,C.L/(r*1.9)),n=mx(8,rd(v*6)),q=[],i,fa=o.fa||0;for(i=0;i<=n;i++){var t=i/n,a=C.at(t);q.push(a[0],a[1],r*(1-.62*t*t)*(.66+.4*ab(sin(PI*(t*v+fa)))))}
 var T=tubT(q,1);return pinta(L,T,o.R||PEL,function(x,y,A){var z=A.u*v+A.w*.3+fa,f=z-fl(z),l=-.55*A.nx-.7*A.ny;if(f<.17)return 0;return l>.28?(f>.36&&f<.66?4:3):l>-.35?2:1},{li:0,so:o.so,sb:o.sb})}
/* flor de cempasúchil: dos coronas de pétalos rizados y botón */
function cempa(L,x,y,r,o){o=o||{};var R=o.R||AMA,a=o.a||0,ry=o.ry||1,i,j,n;
 if(r<4.7)return L.f(function(X,Y){var u=X-x,v=(Y-y)/ry,d=Math.hypot(u,v);return d<=r*(.84+.2*ab(cos((at(v,u)+a)*3)))},[x-r-2,y-r-2,x+r+2,y+r+2],R,function(X,Y){var u=(X-x)/r,v=(Y-y)/r,d=Math.hypot(u+.12,v+.18);return d<.3?5:d<.62?4:u*.5+v*.6>.42?2:3},{so:o.so,li:0,sb:o.sb});
 var g=L.ell(x,y,r*.88,r*.88*ry,R,1,{so:o.so,li:0});[[.72,.35,rd(5+r*.55),2],[.4,.32,rd(3+r*.42),3]].forEach(function(q,j){n=q[2];for(i=0;i<n;i++){var t=a+(i+j*.5)/n*TAU,l=cos(t)*-.52+sin(t)*-.64;L.ell(x+cos(t)*r*q[0],y+sin(t)*r*q[0]*ry,r*q[1],r*q[1]*(.8+.2*ry),R,q[3]+(l>.2?1:l<-.5&&!j?-1:0),{li:j?2:1})}});
 L.ell(x-r*.04,y-r*.06,r*.27,r*.25*ry,R,5,{li:3});return g}
/* pétalo suelto */
function petalo(L,x,y,a,s,t,o){var c=cos(a),n=sin(a),q=s*.56;L.poly([x-c*s,y-n*s,x-c*s*.1+n*q,y-n*s*.1-c*q,x+c*s,y+n*s,x+c*s*.2-n*q*.8,y+n*s*.2+c*q*.8],AMA,t==null?3:t,{fx:o&&o.tinta?0:1,li:o&&o.tinta?0:-1});if(s>2.6)L.ln([x-c*s*.5,y-n*s*.5,x+c*s*.4,y+n*s*.4],AMA,(t==null?3:t)+1,{on:1,mg:1})}
/* flama de tres planos; dx la dobla, ph la hace temblar */
function flama(L,x,y,h,ph,dx,o){if(h<2)return;var b=sin(ph),H=h*(1+.12*sin(ph*2+1.3)),w=mx(1.3,h*.27),lx=(dx||0)+b*h*.1,R=o&&o.R||FUE,q={fx:1,li:-1,D:4};
 L.tubo([x,y,w*.8,x+lx*.2,y-H*.3,w*1.08,x+lx*.62,y-H*.64,w*.64,x+lx*1.3,y-H,.4],R,1,q);L.tubo([x,y,w*.66,x+lx*.2,y-H*.27,w*.84,x+lx*.55,y-H*.56,w*.46,x+lx,y-H*.84,.3],R,2,q);L.tubo([x,y,w*.5,x+lx*.14,y-H*.2,w*.62,x+lx*.4,y-H*.44,w*.3,x+lx*.6,y-H*.6,.3],R,3,q);if(h>7)L.tubo([x,y,w*.3,x+lx*.1,y-H*.16,w*.36,x+lx*.2,y-H*.32,.3],R,4,q)}
/* vela de cera: x,y pie · h alto · r medio ancho. Regresa la punta */
function vela(L,x,y,h,r,o){o=o||{};var ti=o.ti||0,X=x+sin(ti)*h,Y=y-cos(ti)*h,g=L.poly([x-r,y+.6,X-r,Y,X+r,Y,x+r,y+.6],CER,function(a,b){var u=(a-mz(x,X,(y-b)/h))/r;return u<-.3?4:u<.36?3:2},{so:o.so,li:0});
 L.ell(x,y+.4,r,1.4,CER,2,{g:g,li:0});L.ell(X,Y,r+.3,mx(1,r*.45),CER,4,{g:g,li:0});if(h>6){L.rec(rd(X-r)-1,rd(Y),2,rd(h*.42),CER,4,{g:g,li:0});L.rec(rd(X+r)-1,rd(Y),1,rd(h*.28),CER,3,{g:g,li:0})}
 if(o.fu!==0){L.ln([X,Y-1,X,Y-2],NEG,1,{fx:1});flama(L,X,Y-1.4,(o.fh||9)*(o.fu==null?1:o.fu),o.ph||0,o.dx)}else L.ln([X,Y-1,X+.6,Y-3],NEG,2,{fx:1});return[X,Y]}
/* luz de vela sobre la tela: un tono más, orilla dura */
function brilla(L,x,y,r,ids){L.tono(function(X,Y){var a=X-x,b=(Y-y)*.86;return a*a+b*b<r*r},[x-r,y-r*1.3,x+r,y+r*1.3],1,{en:ids,mi:1})}
/* calaverita de azúcar */
function calaverita(L,x,y,r,o){o=o||{};var a=o.a||0,R=o.R||MAG;function P(p){return mv(p,x,y,a,r/7)}
 var g=L.cur(P([-6.4,-2,-4.6,-6.4,0,-7.6,4.6,-6.4,6.4,-2,5.2,2,3.8,3.4,3.6,6.4,0,7.2,-3.6,6.4,-3.8,3.4,-5.2,2]),HUE,4,{li:0,so:o.so,D:4});L.poly(P([2.4,-8,3.4,-2,2,3,2.6,8,8,8,8,-8]),HUE,3,{en:g});L.poly(P([4.8,-8,5,-1,3.4,3,4,8,9,8,9,-8]),HUE,2,{en:g});
 [[-2.9,-1],[2.9,-1]].forEach(function(c){var q=P(c);L.ell(q[0],q[1],2.3*r/7,2.3*r/7,R,2,{en:g});L.ell(q[0],q[1],1.5*r/7,1.6*r/7,SOC,0,{en:g})});var q=P([0,2.6]);L.rec(rd(q[0]-.5),rd(q[1]),1,1,SOC,0,{en:g});if(r>5.4){L.ln(P([-3,4.8,3,4.8]),SOC,1,{en:g});q=P([0,-5]);L.rec(rd(q[0]-1),rd(q[1]-.5),2,2,R,3,{en:g})}return g}
/* contraluz de neón en tramos largos de una orilla (lado 1 derecha, -1 izquierda) */
function neonO(L,o){var w=L.w,h=L.h,d=o.lado||1,M={},E=[],x,y,i,x0=mx(1,o.x0||1),x1=mn(w-1,o.x1||w),y0=mx(1,o.y0||1),y1=mn(h-1,o.y1||h),u=o.u||.47;for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){i=y*w+x;if(!L.r[i]||L.k[i]||L.r[i+d]||o.no&&o.no.indexOf(L.r[i])>=0)continue;M[i]=1;E.push([x,y,i])}
 E.forEach(function(e){var n=1;[-1,1].forEach(function(q){var X=e[0],Y=e[1];for(var k=0;k<6;k++){Y+=q;var a=[0,-1,1].find(function(z){return M[Y*w+X+z]});if(a==null)break;X+=a;n++}});if(n<(o.mi||6))return;var v=vn(e[0]/34,e[1]/16,o.se||1);if(v<u)return;L.r[e[2]]=o.R;L.t[e[2]]=v>u+.13?2:1})}
/* ═════════ 04 · HUESOS: brazo, mano ═════════ */
function codo(a,b,l1,l2,s){var dx=b[0]-a[0],dy=b[1]-a[1],d=mx(1,Math.hypot(dx,dy)),D=mn(d,l1+l2-.2),k=(l1*l1-l2*l2+D*D)/(2*D),h=sq(mx(0,l1*l1-k*k))*s;return[a[0]+dx/d*k-dy/d*h,a[1]+dy/d*k+dx/d*h]}
/* dedos: índice, medio, anular, meñique, pulgar; cada uno nudillo, falange y punta en medidas de la mano (u hacia los dedos, v hacia abajo) */
var MANOS={invita:[7,-2,14,-3.4,20.6,-6.6, 7.4,0,15,.6,22,-.8, 7,2,13.6,4.4,20,5, 6,3.4,11,7,16.4,9.2, 1,-3.4,5.6,-8.6,10.6,-11.4],
 llama:[7,-2,13,-6,14.4,-12, 7.4,0,14.4,-3,17.4,-9, 7,2,13.6,1.4,18.4,-3.4, 6,3.4,11.4,5,17,2.6, 1,-3.4,5,-8.6,9.6,-12.4],
 agarra:[4,-4.4,8.8,-4.2,6,-2.6, 4.4,-1.4,9.4,-1,6.4,.4, 4.2,1.4,9,2,6,3.2, 3.6,4,7.8,4.8,5,5.6, 1,-3.6,5.4,-6.4,9.4,-5.4],
 baila:[7,-2,14,-2.8,20,-.8, 7.4,0,15,.2,21,3.2, 7,2,13.8,3.4,18.8,7, 6,3.4,11.4,6,15,10.4, 1,-3.4,5.6,-7,10.4,-7.4],
 abre:[7,-2.4,14,-6.2,20,-10.8, 7.4,-.4,15.4,-1.6,22.6,-3, 7,1.8,14.4,3.8,21,6.2, 5.6,3.6,11.4,8.2,16,13.4, 0,-3.6,2.6,-10,6.4,-15.6],
 pinza:[7,-1.6,12.4,1,12,6.4, 7,.4,11.8,3.4,10.4,8.4, 6.4,2,10,5.4,8,9.8, 5.4,3.4,9.6,8,14,9.6, 2,-3,7.4,-1.4,11.4,3.8],
 descansa:[7,-2.2,13.8,-2.4,19.4,.2, 7.4,0,14.6,.6,20.6,3, 7,2,13.6,3.8,18.8,6.4, 6,3.4,11.4,6.6,15.8,9.4, 2,-3.4,8,-5.4,13.4,-4.6],
 senala:[7,-2,14.4,-2.6,22,-2.8, 7.4,0,12.6,1.6,9.4,4.4, 7,2,11.6,4,8.4,6, 6,3.4,10,6,7.4,7.4, 1,-3.4,6.4,-6.4,11.4,-5.6],
 caida:[6.6,-2,13,.2,18,4.4, 7,0,13,3.2,17,8.4, 6.6,2,12,6.2,15,11.6, 5.6,3.4,10,8.2,12,13.2, 2,-3,6.4,-2,10.4,2]};
function mano(L,x,y,a,de,o){o=o||{};var k=o.k||1,es=o.esp?-1:1,c=cos(a),s=sin(a),R=o.R||NEG,Rh=o.Rh||HUE,i,g=[];function P(p){var r=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*es*k;r.push(x+u*c-v*s,y+u*s+v*c)}return r}
 function dedo(i){var b=P(de.slice(i*6,i*6+6)),lz=function(X,Y,A){return A.nx*-.55+A.ny*-.7>-.2?5:3};L.tubo([b[2],b[3],1.75*k,mz(b[2],b[4],.55),mz(b[3],b[5],.55),1.5*k,b[4],b[5],.8*k],Rh,lz,{li:0,D:4});L.tubo([b[0],b[1],1.9*k,b[2],b[3],1.75*k],Rh,function(X,Y,A){return A.nx*-.55+A.ny*-.7>-.2?4:2},{li:1,D:3})}
 if(o.pu)dedo(4);[3,2,1,0].forEach(dedo);var pp=P([-4,-3,1,-4.6,6.4,-3.8,8.6,-1,8,3,4.6,5.2,-1,4.8,-4,3]);g=L.cur(pp,R,function(X,Y){var u=((X-x)*c+(Y-y)*s),v=(-(X-x)*s+(Y-y)*c);return u*-.5*c+0+(-v*.7*c-(u*s)*.7)-(X-x)*.1>.6?3:2},{li:0,D:4});
 if(o.en!==0)L.ln(P([6.6,-3.6,8.2,-.6,7.4,3.2,5,5]),o.Re||MAG,3,{en:g});if(!o.pu)dedo(4);return g}
/* guante largo de satín: hombro, codo, muñeca */
function guante(L,h,c,m,o){o=o||{};var r=o.r||[5,4.6,4.8,3.1],R=o.R||NEG,b=o.b||0;return L.tubo([h[0],h[1],r[0],mz(h[0],c[0],.6),mz(h[1],c[1],.6),r[0]*.94,c[0],c[1],r[1],mz(c[0],m[0],.4),mz(c[1],m[1],.4),r[2],m[0],m[1],r[3]],R,function(x,y,A){var v=-.55*A.nx-.7*A.ny+b;if(o.hueso)return A.u>.56&&A.u<.95&&ab(A.w+.05)<.2?2:v>.3?5:v>-.35?4:v>-.75?3:2;return v>.62?3:v>.3?(A.u>.1&&A.u<.94?4:3):v>-.3?2:1},{li:0,so:o.so,D:5})}
/* manga abullonada: a dirección del brazo */
function globo(L,x,y,rx,ry,a,R,o){o=o||{};var c=cos(a),s=sin(a),b=o.b||0;function uv(X,Y){return[((X-x)*c+(Y-y)*s)/rx,(-(X-x)*s+(Y-y)*c)/ry]}
 return L.f(function(X,Y){var q=uv(X,Y);return q[0]*q[0]+q[1]*q[1]<=1},[x-mx(rx,ry)-1,y-mx(rx,ry)-1,x+mx(rx,ry)+1,y+mx(rx,ry)+1],R,function(X,Y){var q=uv(X,Y),u=q[0],v=q[1],nx=u*c-v*s,ny=u*s+v*c,l=-.55*nx-.68*ny+.3*sq(mx(0,1-u*u-v*v))+b,g=v/(.3+.7*sq(mx(0,1-u*u)))*2.3+.5+(o.fa||0),f=g-fl(g),t=l>.6?4:l>.14?3:l>-.3?2:1,e=ab(u)-.34-.4*hh(fl(g)+9,u<0?1:2,5);if(f<.2&&e>0)t=mx(0,t-1);if(u>.8)t=mx(1,t-1);return t},{li:0,so:o.so})}
/* ═════════ 05 · CALAVERA ═════════ en tres cuartos. o={a giro, yw -1..1 hacia dónde ve, k escala, par:[izq,der] párpado 0..1, pin:[izq,der] párpado de abajo,
   mx,my mirada, cj:[alzaI,alzaD,angI,angD] (ángulo + = triste), sm sonrisa, ab boca abierta, aw ancho de boca, ri ojos de risa}. T: colores de la fase */
var CRAN=[-20.4,-11,-19,-21,-12.4,-28.6,0,-31.4,12.4,-28.6,19,-21,20.4,-11,20.8,-3,20.2,3.4,17,8.4,13.8,11.4,12.4,15,10.6,19,0,20.6,-10.6,19,-12.4,15,-13.8,11.4,-17,8.4,-20.2,3.4,-20.8,-3],
 MAND=[-12.6,11,-12.2,18.4,-9,24.8,-4.2,28.4,0,29,4.2,28.4,9,24.8,12.2,18.4,12.6,11,7,14,-7,14];
function marcoC(X,Y,o){var a=o.a||0,k=o.k||1,yw=o.yw||0,c=cos(a),s=sin(a);function M(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i],z=mx(0,1-x*x/620),y=p[i+1]*k;x=(x*(1-.13*ab(yw)*(x*yw>0?1:.1))+yw*5.4*z)*k;r.push(X+x*c-y*s,Y+x*s+y*c)}return r}M.k=k;M.a=a;M.X=X;M.Y=Y;return M}
function calaca(L,X,Y,o,T){var M=marcoC(X,Y,o),k=M.k,ab_=mx(0,o.ab||0),dj=ab_*6.6,F,G,I,q;
 G=L.cur(M(MAND.map(function(v,i){return i%2?v+dj:v})),HUE,4,{li:0,D:4});F=L.cur(M(CRAN),HUE,4,{li:ab_>.1?2:3,D:4});I=[F,G];
 function pl(p,t,e){L.poly(M(p),HUE,t,{en:e||I})}function cu_(p,R,t){L.cur(M(p),R,t,{en:I,D:5})}
 /* planos: la luna pega en la frente y el pómulo izquierdos; la derecha y lo hundido se van a lila */
 pl([7,-36,10,-20,13.6,-8,17.4,2.4,11,9,8.4,16,8,38,30,38,30,-36],3);pl([15.6,-36,17.6,-14,19.2,-2,14.8,9.4,12,13.4,10.4,20,9,38,30,38,30,-36],2);
 pl([-22,4.4,-16.4,8.8,-11.6,11,-9.4,14.4,-10.6,21,-7,27+dj,-24,30],3);pl([-22,8.4,-16.4,9.8,-13,12.6,-12,16,-12.4,22+dj,-24,22],2);
 /* sombra del sombrero sobre la frente */
 if(o.som!==0)pl([-26,-38,-26,-17,-15,-21.6,0,-23,13,-21,26,-14,26,-38],2);
 cu_([-14.6,-14,-9.6,-19.4,-2.4,-19.6,-5,-15.4,-10.8,-12],HUE,5);cu_([-18.6,3,-15.4,5,-12.4,8,-16,6.8],HUE,5);cu_([-4.6,23.6+dj,-.6,22.6+dj,1.6,25+dj,-2,26.6+dj],HUE,5);
 /* rubor */
 [[-15.4,8,3.2,2.2],[15,7.6,2.5,2.1]].forEach(function(c,i){q=M([c[0],c[1]]);L.ell(q[0],q[1],c[2]*k,c[3]*k,RUB,i?2:3,{en:I})});
 /* ojos */
 function ojo(x,y,s,w,h,par,pin){function P(p){return M(p.map(function(v,i){return i%2?y+v:x+s*v}))}var R=T.ojo,j,t;
  for(j=0;j<7;j++){t=mz(-.62,3.56,j/6);q=P([cos(t)*(w+3.4),sin(t)*(h+3.3)+.3]);L.ell(q[0],q[1],3.5*k,3.4*k,T.pet,1,{en:I})}
  for(j=0;j<7;j++){t=mz(-.62,3.56,j/6);q=P([cos(t)*(w+3.7),sin(t)*(h+3.6)+.3]);L.ell(q[0],q[1],2.5*k,2.4*k,T.pet,s<0?(j<5?3:2):j>4?3:2,{en:I});if(s<0&&j>1&&j<5)L.rec(rd(q[0]-1.4),rd(q[1]-1.4),2,1,T.pet,4,{en:I})}
  L.cur(P([-w-1.7,.8,-w*.68,-h-1.2,0,-h-2.6,w*.74,-h-1.9,w+2.4,-1.8,w+1.5,h*.62,w*.3,h+1.9,-w*.62,h+1.1]),SOC,1,{en:I,D:5});
  var all=P([-w,1.2,-w*.72,-h*.72,0,-h,w*.74,-h*.8,w,-.6,w*.74,h*.7,0,h,-w*.72,h*.74]),poly=sp(all,2,1,5),d=enP(poly),bb=cj(all);
  function en(p,RR,to){var r=P(p),u=enP(r);L.f(function(X,Y){return u(X,Y)&&d(X,Y)},cj(r),RR,to,{en:I})}
  function ly(u,z){var a=u<-.72?mz(1.2,-h*.72,(u+1)/.28):u<0?mz(-h*.72,-h,(u+.72)/.72):u<.74?mz(-h,-h*.8,u/.74):mz(-h*.8,-.6,(u-.74)/.26),b=u<-.72?mz(1.2,h*.74,(u+1)/.28):u<0?mz(h*.74,h,(u+.72)/.72):u<.74?mz(h,h*.7,u/.74):mz(h*.7,-.6,(u-.74)/.26);return mz(a,b,z)}
  if(par<.93){L.poly(poly,R,6,{en:I});en([-w-2,-h-3,w+2,-h-3,w+2,ly(0,par)+3.4,-w-2,ly(0,par)+3.4],R,5);
   var ci=P([(o.mx||0)*w*.44*s,(o.my||0)*h*.4+.3]),r=4.5*k*(o.ir||1);function ci_(rx,ry,to,ox,oy){L.f(function(X,Y){var a=(X-ci[0]-(ox||0))/rx,b=(Y-ci[1]-(oy||0))/ry;return a*a+b*b<=1&&d(X,Y)},[ci[0]-9*k,ci[1]-9*k,ci[0]+9*k,ci[1]+9*k],R,to,{en:I})}
   ci_(r,r*1.1,1);ci_(r*.8,r*.88,2);ci_(r*.7,r*.56,3,0,r*.36);ci_(r*.4,r*.26,4,0,r*.62);ci_(r*.46,r*.56,0,0,-r*.06);
   L.rec(rd(ci[0]-r*.72),rd(ci[1]-r*.86),2,2,R,7,{en:I});L.rec(rd(ci[0]+r*.36),rd(ci[1]+r*.3),1,2,R,6,{en:I});
   var i,u,bp=[],ip=[];for(i=0;i<=8;i++){u=-1+i/4;bp.push(u*w,ly(u,par)+(o.pc||0)*u*2);ip.push(u*w,ly(u,1-(pin||0)*.8))}
   if(par>.03){en([-w-4,-h-7].concat([-w-4,2],bp,[w+4,-1,w+4,-h-7]),SOC,2);en([-w,-h-5,w,-h-5,w*.6,ly(.5,par)-2.4,0,ly(0,par)-2.8,-w*.6,ly(-.5,par)-2.2],SOC,3)}
   if(pin>.05){en([-w-4,h+7].concat([-w-4,2],ip,[w+4,-1,w+4,h+7]),HUE,3);var li=P(ip);L.f(function(X,Y){return d(X,Y)&&lin(li,X,Y)<.7*k},bb,SOC,1,{en:I})}
   var lp=P([-w-1.4,2.2].concat(bp,[w+1.6,-1.8+par*3]));L.f(function(X,Y){return lin(lp,X,Y)<1.15*k},[bb[0]-4,bb[1]-5,bb[2]+4,bb[3]+5],SOC,0,{en:I})}
  else{L.poly(poly,SOC,2,{en:I});en([-w,-h-2,w,-h-2,w*.7,-h*.1,0,h*.1,-w*.7,-h*.1],SOC,3);var cc=o.ri?[-w-1,h*.5,-w*.5,-h*.24,w*.1,-h*.44,w*.62,-h*.14,w+1.4,h*.5]:[-w-1,.4,-w*.5,h*.52,w*.1,h*.62,w*.62,h*.34,w+1.8,-1.4],l2=sp(P(cc),2,0,6),b2=cj(l2);L.f(function(X,Y){return lin(l2,X,Y)<1.4*k},[b2[0]-3,b2[1]-3,b2[2]+3,b2[3]+3],SOC,0,{en:I})}
  /* pestañas: tres trazos que abren hacia afuera */
  var pz=mn(1,par),py=par<.93?0:o.ri?h*.6:h*.2;[[w*.72,-h*.78,w+3.2,-h-2.6],[w+.6,-1.8,w+5.2,-4.6],[w*.36,-h-1.2,w*.86,-h-5]].forEach(function(e,i){if(i===2&&pz>.6)return;var y1=mz(e[1],i===1?.4:h*.1,pz)+py*pz,y2=mz(e[3],i===1?1.6:h*.7,pz)+py*pz;q=P([e[0],y1,mz(e[0],e[2],.55),mz(y1,y2,.4),e[2],y2]);L.tubo([q[0],q[1],1.25*k,q[2],q[3],1*k,q[4],q[5],.5],SOC,0,{en:I,D:3})})}
 var pr=o.par||[.2,.2],pi=o.pin||[0,0],c=o.cj||[0,0,0,0];ojo(-8.8,-1.4,-1,7.3,7,pr[0],pi[0]);ojo(9.2,-1.6,1,6.5,6.8,pr[1],pi[1]);
 /* cejas pintadas */
 [[-8.7,-1,c[0],c[2],1],[9.1,1,c[1],c[3],.9]].forEach(function(e){var x=e[0],s=e[1],al=e[2],an=e[3],w=e[4],p=M([x-s*5.4*w,-11.8-al-an*2.4,x+s*1.2*w,-15-al-an*.4,x+s*7*w,-13.4-al+an*1.4,x+s*10.6*w,-9.4-al+an*2]);L.tubo([p[0],p[1],1.5*k,p[2],p[3],1.7*k,p[4],p[5],1.2*k,p[6],p[7],.5],SOC,function(x,y,A){return A.w*s<-.3&&A.u<.6?1:0},{en:I})});
 /* nariz: corazón de cabeza */
 cu_([.1,4.4,-2.9,8.4,-2.5,11,-.6,10.7,.1,9.4,.8,10.7,2.7,11,3.1,8.4],SOC,0);L.ln(M([-2.8,8.8,-2.4,10.8]),SOC,2,{en:I});
 /* adornos de azúcar: gota triple en la frente, barbilla */
 cu_([.2,-20.6,1.9,-16.6,.2,-13.4,-1.5,-16.6],T.pet,3);[[-1],[1]].forEach(function(s){s=s[0];cu_([s*4.4,-18.6,s*4.2,-15.4,s*1.8,-13,s*2.4,-16],T.pet,2)});q=M([.2,-11]);L.rec(rd(q[0]-.6),rd(q[1]-.6),2,2,T.pet,4,{en:I});
 [[-3.4,25],[.2,25.8],[3.8,25]].forEach(function(p,i){q=M([p[0],p[1]+dj]);L.rec(rd(q[0]-.6),rd(q[1]-.6),2,2,T.pet,i===2?2:3,{en:I})});
 /* boca: labios de corazón y sonrisa cosida */
 var sm=o.sm||0,wl=6.5*(o.aw==null?1:o.aw),yc=16,e=-sm*1.8,d=ab_*7.4;
 [-1,1].forEach(function(s){var x1=s*(wl+7.6),y1=yc+e-1.6-sm*2.4;L.ln(M([s*wl*.9,yc+e*.7,s*(wl+3.6),yc+e*.9-.4-sm*.6,x1,y1]),SOC,1,{en:I,sp:1});[.22,.58,.94].forEach(function(t){var x=s*(wl+7.6*t),y=mz(yc+e*.7,y1,t*.5+t*t*.5);L.ln(M([x,y-1.7,x,y+1.7]),SOC,1,{en:I})})});
 if(ab_>.07){cu_([-wl*.94,yc+e,-wl*.4,yc-1.6,wl*.4,yc-1.6,wl*.94,yc+e,wl*.76,yc+1.6+d*.8,0,yc+2.6+d,-wl*.76,yc+1.6+d*.8],BOC,0);
  var n=5,i;for(i=0;i<n;i++){var a0=mz(-wl*.8,wl*.8,i/n)+.35,a1=mz(-wl*.8,wl*.8,(i+1)/n)-.35;L.poly(M([a0,yc-1.4,a1,yc-1.4,a1,yc+1+mn(2.2,d*.5),a0,yc+1+mn(2.2,d*.5)]),HUE,i<3?5:4,{en:I});if(d>3.4&&i>0&&i<4)L.poly(M([a0,yc+d,a1,yc+d,a1,yc+1.6+d*1,a0,yc+1.6+d]),HUE,i<3?4:3,{en:I})}}
 cu_([-wl,yc+e,-wl*.52,yc-2.7+e*.2,-1.1,yc-3,0,yc-2.2,1.1,yc-3,wl*.52,yc-2.7+e*.2,wl,yc+e,wl*.5,yc-.3,0,yc+.2,-wl*.5,yc-.3],T.lab,2);
 cu_([-wl*.86,yc+e*.8+d*.4,-wl*.4,yc+.4+d,0,yc+.8+d,wl*.4,yc+.4+d,wl*.86,yc+e*.8+d*.4,wl*.5,yc+3.2+d,0,yc+4.2+d,-wl*.5,yc+3.2+d],T.lab,3);L.ln(M([-2.4,yc+2.2+d,.8,yc+2.4+d]),T.lab,5,{en:I});
 if(T.cr){/* grieta remendada con luz */L.ln(M(T.cr),CEN,function(u){return u<.7?3:2},{en:I});if(T.cr2)L.ln(M(T.cr2),CEN,2,{en:I})}
 return{M:M,F:F,G:G,I:I}}
/* ═════════ 06 · SOMBRERO ═════════ h={x,y,a,vi vista (-1 desde abajo … 1 desde arriba),k,rl,rr,ry,dl,dr caída de cada lado,on,ph onda} */
function H2(h){var c=cos(h.a),s=sin(h.a),k=h.k||1;return function(p){var r=[];for(var i=0;i<p.length;i+=2)r.push(h.x+(p[i]*c-p[i+1]*s)*k,h.y+(p[i]*s+p[i+1]*c)*k);return r}}
function orla(h,e,n,y0){var p=[],i,V=mx(.12,ab(h.vi));for(i=0;i<=n;i++){var t=i/n*TAU,c=cos(t),s=sin(t);p.push(c*(c<0?h.rl:h.rr)*e,s*h.ry*V*e+((c<0?h.dl:h.dr)*c*c+(h.on||0)*sin(t*3+(h.ph||0))*(.3+.7*c*c))*e*e+(y0||0)*(1-e))}return H2(h)(p)}
function sombrero(L,h,T,o){o=o||{};var P=H2(h),k=h.k||1,vi=h.vi,V=mx(.12,ab(vi)),N=80,g,up=-h.ry*V;
 function copa(b,al){var g=L.cur(P([-25,b,-27,b-al*.42,-23,b-al*.78,-11,b-al*.98,4,b-al,17,b-al*.86,25,b-al*.5,25,b]),T.som,function(X,Y){var q=((X-h.x)*cos(h.a)+(Y-h.y)*sin(h.a))/k,r=(-(X-h.x)*sin(h.a)+(Y-h.y)*cos(h.a))/k;return q<-15?3:q<-4&&r<b-al*.5?4:q<9?2:1},{li:0,D:6});
  L.ln(P([-19,b-al*.36,-15,b-al*.72,-4,b-al*.86]),T.som,3,{en:g,sp:1});return g}
 function banda(b){g=L.cur(P([-27,b,-26.6,b-9.6,-10,b-12.4,10,b-12,25.6,b-8.6,26,b]),T.ban,function(X,Y){var q=((X-h.x)*cos(h.a)+(Y-h.y)*sin(h.a))/k;return q<-12?3:q<6?2:1},{li:0,D:5});L.ln(P([-26,b-5,-10,b-7.6,10,b-7.4,25,b-4]),T.ban,1,{en:g,sp:1})}
 if(vi<=0){copa(-2,h.al||30);banda(up*.4-2);if(o.flores)o.flores(P,up);
  /* ala vista por abajo: forro plisado que se abre desde la cabeza; es el fondo oscuro de la cara */
  L.poly(orla({x:h.x,y:h.y-1.6*k,a:h.a,vi:vi,k:k,rl:h.rl,rr:h.rr,ry:h.ry,dl:h.dl,dr:h.dr,on:h.on,ph:h.ph},1.02,64),T.som,3,{li:0,so:o.so});
  malla(L,orla(h,.24,N,3),orla(h,1,N),function(u,v){var z=u/N*44,f=z-fl(z),c=cos(u/N*TAU),s=sin(u/N*TAU),b=v<.2?0:v<.52?1:2;if(v>.9)return[T.ban,s>.2||c<-.4?3:2];if(v>.86)return[T.fo,0];if(f<.42&&v>.24)b++;if(v>.52&&(s>.25&&c>-.5))b=mn(4,b+1);return[T.fo,b]},{li:-1});
  if(T.enc)malla(L,orla(h,1,N),orla(h,1+3.4/((h.rl+h.rr)/2),N),function(u,v){return md(rd(u/N*(h.rl+h.rr)*2.1),4)===3&&v>.4?null:[BLA,sin(u/N*TAU)<-.3?3:2]},{li:-1})}
 else{var or=orla(h,1,N);
  if(T.enc)malla(L,or,orla(h,1+3.4/((h.rl+h.rr)/2),N).map(function(v,i){return i%2?v+1.4:v}),function(u,v){return md(rd(u/N*(h.rl+h.rr)*2.1),4)===3&&v>.4?null:[BLA,sin(u/N*TAU)>0?3:2]},{li:0,so:o.so});
  malla(L,orla(h,.3,N,-1),or,function(u,v){var c=cos(u/N*TAU),s=sin(u/N*TAU),t=v>.92?-1:s<0?(c<0?3:2):c<-.2?3:c<.6?2:1;if(t<0)return[T.ban,s>0&&c<.4?3:2];if(v<.24)t=mx(0,t-1);if(v>.84&&t>0&&s>0)t=mn(4,t+1);return[T.som,t]},{li:0,so:o.so});
  copa(6*V,30-6*V);banda(7*V);if(o.flores)o.flores(P,up)}
 return P}
/* colgante con retraso: an(k) ancla k cuadros atrás; l largo, n tramos, lk retraso por tramo */
function cuelga(an,l,n,lk,o){o=o||{};var p=[],q0=an(0),j,m=o.m||13;for(j=0;j<=n;j++){var q=an(j*lk),u=j/n,dx=cl(q[0]-q0[0],-m,m),dy=cl(q[1]-q0[1],-m,m);p.push(q0[0]+dx+(o.dx||0)*u*u+sin((o.ph||0)-j*1.15)*(o.am||0)*u,q0[1]+dy*.8+l*u*(1-.0*u))}return p}
/* ═════════ 07 · ESQUELETO ═════════ cadera → cintura → pecho → cuello → cabeza → sombrero; las manos se piden respecto al pecho */
var CIC={idle:1,run:1,tired:1};
function gr(v,a){var c=cos(a),s=sin(a);return[v[0]*c-v[1]*s,v[0]*s+v[1]*c]}
function ma(a,b){return[a[0]+b[0],a[1]+b[1]]}
function juntas(E){var r=E.inc||0,ca=E.ca,ci=ma(ca,gr(E.d1,r*.5)),pe=ma(ci,gr(E.d2,r)),cu=ma(pe,gr(E.d3,r*1.1)),cz=ma(cu,gr(E.d4,r*1.1)),a=E.cz.a+r*.5,k=E.cz.k,hc=ma(cz,gr([E.so.dx||0,-25.5*k+(E.so.dy||0)],a)),hb=r+(E.hom||0),q=E.hw||[-15.5,-4,15,-5],tp=mn(hc[1]-(E.so.vi<=0?(E.so.al||30)+3:34)*k*cos(a+E.so.a),hc[1]-Math.hypot((E.so.rr||68)*sin(a+E.so.a),(E.so.ry||21)*E.so.vi*cos(a+E.so.a))*k-6*k);if(tp<6&&E.lib!==1){cz[1]+=6-tp;hc[1]+=6-tp}
 return{ca:ca,ci:ci,pe:pe,cu:cu,cz:{x:cz[0],y:cz[1],a:a},h:{x:hc[0],y:hc[1],a:a+E.so.a,vi:E.so.vi},hI:ma(pe,gr([q[0],q[1]],hb)),hD:ma(pe,gr([q[2],q[3]],hb)),mI:ma(pe,E.bI.m),mD:ma(pe,E.bD.m),ro:E.ro||[0,0],ax:E.ax||0,al:E.al||0}}
/* memoria: la pose de hace k cuadros (con fracción); antes del primero viene de reposo */
function historia(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=juntas(CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,i,n)))}return function(k){var x=f-k,i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)}}
var T1={pet:MAG,lab:MAG,ojo:OJ1,som:SOM,ban:MAG,fo:FOR,enc:1};
/* sombrero de un cuadro: medidas de la fase + pose */
function sombra_(E,J){var o=E.so;return{x:J.h.x,y:J.h.y,a:J.h.a,vi:J.h.vi,k:E.cz.k,rl:o.rl||70,rr:o.rr||68,ry:o.ry||21,dl:o.dl==null?5:o.dl,dr:o.dr==null?-5:o.dr,on:o.on==null?1.4:o.on,ph:o.ph||0,al:o.al}}
function cabAtras(L,E,J,H,T,w){var h=sombra_(E,J),i,p,q;
 if(E.plu!==0){p=[];q=E.pl;var b=q.length/2,z0=null;for(i=0;i<b;i++){var g=H(i*(E.plk==null?.75:E.plk)).h,m=H2({x:g.x,y:g.y,a:g.a-(E.pla||0),k:E.cz.k})([q[i*2],q[i*2+1]]),z=H2({x:J.h.x,y:J.h.y,a:J.h.a-(E.pla||0),k:E.cz.k})([q[i*2],q[i*2+1]]),u=i/(b-1);p.push(mx(E.plx||24,z[0]+cl(m[0]-z[0],-26,26)+sin(w-u*3.2)*4.6*u+(E.vx||0)*u*u),mx(E.plm==null?23:E.plm,z[1]+cl(m[1]-z[1],-22,22)+cos(w-u*3.4)*4*u+(E.vy||0)*u*u))}var pf=function(){pluma(L,p,{r:E.plr||13.4,m:12,R:T.plu||MAG,Rp:T.plp})};if(h.vi<=0)pf();else E._pl=pf}
 if(E.lis!==0&&h.vi<=0&&!E.sinS)[[-48,-2,72,4,0],[-39,-4,52,3.6,2]].forEach(function(r,i){var pp=cuelga(function(k){var g=H(k).h;return H2({x:g.x,y:g.y,a:g.a,k:E.cz.k})([r[0],r[1]])},r[2],5,.8,{ph:w+i*1.7,am:3.4,dx:-10+(E.vx||0)});liston(L,pp,r[3],T.ban,{ph:w+r[4],v:1})});
 if(h.vi<=0&&!E.sinS)sombrero(L,h,T,{flores:function(P,up){flores_(L,P,up,E,T)}});
 /* pelo recogido */
 if(E.pel!==0){var M=marcoC(J.cz.x,J.cz.y,{a:J.cz.a,yw:E.cz.yw,k:E.cz.k}),g=L.cur(M([-8,-29,-19,-25,-25,-12,-26,2,-25,14,-19,23,-10,25,-6,10,12,10,20,16,25,6,25,-8,20,-24,8,-29]),PEL,1,{li:0,D:5});L.ln(M([-14,-26,-22,-14,-23,0,-21,12]),PEL,3,{en:g,sp:1});L.ln(M([-17,-26,-24,-12,-25,2]),PEL,2,{en:g,sp:1});
  q=M([-25,17]);g=L.ell(q[0],q[1],11.4*E.cz.k,10*E.cz.k,PEL,1,{li:0});L.cur(M([-34,14,-28,8,-20,10,-19,15,-26,12]),PEL,2,{en:g});L.cur(M([-34,18,-30,12,-25,11,-29,16,-30,22]),PEL,3,{en:g});L.ln(M([-32,23,-25,17,-17,18]),PEL,0,{en:g,sp:1});L.ln(M([-27,27,-21,21,-16,22]),PEL,2,{en:g,sp:1})}}
function flores_(L,P,up,E,T){(E.so.flo||[[-39,3,7.4,.3],[-23,-3,10,.8],[-6,-3.4,8.2,.2],[7,-2.4,5.4,1]]).forEach(function(c){var x=c[0],V=mx(.12,ab(E.so.vi)),y=E.so.vi<=0?up*sq(mx(0,1-x*x/4900))+(x<0?5:-5)*x*x/4900+c[1]:up*0-6*V+c[1]*.6+ab(x)*.1,q=P([x,y]);cempa(L,q[0],q[1],c[2]*E.cz.k,{a:c[3],so:E.so.vi>0?[1,2,1]:null})})}
/* todo lo que va de la cara hacia adelante */
function cabFrente(L,E,J,H,T,w){var k=E.cz.k,C=calaca(L,J.cz.x,J.cz.y,asi(E.cz,{a:J.cz.a}),T),M=C.M,q,an=function(u,v){return function(z){var c=H(z).cz;return marcoC(c.x,c.y,{a:c.a,yw:E.cz.yw,k:k})([u,v])}};
 if(E.pel!==0){/* mechas en las sienes */
  q=M([-9,-30,-17,-22.6,-21.6,-11,-21.6,2,-18.4,11]);L.tubo([q[0],q[1],1.4,q[2],q[3],3.3*k,q[4],q[5],3*k,q[6],q[7],2.1*k,q[8],q[9],.5],PEL,function(x,y,A){return A.w>.35&&A.u<.8?3:A.w>-.3?2:1},{li:0});
  q=M([8,-30,16,-23,20.6,-12,21,-1,18.6,7]);L.tubo([q[0],q[1],1.2,q[2],q[3],2.5*k,q[4],q[5],2.2*k,q[6],q[7],1.6*k,q[8],q[9],.5],PEL,function(x,y,A){return A.w>.2?2:1},{li:0});
  [[-28,20,36,4.8,0],[-21.6,20,27,4.2,2.2]].forEach(function(r,i){rizo(L,cuelga(an(r[0],r[1]),r[2]*k,4,.7,{ph:w+r[4],am:2.6,dx:(E.vx||0)*.5}),r[3]*k,{fa:r[4]*.2})});
  /* arete: luna de oro con gota de neón */
  var ar=cuelga(an(-19.4,9.6),9*k,2,.9,{ph:w,am:1.6,dx:(E.vx||0)*.2});L.tubo([ar[0],ar[1],.9,ar[2],ar[3],.9],ORO,4,{li:0});L.ell(ar[4],ar[5],2.8,3,ORO,3,{li:0});L.rec(rd(ar[4]-1.6),rd(ar[5]-2),2,2,ORO,5,{on:1,mg:1});L.poly([ar[4]-1.6,ar[5]+2.6,ar[4]+1.6,ar[5]+2.6,ar[4],ar[5]+7.6],CEN,2,{li:0});
  if(E.fle!==0){q=M([-26.4,-3]);cempa(L,q[0],q[1],8*k,{a:.4,so:[1,2,1]})}}
 var h=sombra_(E,J);if(h.vi>0&&!E.sinS){if(E._pl)E._pl();sombrero(L,h,T,{so:[1,4,2],flores:function(P,up){flores_(L,P,up,E,T)}})}
 return C}
function asi(a,b){var r={},k;for(k in a)r[k]=a[k];for(k in b)r[k]=b[k];return r}
/* cuello de vértebras con gargantilla y cuello alto de encaje */
function cuello(L,E,J,T){var a=[J.cu[0],J.cu[1]+3],M=marcoC(J.cz.x,J.cz.y,{a:J.cz.a,yw:E.cz.yw,k:E.cz.k}),b=M([-3.4,19]),i;L.tubo([a[0],a[1],5.6,mz(a[0],b[0],.5),mz(a[1],b[1],.5),4.2,b[0],b[1],4.4],PEL,function(x,y,A){return A.nx<-.3?2:1},{li:0,D:4});
 var n=4;for(i=0;i<n;i++){var t=.42+i*.17,x=mz(a[0],b[0],t),y=mz(a[1],b[1],t);L.ell(x,y,4.3-i*.1,2,HUE,function(X,Y){return X<x-1?5:X<x+1.6?4:3},{li:0})}
 var x0=mz(a[0],b[0],.14),y0=mz(a[1],b[1],.14),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 var g=L.poly([x0-dy*-6.4-dx*3,y0+dx*-6.4-dy*3,x0+dy*-6.4-dx*3,y0-dx*-6.4-dy*3,x0+dy*-5+dx*5,y0-dx*-5+dy*5,x0-dy*-5+dx*5,y0+dx*-5+dy*5],T.ban,function(X,Y){return X<x0-1?3:X<x0+3?2:1},{li:0});
 L.ell(x0+1.6,y0+.6,2.8,3.1,CEN,2,{li:0});L.rec(rd(x0+.6),rd(y0-1.4),2,2,CEN,4,{on:1,mg:1});return g}
/* corsé en tres cuartos con costillas bordadas */
function corse(L,E,J,T,o){o=o||{};var pe=J.pe,ci=J.ci,ca=J.ca,cu=J.cu,br=E.br||0,q=sp([mz(cu[0],pe[0],.42),mz(cu[1],pe[1],.42),11.5, pe[0],pe[1],16.4+br, mz(pe[0],ci[0],.6),mz(pe[1],ci[1],.6),12+br*.4, ci[0],ci[1],8.6, mz(ci[0],ca[0],.6),mz(ci[1],ca[1],.6),13.4],3,0,8),n=q.length/3,i,a,b,dx,dy,l,W,fr=(E.fr==null?.62:E.fr),R=o.R||VES,Rb=o.Rb||MAG;
 var I=[],D=[];for(i=0;i<n;i++){a=mx(0,i-1)*3;b=mn(n-1,i+1)*3;dx=q[b]-q[a];dy=q[b+1]-q[a+1];l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;W=q[i*3+2];I.push(q[i*3]-dy*W,q[i*3+1]+dx*W);D.push(q[i*3]+dy*W,q[i*3+1]-dx*W)}
 return malla(L,I,D,function(u,v){v=1-v;var t=u/(n-1),e=ab(v-fr),z=v<.09?2:v<.36?3:v<.64?2:1;if(v>.15&&v<.26&&t>.1&&t<.42)z=4;if(ab(v-.42+t*.05)<.022||ab(v-.86)<.03)z=mx(0,z-1);
  if(t>.7&&t<.84){var fz=v*7-fl(v*7);return[T.ban,fz<.22?1:v<.4?(fz<.6?4:3):v<.7?2:1]}
  if(e<.028)return[R,0];if(e<.075&&t<.7&&t>.08&&md(u,3)<1.1)return[HUE,v<fr?4:3];
  if(t>.12&&t<.66&&!o.liso)for(var m=0;m<4;m++){var yr=.2+m*.115+Math.pow(e,1.5)*.42;if(e>.09&&e<.44-m*.045&&ab(t-yr)<.019)return[Rb,v<fr-.1?4:v<fr?3:2]}
  return[R,z]},{li:0,so:[2,3,1]})}
/* berta: holán ancho de encaje sobre el escote, de hombro a hombro */
function berta(L,E,J,o){o=o||{};var a=J.hI,b=J.hD,m=[mz(a[0],b[0],.55),mz(a[1],b[1],.55)+(o.b==null?7:o.b)];var P=[a[0]-3,a[1]-1,mz(a[0],m[0],.5),mz(a[1],m[1],.6),m[0],m[1],mz(b[0],m[0],.5),mz(b[1],m[1],.6),b[0]+2,b[1]-1];
 holan(L,P,{h:o.h||9,n:o.n||8,R:BLA,Ri:BLA,am:1.6,b:0,so:[1,3,1],fa:o.fa||0,se:4,en:0});holan(L,P,{h:4.4,n:7,R:o.R||MAG,Ri:o.R||MAG,am:.8,fa:.3,se:2})}
/* brazo completo: manga globo, puño de encaje, guante y mano. lado -1 cercano, 1 lejano */
function brazo(L,E,J,lado,T,o){o=o||{};var b=lado<0?E.bI:E.bD,h=lado<0?J.hI:J.hD,m=lado<0?J.mI:J.mD,c=codo(h,m,b.l1||34,b.l2||33,b.s==null?1:b.s),a=at(c[1]-h[1],c[0]-h[0]),q=o.mg==null?13:o.mg,x=h[0]+cos(a)*q*.55,y=h[1]+sin(a)*q*.55,lz=lado<0?0:-.12;
 guante(L,h,c,m,{b:lz,R:o.Rg,so:o.so,r:o.r,hueso:o.hueso});if(b.de)mano(L,m[0]+cos(b.a)*2.6,m[1]+sin(b.a)*2.6,b.a,b.de,{esp:b.es,pu:b.pu,k:b.k||1.02,R:o.Rg,Re:o.Re});
 if(q){var ex=x+cos(a)*q*.8,ey=y+sin(a)*q*.8,nx=-sin(a)*q*.52,ny=cos(a)*q*.52;holan(L,[ex-nx,ey-ny,ex+cos(a)*1.5,ey+sin(a)*1.5,ex+nx,ey+ny],{h:6,n:4,d:function(){return[cos(a),sin(a)]},R:BLA,am:1,se:3});globo(L,x,y,q*1.08,q*.94,a,o.Rm||VES,{b:lz,so:lado<0?[2,3,1]:null})}return c}
/* abanico: x,y clavo · a hacia dónde abre · ap 0 cerrado … 1 abierto · r largo · ex,ey escorzo en su eje */
function abanico(L,x,y,a,ap,r,o){o=o||{};var ex=o.ex||1,ey=o.ey||1,c=cos(a),s=sin(a),R=o.R||MAG,Rv=o.Rv||HUE,n=o.n||9,am=mx(.02,ap)*(o.sp||2.55),i;function P(t,q){var u=cos(t)*q*ex,v=sin(t)*q*ey;return[x+u*c-v*s,y+u*s+v*c]}
 if(ap<.1){var p=P(0,-6),q=P(0,r),m=P(0,r*.42);var bo=o.bo||[0,0];L.tubo([p[0],p[1],.8,p[0]-1+bo[0]*.4,p[1]+6,.8,p[0]-2+bo[0],p[1]+10+bo[1],.8],AMA,3,{li:0});L.tubo([p[0]-2+bo[0],p[1]+10+bo[1],1.6,p[0]-3+bo[0]*1.6,p[1]+18+bo[1],2.8],AMA,function(X,Y,A){return A.u<.3?5:ab(A.w)<.25?2:A.w<0?3:4},{li:0});L.tubo([p[0],p[1],1.5,m[0],m[1],2.7,q[0],q[1],4.1],R,function(X,Y,A){var h=fl((A.w+1)*2.5);return A.u>.9?(h%2?5:4):[4,2,3,1,2][mn(4,h)]},{li:0,so:o.so});L.tubo([p[0],p[1],1.4,m[0],m[1],2.2],Rv,function(X,Y,A){return A.w*s<-.1||ab(A.w)<.2?4:2},{li:0});L.ell(p[0]+c*5,p[1]+s*5,1.7,1.7,ORO,4,{li:0});return}
 for(i=0;i<n;i++){var t=-am/2+am*i/(n-1),q0=P(t,-3),q1=P(t,r*.5);L.tubo([q0[0],q0[1],1,q1[0],q1[1],1.1],Rv,i<n*.6?4:3,{li:0,D:2})}
 var T=[],B=[],N=(n-1)*6;for(i=0;i<=N;i++){t=-am/2+am*i/N;var z=i/6-fl(i/6),e=ab(z-.5)*2;p=P(t,r*.42);q=P(t,r*(.965+.035*e));T.push(p[0],p[1]);B.push(q[0],q[1])}
 malla(L,T,B,function(u,v){var z=u/6-fl(u/6),k=fl(u/6),t=z<.09||z>.95?1:z<.52?3:2,e=ab(z-.52)*2;if(v>.9)return md(rd(u),3)===2&&v>.96?null:[BLA,z<.52?3:2];if(v>.86)return[R,0];if(v<.07)return[R,1];if(v>.66&&v<.74)return[o.Rb||AMA,z<.52?3:2];if(v>.18&&v<.6){var g=(v-.18)/.42,w=sin(PI*Math.pow(g,.7))*.62;if(e<w)return[R,mn(5,t+(e<w*.55?2:1))]}return[R,t]},{li:0,so:o.so});
 L.ell(x,y,1.9,1.9,ORO,4,{li:0})}
/* botín victoriano: x,y tobillo · a giro */
function botin(L,x,y,a,k,T){function P(p){return mv(p,x,y,a,k)}var q=P([0,-13,0,-6]),g,Rb=VES;g=L.cur(P([-5.6,-9,-1,-10.4,5,-9.4,5,-4,9,-.6,15.6,2.6,21.6,6.6,18,9,9,8,3.4,6,1.6,8,.6,13.6,-3,13.6,-4.2,6,-6,0]),Rb,2,{li:0,D:5});L.cur(P([-4.8,-9,-1,-9.6,-1.6,-4,2,.6,10,3.4,8.6,5,0,3,-4.4,-1]),Rb,4,{en:g});L.ln(P([-3.6,-6,-3,-1.6,2,2,8,3.6]),Rb,5,{en:g,sp:1});L.poly(P([2,6,21,6.4,18,10,8,9]),Rb,1,{en:g});[-6.4,-2.6,.8].forEach(function(v,i){var q=P([2.8+i*1.6,v]);L.rec(rd(q[0]),rd(q[1]),2,1,ORO,4,{en:g})});return g}
/* ═════════ 08 · FASE 1 · LA QUE RECIBE ═════════ sentada de lado en su tumba-altar; S de la pluma al sombrero, cintura atrás, rodilla al frente y cola que baja por los escalones */
/* escalón: canto a la luz, huella y frente de sillares con greca apagada. y borde de arriba, a-b lados, yb fondo */
function escalon(L,y,a,b,yb,j,w,nn){var g,x,i;if(yb<=y+1)return;
 g=L.poly([a+2,y,b-2,y,b-3,yb,a+3,yb],PIE,function(X,Y){var u=(X-a)/(b-a);return u<.34?3:u<.6?2:1},{li:0});
 for(x=a+17+j*7,i=0;x<b-6;x+=23,i++){L.ln([x,y+3,x+(hh(i,j,2)>.5?1:-1),yb-1],PIE,0,{en:g});L.ln([x+1,y+4,x+1,yb-2],PIE,(x-a)/(b-a)<.3?4:2,{en:g})}
 /* greca grabada: brilla apenas */
 for(x=a+6,i=0;x<b-14;x+=12,i++){var yy=y+6,cc=nn?1:0,Rg=nn?CEN:PIE,tt=nn?(md(i-nn*8,9)<2?2:1):(x-a)/(b-a)<.34?1:0;if(yb-yy<8)break;L.ln([x,yy+6,x,yy,x+7,yy,x+7,yy+4,x+3,yy+4,x+3,yy+2],Rg,tt,{en:g})}
 L.poly([a+3,y-6,b-3,y-6,b+1,y-.5,a-1,y-.5],PIE,function(X,Y){var u=(X-a)/(b-a);return u<.34?4:u<.7?3:2},{li:0});
 g=L.poly([a-1.6,y-.6,b+1.6,y-.6,b+1.6,y+2.6,a-1.6,y+2.6],PIE,function(X,Y){var u=(X-a)/(b-a);return u<.3?5:u<.62?4:2},{li:0});
 L.ln([a,y+2,b,y+2],PIE,function(u){return u<.3?3:u<.62?2:1},{en:g})}
var NIV=[[171,50,150],[189,30,208],[207,10,242]];
function altar1(L,E,w){var dx=E.ax||0,op=E.niv||[1,1,1],j;for(j=0;j<3;j++){var n=NIV[j],o=op[j];if(o<=.02)continue;var y=mz(224,n[0],o),yb=j<2?mn(224,mz(224,NIV[j+1][0]-5,o)):224;escalon(L,y,n[1]+dx,n[2]+dx,yb,j,w,E.nn)}
 var y0=function(j){return mz(224,NIV[j][0],op[j])};if(op[0]>.9){/* papel picado que cuelga del primer escalón */
  [[58,MAG],[72,CEN]].forEach(function(p,i){picado(L,p[0]+dx,y0(0)+2,12,11,p[1],w+i,E.vx||0)})}
 if(op[1]>.9){calaverita(L,41+dx,y0(1)-10,7,{a:-.12,R:AMA});cempa(L,53+dx,y0(1)-4,4.6);cempa(L,31+dx,y0(1)-2.4,3.8,{a:1});cempa(L,198+dx,y0(1)-3,4.2)}
 if(op[2]>.9&&E.fu!==0){var vx=(E.vx||0)*.35,f=E.fu==null?1:E.fu;vela(L,17+dx,y0(2)-3,20,2.6,{ph:w,fh:11,fu:f,dx:vx});vela(L,26.6+dx,y0(2)-1.6,11,2.4,{ph:w+2.1,fh:9,fu:f,dx:vx});vela(L,233+dx,y0(2)-2.4,13,2.4,{ph:w+4,fh:9.4,fu:f,dx:vx})}
 if(op[2]>.9){cempa(L,38+dx,y0(2)-2.4,4.8,{a:.5});cempa(L,223+dx,y0(2)-2.6,4.6,{a:.2});cempa(L,12.5+dx,y0(2)+1,3.6)}}
/* banderita de papel picado: calada de verdad */
function picado(L,x,y,w,h,R,ph,vx){return L.f(function(X,Y){var v=(Y-y)/h,u=(X-x-sin(ph-v*2.2)*1.6*v-(vx||0)*.5*v*v)/w*2;if(v<0||v>1||ab(u)>1)return false;if(v>.86&&md(u*2.5+.25,1)<.42)return false;var a=u*w/2,b=(v-.46)*h,d=Math.hypot(a,b);if(d>1.3&&d<3.3&&ab(sin(at(b,a)*2))>.55)return false;if(ab(ab(a)-w*.36)<.7&&ab(b)>h*.2&&ab(b)<h*.34)return false;return true},[x-w-3,y-1,x+w+3,y+h+1],R,function(X,Y){return Y<y+2?1:X<x?3:2},{li:0})}
/* falda en cascada. J.ro rodilla · E.hx0,hx1 orillas del vuelo · E.tx cola · E.he levanta el frente · E.fa fase del vuelo */
function falda1(L,E,J,H,T,w){var c=J.ca,r=J.ro,fa=E.fa||0,he=E.he||0,ids=[],j,dx=J.ax,hx0=(E.hx0==null?92:E.hx0)+dx,hx1=(E.hx1==null?203:E.hx1)+dx,tx=(E.tx==null?46:E.tx)+dx,hi=E.hi||0,
  K0=ruta([c[0]+22,c[1]+14,mz(c[0],r[0],.62),c[1]+15,r[0]+9,r[1]+5]),K1=ruta(E.jala?[hx0,221,mz(hx0,J.mD[0],.36),223-he*8,mz(hx0,J.mD[0],.76),mz(222,J.mD[1]+34,he),mz(hx1,J.mD[0]+7,he),mz(216,J.mD[1]+9,he)]:[hx0,221,mz(hx0,hx1,.3),223-he*12,mz(hx0,hx1,.68),222-he*30,hx1,216-he*36]);
 function Cj(s){var p=[],k;for(k=0;k<=5;k++){var t=k/5,a=K0.at(t),b=K1.at(t);p.push(mz(a[0],b[0],Math.pow(s,.76)),mz(a[1],b[1],Math.pow(s,1.08)))}return ruta(p,6)}
 var S=[0,.3,.63],Q=[.42,.75,1],C=S.map(Cj),vx=(E.vx||0)*.4,fu=E.fu==null?1:E.fu,lu=[];
 for(j=2;j>=0;j--){if(j===0&&E.pie!=null){var pa=E.pie;botin(L,r[0]+20+sin(pa)*-4+(E.px||0),r[1]+29+(E.py||0),.2+pa,1.12,T)}
  ids.push(holan(L,C[j],{a:Cj(Q[j]),n:[5,7,8][j],R:MAG,Ri:FOR,ri:1,b:0,en:2.8,so:[1,3,1],am:[2,2.8,3.4][j],fa:fa*(j%2?1:-1)+j*.37,se:j+2,ex:[3,3,0][j],ir:.7}))}
 /* sobrefalda de terciopelo: pliegues que nacen de la cadera y la rodilla; su orilla de encaje dibuja la S hasta la cola */
 var A0=[c[0]-20,c[1]+4,c[0]-3,c[1]+11,c[0]+30,c[1]+12,r[0]+1,r[1]+9],B0=[tx,221,tx+32,222,hx0-4,220,hx0+34,206-he*14,mz(hx0+34,r[0],.62),192-he*18,r[0]+10,r[1]+22-he*5];
 var gb=function(d){return B0.map(function(v,i){return i%2?v-d:v})};
 holan(L,gb(3),{h:function(t){return 8.4-t*1.4},d:function(t){return t>.75?[.35,.94]:[-.1,1]},n:15,R:BLA,Ri:BLA,am:1.8,so:[1,3,1],fa:fa,se:5,ri:0});
 ids.push(holan(L,A0,{a:gb(1.4),n:6,R:VES,Ri:VES,am:2.4,so:[1,2,1],hi:1,ir:.8,lar:.8,fa:fa*.5,se:3}));
 var BB=ruta(B0);
 /* regazo: el muslo cruzado agarra la luz por arriba */
 var ci=J.ci,g=L.cur([ci[0]-7,ci[1]-1,c[0]-16,c[1]-9,c[0]-22,c[1]+1,c[0]-19,c[1]+11,c[0]+6,c[1]+17,mz(c[0],r[0],.6),mz(c[1],r[1],.6)+17,r[0]+2,r[1]+14,r[0]+11,r[1]+5,r[0]+9,r[1]-6,r[0]-3,r[1]-11,mz(c[0],r[0],.5),mz(c[1],r[1],.5)-11,c[0]+19,c[1]-12,ci[0]+9,ci[1]],VES,2,{li:0,so:[1,3,1],D:6});ids.push(g);
 L.cur([ci[0]-4,ci[1]+2,c[0]-13,c[1]-6,c[0]-17,c[1]+3,c[0]-4,c[1]-1,c[0]+20,c[1]-4,mz(c[0],r[0],.6),mz(c[1],r[1],.6)-3,r[0]-1,r[1]-3,r[0]+7,r[1]-3,r[0]+5,r[1]-8,r[0]-4,r[1]-12,mz(c[0],r[0],.5),mz(c[1],r[1],.5)-13,c[0]+18,c[1]-14],VES,3,{en:g});
 L.cur([mz(c[0],r[0],.42),mz(c[1],r[1],.42)-9,mz(c[0],r[0],.7),mz(c[1],r[1],.7)-9.4,r[0]-2,r[1]-9,r[0]+5,r[1]-5,r[0]-2,r[1]-6,mz(c[0],r[0],.7),mz(c[1],r[1],.7)-6],VES,4,{en:g});
 L.poly([c[0]-20,c[1]+7,c[0]+8,c[1]+11,mz(c[0],r[0],.62),c[1]+10,r[0]+12,r[1]+4,r[0]+4,r[1]+18,c[0],c[1]+20],VES,1,{en:g});
 /* pliegues de tensión: salen de la rodilla hacia la cadera */
 [[-3,-1,.52,4,1.6],[-6,4,.44,8,1.8],[2,8,.5,13,1.4]].forEach(function(q){L.tubo([r[0]+q[0],r[1]+q[1],.4,mz(r[0],c[0],q[2]*.6),mz(r[1],c[1],.5)+q[3]*.8,q[4],mz(r[0],c[0],q[2]*1.4),c[1]+q[3],.4],VES,1,{en:g})});L.ln([ci[0]+2,ci[1]+3,c[0]+6,c[1]-6,c[0]+2,c[1]+6],VES,1,{en:g,sp:1});
 /* broches de cempasúchil sobre la orilla */
 [[.985,6.4,.2],[.66,5.2,.8],[.33,5.6,.5]].forEach(function(q){var p=BB.at(q[0]);cempa(L,p[0]-(q[0]>.9?4:0),p[1]-(q[0]>.9?6:3),q[1],{a:q[2],so:[1,2,1]})});
 /* velas prendidas en los holanes */
 (E.vel||VEL1).forEach(function(q,i){if(E.velNo)return;var p=q[0]<0?BB.at(q[1]):C[q[0]].at(q[1]),f=fu*(q[5]||1);if(f>.05)lu.push([p[0],p[1]-q[2]-2,f]);});
 lu.forEach(function(q){brilla(L,q[0],q[1]+7,10*mn(1,q[2]),ids)});
 (E.vel||VEL1).forEach(function(q,i){if(E.velNo)return;var p=q[0]<0?BB.at(q[1]):C[q[0]].at(q[1]);vela(L,p[0],p[1]+3,q[2],q[3],{ph:w+i*2.3,fh:q[6]||9,fu:fu,dx:vx,so:[2,2,1],ti:q[7]||0})});
 return ids}
/* [holán (-1 = orilla de la sobrefalda), dónde, alto, grueso, …, tamaño de flama] */
var VEL1=[[-1,.13,11,2.4,0,1,9.6],[-1,.5,14,2.5,0,1,10.6],[1,.5,12,2.4,0,1,10],[2,.46,10,2.3,0,1,9]];
/* pétalos regados al pie */
function regados(L,n,x0,x1,se,o){for(var i=0;i<n;i++){var x=mz(x0,x1,(i+hh(i,se,1))/n),y=220+hh(i,se,2)*6;petalo(L,x,mn(y,226),hh(i,se,3)*3,2.1+hh(i,se,4)*1.1,2+fl(hh(i,se,5)*2.6),o)}}
/* pétalos que viajan de a a b en arco; t fase 0..1 (cierra) */
function viaje(L,a,b,n,t,o){o=o||{};for(var i=0;i<n;i++){var u=md(t+i/n+hh(i,o.se||1,1)*.08,1),x=mz(a[0],b[0],u)+sin(u*7+i*2)*(o.on||4),y=mz(a[1],b[1],u)-(o.h||0)*4*u*(1-u)+cos(u*6+i)*(o.on||4)*.6,k=mn(1,u*6)*mn(1,(1-u)*5);if(k<.25||x<6||x>257||y<6||y>226)continue;petalo(L,x,y,u*9+i*1.7,(o.r||3)*(.7+.5*hh(i,3,2))*mx(.6,k),2+fl(hh(i,o.se||1,5)*2.7),{tinta:o.tinta})}}
function base1(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.5);
 return{w:w,ca:[101,165],d1:[5,-16],d2:[9+b*.8,-25-b*1.2],d3:[6,-12-b*.4],d4:[17+c*1.3,-41+c*.6],inc:b*.008,hom:-.06+b*.02,br:b*.8,fr:.62,
  cz:{a:-.13+c*.03,yw:.62+d*.05,k:1.12,par:[.24,.24],pin:[.1,.08],mx:.55,my:.12,cj:[.6,.8,.7,.7],sm:.55,ab:0,aw:1},
  so:{a:-.1+d*.024,vi:-.84-d*.03,dx:0,dy:0,dl:6+c*.8,dr:-6-c*.6,ph:c*.4,al:29},
  pl:[-14,-20,-38,-35,-70,-32,-95,-10,-106,20,-100,46,-82,56,-70,46],
  bD:{m:[74+c*1.2,-17+b*1.4],s:1,a:-.3+c*.05,de:MANOS.invita,k:1.26,l1:37,l2:37},
  bI:{m:[8,35+b*.5],s:1,a:.22,de:MANOS.descansa,k:1.14,l1:35,l2:34},
  ab:{ap:0,a:-.2,r:46},ro:[166,166],fa:0,pie:c*.2,tx:46,fu:1,fv:1}}
var K1=["ca","ro"];
var D1={};
/* ═════════ 09 · EFECTOS PROPIOS ═════════ */
/* masa de pétalos: top(x) orilla de arriba; co corre la textura (7 px = una celda, 84 px cierran) */
function tapete(L,x0,x1,top,yb,co,o){o=o||{};return L.f(function(x,y){return x>=x0&&x<=x1&&y<=yb&&y>=top(x)},[x0-1,o.y0||120,x1+1,yb+1],AMA,function(x,y){var j=fl(y/5),X=x+(co||0)+md(j,2)*3.5+700,i=fl(X/7),h=hh(md(i,12),j,3),u=X-(i+.5)*7,v=y-(j+.5)*5,a=h*PI,c=cos(a),s=sin(a),p=(u*c+v*s)/3.7,q=(-u*s+v*c)/2.2,d=p*p+q*q,t=y-top(x);if(t<1.3)return 4;if(d>1)return t<5?2:1;return t<6?(q<0?4:3):h>.55?3:2},{li:0,so:o.so})}
/* columna de pétalos que gira. t fase; de = mitad de atrás */
function remolino(L,x,y0,y1,r0,r1,n,t,de,o){o=o||{};for(var i=0;i<n;i++){var u=md(i/n+hh(i,2,1)*.1-t*(o.su||0),1),a=TAU*(t+hh(i,5,2)),s=sin(a);if((s<0)===!de)continue;var r=mz(r0,r1,Math.pow(u,o.p||1))*(.85+.3*hh(i,7,3)),X=x+cos(a)*r,Y=mz(y0,y1,u)+s*r*.24;if(X<7||X>256||Y<7||Y>226)continue;petalo(L,X,Y,a*2+i,(o.k||3.4)*(de?.75:1.05)*(.7+.5*hh(i,4,4)),de?2:3+(i%2),{tinta:o.tinta})}}
/* velas que giran alrededor de ella */
function orbitaV(L,q,de,w){for(var i=0;i<q.n;i++){var a=TAU*i/q.n+q.t,s=sin(a),x=q.x+cos(a)*q.rx,y=q.y+s*q.ry+(q.in||0)*cos(a)*q.rx;if((s<0)===!de)continue;var es=[],z;for(z=0;z<7;z++){var a2=a-z*.075*(q.dr==null?1:q.dr);es.push(q.x+cos(a2)*q.rx,q.y+sin(a2)*q.ry+(q.in||0)*cos(a2)*q.rx-(de?10:13)*q.k)}if(q.k>.7)L.ln(es,q.Re||NEO,function(u){return u<.4?3:u<.75?2:1},{fx:1,g:de?1:2});vela(L,x,y,(de?10:13)*q.k,(de?2:2.6)*mn(1,q.k),{ph:w+i*1.9,fh:(de?9:12)*q.k,dx:-sin(a+PI/2)*-3*(q.dr==null?1:q.dr),fu:1})}}
/* hilera de velas que sale por el piso */
function filaV(L,q,w){q.forEach(function(v,i){if(!v||v[1]<=0)return;brilla(L,v[0],222-v[1]*18,13*v[1],null);vela(L,v[0],v[3]||223,mx(3,17*v[1]*(i%2?.8:1)),2.9,{ph:w*2+i*1.7,fh:13*v[2],fu:v[2]>.05?1:0,dx:v[4]||0})})}
/* se deshace en pétalos: fn(x,y) 0..1 dice quién se va primero */
function deshoja(L,u,fn){var w=L.w,x,y,i;for(y=0;y<L.h;y++)for(x=0;x<w;x++){i=y*w+x;if(!L.r[i])continue;var g=fn(x,y)*.8+vn(x/8,y/8,9)*.2+(vn(x/2.6,y/2.6,4)-.5)*.08;if(g<u){L.r[i]=undefined;L.k[i]=0;L.l[i]=0}else if(g<u+.03){L.r[i]=AMA;L.t[i]=5;L.k[i]=0}else if(g<u+.09){L.r[i]=AMA;L.t[i]=2+fl(hh(fl(x/3),fl(y/2),3)*2.6);L.k[i]=0}}}
/* pega otro lienzo con su línea de tinta */
function pegaT(L,o,dx,dy){dx=dx||0;dy=dy||0;var w=L.w,h=L.h,x,y;for(y=0;y<h;y++)for(x=0;x<w;x++){var k=y*w+x;if(o.r[k])continue;if(x>0&&o.r[k-1]&&!(o.k[k-1]&1)||x<w-1&&o.r[k+1]&&!(o.k[k+1]&1)||y>0&&o.r[k-w]&&!(o.k[k-w]&1)||y<h-1&&o.r[k+w]&&!(o.k[k+w]&1)){var X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;var q=Y*w+X;if(L.r[q]){L.r[q]=TINTA;L.t[q]=0;L.l[q]=-1;L.k[q]=0}}}L.pega(o,dx,dy)}
/* media luna de tafetán: el barrido del abanico; la cola se deshila en estrías a lo largo */
function media(L,x,y,rx,ry,a0,a1,g,R){var p=[],i,n=10;for(i=0;i<=n;i++){var t=i/n,a=mz(a0,a1,t);p.push(x+cos(a)*rx*(.93+.07*t),y+sin(a)*ry*(.93+.07*t),mx(.5,g*Math.pow(sin(PI*(.04+t*.66)),1.2)))}var T=tubT(p,8);L.f(T.te,T.bb,R,function(X,Y,A){var w=a1>a0?A.w:-A.w,k=fl((w+1)*4),c=.62*hh(k,3,5)+(k%2?.12:0);if(A.u<c)return null;return w<-.62?4:w<-.1?3:w<.5?2:1},{fx:1,li:-1})}
function hojas_(L,x,y,n,r,t,a0,a1,se,k){for(var i=0;i<n;i++){var a=mz(a0,a1,(i+hh(i,se,1))/n),R=r*(.35+.75*hh(i,se,2))*t,X=x+cos(a)*R,Y=y+sin(a)*R+t*t*8;if(X<7||X>256||Y<7||Y>226)continue;petalo(L,X,Y,a+t*4+i,(k||3.6)*(.7+.5*hh(i,se,3))*mx(.55,1.25-t*.5),3+(i%2),{tinta:0})}}
/* sombrero solo, con su pluma */
function sombSolo(L,x,y,a,vi,w,T,E,o){o=o||{};var pl=E.pl.slice(),i,P=H2({x:x,y:y,a:a,k:1.12}),p=P(pl);for(i=0;i<p.length;i+=2){var u=i/p.length;p[i]+=sin(w-u*3)*3*u;p[i+1]=mn(o.py||214,mx(18,p[i+1]+cos(w-u*3)*2*u))}pluma(L,p,{r:13,m:12,R:T.plu||MAG,Rp:T.plp});sombrero(L,{x:x,y:y,a:a,vi:vi,k:1.12,rl:70,rr:68,ry:21,dl:4,dr:-3,on:1.4,ph:0,al:29},T,{so:[1,3,1],flores:function(Q,up){flores_(L,Q,up,{so:{vi:vi},cz:{k:1.12}},T)}})}
/* ═════════ 10 · FASE 1 EN MOVIMIENTO ═════════ */
var AN1={inc:-.13,d4:[12,-42],cz:{a:-.13,yw:.42,par:[.46,.46],pin:[.3,.3],mx:.95,my:.1,cj:[-1.6,-1.4,-1.3,-1.3],sm:.1},so:{a:-.09},bI:{m:[-46,-27],s:-1,a:-2.2,de:MANOS.agarra},ab:{a:-2,ap:0},bD:{m:[42,8],a:-.7,de:MANOS.pinza},pie:-.18},
 GO1={inc:.13,d4:[24,-39],cz:{a:.05,yw:.85,par:[.06,.06],pin:[0,0],mx:.95,my:.35,cj:[-1.4,-1.2,-1.6,-1.6],sm:-.1,ab:.55,aw:1.1},so:{a:.02,vi:-.8},bI:{m:[50,8],s:1,a:.36,de:MANOS.agarra},ab:{a:.3,ap:1,r:54},bD:{m:[26,22],a:.9,s:-1,de:MANOS.caida},pie:.24,fa:.2};
D1.idle=function(f,n,E,w){var q=[.24,.24,.22,.2,.2,.24,.32,.72,1,.6,.3,.24][f];E.cz.par=[q,q];E.cz.mx=[.55,.55,.55,.6,.7,.78,.78,.7,.55,.4,.45,.5][f];E.bD.de=mezcla(MANOS.invita,MANOS.llama,mx(0,sin(w-.6))*.95);
 E.despues=function(L,E,J){viaje(L,[J.mD[0]+18,J.mD[1]-2],[250,196],4,f/12,{h:-8,on:5,r:3.1,se:2})};return E};
/* ── avanza: el altar se desliza sobre una ola de pétalos y ella se detiene el sombrero ── */
D1.run=function(f,n,E,w){var s2=sin(w*2),c2=sin(w*2-1.2);E=anima(E,[[0,{inc:-.09,d4:[14,-42],cz:{a:-.03,par:[.14,.14],mx:.95,my:.1,sm:1,cj:[1.6,1.8,.2,.2],yw:.75},so:{a:-.17},bI:{m:[-41,-52],s:-1,a:-1,de:MANOS.agarra},bD:{m:[78,-6],a:.02,de:MANOS.senala},pie:-.32,tx:40,hx0:86,hx1:206}]],0);
 E.ab=null;E.vx=-13+s2*4;E.vy=-6;E.so.a+=c2*.03;E.cz.a+=s2*.02;E.inc+=c2*.02;E.fa=-f/12;E.pie+=c2*.12;E.bD.m[1]+=c2*3;E.dy=rd(s2*1.2);E.nn=0;E.reg=0;
 E.antes=function(L){viaje(L,[120,214],[8,120],7,f/12,{h:10,on:6,r:3.2,se:4})};
 E.despues=function(L){for(var i=229*264;i<L.r.length;i++){L.r[i]=undefined;L.k[i]=0;L.l[i]=0}tapete(L,5,257,function(x){return 212-6.5*sin(x/252*TAU*2+w)-3.6*sin(x/252*TAU*3-w)+Math.pow(ab(x-125)/131,3)*13},229,-f*7);viaje(L,[240,212],[20,196],9,f/12,{h:22,on:4,r:3.4,se:6,tinta:1})};return E};
/* ── aviso: se echa atrás, levanta el abanico cerrado; las flamas crecen ── */
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,AN1,"o"],[7,AN1]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.1):[0,0];E.ca=[E.ca[0]+t[0],E.ca[1]];E.bI.m=[E.bI.m[0]+t[1],E.bI.m[1]+t[0]];E.fu=mn(1.6,1+f*.2)+(f>3?(f%2)*.2:0);E.nn=1+f;E.w=f<4?f*.5:v*TAU;E.fa=f<4?0:0;
 E.despues=function(L,E,J){var x=J.mI[0]-22,y=J.mI[1]-36;for(var i=0;i<9;i++){var u=md((f<4?f*.2:v)+i/9,1),a=i*2.4+u*2,r=(1-u)*62+6,X=x+cos(a)*r,Y=y+sin(a)*r*.8;if(f>0&&X>7&&Y>7&&X<256&&u>.12)petalo(L,X,Y,a+u*3,3.4*(.5+u*.5),3+(i%2))}if(f>3)chispa_(L,x+3,y,f%2?8:5,AMA)};return E};
/* ── abanicazo: abre de golpe, cruza todo el frente y suelta pétalos ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN1,"o"],[2,AN1],[3,entre(E,AN1,{inc:0,bI:{m:[-6,-52],s:-.2,a:-1.4,de:MANOS.agarra},ab:{a:-1.35,ap:.75,r:54},cz:{a:-.06,yw:.6,par:[.1,.1],cj:[-1.4,-1.4,-1.6,-1.6],ab:.3},so:{a:-.12},bD:{m:[34,16],a:.4,de:MANOS.caida}},1),"i"],[4,entre(E,AN1,{inc:.1,bI:{m:[40,-26],s:1,a:-.35,de:MANOS.agarra},ab:{a:-.4,ap:1,r:55},cz:{a:.02,yw:.8,par:[.04,.04],cj:[-1.4,-1.4,-1.6,-1.6],ab:.6},so:{a:-.04},bD:{m:[28,20],a:.8,s:-1,de:MANOS.caida}},1),"l"],[5,GO1,"o"],[6.6,GO1],[11.7,{},"io"]],f);
 if(f===5)E.ca=[E.ca[0]+2,E.ca[1]];E.fu=[1,1.2,1.4,.5,.35,.5,.7,.9,1,1,1,1][f];E.vx=[0,2,4,-12,-20,-10,-3,3,2,0,0,0][f];
 E.antes=function(L){if(f===3)media(L,118,112,82,74,-2.75,-1.35,15,NEO)};
 E.medio=function(L){if(f===4)media(L,120,112,98,86,-2.3,-.25,15,NEO);if(f===5)media(L,124,114,112,90,-1.5,.5,13,NEO);if(f===6)media(L,124,114,113,92,-.7,.58,6,NEO)};
 E.despues=function(L,E,J){
  if(f>=4&&f<10){var t=[.3,.62,.8,.95,1.08,1.2][f-4];hojas_(L,178,132,[8,16,16,14,10,6][f-4],84,t,-1.1,.9,3,4)}if(f===5)destello(L,232,150,17,17,8,3,AMA)};return E};
/* ── levanta la falda y sale una fila de velas ── */
D1.atb=function(f,n,E,w){var A={inc:.12,d4:[20,-39],cz:{a:.08,par:[.5,.5],mx:.7,my:.8,cj:[0,0,.2,.2]},so:{a:-.04},bI:{m:[-26,8],s:1,a:-1.9,de:MANOS.agarra},ab:{a:-1.6},bD:{m:[72,56],s:1,a:1,de:MANOS.pinza},he:0},G={inc:-.1,d4:[14,-40],cz:{a:-.1,yw:.8,par:[.06,.06],mx:1,my:.4,cj:[1.2,1,-.9,-.9],sm:.8,ab:.4},so:{a:-.16},bI:{m:[46,2],s:1,a:.16,de:MANOS.agarra},ab:{a:.12,r:48},bD:{m:[84,26],s:1,a:.2,de:MANOS.pinza},he:1,pie:.4};
 E=anima(E,[[-1,{}],[2,A,"o"],[2.6,A],[4.4,G,"x"],[7,G],[11.7,{},"io"]],f);E.jala=f>1&&f<11?1:0;E.fa=f>2&&f<8?(f-3)*.14:0;E.nn=1+f;
 var V={3:[[178,.7,1.2]],4:[[176,1,1.3],[198,.7,1.2]],5:[[174,1,1.3],[197,1.05,1.7],[221,.8,1.6]],6:[[178,1,1],[201,1.05,1.6],[224,1.1,1.9],[246,.8,1.6]],7:[[186,.8,.7],[209,.95,1.1],[231,1.05,1.7],[250,.9,1.5]],8:[null,[216,.6,.6],[237,.85,1.1],[251,.8,1]],9:[null,null,[243,.5,.5]]}[f];
 E.despues=function(L,E,J){if(V)filaV(L,V,f*1.3);if(f===5||f===6)hojas_(L,206,216,8,40,(f-4)*.55,-2.4,-.6,5,3)};return E};
/* ── especial: abre los brazos y las velas suben y giran con ella ── */
D1.esp=function(f,n,E,w){var S={ca:[101,163],inc:-.05,br:1.4,d4:[14,-40],cz:{a:-.04,yw:.4,par:[1,1],cj:[2.4,2.4,1,1],sm:.9,mx:0,ab:.12},so:{a:-.12,dy:-2},bI:{m:[-54,-26],s:-1,a:-2.3,de:MANOS.abre},bD:{m:[64,-40],s:1,a:-1,de:MANOS.abre},he:.3,pie:.2},v=f>=4&&f<=8,q=(f-4)/5;
 E=anima(E,[[-1,{}],[1.2,{inc:.08,d4:[20,-39],cz:{a:.05,par:[.8,.8],my:.6},bI:{m:[14,10],s:1,a:-.4,de:MANOS.pinza},bD:{m:[38,6],a:-2.6,s:1,de:MANOS.pinza}},"o"],[3.8,S,"x"],[8.4,S],[11.7,{},"io"]],f);if(E.bI)E.bI.es=f>2&&f<11?1:0;E.ab.tr=1;E.w=v?q*TAU:f<4?0:0;E.velNo=f>1&&f<11?1:0;E.nn=1+f*2;E.fa=v?-q:0;if(v){E.ca[1]+=sin(q*TAU)*1.4}
 var k=[0,0,.55,.9,1,1,1,1,1,.95,.6,0][f],Q={n:8,x:124,y:[0,0,176,146,122,122,122,122,122,134,168,0][f],rx:[0,0,70,96,111,111,111,111,111,104,78,0][f],ry:[0,0,18,24,28,28,28,28,28,26,20,0][f],in:-.1,k:k,t:(f-4)*TAU*2/40};
 E.antes=function(L,E,J){if(k)orbitaV(L,Q,1,f*1.26*2);if(f>2&&f<10)remolino(L,124,40,214,104,60,18,(f-4)/5,1,{su:0})};E.despues=function(L){if(f>2&&f<10)remolino(L,124,40,214,108,70,18,(f-4)/5,0,{su:0});if(k)orbitaV(L,Q,0,f*1.26*2)};return E};
/* ── cansada: el sombrero le tapa los ojos y se echa aire ── */
D1.tired=function(f,n,E,w){var s=sin(w),q=sin(w*3),r=(1-cos(w))*.5;E=anima(E,[[0,{ca:[101,167],inc:.09,d3:[8,-10],d4:[22,-34],cz:{a:.16,yw:.5,par:[.9,.9],sm:-.9,cj:[0,0,1.6,1.6],ab:.12},so:{a:.02,vi:.62,dx:3,dy:12},bI:{m:[-6,14],s:1,a:-.7,de:MANOS.agarra},ab:{a:-1.2,ap:.92,r:36},bD:{m:[38,46],s:-1,a:1.1,de:MANOS.caida},pie:.3,fu:.55,pl:[-14,-14,-34,-24,-62,-18,-84,8,-92,40,-84,66,-70,76,-60,68]}]],0);
 E.d2[1]+=r*2.4;E.cz.a+=s*.025;E.so.a+=sin(w-.9)*.03;E.ab.a+=q*.24;E.ab.ey=.86+q*.12;E.bI.a+=q*.2;E.bI.m[0]+=q*1.6;E.bD.m[0]+=sin(w-1)*2;E.fu=.5+s*.08;E.cz.ab=.1+r*.16;E.plm=20;
 E.despues=function(L,E,J){if(q>.3)[0,1].forEach(function(i){L.ln([J.mI[0]+30+i*5,J.mI[1]-34+i*9,J.mI[0]+36+i*5,J.mI[1]-30+i*9],BLA,2,{fx:1})})};return E};
/* ── golpe ── */
D1.hit=function(f,n,E,w){E=anima(E,[[0,{ca:[97,165],inc:-.24,d4:[8,-42],cz:{a:-.26,yw:.2,par:[1,1],cj:[-1.6,-1.6,2.4,2.4],sm:-1,ab:.7},so:{a:-.1,dy:-9},bI:{m:[-24,20],s:1,a:1.9,de:MANOS.abre},bD:{m:[58,-38],a:-1.2,de:MANOS.abre},pie:.5,he:.35}],[1,{ca:[98,165],inc:-.17,d4:[10,-42],cz:{a:-.2,yw:.3,par:[.9,1],cj:[-1,-1,2,2],sm:-.8,ab:.4},so:{a:-.08,dy:-11},bI:{m:[-20,26],s:1,a:1.7,de:MANOS.abre},bD:{m:[66,-34],a:-.9,de:MANOS.abre},pie:.3,he:.2},"o"],[2,{inc:.04,cz:{a:-.06,par:[.6,.6],cj:[0,0,1.6,1.6],sm:-.2},so:{a:-.04,dy:1}},"io"],[3,{cz:{par:[.4,.4]}},"io"]],f);E.ab.tr=f<2?1:0;E.fu=[.3,.5,.8,1][f];E.vx=[10,6,-3,0][f];
 E.despues=function(L){if(f<2)hojas_(L,150,120,f?14:10,70,f?.95:.5,-2.9,.5,8,4);if(f===0)destello(L,158,122,20,18,9,2,BLA)};return E};
/* ── se tapa la risa con el abanico ── */
D1.burla=function(f,n,E,w){var e=f<2?[.45,.95][f]:f>9?[.7,.3][f-10]:1,b=f>1&&f<10?ab(sin((f-2)/8*PI*4)):0;E=anima(E,[[0,{}],[1,{inc:-.04,d4:[17,-41-0],cz:{a:-.02,yw:.7,par:[1,1],ri:1,cj:[2.2,2.4,.6,.6],sm:1,ab:.3},bI:{m:[22,-2],s:1,a:-.6,de:MANOS.agarra},ab:{a:-1.05,ap:1,r:37},bD:{m:[62,-34],s:1,a:-1.1,de:MANOS.caida},so:{a:-.08}}]],e);
 E.cz.ri=1;if(f===0||f===11)E.cz.par=[.5,.5];E.hom=-.06-b*.05;E.d3=[E.d3[0],E.d3[1]+b*2.4];E.cz.a+=b*.05;E.so.dy=-(b*2.4);E.ab.a+=sin(w*2)*.06*e;E.bD.a+=sin(w*2)*.3*e;E.pie=.1+b*.25;E.br=b;
 E.despues=function(L,E,J){if(f>1&&f<10&&b>.6)rayitas(L,J.cz.x+14,J.cz.y-2,38,45,3,-.5,.25,BLA)};return E};
/* ── llega: los pétalos levantan el altar escalón por escalón, prenden las velas y ella aparece haciendo reverencia ── */
D1.entra=function(f,n,E,w){var B={ca:[101,165],inc:.3,d3:[10,-9],d4:[27,-26],cz:{a:.5,yw:.5,par:[1,1],sm:.4},so:{a:.12,vi:.72,dy:7,dx:2},bI:{m:[30,20],s:1,a:.4,de:MANOS.descansa},bD:{m:[60,34],s:1,a:.9,de:MANOS.abre},pie:0},R={inc:-.1,d4:[13,-43],cz:{a:-.2,par:[.1,.1],cj:[2,2,.4,.4],sm:.9,ab:.25},so:{a:-.09,dy:-3},bI:{m:[-8,26],s:1,a:.8,de:MANOS.abre},bD:{m:[72,-34],a:-.7,de:MANOS.abre}};
 E=anima(E,[[-1,B],[7,B],[9.4,R,"o"],[10.4,R],[12.6,{},"io"],[13,{}]],f);E.ab.tr=f<11?1:0;E.niv=[[0,0,0,.45,1.12,1,1,1,1,1,1,1,1,1][f],[0,0,.5,1.15,.96,1,1,1,1,1,1,1,1,1][f],[0,.55,1.12,.96,1,1,1,1,1,1,1,1,1,1][f]].map(function(v){return v});E.fu=[0,0,0,0,0,.6,1.7,1.2,1,1.1,1,1,1,1][f];E.velNo=f<6?1:0;E.nn=f<9?f*2+1:0;E.des=[1,1,1,1,.86,.56,.26,0,0,0,0,0,0,0][f]||0;E.desF=function(x,y){return y/232};E.hasta=1;
 E.reg=f<3?0:1;E.antes=function(L){if(f<9)remolino(L,122,[120,70,40,24,20,20,24,30,40][f],222,[40,56,60,64,70,76,84,92,98][f],[70,90,98,96,92,92,96,100,104][f],[14,22,26,28,28,26,18,12,7][f],f*.17,1,{k:4})};
 E.despues=function(L){if(f<9)remolino(L,122,[120,70,40,24,20,20,24,30,40][f],222,[40,56,60,64,70,76,84,92,98][f],[70,90,98,96,92,92,96,100,104][f],[16,24,30,34,36,32,20,14,8][f],f*.17,0,{k:4.4});if(f<2)tapete(L,40-f*30,214+f*30,function(x){var u=(x-127)/(88+f*30);return 224-[7,9][f]*sq(mx(0,1-u*u))},226,0);if(f===6)[[17,184],[95,196],[150,170],[232,190]].forEach(function(p){chispa_(L,p[0],p[1],6)})};return E};
/* ── derrota: reverencia desde el trono y se deshace en pétalos; queda su sombrero con una vela ── */
D1.ko=function(f,n,E,w){var S={inc:-.12,d4:[13,-43],cz:{a:-.14,par:[.02,.02],cj:[2.4,2.4,1.4,1.4],sm:-.2,ab:.3},so:{a:-.09,dy:-3},bI:{m:[2,2],s:1,a:-.5,de:MANOS.abre},bD:{m:[60,-22],a:-1,de:MANOS.abre}},B={inc:.34,d3:[11,-8],d4:[29,-22],cz:{a:.56,yw:.5,par:[1,1],sm:.7,cj:[1,1,1.4,1.4]},so:{a:.12,vi:.78,dy:8,dx:2},bI:{m:[22,12],s:1,a:.3,de:MANOS.descansa},bD:{m:[58,40],s:1,a:.8,de:MANOS.abre}};
 E=anima(E,[[-1,{}],[0.6,S,"o"],[1.6,S],[4.4,B,"io"],[11,B]],f);E.ab.tr=1;E.fu=[.8,1,1,.9,.8,.7,.6,.5,0,0,0,0][f];E.des=[0,0,0,0,0,.1,.3,.56,.8,1,1,1][f];E.desF=function(x,y){return 1-(x*.5+(232-y)*.62)/276};E.velNo=f>8?1:0;
 var h=[[164,106,.62,.8],[160,112,.5,.8],[154,124,.36,.8],[146,140,.16,.8],[136,157,-.06,.8],[128,164,-.12,.78],[127,163,-.1,.78]][f-5];if(f>=5){E.sinS=1;E.plu=0}
 E.despues=function(L,E,J){if(f>=6){var m=mn(1,(f-5)/4);tapete(L,102-m*46,102+m*62,function(x){var u=(x-(102+m*8))/(m*54);return 172-m*20*sq(mx(0,1-u*u))+(ab(u)>1?90:0)},173,0)}
  if(f>=5)hojas_(L,120,140,[6,16,22,24,18,10,5][f-5],[60,86,110,120,128,132,134][f-5],[.5,.7,.85,1,1.1,1.2,1.3][f-5],-2.7,-.2,12,4);if(h)sombSolo(L,h[0],h[1],h[2],h[3],w,T1,{pl:[-14,-14,-34,-26,-62,-26,-84,-6,-94,20,-86,40,-72,46,-62,38]},{py:206});if(f>9)vela(L,193,190,15,2.6,{ph:w*2,fh:f===10?14:11,fu:1})};return E};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
function fase1(st,f,n){var L=new Lz(264,232),E=pose1(st,f,n),w=E.w,H=historia(pose1,st,f,n),J=H(0),T=T1,Q=L;
 if(E.solo){E.solo(L,E,J,H);return L}
 if(E.antes)E.antes(L,E,J,H);
 if(E.dy)Q=new Lz(264,232);
 if(E.verA!==0)altar1(Q,E,w);
 if(E.des){var D=new Lz(264,232);if(E.des<1){cuerpo1(D,E,J,H,T,w);deshoja(D,E.des,E.desF);pegaT(Q,D)}}else cuerpo1(Q,E,J,H,T,w);
 if(E.dy)pegaT(L,Q,0,E.dy);
 if(E.reg!==0)regados(L,11,8,256,3);
 if(E.despues)E.despues(L,E,J,H);
 neonO(L,{R:CEN,lado:1,x0:110,y0:10,y1:216,se:7,u:.46,no:[CER,AMA,BLA]});neonO(L,{R:NEO,lado:-1,x0:0,x1:150,y0:10,y1:214,se:4,u:.58,no:[CER,HUE,AMA,BLA]});
 return L}
function cuerpo1(L,E,J,H,T,w){
 cabAtras(L,E,J,H,T,w);
 brazo(L,E,J,1,T,{});
 falda1(L,E,J,H,T,w);corse(L,E,J,T);cuello(L,E,J,T);berta(L,E,J,{fa:E.fb||0});
 cabFrente(L,E,J,H,T,w);
 if(E.medio)E.medio(L,E,J);
 if(E.ab&&!E.ab.tr){var v=H(.9).mI;abanico(L,J.mI[0]+cos(E.bI.a)*7,J.mI[1]+sin(E.bI.a)*7,E.ab.a,E.ab.ap,E.ab.r,asi(E.ab,{so:[2,4,1],bo:[cl(v[0]-J.mI[0],-9,9),cl(v[1]-J.mI[1],-7,7)]}))}
 brazo(L,E,J,-1,T,{so:[2,3,1]})}
/* ═════════ 11 · FASE 2 · EL VALS ═════════ baila con nadie: falda abierta como carrusel en espiral, vista un poco desde arriba; espalda arqueada y brazos que abrazan el aire */
var FO2=["#14041a","#3c0a26","#701a30","#a83c30","#e07a38"],SO2=["#0d0412","#2a0a24","#541434","#8a2a4c","#c8506a"],
 T2={pet:AMA,lab:VIN,ojo:OJ2,som:SO2,ban:ORO,fo:FO2,enc:1,plu:VIN};
/* superficie de la falda: th ángulo en pantalla (0 derecha, PI/2 al frente), v 0 cintura … 1 orilla */
function campana(E,J){var c=J.ca,F=[c[0]+E.fo[0],c[1]+E.fo[1]],r0=E.r0||13;return function(th,v){var g=Math.pow(v,E.pg||1.3),h=Math.pow(v,.7),r=mz(r0,E.RX,g),y=sin(th)*mz(4.5,E.RY,g)+(v>.4?(v-.4)/.6:0)*(E.on||0)*sin(3*th-(E.ond||0)),x=cos(th)*r,a=(E.ft||0)*v,ca=cos(a),sa=sin(a);return[mz(c[0],F[0],h)+x*ca-y*sa,mz(c[1],F[1],h)+x*sa+y*ca]}}
var RAC=[MAG,CEN,AMA,VIN];
/* lo que cuelga y lo que alumbra en la orilla; de = mitad de atrás */
function colgantes2(L,E,J,P,de,w){var i,n=8;for(i=0;i<n;i++){var th=md(i*TAU/n+.2+E.gi,TAU),s=sin(th),c=cos(th);if((s<-.12)===!de)continue;var q=P(th,1),f=(E.ab2==null?.6:E.ab2)*c,l=(E.lc||17)-(s>0?8.5*s*(E.lc||17)/17:-1),r=5.5+1.3*s,x=cl(q[0]+sin(f)*l*(1+.35*ab(f)),10,253),y=mn(q[1]+7+cos(f)*l,221);L.ln([q[0],q[1]+5,x,y-r],ORO,de?2:4,{li:0});L.ln([q[0]+1,q[1]+5,x+1,y-r],ORO,de?1:3,{});calaverita(L,x,y,r,{a:-f*.8+sin(w*2+i)*.06,R:RAC[i%4]});if(!de){L.poly([x-3.6,y-r-2.4,x,y-r-.4,x-3.4,y-r+1.4],RAC[(i+1)%4],3,{li:0});L.poly([x+3.6,y-r-2.4,x,y-r-.4,x+3.4,y-r+1.4],RAC[(i+1)%4],2,{li:0})}}}
function velas2(L,E,J,P,de,w){if(E.velNo)return;var i,n=8;for(i=0;i<n;i++){var th=md((i+.5)*TAU/n+.2+E.gi,TAU),s=sin(th);if((s<-.12)===!de)continue;var q=P(th,.95),k=.8+.25*s;vela(L,q[0],q[1]+1,9*k,2.2*k,{ph:w*2+i*1.9,fh:9.6*k,fu:E.fu==null?1:E.fu,dx:(E.vg==null?2.6:E.vg)*s+(E.vx||0)*.3})}}
function falda2(L,E,J,w){var P=campana(E,J),NT=80,NV=7,k,i,ids=[],tw=E.tw==null?1.5:E.tw;
 velas2(L,E,J,P,1,w);colgantes2(L,E,J,P,1,w);
 /* enaguas y botines */
 if(E.pies!==0)pies2(L,E,J,w);
 function pix(th0,dth,v0,v1){return function(u,v){var th=th0+dth*u/NT,vv=mz(v0,v1,v),z=(th-E.gi+tw*(1-vv))/TAU*8+40,f=z-fl(z),s=sin(th),c=cos(th),b=s<-.05?(c<0?2:1):th>2.3?3:th>1.15?2:1;
   if(vv>.965)return[ORO,s<0?2:c<-.2?4:c<.5?3:2];if(vv>.94)return[VIN,0];
   if(f<.6){var t=f<.07?b-1:f<.27?b+1:f<.44?b:b-1;if(vv<.2)t=mn(t,b);return[VIN,cl(t,0,4)]}
   var g=(f-.6)/.4;return[CER,cl((g<.12?0:g<.55?b+1:b),0,4)]}}
 function anillos(th0,dth,orden){orden.forEach(function(k){var v0=k/NV,v1=(k+1)/NV,A=[],B=[];for(i=0;i<=NT;i++){var a=P(th0+dth*i/NT,v0),b=P(th0+dth*i/NT,v1+.004);A.push(a[0],a[1]);B.push(b[0],b[1])}ids.push(malla(L,A,B,pix(th0,dth,v0,v1),{li:k===NV-1?0:-1,g:E._g}))})}
 var o=[];for(k=0;k<NV;k++)o.push(k);anillos(PI,PI,o.slice().reverse());anillos(0,PI,o);
 /* cenefa de festón con filo de oro y foquitos */
 var A=[],B=[],N=120,t0=-.3,dt=PI+.6;for(i=0;i<=N;i++){var th=t0+dt*i/N,a=P(th,1),z=(th-E.gi)/TAU*16+40,f=z-fl(z);A.push(a[0],a[1]-.5);B.push(a[0]+cos(th)*2,a[1]+4+7.4*sq(mx(0,1-Math.pow(f*2-1,2))))}
 malla(L,A,B,function(u,v){var th=t0+dt*u/N,z=(th-E.gi)/TAU*16+40,j=fl(z),f=z-j,b=th>2.2?3:th>1.05?2:1;if(v>.76)return[ORO,mn(4,b+1)];if(v>.66)return[VIN,0];return j%2?[CER,f<.16?b-1:b]:[VIN,f<.16?b-1:f<.5?b+1:b]},{li:0});
 for(i=0;i<16;i++){th=md(i*TAU/16+E.gi,TAU);if(sin(th)<-.15)continue;a=P(th,1);var on=(i+(E.fr_||0))%2;L.rec(rd(a[0]-1),rd(a[1]-1),2,2,on?FUE:ORO,on?4:2,{li:0})}
 velas2(L,E,J,P,0,w);colgantes2(L,E,J,P,0,w);return P}
/* una punta clavada en el piso y la otra pierna doblada: de ahí sale el giro */
function pies2(L,E,J,w){var y=224-(E.salto||0),x=(E.px2==null?J.ca[0]-2:E.px2),h=J.ca[1]+E.fo[1];L.tubo([x+9,h-6,3,x+20,y-20,2.7,x+30,y-17,2.2],HUE,luzT(0,5,4,2),{li:0});botin(L,x+31,y-16,-.5+(E.pat||0),.78,T2);L.tubo([x+3,h-6,3.2,x+2,y-22,2.8,x,y-16,2.4],HUE,luzT(0,5,4,2),{li:0});botin(L,x-1,y-14,.86,.86,T2);
 holan(L,[x-30,h+2,x-8,h+9,x+16,h+9,x+42,h+1],{h:function(t){return mn(17,y-6-h-8)*(.75+.25*sin(PI*t))},n:8,R:MAG,Ri:VIN,ri:1,en:2.6,am:2.4,fa:-(E.gi||0)/TAU*8,se:3,b:-1})}
/* listón que orbita y se tuerce; k0 radio con que nace */
function orbitaL(L,q,de){var n=30,r=null,tr=[],i,ph=q.ph||0;for(i=0;i<=n;i++){var t=i/n,a=q.a0+q.da*t,s=sin(a);if((s>=0)===!de){if(!r)tr.push(r=[]);var k=mz(q.k0||.4,1,Math.pow(t,.7)),c=cos(t*8+ph);r.push([q.x+cos(a)*q.rx*k,q.y+s*q.ry*k+(q.al||0)*t+(q.in||0)*cos(a)*q.rx*k+sin(t*9+ph)*2.4*t,q.w*mx(.3,ab(c))*(.55+.45*sin(PI*mn(1,t*1.15)))+.3,c])}else r=null}
 tr.forEach(function(p){if(p.length<3)return;var P=[],m=p.length;p.forEach(function(z){P.push(z[0],z[1],z[2])});L.tubo(P,q.R,function(x,y,A){var z=p[mn(m-1,fl(A.u*m))][3];return z<0?(de?0:1):de?(A.w<0?2:1):A.w<-.3?4:A.w<.45?3:2},{li:0,D:3})})}
/* pareja de pétalos: el contorno de quien ya no está. x,y pecho · u qué tan completo · ti cuánto se inclina */
var PAR=[[-8,-44,8,-44,9,-29,-9,-29,-8,-44],[-15,-28,0,-26.6,15,-28],[-8,-24,-8.4,-16,-4,-9,3,-8,8,-14,8.4,-24],[-5,-7,-17,-2,-33,9,-48,3,-56,0],[-13,8,-30,18,-46,10],[6,-7,17,-2,21,12,16,26],[-12,10,-10,26,-13,42],[14,28,15,42]];
function pareja(L,x,y,k,u,f,ti){var n=0;PAR.forEach(function(q,j){var C=ruta(q,4),m=mx(2,rd(C.L/4.6)),i;for(i=0;i<=m;i++){n++;if(hh(n,3,1)>u)continue;var a=C.at(i/m),v=gr([a[0],a[1]-20],-(ti||0)*(a[1]<20?1:0)),d=(1-u)*16;petalo(L,x+v[0]*k+sin(f*1.1+n*2)*1.1+hh(n,1,4)*d,y+(v[1]+20)*k+cos(f*1.3+n)*1.1-hh(n,2,4)*d,at(a[3],a[2])+(n%3-1)*.5,3.1,3+(n%2))}})}
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w*2),e=sin(w-1.5);
 return{w:w,ca:[136+b*3,147+d*1.2],d1:[2-b*.6,-12],d2:[-8-b*1.4,-24-d*.6],d3:[-4-c*.6,-12],d4:[-6-c*1.6,-36+d*.5],inc:0,hom:-.1+c*.03,br:0,fr:.62,hw:[-14,-3,13.6,-4],
  cz:{a:-.26-c*.05,yw:.7,k:1.02,par:[.52,.52],pin:[.12,.12],mx:.8,my:-.25,cj:[1.6,1.6,1.5,1.5],sm:.5,ab:0,aw:1},
  so:{a:-.16-e*.03,vi:-1,rl:59,rr:57,ry:27,dl:4+e*1.4,dr:-3-c,on:1.6,ph:c*.6,al:24,flo:[[-38,2,7,.3],[-24,-3,9.4,.8],[-8,-4,7.6,.2]]},
  pla:-.42,pl:[-10,-18,-31,-31,-54,-24,-70,-3,-75,22,-80,42,-91,55],plr:12,plk:.7,
  bD:{m:[70+b*2,-38+c*2],s:1,a:-.75+c*.06,de:MANOS.baila,k:1.14,l1:40,l2:40},
  bI:{m:[45+b*2,-4+c*1.4],s:1,a:.1+c*.05,de:MANOS.baila,k:1.08,l1:36,l2:35},
  ab:{ap:0,a:0,r:44,tr:1},fo:[-6-b*5,30],RX:101+d*1.4,RY:23,ft:-.05+c*.035,gi:w/TAU*PI,on:3,ond:w,tw:1.5,ab2:.62+d*.05,fu:1,vx:-3,vy:0}}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(CIC[st]?w:0),K=D2[st];E.w=w;if(!CIC[st])E.gi=w/TAU*PI;E.fr_=f;return K?K(f,n,E,w):E}
function cuerpo2(L,E,J,H,T,w){
 cabAtras(L,E,J,H,T,w);
 if(E.lz)E.lz.forEach(function(q){orbitaL(L,q,1)});
 if(!E.bD.fr)brazo(L,E,J,1,T,{Rg:VIN,Re:ORO,Rm:VIN,mg:11.5});
 if(E.abA)abanico(L,J.mD[0]+cos(E.bD.a)*7,J.mD[1]+sin(E.bD.a)*7,E.abA.a,E.abA.ap,E.abA.r,asi(E.abA,{R:VIN,Rb:ORO}));
 falda2(L,E,J,w);
 corse(L,E,J,T,{R:VIN,Rb:ORO});cuello(L,E,J,T);berta(L,E,J,{h:8,R:ORO,b:6});
 cabFrente(L,E,J,H,T,w);
 if(E.medio)E.medio(L,E,J);
 if(E.ab&&!E.ab.tr)abanico(L,J.mI[0]+cos(E.bI.a)*7,J.mI[1]+sin(E.bI.a)*7,E.ab.a,E.ab.ap,E.ab.r,asi(E.ab,{so:[2,4,1],R:VIN,Rb:ORO}));
 brazo(L,E,J,-1,T,{so:[2,3,1],Rg:VIN,Re:ORO,Rm:VIN,mg:12});
 if(E.lz)E.lz.forEach(function(q){orbitaL(L,q,0)})}
function fase2(st,f,n){var L=new Lz(264,232),E=pose2(st,f,n),w=E.w,H=historia(pose2,st,f,n),J=H(0),T=T2;
 if(E.solo){E.solo(L,E,J,H);return L}
 if(E.antes)E.antes(L,E,J,H);
 if(E.des){if(E.des<1){var D=new Lz(264,232);cuerpo2(D,E,J,H,T,w);deshoja(D,E.des,E.desF);pegaT(L,D)}}else cuerpo2(L,E,J,H,T,w);
 if(E.despues)E.despues(L,E,J,H);
 neonO(L,{R:CEN,lado:1,x0:120,y0:8,y1:216,se:9,u:.45,no:[CER,AMA,BLA,FUE]});neonO(L,{R:NEO,lado:-1,x0:0,x1:150,y0:8,y1:214,se:6,u:.52,no:[CER,HUE,AMA,BLA,FUE]});
 return L}
var CO2={ca:[136,149],d2:[-3,-25],inc:.05,d3:[3,-11],d4:[8,-33],cz:{a:.04,yw:.5,par:[.62,.62],pin:[.2,.2],mx:.8,my:.2,cj:[-1,-1,-1.1,-1.1],sm:0},so:{a:-.1,vi:-.86,ry:23},pla:-.42,bD:{m:[36,4],s:1,a:-2.4,de:MANOS.pinza},bI:{m:[-50,6],s:-1,a:2.7,de:MANOS.agarra},ab:{a:2.6,ap:0,r:46},fo:[-6,37],RX:78,RY:17,ft:.02,on:1.4,ab2:.12},
 GO2={ca:[139,146],d2:[-2,-26],inc:.09,d3:[2,-11],d4:[7,-35],cz:{a:.02,yw:.9,par:[.05,.05],pin:[0,0],mx:1,my:.3,cj:[-1.4,-1.2,-1.6,-1.6],sm:-.1,ab:.6,aw:1.1},so:{a:-.14,vi:-.9,ry:23},bI:{m:[58,2],s:1,a:.05,de:MANOS.agarra},ab:{a:0,ap:1,r:50},bD:{m:[34,-56],s:1,a:-1.4,de:MANOS.abre},fo:[-9,27],RX:104,RY:27,ft:-.09,on:4.6,ab2:.95};
/* listones de tafetán que salen del talle y siguen la espiral de la falda */
function lazos2(w,k){k=k==null?1:k;return[{x:134,y:146,rx:104*k,ry:24,a0:w+.6,da:-3.6,k0:.16,al:12,in:-.05,w:3.6,R:MAG,ph:w},{x:134,y:143,rx:88*k,ry:19,a0:w+3.9,da:-3.2,k0:.16,al:4,in:-.05,w:3,R:ORO,ph:w+2}]}
D2.idle=function(f,n,E,w){var q=[.5,.5,.48,.46,.46,.5,.62,.86,1,.8,.56,.5][f];E.cz.par=[q,q];E.lz=lazos2(w);
 E.antes=function(L){remolino(L,132,64,196,70,112,12,f/12,1,{k:3.2})};E.despues=function(L){remolino(L,132,64,200,74,116,12,f/12,0,{k:3.6})};return E};
/* ── avanza: vuelta tras vuelta, echada hacia adelante ── */
D2.run=function(f,n,E,w){var s2=sin(w*2),c2=sin(w*2-1);E=anima(E,[[0,{inc:.1,d2:[-1,-25],d3:[1,-12],d4:[5,-35],cz:{a:-.06,yw:.8,par:[.2,.2],my:.1,sm:.9,cj:[1.8,1.8,.6,.6]},so:{a:-.12,vi:-.92,ry:24},bD:{m:[74,-22],s:1,a:-.45,de:MANOS.invita},bI:{m:[-54,2],s:-1,a:2.9,de:MANOS.baila},fo:[-10,29],RX:97,ft:.07,on:4,ab2:.78}]],0);
 E.gi=f/12*PI*1.25;E.vx=-15;E.vy=-5;E.vg=4;E.ca[1]+=s2*1.8;E.ft+=c2*.03;E.cz.a+=c2*.03;E.so.a+=sin(w*2-1.8)*.03;E.bD.m[1]+=c2*4;E.bI.m[1]-=c2*4;E.bI.es=1;E.lz=lazos2(w*2);E.lz.forEach(function(q){q.x-=8});E.salto=s2>.2?2:0;
 E.antes=function(L){viaje(L,[150,206],[8,150],8,f/12,{h:16,on:7,r:3.4,se:4})};E.despues=function(L){viaje(L,[210,210],[8,190],8,f/12,{h:20,on:6,r:3.6,se:9})};return E};
/* ── aviso: cierra la campana, se enrosca y todo tiembla ── */
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,CO2,"o"],[7,CO2]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.2):[0,0];E.ca=[E.ca[0]+t[0],E.ca[1]];E.gi=f<4?-.09*f*(2-f*.1):-.52+(f%2?.05:-.05);E.ab.tr=0;E.fu=mn(1.6,1+f*.2);E.vx=f<4?6:3;E.w=f<4?0:v*TAU;E.on=1.4+(f%2)*1.6;
 E.antes=function(L){remolino(L,134,70,206,mz(110,58,f<4?f/4:1-v*.4),mz(120,86,f<4?f/4:1-v*.4),16,f<4?-f*.05:-.2-v*.25,1,{k:3.6})};E.despues=function(L,E,J){remolino(L,134,70,206,mz(110,58,f<4?f/4:1-v*.4),mz(120,86,f<4?f/4:1-v*.4),16,f<4?-f*.05:-.2-v*.25,0,{k:4});if(f>3)chispa_(L,J.mI[0]-42,J.mI[1]+26,f%2?8:5,AMA)};return E};
/* ── abanicazo en vuelta: se destuerce, la falda se abre a todo y el abanico corta alrededor ── */
D2.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,CO2,"o"],[2,CO2],[3,entre(E,CO2,{ca:[134,147],RX:92,RY:22,cz:{a:-.04,yw:-.55,par:[.1,.1],mx:-.9,cj:[-1.4,-1.4,-1.5,-1.5],ab:.3},bI:{m:[-34,26],s:-1,a:2.2,de:MANOS.agarra},ab:{a:2.3,ap:.8,r:48},ab2:.5,bD:{m:[40,-24],a:-1.4,de:MANOS.abre}},1),"i"],[4,entre(E,CO2,{ca:[137,146],RX:100,RY:26,cz:{a:0,yw:.3,par:[.04,.04],mx:.8,cj:[-1.4,-1.4,-1.6,-1.6],ab:.55},bI:{m:[24,24],s:1,a:.9,de:MANOS.agarra},ab:{a:1,ap:1,r:50},ab2:.8,bD:{m:[34,-48],a:-1.5,de:MANOS.abre}},1),"l"],[5,GO2,"o"],[6.6,GO2],[11.7,{},"io"]],f);
 E.ab.tr=f>10?1:0;E.gi=[-.25,-.45,-.52,.25,1.15,1.95,2.45,2.85,3.2,3.5,3.72,3.86][f];E.vx=[2,4,4,10,-10,-16,-10,-3,1,0,-2,-3][f];E.fu=[1,1.2,1.4,.6,.4,.5,.7,.9,1,1,1,1][f];E.lz=f>4?lazos2(E.gi*1.2):null;
 E.medio=function(L){if(f===4)media(L,132,134,108,46,PI*1.02,.42*PI,15,NEO);if(f===5)media(L,132,134,116,48,PI*.86,.03,17,NEO);if(f===6)media(L,132,134,119,50,PI*.5,-.02,8,NEO)};
 E.despues=function(L){if(f>=4&&f<10)hojas_(L,150,140,[10,20,20,16,11,7][f-4],[90,104,112,118,122,124][f-4],[.4,.7,.85,1,1.1,1.2][f-4],-1.3,PI*1.05,5,4.2);if(f===5)destello(L,238,122,16,17,8,3,AMA)};return E};
/* ── levanta la campana y salen las velas en fila ── */
D2.atb=function(f,n,E,w){var A={ca:[136,150],inc:.12,d3:[3,-11],d4:[9,-32],cz:{a:.1,yw:.6,par:[.6,.6],my:.8,mx:.5,cj:[0,0,.3,.3]},so:{a:-.08,vi:-.8,ry:22},bD:{m:[62,30],s:1,a:.9,de:MANOS.pinza},bI:{m:[-46,40],s:-1,a:2,de:MANOS.pinza},fo:[-6,31],RX:94,ft:.07,ab2:.3},G={ca:[133,146],inc:-.06,cz:{a:-.14,yw:.8,par:[.08,.08],mx:1,my:.4,cj:[1.4,1.2,-.6,-.6],sm:.9,ab:.4},so:{a:-.12,vi:-.95},bD:{m:[80,2],s:1,a:.1,de:MANOS.pinza},bI:{m:[-44,-34],s:-1,a:-2.3,de:MANOS.abre},fo:[2,21],RX:92,RY:25,ft:-.3,on:5,ab2:.8,lc:12};
 E=anima(E,[[-1,{}],[2,A,"o"],[2.6,A],[4.4,G,"x"],[7,G],[11.7,{},"io"]],f);E.bI.es=1;E.gi=[0,.05,.1,.3,.62,.85,1,1.1,1.2,1.35,1.48,1.55][f];E.lz=f>3&&f<9?lazos2(E.gi*2,.9):null;
 var V={3:[[178,.6,1.1]],4:[[172,1,1.3],[196,.7,1.2]],5:[[170,1,1.3],[194,1.05,1.7],[219,.8,1.6]],6:[[176,1,1],[200,1.05,1.6],[224,1.1,1.9],[247,.8,1.6]],7:[[186,.8,.7],[209,.95,1.1],[231,1.05,1.7],[250,.9,1.5]],8:[null,[216,.6,.6],[237,.85,1.1],[251,.8,1]],9:[null,null,[243,.5,.5]]}[f];
 E.despues=function(L){if(V)filaV(L,V,f*1.3);if(f>3&&f<8)hojas_(L,196,214,9,46,(f-3)*.4,-2.6,-.4,5,3.4)};return E};
/* ── especial: abre los brazos, las velas dejan la falda y giran con ella ── */
D2.esp=function(f,n,E,w){var S={ca:[134,145],inc:-.03,cz:{a:-.2,yw:.5,par:[1,1],cj:[2.6,2.6,1,1],sm:1,ab:.14,mx:0},so:{a:-.16},bI:{m:[-52,-28],s:-1,a:-2.4,de:MANOS.abre},bD:{m:[62,-46],s:1,a:-.95,de:MANOS.abre},fo:[-4,29],RX:104,RY:27,ft:-.02,on:5,ab2:.92},v=f>=4&&f<=8,q=(f-4)/5;
 E=anima(E,[[-1,{}],[1.4,CO2,"o"],[3.8,S,"x"],[8.4,S],[11.7,{},"io"]],f);E.bI.es=f>2?1:0;E.velNo=f>1&&f<11?1:0;E.gi=f<4?[-.1,-.2,.1,.5][f]:v?.79+q*PI*.5:[2.62,2.95,3.1][f-9];E.w=v?q*TAU:0;if(v)E.ond=q*TAU;E.lz=v?lazos2(q*TAU):null;
 var k=[0,0,.6,.9,1,1,1,1,1,.95,.6,0][f],Q={n:8,x:131,y:[0,0,168,136,108,108,108,108,108,128,164,0][f],rx:[0,0,92,106,113,113,113,113,113,108,94,0][f],ry:[0,0,20,26,30,30,30,30,30,27,22,0][f],in:-.12,k:k,t:(f-4)*TAU*2/40,Re:NEO},Q2=asi(Q,{y:Q.y+44,rx:Q.rx*.98,in:.08,t:-(f-4)*TAU*2/40+.4,dr:-1,Re:CEN,k:k*.86});
 E.antes=function(L){if(k){orbitaV(L,Q,1,f*2.51);if(f>2&&f<10)orbitaV(L,Q2,1,f*2.51+1)}if(f>2&&f<10)remolino(L,131,30,190,100,112,20,(f-4)/5,1)};E.despues=function(L){if(f>2&&f<10)remolino(L,131,30,190,104,116,20,(f-4)/5,0);if(k){if(f>2&&f<10)orbitaV(L,Q2,0,f*2.51+1);orbitaV(L,Q,0,f*2.51)}};return E};
/* ── cansada: la falda se desinfla, el sombrero sobre los ojos y a echarse aire ── */
D2.tired=function(f,n,E,w){var s=sin(w),q=sin(w*3),r=(1-cos(w))*.5;E=anima(E,[[0,{ca:[134,158],d1:[2,-12],d2:[-2,-23],inc:.06,d3:[4,-10],d4:[14,-32],cz:{a:.14,yw:.6,par:[.92,.92],sm:-.9,cj:[0,0,1.6,1.6],ab:.12},so:{a:.0,vi:.62,dx:3,dy:12,ry:22,rl:62,rr:60},pla:-.05,pl:[-14,-14,-34,-24,-60,-18,-80,6,-86,34,-78,56,-64,64],bI:{m:[0,14],s:1,a:-.6,de:MANOS.agarra},ab:{a:-1.15,ap:.92,r:36,tr:0},bD:{m:[40,46],s:-1,a:1.1,de:MANOS.caida},fo:[-4,34],RX:92,RY:19,ft:.03,on:5,ab2:.04,fu:.5,lc:11}]],0);
 E.gi=s*.05+.2;E.ond=w;E.ab.tr=0;E.d2[1]+=r*2.4;E.cz.a+=s*.025;E.so.a+=sin(w-.9)*.03;E.ab.a+=q*.24;E.ab.ey=.86+q*.12;E.bI.a+=q*.2;E.bI.m[0]+=q*1.6;E.bD.m[0]+=sin(w-1)*2;E.fu=.5+s*.08;E.cz.ab=.1+r*.16;E.vx=0;E.vg=0;E.pies=0;return E};
/* ── golpe ── */
D2.hit=function(f,n,E,w){E=anima(E,[[0,{ca:[131,149],inc:-.22,d4:[-8,-35],cz:{a:-.3,yw:.2,par:[1,1],cj:[-1.6,-1.6,2.4,2.4],sm:-1,ab:.7},so:{a:-.1,dy:-7,vi:-1},bI:{m:[-36,16],s:-1,a:2.3,de:MANOS.abre},bD:{m:[56,-46],a:-1.1,de:MANOS.abre},fo:[6,31],RX:88,RY:24,ft:-.14,on:5,ab2:.3}],[1,{ca:[132,148],inc:-.14,cz:{a:-.28,yw:.35,par:[.9,1],cj:[-1,-1,2,2],sm:-.8,ab:.4},so:{a:-.12,dy:-9,vi:-1},bI:{m:[-30,14],s:-1,a:2.4,de:MANOS.abre},bD:{m:[60,-42],a:-.9,de:MANOS.abre},fo:[2,30],RX:106,ft:-.1,on:6,ab2:.9},"o"],[2,{inc:.03,cz:{par:[.6,.6],sm:-.2},ft:.02},"io"],[3,{cz:{par:[.55,.55]}},"io"]],f);E.gi=[-.3,-.2,.0,.12][f];E.bI.es=f<2?1:0;E.fu=[.3,.5,.8,1][f];E.vx=[10,6,0,-3][f];
 E.despues=function(L){if(f<2)hojas_(L,152,120,f?14:10,74,f?.95:.5,-2.9,.5,8,4);if(f===0)destello(L,162,118,20,18,9,2,BLA)};return E};
/* ── se tapa la risa y la falda se ríe con ella ── */
D2.burla=function(f,n,E,w){var e=f<2?[.45,.95][f]:f>9?[.7,.3][f-10]:1,b=f>1&&f<10?ab(sin((f-2)/8*PI*4)):0,s=sin(w*2);E=anima(E,[[0,{}],[1,{ca:[136,149],d3:[0,-12],d4:[4,-34],cz:{a:-.08,yw:.7,par:[1,1],ri:1,cj:[2.2,2.4,.6,.6],sm:1,ab:.3},so:{a:-.14,vi:-.92,ry:24},bI:{m:[24,-1],s:1,a:-.7,de:MANOS.agarra},ab:{a:-1.1,ap:1,r:36},bD:{m:[60,-30],s:1,a:-1.2,de:MANOS.caida}}]],e);E.cz.ri=1;if(f===0||f===11)E.cz.par=[.7,.7];
 E.ab.tr=0;E.gi=s*.22*e;E.ond=w*2;E.on=3+b*2.4;E.ab2=.6+b*.3;E.d3=[E.d3[0],E.d3[1]+b*2.4];E.cz.a+=b*.05;E.so.dy=-(b*2.4);E.ab.a+=sin(w*2)*.06*e;E.bD.a+=sin(w*2)*.3*e;E.ft+=s*.05*e;E.pat=b*.3;
 E.despues=function(L,E,J){if(f>1&&f<10&&b>.6)rayitas(L,J.cz.x+14,J.cz.y-2,36,43,3,-.5,.25,BLA)};return E};
/* ── transformación: el trono se vuelve pétalos, el torbellino la levanta y de adentro se abre la campana ── */
D2.entra=function(f,n,E,w){if(f<3){E.solo=function(L){var D=new Lz(264,232);remolino(L,124,30,222,[104,92,78][f],[116,108,100][f],[16,26,36][f],f*.14,1,{k:4.2});D.pega(fase1("esp",[2,4,5][f],12),0,0);if(f)deshoja(D,[0,.24,.6][f],function(x,y){return 1-y/232});pegaT(L,D);remolino(L,124,30,222,[104,92,78][f],[116,108,100][f],[22,50,90][f],f*.14,0,{k:5.2})};return E}
 var i=f-3,Z={ca:[134,150],inc:0,d2:[-2,-25],d3:[1,-11],d4:[5,-35],cz:{a:-.04,yw:.3,par:[1,1],sm:.2,cj:[1,1,.6,.6]},so:{a:-.1,vi:-.9},bI:{m:[14,-6],s:1,a:-.9,de:MANOS.pinza},bD:{m:[32,-10],s:1,a:-2.2,de:MANOS.pinza},fo:[-2,42],RX:34,RY:9,ab2:0,on:1},
  O={ca:[136,143],inc:-.04,cz:{a:-.22,par:[.1,.1],cj:[2.6,2.6,.6,.6],sm:1,ab:.35},bI:{m:[-54,-26],s:-1,a:-2.4,de:MANOS.abre},bD:{m:[64,-44],s:1,a:-1,de:MANOS.abre},fo:[-4,25],RX:105,RY:28,ab2:.95,on:6};
 E=anima(E,[[-1,Z],[5,Z],[6,entre(E,Z,{RX:54,RY:14,fo:[-2,40]},1),"i"],[7.6,O,"o"],[8.6,O],[10.6,entre(E,O,{RX:98,RY:21,ab2:.5,on:2},.7),"io"],[13,{},"io"]],f);E.bI.es=f>6&&f<11?1:0;
 E.gi=[-7.6,-6.7,-5.7,-4.6,-3.5,-2.6,-1.85,-1.2,-.65,-.25,0][i];E.des=[.94,.62,.3,0,0,0,0,0,0,0,0][i];E.desF=function(x,y){return y/232};E.velNo=f<8?1:0;E.fu=f===8?1.7:1;E.lz=f>6?lazos2(E.gi*1.4+w,mn(1,(f-5)/4)):null;E.vx=[0,0,0,-4,-12,-10,-6,-4,-3,-3,-3][i];E.pies=f<6?0:1;
 var k=[1,1,.9,.6,.5,.35,.25,.2,.12,0,0][i];E.antes=function(L){if(k)remolino(L,132,24,222,mz(40,100,i/7),mz(84,118,i/7),rd(70*k),f*.14,1,{k:5});if(f===7)destello(L,132,126,100,78,17,4,ORO)};E.despues=function(L){if(k)remolino(L,132,24,222,mz(44,104,i/7),mz(88,120,i/7),rd(96*k),f*.14,0,{k:5.6});if(f===8)[[36,60],[222,40],[210,150],[52,160]].forEach(function(p){chispa_(L,p[0],p[1],7,ORO)})};return E};
/* ── derrota: hace su reverencia y por fin alguien se la contesta; los dos se van en pétalos ── */
D2.ko=function(f,n,E,w){var S={ca:[134,148],cz:{a:-.2,yw:.9,par:[.04,.04],cj:[2.6,2.6,1.6,1.6],sm:.3,ab:.3,mx:1},so:{a:-.12},bD:{m:[62,-26],a:-.6,de:MANOS.llama},bI:{m:[10,2],s:1,a:-.5,de:MANOS.descansa}},B={ca:[126,171],d1:[3,-11],d2:[3,-23],inc:.3,d3:[9,-9],d4:[24,-22],cz:{a:.46,yw:.5,par:[1,1],sm:.8,cj:[1,1,1.4,1.4]},so:{a:.1,vi:.76,dy:8,dx:2,ry:22,rl:62,rr:60},pla:-.1,pl:[-14,-14,-34,-24,-60,-22,-80,-4,-88,22,-80,42,-68,46],bI:{m:[-46,20],s:-1,a:2.6,de:MANOS.pinza},bD:{m:[56,26],s:1,a:.6,de:MANOS.pinza},fo:[2,25],RX:104,RY:17,ft:0,on:2,ab2:.1,lc:7};
 E=anima(E,[[-1,{}],[.8,S,"o"],[1.8,S],[4.6,B,"io"],[11,B]],f);E.bI.es=f>2?1:0;E.gi=[.2,.36,.48,.58,.66,.72,.76,.78,.79,.79,.79,.79][f];E.pies=f<3?1:0;E.fu=[.8,1,1,.9,.8,.8,.7,.5,0,0,0,0][f];E.des=[0,0,0,0,0,0,.2,.46,.76,1,1,1][f];E.desF=function(x,y){return 1-(x*.4+(232-y)*.7)/268};E.lz=f<3?lazos2(w):null;E.vx=-2;
 var u=[.12,.5,.9,1,.9,.6,.3,.1,0,0,0,0][f];
 E.antes=function(L){if(f>7)tapete(L,132-[0,46,64,72][f-8],132+[0,46,64,72][f-8],function(x){var a=(x-132)/[1,46,64,72][f-8];return 224-[0,12,17,18][f-8]*sq(mx(0,1-a*a))},226,0)};
 E.despues=function(L){if(u)pareja(L,216,[104,104,104,104,101,94,86,78][f]||78,1.12,u,f,[0,0,.05,.4,.6,.5,.4,.3][f]);if(f>=5)hojas_(L,130,150,[5,14,24,26,18,10,6][f-5],[60,90,116,124,128,130,130][f-5],[.5,.7,.85,1,1.1,1.2,1.3][f-5],-2.9,-.2,12,4.2);
  if(f>8){var g=f-9;[[78,216,6,-.3,0],[190,217,6,.3,1],[104,221,5,.1,2],[164,221,5.4,-.15,3]].forEach(function(c){calaverita(L,c[0],c[1]-(g?0:3),c[2],{a:c[3],R:RAC[c[4]]})});abanico(L,133,214-(g?0:4),-PI/2+.12,[.7,1,1][g],40,{R:VIN,Rb:ORO});vela(L,118,214,9,2.5,{ph:w*2,fh:g===1?13:10,fu:1})}};return E};
/* ═════════ 12 · FASE 3 · LA OFRENDA VIVA ═════════ la falda se rompió en cuatro alas de papel picado; flota arqueada, costillas de neón, una flama por corazón, copal por pelo y el sombrero vuelto aureola */
var MON=["#2b0a1c","#8a2412","#d9520f","#ff8a1c","#ffbe38","#ffec96"],NOC=["#07050e","#17102e","#2b2256","#4c4190","#8a80d0"],
 T3={pet:AMA,lab:MAG,ojo:OJ3,som:NOC,ban:ORO,fo:NOC,enc:1,cr:[14.4,-29,11.4,-23,14.8,-18.6,12.4,-14,16,-10.4],cr2:[-17.4,10.6,-13.4,13.6,-14.6,17.6,-10.6,20.4,-11,24]};
/* ala: ángulos del frente al borde de atrás, radios por tramo, celdas */
var AS={a:[-75*RD,-3*RD],R:[58,97,121,127,119,105,93,81,58],nv:6},AI_={a:[25*RD,86*RD],R:[50,78,92,96,90,72,42],nv:5};
/* q=[levanta, coseno del aleteo, sesgo, retraso de la punta, escala] · ex lado (-1 izquierda) · o.b tono · los huecos son huecos: se ve el fondo */
function ala3(L,x,y,ex,G,q,o){o=o||{};var ti=q[0]*ex,cf=mx(.05,q[1]),sk=q[2]||0,lg=q[3]||0,k=q[4]==null?1:q[4],c=cos(ti),s=sin(ti),n=G.R.length-1,nv=G.nv,RM=mx.apply(null,G.R)*k,a0=G.a[0],da=G.a[1]-a0,W=L.w,RR=[],b0=o.b||0,Z_=0,ZT=0,Zo=o.Ro||MON;if(k<.06)return;
 function Rr(u){var z=cl(u,0,1)*n,i=mn(n-1,fl(z)),t=z-i,p=G.R[mx(0,i-1)],a=G.R[i],b=G.R[i+1],d=G.R[mn(n,i+2)];return .5*(2*a+(b-p)*t+(2*p-5*a+4*b-d)*t*t+(3*a-p-3*b+d)*t*t*t)*k}
 function te(X,Y){var dx=X-x,dy=Y-y,vx=dx*c-dy*s,vy=dx*s+dy*c,lx=vx*ex/cf,ly=vy-sk*lx;if(lx<-3||lx>RM+3)return false;var ro=Math.hypot(lx,ly);if(ro<4||ro>RM+3)return false;var u=(at(ly,lx)-lg*ro*ro/RM/RM-a0)/da;if(u<0||u>1)return false;
  var z=u*nv,rr=Rr(u)*(.952+.048*sq(ab(sin(PI*z*2)))),p=ro/rr;if(p>1)return false;var j=fl(z),f=z-j,wp=ro*da/nv,dv=mn(f,1-f)*wp*mx(.55,cf),e0=u*da*ro,e1=(1-u)*da*ro,h=9,a,b;
  /* margen oscuro con dos hileras de puntos calados */
  if(p>.815){var g=(z*2-fl(z*2)-.5)*wp/2;b=(p-.925)*rr;h=Math.hypot(g,b)/(2.7*mx(.75,k));if(h<1&&e0>3.4&&e1>3.4)return false;Z_=1;ZT=p>.975?(vn(u*5,ex*3+nv,3)>.4?9:3):e0<2.2?3:h<1.5&&b<0?2:1;var g2=(z*2+.5-fl(z*2+.5)-.5)*wp/2,b2=(p-.857)*rr;if(ab(g2)<1.15&&ab(b2)<1.15&&e0>5&&e1>5){Z_=3;ZT=o.ce?3:2}return true}
  if(e0<2.6||e1<2){Z_=1;ZT=e0<1.3?3:1;return true}
  if(p<.42){/* celda del centro: rosetón */a=(u-.47)*da*ro;b=(p-.25)*rr;var d=Math.hypot(a,b),R0=(nv>5?7.4:5.8)*k,an=at(b,a),se=TAU/(nv>5?6:5),a6=an-rd(an/se)*se;h=mn(d/(R0*.3),Math.hypot(d*cos(a6)-R0,(d*sin(a6)))/(R0*.38));if(h<1&&k>.5)return false;if(p>.395||p<.09){Z_=1;ZT=1;return true}Z_=2;ZT=h<1.4?2:p<.15?5:4;return true}
  if(dv<1.35||p>.79){Z_=1;ZT=1;return true}
  /* celdas: gota y punto, o dos lunas */
  a=(f-.5)*wp;b=(p-.6)*rr;if(j%2){h=Math.hypot(a/(wp*.26),(b+7*k)/(5*k));h=mn(h,Math.hypot(a/(wp*.25),(b-7.5*k)/(5.4*k)))}else{var hl=.1*rr;h=Math.hypot(a/(wp*.27*(1+b/hl*.3)),b/hl);h=mn(h,Math.hypot(a,(p-.745)*rr)/1.9)}
  if(h<1&&k>.5)return false;Z_=2;ZT=h<1.32?1:p<.54?4:p<.68?3:2;if(h>=1.32&&u<.34)ZT++;return true}
 return L.f(te,[mx(-2,x-RM-6),mx(-2,y-RM-6),mn(266,x+RM+6),mn(234,y+RM+6)],function(X,Y){return RR[fl(Y)*W+fl(X)]},function(X,Y){var r=Z_===1?(ZT===9?(ex>0?CEN:NEO):NOC):Z_===3?BLA:Zo;if(ZT===9)ZT=ex>0?1:2;var t=ZT+(Z_===2?b0:Z_===1&&b0<0&&ZT>1&&r===NOC?-1:0);if(Z_===2)t=mx(1,t);RR[fl(Y)*W+fl(X)]=r;return t},{fx:1,li:-1})}
/* copal: jirón que nace de la cabeza y se deshace en rizo. o.ph viaja hacia la punta */
function copal(L,p,r,ph,o){o=o||{};var C=ruta(p,8),n=16,q=[],i;for(i=0;i<=n;i++){var t=i/n,a=C.at(t),s=sin(ph-t*6.2)*(o.on||5)*t;q.push(a[0]-a[3]*s,a[1]+a[2]*s,r*(t<.16?.62+t*2.4:1-.8*Math.pow((t-.16)/.84,1.3))*(1+.14*sin(ph*1-t*11)))}
 var T=tubT(q,3);return L.f(T.te,T.bb,HUM,function(x,y,A){var z=A.w+.55*sin(A.s/8.5-ph*2),e=ab(A.w);if(A.u>.55&&md(A.s*1+A.w*5,15)<(A.u-.55)*9)return null;if(e>.8)return o.at?1:2;return mx(0,(z>.62?4:z>.1?3:z>-.5?2:1)-(o.at?1:0))},{fx:1,li:-1})}
/* aureola: el ala sin copa, con sus velas */
function aureola(L,E,J,T,w){var h=sombra_(E,J),i,n=9,fu=E.fu==null?1:E.fu,P=orla(h,.86,72),nu=E.nve==null?n:E.nve;if(h.vi>0)aro();var oi=[0,1,2,3,4,5,6,7,8];if(h.vi>0)oi.sort(function(a,b){return sin((a+.5)/n*TAU+2.6)-sin((b+.5)/n*TAU+2.6)});oi.forEach(function(i){var k=md(rd((i+.5)/n*72+30),72),x=P[k*2],y=P[k*2+1],t=k/72*TAU,s=sin(t);if(i>=nu)return;vela(L,x,y+1,(s<0?11.5:9.5)*(1+.16*sin(i*2.4)),2.1,{ti:h.a*.7,ph:w*2+i*1.7,fh:9.6,fu:fu,dx:(E.vx||0)*.4})});if(h.vi<=0)aro();
 function aro(){malla(L,orla(h,.7,72),orla(h,1,72),function(u,v){var a=u/72*TAU,z=u/72*36,f=z-fl(z),s=sin(a),c=cos(a);if(v<.12||v>.86)return[ORO,s<-.2&&c<.6?4:c<-.3?3:2];if(v<.2||v>.78)return[NOC,0];return[FOR,(f<.45?1:0)+(s<0?2:1)]},{li:0});
 malla(L,orla(h,1,72),orla(h,1.07,72),function(u,v){return md(rd(u*3.2),4)===3&&v>.4?null:[BLA,sin(u/72*TAU)<0?3:2]},{li:-1});
 var Q=H2(h);[[-45,5,6,.2],[-36,10,7.4,.9],[-24,14,5.4,.4]].forEach(function(c){var q=Q([c[0],c[1]*mx(.3,ab(h.vi))*1.5]);cempa(L,q[0],q[1],c[2]*E.cz.k,{a:c[3]})})}}
/* costillar: hueco oscuro, flama y costillas de neón; abajo sigue la columna */
function costillar(L,E,J,T,w){var q=sp([mz(J.cu[0],J.pe[0],.3),mz(J.cu[1],J.pe[1],.3),10, J.pe[0],J.pe[1],16.6+(E.br||0), mz(J.pe[0],J.ci[0],.62),mz(J.pe[1],J.ci[1],.62),12.4, J.ci[0],J.ci[1],7, mz(J.ci[0],J.ca[0],.7),mz(J.ci[1],J.ca[1],.7),8.6],3,0,8),n=q.length/3,I=[],D=[],i;
 for(i=0;i<n;i++){var a=mx(0,i-1)*3,b=mn(n-1,i+1)*3,dx=q[b]-q[a],dy=q[b+1]-q[a+1],l=Math.hypot(dx,dy)||1,W=q[i*3+2];dx/=l;dy/=l;I.push(q[i*3]-dy*W,q[i*3+1]+dx*W);D.push(q[i*3]+dy*W,q[i*3+1]-dx*W)}
 function P(v,t){var z=cl(t,0,1)*(n-1),i=mn(n-2,fl(z)),k=z-i;return[mz(mz(D[i*2],D[i*2+2],k),mz(I[i*2],I[i*2+2],k),1-v)*1,mz(mz(D[i*2+1],D[i*2+3],k),mz(I[i*2+1],I[i*2+3],k),1-v)]}
 var g=malla(L,I,D,function(u,v){var t=u/(n-1);return[NOC,t>.68?(v>.5?2:1):v>.3&&v<.8&&t>.2&&t<.62?0:1]},{li:0,so:[2,3,1]});
 var h,fu=(E.co==null?1:E.co);
 /* columna y costillas: lado cercano en arco amplio, lado lejano corto */
 function tb(p,r0,r1,hi){L.tubo([p[0][0],p[0][1],r0,p[1][0],p[1][1],r0,p[2][0],p[2][1],r1],CEN,function(x,y,A){return A.ny<-.1?hi:hi-1},{li:0,D:6})}
 for(i=3;i>=0;i--){var t=.12+i*.142;tb([P(.68,t),P(.86,t+.05),P(.985,t+.005)],1.4,1,2)}
 h=P(.5,.63);flama(L,h[0],h[1],24*fu,w*2,(E.vx||0)*.2);
 for(i=3;i>=0;i--){t=.1+i*.15;tb([P(.64,t),P(.3+i*.03,t+.09),P(.02+i*.012,t+.0)],1.35,1,3)}
 var s0=P(.66,.08),s1=P(.67,.5);L.tubo([s0[0],s0[1],2,s1[0],s1[1],1.5],CEN,function(x,y,A){return A.nx<.1?4:3},{li:0});
 for(i=0;i<3;i++){t=.74+i*.09;h=P(.5,t);L.ell(h[0],h[1],3.6,2.1,CEN,function(X,Y){return X<h[0]?3:2},{li:0})}return g}
/* cola de vértebras con listón enredado: C ruta de la cadera a la punta */
function colaV(L,E,J,w,T){var c=J.ca,q=E.cola,p=[c[0],c[1]],i,n=q.length/2,k;for(i=0;i<n;i++){var u=(i+1)/n;p.push(c[0]+q[i*2]+sin(w-u*3.4)*5.5*u+(E.vx||0)*u*.9,mn(218,c[1]+q[i*2+1]+cos(w-u*3)*3*u))}var C=ruta(p,8),m=13;
 function li(de){var P=[],run=null,o=[];for(i=0;i<=60;i++){var t=i/60,a=C.at(t),f=t*TAU*1.7+w,s=sin(f),r=mz(9.5,5.5,t);if((cos(f)>0)===!!de){run=null;continue}if(!run)o.push(run=[]);run.push(a[0]-a[3]*s*r,a[1]+a[2]*s*r,mz(2.4,1.4,t)*(.5+.5*ab(cos(f))))}o.forEach(function(z){if(z.length>=6)L.tubo(z,MAG,function(x,y,A){return de?(A.w<0?2:1):A.w<-.2?4:A.w<.5?3:2},{li:0,D:3})})}
 li(1);var cor=[];for(i=0;i<=14;i++){var a=C.at(i/14*.97);cor.push(a[0],a[1],mz(2.4,1.2,i/14))}L.tubo(cor,CEN,function(x,y,A){return A.w<0?3:2},{li:0,D:3});
 for(i=m-1;i>=0;i--){var t=Math.pow((i+.4)/m,.92),a=C.at(t),r=mz(6.8,2.6,t),nx=-a[3],ny=a[2],g;if(t<.72)L.tubo([a[0]-nx*r*1.25-a[2]*2,a[1]-ny*r*1.25-a[3]*2,r*.26,a[0],a[1],r*.5,a[0]+nx*r*1.25-a[2]*2,a[1]+ny*r*1.25-a[3]*2,r*.26],HUE,function(x,y,A){return A.nx*-.5-A.ny*.7>-.2?4:2},{li:0,D:3});g=L.poly([a[0]-nx*r*.8-a[2]*r*.5,a[1]-ny*r*.8-a[3]*r*.5,a[0]+nx*r*.8-a[2]*r*.5,a[1]+ny*r*.8-a[3]*r*.5,a[0]+nx*r*.55+a[2]*r*.42,a[1]+ny*r*.55+a[3]*r*.42,a[0]-nx*r*.55+a[2]*r*.42,a[1]-ny*r*.55+a[3]*r*.42],HUE,function(X,Y){var l=(X-a[0])*-.52+(Y-a[1])*-.64;return l>r*.12?5:l>-r*.3?4:2},{li:0})}
 li(0);var z=C.at(1),y=C.at(.95);[[.5,17,3],[-.35,22,3.2]].forEach(function(o,k){var an=at(z[1]-y[1],z[0]-y[0])+o[0],P=[z[0],z[1]],j;for(j=1;j<5;j++){var u=j/4;P.push(cl(z[0]+cos(an)*o[1]*u+sin(w-u*3+k)*3*u+(E.vx||0)*u*.5,8,256),cl(z[1]+sin(an)*o[1]*u+cos(w-u*3)*2.4*u,8,220))}liston(L,P,o[2],MAG,{ph:w+k*2,v:.8})});cempa(L,z[0],z[1],5.4,{a:w*.2})}
/* lo que quedó de la falda: tiras de terciopelo en la cadera y un cinturón de cempasúchil */
function jirones(L,E,J,w){var c=J.ca,i,vx=(E.vx||0);[[-13,24,-9,5],[13,20,11,4.4],[-6,32,-5,5.4],[8,29,6,5],[1,24,1,5.4]].forEach(function(q,i){var a=sin(w-1+i*1.3)*3;L.tubo([c[0]+q[0]*.6,c[1]-3,q[3]*.8,c[0]+q[0]*.9+a*.3+vx*.1,c[1]+q[1]*.45,q[3],c[0]+q[0]*1.2+q[2]*.4+a+vx*.5,c[1]+q[1],.6],VES,function(x,y,A){return ab(A.w)>.72&&A.u>.12?(A.w<0?4:1):A.w<-.1?3:2},{li:0,so:[1,2,1]})});
 [[-11,-1,4.6],[-4,2,5.6],[5,1.6,5.2],[12,-1.6,4.2]].forEach(function(q,i){cempa(L,c[0]+q[0],c[1]+q[1]-3,q[2],{a:i,so:[1,2,1]})})}
/* mariposa chica de papel */
function mariposita(L,x,y,k,fl_,a,R){R=R||MON;var c=mx(.15,ab(cos(fl_)));[-1,1].forEach(function(s){function P(p){return mv(p.map(function(v,i){return i%2?v:v*c*s}),x,y,a||0,k)}L.cur(P([0,0,2,-5,6.4,-7,8,-3.4,5,.4]),R,s<0?4:3,{li:0,D:3});L.cur(P([0,0,4.6,.8,5.6,4.4,2.6,5.4]),R,s<0?3:2,{li:0,D:3})});var p=mv([0,-3,0,3],x,y,a||0,k);L.ln([p[0],p[1],p[2],p[3]],NOC,0,{})}
/* confeti de papel picado */
function confeti(L,x,y,n,r,t,a0,a1,se){for(var i=0;i<n;i++){var a=mz(a0,a1,(i+hh(i,se,1))/n),R=r*(.35+.75*hh(i,se,2))*t,X=rd(x+cos(a)*R),Y=rd(y+sin(a)*R+t*t*10),c=[MON,CEN,MAG,MON][i%4],w=3+fl(hh(i,se,4)*3),h=2+fl(hh(i,se,5)*2);if(X<6||X>254||Y<6||Y>224)continue;L.rec(X,Y,w,h,c,3,{fx:1,li:-1});L.rec(X,Y+h-1,w,1,c,2,{fx:1,li:-1})}}
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w-2.4),y=-b*3.4;
 return{w:w,ca:[124+c*1.2,161+y+c*.8],d1:[9,-14],d2:[6+b*.6,-22-b*.6],d3:[-1,-13],d4:[-9-c*1.4,-34],inc:0,hom:-.12,br:b*.9,hw:[-14,-4,13,-6],
  cz:{a:-.24-c*.035,yw:.72,k:1.06,par:[.34,.34],pin:[.06,.06],mx:.7,my:-.1,cj:[1.8,1.8,1.9,1.9],sm:.25,ab:0,aw:1,som:0},
  so:{a:-.12-d*.03,vi:-.62,rl:50,rr:48,ry:24,dl:3+d,dr:-3-d,on:1,ph:0,al:37,dy:-1},
  bD:{m:[58+c*2,-26+c*3],s:1,a:-.55+c*.08,de:MANOS.invita,k:1.18,l1:36,l2:36},
  bI:{m:[-46-c*2,10+c*2.4],s:-1,a:2.75-c*.08,de:MANOS.invita,k:1.14,es:1,l1:34,l2:33},
  ab:{ap:0,a:0,r:40,tr:1},
  /* alas: [levanta, coseno, sesgo, retraso, escala] */
  ul:[.0+b*.11,1-.14*(1-c)*.5,-b*.06,c*.12,1.1],ur:[.05+b*.09,.86-.14*(1-c)*.5,-b*.06,c*.12,.93],ll:[-.05+c*.12,1-.1*(1-d)*.5,-c*.06,d*.14,1.12],lr:[.02+c*.1,.86-.1*(1-d)*.5,-c*.06,d*.14,.9],
  cola:[-9,16,-10,32,2,47,22,54,43,49,56,34],fu:1,co:1+.12*sin(w*2),vx:0,ry:y}}
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(CIC[st]?w:0),K=D3[st];E.w=w;return K?K(f,n,E,w):E}
function raices(E,J){var p=J.pe;return{ul:[p[0]-10,p[1]+1],ur:[p[0]+6,p[1]-3],ll:[p[0]-10,p[1]+12],lr:[p[0]+5,p[1]+9]}}
function alas3(L,E,J,cuales){var R=raices(E,J);cuales.forEach(function(k){var l=k==="ul"||k==="ll",ex=l?-1:1,G=k.charAt(0)==="u"?AS:AI_,q=E[k].slice(),x=R[k][0],y=R[k][1],n=G.R.length-1,m=1,i,c=cos(q[0]*ex),s=sin(q[0]*ex),e=q[4]==null?1:q[4];
 for(i=0;i<=n;i++){var a=G.a[0]+(G.a[1]-G.a[0])*i/n+(q[3]||0),r=G.R[i]*e*1.015,vx=ex*r*cos(a)*q[1],vy=r*sin(a)+(q[2]||0)*r*cos(a),X=vx*c+vy*s,Y=-vx*s+vy*c;if(y+Y>228)m=mn(m,(228-y)/Y);if(y+Y<4)m=mn(m,(y-4)/-Y);if(x+X>259)m=mn(m,(259-x)/X);if(x+X<4)m=mn(m,(x-4)/-X)}
 q[4]=e*mx(.2,m);ala3(L,x,y,ex,G,q,{b:l?0:-1,ce:l,Ro:E.Ro})})}
function cuerpo3(L,E,J,H,T,w){E.sinS=1;var M=marcoC(J.cz.x,J.cz.y,{a:J.cz.a,yw:E.cz.yw,k:E.cz.k}),fr=E.fr||[],vx=E.vx||0,vy=E.vy||0,q;
 if(E.alas!==0)alas3(L,E,J,["ur","lr","ll","ul"].filter(function(k){return fr.indexOf(k)<0}));
 /* copal: tres jirones que suben y dos que caen por la espalda, con el retraso de la cabeza */
 function jir(u,v,pts,r,k,at_){var a=M([u,v]),p=[a[0],a[1]],i;for(i=0;i<pts.length/2;i++){var g=H((i+1)*.8).cz;p.push(mx(9,a[0]+pts[i*2]+cl(g.x-J.cz.x,-14,14)+vx*(i+1)*.8),mx(8,a[1]+pts[i*2+1]+cl(g.y-J.cz.y,-10,10)+vy*(i+1)*.6))}copal(L,p,r,w+k,{at:at_,on:4.6})}
 if(E.hum!==0){jir(-10,-20,[-12,-16,-30,-22,-42,-12,-56,-16],6.4,0,1);jir(-15,8,[-14,8,-20,24,-34,30,-40,44],6.8,1.4,1)}
 if(E.aur!==0&&E.so.vi<=0)aureola(L,E,J,T,w);
 if(E.hum!==0){jir(-4,-27,[2,-12,-10,-20,-6,-30],5.4,2.6,0);jir(-17,-10,[-14,-4,-26,2,-38,-6,-48,0],7,.8,0);jir(-16,2,[-12,10,-14,26,-24,34],6,3.2,0)}
 var cd=brazo(L,E,J,1,T,{Rg:HUE,hueso:1,Re:CEN,Rm:VES,mg:9,r:[3.4,2.6,3.2,2.3]});L.ell(cd[0],cd[1],3.9,3.7,HUE,function(X,Y){return X+Y<cd[0]+cd[1]?5:3},{li:0});
 if(E.abA)abanico(L,J.mD[0]+cos(E.bD.a)*7,J.mD[1]+sin(E.bD.a)*7,E.abA.a,E.abA.ap,E.abA.r,asi(E.abA,{R:MON,Rb:CEN}));
 colaV(L,E,J,w,T);costillar(L,E,J,T,w);jirones(L,E,J,w);cuello(L,E,J,T);
 E.pel=0;cabFrente(L,E,J,H,T,w);
 if(E.lag!=null&&E.lag>0){q=M([-10.4+E.lag*-1,7.6+E.lag*13]);L.poly([q[0]-1.6,q[1]+1,q[0],q[1]-3,q[0]+1.6,q[1]+1,q[0],q[1]+2.6],CEN,3,{li:-1});L.rec(rd(q[0]-1),rd(q[1]),1,1,CEN,4,{on:1,mg:1})}
 if(E.hum!==0){var a=M([-12,-28]),b=M([11,-28]);copal(L,[a[0],a[1],a[0]-9,a[1]+10,a[0]-13,a[1]+26,a[0]-10+vx*.3,a[1]+40],4.4,w+1,{on:2.4});copal(L,[b[0]+1,b[1],b[0]+12,b[1]+8,b[0]+15.6,b[1]+22,b[0]+13+vx*.3,b[1]+36],3,w+4,{on:1.4})}
 if(E.aur!==0&&E.so.vi>0)aureola(L,E,J,T,w);
 if(fr.length)alas3(L,E,J,fr);
 if(E.medio)E.medio(L,E,J);
 if(E.ab&&!E.ab.tr)abanico(L,J.mI[0]+cos(E.bI.a)*7,J.mI[1]+sin(E.bI.a)*7,E.ab.a,E.ab.ap,E.ab.r,asi(E.ab,{so:[2,4,1],R:MON,Rb:CEN}));
 brazo(L,E,J,-1,T,{so:[2,3,1],Rg:HUE,hueso:1,Re:CEN,Rm:VES,mg:9.6,r:[3.6,2.8,3.4,2.4]})}
function fase3(st,f,n){var L=new Lz(264,232),E=pose3(st,f,n),w=E.w,H=historia(pose3,st,f,n),J=H(0),T=T3;
 if(E.solo){E.solo(L,E,J,H);return L}
 if(E.antes)E.antes(L,E,J,H);
 if(E.des){if(E.des<1){var D=new Lz(264,232);cuerpo3(D,E,J,H,T,w);deshoja(D,E.des,E.desF);pegaT(L,D)}}else cuerpo3(L,E,J,H,T,w);
 if(E.despues)E.despues(L,E,J,H);
 neonO(L,{R:CEN,lado:1,x0:100,y0:8,y1:216,se:9,u:.4,no:[CER,AMA,BLA,FUE,CEN]});
 return L}
/* parvada de mariposas y pétalos que se va: t 0..1 */
function parvada(L,x,y,n,t,w,se,k){for(var i=0;i<n;i++){var a=mz(-2.9,-.15,(i+hh(i,se,1))/n),r=(34+110*hh(i,se,2))*Math.pow(t,.8),X=x+cos(a)*r+(hh(i,se,3)-.5)*56*(1-t*.5)+t*14,Y=y+sin(a)*r*.95+(hh(i,se,4)-.5)*70*(1-t*.6);if(X<11||X>252||Y<11||Y>216)continue;mariposita(L,X,Y,(k||1)*(.75+.5*hh(i,se,5)),w*4+i*1.9,cos(a)*.7,i%5===3?CEN:i%4===2?AMA:MON)}}
var CO3={ca:[124,168],inc:-.08,d4:[-2,-33],cz:{a:-.08,yw:.6,par:[.5,.5],pin:[.25,.25],mx:.9,my:.1,cj:[-1,-1,-1,-1],sm:.05},so:{a:-.08},bD:{m:[34,2],s:1,a:-2.3,de:MANOS.pinza},bI:{m:[-40,-14],s:-1,a:-2.4,de:MANOS.llama},ul:[-.2,.96,.05,-.2,1.06],ur:[.12,.44,0,-.1,.9],ll:[-.1,.62,0,-.1,1.02],lr:[.05,.48,0,-.1,.86],cola:[-13,10,-22,24,-14,38,6,42,20,32,16,18],co:1.3},
 AB3={ca:[122,157],inc:-.1,br:2,cz:{a:-.26,yw:.5,par:[1,1],cj:[2.6,2.6,1.2,1.2],sm:1,ab:.16,mx:0},so:{a:-.12},bI:{m:[-50,-24],s:-1,a:-2.4,de:MANOS.abre},bD:{m:[62,-38],s:1,a:-.95,de:MANOS.abre},ul:[.03,1.06,0,.04,1.1],ur:[.06,.98,0,.04,.98],ll:[-.02,1.08,0,.04,1.14],lr:[.06,.98,0,.04,.98],co:1.6};
D3.idle=function(f,n,E,w){var q=[.34,.34,.32,.3,.3,.34,.44,.78,1,.7,.42,.36][f];E.cz.par=[q,q];E.cz.mx=[.7,.7,.7,.75,.8,.8,.75,.6,.4,.4,.5,.6][f];E.lag=f>7?(f-7)/5:0;
 E.despues=function(L){[[214,200,1],[40,212,2],[236,122,0]].forEach(function(p,i){mariposita(L,p[0]+sin(w+i*2)*7,p[1]+cos(w*2+i)*4,[1,.86,.76][i],w*3+i,sin(w+i)*.3)});viaje(L,[70,60],[200,216],6,f/12,{h:-10,on:8,r:3,se:7})};return E};
/* ── avanza: vuela echada hacia adelante, dos aletazos por vuelta ── */
D3.run=function(f,n,E,w){var t=w*2,s=sin(t),c=cos(t),l=sin(t-.8),lc=cos(t-.8);E=anima(E,[[0,{ca:[122,170],inc:.36,d4:[-4,-34],cz:{a:-.2,yw:.8,par:[.14,.14],mx:.95,my:.1,sm:.9,cj:[1.4,1.4,.4,.4]},so:{a:-.12},bD:{m:[62,10],s:1,a:.05,de:MANOS.senala},bI:{m:[-34,30],s:-1,a:2.5,de:MANOS.caida},cola:[-15,5,-33,12,-51,8,-68,14,-82,6,-94,10]}]],0);
 E.ca[1]-=s*4;E.ul=[.1+s*.34,.9+c*.08,-c*.1,-c*.3,.95];E.ur=[.1+s*.32,.8+c*.08,-c*.1,-c*.3,.86];E.ll=[-.02+l*.3,.92+lc*.08,-lc*.08,-lc*.32,1];E.lr=[.02+l*.28,.8+lc*.08,-lc*.08,-lc*.32,.86];E.vx=-10;E.vy=-2;E.bI.es=1;E.lag=0;E.cz.a+=c*.02;E.co=1.1+s*.2;
 E.antes=function(L){viaje(L,[110,190],[8,120],8,f/12,{h:6,on:8,r:3.2,se:4})};E.despues=function(L){viaje(L,[180,206],[8,186],7,f/12,{h:14,on:6,r:3.4,se:9});[[34,206,0],[62,222,1]].forEach(function(p,i){mariposita(L,p[0]+sin(w+i)*6,p[1]-6+cos(w*2+i)*5,.9,t*1.5+i,-.3)})};return E};
/* ── aviso: cierra las alas, enrosca la cola y la flama del pecho crece ── */
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,CO3,"o"],[7,CO3]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.2):[0,0],z=f>3?(f%2?.05:-.05):0;E.ca=[E.ca[0]+t[0],E.ca[1]];E.ul=[E.ul[0]+z,E.ul[1]-ab(z),E.ul[2],E.ul[3],E.ul[4]];E.ur=[E.ur[0]+z,E.ur[1]+z,0,0,E.ur[4]];E.ll=[E.ll[0]-z,E.ll[1]+z,0,0,E.ll[4]];E.co=1+f*.09;E.fu=mn(1.4,1+f*.12);E.w=f<4?0:v*TAU;E.lag=0;E.bI.es=1;
 E.antes=function(L){remolino(L,128,60,214,mz(112,60,f<4?f/4:1-v*.4),mz(118,80,f<4?f/4:1-v*.4),16,-f*.05,1,{k:3.6})};E.despues=function(L,E,J){remolino(L,128,60,214,mz(112,60,f<4?f/4:1-v*.4),mz(118,80,f<4?f/4:1-v*.4),16,-f*.05,0,{k:4});if(f>3)chispa_(L,40,[60,56][f%2],f%2?9:6,CEN)};return E};
/* ── abanicazo: el ala grande es el abanico; pasa por encima y corta todo el frente ── */
D3.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,CO3,"o"],[2,CO3],[3,entre(E,CO3,{ca:[124,166],inc:.04,cz:{a:-.1,par:[.06,.06],cj:[-1.4,-1.4,-1.6,-1.6],ab:.35},bI:{m:[-6,-46],s:-1,a:-1.5,de:MANOS.abre}},1),"i"],[4.4,{ca:[128,162],inc:.16,d4:[-2,-34],cz:{a:-.04,yw:.9,par:[.04,.04],pin:[0,0],mx:1,my:.3,cj:[-1.4,-1.2,-1.6,-1.6],ab:.6,sm:-.1},so:{a:-.1},bI:{m:[50,2],s:1,a:.2,de:MANOS.abre},bD:{m:[36,24],s:-1,a:1.6,de:MANOS.abre},ur:[-.1,.62,0,.1,.9],ll:[-.28,.9,0,.2,1.06],lr:[-.12,.7,0,.2,.88],cola:[-18,8,-36,18,-46,34,-36,48,-18,46,-12,34]},"o"],[6.6,{ca:[128,162],inc:.16,d4:[-2,-34],cz:{a:-.04,yw:.9,par:[.05,.05],pin:[0,0],mx:1,my:.3,cj:[-1.4,-1.2,-1.6,-1.6],ab:.55,sm:-.1},so:{a:-.1},bI:{m:[50,4],s:1,a:.25,de:MANOS.abre},bD:{m:[36,24],s:-1,a:1.6,de:MANOS.abre},ur:[-.1,.62,0,.1,.9],ll:[-.28,.9,0,.2,1.06],lr:[-.12,.7,0,.2,.88],cola:[-18,8,-36,18,-46,34,-36,48,-18,46,-12,34]}],[11.7,{},"io"]],f);
 var U=[null,null,null,[.85,.8,0,-.3,.78],[1.95,.95,0,-.35,.8],[2.75,1,0,.1,.86],[2.84,1,0,.06,.86],[2.72,.98,0,.0,.86],[2.05,.86,0,.2,.82],[1.1,.74,0,.3,.8],[.4,.84,0,.2,.98],null][f];if(U)E.ul=U;E.fr=f>2&&f<9?["ul"]:[];E.bI.es=f>3&&f<9?0:1;E.lag=0;E.vx=[2,4,4,-8,-14,-10,-4,2,2,0,0,0][f];E.co=[1,1.2,1.4,1.5,1.7,1.8,1.5,1.2,1,1,1,1][f];E.fu=[1,1.1,1.2,.6,.4,.5,.7,.9,1,1,1,1][f];
 E.antes=function(L){if(f===3)media(L,122,124,104,98,-3,-1.7,12,CEN);if(f===4){media(L,124,122,118,106,-2.7,-.62,17,NEO);media(L,124,122,100,90,-2.3,-.7,7,CEN)}if(f===5){media(L,124,122,122,106,-1.9,.12,15,NEO);media(L,124,122,104,92,-1.6,.06,6,CEN)}if(f===6)media(L,124,122,123,108,-1,.2,6,NEO)};
 E.despues=function(L){if(f>=4&&f<11){var t=[.35,.66,.82,.95,1.06,1.16,1.24][f-4];hojas_(L,170,128,[8,16,16,13,10,7,4][f-4],92,t,-1.2,1.1,3,4);confeti(L,176,132,[8,18,18,14,10,6,3][f-4],84,t,-1.3,1.2,8)}if(f===5)destello(L,240,146,16,18,8,3,CEN);if(f>5&&f<10)parvada(L,196,150,6,(f-4)/7,f*.9,6,.9)};return E};
/* ── levanta las alas de abajo como falda y salen las velas en fila ── */
D3.atb=function(f,n,E,w){var A={ca:[124,166],inc:.1,cz:{a:-.04,par:[.6,.6],my:.8,mx:.5},bD:{m:[42,30],s:1,a:1,de:MANOS.pinza},bI:{m:[-36,32],s:-1,a:2.1,de:MANOS.pinza},ll:[-.3,.8,0,-.2,1.04],lr:[-.24,.66,0,-.2,.86],ul:[.02,.76,0,-.1,1.06],ur:[.04,.62,0,-.1,.9],cola:[-14,10,-26,20,-34,34,-22,46,-6,44,0,34]},G={ca:[122,154],inc:-.1,cz:{a:-.22,yw:.85,par:[.06,.06],mx:1,my:.4,cj:[1.2,1,-.7,-.7],sm:.9,ab:.42},so:{a:-.1},bD:{m:[58,14],s:1,a:.1,de:MANOS.pinza},bI:{m:[-52,2],s:-1,a:2.9,de:MANOS.pinza},ll:[.42,1,0,.2,1.08],lr:[.44,.92,0,.2,.92],ul:[-.02,1.02,0,.14,1.08],ur:[.05,.9,0,.14,.94],cola:[4,16,18,30,40,44,62,54,84,58,104,50]};
 E=anima(E,[[-1,{}],[2,A,"o"],[2.6,A],[4.4,G,"x"],[7,G],[11.7,{},"io"]],f);E.bI.es=1;E.lag=0;E.co=[1,1.2,1.3,1.5,1.7,1.6,1.5,1.3,1.1,1,1,1][f];
 var V={3:[[166,.6,1.1]],4:[[160,1,1.3],[184,.7,1.2]],5:[[162,1,1.3],[187,1.05,1.7],[213,.8,1.6]],6:[[172,1,1],[197,1.05,1.6],[222,1.1,1.9],[246,.8,1.6]],7:[[184,.8,.7],[208,.95,1.1],[231,1.05,1.7],[250,.9,1.5]],8:[null,[216,.6,.6],[237,.85,1.1],[251,.8,1]],9:[null,null,[243,.5,.5]]}[f];
 E.despues=function(L){if(V)filaV(L,V.map(function(v){return v&&[v[0],v[1],v[2],221]}),f*1.3);if(f>3&&f<9)hojas_(L,196,206,9,50,(f-3)*.36,-2.6,-.4,5,3.4)};return E};
/* ── especial: abre todo; las velas de la aureola y las de la gente giran con ella ── */
D3.esp=function(f,n,E,w){var v=f>=4&&f<=8,q=(f-4)/5;E=anima(E,[[-1,{}],[1.4,CO3,"o"],[3.8,AB3,"x"],[8.4,AB3],[11.7,{},"io"]],f);E.bI.es=1;E.lag=0;E.w=v?q*TAU:0;if(v){var s=sin(q*TAU);E.ul=[E.ul[0]+s*.05,E.ul[1]-ab(s)*.05,0,-s*.06,E.ul[4]];E.ur=[E.ur[0]+s*.05,E.ur[1]-ab(s)*.05,0,-s*.06,E.ur[4]];E.ll=[E.ll[0]-s*.05,E.ll[1],0,s*.06,E.ll[4]];E.lr=[E.lr[0]-s*.05,E.lr[1],0,s*.06,E.lr[4]];E.ca[1]-=s*1.6}
 E.nve=f<2||f>10?9:f===2||f===10?4:0;var k=[0,0,.6,.9,1,1,1,1,1,.95,.6,0][f],a=(f-4)*TAU*2/40,Q={n:8,x:128,y:[0,0,130,112,100,100,100,100,100,108,124,0][f],rx:[0,0,84,102,110,110,110,110,110,106,90,0][f],ry:[0,0,18,26,31,31,31,31,31,27,20,0][f],in:-.14,k:k,t:a,Re:NEO},Q2=asi(Q,{y:Q.y+58,rx:Q.rx*.94,in:.12,t:.4-a,dr:-1,Re:CEN,k:k*.86});
 E.antes=function(L){if(f>2&&f<10)destello(L,126,120,92+(f%2)*6,84+(f%2)*6,14,4,NOC);if(k){orbitaV(L,Q,1,f*2.51);if(f>2&&f<10)orbitaV(L,Q2,1,f*2.51+1)}};E.despues=function(L){if(f>2&&f<10)remolino(L,128,24,214,96,112,16,(f-4)/5,0);if(k){if(f>2&&f<10)orbitaV(L,Q2,0,f*2.51+1);orbitaV(L,Q,0,f*2.51)}};return E};
/* ── cansada: alas caídas, la aureola sobre los ojos ── */
D3.tired=function(f,n,E,w){var s=sin(w),q=sin(w*3),r=(1-cos(w))*.5,d=sin(w-1);E=anima(E,[[0,{ca:[126,171],inc:.06,d3:[2,-11],d4:[4,-32],cz:{a:.08,yw:.6,par:[.92,.92],sm:-.9,cj:[0,0,1.8,1.8],ab:.12},so:{a:.04,vi:.42,dx:3,dy:13,rl:46,rr:44,ry:24},bI:{m:[4,14],s:1,a:-.6,de:MANOS.agarra},ab:{a:-1.1,ap:.92,r:35,tr:0},bD:{m:[38,42],s:-1,a:1.1,de:MANOS.caida},ul:[-.5,.92,.1,.24,1],ur:[-.46,.78,.1,.24,.86],ll:[-.3,.9,.1,.26,.88],lr:[-.26,.76,.1,.26,.76],cola:[-9,12,-12,24,-2,36,14,40,30,36,40,28],fu:.5,co:.55}]],0);
 E.ab.tr=0;E.bI.es=0;E.d2[1]+=r*2.4;E.cz.a+=s*.025;E.so.a+=sin(w-.9)*.03;E.ab.a+=q*.24;E.ab.ey=.86+q*.12;E.bI.a+=q*.2;E.bI.m[0]+=q*1.6;E.bD.m[0]+=d*2;E.ul[0]+=d*.05;E.ur[0]+=d*.05;E.ll[0]+=s*.04;E.lr[0]+=s*.04;E.fu=.5+s*.08;E.co=.55+s*.08;E.cz.ab=.1+r*.16;E.lag=0;return E};
/* ── golpe ── */
D3.hit=function(f,n,E,w){E=anima(E,[[0,{ca:[116,162],inc:-.26,d4:[-10,-33],cz:{a:-.3,yw:.2,par:[1,1],cj:[-1.6,-1.6,2.4,2.4],sm:-1,ab:.7},so:{a:-.08,dy:-6},bI:{m:[-26,26],s:-1,a:2,de:MANOS.abre},bD:{m:[50,-36],a:-1.1,de:MANOS.abre},ul:[.0,.5,0,.4,1],ur:[.12,.98,0,-.3,.96],ll:[.2,.5,0,.4,1],lr:[.3,.98,0,-.3,.92],cola:[10,12,28,20,44,34,62,36,74,24,86,26],fu:.4,co:.5}],[1,{ca:[118,161],inc:-.18,cz:{a:-.28,yw:.35,par:[.9,1],cj:[-1,-1,2,2],sm:-.8,ab:.4},so:{a:-.1,dy:-4},bI:{m:[-34,22],s:-1,a:2.2,de:MANOS.abre},bD:{m:[54,-34],a:-.9,de:MANOS.abre},ul:[-.04,.74,0,.3,1.04],ur:[.1,.94,0,-.2,.95],ll:[.12,.74,0,.3,1.06],lr:[.22,.94,0,-.2,.9],cola:[6,14,20,26,38,38,56,38,66,26,72,20],co:.8},"o"],[2,{inc:.03,cz:{par:[.6,.6],sm:-.2}},"io"],[3,{cz:{par:[.45,.45]}},"io"]],f);E.lag=0;E.bI.es=1;E.vx=[10,6,0,0][f];
 E.despues=function(L){if(f<2){hojas_(L,150,120,f?12:8,74,f?.95:.5,-2.9,.5,8,4);confeti(L,150,120,f?14:10,80,f?.95:.5,-2.6,.8,5)}if(f===0)destello(L,156,122,20,18,9,2,BLA)};return E};
/* ── se tapa la risa; las alas se ríen con ella ── */
D3.burla=function(f,n,E,w){var e=f<2?[.45,.95][f]:f>9?[.7,.3][f-10]:1,b=f>1&&f<10?ab(sin((f-2)/8*PI*4)):0,s=sin(w*4);E=anima(E,[[0,{}],[1,{d4:[-1,-34],cz:{a:-.12,yw:.7,par:[1,1],ri:1,cj:[2.2,2.4,.6,.6],sm:1,ab:.3},so:{a:-.12},bI:{m:[14,-2],s:1,a:-.7,de:MANOS.agarra},ab:{a:-1.05,ap:1,r:36},bD:{m:[56,-26],s:1,a:-1.2,de:MANOS.caida}}]],e);E.cz.ri=1;if(f===0||f===11)E.cz.par=[.6,.6];
 E.ab.tr=0;E.bI.es=0;E.lag=0;E.d3=[E.d3[0],E.d3[1]+b*2.4];E.cz.a+=b*.05;E.so.dy=-1-b*2.4;E.ab.a+=sin(w*2)*.06*e;E.bD.a+=sin(w*2)*.3*e;E.ul=[.02+s*.05*e,.92-b*.16,0,s*.08,1.08];E.ur=[.06+s*.05*e,.82-b*.14,0,s*.08,.93];E.ll=[-.04-s*.06*e,.94-b*.14,0,-s*.08,1.1];E.lr=[.02-s*.06*e,.82-b*.12,0,-s*.08,.9];E.co=1+b*.5;
 E.despues=function(L,E,J){if(f>1&&f<10&&b>.6)rayitas(L,J.cz.x+14,J.cz.y-2,36,43,3,-.5,.25,BLA)};return E};
/* ── transformación: el carrusel gira hasta rajarse de luz, truena, y de los jirones se abren cuatro alas, una por una ── */
D3.entra=function(f,n,E,w){if(f<4){E.solo=function(L){var g=[4,6,8,8][f];if(f===3)destello(L,132,118,100,90,17,4,CEN);var D=new Lz(264,232);D.pega(fase2("esp",g,12),f?(f%2?-2:2):0,0);if(f>1)deshoja(D,[0,0,.22,.55][f],function(x,y){return 1-y/232});L.pega(D,0,0);
   [[132,150,70,206],[136,150,120,212],[140,150,176,206],[142,148,226,190],[126,148,40,184]].forEach(function(r,i){if(i>f*2+0)return;var P=[r[0],r[1]],j,m=6;for(j=1;j<=m;j++)P.push(mz(r[0],r[2],j/m)+(j<m?(hh(i,j,3)-.5)*13:0),mz(r[1],r[3],j/m)+(j<m?(hh(i,j,5)-.5)*9:0));L.ln(P,CEN,f>1?4:3,{fx:1,g:f>1?2:1});L.ln(P.map(function(v,i){return i%2?v:v-1}),CEN,2,{fx:1})});if(f>1)remolino(L,132,24,216,92,116,[0,0,30,44][f],f*.14,0,{k:5});if(f===3)confeti(L,132,130,40,120,.8,0,TAU,4)};return E}
 var i=f-4,Z={ca:[126,166],inc:.1,d4:[2,-32],cz:{a:.06,yw:.4,par:[1,1],sm:0,cj:[1,1,1.4,1.4]},so:{a:-.08},bI:{m:[10,4],s:1,a:-.8,de:MANOS.pinza},bD:{m:[24,6],s:1,a:-2.4,de:MANOS.pinza},cola:[-12,8,-18,20,-10,32,6,34,16,26,12,16]};
 E=anima(E,[[-1,Z],[5,Z],[7.6,AB3,"o"],[9,AB3],[12.8,{},"io"],[13,{}]],f);E.bI.es=f>6?1:0;E.lag=0;function al(t0){var t=f-t0;return t<0?[.02,.12]:[[.2,.3],[.72,.66],[1.16,1.1],[1.1,1.04],[.96,.94],[1.02,1]][mn(5,t)]}
 [["ul",4],["ur",5],["ll",5],["lr",6]].forEach(function(q){var a=al(q[1]),b=E[q[0]];E[q[0]]=[b[0]+(1-mn(1,a[1]))*-.4,b[1]*a[1],b[2],b[3]-(1-mn(1,a[1]))*.3,b[4]*a[0]]});
 E.nve=[0,0,0,0,2,5,8,9,9,9][i];E.fu=f===10?1.12:1;E.aur=f<6?0:1;E.co=[2.2,2,1.8,1.6,1.4,1.2,1.1,1,1,1][i];
 E.antes=function(L){if(f===4)destello(L,130,122,96,88,17,6,NOC);if(f===5)destello(L,130,122,78,72,15,7,NOC);if(f<7)remolino(L,130,24,216,100,116,[34,24,14][i],f*.14,1,{k:4.6})};E.despues=function(L){if(f<9){remolino(L,130,24,216,104,118,[40,30,22,14,8][i],f*.14,0,{k:5});confeti(L,130,120,[34,26,18,12,6][i],128,.8+i*.12,0,TAU,4)}if(f===7||f===8)[[30,40],[226,36],[222,190],[40,196]].forEach(function(p){chispa_(L,p[0],p[1],f===7?8:5,CEN)})};return E};
/* ── derrota: reverencia en el aire, cierra las alas y se va en mariposas; queda su aureola encendida ── */
D3.ko=function(f,n,E,w){var S={ca:[122,158],cz:{a:-.22,yw:.75,par:[.3,.3],cj:[2.6,2.6,2.4,2.4],sm:.5,ab:0,mx:.7},bI:{m:[0,2],s:1,a:-.5,de:MANOS.descansa},bD:{m:[56,-22],a:-.6,de:MANOS.llama}},B={ca:[120,174],inc:.34,d3:[7,-10],d4:[16,-26],cz:{a:.36,yw:.5,par:[1,1],sm:.8,cj:[1,1,1.6,1.6]},so:{a:.0,vi:-.5},bI:{m:[14,12],s:1,a:.2,de:MANOS.descansa},bD:{m:[50,30],s:1,a:.7,de:MANOS.abre},ul:[-.16,.5,0,.1,1],ur:[-.1,.42,0,.1,.88],ll:[-.2,.56,0,.1,.92],lr:[-.14,.46,0,.1,.8],cola:[-12,8,-20,20,-12,34,6,38,22,34,32,26],co:.7};
 E=anima(E,[[-1,{}],[.8,S,"o"],[1.8,S],[4.6,B,"io"],[11,B]],f);E.bI.es=f<2?1:0;E.lag=f<4?[.2,.5,.8,1][f]:0;E.des=[0,0,0,0,0,.12,.36,.62,.86,1,1,1][f];E.desF=function(x,y){return 1-(x*.45+(232-y)*.62)/262};E.aur=f>4?0:1;E.fu=[1,1,1,.9,.9,.8,.6,.4,0,0,0,0][f];
 var h=[[174,94,.5,-.3],[172,112,.36,.2],[162,136,.2,.36],[150,166,.06,.42],[140,192,-.06,.42],[137,203,.02,.4],[137,202,0,.4]][f-5];
 E.despues=function(L){if(f>4)parvada(L,132,132,[10,22,30,30,20,11,6][f-5],[.12,.3,.5,.7,.86,1,1.12][f-5],f*1.1,5,1.12);if(f>5)hojas_(L,126,150,[0,14,20,20,14,8,5][f-5],[0,96,112,122,126,128,130][f-5],[.5,.7,.85,1,1.1,1.2,1.3][f-5],-2.9,-.2,12,4);
  if(h){aureola(L,{so:{rl:50,rr:48,ry:26,dl:0,dr:0,on:1,ph:0,al:30},cz:{k:1.06},fu:f<9?.5:1,nve:9},{h:{x:h[0],y:h[1],a:h[2],vi:h[3]}},T3,w*2);if(f>9)mariposita(L,166,f===10?178:186,1.3,f===10?2.2:.5,.2)}};return E};
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJ1,OJ2,OJ3,SOC,BOC,NEO,CEN],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.catrina={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[141,72],nf:NF(D1),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[124,64],nf:NF(D2),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[132,78],nf:NF(D3),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}
]};
})();
