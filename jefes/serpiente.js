/* LA SERPIENTE DE DATOS · jefa de la zona 12 (pirámide). Tres fases: Baja la escalinata (zigzag que baja, cabeza enorme al frente y penacho en baraja),
   La cámara de glifos (hecha nudo alrededor de discos de piedra que flotan), El quinto sol (enroscada en un aro solar, plumas en llamas).
   El primer código de la ciudad: antigua, solemne, paciente. Motor de rampas de los otros jefes. El cuerpo es una sola espina con hondura: se pinta con su
   propio mapa de profundidad, así los cruces, el nudo y las sombras salen solos. Se dibuja viendo a la derecha. */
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
/*<PAL>*/
/* ═════════ 02 · PALETA ═════════ 0 es la línea del material; la sombra se va a violeta-azul, la luz a amarillo */
var JAD=["#06141f","#0b2f3e","#12525a","#1f8078","#4cb286","#b6e59c"],   /* jade: fase 1 */
 IND=["#0a0722","#1b1650","#2f2b86","#4d4cba","#7f86e2","#ccd4ff"],      /* índigo: fase 2 */
 NOC=["#0c0a18","#18222f","#1e4247","#2c6c5c","#68a266","#efd98a"],      /* jade de noche junto al sol: fase 3 */
 QUE=["#071c1e","#0f4438","#1c7440","#4aa63e","#a6d850"],                /* verde quetzal */
 TUR=["#08203a","#0f4a74","#1583a2","#36c2c4","#a9f2da"],                /* turquesa */
 MAG=["#2a0830","#671052","#b01f6c","#ea4c88","#ffabb8"],                /* magenta */
 VIO=["#1a0a3a","#401a78","#7434b4","#b46ae0","#ecbcff"],                /* violeta */
 ORO=["#32131c","#783a1c","#c07a24","#eeb63e","#fff0a2"],                /* oro */
 ARE=["#2a1828","#664038","#a67446","#d8ac6a","#f4dfa4"],                /* panza */
 LIL=["#1c1238","#4c3a74","#8468a8","#bca4d2","#eee0f6"],                /* panza de la fase 2 */
 OBS=["#07050e","#171230","#33285a","#6a5a9e","#cabcf4"],                /* obsidiana */
 AMB=["#1c0a10","#7c2e14","#da761a","#ffb62e","#ffe47e","#fffce4"],      /* ojo de ámbar */
 BOC=["#160412","#3a0c30","#742040","#b64852","#ea8c74"],                /* fauces */
 MAF=["#372a46","#867688","#cbbca6","#f4ead0","#fffdf0"],                /* marfil */
 LUZ=["#0b3a4e","#0f8f98","#35e6c8","#a8ffe0","#ffffff"],                /* dato prendido */
 PIE=["#110b1b","#2b2237","#4b3f50","#756571","#a8958f"],                /* piedra */
 BRO=["#22101c","#582628","#94482a","#c87e34","#eebc50"],                /* aro del sol */
 FUE=["#3a0a18","#8e1c1c","#de4c14","#ff901e","#ffd04a","#fff6c2"],      /* pluma en llamas */
 AGU=LUZ,ROS=JAD,AMA=ORO,CEN=LUZ,BLA=MAF;
/* piel de cada fase: J escama, P panza, L luz de los signos, B placa del signo */
var PI1={J:JAD,P:ARE,L:LUZ,B:OBS,O:ORO},PI2={J:IND,P:LIL,L:LUZ,B:OBS,O:MAG},PI3={J:NOC,P:ORO,L:FUE,B:OBS,O:ORO};
/*</PAL>*/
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
/*<MIO>*/
/* ═════════ 04 · SIGNOS ═════════ inventados: caminos de circuito con sus nodos. No quieren decir nada en ningún idioma de verdad */
var SIG=[["..###..",".#...#.","#..#..#","#.#.#.#","#.#...#","..#..#.","...##.."],["#.###.#","#.#.#.#","..#.#..","###.###","..#.#..","#.#.#.#","#.###.#"],["...#...","..#.#..",".#...#.","#..#..#",".#...#.","..#.#..","#..#..#"],
 ["####...","#..#.#.","#..#...","####.##","...#..#",".#.#..#","...####"],["#.....#",".#.#.#.","...#...",".#####.","...#...",".#.#.#.","#.....#"],[".#####.","#.....#","#.#.#.#","#.....#",".##.##.","...#...",".#...#."],["##...##","#..#..#","...#...",".##.##.","...#...","#..#..#","##...##"]];
/* t: tono de la rampa R; c=1 le pone un núcleo más claro */
function signo(L,x,y,i,R,t,op){var S=SIG[md(i,SIG.length)];x=rd(x)-3;y=rd(y)-3;for(var j=0;j<7;j++)for(var k=0;k<7;k++)if(S[j][k]==="#")L.pt(x+k,y+j,R,t,op)}
/* signo grande de 2 en 2 */
function signoG(L,x,y,i,R,t,op){var S=SIG[md(i,SIG.length)];x=rd(x)-7;y=rd(y)-7;for(var j=0;j<7;j++)for(var k=0;k<7;k++)if(S[j][k]==="#")for(var a=0;a<4;a++)L.pt(x+k*2+(a&1),y+j*2+(a>>1),R,t,op)}
/* ═════════ 05 · CUERPO ═════════ espina S=[x,y,z,r,…] en pantalla (z hacia quien mira), de la cabeza a la cola. Se pinta con mapa de hondura.
   o: P piel · dor(x,y,z,tx,ty,i)→hacia dónde mira el lomo · lu(s)→0..1 luz del signo · de,ha tramo en radios · so,li,g · fa corre las escamas */
function espinaZ(S,o){o=o||{};var q=sp(S,4,0,o.D||12),n=q.length/4,T=[0],Tx=[],Ty=[],Ro=[],i,b=[1e9,1e9,-1e9,-1e9],W=264,H=232;
 for(i=0;i<n;i++){var a=mx(0,i-1),c=mn(n-1,i+1),dx=q[c*4]-q[a*4],dy=q[c*4+1]-q[a*4+1],dz=q[c*4+2]-q[a*4+2],l=Math.hypot(dx,dy)||1e-3,L3=Math.hypot(dx,dy,dz)||1e-3;q[i*4+3]=mx(.6,q[i*4+3]);
  if(i)T.push(T[i-1]+Math.hypot(q[i*4]-q[i*4-4],q[i*4+1]-q[i*4-3],q[i*4+2]-q[i*4-2])/q[i*4+3]);Tx.push(dx/l);Ty.push(dy/l);
  var D=o.dor?o.dor(q[i*4],q[i*4+1],q[i*4+2],dx/l,dy/l,T[i]):[0,-.8,.6],nx=-dy/l,ny=dx/l,vx=-dx/l*dz/L3,vy=-dy/l*dz/L3,vz=l/L3,A1=D[0]*nx+D[1]*ny,B1=D[0]*vx+D[1]*vy+D[2]*vz,th=at(A1,B1+.001);if(i){while(th-Ro[i-1]>PI)th-=TAU;while(th-Ro[i-1]<-PI)th+=TAU}Ro.push(th);
  var r=q[i*4+3];b=[mn(b[0],q[i*4]-r),mn(b[1],q[i*4+1]-r),mx(b[2],q[i*4]+r),mx(b[3],q[i*4+1]+r)]}
 var Zb=new Float32Array(W*H).fill(-1e9),Ta=new Float32Array(W*H),Wa=new Float32Array(W*H),Th=new Float32Array(W*H),Ra=new Float32Array(W*H),Nx=new Float32Array(W*H),Ny=new Float32Array(W*H),Kk=new Float32Array(W*H);
 for(i=0;i<n-1;i++){var x1=q[i*4],y1=q[i*4+1],z1=q[i*4+2],r1=q[i*4+3],X=q[i*4+4]-x1,Y=q[i*4+5]-y1,Z_=q[i*4+6]-z1,R=q[i*4+7]-r1,l2=X*X+Y*Y||1e-4,M=mx(r1,r1+R),lq=sq(l2),
   x0=mx(0,fl(mn(x1,x1+X)-M)),x9=mn(W-1,Math.ceil(mx(x1,x1+X)+M)),y0=mx(0,fl(mn(y1,y1+Y)-M)),y9=mn(H-1,Math.ceil(mx(y1,y1+Y)+M));
  for(var y=y0;y<=y9;y++)for(var x=x0;x<=x9;x++){var px=x+.5-x1,py=y+.5-y1,t=(px*X+py*Y)/l2;t=t<0?0:t>1?1:t;var ex=px-X*t,ey=py-Y*t,r=r1+R*t,k=(ex*ex+ey*ey)/(r*r);if(k>1)continue;var z=z1+Z_*t+r*sq(1-k),j=y*W+x;var ve_=T[i]+(T[i+1]-T[i])*t;if(ab(ve_-Ta[j])<1.7&&Zb[j]>-1e8){if(k>=Kk[j])continue}else if(z<=Zb[j])continue;Kk[j]=k;var w=(ex*-Y+ey*X)/lq/r;w=w<-1?-1:w>1?1:w;Zb[j]=z;Ta[j]=T[i]+(T[i+1]-T[i])*t;Wa[j]=w;Th[j]=Math.asin(w)-(Ro[i]+(Ro[i+1]-Ro[i])*t);Ra[j]=r;Nx[j]=ex/r;Ny[j]=ey/r}}
 var E={q:q,n:n,T:T,L:T[n-1],Z:Zb,Ta:Ta,Th:Th,Ra:Ra,Wa:Wa,Nx:Nx,Ny:Ny,bb:b,Ro:Ro,Tx:Tx,Ty:Ty,W:W,H:H};
 /* en(s en radios, ángulo desde el lomo) → [x,y,z,r,frente 0..1, tx,ty] */
 E.en=function(s,an){var a=0,c=n-1;s=cl(s,0,T[n-1]);while(c-a>1){var m=(a+c)>>1;if(T[m]<=s)a=m;else c=m}var t=(s-T[a])/((T[a+1]-T[a])||1),g=function(k){return mz(q[a*4+k],q[a*4+4+k],t)},r=g(3),tx=mz(Tx[a],Tx[a+1],t),ty=mz(Ty[a],Ty[a+1],t),ro=mz(Ro[a],Ro[a+1],t)+(an||0),w=sin(ro),l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;return[g(0)-ty*r*w,g(1)+tx*r*w,g(2)+r*cos(ro),r,cos(ro),tx,ty]};
 E.ve=function(p){var i=fl(p[1])*W+fl(p[0]);return p[4]>.1&&p[0]>=0&&p[1]>=0&&p[0]<W&&p[1]<H&&Zb[i]<p[2]+p[3]*.35};return E}
var PASO=2.6;/* cada cuántos radios va un signo */
function cuerpoZ(L,E,o){o=o||{};var P=o.P||PI1,J=P.J,W=E.W,de=o.de==null?-1:o.de,ha=o.ha==null?1e9:o.ha,fa=o.fa||0,g=o.g||++L.n,b=o.b||0,lu=o.lu||function(){return 0};
 function ix(x,y){return fl(y)*W+fl(x)}
 var id=L.f(function(x,y){var i=ix(x,y);return E.Z[i]>-1e8&&E.Ta[i]>=de&&E.Ta[i]<=ha&&(!o.cl||o.cl(x,y,i))},E.bb,J,3,{g:g,li:0,so:o.so,sb:o.sb,nl:o.nl,lr:J});
 /* segunda pasada sobre lo que sí quedó: material, luz, líneas y sombra propia */
 var x0=mx(0,fl(E.bb[0])),x1=mn(W-1,Math.ceil(E.bb[2])),y0=mx(0,fl(E.bb[1])),y1=mn(E.H-1,Math.ceil(E.bb[3])),st=[];
 for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var i=y*W+x;if(L.l[i]!==g||E.Z[i]<-1e8||E.Ta[i]<de||E.Ta[i]>ha)continue;var ta=E.Ta[i],s=ta-fa,th=ab(E.Th[i]),r=E.Ra[i],li=-.55*E.Nx[i]-.76*E.Ny[i]+b,t=li>.6?4:li>-.2?3:li>-.7?2:1,R=J,z=E.Z[i],k,lin_=0;
  /* sombra de la vuelta de arriba */
  if(li>-.7)for(k=1;k<4;k++){var j=i-k*2*W-k*2;if(j>0&&E.Z[j]>z+7&&ab(E.Ta[j]-ta)>1.6){t=mx(1,t-1);break}}
  while(th>PI)th=ab(th-TAU);
  if(th>1.86){/* panza: placas anchas */R=P.P;var pb=PASO/4,f=md(s,pb)/pb;if(r>5&&f*pb*r<1.1)t=mx(1,t-1)}
  else if(th>1.86-mx(.1,2/r)&&r>6){/* costura: por aquí corre el dato */R=P.O;t=mn(4,t);if(o.co){var u=md(s*.22-o.co,1);if(u<.16){R=P.L;t=u<.05?3:2}}}
  else{var w_=ab(E.Wa[i]);
   if(r>8){/* escamas en hileras: rombos grandes con la orilla de la cola en sombra; junto al borde no caben y se dejan planas */var p=o.p||PASO/3,e=(s+E.Th[i])/p,f=(s-E.Th[i])/p,a=md(e,1),c=md(f,1),lw=1.5/(p*r);if(w_<.86&&li>-.72&&(a>1-lw||c>1-lw))t=mx(1,t-1);else if(li>.05&&li<.62&&w_<.8&&a<.7&&c<.7&&md(fl(e)+2*fl(f),9)%4===0)t=4}
   else if(r>4){if(md(s,1.1)<.4)t=mx(1,t-1)}}
  /* línea: donde otra vuelta la tapa */
  var N=[-1,1,-W,W];for(k=0;k<4;k++){j=i+N[k];if(E.Z[j]>z+2.4&&ab(E.Ta[j]-ta)>2.1){R=J;t=0;lin_=1;break}}
  st.push(i,R,t)}
 for(k=0;k<st.length;k+=3){L.r[st[k]]=st[k+1];L.t[st[k]]=cl(st[k+2],0,st[k+1].length-1)}
 /* signos: placa de piedra negra con marco de oro y su sello derecho, pixel por pixel, donde el lomo mira hacia acá */
 var m=fl(E.L/PASO);for(k=1;k<=m;k++){s=k*PASO+fa;if(s<de+.5||s>ha-.5||s>E.L-3||s<1)continue;var c=E.en(s,0);if(c[3]<8||c[4]<.42||!E.ve(c)||!E.ve(E.en(s+.6,0))||!E.ve(E.en(s-.6,0)))continue;var v=lu(s,k),q=c[3]<11?.8:1,p=[],p2=[],hw=.62*q,ht=.6*q;[[-1,-.45],[-.45,-1],[.45,-1],[1,-.45],[1,.45],[.45,1],[-.45,1],[-1,.45]].forEach(function(z){var a=E.en(s+z[0]*hw,z[1]*ht);p.push(a[0],a[1]);if(Math.hypot(a[0]-c[0],a[1]-c[1])>c[3]*.92)p.mal=1});if(p.mal)continue;
  L.poly(p,v>.66?P.L:P.B,v>.66?0:1,{en:g});L.ln(p.concat(p[0],p[1]),P.O,c[2]&&c[4]>.7?3:2,{en:g});if(c[3]>=11.5&&c[4]>.66)signo(L,c[0],c[1],k*3+1,v>.66?P.L:v>.3?P.L:J,v>.66?3:v>.3?1:3,{en:g});else L.ell(c[0],c[1],1.4,1.2,v>.3?P.L:J,v>.66?3:v>.3?2:3,{en:g})}
 return g}
/* ═════════ 06 · PLUMA ═════════ p camino [x,y,…] de la raíz a la punta · w medio ancho · R color. Media pluma en luz y media en sombra partidas por el raquis; las barbas se abren en
   cortes fijos (no resbalan). o.pt=[rampa,desde] punta · o.oj=rampa del ojo · o.fi 1 larga de quetzal, 2 corta · o.b luz */
var PV=[[0,.34,.12,.5,.36,.84,.62,1,.82,.92,.94,.6,1,.12],[0,.42,.12,.62,.42,.66,.68,.72,.84,1,.94,.72,1,.1],[0,.5,.25,.9,.55,1,.8,.8,.94,.42,1,.1]];
function pl(L,p,w,R,o){o=o||{};var C=ruta(p,8),n=9,q=[],i,V=PV[o.fi||0],b=o.b||0,nb=o.nb||mx(3,rd(C.L/9)),se=o.se||0;for(i=0;i<=n;i++){var u=i/n,e=C.at(u);q.push(e[0],e[1],mx(.45,w*lut(V,u)))}
 var T=tubT(q,3),pt=o.pt;function co(A){var z=A.u*nb-ab(A.w)*.55+(A.w>0?.43:0)+se*.37;return A.u>.2&&A.u<.94&&md(z,1)<.9/(C.L/nb)}
 function tn(A){var h=A.w*(sin(A.a)*.55-cos(A.a)*.8)<0?1:0,aw=ab(A.w);if(w>2.6&&aw*A.r<.62&&A.u<.9)return h?4:4;if(w>3.2&&aw>.42&&co(A))return 1;if(!h)return aw>.74?1:2;return aw>.82&&A.u>.2?2:3}
 var g=L.f(function(X,Y){if(!T.te(X,Y))return false;return!(w>3.2&&ab(A.w)>.72&&co(A))},T.bb,R,function(X,Y,A){return mx(0,tn(A)+b)},{li:0,so:o.so,g:o.g,cl:o.cl,sb:o.sb});
 if(pt)L.f(T.te,T.bb,pt[0],function(X,Y,A){var k=A.u-ab(A.w)*.1-pt[1];if(k<0)return null;return k<1.5/C.L?0:mx(0,tn(A)+b)},{en:g});
 if(pt&&pt[2])L.f(T.te,T.bb,pt[2],function(X,Y,A){var k=A.u-ab(A.w)*.1-pt[3];if(k<0||A.u-ab(A.w)*.1>pt[1])return null;return k<1.4/C.L?0:mx(0,tn(A)+b)},{en:g});
 if(o.oj&&w>3.4){var e=C.at(o.ou||.82),r=w*.62;L.poly([e[0]-e[2]*r*1.25,e[1]-e[3]*r*1.25,e[0]-e[3]*r,e[1]+e[2]*r,e[0]+e[2]*r*1.25,e[1]+e[3]*r*1.25,e[0]+e[3]*r,e[1]-e[2]*r],o.oj,0,{en:g});r*=.62;L.poly([e[0]-e[2]*r*1.25,e[1]-e[3]*r*1.25,e[0]-e[3]*r,e[1]+e[2]*r,e[0]+e[2]*r*1.25,e[1]+e[3]*r*1.25,e[0]+e[3]*r,e[1]-e[2]*r],o.oj,o.ob==null?3:o.ob,{en:g})}
 return g}
/* penacho: plumas en abanico alrededor de la nuca. Nacen con la cabeza de hoy y se doblan con la de hace un rato. c=[[ángulo° desde arriba, largo, ancho, rampa, opciones, onda],…]
   E.pe={ab apertura,ti echado atrás (rad),cae,al levanta °,l largo,vi viento} · o.ra=[rx,ry,y,z] óvalo de la nuca */
function penacho(L,C,H,c,o){o=o||{};var K=marcoCz(H(0).cz),ra=o.ra||[26,20,4,-22],n=6,lg=o.lg==null?2:o.lg;c.forEach(function(f,i){if(!f)return;var pts=[],j,M=[],pe0=H(0).pe;for(j=0;j<=n;j++)M.push(j?marcoCz(H(j/n*lg).cz):K);var pr=null;
  for(j=0;j<=n;j++){var u=j/n,E=H(u*lg),pe=E.pe,a=(f[0]*pe.ab+(o.gi||0)+(pe.al||0)*(f[0]<0?-1:1))*GR+sin((E.w||0)-u*2.3+(f[5]||i*.55))*.075*(pe.vi==null?1:pe.vi)*u,ti=(pe.ti||0)+(o.ti||0)+(o.cu==null?.35:o.cu)*u,l=f[1]*(pe.l||1)*(o.l||1),
    r0=[sin(f[0]*GR)*ra[0],cos(f[0]*GR)*ra[1]+ra[2],ra[3]],q;if(!j)q=r0;else{var d=l/n;q=[pr[0]+sin(a)*cos(ti)*d,pr[1]+cos(a)*cos(ti)*d,pr[2]-sin(ti)*d]}pr=q;var Q=M[j].w(q[0],q[1],q[2]);Q[1]-=(pe.cae||0)*u*u*l*.8;var s=C.pro(Q);pts.push(s[0],s[1])}
  if(o.lum){var z=pts.length,a9=at(pts[z-1]-pts[z-3],pts[z-2]-pts[z-4]),e9=H(0);lumbre(L,pts[z-2]-cos(a9)*4,pts[z-1]-sin(a9)*4,a9,o.lum*(1+.25*sin((e9.w||0)*2+i*2.1)),f[2]*.52,(e9.w||0)+i*1.9)}
  pl(L,pts,f[2]*(o.w||1),f[3],asi({se:i},f[4]||{}))})}
function marcoCz(c){return marco3(c.p,c.yw,c.pi,c.ro,c.k)}
/* crin: hileras de plumas cortas sobre el cuello, de la cola hacia la cabeza para que se encimen como tejas. o: de,ha (radios), n hileras, col[[rampa,punta],…] */
function crin(L,E,o){for(var k=o.n-1;k>=0;k--){var s=mz(o.de,o.ha,k/(o.n-1||1)),cc=o.col[k%o.col.length],m=o.m||[-1.15,1.15,-.6,.6,0],ln_=o.l*(1-.3*k/(o.n||1));m.forEach(function(an,i){var c=E.en(s+(ab(an)<.3?.12:0),an+(k%2?.18:0));if(c[4]<-.25)return;var r=c[3],a=at(c[6],c[5])+(sin(E.en(s,an)[4]?0:0)),w=((c[0]-E.en(s,0)[0])*-c[6]+(c[1]-E.en(s,0)[1])*c[5])/r,l=r*ln_*(.9+.2*hh(k,i,5)),b=a+w*.55*(o.ab||1)+sin((o.w||0)-k*.7+i)*.07*(o.vi||1);
   pl(L,[c[0],c[1],c[0]+cos(b)*l*.55,c[1]+sin(b)*l*.55,c[0]+cos(b+w*.2)*l,c[1]+sin(b+w*.2)*l+(o.cae||0)*l*.3],r*(o.an||.27),cc[0],{fi:2,pt:cc[1]?[cc[1],.68]:null,se:k*5+i,so:[1,2,1],b:o.b||0,nb:4,cl:o.cl})})}}
/* ═════════ 07 · CABEZA ═════════ cráneo de víbora vieja: ancho atrás, hocico corto, ceja que pesa. H={p,yw,pi,ro,k,ab boca,par[2] párpado,mx,my mirada,cj ceño,ga garganta con luz 0..1} */
var PLA=[[0,24,-26],[0,25,-4],[0,22,16],[0,17,34],[0,12,50],[13,23,-30],[14,24,-10],[11,20,26],[9,15,43],[10,8,57],[27,16,-28],[31,8,-12],[31,4,6],[27,2,20],[24,4,33],[19,5,44],[37,0,-26],[40,-5,-10],[36,-7,6],[30,-7,20],[24,-5,33],[18,-3,46],[10,0,58],[36,-14,-20],[34,-16,-2]];
function cabezaP(H,o){o=o||{};var M=marco3(mundoP(H.p),H.yw,H.pi,H.ro,H.k||1),a=H.ab||0,J=M.sub(0,-9,-24,0,-a,0),ga=H.ca||0,cj=H.cj||0;function q(z,p){p.zo=z;return p}
 var P=[q("c",EL(M,0,8,-16,32,20,28,{k:13})),q("c",EL(M,0,6,10,27,17,30,{k:14})),q("c",EL(M,0,3,38,19.5,13,22,{k:12})),q("c",EL(M,-26,-4,-10,17+ga*5,14+ga*4,24,{k:13})),q("c",EL(M,26,-4,-10,17+ga*5,14+ga*4,24,{k:13})),
  q("b",EL(M,0,-9-a*7,-8,23,8+a*15,17,{g:1,k:6})),
  q("j",EL(J,0,-7,6,27,8.5,26,{g:2,k:9})),q("j",EL(J,0,-6,34,20.5,7,27,{g:2,k:9})),q("j",EL(J,0,-9,-10,23+ga*6,11+ga*5,16,{g:2,k:9})),
  q("e",EL(M,-20.5,18-cj*1.5,14,8,5.4,19,{g:3,k:4})),q("e",EL(M,20.5,18-cj*1.5,14,8,5.4,19,{g:3,k:4}))];
 return{P:P,M:M,J:J,H:H}}
/* material de la cabeza por medidas propias: placas de jade, labios, paladar */
function matCabeza(K,PI_,cam){var M=K.M,J=K.J,JD=PI_.J,k=K.H.k||1,ga=K.H.ga||0,ce=(K.H.ab||0)<.13;return function(px,py,pz,N,R,tn,p){var z=p.zo;if(z==="b")return ce?[JD,1]:[BOC,tn>2&&ga<.3?1:mn(1,tn-1)];
  if(z==="e")return[PI_.E||TUR,mx(1,tn-1)];
  if(z==="c"){var l=M.l([px,py,pz]),ny=p3(N,M.Y);if(ce&&ny<-.62&&l[1]<2)return[PI_.P,1];if(ny<-.62&&l[1]<2&&l[2]>-22){var c=ab(md(l[2],9)-4.5);return[BOC,c<1&&l[2]<44?1:tn>2?3:2]}
   if(ny<-.08&&l[1]<0&&l[2]>-16){var f=md(l[2]+100,10)*k;return[PI_.P,f<1.1?mx(1,tn-2):mx(2,tn)]}
   var i,b1=1e9,b2=1e9,i1=0,i2=0,ax=ab(l[0]),x=l[0];for(i=0;i<PLA.length;i++){var q=PLA[i],d;d=(ax-q[0])*(ax-q[0])+(l[1]-q[1])*(l[1]-q[1])*1.1+(l[2]-q[2])*(l[2]-q[2])*.8;if(d<b1){b2=b1;i2=i1;b1=d;i1=i}else if(d<b2){b2=d;i2=i}}
   var e=(sq(b2)-sq(b1))*k;if(e<1.15)return[JD,mx(1,tn-(tn>2?1:1))];if(i1===4)return e<1.15?[JD,1]:[ORO,e<2.6&&tn===3?4:mx(1,mn(3,tn))];if(i1===3)return e<1.15?[JD,1]:[PI_.E||TUR,mx(1,mn(3,tn-1))];
   /* antifaz: franja de sombra del ojo a la quijada */if(ax>17&&l[2]<14&&ab(l[1]-(3+l[2]*.2))<4.6)return[JD,mn(2,mx(1,tn-1))];
   if(e<2.5&&tn===3&&p3(N,[-.5,.7,.5])>.62)return[JD,4];if(i1%4===1&&tn===3&&e>3.4)return[JD,3];if(i1%5===2&&tn===2&&e>2)return[JD,2];return[JD,tn]}
  l=J.l([px,py,pz]);ny=p3(N,J.Y);if(ny>.55&&l[1]>-9){return[BOC,ab(l[0])<4&&l[2]>-4?1:tn>2?3:2]}
  if(ny>-.12&&l[2]>-12){f=md(l[2]+100,10)*k;return[PI_.P,f<1.1?mx(1,tn-2):mx(2,tn)]}
  if(ny<-.55||ab(l[0])<9){f=md(l[2]+100,9)*k;return[PI_.P,f<1.1?mx(1,tn-1):mx(1,tn-(tn>3?0:0))]}
  var u=(l[2]+l[1]*.8)/9,v=(l[2]-l[1]*.8)/9;return[JD,(md(u,1)*9*k<1.2||md(v,1)*9*k<1.2)?mx(1,tn-1):tn]}}
/* colmillo o diente: hoja curva de la encía a la punta. R obsidiana o marfil */
function colmillo(L,a,b,c,r,R,ti){var T=[a[0],a[1],r,mz(a[0],b[0],.5),mz(a[1],b[1],.5),r*.94,b[0],b[1],r*.7,c[0],c[1],.4],g=L.tubo(T,R,function(X,Y,A){var h=-.8*A.nx-.3*A.ny;return R===OBS?(A.u<.12?2:h>.62?3:h>-.1?2:1):h>.1?4:h>-.5?3:2},{li:0,so:[2,2,1],lr:R===OBS?OBS:MAF});if(R===OBS){var t=tubT(T,5);L.f(t.te,t.bb,LUZ,function(X,Y,A){return A.u>.18&&A.u<.8&&A.w>.1&&A.w<.1+1.5/mx(1,A.r)&&!(A.u>.5&&A.u<.56)?(A.u<.5?2:1):null},{en:g});L.f(t.te,t.bb,OBS,function(X,Y,A){return A.u>.14&&A.u<.62&&A.w<-.3&&A.w>-.3-1.6/mx(1,A.r)?4:null},{en:g})}return g}
/* pinta los rasgos encima del bulto */
function rasgos(L,F,K,C,PI_,o){o=o||{};var M=K.M,J=K.J,H=K.H,g=F.g,k=(H.k||1)*C.pro(M.o)[3],a=H.ab||0,B0=K.P.filter(function(p){return p.zo==="c"}),BJ=K.P.filter(function(p){return p.zo==="j"}),O=M.w(0,0,0),OJ_=J.w(0,-7,10);
 function pr(p){var q=C.pro(p);return[q[0],q[1]]}
 function su(x,y,z){return sup(B0,M.w(0,y*.3,z*.8),M.d(x,y*.7,z*.2+.001))}
 function lab(s,z){/* orilla del labio de arriba */var w=lut([-14,40,0,41,14,35.5,28,28,40,22.5,50,18,57,10,60,0],z);return M.w(s*w*.93,-7.5-(z>30?(z-30)*.02:0),z)}
 function labJ(s,z){var w=lut([-10,30,10,27,30,22,46,17,57,9,60,0],z);return J.w(s*w*.95,-1.5,z)}
 var yw=H.yw+0,cer=yw>=0?-1:1;/* lado que queda de este lado */
 /* dientitos */
 if(a>.12)[-cer,cer].forEach(function(s){[2,13,23,33].forEach(function(z,i){var p=lab(s,z);if(!F.ve(p,16))return;var q=M.w(0,0,0),b=pr(p),c=pr(s3(p,M.d(-s*1.5,-7-i*.7,-2.5)));if(ab(b[1]-c[1])<2)return;colmillo(L,b,[mz(b[0],c[0],.55)-.6,mz(b[1],c[1],.55)],c,1.9*k,MAF)})});
 if(a>.3)[-cer,cer].forEach(function(s){[25,36,47].forEach(function(z,i){var p=labJ(s,z);if(!F.ve(p,9))return;var b=pr(p),c=pr(s3(p,J.d(-s,7+(i===3?2:0),1)));colmillo(L,b,[mz(b[0],c[0],.5),mz(b[1],c[1],.5)],c,1.6*k,MAF)})});
 if(o.lengua)o.lengua(pr,M,J,k,L);
 /* los dos grandes: uno se le rompió hace siglos y se puso otro de obsidiana */
 [-cer,cer].forEach(function(s){var ob=s===-1,l=(ob?25:20)*(o.co||1),p=lab(s,45),z=M.d(0,0,1),c=s3(s3(p,M.d(s*1.5,-l,0)),z,-6-a*3),m=s3(s3(p,M.d(s*1.8,-l*.5,0)),z,1);if(s!==cer&&mira(C,p,M.d(s,0,.6))<-.35)return;colmillo(L,pr(s3(p,M.d(0,2.5,0))),pr(m),pr(c),(ob?4.6:3.5)*k,ob?OBS:MAF)});
 /* narinas y fosetas */
 [-1,1].forEach(function(s){var p=sup(B0,M.w(0,3,40),M.d(s*.62,.3,1)),n=normal(B0,p);if(mira(C,p,n)<.12)return;var c=pr(p);L.ell(c[0],c[1],2.6*k,1.7*k,PI_.J,0,{en:g});L.ln([c[0]-2.4*k,c[1]-2*k,c[0]+.6*k,c[1]-2.8*k,c[0]+2.6*k,c[1]-1.6*k],PI_.J,5,{en:g})});
 /* orejera: rueda de oro con un dato prendido adentro */
 if(o.oreja!==0){var s=cer,c0=M.w(s*42,-5,-19),D=M.d(s,.1,.35),e1=u3(x3(M.Y,D)),e2=x3(D,e1),rr=9.6*(H.k||1);if(mira(C,c0,D)>.1){var ro=function(q){var z=[];for(var j=0;j<16;j++)z=z.concat(pr(s3(s3(c0,e1,cos(j/16*TAU)*rr*q),e2,sin(j/16*TAU)*rr*q)));return z},go=L.poly(ro(1.08),ORO,1,{li:0,so:[2,2,1]});L.poly(ro(1),ORO,3,{en:go});var cc=pr(c0);L.f(enP(ro(1)),cj(ro(1)),ORO,function(x,y){return x-cc[0]+y-cc[1]>3*k?2:x-cc[0]+y-cc[1]<-7*k?4:3},{en:go});L.poly(ro(.66),PI_.B,0,{en:go});L.poly(ro(.5),PI_.L,o.fr>.5?2:1,{en:go});L.poly(ro(.24),PI_.L,o.fr>.5?4:2,{en:go})}}
 [-1,1].forEach(function(s){ojoS(L,F,K,C,PI_,s,k,B0)});
 /* signo de la frente: el primero que se escribió */
 var pf=sup(B0,M.w(0,4,16),M.d(0,1,.12)),nf=normal(B0,pf),vf=mira(C,pf,nf);if(vf>.2){var e1=M.d(1,0,0),e2=M.d(0,.12,-1),r=8.6,pp=[],pq=[],rb=[[0,-1.3],[1,-.45],[.86,.7],[0,1.25],[-.86,.7],[-1,-.45]];rb.forEach(function(t){var A1=pr(s3(s3(pf,e1,t[0]*r*(H.k||1)),e2,t[1]*r*(H.k||1))),A2=pr(s3(s3(pf,e1,t[0]*r*.72*(H.k||1)),e2,t[1]*r*.72*(H.k||1)));pp.push(A1[0],A1[1]);pq.push(A2[0],A2[1])});
  L.poly(pp,ORO,3,{en:g});L.ln(pp.concat(pp[0],pp[1]),PI_.J,0,{en:g});var lv=o.fr==null?1:o.fr;L.poly(pq,lv>.5?PI_.L:PI_.B,lv>.5?2:1,{en:g});var c=pr(pf);if(lv>.5)L.poly(pq.map(function(v,i){return mz(v,i%2?c[1]:c[0],.5)}),PI_.L,lv>1.2?4:3,{en:g});else L.ell(c[0],c[1],1.6*k,1.2*k,PI_.L,1,{en:g})}
 return{pr:pr,k:k,lab:lab,labJ:labJ,cer:cer}}
/* ojo de ámbar: almendra bajo la ceja. par 0 abierto … 1 cerrado */
function ojoS(L,F,K,C,PI_,s,k,B0){var M=K.M,H=K.H,g=F.g,i=s<0?0:1,kk=H.k||1,p=sup(B0,M.w(0,4,14),M.d(s*1,.18,.3)),D=u3(m3(normal(B0,p),M.d(s*.55,.1,.8),.35)),f=mira(C,p,D);if(f<.27)return;
 var e2=M.Y,e1=u3(x3(e2,D));e2=x3(D,e1);if(p3(e1,M.Z)<0)e1=[-e1[0],-e1[1],-e1[2]];/* e1 hacia el hocico */
 var r=11.6*kk;function P(a,b){var q=C.pro(s3(s3(s3(p,D,1.5*kk),e1,a*r),e2,b*r*.86));return[q[0],q[1]]}
 function fo(a){var o=[];a.forEach(function(q){var z=P(q[0],q[1]);o.push(z[0],z[1])});return o}
 var par=H.par?H.par[i]:.2,cj=H.cj||0,AL=[[1.12,-.3],[.72,.38],[.1,.72],[-.6,.6],[-1.08,.1],[-.72,-.52],[0,-.82],[.7,-.68]],AB=sp([].concat.apply([],AL.map(function(q){return q})),2,1,4),al=[],j;for(j=0;j<AB.length;j+=2)al.push([AB[j],AB[j+1]]);
 L.poly(fo(al.map(function(q){return[q[0]*1.2,q[1]*1.24]})),PI_.J,0,{en:g});
 if(par>.93){L.poly(fo(al),PI_.J,3,{en:g});L.ln(fo([[-.95,.0],[-.4,-.32],[.3,-.42],[1.05,-.3]]),PI_.J,0,{en:g,sp:1,g:2});return}
 var o_=fo(al),te=enP(o_),bb=cj_(o_);function cj_(p){return cj2(p)}
 L.poly(o_,AMB,2,{en:g});var mx_=(H.mx||0)*.3*(e1[0]>0?1:-1),my_=(H.my||0)*.22;
 function disco(cx,cy,rx,ry,R,t){var d=[];for(var j=0;j<18;j++)d.push([cx+cos(j/18*TAU)*rx,cy+sin(j/18*TAU)*ry]);var q=enP(fo(d));L.f(function(x,y){return te(x,y)&&q(x,y)},bb,R,t,{en:g})}
 disco(mx_*.6,my_-.06,.78,.74,AMB,3);disco(mx_*.7,my_-.2,.58,.46,AMB,4);disco(mx_,my_-.02,.17+(H.pu||0)*.16,.66,AMB,0);
 var h=P(mx_-.34,my_+.3);L.ell(h[0],h[1],1.5*k,1.4*k,AMB,5,{en:g});h=P(mx_+.36,my_-.34);L.pt(h[0],h[1],AMB,5,{en:g});
 /* párpado de arriba: pesa más del lado del hocico cuando frunce */
 var y0=.86-par*1.6,A1=[],n=8;for(j=0;j<=n;j++){var x=-1.25+2.5*j/n;A1.push([x,y0-(x*.34)*(.3+cj)+(1-x*x)*.1])}
 var top=A1.concat([[1.3,1.3],[-1.3,1.3]]),tt=enP(fo(top)),tz=enP(fo(al.map(function(q){return[q[0]*1.08,q[1]*1.1]})));L.f(function(x,y){return tz(x,y)&&tt(x,y)},bb,PI_.J,function(x,y){return 3},{en:g});
 var l1=fo(A1),l2=[];for(j=0;j<l1.length;j+=2)if(tz(l1[j],l1[j+1]))l2.push(l1[j],l1[j+1]);if(l2.length>3){L.ln(l2,PI_.J,0,{en:g});L.ln(l2.map(function(v,j){return j%2?v+1:v}),AMB,0,{en:g})}
 if(H.fe){var y1=-.95+H.fe*.8,B1=[];for(j=0;j<=n;j++){x=-1.25+2.5*j/n;B1.push([x,y1+(1-x*x)*.16])}var tb=enP(fo(B1.concat([[1.3,-1.4],[-1.3,-1.4]])));L.f(function(x,y){return tz(x,y)&&tb(x,y)},bb,PI_.J,3,{en:g});var l3=fo(B1),l4=[];for(j=0;j<l3.length;j+=2)if(tz(l3[j],l3[j+1]))l4.push(l3[j],l3[j+1]);if(l4.length>3)L.ln(l4,PI_.J,1,{en:g})}}
function cj2(p){return cj(p)}
/* cabeza completa */
function cabeza(L,C,H,PI_,o){o=o||{};var K=cabezaP(H,{}),F=bulto(L,C,K.P,{R:PI_.J,kg:1.2,so:o.so||[-3,5,1],fin:matCabeza(K,PI_),c4:.9,li:0,lr:PI_.J,g:o.g,luz:o.luz});var G=rasgos(L,F,K,C,PI_,o);G.K=K;G.F=F;return G}
/* lengua de cable: dos hilos trenzados que salen de la boca y rematan en dos clavijas de oro. q=[x,y,…] camino; r grueso */
function cable(L,q,r,w,u0){if(q.length<4)return;var T=[],C=ruta(q,8),i,W=L.w;for(i=0;i<=10;i++){var e=C.at(i/10);T.push(e[0],e[1],r*(1-.2*i/10))}var t=tubT(T,4),g=L.f(function(x,y){if(!t.te(x,y))return false;if(A.u>(u0||0))return true;var j=fl(y+L.oy)*W+fl(x+L.ox);return L.r[j]===BOC},t.bb,MAG,function(x,y,A){var z=md(A.s*.5+A.w*1.1,4);return z<1.1?1:A.w*(sin(A.a)*.55-cos(A.a)*.8)<0?3:2},{li:0,so:[1,3,1]});
 var e=C.at(1),a=at(e[3],e[2]);[-.55,.5].forEach(function(d,i){var b=a+d,c=b-d*.9+(w||0)*.3,x=e[0]+cos(b)*r*2.6,y=e[1]+sin(b)*r*2.6,X=x+cos(c)*r*2.4,Y=y+sin(c)*r*2.4;L.tubo([e[0],e[1],r*.62,x,y,r*.55],MAG,2,{li:0});L.tubo([x,y,r*.95,X,Y,r*.8],ORO,function(x,y,A){return A.w*(sin(A.a)*.55-cos(A.a)*.8)<0?4:3},{li:0});L.ln([X,Y,X+cos(c)*r*1.3,Y+sin(c)*r*1.3],MAF,3,{g:2})});return g}
/* onda en el piso: aro acostado que se abre y se rompe. k 0..1 */
function aro(L,x,y,rx,k,R,g){var q=rx*k,ry=q*.17;if(q<4)return;L.f(function(X,Y){var a=(X-x)/q,b=(Y-y)/ry,d=sq(a*a+b*b),t=(g||2.4)*(1.15-k);return ab(d-1)<t/q*1.2+t/ry*.34*ab(b)&&hh(fl(at(b,a)*4),fl(q/16),3)>.2*k*1.6},[mx(3,x-q-4),y-ry-3,mn(260,x+q+4),mn(228,y+ry+3)],R||AGU,k<.6?3:2,{fx:1,li:-1})}
/* ═════════ 08 · ESQUELETO Y TIEMPO ═════════ una sola cámara; la cabeza se pone en pixeles de pantalla [x,y,z] y de ahí se pasa al mundo */
var CAM=camara(110,400,0,400,214);
function mundoP(p){var s=CAM.D/(400-p[2]);return[(p[0]-132)/s,110-(p[1]-CAM.hy)/s,p[2]]}
function marcoCz(c){return marco3(mundoP(c.p),c.yw,c.pi,c.ro,c.k)}
var CIC={idle:1,run:1,tired:1};
function hist(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,mn(i,n-1),n))}var H=function(k){var x=f-(k||0),i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)};
 H.re=function(get,k,c){var S=[],i,cy=CIC[st],a=cy?-n*2:-7,x,v=0,j;for(i=a;i<=f;i++)S.push(get(g(i)));x=S[0];for(i=1;i<S.length;i++)for(j=1;j<=6;j++){var t=S[i-1]+(S[i]-S[i-1])*j/6;v+=((k||.5)*(t-x)-(c||.5)*v)/6;x+=v/6}return x-S[S.length-1]};H.f=f;H.st=st;return H}
/* espina con retraso: cada punto lee la pose de hace un rato, más tarde cuanto más cerca de la cola. El primero sale de la nuca */
function espinaH(H,lg,nuca){var E=H(0),K=marcoCz(E.cz),n=E.co.length/4,S=[],i,a=nuca||[0,-7,-24,26];var q=CAM.pro(K.w(a[0],a[1],a[2]));S.push(q[0],q[1],E.cz.p[2]+a[2]*1.2,a[3]*(E.cz.k||1));for(i=0;i<n;i++){var e=H((i+.6)*(lg==null?.35:lg)).co;S.push(e[i*4],e[i*4+1],e[i*4+2],e[i*4+3])}return S}
/* ola de luz por los signos: lu={m prendido parejo 0..1, a fuerza de la ola, w fase, n cuántos por ola} */
function luzS(l){return function(s){var v=l.m||0,u=md((l.w||0)-s*(l.n==null?.045:l.n),1);if(l.a)v=mx(v,l.a*(u<.3?1:u<.42?.5:0));if(l.h!=null)v=s<l.h?1:v;return v}}
/* ═════════ 09 · FASE 1 · BAJA LA ESCALINATA ═════════ */
var ABA1=[],ABB1=[],ABC1=[];/* baraja: tres manos de cartas, de atrás para adelante */
(function(){var i;for(i=0;i<9;i++){var u=i/8*2-1;ABA1.push([u*78+6,92-u*u*20,11.4,i%2?TUR:QUE,i%2?{pt:[QUE,.66],oj:ORO}:{pt:[TUR,.64],oj:MAG}])}for(i=0;i<8;i++){u=i/7*2-1;ABB1.push([u*82+4,57-u*u*12,9.6,MAG,{pt:[ORO,.74],fi:2}])}for(i=0;i<7;i++){u=i/6*2-1;ABC1.push([u*84,33-u*u*6,7,i%2?TUR:ORO,{fi:2}])}})();
function base1(w){var b=sin(w),c=sin(w-.9);return{w:w,cz:{p:[183+c*.8,156+b*1.6,60],yw:.52,pi:-.1+c*.014,ro:.06+sin(w-1.5)*.012,k:1.16,ab:.42+b*.03,par:[.34,.3],fe:.1,mx:.3,my:-.1,cj:.12,pu:0},
 co:[124,196,14,22, 74,204,16,21, 32,190,6,19, 62,160,-12,17.6, 106,138,-26,16, 64,117,-40,14.4, 34,103,-50,13, 68,82,-58,11.6, 104,62,-66,10.2, 72,46,-74,8.8, 48,38,-80,7.4, 68,27,-86,5.8, 92,27,-90,4.4],
 pe:{ab:1,ti:0,cae:0,al:0,l:1,vi:1},le:[0,0,0],lu:{m:0,a:1,w:w/TAU,n:.045},fr:1}}
var D1={},D2={},D3={};function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
function colaP(L,E,k,o){/* abanico de la cola */var c=E.en(E.L,0),a=at(c[6],c[5]);o=o||{};(o.f||[[-.85,24,5,QUE],[.85,24,5,QUE],[-.45,31,5.6,MAG],[.45,31,5.6,MAG],[0,38,6.4,TUR]]).forEach(function(q,i){var b=a+q[0]*(o.ab||1)+sin((o.w||0)-i*.7)*.08,l=q[1]*k,bb=b+(o.cu||0);pl(L,[c[0],c[1],c[0]+cos(b)*l*.5,c[1]+sin(b)*l*.5,c[0]+cos(b)*l*.5+cos(bb)*l*.5,c[1]+sin(b)*l*.5+sin(bb)*l*.5],q[2]*k,q[3],{pt:[ORO,.72],se:i})});L.ell(c[0],c[1],4*k,4*k,ORO,function(x,y,A){return A.nx+A.ny<0?4:2},{li:0})}
function dorA(x,y,z,tx,ty){return[0,-.72,.7]}
function cuerpo1(L,E,H,f){var S=espinaH(H,E.lg),B=espinaZ(S,{dor:dorA}),lu=luzS(E.lu),PI_=PI1,op={P:PI_,lu:lu,co:E.lu.w,fa:E.fa||0};if(E.antes)E.antes(L,E,B,H);if(E.solo){losas1(L,E);return}
 losas1(L,E);
 if(!E.colaF)colaP(L,B,E.ck||1,{w:E.w,ab:E.ca||1});
 var tc=E.colaF?B.L*(E.tc||.5):1e9,g1=cuerpoZ(L,B,asi(op,{de:5.2,ha:tc}));
 penacho(L,CAM,H,ABA1,{ti:.5,cu:.3,lg:E.plg});penacho(L,CAM,H,ABB1,{lg:E.plg,ti:.36,cu:.3,ra:[25,19,3,-20]});penacho(L,CAM,H,ABC1,{lg:E.plg,ti:.25,ra:[24,18,2,-18]});
 cuerpoZ(L,B,asi(op,{ha:5.2,so:[2,4,1],nl:[g1]}));
 crin(L,B,{de:.6,ha:1.5,n:2,l:1.25,an:.36,m:[-1.2,1.2,-.62,.62,0],col:[[QUE],[MAG]],w:E.w});
 var G=cabeza(L,CAM,E.cz,PI_,{fr:E.fr,lengua:lenguaE(E)});if(E.colaF){colaP(L,B,E.ck||1.2,{w:E.w,ab:1});cuerpoZ(L,B,asi(op,{de:tc,so:[3,6,1]}))}if(E.despues)E.despues(L,E,B,H,G)}
/* peldaño que flota: losa con canto de luz. x,y centro de la cara de arriba · w medio ancho */
function losa(L,x,y,w,i,ph){var h=w*.3,d=w*.24,g=L.poly([x-w+d,y-h*.5,x+w+d,y-h*.5,x+w-d,y+h*.5,x-w-d,y+h*.5],PIE,3,{}),y2=y+h*.5;L.poly([x-w-d,y2,x+w-d,y2,x+w-d-w*.1,y2+h*.9,x-w-d+w*.1,y2+h*.9],PIE,2,{g:g});L.poly([x+w-d,y2,x+w+d,y-h*.5,x+w+d-w*.1,y+h*.3,x+w-d-w*.1,y2+h*.9],PIE,1,{g:g});L.ln([x-w-d,y2,x+w-d,y2],PIE,4,{en:g});var u=md((ph||0)-i*.3,1);for(var k=0;k<3;k++){var X=x-w*.72-d*.4+k*w*.62;L.rec(rd(X),rd(y2+h*.3),rd(w*.34),2,LUZ,md(u*3-k,3)<1?2:1,{en:g})}}
function losas1(L,E){(E.es||[[44,205,30,0],[37,118,22,1],[52,44,16,2]]).forEach(function(q){losa(L,q[0],q[1],q[2],q[3],E.lu.w)})}
function lenguaE(E){return function(pr,M,J,k,L){var q=E.le;if(!q||q[0]<.08)return;var l=q[0],P=[pr(J.w(0,3,12)),pr(J.w(0,4,36)),pr(J.w(0,2.5,56))],e=P[2],a=at(P[2][1]-P[1][1],P[2][0]-P[1][0]),s=q[1],al=q[2]||0,p=[P[0][0],P[0][1],P[1][0],P[1][1],e[0],e[1]],i,x=e[0],y=e[1],n=4,di=Math.hypot(P[2][0]-P[0][0],P[2][1]-P[0][1]);for(i=1;i<=n;i++){a+=(.42-al*.62)*(i<3?1:-.7)+s*sin(i*1.5)*.55;x+=cos(a)*10*l*k;y+=sin(a)*10*l*k;x=cl(x,16+(n-i)*3,239-(n-i)*3);y=mn(y,214);p.push(x,y)}cable(L,p,3.1*k,s,di/(di+40*l*k)*.94)}}
/* ═════════ 09b · FASE 1 EN MOVIMIENTO ═════════ */
var AN1={cz:{p:[146,122,24],yw:.34,pi:.06,ro:-.12,ab:.04,par:[.5,.5],fe:.3,mx:.7,my:-.2,cj:.4},pe:{ab:.62,ti:.55,l:.92},
  co:[112,172,22,23, 74,204,24,22, 36,196,10,20, 60,174,-8,18.6, 98,160,-22,17, 66,142,-36,15.4, 40,126,-48,13.6, 66,106,-56,12, 96,86,-64,10.4, 72,64,-72,9, 50,48,-80,7.4, 64,35,-86,5.8, 86,31,-90,4.4]},
 ME1={cz:{p:[186,132,60],yw:.5,pi:.2,ro:.0,ab:.98,par:[.1,.1],fe:0,mx:.4,my:-.3,cj:.5},pe:{ab:.8,ti:.75,l:1},
  co:[142,186,30,22, 98,200,18,20, 54,194,6,18, 88,168,-14,16.6, 130,146,-28,15, 96,124,-42,13.6, 66,108,-52,12.4, 100,88,-60,11, 132,70,-68,9.8, 106,50,-76,8.4, 84,36,-82,7, 104,31,-88,5.6, 128,34,-92,4.2]},
 GO1={cz:{p:[190,172,72],yw:.5,pi:-.22,ro:.12,ab:.03,par:[.8,.8],fe:.35,mx:.3,my:0,cj:.5,ca:.4},pe:{ab:1.1,ti:-.1,l:1.02},
  co:[146,202,20,22, 98,206,16,20.5, 50,200,6,18.6, 80,174,-14,17, 122,154,-28,15.4, 88,130,-42,14, 58,114,-52,12.6, 92,94,-60,11.2, 124,76,-68,10, 98,56,-76,8.6, 76,42,-82,7.2, 98,32,-88,5.8, 126,30,-92,4.4]};
/* reposo: el dato le corre por el cuerpo, la zeta se desliza, parpadea despacio y prueba el aire con la lengua */
D1.idle=function(f,n,E,w){var i,q=[0,0,0,.5,1,.7,.2,0,0,0,0,0][f],m=[.1,.15,.3,.4,.4,.35,.2,-.1,-.25,-.25,-.1,0][f];E.cz.par=E.cz.par.map(function(v){return mn(1,mx(v,q))});E.cz.mx=m;for(i=0;i<13;i++){E.co[i*4]+=sin(w-i*.55)*(i%2?-1:1)*(1+i*.22);E.co[i*4+1]+=cos(w-i*.55)*(.6+i*.12)}E.le=[[0,0,0,0,0,0,.35,.9,1,.95,.4,0][f],[0,0,0,0,0,0,0,.5,-.5,.6,-.2,0][f],[0,0,0,0,0,0,.2,.5,.8,.6,.2,0][f]];if(f>5&&f<11)E.cz.ab+=.06;return E};
/* ── avanza: repta; las escamas corren hacia la cabeza y los peldaños se van quedando atrás ── */
D1.run=function(f,n,E,w){var s=sin(w),c=cos(w),i;E.cz.p=[180+c*5,160+sin(w*2)*3,64];E.cz.yw=.5+s*.14;E.cz.ro=.05-s*.08;E.cz.pi=-.02;E.cz.ab=.24+ab(s)*.1;E.cz.par=[.22,.22];E.cz.mx=.6;E.pe={ab:.72,ti:.6,cae:0,al:0,l:.96,vi:1.7};for(i=0;i<13;i++){var a=w-i*.75;E.co[i*4]+=sin(a)*(7.5+i*.65);E.co[i*4+1]+=cos(a)*(i<2?1:4.5)}E.fa=-PASO*f/n;E.lg=.2;E.lu={m:.0,a:1,w:w/TAU*2,n:.09};
 var P=[[60,236,38],[44,205,30],[37,118,22],[52,44,16],[64,8,9]],u=f/n;E.es=[0,1,2,3].map(function(i){var a=P[i],b=P[i+1];return[mz(a[0],b[0],u),mn(209,mz(a[1],b[1],u)),mz(a[2],b[2],u)*(i===0?u:1),i]}).filter(function(q){return q[2]>5&&q[1]>14});
 E.despues=function(L){for(var i=0;i<4;i++){var u=md(-w/TAU+i*.25,1),x=30+u*180,y=214+(i%2)*6;L.rec(rd(x),y,rd(6+ab(sin(u*PI))*16),1,LUZ,i%2?2:1,{fx:1,sb:1})}};return E};
/* ── aviso: se encoge como resorte, cierra la baraja y se le prenden los signos hacia la cabeza ── */
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.7,AN1,"o"],[7,AN1]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.5):[0,0];E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1]+t[1]*.7,E.cz.p[2]];E.w=f<4?f*.4:v*TAU;E.lu={m:0,a:1,w:-(f<4?f*.12:v),n:-.08};E.fr=f<2?.4:f%2?1.4:1;if(f>3){E.cz.ab=.04+(f%2)*.05;E.pe.ab+=(f%2)*.05;for(var i=6;i<13;i++)E.co[i*4]+=sin(v*TAU*2-i*.6)*(i-5)*.8}
 E.despues=function(L,E,B,H,G){if(f<2)return;var c=CAM.pro(G.K.M.w(0,-4,40)),i;for(i=0;i<9;i++){var a=i/9*TAU+.3,u=1-md((f<4?f*.25:v)+i*.37,1),q=34+u*46,X=c[0]+cos(a)*q*1.15,Y=c[1]+sin(a)*q*.85;if(X<8||X>256||Y<8||Y>220)continue;L.rec(rd(X),rd(Y),u>.5?3:2,u>.5?3:2,LUZ,u>.6?2:3,{fx:1})}var e=CAM.pro(G.K.M.w(-30,8,20));if(f>3)chispa_(L,e[0]+3,e[1]-5,f%2?9:6,LUZ)};return E};
/* ── mordida de resorte ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN1,"o"],[2,AN1],[3,ME1,"o"],[4,entre(E,ME1,GO1,.45),"l"],[5,GO1,"i"],[6.6,GO1],[8.6,{cz:{p:[176,146,44],pi:.04,ro:0,ab:.2,par:[.5,.5]},pe:{ab:1.05,ti:.2}},"io"],[11.7,{},"io"]],f);if(f===4){E.cz.ab=.9;E.cz.p[1]-=6}E.w=f*.5;E.lu={m:f>2&&f<8?1:0,a:1,w:f/12,n:.045};E.lg=f>2&&f<6?.12:.3;
 E.antes=function(L,E,B){if(f===3||f===4)for(var i=0;i<6;i++){var y=58+i*25,x=20+hh(i,f,3)*40;L.poly([x,y,x+60+hh(i,2,1)*50,y+22+i*2,x+30,y+14],LUZ,i%2?1:2,{fx:1,li:-1})}};
 E.despues=function(L,E,B,H,G){var c=CAM.pro(G.K.M.w(4,-14,52));c[1]=mn(c[1],198);if(f===4)rafaga(L,c[0],c[1],9,52,84,4,LUZ,3,-PI*.45,PI*.45);if(f===5){destello(L,c[0]-10,c[1]+2,48,30,12,3,LUZ);rafaga(L,c[0]-6,c[1]+6,12,40,74,4,ORO,3)}if(f===6)rafaga(L,c[0]-6,c[1]+6,10,54,84,4,ORO,2);if(f>4&&f<10){var t=(f-5)/5;aro(L,196,216,60,.25+t*.7,LUZ,3);[-.5,.1,.7,2.4,3.1].forEach(function(a,i){if(f<8)grieta(L,190,214,a,26,i)});astillas(L,190,206,9,70,t+.08,3)}};return E};
/* lajitas y pedazos de dato que saltan del golpe */
function astillas(L,x,y,n,r,t,se,o){o=o||{};for(var i=0;i<n;i++){var a=mz(-PI*.95,-PI*.05,(i+hh(i,se,1))/n),v=r*(.5+hh(i,se,2)*.7),X=x+cos(a)*v*t,Y=y+sin(a)*v*t*1.2+t*t*r*1.1,q=(2.2+hh(i,se,3)*3)*(1-t*.5);if(X<6||X>256||Y<6||Y>224||t>.98)continue;var b=t*9+i;L.poly([X+cos(b)*q,Y+sin(b)*q,X+cos(b+1.7)*q*.8,Y+sin(b+1.7)*q*.8,X+cos(b+3.2)*q,Y+sin(b+3.2)*q,X+cos(b+4.6)*q*.7,Y+sin(b+4.6)*q*.7],i%3===0?LUZ:o.R||PIE,i%3===0?2:3,{li:0})}}
/* ── coletazo: la cola le pasa por encima y barre el frente de lado a lado ── */
D1.atb=function(f,n,E,w){var A={cz:{p:[176,164,56],yw:.3,ro:.1,ab:.1,par:[.5,.5],mx:-.8,my:.5},pe:{ab:.8,ti:.4},co:[null,null,null,null, null,null,null,null, null,null,null,null, 58,164,-12,17.6, 88,140,-26,16.4, 50,118,-36,15, 24,92,-40,13.6, 30,60,-40,12, 56,36,-36,10.4, 84,26,-30,9, 104,40,-24,7.4, 96,60,-20,6, 78,62,-16,4.8]},
  V={cz:{p:[178,172,50],yw:.42,ro:0,ab:.08,par:[.7,.7],mx:.4,my:.8},pe:{ab:.55,ti:.8},co:[null,null,null,null, null,null,null,null, null,null,null,null, 60,160,-8,17.6, 92,132,0,17, 86,100,20,16.4, 92,66,50,15.4, 122,40,80,14.4, 164,34,100,13.2, 204,52,110,11.8, 232,86,112,10, 244,122,112,8, 240,150,112,6]},
  G={cz:{p:[172,146,40],yw:.34,ro:-.14,pi:.1,ab:.7,par:[.2,.2],mx:-.4,my:-.6},pe:{ab:1.05,ti:0},co:[null,null,null,null, null,null,null,null, null,null,null,null, 60,162,-8,17.6, 96,150,10,17, 120,166,50,16.6, 158,190,90,16.4, 200,204,110,15.6, 204,212,116,14, 164,212,120,12.4, 118,208,122,10.6, 80,205,122,8.4, 54,198,122,6]},
  R_={cz:{p:[178,150,50],yw:.4,ro:-.04,ab:.4,par:[.3,.3]},pe:{ab:1},co:[null,null,null,null, null,null,null,null, null,null,null,null, 54,164,-12,17.6, 82,142,-20,16.4, 44,126,-20,15, 22,108,-10,13.4, 34,80,0,12, 50,58,0,10.4, 42,42,-10,9, 54,32,-20,7.4, 72,30,-30,5.8, 92,34,-40,4.4]};
 E=anima(E,[[-1,{}],[1.7,A,"o"],[2.2,A],[3.5,V,"i"],[5,G,"i"],[6.3,G],[7.8,R_,"o"],[11.7,{},"io"]],f);E.colaF=f>2&&f<8;E.tc=.36;E.lg=[.3,.3,.2,.12,.08,.05,.08,.1,.2,.3,.3,.3][f];E.w=f*.5;E.lu={m:f>2&&f<8?1:0,a:1,w:f/12,n:.045};
 E.antes=function(L){};E.despues=function(L,E,B,H){if(f===4||f===5||f===6){var p=[[232,70,2,250,120,7,238,170,11],[240,150,2,232,196,9,190,214,14],[200,214,1,120,218,6,50,206,3]][f-4];barrido(L,p,LUZ,{sb:1})}if(f===5){destello(L,50,202,30,22,9,4,LUZ);rafaga(L,52,202,8,24,46,5,ORO,3)}if(f>4&&f<10){var t=(f-5)/5;aro(L,128,218,120,.3+t*.68,LUZ,3);astillas(L,70,208,8,64,t+.1,6)}};return E};
/* ── especial: abre la baraja completa y los signos se prenden en orden, del primero al último ── */
D1.esp=function(f,n,E,w){var S={cz:{p:[172,140,46],yw:.4,pi:.1,ro:-.04,ab:0,par:[.98,.98],mx:0,my:.2,cj:0},pe:{ab:1.18,ti:-.12,l:1.14,vi:1.4}},v=f>=4&&f<=8,q=(f-4)/5;E=anima(E,[[-1,{}],[1.2,{cz:{p:[178,164,54],pi:-.12,ab:.04,par:[.8,.8]},pe:{ab:.5,ti:.8,l:.9}},"o"],[3.3,S,"x"],[8.4,S],[9.4,{cz:{p:[180,150,60],ab:.7,par:[.05,.05]},pe:{ab:1.1,ti:0,l:1.08}},"o"],[11.7,{},"io"]],f);E.lu=v?{m:.5,a:1,w:q,n:.1}:{m:0,a:1,w:q,n:.045,h:f<4?[0,3,9,30][f]:f>9?0:99};E.fr=v?(f%2?1.5:1.2):1;E.w=v?q*TAU:f*.4;
 E.antes=function(L,E,B){if(f<3||f>10)return;var c=CAM.pro(marcoCz(E.cz).w(0,8,-20)),i;/* rayos detrás de la baraja */for(i=0;i<11;i++){var a=-PI*.98+i/10*PI*.96,l=(v?78+14*sin(q*TAU+i*1.9):f===3?60:70),r=112+((i+f)%2)*8;L.poly([c[0]+cos(a-.03)*l,c[1]+sin(a-.03)*l*.98,c[0]+cos(a)*r,c[1]+sin(a)*r*.98,c[0]+cos(a+.03)*l,c[1]+sin(a+.03)*l*.98],LUZ,i%2?2:1,{fx:1,li:-1})}};
 E.despues=function(L,E,B){if(f<3||f>10)return;for(var i=0;i<6;i++){var u=md((v?q:f*.2)+i/6,1),a=i/6*TAU+u*1.2,x=132+cos(a)*(96+u*14),y=132+sin(a)*74-u*22;if(x<12||x>252||y<12||y>216)continue;if(u<.9)signo(L,x,y,i*2+1,LUZ,u<.2?1:u<.7?3:2,{fx:1})}};return E};
/* ── agotada: se le caen las plumas, la barbilla en el piso y la lengua de fuera ── */
D1.tired=function(f,n,E,w){var b=(1-cos(w))*.5,i;E=anima(E,[[0,{cz:{p:[176,172,56],yw:.42,pi:-.12,ro:.2,ab:.16,par:[.74,.8],fe:.1,mx:.1,my:-.6,cj:-.2},pe:{ab:.9,ti:.5,cae:1.05,al:16,l:.95,vi:.3},co:[122,200,14,22, 76,203,16,21, 34,194,6,19, 64,178,-12,17.6, 108,166,-26,16, 72,154,-40,14.4, 42,144,-50,13, 72,130,-58,11.6, 106,118,-66,10.2, 80,106,-74,8.8, 56,98,-80,7.4, 72,92,-86,5.8, 96,96,-90,4.4],le:[.8,.1,-.5]}]],0);E.w=w;E.cz.p[1]+=-b*3;E.cz.ab+=b*.1;E.cz.par=E.cz.par.map(function(v){return mn(.9,v+b*.08)});for(i=3;i<13;i++)E.co[i*4+1]-=b*(1+i*.2);E.le[1]=sin(w)*.12;E.lu={m:f%5===1?.4:0,a:.5,w:w/TAU,n:.03};E.fr=f%5===1?1:.3;E.es=[];
 E.despues=function(L){[[176,26,QUE,0,TUR],[222,40,MAG,.36,ORO],[136,40,TUR,.7,QUE]].forEach(function(q,i){var u=md(f/n+q[3],1),x=q[0]+sin(u*TAU+i)*14,y=q[1]+u*u*60+u*[96,110,60][i],a=.4+sin(u*TAU*1.5+i+1.2)*.7+(i?PI*.6:0);if(u<.04||u>.94)return;pl(L,[x-cos(a)*15,y-sin(a)*15,x,y+2.5,x+cos(a)*15,y+sin(a)*15],6,q[2],{pt:[q[4],.7],se:i})})};return E};
D1.hit=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[160,142,30],yw:.2,pi:.24,ro:-.32,ab:.62,par:[1,1],ca:.3},pe:{ab:1.2,ti:-.3,l:1.06},co:[116,186,20,23.4, 72,206,20,22, 34,192,8,20]}],[1,{cz:{p:[166,148,36],ro:-.22,ab:.44,par:[1,1]},pe:{ab:.8,ti:.7}},"o"],[2,{cz:{p:[186,160,60],ro:.12,ab:.3,par:[.6,.6]},pe:{ab:.9,ti:.4}},"io"],[3,{cz:{par:[.45,.45]}},"io"]],f);E.w=f;E.lu={m:f<2?1:0,a:1,w:0,n:.05};
 E.despues=function(L,E,B,H,G){var c=CAM.pro(G.K.M.w(34,2,40)),i;if(f===0){destello(L,c[0],c[1],26,24,9,2,MAF);rafaga(L,c[0],c[1],8,22,46,5,LUZ,3)}for(i=0;i<4;i++){var t=.2+f*.22,a=-2.6+i*.7,x=c[0]+cos(a)*70*t,y=c[1]-40+sin(a)*60*t+t*t*50,b=a+f*.9;if(x>14&&x<250&&y>14)pl(L,[x-cos(b)*7,y-sin(b)*7,x,y,x+cos(b)*7,y+sin(b)*7],3.2,[MAG,TUR,QUE,ORO][i],{fi:2,se:i})}};return E};
/* ── burla: ladea la cabeza y le saca la lengua de cable ── */
D1.burla=function(f,n,E,w){var J={cz:{p:[160,142,48],yw:.42,pi:.02,ro:-.24,ab:.34,par:[.62,.2],fe:.25,mx:.5,my:-.2,cj:-.3},pe:{ab:1.04,ti:.05,l:1.02,vi:1.6}};E=anima(E,[[-1,{}],[2,J,"x"],[9.6,J],[11.8,{},"io"]],f);var q=f>1&&f<10;E.le=[[0,.3,1.2,1.7,1.75,1.7,1.75,1.7,1.6,1,.3,0][f],q?sin(f*2.1)*.9:0,[0,.2,.8,1.1,.7,1.1,.7,1.1,.7,.6,.2,0][f]];if(q){E.cz.ro+=sin(f*1.05)*.07;E.cz.p[1]+=sin(f*2.1)*2}E.w=f*.55;E.lu={m:0,a:1,w:f/6,n:.09};
 E.despues=function(L,E,B,H,G){if(!q||f<3)return;var c=CAM.pro(G.K.J.w(0,2,60));for(var i=0;i<3;i++){var a=-.5+i*.5;chispa_(L,mn(250,c[0]+34+cos(a)*16),c[1]+12+sin(a)*18,(f+i)%3===0?5:2.6,LUZ)}};return E};
/* ── llega: la luz dibuja la zeta escalón por escalón y ella baja por ese camino ── */
var ZIG=null;function zig(h){/* punto del camino completo; h=0 cabeza en su lugar, crece hacia arriba. regresa [x,y,z,r] */
 if(!ZIG){var B=base1(0),p=[B.cz.p[0]-14,B.cz.p[1]+8,30,24].concat(B.co,[126,12,-94,4,160,2,-98,4,200,-14,-100,4]),q=sp(p,4,0,10),n=q.length/4,T=[0],i;for(i=1;i<n;i++)T.push(T[i-1]+Math.hypot(q[i*4]-q[i*4-4],q[i*4+1]-q[i*4-3]));ZIG={q:q,T:T,n:n}}
 var T=ZIG.T,q=ZIG.q,a=0,b=ZIG.n-1,s=cl(h,0,T[b]);while(b-a>1){var m=(a+b)>>1;if(T[m]<=s)a=m;else b=m}var t=(s-T[a])/((T[a+1]-T[a])||1),o=[];for(b=0;b<4;b++)o.push(mz(q[a*4+b],q[a*4+4+b],t));o.push(q[a*4+4]-q[a*4],T[ZIG.n-1]);return o}
D1.entra=function(f,n,E,w){var L0=zig(0)[5],i;E.w=f*.5;
 if(f<8){var h=[1,1,.9,.66,.44,.25,.1,0][f]*L0,z=zig(h),z2=zig(h+34),k=mz(.42,1.16,cl((z[2]+90)/120,0,1)),dir=z[4]>0?-1:1;/* va hacia la cabeza: al revés del camino */
  E.solo=f<2;E.cz={p:[z[0]+(f===7?14:0),z[1]-(f===7?8:4),z[2]+(f===7?30:20)],yw:f>5?.5:dir*.75,pi:f>5?.05:-.12,ro:f>5?0:dir*.12,k:k,ab:f===7?.5:.12,par:[.15,.15],fe:0,mx:.4,my:-.3,cj:.3,pu:0,ca:0};E.pe={ab:.35,ti:1.1,cae:0,al:0,l:.8,vi:1};var S=[],N=13;for(i=0;i<N;i++){var u=zig(h+18*k+i*(L0-60)/N*.9);S.push(u[0],u[1],u[2],u[3]*(h>L0*.98?.2:1)*(f===7&&i===0?1:1))}E.co=S;E.lg=0;E.plg=.3;E.cz.p[0]=mx(68,E.cz.p[0]);E.cz.p[1]=mn(170,E.cz.p[1]);E.lu={m:1,a:0,w:0,n:.04};
  E.es=[[44,205,30,0],[37,118,22,1],[52,44,16,2]].filter(function(q,i){return f>=[4,2,0][i]});E.traza=mn(1,(f+1)/4.5)}
 else E=anima(E,[[8,{cz:{p:[180,166,66],pi:-.2,ab:.06,par:[.7,.7],ca:.2},pe:{ab:.4,ti:.9,l:.9}}],[9.4,{cz:{p:[180,144,60],pi:.12,ro:-.02,ab:.95,par:[.05,.05]},pe:{ab:1.16,ti:-.1,l:1.1}},"x"],[11,{cz:{p:[181,148,60],pi:.06,ab:.85,par:[.08,.08]},pe:{ab:1.1,ti:0,l:1.05}}],[13,{},"io"]],f),E.lu={m:f<12?1:0,a:1,w:0,n:.045},E.w=f*.5;
 E.antes=function(L){if(f<8){/* el camino de luz */var q=E.traza,p=[],i,n=44;for(i=0;i<=n;i++){var u=zig(L0*(1-i/n*q)-6);p.push(u[0],u[1]+u[3]*.5,mx(1,u[3]*.34))}var T=tubT(p,2);L.f(T.te,T.bb,LUZ,function(x,y,A){return ab(A.w)<.4?2:1},{fx:1,li:-1});var c=zig(L0*(1-q));destello(L,c[0],c[1]+4,18,14,7,f,LUZ)}};
 E.despues=function(L,E,B,H,G){if(f>8&&f<12&&G){var c=CAM.pro(G.K.M.w(0,-14,40));rafaga(L,c[0],c[1],11,58+(f%2)*6,92,f,LUZ,3,-PI*.6,PI*.6);aro(L,150,216,108,(f-8)*.28,LUZ,3)}if(f===8)astillas(L,180,208,7,40,.3,4)};return E};
/* ── derrota: se vuelve piedra de la cola a la cabeza y se desmorona en luz ── */
D1.ko=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[164,146,40],ro:-.26,ab:.6,par:[.9,.6]},pe:{ab:1.15,ti:-.2}}],[1.4,{cz:{p:[188,166,60],ro:.2,ab:.3,par:[.5,.8]},pe:{ab:.9,ti:.4,cae:.3}},"io"],[3.2,{cz:{p:[178,172,56],ro:.1,pi:-.16,ab:.08,par:[1,1],cj:-.3},pe:{ab:1,ti:.3,cae:.75,al:8}},"o"],[12,{cz:{p:[178,176,56],ro:.12,pi:-.2,ab:.05,par:[1,1],cj:-.3},pe:{ab:1,ti:.3,cae:.9,al:10}}]],f);E.w=mn(f,3)*.5;E.lg=0;E.lu={m:f<4?(f%2?1:0):0,a:0,w:0,n:.04};E.fr=f<4?1:0;E.piedra=[0,0,.08,.3,.6,1.2,1.2,1.2,1.2,1.2,1.2,1.2][f];E.cae=f>5?(f-5)/6:0;E.fin=finKo;return E};
/* lo que queda: la primera pluma cae despacio y el primer signo sigue prendido sobre los escombros */
function finKo(L,E,f,x,R){x=x||150;if(f>6){var u=mn(1,(f-7)/4),X=x+30+sin(u*7)*20*(1-u*.7),y=mz(60,196,u*(2-u)*.98),a=f<11?.3+sin(u*7+1.2)*.7:.12;pl(L,[X-cos(a)*24,y-sin(a)*24,X,y+4,X+cos(a)*24,y+sin(a)*24],7.6,(R||[QUE,TUR,MAG])[0],{pt:[(R||[QUE,TUR,MAG])[1],.64],oj:(R||[QUE,TUR,MAG])[2],nb:6})}if(f>7){var y=168-(f-8)*5;destello(L,x-34,y,17,17,8,f,[LUZ[0],LUZ[0],LUZ[1],LUZ[1],LUZ[1]]);signoG(L,x-34,y,1,LUZ,f%2?4:3,{fx:1})}}
/* convierte en piedra lo que ya pasó el frente q (0..1, de arriba a la izquierda hacia la cabeza) */
function petrifica(L,q,o){o=o||{};var w=L.w,h=L.h,x,y;for(y=0;y<h;y++)for(x=0;x<w;x++){var i=y*w+x,R=L.r[i];if(!R||L.k[i]&2||R===TINTA)continue;var v=(o.v?o.v(x,y):(x*.55+y*.75)/300)+(vn(x/7,y/7,5)-.5)*.12;if(v>q)continue;if(v>q-.022&&q<1.05){L.r[i]=LUZ;L.t[i]=v>q-.01?4:3;continue}var t=L.t[i];if(R===AMB)t=1;if(R===LUZ)t=mn(2,t);L.r[i]=PIE;L.t[i]=cl(R.length>5?t-(t>3?1:0):t,0,4)}}
/* parte la figura en bloques que caen; t 0..1. Los del frente aguantan más. Cada bloque se deshace en luz */
function desmorona(L,t,se,o){o=o||{};var w=L.w,h=L.h,N=new Lz(w,h),S=17,cel=[],i,x,y,M={};N.n=L.n+50;function cua(x,y){var j=fl(y/S),k=fl((x+(j%2)*S*.5)/S);return k*64+j}
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(!L.r[i])continue;var c=cua(x+rd((vn(x/5,y/5,se)-.5)*7),y+rd((vn(x/5+9,y/5,se)-.5)*7)),m=M[c]||(M[c]={x:0,y:0,n:0,p:[],b:0});m.x+=x;m.y+=y;m.n++;m.b=mx(m.b,y);m.p.push(i)}
 var K=Object.keys(M).map(function(c){var m=M[c];m.x/=m.n;m.y/=m.n;m.c=+c;return m}).sort(function(a,b){return a.y-b.y});
 K.forEach(function(m){var or=o.or?o.or(m.x,m.y):(m.x*.4+m.y*.75)/290,d=t*1.55-or*.55-hh(m.c,se,2)*.18;if(d<0)d=0;var piso=(o.piso||221)-hh(m.c,se,4)*(o.mon||34)*mx(0,1-ab(m.x+rd((hh(m.c,se,6)-.5)*26)-(o.cx||140))/92),dy=mn(mx(0,piso-m.b),d*d*420),dx=(hh(m.c,se,6)-.5)*26*mn(1,d*1.6),luz=d>.36+hh(m.c,se,8)*.34;m.d=d;if(d>.62+hh(m.c,se,8)*.42&&hh(m.c,se,3)>(o.que||.5))return;
  dx=rd(cl(dx,20-m.x>0?20-m.x:-99,244-m.x<0?244-m.x:99));dy=rd(dy);m.p.forEach(function(i){var x=i%w+dx,y=fl(i/w)+dy;if(x<2||y<2||x>w-3||y>h-6)return;var j=y*w+x;N.r[j]=L.r[i];N.t[j]=L.t[i];N.l[j]=m.c+1;N.k[j]=0})});
 /* junta entre bloques: grieta oscura y, cuando ya se está yendo, filo de luz */
 for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!N.r[i])continue;var a=N.l[i+1],b=N.l[i+w];if(N.r[i+1]&&a!==N.l[i]||N.r[i+w]&&b!==N.l[i]){var g=hh(N.l[i],mn(a||0,b||0),se)<t*1.1;N.r[i]=g?LUZ:PIE;N.t[i]=g?(t>.5?3:2):0}}
 K.forEach(function(m,k){if(m.d>.2){if(k%3)return;for(var j=0;j<1;j++){var u=md(m.d*1.1+hh(k,j,3),1),X=m.x+(hh(k,j,5)-.5)*30+sin(u*7+k)*5,Y=mn(218,m.y+30)-u*120;if(u<.06||X<6||X>257||Y<8||hh(k,j,9)>.7)continue;var q=u<.4?3:u<.75?2:1;N.rec(rd(X),rd(Y),q,q,LUZ,u<.6?3:2,{fx:1})}}});return N}
/* ═════════ 10 · FASE 2 · LA CÁMARA DE GLIFOS ═════════ en el aire, hecha nudo alrededor de tres ruedas de piedra; la cabeza sale de en medio */
/* nudo de trébol. nu={x,y centro, gi giro, ap apertura, ch achatado}. Regresa el punto i de n */
function trebolP(u,N){var t=-.42+u*TAU*.93,k=31.5*(N.ap||1),x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t),c=cos(N.gi||0),s=sin(N.gi||0),h=(N.ch||1);return[N.x+(x*c-y*s)*k,N.y-(x*s+y*c)*k*.94*h,z*26-6,mz(15,9,u)*(N.r||1)]}
var RUE=[[-59,-37,21],[60,-36,21],[0,66,20]];/* lugar de cada rueda en el nudo */
function base2(w){var b=sin(w),c=sin(w-.9);return{w:w,cz:{p:[128,122+b*2.4,84],yw:-.3+sin(w-1)*.03,pi:-.2+c*.02,ro:-.16+c*.015,k:.88,ab:.3+b*.03,par:[.3,.3],fe:.08,mx:0,my:-.1,cj:.12,pu:0,ca:0},
 nu:{x:132,y:106+b*2.4,gi:-.2+c*.012,ap:1+sin(w-.5)*.012,ch:1,r:.92},
 ta:[152,200,2,8.4, 176,212,8,7.6, 200,208,12,6.4, 216,192,14,5.2],
 al:{s:sin(w-.4)*.12,sI:.3,sD:-.12,kI:.86,kD:.94,ab:1,l:1,cu:.14-cos(w-.4)*.16},
 pe:{ab:1,ti:0,cae:0,al:0,l:1,vi:1},le:[0,0,0],ru:{g:w/TAU*.785,o:[1,1,1],p:0,a:1},lu:{m:0,a:1,w:w/TAU,n:.03},fr:1,fa:0}}
/* rueda de piedra calada: canto, canal labrado y ocho muescas con dato que giran. g giro · on prendida 0..1 */
function rueda(L,x,y,r,g,on,o){o=o||{};var ry=r*.94,q=function(X,Y,dx){var a=(X-x-(dx||0))/r,b=(Y-y-(dx||0))/ry;return sq(a*a+b*b)};
 var id=L.f(function(X,Y){var d=q(X,Y),e=q(X,Y,2.2);return d<1&&d>.42||e<1&&e>.44},[x-r-1,y-r-1,x+r+4,y+r+4],PIE,function(X,Y){var d=q(X,Y);if(d>=1||d<=.42)return 1;var li=-.6*(X-x)/r-.75*(Y-y)/ry;if(d>.88)return li>0?4:li>-.5?3:2;if(d<.53)return li<-.05?4:li<.3?2:1;if(d>.81||d<.6)return 1;return li>.1?3:2},{li:0});
 for(var i=0;i<8;i++){var a=(g||0)+i/8*TAU,c=cos(a),s=sin(a),X=x+c*r*.7,Y=y+s*ry*.7;if(i%2)L.ln([x+c*r*.62,y+s*ry*.62,x+c*r*.8,y+s*ry*.8],PIE,0,{en:id});else{L.rec(rd(X)-2,rd(Y)-2,4,4,PIE,0,{en:id});L.rec(rd(X)-1,rd(Y)-1,2,2,LUZ,on>.7?3:on>.3?2:1,{en:id})}}return id}
function ruedas(L,E,H,atras){var N=H(.6).nu,R=E.ru,c=cos(N.gi||0),s=-sin(N.gi||0);RUE.forEach(function(d,i){if(R.no&&R.no[i])return;var k=(N.ap||1)*(1+(R.p||0)),x=d[0]*c-d[1]*s,y=(d[0]*s+d[1]*c)*(N.ch||1);var X=N.x+x*k+(R.dx?R.dx[i]:0),Y=N.y+y*k+(R.dy?R.dy[i]:0),r=d[2]*(R.r==null?1:R.r);if(r<4)return;rueda(L,X,Y,r,R.g*(i%2?-1:1)+i*.5,R.o[i])})}
/* alas: cinco plumas largas por lado que nacen detrás del nudo. s sube, ab abre, cu dobla; la punta llega tarde */
var ALA=[[108,10.8,TUR,VIO],[120,11.6,VIO,MAG],[126,11.8,TUR,VIO],[121,11.4,VIO,MAG],[104,10.6,TUR,VIO]];
function alas(L,E,H,o){o=o||{};[-1,1].forEach(function(s){for(var i=4;i>=0;i--){var q=[],j,n=5,x,y;for(j=0;j<=n;j++){var u=j/n,F=H(u*1.8+i*.18),A_=F.al,a=-PI/2+s*((.56+i*.3)*A_.ab-(A_.s||0)-((s<0?A_.sI:A_.sD)||0)),l=ALA[i][0]*A_.l*((s<0?A_.kI:A_.kD)||1);if(!j){x=E.nu.x+s*14;y=E.nu.y-6+i*5;q.push(x,y);continue}a+=s*(A_.cu||0)*u*1.4;x+=cos(a)*l/n;y+=sin(a)*l/n;q.push(cl(x,-6,270),y+(A_.cae||0)*u*u*16)}
  pl(L,q,ALA[i][1],o.R?o.R[i%2]:ALA[i][2],{pt:o.R?null:[ALA[i][3],.7],oj:o.R?null:ORO,se:i,nb:9})}})}
function espina2(H,E){var S=espinaH(function(){return asi(E,{co:[]})},0,[0,-6,-24,24]),i,n=17,lg=E.lg==null?.12:E.lg;for(i=0;i<n;i++){var p=trebolP(i/(n-1),H(i*lg).nu);S.push(p[0],p[1],p[2],p[3])}var m=E.ta.length/4;for(i=0;i<m;i++){var t=H((1.2+i*.5)*(E.tlg==null?1:E.tlg)).ta;S.push(t[i*4],t[i*4+1],t[i*4+2],t[i*4+3])}return S}
var ABA2=[],ABB2=[];(function(){for(var i=0;i<7;i++){var u=i/6*2-1;ABA2.push([u*62,44-u*u*8,8.4,i%2?VIO:TUR,{pt:[i%2?MAG:VIO,.72]}])}for(i=0;i<6;i++){u=i/5*2-1;ABB2.push([u*60,24-u*u*4,6,i%2?ORO:MAG,{fi:2}])}})();
function dor2(N){return function(x,y,z){var dx=x-N.x,dy=y-N.y,l=Math.hypot(dx,dy)||1;return[dx/l*.5,dy/l*.5,.86]}}
var COL2=[[-.85,24,5,VIO],[.85,24,5,VIO],[-.45,31,5.6,TUR],[.45,31,5.6,TUR],[0,38,6.4,MAG]];
function cuerpo2(L,E,H,f){if(E.otra){E.otra(L,E,H,f);return}var S=E.S||espina2(H,E),B=espinaZ(S,{dor:dor2(E.nu)}),PI_=PI2,op={P:PI_,lu:luzS(E.lu),co:E.lu.w,fa:E.fa||0},zc=-14,tc=E.colaF?B.L*(E.tc||.8):1e9;if(E.antes)E.antes(L,E,B,H);
 if(E.al.l>.12)alas(L,E,H);
 var g0=cuerpoZ(L,B,asi(op,{ha:tc,cl:function(x,y,i){return B.Z[i]<zc}}));ruedas(L,E,H);
 if(!E.colaF)colaP(L,B,.85,{w:E.w,f:COL2});
 var g1=cuerpoZ(L,B,asi(op,{de:2.6,ha:tc,cl:function(x,y,i){return B.Z[i]>=zc},nl:[g0],so:[2,4,1]}));
 penacho(L,CAM,H,ABA2,{ti:.34,cu:.3,lg:E.plg});penacho(L,CAM,H,ABB2,{ti:.2,ra:[24,18,2,-18],lg:E.plg});
 var G=cabeza(L,CAM,E.cz,E.PC||PI_,{fr:E.fr,lengua:lenguaE(E)});if(E.colaF){colaP(L,B,1.25,{w:E.w,f:COL2});cuerpoZ(L,B,asi(op,{de:tc,so:[3,6,1]}))}if(E.despues)E.despues(L,E,B,H,G)}
/* ═════════ 10b · FASE 2 EN MOVIMIENTO ═════════ */
var AN2={cz:{p:[128,112,40],yw:-.2,pi:.06,ro:-.1,k:.86,ab:.02,par:[.5,.5],fe:.3,mx:.3,my:-.1,cj:.4},nu:{ap:.86,gi:-.42,y:110,r:1},al:{s:.62,sI:.1,sD:.1,cu:-.35,ab:.82,l:.94},pe:{ab:.55,ti:.7,l:.92},ta:[176,196,0,8.6, 196,186,4,7.6, 206,166,6,6.4, 200,146,6,5.2]},
 ME2={cz:{p:[126,120,120],yw:-.16,pi:.22,ro:-.12,k:.9,ab:1.0,par:[.05,.05],fe:0,mx:0,my:-.2,cj:.4},nu:{ap:1.02,gi:-.1,y:104,r:.9},al:{s:.5,cu:-.6,ab:.9,l:1},pe:{ab:.7,ti:.9},ta:[146,202,2,8.4, 166,214,6,7.6, 192,214,8,6.4, 212,206,10,5.2]},
 GO2={cz:{p:[122,150,124],yw:-.2,pi:-.26,ro:-.08,k:.9,ab:.02,par:[.85,.85],fe:.4,mx:0,my:0,cj:.4,ca:.5},nu:{ap:1.04,gi:-.12,y:110,r:.92},al:{s:-.42,cu:.55,ab:1.05,l:1},pe:{ab:1.12,ti:-.12},ta:[150,206,2,8.4, 172,216,6,7.6, 196,208,8,6.4, 210,190,10,5.2]};
/* reposo: planea; el cuerpo corre dentro de su propio nudo sin acabarse nunca y las ruedas giran con él */
D2.idle=function(f,n,E,w){var q=[0,0,0,0,0,0,.5,1,.7,.2,0,0][f];E.cz.par=E.cz.par.map(function(v){return mx(v,q)});E.cz.mx=[0,-.1,-.25,-.35,-.35,-.2,0,.2,.35,.35,.2,.1][f];E.fa=PASO*f/n;E.le=[[0,.4,.95,1,.9,.35,0,0,0,0,0,0][f],[0,0,.5,-.6,.5,-.2,0,0,0,0,0,0][f],[0,.2,.6,.8,.5,.2,0,0,0,0,0,0][f]];for(var i=1;i<4;i++){E.ta[i*4]+=sin(w-i*.7)*i*1.6;E.ta[i*4+1]+=cos(w-i*.7)*i*1.5}return E};
/* ── avanza: aletea fuerte y se ladea; el nudo rueda con ella ── */
D2.run=function(f,n,E,w){var s=sin(w),c=cos(w);E.nu={x:132+c*5,y:106-sin(w-.9)*6,gi:-.12+s*.2,ap:.97+c*.03,ch:1,r:.92};E.cz.p=[126+c*7,124-sin(w-.9)*6,92];E.cz.ro=-.1+s*.14;E.cz.yw=-.24-s*.12;E.cz.ab=.18+mx(0,c)*.14;E.cz.par=[.2,.2];E.cz.mx=-.4;E.al.s=.04+s*.4;E.al.l=.93;E.al.cu=-cos(w)*.62;E.pe={ab:.8,ti:.5,cae:0,al:0,l:1,vi:1.8};E.fa=PASO*f/n*2;E.ru.g=w/TAU*1.57;E.lu={m:0,a:1,w:w/TAU*2,n:.06};for(var i=1;i<4;i++){E.ta[i*4]+=sin(w-i*.8)*i*3.4;E.ta[i*4+1]+=cos(w-i*.8)*i*2.6}
 E.antes=function(L){for(var i=0;i<4;i++){var u=md(-w/TAU+i*.25,1),x=20+u*200,y=[40,196,70,214][i];L.rec(rd(x),y,rd(6+sin(u*PI)*20),1,LUZ,i%2?2:1,{fx:1})}};return E};
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.7,AN2,"o"],[7,AN2]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.5):[0,0];E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1]+t[1]*.7,E.cz.p[2]];E.nu.ap+=f>3?(f%2)*.012:0;E.w=f<4?f*.4:v*TAU;E.fa=PASO*(f<4?f*.12:v);E.ru={g:f<4?f*f*.09:.8+v*1.57,o:[1,1,1].map(function(){return f>1?1:.5}),p:0,a:1};E.lu={m:0,a:1,w:-(f<4?f*.12:v),n:-.06};E.fr=f<2?.4:f%2?1.5:1;if(f>3)E.cz.ab=.02+(f%2)*.05;
 E.despues=function(L,E,B,H,G){if(f<2)return;var c=CAM.pro(G.K.M.w(0,-4,40)),i;for(i=0;i<9;i++){var a=i/9*TAU+.3,u=1-md((f<4?f*.25:v)+i*.37,1),q=38+u*56,X=c[0]+cos(a)*q*1.15,Y=c[1]+sin(a)*q*.9;if(X<8||X>256||Y<8||Y>222)continue;L.rec(rd(X),rd(Y),u>.5?3:2,u>.5?3:2,LUZ,u>.6?2:3,{fx:1})}var e=CAM.pro(G.K.M.w(30,8,20));if(f>3)chispa_(L,e[0]+3,e[1]-5,f%2?9:6,LUZ)};return E};
/* ── mordida: el nudo la dispara hacia la cámara ── */
D2.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN2,"o"],[2,AN2],[3,ME2,"o"],[4,entre(E,ME2,GO2,.4),"l"],[5,GO2,"i"],[6.6,GO2],[8.6,{cz:{p:[130,116,70],pi:-.04,ab:.2,par:[.5,.5]},pe:{ab:1.05,ti:.2},al:{s:.3,cu:-.3}},"io"],[11.7,{},"io"]],f);if(f===4)E.cz.ab=.95;E.w=f*.5;E.lu={m:f>2&&f<8?1:0,a:1,w:f/12,n:.03};E.ru.g=f*.3;E.fa=f<12?PASO*f/12:0;
 E.antes=function(L,E){if(f===3||f===4)rafaga(L,E.nu.x,E.nu.y,14,60,128,f,LUZ,2)};
 E.despues=function(L,E,B,H,G){var c=CAM.pro(G.K.M.w(2,-14,52));if(f===5){destello(L,c[0],c[1]+4,44,28,11,3,LUZ);rafaga(L,c[0],c[1]+4,13,46,88,4,ORO,3)}if(f===6)rafaga(L,c[0],c[1]+4,11,60,98,4,ORO,2);if(f>4&&f<10){var t=(f-5)/5;aro(L,132,218,116,.2+t*.75,LUZ,3);astillas(L,c[0],204,9,72,t+.08,3)}};return E};
/* ── coletazo: la cola sale del nudo como látigo y cruza el frente ── */
D2.atb=function(f,n,E,w){var A={cz:{p:[132,118,60],yw:-.42,ro:.06,ab:.06,par:[.5,.5],mx:.8,my:.3},nu:{gi:-.52,x:126},al:{s:.3,cu:-.2},pe:{ab:.8,ti:.4},ta:[172,190,0,9.4, 206,176,20,9, 232,142,40,8, 236,104,50,6.6]},
  V={cz:{p:[122,122,70],yw:-.1,ro:-.2,ab:.1,par:[.6,.6],mx:.2},nu:{gi:-.1,x:132},al:{s:.1,cu:.2},pe:{ab:.7,ti:.6},ta:[180,196,40,11, 222,190,90,11.4, 236,204,110,10, 220,214,120,8]},
  G={cz:{p:[136,112,60],yw:-.5,ro:-.02,pi:.02,ab:.62,par:[.15,.15],mx:-.7,my:-.4},nu:{gi:.18,x:136},al:{s:-.2,cu:.5},pe:{ab:1.05,ti:0},ta:[168,204,60,12, 120,211,110,12.4, 74,202,122,11, 44,174,124,8.6]},
  R_={cz:{p:[132,118,74],yw:-.34,ro:-.1,ab:.4,par:[.3,.3]},nu:{gi:-.08},ta:[158,206,20,9, 136,220,40,8.4, 108,218,50,7, 88,206,50,5.4]};
 E=anima(E,[[-1,{}],[1.7,A,"o"],[2.2,A],[3.4,V,"i"],[5,G,"i"],[6.3,G],[7.9,R_,"o"],[11.7,{},"io"]],f);E.colaF=f>2&&f<9;E.tc=.86;E.tlg=f>2&&f<8?.12:.5;E.w=f*.5;E.lg=.08;E.lu={m:f>2&&f<8?1:0,a:1,w:f/12,n:.03};E.ru.g=f*.25;
 E.despues=function(L,E,B,H){if(f===4||f===5||f===6)barrido(L,[[232,120,2,252,170,8,230,212,12],[246,176,2,200,218,10,110,216,15],[200,218,1,90,214,6,36,170,3]][f-4],LUZ,{sb:1});if(f===5){destello(L,44,176,30,24,9,4,LUZ);rafaga(L,44,176,8,24,48,5,ORO,3)}if(f>4&&f<10){var t=(f-5)/5;aro(L,128,218,120,.3+t*.68,LUZ,3);astillas(L,70,206,8,64,t+.1,6)}};return E};
/* ── especial: las ruedas salen a órbita, las alas se abren y los signos se prenden en orden ── */
D2.esp=function(f,n,E,w){var S={cz:{p:[130,116,66],yw:-.1,pi:.08,ro:-.04,ab:0,par:[.98,.98],cj:0},nu:{ap:1.02,gi:0},al:{s:.34,sI:.06,sD:.06,kI:.92,kD:.92,ab:.96,l:.96,cu:-.1},pe:{ab:1.2,ti:-.1,l:1.2}},v=f>=4&&f<=8,q=(f-4)/5;E=anima(E,[[-1,{}],[1.2,{cz:{p:[130,134,70],pi:-.2,ab:.02,par:[.8,.8]},al:{s:-.4,cu:.5,ab:.9},nu:{ap:.88,y:114},pe:{ab:.6,ti:.7}},"o"],[3.3,S,"x"],[8.4,S],[9.4,{cz:{p:[130,120,86],ab:.75,par:[.05,.05]},al:{s:-.1,cu:.4}},"o"],[11.7,{},"io"]],f);E.lu=v?{m:.5,a:1,w:q,n:.05}:{m:0,a:1,w:q,n:.03,h:f<4?[0,4,14,44][f]:f>9?0:99};E.fr=v?(f%2?1.5:1.2):1;E.w=v?q*TAU:f*.4;E.fa=v?PASO*q:0;
 var k=[0,.1,.5,1,1,1,1,1,1,.6,.25,0][f],gi=v?q*TAU/3:f<4?-.6*(1-f/4):TAU/3*0;E.ru={g:f*.4,o:[1,1,1],a:1,r:1-.12*k,dx:[],dy:[],p:0,frente:0};RUE.forEach(function(d,i){var a=-2.55+i*TAU/3+gi+(f>8?(f-9)*.2:0),X=132+cos(a)*103,Y=104+sin(a)*84;E.ru.dx.push((X-(E.nu.x+d[0]*E.nu.ap))*k);E.ru.dy.push((Y-(E.nu.y+d[1]*E.nu.ap))*k)});
 E.antes=function(L,E){if(f<3||f>10)return;for(var i=0;i<14;i++){var a=i/14*TAU+.1,l=(v?70+12*sin(q*TAU+i*1.9):60),r=116+((i+f)%2)*8;L.poly([132+cos(a-.03)*l,106+sin(a-.03)*l*.9,132+cos(a)*r,106+sin(a)*r*.86,132+cos(a+.03)*l,106+sin(a+.03)*l*.9],LUZ,i%2?2:1,{fx:1,li:-1})}};
 E.despues=function(L,E){if(f<3||f>10)return;for(var i=0;i<6;i++){var u=md((v?q:f*.2)+i/6,1),a=i/6*TAU+u*1.2+.4,x=132+cos(a)*(90+u*20),y=112+sin(a)*70-u*20;if(x<12||x>252||y<12||y>216||u>.9)continue;signo(L,x,y,i*2+1,LUZ,u<.2?1:u<.7?3:2,{fx:1})}};return E};
/* ── agotada: casi toca el piso, las alas cuelgan y las ruedas se le van apagando ── */
D2.tired=function(f,n,E,w){var b=(1-cos(w))*.5;E=anima(E,[[0,{cz:{p:[124,158,76],yw:-.32,pi:-.18,ro:.2,ab:.18,par:[.76,.72],fe:.1,mx:-.1,my:-.6,cj:-.2},nu:{x:132,y:119,gi:.1,ap:.92,ch:.9,r:.96},al:{s:-.7,sI:0,sD:0,cu:.7,ab:.82,l:.88,cae:.7},pe:{ab:.95,ti:.4,cae:1,al:16,vi:.3},ta:[168,202,2,8.4, 190,209,8,7.6, 210,204,12,6.4, 224,194,14,5.2],le:[.8,-.1,-.4]}]],0);E.w=w;E.cz.p[1]-=b*3.4;E.nu.y-=b*3;E.al.s+=b*.1;E.cz.ab+=b*.1;E.le[1]=sin(w)*.12;E.lu={m:f%5===1?.4:0,a:.5,w:w/TAU,n:.03};E.fr=f%5===1?1:.3;E.ru={g:sin(w)*.1,o:[f%5===1?1:.2,.1,f===6?.8:.2],p:0,a:1};E.fa=0;
 E.despues=function(L){[[60,14,VIO,0,TUR],[206,10,MAG,.4,ORO],[132,8,TUR,.7,VIO]].forEach(function(q,i){var u=md(f/n+q[3],1),x=q[0]+sin(u*TAU+i)*14,y=q[1]+u*u*60+u*[120,120,50][i],a=.4+sin(u*TAU*1.5+i+1.2)*.7+(i?PI*.6:0);if(u<.04||u>.94)return;pl(L,[x-cos(a)*15,y-sin(a)*15,x,y+2.5,x+cos(a)*15,y+sin(a)*15],6,q[2],{pt:[q[4],.7],se:i})})};return E};
D2.hit=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[142,104,40],yw:-.02,pi:.28,ro:.3,ab:.6,par:[1,1],ca:.3},nu:{x:140,y:100,gi:.12,ap:1.08},al:{s:.55,cu:-.7,l:1.02},pe:{ab:1.2,ti:-.3}}],[1,{cz:{p:[136,110,52],ro:.16,ab:.42,par:[1,1]},nu:{x:136,gi:0},al:{s:.2,cu:.3},pe:{ab:.8,ti:.6}},"o"],[2,{cz:{p:[126,126,84],ro:-.22,ab:.3,par:[.6,.6]},nu:{y:110}},"io"],[3,{cz:{par:[.45,.45]}},"io"]],f);E.w=f;E.lu={m:f<2?1:0,a:1,w:0,n:.05};
 E.despues=function(L,E,B,H,G){var c=CAM.pro(G.K.M.w(-30,2,40)),i;if(f===0){destello(L,c[0],c[1],26,24,9,2,MAF);rafaga(L,c[0],c[1],8,22,46,5,LUZ,3)}for(i=0;i<4;i++){var t=.2+f*.22,a=-2.9+i*.6,x=c[0]+cos(a)*76*t,y=c[1]-30+sin(a)*60*t+t*t*50,b=a+f*.9;if(x>14&&x<250&&y>14)pl(L,[x-cos(b)*7,y-sin(b)*7,x,y,x+cos(b)*7,y+sin(b)*7],3.2,[MAG,TUR,VIO,ORO][i],{fi:2,se:i})}};return E};
/* ── burla: se mece de cabeza dentro del nudo con la lengua de fuera ── */
D2.burla=function(f,n,E,w){var J={cz:{p:[122,120,86],yw:-.3,pi:.02,ro:.34,ab:.34,par:[.2,.62],fe:.25,mx:-.4,my:-.2,cj:-.3},nu:{gi:.12},al:{s:.26,cu:-.1},pe:{ab:1.05,ti:.05,vi:1.6}};E=anima(E,[[-1,{}],[2,J,"x"],[9.6,J],[11.8,{},"io"]],f);var q=f>1&&f<10;E.le=[[0,.3,1,1.4,1.45,1.4,1.45,1.4,1.3,.9,.3,0][f],q?sin(f*2.1)*.9:0,[0,.2,.6,.8,.5,.8,.5,.8,.5,.5,.2,0][f]];if(q){E.cz.ro+=sin(f*1.05)*.16;E.cz.p[1]+=sin(f*2.1)*2;E.al.s+=sin(f*1.57)*.14}E.w=f*.55;E.lu={m:0,a:1,w:f/6,n:.06};E.ru.g=f*.26;return E};
/* ── transformación: el jade se levanta en espiral, se anuda y se pinta de noche; las alas revientan al final ── */
function remuestra(S,N){var q=sp(S,4,0,8),n=q.length/4,T=[0],i,o=[];for(i=1;i<n;i++)T.push(T[i-1]+Math.hypot(q[i*4]-q[i*4-4],q[i*4+1]-q[i*4-3],q[i*4+2]-q[i*4-2]));for(i=0;i<N;i++){var s=T[n-1]*i/(N-1),a=0,b=n-1;while(b-a>1){var m=(a+b)>>1;if(T[m]<=s)a=m;else b=m}var t=(s-T[a])/((T[a+1]-T[a])||1);for(m=0;m<4;m++)o.push(mz(q[a*4+m],q[a*4+4+m],t))}return o}
/* mezcla dos espinas dándoles vuelta alrededor del centro para que el cambio se enrosque y no se cruce en línea recta */
function enrosca(A_,B_,t,vu,cx,cy){var o=[],i,n=A_.length/4,s=sin(PI*t);for(i=0;i<n;i++){var x=mz(A_[i*4],B_[i*4],t)-cx,y=mz(A_[i*4+1],B_[i*4+1],t)-cy,a=s*vu*(.5+i/n),c=cos(a),z=sin(a);o.push(cx+(x*c-y*z)*(1-s*.18),cy+(x*z+y*c)*(1-s*.18),mz(A_[i*4+2],B_[i*4+2],t)+s*sin(i/n*TAU*2)*24,mz(A_[i*4+3],B_[i*4+3],t))}return o}
D2.entra=function(f,n,E,w){var t=[0,0,.08,.3,.6,.86,1,1,1,1,1,1,1,1][f],pq=[0,0,.12,.4,.75,1.1][f],E1=base1(0),B0=base2(0);E.w=f*.5;
 E=anima(E,[[0,{cz:asi(E1.cz,{ab:.1,par:[.9,.9]})}],[1.6,{cz:{p:[170,128,40],yw:.4,pi:.3,ro:-.1,k:1.08,ab:.5,par:[.05,.05]}},"o"],[3.4,{cz:{p:[150,96,30],yw:.1,pi:.3,ro:-.3,k:.96,ab:.3,par:[.8,.8]}},"io"],[5.6,{cz:{p:[128,118,50],yw:-.3,pi:-.1,ro:.1,k:.84,ab:.03,par:[1,1],ca:.3},al:{s:-.5,cu:.9,l:.1,ab:.5},nu:{ap:.82,gi:-.9},pe:{ab:.4,ti:.9}},"io"],[7,{cz:{p:[128,126,60],pi:-.24,ab:.02,par:[1,1]},al:{s:-.6,cu:.8,l:.35,ab:.7},nu:{ap:.88,gi:-.5},pe:{ab:.5,ti:.8}},"io"],[8.6,{cz:{p:[128,112,84],pi:.16,ro:-.1,ab:.98,par:[.03,.03]},al:{s:.42,cu:-.4,l:1.02},nu:{ap:1.08,gi:-.1},pe:{ab:1.2,ti:-.1,l:1.1}},"x"],[10.6,{cz:{p:[128,114,84],pi:.12,ab:.85,par:[.05,.05]},al:{s:.2,cu:.2},nu:{ap:1.04,gi:-.16},pe:{ab:1.1,ti:0}}],[13,{},"io"]],f);
 E.lu={m:f<12?1:0,a:1,w:0,n:.03};E.fr=f<12?1.5:1;E.plg=f<9?.5:null;E.lg=0;var ro=mx(0,mn(1,(f-3)/4));E.ru={g:f*.5,o:[1,1,1],a:1,p:0,r:f<3?0:mn(1,ro*1.1),dx:[0,0,0].map(function(v,i){return(1-ro)*[-20,30,0][i]}),dy:[0,0,0].map(function(v,i){return(1-ro)*(150-RUE[i][1])})};
 if(f<6){var a=E1.cz,S1=[a.p[0]-14,a.p[1]+8,30,26].concat(E1.co),K=[E.cz.p[0],E.cz.p[1]+4,E.cz.p[2]-26,24];
  E.otra=function(L,E,H,f){var N=26,Q1=remuestra(S1,N),E2=asi(B0,{nu:asi(B0.nu,{ap:E.nu.ap,gi:mn(B0.nu.gi,E.nu.gi)})}),Q2=remuestra(espina2(function(){return E2},E2),N),S=enrosca(Q1,Q2,t,-1.5,132,120),i,k;for(k=0;k<3;k++){var u=[1,.62,.25][k];for(i=0;i<3;i++)S[k*4+i]=mz(S[k*4+i],K[i],u*(f?1:0))}
   var B=espinaZ(S,{dor:dorA}),ha=B.L*mn(1,mx(0,1-pq)),op={lu:function(){return 1},co:f*.2};
   /* columna de luz */if(f>0){var wd=[0,18,42,64,72,60][f];L.f(function(x,y){var v=ab(x-132-sin(y*.05+f)*4)/wd;return v<1&&hh(fl(x/3),fl((y+f*22)/26),4)>.35+v*.5},[132-wd,6,132+wd,222],LUZ,function(x){return ab(x-132)<wd*.45?2:1},{fx:1,li:-1})}
   losas1(L,{es:f<3?[[44,205,30-f*6,0],[37,118-f*4,22-f*5,1],[52,44-f*6,16-f*4,2]].filter(function(q){return q[2]>6}):[],lu:{w:0}});
   if(f>2)ruedas(L,E,H);colaP(L,B,1,{w:f,f:pq>.1?COL2:null});
   /* de la cola a la cabeza se va pintando de noche */
   var g1=cuerpoZ(L,B,asi(op,{P:PI2,de:ha}));if(ha>.5)cuerpoZ(L,B,asi(op,{P:PI1,ha:ha,nl:[g1]}));
   var hh_=function(k){return E},no=pq>.9;if(!no){penacho(L,CAM,hh_,ABA1.map(function(q){return[q[0],q[1]*(1-f*.12),q[2]*(1-f*.08),q[3],q[4]]}),{ti:.5});penacho(L,CAM,hh_,ABB1.map(function(q){return[q[0],q[1]*(1-f*.1),q[2]*(1-f*.06),q[3],q[4]]}),{ti:.36})}else{penacho(L,CAM,hh_,ABA2,{ti:.34})}
   cabeza(L,CAM,E.cz,no?PI2:PI1,{fr:1.5});if(f>1)brillos_(L,132,120,110,96,10,f*.17,5,LUZ);if(f===5)aroN(L,E.cz.p[0],E.cz.p[1],70)}}
 E.antes=function(L,E){if(f===8||f===9)rafaga(L,132,106,16,70,128,f,LUZ,2)};
 E.despues=function(L,E,B,H,G){if(f>5&&f<8)brillos_(L,132,120,110,96,10,f*.17,5,LUZ);if(f>7&&f<12){var c=CAM.pro(G.K.M.w(0,-14,40));rafaga(L,c[0],c[1],13,56+(f%2)*6,98,f,LUZ,3);aro(L,132,218,122,(f-7)*.24,LUZ,3)}};return E};
function brillos_(L,x,y,rx,ry,n,t,se,R){for(var i=0;i<n;i++){var u=md(t+i/n,1),a=hh(i,se,1)*TAU,X=x+cos(a)*rx*(.5+.5*hh(i,se,2)),Y=y+sin(a)*ry*.5-u*ry*.9,q=4.6*sin(PI*u)*(.6+hh(i,se,3)*.6);if(q<1.4||X<9||X>254||Y<9||Y>222)continue;chispa_(L,X,Y,q,R||LUZ)}}
function aroN(L,x,y,r){L.f(function(X,Y){var d=Math.hypot(X-x,Y-y);return ab(d-r)<1.6&&hh(fl(at(Y-y,X-x)*6),r,3)>.25},[mx(3,x-r-3),mx(3,y-r-3),mn(260,x+r+3),mn(228,y+r+3)],LUZ,2,{fx:1,li:-1})}
/* ── derrota: las alas se hacen piedra primero, el nudo se afloja y todo cae ── */
D2.ko=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[140,106,50],ro:.24,ab:.6,par:[.9,.6]},nu:{x:138,gi:.1},al:{s:.5,cu:-.6}}],[1.4,{cz:{p:[122,132,84],ro:-.3,ab:.3,par:[.5,.8]},nu:{x:128,gi:-.3},al:{s:-.2,cu:.6}},"io"],[3.2,{cz:{p:[128,146,80],ro:-.04,pi:-.2,ab:.06,par:[1,1],cj:-.3},nu:{x:132,y:118,gi:-.06,ap:.98},al:{s:-.3,cu:.4,sI:.1,sD:.1},pe:{ab:1,ti:.3,cae:.6,al:8}},"o"],[12,{cz:{p:[128,148,80],ro:-.02,pi:-.22,ab:.05,par:[1,1],cj:-.3},nu:{x:132,y:120,gi:-.04,ap:.98},al:{s:-.34,cu:.42,sI:.1,sD:.1},pe:{ab:1,ti:.3,cae:.7,al:8}}]],f);E.w=mn(f,3)*.5;E.lg=0;E.fa=0;E.lu={m:f<4?(f%2?1:0):0,a:0,w:0,n:.04};E.ru={g:f*.1,o:f<4?[1,1,1]:[0,0,0],p:0,a:1};E.fr=f<4?1:0;E.piedra=[0,0,.1,.36,.7,1.4,1.4,1.4,1.4,1.4,1.4,1.4][f];E.pop={v:function(x,y){return 1-Math.hypot((x-128)/140,(y-146)/140)}};E.cae=f>5?(f-5)/6:0;E.cop={or:function(x,y){return .75-Math.hypot(x-128,y-140)/220+y/700},cx:130,mon:40};E.fin=function(L,E,f){finKo(L,E,f,128,[VIO,MAG,ORO])};return E};
/* ═════════ 11 · FASE 3 · EL QUINTO SOL ═════════ enroscada en un aro solar calado; las plumas arden como rayos y la cabeza se asoma por arriba, inclinada sobre ti */
var RIM3=["#3a0a18","#ff901e","#ffd04a"],SAN=["#2a0616","#5e0f26","#a01c26","#de4c14","#ff901e"];/* pluma de brasa */
/* so={x,y centro, gi giro, r tamaño, am cuánto abraza, ve vueltas, fa fase}. Punto u (0..1) de la espiral: por delante, por afuera, por detrás y por el hueco */
function aroP(u,N){var a=-PI/2+.55+u*5.45+(N.gi||0),p=PI*.5+u*(N.ve||5.5)*TAU+(N.fa||0),k=N.r==null?1:N.r,R=(65+cos(p)*26*(N.am==null?1:N.am))*k;return[N.x+cos(a)*R,N.y+sin(a)*R*.96,sin(p)*24,mz(14.6,8,u)*(N.gr||1)]}
function base3(w){var b=sin(w),c=sin(w-.9);return{w:w,cz:{p:[142+c*.8,85+b*2.2,100],yw:.26+sin(w-1)*.02,pi:-.34+c*.02,ro:.08+c*.015,k:1.02,ab:.4+b*.03,par:[.32,.32],fe:.08,mx:.1,my:-.4,cj:.15,pu:0,ca:0},
 cu:[128,106,54,18.5],so:{x:132,y:126,gi:0,r:1,am:1+sin(w-.6)*.03,ve:5.5,fa:sin(w-.5)*.1,lz:0},ra:{l:1,p:1,cae:0,vi:1,b:0},
 pe:{ab:1,ti:0,cae:0,al:0,l:1,vi:1},le:[0,0,0],lu:{m:0,a:1,w:w/TAU,n:.02},fr:1,fa:0,tw:0,ta:[92,206,30,9, 60,200,40,8, 36,180,46,7, 24,152,48,6]}}
/* lengüeta de lumbre en la punta de una pluma: tres planos que se doblan */
function lumbre(L,x,y,a,l,w,ph,op){if(l<3)return;var o={fx:1,li:-1,D:3};for(var k in op||{})o[k]=op[k];[[1,2],[.72,3],[.42,4]].forEach(function(q){var l2=l*(1-(1-q[0])*.6),b=a+sin(ph)*.22,c=a+sin(ph-1.3)*.5;L.tubo([x-cos(a)*w*.4,y-sin(a)*w*.4,w*q[0]*.8,x+cos(b)*l2*.42,y+sin(b)*l2*.42,w*q[0]*.86,x+cos(b)*l2*.7+cos(c)*l2*.12,y+sin(b)*l2*.7+sin(c)*l2*.12,w*q[0]*.42,x+cos(b)*l2*.7+cos(c)*l2*.34,y+sin(b)*l2*.7+sin(c)*l2*.34,.4],FUE,q[1],o)})}
/* rayos: plumas de brasa alrededor del aro; p cuántas ya prendieron, en orden desde arriba */
var NRA=16;function rayos(L,E,H,o){o=o||{};var i,q=[];for(i=0;i<NRA;i++)if(i<NRA*E.ra.p-.01)q.push(i);q.sort(function(a,b){return a%2-b%2});q.forEach(function(i){var N=E.so,R=E.ra,a=-PI/2+(i+.5)/NRA*TAU+(N.gi||0),lar=i%2,ab_=mx(0,sin(a)),l=(lar?42:31)*R.l*(1+.09*sin(E.w*1+i*2.4)*R.vi)*(1-.28*ab_),x=N.x+cos(a)*74*N.r,y=N.y+sin(a)*71*N.r,F=H(1.6),da=((F.so.gi||0)-(N.gi||0))*.8,b=a+da+sin(E.w-i*.9)*.1*R.vi,cx=(R.cae||0);if(l<4)return;
  var ex=x+cos(b)*l,ey=y+sin(b)*l+cx*l*.8,mx_=x+cos(a)*l*.5,my_=y+sin(a)*l*.5+cx*l*.2,at_=at(ey-my_,ex-mx_);if(R.lum!==0)lumbre(L,ex-cos(at_)*5,ey-sin(at_)*5,at_,(lar?17:13)*mn(1.2,R.l)*(1+.2*sin(E.w*2+i*1.7)),lar?5.4:4.4,E.w+i*1.9,{sb:0});
  pl(L,[x-cos(a)*10,y-sin(a)*10,x,y,mx_,my_,ex,ey],lar?9.4:7.6,lar?SAN:MAG,{pt:[FUE,.6],se:i,nb:5,b:R.b||0})})}
/* aro solar: tres bandas labradas con dibujo propio. Afuera, dientes; en medio, doce ventanas con su signo; adentro, una cuerda de puntos. lz 0..1 brillo · v función de cada ventana */
function disco3(L,N,o){o=o||{};var x=N.x,y=N.y,R1=82*N.r,R0=47*N.r,ky=.96,gi=N.gi||0,lz=N.lz||0;if(R1<8)return;function dd(X,Y){return Math.hypot(X-x,(Y-y)/ky)}
 var g=L.f(function(X,Y){var d=dd(X,Y);return d<R1&&d>R0||dd(X-2.4,Y-3)<R1&&dd(X-2.4,Y-3)>R0+2},[x-R1-1,y-R1-1,x+R1+5,y+R1+6],BRO,function(X,Y){var d=dd(X,Y)/N.r;if(d>=82||d<=47)return 1;var an=at(Y-y,X-x)-gi,li=-.62*(X-x)/R1-.74*(Y-y)/R1;
  if(d>78)return li>-.1?4:3;if(d>76.6)return 0;if(d>69){var z=md(an/TAU*48,1);return z<.5?(li>-.2?3:2):(d>74?1:2)}if(d>67.6)return 0;
  if(d>54.4){z=md(an/TAU*12,1);if(z<.05||z>.95)return 0;if(z<.13||z>.87||d>65.8||d<56.2)return li>0?4:3;return 1}
  if(d>53)return 0;if(d>49.4){z=md(an/TAU*36,1);return z<.4?4:2}return li<0?4:2},{li:0});
 for(var i=0;i<12;i++){var a=gi+(i+.5)/12*TAU,X=x+cos(a)*61*N.r,Y=y+sin(a)*61*ky*N.r,v=o.v?o.v(i):0;if(N.r<.9)continue;if(v>.6)L.f(function(p,q){var d=dd(p,q)/N.r,z=md((at(q-y,p-x)-gi)/TAU*12,12);return d<65.8&&d>56.2&&fl(z)===i&&z-i>.13&&z-i<.87},[X-14,Y-14,X+14,Y+14],FUE,1,{en:g});signo(L,X,Y,i*2+1,v>.3?FUE:BRO,v>.6?4:v>.3?3:3,{en:g})}
 return g}
var ABA3=[],ABB3=[];(function(){for(var i=0;i<9;i++){var u=i/8*2-1;ABA3.push([u*88,37-u*u*4,8.4,i%2?SAN:MAG,{pt:[FUE,.58]}])}for(i=0;i<8;i++){u=i/7*2-1;ABB3.push([u*84,23-u*u*3,6.4,i%2?ORO:TUR,{fi:2}])}})();
var COL3=[[-.85,24,5,MAG],[.85,24,5,MAG],[-.45,31,5.6,SAN],[.45,31,5.6,SAN],[0,38,6.4,FUE]];
function espina3(H,E){var S=espinaH(function(){return asi(E,{co:[]})},0,[0,-6,-24,25]),i,n=34,m=E.cu.length/4;for(i=0;i<m;i++){var c=H(.4+i*.4).cu;S.push(c[i*4],c[i*4+1],c[i*4+2],c[i*4+3])}
 for(i=0;i<n;i++){var u=i/(n-1),F=H(i*.05),p=aroP(u,F.so);if(E.tw&&i>=n-10){var k=(i-(n-10))/9,T=H(E.tlg?k*E.tlg:k*.5).ta,j=mn(T.length/4-1.001,k*(T.length/4-1)),a=fl(j),t=j-a,z=E.tw*mn(1,(i-(n-11))/3);for(var q=0;q<4;q++)p[q]=mz(p[q],mz(T[a*4+q],T[a*4+4+q],t),z)}S.push(p[0],p[1],p[2],p[3])}return S}
function dor3(N){return function(x,y,z){var dx=x-N.x,dy=y-N.y,l=Math.hypot(dx,dy)||1;return[dx/l*.4,dy/l*.4,.9]}}
function lumP(L,B,E,k){/* cola: abanico y su lumbre */var c=B.en(B.L,0),a=at(c[6],c[5]);if(E.ra.lum!==0)lumbre(L,c[0]+cos(a)*36*k,c[1]+sin(a)*36*k,a,18*k,6*k,E.w*1+2);colaP(L,B,k,{w:E.w,f:COL3})}
function cuerpo3(L,E,H,f){if(E.otra){E.otra(L,E,H,f);return}var S=E.S||espina3(H,E),B=espinaZ(S,{D:8,dor:dor3(E.so)}),PI_=PI3,op={P:PI_,lu:luzS(E.lu),co:E.lu.w,fa:E.fa||0},zc=4,tc=E.colaF?B.L*(E.tc||.8):1e9;if(E.antes)E.antes(L,E,B,H);
 rayos(L,E,H);var vv=luzS(asi(E.lu,{n:0,w:0})),lw=E.lu.w;
 var g0=cuerpoZ(L,B,asi(op,{ha:tc,cl:function(x,y,i){return B.Z[i]<zc}}));disco3(L,E.so,{v:E.ven||function(i){var u=md(lw-i/12,1);return mx(E.lu.m||0,u<.12?1:u<.2?.5:0)}});
 if(!E.colaF)lumP(L,B,E,.8);
 var g1=cuerpoZ(L,B,asi(op,{de:2.4,ha:tc,cl:function(x,y,i){return B.Z[i]>=zc},nl:[g0],so:[3,4,1]}));
 penacho(L,CAM,H,ABA3,{ti:.4,cu:.3,lg:E.plg,lum:E.ra.lum===0?0:9});penacho(L,CAM,H,ABB3,{ti:.24,ra:[24,18,2,-18],lg:E.plg});
 cuerpoZ(L,B,asi(op,{ha:2.4,so:[2,4,1],nl:[g1]}));
 var G=cabeza(L,CAM,E.cz,PI_,{fr:E.fr,lengua:lenguaE(E)});if(E.colaF){lumP(L,B,E,1.15);cuerpoZ(L,B,asi(op,{de:tc,so:[3,6,1]}))}if(E.despues)E.despues(L,E,B,H,G)}
/* ═════════ 11b · FASE 3 EN MOVIMIENTO ═════════ */
var AN3={cz:{p:[150,92,46],yw:.1,pi:.02,ro:-.14,ab:.03,par:[.5,.5],fe:.3,mx:.2,my:-.3,cj:.4},cu:[140,116,20,18],so:{am:.84,gi:-.16},ra:{l:.52,vi:1.6},pe:{ab:.55,ti:.7,l:.9}},
 ME3={cz:{p:[138,104,112],yw:.12,pi:.12,ro:.02,k:1,ab:1.02,par:[.05,.05],fe:0,mx:0,my:-.2,cj:.4},cu:[142,96,60,19],so:{am:1.06,gi:.04,y:122},ra:{l:1.24,vi:1.4},pe:{ab:.8,ti:.8,l:1}},
 GO3={cz:{p:[132,152,118],yw:.1,pi:-.32,ro:.1,k:1,ab:.02,par:[.85,.85],fe:.4,mx:0,my:0,cj:.4,ca:.5},cu:[148,104,80,20],so:{am:1.02,gi:.12,y:130},ra:{l:.86,vi:1},pe:{ab:1.1,ti:-.1,l:1}};
D3.idle=function(f,n,E,w){var q=[0,0,0,0,0,0,0,.5,1,.7,.2,0][f];E.cz.par=E.cz.par.map(function(v){return mx(v,q)});E.cz.mx=[.1,.2,.35,.35,.2,0,-.2,-.35,-.35,-.25,-.1,0][f];E.fa=PASO*f/n;E.le=[[0,0,.35,.9,1,.9,.3,0,0,0,0,0][f],[0,0,0,.5,-.6,.5,-.2,0,0,0,0,0][f],[0,0,.1,.3,.5,.3,.1,0,0,0,0,0][f]];return E};
/* ── avanza: el sol rueda de un lado a otro y ella se asoma por encima ── */
D3.run=function(f,n,E,w){var s=sin(w),c=cos(w);E.so={x:132+s*7,y:126-ab(c)*5,gi:s*.24,r:1,am:1,ve:5.5,fa:0,lz:0};E.cz.p=[144+s*13,86-ab(cos(w-.5))*6,100];E.cz.ro=.06+c*.16;E.cz.yw=.22+c*.1;E.cz.ab=.2+ab(s)*.14;E.cz.par=[.2,.2];E.cz.mx=.4;E.cu=[130+s*9,106,54,18.5];E.ra={l:1.04,p:1,cae:0,vi:1.8,b:0};E.pe={ab:.8,ti:.5,cae:0,al:0,l:1,vi:1.7};E.fa=PASO*f/n*2;E.lu={m:0,a:1,w:w/TAU*2,n:.04};
 E.despues=function(L){[0,1].forEach(function(j){var t=md(f+j*6,12)/6,x=j?96:168;if(t<1)for(var i=0;i<5;i++){var a=-.4-i*.55,r=(14+hh(i,j,2)*22)*t,X=x+cos(a)*r*1.5,Y=219+sin(a)*r+t*t*8;if(Y<225)L.rec(rd(X),rd(Y),t<.5?3:2,t<.5?3:2,FUE,t<.5?4:3,{fx:1})}})};return E};
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.7,AN3,"o"],[7,AN3]],f);var v=f>=4?(f-4)/4:0,t=f>=3?tiembla(f,1.5):[0,0];E.cz.p=[E.cz.p[0]+t[0],E.cz.p[1]+t[1]*.7,E.cz.p[2]];E.w=f<4?f*.6:v*TAU;E.fa=PASO*(f<4?f*.12:v);E.lu={m:0,a:1,w:-(f<4?f*.12:v),n:-.04};E.fr=f<2?.4:f%2?1.5:1;E.ven=function(i){return f<2?0:(i<(f<4?(f-1)*4:12))?(f>3&&(i+f)%3===0?.5:1):0};if(f>3)E.cz.ab=.03+(f%2)*.05;
 E.despues=function(L,E,B,H,G){if(f<2)return;var i;for(i=0;i<12;i++){var a=i/12*TAU+.3,u=1-md((f<4?f*.25:v)+i*.37,1),q=52+u*72,X=E.so.x+cos(a)*q,Y=E.so.y-10+sin(a)*q*.9;if(X<8||X>256||Y<8||Y>222)continue;lumbre(L,X,Y,a,5+u*7,2.6,i)}var e=CAM.pro(G.K.M.w(-30,8,20));if(f>3)chispa_(L,e[0]+3,e[1]-5,f%2?9:6,LUZ)};return E};
/* ── mordida: se deja caer desde lo alto del sol ── */
D3.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,AN3,"o"],[2,AN3],[3,ME3,"o"],[4,entre(E,ME3,GO3,.5),"l"],[5,GO3,"i"],[6.6,GO3],[8.6,{cz:{p:[140,100,96],pi:-.1,ab:.2,par:[.5,.5]},pe:{ab:1.05,ti:.2},ra:{l:1.1}},"io"],[11.7,{},"io"]],f);if(f===4)E.cz.ab=.98;E.w=f*.7;E.lu={m:f>2&&f<8?1:0,a:1,w:f/12,n:.02};E.fa=PASO*f/12;
 E.antes=function(L,E){if(f===3||f===4)rafaga(L,E.so.x,E.so.y-10,16,70,130,f,FUE,3)};
 E.despues=function(L,E,B,H,G){var c=CAM.pro(G.K.M.w(2,-14,52));if(f===5){destello(L,c[0],c[1]+2,46,28,12,3,[FUE[1],FUE[2],FUE[3],FUE[4],FUE[5]]);rafaga(L,c[0],c[1]+2,14,48,92,4,FUE,4)}if(f===6)rafaga(L,c[0],c[1]+2,12,62,100,4,FUE,3);if(f>4&&f<10){var t=(f-5)/5;aro(L,132,218,118,.2+t*.75,ORO,3);astillas(L,c[0],206,10,76,t+.08,3,{R:BRO});for(var i=0;i<6;i++){var a=-2.7+i*.44,r=30+t*70,X=c[0]+cos(a)*r,Y=c[1]+sin(a)*r*.8+t*t*60;if(X>10&&X<254&&Y<218&&t<.9)lumbre(L,X,Y,-PI/2,12*(1-t),4*(1-t*.5),i+f)}}};return E};
/* ── coletazo: la cola se suelta del aro como látigo de lumbre ── */
D3.atb=function(f,n,E,w){var A={cz:{p:[154,86,80],yw:-.1,ro:.16,ab:.06,par:[.5,.5],mx:-.8,my:-.2},so:{gi:-.2,x:138},pe:{ab:.8,ti:.4},ta:[58,130,30,11, 34,96,50,10, 26,56,60,8.4, 50,28,60,6.4]},
  V={cz:{p:[142,88,96],yw:.2,ro:0,ab:.12,par:[.6,.6],mx:-.4,my:-.6},so:{gi:.04,x:132},pe:{ab:.7,ti:.6},ta:[48,170,60,12, 44,206,90,12, 84,214,110,10.4, 128,204,120,8]},
  G={cz:{p:[134,78,90],yw:.44,ro:-.06,pi:-.2,ab:.62,par:[.15,.15],mx:.7,my:-.5},so:{gi:.24,x:128},pe:{ab:1.05,ti:0},ta:[62,186,70,13, 122,210,116,13.4, 186,200,124,11.6, 226,166,124,9]},
  R_={cz:{p:[140,82,100],yw:.3,ro:.04,ab:.4,par:[.3,.3]},so:{gi:.1},ta:[56,178,40,11, 78,206,60,10, 116,212,70,8.4, 148,200,70,6.4]};
 E=anima(E,[[-1,{}],[1.7,A,"o"],[2.2,A],[3.4,V,"i"],[5,G,"i"],[6.3,G],[8.2,R_,"o"],[11.7,{},"io"]],f);E.tw=[.5,1,1,1,1,1,1,1,1,.8,.45,.15][f];E.colaF=f>2&&f<9;E.tc=.74;E.tlg=f>2&&f<8?.15:.4;E.w=f*.7;E.lu={m:f>2&&f<8?1:0,a:1,w:f/12,n:.02};
 E.despues=function(L,E,B,H){if(f===4||f===5||f===6)barrido(L,[[34,90,2,18,160,8,50,212,13],[24,170,2,90,216,11,196,212,15],[80,216,1,180,216,6,240,160,3]][f-4],FUE.slice(1),{sb:1});if(f===5){destello(L,228,166,28,24,9,4,[FUE[1],FUE[2],FUE[3],FUE[4],FUE[5]]);rafaga(L,226,166,8,24,44,5,ORO,3)}if(f>4&&f<10){var t=(f-5)/5;aro(L,136,218,120,.3+t*.66,ORO,3);astillas(L,200,206,8,60,t+.1,6,{R:BRO})}};return E};
/* ── especial: el sol completo. Los signos se prenden en orden y los rayos crecen ── */
D3.esp=function(f,n,E,w){var S={cz:{p:[138,84,84],yw:.06,pi:-.02,ro:-.02,ab:0,par:[.98,.98],cj:0},so:{am:1.06,gi:0},ra:{l:1.3,vi:1.4},pe:{ab:1.14,ti:-.05,l:1.12}},v=f>=4&&f<=8,q=(f-4)/5;E=anima(E,[[-1,{}],[1.2,{cz:{p:[144,100,70],pi:-.3,ab:.02,par:[.8,.8]},ra:{l:.5},pe:{ab:.6,ti:.7},so:{am:.86}},"o"],[3.3,S,"x"],[8.4,S],[9.4,{cz:{p:[142,78,104],pi:-.2,ab:.85,par:[.05,.05]},ra:{l:1.24}},"o"],[11.7,{},"io"]],f);E.lu=v?{m:.5,a:1,w:q,n:.04}:{m:0,a:1,w:q,n:.02,h:f<4?[0,8,24,60][f]:f>9?0:99};E.fr=v?(f%2?1.5:1.2):1;E.w=v?q*TAU:f*.6;E.fa=v?PASO*q:0;E.ven=function(i){var k=md(i+3,12);return f<4?(k<f*4?1:0):v?(md(k-f*2.4,12)<4?1:.5):f<11?.5:0};
 E.antes=function(L,E){if(f<3||f>10)return;var i,k;for(i=0;i<16;i++){var a=i/16*TAU+.2,l=v?112+8*sin(q*TAU+i*1.9):108,r=128+((i+f)%2)*6;L.poly([132+cos(a-.035)*92,122+sin(a-.035)*88,132+cos(a)*r,122+sin(a)*r*.86,132+cos(a+.035)*92,122+sin(a+.035)*88],FUE,i%2?3:2,{fx:1,li:-1})}};
 E.despues=function(L,E){if(f<3||f>10)return;for(var i=0;i<6;i++){var u=md((v?q:f*.2)+i/6,1),a=i/6*TAU+u*1.2,x=132+cos(a)*(88+u*24),y=118+sin(a)*84-u*16;if(x<12||x>252||y<12||y>216||u>.9)continue;signo(L,x,y,i*2+1,FUE,u<.2?3:u<.7?5:4,{fx:1})}};return E};
/* ── agotada: el sol se ladea, los rayos se vuelven brasa y ella cuelga del aro ── */
D3.tired=function(f,n,E,w){var b=(1-cos(w))*.5;E=anima(E,[[0,{cz:{p:[134,120,104],yw:.16,pi:-.34,ro:.26,ab:.2,par:[.76,.72],fe:.1,mx:.1,my:-.6,cj:-.2},cu:[146,100,60,18.5],so:{x:132,y:130,gi:.2,am:.94},ra:{l:.6,cae:.7,vi:.4,b:-1,lum:0},pe:{ab:.95,ti:.5,cae:1,al:16,vi:.3},le:[.85,.1,-.5]}]],0);E.w=w;E.cz.p[1]-=b*3.4;E.cz.ab+=b*.1;E.so.am+=b*.03;E.le[1]=sin(w)*.12;E.lu={m:f%5===1?.4:0,a:.5,w:w/TAU,n:.02};E.fr=f%5===1?1:.3;E.fa=0;E.ven=function(i){return f%5===1&&i%4===1?.5:0};
 E.despues=function(L){for(var i=0;i<9;i++){var u=md(f/n+i*.37,1),x=40+hh(i,3,2)*190+sin(u*TAU+i)*6,y=mz(80+hh(i,5,2)*90,60,u)-u*46;L.rec(rd(x),rd(y),u<.5?2:1,u<.5?2:1,FUE,u<.4?4:u<.7?3:2,{fx:1})}[[212,8,MAG,.2,FUE],[60,16,SAN,.7,FUE]].forEach(function(q,i){var u=md(f/n+q[3],1),x=q[0]+sin(u*TAU+i)*12,y=q[1]+u*u*60+u*110,a=.4+sin(u*TAU*1.5+i+1.2)*.7+(i?PI*.6:0);if(u<.04||u>.94)return;pl(L,[x-cos(a)*15,y-sin(a)*15,x,y+2.5,x+cos(a)*15,y+sin(a)*15],6,q[2],{pt:[q[4],.7],se:i})})};return E};
D3.hit=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[160,76,62],yw:-.1,pi:.2,ro:.34,ab:.62,par:[1,1],ca:.3},so:{x:139,gi:.16,am:1.1},ra:{l:1.2,vi:2},pe:{ab:1.18,ti:-.3}}],[1,{cz:{p:[152,82,74],ro:.18,ab:.42,par:[1,1]},so:{x:136,gi:.04},ra:{l:.8},pe:{ab:.8,ti:.6}},"o"],[2,{cz:{p:[138,92,100],ro:-.06,ab:.3,par:[.6,.6]},so:{x:130,gi:-.05}},"io"],[3,{cz:{par:[.45,.45]}},"io"]],f);E.w=f*1.4;E.lu={m:f<2?1:0,a:1,w:0,n:.05};
 E.despues=function(L,E,B,H,G){var c=CAM.pro(G.K.M.w(-26,-4,44)),i;if(f===0){destello(L,c[0],c[1],26,24,9,2,MAF);rafaga(L,c[0],c[1],8,22,46,5,FUE,4)}for(i=0;i<5;i++){var t=.2+f*.22,a=-2.9+i*.5,x=c[0]+cos(a)*80*t,y=c[1]-20+sin(a)*60*t+t*t*50,b=a+f*.9;if(x>14&&x<250&&y>14)pl(L,[x-cos(b)*7,y-sin(b)*7,x,y,x+cos(b)*7,y+sin(b)*7],3.2,[MAG,FUE,SAN,ORO,TUR][i],{fi:2,se:i})}};return E};
/* ── burla: se asoma por el hueco del sol y saca la lengua ── */
D3.burla=function(f,n,E,w){var J={cz:{p:[132,124,62],yw:.1,pi:-.04,ro:.2,k:.82,ab:.34,par:[.2,.62],fe:.25,mx:.4,my:-.2,cj:-.3},cu:[150,92,12,16],so:{am:.98},pe:{ab:1,ti:.05,vi:1.6,l:.8}};E=anima(E,[[-1,{}],[2.4,J,"x"],[9.2,J],[11.8,{},"io"]],f);var q=f>2&&f<10;E.le=[[0,0,.5,1.3,1.5,1.45,1.5,1.45,1.3,.7,.2,0][f],q?sin(f*2.1)*.9:0,[0,0,.4,.6,.3,.6,.3,.6,.4,.3,.1,0][f]];if(q){E.cz.ro=sin(f*1.05)*.26;E.cz.p[1]+=sin(f*2.1)*2;E.so.gi+=sin(f*1.05)*.08}E.w=f*.6;E.lu={m:0,a:1,w:f/6,n:.04};return E};
/* ── transformación: las tres ruedas se juntan, revienta el sol y ella se le enrosca ── */
D3.entra=function(f,n,E,w){var t=[0,0,.05,.35,.72,.95,1,1][mn(f,7)],B2=base2(0),B3=base3(0);E.w=f*.7;E.sol=1;
 E=anima(E,[[0,{cz:asi(B2.cz,{par:[.9,.9],ab:.05}),cu:[128,110,40,18]}],[1.6,{cz:{p:[130,112,70],yw:-.2,pi:.26,ro:-.06,k:.88,ab:.7,par:[.04,.04]}},"o"],[3.4,{cz:{p:[134,122,60],yw:0,pi:-.2,ro:.1,k:.88,ab:.04,par:[1,1],ca:.3}},"io"],[5.4,{cz:{p:[142,112,70],yw:.2,pi:-.3,ro:.16,k:.94,ab:.02,par:[1,1]},so:{r:1.04,am:.8,gi:-.5},ra:{l:.3},pe:{ab:.4,ti:.9}},"io"],[7,{cz:{p:[146,98,84],pi:-.36,ro:.12,ab:.02,par:[1,1]},so:{r:1,am:.94,gi:-.16},ra:{l:.7},pe:{ab:.5,ti:.8}},"io"],[8.6,{cz:{p:[140,80,100],yw:.18,pi:-.04,ro:-.04,ab:1,par:[.03,.03]},so:{am:1.08,gi:.03},ra:{l:1.32,vi:1.6},pe:{ab:1.16,ti:-.05,l:1.08}},"x"],[10.8,{cz:{p:[141,80,102],pi:-.1,ab:.85,par:[.05,.05]},ra:{l:1.2},pe:{ab:1.1,ti:0}}],[13,{},"io"]],f);
 E.lu={m:f<12?1:0,a:1,w:0,n:.02};E.fr=f<12?1.5:1;E.plg=f<9?.5:null;E.ra.p=[0,0,0,0,0,0,.3,.72,1,1,1,1,1,1][f];E.ven=function(i){return f<12?1:0};
 if(f<6){E.otra=function(L,E,H,f){var sR=[0,0,.16,.6,.92,1.04][f],So=asi(E.so,{r:sR,y:[126,126,126,126,126,126][f],gi:f*.3,lz:1}),h1=function(){return b2},al=[1,.96,.7,.3,.08,0][f],b2=asi(B2,{al:asi(B2.al,{l:al,s:[.1,.5,-.3,-.7,-1,-1][f],cu:[0,-.5,.5,.8,.8,.8][f]}),nu:asi(B2.nu,{ap:[1,1.06,.96,.9,.9,.9][f]}),w:f*.6,cz:E.cz}),i,PC=f<4?PI2:PI3;
   var N=40,Q1=remuestra(espina2(h1,b2),N),E3=asi(B3,{cz:E.cz,cu:E.cu,so:asi(E.so,{r:1,am:.9,gi:E.so.gi||0,ve:5.5,fa:0,x:132,y:126})}),Q2=remuestra(espina3(function(){return E3},E3),N),S=enrosca(Q1,Q2,t,1.4,132,122);
   if(f>1){var R=[0,0,40,96,122,126][f];for(i=0;i<18;i++){var a=i/18*TAU+f*.21;L.poly([132+cos(a-.05)*R*.4,124+sin(a-.05)*R*.4,132+cos(a)*R,124+sin(a)*R*.86,132+cos(a+.05)*R*.4,124+sin(a+.05)*R*.4],FUE,i%2?3:2,{fx:1,li:-1})}}
   if(al>.12)alas(L,b2,h1);var B=espinaZ(S,{D:8,dor:t>.5?dor3(E.so):dor2(B2.nu)}),op={P:PC,lu:function(){return 1},co:f*.2},g0=cuerpoZ(L,B,asi(op,{cl:function(x,y,i){return B.Z[i]<0}}));
   if(sR>.1)disco3(L,So,{v:E.ven});
   if(f<4){var k=[0,.3,.85,1][f],E9={nu:b2.nu,ru:{g:f*.9,o:[1,1,1],r:1-.5*k,p:0,dx:RUE.map(function(d){return-d[0]*k}),dy:RUE.map(function(d){return(-d[1]+16)*k})}};if(f<3)ruedas(L,E9,function(){return E9})}
   colaP(L,B,.85,{w:f,f:f<4?COL2:COL3});var g1=cuerpoZ(L,B,asi(op,{cl:function(x,y,i){return B.Z[i]>=0},nl:[g0],so:[2,4,1]}));
   var hh_=function(){return E};if(f<4)penacho(L,CAM,hh_,ABA2,{ti:.34+f*.2});else penacho(L,CAM,hh_,ABA3.map(function(q){return[q[0],q[1]*.7,q[2],q[3],q[4]]}),{ti:.5});cabeza(L,CAM,E.cz,PC,{fr:1.5});
   if(f===3){var c=[132,124];destello(L,c[0],c[1],112,100,14,5,[FUE[2],FUE[3],FUE[4],FUE[5],MAF[4]])}if(f===4)rafaga(L,132,124,18,84,128,3,FUE,5)}}
 E.antes=function(L,E){if(f>5&&f<10){var R=126,i;for(i=0;i<18;i++){var a=i/18*TAU+f*.21;L.poly([132+cos(a-.04)*70,124+sin(a-.04)*70,132+cos(a)*R,124+sin(a)*R*.86,132+cos(a+.04)*70,124+sin(a+.04)*70],FUE,(i+f)%2?3:2,{fx:1,li:-1})}}};
 E.despues=function(L,E,B,H,G){if(f>7&&f<12){var c=CAM.pro(G.K.M.w(0,-14,40));rafaga(L,c[0],c[1],13,60+(f%2)*6,104,f,FUE,4);aro(L,132,218,122,(f-7)*.24,ORO,3)}};return E};
/* ── derrota: se apaga rayo por rayo, se hace piedra con todo y sol, y cae ── */
D3.ko=function(f,n,E,w){E=anima(E,[[0,{cz:{p:[156,74,70],ro:.3,ab:.6,par:[.9,.6]},so:{x:138,gi:.12},ra:{l:1.2}}],[1.4,{cz:{p:[132,94,104],ro:-.16,ab:.3,par:[.5,.8]},so:{x:128,gi:-.1},ra:{l:.8}},"io"],[3.2,{cz:{p:[138,108,104],yw:.14,ro:.1,pi:-.34,ab:.06,par:[1,1],cj:-.3},so:{x:132,y:128,gi:.04},ra:{l:.7,cae:.3},pe:{ab:1,ti:.3,cae:.6,al:8}},"o"],[12,{cz:{p:[138,110,104],yw:.14,ro:.12,pi:-.36,ab:.05,par:[1,1],cj:-.3},so:{x:132,y:128,gi:.05},ra:{l:.66,cae:.4},pe:{ab:1,ti:.3,cae:.7,al:8}}]],f);E.w=mn(f,3)*.7;E.fa=0;E.ra.p=[1,1,.8,.8,.8,.8,.8,.8,.8,.8,.8,.8][f];if(f>1)E.ra.lum=0;if(f>1)E.ra.b=-1;E.lu={m:f<4?(f%2?1:0):0,a:0,w:0,n:.04};E.ven=function(i){return f<4&&(i+f)%3?.7:0};E.fr=f<4?1:0;E.piedra=[0,0,.1,.36,.7,1.5,1.5,1.5,1.5,1.5,1.5,1.5][f];E.pop={v:function(x,y){return 1-Math.hypot((x-138)/150,(y-112)/140)}};E.cae=f>5?(f-5)/6:0;E.cop={or:function(x,y){return .7-Math.hypot(x-138,y-110)/240+y/800},cx:132,mon:44};E.fin=function(L,E,f){finKo(L,E,f,126,[MAG,FUE,ORO])};return E};
/* ═════════ 12 · SALIDA ═════════ */
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return K?K(f,n,E,w):E}
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(st!=="idle"&&!CIC[st])E=base3(0),E.w=w;return K?K(f,n,E,w):E}
function contraN(L,R){neonO(L,{R:R||LUZ,lado:1,u:.42,mi:5,se:3,no:[AMB,MAF,LUZ,FUE]});}
/* dibuja, y si toca, la vuelve piedra y la deja caer en bloques */
function corre(cu,po,st,f,n){var L=lienzoM(),H=hist(po,st,f,n),E=H(0);cu(L,E,H,f);if(E.piedra==null||E.piedra<.5)contraN(L,cu===cuerpo3||E.sol?RIM3:LUZ);if(E.piedra)petrifica(L,E.piedra,E.pop);if(E.cae){L=desmorona(L,E.cae,7,E.cop);if(E.fin)E.fin(L,E,f)}return L}
function fase1(st,f,n){return corre(cuerpo1,pose1,st,f,n)}
function fase2(st,f,n){return corre(cuerpo2,pose2,st,f,n)}
function fase3(st,f,n){return corre(cuerpo3,pose3,st,f,n)}
/* ═════════ REGISTRO ═════════ */
function fin(L,R){L.junta([AMB,LUZ,MAF],1);var x,y,w=L.w,h=L.h;for(y=0;y<h;y++)for(x=0;x<w;x++)if(x<2||y<2||x>w-3||y>h-3)L.r[y*w+x]=undefined;return L.sal()}
var NFR={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12},CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7},VUE={tele:[.5,1],esp:[.334,.75]};
function FA(fn,cara,u){return{w:264,h:232,ox:132,oy:224,cara:cara,nf:NFR,cps:CPS,vuelta:VUE,u:u,dibuja:function(st,f,n){return fin(fn(st,f,n))}}}
TALLER.serpiente={fases:[FA(fase1,[180,150],22),FA(fase2,[128,122],22),FA(fase3,[142,84],22)]};
/*</MIO>*/
})();
