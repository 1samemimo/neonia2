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
function mechon(L,x,y,a,l,r,R,t,o){o=o||{};var cu=(o.cu||0)*1.5,c=cos(a),s=sin(a),tx=x+c*l-s*cu;if(tx<11&&c<-.1)l=cl((x-11-s*cu)/-c,5,l);if(tx>251&&c>.1)l=cl((251-x+s*cu)/c,5,l);var se=o.se||rd(r*10+t),K=[[1,(hh(se,1,1)-.5)*.5,.0,.98],[.72+hh(se,2,1)*.12,-.95,-.5,.72],[.6+hh(se,3,1)*.16,.98,.5,.72]],U=new Map(),w=L.w,h=L.h,me=0,q0=0;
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
function quiebre(p,w,se,am){var q=[],n=p.length/2,i,j;for(i=0;i<n-1;i++){var x0=p[i*2],y0=p[i*2+1],x1=p[i*2+2],y1=p[i*2+3],d=N2(x1-x0,y1-y0),l=Math.hypot(x1-x0,y1-y0),m=mx(2,rd(l/mx(5,w*4.2)));for(j=0;j<m;j++){var u=(j+(j?(hh(j+i*7,se,8)-.5)*.5:0))/m,k=!i&&!j?0:(j%2?1:-1)*(.45+hh(i*9+j,se,4)*.75)*am;q.push(x0+(x1-x0)*u-d[1]*k,y0+(y1-y0)*u+d[0]*k)}}q.push(p[n*2-2],p[n*2-1]);for(i=0;i<q.length;i+=2){q[i]=cl(q[i],6+w,257-w);q[i+1]=cl(q[i+1],6+w,223)}return q}
function rayoN(L,p,w,se,o){o=o||{};var R=o.R||ELE,q=quiebre(p,w,se,o.am==null?w*1.5:o.am),n=q.length/2,g=++L.n,fx=o.fx?1:0;
 function capa(k,t){var z=[];for(var i=0;i<n;i++){var u=i/(n-1);z.push(q[i*2],q[i*2+1],mx(.45,w*k*(o.pu?mz(1,.2,u):1)*(o.pi?mn(1,.3+u*2):1)))}L.tubo(z,R,t,{D:1,g:g,li:fx?-1:(k>.9?0:-1),fx:fx,sb:o.sb})}
 capa(1,o.t||2);if(w>1.1)capa(.62,3);if(w>1.9)capa(.32,4);else if(!fx||w>.8)L.ln(q,R,4,{g2:g,fx:fx});return q}
/* mancha de oscuridad en el piso, con lenguas */
function charcoS(L,x,y,rx,w,R,o){o=o||{};R=R||SOM;var p=[],n=26,i;for(i=0;i<n;i++){var a=i/n*TAU,k=1+.07*sin(i*2.4+w)+.05*sin(i*4.1-w);p.push(cl(x+cos(a)*rx*k,8,254),mn(226.5,y+sin(a)*rx*.075*k+(sin(a)<0?-1:0)))}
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
function hatillo(L,P,l,sw,w,on){var a=P(l*.74,2),x=mx(31,a[0]-4+sw*.5),y=a[1]+38,i;
 cable(L,[a[0],a[1],1.4,mz(a[0],x,.4)-3,mz(a[1],y,.5),1.4,x,y-13,1.4],null,PLA,{});
 [[-13,-4,6],[11,-7,5.6],[-3,-11,6],[-8,10,6.4],[10,9,6.6],[1,1,7.4]].forEach(function(q,k){var g=hh(k,3,1)*6-3;foco(L,x+q[0]+sw*.12*k,y+q[1],q[2],PI*.5+g*.35,on&&k===5?on:0,{gi:k})});
 [[-20,-6,-6,-19,14,-16,20,0,6,3,-9,-2],[-19,2,-13,18,6,21,19,8,5,-3,-10,4]].forEach(function(q){L.tubo(tr3(q.map(function(v,i){return v+(i%2?y:x)}),1.3).concat([q[0]+x,q[1]+y,1.3]),PLA,function(X,Y,A){return A.nx+A.ny<-.3?3:1},{li:-1,D:6})})}
var TEN={o:[PLA,0],r:[COB,2],R:[COB,3],w:[HIE,5],g:[HIE,3],l:[HIE,4]};
function tenis(L,x,y,sw){[[-5,17,0],[5,21,1]].forEach(function(q,i){var X=cl(x+q[0]+sw*(1+i*.4),i?17:9,252),Y=y+q[1];L.ln([x,y,x+q[0]*.6+sw*.5,y+q[1]*.6,X,Y],HIE,4,{sp:1});L.mapa(X-4,Y,['..oooo...','.orRRo...','.orrRwoo.','.orrrwRRo','orrrrrrRo','owwwwwwgo','.ooooooo.'],TEN,{es:i})})}
var TOR={o:[PLA,0],a:[HIE,2],b:[HIE,3],c:[HIE,4],p:[COB,3],k:[PLA,0],y:[COB,4]};
function tortolita(L,x,y,m,es){L.mapa(x-6,y-9,[['...ooo.....','..ocbbo....','.yockbo....','..obbbooo..','..opbbbaao.','..oppbaaaoo','...oppaaao.','....oooo...'],['...........','...ooo.....','..obbbo....','.yokkbooo..','..obbbbaao.','..oppbaaaoo','...oppaaao.','....oooo...'],['o..ooo...o.','ao.ocbo.oa.','aaoykbooaa.','.oaabbbaao.','..opbbbao..','...oppo....','....oo.....','...........']][m||0],TOR,{es:es})}
/* ═════════ LA CARA DE LA FASE 1 ═════════ dos focos por ojos, párpados de sombra, muelas de fusible */
function ojoF(L,x,y,r,z,i,R){var en=z.enc==null?1:z.enc,p=z.par[i],an=(z.cj?z.cj[i]:0),lx=x+(z.mx||0)*r*.36,ly=y+(z.my||0)*r*.3,s=i?1:-1;R=R||LUZ;
 L.ell(x,y,r+3,r+2.8,HIE,function(X,Y,A){var v=-.55*A.nx-.7*A.ny;return v>.4?4:v>-.2?3:2},{li:0});L.ell(x,y,r+.9,r+.9,PLA,0,{});
 var g=L.ell(x,y,r,r,en>.12?R:HIE,function(X,Y){var d=Math.hypot(X-lx,Y-ly)/r,v=(-(X-x)*.6-(Y-y)*.7)/r;if(en>.7)return d<.66?4:d<1.02?3:2;if(en>.3)return d<.6?3:2;if(en>.12)return d<.5?2:1;return v>.4?3:v>-.2?2:1},{li:-1}),k=r/9;
 if(en>.12){var t=en>.3?0:0,q=[lx-3.2*k,ly+6*k,lx-3.4*k,ly-1*k,lx-1.6*k,ly-4.6*k,lx,ly-1.4*k,lx+1.6*k,ly-4.6*k,lx+3.4*k,ly-1*k,lx+3.2*k,ly+6*k];L.ln(q,R,t,{en:g,g:r>7?2:1,gx:1});L.ell(lx,ly+.4*k,1.9*k,2.5*k,R,0,{en:g});L.ell(x-r*.42,y-r*.46,1.5*k,1.7*k,R,5,{en:g})}
 else L.ln([lx-3*k,ly+6*k,lx-3*k,ly-2*k,lx+3*k,ly-2*k,lx+3*k,ly+6*k],HIE,0,{en:g});
 if(p>.02){var ya=y-r-1+p*(r*2+2);L.f(function(X,Y){var u=(X-x)/(r+1),d=Math.hypot(X-x,Y-y);return d<=r+1&&Y<=ya+u*s*-an*r*.32+(1-u*u)*(p>.8?1.6:-1)},[x-r-2,y-r-2,x+r+2,y+r+2],z.RL||SOM,function(X,Y){var u=(X-x)/(r+1);return Y>ya+u*s*-an*r*.32+(1-u*u)*(p>.8?1.6:-1)-1.5?1:u<.1?4:3},{li:0})}
 if(z.ri){L.f(function(X,Y){var u=(X-x)/(r+1),d=Math.hypot(X-x,Y-y);return d<=r+1&&Y>=y+r-z.ri*r*.8+u*u*2},[x-r-2,y-r-2,x+r+2,y+r+2],z.RL||SOM,3,{li:0})}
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
 pe:[104+b*.6,184+b*.8],ve:[107+b,158+b*1.9],pc:[112+b*1.5,130+b*2.7],lo:[100+c*1.8,100+c*3.4],
 cz:{x:151+c*1.8,y:112+c*3,a:.04+d*.035,k:1.1,yw:.25,par:[.34,.4],cj:[.5,.5],mx:.9,my:.1,ab:0,sm:.8,enc:1,al:0},
 bI:{a:[0,0],l:[46,42],r:1,ha:-.5,h:PUNO,hk:1.12},bD:{l:[55,54],r:1,f:[204,132],ha:-1.35,h:ROS(0),hk:1.12,w:1,p:0},
 po:{x:94+b,y:140+b*2,a:-118*GR+c*.022,l:138,sw:c*5},fa:{x:240,y:222,a:.0,h:128,on:1,gi:0,sale:3},
 pI:{k:[44,164],f:[40,221]},pD:{k:[163,176],f:[158,222]},la:.7+.3*sin(w*2),osc:0,vi:b,tr:[0,0,0],pa:0,no:0,sx:112,srx:106}}
/* mano que desenrosca: las yemas dan la vuelta al vidrio */
function ROS(t){var o=[],i;for(i=0;i<4;i++){var th=-1.15+i*.74+t;o.push(19,sin(th)*13,28+cos(th)*2,sin(th)*10.5)}o.push(11,-14,22,-13);return o}
/* el poste nunca se sale del cuadro: si no cabe, se ve más en escorzo */
function cabe(po){for(var k=0;k<60;k++){var P=geoPoste(po),l=po.l,ok=1;[P(l+3,0),P(l*.965+10,17),P(l*.965+10,-17),P(l*.84+10,24),P(l*.84+10,-24)].forEach(function(q){if(q[0]<8||q[0]>255||q[1]<8)ok=0});if(ok)return;po.l-=1.5}}
function jun1(E){cabe(E.po);var J={E:E,pc:E.pc},F=geoFarol(E.fa),P=geoPoste(E.po);J.F=F;J.P=P;J.hI=ma(E.pc,[-42,-20]);J.hD=ma(E.pc,[46,-8]);J.cz=E.cz;
 J.mI=E.bI.f&&E.bI.w?[mz(P(0,0)[0],E.bI.f[0],E.bI.w),mz(P(0,0)[1],E.bI.f[1],E.bI.w)]:P(0,0);
 var u=E.bD.p,q=F.P(-2,-F.h*(E.bD.hg||.46)),r=E.bD.w,a=ma(F.foco,[-5,31]);J.mD=[mz(E.bD.f[0],mz(a[0],q[0],u),r),mz(E.bD.f[1],mz(a[1],q[1],u),r)];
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
 if(E.fz&&!E.noFar){farolB(L,E.fa);if(!E.fa.sin)foco(L,J.F.foco[0],J.F.foco[1],9.4,PI/2+E.fa.a,E.fa.on,{gi:E.fa.gi});farolC(L,E.fa)}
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
 [[.93,-.45,2],[.8,-.12,1],[.7,-.62,2],[.99,.1,1],[.57,-.3,1],[.24,.35,1]].forEach(function(t,i){var q=enTubo(T,T.L*t[0],t[1]),on=md(i*2+fl(E.w*1.9),7)<5,X=fl(q[0]),Y=fl(q[1]);L.pts([X,Y,X-1,Y,X+1,Y,X,Y-1,X,Y+1],SOMN,on?1:0,{on:1});if(on&&t[2]>1)L.pts([X-2,Y,X+2,Y,X,Y-2,X,Y+2],SOMN,0,{on:1});if(on)L.pt(X,Y,SOMN,2,{on:1})});
 /* cables que le entran al pecho */
 cable(L,[c[0]+6,c[1]-18,1.6,c[0]-6,c[1]-34,1.6,c[0]-26,c[1]-28,1.6,c[0]-38,c[1]-12,1.6],null,PLA,{});cable(L,[c[0]+26,c[1]-18,1.6,c[0]+34,c[1]-26,1.6,c[0]+44,c[1]-14,1.6],null,PLA,{});
 if(!E.fz&&!E.noFar)farolB(L,E.fa);
 brazoS(L,J.hD,J.eD,J.mD,{b:-.05,es:-1,vi:vi,so:[2,4,1],k:.98});
 var bD=E.bD,ros=bD.w>.6&&bD.p<.4&&!E.noFar;
 if(ros){manoC(L,J.mD[0],J.mD[1],bD.ha,bD.h,{k:bD.hk,d:[4]});if(!E.fa.sin)foco(L,J.F.foco[0],J.F.foco[1],9.4,PI/2+E.fa.a,E.fa.on,{gi:E.fa.gi});farolC(L,E.fa);manoC(L,J.mD[0],J.mD[1],bD.ha,bD.h,{k:bD.hk,d:[3,2,1,0],pa:2});}
 else{if(!E.fz&&!E.noFar){if(!E.fa.sin)foco(L,J.F.foco[0],J.F.foco[1],9.4,PI/2+E.fa.a,E.fa.on,{gi:E.fa.gi});farolC(L,E.fa)}manoC(L,J.mD[0],J.mD[1],bD.ha,bD.h,{k:bD.hk,es:bD.es||1})}
 if(E.enmano)foco(L,J.mD[0]+E.enmano[0],J.mD[1]+E.enmano[1],9.4,E.enmano[2],E.enmano[3],{gi:0});
 /* poste al hombro con su hatillo */
 var P=J.P,sw=E.po.sw+cl((h2.P(100,0)[0]-P(100,0)[0])*.6,-16,16);
 if(!E.wh)hatillo(L,P,E.po.l,sw,w,.2+.2*(sin(w*3)>.6?1:0));
 posteB(L,E.po);var t=P(E.po.l*.84-1,-23),t2=P(E.po.l*.84+4,20);tenis(L,t[0],t[1],sw*.8);
 if(!E.ave)E.ave=[0,0,0];var av=P(E.po.l*.84+9,9);if(E.ave[0]>=0)tortolita(L,av[0]+E.ave[1],av[1]-1+E.ave[2],E.ave[0],E.ave[3]);
 cable(L,[t2[0],t2[1],1.2,mz(t2[0],E.lo[0]+8,.5)+sw*.3,mz(t2[1],E.lo[1]-26,.5)+11,1.2,E.lo[0]+8,E.lo[1]-26,1.2],null,PLA,{});
 piernaS(L,ma(E.pe,[-20,-4]),E.pI.k,E.pI.f,-1,{b:.06,vi:vi,so:[3,3,1],at:PI*.56});
 [[-2,-20,118,34,14],[14,-14,96,30,12]].forEach(function(t,i){mechon(L,E.pe[0]+t[0],E.pe[1]+t[1],t[2]*GR+vi*.04,t[3],t[4],SOM,2,{cu:-4+vh*.4,se:i+70})});
 /* hombro y brazo del poste */
 [[-5,-18,-172,32,13,2],[6,-22,-130,30,12,3]].forEach(function(t){mechon(L,J.hI[0]+t[0],J.hI[1]+t[1]+14,t[2]*GR+vi*.05,t[3],t[4],SOM,t[5],{cu:-7+vh*.5})});
 brazoS(L,J.hI,J.eI,J.mI,{b:.1,es:1,vi:vi,so:[3,4,1],k:1.05});
 manoC(L,J.mI[0]-6,J.mI[1]+6,E.bI.ha,E.bI.h,{k:E.bI.hk,es:E.bI.es||1,so:[2,2,1]});
 cabeza1(L,E.cz,{vx:cl((h1.cz.x-J.cz.x)*1.2,-14,14),vy:cl((h1.cz.y-J.cz.y),-9,9)});
 if(E.wh)latigo(L,E,J)}
function latigo(L,E,J){}
function oscurece(L,k){if(!k)return;var i,n=L.r.length,FJ=[LUZ,ELE,FIL];for(i=0;i<n;i++){if(!L.r[i]||L.k[i]&1||FJ.indexOf(L.r[i])>=0)continue;L.t[i]=mx(0,L.t[i]-k)}}
var TIB=["#4a1b2a","#8a3a30","#c86a34","#f0a34a","#ffd488"],FIL=["#3a0a10","#9a2410","#ff6a1e","#ffc24a","#fff6c8"];
/* contraluz: luna morada a la izquierda; del lado del farol, ámbar mientras el foco esté vivo */
function orillas1(L,E,J){neonO(L,{R:SOMN,lado:-1,u:.42,mi:5,se:3,no:[LUZ,COB,PLA,HIE,VID,MAD]});var on=E.fz||E.noFar&&E.solo?0:E.fa.on,f=J.F.foco;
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
/* ── latigazo: se mete el farol bajo el brazo; el poste es el mango y los cables el látigo ── */
D1.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[2,AT1,"o"],[2.5,AT1],[3.2,AT2,"i"],[4.1,AT3,"l"],[5,AT4,"o"],[6.8,AT4],[9,AT5,"io"],[11.7,{},"io"]],f);E.w=f*.5;E.wh=f>1.4&&f<9.4;var u=mx(0,f-2),k=fl(u);E.lat=mezcla(LATS[mn(7,k)],LATS[mn(7,k+1)],u-k);E.fz=f>1.4&&f<9.4;E.ave=f<1||f>10?[0,0,0,0]:[-1,0,0,0];E.cz.car=f>1&&f<7?function(q){return q>.5}:null;
 E.sobre=function(L,E,J){if(f<9){var X=[60,58,54,48,44,40,36,30,24][f],Y=[24,18,14,12,12,14,16,14,12][f];if(f>0)tortolita(L,mx(12,X-f*2),Y+4,2,0)}if(f===3)barrido(L,[26,66,1.4,60,22,8,120,12,11,170,20,6],ELE);if(f===4)barrido(L,[70,22,1.4,160,17,9,226,48,13,250,100,9],ELE);if(f===5){rafaga(L,236,212,13,14,42,3,ELE,3,-3.2,.1);destello(L,236,214,20,13,8,2,ELE);aroPiso(L,214,221,40,ELE,2,3,2)}if(f===6){rafaga(L,234,212,9,24,48,5,ELE,2,-3.1,0);aroPiso(L,204,221,54,ELE,2,3,1.6)}};
 E.antes=function(L){if(f>4&&f<9)grietas(L,226,221,7,34,4)};return E};
var FB={ha:.5,p:1,hg:.24,h:PUNO},AT1={pe:[98,188],ve:[96,162],pc:[98,134],lo:[84,106],cz:{x:132,y:116,a:-.2,yw:.1,par:[0,0],cj:[-.8,-.8],mx:.9,my:-.3,ab:.35,sm:1},bI:{r:1,ha:-1.4},po:{x:92,y:118,a:-133*GR,sw:-6,l:92},bD:{ha:-.3,p:1,hg:.3,h:PUNO},fa:{x:218,y:210,a:-.62},pI:{k:[36,170]},pD:{k:[158,170]},vi:-1},
 AT2={pe:[100,188],ve:[102,160],pc:[108,130],lo:[98,100],cz:{x:146,y:114,a:-.1,par:[0,0],cj:[.6,.6],mx:.9,my:0,ab:.8,sm:1},bI:{r:1,ha:-1.6},po:{x:94,y:98,a:-98*GR,l:84},bD:FB,fa:{x:208,y:202,a:-.95},vi:.6},
 AT3={pe:[106,186],ve:[114,160],pc:[124,132],lo:[116,102],cz:{x:166,y:124,a:.12,par:[0,0],cj:[1.6,1.6],mx:.9,my:.3,ab:1,sm:1},bI:{r:1,ha:-.9},po:{x:114,y:92,a:-46*GR,l:94},bD:FB,fa:{x:204,y:200,a:-1.08},pD:{k:[172,172],f:[170,216]},pI:{k:[50,168]},vi:1},
 AT4={pe:[110,190],ve:[120,164],pc:[132,138],lo:[126,108],cz:{x:172,y:138,a:.2,yw:.4,par:[.1,.1],cj:[2,2],mx:.8,my:.5,ab:1.05,sm:1.1},bI:{r:1,ha:-.4},po:{x:126,y:90,a:-15*GR,l:116},bD:FB,fa:{x:202,y:202,a:-1.12},pD:{k:[186,180],f:[180,222]},pI:{k:[56,176],f:[34,221]},vi:-.6},
 AT5={pe:[108,188],ve:[114,162],pc:[122,134],lo:[112,104],cz:{x:160,y:122,a:.1,par:[.3,.3],cj:[.6,.6],mx:.8,ab:.2,sm:1},bI:{r:1,ha:-.8},po:{x:104,y:122,a:-108*GR,l:112},bD:{ha:-.1,p:.9,hg:.34,h:PUNO},fa:{x:220,y:212,a:-.6},vi:.4},
 LATS=[[-6,14,-22,30,-14,54,4,70,22,78],[-30,-10,-52,6,-64,30,-60,54,-44,66],[20,-22,58,-24,92,-6,112,26,118,52],[26,-6,40,20,34,60,16,92,-8,122],[24,0,38,24,34,62,18,96,-6,122],[16,8,20,34,18,62,12,88,4,108],[-2,8,-8,28,-18,48,-28,60,-34,72],[-4,14,-8,32,-16,48,-22,58,-26,66]];
latigo=function(L,E,J){var P=J.P,l=E.po.l,t=P(l*.84,20),t0=P(l*.84,-20),t1=P(l,0),z=E.lat,k;[[t0,.82,6,PLA],[t1,.92,-4,PLA],[t,1,0,COB]].forEach(function(q,i){var p=[q[0][0],q[0][1],2.4];for(k=0;k<z.length;k+=2)p.push(cl(q[0][0]+z[k]*q[1]+q[2]*sin(k),8,252),cl(q[0][1]+z[k+1]*q[1],10,220),mz(2.4,1.3,k/8));cable(L,p,null,q[3],{D:6});var n=p.length;if(i===2)rayoN(L,[p[n-6],p[n-5],p[n-3],p[n-2]],2.2,fl(E.w*2),{am:4})})};

function pasoF(u,x0,x1,h){u=md(u,1);if(u<.58)return[mz(x1,x0,u/.58),222];var t=(u-.58)/.42;t=t*t*(3-2*t);return[mz(x0,x1,t),222-sin(PI*(u-.58)/.42)*h]}
function recolor(L,a,b,d,mi){for(var i=0;i<L.r.length;i++)if(L.r[i]===a&&!(L.k[i]&1)&&L.t[i]>=(mi||0)){L.r[i]=b;L.t[i]=cl(L.t[i]+(d||0),0,b.length-1)}}
/* ── camina de puntitas, con el farol de bastón ── */
D1.run=function(f,n,E,w){var u=f/12,a=pasoF(u+.5,34,70,20),b=pasoF(u,134,182,18),s=pasoF(u+.52,204,234,16),re=ab(sin(w)),ba=sin(w);
 E.pI={f:a,k:[a[0]+7,a[1]-57]};E.pD={f:b,k:[b[0]+7,b[1]-48]};var y=-7*re+3;E.pe=[106+ba*2,182+y];E.ve=[112+ba*2,156+y*1.1];E.pc=[122+ba*3,128+y*1.2];E.lo=[110+ba*3,97+y*1.2];
 E.cz.x=164+ba*2.5;E.cz.y=111+y*1.3+sin(w*2-1)*1.5;E.cz.a=.08+ba*.05;E.cz.mx=.7;E.cz.my=.3;E.cz.par=[.34,.34];E.cz.sm=1.1;E.cz.cj=[.9,.9];E.po={x:102+ba*2,y:134+y,a:-117*GR+ba*.05,l:134,sw:-ba*7};
 E.fa={x:s[0],y:s[1],a:-.05+(s[0]-219)*.004,h:128,on:md(fl(f),6)===4?.35:1,gi:0,sale:0};E.bD.p=1;E.bD.h=PUNO;E.bD.ha=-.25;E.bD.hg=.5;E.vi=-ba*1.4;E.srx=110;E.ave=[md(fl(f),6)<3?0:1,0,re>.8?-2:0,0];return E};
/* ── carga: jala el poste hacia atrás y los cables se encienden ── */
D1.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.6,AT1,"o"],[4,mezcla(AT1,{},.0)],[8,AT1]],f);E.w=f*.8;E.wh=f>1.4;E.fz=f>1.4;E.lat=LATS[0].slice();E.ave=f<1?[1,0,0,0]:[-1,0,0,0];E.la=[.5,.7,.9,1,.6,1,.6,1][f];var c=f>3?f-4:0;
 if(f>2){var t=tiembla(f,1.4);E.cz.x+=t[0];E.cz.y+=t[1];E.po.x+=t[1];E.lat=E.lat.map(function(v,i){return v+(i%2?2:-3)*sin(c/4*TAU+i)});E.cz.ab=.5+.12*(f%2);E.cz.enc=f%2?1:.8}
 E.cz.car=f>1?function(q){return q<(f>3?1.1:(f-1)/3)&&md(fl(q*6)+f,3)<2}:null;
 E.sobre=function(L,E,J){if(f<2)return;var l=E.po.l,a=J.P(l*.84+9,-22),b=J.P(l*.84+9,20),d=J.P(l+4,-14);if(f<4)tortolita(L,a[0]+20-f*4,a[1]-14,2,0);rayoN(L,[a[0],a[1],b[0],b[1]],2,f,{am:5});if(f%2)rayoN(L,[d[0],d[1],a[0],a[1]],1.6,f+3,{am:4});var p=J.P(0,0);if(f>3){var r=[30,24,18,12][c];rafaga(L,p[0]-4,p[1],9,r,r+9,f,ELE,2)}};return E};
/* ── azota el piso con todo y banqueta ── */
var AB1={pe:[104,178],ve:[110,148],pc:[116,116],lo:[104,86],cz:{x:150,y:96,a:-.16,yw:.2,par:[0,0],cj:[-1,-1],mx:.8,my:.8,ab:.7,sm:1},bI:{r:1},po:{x:84,y:126,a:-128*GR,l:118,sw:10},bD:{ha:-1.1,p:1,hg:.34,h:PUNO},fa:{x:226,y:160,a:-.1},pI:{k:[46,154]},pD:{k:[166,164]},vi:1},
 AB2={pe:[112,196],ve:[120,172],pc:[130,146],lo:[122,116],cz:{x:172,y:144,a:.22,yw:.4,par:[.6,.6],cj:[2.2,2.2],mx:.6,my:.7,ab:.9,sm:1.2},bI:{r:1},po:{x:104,y:150,a:-112*GR,l:134,sw:-14},bD:{ha:-.2,p:1,hg:.4,h:PUNO},fa:{x:226,y:222,a:.05},pI:{k:[36,176]},pD:{k:[176,186]},vi:-1.4};
D1.atb=function(f,n,E,w){E=anima(E,[[-1,{}],[2,AB1,"o"],[2.9,AB1],[4,entre(E,AB1,AB2,.55),"i"],[5,AB2,"i"],[7,AB2],[9.4,entre(E,{},AB2,.35)],[11.7,{},"io"]],f);E.w=f*.5;E.fa.on=f<5?1:[0,1,0,.35,1,1,1][f-5];E.cz.enc=f===5?.35:1;E.ave=f<2||f>10?[0,0,0,0]:[2,0,-6-md(f,3)*3,0];E.la=f>3&&f<8?1:E.la;if(f===5||f===6){E.cz.x+=f===5?2:-1;E.lo[1]+=f===5?2:0}
 E.antes=function(L){if(f>4&&f<10)grietas(L,214,221,9,46,2)};
 E.sobre=function(L,E,J){if(f===4)barrido(L,[214,60,1.4,236,96,7,238,150,10,230,196,7],ELE);if(f===5){destello(L,226,214,30,13,9,3,ELE);aroPiso(L,206,220,44,ELE,3,3,2.4);polvo(L,[236,218,5,250,214,4],3,POLN)}
  if(f>4&&f<9){var k=f-5,x0=[206,176,146,112][k],x1=[176,140,96,60][k];rayoN(L,[x0,219,x1,221],[3.4,3,2.6,1.8][k],f,{am:6});rayoN(L,[x1+4,220,mx(10,x1-34),222],[2.4,2,1.6,1.2][k],f+4,{am:5});if(k<3){rayoN(L,[236,218,256,mz(206,190,k/2)],2.4-k*.5,f+9,{am:5});rafaga(L,x1,216,6,8,22,f,ELE,3,-2.8,-.4)}if(k)aroPiso(L,150,220,60+k*14,ELE,1,f,1.4)}};return E};
var POLN=["#1a1430","#352b58","#5c4f8a","#8f84ba","#bfb8dc"];
/* ── se traga la luz: del foco a la boca, se apaga entero y truena ── */
var ES1={cz:{x:158,y:114,a:.14,yw:.3,par:[0,0],cj:[-1.2,-1.2],mx:.9,my:.6,ab:1.1,sm:.8,al:.8},bD:{w:1,p:0,ha:-2,f:[186,146]},fa:{sale:12},pc:[116,128]},
 ES2={pe:[104,190],ve:[108,166],pc:[112,138],lo:[100,110],cz:{x:148,y:120,a:-.12,yw:.1,par:[1,1],cj:[1.6,1.6],ab:0,sm:.3,k:1.12},bD:{w:0,f:[166,154],ha:-2.3,h:PUNO},vi:-.6},
 ES3={pe:[106,182],ve:[112,150],pc:[118,118],lo:[106,86],cz:{x:154,y:92,a:-.26,yw:.2,par:[0,0],cj:[1.4,1.4],mx:0,my:-.6,ab:1.2,sm:1.2},bI:{r:1},po:{x:66,y:112,a:-124*GR,l:104},bD:{w:0,f:[214,96],ha:-.9,h:ABRE,r:1},vi:1.4};
D1.esp=function(f,n,E,w){E=anima(E,[[-1,{}],[1.2,ES1,"o"],[1.6,ES1],[3,ES2,"i"],[3.4,ES2],[4,ES3,"o"],[8,ES3],[9.5,entre(E,{},ES2,.4)],[11.7,{},"io"]],f);E.w=f*.6;E.osc=[0,0,1,2,0,1,0,1,0,1,0,0][f];E.fa.sin=f>1&&f<10;E.fa.on=f<1?1:f>9?1:0;E.ave=f>3&&f<9?[2,-8,-5,0]:[f>2?1:0,0,0,0];
 if(f===1)E.enmano=[-10,-26,-1.9,1];E.cz.enc=[1,1,.3,.12,1,1,1,1,1,.3,1,1][f];E.la=[.8,.9,1,1,1,1,1,1,1,.3,.5,.7][f];if(f>3&&f<9){var t=tiembla(f,1.6);E.cz.x+=t[0];E.cz.y+=t[1];E.cz.RO=ELE;E.cz.car=function(){return 1};E.po.sw=t[0]*6;E.vi=1.4*(f%2?1:-1)}
 E.antes=function(L){if(f>3&&f<9){var q=[0,2,4,1,3][f-4];rafaga(L,122,126,13,86+q*3,122+q*4,q+1,ELE,f===4||f===7?2:1)}};
 E.sobre=function(L,E,J){if(f===0||f===1)rafaga(L,J.F.foco[0]-8,J.F.foco[1]+8,8,f?18:26,f?26:38,f,LUZ,3);
  if(f===4||f===7){recolor(L,SOM,ELE,-1,2)}if(f>3&&f<9){var c=[126,124],i,q=f-4;for(i=0;i<5;i++){var a=-2.7+i*.62+(hh(q,i,2)-.5)*.5+(i===4?.9:0),r=92+hh(q,i,5)*26,x=cl(c[0]+cos(a)*r*1.15,8,256),y=cl(c[1]+sin(a)*r,8,216);if(md(i+q,5)<3)rayoN(L,[c[0]+cos(a)*50,c[1]+sin(a)*46,x,y],3.2,q*3+i,{am:8,pu:1})}}
  if(f>8){var m=[J.cz.x+8,J.cz.y+22];polvo(L,[m[0]+10,m[1]-(f-9)*6,2+f*.2,m[0]+20+(f-9)*4,m[1]-10-(f-9)*8,5-(f-9)*1.2],f,POLN)}};return E};
/* ── parpadea como lámpara vieja ── */
D1.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9),en=[.9,.9,.2,.9,.4,.4,.1,.4,.9,.9][md(fl(f+.01),10)];E.pe=[104,194];E.ve=[110,174+b];E.pc=[120,150+b*2];E.lo=[104,122+b*2.4];E.cz.x=160+c;E.cz.y=146+b*2.6;E.cz.a=.24+c*.03;E.cz.par=[.5+.08*b,.62+.08*b];E.cz.cj=[-1.6,-1.6];E.cz.my=.7;E.cz.mx=.3;E.cz.ab=.36+.22*b;E.cz.sm=-.7;E.cz.enc=en;E.la=.15+.3*en;
 E.po={x:84,y:166+b,a:-142*GR,l:86,sw:c*2};E.bI.ha=.2;E.bI.r=1;E.pI.k=[40,176];E.pD={k:[178,184],f:[172,222]};E.fa={x:230,y:222,a:.02+c*.008,h:128,on:mx(0,en-.2),gi:0,sale:0};E.bD.p=1;E.bD.hg=.5+b*.01;E.bD.h=PUNO;E.bD.ha=-.5;E.vi=c*.6;E.ave=[1,0,0,0];E.srx=112;E.sx=116;
 E.sobre=function(L,E,J){var u=md(f/5,1),x=J.cz.x+16+u*10,y=J.cz.y+26+u*8;polvo(L,[x,y,1.4+u*2.6,x+6,y-2,1+u*2],2,POLN)};return E};
D1.hit=function(f,n,E,w){E=anima(E,[[-1,{}],[0,HI1,"o"],[1.2,HI1],[3.8,{},"io"]],f);E.w=f*.8;E.cz.enc=f<2?[.35,1][f]:1;E.la=f<2?.2:.8;E.ave=[2,-4*f,-6*f-4,0];E.sobre=function(L,E,J){if(f<2){rafaga(L,J.cz.x+30,J.cz.y-8,9,f?16:8,f?32:22,2,ELE,4);rayoN(L,[J.cz.x-20,J.cz.y-28,J.cz.x+16,J.cz.y-30],2,f,{am:6})}};return E};
var HI1={pe:[98,186],ve:[96,160],pc:[94,132],lo:[80,104],cz:{x:128,y:108,a:-.34,yw:-.1,par:[.9,.9],ri:1,cj:[1.8,1.8],ab:.6,sm:-.8},bI:{r:1},po:{x:80,y:142,a:-124*GR,l:120,sw:12},bD:{w:.0,f:[186,112],ha:-.7,h:ABRE,r:1},fa:{a:.06},vi:1.4};
/* ── el foquito bajo la barbilla: prende, apaga, se ríe bajito ── */
var BU1={cz:{x:150,y:108,a:-.05,yw:.1,par:[.3,.3],cj:[-.4,-.4],mx:-.2,my:.3,ab:.1,sm:1.3},bD:{w:0,p:0,f:[176,174],ha:-1.7,r:-1,l:[42,38]},fa:{sin:1,a:.02},pc:[114,130]};
D1.burla=function(f,n,E,w){E=anima(E,[[-1,{}],[1.6,BU1,"o"],[10,BU1],[11.8,{},"io"]],f);E.w=f*.5;var m=f>0&&f<11,on=m&&[0,1,1,0,0,1,1,1,1,0,1,0][f]?1:0,j=f>4&&f<9?(f%2?2.4:0):0;E.fa.sin=m;E.fa.on=m?0:1;if(m)E.enmano=[1,-27,-1.57,on];E.cz.y-=j;E.lo[1]-=j*.8;E.pc[1]-=j*.5;E.cz.enc=m?(on?1:.35):1;E.cz.ab=f>4&&f<9?.62:.1;if(f>4&&f<9)E.cz.par=[.55,.55],E.cz.ri=1;E.vi=j*.5;E.ave=[f>3&&f<9?1:0,0,0,0];
 E.sobre=function(L,E,J){if(!on||!m)return;var x=J.mD[0]+1,y=J.mD[1]-27;rafaga(L,x,y,9,13,f%2?20:17,f%2,LUZ,3,-3.4,.3);L.tono(function(X,Y){return Y>J.cz.y+4&&Math.hypot(X-x,Y-y)<44},[x-50,y-60,x+50,y+4],1,{});recolorZ(L,SOM,CAL,x,y,42)};return E};
function recolorZ(L,a,b,x,y,r){for(var Y=fl(mx(0,y-r));Y<mn(L.h,y+r);Y++)for(var X=fl(mx(0,x-r));X<mn(L.w,x+r);X++){var i=Y*L.w+X;if(L.r[i]===a&&!(L.k[i]&1)&&L.t[i]>1&&Math.hypot(X-x,(Y-y)*1.1)<r){L.r[i]=b;L.t[i]=cl(L.t[i]-(Math.hypot(X-x,Y-y)<r*.55?0:1),0,4)}}}
/* ── la calle tranquila, un charco que no es de agua, dos focos… y se levanta ── */
D1.entra=function(f,n,E,w){E=anima(E,[[5,{cz:{x:138,y:100,a:-.1,par:[0,0],cj:[-1,-1],mx:0,my:.2,yw:0,sm:.4},bD:{w:0,f:[196,70],ha:-1.2,h:ABRE,r:-1},po:{a:-110*GR,l:124,sw:9},vi:1.5}],[7.4,{pe:[104,176],ve:[108,146],pc:[114,112],lo:[102,80],cz:{x:148,y:88,a:-.14,par:[0,0],cj:[.8,.8],ab:.9,sm:1.1,mx:0},bD:{w:0,f:[214,84],ha:-1,h:ABRE,r:1},po:{x:88,y:120,a:-116*GR,l:112,sw:-10},vi:-1.4},"o"],[9,{pe:[104,190],ve:[108,166],pc:[114,138],lo:[102,110],cz:{x:154,y:122,a:.1,par:[.2,.2],mx:.9,my:-.2,ab:0,sm:1},bD:{w:0,f:[206,146],ha:-1.2,h:GARR,r:1},po:{sw:10},vi:1.2},"io"],[10.4,{cz:{mx:.9,my:-.2},bD:{w:1},vi:-.6},"o"],[13,{},"io"]],f);E.w=(f-13)*.5;E.fa.on=[1,1,1,.35,1,1,.35,1,1,1,1,.2,1,1][f];E.ave=[f<9?2:1,0,f<9?-5:0,0];if(f>11)E.ave=[0,0,0,0];
 if(f<8)E.solo=function(L,E,J,H){var rx=[26,56,84,100,106,108,108,106][f],y=221;charcoS(L,120,y,rx,f);farolB(L,E.fa);foco(L,J.F.foco[0],J.F.foco[1],9.4,PI/2,E.fa.on,{gi:0});farolC(L,E.fa);
   if(f<3){if(f>0)[[140,8.4],[164,7.6]].forEach(function(q,i){var a=[0,.3,1][f];L.ell(q[0],y-2,q[1]+2,3.2*a+1.2,HIE,2,{li:0});L.ell(q[0],y-2,q[1],3*a+.4,LUZ,function(X,Y){return ab(X-q[0])<2.4?0:4},{li:-1})});return}
   var Q=lienzoM(),hy=[0,0,0,140,74,26,4,0][f],k,x,yy;E.noFar=1;cuerpo1(Q,E,J,H,E.w);var O=lienzoM();for(yy=0;yy<y;yy++)for(x=0;x<264;x++){if(yy<hy)continue;k=(yy-hy)*264+x;var z=yy*264+x;O.r[z]=Q.r[k];O.t[z]=Q.t[k];O.l[z]=Q.l[k];O.k[z]=Q.k[k]}pegaT(L,O,0,0);
   if(f<6){var r=[0,0,0,74,92,96][f];polvo(L,[120-r,y-1,4,120-r-10,y-5,3],f,POLN);polvo(L,[120+r*.8,y-1,4,120+r*.8+10,y-6,3],f+2,POLN)}};
 E.sobre=function(L,E,J){if(f===3||f===4)[-1,1].forEach(function(s){rafaga(L,120+s*50,214,6,14,34,f,SOMN,1,s<0?-2.8:-1.3,s<0?-1.8:-.3)})};return E};
/* ── se prende completo, tibio… y buenas noches ── */
var KO1={pe:[100,186],ve:[102,158],pc:[104,128],lo:[92,98],cz:{x:140,y:100,a:-.2,yw:0,par:[0,0],cj:[-1.6,-1.6],mx:0,my:-.4,ab:.5,sm:-.4,al:1},bI:{r:1},po:{x:84,y:138,sw:10,l:124},bD:{w:0,f:[190,120],ha:-1,h:ABRE,r:1},vi:1.3},
 KO2={pe:[104,186],ve:[108,160],pc:[114,132],lo:[102,102],cz:{x:150,y:110,a:.02,yw:.1,par:[.62,.62],cj:[-1.2,-1.2],ab:.5,sm:1.6,ri:0},bD:{w:0,f:[176,166],ha:-1.7,r:-1,l:[42,38]},vi:0},
 KO3={pe:[104,198],ve:[110,180],pc:[118,158],lo:[102,132],cz:{x:156,y:156,a:.2,yw:.1,par:[1,1],cj:[-1,-1],ab:0,sm:1.4},bI:{r:1,ha:.3},po:{x:80,y:172,a:-146*GR,l:80,sw:0},bD:{w:0,f:[196,192],ha:-1.2,r:1,l:[40,36]},pI:{k:[38,182]},pD:{k:[172,190],f:[166,222]},vi:0};
D1.ko=function(f,n,E,w){E=anima(E,[[-1,{}],[1.4,KO1,"o"],[2,KO1],[4,KO2,"io"],[7,KO2],[10,KO3,"io"],[12,KO3]],f);E.w=f<9?f*.4:3.6;E.fa.sin=f>2;E.fa.on=f>2?0:[1,.3,1][f];if(f>2)E.enmano=[1,-27,-1.5,[0,0,0,1,1,1,1,1,1,.35,.35,.2][f]];E.cz.enc=[.3,1,.3,1,1,1,1,1,.3,.12,0,0][f];E.la=[.2,.6,.3,1,1,1,1,1,.4,.2,.1,0][f];E.ave=[f<7?0:1,0,0,0];E.cz.ri=f>3&&f<8?1:0;if(f>7)E.osc=[1,1,1,1][f-8];E.srx=[106,106,106,100,90,90,90,90,100,110,114,114][f];
 E.sobre=function(L,E,J){if(f>3&&f<8){recolor(L,SOM,TIB,-1,2);recolor(L,SOM,TIB,-1,1);recolor(L,CAL,TIB,-1,1);rafaga(L,122,118,16,100,f%2?120:114,f%2,LUZ,2,-3.3,.2)}if(f===3)recolorZ(L,SOM,CAL,J.mD[0],J.mD[1]-27,96);if(f>8){var x=J.mD[0]+1,y=J.mD[1]-27;recolorZ(L,SOM,CAL,x,y,f>10?18:26)}};return E};
/* ═════════ FASE 2 · ALTO VOLTAJE ═════════ carnero de torre de celosía y nubarrón; entre los cuernos le trepa el arco eléctrico y la cola es una extensión con su foco */
/* nube de recorte: discos planos encimados, cada uno con su media luna de luz arriba y de sombra abajo. Nada de esferas */
function nubeC(L,B,o){o=o||{};var g=++L.n,b=o.b||0;B=B.filter(function(q){return q[2]>1.2});B.forEach(function(q){L.ell(q[0],q[1],q[2],q[2]*.92,SOM,cl(1+b,1,5),{g:g,li:0,so:o.so})});
 B.forEach(function(q){var x=q[0],y=q[1],r=q[2],ry=r*.92;function d(a,c){var u=(a-x)/r,v=(c-y)/ry;return u*u+v*v}
  L.f(function(X,Y){return d(X,Y)<=1},[x-r-1,y-ry-1,x+r+1,y+ry+1],SOM,function(X,Y){if(d(X-r*.02,Y+r*.17)>1.02)return cl(1+b,1,5);if(d(X-r*.17,Y-r*.2)>1.04&&X<x+r*.62)return cl((r>14&&d(X-r*.05,Y-r*.075)>1.03&&X<x+r*.2?4:3)+b,1,5);return cl(2+b,1,5)},{en:g})});
 /* rizo: una sola curva por dentro en los copos grandes */
 B.forEach(function(q){if(q[2]<17||b)return;var p=[],k;for(k=0;k<=6;k++){var a=.5+k*.42;p.push(q[0]+cos(a)*q[2]*(.56-k*.045),q[1]+sin(a)*q[2]*(.5-k*.04)+q[2]*.08)}L.ln(p,SOM,1,{en:g})});return g}
function base2(w){var b=sin(w),c=sin(w-.8),d=sin(w-1.7);return{w:w,ru:[56,116+c*1.8],ch:[142,107+b*2.8],arc:6,
 cz:{x:188+d*1.2,y:112+c*3,a:.14+d*.045,k:1.1,par:[.36,.36],cj:[2.2,2.2],mx:.7,my:.2,ab:.14,enc:1,hk:1,RL:HIE},
 p:[[206,204],[148,222],[82,222],[40,222]],esc:md(w/TAU*2,1),co:[[-20,-22],[-30,-56],[-12,-78],[2,-66]],foc:1,vi:b,nu:1,pat:1,la:.6+.4*sin(w*2),osc:0}}
function jun2(E){var r=E.ru,c=E.ch,d=N2(c[0]-r[0],c[1]-r[1]),n=[-d[1],d[0]];function S(u,v){var a=-4*u*(1-u)*E.arc;return[mz(r[0],c[0],u)+n[0]*(v+a),mz(r[1],c[1],u)+n[1]*(v+a)]}
 var J={E:E,S:S,cz:E.cz,ch:c,ru:r},p=E.p,q=E.pat;
 J.dF=ma(S(1.12,8),[0,0]);J.dN=S(.96,12);J.tF=S(.22,6);J.tN=S(0,12);
 function del(h,f,s){var t=[f[0]-1,f[1]-13],k=codo(h,t,46,46,s);return[h,k,t,f]}
 function tra(h,f){var hk=[f[0]-9+cl((h[0]-f[0])*.12,-7,7),f[1]-36],k=codo(h,hk,40,36,-1);return[h,k,hk,f]}
 J.P=[del(J.dF,p[0],-1),del(J.dN,p[1],-1),tra(J.tF,p[2]),tra(J.tN,p[3])];
 J.co=E.co.map(function(v){return[r[0]+v[0],r[1]+v[1]]});return J}
var NFX={};function hist2(st,f){return function(k){var g=f-k;if(st==="entra"&&g<4)g=4;return jun2(CIC[st]||g>=0?pose2(st,g):pose2("idle",md(g,12)))}}
function tor(L,a,b,r0,r1,nt,bb){torre(L,[a[0],a[1],r0,(a[0]+b[0])/2,(a[1]+b[1])/2,(r0+r1)/2,b[0],b[1],r1],{R1:HIE,R2:HIE,pf:.42,b:bb,nt:nt,nb:9,cm:99,gd:.9})}
function pezu(L,f,b,a){var M=marcoP(f[0],mn(224,f[1]),a||0,1,1);var p=M([-6,-13,7,-13,12,-1,10,1,-8,1,-9,-2]);L.poly(p,HIE,function(X,Y){var u=X-f[0],v=Y-f[1];return cl((v<-10?4:u<-3?3:u<4?2:1)+b,1,5)},{li:0});var c=M([-6,-13,7,-13]);L.tubo([c[0],c[1],2.6,c[2],c[3],2.6],COB,function(X,Y,A){return cl((A.ny<-.1?3:2)+(b<0?-1:0),1,4)},{li:0})}
function pata2(L,P,tr,b,k){var h=P[0],n=P[1],t=P[2],f=P[3],k=k||1;tor(L,h,n,10*k,8*k,3,b);if(tr){tor(L,n,t,8*k,6*k,3,b);var e=[f[0]-1,f[1]-13];tor(L,t,e,5.6*k,4.6*k,2,b);gozne(L,t[0],t[1],5.4*k,b<0?HIE:VID,{li:0})}else tor(L,n,t,7.6*k,5.4*k,3,b);gozne(L,n[0],n[1],6.6*k,b<0?HIE:VID,{li:0});if(!tr)gozne(L,t[0],t[1],4.6*k,HIE,{li:0});pezu(L,f,b,cl((t[0]-f[0]+1)*-.03,-.5,.5))}
/* arete de ganado: su letrero de peligro */
function arete(L,x,y,a){var M=marcoP(x,y,a,1,1);var p=M([0,-1,11,18,-11,18]);L.poly(p,LUZ,function(X,Y){return X<x-1?3:2},{li:0});p=M([1.6,5,-3.6,12,-.4,12,-2,17,4,10.4,.8,10.4]);L.poly(p,PLA,0,{on:1,mg:1,li:-1});L.ell(x,y-1,2.2,2.2,HIE,4,{li:0})}
function geoCab(z){var k=z.k||1,c=cos(z.a),s=sin(z.a);function P(x,y){x*=k;y*=k;return[z.x+x*c-y*s,z.y+x*s+y*c]}return{P:P,M:function(p){var r=[];for(var i=0;i<p.length;i+=2){var q=P(p[i],p[i+1]);r.push(q[0],q[1])}return r}}}
var CUN=[-5,-17,8,-10,-38,8.2,-20,-60,7.6,-38,-72,6.8,-55,-62,6,-57,-44,5.2,-46,-37,4],CUL=[13,-19,7.2,19,-40,7.4,28,-60,6.8,41,-70,5.8,51,-61,5,49,-48,4];
function cuernoP(z,C,vx,vy){var G=geoCab(z),h=z.hk==null?1:z.hk,o=[],n=C.length/3,i;for(i=0;i<n;i++){var u=i/(n-1),q=G.P(C[0]+(C[i*3]-C[0])*h,C[1]+(C[i*3+1]-C[1])*h);o.push(q[0]+vx*u*u*.5,q[1]+vy*u*u*.4,C[i*3+2]*(z.k||1)*mn(1,.4+h*.6))}/* si no caben, se cierran: nunca se cortan en la orilla */
 var X=-1e9,Y=1e9;for(i=0;i<n;i++){X=mx(X,o[i*3]+o[i*3+2]+2);Y=mn(Y,o[i*3+1]-o[i*3+2]-2)}var kx=X>257?(257-o[0])/(X-o[0]):1,ky=Y<5?(o[1]-5)/(o[1]-Y):1;for(i=1;i<n;i++){o[i*3]=o[0]+(o[i*3]-o[0])*kx;o[i*3+1]=o[1]+(o[i*3+1]-o[1])*ky}return o}
function E2N(z){return z.hk==null||z.hk>.3}
function cabeza2(L,z,o){o=o||{};var k=z.k||1,G=geoCab(z),M=G.M,P=G.P,vx=o.vx||0,vy=o.vy||0,g,g2,ab_=mx(0,z.ab||0),ja=ab_*.5,car=z.car;
 var cL=cuernoP(z,CUL,vx,vy),cN=cuernoP(z,CUN,vx,vy);if(z.hk>.06)cuerno(L,cL,8,{on:car});
 /* oreja de lámina del fondo */
 var q=M([12,-14,26,-24+vy*.3,31,-18+vy*.3,20,-8]);L.poly(q,HIE,2,{li:0});
 var e2=P(20.5,-12.5);ojoF(L,e2[0],e2[1],6.8*k,z,1,z.RO);
 /* quijada */
 function J_(p){var c=cos(ja),s=sin(ja),r=[];for(var i=0;i<p.length;i+=2){var x=p[i]+3,y=p[i+1]-13;r.push(-3+x*c-y*s,13+x*s+y*c)}return M(r)}
 if(ab_>.08){L.poly(M([0,12,34,15,34,18]).concat(J_([33,20,2,22])),BOC,0,{li:0});L.cur(J_([6,17,18,14,30,17,28,22,8,22]),BOC,2,{li:-1})}
 g=L.poly(J_([-7,13,4,17,33,18,36,23,27,30,8,29,-4,23]),HIE,function(X,Y){return 2},{li:0});L.ln(J_([4,19,32,20]),HIE,4,{en:g});L.ln(J_([8,27,26,28]),HIE,1,{en:g});
 if(ab_>.08)[10,18,26].forEach(function(u){L.poly(J_([u-2.6,19,u+2.6,19,u+2,13.6,u-2,13.6]),HIE,5,{li:0})});
 /* cráneo de lámina: planos */
 g=L.poly(M([-21,-4,-15,-18,1,-23,14,-19,28,-7,39,5,40.5,13,34,18.6,12,17,-4,20,-17,12]),HIE,3,{li:0,so:o.so||[3,5,1]});
 L.poly(M([-15,-18,1,-23,14,-19,28,-7,39,5,33,5,22,-3,9,-13,-11,-11]),HIE,4,{en:g});L.poly(M([-21,-4,-15,-18,-11,-11,-10,2,-4,20,-17,12]),HIE,2,{en:g});L.poly(M([-4,20,-8,8,8,10.4,30,12.4,40,12,34,18.6,12,17]),HIE,2,{en:g});
 L.ln(M([-14,-17,1,-22,14,-18]),HIE,5,{en:g});L.ln(M([22,-2,27,12]),HIE,1,{en:g});L.ln(M([23.4,-1,28.4,12]),HIE,4,{en:g});[[-14,6],[-9,14],[15,14],[24,14.6]].forEach(function(r){var q=P(r[0],r[1]);L.pts([q[0],q[1],q[0]+1,q[1]],HIE,4,{en:g});L.pts([q[0],q[1]+1,q[0]+1,q[1]+1],HIE,1,{en:g})});
 q=P(34.6,6.6);L.ell(q[0],q[1],3*k,2.3*k,PLA,0,{en:g});L.pt(q[0]-1,q[1]-3,HIE,5,{en:g});
 if(ab_>.08)[13,21,29].forEach(function(u,i){L.poly(M([u-2.6,15.4+i*.4,u+2.6,15.6+i*.4,u+2,21.4,u-2,21.2]),HIE,5,{li:0})});else{L.ln(M([4,17,16,16.6,34,17.6]),PLA,0,{on:1,g:2});L.poly(M([24,16.6,28.6,17,27.6,22,25,21.6]),HIE,5,{li:0})}
 var e1=P(3,-4);ojoF(L,e1[0],e1[1],8.8*k,z,0,z.RO);
 /* ceja: visera de lámina */
 var ca=(z.cj?z.cj[0]:0),bl=(z.al||0)*4;q=M([-9,-15-ca-bl,2,-15.4-bl,14.6,-11.4+ca*1.7-bl,14,-6.6+ca*1.8-bl,3,-10-bl,-8,-10-ca-bl]);L.poly(q,HIE,function(X,Y){return 3},{li:0});L.ln([q[0],q[1]+1,q[2],q[3]+1,q[4],q[5]+1],HIE,5,{on:1,mg:1});
 if(z.hk>.06){cuerno(L,cN,11,{on:car,so:[2,3,1]})}
 /* copete de nube entre los cuernos y patilla */
 if(E2N(z)){var w0=o.w||0;[[-14,9,16,9,150],[2,-22,17,8,28],[-4,-23,15,7,62]].forEach(function(t,i){var q=P(t[0],t[1]);mechon(L,q[0],q[1],(z.a||0)+t[4]*GR+sin(w0-i)*.06,t[2]*k,t[3]*k,SOM,i?3:2,{cu:(i?5:-4)+vx*.4,se:i+90})})}
 /* oreja con arete */
 q=M([-12,-8,-28,-10+vy*.4,-35,-1+vy*.8,-26,3+vy*.6,-13,1]);g2=L.poly(q,HIE,3,{li:0});L.ln([q[0],q[1]+2,q[4]+4,q[5]],HIE,1,{en:g2});q=P(-27,1+vy*.6);arete(L,q[0],q[1],cl(-vx*.05,-.6,.6)+(z.a||0)*.2);
 /* barba de cables */
 [[4,24,20,PLA],[11,26,25,COB],[18,27,18,PLA]].forEach(function(t,i){var a=J_([t[0],t[1]]);L.tubo([a[0],a[1],2.2,a[0]+vx*.4-1,a[1]+t[2]*.5,2,a[0]+vx*.9-3+i,a[1]+t[2]+vy*.4,1.5],t[3],function(X,Y,A){return A.nx+A.ny<-.2?3:t[3]===PLA?2:2},{li:0})});
 return{cN:cN,cL:cL,P:P}}
function crin(L,J,H,w,E){var z=E.cz,h=H(1.4),h2=H(2.6),dx=cl((h.cz.x-z.x),-14,14),dy=cl(h.cz.y-z.y,-12,12),d2=cl((h2.cz.x-z.x),-22,22),i,C=[PLA,COB,PLA,VID,PLA,COB,PLA,PLA],nk=J.S(1.02,-16),G=geoCab(z);if(z.hk<.1)return;
 for(i=0;i<9;i++){var u=i/8,a=G.P(-8,-14),x=mz(a[0],nk[0]-14,u),y=mz(a[1],nk[1]+4,u)-sin(u*PI)*6,l=(44+hh(i,4,1)*22)*mx(.05,E.nu),al=(1-u)*24-4+hh(i,4,2)*8,s=sin(w-i*.7)*3.4,R=C[i%8];L.tubo([x,y,2.9,x-l*.3+dx*.25,y-al*.8+s*.4+dy*.3,2.8,x-l*.7+dx*.7,y-al+s+dy*.6,2.5,x-l+d2,y-al*.45+6+s*1.6+dy,2],R,function(X,Y,A){var v=A.nx*-.5-A.ny*.7;if(A.u>.88)return R===PLA?3:4;return R===PLA?(v>.1?3:v>-.6?2:1):v>.3?4:v>-.4?3:2},{li:0,D:6})}}
function cola2(L,E,J,H,w){var h=H(1.6),c=J.co,p=[E.ru[0]-6,E.ru[1]-4,3],i,n=c.length;for(i=0;i<n;i++){var hh_=h.co[i]||c[i],u=(i+1)/n;p.push(cl(c[i][0]+cl((hh_[0]-c[i][0])*u*.8,-20,20)*(E.tie==null?1:E.tie),11,250),cl(c[i][1]+cl((hh_[1]-c[i][1])*u*.8,-20,20)*(E.tie==null?1:E.tie),11,212),2.4)}
 L.tubo(p,PLA,function(X,Y,A){return A.nx+A.ny<-.3?3:A.nx+A.ny<.5?2:1},{li:0,D:7});var m=p.length,a=at(p[m-2]-p[m-5],p[m-3]-p[m-6]),x=p[m-3],y=p[m-2];J.fo=[x+cos(a)*13,y+sin(a)*13];J.fa=a;foco(L,J.fo[0],J.fo[1],7.4,a,E.foc,{gi:0})}
function cuerpo2(L,E,J,H,w){var h1=H(1.1),vx=cl(h1.ch[0]-E.ch[0],-10,10)||0,S=J.S,vh=cl(h1.cz.x-E.cz.x,-14,14),vb=cl(h1.cz.y-E.cz.y,-12,12),N=E.nu;
 function lob(l,s){return l.map(function(q,i){var p=S(q[0],q[1]),k=1+.05*sin(w+i*1.9+(s||0));return[p[0]+vh*.15*(q[1]<-10?1:.3)+sin(w-i)*.6,p[1]+vb*.12,q[2]*k*N]})}
 if(!E.colaD)cola2(L,E,J,H,w);if(E.pat>.05){pata2(L,J.P[2],1,-1);pata2(L,J.P[0],0,-1)}
 /* el costillar de celosía: adentro cuelga el corazón */
 var a=S(-.02,10),b=S(.5,20),c=S(1.02,12);if(E.pat>.05){var t=S(.47,16);transf(L,t[0],t[1],PI/2+at(E.ch[1]-E.ru[1],E.ch[0]-E.ru[0]),.72,{la:E.la,R:E.cz.RO||LUZ});torre(L,[a[0],a[1],13,b[0],b[1],16,c[0],c[1],14],{R1:HIE,R2:HIE,pf:.3,nt:6,nb:9,cm:99,gd:.8})}
 /* nubarrón */
 nubeC(L,lob([[-.2,-2,17],[-.1,-18,21],[.14,-26,23],[.36,-26,21],[.58,-30,25],[.82,-38,28],[1.06,-34,25],[1.24,-18,20],[1.18,2,17],[.34,-8,15],[.6,-10,18],[.86,-10,22]]));
 if(E.pat>.05){pata2(L,J.P[3],1,0);pata2(L,J.P[1],0,0)}
 nubeC(L,lob([[-.14,16,15],[-.04,4,20],[.1,16,14]],2),{so:[2,4,1]});nubeC(L,lob([[.84,14,14],[.92,-2,21],[1.06,12,15]],4),{so:[2,4,1]});
 /* chispazos dentro de la nube */
 var r=md(fl(w*1.91),12);if(r===2||r===3||r===8){var p=S(r===8?.2:.7,-34),q=S(r===8?.02:.84,-14);rayoN(L,[p[0],p[1],q[0],q[1]],1.7,r,{am:5})}
 crin(L,J,H,w,E);
 var m=cabeza2(L,E.cz,{vx:vh,vy:vb,w:w});J.m=m;if(E.colaD)cola2(L,E,J,H,w);
 if(E.esc>=0&&E.cz.hk>.8){var tN=tubT(m.cN,6),tL=tubT(m.cL,6),u=.12+E.esc*.42,g=E.esc>.86?null:1,A1=enTubo(tN,tN.L*u,0),B1=enTubo(tL,tL.L*u*1.05,0);if(g)rayoN(L,[A1[0]+4,A1[1],(A1[0]+B1[0])/2,mn(A1[1],B1[1])-3-E.esc*5,B1[0]-3,B1[1]],1.7+E.esc*1.1,fl(w*3.8),{am:4.5});else{chispa(L,A1[0]+4,A1[1],-.5,7,1.6);chispa(L,B1[0]-4,B1[1],-2.6,7,1.6)}}}
function orillas2(L,E,J){neonO(L,{R:SOMN,lado:-1,u:.42,mi:5,se:3,no:[LUZ,COB,PLA,HIE,VID,MAD,ELE]});neonO(L,{R:ELE,lado:1,u:.5,mi:5,se:7,no:[LUZ,COB,PLA,VID,ELE]})}
function fase2(st,f,n){var E=pose2(st,f),L=lienzoM(),J,H;if(E.solo)E.solo(L,E);else{J=jun2(E);H=hist2(st,f);if(E.antes)E.antes(L,E,J);cuerpo2(L,E,J,H,E.w);orillas2(L,E,J)}oscurece(L,E.osc);if(E.sobre)E.sobre(L,E,J);return L}
var D2={};
function pose2(st,f){var n=NFR[st],w=f/n*TAU,E=base2(CIC[st]?w:0);E.w=CIC[st]?w:f*.5;return D2[st]?D2[st](f,n,E,w):E}
/* escarba el piso, resopla y el arco le trepa por los cuernos */
D2.idle=function(f,n,E,w){var i=md(fl(f+.01),12),u=md(f/6,1),x=u<.5?mz(218,194,u*2):mz(194,218,(u-.5)*2),y=u<.5?222:222-sin((u-.5)*TAU)*18;if(f>=6)x=mz(x,206,.4);E.p[0]=[x,y];E.cz.par=[.2+[0,0,0,0,0,0,0,0,.6,.8,.2,0][i],.2+[0,0,0,0,0,0,0,0,.6,.8,.2,0][i]];E.cz.mx=[.7,.7,.7,.7,.7,.3,-.2,-.2,.2,.7,.7,.7][i];E.cz.a+=u<.5&&f<6?.03:0;E.co=[[-20+2*sin(w-1),-22],[-31+4*sin(w-1.6),-54],[-14+7*sin(w-2.2),-77],[1+9*sin(w-2.8),-64+3*sin(w-2)]];
 E.sobre=function(L,E,J){if(i>7&&i<12){var q=J.m.P(41,9),t=(i-7)/4;polvo(L,[q[0]+2+t*4,q[1]+1,2.6-t,q[0]+7+t*8,q[1]+1-t*4,3.4-t*1.4],2,POLN)}};return E};
/* ── galope ── */
D2.run=function(f,n,E,w){var u=f/12,b=sin(w),c=sin(w-1);function g(k,x,am){var v=md(u+k,1);if(v<.36)return[mz(x+am,x-am,v/.36),222];var t=(v-.36)/.64;return[mz(x-am,x+am,t*t*(3-2*t)),222-sin(PI*t)*44]}
 E.p=[g(.0,188,44),g(.12,150,42),g(.5,86,40),g(.62,56,36)];E.ru=[56+c*2,112+b*9];E.ch=[142+c*2,104-c*9];E.arc=6+c*7;E.cz.x=190+c*3;E.cz.y=108-sin(w-1.5)*10;E.cz.a=.2+sin(w-.9)*.13;E.cz.ab=.25+.2*b;E.cz.par=[.4,.4];E.vi=b*1.5;
 E.co=[[-22,-12+b*6],[-36,-26+sin(w-.8)*12],[-42,-46+sin(w-1.5)*18],[-36,-66+sin(w-2.1)*18]];E.co=E.co.map(function(q){return[mx(q[0],-38),q[1]]});E.esc=md(u*2,1);
 E.antes=function(L){velocidad(L,5,u,4,SOMN,{a:0,w:120,x:110,y:128})};E.sobre=function(L,E,J){[[0,.0],[3,.62]].forEach(function(q){var v=md(u+q[1],1);if(v<.1||v>.3&&v<.44)polvo(L,[E.p[q[0]][0]-6,219,4,E.p[q[0]][0]-16,214,5,E.p[q[0]][0]-24,217,3],f,POLN);if(v<.08)rafaga(L,E.p[q[0]][0],218,6,8,18,f,ELE,3,-2.9,-.3)})};return E};
var BA2={ru:[50,118],ch:[132,124],arc:10,cz:{x:170,y:138,a:.42,par:[.3,.3],cj:[2.4,2.4],my:-.5,ab:.1},p:[[196,222],[150,222],[78,222],[34,222]],co:[[-14,-32],[-20,-66],[8,-88],[32,-74]],vi:-1};
D2.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.8,BA2,"o"],[8,BA2]],f);E.w=f*.7;var c=f-4;if(f>1){var t=tiembla(f,1.3);E.cz.x+=t[0];E.cz.y+=t[1];E.ch[0]+=t[0]*.6}E.foc=f%2?1:.4;E.la=f%2?1:.6;E.esc=md(f*.25,1);if(f>3){E.cz.car=function(q){return md(q*4-c*.5,2)<1};E.p[0]=[mz(200,190,c/3),222-(c===3?8:0)]}
 E.sobre=function(L,E,J){if(f>2){var x=J.m.P(40,8);polvo(L,[x[0]+4,x[1]+2,2,x[0]+9,x[1]+4,3+c*.4],f,POLN);var r=[0,0,0,26,28,22,16,11][f];rafaga(L,J.fo[0],J.fo[1],9,r,r+8,f,ELE,2)}};return E};
/* ── la cola pasa por encima del lomo y truena enfrente ── */
var GA2={ru:[58,110],ch:[138,118],arc:14,cz:{x:168,y:138,a:.36,par:[.2,.2],cj:[2.4,2.4],my:-.4,ab:.9},p:[[206,222],[152,222],[80,222],[36,222]],vi:.8},
 CO2=[[[-26,-40],[-36,-76],[-14,-94],[14,-84]],[[-10,-52],[20,-92],[70,-98],[114,-88]],[[0,-60],[60,-99],[140,-96],[180,-60]],[[4,-62],[72,-100],[176,-86],[190,70]],[[4,-60],[76,-98],[174,-80],[188,80]],[[-4,-54],[50,-96],[130,-90],[166,-30]],[[-16,-44],[-6,-84],[36,-84],[46,-52]],[[-22,-30],[-32,-62],[-10,-82],[10,-68]]];
D2.ata=function(f,n,E,w){var G=entre(E,BA2,GA2,.45);E=anima(E,[[-1,{}],[2,BA2,"o"],[2.4,BA2],[3.4,G,"i"],[5,GA2,"o"],[6.8,GA2],[11.7,{},"io"]],f);E.w=f*.5;E.esc=f>4&&f<8?-1:md(f*.2,1);var u=f-2,k=fl(u),r=E.ru;E.foc=f>2&&f<8?1:[.4,1,1][f]||1;
 if(f>=2&&f<=9){E.co=mezcla(CO2[mn(7,k)],CO2[mn(7,k+1)],u-k).map(function(q){return[56+q[0]-r[0],116+q[1]-r[1]]})}E.colaD=f>2&&f<9;E.tie=f>4&&f<7?0:1;
 E.sobre=function(L,E,J){if(f===3)barrido(L,[30,56,1.4,58,18,7,110,10,10,166,18,6],ELE);if(f===4)barrido(L,[90,12,1.4,170,10,9,228,34,13,250,86,9],ELE);if(f===5||f===6){var x=J.fo[0],y=mn(214,J.fo[1]);if(f===5){destello(L,x,y,24,20,9,4,ELE);rafaga(L,x,y,12,18,42,3,ELE,3,-3.3,.2)}else rafaga(L,x,y,10,26,48,5,ELE,2,-3.2,.1);aroPiso(L,214,221,f===5?38:50,ELE,2,3,1.8)}};E.antes=function(L){if(f>4&&f<9)grietas(L,228,221,7,32,4)};return E};
/* ── se encabrita y cae con las dos patas ── */
var EN2={ru:[60,136],ch:[118,84],arc:4,cz:{x:158,y:78,a:.06,k:1.1,par:[0,0],cj:[1,1],ab:1,my:.4,hk:.86},p:[[196,128],[170,146],[92,222],[42,222]],co:[[-24,-8],[-40,-26],[-38,-56],[-20,-70]],vi:1.2},
 CA2={ru:[58,104],ch:[148,126],arc:2,cz:{x:192,y:146,a:.42,par:[.5,.5],cj:[2.4,2.4],ab:.5,my:0},p:[[214,222],[170,222],[80,222],[36,222]],co:[[-24,-34],[-32,-70],[-8,-86],[14,-74]],vi:-1.4};
D2.atb=function(f,n,E,w){E=anima(E,[[-1,{}],[2,EN2,"o"],[2.9,EN2],[4,entre(E,EN2,CA2,.5),"i"],[5,CA2,"i"],[7,CA2],[11.7,{},"io"]],f);E.w=f*.5;E.esc=f>4&&f<8?-1:md(f*.3,1);if(f===5)E.cz.enc=.35;if(f===1||f===2){E.p[0]=[E.p[0][0]+(f===2?6:0),E.p[0][1]-6*(f-1)]}
 E.antes=function(L){if(f>4&&f<10)grietas(L,194,221,9,48,2)};
 E.sobre=function(L,E,J){if(f===4)barrido(L,[190,60,1.4,222,96,8,226,150,11,212,200,8],ELE);if(f===5){destello(L,194,216,34,13,9,3,ELE);aroPiso(L,192,220,54,ELE,3,3,2.4);polvo(L,[236,218,5,250,214,4],3,POLN)}
  if(f>4&&f<9){var k=f-5,a=[160,130,100,66][k],b=[128,92,56,18][k];rayoN(L,[a,219,b,221],[3.4,3,2.6,1.8][k],f,{am:6});rayoN(L,[224,218,254,mz(206,186,k/3)],2.6-k*.5,f+9,{am:5});if(k<3)rafaga(L,b,216,6,8,22,f,ELE,3,-2.8,-.4);if(k)aroPiso(L,150,220,60+k*14,ELE,1,f,1.4)}};return E};
/* ── junta toda la luz en el hocico, se apaga y truena la nube ── */
var IN2={ru:[52,122],ch:[132,116],cz:{x:172,y:118,a:-.12,par:[0,0],cj:[.4,.4],ab:1,my:.2},vi:.6},AP2={ru:[58,120],ch:[142,118],cz:{x:182,y:134,a:.4,par:[1,1],cj:[2,2],ab:0},co:[[-26,-6],[-40,8],[-42,34],[-34,56]],vi:-.5},
 TR2={ru:[56,114],ch:[138,96],arc:8,cz:{x:180,y:98,a:-.16,par:[0,0],cj:[2,2],ab:1.1,my:-.5,mx:.4,hk:.92},p:[[206,222],[150,222],[86,222],[36,222]],co:[[-22,-34],[-28,-70],[2,-88],[28,-76]],vi:1.4};
D2.esp=function(f,n,E,w){E=anima(E,[[-1,{}],[1.2,IN2,"o"],[1.6,IN2],[3,AP2,"i"],[3.4,AP2],[4,TR2,"o"],[8,TR2],[9.5,entre(E,{},AP2,.4)],[11.7,{},"io"]],f);E.w=f*.6;E.osc=[0,0,1,2,0,1,0,1,0,1,0,0][f];E.foc=f<1?1:f<4?0:f<9?1:f>9?1:0;E.cz.enc=[1,1,.3,.12,1,1,1,1,1,.3,1,1][f];E.esc=f>1&&f<4||f===9?-1:md(f*.37,1);
 if(f>3&&f<9){var t=tiembla(f,1.6);E.cz.x+=t[0];E.cz.y+=t[1];E.cz.RO=ELE;E.cz.car=function(){return 1}}
 E.antes=function(L){if(f>3&&f<9){var q=[0,2,4,1,3][f-4];rafaga(L,110,104,12,84+q*3,118+q*4,q+1,ELE,f===4||f===7?2:1)}};
 E.sobre=function(L,E,J){if(f<2){var m=J.m.P(40,16);rafaga(L,m[0]+8,m[1],8,f?14:24,f?24:38,f,LUZ,3,-1.6,1.6)}if(f===4||f===7)recolor(L,SOM,ELE,-1,2);if(f>3&&f<9){var q=f-4,i;for(i=0;i<5;i++)if(md(i+q,5)<3){var x=30+i*44+hh(q,i,2)*14,y=142+hh(q,i,3)*8;rayoN(L,[x,y,x+(hh(q,i,4)-.5)*30,220],3.2,q*3+i,{am:7});rafaga(L,x+(hh(q,i,4)-.5)*30,218,5,4,14,q,ELE,3,-2.9,-.2)}}
  if(f>8){var m=J.m.P(38,20);polvo(L,[m[0]+4,m[1]-(f-9)*4,2,m[0]+12+(f-9)*3,m[1]-8-(f-9)*6,5-(f-9)*1.2],f,POLN)}};return E};
/* ── echado como vaca, con la lengua de cable de fuera ── */
D2.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9),en=[.9,.9,.2,.9,.4,.4,.1,.4,.9,.9][md(fl(f+.01),10)];E.ru=[60,160+b];E.ch=[140,158+b*2];E.arc=8+b;E.p=[[204,224],[158,223],[92,223],[36,224]];E.cz.x=190+c;E.cz.y=174+b*2.6;E.cz.a=.34+c*.03;E.cz.par=[.56+.06*b,.56+.06*b];E.cz.cj=[-1.4,-1.4];E.cz.ab=.42+.16*b;E.cz.enc=en;E.cz.my=.6;E.foc=en;E.la=en*.7;E.esc=en>.8?md(f*.2,1)*.3:-1;E.co=[[-22,8],[-36,24],[-36,44],[-22,52]];E.vi=c*.4;E.nu=.95;
 E.sobre=function(L,E,J){var m=J.m.P(33,24),d=c*2;L.tubo([m[0]-3,m[1]-2,2.6,m[0]+5,m[1]+6,2.8,m[0]+7+d,mn(217,m[1]+15),2.8],COB,function(X,Y,A){return A.nx<-.1?4:3},{li:0});var u=md(f/5,1),x=m[0]+12+u*8;if(x<250)polvo(L,[x,m[1]-4-u*8,1.4+u*2.4,x+5,m[1]-7-u*8,1+u*2],2,POLN)};return E};
var HI2={ru:[48,120],ch:[124,104],arc:-4,cz:{x:158,y:94,a:-.42,par:[.9,.9],ri:1,cj:[-1,-1],ab:.8,hk:.9},p:[[200,206],[146,222],[78,222],[34,222]],co:[[-20,-10],[-36,-10],[-42,-30],[-34,-50]],vi:1.4};
D2.hit=function(f,n,E,w){E=anima(E,[[-1,{}],[0,HI2,"o"],[1.2,HI2],[3.8,{},"io"]],f);E.w=f*.8;E.esc=-1;E.cz.enc=f<2?[.35,1][f]:1;E.sobre=function(L,E,J){if(f<2){var q=J.m.P(26,-6);rafaga(L,q[0]+8,q[1],9,f?14:8,f?32:24,2,ELE,4)}};return E};
/* ── se pone su propio foco enfrente, lo prende y lo apaga, y bala de risa ── */
var BU2={cz:{x:170,y:118,a:-.06,par:[.4,.4],cj:[-.6,-.6],mx:.8,my:-.7,ab:.1},ch:[138,106],p:[[196,222]],co:[[-14,-46],[40,-98],[150,-101],[188,-40]],vi:.3};
D2.burla=function(f,n,E,w){E=anima(E,[[-1,{}],[2.4,BU2,"io"],[9.6,BU2],[11.8,{},"io"]],f);E.w=f*.5;E.colaD=f>1&&f<11;E.esc=-1;var on=[1,1,0,1,0,0,1,1,0,1,1,1][f];E.foc=on;E.cz.enc=on?1:.35;var j=f>3&&f<10?(f%2?3:0):0;E.cz.y-=j;E.ch[1]-=j*.5;if(f>3&&f<10){E.cz.ab=.55+.2*(f%2);E.cz.par=[.55,.55];E.cz.ri=.8;E.p[1]=[148,222-(f%4<2?12:0)];E.p[2]=[82,222-(f%4<2?0:10)]}
 E.sobre=function(L,E,J){if(on&&f>2&&f<10)rafaga(L,J.fo[0],J.fo[1],9,11,f%2?19:16,f%2,LUZ,3)};return E};
/* ── se cae en cuatro patas, le revienta la nube y le brotan las torres ── */
D2.entra=function(f,n,E,w){if(f<4){E.solo=function(L){var F=base1(0);F.w=f*.7;F=anima(F,[[0,{cz:{par:[0,0],cj:[-1.4,-1.4],ab:.5,mx:0,al:1},vi:1}],[2,{pe:[100,192],ve:[110,166],pc:[124,142],lo:[110,108],cz:{x:164,y:146,a:.3,par:[1,1],cj:[2.4,2.4],ab:.8},bI:{w:1,f:[72,212],ha:1.4,h:GARR,r:1,l:[52,52]},bD:{w:0,f:[196,214],ha:1.2,h:GARR,r:-1,l:[52,52]},po:{x:60,y:130,a:-130*GR,l:80},vi:-1.4},"i"],[3,{pe:[98,180],ve:[110,150],pc:[122,122],lo:[108,88],cz:{x:158,y:112,a:-.3,par:[0,0],cj:[2,2],ab:1.2},bI:{w:1,f:[64,206],ha:1.5,h:GARR,r:1,l:[52,52]},bD:{w:0,f:[200,206],ha:1.4,h:GARR,r:-1,l:[52,52]},po:{x:50,y:124,a:-130*GR,l:60},vi:1.6},"o"]],f);
   var t=tiembla(f+1,[0,2,2,3][f]);F.cz.x+=t[0];F.lo[0]+=t[0];F.fa.x=mz(240,232,f/3);F.fa.a=[0,.04,.1,.16][f];F.fa.on=[1,.35,0,0][f];F.fz=f>0;if(f>1)F.cz.RO=ELE;F.la=1;if(f)F.cz.car=function(q){return q<f/3};var J=jun1(F);F.w=f;cuerpo1(L,F,J,function(){return J},F.w);orillas1(L,F,J);if(f===3)recolor(L,SOM,ELE,-1,3);
   if(f){for(var i=0;i<f+2;i++){var a=-2.8+i*.7+hh(f,i,1)*.4;rayoN(L,[J.pc[0]+cos(a)*44,J.pc[1]+sin(a)*40,cl(J.pc[0]+cos(a)*(80+f*10),8,254),cl(J.pc[1]+sin(a)*(74+f*8),8,214)],2.6,f*3+i,{am:7,pu:1})}}};return E}
 var G0={ru:[86,168],ch:[132,160],arc:6,cz:{x:150,y:160,a:.1,k:.9,hk:.0,par:[.6,.6],ab:.1},nu:1.12,pat:0,p:[[180,222],[146,222],[100,222],[74,222]],co:[[-10,-6],[-16,-12],[-14,-20],[-8,-24]],esc:-1},
  G1={ru:[70,124],ch:[142,92],arc:10,cz:{x:182,y:88,a:-.24,hk:.7,par:[0,0],ab:1.1,cj:[2,2]},nu:1.12,pat:1,p:[[206,196],[156,214],[90,222],[46,222]],co:[[-20,-20],[-30,-40],[-16,-56],[0,-50]],vi:1.4},
  G2={ru:[56,122],ch:[142,122],arc:0,cz:{x:190,y:136,a:.36,hk:1.0,par:[.4,.4],ab:.3},nu:1,p:[[208,222],[150,222],[82,222],[38,222]],vi:-1.2};
 E=anima(E,[[4,G0],[7,G1,"x"],[8.6,G1],[10,G2,"i"],[10.6,G2],[13,{},"io"]],f);E.w=(f-13)*.5;E.pat=f<5?0:1;E.cz.hk=[0,.2,.5,.8,.86,.95,1,1,1,1][f-4];if(f<9)E.esc=-1;E.foc=f<8?0:f===8?.4:1;
 E.sobre=function(L,E,J){if(f===4||f===5){var r=f===4?70:96;polvo(L,[110-r,212,10,110-r*.5,190,13,110,214,12,110+r*.6,192,13,mn(236,110+r*1.1),212,10],f,POLN);rafaga(L,112,150,14,r*.9,r*1.2,f,ELE,3,-3.2,.06)}if(f===10){aroPiso(L,150,221,96,ELE,2,3,2);[208,150,82,38].forEach(function(x,i){rafaga(L,x,219,6,8,20,i,ELE,3,-2.9,-.2)})}};return E};
/* ── amanece: la nube se pinta, se echa y se le va la luz ── */
var KA2={ru:[56,122],ch:[134,100],cz:{x:170,y:92,a:-.3,par:[0,0],cj:[-1.6,-1.6],ab:.7,mx:0,my:-.4,hk:.9},p:[[198,206]],vi:1.3},KB2={ru:[60,162],ch:[140,162],arc:8,cz:{x:184,y:158,a:.06,par:[.6,.6],cj:[-1.4,-1.4],ab:.3,ri:1},p:[[204,224],[158,223],[92,223],[36,224]],co:[[-20,-10],[-24,-40],[6,-54],[34,-46]],vi:0},
 KC2={ru:[60,176],ch:[140,178],arc:8,cz:{x:188,y:192,a:.12,par:[1,1],cj:[-1,-1],ab:0,ri:.5},p:[[210,224],[162,224],[92,224],[36,224]],co:[[-18,-4],[-30,14],[-32,30],[-16,34]],nu:.86,vi:0};
D2.ko=function(f,n,E,w){E=anima(E,[[-1,{}],[1.4,KA2,"o"],[2,KA2],[4,KB2,"io"],[7,KB2],[10,KC2,"io"],[12,KC2]],f);E.w=f<9?f*.4:3.6;E.esc=-1;E.foc=[.3,1,.3,1,1,1,1,1,1,.35,.35,.2][f];E.cz.enc=[.3,1,.3,1,1,1,1,1,.3,.12,0,0][f];E.la=f<8?1:0;if(f>7)E.osc=1;
 E.sobre=function(L,E,J){if(f>2&&f<8){recolor(L,SOM,TIB,-1,2);recolor(L,SOM,TIB,-1,1);if(f>3)rafaga(L,118,150,16,104,f%2?122:116,f%2,LUZ,2,-3.3,.2)}if(f>8)recolorZ(L,SOM,CAL,J.fo[0],J.fo[1],f>10?16:26)};return E};
/* ═════════ FASE 3 · OSCURIDAD ABSOLUTA ═════════ embudo de tormenta con un foco roto por cabeza; de los hombros le cuelga la ciudad, de cabeza, y se le van apagando las ventanas */
function base3(w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8),e=sin(w-2.7);return{w:w,sp:w/TAU*2,
 em:[128+b*1.4,98+b*2.4,54, 131+c*2.4,122+b*2,41, 124+c*4,152+b,27, 130+d*5,182,17, 121+e*5,208,9, 125+e*2.4,223,2.6],nu:1,
 cz:{x:138+b*2,y:47+b*3.6,a:.05+c*.05,k:1,par:[0,0],cj:[1.4,1.4],mx:.5,my:.5,ab:.12,sm:1,enc:1,hk:1,cad:1},
 bI:{h:[58,90],e:[22,124+c*4],m:[52+d*3,150+c*7],a:.7,ap:1},bD:{h:[208,90],e:[242,120+d*4],m:[206-c*3,146+d*7],a:2.2,ap:1},
 cL:[38,84,94,100,8,182,70,206],cR:[170,100,226,84,198,208,254,178],ola:b,ven:.62,orb:1,osc:0}}
/* capa: una fila de edificios colgados; cada uno con su largo, sus ventanas y su azotea hacia abajo */
function capaV(L,q,se,E,w,lag,nb){var n=22,T=[],B=[],i,d=q[4]<q[0]?-1:1,LA=[],ANT=[];for(i=0;i<=n;i++){var u=i/n,o=sin(w*1-u*5+se)*2.4*(.4+E.ola*.2+.6);T.push(mz(q[0],q[2],u),mz(q[1],q[3],u)-sin(u*PI)*5);B.push(cl(mz(q[4],q[6],u)+lag[0]*(1-ab(u-.5)*.4)+o,9,253),mz(q[5],q[7],u)+sin(u*PI)*9+lag[1]+sin(w-u*4+se+1)*2.2)}
 function lar(b){return .6+hh(b,se,5)*.4}
 malla(L,T,B,function(U,v){var x=U/n*nb,b=mn(nb-1,fl(x)),f=x-b,l=lar(b);if(v>l)return null;var pl=(b+se)%2,t=pl?2:1,R=SOM;if(f<.07||v>l-.022)return[SOM,0];if(f<.17)return[SOM,t+1];
   if(v>.1){var fi=(f-.2)/.8*3,ro=(v-.1)*15,ci=fl(fi),r_=fl(ro),a=fi-ci,c=ro-r_;if(ci<3&&ci>=0&&a>.2&&a<.86&&c>.24&&c<.82&&v<l-.05){var h=hh(b*7+ci,r_+se*31,3),ti=md(fl(w*1.91)+fl(h*97),24),on=h<E.ven&&!(ti<1&&h>.2);if(E.pre!=null)on=h<E.pre;return on?[LUZ,h<E.ven*.45?3:2]:[SOM,t===2?1:0]}}
   return[SOM,t]},{li:0});
 for(i=0;i<nb;i++){var u0=(i+.5)/nb,k=mn(n,rd(u0*n)),l=lar(i),x=mz(T[k*2],B[k*2],l),y=mz(T[k*2+1],B[k*2+1],l);if(hh(i,se,7)<.5)L.ln([x,y,x+1,mn(222,y+9)],HIE,2,{sb:1});else if(hh(i,se,8)<.6&&y<212){L.ell(x,y+4,4,4,HIE,function(X,Y,A){return A.nx<-.2?3:A.nx<.5?2:1},{li:0,sb:1})}}}
/* embudo: bandas en espiral de corte duro; arriba se deshilacha */
function embudo(L,E,w){var T=tubT(E.em,10),sp_=E.sp;L.f(T.te,T.bb,SOM,function(x,y,A){var v=A.s/T.L*4.6-Math.asin(cl(A.w,-1,1))*.42-sp_,b=fl(v),z=v-b,lu=-A.w*(cos(A.a)>.0?1:1),i=x<T.q[0]?1:0,t=md(b,2)?2:1;if(z<.13)return 0;if(z<.34)return t+1+(A.nx<-.35?1:0);if(A.nx>.62)return 1;if(z>.8&&t>1)return 1;return t},{li:0,cl:function(X,Y){return Y>E.em[1]-6}});
 /* jirones que salen volando con la vuelta */
 for(var i=0;i<6;i++){var u=md(i/6-sp_*.5,1),s=i%2?1:-1,q=enTubo(T,T.L*(.12+u*.72),s*-.9),r=q[3];if(r<4)continue;mechon(L,q[0],q[1],(s>0?-.25:PI+.25)+(s>0?-1:1)*.2,14+r*.55,4+r*.16,SOM,2,{cu:s*5,se:i+9})}return T}
/* foco roto: vidrio ahumado, boquete picudo arriba a la derecha y la cara hecha de filamento */
function alambre(L,p,k,en,o){o=o||{};if(en<.1){L.ln(p,FIL,1,{sp:o.sp,ce:o.ce,on:1,mg:1});return}var q=o.sp?sp(p,2,o.ce,6):p.slice();if(o.ce){q.push(q[0],q[1])}var t=tr3(q,1),i,g=++L.n,cap=function(r,t_){for(i=0;i<t.length/3;i++)t[i*3+2]=r*k;L.tubo(t,FIL,t_,{D:1,g:g,li:-1,on:1})};cap(en>.6?3.5:2.8,en>.6?1:0);cap(2.3,en>.6?2:1);cap(1.2,en>.6?4:3)}
function cabeza3(L,z,o){o=o||{};var k=z.k||1,G=geoCab(z),M=G.M,P=G.P,vx=o.vx||0,vy=o.vy||0,en=z.enc,i,g,R=31,p=[],c=[z.x,z.y],q;
 /* rosca */
 q=M([-13,33,13,33,11.4,54,-11.4,54]);g=L.poly(q,COB,function(X,Y){var v=(-(X-z.x)*sin(z.a)+(Y-z.y)*cos(z.a))/k,u=((X-z.x)*cos(z.a)+(Y-z.y)*sin(z.a))/k;if(md(v+u*.14+(z.ro||0),5)<1.5)return 0;return u<-5?4:u<4?3:u<9?2:1},{li:0});
 /* vidrio en forma de pera; el boquete se ve hueco de verdad */
 var a1=-10*GR,a0=-104*GR;for(i=0;i<=30;i++){var a=a1+(TAU-(a1-a0))*i/30,s_=mx(0,sin(a));p.push(cos(a)*R*(1-.42*s_*s_*s_),sin(a)*R*(1+.16*s_*s_))}
 p.push(-1,-21,4,-26,8,-16,14,-22,17,-12,23,-16,25,-7);var fr=M(p);
 g=L.poly(fr,PLA,1,{li:0});var gR=g;L.f(function(X,Y){return!enP(fr)(X-2.6*k,Y-1.4*k)||!enP(fr)(X+2.6*k,Y+1*k)},cj(fr),HIE,function(X,Y){var u=(X-c[0])*cos(z.a)+(Y-c[1])*sin(z.a);return u<0?3:2},{en:g});
 L.f(function(X,Y){var u=(X-c[0])/k/R,v=(Y-c[1])/k/R,d=u*u+v*v,e=(u-.14)*(u-.14)+(v-.1)*(v-.1);return d<.78&&e>.76&&u<-.1&&v<.5},[c[0]-40*k,c[1]-40*k,c[0]+40*k,c[1]+40*k],HIE,function(X,Y){return Y<c[1]-6?5:4},{en:g});
 if(en>.1)L.f(function(X,Y){var u=(X-c[0])/k/R,v=(Y-c[1]-4)/k/R;return u*u*1.15+v*v*1.6<(en>.6?.6:.4)},[c[0]-40*k,c[1]-40*k,c[0]+40*k,c[1]+40*k],FIL,0,{en:g});
 /* soportes */
 L.ln(M([-4,30,-6,14,-13,2]),HIE,2,{en:g});L.ln(M([5,30,7,14,14,0]),HIE,2,{en:g});
 /* ojos de filamento */
 [[-12,-4,1,z.cj[0],z.par[0]],[13,-5,-1,z.cj[1],z.par[1]]].forEach(function(t,j){var s=t[2],x=t[0]+z.mx*3.4,y=t[1]+z.my*2.4,an=t[3]*2.6,h=mz(1,.06,t[4]),rx=j?7.6:8.6,w;if(t[4]>.85&&z.ri)w=[x-rx,y+2,x-rx*.4,y-3,x+rx*.4,y-3,x+rx,y+2];else w=[x-rx,y-5*h-an*s*.9,x-rx*.2*s,y-3.4*h,x+rx,y-5*h+an*s*.9,x+rx*.7,y+5.4*h,x,y+7*h,x-rx*.7,y+5.4*h];alambre(L,M(w),k,en,{ce:!(t[4]>.85&&z.ri),sp:t[4]>.85});
  if(t[4]<.7&&en>.1){var q=P(x+z.mx*1.6,y+1+z.my*1.2+ab(an)*.2);L.ell(q[0],q[1],2.1*k,2.6*k*h,LUZ,en>.6?5:3,{en:g})}});
 /* boca en zigzag */
 var ab_=z.ab||0,w=[],w2=[],n=9;for(i=0;i<=n;i++){var u=i/n*2-1,x=2+u*17+z.mx*2,y=14-z.sm*u*u*6;w.push(x,y+(i%2?2.6:-2.2)*(i&&i<n?1:0)-ab_*3);w2.push(x,y+(i%2?-2.2:2.6)*(i&&i<n?1:0)+ab_*11*(1-u*u*.85))}
 if(ab_>.2){L.poly(M(w.concat(w2.reduce(function(a,v,i){return i%2?a:[v,w2[i+1]].concat(a)},[]))),BOC,0,{en:g});alambre(L,M(w2),k,en)}alambre(L,M(w),k,en);
 /* brillo del vidrio y filo del boquete */
 L.ln(M([-1,-20,4,-25,8,-15,14,-21,17,-11,23,-15,25,-6]),HIE,5,{on:1,mg:1});
 /* astillas que no terminan de caer */
 if(z.ast!==0)[[24,-34,5,.0],[36,-24,4,1.4],[14,-42,3.6,2.6],[38,-38,3,4]].forEach(function(t,j){var e=z.ast||1,q=P(t[0]*mz(.7,1,e)*e,t[1]*e+sin((o.w||0)+t[3])*1.8);q=[cl(q[0],10,252),mx(10,q[1])];var a=t[3]+sin((o.w||0)+j)*.3,m=mv([-t[2],0,0,-t[2]*1.1,t[2]*.8,t[2]*.5],q[0],q[1],a);L.poly(m,HIE,function(X,Y){return Y<q[1]?4:3},{li:0})});
 return{P:P}}
function cadena(L,z,vx,vy,ti){var G=geoCab(z),a=G.P(12,46),i,l=z.cad==null?1:z.cad,n=8,x=a[0],y=a[1];for(i=0;i<=n;i++){var u=i/n,X=x+4+vx*u*u*1.2+(ti?0:sin(z.w0-u*2)*2*u),Y=y+u*30*l+vy*u*.5;L.ell(X,Y,1.5,1.5,HIE,i%2?3:4,{li:0})}L.ell(X,Y+3,3.1,3.6,COB,function(q,r,A){return A.nx+A.ny<-.2?4:3},{li:0});return[X,Y+3]}
/* brazo de rayo con codo de fierro y garra de chispas */
function brazoR(L,b,se,es){var h=b.h,e=[cl(b.e[0],13,249),b.e[1]],m=[cl(b.m[0],14,247),cl(b.m[1],15,212)],i,g=b.g==null?3.5:b.g;if(g<.6)return;rayoN(L,[h[0],h[1],e[0],e[1]],g,se,{am:g*1.5});rayoN(L,[e[0],e[1],m[0],m[1]],g*.92,se+3,{am:g*1.4});var a=b.a,ap=b.ap;
 [[-1.1,20],[-.45,27],[.12,28],[.68,24]].forEach(function(t,i){var q=a+t[0]*ap*.9*es,l=t[1],x=m[0]+cos(q)*l*.55,y=m[1]+sin(q)*l*.55,r=q+.5*es*(1.2-ap);rayoN(L,[m[0]+cos(q)*4,m[1]+sin(q)*4,x,y,x+cos(r)*l*.6,y+sin(r)*l*.6],mn(3.2,g),se+i*5,{am:2.2,pu:1})});
 L.ell(m[0],m[1],6.6,6.2,ELE,function(X,Y,A){return A.d<.3?4:A.d<.62?3:2},{li:0});
 var u=N2(m[0]-e[0],m[1]-e[1]),c=[m[0]-u[0]*7,m[1]-u[1]*7];L.tubo([c[0]-u[1]*-6,c[1]-u[0]*6,3.2,c[0]+u[1]*-6,c[1]+u[0]*6,3.2],COB,function(X,Y,A){return A.nx+A.ny<-.2?4:A.nx+A.ny<.5?3:2},{li:0});gozne(L,e[0],e[1],6.6,HIE,{li:0});L.ell(e[0],e[1],2,2,ELE,3,{li:-1,on:1})}
function orbita(L,E,w,fr){if(!E.orb)return;var T=E.em;[[0,150,66,0],[1.7,170,54,1],[3.2,134,78,2],[4.7,186,46,3]].forEach(function(q){var a=w+q[0],s=sin(a)>0;if(s!==!!fr)return;var x=cl(mz(T[6],T[9],(q[1]-150)/30)+cos(a)*q[2]*E.orb,16,248),y=q[1]+sin(a)*9;if(q[3]===0)tortolita(L,x,y,2,cos(a+.5)<0?1:0);else if(q[3]===1)arete(L,x,y-8,sin(a)*.6);else if(q[3]===2)foco(L,x,y,5.6,a,0,{});else tenis(L,x,y-18,cos(a)*5)})}
function hist3(st,f){return function(k){var g=f-k;if(st==="entra"&&g<4)g=4;return CIC[st]||g>=0?pose3(st,g):pose3("idle",md(g,12))}}
function cuerpo3(L,E,H,w){var h1=H(1.3),h2=H(2.4),z=E.cz,vx=cl(h1.cz.x-z.x,-14,14),vy=cl(h1.cz.y-z.y,-12,12),lg=[cl((h2.em[0]-E.em[0])*1.1,-24,24),cl((h2.em[1]-E.em[1])*.8,-16,16)],e=E.em,N=E.nu,x0=e[0],y0=e[1],se=fl(w*1.91+.01);z.w0=w;
 function lob(l,s){return l.map(function(q,i){return[x0+q[0]*N+vx*.12*i%3,y0+q[1]*mz(1,N,.5)+sin(w-i*.9+s)*.8,q[2]*(1+.05*sin(w+i*1.9+s))*N]})}
 nubeC(L,lob([[-86,-6,15],[-68,-18,20],[-44,-26,24],[-16,-30,26],[16,-30,26],[46,-26,24],[74,-18,20],[92,-5,15]],0),{b:-.4});
 if(E.noCuer!==1){var hk=z.hk;[[[-26,-22,7.4,-42,-46,7,-52,-68,5.6,-46,-84,4],6],[[42,-22,7,58,-44,6.6,66,-62,5]  ,5]].forEach(function(t){var p=t[0].slice();for(var i=0;i<p.length;i+=3){p[i]=x0+(t[0][0]+(p[i]-t[0][0])*hk)*mz(1,N,.6)+vx*.2*i/6;p[i+1]=mx(12,y0+t[0][1]+(p[i+1]-t[0][1])*hk+vy*.1*i/3)}if(hk>.1)cuerno(L,p,t[1],{on:z.car})})}
 capaV(L,E.cL,1,E,w,lg,4);capaV(L,E.cR,2,E,w,lg,4);orbita(L,E,w,0);
 if(E.bajo)E.bajo(L,E);embudo(L,E,w);orbita(L,E,w,1);
 [[-62,8,86,34,12,-3],[-40,10,80,32,11,-2],[-16,18,94,30,11,2],[14,20,84,34,12,2],[42,12,98,32,11,3],[66,8,92,34,12,4]].forEach(function(t,i){mechon(L,x0+t[0]*N,y0+t[1],t[2]*GR+sin(w-i)*.06,t[3]*N,t[4],SOM,2,{cu:t[5]+vx*.5,se:i+80})});
 nubeC(L,lob([[-38,4,17],[-18,13,14],[4,18,12],[27,15,13],[48,6,17],[-72,-4,25],[78,-4,24],[-52,-14,15],[60,-15,14]],3),{so:[2,5,1]});
 if(E.bI)brazoR(L,E.bI,se,-1);if(E.bD)brazoR(L,E.bD,se+7,1);
 E.m=cabeza3(L,z,{vx:vx,vy:vy,w:w});E.ca=cadena(L,z,vx+(E.jal?0:0),vy+(E.jal||0),E.jal);
 nubeC(L,lob([[-14,7,10],[2,12,11],[20,10,11],[32,4,9]],5),{so:[1,3,1]})}
function orillas3(L,E){neonO(L,{R:SOMN,lado:-1,u:.38,mi:5,se:3,no:[LUZ,COB,PLA,HIE,VID,FIL,ELE]});neonO(L,{R:ELE,lado:1,u:.5,mi:5,se:7,no:[LUZ,COB,PLA,HIE,VID,FIL,ELE]})}
function fase3(st,f,n){var E=pose3(st,f),L=lienzoM(),H;if(E.solo)E.solo(L,E);else{H=hist3(st,f);if(E.antes)E.antes(L,E);cuerpo3(L,E,H,E.w);orillas3(L,E)}oscurece(L,E.osc);if(E.sobre)E.sobre(L,E);return L}
var D3={};
function pose3(st,f){var n=NFR[st],w=f/n*TAU,E=base3(CIC[st]?w:0);E.w=CIC[st]?w:f*.5;E.sp=CIC[st]?f/n*2:f/6;return D3[st]?D3[st](f,n,E,w):E}
D3.idle=function(f,n,E,w){var i=md(fl(f+.01),12);E.cz.enc=[1,1,1,1,1,.35,1,1,1,1,1,1][i];E.cz.par=[0,0,0,0,0,0,0,0,.6,.9,.3,0][i];E.cz.par=[E.cz.par,E.cz.par];E.cz.mx=[.5,.5,.5,.4,.1,-.3,-.6,-.6,-.4,.1,.4,.5][i];return E};
D3.run=function(f,n,E,w){var b=sin(w),c=sin(w-1),d=sin(w*2);E.sp=f/12*3;E.em=[144+b*2,96+d*2,54,140+c*3,126+d*2,40,126+c*4,156+d,27,112-b*5,184,18,98-b*8,208,10,88-b*9,222,3];E.cz.x=162+b*2;E.cz.y=50+d*2.4;E.cz.a=.2+c*.05;E.cz.mx=.9;E.cz.my=.3;E.cz.ab=.35+.15*d;E.cz.enc=md(fl(f),12)===5?.35:1;
 E.cL=[50,84,104,100,8+c*4,158+d*4,56+c*4,194+d*4];E.cR=[184,100,232,86,166+c*5,198+d*4,226+c*5,170+d*5];E.ola=b*1.6;E.bI={h:[72,92],e:[32,112+c*4],m:[24,148+b*6],a:1.9,ap:.7};E.bD={h:[222,92],e:[246,122-c*4],m:[232,154+b*7],a:.9,ap:1.1};E.antes=function(L){velocidad(L,5,f/12,4,SOMN,{a:0,w:150,x:120,y:120})};E.sobre=function(L){var x=E.em[15];polvo(L,[x-4,220,4,x-14,216,4.6,x-22,219,3],f,POLN)};return E};
/* ── levanta la garra y le chupa la luz a las ventanas ── */
var AN3={em:[118,96,54,120,126,41,122,154,28,130,184,17,126,209,9,128,223,2.6],cz:{x:122,y:50,a:-.14,par:[0,0],cj:[1.8,1.8],mx:.9,my:-.2,ab:.5},bI:{e:[20,116],m:[34,152],a:1.6,ap:.8},bD:{h:[204,88],e:[240,74],m:[218,40],a:-1.5,ap:1.2},cL:[30,82,84,98,6,176,58,200],cR:[160,98,216,84,186,206,246,184],ola:.6,ven:.2},
 GO3={em:[146,102,54,146,130,42,138,156,28,126,184,18,112,208,10,106,223,3],cz:{x:164,y:62,a:.24,par:[0,0],cj:[2.2,2.2],mx:.8,my:.9,ab:1},bI:{h:[74,96],e:[28,102],m:[24,140],a:2.2,ap:.8},bD:{h:[220,100],e:[244,138],m:[232,186],a:1.5,ap:1.3},cL:[54,88,108,104,8,150,60,190],cR:[186,104,236,92,176,200,238,196],ola:-1,ven:.75};
function bola(L,x,y,r,f){L.ell(x,y,r+1.6,r+1.6,ELE,1,{li:0});L.ell(x,y,r,r,ELE,2,{li:-1,on:1});L.ell(x,y,r*.66,r*.66,ELE,3,{li:-1,on:1});L.ell(x-r*.1,y-r*.1,r*.36,r*.36,ELE,4,{li:-1,on:1});for(var i=0;i<3;i++){var a=f*1.7+i*2.1;rayoN(L,[x+cos(a)*r,y+sin(a)*r,x+cos(a+.5)*(r+9),y+sin(a+.5)*(r+9)],1.6,f*3+i,{am:3})}}
D3.tele=function(f,n,E,w){E=anima(E,[[-1,{}],[2.8,AN3,"o"],[8,AN3]],f);E.w=f*.6;if(f>1){var t=tiembla(f,1.4);E.cz.x+=t[0];E.cz.y+=t[1];E.bD.m[0]+=t[1]}E.cz.enc=f>3?(f%2?1:.5):1;E.sobre=function(L){if(f<2)return;var m=E.bD.m,r=[0,0,4,6,8,9.4,10.8,12][f];bola(L,m[0]+2,mx(18,m[1]-16),r,f);var q=[0,0,40,30,38,30,22,14][f];rafaga(L,m[0]+2,mx(18,m[1]-16),8,q,q+9,f,ELE,2);if(f>3){var c=f-4,i;for(i=0;i<4;i++){var u=md(i/4+c/4,1),x=mz(i%2?214:60,m[0],u),y=mz(168,m[1]-8,u);chispa_(L,x,y,3.4,LUZ)}}};return E};
D3.ata=function(f,n,E,w){E=anima(E,[[-1,{}],[2,AN3,"o"],[2.5,AN3],[3.4,entre(E,AN3,GO3,.4),"i"],[5,GO3,"o"],[6.8,GO3],[11.7,{},"io"]],f);E.w=f*.5;if(f===3)E.bD.m=[246,48],E.bD.e=[238,70];if(f===4)E.bD.m=[246,132],E.bD.e=[246,104];E.cz.enc=f===5?1:f===6?.35:1;
 E.antes=function(L){if(f>4&&f<9)grietas(L,226,221,8,38,4)};
 E.sobre=function(L){var m=E.bD.m;if(f===2)bola(L,m[0]+2,mx(18,m[1]-16),12,f);if(f===3)barrido(L,[176,22,1.4,214,14,7,240,34,10,250,64,8],ELE);if(f===4)barrido(L,[206,14,1.4,240,36,8,252,90,13,244,150,10],ELE);if(f===5||f===6){rayoN(L,[m[0],m[1]+8,m[0]-4,220],f===5?5:2.6,f,{am:5});if(f===5){destello(L,228,212,30,18,10,3,ELE);rafaga(L,228,212,12,20,44,3,ELE,3,-3.3,.2)}else rafaga(L,228,210,10,28,50,5,ELE,2,-3.2,.1);aroPiso(L,206,221,f===5?46:54,ELE,2,3,2)}};return E};
/* ── las dos garras al piso ── */
var EN3={em:[130,90,50,132,118,38,126,148,26,130,180,17,122,207,9,125,223,2.6],cz:{x:138,y:44,a:-.06,par:[0,0],cj:[.6,.6],mx:0,my:.8,ab:1},bI:{h:[62,84],e:[24,72],m:[44,34],a:-1.5,ap:1.3},bD:{h:[204,84],e:[242,72],m:[222,34],a:-1.6,ap:1.3},cL:[40,78,94,92,10,168,62,194],cR:[170,92,224,78,202,196,252,166],ola:1.2},
 CA3={em:[130,120,56,130,146,44,126,168,31,128,192,20,122,212,11,124,224,3.4],cz:{x:140,y:76,a:.08,par:[.3,.3],cj:[2.2,2.2],mx:0,my:1,ab:.6},bI:{h:[62,108],e:[20,142],m:[42,196],a:1.7,ap:1.3},bD:{h:[210,108],e:[246,142],m:[222,196],a:1.5,ap:1.3},cL:[40,106,94,120,6,190,64,216],cR:[172,120,228,106,202,216,256,188],ola:-1.4};
D3.atb=function(f,n,E,w){E=anima(E,[[-1,{}],[2,EN3,"o"],[2.9,EN3],[4,entre(E,EN3,CA3,.6),"i"],[5,CA3,"i"],[7,CA3],[11.7,{},"io"]],f);E.w=f*.5;if(f===5)E.cz.enc=.35;E.ven=f>4&&f<9?[.0,.9,.3,.7][f-5]:.62;E.antes=function(L){if(f>4&&f<10){grietas(L,44,221,7,34,2);grietas(L,222,221,7,34,5)}};
 E.sobre=function(L){if(f===4){barrido(L,[26,40,1.4,10,90,8,14,140,11,30,180,8],ELE);barrido(L,[238,40,1.4,254,90,8,250,140,11,234,180,8],ELE)}if(f>4&&f<9){var k=f-5;[[44,1],[220,-1]].forEach(function(q,i){if(!k){destello(L,q[0],216,28,13,9,3+i,ELE);aroPiso(L,q[0]+q[1]*8,221,40,ELE,3,3+i,2.2)}var a=q[0]+q[1]*[6,24,44,62][k],b=q[0]+q[1]*[34,56,72,84][k];rayoN(L,[a,219,b,221],[3.4,3,2.4,1.6][k],f+i*3,{am:6});var e=i?257:7;if(k<3)rayoN(L,[q[0],217,e,212-k*4],2.4-k*.4,f+i*5+2,{am:5});if(k)aroPiso(L,q[0]+q[1]*10,220,40+k*9,ELE,1,f+i,1.4)});if(f===8){destello(L,132,214,24,16,9,4,ELE);rafaga(L,132,212,10,20,40,4,ELE,3,-3,-.1)}}};return E};
/* ── se traga la luz de toda la ciudad… y se la regresa ── */
var CH3={em:[128,104,60,130,132,44,126,158,30,128,186,18,122,209,10,125,223,3],cz:{x:138,y:54,a:.0,par:[0,0],cj:[-.6,-.6],mx:0,my:.6,ab:1.2},bI:{h:[60,96],e:[26,128],m:[74,136],a:.2,ap:.8},bD:{h:[206,96],e:[240,128],m:[190,136],a:2.9,ap:.8},ola:-.6},
 NE3={em:[128,108,56,130,134,42,126,160,29,128,186,18,122,209,10,125,223,3],cz:{x:138,y:60,a:.1,par:[1,1],cj:[2,2],mx:0,my:.6,ab:0},bI:{h:[60,100],e:[28,134],m:[84,146],a:.1,ap:.4,g:2},bD:{h:[206,100],e:[238,134],m:[180,146],a:3,ap:.4,g:2},ola:-1},
 TR3={em:[128,92,58,132,120,44,124,150,30,132,182,19,120,208,10,125,223,3],cz:{x:138,y:46,a:-.08,par:[0,0],cj:[2.2,2.2],mx:0,my:0,ab:1.2},bI:{h:[58,86],e:[18,84],m:[26,42],a:-1.7,ap:1.4,g:4},bD:{h:[208,86],e:[248,84],m:[238,42],a:-1.4,ap:1.4,g:4},cL:[40,80,94,94,6,164,58,198],cR:[170,94,224,80,206,200,258,162],ola:1.6};
D3.esp=function(f,n,E,w){E=anima(E,[[-1,{}],[1.2,CH3,"o"],[1.6,CH3],[3,NE3,"i"],[3.4,NE3],[4,TR3,"o"],[8,TR3],[9.5,entre(E,{},NE3,.5)],[11.7,{},"io"]],f);E.w=f*.6;E.osc=[0,0,1,2,0,1,0,1,0,1,0,0][f];E.pre=[.62,.36,.12,0,1,.1,.7,1,.4,.1,.3,.5][f];E.cz.enc=[1,1,.3,.11,1,1,1,1,1,.3,1,1][f];
 if(f>3&&f<9){var t=tiembla(f,1.8);E.cz.x+=t[0];E.cz.y+=t[1];E.em[0]+=t[1];E.cz.car=function(){return 1}}E.antes=function(L){if(f>3&&f<9){var q=[0,2,4,1,3][f-4];rafaga(L,134,70,14,88+q*3,122+q*4,q+1,ELE,f===4||f===7?2:1)}};
 E.sobre=function(L){if(f===1||f===2)for(var i=0;i<8;i++){var u=md(i*.37+f*.3,1),s=i%2?1:-1,x=mz(132+s*96,E.cz.x,u),y=mz(190-i*6,E.cz.y+16,u);chispa_(L,x,y,mz(4.4,2.6,u),LUZ)}if(f===4||f===7)recolor(L,SOM,ELE,-1,2);
  if(f>3&&f<9){var q=f-4;for(i=0;i<5;i++)if(md(i+q,5)<3){var x=26+i*52+(hh(q,i,2)-.5)*18;if(ab(x-126)<18)x+=30;var X=cl(x+(hh(q,i,4)-.5)*34,12,250);rayoN(L,[x,112+hh(q,i,3)*10,X,220],3.4,q*3+i,{am:8});rafaga(L,X,218,5,4,14,q,ELE,3,-2.9,-.2)}}};return E};
D3.tired=function(f,n,E,w){var b=sin(w),c=sin(w-.9),d=sin(w-1.8),en=[.9,.9,.2,.9,.4,.4,.1,.4,.9,.9][md(fl(f+.01),10)];E.sp=f/10;E.em=[128,132+b*2,56,132+c*2,156+b,46,130+d*2,178,34,124,198,24,128,214,15,124,224,7];E.cz.x=148+c;E.cz.y=92+b*3;E.cz.a=.32+c*.04;E.cz.par=[.55,.55];E.cz.cj=[-1.6,-1.6];E.cz.mx=.2;E.cz.my=.9;E.cz.ab=.3+.16*b;E.cz.sm=-.8;E.cz.enc=en;E.ven=.1+.1*en;E.orb=.8;E.cz.hk=.9;
 E.cL=[40,120,94,134,10,206+c,68,222];E.cR=[172,134,228,120,200,222,252,206+c];E.ola=c*.3;E.bI={h:[62,124],e:[26,154+b],m:[34,200+b],a:1.5,ap:.5,g:1.4+1.2*en};E.bD={h:[210,124],e:[242,152+b],m:[234,200+b],a:1.7,ap:.5,g:1.4+1.2*en};return E};
var HI3={em:[112,96,56,122,122,42,130,152,28,134,182,17,126,208,9,125,223,2.6],cz:{x:108,y:52,a:-.36,par:[.9,.9],ri:0,cj:[2,2],mx:-.6,my:-.4,ab:.9,sm:-.8,ast:1.5},bI:{h:[46,92],e:[18,70],m:[38,36],a:-1.2,ap:1.3},bD:{h:[196,90],e:[234,72],m:[246,112],a:.4,ap:1.3},cL:[24,82,78,98,14,188,76,206],cR:[156,98,210,84,204,206,256,172],ola:1.6};
D3.hit=function(f,n,E,w){E=anima(E,[[-1,{}],[0,HI3,"o"],[1.2,HI3],[3.8,{},"io"]],f);E.w=f*.8;E.cz.enc=[.35,1,.35,1][f];E.pre=[.1,.6,.3,.62][f];E.sobre=function(L){if(f<2)rafaga(L,E.cz.x+30,E.cz.y-4,10,f?16:10,f?36:28,2,ELE,4)};return E};
/* ── se jala su propia cadenita: clic, clic ── */
D3.burla=function(f,n,E,w){var m=f>1&&f<11,on=[1,1,1,0,0,1,1,0,1,1,1,1][f],ja=[0,0,3,9,3,8,2,8,2,0,0,0][f],BU={cz:{x:134,y:49,a:-.06,cj:[-.6,-.6],mx:.5,my:1,ab:.12},bD:{h:[206,92],e:[214,142],m:[154,140+ja],a:-2.6,ap:.25},bI:{e:[24,126],m:[58,146],a:-.3,ap:.7}};E=anima(E,[[-1,{}],[1.8,BU,"io"],[9.6,BU],[11.8,{},"io"]],f);E.w=f*.5;E.cz.enc=on?1:.16;E.pre=on?null:.05;E.jal=m?ja:0;if(on&&f>4&&f<10){E.cz.ab=.7+.2*(f%2);E.cz.par=[.95,.95];E.cz.ri=1;E.cz.y-=f%2?2:0}if(!on)E.osc=1;return E};
/* ── la nube se traga al carnero; de arriba baja un foco, se enrosca y prende ── */
D3.entra=function(f,n,E,w){if(f<4){E.solo=function(L){var F=base2(0);F=anima(F,[[0,{cz:{a:-.3,par:[0,0],cj:[-1.6,-1.6],ab:.5,my:-.8}}],[2,{ru:[86,128],ch:[142,96],cz:{x:172,y:80,a:-.6,par:[0,0],cj:[-1.6,-1.6],ab:1,hk:.8},p:[[186,170],[150,180],[104,204],[76,200]],co:[[-14,-20],[-20,-44],[0,-60],[18,-50]]},"i"],[3,{ru:[112,120],ch:[144,104],cz:{x:154,y:92,a:-.8,k:.7,par:[1,1],hk:.5,ab:1},nu:1.1,p:[[160,150],[146,156],[126,166],[112,160]],co:[[-8,-16],[-10,-30],[2,-38],[12,-30]]},"i"]],f);F.esc=-1;F.w=f;F.foc=[1,.35,1,0][f];if(f>1)F.cz.RO=ELE;
   if(f){var Q=base3(0);Q.w=f;Q.sp=f*.4;Q.em=[128,mz(200,130,f/3),mz(26,62,f/3),130,mz(208,154,f/3),mz(20,46,f/3),126,mz(214,176,f/3),mz(14,32,f/3),128,mz(218,196,f/3),mz(9,20,f/3),122,mz(221,212,f/3),mz(6,11,f/3),125,224,3];embudo(L,Q,f)}
   var J=jun2(F);cuerpo2(L,F,J,function(){return J},f);orillas2(L,F,J);if(f>1)[0,1,2].forEach(function(i){var a=-2.6+i*1;rayoN(L,[128+cos(a)*50,110+sin(a)*40,cl(128+cos(a)*112,8,254),mx(8,110+sin(a)*92)],2.6,f*3+i,{am:7,pu:1})});if(f===3){recolor(L,SOM,ELE,-1,3);polvo(L,[50,214,9,90,204,12,130,214,10,176,204,12,212,214,9],f,POLN)}};return E}
 var i=cl(fl(f-4+.01),0,9),g=[.42,.62,.82,.96,1.06,1.03,1,1,1,1][i],yb=[17,20,26,34,42,48,47,47,47,47][i],T=base3(0),u=mn(1,[.0,.1,.3,.62,.95,1.08,1.03,1,1,1][i]);E.nu=g;E.cz.y=yb;E.cz.k=[.28,.4,.58,.78,.94,1.05,1,1,1,1][i];E.cz.ro=-i*1.9;E.cz.enc=[0,0,0,0,0,0,.35,.1,1,1][i];E.cz.cad=i<5?.3:1;E.cz.ast=i<6?0:1;E.cz.hk=[0,0,.2,.5,.8,1.05,1,1,1,1][i];E.pre=[0,0,0,0,0,0,.1,.05,.8,null][i];E.cz.par=i<8?[0,0]:[0,0];E.cz.ab=i===8?1:.12;if(i===8)E.cz.y-=3;
 ["cL","cR"].forEach(function(k){var q=T[k].slice(),z;for(z=0;z<8;z+=2){q[z]=mz(128,q[z],mx(.12,u));q[z+1]=mz(110,q[z+1],mx(.08,u))}E[k]=q});E.em=E.em.map(function(v,z){return z%3===2&&z<9?v*mn(1.1,g+.2):v});E.w=(f-13)*.5;E.orb=u>.6?u:0;
 if(i<5){E.bI=E.bD=null}else if(i<7){E.bI.m=i===5?[18,70]:[40,130];E.bI.e=[14,100];E.bI.a=i===5?-1.6:1;E.bD.m=i===5?[246,70]:[222,130];E.bD.e=[250,100];E.bD.a=i===5?-1.5:2}
 E.sobre=function(L){if(i<2){polvo(L,[50,216,10-i*2,92,208,12-i*3,130,216,10-i*2,176,208,12-i*3,212,216,10-i*2],f,POLN)}if(i===5)[E.bI.m,E.bD.m].forEach(function(m){rafaga(L,m[0],m[1],8,12,24,f,ELE,3)});if(i===8){rafaga(L,E.cz.x,E.cz.y,14,42,56,f,LUZ,3,-3.3,.3);aroPiso(L,132,221,92,LUZ,2,3,2)}};return E};
/* ── se prenden todas las ventanas, tibias; y se va quedando dormido sobre la ciudad ── */
var KA3={cz:{x:136,y:44,a:-.12,par:[0,0],cj:[-1.6,-1.6],mx:0,my:-.4,ab:.6,sm:-.3},em:[128,94,55],ola:1},KB3={cz:{x:138,y:58,a:.04,par:[0,0],cj:[-1.4,-1.4],mx:.1,my:.6,ab:.1,sm:1.4},em:[128,108,56,130,134,43,126,160,29,128,186,19,122,209,11,125,223,4],bI:{h:[60,102],e:[30,136],m:[72,160],a:.2,ap:.5,g:2},bD:{h:[206,102],e:[236,136],m:[192,160],a:2.9,ap:.5,g:2},ola:0},
 KC3={em:[128,186,50,128,196,44,128,204,38,128,212,32,128,218,26,128,223,22],cz:{x:144,y:148,a:.42,par:[1,1],ri:1,cj:[-1,-1],ab:0,sm:1.4,ast:0,hk:.6},cL:[46,176,96,184,8,214,70,222],cR:[164,184,216,176,190,222,254,214],bI:{h:[60,180],e:[30,196],m:[40,210],g:0},bD:{h:[206,180],e:[232,196],m:[220,210],g:0},ola:0,nu:.86,orb:0};
D3.ko=function(f,n,E,w){E=anima(E,[[-1,{}],[1.4,KA3,"o"],[2,KA3],[4,KB3,"io"],[7,KB3],[10,KC3,"i"],[10.6,KC3],[12,KC3]],f);E.w=f<9?f*.4:3.6;E.orb=f<8?1:0;E.cz.enc=[.3,1,.3,1,1,1,1,1,1,.35,.35,.16][f];E.pre=[.2,.6,.1,.4,.7,1,1,1,.6,.3,.12,.05][f];if(f>5)E.cz.par=[1,1],E.cz.ri=1;if(f>8)E.osc=1;if(f>9)E.cz.hk=.6;
 E.sobre=function(L){if(f>3&&f<8){recolor(L,SOM,TIB,-1,2);recolor(L,SOM,TIB,-1,1);if(f>4)rafaga(L,E.cz.x,E.cz.y,14,44,f%2?60:54,f%2,LUZ,3,-3.3,.3)}};return E};
/* ═════════ REGISTRO ═════════ */
function suelo(L){for(var i=227*L.w;i<L.r.length;i++){L.r[i]=undefined;L.k[i]=0}}
function fin(L){suelo(L);return L.junta([LUZ,ELE,FIL,BOC,TINTA,PLA],2).sal()}
var VUE={tele:[.5,1],esp:[.334,.75]};
function NF(D){var r={idle:12};for(var k in NFR)if(D[k])r[k]=NFR[k];return r}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,tired:7,hit:12,burla:10,entra:11,ko:7};
TALLER.apagon={fases:[
 {w:264,h:232,ox:132,oy:224,cara:[155,111],nf:NF(D1),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase1(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[198,109],nf:NF(D2),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase2(st,f,n))}},
 {w:264,h:232,ox:132,oy:224,cara:[139,49],nf:NF(D3),cps:CPS,vuelta:VUE,u:30,dibuja:function(st,f,n){return fin(fase3(st,f,n))}}
]};
})();
