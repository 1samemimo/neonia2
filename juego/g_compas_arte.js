/* NEONIA · ARTE DE LOS COMPAÑEROS
   Los 15 bichos dibujados dos veces: `gran` (108×108, tarjetas y vitrina) y `mini` (36×36, partida). Son dos dibujos, no uno estirado.
   Cómo está hecho:
   · Cada pieza nace como silueta (curva cerrada, mechones, tubo) y la luz se corta por planos según qué tan cerca está de su orilla:
     arriba a la izquierda pega la luz, abajo a la derecha cae la sombra. Nada de degradado ni de esfera.
   · Cada material trae su rampa de 5 tonos (sombra a violeta, luz a amarillo). Por fuera va tinta casi negra; por dentro, el tono hondo del
     propio material, y cada pieza echa sombra sobre la de abajo.
   · Los patrones (greca, tira de papel, escama, bordado) cambian el material sin perder la luz que ya tenía el cuerpo.
   · Estados: idle, run, gracia y triste, 6 cuadros cada uno y todos cierran. `quieto` es el idle sin parpadeo. */
(function(N){"use strict";
if(!N.COMPAS||typeof PX==="undefined")return;
var AR=N.COMPAS.ARTE=N.COMPAS.ARTE||{},m=Math,TAU=m.PI*2,RD=m.PI/180,ab=m.abs,fl=m.floor,rd=m.round;
function sn(v){return m.sin(v*TAU)}
function cs(v){return m.cos(v*TAU)}
function cl(v,a,b){return v<a?a:v>b?b:v}
function mz(a,b,t){return a+(b-a)*t}
function hs(i,k){var h=m.imul((i|0)+7,374761393)+m.imul((k|0)+3,668265263)|0;h=m.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
/* ================= COLOR ================= */
function h2(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function pk(h){var c=h2(h);return(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0}
function tw(h,t,a){var d=((t-h+540)%360)-180;return h+(d<0?-1:1)*m.min(ab(d),a)}
/* rampa: 0 hondo (línea interior) · 1 sombra · 2 base · 3 luz · 4 brillo */
function rampa(b){if(b.pop)return b;var q=PX.toHsv(b),h=q[0],s=q[1],v=q[2],g=s<12;if(g)h=250;
 return[PX.hsv(tw(h,262,g?0:34),m.min(88,s+(g?22:16)),v*.34),PX.hsv(tw(h,262,g?0:17),m.min(90,s*1.03+(g?12:9)),v*.64),b,PX.hsv(tw(h,54,g?0:12),s*.8,m.min(100,v+(100-v)*.42+3)),PX.hsv(tw(h,54,g?0:22),s*.44,m.min(100,v+(100-v)*.78+6))]}
function paleta(o){var k,n=2,L=[0,0,0,0,0],id={K:1},i,C;for(i=0;i<5;i++)L.push(pk("#07050e"));for(k in o){id[k]=n++;var r=rampa(o[k]);for(i=0;i<5;i++)L.push(pk(r[i]))}C=new Uint32Array(L);return{id:id,C:C}}
/* ================= CURVAS ================= */
/* pasa por los puntos; k = índices que son esquina viva */
function cur(p,ce,k){var L=p.length/2,o=[],i,j,q,n=ce?L:L-1;function X(i){return p[((i%L)+L)%L*2]}function Y(i){return p[((i%L)+L)%L*2+1]}function es(i){return k&&k.indexOf(((i%L)+L)%L)>=0}
 for(i=0;i<n;i++){var x0=X(i),y0=Y(i),x1=X(i+1),y1=Y(i+1),dx=x1-x0,dy=y1-y0,d=m.sqrt(dx*dx+dy*dy)||1e-6,ax=dx,ay=dy,bx=dx,by=dy;
  if(!(es(i)||!ce&&i===0)){ax=x1-X(i-1);ay=y1-Y(i-1);q=m.sqrt(ax*ax+ay*ay)||1e-6;ax*=d/q;ay*=d/q}
  if(!(es(i+1)||!ce&&i===L-2)){bx=X(i+2)-x0;by=Y(i+2)-y0;q=m.sqrt(bx*bx+by*by)||1e-6;bx*=d/q;by*=d/q}
  var N0=cl(m.ceil(d/2.4),1,9);for(j=0;j<N0;j++){var t=j/N0,a=t*t,b=a*t,h1=2*b-3*a+1,h3=b-2*a+t,h4=b-a;o.push(h1*x0+(1-h1)*x1+h3*ax+h4*bx,h1*y0+(1-h1)*y1+h3*ay+h4*by)}}
 if(!ce)o.push(p[p.length-2],p[p.length-1]);return o}
function cur3(p){var L=p.length/3,o=[],i,j,c;function V(i,c){return p[cl(i,0,L-1)*3+c]}
 for(i=0;i<L-1;i++){var d=m.hypot(V(i+1,0)-V(i,0),V(i+1,1)-V(i,1)),N0=cl(m.ceil(d/2.6),1,8);for(j=0;j<N0;j++){var t=j/N0;for(c=0;c<3;c++){var a=V(i-1,c),b=V(i,c),e=V(i+1,c),f=V(i+2,c);o.push(.5*(2*b+(e-a)*t+(2*a-5*b+4*e-f)*t*t+(3*b-a-3*e+f)*t*t*t))}}}
 o.push(p[p.length-3],p[p.length-2],p[p.length-1]);return o}
/* dos huesos: hombro, pie, largos y hacia dónde dobla */
function ik(ax,ay,bx,by,l1,l2,s){var dx=bx-ax,dy=by-ay,d=m.sqrt(dx*dx+dy*dy)||1e-6,e=cl(d,ab(l1-l2)+.01,l1+l2-.01),a=(l1*l1-l2*l2+e*e)/(2*e),h=m.sqrt(m.max(0,l1*l1-a*a));return[ax+dx/d*a-dy/d*h*s,ay+dy/d*a+dx/d*h*s]}
/* ================= LIENZO ================= */
var LX=[],LY=[];(function(){for(var i=0;i<24;i++){LX.push(rd(-.62*i));LY.push(rd(-.785*i))}LY[1]=-1})();
function Z(w,h,p){var n=w*h;this.W=w;this.H=h;this.pl=p;this.M=new Uint8Array(n);this.T=new Uint8Array(n);this.G=new Uint8Array(n);this.O=new Uint8Array(n);this.K=new Uint8Array(n);this.B=new Uint8Array(n);this.U=new Float32Array(n);this.V=new Float32Array(n);this.D=new Float32Array(n);this.ng=0;this.gn={};this.A=[1,0,0,1,0,0];this.x0=w;this.y0=h;this.x1=-1;this.y1=-1}
var P=Z.prototype;
P.xy=function(x,y){var A=this.A;return[A[0]*x+A[2]*y+A[4],A[1]*x+A[3]*y+A[5]]};
P.tp=function(p){var A=this.A,o=new Array(p.length);for(var i=0;i<p.length;i+=2){o[i]=A[0]*p[i]+A[2]*p[i+1]+A[4];o[i+1]=A[1]*p[i]+A[3]*p[i+1]+A[5]}return o};
/* ejes propios: origen, giro y escala (gira la geometría, nunca la imagen) */
P.en=function(x,y,g,fn,sx,sy){var s=this.A,q=this.xy(x,y),k=(g||0)*RD,c=m.cos(k),n=m.sin(k);sx=sx||1;sy=sy||ab(sx);this.A=[(s[0]*c+s[2]*n)*sx,(s[1]*c+s[3]*n)*sx,(-s[0]*n+s[2]*c)*sy,(-s[1]*n+s[3]*c)*sy,q[0],q[1]];fn.call(this,this);this.A=s;return this};
P.n=function(){var w=this.W;for(var y=this.y0;y<=this.y1;y++)this.K.fill(0,y*w+this.x0,y*w+this.x1+1);this.x0=w;this.y0=this.H;this.x1=-1;this.y1=-1;return this};
P._b=function(a,y,b){if(a<this.x0)this.x0=a;if(b>this.x1)this.x1=b;if(y<this.y0)this.y0=y;if(y>this.y1)this.y1=y};
P._r=function(q,v){var w=this.W,h=this.H,K=this.K,a=1e9,b=-1e9,i,j,n=q.length,y;v=v==null?1:v;for(i=1;i<n;i+=2){if(q[i]<a)a=q[i];if(q[i]>b)b=q[i]}
 for(y=m.max(0,fl(a));y<=m.min(h-1,m.ceil(b));y++){var yc=y+.5,X=[];for(i=0,j=n-2;i<n;j=i,i+=2){var ay=q[j+1],by=q[i+1];if((ay>yc)!==(by>yc))X.push(q[j]+(yc-ay)*(q[i]-q[j])/(by-ay))}
  if(X.length===2){if(X[0]>X[1]){j=X[0];X[0]=X[1];X[1]=j}}else if(X.length>2)X.sort(function(p,r){return p-r});for(i=0;i+1<X.length;i+=2){var x0=m.max(0,m.ceil(X[i]-.5)),x1=m.min(w-1,m.ceil(X[i+1]-.5)-1);if(x1<x0)continue;K.fill(v,y*w+x0,y*w+x1+1);if(v)this._b(x0,y,x1)}}return this};
P.f=function(p,k){return this._r(this.tp(cur(p,1,k)))};/* forma suave */
P.p=function(p){return this._r(this.tp(p))};/* forma con filo */
P.x=function(p,k){return this._r(this.tp(k===0?p:cur(p,1,k)),0)};/* quita */
P.e=function(x,y,rx,ry,g){var n=m.max(10,rd((rx+ry)*1.6)),o=[],c=m.cos((g||0)*RD),s=m.sin((g||0)*RD);for(var i=0;i<n;i++){var a=(i+.5)/n*TAU,u=m.cos(a)*rx,v=m.sin(a)*(ry||rx);o.push(x+u*c-v*s,y+u*s+v*c)}return this._r(this.tp(o))};
/* mechón: base (x,y), rumbo g en grados (0 derecha, -90 arriba), largo, medio ancho y cuánto se ladea la punta */
P.m=function(x,y,g,L,w,c){var a=g*RD,dx=m.cos(a),dy=m.sin(a),nx=-dy,ny=dx;c=c||0;return this.p([x-nx*w-dx*2.6,y-ny*w-dy*2.6,x+dx*L*.5-nx*w*.6+nx*c*.35,y+dy*L*.5-ny*w*.6+ny*c*.35,x+dx*L+nx*c,y+dy*L+ny*c,x+dx*L*.45+nx*w*.75+nx*c*.35,y+dy*L*.45+ny*w*.75+ny*c*.35,x+nx*w-dx*2.6,y+ny*w-dy*2.6])};
/* fila de mechones sobre una curva: salen hacia la izquierda del recorrido, girados da grados */
var JT=[1,.66,1.16,.8,1.05,.6,1.2,.74];
P.me=function(p,n,L,w,da,c,j0){var q=cur(p,0),S=[0],i,k=0;for(i=2;i<q.length;i+=2)S.push(S[S.length-1]+m.hypot(q[i]-q[i-2],q[i+1]-q[i-1]));var T=S[S.length-1];for(i=0;i<n;i++){var d=T*(i+.5)/n;while(k<S.length-2&&S[k+1]<d)k++;var u=(d-S[k])/((S[k+1]-S[k])||1),x=mz(q[k*2],q[k*2+2],u),y=mz(q[k*2+1],q[k*2+3],u),g=m.atan2(q[k*2+3]-q[k*2+1],q[k*2+2]-q[k*2])/RD-90;this.m(x,y,g+(da||0),L*JT[(i+(j0||0))%8],w,c||0)}return this};
/* tubo de grosor variable: [x,y,r,…]. Guarda u (a lo largo) y v (a lo ancho) para anillos y franjas */
P.t=function(p){var A=this.A,k=m.sqrt(ab(A[0]*A[3]-A[1]*A[2])),q=cur3(p),i,w=this.W,h=this.H,K=this.K,U=this.U,V=this.V,D=this.D,T=0,ac=0;
 for(i=0;i<q.length;i+=3){var c=this.xy(q[i],q[i+1]);q[i]=c[0];q[i+1]=c[1];q[i+2]=m.max(.3,q[i+2]*k);if(i)T+=m.hypot(q[i]-q[i-3],q[i+1]-q[i-2])}T=T||1;
 for(i=0;i+5<q.length;i+=3){var x1=q[i],y1=q[i+1],r1=q[i+2],x2=q[i+3],y2=q[i+4],r2=q[i+5],dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6,l=m.sqrt(l2),R=m.max(r1,r2),X0=m.max(0,fl(m.min(x1,x2)-R)),X1=m.min(w-1,m.ceil(m.max(x1,x2)+R)),Y0=m.max(0,fl(m.min(y1,y2)-R)),Y1=m.min(h-1,m.ceil(m.max(y1,y2)+R));
  for(var y=Y0;y<=Y1;y++)for(var x=X0;x<=X1;x++){var px=x+.5-x1,py=y+.5-y1,t=(px*dx+py*dy)/l2;t=t<0?0:t>1?1:t;var ex=px-dx*t,ey=py-dy*t,r=r1+(r2-r1)*t,d=(ex*ex+ey*ey)/(r*r);if(d>1)continue;var j=y*w+x;if(K[j]&&d>=D[j])continue;K[j]=1;D[j]=d;U[j]=(ac+t*l)/T;V[j]=(px*-dy+py*dx)/l/r;if(x<this.x0)this.x0=x;if(x>this.x1)this.x1=x;if(y<this.y0)this.y0=y;if(y>this.y1)this.y1=y}ac+=l}return this};
P.gi=function(g){if(g==null)return++this.ng;return this.gn[g]||(this.gn[g]=++this.ng)};
P.set=function(a){var o=0,id=this.pl.id,r={};a.forEach(function(k){r[id[k]]=1});return r};
/* escribe la pieza.  t tono base · l ancho de luz · h de brillo · d de sombra · dd de lo hondo · z:[alto,paso] orilla de sombra en picos (pelo)
   f(x,y,u,v,t) tono propio · mm(x,y,u,v) material propio · on:[materiales] solo encima · og:"grupo" · dt sube/baja tono · re cambia material y deja la luz
   g grupo (sin línea entre ellas) · s línea con lo de abajo (1 honda, 2 tinta, 0 nada) · c sombra que echa · bajo solo donde está vacío · nol sin contorno */
P.w=function(mat,o){o=o||{};var w=this.W,h=this.H,K=this.K,M=this.M,T=this.T,G=this.G,id=this.pl.id,mi=id[mat]||0,on=o.on&&this.set(o.on),og=o.og!=null?this.gn[o.og]||999:0,enc=!!(on||og),g=enc&&o.g==null?0:this.gi(o.g),
  l=o.l!=null?o.l:enc?0:2,hi=o.h||0,d=o.d!=null?o.d:enc?0:3,dd=o.dd||0,t0=o.t==null?2:o.t,zz=o.z,sp=o.s!=null?o.s:enc?0:1,ca=o.c!=null?o.c:enc?0:1,x,y,i,k,A=m.min(23,m.ceil(m.max(l,hi)+(zz?zz[0]*1.4:0))),Bm=m.min(23,m.ceil(m.max(d,dd)+(zz?zz[0]*1.4:0))),fx=o.f||o.mm;
 var X0=this.x0,X1=this.x1,Y0=this.y0,Y1=this.y1;if(X1<X0)return this;
 if(ca)for(y=m.max(0,Y0);y<=m.min(h-1,Y1+ca);y++)for(x=m.max(0,X0-ca);x<=m.min(w-1,X1+ca);x++){i=y*w+x;if(K[i]||!M[i]||g&&G[i]===g||T[i]<2)continue;for(k=1;k<=ca;k++)if(y-k>=0&&x-k>=0&&K[i-k*w-k]||y-k>=0&&K[i-k*w]){T[i]--;break}}
 if(sp)for(y=m.max(0,Y0-1);y<=m.min(h-1,Y1+1);y++)for(x=m.max(0,X0-1);x<=m.min(w-1,X1+1);x++){i=y*w+x;if(K[i]||!M[i]||g&&G[i]===g)continue;if(x>0&&K[i-1]||x<w-1&&K[i+1]||y>0&&K[i-w]||y<h-1&&K[i+w]){if(sp===2)M[i]=1;T[i]=0;this.B[i]=0}}
 for(y=Y0;y<=Y1;y++)for(x=X0;x<=X1;x++){i=y*w+x;if(!K[i])continue;if(on&&!on[M[i]])continue;if(og&&G[i]!==og)continue;if(o.bajo&&M[i])continue;
  if(o.dt){T[i]=cl(T[i]+o.dt,o.mn||0,o.mx==null?4:o.mx);continue}if(o.re){M[i]=mi;if(o.t!=null)T[i]=o.t;continue}
  var a=99,b=99,X,Y,ja=0,jb=0;if(zz){var ph=(x*.785-y*.62)/zz[1],pi=fl(ph),pf=ph-pi;ja=zz[0]*pf*(.4+1*hs(pi,3));jb=zz[0]*pf*(.4+1*hs(pi,9))}
  for(k=1;k<=A;k++){X=x+LX[k];Y=y+LY[k];if(X<0||Y<0||!K[Y*w+X]){a=k;break}}for(k=1;k<=Bm;k++){X=x-LX[k];Y=y-LY[k];if(X>=w||Y>=h||!K[Y*w+X]){b=k;break}}
  var t=t0;if(dd&&b<=dd)t=t0-2;else if(hi&&a<=hi)t=t0+2;else if(d&&b<=d+jb&&!(l&&a<b*.6))t=t0-1;else if(l&&a<=l+ja)t=t0+1;
  if(o.f){var q=o.f(x+.5,y+.5,this.U[i],this.V[i],t);if(q!=null)t=q}T[i]=t<0?0:t>4?4:t;M[i]=o.mm?id[o.mm(x+.5,y+.5,this.U[i],this.V[i])]||mi:mi;if(g)G[i]=g;this.O[i]=o.nol?0:1;this.B[i]=0}
 return this};
/* recorre lo ya pintado de un grupo: fn(x,y,tono) → tono, [material,tono] o nada */
P.k=function(og,on,fn){var w=this.W,g=og==null?0:this.gn[og]||999,s=on&&this.set(on),id=this.pl.id,q=[0,0];for(var y=0;y<this.H;y++)for(var x=0;x<w;x++){var i=y*w+x;if(!this.M[i]||g&&this.G[i]!==g||s&&!s[this.M[i]])continue;var r=fn(x+.5,y+.5,this.T[i],i);if(r==null)continue;if(r.pop){this.M[i]=id[r[0]];if(r[1]!=null)this.T[i]=cl(r[1],0,4)}else this.T[i]=cl(r,0,4)}return this};
/* pluma: raíz (x,y), rumbo g, largo, medio ancho, c curva. o: {g grupo, t tono, tip material de la punta, tl cuánto mide, ba:[material,paso,ancho] barras, rq material del cañón} */
P.pl_=function(x,y,g,L,w,mat,o){o=o||{};var c=o.c||0,s=this,a=o.ro?1:0,gg=o.g||"_p"+(this.np=(this.np||0)+1);s.en(x,y,g,function(){function Y(u){return c*u*u}
  s.n().f([-1,-w*.3,L*.3,-w*.86+Y(.3),L*.72,-w*.96+Y(.72),L*(a?.95:.93),-w*.42+Y(.94),L,Y(1),L*(a?.95:.86),w*.52+Y(.9),L*.62,w*.92+Y(.62),L*.25,w*.72+Y(.25),-1,w*.3],a?null:[4]).w(mat,{t:o.t,l:o.l==null?1.2:o.l,d:o.d==null?w*.75:o.d,g:gg,s:o.s,c:o.c2,h:o.h});
  if(o.tip)s.n().p([L*(1-(o.tl||.3)),-w*2,L*1.2,-w*2,L*1.2,w*2,L*(1-(o.tl||.3)),w*2,L*(1-(o.tl||.3)-.08),0]).w(o.tip,{og:gg,re:1});
  if(o.ba)for(var k=0;k<4;k++){var q=L*(o.ba[3]||.34)+k*o.ba[1];if(q<L*.95)s.n().p([q,-w*2,q+o.ba[2],-w*2,q+o.ba[2]+1,w*2,q+1,w*2]).w(o.ba[0],{og:gg,re:1})}
  if(o.rq!==0)s.r([1,Y(0),L*.45,Y(.45),L*.86,Y(.86)],o.rq&&o.rq!==1?o.rq:null,o.rq&&o.rq!==1?2:null,{og:gg,dt:o.rq&&o.rq!==1?0:(o.rd||-1)})});return this};
/* línea de un pixel, sin escalones dobles */
P.r=function(p,mat,t,o){o=o||{};var q=this.tp(o.p?p:cur(p,o.ce||0,o.k)),L=[],i,j,w=this.W,on=o.on&&this.set(o.on),og=o.og!=null?this.gn[o.og]||999:0,mi=mat&&this.pl.id[mat];
 for(i=0;i+3<q.length;i+=2){var n=m.max(1,m.ceil(m.hypot(q[i+2]-q[i],q[i+3]-q[i+1])*2));for(j=0;j<=n;j++){var X=fl(mz(q[i],q[i+2],j/n)),Y=fl(mz(q[i+1],q[i+3],j/n)),e=L.length;if(e&&L[e-1][0]===X&&L[e-1][1]===Y)continue;if(e>1&&ab(L[e-2][0]-X)===1&&ab(L[e-2][1]-Y)===1)L.pop();L.push([X,Y])}}
 for(i=0;i<L.length;i++)for(j=0;j<(o.w||1);j++){var x=L[i][0]+(o.vz?0:j),y=L[i][1]+(o.vz?j:0);if(x<0||y<0||x>=w||y>=this.H)continue;var z=y*w+x;if(on&&!on[this.M[z]])continue;if(og&&this.G[z]!==og)continue;if((on||og||o.so)&&!this.M[z])continue;if(o.pu&&i%o.pu[0]>=o.pu[1])continue;
  if(o.dt){this.T[z]=cl(this.T[z]+o.dt,0,4);continue}if(mi)this.M[z]=mi;if(t!=null)this.T[z]=t;if(!(on||og||o.so)){this.O[z]=o.nol?0:1;this.G[z]=o.g!=null?this.gi(o.g):0}if(o.fij)this.B[z]=1}return this};
/* aro limpio de un pixel; a0..a1 en vueltas */
P.ar=function(x,y,r,mat,t,a0,a1){var q=this.xy(x,y),mi=this.pl.id[mat],w=this.W,i0=a0==null?0:a0,i1=a1==null?1:a1;for(var b=fl(q[1]-r-1);b<=q[1]+r+1;b++)for(var a=fl(q[0]-r-1);a<=q[0]+r+1;a++){if(a<0||b<0||a>=w||b>=this.H)continue;var dx=a+.5-q[0],dy=b+.5-q[1],d=m.sqrt(dx*dx+dy*dy);if(ab(d-r)>.52)continue;var g=m.atan2(dy,dx)/TAU;if(g<0)g+=1;if(g<i0||g>i1)continue;var z=b*w+a;if(!this.M[z])this.O[z]=0;this.M[z]=mi;this.T[z]=t;this.B[z]=1}return this};
P.d=function(a,mat,t,o){var mi=this.pl.id[mat],w=this.W;for(var i=0;i<a.length;i+=2){var q=this.xy(a[i],a[i+1]),x=fl(q[0]),y=fl(q[1]);if(x<0||y<0||x>=w||y>=this.H)continue;var z=y*w+x;if(o&&o.so&&!this.M[z])continue;this.M[z]=mi;this.T[z]=t;this.B[z]=1;if(!(o&&o.so))this.O[z]=o&&o.nol?0:1}return this};
/* mapa de pixeles puesto a mano: letra → [material,tono]. (x,y) es la esquina, ya en ejes propios */
P.b=function(x,y,R,k,o){var q=this.xy(x,y),X=rd(q[0]),Y=rd(q[1]),w=this.W,fx=o&&o.fx;for(var j=0;j<R.length;j++)for(var i=0;i<R[j].length;i++){var c=k[R[j].charAt(fx?R[j].length-1-i:i)];if(!c)continue;var a=X+i,b=Y+j;if(a<0||b<0||a>=w||b>=this.H)continue;var z=b*w+a;if(o&&o.so&&!this.M[z])continue;this.M[z]=this.pl.id[c[0]];this.T[z]=c[1];this.B[z]=1;if(!(o&&o.so))this.O[z]=o&&o.nol?0:1;if(o&&o.g!=null)this.G[z]=this.gi(o.g)}return this};
/* contorno, peso del lado de la sombra y limpieza de pixeles sueltos */
P.fin=function(o){o=o||{};var w=this.W,h=this.H,n=w*h,M=this.M,T=this.T,O=this.O,B=this.B,C=this.pl.C,x,y,i,k,q=new Uint16Array(n),D4=[-1,1,-w,w],D8=[-1,1,-w,w,-w-1,-w+1,w-1,w+1];
 for(i=0;i<n;i++)if(M[i])q[i]=M[i]*5+T[i];
 for(k=0;k<2;k++)for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!q[i]||B[i])continue;var c=q[i],s=0,j;for(j=0;j<8;j++)if(q[i+D8[j]]===c){s=1;break}if(s)continue;var be=0,bn=0;for(j=0;j<4;j++){var e=q[i+D4[j]];if(!e)continue;var nn=0;for(s=0;s<4;s++)if(q[i+D4[s]]===e)nn++;if(nn>bn){bn=nn;be=e}}if(be)q[i]=be}
 var cv=document.createElement("canvas");cv.width=w;cv.height=h;var cx=cv.getContext("2d"),im=cx.createImageData(w,h),E=new Uint32Array(im.data.buffer),I=C[5],gr=o.g;
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(q[i]){var v=C[q[i]];if(gr&&O[i]&&!B[i]&&(x===w-1||!M[i+1]||y===h-1||!M[i+w])&&x>gr&&y>gr&&M[i-1]&&M[i-w]&&M[i-gr]&&M[i-gr*w]&&M[i-gr*w-gr]&&O[i-1]&&O[i-w])v=I;E[i]=v}else if(x>0&&M[i-1]&&O[i-1]||x<w-1&&M[i+1]&&O[i+1]||y>0&&M[i-w]&&O[i-w]||y<h-1&&M[i+w]&&O[i+w])E[i]=I}
 cx.putImageData(im,0,0);return cv};
/* ================= CARAS ================= */
/* ojo de pixeles: blanco con sombra del párpado, iris en dos tonos, pupila y dos brillos.
   w,h medios · c iris · mx,my mirada · p párpado 0..1 · a inclina el párpado (+ enojo, - pena) · q párpado de abajo · pi material del párpado · e: o abierto, c cerrado, j feliz, x golpe */
P.ojo=function(x,y,o){var q=this.xy(x,y),w=o.w,h=o.h,par=(w*2)%2?.5:0,X=fl(q[0])+par,Y=fl(q[1])+((h*2)%2?.5:0),id=this.pl.id,W=this.W,H=this.H,e=o.e||"o",s=this,bl=id[o.bl||"bl"],pi=id[o.pi||"bl"],ic=id[o.c],pt=o.pt==null?2:o.pt,g=this.gi(o.g||"ojo"),d=o.d||1;
 function pn(a,b,mi,t){a=fl(a);b=fl(b);if(a<0||b<0||a>=W||b>=H)return;var z=b*W+a;if(!s.M[z])s.O[z]=1;s.M[z]=mi;s.T[z]=t;s.B[z]=1;s.G[z]=g}
 var a,b,u,v;
 if(e!=="o"){for(b=Y-h-1;b<=Y+h+1;b++)for(a=X-w-1;a<=X+w+1;a++){u=(a+.5-X)/(w+.6);v=(b+.5-Y)/(h+.6);if(u*u+v*v<=1&&o.pi)pn(a,b,pi,pt)}
  if(e==="x"){for(a=-3;a<=2;a++){pn(X+a,Y+a,1,0);pn(X+a,Y-1-a,1,0)}return this}
  for(a=X-w;a<X+w;a++){u=(a+.5-X)/w;v=e==="j"?h*.35-(1-u*u)*h*.95:(1-u*u)*h*.42+h*.12;b=Y+v;pn(a,b,1,0);if(e==="j"||ab(u)<.75)pn(a,b+1,1,0)}
  if(e==="c"){pn(X+w*d,Y,1,0)}return this}
 var ir=o.ir||.8,iw=w*ir,ih=h*(o.ih||.86),IX=X+(o.mx||0)*w*.42,IY=Y+(o.my||0)*h*.3+h*.06,pu=o.pu||.5,lp=o.p||0,la=o.a||0,lq=o.q||0;
 for(b=Y-h-1;b<Y+h+1;b++)for(a=X-w-1;a<X+w+1;a++){u=(a+.5-X)/w;v=(b+.5-Y)/h;var r=u*u+v*v,r2=m.pow((a+.5-X)/(w+1),2)+m.pow((b+.5-Y)/(h+1),2);if(r2>1.02)continue;if(r>1.02){pn(a,b,1,0);continue}
  var li=-1+lp*2+la*u*.55*d;if(v<li-1/h){pn(a,b,pi,pt);continue}if(v<li+(lp>0?.02:0)){pn(a,b,1,0);continue}if(lq&&v>1-lq*2){if(v-1/h<=1-lq*2)pn(a,b,1,0);else pn(a,b,pi,pt);continue}
  var p=(a+.5-IX)/iw,k=(b+.5-IY)/ih,rr=p*p+k*k;if(rr<=1){var pp=o.ra?(p/(pu*.5))*(p/(pu*.5))+(k/.86)*(k/.86):(p*p+k*k)/(pu*pu);if(pp<=1)pn(a,b,1,0);else pn(a,b,ic,k<-.35?1:k<.3?2:3)}else pn(a,b,bl,v<li+.34?1:3)}
 var gx=X-w*.42+(o.mx||0)*w*.2,gy=Y-h*.42,gs=w>=3.5?2:1;for(b=0;b<gs;b++)for(a=0;a<gs;a++){if(gy+b+1>Y+(-1+lp*2)*h)pn(gx+a,gy+b,bl,4)}
 if(w>=3.5)pn(X+w*.34+(o.mx||0)*w*.2,Y+h*.42,bl,3);return this};
/* lágrima */
P.lag=function(x,y,k){var q=this.xy(x,y);x=q[0];y=q[1]+k*5;return this.b2(x-1.5,y,[".a.","aba","bbc",".c."],{a:["ag",4],b:["ag",3],c:["ag",2]})};
P.b2=function(x,y,R,k){var s=this.A;this.A=[1,0,0,1,0,0];this.b(x,y,R,k);this.A=s;return this};
/* ojo chico para la partida: (x,y) esquina, ya en pixeles del lienzo. i: color del iris */
P.oj=function(x,y,e,i,z){var R=e==="c"?["..","..","KK"]:e==="j"?[".K.","K.K"]:e==="s"?["K.","wK","KK"]:e==="z"?[".K","Kw","KK"]:i?["KK","wi","Ki"]:["wK","KK","KK"];if(z&&e!=="j")R=R.map(function(r){return r.split("").reverse().join("")});return this.b2(rd(x)-(e==="j"?1:0)+.01,rd(y)+(e==="j"?1:0)+.01,R,{K:["K",0],w:["bl",4],i:[i||"K",2]})};
/* pata chica con su pie */
function pm(s,x,y,q,ma,mp,t,r,L){var fx=rd(x+q[0]),fy=32-rd(q[1]);s.n().t([x,y,r||1.7,fx+.5,fy-1.6,(r||1.7)*.78]).w(ma,{t:t,l:0,d:0,c:0});s.n().p([fx-1,fy-2,fx+(L||3)-1,fy-2,fx+(L||3)-1,fy,fx-1,fy]).w(mp,{t:t,l:0,d:0,c:0})}
/* apoyo y vuelo de una pata: 0–.5 pisa y barre hacia atrás, .5–1 regresa en el aire */
function pie(u,A,lift){u=((u%1)+1)%1;if(u<.5)return[A*(1-u*4),0,0];var k=(u-.5)*2,e=k*k*(3-2*k);return[A*(-1+2*e),m.sin(k*m.PI)*lift,m.sin(k*m.PI)]}
function cir(x,y,a,b,i0,i1){var o=[],n=m.max(12,rd((a+b)*1.4)),i;i0=i0||0;i1=i1==null?1:i1;for(i=0;i<=n;i++){var q=i0+(i1-i0)*i/n;o.push(x+cs(q)*a,y+sn(q)*b)}return o}
/* dedos: mano o pata apoyada, n dedos que salen hacia el rumbo g */
function dedos(s,x,y,g,n,L,r,ma,o){o=o||{};var k,ab_=o.ab==null?22:o.ab;for(k=0;k<n;k++){var q=(g+(k-(n-1)/2)*ab_)*RD,l=L*(o.ls?o.ls[k]:1),a=x+m.cos(q)*l,b=y+m.sin(q)*l*(o.ay||1);s.n().t([x+m.cos(q)*l*.2,y+m.sin(q)*l*.2,r*1.05,a,b,r]).w(ma,{t:o.t,l:1,d:r>1.6?1.4:1,g:(o.g||"d")+k,s:1,c:0});if(o.un)s.n().t([a,b,.8,a+m.cos(q)*o.un[1],b+m.sin(q)*o.un[1]+.6,.5]).w(o.un[0],{t:3,l:0,d:0,s:0,c:0})}}
/* zarpa apoyada: talón, empeine y n dedos redondos con su raya; (x,y) es el tobillo sobre el piso. o: {L largo, H alto, n, r, t, g, a giro, un uñas, da} */
function zarpa(s,x,y,ma,o){var L=o.L||11,H=o.H||6,n=o.n||3,r=o.r||2.2,i,g=o.g||"zp",x0=L-r*2*n*.86-.6,k=o.sep==null?r*1.72:o.sep;s.en(x,y,o.a||0,function(){
 s.n().f([-L*.3,-H*.45,-L*.1,-H,L*.22,-H*.92,x0+k*(n-1),-r*2+.2,x0+k*(n-1)+r*.6,-r,x0+k*(n-1),.4,-L*.18,.5,-L*.34,-H*.1]);for(i=0;i<n;i++)s.e(x0+i*k,-r+.6-(o.ar||0)*i,r*1.06,r);s.w(ma,{t:o.t,l:1.2,d:1.8,g:g,s:o.s});
 for(i=1;i<n;i++)s.r([x0+(i-.5)*k,-r*1.5,x0+(i-.5)*k+.2,.8],null,0,{og:g,dt:-4});
 if(o.un)for(i=0;i<n;i++)s.n().p([x0+i*k+r*.1,-r*.9,x0+i*k+r*1.5,-r*.1,x0+i*k+r*1.2,.9,x0+i*k-.1,.6]).w(o.un,{t:3,l:0,d:1,s:0,c:0})});return this}
/* arma el par de dibujos. pose(an,f) → p; gr y mi pintan */
function arte(id,pa,pose,gr,mi,o){o=o||{};var A,B;function hace(L,fn,an,f,g){try{f=((fl(f)%6)+6)%6;var s=new Z(L,L,L>40?A||(A=paleta(pa)):B||(B=paleta(o.pm?Object.assign({},pa,o.pm):pa))),qi=an==="quieto",p=pose(qi?"idle":an,f,L>40);p.an=qi?"idle":an;p.f=f;p.u=f/6;if(qi||an==="run"&&p.ey==="c")p.ey="o";if(L>40&&o.k)s.A=[o.k,0,0,o.k,(o.ax||54)*(1-o.k),(o.ay||97)*(1-o.k)];fn(s,p);return s.fin({g:g})}catch(e){if(!AR.err){AR.err=id+": "+(e&&e.stack||e);if(typeof console!=="undefined")console.warn("arte de compañeros",id,e)}return null}}
 AR[id]={gran:function(q,an,f){return hace(108,gr,an,f,o.g==null?4:o.g)}};if(mi)AR[id].mini=function(q,an,f){return hace(36,mi,an,f,0)}}
/* ================= TLACUACHE MAÑOSO =================
   Ratero simpático: antifaz de nacimiento, paliacate rojo, morral tejido lleno de chips y la moneda enroscada en la cola. */
(function(){
var pa={gr:["#2a2140","#56496e","#8d85a4","#bcb3c6","#e2dade"],os:["#120d20","#2a2140","#463a60","#6a5c88","#9a8cb4"],bl:["#4a3a5c","#a895b4","#e6dbe0","#fbf4ee","#ffffff"],ro:["#4a1a38","#a84a68","#ee8ea2","#ffbcb8","#ffe4d8"],rj:["#36081f","#8a1430","#d42c3c","#f4604e","#ffa07a"],or:["#4a2210","#b06a1a","#f2b42c","#ffe066","#fff8c8"],ti:["#0a2a3c","#12687a","#1fb8b4","#6ae8cc","#d0fff0"],mg:["#3c0a3c","#8c1a64","#e23c94","#ff80b0","#ffc4d4"],am:["#4a2410","#b0681c","#f0b838","#ffe07a","#fff6cc"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var p={by:0,hx:0,hy:0,ha:0,er:0,ey:"o",mx:.5,my:0,pp:.3,bo:0,run:0,mr:0,ce:0};
 if(an==="run"){p.run=1;p.by=[1,-1,-3,1,-1,-3][f];p.hy=[0,1,-1,0,1,-1][f];p.ha=[2,0,-3,2,0,-3][f];p.er=[4,10,6,4,10,6][f];p.bo=[2,0,-2,1,0,-2][f];p.mr=[0,-3,-5,0,3,5][f];p.pp=.22}
 else if(an==="gracia"){p.by=[2,-1,-2,-1,0,0][f];p.hy=[2,-1,-3,-3,-2,0][f];p.ha=[5,-6,-12,-14,-10,-2][f];p.er=[8,-4,-4,-2,-2,2][f];p.mx=[-.2,-.6,-.8,-.8,-.7,-.2][f];p.my=[.3,-.6,-1,-1,-.8,-.2][f];p.pp=[.45,.1,0,0,.05,.2][f];p.bo=[1,1,2,2,1,0][f];p.go=1;p.ce=f>0&&f<5?-2:0}
 else if(an==="triste"){p.by=3+[0,0,1,1,1,0][f];p.hy=7+[0,0,0,1,1,1][f];p.ha=13;p.er=34;p.pp=.42;p.mx=.1;p.my=.7;p.sad=1;p.lg=f/6}
 else{p.by=[0,0,1,1,1,0][f];p.hy=[0,0,0,1,1,1][f];p.er=[0,0,9,3,0,0][f];p.ey=f===4?"c":"o";p.mx=[.6,.6,-.6,-.7,.6,.6][f];p.ce=f===2||f===3?-1:0}
 return p}
/* moneda que gira, con su estrella */
function moneda(s,x,y,k,r){var w=[1,.74,.28,.74][((k%4)+4)%4]*r;s.n().e(x,y,w,r).w("or",{l:1.4,d:2,g:"mo"});if(w>r*.5){s.n().e(x,y,w-2,r-2).w("am",{l:0,d:0,s:0,c:0,g:"mo",f:function(X,Y){return X-x+(Y-y)<-r*.7?1:2}});s.n().p([x,y-r*.6,x+w*.18,y-r*.18,x+w*.6,y,x+w*.18,y+r*.18,x,y+r*.6,x-w*.18,y+r*.18,x-w*.6,y,x-w*.18,y-r*.18]).w("or",{t:4,on:["am","or"],g:"mo"})}else s.r([x,y-r*.5,x,y+r*.5],"or",4,{on:["or"]})}
function pata(s,p,x,y,u,tr,ne){var z=p.run?pie(u,9,7):[0,0,0],gx=x+z[0]+(tr?-1:2)+(ne?0:2),gy=97-z[1],ma=ne?"gr":"os",g=ne?"cu":"l2",e=z[2];
 if(tr){var hk=[gx-6-e*3,gy-9-e*1.5],kn=ik(x,y,hk[0],hk[1],11,9,-1);s.n().t([x,y,ne?10:7.5,kn[0],kn[1],6,hk[0],hk[1],3]).w(ma,{l:1.6,d:4,z:[2,4],g:g,s:1,c:1});s.n().t([hk[0],hk[1],2.9,gx-3,gy-2,2.6]).w("os",{l:1,d:2,g:g});zarpa(s,gx-2,gy,"ro",{L:12,H:5.4,n:4,r:1.7,a:e*26,g:g+"p"+tr,t:ne?2:1})}
 else{var el=ik(x,y,gx-1,gy-5,11,10,1);s.n().t([x,y,ne?7.4:6,el[0],el[1],4.4,gx-1,gy-6,2.8]).w(ma,{l:1.4,d:3,z:[2,4],g:g});s.n().t([gx-1,gy-10,3,gx-.6,gy-3,2.6]).w("os",{l:1,d:2,g:g});zarpa(s,gx,gy,"ro",{L:9.5,H:5.4,n:4,r:1.6,a:e*40,g:g+"q",t:ne?2:1})}}
function cola(p){var u=p.u,q;
 if(p.go)q=[[18,65,9,66,4,57,5,45,13,38,23,40,25,48,20,53,13,51],[18,62,9,57,5,44,9,29,19,17,30,11,38,12,42,17,40,21],[18,61,9,54,5,41,7,27,15,16,24,12,32,15,34,21,30,24],[18,61,9,55,4,43,6,29,14,19,24,17,31,21,31,27,26,29],[18,62,9,58,4,46,6,32,15,22,26,22,31,29,28,36,21,38],[18,63,9,60,4,49,6,35,16,26,28,27,32,35,27,42,19,41]][p.f];
 else if(p.sad)q=[18,72,9,78,5,87,12,94,22,95,31,93,37,96,42,94,46,95];
 else if(p.run)q=[17,60,8,59,3,49,4,35,12,23,25,22,33,31,30,41,23,43];else q=[18,63,9,60,4,48,6,32,16,20,29,20,37,30,33,40,26,42];
 var o=[],R=[5,4.6,4.1,3.6,3.2,2.8,2.5,2.1,1.6],i,n=p.sad||p.go?0:1;function w(k){return sn(u-k)*2.2}for(i=0;i<9;i++)o.push(q[i*2]+n*w(i*.09)*i/6,q[i*2+1]+p.by*(1-i/12)+n*w(i*.09+.2)*i/9,R[i]);return o}
function gran(s,p){var by=p.by,i,c=cola(p);
 function anillo(x,y,U,V,t){return (U*24)%1<.24&&U>.1?m.max(0,t-1):t}
 s.n().t(c).w("ro",{l:1.4,d:2.4,f:anillo,g:"co"});
 var mo=p.go?[[15,45,0],[41,9,1],[44,8,2],[38,9,3],[29,17,2],[23,34,0]][p.f]:p.sad?null:[c[18]-9.4,c[19]+1.2,0];
 if(mo){moneda(s,mo[0],mo[1],mo[2],7);if(!p.go||p.f===0||p.f===5)s.n().t(c.slice(18)).w("ro",{l:1,d:1.6,g:"co2",f:anillo})}
 if(p.sad)moneda(s,95,92.4,0,5);
 pata(s,p,69,74+by,p.u+.5,0,0);pata(s,p,36,74+by,p.u,1,0);
 /* cuerpo: lomo arqueado con pelo parado */
 s.n().f([16,66+by,18,54+by,28,44+by,42,40+by,57,42+by,70,49+by,76,61+by,72,74+by,61,81+by,46,84+by,29,83+by,19,77+by]).me([15,65+by,20,51+by,32,42+by,46,39+by,62,43+by],9,7.5,3.8,-38,-2).me([60,81+by,44,85+by,28,82+by],5,4,3.4,30,1).w("gr",{l:2,d:9,dd:2,z:[5,6],g:"cu"});
 s.n().f([14,63+by,20,50+by,33,42+by,48,40+by,60,44+by,52,48+by,40,50+by,30,55+by,22,64+by]).me([58,46+by,46,50+by,34,54+by,24,62+by],6,6,3.4,18,2).w("os",{on:["gr"],t:2,l:2,d:0,z:[3,5],g:"cu"});
 pata(s,p,30,71+by,p.u+.5,1,1);s.r([21,63+by,29,59+by,38,63+by,41,73+by],null,1,{on:["gr"],dt:-1});
 pata(s,p,62,73+by,p.u,0,1);
 /* morral tejido: cruza el lomo y va lleno de chips */
 var bx=44+p.mr*.3,bb=62+by+p.bo;s.n().t([52,40+by,2,47,50+by,2,bx+1,bb+2,2]).w("mg",{l:1,d:1,f:function(x,y,U,V,t){return (U*8)%1<.45?3:1}});
 [[-5,-1,-16],[4,-2,14]].forEach(function(q,k){s.en(bx+q[0],bb+q[1],q[2],function(){s.n().p([-4,-6,4,-6,4,6,-4,6]).w(k?"ti":"or",{l:1,d:1.4,g:"ch"+k});s.n().p([-2,-4,2,-4,2,0,-2,0]).w(k?"or":"os",{t:k?3:1,on:["ti","or"]});s.r([-2.4,-7,-2.4,-6],"or",3,{});s.r([.6,-7,.6,-6],"or",3,{})})});
 s.n().f([bx-10,bb,bx+9,bb-1,bx+11,bb+8,bx+9,bb+17,bx-9,bb+18,bx-12,bb+8],[0,1]).w("mg",{l:1.6,d:3,g:"mr"});
 [[3,3,"ti"],[7,1.8,"am"],[13,2.6,"ti"]].forEach(function(q){s.n().p([bx-14,bb+q[0],bx+14,bb+q[0]-1,bx+14,bb+q[0]+q[1]-1,bx-14,bb+q[0]+q[1]]).w(q[2],{og:"mr",re:1})});
 for(i=0;i<5;i++)s.n().p([bx-9+i*4,bb+11.6,bx-7+i*4,bb+9.4,bx-5+i*4,bb+11.4,bx-7+i*4,bb+13]).w("am",{og:"mr",re:1});
 for(i=0;i<6;i++)s.r([bx-9+i*3.6,bb+18,bx-9.6+i*3.6+p.mr*.2,bb+21],i%2?"am":"mg",3);
 /* paliacate */
 var hx=73+p.hx,hy=52+by*.6+p.hy,v=p.run?p.mr*.5:0;
 s.n().f([59,60+by,52,55+by-p.bo+v,43,55+by-p.bo+v,49,61+by+v*.5],[2]).w("rj",{l:1.2,d:2,g:"n1"});s.n().f([59,62+by,53,66+by+v,46,73+by+p.bo+v,56,69+by],[2]).w("rj",{l:1.2,d:2,g:"n2"});
 s.n().f([57,60+by,63,56+by,74,64+by*.6+p.hy*.5,85,66+by*.6+p.hy*.6,81,74+by,75,84+by+(p.run?1:0),67,76+by,58,68+by],[5]).w("rj",{l:1.6,d:4,g:"pl"});
 [[63,64],[69,70],[76,74],[74,79],[80,69]].forEach(function(q){s.n().e(q[0],q[1]+by,1.1,1.1).w("bl",{og:"pl",t:3})});
 /* cabeza */
 s.en(hx,hy,p.ha,function(){
  s.en(9,-12,14+p.er*.7,function(){s.n().f([-5,2,-6,-6,-1,-12,5,-9,6,-1,3,3]).w("os",{l:1.4,d:2.4});s.n().f([-2,0,-3,-6,0,-9,3,-6,3,-1]).w("ro",{on:["os"],t:1})});
  /* cráneo y hocico */
  s.n().f([-15,3,-13,-8,-5,-14,5,-14,13,-9,20,-2,27,1,30,5,27,9,18,11,9,14,-2,15,-11,11]).me([-3,16,-13,11,-16,2,-13,-8],5,7.5,3.6,24,2).w("bl",{l:2,d:5,z:[2,5],g:"ca"});
  s.n().f([-20,8,-16,-10,-6,-17,6,-17,15,-10,10,-10,6,-5,3,-9,-5,-6,-11,3,-13,9],[6]).w("gr",{on:["bl"],l:2,d:0,z:[2,4],g:"ca"});
  /* antifaz que cruza la nariz */
  s.n().f([-11,-4,-5,-8,4,-7,8,-3,14,-7,20,-2,18,4,13,5,8,2,4,6,-3,7,-8,3]).w("os",{on:["bl","gr"],t:2,l:1.4});
  s.en(-6,-12,-16-p.er,function(){s.n().f([-6,3,-8,-5,-5,-13,2,-14,7,-8,6,0,2,4]).w("os",{l:1.6,d:3});s.n().f([-3,1,-5,-5,-2,-10,2,-10,4,-6,3,0]).w("ro",{on:["os"],t:2,l:0,d:0,f:function(x,y,U,V,t){var q=s.xy(0,-5);return x-q[0]+(y-q[1])*.7<-1.4?1:2}})});
  s.ojo(-.6,.2,{w:4,h:4.5,c:"or",mx:p.mx,my:p.my,p:p.pp,a:p.sad?-.7:.5,pi:"os",pt:2,e:p.ey});
  s.ojo(14.4,-1,{w:3,h:4,c:"or",mx:p.mx,my:p.my,p:p.pp*.7,a:p.sad?.7:-.1,pi:"os",pt:2,e:p.ey});
  if(p.sad){s.r([-6,-6,-1,-9,4,-10],"bl",3,{so:1});s.r([12,-9,16,-8.4,19,-6],"bl",3,{so:1})}else{s.r([-6,-7+p.ce,-1,-8+p.ce,4,-6],"bl",3,{so:1,w:2,vz:1});s.r([12,-7.4+p.ce*2,16,-9.4+p.ce*2,20,-6+p.ce],"bl",3,{so:1,w:2,vz:1})}
  /* nariz, sonrisa chueca y colmillo */
  s.n().f([25,.4,29,-.6,32.4,2,31.6,5.6,28,6.6,25,4.4]).w("ro",{l:1.2,d:1.6});s.d([28,1.4,29,1.4],"ro",4,{so:1});s.d([29.4,4.6],"K",0,{so:1});
  if(p.go&&p.f>0&&p.f<5){s.n().f([8,8.4,17,10,26,7,23,13.6,15,16,9,13.4]).w("K",{t:0,s:0,c:0});s.n().f([12,13.6,17,12.4,21,12.4,17,15.4]).w("ro",{on:["K"],t:2});s.d([11,10,12,10.2,19,10,20,9.6],"bl",3)}
  else{s.r(p.sad?[13,13,17,10.6,22,10.4,27,8.4]:[5,5.6,8,9.6,14,11,22,9.4,28,6.4],"K",0,{so:1});if(!p.sad){s.b(15,10.4,["aaa",".a."],{a:["bl",4]});s.r([4,8,6,11],"bl",1,{so:1})}}
  s.r([21,5,27,9,33,10],"bl",3,{nol:1});s.r([20,7,25,12.4,29,15],"bl",2,{nol:1});
  if(p.sad)s.lag(-3,7,p.lg)
 });
 if(p.go&&p.f>0&&p.f<5)[[-10,1],[9,-2],[2,10]].forEach(function(q,k){if((k+p.f)%2)s.b2(mo[0]+q[0]-1,mo[1]+q[1]-1,[".a.","aba",".a."],{a:["or",3],b:["or",4]})})}
function mini(s,p){var y=rd(p.by/3),h=rd((p.by*.6+p.hy)/3),u=p.u,i,r=p.run,Q=p.sad?[6,25,1.6,3,28,1.5,4,31,1.3,9,31,1.1,13,31,.9]:p.go?[[6,23,1.6,3,21,1.5,3,16,1.3,7,14,1.1,9,17,.9],[6,22,1.6,3,17,1.5,4,10,1.3,9,5,1.1,13,4,.9],[6,22,1.6,3,17,1.5,3,10,1.3,7,6,1.1,11,8,.9],[6,22,1.6,3,17,1.5,3,11,1.3,7,7,1.1,11,9,.9],[6,23,1.6,3,18,1.5,3,12,1.3,8,9,1.1,11,12,.9],[6,23,1.6,3,18,1.5,3,12,1.3,8,9,1.1,11,13,.9]][p.f]:[6,23+y,1.6,3,18,1.5,3,11+sn(u)*.8,1.4,8,7+sn(u-.2)*1,1.2,12,10+sn(u-.3)*1,1.1,11,14+sn(u-.35)*.8,.9];
 s.n().t(Q).w("ro",{l:0,d:1,g:"co",f:function(x,Y,U,V,t){return (U*9)%1<.24&&U>.12?1:t}});
 var m0=p.go?[[7,18],[15,3],[17,4],[14,3],[12,6],[8,13]][p.f]:p.sad?[17,31]:[8,11+sn(u-.3)*.8],k=p.go?[0,0,1,2,1,0][p.f]:0,w=[2.6,1.7,.8][k];s.n().e(m0[0],m0[1],w,2.6).w("or",{l:1,d:1});if(!k)s.d([m0[0]-.4,m0[1]-.4],"or",4);
 pm(s,11,24+y,r?pie(u,3,2.6).map(function(v,i){return i?v:v+1}):[1,0],"os","ro",1);pm(s,23,24+y,r?pie(u+.5,3,2.6).map(function(v,i){return i?v:v+1}):[1,0],"os","ro",1);
 s.n().f([5,23+y,7,17+y,13,14+y,19,15+y,23,19+y,22,25+y,15,27+y,8,27+y]).m(8,17+y,-140,3,1.6,0).m(13,14+y,-120,3,1.6,0).m(17,14+y,-110,2.6,1.4,0).w("gr",{l:1,d:3,g:"cu"});s.n().f([5,21+y,9,15+y,14,13+y,20,15+y,16,18+y,10,19+y]).w("os",{on:["gr"],t:2,l:0,d:0});
 pm(s,8,24+y,r?pie(u+.5,3,2.6):[0,0],"gr","ro",2,2.2);pm(s,20,24+y,r?pie(u,3,2.6):[0,0],"gr","ro",2);
 var b=rd(p.bo/3);s.n().p([10,20+y+b,16,20+y+b,17,26+y+b,9,26+y+b]).w("mg",{l:0,d:0,g:"mr"});s.n().p([8,22+y+b,18,22+y+b,18,23+y+b,8,23+y+b]).w("ti",{og:"mr",t:3});s.n().p([8,24+y+b,18,24+y+b,18,25+y+b,8,25+y+b]).w("am",{og:"mr",t:3});s.b2(11,18+y+b,["o.t"],{o:["or",3],t:["ti",3]});
 s.n().p([18,22+h,27,22+h,23,29+h]).w("rj",{l:0,d:1.6});
 s.en(0,h,0,function(){s.n().e(26,9+(p.sad?2:0),2.2,2.6).w("os",{t:1,l:0,d:0});s.n().f([17,17,18,12,23,10,28,13.6,33,18,32,21,27,22.4,20,23,17,20]).m(18,20,160,3,1.6,0).w("bl",{l:1,d:2,g:"ca"});
  s.n().f([15,19,17,10,24,9,28,13,24,13.4,20,16,18,20]).w("gr",{on:["bl"],l:1,d:0});s.n().p([19,15,30,15,31,17,29,19,19,19]).w("os",{on:["bl","gr"],t:2});
  s.n().e(19-(p.sad?1:0),9+(p.sad?3:p.er>6?1:0),2.8,3).w("os",{l:1,d:1});s.d([19-(p.sad?1:0),9+(p.sad?3:0),19-(p.sad?1:0),10+(p.sad?3:0)],"ro",2,{so:1});
  var e=p.ey==="c"?["....","KKK."]:p.sad?["aK..","KK.."]:p.mx<0?["Ka..","Ka.."]:["aK..","aK.."];s.b2(21,16,e,{K:["K",0],a:["am",3]});s.b2(27,16,e,{K:["K",0],a:["am",3]});
  s.b2(32,18,["rr","rR"],{r:["ro",3],R:["ro",1]});s.d([25,21,26,21,27,21,28,20],"K",0,{so:1});if(p.go&&p.f>0&&p.f<5)s.d([26,22,27,22],"ro",2,{so:1})})}
arte("tlacuache",pa,pose,gran,mini,{k:.95,ax:92})})();
/* ================= COCUYO FAROLERO =================
   Escarabajo de laca pintada con gorra de farolero y su farol de hojalata. La panza y los dos focos del lomo laten. */
(function(){
var pa={ca:["#2a0a22","#6a1a30","#b0382e","#e8683c","#ffb070"],ne:["#0c0a1c","#1f1c40","#38346a","#5c5896","#9a98cc"],cr:["#4a3a5a","#a89ab0","#eadfd4","#fff6e4","#ffffff"],lz:["#1c4a20","#5a9a20","#b4e83a","#ecff7a","#fdffe0"],lo:["#141c1c","#2a3a26","#4a5a34","#6a7c44","#8a9a5c"],al:["#2a4a6c","#5a9ab4","#a4dce4","#d8f8f4","#ffffff"],az:["#0a1030","#16245c","#26409a","#4a74d0","#94bcf4"],or:["#4a2210","#a8641a","#f0ac2c","#ffdc60","#fff8c8"],me:["#1c1c38","#4a5078","#8c96b8","#c8d2e2","#ffffff"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],am:["#4a1c10","#a04c14","#f09020","#ffc850","#fff0b0"],ro:["#5a1838","#b83c5c","#ff7a90","#ffb0b0","#ffe0d8"],tu:["#0a2a3c","#12687a","#1fb8b4","#6ae8cc","#d0fff0"],hz:["#22401c","#22401c","#2e5a1e","#3c7422","#4c8c28"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={x:0,y:sn(u)*2.4,a:0,wi:[-13,10,-5,14,-10,6][f],el:0,sw:sn(u-.18)*9,gl:[1,1,2,3,3,2][f],lg:sn(u-.25)*2,at:sn(u-.3)*3,ey:f===4?"c":"o",mx:.5,my:0,pp:.08,hx:0,hy:sn(u-.12)*1,bk:0,ha:0,lu:0};
 if(an==="run"){p.a=13;p.x=1;p.y=[0,-2,-1,1,2,1][f];p.sw=30+sn(u*2)*8;p.lg=-7+sn(u*2)*1.4;p.at=-9+sn(u*2)*3;p.wi=[-16,14,-8,18,-14,10][f];p.gl=2;p.el=6;p.bk=1}
 else if(an==="gracia"){p.y=[3,-1,-4,-5,-3,0][f];p.lu=[0,.7,1,1,.8,.2][f];p.sw=[14,-10,4,-3,2,0][f];p.gl=[1,3,4,4,3,2][f];p.a=[6,-6,-10,-10,-7,-2][f];p.ey=f>0&&f<5?"j":"o";p.my=-.4;p.el=[4,-8,-12,-12,-8,0][f];p.ha=[0,12,21,25,19,9][f];p.at=[4,-5,-4,-2,0,0][f]}
 else if(an==="triste"){p.y=7+sn(u)*1.4;p.a=7;p.el=44;p.wi=[52,58,50,60,54,56][f];p.gl=0;p.sad=1;p.pp=.36;p.my=.7;p.mx=.2;p.at=16;p.hy=3;p.sw=sn(u)*4;p.lt=u;p.ey="o"}
 return p}
function gran(s,p){var i;
 s.en(53+p.x,52+p.y,p.a,function(){
  var gm=p.sad?"lo":"lz",H=[mz(38,37,p.lu),mz(6,-17,p.lu)+(p.sad?1:0)];
  /* halo del farolazo: anillos planos, sin velo */
  if(p.ha){s.r(cir(-18,14,p.ha,p.ha),"lz",2,{nol:1,p:1,pu:[7,4]});if(p.ha>14)s.r(cir(-18,14,p.ha-7,p.ha-7),"lz",1,{nol:1,p:1,pu:[5,3]});for(i=0;i<11;i++){var a=i/11+p.f*.05,r0=p.ha+2,r1=p.ha+(i%2?7:12);s.n().p([-18+cs(a-.012)*r0,14+sn(a-.012)*r0,-18+cs(a)*r1,14+sn(a)*r1,-18+cs(a+.012)*r0,14+sn(a+.012)*r0]).w("lz",{t:i%2?2:3,l:0,d:0,nol:1,s:0,c:0})}}
  /* élitro y ala del fondo */
  s.en(0,-9,-97+p.el*.6,function(){s.n().f([0,-3,9,-11,24,-12,35,-6,39,1,29,6,13,6,0,4],[4]).w("ca",{t:1,l:1.6,d:3})});
  s.en(-3,-6,-128+p.wi*.8,function(){s.n().f([0,-2,14,-8,32,-10,42,-5,41,3,28,6,12,4]).w("al",{t:1,l:1.4,d:2});s.r([3,0,20,-2,38,-3],null,0,{on:["al"],dt:-1})});
  /* patas que cuelgan */
  function pt(x,y,a1,b1,a2,b2,t){s.n().t([x,y,2.6,a1,b1,2.1]).w("ne",{t:t,l:1,d:1.2});s.n().t([a1,b1,1.8,a2,b2,1.2,a2+2,b2+1.6,.8]).w("ne",{t:t,l:.8,d:1})}
  pt(-1,8,4,19+p.lg*.3,1+p.lg,28,1);
  /* panza de luz por anillos */
  s.n().t([-1,3,10.5,-13,11,12.6,-26,20,10,-35,26,4.6,-38,28,1.6]).w("ne",{l:1.8,d:5,g:"pz",f:function(x,y,U,V,t){return (U*6.2)%1>.86?0:t}});
  s.k("pz",["ne"],function(x,y,t,i){var U=s.U[i],V=s.V[i],k=fl(U*6.2);if((U*6.2)%1>.86)return null;if(k<1)return null;var lit=(k+p.f)%3;if(k>=2||V<.45)return[gm,p.sad?t:cl(t+(p.gl>2?1:0)+(p.gl&&lit===0?1:0)-(V>.72?1:0),1,4)]});
  /* ala de enfrente, con venas */
  s.en(-6,-5,-162+p.wi,function(){s.n().f([0,-2,14,-9,32,-12,44,-6,44,3,30,8,12,5]).w("al",{l:1.6,d:3});s.r([3,0,20,-3,41,-4],null,0,{on:["al"],dt:-1});s.r([12,0,26,3,36,4],null,0,{on:["al"],dt:-1});s.r([22,-3,30,-8],null,0,{on:["al"],dt:-1})});
  /* tórax: pronoto con dos focos */
  s.n().f([-13,-3,-9,-13,2,-16,12,-12,15,-2,11,9,0,12,-10,8]).w("ca",{l:2,d:5,dd:1.4,g:"tx"});
  s.r([-10,6,-1,3,11,5],null,0,{og:"tx",dt:-1});
  s.n().e(-2,-7,4,3.6).w(gm,{t:p.sad?2:p.gl>1?3:2,l:1,d:1.4});if(!p.sad)s.d([-3,-9,-2,-9],"lz",4);
  /* élitro pintado de laca, abierto como cofre */
  s.en(-6,-8,-141+p.el,function(){s.n().f([0,-4,10,-13,25,-14.6,37,-7,42,1,31,7,14,7.4,0,5],[4]).w("ca",{l:2.4,d:5,h:0,g:"el"});
   s.n().f([4,2,16,3,31,3,41,0,31,8,14,8.6,0,6]).w("ca",{og:"el",t:0});
   s.r([3,-4,11,-11,25,-12.4,36,-5.6],"or",2,{og:"el"});
   [[13,-4.6,2.6],[25,-6,2.8]].forEach(function(q,k){for(var j=0;j<5;j++){var a=j/5+.1;s.n().e(q[0]+cs(a)*q[2],q[1]+sn(a)*q[2],1.7,1.7).w(k?"tu":"or",{og:"el",t:3})}s.n().e(q[0],q[1],1.4,1.4).w(k?"or":"cr",{og:"el",t:3})});
   s.r([17,-2,19,-6,21,-3],"lz",2,{og:"el"});s.d([33,-4,35,-3,8,-7],"cr",3,{so:1})});
  pt(-7,8,-3,20,-11+p.lg*1.4,29,2);
  /* cabeza */
  s.en(17+p.hx,-10+p.hy,0,function(){
   /* antena del fondo */
   s.n().t([9,-13,1.4,13,-23,1.2,21+p.at*.6,-28,1.1]).w("ne",{t:1,l:.6,d:.8});s.n().e(22+p.at*.6,-28,2.6,2.2).w("am",{l:1,d:1});
   s.n().f([-13,1,-12,-9,-4,-15,8,-14,15,-7,16,3,10,11,-2,13,-10,9]).w("ne",{l:2,d:5,g:"cb"});
   s.n().f([-7,3,-5,-7,4,-10,13,-7,15,2,10,10,0,12,-6,8]).w("cr",{og:"cb",l:1,d:3});
   s.ojo(1.5,-1.4,{w:5,h:6,c:"am",mx:p.mx,my:p.my,p:p.pp,a:p.sad?-.6:.1,pi:"cr",e:p.ey});
   s.ojo(12,-2,{w:3.5,h:5.5,c:"am",mx:p.mx*.8,my:p.my,p:p.pp,a:p.sad?.6:.1,pi:"cr",e:p.ey});
   if(p.sad){s.r([2,10,6,7.6,10,8.6],"K",0,{so:1});s.lag(-3,6,p.lt)}else if(p.ey==="j"){s.n().f([2,6.4,7,7.6,12,6,9.4,11,4.6,11]).w("K",{s:0,c:0,t:0});s.n().e(7,10.4,2.4,1.4).w("ro",{on:["K"],t:2})}else s.r([1.6,6.4,5,9,9,8.6,11.6,6],"K",0,{so:1});
   s.b(-6,5.4,["aa.","aaa"],{a:["ro",2]},{so:1});
   /* gorra de farolero */
   s.n().f([-13,-9,-12,-17,-3,-22,8,-21,14,-14,14,-9,2,-12]).w("az",{l:2,d:4,g:"go"});s.n().f([-14,-7,-13,-11,0,-15,14,-12,15,-8,1,-11]).w("or",{l:1,d:1.2,g:"g2"});
   s.n().f([4,-12,14,-12,21,-8,21,-5,12,-8,4,-9]).w("az",{t:1,l:1.2,d:1,g:"vi"});s.b(4,-19,[".a.","aba",".a."],{a:["or",3],b:["or",4]});
   s.n().t([-8,-15,1.5,-12,-25,1.3,-6+p.at,-33,1.2]).w("ne",{l:.6,d:.8});s.n().e(-5+p.at,-33.6,3,2.6).w("am",{l:1,d:1.2})});
  /* farol */
  s.en(H[0],H[1],p.sw,function(){s.n().e(0,1.4,3,3).x([-1.6,1.4,0,-.2,1.6,1.4,0,3]).w("me",{l:1,d:1});
   s.n().p([-1.6,4,1.6,4,8.6,10,-8.6,10]).w("me",{l:1.2,d:3});s.n().p([-7.6,10,7.6,10,9,24,-9,24]).w(gm,{l:0,d:0,f:function(x,y,U,V,t){return p.sad?1:p.gl>2?3:2}});
   if(!p.sad){s.n().f([0,11.6,3.6,17,2.4,22,-2.4,22,-3.6,17],[0]).w("lz",{t:4,l:0,d:0,s:0,c:0});s.n().f([0,15,1.6,19,0,21.6,-1.6,19],[0]).w("am",{t:3,l:0,d:0,s:0,c:0})}
   s.r([-2.6,10,-3.4,24],"me",1,{so:1});s.r([3,10,3.8,24],"me",1,{so:1});s.r([-7.6,10,-9,24],"me",3,{so:1});s.r([7.4,10,8.6,24],"me",1,{so:1});
   s.n().p([-10.6,23.4,10.6,23.4,8.6,27.4,-8.6,27.4]).w("me",{l:1.2,d:1.6});s.n().p([-2,27,2,27,0,30.4]).w("me",{t:1,l:0,d:0});s.d([-5,25,-1,25,3,25],"K",0,{so:1});s.d([-3,7,1,6,3,8],"K",0,{so:1})});
  /* brazo que lo sostiene */
  var el=ik(9,6,H[0]-1,H[1]+1,18,18,1);s.n().t([9,6,3,el[0],el[1],2.3]).w("ne",{l:1,d:1.4});s.n().t([el[0],el[1],2,H[0]-1,H[1]+1,1.5]).w("ne",{l:.8,d:1.2});s.n().e(H[0]-.4,H[1]+1.6,2.2,2).w("ne",{t:3,l:0,d:1})
 })}
function mini(s,p){var y=rd(p.y/3),k=[0,1,0,2,0,1][p.f],gm=p.sad?"lo":"lz",g=p.gl>2?1:0,sw=cl(rd(p.sw/14),-2,3),i;
 s.en(0,y+(p.an==="run"?1:0),0,function(){
  if(p.ha)for(i=0;i<8;i++){var a=i/8+p.f*.06,r=p.ha*.32+4;s.n().p([8+cs(a-.02)*r,25+sn(a-.02)*r,8+cs(a)*(r+4),25+sn(a)*(r+4),8+cs(a+.02)*r,25+sn(a+.02)*r]).w("lz",{t:3,l:0,d:0,nol:1,s:0,c:0})}
  /* élitro del fondo, alas de tul */
  s.n().f(p.sad?[17,14,13,8,10,9,12,17]:[14,15,10,9,11,3,14,1.6,17,5,18,13],p.sad?null:[3]).w("ca",{t:1,l:1,d:1});
  s.n().f(p.sad?[14,16,8,14,6,20,9,25,14,21]:[[13,18,7,14,1,14,1,18,6,21,12,21],[13,18,8,12,2,11,1,15,6,19,12,21],[13,18,6,17,1,19,2,23,7,23,13,21]][k]).w("al",{l:1,d:1.4});
  s.n().t([14,19,3.4,10,23,3.8,6,27,2.5,3.4,29,1]).w("ne",{l:0,d:0,t:2,g:"pz",mm:function(x,Y,U,V){return U<.2?"ne":gm},f:function(x,Y,U,V,t){return U>.2&&((U-.2)*3.9)%1>.76?0:p.sad?t:V>.35?2:3+g}});
  s.n().t([16,21,1.1,18,25,.9]).w("ne",{l:0,d:0,c:0});s.n().t([12,22,1,12,26,.9]).w("ne",{l:0,d:0,t:1,c:0});
  s.n().e(16.6,17.6,4,3.8).w("ca",{l:1,d:2,g:"tx"});
  /* élitro de enfrente, pintado */
  s.n().f(p.sad?[15,15,9,10,6,14,8,20,13,19]:[16,15.6,11,8,5,5.6,2.6,8,4,13,9,17,15,18],p.sad?null:[3]).w("ca",{l:1,d:1.6,g:"el"});s.b2(p.sad?8:6,p.sad?14:9,["o.t.",".o.o"],{o:["or",3],t:["tu",3]});
  var lx=p.lu>.5?31:29-sw,ly=p.lu>.5?11:23;s.n().t([19,19,1.2,24,p.lu>.5?17:22.6,1.1,lx,ly-2,1]).w("ne",{l:0,d:0,c:0});
  s.b2(lx-2.5,ly-2,["..m..",".mmm.","mhmmm"],{m:["me",2],h:["me",3]});s.b2(lx-2.5,ly+1,p.sad?["mlllm","mlllm","mlllm"]:["mlflm","mfFfm","mlflm"],{m:["me",1],l:[gm,2],f:["lz",3],F:["lz",4]});s.b2(lx-2.5,ly+4,["mmmmm"],{m:["me",2]});
  var h=p.sad?1:0;s.n().t([19,8+h,.9,17,3.6+h,.8]).w("ne",{l:0,d:0});s.n().t([26,8+h,.9,29,4+h,.8]).w("ne",{l:0,d:0});s.b2(15.5,2+h,["aa"],{a:["am",3]});s.b2(28.5,3+h,["aa"],{a:["am",3]});
  s.n().f([16.4,15+h,16.4,10+h,22,6.6+h,28.4,9.6+h,29,15+h,23,19+h]).w("ne",{l:1,d:1.6,g:"cb"});s.n().f([18.6,14+h,19,11+h,24,10+h,28.4,11.6+h,28.2,15.4+h,23.4,18+h,19.4,16.8+h]).w("cr",{og:"cb",t:2,l:0,d:0});
  s.oj(20,12+h,p.sad?"s":p.ey);s.oj(25,12+h,p.sad?"z":p.ey);s.d([19,15.6+h],"ro",3,{so:1});s.d(p.sad?[22,17+h,23,16+h,24,17+h]:[22,16+h,23,17+h,24,17+h,25,16+h],"K",0,{so:1});
  s.n().f([16,10+h,17.4,6+h,23,4.6+h,27.4,6.6+h,28.4,10+h,22,9.6+h]).w("az",{l:1,d:1});s.n().p([17,9+h,31,9+h,31,10.6+h,17,10.6+h]).w("or",{l:0,d:0,t:2});s.d([27,9+h,28,9+h,29,9+h,30,9+h],"az",1);s.d([22,7+h],"or",3)})}
arte("cocuyo",pa,pose,gran,mini)})();
/* ================= NOPALITO EN MACETA =================
   Bravucón de rancho: pencas de verdad con sus espinas, tunas maduras y una maceta de tres patas pintada a mano. */
(function(){
var pa={ve:["#0a2a2e","#14583e","#2c9a4a","#74d058","#d0f48c"],v2:["#0a2432","#10483e","#208048","#58b850","#b0e47c"],ta:["#380f22","#8a3626","#d06c34","#f4a058","#ffd49a"],cr:["#5a3a4a","#c0988c","#f6e6c8","#fff8e4","#ffffff"],tu:["#0a2a3c","#12687a","#1fb8b4","#6ae8cc","#d0fff0"],ro:["#4c0c34","#b02a5c","#f05a8a","#ff98a8","#ffd8cc"],rj:["#3c0820","#8c1430","#dc2c48","#ff6c5c","#ffb890"],am:["#5a2a10","#c07a1c","#fcc838","#ffec80","#fffbd8"],ti:["#180c1c","#2e1a28","#4c2e34","#6c4840","#8c6450"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ma:["#240e1c","#4a2024","#7a3c28","#a86038","#cc8850"],es:["#6a6040","#b0a468","#f0ecb0","#fffce0","#ffffff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={y:0,a:0,k:1,ky:1,l1:sn(u-.15)*3,l2:sn(u-.3)*3,top:sn(u-.25)*2,ey:f===4?"c":"o",mx:.35,my:0,ce:0,es:3,ti:0,pt:[0,0,0],fl:0};
 p.y=[0,0,1,1,1,0][f];p.ky=[1,1,.985,.97,.97,.985][f];
 if(an==="run"){p.y=[0,-3,-5,0,-3,-5][f];p.a=[7,5,0,-7,-5,0][f];p.ti=[4,2,-1,-4,-2,1][f];p.l1=[10,2,-10,8,2,-8][f];p.l2=[-8,0,10,-10,0,8][f];p.top=[4,-3,-5,-4,3,5][f];p.ky=[.95,1.02,1.04,.95,1.02,1.04][f];p.pt=[[0,0,3],[0,3,2],[1,2,0],[3,0,0],[2,3,0],[0,2,1]][f];p.ce=1}
 else if(an==="gracia"){p.y=[2,-2,-3,-2,-1,0][f];p.ky=[.86,1.07,1.1,1.07,1.02,.98][f];p.k=[1.08,1.05,1.09,1.07,1.02,1][f];p.l1=[12,-16,-20,-16,-8,0][f];p.l2=[12,-16,-20,-16,-8,0][f];p.es=[2,8,9,8,6,4][f];p.fl=[0,1,2,3,0,0][f];p.ey=f===0?"c":"o";p.ce=[2,3,3,3,2,1][f];p.go=1}
 else if(an==="triste"){p.y=2+[0,0,1,1,1,0][f];p.ky=.95;p.a=5;p.l1=46+sn(u)*2;p.l2=44+sn(u-.1)*2;p.top=8;p.sad=1;p.my=.7;p.es=2;p.lt=u;p.ey="o"}
 return p}
/* penca: forma de raqueta con areolas y espinas */
function penca(s,x,y,g,L,w,p,o){var i,ma=o.m||"ve";s.en(x,y,g,function(){
 /* espinas de la orilla, van atrás */
 for(i=0;i<o.n;i++){var u=(i+.5)/o.n,b=mz(-2.35,2.35,u),X=m.sin(b)*w,Y=-L*.56-m.cos(b)*L*.45,q=m.atan2(Y+L*.52,X*1.2);s.n().p([X-m.sin(q)*1.1,Y+m.cos(q)*1.1,X+m.cos(q)*p.es*1.15,Y+m.sin(q)*p.es*1.15,X+m.sin(q)*1.1,Y-m.cos(q)*1.1]).w("es",{t:3,l:0,d:0,s:0,c:0})}
 s.n().f([-w*.26,1,-w*.72,-L*.26,-w,-L*.58,-w*.74,-L*.9,0,-L*1.02,w*.76,-L*.9,w,-L*.58,w*.7,-L*.26,w*.26,1]).w(ma,{l:2,d:w*.42,dd:1.2,g:o.g,h:0});
 /* luz de canto */
 s.r([-w*.7,-L*.36,-w*.82,-L*.6,-w*.5,-L*.86,0,-L*.93],null,0,{og:o.g,dt:1});
 (o.ar||[]).forEach(function(q){var Q=s.xy(q[0]*w,-L*q[1]);s.b2(Q[0]-1.5,Q[1]-2,["e.e",".a.","ddd"],{e:["es",3],a:["am",2],d:[ma,0]})})})}
function gran(s,p){var i,c=54;
 s.en(c,98,0,function(){
  /* patas de la olla */
  [[-13,1],[13,1],[0,2]].forEach(function(q,k){var up=p.pt[k];s.n().f([q[0]-5.4,-14,q[0]+5.4,-14,q[0]+3.4,-4-up,q[0]+1.6,-up,q[0]-1.6,-up,q[0]-3.4,-4-up],[0,1]).w("ta",{l:1.4,d:4,t:2,g:"pt"+k});s.n().p([q[0]-6,-7-up,q[0]+6,-7-up,q[0]+6,-4.4-up,q[0]-6,-4.4-up]).w("cr",{og:"pt"+k,re:1})});
  s.en(0,-9+p.y,p.a*.8,function(){
   s.en(0,-16,p.ti*.6,function(){
    /* pencas-brazo del fondo y tunas */
    s.en(-13,-26*p.ky,0,function(){penca(s,0,0,-46+p.l1*-1,27,11,p,{n:9,m:"v2",g:"b1",ar:[[-.3,.4],[.25,.62],[-.35,.74]]})});
    s.en(14,-27*p.ky,0,function(){penca(s,0,0,44+p.l2,29,11.5,p,{n:9,m:"v2",g:"b2",ar:[[-.3,.5],[.3,.7],[.1,.3]]});s.en(0,0,44+p.l2,function(){s.en(3,-28,18+p.top*2,function(){s.n().f([-2,1,-4.4,-4,-3,-9,3,-9,4.4,-4,2,1]).w("ro",{l:1.4,d:2});s.r([-2,-9.4,2,-9.4],"am",2,{so:1})})})});
    s.en(0,2,0,function(){
     /* tunas y flor sobre la penca mayor */
     var T=-54*p.ky;s.en(-10,T+5,-26+p.top*1.6,function(){s.n().f([-2.6,2,-5,-4,-3.6,-10,3.6,-10,5,-4,2.6,2]).w("rj",{l:1.6,d:2.6,g:"tn"});s.d([-1,-5,2,-7,1,-2],"es",3,{so:1});s.r([-2.6,-10.2,2.6,-10.2],"am",2,{so:1})});
     s.en(11,T+5,28+p.top*1.4,function(){s.n().f([-2.4,2,-4.6,-4,-3.4,-9,3.4,-9,4.6,-4,2.4,2]).w("rj",{l:1.6,d:2.4});s.d([-1,-5,1,-7],"es",3,{so:1});s.r([-2.4,-9.4,2.4,-9.4],"am",2,{so:1})});
     s.en(1,T+3,p.top*1.6,function(){[-64,64,-34,34,0].forEach(function(g,k){s.en(0,0,g,function(){s.n().f([-1.6,0,-3.6,-6,-2.4,-11.6,0,-13,2.4,-11.6,3.6,-6,1.6,0],[3]).w("ro",{l:1.4,d:1.6,t:k<2?1:2})})});s.n().e(0,-3,3,3).w("am",{l:1,d:1})});
     s.en(0,0,0,function(){penca(s,0,2,0,53,21,p,{n:15,g:"pm",ar:[[-.62,.4],[-.72,.66],[-.5,.86],[0,.9],[.46,.86],[.78,.7],[.66,.3],[-.2,.18],[.3,.2]]})},p.k,p.ky);
     /* cara */
     var fy=-26*p.ky;s.en(2,fy,0,function(){
      s.ojo(-6.5,-1,{w:4.5,h:5.5,c:"ma",mx:p.mx,my:p.my,p:p.sad?.24:.12+p.ce*.05,a:p.sad?-.7:.5,pi:"ve",e:p.ey});
      s.ojo(8,-1,{w:4,h:5.5,c:"ma",mx:p.mx,my:p.my,p:p.sad?.24:.12+p.ce*.05,a:p.sad?.7:-.5,pi:"ve",e:p.ey});
      /* cejotas */
      if(p.sad){s.n().p([-12,-5,-3,-9,-3,-6.6,-12,-2.6]).w("v2",{t:0,s:0,c:0,l:0,d:0});s.n().p([4,-9,13,-5,13,-2.6,4,-6.6]).w("v2",{t:0,s:0,c:0,l:0,d:0})}
      else{var q=p.ce;s.n().p([-13,-10+q*.4,-2,-6.4+q,-2,-3+q,-13,-7+q*.4]).w("v2",{t:0,s:0,c:0,l:0,d:0});s.n().p([3,-6.4+q,14,-10+q*.4,14,-7+q*.4,3,-3+q]).w("v2",{t:0,s:0,c:0,l:0,d:0})}
      s.b(-14,5.4,[".aa.","aaaa"],{a:["ro",2]},{so:1});s.b(12,5.4,[".aa","aaa"],{a:["ro",2]},{so:1});
      if(p.go&&p.f){s.n().f([-5,6,1,7.6,7,6,5,12,1,13.4,-3,12]).w("K",{t:0,s:0,c:0});s.n().p([-4,6.4,6,6.4,5,8.4,-3,8.4]).w("bl",{on:["K"],t:3});s.n().e(1,12,2.6,1.6).w("ro",{on:["K"],t:2})}
      else if(p.sad){s.r([-3,10,1,7.6,5,10],"K",0,{so:1});s.lag(9,4,p.lt)}else{s.r([-4,7.4,-1,9.6,3,9.6,7,6.4],"K",0,{so:1});s.b(3.6,9.4,["a"],{a:["bl",4]},{so:1})}})})});
   /* maceta */
   s.n().f([-18,-16,18,-16,15.6,-2,9,3,-9,3,-15.6,-2],[0,1]).w("ta",{l:2.4,d:9,dd:2,g:"mc"});
   s.n().p([-20,-11.4,20,-11.4,20,-3,-20,-3]).w("cr",{og:"mc",re:1});
   for(i=-3;i<4;i++)s.n().p([i*6-3,-3.8,i*6-3,-10.4,i*6+1.4,-10.4,i*6+1.4,-6.4,i*6-.6,-6.4,i*6-.6,-7.6,i*6,-7.6,i*6,-9,i*6-1.6,-9,i*6-1.6,-3.8]).w("ma",{og:"mc",re:1});
   s.n().p([-20,-2.6,20,-2.6,20,-1.2,-20,-1.2]).w("tu",{og:"mc",re:1});
   s.n().p([-21.4,-22,21.4,-22,20.6,-15,-20.6,-15]).w("ta",{l:2,d:3,g:"bo"});s.n().p([-19.4,-22.4,19.4,-22.4,18.6,-20.6,-18.6,-20.6]).w("ti",{t:1,l:0,d:0,s:0,c:0});for(i=0;i<7;i++)s.n().e(-15+i*5,-18.2,1.2,1.2).w(i%2?"tu":"cr",{og:"bo",t:3});
   s.n().p([-9,3.4,2,3.4,2,5,-7,5]).w("ta",{t:1,on:["ta"]})});
  /* espinas disparadas */
  if(p.fl)for(i=0;i<12;i++){var a=-.5-i/12*1.0+.5,r0=31+p.fl*5.6+(i%2)*4,r1=r0+11,q=(i+.5)/12*.8+.6;s.n().p([cs(q-.007)*r0,-48+sn(q-.007)*r0*.9,cs(q)*r1,-48+sn(q)*r1*.9,cs(q+.009)*r0,-48+sn(q+.009)*r0*.9]).w("es",{t:i%2?3:2,l:0,d:0,s:0,c:0})}
 })}
function mini(s,p){var y=rd(p.y/3),a=cl(rd(p.a/4),-2,2),a1=rd(p.l1/9),a2=rd(p.l2/9),k=p.go&&p.f>0&&p.f<4?1:0,sq=p.go&&p.f===0?1:0,i;
 /* espinas que salen */
 if(p.es>5){for(i=0;i<9;i++){var g=-.5+i/8*.94-.22,r=11,L=p.f===2?6:4;s.n().p([18+cs(g-.01)*r*.8,13+sn(g-.01)*r,18+cs(g)*(r+L),13+sn(g)*(r+L),18+cs(g+.012)*r*.8,13+sn(g+.012)*r]).w("es",{t:3,l:0,d:0,s:0,c:0})}}
 [[12,p.pt[0]],[16,p.pt[2]],[20,p.pt[1]]].forEach(function(q){var up=q[1]>1?1:0;s.n().p([q[0],27+y,q[0]+4,27+y,q[0]+3,32-up,q[0]+1,32-up]).w("ta",{l:0,d:1})});
 s.en(18,31,p.a*.6,function(){s.en(-18,-31,0,function(){
  var A=p.sad?[[7,17],[29,17]]:[[8+a1*.3,10+a1],[28+a2*.3,9-a2]];
  s.n().e(A[0][0],A[0][1],4,4.8,-24).t([12,16,2,14,18,2]).w("v2",{l:1,d:1.6});s.n().e(A[1][0],A[1][1],4,4.8,24).t([24,16,2,22,18,2]).w("v2",{l:1,d:1.6});
  s.b2(A[1][0]+(p.sad?2:0),A[1][1]-7+(p.sad?3:0),[".rr","rrr"],{r:["ro",3]});s.d([A[0][0]-1,A[0][1]-1,A[0][0]+1,A[0][1]+1,A[1][0]-1,A[1][1],A[1][0]+1,A[1][1]-2],"es",3,{so:1});
  var T=rd(p.top/4);s.n().e(14+T,5+sq*2-k,1.8,2).w("rj",{l:1,d:1});s.n().e(22+T,5+sq*2-k,1.8,2).w("rj",{l:1,d:1});s.b2(16+T,2+sq*2-k,["r.r.r",".rrr.",".ryr."],{r:["ro",3],y:["am",3]});
  s.n().f([14.6,22,11.4-k,15,12-k,8+sq*2,18,4.6+sq*2-k,24+k,8+sq*2,24.6+k,15,21.4,22]).w("ve",{l:1,d:2.4,g:"pm"});s.d([14,8+sq,21,7+sq,13,12,23,17,15,19],"es",3,{so:1});
  s.oj(15,12,p.sad?"s":p.ey);s.oj(20,12,p.sad?"z":p.ey);if(!p.sad){s.d([13,10,14,10,15,11,16,11],"v2",0,{so:1});s.d([22,10,21,10,20,11,19,11],"v2",0,{so:1})}
  s.d(p.sad?[17,17,18,16,19,17]:k?[17,16,18,16,19,16,17,17,18,17,19,17]:[17,16,18,17,19,16],"K",0,{so:1});s.d([13,15,23,15],"ro",3,{so:1})})});
 s.n().p([11,23+y,25,23+y,23,30+y,13,30+y]).w("ta",{l:1,d:3,g:"mc"});s.n().p([9,25+y,27,25+y,27,28+y,9,28+y]).w("cr",{og:"mc",re:1});for(i=0;i<5;i++)s.b2(12+i*3,25+y,i%2?["a.","aa"]:["aa",".a"],{a:["ma",2]},0);
 s.n().p([10,20+y,26,20+y,26,23+y,10,23+y]).w("ta",{l:1,d:1,g:"bo"});s.d([12,21+y,16,21+y,20,21+y,24,21+y],"tu",3,{so:1})}
arte("nopalito",pa,pose,gran,mini)})();
/* ================= ELOTITO PREPARADO =================
   Anfitrión de esquina: grano por grano, mayonesa que escurre, queso, chile piquín, hojas abiertas como faldón y un vasito de esquites para convidar. */
(function(){
var pa={am:["#5c2410","#c0701c","#f6bc34","#ffe26a","#fff8c4"],a2:["#4a1c10","#a4581a","#e09c28","#f8c848","#ffe894"],cr:["#5a4060","#b8a4b8","#f8efe0","#fffaf0","#ffffff"],ch:["#4c0c1c","#a01c28","#e63c2c","#ff7a4c","#ffb880"],ve:["#0c2a2c","#1c5a3c","#4a9c40","#9ad050","#e0f090"],v2:["#0a2028","#164634","#357c38","#6cb048","#acd870"],pe:["#2c0e18","#6c2c20","#b0602c","#dc9848","#f8d088"],ma:["#2c1420","#6a3828","#a8683c","#d49a60","#f0c898"],cu:["#240c18","#58201c","#94442a","#c47440","#e8a870"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ro:["#5a1838","#b83c5c","#ff7a90","#ffb0b0","#ffe0d8"],bo:["#2a0818","#5c1024","#8c1c30","#b43c40","#d86858"],mg:["#3c0a3c","#8c1a64","#e23c94","#ff80b0","#ffc4d4"],ti:["#0a2a3c","#12687a","#1fb8b4","#6ae8cc","#d0fff0"],va:["#4a4260","#a89cb8","#efe8f4","#ffffff","#ffffff"],li:["#1c3c14","#4c8c20","#9cd83c","#d8f884","#f8ffd8"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={y:[0,0,1,1,1,0][f],a:0,ky:[1,1,.985,.97,.97,.985][f],ey:f===4?"c":"o",mx:.4,my:0,pi:sn(u-.2)*2.4,h1:sn(u-.15)*3,h2:sn(u-.3)*3,of:0,n:0,l:[0,0,0,0],bo:0,hu:0};
 if(an==="run"){p.y=[1,-1,-2,1,-1,-2][f];p.a=[5,3,1,5,3,1][f]+2;p.run=1;p.l=[pie(u,8,7),pie(u+.5,8,7)];p.pi=[-6,-9,-3,-6,-9,-3][f]*1.6;p.h1=[6,-3,-9,6,-3,-9][f];p.h2=[-7,2,8,-7,2,8][f];p.ky=[.96,1,1.01,.96,1,1.01][f]}
 else if(an==="gracia"){p.of=[.1,.6,1,1,.9,.4][f];p.y=[3,0,0,0,0,0][f];p.a=[-7,3,8,8,6,2][f];p.ky=[.92,1.01,1,1,1,1][f];p.ey=f===0?"c":f<5?"j":"o";p.bo=f>0&&f<5?1:0;p.hu=f;p.pi=[4,-4,-5,-2,1,1][f];p.h1=[8,-8,-10,-6,-2,0][f];p.h2=[8,-6,-8,-4,0,0][f]}
 else if(an==="triste"){p.y=2+[0,0,1,1,1,0][f];p.a=6;p.sad=1;p.my=.7;p.mx=.1;p.pi=12+sn(u);p.h1=14;p.h2=14;p.ky=.96;p.lt=u;p.ey="o"}
 return p}
/* hoja abierta: nervadura y orilla clara. (x,y) raíz, g rumbo, c cuánto se enrosca */
function hoja(s,x,y,g,L,w,c,ma,gr){s.en(x,y,g,function(){s.n().f([-2,-w*.5,L*.3,-w+c*.1,L*.65,-w*.8+c*.45,L,c,L*.62,w*.7+c*.4,L*.28,w*.9+c*.08,-2,w*.5],[3]).w(ma,{l:1.6,d:w*.7,g:gr});s.r([0,0,L*.3,c*.09,L*.62,c*.42,L*.9,c*.84],null,0,{og:gr,dt:-1});s.r([L*.1,-w*.5,L*.4,-w*.55+c*.16,L*.7,-w*.35+c*.5],null,0,{og:gr,dt:1})})}
/* vasito de esquites */
function vaso(s,x,y,a){s.en(x,y,a,function(){s.n().e(-3,-14,3.4,3).e(2,-15.4,3.4,3).e(5,-13.4,2.8,2.6).w("cr",{l:1.4,d:2});s.d([-4,-15,1,-17,5,-14,2,-14],"ch",2,{so:1});s.n().e(-5,-12.4,2,1.8).e(0,-12.4,2.2,2).e(5,-12,2,1.8).w("am",{l:1,d:1});
  s.n().p([-7,-12,8,-12,5.6,1,-4.6,1]).w("va",{l:1.4,d:3,g:"va"});s.n().p([-9,-8.6,9,-8.6,9,-5,-9,-5]).w("mg",{og:"va",re:1});for(var i=-2;i<3;i++)s.n().p([i*4-1.4,-5,i*4+.6,-7.6,i*4+2.6,-5]).w("va",{og:"va",re:1});s.n().p([-9,-2.8,9,-2.8,9,-1.4,-9,-1.4]).w("ti",{og:"va",re:1});
  s.n().t([5,-13,1,9,-22,1.1]).w("bl",{l:1,d:1});s.n().e(9.6,-23.4,2.2,2.6).w("bl",{l:1,d:1.2})})}
function gran(s,p){var i,j,c=54;
 s.en(c,97,0,function(){
  /* palito y patas con huarache */
  s.en(0,-20+p.y,p.a,function(){s.n().p([-2.6,-6,2.8,-6,2.4,13,-2,13]).w("ma",{l:1,d:2})});
  [[7,1],[-6,0]].forEach(function(q,k){var z=p.run?p.l[k?0:1]:[0,0,0],fx=q[0]+z[0]+1,fy=-z[1],kn=ik(q[0],-22+p.y,fx-1,fy-6,10,9,-1),t=k?2:1,g="pi"+k;s.n().t([q[0],-23+p.y,4,kn[0],kn[1],3.4,fx-1,fy-5,2.8]).w("v2",{t:t,l:1.2,d:2,g:g});
   s.n().f([fx-5,fy-3,fx-2,fy-6.4,fx+2,fy-6,fx+7,fy-3.4,fx+9.4,fy-1,fx+7,fy+.4,fx-5,fy+.4]).w("pe",{t:t,l:1.2,d:1.6,g:g+"f"});s.n().p([fx-6,fy-1,fx+10,fy-1,fx+9.6,fy+1.4,fx-5.4,fy+1.4]).w("cu",{t:k?1:0,l:0,d:0,s:0,c:0});s.r([fx-3,fy-6,fx+1,fy-1],"cu",t,{on:["pe","v2"],w:2});s.r([fx+1.6,fy-6,fx-3.4,fy-1],"cu",t+1,{on:["pe","v2"]});s.r([fx+4,fy-5,fx+5,fy-1],"cu",t,{on:["pe"],w:2})});
  s.en(0,-20+p.y,p.a,function(){
   /* pelos de elote */
   [[-7,-70,-116,20],[-3,-72,-104,24],[1,-73,-92,23],[5,-72,-78,18],[-9,-66,-134,17]].forEach(function(q,k){s.n().m(q[0],q[1]*p.ky*.87,q[2]+p.pi*(1+k*.12),q[3]*.72,3,-3.6-p.pi*.4).w("pe",{l:1.2,d:1.6,t:k%2?2:3,g:"pl"+k})});
   /* hojas de atrás */
   hoja(s,-9,-8,-152-p.h1,36,8,-11,"v2","h1");hoja(s,9,-8,-30+p.h2,33,8,11,"v2","h2");
   /* mazorca: hileras de grano que se curvan con el cuerpo */
   var KY=p.ky*.85;s.en(0,0,0,function(){s.n().f([-15,-2,-18,-20,-18.4,-40,-15,-57,-8,-69,0,-73,8,-69,15,-57,18.4,-40,18,-20,15,-2]).w("am",{l:0,d:0,g:"mz"});var A=this.A;},1,KY);
   var Q=s.xy(0,0),co=m.cos(p.a*RD),si=m.sin(p.a*RD);
   s.k("mz",["am"],function(x,y){var dx=x-Q[0],dy=y-Q[1],X=dx*co+dy*si,Y=(-dx*si+dy*co)/KY,h=Y<-46?18.4*m.sqrt(m.max(.02,1-m.pow((Y+46)/28.5,2))):18.4,v=cl(X/h,-1,1),an=m.asin(v)/m.PI*7+3.5,cx=fl(an),fx=an-cx,ry=(Y+80)/5.3+(cx%2?.5:0),r=fl(ry),fy=ry-r,t=v<-.35?3:v<.42?2:1,bo=fx<.13||fy<.17;if(bo)return[v>.42?"a2":"am",v>.62?0:1];if(fx<.42&&fy<.45&&v<.5)t++;else if(fy>.78||fx>.86)t--;return[v>.7||hs(cx,r)<.12?"a2":"am",cl(t,1,4)]});
   /* mayonesa que escurre, queso y piquín */
   s.en(0,0,0,function(){s.n().f([-18,-50,-16.4,-57,-10,-68,0,-74.4,10,-68,16.4,-57,18,-51,16.4,-44,14,-51,11,-55,8.4,-50,6,-43,3.4,-51,0,-56,-3.4,-51,-6,-47,-8.6,-53,-11,-56,-13.4,-49,-16,-43]).w("cr",{l:2.4,d:4.4,dd:0,g:"my",s:1,c:2});
    [[-9,-62],[-3,-67],[5,-65],[10,-60],[-13,-55],[1,-60],[-6,-57],[7,-70],[13,-55],[-1,-72],[5,-55]].forEach(function(q,k){if(k%3===2)s.n().p([q[0]-1.6,q[1],q[0]+1.6,q[1]-1,q[0]+1.6,q[1]+1.4,q[0]-1,q[1]+1.6]).w("ch",{og:"my",t:2});else s.n().p([q[0]-1.2,q[1]-.8,q[0]+1.2,q[1]-.8,q[0]+.9,q[1]+1,q[0]-1,q[1]+1]).w("ch",{og:"my",t:k%2?3:2})});
    s.n().p([-7,-63,-4,-64,-3.6,-61.4,-6.6,-61]).w("bl",{og:"my",t:4});s.n().p([8,-60,11,-60.4,10.6,-58,8.4,-58]).w("bl",{og:"my",t:4})},1,KY);
   /* cara sobre los granos */
   s.en(3,-33*KY,0,function(){s.n().f([-12,-2,-8,-8,0,-8,10,-8,13,-2,11,6,5,11.6,-4,11.6,-10,6]).w("am",{og:"mz",t:3,l:0,d:2.4});
    s.ojo(-5.6,-2,{w:4.5,h:5.5,c:"bo",mx:p.mx,my:p.my,p:p.sad?.26:.04,a:p.sad?-.6:0,pi:"am",pt:3,e:p.ey});s.ojo(7.4,-2,{w:4,h:5.5,c:"bo",mx:p.mx,my:p.my,p:p.sad?.26:.04,a:p.sad?.6:0,pi:"am",pt:3,e:p.ey});
    var ce=p.of>.5?-2:0;if(p.sad){s.r([-11,-7,-6,-10,-2,-10.6],"cu",1,{so:1,w:2,vz:1});s.r([4,-10.6,8,-10,12,-7],"cu",1,{so:1,w:2,vz:1})}else{s.r([-11,-9+ce,-6,-10.8+ce,-2,-9.4+ce],"cu",1,{so:1,w:2,vz:1});s.r([4,-9.4+ce,8,-10.8+ce,12,-9+ce],"cu",1,{so:1,w:2,vz:1})}
    s.b(-13,4,["aaa","aaa"],{a:["ro",2]},{so:1});s.b(10,4,["aaa","aaa"],{a:["ro",2]},{so:1});
    if(p.bo){s.n().f([-5,4.4,1,6,7,4.4,5,10.6,1,12.4,-3,10.6]).w("K",{t:0,s:0,c:0});s.n().p([-4,4.8,6,4.8,5,6.8,-3,6.8]).w("bl",{on:["K"],t:3});s.n().e(1,11,2.8,1.8).w("ro",{on:["K"],t:2})}else if(p.sad){s.r([-3,8.6,1,6.6,5,8.6],"K",0,{so:1});s.lag(9,4,p.lt)}
    else{s.n().f([-4,5,1,6.4,6,5,4,8.8,1,9.8,-2,8.8]).w("bo",{t:1,s:0,c:0,l:0,d:0});s.n().e(1,8.6,2,1.1).w("ro",{on:["bo"],t:2})}});
   /* hojas de enfrente: faldón */
   hoja(s,-10,-2,-172-p.h1*.8,30,7,9,"ve","h3");hoja(s,11,-1,-8+p.h2*.8,27,7,-9,"ve","h4");
   s.n().f([-17,-13,-10,-9,0,-7,10,-9,17,-13,16,-3,9,4,0,6,-9,4,-16,-3],[0,4]).w("ve",{l:1.8,d:5,g:"fa"});for(i=-2;i<3;i++)s.r([i*5.6,-9,i*4.4,-1,i*2.6,5],null,0,{og:"fa",dt:-1});
   s.n().f([-6,-14,0,-18,6,-14,5,-5,0,4,-5,-5],[1,4]).w("ve",{l:1.6,d:3,t:2,g:"f2"});s.r([0,-16,0,2],null,0,{og:"f2",dt:-1});
   /* brazos de hoja: uno en la cintura, otro que convida */
   var bx=mz(24,35,p.of),by=mz(-9,-25,p.of)+(p.sad?5:0);s.n().t([15,-20,2.8,mz(23,24,p.of),mz(-15,-19,p.of),2.8,bx,by,2.4]).w("ve",{l:1.2,d:2});vaso(s,bx+4,by+2,mz(4,10,p.of)-p.a+(p.sad?14:0));s.n().f([bx-1,by-5,bx+4,by-5,bx+6,by-1,bx+3,by+3,bx-2,by+2]).w("ve",{l:1.2,d:1.8});
   s.n().t([-14,-24,3,-22,-17,2.8,-17,-9,2.2]).w("ve",{l:1.2,d:2});
  });
  /* vapor de antojo */
  if(p.hu>1&&p.hu<6)for(i=0;i<2;i++){var k=p.hu-2+i*1.4,X=38+i*7+sn(k*.3)*2,Y=-58-k*5;s.n().e(X-2,Y,2.4,2.4).e(X+2,Y,2.4,2.4).p([X-4.2,Y+.8,X+4.2,Y+.8,X,Y+5]).w("ro",{l:1,d:1,t:2})}
 })}
function mini(s,p){var y=rd(p.y/3),a=p.a,h=rd(p.pi/5),r=p.run,i,o=p.of>.5?1:0;
 [[20,1],[15,0]].forEach(function(q,k){pm(s,q[0],26+y,r?p.l[k?0:1].map(function(v,i){return i===0?v*.34:v*.4}):[0,0],"v2","pe",k?2:1,1.5,4)});
 s.en(18,28,a*.7,function(){s.en(-18,-28+y,0,function(){
  s.n().m(15.6,9,-132+p.pi*1.4,7,1.7,-1).m(17.4,8,-108+p.pi*1.4,7.4,1.7,-1).m(19.4,8,-82+p.pi*1.4,7,1.7,-.6).m(21,9,-54+p.pi*1.2,5,1.5,0).w("pe",{l:1,d:1,t:2});
  var d1=rd(p.h1/6),d2=rd(p.h2/6);s.n().f([14,24,6,18+d1,1,19+d1,5,24+d1,13,28],[2]).w("v2",{l:1,d:1.6});s.n().f([22,24,30,18+d2,35,19+d2,31,24+d2,23,28],[2]).w("v2",{l:1,d:1.6});
  s.n().f([12.4,26,12,15,14,9.4,18,7,22,9.4,24,15,23.6,26]).w("am",{l:1,d:2.6,g:"mz"});s.k("mz",["am"],function(X,Y,t){var q=s.xy(0,0),c=fl((X-q[0])/2.6),v=fl(Y-q[1]+(c%2?1:0));return v%3===0?t-1:null});
  s.n().f([12,13.6,12.6,9.6,18,6,23.4,9.6,24,13.6,22.4,15.4,20.6,12.8,18.4,14.8,16,12.6,14,15.6],[]).w("cr",{l:1,d:1.4,g:"my"});s.b2(15,8,["r..r",".r..","...r"],{r:["ch",2]},0);s.d([21,10,14,11],"ch",2,{so:1});
  s.n().p([14,15,23,15,23,21,14,21]).w("am",{og:"mz",t:3});s.oj(15,15,p.sad?"s":p.ey);s.oj(20,15,p.sad?"z":p.ey);s.d([14,19,23,19],"ro",2,{so:1});
  s.d(p.sad?[17,20,18,19,19,20]:p.bo?[17,19,18,19,19,19,17,20,18,20,19,20]:[17,19,18,20,19,19],"K",0,{so:1});
  s.n().f([10,24,14,22,18,24,22,22,26,24,23,29,18,31,13,29],[0,4]).w("ve",{l:1,d:2,g:"fa"});s.d([18,25,18,26,18,27,18,28],"ve",0,{so:1});s.d([14,25,15,26,22,25,21,26],"ve",1,{so:1});
  var vx=o?30:27,vy=o?18:21;s.n().t([22,23,1.3,vx-1,vy+3,1.1]).w("ve",{l:0,d:0});s.b2(vx-1,vy-2,[".cr.","cccc","wwww","mwmw","mmmm",".tt."],{c:["cr",2],r:["ch",2],w:["va",3],m:["mg",2],t:["ti",2]});s.d([vx+3,vy-4,vx+4,vy-5],"bl",3)})});
 if(p.hu>1&&p.hu<5)s.b2(29,8-p.hu*1.2+y,["a.a","aaa",".a."],{a:["ro",2]})}
arte("elotito",pa,pose,gran,mini,{k:.96})})();
/* ================= DRON DEL MANDADO =================
   Repartidor de colonia: carcasa naranja de mensajero, cara en pantalla y la bolsa de mandado de rafia con bolillos, cilantro y jitomate. */
(function(){
var pa={me:["#12122a","#343a5e","#66709a","#a4b0cc","#ecf2fa"],os:["#080818","#181a34","#2c3056","#4c5480","#8088b4"],na:["#4a1420","#b03c18","#f27c20","#ffb44c","#ffe8a4"],pn:["#04081c","#081434","#0c2450","#14407c","#2874b4"],ci:["#0c4a6c","#1494b8","#3ce4f0","#a4fcf8","#ffffff"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],am:["#5a2a10","#c07a1c","#fcc838","#ffec80","#fffbd8"],rj:["#3c0820","#8c1430","#ec3048","#ff786c","#ffc0a0"],mg:["#3c0a3c","#8c1a64","#e8409a","#ff88b8","#ffc8d8"],ve:["#0c2a2c","#1c6440","#3cb458","#8ce078","#d8f8b0"],pa_:["#3c1c1c","#8c4c24","#d8943c","#f8cc74","#fff0b8"],al:["#3c6484","#6cb0cc","#bcecf4","#e8fffc","#ffffff"],ti:["#0a2a3c","#12687a","#1fb8b4","#6ae8cc","#d0fff0"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={x:0,y:sn(u)*2,a:sn(u-.1)*1.6,h:f,bs:sn(u-.3)*4,ey:f===4?"c":"o",mx:[0,0,1,1,0,-1][f],t:0,led:f%3===0?1:0,an2:sn(u-.25)*8,ti:0,to:0};
 if(an==="run"){p.x=2;p.y=[0,-1,-2,-1,0,1][f];p.a=11+sn(u*2)*1.4;p.bs=22+sn(u*2)*6;p.mx=1;p.an2=-22+sn(u*2)*8;p.ey="o"}
 else if(an==="gracia"){p.to=1;p.x=[-1,3,-7,-5,-2,0][f];p.y=[1,0,-2,-1,0,0][f];p.a=[4,8,-12,-7,-2,2][f];p.bs=[-6,-10,16,10,-8,-4][f];p.ey="m";p.ti=[0,0,2,1,0,0][f];p.mx=1;p.led=1;p.an2=[8,12,-22,-10,6,2][f];p.cg=[1,2,0,0,0,0][f]}
 else if(an==="triste"){p.y=10+sn(u);p.a=8;p.bs=sn(u)*2-4;p.sad=1;p.ey="t";p.led=0;p.an2=38;p.mx=.4;p.lt=u}
 return p}
function gran(s,p){var i,c=54+p.x,cy=40+p.y;
 /* rotor: aspas en dos poses y barrido */
 function rotor(x,y,w,k,at){s.n().p([x-2,y+1,x+2,y+1,x+2.6,y+7,x-2.6,y+7]).w("os",{l:1,d:1.4,t:at?1:2});var q=(p.h+k)%3,lw=[1,.62,.86][q]*w;
  s.n().e(x,y-1,w,2.2).w("al",{t:1,l:0,d:0,nol:1,s:0,c:0,f:function(X,Y){return ab(X-x)>w*.55&&(fl(X)+fl(Y))%2?null:1}});
  s.n().f([x-lw,y-1.6-q*.4,x-lw*.4,y-2.6,x,y-1.4,x+lw*.4,y-1.8,x+lw,y-.4+q*.4,x+lw*.4,y+.6,x,y-.2,x-lw*.4,y+.2]).w("al",{t:at?2:3,l:.8,d:1});s.n().e(x,y-1,2.4,2).w("na",{l:1,d:1})}
 s.en(c,cy,p.a,function(){
  /* brazos del fondo */
  s.n().t([-10,-9,3,-20,-15,2.6,-24,-18,2.4]).w("os",{l:1,d:1.6,t:1});s.n().t([12,-9,3,22,-15,2.6,27,-18,2.4]).w("os",{l:1,d:1.6,t:1});rotor(-25,-25,15,1,1);rotor(28,-25,15,2,1);
  /* antena */
  s.en(-4,-14,p.an2,function(){s.n().t([0,2,1.2,0,-12,.9]).w("me",{l:.6,d:.8});s.n().e(0,-13.6,2.8,2.8).w("rj",{t:p.led?3:1,l:1,d:1})});
  /* bolsa del mandado, cuelga de dos ganchos */
  s.en(0,14,p.bs-p.a*.6,function(){var w=p.bs*.1;
   s.r([-9,-2,-8,8,-10,14],"mg",3,{w:2});s.r([9,-2,8,8,10,14],"mg",3,{w:2});
   /* mandado */
   s.n().m(-8,16,-112,17,3,-3).m(-5,16,-88,19,3,1).m(-3,16,-66,14,3,2).w("ve",{l:1.2,d:2,g:"ci"});[[-13,3],[-8,-1],[-3,3],[-10,7],[-5,6]].forEach(function(q,k){s.n().e(q[0],q[1],2.8,2.4).w("ve",{l:1.2,d:1.2,t:k%2?2:3})});
   s.en(5,9,24,function(){s.n().f([-4,8,-5,-4,-3,-11,0,-13,3,-11,5,-4,4,8]).w("pa_",{l:1.6,d:3,g:"bo1"});[[-3,-8,3,-9.6],[-4,-3,4,-4.6],[-4,2,4,.4]].forEach(function(q){s.r(q,"pa_",4,{on:["pa_"]});s.r([q[0],q[1]+1,q[2],q[3]+1],"pa_",1,{on:["pa_"]})})});
   s.n().e(0,12,5,4.6).w("rj",{l:1.4,d:2});s.b2(s.xy(0,8)[0]-1.5,s.xy(0,8)[1]-.5,["a.a",".a."],{a:["ve",2]});
   s.n().f([-13,13,13,13,14.6+w,24,12+w,34,-11+w,35,-15+w,25],[0,1]).w("mg",{l:2,d:5,g:"bs"});
   s.k("bs",["mg"],function(x,y,t){var q=s.xy(0,0),X=x-q[0],Y=y-q[1],b=fl((X+40)/4.4)%4,m2=["mg","am","ti","bl"][b],fr=((X+40)/4.4)%1;if(fr<.2)return[m2,t-1];return[m2,(fl(Y)+fl(X/2.2))%4===0?t-1:t]});
   s.n().f([-14,12,14,12,14,15.4,-14,15.4],[0,1,2,3]).w("mg",{l:1,d:1.2})});
  /* carcasa: concha de atrás, tapa y panza */
  s.n().f([-26,-6,-22,-14,-10,-17,12,-17,24,-13,28,-4,26,8,18,14,-14,14,-24,8]).w("na",{l:2.4,d:6,dd:1.4,g:"ca",h:0});
  s.n().f([-25,3,-10,6,14,6,28,2,26,9,18,15,-14,15,-24,9]).w("os",{og:"ca",t:2,d:2.4,l:0});s.r([-25,3,-10,5.4,14,5.4,27,2],"na",0,{og:"ca"});
  s.r([-14,-16,-15,-9,-16,3],null,0,{og:"ca",dt:-1});s.r([-23,-4,-17,-5],null,0,{og:"ca",dt:-1});
  /* franjas de precaución y calcomanía */
  s.n().p([-24,5,-14,7,-14,12,-22,9]).w("am",{og:"ca",t:2});for(i=0;i<3;i++)s.n().p([-24+i*4,3,-22+i*4,3,-25+i*4,14,-27+i*4,14]).w("os",{on:["am"],t:0});
  s.b(-23,-10,["..aa.",".abba","abbba",".aaa."],{a:["bl",3],b:["rj",2]},{so:1});
  s.d([-12,-14,16,-14,20,-10,-20,-1],"na",0,{so:1});
  /* pantalla */
  s.n().f([-10,-12,18,-12,23,-8,24,0,19,5,-8,5,-13,0,-13,-8]).w("me",{l:1.4,d:2,g:"mc"});s.n().f([-8,-10.4,17,-10.4,21,-7,21.6,-1,17.6,3,-7,3,-11,-1,-11,-7]).w("pn",{l:0,d:0,s:1,c:0,g:"pa2",f:function(x,y){return fl(y+p.h)%4===0?2:1}});
  s.n().p([-9,-3,-3,-10,0,-10,-9,-1]).w("pn",{og:"pa2",t:3});
  var X=[-1,12],e=p.ey,ox=p.mx*1.6;X.forEach(function(x0,k){var q=s.xy(x0+ox,-4),a=rd(q[0]),b=rd(q[1]),M={o:["aaaa","abba","abba","aaaa","aaaa","aaaa"],c:["....","....","....","aaaa","aaaa"],m:k?[".....a","...aaa",".aabba","aaaaa.",".aaa.."]:["a.....","aaa...","abbaa.",".aaaaa","..aaa."],t:k?["aa....","aaaa..",".aaaaa","..abba","...aa."]:["....aa","..aaaa",".aaaaa",".abba.","..aa.."]}[e];s.b2(a-fl(M[0].length/2),b-3,M,{a:["ci",2],b:["ci",4]})});
  var bq=s.xy(5.5+ox,1);s.b2(rd(bq[0])-2,rd(bq[1])-1,e==="t"?[".aaa.","a...a"]:e==="m"?["aaaaa"]:["a...a",".aaa."],{a:["ci",2]});
  /* cañoncito bajo la pantalla */
  if(p.to){s.n().p([4,9,14,8,14,14,4,14]).w("me",{l:1,d:1.6});s.n().t([12,11,2.4,28,10,2]).w("me",{l:1,d:1.2});s.n().p([27,7,31,7,31,13.4,27,13.4]).w("os",{l:1,d:1})
   if(p.cg){s.n().e(33,10,1.4+p.cg*1.3,1.4+p.cg*1.3).w("ci",{t:4,l:0,d:1.4})}}
  else{s.n().e(6,10,4,3.6).w("os",{l:1,d:1.4});s.n().e(6.4,10,2,2).w("rj",{t:p.led?3:2,l:.8,d:.8})}
  /* patines */
  s.r([-14,14,-17,20],"me",2,{w:2});s.r([18,14,21,20],"me",2,{w:2});s.n().t([-22,20.6,1.5,-12,20.6,1.5]).w("me",{l:.8,d:1});s.n().t([16,20.6,1.5,26,20.6,1.5]).w("me",{l:.8,d:1});
  /* brazos y rotores de enfrente */
  s.n().t([-20,-8,3.6,-31,-13,3,-38,-15,2.8]).w("me",{l:1.2,d:2});s.n().t([24,-7,3.6,35,-12,3,40,-14,2.8]).w("me",{l:1.2,d:2});s.r([-24,-10,-34,-14.4],null,0,{on:["me"],dt:-1});rotor(-38,-21,14.6,0,0);rotor(39,-20,13,1,0);
  if(p.ti){var L=p.ti===2?22:12;s.n().p([31,10,35,4,36,8.4,42,10.4,36,12,35,16]).w("ci",{t:p.ti===2?4:3,l:0,d:0,nol:0});}
  if(p.sad){var lg=s.xy(16,2);s.lag(16,3,p.lt)}
 })}
function mini(s,p){var y=rd(p.y/3),x=rd(p.x/3),b=rd(p.bs/9),i,h=p.f%3;
 s.en(18+x,13+y,p.a*.7,function(){s.en(-18,-13,0,function(){
  function rot(X,Y,t){s.n().t([X-(h===1?3:5),Y,.8,X+(h===1?3:5),Y-(h===2?1:0),.8]).w("al",{t:t,l:0,d:0});s.d([X,Y-.5,X+.9,Y-.5],"na",2);}
  s.n().t([12,10,1.2,8,7,1]).w("os",{t:2,l:0,d:0});s.n().t([24,10,1.2,28,7,1]).w("os",{t:2,l:0,d:0});rot(7.4,5,3);rot(27.6,5,2);
  s.n().t([17,8,.7,17+(p.sad?2:0),4,.6]).w("me",{l:0,d:0});s.b2(16+(p.sad?2:0),2,["rr","rr"],{r:["rj",p.led?3:1]});
  s.en(18,20,p.bs-p.a*.7,function(){s.b2(s.xy(-3,-1)[0],s.xy(-3,-1)[1],["vv.pp","vvrpp"],{v:["ve",3],p:["pa_",3],r:["rj",2]});s.n().p([-4.6,1,4.6,1,4.2,10,-4.2,10]).w("mg",{l:0,d:1.4,g:"bs"});s.k("bs",["mg"],function(X,Y,t){var q=s.xy(0,0),c=fl(X-q[0]+20)%4;return c<1?["am",t]:c<2?["ti",t]:c<3?["bl",t]:null});s.n().p([-5.4,.6,5.4,.6,5.4,2.4,-5.4,2.4]).w("mg",{t:3,l:0,d:0})});
  s.n().f([8,13,9.4,9,14,7.4,23,7.4,27,9.4,28,13.6,26,18,21,20,13,20,9,17.4]).w("na",{l:1,d:2,g:"ca"});s.n().p([7,15.4,29,15.4,29,21,7,21]).w("os",{og:"ca",t:2});s.d([10,17,12,17,11,18,13,18],"am",3,{so:1});
  s.n().f([13,9.4,24,9.4,26,11,26,15,24,17,13,17,11.6,15,11.6,11]).w("pn",{l:0,d:0,s:1,t:1});
  var e=p.ey,X1=15+rd(p.mx*.6),E={o:["aa","aa","ab"],c:["..","..","aa"],m:["a.","aa",".a"],t:[".a","aa","a."]}[e],E2=e==="m"?[".a","aa","a."]:e==="t"?["a.","aa",".a"]:E;s.b2(X1,11,E,{a:["ci",2],b:["ci",4]});s.b2(X1+6,11,E2,{a:["ci",2],b:["ci",4]});s.d(e==="t"?[X1+3,15,X1+4,15]:[X1+3,15,X1+4,15],"ci",2,{so:1});
  if(p.to){s.n().t([23,18,1.3,29,17.6,1.1]).w("me",{l:0,d:0});if(p.cg)s.n().e(31,17.4,1.6,1.6).w("ci",{t:4,l:0,d:0});if(p.ti)s.b2(30,15,p.ti>1?["b.b..",".bbb.","bbwbb",".bbb.","b.b.."]:[".b.","bwb",".b."],{b:["ci",3],w:["ci",4]})}})})}
arte("dronsito",pa,pose,gran,mini,{k:.95,ay:48})})();
/* ================= XOLO GUARDIÁN =================
   Solemne: pecho afuera, cuello alto, mirada entrecerrada. Pectoral de turquesa con cascabeles, cempasúchil en la oreja y tobilleras de semilla. */
(function(){
var pa={xo:["#150c20","#372744","#64506c","#a08290","#e0bca8"],xf:["#100a1a","#281c34","#453450","#705a70","#a08488"],oi:["#3a1430","#7a3450","#b8606c","#e09a8c","#f8d0b8"],pe:["#3c2840","#94809c","#e8dcd4","#fbf6ea","#ffffff"],tu:["#08283c","#12607c","#20b8b8","#7cf0d8","#e0fff4"],or:["#4a2210","#a8641a","#f0ac2c","#ffdc60","#fff8c8"],na:["#5c1a10","#c04c10","#ff8c1c","#ffc040","#fff0a0"],ve:["#0c2a2c","#1c6440","#3cb458","#8ce078","#d8f8b0"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],am:["#5a2a10","#c07a1c","#ffc83c","#fff08c","#fffde0"],rj:["#3c0820","#8c1430","#dc2c48","#ff6c5c","#ffb890"],se:["#24101c","#5c2c24","#98543a","#d08c58","#f4c890"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
/* galope: [adelanto, levantada] de cada pata */
var TN=[[15,0],[1,0],[-15,4],[-21,13],[-7,13],[10,6]],TF=[[9,0],[-6,0],[-21,8],[-15,14],[2,11],[15,3]],DN=[[-10,13],[7,15],[22,9],[14,0],[-4,0],[-15,5]],DF=[[-15,8],[-3,15],[17,13],[21,3],[4,0],[-11,0]];
function pose(an,f){var u=f/6,p={x:0,y:0,cad:0,pec:[0,0,-1,-1,-1,0][f],hx:0,hy:[0,0,0,1,1,1][f],ha:0,tl:sn(u-.2)*3,o1:[0,0,-12,-5,0,0][f],o2:[0,8,3,0,0,0][f],ey:f===4?"c":"o",pp:.4,jaw:0,mx:.5,my:0,tn:[0,0],tf:[4,0],dn:[0,0],df:[5,0],st:0,pi:0};
 if(an==="run"){p.x=[-1,0,0,1,0,0][f];p.cad=[2,-2,-4,-4,-1,2][f];p.pec=[-3,-6,-4,1,3,0][f];p.st=[-4,0,5,4,0,-5][f];p.hx=[1,3,5,4,3,1][f]+3;p.hy=[4,2,4,8,9,6][f]+2;p.ha=[4,-2,-2,4,8,6][f];p.tl=[-5,-2,3,6,4,-2][f];p.o1=p.o2=[-26,-34,-38,-28,-22,-24][f];p.tn=TN[f];p.tf=TF[f];p.dn=DN[f];p.df=DF[f];p.pp=.2;p.jaw=0;p.run=1}
 else if(an==="gracia"){p.x=[-9,-1,3,3,-2,-3][f];p.cad=[7,-3,-6,-3,0,0][f];p.pec=[9,-10,-5,0,2,0][f];p.st=[-3,5,6,4,0,0][f];p.hx=[-3,7,8,8,2,0][f];p.hy=[17,-1,7,10,5,1][f];p.ha=[7,-16,4,10,4,0][f];p.jaw=[.35,1.25,0,.15,.3,0][f];p.o1=p.o2=[-44,-46,-38,-34,-14,0][f];p.tl=[-6,7,5,3,-3,0][f];p.tn=[[6,0],[-15,0],[-20,7],[-8,2],[3,0],[0,0]][f];p.tf=[[11,0],[-10,0],[-22,3],[-4,0],[8,0],[4,0]][f];p.dn=[[12,0],[20,17],[17,6],[13,0],[7,0],[0,0]][f];p.df=[[7,0],[24,12],[22,2],[17,0],[9,0],[5,0]][f];p.pp=[.44,.16,.3,.34,.3,.3][f];p.fu=f<4?1:0;p.go=1}
 else if(an==="triste"){p.y=2;p.pec=5+[0,0,1,1,1,0][f];p.cad=2;p.hx=3;p.hy=19+[0,0,0,1,1,1][f];p.ha=16;p.o1=-64;p.o2=-58;p.tl=-20;p.sad=1;p.pp=.5;p.my=.7;p.lt=u;p.ey="o"}
 return p}
function flor(s,x,y,r,k){for(var i=0;i<7;i++){var a=i/7+k;s.n().e(x+cs(a)*r*.62,y+sn(a)*r*.62,r*.46,r*.46).w("na",{l:.8,d:1,t:i>3?2:3,g:"fl"+i%2})}s.n().e(x,y,r*.5,r*.5).w("na",{l:1,d:1,t:3,g:"flc"})}
function tras(s,x,y,q,ne,g){var fx=28+q[0]+(ne?0:7),fy=97-q[1],k=cl(q[1]/12,0,1),b=q[0]<-6?1:0,hk=[fx-6-k*7-b*3,fy-14+k*7+b*3],kn=ik(x,y,hk[0],hk[1],18,17,-1),ma=ne?"xo":"xf";
 s.n().f([x-9,y-6,x+2,y-9,x+9,y-3,kn[0]+5,kn[1]-2,kn[0]+1,kn[1]+5,mz(kn[0],hk[0],.6)+1,mz(kn[1],hk[1],.6)+3,mz(kn[0],hk[0],.55)-4,mz(kn[1],hk[1],.55)-2,x-10,y+6]).t([kn[0]-.6,kn[1]+1.6,5,hk[0]+1,hk[1]-1,3]).w(ma,{l:2,d:5,dd:0,g:g});
 s.n().t([hk[0],hk[1],3,mz(hk[0],fx,.6)-.6,mz(hk[1],fy,.6),2.4,fx-1,fy-4,2.7]).w(ma,{l:1.2,d:1.8,g:g});zarpa(s,fx-1,fy,ma,{L:10,H:5.4,n:3,r:2,a:k*46+b*10,g:g+"z",un:"se"});return[hk,kn,fx,fy]}
function delan(s,x,y,q,ne,g){var fx=66+q[0]+(ne?0:7),fy=97-q[1],k=cl(q[1]/13,0,1),mu=[fx-2-k*8,fy-11+k*3],co=ik(x,y,mu[0],mu[1],13,15.6,1),ma=ne?"xo":"xf";
 s.n().t([x,y,9,mz(x,co[0],.6),mz(y,co[1],.6),7,co[0],co[1],5]).t([co[0],co[1],4.8,mz(co[0],mu[0],.5),mz(co[1],mu[1],.5),3.8,mu[0],mu[1],2.9]).w(ma,{l:1.8,d:4,g:g});
 s.n().t([mu[0],mu[1]-1,3.1,mz(mu[0],fx,.6),mz(mu[1],fy,.6),2.5,fx-.6,fy-4,2.7]).w(ma,{l:1.2,d:1.8,g:g});zarpa(s,fx-1,fy,ma,{L:10,H:5.4,n:3,r:2,a:k*60,g:g+"z",un:"se"});
 if(ne)for(var i=0;i<4;i++)s.n().e(mu[0]-3.6+i*2.5,mu[1]+2+(i===1||i===2?.8:0),1.7,1.9).w(i%2?"or":"se",{l:.8,d:.8,s:1,c:0});return[mu,co]}
function gran(s,p){var i;
 s.en(p.x,p.y,0,function(){
  var H=[29-p.st*.4,55+p.cad],C=[66+p.st*.5,56+p.pec];
  /* cola de látigo */
  var t=p.tl,T=p.sad?[H[0]-9,H[1]-2,4,H[0]-16,H[1]+10,3.2,H[0]-17,H[1]+24,2.4,H[0]-12,H[1]+35,1.4]:p.run||p.go?[H[0]-8,H[1]-5,4.2,H[0]-16,H[1]-9-t*.4,3.4,H[0]-21,H[1]-17-t,2.4,H[0]-21,H[1]-28-t*1.6,1.3]:[H[0]-8,H[1]-5,4.4,H[0]-18,H[1]-12,3.6,H[0]-22,H[1]-25+t*.3,2.8,H[0]-18+t*.6,H[1]-37,2,H[0]-10+t,H[1]-43,1.2];
  s.n().t(T).w("xo",{l:1.3,d:2,g:"co"});
  tras(s,H[0]+3,H[1],p.tf,0,"tl");delan(s,C[0]+3,C[1]+2,p.df,0,"dl");
  /* torso de galgo: pecho hondo, cintura metida */
  var mxx=(H[0]+C[0])/2,myy=(H[1]+C[1])/2;
  s.n().f([C[0]+1,C[1]-17,mxx+3,myy-12.6-p.st*.3,mxx-9,myy-12-p.st*.2,H[0]-1,H[1]-11,H[0]-10,H[1]-4,H[0]-9,H[1]+8,H[0]+2,H[1]+11,mxx-7,myy+7-p.st*.5,mxx+4,myy+11-p.st*.5,C[0]-3,C[1]+19,C[0]+8,C[1]+17,C[0]+13,C[1]+4,C[0]+11,C[1]-10]).w("xo",{l:2.4,d:8,dd:2,g:"to"});
  /* planos de luz del hombro y del lomo */
  s.n().p([C[0]-9,C[1]-10,C[0]-1,C[1]-14,C[0]+2,C[1]-10,C[0]-4,C[1]-6,C[0]-6,C[1]+4,C[0]-9,C[1]+2]).w("xo",{og:"to",dt:1,mx:3});
  /* costillas y omóplato */
  for(i=0;i<4;i++){var RX=C[0]-12-i*4.4,RY=C[1]-5+i*.8;s.n().t([RX,RY,1.1,RX-2.2,RY+6,1.2,RX-1.4,RY+13-i*1.8,.8]).w("pe",{og:"to",t:i>2?1:2});s.r([RX+1.8,RY+2,RX-.4,RY+7,RX+.4,RY+13-i*1.8],null,0,{og:"to",dt:-1})}s.r([C[0]-9,C[1]-9,C[0]-18,C[1]-9.4,C[0]-28,C[1]-8.6],"pe",2,{og:"to",pu:[4,3]});
  s.r([mxx+3,myy-9,mxx-9,myy-8.6,H[0],H[1]-7],null,0,{og:"to",dt:1});
  var tr=tras(s,H[0],H[1]+1,p.tn,1,"to2");s.n().p([H[0]-7,H[1]-3,H[0]-1,H[1]-7,H[0]+6,H[1]-6,H[0]+2,H[1]-3,H[0]-3,H[1]-1,H[0]-5,H[1]+7,H[0]-7,H[1]+5]).w("xo",{og:"to2",dt:1,mx:3});s.r([H[0]+6,H[1]-8,H[0]+11,H[1]-1,H[0]+9,H[1]+8],null,0,{og:"to",dt:-1});(function(){var o=[],z;for(z=0;z<=22;z++){var a=z/22*1.75+.3,r=6.6*(1-z/22*.84);o.push(H[0]+.6+cs(a)*r,H[1]+2+sn(a)*r)}s.r(o,"pe",2,{og:"to2",p:1})})();for(i=0;i<3;i++)s.n().e(mz(tr[1][0],tr[0][0],.24+i*.26),mz(tr[1][1],tr[0][1],.24+i*.26),1.1,1.1).w("pe",{og:"to2",t:2});
  delan(s,C[0],C[1]+3,p.dn,1,"to3");
  /* cuello */
  var X=80+p.hx,Y=30+p.hy;s.n().f([C[0]-9,C[1]-12,mz(C[0]-6,X-10,.55),mz(C[1]-14,Y+4,.55),X-8,Y-2,X+4,Y+8,mz(X+2,C[0]+13,.5),mz(Y+12,C[1]-4,.5)+1,C[0]+12,C[1]+2,C[0]+2,C[1]+3]).w("xo",{l:2,d:6,dd:1.6,g:"to3",s:0});
  s.r([X-1,Y+10,mz(X,C[0]+8,.5),mz(Y+12,C[1]-6,.5),C[0]+7,C[1]-8],null,0,{og:"to3",dt:-1});
  /* pectoral de turquesa */
  var a1=[C[0]-9,C[1]-10],a2=[mz(X+4,C[0]+14,.62),mz(Y+12,C[1],.62)],md=[C[0]+5,C[1]+1];
  s.n().f([a1[0],a1[1],mz(a1[0],md[0],.5)-1,md[1]-4,md[0],md[1],a2[0]-1,a2[1]+3,a2[0]+2,a2[1]+7,md[0]+5,md[1]+8,md[0]-6,md[1]+6,a1[0]-3,a1[1]-7+0],[0,3,4,7]).w("tu",{l:1.6,d:3,g:"pc"});
  s.k("pc",["tu"],function(x,y,t){var a=fl((x+y*.5)/3.4),b=fl((y-x*.5)/3.2);return ((x+y*.5)/3.4)%1<.24||m.abs((y-x*.5)/3.2)%1<.24?0:hs(a,b)>.72?m.min(4,t+1):null});
  s.r([a1[0],a1[1],mz(a1[0],md[0],.5)-1,md[1]-4,md[0],md[1],a2[0]-1,a2[1]+3],"or",2,{og:"pc"});s.r([a1[0]-3,a1[1]-6,md[0]-6,md[1]+5.4,md[0]+4,md[1]+7.4,a2[0]+2,a2[1]+6.4],"or",2,{og:"pc"});
  [[-6,8.4],[.4,10.6],[7,9.2]].forEach(function(q,k){s.n().f([md[0]+q[0]-1.4,md[1]+q[1]-2,md[0]+q[0]+1.4,md[1]+q[1]-2,md[0]+q[0]+2.8+p.tl*.1,md[1]+q[1]+3,md[0]+q[0]+p.tl*.1,md[1]+q[1]+4.6,md[0]+q[0]-2.8+p.tl*.1,md[1]+q[1]+3]).w("or",{l:1,d:1.4});s.d([md[0]+q[0]+p.tl*.1,md[1]+q[1]+2.4,md[0]+q[0]+p.tl*.1,md[1]+q[1]+3.4],"K",0,{so:1})});
  /* cabeza */
  s.en(X,Y,p.ha,function(){
   function oreja(x,y,g,ma,gr,k){s.en(x,y,g,function(){s.n().f([-5,2,-6.4,-6,-3,-15,1,-21.6*k,4,-13.6,5,-5,4,2],[3]).w(ma,{l:1.6,d:3,g:gr});s.n().f([-2.4,0,-3.4,-6,-1,-13,1,-18*k,2,-11.6,2.6,-5,1.6,0],[3]).w("oi",{og:gr,t:ma==="xf"?1:2,f:function(X_,Y_,U,V,t){var q=s.xy(-.4,0),q2=s.xy(1,-20);var d=(X_-q[0])*(q2[1]-q[1])-(Y_-q[1])*(q2[0]-q[0]);return d>0?t-1:t}});s.r([-5,0,-1,2.6,3,1],null,0,{og:gr,dt:-1})})}
   oreja(5,-7,17+p.o2*(p.sad?-1:1)*1,"xf","or2",.94);
   /* quijada y hocico abierto */
   var j=p.jaw;if(j>.1)s.n().f([7,6,16,7.6,26,5.6,20+j*2,9+j*8,8,8+j*6]).w("K",{t:0,l:0,d:0,s:0,c:0});if(j>.1)s.en(3,6.4,j*24,function(){s.n().f([-3,-3,8,-1,20,-1,22,1.6,18,4.4,6,5,-4,3]).w("xf",{l:1,d:2,g:"qu"});s.n().f([5,-2.4,14,-2,19,-1.4,14,.6,5,.4]).w("oi",{t:2,l:0,d:0,s:0,c:0});[8,12,16,19].forEach(function(x,k){s.n().p([x-1.2,-.6,x+1.2,-.6,x+.4,-3.4-(k===3?1.4:0)]).w("bl",{t:3,l:0,d:0,s:0,c:0})})});
   s.n().f([-10,3,-9,-6,-2,-10.4,6,-9,12,-4,20,-2.4,27,0,28.4,3.4,26,7,16,8.4,8,9,2,12,-6,10]).w("xo",{l:2,d:4,dd:0,g:"ca"});
   s.r([8,9,3,6.4,1,2],null,0,{og:"ca",dt:-1});s.r([12,-3.4,19,-1.4,25,.6],null,0,{og:"ca",dt:1});
   /* arrugas de la frente, muy de xolo */
   s.r([-4,-7,0,-5.4,4,-7],null,0,{og:"ca",dt:-1});s.r([-6,-4,-2,-3,1,-3.4],null,0,{og:"ca",dt:-1});
   oreja(-5,-6,-12+p.o1,"xo","or1",1);
   /* copete ralo */
   [[-1,-9,-128,8],[2,-9.6,-104,10],[5,-9,-82,8],[7,-7.6,-62,5]].forEach(function(q,k){s.n().m(q[0],q[1],q[2]+p.o1*.5,q[3],1.8,-2).w("pe",{l:1,d:1,t:k%2?2:3,g:"cp"})});
   s.en(-9,-4,0,function(){flor(s,0,0,5,.05+p.o1*.002);s.n().m(-3,3.6,150,6,1.8,1).w("ve",{l:1,d:1})});
   /* ojo entrecerrado con delineado */
   s.ojo(8.6,-1.4,{w:4,h:4,c:"am",mx:p.mx,my:p.my,p:p.pp,a:p.sad?-.6:p.fu?.7:.3,pi:"xo",pt:3,e:p.ey,ir:1.06});
   if(p.ey==="o")s.r([3,-.6,1,1.4,-2,2],"K",0,{og:"ca"});
   if(p.sad)s.r([3,-7,8,-8,12,-6],null,0,{og:"ca",dt:-1});else s.r([4,-5.4+(p.fu?1:0),9,-6+(p.fu?2:0),13,-3.4+(p.fu?1:0)],null,0,{og:"ca",dt:1,w:2,vz:1});
   s.d([14,1,16,2.6,18,1.4],"tu",3,{so:1});
   /* nariz, belfo y colmillos */
   s.n().f([25,-.6,29,.4,30,3,28,5,25.6,3.6]).w("K",{l:0,d:0,s:0,c:0,t:0});s.d([27,.8,28,.8],"xo",3,{so:1});
   if(j>.1){s.r([9,8.4,17,8,26,6.6],"K",0,{so:1});[11,14.6,18.4,22.4].forEach(function(x,k){s.n().p([x-1.4,7.8,x+1.5,7.6,x+.2,j<.6&&k<3?10:11.4+(k===3?1.6:0)]).w("bl",{t:3,l:0,d:0,s:0,c:0})});s.r([15,.6,19,1.6,21,0],null,0,{og:"ca",dt:-1})}
   else s.r(p.sad?[8,9.4,16,6.6,26,6]:[6,7,14,6,22,5.8,26,4.6],"K",0,{og:"ca"});
   if(p.sad)s.lag(9,4,p.lt)});
  if(p.go&&(p.f===2||p.f===3))[0,1].forEach(function(k){var q=s.xy(0,0),r=17+k*5+(p.f-2)*4,c0=[X+16,Y+10];s.r(cir(c0[0],c0[1],r*.62,r,-.17+k*.02,.17-k*.02),k?"am":"bl",k?2:3,{nol:1,p:1,w:p.f===2?2:1})})
 })}
function mini(s,p){var c=rd(p.cad/3),q=rd(p.pec/3),x=rd(p.x/3),st=rd(p.st/4),z=p.sad?1:0;function k(v){return[v[0]*.29,v[1]*.34]}
 /* pata con codo y corvejón */
 function pa_(X,Y,v,tr,ma,t){var fx=rd(X+v[0]),fy=32-rd(v[1]),w=v[1]>1.4?1:0,kx=tr?fx-1.8-w:fx-.4-w*1.4,ky=fy-(tr?5.4:5)+w;s.n().t([X,Y,tr?3:2.1,tr?X+1.4:X-.2,Y+3.4,tr?2:1.6,kx,ky,1.15,fx,fy-1.6,1.1]).w(ma,{t:t,l:t>1?.8:0,d:1,c:0,g:t>1?"to":"p"+tr});s.n().p([fx-1,fy-2,fx+2.6,fy-1.6,fx+2.6,fy,fx-1,fy]).w(ma,{t:t,l:0,d:0,c:0,g:t>1?"to":"p"+tr})}
 s.en(p.go?cl(x,-2,0):0,0,0,function(){var H=[10-st,19+c+z],C=[21+st,19+q+z],t=p.tl/4;
  s.n().t(p.sad?[H[0]-3,H[1],1.5,H[0]-6,H[1]+4,1.2,H[0]-6,H[1]+9,.9]:p.run||p.go?[H[0]-3,H[1]-2,1.6,H[0]-6,H[1]-4-t*.3,1.2,H[0]-8,H[1]-9-t*.6,.9]:[H[0]-3,H[1]-2,1.7,H[0]-6,H[1]-5,1.3,H[0]-6+t*.3,H[1]-11,1.1,H[0]-3+t*.6,H[1]-14,.8]).w("xo",{l:0,d:1});
  pa_(H[0]+3,H[1]+2,k(p.tf),1,"xf",1);pa_(C[0]+3,C[1]+4,k(p.df),0,"xf",1);
  s.n().f([C[0]+1,C[1]-5,(H[0]+C[0])/2,(H[1]+C[1])/2-4,H[0]-2,H[1]-3.6,H[0]-3.6,H[1]+1,H[0],H[1]+4,(H[0]+C[0])/2,(H[1]+C[1])/2+2,C[0]-1,C[1]+6,C[0]+4,C[1]+4,C[0]+4,C[1]-2]).w("xo",{l:1,d:2.4,g:"to"});
  s.d([C[0]-3,C[1],C[0]-3,C[1]+1,C[0]-3,C[1]+2,C[0]-5,C[1],C[0]-5,C[1]+1],"pe",2,{so:1});
  pa_(H[0]-.6,H[1]+1,k(p.tn),1,"xo",2);pa_(C[0]-.2,C[1]+4,k(p.dn),0,"xo",2);
  s.d([H[0]+2.6,H[1],H[0]+2.6,H[1]+1,H[0]+2.6,H[1]+2],"xo",0,{so:1});
  var X=(p.run||p.go?24:25)+rd(p.hx/4),Y=12+rd(p.hy/3);s.n().t([C[0]+.6,C[1]-1.6,3.2,(C[0]+X)/2+.4,(C[1]+Y)/2-1,2.4,X-1,Y+1,2.2]).w("xo",{l:1,d:1.4,g:"to",s:0});
  s.n().t([C[0]-2,C[1]-3.6,1,C[0]+1.4,C[1]+.4,1.2,C[0]+4.4,C[1]-1,1]).w("tu",{l:0,d:0,t:3});s.d([C[0]-.4,C[1]+2,C[0]+1.6,C[1]+2.4,C[0]+3.6,C[1]+1.6],"or",3);
  var o=p.sad?2:p.run||p.go&&p.f<4?1:0,f1=p.o1<-8&&!o?1:0;
  s.n().p(o===2?[X,Y-3,X-6,Y-1,X-1,Y]:o?[X+1,Y-2,X-3,Y-8,X+3,Y-3]:[X+1,Y-2,X+3.6,Y-10,X+4.6,Y-2]).w("xf",{l:0,d:0,t:2});
  if(p.jaw>.5)s.n().p([X+1,Y+2,X+7,Y+4,X+6,Y+5.6,X,Y+4]).w("xf",{l:0,d:0,t:2});
  s.n().f([X-3.6,Y,X-2.6,Y-3,X+1.4,Y-3.6,X+4,Y-1.4,X+8,Y-.6,X+8,Y+2,X+3,Y+3,X-1.6,Y+3.4]).w("xo",{l:1,d:1.2,g:"ca"});
  s.n().p(o===2?[X-2,Y-3,X-8,Y+2,X-3,Y+1.4]:o?[X-3.6,Y-1,X-8,Y-7,X,Y-3.6]:[X-4,Y-1.6,X-4-f1*2,Y-10.4+f1,X+1.4,Y-3.4]).w("xo",{l:1,d:0});s.d(o===2?[X-4,Y,X-5,Y]:o?[X-4,Y-4,X-5,Y-5]:[X-2-f1*.6,Y-6,X-2,Y-5,X-1.6,Y-4],"oi",3,{so:1});
  s.d([X,Y-5,X+1,Y-5,X,Y-4,X+1.6,Y-6],"pe",3);s.b2(X-5,Y-2,[".a.","aba",".a."],{a:["na",3],b:["am",3]});
  s.d([X+7,Y-1,X+7.6,Y-1,X+7,Y],"K",0);s.b2(X+1,Y-1,p.ey==="c"||p.sad?["..","KK"]:["Ka","KK"],{K:["K",0],a:["am",3]});if(p.jaw>.5||p.go&&p.f===2)s.d([X+4,Y+3,X+6,Y+3],"bl",4);
  if(p.go&&p.f===2)s.r(cir(X+5,Y+2,5,8,-.16,.16),"bl",3,{nol:1,p:1})})}
arte("xolo",pa,pose,gran,mini,{k:.875,ax:56})})();
/* ================= COLIBRÍ CHISPA =================
   Chuparrosa de amarre: gorguera que cambia de color, copete de relámpago y un listón rojo con su milagrito amarrado a la patita. */
(function(){
var pa={ve:["#08182c","#0c4c4c","#12986c","#54dc84","#d8ffb0"],v2:["#081430","#0c3c50","#107464","#2cb078","#8cf0a0"],mg:["#38083c","#941860","#f03c90","#ff90a8","#ffe0c8"],cr:["#40385c","#a098b8","#ece8ec","#ffffff","#ffffff"],al:["#101038","#2c3878","#5468bc","#94b4ec","#dcf4ff"],a2:["#0c0c2c","#1c2050","#343c80","#5c70b8","#9cb8ec"],am:["#5a2a10","#c88014","#ffd028","#fff280","#ffffff"],rj:["#3c0820","#94142c","#ec2c44","#ff7060","#ffc0a0"],or:["#4a2210","#a8641a","#f0ac2c","#ffdc60","#fff8c8"],ne:["#0a0818","#1c1a34","#3a365c","#6c6890","#a8a4c4"],co:["#1c0c24","#4c1c38","#94383c","#dc7448","#ffc080"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ci:["#0c4a6c","#1494b8","#3ce4f0","#a4fcf8","#ffffff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={x:0,y:sn(u)*2,a:0,w:f%3,co:sn(u*2)*4,li:sn(u-.2)*1,ey:f===4?"c":"o",mx:.4,my:0,hy:0,cr:sn(u-.3)*5,gl:f%6,es:0,ha:0,lc:0};
 if(an==="run"){p.a=26;p.x=-1;p.y=[0,-2,-1,1,2,1][f]+1;p.rw=1;p.co=-6+sn(u*2)*3;p.lc=1;p.li=sn(u*2);p.cr=-14;p.es=1;p.ha=-18;p.hy=1}
 else if(an==="gracia"){p.go=1;p.x=[-5,6,4,-4,-5,0][f];p.y=[4,3,-8,-8,2,2][f];p.a=[14,36,-20,-34,6,4][f];p.w=[0,2,0,2,1,0][f];p.co=[8,-6,10,14,2,0][f];p.li=[1,-1,.6,-.6,1,0][f];p.lc=[0,1,.6,0,0,0][f];p.cr=[8,-18,-6,10,4,0][f];p.ha=[-8,-22,8,14,-4,0][f];p.ch=f;p.ey=f>0&&f<5?"j":"o"}
 else if(an==="triste"){p.y=7+sn(u);p.a=-8;p.w=[2,1,2,1,2,1][f];p.co=-16;p.lc=-.6;p.cr=-44;p.ha=22;p.hy=3;p.sad=1;p.my=.7;p.mx=.1;p.lt=u;p.ey="o"}
 return p}
/* ala de guadaña: diez remeras que se acortan, coberteras de escama y brazo corto */
function ala(s,x,y,g,fl_,ma,mc,gr,k){s.en(x,y,g,function(){var i,n=10,v;
 for(i=0;i<n;i++){v=i/(n-1);s.pl_(11-v*10,v*3.6,v*v*22+v*30,(46-v*24-v*v*8)*k,3.1+m.sin(v*3)*.8,ma,{c:(9-v*7)*k,l:1,d:2.2,rd:-1,g:gr+i})}
 for(i=0;i<7;i++){v=i/6;s.pl_(11-v*11,-1+v*4,v*58+2,(17-v*5)*k,2.8,mc,{c:1.4,l:1,d:1.6,rq:0,g:gr+"c"+i})}
 for(i=0;i<4;i++){v=i/3;s.pl_(7-v*8,-1.4+v*3,v*64,(9-v*2)*k,2.5,mc,{l:1.2,d:1,t:3,rq:0,g:gr+"d"+i})}
 s.n().t([-4,1,4.4,4,-1.8,3.4,14,-1.4,1.8]).w(mc,{l:1.4,d:1.6,g:gr+"b"})},k<1?.94:1,fl_*(k<1?.94:1))}
function gran(s,p){var i;
 s.en(47+p.x,59+p.y,p.a,function(){
  var W=[[-128,1,-100,1],[178,1,-160,1],[106,-1,82,-1]][p.w];if(p.rw)W=[[-152,1,-126,1],[178,1,-168,1],[136,-1,116,-1]][p.w];
  if(p.w===1){s.r(cir(2,-6,46,42,-.39,-.31),"al",3,{nol:1,p:1});s.r(cir(2,-6,40,36,-.41,-.32),"al",2,{nol:1,p:1});s.r(cir(2,-6,44,40,.34,.42),"al",2,{nol:1,p:1})}
  ala(s,8,-10,W[2],W[3],"a2","v2","af",.86);
  /* cola en abanico con puntas claras */
  s.en(-15,17,130+p.co,function(){for(i=0;i<5;i++){var k=[2,-2,1,-1,0][i];s.en(0,0,k*(13-p.co*.2),function(){s.pl_(0,0,0,26-ab(k)*1.6,4,k?"co":"v2",{ro:1,tip:k?"cr":null,tl:.2,l:1,d:2.4,g:"cl"+i})})}});
  /* patitas recogidas; de una cuelga el listón con su milagrito */
  s.n().t([4,16,1.6,7,21,1.3,11,20.6,.9]).w("ne",{l:.6,d:.6});s.n().t([-1,17,1.6,1,23,1.3,5,23.4,.9]).w("ne",{l:.6,d:.6});
  s.en(1,22,-p.a,function(){var q=p.li,lc=p.lc,T=[0,0,1.3,mz(-6,-9,lc)-q,mz(4,1,lc)+q,1.7,mz(-10,-19,lc)+q*2,mz(10,4,lc)-q*2,1.7,mz(-13,-28,lc)+q*3,mz(17,1,lc)+q*2.4*lc,1.6,mz(-20,-36,lc)+q*3,mz(22,5,lc)-q*3*lc,1.1];
   s.n().t(T).w("rj",{l:1,d:1.4,f:function(x,y,U,V,t){return m.sin(U*11+q)>.35?m.min(4,t+1):m.sin(U*11+q)<-.5?1:t}});s.n().f([0,0,-4,-4.4,-6.4,-1,-3,1.6]).f([0,0,4,-3,6,.6,3,2.6]).w("rj",{l:1,d:1});s.n().e(0,.2,1.9,1.9).w("rj",{t:3,l:0,d:1});
   s.en(2,2,lc*26+q*5,function(){s.r([0,0,0,7],"am",3,{nol:1});s.n().e(-1.9,8.6,2.3,2.3).e(1.9,8.6,2.3,2.3).p([-4,9.4,4,9.4,0,14]).w("or",{l:1,d:1.2});s.d([-2,8],"or",4,{so:1})})});
  /* cuerpo compacto, pecho lleno */
  s.n().f([14,-30,5,-24,-5,-11,-13,3,-19,14,-17,21,-9,20,4,13.6,15,3,22,-9,22,-21]).w("ve",{l:2.4,d:4,g:"cu"});
  s.n().f([15,-10,6,-5,-2,4,-8,14,-9,23,4,16,17,5,24,-6,20,-13]).me([9,-9,2,-1,-4,8,-8,17],6,5,2.8,-16,1).w("cr",{on:["ve"],l:0,d:3.4,z:[2,4],t:2,g:"cu"});
  s.k("cu",["ve"],function(x,y,t){var q=s.xy(0,0),an=(p.a-52)*RD,c=m.cos(an),n=m.sin(an),X=(x-q[0])*c+(y-q[1])*n,Y=-(x-q[0])*n+(y-q[1])*c,r=fl(Y/4.4),fx=((X+(r%2?2.2:0))/4.4%1+1)%1-.5,fy=(Y/4.4%1+1)%1;return fy>.9-ab(fx)*1.1&&fy<1.16-ab(fx)*1.1?t-1:fy<.3&&fx<0&&t===2?3:null});
  /* cabeza */
  s.en(16,-20+p.hy,p.ha,function(){
   /* copete de relámpago */
   s.en(-5,-5,p.cr-62,function(){s.n().p([-2,2,-5,-7,-2,-6.4,-5,-16,3.4,-5.6,.4,-6,4,2]).w("am",{t:2,l:1,d:1.4})});s.en(-2,-8,p.cr*1.2-26,function(){s.n().p([-3,3,-6,-9,-2.4,-8,-4,-20,4.6,-7,1,-7.4,5,3]).w("am",{l:1.4,d:1.8})});
   s.n().f([-11,3,-10,-6,-4,-11.6,4,-12,10.6,-7,13,0,10,7,2,10,-7,9]).w("ve",{l:2,d:4,g:"ca"});
   s.k("ca",["ve"],function(x,y,t){return (fl(x)+fl(y)*2)%5===0&&t===2&&(fl(y)%2)?3:null});
   s.n().t([10,-1,2.8,22,.4,1.8,34,3.2,1.2,43,6,.7]).w("ne",{l:.8,d:1,f:function(x,y,U,V,t){return V<-.2?3:V>.5?1:2}});s.r([11,1,24,2.2,36,4.6],"K",0,{on:["ne"]});
   /* gorguera iridiscente: el brillo camina */
   s.n().f([12,2,5,4,-4,6,-9,9,-10,15,-4,21,4,22,10,16,13,9]).me([-9,12,-6,19,2,22,9,17],5,4,2.8,4,0).w("mg",{l:1.6,d:4,g:"gg"});
   s.k("gg",["mg"],function(x,y,t){var q=s.xy(0,12),r=fl((y-q[1]+40)/3.4),fx=(((x-q[0]+40)+(r%2?1.8:0))/3.6)%1-.5,fy=((y-q[1]+40)/3.4)%1,b=(r+fl((x-q[0]+40)/7)+p.gl)%6;if(fy>.92-ab(fx)*.9)return t-1;return b===0?["am",3]:b===1?["mg",4]:b===2?t+1:null});
   s.ojo(3.4,-2.4,{w:3.5,h:4,c:"co",mx:p.mx,my:p.my,p:p.sad?.3:.02,a:p.sad?-.6:0,pi:"ve",e:p.ey,ir:1.1,bl:"bl"});s.d([-2,-1,-3,0,-3,1,-2,2],"cr",3,{so:1});
   if(!p.sad)s.r([-1,-7.4,4,-8.4,8,-6.4],"am",2,{so:1});else{s.r([-2,-6,2,-8.4,6,-9],"am",2,{so:1});s.lag(-1,3,p.lt)}});
  ala(s,1,-8,W[0],W[1],"al","ve","ac",.96);
  if(p.es)[[-44,-14,14],[-46,4,16],[-42,20,12]].forEach(function(q,k){var d=(p.f*7+k*9)%16;s.r([q[0]-d+8,q[1],q[0]-d+8+q[2],q[1]],k===1?"am":"ci",3,{nol:1})})});
 if(p.go&&p.ch>0&&p.ch<5){var R0=[0,.05,.3,.62,.9,1][p.ch],c0=[52,56];s.r(cir(c0[0],c0[1],48,44,R0-.38,R0-.08),"am",3,{nol:1,p:1,w:2});s.r(cir(c0[0],c0[1],43,39,R0-.3,R0-.06),"ci",3,{nol:1,p:1});s.r(cir(c0[0],c0[1],38,34,R0-.2,R0-.05),"mg",3,{nol:1,p:1});
  [[12,14],[97,86],[94,16],[10,90]].forEach(function(q,k){if((k+p.ch)%2)s.n().p([q[0]+1,q[1]-6,q[0]-3,q[1]+1,q[0],q[1]+1,q[0]-1,q[1]+6,q[0]+4,q[1]-1,q[0]+1,q[1]-1]).w("am",{t:3,l:0,d:0,s:0,c:0})})}}
function mini(s,p){var y=rd(p.y/3),x=rd(p.x/3),W=p.w;
 s.en(16+x,17+y,p.a*.8,function(){
  /* ala de atrás */
  s.n().f(W===0?[2,-4,3,-13,7,-17,7,-9,5,-3]:W===1?[1,-3,-5,-9,-9,-8,-6,-3,0,0]:[3,-1,5,8,9,10,8,3,6,-2]).w("a2",{l:0,d:0,t:2});
  s.n().f([-5,5,-11,9,-12,12,-8,13,-3,8]).w("co",{l:1,d:1.4});s.d([-11.5,11.5,-10.5,12.5,-9,12.6],"cr",3,{so:1});
  var l=p.li,c=p.lc;s.d([0,7,2,7],"ne",2);s.r([1,8,mz(-1,-4,c),mz(10,9,c)+l,mz(-4,-8,c),mz(11,8,c)-l,mz(-6,-12,c),mz(14,10,c)+l],"rj",3,{});s.b2(s.xy(2,9)[0],s.xy(2,9)[1],["oo","oo"],{o:["or",3]});
  s.n().f([5,-9,1,-6,-3,0,-7,5,-5,8,1,6,6,1,8,-4,8,-8]).w("ve",{l:1,d:1.4,g:"cu"});s.n().f([5,-2,1,1,-4,7,1,7,7,1,8,-4]).w("cr",{on:["ve"],l:0,d:1.4});
  s.en(6,-6,p.ha*.6,function(){
   s.n().p([-3,-2,-9,-6-p.cr*.1,-5,-6,-6,-10-p.cr*.1,1,-4]).w("am",{l:1,d:0});
   s.n().f([-4,1,-3.6,-3,0,-4.6,4,-3,5,0,3,3.6,-2,3.6]).w("ve",{l:1,d:1.4,g:"ca"});
   s.n().t([4,0,.9,9,.5,.8,13.4,1.4,.5]).w("ne",{l:0,d:0,t:3});s.n().f([4,1,0,2,-3,4,-2,8,2,8,5,4.4]).w("mg",{l:0,d:1.4,g:"gg"});s.k("gg",["mg"],function(X,Y,t){return (fl(X)+fl(Y)*2+p.gl)%5===0?["am",3]:null});
   var e=s.xy(1,-1.6);s.b2(e[0]-1,e[1]-1,p.ey==="c"?["..","KK"]:p.ey==="j"?[".K","K."]:["wK","KK"],{K:["K",0],w:["bl",4]});if(p.sad)s.d([-1,-3.6,0,-3.6],"am",2,{so:1})});
  s.n().f(W===0?[3,-3,-2,-9,-8,-15,-11,-16,-10,-11,-6,-5,0,0]:W===1?[3,-3,-6,-6,-14,-6,-16,-4,-11,-1,-3,1,2,1]:[4,-2,1,6,-3,13,-2,15,3,11,7,4,7,0]).w("al",{l:1,d:1.6,g:"al"});
  s.n().f(W===0?[4,-2,0,-7,-4,-7,-3,-3,1,1]:W===1?[3,-3,-3,-5,-6,-3,-3,0,2,1]:[4,-2,2,3,1,6,4,5,7,0]).w("ve",{l:1,d:1,t:2})},.93);
 if(p.es)[[2,12,4],[1,20,5],[3,28,3]].forEach(function(q,k){var d=(p.f*2+k*3)%5;s.r([q[0]+4-d,q[1],q[0]+4-d+q[2],q[1]],k%2?"ci":"am",3,{nol:1})});
 if(p.go&&p.f>0&&p.f<5){var R0=[0,.05,.3,.62,.9][p.f];s.r(cir(17,19,16,14,R0-.34,R0-.08),"am",3,{nol:1,p:1});s.r(cir(17,19,14,12,R0-.26,R0-.08),"ci",3,{nol:1,p:1})}}
arte("colibri",pa,pose,gran,mini,{k:.92,ax:56,ay:30})})();
/* ================= VAMPI GOLOSO =================
   Murciélago de hoja nasal con servilleta bordada al cuello y una pitahaya mordida. No quita la vista de la fruta. */
(function(){
var pa={pu:["#160a2c","#3c1e64","#6c3ca4","#a070d4","#e0b8f4"],p2:["#100824","#2c1650","#4c2880","#7448ac","#a87cd4"],mo:["#1c0834","#4c1460","#8c2888","#c84ca0","#f090c0"],m2:["#12062a","#30104c","#5c1c6c","#8c347c","#bc609c"],hu:["#2c1444","#6c3c88","#b07cc4","#dcb4e0","#ffe8f8"],cr:["#4c2c58","#a888a8","#ecdcd8","#fff4e8","#ffffff"],ro:["#5a1440","#b03c70","#f47ca4","#ffb4b8","#ffe4d8"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],rj:["#36061c","#8c102c","#e42844","#ff6c60","#ffb8a0"],pt:["#4c0838","#a4146c","#ec2c94","#ff70b0","#ffc0d4"],ve:["#0c2a2c","#1c6440","#50b83c","#a4e058","#ecf8a8"],ne:["#0c0818","#1c1430","#342848","#584870","#8c7ca4"],am:["#5a2a10","#c07a1c","#ffc83c","#fff08c","#fffde0"],az:["#0a1c4c","#1c4c9c","#3c8ce0","#90c8f8","#e0f4ff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
/* ala: muñeca y puntas de los tres dedos */
var AL=[[34,-19,50,-29,53,-4,42,15],[36,-12,52,-15,52,10,39,22],[36,-3,52,4,48,24,33,28],[31,8,45,22,35,34,20,31],[28,3,42,14,34,28,20,28],[31,-10,46,-15,46,6,35,20]];
function pose(an,f){var u=f/6,p={x:0,y:[2,0,-2,-3,-1,1][f],a:0,w:f,hx:0,hy:sn(u-.15)*1.2,ha:0,o1:sn(u-.25)*4+[0,0,12,4,0,0][f],o2:sn(u-.35)*4,ey:f===4?"c":"o",mx:.2,my:.3,bo:0,fy:sn(u-.3)*1.6,fx:0,fr:1,bi:sn(u-.3)*2,le:f>1&&f<5?1:0,mo:0};
 if(an==="run"){p.a=13;p.x=1;p.y=[3,0,-3,-4,-1,2][f];p.o1=-22+sn(u)*5;p.o2=-18+sn(u)*5;p.fx=-7+sn(u)*2;p.fy=1+sn(u-.2)*2;p.bi=-9+sn(u)*4;p.my=0;p.mx=.5;p.le=0}
 else if(an==="gracia"){p.go=1;p.y=[1,2,3,1,0,1][f];p.hx=[-3,2,3,2,1,0][f];p.hy=[-1,5,8,5,3,1][f];p.ha=[-12,12,16,8,2,0][f];p.bo=[1,1.5,0,0,0,0][f];p.fy=[-2,-12,-15,-10,-5,-1][f];p.fx=[0,5,6,4,2,0][f];p.ey=["o","o","j","j","j","o"][f];p.my=.8;p.mo=[0,0,1,2,2,2][f];p.o1=[14,-20,-26,-6,4,2][f];p.o2=[12,-18,-22,-4,2,0][f];p.sp=[0,0,1,2,0,0][f];p.ch=f===3||f===4?1:0;p.le=f===5?1:0;p.w=[0,2,3,4,5,0][f]}
 else if(an==="triste"){p.y=9+sn(u)*1.4;p.w=[3,4,3,4,3,4][f];p.o1=-54;p.o2=48;p.hy=4;p.ha=8;p.sad=1;p.my=.8;p.mx=.2;p.fr=0;p.lt=u;p.ey="o";p.le=0}
 return p}
/* membrana con festón, dedos de hueso y brazo peludo; d=-1 la de enfrente */
function ala(s,p,d,k){var A=AL[p.w].map(function(v,i){return i%2?v:v*d*k}),S=[11*d*k,1],H=[9*d*k,20],W=[A[0],A[1]],i,ne=d<0,ma=ne?"mo":"m2",E=ik(S[0],S[1],W[0],W[1],19,18,d);
 function me(a,b,q){return[mz((a[0]+b[0])/2,W[0],q),mz((a[1]+b[1])/2,W[1],q)]}
 var F=[[A[2],A[3]],[A[4],A[5]],[A[6],A[7]]],a=me(F[0],F[1],.3),b=me(F[1],F[2],.3),c=[(F[2][0]+H[0])/2,(F[2][1]+H[1])/2-7];
 s.n().f([S[0],S[1]-2,E[0],E[1]-1,W[0],W[1],(W[0]+F[0][0])/2,(W[1]+F[0][1])/2-1.6,F[0][0],F[0][1],a[0],a[1],F[1][0],F[1][1],b[0],b[1],F[2][0],F[2][1],c[0],c[1],H[0],H[1]],[2,4,6,8,10]).w(ma,{l:0,d:4,dd:1.2,g:ne?"m1":"m0"});
 /* pliegues: cada paño lleva su luz junto al dedo */
 F.forEach(function(f,j){var n=F[j+1]||H;s.n().p([W[0],W[1],f[0],f[1],mz(f[0],n[0],.24),mz(f[1],n[1],.24)]).w(ma,{og:ne?"m1":"m0",dt:1,mx:3})});
 s.r([mz(E[0],H[0],.1),mz(E[1],H[1],.1),mz(E[0],c[0],.5),mz(E[1],c[1],.5),c[0],c[1]],null,0,{og:ne?"m1":"m0",dt:-1});
 F.forEach(function(f,j){var X=mz(W[0],f[0],.5),Y=mz(W[1],f[1],.5)-1.4+j*.6;s.n().t([W[0],W[1],1.8,X,Y,1.4,f[0],f[1],.8]).w(ne?"hu":"p2",{t:2,l:.7,d:.9,g:"de"+d+j});});
 s.n().t([S[0],S[1],4.4,E[0],E[1],3,W[0],W[1],2.2]).w(ne?"pu":"p2",{l:1.3,d:2,z:[1.4,4],g:"br"+d});
 s.n().m(W[0],W[1],-90+d*24,7,1.8,d*2).w("cr",{l:1,d:1})}
function pitahaya(s,x,y,a,mo){s.en(x,y,a,function(){var i;
 [[-11,-2,-168],[-9,6,146],[-2,10,104],[6,9,64],[11,3,18],[-10,-8,-140],[11,-6,-28]].forEach(function(q,k){s.n().m(q[0]*.86,q[1]*.86,q[2],8,3.2,k%2?2:-2).w("ve",{l:1,d:1.4,t:k%2?2:3,g:"es"+k})});
 s.n().f([-11,-3,-9,7,0,11,9,7,11,-3,8,-9,0,-11,-8,-9]).w("pt",{l:1.6,d:3,g:"pi"});
 s.n().f([-8.6,-4,-7,4.6,0,7.6,7,4.6,8.8,-4,6,-8.4,0,-9.4,-6.4,-8]).w("rj",{l:0,d:2,g:"pu",t:2});s.r(cir(0,-1,8.4,8.4,.05,.45),"pt",3,{og:"pu",p:1});
 [[-4,-4],[1,-6],[5,-3],[-1,-1],[-5,1],[3,1.6],[0,4.4],[-3,4.4],[6,1]].forEach(function(q){s.d(q,"ne",0,{so:1})});
 if(mo){s.n().e(4,-10,4.6,4).e(9,-7,4,3.6);if(mo>1)s.e(-2,-11,4.4,3.6);s.w("bl",{t:2,on:["rj"],f:function(){return 3}});s.n().e(4.6,-11,4.2,3.6).e(9.6,-8,3.6,3.2);if(mo>1)s.e(-2,-12,4,3.2);var K=s.K,w=s.W;for(var Y=s.y0;Y<=s.y1;Y++)for(var X=s.x0;X<=s.x1;X++){var z=Y*w+X;if(K[z]&&(s.G[z]===s.gn.pu||s.G[z]===s.gn.pi)){s.M[z]=0;s.G[z]=0}}}})}
function gran(s,p){var i;
 s.en(53+p.x,50+p.y,p.a,function(){
  ala(s,p,1,.86);ala(s,p,-1,1);
  /* cuerpo chico y peludo, patas que agarran la fruta */
  s.n().f([-12,2,-12,14,-7,22,3,24,11,20,14,10,12,0]).me([12,10,8,22,-4,24,-12,14],6,5,3,16,1).w("pu",{l:1.6,d:4,z:[2.4,4],g:"cu"});
  if(p.fr)pitahaya(s,2+p.fx,31+p.fy,p.fx*2-8,p.mo);
  [[-5,0],[7,1]].forEach(function(q){var X=q[0]+(p.fr?p.fx:0),Y=p.fr?27+p.fy:28;s.n().t([q[0],18,3.2,X-1,mz(20,Y,.6),2.4,X,Y-2,1.8]).w("p2",{l:1,d:1.2});dedos(s,X,Y-1.6,86,3,5,1.1,"ne",{ab:34,t:3,g:"ga"+q[1]})});
  /* cabeza */
  s.en(2+p.hx,-11+p.hy,p.ha,function(){
   function oreja(x,y,g,ma,gr,L){s.en(x,y,g,function(){s.n().f([-8,4,-10,-7,-6,-L*.72,1,-L,7,-L*.62,9,-6,7,4],[3]).w(ma,{l:1.8,d:4,g:gr});s.n().f([-4.6,2,-6,-7,-3,-L*.66,1,-L*.84,4,-L*.55,5,-5,3.6,2],[3]).w("ro",{og:gr,t:ma==="p2"?1:2,l:0,d:2.4});for(i=0;i<3;i++)s.r([-3.4,-5-i*4,0,-4-i*4,3.4,-5.6-i*4],null,0,{on:["ro"],og:gr,dt:-1});s.r([-7,1,0,4,6,2],null,0,{og:gr,dt:-1})})}
   oreja(12,-13,20-p.o2,"p2","o2",25);oreja(-10,-13,-20+p.o1,"pu","o1",27);
   s.n().f([-19,-1,-17,-11,-9,-17,4,-17.6,14,-14,20,-4,18,6,10,12,-4,13,-15,8]).me([10,13,-4,14.4,-15,9,-20,-1],6,6,3.4,10,2).me([-17,-10,-9,-17,4,-18],4,4.4,2.6,-14,-1).w("pu",{l:2,d:5,z:[2.4,5],g:"ca"});
   /* antifaz claro en corazón */
   s.n().f([4,-6,-3,-11,-11,-8,-12,1,-5,9,4,12,12,8,17,0,15,-8,9,-11],[0]).w("cr",{og:"ca",l:0,d:3,z:[1.4,4]});
   s.ojo(-4,-2,{w:5.5,h:6.5,c:"am",mx:p.mx,my:p.my,p:p.sad?.26:p.bo?.12:0,a:p.sad?-.6:p.bo?.4:0,pi:"cr",e:p.ey,pu:p.go?.36:.6});
   s.ojo(10.6,-2,{w:4,h:6.5,c:"am",mx:p.mx,my:p.my,p:p.sad?.26:p.bo?.12:0,a:p.sad?.6:p.bo?-.4:0,pi:"cr",e:p.ey,pu:p.go?.36:.6});
   if(p.sad){s.r([-11,-9,-6,-11.6,-1,-12],"p2",0,{so:1,w:2,vz:1});s.r([8,-12,12,-11.6,16,-9],"p2",0,{so:1,w:2,vz:1})}else if(p.bo){s.r([-11,-12,-5,-10.6,0,-8.6],"p2",0,{so:1,w:2,vz:1});s.r([7,-8.6,11,-10.6,16,-12],"p2",0,{so:1,w:2,vz:1})}
   /* hoja nasal */
   s.n().f([4,-4,1.6,1,1.4,4,4,5.4,7,4,6.8,1],[0]).w("ro",{l:1,d:1.4});s.d([2.6,3.4,5.6,3.4],"K",0,{so:1});
   /* boca golosa */
   if(p.bo){var b=p.bo;s.n().f([-6,6.4,4,8,14,6,12,9+b*4,5,11+b*5,-3,9.6+b*4]).w("K",{t:0,s:0,c:0});s.n().f([-1,10+b*3,5,8+b*3,10,9.6+b*3,5,11+b*4]).w("ro",{on:["K"],t:2,l:.8});[-3,11].forEach(function(x){s.n().p([x-1.8,6.6,x+1.8,6.8,x+.2,12.6]).w("bl",{t:3,l:0,d:0,s:0,c:0})});s.r([0,7.4,8,7.6],"bl",3,{on:["K"]})}
   else if(p.sad){s.r([0,10,4,7.8,9,10],"K",0,{so:1});s.lag(-6,5,p.lt)}
   else if(p.ch)s.r([0,7.6,4,8.8,9,7.4],"K",0,{so:1});
   else{/* se relame: sonrisa abierta, colmillitos y lengua que barre */var tq=[8,10,12,10,8,6][p.f];s.n().f([-6,5,-1,6.6,4,6.4,10,6.6,15,4.6,12,9.6,4,11.4,-3,9.6]).w("K",{t:0,s:0,c:0});s.n().f([tq-4,8.6,tq,8,tq+3.4,7.4,tq+4.4,11,tq+1.4,14.4,tq-2.4,12.4]).w("ro",{l:1,d:1.2,s:1,c:0});s.r([tq,8.8,tq+1,12],null,0,{on:["ro"],dt:-1});[-2.4,9.6].forEach(function(x){s.n().p([x-1.4,5.8,x+1.4,6,x+.1,9.8]).w("bl",{t:3,l:0,d:0,s:0,c:0})})}
   /* jugo en los cachetes */
   s.b(-13,5,[".aa.","aaab",".ab."],{a:["rj",2],b:["rj",1]},{so:1});s.b(13.4,5,["aa.","aab"],{a:["rj",2],b:["rj",1]},{so:1});if(p.go&&p.f>1)s.b(-7,9,["aa","a."],{a:["rj",2]},{so:1})});
  /* servilleta bordada */
  s.en(3+p.hx*.4,3+p.hy*.6,p.bi*.6,function(){s.n().f([-13,-2,-4,2,6,2,13,-3,11,4,2+p.bi*.2,16,-1+p.bi*.2,16,-10,5],[0,3,5,6]).w("bl",{l:0,d:4,g:"sv"});s.r([-11.4,3.6,-.6+p.bi*.2,14.4,1.6+p.bi*.2,14.4,11,3],"rj",2,{og:"sv"});s.r([-9,1.6,-1,9,3,9,9.6,1.6],"az",2,{og:"sv",pu:[3,2]});s.b(-1,5.4,["a.a",".b.","a.a"],{a:["rj",2],b:["am",2]},{so:1})});
  /* jugo que brinca */
  if(p.sp)[[-10,8,-130],[-4,3,-108],[18,4,-60],[22,12,-30],[-14,16,170]].forEach(function(q,k){var r=4+p.sp*4,g=q[2]*RD;s.n().e(q[0]+m.cos(g)*r+4,q[1]+m.sin(g)*r+4,1.8,1.8).w("rj",{l:1,d:.8})})})}
function mini(s,p){var y=rd(p.y/3),w=p.w,hx=rd(p.hx/3),hy=rd(p.hy/3),i;
 var Q=[[11,-4,17,-7,16,2,12,6],[12,-1,17,-3,16,5,11,8],[12,3,16,3,14,9,10,10],[10,6,14,9,10,12,7,10],[9,4,13,7,10,10,7,10],[11,-1,15,-3,14,4,11,8]][w];
 s.en(18,16+y,p.a*.7,function(){[1,-1].forEach(function(d){var A=Q.map(function(v,i){return i%2?v:v*d});s.n().f([d*4,-1,A[0]*.6,A[1]*.6+.6,A[0],A[1],A[2],A[3],(A[2]+A[4])/2-d*1.6,(A[3]+A[5])/2,A[4],A[5],(A[4]+A[6])/2-d,(A[5]+A[7])/2-1.4,A[6],A[7],d*5,6],[2,3,5,7]).w(d<0?"mo":"m2",{l:0,d:1.4,g:"m"+d});s.r([d*4,-1,A[0]*.6,A[1]*.6,A[0],A[1],A[2],A[3]],d<0?"hu":"p2",2,{og:"m"+d});s.r([A[0],A[1],A[4],A[5]],d<0?"hu":"p2",2,{og:"m"+d});s.r([A[0],A[1],A[6],A[7]],d<0?"hu":"p2",2,{og:"m"+d})});
  s.n().f([-5,2,-4,8,0,10,4,8,5,2]).w("pu",{l:1,d:1.4,g:"cu"});
  if(p.fr){var fy=rd(p.fy/3),fx=rd(p.fx/3);s.n().e(fx,12+fy,4,3.6).w("pt",{l:1,d:1});s.n().e(fx,11.4+fy,2.6,2).w("rj",{t:2,l:0,d:0,s:0,c:0});s.d([fx-5,11+fy,fx+4,11+fy,fx-3,16+fy,fx+3,16+fy],"ve",3);s.d([fx-1,11+fy,fx+1,12+fy],"K",0,{so:1})}
  s.d([-3,9,2,9],"ne",3);
  s.en(hx,hy,0,function(){var o1=p.sad?-46:cl(p.o1*.5,-16,12),o2=p.sad?46:cl(-p.o2*.5,-12,16);
   s.en(4,-7,18+o2,function(){s.n().p([-2.6,1,-1,-8,3,1]).w("p2",{l:0,d:0,t:2});s.n().p([-.8,0,-.4,-5,1.4,0]).w("ro",{on:["p2"],t:1})});s.en(-4,-7,-18+o1,function(){s.n().p([-3,1,1,-9,3,1]).w("pu",{l:1,d:0});s.n().p([-1.4,0,.6,-5.6,1.4,0]).w("ro",{on:["pu"],t:2})});
   s.n().f([-8,-1,-7,-6,-2,-8.6,3,-8.4,7.6,-5,8,0,5,3.6,-4,4]).m(-7,1,150,3,1.6,0).m(7,1,30,2.6,1.6,0).w("pu",{l:1,d:2,g:"ca"});s.n().f([1,-5,-3,-6,-6,-3,-5,1.6,1,3.4,6.4,1.6,7,-3,4,-6],[0]).w("cr",{og:"ca",t:2,l:0,d:1});
   var e=p.sad?"s":p.ey,E=e==="j"?["....",".KK.","K..K"]:e==="c"?["....","....","KKKK"]:p.sad?["K...","wKKK","aKKa",".aa."]:p.bo?["K...","aKK.","aKKa",".aa."]:[".aa.","wKKa","aKKa",".aa."],z=s.xy(-5.4,-4.6),z2=s.xy(2,-4.6);s.b2(z[0],z[1],E,{K:["K",0],w:["bl",4],a:["am",2]});s.b2(z2[0],z2[1],e==="j"||e==="c"?E:E.map(function(r,i){return p.bo||p.sad?r.split("").reverse().join(""):r}),{K:["K",0],w:["bl",4],a:["am",2]});
   s.d([.6,-1.4,.6,-.4],"ro",2,{so:1});if(p.bo){s.n().p([-3,.6,5,.6,4,4,-2,4]).w("K",{l:0,d:0,t:0,s:0,c:0});s.d([-2.4,.8,-2.4,1.8,4,.8,4,1.8],"bl",4,{so:1})}else if(p.sad)s.d([0,2,1,1.4,2,2],"K",0,{so:1});else if(e!=="j"){s.d([-1,1,0,1.6,1,1.6,2,1.6,3,1],"K",0,{so:1});s.d([-1,2,3,2],"bl",4,{so:1});s.d([1,2.6,2,2.6,1.6,3.6],"ro",2,{so:1})}else s.d([0,1.4,1,1.8,2,1.4],"K",0,{so:1})});
  s.n().p([-4,3+hy,5,3+hy,.6,7+hy]).w("bl",{l:0,d:0,t:3,s:1});s.d([.4,4.4+hy],"rj",2,{so:1})})}
arte("vampi",pa,pose,gran,mini,{k:.93,ay:52})})();
/* ================= CONEJO DE LA LUNA =================
   El del ombligo de la luna: carga su media luna labrada, trae tilma de noche con estrellas y un luto de plata en la frente. */
(function(){
var pa={bl:["#2e3668","#8c9ad0","#dce4f8","#ffffff","#ffffff"],b2:["#242c58","#6474ac","#a8b6e0","#d4def6","#ffffff"],lu:["#5c3c38","#c08c4c","#fcd878","#fff2b4","#ffffff"],l2:["#4a2c34","#94683c","#d8a850","#f8dc88","#fff8cc"],no:["#080a20","#121a48","#22307c","#3c54b4","#7c9ce8"],or:["#4a2210","#a8641a","#f0ac2c","#ffdc60","#fff8c8"],ro:["#5a1c48","#b04c80","#f48cac","#ffc0c8","#ffe8e4"],ci:["#0c3468","#1c74b4","#4cc0f0","#a4f0ff","#ffffff"],pl:["#2c3050","#7480a8","#c4d0e8","#f4f8ff","#ffffff"],mg:["#3c0a3c","#8c1a64","#e23c94","#ff80b0","#ffc4d4"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={x:0,y:0,a:0,hx:0,hy:[0,0,0,1,1,1][f],br:[0,0,1,1,1,0][f],o1:sn(u-.2)*3,o2:sn(u-.35)*3+[0,0,10,4,0,0][f],ey:f===4?"c":"o",mx:.35,my:0,pp:.06,hf:[36,97,0],hf2:[44,97,0],ff:[66,97,0],ff2:[73,97,0],lx:0,ly:sn(u-.1)*1.6,la:0,ti:0,na:f%3===0?1:0};
 if(an==="run"){p.y=[1,-4,-9,-10,-6,-1][f];p.a=[5,-11,-8,1,11,9][f];p.hx=[0,3,3,1,0,-1][f];p.hy=[2,0,3,2,1,3][f];p.o1=[-20,-24,-52,-46,-18,-4][f];p.o2=[-24,-34,-58,-52,-22,-8][f];p.hf=[[40,97,0],[23,91,42],[13,85,62],[28,87,30],[44,88,-6],[50,97,0]][f];p.hf2=[[48,97,0],[31,92,36],[21,88,56],[37,88,24],[53,87,-12],[58,97,0]][f];p.ff=[[66,97,0],[70,85,40],[84,78,-6],[87,81,0],[80,91,10],[70,97,0]][f];p.ff2=[[73,97,0],[78,84,40],[91,80,-6],[93,85,4],[86,94,10],[77,97,0]][f];p.lx=[0,-2,-4,-3,0,1][f];p.ly=[1,2,-3,-7,-5,1][f];p.la=[4,2,-8,-6,2,6][f];p.ti=[4,12,24,18,4,0][f];p.run=1}
 else if(an==="gracia"){p.go=1;p.st=[0,.7,1,1,.8,.2][f];p.y=[3,2,1,1,2,0][f];p.a=[8,-26,-40,-40,-30,-6][f];p.o1=[-24,8,6,2,0,0][f];p.o2=[-20,6,4,6,2,0][f];p.hx=[0,-3,-8,-8,-5,0][f];p.hy=[3,-1,2,2,1,0][f];p.lx=[0,10,20,20,14,3][f];p.ly=[2,-6,-12,-13,-8,-1][f];p.la=[6,20,40,40,28,6][f];p.ha=[0,1,2,3,2,0][f];p.ey=f>0&&f<5?"j":"o";p.my=-.5;p.ff=[[66,97,0],[78,70,-30],[87,50,-70],[87,47,-76],[83,58,-50],[70,92,0]][f];p.ff2=[[73,97,0],[84,72,-30],[89,60,-60],[90,57,-64],[80,62,-50],[76,94,0]][f];p.ti=[2,8,14,12,6,0][f]}
 else if(an==="triste"){p.y=2+[0,0,1,1,1,0][f];p.hy=9+[0,0,0,1,1,1][f];p.hx=-1;p.o1=-112+sn(u)*2;p.o2=98+sn(u)*2;p.sad=1;p.pp=.3;p.my=.7;p.mx=.2;p.ly=9;p.la=-10;p.lt=u;p.ey="o";p.ap=1}
 return p}
function estr(s,x,y,o,g){var q=s.xy(x,y);x=fl(q[0]);y=fl(q[1]);s.b2(x-1,y-1,o?[".a.","aba",".a."]:["a"],{a:["or",3],b:["or",4]})}
/* media luna labrada */
function luna(s,x,y,g,R,ap){s.en(x,y,g,function(){var i,a;
 s.n().e(0,0,R,R).x(cir(R*.42,-R*.3,R*.82,R*.82),0).w("lu",{l:3,d:6,dd:0,h:1,t:ap?1:2,g:"lu",s:1});
 s.r(cir(R*.02,-R*.01,R*.86,R*.86,.1,.66),ap?null:"l2",ap?0:1,{og:"lu",p:1,dt:ap?-1:0});
 [[-.7,.1,3.4,3],[-.38,.62,4,3.2],[-.62,-.38,2.6,2.2],[.1,.8,2.6,2]].forEach(function(q){s.n().e(q[0]*R,q[1]*R,q[2],q[3]).w("l2",{og:"lu",t:ap?0:2,l:0,d:0,f:function(X,Y){var z=s.xy(q[0]*R,q[1]*R);return (ap?0:1)+(X-z[0]+(Y-z[1])>.8?1:0)}})});
 /* caracol tallado */
 s.r(cir(-R*.66,R*.36,3.6,3.6,.3,1.2).concat([-R*.66+1.4,R*.36-.4]),"l2",ap?0:1,{og:"lu",p:1})})}
function gran(s,p){var i;
 if(p.ha){for(i=0;i<12;i++){var a=i/12+p.f*.02,r0=38+(i%2)*3,r1=r0+4+p.ha*(i%2?1.6:3);s.n().p([56+cs(a-.006)*r0,44+sn(a-.006)*r0,56+cs(a)*r1,44+sn(a)*r1,56+cs(a+.006)*r0,44+sn(a+.006)*r0]).w("lu",{t:i%2?2:3,l:0,d:0,nol:1,s:0,c:0})}}
 luna(s,37+p.lx,47+p.ly+p.y*.4,-8+p.la,33,p.ap);
 if(p.ha)[[14,22],[95,20],[100,60],[10,70]].forEach(function(q,k){if((k+p.f)%2)estr(s,q[0],q[1],1)});
 var rx=47+p.x,ry=74+p.y,an=p.a*RD,co=m.cos(an),si=m.sin(an);function L(x,y){return[rx+x*co-y*si,ry+x*si+y*co]}
 var H=L(-11,4),C=L(12,-7);if(p.go&&p.st>.5){H=[42,80+p.y*.4];C=[56+p.hx*.4,60+p.y]}
 function trasera(x,y,q,ne){var g=ne?"cz":"p2",ma=ne?"bl":"b2",fx=q[0],fy=q[1],hk=[fx-9*m.cos(q[2]*RD)+1,fy-3-9*m.sin(q[2]*RD)];if(ne)s.n().f([x-16,y+2,x-13,y-11,x,y-17,x+12,y-10,x+15,y+2,x+9,y+12,x-2,y+16,x-13,y+12]).me([x-15,y+8,x-15,y-6,x-6,y-16],4,4,3,-20,1).w(ma,{l:2.4,d:7,dd:0,z:[3,6],g:g});else s.n().e(x+4,y+2,12,13).w(ma,{l:1.6,d:5,g:g});
  s.n().t([x+2,y+8,6,hk[0]+2,hk[1]-1,4]).w(ma,{l:1,d:3,g:g,s:ne?0:1,c:0});s.en(fx,fy,q[2],function(){s.n().f([-13,-4,-9,-7,2,-6.6,9,-5,12,-2,10,.4,-11,.4]).w(ma,{l:1.4,d:2,g:g+"f",t:2});for(i=0;i<2;i++)s.r([5+i*3,-3.4,5.4+i*3,.6],null,0,{og:g+"f",dt:-1})})}
 function delantera(x,y,q,ne){var g=ne?"d1":"d2",ma=ne?"bl":"b2",co_=ik(x,y,q[0]-1,q[1]-3,13,14,ne&&p.go?-1:1);s.n().t([x,y,ne?6.4:5.4,co_[0],co_[1],4.4,q[0]-1,q[1]-3,3.4]).w(ma,{l:1.4,d:3,z:[1.6,4],g:g});s.en(q[0],q[1],q[2],function(){s.n().f([-4,-4,0,-6,5,-4.4,7,-1.6,5.4,.4,-3.6,.4]).w(ma,{l:1.2,d:1.8,g:g+"f",t:2});s.r([2.4,-3,2.8,.6],null,0,{og:g+"f",dt:-1});s.r([4.8,-2.6,5.2,.6],null,0,{og:g+"f",dt:-1})})}
 /* rabito, patas del fondo */
 s.n().e(H[0]-16,H[1]+4,6.4,6).me([H[0]-14,H[1]+10,H[0]-22,H[1]+5,H[0]-17,H[1]-2],4,3.6,2.4,0,0).w("bl",{l:2,d:3,z:[2,4],g:"rb"});
 trasera(H[0]+5,H[1],p.hf2,0);delantera(C[0]+5,C[1]+8,p.ff2,0);
 /* cuerpo */
 s.n().f([C[0]+2,C[1]-13,(H[0]+C[0])/2,(H[1]+C[1])/2-15,H[0]-6,H[1]-13,H[0]-13,H[1]+4,H[0]-4,H[1]+14,(H[0]+C[0])/2+3,(H[1]+C[1])/2+15,C[0]+4,C[1]+17+p.br*.5,C[0]+13,C[1]+8,C[0]+12,C[1]-5]).w("bl",{l:2,d:7,z:[3,6],g:"cz"});
 trasera(H[0],H[1],p.hf,1);
 delantera(C[0]-1,C[1]+8,p.ff,1);
 /* pechera esponjada */
 s.n().f([C[0]-4,C[1]-8,C[0]+9,C[1]-10,C[0]+15,C[1]+2,C[0]+9,C[1]+13,C[0]-2,C[1]+12,C[0]-7,C[1]+2]).me([C[0]+13,C[1]+5,C[0]+6,C[1]+13,C[0]-4,C[1]+10],4,5,3.2,6,1).w("bl",{l:2,d:4,z:[2,5],g:"pc"});
 /* tilma de noche: cae en pliegues, orilla de greca de oro */
 var w=p.ti,t0=[C[0]-8,C[1]-12],tA=[H[0]-16-w*.5,H[1]-3-w*.7],mx=(t0[0]+tA[0])/2,my=(t0[1]+tA[1])/2,B=[tA[0],tA[1],H[0]-14-w*.5,H[1]+5-w*.8,H[0]-9-w*.45,H[1]+3-w*.7,H[0]-5-w*.4,H[1]+9.6-w*.6,H[0]+1-w*.3,H[1]+6-w*.5,H[0]+6-w*.2,H[1]+9.4-w*.4,C[0]-7,C[1]+5,C[0]-1,C[1]+7,C[0]+6,C[1]-4];
 s.n().f([C[0]+6,C[1]-12,t0[0],t0[1]-2,mx-2,my-8.4-w*.25].concat(B),[3,4,6,8,10]).w("no",{l:2,d:6,dd:0,g:"ti"});
 /* paños: uno con luz, otro en sombra */
 s.n().p([mx-2,my-6,mx+4,my-9,H[0]-3-w*.4,H[1]+8-w*.6,H[0]-9-w*.45,H[1]+2-w*.7]).w("no",{og:"ti",dt:1,mx:3});s.n().p([t0[0]-4,t0[1]+2,t0[0]+4,t0[1]+2,H[0]+7-w*.2,H[1]+9-w*.4,H[0]+1-w*.3,H[1]+5-w*.5]).w("no",{og:"ti",dt:1,mx:3});
 s.r([mx-4,my-4,H[0]-13-w*.5,H[1]+3-w*.8],null,0,{og:"ti",dt:-1});s.r([mx+5,my-7,H[0]-4-w*.4,H[1]+7-w*.6],null,0,{og:"ti",dt:-1});s.r([t0[0]+3,t0[1]+3,H[0]+7-w*.2,H[1]+7-w*.4],null,0,{og:"ti",dt:-1});
 var B1=B.map(function(v,z){return z%2?v-1.8:v+(z<3?1.4:0)});s.r(B1,"or",2,{og:"ti",k:[0,1,2,3,4,5,6,7,8]});s.r(B1.map(function(v,z){return z%2?v-3:v+(z<3?1.6:0)}),"or",3,{og:"ti",k:[0,1,2,3,4,5,6,7,8],pu:[4,2]});
 [[-8,-7,1],[3,-11,0],[-2,-1,0],[9,-5,1],[14,-13,0],[-12,-2,0]].forEach(function(q,k){var X=H[0]+q[0]-w*.3,Y=H[1]+q[1]-w*.45,z=fl(s.xy(X,Y)[1])*s.W+fl(s.xy(X,Y)[0]);if(s.G[z]===s.gn.ti)estr(s,X,Y,q[2]&&(p.f+k)%4!==0)});
 /* broche de plata */
 s.n().e(C[0]+6,C[1]-6,3.8,3.8).x(cir(C[0]+7.4,C[1]-7.6,2.6,2.6),0).w("pl",{l:1,d:1.4,s:1});
 /* cabeza */
 var X=(p.go&&p.st>.5?C[0]+12:rx+m.cos(an)*22+m.sin(an)*28)+p.hx*(p.go?.3:1),Y=(p.go&&p.st>.5?C[1]-19:ry+m.sin(an)*18-m.cos(an)*29)+p.hy;
 s.en(X,Y,p.go?-8*p.st:p.a*.4,function(){
  function oreja(x,y,g,ma,gr,L,dob){s.en(x,y,g,function(){s.n().f([-4,3,-6.6,-L*.3,-6,-L*.66,-1.4,-L,3.6,-L*.72,5.2,-L*.32,3.6,3],[3]).w(ma,{l:1.8,d:3,g:gr});s.n().f([-1.8,0,-3.4,-L*.32,-3,-L*.62,-1,-L*.86,1.6,-L*.62,2.2,-L*.3,1.4,0]).w("ro",{og:gr,t:ma==="b2"?1:2,l:0,d:1.6});s.r([-5,0,-1,2.6,3.4,1],null,0,{og:gr,dt:-1})})}
  oreja(6,-9,15+p.o2,"b2","o2",31);
  s.n().f([-14,3,-13,-7,-5,-13.6,5,-13,13,-7,17,0,17.6,5,13,10,4,13,-6,12.6,-12,9]).me([-3,14,-12,10,-16,2,-13,-7],4,5,3,14,1).w("bl",{l:2,d:4.4,z:[1.8,5],g:"cb"});
  oreja(-4,-10,-9+p.o1,"bl","o1",34);
  /* flequillo */
  s.n().m(0,-12,-100,5,2.4,-3).m(3,-12,-70,5,2.2,2).w("bl",{l:1,d:1,t:3,g:"cb",s:1});
  /* luna de la frente */
  s.n().e(4.6,-8.4,3.2,3).x(cir(5.8,-9.6,2.4,2.4),0).w("or",{t:3,l:0,d:0,s:1,c:0});
  s.ojo(2.4,-.4,{w:4.5,h:5.5,c:"ci",mx:p.mx,my:p.my,p:p.pp,a:p.sad?-.7:.1,pi:"bl",e:p.ey});
  s.ojo(13.4,-.8,{w:2.5,h:5,c:"ci",mx:p.mx*.7,my:p.my,p:p.pp,a:p.sad?.7:.1,pi:"bl",e:p.ey});
  if(p.sad)s.r([-3,-7,2,-8,5,-9.4],"b2",1,{so:1});else s.r([-2,-7.4,2,-8.6,6,-7.4],"b2",1,{so:1});
  s.b(-8,5,["aaa.","aaaa"],{a:["ro",3]},{so:1});
  /* nariz inquieta y boca de tres trazos */
  s.b(14.6,4.4-p.na,["aaa",".b."],{a:["ro",2],b:["ro",1]},{so:1});s.r([16,6.6,16,8.6],"K",0,{so:1});if(p.ey==="j"){s.n().p([10,8.4,16,9,18,8,15.6,12,12,12]).w("K",{s:0,c:0,t:0,on:["bl"]});s.d([13,11,14,11],"ro",2,{so:1})}else s.r(p.sad?[11,10.4,13.6,9,16,8.8]:[10,8.6,13,9.8,16,8.6],"K",0,{so:1});
  s.r([-1,7,-7,8,-11,7],"b2",3,{so:1});s.r([13,8,19,9.6,24,9],"pl",2,{nol:1});s.r([13,9.4,19,12,23,13],"pl",1,{nol:1});
  if(p.sad)s.lag(0,6,p.lt)})}
function mini(s,p){var y=rd(p.y/3),i,go=p.go&&p.st>.5;
 if(p.ha)for(i=0;i<8;i++){var a=i/8+p.f*.04,r0=14;s.n().p([18+cs(a-.012)*r0,15+sn(a-.012)*r0,18+cs(a)*(r0+2+p.ha),15+sn(a)*(r0+2+p.ha),18+cs(a+.012)*r0,15+sn(a+.012)*r0]).w("lu",{t:3,l:0,d:0,nol:1,s:0,c:0})}
 var lx=rd(p.lx/3),ly=rd((p.ly+p.y*.4)/3);s.n().e(12+lx,15+ly,10.6,10.6).x(cir(16.6+lx,12+ly,8.6,8.6),0).w("lu",{l:1,d:2,t:p.ap?1:2,g:"lu"});s.d([4+lx,13+ly,5+lx,13+ly,5+lx,18+ly,8+lx,22+ly,9+lx,22+ly],"l2",p.ap?0:2,{so:1});
 var H=go?[14,25+y]:[12,24+y],C=go?[18,20+y]:[20,23+y],k=p.a>6?1:p.a<-6?-1:0;if(!go){H[1]-=k*-.6;C[1]+=k*1.4}
 function pt(q){return[rd(q[0]/3),rd(q[1]/3),q[2]]}var f1=pt(p.hf),f2=pt(p.hf2),d1=pt(p.ff),d2=pt(p.ff2);
 s.n().e(H[0]-5.4,H[1]+1,2.4,2.2).w("bl",{l:1,d:1});
 function gr(q,ma){s.en(q[0],q[1],q[2]*.6,function(){s.n().p([-4,-2.4,2.6,-2.4,3.6,-.6,3.4,.2,-4,.2]).w(ma,{l:0,d:.8})})}
 gr([f2[0],f2[1]],"b2");s.n().t([C[0]+1.6,C[1]+2,1.6,d2[0],d2[1]-1,1.2]).w("b2",{l:0,d:0});
 s.n().f([C[0]+1,C[1]-4.4,H[0]-1,H[1]-6,H[0]-5,H[1]-1,H[0]-3,H[1]+4.6,H[0]+4,H[1]+4.6,C[0]+2,C[1]+5,C[0]+4,C[1]]).w("bl",{l:1,d:2,g:"cu"});
 /* capa corta: deja ver el anca y el pecho */
 var w=rd(p.ti/6);s.n().f([C[0]+1.6,C[1]-4.6,C[0]-3,C[1]-5.4,H[0]-2,H[1]-6.4-w,H[0]-6.4-w*.6,H[1]-2-w,H[0]-1,H[1]-1-w*.6,C[0]-1,C[1]-1.4],[3]).w("no",{l:1,d:1.2,g:"ti"});s.r([H[0]-6-w*.6,H[1]-1.6-w,H[0]-1,H[1]-1-w*.6,C[0]-1,C[1]-1.8],"or",2,{og:"ti"});s.d([H[0]-1,H[1]-4-w,H[0]+4,H[1]-4-w,H[0]+1.6,H[1]-2.6-w],"or",4,{so:1});
 s.n().e(H[0]-.4,H[1]+1.8,4.4,3.8).w("bl",{l:1,d:1.6,g:"cz"});gr(f1,"bl");
 s.n().t([C[0]+.4,C[1]+2,1.9,d1[0],d1[1]-1,1.4]).w("bl",{l:0,d:1});s.d([d1[0]+1,d1[1]-1],"bl",2);
 s.b2(C[0]+1,C[1]-3,["pp"],{p:["or",3]});
 var X=(go?C[0]+5:23+rd(p.hx/3)),Y=go?C[1]-7:15+y+rd(p.hy/3)+(k>0?1:0);
 function or_(x0,g,ma,t){s.en(x0,Y-3.4,g,function(){s.n().f([-2,1.6,-2.6,-4,-.4,-9.6,2,-4,1.8,1.6],[2]).w(ma,{l:1,d:0});s.n().p([-.8,0,-.9,-4,-.2,-7,.8,-4,.6,0]).w("ro",{on:[ma],t:t})})}
 or_(X+2.4,p.sad?80:15+p.o2*.7,"b2",2);
 s.n().f([X-5.6,Y+1.6,X-5,Y-2.6,X-1,Y-5,X+4,Y-3.6,X+6.4,Y+.4,X+4,Y+4.2,X-2,Y+4.8]).m(X-5,Y+2.6,152,2.8,1.5,0).w("bl",{l:1,d:1.6,g:"cb"});or_(X-1.8,p.sad?-80:-9+p.o1*.7,"bl",3);
 var E=p.ey==="c"?["..","..","KK"]:p.ey==="j"?["....",".KK.","K..K"]:p.sad?["K..","cKK",".KK"]:["wK","KK","cK"],E2=p.ey==="c"?[".",".","K"]:p.ey==="j"?["..","K.",".K"]:p.sad?[".K","K."]:["w","K","K"],q={K:["K",0],c:["ci",3],w:["bl",4]};s.b2(X-(p.ey==="j"?1:0),Y-2,E,q);s.b2(X+4,Y-2,E2,q);
 s.d([X+5.4,Y+1],"ro",2,{so:1});s.d([X+3,Y+2.6,X+4,Y+2.6],"K",0,{so:1});s.d([X-2,Y+1.6,X-1,Y+1.6],"ro",3,{so:1});s.d([X+2,Y-4],"or",3,{so:1})}
arte("conejo",pa,pose,gran,mini,{k:.97,ax:62})})();
/* ================= AJOLOTÍN =================
   Nada en el aire como en el canal: branquias de helecho, cola con aleta, lirio en la cabeza y guirnalda de trajinera. */
(function(){
var pa={ro:["#4c1c50","#a8508c","#f088b0","#ffbcc4","#ffe8dc"],r2:["#3c1444","#883c78","#d06c9c","#f4a0b4","#ffd4d0"],mg:["#44083c","#9c1660","#ec2c80","#ff70a0","#ffbcc8"],m2:["#340630","#74104c","#b82068","#e85088","#ff9cb4"],cr:["#5c3464","#c08cac","#ffdcd8","#fff2e8","#ffffff"],al:["#401454","#7c3488","#c868b4","#f0a0d0","#ffd8ec"],ve:["#0c2a34","#1c6450","#38ac60","#84dc7c","#d8f8b4"],vi:["#28145c","#5c3cac","#a47cf0","#d4bcff","#f8f0ff"],am:["#5a2a10","#c07a1c","#ffc83c","#fff08c","#fffde0"],na:["#5c1a10","#c04c10","#ff8c1c","#ffc040","#fff0a0"],tu:["#0a2a3c","#12687a","#1fb8b4","#6ae8cc","#d0fff0"],ne:["#180824","#38143c","#582050","#7c3868","#a86088"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],bu:["#1c4c84","#3c94cc","#8cdcf8","#d4f8ff","#ffffff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={x:0,y:sn(u)*2.4,a:sn(u-.1)*2,on:1,am:3.4,hy:sn(u-.2)*1,ha:0,gi:sn(u-.25)*6,go:0,ey:f===4?"c":"o",mx:.3,my:0,m1:sn(u)*10,m2:sn(u-.25)*10,bo:0,bu:f};
 if(an==="run"){p.a=5+sn(u)*3;p.y=[0,-2,-2,0,2,2][f];p.am=8;p.gi=-22+sn(u-.2)*7;p.ha=-3;p.m1=38+sn(u)*16;p.m2=38+sn(u+.5)*16;p.run=1;p.mx=.5}
 else if(an==="gracia"){p.go=1;p.y=[2,-1,-2,-2,-1,0][f];p.a=[8,-4,-8,-8,-5,0][f];p.gi=[-16,12,20,14,8,0][f];p.ch=[1,0,0,0,0,0][f];p.bo=[0,1,1,1,.6,0][f];p.ey=["c","o","o","o","j","o"][f];p.m1=[20,-20,-26,-20,-6,6][f];p.m2=[20,-14,-22,-16,-4,6][f];p.sb=[0,1,2,3,4,0][f];p.my=-.2}
 else if(an==="triste"){p.y=9+sn(u);p.a=8;p.am=1.6;p.gi=-46+sn(u)*2;p.hy=4;p.ha=8;p.sad=1;p.my=.8;p.mx=.1;p.m1=24;p.m2=24;p.lt=u;p.ey="o"}
 return p}
/* branquia: tallo curvo con filamentos; el movimiento viaja a la punta */
function branq(s,x,y,g,L,cu,ma,mb,gr,k){var n=7,q=[x,y,2.6],a=g,i,X=x,Y=y,P0=[];for(i=1;i<=n;i++){a+=cu/n+k*(i/n)*.5;X+=m.cos(a*RD)*L/n;Y+=m.sin(a*RD)*L/n;q.push(X,Y,2.6-i*.26);P0.push([X,Y,a,i/n])}
 s.n();P0.forEach(function(z,i){var l=(5.4+3*m.sin(z[3]*m.PI*.85))*(L/22),b=52-z[3]*22;s.m(z[0],z[1],z[2]-b,l,1.5,1.4).m(z[0],z[1],z[2]+b,l,1.5,-1.4)});s.m(X,Y,a,5,1.8,0).w(ma,{l:1,d:1.2,g:gr});
 s.n().t(q).w(mb,{l:1,d:1.2,og:gr});s.n().t(q).w(mb,{l:1,d:1.4,g:gr})}
function manita(s,x,y,g,gm,ne,gr,L){s.en(x,y,g,function(){s.n().t([0,0,ne?4.4:3.8,L*.5,1,3,L,0,2.3]).w(ne?"ro":"r2",{l:1.2,d:2,g:gr});s.en(L,0,gm,function(){dedos(s,0,0,0,4,5.4,1.2,ne?"ro":"r2",{ab:26,t:ne?3:2,g:gr+"d"})})})}
function gran(s,p){var i;
 s.en(53+p.x,56+p.y,p.a,function(){
  var W=function(k){return sn(p.u-k*.62)*p.am*k*1.5},C=[],k;
  /* aleta y cola: la onda corre de la cadera a la punta */
  var B=[[-10,8,11],[-21,10,8.4],[-32,9,6],[-42,5,3.6],[-49,0,1.6]];B.forEach(function(q,i){C.push(q[0],q[1]+W(i/4),q[2])});
  var F=C.map(function(v,i){return i%3===2?v+(i>4?5.4:1):i%3===1?v-1.6:v});
  s.n().t(F).m(F[12]-1,F[13],-160,8,3.6,0).w("al",{l:1.6,d:3,dd:0,g:"af"});
  s.k("af",["al"],function(x,y,t){var q=s.xy(0,0);return ((x-q[0])*1+(y-q[1])*.5+60)%5<1.1?t-1:null});
  /* patas de atrás */
  manita(s,-8,13,p.sad?96:118+p.m2,-20,0,"m0",10);
  manita(s,10,12,p.sad?84:66+p.m1*.8,-10,0,"m1",11);
  /* branquias del fondo */
  [[-64,20,24],[-32,20,18],[2,16,10]].forEach(function(q,k){branq(s,28+k*1.6,-14+k*5,q[0]-p.gi*.7,q[1],q[2],"m2","mg","b"+k,p.gi*.12)});
  s.n().t(C).w("ro",{l:1.8,d:4,g:"cu"});
  /* cuerpo */
  s.n().f([14,-5,2,-5,-9,-1,-16,7,-12,16,0,20,13,17,20,8]).w("ro",{l:2,d:6,dd:0,g:"cu"});
  s.n().f([16,8,4,11,-8,14,-6,24,10,24,20,16]).w("cr",{on:["ro"],l:0,d:2.4,og:"cu",t:2});
  [[-6,2,2.6,1.8],[-15,5,2,1.6],[2,-1.6,2,1.4],[-24,8,1.8,1.5],[-33,6,1.4,1.2]].forEach(function(q,k){s.n().e(q[0],q[1]+(k>2?W(.5):0),q[2],q[3]).w("mg",{og:"cu",re:1})});
  manita(s,-10,15,p.sad?104:132+p.m1,-24,1,"m2",11);
  /* guirnalda de trajinera */
  for(i=0;i<7;i++){var v=i/6,gx=-1+v*21,gy=1+m.sin(v*m.PI)*13+v*3,c=["am","mg","na","tu","am","vi","na"][i];s.n().e(gx-1.4,gy,1.9,1.9).e(gx+1.4,gy,1.9,1.9).e(gx,gy-1.5,1.9,1.9).e(gx,gy+1.5,1.9,1.9).w(c,{l:1,d:1.2,t:i%2?2:3,g:"gu"+i});s.d([gx,gy],i%2?"am":"bl",3,{so:1})}
  manita(s,9,14,p.sad?92:74+p.m2,-16,1,"m3",12);
  /* cabeza ancha */
  s.en(19,-9+p.hy,p.ha,function(){
   var c=p.ch?1.6:0;
   s.n().f([-19-c,3,-17,-9,-8,-15.6,5,-16,16,-12,22+c,-2,21+c,8,12,14,-2,15,-14,12]).w("ro",{l:2.4,d:5,dd:0,h:0,g:"ca"});
   s.n().f([-13,8,-4,10,8,10,20,6,18,16,4,20,-10,17]).w("cr",{og:"ca",l:0,d:2.6});
   [[-10,-9,2.4,1.8],[-3,-12.4,2,1.4],[-14,-2,1.6,2],[13,-10,1.6,1.2]].forEach(function(q){s.n().e(q[0],q[1],q[2],q[3]).w("mg",{og:"ca",re:1})});
   s.ojo(-2.6,-1,{w:4,h:5,c:"ne",mx:p.mx,my:p.my,p:p.sad?.24:0,a:p.sad?-.6:0,pi:"ro",e:p.ey,ir:1.1,ih:1.1,pu:.62});
   s.ojo(14,-1.4,{w:3,h:5,c:"ne",mx:p.mx,my:p.my,p:p.sad?.24:0,a:p.sad?.6:0,pi:"ro",e:p.ey,ir:1.1,ih:1.1,pu:.62});
   s.b(-11,4.4,[".aa.","aaaa"],{a:["mg",3]},{so:1});s.b(17,4,["aa","aa"],{a:["mg",3]},{so:1});
   s.d([7,3,10,3],"r2",0,{so:1});
   /* sonrisa ancha de ajolote */
   if(p.bo){s.n().e(9.6,8.4,3.6*p.bo+1,4.2*p.bo+.6).w("K",{t:0,s:0,c:0});s.n().e(9.6,10,2.4*p.bo,1.8*p.bo).w("mg",{on:["K"],t:2})}else if(p.sad){s.r([1,9.6,7,6.8,13,7,18,9],"K",0,{so:1});s.lag(-3,5,p.lt)}
   else if(p.ch){s.r([7,8,9,7,11,8],"K",0,{so:1});s.n().e(-6,7,4,3).w("ro",{og:"ca",dt:1,mx:4})}else{s.r([-7,3.6,-3,8,4,10,12,9.6,18,6.4,20,3],"K",0,{so:1});s.n().p([4,10.4,10,10.2,8.6,12.6,5.4,12.6]).w("mg",{on:["cr","ro"],t:2})}
   if(p.sad){s.r([-7,-7.6,-3,-9.6,1,-10],"m2",1,{so:1});s.r([11,-9.6,15,-9,18,-7],"m2",1,{so:1})}
   /* lirio */
   s.en(-7,-14,-10+p.gi*.2,function(){s.n().e(-5,2,5,2.4).e(5,2.4,5,2.2).w("ve",{l:1,d:1.4});[-66,66,-34,34,0].forEach(function(g,k){s.en(0,1,g,function(){s.n().f([-1.8,0,-3.2,-5,0,-11,3.2,-5,1.8,0],[2]).w("vi",{l:1.2,d:1.4,t:k<2?1:2,g:"li"+k})})});s.n().e(0,-1,2.2,2).w("am",{l:1,d:1,t:3})})});
  /* branquias de enfrente */
  [[-128,22,-26],[-156,24,-18],[176,20,-8]].forEach(function(q,k){branq(s,4-k*2.4,-15+k*6+p.hy,q[0]+p.gi,q[1],q[2],"mg","ro","c"+k,-p.gi*.12)});
  });
 /* burbujas: aro, reflejo y nada más */
 function burb(x,y,r){if(r<2){s.b2(x-1.5,y-1.5,[".a.","a.b",".b."],{a:["bu",3],b:["bu",1]});return}s.ar(x,y,r,"bu",2);s.ar(x,y,r,"bu",3,.45,.85);if(r>2.6)s.ar(x,y,r-1.6,"bu",4,.56,.72)}
 if(p.sb){var n=p.sb;[[86,50,3],[93,40,5],[98,58,4],[88,30,6],[99,24,4],[80,18,3]].forEach(function(q,k){if(k<n+2)burb(cl(q[0]+n*1.2-(k===0?2:0),8,99),q[1]-n*3+(k%2)*2,q[2]*(.6+n*.14))})}
 else if(!p.sad)[[16,30,2],[26,20,3],[94,84,2.4]].forEach(function(q,k){var z=((p.f/6+k*.37)%1);burb(q[0]+sn(z)*1.6,q[1]-z*12+4,q[2])})}
function mini(s,p){var y=rd(p.y/3),W=function(k){return sn(p.u-k*.62)*p.am*k*.5},g=p.gi*.7,i;
 s.en(17.4,20+y,p.a*.6,function(){
  var C=[-2,3,3.8,-6,4+W(.3),2.8,-10,3+W(.6),1.8,-14,1+W(1),.8],F=C.map(function(v,i){return i%3===2?v+(i>2?2:.4):i%3===1?v-.8:v});
  s.n().t(F).w("al",{l:1,d:1.4,g:"af"});s.n().t([-1,5,1.4,p.sad?-1:-4+sn(p.u)*1,10,1]).w("r2",{l:0,d:0});s.n().t([5,5,1.4,p.sad?5:7,10,1]).w("r2",{l:0,d:0});
  /* branquias */
  function br(x,y0,a,L,ma,mb,t){var q=a*RD,X=x+m.cos(q)*L,Y=y0+m.sin(q)*L;s.n().t([x,y0,1.5,X,Y,1]);for(i=1;i<4;i++){var k=i/3.4;s.m(mz(x,X,k),mz(y0,Y,k),a-60,3,1,0).m(mz(x,X,k),mz(y0,Y,k),a+60,3,1,0)}s.w(ma,{l:0,d:0,t:t});s.r([x,y0,X,Y],mb,2,{so:1})}
  [[9,-7,-52,7],[11,-4,-20,6.4],[11,0,8,5.4]].forEach(function(q){br(q[0],q[1],q[2]-g*.8,q[3],"m2","mg",2)});
  s.n().t(C).f([-3,2,1,-1,7,0,8,5,3,7.4,-2,7]).w("ro",{l:1,d:2,g:"cu"});s.n().f([0,5,5,3.6,8,4,6,8,-1,8]).w("cr",{on:["ro"],og:"cu",t:2});s.d([-6,3+W(.3),-9,2.6+W(.6),-3,2],"mg",2,{so:1});
  s.n().t([4,6,1.5,p.sad?4:7+(p.m1>30?-3:0),p.sad?10:9,1]).w("ro",{l:0,d:0});s.b2(s.xy(1,3)[0],s.xy(1,3)[1],["a.m.t"],{a:["am",3],m:["mg",3],t:["tu",3]});
  s.en(6,-3+rd(p.hy/3),0,function(){
   s.n().f([-7,1,-6,-4,-2,-6.4,4,-6.2,8,-3,9,1,6,4.4,-1,5.4,-5,4]).w("ro",{l:1,d:1.6,g:"ca"});s.n().f([-4,3,3,3.6,8,2,6,5.6,-1,6]).w("cr",{og:"ca",t:2});
   s.oj(s.xy(-3,-2)[0],s.xy(-3,-2)[1],p.sad?"s":p.ey);s.oj(s.xy(4.6,-2)[0],s.xy(4.6,-2)[1],p.sad?"z":p.ey);s.d([-4.4,1.6,7.4,1.6],"mg",3,{so:1});
   if(p.bo)s.b2(s.xy(1.6,1)[0],s.xy(1.6,1)[1],["KKK","KmK","KKK"],{K:["K",0],m:["mg",2]});else s.d(p.sad?[1,3,2,2.4,3,3]:p.ch?[2,2,3,2]:[-2,2,-1,3,0,3.4,1,3.6,2,3.6,3,3.4,4,3,5,2],"K",0,{so:1});
   s.b2(s.xy(-4.4,-9)[0],s.xy(-4.4,-9)[1],["v.v.v",".vVv.","gvyvg"],{v:["vi",2],V:["vi",3],y:["am",3],g:["ve",2]})});
  [[-1,-7,-136,7.4],[-3,-4,-160,7.4],[-3,0,172,6]].forEach(function(q){br(q[0]+2,q[1],q[2]+g,q[3],"mg","ro",2)})},.9);
 function bu(x,Y,r){s.ar(x,Y,r,"bu",3)}if(p.sb)[[29,16,1.6],[31,12,2],[29,7,2.6],[33,8,1.6],[27,3,2]].forEach(function(q,k){if(k<p.sb+1)bu(q[0],q[1]-p.sb*.8+2,q[2])});else if(!p.sad){var z=(p.f/6);bu(6,12-z*5,1.4)}}
arte("ajolotin",pa,pose,gran,mini,{k:.94,ax:62,ay:56})})();
/* ================= PIÑATITA =================
   De siete picos y papel de china: tiras con fleco en capas, orilla metálica, borlas de listón y su mecate. Cuando truena, avienta colación. */
(function(){
var pa={mg:["#40083c","#9c1660","#f03490","#ff80a4","#ffc8cc"],tu:["#08283c","#0c6478","#18bcb4","#70ecc8","#d8fff0"],am:["#5c2c10","#c4761c","#ffcc34","#ffee80","#fffcd8"],na:["#5c1a10","#c04814","#ff841c","#ffb850","#ffe8a8"],ve:["#0c2c30","#186848","#3cbc54","#98e868","#e8fcb0"],mo:["#1c0c44","#4c2494","#8c4ce8","#c498ff","#f0dcff"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],or:["#4a2210","#a8641a","#f0ac2c","#ffdc60","#fffcd0"],rj:["#3c0820","#94142c","#ec2c44","#ff7060","#ffc0a0"],cu:["#24101c","#6c3c2c","#b87c44","#e8b874","#fce4b0"],ne:["#180818","#3c1430","#64203c","#94384c","#c86468"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
var CO2=[["mg","am"],["tu","bl"],["ve","am"],["na","mg"],["mo","tu"]];
function pose(an,f){var u=f/6,p={x:0,y:[-1,-1,0,0,0,-1][f],a:sn(u)*1.6,k:[1,1.01,1.02,1.02,1.01,1][f],bo:sn(u-.2)*7,b2:sn(u-.35)*7,ey:f===4?"c":"o",mx:.2,my:0,mo:0,br:[0,0,0,0,0],cr:0,ex:0};
 if(an==="run"){p.y=[-4,-6,-9,-11,-7,-2][f];p.a=[9,5,-3,-9,-5,3][f];p.k=[.95,1.03,1.04,1.02,1,.96][f];p.bo=[18,-16,-26,-6,16,26][f];p.b2=[8,-20,-18,4,22,22][f];p.br=[[0,0,2,-3,0],[0,-8,0,4,8],[0,-12,-6,8,12],[0,-10,-8,4,10],[0,4,0,-4,-4],[0,10,4,0,-10]][f]}
 else if(an==="gracia"){p.go=1;p.y=[3,-2,-6,-5,-1,0][f];p.a=[-7,6,-3,3,-2,0][f];p.k=[.9,1.08,1.1,1.06,1.02,1][f];p.bo=[-14,22,34,26,8,0][f];p.b2=[-10,20,30,22,6,0][f];p.ex=f;p.mo=[0,1,2,2,1,0][f];p.ey=f===0?"x":f<4&&f>0?"o":"j";p.cr=[1,1,2,2,1,0][f];p.br=[[0,8,3,-3,-8],[0,-10,-4,4,10],[0,-16,-6,6,16],[0,-10,-4,4,10],[0,-2,0,0,2],[0,0,0,0,0]][f]}
 else if(an==="triste"){p.y=2+[0,0,1,1,1,0][f];p.a=5;p.br=[24,30,0,0,-30];p.k=.97;p.sad=1;p.my=.7;p.mx=.1;p.bo=sn(u)*2;p.b2=p.bo;p.lt=u;p.ey="o";p.cr=1}
 return p}
/* pico: capas de papel de la punta hacia la bola, el fleco apunta afuera */
function pico(s,g,R0,R1,w0,co,ne,gr,bo,borla){s.en(0,0,g,function(){var n=5,i,j;
 /* borla de listones */
 if(borla)for(i=0;i<4;i++){var h=(i-1.5)*9+bo*(1+i*.12)-(g+0),L=borla*(i%2?1:.82);s.en(R1-2,0,0,function(){var a=(90-g)*RD,q=a+(i-1.5)*.26-bo*.022,x1=m.cos(q)*L*.5+3,y1=m.sin(q)*L*.5,x2=m.cos(q-bo*.012)*L+3,y2=m.sin(q-bo*.012)*L;s.n().t([1,0,1.4,x1,y1,1.6,x2,y2,1.2]).w([co[0],"or",co[1],co[0]][i],{l:.8,d:1,t:ne?2:1,g:gr+"b"+i,f:function(x,y,U,V,t){return (U*3+i*.3)%1<.2?t+1:t}})})}
 for(i=0;i<n;i++){var u=1-i/n,v=1-(i+1)/n,a=R0+(R1-R0)*v,b=R0+(R1-R0)*u,wa=w0*(1-v*.93),wb=w0*(1-u*.93),nt=m.max(2,rd(wa*2/3.6)),P=[a-1,-wa,b,-wb-.6],dn=i?3.4:1.4;for(j=0;j<=nt*2;j++){var k=j/(nt*2);P.push(b+(j%2?dn:0),mz(-wb-.6,wb+.6,k))}P.push(a-1,wa);
  s.n().p(P).w(co[i%2],{l:1.6,d:wa*.8,dd:0,t:ne?2:1,g:gr+i});
  for(j=1;j<nt;j++)s.r([mz(a+1,b,.35),mz(-wa,wa,j/nt),b+1.6,mz(-wb,wb,j/nt)],null,0,{og:gr+i,dt:-1});
  if(i<n-1)s.r([a+.6,-wa,a+.6,wa],"or",ne?3:2,{og:gr+i})}
 s.n().e(R1+(borla?-1:0),0,2.4,2.4).w("or",{l:1,d:1.2,t:ne?3:2})})}
function dulce(s,x,y,g,k){s.en(x,y,g,function(){if(k%4===3){s.n().e(0,0,4,3.6).w("na",{l:1.2,d:1.4});s.d([1,-3],"ve",2,{so:1});return}var c=["mg","tu","am"][k%4];s.n().p([-3,0,-7,-3.4,-6,0,-7,3.4]).w(c,{t:3,l:0,d:1});s.n().p([3,0,7,-3.4,6,0,7,3.4]).w(c,{t:2,l:0,d:1});s.n().e(0,0,3.8,3.2).w(c,{l:1.2,d:1.4,g:"du"+k});s.r([-1.4,-3,1.6,3],"bl",3,{og:"du"+k})})}
function gran(s,p){var i,G=[-90,-18,54,126,198];
 s.en(54+p.x,61+p.y,0,function(){
  /* fogonazo detrás */
  if(p.ex>1&&p.ex<5)for(i=0;i<14;i++){var a=i/14+.03,r0=40+(i%2)*4,r1=r0+[0,0,16,20,8][p.ex]*(i%2?1:.7);s.n().p([cs(a-.012)*r0,-8+sn(a-.012)*r0,cs(a)*r1,-8+sn(a)*r1,cs(a+.012)*r0,-8+sn(a+.012)*r0]).w(i%2?"am":"bl",{t:3,l:0,d:0,s:0,c:0,nol:1})}
  s.en(0,0,p.a,function(){
   /* mecate */
   s.en(0,0,p.br[0]*2,function(){s.n().t([0,-36,1.4,1+p.bo*.1,-46,1.4,-3+p.bo*.2,-52,1.4,-6+p.bo*.2,-47,1.3,-1,-42,1.3]).w("cu",{l:.8,d:1,f:function(x,y,U,V,t){return (U*11)%1<.35?t-1:t}})});
   /* los dos picos de atrás completan los siete */
   pico(s,-54+p.br[0]*.5,12,33,8,["na","ve"],0,"x",0,0);pico(s,-126-p.br[0]*.5,12,33,8,["mo","na"],0,"y",0,0);
   [0,1,4].forEach(function(k){pico(s,G[k]+p.br[k]+(k===0?p.br[0]:0),13,k?43:38,11.4,CO2[k],1,"p"+k,k===1?p.bo:p.b2,k?17:0)});
   [2,3].forEach(function(k){pico(s,G[k]+p.br[k],13,43,11.4,CO2[k],1,"p"+k,0,0)});
   /* bola: tres hileras de fleco enmarcan la cara */
   function corona(r,n,h,ma,gr,t){var P=[];for(i=0;i<n*2;i++){var a=i/(n*2)+.01,q=i%2?r:r+h;P.push(cs(a)*q,sn(a)*q)}s.n().p(P).w(ma,{l:2,d:4,t:t,g:gr})}
   corona(18.6,22,3.4,"mg","c1",2);corona(16.6,20,2.4,"or","c2",2);
   s.n().e(0,0,16.4,16).w("na",{l:2.2,d:4.6,g:"fa",t:2});s.k("fa",["na"],function(x,y,t){var q=s.xy(0,0),X=x-q[0],Y=y-q[1];if(Y>-8.4&&Y<9.6)return null;var r=fl((Y+40)/3),fx=((X+40+(r%2?1.7:0))/3.4)%1,fy=((Y+40)/3)%1;return fy>.62&&fx<.62?t-1:null});
   /* grietas de tanto palo */
   if(p.cr){s.r([-15,-6,-10,-9,-9,-13,-5,-15],"ne",0,{og:"fa"});if(p.cr>1){s.r([15,3,11,6,12,10,8,13],"ne",0,{og:"fa",w:2});s.r([-14,6,-10,8,-9,12],"ne",0,{og:"fa",w:2});s.r([-14,-5,-9,-8,-8,-12],"am",4,{og:"fa"})}}
   /* cara */
   s.ojo(-5,-3.4,{w:4.5,h:5.5,c:"ne",mx:p.mx,my:p.my,p:p.sad?.26:0,a:p.sad?-.6:0,pi:"na",e:p.ey,pu:.6});s.ojo(7.4,-3.4,{w:4,h:5.5,c:"ne",mx:p.mx,my:p.my,p:p.sad?.26:0,a:p.sad?.6:0,pi:"na",e:p.ey,pu:.6});
   if(p.sad){s.r([-11,-9,-6,-11,-2,-11.6],"ne",1,{so:1,w:2,vz:1});s.r([4,-11.6,8,-11,12,-9],"ne",1,{so:1,w:2,vz:1})}else{s.r([-10,-10.6,-5,-12,-1,-10.6],"ne",1,{so:1,w:2,vz:1});s.r([4,-10.6,8,-12,12,-10.6],"ne",1,{so:1,w:2,vz:1})}
   s.n().e(-10.6,4,2.8,1.8).w("mg",{og:"fa",t:3});s.n().e(12,4,2.4,1.8).w("mg",{og:"fa",t:3});
   if(p.mo){var b=p.mo;s.n().f([-6,3.6,1,5,8,3.4,6.6,8+b*1.6,1,9+b*2,-4.6,8+b*1.6]).w("K",{t:0,s:0,c:0});s.n().p([-5,3.8,7,3.8,6,5.8,-4,5.8]).w("bl",{on:["K"],t:3});s.n().e(1,8+b*1.8,3.4,2).w("mg",{on:["K"],t:2})}
   else if(p.sad){s.r([-4,8,1,5.6,6,8],"K",0,{so:1});s.lag(8,2,p.lt)}else{s.n().f([-6,3.6,1,5.2,8,3.4,6,8.6,1,10,-4,8.6]).w("K",{t:0,s:0,c:0});s.n().p([-5,4,7,4,6,5.6,-4,5.6]).w("bl",{on:["K"],t:3});s.n().e(1,9,2.6,1.4).w("mg",{on:["K"],t:2})}});
  /* colación que vuela: dulces, mandarina y confeti */
  if(p.ex>1){var e=p.ex,D=[[-60,1],[-98,.95],[-132,1],[-22,.9],[-160,.9],[-78,.6],[-114,.62],[-42,.62]];D.forEach(function(q,k){var r=[0,0,33,45,48,44][e]*q[1]+4,dr=[0,0,0,4,18,44][e],g=q[0]*RD,X=m.cos(g)*r,Y=-8+m.sin(g)*r+dr;if(e===5&&k>4)return;dulce(s,cl(X,-46,46),cl(Y,-54,33),q[0]*2+e*40,k)});
   for(i=0;i<16;i++){var g=(i/16*300-240)*RD,r=[0,0,40,50,52,48][e]*(.6+hs(i,2)*.45),X=m.cos(g)*r,Y=-8+m.sin(g)*r+[0,0,0,3,14,34][e];s.n().p(i%2?[X-1.4,Y-1,X+1.4,Y-1,X+1.4,Y+1,X-1.4,Y+1]:[X-1,Y-1.4,X+1,Y-1.4,X+1,Y+1.4,X-1,Y+1.4]).w(["mg","am","tu","ve","mo"][i%5],{t:3,l:0,d:0,s:0,c:0,nol:1})}}
 })}
function mini(s,p){var y=rd((p.y+(p.an==="run"?3:0))/3),i,j,G=[-90,-18,54,126,198],C=[["mg","am"],["tu","bl"],["ve","am"],["na","mg"],["mo","tu"]],cy=20+y;
 if(p.ex>1&&p.ex<5)for(i=0;i<10;i++){var a=i/10+.03,r0=13,r1=r0+[0,0,4,6,3][p.ex];s.n().p([18+cs(a-.02)*r0,cy-2+sn(a-.02)*r0,18+cs(a)*r1,cy-2+sn(a)*r1,18+cs(a+.02)*r0,cy-2+sn(a+.02)*r0]).w(i%2?"am":"bl",{t:3,l:0,d:0,s:0,c:0,nol:1})}
 s.en(18,cy,p.a,function(){
  s.en(0,0,p.br[0]*2,function(){s.n().e(0,-16,1.6,1.8).x(cir(0,-16,.7,.8),0).w("cu",{l:0,d:0})});
  [-54,-126].forEach(function(g,k){s.en(0,0,g,function(){s.n().p([4,-2.6,11,-.6,11,.6,4,2.6]).w(k?"mo":"na",{t:1,l:0,d:0})})});
  [0,1,4,2,3].forEach(function(k){s.en(0,0,G[k]+p.br[k]+(k?0:p.br[0]),function(){var c=C[k],L=k===0?14.4:k===1||k===4?13:14.6,g="p"+k;
   if(k===1||k===4){var b=(k===1?p.bo:p.b2)*.6,q=(90-G[k]+b)*RD;for(j=0;j<2;j++){var z=q+(j?.36:-.2);s.n().t([L-1,0,.8,L-1+m.cos(z)*5,m.sin(z)*5,.7]).w(j?"or":c[0],{l:0,d:0,t:2,s:1,c:0})}}
   s.n().p([3,-4.4,L,-.8,L,.8,3,4.4]).w(c[0],{l:1,d:1.6,g:g});[[6,2],[10,1.6]].forEach(function(q,j){s.n().p([q[0],-6,q[0]+q[1],-6,q[0]+q[1],6,q[0],6]).w(c[1],{og:g,re:1})});s.d([L-.6,-.4],"or",3)})});
  s.n().e(0,0,6.8,6.6).w("mg",{l:0,d:0,t:2,g:"rb"});s.n().e(0,0,5.8,5.6).w("na",{l:1,d:1.4,g:"fa",s:0,c:0});s.k("rb",["mg"],function(X,Y,t){return (fl(X)+fl(Y))%2?["am",3]:null});
  var z=s.xy(-4,-3);z=[rd(z[0]),rd(z[1])];s.oj(z[0]+1,z[1],p.sad?"s":p.ey==="x"?"c":p.ey);s.oj(z[0]+6,z[1],p.sad?"z":p.ey==="x"?"c":p.ey);if(p.sad)s.b2(z[0]+3,z[1]+4,[".K.","K.K"],{K:["K",0]});else s.b2(z[0]+2,z[1]+4,p.mo?["wwww","KmmK",".KK."]:["KwwK",".mm."],{K:["K",0],w:["bl",3],m:["mg",2]});s.b2(z[0],z[1]+3,["r"],{r:["mg",3]});s.b2(z[0]+8,z[1]+3,["r"],{r:["mg",3]})});
 if(p.ex>1)for(i=0;i<9;i++){var e=p.ex,g=(-170+i*20)*RD,r=[0,0,12,16,17,16][e]*(.8+hs(i,2)*.3),X=18+m.cos(g)*r,Y=cy-3+m.sin(g)*r+[0,0,0,1,5,13][e];X=cl(X,1,33);Y=cl(Y,1,31);s.b2(X,Y,i%3?["aa","ab"]:["b","a"],{a:[["mg","am","tu","na","ve"][i%5],3],b:["bl",3]})}}
arte("pinatita",pa,pose,gran,mini,{k:.95})})();
/* ================= ALEBRIJE NAHUAL =================
   Coyote con astas de venado, alas de guacamaya y cola de iguana. Cada parte lleva su patrón: aros, grecas, escama, rayas, espiral y puntos. */
(function(){
var pa={na:["#3c0e20","#a83c14","#f47c1c","#ffb044","#ffe8a0"],mg:["#3c0838","#94185c","#ec2c8c","#ff78a4","#ffc4cc"],az:["#0c1444","#1c3c98","#2c78e4","#6cb8ff","#d0f0ff"],tu:["#08283c","#0c6070","#14b4ac","#68ecc8","#d8fff0"],am:["#5c2c10","#c4761c","#ffcc30","#fff080","#fffde0"],mo:["#180a3c","#44208c","#7c40dc","#b48cff","#ecd8ff"],ve:["#0a2830","#146048","#34b454","#94e468","#e8fcb4"],cr:["#54385c","#b498a8","#fcecd8","#fffaf0","#ffffff"],rj:["#36061c","#8c102c","#ec2840","#ff6c5c","#ffc0a0"],ro:["#5a1838","#b83c5c","#ff7a90","#ffb0b0","#ffe0d8"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
var TN=[[14,0],[1,0],[-14,4],[-19,12],[-7,12],[9,6]],TF=[[8,0],[-6,0],[-19,8],[-14,13],[2,10],[14,3]],DN=[[-9,12],[7,14],[20,8],[13,0],[-4,0],[-14,5]],DF=[[-14,8],[-3,14],[15,12],[19,3],[4,0],[-10,0]];
var AL=[{g:-114,h:-180},{g:-122,h:-188},{g:-144,h:-208},{g:-164,h:-230},{g:-154,h:-218},{g:-128,h:-194}];
function pose(an,f){var u=f/6,p={x:0,cad:0,pec:[0,0,-1,-1,-1,0][f],st:0,hx:0,hy:[0,0,0,1,1,1][f],ha:0,wg:sn(u-.1)*7,tl:sn(u-.2)*4,o1:[0,0,-14,-5,0,0][f],ey:f===4?"c":"o",pp:.16,mx:.4,my:0,jaw:.22,tn:[0,0],tf:[4,0],dn:[2,0],df:[5,0],mel:sn(u-.25)*6,w:-1,lv:1};
 if(an==="run"){p.x=[-1,0,0,1,0,0][f];p.cad=[2,-2,-4,-4,-1,2][f];p.pec=[-3,-6,-4,1,3,0][f];p.st=[-4,0,5,4,0,-5][f];p.hx=[1,3,5,4,3,1][f]+2;p.hy=[3,1,3,6,7,5][f]+1;p.ha=[2,-3,-3,3,6,4][f];p.tl=[-6,-2,4,7,4,-2][f];p.o1=[-20,-28,-32,-24,-18,-20][f];p.tn=TN[f];p.tf=TF[f];p.dn=DN[f];p.df=DF[f];p.mel=-22+sn(u*2)*8;p.w=f;p.run=1;p.lv=0}
 else if(an==="gracia"){p.go=1;p.x=[-6,-9,-12,-12,-9,-3][f];p.cad=[5,2,2,2,1,0][f];p.pec=[-5,3,3,3,2,0][f];p.st=[-3,-6,-9,-9,-6,-2][f];p.hx=[-8,-1,-1,-2,-2,0][f];p.hy=[1,9,11,10,7,2][f];p.ha=[-16,2,2,1,1,0][f];p.ey="o";p.jaw=[.1,1.1,1.2,1.15,.7,.2][f];p.fu=[0,1,2,3,2,0][f];p.o1=[14,-34,-38,-36,-22,-4][f];p.tl=[-8,8,6,8,4,0][f];p.wg=[-20,16,24,20,10,0][f];p.mel=[14,-26,-30,-28,-14,0][f];p.pp=[.5,.2,.2,.2,.16,.1][f];p.dn=[[3,0],[7,0],[7,0],[7,0],[5,0],[2,0]][f];p.lv=0;p.in_=f===0?1:0}
 else if(an==="triste"){p.cad=3;p.pec=4+[0,0,1,1,1,0][f];p.hx=2;p.hy=17+[0,0,0,1,1,1][f];p.ha=17;p.o1=-52;p.tl=-10;p.wg=-46;p.mel=-24;p.sad=1;p.pp=.36;p.my=.7;p.mx=.1;p.jaw=0;p.lt=u;p.ey="o";p.lv=0}
 return p}
/* aro pintado: tres anillos concéntricos */
function aro(s,og,x,y,r,a,b,c){s.n().e(x,y,r,r).w(a,{og:og,re:1,t:3});s.n().e(x,y,r*.62,r*.62).w(b,{og:og,re:1,t:2});if(c)s.n().e(x,y,r*.28,r*.28).w(c,{og:og,re:1,t:3})}
function espiral(s,og,x,y,r,mt,t,d){var o=[],i;for(i=0;i<=22;i++){var a=i/22*1.7*(d||1),q=r*(1-i/22*.86);o.push(x+cs(a)*q,y+sn(a)*q)}s.r(o,mt,t,{og:og,p:1})}
function tras(s,x,y,q,ne,g){var fx=29+q[0]+(ne?0:8),fy=97-q[1],k=cl(q[1]/12,0,1),b=q[0]<-6?1:0,hk=[fx-6-k*6-b*3,fy-12+k*6+b*3],kn=ik(x,y,hk[0],hk[1],16,15,-1),ma=ne?"mo":"az";
 s.n().f([x-9,y-7,x+2,y-10,x+10,y-3,kn[0]+5,kn[1]-1,kn[0]+1,kn[1]+5,mz(kn[0],hk[0],.6)+1,mz(kn[1],hk[1],.6)+3,mz(kn[0],hk[0],.55)-4,mz(kn[1],hk[1],.55)-2,x-10,y+6]).t([kn[0]-.6,kn[1]+1.6,5,hk[0]+1,hk[1]-1,3.4]).w(ma,{l:2,d:5,t:ne?2:1,g:g});
 s.n().t([hk[0],hk[1],3.4,mz(hk[0],fx,.6)-.6,mz(hk[1],fy,.6),2.8,fx-1,fy-4,3]).w("mg",{l:1.2,d:1.8,t:ne?2:1,g:g+"m",f:null});for(var i=0;i<3;i++){var v=.12+i*.28;s.n().e(mz(hk[0],fx,v)-.6,mz(hk[1],fy-3,v),1.1,1.1).w("am",{og:g+"m",re:1,t:3})}
 zarpa(s,fx-1,fy,ne?"am":"am",{L:11,H:5.8,n:3,r:2.1,a:k*44+b*10,g:g+"z",un:"cr",t:ne?2:1});return kn}
function delan(s,x,y,q,ne,g,lv){var fx=64+q[0]+(ne?0:8)+(lv?6:0),fy=97-q[1]-(lv?13:0),k=lv?.55:cl(q[1]/13,0,1),mu=lv?[fx-3,fy-9]:[fx-2-k*8,fy-10+k*3],co=ik(x,y,mu[0],mu[1],13,15,1),ma=ne?"az":"mo";
 s.n().t([x,y,8.6,mz(x,co[0],.6),mz(y,co[1],.6),7,co[0],co[1],5.2]).t([co[0],co[1],5,mz(co[0],mu[0],.5),mz(co[1],mu[1],.5),4,mu[0],mu[1],3.3]).w(ma,{l:1.8,d:4,t:ne?2:1,g:g});
 /* rayas que rodean el brazo */
 for(var i=0;i<4;i++){var v=.12+i*.26,X=mz(co[0],mu[0],v),Y=mz(co[1],mu[1],v),dx=mu[0]-co[0],dy=mu[1]-co[1],L=m.hypot(dx,dy)||1;s.n().t([X-dy/L*7,Y+dx/L*7,.9,X+dx/L*1.4,Y+dy/L*1.4,.9,X+dy/L*7,Y-dx/L*7,.9]).w("am",{og:g,re:1})}
 s.n().t([mu[0],mu[1]-1,3.4,mz(mu[0],fx,.6),mz(mu[1],fy,.6),2.8,fx-.6,fy-4,3]).w("tu",{l:1.2,d:1.8,t:ne?2:1,g:g+"m"});zarpa(s,fx-1,fy,"am",{L:11,H:5.8,n:3,r:2.1,a:lv?34:k*56,g:g+"z",un:"cr",t:ne?2:1})}
/* ala de guacamaya: remeras de tres colores con ojo, coberteras y brazo de escama */
function ala(s,x,y,A,k,ne,gr,wg){var i,n=6,v,C=[["mg","am","tu"],["na","tu","mo"],["mg","am","az"],["na","tu","mg"],["mg","am","tu"],["na","az","am"]];s.en(x,y,wg,function(){
 for(i=0;i<n;i++){v=i/(n-1);var L=(43-ab(v-.3)*16)*k,g=mz(A.g,A.h,v),X=-3-7*(1-v),Y=-5*(1-v)+v*2,c=C[i];s.pl_(X,Y,g,L,5,c[0],{c:3-v*5,ro:1,t:ne?2:1,l:1.4,d:3,rq:0,g:gr+i});s.en(X,Y,g,function(){
   var cy=(3-v*5)*.74;s.n().p([L*.42,-9,L*.42+2.4,-9,L*.42+1,9,L*.42-1.4,9]).w(c[1],{og:gr+i,re:1});if(ne){s.n().p([L*.54,-9,L*.54+1.8,-9,L*.54+.6,9,L*.54-1.2,9]).w(c[2],{og:gr+i,re:1});s.n().e(L*.78,cy,3,2.6).w(c[1],{og:gr+i,t:3});s.n().e(L*.78,cy,1.4,1.3).w(c[2],{og:gr+i,t:2})}else s.n().e(L*.78,cy,2,1.8).w(c[1],{og:gr+i,t:1})})}
 for(i=0;i<5;i++){v=i/4;s.pl_(-2-5*(1-v),-3*(1-v)+v*2,mz(A.g-8,A.h+8,v),(19-ab(v-.3)*6)*k,4,i%2?"ve":"tu",{ro:1,t:ne?2:1,l:1.2,d:2,rq:0,g:gr+"c"+i});if(ne)s.en(-2-5*(1-v),-3*(1-v)+v*2,mz(A.g-8,A.h+8,v),function(){s.d([12.6*k,0,13.6*k,0],"am",3,{so:1})})}
 for(i=0;i<4;i++){v=i/3;s.pl_(0-3*(1-v),-2*(1-v)+v*2,mz(A.g-4,A.h+14,v),10*k,3.6,i%2?"na":"am",{ro:1,t:ne?2:1,l:1.2,d:1.4,rq:0,g:gr+"d"+i})}
 s.n().e(2,1,4.4,4.6).w("mg",{l:1.4,d:2,t:ne?2:1,g:gr+"h"});if(ne)espiral(s,gr+"h",2,1,3.2,"am",3,1)})}
function gran(s,p){var i;
 s.en(p.x,0,0,function(){
  var H=[30-p.st*.4,61+p.cad],C=[63+p.st*.5,59+p.pec],A=p.w<0?AL[1]:AL[p.w],B=p.w<0?AL[0]:AL[(p.w+5)%6];
  /* cola de iguana con espinas y anillos de greca */
  var t=p.tl,T=p.sad?[H[0]-8,H[1]-2,6,H[0]-18,H[1]+8,5,H[0]-22,H[1]+22,3.8,H[0]-16,H[1]+33,2.8,H[0]-5,H[1]+34,1.6]:p.go?[H[0]-7,H[1]-4,6,H[0]-14,H[1]-10-t*.3,5,H[0]-17,H[1]-21-t*.5,4,H[0]-12,H[1]-32-t*.6,3,H[0]-3,H[1]-33-t*.6,2.2,H[0]-3,H[1]-26-t*.5,1.4]:p.run?[H[0]-8,H[1]-3,6,H[0]-18,H[1]-3-t*.3,5,H[0]-26,H[1]-10-t*.7,4,H[0]-26,H[1]-22-t*.8,3,H[0]-17,H[1]-25-t,2.2,H[0]-14,H[1]-18-t,1.4]:[H[0]-8,H[1]-3,6,H[0]-18,H[1]+1,5.2,H[0]-26,H[1]-6+t*.2,4.2,H[0]-26,H[1]-18+t*.4,3.2,H[0]-17+t*.3,H[1]-22+t*.3,2.4,H[0]-13+t*.3,H[1]-14+t*.3,1.5],q3=cur3(T);
  for(i=9;i<q3.length-9;i+=9){var g=m.atan2(q3[i+4]-q3[i+1],q3[i+3]-q3[i])/RD+90,r=q3[i+2];s.n().m(q3[i]+m.cos(g*RD)*r*.6,q3[i+1]+m.sin(g*RD)*r*.6,g-14,3.4+r*.9,2.2,1).w(i%2?"am":"rj",{l:1,d:1,g:"es"+i%2})}
  s.n().t(T).w("ve",{l:1.4,d:2.4,g:"co",mm:function(x,y,U,V){var a=(U*7)%1;return a<.16?"mg":a<.26?"am":a>.5&&a<.78&&(V+1)*2%1<.5?"tu":"ve"}});
  ala(s,C[0]-2,C[1]-13,B,.92,0,"af",p.wg*.8+16);
  tras(s,H[0]+4,H[1],p.tf,0,"tl");delan(s,C[0]+4,C[1]+2,p.df,0,"dl",0);
  /* cuerpo naranja con aros */
  var X=(H[0]+C[0])/2,Y=(H[1]+C[1])/2;
  s.n().f([C[0]+2,C[1]-16,X+3,Y-12-p.st*.3,X-9,Y-12-p.st*.2,H[0]-2,H[1]-12,H[0]-11,H[1]-4,H[0]-9,H[1]+8,H[0]+2,H[1]+11,X-6,Y+10-p.st*.4,X+5,Y+13-p.st*.4,C[0]-2,C[1]+18,C[0]+9,C[1]+16,C[0]+13,C[1]+4,C[0]+11,C[1]-9]).w("na",{l:2.4,d:7,dd:0,g:"to"});
  s.r([X+12,Y-9,X+3,Y-8-p.st*.3,X-8,Y-8],"am",3,{og:"to",pu:[3,2]});
  [[-5,-2,4.2,"tu","az","am"],[5,2.4,4,"mg","am","mo"],[-9,6,2.6,"am","mg",0],[14,8,3,"tu","am",0],[1,8.6,1.7,"am","rj",0],[-1,-7.4,1.7,"tu","am",0]].forEach(function(q){aro(s,"to",X+q[0],Y+q[1],q[2],q[3],q[4],q[5])});
  for(i=0;i<5;i++)s.n().p([X-14+i*7,Y+15,X-11+i*7,Y+8.6,X-8+i*7,Y+15]).w("cr",{og:"to",re:1});
  var kn=tras(s,H[0],H[1]+1,p.tn,1,"tc");espiral(s,"tc",H[0]+1,H[1]+1,8,"tu",3,1);espiral(s,"tc",H[0]+1,H[1]+1,5.6,"am",3,1);s.r([H[0]-7,H[1]+8,mz(H[0]-2,kn[0],.7),kn[1]+1],"mg",3,{og:"tc",pu:[3,2]});
  delan(s,C[0],C[1]+3,p.dn,1,"dc",p.lv);aro(s,"dc",C[0]+.6,C[1]+2,4.4,"mg","am","az");
  /* cuello de escama y melena en llamas */
  var X2=81+p.hx,Y2=33+p.hy,ml=p.mel;
  [[.02,13],[.2,15],[.4,16],[.6,15],[.8,13],[.96,10]].forEach(function(q,k){var a=mz(C[0]-9,X2-7,q[0]),b=mz(C[1]-13,Y2-7,q[0]);s.n().m(a+2,b+2,-146+q[0]*26+ml*(1.1-q[0]*.5),q[1],3.4,-3).w(["rj","am","mg","na","rj","am"][k],{l:1.4,d:2,g:"ml"+k})});
  s.n().f([C[0]-8,C[1]-12,mz(C[0]-6,X2-9,.55),mz(C[1]-14,Y2+3,.55),X2-9,Y2-3,X2+5,Y2+8,mz(X2+3,C[0]+13,.5),mz(Y2+12,C[1]-3,.5)+1,C[0]+12,C[1]+3,C[0]+1,C[1]+4]).w("tu",{l:2,d:5,dd:0,g:"cu"});
  s.k("cu",["tu"],function(x,y,t){var r=fl((y+80)/4.6),fx=((x+(r%2?2.6:0))/5.2)%1-.5,fy=((y+80)/4.6)%1,a=fy-(.95-ab(fx)*1.3);return a>0&&a<.24?["az",t]:a<-.42&&ab(fx)<.2?["am",3]:null});
  ala(s,C[0]-8,C[1]-9,A,.96,1,"al",p.wg);
  /* cabeza */
  s.en(X2,Y2,p.ha,function(){
   /* astas de venado pintadas a tramos */
   function asta(x,y,g,ne,k){s.en(x,y,g,function(){var f1=function(x_,y_,U,V){var a=(U*3.2)%1;return a<.2?"mg":a<.36?"am":"tu"};s.n().t([0,3,2.6,-1,-8,2.2,-5,-16,1.8,-4,-24,1.1]).w("tu",{l:1,d:1.4,t:ne?2:1,mm:f1,g:k});s.n().t([-1.6,-9,1.9,4,-14,1.6,6,-20,1]).w("tu",{l:1,d:1.2,t:ne?2:1,mm:f1,g:k});s.n().t([-4.8,-16,1.6,-10,-20,1]).w("am",{l:.8,d:1,t:ne?2:1,g:k})})}
   asta(5,-9,26,0,"a2");
   function oreja(x,y,g,ne,k){s.en(x,y,g,function(){s.n().f([-4.6,3,-7,-5,-3,-14,1,-17,5,-9,4.4,2],[3]).w(ne?"mg":"mo",{l:1.6,d:3,t:ne?2:1,g:k});s.n().f([-2,1,-3.4,-5,0,-13,2,-7,1.8,0],[2]).w("am",{og:k,t:ne?2:1});for(var j=0;j<3;j++)s.r([-3,-2-j*3.6,2.6,-3.4-j*3.6],"na",ne?1:0,{on:["am"],og:k})})}
   oreja(8,-6,38+p.o1*.5,0,"o2");
   var j=p.jaw;if(j>.05)s.en(2,7,j*22,function(){s.n().f([-4,-3,8,-1,18,-1,20.6,1.4,17,4.6,5,5.6,-5,3]).w("na",{l:1,d:2,g:"qu"});s.n().f([4,-2.4,13,-2,18,-1.4,13,.8,4,.8]).w("ro",{t:2,l:0,d:0,s:0,c:0});[9,13,17].forEach(function(x,k){s.n().p([x-1.2,-.6,x+1.2,-.6,x+.4,-3.4-(k===2?1.6:0)]).w("bl",{t:3,l:0,d:0,s:0,c:0})})});
   if(j>.6)s.n().f([0,3,14,5,20,6,12,12,3,11]).w("rj",{t:0,s:0,c:0,bajo:1});
   s.n().f([-13,2,-11,-8,-3,-12.6,6,-11,13,-6,21,-4,26,0,26,5,20,8,10,9,3,12,-8,10]).me([-4,13,-11,9,-15,1],3,6,3.2,10,1).w("mg",{l:2,d:4.4,dd:0,g:"ca"});
   /* hocico crema con puntitos, ceja y pómulo de color */
   s.n().f([11,-1,18,-2.4,28,0,28,7,18,10,9,9.6,7,4]).w("cr",{og:"ca",l:0,d:2.6});s.d([13,4,15,6,17,4.4,19,6.4],"mg",1,{so:1});
   s.n().f([-6,3,-2,8,4,8,1,12,-7,12,-13,6]).w("am",{og:"ca",re:1});s.r([-9,3,-4,7,2,8],"tu",3,{og:"ca",pu:[2,1]});
   aro(s,"ca",3,-8.4,2.6,"am","tu","mg");s.d([-3,-9,-6,-7,-8,-4],"am",3,{so:1});s.r([9,-7.4,15,-4.6,20,-3.6],"tu",3,{og:"ca"});
   asta(-3,-10,-8,1,"a1");oreja(-8,-6,-28+p.o1,1,"o1");
   s.ojo(5,-1,{w:4,h:4.5,c:"ve",bl:"am",mx:p.mx,my:p.my,p:p.pp,a:p.sad?-.7:.7,pi:"mg",e:p.ey,ra:1,pu:.7,ir:.9});
   if(p.sad)s.r([0,-6,5,-8,9,-7],"am",3,{so:1,w:2,vz:1});else s.r([-1,-6.6,5,-6.4,11,-2.4],"am",3,{so:1,w:2,vz:1});
   s.r([1,3.6,-3,5,-6,4],"K",0,{og:"ca"});
   s.n().f([22.6,-2.4,26.6,-1.6,27.6,1.4,25,3.4,22.6,1.4]).w("rj",{l:1,d:1.2,s:1,c:0});s.d([24.4,-1],"rj",4,{so:1});
   if(p.sad){s.r([8,10,15,7,23,7.4],"K",0,{so:1});s.lag(4,5,p.lt)}else{s.r([6,9.6,13,7.8,20,8.6,25.4,6],"K",0,{og:"ca"});[11,16,21].forEach(function(x,k){s.n().p([x-1.3,7.8,x+1.4,7.8,x+.2,11.4+(k===2?1.6:0)]).w("bl",{t:3,l:0,d:0,s:0,c:0})})}
   s.r([13,8,9,12,4,14],"am",3,{nol:1});s.r([15,10,12,14,8,17],"am",2,{nol:1});
   if(p.in_)[[27,9],[31,3],[29,-4]].forEach(function(q,k){s.b2(s.xy(q[0],q[1])[0],s.xy(q[0],q[1])[1],["a"],{a:[["mg","am","tu"][k],3]})});
   /* fuego de colores en abanico */
   if(p.fu){var fz=p.fu,C5=["mg","na","am","tu","mo"];s.en(20,8,-p.ha,function(){for(var v=0;v<2;v++)for(i=0;i<5;i++){var g=-34+i*17+sn(p.f*.31+i*.23)*5,L=[0,14,27,29][fz]*(v?.62:1)*(i%2?.88:1)*(p.f===4?.7:1);s.n().f([0,-1.6,L*.35,-3.6+fz*-.4,L*.72,-3+sn(i*.3+p.f*.2)*1.4,L,sn(i*.4+p.f*.3)*3,L*.62,3.2,L*.3,3.4,0,1.6],[3]);var K=s;s.n().en(0,0,g,function(){K.n().f([0,-1.8,L*.35,-4,L*.7,-3.2,L,sn(i*.4+p.f*.3)*3,L*.6,3.4,L*.3,3.6,0,1.8],[3]).w(v?C5[(i+2)%5]:C5[i],{t:v?3:2,l:v?0:1.2,d:v?0:1.6,s:v?0:1,c:0,nol:0})})}
     s.n().e(3,0,4,3.6).w("bl",{t:3,l:0,d:0,s:0,c:0})})}
   if(p.fu>1)for(i=0;i<5;i++){var g2=(-40+i*20)*RD,r2=30+((i*7+p.f*5)%9);var z=s.xy(20,7);s.b2(cl(z[0]+m.cos(g2)*r2,2,103),z[1]+m.sin(g2)*r2,[".a","aa"],{a:[["am","mg","tu","na","mo"][i],3]})}
  })})}
function mini(s,p){var c=rd(p.cad/3),q=rd(p.pec/3),x=rd(p.x/4),st=rd(p.st/4),z=p.sad?1:0;function k(v){return[v[0]*.29,v[1]*.34]}
 function pa_(X,Y,v,tr,ma,t,g){var fx=rd(X+v[0]),fy=32-rd(v[1]),w=v[1]>1.4?1:0,kx=tr?fx-1.6-w:fx-.4-w*1.4,ky=fy-(tr?5.4:5)+w;s.n().t([X,Y,tr?3.2:2.2,tr?X+1.2:X-.2,Y+3.2,tr?2.1:1.7,kx,ky,1.2,fx,fy-2,1.1]).w(ma,{t:t,l:t>1?1:0,d:1,c:0,g:g});s.n().p([fx-1,fy-2,fx+3,fy-1.8,fx+3,fy,fx-1,fy]).w("am",{t:t,l:0,d:0,c:0})}
 s.en(p.go?cl(x,-1,0):0,0,0,function(){var H=[11-st,20+c+z],C=[21+st,20+q+z],t=p.tl/4;
  s.n().t(p.sad?[H[0]-3,H[1]+1,2,H[0]-7,H[1]+5,1.6,H[0]-7,H[1]+10,1.2,H[0]-3,H[1]+11,.8]:[H[0]-3,H[1]+1,2,H[0]-7,H[1]+1,1.7,H[0]-9,H[1]-3-t*.4,1.4,H[0]-7,H[1]-6.6-t*.5,1]).w("ve",{l:1,d:1,g:"co",mm:function(X,Y,U){return (U*3.4+.2)%1<.3?"am":"ve"}});
  pa_(H[0]+3,H[1]+2,k(p.tf),1,"az",1,"l1");pa_(C[0]+3,C[1]+3,k(p.df),0,"mo",1,"l2");
  /* cuerpo naranja */
  s.n().f([C[0]+1,C[1]-5,(H[0]+C[0])/2,(H[1]+C[1])/2-4,H[0]-2,H[1]-4,H[0]-4,H[1]+1,H[0],H[1]+4.4,(H[0]+C[0])/2,(H[1]+C[1])/2+4,C[0]-1,C[1]+6,C[0]+4,C[1]+4,C[0]+4,C[1]-2]).w("na",{l:1,d:2,g:"to"});
  var X0=rd((H[0]+C[0])/2),Y0=rd((H[1]+C[1])/2);s.b2(X0-1,Y0,["tt","tt"],{t:["tu",3]});s.d([X0+2,Y0+3,X0-3,Y0+2],"mg",3,{so:1});
  pa_(H[0]-.4,H[1]+1,k(p.tn),1,"mo",2,"l3");s.b2(H[0]-2,H[1]-1,["tt","t.",".t"],{t:["tu",3]});
  pa_(C[0],C[1]+3,p.lv?[2.4,4]:k(p.dn),0,"az",2,"l4");s.d([C[0]-1,C[1]+5,C[0],C[1]+5,C[0]+1,C[1]+5],"am",3,{so:1});
  /* cuello de escama, melena de dos llamas */
  var X=(p.fu?22:p.run||p.go?24:26)+rd(p.hx/5),Y=12+rd(p.hy/3);s.n().t([C[0]+1,C[1]-1.6,3.6,(C[0]+X)/2,(C[1]+Y)/2,2.8,X-1.6,Y+1,2.4]).w("tu",{l:1,d:1.4,g:"cu"});s.k("cu",["tu"],function(a,b,t){return (fl(a)+fl(b)*2)%4===0?["am",3]:null});
  /* ala: tres plumas grandes con ojo */
  var A=p.w<0?[-116,-184]:[[-110,-178],[-118,-188],[-142,-206],[-160,-226],[-150,-214],[-124,-192]][p.w];s.en(C[0]-3,C[1]-4,p.wg*.8,function(){[["na","tu"],["mg","am"],["tu","mg"]].forEach(function(w,i){var g=mz(A[0],A[1],i/2),L=[14,14.6,12][i];s.en(0,0,g,function(){s.n().f([-1,-1.6,L*.5,-2.6,L*.86,-2.3,L,0,L*.86,2.3,L*.5,2.6,-1,1.6]).w(w[0],{l:1,d:1.2,g:"al"+i});var z=s.xy(L*.74,0);s.b2(z[0]-1,z[1]-1,["aa","ab"],{a:[w[1],3],b:["az",2]});s.d([L*.4,0,L*.4,-1,L*.4,1],"am",3,{so:1})})});s.n().e(1,1,2.2,2.2).w("ve",{l:1,d:1})});
  /* astas en Y */
  var hd={t:["tu",3],T:["tu",1],a:["am",3]};if(!p.sad)s.b2(X+2,Y-10,["T..T","TTT.",".T..",".T..",".T.."],hd);else s.b2(X+2,Y-8,["T..T","TTT.",".T.."],hd);
  if(p.jaw>.6)s.n().p([X+1,Y+2,X+7,Y+4.6,X+5,Y+6,X,Y+4]).w("na",{l:0,d:0});
  s.n().f([X-4,Y,X-3,Y-3.4,X+1,Y-4,X+4,Y-2,X+8,Y-1,X+8,Y+2,X+4,Y+3.6,X-2,Y+3.6]).w("mg",{l:1,d:1.2,g:"ca"});s.n().p([X+4,Y-1.4,X+9,Y-1.4,X+9,Y+4,X+4,Y+4]).w("cr",{og:"ca",t:2});s.d([X-2,Y+2,X-1,Y+2,X,Y+2],"am",3,{so:1});
  s.b2(X-4,Y-10+(p.sad?1:0),["t..t.","t.tt.",".tt..",".aa..",".tt..",".tt.."],hd);
  var o=p.sad?1:p.run||p.go&&p.f&&p.f<5?1:0;s.n().p(o?[X-2,Y-3,X-8,Y-3,X-4,Y+1]:[X-4,Y-.6,X-7,Y-6,X-2.4,Y-4]).w("mg",{l:1,d:0});s.d(o?[X-5,Y-2]:[X-5,Y-4,X-4,Y-3],"am",3,{so:1});
  s.b2(X+1,Y-1.4,p.ey==="c"?["..","KK"]:p.sad?["K.","vK"]:["KK","vK"],{K:["K",0],v:["ve",3]});s.b2(X+6.6,Y-1.6,["rr"],{r:["rj",2]});if(p.jaw<=.6)s.d([X+5,Y+3,X+6,Y+3],"K",0,{so:1});
  if(p.fu){var fz=[0,5,9,10][p.fu];["mg","na","am","tu","mo"].forEach(function(w,i){s.n().m(X+7,Y+3,-36+i*18,fz*(i%2?.86:1),1.8,sn(p.f*.3+i*.3)*1.6).w(w,{l:0,d:0,t:3,c:0})});s.b2(X+7,Y+2,["ww","ww"],{w:["bl",4]})}})}
arte("alebrije",pa,pose,gran,mini,{k:.88,ax:55})})();
/* ================= QUETZAL DE LUZ =================
   Pecho de sangre, copete de casco y dos plumas larguísimas por donde corre la luz. Gargantilla de jade y ajorcas de oro. */
(function(){
var pa={ve:["#06182c","#0c5050","#14a06c","#5ce48c","#e0ffb4"],v2:["#061028","#0a3a4c","#0f7468","#30b480","#90f4ac"],pr:["#08081c","#14203c","#28446c","#4c74a0","#8cb8d4"],az:["#081c40","#0c4c80","#1c8cc0","#60d0e8","#d0fcff"],rj:["#36061c","#84102c","#dc2438","#ff6450","#ffb488"],cr:["#40385c","#a098b8","#f0ecec","#ffffff","#ffffff"],or:["#4a2210","#a8641a","#f4b42c","#ffe468","#fffcd0"],pi:["#5a2410","#b8681c","#fcc02c","#ffe878","#ffffff"],ne:["#0a0818","#1c1a34","#3a365c","#6c6890","#a8a4c4"],lu:["#5c5a20","#c8b838","#fff47c","#feffcc","#ffffff"],ma:["#1c0c18","#44202c","#7c3c30","#c07848","#f0c080"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
/* aleteo: codo, muñeca, abanico de remeras y de secundarias */
var AL=[{e:[-4,-12],w:[-14,-21],g:-132,h:-184,q:-206,k:1},{e:[-6,-10],w:[-18,-16],g:-146,h:-200,q:-212,k:1.04},{e:[-9,-4],w:[-23,-5],g:-172,h:-222,q:-226,k:1.06},{e:[-8,4],w:[-20,11],g:-210,h:-256,q:-248,k:1},{e:[-7,2],w:[-16,4],g:-198,h:-246,q:-240,k:.9},{e:[-5,-8],w:[-13,-14],g:-148,h:-204,q:-216,k:.92}];
function pose(an,f){var u=f/6,p={x:0,y:[-1,0,2,3,1,0][f],a:0,w:f,ph:u,hy:sn(u-.2)*1,ha:0,cr:sn(u-.3)*5,ey:f===4?"c":"o",mx:.4,my:0,lz:f,tw:1,pt:0};
 if(an==="run"){p.a=15;p.x=2;p.y=[-1,1,3,2,0,-1][f]-3;p.cr=-14+sn(u)*3;p.ha=-10;p.tw=1.4;p.run=1}
 else if(an==="gracia"){p.go=1;p.w=[2,1,0,0,1,5][f];p.y=[4,1,-1,-1,0,0][f];p.a=[10,-6,-13,-15,-8,0][f];p.ha=[6,-4,-10,-12,-6,0][f];p.cr=[-8,10,16,14,6,0][f];p.br=[0,1,2,3,2,1][f];p.pt=f;p.ey=f>0&&f<5?"j":"o"}
 else if(an==="triste"){p.y=4+sn(u);p.a=-4;p.w=[3,4,3,4,3,4][f];p.ha=24;p.hy=4;p.cr=-30;p.sad=1;p.my=.7;p.mx=.1;p.lt=u;p.tw=.4;p.ey="o";p.of=1}
 return p}
/* pluma caudal: cañón, barbas a los dos lados y tramos de luz que bajan */
function caudal(s,p,T,gr,ma,mb,df){var i,Q=[],q,L=0;for(i=0;i<T.length;i+=2){var k=i/(T.length-2),w=sn(p.ph-k*.8-df)*3.8*k*p.tw;Q.push(T[i]+w,T[i+1]+w*.6,mz(1.9,1.2,k))}
 q=cur3(Q);s.n().t(Q);for(i=6;i<q.length-3;i+=3){k=i/q.length;var g=m.atan2(q[i+4]-q[i+1],q[i+3]-q[i])/RD,l=8*(i%2?1:.8)*(k<.78?1:mz(1,.35,(k-.78)/.22));s.m(q[i],q[i+1],g-37,l,1.5,1.6).m(q[i],q[i+1],g+37,l,1.5,-1.6)}
 i=q.length-6;s.m(q[i],q[i+1],m.atan2(q[i+4]-q[i+1],q[i+3]-q[i])/RD,8,2.6,0).w(ma,{l:1,d:1.4,g:gr});
 s.n().t(Q).w(mb,{og:gr,l:.8,d:1,mm:function(x,y,U,V){return p.of?mb:((U*3-p.lz/6+9)%1<.2)?"lu":mb}});
 s.r(q.filter(function(v,j){return j%3<2}),"or",2,{og:gr,p:1,pu:[4,2]});return Q}
function ala(s,p,x,y,A,ne,gr){var K=ne?1:.84,E=[x+A.e[0]*K,y+A.e[1]*K],W=[x+A.w[0]*K,y+A.w[1]*K],i,v,X,Y,n=ne?8:6,a=ne?"ve":"v2",t=ne?2:1;
 function en(v){return v<.5?[mz(W[0],E[0],v*2),mz(W[1],E[1],v*2)]:[mz(E[0],x,v*2-1),mz(E[1],y,v*2-1)]}
 for(i=0;i<n;i++){v=i/(n-1);s.pl_(W[0]+(E[0]-W[0])*v*.3,W[1]+(E[1]-W[1])*v*.3,mz(A.g,A.h,v),(33-ab(v-.3)*13)*K*A.k,3.5,"pr",{c:3.4-v*4,t:t,l:1,d:2,tip:ne&&i%2===0?"az":null,tl:.24,g:gr+"p"+i})}
 for(i=0;i<(ne?6:4);i++){v=i/(ne?5:3);X=en(v*.92);s.pl_(X[0],X[1],mz(A.h+8,A.q,v),(23-v*6)*K*A.k,3.4,ne?"az":"v2",{c:-1,t:t,l:1,d:2,g:gr+"s"+i})}
 for(i=0;i<(ne?7:5);i++){v=i/(ne?6:4);X=en(v);s.pl_(X[0],X[1],mz(A.g-12,A.q+6,v),(15-ab(v-.4)*5)*K,3.4,a,{t:t,l:1.2,d:1.6,rq:0,g:gr+"c"+i})}
 s.n().t([x+1,y+1,3.8*K,E[0],E[1],3*K,W[0],W[1],2.2*K,W[0]+m.cos(A.g*RD)*5,W[1]+m.sin(A.g*RD)*5,1.3]).w(a,{t:t,l:1.4,d:1.8,g:gr+"b"});
 if(ne)for(var j=0;j<2;j++)for(i=0;i<7-j;i++){v=(i+j*.5)/6.5;X=en(v*.97);s.pl_(X[0]+j,X[1]-.6-j,mz(A.g-10,A.q+16,v),7.6-j*2,2.6,a,{t:j?3:2,l:1,d:1.2,rq:0,g:gr+"d"+j+i})}}
function gran(s,p){var i;
 s.en(64+p.x,53+p.y,p.a,function(){
  var A=AL[p.w],B=AL[p.go?p.w:(p.w+5)%6];
  ala(s,p,13,-11,{e:[1,B.e[1]*.9-1],w:[-1,B.w[1]*.8-3],g:mz(B.g,-84,.62),h:mz(B.h,-104,.5),q:B.q+30,k:.9},0,"af");
  caudal(s,p,p.run?[-20,12,-32,13,-42,20,-52,20,-61,28]:[-18,15,-30,20,-41,28,-51,37,-62,42],"q2","v2","az",.16);
  s.en(-15,13,p.run?158:140,function(){for(i=0;i<4;i++){var k=[1.5,-1.5,.5,-.5][i];s.en(0,k*1.2,k*9,function(){s.pl_(0,0,0,19,4,i<2?"cr":"pr",{ro:1,l:1,d:2.4,t:2,ba:i<2?["pr",6,1.6,.4]:null,g:"cc"+i})})}});
  var T=caudal(s,p,p.run?[-17,15,-29,20,-38,28,-49,30,-59,40]:[-15,17,-20,28,-26,38,-34,48,-41,57],"q1","ve","az",0);
  if(!p.run)[[0,0],[7,1]].forEach(function(q,k){var X=q[0]+2,Y=17;s.n().t([X-1,Y-2,2.2,X,Y+3,1.4]).w("or",{l:.8,d:.8,t:k?2:1});dedos(s,X,Y+4,70,3,4,1,"ne",{ab:38,t:k?3:2,g:"pt"+k});s.n().e(X,Y+1.6,2,1.4).w("or",{t:3,l:.8,d:.8})});
  /* cuerpo */
  s.n().f([19,-21,8,-21,-3,-13,-13,1,-19,13,-14,18,-6,16,6,14,17,5,22,-6,23,-15]).w("ve",{l:2.4,d:4,g:"cu"});
  s.n().f([24,-9,16,-6,8,1,-3,7,-13,12,-13,21,4,20,19,11,28,-3]).me([17,-6,8,0,-3,6,-12,10],6,5,3,-14,1).w("rj",{on:["ve"],l:1.4,d:5,z:[2.4,5],t:2,g:"cu"});
  s.r([25,-9.4,17,-6.6,9,-.4,3,2.4],"cr",3,{og:"cu"});
  s.k("cu",["ve"],function(x,y,t){var q=s.xy(0,0),an=(p.a-42)*RD,c=m.cos(an),n=m.sin(an),X=(x-q[0])*c+(y-q[1])*n,Y=-(x-q[0])*n+(y-q[1])*c,r=fl(Y/5),fx=((X+(r%2?2.5:0))/5%1+1)%1-.5,fy=(Y/5%1+1)%1;return fy>.92-ab(fx)*1.1&&fy<1.14-ab(fx)*1.1?t-1:fy<.34&&fx<0&&t===2?3:null});
  s.k("cu",["rj"],function(x,y,t){var r=fl((y+x*.4)/5),fx=((x-y*.4+(r%2?3:0))/6%1+1)%1,fy=((y+x*.4)/5%1+1)%1;return fy>.8&&fx>.3&&fx<.75?t-1:null});
  /* cabeza: el copete es un casco de cerdas */
  s.en(18,-21+p.hy,p.ha,function(){var c=p.cr*.05;
   s.n().f([-10,4,-11,-5,-6-c,-11.4,2,-13.4,9,-9,12,-2,10,7,3,11,-6,10]).me([-10,6,-12.4,-3,-9-c*2,-11,-1-c,-14.4,7,-11.4,11.4,-5],11,6.4,2.2,-16+p.cr*.7,-1.6).w("ve",{l:2.4,d:4,z:[2,3.4],g:"ca"});
   s.r([-9,-2,-6,-8,0,-10.6,6,-8],null,0,{og:"ca",dt:-1});s.r([-7,0,-4,-5,1,-7.4],null,0,{og:"ca",dt:1});
   s.k("ca",["ve"],function(x,y,t){return (fl(x)+fl(y)*2)%6===0&&t===2&&fl(y)%2?3:null});
   for(i=0;i<4;i++)s.n().m(-6+i*3.2,8+(i===1||i===2?1.4:0),108-i*10,5,2.3,1).w("ve",{t:i%2?2:3,l:1,d:1,g:"gl"+i});
   if(p.go&&p.f>0&&p.f<5)s.n().f([9,1,14.6,1.6,16,4,12,5,8.6,3.4]).w("pi",{t:1,l:.8,d:1});else s.n().f([9,.6,14.6,.6,13,3,9,3.2]).w("pi",{t:1,l:.8,d:1});
   s.n().f([9,-4,13,-4.6,16.6,-2,16.4,1.6,13.6,.6,9.4,1.2],[3]).w("pi",{l:1.2,d:1.4});s.d([11.6,-2.4],"ma",0,{so:1});
   s.ojo(4,-1.8,{w:4,h:4.5,c:"ma",mx:p.mx,my:p.my,p:p.sad?.3:.06,a:p.sad?-.6:.2,pi:"ve",e:p.ey,ir:1.02});
   if(p.sad){s.r([-1,-6.4,3,-9,7,-9],"or",2,{so:1});s.lag(0,4,p.lt)}else s.r([0,-7.2,4,-8,8,-5.6],"or",3,{so:1});
   s.d([-3,2,-4,0],"or",3,{so:1})});
  for(i=0;i<5;i++){var v=i/4;s.n().e(8+v*15,-13+m.sin(v*m.PI)*4.6+v*3.4,1.9,1.9).w(i%2?"or":"az",{t:i%2?2:3,l:1,d:1})}
  ala(s,p,2,-9,A,1,"al");
  if(!p.of)for(i=0;i<3;i++)if((i+p.f)%3===0){var j=(2+i)*3,q=s.xy(T[j]+7,T[j+1]-5);s.b2(q[0],q[1],[".a.","aba",".a."],{a:["lu",2],b:["lu",4]})}});
 /* pluma que regala */
 if(p.pt>1&&p.pt<6){var X=[0,0,95,97,93,96][p.pt],Y=[0,0,44,57,70,83][p.pt],g=[0,0,120,70,115,75][p.pt];s.pl_(X,Y-7,g,17,3.8,"az",{l:1,d:1.6,rq:"or",g:"re"});for(i=0;i<4;i++){var a=i/4+p.f*.1;s.b2(X+cs(a)*10-1,Y+sn(a)*11-1,(i+p.f)%2?[".a.","aba",".a."]:["a"],{a:["lu",3],b:["lu",4]})}}
 if(p.br)for(i=0;i<9;i++){a=.5+i/9*.5;var r0=46+(i%2)*2,r1=r0+3+p.br*(i%2?1.4:2.6);s.n().p([60+cs(a-.005)*r0,56+sn(a-.005)*r0,60+cs(a)*r1,56+sn(a)*r1,60+cs(a+.005)*r0,56+sn(a+.005)*r0]).w("lu",{t:i%2?2:3,l:0,d:0,nol:1,s:0,c:0})}}
function mini(s,p){var y=rd(p.y/3),x=rd(p.x/3),W=p.w,u=p.u,tw=p.tw;
 s.en(22+x,16+y,p.a*.8,function(){
  /* plumas largas */
  [[.14,p.run?[-6,4,-11,5,-15,7,-20,7]:[-6,5,-10,9,-14,12,-19,14],"v2"],[0,p.run?[-5,5,-10,8,-14,10,-19,12]:[-5,6,-8,11,-12,15,-17,17],"ve"]].forEach(function(q,k){var T=q[1],o=[];for(var i=0;i<8;i+=2){var v=i/6;o.push(T[i]+sn(u-v*.7-q[0])*1*v*tw,T[i+1]+sn(u-v*.7-q[0]+.1)*1*v*tw,mz(1.5,1.2,v))}s.n().t(o).w(q[2],{l:0,d:1,g:"q"+k,mm:function(X,Y,U){var a=(U*2.4-p.lz/6+4)%1;return p.of?q[2]:a<.2?"lu":U>.86?"az":q[2]}})});
  s.n().f([-4,3,-9,6,-9,8,-6,8,-2,6]).w("pr",{l:0,d:0,t:2});s.d([-8.4,7,-7.6,7.4],"cr",3,{so:1});
  /* ala de atrás */
  if(W<3||W===5)s.n().f([3,-4,1,-11,4,-14,7,-9,7,-4]).w("pr",{l:0,d:1,t:2});
  if(!p.run)s.d([1,6,1,7,3,6,3,7],"or",2);
  s.n().f([6,-7,1,-5,-4,1,-6,5,-2,7,4,5,8,0,8,-5]).w("ve",{l:1,d:1.4,g:"cu"});s.n().f([8,-3,4,-1,-1,3,-3,7,2,7,8,3]).w("rj",{on:["ve"],l:1,d:1.6});
  s.en(6,-7,p.ha*.6,function(){s.n().f([-4,1,-4.6,-3,-1,-5.4,3,-4.4,5,-.6,3,3.4,-2,3.6]).m(-3.6,-2,-150+p.cr,3.4,1.3,0).m(-2,-4,-120+p.cr,3.6,1.3,0).m(1,-5,-90+p.cr,3,1.3,0).w("ve",{l:1,d:1.4,g:"ca"});
   s.b2(s.xy(4,-1.4)[0],s.xy(4,-1.4)[1],["pp","pp",".P"],{p:["pi",3],P:["pi",1]});var e=s.xy(1,-1);s.b2(e[0]-1,e[1]-1,p.ey==="c"?["..","KK"]:p.ey==="j"?[".K","K."]:["wK","KK"],{K:["K",0],w:["bl",4]});if(p.sad)s.d([-1,-3],"or",3,{so:1})});
  s.d([4,-4,6,-3,8,-3],"or",3,{so:1});
  /* ala */
  var P=[[2,-4,-2,-11,-8,-16,-12,-15,-10,-9,-5,-3,0,0],[2,-4,-4,-9,-11,-12,-14,-10,-11,-5,-5,-1,0,1],[2,-4,-6,-5,-14,-5,-16,-2,-11,1,-4,2,1,1],[2,-3,-4,2,-10,8,-9,11,-4,9,1,4,3,0],[2,-3,-4,0,-9,4,-9,7,-4,6,1,3,3,0],[2,-4,-3,-8,-9,-11,-12,-9,-9,-5,-4,-1,0,0]][W];
  s.n().f(P,[3]).w("pr",{l:0,d:1.6,g:"al"});var Q=P.map(function(v,i){return i%2?mz(-1,v,.74):mz(1,v,.74)});s.n().f(Q).w("az",{og:"al",t:2,l:1,d:0});Q=P.map(function(v,i){return i%2?mz(-2,v,.46):mz(1.4,v,.46)});s.n().f(Q).w("ve",{og:"al",t:3,l:0,d:1})},.9);
 if(p.pt>1&&p.pt<6){var X=[0,0,31,32,30,31][p.pt],Y=[0,0,14,19,24,29][p.pt];s.b2(X-1,Y-3,["..a",".ab","aba","ab.","o.."],{a:["az",3],b:["az",2],o:["or",3]});if(p.pt%2)s.d([X+2,Y-4,X-2,Y+1],"lu",3)}
 if(p.br)for(var i=0;i<6;i++){var a=.5+i/6*.5+.04;s.n().p([20+cs(a-.01)*16,19+sn(a-.01)*16,20+cs(a)*(17+p.br),19+sn(a)*(17+p.br),20+cs(a+.01)*16,19+sn(a+.01)*16]).w("lu",{t:3,l:0,d:0,nol:1,s:0,c:0})}}
arte("quetzal",pa,pose,gran,mini,{k:.87,ax:82,ay:34})})();
/* ================= CALAQUITA ALEGRE =================
   Fiestera: cráneo de azúcar, corona de cempasúchil, trenzas con listón, blusa bordada y falda de olanes que vuela. Baila con su veladora; si asusta, asusta. */
(function(){
var pa={hu:["#3c2c54","#a894b4","#f2e8dc","#fffaf0","#ffffff"],h2:["#302044","#7c6890","#c8b8c4","#ece0dc","#ffffff"],na:["#5c1a10","#c44c10","#ff8c1c","#ffc040","#fff0a0"],am:["#5c2c10","#c4761c","#ffcc34","#ffee80","#fffcd8"],ne:["#0c0818","#1c1230","#34244c","#5c4474","#8c74a4"],mg:["#3c0838","#94185c","#ec3090","#ff80a8","#ffc8cc"],tu:["#08283c","#0c6478","#18bcb4","#70ecc8","#d8fff0"],mo:["#180a3c","#44208c","#7c40d0","#b48cff","#ecd8ff"],rj:["#36061c","#8c102c","#ec2840","#ff6c5c","#ffc0a0"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ve:["#0c2a30","#186848","#3cb454","#98e868","#e8fcb0"],cu:["#200c18","#50201c","#8c4428","#c47c44","#ecb878"],fu:["#7c2010","#e8641c","#ffb428","#fff08c","#ffffff"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={x:0,y:[0,0,1,1,1,0][f],cx:sn(u)*1.6,ca:sn(u-.1)*3,fa:sn(u-.2)*5,hx:0,hy:[0,0,0,1,1,1][f],ha:sn(u-.15)*4,tr:sn(u-.3)*7,l:[[0,97],[0,97]],jw:0,ey:f===4?"c":"o",bv:[31,-32],bw:[-20,-29],fl:f,up:0,bu:0};
 p.l=[[-6,97,0],[7,97,0]];
 if(an==="run"){var a=pie(u,8,9),b=pie(u+.5,8,9);p.x=1;p.y=[1,-2,-4,1,-2,-4][f];p.ca=[8,2,-6,-8,-2,6][f];p.fa=[12,-6,-14,-12,6,14][f];p.ha=[-4,2,6,4,-2,-6][f]+4;p.tr=-20+sn(u*2)*9;p.l=[[-4+a[0],97-a[1],a[2]*34],[5+b[0],97-b[1],b[2]*34]];p.bv=[[33,-32],[34,-35],[32,-37],[30,-35],[30,-32],[31,-30]][f];p.bw=[[-22,-30],[-24,-35],[-23,-40],[-20,-38],[-18,-32],[-19,-29]][f];p.jw=.2}
 else if(an==="gracia"){p.go=1;p.y=[5,-3,-5,-4,-1,0][f];p.x=[-2,2,2,3,1,0][f];p.ca=[-6,2,0,3,2,0][f];p.fa=[4,14,20,15,7,0][f];p.ha=[10,-6,-6,-4,-2,0][f];p.hx=[-2,2,2,2,1,0][f];p.hy=[7,-3,-4,-3,-1,0][f];p.jw=[0,1,1.25,1.2,.6,.1][f];p.tr=[-6,24,32,24,8,0][f];p.bu=[0,1,2,2,1,0][f];p.bv=[[8,-40],[30,-51],[33,-51],[32,-50],[31,-46],[32,-38]][f];p.bw=[[2,-40],[-27,-49],[-31,-51],[-30,-50],[-26,-45],[-20,-32]][f];p.up=f>0&&f<5?1:0;p.l=[[[-8,97,0],[7,97,0]],[[-8,92,20],[10,97,0]],[[-11,88,30],[12,90,20]],[[-11,89,30],[12,91,20]],[[-8,97,0],[9,97,0]],[[-6,97,0],[7,97,0]]][f];p.ey="o"}
 else if(an==="triste"){p.y=2+[0,0,1,1,1,0][f];p.ha=13;p.hy=5+[0,0,0,1,1,1][f];p.hx=1;p.fa=0;p.ca=0;p.tr=2;p.bv=[15,-22];p.bw=[-14,-20];p.sad=1;p.ap=1;p.lt=u;p.ey="o"}
 return p}
function cempa(s,x,y,r,k,gr){var i;s.n();for(i=0;i<8;i++){var a=i/8+k;s.e(x+cs(a)*r*.64,y+sn(a)*r*.64,r*.42,r*.42)}s.w("na",{l:1.4,d:2,g:gr});s.n();for(i=0;i<6;i++){a=i/6+k+.06;s.e(x+cs(a)*r*.32,y+sn(a)*r*.32,r*.32,r*.32)}s.w("am",{l:1,d:1.4,g:gr+"i",t:2});s.n().e(x,y,r*.2,r*.2).w("na",{t:1,l:0,d:0,g:gr+"i",s:0,c:0})}
/* hueso con cabezas en las puntas */
function hueso(s,x1,y1,x2,y2,r,ne,g){var dx=x2-x1,dy=y2-y1,L=m.hypot(dx,dy)||1,nx=-dy/L*r*.7,ny=dx/L*r*.7;s.n().t([x1,y1,r,(x1+x2)/2,(y1+y2)/2,r*.72,x2,y2,r]).e(x1+nx,y1+ny,r*.9,r*.9).e(x1-nx,y1-ny,r*.9,r*.9).e(x2+nx,y2+ny,r*.9,r*.9).e(x2-nx,y2-ny,r*.9,r*.9).w(ne?"hu":"h2",{l:1,d:1.2,g:g})}
function mano(s,x,y,g,ab_,ne,gr){s.n().e(x,y,2.8,2.6).w(ne?"hu":"h2",{l:1,d:1.2,g:gr});s.en(x,y,g,function(){for(var i=0;i<4;i++){var q=(i-1.5)*ab_*RD;s.n().t([m.cos(q)*2,m.sin(q)*2,1.2,m.cos(q)*5,m.sin(q)*5,1.1,m.cos(q*.9)*8,m.sin(q*.9)*8,.8]).w(ne?"hu":"h2",{l:.6,d:.8,g:gr+i})}s.n().t([0,2,1.1,1,5.4,1,3.4,7,.8]).w(ne?"hu":"h2",{l:.6,d:.8,g:gr+"p"})})}
function pie_(s,x,y,a,ne,gr){s.en(x,y,a,function(){s.n().f([-4,-5,0,-7,3,-5,8,-2.6,9,.2,-4,.4]).w("rj",{l:1,d:1.6,t:ne?2:1,g:gr});s.n().p([-4.6,-1,-1.6,-1,-2,2,-4.4,2]).w("ne",{l:0,d:0,t:1});s.r([-3,-5.4,1,-6,4,-4],"am",ne?3:2,{og:gr})})}
function trenza(s,x,y,g,o){for(var i=0;i<5;i++){var a=(90+g+o*(i*.32))*RD;s.n().f([x-3.4+i*.2,y,x,y-2.4,x+3.4-i*.2,y,x+2.6,y+4,x,y+5,x-2.6,y+4]).w("ne",{l:1.4,d:2,g:"tz"+(i%2)+(g>0?"a":"b")});x+=m.cos(a)*5;y+=m.sin(a)*5}s.n().f([x,y-1,x-5,y-3.4,x-6,y+1.6,x,y+1]).f([x,y-1,x+5,y-3.4,x+6,y+1.6,x,y+1]).w("mg",{l:1,d:1.2});s.n().p([x-1.4,y,x+1.4,y,x+2,y+6,x,y+4.6,x-2.4,y+6]).w("mg",{t:2,l:1,d:1})}
function gran(s,p){var i;
 s.en(53+p.x,0,0,function(){
  var K=[0,71+p.y],Hx=p.cx+p.hx,F=p.fa;
  if(p.bu)for(i=0;i<16;i++){var a=i/16+.02*p.f,r0=43+(i%2)*2,r1=r0+4+p.bu*(i%2?1.6:4);s.n().p([cs(a-.007)*r0,46+sn(a-.007)*r0,cs(a)*r1,46+sn(a)*r1,cs(a+.007)*r0,46+sn(a+.007)*r0]).w(i%2?"mg":"na",{t:3,l:0,d:0,s:0,c:0,nol:1})}
  /* piernas de hueso con zapatilla roja */
  [[7,1],[-6,0]].forEach(function(q){var z=p.l[q[1]],ne=!q[1]?1:0,kn=ik(q[0]*.6,K[1]+6,z[0],z[1]-6,11,11,-1);hueso(s,q[0]*.6,K[1]+6,kn[0],kn[1],2.2,ne,"ps"+ne);hueso(s,kn[0],kn[1],z[0]-.6,z[1]-6,1.9,ne,"pi"+ne);pie_(s,z[0],z[1]-.6,-z[2]*.6+0,ne,"za"+ne)});
  /* trenza del fondo */
  var HX=2+Hx*1.4,HY=34+p.y+p.hy;s.en(HX,HY,p.ha,function(){trenza(s,17,3,-8-p.tr*.3-p.ha,p.tr*-.6)});
  /* falda de olanes: cada olán llega tarde */
  s.en(p.cx*.5,K[1]-9,p.ca*.5,function(){var W=[11,16,21,26],Yy=[0,7,14,21],Q=["mg","tu","am","mo"];
   for(i=3;i>=0;i--){var w=W[i],y=Yy[i],sw=F*(.12+i*.13),n=5+i,P=[-9-i*1.6,y-7+i*.4,0,y-8.4,9+i*1.6,y-7+i*.4],j;s.n();for(j=0;j<=n;j++){var k=1-j/n,X=mz(-w,w,k)+sw,Yb=y+4+ab(k-.5)*-4+(j%2?2.2:0)+(k-.5)*F*.16*i;P.push(X,Yb)}s.f(P).w(Q[i],{l:1.8,d:5,g:"fa"+i});
    for(j=1;j<n;j++){k=j/n;s.r([mz(-8-i*1.4,8+i*1.4,k)+sw*.4,y-4,mz(-w,w,k)+sw,y+4],null,0,{og:"fa"+i,dt:-1})}
    var o=[];for(j=0;j<=8;j++){k=j/8;o.push(mz(-w+1,w-1,k)+sw,y+2.4-ab(k-.5)*4+(k-.5)*-F*.16*i)}s.r(o,i%2?"am":"bl",3,{og:"fa"+i,w:1});if(i===1||i===3){o=o.map(function(v,z){return z%2?v-3:v});s.r(o,i===1?"mg":"tu",3,{og:"fa"+i,pu:[4,2]})}}
   /* delantalito bordado */
   s.n().f([-6,-5,6,-5,8+F*.12,8,0+F*.16,12,-8+F*.12,8],[0,1]).w("bl",{l:1.4,d:3,g:"de"});s.r([-7+F*.12,6.6,F*.16,10.2,7+F*.12,6.6],"rj",2,{og:"de"});s.b(-3+F*.08,-1,["..a..",".aba.","..a..",".c.c."],{a:["mg",2],b:["am",3],c:["ve",2]},{so:1})});
  /* brazo del fondo: manga y huesos */
  s.en(p.cx,53+p.y,p.ca,function(){
   function brazo(d,to,ne){var S=[d*9,-1],E=ik(S[0],S[1],to[0],to[1]+18,13,14,d*(p.up?-1:-1));if(p.up)E=ik(S[0],S[1],to[0],to[1]+18,14,14,d);hueso(s,S[0],S[1],E[0],E[1],2,ne,"b1"+d);hueso(s,E[0],E[1],to[0],to[1]+18,1.8,ne,"b2"+d);
    s.n().f([S[0]-d*3,S[1]-5,S[0]+d*2,S[1]-5.6,S[0]+d*7,S[1]-1,S[0]+d*6,S[1]+5,S[0]-d*1,S[1]+5]).w("bl",{l:1.4,d:2.4,t:ne?2:1,g:"mg"+d});s.r([S[0]+d*7,S[1]-1,S[0]+d*6,S[1]+4,S[0]-d*.6,S[1]+4],"rj",2,{og:"mg"+d,pu:[3,2]})}
   var V=[p.bv[0],p.bv[1]+(p.up?0:0)],Wm=[p.bw[0],p.bw[1]];
   brazo(1,V,0);
   /* veladora de vaso */
   var vx=V[0]+1,vy=V[1]+18;if(!p.go){s.n().p([vx-4.6,vy-13,vx+4.6,vy-13,vx+4,vy-.4,vx-4,vy-.4]).w("cu",{l:1,d:2,g:"vl",t:2});s.n().p([vx-5,vy-13.4,vx+5,vy-13.4,vx+5,vy-8,vx-5,vy-8]).w("bl",{og:"vl",re:1});s.b(vx-1.5,vy-6,["a.a",".a.","a.a"],{a:["am",3]},{so:1});if(!p.ap){var z=[0,1,-.6,.6,-1,0][p.f];s.n().f([vx,vy-26-(p.f%2),vx+3.4,vy-18,vx+1.6,vy-13.6,vx-1.6,vy-13.6,vx-3.4+z,vy-18.6],[0]).w("fu",{l:1,d:1.4,t:2});s.n().f([vx,vy-21,vx+1.5,vy-17,vx,vy-14.6,vx-1.5,vy-17],[0]).w("fu",{t:4,l:0,d:0,s:0,c:0})}else s.r([vx,vy-14,vx+1,vy-18,vx-1,vy-22],"h2",1,{nol:1})}
   mano(s,V[0],V[1]+18,p.go?-64:p.sad?80:-20,p.go?30:16,0,"mv");
   /* blusa bordada */
   s.n().f([-9,-5,-4,-7,4,-7,10,-5,9,4,8,13,-8,13,-9,4]).w("bl",{l:1.6,d:4,g:"bs"});s.n().f([-7,-7,0,-1,7,-7,8.6,-4,0,3,-8,-4],[0,2,3,5]).w("ne",{og:"bs",t:1});s.r([-7.4,-4.4,0,1.6,8,-4.4],"rj",2,{og:"bs"});[[-5,4,"mg"],[0,6.6,"am"],[5,4,"tu"]].forEach(function(q){s.b(q[0]-1.5,q[1],[".a.","aba",".a."],{a:[q[2],2],b:["bl",4]},{so:1})});s.r([-7,11,7,11],"ve",2,{og:"bs",pu:[3,2]});
   s.n().p([-8.6,12,8.6,12,8.8,15,-8.8,15]).w("rj",{l:1,d:1.2});
   brazo(-1,Wm,1);mano(s,Wm[0],Wm[1]+18,p.go?-116:p.sad?96:-200+sn(p.u)*10,p.go?30:20,1,"mw")});
  /* cuello */
  hueso(s,p.cx,48+p.y,mz(p.cx,HX,.7),HY+10,1.8,1,"cl");
  /* cráneo de azúcar */
  s.en(HX,HY,p.ha,function(){
   s.en(-15,4,-p.ha,function(){trenza(s,0,0,10+p.tr*-.2,p.tr*.7)});
   var j=p.jw*7;
   s.n().f([-9,6+j,-8,11+j,-4,15+j,6,15+j,11,11+j,12,6+j,8,8+j*.6,-5,8+j*.6]).w("hu",{l:1.2,d:2.6,g:"qj"});
   if(j>1)s.n().f([-7,5,11,5,10,8+j,6,11+j,-3,11+j,-7,8+j]).w("ne",{t:0,l:0,d:0,s:0,c:0});
   s.n().f([-17,-3,-16,-13,-8,-20,4,-20.6,14,-16,18.6,-6,17,3,13,7,12,11,-5,11.4,-9,7,-15,4]).w("hu",{l:2.6,d:5,dd:0,g:"cr"});
   /* cuencas con brillo que baila */
   [[-4,-3,6,6.6],[10,-3.4,5,6.4]].forEach(function(q,k){s.n().e(q[0],q[1],q[2],q[3],k?-6:6).w("ne",{l:0,d:0,t:0,g:"cu"+k,f:function(x,y,U,V,t){return 0}});for(i=0;i<10;i++){var a=i/10;s.n().e(q[0]+cs(a)*(q[2]+1.4),q[1]+sn(a)*(q[3]+1.4),1.3,1.3).w(i%2?"mg":"tu",{og:"cr",t:2})}
    if(p.ey==="c"){s.r([q[0]-3.4,q[1],q[0],q[1]+2,q[0]+3.4,q[1]],"mg",3,{so:1,w:2,vz:1})}else if(p.go&&p.f>0&&p.f<5){s.n().e(q[0],q[1],3.4,3.8).w("fu",{t:2,l:0,d:0,s:0,c:0});s.n().e(q[0],q[1],1.8,2).w("fu",{t:4,l:0,d:0,s:0,c:0})}
    else{var mx=q[0]+(p.sad?.4:1),my=q[1]+(p.sad?2:0);s.n().e(mx,my,2.8,3.2).w("mg",{t:2,l:0,d:0,s:0,c:0});s.n().e(mx,my+.6,1.5,1.7).w("mg",{t:4,l:0,d:0,s:0,c:0});s.d([q[0]-2.4,q[1]-3.4,q[0]-1.4,q[1]-3.4,q[0]-2.4,q[1]-2.4],"bl",3,{so:1})}});
   if(p.sad){s.r([-10,-10,-5,-12,-1,-13],"mo",2,{so:1,w:2,vz:1});s.r([7,-13,11,-12,15,-10],"mo",2,{so:1,w:2,vz:1});s.lag(-6,5,p.lt)}
   /* nariz en corazón, dientes y costura */
   s.n().f([3.6,1,1,5,3.6,4.4,6,5],[0,1,3]).w("ne",{t:0,l:0,d:0,s:0,c:0});
   s.r([-8,7.4,-4,8.4,3,9,10,8.2,13,6.6],"K",0,{so:1});for(i=0;i<5;i++)s.r([-3.4+i*3,7.4,-3.2+i*3,10.6],"K",0,{so:1});s.r([-10,6.4,-12,4.6],"K",0,{so:1});
   if(j>1){s.r([-6,10+j,2,11.6+j,10,10+j],"K",0,{so:1});for(i=0;i<4;i++)s.r([-3+i*3.4,9.4+j,-3+i*3.4,12.4+j],"K",0,{so:1})}
   /* azúcar pintada */
   s.b(-1.5,-15.6,["..a..",".aba.","abcba",".aba.","..a.."],{a:["mg",2],b:["am",3],c:["rj",2]},{so:1});s.b(-13,2,["a.a",".a."],{a:["tu",2]},{so:1});s.b(13.4,2,["a.",".a"],{a:["tu",2]},{so:1});s.r([-2,14+j,2,15.4+j,6,14+j],"mg",2,{og:"qj",pu:[2,1]});
   /* corona de cempasúchil */
   [[-13,5],[13,4]].forEach(function(q){s.n().f([q[0]-2,-13,q[0]-q[1]*(q[0]>0?-1.8:1.8),-16,q[0]+q[1]*(q[0]>0?1.6:-1.6),-9,q[0],-9]).w("ve",{l:1,d:1.2})});
   cempa(s,-14,-13.6,5.4,.02,"f1");cempa(s,15,-13,5,.07,"f2");cempa(s,-6,-19,6,.05,"f3");cempa(s,9,-18.6,5.8,.1,"f4");cempa(s,1.6,-21.6,6.6,.0,"f5");
   s.b(-10.6,-24.4,["aa","aa"],{a:["mg",3]});s.b(6,-26,["aa","aa"],{a:["mg",3]})});
 })}
function mini(s,p){var y=rd(p.y/3),x=rd(p.x/3),h=rd(p.hy/3),i,F=p.fa/6,up=p.up,f=p.f;
 if(p.bu)for(i=0;i<10;i++){var a=i/10+.03,r0=14.6;s.n().p([18+cs(a-.014)*r0,16+sn(a-.014)*r0,18+cs(a)*(r0+1+p.bu*2),16+sn(a)*(r0+1+p.bu*2),18+cs(a+.014)*r0,16+sn(a+.014)*r0]).w(i%2?"mg":"na",{t:3,l:0,d:0,nol:1,s:0,c:0})}
 s.en(x,0,0,function(){
  [[19,1],[15,0]].forEach(function(q){var z=p.l[q[1]],fx=rd(18+z[0]/3)-1,fy=32-rd((97-z[1])/3);s.n().t([q[0]+.5,27+y,.9,fx+1,fy-2,.8]).w("hu",{l:0,d:0,t:q[1]?1:2});s.n().p([fx-1,fy-2,fx+3,fy-2,fx+3,fy,fx-1,fy]).w("rj",{l:0,d:0,t:q[1]?1:2})});
  /* falda */
  s.n().f([14,20+y,22,20+y,27+F,28+y,22+F,30+y,18+F,29+y,13+F,30+y,9+F,28+y],[0,1,2,6]).w("mo",{l:1,d:2.4,g:"fa"});s.n().p([8,25+y,29,25+y,29,27+y,8,27+y]).w("am",{og:"fa",re:1});s.n().p([8,19+y,29,19+y,29,23+y,8,23+y]).w("mg",{og:"fa",re:1});s.d([11+F,28+y,15+F,28+y,20+F,28+y,24+F,28+y],"tu",3,{so:1});
  /* brazos */
  var B=up?[7,7]:p.sad?[12,24]:[8+rd(sn(p.u)*.8),15+y],V=up?[29,7]:p.sad?[23,24]:p.go?[22,16]:[29,17+y];
  s.n().t([21,18+y,1,(21+V[0])/2+1,(18+y+V[1])/2+1.4,.9,V[0],V[1],.9]).w("hu",{l:0,d:0,t:2});s.n().t([15,18+y,1,(15+B[0])/2-1,(18+y+B[1])/2+1.4,.9,B[0],B[1],.9]).w("hu",{l:0,d:0,t:3});
  if(up||p.go&&f>0){s.d([B[0]-2,B[1]-2,B[0],B[1]-2.4,B[0]+1.6,B[1]-2,V[0]-2,V[1]-2,V[0],V[1]-2.4,V[0]+1.6,V[1]-2],"hu",3)}else{s.d([B[0]-1,B[1]-1.6,B[0]+.6,B[1]-1.6],"hu",3);if(!p.go){var c=V[0]-1,w=V[1]-5;s.b2(c,w+1,["www","www","ccc"],{w:["bl",3],c:["cu",2]});if(!p.ap)s.b2(c,w-3+(f%2?0:0),f%2?[".f.",".ff","fFf",".F."]:[".f.","ff.","fFf",".F."],{f:["fu",2],F:["fu",4]})}}
  s.n().p([14,16+y,22,16+y,22,22+y,14,22+y]).w("bl",{l:0,d:1.6,g:"bs"});s.d([16,17+y,17,18+y,18,18+y,19,18+y,20,17+y],"rj",2,{so:1});s.d([16,20+y,20,20+y],"mg",2,{so:1});s.d([18,20+y],"tu",2,{so:1});s.n().p([14,21+y,22,21+y,22,22.4+y,14,22.4+y]).w("rj",{og:"bs",t:2});
  /* trenzas */
  var T=rd(p.tr/12);s.b2(11+T*.5,16+y+h,["nn","nN","nn","mm"],{n:["ne",2],N:["ne",3],m:["mg",3]});s.b2(24-T*-.5,16+y+h,["nn","nN","nn","mm"],{n:["ne",2],N:["ne",1],m:["mg",2]});
  /* cráneo */
  var Y=y+h,j=up?2:0;s.n().f([14,16+Y,14.6,19+Y+j,22,19+Y+j,23,16+Y]).w("hu",{l:0,d:1,g:"qj"});if(j)s.n().p([15,16+Y,22,16+Y,22,18+Y,15,18+Y]).w("K",{l:0,d:0,t:0,s:0,c:0});
  s.n().f([10,11+Y,11,6+Y,18,3.6+Y,25,6+Y,26.4,11+Y,23,16.6+Y,14,16.6+Y]).w("hu",{l:1,d:2,g:"cr"});
  var E=p.ey==="c"?["KKKK","KKKK","KmmK","KKKK"]:up||p.go&&f===4?["KKKK","KyyK","KyyK","KKKK"]:p.sad?["KKKK","KKKK","KmKK","KMKK"]:["KKKK","KmmK","KmMK","KKKK"],k_={K:["K",0],m:["mg",2],M:["mg",4],y:["fu",3]};s.b2(13,9+Y,E,k_);s.b2(20,9+Y,E,k_);s.d([18,13+Y,18.9,13+Y],"K",0,{so:1});s.d([15,15+Y,17,15+Y,19,15+Y,21,15+Y],"K",0,{so:1});s.d([12,13+Y,25,13+Y],"tu",2,{so:1});s.d([18,8+Y,18.9,8+Y],"mg",2,{so:1});
  /* corona */
  [[11,7,2],[15,4.8,2.3],[20,4.2,2.5],[25,6.6,2.1]].forEach(function(q,i){s.n().e(q[0],q[1]+Y,q[2],q[2]).w("na",{l:1,d:1,g:"f"+i});s.d([q[0]-.4,q[1]+Y-.4],"am",3,{so:1})});s.d([9,8+Y,27,8+Y],"ve",3)})}
arte("calaquita",pa,pose,gran,mini,{k:.96})})();
/* ================= CAMELLITO DE REYES =================
   Presumido: barbilla arriba, pestañota y corona de lado. Carga regalos con moño, manta de greca con flecos y una rosca colgada de la silla. */
(function(){
var pa={ta:["#2c1430","#8c4c34","#d4945c","#f8c888","#ffeabc"],t2:["#241028","#6c3830","#a86c48","#d09c6c","#f0c898"],os:["#200c1c","#50282c","#80483c","#b07454","#d8a47c"],mo:["#1a0a3c","#44208c","#7838c8","#ac7cf4","#e4ccff"],or:["#4a2210","#a8641a","#f4b42c","#ffe468","#fffcd0"],rj:["#36061c","#8c102c","#ec2840","#ff6c5c","#ffc0a0"],tu:["#08283c","#0c6478","#18bcb4","#70ecc8","#d8fff0"],mg:["#3c0838","#94185c","#ec3090","#ff80a8","#ffc8cc"],az:["#0c1444","#1c3c98","#2c74e0","#6cb4ff","#d0ecff"],bl:["#4a4668","#b0aac8","#f4f0fa","#ffffff","#ffffff"],ve:["#0c2a30","#186848","#3cb454","#98e868","#e8fcb0"],pn:["#3c1820","#9c5828","#e49c44","#ffd07c","#fff0b8"],ne:["#180c1c","#38202c","#5c3838","#8c5c50","#b88c78"],am:["#5c2c10","#c4761c","#ffcc34","#ffee80","#fffcd8"],ag:["#1c3c6c","#3c84c4","#7ad0f4","#c4f2ff","#ffffff"]};
function pose(an,f){var u=f/6,p={y:[0,0,1,1,1,0][f],a:0,nx:0,ny:[0,0,0,1,1,1][f],ha:sn(u-.2)*2,tl:sn(u-.2)*8,re:[0,0,1,1,1,0][f],rt:0,fl:sn(u-.25)*3,ey:f===4?"c":"o",pp:.42,o1:[0,0,-16,-6,0,0][f],cr:0,n:[0,0],l:[[0,0],[0,0],[3,0],[3,0]],mx:.3,my:.1,ma:[0,1,0,-1,0,0][f]};
 if(an==="run"){var a=pie(u,11,7),b=pie(u+.5,11,7),a2=pie(u-.08,11,7),b2=pie(u+.42,11,7);p.run=1;p.l=[a,a2,b,b2];p.y=[1,-1,-3,1,-1,-3][f];p.a=[1.6,.4,-1.2,-1.6,-.4,1.2][f];p.nx=[3,1,-2,-3,-1,2][f]+2;p.ny=[2,0,-1,2,1,-1][f];p.ha=[3,-1,-4,-1,2,3][f];p.tl=[10,-6,-12,-4,8,12][f];p.re=[2,0,-3,1,0,-3][f];p.rt=[3,1,-2,-3,-1,2][f];p.fl=[4,-2,-5,-3,3,5][f];p.pp=.46;p.cr=[2,0,-2,-1,0,1][f]}
 else if(an==="gracia"){p.go=1;p.y=[3,-3,-5,-1,0,0][f];p.nx=[-3,2,3,2,1,0][f];p.ny=[4,-2,-4,-3,-2,0][f];p.ha=[8,-8,-13,-13,-9,-2][f];p.re=[3,-5,-7,-2,0,0][f];p.rt=[-3,4,5,2,0,0][f];p.fl=[4,-6,-7,2,2,0][f];p.tl=[-8,16,20,12,4,0][f];p.ey=f>1?"j":f===0?"c":"o";p.pp=.2;p.o1=[-20,10,14,8,4,0][f];p.cr=[4,-3,-5,-2,0,0][f];p.dr=[null,[25,13,-14],[15,24,-34],[16,58,-60],[13,88,-12],[13,90,0]][f];p.l=[[[0,0],[0,0],[3,0],[3,0]],[[1,4],[-1,3],[4,3],[2,4]],[[2,7],[-2,6],[5,5],[1,7]],[[0,1],[0,0],[3,0],[3,1]],[[0,0],[0,0],[3,0],[3,0]],[[0,0],[0,0],[3,0],[3,0]]][f]}
 else if(an==="triste"){p.y=2+[0,0,1,1,1,0][f];p.nx=5;p.ny=24+[0,0,0,1,1,1][f];p.ha=26;p.tl=0;p.rt=-5;p.o1=-40;p.cr=9;p.sad=1;p.pp=.44;p.my=.8;p.mx=.1;p.lt=u;p.ey="o"}
 return p}
/* regalo con cara, costado, listón y moño */
function regalo(s,x,y,w,h,a,c1,c2,g){s.en(x,y,a,function(){s.n().p([-w,-h,w,-h,w,0,-w,0]).w(c1,{l:1.4,d:0,g:g});s.n().p([w*.5,-h,w,-h,w,0,w*.5,0]).w(c1,{og:g,dt:-1});s.n().p([-w-1,-h-1,w+1,-h-1,w+1,-h+2.4,-w-1,-h+2.4]).w(c1,{l:1,d:1.4,t:3,g:g+"t"});
  s.n().p([-w*.34,-h-1.4,w*.04,-h-1.4,w*.04,.6,-w*.34,.6]).w(c2,{on:[c1],re:1});s.n().p([-w-1,-h*.52,w+1,-h*.52,w+1,-h*.52+2.4,-w-1,-h*.52+2.4]).w(c2,{on:[c1],re:1});
  s.n().f([-w*.15,-h-1,-w*.15-6,-h-5.6,-w*.15-7,-h-1.4,-w*.15,-h]).w(c2,{l:1,d:1.2,g:g+"m1"});s.n().f([-w*.15,-h-1,-w*.15+5,-h-6,-w*.15+7,-h-2,-w*.15,-h]).w(c2,{l:1,d:1.2,g:g+"m2"});s.n().e(-w*.15,-h-1.2,1.7,1.6).w(c2,{t:3,l:0,d:1})})}
function pata(s,x,y,q,tr,ne,g,Y0){var bx=(tr?-17:18)+q[0]+(ne?0:5),by=40-Y0-q[1],k=cl((q[1]||0)/7,0,1),ma=ne?"ta":"t2",kn;
 if(tr){var hk=[bx-4-k*5,by-15+k*2];kn=ik(x,y,hk[0],hk[1],12,12,-1);s.n().t([x,y,ne?9.4:8,kn[0],kn[1],5.4,hk[0],hk[1],3.2]).w(ma,{l:1.8,d:4,z:[2,5],g:g});s.n().t([hk[0],hk[1]-.6,3.4,mz(hk[0],bx,.5),mz(hk[1],by,.5),2.3,bx-.4,by-3,2.5]).w(ma,{l:1.2,d:1.8,g:g})}
 else{kn=[bx-1+k*5,by-16+k*1];s.n().t([x,y,7,mz(x,kn[0],.6),mz(y,kn[1],.6),4.6,kn[0],kn[1],3.4]).w(ma,{l:1.6,d:3.4,z:[2,5],g:g});s.n().t([kn[0],kn[1],3.3,mz(kn[0],bx,.5),mz(kn[1],by,.5),2.2,bx-.4,by-3,2.5]).w(ma,{l:1.2,d:1.8,g:g});s.n().e(kn[0]+.6,kn[1]-.4,3,3.4).w("os",{l:1,d:1.4,t:ne?2:1,g:g+"r"})}
 /* pezuña de dos dedos */
 s.en(bx,by,k*34,function(){s.n().f([-5,-2.6,-2.4,-5.4,2,-5,6,-2.6,7.6,.4,-5,.4]).w("os",{l:1.2,d:1.6,t:ne?2:1,g:g+"p"});s.r([2.4,-3.6,3.4,.6],"os",0,{og:g+"p"});s.d([5.4,-.6,6.4,-.6,1,-.6],"ne",ne?2:1,{so:1})})}
function gran(s,p){var i;
 if(p.dr){regalo(s,p.dr[0]+0,p.dr[1]+7,7,11,p.dr[2],"tu","mg","rg");if(p.f>2)[[-9,-10],[12,-14],[15,-2],[2,-22]].forEach(function(q,k){if((k+p.f)%2)s.b2(cl(p.dr[0]+q[0],1,104),p.dr[1]+q[1]+4,[".a.","aba",".a."],{a:["am",3],b:["am",4]})})}
 s.en(43,57+p.y,p.a,function(){
  /* cola con borla */
  s.n().t([-22,-3,2.6,-29,2+p.tl*.1,2,-31-p.tl*.14,11,1.6]).w("ta",{l:1,d:1.2});s.en(-31-p.tl*.14,11,p.tl,function(){s.n().m(-1,-1,84,11,2.4,-1).m(1,-1,100,10,2.4,1).m(0,-1,92,13,2,0).w("os",{l:1,d:1.4,g:"bo"})});
  pata(s,-10,6,p.l[3],1,0,"l3",p.y);pata(s,20,5,p.l[2],0,0,"l2",p.y);
  /* cuerpo: grupa, panza y pecho */
  s.n().f([-23,-4,-17,-12,-4,-14,12,-13,23,-9,28,2,24,13,10,15,-6,13,-19,12,-25,5]).me([20,14,6,16,-10,13],6,5,3.4,8,1).w("ta",{l:2.2,d:7,dd:0,z:[2.4,6],g:"cu"});
  /* joroba */
  s.n().f([-17,-9,-10,-20,-1,-24,8,-20,15,-9]).w("ta",{l:2,d:4,z:[2,4],g:"cu"});
  pata(s,-14,5,p.l[1],1,1,"cu",p.y);s.r([-22,0,-14,-5,-5,0,-4,9],null,0,{og:"cu",dt:-1});pata(s,18,6,p.l[0],0,1,"cu2",p.y);
  /* manta de greca con flecos */
  var F=p.fl;s.n().f([-14,-13,-6,-22,4,-22,12,-13,14+F*.1,-1,16+F*.4,9,0+F*.5,10.6,-17+F*.5,9,-15+F*.2,-2],[5,7]).w("mo",{l:2.2,d:7,dd:0,g:"mt"});
  for(i=0;i<9;i++){var fx=-15.6+i*3.8+F*.5;s.n().t([fx,9+(i>0&&i<8?1:0),1.2,fx+F*.16,15+(i%2),1]).w(i%2?"or":"rj",{l:.8,d:.8,g:"fl"+i%2})}
  s.r([-17+F*.5,7.4,0+F*.5,9,16+F*.4,7.4],"or",2,{og:"mt",w:2,vz:1});s.r([-16+F*.3,-1,0+F*.3,.4,14.6+F*.2,-1],"or",2,{og:"mt"});
  for(i=0;i<7;i++){var gx=-14+i*4.4+F*.4;s.n().p([gx,6,gx,1.6,gx+3.2,1.6,gx+3.2,4.6,gx+1.6,4.6,gx+1.6,3.4,gx+2.2,3.4,gx+2.2,2.6,gx+1,2.6,gx+1,6]).w("tu",{og:"mt",re:1,t:3})}
  s.b(-5,-11,["..a..","..b..","abcba","..b..","..a.."],{a:["or",3],b:["mg",2],c:["bl",3]},{so:1});s.b(6,-8,[".a.","aba",".a."],{a:["or",3],b:["mg",3]},{so:1});s.b(-12,-7,[".a.","aba",".a."],{a:["or",3],b:["mg",3]},{so:1});
  /* regalos amarrados a la joroba */
  s.en(-1,-21+p.re,p.rt,function(){regalo(s,-8,1,8,12,-3,"rj","or","r1");if(!p.dr)regalo(s,-5,-12+p.re*.6,6.4,9,-7+p.rt,"tu","mg","r3");regalo(s,8,1.4,6.4,10,4,"ve","bl","r2");s.r([-16,2,-2,3,14,2],"pn",1,{w:2,vz:1})});
  /* cinchos y rosca de Reyes colgada */
  s.r([14,-11,18,-1,17,12],"rj",2,{og:"cu",w:2});
  s.en(20,-4,F*1.4,function(){s.r([0,-6,0,0],"or",2,{});s.n().e(0,5,8,7.6).x(cir(0,5,3,2.8),0).w("pn",{l:1.6,d:3,g:"ro"});[[-.12,"rj"],[.1,"ve"],[.32,"bl"],[.55,"rj"],[.76,"ve"]].forEach(function(q,k){var a=q[0];s.n().t([cs(a)*3.6,5+sn(a)*3.4,1.1,cs(a+.03)*7,5+sn(a+.03)*6.6,1.1]).w(q[1],{og:"ro",t:k%2?2:3})});s.d([-5,2,4,9,-2,10],"bl",4,{so:1})});
  /* cuello de cisne con barba de pelo */
  var X=39+p.nx,Y=-34+p.ny-p.y*.4,N=p.sad?[20,-2,9.6,30,2,8.4,37,-3,6.6,X-3,Y+4,5.4]:[20,-1,9.6,31,3,8.4,mz(34,X-4,.62),-9+p.ny*.3,6.8,mz(36,X-4,.9),-21+p.ny*.6,5.6,X-3,Y+3,5];
  s.n().t(N).w("ta",{l:2,d:4.4,z:[2,5],g:"cl"});
  s.n();var q=cur3(N);for(i=6;i<q.length-9;i+=6){var g=m.atan2(q[i+4]-q[i+1],q[i+3]-q[i])/RD+118;s.m(q[i]+m.cos(g*RD)*q[i+2]*.5,q[i+1]+m.sin(g*RD)*q[i+2]*.5,g,q[i+2]*1+1,2.8,1.6)}s.w("os",{l:1.2,d:2,g:"bb"});
  /* pompones y cascabel */
  var J=m.min(q.length-6,rd(q.length/3*.5)*3);[[-.8,"mg"],[-.3,"am"],[.25,"tu"],[.75,"mg"]].forEach(function(z,k){var g=m.atan2(q[J+4]-q[J+1],q[J+3]-q[J]),X1=q[J]-m.sin(g)*q[J+2]*z[0]*1.1,Y1=q[J+1]+m.cos(g)*q[J+2]*z[0]*1.1;s.n().e(X1,Y1,2.5,2.4).w(z[1],{l:1,d:1.2,g:"po"+k})});
  var gJ=m.atan2(q[J+4]-q[J+1],q[J+3]-q[J]),cx=q[J]-m.sin(gJ)*q[J+2]*1.1,cy=q[J+1]+m.cos(gJ)*q[J+2]*1.1;s.n().f([cx-1.6,cy+1,cx+1.8,cy+1,cx+3.6+F*.2,cy+6,cx+F*.2,cy+7.4,cx-3.4+F*.2,cy+6]).w("or",{l:1,d:1.6});s.d([cx+F*.2,cy+5.4,cx+F*.2,cy+6.4],"K",0,{so:1});
  /* cabeza en alto */
  s.en(X,Y,p.ha,function(){
   s.en(2,-7,24+p.o1*.5,function(){s.n().f([-2.6,2,-3.6,-3,0,-7.4,3,-3,2.4,2],[2]).w("t2",{l:1,d:1.4})});
   s.n().f([-9,2,-8.4,-5,-3,-9,4,-8.6,10,-5,17,-4.4,21.6,-1.6,22,4,18,7.4,11,7,5,8,-2,10,-8,8]).me([-1,10,-8,7,-10,0,-7,-6],5,5,2.8,12,1).w("ta",{l:2,d:4,g:"ca"});
   /* belfo claro y partido */
   s.n().f([12,-3,18,-4,23,-1,22.6,5,18,8.4,12,7.6,10.4,2]).w("t2",{og:"ca",t:3,l:0,d:2});
   s.d([19,-1.6,20,-1,20,-2],"ne",0,{so:1});s.r([22,.6,20,2,21,4],"ne",0,{so:1});
   var ch=p.ma;if(p.sad)s.r([10,7.6,14,5,20,5.4],"K",0,{so:1});else if(p.go&&p.f>0){s.n().f([8,3.4,14,5,21,3.4,18,7,12,7.4]).w("K",{t:0,s:0,c:0});s.n().p([10,4,20,4,19,5.6,11,5.6]).w("bl",{on:["K"],t:3})}else s.r([7,2.4,10,4.6+ch*.5,15,4.8+ch,21,4],"K",0,{so:1});
   s.r([8,4,9,7],null,0,{og:"ca",dt:-1});
   /* copete y oreja */
   s.n().m(-3,-7,-120,8,2.6,-2).m(1,-8,-96,8,2.6,1).m(5,-7.6,-60,6,2.2,2).w("os",{l:1.2,d:1.6,g:"cp"});
   s.en(-6,-6,-34+p.o1,function(){s.n().f([-3,2,-4.2,-3,0,-9,3.6,-3.6,2.6,2],[2]).w("ta",{l:1.2,d:1.8});s.n().f([-1,0,-1.6,-3,0,-6.6,1.6,-3,.8,0],[2]).w("mg",{on:["ta"],t:1})});
   /* ojo con pestañota y ceja levantada */
   s.ojo(5.4,-1.6,{w:4,h:4.5,c:"ne",mx:p.mx,my:p.my,p:p.pp,a:p.sad?-.5:-.12,pi:"ta",pt:3,e:p.ey,pu:.6});
   if(p.ey!=="j"){s.r([9,-2.4,11.6,-4.6],"K",0,{});s.r([8.4,-4,10,-6.6],"K",0,{});s.r([9.4,-.8,12.4,-1.6],"K",0,{so:1})}else{s.r([9.6,-2,12,-3.6],"K",0,{so:1})}
   if(p.sad){s.r([1,-7,5,-8,8,-7.4],"os",1,{so:1});s.lag(2,4,p.lt)}else s.r([1,-6.6,5,-8.8,9,-7.2],"os",1,{so:1,w:2,vz:1});
   s.b(-2,3,["aaa.","aaaa"],{a:["mg",3]},{so:1});
   /* jáquima con borlas */
   s.r([11.4,-4.4,12.4,1,11.6,7.4],"rj",2,{og:"ca"});s.r([-5,-1,3,4.4,11.6,3],"rj",2,{og:"ca"});s.n().e(11.8,2.8,1.8,1.8).w("or",{t:3,l:0,d:1});s.n().p([10.6,5,13,5,14+F*.2,12,9.6+F*.2,12]).w("tu",{l:.8,d:1.4,g:"bl2"});s.r([11.8+F*.1,7,11.8+F*.2,11.6],"tu",1,{og:"bl2"});s.n().e(11.8,5,1.7,1.3).w("or",{l:0,d:1,t:3});
   /* corona de lado */
   s.en(-1.4,-10,-12+p.cr,function(){s.n().p([-7,2.4,-8,-6,-4,-2,-1.6,-9.4,1.4,-2.2,5.6,-7,6.4,2.4]).w("or",{l:1.6,d:2.4,g:"kr"});s.n().p([-7.4,.4,6.6,.4,6.8,3.6,-7.4,3.6]).w("or",{l:1,d:1.2,t:3,g:"kb"});s.d([-4,2,0,2,4,2],"mg",2,{so:1});s.d([-5,2,1,2,-3,2],"tu",2,{so:1});[[-8,-6.6],[-1.6,-10],[5.8,-7.6]].forEach(function(q,k){s.n().e(q[0],q[1],1.6,1.6).w(k===1?"rj":"tu",{l:1,d:.8})})})});
 })}
function mini(s,p){var y=rd(p.y/3),i,r=p.run,z=p.sad?1:0,re=rd(p.re/3);function k(v){return[v[0]*.34,v[1]*.36]}
 if(p.dr){var gx=p.dr[0]/3,gy=p.dr[1]/3;s.b2(gx-1,gy,["m.m.",".m..","tmtt","tmtt","tmtt"],{m:["mg",3],t:["tu",2]})}
 s.n().t([7,18+y,.9,4-rd(p.tl/8)*.5,22+y,.8]).w("ta",{l:0,d:0});s.d([4-rd(p.tl/8)*.5,23+y,3-rd(p.tl/8)*.5,24+y,4-rd(p.tl/8)*.5,24+y],"os",2);
 pm(s,12,22+y,k(p.l[3]),"t2","os",2,1.7);pm(s,22,22+y,k(p.l[2]),"t2","os",2,1.5);
 s.n().f([7,18+y,9,15+y,14,14+y,21,15+y,25,18+y,23,23+y,15,24+y,8,23+y]).w("ta",{l:1,d:2.4,g:"cu"});
 pm(s,9,21+y,k(p.l[1]),"ta","os",2,2);pm(s,20,22+y,k(p.l[0]),"ta","os",2,1.7);
 /* manta */
 var F=rd(p.fl/5);s.n().f([10,14+y,12,11+y,16,11+y,19,14+y,19.6+F*.4,21+y,14,21.6+y,9+F*.4,21+y],[4,6]).w("mo",{l:1,d:1.6,g:"mt"});s.n().p([7,18+y,22,18+y,22,19+y,7,19+y]).w("or",{og:"mt",t:2});for(i=0;i<5;i++)s.d([9+i*2.4+F*.5,21+y,9+i*2.4+F*.5,22+y],i%2?"rj":"or",3);s.d([14,15+y],"am",3,{so:1});
 /* regalos */
 s.b2(10,6+y+re,["y..y",".yy.","rryr","rryr","rryr"],{r:["rj",2],y:["or",3]});s.b2(15,7+y+re,["w.w",".w.","vwv","vwv"],{v:["ve",2],w:["bl",3]});if(!p.dr)s.b2(11,2+y+re*2,["m.m",".m.","tmt","tmt"],{t:["tu",2],m:["mg",3]});
 /* cuello y cabeza */
 var X=27+rd(p.nx/3),Y=8+rd((p.ny+p.y*.4)/3);s.n().t(p.sad?[22,18+y,2.8,25,20+y,2.4,X-1,Y+1,1.9]:[22,18+y,3,25,19+y,2.6,26+(X-27)*.6,14+y*.5,2.1,X-1,Y+1,1.8]).w("ta",{l:1,d:1.4,g:"cl"});s.n().m(25,21+y,110,3.4,1.6,0).w("os",{l:0,d:0});
 s.d(p.sad?[23,18+y,24,19+y,24,20+y]:[24,16+y,25,17+y,26,17+y],"mg",3,{so:1});s.b2(p.sad?25:27,p.sad?21+y:17+y,["oo"],{o:["or",3]});
 s.n().f([X-3,Y,X-2,Y-2.6,X+1.6,Y-2.6,X+6,Y-1.4,X+7,Y+1,X+5,Y+2.6,X,Y+3]).w("ta",{l:1,d:1.2,g:"ca"});s.d([X+6,Y-.6],"K",0,{so:1});s.d(p.go&&p.f>1?[X+3,Y+1.4,X+4,Y+1.8,X+5,Y+1.4]:[X+4,Y+1.4,X+5,Y+1.4],"K",0,{so:1});
 s.b2(X,Y-1.4,p.ey==="j"?[".K","K."]:p.sad?["K.","KK"]:p.ey==="c"?["..","KK"]:["KK","wK"],{K:["K",0],w:["bl",3]});s.d([X+2,Y-2],"K",0,{so:1});s.d([X+2.6,Y+.6,X+2.6,Y+1.6],"rj",2,{so:1});
 var cr=rd(p.cr/4);s.b2(X-3+cr*.4,Y-6,["o.o.o","ooooo","oroto"],{o:["or",3],r:["mg",2],t:["tu",3]});s.d(p.sad?[X-3,Y+1,X-4,Y+2]:[X-4,Y-2,X-4,Y-1],"ta",2)}
arte("camellito",pa,pose,gran,mini,{k:.96,ax:52})})();
})(N);
