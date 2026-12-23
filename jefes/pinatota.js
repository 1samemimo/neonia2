/* LA PIÑATOTA GLITCH · jefa de la zona 2. Tres fases: Todavía cuelga (diva en su mecate), Se rompió y le gustó (rajada, con palo y látigo),
   Piñata final (estrella rota alrededor de un corazón de caramelo). Motor de saul.js: cada pixel guarda rampa + tono + capa.
   Todo sale de ejes y parámetros: nada de imágenes giradas. */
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
function suma(a,b){if(b==null)return a;if(a==null)return b;if(typeof b==="string"||typeof b==="boolean"||typeof a==="string")return b;if(typeof a==="number")return a+(b||0);if(Array.isArray(a)){return a.map(function(v,i){return suma(v,b[i])})}var r={},k;for(k in a)r[k]=k in b?suma(a[k],b[k]):a[k];for(k in b)if(!(k in r))r[k]=b[k];return r}
/* curvas: i arranca lento · o frena · io ambas · x se pasa y regresa · l pareja · c corta */
var CUR={i:function(t){return t*t*t},o:function(t){return 1-Math.pow(1-t,3)},io:function(t){return t*t*(3-2*t)},x:function(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},l:function(t){return t},c:function(){return 1}};
/* K=[[cuadro,diferencia,curva con la que se llega],…] */
function claves(f,K){if(f<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(f<=K[i][0]){var t=(f-K[i-1][0])/(K[i][0]-K[i-1][0]);return mezcla(K[i-1][1],K[i][1],(CUR[K[i][2]||"io"])(t))}return K[K.length-1][1]}
/* temblor en pixeles enteros, sin azar entre corridas */
function tiembla(f,a){return[rd((hh(f,3,9)-.5)*2*a),rd((hh(f,7,2)-.5)*2*a)]}
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz a amarillo */
var VIO=["#10081f","#26134a","#472680","#7848bd","#b48cf0"],   /* morado: el papel de su cuerpo */
 ROS=["#29082f","#6d0f58","#cf2280","#ff62a6","#ffbfd2"],        /* rosa mexicano */
 AMA=["#36102c","#8e3222","#e58416","#ffcb39","#fff2a2"],        /* cempasúchil */
 TUR=["#0a173a","#0e4c74","#149aae","#48e0d0","#cffff0"],        /* turquesa */
 VER=["#0b1d30","#125443","#28a04c","#8bdf48","#e9ff98"],        /* limón */
 BLA=["#2a2048","#6d629c","#b9b0da","#efeafc","#ffffff"],        /* papel blanco */
 CAR=["#26121f","#5a2f34","#94593c","#c68e52","#ecc583","#fff0c2"], /* cartón */
 MEC=["#2a1830","#67434a","#a97b4e","#dcb673","#fff0b8"],        /* mecate de ixtle */
 BOC=["#14040f","#4a0a34","#8f1448","#e33c78","#ff96ae"],        /* boca */
 OJP=["#0a0614","#2a1038","#7a2f10","#f08a18","#ffd23e","#fff7b8","#ffffff"], /* ojo encendido: 0 tinta … 6 brillo */
 OJG=["#0a0614","#0b2c30","#0e6a48","#27c95c","#7dffa0","#d9ffe2","#ffffff"], /* ojo digital */
 CEN=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],
 CHO=["#1a0c18","#3d1c22","#6e3526","#a9603a","#e0a066"];
var PAP=[ROS,AMA,TUR,VER,VIO,BLA];
/* luz: arriba a la izquierda y un poco de frente */
function luzN(nx,ny,nz){return -.52*nx-.64*ny+.56*nz}
/* ═════════ 03 · FLECO DE PAPEL DE CHINA ═════════
   Una tira = [x,y,ángulo,largo,medio ancho,curva,tono,corte,vuelta]. Recta con caída parabólica y punta cortada en diagonal.
   La hilera completa es UNA pieza: así no hay línea alrededor de cada tira, solo el filo oscuro del lado de la sombra. */
function hilera(L,H,R,op){op=op||{};var n=H.length,q=[],i,a=1e9,b=1e9,c=-1e9,d=-1e9,K=op.k||.72;
 for(i=0;i<n;i++){var h=H[i],C=cos(h[2]),S=sin(h[2]),x2=h[0]+C*h[3]-S*h[5]*h[3],y2=h[1]+S*h[3]+C*h[5]*h[3],m=h[4]+1;q.push([h[0],h[1],C,S,h[3],h[4],h[5],h[6],h[7]||0,h[8]||0,-S*.52-C*-.64*-1]);a=mn(a,h[0]-m,x2-m);c=mx(c,h[0]+m,x2+m);b=mn(b,h[1]-m,y2-m);d=mx(d,h[1]+m,y2+m)}
 return L.f(function(x,y){for(var i=n-1;i>=0;i--){var h=q[i],X=x-h[0],Y=y-h[1],u=X*h[2]+Y*h[3];if(u<0||u>h[4])continue;var k=u/h[4],v=-X*h[3]+Y*h[2]-h[6]*h[4]*k*k,w=h[5];if(v>w||v<-w)continue;if(k>K){var m=(k-K)/(1-K);if(v<-w+m*w*(1+h[8])||v>w-m*w*(1-h[8]))continue}A.u=k;A.w=v/w;A.s=u;A.r=w;A.i=i;return true}return false},[a,b,c,d],R,function(x,y,A){
  var h=q[A.i],t=h[7],/* +1 si el filo de v positivo mira a la sombra (abajo a la derecha) */sg=(-h[3]*.52+h[2]*.64)>0?1:-1,v=A.w*sg,e=(1-v)*A.r;
  if(A.u<.16)return mx(0,t-1);
  if(e<1.05&&A.r>1.3)return mx(0,t-(t>2?2:1));
  if(h[9]&&A.u>.74)return mn(4,t+1);
  if(t>2&&A.r>1.7&&A.u>.3&&A.u<.82&&v<-.1&&v>-.1-1.5/A.r)return t+1;
  return t},{li:op.li==null?0:op.li,so:op.so,g:op.g,cl:op.cl,no:op.no,sb:op.sb,lt:op.lt})}
/* PICO: cono forrado de hileras sobre un eje curvo. o={p:[x,y,r,…] de la base a la punta, n hileras, w medio ancho de tira, l largo de tira,
   e:[base,punta] escorzo (-1 se va … 1 viene a la cámara), d:+1 tiras hacia la punta / -1 hacia la base, g gravedad, ab apertura hacia afuera,
   la retraso en radianes, R(k,n) rampa de la hilera, b luz, se semilla, vi vibración de papel [fase,fuerza]} */
function eje(p,D){var q=sp(p,3,0,D||8),n=q.length/3,S=[0],i;for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]));var LL=S[n-1];
 return{L:LL,en:function(t){var s=cl(t,0,1)*LL,i=1;while(i<n-1&&S[i]<s)i++;var k=(s-S[i-1])/((S[i]-S[i-1])||1),a=i*3-3,b=i*3,dx=q[b]-q[a],dy=q[b+1]-q[a+1],l=Math.hypot(dx,dy)||1;return{x:q[a]+dx*k,y:q[a+1]+dy*k,r:mz(q[a+2],q[b+2],k),cx:dx/l,cy:dy/l,dr:(q[b+2]-q[a+2])/l}}}}
function pico(L,o){if(o.desde){var E0=eje(o.p),pp=[];for(var z=0;z<=6;z++){var zz=E0.en(mz(o.desde,1,z/6));pp.push(zz.x,zz.y,zz.r)}o.p=pp;o.n=mx(2,rd(o.n*(1-o.desde)))}
 var E=eje(o.p),n=o.n,d=o.d||1,e0=(o.e||[0,0])[0],e1=(o.e||[0,0])[1],W=o.w||3.7,g=++L.n,k,i,G=[],se=o.se||1,b=o.b||0,fl_=o.ab==null?.25:o.ab,gr=o.g==null?.3:o.g;
 L.tubo(o.p,o.Rb||VIO,1+(b<0?-1:0),{so:o.so,li:0,g:g,sb:o.sb,cl:o.cl});
 var T0=o.t0==null?0:o.t0,T1=o.t1==null?.9:o.t1;
 for(var j=0;j<n;j++){k=d>0?n-1-j:j;var u0=k/(n-1||1),po=o.po||1.3,t=mz(T0,T1,1-Math.pow(1-u0,po)),ds=E.L*(T1-T0)*po*Math.pow(1-u0*.86,po-1)/(n-1||1),c=E.en(t),e=mz(e0,e1,t),R=typeof o.R==="function"?o.R(k,n):o.R[k%o.R.length],nx=-c.cy,ny=c.cx,H=[],U=[],
   /* cuánto de la vuelta se alcanza a ver */
   al=Math.atan(-c.dr),lim=cl(-Math.tan(Math.asin(cl(e,-.98,.98)))*Math.tan(al),-1,1),f0=Math.asin(lim)+.04,f1=PI-f0,r=c.r,
   arc=0,px=null,py;for(i=0;i<=16;i++){var f=mz(f0,f1,i/16),qx=nx*r*cos(f)-c.cx*r*e*sin(f),qy=ny*r*cos(f)-c.cy*r*e*sin(f);if(px!=null)arc+=Math.hypot(qx-px,qy-py);px=qx;py=qy}
   var w=mx(1.5,W*mz(1.18,o.wf||.6,t)),m=mx(2,rd(arc/(w*1.72))),l=o.l||ds*(o.lk||1.75);
   function tira(q,cap){var f=mz(f0,f1,q),cf=cos(f),sf=sin(f),rx=nx*cf-c.cx*e*sf,ry=ny*cf-c.cy*e*sf,X=c.x+rx*r,Y=c.y+ry*r,h1=hh(rd(q*97),k,se),h2=hh(rd(q*89),k,se+7);
     /* cara del cono: normal en pantalla y hacia la cámara */
     var on=o.on?sin(f*o.on[1]+o.on[2]+t*.8)*t:0;if(on){X+=c.cx*on*o.on[0];Y+=c.cy*on*o.on[0]}
     var ce=sq(mx(0,1-e*e)),li=(on?cos(f*o.on[1]+o.on[2]+t*.8)*t*-.5:0)+luzN(rx*cos(al)+c.cx*ce*sin(al),ry*cos(al)+c.cy*ce*sin(al),sf*ce*cos(al)+e*sin(al));
     var dx=d*(c.cx*(ce+.12)+c.dr*rx)+rx*fl_,dy=d*(c.cy*(ce+.12)+c.dr*ry)+ry*fl_,dl=Math.hypot(dx,dy)||1;dx/=dl;dy=dy/dl+gr;var a=at(dy,dx)+(o.la||0)*(.5+t*.5)+(h1-.5)*.12;if(o.vi)a+=sin(o.vi[0]+k*.9+q*5)*o.vi[1];
     var tn=li>.5?3:li>-.06?2:1;tn=cl(tn+b-(cap?1:0),0,4);
     var ww=w*mz(.62,1,mn(1,ab(sf)*1.25+mx(0,e)*.8));
     return[X-dx*2,Y-dy*2,a,l*(cap?1.1:1)*(.9+h2*.2)*(.72+.28*mn(1,ab(sf)+mx(0,e)+.35)),ww,(cos(a)*gr*.35+(o.cu||0))*(.6+h1*.8),tn,(h2-.5)*1.5,0]}
   for(i=0;i<=m;i++)U.push(tira(cl(i/m,.015,.985),1));
   for(i=0;i<m;i++)H.push(tira((i+.5)/m,0));
   /* la tira que ve la luz va encima */
   H.sort(function(a,b){return a[6]-b[6]||luzN(b[0]-c.x,b[1]-c.y,0)*-1+luzN(a[0]-c.x,a[1]-c.y,0)});
   var id=hilera(L,U.concat(H),R,{so:o.sh===0?null:[1,2,1],li:0,sb:o.sb,cl:o.cl});G.push(id)}
 return{g:G,E:E,p:E.en(1)}}
/* BOLA: coronas de fleco que se abren desde la cara. o={x,y,rx,ry,n,w,l,R,g,la,k0,a:inclinación} de afuera hacia adentro */
function bola(L,o){var n=o.n,k,i,W=o.w||3.6;L.ell(o.x,o.y,o.rx,o.ry,o.Rb||VIO,1,{li:0,so:o.so,cl:o.cl});
 for(k=0;k<n;k++){var q=mz(o.q0||1,o.q1||.6,k/(n-1||1)),rx=o.rx*q,ry=o.ry*q,R=o.R(k,n),m=rd(PI*(rx+ry)/(W*1.75)),H=[],U=[],l=typeof o.l==="function"?o.l(k,n):o.l;
  function tira(f,cap){var c=cos(f),s=sin(f),X=o.x+c*rx,Y=o.y+s*ry,h1=hh(rd(f*50),k,o.se||3),h2=hh(rd(f*61),k,9),z=sq(mx(0,1-q*q*.82)),li=luzN(c*q,s*q,z),a=at(s+(o.g==null?.3:o.g),c)+(o.la||0)+(h1-.5)*.14;if(o.vi)a+=sin(o.vi[0]+k*.9+f*3)*o.vi[1];
   var tn=li>.62?3:li>-.04?2:1;return[X-c*3,Y-s*3,a,l*(cap?1.1:1)*(.9+h2*.22),W,(cos(a)*.1)*(.6+h1*.8),cl(tn+(o.b||0)-(cap?1:0),0,4),(h2-.5)*1.5,0]}
  for(i=0;i<m;i++)U.push(tira(i/m*TAU,1));for(i=0;i<m;i++)H.push(tira((i+.5)/m*TAU,0));
  H.sort(function(a,b){return a[6]-b[6]||luzN(a[0]-o.x,a[1]-o.y,0)-luzN(b[0]-o.x,b[1]-o.y,0)});
  hilera(L,U.concat(H),R,{so:[1,2,1],li:0,cl:o.cl})}}
/* contraluz de neón: solo en tramos largos de la orilla derecha; no toca listones, dulces ni mecate (marcados v) */
function neonP(L,x0,x1,y0,y1,se,R2){var w=L.w,h=L.h,ed=[],x,y,i;for(y=mx(1,y0);y<mn(h-1,y1);y++)for(x=mx(1,x0);x<mn(w-1,x1);x++){i=y*w+x;if(!L.r[i]||L.k[i]||L.r[i+1])continue;ed.push([x,y,i])}
 var M={};ed.forEach(function(e){M[e[2]]=1});function ve(i,d){return M[i+d*w]||M[i+d*w-1]||M[i+d*w+1]}
 ed.forEach(function(e){var n=1,i=e[2],d,k,j;[-1,1].forEach(function(d){var X=e[0],Y=e[1];for(k=0;k<6;k++){Y+=d;var a=[0,-1,1].find(function(q){return M[Y*w+X+q]});if(a==null)break;X+=a;n++}});if(n<7)return;var v=vn(e[0]/34,e[1]/16,se);if(v<.47)return;var R=R2&&vn(e[0]/60,e[1]/40,se+5)>.5?R2:CEN;L.r[i]=R;L.t[i]=v>.6?2:1})}
/* ═════════ 04 · CARA DE CARTÓN ═════════ máscara recortada con tijera, ojos encendidos y maquillaje de diva.
   o={a giro, yw -1..1 hacia dónde ve, k escala, par:[izq,der] párpado 0..1, mx,my mirada, cj:[alzaI,alzaD,ángI,ángD], bo boca, ab abertura 0..1, br brillo, so} */
function marcoC(X,Y,o){var a=o.a||0,k=o.k||1,yw=o.yw||0,c=cos(a),s=sin(a);
 function U(x){var z=1-x*x/1369;return x*(1-.1*ab(yw)*(x*yw>0?1:.2))+yw*4.5*mx(0,z)}
 function M(p){var r=[];for(var i=0;i<p.length;i+=2){var x=U(p[i])*k,y=p[i+1]*k;r.push(X+x*c-y*s,Y+x*s+y*c)}return r}
 M.k=k;M.a=a;return M}
var MASC=[-32,-19,-27,-27,-15,-31,4,-32.5,19,-30,29,-23,34,-11,35,5,32,18,23,27,9,32,-8,32,-22,27,-31,17,-35,3,-35,-9];
function cara(L,X,Y,o){o=o||{};var M=marcoC(X,Y,o),k=M.k,yw=o.yw||0,F,g,i;
 /* canto del cartón: se ve el corrugado del lado izquierdo y abajo */
 var gr=mv(MASC,0,0,0,1);var C2=M(MASC.map(function(v,i){return i%2?v+3.4:v-3.2}));
 g=L.poly(C2,CAR,2,{so:[3,4,1],li:0,cl:o.cl});
 L.f(function(){return true},cj(C2),CAR,function(x,y){var u=md(at(y-Y,x-X)*36*k,4);return u<2?4:1},{en:g});
 F=L.poly(M(MASC),CAR,4,{li:0,cl:o.cl});
 /* planos: el lado derecho y la quijada se van a la sombra con corte duro */
 L.poly(M([21,-36,24,-14,20,0,27,12,16,24,2,34,40,40,44,-36]),CAR,3,{en:F});
 L.poly(M([33,-30,30,-8,33,10,24,22,8,33,40,40,44,-30]),CAR,2,{en:F});
 L.poly(M([-34,14,-20,24,-4,29,8,30,8,40,-40,40]),CAR,3,{en:F});
 /* filo de luz arriba a la izquierda */
 L.ln(M([-34,2,-34,-9,-31,-18.4,-26.6,-26,-15,-30,4,-31.4]),CAR,5,{en:F});
 /* dobleces del cartón */
 L.ln(M([-20,-31,-23,-22]),CAR,3,{en:F});L.ln(M([4,-33,8,-24,6,-19]),CAR,3,{en:F});L.ln(M([31,2,26,5]),CAR,1,{en:F});
 /* cinta que remienda la frente */
 var ct=L.poly(M([3,-30,14,-26.4,11.8,-20,.8,-23.6]),BLA,2,{en:F});L.poly(M([3,-30,14,-26.4,13.2,-24,2.2,-27.6]),BLA,3,{en:F});L.ln(M([3.6,-29.6,1.4,-23.6]),CAR,2,{en:F});L.ln(M([13.4,-26,11.4,-20.4,1,-23.4]),CAR,2,{en:F});
 if(o.antes)o.antes(M,F);
 var pr=o.par||[.42,.42];if(typeof pr==="number")pr=[pr,pr];var cjj=o.cj||[0,0,0,0];
 /* chapetes de papel pegado */
 if(!o.sinCh)[[-23.5,10,6.6,6.2],[29,9,3.8,5.8]].forEach(function(q,i){var c=M([q[0],q[1]]),e=L.ell(c[0],c[1],q[2]*k,q[3]*k,ROS,2,{en:F}),z=q[2]*k;L.f(function(x,y){var a=(x-c[0])/z,b=(y-c[1])/(q[3]*k);return a*a+b*b<=1&&(a+.32)*(a+.32)+(b+.34)*(b+.34)<.62},[c[0]-9,c[1]-9,c[0]+9,c[1]+9],ROS,3,{en:F})});
 if(o.sinOjos)return{M:M,F:F};
 ojoP(L,M,F,-13,-5,-1,11,8.6,pr[0],o);ojoP(L,M,F,17.5,-5.6,1,9.6,8.4,pr[1],o);
 /* cejas de papel: arco delgado que actúa */
 [[-13,-1,cjj[0],cjj[2],11],[17.5,1,cjj[1],cjj[3],9.4]].forEach(function(c){var x=c[0],s=c[1],al=c[2],an=c[3],w=c[4],p=M([x-s*w*.86,-15.6-al-an*3,x+s*w*.1,-21-al,x+s*w*.86,-19.6-al+an*2,x+s*(w+5),-14.4-al+an*3]);L.tubo([p[0],p[1],1.9*k,p[2],p[3],2.1*k,p[4],p[5],1.5*k,p[6],p[7],.5],OJP,function(x,y,A){return A.w*s<-.2&&A.u<.7?1:0},{en:F})});
 /* nariz: una solapa cortada en triángulo */
 g=L.poly(M([2.4,1.4,6.2,8.4,-1.2,8.6]),CAR,5,{en:F});L.poly(M([2.4,1.4,6.4,8.6,3,8.6]),CAR,2,{en:F});L.ln(M([-1.8,9.2,6.8,9]),CAR,0,{en:F});
 if(o.bo!==0)boca(L,M,F,o);
 /* lunar */
 var lu=M([-11.6,9.4]);if(!o.sinCh)L.rec(rd(lu[0]),rd(lu[1]),2,2,OJP,0,{en:F});
 return{M:M,F:F}}
/* un ojo. s=-1 el izquierdo, 1 el derecho; w,h medio ancho y alto */
function ojoP(L,M,F,x,y,s,w,h,par,o){var k=M.k;function P(p){return M(p.map(function(v,i){return i%2?y+v:x+s*v}))}
 var sup=[-w,2.4, -w*.62,-h*.6, 0,-h, w*.6,-h*.86, w,-3], inf=[w,-3, w*.62,h*.52, 0,h*.78, -w*.6,h*.62, -w,2.4];
 var SO=o.som||TUR,OJ=o.RO||OJP;
 /* sombra de ojos hasta la ceja */
 L.cur(P([-w*.9,-1,-w*.6,-h-3,w*.2,-h-6.4,w*.95,-h-4.4,w+6.4,-9,w,-2]),SO,3,{en:F});L.cur(P([-w*.8,-2,-w*.3,-h-1.4,w*.5,-h-2.4,w+3.6,-7,w,-2]),SO,2,{en:F});
 /* delineado: gota negra con rabillo */
 L.cur(P([-w-2.6,3.6,-w*.66,-h*.8,0,-h-2.4,w*.7,-h-1.8,w+2.6,-6,w+7,-9.4,w+4.4,-2.6,w*.8,h*.62,0,h+1.2,-w*.7,h*.86]),OJP,0,{en:F});
 var all=P(sup.concat(inf)),G=++L.n;
 if(par<.97){L.cur(all,OJ,5,{en:F,D:5});var t=enP(sp(all,2,1,5)),bb=cj(all);
  function en(R,p,to,cur){var q=cur?sp(P(p),2,1,6):P(p),u=enP(q);L.f(function(X,Y){return u(X,Y)&&t(X,Y)},cj(q),R,to,{en:F})}
  /* sombra del párpado sobre el ojo y color que se junta abajo */
  en(OJ,[-w-2,4,-w*.5,h*.34,w*.5,h*.3,w+3,-4,w+3,h+4,-w-3,h+4],4);
  var gx=(o.mx||0)*w*.42*s,gy=(o.my||0)*h*.4+.4,ir=o.ir||1,ci=P([gx,gy]),r=5.2*k*ir;
  function ci_(rr,ry,to){L.f(function(X,Y){var a=(X-ci[0])/rr,b=(Y-ci[1])/ry;return a*a+b*b<=1&&t(X,Y)},[ci[0]-9*k,ci[1]-9*k,ci[0]+9*k,ci[1]+9*k],OJ,to,{en:F})}
  ci_(r,r*1.12,2);ci_(r*.8,r*.9,3);if(o.RO)L.rec(rd(ci[0]-2*k),rd(ci[1]-2.4*k),rd(4*k),rd(5*k),OJ,0,{en:F});else ci_(r*.46,r*.66,0);
  L.rec(rd(ci[0]-r*.62),rd(ci[1]-r*.8),2,2,OJ,6,{en:F});L.pt(ci[0]+r*.4,ci[1]+r*.45,OJ,4,{en:F});
  /* párpado */
  var z=par,ly=function(u){var a=u<-.5?mz(2.4,-h*.72,(u+1)*2):u<.4?mz(-h*.72,-h*.98,(u+.5)/.9):mz(-h*.98,-3,(u-.4)/.6),b=u<0?mz(2.4,h*.78,u+1):mz(h*.78,-3,u);return mz(a,b,z)};
  if(par>.02){var bp=[];for(var i=0;i<=8;i++){var u=-1+i/4;bp.push(u*w,ly(u)+(o.pc||0)*u*2)}var ce=[-w-4,-h-6].concat([-w-4,3],bp,[w+4,-3,w+4,-h-6]);en(SO,ce,3);
   en(SO,[-w-4,-h-6,-w*.1,-h-6,w*.1,h,-w-4,h].slice(0,0).concat([]),2);
   var lp=P(bp);L.f(function(X,Y){return t(X,Y)&&lin(lp,X,Y)<1.25*k},bb,OJP,0,{en:F})}}
 else{L.cur(all,SO,3,{en:F,D:5});L.ln(P([-w,1.4,-w*.4,h*.62,w*.4,h*.5,w,-3]),OJP,0,{en:F,sp:1,g:2})}
 /* pestañas de papel negro */
 [[w*.35,-h-1,w*.62,-h-7.6],[w*.8,-h*.8,w+4.4,-h-5.4],[w+1.4,-5,w+8.4,-h-1]].forEach(function(q,i){var p=P([q[0],q[1],mz(q[0],q[2],.6),mz(q[1],q[3],.42),q[2],q[3]+par*2.4]);L.tubo([p[0],p[1],1.7*k,p[2],p[3],1.2*k,p[4],p[5],.4],OJP,function(){return 0},{en:o.sale?null:F,li:-1})})}
/* distancia de un punto a una línea quebrada */
function lin(p,x,y){var m=1e9;for(var i=0;i<p.length-2;i+=2){var dx=p[i+2]-p[i],dy=p[i+3]-p[i+1],t=cl(((x-p[i])*dx+(y-p[i+1])*dy)/(dx*dx+dy*dy||1),0,1);m=mn(m,Math.hypot(x-p[i]-dx*t,y-p[i+1]-dy*t))}return m}
/* boca: labio pintado, hueco oscuro y dientes de cartón en zigzag. arriba/abajo son curvas en medidas de la cara */
var BOCAS={sonrisa:{s:[-18,12,-9,14.6,2,13.8,5,14.8,9,13.4,19,11.4,27,5.4],i:[27,5.4,22.6,17.6,13,24.4,1,25.6,-10,21.6,-18,12],n:5},
 grito:{d:.62,s:[-15,13,-6,11,3,10.6,13,10.4,22,9.4],i:[22,9.4,22,19,14.6,28.6,2,29.6,-10,24.6,-15,13],n:5},
 mueca:{s:[-14,19,-4,16.6,4,15.8,14,16,24,18],i:[24,18,14,21.6,4,21,-6,21.6,-14,19],n:7}};
function boca(L,M,F,o){var B=BOCAS[o.bo||"sonrisa"],k=M.k,ab_=o.ab==null?1:o.ab,s=sp(B.s,2,0,6),b=sp(B.i,2,0,6),i,n=s.length/2,m=b.length/2;
 function med(x){for(var i=0;i<n-1;i++)if(x<=s[i*2+2])break;i=mn(i,n-2);var t=cl((x-s[i*2])/((s[i*2+2]-s[i*2])||1),0,1);return mz(s[i*2+1],s[i*2+3],t)}
 function aba(x){for(var i=0;i<m-1;i++)if(x>=b[i*2+2])break;i=mn(i,m-2);var t=cl((x-b[i*2])/((b[i*2+2]-b[i*2])||1e-6),0,1);return mz(b[i*2+1],b[i*2+3],t)}
 var x0=s[0],x1=s[n*2-2],S=[],I=[];for(i=0;i<=24;i++){var x=mz(x0,x1,i/24),a=med(x),c=mz(a,aba(x),ab_);S.push(x,a);I.unshift(x,c)}
 var P=M(S.concat(I)),t=enP(P),bb=cj(P);
 var lb=M(S.concat(I)),q=lb.concat([lb[0],lb[1]]);
 L.f(function(X,Y){return lin(q,X,Y)<2.3*k},[bb[0]-4,bb[1]-4,bb[2]+4,bb[3]+4],ROS,function(X,Y){return 2},{en:F});
 var lu=M(S);L.f(function(X,Y){return lin(lu,X,Y+1.4*k)<.8*k},[bb[0]-4,bb[1]-5,bb[2]+4,bb[3]+4],ROS,3,{en:F});
 L.poly(P,BOC,0,{en:F});
 function dentro(R,p,to){var r=M(p),u=enP(r);L.f(function(X,Y){return u(X,Y)&&t(X,Y)},cj(r),R,to,{en:F})}
 if(o.lengua!==0)dentro(BOC,[x0+8,30,x0+12,21,(x0+x1)/2+2,19.6,x1-6,20,x1-2,34],1);
 /* dientes: triángulos cortados, cada uno con su lado de sombra */
 var N=B.n;for(i=0;i<N;i++){var u0=mz(x0+1,x1-1,i/N),u1=mz(x0+1,x1-1,(i+1)/N),um=mz(u0,u1,.5+(hh(i,3,1)-.5)*.3),y0=med(u0)-2,y1=med(u1)-2,yb=mz(med(um),mz(med(um),aba(um),ab_),(B.d||.78)-.04+hh(i,3,2)*.14)+.6;
  dentro(CAR,[u0,y0,u1,y1,um,yb],5);dentro(CAR,[mz(u0,u1,.62),y1,u1,y1,um,yb],3)}
 if(ab_>.5&&!o.sinAb)for(i=0;i<N-1;i++){u0=mz(x0+3,x1-3,(i+.45)/N);u1=mz(x0+3,x1-3,(i+1.4)/N);um=(u0+u1)/2;var ya=aba(um);y0=aba(u0)+2;y1=aba(u1)+2;yb=mz(ya,med(um),(B.d?.34:.46)+hh(i,5,2)*.12);dentro(CAR,[u0,y0,u1,y1,um,yb],4);dentro(CAR,[mz(u0,u1,.6),y1,u1,y1,um,yb],2)}
 return{t:t}}
/* ═════════ 05 · LISTÓN, MECATE Y DULCES ═════════ */
/* listón que se tuerce: el ancho respira y el revés sale oscuro. p=[x,y,…] eje · w medio ancho · ph fase del giro · v vueltas */
function liston(L,p,w,R,o){o=o||{};var v=o.v==null?1.4:o.v,ph=o.ph||0,q=sp(p,2,0,8),n=q.length/2,t=[],i;
 for(i=0;i<n;i++){var u=i/(n-1),c=cos(u*v*TAU+ph);t.push(q[i*2],q[i*2+1],w*(o.af?mz(1,.6,u):1)*mx(.42,ab(c)))}
 var T=tubT(t,1);return L.f(function(X,Y){if(!T.te(X,Y))return false;return!(A.u>.93&&ab(A.w)<(A.u-.93)*13)},T.bb,R,function(X,Y,A){var c=cos(A.u*v*TAU+ph),lz=-A.nx*.5-A.ny*.7;var z=A.w*(sin(A.a)*.5-cos(A.a)*.7);if(c<0)return ab(c)<.3||z<-.3?1:2;return ab(c)<.3?2:z>.25&&c>.5?4:3},{li:0,so:o.so,sb:o.sb,g:o.g,v:1})}
/* borla de la punta: moño chico y listones que cuelgan con retraso. a ángulo del pico, l largos */
function borla(L,x,y,a,ls,o){o=o||{};var i,n=ls.length,ph=o.ph||0;for(i=0;i<n;i++){var q=ls[i],l=q[0],R=q[1],a0=a+(q[2]||0),g=q[3]==null?.8:q[3],vx=o.vx||0,p=[x,y],k=4,X=x,Y=y,dx=cos(a0),dy=sin(a0);
  for(var j=1;j<=k;j++){var u=j/k,ax=dx*(1-g*u)+sin(ph-u*3.4+i*1.3)*.42*(o.am==null?1:o.am)+vx*u,ay=dy*(1-g*u)+g*u,m=Math.hypot(ax,ay)||1;X+=ax/m*l/k;Y+=ay/m*l/k;p.push(X,Y)}
  liston(L,p,q[4]||2.8,R,{ph:ph+i*2+(q[5]||0),v:q[6]==null?l/60:q[6],sb:o.sb,so:o.sb?null:[1,2,1]})}
 if(!o.sn){var g=L.ell(x,y,3,2.8,o.R||AMA,2,{sb:o.sb});L.ell(x-.6,y-.8,1.6,1.3,o.R||AMA,4,{en:g})}}
/* mecate torcido de dos cabos */
function mecate(L,p,r,o){o=o||{};var T=tubT(p.length%3===0&&o.r3?p:tr3(p,r),8);return pinta(L,T,o.R||MEC,function(x,y,A){var q=md(A.s*1+A.w*r*.9+(o.fa||0),r*2.1);if(q<1.15)return A.w>.2?0:1;var l=-A.nx*.5-A.ny*.7;return l>.25?4:l>-.45?3:2},{li:0,so:o.so,sb:o.sb,g:o.g,v:1})}
/* hilachas donde se reventó */
function hilachas(L,x,y,a,l,n,o){for(var i=0;i<n;i++){var b=a+((i+.5)/n-.5)*1.7,m=l*(.6+hh(i,5,1)*.6);L.tubo([x,y,1.3,x+cos(b)*m*.6,y+sin(b)*m*.6,1.1,x+cos(b+.3)*m,y+sin(b+.3)*m,.5],MEC,function(X,Y,A){return A.w<0?4:2},{li:0,sb:o&&o.sb})}}
/* dulces de la colación. t: caramelo | paleta | mandarina | cacahuate | bola | tejocote */
function dulce(L,x,y,k,a,t,R,o){o=o||{};var g,c=cos(a),s=sin(a),O={so:o.so,li:0,v:1,cl:o.cl};function P(p){return mv(p,x,y,a,k)}
 if(t==="caramelo"){[-1,1].forEach(function(e){var h=L.poly(P([e*3.6,-1.4,e*7,-4.6,e*9.6,-4,e*8.6,-1.4,e*10,.6,e*8.4,2,e*9,4.4,e*6.6,4,e*3.6,1.4]),R,3,O);L.poly(P([e*3.6,0,e*8,.4,e*10,1,e*9,5,e*6,5]),R,2,{en:h});L.ln(P([e*4.6,0,e*8,-2.4]),R,1,{en:h})});
  g=L.ell(x,y,4.6*k,4.2*k,R,3,O);L.poly(P([-6,1.4,6,-1.4,6,6,-6,6]),R,2,{en:g});L.f(function(X,Y){var u=((X-x)*c+(Y-y)*s)/k,v=(-(X-x)*s+(Y-y)*c)/k;return ab(u-v*.5)<1.1},[x-6*k,y-6*k,x+6*k,y+6*k],BLA,3,{en:g});L.rec(rd(x-2*k),rd(y-2.6*k),mx(1,rd(k)),1,R,4,{en:g});return g}
 if(t==="paleta"){var q=P([0,4,0,14]);L.tubo([q[0],q[1],1.1*k,q[2],q[3],1.1*k],BLA,function(X,Y,A){return A.nx<0?3:2},O);g=L.ell(x,y,5.8*k,5.8*k,R,3,O);L.f(function(X,Y){var d=Math.hypot(X-x,Y-y)/k,b=at(Y-y,X-x)-a;return md(b/TAU*2+d*.17,1)<.42},[x-7*k,y-7*k,x+7*k,y+7*k],o.R2||BLA,function(X,Y){return X-x+Y-y>2*k?2:3},{en:g});L.f(function(X,Y){return Math.hypot(X-x+1.6*k,Y-y+1.8*k)>5.6*k},[x-7*k,y-7*k,x+7*k,y+7*k],R,2,{en:g});return g}
 if(t==="mandarina"){g=L.ell(x,y,6*k,5.4*k,AMA,2,O);L.ell(x-1.4*k,y-1.2*k,3.6*k,3*k,AMA,3,{en:g});L.rec(rd(x-2.6*k),rd(y-2.6*k),2,1,AMA,4,{en:g});q=P([0,-4.6,4.4,-7.4,2,-3.8]);L.poly(q,VER,2,{li:0});return g}
 if(t==="cacahuate"){q=P([-4,0,4,0]);g=L.tubo([q[0],q[1],3.4*k,x,y,2.5*k,q[2],q[3],3.6*k],MEC,luzT(.1,4,3,2),O);L.ln(P([-5,-1.4,-3,.6]),MEC,1,{en:g});L.ln(P([3,-1.6,5,.8]),MEC,1,{en:g});return g}
 g=L.ell(x,y,4.2*k,4*k,R,2,O);L.ell(x-1*k,y-1*k,2.4*k,2.1*k,R,3,{en:g});L.rec(rd(x-2*k),rd(y-2.4*k),2,1,R,4,{en:g});return g}
var DUL=[["caramelo",ROS],["bola",VER],["caramelo",TUR],["mandarina",AMA],["paleta",ROS],["bola",BLA],["caramelo",AMA],["cacahuate",MEC],["caramelo",VER],["bola",ROS],["paleta",TUR],["bola",TUR]];
/* falla digital: rebanadas que se corren a un lado con su fantasma cian y rosa. z=[x0,y0,x1,y1] zona, q=[[y,alto,corrimiento],…] */
function falla(L,z,q){var w=L.w,h=L.h;q.forEach(function(e){for(var y=fl(e[0]);y<e[0]+e[1];y++){if(y<0||y>=h)continue;var c=[],x,d=e[2];for(x=0;x<w;x++){var i=y*w+x;c.push([L.r[i],L.t[i],L.l[i],L.k[i]])}for(x=fl(z[0]);x<=z[2];x++){var s=x-d,j=y*w+x;if(x<0||x>=w)continue;if(s>=z[0]&&s<=z[2]&&c[s]&&c[s][0]){L.r[j]=c[s][0];L.t[j]=c[s][1];L.l[j]=c[s][2];L.k[j]=c[s][3]}else if(c[x]&&c[x][0]){var R=d>0?CEN:NEO;L.r[j]=R;L.t[j]=2;L.l[j]=-1;L.k[j]=1}}}})}
/* pedazos de imagen sueltos */
function pixeles(L,a){a.forEach(function(p){L.rec(p[0],p[1],p[2],p[3],p[4],p[5]==null?2:p[5],{fx:1,li:-1})})}
/* ═════════ 06 · FASE 1 · TODAVÍA CUELGA ═════════ diva colgada de su mecate: C que baja de la cuerda al pie; una mano en la cintura, la otra al aire,
   la rodilla cruzada hacia la cámara. Pose E: cada punto es [x,y] en el lienzo con los pies en (132,224). */
function franjas(a,b,pt,m){/* franjas de papel: morado en la base y su color en anillos, cada vez más seguidos hacia la punta */m=m||"mm.a.ab";return function(k,n){var u=k/(n-1||1),c=m[mn(m.length-1,rd(u*(m.length-1)))];return c==="a"?a:c==="b"?b:c==="p"?pt:VIO}}
function base1(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w-2.4);
 return{w:w,C:[128+b*2,103+c*.8],rx:46,ry:41,
  cu:[140+b*.6,6],
  T:[118+b*2,70,111+b*1.6,46,98+c*2,25,74+d*4,16,54+e*4,27],Tr:[22,14.6,10.4,7.4,2.6],
  AI:[94+b*2,90,58+b*2,68+c,26+b*2,88+c,42+b*1.4,118+c,80+b,127],AIr:[16.4,13,11.4,8.4,3.4],
  AD:[162+b*2,90,194+b*2,100+c,220+c*2,84+c*2,217+d*2,54+d*2,229+e*3,30+e*2],ADr:[17,13,10.6,7.6,2.6],
  CO:[154+b*2,70,168+b*2,50,170+c*2,28],COr:[14,8.6,2.4],
  RO:[116+b*2,150,112+b*2,166+c,106+b*2.4,184+c],ROr:[23,15.4,4],ROe:[.55,.9],
  PA:[146+b*2,138,174+c*2,162,186+d*3,196+d],PAr:[21,12.4,2.4],
  PT:[104+b*2,140,80+c*2,164,60+d*3,198],PTr:[18,11,2.4],
  li:[0,0,10,2,18,18,8,42,14,66,28,88,20,112,27,136],
  cz:{x:136+b*2,y:98+c*.8,a:.1+c*.02,yw:.55,k:1.1,par:[.4,.32],mx:.55,my:.1,cj:[2.4,-.6,0,0],bo:"sonrisa"},
  la:-b*.1,vi:[w,.05],ph:w,vx:0,
  fa:[[[150,150,216,190],[[170,4,7],[175,2,-5]]]],px:[[206,171,6,2,CEN,2],[211,176,4,1,NEO,2],[152,176,5,1,NEO,2]]}}
function eje3(p,r){var o=[];for(var i=0;i<r.length;i++)o.push(p[i*2],p[i*2+1],r[i]);return o}
function des(p,x,y){return p.map(function(v,i){return v+(i%2?y:x)})}
/* cuántas hileras lleva cada pico: sale de la pose de reposo, para que no aparezcan ni se borren al estirarse */
var QN={1:{4:"CO",5:"PT",2:"T",3:"AD",6:"PA",7:"AI"},2:{4:"CO",5:"hR",2:"T",6:"hL",7:"BI",9:"BD"}},HN={};
function hiladas(ph,se,sp_){var k=ph+"_"+se;if(!HN[k]){var B=ph===1?base1(0):base2(0),q=QN[ph][se];HN[k]=rd(eje(eje3(B[q],B[q+"r"])).L/sp_)}return HN[k]}
function fase1(st,f,n){var L=new Lz(264,232),E=pose1(st,f,n),w=E.w,g;
 function pc(p,r,o){o.p=eje3(p,r);o.la=E.la;o.vi=E.vi;o.n=o.n||hiladas(1,o.se,o.sp||9);o.l=o.l||(o.sp||9)*1.7;return pico(L,o).p}
 function pta(p){return at(p.cy,p.cx)}
 var q,k1=eje(eje3(E.T,E.Tr)).en(E.nu||.4);
 /* atrás */
 if(E.es)espiral(L,E.es,1,w);
 q=pc(E.CO,E.COr,{R:franjas(BLA,ROS,ROS,"mamab"),d:1,b:-1,se:4,g:.1});borla(L,q.x,q.y,pta(q),[[30,ROS,.5,.5],[22,BLA,-.6,.4]],{ph:w,R:AMA});
 q=pc(E.PT,E.PTr,{R:franjas(AMA,ROS,ROS,"mmaamab"),d:1,b:-1,se:5});borla(L,q.x,q.y,pta(q),[[26,AMA,.5,.5],[18,ROS,-.4,.5]],{ph:w+1,R:TUR});
 cuerda(L,E,k1);
 q=pc(E.T,E.Tr,{R:franjas(ROS,AMA,AMA,"mamaamab"),d:-1,se:2,sp:8,g:.35});borla(L,q.x,q.y,pta(q),[[42,ROS,-.5,.95],[30,AMA,.4,.8],[24,TUR,0,.8]],{ph:w+2,R:AMA});
 nudo(L,E,k1);
 q=pc(E.AD,E.ADr,{R:franjas(TUR,VER,VER,"mamaamaab"),d:1,se:3,g:.35});var AD=q;
 q=pc(E.PA,E.PAr,{R:franjas(VER,AMA,AMA,"mamamaab"),d:1,se:6,sp:9.6,g:.2});borla(L,q.x,q.y,pta(q),[[30,AMA,.7,.6],[34,VER,-.5,.5],[22,ROS,1.2,.4]],{ph:w+3,R:ROS});
 var oAI={R:franjas(AMA,ROS,ROS,"mamaamaabb"),d:1,se:7,g:.4};q=pc(E.AI,E.AIr,oAI);var AI=q;
 /* cuerpo: coronas de fleco alrededor de la cara */
 bola(L,{x:E.C[0],y:E.C[1],rx:E.rx,ry:E.ry,n:3,w:4.6,l:function(k){return[15,14,12][k]},q0:.98,q1:.7,R:function(k){return[VIO,ROS,VIO][k]},g:.2,la:E.la,vi:E.vi,so:[2,4,1]});
 cara(L,E.cz.x,E.cz.y,E.cz);
 /* rodilla hacia la cámara */
 q=pc(E.RO,E.ROr,{R:function(k,n){return[VIO,ROS,VIO,ROS,AMA,ROS][k]||ROS},n:6,d:-1,e:E.ROe,se:8,po:1,l:11.5,w:3.8,g:.15,so:[2,3,1]});
 borla(L,q.x,q.y,2.2,[[36,TUR,.2,.6],[28,AMA,1,.6],[22,ROS,-.7,.6]],{ph:w+.7,R:BLA});
 /* mano en la cintura */
 oAI.desde=.62;oAI.n=null;oAI.l=null;oAI.so=[2,3,1];pc(E.AI,E.AIr,oAI);borla(L,AI.x,AI.y,pta(AI),[[21,ROS,.75,.35,3],[22,TUR,.2,.3,3],[17,AMA,-.4,.3,3]],{ph:w+1.5,R:BLA,am:.5});
 /* el listón más largo */
 if(E.li)liston(L,des(E.li,AD.x,AD.y),3.8,ROS,{ph:w+.6,v:2.6});
 if(E.es)espiral(L,E.es,0,w);
 borla(L,AD.x,AD.y,pta(AD),[[36,TUR,-.9,.8],[26,AMA,.3,.8]],{ph:w+2.4,R:AMA});
 if(E.despues)E.despues(L,E);
 /* contraluz de neón: cian a la derecha, por tramos */
 neonP(L,120,264,20,206,13);
 if(E.fa)E.fa.forEach(function(q){falla(L,q[0],q[1])});
 if(E.px)pixeles(L,E.px);
 return L}
/* mecate que viene del cielo: arriba se deshace en señal */
function cuerda(L,E,q){var x=E.cu[0],y=E.cu[1],X=q.x+4,Y=q.y,a=at(y-Y,x-X),c=cos(a),s=sin(a),l=Math.hypot(x-X,y-Y);mecate(L,[X,Y,mz(X,x,.5)+1.4,mz(Y,y,.5)+1.6,x,y],2.7,{});
 pixeles(L,[[rd(x-1),rd(y-4),5,2,MEC,3],[rd(x+4),rd(y-5),4,2,CEN,2],[rd(x-6),rd(y-2),4,1,NEO,2]])}
/* el lazo: tres vueltas y un moño */
function nudo(L,E,q){var nx=-q.cy,ny=q.cx,i;for(i=-1;i<2;i++){var c=[q.x+q.cx*i*4.4,q.y+q.cy*i*4.4],r=q.r+3.4-i*.8;mecate(L,[c[0]+nx*r,c[1]+ny*r,c[0]-q.cx*3,c[1]-q.cy*3,c[0]-nx*r,c[1]-ny*r],2.2,{fa:i*2,so:[1,2,1]})}
 var s=1,x=q.x+s*nx*(q.r+1),y=q.y+s*ny*(q.r+1);mecate(L,[x,y,x+11,y-3,x+12,y+6,x+2,y+3],1.9,{so:[1,2,1]});mecate(L,[x,y,x+5,y+10,x+3,y+20],1.9,{so:[1,2,1]});hilachas(L,x+3,y+20,1.7,7,4);L.ell(x,y,4,3.6,MEC,3,{so:[1,2,1]});L.ell(x-1,y-1,1.8,1.4,MEC,4,{li:-1})}
/* diferencia entre una pose absoluta (parcial) y la de reposo: así las claves se escriben en coordenadas del lienzo */
function dif(A,B){if(Array.isArray(B))return B.map(function(v,i){return typeof v==="number"&&A[i]!=null?A[i]-v:0});if(B&&typeof B==="object"){var r={},k;for(k in A)r[k]=k in B?dif(A[k],B[k]):A[k];return r}return typeof A==="number"&&typeof B==="number"?A-B:A}
/* espiral de colación: un listón ancho de franjas que da la vuelta al cuerpo, con los dulces montados. Nace en punta y engorda hacia la mano.
   q={x,y,rx,ry,a0,a1,w,cr radio con que nace,in inclinación,al cuánto más arriba nace} */
function vuelta(q,t){var a=mz(q.a0,q.a1,t),k=mz(q.cr||.7,1,t),c=cos(a)*q.rx*k,s=sin(a)*q.ry*k,i=q.in||0;return[q.x+c*cos(i)-s*sin(i),q.y+c*sin(i)+s*cos(i)-(1-t)*(q.al||0),sin(a)]}
function cintaF(L,P,op,rev){var T=tubT(P,2);op=op||{};op.v=1;op.li=0;return L.f(T.te,T.bb,function(x,y){T.te(x,y);var v=A.w*(rev?-1:1);return v<-.42?ROS:v<-.12?BLA:v<.3?TUR:ROS},function(x,y,A){var v=A.w*(rev?-1:1),lz=-A.nx*.4-A.ny*.8;if(ab(A.w)>.9&&A.r>4)return v<0?4:0;if(v<-.42)return v<-.72&&md(A.s,46)<30?4:3;if(v<-.12)return 3;if(v<.3)return v<.06?3:2;return v<.66?2:1},op)}
function espiral(L,q,de){var N=72,i,tr=[],run=null;for(i=0;i<=N;i++){var t=i/N,p=vuelta(q,t),f=p[2]>=-.12;if(f===!de||run&&run.length<2){if(!run)tr.push(run=[]);run.push([p[0],p[1],t])}else run=null}
 tr.forEach(function(r){if(r.length<3)return;var P=[];r.forEach(function(p){P.push(p[0],p[1],mx(.5,(q.w||7)*Math.pow(p[2],1.15)*mn(1,(1-p[2])*7+.35)))});cintaF(L,P,{so:de?null:[2,4,1]},q.a1>q.a0)});
 if(q.d)q.d.forEach(function(d,i){var p=vuelta(q,d[0]);if((p[2]>=-.12)===!!de)return;dulce(L,p[0]+d[1],p[1]+d[2],d[3],d[4],DUL[d[5]][0],DUL[d[5]][1],{so:[1,2,1]})})}
var D1={};
D1.ata=function(f,n,E,w){var G={C:[132,101],cu:[128,5],T:[122,68,114,45,97,25,72,13,42,15],AI:[96,90,70,86,42,78,24,60,22,40],AIr:[16,13,10.4,7,2.8],AD:[166,92,190,100,210,112,224,124,233,134],CO:[160,70,182,58,202,42],
  RO:[128,164,142,176,156,192],ROr:[19,14,4.4],PA:[152,136,184,148,212,172],PT:[106,140,74,164,44,186],fa:null,px:[],cz:{x:141,y:97,a:.2,yw:.8,par:[-.0,-.0],mx:.9,my:.45,cj:[4,3.4,.6,.6],bo:"grito",ab:1},la:-.34},A={C:[124,107],T:[116,74,112,52,112,32,96,14,74,18],AI:[92,96,62,86,44,100,62,122,94,124],AD:[160,94,184,108,180,126,150,132,120,126],CO:[150,74,158,52,150,32],PA:[140,142,156,170,150,200],PT:[112,144,100,174,92,204],cz:{x:128,y:103,a:-.16,yw:-.5,par:.7,mx:-.8,bo:"mueca",cj:[0,0,1,1]},la:.3};
 var g=dif(G,E),a=dif(A,E),K=[[0,mezcla({},a,.35)],[2,a,"o"],[3,mezcla(a,g,.55),"i"],[5,g,"o"],[6,mezcla({},g,1.03)],[11,mezcla({},g,.06),"io"]],T=["bo","par"];
 E=suma(E,claves(f,K));if(f>=3&&f<9){var u=f<5?(f-2)/3:1,s=f>6?(f-6)*.8:0;E.es={x:128,y:126,rx:110,ry:66,in:-.04,a0:4.1-s*.6,a1:mz(4,.16,u)-s*.6,w:15*(1-mx(0,f-6)*.2),cr:.84,al:0,d:[[.42,-6,-9,1.1,.4,2],[.52,2,10,1.2,2,3],[.62,-4,-13,1.5,.5,0],[.74,2,13,1.5,1.1,6],[.84,4,-14,1.7,.3,4],[.93,-2,15,1.7,2.4,8]]};E.li=null}E.fa=null;E.px=null;return E};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(st==="idle"?w:0),K=D1[st];if(typeof K==="function")return K(f,n,E,w);return E}
/* ═════════ 07 · FASE 2 · SE ROMPIÓ Y LE GUSTÓ ═════════ corre encorvada en dos picos flacos; la rajadura es la boca. Diagonal: palo arriba atrás → pie adelante */
/* rajadura en medidas de la cara: el mismo zigzag corta las dos mitades */
var RAJA=[-70,6,-46,11,-37,16,-29,13,-20,20,-11,13,-2,21,7,13.4,16,20,24,12,33,14.6,46,8,70,3];
function yRaja(x){for(var i=0;i<RAJA.length-4;i+=2)if(x<=RAJA[i+2])break;var t=cl((x-RAJA[i])/(RAJA[i+2]-RAJA[i]),0,1);return mz(RAJA[i+1],RAJA[i+3],t)}
/* agujero de cartón rasgado: aro de canto, periódico y oscuro con dulces */
function hueco(L,x,y,rx,ry,a,o){o=o||{};var i,n=18,p=[],p2=[],c=cos(a),s=sin(a);function E(f,k){var u=cos(f)*rx*k,v=sin(f)*ry*k;return[x+u*c-v*s,y+u*s+v*c]}
 for(i=0;i<n;i++){var f=i/n*TAU,q=E(f,1+(i%2?.12:-.03)+hh(i,o.se||1,2)*.08);p.push(q[0],q[1]);q=E(f+.1,.78+(i%2?.09:-.05));p2.push(q[0],q[1])}
 var g=L.poly(p,CAR,4,{so:[1,2,1],li:0,cl:o.cl});L.f(function(){return true},cj(p),CAR,function(X,Y){return(X-x)*.5+(Y-y)*.65>1?2:null},{en:g});
 /* adentro: la pared del fondo forrada de periódico (del lado contrario al pico) y lo demás oscuro */
 var h=L.poly(p2,BLA,1,{li:-1,cl:o.cl}),e2=enP(p2);L.f(function(X,Y){var u=((X-x)*c+(Y-y)*s)/rx,v=(-(X-x)*s+(Y-y)*c)/ry;return e2(X,Y)&&u>-.42+v*v*.34},cj(p2),BOC,function(X,Y){var u=((X-x)*c+(Y-y)*s)/rx,v=(-(X-x)*s+(Y-y)*c)/ry;return u<-.18+v*v*.34?1:0},{en:h});
 if(o.dul)o.dul.forEach(function(d){dulce(L,x+d[0],y+d[1],d[2],d[3],DUL[d[4]][0],DUL[d[4]][1],{cl:o.cl})});return g}
function base2(w){var b=sin(w*2),c=sin(w*2-.8),d=sin(w*2-1.6),e=sin(w*2-2.4),r=sin(w);
 return{w:w,C:[144+r,95+b*1.6],rx:47,ry:43,a:.34+r*.02,ap:.66+c*.05,
  cz:{k:1.08,yw:.5,par:[.05,.34],mx:.5,my:.35,cj:[-2.4,1.4,2,.6]},
  hR:[108,130+b,72,152+b*.6,76,188,42,219],hRr:[12.4,7,4.6,1.8],                       /* pata de atrás */
  hL:[128,146+b,162,166+b*.6,144,194,164,221],hLr:[12.4,7.4,4.8,1.8],                    /* pata de adelante */
  BI:[112+r,78+b*1.4,80,84+c*1.4,56,70+c*2,67,48+d*2],BIr:[15,11.4,8.6,4.4],         /* brazo del palo */
  PL:[72,50+d*2,52,34+d*2.4,30,25+d*3],PLr:[2.6,10.4,18],                                /* palo: de la mano a lo grueso */
  BD:[178+r,78+b*1.4,206,82+c,230,102+c*1.4,242,90+d*2],BDr:[14,10.6,8,3.6],          /* brazo del látigo */
  LA:[242,92+d*2,252,66+d*2,244,36+c*2,218,28+c*2,206,46+b*2,220,58+b*2,234,50+b*2],
  T:[152+r,56+b*1.4,156,36+c*2,142,19+d*2,118,16+e*3],Tr:[17,11.4,7.4,2.4],
  CO:[102+r,112+b*1.4,72,122+c*2,48,110+d*2],COr:[14,8.6,2.4],
  LE:[166,130,196,140+c,206,164+d*1.6,200,196+e*2],LEr:[16,14.6,12,6],
  la:-b*.06,vi:[w,.05],ph:w,px:[]}}
function fase2(st,f,n){var L=new Lz(264,232),E=pose2(st,f,n),w=E.w,q,k=E.cz.k,Mu=marcoC(E.C[0]+5,E.C[1]+2,{a:E.a,k:k}),i;
 function pc(p,r,o){o.p=eje3(p,r);o.la=E.la;o.vi=E.vi;o.n=o.n||hiladas(2,o.se,o.sp||8.6);return pico(L,o).p}
 function pta(p){return at(p.cy,p.cx)}
 /* bisagra: la quijada gira alrededor de la orilla izquierda de la rajadura */
 var H=Mu([-40,3]),ca=cos(E.ap),sa=sin(E.ap);function gira(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i]-H[0],y=p[i+1]-H[1];r.push(H[0]+x*ca-y*sa,H[1]+x*sa+y*ca)}return r}
 function inv(a,X,Y){var c=cos(a),s=sin(a);return function(x,y){var u=x-X,v=y-Y;return[(u*c+v*s)/k,(-u*s+v*c)/k]}}
 var cj_=gira([E.C[0]+5,E.C[1]+2]),Iu=inv(E.a,E.C[0]+5,E.C[1]+2),Il=inv(E.a+E.ap,cj_[0],cj_[1]),cb=gira(E.C),Ml=marcoC(cj_[0],cj_[1],{a:E.a+E.ap,k:k});
 function arr(x,y){var p=Iu(x,y);return p[1]<yRaja(p[0])}function aba(x,y){var p=Il(x,y);return p[1]>yRaja(p[0])}
 /* atrás */
 if(E.antes)E.antes(L,E);
 q=pc(E.CO,E.COr,{R:franjas(BLA,ROS,ROS,"mamab"),b:-1,se:4,g:.1});borla(L,q.x,q.y,pta(q),[[34,ROS,-.5,.5],[26,BLA,.4,.4]],{ph:w,R:AMA});
 palo(L,E,w);
 q=pc(E.hR,E.hRr,{R:franjas(AMA,ROS,ROS,"mamaamab"),b:-1,se:5,w:3});borla(L,q.x,q.y,pta(q),[[22,AMA,.75,0],[16,ROS,1.3,0]],{ph:w+1,R:TUR,am:.5});
 q=pc(E.T,E.Tr,{R:franjas(ROS,AMA,AMA,"mamab"),d:-1,se:2,sp:8,g:.3});borla(L,q.x,q.y,pta(q),[[38,ROS,.4,.5],[28,AMA,-.4,.4],[20,TUR,0,.6]],{ph:w+2,R:AMA});
 q=pc(E.hL,E.hLr,{R:franjas(VER,AMA,AMA,"mamaamab"),se:6,w:3});borla(L,q.x,q.y,pta(q),[[22,ROS,-.95,0],[15,AMA,-1.5,0]],{ph:w+3,R:TUR,am:.5});
 /* brazos: nacen detrás de la bola */
 q=pc(E.BI,E.BIr,{R:franjas(AMA,ROS,ROS,"mamaab"),se:7,g:.3});dedos(L,q,E.PL,AMA,w);
 q=pc(E.BD,E.BDr,{R:franjas(ROS,AMA,AMA,"mamaab"),se:9,g:.3});latigo(L,E);dedos(L,q,E.LA,ROS,w+1);
 /* hueco de la boca */
 var bu=[],bl=[],X;for(i=0;i<=20;i++){X=mz(-40,38,i/20);q=Mu([X,yRaja(X)-6]);bu.push(q[0],q[1]);q=Ml([X,yRaja(X)+7]);bl.unshift(q[0],q[1])}
 var m1=Mu([18,22]),m2=Ml([14,10]),bo=bu.concat([(m1[0]+m2[0])/2,(m1[1]+m2[1])/2],bl);L.poly(bo,BOC,0,{});
 /* quijada: media bola y el pedazo de abajo de la cara */
 function media(C,a,cl_,so){bola(L,{x:C[0],y:C[1],rx:E.rx,ry:E.ry,n:3,w:4.6,l:function(k){return[15,14,12][k]},q0:.98,q1:.7,R:function(k){return[VIO,ROS,VIO][k]},g:.2,la:E.la,vi:E.vi,so:so,cl:cl_})}
 media(cb,E.a+E.ap,aba,[2,4,1]);
 var cq=cara(L,cj_[0],cj_[1],{a:E.a+E.ap,yw:E.cz.yw,k:k,cl:aba,sinOjos:1,sinCh:1});labio(L,cq,Ml,1);
 /* dulces amontonados adentro y lengua que se derrama */
 var qb=enP(bo);[[-12,30,1.2,1,2],[2,34,1.4,.3,0],[14,38,1.3,.6,3],[24,34,1.5,1.2,8]].forEach(function(d){var m=Mu([d[0],d[1]+4]);dulce(L,m[0],m[1],d[2],d[3],DUL[d[4]][0],DUL[d[4]][1],{cl:function(x,y){return qb(x,y)&&!arr(x,y)&&!aba(x,y)}})});
 lengua(L,E,w);
 /* mitad de arriba con los ojos */
 media(E.C,E.a,arr,null);
 var cu=cara(L,E.C[0]+5,E.C[1]+2,{a:E.a,yw:E.cz.yw,k:k,cl:arr,par:E.cz.par,mx:E.cz.mx,my:E.cz.my,cj:E.cz.cj,bo:0});labio(L,cu,Mu,-1);rimel(L,cu);
 if(E.despues)E.despues(L,E);
 neonP(L,120,264,20,214,17);if(E.px)pixeles(L,E.px);
 return L}
/* filo roto del cartón: canto claro, labial corrido y colmillos de cartón que nacen del rasgón. d=-1 los de arriba, 1 los de abajo */
function labio(L,c,M,d){var F=c.F,i,p=[],X;for(X=-40;X<=44;X+=2)p.push(X,yRaja(X));var P=M(p);
 L.f(function(x,y){var z=lin(P,x,y);return z<5.4&&z>2},cj(P).map(function(v,i){return v+(i<2?-6:6)}),ROS,function(x,y){return d<0?2:3},{en:F});
 L.f(function(x,y){return lin(P,x,y)<=2},cj(P),CAR,function(x,y){return md(x+y*.6,4)<2?5:2},{en:F});
 var D=d<0?[[-28,5,.8],[-15,8,1],[-2,12,1.2],[13,9,1.1],[27,14,1.3]]:[[-22,5,.8],[-9,8,1],[5,9,1.1],[20,12,1.2]];
 D.forEach(function(t,i){var x=t[0],y=yRaja(x),l=t[1]*-d,w=4.6*t[2],q=M([x-w,yRaja(x-w)+d*1.5,x+w,yRaja(x+w)+d*1.5,x+w*.2+(hh(i,4,2)-.5)*3,y+l*1.25-d*2]),g=L.poly(q,CAR,5,{li:0,so:[1,2,1]});q=M([x+w*.25,y-d*3,x+w,yRaja(x+w)+d*1.5,x+w*.2,y+l*1.25-d*2]);L.poly(q,CAR,3,{en:g})})}
/* rímel corrido */
function rimel(L,c){var M=c.M;[[-20,3,-21.4,10,-20.4,16],[-12,4.6,-12.6,12,-12,15],[22,2.6,23.4,8,22.6,13]].forEach(function(q){var p=M(q);L.tubo([p[0],p[1],1.4,p[2],p[3],1.2,p[4],p[5],1.7],OJP,function(){return 0},{en:c.F})})}
/* lengua de dulces: cauce de caramelo derretido con la colación encima */
function lengua(L,E,w){var p=eje3(E.LE,E.LEr),T=tubT(p,8),ax=eje(p),i;pinta(L,T,ROS,function(x,y,A){var l=-A.nx*.5-A.ny*.6;return A.w>.55?1:l>.5?3:2},{so:[2,3,1],v:1});
 L.tubo([E.LE[0]+4,E.LE[1]+4,1.4,E.LE[2]-4,E.LE[3]+6,2,E.LE[4]-5,E.LE[5],1.6,E.LE[6]-1,E.LE[7]-10,.6],ROS,4,{li:-1,v:1});
 [[.1,-.5,1.2,.3,6],[.27,.55,1.15,1.4,1],[.38,-.4,1.5,.8,2],[.53,.35,1.55,2.2,4],[.66,-.6,1.25,.2,3],[.77,.35,1.5,.9,8],[.94,-.1,1.35,1.2,0]].forEach(function(d,i){var c=ax.en(d[0]),x=c.x-c.cy*c.r*d[1],y=c.y+c.cx*c.r*d[1]+sin(w+i)*.6;dulce(L,x,y,d[2],d[3],DUL[d[4]][0],DUL[d[4]][1],{so:[1,2,1]})});
 (E.go||[[196,216,1.1,.6,1],[216,212,1.2,.3,2],[184,219,.9,1.2,9]]).forEach(function(d){dulce(L,d[0],d[1],d[2],d[3],DUL[d[4]][0],DUL[d[4]][1])})}
/* palo: el pico que se arrancó, con la boca de cartón rota hacia nosotros */
function palo(L,E,w){var q=E.PL,r=E.PLr,n=r.length,p=[],i;for(i=n-1;i>=0;i--)p.push(q[i*2],q[i*2+1],r[i]);var a=at(q[n*2-1]-q[n*2-3],q[n*2-2]-q[n*2-4]);
 pico(L,{p:p,n:rd(eje(p).L/8.4),d:1,R:franjas(TUR,VER,VER,"mamaab"),se:11,g:.15,la:E.la,vi:E.vi,w:4});
 hueco(L,q[n*2-2]+cos(a)*r[n-1]*.5,q[n*2-1]+sin(a)*r[n-1]*.5,r[n-1]*.68,r[n-1]*1.06,a,{se:3,dul:[[-1,5,1.1,.6,0],[2,-5,1,1,1]]});
 borla(L,q[0],q[1],a+PI,[[56,ROS,.3,.9,3.4,0,1.5],[30,TUR,-.4,.8]],{ph:w+.6,R:AMA})}
/* dedos de listón que aprietan lo que agarran */
function dedos(L,q,v,R,w){var x=q.x,y=q.y,a=at(v[3]-v[1],v[2]-v[0]),c=cos(a),s=sin(a);for(var i=0;i<3;i++){var u=(i-1)*4.6,X=x+c*u,Y=y+s*u,k=5;L.tubo([X+s*k,Y-c*k,2.1,X-c*1,Y-s*1,2.6,X-s*k,Y+c*k,1.6],i%2?R:BLA,luzT(0,4,3,2),{li:0,so:[1,1,1],v:1})}}
function latigo(L,E){var T=mecate(L,E.LA,2.4,{fa:E.fl||0}),n=E.LA.length,x=E.LA[n-2],y=E.LA[n-1],a=at(y-E.LA[n-3],x-E.LA[n-4]);hilachas(L,x,y,a,8,4)}
/* arco de látigo: media luna limpia por donde pasó la punta */
function arco(L,x,y,rx,ry,a0,a1,g,o){o=o||{};var P=[],i,N=28;for(i=0;i<=N;i++){var u=i/N,a=mz(a0,a1,u);P.push(x+cos(a)*rx,y+sin(a)*ry,mx(.5,g*Math.pow(u,1.3)*mn(1,(1-u)*6+.3)))}var T=tubT(P,2),R=o.R||NEO;
 L.f(function(X,Y){if(!T.te(X,Y))return false;return!(A.w*(a1>a0?1:-1)>.35&&md(A.s*1+A.w*7,23)<9&&A.u<.86)},T.bb,R,function(X,Y,A){var v=A.w*(a1>a0?1:-1);return v<-.45?4:v<.1?3:2},{fx:1,li:-1})}
var D2={};
D2.ata=function(f,n,E,w){var G={C:[121,100],a:.42,ap:.86,cz:{par:[-0,.16],mx:.95,my:.4,cj:[1,2.6,2.6,1.4]},
  hR:[88,134,60,154,54,190,24,219],hL:[94,148,132,170,162,190,194,221],BI:[92,76,62,62,38,68,32,92],PL:[31,88,23,108,20,130],PLr:[2.6,10,16],
  BD:[156,82,180,78,200,88,212,102],LA:[212,100,228,82,248,92,254,124,246,156,238,184,232,206],T:[126,60,116,38,94,26,66,30],CO:[80,112,56,132,46,154],LE:[144,134,176,146,202,142,220,158],LEr:[16,14,10,3],la:-.26},
  Z={C:[132,102],a:.2,ap:.3,cz:{par:[.5,.6],mx:.7,cj:[-2,-1,2,2]},BI:[104,84,78,94,58,84,60,62],BD:[162,70,170,46,150,28,128,24],LA:[128,26,104,14,78,22,60,50,46,84,30,110,14,120],hL:[128,146,150,170,130,196,146,221],LE:[156,132,176,146,178,170,166,196],la:.24};
 var g=dif(G,E),a=dif(Z,E);E=suma(E,claves(f,[[0,mezcla({},a,.35)],[2,a,"o"],[3,mezcla(a,g,.5),"i"],[5,g,"o"],[6,mezcla({},g,1.04)],[11,mezcla({},g,.06),"io"]]));
 if(f>=4&&f<8){var t=f-5;E.antes=function(L){arco(L,150,116,102,102,-2.2+mx(0,t)*.7,mz(.1,.62,cl(t+1,0,1)),14-mx(0,t)*4)};
  E.go=[[170,190,1.3,.6,1],[186,180,1.4,.3,2],[208,186,1.1,1.2,9],[150,206,1.2,2,6]];
  if(f>4)E.despues=function(L){var x=234,y=210;polvo(L,[x-40-t*5,y+11,3,x-22,y+8-t,7,x-6,y+10,4,x+10,y+7,8,x+24,y+11,3],3+t);destello(L,x,y-6,27-t*7,24-t*6,9,3,AMA);dulce(L,x-26-t*6,y-30-t*4,1.2,.8,"caramelo",TUR);dulce(L,x+14+t*2,y-40-t*4,1.1,2,"bola",VER)}}
 return E};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(st==="idle"?w:0),K=D2[st];if(typeof K==="function")return K(f,n,E,w);return E}
/* ═════════ 08 · FASE 3 · PIÑATA FINAL ═════════ estalló y no se cayó: estrella rota que gira alrededor de un corazón de caramelo; la cara en dos mitades,
   una se ríe y la otra está furiosa; abajo, un vestido de listones que se vuelve confeti digital */
var CO3=["#3a0626","#8e0f3e","#e0245c","#ff6a7c","#ffc0b0","#fff6e0"];
function corCurva(k){return[0,-13*k,9*k,-25*k,24*k,-21*k,26*k,-5*k,15*k,12*k,0,28*k,-15*k,12*k,-26*k,-5*k,-24*k,-21*k,-9*k,-25*k]}
/* corazón: caramelo macizo tallado en facetas, con la luz adentro */
function corazon(L,x,y,k,a,br){function P(p){return mv(p,x,y,a,k)}var s=[0,-12,5,-20,13,-23,21,-20,25,-12,24,-2,17,9,8,19,0,27,-8,19,-17,9,-24,-2,-25,-12,-21,-20,-13,-23,-5,-20];
 var g=L.poly(P(s),CO3,2,{so:[2,4,1],li:0});
 [[[0,-12,-5,-20,-13,-23,-21,-20,-12,-10],4],[[-21,-20,-25,-12,-24,-2,-13,-1,-12,-10],3],[[-24,-2,-17,9,-8,19,0,27,0,12,-13,-1],2],[[0,-12,5,-20,13,-23,21,-20,12,-10],3],[[21,-20,25,-12,24,-2,13,-1,12,-10],2],[[24,-2,17,9,8,19,0,27,0,12,13,-1],1],
  [[0,-12,-12,-10,-13,-1,0,12,13,-1,12,-10],br>.5?5:4]].forEach(function(f){L.poly(P(f[0]),CO3,f[1],{en:g})});
 [[-12,-10,-21,-20],[-13,-1,-24,-2],[0,12,0,27],[13,-1,24,-2],[12,-10,21,-20],[0,-12,-12,-10,-13,-1,0,12,13,-1,12,-10,0,-12]].forEach(function(q){L.ln(P(q),CO3,q.length>4?3:2,{en:g})});
 L.poly(P([-8,-7,-1,-8.4,-1,-5,-8,-2]),CO3,5,{en:g});L.ln(P([-19,-17,-13,-20]),CO3,5,{en:g,g:2});return g}
/* rayos de luz del corazón: cortos, duros, por atrás de todo */
function rayos(L,x,y,n,r0,r1,ph,R,t){for(var i=0;i<n;i++){var a=i/n*TAU+ph,l=r1*(.7+hh(i,4,2)*.4),w=.05+hh(i,4,3)*.05;L.poly([x+cos(a-w)*r0,y+sin(a-w)*r0,x+cos(a)*l,y+sin(a)*l,x+cos(a+w)*r0,y+sin(a+w)*r0],R,t,{fx:1,li:-1})}}
/* pico suelto con su base rota */
function suelto(L,E,q,w,i){var a=q.a,c=cos(a),s=sin(a),x=q.x,y=q.y,l=q.l,b=q.cu||0,nx=-s,ny=c,p=[x,y,q.r,x+c*l*.5+nx*b,y+s*l*.5+ny*b,q.r*.58,x+c*l+nx*b*.2,y+s*l+ny*b*.2,2.4];
 var P=pico(L,{p:p,n:q.n||rd(l/8),d:1,R:q.R,se:20+i,g:.12,la:E.la,vi:E.vi,b:q.b||0,e:q.e,w:3.7}).p;
 hueco(L,x-c*q.r*.3,y-s*q.r*.3,q.r*.6,q.r*1.06,a,{se:i+2});
 borla(L,P.x,P.y,at(P.cy,P.cx),q.bo,{ph:w+i,R:q.BR||AMA})}
/* mitad de cara: d=-1 la de la izquierda (sonríe), 1 la de la derecha (enojada). El corte es un rayo vertical */
var CORTE=[-60,0,-30,-3,-22,4,-12,-3,-4,3,6,-4,14,3,22,-3,34,2,60,0];
function xCorte(y){for(var i=0;i<CORTE.length-4;i+=2)if(y<=CORTE[i+2])break;var t=cl((y-CORTE[i])/(CORTE[i+2]-CORTE[i]),0,1);return mz(CORTE[i+1],CORTE[i+3],t)+2}
function mitad(L,X,Y,a,k,d,o){var c=cos(a),s=sin(a);function I(x,y){var u=x-X,v=y-Y;return[(u*c+v*s)/k,(-u*s+v*c)/k]}
 function cl_(x,y){var p=I(x,y);return(p[0]-xCorte(p[1]))*d>0}
 o.a=a;o.k=k;o.yw=0;o.cl=cl_;
 /* gorguera de fleco que se quedó pegada */
 bola(L,{x:X,y:Y,rx:39*k,ry:37*k,n:2,w:4.4,l:function(j){return[15,12][j]},q0:.98,q1:.86,R:function(j){return j?(d<0?ROS:TUR):VIO},g:.15,la:o.la||0,vi:o.vi,so:[2,3,1],cl:cl_});
 var C=cara(L,X,Y,o),M=C.M,p=[],y;for(y=-34;y<=34;y+=2)p.push(xCorte(y),y);var P=M(p);
 L.f(function(x,y){return lin(P,x,y)<=2.4*k},cj(P),CAR,function(x,y){return md(y+x*.3,4)<2?5:1},{en:C.F});
 /* el corazón le alumbra el filo */
 L.f(function(x,y){return lin(P,x,y)<=1.1&&I(x,y)[1]>-13&&vn(x/5,y/6,4)>.3},cj(P),NEO,function(x,y){return I(x,y)[1]>4?3:2},{en:C.F});return C}
/* falda de ballet folklórico hecha de fleco: franjas de papel con vuelo; del dobladillo salen listones que se deshacen en cuadritos */
function listonD(L,p,w,R,ph,v,i){var q=sp(p,2,0,10),n=q.length/2,P=[],j,ex=q[n*2-2],ey=q[n*2-1];function gi(u){return cos(u*v*TAU+ph)}
 for(j=0;j<n;j++)P.push(q[j*2],q[j*2+1],w*mx(.42,ab(gi(j/(n-1)))));var T=tubT(P,1);
 L.f(function(X,Y){if(!T.te(X,Y))return false;return A.u<.6||hh(fl(X/3),fl(Y/2),i)>(A.u-.6)*2.4},T.bb,R,function(X,Y,A){var g=gi(A.u);if(g<0)return ab(g)<.3?1:2;return g<.3?2:A.w<-.2?4:3},{li:0,v:1});
 for(j=0;j<4;j++)L.rec(rd(ex+(hh(i,j,5)-.5)*18),rd(ey+(hh(i,j,6)-.4)*11),3+rd(hh(i,j,7)*2),2,j%2?R:(i%2?CEN:NEO),j%2?3:2,{fx:1,li:-1})}
function falda(L,E,w){var F=E.fd,K=F.R,n=K.length,k,i,W=4.2;
 function pt(v,th){var R=mz(F.r0,F.r1,Math.pow(v,.85)),h=mz(2,F.h,v),g=th*F.k+F.ph+v*.7,o=sin(g)*v;return[mz(F.x,F.x1,v*v)+R*cos(th)*(1+.03*o),mz(F.y,F.y1,v)+h*sin(th)+o*F.on+F.ti*cos(th)*R*v,cos(g)*v]}
 F.li.forEach(function(l,i){var s=sin(w-1-i*.8),q=pt(.92,l[0]),x0=q[0],y0=q[1];listonD(L,[x0,y0,x0+l[2]*.4+s*2,y0+l[3]*.45,x0+l[2]*.75+s*4,y0+l[3]*.8,x0+l[2]+s*3,y0+l[3]],l[5]||4,l[4],i*1.3+s*.4,.6,i)});
 var p=[],q;for(i=0;i<=8;i++){q=pt(i/8,PI);p.push(q[0],q[1])}for(i=1;i<=24;i++){q=pt(1,PI-i/24*PI);p.push(q[0],q[1])}for(i=1;i<=8;i++){q=pt(1-i/8,0);p.push(q[0],q[1])}
 L.poly(p,VIO,0,{li:0,so:[2,3,1]});
 for(k=n-1;k>=0;k--){var v=mz(.06,.94,Math.pow(k/(n-1),.9)),H=[],U=[],arc=0,a0=null;for(i=0;i<=20;i++){q=pt(v,PI*i/20);if(a0)arc+=Math.hypot(q[0]-a0[0],q[1]-a0[1]);a0=q}var m=mx(3,rd(arc/(W*1.72))),l=F.l*(.8+v*.35);
  function tira(u,cap){var th=PI*(1-u),q=pt(v,th),q2=pt(mn(1.12,v+.12),th),a=at(q2[1]-q[1],q2[0]-q[0]),h1=hh(rd(u*97),k,5),h2=hh(rd(u*89),k,6),li=q[2]*.62-cos(th)*.42+.16;if(E.vi)a+=sin(E.vi[0]+k*.9+u*6)*E.vi[1];
   return[q[0]-cos(a)*2,q[1]-sin(a)*2,a+(E.la||0)*v+(h1-.5)*.1,l*(cap?1.1:1)*(.9+h2*.2),W,0,cl((li>.42?3:li>-.22?2:1)-(cap?1:0),0,4),(h2-.5)*1.4,0]}
  for(i=0;i<=m;i++)U.push(tira(cl(i/m,.01,.99),1));for(i=0;i<m;i++)H.push(tira((i+.5)/m,0));H.sort(function(a,b){return a[6]-b[6]});
  hilera(L,U.concat(H),K[k],{so:[0,2,1],li:0})}}
/* aro de neón que calca el corazón, prendido por tramos */
function halo(L,x,y,k,d,ph,R){var p=[0,-12,5,-20,13,-23,21,-20,25,-12,24,-2,17,9,8,19,0,27,-8,19,-17,9,-24,-2,-25,-12,-21,-20,-13,-23,-5,-20,0,-12],q=mv(p,x,y,0,k),e=enP(q);L.f(function(X,Y){if(e(X,Y))return false;var z=lin(q,X,Y);return z>d&&z<d+1.7&&md(at(Y-y,X-x)/TAU*5+ph,1)>.2},cj(q).map(function(v,i){return v+(i<2?-d-3:d+3)}),R,3,{fx:1,li:-1})}
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),E={w:w,co:[131+b,139+c*2,.92+.04*sin(w*2)],O:[132+b,100+c,84,68],br:sin(w*2)>.2?1:.3,la:-b*.05,vi:[w,.06],ph:w,gi:b*.05,ex:0};
 /* siete picos en órbita: ángulo, cuánto se abre, giro propio, largo, radio, papel, curva, listones */
 E.pk=[[-1.5,-13,-.1,37,13.6,franjas(ROS,AMA,AMA,"ambab"),-5,[[26,ROS,-1.5,.5],[20,AMA,1.2,.4]]],
  [-.72,2,.05,44,13.6,franjas(BLA,ROS,ROS,"amamab"),6,[[26,ROS,.8,.5],[20,BLA,-.4,.5]]],
  [-.04,1,.12,31,16.6,franjas(TUR,VER,VER,"amamab"),5,[[28,TUR,1.1,.8],[22,VER,1.7,.7]]],
  [.62,2,-.1,47,14,franjas(VER,AMA,AMA,"amamab"),-6,[[26,VER,.3,.5],[20,AMA,-.4,.5]]],
  [2.45,4,.1,52,15,franjas(AMA,ROS,ROS,"amamab"),7,[[28,AMA,.3,.5],[20,ROS,-.4,.5]]],
  [3.08,-1,-.16,31,17,franjas(ROS,AMA,AMA,"amamab"),-6,[[26,ROS,-1,.7],[20,AMA,-1.5,.6]]],
  [-2.38,0,-.04,38,12.6,franjas(TUR,ROS,ROS,"amamb"),5,[[26,TUR,-.9,.5],[18,ROS,.6,.5]]]];
 E.mI={x:119+b*1.4,y:95+c*2,a:-.17+c*.02,k:1.17,par:[.52,.5],mx:.5,my:.1,cj:[2.4,2,-.4,0],bo:"sonrisa",som:TUR};
 E.mD={x:150+b*1.4,y:88+d*2,a:.21+d*.02,k:1.17,par:[0,.06],mx:-.5,my:.35,cj:[0,-5,0,-3.4],bo:"grito",som:ROS,RO:OJG};
 E.fd={x:131+b,y:163+c,x1:122+d*4,y1:189+c,r0:8,r1:63,h:14,ti:.13+d*.04,on:4.2,k:5,ph:w,l:11.5,R:[VIO,ROS,VIO,AMA,TUR,ROS],li:[[3.05,-30,18,ROS,4],[2.35,-20,24,TUR,3.6],[1.5,-4,26,AMA,4],[.8,12,24,VIO,3.6],[.12,30,10,ROS,4]]};
 E.dl=[[-1.06,1,1.2,.5,0],[-.38,1.02,1.1,2,2],[.3,1.03,1,.8,1],[1.02,.92,1.4,.4,4],[2.1,.96,1.2,1.2,3],[2.76,1.02,1.1,.3,8],[-2.74,1.02,1,.3,9],[-1.92,1.03,1.2,1,6]];
 E.fa=[[[168,40,214,126],[[62,3,6],[66,2,-4],[98,4,7]]],[[8,140,80,178],[[152,3,-6]]],[[96,2,160,48],[[20,3,6]]]];E.px=[[210,63,6,2,CEN,2],[216,99,7,2,CEN,2],[212,102,4,1,NEO,2],[22,151,5,2,NEO,2],[158,19,5,2,NEO,2]];return E}
function fase3(st,f,n){var L=new Lz(264,232),E=pose3(st,f,n),w=E.w,x=E.co[0],y=E.co[1],O=E.O;
 function orb(a,k){return[O[0]+cos(a)*(O[2]*k),O[1]+sin(a)*(O[3]*k)]}
 if(E.antes)E.antes(L,E);
 if(E.ray){rayos(L,x,y,13,26,E.ray,E.gi*2+.2,CO3,2);rayos(L,x,y,13,24,E.ray*.7,E.gi*2+.2,CO3,3)}
 falda(L,E,w);
 E.pk.forEach(function(p,i){var a=p[0]+E.gi,r=orb(a,1+E.ex*.01),c=cos(a),s=sin(a),k=p[1]+sin(w*2-i)*1.4;suelto(L,E,{x:r[0]+c*k,y:r[1]+s*k,a:at(s*O[2],c*O[3]*1.24)+p[2]+(E.gp||0)+sin(w-i)*.05,l:p[3]*(E.lp||1),r:p[4],R:p[5],cu:p[6],bo:p[7]},w,i)});
 function dul(q){E.dl.forEach(function(d,i){if((d[5]?1:0)!==q)return;var r=orb(d[0]+E.gi*1.6+(E.go||0),d[1]);dulce(L,r[0],r[1]+sin(w*2-i*1.7)*2,d[2],d[3]+b_(w-i),DUL[d[4]][0],DUL[d[4]][1])})}
 function b_(v){return sin(v)*.2}
 dul(0);
 E.mI.vi=E.mD.vi=E.vi;mitad(L,E.mI.x,E.mI.y,E.mI.a,E.mI.k,-1,E.mI);mitad(L,E.mD.x,E.mD.y,E.mD.a,E.mD.k,1,E.mD);
 halo(L,x,y,E.co[2],2.4,(E.ha||0)+w/TAU*2,NEO);corazon(L,x,y,E.co[2],.04,E.br);dul(1);
 if(E.despues)E.despues(L,E);
 neonP(L,130,264,10,200,23);if(E.fa)E.fa.forEach(function(q){falla(L,q[0],q[1])});if(E.px)pixeles(L,E.px);
 return L}
/* brazo de galaxia: listón de franjas que sale del corazón girando, con dulces cada vez más grandes. q={x,y,r0,r1,a1 ángulo final,v vueltas,w grueso,u avance,ky} */
function galaxia(L,q,de){var N=80,i,tr=[],run=null;function pt(t){var a=q.a1+(1-t)*q.v*TAU,r=mz(q.r0,q.r1,Math.pow(t,.8));return[q.x+cos(a)*r,q.y+sin(a)*r*q.ky,sin(a)]}
 for(i=0;i<=N;i++){var t=i/N*q.u,p=pt(t);if((p[2]>=.08)===!de){if(!run)tr.push(run=[]);run.push([p[0],p[1],t])}else run=null}
 tr.forEach(function(r){if(r.length<3)return;var P=[];r.forEach(function(p){P.push(p[0],p[1],mx(.6,q.w*Math.pow(p[2],.9)*mn(1,(q.u-p[2])*6+.12)))});cintaF(L,P,{so:de?null:[2,4,1]},false)});
 q.d.forEach(function(d){if(d[0]>q.u)return;var p=pt(d[0]);if((p[2]>=.08)===!!de)return;dulce(L,p[0]+d[1],p[1]+d[2],d[3],d[4],DUL[d[5]][0],DUL[d[5]][1],{so:[1,2,1]})})}
var D3={};
D3.ata=function(f,n,E,w){var G={gi:.1,gp:.34,ex:-4,br:1,lp:.93,la:-.25,co:[131,132,1.22],mI:{x:108,y:90,a:-.32,par:[.0,.0],mx:.9,my:.4,cj:[5,4,0,0],ab:1.35},mD:{x:161,y:86,a:.36,mx:-.3,my:.5,cj:[0,-5,0,-4],ab:1.1},fd:{x1:140,y1:186,r1:74,h:17,on:7,ti:-.12,ph:2.2,l:12}},
  Z={gi:-.3,gp:-.25,ex:-14,br:0,lp:.86,la:.2,co:[132,130,.7],mI:{x:127,y:98,a:-.02,par:[1,1],cj:[-2,-1,0,0],ab:.4},mD:{x:138,y:95,a:.04,par:[.8,.8],ab:.3},fd:{x1:128,y1:200,r1:36,h:9,on:3,ph:-1}};
 var g=dif(G,E),a=dif(Z,E);E=suma(E,claves(f,[[0,mezcla({},a,.35)],[2,a,"o"],[3,mezcla(a,g,.5),"i"],[5,g,"o"],[6,mezcla({},g,1.04)],[11,mezcla({},g,.06),"io"]]));E.mI.bo="sonrisa";E.mD.bo="grito";
 if(f>=3&&f<10){var u=cl((f-2)/3,0,1),k=mx(0,1-mx(0,f-6)/4),z=mx(0,f-5)*.4;E.dl=[];
  var A1={x:131,y:140,r0:16,r1:119,a1:.02-z,v:.86,w:15*k,u:u,ky:.56,d:[[.55,-2,-9,1.1,.4,2],[.66,-4,9,1.2,2,3],[.76,2,-13,1.4,.5,0],[.86,0,14,1.5,1.1,6],[.95,0,-15,1.8,.3,4]]},A2={x:131,y:140,r0:16,r1:119,a1:.1+PI-z,v:.8,w:12*k,u:u,ky:.72,d:[[.3,2,8,1,.6,8],[.42,0,-8,1.1,1,5],[.9,-3,12,1.3,2.2,2]]};
  E.antes=function(L){if(f<8)destello(L,131,124,106*k,72*k,13,7,CO3);galaxia(L,A2,1);galaxia(L,A1,1)};
  E.despues=function(L){galaxia(L,A2,0);galaxia(L,A1,0);corazon(L,E.co[0],E.co[1],E.co[2],.04,1)}}
 E.fa=null;E.px=null;return E};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(st==="idle"?w:0),K=D3[st];if(typeof K==="function")return K(f,n,E,w);return E}
/* ═════════ REGISTRO ═════════ */
function fin(L){return L.junta([OJP,OJG,BOC,NEO,CEN],2).sal()}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,dash:16,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.pinatota={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[136,98],nf:{idle:12,ata:12},cps:CPS,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[152,92],nf:{idle:12,ata:12},cps:CPS,u:30,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[134,88],nf:{idle:12,ata:12},cps:CPS,u:30,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}
]};
/*DEV*/
})();
