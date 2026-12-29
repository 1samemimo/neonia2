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
 PEL=["#07050e","#150c2a","#2a1a4c","#49307c","#7f5cc0"],                 /* pelo */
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
function ruta(p,D,ce){if(p.at)return p;var q=sp(p,2,ce,D||8);if(ce)q.push(q[0],q[1]);var n=q.length/2,S=[0],i;for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*2]-q[i*2-2],q[i*2+1]-q[i*2-1]));var T=S[n-1]||1;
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
  z=f<.09*ab_+.03||f>.93?0:f<.5-.27*ab_?2:f<.5?3:f<.5+.2*ab_?2:1;if(o.hi&&z===3&&f>.36&&f<.46&&v>.3&&v<.86)z=4;if(v<.1&&z>0)z--;z+=b;
  if(en&&dn<en){var r=md(rd(t*W),4);if(dn<1.05&&r===3)return null;if(en>3.4&&dn>1.6&&dn<2.7&&r===1)return[Re,0];return[Re,f<.09||f>.93?0:mn(3,mx(1,z-b))]}
  if(en&&dn<en+1)return[o.R,mx(0,z-2)];
  if(z<=b&&v>.5)return[Ri,mx(0,(o.ri||0))];return[o.R,mx(0,z)]},{so:o.so,li:o.li==null?0:o.li,g:o.g,cl:o.cl,sb:o.sb,no:o.no,sno:o.sno})}
/* pluma de avestruz: p eje de la raíz a la punta · r medio ancho · m barbas · cada barba termina en rizo */
function pluma(L,p,o){var C=ruta(p,10),m=o.m||11,r=o.r||14,R=o.R||MAG,K=m*9,T=[],B=[],i,le=o.le==null?1.05:o.le;
 function an(t){return r*(t<.34?.26+.74*sin(t/.34*PI/2):mx(.16,cos(mx(0,(t-.5)/.5)*PI/2*.95)))}
 function fr(z){return z-fl(z)}function lo(f){return .7+.36*sin(PI*Math.pow(f,.6))}
 for(i=0;i<=K;i++){var t=i/K,q=C.at(t),W=an(t)*lo(fr(t*m-le+9)),W2=an(t)*lo(fr(t*m-le+9.45));T.push(q[0]+q[3]*W+q[2]*W*.3,q[1]-q[2]*W+q[3]*W*.3);B.push(q[0]-q[3]*W2+q[2]*W2*.3,q[1]+q[2]*W2+q[3]*W2*.3)}
 return malla(L,T,B,function(u,v){var t=u/K,e=ab(v-.5)*2,s=v<.5?1:-1,f=fr(t*m-e*le+(s<0?9.45:9)),q=C.at(t),l=s*q[3]*-.52-s*q[2]*-.64,b=l>.12?3:l>-.35?2:1;
  if(e<.1&&t<.93)return[R,4];var z=f<.15?b-1:f<.55?b+1:b;if(e>.72&&f>.2&&f<.62)z=mn(5,z+1);if(e<.32)z=mx(1,z-1);return[o.Rp&&t+e*.06>(o.pu||.72)?o.Rp:R,mx(0,z)]},{so:o.so,li:0,v:o.v})}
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
 caida:[6.6,-2,13,.2,18,4.4, 7,0,13,3.2,17,8.4, 6.6,2,12,6.2,15,11.6, 5.6,3.4,10,8.2,12,13.2, 2,-3,6.4,-2,10.4,2]};
function mano(L,x,y,a,de,o){o=o||{};var k=o.k||1,es=o.esp?-1:1,c=cos(a),s=sin(a),R=o.R||NEG,Rh=o.Rh||HUE,i,g=[];function P(p){var r=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*es*k;r.push(x+u*c-v*s,y+u*s+v*c)}return r}
 function dedo(i){var b=P(de.slice(i*6,i*6+6)),lz=function(X,Y,A){return A.nx*-.55+A.ny*-.7>-.2?5:3};L.tubo([b[2],b[3],1.75*k,mz(b[2],b[4],.55),mz(b[3],b[5],.55),1.5*k,b[4],b[5],.8*k],Rh,lz,{li:0,D:4});L.tubo([b[0],b[1],1.9*k,b[2],b[3],1.75*k],Rh,function(X,Y,A){return A.nx*-.55+A.ny*-.7>-.2?4:2},{li:1,D:3})}
 if(o.pu)dedo(4);[3,2,1,0].forEach(dedo);var pp=P([-4,-3,1,-4.6,6.4,-3.8,8.6,-1,8,3,4.6,5.2,-1,4.8,-4,3]);g=L.cur(pp,R,function(X,Y){var u=((X-x)*c+(Y-y)*s),v=(-(X-x)*s+(Y-y)*c);return u*-.5*c+0+(-v*.7*c-(u*s)*.7)-(X-x)*.1>.6?3:2},{li:0,D:4});
 if(o.en!==0)L.ln(P([6.6,-3.6,8.2,-.6,7.4,3.2,5,5]),o.Re||MAG,3,{en:g});if(!o.pu)dedo(4);return g}
/* guante largo de satín: hombro, codo, muñeca */
function guante(L,h,c,m,o){o=o||{};var r=o.r||[5,4.6,4.8,3.1],R=o.R||NEG,b=o.b||0;return L.tubo([h[0],h[1],r[0],mz(h[0],c[0],.6),mz(h[1],c[1],.6),r[0]*.94,c[0],c[1],r[1],mz(c[0],m[0],.4),mz(c[1],m[1],.4),r[2],m[0],m[1],r[3]],R,function(x,y,A){var v=-.55*A.nx-.7*A.ny+b;if(o.hueso)return v>.3?5:v>-.35?4:v>-.75?3:2;return v>.62?3:v>.3?(A.u>.1&&A.u<.94?4:3):v>-.3?2:1},{li:0,so:o.so,D:5})}
/* manga abullonada: a dirección del brazo */
function globo(L,x,y,rx,ry,a,R,o){o=o||{};var c=cos(a),s=sin(a),b=o.b||0;function uv(X,Y){return[((X-x)*c+(Y-y)*s)/rx,(-(X-x)*s+(Y-y)*c)/ry]}
 return L.f(function(X,Y){var q=uv(X,Y);return q[0]*q[0]+q[1]*q[1]<=1},[x-mx(rx,ry)-1,y-mx(rx,ry)-1,x+mx(rx,ry)+1,y+mx(rx,ry)+1],R,function(X,Y){var q=uv(X,Y),u=q[0],v=q[1],nx=u*c-v*s,ny=u*s+v*c,l=-.55*nx-.68*ny+.3*sq(mx(0,1-u*u-v*v))+b,g=v/(.3+.7*sq(mx(0,1-u*u)))*2.7+.5+(o.fa||0),f=g-fl(g),t=l>.56?4:l>.12?3:l>-.34?2:1;if(f<.17&&ab(u)<.95)t=mx(0,t-1-(l<0?0:0));else if(f<.36&&u>.1&&t>1&&l>-.1)t=mn(4,t+(l>.3?0:0));if(u>.72)t=mx(1,t-1);return t},{li:0,so:o.so})}
/* ═════════ 05 · CALAVERA ═════════ en tres cuartos. o={a giro, yw -1..1 hacia dónde ve, k escala, par:[izq,der] párpado 0..1, pin:[izq,der] párpado de abajo,
   mx,my mirada, cj:[alzaI,alzaD,angI,angD] (ángulo + = triste), sm sonrisa, ab boca abierta, aw ancho de boca, ri ojos de risa}. T: colores de la fase */
var CRAN=[-20.4,-11,-19,-21,-12.4,-28.6,0,-31.4,12.4,-28.6,19,-21,20.4,-11,20.8,-3,20.2,3.4,17,8.4,13.8,11.4,12.4,15,10.6,19,0,20.6,-10.6,19,-12.4,15,-13.8,11.4,-17,8.4,-20.2,3.4,-20.8,-3],
 MAND=[-12.6,11,-12.2,18.4,-9,24.8,-4.2,28.4,0,29,4.2,28.4,9,24.8,12.2,18.4,12.6,11,7,14,-7,14];
function marcoC(X,Y,o){var a=o.a||0,k=o.k||1,yw=o.yw||0,c=cos(a),s=sin(a);function M(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i],z=mx(0,1-x*x/620),y=p[i+1]*k;x=(x*(1-.13*ab(yw)*(x*yw>0?1:.1))+yw*5.4*z)*k;r.push(X+x*c-y*s,Y+x*s+y*c)}return r}M.k=k;M.a=a;M.X=X;M.Y=Y;return M}
function calaca(L,X,Y,o,T){var M=marcoC(X,Y,o),k=M.k,ab_=mx(0,o.ab||0),dj=ab_*6.6,F,G,I,q;
 G=L.cur(M(MAND.map(function(v,i){return i%2?v+dj:v})),HUE,4,{li:0,D:4});F=L.cur(M(CRAN),HUE,4,{li:ab_>.1?0:2,D:4});I=[F,G];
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
  for(j=0;j<9;j++){t=mz(-.72,3.5,j/8);q=P([cos(t)*(w+3.2),sin(t)*(h+3.1)+.3]);L.ell(q[0],q[1],2.95*k,2.95*k,T.pet,1,{en:I})}
  for(j=0;j<9;j++){t=mz(-.72,3.5,j/8);q=P([cos(t)*(w+3.3),sin(t)*(h+3.2)+.3]);L.ell(q[0],q[1],2.05*k,2.05*k,T.pet,s<0&&j<7?3:s<0?4:j>4?3:2,{en:I})}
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
 var pr=o.par||[.2,.2],pi=o.pin||[0,0],c=o.cj||[0,0,0,0];ojo(-8.7,-1.2,-1,6.9,6.5,pr[0],pi[0]);ojo(9.1,-1.4,1,6.2,6.4,pr[1],pi[1]);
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
 if(vi<=0){copa(-2,38);banda(up*.4-2);if(o.flores)o.flores(P,up);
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
