/* BADBUNCIO · jefe de tres fases. Se dibuja con un cuadro indexado propio: cada pixel guarda su material (rampa de 6 tonos) y su tono.
   Rampa: 0 línea · 1 sombra honda · 2 sombra · 3 base · 4 luz · 5 brillo. Las piezas se arman con curvas sobre un esqueleto, y encima van planos
   de sombra y luz dibujados (no luz de esfera), para que todo se pueda mover volviendo a dibujar. */
(function(){"use strict";
var W=264,H=232,PI=Math.PI,TAU=PI*2,RD=PI/180,sin=Math.sin,cos=Math.cos,rd=Math.round,fl=Math.floor,ab=Math.abs,mx=Math.max,mn=Math.min,hy=Math.hypot,pw=Math.pow;
var TINTA="#0a0716";
/* ================= CURVAS ================= */
/* puntos [x,y] suaves o [x,y,1] esquina → polilínea */
function cur(P,op){var n=P.length,Q=[],i,j;function g(k){return op?P[mx(0,mn(n-1,k))]:P[(k%n+n)%n]}
 function tg(k,L,c){if(g(k)[2]===1)return c;var a=g(k-1),b=g(k+1),dx=b[0]-a[0],dy=b[1]-a[1],l=hy(dx,dy)||1;return[dx/l*L,dy/l*L]}
 for(i=0;i<(op?n-1:n);i++){var a=g(i),b=g(i+1),c=[b[0]-a[0],b[1]-a[1]],L=hy(c[0],c[1]),m=tg(i,L,c),q=tg(i+1,L,c),N=mx(1,Math.ceil(L/1.6));
  for(j=0;j<N;j++){var t=j/N,t2=t*t,t3=t2*t,h0=2*t3-3*t2+1,h1=t3-2*t2+t,h2=3*t2-2*t3,h3=t3-t2;Q.push([h0*a[0]+h1*m[0]+h2*b[0]+h3*q[0],h0*a[1]+h1*m[1]+h2*b[1]+h3*q[1]])}}
 if(op)Q.push([P[n-1][0],P[n-1][1]]);return Q}
/* marco local: origen, ángulo (grados, + = giro horario en pantalla), escala y espejo */
function mar(x,y,a,k,e){var c=cos(a*RD),s=sin(a*RD);k=k||1;e=e||1;function f(u,v){u*=k*e;v*=k;return[x+u*c-v*s,y+u*s+v*c]}
 f.P=function(L){return L.map(function(q){var p=f(q[0],q[1]);if(q[2]!=null)p.push(q[2]);return p})};f.R=function(L){return L.map(function(q){var p=f(q[0],q[1]);p.push(q[2]*k);return p})};f.x=x;f.y=y;f.a=a;f.k=k;f.e=e;return f}
function pol(p,a,l){return[p[0]+sin(a*RD)*l,p[1]+cos(a*RD)*l]}/* a: 0 = abajo, 90 = derecha */
function mez(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
/* ================= MÁSCARAS ================= */
function Ma(x0,y0,x1,y1){x0=fl(x0)-1;y0=fl(y0)-1;this.x=x0;this.y=y0;this.w=mx(1,Math.ceil(x1)+2-x0);this.h=mx(1,Math.ceil(y1)+2-y0);this.d=new Uint8Array(this.w*this.h)}
Ma.prototype.g=function(x,y){x-=this.x;y-=this.y;return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0};
Ma.prototype.cada=function(f){for(var y=0,i=0;y<this.h;y++)for(var x=0;x<this.w;x++,i++)if(this.d[i])f(x+this.x,y+this.y,i)};
Ma.prototype.fil=function(f){var o=new Ma(this.x+1,this.y+1,this.x+this.w-2,this.y+this.h-2),s=this;this.cada(function(x,y,i){if(f(x,y,i)){var X=x-o.x,Y=y-o.y;o.d[Y*o.w+X]=1}});return o};
function caja(P){var a=1e9,b=1e9,c=-1e9,d=-1e9;P.forEach(function(p){a=mn(a,p[0]);b=mn(b,p[1]);c=mx(c,p[0]);d=mx(d,p[1])});return[a,b,c,d]}
/* polígono (regla de vuelta no nula) */
function poli(Q){var b=caja(Q),m=new Ma(b[0],b[1],b[2],b[3]),n=Q.length;
 for(var y=0;y<m.h;y++){var Y=y+m.y+.5,X=[];for(var i=0;i<n;i++){var a=Q[i],c=Q[(i+1)%n];if((a[1]<=Y)!==(c[1]<=Y))X.push([a[0]+(Y-a[1])*(c[0]-a[0])/(c[1]-a[1]),c[1]>a[1]?1:-1])}
  X.sort(function(p,q){return p[0]-q[0]});var z=0;for(i=0;i<X.length-1;i++){z+=X[i][1];if(!z)continue;for(var x=mx(0,Math.ceil(X[i][0]-.5-m.x));x+m.x+.5<=X[i+1][0]&&x<m.w;x++)m.d[y*m.w+x]=1}}return m}
function fig(P){return poli(cur(P))}
function elip(cx,cy,rx,ry,a){var c=cos((a||0)*RD),s=sin((a||0)*RD),R=mx(rx,ry),m=new Ma(cx-R,cy-R,cx+R,cy+R);for(var y=0;y<m.h;y++)for(var x=0;x<m.w;x++){var X=x+m.x+.5-cx,Y=y+m.y+.5-cy,u=(X*c+Y*s)/rx,v=(-X*s+Y*c)/ry;if(u*u+v*v<=1)m.d[y*m.w+x]=1}return m}
/* tubo de ancho variable [x,y,r]; guarda u (a lo largo 0–1) y v (a lo ancho −1 a 1; + = lado derecho del avance) */
function tub(P,recto){var n=P.length,X=[],i,j,g=function(k,o){return P[mx(0,mn(n-1,k))][o]};
 for(i=0;i<n-1;i++){var L=hy(g(i+1,0)-g(i,0),g(i+1,1)-g(i,1)),N=recto?1:mx(2,Math.ceil(L/3));for(j=0;j<N+(i===n-2?1:0);j++){var t=j/N,q=[0,1,2].map(function(o){if(recto||o===2){var s=t;return g(i,o)+(g(i+1,o)-g(i,o))*s}var a=g(i-1,o),b=g(i,o),c=g(i+1,o),d=g(i+2,o);return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)});X.push(q)}}
 var bx=[1e9,1e9,-1e9,-1e9];X.forEach(function(p){bx[0]=mn(bx[0],p[0]-p[2]);bx[1]=mn(bx[1],p[1]-p[2]);bx[2]=mx(bx[2],p[0]+p[2]);bx[3]=mx(bx[3],p[1]+p[2])});
 var m=new Ma(bx[0],bx[1],bx[2],bx[3]),D=new Float32Array(m.w*m.h).fill(9),U=m.u=new Float32Array(m.w*m.h),V=m.v=new Float32Array(m.w*m.h);
 for(i=0;i<X.length-1;i++){var a=X[i],b=X[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1e-6,l=Math.sqrt(l2),R=mx(a[2],b[2]);
  for(var y=mx(0,fl(mn(a[1],b[1])-R)-m.y);y<=mn(m.h-1,Math.ceil(mx(a[1],b[1])+R)-m.y);y++)for(var x=mx(0,fl(mn(a[0],b[0])-R)-m.x);x<=mn(m.w-1,Math.ceil(mx(a[0],b[0])+R)-m.x);x++){var px=x+m.x+.5-a[0],py=y+m.y+.5-a[1],t=(px*dx+py*dy)/l2;t=t<0?0:t>1?1:t;var ex=px-dx*t,ey=py-dy*t,r=a[2]+(b[2]-a[2])*t,d=(ex*ex+ey*ey)/(r*r+1e-6),k=y*m.w+x;if(d<=1&&d<D[k]){D[k]=d;m.d[k]=1;U[k]=(i+t)/(X.length-1);V[k]=(dx*ey-dy*ex)/l/r}}}
 m.eje=X;return m}
function une(){var A=[].slice.call(arguments),x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;A.forEach(function(a){x0=mn(x0,a.x);y0=mn(y0,a.y);x1=mx(x1,a.x+a.w-1);y1=mx(y1,a.y+a.h-1)});var m=new Ma(x0+1,y0+1,x1-1,y1-1);A.forEach(function(a){a.cada(function(x,y){m.d[(y-m.y)*m.w+x-m.x]=1})});return m}
function inter(a,b){return a.fil(function(x,y){return b.g(x,y)})}
function menos(a,b){return a.fil(function(x,y){return!b.g(x,y)})}
/* orilla del lado (dx,dy): lo que se sale si la forma se corre hacia allá */
function ori(m,dx,dy){return m.fil(function(x,y){return!m.g(x+dx,y+dy)})}
function crece(m){var o=new Ma(m.x,m.y,m.x+m.w,m.y+m.h);m.cada(function(x,y){[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var X=x+d[0]-o.x,Y=y+d[1]-o.y;if(X>=0&&Y>=0&&X<o.w&&Y<o.h)o.d[Y*o.w+X]=1})});return o}
/* ================= CUADRO INDEXADO ================= */
function Cu(pal){this.sd=new Uint8Array(W*H);this.lado=0;this.r=new Uint8Array(W*H);this.t=new Uint8Array(W*H);this.f=new Uint8Array(W*H);this.pal=pal;this.id={};this.li=[null];var s=this;Object.keys(pal).forEach(function(k){s.id[k]=s.li.length;s.li.push(pal[k].split(" "))});this.baja=0;this.efe=0}
var C=Cu.prototype;
C.px=function(x,y,r,t,en){if(x<0||y<0||x>=W||y>=H)return;if(en&&!(en.g?en.g(x,y):en(x,y)))return;var i=y*W+x;t-=this.baja;this.r[i]=this.id[r];this.t[i]=t<0?0:t>5?5:t;this.f[i]=this.efe;this.sd[i]=this.lado};
C.hay=function(x,y){return x>=0&&y>=0&&x<W&&y<H&&this.r[y*W+x]};
C.p=function(m,r,t,en){var s=this;m.cada(function(x,y){s.px(x,y,r,t,en)});return this};
/* oscurece o aclara lo ya pintado, n tonos */
C.tn=function(m,n,en){m.cada(function(x,y){if(x<0||y<0||x>=W||y>=H)return;if(en&&!(en.g?en.g(x,y):en(x,y)))return;var i=y*W+x;if(this.r[i]&&this.t[i])this.t[i]=mx(1,mn(5,this.t[i]+n))}.bind(this));return this};
/* pieza: sombra arrojada sobre lo de abajo + línea alrededor + base + orilla de sombra + orilla de luz */
C.pz=function(m,r,t,o){o=o||{};var s=this,e=o.som===0?null:o.som||[2,3];if(e&&!this.efe)m.cada(function(x,y){var X=x+e[0],Y=y+e[1];if(m.g(X,Y)||X<0||Y<0||X>=W||Y>=H)return;var i=Y*W+X;if(s.r[i]&&s.t[i]>1&&!s.f[i]&&!s._s[i]){s.t[i]--;s._s[i]=1}});if(s._s)s._s.fill(0);
 if(o.li!==0){var q=o.li||[r,0],z=crece(m);z.cada(function(x,y){if(!m.g(x,y)&&s.hay(x,y))s.px(x,y,q[0],q[1])})}
 this.p(m,r,t);if(o.so)this.p(ori(m,o.so[0],o.so[1]),r,o.so[2]==null?t-1:o.so[2]);if(o.lu)this.p(ori(m,o.lu[0],o.lu[1]),r,o.lu[2]==null?t+1:o.lu[2]);return this};
/* línea limpia de un pixel: sin codos dobles */
C.ln=function(P,r,t,en,recta){var Q=recta?P:cur(P,1),L=[],s=this,i;function pon(x,y){var u=L[L.length-1];if(!u||u[0]!==x||u[1]!==y)L.push([x,y])}
 for(i=0;i<Q.length-1;i++){var a=Q[i],b=Q[i+1],n=mx(1,Math.ceil(mx(ab(b[0]-a[0]),ab(b[1]-a[1]))*2));for(var j=0;j<=n;j++)pon(fl(a[0]+(b[0]-a[0])*j/n),fl(a[1]+(b[1]-a[1])*j/n))}
 for(i=1;i<L.length-1;i++)if(ab(L[i-1][0]-L[i+1][0])===1&&ab(L[i-1][1]-L[i+1][1])===1){L.splice(i,1)}
 L.forEach(function(p){s.px(p[0],p[1],r,t,en)});return this};
/* sello a mano: letra → [rampa,tono]; e=-1 lo voltea */
C.se=function(x,y,F,K,e){x=rd(x);y=rd(y);for(var j=0;j<F.length;j++)for(var i=0;i<F[j].length;i++){var k=K[F[j][i]];if(k)this.px(e===-1?x-i:x+i,y+j,k[0],k[1])}return this};
/* contraluz de neón por tramos: cajas [x0,y0,x1,y1] */
C.neon=function(r,t,Z,dx,dy){var s=this,L=[];dx=dx==null?1:dx;dy=dy||0;Z.forEach(function(z){for(var y=mx(0,z[1]);y<mn(H,z[3]);y++)for(var x=mx(0,z[0]);x<mn(W,z[2]);x++)if(s.hay(x,y)&&!s.f[y*W+x]&&!s.hay(x+dx,y+dy))L.push([x,y])});L.forEach(function(p){s.px(p[0],p[1],r,t)});return this};
C._s=new Uint8Array(W*H);
C.lienzo=function(o){o=o||{};var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d"),I=g.createImageData(W,H),D=I.data,s=this,q=hx(TINTA);function hx(h){return[parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
 var Q=this.li.map(function(l){return l&&l.map(hx)});
 for(var y=0,i=0;y<H;y++)for(var x=0;x<W;x++,i++){var k=null;if(this.r[i])k=Q[this.r[i]][this.t[i]];else{var v=[[1,0],[-1,0],[0,1],[0,-1]];for(var j=0;j<4;j++)if(s.hay(x+v[j][0],y+v[j][1])&&!s.f[(y+v[j][1])*W+x+v[j][0]]){k=q;break}}if(k){D[i*4]=k[0];D[i*4+1]=k[1];D[i*4+2]=k[2];D[i*4+3]=255}}
 g.putImageData(I,0,0);return c};
/* extremidad con perfil: J=articulaciones, L=[hueso,t,ancho al frente,ancho atrás] → contorno. frente = derecha si la pata baja */
function perfil(J,L){var A=[],B=[];L.forEach(function(q){var i=q[0],a=J[i],b=J[i+1],d=[b[0]-a[0],b[1]-a[1]],l=hy(d[0],d[1])||1;d=[d[0]/l,d[1]/l];if(q[1]>.93&&J[i+2]){var e=[J[i+2][0]-b[0],J[i+2][1]-b[1]],z=hy(e[0],e[1])||1;d=[d[0]+e[0]/z,d[1]+e[1]/z];l=hy(d[0],d[1])||1;d=[d[0]/l,d[1]/l]}var p=mez(a,b,q[1]);A.push([p[0]+d[1]*q[2],p[1]-d[0]*q[2]]);B.unshift([p[0]-d[1]*q[3],p[1]+d[0]*q[3]])});return A.concat(B)}
/* ================= PALETAS ================= */
var MAT={
 ye:"#1d0c24 #431a3c #742d49 #a64546 #d9774d #f8b873",/* alazán vino de La Potra */
 cr:"#33234a #6a5688 #a893b8 #e3d0d2 #fbeedd #fffdf2",/* crema: marco, crines, calzas */
 ja:"#2c1547 #56297a #8a4cb0 #bd7add #e4adf0 #fbdcf6",/* jacaranda */
 ro:"#431238 #862656 #c94677 #f17c9b #ffb0bb #ffe2dc",/* rosa */
 sa:"#0a0f26 #14223f #1f3b60 #2f5f82 #529ab0 #9ad8d2",/* saco marino */
 pi:"#3a1930 #7c3e45 #aa654e #d29460 #efbd85 #ffe0b0",/* piel */
 pe:"#0a0714 #131025 #1f1b38 #302c56 #575a9a #9db4e6",/* pelo negro */
 me:"#15142b #333658 #5b6488 #93a2bd #cfdde6 #ffffff",/* metal */
 am:"#4a1f1e #9a4a1e #e08a1e #ffc52e #ffe97a #fffbd6",/* amarillo */
 h2:"#0a1440 #123a9a #1c74e0 #2fbdf5 #8cf2ff #f2ffff",/* hidrógeno */
 at:"#3a1d45 #6b2f5c #a8476a #e0736b #f7a66a #ffd98f",/* atardecer */
 ma:"#24112e #42203f #63304a #86465a #ad6a5c #d99a70",/* madera del establo */
 cn:"#4b1f3b #8a3f52 #c9775c #f0b06f #ffdc97 #fff6cf"/* crin del disfraz */
};
/* ================= LA POTRA 07 ================= */
/* contornos: [hueso,t,ancho al frente,ancho atrás] */
var PF=[[0,0,14,12],[0,.22,12.5,12],[0,.55,9,9],[0,.88,6.5,6.5],[1,0,7.5,6.5],[1,.2,6,5.5],[1,.6,5,5.5],[1,1,6,7]],
 PT=[[0,0,16,20],[0,.45,20,19],[0,.95,15,14],[1,.3,11,12],[1,.72,6.5,7.5],[1,.97,6.5,10],[2,.2,6.5,6.5],[2,.55,5.5,5.5],[2,1,6.5,7]];
var ES=1,EL=1,ET=1,CZ=1;/* escala de las patas, largo extra y tamaño de la calza */
function pE(J,L){return perfil(J,L.map(function(q){return[q[0],q[1],q[2]*ES,q[3]*ES]}))}
function resorte(G,c,d){var n=mx(2,rd(hy(d[0]-c[0],d[1]-c[1])/4.6)),dx=d[0]-c[0],dy=d[1]-c[1],l=hy(dx,dy)||1,nx=-dy/l,ny=dx/l;G.pz(tub([[c[0],c[1],2.6],[d[0],d[1],2.6]],1),"me",1,{som:0});
 for(var i=0;i<n;i++){var p=mez(c,d,(i+.7)/n),r=6.8*ES;G.pz(tub([[p[0]-nx*r,p[1]-ny*r-1.4,1.7],[p[0],p[1]+.7,1.9],[p[0]+nx*r,p[1]+ny*r+1.4,1.7]]),"me",3,{som:0,lu:[-1,-1,5]})}}
function casco(G,k){var h=fig(k.P([[-7,-4,1],[6,-4,1],[11,9,1],[-9,9,1]]));G.pz(h,"pe",3,{so:[3,1,2]});G.p(inter(fig(k.P([[0,-4,1],[4,-4,1],[8,6,1],[3,6,1]])),h),"pe",4);
 G.p(inter(fig(k.P([[-14,5.6,1],[14,5.6,1],[14,12,1],[-14,12,1]])),h),"h2",4);G.p(inter(fig(k.P([[-14,7.6,1],[14,7.6,1],[14,12,1],[-14,12,1]])),h),"h2",3)}
function calza(G,q,L){var M=[[-3,-L*.78,4,-12,-3,3.2],[3,-L*.74,4,10,-3,3],[-4,-L*.62,4.6,-11,1,3.2],[4,-L*.58,4,8,1,3],[-1,-L*.7,5,-5,4,3.4],[2,-L*.64,4.4,2,3.6,3]];
 M.forEach(function(p,i){var t=tub(q.R([[p[0]*.6,p[1],p[2]*.6],[p[0]*.7+p[3]*.3,p[1]*.35+p[4]*.2,p[2]],[p[3]*.75,p[4]*.6,p[5]],[p[3],p[4],.5]]));G.pz(t,"cr",i<2?2:3,{som:0,li:["cr",1]});G.p(t.fil(function(x,y,k){return t.v[k]>.15&&i>1}),"cr",2);G.p(t.fil(function(x,y,k){return t.v[k]<-.4&&t.u[k]>.1&&t.u[k]<.75}),"cr",i<2?3:4)})}
/* o: arranque · A: ángulos de cada hueso + resorte + casco (0 abajo, 90 al frente) */
/* destino del casco → ángulos. T=[x,y,ángulo de la caña o del resorte…]: mano [x,y,resorte,casco] · pata [x,y,caña,resorte,casco] */
function anda(o,T,tr,rs){var K=ES*(tr?ET:EL),g=function(a,b){return Math.atan2(b[0]-a[0],b[1]-a[1])/RD},ar=T[tr?3:2],c=pol([T[0],T[1]],ar+180,rs*ES),k,b;if(!tr){k=dobla(o,c,34*K,25*K,-1);return[g(o,k),g(k,c),ar,T[3]]}b=pol(c,T[2]+180,27*K);k=dobla(o,b,32*K,34*K,-1);return[g(o,k),g(k,b),T[2],ar,T[4]]}
function pata(G,o,A,tr,rs,lejos,fun,cz,ik){if(ik)A=anda(o,ik,tr,rs);var L=(tr?[32,34,27]:[34,25]).map(function(l){return l*ES*(tr?ET:EL)});rs*=ES;G.baja=lejos?1:0;var J=[o],i;for(i=0;i<L.length;i++)J.push(pol(J[i],A[i],L[i]));var n=L.length,c=J[n],d=pol(c,A[n],rs);
 /* el piso manda: si el casco se pasa, la pata se dobla para apoyar */
 var ps=(G.piso||225)-(lejos?3:0)-9.5*ES-ab(sin(A[n+1]*RD))*9*ES;if(d[1]>ps){A=anda(o,tr?[d[0],ps,A[2],A[3],A[4]]:[d[0],ps,A[2],A[3]],tr,rs/ES);J=[o];for(i=0;i<L.length;i++)J.push(pol(J[i],A[i],L[i]));c=J[n];d=pol(c,A[n],rs)}
 var m=fig(pE(J,tr?PT:PF)),k=mar(d[0],d[1],-A[n+1],ES);
 var an=fun&&crece(m);
 G.pz(m,"ye",3,{som:lejos?[2,3]:0});
 var S=tr?[[0,.55,-4,22],[0,1,-2,16],[1,.3,-1,14],[1,.7,-1,9],[1,.97,1,11],[2,.3,-1,8],[2,1,-1,8]]:[[0,.1,-3,13],[0,.4,-1,12],[0,.8,-1.5,8],[1,0,-2,8],[1,.3,-.5,7],[1,1,-1,8]];
 G.p(inter(fig(pE(J,S)),m),"ye",2);
 G.p(inter(fig(pE(J,tr?[[0,.95,14,-8],[1,.3,10,-5],[1,.8,5.5,-2]]:[[0,.15,11,-5],[0,.45,9,-5],[0,.8,5.5,-2.5]])),m),"ye",4);
 var a=J[n-2],b=J[n-1];
 if(!tr){G.ln([mez(a,b,.16),mar(mez(a,b,.5)[0],mez(a,b,.5)[1],-A[0])(-1.5,0),mez(a,b,.84)],"ye",1,m);G.p(inter(elip(b[0]+1.5,b[1],3.4,3.4),m),"ye",4)}
 else{var g=mar(a[0],a[1],-A[1],ES);G.ln([g(4,8),g(-1,16),g(0,26),g(-3,31)],"ye",1,m);G.p(inter(elip(b[0]+1.5,b[1],3,3.6),m),"ye",4)}
 if(fun)fun(m,an,J);
 resorte(G,c,d);casco(G,k);if(cz!==0)calza(G,mar(c[0],c[1],-A[n-1],ES*CZ),L[n-1]/ES);G.baja=0;return{casco:d,m:m,J:J}}
/* lenguas de fuego: [x,y,ángulo(0 der, 90 abajo),largo,ancho,vaivén,fase]; capas de fuera a dentro. La punta engancha y se afila */
function lengua(q,kl,kw){var a=q[2]*RD,c=cos(a),s=sin(a),P=[],n=8;for(var i=0;i<=n;i++){var t=i/n,l=q[3]*kl*t,o=sin(t*4.6+q[6])*q[5]*pw(t,1.3)*1.5,w=q[4]*kw*(t<.3?.8+t*.7:pw((1-t)/.7,1.15));P.push([q[0]+c*l-s*o,q[1]+s*l+c*o,mx(.35,w)])}return tub(P.map(dentro))}
function fuego(G,L,r,T,o){o=o||{};T=T||[1,2,3,4];var K=[[1,1],[.88,.7],[.68,.44],[.46,.24]];T.forEach(function(t,i){L.forEach(function(q){var m=lengua(q,K[i][0],K[i][1]);if(i===0&&o.li)G.pz(m,r,t,{som:0,li:o.li});else G.p(m,r,t)})});return G}
/* chispa suelta: hojita de fuego */
function brasa(G,x,y,a,l,r){var q=mar(x,y,a);G.pz(fig(q.P([[-l,0,1],[-l*.2,-l*.42],[l*.5,-l*.3],[l*.7,l*.1],[l*.1,l*.45]])),r||"h2",3,{som:0,li:[r||"h2",1]});G.p(fig(q.P([[-l*.3,0],[l*.2,-l*.2],[l*.45,.0],[l*.1,l*.22]])),r||"h2",5)}
/* listón: tubo plano con dobleces de luz a lo largo */
function liston(G,P,r,o){o=o||{};var m=tub(P);G.pz(m,r,3,{som:o.som||0});var k=o.k||3,f=o.f||0;m.cada(function(x,y,i){var z=sin(m.u[i]*k*TAU+f+m.v[i]*.7);G.px(x,y,r,z>.55?4:z<-.45?2:3)});return m}
function yegua(G,p){
 var k=p.k||1,B=mar(p.x,p.y,p.a,k),R={B:B,k:k};ES=k;EL=p.pl||1;ET=p.plt||EL;CZ=p.cp||1;
 var S=B(47,16),SF=B(57,12),HK=B(-46,-12),HF=B(-38,-10);
 var ik=p.ip||[],iv=p.iv||[];if(p.dos)G.lado=1;R.pd2=pata(G,SF,p.pa[1],0,p.rs[1],1,null,p.cz,iv[1]);if(p.dos)G.lado=2;R.pt2=pata(G,HF,p.pa[3],1,p.rs[3],1,null,p.cz2,ik[1]);
 if(p.cola)p.cola(G,B(-66,-22));if(p.dos)G.lado=1;

 var N0=B(50,-14),nl=(p.nl||1)*k,N1=[N0[0]+cos(p.c1*RD)*32*nl,N0[1]+sin(p.c1*RD)*32*nl],N2=[N1[0]+cos(p.c2*RD)*24*nl,N1[1]+sin(p.c2*RD)*24*nl],n0=B(36,-2);R.N=[N0,N1,N2];if(p.atras)p.atras(G,R);
 var w3=B(41,-42),cu=p.cent?tub([[n0[0],n0[1],24*k],[B(45,-18)[0],B(45,-18)[1],23*k],[w3[0],w3[1],17*k]]):tub([[n0[0],n0[1],24*k],[N0[0],N0[1],25*k],[N1[0],N1[1],18*k],[N2[0],N2[1],12*k]]);R.w=w3;
 var tr=fig(B.P([[33,-35],[18,-29],[-6,-26],[-28,-31],[-46,-35],[-60,-29],[-69,-14],[-66,4],[-54,16],[-36,16],[-12,22],[16,29],[40,28],[60,20],[72,4],[68,-16]])),cp=une(tr,cu);R.cp=cp;
 if(p.dos){G.lado=0;G.pz(cp,"ye",3);cu.cada(function(x,y,i){if(cu.u[i]>.34&&G.hay(x,y))G.sd[y*W+x]=1})}else G.pz(cp,"ye",3);
 /* sombras grandes del tronco */
 G.p(inter(fig(B.P([[-60,6],[-40,4],[-20,8],[0,13],[22,18],[36,12],[52,14],[66,10],[80,20],[40,44],[-60,40]])),cp),"ye",2);
 G.p(inter(fig(B.P([[-44,10],[-24,14],[-4,20],[20,25],[34,22],[44,30],[0,44],[-50,30]])),cp),"ye",1);
 /* luz del lomo y del anca */
 G.p(inter(fig(B.P([[-66,-18],[-58,-32],[-44,-40],[-26,-36],[-4,-31],[18,-33],[18,-26],[-6,-21],[-26,-24],[-42,-26],[-54,-20],[-62,-8]])),cp),"ye",4);
 /* cuello: sombra de la garganta y luz del crestón */
 var CU=[];G.p(cu.fil(function(x,y,i){return cu.v[i]>.42-.3*cu.u[i]&&cu.u[i]>.3}),"ye",2);
 G.p(cu.fil(function(x,y,i){return cu.v[i]<-.55&&cu.u[i]>.28}),"ye",4);
 var hf=function(m,an,J){/* borra la línea del muslo por arriba para que nazca del anca */G.p(inter(fig(B.P([[-72,-36],[-20,-40],[-22,-6],[-40,-12],[-56,0],[-70,4]])),cp),"ye",3);
  G.p(inter(fig(B.P([[-66,-18],[-58,-32],[-44,-40],[-26,-36],[-20,-28],[-34,-26],[-46,-22],[-56,-10],[-60,4],[-66,2]])),cp),"ye",4);G.p(inter(fig(B.P([[-58,-28],[-46,-33],[-36,-32],[-46,-28],[-54,-22]])),cp),"ye",5);
  G.ln([B(-22,-14),B(-20,-2),B(-22,10)],"ye",1,cp)};
 if(p.dos)G.lado=2;R.pt=pata(G,HK,p.pa[2],1,p.rs[2],0,hf,p.cz2,ik[0]);
 if(p.dos)G.lado=1;R.pd=pata(G,S,p.pa[0],0,p.rs[0],0,function(m,an){G.p(inter(inter(an,cp),fig(B.P([[24,-14],[76,-18],[74,14],[60,19],[46,20],[26,16]]))),"ye",3)},p.cz,iv[0]);
 if(p.dos)G.lado=0;/* hombro y pecho */
 G.p(inter(fig(B.P([[34,-30],[44,-26],[56,-6],[58,6],[48,12],[38,2],[32,-14]])),cp),"ye",4);G.p(inter(fig(B.P([[36,-26],[42,-22],[50,-8],[46,-6],[38,-16]])),cp),"ye",5);
 G.ln([B(30,-26),B(27,-10),B(30,4),B(36,14)],"ye",1,cp);G.ln([B(50,-22),B(60,-8),B(62,4),B(56,14)],"ye",2,cp);
 R.todo=une(R.cp,R.pt.m);if(p.medio)p.medio(G,R);if(p.cent)return R;var HD=mar(N2[0],N2[1],p.ca,p.kh);if(p.dos)G.lado=1;R.h=cabeza7(G,HD,p);G.lado=0;return R;
}
function cabeza7(G,h,p){var e,i,z,bo=p.bo||0;
 oreja(G,h,-1,-6,p.or-12,18,1);
 var q=h(8,18),j=mar(q[0],q[1],h.a+bo,h.k);
 /* boca por dentro, quijada, dientes y lengua */
 if(bo>4)G.pz(poli([h(26,16),h(56,13),j(47,-2),j(16,-2)]),"ro",0,{som:0});
 var J=fig(j.P([[-4,-4],[14,-5],[28,-3],[40,-3],[47,-3],[50.5,1],[49,6],[44,9.6],[36,7.6],[24,9.6],[10,14],[-4,13]]));G.pz(J,"ye",3);
 G.p(inter(fig(j.P([[-6,4],[12,6],[26,3],[36,4],[44,6],[52,4],[48,14],[20,16],[-6,18]])),J),"ye",2);G.p(inter(fig(j.P([[36,-3],[46,-3],[50,1],[42,2]])),J),"ye",4);
 if(bo>4){G.pz(fig(j.P([[18,-3],[28,-7],[38,-9],[43,-7],[40,-3]])),"ro",3,{som:0,lu:[-1,-1,4]});dientes(G,j,36,48,-8,-3)}
 var m=fig(h.P([[-10,3],[-2,-5],[8,-8],[17,-7],[28,-2],[40,0],[49,-1.4],[57,2],[61,8],[58.6,14],[48,13],[37,15],[30,20],[24,27],[14,30],[4,28],[-6,20],[-11,11]]));
 if(bo>4)dientes(G,h,46,58,11,17.6);
 G.pz(m,"ye",3);
 /* planos: quijada en sombra, carrillo con luz, hueso de la cara */
 G.p(inter(fig(h.P([[26,10],[40,8],[50,9],[62,11],[56,18],[36,18],[28,28],[12,34],[-6,24],[2,24],[14,25],[22,20]])),m),"ye",2);
 G.p(inter(fig(h.P([[0,8],[8,14],[16,15],[20,18],[14,23],[4,22],[-4,15]])),m),"ye",4);G.p(inter(fig(h.P([[1,11],[8,16],[12,17],[9,20],[2,17]])),m),"ye",5);
 G.p(inter(fig(h.P([[22,4],[34,5],[46,4],[44,7],[32,8],[22,8]])),m),"ye",4);
 G.ln(h.P([[20,12],[30,9],[42,8]]),"ye",1,m);G.ln(h.P([[31,20],[29,16],[31,12]]),"ye",1,m);G.ln(h.P([[17,28],[22,20],[20,14]]),"ye",1,m);
 /* lista blanca en rayo */
 var bl=inter(fig(h.P([[-6,-6,1],[8,-9,1],[18,-8,1],[29,-3],[42,-1],[52,-3],[62,2],[62,8],[52,5],[44,5,1],[40,2,1],[32,6,1],[27,1,1],[18,4,1],[12,-2,1],[2,1,1]])),m);G.p(bl,"cr",4);G.p(ori(bl,-1,1),"cr",3);G.p(ori(bl,0,1),"cr",2);
 /* nariz y belfo */
 G.p(inter(fig(h.P([[50,5],[57,4],[63,9],[59,16],[50,14],[47,10]])),m),"ro",2);G.p(inter(fig(h.P([[54,4],[60,6],[61,10],[57,9]])),m),"ro",3);
 z=h(54,8);G.p(elip(z[0],z[1],3.8,2.8,h.a+35),"ro",0);G.ln(h.P([[50,10],[52,12.6],[57,12]]),"ro",1,m);
 /* cabezada: cuero, argolla y rosetón */
 var T=function(P,w){var t=inter(tub(h.R(P.map(function(k){return[k[0],k[1],w||1.9]}))),m);G.pz(t,"pe",3,{som:[1,2],li:["pe",0]});G.p(ori(t,-1,-1),"pe",4)};
 T([[33,-6],[34,6],[35,18]]);T([[0,-8],[4,4],[14,24]].slice(0,2).concat([[5,8]]));T([[4,6],[18,14],[35,14]],1.6);
 z=h(36,14);G.pz(elip(z[0],z[1],3.6,3.6),"am",3,{som:0,lu:[-1,-1,5]});G.p(elip(z[0],z[1],1.6,1.6),"am",0);
 e=h(14.5,5.4);ojo7(G,e[0],e[1],h.a,p);
 oreja(G,h,-4,1,p.or,20,0);
 z=h(3,7);roseton(G,z[0],z[1],5.4,p.gr||0);
 return h}
function dientes(G,h,u0,u1,v0,v1){var m=poli(h.P([[u0,v0],[u1-1,v0+.6],[u1,(v0+v1)/2],[u1-.6,v1],[u0,v1]]));G.pz(m,"cr",5,{som:0,li:["ro",0]});for(var u=u0+2.6;u<u1-1;u+=2.8)G.ln([h(u,v0),h(u+.2,v1)],"cr",2,m,1);G.p(ori(m,0,-1),"cr",3)}
/* rosetón: rehilete chico de listón */
function roseton(G,x,y,r,g){for(var i=0;i<5;i++){var a=(i*72+g)*RD,b=a+.9;G.pz(poli([[x,y],[x+cos(a)*r*1.25,y+sin(a)*r*1.25],[x+cos(b)*r,y+sin(b)*r]]),i%2?"ja":"cr",i%2?3:4,{som:0,li:["ja",0]})}G.pz(elip(x,y,1.9,1.9),"am",4,{som:0})}
function oreja(G,h,u,v,a,L,l){var b=h(u,v),q=mar(b[0],b[1],h.a+180+a);G.baja=l;var m=fig(q.P([[-3,-5],[L*.35,-7],[L*.75,-4],[L,0,1],[L*.7,4],[L*.3,5],[-3,4]]));G.pz(m,"ye",3,{so:[1,2,2]});G.p(inter(fig(q.P([[2,-2],[L*.4,-4],[L*.85,-1],[L*.5,2],[3,2]])),m),"ro",1);G.p(inter(fig(q.P([[4,0],[L*.4,-2],[L*.7,0],[L*.4,2]])),m),"ro",2);G.baja=0}
var O7=[["..aaaaaa...",".aabbbbaaa.","aabcccbbbaa","aefhggecba.",".befpgffba.","..bfgffeb..","...bbbbb...","....dd....."],
 ["...........","...dddd....","..ddddddd..",".dddddddda.","aaddddddaa.",".aaaaaaaab.","..b.b..b...","....dd....."],
 [".aaaaaaa...","aaeeeeeaaa.","aeeffeeeeaa","eefhggfeeb.","befpgffeeb.",".befgffeb..","..beeeeb...","...bbbb...."],
 ["...aaaaa...","..aaaaaaa..",".abbbbbbbaa","aeffhgfecb.",".befpgfeba.","..bfgffeb..","...bbbbb...","....dd....."]];
function ojo7(G,x,y,a,p){G.se(x-6,y-5,O7[p.oj7||0],{a:["ye",0],b:["pe",0],c:["am",1],d:["ye",4],e:["cr",3],f:["am",3],g:["am",2],h:["cr",5],p:["pe",0]})}
/* ================= COSAS ================= */
/* viga: tramo recto con corte propio. fn(l,v) → [rampa,tono]; l a lo largo en px, v a lo ancho −1..1 */
function viga(G,a,b,w,fn,o){o=o||{};var dx=b[0]-a[0],dy=b[1]-a[1],l=hy(dx,dy)||1,nx=-dy/l,ny=dx/l,q=o.punta||[],P=[[a[0]-nx*w,a[1]-ny*w]].concat(q.map(function(k){return[b[0]+dx/l*k[0]+nx*w*k[1],b[1]+dy/l*k[0]+ny*w*k[1]]}).length?q.map(function(k){return[b[0]+dx/l*k[0]+nx*w*k[1],b[1]+dy/l*k[0]+ny*w*k[1]]}):[[b[0]-nx*w,b[1]-ny*w],[b[0]+nx*w,b[1]+ny*w]]).concat([[a[0]+nx*w,a[1]+ny*w]]),m=poli(P);
 G.pz(m,o.r||"cr",3,{som:o.som,li:o.li});m.cada(function(x,y){var X=x+.5-a[0],Y=y+.5-a[1],u=(X*dx+Y*dy)/l,v=(X*nx+Y*ny)/w,k=fn(u,v);if(k)G.px(x,y,k[0],k[1])});return m}
/* corte de la moldura de la ventana: filo claro, canal rosa y labio */
function corteMarco(u,v){return v<-.72?["cr",5]:v<-.3?["cr",4]:v<-.12?["cr",2]:v<.3?["ro",v<0?2:3]:v<.44?["cr",2]:v<.8?["cr",3]:["cr",2]}
function foco(G,x,y,r,on){G.pz(elip(x,y,r,r),"am",on?4:2,{som:0,li:["am",0]});G.p(elip(x-.6,y-.6,r*.5,r*.5),"am",on?5:3)}
/* pala de aerogenerador en su plano: k aplasta lo ancho (perspectiva) */
function pala(G,c,a,L,w,k,g,o){o=o||{};var R=function(l,v){var A=a*RD,x=cos(A)*l-sin(A)*v,y=sin(A)*l+cos(A)*v,gg=(g||0)*RD;x*=k;return[c[0]+x*cos(gg)-y*sin(gg),c[1]+x*sin(gg)+y*cos(gg)]},Q=[[0,-.3],[.1,-.34],[.24,-1],[.5,-.72],[.8,-.4],[1,-.1],[1,.14],[.7,.24],[.3,.34],[.1,.34],[0,.3]],m=fig(Q.map(function(q){return R(q[0]*L,q[1]*w)})),r=o.r||"me";
 G.pz(m,r,o.t||4,{som:o.som,li:o.li});var lz=sin((a-20)*RD)>0;G.p(inter(fig([[0,.02],[.24,-.16],[.6,-.1],[1,.06],[1,.4],[.3,.6],[0,.5]].map(function(q){return R(q[0]*L,q[1]*w)})),m),r,(o.t||4)-1);
 G.p(inter(fig([[.12,-.4],[.24,-1.1],[.5,-.8],[.78,-.44],[.5,-.5],[.24,-.7]].map(function(q){return R(q[0]*L,q[1]*w)})),m),r,5);
 if(o.pu)[[.76,.84],[.92,1.05]].forEach(function(z){G.p(inter(poli([[z[0],-1.4],[z[1],-1.4],[z[1],1.4],[z[0],1.4]].map(function(q){return R(q[0]*L,q[1]*w)})),m),o.pu,3)});return m}
/* número 8 de tablero: simétrico, para que se lea igual cuando el jefe se voltea. Trazo grueso en el plano de la tela */
function ocho(G,fr,k,r,to,en){var P=function(L){return poli(L.map(function(q){return fr(q[0]*k,q[1]*k)}))},m=P([[-2.6,-5],[2.6,-5],[3.5,-4],[3.5,-1],[2.7,0],[3.8,1],[3.8,4.6],[2.8,5.6],[-2.8,5.6],[-3.8,4.6],[-3.8,1],[-2.7,0],[-3.5,-1],[-3.5,-4]]);m=menos(menos(m,P([[-1.3,-3.2],[1.3,-3.2],[1.3,-1],[-1.3,-1]])),P([[-1.5,1.1],[1.5,1.1],[1.5,3.8],[-1.5,3.8]]));G.p(m,r,to,en)}
/*@MOV*/
/* ================= MOVIMIENTO =================
   Cada fase es un juego de números (postura) y cada estado una lista de claves {f:cuadro, e:suavizado, …números}. Lo blando no se anima a mano:
   persigue a su ancla con un resorte (llega tarde y se pasa) y encima lleva una onda que cierra con la vuelta. */
function num(a,b,t){if(typeof a==="number"&&typeof b==="number")return a+(b-a)*t;if(Array.isArray(a)&&Array.isArray(b)){var o=[],i;for(i=0;i<a.length;i++)o.push(num(a[i],b[i],t));return o}return t<1?a:b}
var EA={s:function(t){return t*t*(3-2*t)},l:function(t){return t},o:function(t){return 1-pw(1-t,2.6)},i:function(t){return pw(t,2.4)},h:function(t){return t<1?0:1},r:function(t){var u=t-1;return 1+2.6*u*u*u+1.6*u*u}};
function mod(a,n){return(a%n+n)%n}
/* claves: b:1 vuelve a la base · m:1 mantiene lo anterior */
/* E: {n,lz:vuelta completa,v:[a,b] tramo que se repite,K:claves,cy:ondas por vuelta,x:function(p,f,q) retoque} */
function Motor(base,E){this.b=base;this.E=E;var k;for(k in E)this.prep(E[k])}
Motor.prototype.prep=function(e){var Q=e.Q={},b=this.b,k;(e.K||[]).forEach(function(c){for(k in c)if(k!=="f"&&k!=="e"&&k!=="b"&&k!=="m")Q[k]=1});for(k in Q){Q[k]=[];(e.K||[]).forEach(function(c){if(c[k]!==undefined)Q[k].push([c.f,c[k],c.e||"s"]);else if(c.b)Q[k].push([c.f,b[k],c.e||"s"]);else if(c.m)Q[k].push([c.f,Q[k].length?Q[k][Q[k].length-1][1]:b[k],"l"])});
  var L=Q[k];if(e.lz){var u=L[L.length-1],p=L[0];L.unshift([u[0]-e.n,u[1],u[2]]);L.push([p[0]+e.n,p[1],p[2]])}else if(L[0][0]>0)L.unshift([0,b[k],"s"])}};
Motor.prototype.p=function(st,f){var e=this.E[st],p=Object.assign({},this.b),k,i;if(e.lz)f=mod(f,e.n);else if(f<0)f=0;for(k in e.Q){var L=e.Q[k];for(i=1;i<L.length&&L[i][0]<f;i++);if(i>=L.length){p[k]=L[L.length-1][1];continue}var a=L[i-1],b=L[i],t=b[0]===a[0]?1:mx(0,mn(1,(f-a[0])/(b[0]-a[0])));p[k]=num(a[1],b[1],EA[b[2]](t))}
 if(e.x)e.x(p,f,this.b);return p};
/* fase de la onda para lo blando */
Motor.prototype.w=function(st,f){var e=this.E[st],q=e.v?TAU/(e.v[1]-e.v[0]):TAU*(e.cy||1)/e.n;return f*q};
/* resorte: qué tanto se atrasa lo que cuelga de get(p)=[x,y]. w rigidez por cuadro, z freno */
Motor.prototype.r=function(st,f,get,w,z){var e=this.E[st],s=this,h=.25,y=null,v=[0,0],x,t,i;w=w||.8;z=z==null?.32:z;var en=e.v&&f>=e.v[0]&&f<e.v[1],T=function(t){if(en&&t<e.v[0])t=e.v[0]+mod(t-e.v[0],e.v[1]-e.v[0]);return get(s.p(st,t))};
 for(t=f-14;t<=f+1e-6;t+=h){x=T(t);if(!y){y=x.slice();continue}for(i=0;i<2;i++){v[i]+=(w*w*(x[i]-y[i])-2*z*w*v[i])*h;y[i]+=v[i]*h}}
 x=T(f);return[y[0]-x[0],y[1]-x[1]]};
/* orilla suave: lo blando se dobla antes de tocar el borde del lienzo, no se corta */
function orS(v,m,t){return v>=m?v:m-(m-t)*(1-Math.exp(-(m-v)/(m-t)))}
function dentro(q){var r=mn(5,(q[2]||0)*.7);return[orS(W-orS(W-q[0],20+r,4+r),20+r,4+r),orS(q[1],18+r,3+r)].concat(q.slice(2))}
/* hebra blanda: puntos en pantalla, atraso d, onda (amp, k a lo largo, desfase) */
function blando(P,w,d,am,k,ph,o){o=o||{};var n=P.length-1,ex=o.ex||1.3;return P.map(function(q,i){var u=i/n,a=P[mx(0,i-1)],b=P[mn(n,i+1)],l=hy(b[0]-a[0],b[1]-a[1])||1,g=sin(w-u*(k||3)+(ph||0))*(am||0)*pw(u,.9),e=pw(u,ex);return[q[0]+d[0]*e-(b[1]-a[1])/l*g,q[1]+d[1]*e+(b[0]-a[0])/l*g].concat(q.slice(2))}).map(dentro)}
/* dos huesos: codo o rodilla de a a b con largos l1,l2; s = lado */
function dobla(a,b,l1,l2,s){var dx=b[0]-a[0],dy=b[1]-a[1],d=mx(.01,mn(hy(dx,dy),l1+l2-.05)),t=Math.atan2(dy,dx),c=mx(-1,mn(1,(l1*l1+d*d-l2*l2)/(2*l1*d))),g=t+s*Math.acos(c);return[a[0]+cos(g)*l1,a[1]+sin(g)*l1]}
/* tabla cíclica: L=[[t,[ángulos]],…] en 0–1, curva suave que cierra */
function ciclo(L,t){t=mod(t,1);var n=L.length,i=0;while(i<n-1&&L[i+1][0]<=t)i++;if(t<L[0][0])i=n-1;var g=function(k){var j=mod(k,n);return[L[j][0]+(k-j)/n,L[j][1]]},a=g(i),b=g(i+1),z=g(i-1),y=g(i+2);if(t<L[0][0])t+=1;var u=(t-a[0])/(b[0]-a[0]),h=b[0]-a[0],u2=u*u,u3=u2*u;
 return a[1].map(function(v,k){var m0=(b[1][k]-z[1][k])/(b[0]-z[0])*h,m1=(y[1][k]-a[1][k])/(y[0]-a[0])*h;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*m0+(3*u2-2*u3)*b[1][k]+(u3-u2)*m1})}
/* galope: mano [brazo, antebrazo, resorte, casco] · pata [muslo, pierna, caña, resorte, casco]. 0 abajo, 90 al frente */
var GA=[[0,[64,60,52,38]],[.14,[36,30,24,2]],[.28,[8,0,4,0]],[.42,[-26,-32,-30,-28]],[.57,[-12,-92,-100,-108]],[.74,[38,-66,-92,-100]],[.9,[70,22,4,-14]]],
 GP=[[0,[66,-8,30,40,14]],[.14,[46,-20,12,22,0]],[.28,[18,-38,-8,6,0]],[.42,[-14,-52,-34,-30,-24]],[.54,[-32,-58,-52,-52,-46]],[.7,[-4,-84,-34,-72,-82]],[.86,[44,-58,10,-16,-32]]];
/*@/MOV*/
/* ================= FASE 1 · NOVELA VISUAL ================= */
/* rehilete: aspas de papel dobladas. col: rampas en orden */
function rehilete(G,x,y,r,g,o){o=o||{};var n=o.n||8,col=o.col||["ro","cr","ja","am"],k=o.k||1,gg=(o.g||0)*RD,i,R=function(a,l){var X=cos(a)*l*k,Y=sin(a)*l;return[x+X*cos(gg)-Y*sin(gg),y+X*sin(gg)+Y*cos(gg)]};
 for(i=0;i<n;i++){var a=(g+i*360/n)*RD,s=TAU/n,c=col[i%col.length],A=R(a,r),B=R(a+s*.92,r*.86),D=R(a+s*.5,r*.5),O=[x,y],lz=sin(a+.6)<.1;
  var m=fig([[O[0],O[1],1],[A[0],A[1],1],[mez(A,B,.5)[0]+(mez(A,B,.5)[0]-x)*.1,mez(A,B,.5)[1]+(mez(A,B,.5)[1]-y)*.1],[B[0],B[1],1]]);G.pz(m,c,lz?4:3,{som:0,li:[c,0]});
  G.p(inter(fig([[O[0],O[1],1],[B[0],B[1],1],[D[0],D[1]]]),m),c,lz?3:2);G.pz(fig([[O[0],O[1],1],[D[0],D[1]],[mez(O,A,.94)[0],mez(O,A,.94)[1],1],[mez(O,A,.55)[0],mez(O,A,.55)[1]]]),c,lz?5:4,{som:0,li:0})}
 G.pz(elip(x,y,mx(1.8,r*.13),mx(1.8,r*.13)),"am",4,{som:0,lu:[-1,-1,5]})}
/* moño */
function mono(G,x,y,k,a,r){var q=mar(x,y,a||0,k);[[[0,0],[-6,-6],[-14,-8],[-16,-1],[-13,5],[-5,3]],[[0,0],[6,-6],[14,-8],[16,-1],[13,5],[5,3]]].forEach(function(P,i){var m=fig(q.P(P));G.pz(m,r,3,{so:[1,3,2],lu:[-1,-2,4]});G.ln(q.P(i?[[3,0],[8,-2],[12,-3]]:[[-3,0],[-8,-2],[-12,-3]]),r,1,m)});
 [[[-1,2,2],[-6,10,3],[-4,17,2.6],[-9,23,.6]],[[1,2,2],[6,9,3],[5,16,2.6],[11,21,.6]]].forEach(function(P,i){liston(G,q.R(P),r,{k:1.4,f:i})});G.pz(fig(q.P([[-3,-3],[3,-3],[3.6,2],[-3.6,2]])),r,4,{som:0,so:[1,1,2]})}
/* pétalo suelto */
function petalo(G,x,y,a,l){var q=mar(x,y,a);G.pz(fig(q.P([[-l,0,1],[0,-l*.55],[l,-l*.2],[l*.7,l*.4],[0,l*.5]])),"ja",4,{som:0,li:["ja",1],so:[0,1,3]})}
/* cuarto-establo al atardecer: planos tranquilos, para que los personajes manden */
function establo(G,F,en){var P=function(L,r,t){G.p(poli(L.map(function(q){return F(q[0],q[1])})),r,t,en)};
 P([[-100,-90],[100,-90],[100,90],[-100,90]],"ma",2);
 /* ventanal con cielo en franjas */
 P([[-74,-62],[34,-62],[34,26],[-74,26]],"at",3);P([[-74,-62],[34,-62],[34,-40],[-74,-40]],"at",1);P([[-74,-46],[-30,-44],[4,-47],[34,-44],[34,-28],[-74,-28]],"at",2);P([[-74,-8],[-40,-10],[0,-7],[34,-10],[34,26],[-74,26]],"at",4);
 var s=F(-26,-2);G.p(elip(s[0],s[1],15,15),"at",5,en);P([[-74,6],[34,6],[34,8],[-74,8]],"at",3);P([[-74,11],[34,11],[34,14],[-74,14]],"at",3);
 P([[-74,14],[-60,8],[-44,13],[-20,9],[4,14],[20,9],[34,12],[34,28],[-74,28]],"at",1);
 /* molinos lejanos */
 [[-58,8,20,10],[-2,10,26,50],[16,12,16,80]].forEach(function(z){var a=F(z[0],z[1]),b=F(z[0],z[1]-z[2]);G.ln([a,b],"at",0,en,1);for(var i=0;i<3;i++){var q=(z[3]+i*120)*RD;G.ln([b,[b[0]+cos(q)*z[2]*.42,b[1]+sin(q)*z[2]*.42]],"at",0,en,1)}});
 /* cancel */
 [[-74,-70],[-39,-36],[-3,0],[32,35]].forEach(function(z){P([[z[0]-1,-64],[z[1]+1,-64],[z[1]+1,28],[z[0]-1,28]],"ma",1)});P([[-76,-24],[36,-24],[36,-21],[-76,-21]],"ma",1);P([[-78,-66],[38,-66],[38,-61],[-78,-61]],"ma",3);P([[-78,24],[38,24],[38,31],[-78,31]],"ma",3);P([[-78,30],[38,30],[38,32],[-78,32]],"ma",0);
 /* viga, pared de tablas y pesebre */
 P([[-100,-82],[100,-82],[100,-72],[-100,-72]],"ma",1);P([[-100,-82],[100,-82],[100,-80],[-100,-80]],"ma",3);
 for(var i=0;i<6;i++)P([[44+i*10,-66],[45+i*10,-66],[45+i*10,80],[44+i*10,80]],"ma",1);P([[40,-70],[100,-70],[100,-20],[40,-20]].slice(0,0).concat([[42,-10],[100,-10],[100,-5],[42,-5]]),"ma",3);
 P([[-100,38],[38,38],[38,90],[-100,90]],"ma",1);for(i=0;i<9;i++)P([[-98+i*16,42],[-86+i*16,42],[-86+i*16,90],[-98+i*16,90]],"ma",2)}
/* letras hechas a mano */
var LET={O:[".####.","######","##..##","##..##","##..##","##..##","##..##","##..##","######",".####."],K:["##....","##....","##.##.","##.##.","####..","####..","##.##.","##.##.","##..##","##..##"],a:["......","......","......",".####.",".#####","....##",".#####","##..##","######",".###.#"],q:["......","......","......",".####.","######","##..##","######","##....","#####.",".####."],E:["######","######","##....","##....","#####.","#####.","##....","##....","######","######"],m:["..........","..........","..........","##.##.##..","##########","##..##..##","##..##..##","##..##..##","##..##..##","##..##..##"],".":["..","..","..","..","..","..","..","..","##","##"],
 k:["#..#","#.#.","##..","#.#.","#..#"],e:["###","#..","##.","#..","###"],l:["#..","#..","#..","#..","###"],v:["#.#","#.#","#.#","#.#",".#."],o:["###","#.#","#.#","#.#","###"]};
function texto(G,t,x,y,r,to){for(var i=0;i<t.length;i++){var g=LET[t[i]];if(!g){x+=4;continue}g.forEach(function(f,j){for(var a=0;a<f.length;a++)if(f[a]==="#")G.px(rd(x)+a,rd(y)+j,r,to)});x+=g[0].length+(g.length>6?2:1)}return x}
function dialogo(G,x,y,w,h,o){var m=fig([[x+4,y,1],[x+w-10,y,1],[x+w,y+8],[x+w,y+h-6,1],[x+w-6,y+h,1],[x+10,y+h,1],[x,y+h-8],[x,y+4,1]]);
 G.pz(m,"cr",4,{som:0});G.p(ori(m,0,3),"ja",2);G.p(ori(m,0,-2),"ja",4);G.p(ori(m,-2,0),"ja",4);G.p(ori(m,3,0),"ja",3);var n=fig([[x+8,y+5,1],[x+w-12,y+5,1],[x+w-6,y+11],[x+w-6,y+h-9,1],[x+w-10,y+h-6,1],[x+12,y+h-6,1],[x+5,y+h-11],[x+5,y+8,1]]);G.pz(n,"cr",4,{som:0,li:["ja",1]});G.p(ori(n,0,-2),"cr",5);G.p(ori(n,0,3),"cr",3);
 for(var i=0;i<4;i++)G.p(poli([[x+w-44+i*8,y+h-6],[x+w-41+i*8,y+h-6],[x+w-28+i*8,y+5],[x+w-31+i*8,y+5]]),"cr",3,n);return n}
/* ---- ventana ---- */
function marcoV(G,F,o){var X=o.w,Y=o.h,a=F(-X,-Y),b=F(X,-Y),c=F(X,Y),d=F(-X,Y),w=8,luz=function(k){return function(u,v){return corteMarco(u,v*k)}},f=function(p,q,n,k0){for(var i=0;i<n;i++){var z=mez(p,q,(i+.5)/n);foco(G,z[0],z[1],2.6,(i+k0+(o.t||0))%3!==0)}};
 if(o.p==="arriba"){viga(G,b,c,w,luz(-1),{som:[3,2]});viga(G,F(-X-8,-Y),F(X+8,-Y),w,luz(1),{som:[2,4]});f(F(-X+16,-Y),F(X-14,-Y),12,0);f(F(X,-Y+16),F(X,Y-12),6,1)}
 else{viga(G,F(-X,-Y),d,w,luz(-1),{som:[4,2]});viga(G,F(-X-8,Y),F(X+8,Y),w,luz(1),{som:[2,3]});f(F(-X,-Y+16),F(-X,Y-12),6,2);f(F(-X+14,Y),F(X-14,Y),12,0)}}
function placa(G,q,k){G.pz(poli([[q[0]-k,q[1]],[q[0],q[1]-k],[q[0]+k,q[1]],[q[0],q[1]+k]]),"cr",4,{so:[1,1,3],lu:[-1,-1,5]})}
/* tablero de flores de jacaranda, corona de la ventana: dos hileras, unas prendidas y otras apagadas */
function corona(G,F,y,n){var p=function(L){return fig(L.map(function(q){return F(q[0],y+q[1])}))},m=p([[-42,8],[-41,-14],[-34,-24],[-16,-25],[-9,-33],[0,-37],[9,-33],[16,-25],[34,-24],[41,-14],[42,8]]);G.pz(m,"cr",3,{som:[2,3],lu:[-1,-2,5],so:[1,2,2]});var i,z;G.pz(p([[-35,3],[-34,-13],[-28,-19],[-14,-20],[0,-21],[14,-20],[28,-19],[34,-13],[35,3]]),"ro",2,{som:0,li:["cr",1],lu:[-1,-1,1]});
 for(i=0;i<9;i++){z=i<5?F(-26+i*13,y-2.4):F(-19.5+(i-5)*13,y-12.6);if((n>>i)&1)florJ(G,z[0],z[1],5.6,i*31);else{G.pz(elip(z[0],z[1],3.2,3.2),"ro",1,{som:0});G.px(fl(z[0])-1,fl(z[1])-1,"ro",0)}}z=F(0,y-30);florJ(G,z[0],z[1],6.8,-90)}
/* ---- Kevin echado en el marco ---- */
function sacoSent(G,T){var m=fig(T.P([[-10,-10],[4,-15],[20,-17],[36,-17],[46,-10],[51,-1],[49,8],[41,16],[26,19],[8,17],[-10,16]]));G.pz(m,"sa",3,{});
 G.p(inter(fig(T.P([[-10,-6],[6,-8],[20,-4],[30,4],[24,24],[-14,24]])),m),"sa",2);G.p(inter(fig(T.P([[4,-16],[20,-18],[36,-18],[46,-11],[36,-11],[20,-12],[6,-10]])),m),"sa",4);
 /* camisa, corbata de rayo y solapas */
 var c=inter(fig(T.P([[52,-2],[50,10],[38,16],[14,13,1],[30,5]])),m);G.pz(c,"cr",4,{som:0,li:["sa",0],so:[1,2,3]});
 G.pz(poli(T.P([[49,3],[47,9],[38,8],[37,12],[26,8],[25,12],[10,8],[22,5],[24,8],[34,3],[35,7]])),"am",3,{som:[1,1],lu:[-1,-1,4],so:[1,1,2]});
 var s=fig(T.P([[50,-3,1],[44,-7],[34,-6,1],[33,-1,1],[8,11,1],[30,7],[42,3]]));G.pz(s,"sa",3,{som:[1,2]});G.p(ori(s,-1,0),"cr",3);s=fig(T.P([[50,8,1],[44,16],[36,20,1],[34,16,1],[12,14,1],[34,13]]));G.pz(s,"sa",2,{som:0});G.p(ori(s,0,-1),"cr",3);
 G.ln(T.P([[24,-16],[20,-8],[22,-1]]),"sa",1,m);G.ln(T.P([[6,-14],[9,-6],[6,4]]),"sa",1,m);
 return m}
function gafete(G,g,a){var q=mar(g[0],g[1],a);G.pz(poli(q.P([[-5,-4],[6,-4],[6,10],[-5,10]])),"cr",4,{som:[1,2],lu:[-1,-1,5]});G.p(poli(q.P([[-5,-4],[6,-4],[6,-1],[-5,-1]])),"h2",2);G.p(poli(q.P([[-3,1],[1,1],[1,6],[-3,6]])),"pi",2);G.p(poli(q.P([[-3,1],[1,1],[1,3],[-3,3]])),"pe",2);[[2,2],[2,4],[-3,8]].forEach(function(z){var w=z[0]<0?7:3;G.p(poli(q.P([[z[0],z[1]],[z[0]+w,z[1]],[z[0]+w,z[1]+1],[z[0],z[1]+1]])),"cr",1)})}
function crinCuelga(G,c,v){var q=mar(c[0],c[1],0);[
 [[2,-2,5],[-12,-16,7],[-34,-14,7],[-50,6,6],[-52,30,4],[-60,46,.4]],
 [[0,0,5],[-12,-8,8],[-30,-2,9],[-42,22,8],[-40,48,5.6],[-47,68,.4]],
 [[2,2,4],[-8,0,6],[-20,8,6.6],[-30,30,5.6],[-28,52,4],[-33,66,.4]],
 [[2,-4,3],[-10,-22,4],[-26,-26,4],[-44,-16,3],[-56,-14,.4]]].forEach(function(P,i){mecha(G,q.R(P.map(function(z,j){return[z[0]+v*j*.8,z[1]+(j>2?v:0),z[2]]})),"cn",{br:i===1?[.22,.4]:i===0?[.24,.36]:null,pun:["ro",.74],h:i===3?[]:[[-.1,.08,.86],[.42,.12,.7]]})})}
/* trenza: gajos alternados que siguen un camino; cada tercer gajo es listón */
function trenza(G,P,r,o){o=o||{};var Q=cur(P,1),L=[0],i,n;for(i=1;i<Q.length;i++)L.push(L[i-1]+hy(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));var T=L[Q.length-1],at=function(s){for(var i=1;i<Q.length-1&&L[i]<s;i++);var a=Q[i-1],b=Q[i],t=(s-L[i-1])/((L[i]-L[i-1])||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])/RD]},s=0,k=0;
 while(s<T){var u=s/T,w=P[0][2]+(P[P.length-1][2]-P[0][2])*u,p=at(s),e=k%2?1:-1,q=mar(p[0],p[1],p[2]),c=(k%6===2||k%6===3)&&o.l?o.l:r,m=fig(q.P([[-w*.5,-e*w*.35],[w*.2,e*w*.15],[w*.75,e*w*.95],[w*1.25,e*w*.75],[w*1.35,e*w*.05],[w*.8,-e*w*.55],[w*.1,-e*w*.7]]));
  G.pz(m,c,3,{som:0,li:[c,0],so:[1,2,2],lu:[-1,-1,4]});G.ln(q.P([[w*.2,-e*w*.3],[w*.7,e*w*.2],[w*1.05,e*w*.45]]),c,2,m);s+=w*.92;k++}return at(T)}
/* ojos de la potra: 0 normal 1 cerrado 2 pelón 3 de lado */
var OP1=[[
 "a.....aaaaaaa.....","aa.aaaaaaaaaaaaa..",".aaaabbbbbbbbaaaa.","..aabbbbbbbbbbbaaa","aaabeeffffffeebbaa",".aaeefgppphgfeeaa.","..aevfgppppgfeeaa.","...avffgppgffvaa..","....aavfggffvaa...","......aaaaaaa.....",".....d.....ddd...."],[
 "..................","..................","....bbbbbbbbbb....","..bbbbbbbbbbbbb...",".bbbbbbbbbbbbbbbb.",".abbbbbbbbbbbbbba.",".aabbbbbbbbbbbbaa.","a.aaabbbbbbbaaaa..","aaa.aaaaaaaaa.aa..",".a....a..a..a.....","....dd.....ddd...."],[
 "a....aaaaaaaa.....","aa.aaaaaaaaaaaa...",".aaaeeeeeeeeeaaa..","..aeeeeeeeeeeeeaa.","aaeeeeffffffeeeea.",".aeeeffgpphffeeea.",".aeeeffgpppffeeea.","..aeeeffggffeeea..","...aveeffffeevaa..","....aaaaaaaaaa....","..d........ddd...."],[
 "a.....aaaaaaa.....","aa.aaaaaaaaaaaaa..",".aaaabbbbbbbbaaaa.","..aabbbbbbbbbbbaaa","aaabffffffeeeebbaa",".aafgppphgfeeeeaa.","..afgppppgfeeeeaa.","...affgppgfeevaa..","....aaffgffevaa...","......aaaaaaa.....",".....d.....ddd...."]];
/* ---- cabezota de La Potra, tres cuartos ---- */
function cabezaG(G,h,p){var k=h.k,m,z,i;
 var bo=p.bo||0,j=mar(h(24,16)[0],h(24,16)[1],h.a+bo,k);oreja(G,h,1,-8,-32+(p.oa||0),17,1);
 /* quijada de abajo; si abre: boca por dentro, lengua y dientes */
 if(bo>4){G.pz(poli([h(22,14),h(56,12),j(31,-1),j(6,2)]),"ro",0,{som:0});if(p.len!==0)G.pz(tub([j(8,-2).concat(4),j(20,-5-bo*.05).concat(4.4),j(30+(p.len||0)*8,-4+(p.len||0)*6).concat(3)]),"ro",3,{som:0,lu:[-1,-1,4]})}
 m=fig(j.P([[-6,2],[6,-2],[20,-2],[31,-2],[32,2],[27,7],[19,6],[12,4],[4,9]]));if(bo>4)dientes(G,j,22,31,-6,-1.6);G.pz(m,"ye",2);G.p(inter(fig(j.P([[20,-2],[30,-2],[30,2],[22,3]])),m),"ye",3);if(bo>4)dientes(G,h,46,57,12,18);
 m=fig(h.P([[-10,2],[-4,-8],[5,-12],[13,-13.6],[19,-11.4],[27,-7],[39,-5],[50,-5.6],[58,-3],[62.6,4],[61.6,11],[57,15.4],[48,14.6],[38,16],[30,21],[24,28],[14,31],[4,29],[-6,21],[-11,11]]));G.pz(m,"ye",3);
 /* plano de abajo en sombra, carrillo redondo con luz */
 G.p(inter(fig(h.P([[25,13],[34,9],[46,8],[54,10],[64,12],[58,18],[36,20],[27,31],[12,36],[-8,26],[2,26],[13,27],[21,22]])),m),"ye",2);
 G.p(inter(fig(h.P([[26,20],[34,14],[46,12],[56,14],[46,17],[36,18],[28,26],[16,33],[12,30],[21,27]])),m),"ye",1);
 G.p(inter(fig(h.P([[-6,8],[2,9],[9,14],[17,14],[20.6,18],[15,23.4],[5,24],[-5,18]])),m),"ye",4);G.p(inter(fig(h.P([[-3,12],[4,13],[9,17],[13,18],[10,21],[3,20.6],[-3,16.6]])),m),"ye",5);
 G.p(inter(fig(h.P([[21,3],[34,3.6],[48,2.6],[45,5.6],[32,7],[22,7]])),m),"ye",4);G.p(inter(fig(h.P([[24,4],[33,4.4],[40,4],[33,5.8],[25,5.8]])),m),"ye",5);
 /* arrugas y hueso de la cara */
 G.ln(h.P([[20,11],[27,8.6],[35,8],[44,7.6]]),"ye",1,m);G.ln(h.P([[22,13],[28,11],[33,11]]),"ye",1,m);G.ln(h.P([[17,30],[23,22],[21.6,15]]),"ye",1,m);G.ln(h.P([[24,18],[30,14.6],[38,13]]),"ye",1,m);
 G.ln(h.P([[4,-1],[9,-3],[16,-2],[20,1]]),"ye",1,m);
 /* lista blanca en rayo, ancha en el plano del frente */
 var bl=inter(fig(h.P([[-6,-7,1],[3,-14],[16,-15],[22,-9],[30,-5.4],[42,-3.6],[52,-5],[60,-2],[64,4],[62,7,1],[54,3.6],[46,3,1],[41,.4,1],[33,3,1],[27,-.6,1],[19,1.4,1],[12,-4.6,1],[3,-2,1]])),m);G.p(bl,"cr",4);
 G.p(inter(fig(h.P([[-6,-7],[4,-13],[14,-15],[20,-11],[28,-7],[24,-5.4],[14,-9],[4,-9]])),bl),"cr",3);G.p(ori(bl,-1,1),"cr",2);G.p(inter(fig(h.P([[28,-3],[42,-1.4],[52,-1.6],[46,.6],[34,.4]])),bl),"cr",5);
 /* belfo, ollares y boca */
 G.p(inter(fig(h.P([[49,6],[54,3.4],[59,3],[65,5],[62,14],[56,17],[50,14],[47,10]])),m),"ro",2);G.p(inter(fig(h.P([[55,4],[61,4],[62.6,8],[59,8]])),m),"ro",3);G.p(inter(fig(h.P([[56,12],[60,11],[59,14.4],[54,14.6]])),m),"ro",3);
 z=h(54.4,8.4);G.p(elip(z[0],z[1],4.4*k*.7,2.9*k*.7,h.a+38),"ro",0);G.p(ori(elip(z[0],z[1],4.4*k*.7,2.9*k*.7,h.a+38),-1,-2),"ro",1);z=h(61,0);G.p(inter(elip(z[0],z[1],2.6,1.6,h.a+60),m),"ro",1);
 G.ln(h.P([[57,14.8],[50,14],[43,14.6],[38,13.4]]),"ye",0);G.ln(h.P([[38,13.4],[36,11.6]]),"ye",0,m);
 /* cabezada */
 var B=function(P,w){var t=inter(tub(h.R(P.map(function(q){return[q[0],q[1],w||1.9]}))),m);G.pz(t,"pe",3,{som:[1,2],li:["pe",0]});G.p(ori(t,-1,-1),"pe",4)};
 B([[34,-8],[34,2],[35.6,17]]);B([[-4,-9],[2,-2],[4,8]]);B([[4,8],[17,14.6],[35,13]],1.7);z=h(35.4,13);G.pz(elip(z[0],z[1],4.6,4.6),"am",3,{som:0,lu:[-1,-2,5],so:[1,1,2]});G.p(elip(z[0],z[1],2,2),"am",0);
 for(i=0;i<3;i++){z=h(34.2,-4+i*3.6);G.pz(elip(z[0],z[1],1.5,1.5),"am",4,{som:0})}
 /* ojo */
 z=h(14,3.6);G.p(inter(fig(h.P([[6,-1],[13,-2.6],[20,0],[22,5],[17,9.6],[9,9],[5,4]])),m),"ye",2);
 G.se(z[0]-9,z[1]-7,OP1[p.oj||0],{a:["pe",0],b:["ye",1],e:["cr",4],v:["cr",2],f:["am",2],g:["am",4],p:["pe",0],h:["cr",5],d:["ye",4]});
 oreja(G,h,-4,1,-24+(p.oa||0),21,0);
 return h}
/* brazo de fase 1 */
function mangaF1(G,J,L,o){var m=miembro(G,J,L,o.r||"sa",{som:o.som,t:o.t});if(o.S)G.p(inter(fig(perfil(J,o.S)),m),o.r||"sa",(o.t||3)-1);if(o.Z)G.p(inter(fig(perfil(J,o.Z)),m),o.r||"sa",(o.t||3)+1);return m}
function cinta(G,m,a,b,t0,t1,w){G.p(inter(poli(perfil([a,b],[[0,t0,w,w],[0,t1,w,w]])),m),"am",4);G.p(inter(poli(perfil([a,b],[[0,t0,w*.1,w],[0,t1,w*.1,w]])),m),"am",3)}
function puno2(G,a,b,w){var p=mez(a,b,1),l=hy(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];G.pz(tub([[p[0]-d[1]*w,p[1]+d[0]*w,2.6],[p[0]+d[1]*w,p[1]-d[0]*w,2.6]],1),"cr",4,{som:0,so:[1,2,2]});return p}
/* puño que sostiene la barbilla: dedos doblados hacia nosotros */
function punoBarba(G,x,y,a){var q=mar(x,y,a||0,.92);G.pz(fig(q.P([[-9,-4],[-4,-7],[5,-7],[9,-4],[9,5],[5,12],[-5,12],[-9,5]])),"pi",3,{so:[2,2,2]});
 for(var i=0;i<4;i++){var d=tub(q.R([[-6.4+i*4.2,-5,2.2],[-6.2+i*4,1,2.4],[-5.4+i*3.6,4.6,1.8]]));G.pz(d,"pi",3,{som:0,li:["pi",1]});G.p(ori(d,-1,-3),"pi",4)}
 G.pz(tub(q.R([[8,7,2.6],[3,6.4,2.4],[-3,5.6,2]])),"pi",3,{som:0,li:["pi",1],lu:[-1,-1,4]})}
/* bota de trabajo; b tobillo, a ángulo de la punta */
function bota(G,b,a,k,o){o=o||{};var q=mar(b[0],b[1],a,k||1),m=fig(q.P([[-7,-12],[6,-12],[7,-4],[14,-1],[20,4],[20,9],[-8,9],[-8,0]]));G.pz(m,"cn",2,{som:o.som});G.p(inter(fig(q.P([[-3,-13],[6,-13],[7,-4],[15,0],[18,4],[6,3],[0,-3]])),m),"cn",3);G.p(inter(fig(q.P([[8,-3],[14,-1],[17,2],[10,1]])),m),"cn",4);
 var s=inter(poli(q.P([[-12,6],[24,6],[24,12],[-12,12]])),m);G.p(s,"pe",1);G.p(ori(s,0,-1),"cn",1);for(var i=0;i<3;i++)G.ln(q.P([[1+i*2.4,-9+i*3.4],[6+i*2.2,-10+i*3.4]]),"am",4,m,1);G.pz(tub(q.R([[-7,-12,2.6],[6,-12.4,2.6]]),1),"ro",3,{som:0,lu:[-1,-1,4]});return m}
/* mano que agarra el palo del rehilete hacia nosotros, más grande por el escorzo */
function manoCerca(G,b,a,k){var q=mar(b[0],b[1],a,k),i;G.pz(fig(q.P([[-8,-7],[3,-8],[8,-4],[9,4],[4,9],[-7,8],[-10,1]])),"pi",3,{so:[2,2,2]});G.p(inter(fig(q.P([[-8,-6],[2,-7],[6,-4],[-4,-3],[-8,2]])),fig(q.P([[-8,-7],[3,-8],[8,-4],[9,4],[4,9],[-7,8],[-10,1]]))),"pi",4);
 for(i=0;i<4;i++){var d=tub(q.R([[4-i*.6,-6+i*4,2.6],[9.6-i*.8,-4.6+i*4.1,2.6],[8-i*.6,-2+i*4,2.2]]));G.pz(d,"pi",3,{som:0,li:["pi",1]});G.p(ori(d,-1,-2),"pi",4)}
 G.pz(tub(q.R([[-5,-6,3],[2,-9,2.8],[7.6,-8,2.2]])),"pi",3,{som:0,li:["pi",1],lu:[-1,-1,4]});G.p(elip(q(8,-8.4)[0],q(8,-8.4)[1],1.6,1.1,a),"pi",5)}
/* etiqueta con su apodo */
function etiqueta(G,x,y){var m=fig([[x,y+2,1],[x+3,y-1,1],[x+34,y-3,1],[x+38,y+1,1],[x+38,y+9,1],[x+35,y+12,1],[x+4,y+13,1],[x,y+10,1]]);G.pz(m,"ro",2,{som:[1,2],lu:[-1,-1,3],so:[1,1,1]});texto(G,"kelvo",x+9,y+3,"cr",5)}
function herradura(G,x,y,r,a){var q=mar(x,y,a),P=[];for(var i=0;i<=10;i++){var t=(210-i*24)*RD;P.push([cos(t)*r*.85,sin(t)*-r,r*.3])}G.pz(tub(q.R(P)),"ja",2,{som:0,lu:[-1,-1,3]})}
/* corbata de rayo suelta, por puntos de quiebre */
function rayo(G,P){G.pz(poli(P),"am",3,{som:[1,2],lu:[-1,-1,4],so:[1,1,2]})}
/*@F1*/
/* ================= FASE 1 · ESQUELETO =================
   Todo el grupo (ventana, potra, Kevin) flota junto: W mapea de coordenadas del dibujo a la pantalla. La caja de diálogo va aparte y llega tarde. */
Object.assign(LET,{
 K:["##..##","##..##","##.##.","####..","###...","###...","####..","##.##.","##..##","##..##"],
 A:[".####.","######","##..##","##..##","######","######","##..##","##..##","##..##","##..##"],N:["##..##","###.##","######","######","##.###","##..##","##..##","##..##","##..##","##..##"],Y:["##..##","##..##","##..##","######",".####.","..##..","..##..","..##..","..##..","..##.."],
 H:["##..##","##..##","##..##","##..##","######","######","##..##","##..##","##..##","##..##"],Z:["######","######","...##.","...##.","..##..","..##..",".##...",".##...","######","######"],F:["######","######","##....","##....","#####.","#####.","##....","##....","##....","##...."],
 z:["......","......","......","######","######","...##.","..##..",".##...","######","######"],j:["..##","..##","....","..##","..##","..##","..##","..##","..##","..##","####","###."],i:["##","##","..","##","##","##","##","##","##","##"],n:["......","......","......","#####.","######","##..##","##..##","##..##","##..##","##..##"],
 r:[".....","....." ,".....","##.##","#####","###..","##...","##...","##...","##..."],s:["......","......","......",".#####","######","##....",".####.","....##","######","#####."],y:["......","......","......","##..##","##..##","##..##","##..##","##..##","######",".#####","....##",".####."],
 V:["......","......","......","##..##","##..##","##..##","##..##","##..##",".####.","..##.."],Q:["......","......","......",".####.","######","##..##","######","##....","#####.",".####."],P:["......","......","......",".####.","######","##..##","##..##","##..##","######",".####."],L:["##","##","##","##","##","##","##","##","##","##"],U:["......","......","......","##..##","##..##","##..##","##..##","##..##","######",".###.#"],
 h:["##....","##....","##....","#####.","######","##..##","##..##","##..##","##..##","##..##"],M:["##..##","######","######","######","##..##","##..##","##..##","##..##","##..##","##..##"],a2:[],
 "!":["##","##","##","##","##","##","##","..","##","##"],"?":[".####.","######","##..##","...##.","..##..","..##..","..##..","......","..##..","..##.."],"-":["....","....","....","....","....","####","####","....","....","...."]});
/* e→Q o→P l→L v→V u→U: las minúsculas chicas ya las usa la etiqueta */
function frase(t){return t.replace(/[eolvu]/g,function(c){return{e:"Q",o:"P",l:"L",v:"V",u:"U"}[c]})}
function anchoT(t){var x=0,i;for(i=0;i<t.length;i++){var g=LET[t[i]];x+=g?g[0].length+(g.length>9&&g[0].length>6?2:1)+(t[i]==="."?0:0):4}return x}
function crinMix(G,c,vu,m,d,a,k){var A=[[[2,-2,5],[-12,-16,7],[-34,-14,7],[-50,6,6],[-52,30,4],[-60,46,.4]],[[0,0,5],[-12,-8,8],[-30,-2,9],[-42,22,8],[-40,48,5.6],[-47,68,.4]],[[1,1,4],[-9,-2,6],[-24,4,7],[-36,26,6],[-34,50,4.6],[-41,70,.4]],[[2,2,4],[-8,0,6],[-20,8,6.6],[-30,30,5.6],[-28,52,4],[-33,66,.4]],[[2,-4,3],[-6,-18,4],[-18,-25,4.4],[-32,-24,3.6],[-46,-15,2.4],[-57,-14,.4]]],
 V=[[[2,2,5],[14,11,6],[28,21,5.6],[41,23,4],[52,22,2.4],[62,27,.4]],[[0,3,6],[16,5,8],[34,11,8.4],[50,10,6.6],[65,8,4],[80,13,.4]],[[0,-1,6],[17,-4,8.6],[37,-2,8.8],[56,-5,6.6],[72,-8,4],[88,-5,.4]],[[0,-3,5],[15,-8,6.4],[30,-9.6,6.4],[43,-13,4.8],[55,-17,3],[66,-15,.4]],[[4,-6,3],[17,-13.4,3.6],[27,-16.4,3.1],[34,-19,2.2],[39,-22,1.4],[44,-25,.4]]],q=mar(c[0],c[1],a,k||1);
 A.forEach(function(P,i){var Z=q.R(V[i]),R=P.map(function(z,j){var u=[c[0]+z[0],c[1]+z[1],z[2]];return num(u,Z[j],vu)});R=blando(R,m.w,d,3+3*vu,3.2,i*.9);mecha(G,R,"cn",{br:i===2?[.2,.42]:i===1?[.2,.36]:null,pun:["ro",i===4?.72:.74],h:i===4?[]:[[-.1,.08,.86],[.42,.12,.7]]})})}
function rayoC(G,q,a,k){var z=mar(q[0],q[1],a,k||1);rayo(G,z.P([[-3,-3],[4,-1],[3,10],[9,9],[4,22],[9,22],[-1,37],[1,25],[-5,26],[-1,13],[-6,13]]))}
/* palma o dedo: g 1 puño · 2 índice arriba · 3 palma abierta */
function mano1(G,x,y,a,g,k){k=k||.92;if(g===2){var q=mar(x,y,a,k);G.pz(tub(q.R([[-4,-4,2.7],[-5,-13,2.6],[-5,-20,2.2]])),"pi",3,{som:0,li:["pi",0],lu:[-1,0,4]})}else if(g===4){/* pulgar arriba */var t=mar(x,y,a,k);G.pz(tub(t.R([[-7,-2,3],[-8,-12,2.9],[-7,-19,2.5]])),"pi",3,{som:0,li:["pi",0],lu:[-1,0,4]})}else if(g===3){var z=mar(x,y,a,k);[[-6,-5,-10,-17],[-2,-7,-3,-21],[2.4,-7,4,-20],[6,-5,10,-15]].forEach(function(u){G.pz(tub(z.R([[u[0],u[1],2.5],[u[2],u[3],2]])),"pi",3,{som:0,li:["pi",0],lu:[-1,0,4]})});G.pz(fig(z.P([[-9,-4],[-4,-7],[5,-7],[9,-4],[8,5],[4,11],[-5,11],[-9,5]])),"pi",3,{so:[2,2,2]});G.pz(tub(z.R([[8,4,2.8],[13,-3,2.4],[14,-8,2]])),"pi",3,{som:0,li:["pi",0],lu:[-1,-1,4]});G.ln(z.P([[-5,1],[0,3],[5,0]]),"pi",2);return}
 punoBarba(G,x,y,a)}
/* burbuja de sueño */
function burbuja(G,x,y,r){if(r<1.5)return;var m=elip(x,y,r,r);G.pz(m,"h2",3,{som:0,li:["h2",1]});G.p(ori(m,2,2),"h2",2);G.p(ori(m,-1,-1),"h2",4);G.p(elip(x-r*.35,y-r*.38,r*.26,r*.2,-40),"h2",5)}
var K1={ox:0,oy:0,wr:0,wa:-3.5,en:1,co:0x0b7,H:[190,64,54,1.42],hsale:0,N:[[212,206,40],[192,152,34],[170,104,28],[180,74,20]],Tz:[[-18,-10],[-37,4],[-46,28],[-44,56],[-36,86],[-30,108],[-32,120]],oa:0,oj7:0,bo:0,len:0,
 dx:0,dy:0,dk:1,tx:"Em...",tn:9,tp:164,
 hip:[94,170],ta:-113,hd:[80,99,-3],or:[-76,-104],cj:0,oj:0,boca:0,vu:0,ca:196,ck:1.02,pf:[[100,172],[126,138],[142,178]],bf:0,bof:[142,186],baf:8,pn:[[94,172],[130,180],[128,206]],bon:[128,212],ban:6,
 la:[32,22],cd:1,hn:[76,186],hg:0,ha:8,hk:1.05,rc:[34,176],rr:27,rg:14,rv:0,rn:8,sinR:0,
 fa:1,fh:[91,124],fha:-6,fg:1,fl:[29,26],fc:1,ty:[82,122],tya:-12,ga:-14,gaf:[82,157],lz:0,rk:1,aba:0,tq:1};
function dib1(G,p,m){var w=m.w,wr=p.wr,Wm=mar(138+p.ox,130+p.oy,wr,1),W_=function(q){var z=Wm(q[0]-138,q[1]-130);return q.length>2?z.concat(q.slice(2)):z},Wa=function(L){return L.map(W_)},o=W_([138,130]),F=mar(o[0],o[1],p.wa+wr),X=90,Y=57,en=poli([F(-X,-Y),F(X,-Y),F(X,Y),F(-X,Y)]),z,J,M,i;
 var D=m.r(function(z){return[z.ox,z.oy]},.7,.3);G.F1=F;
 if(p.antes)p.antes(G,p,F,W_);
 if(p.en){establo(G,F,en);marcoV(G,F,{p:"arriba",w:X,h:Y,t:p.lz});z=F(X,-Y);rehilete(G,z[0],z[1],14,30+p.rv*1.5)}
 /* la potra: cuello adentro (o ya saliéndose) */
 var h0=W_([p.H[0],p.H[1]]),H=mar(h0[0],h0[1],p.H[2]+wr,p.H[3]),oc=m.r(function(z){return[z.H[0]+z.ox,z.H[1]+z.oy]},.75,.3).map(function(v){return mx(-13,mn(13,v))}),oe=m.r(function(z){return[z.H[1]*1.6+z.oy*2+z.H[2]*.6,0]},.95,.25)[0]*1.3;
 if(p.tq){var cl=p.hsale?poli([F(-X,-Y-70),F(X+90,-Y-70),F(X+90,Y),F(-X,Y)]):en,cu=tub(Wa(p.N)),ci=inter(cu,cl),fv=function(f){return inter(cu.fil(function(x,y,i){return f(cu.v[i],cu.u[i])}),cl)};G.pz(ci,"ye",3,{som:[-3,3]});G.p(fv(function(v,u){return v>.18+.1*u}),"ye",2);G.p(fv(function(v,u){return v>.62&&u<.8}),"ye",1);G.p(fv(function(v,u){return v<-.42&&v>-.86&&u>.2}),"ye",4);
  [-.3,.05,.4].forEach(function(v0,j){var P=[],E=cu.eje;E.forEach(function(e,i){var u=i/(E.length-1);if(u<.12+j*.06||u>.72-j*.08)return;var a=E[mx(0,i-1)],b=E[mn(E.length-1,i+1)],l=hy(b[0]-a[0],b[1]-a[1])||1,v=v0+(u-.4)*.5;P.push([e[0]-(b[1]-a[1])/l*e[2]*v,e[1]+(b[0]-a[0])/l*e[2]*v])});if(P.length>1)G.ln(P,"ye",1,cl,1)})}
 if(p.en){corona(G,F,-Y,p.co);marcoV(G,F,{p:"abajo",w:X,h:Y,t:p.lz})}
 if(p.tq){z=blando(p.Tz.map(function(q,i){return[h0[0]+q[0],h0[1]+q[1],6.4-i*i*.06]}),w,[oc[0]*1.2,oc[1]*.8],3,2.6,.6);trenza(G,z,"cr",{l:"ja"});z=z[z.length-1];mono(G,z[0],z[1]+5,.62,8+oc[0]*1.5,"ro")}
 if(p.en)[[-X,-Y,13,10],[X,Y,14,15]].forEach(function(z,i){var a=F(z[0],z[1]);rehilete(G,a[0],a[1],z[2],z[3]+p.rv*(i?-1.5:1.5))});
 if(p.mo&&p.mo[0])mosaico(G,p.mo[1],3,1);
 /* caja de diálogo: llega tarde a los movimientos de la ventana */
 var dx=rd(p.ox+p.dx+D[0]*.8),dy=mn(4,rd(p.oy+p.dy+D[1]*.8));if(p.dk>0){dialogo(G,54+dx,192+dy,196,34);var t=frase(p.tx).slice(0,fl(p.tn));texto(G,t,p.tp+dx,203+dy,"ja",0);if(p.cur)G.p(poli([[p.tp+dx+anchoT(t)+2,212+dy],[p.tp+dx+anchoT(t)+9,212+dy],[p.tp+dx+anchoT(t)+9,214+dy],[p.tp+dx+anchoT(t)+2,214+dy]]),"ja",2);if(p.et!==0)etiqueta(G,204+dx,184+dy);herradura(G,234+dx,214+dy,5,0)}
 if(p.mo&&!p.mo[0])mosaico(G,p.mo[1],2,1);if(p.trasK)p.trasK(G,p,F,W_);
 if(p.tq&&p.arr!==1)potra1();
 function potra1(){cabezaG(G,H,{oa:p.oa+oe,oj:p.oj7,bo:p.bo,len:p.len});var z=H(-2,-8);trenza(G,blando([[z[0],z[1],4.6],[z[0]+13,z[1]+9,4.4],[z[0]+22,z[1]+23,3.4]],w,oc,1.6,2,1),"cr",{l:"ro"});z=H(2,9);rehilete(G,z[0],z[1],9,12+p.rv*1.5,{n:6,col:["ro","cr","ja"]})}
 if(p.kv!==0){if(p.moK!=null)G.copia();kevinF1(G,p,m,W_,wr,F);if(p.moK!=null)mosaico(G,p.moK,5,0,1)}
 if(p.tq&&p.arr===1)potra1();
 if(p.fx)p.fx(G,p,F,W_,H)}
function kevinF1(G,p,m,W_,wr,F){var hip=W_(p.hip),T=mar(hip[0],hip[1],p.ta+wr),hd=W_([p.hd[0],p.hd[1]]),h=mar(hd[0],hd[1],p.hd[2]+wr),w=m.w,M,z,J,d=m.r(function(z){return[z.hd[0]+z.ox,z.hd[1]+z.oy+z.wr*-.8]},.72,.3),oe=m.r(function(z){return[z.hd[1]*2+z.hd[2]*1+z.oy,0]},1,.25)[0]*1.5;
 z=h(-6-2*p.vu,-17+3*p.vu);crinMix(G,z,p.vu,m,[d[0]*1.5,d[1]*1.3],p.ca+wr,p.ck);
 var sF=T(41,4),sN=T(40,-3),brF=function(){var b=W_(p.fh),L=p.fl,e=dobla(sF,b,L[0],L[1],p.fc);mangaF1(G,[sF,e,b],[[0,0,8,8],[0,.96,7.4,7.4],[1,.1,8,7.4],[1,.9,6.2,6.2]],{t:p.fa?3:2,S:[[0,0,0,10],[0,1,0,9],[1,0,0,9],[1,1,0,8]]});if(p.fa){z=fig(perfil([e,b],[[0,-.1,8,8],[0,.9,6.2,6.2]]));G.p(inter(poli(perfil([e,b],[[0,.3,12,12],[0,.48,12,12]])),z),"am",4)}puno2(G,mez(e,b,.4),mez(e,b,.82),6.2);mano1(G,b[0],b[1],p.fha+wr,p.fg)};
 if(!p.fa)brF();
 var Pf=p.pf.map(W_),Pn=p.pn.map(W_);
 M=mangaF1(G,Pf,[[0,0,11,10],[0,.5,9.6,9],[0,.96,8,8.6],[1,.2,8,7],[1,1,6,6]],{r:"pe",t:3,S:[[0,0,12,-1],[0,.9,10,0],[1,.1,0,8],[1,1,0,8]]});if(p.bf)bota(G,W_(p.bof),p.baf+wr,.95);
 sacoSent(G,T);
 cabezaK(G,hd[0],hd[1],p.hd[2]+wr,{ceja:p.cj,cerrado:p.oj===1});if(p.boca)bocaK(G,h,p.boca);orejasK(G,h,p.or[0]+oe,p.or[1]+oe);
 M=fig(T.P([[53,-6],[50,-1],[48,10],[42,16],[37,12],[39,2],[43,-9],[48,-12]]));G.pz(M,"ro",3,{so:[1,2,2],lu:[-1,-2,4]});G.ln(T.P([[48,-8],[44,0],[43,10]]),"ro",1,M);
 z=W_(p.gaf);var tz=W_(p.ty);rayoC(G,tz,p.tya+wr+d[0]*-1.6,1);gafete(G,z,p.ga+wr-d[0]*1.2);
 if(p.fa===1)brF();
 J=Pn;M=mangaF1(G,J,[[0,-.1,11,10],[0,.5,10,9.6],[0,1,9,9],[1,.4,8,7.4],[1,1,7,7]],{r:"pe",t:3,som:[2,4],S:[[0,0,-2,14],[0,.9,-2,12],[1,.3,0,10],[1,1,0,9]]});z=mar(J[1][0],J[1][1],0);G.ln([mez(J[0],J[1],.2),mez(J[0],J[1],.55),mez(J[0],J[1],.85)],"pe",1,M);G.ln([z(3,-6),z(-4,0),z(-8,6)],"pe",1,M);
 bota(G,W_(p.bon),p.ban+wr,1.05,{som:[2,3]});if(p.fa===2)brF();
 /* brazo cercano, palo y rehilete */
 var hn=W_(p.hn),e=dobla(sN,hn,p.la[0],p.la[1],p.cd),c=W_(p.rc);J=[sN,e,hn];
 M=mangaF1(G,J,[[0,-.25,7,8],[0,0,10,9],[0,.5,9,8.6],[0,.96,8.6,9],[1,.4,8.6,8.6],[1,.8,8,8]],{S:[[0,-.2,10,-3],[0,.5,10,-2],[0,.96,10,-2],[1,.5,10,-1],[1,1,9,0]],Z:[[0,-.2,0,9],[0,.3,-3,10],[0,.8,-3,9]]});cinta(G,M,J[0],J[1],.5,.64,14);
 G.ln([mez(J[0],J[1],.92),[J[1][0]+2,J[1][1]-6],[J[1][0]+6,J[1][1]-7]],"sa",1,M);
 if(!p.sinR){var l=hy(c[0]-hn[0],c[1]-hn[1])||1,b=[hn[0]-(c[0]-hn[0])/l*13,hn[1]-(c[1]-hn[1])/l*13];G.pz(tub([[b[0],b[1],2],[c[0],c[1],1.8]],1),"am",4,{som:[1,2],so:[0,1,2]});if(p.rb)giroR(G,c[0],c[1],p.rr,p.rg,p.rb,p.rk);else rehilete(G,c[0],c[1],p.rr,p.rg,{n:p.rn,k:p.rk})}
 puno2(G,mez(e,hn,.3),mez(e,hn,.66),7.4);if(p.hg)mano1(G,hn[0],hn[1],p.ha+wr,p.hg,1.02);else manoCerca(G,hn,p.ha+wr,p.hk);if(p.trasM)p.trasM(G,p,h,W_)}
/* rehilete a toda velocidad: plato de franjas en espiral, no aspas sueltas. b 0–1 */
function giroR(G,x,y,r,g,b,k){k=k||1;var col=["ro","cr","ja","am"],m=elip(x,y,r*k,r),i;G.pz(m,"cr",3,{som:[2,3],li:["ja",0]});m.cada(function(X,Y){var u=(X+.5-x)/k,v=Y+.5-y,l=hy(u,v),a=Math.atan2(v,u)/RD,s=mod(a-g+l*(1.2+b*1.6),360)/45,q=fl(s),f=s-q,c=col[q%4],an=l/r;G.px(X,Y,c,f<.16?5:f<.62?(an>.55?4:3):f<.86?3:2)});
 G.p(menos(elip(x,y,r*k,r),elip(x,y,(r-1.6)*k,r-1.6)),"cr",5,function(X,Y){return mod(Math.atan2(Y-y,(X-x)/k)/RD-g*1.3,120)<74});G.pz(elip(x,y,mx(2,r*.13)*(k<.5?.7:1),mx(2,r*.13)),"am",4,{som:0,lu:[-1,-1,5]})}
/* la imagen se arma por cuadros: t 0–1 cuánto lleva · s semilla · v 1 de abajo hacia arriba · dif solo lo que cambió desde G.copia() */
C.copia=function(){this.c=[this.r.slice(),this.t.slice(),this.f.slice()]};
function mosaico(G,t,s,v,dif){if(t>=1.15)return;var X,Y,x,y,i,cw=12,ch=9;for(Y=0;Y*ch<H;Y++)for(X=0;X*cw<W;X++){var h=hs(X+s*31,Y+s*17)*.55+(v?(1-Y*ch/H)*.45:hs(Y,X)*.45),est=h>t?0:h>t-.14?1:2;if(est===2)continue;var cl=["ro","cr","ja","h2"][fl(hs(X,Y+s)*4)];for(y=Y*ch;y<mn(H,Y*ch+ch);y++)for(x=X*cw;x<mn(W,X*cw+cw);x++){i=y*W+x;if(!G.r[i])continue;if(dif&&G.c[0][i]===G.r[i]&&G.c[1][i]===G.t[i])continue;if(est===0){if(dif){G.r[i]=G.c[0][i];G.t[i]=G.c[1][i];G.f[i]=G.c[2][i]}else G.r[i]=0}else{G.r[i]=G.id[cl];G.t[i]=x===X*cw||y===Y*ch?5:x===X*cw+cw-1||y===Y*ch+ch-1?2:4}}}}
/*@/F1*/
/* la ventana rota quedó de collera */
function collera(G,p,R,atras){var B=R.B||mar(p.x,p.y,p.a,p.k),A=B(30,-46),C1=B(48,24),D=B(66,-60),E=B(70,33),w=6.6,ro=[[0,-1],[5,-.5],[2,-.1],[7,.3],[1,.6],[3,1]];
 if(atras){viga(G,A,D,w,corteMarco,{punta:ro});return}
 viga(G,C1,E,w,corteMarco,{punta:ro,som:[2,3]});viga(G,A,C1,w,corteMarco,{som:[3,3]});
 [[.2,1],[.42,0],[.64,1],[.86,1]].forEach(function(z){var q=mez(A,C1,z[0]);foco(G,q[0],q[1],2.6,z[1])});
 [A,C1].forEach(function(q){G.pz(poli([[q[0]-8,q[1]],[q[0],q[1]-8],[q[0]+8,q[1]],[q[0],q[1]+8]]),"cr",4,{so:[1,1,3],lu:[-1,-1,5]});florJ(G,q[0],q[1],5.4,20)})}
/* flor de jacaranda: cinco pétalos */
function florJ(G,x,y,r,g){for(var i=0;i<5;i++){var a=(i*72+(g||0))*RD;G.pz(elip(x+cos(a)*r*.62,y+sin(a)*r*.62,r*.55,r*.42,i*72+(g||0)),"ja",sin(a)<-.2?4:3,{som:0,li:["ja",1]})}G.p(elip(x,y,r*.28,r*.28),"am",4)}
function equipo(G,p,R){var B=R.B,m;
 m=fig(B.P([[24,-38,1],[22,-10],[18,17,1],[2,21],[-16,16],[-34,20],[-49,13,1],[-46,-10],[-39,-34,1]]));m=inter(m,R.todo);
 G.pz(m,"ja",3,{som:[2,3]});G.p(ori(m,0,7),"cr",3);G.p(ori(m,0,4),"cr",4);G.p(ori(m,0,1),"cr",2);G.ln(B.P([[22,9],[2,13],[-16,8],[-34,12],[-48,5]]),"ja",1,m);
 G.p(inter(fig(B.P([[-46,-32],[-34,-32],[-39,-10],[-42,3],[-50,5]])),m),"ja",4);G.p(inter(fig(B.P([[-14,-30],[-2,-30],[-6,-8],[-6,9],[-15,7],[-11,-10]])),m),"ja",2);
 var q=B(-28,-7);G.pz(elip(q[0],q[1],17.5,18,p.a),"cr",4,{som:0,li:["ja",1],so:[2,2,3]});G.p(elip(q[0],q[1],14.6,15,p.a),"ja",1);ocho(G,mar(q[0]+1,q[1]+1.4,p.a),2.35,"ja",0,m);ocho(G,mar(q[0],q[1],p.a),2.35,"cr",5,m);
 [[-7,1],[0,0]].forEach(function(z){var a=B(-20+z[0]*-.6,-40+z[0]*1.1),b=B(-50+z[0]*-.6,-46+z[0]*1.1);G.baja=z[1];
  var e=[b[0]-10,b[1]-2.6];if(p.jet!==0)fuego(G,[[e[0]+2,e[1],186,20,4.4,3,1+z[0]]],"h2",[2,3,4,5]);
  G.pz(tub([[b[0]+2,b[1],4],[b[0]-8,b[1]-2,5]],1),"me",2,{lu:[0,-2,4]});
  var t=tub([[a[0],a[1],8.4],[b[0],b[1],8.4]],1);G.pz(t,"me",3);t.cada(function(x,y,i){var u=t.u[i],v=t.v[i],k=u>.36&&u<.66?"h2":"me",tn=v>.45?5:v>.1?4:v>-.4?3:v>-.75?2:1;if(k==="h2")tn=v>.45?4:v>-.1?3:v>-.6?2:1;if(ab(u-.14)<.035||ab(u-.86)<.035){k="am";tn=v>.3?4:v>-.4?3:2}G.px(x,y,k,tn)});G.baja=0});
 m=fig(B.P([[-24,-32],[-26,-42],[-20,-44],[-6,-37],[10,-39],[18,-46],[22,-42],[18,-28],[4,-24],[-12,-26]]));G.pz(m,"pe",3,{lu:[-1,-2,4],so:[1,3,2]});
}
/*@F2*/
/* ================= FASE 2 · GRAN PREMIO =================
   La Potra 07 rompió el marco: galope tendido en diagonal, Kevin agachado de jinete con la turbina de lanza. */
/* rotor visto casi de canto: el plano de las palas es perpendicular a la lanza. gi giro, vel 0–1 barrido */
function rotor(G,c,gi,L,a,o){o=o||{};var k=o.k||.44,v=o.v||0,i,A=[0,120,240].map(function(z){return z+gi}),R=function(an,l){var x=cos(an*RD)*l*k,y=sin(an*RD)*l;return[c[0]+x*cos(a*RD)-y*sin(a*RD),c[1]+x*sin(a*RD)+y*cos(a*RD)]};
 var arco=function(a0,a1,l0,l1,r,t){var P=[],z;for(z=0;z<=10;z++)P.push(R(a0+(a1-a0)*z/10,l1));for(z=10;z>=0;z--)P.push(R(a0+(a1-a0)*z/10,l1+(l0-l1)*pw(z/10,.7)));G.p(poli(P),r,t)};
 if(v>.05){G.efe=0;A.forEach(function(an){var s=20+v*84;arco(an-s,an,L*(.9-v*.22),L*.99,"h2",2);arco(an-s*.74,an,L*(.92-v*.16),L*.97,"h2",3);arco(an-s*.44,an,L*(.93-v*.1),L*.95,"h2",5);if(v>.5){arco(an-s*.8,an,L*.42,L*.5,"h2",2);arco(an-s*.4,an,L*.44,L*.48,"h2",4)}})}
 A.sort(function(p,q){return cos(q*RD)-cos(p*RD)});A.forEach(function(an){pala(G,c,an,L,L*.3,k,a,{pu:o.pu||"ro"})})}
function buje(G,c,a,k){var q=mar(c[0],c[1],a,k||1);G.pz(fig(q.P([[-20,-5,1],[-4,-7.6],[2,-7],[2,7],[-4,7.6],[-20,5,1]])),"me",3,{som:[1,3],so:[1,3,2],lu:[-1,-1,5]});G.pz(fig(q.P([[1,-7,1],[8,-6],[14,0],[8,6],[1,7,1]])),"am",3,{som:0,so:[1,3,2],lu:[-1,-1,5]});G.ln(q.P([[-12,-6],[-12,6]]),"me",1,null,1)}
/* lanza: tubo de torre eólica con franjas */
function lanza(G,h,a,l0,l1,r){var A=[h[0]+cos(a*RD)*l0,h[1]+sin(a*RD)*l0],B=[h[0]+cos(a*RD)*l1,h[1]+sin(a*RD)*l1];
 return viga(G,A,B,r||3.6,function(u,v){var U=u+l0,k=mod(U+v*2,34)<9;return k?["ro",v<-.2?4:v<.5?3:2]:["me",v<-.35?5:v<.3?4:v<.7?3:2]},{r:"me"})}
/* cola de hidrógeno: nace en b y se va para atrás; a dirección (180 = izquierda) */
function colaH(G,b,m,o){o=o||{};var x=b[0]+3,y=b[1]+2,a=o.a||0,k=o.k||1,w=m.w,L=[[x,y+2,164,36,6,5,4.2],[x,y+1,184,46,8,8,3],[x,y,198,54,9,8,1.4],[x,y-1,216,58,9,9,.2],[x-1,y-3,236,46,6,7,2.4]].map(function(q,i){q[2]+=a;q[3]*=k*(1+.09*sin(w+i*1.9));q[4]*=o.g||1;q[6]-=w;return q});
 var d=m.d||[0,0],B=function(P,ph,am){return blando(P,w,d,am,3,ph)};
 fuego(G,L,"h2",[1,2,3,4],{li:["h2",0]});var c=cos(a*RD),s=sin(a*RD),g=function(P){return P.map(function(q){return[x+(q[0]*c-q[1]*s)*k,y+(q[0]*s+q[1]*c)*k,q[2]]})};
 liston(G,B(g([[0,-2,3],[-14,-15,3.8],[-27,-22,3],[-38,-36,1.8],[-40,-48,.5]]),0,3),"cr",{k:3});
 liston(G,B(g([[0,2,3],[-15,3,3.6],[-29,10,2.6],[-42,7,.5]]),1.5,3),"ro",{k:2.5,f:2})}
/* crestón de fuego: nace a lo largo del cuello y se peina hacia atrás. ti: cuánto lo tira el aire */
function crinH(G,R,m,frente,o){o=o||{};var N=R.N,L=[],w=m.w,k=o.k||1,ti=o.a||0,d=m.d||[0,0],e=function(i,t,d){var a=N[i],b=N[i+1]||[N[i][0]+14,N[i][1]+2],l=hy(b[0]-a[0],b[1]-a[1]),q=mez(a,b,t);return[q[0]+(b[1]-a[1])/l*d,q[1]-(b[0]-a[0])/l*d]},da=(d[1]*1.6-d[0]*.4);
 if(!frente){[[e(0,-.1,7),176,30,7],[e(0,.2,9),182,40,8],[e(0,.5,9),186,50,9],[e(0,.8,8),190,58,9],[e(1,.1,7),196,62,9],[e(1,.45,6),194,62,8],[e(1,.8,5),200,54,7],[e(1,1.1,3),198,46,6],[e(1,1.35,1),206,32,5]].forEach(function(z,i){L.push([z[0][0],z[0][1],z[1]+ti+da+3*sin(w+i),z[2]*k*(1+.12*sin(w+i*2.3)),z[3],6+i%3*2,i*1.35+.5-w])});fuego(G,L,"h2",[1,2,3,4],{li:["h2",0]});
  var a=e(1,.4,5),b=e(0,.3,9);liston(G,blando([[a[0],a[1],2.2],[a[0]-20,a[1]-10,3.2],[a[0]-36,a[1]-5,2.8],[a[0]-52,a[1]-15,2],[a[0]-64,a[1]-12,.5]],w,d,4,3,1),"ro",{k:3,f:1});return}
 [[e(0,.3,12),158,20,4.6],[e(0,.65,12),154,24,5],[e(1,.05,11),152,26,5],[e(1,.45,9),146,22,4.6],[e(1,.85,8),142,18,4]].forEach(function(z,i){L.push([z[0][0],z[0][1],z[1]+ti+da+3*sin(w+i+2),z[2]*k,z[3],4,i*1.7+1-w])});fuego(G,L,"h2",[1,2,3,4],{li:["h2",0]})}
/* ---- pedazos que se quedan atrás ---- */
function cristal(G,q,P){var m=poli(q.P(P));G.pz(m,"at",3,{som:0,li:["cr",5]});var b=caja(q.P(P)),h=b[3]-b[1];m.cada(function(x,y){var v=(y-b[1])/h;G.px(x,y,"at",v<.3?1:v<.52?2:v<.78?3:4)});G.p(ori(m,-1,0),"at",5);var s=q(P[0][0]*.3,P[0][1]*.3);G.p(inter(elip(s[0]+2,s[1]+3,4,4),m),"at",5)}
function pedazo(G,t,x,y,a,k){if(k<.12)return;var q=mar(x,y,a,k),w=6.4*k,ro=[[0,-1],[4*k,-.5],[1*k,-.1],[6*k,.4],[2*k,1]];
 if(t===0){viga(G,q(0,0),q(0,30),w,corteMarco,{punta:ro,som:0});viga(G,q(-6,0),q(38,0),w,corteMarco,{punta:ro,som:0});if(k>.6)[[10,0],[22,0],[0,14]].forEach(function(z,i){var u=q(z[0],z[1]);foco(G,u[0],u[1],2.4*k,i%2)});var u=q(0,0);if(k>.5)florJ(G,u[0],u[1],7*k,a)}
 else if(t===1){viga(G,q(-18,0),q(16,0),w,corteMarco,{punta:ro,som:0});if(k>.6)[-9,4].forEach(function(z,i){var u=q(z,0);foco(G,u[0],u[1],2.4*k,i)})}
 else if(t===2)cristal(G,q,[[-13,-9],[6,-13],[14,2],[3,12],[-7,8]]);
 else if(t===3)cristal(G,q,[[-8,-10],[10,-3],[1,13]]);
 else if(t===4){/* esquina de la caja de diálogo */var m=fig(q.P([[-20,-9,1],[13,-9,1],[19,-3],[19,9,1],[-13,9,1],[-9,3,1],[-17,-1,1]]));G.pz(m,"cr",4,{som:0,li:["ja",0],so:[1,3,2]});G.p(ori(m,0,2),"ja",3);if(k>.7)[-8,0,8].forEach(function(z){var u=q(z,0);G.p(elip(u[0],u[1],1.6,1.6),"ja",0)})}
 else rehilete(G,x,y,12*k,a,{n:6})}
/* cuadros de imagen fallada: escalera de bloques que se corre por renglones. s semilla, k tamaño */
function falla(G,x,y,s,k,n){for(var i=0;i<(n||6);i++){var h=(i*.37+s)%1,w=[14,8,22,6,11,17,5][(i+rd(s*9))%7]*k,r=["ro","h2","ja","cr","h2","ro","pe"][(i*2+rd(s*13))%7];G.p(poli([[rd(x+(h-.5)*34*k),y+i*4],[rd(x+(h-.5)*34*k+w),y+i*4],[rd(x+(h-.5)*34*k+w),y+i*4+(i%3?2:3)],[rd(x+(h-.5)*34*k),y+i*4+(i%3?2:3)]]),r,r==="pe"?1:r==="cr"?4:3)}}
/* cinta de meta: tela a cuadros por los dos lados, con el canto claro */
function meta(G,P,o){o=o||{};var m=tub(P),L=0,E=m.eje,i;for(i=1;i<E.length;i++)L+=hy(E[i][0]-E[i-1][0],E[i][1]-E[i-1][1]);G.pz(m,"cr",4,{som:o.som||0,li:["ja",0]});var c=o.c||6;m.cada(function(x,y,i){var u=m.u[i]*L+(o.f||0),v=m.v[i],k=(fl(u/c)+(v>0?1:0))&1,z=sin(m.u[i]*(o.k||2)*TAU+(o.g||0));G.px(x,y,k?"ja":"cr",k?(z>.5?2:1):(z>.45?5:z<-.5?3:4))});return m}
/* ---- jinete ---- */
/* visor de carreras: mica azul con los ojos a media asta detrás. o: 0 normal 1 cerrado 2 abierto · br corrimiento del brillo */
function visor(G,h,o,br){var m=fig(h.P([[-10,-7,1],[-3,-8.4],[8,-8.4],[14,-6,1],[14.6,-1],[12.6,3.4,1],[7,4.4],[4.6,2.4],[1.6,4.4],[-7,4],[-10,1,1]]));G.pz(m,"h2",2,{som:[0,2],li:["pe",0]});
 G.p(inter(fig(h.P([[-12,-2],[16,-3],[16,8],[-12,8]])),m),"h2",3);
 var P=function(x,y,F){var p=h(x,y);G.se(p[0],p[1],F,{a:["pe",0],b:["h2",1],c:["h2",4],d:["h2",5]})};
 if(o===1){P(-6,-1,["aaaaaaa",".aaaaa."]);P(8,-1,["aaaaa",".aaa."])}else if(o===2){P(-6,-3,["aaaaaaa","a.aaa.a","a.ada.a",".aaaaa."]);P(8,-3,["aaaaa","a.aaa","a.ada",".aaa."])}
 else{P(-6,-2,["aaaaaaaa","..aab.a.","..aaa..."]);P(8,-2,["aaaaa",".aab.",".aaa."])}
 var z=br==null?0:br;G.p(inter(poli(h.P([[-6+z,-9],[-1+z,-9],[-7+z,6],[-12+z,6]])),m),"h2",5,function(x,y){return true});G.p(inter(poli(h.P([[1+z,-9],[3+z,-9],[-3+z,6],[-5+z,6]])),m),"h2",4);G.p(ori(m,0,-1),"h2",5);G.ln(h.P([[-10,-4],[-15,-5]]),"pe",1,null,1)}
function kevin2(G,p,R,m){var B=R.B,hip=B(p.hip[0],p.hip[1]),T=mar(hip[0],hip[1],p.ta),n=T(48,-1),hd=[n[0]+p.hd[0],n[1]+p.hd[1]],h=mar(hd[0],hd[1],p.hd[2]),sh=T(37,1),q,M,i,w=m.w;
 var hand=[sh[0]+p.ma[0],sh[1]+p.ma[1]],lz=p.lz;R.hand=hand;R.hd=hd;var d=m.r(function(z){var b=mar(z.x,z.y,z.a,z.k)(z.hip[0],z.hip[1]),t=mar(b[0],b[1],z.ta)(48,-1);return[t[0]+z.hd[0],t[1]+z.hd[1]]},.75,.3);
 /* cola del disfraz, al aire */
 crinK(G,T(-6,-8),p.co[0],p.co[1],1,{d:function(P,i){return blando(P,w,d,4,3,i*1.1+2)}});
 /* bufanda: dos puntas largas */
 q=mar(n[0]-6,n[1]+1,p.buf||0);[[[[2,4,3],[-14,9,4.4],[-30,8,4.6],[-46,15,4],[-60,10,2.6],[-68,14,.6]],0],[[[2,0,3.4],[-16,-1,5],[-32,3,5],[-50,-3,4],[-66,1,.6]],1.6]].forEach(function(z){liston(G,blando(q.R(z[0]),w,d,5,3.4,z[1]),"ro",{k:2.2,f:z[1]-w})});
 /* brazo de atrás y rienda */
 var s2=T(41,3),m2=[s2[0]+p.ri[0],s2[1]+p.ri[1]],e2=dobla(s2,m2,19,20,1);if(!p.m2)m2=[hand[0]-2,hand[1]+3];if(R.h&&p.rienda!==0&&!p.m2){var an=R.h(35,14);G.ln([m2,[(m2[0]+an[0])/2,(m2[1]+an[1])/2+5],an],"pe",0);G.ln([[m2[0],m2[1]+1],[(m2[0]+an[0])/2,(m2[1]+an[1])/2+6],[an[0],an[1]+1]],"pe",2)}
 if(p.m2)miembro(G,[s2,e2,m2],[[0,-.1,7,7],[0,.9,6,6],[1,.2,6,6],[1,.9,5,5]],"sa",{t:2});if(p.m2){if(p.manoF)p.manoF(G,m2);puno(G,m2,20)}
 /* torso agachado, espalda en arco */
 M=fig(T.P([[-10,-6],[2,-13],[17,-17],[33,-16],[45,-9],[49,1],[42,11],[28,14],[12,11],[0,12],[-9,8]]));G.pz(M,"sa",3);
 G.p(inter(fig(T.P([[-8,3],[10,2],[24,5],[38,8],[44,14],[0,20]])),M),"sa",2);G.p(inter(fig(T.P([[0,-12],[17,-17],[33,-16],[43,-9],[34,-9],[18,-11],[3,-7]])),M),"sa",4);
 G.ln(T.P([[24,-16],[22,-6],[26,4]]),"sa",1,M);G.ln(T.P([[4,-12],[6,-4],[3,4]]),"sa",1,M);
 var ch=function(u,r,t){G.p(inter(poli(T.P([[u,-22],[u+5,-22],[u+11,-2],[u+4,20],[u-1,20],[u+5,-2]])),M),r,t)};ch(8,"am",4);G.p(inter(inter(poli(T.P([[8,-1],[30,-1],[30,20],[0,20]])),poli(T.P([[8,-22],[13,-22],[19,-2],[12,20],[7,20],[13,-2]]))),M),"am",3);
 /* pierna y bota */
 var kn=B(p.ro[0],p.ro[1]),an2=B(p.pie[0],p.pie[1]),bt=mar(an2[0],an2[1],p.pie[2]),hp=T(1,3);
 M=miembro(G,[hp,kn,an2],[[0,-.25,10,11],[0,.35,10,9],[0,.92,7.6,7.6],[1,.25,6,7.5],[1,.7,5,5.5],[1,1,5,5]],"cr",{});G.p(inter(fig(perfil([hp,kn,an2],[[0,.05,-1,14],[0,.6,-2,12],[1,0,-1,11],[1,.5,-2,8]])),M),"cr",2);G.p(inter(fig(perfil([hp,kn],[[0,0,11,-7],[0,.5,10,-6],[0,.96,8,-4]])),M),"cr",4);G.ln([mez(hp,kn,.2),mez(hp,kn,.55),[mez(hp,kn,.8)[0]-2,mez(hp,kn,.8)[1]+4]],"cr",1,M);
 M=fig(perfil([kn,an2],[[0,.36,7,8],[0,.6,6,7.5],[0,1.05,5.6,6]]));G.pz(M,"pe",2,{});G.p(inter(fig(perfil([kn,an2],[[0,.36,4,0],[0,.7,3.6,0],[0,1,3,0]])),M),"pe",4);M=fig(bt.P([[-7,-5],[5,-7],[12,-3],[17,2],[16,6],[-7,6]]));G.pz(M,"pe",2,{som:0,li:["pe",0]});G.p(inter(fig(bt.P([[-3,-4],[5,-5],[12,-1],[4,0]])),M),"pe",4);G.p(ori(M,0,2),"h2",3);
 G.pz(poli(perfil([kn,an2],[[0,.26,8,9],[0,.42,7.4,9]])),"ro",3,{som:[1,2],lu:[-2,-1,4]});
 /* cabeza */
 cabezaK(G,hd[0],hd[1],p.hd[2],{visor:1,cerrado:p.oj===1,atras:function(h){crinK(G,h(-9,-13),p.cr[0],p.cr[1],0,{d:function(P,i){return blando(P,w,d,6,3.4,i*.9)}})}});
 visor(G,h,p.oj,p.br);var oe=m.r(function(z){return[z.hd[1]*2+z.y+z.a*.8,0]},1,.25)[0]*1.6;
 orejaK(G,h(4,-19),p.o1+oe,18,1,-1);orejaK(G,h(-6,-19),p.o2+oe,20,0,1);
 M=fig(h.P([[-15,-9],[-12,-14.6],[0,-17],[11,-14],[15,-9.6],[8,-10],[-4,-11],[-14,-6]]));G.pz(M,"ro",3,{som:[0,2],lu:[-1,-1,4]});G.se(h(2,-16)[0],h(2,-16)[1],["..aa","..a.",".aab","..a.",".a.."],{a:["am",4],b:["am",3]});
 if(p.boca)bocaK(G,h,p.boca);
 /* nudo de la bufanda */
 q=h(-2,20);M=fig(mar(q[0],q[1],20).P([[-12,-4],[0,-2],[10,-5],[11,2],[2,7],[-11,5]]));G.pz(M,"ro",3,{so:[1,2,2],lu:[-1,-1,4]});G.ln(mar(q[0],q[1],20).P([[-8,0],[0,2],[7,-1]]),"ro",1,M);
 /* lanza bajo el brazo y turbina */
 var c=[hand[0]+cos(lz*RD)*p.ll,hand[1]+sin(lz*RD)*p.ll];
 if(p.sinl!==1){lanza(G,hand,lz,-40,p.ll-14);R.rot=c;if(!p.sinr)rotor(G,c,p.gi,p.rL,lz,{v:p.gv,k:p.rk});buje(G,c,lz,.95)}
 /* brazo que aprieta la lanza */
 var el=dobla(sh,[hand[0]-4,hand[1]+3],20,26,p.codo||1),mu=[hand[0]-4,hand[1]+3];
 M=miembro(G,[el,mu],[[0,-.1,7.4,7.4],[0,.35,7.4,7.4],[0,.86,5.8,5.8]],"sa",{});G.p(inter(fig(perfil([el,mu],[[0,-.2,-1,10],[0,.5,0,10],[0,1,0,9]])),M),"sa",2);G.p(inter(fig(perfil([el,mu],[[0,.2,9,-4],[0,.9,8,-3]])),M),"sa",4);
 G.p(inter(poli(perfil([el,mu],[[0,.44,20,20],[0,.55,20,20]])),M),"am",4);
 var pu=mez(el,mu,.84),pd=[(mu[0]-el[0]),(mu[1]-el[1])],pl=hy(pd[0],pd[1])||1;G.pz(tub([[pu[0]-pd[1]/pl*5.4,pu[1]+pd[0]/pl*5.4,2.4],[pu[0]+pd[1]/pl*5.4,pu[1]-pd[0]/pl*5.4,2.4]],1),"cr",3,{som:0,lu:[-1,-1,5]});
 M=miembro(G,[sh,el],[[0,-.4,6,7],[0,-.1,10,9],[0,.35,9,8.4],[0,.8,7.4,8],[0,1.1,5,6]],"sa",{som:[2,3]});G.p(inter(fig(perfil([sh,el],[[0,-.3,12,-1],[0,.3,12,-2],[0,.8,10,-1],[0,1.2,8,0]])),M),"sa",2);G.p(inter(fig(perfil([sh,el],[[0,-.4,3,8],[0,.1,2,9.6],[0,.6,-2,8]])),M),"sa",4);
 puno(G,hand,lz);return h}
/* bocas: 1 «o» · 2 sonrisa chueca · 3 dientes apretados */
function bocaK(G,h,t){var p;G.p(fig(h.P([[0,11.4],[6,10.8],[10.4,11],[9,15.8],[4,16.4],[0,15.4]])),"pi",3);if(t===1){var z=h(5.4,13.4);G.pz(elip(z[0],z[1],2.8,2.6),"ro",0,{som:0,li:["pi",1]});G.p(elip(z[0],z[1]+1.2,1.8,1),"ro",2)}else if(t===2){G.ln(h.P([[0,13.4],[4,14],[8,13],[10.6,10.6]]),"pi",0);G.ln(h.P([[4,15.6],[7,15.2]]),"pi",2)}else{G.pz(poli(h.P([[1,11.6],[9.6,11],[9,14.6],[2,15]])),"cr",4,{som:0,li:["pi",0]});G.ln(h.P([[1,13.2],[9.6,12.8]]),"cr",1,null,1);[4,6.6].forEach(function(u){G.ln(h.P([[u,11.4],[u,14.8]]),"cr",1,null,1)})}}
/* postura base */
var K2={x:116,y:138,a:-15,k:.88,pl:1.1,cp:.8,c1:-24,c2:-8,ca:26,kh:.92,bo:9,or:-38,gr:20,ojo:0,pa:[[76,68,56,44],[70,-14,-40,-60],[-15,-50,-42,-46,-40],[12,-62,-30,-50,-50]],rs:[14,12,14,12],
 hip:[-26,-50],ta:-22,hd:[10,-12,4],ro:[14,-36],pie:[-2,-8,2],ma:[24,15],m2:0,ri:[34,18],lz:-25,ll:88,rL:58,rk:.47,gi:-20,gv:.35,oj:0,br:0,boca:0,o1:-118,o2:-132,cr:[190,1],co:[186,.62],buf:4,tz:1,fr:0,jet:1,col:1,aire:1};
/* carriles por donde se van los pedazos: [tipo, desde, hasta, giro, desfase, tamaño] */
var CARR=[[0,[112,52],[8,30],-160,.12,.66],[2,[170,206],[70,226],-120,.42,.8],[3,[96,50],[8,64],200,.62,.7],[1,[190,190],[96,216],-200,.86,.62],[5,[96,40],[30,8],260,.8,.7],[4,[60,120],[8,112],-60,.3,.6]];
function estela(p,t){p.trozos=CARR.map(function(c){var u=mod(t+c[4],1),k=u<.18?u/.18:u>.66?(1-u)/.34:1,e=pw(u,1.25);return[c[0],c[1][0]+(c[2][0]-c[1][0])*e,c[1][1]+(c[2][1]-c[1][1])*e-sin(u*PI)*(c[0]?8:0),c[3]*u,c[5]*k]});
 p.fallas=[[.55,86,14],[.05,30,40],[.3,150,210]].map(function(c,i){var u=mod(t+c[0],1);return[c[1]-u*34,c[2],mod(fl(u*6)*.37+i*.21,1),u<.1||u>.8?.4:.8,u<.15||u>.7?3:5]})}
function dib2(G,p,m){var f=m.f,w=m.w;m.d=m.r(function(z){return[z.x,z.y]},.7,.3);
 /* lo que se va quedando atrás: cada pedazo hace su recorrido completo en la vuelta */
 if(p.antes)p.antes(G,p);(p.trozos||[]).forEach(function(z){pedazo(G,z[0],z[1],z[2],z[3],z[4])});(p.fallas||[]).forEach(function(z){falla(G,z[0],z[1],z[2],z[3],z[4])});
 var y=Object.assign({},p);y.cola=function(G,b){if(p.col)colaH(G,b,m,{k:p.col,a:p.cola||0})};
 y.atras=function(G,R){crinH(G,R,m,0,{k:p.aire,a:p.crA||0})};
 y.medio=function(G,R){equipo(G,p,R,m);crinH(G,R,m,1,{k:p.aire,a:p.crA||0});if(p.tz)collera(G,p,R);if(p.cinta!==0)cintaPecho(G,p,R,m);var z=R.B(-60,-30);mono(G,z[0],z[1],.62,-30+(m.d[1]||0)*1.5+4*sin(w),"ro")};
 var R=yegua(G,y);kevin2(G,p,R,m);if(p.fx)p.fx(G,p,R,m);return R}
/* la cinta que rompió con el pecho, ondeando hacia atrás por debajo de la panza */
function cintaPecho(G,p,R,m){var a=R.B(70,-6),b=R.B(58,20),d=m.d,w=m.w;meta(G,blando([[a[0]+2,a[1]-6,4.6],[b[0]+3,b[1]-3,5],[b[0]-30,b[1]+14,5],[b[0]-62,b[1]+10,5],[b[0]-94,b[1]+30,5],[b[0]-122,b[1]+34,4.6],[b[0]-146,b[1]+50,4]],w,d,5,4,0).map(function(q){return[q[0],mn(220-q[2]+(q[0]%3)*.3,q[1]),q[2]]}),{som:[2,3],k:2,g:-w})}
/*@/F2*/
var MAT3=Object.assign({},MAT,{ye:"#3b1b45 #78386c #b9628e #e695a4 #fbc8b4 #fff2dc",hx:"#7fe6f8 #070b26 #0b1a52 #11318a #1c66d6 #37b8f2"});delete MAT3.at;delete MAT3.ma;
/* mueve un bloque de la imagen, como cuadro trabado */
C.corre=function(x0,y0,w,h,dx,dy,copia){var L=[],s=this,x,y,i;for(y=mx(0,y0);y<mn(H,y0+h);y++)for(x=mx(0,x0);x<mn(W,x0+w);x++){i=y*W+x;L.push([x,y,s.r[i],s.t[i],s.f[i]]);if(!copia)s.r[i]=0}L.forEach(function(q){var X=q[0]+dx,Y=q[1]+(dy||0);if(q[2]&&X>=0&&Y>=0&&X<W&&Y<H){i=Y*W+X;s.r[i]=q[2];s.t[i]=q[3];s.f[i]=q[4]}});return s};
/* daña: cambia de material lo que cae en la zona. Ropa y cuerpo → líneas encendidas sobre fondo oscuro; piel y pelo → holograma */
C.dana=function(zona){var hx=this.id.hx,h2=this.id.h2,pi=this.id.pi,pe=this.id.pe;for(var y=0,i=0;y<H;y++)for(var x=0;x<W;x++,i++){var r=this.r[i];if(!r||r===h2||r===hx||this.f[i]||!zona(x,y))continue;if(r===pi){this.r[i]=h2}else if(r===pe){this.r[i]=hx;this.t[i]=mn(3,this.t[i]+1)}else this.r[i]=hx}};
/* costillas de malla en el marco local: L=[[u0,v0],[u1,v1],[u2,v2]]… */
function malla(G,fr,L,m,t){L.forEach(function(P){G.ln(fr.P(P),"h2",t||3,m)})}
function anillos(G,J,L,m,n,t){for(var i=0;i<J.length-1;i++)for(var j=1;j<=n;j++){var u=j/(n+1),a=perfil(J,L).length,p=mez(J[i],J[i+1],u),d=[J[i+1][0]-J[i][0],J[i+1][1]-J[i][1]],l=hy(d[0],d[1])||1;d=[d[0]/l,d[1]/l];G.ln([[p[0]+d[1]*14,p[1]-d[0]*14],[p[0]+d[0]*2.5,p[1]+d[1]*2.5],[p[0]-d[1]*14,p[1]+d[0]*14]],"h2",t||3,m)}}
/* ventanita rota: escudo. tipo: ojo, dormido, puntos, nieve */
function ventanita(G,x,y,w,h,a,tipo,o){o=o||{};var q=mar(x,y,a),W2=w/2,H2=h/2,i,m=poli(q.P([[-W2,-H2],[W2-6,-H2],[W2-2,-H2+5],[W2,-H2+3],[W2,H2-7],[W2-5,H2-3],[W2-3,H2],[-W2,H2],[-W2,2],[-W2+3,-1],[-W2,-4]]));
 G.pz(m,"cr",4,{som:0,li:["ja",0],lu:[-1,-1,5],so:[1,1,2]});G.p(inter(poli(q.P([[-W2+1,-H2+1],[W2-1,-H2+1],[W2-1,-H2+5],[-W2+1,-H2+5]])),m),"ro",3);[0,1].forEach(function(i){var z=q(-W2+4+i*4,-H2+3);G.p(elip(z[0],z[1],1.2,1.2),i?"am":"cr",4)});
 var n=inter(poli(q.P([[-W2+3,-H2+6],[W2-3,-H2+6],[W2-3,H2-3],[-W2+3,H2-3]])),m);G.pz(n,"hx",1,{som:0,li:["ja",1]});var c=q(0,1.5);
 if(tipo==="ojo"){G.p(inter(fig(q.P([[-W2+4,2,1],[-3,-H2+8],[4,-H2+8],[W2-4,2,1],[3,H2-5],[-4,H2-5]])),n),"cr",4);G.p(inter(elip(c[0]+(o.mx||0),c[1],4.4,4.8),n),"am",2);G.p(inter(elip(c[0]+(o.mx||0),c[1]+1,3,3.2),n),"am",4);G.p(elip(c[0]+(o.mx||0),c[1],1.7,2.6),"pe",0);G.ln(q.P([[-W2+4,1],[-3,-H2+8],[4,-H2+8],[W2-4,1]]),"pe",0,n)}
 else if(tipo==="dormido"){[-1,1].forEach(function(e){var z=q(e*w*.21,0);G.p(inter(poli([[z[0]-4,z[1]],[z[0]+4,z[1]],[z[0]+4,z[1]+4],[z[0]-4,z[1]+4]]),n),"h2",4);G.p(inter(poli([[z[0]-5,z[1]-1],[z[0]+5,z[1]-1],[z[0]+5,z[1]+1],[z[0]-5,z[1]+1]]),n),"h2",5);G.p(poli([[z[0]-1,z[1]+1],[z[0]+1,z[1]+1],[z[0]+1,z[1]+4],[z[0]-1,z[1]+4]]),"hx",1)});G.ln([q(-3,H2-6),q(3,H2-6)],"h2",4,n,1)}
 else if(tipo==="puntos")for(i=-1;i<2;i++){var z=q(i*6,1);G.p(poli([[z[0]-1.6,z[1]-1.6],[z[0]+1.6,z[1]-1.6],[z[0]+1.6,z[1]+1.6],[z[0]-1.6,z[1]+1.6]]),"h2",5)}
 else for(i=0;i<7;i++){var v=-H2+8+i*3,b=hs(i,w)*.5;G.p(inter(poli(q.P([[-W2+4+b*w*.5,v],[W2-4-hs(w,i)*w*.4,v],[W2-4-hs(w,i)*w*.4,v+1.6],[-W2+4+b*w*.5,v+1.6]])),n),i%3?"h2":"ro",i%2?3:4)}
 G.ln(q.P([[W2-4,-H2+6],[W2*.35,-H2*.1],[W2*.5,H2*.2],[W2*.1,H2-3]]),"cr",3,n,1)}
/*@F3*/
/* ================= FASE 3 · ARCHIVO DAÑADO =================
   Centauro: del mismo tronco salen Kevin y el cuello de La Potra. Un corte en escalera parte la imagen: de un lado sigue siendo pastel,
   del otro es flama de hidrógeno y está corrida unos pixeles. */
/* cabeza grande: el mismo Kevin, con más pixeles en los ojos */
var OJ3=[[
 "...cccccccc..",
 "..cbbbbbbbbc.",
 ".cbbbbbbbbbbc",
 "abbbbbbbbbbba",
 "aabbbbbbbbbaa",
 ".aaaaaaaaaaaa",
 ".avvihpiivwa.",
 "..vwillliwv..",
 "...wwiiiww...",
 "....ooooooo..",
 ".....oooo...."],[
 ".............",
 ".............",
 "...cccccccc..",
 "..cbbbbbbbbc.",
 ".cbbbbbbbbbbc",
 "abbbbbbbbbbba",
 "aabbbbbbbbbaa",
 ".aaaaaaaaaaa.",
 "...aaaaaaa...",
 "....ooooooo..",
 ".....oooo...."],[
 "...cccccccc..",
 "..aaaaaaaaaa.",
 ".aaaaaaaaaaaa",
 "aavvwwwwwwwaa",
 ".avwihhpiwwva",
 ".avwihppiwwa.",
 ".avwilppiwwa.",
 "..vwwillwwv..",
 "...aawwwaa...",
 "....ooooooo..",
 "............."]],
 OL3=[[
 ".ccccccc.",
 "cbbbbbbbc",
 "bbbbbbbbb",
 "abbbbbbba",
 "aaaaaaaaa",
 ".vihpiva.",
 ".wwillv..",
 "..wiiw...",
 "..oooo...",
 "...oo...."],[
 ".........",
 ".........",
 ".ccccccc.",
 "cbbbbbbbc",
 "bbbbbbbbb",
 "abbbbbbba",
 ".aaaaaaa.",
 "..aaaaa..",
 "..oooo...",
 "...oo...."],[
 ".ccccccc.",
 ".aaaaaaa.",
 "aaaaaaaaa",
 "avwwwwwva",
 ".wihppwa.",
 ".wippplw.",
 ".wilppww.",
 ".vwilwv..",
 "..aaaa...",
 "..oooo..."]];
/* o.oj 0 a media asta 1 cerrado 2 abierto · o.boca 0 plana 1 «o» 2 chueca 3 dientes */
function cabeza3(G,x,y,a,o){var k=1.3,h=mar(x,y,a,k),m,p,q=o.oj||0;
 G.pz(tub(h.R([[-3,8,7],[-5,24,8]])),"pi",2,{som:0});G.p(tub(h.R([[0,14,6],[-3,19,6]])),"pi",1);if(o.atras)o.atras(h);
 m=fig(h.P([[-12,-6],[-10,-14],[0,-17],[9,-13],[12.4,-6],[11.8,-1],[13,3],[12,8],[9.6,13],[6,17],[1,18],[-4,15],[-9.6,9],[-13,2]]));G.pz(m,"pi",3,{som:0});
 G.p(inter(fig(h.P([[-14,-4],[-9,-4],[-8,5],[-4,11],[1,14.6],[4,19],[0,21],[-8,17],[-15,6]])),m),"pi",2);G.p(inter(fig(h.P([[0,18,1],[1.4,15.4],[5,14.8],[8,16,1],[3,21]])),m),"pi",2);
 G.p(inter(fig(h.P([[-3,-12],[8,-13],[12,-7],[10,-5.4],[2,-7]])),m),"pi",4);G.p(inter(fig(h.P([[8.4,5.8],[12.6,3.4],[12.6,7],[10,9.4]])),m),"pi",4);G.p(inter(fig(h.P([[-6,7.6],[0,6],[3,7.8],[0,10.4],[-4,10]])),m),"pi",4);
 m=fig(h.P([[-14.4,-2],[-11,-3],[-8.6,1],[-9.6,7],[-12,8.6],[-15,4]]));G.pz(m,"pi",3,{som:0,so:[1,1,2]});G.ln(h.P([[-12.6,0],[-11,2],[-12,5]]),"pi",1,m);
 p=h(-7.4,-4.6);G.se(p[0],p[1],OJ3[q],KO);p=h(5.4,-4.6);G.se(p[0],p[1],OL3[q],KO);
 G.ln(h.P([[4.4,.6],[4.2,4]]),"pi",2);G.p(poli(h.P([[5,1.6],[7.4,1.6],[10,7.4],[8.6,9],[4.6,8.8]])),"pi",4);G.ln(h.P([[3.6,6.6],[3.6,9]]),"pi",2);G.ln(h.P([[4.4,10],[7,10],[9.6,9.4]]),"pi",1);p=h(7.6,5.6);G.p(poli([[p[0],p[1]],[p[0]+2,p[1]],[p[0]+2,p[1]+3],[p[0],p[1]+3]]),"pi",5);
 if(!o.boca){G.ln(h.P([[0,13.4],[5,13],[9.4,12.6]]),"pi",0);G.ln(h.P([[3.4,15],[7,14.8]]),"pi",2);G.ln(h.P([[3,11.8],[7,11.6]]),"pi",2);p=h(-.8,12.8);G.px(fl(p[0]),fl(p[1]),"pi",1)}
 pelo(G,h,o);var c=o.ceja||0;p=h(-7.4,-8.6);G.se(p[0],p[1]-c,["....aaaaaaaa",".aaaaaaaaaab","bbbbbbbbbbb.",".bbbbb......"],{a:["pe",1],b:["pe",0]});p=h(5.4,-8.2);G.se(p[0],p[1]-c,["aaaaaaaa.",".aaaaaaab","..bbbbbbb"],{a:["pe",1],b:["pe",0]});
 if(o.boca)bocaK(G,h,o.boca);return h}
function ocho3(){}
/* ruido suave que cierra en la vuelta: u,v en pixeles, w fase */
function flujo(x,y,w){return sin(x*.13+y*.05+sin(y*.09-w)*1.7)*.55+sin(y*.17+x*.07-w*1)*.45}
/* EL CORTE. c: puntos [x,y] de arriba a abajo · d: corrimiento de la mitad rota · w fase. Escalera de escalones de 8 */
function linea(c){var L=new Int16Array(H+80),y;for(y=0;y<H+80;y++){var yy=fl((y-40)/8)*8+4,i;for(i=1;i<c.length-1&&c[i][1]<yy;i++);var a=c[i-1],b=c[i],t=(yy-a[1])/(b[1]-a[1]);L[y]=rd((a[0]+(b[0]-a[0])*t)/3)*3}return function(y){return L[mx(0,mn(H+79,fl(y)+40))]}}
/* q: pedazos que ya son de un lado (sd 1 roto, 2 pastel) sin importar por dónde pase el corte */
C.parte=function(c,d,w,sa){var X=linea(c),s=this,A=this.r,B=this.t,S=this.sd,n=W*H,E=new Uint8Array(n),R=new Uint8Array(n),T=new Uint8Array(n),x,y,i,hr=this.id.h2;
 for(y=0;y<H;y++){var l=X(y);for(x=0;x<W;x++){i=y*W+x;if(A[i]&&(S[i]===1||(S[i]!==2&&x>=l))&&(!sa||hs(fl(x/12)+3,fl(y/9))>=sa))E[i]=1}}
 for(y=0;y<H;y++)for(x=0;x<W;x++){i=y*W+x;if(!E[i])continue;var r=A[i],t=B[i],D=9,j,l=X(y);
   for(j=1;j<4;j++)if((x+j<W&&!E[i+j])||(y>=j&&!E[i-j*W])||(y+j<H&&!E[i+j*W])||(x>=j&&x-j!==l-1&&!E[i-j])){D=j;break}var up=(y>0&&!E[i-W])||(x>0&&!E[i-1]);
   var z=flujo(x,y,w);if(r!==hr){t=t===0?0:t>=5?4:t>=4?3:t>=3?2:1;if(t){if(z>.45)t++;if(z<-.62&&t>1)t--}else if(z>.75)t=1;if(D===1)t=up?5:4;else if(D===2)t=mx(t,up?4:3)}
   var a=x+d[0],b=y+d[1];if(a>=0&&b>=0&&a<W&&b<H){R[b*W+a]=1;T[b*W+a]=t}}
 for(i=0;i<n;i++)if(E[i])A[i]=0;for(i=0;i<n;i++)if(R[i]){A[i]=hr;B[i]=T[i];this.f[i]=0}
 /* filo: canto claro del lado pastel y canto encendido del lado roto, solo donde de veras pasa el corte */
 for(y=0;y<H;y++){x=X(y);i=y*W+x;if(x<2||x>=W-9)continue;if(E[i]){for(var g=1;g<=2;g++)if(!R[i-g]&&A[i-g]&&A[i-g]!==hr)this.px(x-g,y,"cr",g===1?5:4);var u=x+d[0],v=y+d[1];if(v>=0&&v<H&&R[v*W+u]){this.px(u,v,"h2",5);if(R[v*W+u+1])this.px(u+1,v,"h2",4)}}}
 return X};
/* el ojo del otro lado: no parpadea, y mira de más */
function ojoE(G,x,y,k,mx_,my,cie){if(cie){G.pz(tub([[x-5*k,y,1.2],[x,y+1.4,1.4],[x+5*k,y,1.2]]),"h2",5,{som:0,li:["hx",1]});return}G.pz(elip(x,y,6.6*k,6*k),"hx",1,{som:0,li:["h2",5]});G.p(menos(elip(x,y,5*k,4.6*k),elip(x,y,3.6*k,3.2*k)),"h2",3);G.pz(elip(x+mx_,y+my,2.2*k,2.2*k),"h2",5,{som:0,li:["h2",4]});G.p(elip(x+mx_,y+my,1,1),"hx",1)}
/* cuadritos que se desprenden del corte y suben */
function desprende(G,X,d,w,ys){ys.forEach(function(y0,i){var t=mod(w/TAU+i*.37,1),y=y0-t*16,x=X(y0)+d[0]+2+t*(12+i%3*7),k=rd((1-t)*(i%2?6:4)+1);if(k<2)return;var P=function(a,b,c,r,t){G.p(poli([[rd(a),rd(b)],[rd(a)+c,rd(b)],[rd(a)+c,rd(b)+c],[rd(a),rd(b)+c]]),r,t)};P(x,y,k,i%3===1?"cr":"h2",i%3===1?4:4);if(k>4)P(x+1,y+1,k-2,i%3===1?"ro":"h2",i%3===1?3:2)})}
/* halo de turbina en perspectiva: aro con focos y tres palas grandes */
function halo(G,c,gi,L,o){o=o||{};var i,z,ky=o.k||.72,g=(o.g||-8),A=[["ja","cr",0],["ja","cr",1],["ja","cr",2]],E=function(a,r){var x=cos(a)*r,y=sin(a)*r*ky,q=g*RD;return[c[0]+x*cos(q)-y*sin(q),c[1]+x*sin(q)+y*cos(q)]};
 A.forEach(function(q){pala(G,c,-90+gi+q[2]*120,L,L*.25,ky,g+90,{r:q[0],pu:q[1],t:q[0]==="ja"?3:4})});
 if(o.v)[0,120,240].forEach(function(z){[[1,.62,62,2],[.99,.72,44,3],[.98,.86,24,5]].forEach(function(q){var P=[],n=10,j,a1=gi+z,a0=a1-q[2]*o.v;for(j=0;j<=n;j++)P.push(E((a0+(a1-a0)*j/n)*RD,L*q[0]));for(j=n;j>=0;j--)P.push(E((a0+(a1-a0)*j/n)*RD,L*(q[0]+(q[1]-q[0])*pw(j/n,.7))));G.p(poli(P),"ja",q[3])})});
 var r=o.r||44,m=menos(elip(c[0],c[1],r+4,(r+4)*ky,g),elip(c[0],c[1],r-3,(r-3)*ky,g));G.pz(m,"cr",3,{so:[1,2,2],lu:[-1,-2,5]});for(i=0;i<18;i++){z=E((i*20+mod(gi,20))*RD,r+.4);foco(G,z[0],z[1],2.1,mod(i+(o.t||0),3)!==0)}}
var K3={x:112,y:149,a:-37,k:.84,pl:1.05,plt:.84,cp:.74,cz:0,nl:1.4,c1:-60,c2:-30,ca:8,kh:1.1,bo:24,or:-30,gr:0,ojo:0,pa:[[108,66,46,24],[96,4,-20,-44]],rs:[12,9,11,11],
 ip:[[64,213,10,16,0],[116,213,4,12,0]],T:[8,23,-84,1.08],hd:[8,-15,4],oj:0,boca:0,ceja:0,o1:-66,o2:-108,cr:[184,1.05],
 mano:[-13,-13],codo:-1,gi:-20,hl:[132,78],hL:98,ht:0,sep:[5,-4],mira:[2,0],oE:1,
 v1:[26,60,-9,1],v2:[22,120,6,1],v3:[232,194,8,1],fu:1,col:1,tz:0};
function kevin3(G,p,R,m){var W0=R.w,T=mar(W0[0]+p.T[0],W0[1]+p.T[1],p.T[2],p.T[3]),n=T(51,1),hd=[n[0]+p.hd[0],n[1]+p.hd[1]],M,J,w=m.w,k=p.T[3];R.T=T;R.hd=hd;
 var d=m.r(function(z){return[z.x+z.T[0]+z.hd[0]+sin(-z.T[2]*RD)*0+cos(z.T[2]*RD)*51,z.y+z.T[1]+z.hd[1]+sin(z.T[2]*RD)*51]},.7,.28);
 /* faldones: nacen del lomo, así los dos son uno */
 M=fig(T.P([[10,-15],[3,-20],[-10,-27],[-17,-15],[-24,-5],[-17,3],[-20,14],[-8,24],[8,18]]));G.pz(M,"sa",2,{som:[2,4]});G.p(inter(fig(T.P([[9,-16],[-4,-22],[-12,-25],[-15,-12],[-2,-10],[7,-4]])),M),"sa",3);G.p(ori(M,0,2),"am",4);G.ln(T.P([[6,-6],[-6,-7],[-19,-7]]),"sa",0,M);G.ln(T.P([[6,6],[-8,7],[-16,5]]),"sa",0,M);
 sacoSent(G,T);gafete(G,T(18,3),4+(m.d[0]||0));
 R.h3=cabeza3(G,hd[0],hd[1],p.hd[2],{oj:p.oj,boca:p.boca,ceja:p.ceja,atras:function(h){crinK(G,h(-8,-13),p.cr[0],p.cr[1],0,{d:function(P,i){return blando(P,w,d,5,3.2,i*.9)}})}});
 var h=R.h3,oe=m.r(function(z){return[z.hd[1]*2+z.y+z.T[2]*.5,0]},1,.25)[0]*1.6;orejaK(G,h(5,-19.4),p.o1+oe,22,1,-1);orejaK(G,h(-6,-19.4),p.o2+oe,25,0,1);G.pz(tub(h.R([[-14,-10,1.2],[-10,-18,1.4],[-1,-21.6,1.4],[8,-20,1.3],[13,-14,1]])),"ro",3,{som:0,li:["pe",0],lu:[0,-1,4]});
 M=fig(T.P([[55,-8],[51,-1],[49,10],[42,18],[36,13],[38,2],[42,-10],[49,-14]]));G.pz(M,"ro",3,{so:[1,2,2],lu:[-1,-2,4]});G.ln(T.P([[49,-9],[44,0],[43,12]]),"ro",1,M);
 /* brazo cercano */
 var s=T(38,-9),b=[s[0]+p.mano[0]*1,s[1]+p.mano[1]];if(p.bolsa!==0){var e=[s[0]-17,s[1]+26];b=T(5,-2)}else e=dobla(s,b,27,27,p.codo);
 var z=function(L){return L.map(function(q){return[q[0],q[1],q[2]*1.08,q[3]*1.08]})};J=[s,e,b];M=mangaF1(G,J,z([[0,-.25,7,8],[0,0,10,9],[0,.5,8.6,8.6],[0,.96,8,8.6],[1,.4,8,8],[1,1,6.6,6.6]]),{S:z([[0,-.2,10,-3],[0,.5,10,-2],[0,.96,10,-2],[1,.5,10,-1],[1,1,9,0]]),Z:z([[0,-.2,0,9],[0,.3,-3,10],[0,.8,-3,9]])});cinta(G,M,s,e,.5,.66,15);G.ln([mez(s,e,.92),[e[0]+3,e[1]-6],[e[0]+8,e[1]-7]],"sa",1,M);
 if(p.bolsa!==0){puno2(G,mez(e,b,.5),mez(e,b,.86),7.6);M=fig(T.P([[9,-8],[7,8],[-3,8],[-4,-7]]));G.pz(M,"sa",3,{som:0,lu:[-1,-1,4]});G.p(ori(M,0,-2),"cr",3)}else{puno2(G,mez(e,b,.5),mez(e,b,.92),7.4);R.mn=b;mano1(G,b[0],b[1],p.pu||0,p.fg||1,1.06)}}
/* flama que se le escapa a lo ya encendido: lenguas desde puntos del cuerpo */
function lenguas(G,L,w,k){fuego(G,L.map(function(q,i){return[q[0],q[1],q[2]+4*sin(w+i*1.7),q[3]*k*(1+.16*sin(w+i*2.4)),q[4],q[5]||4,i*1.3-w]}),"h2",[1,2,3,4],{li:["h2",0]})}
/* crin viva de hidrógeno: torre de lenguas que nace en todo el cuello y la nuca y se va para arriba */
function crin3(G,R,m,k,p){var fa=p.fuA||0,N=R.N,w=m.w,L=[],d=m.d,i,q,z=[[0,-.3,214,40,8],[0,.1,226,52,10],[0,.5,238,60,11],[0,.9,246,66,12],[1,.3,254,70,12],[1,.6,250,64,11],[1,.9,262,60,10],[1,1.2,272,46,8],[1,1.5,284,34,6]];
 z.forEach(function(c,i){var a=N[c[0]],b=N[c[0]+1],l=hy(b[0]-a[0],b[1]-a[1]),p=mez(a,b,c[1]);L.push([p[0]+(b[1]-a[1])/l*6,p[1]-(b[0]-a[0])/l*6,c[2]+fa+5*sin(w+i*1.3)+mx(-24,mn(24,d[0]*.8-d[1]*.5)),c[3]*k*.86*(1+.15*sin(w*1+i*2.1)),c[4],7,i*1.35-w])});
 fuego(G,L,"h2",[1,2,3,4],{li:["h2",0]});L.forEach(function(q,i){if(i%3===1){var t=mod(w/TAU+i*.29,1),a=q[2]*RD;brasa(G,q[0]+cos(a)*q[3]*(1+t*.35),q[1]+sin(a)*q[3]*(1+t*.35),q[2],3.4*(1-t)+1)}})}
/* calza de fuego: tres lenguas que salen del menudillo hacia atrás */
function fetlock(G,L,w,k){var n=L.J.length,c=L.J[n-1],b=L.J[n-2],a=Math.atan2(b[1]-c[1],b[0]-c[0])/RD;lenguas(G,[[c[0],c[1],a-34,20,4.4],[c[0],c[1],a-10,16,4.4],[c[0],c[1],a+26,15,4]],w,k)}
function fin3(G,p,R,m,v){v(p.v1,42,32,p.t1||"ojo");v(p.v2,32,25,p.t2||"puntos");v(p.v3,42,32,p.t3||"dormido");if(p.fx)p.fx(G,p,R,m);return R}
function dib3(G,p,m){var w=m.w,wf=m.w*(E3[m.st].lz&&!E3[m.st].cy?2:1),i,z,mf;m.d=m.r(function(z){return[z.x,z.y]},.7,.3);mf=Object.assign({},m,{w:wf});
 if(p.antes)p.antes(G,p,m);halo(G,p.hl,p.gi,p.hL,{t:p.ht,g:p.hg,v:p.gv,k:p.hk});var v=function(q,a,b,t){if(q[3]>.25)ventanita(G,q[0],q[1],a*q[3],b*q[3],q[2],t,{mx:p.mira[0]*1.6})};
 var y=Object.assign({},p);y.dos=1;y.cola=function(G,b){if(p.col)colaH(G,b,mf,{k:p.col*1.05,a:p.cola||-24})};
 y.atras=function(G,R){R.w=R.B(33,-40);if(p.fu)crin3(G,R,mf,p.fu,p)};
 y.medio=function(G,R){equipo(G,p,R,m);kevin3(G,p,R,m);
  if(p.fu&&!(p.sana>=1))fetlock(G,R.pd,wf,p.fu)};
 var R=yegua(G,y);
 /* el corte sigue al cuerpo: media cara, orilla del pecho y arranque del cuello */
 var a=R.h3(3.4,0),t=R.T(12,17),b=R.B(56,2),co=[[a[0]-9,a[1]-54],[a[0],a[1]+2],[t[0],mx(t[1],a[1]+30)],[b[0],0],[0,H+30]];co[3][1]=mx(b[1],co[2][1]+16);co[4][0]=co[3][0]+8;if(p.cx)co.forEach(function(q){q[0]+=p.cx});
 if(p.pre)p.pre(G,p,R,m);if(p.sana>=1)return fin3(G,p,R,m,v);
 var X=G.parte(co,[rd(p.sep[0]),rd(p.sep[1])],wf,p.sana);desprende(G,X,p.sep,w,[22,58,96,128,150,186]);
 if(p.oE){z=R.h3(9.4,.4);ojoE(G,z[0]+p.sep[0],z[1]+p.sep[1],p.oE,p.mira[0],p.mira[1],p.oEc)}
 v(p.v1,42,32,p.t1||"ojo");v(p.v2,32,25,p.t2||"puntos");v(p.v3,42,32,p.t3||"dormido");
 (p.vs||[]).forEach(function(q){v(q,q[5]||38,q[6]||29,q[4])});if(p.fx)p.fx(G,p,R,m);return R}
function cua3(st,f,n){if(!E3[st])st="idle";var G,q=M3.p(st,f),M={f:f,n:n,st:st,w:M3.w(st,f),r:function(g,w,z){return M3.r(st,f,g,w,z)}};
 if(st==="entra"&&f<6){/* el galope se traba: mismo cuadro, cada vez más roto */G=new Cu(MAT);var z=M2.p("run",f<1?1:2);z.tz=1;z.fx=null;dib2(G,z,{f:2,n:12,st:"run",w:1,r:function(){return[0,0]}});traba(G,[.3,.5,.8,1.1,1.4,1.7][f],f*1.7+1);if(f>=1)ventanita(G,132,96+(f%2),70,46,f%2?-3:2,f<3?"puntos":"nieve");if(f>=3)mosaico(G,[0,0,0,1.02,.8,.54][f],9,0);return G.lienzo()}
 G=new Cu(MAT3);dib3(G,q,M);if(st==="entra"&&f<9)mosaico(G,[0,0,0,0,0,0,.5,.74,.95][f],5,1);if(q.tb)traba(G,q.tb,f);return G.lienzo()}
/*@/F3*/
/* ================= KEVIN ================= */
/* ojos a mano. a pestaña · b párpado · c pliegue · w blanco · v blanco en sombra · i iris · l iris claro · p pupila · h brillo · o ojera */
var OJO=[[
 "..ccccccc.",
 ".cbbbbbbbc",
 "abbbbbbbba",
 ".aaaaaaaaa",
 ".avihpivwa",
 "..willivw.",
 "...oooooo.",
 "....ooo..."],[
 "..........",
 "..ccccccc.",
 ".cbbbbbbbc",
 "cbbbbbbbbb",
 "abbbbbbbba",
 ".aaaaaaaa.",
 "...oooooo.",
 "....ooo..."]],
 OJL=[[
 ".ccccc",
 "cbbbbc",
 "abbbba",
 "aaaaaa",
 ".vihpa",
 ".will.",
 "..ooo.",
 "......"],[
 "......",
 ".ccccc",
 "cbbbbc",
 "bbbbbb",
 "abbbba",
 ".aaaa.",
 "..ooo.",
 "......"]],
 KO={a:["pe",0],b:["pi",4],c:["pi",1],w:["cr",4],v:["cr",2],i:["pi",1],l:["am",1],p:["pe",0],h:["cr",5],o:["pi",2]};
/* o: ceja, cerrado, atras(h) lo que va detrás, err ojo de error */
function cabezaK(G,x,y,a,o){o=o||{};var h=mar(x,y,a,1),m,p,q;
 G.pz(tub(h.R([[-3,8,7],[-5,24,7.5]])),"pi",2,{som:0});G.p(tub(h.R([[0,14,6],[-3,19,6]])),"pi",1);
 if(o.atras)o.atras(h);
 /* cráneo y cara: frente, cuenca, pómulo, quijada y barbilla */
 m=fig(h.P([[-12,-6],[-10,-14],[0,-17],[9,-13],[12.4,-6],[11.8,-1],[13,3],[12,8],[9.6,13],[6,17],[1,18],[-4,15],[-9.6,9],[-13,2]]));
 G.pz(m,"pi",3,{som:0});
 G.p(inter(fig(h.P([[-14,-4],[-8.4,-4],[-7,5],[-3,11],[1,14.6],[4,19],[0,21],[-8,17],[-15,6]])),m),"pi",2);
 G.p(inter(fig(h.P([[0,18,1],[1.4,15.4],[5,14.8],[8,16,1],[3,21]])),m),"pi",2);
 G.p(inter(fig(h.P([[-3,-12],[8,-13],[12,-7],[10,-5.4],[2,-7]])),m),"pi",4);
 G.p(inter(fig(h.P([[8,5.4],[12.6,3],[12.6,7],[10,9.4]])),m),"pi",4);G.p(inter(fig(h.P([[-5,7],[0,5.6],[3,7.4],[0,10],[-3.6,9.6]])),m),"pi",4);
 /* oreja humana */
 m=fig(h.P([[-14.4,-2],[-11,-3],[-8.6,1],[-9.6,7],[-12,8.6],[-15,4]]));G.pz(m,"pi",3,{som:0,so:[1,1,2]});G.ln(h.P([[-12.6,0],[-11,2],[-12,5]]),"pi",1,m);
 /* ojos */
 q=o.cerrado?1:0;p=h(-6,-4);G.se(p[0],p[1],OJO[q],KO);p=h(7,-4);G.se(p[0],p[1],OJL[q],KO);
 /* nariz: puente en sombra, punta con luz, aleta */
 G.ln(h.P([[5.4,1],[5.2,4]]),"pi",2);G.p(poli(h.P([[6,2],[8,2],[10,7.4],[8.6,9],[5,8.6]])),"pi",4);G.ln(h.P([[4.4,7],[4.2,9]]),"pi",2);G.ln(h.P([[5,10],[7,9.8],[9.4,9.4]]),"pi",1);p=h(8,6);G.px(fl(p[0]),fl(p[1]),"pi",5);G.px(fl(p[0]),fl(p[1])+1,"pi",5);
 /* boca plana y labio */
 G.ln(h.P([[1,13.4],[5,13],[9,12.6]]),"pi",0);G.ln(h.P([[3.4,14.8],[7,14.6]]),"pi",2);G.ln(h.P([[4,12],[7,11.8]]),"pi",2);p=h(0,13);G.px(fl(p[0]),fl(p[1]),"pi",1);
 pelo(G,h,o);
 /* cejas rectas y gruesas */
 var cj=o.ceja||0;p=h(-6,-7.4-cj);G.se(p[0],p[1],["..aaaaaaa","bbbbbbbbb",".bbbb...."],{a:["pe",1],b:["pe",0]});p=h(7,-7);G.se(p[0],p[1],["aaaaaa",".bbbbb"],{a:["pe",1],b:["pe",0]});
 return h}
/* lacio y corto: a los lados al ras, arriba mechones rectos que caen al frente */
function pelo(G,h,o){var m=fig(h.P([[-8.6,3,1],[-9.4,-3],[-12,-3],[-13.4,4,1],[-16,-3],[-15.4,-13],[-9,-20],[1,-22],[10,-18.6],[14,-12],[14,-5,1],[12,-9],[10.6,-7.6,1],[8,-11.4],[5,-8.4,1],[2,-11.6],[-2,-7.6,1],[-3.4,-11.4],[-7,-6.4,1],[-8.4,-9]]));
 G.pz(m,"pe",2,{som:[1,2]});
 G.p(inter(fig(h.P([[-15,-4,1],[-13,-11],[-8,-16],[-6,-13],[-9,-8],[-11,-2,1]])),m),"pe",1);
 var M=[[[-9,-19],[-9,-13],[-7,-7.4]],[[-3,-21],[-3.4,-14],[-2,-8.6]],[[3,-21],[3.6,-15],[5,-9.4]],[[8,-19],[9.4,-14],[10.6,-8.6]]];
 [[[-7,-18],[-3,-20.4],[-4,-14],[-5.4,-11]],[[-1,-20.6],[3,-21],[3,-15],[1,-12.4]],[[5,-20],[8,-18.6],[8.6,-14],[7,-12.6]]].forEach(function(z){G.p(inter(fig(h.P(z)),m),"pe",3)});
 [[[-6.4,-17.6],[-3.4,-19],[-4.4,-15.4]],[[-.4,-19.4],[2.8,-19.4],[2,-15.4]],[[5.4,-18.6],[7.8,-17.4],[7.8,-14.8]]].forEach(function(z){G.p(inter(fig(h.P(z)),m),"pe",4)});
 M.forEach(function(z){G.ln(h.P(z),"pe",0,m)});return m}
/* orejas de caballo del disfraz: hoja ancha con la punta hacia adentro. e: hacia dónde engancha */
function orejaK(G,b,a,L,l,e){e=e||1;var q=mar(b[0],b[1],a);G.baja=l||0;var m=fig(q.P([[-3,-3.6],[L*.22,-4.4],[L*.5,-5.6],[L*.78,-3.6*(e>0?1.1:.7)],[L,e*1.6,1],[L*.8,3.8],[L*.5,5.4],[L*.2,4.2],[-3,3.6]]));G.pz(m,"ye",3,{so:[1,2,2]});G.p(ori(m,-1,-1),"ye",4);G.p(inter(fig(q.P([[2,-1.6],[L*.42,-3],[L*.86,e*.6],[L*.5,2.6],[3,2]])),m),"ye",1);G.p(inter(fig(q.P([[4,0],[L*.42,-1.2],[L*.7,e*.4],[L*.45,1.8]])),m),"ro",2);
 G.baja=0}
/* diadema con sus dos orejas; a1, a2: ángulo de cada oreja */
function orejasK(G,h,a1,a2){orejaK(G,h(5,-20),a1,18,1,-1);orejaK(G,h(-6,-20),a2,20,0,1);G.pz(tub(h.R([[-14,-10,1.2],[-10,-18,1.4],[-1,-21.6,1.4],[8,-20,1.3],[13,-14,1]])),"ro",3,{som:0,li:["pe",0],lu:[0,-1,4]})}
/* mechón: lengua con lado de sombra, banda de luz y hebras. o: t tono · br brillo [de,a] · pun [rampa,u] punta teñida · h hebras [v,u0,u1] */
function mecha(G,P,r,o){o=o||{};var m=tub(P),t=o.t||3;G.pz(m,r,t,{som:o.som||0,li:[r,o.l==null?0:o.l]});var f=function(a,b,c,d){return m.fil(function(x,y,i){return m.v[i]>=a&&m.v[i]<=b&&m.u[i]>=c&&m.u[i]<=d})};
 G.p(f(.34,1,0,1),r,t-1);G.p(f(.4,1,0,.16),r,t-2);G.p(f(-.86,-.3,.12,.7),r,t+1);if(o.br)G.p(f(-.72,-.36,o.br[0],o.br[1]),r,5);
 if(o.pun)m.cada(function(x,y,i){var u=m.u[i]+.06*sin(m.v[i]*6);if(u>o.pun[1])G.px(x,y,o.pun[0],m.v[i]>.2?2:m.v[i]<-.3?4:3)});
 var E=m.eje;(o.h||[[0,.05,.8]]).forEach(function(z){var Q=[];E.forEach(function(e,i){var u=i/(E.length-1);if(u<z[1]||u>z[2])return;var a=E[mx(0,i-1)],b=E[mn(E.length-1,i+1)],l=hy(b[0]-a[0],b[1]-a[1])||1;Q.push([e[0]-(b[1]-a[1])/l*e[2]*z[0],e[1]+(b[0]-a[0])/l*e[2]*z[0]])});if(Q.length>1)G.ln(Q,r,z[3]||t-1,m,1)});return m}
/* cola alta de crin: masa de mechones con raíz común. v: viento (vaivén) */
function crinK(G,c,a,k,v,o){var q=mar(c[0],c[1],a,k),w=v||0;o=o||{};[
 [[2,2,5],[16,14+w,6],[34,24+w,5],[50,20+w,3],[62,27+w,.4]],
 [[0,3,6],[20,6+w,8.6],[42,12+w,8],[62,7+w,5],[80,13+w,.4]],
 [[0,-3,5],[18,-9-w,6.6],[36,-9-w,6],[52,-17-w,4],[66,-15-w,.4]],
 [[0,-1,6],[20,-4,9],[44,-1+w,8.4],[66,-9+w,5.4],[88,-5+w,.4]],
 [[4,-6,3],[20,-15-w,3.6],[32,-17-w,2.6],[44,-25-w,.4]]].forEach(function(z,i){var R=q.R(z);if(o.d)R=o.d(R,i);mecha(G,R,o.r||"cn",{br:i===3?[.2,.46]:i===2?[.16,.3]:null,pun:[o.pun||"ro",i===3?.76:.7],h:i===3?[[-.1,.05,.86],[.42,.1,.7]]:i===4?[]:[[.05,.08,.8]]})})}
/* mano cerrada sobre un palo: b centro, a ángulo del palo */
function puno(G,b,a){var q=mar(b[0],b[1],a,1,1),i;G.pz(fig(q.P([[-7,-6],[4,-6.5],[7,-2],[7,4],[2,7],[-6,6]])),"pi",3,{so:[-1,2,2]});for(i=0;i<4;i++){var d=tub(q.R([[-5.4+i*3.6,-5,1.9],[-5+i*3.6,1,2.1],[-5.6+i*3.6,5,1.8]]));G.pz(d,"pi",3,{som:0,li:["pi",1]});G.p(ori(d,-1,-2),"pi",4)}var t=tub(q.R([[-8,-3,2.2],[-3,-7.6,2.2],[3,-7,1.9]]));G.pz(t,"pi",3,{som:0,li:["pi",1],lu:[-1,-1,4]})}
/* manga o pierna con perfil: S sombra, Z luz */
function miembro(G,J,L,r,o){o=o||{};var m=fig(perfil(J,L));G.pz(m,r,o.t||3,{som:o.som==null?[2,3]:o.som});if(o.S)G.p(inter(fig(perfil(J,o.S)),m),r,2);if(o.Z)G.p(inter(fig(perfil(J,o.Z)),m),r,4);return m}
/*@E2*/
/* ================= ESTADOS · FASE 2 ================= */
/* galope: t 0–1 un tranco. e: cuánto estira · b: cuánto se mece */
function galopa(p,t,e,b){e=e==null?1:e;b=b==null?1:b;var c=function(L,u,B){var a=ciclo(L,u);return a.map(function(v,i){return B[i]+(v-B[i])*e})},A=[8,0,2,0],P=[10,-50,-10,-5,-5],s=function(d){return sin(TAU*(t-(d||0)))},k=function(d){return cos(TAU*(t-(d||0)))};
 p.pa=[c(GA,t,A),c(GA,t-.13,A)];e*=.9;p.pa.push(c(GP,t+.48,P),c(GP,t+.38,P));
 p.y-=3.4*b*k(.04)-3.4*b*cos(TAU*.04);p.a+=5*b*s();p.c1+=8*b*s(.1)+4.7*b;p.c2+=6*b*s(.16)+5*b;p.ca-=5*b*s(.12)+3.4*b;
 p.hip=[p.hip[0]+1.6*b*s(.05),p.hip[1]-2.6*b*k(.18)+2.6*b*cos(TAU*.18)];p.ta+=-4*b*s(.08)-2*b;p.hd=[p.hd[0]+1.2*b*s(.12),p.hd[1]+1.4*b*s(.2),p.hd[2]+3*b*s(.1)];p.lz+=3.4*b*s(.14)+2.6*b;p.ma=[p.ma[0],p.ma[1]+1.4*b*s(.22)];p.rs=[14-4*mx(0,s(-.02)),12-4*mx(0,s(.1)),14-4*mx(0,s(-.45)),12-4*mx(0,s(-.35))]}
function parpadea(p,f,a){if(f>=a&&f<a+2)p.oj=1}
/* dónde queda la turbina, para las estelas */
function turb(z){var B=mar(z.x,z.y,z.a,z.k),h=B(z.hip[0],z.hip[1]),T=mar(h[0],h[1],z.ta),s=T(37,1);return[s[0]+z.ma[0]+cos(z.lz*RD)*z.ll,s[1]+z.ma[1]+sin(z.lz*RD)*z.ll]}
/* barrido: cinta que engorda hacia donde va el golpe, por donde pasó P(f) */
function barrido(G,P,f0,f1,r,tonos,ra){var L=[],i,n=12;for(i=0;i<=n;i++){var q=P(f0+(f1-f0)*i/n);L.push([q[0],q[1],mx(.4,r*pw(i/n,.8))])}(tonos||[[1,2],[.72,3],[.42,5]]).forEach(function(t){G.p(tub(L.map(function(q){return[q[0],q[1],q[2]*t[0]]})),ra||"h2",t[1])})}
/* rayas de aire: [x,y,largo] tonos claros, se recorren con la vuelta */
function aire(G,L,w,o){o=o||{};L.forEach(function(q,i){var t=mod(w/TAU+i*.31,1),l=q[2]*sin(t*PI),x=q[0]-t*(o.d||70),y=q[1]+(o.v||0)*t;if(l<3)return;var a=(o.a||0)*RD,m=tub([[x,y,.4],[x+cos(a)*l*.35,y+sin(a)*l*.35,q[3]||1.3],[x+cos(a)*l,y+sin(a)*l,.4]]);G.p(m,q[4]||(i%3?"cr":"h2"),4)})}
/* polvo y chispa del casco que derrapa */
function polvo(G,c,f,e){[[8,3,5],[17,1,4],[25,4,3]].forEach(function(q,i){var t=mod(f*.5+i*.4,1),r=q[2]*(1-t*.6);if(r<1.4)return;var x=c[0]+e*(q[0]+t*12),y=c[1]+7-q[1]-t*7;G.pz(elip(x,y,r*1.3,r),"cr",i%2?3:4,{som:0,li:["cr",1],lu:[-1,-1,5]})})}
/* golpe: estrella de aire con puntas largas y cortas */
function pum(G,x,y,r,g,o){o=o||{};var P=[],i,n=o.n||9;for(i=0;i<n*2;i++){var a=(g+i*180/n)*RD,l=i%2?r*.42:r*(i%4?1:.72);P.push([x+cos(a)*l*(o.k||1),y+sin(a)*l,1])}var P2=function(k){return P.map(function(q){return[x+(q[0]-x)*k,y+(q[1]-y)*k,1]})};G.pz(poli(P),o.r||"h2",3,{som:0,li:[o.r||"h2",1]});G.p(poli(P2(.74)),o.r||"h2",4);G.p(poli(P2(.46)),o.r||"h2",5)}
/* onda de aire que avanza: media luna */
function luna(G,x,y,r,g,a,w){var P=[],i;for(i=0;i<=10;i++){var b=(a-w/2+w*i/10)*RD;P.push([x+cos(b)*r*.6,y+sin(b)*r])}for(i=10;i>=0;i--){b=(a-w/2+w*i/10)*RD;var z=r-g*sin(i/10*PI);P.push([x+cos(b)*z*.6,y+sin(b)*z])}return poli(P)}
/* cuadro trabado: renglones corridos. k 0–1 */
function traba(G,k,s){if(k<=0)return;for(var i=0;i<7;i++){var h=hs(i+fl(s*7),13),y=fl(hs(i,fl(s*31))*H),al=3+fl(h*9);G.corre(0,y,W,al,rd((h-.5)*26*k),0)}}
function hs(a,b){var h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
/* en los estados que se sostienen, los pedazos flotan en su lugar mientras dura el tramo a–b */
function tramo(f,a,b){return f<a?f:f<b?a+.35*sin(TAU*(f-a)/(b-a)):a+f-b}
var E2={
idle:{n:12,lz:1,x:function(p,f){galopa(p,f/12,1,1);estela(p,f/12);parpadea(p,f,8);p.gi+=f*10;p.gr=f*30;p.br=f>=2&&f<=5?(f-2)*7:f>5?-40:0;p.or+=f===5||f===6?14:0}},
run:{n:12,lz:1,K:[{f:0,a:-12,c1:-16,c2:-2,ca:20,ta:-17,lz:-20,cr:[184,1.04],co:[180,.66],or:-52,bo:14,crA:-8,y:141,x:114,ll:84,pl:1.08,rk:.44}],x:function(p,f){galopa(p,f/12,1.04,1.3);estela(p,f/12);p.gi+=f*20;p.gv=.7;p.gr=f*30;p.oj=0;p.col=1.12;p.fx=function(G,p,R,m){aire(G,[[250,34,60],[120,8,46],[190,222,70],[90,226,40],[262,196,44]],m.w,{d:120})}}},
tele:{n:8,v:[4,8],K:[{f:0},{f:1,x:113,y:142,a:-22},{f:3,e:"o",x:104,y:146,a:-31,c1:-74,c2:-20,ca:52,ta:-14,hip:[-32,-46],ma:[2,18],lz:-38,ll:82,or:-64,bo:0,gv:1,hd:[11,-9,10],cr:[206,.96],co:[204,.58],pa:[[84,-6,-30,-60],[96,22,-6,-30],[46,-40,22,24,4],[30,-52,10,12,0]],rs:[12,12,7,7],crA:24,ro:[18,-34],rL:60}],x:function(p,f){estela(p,tramo(f,4,8)/12);p.gi+=f*30;p.gr=f*90;if(f>=3){var j=(fl(f)%2?1:-1);p.x+=j;p.lz+=j*1.4;p.hd=[p.hd[0]-j,p.hd[1],p.hd[2]];p.pa=[p.pa[0].map(function(v,i){return v+j*(2+i*2)}),p.pa[1].map(function(v,i){return v-j*(2+i*2)}),p.pa[2],p.pa[3]]}
  p.fx=function(G,p,R,m){/* aire que la turbina se traga */if(f<2)return;var c=R.rot;for(var i=0;i<7;i++){var t=mod((f-3)/4+i*.37,1),a=(i*51+20)*RD,r=(1-t)*44+18,x=c[0]+cos(a)*r*.7,y=c[1]+sin(a)*r;G.p(tub([[x,y,1.5],[x+cos(a)*(6+9*(1-t)),y+sin(a)*(8+12*(1-t)),.4]]),"h2",t>.6?5:4)}
   if(f>=3)polvo(G,R.pt.casco,f,-1)}}},
ata:{n:12,K:[{f:0},{f:1,x:113,y:142,a:-22},{f:2,e:"o",x:104,y:146,a:-31,c1:-74,c2:-20,ca:52,ta:-14,hip:[-32,-46],ma:[2,18],lz:-38,ll:82,or:-64,bo:0,gv:1,hd:[11,-9,10],cr:[206,.96],co:[204,.58],pa:[[84,-6,-30,-60],[96,22,-6,-30],[46,-40,22,24,4],[30,-52,10,12,0]],rs:[12,12,7,7],crA:24,ro:[18,-34],rL:60},
 {f:3,e:"i",x:111,y:136,a:-14,ma:[24,10],lz:-14,ll:80,gv:1,c1:-20,c2:-4,ca:20,bo:20,ta:-14,rL:62,rk:.46,pa:[[88,84,74,60],[82,66,56,44],[-8,-46,-38,-42,-36],[2,-50,-38,-42,-38]]},
 {f:4.6,e:"o",x:114,y:139,a:-6,c1:-12,c2:2,ca:12,ta:-10,hip:[-22,-50],ma:[31,14],lz:-9,ll:62,rL:66,rk:.58,or:-64,bo:26,gv:1,hd:[12,-9,4],cr:[180,1.06],co:[178,.66],crA:-14,boca:3,pa:[[94,92,84,72],[84,74,66,54],[-22,-50,-46,-48,-42],[-10,-54,-44,-48,-44]],rs:[14,14,16,16]},
 {f:6.4,e:"l",x:114,ma:[31,14],lz:-8,rL:66,rk:.58,boca:3,pa:[[91,87,78,66],[80,68,58,46],[-24,-52,-48,-50,-44],[-12,-56,-46,-50,-46]]},{f:8.4,x:114,lz:-17,ll:70,rL:62,rk:.48,gv:.7,boca:0},{f:11.6,b:1,e:"s"}],
 x:function(p,f){estela(p,f/12);p.gi+=f<3?f*30:f<7?90+(f-3)*52:298+(f-7)*(122/5);p.gr=f*30;if(f>8)galopa(p,(f-12)/12,1,(f-8)/4);if(f<8)p.boca=f>=4&&f<8?3:0;
  p.antes=function(G,p){if(f>=3&&f<5)[2.2,1.4,.7].forEach(function(d,i){var z=M2.p("ata",f-d),c=turb(z),R=52-i*-4;G.p(menos(elip(c[0],c[1],R*.5,R,z.lz),elip(c[0]-3,c[1],R*.5-1.5-i,R-3-i*1.5,z.lz)),"h2",2+i)})};
  p.fx=function(G,p,R,m){var c=R.rot;
   if(f>=3&&f<5)[[-34,.4],[-12,.8],[16,1],[38,.5]].forEach(function(z,i){var L=46*z[1]*(f<4?1:1.3);G.p(tub([[c[0]-L-16,c[1]+z[0],.4],[c[0]-12,c[1]+z[0]*.94,2.2],[c[0]+2,c[1]+z[0]*.9,.6]]),i%2?"cr":"h2",i%2?5:4)});
   if(f>=5&&f<9){var k=f-5;[[44,12],[58,9]].forEach(function(z,i){var m=luna(G,c[0]-14+k*4,c[1],z[0]+k*5,mx(2,z[1]-k*2.6),0,128-k*20);G.p(m,"h2",i?3:4);G.p(ori(m,-2,0),"h2",5)})}
   if(f>=5&&f<7)pum(G,c[0]+8,c[1],f<6?26:20,f*23,{n:8,k:.7})}}},
/* coz: baja la cabeza, planta las manos y patea para atrás con chorro de hidrógeno */
atb:{n:12,K:[{f:0},{f:2,e:"o",x:138,y:150,a:4,c1:4,c2:30,ca:62,bo:0,or:-50,ta:-30,hip:[-24,-48],ma:[26,10],lz:-62,ll:70,rk:.36,gv:.7,hd:[9,-12,-4],oj:2,pa:[[24,6,4,0],[40,16,8,0],[62,-34,24,30,10],[48,-40,18,20,6]],rs:[8,8,7,7],iv:[[190,215,4,0],[210,212,6,0]],cola:20},
 {f:3.4,e:"i",x:146,y:146,a:14,c1:14,c2:44,ca:80,iv:[[190,215,4,0],[210,212,6,0]],pa:[[24,6,4,0],[40,16,8,0],[-30,-84,-70,-70,-70],[-12,-84,-64,-64,-64]],ta:-16,hip:[-30,-56],lz:-78,ll:62},
 {f:5,e:"o",x:152,y:139,a:23,plt:.9,c1:20,c2:52,ca:88,bo:18,or:-74,ta:-12,hip:[-34,-60],ma:[30,12],lz:-84,ll:58,rk:.28,rL:54,gv:.4,hd:[10,-10,10],oj:1,boca:3,cr:[196,.95],co:[204,.6],iv:[[190,215,4,0],[210,212,6,0]],pa:[[24,6,4,0],[40,16,8,0],[-76,-92,-94,-94,-92],[-62,-84,-88,-90,-90]],rs:[6,6,16,15],cola:34,col:1.1},{f:6.6,m:1,a:22,y:140},
 {f:8.6,x:128,y:144,a:-2,plt:1.1,c1:-10,c2:10,ca:36,bo:6,ta:-26,hip:[-26,-50],ma:[24,14],lz:-40,ll:84,rk:.46,rL:60,oj:0,boca:0,iv:[[190,215,4,0],[210,212,6,0]],pa:[[24,6,4,0],[40,16,8,0],[20,-40,0,0,0],[36,-36,8,6,0]],cola:0,rs:[10,10,12,12]},{f:11.6,b:1}],
 x:function(p,f){estela(p,f/12);p.gi+=f*30;p.gr=f*30;if(f>=9.5){p.iv=null}else if(f>=1)p.iv=[[190,215,4,0],[210,212,6,0]];if(f<1)p.iv=null;p.oj=f>=5&&f<8?1:f>=2&&f<5?2:0;p.boca=f>=5&&f<8?3:0;
  p.fx=function(G,p,R,m){var d=R.pt.casco,e=R.pt2.casco,k=f-5;if(f>=3&&f<5){[0,1].forEach(function(i){var P=[],j;for(j=0;j<=8;j++){var z=M2.p("atb",f-1.5+1.5*j/8);ES=z.k;EL=z.pl;ET=z.plt||z.pl;var B=mar(z.x,z.y,z.a,z.k),o=i?B(-38,-10):B(-46,-12),A=z.pa[2+i],q=o;[32,34,27].forEach(function(l,n){q=pol(q,A[n],l*ES*ET)});q=pol(q,A[3],12);P.push([q[0],mn(216,q[1]),mx(.4,(8-i*2)*j/8)])}G.p(tub(P),"h2",2+i);G.p(tub(P.map(function(q){return[q[0],q[1],q[2]*.5]})),"h2",5)})}
   if(f>=5&&f<9){var h=[1,.9,.55,.25][fl(k)];fuego(G,[[d[0]-4,d[1],184,34*h,8*h+1,4,1-f],[d[0]-2,d[1]-6,206,40*h,8*h+1,5,2-f],[d[0]-2,d[1]+6,160,36*h,8*h+1,5,3-f],[e[0]-2,e[1]+2,150,30*h,7*h+1,4,4-f]].map(function(q){q[3]=mn(q[3],mx(4,q[0]-3));return q}),"h2",[1,2,3,4],{li:["h2",0]});if(f<7)pum(G,mx(17,d[0]-8),d[1],f<6?17:12,f*21,{n:9})}}}},
/* helicóptero: la turbina arriba y la potra colgando, tan tranquila */
esp:{n:12,v:[4,9],K:[{f:0},{f:1.6,e:"o",y:150,a:-6,ta:-40,ma:[14,16],lz:-50,ll:70},{f:3.6,e:"r",x:128,y:160,a:-4,c1:-44,c2:-4,ca:34,bo:0,or:-8,ta:-74,hip:[-20,-44],hd:[9,-14,2],ma:[31,-19],lz:-90,ll:32,rL:72,rk:.24,gv:1,oj:0,ro:[10,-30],pie:[6,2,10],pa:[[72,-44,-58,-74],[88,-24,-46,-60],[52,-66,-6,-16,-26],[66,-58,4,-6,-16]],rs:[14,14,14,14],cr:[172,.9],co:[168,.56],cola:-30,crA:-30,codo:1},{f:8.6,m:1},{f:10,y:148,a:-8,ta:-28,ma:[24,12],lz:-42,ll:76,rk:.4},{f:11.6,b:1}],
 x:function(p,f){estela(p,tramo(f,4,9)/12);p.gi+=f*48;p.gr=f*72;if(f>=4&&f<9){var u=(f-4)/5,s=function(d){return sin(TAU*(u-(d||0)))};p.y+=3*s();p.a+=2.4*s(.2);p.pa=p.pa.map(function(A,i){return A.map(function(v,j){return v+(8+j*4)*s(i*.27+j*.08)})});p.c1+=3*s(.3);p.ca+=4*s(.4);p.lz+=2*cos(TAU*u)}p.oj7=1;
  p.fx=function(G,p,R,m){if(f<3||f>9)return;var c=R.rot,i;for(i=0;i<9;i++){var u=mod(i*.37+f/5,1),x=c[0]+(i-4)*21+(i-4)*u*5,y=c[1]+22+u*150,l=26*sin(u*PI);if(l<4||x<4||x>259)continue;G.p(tub([[x,y,.4],[x,y+l*.6,1.3],[x,y+l,.4]]),i%3?"cr":"h2",4)}for(i=0;i<6;i++){var e=i%2?1:-1,t=mod(f/5+i*.31,1),r=6*(1-t)+1.5;G.pz(elip(R.B.x+e*(34+t*62),221-t*9-(i%3)*2,r*1.3,r),"cr",3+i%2,{som:0,li:["cr",1],lu:[-1,-1,5]})}}}},
dash:{n:8,lz:1,K:[{f:0,x:115,y:141,a:-6,c1:-10,c2:3,ca:14,ta:-10,hip:[-24,-50],ma:[30,15],lz:-10,ll:71,rL:59,rk:.4,gv:1,cr:[180,1.08],co:[177,.7],or:-66,bo:22,crA:-16,buf:-2,col:1.2,hd:[12,-9,4],o1:-128,o2:-144,cola:-10}],x:function(p,f){galopa(p,f/8,1.02,1.1);estela(p,f/8);p.gi+=f*45;p.gr=f*45;p.x+=fl(f)%2?1:0;
  p.antes=function(G,p){aire(G,[[256,20,90,2.2],[170,54,80,1.8,"ro"],[120,96,70,2.2],[210,206,90,1.8],[130,222,70,2,"ro"]],TAU*f/8,{d:170})};
  p.fx=function(G,p,R,m){var c=R.rot,i;/* el aire se abre alrededor de la punta */[[-1,0],[1,0],[-1,1],[1,1]].forEach(function(z,j){var P=[],n=10,e=z[0],h=z[1]?1.35:1,g=mod(f/8*2+j*.25,1)*.18;for(i=0;i<=n;i++){var u=i/n;P.push([mn(261,c[0]+24-u*(118+z[1]*40)-g*40),c[1]+e*(10+pw(u,.55)*62*h)*(e>0?.92:.8),mx(.4,(3.4-z[1]*1.4)*sin(PI*pw(u,.6)))])}G.p(tub(P),z[1]?"cr":"h2",z[1]?5:4);if(!z[1])G.p(tub(P.map(function(q){return[q[0],q[1],q[2]*.45]})),"h2",5)});polvo(G,R.pt.casco,f*2,-1)}}},
tired:{n:10,lz:1,K:[{f:0,x:112,y:140,a:4,c1:30,c2:54,ca:80,bo:14,or:-66,ta:12,hip:[-24,-46],hd:[11,2,30],ma:[-2,40],lz:148,ll:74,codo:1,rL:50,rk:.5,gi:-90,gv:0,iv:[[156,215,0,0],[176,212,2,0]],ip:[[66,215,2,2,0],[90,212,4,4,0]],rs:[10,10,10,10],cr:[118,.74],co:[128,.5],buf:-66,col:.45,aire:.4,crA:-24,cola:-46,o1:-150,o2:-168,ro:[16,-34],pie:[8,2,14],cinta:1,boca:1,br:-40}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))};p.y+=1.8*s();p.a+=.8*s(.1);p.c1+=2.4*s(.12);p.c2+=3*s(.18);p.ca+=3*s(.24);p.bo+=6*s(.1);p.ta+=2.4*s(.08);p.hd=[p.hd[0],p.hd[1]+1.4*s(.14),p.hd[2]+3*s(.2)];p.gi+=2.4*s(.3);p.oj=f>=3&&f<8?1:0;p.oj7=f>=4&&f<6?1:0;p.trozos=[];p.fallas=[];
  p.fx=function(G,p,R,m){var u=mod(t+.2,1),q=R.h3?0:0,h=mar(R.hd[0],R.hd[1],p.hd[2])(-13,-6+u*14);if(u<.8)gotaS(G,h[0],h[1]);/* vapor de los tanques */[0,1,2].forEach(function(i){var v=mod(t+i/3,1),z=R.B(-54,-50),r=(1-v)*4+1.4;if(v<.9)G.pz(elip(z[0]-6-v*8+i*3,z[1]-v*30,r*1.2,r),"cr",3+i%2,{som:0,li:["cr",1],lu:[-1,-1,5]})})}}},
hit:{n:4,K:[{f:0,x:108,y:146,a:-22,c1:-60,c2:-36,ca:8,bo:24,or:-60,ta:-48,hip:[-26,-50],hd:[4,-14,-16],lz:-34,ll:86,ma:[20,10],cr:[172,.95],o1:-70,o2:-84},{f:1,e:"o",x:103,y:150,a:-26,c1:-68,c2:-46,ca:0,bo:30,ta:-56,hd:[2,-14,-22],lz:-38,ma:[18,12],cr:[168,.95],or:-76},{f:2,x:115,y:143,a:-9,c1:-14,c2:0,ca:32,bo:4,ta:-14,hd:[12,-8,12],lz:-18},{f:3.8,b:1}],x:function(p,f){estela(p,f/12);p.oj=f<3?1:0;p.boca=f<3?3:0;p.oj7=f<2?1:2;p.tb=[1,.55,.15,0][fl(f)];p.gi+=f*20;p.gr=f*30}},
burla:{n:12,K:[{f:0},{f:2,e:"o",y:148,a:-6,ta:-30,hip:[-24,-46],ma:[18,24],lz:-6,ll:86,c1:-20,c2:10,ca:44,m2:0,ri:[10,10]},{f:4,e:"r",x:112,y:142,a:-13,c1:-64,c2:-34,ca:4,bo:26,or:-20,ta:-64,hip:[-24,-44],hd:[9,-14,6],ma:[20,30],lz:-10,ll:92,rL:56,m2:1,ri:[36,-22],oj:0,boca:2,cr:[196,.94],co:[196,.58],ro:[14,-32]},{f:8.6,m:1},{f:10,m:1,ri:[16,0]},{f:11.6,b:1}],
 x:function(p,f){estela(p,f/12);var j=f>=3&&f<10?sin(TAU*f/3):0,t=f/6;if(f>=1&&f<11){/* piafé: brinca en su lugar con diagonales */var s=mx(0,sin(TAU*t)),c=mx(0,-sin(TAU*t));p.ip=[[78,215-c*16,2,4-c*20,-c*30],[102,212-s*16,4,6-s*20,-s*30]];p.pa=[[18+s*62,2-s*60,0-s*60,-s*70],[26+c*62,6-c*60,2-c*60,-c*70],p.pa[2],p.pa[3]];p.y-=2*ab(cos(TAU*t))}p.c2+=j*6;p.ca+=j*8;p.bo=mx(0,p.bo+j*6);p.oj7=f>=4&&f<10?1:0;p.gi+=f*10;p.gr=f*30;p.m2=f>=3&&f<11?1:0;p.boca=f>=3&&f<10?2:0;p.hd=[p.hd[0],p.hd[1]+(f>=4&&f<10?.8*sin(TAU*f/3):0),p.hd[2]];if(f>=5&&f<=7)p.br=(f-5)*8;
  p.manoF=function(G,b){copa(G,b[0]+2,b[1]-5,f,1.2)}}},
nop:{n:10,v:[3,8],K:[{f:0},{f:2.6,e:"o",x:108,y:144,a:-10,c1:-42,c2:-14,ca:34,bo:0,or:-46,ta:-34,hip:[-28,-48],ma:[30,16],lz:-8,ll:58,rL:62,rk:.86,gv:1,hd:[9,-13,2],iv:[[158,215,4,0],[178,212,10,0]],ip:[[58,215,-6,0,0],[82,212,-2,2,0]],rs:[9,9,9,9]},{f:7.8,m:1},{f:9.8,b:1}],
 x:function(p,f){estela(p,tramo(f,3,8)/12);var u=(f-3)/5,s=f>=2&&f<9?sin(TAU*u):0,c=f>=2&&f<9?sin(TAU*(u-.2)):0;p.gi+=f*48;p.gr=f*72;p.hd=[p.hd[0]+s*3,p.hd[1],p.hd[2]+s*8];p.c2-=c*6;p.ca-=c*12;p.or+=c*16;p.oj=f>=2&&f<9?1:0;if(f>=1&&f<9.4){p.iv=[[158,215,4,0],[178,212,10,0]];p.ip=[[58,215,-6,0,0],[82,212,-2,2,0]]}else p.iv=p.ip=null;
  p.fx=function(G,p,R,m){if(f<2||f>=9)return;var q=R.rot,i,j;for(i=0;i<3;i++){var g=(f*48+i*120)*RD,P=[];for(j=0;j<=9;j++){var h=g-j*.13;P.push([mn(261,q[0]+cos(h)*(p.rL+5)*.86),q[1]+sin(h)*(p.rL+5),mx(.4,2.6-j*.24)])}G.p(tub(P),i%2?"cr":"h2",i%2?5:4)}}}},
siesta:{n:10,lz:1,K:[{f:0,x:112,y:140,a:3,c1:22,c2:50,ca:76,bo:0,or:-4,ta:-174,hip:[-2,-42],hd:[-12,2,-80],ma:[4,32],sinl:1,iv:[[156,215,0,0],[176,212,2,0]],ip:[[66,215,2,2,0],[88,213,20,20,30]],rs:[10,10,10,10],cr:[96,.72],co:[60,.4],buf:-100,col:.5,aire:.42,crA:-20,cola:-52,o1:-70,o2:-96,ro:[20,-62],pie:[34,-28,34],oj:1,rienda:0,br:-40}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))};p.y+=1.8*s();p.c1+=2*s(.12);p.c2+=2.6*s(.18);p.ca+=2.6*s(.24);p.ta+=1.6*s(.08);p.hd=[p.hd[0],p.hd[1]+1*s(.12),p.hd[2]+2*s(.2)];p.ma=[p.ma[0]+2*s(.2),p.ma[1]];p.oj7=1;p.or+=f===6?18:0;p.trozos=[];p.fallas=[];
  p.antes=function(G,p){/* la turbina clavada en el piso, dando vueltas despacito */lanza(G,[238,228],-93,0,122,3.4);rotor(G,[232,102],-20+f*12,44,-4,{v:0,k:.62});buje(G,[232,102],-4,.8)};
  p.fx=function(G,p,R,m){var h=mar(R.hd[0],R.hd[1],p.hd[2]),z=h(12,8),k=.5-.5*cos(TAU*(t+.12));burbuja(G,z[0]+k*2,z[1]-3-k*8,2+k*9);globitos(G,z[0]+16,z[1]-10,t)}}},
gira:{n:10,lz:1,K:[{f:0,x:108,y:146,a:-12,c1:-40,c2:-10,ca:34,bo:14,or:-66,ta:-24,hip:[-32,-46],ma:[28,14],lz:-16,ll:80,rL:66,rk:.6,gv:1,hd:[10,-11,4],boca:3,iv:[[164,215,14,0],[184,212,20,0]],ip:[[60,215,-10,-4,0],[86,212,-6,0,0]],rs:[8,8,8,8],cr:[178,1.06],co:[176,.68],crA:-10,cola:-6,o1:-126,o2:-142}],
 x:function(p,f){estela(p,f/10);var j=fl(f)%2?1:-1;p.gi+=f*48;p.gr=f*36;p.x+=j*.8;p.lz+=j*.8;p.hd=[p.hd[0]-j*.6,p.hd[1],p.hd[2]];p.boca=3;
  p.fx=function(G,p,R,m){var c=R.rot,i,j;for(i=0;i<3;i++){var g=(f*48+i*120+30)*RD,P=[];for(j=0;j<=10;j++){var h=g-j*.14;P.push([mn(261,c[0]+cos(h)*(p.rL+6)*.6),c[1]+sin(h)*(p.rL+6),mx(.4,2.8-j*.24)])}G.p(tub(P),i%2?"cr":"h2",i%2?5:4)}
   aire(G,[[250,16,60,1.6],[236,150,70,1.8],[240,190,60],[200,8,50]],TAU*f/10,{d:-0+90});polvo(G,R.pt.casco,f*2,-1);polvo(G,R.pd.casco,f*2+1,-1)}}},
/* la ventana truena y la potra sale por el marco */
entra:{n:14,K:[{f:0,x:104,y:158,a:-36,c1:-76,c2:-30,ca:28,bo:26,or:-60,ta:-40,hip:[-28,-48],ma:[14,16],lz:-46,ll:80,gv:.8,oj:2,pa:[[90,-20,-40,-70],[104,10,-20,-40],[40,-44,16,20,6],[24,-54,8,10,0]],rs:[12,12,8,8],hd:[10,-12,6],cr:[210,1]},{f:4},{f:7,e:"o",x:120,y:128,a:-20,c1:-34,c2:-10,ca:22,bo:26,pa:[[98,92,80,64],[86,40,20,0],[-28,-56,-50,-52,-46],[-8,-60,-44,-50,-46]],rs:[14,14,16,16],ta:-24,hip:[-26,-54],ma:[24,12],lz:-20,ll:84,gv:1,cr:[186,1.05]},{f:9.4,e:"i",x:114,y:148,a:-4,c1:-14,c2:6,ca:36,bo:4,pa:[[40,30,20,0],[56,40,28,8],[20,-60,-20,-20,-30],[34,-60,-10,-10,-20]],rs:[7,7,10,10],ta:-12,hip:[-26,-46],ma:[24,18],lz:-10,hd:[11,-9,10]},{f:11,y:140,a:-13,x:115},{f:13.4,b:1}],
 x:function(p,f){p.gi+=(f-13.4)*30;p.gr=(f-13)*30;p.tz=1;if(f>=8)estela(p,(f-14)/12);p.oj=f<8?2:f<10?1:0;if(f>=10)galopa(p,(f-14)/12,mn(1,(f-9)/4),mn(1,(f-9)/4))}},
/* se va de lado, la turbina se desarma y acaban echados los dos */
ko:{n:12,K:[{f:0,x:110,y:146,a:-20,c1:-60,c2:-34,ca:10,bo:26,or:-60,ta:-48,hd:[4,-14,-16],lz:-32,ll:84,ma:[20,10],pa:[[70,10,-10,-30],[84,-10,-30,-50],[30,-40,10,12,0],[14,-52,4,6,0]]},{f:2,e:"o",x:122,y:148,a:12,c1:6,c2:24,ca:50,bo:18,ta:-6,hip:[-26,-56],hd:[12,-6,18],lz:-40,ll:70,ma:[28,6],cr:[198,.95],pa:[[34,-60,-66,-80],[52,-50,-60,-74],[-30,-70,-56,-60,-60],[-14,-70,-50,-56,-56]]},
 {f:4.4,e:"i",x:122,y:184,a:3,c1:-6,c2:16,ca:44,bo:8,ta:-40,hip:[-24,-44],hd:[9,-10,14],ma:[26,20],lz:-62,ll:44,cr:[214,.9],co:[214,.56],pa:[[78,-84,-86,-92],[88,-78,-84,-92],[78,-78,64,70,60],[86,-70,68,74,66]],rs:[8,8,8,8],ro:[18,-30],pie:[10,4,8]},{f:5.4,e:"o",y:180},{f:6.4,e:"i",y:185},
 {f:9,x:122,y:185,a:2,c1:-46,c2:-8,ca:38,bo:0,or:-10,ta:-62,hip:[-22,-40],hd:[8,-13,8],ma:[33,25],lz:-58,ll:44,cr:[116,.74],co:[130,.5],crA:20,aire:.45,col:.5,buf:-58,oj:0,cola:-30,o1:-80,o2:-128},{f:11,c1:-44,bo:12,hd:[8,-12,10]}],
 x:function(p,f){p.trozos=[];p.fallas=f<3?[[60,30,.3,.8,5],[200,180,.7,.8,5]]:[];p.tb=f<2?.6:f===4?.4:0;p.sinr=f>=3?1:0;p.gi+=f*24;p.gr=40;p.oj=f<7?1:f===8?1:0;p.boca=f<4?3:f>=10?2:0;p.oj7=f<4?2:f===9?1:f>=10?3:0;p.tz=1;p.jet=f<4?1:0;
  p.antes=function(G,p){/* palas sueltas: una clavada, dos tiradas */if(f>=3)palasKo(G,f)};
  p.fx=function(G,p,R,m){if(f>=4&&f<8){var k=f-4;[[60,221,-1],[190,221,1]].forEach(function(z){[0,1,2,3].forEach(function(i){var r=(8-i*1.6)*(1-k*.2);if(r<1.5)return;G.pz(elip(z[0]+z[2]*(k*9+i*10),z[1]-i*4-k*2,r*1.3,r),"cr",3+i%2,{som:0,li:["cr",1],lu:[-1,-1,5]})})})}
   if(f>=8){/* el moño de consolación le cae en la cabeza */var h=R.h(2,-8),y=f<10?h[1]-(10-f)*34:h[1];if(y>4)mono(G,h[0],y,.72,f<10?-20+f*4:-10,"ro")}}}}
};
/* palas que salen volando y caen. u: cuadro */
function palasKo(G,f){var t=mn(1,(f-3)/3.4),e=1-(1-t)*(1-t);[[214,60,226,196,-60,-94],[214,60,34,214,200,8],[214,60,168,220,40,-6]].forEach(function(q,i){var x=q[0]+(q[2]-q[0])*t,y=q[1]+(q[3]-q[1])*t-sin(t*PI)*(40-i*16),a=q[4]*4*(1-t)+q[5]+(f===7&&i===0?6:f===8&&i===0?-4:0);pala(G,[x,y],a,i?46:58,i?11:14,1,0,{pu:"ro",som:0})})}
function gotaS(G,x,y){G.pz(fig([[x,y-4,1],[x+2.4,y+1],[x,y+3.4],[x-2.4,y+1]]),"h2",4,{som:0,li:["h2",1]})}
/* pompitas que suben: sirven igual en espejo */
function globitos(G,x0,y0,t){[0,1,2].forEach(function(i){var u=mod(t+i/3,1),r=1.6+u*2.6;if(u>.92)return;G.pz(elip(x0+u*14+sin(u*9+i)*2.4,y0-u*30,r,r),"h2",3,{som:0,li:["h2",1]});G.p(elip(x0+u*14+sin(u*9+i)*2.4-r*.3,y0-u*30-r*.3,mx(.8,r*.3),mx(.8,r*.3)),"h2",5)})}
/* dos zetas que suben */
function zetas(G,x0,y0,t){[0,1].forEach(function(i){var u=mod(t+i*.5,1),x=x0+u*20,y=y0-u*26;if(u<.08||u>.92)return;var g=u<.45?["###",".#.","###"]:["#####","...#.","..#..",".#...","#####"];g.forEach(function(r,j){for(var a=0;a<r.length;a++)if(r[a]==="#")G.p(poli([[rd(x)+a*2,rd(y)+j*2],[rd(x)+a*2+2,rd(y)+j*2],[rd(x)+a*2+2,rd(y)+j*2+2],[rd(x)+a*2,rd(y)+j*2+2]]),"cr",5)})})}
/* copa de campeón */
function copa(G,x,y,f,k){var q=mar(x,y,8,k||1);[-1,1].forEach(function(e){G.pz(tub(q.R([[e*9,-20,1.6],[e*15,-19,1.7],[e*14,-11,1.7],[e*7,-8,1.6]])),"am",2,{som:0})});var m=fig(q.P([[-10,-24,1],[10,-24,1],[9,-14],[4,-6],[-4,-6],[-9,-14]]));G.pz(m,"am",3,{som:0,so:[2,2,2],lu:[-2,-1,4]});G.p(inter(fig(q.P([[-7,-23],[-4,-23],[-4,-12],[-6,-14]])),m),"am",5);G.pz(poli(q.P([[-2,-7],[2,-7],[2.4,-1],[-2.4,-1]])),"am",2,{som:0});G.pz(poli(q.P([[-7,-2],[7,-2],[8,3],[-8,3]])),"ma",3,{som:0,lu:[0,-1,4]});ocho(G,q,.01,"am",1);var s=mod(f,4)<2;if(s){var c=q(7,-27);G.p(poli([[c[0]-5,c[1]],[c[0],c[1]-1],[c[0]+5,c[1]],[c[0],c[1]+1]]),"cr",5);G.p(poli([[c[0],c[1]-5],[c[0]+1,c[1]],[c[0],c[1]+5],[c[0]-1,c[1]]]),"cr",5)}}
var M2=new Motor(K2,E2);
/* grietas que crecen desde un punto */
function grietas(G,x,y,k){for(var i=0;i<9;i++){var a=(i*40+hs(i,3)*24)*RD,P=[[x,y]],l=0,j;for(j=0;j<5;j++){l+=(10+hs(i,j)*12)*k;var b=a+(hs(j,i)-.5)*.9;P.push([x+cos(b)*l,y+sin(b)*l])}G.ln(P,"cr",5,function(X,Y){return G.hay(X,Y)},1);G.ln(P.map(function(q){return[q[0]+1,q[1]+1]}),"ja",0,function(X,Y){return G.hay(X,Y)},1)}}
/* estallido de la ventana: pedazos en abanico con caída */
function estalla(G,t){for(var i=0;i<15;i++){var a=(i*24+hs(i,5)*18)*RD,v=70+hs(i,9)*90,x=132+cos(a)*(70+v*t),y=112+sin(a)*(66+v*t*.8)+t*t*60,k=t>.75?(1.15-t)/.4:1;if(x<14||x>250||y<14||y>220)continue;pedazo(G,[2,1,3,0,4,5,2][i%7],x,y,i*50+t*260*(i%2?1:-1),.9*k)}}
function cua2(st,f,n){if(!E2[st])st="idle";var G=new Cu(MAT),q=M2.p(st,f);
 if(st==="entra"&&f<4){var z=Object.assign(M1.p("tele",4+f%4));z.ox=(fl(f)%2?1:-1)*f*.8;z.wr=(fl(f)%2?1.4:-1.4)*f*.6;z.tx="...";z.tp=140;z.tn=f;z.et=0;z.oj7=2;z.bo=f*8;z.H=[z.H[0]+f*4,z.H[1]-f*2,z.H[2]-f*8,z.H[3]+f*.03];z.oj=f>=2?0:0;z.rb=0;z.fx=null;dib1(G,z,{f:0,n:12,st:"idle",w:f,r:function(g,w,z){return[0,0]}});grietas(G,176,96,.35+f*.35);if(f>=2)traba(G,.5+f*.2,f);if(f===3){pum(G,160,104,88,10,{r:"cr",n:13})}return G.lienzo()}
 if(st==="entra"&&f<9)q.antes=function(G){if(f<6)pum(G,136,112,f<5?112:78,30+f*9,{r:"cr",n:13});estalla(G,(f-3.6)/5.4)};
 dib2(G,q,{f:f,n:n,st:st,w:M2.w(st,f),r:function(g,w,z){return M2.r(st,f,g,w,z)}});if(q.tb)traba(G,q.tb,f);return G.lienzo()}
/*@/E2*/
/*@E3*/
/* ================= ESTADOS · FASE 3 ================= */
/* mirada que brinca (no se desliza): lista de [cuadro,x,y] */
function mirada(p,f,L){L.forEach(function(q){if(f>=q[0])p.mira=[q[1],q[2]]})}
function flota(p,t,o){o=o||1;var s=function(d){return sin(TAU*(t-d))};p.v1=[p.v1[0]+1.6*o*s(.2),p.v1[1]+3*o*s(0),p.v1[2]+3*s(.1),p.v1[3]];p.v2=[p.v2[0]-1.4*o*s(.5),p.v2[1]+3*o*s(.36),p.v2[2]+3*s(.4),p.v2[3]];p.v3=[p.v3[0]+1.4*o*s(.8),p.v3[1]+3*o*s(.68),p.v3[2]-3*s(.7),p.v3[3]]}
/* respira y rema con las manos */
function rema(p,t,k){k=k==null?1:k;var s=function(d){return sin(TAU*(t-(d||0)))},c0=function(d){return sin(TAU*(0-(d||0)))},g=function(d){return(s(d)-c0(d))*k};
 p.y+=1.8*g(0);p.a+=-1.8*g(.06);p.c1+=-4*g(.14);p.c2+=-4*g(.2);p.ca+=4*g(.27);p.T=[p.T[0],p.T[1]+.8*g(.1),p.T[2]+2.2*g(.1),p.T[3]];p.hd=[p.hd[0]+.8*g(.2),p.hd[1]+1*g(.2),p.hd[2]+2.4*g(.24)];
 p.pa=[p.pa[0].map(function(v,i){return v+[9,16,20,22][i]*g(i*.09)}),p.pa[1].map(function(v,i){return v-[10,18,22,24][i]*g(i*.09)}),p.pa[2],p.pa[3]];p.bo+=-5*g(.3)}
/* galope de centauro */
function carrera3(p,t,k){var s=function(d){return sin(TAU*(t-(d||0)))},c=function(L,u,a){return ciclo(L,u).map(function(v,i){return v+a})};var d=function(L,u){return ciclo(L,u).map(function(v,i){return[14,-48,-10,-5,-5][i]*.2+v*.8})};p.ip=null;p.pa=[c(GA,t,8),c(GA,t-.14,8),d(GP,t+.48),d(GP,t+.37)];p.y+=-3.4*cos(TAU*t)*k;p.a+=5*s()*k;p.c1+=9*s(.1)*k;p.c2+=7*s(.16)*k;p.ca-=7*s(.12)*k;p.T=[p.T[0],p.T[1]-1.6*cos(TAU*(t-.15))*k,p.T[2]-4*s(.08)*k,p.T[3]];p.hd=[p.hd[0]+1.2*s(.14)*k,p.hd[1]+1.4*s(.2)*k,p.hd[2]+3*s(.12)*k];p.hl=[p.hl[0]-1.5*s(.2),p.hl[1]-2*cos(TAU*(t-.25))]}
var E3={
idle:{n:12,lz:1,x:function(p,f){rema(p,f/12);flota(p,f/12);p.gi+=f*10;p.ht=fl(f/2);p.or+=f===4||f===5?12:0;if(f>=7&&f<9)p.oj=1;mirada(p,f,[[0,2,0],[4,-1,-1],[6,-2,1],[9,2,1],[11,2,0]]);if(f===10){p.sep=[8,-6];p.tb=.3}if(f===5)p.t3="puntos"}},
run:{n:12,lz:1,K:[{f:0,x:90,y:144,a:-20,c1:-34,c2:-14,ca:14,T:[8,24,-74,1.08],hl:[110,86],v2:[228,34,8,1],hd:[9,-14,4],cr:[178,1.05],crA:1,bo:18,or:-50,col:1.1,cola:-14,sep:[6,-3],fuA:-26}],x:function(p,f){carrera3(p,f/12,1);flota(p,f/12);p.v3[1]+=8;p.gi+=f*20;p.ht=f;mirada(p,f,[[0,2,0],[6,2,1]]);if(f===3||f===9)p.sep=[9,-3];
  p.fx=function(G,p,R,m){aire(G,[[250,214,60],[120,226,46],[262,10,50],[200,222,40]],m.w,{d:110})}}},
tele:{n:8,v:[4,8],K:[{f:0},{f:3,e:"o",x:106,y:153,a:-47,c1:-84,c2:-56,ca:4,bo:38,or:-54,T:[8,24,-92,1.08],hd:[9,-14,8],hl:[124,82],cr:[196,1],pa:[[132,40,10,-20],[118,10,-20,-50]],sep:[8,-6],fu:1.18,mira:[2.4,1.2],v1:[29,54,-14,1.1],v2:[23,124,10,1.1],v3:[232,186,12,1.1]}],x:function(p,f){p.gi+=f*30;p.ht=f;p.t1="ojo";if(f>=2){p.t2="ojo";p.t3="ojo"}if(f>=3){var j=fl(f)%2?1:-1;p.x+=j;p.ca-=j*2;p.bo+=j*3;p.sep=[8+j*2,-6-j];p.hd=[p.hd[0]-j,p.hd[1],p.hd[2]];p.v1[0]+=j;p.v3[0]-=j}
  p.fx=function(G,p,R,m){if(f<2)return;var c=R.h(46,20),k=mn(1,(f-1)/3);c=[c[0]+p.sep[0],c[1]+p.sep[1]];for(var i=0;i<7;i++){var t=mod((f-3)/4+i*.39,1),a=(i*51+12)*RD,r=(1-t)*34+8,x=c[0]+cos(a)*r,y=c[1]+sin(a)*r;G.p(tub([[x,y,1.4],[x+cos(a)*(3+9*(1-t)),y+sin(a)*(3+9*(1-t)),.4]]),"h2",t>.6?5:4)}pum(G,c[0],c[1],(9+(fl(f)%2)*3)*k,f*17,{n:6})}}},
ata:{n:12,K:[{f:0},{f:2,e:"o",x:106,y:153,a:-47,c1:-84,c2:-56,ca:4,bo:38,or:-54,T:[8,24,-92,1.08],hd:[9,-14,8],hl:[124,82],cr:[196,1],pa:[[132,40,10,-20],[118,10,-20,-50]],sep:[8,-6],fu:1.18,mira:[2.4,1.2]},
 {f:3.4,e:"i",x:104,y:146,a:-22,c1:-30,c2:-10,ca:22,bo:20,T:[8,24,-72,1.08],hd:[10,-12,6],hl:[122,84],cr:[202,1.05],pa:[[96,84,66,50],[84,70,54,40]],sep:[4,-3],},
 {f:5,e:"o",x:91,y:156,a:-6,c1:-18,c2:10,ca:34,bo:34,T:[9,25,-64,1.08],hd:[11,-10,8],hl:[118,92],cr:[206,1.05],pa:[[44,22,8,0],[26,2,-4,0]],rs:[7,6,9,9],sep:[10,1],fu:1.25,crA:1,ip:[[42,214,-8,10,0],[86,214,-12,6,0]],},
 {f:6.6,e:"l",y:157,a:-5,ca:36,bo:36,sep:[11,2],pa:[[44,22,8,0],[26,2,-4,0]],ip:[[42,214,-8,10,0],[86,214,-12,6,0]],rs:[7,6,9,9]},{f:8.6,y:150,a:-18,sep:[8,-2],bo:26},{f:11.6,b:1,e:"s"}],
 x:function(p,f){flota(p,f/12,1);p.gi+=f<3?f*30:90+(f-3)*30/9*1;p.gi=K3.gi+(f<5?f*26:130+(f-5)*(110/7));p.ht=f;p.t1=f<8?"ojo":"ojo";p.t2=f>1&&f<9?"ojo":"puntos";p.t3=f>1&&f<9?"ojo":"dormido";if(f>=5&&f<7){p.v1[1]-=5;p.v2[1]-=4;p.tb=f<6?.7:.35}if(f>=4&&f<10)p.v3=f<5||f>=9?[0,0,0,0]:[234,30-(f<6?4:0),f<7?-10:8,1];
  p.fx=function(G,p,R,m){var d=R.pd.casco,e=R.pd2.casco,x=d[0]+p.sep[0],k=f-5;if(f>=3&&f<5){/* estela de la caída */[0,1].forEach(function(i){var P=[],j;for(j=0;j<=8;j++){var z=M3.p("ata",f-1.7+1.7*j/8),B=mar(z.x,z.y,z.a,z.k),o=B(47+i*10,16-i*4),A=z.pa[i],q=pol(pol(pol(o,A[0],30),A[1],22),A[2],10);P.push([q[0]+p.sep[0],q[1]+p.sep[1],mx(.4,(6-i)*j/8)])}G.p(tub(P),"h2",2+i);G.p(tub(P.map(function(q){return[q[0],q[1],q[2]*.5]})),"h2",5)})}
   if(f>=5&&f<9){var h=[1,.86,.5,.22][fl(k)];lenguas(G,[[x-24,221,-118,34*h,9],[x-12,221,-104,50*h,10],[x+2,221,-88,66*h,12],[x+16,221,-72,52*h,10],[x+28,221,-58,34*h,8]].filter(function(q){return q[0]<252}),m.w,1);
    if(f<7)pum(G,x,215,18-k*5,k*20,{n:9,k:1.5});[[-30,-1],[30,1],[-44,-1]].forEach(function(z,i){var u=k/4;G.p(tub([[x+z[0]*(1+u),222-u*8*i,3*(1-u)+.6],[x+z[0]*(1.6+u),216-u*16-i*5,.4]]),"cr",5)})}}}},
/* soplete: él nomás señala y La Potra echa la flama al piso */
atb:{n:12,K:[{f:0},{f:2,e:"o",x:106,y:152,a:-41,c1:-82,c2:-76,ca:-18,bo:4,or:-60,T:[8,23,-94,1.08],hd:[8,-15,-6],bolsa:0,mano:[-26,-8],pu:-30,fg:2,pa:[[92,20,0,-10],[80,-20,-40,-60]],sep:[7,-6],hl:[126,80]},
 {f:3.4,e:"i",x:112,y:148,a:-34,c1:-56,c2:-24,ca:40,bo:34,T:[8,23,-80,1.08],hd:[10,-14,8],bolsa:0,mano:[10,-10],pu:40,sep:[5,-3]},
 {f:5,e:"o",x:110,y:150,a:-30,c1:-44,c2:6,ca:66,bo:46,or:-70,T:[8,23,-76,1.08],hd:[10,-14,10],bolsa:0,mano:[26,14],pu:104,fg:2,pa:[[70,-10,-30,-50],[54,-50,-60,-80]],sep:[7,-2],fu:1.12,hl:[132,80]},{f:8,m:1,ca:62},{f:9.4,ca:40,bo:16,mano:[4,24],bolsa:0,c1:-54,c2:-14},{f:11.6,b:1}],
 x:function(p,f){flota(p,f/12);p.gi+=f*10;p.ht=f;p.fg=2;if(f<.6||f>10)p.bolsa=1;else p.bolsa=0;p.oj=f>=5&&f<9?1:0;mirada(p,f,[[0,2,0],[2,2,2]]);p.t1="ojo";p.t2=f>=2&&f<9?"ojo":"puntos";if(f>=4&&f<9){p.ca+=(fl(f)%2?1.6:-1.6);p.v3=[0,0,0,0]}else if(f===3||f===9)p.v3=[0,0,0,0];
  p.fx=function(G,p,R,m){var h=R.h,b=h(44,24),a=(h.a+p.bo*.5)*RD,x=b[0]+p.sep[0],y=b[1]+p.sep[1],k=f<4?0:f<5?.6:f<9?1:0;if(f>=2&&f<4)pum(G,x,y,8+f*2,f*20,{n:6});if(!k)  {if(f===9)[0,1,2].forEach(function(i){G.pz(elip(x-4+i*7,y+10-i*12,5-i,4-i),"cr",3+i%2,{som:0,li:["cr",1],lu:[-1,-1,5]})});return}
   var L=(219-y)*k,gx=x-(224-y)*.16,w=TAU*f/4;/* chorro: tres lenguas gordas pegadas, con nudos de choque */
   [[17,1],[13,2],[9,3],[5,5]].forEach(function(q,i){var P=[],j;for(j=0;j<=9;j++){var u=j/9;P.push([x+(gx-x)*u*k+sin(u*7-w)*3*u,y+L*u,q[0]*(.34+.66*pw(u,.7))*(1+.12*sin(u*18-w*2))])}var t=tub(P);if(i===0)G.pz(t,"h2",q[1],{som:0,li:["h2",0]});else G.p(t,"h2",q[1])});
   if(k===1){var g=gx;fuego(G,[[g-16,217,-158,40,8,4,-w],[g+12,217,-24,30,7,4,1-w],[g-22,218,-128,30,8,4,2-w],[g+14,218,-54,28,7,4,3-w],[g-4,217,-96,22,10,3,4-w]].map(function(q){if(q[2]>-90)q[3]=mn(q[3],mx(6,(260-q[0])/cos(q[2]*RD)));return q}),"h2",[1,2,3,4],{li:["h2",0]});pum(G,g,217,13+(fl(f)%2)*3,f*17,{n:9,k:1.7})}
   pum(G,x,y,9+(fl(f)%2)*2,f*25,{n:7})}}},
/* se rompe el archivo: las dos mitades se separan y salen ventanas por todos lados */
esp:{n:12,v:[4,9],K:[{f:0},{f:2,e:"o",y:158,a:-28,T:[8,22,-70,1.02],hd:[10,-12,16],c1:-40,c2:-6,ca:30,bo:0,sep:[1,-1],fu:.7},{f:4,e:"r",x:104,y:152,a:-44,c1:-78,c2:-40,ca:-4,bo:40,or:-60,T:[8,23,-90,1.08],hd:[9,-15,0],hl:[124,82],pa:[[126,70,40,10],[112,34,10,-20]],sep:[16,-5],fu:1.1,oE:1.24,ip:[[64,205,10,16,0],[112,205,4,12,0]],gv:.8,hL:92,v1:[29,48,-14,1.08],v2:[22,124,12,1.08],v3:[232,196,10,1.08],bolsa:0,mano:[-30,-16],pu:-24},{f:8.7,m:1},{f:11.6,b:1}],
 x:function(p,f){p.gi+=f*24;p.ht=f;var on=f>=3&&f<10;p.bolsa=f>=2&&f<10?0:1;p.fg=3;p.oj=on?1:0;p.t1=p.t2=p.t3=on?"ojo":0;if(on){var u=(f-4)/5;p.y+=2*sin(TAU*u);p.ip=p.ip.map(function(q,i){return[q[0],q[1]+2*sin(TAU*(u-.1*i)),q[2],q[3],q[4]]});var g=[0,3,-2,4,-1][mod(fl(f)+1,5)];p.sep=[p.sep[0]+g,p.sep[1]-g*.6];p.mira=[[2,0],[-2,1],[0,-2],[2,2],[-1,-1]][mod(fl(f),5)];p.tb=[0,.3,0,.45,0][mod(fl(f)+1,5)];
   /* ventanas que brincan de lugar */var Q=[[60,24,-6,.8],[226,150,8,.9],[24,190,-8,.8],[196,206,5,.75],[236,30,12,.8],[70,204,-10,.7],[176,18,4,.7]];p.vs=Q.filter(function(q,i){return mod(i*3+fl(f),5)<3}).map(function(q,i){return q.concat([["ojo","nieve","puntos"][(i+fl(f))%3]])})}
  p.fx=function(G,p,R,m){if(!on)return;/* chispas entre las dos mitades */for(var i=0;i<3;i++){var y=42+i*38+(fl(f)*13+i*7)%20,b=R.h3(3.4,0),x=b[0]-6+(y-b[1])*.12,P=[[x-3,y]],j;for(j=1;j<5;j++)P.push([x-3+(p.sep[0]+8)*j/4,y+p.sep[1]*j/4+(j<4?(j%2?-5:5):0)]);G.p(tub(P.map(function(q){return[q[0],q[1],1.5]}),1),"h2",4);G.p(tub(P.map(function(q){return[q[0],q[1],.7]}),1),"h2",5)}
   [R.pt.casco,R.pt2.casco].forEach(function(c){lenguas(G,[[c[0]-4,c[1]+9,100,13,4],[c[0]+4,c[1]+9,80,13,4]],TAU*f/5*2,1)})}}},
dash:{n:8,lz:1,K:[{f:0,x:86,y:144,a:-12,c1:-20,c2:-4,ca:12,T:[8,25,-62,1.06],hl:[100,96],hg:-22,v1:[30,30,-10,.9],v2:[226,30,8,.8],v3:[0,0,0,0],hd:[11,-12,4],cr:[176,1.08],crA:1,bo:30,or:-60,col:1.1,cola:-6,sep:[7,-2],fuA:-46,fu:1.1,gv:.8,o1:-96,o2:-124}],x:function(p,f){carrera3(p,f/8,1.1);p.gi+=f*45;p.ht=f;p.t1=p.t2="ojo";p.mira=[2.4,0];p.x+=fl(f)%2?1:0;if(f%3===1)p.sep=[11,-1];
  p.antes=function(G,p){aire(G,[[250,12,90,2.2,"h2"],[150,40,80,2,"ro"],[90,120,70,2.4],[250,216,90,2.2,"h2"],[120,224,70,2,"ro"]],TAU*f/8,{d:170})};
  p.fx=function(G,p,R,m){var h=R.h,b=h(62,6),x=mn(252,b[0]+p.sep[0]),y=b[1]+p.sep[1];[[-1,34],[1,26]].forEach(function(z,i){var P=[],j;for(j=0;j<=10;j++){var u=j/10;P.push([x+6-u*(96+mod(f+i*3,4)*8),y+z[0]*(4+pw(u,.6)*z[1]),mx(.4,3.2*sin(PI*pw(u,.55)))])}G.p(tub(P),"h2",4);G.p(tub(P.map(function(q){return[q[0],q[1],q[2]*.45]})),"h2",5)});polvo(G,R.pt.casco,f*2,-1)}}},
tired:{n:10,lz:1,K:[{f:0,x:96,y:142,a:-2,c1:6,c2:44,ca:74,bo:12,or:4,T:[8,25,-58,1.06],hd:[11,-7,34],hl:[88,92],hg:16,gi:-60,sep:[3,0],fu:.42,col:.5,cola:-50,crA:1,fuA:20,cr:[116,.86],o1:-110,o2:-138,bolsa:0,mano:[18,52],pu:180,oEc:1,boca:1,v1:[222,40,8,.9],v2:[28,196,-14,1],v3:[242,96,10,.8],iv:[[132,214,2,0],[156,212,4,0]],ip:[[50,214,4,6,0],[76,212,6,6,0]],rs:[8,8,9,9]}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))};p.y+=1.8*s();p.c1+=2.4*s(.14);p.c2+=3*s(.2);p.ca+=3*s(.26);p.bo+=6*s(.1);p.T=[p.T[0],p.T[1],p.T[2]+2.6*s(.08),p.T[3]];p.hd=[p.hd[0],p.hd[1]+1.6*s(.14),p.hd[2]+3*s(.2)];p.hl=[p.hl[0],p.hl[1]+1.4*s(.2)];p.gi+=3*s(.3);p.oj=f>=2&&f<8?1:0;p.oj7=1;p.t1=f<5?"dormido":"puntos";p.t2="dormido";p.t3="nieve";p.fg=1;p.cy=1;if(f===6)p.sep=[7,1];
  p.fx=function(G,p,R,m){var u=mod(t+.1,1),q=R.h3(-14,-8+u*14);if(u<.8)gotaS(G,q[0],q[1])}}},
hit:{n:4,K:[{f:0,x:102,y:150,a:-46,c1:-84,c2:-60,ca:-6,bo:34,or:-64,T:[8,23,-104,1.08],hd:[5,-15,-14],sep:[11,-7],hl:[122,82],pa:[[120,30,0,-30],[104,0,-30,-60]],cr:[172,1]},{f:1,e:"o",x:98,y:151,a:-49,c1:-90,c2:-70,ca:-12,bo:40,T:[8,23,-110,1.08],hd:[3,-14,-20],sep:[15,-6],v1:[27,58,-20,1],v2:[21,130,16,1]},{f:2,x:115,y:152,a:-31,c1:-52,c2:-20,ca:18,bo:10,T:[8,23,-76,1.08],hd:[10,-13,10],sep:[2,-1]},{f:3.8,b:1}],x:function(p,f){p.gi+=f*10;p.oj=f<3?1:0;p.boca=f<3?3:0;p.oj7=f<2?1:2;p.tb=[1,.6,.2,0][fl(f)];p.t1=p.t2=p.t3=f<3?"nieve":0;p.ht=f}},
burla:{n:12,K:[{f:0},{f:2,e:"o",T:[8,24,-80,1.08],hd:[9,-13,10],bolsa:0,mano:[-6,20],ca:26,c1:-54},{f:4,e:"r",T:[8,22,-90,1.08],hd:[7,-16,-6],bolsa:0,mano:[-34,2],pu:-46,c1:-78,c2:-50,ca:-8,bo:30,or:-20},{f:8.6,m:1},{f:10,bolsa:0,mano:[-10,22],pu:-20},{f:11.6,b:1}],
 x:function(p,f){flota(p,f/12);var on=f>=3&&f<10,j=on?sin(TAU*f/3):0;p.gi+=f*10;p.ht=f;p.bolsa=f>=1&&f<11?0:1;p.fg=f>=2&&f<10?3:1;p.ca+=j*7;p.c2+=j*5;p.bo=mx(0,p.bo+j*9);p.oj7=on?1:0;p.oj=f>=3&&f<8?1:0;p.boca=on?2:0;p.ceja=on?1:0;p.hd=[p.hd[0],p.hd[1]+(on?.9*j:0),p.hd[2]];p.T=[p.T[0],p.T[1]+(on?.6*j:0),p.T[2],p.T[3]];p.t1=f>=4&&f<7?"dormido":"ojo";p.t2=on?"dormido":"puntos";p.t3=f>=5&&f<9?"ojo":"dormido";mirada(p,f,[[0,2,0],[3,-2,0],[6,2,1],[9,2,0]])}},
nop:{n:10,v:[3,8],K:[{f:0},{f:2.6,e:"o",T:[8,23,-88,1.08],hd:[7,-15,0],bolsa:0,mano:[-34,-20],pu:-14,c1:-66,c2:-34,ca:6,bo:0,pa:[[96,10,-10,-30],[84,-20,-40,-60]],v2:[24,150,6,1]},{f:7.8,m:1},{f:9.8,b:1}],
 x:function(p,f){flota(p,f/10);var u=(f-3)/5,on=f>=2&&f<9,s=on?sin(TAU*u):0,c=on?sin(TAU*(u-.2)):0;p.gi+=f*24;p.ht=f;p.bolsa=f>=1&&f<9.4?0:1;p.fg=2;p.pu+=s*20;p.mano=[p.mano[0]+s*3,p.mano[1]];p.hd=[p.hd[0]+c*3,p.hd[1],p.hd[2]+c*7];p.c2-=c*7;p.ca-=c*12;p.or+=c*14;p.oj=on?1:0;p.oj7=on?1:0;p.mira=on?[c*2.6,0]:[2,0];p.t1=on?"ojo":0;p.t3=on?"ojo":0;
  p.pre=function(G,p,R,m){if(!on)return;var k=f<3?.7:1,x=156,y=134,r=50*k,i,j;giroR(G,x,y,r,f*36,1,1);for(i=0;i<3;i++){var g=(f*72+i*120)*RD,P=[];for(j=0;j<=9;j++){var h=g-j*.13;P.push([x+cos(h)*(r+6),y+sin(h)*(r+6),mx(.4,2.6-j*.24)])}G.p(tub(P),i%2?"am":"cr",i%2?4:5)}}}},
siesta:{n:10,lz:1,K:[{f:0,x:96,y:142,a:-3,c1:-6,c2:34,ca:66,bo:0,or:26,T:[8,25,-86,1.06],hd:[11,-10,22],hl:[92,82],hg:-6,sep:[4,-1],fu:.45,col:.5,cola:-50,crA:1,fuA:26,cr:[112,.86],o1:-80,o2:-128,oEc:1,v1:[24,44,-6,1],v2:[24,196,8,1],v3:[242,92,-6,.8],iv:[[132,214,2,0],[156,212,4,0]],ip:[[50,214,4,6,0],[78,210,22,24,34]],rs:[8,8,9,9]}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))};p.y+=1.6*s();p.c1+=2*s(.14);p.c2+=2.4*s(.2);p.ca+=2.4*s(.26);p.T=[p.T[0],p.T[1],p.T[2]+2*s(.08),p.T[3]];p.hd=[p.hd[0],p.hd[1]+2*s(.12),p.hd[2]+3*s(.18)];p.gi+=f*12;p.ht=fl(f/5);p.oj=1;p.oj7=1;p.or+=f===6?-18:0;p.t1=p.t2=p.t3="dormido";flota(p,t);
  p.fx=function(G,p,R,m){var z=R.h3(-9,9),k=.5-.5*cos(TAU*(t+.12)),q=R.h3(-2,9);burbuja(G,q[0]+1,q[1]+3+k*7,2+k*9);globitos(G,R.h3(14,-14)[0]+16,R.h3(0,-14)[1]+6,t)}}},
gira:{n:10,lz:1,K:[{f:0,x:108,y:151,a:-40,c1:-70,c2:-34,ca:2,bo:36,or:-60,T:[8,23,-90,1.08],hd:[9,-15,2],hl:[128,84],hL:104,gv:1,sep:[8,-6],fu:1.15,pa:[[118,60,30,0],[104,20,-10,-40]],ip:[[64,206,10,16,0],[114,206,4,12,0]],bolsa:0,mano:[-34,-12],pu:-30,oE:1.15}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))},j=fl(f)%2?1:-1;p.y+=2*s();p.ip=p.ip.map(function(q,i){return[q[0],q[1]+2*s(.1*i),q[2],q[3],q[4]]});p.gi+=f*48;p.ht=f;p.fg=2;p.pu=-20+14*sin(TAU*f/5);p.oj=1;p.ca+=j*1.4;p.bo+=j*2;p.t1=p.t2=p.t3="ojo";p.mira=[[2,0],[1.4,1.6],[-.6,2],[-2,.6],[-1.6,-1.4],[0,-2],[1.6,-1.4],[2,0],[1.6,1.4],[0,2]][fl(f)];flota(p,t);if(f===4||f===9)p.sep=[12,-6];
  p.fx=function(G,p,R,m){[R.pt.casco,R.pt2.casco].forEach(function(c){lenguas(G,[[c[0]-4,c[1]+9,100,13,4],[c[0]+4,c[1]+9,80,13,4]],TAU*f/10*2,1)});for(var i=0;i<3;i++){var g=(f*72+i*120)*RD,P=[],j;for(j=0;j<=12;j++){var h=g-j*.12;P.push([p.hl[0]+cos(h)*124,p.hl[1]+sin(h)*77,mx(.4,3-j*.22)])}P=P.filter(function(q){return q[0]>3&&q[0]<261&&q[1]>3});if(P.length>2)G.p(tub(P),i%2?"cr":"h2",i%2?5:4)}}}},
/* se traba el Gran Premio, la imagen se deshace y se arma el centauro; las mitades chocan y no embonan */
entra:{n:14,K:[{f:0,y:158,a:-24,c1:-30,c2:10,ca:50,bo:0,sep:[34,-14],T:[8,25,-70,1.02],hd:[10,-10,20],fu:.6,hL:60,v1:[26,60,-9,0],v2:[22,120,6,0],v3:[232,194,8,0]},{f:6,m:1},{f:8.6,e:"o",y:151,a:-45,c1:-80,c2:-52,ca:-4,bo:40,sep:[30,-4],T:[8,24,-92,1.08],hd:[8,-15,-4],pa:[[126,60,30,0],[112,20,-10,-40]],fu:1.2,hL:100,v1:[29,56,-12,1.1]},{f:10,e:"i",sep:[1,0],y:154,a:-34,bo:8,c1:-54,c2:-20,ca:16,v2:[22,120,6,1.2]},{f:11,e:"o",sep:[9,-7],y:147,bo:30,v3:[232,194,8,1.15]},{f:13.4,b:1}],
 x:function(p,f){p.gi+=(f-13.4)*20;p.ht=f;p.oj=f<11?1:0;p.oE=f<9?0:f<11?1.4:1;p.t1="ojo";p.t3=f<12?"ojo":"dormido";p.tb=f>=10&&f<11?.8:f===8?.4:0;
  p.fx=function(G,p,R,m){if(f===10||f===11){var b=R.h3(3.4,0);[[b[0]+2,b[1]+6],[b[0]+10,b[1]+58],[b[0]+18,b[1]+98]].forEach(function(q,i){pum(G,q[0],q[1],(f===10?30:18)-i*4,f*20+i*30,{n:9,k:.8})})}}}},
/* se le acaba el gas: el daño se corrige cuadro por cuadro y quedan enteros, echados y con sueño */
ko:{n:12,K:[{f:0,x:102,y:150,a:-46,c1:-84,c2:-60,ca:-6,bo:34,or:-64,T:[8,23,-104,1.08],hd:[5,-15,-14],sep:[14,-6],hl:[122,82],pa:[[120,30,0,-30],[104,0,-30,-60]]},{f:2.4,e:"o",x:104,y:146,a:-40,sep:[8,-4],fu:.8},{f:4.6,e:"i",x:98,y:182,a:-3,c1:-34,c2:20,ca:52,bo:10,T:[8,24,-72,1.08],hd:[11,-11,16],sep:[3,0],fu:.45,cr:[214,.9],hl:[92,120],hg:14,col:.6,pa:[[80,-80,-84,-90],[90,-74,-82,-90]],ip:[[66,216,74,80,70],[92,214,74,80,70]],rs:[7,7,7,7]},{f:5.6,e:"o",y:178},{f:6.6,e:"i",y:183,sep:[0,0]},
 {f:9,x:98,y:183,a:-3,c1:-62,c2:-14,ca:40,bo:0,or:4,T:[8,24,-88,1.08],hd:[9,-14,6],cr:[114,.86],hl:[88,116],hg:18,fu:.34,fuA:30,crA:1,col:.45,cola:-40,o1:-74,o2:-118,v1:[40,40,-6,1],v2:[232,90,8,0],v3:[232,196,8,0]},{f:11,y:182,hd:[9,-13,9],ca:44}],
 x:function(p,f){p.gi+=mn(f,6)*12;p.ht=f;p.oj=f<3?1:f===9?1:0;p.boca=f<4?3:f>=10?2:0;p.oj7=f<3?2:f>=10?1:0;p.tb=f<2?.8:f===4?.5:0;p.sana=f<4?0:f>=9?1.1:(f-3)/5.4;p.oE=f<5?1:0;p.cz2=0;p.t1=f<8?"nieve":"dormido";p.t2=p.t3="nieve";if(f>=4&&f<9)p.v3=[232,196,8,mx(0,1-(f-3)*.25)];if(f>=3&&f<8)p.v2=[22,120+(f-3)*8,6+f*6,mx(0,1.2-(f-2)*.26)];if(f>=8)p.v2=p.v3=[0,0,0,0];
  p.fx=function(G,p,R,m){if(f>=5&&f<8){var k=f-5;[[44,221,-1],[170,221,1]].forEach(function(z){[0,1,2,3].forEach(function(i){var r=(8-i*1.6)*(1-k*.24);if(r<1.5)return;G.pz(elip(z[0]+z[2]*(k*9+i*10),z[1]-i*4-k*2,r*1.3,r),"cr",3+i%2,{som:0,li:["cr",1],lu:[-1,-1,5]})})})}
   if(f>=9){/* ventanita con su última palabra */var y=f<10?-6:0;G.pz(fig([[172,18+y,1],[238,18+y,1],[242,22+y],[242,44+y,1],[238,48+y,1],[186,48+y,1],[178,57+y,1],[178,48+y,1],[172,48+y,1],[168,44+y],[168,22+y,1]]),"cr",4,{som:0,li:["ja",0],lu:[-1,-1,5],so:[1,2,3]});for(var i=0;i<(f<10?1:3);i++)G.p(elip(192+i*13,33+y,2.6,2.6),"ja",0)}}}}
};
var M3=new Motor(K3,E3);
/*@/E3*/
/*@E1*/
/* ================= ESTADOS · FASE 1 ================= */
/* la pose del golpe: él salido del marco con el rehilete enfrente */
var G1={wa:3.5,H:[180,64,30,1.42],N:[[212,206,40],[196,156,36],[172,108,30],[172,76,20]],Tz:[[-16,-8],[-36,8],[-46,34],[-52,60],[-62,82],[-76,96],[-84,104]],hip:[80,164],ta:-40,hd:[132,108,6],or:[-104,-128],vu:1,ca:196,pf:[[78,166],[64,186],[36,192]],bf:1,bof:[34,196],baf:150,pn:[[82,166],[118,172],[114,200]],bon:[114,208],ban:4,la:[35,33],cd:-1,hn:[172,163],ha:10,hk:1.1,rc:[204,172],rr:46,rg:8,fa:0,fh:[60,112],fha:80,fg:1,fl:[34,30],fc:1,ty:[111,140],tya:0,gaf:[98,154],ga:30};
/* la carga: se echa para atrás y se lleva el rehilete arriba de la espalda */
var T1={wa:-6,wr:-4,H:[182,66,66,1.42],N:[[212,206,40],[188,154,34],[162,106,28],[172,76,20]],Tz:[[-20,-10],[-41,4],[-50,28],[-50,58],[-44,86],[-40,108],[-42,120]],hip:[93,168],ta:-119,hd:[78,105,-9],or:[-66,-96],vu:.35,ca:214,pf:[[98,170],[126,136],[146,174]],pn:[[92,170],[126,172],[134,198]],bon:[136,204],ban:-8,la:[27,24],cd:1,hn:[45,105],ha:-50,hk:.98,rc:[42,60],rr:31,fh:[126,116],fha:64,fg:3,fl:[30,28],fc:1,ty:[76,126],tya:-20,gaf:[78,160],ga:-20,cj:1};
var FLO=[0x0b7,0x0b7,0x0f3,0x1d3,0x19e,0x03f];
function vive1(p,f,n,k){var s=function(d){return sin(TAU*(f/n-(d||0)))},c0=function(d){return-sin(TAU*(d||0))},g=function(d){return(s(d)-c0(d))*k};p.oy+=2.4*g(0);p.wr+=.8*g(.2);p.lz=fl(f/2);p.co=FLO[mod(fl(f/2),6)];
 p.ta+=1.4*g(.1);p.hd=[p.hd[0]+.6*g(.15),p.hd[1]+1.2*g(.14),p.hd[2]+1.6*g(.22)];p.fh=[p.fh[0]+.6*g(.15),p.fh[1]+1.2*g(.14)];p.H=[p.H[0]+1.4*g(.3),p.H[1]+1.6*g(.24),p.H[2]+2.6*g(.34),p.H[3]];p.N=[p.N[0],p.N[1],[p.N[2][0]+1*g(.3),p.N[2][1]+1*g(.24),p.N[2][2]],[p.N[3][0]+1.4*g(.3),p.N[3][1]+1.6*g(.24),p.N[3][2]]];
 p.hn=[p.hn[0],p.hn[1]+.6*g(.2)]}
function pata1(p,a){var b=p.pn[1],c=p.pn[2],s=sin(a*RD),k=cos(a*RD),r=function(q){return[b[0]+(q[0]-b[0])*k-(q[1]-b[1])*s,b[1]+(q[0]-b[0])*s+(q[1]-b[1])*k]};p.pn=[p.pn[0],b,r(c)];p.bon=r(p.bon);p.ban+=a}
var E1={
idle:{n:12,lz:1,x:function(p,f){vive1(p,f,12,1);p.rg+=f*15;p.rv=f*10;pata1(p,-7*sin(TAU*(f/12-.08))-3.4);if(f>=5&&f<7)p.oj=1;if(f===2||f===3)p.oa=[16,8][f-2];if(f===9)p.oj7=1;else if(f>=6&&f<9)p.oj7=3;p.tn=f<8?9:[2,3,4,5][f-8];p.cur=mod(f,6)<3?1:0}},
run:{n:12,lz:1,cy:2,K:[{f:0,wr:7,wa:-2,oy:-6,ox:2,H:[189,66,40,1.42],N:[[212,206,40],[200,152,35],[176,106,29],[180,76,20]],Tz:[[-20,-8],[-42,0],[-60,14],[-76,32],[-90,46],[-103,54],[-112,54]],vu:.85,ck:.94,ca:188,hd:[84,99,3],ta:-104,or:[-108,-132],pn:[[94,172],[126,180],[108,202]],bon:[104,207],ban:26,fh:[98,126],dx:-3,tx:"Ya voy.",tp:158,oa:-20,tya:22,ga:8}],x:function(p,f){vive1(p,f,12,0);var s=function(d){return sin(TAU*(f/6-(d||0)))};p.oy+=2.2*s();p.wr+=1.3*s(.2);p.H=[p.H[0]+2*s(.3),p.H[1]+2*s(.25),p.H[2]+3*s(.3),p.H[3]];p.hd=[p.hd[0],p.hd[1]+1.2*s(.2),p.hd[2]+2*s(.3)];pata1(p,6*s(.2));p.rg+=f*30;p.rv=f*20;p.cur=0;if(f===8||f===9)p.oj=1;
  p.fx=function(G,p,F,W_){aire(G,[[250,40,56],[70,60,40],[258,150,44],[60,214,40],[200,20,44]],TAU*f/12,{d:90})}}},
tele:{n:8,v:[4,8],K:[{f:0},Object.assign({f:3,e:"o"},T1)],x:function(p,f){p.lz=f;p.co=f<2?0x0b7:0x1ff;p.rg+=f*45;p.rv=f*30;p.tx="Em...";p.tp=f<1?164:180;p.tn=f<4?mx(2,5-f):[2,3,4,5][f-4];if(f>=2)p.rb=mn(1,(f-1)/2);p.oj7=f>=2?2:0;p.oa=f>=1?-22:0;if(f>=3){var j=fl(f)%2?1:-1;p.rc=[p.rc[0]+j,p.rc[1]-j];p.hd=[p.hd[0]-j*.8,p.hd[1],p.hd[2]];p.wr+=j*.5}
  p.fx=function(G,p,F,W_){if(f<2)return;var c=W_(p.rc);for(var i=0;i<6;i++){var a=(f*70+i*60)*RD,r=p.rr+5+(i%2)*4;G.p(tub([[c[0]+cos(a)*r,c[1]+sin(a)*r,1.6],[c[0]+cos(a-.35)*(r+1),c[1]+sin(a-.35)*(r+1),1.2],[c[0]+cos(a-.7)*(r+3),c[1]+sin(a-.7)*(r+3),.4]]),i%3?"cr":"ro",i%3?5:4)}}}},
ata:{n:12,K:[{f:0},Object.assign({f:2,e:"o"},T1),
 Object.assign({f:3,e:"l"},G1,{ta:-78,hip:[86,166],hd:[106,99,-2],hn:[134,130],rc:[162,112],rr:40,ha:-20,pf:[[84,168],[86,186],[74,200]],bof:[72,206],baf:60,H:[184,66,44,1.42],or:[-92,-118],oy:-3,vu:.8,la:[33,28],fh:[62,122]}),
 Object.assign({f:4.6,e:"o"},G1,{hd:[136,109,8],hn:[176,165],rc:[207,174],rr:50,wr:2,oy:2}),Object.assign({f:6.4,m:1},G1,{hd:[135,109,8],hn:[175,164],rc:[206,173],rr:48,wr:1.6,oy:1}),
 Object.assign({f:7.6},G1),{f:9.4,e:"s",hip:[88,168],ta:-84,hd:[104,98,0],vu:.5,fa:1,pf:[[92,170],[110,158],[118,188]],bf:0,hn:[112,176],rc:[94,190],rr:30,la:[34,28],cd:1,wa:0,fh:[108,124],fha:-2},{f:11.6,b:1,e:"s"}],
 x:function(p,f){p.lz=f;p.co=f<2||f>9?0x0b7:0x1ff;p.rg=14+f*(f<8?37:0);if(f>=8)p.rg=14+720-(12-f)*(12-f)*6;p.rv=f*20;p.rb=f>=1.5&&f<8?1:0;p.tx=f>=3&&f<10?"OKE.":"Em...";p.tp=f>=3&&f<10?66:164;p.tn=f<3?mx(1,4-f*2):f<10?(f-2)*2:f-7;p.oj7=f>=1&&f<8?2:0;p.oa=f>=1&&f<8?-20:0;p.fa=f<3?1:f<8.9?0:1;p.bf=f>=3&&f<9?1:0;p.boca=f>=3&&f<7?1:0;p.cj=f>=1&&f<7?1:0;p.fg=f<3?(f<1?1:3):1;
  p.trasK=function(G,p,F,W_){if(f>=3&&f<6)barrido(G,function(t){var z=M1.p("ata",t);return z.rc},mx(1.6,f-2),f-.35,f<5?26:15,[[1,3],[.66,4],[.3,5]],"cr")};
  p.fx=function(G,p,F,W_){var c=W_(p.rc);if(f>=5&&f<8){var k=f-5;for(var i=0;i<9;i++){var a=(i*40+11)*RD,r=p.rr+3+k*6;G.p(tub([[c[0]+cos(a)*r,c[1]+sin(a)*r,2.2-k*.6],[c[0]+cos(a)*(r+13-k*3),c[1]+sin(a)*(r+13-k*3),.4]]),i%2?"am":"cr",i%2?4:5)}[[36,-30],[52,-8],[20,-52],[-44,-40]].forEach(function(z,i){petalo(G,c[0]+z[0]*(1+k*.3),c[1]+z[1]*(1+k*.2)+k*k*2,i*70+k*50,5)})}}}},
atb:{n:12,K:[{f:0},{f:2,e:"o",wr:-3,wa:-5,hsale:0,H:[176,74,6,1.42],N:[[212,206,40],[180,154,35],[158,112,29],[168,84,21]],Tz:[[-20,-4],[-38,14],[-44,38],[-42,64],[-38,88],[-34,104],[-36,112]],bo:16,oa:-34,hd:[74,104,-14],ta:-122,fh:[86,128],or:[-60,-92],vu:.15},
 {f:3.4,e:"i",wr:1,wa:-2,H:[186,84,42,1.5],N:[[206,198,38],[180,146,35],[166,102,30],[176,88,23]],Tz:[[-24,-4],[-50,-10],[-74,-4],[-92,10],[-104,26],[-114,36],[-122,38]],bo:36,oa:-46,hd:[66,104,-18],ta:-128,vu:.4},
 {f:5,e:"o",wr:5,wa:-2,oy:4,H:[203,112,64,1.5],N:[[204,196,38],[182,142,36],[180,104,31],[197,106,24]],Tz:[[-24,-10],[-46,-26],[-66,-34],[-84,-30],[-98,-16],[-108,0],[-116,8]],bo:4,oa:-50,hd:[66,105,-20],ta:-128,vu:.5,dy:7,dx:-3},
 {f:6.6,m:1,wr:4,wa:-2,oy:4,H:[202,111,65,1.5],Tz:[[-24,-6],[-42,6],[-54,26],[-60,48],[-62,68],[-64,82],[-66,88]],bo:4,oa:-46,dy:6,dx:-3,vu:.2},{f:8.4,wr:-1,wa:-3,H:[184,76,30,1.44],N:[[212,206,40],[190,154,35],[168,110,29],[176,86,21]],Tz:[[-20,-8],[-40,8],[-48,34],[-48,60],[-42,86],[-36,106],[-38,116]],bo:10,oa:-10,hd:[78,101,-6],ta:-116,dy:0,dx:0,vu:0},{f:11.6,b:1}],
 x:function(p,f){p.hsale=f>=3&&f<8?1:0;p.lz=f;p.co=f<2||f>9?0x0b7:0x1ff;p.rg+=f*15;p.rv=f*10;p.oj=f>=2&&f<8?1:0;p.boca=f>=3&&f<7?3:0;p.oj7=f>=2&&f<9?2:f===10?1:0;p.arr=f>=3&&f<8?1:0;p.tx=f>=5&&f<10?"Oye...":"Em...";p.tp=f>=5&&f<10?150:164;p.tn=f<5?mx(0,5-f*2):f<10?(f-4)*3:f-8;p.et=f>=5&&f<10?0:1;if(f>=8&&f<10)p.len=1;
  p.fx=function(G,p,F,W_,H){if(!p.et){var z=H(46,20);etiqueta(G,rd(z[0])-22,rd(z[1])+2)}if(f>=5&&f<8){var k=f-5,c=H(56,16);for(var i=0;i<6;i++){var a=(180+i*36)*RD,r=24+k*9;if(c[0]+cos(a)*r>258)continue;G.p(tub([[c[0]+cos(a)*r,c[1]+sin(a)*r*.7,2.4-k*.7],[c[0]+cos(a)*(r+15-k*4),c[1]+sin(a)*(r+15-k*4)*.7,.4]]),i%2?"am":"cr",5)}[[-56,-16],[-40,-34],[-70,2],[-22,-46]].forEach(function(q,i){petalo(G,c[0]+q[0]*(1+k*.3),c[1]+q[1]*(1+k*.2)+k*k*2,i*70+k*50,5)})}
   if(f>=3&&f<5){[[-16,-8],[-2,-18],[12,-24]].forEach(function(q,i){var a=H(40+q[0],-2),b=H(34+q[0],-40+i*6);G.p(tub([[a[0],a[1],1.8],[b[0],b[1],.4]]),"cr",5)})}}}},
esp:{n:12,v:[4,9],K:[{f:0},{f:3.6,e:"r",wr:0,wa:0,oy:2,hip:[94,166],ta:-94,hd:[88,98,2],vu:.75,ca:206,ck:.96,or:[-84,-112],pf:[[90,166],[78,188],[70,206]],bof:[72,210],baf:6,pn:[[98,166],[116,186],[112,206]],bon:[114,212],ban:4,la:[31,31],cd:1,hn:[128,80],ha:-74,hk:1,rc:[134,50],rr:36,fa:1,fh:[124,140],fha:70,fg:3,fc:1,ty:[96,122],tya:4,gaf:[100,156],ga:4,H:[176,78,20,1.42],N:[[212,206,40],[194,156,35],[168,114,29],[168,90,21]],Tz:[[-20,-6],[-40,6],[-52,28],[-60,52],[-66,74],[-74,90],[-80,96]],bo:20,oa:-10},{f:8.6,m:1},{f:11.6,b:1,e:"s"}],
 x:function(p,f){p.bf=f>=1&&f<11?1:0;p.lz=f;p.co=f<2||f>10?0x0b7:0x1ff;p.rg+=f*36;p.rb=f>=1.5&&f<10?1:0;p.rv=f*24;p.oj7=f>=3&&f<10?1:0;p.fg=f>=2&&f<10?3:1;p.cur=0;p.tx=f>=2&&f<11?"Ya veremos.":"Em...";p.tp=f>=2&&f<11?144:164;p.tn=f<2?2-f:f<11?mn(11,(f-1)*3):4;if(f>=4&&f<9){var u=(f-4)/5,s=sin(TAU*u);p.oy+=1.6*s;p.H=[p.H[0],p.H[1]+2*s,p.H[2]+3*s,p.H[3]];p.bo+=4*s;p.rc=[p.rc[0]+1.5*cos(TAU*u),p.rc[1]+s]}
  p.fx=function(G,p,F,W_){if(f<2||f>10)return;var c=W_(p.rc),i,k=f<4?(f-1)/3:f>8?(11-f)/3:1;/* remolino de flores: dos espirales que salen de la sombrilla */for(i=0;i<14;i++){var u=mod(i/14+f/35,1),b=(i%2)*PI+u*7.4,r=42+u*94,x=c[0]+cos(b)*r*k,y=c[1]+18+sin(b)*r*.62*k+u*46;if(x<8||x>256||y<8||y>224)continue;if(i%2===0)florJ(G,x,y,6.4-u*1.5,b*57);else petalo(G,x,y,b*57,5.6-u*1.4)}
   for(i=0;i<4;i++){var g=(f*36*2+i*90)*RD,R=[],j;for(j=0;j<=8;j++){var h=g-j*.13;R.push([c[0]+cos(h)*(p.rr+6+j*.4),c[1]+sin(h)*(p.rr+6+j*.4),mx(.4,2-j*.2)])}G.p(tub(R),i%2?"ro":"cr",i%2?4:5)}}}},
dash:{n:8,lz:1,cy:2,K:[{f:0,wr:10,wa:-2,oy:-10,ox:4,H:[176,70,34,1.42],N:[[212,206,40],[194,154,35],[163,108,29],[166,80,21]],Tz:[[-20,-8],[-44,-4],[-64,6],[-82,20],[-96,34],[-108,42],[-116,42]],oa:-44,oj7:0,vu:1,ca:180,ck:.86,hd:[88,99,6],ta:-100,or:[-116,-140],pn:[[94,172],[124,184],[100,202]],bon:[95,206],ban:36,fh:[101,126],dx:-4,dy:-2,tx:"Oh.",tp:176,tya:36,ga:14,hn:[70,180],rc:[36,186],rr:31,rk:.5,rb:1}],x:function(p,f){var s=function(d){return sin(TAU*(f/4-(d||0)))};p.oy+=1.6*s();p.ox+=fl(f)%2?1:0;p.wr+=.8*s(.2);p.H=[p.H[0]+1.4*s(.3),p.H[1]+1.6*s(.3),p.H[2]+2*s(.3),p.H[3]];p.rg+=f*45;p.rv=f*30;p.lz=f;p.co=0x1ff;pata1(p,5*s(.3));
  p.fx=function(G,p,F,W_){var w=TAU*f/8,c=W_(p.rc);aire(G,[[258,34,70,1.8],[150,14,60],[262,120,50],[120,222,70,1.8],[60,90,40]],w,{d:130});for(var i=0;i<6;i++){var t=mod(f/8*2+i*.37,1),y=c[1]+[-26,-15,-5,6,17,27][i],x=c[0]-9-ab(i-2.5)*-1.5-t*14,l=mn(x-2,20*sin(t*PI)+3);if(l<3)continue;G.p(tub([[x,y,i%2?1.8:2.4],[x-l,y+(i-2.5)*1.2,.4]]),i%3===1?"h2":"cr",i%3===1?4:5)}}}},
tired:{n:10,lz:1,K:[{f:0,wr:4,wa:-1,oy:5,hip:[92,172],ta:-70,hd:[120,128,34],or:[-60,-128],vu:0,ck:.9,pn:[[94,174],[128,184],[122,206]],bon:[122,212],ban:8,pf:[[98,172],[122,150],[138,182]],hn:[86,196],la:[30,28],cd:1,ha:60,rc:[52,204],rr:24,rg:20,fh:[128,182],fha:170,fl:[30,30],fc:-1,ty:[108,140],tya:0,gaf:[98,158],ga:10,H:[188,86,72,1.42],N:[[212,206,40],[196,158,35],[176,122,29],[182,96,21]],Tz:[[-18,-8],[-32,8],[-38,32],[-36,58],[-30,80],[-26,94],[-28,102]],oa:34,bo:16,len:1,tx:"...",tp:176,boca:1}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))};p.lz=0;p.co=[0x011,0x011,0x011,0x001,0x011,0x011,0x011,0x011,0x010,0x011][fl(f)];p.oy+=1.6*s();p.ta+=2.6*s(.05);p.hd=[p.hd[0]+1*s(.12),p.hd[1]+2.4*s(.12),p.hd[2]+3*s(.18)];p.H=[p.H[0]+.6*s(.3),p.H[1]+2.4*s(.3),p.H[2]+3*s(.36),p.H[3]];p.bo+=5*s(.3);p.oj=f>=2&&f<8?1:0;p.oj7=f<6?1:3;p.tn=[1,1,2,2,3,3,3,3,0,0][fl(f)];p.rg+=3*s(.2);
  p.trasM=function(G,p,h){var u=mod(t+.1,1),q=h(-13,-8+u*16);if(u<.8){G.pz(fig([[q[0],q[1]-4,1],[q[0]+2.4,q[1]+1],[q[0],q[1]+3.4],[q[0]-2.4,q[1]+1]]),"h2",4,{som:0,li:["h2",1]})}}}},
hit:{n:4,K:[{f:0,wr:-6,wa:-6,oy:-5,ox:-3,hd:[72,98,-20],ta:-124,vu:.5,H:[184,58,34,1.42],bo:18,oa:-34,or:[-50,-80],fh:[104,116],dx:4,dy:4},{f:1,e:"o",wr:-9,wa:-7,oy:-8,ox:-4,hd:[68,99,-26],ta:-128,vu:.7,H:[180,56,24,1.42],bo:24,oa:-46,fh:[112,110],dx:6,dy:6},{f:2,wr:3,wa:-3,oy:2,hd:[82,101,6],ta:-110,vu:.2,H:[191,68,60,1.42],bo:6,oa:-10},{f:3.7,b:1}],
 x:function(p,f){p.oj=f<3?1:0;p.boca=f<2?3:f<3?1:0;p.oj7=f<2?1:f<3?2:0;p.tb=[1,.6,.2,0][fl(f)];p.lz=f;p.co=[0,0x155,0x0aa,0x0b7][fl(f)];p.fg=f<2?3:1;p.tx="Ay.";p.tp=176;p.tn=3;p.rg+=f*30}},
burla:{n:12,K:[{f:0},{f:2,e:"o",ta:-117,hd:[78,101,-8],fh:[118,122],fha:20,fl:[27,24],oy:1,H:[186,62,44,1.42]},{f:4,e:"r",ta:-111,hd:[82,96,8],fh:[122,106],fha:34,wr:-1.5,oy:-2,H:[186,60,34,1.42],bo:20,or:[-70,-116]},{f:8,m:1,ta:-111,hd:[82,96,9],fh:[122,107],fha:30,wr:-1.5,oy:-2,H:[186,60,34,1.42],bo:20,or:[-70,-116]},{f:11.6,b:1}],
 x:function(p,f){var j=f>=3&&f<10?sin(TAU*f/2.5)*(f<9?1:.5):0;p.H=[p.H[0],p.H[1]+3*j,p.H[2]+5*j,p.H[3]];p.bo=mx(0,p.bo+6*j);p.oj7=f>=3&&f<10?1:0;p.oa=j*10;p.oj=f>=3&&f<7?1:0;p.boca=f>=3&&f<10?2:0;p.fg=f>=2&&f<10?3:1;p.cj=f>=3&&f<10?1:0;p.hd=[p.hd[0],p.hd[1]+(f>=5&&f<9?(fl(f)%2?.8:0):0),p.hd[2]];p.tx=f>=2&&f<11?"Aja.":"Em...";p.tp=f>=2&&f<11?170:164;p.tn=f<2?2-f:f<11?f-1:4;p.lz=f;p.co=[0x155,0x0aa][fl(f/2)%2]|0;if(f<1||f>10)p.co=0x0b7;p.rg+=f*15;p.rv=f*10;
  p.fx=function(G,p,F,W_,H){if(f<3||f>9)return;var z=H(44,-13);[0,1,2].forEach(function(i){var a=(H.a-120+i*32)*RD,r=4+(fl(f)%2)*3;var x=z[0]+cos(a)*r,y=z[1]+sin(a)*r;G.p(tub([[x,y,1.4],[x+cos(a)*8,y+sin(a)*8,.5]]),"cr",5)})}}},
entra:{n:14,K:[{f:0,dy:0,oy:0,H:[198,112,70,1.42],N:[[212,226,40],[200,190,34],[186,156,29],[192,124,21]],Tz:[[-18,-10],[-30,4],[-34,20],[-32,34],[-28,46],[-26,54],[-28,60]],hd:[80,72,-14],hip:[94,140],ta:-104,vu:1,ca:260,or:[-40,-70],pn:[[94,142],[128,144],[140,174]],bon:[142,180],ban:-20,pf:[[100,142],[126,112],[148,146]],fh:[112,82],fha:20,hn:[60,130],rc:[34,104],rr:27,ty:[82,94],gaf:[82,128]},{f:6,m:1},{f:7.4,e:"o",H:[184,52,24,1.42],N:[[212,206,40],[190,150,34],[168,98,28],[174,64,20]],Tz:[[-18,-10],[-41,-6],[-58,12],[-64,38],[-60,64],[-54,86],[-56,98]],bo:18,oa:-20},{f:9.4,e:"i",hd:[82,104,6],hip:[94,174],ta:-106,vu:.8,pn:[[94,174],[132,176],[126,206]],bon:[126,212],ban:10,pf:[[100,174],[128,144],[142,182]],fh:[96,130],hn:[78,188],rc:[36,182],ty:[84,126],gaf:[84,160],H:[188,60,46,1.42]},{f:10.4,oy:5,hd:[80,104,8]},{f:13.4,b:1,e:"r"}],
 x:function(p,f){p.kv=f>=7?1:0;p.tq=f>=6?1:0;p.fg=f>=7&&f<10?3:1;p.oj=f>=9&&f<11?1:0;p.boca=f<9?1:0;p.oj7=f<9?2:f===12?1:0;p.bo=f<10?p.bo:0;p.co=f<5?0:f<6?0x011:f<8?0x0b3:f<11?0x1ff:0x0b7;p.lz=f;p.rg=14+(f-13.4)*20*(f>7?1:0);p.rv=(f-13)*18;p.en=f>=2?1:0;p.oy+=f<6&&f>=2?[0,0,-3,2,-1,0][fl(f)]:0;p.dk=1;p.tx=f<6?"Hola.":f<10?"...":"Em...";p.tp=f<6?92:164;p.tn=f<6?f*1.3:f<10?3:f-8;p.cur=1;p.mo=f<2?[0,(f+1)/2.4]:f<6?[1,(f-1.4)/3.6]:null;p.moK=f<9?(f-6)/2.2:null}},
ko:{n:12,K:[{f:0,wr:-6,wa:-6,oy:-4,hd:[72,98,-20],ta:-124,vu:.4,H:[184,58,34,1.42],bo:18,oa:-34},{f:2.6,e:"o",wr:4,oy:-6,hip:[98,160],ta:-150,hd:[58,128,-46],vu:.9,ca:250,pf:[[98,160],[132,140],[160,150]],pn:[[98,162],[134,152],[158,172]],bon:[162,176],ban:-50,fh:[92,90],fl:[30,28],fha:-30,hn:[52,96],rc:[50,60],ty:[80,136],gaf:[84,160]},
 {f:5,e:"i",wr:7,wa:0,oy:6,hip:[124,184],ta:-179,hd:[62,174,-84],or:[-60,-96],vu:.3,ca:200,ck:.7,pf:[[126,182],[152,158],[172,184]],pn:[[124,186],[146,164],[162,190]],bon:[166,192],ban:-4,fh:[74,150],fha:0,hn:[96,204],ha:120,la:[22,20],ty:[88,182],tya:70,gaf:[110,180],ga:84,H:[182,88,66,1.42],N:[[212,206,40],[192,158,35],[170,120,29],[176,98,21]],bo:4,oa:20,dy:3},{f:6,oy:4,hd:[62,172,-82]},{f:7,oy:6,hd:[62,174,-84]},
 {f:9,e:"s",H:[172,96,92,1.42],N:[[212,206,40],[188,160,35],[162,126,29],[166,106,21]],Tz:[[-18,-6],[-30,10],[-34,32],[-34,54],[-38,70],[-46,80],[-54,84]],oa:26,fh:[80,142],bo:6,len:0},{f:10,H:[172,99,94,1.42],bo:18,len:1,fh:[82,140]},{f:11,H:[172,95,90,1.42],bo:14,len:1,fh:[82,140],oy:5,wr:7}],
 x:function(p,f){p.oj=f<6?1:f>=9?0:1;p.boca=f<4?1:f>=9?2:0;p.oj7=f<4?2:f>=9?1:3;p.co=f<3?0x155:f<5?0x044:f<8?0x010:0;p.lz=0;p.rg=14+mn(f,5)*34;p.fa=f>=3?2:1;p.fg=f>=8?4:f>=4?1:3;p.bf=0;p.tb=f<2?.6:f===5?.5:0;p.tx=f<5?"Ay.":"OKE... ya.";p.tp=f<5?176:102;p.tn=f<5?3:(f-5)*2;p.sinR=f>=3?1:0;p.hg=0;p.tq=1;p.ro=f>=5?1:0;p.sinS=1;
  p.fx=function(G,p,F,W_){/* el rehilete sale volando, rebota y se queda recargado */
   if(f>=3){var u=mn(1,(f-3)/4),x=56+u*166,y=f<7?60-sin(u*PI)*34+u*122:182-[0,10,3,0,0][f-7],r=26-u*3,a=14+(f<7?f*70:490+[0,14,20,17,17][f-7]);G.pz(tub([[x,y,1.8],[x-(f<7?cos(a*RD)*34:15),y+(f<7?sin(a*RD)*34:34),1.6]],1),"am",4,{som:[1,2]});rehilete(G,x,y,r,a,{n:8})}
   if(f>=5&&f<8){var k=f-5;[[30,206,-1],[176,206,1]].forEach(function(z){[0,1,2].forEach(function(i){var r=(6-i)*(1-k*.28);if(r<1.5)return;G.pz(elip(z[0]+z[2]*(k*8+i*9),z[1]-i*5-k*3,r*1.3,r),"cr",3+i%2,{som:0,li:["cr",1],lu:[-1,-1,5]})})})}if(f>=5)[[60,30],[214,54],[30,76],[196,20],[90,14]].forEach(function(q,i){var u=mod((f-5)/7+i*.2,1.2);if(u<1&&f<11||f>=11)petalo(G,q[0]+sin(f+i)*5,q[1]+u*60,f*24+i*70,4.6)})}}},
nop:{n:10,v:[3,8],K:[{f:0},{f:3,e:"o",ta:-108,hd:[80,99,0],fh:[114,106],fha:0,fl:[27,24],hn:[132,168],la:[34,32],cd:-1,ha:0,hk:1.08,rc:[160,152],rr:46,wr:0,wa:-1,H:[186,60,40,1.42]},{f:7.6,m:1},{f:9.7,b:1}],
 x:function(p,f){var s=f>=2&&f<9?sin(TAU*(f-3)/5):0,c=f>=2&&f<9?sin(TAU*((f-3)/5-.2)):0;p.fha+=s*20;p.fh=[p.fh[0]+s*4,p.fh[1]];p.hd=[p.hd[0]+c*2.4,p.hd[1],p.hd[2]+c*5];p.H=[p.H[0]+c*3,p.H[1],p.H[2]-c*8,p.H[3]];p.oa=c*14;p.oj7=f>=3&&f<8?1:0;p.fg=f>=2&&f<9?2:1;p.oj=f>=2&&f<9?1:0;p.cj=f>=2&&f<9?1:0;p.rb=f>=1.5&&f<9?1:0;p.rg+=f*36;p.rv=f*24;p.lz=f;p.co=0x1ff;p.tx=f>=1&&f<9?"No.":"Em...";p.tp=f>=1&&f<9?208:164;p.tn=f<1?0:f<9?f:4;if(f>=1&&f<9)p.tp=70;
  p.fx=function(G,p,F,W_){if(f<2||f>=9)return;var q=W_(p.rc),r=p.rr+5,i,j;for(i=0;i<3;i++){var g=(f*36*2+i*120)*RD,R=[];for(j=0;j<=9;j++){var h=g-j*.12;R.push([q[0]+cos(h)*r,q[1]+sin(h)*r,mx(.4,2-j*.18)])}G.p(tub(R),i%2?"am":"cr",i%2?4:5)}}}},
siesta:{n:10,lz:1,K:[{f:0,ta:-110,hd:[84,104,14],or:[-56,-128],fh:[93,130],H:[190,76,72,1.42],N:[[212,206,40],[194,156,35],[174,114,29],[182,86,21]],Tz:[[-18,-8],[-34,6],[-41,30],[-39,56],[-32,84],[-27,102],[-29,112]],oa:26,bo:0,oj:1,oj7:1,tx:"Zzz",tp:176,hn:[78,190],rc:[36,184],wa:-2,wr:1}],
 x:function(p,f){var t=f/10,s=function(d){return sin(TAU*(t-(d||0)))};p.oy+=2.2*s();p.wr+=.6*s(.2);p.ta+=2.6*s(.04);p.hd=[p.hd[0]+.8*s(.1),p.hd[1]+2*s(.1),p.hd[2]+3*s(.14)];p.fh=[p.fh[0]+.8*s(.1),p.fh[1]+2*s(.1)];p.H=[p.H[0],p.H[1]+2.4*s(.3),p.H[2]+3.4*s(.34),p.H[3]];p.lz=fl(f/5);p.co=[0x010,0x010,0x030,0x030,0x010,0x010,0x012,0x012,0x010,0x010][fl(f)];p.tn=[1,1,2,2,3,3,3,3,3,0][fl(f)];p.rg=14+4*s(.3);p.oa+=f===6?-14:0;
  p.trasM=function(G,p,h){var k=.5-.5*cos(TAU*(t+.12)),z=h(11,9);burbuja(G,z[0]+2+k*8,z[1]+k*5,2+k*9)};
  p.fx=function(G,p,F,W_,H){[0,1].forEach(function(i){var u=mod(t+i*.5,1),z=H(4,-22),x=z[0]+14+u*20,y=z[1]+2-u*20;if(u<.08||u>.9)return;var k=u<.4?0:1,g=k?["#####","...#.","..#..",".#...","#####"]:["###",".#.","###"];g.forEach(function(r,j){for(var a=0;a<r.length;a++)if(r[a]==="#")G.p(poli([[rd(x)+a*2,rd(y)+j*2],[rd(x)+a*2+2,rd(y)+j*2],[rd(x)+a*2+2,rd(y)+j*2+2],[rd(x)+a*2,rd(y)+j*2+2]]),"cr",5)})})}}},
gira:{n:10,lz:1,cy:2,K:[Object.assign({f:0},G1,{hd:[134,108,4],rc:[202,166],hn:[170,160],rr:52,vu:1,ca:188,ck:1.06,wr:1,Tz:[[-16,-8],[-40,2],[-58,20],[-74,40],[-88,56],[-102,66],[-112,68]],oa:-30,cj:1})],x:function(p,f){var j=fl(f)%2?1:-1;p.rb=1;p.rg+=f*36;p.rv=f*36;p.lz=f;p.co=0x1ff;p.rc=[p.rc[0]+j*.8,p.rc[1]-j*.8];p.hn=[p.hn[0]+j*.8,p.hn[1]-j*.8];p.hd=[p.hd[0]+j*.6,p.hd[1],p.hd[2]];p.oy+=j*.6;p.bf=1;p.fa=0;p.oj7=2;p.boca=3;p.bo=8+j*2;p.tx="OKE.";p.tp=66;
  p.fx=function(G,p,F,W_){var c=W_(p.rc),i,j;for(i=0;i<5;i++){var g=(f*72+i*72)*RD,r=p.rr+4+(i%2)*3,R=[];for(j=0;j<=9;j++){var h=g-j*.1;R.push([mn(262,c[0]+cos(h)*r),c[1]+sin(h)*r,mx(.4,2.4-j*.22)])}G.p(tub(R),["cr","ro","am","cr","ja"][i],i%2?4:5)}
   for(i=0;i<10;i++){var u=mod(i/10+f/10,1),a=(i*137)*RD-u*2.4,r=p.rr+8+(1-u)*70,x=c[0]+cos(a)*r,y=c[1]+sin(a)*r*.9;if(x<6||x>258||y<6||y>226)continue;petalo(G,x,y,a*57+90,5.4-(1-u)*1.6)}}}}
};
var M1=new Motor(K1,E1);
function cua1(st,f,n){if(!E1[st])st="idle";var G=new Cu(MAT),q=M1.p(st,f);dib1(G,q,{f:f,n:n,st:st,w:M1.w(st,f),r:function(g,w,z){return M1.r(st,f,g,w,z)}});if(q.tb)traba(G,q.tb,f);return G.lienzo()}
/*@/E1*/
function nfs(E,k){var o={};Object.keys(E).forEach(function(s){o[s]=E[s].n});return o}
var CPS={idle:9,run:13,tele:14,ata:14,atb:14,esp:12,dash:16,tired:7,hit:12,burla:10,entra:11,ko:7,nop:10,siesta:6,gira:16},VU={tele:[.5,1],esp:[.334,.75],nop:[.3,.8]};
TALLER.badbuncio={fases:[
 {w:W,h:H,ox:132,oy:224,u:12,cara:[80,99],fijo:1,nf:nfs(E1),cps:CPS,vuelta:VU,dibuja:function(s,f,n){return cua1(s,f,n)}},
 {w:W,h:H,ox:132,oy:224,u:12,cara:[136,64],nf:nfs(E2),cps:CPS,vuelta:VU,dibuja:function(s,f,n){return cua2(s,f,n)}},
 {w:W,h:H,ox:132,oy:224,u:12,cara:[140,50],nf:nfs(E3),cps:CPS,vuelta:VU,dibuja:function(s,f,n){return cua3(s,f,n)}}]};
})();
