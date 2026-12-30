/* DRA. CUARENTENA · jefa de la zona 13 (Laboratorio). La científica de la ciudad: está segura de que el virus eres tú y no piensa tocar nada sucio.
   Tres fases: Consulta (sentada de lado en su banco con ruedas; cuatro brazos delgados con espejo, tabla, jeringa y gotero),
   Cirugía mayor (nunca pisa el piso: la cargan patas de instrumental, inclinada como mantis, con la lámpara de quirófano detrás)
   y Cuarentena total (del pecho para abajo es un matraz agrietado con colonias y tentáculos de gel; corona de agujas).
   Motor de arbitro.js: cada pixel guarda rampa + tono + capa. Todo sale de un esqueleto y parámetros: nada de imágenes giradas.
   Limpio y de caricatura: gel y vidrio, instrumentos exagerados que nunca tocan a nadie. Sin letras ni números. */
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
function dif(A,B){if(Array.isArray(B))return Array.isArray(A)?B.map(function(v,i){return typeof v==="number"&&typeof A[i]==="number"?A[i]-v:v&&typeof v==="object"&&A[i]&&typeof A[i]==="object"?dif(A[i],v):null}):null;if(B&&typeof B==="object"){var r={},k;for(k in A)r[k]=k in B?dif(A[k],B[k]):A[k];return r}return typeof A==="number"&&typeof B==="number"?A-B:A}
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
/* ═════════ 02 · PALETA ═════════ sombra a violeta, luz fría. La bata es lavanda media: nunca blanco, la luz del juego lo quema */
var BAT=["#161430","#343460","#5a5f8e","#858cb8","#adb4d4","#d3d9ea"],       /* bata */
 PLA=["#07060f","#161528","#2a2a44","#464766","#6e7090","#a4a8c4"],
 RIB=["#062218","#0b4a34","#159a5a","#3ee67e","#b4ffc6"],                    /* ribete y luces verdes */
 PIL=["#2a0d22","#5a2438","#93463f","#c67a4c","#e6a66c","#fbd89c"],          /* piel morena */
 PEL=["#0a0616","#1a0f2e","#33204e","#543374","#8656a6","#c08fd8"],          /* pelo ciruela */
 VES=["#090716","#17112e","#2a1f4e","#433473","#6853a0","#9d88cc"],          /* vestido y medias */
 GUA=["#3a1424","#7e3a18","#c2781c","#eeb232","#ffdc6a","#fff5b8"],          /* guantes de hule amarillo */
 MET=["#0e0e1f","#2a2f50","#535f88","#8896b8","#bfcade","#f2f6f4"],          /* acero */
 VID=["#04201c","#0a4438","#17775a","#36b97e","#86eaa6","#dcffe2"],          /* vidrio con gel */
 GEL=["#04241a","#0a4a36","#14824a","#36c862","#90ee88","#e4ffc0"],          /* gel vivo */
 MAS=["#1a2444","#3c5480","#6d8cb0","#9dbcd0","#c8e0e6","#f0fbf6"],          /* mica del respirador */
 LAB=["#2a0820","#5e1238","#a8264e","#e0567a","#ff9cae"],                    /* labios */
 COR=["#2a0a1e","#6a1a34","#ad2c46","#e84f5c","#ff927c","#ffd2b0"],          /* coral: foco rojo, bulbo del gotero */
 LUZ=["#3c2232","#96603c","#e8ac4a","#ffe392","#fffbe2"],                    /* focos tibios */
 PAP=["#2b2850","#6a6896","#a5a7c8","#ced2e4","#e6eaf2","#f6faf6"],          /* papel */
 CEN=["#0b3a4e","#0f7f8c","#23cfc4","#8ff7df","#f2fff2"],
 NEO=["#3a0d3d","#8d1868","#f22f97","#ff8cc4","#ffe6f1"],
 BLA=["#2a2048","#6d629c","#b9b0da","#efeafc","#ffffff"],
 AMA=GUA,ROJ=COR,
 OJA=["#0a0614","#5a0f4e","#b0217e","#f04fa8","#ffa8d4","#8fc9ae","#e2f7e4","#ffffff"], /* 0 tinta 1-4 iris 5-6 blanco 7 brillo */
 OJB=["#0a0614","#6a1020","#c42a34","#ff6a4c","#ffc08a","#9cc4b0","#ecf7e4","#ffffff"],
 OJC=["#0a0614","#6a3a08","#c8860c","#ffce2c","#fff4a0","#7fcf9a","#e6fbd8","#ffffff"],
 CAP=BAT,GR=PI/180;
var MG=0;function lienzoM(){var L=new Lz(264+2*MG,232+2*MG);L.ox=L.oy=MG;return L}
/* ═════════ 03 · PINCELES NUEVOS ═════════ */
function lut(a,u){for(var i=0;i<a.length-2&&u>a[i+2];i+=2);return i>=a.length-2?a[a.length-1]:mz(a[i+1],a[i+3],cl((u-a[i])/((a[i+2]-a[i])||1),0,1))}
function planos(v){return v>.5?4:v>-.2?3:v>-.68?2:1}
/* HUESO: miembro de a hacia b con perfil distinto de cada lado. P=[u,izq,der,…] en px×k (izq = arriba si apunta a la derecha).
   o.mb=[u,b,…] músculo: abre o cierra el plano de luz a lo largo · o.es=-1 voltea el perfil · o.cv curva del eje. Regresa {g,pt(u,w)} */
function hueso(L,a,b,P,R,o){o=o||{};var H=geoH(a,b,P,o),B=o.b||0,mb=o.mb,fo=o.fo||function(x,y,A){return planos(-.55*A.nx-.7*A.ny+B+(mb?lut(mb,A.U):0))};H.R=R;H.g=L.f(H.te,H.bb,R,fo,{li:o.li,so:o.so,g:o.g,cl:o.cl,en:o.en,no:o.no,sb:o.sb,fx:o.fx});return H}
function geoH(a,b,P,o){o=o||{};var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 var q=sp(P,3,0,8),n=q.length/3,u0=q[0],u1=q[n*3-3],N=90,l1=new Float32Array(N+2),l2=new Float32Array(N+2),i,j=0,M=0,k0=o.k0==null?(o.k||1):o.k0,k1=o.k1==null?k0:o.k1,es=o.es||1,cv=o.cv||0;
 for(i=0;i<=N+1;i++){var u=mz(u0,u1,mn(1,i/N));while(j<n-2&&q[j*3+3]<u)j++;var t=cl((u-q[j*3])/((q[j*3+3]-q[j*3])||1e-6),0,1),k=mz(k0,k1,cl(u,0,1)),a1=mx(.3,mz(q[j*3+1],q[j*3+4],t))*k,a2=mx(.3,mz(q[j*3+2],q[j*3+5],t))*k;l1[i]=es<0?a2:a1;l2[i]=es<0?a1:a2;M=mx(M,a1,a2)}
 function ej(u){return cv*4*u*(1-u)}
 function te(x,y){var X=x-a[0],Y=y-a[1],U=(X*dx+Y*dy)/l,V=-X*dy+Y*dx;if(U<u0||U>u1)return false;V-=ej(U);var z=(U-u0)/(u1-u0)*N,i=fl(z),f=z-i,p=mz(l1[i],l1[i+1],f),r=mz(l2[i],l2[i+1],f);if(V<-p||V>r)return false;A.U=U;A.u=(U-u0)/(u1-u0);A.w=V<0?V/p:V/r;A.nx=-dy*A.w;A.ny=dx*A.w;A.s=U*l;A.v=V;A.W=A.w*es;return true}
 function pt(u,w){var z=cl((u-u0)/(u1-u0),0,1)*N,i=fl(z),V=(w*es<0?w*es*mz(l1[i],l1[i+1],z-i):w*es*mz(l2[i],l2[i+1],z-i))+ej(u);return[a[0]+dx*l*u-dy*V,a[1]+dy*l*u+dx*V]}
 var E=ab(u0)*l+ab(cv)+2,bb=[mn(a[0],b[0])-M-E,mn(a[1],b[1])-M-E,mx(a[0],b[0])+M+E,mx(a[1],b[1])+M+E];
 /* lu: de qué lado (en w) pega la luz */
 return{pt:pt,te:te,bb:bb,l:l,a:at(dy,dx),A:a,B:b,lu:(dy*.55-dx*.7>0?1:-1)*es,es:es}}
function mapaH(H,p){var o=[];for(var i=0;i<p.length;i+=2){var q=H.pt(p[i],p[i+1]);o.push(q[0],q[1])}return o}
function raya(L,H,p,t,R){L.ln(mapaH(H,p),R||H.R,t,{en:H.g,sp:p.length>4})}
function mancha(L,H,p,t,R){L.cur(mapaH(H,p),R||H.R,t,{en:H.g})}
/* TELA CON DOBLEZ: rejilla de puntos P(u,v)→[x,y,z]. Cada pixel sabe si es derecho o revés, su luz y su fondo; donde un doblez se encima sale la línea.
   pix(u,v,derecho,luz)→[rampa,tono] */
function telaZ(L,nu,nv,P,pix,op){op=op||{};var X=[],Y=[],Zz=[],i,j,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,W1=nu+1;
 for(j=0;j<=nv;j++)for(i=0;i<=nu;i++){var p=P(i/nu,j/nv);X.push(p[0]);Y.push(p[1]);Zz.push(p[2]);x0=mn(x0,p[0]);x1=mx(x1,p[0]);y0=mn(y0,p[1]);y1=mx(y1,p[1])}
 var gx=fl(x0)-1,gy=fl(y0)-1,w=mn(420,Math.ceil(x1)-gx+2),h=mn(420,Math.ceil(y1)-gy+2),n=w*h,D=new Float32Array(n).fill(-1e9),U=new Float32Array(n),V=new Float32Array(n),S=new Int8Array(n),Lu=new Float32Array(n),NX=new Float32Array(X.length),NY=new Float32Array(X.length),NZ=new Float32Array(X.length);
 function cara(a,b,c){var ax=X[b]-X[a],ay=Y[b]-Y[a],az=Zz[b]-Zz[a],bx=X[c]-X[a],by=Y[c]-Y[a],bz=Zz[c]-Zz[a],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;[a,b,c].forEach(function(k){NX[k]+=nx;NY[k]+=ny;NZ[k]+=nz})}
 var Q=[];for(j=0;j<nv;j++)for(i=0;i<nu;i++){var a=j*W1+i,b=a+1,c=a+W1+1,d=a+W1;Q.push([a,b,c],[a,c,d])}Q.forEach(function(t){cara(t[0],t[1],t[2])});
 for(i=0;i<X.length;i++){var m=Math.hypot(NX[i],NY[i],NZ[i])||1;NX[i]/=m;NY[i]/=m;NZ[i]/=m}
 var sg=op.sg||1;
 Q.forEach(function(t){var a=t[0],b=t[1],c=t[2],ax=X[a]-gx,ay=Y[a]-gy,bx=X[b]-gx,by=Y[b]-gy,cx=X[c]-gx,cy=Y[c]-gy,ar=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(ab(ar)<.01)return;var de=ar*sg>0?1:0,ua=(a%W1)/nu,ub=(b%W1)/nu,uc=(c%W1)/nu,va=fl(a/W1)/nv,vb=fl(b/W1)/nv,vc=fl(c/W1)/nv;
  for(var y=mx(0,fl(mn(ay,by,cy)));y<=mn(h-1,fl(mx(ay,by,cy)));y++)for(var x=mx(0,fl(mn(ax,bx,cx)));x<=mn(w-1,fl(mx(ax,bx,cx)));x++){var px=x+.5,py=y+.5,w0=((bx-px)*(cy-py)-(by-py)*(cx-px))/ar,w1=((cx-px)*(ay-py)-(cy-py)*(ax-px))/ar,w2=1-w0-w1;if(w0<-.02||w1<-.02||w2<-.02)continue;var z=w0*Zz[a]+w1*Zz[b]+w2*Zz[c],k=y*w+x;if(z<=D[k])continue;D[k]=z;U[k]=w0*ua+w1*ub+w2*uc;V[k]=w0*va+w1*vb+w2*vc;S[k]=de;var nx=w0*NX[a]+w1*NX[b]+w2*NX[c],ny=w0*NY[a]+w1*NY[b]+w2*NY[c],nz=w0*NZ[a]+w1*NZ[b]+w2*NZ[c],q=nz<0?-1:1,mm=Math.hypot(nx,ny,nz)||1;Lu[k]=(-.5*nx*q-.58*ny*q+.64*ab(nz))/mm}});
 var RR=new Array(n),T=new Int8Array(n).fill(-1),N4=[-1,1,-w,w];
 for(i=0;i<n;i++)if(D[i]>-1e8){var r=pix(U[i],V[i],S[i],Lu[i]);if(!r)continue;RR[i]=r[0];T[i]=r[1]}
 /* línea donde una vuelta tapa a otra: la pinta la que queda atrás */
 for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){i=y*w+x;if(T[i]<0)continue;for(var k=0;k<4;k++){j=i+N4[k];if(D[j]<-1e8||D[j]<=D[i])continue;if((S[j]!==S[i]&&D[j]-D[i]>.8)||(ab(U[j]-U[i])*nu+ab(V[j]-V[i])*nv>3.2&&D[j]-D[i]>1.5)){T[i]=0;break}}}
 function zz(x,y){x=fl(x)-gx;y=fl(y)-gy;return x<0||y<0||x>=w||y>=h?-1:y*w+x}
 return L.f(function(x,y){var z=zz(x,y);return z>=0&&T[z]>=0},[x0-1,y0-1,x1+1,y1+1],function(x,y){return RR[zz(x,y)]},function(x,y){return T[zz(x,y)]},{li:op.li==null?0:op.li,so:op.so,sb:op.sb,g:op.g,lr:op.lr||CAP})}
/* ═════════ 04 · MANOS ═════════ x hacia los dedos, y al lado contrario del pulgar; (x,y) = muñeca. es=-1 voltea el pulgar */
function marcoP(x,y,a,k,es){var c=cos(a),s=sin(a);es=es||1;k=k||1;function M(p){var o=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*k*es;o.push(x+u*c-v*s,y+u*s+v*c)}return o}return M}
/* índice, medio, anular, meñique y pulgar: nudillo, falange y punta */
var DED={garra:[11,-7,20,-12.6,25.4,-8, 13,-2.4,24,-4.6,29,1.4, 12.4,2.8,22,5,25.4,11, 10.4,7,17,12.4,18.2,18.4, 2,-7.6,7.6,-16,15,-18],
 abierta:[11,-6.8,19.6,-9.6,27.6,-11, 12.6,-2.2,22.6,-2.8,31.4,-3, 12,2.6,21.4,3.8,29,5, 10,6.8,17,9.6,23.4,12, 2,-7.6,8.6,-14.4,15.6,-17.4],
 oreja:[11,-6.4,19,-7.8,26,-5.8, 12.4,-2,21.4,-2,29,.4, 12,2.4,20.4,3.4,26.6,6, 10,6.4,16,8.4,21,11, 3,-7.6,10,-12.6,16.6,-12.4],
 plana:[10,-7,17,-13,24,-16.6, 12.4,-2.4,21.6,-4.4,29.6,-6, 12.4,2.4,21.4,4.4,28.6,7, 10,6.8,16,12.6,21.6,18, 1,-7.4,3,-15.6,6,-22],
 floja:[10.4,-6,17,-5,21,.4, 11.4,-1.6,18.6,.6,21.8,6.4, 10.8,2.4,17,5.4,19,11, 9,6,13.6,10,14.6,15, 3,-7,9.4,-9,14.6,-5.4],
 pinza:[10.6,-6,18.6,-6.6,21.6,.2, 11,-1.4,18,1.4,16.8,7, 10.4,2.6,16,6.4,13.6,10.6, 8.8,6,13,10,10.4,13, 3.4,-6.4,11.6,-6.6,18.6,-2.4]};
function dedo(L,p,r,R,o){o=o||{};var T=tubT([p[0],p[1],r*1.06,p[2],p[3],r,p[4],p[5],r*.82],5),g=pinta(L,T,R,function(x,y,A){return planos(-.55*A.nx-.7*A.ny+(o.b||0))},{li:0,so:o.so});sobre(L,T,R,g,function(s,w,A){return ab(s-T.L*.5)<.6&&ab(w)<.9?mx(1,planos(-.55*A.nx-.7*A.ny+(o.b||0))-1):null});
 if(o.ga){var a=at(p[5]-p[3],p[4]-p[2]),c=cos(a),s=sin(a),z=r*1.05;L.poly([p[4]-s*z,p[5]+c*z,p[4]+c*r*3.4,p[5]+s*r*3.4,p[4]+s*z,p[5]-c*z],o.ga,function(X,Y){return(X-p[4])*s-(Y-p[5])*c>0?4:2},{li:0})}return g}
function mano(L,x,y,a,tipo,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,es),d=Array.isArray(tipo)?tipo:DED[tipo],i,G,r=[3.4,3.6,3.4,2.9,3.8];
 function D(i){dedo(L,M(d.slice(i*6,i*6+6)),r[i]*k,R,{ga:o.ga,b:i===3?-.12:0})}
 if(o.pa){D(4)}(o.or||[3,2,1,0]).forEach(D);
 G=L.cur(M([-4,-6,2,-9.2,9.4,-10.4,14,-7.4,15,-.4,13.6,6.4,9.4,10,2,8.8,-4,6.2]),R,3,{li:0,so:o.so,D:5});
 var up=sin(a)*es>=0?0:0,cu=cos(a)*es>0?1:-1;/* cu: el lado del pulgar mira arriba */
 L.cur(M([-4,-7*cu,3,-10*cu,11,-10.6*cu,14,-5*cu,8,-3.6*cu,1,-3*cu]),R,4,{en:G});L.cur(M([-3,7*cu,4,4.4*cu,12,5*cu,15,8*cu,9,12*cu,0,11*cu]),R,2,{en:G});
 if(o.pa){L.cur(M([.4,-6,5,-7.4,7.6,-3,5,1.4,.4,1]),R,4,{en:G});L.ln(M([8.6,-7.4,7.4,-2,3.4,2.4]),R,2,{en:G,sp:1});L.ln(M([11.6,-3.6,8.6,1.4,4.4,4.8]),R,2,{en:G,sp:1})}
 else{[[11,-6.6],[12.6,-2.2],[12,2.4],[10,6.6]].forEach(function(q,i){var p=M(q);L.ell(p[0],p[1],2.1*k,1.9*k,R,i<2?5:4,{en:G});p=M([q[0]+1.6,q[1]+1.2]);L.rec(rd(p[0]),rd(p[1]),2,1,R,2,{en:G})})}
 if(o.ve){L.poly(M([4.6,-12,8.4,-12,9.6,12,5.4,12]),BLA,3,{en:G});L.poly(M([4.6,2*cu,9.4,2*cu,9.6,12*cu,5.4,12*cu]),BLA,2,{en:G});L.ln(M([6.4,-11,7.6,11]),BLA,1,{en:G})}
 if(!o.pa)D(4);return{g:G,M:M}}
/* PUÑO visto por fuera, con el pulgar cruzado */
function puno(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,es),cu=cos(a)*es>0?1:-1,i,G;
 for(i=3;i>=0;i--){var yy=-7.2+i*4.75,xx=[20.4,21.4,20.6,18.6][i],p=M([10,yy,xx,yy+.3]);L.tubo([p[0],p[1],3*k,p[2],p[3],2.9*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny-(i*cu*.0)+(cu>0?[.22,.05,-.1,-.25][i]:[-.25,-.1,.05,.22][i]))},{li:0})}
 G=L.cur(M([-4,-6.4,3,-9.8,10,-10.6,15.4,-8.4,16.4,-1,15.4,6.2,9,9.6,1,8.6,-4,6.2]),R,3,{li:0,so:o.so,D:5});
 L.cur(M([-4,-7*cu,3,-10.4*cu,11,-11*cu,15.6,-6*cu,9,-3.8*cu,1,-3*cu]),R,4,{en:G});L.cur(M([-3,7*cu,4,4*cu,12,4.6*cu,16.4,7*cu,9,12*cu,0,11*cu]),R,2,{en:G});
 for(i=0;i<4;i++){var q=M([13.6-(i===3?1.4:0),-7+i*4.7]);L.ell(q[0],q[1],2.2*k,2*k,R,(cu>0?i<2:i>1)?5:4,{en:G});q=M([10.4,-4.8+i*4.6]);if(i<3)L.ln(M([8.6,-4.7+i*4.6,11.4,-4.7+i*4.6]),R,2,{en:G})}
 if(o.ve){L.poly(M([3.6,-12,8.6,-12,9.4,12,4.4,12]),BLA,3,{en:G});L.poly(M([3.6,1.6*cu,9.4,1.6*cu,9.4,12*cu,4.4,12*cu]),BLA,2,{en:G});L.ln(M([6,-11,6.9,11]),BLA,1,{en:G})}
 if(o.pul!==0){var t=M([3,8.6,10.6,11,17.4,6.6]);L.tubo([t[0],t[1],3.7*k,t[2],t[3],3.6*k,t[4],t[5],3*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny+.02)},{li:0});t=M([16,7]);L.rec(rd(t[0]-1),rd(t[1]-1),2,2,R,5,{on:1,mg:1})}
 return{g:G,M:M}}
/* TE SEÑALA A TI: el índice viene hacia la cámara y crece; los otros tres van doblados y el pulgar arriba */
function senala(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,M=marcoP(x,y,a,k,es),G,p,i;
 for(i=2;i>=0;i--){p=M([8,1+i*4.8,16.6-i*1.4,2.2+i*5,12.4-i*1.2,5+i*4.8]);L.tubo([p[0],p[1],3.4*k,p[2],p[3],3.7*k,p[4],p[5],3.1*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny-.08-i*.12)},{li:0})}
 G=L.cur(M([-4,-6.6,2,-10,9,-11,13.4,-8,13.8,0,12.4,8,8,13,1,12,-4,7]),R,3,{li:0,so:o.so,D:5});
 L.cur(M([-4,-7.6,3,-10.6,11,-11.6,13.6,-5,7,-3.4,0,-2.4]),R,4,{en:G});L.cur(M([-3,8,3,5,10,6,13,10,7,15,-1,13]),R,2,{en:G});
 [[12,1.8],[11.4,6.4],[9.8,10.6]].forEach(function(q,i){q=M(q);L.ell(q[0],q[1],2.3*k,2*k,R,i?3:4,{en:G})});
 if(o.ve){L.poly(M([2.6,-13,7,-13,6.6,15,1.6,15]),BLA,3,{en:G});L.poly(M([2.4,3,6.8,3,6.6,15,1.6,15]),BLA,2,{en:G});L.ln(M([4.8,-12,4.2,14]),BLA,1,{en:G})}
 /* pulgar */
 p=M([2.6,-9.4,8,-15.4,14.6,-17]);L.tubo([p[0],p[1],4*k,p[2],p[3],3.7*k,p[4],p[5],3.1*k],R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny+.05)},{li:0});
 /* índice en escorzo: cada falange más grande */
 var l=o.l||1,f=M([9,-6.6,19,-7,30*l,-6.4,33*l,-6.2]),T=tubT([f[0],f[1],3.9*k,f[2],f[3],4.3*k,f[4],f[5],5.1*k,f[6],f[7],5*k],6),g=pinta(L,T,R,function(X,Y,A){return planos(-.55*A.nx-.7*A.ny+.06)},{li:0,so:[1,3,1]});
 p=M([19.6,-7]);sobre(L,T,R,g,function(s,w,A){return ab(A.u-.42)<.028?2:ab(A.u-.72)<.026&&ab(w)<.8?2:null});
 p=M([31.6*l,-6.4]);L.ell(p[0],p[1],3.9*k,3.9*k,R,4,{en:g});L.ell(p[0]-.8*k,p[1]-1.1*k,2*k,1.7*k,R,5,{en:g});return{g:G,M:M}}
/* MANO PLANTADA en la lona: la muñeca arriba, los dedos se abren en abanico; (x,y) muñeca, el piso queda 22·k abajo */
function apoyo(L,x,y,a,o){o=o||{};var k=o.k||1,es=o.es||1,R=o.R||PIL,G,i;function M(p){var r=[];for(var i=0;i<p.length;i+=2)r.push(x+p[i]*k*es,y+p[i+1]*k);return r}
 var d=[[8,7,17,9.6,24.6,14.6,3],[5.4,11,12,16,16.4,21,3.5],[0,12,2,18.6,3,23,3.7],[-5.4,11,-9.6,16.6,-12,21.6,3.5]],t=[-8.4,5.4,-16.6,8,-22,14];
 dedo(L,M(t),3.8*k,R,{ga:o.ga});[0,1,3,2].forEach(function(j){dedo(L,M(d[j].slice(0,6)),d[j][6]*k,R,{ga:o.ga,b:j===0?-.15:0})});
 G=L.cur(M([-7.4,-4,-9,3,-9.4,9,-5,13.6,1,14.6,7,13,10,8,8.6,2,7,-4]),R,3,{li:0,so:o.so,D:5});L.cur(M([-8,-4,-9.6,5,-6,11,-3.4,5,-3,-4].map(function(v,i){return i%2?v:v*es})),R,4,{en:G});L.cur(M([4*es,-4,5*es,5,2*es,12,8*es,15,13*es,8,10*es,-4]),R,2,{en:G});
 [[-5.2,10.4],[0,11.4],[5,10.4]].forEach(function(q,i){q=M(q);L.ell(q[0],q[1],2*k,1.7*k,R,i===2?4:5,{en:G})});if(o.ve){L.poly(M([-12,2.6,12,1.6,12,6,-12,7]),BLA,function(X){return X<x+2?3:2},{en:G});L.ln(M([-12,5,12,4]),BLA,1,{en:G})}return{g:G,M:M}}
/* ═════════ 04b · FIERRO ═════════ */
function homo(q){var x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],x3=q[6],y3=q[7],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,h=(dx1*dy3-dx3*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0,
 A1=e-f*h,B1=c*h-b,C1=b*f-c*e,D1=f*g-d,E1=a-c*g,F1_=c*d-a*f,G1=d*h-e*g,H1=b*g-a*h,I1=a*e-b*d;return function(x,y){var w=G1*x+H1*y+I1;return[(A1*x+B1*y+C1)/w,(D1*x+E1*y+F1_)/w]}}
function camara(o){var cy=cos(o.yaw),sy=sin(o.yaw),cp=cos(o.pit),sp_=sin(o.pit),cr=cos(o.rol||0),sr=sin(o.rol||0),D=o.D||190,k=o.k||1,z0=o.z0||0;
 return function(x,y,z){var X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp_;Z=y*sp_+Z*cp+z0;var f=D/mx(26,D-Z);var U=X*cr-Y*sr,V=X*sr+Y*cr;return[o.x+k*U*f,o.y-k*V*f,Z,f*k]}}
function N2(x,y){var l=Math.hypot(x,y)||1;return[x/l,y/l]}
function luzN(nx,ny){return-.55*nx-.75*ny}
function luzW(A){var v=luzN(A.nx,A.ny),w=sq(A.nx*A.nx+A.ny*A.ny);return ab(v)<w*.5?(A.ny>0||A.ny===0&&A.nx>0?-1:1)*w*.6:v}
function luzB(b){b=b||0;return function(x,y,A){var v=luzW(A);return(v>.3?4:v>-.35?3:2)+b}}
function barra(L,x1,y1,x2,y2,g,R,tt,op){var st=ab(y2-y1)>ab(x2-x1),o={g:g,gx:st?1:0},k,d=(g-1)/2;for(k in op||{})o[k]=op[k];return L.ln(st?[x1-d,y1,x2-d,y2]:[x1,y1-d,x2,y2-d],R,typeof tt==="number"?tt:function(u,i,j){return tt[mn(j,tt.length-1)]},o)}
function torre(L,p,o){o=o||{};var q=sp(p,3,0,10),n=q.length/3,S=[0],i,j,ca=o.ca||1.15,pf=o.pf==null?.55:o.pf,sg=pf<0?-1:1,nb=o.nb||2,b=o.b||0,c0=o.c0||0,R1=o.R1||ROJ,R2=o.R2||BLA;
 for(i=1;i<n;i++)S.push(S[i-1]+Math.hypot(q[i*3]-q[i*3-3],q[i*3+1]-q[i*3-2]));var T=S[n-1];
 function en(s){s=cl(s,0,T);for(var i=0;i<n-2&&S[i+1]<s;i++);var t=(s-S[i])/((S[i+1]-S[i])||1),d=N2(q[i*3+3]-q[i*3],q[i*3+4]-q[i*3+1]),i2=mn(n-2,i+1),e=N2(q[i2*3+3]-q[i2*3],q[i2*3+4]-q[i2*3+1]);d=N2(mz(d[0],e[0],t),mz(d[1],e[1],t));return{x:mz(q[i*3],q[i*3+3],t),y:mz(q[i*3+1],q[i*3+4],t),w:mz(q[i*3+2],q[i*3+5],t),n:[-d[1]*sg,d[0]*sg],t:d}}
 /* tramos proporcionales al ancho (se ven más largos donde la torre engorda). o.nt fija cuántos son: así las franjas no brincan cuando el hueso respira */
 var B=[0],C=[0],NN=80,s;for(i=1;i<=NN;i++){s=(i-.5)/NN*T;C.push(C[i-1]+T/NN/(2*ca*mx(2.2,en(s).w)))}var nt=o.nt||mx(1,rd(C[NN]));if(torre.mira)torre.mira(o.id,nt);for(i=1;i<nt;i++){var cc=C[NN]*i/nt;for(j=1;j<NN&&C[j]<cc;j++);B.push((j-1+(cc-C[j-1])/((C[j]-C[j-1])||1))/NN*T)}B.push(T);
 var m=B.length-1,K=B.map(function(s){var e=en(s),W=e.w,a=ab(pf);return{s:s,e:e,a:[e.x-e.n[0]*W,e.y-e.n[1]*W],b:[e.x+e.n[0]*W,e.y+e.n[1]*W],c:[e.x+e.n[0]*W*(1+a*2)-e.t[0]*W*a*.5,e.y+e.n[1]*W*(1+a*2)-e.t[1]*W*a*.5],d:[e.x-e.n[0]*W*(1-a*1.5)-e.t[0]*W*a*.6,e.y-e.n[1]*W*(1-a*1.5)-e.t[1]*W*a*.6],w:W}});
 function R(i){return md(fl(i/nb)+c0,2)?R2:R1}
 function lado(k,s){var e=en(s),W=e.w,a=ab(pf);return k==="a"?[e.x-e.n[0]*W,e.y-e.n[1]*W]:k==="b"?[e.x+e.n[0]*W,e.y+e.n[1]*W]:[e.x+e.n[0]*W*(1+a*2)-e.t[0]*W*a*.5,e.y+e.n[1]*W*(1+a*2)-e.t[1]*W*a*.5]}
 /* larguero por franjas */
 function largo(k,g,tb,fr,so){for(var i=0;i<m;i=j){for(j=i+1;j<m&&R(j)===R(i);j++);var pt=[],u;for(var z=0;z<=6;z++){u=mz(B[i],B[j],z/6);var P=lado(k,u),e=en(u);pt.push(P[0],P[1],mx(1.15,(o.r||.2)*e.w)*fr)}L.tubo(pt,R(i),luzB(tb),{g:g,D:2,so:so})}}
 function gr(w){return w*fr_>9?3:w*fr_>3.6?2:1}var fr_=o.gd||1;
 function dz(P,Q,w,Rr,tt,g){barra(L,P[0],P[1],Q[0],Q[1],gr(w),Rr,tt,{g2:g})}
 var A1=++L.n,A2=++L.n;
 /* trasero: solo se asoma, casi negro */
 if(o.tr)for(i=0;i<m;i++)dz(K[i].d,K[i+1].d,K[i].w*.8,R(i),[mx(0,1+b),0,0],A1);
 /* cara de canto */
 if(pf)for(i=0;i<m;i++){var P=md(i,2)?K[i].b:K[i].c,Q=md(i,2)?K[i+1].c:K[i+1].b;if(K[i].w>6)dz(P,Q,K[i].w*.8,R(i),[mx(1,2+b),1,1],A1);if(i)dz(K[i].b,K[i].c,K[i].w*.8,R(i),[mx(1,2+b),1,1],A1)}
 if(pf)largo("c",A1,b-1,.86);
 /* cara de frente */
 for(i=0;i<m;i++){P=md(i,2)?K[i].b:K[i].a;Q=md(i,2)?K[i+1].a:K[i+1].b;if(o.x){var P2=md(i,2)?K[i].a:K[i].b,Q2=md(i,2)?K[i+1].b:K[i+1].a;dz(P2,Q2,K[i].w,R(i),[2+b,1+b,1],A2)}dz(P,Q,K[i].w,R(i),[4+b,3+b,2+b],A2);if(i)dz(K[i].a,K[i].b,K[i].w,R(i),[3+b,2+b,1+b],A2)}
 largo("a",A2,b,1,o.so);largo("b",A2,b,1);
 /* cartelas en los cambios de franja */
 for(i=0;i<=m;i++)if(K[i].w>(o.cm||6)&&(md(i,nb)===0||o.ct)){var z=mx(2,K[i].w*.3),R0=R(mn(i,m-1));[K[i].a,K[i].b].forEach(function(c,k){var e=K[i].e;L.poly(mv([-z*1.15,-z,z*1.15,-z,z*1.15,z,-z*1.15,z],c[0],c[1],at(e.t[1],e.t[0])),R0,k?3+b:4+b,{g:A2,li:-1});if(z>2.6){L.pt(c[0],c[1],R0,1,{en:A2})}})}
 return{K:K,en:en,L:T,f:A2,c:A1,lado:lado}}
function telesc(L,A1,B1,r0,r1,n,o){o=o||{};var i,d=N2(B1[0]-A1[0],B1[1]-A1[1]),l=Math.hypot(B1[0]-A1[0],B1[1]-A1[1]),R=o.R||MET,b=o.b||0;for(i=n-1;i>=0;i--){var s0=l*i/n,s1=l*(i+1)/n,r=mz(r0,r1,n>1?i/(n-1):0);L.f(function(x,y){var X=x-A1[0],Y=y-A1[1],s=X*d[0]+Y*d[1],w=-X*d[1]+Y*d[0];A.s=s;A.w=w/r;A.nx=-d[1]*A.w;A.ny=d[0]*A.w;return s>=s0-(i?1:0)&&s<=s1&&ab(w)<=r},[mn(A1[0],B1[0])-r0-2,mn(A1[1],B1[1])-r0-2,mx(A1[0],B1[0])+r0+2,mx(A1[1],B1[1])+r0+2],R,function(x,y,A){var v=luzW(A);if(A.s>s1-2.2)return v>0?4+b:2+b;return(v>.62?3:v>.2?5:v>-.2?3:v>-.62?2:1)+b},{so:i===0?o.so:null})}}
function gozne(L,x,y,r,R,o){R=R||MET;L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},o||{});if(r>3){L.ell(x,y,r*.46,r*.46,R,1,{});L.pt(x-.5,y-.5,R,4,{})}}
function sq2(v){return sq(mx(0,v))}
function cable(L,p,r,R,o){return L.tubo(p.length%3===0&&r==null?p:tr3(p,r),R||PLA,function(x,y,A){return luzN(A.nx,A.ny)>.25?3:1},o)}
function se4(w,h,n,k){var p=[];for(var i=0;i<n;i++){var a=i/n*TAU,c=cos(a),s=sin(a);p.push((c<0?-1:1)*Math.pow(ab(c),k||.42)*w,(s<0?-1:1)*Math.pow(ab(s),k||.42)*h)}return p}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function gira(p,o,a,dx,dy){var c=cos(a),s=sin(a),X=p[0]-o[0],Y=p[1]-o[1];return[o[0]+X*c-Y*s+(dx||0),o[1]+X*s+Y*c+(dy||0)]}
/* ═════════ 05 · PINCELES PROPIOS ═════════ */
/* como L.f, pero pix regresa [rampa,tono] por pixel (rayas, tableros, césped) */
function pinx(L,te,bb,pix,op){var M=new Map();return L.f(te,bb,function(x,y){return M.get(fl(y)*4096+fl(x))},function(x,y,A){var r=pix(x,y,A);if(!r)return null;M.set(fl(y)*4096+fl(x),r[0]);return r[1]},op)}
function pxP(L,p,pix,op){return pinx(L,enP(p),cj(p),pix,op)}
function lz(nx,ny,b){return planos(-.55*nx-.7*ny+(b||0))}
/* MASA: mancha blanda con distancia a la orilla (A.e, en pixeles) y normal suave (A.nx, A.ny). Es la base del gel y de la carne */
Z.masa=function(p,R,fo,op){op=op||{};var te=typeof p==="function"?p:enP(p),bb=op.bb||cj(p),gx=fl(bb[0])-2,gy=fl(bb[1])-2,gw=Math.ceil(bb[2])-gx+3,gh=Math.ceil(bb[3])-gy+3,n=gw*gh,D=new Float32Array(n),i,x,y,rr=op.rr||16;
 var fx=this.ox-fl(this.ox),fy=this.oy-fl(this.oy);
 for(y=0;y<gh;y++)for(x=0;x<gw;x++)D[y*gw+x]=te(x+gx+.5-fx,y+gy+.5-fy)?999:0;
 if(op.sua){var K=new Float32Array(D),K2,qq;for(qq=0;qq<op.sua;qq++){K2=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;K2[i]=(K[i]*2+(K[i-1]+K[i+1]+K[i-gw]+K[i+gw])*1.5+(K[i-gw-1]+K[i-gw+1]+K[i+gw-1]+K[i+gw+1]))/12}K=K2}for(i=0;i<n;i++)D[i]=K[i]>(op.um||.42)*999?999:0}
 for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i-1]+1,D[i-gw]+1,D[i-gw-1]+1.41,D[i-gw+1]+1.41)}
 for(y=gh-2;y>0;y--)for(x=gw-2;x>0;x--){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i+1]+1,D[i+gw]+1,D[i+gw+1]+1.41,D[i+gw-1]+1.41)}
 var S=new Float32Array(D),b=op.bl==null?3:op.bl,T;for(var q=0;q<b;q++){T=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;T[i]=(S[i]*2+S[i-1]+S[i+1]+S[i-gw]+S[i+gw])/6}S=T}
 function ix(X,Y){return(fl(Y+fy)-gy)*gw+fl(X+fx)-gx}
 return this.f(function(X,Y){var u=fl(X+fx)-gx,v=fl(Y+fy)-gy;if(u<1||v<1||u>=gw-1||v>=gh-1)return false;var i=v*gw+u;if(!D[i])return false;A.e=D[i];var dx=S[i-1]-S[i+1],dy=S[i-gw]-S[i+gw],l=Math.hypot(dx,dy)||1,m=1-mn(1,D[i]/rr);m=sq2(1-(1-m)*(1-m));A.nx=dx/l*m;A.ny=dy/l*m;A.m=m;return true},bb,R,fo,op)};
/* luminosidad aproximada de lo que ya está pintado (para el gel) */
function lumA(L,x,y){var X=fl(x+L.ox),Y=fl(y+L.oy);if(X<0||Y<0||X>=L.w||Y>=L.h)return-1;var i=Y*L.w+X,r=L.r[i];if(!r)return-1;var c=parseInt(r[L.t[i]].slice(1),16);return((c>>16)*.3+(c>>8&255)*.59+(c&255)*.11)/255}
/* GEL: membrana de doble orilla; la luz entra arriba a la izquierda y se junta del lado contrario. p: polígono o unión une([...]) */
function une(P,T,H){var te=[],bb=[1e9,1e9,-1e9,-1e9];function ad(t,c){te.push(t);bb=[mn(bb[0],c[0]),mn(bb[1],c[1]),mx(bb[2],c[2]),mx(bb[3],c[3])]}(P||[]).forEach(function(p){ad(enP(p),cj(p))});(T||[]).forEach(function(p){var t=tubT(p,6);ad(t.te,t.bb)});var no=(H||[]).map(function(h){var c=cos(h[4]||0),s=sin(h[4]||0);return function(x,y){var X=x-h[0],Y=y-h[1],a=(X*c+Y*s)/h[2],b=(-X*s+Y*c)/h[3];return a*a+b*b<1}});return{te:function(x,y){for(var i=0;i<no.length;i++)if(no[i](x,y))return false;for(i=0;i<te.length;i++)if(te[i](x,y))return true;return false},bb:bb}}
function gel(L,p,R,o){o=o||{};var rr=o.rr||26,b=o.b||0,U=p.te?p:null;return L.masa(U?U.te:p,R,function(x,y,A){var v=luzN(A.nx,A.ny),e=A.e;if(e<2.1)return(v>.25?4:v>-.45?3:2)+b;if(e<3.6)return 1+b;return(o.pl?2:v>.44&&e<9?3:v<-.52&&e<13?3:v<-.3&&e<8?3:2)+b},{rr:rr,g:o.g,so:o.so,bl:4,li:o.li,sua:o.sua,um:o.um,bb:U?U.bb:null})}
function onda(L,x,y,rx,ry,a0,a1,g,R,t,se){var n=26,p=[],i;for(i=0;i<=n;i++){var u=i/n,a=mz(a0,a1,u);p.push(x+cos(a)*rx,y+sin(a)*ry,mx(.5,g*sin(PI*(.06+.88*u))))}var T=tubT(p,2);L.f(T.te,T.bb,R,function(X,Y,A){if(hh(fl(A.s/11),se||1,3)<.2)return null;return ab(A.w)<.4?t:mx(0,t-1)},{fx:1,li:-1})}
function aroPiso(L,x,y,rx,R,t,se,g){var ry=rx*.24;L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry,d=sq(a*a+b*b);return ab(d-1)<(g||1.4)/rx*(1+ab(a)*.2)+ (g||1.4)/ry*ab(b)*.45},[mx(3,x-rx-3),y-ry-3,mn(260,x+rx+3),mn(229,y+ry+3)],R,function(X,Y){return hh(fl(at((Y-y)/ry,(X-x)/rx)*5),se||1,2)<.24||X<4||X>259||Y>228?null:t},{fx:1,li:-1,sb:1})}
function grietas(L,x,y,n,l,se){for(var i=0;i<n;i++){var a=(i+.5+(hh(i,se,1)-.5)*.6)/n*TAU,d=l*(.7+hh(i,se,2)*.6),X=x,Y=y-1,p=[X,Y],j;for(j=1;j<5;j++){var q=a+(j%2?.5:-.5)*(hh(j,se+i,3)*.8+.3);X+=cos(q)*d/4;Y=mn(227,Y+sin(q)*d/4*.26);p.push(X,Y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}}
function sudor(L,x,y,n,t,se,k){for(var i=0;i<n;i++){var a=mz(-2.7,-.45,(i+hh(i,se,1)*.6)/n),r=(k||26)*(.5+t*.8),X=x+cos(a)*r,Y=y+sin(a)*r*.8+t*t*16;if(X<6||X>257||Y<6)continue;L.tubo([X,Y,1.7*(1.1-t*.6),X-cos(a)*4,Y-sin(a)*4+2,.4],CEN,3,{li:0,v:1})}}
function velocidad(L,n,t,se,R,o){o=o||{};var a=o.a==null?.5:o.a,c=cos(a),s=sin(a);for(var i=0;i<n;i++){var h=hh(i,se,1),u=md(hh(i,se,2)+t,1),d=(h-.5)*(o.w||200),r=mz(o.de||110,-(o.at||130),u),l=22+hh(i,se,3)*34,X=(o.x||126)+c*r-s*d,Y=(o.y||110)+s*r+c*d;if(X-c*l<5||X>257||Y-s*l<5||Y>225||Y<5||X<5)continue;L.tubo([X,Y,1.5,X-c*l*.5,Y-s*l*.5,1.1,X-c*l,Y-s*l,.4],R||CEN,u<.6?2:1,{fx:1,li:-1,sb:1})}}
/* ═════════ 05 · PINCELES PROPIOS ═════════ */
var BOC=["#14030e","#3c0a20","#7a1a34","#c4485a","#f08a86"],
 PIM=["#2a1a34","#5a3c58","#8a6272","#b48c86","#d6b8a4","#f4e8d4"],          /* piel vista a través de la mica */
 MED=["#120a1e","#291538","#472a56","#6b4778","#9c78a4","#d4b0cc"];          /* medias */
function rr2(v){return rd(v)}
/* PAÑO: tela con pliegues que nacen arriba y se abren hacia abajo. P(u,v)→[x,y,z]. o.n pliegues · o.v ribete de abajo · o.u0,o.u1 ribete de los lados · o.hu huecos */
function pano(L,P,nu,nv,o){o=o||{};var R=o.R||BAT,Ri=o.Ri||VES,n=o.n||6,fa=o.fa||0,b=o.b||0,se=o.se||1,av=o.av||2.6,RV=o.RV||RIB,z0=o.z0||0;
 return telaZ(L,nu,nv,P,function(u,v,de,l){if(o.hu&&o.hu(u,v))return null;var bo=v>1-(o.v||0)||u<(o.u0||0)||u>1-(o.u1||0);
  if(o.rev?!de:de)return bo?[RV,1]:[Ri,v<.3?1:md(u*n*1.6+fa,1)<.5?1:2];
  var q=u*n+.3*sin(u*n*2.3+se)+fa+(o.cu||0)*v*v,i=fl(q),f=q-i,h=hh(md(i,48),se,1),am=mn(1,mx(0,v+z0-.12*h)*av),w1=(.07+.09*h)*am,t=f<w1?1:f<w1+(.16+.14*h)*am?2:f<.74-.16*h||am<.45?3:4;
  if(bo)return[RV,t<3?2:3];return[R,cl(t+b,1,5)]},{li:0,so:o.so,lr:R,sg:o.sg,g:o.g,sb:o.sb})}
/* articulación redonda con foquito */
function rotula(L,x,y,r,led,o){o=o||{};L.ell(x,y,r,r,o.R||MET,function(X,Y,A){var v=luzN(A.nx,A.ny);return(v>.4?4:v>-.35?3:2)+(o.b||0)},{li:0,so:o.so});if(r>3.2){L.ell(x,y,r*.6,r*.6,PLA,1,{li:-1});L.ell(x,y,r*.36,r*.36,led||RIB,o.off?1:3,{li:-1});if(r>4.4&&!o.off)L.pt(x-1,y-1,led||RIB,4,{on:1})}}
/* BRAZO DE INSTRUMENTAL: raíz A, codo K, punta T. Flaco: funda arriba, dos varillas abajo, y un cable que cuelga con retraso (o.dx,o.dy) */
function brazoM(L,A0,K,T,o){o=o||{};var k=o.k||1,b=o.b||0,d=N2(K[0]-A0[0],K[1]-A0[1]),e=N2(T[0]-K[0],T[1]-K[1]),dx=o.dx||0,dy=o.dy||0,n=[-e[1],e[0]],fo=function(x,y,A){var v=luzW(A);return cl((v>.35?4:v>-.3?3:2)+b,0,5)};
 L.tubo([A0[0]-d[1]*3*k,A0[1]+d[0]*3*k,1.35,mz(A0[0],K[0],.55)+dx,mz(A0[1],K[1],.55)+(o.cu||13)*k+dy,1.35,K[0]+e[0]*7*k,K[1]+e[1]*7*k+2,1.35],o.RC||PLA,function(x,y,A){return A.ny<0?cl(3+b,1,4):cl(2+b,1,4)},{li:0,D:7});
 /* antebrazo: varilla gruesa y varilla fina paralela */
 var q=3.1*k;L.tubo([K[0]+n[0]*q,K[1]+n[1]*q,1.15*k,T[0]+n[0]*q*.4,T[1]+n[1]*q*.4,1.05*k],MET,cl(2+b,0,5),{li:0});
 L.tubo([K[0],K[1],2.7*k,mz(K[0],T[0],.5),mz(K[1],T[1],.5),2.3*k,T[0],T[1],2.1*k],MET,fo,{li:0,so:o.so});
 var c=[mz(K[0],T[0],.52),mz(K[1],T[1],.52)];L.tubo([c[0]-e[0]*4*k,c[1]-e[1]*4*k,3.7*k,c[0]+e[0]*4*k,c[1]+e[1]*4*k,3.7*k],PLA,function(x,y,A){return cl((luzW(A)>.1?4:3)+b,0,5)},{li:0});
 /* brazo: funda de plástico con vena de luz */
 var g=L.tubo([A0[0],A0[1],4.2*k,mz(A0[0],K[0],.5),mz(A0[1],K[1],.5),4.7*k,K[0]-d[0]*4*k,K[1]-d[1]*4*k,3.2*k],o.RF||BAT,fo,{li:0,so:o.so});
 L.ln([mz(A0[0],K[0],.22),mz(A0[1],K[1],.22),mz(A0[0],K[0],.72),mz(A0[1],K[1],.72)],o.RL||RIB,cl(3+b,1,4),{en:g});
 rotula(L,K[0],K[1],5*k,o.RL,{b:b,so:o.so});rotula(L,T[0],T[1],3.2*k,o.RL,{b:b});return at(e[1],e[0])}
/* VIRUS de mentiritas que sale en el espejo: así te ve ella. Simétrico */
function virusito(L,x,y,r,ph,o){o=o||{};var R=o.R||COR,i,n=8;for(i=0;i<n;i++){var a=i/n*TAU+ph,c=cos(a),s=sin(a);L.tubo([x+c*r*.7,y+s*r*.7,mx(.7,r*.14),x+c*r*1.4,y+s*r*1.4,mx(.6,r*.12)],R,2,{li:-1,en:o.en});L.ell(x+c*r*1.45,y+s*r*1.45,mx(1,r*.24),mx(1,r*.24),R,3,{li:-1,en:o.en})}
 L.ell(x,y,r,r,R,function(X,Y,A){return A.nx+A.ny<-.5?4:A.nx+A.ny>.6?2:3},{li:-1,en:o.en});L.rec(rd(x-r*.5),rd(y-r*.3),mx(1,rd(r*.3)),mx(2,rd(r*.5)),R,0,{en:o.en});L.rec(rd(x+r*.3),rd(y-r*.3),mx(1,rd(r*.3)),mx(2,rd(r*.5)),R,0,{en:o.en});L.ln([x-r*.4,y+r*.45,x+r*.5,y+r*.45],R,0,{en:o.en})}
/* ESPEJO DE REVISIÓN: aro de focos y luna de vidrio. es escorzo del ancho (1 de frente) */
function espejo(L,x,y,a,r,o){o=o||{};var es=o.es==null?.86:o.es,c=cos(a),s=sin(a),i,X=x+c*r*(es+.12),Y=y+s*r*(es*.5+.62),g,on=o.on==null?1:o.on;
 function el(q,R,t,op){return L.f(function(px,py){var u=((px-X)*c+(py-Y)*s)/(q*es),v=(-(px-X)*s+(py-Y)*c)/q;A.nx=(px-X)/q;A.ny=(py-Y)/q;A.d=u*u+v*v;A.a=at(v,u);return A.d<=1},[X-q-1,Y-q-1,X+q+1,Y+q+1],R,t,op)}
 L.tubo([x,y,3,X-c*r*es*.9,Y-s*r*es*.9,3],MET,3,{li:0});
 el(r+1.8,PLA,2,{li:0,so:o.so});g=el(r,MET,function(px,py,A){var v=luzN(A.nx,A.ny);return v>.3?4:v>-.4?3:2},{li:-1});
 for(i=0;i<10;i++){var q=i/10*TAU+.3,u=cos(q)*(r-3)*es,v=sin(q)*(r-3),lx=X+u*c-v*s,ly=Y+u*s+v*c;L.ell(lx,ly,2,2,LUZ,on?(md(i+(o.f||0),5)===0?4:3):1,{li:-1})}
 var h=el(r-6,PLA,1,{li:-1}),m=el(r-7,VID,function(px,py,A){return A.nx*.7+A.ny>.35?1:2},{li:-1});if(o.vi!==0)virusito(L,X+(o.vx||0),Y+(o.vy||0),r*.27,o.ph||0,{en:m,R:o.RV});
 L.f(function(px,py){var u=(px-X)*.72+(py-Y)*.72;return(u>-r*.62&&u<-r*.48||u>-r*.4&&u<-r*.34)},[X-r,Y-r,X+r,Y+r],VID,4,{en:m});
 if(o.mira){/* mira que se cierra sobre el virus */[0,1,2,3].forEach(function(j){var q=j*PI/2+PI/4,d=r*.52;L.ln([X+cos(q)*d,Y+sin(q)*d,X+cos(q)*d-cos(q)*4,Y+sin(q)*d,X+cos(q)*d,Y+sin(q)*d,X+cos(q)*d,Y+sin(q)*d-sin(q)*4],RIB,4,{en:m})})}
 return[X,Y]}
/* JERINGA de caricatura: boquilla ancha y chata, sin filo. (x,y) = donde la agarra el brazo; e0..e1 crecen hacia la cámara */
function jeringa(L,x,y,a,l,r,o){o=o||{};var c=cos(a),s=sin(a),e=o.e||1,em=o.em==null?.5:o.em,R=o.R||GEL,r1=r*e;function P(u,v){return[x+c*u-s*v,y+s*u+c*v]}function pl(q){var z=[];for(var i=0;i<q.length;i+=2){var t=P(q[i],q[i+1]);z.push(t[0],t[1])}return z}
 var u0=l*.1,u1=l*.78,g,ex=.34*(o.fr||1);function rad(u){return mz(r,r1,cl((u-u0)/(u1-u0),0,1))}
 function tapa(u,q,Rr,t,op){var z=P(u,0);return L.f(function(X,Y){var p=((X-z[0])*c+(Y-z[1])*s)/(q*ex),w=(-(X-z[0])*s+(Y-z[1])*c)/q;A.nx=(X-z[0])/q;A.ny=(Y-z[1])/q;return p*p+w*w<=1},[z[0]-q-1,z[1]-q-1,z[0]+q+1,z[1]+q+1],Rr,t,op)}
 function cil(ua,ub,qa,qb,Rr,fo,op){var pa=P(ua,0),pb=P(ub,0);return L.f(function(X,Y){var U=(X-x)*c+(Y-y)*s,V=-(X-x)*s+(Y-y)*c;if(U<ua||U>ub)return false;var t=(U-ua)/(ub-ua),q=mz(qa,qb,t);A.u=t;A.w=V/q;A.nx=-s*A.w;A.ny=c*A.w;return ab(V)<=q},[mn(pa[0],pb[0])-mx(qa,qb)-1,mn(pa[1],pb[1])-mx(qa,qb)-1,mx(pa[0],pb[0])+mx(qa,qb)+1,mx(pa[1],pb[1])+mx(qa,qb)+1],Rr,fo,op)}
 var fm=function(X,Y,A){var v=luzW(A);return v>.4?4:v>-.3?3:2};
 /* émbolo: se mete conforme em sube */
 var pe=l*(.34*(1-em));tapa(-pe-2,r*.86,MET,2,{li:0});cil(-pe-2,u0,r*.3,r*.3,MET,fm,{li:0});tapa(-pe,r*.9,MET,function(X,Y,A){return A.nx+A.ny<-.2?4:3},{li:0});
 tapa(u0-1,r*1.36,PLA,3,{li:0,so:o.so});tapa(u0+1,r*1.3,MET,function(X,Y,A){return A.nx+A.ny<0?4:3},{li:0});
 /* vidrio y gel */
 var ni=mz(u0+3,u1-4,mn(.86,em));g=cil(u0,u1,r,r1,VID,function(X,Y,A){return A.w<-.7||A.w>.78?1:2},{li:0,so:o.so});tapa(u1,r1,VID,2,{g:g,li:-1});
 L.f(function(X,Y){var U=(X-x)*c+(Y-y)*s,V=-(X-x)*s+(Y-y)*c;return U>ni&&U<u1+rad(u1)*ex*.8&&ab(V)<rad(U)*.8},cj(pl([u0-4,-r1-2,u1+r1,-r1-2,u1+r1,r1+2,u0-4,r1+2])),R,function(X,Y){var V=(-(X-x)*s+(Y-y)*c)/rad((X-x)*c+(Y-y)*s);return V*(c>0?1:-1)<-.35?3:V*(c>0?1:-1)<.42?2:1},{en:g});
 var z=pl([ni-2,-rad(ni)*.82,ni+2,-rad(ni)*.82,ni+2,rad(ni)*.82,ni-2,rad(ni)*.82]);L.poly(z,PLA,3,{en:g});
 [.3,.45,.6,.75].forEach(function(t){var u=mz(u0,u1,t),q=rad(u);L.ln(pl([u,q*.86*(c>0?1:-1),u,q*.4*(c>0?1:-1)]),VID,4,{en:g})});
 var sl=c>0?-1:1;L.poly(pl([u0+4,sl*r*.74,u1-3,sl*r1*.74,u1-3,sl*r1*.5,u0+4,sl*r*.5]),VID,5,{en:g});
 /* collarín y boquilla chata con gota */
 tapa(u1+1,r1*1.08,PLA,3,{li:0});cil(u1+1,u1+r1*.5+1,r1*1.02,r1*.66,MET,fm,{li:0});cil(u1+r1*.5,l*.94+r1*.4,r1*.42,r1*.36,RIB,function(X,Y,A){return luzW(A)>.1?3:2},{li:0});tapa(l*.94+r1*.4,r1*.4,RIB,function(X,Y,A){return A.nx*c+A.ny*s>-.2?1:3},{li:0});
 var pt=P(l*.94+r1*.55,0);if(o.go!==0){var gq=(o.go||1)*r1*.46;L.ell(pt[0],pt[1]+gq*.4,gq,gq*1.12,R,function(X,Y,A){return A.nx+A.ny<-.4?5:A.nx+A.ny<.5?3:2},{li:0})}return pt}
/* GOTERO: bulbo de hule y pipeta; go 0..1 = cuánto ha caído la gota */
function gotero(L,x,y,a,k,o){o=o||{};var M=marcoP(x,y,a,k,1),z,q,ap=o.ap||0;function T_(p,R,fo,op){var m=M([p[0],p[1],p[3],p[4]]);return L.tubo([m[0],m[1],p[2]*k,m[2],m[3],p[5]*k],R,fo,op)}
 var g=T_([6,0,3,33,0,2.6],VID,function(X,Y,A){return A.w<-.5?4:A.w>.4?1:2},{li:0,so:o.so});T_([17,0,1.8,34,0,1.4],GEL,3,{en:g});z=M([33,0,42,0]);L.tubo([z[0],z[1],2*k,z[2],z[3],1.2*k],VID,3,{li:0});
 T_([3,0,4.6,7,0,4.4],PLA,function(X,Y,A){return luzW(A)>.1?4:2},{li:0});z=M([-3,0]);L.f(function(X,Y){var u=((X-z[0])*cos(a)+(Y-z[1])*sin(a))/(8.6*k),v=(-(X-z[0])*sin(a)+(Y-z[1])*cos(a))/((6.6-ap*2.4)*k);A.nx=(X-z[0])/7/k;A.ny=(Y-z[1])/7/k;return u*u+v*v<=1},[z[0]-10*k,z[1]-10*k,z[0]+10*k,z[1]+10*k],COR,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.5?4:v>-.3?3:2},{li:0,so:o.so});z=M([-6,-2.6]);
 q=M([45,0]);if(o.go!=null){var t=o.go,Y=q[1]+t*t*(o.ca||60),r=(t<.25?1+t*6:2.6)*k;if(Y<222)L.tubo([q[0],Y-r*1.6-(t>.3?2:0),.5,q[0],Y,r],GEL,function(X,Y2,A){return A.nx<-.1?4:3},{li:0})}return q}
/* TABLA DE NOTAS: hoja con renglones y una onda; q = esquinas (arriba izq, arriba der, abajo der, abajo izq) */
function tabla(L,q,o){o=o||{};var H=homo(q),bb=cj(q),g,f=o.f||0,g0=L.poly(q.map(function(v,i){return v+(i%2?2:o.gx==null?2:o.gx)}),PLA,1,{li:0,so:o.so});
 g=L.poly(q,PLA,3,{li:0});L.f(function(X,Y){var u=H(X,Y);return u[0]>.07&&u[0]<.93&&u[1]>.12&&u[1]<.95},bb,PAP,function(X,Y){var u=H(X,Y);return u[0]+u[1]*.4<.42?4:u[0]>.8?2:3},{en:g});
 L.f(function(X,Y){var u=H(X,Y),r=fl((u[1]-.24)/.115),v=(u[1]-.24)/.115-r;if(r<0||r>5||v>.42||u[0]<.16)return false;if(r===2||r===3)return false;return u[0]<.24||u[0]>.32&&u[0]<[.84,.66,0,0,.8,.3+.5*cl(o.es==null?1:o.es,0,1)][r]},bb,PAP,1,{en:g});
 L.f(function(X,Y){var u=H(X,Y);if(u[0]<.16||u[0]>.86||u[1]<.44||u[1]>.72)return false;var x=(u[0]-.16)/.7*7+f*.3,p=md(x,3.5),h=p<.5?-p*1.6:p<1?-.8+(p-.5)*3.2:p<1.5?.8-(p-1)*1.6:0;return ab(u[1]-.58-h*.12)<.032},bb,RIB,2,{en:g});
 var c=[mz(q[0],q[2],.5),mz(q[1],q[3],.5)],a=at(q[3]-q[1],q[2]-q[0]);L.poly(mv([-8,-3.4,8,-3.4,6.4,3,-6.4,3],c[0],c[1],a,o.k||1),RIB,function(X){return X<c[0]?3:2},{li:0});L.ell(c[0],c[1]-3,2.4,2.2,MET,4,{li:0});return g}
/* PINZA con dos quijadas; ap apertura en radianes */
function pinzaM(L,x,y,a,l,ap,o){o=o||{};var k=o.k||1;[-1,1].forEach(function(s){var r=a+s*ap*.5,M=marcoP(x,y,r,k,s),p=M([0,0,l*.45,l*.16,l*.8,l*.1,l,-l*.02]);L.tubo([p[0],p[1],2.6*k,p[2],p[3],3*k,p[4],p[5],2.4*k,p[6],p[7],1.7*k],o.R||MET,function(X,Y,A){var v=luzW(A);return cl((v>.3?4:v>-.4?3:2)+(o.b||0)-(s>0?0:0),0,5)},{li:0,so:o.so});p=M([l*.7,l*.03,l*.98,-l*.04]);L.ln([p[0],p[1],p[2],p[3]],COR,3,{on:1,mg:1})});rotula(L,x,y,4.6*k,o.RL,{b:o.b||0})}
/* ═════════ VESTIDO DE ADENTRO: mangas, guantes, medias, zapatos ═════════ */
var PMA=[-.14,6.4,6.4,.0,8.8,8.2,.16,9.6,8.8,.5,8.6,8.2,.86,8,7.8,1.06,7,7],PMB=[-.1,7,7,.08,8.2,8,.4,8.4,8.2,.8,9.4,9.2];
function mangaD(L,S,E,W,o){o=o||{};var k=o.k||1,es=o.es||1,b=o.b||0,R=o.R||BAT,F,u1=.8,H;
 H=hueso(L,S,E,PMA,R,{k:k,es:es,b:b,so:o.so});raya(L,H,[.62,-.9,.74,-.2,.9,.1],2);raya(L,H,[.72,.95,.82,.35,.98,.2],1);
 /* boca de la manga por dentro y puño del guante */
 F=geoH(E,W,PMB,{k:k,es:es});var q=F.pt(u1,0),r1=9.2*k,c=cos(F.a),s=sin(F.a);
 L.f(function(x,y){var X=(x-q[0])*c+(y-q[1])*s,Y=-(x-q[0])*s+(y-q[1])*c;return X*X/8/k/k+Y*Y/(r1*r1)<=1},[q[0]-r1-2,q[1]-r1-2,q[0]+r1+2,q[1]+r1+2],VES,0,{li:0});
 if(o.gu!==0){var a=F.pt(.7,0),d=F.pt(1.02,0);L.tubo([a[0],a[1],5.4*k,mz(a[0],d[0],.6),mz(a[1],d[1],.6),5*k,d[0],d[1],4.8*k],o.RG||GUA,function(X,Y,A){return lz(A.nx,A.ny,b)},{li:0})}
 F.g=pinx(L,F.te,F.bb,function(x,y,A){var t=lz(A.nx,A.ny,b),z=u1-A.U+.03*(1-A.w*A.w);return z<.1?[o.RV||RIB,cl(t,1,4)]:[R,t]},{li:0,so:o.so2||[1,2,1]});F.R=R;
 raya(L,F,[.04,-.8,.14,-.1,.1,.6],2);raya(L,F,[.22,.9,.3,.3,.5,.1],2);raya(L,F,[.12,F.lu*.55,.34,F.lu*.6,.56,F.lu*.55],5);return F}
/* guante de hule con su rollo en la boca */
function guanteD(L,x,y,a,tipo,o){o=o||{};var k=(o.k||1)*.84,R=o.R||GUA,es=o.es||1,c=cos(a),s=sin(a),r;var fn=o.puno?function(){return puno(L,x,y,a,{k:k,es:es,R:R,so:o.so})}:o.sen?function(){return senala(L,x,y,a,{k:k,es:es,R:R,so:o.so,l:o.l})}:function(){return mano(L,x,y,a,tipo,{k:k,es:es,R:R,so:o.so,pa:o.pa,or:o.or})};r=fn();
 var w=7.6*k,X=x-c*3.4*k,Y=y-s*3.4*k;L.tubo([X-s*-w,Y+c*-w,2.3*k,X,Y,2.6*k,X+s*-w,Y-c*-w,2.3*k],R,function(x_,y_,A){return A.nx*-.55+A.ny*-.7>-.1?5:3},{li:0});return r}
var PMU=[-.12,8.6,9,.1,11.6,11,.4,10.6,10.2,.8,8,8,1.05,7.4,7.4],PPA=[-.08,7,7,.08,7.6,7.4,.3,8.8,7,.62,6,5,.94,3.9,3.9,1.05,4,4];
function piernaD(L,H_,K,T_,o){o=o||{};var k=o.k||1,es=o.es||1,b=o.b||0,R=o.R||MED,F;hueso(L,H_,K,PMU,R,{k:k,es:es,b:b,so:o.so});F=hueso(L,K,T_,PPA,R,{k:k,es:es,b:b,so:o.so2||[1,2,1]});var c=[K[0],K[1]];L.ell(c[0]-1*k,c[1]-2*k,4*k,3*k,R,cl(4+b,1,5),{on:1,mg:1,li:-1});L.ell(c[0]-2*k,c[1]-3*k,1.8*k,1.2*k,R,cl(5+b,1,5),{on:1,mg:1,li:-1});raya(L,F,[.12,F.lu*.5,.36,F.lu*.55,.6,F.lu*.5],cl(5+b,1,5));return F}
/* zapatilla de tacón: (x,y) tobillo, fa rumbo de la punta */
function zapa(L,x,y,fa,k,o){o=o||{};var b=o.b||0,M=marcoP(x,y,fa,k,o.es||1),g;
 L.poly(M([-7.4,4,-3,6,-4.6,16.4,-7.8,16.4]),RIB,cl(2+b,0,5),{li:0});
 g=L.cur(M([-7.6,-3,-5,-4.6,-1,.8,4,2.6,10,4.6,17,9.4,21.6,13.6,20.4,16,14,16,7,12.6,1,8.6,-4,8.4,-8,5]),PLA,3+b,{li:0,D:5,so:o.so});L.cur(M([-3,-1,3,3.4,10,5.6,16,9.4,10,8.6,3,6.4,-3,4]),PLA,5+b,{en:g});L.cur(M([-8,5,-3,7,4,9,12,14,21,15,22,18,8,18,-6,11]),PLA,2+b,{en:g});L.ln(M([-4,8.6,1,9,7,13,14,16.4,20.4,16.4]),RIB,3+b,{on:1,mg:1,sp:1});return g}
/* BANCO de laboratorio con ruedas: (x) centro, yS altura del asiento, gi giro del banco, ro giro de las ruedas */
function banco(L,x,yS,o){o=o||{};var gi=o.gi||0,ti=o.ti||0,y=o.y||212,i,Q=[],xs=x+ti*(y-yS);
 for(i=0;i<5;i++){var a=gi+i/5*TAU;Q.push([sin(a),i,cos(a)])}Q.sort(function(a,b){return a[0]-b[0]});
 function rama(q){var X=x+q[2]*33,Y=y+q[0]*7;L.tubo([x,y-5,3.6,mz(x,X,.6),mz(y-5,Y-3,.4)-1,3,X,Y,2.4],MET,function(X_,Y_,A){return A.ny<-.1?(q[0]>0?4:3):2},{li:0});
  L.ell(X,Y+5.4,4,4,PLA,function(X_,Y_,A){return A.nx+A.ny<-.3?4:2},{li:0});var r=(o.ro||0)+q[1];L.pt(X+cos(r)*1.6,Y+5.4+sin(r)*1.6,MET,4,{on:1});L.pt(X,Y+5.4,MET,3,{on:1})}
 Q.filter(function(q){return q[0]<=0}).forEach(rama);
 L.tubo([x,y-3,5,mz(x,xs,.5),mz(y,yS,.5),4.6],PLA,function(X,Y,A){return A.nx<-.3?4:A.nx<.4?3:2},{li:0});L.tubo([mz(x,xs,.42),mz(y,yS,.42),3,xs,yS+4,3],MET,function(X,Y,A){return A.nx<-.1?5:A.nx<.5?3:2},{li:0});
 Q.filter(function(q){return q[0]>0}).forEach(rama);
 var ry=6.4;L.ell(xs,yS+6,25,ry,PLA,2,{li:0});var g=L.f(function(X,Y){var u=(X-xs)/26;if(ab(u)>1)return false;var h=sq(1-u*u)*ry;return Y>=yS-h&&Y<=yS+5+h},[xs-27,yS-ry-1,xs+27,yS+ry+6],o.R||GEL,function(X,Y){var u=(X-xs)/26,h=sq(mx(0,1-u*u))*ry;return Y<yS+h?(u<-.1?3:2):Y>yS+3+h?1:u<-.4?3:u<.5?2:1},{li:0,so:o.so});L.f(function(X,Y){var u=(X-xs)/26;return ab(Y-yS-2-sq(mx(0,1-u*u))*ry)<.6},[xs-26,yS,xs+26,yS+14],MET,3,{en:g});return[xs,yS]}
/* ═════════ 06 · CABEZA ═════════ x derecha, y abajo, centro entre los ojos. O = contorno, M = piel (gira con yw).
   o={a,yw,k, par,pin párpados, mx,my mirada, cj cejas [alza,alza,enojo,enojo], ab boca, sm sonrisa, di dientes, emp vaho 0..1, gaf 1 puestas · 2 en la frente · 0 fuera,
   res 1 respirador · 0 sin él · 2 roto, pe 1 chongo · 2 medio suelto · 3 suelto, vx,vy retraso, ri ojos de risa} */
function marcoC(X,Y,o){var a=o.a||0,k=o.k||1,yw=o.yw||0,c=cos(a),s=sin(a),cy=cos(yw*.9),sy=sin(yw*.9)*17;function pon(x,y,r){x*=k;y*=k;r.push(X+x*c-y*s,Y+x*s+y*c)}
 function O(p){var r=[];for(var i=0;i<p.length;i+=2){var y=p[i+1];pon(p[i]+yw*4*cl((y+6)/30,-.3,1),y,r)}return r}
 function M(p){var r=[];for(var i=0;i<p.length;i+=2){var x=p[i],z=sq(mx(0,1-x*x/620));pon(x*cy+z*sy,p[i+1],r)}return r}
 return{O:O,M:M,k:k,a:a,X:X,Y:Y,yw:yw,c:c,s:s}}
/* ojo pintado por pixel dentro de una luna (gafa) o directo en la piel. lu: 1 con vidrio */
function ojoD(L,m,G,cx,cy,s,o){var k=m.k,an=Math.asin(cl(cx/24.9,-1,1))+m.yw*.9,fx=mx(.4,cos(an)),c=m.M([cx,cy]),lu=o.lu,rx=(lu?10.2:9)*k*fx,ry=(lu?10.6:9)*k,OJ=o.OJ||OJA,RL=lu?VID:PIL,par=o.par||0,pin=o.pin||0,ang=o.ang||0,ix=(o.mx||0)*.34,iy=(o.my||0)*.3+.02,ri=ry*(o.ir||.47),emp=lu?o.emp||0:0,i;
 function uv(X,Y){var x=X-c[0],y=Y-c[1];return[(x*m.c+y*m.s)/rx,(-x*m.s+y*m.c)/ry]}
 function T(u){return-.7*(1-Math.pow(ab(u),2.4))-.1*s*u}function Bt(u){return.6*(1-Math.pow(ab(u),2.6))-.1*s*u}
 function lid(u){return mz(T(u),Bt(u),par*.92)+ang*s*-u*.3*(1-par*.7)}
 var cer=par>=.93;
 pinx(L,function(X,Y){var q=uv(X,Y);if(lu)return q[0]*q[0]+q[1]*q[1]<=1;return ab(q[0])<1.1&&q[1]>T(q[0]*.92)-.34&&q[1]<Bt(q[0]*.92)+.16},[c[0]-rx*1.2-1,c[1]-ry*1.2-1,c[0]+rx*1.2+1,c[1]+ry*1.2+1],function(X,Y){
  var q=uv(X,Y),u=q[0],v=q[1],d=u*u+v*v;
  if(emp>0){var vh=1-emp*1.9+.16*sin(u*5+cx)+.1*sin(u*11);if(v>vh){var go=ab(md(u*2.2+.4,1)-.5)<.07&&v<vh+.9;if(!go)return[MAS,v<vh+.12?5:u+v<-.2?4:3]}}
  if(lu&&d>.8)return[RL,u+v<-.5?3:1];
  var t=T(u),b=Bt(u);
  if(cer){var cu=o.ri?.22-.62*(1-u*u):.0+.34*(1-u*u);if(ab(u)<.92&&ab(v-cu)<.115)return[TINTA,0];return[RL,lu?(v<cu?2:1):v<cu?(v>t-.1?3:4):3]}
  if(ab(u)>=.98||v<t-.04||v>b+.04){if(!lu)return v<t?[RL,v<t-.2?3:2]:[RL,2];return[RL,v<t?(v<t-.2?1:2):1]}
  var ly=lid(u),lb=mz(b,t,pin*.7);
  if(v<ly-.09)return[RL,lu?(v<ly-.34?2:3):v<ly-.34?3:4];if(v<ly+.09)return[TINTA,0];
  if(v>lb){return v<lb+.1?[TINTA,0]:[RL,lu?2:3]}
  var dx=(X-c[0]-ix*rx*(lu?1:.9))/(ri*mx(.62,fx)),dy=(Y-c[1]-iy*ry)/ri,r=dx*dx+dy*dy;
  if(r<=1){if(r<.2*(o.pu||1))return[OJ,0];return[OJ,r>.74?1:dy>.42?4:dy>.02?3:2]}
  return[OJ,v<ly+.3||u*s>.72?5:6]},{en:G});
 if(!cer&&emp<.6){var h=[c[0]+ix*rx-ri*.42,c[1]+iy*ry-ri*.5];if(par<.62)L.rec(rd(h[0]-.8),rd(h[1]-.8),k>1.15?3:2,2,OJ,7,{en:G})}
 /* pestañas */
 if(emp<.7){var yy=cer?(o.ri?.1:.16):lid(s*.9);[[.86,1.16,-.2],[.66,.98,-.36]].forEach(function(e){if(!lu||1){var a=[c[0]+s*e[0]*rx*.98,c[1]+(yy+(cer?0:0))*ry],b=[c[0]+s*e[1]*rx*(lu?.86:1.05),c[1]+(yy+(cer?.2:e[2]))*ry];L.ln([a[0],a[1],b[0],b[1]],TINTA,0,{en:G})}})}
 return{c:c,rx:rx,ry:ry}}
function gafas(L,m,G,o){var k=m.k,R=[];/* marco de hule, vidrio y reflejo */
 [[9.2,-.8,1],[-9,-.6,-1]].forEach(function(q){var an=Math.asin(q[0]/24.9)+m.yw*.9,fx=mx(.4,cos(an)),c=m.M([q[0],q[1]]),rx=10.2*k*fx,ry=10.6*k;
  L.ell(c[0],c[1],rx+3*k,ry+2.8*k,o.RM||MET,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.42?4:v>-.3?3:2},{li:0,so:[1,3,1]});
  var g=L.ell(c[0],c[1],rx+.6,ry+.6,VID,1,{li:0});R.push([ojoD(L,m,g,q[0],q[1],q[2],asi(o,{lu:1,par:o.par[q[2]<0?0:1],pin:(o.pin||[0,0])[q[2]<0?0:1],ang:(o.cj||[0,0,0,0])[q[2]<0?2:3]*.5})),g])});
 /* puente y reflejos */
 var a=R[1][0].c,b=R[0][0].c,p=[mz(a[0],b[0],.58)+1*k,mz(a[1],b[1],.58)-3*k];L.ell(p[0],p[1],3*k,2.6*k,o.RM||MET,3,{li:0});
 R.forEach(function(r,i){var e=r[0],g=r[1],fx=e.rx/10.2/k;L.f(function(X,Y){var u=(X-e.c[0])/e.rx,v=(Y-e.c[1])/e.ry,z=u*.7+v*.72,w=-u*.72+v*.7;return(z<-.62&&z>-.8||z<-.5&&z>-.56)&&ab(w)<.5},[e.c[0]-e.rx,e.c[1]-e.ry,e.c[0]+e.rx,e.c[1]+e.ry],VID,5,{en:g});
  if(o.des)L.f(function(X,Y){var u=(X-e.c[0])/e.rx,v=(Y-e.c[1])/e.ry,z=u*.7+v*.72;return ab(z-mz(-1.3,1.3,o.des))<.2},[e.c[0]-e.rx,e.c[1]-e.ry,e.c[0]+e.rx,e.c[1]+e.ry],VID,5,{en:g})});return R}
function cejaD(L,m,cx,cy,s,w,al,an,g){var us=[-1.05,-.4,.3,1.05],th=[1.3,2.3,1.9,.6],t=[];us.forEach(function(u,i){var p=m.M([cx+s*u*w,cy-al-(1-u*u)*2+an*-u*3]);t.push(p[0],p[1],th[i]*(g||1)*m.k)});L.tubo(t,PEL,function(x,y,A){return A.ny<-.3?2:1},{li:-1})}
/* respirador: mica transparente que deja ver la boca, orilla de hule, dos filtros */
function respirador(L,m,G,o,dj){var k=m.k,M=m.M,O=m.O,ro=o.res===2,p=ro?[-9.6,10,-5,7,0,6.4,2,10,.4,13,3.4,16,1.4,20+dj,3.6,24+dj,-3,24+dj,-8.6,20+dj,-11,15]:[-9.6,10,-4.4,6.8,1,5.8,6.4,6.8,11.6,10,12.8,15,10,21+dj,4,25+dj,-3.4,24.6+dj,-8.6,20.6+dj,-11,15],q=M(p);
 var q2=sp(q,2,1,6),d=enP(q2);if(!ro||1){L.f(d,cj(q2),MAS,3,{li:0,so:[1,3,1]})}var mc=[0,0];for(var i=0;i<q.length;i+=2){mc[0]+=q[i];mc[1]+=q[i+1]}mc[0]/=q.length/2;mc[1]/=q.length/2;var r=q2.map(function(v,i){return mc[i%2]+(v-mc[i%2])*.82});var g=L.poly(r,PIM,function(X,Y){return X<mc[0]-5*k?4:X<mc[0]+5*k?3:2},{li:-1});
 L.f(function(X,Y){return Y>mc[1]+7*k+dj*.6},cj(r),PIM,2,{en:g});return{g:g,p:r,c:mc,d:enP(r)}}
function filtroR(L,x,y,rx,ry,o){L.ell(x+1.6,y+1.2,rx,ry,PLA,2,{li:0});L.ell(x,y,rx,ry,PLA,function(X,Y,A){return A.nx+A.ny<-.3?5:3},{li:0,so:[1,2,1]});L.ell(x,y,rx*.62,ry*.62,RIB,1,{li:-1});L.ell(x,y,rx*.42,ry*.42,RIB,(o&&o.on===0)?2:3,{li:-1});if(rx>4)L.pt(x-1.4,y-1.6,RIB,4,{on:1})}
function labios(L,m,G,o,x0,yc,w,en){var M=m.M,k=m.k,sm=o.sm||0,ab_=mx(0,o.ab||0),d=ab_*7,e=-sm*2;function cu(p,R,t){L.cur(M(p.map(function(v,i){return i%2?v:v+x0})),R,t,{en:G,D:5,cl:en})}
 if(ab_>.07||o.di>.5){var dd=mx(d,o.di>.5?3:0);cu([-w,yc+e,-w*.4,yc-1.8,w*.4,yc-1.8,w,yc+e,w*.8,yc+2+dd*.8,0,yc+3+dd,-w*.8,yc+2+dd*.8],BOC,0);cu([-w*.78,yc-.6+e*.5,0,yc-1.4,w*.78,yc-.6+e*.5,w*.66,yc+1.4+dd*.18,0,yc+1.8+dd*.18,-w*.66,yc+1.4+dd*.18],PAP,4);if(d>3.4)cu([-w*.5,yc+dd,0,yc+dd*.66,w*.5,yc+dd,0,yc+dd+2],BOC,3);if(o.di>.5)L.ln(M([x0-w*.6,yc+2,x0+w*.6,yc+2]),BOC,0,{en:G})}
 var D=ab_>.07||o.di>.5?mx(d,o.di>.5?3:0):0;cu([-w,yc+e,-w*.5,yc-2.6+e*.3,-w*.12,yc-3,0,yc-2.3,w*.12,yc-3,w*.5,yc-2.6+e*.3,w,yc+e,w*.5,yc-.3,0,yc+.3,-w*.5,yc-.3],LAB,2);cu([-w*.86,yc+e*.8+D*.5,-w*.4,yc+.6+D,0,yc+1+D,w*.4,yc+.6+D,w*.86,yc+e*.8+D*.5,w*.5,yc+3.2+D,0,yc+4+D,-w*.5,yc+3.2+D],LAB,3);L.ln(M([x0-w*.36,yc+2.2+D,x0+w*.06,yc+2.4+D]),LAB,4,{en:G});
 [-1,1].forEach(function(s){L.ln(M([x0+s*w,yc+e,x0+s*(w+1.8),yc+e-sm*1.4-.2]),PIL,1,{en:G})})}
function tubito(L,x,y,a,l,k){var M=marcoP(x,y,a,k,1),p=M([0,0,l,0]);var g=L.tubo([p[0],p[1],3*k,p[2],p[3],3*k],VID,function(X,Y,A){return A.w<-.3?4:A.w>.4?1:2},{li:0});p=M([l*.42,0,l-1.4,0]);L.tubo([p[0],p[1],1.8*k,p[2],p[3],1.8*k],GEL,function(X,Y,A){return A.w<-.1?4:3},{en:g});p=M([-1,0,1.4,0]);L.tubo([p[0],p[1],3.8*k,p[2],p[3],3.8*k],COR,3,{li:0})}
/* mechón con hebra de luz: p curva, r grueso */
function mecho(L,p,r,o){o=o||{};var n=p.length/2,q=[],i;for(i=0;i<n;i++){var t=i/(n-1);q.push(p[i*2],p[i*2+1],r*(t<.2?.8+t:1-.86*Math.pow((t-.2)/.8,1.5)))}var T=tubT(q,8),R=o.R||PEL,b=o.b||0,g=L.f(T.te,T.bb,R,function(x,y,A){var v=luzN(A.nx,A.ny);return cl((v>.35?4:v>-.3?3:2)+b,1,5)},{li:o.li==null?0:o.li,so:o.so,sb:o.sb,g:o.g});
 if(r>2.6){sobre(L,T,R,g,function(s,w,A){return ab(w-.22)<.7/A.r&&A.u>.08&&A.u<.8?cl(1+b,0,5):ab(w+.4)<.6/A.r&&A.u>.2&&A.u<.62?cl(5+b,1,5):null})}
 if(o.pu)sobre(L,T,o.RP||GEL,g,function(s,w,A){return A.u>1-o.pu+.06*ab(w)?(w<0?4:3):null});return g}
function cabezaD(L,X,Y,o){var m=marcoC(X,Y,o),O=m.O,M=m.M,k=m.k,yw=m.yw,ab_=mx(0,o.ab||0),dj=ab_*4,G,p,i,q,pe=o.pe||1,vx=o.vx||0,vy=o.vy||0,gaf=o.gaf==null?1:o.gaf,res=o.res==null?1:o.res,emp=o.emp||0,par=o.par||[0,0],cj_=o.cj||[0,0,0,0];
 function cu(p,t,R,e){L.cur(p,R||PIL,t,{en:e||G,D:5})}
 function pel(p,t,op){return L.cur(p,PEL,t,asi({li:0,D:5},op||{}))}
 /* chongo con dos tubos de ensaye por pasadores */
 if(pe<3){var bx=-17.5-vx*.14,by=-27.6-vy*.14,z=O([bx,by]);if(o.tub!==0){p=O([bx+3,by-3]);tubito(L,O([bx+15,by-13.6])[0],O([bx+15,by-13.6])[1],m.a+2.4,30,k*.92);tubito(L,O([bx-10,by-17.6])[0],O([bx-10,by-17.6])[1],m.a+1.12,30,k*.92)}
  var bg=L.ell(z[0],z[1],12.6*k,11.6*k,PEL,function(x,y,A){var v=luzN(A.nx,A.ny);return v>.5?4:v>-.25?3:v>-.6?2:1},{li:0});
  L.ln(O([bx-10,by+2,bx-5,by-7,bx+4,by-8,bx+9,by-1]),PEL,1,{en:bg,sp:1});L.ln(O([bx-7,by+7,bx-2,by-1,bx+5,by-2,bx+8,by+5]),PEL,1,{en:bg,sp:1});L.ln(O([bx-8,by-3,bx-3,by-9,bx+3,by-10]),PEL,5,{en:bg,sp:1});L.ln(O([bx-4,by+2,bx,by-3.4,bx+4,by-3]),PEL,4,{en:bg,sp:1})}
 /* nuca */
 pel(O([-18,-22,-23,-14,-22.6,-2,-18,8,-11,11,-6,0,-6,-20]),2);
 /* oreja con arete */
 var e=O([-20.4-yw*1.4,1]);if(yw>-.4){var eg=L.ell(e[0],e[1],4.8*k,6.8*k,PIL,3,{li:0});L.ell(e[0]+.6*k,e[1]+.4*k,2.6*k,4.2*k,PIL,2,{en:eg});L.ell(e[0]-1.4*k,e[1]-3*k,2*k,2*k,PIL,4,{en:eg});var er=[e[0]-.6*k-vx*.16,e[1]+10.4*k];L.tubo([e[0]-.6*k,e[1]+6*k,.7,er[0],er[1],1],MET,4,{li:0});L.ell(er[0],er[1]+1.4*k,2.6*k,3*k,GEL,function(x,y,A){return A.nx+A.ny<-.1?4:3},{li:0})}
 /* cara */
 G=L.cur(O([-17,-28,-19.4,-6,-18.4,5,-14.6,13.4+dj*.4,-8,21.4+dj,-.4,26+dj,5,25+dj,11.4,19.4+dj,15.4,12+dj*.4,17.6,4,18.4,-6,16,-28]),PIL,3,{li:0,D:5});m.G=G;
 cu(O([7,-22,13,-6,11.4,6,12.6,16+dj*.5,5,26+dj,2,30+dj,30,32+dj,30,-22]),2);cu(O([14.4,-22,16.6,-4,14.4,8,13.6,14+dj*.4,8,26+dj,30,30+dj,30,-22]),1);
 cu(O([-18.6,6,-13,7,-11,12,-13.4,16+dj*.4,-17,12]),4);cu(O([-7,21+dj,-2,20+dj,2,22+dj,-1,25+dj,-5,24+dj]),4);
 /* sombra del pelo y frente */
 cu(O([-22,-26,-20,-14,-15,-18.4,-6,-22,6,-22.6,14,-20,19,-13,24,-28]),2);cu(O([-12,-17.6,-4,-20,3,-19.4,-1,-14,-9,-13]),4);
 var gp={par:par,pin:o.pin,mx:o.mx,my:o.my,cj:cj_,OJ:o.OJ,emp:emp,ri:o.ri,des:o.des,pu:o.pu,ir:o.ir,RM:o.RM};
 /* correa por detrás */
 function correa(dy){L.poly(O([-23.4,-4.6+dy,-12,-4+dy,-12,2.6+dy,-23.4,1.4+dy]),PLA,function(x,y){return y<O([0,-2+dy])[1]?4:3},{li:0})}
 if(gaf!==1){cejaD(L,m,9.2,-10.6,1,6.8,cj_[1],cj_[3],.95);cejaD(L,m,-9,-10.4,-1,7.4,cj_[0],cj_[2],1.05);ojoD(L,m,G,9.2,-.4,1,asi(gp,{par:par[1],pin:(o.pin||[0,0])[1],ang:cj_[3]*.5}));ojoD(L,m,G,-9,-.2,-1,asi(gp,{par:par[0],pin:(o.pin||[0,0])[0],ang:cj_[2]*.5}));/* ojeras de tanto turno */L.ln(M([-14,9,-9.4,10.6,-5,9]),PIL,2,{en:G,sp:1});L.ln(M([5.4,9,9.4,10.4,13,8.8]),PIL,1,{en:G,sp:1})}
 /* nariz */
 cu(M([.4,1,-1.6,8,-3,11,-.6,12.6,2.8,12.4,3.8,10.4,2.6,6,2.4,1]),3);L.ln(M([-2.8,11.2,-.4,12.6,2.6,12.2,3.8,10]),PIL,1,{en:G,sp:1});q=M([-.4,9.2]);L.rec(rd(q[0]-1),rd(q[1]-1),2,2,PIL,5,{en:G});
 /* boca, con mica o al aire */
 var by_=17.4,rs=null;if(res===1||res===2)rs=respirador(L,m,G,o,dj);
 if(rs&&res===1){labios(L,m,rs.g,o,.6,by_,o.w||6);if(emp>0){var c_=rs.c;L.f(function(x,y){return y>c_[1]+(1-emp*1.7)*9*k+sin(x*.7)*1.4},cj(rs.p),MAS,4,{en:rs.g})}L.f(function(x,y){var u=(x-rs.c[0])*.6+(y-rs.c[1])*.8;return u<-7.4*k&&u>-9.4*k||u<-5.6*k&&u>-6.4*k},cj(rs.p),MAS,5,{en:rs.g})}
 else if(rs){labios(L,m,G,o,.6,by_,o.w||6);labios(L,m,rs.g,o,.6,by_,o.w||6);L.ln(M([2,8,.6,13,3.6,16,1.4,20+dj]),MAS,5,{on:1,mg:1})}
 else labios(L,m,G,o,.6,by_,o.w||6);
 if(rs){var f1=M([-11,15.6+dj*.4]),f2=M([12,15.4+dj*.4]);if(res===1){filtroR(L,f2[0]+1*k,f2[1],3.6*k,5*k,o)}m.f2=f2;m.f1=[f1[0]-1.6*k,f1[1]+.6*k]}
 /* gafas */
 if(gaf===1){correa(0);m.L=gafas(L,m,G,gp);cejaD(L,m,10,-13.6,1,5.6,cj_[1],cj_[3],.95);cejaD(L,m,-9.6,-14.4,-1,7,cj_[0],cj_[2],1.05)}
 /* copete: jalado hacia atrás, raya de lado y mechón de canas */
 var gp2=pel(O([-20.6,-6,-23.4,-14,-21.6,-26,-14,-34,-3,-37,8,-35.6,16.6,-29.4,20.6,-19,20,-8,17.6,-10,16.4,-18,11.6,-24,4.6,-26.6,-2,-25,-9,-22,-15.4,-16,-18,-6]),3);
 L.cur(O([10,-37,15,-26,17,-14,19,-4,26,-6,24,-38]),PEL,2,{en:gp2});L.cur(O([-22,-14,-19.6,-25,-12,-31.4,-6,-33,-11,-28,-17,-20]),PEL,4,{en:gp2});
 L.ln(O([5,-27,-3,-30,-14,-30,-19.6,-26]),PEL,1,{en:gp2,sp:1});L.ln(O([1,-26,-8,-26,-16.4,-21.6,-20.6,-14]),PEL,1,{en:gp2,sp:1});L.ln(O([6,-27.4,2,-33,-6,-36]),PEL,1,{en:gp2,sp:1});L.ln(O([7,-27,13,-27,17.8,-18]),PEL,1,{en:gp2,sp:1});L.ln(O([-8,-32,-15,-28.4,-19,-21]),PEL,5,{en:gp2,sp:1});
 L.cur(O([5.6,-26.6,3,-29.6,-4,-33,-12.4,-33,-6,-34.6,3,-33,8,-28]),MAS,3,{en:gp2});L.ln(O([4,-30,-3,-33.4,-9,-33.8]),MAS,4,{en:gp2,sp:1});
 /* mechón rebelde que cae y llega tarde */
 if(pe<3){var hx=vx*.5,hy=vy*.4;mecho(L,O([-19,-13,-22.4,-4,-21+hx*.4,6+hy*.4,-23+hx,15+hy]),2.6*k,{});
  mecho(L,O([8,-29,17,-27,23,-19+hy*.3,25.4+hx*.6,-11+hy*.6,23+hx,-5+hy]),2.8*k,{});if(pe===2){mecho(L,O([2,-26,-4,-22,-7.6+hx*.4,-15,-5+hx,-9.4+hy]),2.6*k,{});mecho(L,O([-20,-24,-27,-20,-31+hx*.6,-10+hy*.5,-28+hx,-1+hy]),3*k,{})}}
 if(res===1){filtroR(L,m.f1[0],m.f1[1],5.4*k,5.6*k,o)}else if(res===2)filtroR(L,m.f1[0],m.f1[1],5.4*k,5.6*k,{on:o.on2||0});
 if(gaf===2){/* levantadas */var w=asi(o,{});}
 return m}
/* ═════════ 07 · ESQUELETO ═════════ */
var WFD=[0,7,7,.05,12,11,.13,17,15,.3,17,17.6,.46,13.6,14,.62,11,11,.76,12.4,12.6,.92,16.4,16.6,1.06,18,18];
function marcoT(t){var N=t.N,C=t.C,dx=C[0]-N[0],dy=C[1]-N[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,Qx=(N[0]+C[0])/2+nx*(t.cb||0)*2,Qy=(N[1]+C[1])/2+ny*(t.cb||0)*2,W=sp(t.W||WFD,3,0,4),k0=t.k0||1,k1=t.k1==null?k0:t.k1,yw=t.yw||0,ab1=t.br||0;
 function an(s,q){var i=0,n=W.length/3;while(i<n-2&&W[i*3+3]<s)i++;var u=cl((s-W[i*3])/((W[i*3+3]-W[i*3])||1),0,1);return mz(W[i*3+q],W[i*3+3+q],u)*mz(k0,k1,s)+ab1*mx(0,1-ab(s-.28)*3.2)}
 function F(s,w){var a=1-s,x=a*a*N[0]+2*s*a*Qx+s*s*C[0],y=a*a*N[1]+2*s*a*Qy+s*s*C[1],tx=2*a*(Qx-N[0])+2*s*(C[0]-Qx),ty=2*a*(Qy-N[1])+2*s*(C[1]-Qy),m=Math.hypot(tx,ty)||1,e=w*(w<0?an(s,1):an(s,2));return[x+ty/m*e,y-tx/m*e]}
 function wf(f){return sin(cl(f*PI/2+yw,-PI/2,PI/2))}
 function G(p){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i],wf(p[i+1]));o.push(q[0],q[1])}return o}
 return{F:F,G:G,wf:wf,yw:yw,l:l,k:k0}}
var CIC={idle:1,run:1,tired:1};
function pol(a,l){return[cos(a*GR)*l,sin(a*GR)*l]}
/* brazos humanos: a=[hombro→codo, codo→mano] en grados, l largos, f=[x,y,peso] para clavar la mano en un punto. Brazos de instrumental: T punta, a rumbo de la herramienta, l largos, r lado del codo */
function juntas(E){var ca=E.ca,t=E.to,N=ma(ca,pol(t[0]-90,t[1])),T={N:N,C:ca,cb:E.cb,yw:E.yt,br:E.br,k0:E.kt||1},B=marcoT(T),J={ca:ca,N:N,B:B},hw=E.hw||[-.92,.86];
 J.hI=ma(B.F(.15,hw[0]),E.dI||[0,0]);J.hD=ma(B.F(.15,hw[1]),E.dD||[0,0]);J.cz=asi(E.cz,{x:N[0]+E.cz.dx,y:N[1]+E.cz.dy});
 ["I","D"].forEach(function(s){var b=E["b"+s],h=J["h"+s],e=ma(h,pol(b.a[0],b.l[0])),m=ma(e,pol(b.a[1],b.l[1]));if(b.f&&b.f[2]>0){m=[mz(m[0],b.f[0],b.f[2]),mz(m[1],b.f[1],b.f[2])];var e2=codo(h,m,b.l[0],b.l[1],b.r||1);e=[mz(e[0],e2[0],b.f[2]),mz(e[1],e2[1],b.f[2])]}J["e"+s]=e;J["m"+s]=m});
 J.mo=E.mo?ma(B.F(E.mo[0],E.mo[1]),[E.mo[2]||0,E.mo[3]||0]):B.F(.36,-1);J.M=(E.M||[]).map(function(q,i){var R=E.MR?ma(J.mo,E.MR[i]):J.mo,T_=q.rel?ma(J.mo,q.T):q.T;return{R:R,T:T_,a:q.a,K:codo(R,T_,q.l[0],q.l[1],q.r)}});
 if(E.P){J.P=E.P.map(function(p){var H=ma(ca,p.h||[0,0]),T_=p.rel?ma(ca,p.t):p.t;return{H:H,T:T_,K:codo(H,T_,p.l[0],p.l[1],p.r),fa:p.fa}})}return J}
function historia(fn,st,f,n){var M={};function g(i){return M[i]||(M[i]=juntas(CIC[st]?fn(st,md(i,n),n):i<0?fn("idle",md(i,12),12):fn(st,i,n)))}return function(k){var x=f-k,i=fl(x),t=x-i;return t<.01?g(i):mezcla(g(i),g(i+1),t)}}
function monta(L,E,J,H,w,fn){if(E.antes)E.antes(L,E,J,H);if(E.solo)E.solo(L,E,J,H);else if(E.dx||E.dy){var Q=lienzoM();fn(Q,E,J,H,w);pegaT(L,Q,rd(E.dx||0),rd(E.dy||0))}else fn(L,E,J,H,w);if(E.despues)E.despues(L,E,J,H)}
/* retraso de lo blando: cuánto se movió la cabeza o el pecho hace k cuadros */
function atraso(J,H,k,q){var a=q?J.cz:{x:J.N[0],y:J.N[1]},h=H(k),b=q?h.cz:{x:h.N[0],y:h.N[1]};return[cl(b.x-a.x,-16,16),cl(b.y-a.y,-12,12)]}
/* ═════════ EL TRONCO ═════════ vestido, bata abierta con solapas, cuello y mochila */
function cuelloD(L,B,cz,o){var a=B.F(.02,0),m=marcoC(cz.x,cz.y,cz),b=m.O([-1,19]),k=cz.k,T=tubT([a[0],a[1]+7,7.4*k,mz(a[0],b[0],.5),mz(a[1],b[1],.5),6*k,b[0],b[1],6.6*k],5),g=pinta(L,T,PIL,function(x,y,A){return A.nx<-.4?3:A.nx<.3?2:1},{li:0});
 /* cuello alto del vestido */
 sobre(L,T,VES,g,function(s,w,A){return A.u<.66?(w>.2?4:w>-.5?3:2):A.u<.74?4:null});return g}
function vestidoD(L,B,o){o=o||{};var p=[],i,n=14,s1=o.s1||1.02;for(i=0;i<=n;i++){var a=B.F(i/n*s1,-1);p.push(a[0],a[1])}for(i=n;i>=0;i--){a=B.F(i/n*s1,1);p.push(a[0],a[1])}var g=L.poly(p,VES,3,{li:0}),G=B.G;
 L.cur(G([-.02,.5,.2,.3,.42,.5,.62,.3,1.1,.4,1.1,1.4,-.02,1.4]),VES,2,{en:g});L.cur(G([.12,-.5,.26,-.2,.36,-.5,.26,-.9]),VES,4,{en:g});L.cur(G([.12,.2,.26,.36,.35,.12,.24,-.06]),VES,4,{en:g});return g}
/* la bata del tronco: tela con volumen que gira con el pecho; ap=[arriba,cintura,abajo] cuánto se abre */
function bataT(L,B,o){o=o||{};var ap=o.ap||[.62,.05,.3],yw=B.yw,s1=o.s1||1.05,ph=o.ph||0,on=o.on||0;function ab2(s){return s<.56?mz(ap[0],ap[1],Math.pow(s/.56,1.3)):mz(ap[1],ap[2],(s-.56)/.5)}
 var g=telaZ(L,34,26,function(u,v){var s=.02+v*(s1-.02),an=mz(-PI/2,PI/2,u),w=sin(an),p=B.F(mn(s,1),w*1.07),e=s>1?s-1:0,dn=B.F(1,0),up=B.F(.9,0);return[p[0]+(dn[0]-up[0])*10*e,p[1]+(dn[1]-up[1])*10*e,cos(an)*17+(s>.5?sin(an*5+ph)*1.4*(s-.4):0)]},
  function(u,v,de,l){var s=.02+v*(s1-.02),a=mz(-PI/2,PI/2,u)-yw,o_=ab2(s),d=ab(a+.04)-o_;if(d<0)return null;var bz=.1/mx(.45,cos(a+yw));if(d<bz)return[RIB,a<0?3:2];
   var t=l>.74?4:l>.34?3:l>.04?2:1;if(s<.44&&d<.5*(1-s/.6)){/* solapa */if(d>.5*(1-s/.6)-.09)return[BAT,1];return[BAT,cl(t+1,2,5)]}
   /* pliegues que nacen de la cintura */var q=md(a*2.6+.3,1);if(s>.5&&q<.16*mn(1,(s-.5)*5))t=mx(1,t-1);if(s<.52&&s>.3&&ab(a+.9-(s-.4)*2)<.09)t=mx(1,t-1);return[BAT,t]},{li:0,so:o.so,lr:BAT});
 /* botón y bolsa con plumas */
 if(o.bot!==0){var b=B.G([.6,-.18]);L.ell(b[0],b[1],1.8,1.8,RIB,3,{li:0})}
 if(o.bol!==0){var c=B.G([.27,-.98,.27,-.62,.42,-.6,.43,-.94]);L.poly(B.G([.17,-.9,.17,-.82,.3,-.82,.3,-.9]),RIB,3,{li:0});L.poly(B.G([.19,-.76,.19,-.69,.3,-.69,.3,-.76]),COR,3,{li:0});L.poly(c,BAT,function(x){return x<c[0]+(c[2]-c[0])*.4?3:2},{li:0});L.ln([c[0],c[1],c[2],c[3]],BAT,5,{on:1,mg:1})}return g}
/* mochila: tanque de aire con ventana de gel, de ahí salen los brazos */
function mochilaD(L,J,o){o=o||{};var c=J.mo,B=J.B,a=B.F(0,0),d=B.F(1,0),e=N2(d[0]-a[0],d[1]-a[1]),k=o.k||1;L.tubo([c[0]-e[0]*15*k,c[1]-e[1]*15*k,8*k,c[0],c[1],9*k,c[0]+e[0]*17*k,c[1]+e[1]*17*k,8*k],MET,function(x,y,A){return A.w*(e[1]>0?1:-1)>.35?4:A.w*(e[1]>0?1:-1)>-.3?3:2},{li:0});
 var g=L.tubo([c[0]-e[0]*7*k-2,c[1]-e[1]*7*k,4*k,c[0]+e[0]*9*k-2,c[1]+e[1]*9*k,4*k],GEL,function(x,y,A){return A.u<(o.ni||.3)?1:A.w>.1?3:2},{li:0});L.tubo([c[0]-e[0]*19*k,c[1]-e[1]*19*k,4*k,c[0]-e[0]*15*k,c[1]-e[1]*15*k,5*k],PLA,3,{li:0})}
/* manguera corrugada de a hasta b, cuelga y se mece */
function manguera(L,a,b,cu,dx,dy,r,o){o=o||{};var T=tubT([a[0],a[1],r,mz(a[0],b[0],.32)+dx+(o.ax||0),mz(a[1],b[1],.32)+cu+dy,r,mz(a[0],b[0],.7)+dx*.6+(o.bx||0),mz(a[1],b[1],.7)+cu*.9+dy*.6,r,b[0],b[1],r],8);return L.f(T.te,T.bb,o.R||PLA,function(x,y,A){var v=luzN(A.nx,A.ny),z=md(A.s,4.2)<1.5;return z?(v>-.1?3:1):v>.3?5:v>-.35?4:2},{li:0,so:o.so})}
/* ═════════ 08 · FASE 1 · CONSULTA ═════════ sentada de lado: diagonales largas que se abren desde la espalda */
function base1(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w-2.4);return{w:w,ca:[112,152+b*.6],to:[7+c*.6,55+b*1.1],cb:-5-b*.5,br:b*.7,yt:.5,yS:158,
  cz:{dx:10+c*.6,dy:-33-b*.4,a:.13+c*.025,yw:.62,k:1.1,par:[.34,.34],pin:[.12,.12],mx:.7,my:.1,cj:[.6,2.4,.2,-.1],ab:0,sm:.25,emp:0,res:1,pe:1},
  bI:{a:[86,-6],l:[37,40],f:[161,137+b*.3,1],r:1,ha:.3,h:"floja",k:1.02},
  bD:{a:[42+c,-46+d*2],l:[28,30],f:[0,0,0],r:1,ha:-1.0+d*.06,h:"pinza",es:1,k:.96,lap:1},
  mo:[.34,-1,-4,0],MR:[[-2,-14],[2,-17],[-6,4],[4,8]],
  M:[{T:[50+d*2,70+c*2.4],a:-2.2,l:[52,46],r:1},{T:[214+c*1.6,38+d*2],a:1.02,l:[104,46],r:-1},{T:[40+c*1.4,142+d*2],a:PI/2,l:[44,48],r:-1},{T:[224+d*.8,122+c*1.4],a:-.1,l:[70,62],r:-1}],
  rD:[172,142+b*.3],pD:[188,186+d*1.2],fD:.5+d*.08,rI:[158,160],pI:[166,206],fI:.12,gi:.25,ro:0,bt:104,tl:[34,222],go:md(w/TAU*1,1)}}
function silla1(L,E,J){banco(L,(E.bx==null?112:E.bx),E.yS+(J.ca[1]-152)*.7,{gi:E.gi,ro:E.ro,ti:E.ti||0})}
/* cola de la bata: de la cintura al piso, barre hacia atrás */
function cola1(L,E,J,H,w){var B=J.B,q=atraso(J,H,1.6),q2=atraso(J,H,2.8),a=B.F(.6,-1),b=B.F(.98,.5),tl=E.tl,x1=E.bt||128,vu=E.vu||0,up=E.up||0;
 return pano(L,function(u,v){var ax=mz(a[0],b[0],u),ay=mz(a[1],b[1],Math.pow(u,.8)),X1=mz(tl[0],x1,Math.pow(u,.86))+q2[0]*.8,Y1=mz(tl[1],223,mn(1,u*3))-up*(1-u),mxx=mz(J.ca[0]-32,J.ca[0]+12,u)+q[0]*1.1-vu*(1-u),my=mz(188,200,u)-up*.6*(1-u)+q[1],t=1-v,x=t*t*ax+2*t*v*mxx+v*v*X1,y=t*t*ay+2*t*v*my+v*v*Y1,z=sin(u*13+w*1-v*1.5)*(1+v*4.4);return[x+z*.5*v,mn(224,y+(v>.8?sin(u*19+w-1)*1.4:0)),z]},40,20,{n:3.6,se:3,v:.035,u0:.02,av:2,sg:-1,cu:.3})}
/* faldón de enfrente: cruza el muslo y cuelga por este lado */
function faldon1(L,E,J,H,w){var B=J.B,q=atraso(J,H,1.4),a=B.F(.74,-1),r=E.rD,u1=E.fu==null?.72:E.fu,yb=E.fy||192,b=[mz(J.ca[0],r[0],u1),mz(J.ca[1],r[1],u1)-9],d=B.F(.62,.62);
 return pano(L,function(u,v){var t=1-u,ax=t*t*a[0]+2*t*u*(d[0]-4)+u*u*b[0],ay=t*t*a[1]+2*t*u*(d[1]+8)+u*u*b[1],X1=mz(J.ca[0]-30,b[0]+13,u)+q[0]*(.6+.5*u),Y1=mz(yb+4,yb-14,u*u)+q[1]*.5,z=sin(u*10+w-.6-v*1.2)*(1+v*3.4);return[mz(ax,X1,v)+z*.45*v+sin(v*PI)*5*(u-.3),mz(ay,Y1,Math.pow(v,1.12))+(v>.8?sin(u*15+w-1.6)*1.2:0),z]},34,18,{n:2.7,se:6,v:.045,u1:.03,av:1.8,sg:-1,so:[2,3,1]})}
function brazoH(L,E,J,s,o){var b=E["b"+s],h=J["h"+s],e=J["e"+s],m=J["m"+s];o=o||{};mangaD(L,h,e,m,{k:b.k||1,es:s==="I"?-1:1,b:o.b||0,so:o.so})}
function manoH(L,E,J,s,o){var b=E["b"+s],m=J["m"+s];o=o||{};if(b.arr)b.arr(L,m);var g=guanteD(L,m[0],m[1],b.ha,b.h,{k:(b.hk||1),es:b.es||1,pa:b.pa,puno:b.h==="puno",sen:b.h==="senala",l:b.hl,so:o.so,or:b.or});if(b.lap){var M=marcoP(m[0],m[1],b.ha,.84,b.es||1);lapiz(L,M,b.lap)}return g}
function lapiz(L,M,q){var a=M([13,1]),b=M([19,-15]),c=M([12,9]);L.tubo([c[0],c[1],1.4,b[0],b[1],2],GEL,function(x,y,A){return A.nx+A.ny<0?4:3},{li:0});L.tubo([mz(c[0],b[0],.86),mz(c[1],b[1],.86),2.2,b[0],b[1],2.2],PLA,3,{li:0})}
function herr1(L,E,J,i,o){var q=J.M[i],T=q.T,a=q.a,t=E.M[i];if(t.no)return;if(i===0)return espejo(L,T[0],T[1],a,t.rr||25,{es:t.es||.88,ph:E.w*.5,f:fl(E.w*2),mira:1,on:t.on,vx:t.vx,vy:t.vy});
 if(i===1)return jeringa(L,T[0],T[1],a,t.L||48,t.R||9,{e:t.e||1.16,em:t.em==null?.34:t.em,go:t.go==null?1:t.go});if(i===2)return gotero(L,T[0],T[1],a,1,{go:E.go,ap:E.apg||0,ca:80});
 var c=cos(a),s=sin(a),W=t.w||38,h=t.h||48,sk=t.sk==null?.16:t.sk,x=T[0]-4,y=T[1];return tabla(L,[x-W/2+h*sk*.5,y-h*.62,x+W/2+h*sk*.5,y-h*.62+W*.16,x+W/2-h*sk*.5,y+h*.38+W*.16,x-W/2-h*sk*.5,y+h*.38],{f:E.w*2,es:E.es})}
function brazoI(L,E,J,H,i,o){var q=J.M[i],h=H(1.8).M[i],dx=cl((h.K[0]-q.K[0])*.9,-9,9),dy=cl((h.K[1]-q.K[1])*.9,-9,9);if(E.M[i].no)return;brazoM(L,q.R,q.K,q.T,asi({dx:dx,dy:dy},o||{}))}
function cabezaH(L,E,J,H){var v=atraso(J,H,1.5,1);var m=cabezaD(L,J.cz.x,J.cz.y,asi(J.cz,{vx:v[0]*1.1+(E.vx||0)+sin(E.w-1.9)*.8,vy:v[1]*1.1}));E.m=m;return m}
function mangueras1(L,E,J,H,m){var v=atraso(J,H,1.6,1),b=[J.B.F(.16,-1.0)[0]-4,J.B.F(.16,-1)[1]-1];if(m.f1&&J.cz.res)manguera(L,m.f1,b,16+sin(E.w-1.2)*1.2,v[0]*.7,v[1]*.7,3.5,{so:[1,3,1]})}
function cuerpo1(L,E,J,H,w){var z=E.z||{};
 if(E.tras)E.tras(L,E,J,H);
 [0,2,1,3].forEach(function(i){if(z[i])return;brazoI(L,E,J,H,i,{b:i===1||i===3?-1:0});if(i!==3||!E.tabF)herr1(L,E,J,i)});
 mochilaD(L,J);if(E.sinCola!==1)cola1(L,E,J,H,w);if(!E.sinB)silla1(L,E,J);
 var B=J.B,hD=B.F(.98,.3),hI=B.F(.96,.5);
 zapa(L,E.pI[0],E.pI[1],E.fI,1.02,{b:-1});piernaD(L,hI,E.rI,E.pI,{b:-1,k:.98});
 cuelloD(L,B,J.cz);vestidoD(L,B,{});
 zapa(L,E.pD[0],E.pD[1],E.fD,1.08,{});piernaD(L,hD,E.rD,E.pD,{k:1.06,so:[1,3,1]});
 /* falda recta sobre el muslo */
 var c=J.ca,r=E.rD;L.cur([c[0]-17,c[1]-9,c[0]-19,c[1]+4,c[0]-8,c[1]+11,mz(c[0],r[0],.5),mz(c[1],r[1],.5)+13,mz(c[0],r[0],.68),mz(c[1],r[1],.68)+11,mz(c[0],r[0],.74),mz(c[1],r[1],.74)-2,mz(c[0],r[0],.66),mz(c[1],r[1],.66)-12,mz(c[0],r[0],.4),mz(c[1],r[1],.4)-12,c[0]+12,c[1]-13],VES,function(x,y){var u=(x-c[0])/(r[0]-c[0]);return y<mz(c[1],r[1],u)-6?4:y<mz(c[1],r[1],u)+3?3:2},{li:0,so:[1,2,1]});
 if(!E.dF){brazoH(L,E,J,"D",{b:-.22});manoH(L,E,J,"D",{})}
 bataT(L,B,{ph:w});faldon1(L,E,J,H,w);
 if(z[3])brazoI(L,E,J,H,3,{});if(E.tabF)herr1(L,E,J,3);
 var m=cabezaH(L,E,J,H);mangueras1(L,E,J,H,m);
 if(z[1]){brazoI(L,E,J,H,1,{so:[2,3,1]});if(E.medio)E.medio(L,E,J,H);herr1(L,E,J,1)}
 if(z[0]){brazoI(L,E,J,H,0,{so:[2,3,1]});herr1(L,E,J,0)}
 if(E.dF){brazoH(L,E,J,"D",{so:[2,3,1]});manoH(L,E,J,"D",{so:[1,2,1]})}
 brazoH(L,E,J,"I",{so:[2,3,1]});manoH(L,E,J,"I",{so:[1,2,1]});if(E.sobre)E.sobre(L,E,J,H)}
var D1={};
function pose1(st,f,n){var w=f/(n||12)*TAU,E=base1(w),K=D1[st];if(st!=="idle"&&!CIC[st])E=base1(0),E.w=w;return K?K(f,n,E,w):E}
function borde(L,no,R1,R2,se){no=[BLA,OJA,OJB,OJC,CEN,NEO,LUZ,GUA,GEL,RIB,VID,LAB,MAS].concat(no||[]);neonO(L,{R:R1||RIB,lado:1,x0:100,y0:8,y1:222,se:se||7,u:.44,no:no});neonO(L,{R:R2||NEO,lado:-1,x0:0,x1:150,y0:8,y1:220,se:(se||7)+2,u:.6,no:no})}
function fase1(st,f,n){var L=lienzoM(),E=pose1(st,f,n),w=E.w,H=historia(pose1,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo1);borde(L);return L}
/* ═════════ 10 · FASE 2 · CIRUGÍA MAYOR ═════════ nunca pisa el piso: seis patas de instrumental la cargan, inclinada como mantis; la lámpara de quirófano la corona */
/* LÁMPARA de quirófano: disco de muchos focos visto en escorzo. o.es ancho · o.a giro · o.on 0..1 · o.f chispa que corre */
function lampara(L,x,y,r,o){o=o||{};var a=o.a||0,es=o.es||.9,c=cos(a),s=sin(a),on=o.on==null?1:o.on,i,g,gr_=o.gr==null?9:o.gr;
 function el(X,Y,q,qe,R,t,op){return L.f(function(px,py){var u=((px-X)*c+(py-Y)*s)/(q*qe),v=(-(px-X)*s+(py-Y)*c)/q;A.nx=(px-X)/q;A.ny=(py-Y)/q;A.d=u*u+v*v;return A.d<=1},[X-q-1,Y-q-1,X+q+1,Y+q+1],R,t,op)}
 var bx=-c*gr_*.8,by=-s*gr_*.8-2;el(x+bx,y+by,r*.97,es,BAT,function(px,py,A){return A.nx+A.ny<-.3?3:1},{li:0});
 g=el(x,y,r,es,BAT,function(px,py,A){return A.nx+A.ny<-.75?5:A.nx+A.ny<.2?4:3},{li:0,so:o.so});el(x,y,r-3.4,es,PLA,function(px,py,A){return A.nx+A.ny<0?2:1},{li:-1});
 function foco(u,v,q,k){var X=x+(u*c*es-v*s)*r,Y=y+(u*s*es+v*c)*r,l=on>k?1:0;el(X,Y,q+1.4,es,MET,3,{li:-1});el(X,Y,q,es,LUZ,l?3:1,{li:-1});if(l)el(X-q*.18,Y-q*.2,q*.58,es,LUZ,4,{li:-1});else el(X-q*.3,Y-q*.3,q*.3,es,LUZ,2,{li:-1})}
 for(i=0;i<9;i++){var q=i/9*TAU+.35+(o.gi||0);foco(cos(q)*.72,sin(q)*.72,r*.155,(i+.5)/10)}for(i=0;i<4;i++){q=i/4*TAU+.8+(o.gi||0);foco(cos(q)*.33,sin(q)*.33,r*.13,.1)}return g}
/* PATA de instrumental: fémur con funda, tibia de acero y punta de herramienta (0 tijera cerrada, 1 pinza, 2 cincel, 3 espátula) */
function pataM(L,p,t,o){o=o||{};var k=o.k||1,b=o.b||0,H=p.H,K=p.K,T=p.T,d=N2(K[0]-H[0],K[1]-H[1]),e=N2(T[0]-K[0],T[1]-K[1]),n=[-e[1],e[0]],fo=function(x,y,A){var v=luzW(A);return cl((v>.35?4:v>-.3?3:2)+b,0,5)};
 /* tibia: engorda arriba y termina en su instrumento */
 var sg=(K[0]-H[0])>0?-1:1,cv=(o.cv==null?7:o.cv)*sg*k,q=[mz(K[0],T[0],.62)+n[0]*cv,mz(K[1],T[1],.62)+n[1]*cv];
 if(t===0||t===1){[-1,1].forEach(function(s){L.tubo([q[0]+n[0]*s*2*k,q[1]+n[1]*s*2*k,2.2*k,mz(q[0],T[0],.5)+n[0]*s*(t?4.4:2.8)*k,mz(q[1],T[1],.5)+n[1]*s*(t?4.4:2.8)*k,2.4*k,T[0]+n[0]*s*.5*k,T[1]+n[1]*s*.5*k,1.1*k],MET,function(x,y,A){return cl((s*n[0]<0?4:3)+b,0,5)},{li:0})})}
 else if(t===2)L.poly([q[0]-n[0]*2.4*k,q[1]-n[1]*2.4*k,mz(q[0],T[0],.5)-n[0]*3.6*k,mz(q[1],T[1],.5)-n[1]*3.6*k,T[0]-n[0]*1*k,T[1]-n[1]*1*k,T[0]+n[0]*3*k,T[1]+n[1]*1*k,mz(q[0],T[0],.5)+n[0]*3.6*k,mz(q[1],T[1],.5)+n[1]*3.6*k,q[0]+n[0]*2.4*k,q[1]+n[1]*2.4*k],MET,function(x,y){return cl(((x-q[0])*n[0]+(y-q[1])*n[1]<0?4:3)+b,0,5)},{li:0});
 else L.tubo([q[0],q[1],1.8*k,mz(q[0],T[0],.6),mz(q[1],T[1],.6),2*k,mz(q[0],T[0],.85),mz(q[1],T[1],.85),4*k,T[0],T[1],1.6*k],MET,fo,{li:0});
 L.tubo([K[0],K[1],4.6*k,mz(K[0],T[0],.3)+n[0]*cv*.8,mz(K[1],T[1],.3)+n[1]*cv*.8,3.8*k,q[0],q[1],2.6*k],PLA,function(x,y,A){var v=luzW(A);return cl((v>.35?5:v>-.3?4:3)+b,0,5)},{li:0,so:o.so});
 var a=[mz(K[0],T[0],.47)+n[0]*cv*1.02,mz(K[1],T[1],.47)+n[1]*cv*1.02];L.tubo([a[0]-e[0]*2*k,a[1]-e[1]*2*k,4*k,a[0]+e[0]*2*k,a[1]+e[1]*2*k,3.8*k],o.RL||COR,function(x,y,A){return cl((luzW(A)>0?3:2)+(b<-1?-1:0),1,4)},{li:0});
 /* fémur */
 var g=L.tubo([H[0],H[1],4.6*k,mz(H[0],K[0],.4),mz(H[1],K[1],.4)-1.5,5.8*k,K[0],K[1],4*k],BAT,fo,{li:0,so:o.so});L.ln([mz(H[0],K[0],.3),mz(H[1],K[1],.3),mz(H[0],K[0],.8),mz(H[1],K[1],.8)],o.RL||COR,cl(3+(b<0?-1:0),1,4),{en:g,g:k>.95?2:1});
 rotula(L,K[0],K[1],6*k,o.RL||COR,{b:b,so:o.so})}
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w-2.4);return{w:w,ca:[100,138+b*2],to:[48+c*1.2,62+b*.8],cb:13+b*.6,br:b*.7,yt:.55,hw:[-.9,.86],
  cz:{dx:17+c*.8,dy:-22-b*.6,a:.2+c*.03,yw:.6,k:1.16,par:[.16,.16],pin:[.24,.24],mx:.6,my:.5,cj:[0,0,1.2,1.2],ab:0,sm:.5,res:1,pe:2,OJ:OJB},
  lam:{x:119+c*1.2,y:58+b*1.6,r:47,a:.12+d*.02,es:.93,on:1},
  bI:{a:[50,-10+d*3],l:[33,38],f:[0,0,0],r:1,ha:-.7+d*.08,h:"garra",k:1.02,hk:1.1},
  bD:{a:[14,-48+d*2],l:[30,28],f:[0,0,0],r:1,ha:-.9+d*.06,h:"garra",es:1,k:.96},
  mo:[.42,-1,-3,0],MR:[[2,-12],[6,2]],
  M:[{T:[234+c*1.4,64+d*2],a:1.72,l:[108,56],r:-1,L:46,R:9.6},{T:[34+d*1.4,60+c*2],a:-1.9,l:[50,44],r:1,no:1}],
  al:[[12+d*1.4,64+c*3],[34+d*2,142+c*2],[-10,-22]],pc:[-8+c*2,-14+d*1.6],pfa:d*.1,
  P:[{h:[-14,0],t:[48,222],l:[42,106],r:1},{h:[-2,8],t:[88,223],l:[34,88],r:1},{h:[14,2],t:[240,222],l:[104,100],r:-1},{h:[-12,2],t:[12,224],l:[62,110],r:1},{h:[8,6],t:[146,224],l:[46,100],r:-1},{h:[4,8],t:[200,224],l:[92,100],r:-1}]}}
/* ala de bata: media bata abierta como élitro. A raíz (dos puntos), Bt punta, cv panza */
function alaB(L,a,b,c,d,cv,w,o){o=o||{};return pano(L,function(u,v){var ax=mz(a[0],b[0],u),ay=mz(a[1],b[1],u),X=mz(c[0],d[0],u),Y=mz(c[1],d[1],u)+sin(u*PI)*(o.pz||10),mxx=mz(ax,X,.5)+cv[0]*(1-u*.4),my=mz(ay,Y,.5)+cv[1]*(1-u*.4),t=1-v,z=sin(u*9+w-v*2)*(1+v*3.6);return[t*t*ax+2*t*v*mxx+v*v*X+z*.3*v,mn(o.ym||216,t*t*ay+2*t*v*my+v*v*Y+z*.7*v),z]},34,18,asi({n:3.4,se:4,v:.05,u0:.03,u1:.03,av:1.8,sg:-1},o))}
function arnes(L,J,o){var c=J.ca,b=(o&&o.b)||0;L.cur([c[0]-22,c[1]-8,c[0]-12,c[1]-12,c[0]+10,c[1]-10,c[0]+23,c[1]-3,c[0]+22,c[1]+8,c[0]+8,c[1]+15,c[0]-14,c[1]+13,c[0]-24,c[1]+4],PLA,function(x,y){return y<c[1]-5?5:y<c[1]+6?4:3},{li:0,so:[1,3,1]});L.ln([c[0]-20,c[1]+1,c[0]-2,c[1]+5,c[0]+20,c[1]+2],COR,3,{on:1,mg:1,sp:1,g:2});[[-14,-3],[4,0],[16,-2]].forEach(function(q){L.ell(c[0]+q[0],c[1]+q[1]-2,1.8,1.6,MET,4,{on:1,mg:1,li:-1})})}
function piernas2(L,E,J){var c=J.ca,q=E.pc||[0,0],K1=[c[0]+34+q[0]*.4,c[1]+24+q[1]*.4],K2=[c[0]+28+q[0]*.4,c[1]+30+q[1]*.4],T1=[c[0]+22+q[0],c[1]+58+q[1]],T2=[c[0]+10+q[0],c[1]+60+q[1]];
 zapa(L,T1[0],T1[1],.75+(E.pfa||0),1,{b:-1});piernaD(L,[c[0]+6,c[1]+6],K1,T1,{b:-1,k:.92});zapa(L,T2[0],T2[1],.8+(E.pfa||0),1.04,{});piernaD(L,[c[0]+2,c[1]+8],K2,T2,{k:.96,so:[1,2,1]});
 L.cur([c[0]-16,c[1]-4,c[0]-10,c[1]+15,mz(c[0],K2[0],.5)-5,mz(c[1],K2[1],.5)+11,mz(c[0],K2[0],.74),mz(c[1],K2[1],.74)+7,mz(c[0],K1[0],.8),mz(c[1],K1[1],.8)-6,mz(c[0],K1[0],.5),mz(c[1],K1[1],.5)-11,c[0]+14,c[1]-8],VES,function(x,y){return x+y<c[0]+c[1]+18?4:x+y<c[0]+c[1]+34?3:2},{li:0,so:[1,2,1]})}
function garra2(L,E,J,H,i,o){var t=E.M[i],q=J.M[i],h=H(1.8).M[i];if(t.no)return;brazoM(L,q.R,q.K,q.T,asi({RL:COR,dx:cl(h.K[0]-q.K[0],-9,9),dy:cl(h.K[1]-q.K[1],-9,9)},o||{}));if(t.pin!=null)pinzaM(L,q.T[0],q.T[1],q.a,t.L||40,t.pin,{RL:COR,b:(o&&o.b)||0,k:t.k||1.15,so:o&&o.so});else jeringa(L,q.T[0],q.T[1],q.a,t.L||46,t.R||9.6,{e:t.e||1.2,em:t.em==null?.34:t.em,go:t.go==null?1:t.go,so:o&&o.so})}
function cuerpo2(L,E,J,H,w){var z=E.z||{},B=J.B,la=E.lam,v=atraso(J,H,1.7),P=J.P,q;if(E.tras)E.tras(L,E,J,H);
 if(!z[0])garra2(L,E,J,H,0,{b:-1});
 /* cuello de la lámpara */
 if(!E.sinL){q=[la.x-cos(la.a)*8,la.y+4];brazoM(L,J.mo,codo(J.mo,q,40,58,1),q,{RL:COR,b:-1});if(!E.lamF)lampara(L,la.x,la.y,la.r,la)}
 [0,1,2].forEach(function(i){pataM(L,P[i],[1,2,3][i],{k:.9,b:-1})});
 var a1=B.F(.08,-.6),a2=B.F(.8,-.2),al=E.al||[[14,96],[40,170],[-6,-26]];alaB(L,[a1[0]+6,a1[1]],[a2[0]+8,a2[1]],[al[0][0]+18+v[0]*1.6,al[0][1]-26+v[1]],[al[1][0]+26+v[0],al[1][1]-20+v[1]],al[2],w+1.4,{b:-1});
 mochilaD(L,J,{ni:.2});piernas2(L,E,J);
 arnes(L,J);
 if(!E.dF){brazoH(L,E,J,"D",{b:-.22});manoH(L,E,J,"D",{})}
 cuelloD(L,B,J.cz);vestidoD(L,B,{});bataT(L,B,{ph:w,ap:[.95,.5,.8],s1:.86,bot:0});
 a1=B.F(.1,-.96);a2=B.F(1.02,-.7);alaB(L,a1,a2,[al[0][0]+v[0]*2.2,al[0][1]+v[1]*1.4],[al[1][0]+v[0]*1.5,al[1][1]+v[1]],al[2],w,{so:[2,4,1]});
 [3,4,5].forEach(function(i){pataM(L,P[i],[0,1,0][i-3],{so:[2,3,1]})});
 if(E.lamF)lampara(L,la.x,la.y,la.r,la);
 if(E.dF){brazoH(L,E,J,"D",{so:[2,3,1]});manoH(L,E,J,"D",{so:[1,2,1]})}
 var m=cabezaH(L,E,J,H);mangueras1(L,E,J,H,m);
 if(z[1])garra2(L,E,J,H,1,{so:[2,3,1]});if(z[0]){if(E.medio)E.medio(L,E,J,H);garra2(L,E,J,H,0,{so:[2,3,1]})}
 brazoH(L,E,J,"I",{so:[2,3,1]});manoH(L,E,J,"I",{so:[1,2,1]});if(E.sobre)E.sobre(L,E,J,H)}
var D2={};
function pose2(st,f,n){var w=f/(n||12)*TAU,E=base2(w),K=D2[st];if(st!=="idle"&&!CIC[st])E=base2(0),E.w=w;return K?K(f,n,E,w):E}
function fase2(st,f,n){var L=lienzoM(),E=pose2(st,f,n),w=E.w,H=historia(pose2,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo2);borde(L,[COR],RIB,COR,5);return L}
/* ═════════ 12 · FASE 3 · CUARENTENA TOTAL ═════════ campana de vidrio: del pecho para abajo es un matraz agrietado donde le crecen colonias; el gel ya aprendió a caminar */
var MEM=["#121a36","#263c62","#456a8c","#73a0b2","#a8d2c8","#dcfae4"],
 VIF=["#03140f","#072a24","#0c4038","#145c4c","#2c8a6c","#7cd4a0"];           /* vidrio hondo del matraz */
/* perfil del matraz: alto y media anchura; ti inclina, an ensancha */
var MTZ=[0,23, .06,24, .1,21, .2,21.6, .3,29, .46,50, .62,70, .78,86, .88,90, .95,87, 1,78];
function matP(E){var x=E.mz[0],y0=E.mz[1],y1=E.mz[2],an=E.mz[3]||1,ti=E.mz[4]||0;function R(v){return lut(MTZ,cl(v,0,1))*(v>.22?mz(1,an,cl((v-.22)*3,0,1)):1)}
 return{R:R,P:function(u,v){return[x+u*R(v)+ti*(1-v)*(y1-y0),mz(y0,y1,v)]},cx:function(v){return x+ti*(1-v)*(y1-y0)},y0:y0,y1:y1,u:function(X,Y){var v=(Y-y0)/(y1-y0);return[(X-x-ti*(1-v)*(y1-y0))/R(v),v]}}}
function colonia(L,x,y,r,R,ph,g,o){o=o||{};var i,n=o.n||9,p=[];for(i=0;i<n*2;i++){var a=i/(n*2)*TAU+ph*.3,q=r*(i%2?.86:1.1+.06*sin(ph+i));p.push(x+cos(a)*q,y+sin(a)*q)}var c=L.cur(p,R,function(X,Y){var u=(X-x)/r,v=(Y-y)/r;return u*u+v*v>.62?(u+v<0?4:2):3},{li:-1,g:g,D:3});L.ell(x+r*.08,y+r*.12,r*.52,r*.5,R,2,{en:g});
 if(o.cara){var e=o.cara>1?1:0;[-1,1].forEach(function(s){if(e)L.ln([x+s*r*.34-1,y-1,x+s*r*.34+1,y-1],INKR,0,{en:g});else L.rec(rd(x+s*r*.34)-(s<0?0:1),rd(y-r*.24),r>8?2:1,mx(2,rd(r*.32)),INKR,0,{en:g})});L.ln([x-1.6,y+r*.34,x+1.6,y+r*.34],INKR,0,{en:g})}else L.ell(x-r*.3,y-r*.34,mx(1,r*.2),mx(1,r*.16),R,5,{en:g});return c}
var INKR=[INK];
/* MATRAZ: vidrio hondo, gel con oleaje, colonias, reflejos duros y grietas. E.niv nivel, E.ola */
function matraz(L,E,w){var F=matP(E),p=[],i,N=30,g,nv=E.niv==null?.36:E.niv,ol=E.ola||0;for(i=0;i<=N;i++){var a=F.P(-1,i/N);p.push(a[0],a[1])}for(i=N;i>=0;i--){a=F.P(1,i/N);p.push(a[0],a[1])}
 var ys=function(X){var c=F.cx(nv),y=mz(F.y0,F.y1,nv);return y+sin((X-c)*.075+w)*(1.6+ab(ol)*2)+(X-c)*ol*.16+sin((X-c)*.16-w*2)*.8};
 g=L.poly(p,VIF,function(X,Y){var q=F.u(X,Y),u=q[0];return u<-.8?2:u>.7?1:2},{li:0,so:E.soM});E.gM=g;
 /* fondo: columna del cuerpo que se disuelve */
 L.f(function(X,Y){return Y>ys(X)&&enP(p)(X,Y)&&ab(F.u(X,Y)[0])<.965},cj(p),GEL,function(X,Y){var d=Y-ys(X),u=F.u(X,Y)[0];if(d<2)return 4;if(d<4.6)return 3;var z=u*.55+(Y-F.y0)/(F.y1-F.y0)*.9;return u<-.55?2:z>.62?1:2},{en:g});
 (E.col||COL3).forEach(function(q,i){var P=F.P(q[0],q[1]),r=q[2]*(1+.05*sin(w*2-i*1.7))*(E.cr||1);P=[P[0]+cos(w-i)*1.4,P[1]+sin(w-i*1.3)*1.8];if(P[1]-r*.7<ys(P[0]))P[1]=ys(P[0])+r*.7;if(E.colNo)return;colonia(L,P[0],P[1],r,[COL_A,COR,GUA,NEO_][q[3]],w+i*2,g,{cara:q[4],n:8+i%3})});
 /* burbujas que suben */
 for(i=0;i<9;i++){var v=md(hh(i,4,1)-w/TAU*(1+(i%2)),1),b=F.P((hh(i,4,2)*1.5-.75),mz(.94,nv+.05,v)),r=1.2+hh(i,4,3)*1.8;if(b[1]<ys(b[0])+3)continue;L.ell(b[0],b[1],r,r,GEL,4,{en:g});if(r>2)L.pt(b[0]-.6,b[1]-.6,GEL,5,{en:g})}
 /* reflejos: banda larga a la izquierda, ventanita y filo derecho */
 L.f(function(X,Y){var q=F.u(X,Y);return q[1]>.26&&q[1]<.86&&q[0]>-.9&&q[0]<-.8||q[1]>.34&&q[1]<.62&&q[0]>-.75&&q[0]<-.7||q[1]>.9&&q[1]<.93&&q[0]>-.8&&q[0]<-.3},cj(p),VID,5,{en:g});L.f(function(X,Y){var q=F.u(X,Y);return q[0]>.9||q[0]<-.955},cj(p),VID,function(X,Y){return F.u(X,Y)[0]<0?4:2},{en:g});
 /* rayas de medida: solo barras */
 [.5,.6,.7,.8].forEach(function(v,i){var a=F.P(.36,v),b=F.P(i%2?.46:.54,v);L.ln([a[0],a[1],b[0],b[1]],VID,4,{en:g})});
 /* grietas */
 (E.gri||GRI3).forEach(function(q){var z=[];for(var i=0;i<q.length;i+=2){var P=F.P(q[i],q[i+1]);z.push(P[0],P[1])}L.ln(z,VID,5,{en:g});L.ln(z.map(function(v,i){return i%2?v+1:v+1}),VIF,0,{en:g})});
 /* labio del matraz */
 a=F.P(-1,0);b=F.P(1,0);return{F:F,g:g,p:p}}
var COL_A=["#0a2a3a","#13566a","#23929a","#5cd2c0","#b4f6dc","#f0fff4"],NEO_=["#240a34","#541a62","#8e3a94","#c86cc0","#f0a8dc","#ffe4f4"];
/* [u, v, radio, color, cara] */
var COL3=[[-.52,.8,13,3,1],[-.02,.86,10,0,0],[.42,.78,15,1,1],[-.2,.6,9,0,2],[.72,.9,7,2,0],[-.78,.92,7,2,0],[.16,.56,6,3,0]];
var GRI3=[[.98,.6,.8,.66,.72,.6,.56,.68,.4,.64],[.8,.66,.78,.78,.62,.84],[.72,.6,.7,.5],[-.96,.72,-.78,.74,-.7,.68,-.58,.7],[-.78,.74,-.72,.84]];
function labioM(L,E,F){var a=F.P(-1.06,.02),b=F.P(1.06,.02),R=VID;L.tubo([a[0],a[1],3.4,mz(a[0],b[0],.25),a[1]+4,3.6,mz(a[0],b[0],.75),b[1]+4,3.6,b[0],b[1],3.4],R,function(x,y,A){return A.ny<-.3?5:x>mz(a[0],b[0],.7)?2:A.ny<.4?4:3},{li:0,so:[1,3,1]})}
/* TENTÁCULO de gel: p curva, r grueso en la raíz; ventosas del lado s; punta enroscada */
function tenta(L,p,r,o){o=o||{};var n=p.length/2,q=[],i,s=o.s||1,R=o.R||GEL,b=o.b||0;for(i=0;i<n;i++){var t=i/(n-1);q.push(p[i*2],p[i*2+1],r*(1-.74*Math.pow(t,.9)))}var T=tubT(q,8),g=L.f(T.te,T.bb,R,function(x,y,A){var v=luzN(A.nx,A.ny),e=ab(A.w);return cl((e>.72?(v>.1?4:1):v>.42?3:2)+b,0,5)},{li:0,so:o.so,sb:o.sb});
 sobre(L,T,R,g,function(d,w,A){var z=md(d,A.r*1.5+2.4)/(A.r*1.5+2.4)-.5,h=(w*s-.38)*A.r,x=z*(A.r*1.5+2.4),m=mx(1.1,A.r*.36);if(A.u<.94&&A.u>.04&&x*x+h*h<m*m)return cl(4+b,0,5);if(x*x+h*h<(m+1.2)*(m+1.2)&&A.u<.94&&A.u>.04)return cl(1+b,0,5);if(ab(w*s+.52)<.12&&A.u<.86&&md(d,17)<11)return cl(5+b,0,5);return null});return{T:T,g:g}}
function melena3(L,m,E,q,w,de){var O=m.O,k=m.k;(E.mel||MEL3).forEach(function(z,i){if(!!z[7]!==!!de)return;var a=sin(w-i*.9)*3.4,b=cos(w-i*.7)*2.6,x=q[0],y=q[1],e=E.ab3==null?1:E.ab3;mecho(L,O([z[0],z[1],mz(z[0],z[2],e)+a*.3+x*.3,mz(z[1]+10,z[3],e)+b*.3+y*.3,mz(z[0]*1.1,z[4],e)+a*.8+x*.9,mz(z[1]+30,z[5],e)+b*.8+y*.8,mz(z[0]*1.1,z[4]+(z[4]-z[2])*.5,e)+a*1.4+x*1.4,mz(z[1]+44,z[5]+(z[8]||0),e)+b*1.4+y*1.4]),z[6]*k,{pu:.24,so:de?null:[1,2,1]})})}
/* [raíz x,y, medio x,y, punta x,y, grueso, adelante, remate] */
var MEL3=[[-12,-26,-34,-30,-52,-14,6.4,0,-10],[-16,-18,-38,-10,-50,8,6.6,0,-12],[-17,-6,-34,8,-40,26,6,0,-8],[12,-26,32,-28,46,-16,5.4,0,-10],[16,-14,32,-6,44,8,5.6,0,-10],[-14,2,-26,20,-28,40,5,0,6],[15,0,26,16,34,28,4.6,0,-6]];
/* CORONA de agujas: aro y alfileres de cabeza redonda, detrás de la cabeza */
function corona3(L,m,E,w){var O=m.O,k=m.k,n=9,i,ab3=E.cor==null?1:E.cor,g=E.cg||0;function P(a,r){return O([cos(a)*r*1,-12+sin(a)*r])}var p=[];for(i=0;i<=16;i++){var a=mz(-PI*1.02,.02,i/16)+g,z=P(a,28*mz(.8,1,ab3));p.push(z[0],z[1],2.7*k)}L.tubo(p,GUA,function(x,y,A){return A.w<-.1?4:A.w<.5?3:2},{li:0,D:3});
 for(i=0;i<n;i++){a=mz(-PI*.96,-PI*.04,i/(n-1))+g+sin(w-i*.8)*.02;var r=28+(i%2?12:19)*ab3+sin(w*2-i)*.7,c=P(a,28),d=P(a,r);L.tubo([c[0],c[1],1.5*k,d[0],d[1],1.1*k],MET,4,{li:0});L.ell(d[0],d[1],(i%2?3:3.9)*k,(i%2?3:3.9)*k,i%2?GEL:GUA,function(x,y,A){return A.nx+A.ny<-.3?5:A.nx+A.ny<.5?3:2},{li:0})}}
/* MEMBRANA: la bata hecha medusa, con nervaduras y orilla de olanes */
function membrana(L,a,b,c,d,cv,w,o){o=o||{};var n=o.n||4.4;return telaZ(L,36,18,function(u,v){var ax=mz(a[0],b[0],u),ay=mz(a[1],b[1],u),X=mz(c[0],d[0],u),Y=mz(c[1],d[1],u)+sin(u*PI)*(o.pz||8),mxx=mz(ax,X,.5)+cv[0],my=mz(ay,Y,.5)+cv[1],t=1-v,z=sin(u*n*TAU*.5+w-v*2)*(.6+v*4.4),on=v>.7?(v-.7)/.3*sin(u*n*TAU+w*2)*2.8:0;return[t*t*ax+2*t*v*mxx+v*v*X+z*.35*v,t*t*ay+2*t*v*my+v*v*Y+on,z]},
 function(u,v,de,l){var q=md(u*n+.5+.08*sin(v*6+w),1),e=ab(q-.5);if(v>.95)return[RIB,3];if(e<.05*(1.4-v)&&v<.86)return[RIB,2];if(v>.42&&v<.86){var z=(v-.64)/.2,h=(q<.5?q-.25:q-.75)/.15;if(h*h+z*z<1&&hh(fl(u*n+.5),q<.5?1:2,o.se||3)>.34)return h*h+z*z>.55?[MEM,1]:null}var t=v<.12?2:v>.86?3:e>.4?1:l>.8?4:l>.3?3:2;return[MEM,cl(t+(o.b||0),1,5)]},{li:0,so:o.so,lr:MEM,sg:-1})}
function base3(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.6),e=sin(w-2.4);return{w:w,ca:[130,160+b*.8],to:[8+c*1.2,50+b*1.6],cb:-3,br:b*1.1,yt:.42,hw:[-.98,.94],kt:1.06,
  mz:[132,130,222,.985+b*.012,-.01+c*.006],niv:.4+d*.008,ola:e*.14,
  cz:{dx:8+c*1,dy:-29-b*.8,a:-.02+c*.03,yw:.42,k:1.2,par:[.04,.04],pin:[.1,.1],mx:.3,my:.25,cj:[2,3.4,.5,.8],ab:.42,sm:.9,res:2,pe:3,OJ:OJC,pu:.8,ir:.5},
  bI:{a:[196+c*2,266+d*3],l:[34,34],f:[0,0,0],r:1,ha:-1.75+d*.1,h:"garra",k:1.04,hk:1.22,es:-1},
  bD:{a:[-4-c*2,-52-d*3],l:[34,32],f:[0,0,0],r:1,ha:-.86-d*.08,h:"abierta",es:1,k:1.02,hk:1.16},
  mo:[.4,-1,6,0],M:[],
  te:[[74,186,36,176,18+c*2,140+b*2,24+d*4,102+c*3,46+e*5,94+d*3,48+e*5,110+d*3],[194,184,226,178,244-c*2,150+b*2,239-d*4,120+c*3,220-e*5,115+d*3,221-e*5,128+d*3],[93,205,66,214,36,217,17,205+b,15+c*2,188+c*2,27+d*3,182+d*2],[190,212,228,217,246,204+b,244-c*2,187+c*2,232-d*3,185+d*2]]}}
function cuerpo3(L,E,J,H,w){var B=J.B,q=atraso(J,H,1.7,1),q2=atraso(J,H,2.4),i,T=E.te,m;if(E.tras)E.tras(L,E,J,H);
 var m0=marcoC(J.cz.x,J.cz.y,J.cz);if(!E.sinT){tenta(L,T[0],11,{s:1,b:0});tenta(L,T[1],11,{s:-1,b:0});tenta(L,T[3],9.6,{s:1})}
 corona3(L,m0,E,w);melena3(L,m0,E,q,w,0);
 var F=matraz(L,E,w);
 /* pie de acero */
 var f0=F.F.P(-1,1),f1=F.F.P(1,1);L.f(function(X,Y){var u=(X-132)/(E.mz[3]*84);return Y>216&&Y<226&&ab(u)<1&&Y<226-ab(u)*ab(u)*3},[40,215,226,227],MET,function(X,Y){return Y<218.4?4:Y<222?3:2},{li:0});for(i=0;i<7;i++)L.rec(rd(72+i*20),220,5,2,i===(fl(w*2)%7)?GEL:RIB,i===(fl(w*2)%7)?4:2,{on:1,mg:1});
 if(!E.dF){brazoH(L,E,J,"D",{b:-.15});manoH(L,E,J,"D",{})}
 cuelloD(L,B,J.cz);vestidoD(L,B,{s1:.8});
 var s1=B.F(.12,-.9),s2=B.F(.12,.9),s0=B.F(.1,-.1);
 bataT(L,B,{ph:w,ap:[.8,.5,.6],s1:.76,bot:0,bol:0});
 labioM(L,E,F.F);
 membrana(L,[s0[0]+8,s0[1]+20],[s2[0]+1,s2[1]-1],[150+q2[0],158+q2[1]],[222+q2[0],138+q2[1]],[4,-6],w+2,{n:3.4,so:[2,4,1],se:5,b:0});
 membrana(L,[s1[0]-1,s1[1]-1],[s0[0]-8,s0[1]+20],[34+q2[0]*1.2,142+q2[1]],[112+q2[0],164+q2[1]],[-4,-8],w,{n:4,so:[2,4,1],se:3});
 if(!E.sinT){var h0=T[2][0],h1=T[2][1];L.poly([h0-13,h1-4,h0-8,h1-12,h0-1,h1-9,h0+7,h1-13,h0+9,h1-4,h0+15,h1+1,h0+8,h1+5,h0+6,h1+12,h0-3,h1+9,h0-9,h1+12],VIF,0,{li:-1,g:F.g});L.ln([h0-8,h1-12,h0-1,h1-9,h0+7,h1-13,h0+9,h1-4,h0+15,h1+1,h0+8,h1+5,h0+6,h1+12],VID,5,{on:1,mg:1});tenta(L,T[2],9,{s:-1,so:[1,3,1]})}
 if(E.dF){brazoH(L,E,J,"D",{so:[2,3,1]});manoH(L,E,J,"D",{so:[1,2,1]})}
 m=cabezaH(L,E,J,H);melena3(L,m,E,q,w,1);
 if(E.medio)E.medio(L,E,J,H);
 brazoH(L,E,J,"I",{so:[2,3,1]});manoH(L,E,J,"I",{so:[1,2,1]});if(E.sobre)E.sobre(L,E,J,H)}
var D3={};
function pose3(st,f,n){var w=f/(n||12)*TAU,E=base3(w),K=D3[st];if(st!=="idle"&&!CIC[st])E=base3(0),E.w=w;return K?K(f,n,E,w):E}
function fase3(st,f,n){var L=lienzoM(),E=pose3(st,f,n),w=E.w,H=historia(pose3,st,f,n),J=H(0);monta(L,E,J,H,w,cuerpo3);borde(L,[MEM,VIF,COL_A,NEO_,COR],RIB,NEO,3);return L}
/* ═════════ REGISTRO ═════════ */
function suelo(L){for(var i=227*L.w;i<L.r.length;i++){L.r[i]=undefined;L.k[i]=0}}
function fin(L){suelo(L);return L.junta([OJA,OJB,OJC,BOC,NEO,CEN,BLA,LUZ,TINTA,RIB,PAP],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12},T={run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12};for(var k in T)if(D[k])r[k]=T[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.antivirus={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[132,64],nf:NF(D1),cps:CPS,vuelta:VUE,u:26,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[166,66],nf:NF(D2),cps:CPS,vuelta:VUE,u:26,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[146,82],nf:NF(D3),cps:CPS,vuelta:VUE,u:26,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}
]};
})();
