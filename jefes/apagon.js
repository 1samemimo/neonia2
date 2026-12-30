/* EL GRAN APAGÓN · jefe de la zona 14 (Planta eléctrica). La noche en que se fue la luz, hecha cuerpo. Voz grave y bajita.
   Tres fases: Se fue la luz (ladrón de focos: sombra colosal en cuclillas, un poste chueco de hatillo y un farol arrancado al que le va desenroscando la bombilla),
   Alto voltaje (carnero de torre de celosía y nubarrón, con arete de ganado y cuernos de aisladores) y
   Oscuridad absoluta (embudo de tormenta con un foco roto por cabeza; la capa es la ciudad colgada de cabeza, y se le van apagando las ventanas).
   Motor de antivirus.js: cada pixel guarda rampa + tono + capa. Todo sale de esqueleto y parámetros. Sin letras ni números. */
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
Z.ln=function(p,R,t,op){op=op||{};if(op.sp)p=sp(p,2,op.ce,op.D||6);var P=[],ox=this.ox,oy=this.oy,i;for(i=0;i<p.length;i++)if(!isFinite(p[i]))throw new Error('linea sin medida '+p.slice(0,8));for(i=0;i<p.length-2;i+=2){var x0=fl(p[i]+ox),y0=fl(p[i+1]+oy),x1=fl(p[i+2]+ox),y1=fl(p[i+3]+oy),dx=ab(x1-x0),dy=-ab(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(;;){var m=P.length;if(!m||P[m-1][0]!==x0||P[m-1][1]!==y0)P.push([x0,y0]);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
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
/* ═════════ 02 · PALETA ═════════ la sombra nunca es negra: morado noche, para que se lea sobre piso azul; lo claro se guarda para focos y chispas */
var SOM=["#090616","#160f31","#261b50","#3b2c78","#5a47a4","#8271c9"],
 CAL=["#1a0c22","#401c3c","#742f45","#b05a3c","#eaa04c"],
 HIE=["#0e0c1c","#252440","#434767","#6b7494","#9aa7bc","#cfd9de"],
 COB=["#210b14","#5e2420","#a84a22","#e2893a","#ffd07e"],
 VID=["#06161f","#0c3a44","#15706e","#3bb596","#a6f2cf"],
 LUZ=["#3a1408","#8f3d0c","#eb8a1a","#ffcb3a","#fff2a8","#ffffff"],
 ELE=["#0b2455","#175fb4","#2fbcff","#a5eeff","#ffffff"],
 MAD=["#150b16","#34202a","#573739","#825846","#b28863"],
 PLA=["#07050e","#1a172c","#343152","#5d5c84"],
 BOC=["#0a0410","#2c0a26","#64163a"],
 CEN=ELE,AMA=LUZ,GEL=ELE,ROJ=HIE,BLA=HIE,MET=HIE,GR=PI/180;
var MG=0;function lienzoM(){var L=new Lz(264+2*MG,232+2*MG);L.ox=L.oy=MG;return L}
function lut(a,u){for(var i=0;i<a.length-2&&u>a[i+2];i+=2);return i>=a.length-2?a[a.length-1]:mz(a[i+1],a[i+3],cl((u-a[i])/((a[i+2]-a[i])||1),0,1))}
function planos(v){return v>.5?4:v>-.2?3:v>-.68?2:1}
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
function marcoP(x,y,a,k,es){var c=cos(a),s=sin(a);es=es||1;k=k||1;function M(p){var o=[];for(var i=0;i<p.length;i+=2){var u=p[i]*k,v=p[i+1]*k*es;o.push(x+u*c-v*s,y+u*s+v*c)}return o}return M}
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
function gozne(L,x,y,r,R,o){R=R||MET;L.ell(x,y,r,r,R,function(X,Y,A){var v=luzN(A.nx,A.ny);return v>.35?4:v>-.4?3:2},o||{});if(r>3){L.ell(x,y,r*.46,r*.46,R,1,{});L.pt(x-.5,y-.5,R,4,{})}}
function sq2(v){return sq(mx(0,v))}
function cable(L,p,r,R,o){return L.tubo(p.length%3===0&&r==null?p:tr3(p,r),R||PLA,function(x,y,A){return luzN(A.nx,A.ny)>.25?3:1},o)}
function se4(w,h,n,k){var p=[];for(var i=0;i<n;i++){var a=i/n*TAU,c=cos(a),s=sin(a);p.push((c<0?-1:1)*Math.pow(ab(c),k||.42)*w,(s<0?-1:1)*Math.pow(ab(s),k||.42)*h)}return p}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function pinx(L,te,bb,pix,op){var M=new Map();return L.f(te,bb,function(x,y){return M.get(fl(y)*4096+fl(x))},function(x,y,A){var r=pix(x,y,A);if(!r)return null;M.set(fl(y)*4096+fl(x),r[0]);return r[1]},op)}
function pxP(L,p,pix,op){return pinx(L,enP(p),cj(p),pix,op)}
function lz(nx,ny,b){return planos(-.55*nx-.7*ny+(b||0))}
Z.masa=function(p,R,fo,op){op=op||{};var te=typeof p==="function"?p:enP(p),bb=op.bb||cj(p),gx=fl(bb[0])-2,gy=fl(bb[1])-2,gw=Math.ceil(bb[2])-gx+3,gh=Math.ceil(bb[3])-gy+3,n=gw*gh,D=new Float32Array(n),i,x,y,rr=op.rr||16;
 var fx=this.ox-fl(this.ox),fy=this.oy-fl(this.oy);
 for(y=0;y<gh;y++)for(x=0;x<gw;x++)D[y*gw+x]=te(x+gx+.5-fx,y+gy+.5-fy)?999:0;
 if(op.sua){var K=new Float32Array(D),K2,qq;for(qq=0;qq<op.sua;qq++){K2=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;K2[i]=(K[i]*2+(K[i-1]+K[i+1]+K[i-gw]+K[i+gw])*1.5+(K[i-gw-1]+K[i-gw+1]+K[i+gw-1]+K[i+gw+1]))/12}K=K2}for(i=0;i<n;i++)D[i]=K[i]>(op.um||.42)*999?999:0}
 for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i-1]+1,D[i-gw]+1,D[i-gw-1]+1.41,D[i-gw+1]+1.41)}
 for(y=gh-2;y>0;y--)for(x=gw-2;x>0;x--){i=y*gw+x;if(D[i])D[i]=mn(D[i],D[i+1]+1,D[i+gw]+1,D[i+gw+1]+1.41,D[i+gw-1]+1.41)}
 var S=new Float32Array(D),b=op.bl==null?3:op.bl,T;for(var q=0;q<b;q++){T=new Float32Array(n);for(y=1;y<gh-1;y++)for(x=1;x<gw-1;x++){i=y*gw+x;T[i]=(S[i]*2+S[i-1]+S[i+1]+S[i-gw]+S[i+gw])/6}S=T}
 function ix(X,Y){return(fl(Y+fy)-gy)*gw+fl(X+fx)-gx}
 return this.f(function(X,Y){var u=fl(X+fx)-gx,v=fl(Y+fy)-gy;if(u<1||v<1||u>=gw-1||v>=gh-1)return false;var i=v*gw+u;if(!D[i])return false;A.e=D[i];var dx=S[i-1]-S[i+1],dy=S[i-gw]-S[i+gw],l=Math.hypot(dx,dy)||1,m=1-mn(1,D[i]/rr);m=sq2(1-(1-m)*(1-m));A.nx=dx/l*m;A.ny=dy/l*m;A.m=m;return true},bb,R,fo,op)};
function lumA(L,x,y){var X=fl(x+L.ox),Y=fl(y+L.oy);if(X<0||Y<0||X>=L.w||Y>=L.h)return-1;var i=Y*L.w+X,r=L.r[i];if(!r)return-1;var c=parseInt(r[L.t[i]].slice(1),16);return((c>>16)*.3+(c>>8&255)*.59+(c&255)*.11)/255}
function une(P,T,H){var te=[],bb=[1e9,1e9,-1e9,-1e9];function ad(t,c){te.push(t);bb=[mn(bb[0],c[0]),mn(bb[1],c[1]),mx(bb[2],c[2]),mx(bb[3],c[3])]}(P||[]).forEach(function(p){ad(enP(p),cj(p))});(T||[]).forEach(function(p){var t=tubT(p,6);ad(t.te,t.bb)});var no=(H||[]).map(function(h){var c=cos(h[4]||0),s=sin(h[4]||0);return function(x,y){var X=x-h[0],Y=y-h[1],a=(X*c+Y*s)/h[2],b=(-X*s+Y*c)/h[3];return a*a+b*b<1}});return{te:function(x,y){for(var i=0;i<no.length;i++)if(no[i](x,y))return false;for(i=0;i<te.length;i++)if(te[i](x,y))return true;return false},bb:bb}}
function onda(L,x,y,rx,ry,a0,a1,g,R,t,se){var n=26,p=[],i;for(i=0;i<=n;i++){var u=i/n,a=mz(a0,a1,u);p.push(x+cos(a)*rx,y+sin(a)*ry,mx(.5,g*sin(PI*(.06+.88*u))))}var T=tubT(p,2);L.f(T.te,T.bb,R,function(X,Y,A){if(hh(fl(A.s/11),se||1,3)<.2)return null;return ab(A.w)<.4?t:mx(0,t-1)},{fx:1,li:-1})}
function aroPiso(L,x,y,rx,R,t,se,g){var ry=rx*.24;L.f(function(X,Y){var a=(X-x)/rx,b=(Y-y)/ry,d=sq(a*a+b*b);return ab(d-1)<(g||1.4)/rx*(1+ab(a)*.2)+ (g||1.4)/ry*ab(b)*.45},[mx(3,x-rx-3),y-ry-3,mn(260,x+rx+3),mn(229,y+ry+3)],R,function(X,Y){return hh(fl(at((Y-y)/ry,(X-x)/rx)*5),se||1,2)<.24||X<4||X>259||Y>228?null:t},{fx:1,li:-1,sb:1})}
function grietas(L,x,y,n,l,se){for(var i=0;i<n;i++){var a=(i+.5+(hh(i,se,1)-.5)*.6)/n*TAU,d=l*(.7+hh(i,se,2)*.6),X=x,Y=y-1,p=[X,Y],j;for(j=1;j<5;j++){var q=a+(j%2?.5:-.5)*(hh(j,se+i,3)*.8+.3);X+=cos(q)*d/4;Y=mn(227,Y+sin(q)*d/4*.26);p.push(X,Y)}L.ln(p,[INK,"#241633"],0,{fx:1,sb:1});L.ln(p.slice(0,6),[INK],0,{fx:1,sb:1,g:2})}}
function velocidad(L,n,t,se,R,o){o=o||{};var a=o.a==null?.5:o.a,c=cos(a),s=sin(a);for(var i=0;i<n;i++){var h=hh(i,se,1),u=md(hh(i,se,2)+t,1),d=(h-.5)*(o.w||200),r=mz(o.de||110,-(o.at||130),u),l=22+hh(i,se,3)*34,X=(o.x||126)+c*r-s*d,Y=(o.y||110)+s*r+c*d;if(X-c*l<5||X>257||Y-s*l<5||Y>225||Y<5||X<5)continue;L.tubo([X,Y,1.5,X-c*l*.5,Y-s*l*.5,1.1,X-c*l,Y-s*l,.4],R||CEN,u<.6?2:1,{fx:1,li:-1,sb:1})}}
/* ═════════ AQUÍ EMPIEZA LO MÍO ═════════ */
/* ═════════ 03 · PINCELES DE LA NOCHE ═════════ */
function pS(v){return v>.6?4:v>.12?3:v>-.5?2:1}
function fS(b){b=b||0;return function(x,y,A){return pS(-.55*A.nx-.7*A.ny+b)}}
function rot(p,o,a){var c=cos(a),s=sin(a);return[o[0]+p[0]*c-p[1]*s,o[1]+p[0]*s+p[1]*c]}
/* greña de sombra: un racimo de tres puntas que nace pegado al cuerpo; la tinta solo marca las puntas, nunca la raíz */
function mechon(L,x,y,a,l,r,R,t,o){o=o||{};var cu=(o.cu||0)*1.5,c=cos(a),s=sin(a),se=o.se||rd(r*10+t),K=[[1,(hh(se,1,1)-.5)*.5,.0,.98],[.72+hh(se,2,1)*.12,-.95,-.5,.72],[.6+hh(se,3,1)*.16,.98,.5,.72]],U=new Map(),w=L.w,h=L.h,me=0,q0=0;
 var g=L.f(function(X,Y){var p=(X-x)*c+(Y-y)*s,q=-(X-x)*s+(Y-y)*c,u=p/l,i,b=null;if(u<-.22||u>1)return false;q-=cu*u*ab(u);if(u<0){if(q*q+p*p>r*r)return false;me=u;q0=q/r;return true}
   for(i=0;i<3;i++){var k=K[i];if(u>k[0])continue;var v=u/k[0],m=mz(k[2],k[1],v)*r,W=k[3]*r*Math.pow(1-v,.72);if(ab(q-m)<=W){b=(q-m)/(W+.01);break}}if(b==null)return false;me=u;q0=b*.8+(i?K[i][1]*.25:0);return true},[x-l-r-ab(cu),y-l-r-ab(cu),x+l+r+ab(cu),y+l+r+ab(cu)],R,function(X,Y){U.set(fl(Y)*4096+fl(X),me);var nx=-s*q0,ny=c*q0,v=-.55*nx-.7*ny;return cl(t+(v>.3&&me>.04?1:v<-.5?-1:0),1,5)},{li:-1,so:o.so,g:o.g,sb:o.sb,en:o.en});
 if(o.li!==-1&&!o.sb)U.forEach(function(u,k){if(u<.3)return;var X=k%4096,Y=(k-X)/4096;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=X+d[0],ny=Y+d[1];if(U.has(ny*4096+nx)||nx<0||ny<0||nx>=w||ny>=h)return;var z=ny*w+nx;if(!L.r[z]||L.k[z]&1)return;L.r[z]=R;L.t[z]=0;L.l[z]=-1;L.k[z]=0})});return g}
/* foco de rosca. a: hacia dónde apunta el vidrio · on 0..1 · gi: giro de la rosca */
function foco(L,x,y,r,a,on,o){o=o||{};var M=marcoP(x,y,a,1,1),b=M([-r*2,0,-r*.8,0]),n=M([-r*.95,0,0,0]),c=cos(a),s=sin(a),g;
 L.tubo([b[0],b[1],r*.5,b[2],b[3],r*.6],COB,function(X,Y,A){return md(A.s+(o.gi||0),2.8)<1?1:A.nx+A.ny<0?4:2},{li:0,D:2});
 var T=tubT([n[0],n[1],r*.55,mz(n[0],n[2],.45),mz(n[1],n[3],.45),r*.8,n[2],n[3],r,n[2]+c*.1,n[3]+s*.1,r],4),R=on>.12?LUZ:HIE;
 g=L.f(T.te,T.bb,R,function(X,Y){var d=Math.hypot(X-x,Y-y)/r,v=(-(X-x)*.55-(Y-y)*.7)/r;if(on>.7)return d<.42?5:d<.8?4:3;if(on>.3)return d<.45?4:d<.8?3:2;if(on>.12)return d<.4?3:d<.75?2:1;return v>.5?4:v>-.1?2:1},{li:0});
 if(on<=.3&&r>5){var f=M([-r*.7,-r*.18,-r*.05,-r*.32,r*.12,0,-r*.05,r*.32,-r*.7,r*.18]);L.ln(f,on>.12?LUZ:COB,on>.12?4:2,{en:g})}
 if(on<.7)L.ell(x-r*.4,y-r*.42,mx(.8,r*.2),mx(.8,r*.26),on>.12?LUZ:HIE,5,{en:g});return g}
/* cuerno de aisladores: faldones de vidrio ensartados en un fierro. p=[x,y,r,…] · n faldones · on: cargado */
function cuerno(L,p,n,o){o=o||{};var T=tubT(p,8),i,R=o.R||VID;cable(L,p.map(function(v,i){return i%3===2?mx(1.2,v*.34):v}),null,HIE,{li:0});
 for(i=0;i<n;i++){var k=o.inv?n-1-i:i,e=enTubo(T,T.L*(k+.5)/n,0),c=cos(e[2]),s=sin(e[2]),h=T.L/n*.62,r=e[3],on=o.on&&o.on(k/(n-1||1));
  (function(ex,ey,c,s,h,r){L.f(function(x,y){var X=x-ex,Y=y-ey,u=(X*c+Y*s)/h,v=(-X*s+Y*c)/r,li=u<-.1?mz(.52,1,(u+1)/.9):mz(1,.62,(u+.1)/1.1);if(ab(u)>1||ab(v)>li)return false;A.q=u;A.nx=-s*v;A.ny=c*v;return true},[ex-h-r,ey-h-r,ex+h+r,ey+h+r],on?ELE:R,function(x,y,A){var v=-.55*A.nx-.7*A.ny;return cl((v>.38?4:v>-.25?3:2)-(A.q<-.35?1:0)-(A.q>.5?1:0),0,4)},{li:0,so:o.so})})(e[0],e[1],c,s,h,r)}
 var q=enTubo(T,T.L,0);L.ell(q[0],q[1],q[3]*.62+.8,q[3]*.62+.8,HIE,function(x,y,A){return A.nx+A.ny<-.1?4:2},{li:0});return T}
/* rayo quebrado con tinta: orilla azul, cuerpo claro, alma blanca. p: por dónde pasa · se: cambia el quiebre */
function quiebre(p,w,se,am){var q=[],n=p.length/2,i,j;for(i=0;i<n-1;i++){var x0=p[i*2],y0=p[i*2+1],x1=p[i*2+2],y1=p[i*2+3],d=N2(x1-x0,y1-y0),l=Math.hypot(x1-x0,y1-y0),m=mx(2,rd(l/mx(5,w*4.2)));for(j=0;j<m;j++){var u=(j+(j?(hh(j+i*7,se,8)-.5)*.5:0))/m,k=!i&&!j?0:(j%2?1:-1)*(.45+hh(i*9+j,se,4)*.75)*am;q.push(x0+(x1-x0)*u-d[1]*k,y0+(y1-y0)*u+d[0]*k)}}q.push(p[n*2-2],p[n*2-1]);return q}
function rayoN(L,p,w,se,o){o=o||{};var R=o.R||ELE,q=quiebre(p,w,se,o.am==null?w*1.5:o.am),n=q.length/2,g=++L.n,fx=o.fx?1:0;
 function capa(k,t){var z=[];for(var i=0;i<n;i++){var u=i/(n-1);z.push(q[i*2],q[i*2+1],mx(.45,w*k*(o.pu?mz(1,.2,u):1)*(o.pi?mn(1,.3+u*2):1)))}L.tubo(z,R,t,{D:1,g:g,li:fx?-1:(k>.9?0:-1),fx:fx,sb:o.sb})}
 capa(1,o.t||2);if(w>1.1)capa(.62,3);if(w>1.9)capa(.32,4);else if(!fx||w>.8)L.ln(q,R,4,{g2:g,fx:fx});return q}
/* mancha de oscuridad en el piso, con lenguas */
function charcoS(L,x,y,rx,w,R,o){o=o||{};R=R||SOM;var p=[],n=26,i;for(i=0;i<n;i++){var a=i/n*TAU,k=1+.07*sin(i*2.4+w)+.05*sin(i*4.1-w);p.push(cl(x+cos(a)*rx*k,5,258),mn(226.5,y+sin(a)*rx*.075*k+(sin(a)<0?-1:0)))}
 L.cur(p,R,function(X,Y){return Y<y-rx*.04?2:1},{li:0,sb:1})}
/* ═════════ LAS MANOS DE COBRE ═════════ dedos de alambre enrollado. D: medio y punta de índice, medio, anular, meñique y pulgar */
var ABRE=[20,-14,32,-19, 24,-4,38,-6, 24,5,37,8, 19,13,29,20, 6,-18,14,-27],GARR=[20,-14,29,-8, 24,-4,34,3, 23,5,31,12, 17,12,24,20, 8,-17,18,-21],PUNO=[20,-9,14,-1, 22,-3,14,2, 21,3,13,5, 18,8,10,8, 9,-13,18,-8],SHH=[23,-10,38,-12, 21,-2,13,1, 20,4,12,4, 17,8,10,8, 9,-12,17,-6],FLOJA=[20,-8,31,-4, 22,-2,34,3, 20,5,31,10, 16,9,25,15, 9,-13,19,-13],
 KN=[9,-7,12,-2.4,11.4,2.6,8.6,7,1,-8],RD_=[3.1,3.3,3.1,2.7,3.3];
function dedoC(L,M,k,i,D,o){var q=M([KN[i*2],KN[i*2+1],D[i*4],D[i*4+1],D[i*4+2],D[i*4+3]]),r=RD_[i]*k,T=tubT([q[0],q[1],r,q[2],q[3],r*.92,mz(q[2],q[4],.55),mz(q[3],q[5],.55),r*.78,q[4],q[5],r*.36],5);
 return L.f(T.te,T.bb,COB,function(x,y,A){var v=-.55*A.nx-.7*A.ny+(o.b||0),t=v>.35?4:v>-.3?3:2;if(md(A.s,3.4)<1.05&&A.u<.8)t-=1;return mx(1,t)},{li:0,so:o.so})}
function manoC(L,x,y,a,D,o){o=o||{};var k=o.k||1,M=marcoP(x,y,a,k,o.es||1),d=o.d||[4,3,2,1,0],pa=o.pa==null?1:o.pa;
 if(pa===1){if(d.indexOf(4)>=0)dedoC(L,M,k,4,D,o);d=d.filter(function(i){return i!==4});var p=M([-7,-5.6,2,-9,11,-9,14.4,-3,13.6,4,9.6,9.4,0,8.4,-7,5.6]);
  L.cur(p,PLA,function(X,Y){var v=((X-x)*-.55-(Y-y)*.7)/(10*k);return v>.35?3:v>-.55?2:1},{li:0,so:o.so});var c=M([-8.4,-6,-8.4,6]);L.tubo([c[0],c[1],3*k,c[2],c[3],3*k],HIE,function(X,Y,A){return A.nx+A.ny<-.2?4:A.nx+A.ny<.5?3:2},{li:0})}
 d.forEach(function(i){dedoC(L,M,k,i,D,o)})}
/* ═════════ FIERROS ═════════ */
/* farol arrancado con todo y su pedazo de banqueta. f={x,y,a,h,on,gi,sale}. Regresa dónde queda el foco */
function geoFarol(f){var h=f.h||128;function P(x,y){return rot([x,y],[f.x,f.y],f.a)}return{P:P,foco:P(-33,-h+20+(f.sale||0)),h:h}}
function farolB(L,f,o){o=o||{};var G=geoFarol(f),P=G.P,h=G.h,a=P(0,-6),b=P(0,-h*.5),c=P(0,-h+8),d=P(-4,-h-6),e=P(-17,-h-12),i=P(-31,-h-6),j=P(-33,-h+2);
 var p=[[-17,2],[-19,-5],[-12,-11],[-2,-9],[6,-13],[15,-8],[18,-1],[14,2]].map(function(q){return P(q[0],q[1])}),q=[];p.forEach(function(v){q.push(v[0],mn(226,v[1]))});
 L.tubo([a[0],a[1],3.6,b[0],b[1],3,c[0],c[1],2.8,d[0],d[1],2.6,e[0],e[1],2.5,i[0],i[1],2.4,j[0],j[1],2.4],HIE,function(x,y,A){return A.nx<-.2||A.ny<-.5?4:A.nx<.45?3:2},{li:0});
 var g=L.poly(q,HIE,function(X,Y){var u=(X-f.x)*cos(f.a)+(Y-f.y)*sin(f.a),v=-(X-f.x)*sin(f.a)+(Y-f.y)*cos(f.a);return v<-6.5+ab(u)*.12?4:u<-6?3:u<7?2:1},{li:0});
 [[-13,-3,-4,-3.5],[2,-4,3,1]].forEach(function(z){var m=P(z[0],z[1]),n=P(z[2],z[3]);L.ln([m[0],m[1],n[0],n[1]],HIE,1,{en:g})});
 [.12,.3].forEach(function(u){var m=P(0,-h*u-4);L.ell(m[0],m[1],4.6,2.4,HIE,function(x,y,A){return A.nx<0?5:3},{li:0})});return G}
function farolC(L,f){var G=geoFarol(f),P=G.P,h=G.h,q=[];[[-36,-h+1],[-30,-h+1],[-26,-h+5],[-19,-h+14],[-47,-h+14],[-40,-h+5]].forEach(function(z){var m=P(z[0],z[1]);q.push(m[0],m[1])});
 L.poly(q,VID,function(X,Y){var u=(X-f.x)*cos(f.a)+(Y-f.y)*sin(f.a);return u<-38?4:u<-31?3:u<-25?2:1},{li:0});var a=P(-47,-h+15),b=P(-19,-h+15);L.tubo([a[0],a[1],1.5,b[0],b[1],1.5],f.on>.3?LUZ:HIE,f.on>.3?3:3,{li:0})}
/* transformador: bote con aletas, tres boquillas y su rayo de luz en la tapa. la: latido 0..1 */
function transf(L,x,y,a,k,o){o=o||{};var M=marcoP(x,y,a,k,1),la=o.la==null?1:o.la,i,R=o.R||LUZ;
 [-9,0,9].forEach(function(u){var p=M([u,-17,u*1.25,-29]);cuerno(L,[p[0],p[1],4.4*k,p[2],p[3],3*k],3,{})});
 var p=M([-15,-17,-13,-20,13,-20,15,-17,15,17,12,21,-12,21,-15,17]),g=L.poly(p,HIE,function(X,Y){var u=((X-x)*cos(a)+(Y-y)*sin(a))/k,v=(-(X-x)*sin(a)+(Y-y)*cos(a))/k;if(v<-16.4)return u<4?5:4;if(v>16.6)return u<0?2:1;return u<-10?4:u<4?3:u<10?2:1},{li:0,so:o.so||[2,3,1]});
 [-11,-7.4,8.6,12].forEach(function(u){var q=M([u,-14,u,15]);L.ln(q,HIE,u<0?2:1,{en:g});q=M([u+1.2,-13,u+1.2,14]);L.ln(q,HIE,u<0?4:3,{en:g})});
 p=M([-5.4,-11,6.6,-11,6.6,12,-5.4,12]);var g2=L.poly(p,PLA,1,{li:0});p=M([2.4,-9.6,-4,2,-.4,2,-1.8,11,4.8,-1.4,1.2,-1.4,4.2,-9.6]);L.poly(p,la>.25?R:HIE,la>.8?4:la>.5?3:la>.25?2:2,{en:g2})}
/* poste de madera: s a lo largo desde la mano, v a lo ancho */
function geoPoste(p){var c=cos(p.a),s=sin(p.a);return function(u,v){return[p.x+c*u-s*v+sin(u*.03)*-s*3,p.y+s*u+c*v+sin(u*.03)*c*3]}}
function posteB(L,p,o){var P=geoPoste(p),q=[],u,l=p.l,i;for(u=-17;u<=l+.1;u+=(l+17)/8){var m=P(u,0);q.push(m[0],m[1],mz(5.6,4,(u+17)/(l+17)))}
 var T=tubT(q,5),g=L.f(T.te,T.bb,MAD,function(x,y,A){var v=-.55*A.nx-.7*A.ny;return v>.35?4:v>-.25?3:v>-.75?2:1},{li:0});
 sobre(L,T,MAD,g,function(s,w,A){return ab(w-.1)<.2&&md(s,23)<13?2:null});sobre(L,T,HIE,g,function(s,w){return md(s-14,52)<2.4?(w*sin(p.a)>0?4:3):null});
 [[.84,24,1],[.965,17,-1]].forEach(function(z,k){var a=P(l*z[0],-z[1]),b=P(l*z[0]+z[2]*2,z[1]);L.tubo([a[0],a[1],2.9,b[0],b[1],2.9],MAD,function(x,y,A){return A.ny<-.2?4:A.ny<.5?3:1},{li:0});
  [-.92,-.45,.5,.95].forEach(function(e){var c=P(l*z[0]+z[2]*e,z[1]*e),d=P(l*z[0]+9,z[1]*e);cuerno(L,[c[0],c[1],3.4,d[0],d[1],2.4],2,{})})});return P}
/* el hatillo: maraña de cable con los focos que ya se llevó, unos tenis y su tortolita */
function hatillo(L,P,l,sw,w,on){var a=P(l*.74,2),x=a[0]-4+sw*.5,y=a[1]+38,i;
 cable(L,[a[0],a[1],1.4,mz(a[0],x,.4)-3,mz(a[1],y,.5),1.4,x,y-13,1.4],null,PLA,{});
 [[-13,-4,6],[11,-7,5.6],[-3,-11,6],[-8,10,6.4],[10,9,6.6],[1,1,7.4]].forEach(function(q,k){var g=hh(k,3,1)*6-3;foco(L,x+q[0]+sw*.12*k,y+q[1],q[2],PI*.5+g*.35,on&&k===5?on:0,{gi:k})});
 [[-20,-6,-6,-19,14,-16,20,0,6,3,-9,-2],[-19,2,-13,18,6,21,19,8,5,-3,-10,4]].forEach(function(q){L.tubo(tr3(q.map(function(v,i){return v+(i%2?y:x)}),1.3).concat([q[0]+x,q[1]+y,1.3]),PLA,function(X,Y,A){return A.nx+A.ny<-.3?3:1},{li:-1,D:6})})}
var TEN={o:[PLA,0],r:[COB,2],R:[COB,3],w:[HIE,5],g:[HIE,3],l:[HIE,4]};
function tenis(L,x,y,sw){[[-5,17,0],[5,21,1]].forEach(function(q,i){var X=x+q[0]+sw*(1+i*.4),Y=y+q[1];L.ln([x,y,x+q[0]*.6+sw*.5,y+q[1]*.6,X,Y],HIE,4,{sp:1});L.mapa(X-4,Y,['..oooo...','.orRRo...','.orrRwoo.','.orrrwRRo','orrrrrrRo','owwwwwwgo','.ooooooo.'],TEN,{es:i})})}
var TOR={o:[PLA,0],a:[HIE,2],b:[HIE,3],c:[HIE,4],p:[COB,3],k:[PLA,0],y:[COB,4]};
function tortolita(L,x,y,m,es){L.mapa(x-6,y-9,[['...ooo.....','..ocbbo....','.yockbo....','..obbbooo..','..opbbbaao.','..oppbaaaoo','...oppaaao.','....oooo...'],['...........','...ooo.....','..obbbo....','.yokkbooo..','..obbbbaao.','..oppbaaaoo','...oppaaao.','....oooo...'],['o..ooo...o.','ao.ocbo.oa.','aaoykbooaa.','.oaabbbaao.','..opbbbao..','...oppo....','....oo.....','...........']][m||0],TOR,{es:es})}
/* ═════════ LA CARA DE LA FASE 1 ═════════ dos focos por ojos, párpados de sombra, muelas de fusible */
function ojoF(L,x,y,r,z,i,R){var en=z.enc==null?1:z.enc,p=z.par[i],an=(z.cj?z.cj[i]:0),lx=x+(z.mx||0)*r*.36,ly=y+(z.my||0)*r*.3,s=i?1:-1;R=R||LUZ;
 L.ell(x,y,r+3,r+2.8,HIE,function(X,Y,A){var v=-.55*A.nx-.7*A.ny;return v>.4?4:v>-.2?3:2},{li:0});L.ell(x,y,r+.9,r+.9,PLA,0,{});
 var g=L.ell(x,y,r,r,en>.12?R:HIE,function(X,Y){var d=Math.hypot(X-lx,Y-ly)/r,v=(-(X-x)*.6-(Y-y)*.7)/r;if(en>.7)return d<.66?4:d<1.02?3:2;if(en>.3)return d<.6?3:2;if(en>.12)return d<.5?2:1;return v>.4?3:v>-.2?2:1},{li:-1}),k=r/9;
 if(en>.12){var t=en>.3?0:0,q=[lx-3.2*k,ly+6*k,lx-3.4*k,ly-1*k,lx-1.6*k,ly-4.6*k,lx,ly-1.4*k,lx+1.6*k,ly-4.6*k,lx+3.4*k,ly-1*k,lx+3.2*k,ly+6*k];L.ln(q,R,t,{en:g,g:r>7?2:1,gx:1});L.ell(lx,ly+.4*k,1.9*k,2.5*k,R,0,{en:g});L.ell(x-r*.42,y-r*.46,1.5*k,1.7*k,R,5,{en:g})}
 else L.ln([lx-3*k,ly+6*k,lx-3*k,ly-2*k,lx+3*k,ly-2*k,lx+3*k,ly+6*k],HIE,0,{en:g});
 if(p>.02){var ya=y-r-1+p*(r*2+2);L.f(function(X,Y){var u=(X-x)/(r+1),d=Math.hypot(X-x,Y-y);return d<=r+1&&Y<=ya+u*s*-an*r*.32+(1-u*u)*(p>.8?1.6:-1)},[x-r-2,y-r-2,x+r+2,y+r+2],SOM,function(X,Y){var u=(X-x)/(r+1);return Y>ya+u*s*-an*r*.32+(1-u*u)*(p>.8?1.6:-1)-1.5?1:u<.1?4:3},{li:0})}
 if(z.ri){L.f(function(X,Y){var u=(X-x)/(r+1),d=Math.hypot(X-x,Y-y);return d<=r+1&&Y>=y+r-z.ri*r*.8+u*u*2},[x-r-2,y-r-2,x+r+2,y+r+2],SOM,3,{li:0})}
 return g}
function boca1(L,M,G,z,x0,y0,w){var ab_=mx(0,z.ab||0),sm=z.sm==null?.6:z.sm,h=ab_*15;
 if(ab_<.1){var p=M([x0-w,y0-sm*3.4,x0-w*.45,y0+sm*1.4,x0+w*.2,y0+sm*2,x0+w,y0-sm*3]);L.ln(p,PLA,0,{on:1,sp:1,g:2});p=M([x0-w-1.6,y0-sm*3.4-2,x0-w+1,y0-sm*3.4+1.4]);L.ln(p,PLA,0,{on:1,g:2});
  p=M([x0+w*.12,y0+sm*2-.4,x0+w*.44,y0+sm*1-.4,x0+w*.4,y0+6,x0+w*.16,y0+6.4]);L.poly(p,HIE,function(X,Y){return Y<p[1]+2.4?5:4},{li:0});return}
 var a=[x0-w,y0-sm*3.6-1,x0-w*.4,y0-h*.16,x0+w*.3,y0-h*.2,x0+w,y0-sm*3.4-1,x0+w*.72,y0+h*.62,x0+w*.05,y0+h*.92+1,x0-w*.66,y0+h*.66],q=sp(M(a),2,1,6),g=L.poly(q,BOC,function(X,Y){return 0},{li:0});
 L.cur(M([x0-w*.5,y0+h*.9,x0-w*.1,y0+h*.42,x0+w*.5,y0+h*.44,x0+w*.8,y0+h]),BOC,2,{en:g});
 [[-.78,4.6,1],[-.42,6,1.2],[-.02,5,1.1],[.38,6.4,1.2],[.74,4.4,1]].forEach(function(t,i){var u=x0+w*t[0],l=mn(h*.52,t[1]),b=w*.15,yy=y0-sm*3.6*t[0]*t[0]-h*.17-1;L.poly(M([u-b,yy-3,u+b,yy-3,u+b*.86,yy+l,u-b*.86,yy+l]),HIE,function(X,Y){return i<3?5:4},{en:g});L.ln(M([u-b*.86,yy+l-1.6,u+b*.86,yy+l-1.6]),COB,3,{en:g})});
 if(h>7)[[-.3,4],[.26,4.6]].forEach(function(t){var u=x0+w*t[0],b=w*.14;L.poly(M([u-b,y0+h,u+b,y0+h,u+b*.8,y0+h*.92-t[1],u-b*.8,y0+h*.92-t[1]]),HIE,4,{en:g})})}
function cabeza1(L,z,o){o=o||{};var k=z.k||1.08,c=cos(z.a||0),s=sin(z.a||0),yw=z.yw||0,vx=o.vx||0,vy=o.vy||0,i;
 function P(x,y){x*=k;y*=k;return[z.x+x*c-y*s,z.y+x*s+y*c]}function M(p){var r=[];for(var i=0;i<p.length;i+=2){var q=P(p[i],p[i+1]);r.push(q[0],q[1])}return r}function F(x){return x+yw*7*(1-x*x/1200)}
 function me(x,y,a,l,r,t,cu){var q=P(x,y);mechon(L,q[0],q[1],(z.a||0)+a*GR+cl(vx*.03*(sin(a*GR)>0?1:-1),-.4,.4),l*k,r*k,SOM,t,{cu:(cu||0)+vx*.5})}
 /* cuernos: uno entero y uno despostillado */
 var q=[F(-13),-22,7.6,F(-19),-33,7.4,-32+vx*.2,-41,6.2,-42+vx*.5,-54+vy*.3,4],p=[],n=q.length/3;for(i=0;i<n;i++){var m=P(q[i*3],q[i*3+1]);p.push(m[0],m[1],q[i*3+2]*k)}cuerno(L,p,6,{on:z.car});
 q=[F(13),-23,6.8,F(19),-34,6.4,29+vx*.2,-42,5];p=[];for(i=0;i<3;i++){m=P(q[i*3],q[i*3+1]);p.push(m[0],m[1],q[i*3+2]*k)}cuerno(L,p,4,{on:z.car});
 [[-20,-8,200,24,9,2,-4],[-20,5,172,28,10,2,-5],[-15,14,142,26,10,1,-4],[20,-4,-14,19,8,2,3],[19,8,22,22,9,1,4]].forEach(function(t){me.apply(null,t)});
 var G=L.cur(M([-28,-3,-26,-16,-17,-25,-3,-29,11,-28,22,-21,28,-9,28,4,23,15,13,22,0,25,-14,23,-24,14]),SOM,function(X,Y){var u=((X-z.x)*c+(Y-z.y)*s)/k,v=(-(X-z.x)*s+(Y-z.y)*c)/k;return v<-19-u*.2?4:v<-12||u<-20&&v<8?3:v>14&&u>-6||u>22?1:2},{li:0,so:o.so||[3,6,1]});
 /* fleco de sombra sobre la frente */
 [[-12,-22,-122,17,7,3,3],[1,-24,-78,20,8,3,5]].forEach(function(t){me.apply(null,t)});
 [[1,20,92,17,8,2,2]].forEach(function(t){me.apply(null,t)});
 var e1=P(F(-9),-3),e2=P(F(15),-4),r1=9.6*k,r2=8.6*k*(1-ab(yw)*.06),en=z.enc==null?1:z.enc;
 /* la luz de los focos le pinta la cara por debajo */
 if(en>.3)L.tinte(function(x,y){return Math.hypot(x-e1[0],y-e1[1]-3)<r1+5||Math.hypot(x-e2[0],y-e2[1]-3)<r2+4.4},[z.x-50,z.y-50,z.x+50,z.y+50],SOM,CAL,0,G);
 ojoF(L,e1[0],e1[1],r1,z,0,z.RO);ojoF(L,e2[0],e2[1],r2,z,1,z.RO);
 /* cejas: dos golpes de sombra */
 [[e1,r1,-1,z.cj[0]],[e2,r2,1,z.cj[1]]].forEach(function(t){var e=t[0],r=t[1],d=t[3],al=(z.al||0)*4,q=[];[[-1.35,2.4],[-.5,4.2],[.45,4.4],[1.3,2]].forEach(function(u){var x=(e[0]-z.x)/k+0,y=0;q.push(e[0]+u[0]*r,e[1]-r-1.6-al-(1-u[0]*u[0])*2.4+u[0]*t[2]*-d*3.4+u[0]*sin(z.a||0)*r,u[1]*k*.8)});L.tubo(q,SOM,function(X,Y,A){return A.ny<-.35?4:A.ny<.4?2:1},{li:0})});
 boca1(L,M,G,z,F(3),13.5,15);return{P:P,G:G}}
/* ═════════ FASE 1 · SE FUE LA LUZ ═════════ */
function asi2(a,b){return b?suma(a,dif(b,a)):a}
function base1(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.7);return{w:w,
 pe:[104,184+b*.5],ve:[107,158+b*1.2],pc:[112,130+b*1.8],lo:[100,100+c*2],
 cz:{x:151+c*.8,y:112+c*2,a:.04+d*.02,k:1.1,yw:.25,par:[.34,.4],cj:[.5,.5],mx:.9,my:.1,ab:0,sm:.8,enc:1,al:0},
 bI:{a:[0,0],l:[46,42],r:1,ha:-.5,h:PUNO,hk:1.12},bD:{l:[55,54],r:1,f:[204,132],ha:-1.35,h:ROS(0),hk:1.12,w:1,p:0},
 po:{x:94,y:140+b*1.2,a:-118*GR+c*.012,l:138,sw:c*2.5},fa:{x:240,y:222,a:.0,h:128,on:1,gi:0,sale:3},
 pI:{k:[44,164],f:[40,221]},pD:{k:[163,176],f:[158,222]},la:.7+.3*sin(w*2),osc:0,vi:b,tr:[0,0,0],pa:0,no:0,sx:112,srx:106}}
/* mano que desenrosca: las yemas dan la vuelta al vidrio */
function ROS(t){var o=[],i;for(i=0;i<4;i++){var th=-1.15+i*.74+t;o.push(19,sin(th)*13,28+cos(th)*2,sin(th)*10.5)}o.push(11,-14,22,-13);return o}
function jun1(E){var J={E:E,pc:E.pc},F=geoFarol(E.fa),P=geoPoste(E.po);J.F=F;J.P=P;J.hI=ma(E.pc,[-42,-20]);J.hD=ma(E.pc,[46,-8]);J.cz=E.cz;
 J.mI=E.bI.f&&E.bI.w?[mz(P(0,0)[0],E.bI.f[0],E.bI.w),mz(P(0,0)[1],E.bI.f[1],E.bI.w)]:P(0,0);
 var u=E.bD.p,q=F.P(0,-F.h*.46),r=E.bD.w,a=ma(F.foco,[-5,31]);J.mD=[mz(E.bD.f[0],mz(a[0],q[0],u),r),mz(E.bD.f[1],mz(a[1],q[1],u),r)];
 J.eI=codo(J.hI,J.mI,E.bI.l[0],E.bI.l[1],E.bI.r);J.eD=codo(J.hD,J.mD,E.bD.l[0],E.bD.l[1],E.bD.r);return J}
function hist1(st,f){var fn=pose1;return function(k){var g=f-k;return jun1(CIC[st]||g>=0?fn(st,g):fn("idle",md(g,12)))}}
var PBR=[-.12,12,12,.06,16,15,.34,15,14,.75,10.5,10.5,1.04,9.5,9.5],PAN=[-.1,9.6,9.6,.14,12.4,11.6,.4,12,10,.85,7,7,1,6.4,6.4],PMS=[-.1,17,17,.25,19,19,.7,15,14,1.06,12,12],PES=[-.1,12,12,.3,13,12,.8,10,10,1.02,10,10];
function brazoS(L,h,e,m,o){o=o||{};var b=o.b||0;hueso(L,h,e,PBR,SOM,{k:o.k||1,es:o.es||1,fo:fS(b),so:o.so});
 var F=hueso(L,e,m,PAN,SOM,{k:o.k||1,es:o.es||1,fo:fS(b+.08),so:o.so2||[2,3,1]});
 /* cables trenzados por el antebrazo y una abrazadera */
 [[.2,-.9,.42,.0,.6,.9],[.36,-.9,.6,.1,.78,.9]].forEach(function(p){var q=mapaH(F,p);cable(L,q,1.3,PLA,{li:-1,en:F.g})});
 var c=ma([0,0],F.pt(.08,-1)),a=at(m[1]-e[1],m[0]-e[0])+PI;
 [[-.4,26,9],[.35,32,10]].forEach(function(t,i){var q=F.pt(.02+i*.05,t[0]*1.1);mechon(L,q[0],q[1],mz(a,PI/2,.35)+t[0]*.4+(o.vi||0)*.08,t[1]*(o.k||1),t[2],SOM,2,{cu:3,se:i+60})});return F}
function pieS(L,x,y,k,es,o){o=o||{};[[13,-3,24,1.4],[7,-2,18,.8],[0,-1.6,11,.8]].forEach(function(q){var X=x+(q[0]+3)*k*es,Y=y+q[1];L.tubo([X-3*es,Y-3,3.2*k,X+4*k*es,Y-3,3*k,X+10.5*k*es,Y+1,.7],COB,function(x,y,A){return A.ny<-.25?4:A.ny<.5?3:2},{li:0})});
 var p=[];[[-15,1],[-17,-7],[-11,-17],[2,-18],[11,-11],[17,-4],[16,1]].forEach(function(q){p.push(x+q[0]*k*es,mn(226,y+q[1]*k))});L.cur(p,SOM,function(X,Y){var u=(X-x)/k*es,v=(Y-y)/k;return v<-10-u*.1?3:v<-3?2:1},{li:0,so:o.so})}
function piernaS(L,h,k,f,es,o){o=o||{};var b=o.b||0;hueso(L,h,k,PMS,SOM,{fo:fS(b),so:o.so});pieS(L,f[0],f[1],1.05,es);hueso(L,k,[f[0],f[1]-10],PES,SOM,{fo:fS(b-.05),so:[2,2,1]});
 var a=o.at==null?PI*.5:o.at;[[-7,0,30,10],[7,1,33,11]].forEach(function(t,i){mechon(L,k[0]+t[0],k[1]+t[1]-3,a+(i-.5)*-.3+(o.vi||0)*.05,t[2],t[3],SOM,2,{cu:-3*es,se:i+50})});}
function cuerpo1(L,E,J,H,w){var h1=H(1.2),h2=H(2.2),vb=cl((h1.pc[1]-J.pc[1]),-9,9),vh=cl(h1.pc[0]-J.pc[0],-12,12),vi=E.vi,i;
 charcoS(L,E.sx,221,E.srx,w);
 if(E.fz)farolB(L,E.fa);
 piernaS(L,ma(E.pe,[24,-6]),E.pD.k,E.pD.f,1,{b:-.12,vi:vi});
 /* pelaje de orilla: la joroba se eriza y el lomo cae en greñas */
 var T=tubT([E.pe[0],E.pe[1],29,E.ve[0],E.ve[1],39,E.pc[0],E.pc[1],44,E.lo[0],E.lo[1],33],8);
 [[.06,-1,-262,34,13,1,-8],[.2,-1,-238,36,13,2,-9],[.4,-1,-218,38,14,2,-9],[.6,-1,-204,38,14,2,-9],[.78,-1,-188,36,14,2,-9],[.94,-1,-166,36,14,3,-9],[1,-.5,-140,34,13,3,-8],[1,.2,-104,34,13,3,-9],[.99,.8,-70,26,11,2,-9]].forEach(function(t,i){var q=enTubo(T,T.L*t[0],t[1]*.72);mechon(L,q[0],q[1],t[2]*GR+vi*.05*(i%2?1:-1)+vb*.02,t[3]-vb*.5,t[4],SOM,t[5],{cu:t[6]+vh*.7,se:i+3})});
 /* faldón que se deshace en el charco */
 [[-22,0,100,40,13,1],[20,2,80,38,13,1],[-2,6,90,38,15,1]].forEach(function(t,i){mechon(L,E.pe[0]+t[0],E.pe[1]+t[1],t[2]*GR+vi*.05,mn(t[3],224-E.pe[1]-t[1]),t[4],SOM,t[5],{cu:vh*.4,se:i+20})});
 L.f(T.te,T.bb,SOM,function(x,y,A){return pS(-.55*A.nx-.7*A.ny-.02)},{li:0});
 var c=enTubo(T,T.L*.5,.0),ta=-.06+(E.tr[2]||0);
 /* pecho: dos racimos grandes y descanso entre ellos */
 [[.56,-.75,-240,34,13,2],[.36,-.55,-250,34,13,2],[.6,.62,70,34,12,2]].forEach(function(t,i){var q=enTubo(T,T.L*t[0],t[1]);mechon(L,q[0],q[1],t[2]*GR+vi*.04,t[3],t[4],SOM,t[5],{cu:-3+vh*.4,se:i+30})});
 transf(L,c[0]+16+(E.tr[0]||0),c[1]+10+(E.tr[1]||0),ta,1.06,{la:E.la});
 [[-15,22,104,28,10],[17,20,76,28,10],[1,25,92,28,11]].forEach(function(t,i){mechon(L,c[0]+16+t[0],c[1]+10+t[1],t[2]*GR+vi*.04,t[3],t[4],SOM,2,{cu:2+vh*.4,se:i+40})});
 /* cables que le entran al pecho */
 cable(L,[c[0]+6,c[1]-18,1.6,c[0]-6,c[1]-34,1.6,c[0]-26,c[1]-28,1.6,c[0]-38,c[1]-12,1.6],null,PLA,{});cable(L,[c[0]+26,c[1]-18,1.6,c[0]+34,c[1]-26,1.6,c[0]+44,c[1]-14,1.6],null,PLA,{});
 if(!E.fz)farolB(L,E.fa);
 brazoS(L,J.hD,J.eD,J.mD,{b:-.05,es:-1,vi:vi,so:[2,4,1],k:.98});
 var bD=E.bD,ros=bD.w>.6&&bD.p<.4;
 if(ros){manoC(L,J.mD[0],J.mD[1],bD.ha,bD.h,{k:bD.hk,d:[4]});foco(L,J.F.foco[0],J.F.foco[1],9.4,PI/2+E.fa.a,E.fa.on,{gi:E.fa.gi});farolC(L,E.fa);manoC(L,J.mD[0],J.mD[1],bD.ha,bD.h,{k:bD.hk,d:[3,2,1,0],pa:2});}
 else{if(!E.fa.sin)foco(L,J.F.foco[0],J.F.foco[1],9.4,PI/2+E.fa.a,E.fa.on,{gi:E.fa.gi});farolC(L,E.fa);manoC(L,J.mD[0],J.mD[1],bD.ha,bD.h,{k:bD.hk,es:bD.es||1})}
 if(E.enmano)foco(L,J.mD[0]+E.enmano[0],J.mD[1]+E.enmano[1],9.4,E.enmano[2],E.enmano[3],{gi:0});
 /* poste al hombro con su hatillo */
 var P=J.P,sw=E.po.sw+cl((h2.P(100,0)[0]-P(100,0)[0])*.6,-16,16);
 if(!E.wh)hatillo(L,P,E.po.l,sw,w,.2+.2*(sin(w*3)>.6?1:0));
 posteB(L,E.po);var t=P(E.po.l*.84-1,-23),t2=P(E.po.l*.84+4,20);tenis(L,t[0],t[1],sw*.8);
 if(!E.ave)E.ave=[0,0,0];var av=P(E.po.l*.84+9,9);if(E.ave[0]>=0)tortolita(L,av[0]+E.ave[1],av[1]-1+E.ave[2],E.ave[0],E.ave[3]);
 cable(L,[t2[0],t2[1],1.2,mz(t2[0],E.lo[0]+8,.5)+sw*.3,mz(t2[1],E.lo[1]-26,.5)+11,1.2,E.lo[0]+8,E.lo[1]-26,1.2],null,PLA,{});
 piernaS(L,ma(E.pe,[-20,-4]),E.pI.k,E.pI.f,-1,{b:.06,vi:vi,so:[3,3,1],at:PI*.56});
 /* hombro y brazo del poste */
 [[-5,-18,-172,32,13,2],[6,-22,-130,30,12,3]].forEach(function(t){mechon(L,J.hI[0]+t[0],J.hI[1]+t[1]+14,t[2]*GR+vi*.05,t[3],t[4],SOM,t[5],{cu:-7+vh*.5})});
 brazoS(L,J.hI,J.eI,J.mI,{b:.1,es:1,vi:vi,so:[3,4,1],k:1.05});
 manoC(L,J.mI[0]-6,J.mI[1]+6,E.bI.ha,E.bI.h,{k:E.bI.hk,es:E.bI.es||1,so:[2,2,1]});
 cabeza1(L,E.cz,{vx:cl((h1.cz.x-J.cz.x)*1.2,-14,14),vy:cl((h1.cz.y-J.cz.y),-9,9)});
 if(E.wh)latigo(L,E,J)}
function latigo(L,E,J){}
function oscurece(L,k){if(!k)return;var i,n=L.r.length,FJ=[LUZ,ELE,FIL];for(i=0;i<n;i++){if(!L.r[i]||L.k[i]&1||FJ.indexOf(L.r[i])>=0)continue;L.t[i]=mx(0,L.t[i]-k)}}
var FIL=["#3a0a10","#9a2410","#ff6a1e","#ffc24a","#fff6c8"];
/* contraluz: luna morada a la izquierda; del lado del farol, ámbar mientras el foco esté vivo */
function orillas1(L,E,J){neonO(L,{R:SOMN,lado:-1,u:.42,mi:5,se:3,no:[LUZ,COB,PLA,HIE,VID,MAD]});var on=E.fa.on,f=J.F.foco;
 if(on>.3){var w=L.w,r=78,i,x,y,o=[];for(y=1;y<L.h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(L.r[i]!==SOM||L.k[i])continue;var dx=f[0]-x,dy=f[1]-y,d=Math.hypot(dx,dy);if(d>r)continue;var bx=dx>0?1:-1,by=dy>0?w:-w;if(!L.r[i+bx]||L.l[i+bx]===-1&&L.t[i+bx]===0&&ab(dx)>ab(dy)*.6&&L.t[i]>=2)o.push([i,d]);}
  o.forEach(function(q){L.r[q[0]]=CAL;L.t[q[0]]=q[1]<r*.62?4:3})}}
var SOMN=["#5a47a4","#8271c9","#a9a0f0"];
function fase1(st,f,n){var E=pose1(st,f),J=jun1(E),H=hist1(st,f),L=lienzoM();if(E.solo)E.solo(L,E,J,H);else{if(E.antes)E.antes(L,E,J);cuerpo1(L,E,J,H,E.w)}orillas1(L,E,J);oscurece(L,E.osc);if(E.sobre)E.sobre(L,E,J);return L}
var D1={};
function pose1(st,f){var n=NFR[st],w=f/n*TAU,E=base1(CIC[st]?w:0);E.w=CIC[st]?w:f*.5;return D1[st]?D1[st](f,n,E,w):E}
var NFR={idle:12,run:12,tele:8,ata:12,atb:12,esp:12,tired:10,hit:4,burla:12,entra:14,ko:12},CIC={idle:1,run:1,tired:1};
D1.idle=function(f,n,E,w){var i=md(fl(f+.01),12),t=[0,.35,.7,1,1,1,.55,.1,-.1,0,0,0][i];E.bD.h=ROS(t*.6);E.fa.gi=t*3;E.fa.on=[1,1,.35,1,1,1,1,1,.2,1,1,1][i];
 /* te cacha viéndolo: mira de reojo, parpadea y sigue en lo suyo */
 E.cz.mx=[1,1,1,1,.9,.2,-.7,-.8,-.8,-.6,.4,1][i];E.cz.my=[-.1,-.1,-.1,-.1,0,.2,.4,.4,.4,.3,0,-.1][i];var p=[0,0,0,0,.2,.7,.1,0,0,.75,.3,0][i];E.cz.par=[.3+p*.7,.36+p*.64];E.cz.yw=[.3,.32,.34,.34,.3,.2,.02,-.04,-.04,.04,.18,.28][i];E.cz.sm=[.8,.8,.8,.8,.8,.7,1,1.2,1.2,1,.8,.8][i];E.ave=[i===7||i===8?1:0,0,0,0];return E};
/* ── latigazo: el poste es el mango y los cables el látigo ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[2,AT1,"o"],[2.5,AT1],[3.2,AT2,"i"],[4.1,AT3,"l"],[5,AT4,"o"],[6.8,AT4],[9,AT5,"io"],[11.7,{},"io"]],f);E.w=f*.5;E.wh=f>1.4&&f<9.4;E.lat=mezcla(LATS[mn(LATS.length-1,fl(mx(0,f-2)))],LATS[mn(LATS.length-1,fl(mx(0,f-2))+1)],md(mx(0,f-2),1));E.ave=f<1?[0,0,0,0]:f<10?[2,-6-f*3,-6-mn(6,f)*4,0]:[0,0,0,0];if(f>1&&f<10)E.ave[0]=f<8?2:0;
 E.sobre=function(L,E,J){if(f===3)barrido(L,[26,60,1.4,60,16,8,120,8,11,170,20,6],ELE);if(f===4)barrido(L,[70,14,1.4,160,8,9,226,40,13,250,96,9],ELE);if(f===5){rafaga(L,236,212,13,14,42,3,ELE,3,-3.2,.1);destello(L,236,214,20,13,8,2,ELE);aroPiso(L,214,221,40,ELE,2,3,2)}if(f===6){rafaga(L,234,212,9,24,48,5,ELE,2,-3.1,0);aroPiso(L,204,221,54,ELE,2,3,1.6)}};
 E.antes=function(L){if(f>4&&f<9)grietas(L,226,221,7,34,4)};return E};
var AT1={pe:[98,188],ve:[96,162],pc:[98,134],lo:[84,106],cz:{x:132,y:118,a:-.2,yw:.1,par:[0,0],cj:[-.8,-.8],mx:.9,my:-.3,ab:.35,sm:1},bI:{r:1,ha:-1.4},po:{x:78,y:122,a:-160*GR,sw:-6},bD:{ha:-1.35},fa:{on:1},vi:-1},
 AT2={pe:[100,188],ve:[102,160],pc:[108,130],lo:[98,100],cz:{x:146,y:116,a:-.1,par:[0,0],cj:[.6,.6],mx:.9,my:0,ab:.8,sm:1},bI:{r:1,ha:-1.6},po:{x:92,y:92,a:-100*GR},vi:.6},
 AT3={pe:[106,186],ve:[114,160],pc:[124,132],lo:[116,102],cz:{x:166,y:124,a:.12,par:[0,0],cj:[1.6,1.6],mx:.9,my:.3,ab:1,sm:1},bI:{r:1,ha:-.9},po:{x:112,y:86,a:-46*GR},vi:1},
 AT4={pe:[110,190],ve:[120,164],pc:[132,138],lo:[126,108],cz:{x:172,y:138,a:.2,yw:.4,par:[.1,.1],cj:[2,2],mx:.8,my:.5,ab:1.05,sm:1.1},bI:{r:1,ha:-.4},po:{x:126,y:88,a:-14*GR,l:118},bD:{r:1},vi:-.6},
 AT5={pe:[108,188],ve:[114,162],pc:[122,134],lo:[112,104],cz:{x:160,y:122,a:.1,par:[.3,.3],cj:[.6,.6],mx:.8,ab:.2,sm:1},bI:{r:1,ha:-.8},po:{x:112,y:112,a:-82*GR},vi:.4},
 LATS=[[-6,14,-22,30,-14,54,4,70,22,78],[-30,-10,-52,6,-64,30,-60,54,-44,66],[20,-22,58,-24,92,-6,112,26,118,52],[26,-6,40,20,34,60,16,92,-8,122],[24,0,38,24,34,62,18,96,-6,122],[16,8,24,36,20,72,4,100,-14,112],[6,16,8,40,0,66,-10,84,-14,96],[0,18,0,38,-4,56,-8,70,-10,80]];
latigo=function(L,E,J){var P=J.P,l=E.po.l,t=P(l*.84,20),t0=P(l*.84,-20),t1=P(l,0),z=E.lat,k;[[t0,.82,6,PLA],[t1,.92,-4,PLA],[t,1,0,COB]].forEach(function(q,i){var p=[q[0][0],q[0][1],2.4];for(k=0;k<z.length;k+=2)p.push(cl(q[0][0]+z[k]*q[1]+q[2]*sin(k),6,257),cl(q[0][1]+z[k+1]*q[1],6,222),mz(2.4,1.3,k/8));cable(L,p,null,q[3],{D:6});var n=p.length;if(i===2)rayoN(L,[p[n-6],p[n-5],p[n-3],p[n-2]],2.2,fl(E.w*2),{am:4})})};
/* ═════════ REGISTRO ═════════ */
function suelo(L){for(var i=227*L.w;i<L.r.length;i++){L.r[i]=undefined;L.k[i]=0}}
function fin(L){suelo(L);return L.junta([LUZ,ELE,FIL,BOC,TINTA,PLA],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12};for(var k in NFR)if(D[k])r[k]=NFR[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.apagon={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[156,112],nf:NF(D1),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}}
]};
})();
