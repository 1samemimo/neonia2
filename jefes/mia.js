/* MIA y su gata colosal. Todo se dibuja a resolución nativa, cuadro por cuadro, desde un esqueleto con parámetros.
   Orden del archivo: motor de pluma (P) · paletas · gata · Mia · efectos · las tres fases. */
(function(){"use strict";
var W=264,H=232,N=W*H,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,hy=Math.hypot;
function cl(v,a,b){return v<a?a:v>b?b:v}
function le(a,b,t){return a+(b-a)*t}
function hs(a,b){var h=Math.imul(a|0,374761393)+Math.imul((b||0)|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function no(x,s){var a=fl(x),u=x-a;u=u*u*(3-2*u);return hs(a,s)+(hs(a+1,s)-hs(a,s))*u}
/* ================= MOTOR DE PLUMA =================
   Capa: material + tono por pixel. Tonos: 0 línea · 1 hondo · 2 sombra · 3 base · 4 luz · 5 brillo */
var MA=[null],MI={};
function mat(n,r){MI[n]=MA.length;MA.push(r.map(function(h){var v=parseInt(h.slice(1),16);return(255<<24|(v&255)<<16|(v>>8&255)<<8|v>>16)>>>0}))}
function Capa(){this.m=new Uint8Array(N);this.t=new Uint8Array(N);this.o=new Uint8Array(N)}
var C=Capa.prototype;
/* máscara de un polígono (regla de vuelta distinta de cero, centro de pixel) */
function mask(p){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,i,n=p.length;for(i=0;i<n;i+=2){x0=mn(x0,p[i]);x1=mx(x1,p[i]);y0=mn(y0,p[i+1]);y1=mx(y1,p[i+1])}
 x0=cl(fl(x0),0,W-1);x1=cl(Math.ceil(x1),0,W-1);y0=cl(fl(y0),0,H-1);y1=cl(Math.ceil(y1),0,H-1);var M={x0:x0,y0:y0,x1:x1,y1:y1,d:new Uint8Array(N)};
 for(var y=y0;y<=y1;y++){var Y=y+.5,X=[];for(i=0;i<n;i+=2){var j=(i+2)%n,a=p[i+1],b=p[j+1];if(a===b)continue;if(a<=Y&&b>Y||b<=Y&&a>Y)X.push([p[i]+(p[j]-p[i])*(Y-a)/(b-a),b>a?1:-1])}
  X.sort(function(q,r){return q[0]-r[0]});var w=0;for(i=0;i<X.length-1;i++){w+=X[i][1];if(w){var e=mn(W-1,Math.ceil(X[i+1][0]-.5)-1);for(var x=mx(0,Math.ceil(X[i][0]-.5));x<=e;x++)M.d[y*W+x]=1}}}
 return M}
function une(A,B){for(var i=0;i<N;i++)if(B.d[i])A.d[i]=1;A.x0=mn(A.x0,B.x0);A.y0=mn(A.y0,B.y0);A.x1=mx(A.x1,B.x1);A.y1=mx(A.y1,B.y1);return A}
function resta(A,B){for(var i=0;i<N;i++)if(B.d[i])A.d[i]=0;return A}
function cruza(A,B){for(var i=0;i<N;i++)if(!B.d[i])A.d[i]=0;return A}
/* curva suave por puntos [x,y,...] → polilínea */
function cur(p,cer,k){k=k||6;var n=p.length/2,o=[],i,j;function g(i,q){i=cer?(i%n+n)%n:cl(i,0,n-1);return p[i*2+q]}
 for(i=0;i<(cer?n:n-1);i++)for(j=0;j<k;j++){var t=j/k,t2=t*t,t3=t2*t;for(var q=0;q<2;q++){var a=g(i-1,q),b=g(i,q),c=g(i+1,q),d=g(i+2,q);o.push(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3))}}
 if(!cer)o.push(p[p.length-2],p[p.length-1]);return o}
/* contorno de pelo: puntos [x,y,alto del mechón,inclinación]. Mechones grandes, medianos y chicos, siempre puntiagudos */
function pelo(P,sem,op){op=op||{};var n=P.length/4,D=[],i,j,k=8;function g(i,q){return P[((i%n+n)%n)*4+q]}
 for(i=0;i<n;i++)for(j=0;j<k;j++){var t=j/k,t2=t*t,t3=t2*t,r=[];for(var q=0;q<2;q++){var a=g(i-1,q),b=g(i,q),c=g(i+1,q),d=g(i+2,q);r.push(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3))}r.push(le(g(i,2),g(i+1,2),t),le(g(i,3),g(i+1,3),t));D.push(r)}
 var ar=0,S=[0];for(i=0;i<D.length;i++){var A=D[i],B=D[(i+1)%D.length];ar+=A[0]*B[1]-B[0]*A[1];S.push(S[i]+hy(B[0]-A[0],B[1]-A[1]))}
 var T=S[S.length-1],sg=ar>0?1:-1;function at(s){s=(s%T+T)%T;var i=0,h=S.length-2;while(i<h){var m=(i+h+1)>>1;if(S[m]<=s)i=m;else h=m-1}var A=D[i],B=D[(i+1)%D.length],u=(s-S[i])/((S[i+1]-S[i])||1),dx=B[0]-A[0],dy=B[1]-A[1],l=hy(dx,dy)||1;return[A[0]+dx*u,A[1]+dy*u,A[2]+(B[2]-A[2])*u,A[3]+(B[3]-A[3])*u,dx/l,dy/l]}
 var o=[],s=0,c=0;while(s<T-.01){var p=at(s);if(p[2]<1){o.push(p[0],p[1]);s+=1.6;continue}
  var z=[.62,1.15,.8,1.35,.7,1][c%6]*(.82+.36*hs(c,sem))*(op.gru===0?1:.5+1*no(s/24,sem+3)),L=mn((op.L||1.55)*p[2]*z+2.4,T-s),hh=p[2]*z,le1=p[3],a=at(s),b=at(s+L),m=at(s+L*(.5+.42*le1)),nx=m[5]*sg,ny=-m[4]*sg,tx=m[0]+nx*hh+m[4]*hh*le1*.75,ty=m[1]+ny*hh+m[5]*hh*le1*.75,c1=at(s+L*(.5-.3*le1)),kx=c1[0]+nx*hh*.72,ky=c1[1]+ny*hh*.72,bx=b[0]-nx*hh*.16,by=b[1]-ny*hh*.16;
  if(le1<0){/* se peina hacia atrás: primero la orilla corta */for(j=0;j<5;j++){var t=j/5;o.push(le(a[0],tx,t),le(a[1],ty,t))}for(j=0;j<6;j++){var t=j/6,u=1-t;o.push(u*u*tx+2*u*t*kx+t*t*bx,u*u*ty+2*u*t*ky+t*t*by)}}
  else{for(j=0;j<6;j++){var t=j/6,u=1-t;o.push(u*u*a[0]+2*u*t*kx+t*t*tx,u*u*a[1]+2*u*t*ky+t*t*ty)}for(j=0;j<4;j++){var t=j/4;o.push(le(tx,bx,t),le(ty,by,t))}}
  s+=L;c++}
 return o}
/* cinta de ancho variable: q=[x,y,r,...] → {p:polígono, uv(x,y)→[u 0..1, w -1..1, r]} */
function cinta(q,k,pun){k=k||8;var n=q.length/3,L=[],i,j;function g(i,o){return q[cl(i,0,n-1)*3+o]}
 for(i=0;i<n-1;i++)for(j=0;j<k+(i===n-2?1:0);j++){var t=j/k,t2=t*t,t3=t2*t,r=[];for(var o=0;o<2;o++){var a=g(i-1,o),b=g(i,o),c=g(i+1,o),d=g(i+2,o);r.push(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3))}var a=g(i-1,2),b=g(i,2),c=g(i+1,2),d=g(i+2,2);r.push(mx(0,.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3)));L.push(r)}
 var I=[],Dd=[],s=[0];for(i=0;i<L.length;i++){var A=L[mx(0,i-1)],B=L[mn(L.length-1,i+1)],dx=B[0]-A[0],dy=B[1]-A[1],l=hy(dx,dy)||1;L[i].push(dx/l,dy/l);if(i)s.push(s[i-1]+hy(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]))}
 function cap(P,a0,o){var m=mx(2,Math.ceil(P[2]*1.2));for(var i=0;i<=m;i++){var a=a0+PI*i/m;o.push(P[0]+cos(a)*P[2],P[1]+sin(a)*P[2])}}
 for(i=0;i<L.length;i++){var P=L[i];I.push(P[0]-P[4]*P[2],P[1]+P[3]*P[2]);Dd.push(P[0]+P[4]*P[2],P[1]-P[3]*P[2])}
 var o=[],Z=L[L.length-1],Q=L[0];if(Q[2]>.7)cap(Q,Math.atan2(Q[3],-Q[4]),o);var R=[];for(i=Dd.length-2;i>=0;i-=2)R.push(Dd[i],Dd[i+1]);
 /* lado izquierdo (I) hacia adelante, tapa, lado derecho de regreso */
 o=[];for(i=0;i<I.length;i++)o.push(I[i]);if(Z[2]>.7){var a0=Math.atan2(Z[3],-Z[4]),m=mx(3,Math.ceil(Z[2]*1.5));for(i=1;i<m;i++){var a=a0-PI*i/m;o.push(Z[0]+cos(a)*Z[2],Z[1]+sin(a)*Z[2])}}o=o.concat(R);if(Q[2]>.7){var a0=Math.atan2(-Q[3],Q[4]),m=mx(3,Math.ceil(Q[2]*1.5));for(i=1;i<m;i++){var a=a0-PI*i/m;o.push(Q[0]+cos(a)*Q[2],Q[1]+sin(a)*Q[2])}}
 var T=s[s.length-1]||1;return{p:o,L:L,T:T,s:s,uv:function(x,y){var bd=1e9,r=[0,0,1];for(var i=0;i<L.length-1;i++){var A=L[i],B=L[i+1],dx=B[0]-A[0],dy=B[1]-A[1],l2=dx*dx+dy*dy||1e-6,t=cl(((x-A[0])*dx+(y-A[1])*dy)/l2,0,1),ex=x-A[0]-dx*t,ey=y-A[1]-dy*t,R=le(A[2],B[2],t)||.5,d=(ex*ex+ey*ey)/(R*R+.01);if(d<bd){bd=d;r[0]=(s[i]+(s[i+1]-s[i])*t)/T;r[1]=(ey*dx-ex*dy)/Math.sqrt(l2)/R;r[2]=R}}return r},at:function(u){var q=cl(u,0,1)*T,i=0;while(i<L.length-2&&s[i+1]<q)i++;var A=L[i],B=L[i+1],t=cl((q-s[i])/((s[i+1]-s[i])||1),0,1);return[le(A[0],B[0],t),le(A[1],B[1],t),le(A[2],B[2],t),le(A[3],B[3],t),le(A[4],B[4],t)]}}}
function eli(x,y,a,b,r,n){n=n||28;var o=[],c=cos(r||0),s=sin(r||0);for(var i=0;i<n;i++){var t=i/n*TAU,u=cos(t)*a,v=sin(t)*b;o.push(x+u*c-v*s,y+u*s+v*c)}return o}
/* pinta una máscara. f(x,y) → material*8+tono, o número de tono si se da op.m · op.sep: línea alrededor sobre lo que ya había · op.som: sombra arrojada */
C.pinta=function(M,f,op){op=op||{};var o=op.sinO?2:1,x,y,i,self=this,base=op.m?MI[op.m]*8:0,dx=op.sx==null?2:op.sx,dy=op.sy==null?3:op.sy;if(typeof f==="number"){var q=f;f=function(){return q}}
 if(op.som)for(y=mx(0,M.y0);y<=mn(H-1,M.y1+dy);y++)for(x=mx(0,M.x0);x<=mn(W-1,M.x1+mx(0,dx));x++){i=y*W+x;if(M.d[i]||!this.m[i])continue;var a=x-dx,b=y-dy;if(a>=0&&a<W&&b>=0&&M.d[b*W+a]&&this.t[i]>1)this.t[i]-=1}
 if(op.sep!==0)for(y=mx(1,M.y0-1);y<=mn(H-2,M.y1+1);y++)for(x=mx(1,M.x0-1);x<=mn(W-2,M.x1+1);x++){i=y*W+x;if(M.d[i]||!this.m[i])continue;if(M.d[i-1]||M.d[i+1]||M.d[i-W]||M.d[i+W]){if(op.sep===2)this.t[i]=mx(1,mn(this.t[i],2));else this.t[i]=0}}
 for(y=M.y0;y<=M.y1;y++)for(x=M.x0;x<=M.x1;x++){i=y*W+x;if(!M.d[i])continue;if(op.on&&!this.m[i])continue;var v=f(x+.5,y+.5,i);if(v==null)continue;v+=base;this.m[i]=v>>3;this.t[i]=v&7;this.o[i]=op.on?this.o[i]:o}
 return this};
/* línea de pixeles con grueso entero */
C.lin=function(p,m,t,g,op){g=g||1;op=op||{};var k=MI[m];for(var i=0;i<p.length-2;i+=2){var a=p[i],b=p[i+1],c=p[i+2],d=p[i+3],n=mx(1,Math.ceil(mx(ab(c-a),ab(d-b))));for(var j=0;j<=n;j++){var x=fl(le(a,c,j/n)),y=fl(le(b,d,j/n));for(var u=0;u<g;u++)for(var v=0;v<g;v++){var X=x+u,Y=y+v;if(X<0||Y<0||X>=W||Y>=H)continue;var q=Y*W+X;if(op.on&&!this.m[q])continue;this.m[q]=k;this.t[q]=t;if(!op.on)this.o[q]=op.sinO?2:this.o[q]||1}}}return this};
C.px=function(x,y,m,t,on){x=fl(x);y=fl(y);if(x<0||y<0||x>=W||y>=H)return this;var i=y*W+x;if(on&&!this.m[i])return this;this.m[i]=MI[m];this.t[i]=t;if(!this.o[i])this.o[i]=1;return this};
/* dibujo a mano: renglones de letras; clave: letra → [material,tono] */
C.mapa=function(x,y,R,K,esp){for(var j=0;j<R.length;j++)for(var i=0;i<R[j].length;i++){var k=K[R[j][esp?R[j].length-1-i:i]];if(k)this.px(x+i,y+j,k[0],k[1])}return this};
C.hay=function(x,y){x=fl(x);y=fl(y);return x>=0&&y>=0&&x<W&&y<H&&this.m[y*W+x]>0};
/* junta capas en orden y les pone tinta por fuera; cada capa se contornea sola para que no se peguen */
function hoja(){var c=new Uint32Array(N);return{c:c,capa:function(K,op){op=op||{};var i,x,y,ink=op.ink||INK;if(!op.sinTinta)for(y=0;y<H;y++)for(x=0;x<W;x++){i=y*W+x;if(K.m[i])continue;if(x>0&&K.o[i-1]===1||x<W-1&&K.o[i+1]===1||y>0&&K.o[i-W]===1||y<H-1&&K.o[i+W]===1)c[i]=ink}
  for(i=0;i<N;i++)if(K.m[i])c[i]=MA[K.m[i]][K.t[i]];return this},lienzo:function(){var v=document.createElement("canvas");v.width=W;v.height=H;var g=v.getContext("2d"),d=g.createImageData(W,H);new Uint32Array(d.data.buffer).set(c);g.putImageData(d,0,0);return v}}}
var INK=(255<<24|0x10<<16|0x06<<8|0x09)>>>0;
/* sombra que una capa echa sobre otra */
C.sombraDe=function(K,dx,dy,n){for(var y=H-1;y>=0;y--)for(var x=W-1;x>=0;x--){var i=y*W+x;if(!this.m[i])continue;var a=x-dx,b=y-dy;if(a>=0&&b>=0&&a<W&&K.m[b*W+a]&&K.o[b*W+a]===1&&!K.m[i]&&this.t[i]>1)this.t[i]=mx(1,this.t[i]-(n||1))}return this};
/* contraluz de neón: 1 px por dentro de la orilla derecha, por tramos largos. L=[[material,tono],...] que se turnan a lo alto · solo: materiales que lo reciben */
C.contra=function(L,op){op=op||{};var AX=op.a?Math.round(op.a[0]):0,AY=op.a?Math.round(op.a[1]):0,so=op.solo&&op.solo.map(function(q){return MI[q]}),ho=op.ho||.5,x,y,i,pr=[];for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;if(!this.m[i]||this.o[i]!==1||this.m[i+1]&&this.m[i+W+1]||!this.m[i-1])continue;if(this.m[i+1]&&!op.abajo)continue;if(so&&so.indexOf(this.m[i])<0)continue;var v=no((y-AY)/(op.paso||13)+(x-AX)/61+(op.sem||0),77);if(v<ho)continue;pr.push(i,L[(fl((y-AY)/(op.alto||46)+(op.sem||0)*7)%L.length+L.length)%L.length])}
 for(i=0;i<pr.length;i+=2){this.m[pr[i]]=MI[pr[i+1][0]];this.t[pr[i]]=pr[i+1][1]}return this};
/* filo de luna: sube un tono la orilla de arriba a la izquierda, por tramos */
C.luna=function(so,op){op=op||{};var AX=op.a?Math.round(op.a[0]):0,AY=op.a?Math.round(op.a[1]):0;so=so.map(function(q){return MI[q]});for(var y=1;y<H-1;y++)for(var x=1;x<W-1;x++){var i=y*W+x;if(!this.m[i]||this.o[i]!==1||so.indexOf(this.m[i])<0)continue;if(this.m[i-1]&&this.m[i-W])continue;if(no((x-AX)/12+(y-AY)/19+(op.sem||0),41)<(op.ho||.42))continue;this.t[i]=mn(5,mx(this.t[i]+1,op.min||4))}return this};
/* ---- luz ---- */
function q5(v,op){return v>.86?5:v>.44?4:v>-.14?3:v>-.58?2:1}
function luz(cx,cy,rx,ry,b){b=b||0;return function(x,y){var u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1){var k=1/Math.sqrt(d);u*=k;v*=k;d=1}return -.5*u-.72*v+.4*Math.sqrt(1-d)-.12+b}}
/* mechones por dentro: corre el punto en el sentido del pelo; todo límite de tono o de raya sale en picos */
function peina(fx,fy,P,A,sem){var l=hy(fx,fy)||1;fx/=l;fy/=l;return function(x,y){var b=-x*fy+y*fx;b=b/P+no(b/P/2.3,sem)*1.1;var i=fl(b),f=b-i,h=.45+.75*hs(i,sem),k=(f<.62?Math.pow(f/.62,1.25):Math.pow((1-f)/.38,1.4))*h*A;return[x-fx*k,y-fy*k]}}
/* lo mismo, con el pelo que sale en abanico desde un centro */
function peinaR(cx,cy,P,A,sem,gi,r0){return function(x,y){var dx=x-cx,dy=y-cy,r=hy(dx,dy)||1,a=Math.atan2(dy,dx),b=a*30/P;b+=no(b/2.3+40,sem)*1.1;var i=fl(b),f=b-i,h=.45+.75*hs(i,sem),k=(f<.62?Math.pow(f/.62,1.25):Math.pow((1-f)/.38,1.4))*h*A*cl((r-(r0||14)*.45)/(r0||14),0,1),c=cos(gi||0),s=sin(gi||0);dx/=r;dy/=r;return[x-(dx*c-dy*s)*k,y-(dx*s+dy*c)*k]}}
/* marco local: origen, giro y escala de construcción (los puntos se vuelven a trazar, no se gira ninguna imagen) */
function marco(x,y,a,k){var c=cos(a),s=sin(a);k=k||1;var f=function(u,v){return[x+(u*c-v*s)*k,y+(u*s+v*c)*k]};f.l=function(p){var o=[];for(var i=0;i<p.length;i+=2){var q=f(p[i],p[i+1]);o.push(q[0],q[1])}return o};f.p=function(P){var o=[];for(var i=0;i<P.length;i+=4){var q=f(P[i],P[i+1]);o.push(q[0],q[1],P[i+2]*k,P[i+3])}return o};f.c=function(P){var o=[];for(var i=0;i<P.length;i+=3){var q=f(P[i],P[i+1]);o.push(q[0],q[1],P[i+2]*k)}return o};f.inv=function(X,Y){var u=(X-x)/k,v=(Y-y)/k;return[u*c+v*s,-u*s+v*c]};f.a=a;f.k=k;f.x=x;f.y=y;return f}
/*FIN_MOTOR*/
/* ================= PALETAS (sombra a violeta, luz a durazno) ================= */
mat("g",["#2a1226","#502438","#803e40","#b4683c","#e09a50","#fcd088"]); /* atigrada café */
mat("r",["#1a0a1c","#32152e","#542238","#783640","#985040","#c07a44"]); /* rayas */
mat("k",["#4a2442","#84506e","#bd8a94","#efd0aa","#fdeccc","#fffaea"]); /* crema */
mat("h",["#170a1a","#2e1428","#4c2234","#743a38","#a8643c","#e0a45c"]); /* pelo de Mia */
mat("s",["#6a2c44","#a8505c","#e08a80","#ffbe9e","#ffdcc0","#fff2e0"]); /* piel */
mat("b",["#6a1c50","#a43a74","#dc689a","#fc9cbc","#ffc8d8","#fff0f2"]); /* rosa */
mat("n",["#0c0814","#181026","#281a3c","#3e2a5a","#5e4482","#8c72b0"]); /* tela negra violeta */
mat("w",["#50406c","#8474a0","#b8aac8","#e6def0","#fbf6ff","#ffffff"]); /* blanco */
mat("c",["#0c3a58","#12688a","#1ca4c0","#34e0ea","#96fbf4","#e8fffc"]); /* cian */
mat("m",["#5a0c50","#941a78","#d62e9c","#ff5cbc","#ff9cd8","#ffe0f4"]); /* magenta */
mat("y",["#7a2418","#d04c30","#ff9430","#ffd040","#fff088","#fffce0"]); /* amarillo */
mat("p",["#5c1a34","#8c2e48","#c4505c","#f0847c","#ffb4a0","#ffdcc8"]); /* nariz y cojinetes */
mat("o",["#1c2c18","#3a5420","#749028","#b8cc38","#e8f078","#ffffd8"]); /* iris de la gata */
mat("i",["#07060e","#07060e","#07060e","#07060e","#07060e","#07060e"]); /* tinta */
mat("e",["#05050f","#0e0f2c","#191d4e","#262e72","#4456ac","#86a0ea"]); /* pelaje medianoche */
mat("v",["#241e4c","#3e3874","#625ca4","#9490cc","#c8ccf0","#ffffff"]); /* pechera lunar */
/* ================= GATA ================= */
function m8(n,t){return MI[n]*8+t}
/* oreja de gata: base a, base b y punta en marco local; h = pelusa de adentro */
function oreja(K,F,a,b,t,op){op=op||{};var mt=op.m||"g",mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],P=[a[0],a[1],0,0,le(a[0],t[0],.55)+(t[1]-a[1])*-.0-(op.cv||0),le(a[1],t[1],.55),0,0,t[0],t[1],0,0,le(b[0],t[0],.5)+(op.cv||0),le(b[1],t[1],.5),0,0,b[0],b[1],0,0];
 P=P.map(function(v){return v});var M=mask(pelo(F.p(P),3)),q=F(mid[0],mid[1]),e=F(t[0],t[1]),L=luz(q[0],le(q[1],e[1],.4),26*F.k,30*F.k,op.b||0),pn=peina(e[0]-q[0],e[1]-q[1],5,-6,5);
 K.pinta(M,function(x,y){var z=pn(x,y);return m8(mt,q5(L(z[0],z[1])))},{som:1});
 /* hueco rosa y pelusa crema */
 var ia=[le(a[0],b[0],op.d0||.24),le(a[1],b[1],op.d0||.24)],ib=[le(a[0],b[0],op.d1||.86),le(a[1],b[1],op.d1||.86)],it=[le(mid[0],t[0],.78),le(mid[1],t[1],.78)],G=mask(cur(F.l([ia[0],ia[1],le(ia[0],it[0],.6),le(ia[1],it[1],.6),it[0],it[1],le(ib[0],it[0],.55),le(ib[1],it[1],.55),ib[0],ib[1]]),1));
 var pr=peina(e[0]-q[0],e[1]-q[1],5,9,9);
 K.pinta(G,function(x,y){var z=pr(x,y),d=((z[0]-q[0])*(e[0]-q[0])+(z[1]-q[1])*(e[1]-q[1]))/(Math.pow(e[0]-q[0],2)+Math.pow(e[1]-q[1],2));if(d<.3)return m8("k",x<q[0]?4:3);var c=(x-q[0])*(op.la||1);return m8("p",d>.62?1:c>2?1:2)},{sep:2})}
/* cabeza: F marco · e={izq,der: 0 cerrado..1 abierto, boca 0..1, mira:[x,y], giro:-1..1, nieve} */
function cabeza(K,F,e){var g=(e.giro||0),k=F.k,O=F(0,0),L=luz(O[0]-2*k,O[1]-3*k,46*k,35*k,.16),ea=e.ore||[0,0];
 /* orejas atrás */
 oreja(K,F,[-34+g*2,-14],[-9+g*3,-28],[-36+g*3+ea[0]*8,-47+ab(ea[0])*6],{cv:3,d0:.2,d1:.8,la:-1});
 oreja(K,F,[10+g*3,-28],[36+g*2,-13],[38+g*4+ea[1]*8,-45+ab(ea[1])*6],{cv:3,d0:.22,d1:.82,b:-.25});
 if(e.trasOrejas)e.trasOrejas();
 var P=[-14,-29,0,0, 0,-31,0,0, 16,-29,0,0, 29,-20,3,.5, 39,-6,6,.7, 45,8,9,.7, 40,20,9,.6, 26,28,7,.4, 8,31,4,.2, -8,31,4,-.2, -26,28,7,-.4, -40,20,9,-.6, -45,8,9,-.7, -39,-6,6,-.7, -29,-20,3,-.5];
 var M=mask(pelo(F.p(P),11,{L:1.35})),mzx=g*7,pnR=peinaR(F(mzx*.6,2)[0],F(mzx*.6,2)[1],7*k,9*k,21,0);
 function R(x,y){/* patrón: raya, crema o café, en coordenadas de la cabeza */
  var z=pnR(x,y),q=F.inv(z[0],z[1]),u=q[0]-mzx*.55,v=q[1],a=ab(u+.5),w;
  /* M de la frente */
  if(v<-9){w=2.1+(-v-9)*.05;if(a<w*.8&&v<-13)return"r";var l1=8.5+(-v-10)*.16;if(ab(a-l1)<w*(v<-12?1:.6))return"r";var l2=17+(-v-9)*.30;if(ab(a-l2)<w*.9&&v<-11)return"r"}
  /* rayas del cachete: salen del ojo y caen */
  var c1=2+(a-24)*.18,c2=11+(a-24)*.42;if(a>25&&ab(v-c1)<2.2*(1-(a-25)/40))return"r";if(a>26&&ab(v-c2)<2.1*(1-(a-26)/40))return"r";
  /* crema: hocico, barba, antifaz bajo los ojos */
  var h=(u*u)/(17*17)+(v-15)*(v-15)/(13*13);if(h<1)return"k";if(v>15+a*.10&&v>17)return"k";if(a>9&&a<23&&v>-12-(a>16?0:1)&&v<-8.5)return"k";if(a<4.5&&v>-6)return"k";if(a>24&&v>20)return"k";
  return"g"}
 K.pinta(M,function(x,y){var z=pnR(x,y),m=R(x,y),v=L(z[0],z[1]);return m8(m,q5(v+(m==="k"?.08:0)))},{som:1});
 /* sombra honda bajo el hocico se pinta con la barba; ojos */
 ojoG(K,F,-17+g*6,-1,(10.5+g*1.5),e.izq,e.mira||[0,0],-1,e);ojoG(K,F,16+g*5,-1,(10.5-g*1.5),e.der,e.mira||[0,0],1,e);
 hocico(K,F,mzx,e)}
function ojoG(K,F,u,v,w,ab1,mi,la,e){var k=F.k,i;
 if(e.ojo==="aprieta"){K.lin(F.l([u+la*w,v-5,u-la*w*.8,v+1,u+la*w*.9,v+6]),"i",3,2,{on:1});return}
 if(e.ojo==="feliz"){K.lin(cur(F.l([u-w,v+4,u-w*.6,v-1.6,u,v-3.6,u+w*.6,v-1.6,u+w,v+4]),0,8),"i",3,2,{on:1});var q=F(u+la*(w+4),v+1);K.lin([].concat(F(u+la*w,v+3),q),"i",3,2,{on:1});return}
 if(ab1<.12){/* dormido: párpado en arco con pestañas gordas */
  var p=cur(F.l([u-w,v-1,u-w*.55,v+3.4,u,v+4.6,u+w*.55,v+3.4,u+w,v-1]),0,8);K.lin(p,"i",3,k>.8?2:1,{on:1});var q=F(u+la*w,v-1),r=F(u+la*(w+4),v-4);K.lin([q[0],q[1],r[0],r[1]],"i",3,2,{on:1});var s0=F(u+la*w*.55,v+4),s1=F(u+la*(w*.8),v+7);K.lin([s0[0],s0[1],s1[0],s1[1]],"i",3,1,{on:1});return}
 var hA=9.5*ab1,hB=7.5*mn(1,ab1+.35),bv=e.ceno?1:0;
 /* forma: párpado de arriba más plano cuando está adormilada */
 var con=[u-w,v+la*-2+(la<0?-2:2)*0+1, u-w*.5,v-hA*.86, u+w*.1,v-hA, u+w*.62,v-hA*.8, u+w,v+1, u+w*.55,v+hB*.82, u-w*.05,v+hB, u-w*.6,v+hB*.75];
 if(bv){con[la<0?8:0]+=0;con[la<0?7:3]+=hA*.55;con[la<0?5:5]+=hA*.18}
 var bor=con.map(function(c,i){return i%2?v+(c-v)*1+(c<v?-1.9:1.4):u+(c-u)*1.13}),Mb=mask(cur(F.l(bor),1));K.pinta(Mb,m8("i",3),{sep:0});
 var Mo=mask(cur(F.l(con),1)),c=F(u+mi[0]*2.4,v+mi[1]*2),rI=8.6*k,sl=(e.pup==null?.34:e.pup)*rI,pq=1+mx(0,(e.pup||.34)-.34)*2.4;
 K.pinta(Mo,function(x,y){var dx=x-c[0],dy=y-c[1],d=hy(dx,dy),q=F.inv(x,y),lid=q[1]-(v-hA);if(Math.pow(ab(dx)/sl,pq)+Math.pow(ab(dy)/(rI*.98),pq)<1)return m8("i",3);if(lid<2.6)return m8("o",d<rI?1:1);if(d<rI*.55)return m8("o",dy>0?4:3);if(d<rI)return m8("o",dy>rI*.35?4:dy<-rI*.2?2:3);return m8("o",4)},{sep:0});
 var b=F(u-3.4+mi[0]*2,v-hA*.42);K.px(b[0],b[1],"w",5);K.px(b[0]+1,b[1],"w",5);K.px(b[0],b[1]+1,"w",5);K.px(b[0]+1,b[1]+1,"w",5);var b2=F(u+3.6+mi[0]*2,v+hB*.42);K.px(b2[0],b2[1],"w",5);
 /* pestaña de fuera */
 var q=F(u+la*w*1.02,v),r=F(u+la*(w+5),v-3.5);K.lin([q[0],q[1],r[0],r[1]],"i",3,2,{on:1})}
function hocico(K,F,mz,e){var k=F.k,b=e.boca||0,O=F(mz,13);
 if(b>.1){/* boca abierta */
  var bh=6+b*15,B=cur(F.l([mz-9-b*2,16, mz,15, mz+9+b*2,16, mz+9+b*2,18+bh*.5, mz+5,18+bh, mz-5,18+bh, mz-9-b*2,18+bh*.5]),1),MB=mask(B),q=F(mz,18+bh*.9);
  /* barba */
  var J=mask(pelo(F.p([mz-12-b*2,16,0,0, mz,14,0,0, mz+12+b*2,16,0,0, mz+12+b*2,20+bh*.5,2,.5, mz+7,21+bh,4,.3, mz-7,21+bh,4,-.3, mz-12-b*2,20+bh*.5,2,-.5]),31));K.pinta(J,function(x,y){return m8("k",F.inv(x,y)[0]>mz+4?2:3)});
  K.pinta(MB,function(x,y){return m8("p",F.inv(x,y)[1]<17+bh*.45?0:1)});K.pinta(cruza(mask(eli(q[0],q[1],6.5*k,bh*.42*k,F.a)),MB),function(x,y){return m8("p",x<q[0]?4:3)});
  [[-7.5,1],[7.5,1]].forEach(function(c){var u=mz+c[0];K.pinta(mask(F.l([u-2.4,16,u+2.4,16,u+c[0]*-.05,24+b*2])),function(x,y){return m8("w",x>F(u,0)[0]+.6?2:4)},{sep:0})});
  if(b>.4)[[-5.5,1],[5.5,1]].forEach(function(c){var u=mz+c[0];K.pinta(mask(F.l([u-1.6,18+bh-1,u+1.6,18+bh-1,u,18+bh-5.5])),m8("w",3),{sep:0})})}
 /* lengua de fuera */if(e.len){var LL=e.len;K.pinta(mask(cur(F.l([mz-5,15, mz+5,15, mz+5.6,18+LL*7, mz+3.6,21+LL*11, mz-.4,22+LL*11.6, mz-4,20.6+LL*10.6, mz-5.6,18+LL*6]),1,5)),function(x,y){var q=F.inv(x,y),u=q[0]-mz;return m8("p",ab(u+.2)<.6&&q[1]<19+LL*8?2:u<-1?4:3)})}
 /* dos cachetitos del hocico */
 [[7,1],[-7,-1]].forEach(function(c){var u=mz+c[0],q=F(u,13);var M=mask(pelo(F.p([u-9,11,0,0, u-3,6,0,0, u+4,6,0,0, u+9,11,0,0, u+8,17,c[1]>0?2:0,.5, u,20,1.5,c[1]*.4, u-8,17,c[1]<0?2:0,-.5]),41+c[0])),L=luz(q[0],q[1],10*k,8*k,.18);K.pinta(M,function(x,y){return m8("k",mx(2,q5(L(x,y))))},{sep:2});
  /* puntitos de bigote, en racimo */[[-2,-1],[2,1],[-1,3]].forEach(function(d){var z=F(u+c[1]*3+d[0]*c[1],13+d[1]);K.px(z[0],z[1],"k",1)})});
 /* nariz */
 var q=F(mz,7);K.pinta(mask(cur(F.l([mz-5.5,4, mz,3, mz+5.5,4, mz+3,8, mz,10, mz-3,8]),1,4)),function(x,y){return m8("p",y<q[1]-1*k&&x<q[0]+2?5:y<q[1]+1?3:2)});
 /* boca en w */
 if(b<=.1){K.lin(cur(F.l([mz-9,16.5, mz-6,19, mz-2,18.5, mz,15.5, mz,11]),0,5),"r",0,1,{on:1});K.lin(cur(F.l([mz+9,16.5, mz+6,19, mz+2,18.5, mz,15.5]),0,5),"r",0,1,{on:1})}
 else{var z=F(mz,10),z2=F(mz,15);K.lin([z[0],z[1],z2[0],z2[1]],"r",0,1,{on:1})}}
function bigotes(K,F,mz,fase,m,t){[[-1,0,-7,0],[-1,1,1,1],[-1,2,8,2],[1,0,-7,3],[1,1,1,4],[1,2,8,5]].forEach(function(b){var o=sin((fase||0)*TAU+b[3])*1.5;K.lin(cur(F.l([mz+b[0]*13,12+b[1]*2.4, mz+b[0]*30,9+b[2]*.6+o*.4, mz+b[0]*(49-ab(b[2]-1)*.5),11+b[2]*1.1+o]),0,8),m||"w",t||4,1,{sinO:1})})}

/* garra curva: base, largo, ancho y hacia dónde */
function garra(K,F,u,v,a,l,w,cv){var c=cos(a),s=sin(a),k=cv||0;function q(d,n){return[u+c*d-s*(n+k*d*d/l),v+s*d+c*(n+k*d*d/l)]}var p=[].concat(q(-1,-w),q(l*.4,-w*.8),q(l*.75,-w*.35),q(l,0),q(l*.7,w*.45),q(l*.35,w*.95),q(-1,w)),O=F.apply(null,q(l*.4,0));K.pinta(mask(cur(F.l(p),1,4)),function(x,y){var d=(x-O[0])*.6+(y-O[1])*.8;return m8("w",d<-.8?5:d<1.8?3:2)})}
/* palma en escorzo hacia la cámara: cojinetes, dedos abiertos y garras. k=1 → 66 px de ancho */
function palma(K,F,op){op=op||{};var k=F.k,O=F(0,0),L=luz(O[0],O[1]-4*k,36*k,36*k,.1),pn=peinaR(O[0],O[1],6*k,6*k,51,0,20*k),ab0=op.abre==null?1:op.abre,M=op.pal||{g:"g",k:"k",p:"p"};
 K.pinta(mask(pelo(F.p([-27,-2,0,0, 0,-14,0,0, 27,-2,0,0, 30,12,4,.6, 23,28,6,.5, 8,34,5,.2, -8,34,5,-.2, -23,28,6,-.5, -30,12,4,-.6]),15,{L:1.5})),function(x,y){var z=pn(x,y);return m8(F.inv(z[0],z[1])[1]>20?M.k:M.g,q5(L(z[0],z[1])))},{som:1});
 [[-25,-9,-.72],[25,-9,.72],[-9.4,-21,-.24],[9.4,-21,.24]].forEach(function(d,i){var u=d[0]*(.8+.2*ab0),v=d[1],a=d[2]*ab0,G=marco(F(u,v)[0],F(u,v)[1],F.a+a,k),g=F(u,v),l2=luz(g[0],g[1],13*k,15*k,.1+(u<0?.06:-.2));
  garra(K,G,0,-12,-PI/2,17,3.6,u<0?.22:-.22);
  K.pinta(mask(cur(G.l([-10.5,10, -11.4,0, -8.4,-10.5, 0,-14, 8.4,-10.5, 11.4,0, 10.5,10, 0,14]),1,6)),function(x,y){return m8(M.g,q5(l2(x,y)))},{som:1});
  var B=mask(cur(G.l([-6.2,3.6, -6,-4, 0,-9.4, 6,-4, 6.2,3.6, 0,6.6]),1,6)),b=G(0,-2);K.pinta(B,function(x,y){var q=G.inv(x,y),n=(q[0]+q[1]*.8);return m8(M.p,q[0]<-.6&&q[1]<-1.6&&q[0]>-4&&q[1]>-6?5:n<-1.4?4:n>5?2:3)},{sep:2})});
 K.pinta(mask(cur(F.l([-17,17, -18.6,9, -13,2.4, -6,-3.4, 0,-5, 6,-3.4, 13,2.4, 18.6,9, 17,17, 10,20.4, 0,17.4, -10,20.4]),1,6)),function(x,y){var q=F.inv(x,y),n=q[0]*.7+q[1]-6;if(q[0]>-11&&q[0]<-3&&q[1]>1.4&&q[1]<5.4-(q[0]+11)*.3)return m8(M.p,5);return m8(M.p,n<-6?4:n>11?1:n>5?2:3)},{sep:2})}
/* estela de zarpazo: medias lunas que engordan hacia el golpe */
function estela(K,cx,cy,r,g,a0,a1,m,t,op){op=op||{};var n=26,o=[],i,k,a,ry=op.ry||1;for(i=0;i<=n;i++){k=i/n;a=le(a0,a1,k);o.push(cx+cos(a)*r,cy+sin(a)*r*ry)}for(i=n;i>=0;i--){k=i/n;a=le(a0,a1,k);var w=g*Math.pow(mx(0,sin(PI*Math.pow(k,2))),.9);o.push(cx+cos(a)*(r-w),cy+sin(a)*(r-w)*ry)}K.pinta(mask(o),m8(m,t),{sep:0,sinO:1})}
/* ================= MIA ================= */
/* mechón de pelo: puntos [x,y,r,...]; termina en punta. bri=[u0,u1] banda de brillo en zigzag */
function mechon(K,q,mt,op){op=op||{};var R=cinta(q,8),b=op.b||0,bri=op.bri,sem=op.sem||1,RM=0;for(var k=2;k<q.length;k+=3)RM=mx(RM,q[k]);var NH=mx(2,Math.round(RM/1.9));K.pinta(mask(R.p),function(x,y){var c=R.uv(x,y),u=c[0],w=c[1],P=R.at(u),v=(-P[4]*w*-1)*0+(-(-P[4]*w)*.45-(P[3]*w)*.75)*-1*-1+b,r=c[2];
  /* v: qué tanto mira la orilla hacia la luz (arriba a la izquierda) */
  var t=v>.42?4:v>-.45?3:2;if(op.plano)t=3+(op.plano|0);
  if(RM>3.2){var z=(w+1)*.5*NH,i=fl(z),f=z-i,h=hs(i,sem);if(i>0&&f<NH/(2*r)*1.02&&u>.06+.34*h&&u<.62+.36*hs(i,sem+4))t=mx(1,t-1);if(bri){var e=(f<.5?f:1-f)*2,o=(h-.5)*.05;if(u>bri[0]+o+(1-e)*.05&&u<bri[1]+o-(1-e)*.07)t=op.tb||5}}
  else if(bri&&u>bri[0]&&u<bri[1]&&ab(w)<.7)t=op.tb||5;
  var pt=op.pun;if(pt){var z=(w+1)*.5*NH,f=z-fl(z),j=(f<.6?f/.6:(1-f)/.4)*.14;if(u-j>pt[1])return m8(pt[0],mx(1,mn(5,t+(pt[2]||0))));if(u-j>pt[1]-.05)return m8(pt[0],5)}
  if(u>.86&&!op.sinPunta)t=mx(1,t-1);
  return m8(mt,t)},{sep:op.sep==null?1:op.sep,som:op.som,sinO:op.sinO});return R}
/* tubo de carne o tela */
function tubo(K,q,mt,b,op){var R=cinta(q,8);K.pinta(mask(R.p),function(x,y){var c=R.uv(x,y),P=R.at(c[0]),v=(P[4]*c[1]*-1*-1)*0+(-P[4]*c[1]*-1)*0;var nx=-P[4]*-c[1]*-1,ny=P[3]*c[1];v=-.55*nx-.75*ny+(b||0);var t=v>.36?4:v>-.34?3:2;return op&&op.f?op.f(t,c[0],c[1],x,y):m8(mt,t)},op||{});return R}
/* articulación de dos huesos: hombro, mano, largos y hacia dónde dobla */
function codo(a,b,l1,l2,s){var dx=b[0]-a[0],dy=b[1]-a[1],d=mx(1,hy(dx,dy)),D=mn(d,l1+l2-.2),k=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(mx(0,l1*l1-k*k))*s;return[a[0]+dx/d*k-dy/d*h,a[1]+dy/d*k+dx/d*h]}
/* mano: x,y centro de la palma · a: hacia dónde apuntan los dedos · tipo */
function mano(K,x,y,a,tipo,op){op=op||{};var F=marco(x,y,a,op.k||1),es=op.esp?-1:1;function de(u,v,l,an,r){var q=[u,v*es],e=[u+cos(an)*l,(v+sin(an)*l)*es],A=F(q[0],q[1]),B=F(e[0],e[1]);K.pinta(mask(cinta([A[0],A[1],r,B[0],B[1],r*.85],3).p),m8("s",3),{sep:1})}
 if(tipo==="abre"){de(1.5,2.6,5,.35,1.25);de(2.4,1,5.6,.1,1.25);de(2.4,-.8,5.4,-.12,1.25);de(1.6,-2.4,4.6,-.38,1.2);K.pinta(mask(F.l(eli(0,0,3.6,3.5,0,16))),function(X,Y){return m8("s",X>x+1.2&&Y>y?2:4)},{sep:0});de(-1,3.2,4,1.25,1.3)}
 else if(tipo==="puño"||tipo==="agarra"){K.pinta(mask(F.l([-3.4,-3.4,2.4,-3.8,4.2,-2,4.2,2.4,2,3.8,-3,3.4])),function(X,Y){var q=F.inv(X,Y);return m8("s",q[0]>1.4&&ab((q[1]+4)%2.2)<.8?2:Y<y-1?4:3)});de(-.6,-2.6*1,3,.2,1.2)}
 else{K.pinta(mask(F.l(eli(0,0,4,3.3,0,16))),function(X,Y){return m8("s",X>x+1&&Y>y?2:4)});de(2,1.6,3.4,.2,1.25);de(2.4,-.4,3.8,0,1.25);de(1.8,-2.2,3,-.2,1.2)}}
/* falda: cintura [x,y,medio ancho], orilla [x1,y1,xm,ym,x2,y2], pliegues */
function vuela(K,c,o,n,mt,op){op=op||{};var P=[c[0]-c[2],c[1]],i,k=n*8,am=op.am==null?1.6:op.am,fa=op.fa||0;function h(t){var u=1-t,mx1=2*o[2]-.5*(o[0]+o[4]),my=2*o[3]-.5*(o[1]+o[5]);return[u*u*o[0]+2*u*t*mx1+t*t*o[4],u*u*o[1]+2*u*t*my+t*t*o[5]]}
 var L=[];for(i=0;i<=k;i++){var t=i/k,q=h(t),w=sin((t*n+fa)*TAU),dx=q[0]-c[0],dy=q[1]-c[1],l=hy(dx,dy)||1;L.push([q[0]+dx/l*w*am,q[1]+dy/l*w*am,t])}
 /* costados con vuelo */
 var a=L[0],b=L[k];P.push(le(c[0]-c[2],a[0],.55),le(c[1],a[1],.42)-(op.cu||1.5));for(i=0;i<=k;i++)P.push(L[i][0],L[i][1]);P.push(le(c[0]+c[2],b[0],.55),le(c[1],b[1],.42)-(op.cu||1.5),c[0]+c[2],c[1]);
 var A0=Math.atan2(a[1]-c[1]+6,a[0]-c[0]),An=L.map(function(q){return Math.atan2(q[1]-c[1]+6,q[0]-c[0])});for(i=1;i<An.length;i++)while(An[i]>An[i-1]+.5)An[i]-=TAU;for(i=1;i<An.length;i++)while(An[i]<An[i-1]-PI)An[i]+=TAU;
 K.pinta(mask(P),function(x,y){var an=Math.atan2(y-c[1]+6,x-c[0]),j=0,bd=9;for(var i=0;i<=k;i++){var d=ab(((an-An[i]+PI*5)%TAU)-PI);if(d<bd){bd=d;j=i}}var q=L[j],r=hy(x-c[0],y-c[1])/hy(q[0]-c[0],q[1]-c[1]),w=sin((q[2]*n+fa)*TAU+.6),t=3;
  if(w<-.35-.5*(1-r))t=2;if(w<-.8&&r>.35)t=1;if(w>.62&&r>.25&&q[2]<.62)t=4;if(q[2]>.78&&t>1)t--;if(r<.2)t=mn(t,2);if(op.banda&&r>op.banda[0]&&r<op.banda[1])return m8(op.banda[2],mn(4,t+(op.banda[3]||0)));return op.f?op.f(t,x,y,r,q[2]):m8(mt,t)},{som:op.som?1:0});return L}
/* moño: dos alas, nudo y colitas */
function mono(K,x,y,a,k,mt,op){op=op||{};var F=marco(x,y,a,k),v=op.v||0;[[-1],[1]].forEach(function(s){s=s[0];K.pinta(mask(cur(F.l([0,1, s*3,5, s*(6+v),11+v, s*(2.5+v),10+v]),1,4)),function(X){return m8(mt,s<0?3:2)})});
 [[-1],[1]].forEach(function(s){s=s[0];K.pinta(mask(cur(F.l([0,-1.4, s*5,-5.4, s*9.4,-4.6, s*9.8,1, s*8.4,4.4, s*4,3, 0,1.6]),1,5)),function(X,Y){var q=F.inv(X,Y),u=q[0]*s,w=q[1];if(u<5.4&&ab(w-(u-2)*-.12)<.7)return m8(mt,1);return m8(mt,w<-1.6&&u>3?(s<0?5:4):w>1.8?2:s<0?4:3)})});K.pinta(mask(F.l([-2.2,-2.6,2.2,-2.6,2.4,2.2,-2.2,2.2])),function(X,Y){return m8(mt,Y<y?4:2)})}
/* trenza gruesa: gajos en V que se enciman, de arriba a abajo */
function trenza(K,q,mt,op){op=op||{};var R=cinta(q,8),n=op.n||7,i;for(i=n-1;i>=0;i--){[1,-1].forEach(function(s){if(s>0)return;});}
 for(i=0;i<n;i++)[1,-1].forEach(function(s,j){var u=(i+(s>0?.0:.5))/n,P=R.at(u),Q=R.at(mn(1,u+1.25/n)),r=P[2],nx=-P[4],ny=P[3],T=R.T/n;var A=[P[0]+nx*s*r*.35,P[1]+ny*s*r*.35],B=[Q[0]-nx*s*r*.25,Q[1]-ny*s*r*.25];
  var p=[P[0]-nx*s*r*.35-P[3]*T*.25,P[1]-ny*s*r*.35-P[4]*T*.25, P[0]+nx*s*r*.75-P[3]*T*.1,P[1]+ny*s*r*.75-P[4]*T*.1, P[0]+nx*s*r*1.12+P[3]*T*.45,P[1]+ny*s*r*1.12+P[4]*T*.45, P[0]+nx*s*r*.7+P[3]*T*.95,P[1]+ny*s*r*.7+P[4]*T*.95, B[0],B[1], P[0]-nx*s*r*.1+P[3]*T*.5,P[1]-ny*s*r*.1+P[4]*T*.5];
  K.pinta(mask(cur(p,1,4)),function(x,y){var a=(x-P[0])*nx*s+(y-P[1])*ny*s,b=(x-P[0])*P[3]+(y-P[1])*P[4],lx=(nx*s*-.5+ny*s*-.7),d=b-a*.75;var t=3;if(lx>0&&a>r*.25&&d<T*.18)t=4;if(lx>0&&a>r*.45&&d<-T*.02)t=5;if(lx<=0&&a>r*.55)t=2;if(d>T*.42)t=2;if(ab(d-T*.2)<.5&&a>0)t=mx(2,t-1);return m8(mt,t)})});return R}
/* cabeza de Mia. F marco (centro de la cara) · e={ojos:'feliz'|'abre'|'guiño', boca:'rie'|'gato'|'o', giro, ore:[izq,der]} · capas K (detrás) y A (adelante) */
function orejaM(K,F,s,m,op){var a=[s*2.5,-15],b=[s*18.5,-7],t=[s*17+(m||0)*5*s*-1,-32+ab(m||0)*4],M=mask(pelo(F.p([a[0],a[1],0,0, le(a[0],t[0],.55)-s*1.4,le(a[1],t[1],.55),0,0, t[0],t[1],0,0, le(b[0],t[0],.5)+s*2.6,le(b[1],t[1],.5),2,.6*s, b[0]+s*1,b[1],3,.7*s, le(a[0],b[0],.5),-6,0,0]),7));
 K.pinta(M,function(x,y){var q=F.inv(x,y);return m8("h",(q[0]*s<10.5&&s<0)||(s>0&&q[0]<9.5)?4:s<0?3:2)});
 var G=mask(cur(F.l([s*6.6,-14, s*11,-20.5, s*15.6,-26.5, s*16.8,-19, s*16,-10]),1,4)),pr=peina(0,1,4,7,5),q=F(s*11,-15);K.pinta(cruza(G,M),function(x,y){var z=pr(x,-y);var w=F.inv(x,-z[1]);return w[1]>-18?m8("k",s<0?4:3):m8("b",w[1]<-21?2:3)},{sep:2})}
function caraM(K,F,e){var g=e.giro||0,O=F(0,0);
 var P=[-13,-8, -13.2,1, -11,7.4, -6.4,12.2+0, -1+g*2,14.6, 5,12.6, 10.6,7.6, 13.2,1, 13,-8, 8,-15, -8,-15];
 K.pinta(mask(cur(F.l(P),1,5)),function(x,y){var q=F.inv(x,y),u=q[0],v=q[1];if(u>10.4-ab(v-1)*.18||v>11.6&&u>1)return m8("s",2);if(v<-3.4+(u>4?1.6:0))return m8("s",2);return m8("s",v<8&&u<-5&&u>-11&&v>-1?4:3)});
 var ux=-6.6+g*2,dx=6+g*2,mxu=-.6+g*2.6;
 /* chapitas en racimo con dos rayitas */
 [[ux-2.4,7],[dx+2,7]].forEach(function(c){K.pinta(mask(eli.apply(null,F(c[0],c[1]).concat([3.4,1.8,F.a,14]))),m8("b",3),{sep:0,on:1});var q=F(c[0]-1,c[1]);K.px(q[0],q[1],"b",4);});
 var lin=function(p,t,gg){K.lin(cur(F.l(p),0,6),"h",t,gg||1,{on:1})};
 [[ux,-1,e.ojos==="guiño"?"abre":e.ojos],[dx,1,e.ojos==="guiño"?"feliz":e.ojos]].forEach(function(o){var u=o[0],s=o[1];
  if(o[2]==="abre"){var Mo=mask(cur(F.l([u-3.8,1.4, u-2.6,-3, u+1,-4, u+3.8,-1.8, u+3.6,2.6, u+.6,4.6, u-2.8,3.8]),1,4)),q=F(u+g*1.2,.6);K.pinta(Mo,function(x,y){var d=hy((x-q[0])*1.05,y-q[1]);return d<1.4?m8("i",3):d<3.7?m8("h",y>q[1]+.8?4:2):m8("w",4)},{sep:0});lin([u-4.6,.4, u-3,-3.6, u+.8,-4.8, u+4.6,-2],0,2);var h=F(u-1.4+g,-1.6);K.px(h[0],h[1],"w",5);K.px(h[0]+1,h[1],"w",5);K.px(h[0],h[1]+1,"w",5);var h2=F(u+1.6+g,2.4);K.px(h2[0],h2[1],"w",5)}
  else if(o[2]==="duerme"){lin([u-4.2,.6, u-2.2,3, u,3.8, u+2.2,3, u+4.2,.6],0,2);lin([u+s*4.4,1.4, u+s*6,.2],0,1)}
  else if(o[2]==="aprieta"){lin([u-s*-3.6,-.6, u-s*2.6,1.9, u+s*3.6,4.6],0,2)}
  else{lin([u-4,3.8, u-2.4,.9, u,-.4, u+2.4,.9, u+4,3.8],0,2);lin([u+s*4.4,3, u+s*6,2.4],0,1)}
  /* ceja */if(e.ceja)lin([u-3.4,-6.6+(s<0?1:0)*.8, u,-7.8, u+3.4,-6.6+(s>0?1:0)*.8],2,1)});
 var n=F(mxu-.6,5);K.px(n[0],n[1],"s",1);K.px(n[0]+1,n[1],"s",2);
 if(e.boca==="gato"){lin([mxu-4.4,7.6, mxu-2.4,9.2, mxu,7.8, mxu+2.4,9.2, mxu+4.4,7.6],0,1)}
 else if(e.boca==="o"){K.pinta(mask(eli.apply(null,F(mxu,9.4).concat([2,2.6,F.a,12]))),m8("p",1),{sep:0})}
 else if(e.boca==="triste"){lin([mxu-3.6,10.4, mxu-1.6,8.8, mxu+.6,9.6, mxu+2.4,8.6, mxu+3.8,9.8],0,1)}
 else if(e.boca==="canta"){K.pinta(mask(eli.apply(null,F(mxu,9.6).concat([4,4.2,F.a,18]))),function(x,y){var q=F.inv(x,y);return q[1]>11.6?m8("p",4):q[1]<7.2?m8("w",4):m8("p",0)},{sep:2})}
 else if(e.boca==="grita"){var B=mask(cur(F.l([mxu-4.6,6.6, mxu,6, mxu+4.6,6.6, mxu+4,11, mxu,13, mxu-4,11]),1,5));K.pinta(B,function(x,y){var q=F.inv(x,y);return q[1]>10.4?m8("p",4):q[1]<7.8?m8("w",4):m8("p",0)},{sep:2})}
 else{var B=mask(cur(F.l([mxu-4.6,7.2, mxu,8, mxu+4.6,7.2, mxu+3.4,11, mxu,12.6, mxu-3.4,11]),1,5));K.pinta(B,function(x,y){var q=F.inv(x,y);return q[1]>10.2?m8("p",4):q[1]<8.4?m8("w",4):m8("p",0)},{sep:0});lin([mxu-5.2,6.6, mxu-4,7.6, mxu,8, mxu+4,7.6, mxu+5.2,6.6],0,1)}}
/* casco de pelo y fleco: mechones que nacen en la coronilla */
function flecoM(K,F,e,vi){var g=e.giro||0,O=F(0,-10),L=luz(O[0]-2,O[1],19,16,.05),vx=(vi&&vi[0]||0)*2;
 /* casco */
 var M=mask(pelo(F.p([-15,3+0,0,0, -17.4,-4,0,0, -16.6,-12,0,0, -10,-19,0,0, 0,-21.4,0,0, 10,-19.2,0,0, 16.8,-12,0,0, 17.6,-4,0,0, 15,3,0,0, 12.6,-1,0,0, 11,-6,0,0, 6,-9,0,0, -6,-9,0,0, -11,-6,0,0, -12.8,-1,0,0]),3));
 K.pinta(M,function(x,y){var q=F.inv(x,y),u=q[0],v=q[1],r=hy(u-1,v+4),a=Math.atan2(v+4,u-1),z=a*7.5,i=fl(z),f=z-i,t=q5(L(x,y));t=mn(t,4);if(f<.16)t=mx(1,t-1);var e1=(f<.5?f:1-f)*2;if(r>10.4+hs(i,3)*1.2+(1-e1)*1.6&&r<14.6+hs(i,5)-(1-e1)*1.8&&u<9)t=u<-1?5:4;return m8("h",t)},{som:0});
 /* fleco: siete puntas */
 var pu=[[-14.2,1.5,2.8],[-10.2,-2.6,3],[-5.6,-4.6,3.2],[-1.2,-3.4,3.2],[3.2,-4.8,3.2],[7.6,-3,3],[12.4,1,2.8]];
 [0,6,1,5,2,4,3].forEach(function(i){var p=pu[i],x0=p[0]*.62+1,b=F(x0,-17.5+ab(p[0])*.28),m=F(p[0]*1.04+g,-10.5),z=F(p[0]+g*1.4+vx*.5,p[1]);mechon(K,[b[0],b[1],2.2,m[0],m[1],p[2],le(m[0],z[0],.62),le(m[1],z[1],.62),p[2]*.72,z[0],z[1],.1],"h",{sem:i+3,b:i<4?.12:-.32,bri:[.30,.52],tb:i<4?5:4,sep:1,sinPunta:i<4})})}
function patillasM(K,F,e,vi){var vx=vi?vi[0]:0,vy=vi?vi[1]:0;[[-1,20],[1,18]].forEach(function(s){var d=s[0],a=F(d*14,-9),b=F(d*15.4,0),c=F(d*13.6+vx*4,10+vy*2),z=F(d*11.4+vx*11,s[1]+vy*5);mechon(K,[a[0],a[1],2.6,b[0],b[1],3.4,c[0],c[1],2.8,z[0],z[1],.1],"h",{b:d<0?.1:-.35,bri:d<0?[.22,.4]:null,sem:d+9,sep:1})})}
/* cabellera larga de atrás: abanico de mechones desde la nuca hasta puntas dadas. P=[[x,y,ancho],...] de atrás hacia adelante; via: punto de paso */
function cabelleraM(K,F,P){P.forEach(function(p,i){var a=F(p[5]||0,p[6]==null?-6:p[6]);mechon(K,[a[0],a[1],p[2]*.8,p[3],p[4],p[2],le(p[3],p[0],.55)+(p[7]||0),le(p[4],p[1],.55)+(p[8]||0),p[2]*.85,p[0],p[1],.1],"h",{sem:i*3+1,b:p[9]||0,bri:p[10],pun:p[11],tb:4,sep:1})})}
/* dije: gargantilla negra con cruz */
function gargantilla(K,x,y,a){var F=marco(x,y,a,1);K.pinta(mask(F.l([-4.4,-1.3,4.4,-1.3,4.6,1,-4.6,1])),m8("n",1),{sep:0,on:1});var q=F(-1,1);K.mapa(q[0],q[1],[".a.","aaa",".a.",".a."],{a:["n",0]})}
/* bota de plataforma; punta hacia dir */
function bota(K,x,y,a,es,op){op=op||{};var F=marco(x,y,a,1),s=es||1;function m(p){var o=[];for(var i=0;i<p.length;i+=2){var q=F(p[i]*s,p[i+1]);o.push(q[0],q[1])}return o}
 K.pinta(mask(cur(m([-4.6,-11, 4.4,-11, 4.6,-4, 8,-2, 11,1, 11,4, -5,4, -5.2,-2]),1,4)),function(X,Y){var q=F.inv(X,Y),u=q[0]*s,v=q[1];if(v<-8.6)return m8(op.ribete||"b",X<x?4:3);if(ab(u-3.4)<1.1&&v<-1&&fl(v+20)%3===0)return m8(op.ribete||"b",4);return m8("n",u<-1.5&&v<1?4:v>1.4?2:3)});
 K.pinta(mask(m([-5.6,3.6, 11.6,3.6, 12,7.6, 3,7.6, 2.4,6.4, -1,6.4, -1.6,7.6, -5.4,7.6])),function(X,Y){return m8(op.suela||"b",F.inv(X,Y)[1]<5.4?3:2)})}

/* pluma de tableta */
function plumaT(K,x,y,a,l){var F=marco(x,y,a,1);K.pinta(mask(F.l([-l*.4,-1.4,l*.62,-1.4,l*.62,1.4,-l*.4,1.4])),function(X,Y){var q=F.inv(X,Y);return q[0]>l*.2&&q[0]<l*.3?m8("c",3):m8("w",q[1]<-.2?4:2)});K.pinta(mask(F.l([l*.62,-1.4,l*.95,-.2,l*.62,1.4])),m8("m",3),{sep:0})}
/* Mia completa. J: ca cadera · pe pecho · cu cuello · F marco de la cara · e gestos · hom giro de hombros · manos, rodillas, pies · capas que se encadenan en Z */
function mia(Z,J){var ca=J.ca,pe=J.pe,F=J.F,e=J.e,ho=J.hom||0,an=J.anc||9.2,ro=J.ropa||1,A=new Capa(),B=new Capa(),D=new Capa(),E=new Capa();
 var hI=[pe[0]-cos(ho)*an,pe[1]-3-sin(ho)*an],hD=[pe[0]+cos(ho)*an,pe[1]-3+sin(ho)*an],cu=J.cu||[(pe[0]*2+F.x)/3,pe[1]-9];
 cabelleraM(A,F,J.pelo);if(J.sinPeloSombra!==1){}Z.capa(A);
 function brazo(K,h,o,lado){var c=codo(h,o.m,o.l1||15,o.l2||15,o.s),L=lado<0?.12:-.2;tubo(K,[c[0],c[1],2.9,le(c[0],o.m[0],.5),le(c[1],o.m[1],.5),3,o.m[0],o.m[1],2.2],"s",L);tubo(K,[h[0],h[1],3.2,c[0],c[1],2.9],"s",L,{sep:0});
  /* puño de olanes en la muñeca y manga globo */
  if(ro!==3)manga(K,h,c,lado,L);else{manga(K,h,c,lado,L)}
  if(o.fr)o.fr(K,c);if(o.t)mano(K,o.m[0]+cos(o.a)*3,o.m[1]+sin(o.a)*3,o.a,o.t,{esp:o.esp});if(o.fr2)o.fr2(K,c)}
 function manga(K,h,c,lado,L){var a=Math.atan2(c[1]-h[1],c[0]-h[0]),G=marco(h[0]+cos(a)*3.6,h[1]+sin(a)*3.6,a,1);
  K.pinta(mask(cur(G.l([5,-6.4, 8.4,-6, 7.4,-3.6, 9.4,-1.8, 7.8,.4, 9.2,2.6, 7.4,4.2, 8,6.4, 5,6.4]),1,3)),function(x,y){return m8("b",G.inv(x,y)[1]*(cos(a)>=0?1:-1)<-1?5:3)});
  var l=luz(G.x,G.y,8.4,8,L);K.pinta(mask(cur(G.l([-6.4,-3, -2,-6.6, 3,-6.9, 6.4,-4.6, 6.6,0, 6.4,4.8, 3,6.9, -2,6.4, -6,3]),1,5)),function(x,y){var q=G.inv(x,y),t=q5(l(x,y));if(q[0]>2.6&&ab(((q[1]+20)%3.2)-1.6)<.45)t=mx(1,t-1);if(q[0]>5.2)t=mn(t,2);return m8("b",mn(t,4))},{som:1})}
 if(J.mD&&J.mD.atras)brazo(B,hD,J.mD,1);if(J.mI&&J.mI.atras)brazo(B,hI,J.mI,-1);
 /* piernas: mallas rayadas y bota */
 (J.piernas||[]).forEach(function(p){var c=[ca[0]+p.o[0],ca[1]+p.o[1]],r=p.r;tubo(B,[c[0],c[1],6,r[0],r[1],5,le(r[0],p.p[0],.5),le(r[1],p.p[1],.5),4.7,p.p[0],p.p[1],3.6],"w",p.b==null?0:p.b,{f:function(t,u,w){var k=(u*9)%2<.9;return u>.36&&k?m8("b",mn(4,t)):m8("w",mx(1,t-1))}});bota(B,p.p[0]+cos(p.a+PI/2)*8,p.p[1]+sin(p.a+PI/2)*8,p.a,p.es,p.bo)});
 /* falda */
 if(J.falda){var f=J.falda,c=[ca[0],ca[1]-6,7.4];vuela(B,c,[f[0]-1.5,f[1]+3,f[2],f[3]+4.5,f[4]+1.5,f[5]+3],9,"b",{am:1.8,fa:J.ff||0,som:1});vuela(B,c,f,7,"n",{am:1.7,fa:(J.ff||0)+.2,banda:[.86,.93,"m",0]});if(J.fExtra)J.fExtra(B,c,f)}
 /* corsé */
 var T=cinta([pe[0],pe[1],8.6,le(pe[0],ca[0],.5)+(J.cur||0),le(pe[1],ca[1],.5),7,ca[0],ca[1]-8,6.6,ca[0]+(ca[0]-pe[0])*.12,ca[1]-3,3],8);K_corse(B,T,pe,ca);
 /* blusa: pechera con olán y cuello */
 var G=marco(pe[0],pe[1],Math.atan2(ca[1]-pe[1],ca[0]-pe[0])-PI/2,1);
 B.pinta(mask(cur(G.l([-9,-7, -4,-9.6, 4,-9.6, 9,-7, 9.6,0, 8.4,3.6, 4,5.6, 0,4.4, -4,5.6, -8.4,3.6, -9.6,0]),1,5)),function(x,y){var q=G.inv(x,y),t=q[0]<-3&&q[1]<0?4:q[0]>5.5?2:3;if(q[1]>1&&ab(((q[0]+20)%4)-2)<.5)t=2;return m8("b",t)},{som:1});
 B.pinta(mask(cur(G.l([-9.6,2.6, -7,6.8, -4.6,5.2, -2.4,7.6, 0,5.4, 2.4,7.6, 4.6,5.2, 7,6.8, 9.6,2.6, 5,2.8, 0,1.8, -5,2.8]),1,4)),function(x,y){return m8("b",G.inv(x,y)[0]<0?5:3)});
 /* cuello */
 tubo(B,[cu[0],cu[1]+3,3.4,le(cu[0],F.x,.35),le(cu[1],F.y+10,.35)-1,3.3],"s",-.75,{sep:1});
 B.pinta(mask(cur(G.l([-5.6,-9.4, -3,-6.6, 0,-4.4, 3,-6.6, 5.6,-9.4, 7,-6.4, 3.8,-3.4, 0,-1.6, -3.8,-3.4, -7,-6.4]),1,4)),function(x,y){return m8("b",G.inv(x,y)[0]<0?5:4)},{sep:1});
 var gg=G(0,-9.6);gargantilla(B,le(gg[0],cu[0],.5),le(gg[1],cu[1],.5)-.5,G.a);
 if(J.pExtra)J.pExtra(B,G);
 if(J.mD&&!J.mD.atras&&!J.mD.frente)brazo(B,hD,J.mD,1);if(J.mI&&!J.mI.atras&&!J.mI.frente)brazo(B,hI,J.mI,-1);
 /* cabeza */
 orejaM(D,F,-1,e.ore?e.ore[0]:0);orejaM(D,F,1,e.ore?e.ore[1]:0);caraM(D,F,e);patillasM(D,F,e,e.vi);flecoM(D,F,e,e.vi);if(J.cExtra)J.cExtra(D,F);
 A.sombraDe(D,3,4);B.sombraDe(D,1,3);
 if(J.trenza){var q=J.trenza;trenza(D,q,"h",{n:J.nt||6});var n=q.length;mechon(D,[q[n-3],q[n-2]+2,2.6,q[n-3]+(J.pt||0)*.5,q[n-2]+8,2.8,q[n-3]+(J.pt||0),q[n-2]+15,.1],"h",{});mono(D,q[n-3],q[n-2]+2,J.am||0,.95,"b")}
 if(J.mD&&J.mD.frente)brazo(E,hD,J.mD,1);if(J.mI&&J.mI.frente)brazo(E,hI,J.mI,-1);if(J.eExtra)J.eExtra(E);
 return{A:A,B:B,D:D,E:E,poner:function(){Z.capa(B).capa(D).capa(E)}}}
function K_corse(B,T,pe,ca){B.pinta(mask(T.p),function(x,y){var c=T.uv(x,y),u=c[0],w=c[1]*-1;if(ab(w)<.17&&u>.3&&u<.86)return m8("b",fl(u*18)%2?4:2);if(ab(w)<.3&&u>.3&&u<.86)return m8("n",0);var t=w<-.45?4:w>.5?1:w>.1?2:3;if(ab(ab(w)-.62)<.09)t=mx(1,t-1);if(u>.90)return m8("b",w<-.2?4:2);return m8("n",t)},{som:0})}
/* cola o pata peluda desde una cinta: mechones hacia la punta */
function colaP(q,h,sem,op){op=op||{};var R=cinta(q,8),P=[],n=mx(4,Math.round(R.T/(op.paso||11))),i,u,p;for(i=0;i<=n;i++){u=i/n;p=R.at(u);var hh=(typeof h==="function"?h(u):h)*cl(p[2]/5,.2,1);P.push(p[0]-p[4]*p[2]*.92,p[1]+p[3]*p[2]*.92,hh,.75)}for(i=n;i>=0;i--){u=i/n;p=R.at(u);var hh=(typeof h==="function"?h(u):h)*cl(p[2]/5,.2,1);P.push(p[0]+p[4]*p[2]*.92,p[1]-p[3]*p[2]*.92,hh,-.75)}R.f=pelo(P,sem||5,{L:op.L||1.7});return R}
/* color de cola: anillos con orilla en picos */
function pintaCola(K,R,op){op=op||{};var an=op.an||24;K.pinta(mask(R.f),function(x,y){var c=R.uv(x,y),P=R.at(c[0]),b=c[1]*c[2]/5.4+30,i=fl(b),f=b-i,j=(f<.6?f/.6:(1-f)/.4)*(3+5*hs(i,fl(c[0]*R.T/16))),s=c[0]*R.T-j,v=.55*P[4]*c[1]*1-(.75*P[3]*c[1])*1;v=-(.5*(-P[4]*c[1])+.72*(P[3]*c[1]))*1+.12+(op.b||0);var t=v>.5?4:v>-.3?3:v>-.72?2:1,s0=c[0]*R.T,m=((s+an*8+(op.d||0))%an)<an*.3||((s0+an*8+(op.d||0))%an)<an*.3||s0>R.T-20?"r":"g";if(op.vientre&&c[1]*op.vientre>.55)m="k";return op.f?op.f(t,m,s,c,x,y):m8(m,t)},{som:op.som==null?1:op.som})}
/* pata delantera vista de frente: x,y centro de los dedos */
function pataF(K,x,y,k,op){op=op||{};var am=op.am||0,F=marco(x,y,op.a||0,k),L=luz(F.x,F.y-3*k,17*k,14*k,.12+(op.b||0)),pn=peina(sin(op.a||0)*-1+.001,cos(op.a||0),5*k,5*k,13);
 if(op.brazo){var R=op.key?felpa(op.brazo,op.key,op.hb==null?3:op.hb,17):colaP(op.brazo,op.hb==null?3:op.hb,17);K.pinta(mask(R.f),function(X,Y){var c=R.uv(X,Y),z=pn(X,Y),s=((c[0]*R.T+(c[1]<0?2:0)-hs(fl(c[1]*4),3)*3)%15)<5&&ab(c[1])>.0,P=R.at(c[0]),v=.5*P[4]*c[1]-.72*P[3]*c[1]+.1+(op.b||0);return m8(s?"r":"g",v>.4?4:v>-.35?3:2)},{som:1})}
 if(am>.35)[-11.4,-3.8,3.8,11.4].forEach(function(u){K.pinta(mask(F.l([(u-1.7)*(1+am*.12),8,(u+1.7)*(1+am*.12),8,u*(1+am*.16),10+am*5])),m8("w",4))});
 K.pinta(mask(pelo(F.p([-13,-8,0,0, -6,-13,0,0, 6,-13,0,0, 13,-8,0,0, 16+am*1.6,0,0,0, 15.4+am*2.4,6,0,0, 11+am*1.6,9.6,0,0, 0,10.6,0,0, -11-am*1.6,9.6,0,0, -15.4-am*2.4,6,0,0, -16-am*1.6,0,0,0]),5)),function(X,Y){var z=pn(X,Y),q=F.inv(z[0],z[1]);return m8(q[1]>-4?"k":"g",q5(L(X,Y)))},{som:1});
 [-7.6-am,0,7.6+am].forEach(function(u,i){var p=[u-(u<0?.6:u>0?-.6:0),2, u+(u<0?-.8:u>0?.8:0),6, u*1.02,9.6];K.lin(cur(F.l(p),0,4),"k",0,k>1.1?2:1,{on:1})});
 if(op.garras)[-11.4,-3.8,3.8,11.4].forEach(function(u){K.pinta(mask(F.l([u-1.6,8.2,u+1.6,8.2,u+.6,14.5])),m8("w",4))})}
/* audífonos: diadema (antes de las orejas) y copas (después de la cara) */
function diadema(K,F,g){K.pinta(mask(cinta([].concat(F(-41+g*2,2),4.5,F(-38+g*2,-22),4.5,F(-20+g*3,-39),5,F(2+g*3,-42),5.4,F(23+g*3,-38),5,F(39+g*2,-20),4.5,F(41+g*2,2),4.5),8).p),function(x,y){var q=F.inv(x,y),r=hy(q[0]/1.0-g*2,q[1]+4);return r>39.4?m8("n",q[0]<4?5:3):r<34.6?m8("m",q[0]<0?3:2):m8("n",q[0]<8?3:2)},{som:1})}
function copa(K,F,s,g,la){var F2=F,u=s*42+g*2,v=4,O=F(u,v);function el(a,b,du,dv){var c=F(u+(du||0),v+(dv||0));return mask(eli(c[0],c[1],a*F.k,b*F.k,F.a,26))}
 K.pinta(el(11,15.5,-s*4,0),m8("n",s<0?2:1),{som:1});K.pinta(el(11,15,0,0),function(x,y){var q=F.inv(x,y),a=(q[0]-u)/11,b=(q[1]-v)/15,d=a*a+b*b;if(d>.72)return m8("n",a+b<-.5?5:a+b>.7?2:3);if(d>.40)return m8("c",la>.5?(a+b<0?5:4):(a+b<0?4:3));return m8("n",a+b<-.2?4:2)});
 var P=["..a.a..",".aa.aa.","aa...aa","..aaa..",".aaaaa.",".aa.aa."],c=F(u-3,v-3);K.mapa(c[0],c[1],P,{a:["m",4]})}
/* aro de luz: aureola */
function aroLuz(K,x,y,R,la){var r1=R-11;K.pinta(resta(mask(eli(x,y,R,R,0,72)),mask(eli(x,y,r1,r1,0,72))),function(X,Y){var dx=X-x,dy=Y-y,r=hy(dx,dy),a=Math.atan2(dy,dx),z=(a/TAU+1)*28,f=z-fl(z),d=(dx+dy)/R/1.414;if(r>R-3.2)return m8("n",d<-.45?5:d>.4?2:4);if(r<r1+1.3)return m8("b",2);if(f<.09)return m8("b",3);var c=((fl(z)+fl(la*28))%28)<5;return r>r1+2.6&&r<R-4.4?m8("w",5):m8("b",c?5:4)},{})}
/* pantallita del chat: marco inclinado con mensajes (figuras propias, sin letras) */
function pantallita(K,x,y,w,h,a,tp,f){var F=marco(x,y,a,1);K.pinta(mask(F.l([-w/2-2,-h/2, -w/2,-h/2-2, w/2,-h/2-2, w/2+2,-h/2, w/2+2,h/2, w/2,h/2+2, -w/2,h/2+2, -w/2-2,h/2])),function(X,Y){var q=F.inv(X,Y);return m8("n",q[1]<-h/2||q[0]<-w/2?5:3)});
 K.pinta(mask(F.l([-w/2,-h/2,w/2,-h/2,w/2,h/2,-w/2,h/2])),function(X,Y){var q=F.inv(X,Y),u=q[0]+w/2,v=q[1]+h/2;if(v<4)return m8("m",u<4||fl(u)%3!==0||u>13?3:5);
  if(tp===0){var l=(v-5+f*6)/6,i=fl(l),r=(l-i)*6;i=i%6;if(r<3.4&&r>=.4){if(u>2&&u<5.4)return m8(["c","y","m","b","w","c"][i],3);var L=[17,24,12,22,15,20][i];if(u>7&&u<7+L*(w/34))return m8("b",i%3===1?4:3)}return m8("n",v>h*.7?1:2)}
  return m8("n",u+v<h*.9?2:1)},{sep:0});
 if(tp===1){var P=[".aa...aa.","abba.abba","abbbabbba","abbbbbbba",".abbbbba.","..abbba..","...aba...","....a...."],c=F(-4,-2);K.mapa(c[0]-1,c[1]-1,P,{a:["m",2],b:["m",4]})}}
function corazon(K,x,y,g,m,t){var P=g?[".aa.aa.","abbaaba","abaaaaa",".aaaaa.","..aaa..","...a..."]:[".a.a.","abaaa",".aaa.","..a.."];K.mapa(fl(x),fl(y),P,{a:[m,t||3],b:[m,5]})}

/* raya atigrada: la orilla de arriba queda lisa y la de abajo termina en picos */
function enRaya(L,x,y,z){for(var i=0;i<L.length;i++){var c=L[i].uv(x,y);if(ab(c[1])<1)return 1;c=L[i].uv(z[0],z[1]);if(ab(c[1])<.86)return 1}return 0}
/*@ANIM*/
/* ================= ANIMACIÓN =================
   Cada estado es una lista de poses clave sobre la pose base; entre ellas se interpola el ESQUELETO y todo se vuelve a dibujar.
   Lo blando (pelo, colas, orejas, listones) no se anima a mano: sigue a su dueño con resortes, por eso llega tarde y se pasa de largo. */
var EAS={s:function(t){return t*t*(3-2*t)},l:function(t){return t},i:function(t){return t*t},o:function(t){return 1-(1-t)*(1-t)},r:function(t){return 1-Math.pow(1-t,3)},b:function(t){var u=t-1;return 1+2.7*u*u*u+1.7*u*u},c:function(t){return t<1?0:1}};
function mz(a,b,t){if(a===b)return a;if(typeof a==="number"&&typeof b==="number")return a+(b-a)*t;if(a==null||b==null||typeof a!=="object"||typeof b!=="object")return t<.5?a:b;if(Array.isArray(a)){if(!Array.isArray(b)||a.length!==b.length)return t<.5?a:b;return a.map(function(v,i){return mz(v,b[i],t)})}var o={},k;for(k in a)o[k]=k in b?mz(a[k],b[k],t):a[k];for(k in b)if(!(k in a))o[k]=b[k];return o}
function cp(a){if(Array.isArray(a))return a.map(cp);if(a&&typeof a==="object"){var r={},k;for(k in a)r[k]=cp(a[k]);return r}return a}
function cop(a,o){if(o===undefined)return cp(a);if(o===null||typeof o!=="object"||Array.isArray(o)||!a||typeof a!=="object"||Array.isArray(a))return cp(o);var r={},k;for(k in a)r[k]=k in o?cop(a[k],o[k]):cp(a[k]);for(k in o)if(!(k in a))r[k]=cp(o[k]);return r}
/* estado: n cuadros · loop · lo:[a,b) tramo que da vueltas · k:[[cuadro,pose,entrada],...] · fn(p,t) retoques que se calculan */
function estado(base,E){var n=E.n,K=(E.k||[[0,{}]]).map(function(q){return[q[0],cop(base,q[1]),q[2]||"s"]});if(E.loop){var a=K[0],z=K[K.length-1];K=[[z[0]-n,z[1],z[2]]].concat(K,[[a[0]+n,a[1],a[2]]])}
 var A=E.lo?E.lo[0]:0,L=E.lo?E.lo[1]-A:0;
 E.t=function(T){return E.loop?((T%n)+n)%n:E.lo?(T<A?T:T<E.lo[1]+3*L?A+((T-A)%L):T-3*L):T};
 E.T=function(f){return E.loop?f+2*n:E.lo&&f>=A?f+3*L:f};
 E.PT=function(T){var t=E.t(T),i,p;if(t<=K[0][0])p=cop(K[0][1]);else if(t>=K[K.length-1][0])p=cop(K[K.length-1][1]);else for(i=0;i<K.length-1;i++)if(t>=K[i][0]&&t<K[i+1][0]){p=cop(mz(K[i][1],K[i+1][1],EAS[K[i+1][2]]((t-K[i][0])/(K[i+1][0]-K[i][0]))));break}
  if(E.fn)E.fn(p,t,t/n);return p};return E}
/* resortes: guías(T)→[[x,y],...]; regresa por cuadro cuánto se quedó atrás cada guía en tres niveles de soltura */
var WS=[[1.35,.42],[.86,.36],[.55,.32]];
function resortes(E,guias){var o=[],G=guias(E.loop?0:-6),n=E.n,h=.25,f,i,l,S=G.map(function(g){return WS.map(function(){return[g[0],g[1],0,0]})}),T=E.loop?0:-6;
 for(f=0;f<n;f++){var Tf=E.T(f);while(T<Tf-1e-6){T+=h;G=guias(T);for(i=0;i<G.length;i++)for(l=0;l<3;l++){var s=S[i][l],w=WS[l][0],z=WS[l][1];s[2]+=(w*w*(G[i][0]-s[0])-2*z*w*s[2])*h;s[3]+=(w*w*(G[i][1]-s[1])-2*z*w*s[3])*h;s[0]+=s[2]*h;s[1]+=s[3]*h}}
  G=guias(Tf);o.push(S.map(function(q,i){return q.map(function(s){return[s[0]-G[i][0],s[1]-G[i][1]]})}))}
 return o}
/* desplazamiento de un punto suelto: u 0 raíz .. 1 punta · lim tope en px */
function blan(s,u,lim){lim=lim||24;var a=[0,0],b,q;if(u<=.33){b=s[0];q=u/.33}else if(u<=.66){a=s[0];b=s[1];q=(u-.33)/.33}else{a=s[1];b=s[2];q=mn(1,(u-.66)/.34)}var x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q,m=hy(x,y);if(m<.01)return[0,0];var k=lim*Math.tanh(m/lim)/m;return[x*k,y*k]}
/* cinta peluda estable: la orilla de mechones se arma UNA vez en recto y luego se dobla con la pieza; así el pelo viaja pegado */
var PIEL={};
function felpa(q,key,h,sem,op){op=op||{};var R=cinta(q,8),c=PIEL[key],i,u;
 if(!c){var P=[],T0=op.T0||R.T,n=mx(4,Math.round(T0/(op.paso||11)));function al(u,r){return(typeof h==="function"?h(u):h)*cl(r/5,.2,1)}for(i=0;i<=n;i++){u=i/n;var r=R.at(u)[2];P.push(u*T0,r*.92,al(u,r),.75)}for(i=n;i>=0;i--){u=i/n;var r=R.at(u)[2];P.push(u*T0,-r*.92,al(u,r),-.75)}c=PIEL[key]={T0:T0,p:pelo(P,sem||5,{L:op.L||1.7})}}
 var o=[],es=op.es||1;for(i=0;i<c.p.length;i+=2){u=c.p[i]/c.T0;var w=c.p[i+1]*es,v=cl(u,0,1),p=R.at(v),e=(u-v)*c.T0*es;o.push(p[0]-p[4]*w+p[3]*e,p[1]+p[3]*w+p[4]*e)}R.f=o;R.T0=c.T0;return R}
/* silueta peluda estable de una masa: P en reposo, def la deforma */
function piel(key,P,sem,op,def){var c=PIEL[key]||(PIEL[key]=pelo(P,sem,op)),o=[],i;for(i=0;i<c.length;i+=2){var q=def(c[i],c[i+1]);o.push(q[0],q[1])}return o}
function inversa(def){return function(x,y){var a=x,b=y;for(var i=0;i<3;i++){var q=def(a,b);a+=x-q[0];b+=y-q[1]}return[a,b]}}
function gs(v){return Math.exp(-v*v)}
function red(F,x,y,a,k,pa){pa=pa||.035;return marco(Math.round(x),Math.round(y),Math.round(a/pa)*pa,k)}
/* Mia va montada: asiento(p)→[x,y]. El torso hereda el jalón tarde y la cabeza más tarde: la sacuden de verdad */
function esqM(PT,T,asiento){var p=PT(T),m=p.m,s0=asiento(p),s1=asiento(PT(T-.8)),s2=asiento(PT(T-1.6)),ax=cl((s1[0]-s0[0])*.9,-7,7),ay=cl((s1[1]-s0[1])*.45,-4,4),bx=cl((s2[0]-s0[0])*.8,-10,10),by=cl((s2[1]-s0[1])*.45,-5,5),ca=[s0[0]+m.ca[0],s0[1]+m.ca[1]],pe=[ca[0]+m.pe[0]+ax,ca[1]+m.pe[1]+ay];
 return{ca:ca,pe:pe,F:[pe[0]+m.F[0]+bx-ax,pe[1]+m.F[1]+by-ay,m.F[2]+cl(bx*.018,-.2,.2)]}}
/* pelo de Mia: mezcla entre colgando y volando, más el resorte */
function pelosM(A,B,h,F,s,op){op=op||{};var n=mx(A.length,B.length),o=[],k=op.k==null?1:op.k,t=op.t||0;for(var i=0;i<n;i++){var a=A[mn(i,A.length-1)],b=B[mn(i,B.length-1)],q=mz(a.slice(0,10),b.slice(0,10),h),e=blan(s,1,op.lim||26),v=blan(s,.55,16),on=op.on||0;
  var w=on*sin(t*TAU+i*1.3),w2=on*.5*sin(t*TAU+i*1.3+1.1),X=cl(F[0]+q[0]+e[0]*k+w,2,262),Y=cl(F[1]+q[1]+e[1]*k*.8+w*.4,3,228);
  o.push([X,Y,q[2],F[0]+q[3]+v[0]*k*.8+w2,F[1]+q[4]+v[1]*k*.6,q[5],q[6],q[7]||0,q[8]||0,q[9]||0,(h<.5?a:b)[10],(h<.5?a:b)[11]])}return o}
/* arma la J de mia() desde la pose: todo relativo a cadera, pecho y cabeza */
function armaM(p,E,T,asiento,s,S){var m=p.m,q=esqM(E.PT,T,asiento),R=Math.round,ca=[R(q.ca[0]),R(q.ca[1])],pe=[R(q.pe[0]),R(q.pe[1])],F=red(0,q.F[0],q.F[1],q.F[2],1,.07),l0=blan(s,.33,14),l1=blan(s,.7,18);
 function man(o){if(!o)return null;var h=Object.assign({},o);h.m=[pe[0]+o.m[0],pe[1]+o.m[1]];h.l1=o.l1||15;h.l2=o.l2||16;h.s=o.s==null?1:o.s;if(o.a==null){var c=codo([pe[0]+(o===m.mI?-9:9),pe[1]-3],h.m,h.l1,h.l2,h.s);h.a=Math.atan2(h.m[1]-c[1],h.m[0]-c[0])+(o.da||0)}return h}
 var e={ojos:m.e.ojos,boca:m.e.boca,giro:m.e.giro,ceja:m.e.ceja,ore:[cl(m.e.ore[0]+l0[1]*.07+l0[0]*.04,-1.3,1.3),cl(m.e.ore[1]-l0[1]*.07+l0[0]*.04,-1.3,1.3)],vi:[cl(m.e.vi[0]+l0[0]/11,-1.3,1.3),cl(m.e.vi[1]+l0[1]/12,-1,1)]};
 var fa=m.falda,fx=l0[0]*.45,fy=l0[1]*.5,J={ca:ca,pe:pe,F:F,hom:m.hom,cur:m.cur,anc:m.anc||9.6,ropa:S.ropa,e:e,pelo:pelosM(m.hc?S.HC.map(function(a,i){var c=S.HL[mn(i,S.HL.length-1)];return mz(a.slice(0,10),c.slice(0,10),m.hc).concat([a[10],a[11]])}):S.HC,S.HV,m.hv||0,[F.x,F.y],s,{t:T/E.n*(m.hw||1),on:m.hon==null?2:m.hon}),mI:man(m.mI),mD:man(m.mD),ff:m.ff||0,
  piernas:m.pi.map(function(g){return{o:g.o,r:[ca[0]+g.r[0]+l0[0]*.12,ca[1]+g.r[1]+l0[1]*.1],p:[ca[0]+g.p[0]+l0[0]*.35,ca[1]+g.p[1]+l0[1]*.25],a:g.a+l0[0]*.012,es:g.es,b:g.b}}),
  falda:[ca[0]+fa[0]+fx,ca[1]+fa[1]+fy,ca[0]+fa[2]+fx*.8,ca[1]+fa[3]+fy*.8,ca[0]+fa[4]+fx,ca[1]+fa[5]+fy],
  trenza:m.tr.map(function(v,i){var k=i%3,j=(i-k)/3,b=blan(s,.2+j*.24,20);return k===2?v:k?F.y+v+b[1]*.8:F.x+v+b[0]}),nt:S.nt||6,pt:(m.pt==null?3:m.pt)+l1[0]*.35,am:cl((m.am||0)-l1[0]*.04,-1.4,1.4)};
 J.F0=F;return J}
/* micrófono de diva: canasta clara, aro rosa, mango oscuro */
function micro(K,x,y,a){var F=marco(x,y,a,1);K.pinta(mask(F.l([-9,-1.6, 3,-2.4, 3,2.4, -9,1.6])),function(X,Y){return m8("n",F.inv(X,Y)[1]<0?4:2)},{});K.pinta(mask(F.l([2.4,-3,4.6,-3,4.6,3,2.4,3])),m8("m",3),{sep:0});var c=F(8,0);K.pinta(mask(eli(c[0],c[1],4.6,4.2,a,18)),function(X,Y){var d=(X-c[0])*.6+(Y-c[1])*.8;return m8("w",(fl(X)+fl(Y))%3===0&&d>-2.4?1:d<-1.6?5:d<1.6?3:2)})}
/* líneas de velocidad, polvo, notas y chispas: con tinta o sin ella, siempre racimos */
function rayo(K,x,y,l,m,t,g){K.pinta(mask([x,y-(g||1),x+l,y,x,y+(g||1),x-l*.18,y]),m8(m,t),{sep:0,sinO:1})}
function polvo(K,x,y,r,t,m){if(r<1)return;t=t||3;var n=r>9?6:r>5?4:3,i,M=null,P=[];for(i=0;i<n;i++){var a=i/n*TAU+x*.1+1,k=i===n-1?0:.62;P.push([x+cos(a)*r*k*1.15,y+sin(a)*r*k*.55-(i===n-1?r*.12:0),r*(.50+.16*hs(i,fl(r)+3))+(i===n-1?r*.12:0)])}P.sort(function(a,b){return a[1]-b[1]});P.forEach(function(q,i){K.pinta(mask(eli(q[0],q[1],q[2],q[2]*.9,0,16)),function(X,Y){var u=(X-q[0])/q[2],v=(Y-q[1])/q[2],l=-.5*u-.8*v;return m8(m||"k",l>.30?mn(5,t+1):l>-.42?t:t-1)},{sep:r>5?2:0})})}
function nota(K,x,y,k,m){var P=k?["..aaaaaa","..abbbba","..a....a","..a....a","..a....a",".aa..aaa","aba..aba","aaa..aaa",".a....a."]:["..aa..","..aba.","..a.ba","..a..a","..a...",".aa...","aba...","aaa...",".a...."];K.mapa(fl(x),fl(y),P,{a:[m,3],b:[m,5]})}
function chispa(K,x,y,r,m){x=fl(x);y=fl(y);r=fl(r);for(var i=-r;i<=r;i++){K.px(x+i,y,m,ab(i)<2?5:4);K.px(x,y+i,m,ab(i)<2?5:4)}if(r>2){K.px(x+1,y+1,m,4);K.px(x-1,y-1,m,4);K.px(x+1,y-1,m,4);K.px(x-1,y+1,m,4)}}
/* anillo de onda: óvalo que crece y se rompe en tramos */
function onda(K,x,y,rx,ry,g,m,t,ro,an){var n=48,i;K.pinta(resta(mask(eli(x,y,rx,ry,0,n)),mask(eli(x,y,mx(1,rx-g),mx(1,ry-g*.8),0,n))),function(X,Y){var a=Math.atan2((Y-y)/ry,(X-x)/rx);if(an){var d=((a-an[0])%TAU+TAU)%TAU;if(d>an[1])return null}if(ro){if(no((a+PI)*2.2+ro*7,5)<ro)return null}return m8(m,t)},{sep:0,sinO:1})}
/* corre una lista de estados */
function pieza(fase,ES,BASE,asiento,guias,dib){Object.keys(ES).forEach(function(k){estado(BASE,ES[k]);ES[k].st=k});return function(Z,st,f){var E=ES[st]||ES.idle,T=E.T(f);if(!E.s)E.s=resortes(E,function(t){return guias(E,t)});dib(Z,E,E.PT(T),T,E.s[f],f,E.t(T))}}
function tablas(ES){var o={nf:{},cps:{},vu:{}};for(var k in ES){o.nf[k]=ES[k].n;o.cps[k]=ES[k].c;if(ES[k].lo)o.vu[k]=[ES[k].lo[0]/ES[k].n,ES[k].lo[1]/ES[k].n]}return o}
/*@ANIMfin*/
/* ---- FASE 1: En vivo ---- */
var RAYAS1=[[122,110,3.4,130,130,3.8,126,160,.3],[148,98,4,158,124,4.4,156,152,.3],[196,106,4,212,122,3.8,220,138,.3],[220,124,3.4,232,144,3.4,237,162,.3]];
/*@F1*/
/* ---- cuerpo echado: todo el dibujo vive en reposo y def1 lo deforma (respira, encoge, se menea, levanta anca u hombros) ---- */
function def1(g){return function(x,y){var h=cl((224-y)/110,0,1.4);return[150+(x-150)*(1-g.sy*.42)+g.sh*16*h*h+g.me*gs((x-206)/46)*h+g.dx,224-(224-y)*(1+g.sy)-g.an*gs((x-204)/40)*cl(h*1.5,0,1)-g.ho*gs((x-92)/44)*cl(h*1.6,0,1)-g.dy]}}
var LOMO1=[50,196,0,0, 54,166,3,.5, 66,150,3,.6, 96,136,4,.65, 126,112,5,.65, 158,100,4,.65, 192,107,6,.65, 220,130,8,.65, 235,160,9,.6, 239,190,8,.55, 232,214,4,.3, 200,224,0,0, 60,224,0,0],
 ANCA1=[150,204,0,0, 154,176,4,.5, 170,154,5,.6, 194,146,5,.65, 218,156,6,.6, 233,180,7,.6, 235,204,6,.5, 220,222,2,.3, 178,226,0,0, 152,220,0,0],
 PECHO1=[84,150,0,0, 104,138,0,0, 142,140,3,.5, 156,166,6,.6, 150,194,7,.6, 130,212,7,.4, 100,214,6,0, 84,196,4,-.5],
 LOMO1B=[84,198,3,.5, 74,170,3,.5, 78,150,3,.6, 98,136,4,.65, 126,112,5,.65, 158,100,4,.65, 192,107,6,.65, 220,130,8,.65, 235,160,9,.6, 239,190,8,.55, 232,214,4,.3, 200,223,2,.2, 150,221,4,.3, 104,222,3,.3],
 RC1=[11,13,12.5,12.5,12,12,11,9,7,1],
 RY1=RAYAS1.map(function(q){return cinta(q,6)}),RA1=[[238,172,3.6,216,166,3.2,194,172,.3],[240,192,3.6,216,186,3.2,192,192,.3]].map(function(q){return cinta(q,6)}),
 LZ1=luz(128,172,118,76,.02),PN1=peina(1,.7,13,9,33),LA1=luz(190,190,46,46,.06),PA1=peina(.8,.8,12,8,47),PC1=peinaR(112,128,9,9,61,.15),LP1=luz(116,170,46,44);
function gata1(K,D,I,sola,pt){
 K.pinta(mask(sola?piel("lomo1b",LOMO1B,21,{L:1.7},D):piel("lomo1",LOMO1,21,{L:1.7},D)),function(x,y){var r=I(x,y),z=PN1(r[0],r[1]);return m8(enRaya(RY1,r[0],r[1],z)?"r":"g",mn(4,q5(LZ1(z[0],z[1]))))});
 K.pinta(mask(piel("anca1",ANCA1,8,{L:1.6},D)),function(x,y){var r=I(x,y),z=PA1(r[0],r[1]);return m8(enRaya(RA1,r[0],r[1],z)?"r":"g",mn(4,q5(LA1(z[0],z[1]))))},{som:1});
 if(sola){var q=D(172,214);pataF(K,Math.round(q[0])+(pt||0),Math.min(214,Math.round(q[1])+1),.98,{b:-.06})}}
/* pecho y cuello: se destapan conforme la cabeza se despega */
function pecho1(Q,hx,hy0,ox,oy){var al=cl((166-hy0)/44,0,1.25),de=function(x,y){var v=cl((214-y)/76,0,1);return[x+(hx-122)*v*.9+(1-al)*(x-112)*-.12+ox,214-(214-y)*(.45+.55*al)+oy]},iv=inversa(de);if(al<.12)return;
 Q.pinta(mask(piel("pecho1",PECHO1,19,{},de)),function(x,y){var r=iv(x,y),z=PC1(r[0],r[1]),d=Math.pow((z[0]-106)/28,2)+Math.pow((z[1]-164)/40,2);return m8(d<1?"k":"g",q5(LP1(z[0],z[1])))})}
/* banderita blanca con corazón: rendirse con estilo */
function bandera(K,x,y,a,t){var F=marco(x,y,a,1),o=sin((t||0)*1.4);K.pinta(mask(F.l([-6,-1,26,-1,26,1,-6,1])),m8("w",2),{});var p=[26,-1,24+o,-9,26-o,-18,16-o,-17+o,8+o,-18-o,9-o,-9,8,-1];K.pinta(mask(cur(F.l(p),1,3)),function(X,Y){var q=F.inv(X,Y);return m8("w",ab(((q[1]+40+o*2)%9)-4)<1.2?2:q[0]<14?3:4)},{});var c=F(17,-9);corazon(K,c[0]-3,c[1]-3,1,"m")}
/* burbuja de sueño */
function burbuja(K,x,y,r){if(r<1.5)return;K.pinta(mask(eli(x,y,r,r,0,20)),function(X,Y){var d=hy(X-x,Y-y);return m8("c",X-x<-r*.2&&Y-y<-r*.3&&d<r*.75?5:d>r-1.6?3:4)},{})}
/* trazo de luz en el aire: puntos de la figura, avance 0..1 y desvanecido */
function trazo(K,L,u0,u1,m,g){var n=L.length/2,i0=fl(u0*(n-1)),i1=Math.ceil(u1*(n-1)),q=[],i;if(i1-i0<1)return null;for(i=i0;i<=i1;i++)q.push(L[i*2],L[i*2+1],(i===i0||i===i1?.6:1)*(g||2.4));var R=cinta(q,3);K.pinta(mask(R.p),function(x,y){return m8(m,ab(R.uv(x,y)[1])<.45?5:3)},{});return[L[i1*2],L[i1*2+1]]}
function fCorazon(cx,cy,r){var o=[];for(var i=0;i<=36;i++){var t=PI+i/36*TAU;/* arranca abajo */var s=sin(t);o.push(cx+r*s*s*s,cy-r*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16)}return o}
function cola1(T,co,dx,dy,key,rc){var q=[],i;rc=rc||RC1;for(i=0;i<co.length/2;i++)q.push(co[i*2]+dx,co[i*2+1]+dy,rc[i]);var R=felpa(q,key||"cola1",4,3);pintaCola(T,R,{});return R}
/* aro de luz con vida: r tamaño, la giro, on prendido 0..1 (parpadea), fl destello */
function aro(K,x,y,R,la,on,fl2,ry,mit){if(R<8)return;ry=ry||1;var r1=R-11*cl(R/55,.35,1),MK=resta(mask(eli(x,y,R,R*ry,0,72)),mask(eli(x,y-(1-ry)*2,r1,r1*ry-(1-ry)*2,0,72)));if(mit)for(var q=0;q<N;q++)if(MK.d[q]&&(fl(q/W)<y?1:-1)!==mit)MK.d[q]=0;K.pinta(MK,function(X,Y){var dx=X-x,dy=(Y-y)/ry,r=hy(dx,dy),a=Math.atan2(dy,dx),z=(a/TAU+1)*28,f=z-fl(z),d=(dx+dy)/R/1.414;if(r>R-3.2)return m8("n",d<-.45?5:d>.4?2:4);if(r<r1+1.3)return on<.4?m8("n",3):m8("b",2);if(on<.4)return m8("n",f<.09?2:3);if(f<.09)return m8("b",3);var c=((fl(z)+fl(la*28))%28)<5;return r>r1+2.6&&r<R-4.4||fl2?m8("w",5):m8("b",c?5:4)},{})}
/* ventanita: k escala de construcción; el chat brinca un renglón por mensaje */
function ventana(K,x,y,w,h,a,tp,sc,k){k=k==null?1:k;if(k<.25)return;w*=k;h*=k;var F=marco(Math.round(x),Math.round(y),a,1),P;K.pinta(mask(F.l([-w/2-2,-h/2, -w/2,-h/2-2, w/2,-h/2-2, w/2+2,-h/2, w/2+2,h/2, w/2,h/2+2, -w/2,h/2+2, -w/2-2,h/2])),function(X,Y){var q=F.inv(X,Y);return m8("n",q[1]<-h/2||q[0]<-w/2?5:3)});
 K.pinta(mask(F.l([-w/2,-h/2,w/2,-h/2,w/2,h/2,-w/2,h/2])),function(X,Y){var q=F.inv(X,Y),u=q[0]+w/2,v=q[1]+h/2;if(v<4)return m8("m",u<4||fl(u)%3!==0||u>13?3:5);
  if(tp===0){var l=(v-5+sc*6)/6,i=fl(l),r=(l-i)*6;i=((i%3)+3)%3;if(r<3.4&&r>=.4&&v<h-1){if(u>2&&u<5.4)return m8(["c","y","m"][i],3);var L=[17,24,13][i];if(u>7&&u<7+L*(w/34))return m8("b",i%3===1?4:3)}return m8("n",v>h*.7?1:2)}
  if(tp===2)return m8("n",ab(u-w/2+fl(v/3)%2*2-1)<1&&v>8?0:u+v<h*.9?2:1);return m8("n",u+v<h*.9?2:1)},{sep:0});
 if(tp&&k>.8){var c=F(-4,-2);P=tp===1?[".aa...aa.","abba.abba","abbbabbba","abbbbbbba",".abbbbba.","..abbba..","...aba...","....a...."]:[".aa...aa.","ab.a.a.ba","abb.a.bba","abb..abba",".ab.a.ba.","..a.aba..","...a.a...","....a...."];K.mapa(c[0]-1,c[1]-1+(sc%1<.5?0:-1),P,{a:["m",2],b:["m",4]})}}
/* corazones que suben meciéndose: L=[[x,y,alto,fase],...] */
function suben(K,L,u){L.forEach(function(q){var v=(u+q[3])%1,x=q[0]+sin(v*TAU+q[3]*9)*3,y=q[1]-v*q[2];corazon(K,x,y,v<.55?1:0,v<.7?"m":"b",v<.7?3:4)})}
var HC1=[[73,73,7,37,23,5,-4,-4,10,0],[55,75,8,29,27,4,-2,2,6,0,[.3,.36]],[35,67,8,21,25,2,-2,2,4,0],[-13,55,5,-14,21,-7,-2,-3,2,0],[-2,57,6,-6,23,-4,-2,-2,2,0]],
 HV1=[[59,-25,7,31,-13,6,-4,-4,-4,0],[65,5,8,33,7,6,-2,-4,-4,0,[.3,.36]],[61,35,8,29,21,5,2,0,0,0],[39,55,6,17,29,3,3,2,2,0],[30,60,5,14,30,2,0,2,2,0]],
 TR1=[19,11,4.6,25,25,5.8,25,41,5.8,23,54,4.6];
var P1={g:{dx:0,dy:0,sy:0,sh:0,me:0,an:0,ho:0,res:0,he:[88,166,-.07],gi:-.5,iz:0,de:.5,bo:0,len:0,ojo:"",mi:[0,.2],ore:[0,0],pup:.34,ct:0,cf:0,co:[236,184,230,203,200,210,156,210,110,211,70,210,38,205,20,196,13,179,19,163],
  pd:{x:140,y:211,a:.1,k:1.05,m:"F",am:0},pi:{x:100,y:209,a:-.05,k:.95,m:"",am:0},ps:0},
 m:{ca:[0,0],pe:[-1,-23],F:[-8,-29,-.14],hom:-.2,cur:2.5,e:{ojos:"feliz",boca:"rie",giro:-.5,vi:[.1,0],ore:[0,0]},hv:0,
  mI:{m:[-41,-16],s:1,a:-1.9,t:"puño",frente:1,l1:16,l2:19},mD:{m:[31,21],s:-1,a:1.2,t:"x",atras:1,l1:15,l2:17},pr:"pluma",pa:-1.15,
  pi:[{o:[3,1],r:[-9,15],p:[-10,40],a:.08,es:-1,b:-.35},{o:[-3,0],r:[-25,12],p:[-31,38],a:.34,es:-1}],falda:[-33,6,-18,23,17,11],tr:TR1,pt:3},
 x:{ar:[160,62,55],on:1,fl:0,la:0,v1:[46,76,-.1,1],v2:[238,74,.12,1],vt:1,sc:0,co:1}};
function asi1(p){return def1(p.g)(170,101)}
function cab1(E,T){var p=E.PT(T),q=E.PT(T-.7),a=def1(p.g)(110,170),b=def1(q.g)(110,170);return[p.g.he[0]+a[0]-110+cl(b[0]-a[0],-6,6)*.8,p.g.he[1]+a[1]-170+cl(b[1]-a[1],-6,6)*.6,p.g.he[2]+cl((b[0]-a[0])*.012,-.12,.12)]}
function gui1(E,T){var q=esqM(E.PT,T,asi1),p=E.PT(T),h=def1(p.g)(226,180);return[q.F,cab1(E,T),[p.g.co[0]+h[0]-226,p.g.co[1]+h[1]-180]]}
function brazo1(K,g,P,lado,V){if(!P.m)return;var D=def1(g),s=lado<0?D(94,186):D(124,184),x=P.x+g.dx,y=P.y-g.dy;
 if(P.m==="F"||P.m==="D"){pataF(K,Math.round(x),Math.round(y),P.k,{a:P.a,am:P.am,key:"bz1"+(P.m==="D"?"d":"")+lado,garras:P.ga,brazo:P.m==="D"?[x+9,y-14,10,x+4,y-9,12,x,y-5,12]:[s[0],s[1]+3,13,le(s[0],x,.62)+(P.cx||0),le(s[1],y,.5)+(P.cy||0),13.5,x-4*P.a*10,y-7,13]});return}
 var F=marco(Math.round(x),Math.round(y),Math.round(P.a/.035)*.035,P.k),w=F(0,22),R=felpa([s[0],s[1],15,le(s[0],w[0],.5)+(P.cx||0),le(s[1],w[1],.5)+(P.cy||0),15,w[0],w[1],15],"bp1"+lado,4,9),pn=peina(w[0]-s[0],w[1]-s[1],6,6,13);
 V.pinta(mask(R.f),function(X,Y){var c=R.uv(X,Y),z=pn(X,Y),p=R.at(c[0]),v=.5*p[4]*c[1]-.72*p[3]*c[1]+.05;return m8(((c[0]*R.T0+60)%17)<5&&c[0]<.86?"r":"g",v>.4?4:v>-.35?3:2)},{som:1});palma(V,F,{abre:P.ab==null?1:P.ab})}
function dib1(Z,E,p,T,s,f,t){var g=p.g,m=p.m,x=p.x,u=t/E.n,X=new Capa(),G=new Capa(),K=new Capa(),Tl=new Capa(),Q=new Capa(),V=new Capa(),D=def1(g),I=inversa(D),M,i,co=g.co.slice(),bs=s[2],an=D(226,180),q2=E.PT(T-2),as=asi1(p),as2=asi1(q2);
 /* cola: la raíz va con el anca; el resto llega tarde */
 for(i=0;i<10;i++){var w=mx(0,1-i*.3),b=blan(bs,i/9,20);co[i*2]=cl(co[i*2]+(an[0]-226-g.dx)*w+(i>2?b[0]*(i-2)/7:0),16,245);co[i*2+1]=cl(co[i*2+1]+(an[1]-180+g.dy)*w+(i>2?b[1]*(i-2)/7*.8:0),14+g.dy,212)}
 ventana(X,x.v1[0],x.v1[1],40,40,x.v1[2],0,x.sc,x.v1[3]);ventana(X,x.v2[0],x.v2[1],28,24,x.v2[2],x.vt,u*2,x.v2[3]);if(x.co)suben(X,[[222,58,34,0],[236,52,34,.5]],u);if(E.atras)E.atras(X,p,t,f);Z.capa(X);
 var ax=x.ar[0]+(as2[0]-170)*.7,ay=x.ar[1]+(as2[1]-101)*.6;var ry1=x.ar[3]||1,aX=Math.round(cl(ax,x.ar[2]+3,260-x.ar[2])),aY=Math.round(mx(ay,x.ar[2]*ry1+4));aro(G,aX,aY,x.ar[2],x.la,x.on,x.fl,ry1,x.am?1:0);Z.capa(G);if(E.medio){var Gm=new Capa();E.medio(Gm,p,t,f);Z.capa(Gm)}
 if(g.ct){cola1(Tl,co,g.dx,-g.dy);Tl.contra([['m',4],['m',3]],{solo:['g','r','k'],ho:.45});Z.capa(Tl);Tl=new Capa()}
 var J=armaM(p,E,T,asi1,s[0],{HC:HC1,HV:HV1,nt:6});
 if(m.pr==="pluma"&&J.mI)J.mI.fr2=function(e){plumaT(e,J.mI.m[0]-2+cos(m.pa)*2,J.mI.m[1]-5,m.pa,17)};if(m.pr==="bandera"&&J.mI)J.mI.fr2=function(e){bandera(e,J.mI.m[0],J.mI.m[1],m.pa,t)};if(m.pr==="mic"&&J.mI)J.mI.fr2=function(e){micro(e,J.mI.m[0]+cos(m.pa)*4,J.mI.m[1]+sin(m.pa)*4-1,m.pa)};if(E.mano)E.mano(J,p,t,f);
 if(!m.no)M=mia(Z,J);if(m.dt&&M)M.poner();
 gata1(K,D,I,g.ct||g.cf,g.pt);if(E.cuerpo)E.cuerpo(K,p,t,f);K.luna(['g','r'],{a:[g.dx,-g.dy]}).contra([['m',3],['m',4]],{solo:['g','r'],ho:.45,a:[g.dx,-g.dy]});Z.capa(K);if(!m.no&&!m.dt)M.poner();if(x.am){var G2=new Capa();aro(G2,aX,aY,x.ar[2],x.la,x.on,x.fl,ry1,-1);Z.capa(G2)}
 /* cola por delante y patas apoyadas */
 if(!g.ct&&!g.cf)cola1(Tl,co,g.dx,-g.dy);if(g.pi.m==="F")brazo1(Tl,g,g.pi,-1);if(g.pd.m==="F")brazo1(Tl,g,g.pd,1);Tl.contra([['m',4],['m',3]],{solo:['g','r','k'],ho:.45,a:[g.dx,-g.dy]});Z.capa(Tl);
 if(g.pi.tr){var At=new Capa();brazo1(null,g,g.pi,-1,At);At.contra([['m',4],['m',3]],{solo:['g','r','k'],ho:.45});Z.capa(At)}
 var h=cab1(E,T),F=red(0,h[0],h[1],h[2],1.14),oh=blan(s[1],.33,10);pecho1(Q,F.x-g.dx,F.y+g.dy,g.dx,-g.dy);
 diadema(Q,F,g.gi);cabeza(Q,F,{izq:g.iz,der:g.de,giro:g.gi,boca:g.bo,len:g.len,mira:g.mi,pup:g.pup,ojo:g.ojo,ceno:g.ceno,ore:[cl(g.ore[0]+oh[0]*.05+oh[1]*.05,-1.2,1.2),cl(g.ore[1]+oh[0]*.05-oh[1]*.05,-1.2,1.2)]});bigotes(Q,F,g.gi*7,T/E.n*(E.bg||1));copa(Q,F,-1,g.gi,x.on);copa(Q,F,1,g.gi,x.on);Tl.sombraDe(Q,3,5);Z.capa(Q);
 if(g.pi.m==="D"||g.pd.m==="D"){var DD=new Capa();if(g.pi.m==="D")brazo1(DD,g,g.pi,-1);if(g.pd.m==="D")brazo1(DD,g,g.pd,1);DD.contra([['m',4],['m',3]],{solo:['g','r','k'],ho:.45});Z.capa(DD)}
 if(g.cf){var C2=new Capa();cola1(C2,co,g.dx,-g.dy);C2.contra([['m',4],['m',3]],{solo:['g','r','k'],ho:.45});Z.capa(C2)}
 if(E.delante)E.delante(V,p,t,f,F);if(g.pi.m==="P"&&!g.pi.tr)brazo1(null,g,g.pi,-1,V);if(g.pd.m==="P")brazo1(null,g,g.pd,1,V);if(E.encima)E.encima(V,p,t,f,F);Z.capa(V)}
var AZ1={pi:{x:60,y:158,a:-.28,k:1.18,m:"P"}};
/* pose del zarpazo aprobada */
var GOLPE1={g:{sh:.1,he:[122,122,.1],gi:-.6,iz:.34,de:.12,bo:.35,mi:[-.6,.5],ore:[-.3,.4],pi:AZ1.pi,pd:{m:"F",x:146,y:213,k:.95}},
 m:{ca:[18,0],pe:[9,-21],F:[-2,-31,.24],hom:.3,cur:-2.5,hv:1,e:{ojos:"aprieta",boca:"grita",giro:-.4,vi:[.6,-.3],ore:[.8,-.8]},mI:{m:[-39,-20],a:-2.95,t:"abre",l1:18,l2:19},mD:{m:[21,26],s:-1,a:1.4,t:"puño",atras:0,l1:15,l2:16},pr:"",
  pi:[{o:[-3,0],r:[-14,11],p:[-10,31],a:-.35,es:-1,b:-.3},{o:[3,1],r:[5,16],p:[16,33],a:-.75,es:-1}],falda:[-26,1,-4,21,22,11],tr:[15,11,4.6,23,23,5.8,35,33,5.6,47,35,4.4],pt:9,am:-1.2},x:{v1:[40,52,-.2,1],v2:[238,60,.3,0],co:0}};
var ES1={
 idle:{n:12,c:9,loop:1,k:[[0,{}]],fn:function(p,t,u){var g=p.g,m=p.m,b=.5-.5*cos(u*TAU),b2=.5-.5*cos(u*TAU-.9),b3=.5-.5*cos(u*TAU-1.7);
  g.sy=.036*b;g.ho=2.6*b;g.he[1]-=2.2*b2;g.he[2]+=.05*sin(u*TAU-1);
  /* parpadeo lento, luego mira hacia arriba a Mia */g.de=t<2?.5:t<3?.36:t<4?.18:t<6?0:t<7?.2:t<8?.44:.62-.03*(t-8);g.mi=t>6&&t<11?[.5,-.5]:[-.2,.2];
  g.ore[1]=[0,0,0,0,0,0,0,.9,-.5,.45,-.15,0][fl(t)]||0;g.ore[0]=[0,0,.55,-.25,.1,0,0,0,0,0,0,0][fl(t)]||0;
  /* amasa: una y otra */g.pi.m="F";g.pi.am=cl(sin(u*TAU*2-.6),0,1);g.pd.am=cl(-sin(u*TAU*2-.6),0,1);g.pi.y=211-3*cl(-sin(u*TAU*2-.6),0,1);g.pd.y=212-3*cl(sin(u*TAU*2-.6),0,1);g.pi.x=104;
  /* cola: la punta manda, el resto le sigue */var w=u*TAU;for(var i=5;i<10;i++){var k=(i-4)/5;g.co[i*2]+=sin(w-i*.75)*10*k*k+4*k;g.co[i*2+1]+=cos(w-i*.75)*8*k*k-4*k}
  m.pe[1]-=1.2*b2;m.F[2]+=.12*sin(w-.4);m.F[0]+=2.4*sin(w-.8);m.mI.m[0]+=3*sin(w*2);m.mI.m[1]+=2.4*cos(w*2);m.pa+=.32*sin(w*2+.8);m.mD.m[0]+=1.5*sin(w-1);
  m.pi[0].p[0]+=3*sin(w+.6);m.pi[0].a+=.13*sin(w+.2);m.pi[1].p[0]+=2+2.4*sin(w+2.4);m.pi[1].a+=.15*sin(w+2);m.ff=.1*sin(w);m.pt+=2.5*sin(w-2);m.e.ore=[0,[0,0,0,0,.7,-.3,0,0,0,0,0,0][fl(t)]||0];
  p.x.sc=[0,0,.5,1,1,1,1,1.5,2,2,2,2.5][fl(t)]+(t>=11?.0:0);p.x.la=u;p.x.v1[1]+=2*sin(w);p.x.v2[1]+=2*sin(w+2);p.x.v2[2]+=.05*sin(w+1);p.x.v1[2]+=.03*sin(w+2.5);p.x.ar[1]+=1.4*sin(w+1.2)}},
 tele:{n:8,c:14,lo:[4,8],k:[[-1,{}],[1.4,{g:{sy:.03,he:[92,170,-.12],de:.9,iz:.8,pup:.5,ore:[.3,-.3]}}],[4,{g:{sy:-.05,an:17,ho:-7,sh:-.12,he:[80,170,-.1],gi:-.55,iz:.92,de:.98,pup:.86,mi:[-.5,.3],ore:[-.35,.35],pi:{x:58,y:214,m:"D",am:.8,k:.92},pd:{x:104,y:214,m:"D",am:.8,k:.96,a:0}},m:{ca:[-2,0],pe:[-12,-20],F:[-12,-28,-.3],hom:-.35,cur:4,e:{ojos:"aprieta",boca:"rie",vi:[-.2,0]},mI:{m:[-34,10],s:-1,a:.9,t:"agarra"},mD:{m:[2,24],s:-1,a:1.9,t:"agarra",atras:0},pr:""},x:{co:0}}],[8,{g:{sy:-.05,an:17,ho:-7,sh:-.12,he:[80,170,-.1],gi:-.55,iz:.92,de:.98,pup:.86,mi:[-.5,.3],ore:[-.35,.35],pi:{x:58,y:214,m:"D",am:.8,k:.92},pd:{x:104,y:214,m:"D",am:.8,k:.96,a:0}},m:{ca:[-2,0],pe:[-12,-20],F:[-12,-28,-.3],hom:-.35,cur:4,e:{ojos:"aprieta",boca:"rie",vi:[-.2,0]},mI:{m:[-34,10],s:-1,a:.9,t:"agarra"},mD:{m:[2,24],s:-1,a:1.9,t:"agarra",atras:0},pr:""},x:{co:0}}]],
  fn:function(p,t){var g=p.g,k=cl((t-2)/2,0,1),w=(t-4)/4*TAU;g.me=11*k*sin(w);g.an+=2.5*k*cos(w*2);g.he[0]+=.9*k*sin(w*2);for(var i=6;i<10;i++){var q=(i-5)/4;g.co[i*2]+=sin(w-i*.5)*9*q*k;g.co[i*2+1]+=-6*q*k+cos(w-i*.5)*5*q*k}p.x.fl=k>.9&&fl(t)%2?1:0;p.x.la=t/4;p.x.ar[2]+=k*2*(fl(t)%2);p.x.v1[0]-=k*3;p.x.v1[1]-=k*(4+2*sin(w));p.x.v2[0]+=k*2;p.x.sc=fl(t)*.5}},
 ata:{n:12,c:14,k:[[-1,{}],[1.6,{g:{sy:.07,sh:.42,he:[126,136,.2],gi:-.35,iz:.95,de:1,bo:.12,pup:.75,mi:[-.8,.3],ore:[.4,-.4],pi:{x:76,y:118,a:.55,k:.8,m:"P",ab:.25,cx:-14},pd:{m:"F",x:146,y:213,k:.95}},m:{ca:[10,0],pe:[8,-22],F:[0,-29,.12],hom:.15,cur:-2,hv:.2,e:{ojos:"feliz",boca:"o"},mI:{m:[-6,-44],s:1,a:-1.3,t:"abre"},pr:""},x:{v1:[42,62,-.14,1],v2:[238,66,.2,.6],co:0}}],
   [3,{g:{sy:.02,sh:.0,he:[120,126,.0],gi:-.6,iz:.6,de:.5,bo:.5,pup:.5,mi:[-.6,.4],ore:[-.5,.5],pi:{x:52,y:132,a:.05,k:1.12,m:"P",cx:-8,ab:1.25},pd:{m:"F",x:146,y:213,k:.95}},m:{ca:[14,0],pe:[2,-22],F:[-6,-30,.0],hom:.1,cur:0,hv:.5,e:{ojos:"aprieta",boca:"grita"},mI:{m:[-26,-34],s:1,a:-2.2,t:"abre",l1:17,l2:18},pr:""},x:{v1:[40,56,-.18,1],v2:[238,62,.24,0],co:0}},"i"],
   [4.6,GOLPE1,"o"],[6,cop(GOLPE1,{g:{he:[120,126,.07],sy:-.03,pi:{x:58,y:163,a:-.3,k:1.18}}}),"o"],[8.4,{g:{sy:.02,he:[108,146,.03],iz:.5,de:.4,bo:.05,pi:{x:70,y:184,a:-.2,k:.9,m:"P",ab:.5}},m:{ca:[8,0],pe:[2,-22],F:[-6,-30,.02],hom:0,cur:1,hv:.45,mI:{m:[-34,-6],s:1,a:-2.6,t:"abre"},pr:"",e:{ojos:"feliz",boca:"rie"}},x:{v1:[43,66,-.14,1],v2:[238,68,.2,.5],co:0}}],[10,{g:{sy:-.02,he:[93,163,-.05],iz:.1,de:.5,pi:{x:96,y:210,a:-.05,k:.95,m:"F"}},m:{hv:.12,ca:[2,0]},x:{co:0}}],[12,{g:{pi:{x:104,y:211,m:"F"}},x:{co:0}}]],
  atras:function(X,p,t){if(t>=3&&t<9){var a=(t-3)*1.1;plumaT(X,140-(t-3)*2,46-sin((t-3)/6*PI)*22,-.5-a,17)}},
  delante:function(V,p,t){var P=p.g.pi;if(t>=3&&t<4)[[66,-1.35,14],[54,-1.25,12],[42,-1.15,9]].forEach(function(o){estela(V,84,166,o[0],o[2],o[1],-2.55,'m',3,{ry:1.25});estela(V,84,166,o[0]-2,o[2]*.6,o[1]+.1,-2.5,'w',4,{ry:1.25})});if(t>=4&&t<7){var k=t<5?.9:1,q=t>=6?.55:1;[[79,-2.2],[67,-2.05],[55,-1.9]].forEach(function(o,i){var a1=le(o[1],-3.2,k),a0=t>=6?le(o[1],-3.2,.45):o[1];estela(V,97,160,o[0]+12,(15-i*2)*q,a0,a1,"m",3);estela(V,97,160,o[0]+10,(9-i)*q,a0+.12,a1+.04,"w",4)})}}},
 run:{n:12,c:13,loop:1,k:[[0,{g:{ct:1,he:[84,150,-.02],gi:-.6,iz:.7,de:.75,pup:.5,mi:[-.5,.1],co:[226,176,240,156,250,132,248,106,238,84,236,64,244,48,254,38,258,30,256,22]},m:{ca:[0,0],pe:[-7,-22],F:[-9,-29,-.12],hv:.4,mI:{m:[-42,-10],s:1,a:-3,t:"abre",l1:17,l2:19},mD:{m:[10,22],s:-1,a:1.9,t:"agarra",atras:0},pr:"",e:{vi:[.3,0]}},x:{co:0,v1:[34,54,-.14,1],v2:[238,30,.12,0]}}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU;
   /* oruga a panza: jala con una pata, encoge el lomo, jala con la otra */
   g.ho=7*sin(w*2-.4);g.an=11*sin(w*2-2.3);g.sy=.05*sin(w*2-1.2);g.sh=-.22+.2*sin(w*2-.2);g.he[0]-=5*sin(w*2-.3);g.he[1]-=4*sin(w*2-.9);g.he[2]+=.09*sin(w+.3);g.gi=-.6+.12*sin(w);
   function pa(P,ph,x0){var v=((u+ph)%1+1)%1,X,Y,A=0;if(v<.4){var q=v/.4,e=q*q*(3-2*q);X=x0+22-58*e;Y=212-sin(q*PI)*20;A=.35*sin(q*PI)}else{var q=(v-.4)/.6;X=x0-36+58*q;Y=212}P.m="F";P.x=X;P.y=Y;P.a=A;P.k=1.02;P.am=v<.4?sin(v/.4*PI):v<.6?.6:0}
   pa(g.pi,0,72);pa(g.pd,.5,142);g.pi.k=1.06;
   for(var i=2;i<10;i++){var k=(i-1)/8;g.co[i*2]+=sin(w*2-i*.7)*6*k-6*k;g.co[i*2+1]+=cos(w*2-i*.7)*4*k}
   g.pt=-7*sin(w*2-2.6);m.pe[1]+=1.5*sin(w*2);m.F[2]+=.1*sin(w*2-1);m.mI.m[1]+=5*sin(w*2-.8);m.mI.m[0]-=3*sin(w*2-.4);m.pi[0].p[0]+=4*sin(w*2-1);m.pi[1].p[0]+=4*sin(w*2-1.6);p.x.la=u;p.x.sc=fl(t)*.25;p.x.v1[1]+=3*sin(w*2-1.5);p.x.v2[3]=0;p.x.ar[0]+=3}}
};
/* ---- fase 1, segunda tanda ---- */
var COLAR=[226,178,240,160,248,138,244,114,232,96,226,78,232,60,242,50,246,38,240,30],COL3=[232,188,240,204,234,214,212,214,188,208,166,196,148,178,136,160,128,144,124,130],COL4=[232,188,234,206,214,214,184,212,152,205,120,193,90,179,64,166,44,155,30,147],COL5=[234,186,230,205,202,211,166,212,130,212,96,211,66,209,44,206,28,202,17,196];
var DESPL={g:{ct:1,sy:-.13,he:[74,176,-.16],gi:-.7,iz:.55,de:.6,bo:0,pup:.3,mi:[-.7,0],ore:[1,-1],co:COLAR,pi:{x:32,y:208,m:"D",k:.98,a:.16},pd:{x:62,y:214,m:"D",k:1.04,a:.1}},m:{ca:[-6,3],pe:[-14,-14],F:[-13,-24,-.28],hom:-.3,cur:5,hv:.92,hw:2,e:{ojos:"aprieta",boca:"grita",vi:[.5,-.1]},mI:{m:[-33,10],s:1,a:3,t:"agarra",l1:17,l2:18},mD:{m:[-6,24],s:1,a:2.6,t:"agarra",atras:0},pr:"",pi:[{o:[3,1],r:[16,12],p:[33,20],a:-1.1,es:1,b:-.35},{o:[-3,0],r:[10,16],p:[26,30],a:-1.0,es:1}],falda:[-22,10,4,20,30,8],tr:[15,9,4.6,29,17,5.8,43,24,5.6,56,27,4.4],pt:8,am:-1.2},x:{v1:[40,50,-.3,0],v2:[238,60,.3,0],co:0,ar:[176,62,55]}};
Object.assign(ES1,{
 atb:{n:12,c:14,k:[[-1,{}],[.4,{g:{ct:0,he:[92,160,-.02],iz:.5,de:.7}}],[1.9,{g:{ct:1,sh:-.34,sy:-.05,he:[78,164,-.16],gi:-.7,iz:.9,de:1,pup:.62,mi:[.9,-.1],ore:[.3,-.5],co:COLAR,pi:{x:66,y:213,m:"D",am:.6,k:.96},pd:{x:112,y:214,m:"D",am:.6}},m:{ca:[-2,0],pe:[-9,-22],F:[-8,-29,-.21],e:{ojos:"feliz",boca:"o",ore:[.4,.2]},mI:{m:[-30,8],s:-1,a:2.6,t:"agarra"},mD:{m:[2,24],s:1,a:2,t:"agarra",atras:0},pr:""},x:{co:0,v2:[238,74,.12,0]}}],
   [3,{g:{cf:1,sh:-.1,he:[92,150,-.02],gi:-.4,iz:.8,de:.8,bo:.4,ore:[-.3,.3],co:COL3},m:{ca:[0,-2],pe:[2,-22],F:[-4,-30,.0],hv:.5,e:{ojos:"aprieta",boca:"grita"},mI:{m:[-18,-32],s:-1,a:-2,t:"abre"},mD:{m:[24,-28],s:1,a:-1.1,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[-8,8],p:[-22,20],a:.8,es:-1,b:-.35},{o:[-3,0],r:[-24,2],p:[-40,8],a:1.0,es:-1}]},x:{co:0,v2:[238,74,.12,0]}},"i"],
   [4,{g:{cf:1,sh:.12,he:[104,144,.06],gi:-.4,iz:.7,de:.8,bo:.5,ore:[-.4,.4],co:COL4},m:{ca:[0,-3],pe:[4,-22],F:[-2,-30,.07],hv:.7,e:{ojos:"aprieta",boca:"grita"},mI:{m:[-22,-31],s:-1,a:-2.1,t:"abre"},mD:{m:[26,-26],s:1,a:-1,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[-6,6],p:[-24,12],a:1.1,es:-1,b:-.35},{o:[-3,0],r:[-22,0],p:[-42,0],a:1.3,es:-1}]},x:{co:0,v2:[238,74,.12,0]}},"l"],
   [5,{g:{cf:1,sh:.22,sy:-.06,he:[106,150,.08],gi:-.3,iz:0,de:.5,bo:.3,ore:[-.2,.2],co:COL5},m:{ca:[0,1],pe:[3,-21],F:[-4,-29,.07],hv:.55,e:{ojos:"feliz",boca:"grita"},mI:{m:[-26,-28],s:-1,a:-2.2,t:"abre"},mD:{m:[28,-22],s:1,a:-.9,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[-6,8],p:[-22,20],a:.8,es:-1,b:-.35},{o:[-3,0],r:[-22,4],p:[-40,12],a:1.0,es:-1}]},x:{co:0,v2:[238,74,.12,0]}},"o"],
   [6.4,{g:{cf:1,sh:.14,he:[102,152,.04],gi:-.3,iz:0,de:.5,bo:.1,co:COL5},m:{hv:.3,mI:{m:[-24,-22],s:-1,a:-2.2,t:"abre"},mD:{m:[27,-12],s:1,a:-.7,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[-8,12],p:[-16,32],a:.4,es:-1,b:-.35},{o:[-3,0],r:[-24,8],p:[-36,28],a:.6,es:-1}]},x:{co:0,v2:[238,74,.12,0]}}],[9.6,{g:{sy:-.02,he:[88,168,-.09]},x:{co:0}}],[12,{x:{co:0}}]],
  delante:function(V,p,t){if(t>=3&&t<6.9){var k=t<4?.42:t<5?.8:1,a0=t>=6?2.3:t>=5?1.1:-.5;estela(V,140,112,118,t>=6?7:20,a0,le(-.5,2.72,k),"m",3,{ry:.86});estela(V,140,112,116,t>=6?3.6:12,a0+.1,le(-.5,2.72,k)+.02,"w",4,{ry:.86});estela(V,140,112,96,t>=6?0:6,a0+.2,le(-.5,2.5,k),"y",3,{ry:.86})}},
  encima:function(V,p,t){if(t>=5&&t<10){var v=t-5;polvo(V,22+v*2,212-v*3,11-v*2.1,4);polvo(V,54+v*3,218-v*2,9-v*1.8,3);polvo(V,12,196-v*6,7-v*1.6,4);if(v<2)[[34,178,5],[10,176,4],[58,196,4]].forEach(function(q,i){chispa(V,q[0]-v*3,q[1]-v*5,q[2]-v,i%2?"y":"w")})}}},
 esp:{n:14,c:12,lo:[3,11],fa:8,k:[[-1,{}],[1.4,{g:{sy:-.08,he:[88,172,-.05],iz:.0,de:0,bo:.1,ore:[.6,-.6]},m:{pe:[-3,-20],F:[-7,-27,-.21],mI:{m:[-22,16],s:-1,a:2.2,t:"puño"},mD:{m:[20,20],s:1,a:1,t:"puño",atras:0},pr:"",e:{boca:"gato"}},x:{co:0}}],
   [3,{g:{sy:.09,ho:8,he:[112,122,.07],gi:-.2,iz:0,de:0,ojo:"feliz",bo:1,ore:[-.5,.5],pi:{x:70,y:213,m:"F",k:1},pd:{x:138,y:213}},m:{ca:[4,-1],pe:[1,-23],F:[-2,-29,.0],hom:0,cur:0,hv:.25,hon:4,e:{ojos:"feliz",boca:"canta",giro:-.1,vi:[0,-.5],ore:[.3,-.3]},mI:{m:[-26,-28],s:-1,a:-2.0,t:"abre"},mD:{m:[26,-28],s:1,a:-1.1,t:"abre",atras:0},pr:""},x:{ar:[172,62,57],v1:[34,54,-.2,1],v2:[238,50,.2,1.1],co:0}}],
   [11,{g:{sy:.09,ho:8,he:[112,122,.07],gi:-.2,iz:0,de:0,ojo:"feliz",bo:1,ore:[-.5,.5],pi:{x:70,y:213,m:"F",k:1},pd:{x:138,y:213}},m:{ca:[4,-1],pe:[1,-23],F:[-2,-29,.0],hom:0,cur:0,hv:.25,hon:4,e:{ojos:"feliz",boca:"canta",giro:-.1,vi:[0,-.5],ore:[.3,-.3]},mI:{m:[-26,-28],s:-1,a:-2.0,t:"abre"},mD:{m:[26,-28],s:1,a:-1.1,t:"abre",atras:0},pr:""},x:{ar:[172,62,57],v1:[34,54,-.2,1],v2:[238,50,.2,1.1],co:0}}],[14,{}]],
  fn:function(p,t){var g=p.g,m=p.m,k=t<2?0:t<3?t-2:t<11?1:cl(12.4-t,0,1),w=(t-3)/8*TAU;g.he[2]+=.07*k*sin(w);g.he[0]+=3*k*sin(w);g.he[1]+=1.6*k*(fl(t)%2);g.bo+=.10*k*(fl(t)%2);g.sy+=.02*k*sin(w*2);p.x.la=t/8;p.x.fl=k>.6&&fl(t)%2?1:0;p.x.v1[1]+=8*k*sin(w);p.x.v2[1]+=8*k*sin(w+PI);p.x.v1[2]+=.12*k*sin(w+1);p.x.v2[2]+=.12*k*sin(w+2);p.x.sc=fl(t)*.5;m.F[2]+=.12*k*sin(w+.5);m.mI.m[0]+=4*k*sin(w*2);m.mD.m[0]+=4*k*sin(w*2);m.pe[1]-=1.5*k*(fl(t)%2);for(var i=4;i<10;i++){var q=(i-3)/6;g.co[i*2]+=sin(w*2-i*.7)*8*q*k;g.co[i*2+1]-=q*k*(8+7*cos(w*2-i*.7))}},
  atras:function(X,p,t){if(t>=3&&t<11.5)suben(X,[[24,150,90,0],[46,160,110,.4],[222,96,80,.2],[246,110,90,.6],[14,120,90,.8],[254,140,110,.9]],(t-3)/8)},
  encima:function(V,p,t,f,F){if(t<3||t>=11.6)return;var q=F(-3,22),i;for(i=0;i<3;i++){var v=((t-3)/8*2+i/3)%1,r=34+v*92,a=1.0+.75*v;onda(V,q[0],q[1],r,r*.9,5.4-3.6*v,i%2?"c":"m",v<.5?4:3,0,[PI*.80-a/2,a]);onda(V,q[0],q[1],r-1,(r-1)*.9,2.4-1.6*v,"w",5,0,[PI*.80-a*.36,a*.72])}}},
 dash:{n:8,c:16,loop:1,k:[[0,DESPL]],fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU;g.dy=3.5+3.5*sin(w*2-.6);g.sy+=.05*sin(w*2);g.sh=-.5;g.an=4*sin(w*2-1.4);g.he[1]+=1.4*sin(w*2+1);g.pi.x+=2*sin(w*2);g.pd.x+=2*sin(w*2+2);for(var i=2;i<10;i++){var k=(i-1)/8;g.co[i*2]+=sin(w*2-i*.8)*7*k;g.co[i*2+1]+=cos(w*2-i*.8)*5*k+10*(1-k)}m.F[1]+=1.2*sin(w*2+2);p.x.la=u*2;p.x.ar[0]+=2*sin(w)},
  atras:function(V,p,t){for(var i=0;i<6;i++){var v=((t/8*2)+i*.37)%1,x=60+v*180;rayo(V,cl(x,4,200),[20,46,84,112,150,30][i]+(i%2)*4,le(26,58,hs(i,4)),["m","w","c"][i%3],i%3===1?4:3,i%2?1.4:1)}},
  encima:function(V,p,t){for(var i=0;i<4;i++){var v=((t/8*2)+i*.25)%1;polvo(V,212+v*38,219-v*(8+i*4),(9-v*7)*(.8+.3*hs(i,2)),i%2?3:4)}for(i=0;i<4;i++){v=((t/8*2)+i*.29)%1;rayo(V,40+v*170,[222,204,190,226][i],34,"w",4,1)}}},
 tired:{n:10,c:7,loop:1,k:[[0,{g:{sy:-.10,sh:-.12,he:[82,180,.16],gi:-.4,iz:.28,de:.24,bo:.12,len:1,pup:.3,mi:[0,.6],ore:[1,-1],co:[236,186,230,204,200,211,156,212,110,212,70,212,44,212,28,211,17,210,8,208]},m:{ca:[0,2],pe:[-9,-19],F:[-9,-24,-.42],hom:-.2,cur:4,e:{ojos:"duerme",boca:"o",giro:-.5,vi:[-.3,.2],ore:[.9,-.9]},mI:{m:[-9,31],s:-1,a:1.7,t:"x",l1:16,l2:17},mD:{m:[12,31],s:1,a:1.4,t:"x",atras:0},pr:"",tr:[13,14,4.6,14,30,5.8,12,46,5.8,9,60,4.6],pt:-2,am:.5},x:{on:0,co:0,vt:2,v1:[44,92,.16,1],v2:[236,88,-.2,1],ar:[166,72,53]}}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,b=.5-.5*cos(w),b2=.5-.5*cos(w-.8);g.sy+=.075*b;g.ho=5*b;g.he[1]-=2.6*b2;g.len=.8+.35*b2;g.bo=.10+.14*b;g.iz=g.de=t>=6&&t<8?0:.26;m.pe[1]-=2*b2;m.F[1]+=1.6*sin(w-1.4);m.F[2]+=.07*sin(w-1);m.mI.m[0]+=2*sin(w-1.6);m.mD.m[0]+=2*sin(w-1.9);g.co[16]=17+2*sin(w);g.co[17]=210-7*mx(0,sin(w));g.co[19]=208-15*mx(0,sin(w-.3));p.x.on=t===3||t===5?1:0;p.x.sc=fl(t/5)*1;p.x.v1[1]+=2*sin(w);p.x.v2[1]+=2*sin(w+1)},
  encima:function(V,p,t,f,F){var v=(t/10*2)%1,q=F(-30,-24);gotas(V,[[q[0]-6-v*5,q[1]+v*16,2.2*(1-v*.4),"c"]])}},
 hit:{n:4,c:12,k:[[-.4,{}],[.2,{g:{sy:-.13,sh:.55,he:[102,170,.24],gi:-.1,ojo:"aprieta",iz:.2,de:.2,bo:.7,ore:[1.1,-1.1]},m:{ca:[6,-3],pe:[9,-20],F:[4,-27,.28],hom:.2,cur:-4,hv:.35,e:{ojos:"aprieta",boca:"grita",vi:[-.8,.4],ore:[1,-1]},mI:{m:[-20,-30],s:-1,a:-1.9,t:"abre"},mD:{m:[30,-14],s:1,a:-.6,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[-8,8],p:[-20,22],a:.8,es:-1,b:-.35},{o:[-3,0],r:[-24,4],p:[-38,14],a:1,es:-1}]},x:{on:0,v1:[36,70,-.3,1],v2:[246,70,.3,1],co:0}}],[1.2,{g:{sy:-.09,sh:.44,he:[100,170,.18],gi:-.1,ojo:"aprieta",iz:.2,de:.2,bo:.5,ore:[.9,-.9]},m:{ca:[5,0],pe:[7,-21],F:[2,-27,.21],hv:.3,e:{ojos:"aprieta",boca:"grita",ore:[.6,-.6]},mI:{m:[-24,-26],s:-1,a:-1.9,t:"abre"},mD:{m:[28,-6],s:1,a:-.4,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[-8,10],p:[-16,30],a:.5,es:-1,b:-.35},{o:[-3,0],r:[-24,8],p:[-34,24],a:.7,es:-1}]},x:{on:1,fl:1,v1:[40,74,-.2,1],v2:[242,74,.2,1],co:0}}],[4,{}]],
  encima:function(V,p,t){if(t<2)[[36,150,6],[22,176,4],[52,122,4]].forEach(function(q,i){chispa(V,q[0]-t*4,q[1]-t*3,q[2]-t*2,i%2?"y":"w")})}},
 burla:{n:12,c:10,k:[[-1,{}],[2,{g:{sy:.05,he:[96,146,-.0],gi:-.4,iz:.3,de:.3,bo:.3,ore:[.3,-.3]},m:{pe:[-3,-22],F:[-6,-28,-.21],e:{ojos:"feliz",boca:"rie"},mI:{m:[-9,-15],s:-1,a:-1.2,t:"puño"},mD:{m:[4,18],s:1,a:2.6,t:"puño",atras:0},pr:""}}],[4,{g:{sy:.10,ho:6,sh:.12,he:[108,128,.14],gi:-.3,iz:0,de:0,bo:1.15,ore:[.8,-.8],len:.35},m:{ca:[1,0],pe:[3,-22],F:[-2,-29,.14],cur:-2,e:{ojos:"feliz",boca:"grita"},mI:{m:[-9,-14],s:-1,a:-1.2,t:"puño"},mD:{m:[2,17],s:1,a:2.8,t:"puño",atras:0},pr:""}}],[7,{g:{sy:.10,ho:6,sh:.12,he:[109,127,.17],gi:-.3,iz:0,de:0,bo:1.2,ore:[.9,-.9],len:.4},m:{ca:[1,0],pe:[-3,-22],F:[-7,-28,-.14],cur:2,e:{ojos:"feliz",boca:"grita"},mI:{m:[-9,-14],s:-1,a:-1.2,t:"puño"},mD:{m:[4,18],s:1,a:2.6,t:"puño",atras:0},pr:""}}],[8.6,{g:{he:[96,152,.0],iz:0,de:0,bo:.0,ore:[.1,-.1]},m:{pe:[1,-23],F:[-4,-30,.0],e:{ojos:"feliz",boca:"rie"},mI:{m:[-26,-22],s:1,a:-2,t:"abre"}}}],[10,{g:{he:[89,164,-.05],iz:0,de:.2,bo:.14}}],[12,{}]],
  fn:function(p,t){var k=t>2&&t<8?1:0,q=fl(t)%2;p.m.pe[1]+=k*(q?1.6:-.6);p.m.F[1]+=k*(q?1:-1);p.g.bo+=k&&t>4?q*.06:0;p.g.he[0]+=k&&t>4?q:0;p.x.la=t/12;p.x.fl=0;p.m.pi[0].p[0]+=k*4*sin(t*1.6);p.m.pi[1].p[0]+=k*4*sin(t*1.6+2);p.x.sc=fl(t)*.5}},
 dib:{n:12,c:11,lo:[2,10],k:[[-1,{}],[1.6,{g:{he:[92,158,-.02],gi:-.35,iz:.9,de:.95,pup:.62,ore:[-.3,.3]},m:{ca:[-6,0],pe:[-9,-22],F:[-10,-28,-.21],hom:-.3,cur:4,mI:{m:[-30,-20],s:1,a:-2.7,t:"puño",l1:17,l2:19}},x:{v1:[26,96,-.2,0],co:0}}],[2,{g:{he:[92,157,-.02],gi:-.35,iz:.92,de:.97,pup:.66,ore:[-.3,.3]},m:{ca:[-6,0],pe:[-9,-22],F:[-10,-28,-.21],hom:-.3,cur:4,mI:{m:[-30,-20],s:1,a:-2.7,t:"puño",l1:17,l2:19}},x:{v1:[26,96,-.2,0],co:0}}],[10,{g:{he:[92,157,-.02],gi:-.35,iz:.92,de:.97,pup:.66,ore:[-.3,.3]},m:{ca:[-6,0],pe:[-9,-22],F:[-10,-28,-.21],hom:-.3,cur:4,mI:{m:[-30,-20],s:1,a:-2.7,t:"puño",l1:17,l2:19}},x:{v1:[26,96,-.2,0],co:0}}],[12,{}]],
  fn:function(p,t){var k=t<2?t/2:t<10?1:cl((12-t)/2,0,1),z=dib1F(t),g=p.g,m=p.m;if(z.p&&k>.9){var px=z.p[0],py=z.p[1];m.pa=PI+.32+(py-52)*.012;m._t=[px,py];g.mi=[cl((px-98)/22,-1,1),cl((py-150)/70,-1.2,.3)];g.he[2]+=(px-98)*.004;m.pe[0]+=(px-98)*.42;m.pe[1]+=(py-54)*.10;m.F[0]-=(px-98)*.12;m.F[2]+=(px-98)*.006}
   g.pi={m:"P",tr:1,x:42+4*sin(t*PI/4),y:150-8*sin(t*PI/2)*k-22*k,a:-.25+.3*sin(t*PI/2),k:.74,am:0,ab:1.1+.3*sin(t*PI/2),cx:-10};if(t<1||t>=11)g.pi=cp(P1.g.pi),g.pi.m="";p.x.la=t/8;p.x.sc=0},
  mano:function(J,p,t){if(p.m._t){var a=p.m.pa,x=p.m._t[0]-cos(a)*16,y=p.m._t[1]-sin(a)*16;J.mI.m=[x+2-cos(a)*2,y+5];J.mI.a=a+.3;J.mI.fr2=function(e){plumaT(e,x,y,a,17)}}},
  medio:function(X,p,t){dib1F(t,X)}},
 can:{n:12,c:10,loop:1,k:[[0,{g:{he:[90,158,-.02],gi:-.3,ojo:"feliz",iz:0,de:0,bo:.2,pi:{m:"F",x:100,y:211}},m:{pe:[-1,-22],F:[-4,-30,-.07],hom:0,cur:0,e:{ojos:"feliz",boca:"canta",giro:-.4},mI:{m:[-24,-9],s:-1,a:-.6,t:"puño",l1:14,l2:14},pa:-.5,mD:{m:[33,-14],s:1,a:-.5,t:"abre",atras:0},pr:"mic"},x:{co:0}}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,bt=ab(sin(w));/* dos compases por vuelta: cae en el tiempo */
   g.sy=.03*bt-.02;g.he[1]+=5-8*bt;g.he[2]+=.13*sin(w);g.he[0]+=4*sin(w);g.bo=.12+.55*mx(0,sin(w*2+.6));g.ore=[.3*sin(w*2),-.3*sin(w*2)];g.me=5*sin(w);
   for(var i=3;i<10;i++){var k=(i-2)/7;g.co[i*2+1]-=k*k*(16+16*sin(w-i*.35));g.co[i*2]+=k*k*(12*cos(w-i*.35)+8)}
   g.pd.am=mx(0,sin(w));g.pi.am=mx(0,-sin(w));g.pd.y=212-4*mx(0,-sin(w));g.pi.y=211-4*mx(0,sin(w));
   m.pe[0]+=4*sin(w);m.pe[1]-=2*bt;m.F[0]+=2*sin(w-.5);m.F[2]+=.16*sin(w-.3);m.mD.m[0]+=2*sin(w);m.mD.m[1]+=12*sin(w*2);m.mD.a=-.6+.5*sin(w*2-.6);m.e.boca=["canta","canta","rie","canta","canta","o","canta","grita","rie","canta","o","rie"][fl(t)];m.pi[0].p[0]+=5*sin(w+1);m.pi[1].p[0]+=5*sin(w+2.6);m.ff=.16*sin(w);
   p.x.la=u;p.x.fl=bt>.85?1:0;p.x.ar[2]=54+3*bt;p.x.v1[1]+=4*sin(w*2);p.x.v1[2]+=.1*sin(w);p.x.v2[1]+=4*sin(w*2+1);p.x.v2[2]-=.12*sin(w);p.x.sc=fl(t/3)*1;m.hon=3},
  atras:function(X,p,t){for(var i=0;i<5;i++){var v=(t/12+i*.2)%1,x=[96,20,76,214,250][i]+sin(v*TAU+i)*6;if(v<.92)nota(X,x,[96,130,60,60,120][i]-v*[84,100,54,50,70][i],i%2,["m","c","y"][i%3])}}},
 entra:{n:14,c:11,k:[[0,{g:{ct:1,dy:58,sy:.07,he:[92,160,.05],iz:1,de:1,pup:.7,bo:.5,ore:[-.6,.6],co:[226,178,238,158,240,138,232,124,238,112,246,106,240,100,232,98,236,96,232,92],pi:{m:"D",x:68,y:216,k:.95,am:.8},pd:{m:"D",x:116,y:218,k:1,am:.8}},m:{no:1},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}}],
   [1,{g:{ct:1,dy:24,sy:.16,he:[92,160,.03],iz:1,de:1,pup:.7,bo:.5,ore:[-.8,.8],co:COLAR,pi:{m:"D",x:66,y:216,k:.95,am:.8},pd:{m:"D",x:116,y:218,k:1,am:.8}},m:{no:1},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}},"l"],
   [2,{g:{ct:1,sy:-.30,he:[84,176,-.04],ojo:"aprieta",iz:.2,de:.2,bo:.05,ore:[1.1,-1.1],co:COLAR,pi:{m:"D",x:46,y:214,k:1.1,am:1},pd:{m:"D",x:112,y:216,k:1.1,am:1}},m:{no:1},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}},"c"],
   [3,{g:{ct:1,sy:-.24,he:[84,175,-.04],ojo:"aprieta",iz:.2,de:.2,bo:.05,ore:[.9,-.9],co:COLAR,pi:{m:"D",x:48,y:214,k:1.08,am:1},pd:{m:"D",x:112,y:216,k:1.08,am:.6}},m:{no:1},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}}],
   [4.4,{g:{cf:1,sy:.10,he:[92,154,.0],iz:.9,de:.9,pup:.5,mi:[.7,-.9],ore:[-.4,.4],co:COL4,pi:{m:"F",x:96,y:212},pd:{x:136,y:212}},m:{dt:1,no:0,ca:[-2,64],pe:[-1,-23],F:[-4,-29,.0],hv:0,e:{ojos:"feliz",boca:"gato"},mI:{m:[-14,-12],s:-1,a:-1.2,t:"agarra"},mD:{m:[14,-12],s:1,a:-1.8,t:"agarra",atras:0},pr:""},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}},"c"],
   [6.4,{g:{sy:-.02,he:[96,158,.06],gi:-.2,iz:.8,de:.9,pup:.5,mi:[.9,-.9],ore:[-.2,.7]},m:{dt:1,ca:[-2,44],pe:[-1,-23],F:[-4,-29,-.07],hv:0,e:{ojos:"feliz",boca:"gato",ore:[.3,-.3]},mI:{m:[-17,-11],s:-1,a:-1.2,t:"agarra"},mD:{m:[14,-11],s:1,a:-1.8,t:"agarra",atras:0},pr:""},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}},"b"],
   [7,{g:{sy:-.10,he:[90,172,-.03],iz:.5,de:.7,mi:[.6,-.9],ore:[.4,-.4]},m:{dt:1,ca:[0,50],pe:[-1,-21],F:[-4,-27,-.07],hv:0,e:{ojos:"feliz",boca:"gato"},mI:{m:[-17,-9],s:-1,a:-1.2,t:"agarra"},mD:{m:[14,-9],s:1,a:-1.8,t:"agarra",atras:0},pr:""},x:{ar:[160,62,0],v1:[46,76,-.1,0],v2:[238,74,.12,0],co:0}}],
   [7.9,{g:{sy:.08,he:[94,158,-.0],iz:.6,de:.8,mi:[.6,-.9]},m:{dt:0,ca:[0,-7],pe:[0,-22],F:[-3,-29,.07],hv:.1,e:{ojos:"feliz",boca:"grita"},mI:{m:[-22,-29],s:-1,a:-1.9,t:"abre"},mD:{m:[24,-28],s:1,a:-1.1,t:"abre",atras:0},pr:"",pi:[{o:[3,1],r:[10,10],p:[20,24],a:-.7,es:1,b:-.35},{o:[-3,0],r:[-20,8],p:[-30,20],a:.7,es:-1}]},x:{ar:[160,62,20],fl:1,v1:[46,76,-.1,.3],v2:[238,74,.12,0],co:0}},"c"],
   [8.6,{g:{sy:-.03},m:{pe:[-2,-22],mI:{m:[-24,-29],s:-1,a:-2.0,t:"abre"},mD:{m:[26,-27],s:1,a:-1,t:"abre",atras:0},pr:""},x:{ar:[160,62,60],fl:1,v1:[46,74,-.2,1.16],v2:[238,74,.12,.6],co:0}}],[10,{x:{ar:[160,62,53],v1:[46,77,-.04,.94],v2:[238,72,.2,1.2],co:0}}],[11.4,{x:{ar:[160,62,56],v2:[238,75,.08,.95]}}],[13,{}]],
  encima:function(V,p,t){var v;if(t>=2&&t<6.5){v=t-2;[[-1,40],[1,232]].forEach(function(s){polvo(V,s[1]+s[0]*(-4+v*6),214-v*3,15-v*3,4);polvo(V,s[1]+s[0]*(-20+v*3),219-v*2,11-v*2.4,3);polvo(V,s[1]+s[0]*(4+v*5),200-v*7,8-v*2,4)});if(v<2)[[18,186],[30,160],[244,176],[226,150]].forEach(function(q,i){chispa(V,q[0],q[1]-v*8,5-v*2,i%2?"y":"w")})}if(t>=8&&t<10.5){v=t-8;for(var i=0;i<6;i++){var a=-PI*(i+.5)/6;corazon(V,162+cos(a)*(40+v*24)-3,70+sin(a)*(40+v*16)-3,v<1.6?1:0,i%2?"b":"m",i%2?4:3)}}}},
 ko:{n:12,c:7,k:[[-.5,{}],[.8,{g:{sy:-.12,sh:.5,he:[104,166,.24],ojo:"aprieta",iz:.2,de:.2,bo:.7,ore:[1,-1]},m:{ca:[5,-4],pe:[7,-20],F:[3,-27,.21],hv:.3,e:{ojos:"aprieta",boca:"grita",ore:[.8,-.8]},mI:{m:[-20,-30],s:-1,a:-1.9,t:"abre"},mD:{m:[28,-16],s:1,a:-.6,t:"abre",atras:0},pr:""},x:{on:0,v1:[38,70,-.3,1],v2:[242,70,.3,1],co:0}}],
   [3,{g:{sy:.04,he:[92,154,-.1],iz:.35,de:.35,pup:.2,mi:[0,-.8],bo:.2,ore:[.8,-.8]},m:{ca:[0,0],pe:[-5,-21],F:[-8,-27,-.28],e:{ojos:"duerme",boca:"o",ore:[.8,-.8]},mI:{m:[-18,22],s:-1,a:1.8,t:"x"},mD:{m:[16,28],s:1,a:1.4,t:"x",atras:0},pr:""},x:{on:0,vt:2,v1:[44,94,.3,1],v2:[238,96,-.3,1],ar:[160,58,55],co:0}}],
   [5,{g:{sy:-.13,co:[236,186,230,204,200,211,156,212,110,212,70,212,44,212,28,211,17,210,8,208],he:[80,182,.10],iz:0,de:0,bo:.1,len:.9,ore:[.9,-.9]},m:{ca:[0,3],pe:[-7,-19],F:[-9,-24,-.35],e:{ojos:"duerme",boca:"triste",ore:[1,-1]},mI:{m:[-12,30],s:-1,a:1.7,t:"x"},mD:{m:[12,31],s:1,a:1.4,t:"x",atras:0},pr:"",tr:[13,14,4.6,14,30,5.8,12,46,5.8,9,60,4.6]},x:{on:0,am:1,vt:2,v1:[30,150,.7,1],v2:[242,140,-.6,1],ar:[172,64,50,.5],co:0}},"i"],
   [6,{g:{sy:-.10,co:[236,186,230,204,200,211,156,212,110,212,70,212,44,212,28,211,17,210,8,208],he:[82,180,.10],iz:0,de:0,bo:.06,len:.9,ore:[1,-1]},m:{ca:[0,3],pe:[-7,-19],F:[-9,-24,-.35],e:{ojos:"aprieta",boca:"triste",ore:[1,-1]},mI:{m:[-12,30],s:-1,a:1.7,t:"x"},mD:{m:[12,31],s:1,a:1.4,t:"x",atras:0},pr:"",tr:[13,14,4.6,14,30,5.8,12,46,5.8,9,60,4.6]},x:{on:0,am:1,vt:2,v1:[26,196,.5,.8],v2:[242,186,-.5,.8],ar:[172,104,48,.3],co:0}},"i"],
   [8.4,{g:{sy:-.09,co:[236,186,230,204,200,211,156,212,110,212,70,212,44,212,28,211,17,210,8,208],he:[82,180,.10],iz:0,de:0,len:.9,ore:[1,-1]},m:{ca:[0,3],pe:[-3,-21],F:[-7,-27,-.14],e:{ojos:"duerme",boca:"triste",ore:[.7,-.7]},mI:{m:[-30,-10],s:1,a:-2.2,t:"puño"},mD:{m:[14,29],s:1,a:1.4,t:"x",atras:0},pr:"bandera",pa:-1.9,tr:[13,14,4.6,14,30,5.8,12,46,5.8,9,60,4.6]},x:{on:0,am:1,vt:2,v1:[26,196,.5,0],v2:[242,186,-.5,0],ar:[172,107,48,.3],co:0}},"b"],
   [11,{g:{sy:-.09,co:[236,186,230,204,200,211,156,212,110,212,70,212,44,212,28,211,17,210,8,208],he:[82,180,.10],iz:0,de:0,len:.9,ore:[1,-1]},m:{ca:[0,3],pe:[-1,-22],F:[-6,-28,-.07],e:{ojos:"feliz",boca:"rie",ore:[.5,-.5]},mI:{m:[-32,-14],s:1,a:-2.2,t:"puño"},mD:{m:[14,29],s:1,a:1.4,t:"x",atras:0},pr:"bandera",pa:-1.6,tr:[13,14,4.6,14,30,5.8,12,46,5.8,9,60,4.6]},x:{on:0,am:1,vt:2,v1:[26,196,.5,0],v2:[242,186,-.5,0],ar:[172,107,48,.3],co:0}}]],
  fn:function(p,t){if(t>=7)p.g.sy+=.03*sin((t-7)*1.3);if(t>=8)p.m.pa+=.25*sin(t*1.7)},
  encima:function(V,p,t,f,F){if(t>=5&&t<8){var v=t-5;polvo(V,18-v*3,214,9-v*3,4);polvo(V,150+v*3,218,9-v*3,3)}if(t>=7){var q=F(4,12);burbuja(V,q[0]+5+(t-7)*1.1,q[1]-2-(t-7)*1.2,2+(t-7)*1.8)}if(t>=9)nota(V,46-(t-9)*3,132-(t-9)*8,0,"w")}}
});
/* corazón de luz: se traza en 6 cuadros, late y se suelta en chispas; regresa la punta */
function dib1F(t,K){var v=t-2;if(v<0||v>=8)return{};var L=fCorazon(98,54,20),i;if(v<6){var u1=(v+1)/6.0,q;q=[L[2*Math.min(36,Math.ceil(u1*36))],L[2*Math.min(36,Math.ceil(u1*36))+1]];if(K){trazo(K,L,0,mn(1,u1),"m",2.8);if(q)chispa(K,q[0],q[1],3,"y")}return{p:q}}
 if(K){if(v<7){var L2=fCorazon(98,53,24);K.pinta(mask(L2),function(x,y){return m8("m",x+y<142?5:x+y<160?4:3)},{});}else{for(i=0;i<9;i++){var a=i/9*TAU;corazon(K,98+cos(a)*27-3,53+sin(a)*25-3,i%2,"m",4)}}}return{p:[98+(v-6)*6,75-(v-6)*3]}}
var DIB1=pieza(1,ES1,P1,asi1,gui1,dib1);
/*@F1fin*/
/* ================= FASE 2: Artista en vivo ================= */
/* manchas de pintura en el pelaje: [x,y,radio,color] · se pintan con el mismo peinado para que se vean metidas en el pelo */
function mancha(L,z){for(var i=0;i<L.length;i++){var q=L[i],dx=z[0]-q[0],dy=z[1]-q[1],a=Math.atan2(dy,dx),r=q[2]*(1+.22*sin(a*3+i*2)+.14*sin(a*5+i));if(dx*dx+dy*dy<r*r)return q[3]}return null}
/* huella de patita estampada */
function huella(K,x,y,a,k,m){var F=marco(x,y,a,k||1);[[0,1.6,3.2,2.5],[-3.6,-1.6,1.3,1.7],[-1.3,-3.6,1.3,1.8],[1.4,-3.6,1.3,1.8],[3.7,-1.6,1.3,1.7]].forEach(function(q){var c=F(q[0],q[1]);K.pinta(mask(eli(c[0],c[1],q[2]*F.k,q[3]*F.k,a,14)),m8(m,3),{sep:0,on:1})})}
/* ola de pintura: masa líquida con dedos que se adelantan y rematan en gota, tres colores que se revuelven, labio que se enrosca.
   q=[x,y,r,...] · op: l lado de la cresta (1/-1), fa fase 0..1 (cierra en vuelta), dr goterones, de dedos=[[u,largo,ancho,color,abre],...] */
function ola(K,q,op){op=op||{};var R=cinta(q,10),fa=(op.fa||0)*TAU,l=op.l||1,cs=op.cs||["m","c","y"],P=[],i,n=mx(8,Math.round(R.T/6)),u,p;
 function on(u,s){return 1+(.10*sin(u*R.T/11-fa+s)+.07*sin(u*R.T/5.7+fa+s*2))}
 for(i=0;i<=n;i++){u=i/n;p=R.at(u);P.push(p[0]-p[4]*p[2]*on(u,0),p[1]+p[3]*p[2]*on(u,0))}for(i=n;i>=0;i--){u=i/n;p=R.at(u);P.push(p[0]+p[4]*p[2]*on(u,2),p[1]-p[3]*p[2]*on(u,2))}
 function zz(w,u){var s=u*R.T;return(w*l+1)*.5+.19*sin(s/19-fa)+.11*sin(s/9+fa+1)+.05*sin(s/4.6)}
 function cual(z){return z<.24?2:z<.58?1:0}
 (op.dr||[]).forEach(function(d){var a=R.at(d[0]),x=a[0],y=a[1]+a[2]*.4,L=a[2]*.6+d[1]*(1+.12*sin(fa+d[0]*20)),m=cs[d[3]||0];K.pinta(mask(cinta([x,y,d[2]*1.7,x,y+L*.55,d[2]*.7,x,y+L,d[2]*1.2],6).p),function(X,Y){return m8(m,X<x-d[2]*.15&&Y>y+L*.6&&Y<y+L?5:X<x+.4?3:2)},{sinO:op.sinO})});
 /* dedos de pintura: nacen de la cresta y se van para adelante */
 (op.de||[]).forEach(function(d){var a=R.at(d[0]),L=d[1]*(1+.10*sin(fa+d[0]*17)),sd=l*(d[5]||1),nx=a[4]*sd,ny=-a[3]*sd,ab0=d[4]==null?.7:d[4],x=a[0]+nx*a[2]*.55,y=a[1]+ny*a[2]*.55,tx=a[3],ty=a[4],m=cs[d[3]||0],w=d[2];
  var S=cinta([x-tx*w,y-ty*w,w*1.9, x+tx*L*.38+nx*L*.42*ab0,y+ty*L*.38+ny*L*.42*ab0,w*1.05, x+tx*L*.78+nx*L*.62*ab0,y+ty*L*.78+ny*L*.62*ab0,w*.62, x+tx*L+nx*L*.60*ab0,y+ty*L+ny*L*.60*ab0,w*.95],7);
  K.pinta(mask(S.p),function(X,Y){var c=S.uv(X,Y),p=S.at(c[0]),v=.42*p[4]*c[1]-.85*p[3]*c[1];return m8(m,v>.3&&v<.75&&c[0]>.3?5:v>-.1?3:2)},{sinO:op.sinO})});
 K.pinta(mask(cur(P,1,4)),function(x,y){var c=R.uv(x,y),u=c[0],w=c[1],pp=R.at(u),nx=-pp[4]*w,ny=pp[3]*w,v=-.42*nx-.85*ny,z=zz(w,u),j=cual(z),r=c[2],t=v>.34?4:v>-.42?3:v>-.95?2:1,e=mn(ab(z-.24),ab(z-.58))*2*r;if(e<1.1)t=mx(1,t-1);
  if(op.es&&r>5){var bn=op.es,b=(w+1)*.5*bn,bi=fl(b),q=hs(bi,31),U=u*R.T/46+q*7,h=hs(fl(U),bi+5),fu=U-fl(U);if(b-bi<bn/(2*r)*1.05&&h>.34&&fu>.08&&fu<.3+.62*h)t=h>.72?mn(5,t+1):mx(1,t-1)}
  if(r>4&&v>.5&&v<.5+2.4/r&&(u*R.T/15-fa/TAU+90)%1<.55)return m8("w",5);return m8(cs[j],t)},{som:op.som,sinO:op.sinO,sep:2});
 if(op.labio!==0){var E=[],k=7;for(i=0;i<=k;i++){u=le(op.la?op.la[0]:.12,op.la?op.la[1]:.86,i/k);p=R.at(u);var o=p[2]*(.50+.12*sin(i*1.9+fa));E.push(p[0]+p[4]*o*l,p[1]-p[3]*o*l,(i===0||i===k)?.4:p[2]*(.20+.08*sin(i*2.3-fa)))}var S=cinta(E,8);K.pinta(mask(S.p),function(x,y){var c=S.uv(x,y),p=S.at(c[0]),v=-.42*(-p[4]*c[1])-.85*p[3]*c[1];return m8(cs[0],v>.25?5:v>-.35?4:3)},{sep:2,som:1})}
 return R}
/* manchón sobre el pelaje: centro con picos redondos, goteo y salpicadura */
function manchon(K,x,y,r,m,sem){var p=[],n=9,i;for(i=0;i<n*2;i++){var a=i/(n*2)*TAU+sem,k=i%2?.72+.12*hs(i,sem):1+.42*hs(i,sem+2);p.push(x+cos(a)*r*k,y+sin(a)*r*k*.9)}var M=une(mask(cur(p,1,4)),mask(cinta([x+r*.3,y,2.2,x+r*.35,y+r*1.1,1.2,x+r*.35,y+r*1.7,1.8],5).p)),q=0;for(i=0;i<3;i++){var a=hs(i,sem+5)*TAU,d=r*(1.55+.3*hs(i,sem+6));une(M,mask(eli(x+cos(a)*d,y+sin(a)*d,1.6+hs(i,sem)*.8,1.6,0,10)))}
 K.pinta(M,function(X,Y,i){if(!K.m[i])return null;var t=K.t[i]<=1?1:K.t[i]===2?2:3;if((X-x)*.6+(Y-y)*.8<-r*.35&&t>2)t=4;return m8(m,t)},{sep:0,on:1})}
function gotas(K,L){L.forEach(function(q){var r=q[2];/* lo que se salió del lienzo no se amontona en la orilla */if(q[0]===5||q[0]===6||q[0]===250||q[0]===256||q[0]===258||q[1]===5||q[1]===6)return;K.pinta(mask(eli(q[0],q[1],r,r*1.1,0,14)),function(x,y){return m8(q[3],x<q[0]&&y<q[1]?5:x+y>q[0]+q[1]+r*.6?2:3)})})}
/* brocha gigante: F marco en el puño, eje u hacia las cerdas */
function brocha(K,F,l0,l1,op){op=op||{};var O=F(0,0);K.pinta(mask(cinta([].concat(F(-l0,0),2.4,F(-l0*.5,0),3.4,F(l1*.5,0),3,F(l1,0),3.6),4).p),function(x,y){var q=F.inv(x,y),v=-q[1]*cos(F.a)*.8+q[1]*sin(F.a)*.5;if(q[0]<-l0+7)return m8("m",v>0?4:2);if(q[0]>l1-14&&q[0]<l1-10)return m8("y",v>0?4:2);return m8("w",v>1?5:v>-1.2?3:1)});
 /* casquillo */
 K.pinta(mask(F.l([l1-2,-4.6,l1+4,-10.6,l1+15,-11.6,l1+15,11.6,l1+4,10.6,l1-2,4.6])),function(x,y){var q=F.inv(x,y),v=-(q[1]*cos(F.a))-(q[1]*-sin(F.a))*.4;if(ab(q[0]-l1-6)<.8||ab(q[0]-l1-12)<.8)return m8("n",1);return m8("y",v>5?5:v>1.5?4:v>-4?3:v>-7?2:1)});
 /* cerdas mojadas que se doblan */
 var c=op.dob||0,L=[[-9,27,4.6,"c"],[9,26,4.6,"y"],[-4.4,38,5.4,"c"],[5,36,5.4,"y"],[.4,46,6,"m"]];L.forEach(function(b,i){var a=F(l1+13,b[0]*1.0),m=F(l1+13+b[1]*.5,b[0]*1.5+c*.35),e=F(l1+13+b[1],b[0]*.9+c);mechon(K,[a[0],a[1],b[2]*.95,m[0],m[1],b[2]*1.25,e[0],e[1],.4],b[3],{sem:i+2,b:i%2?-.2:.2,bri:[.3,.5],tb:5,sep:1})})}
var RAYAS2=[[104,112,3.2,112,132,3.6,106,156,.3],[126,100,3.6,136,124,4,130,146,.3],[150,99,3.8,160,122,4.2,154,146,.3],[176,108,3.4,184,128,3.6,180,150,.3]];
function espiral(K,x,y,r,m,t,a0){var p=[],i;for(i=0;i<=22;i++){var a=(a0||0)+i/22*TAU*1.75,q=r*(.12+.88*i/22);p.push(x+cos(a)*q,y+sin(a)*q)}K.lin(p,m,t,2,{on:1})}
function estrella(K,x,y,r,m,t){var p=[];for(var i=0;i<=5;i++){var a=-PI/2+i*TAU*2/5;p.push(x+cos(a)*r,y+sin(a)*r)}K.lin(p,m,t,1,{on:1})}
/* corazón y carita garabateados con el dedo */
function garaCorazon(K,x,y,k,m,t){K.lin(cur([x,y+5*k,x-5.4*k,y-.4*k,x-4.6*k,y-4.4*k,x-1.8*k,y-4.6*k,x,y-1.6*k,x+1.8*k,y-4.6*k,x+4.6*k,y-4.4*k,x+5.4*k,y-.4*k,x,y+5*k],0,5),m,t,2,{on:1})}
function mandil(B,c,f){/* mandil de pintora: babero, bolsa y manchas */
 var P=[c[0]-7,c[1]-1,c[0]+6,c[1]-1,le(c[0]+5,f[2],.6)+9,le(c[1],f[3],.6),f[2]+7,f[3]-1,f[2],f[3]+1.5,f[2]-9,f[3]-1,le(c[0]-6,f[2],.6)-8,le(c[1],f[3],.6)],o=marco(f[2],f[3],0,1);
 B.pinta(mask(cur(P,1,4)),function(x,y){var u=x-f[2],v=y-f[3];if(hy(u+5,(v+6)*1.1)<3.4)return m8("c",3);if(hy(u-3.6,v+11)<2.8||hy(u-5,v+8)<1.8)return m8("m",3);if(hy(u-1,(v+3))<2.3)return m8("y",3);return m8("w",u>5||ab(u+1.5)<.6&&v>-12?2:3)},{som:1})}
/* ================= FASE 3: Gata de neón ================= */
/* tubo de neón metido en el pelaje: orilla honda, color, corazón claro; el pulso corre por u */
function neon(K,q,m,fa,op){op=op||{};var R=cinta(q,7);K.pinta(mask(R.p),function(x,y){var c=R.uv(x,y),w=ab(c[1]),p=.5+.5*sin(c[0]*5-(fa||0)*TAU+(op.d||0));if(c[2]<1.3)return m8(m,p>.4?4:3);return m8(m,w<.42?(p>.35?5:4):w<.8?(p>.75?4:3):2)},{sep:2,on:op.on==null?1:op.on})}
/* cola de pintura encendida: la base es pelaje con anillos de neón y de la mitad para arriba arde en llamas de pintura */
function colaFuego(K,q,cs,fa,sem,op){op=op||{};fa=((fa||0)%1+1)%1;var R=cinta(q,9),T=R.T,co=op.co||.42,H0=op.h||12,NL=op.nl||5;
 /* contorno en la cinta estirada: mechones fijos en la base y lenguas de fuego que viajan hacia la punta */
 function P2(u,w){var v=cl(u,0,1),p=R.at(v),e=(u-v)*T;return[p[0]-p[4]*w+p[3]*e,p[1]+p[3]*w+p[4]*e]}
 function lado(k,h,corte,s,sm){var o=[],i,j;function r(u){return R.at(cl(u,0,1))[2]*k*(k<1?cl((u-corte)/.10,.05,1):1)}function pon(u,w){o.push([u,w*s])}
  if(k===1){var n1=mx(2,Math.round(co*T/10)),d1=co/n1;for(i=0;i<n1;i++){var a=i*d1,b=a+d1,hh=(2.6+2*hs(i,sem+s))*cl(r(a)/6,.3,1);pon(a,r(a)*.9);pon(a+d1*.5,r(a)*.95+hh*.55);pon(b+d1*.1,r(b)*.92+hh);pon(b-d1*.12,r(b)*.95+hh*.25)}}
  var L0=k===1?co:corte,D=(.93-L0)/NL,ph=(fa+(s>0?0:.5))%1;
  for(i=-1;i<NL;i++){var a=L0+(i+ph)*D,b=a+D;if(b<=L0+D*.12)continue;var a1=mx(L0,a),v=cl(((a+b)/2-L0)/(.93-L0),0,1),en=cl(v/.22,0,1)*(1-.42*v)*(.72+.42*sin(v*8+s*1.7+sm)),hh=h*en;b=mn(b,.95);if(b<=a1)continue;pon(a1,r(a1)*.86);pon(le(a1,b,.45),r(le(a1,b,.45))*.92+hh*.22);pon(le(a1,b,.8),r(b)*.9+hh*.58);pon(b+D*.42,r(mn(1,b+D*.4))*.8+hh);pon(b+D*.06,r(b)*.88+hh*.42);pon(b,r(b)*.86)}
  return o}
 function capa(k,h,corte,tn,sm){var A=lado(k,h,corte,1,sm),B=lado(k,h,corte,-1,sm).reverse(),wv=sin(fa*TAU+sm),lt=(k<1?6*k+2:13)/T,o=[];
  A.forEach(function(p){var z=P2(p[0],p[1]);o.push(z[0],z[1])});var e=P2(1+lt+.02*wv,wv*3.4*(k<1?.6:1));o.push(e[0],e[1]);B.forEach(function(p){var z=P2(p[0],p[1]);o.push(z[0],z[1])});
  K.pinta(mask(o),function(x,y){var c=R.uv(x,y),w=c[1],pp=R.at(c[0]),v=.42*pp[4]*w-.8*pp[3]*w,b=w*c[2]/5+30,i=fl(b),f=b-i,j=(f<.6?f/.6:(1-f)/.4)*(6+7*hs(i,sem))/T;return tn(c[0]-j,w,v)},{sep:0})}
 capa(1,H0,0,function(u,w,v){if(u<co)return m8("e",v>.42?4:v>-.3?3:2);if(u<co+.05)return m8(cs[0],1);return m8(cs[0],v>-.5&&u>co+.10?3:2)},1);
 [.10,.19,.28,.37].forEach(function(v,i){var u=v*co/.42,p=R.at(u),r=p[2]*.98;neon(K,[p[0]-p[4]*r,p[1]+p[3]*r,.5,p[0]+p[3]*3,p[1]+p[4]*3,1.6,p[0]+p[4]*r,p[1]-p[3]*r,.5],cs[1],fa,{d:i})});
 capa(.58,H0*.55,co+.10,function(u,w,v){return m8(cs[0],4)},2.4);capa(.26,H0*.32,co+.22,function(){return m8(cs[0],5)},4.1);return R}
/* ojo encendido: enorme, con pupila de rendija y dos brillos de ternura */
function ojoN(K,F,u,v,w,h,la,e){if(e.ojo||(e.ab!=null&&e.ab<.2)){var g=e.ojo,p=g==="aprieta"?F.l([u+la*w*.9,v-7,u-la*w*.7,v,u+la*w*.9,v+7]):g==="feliz"?cur(F.l([u-w,v+5,u-w*.55,v-2.6,u,v-5,u+w*.55,v-2.6,u+w,v+5]),0,8):cur(F.l([u-w,v-1,u-w*.55,v+4,u,v+5.6,u+w*.55,v+4,u+w,v-1]),0,8),q=[];for(var i=0;i<p.length;i+=2)q.push(p[i],p[i+1],i&&i<p.length-2?2.7*F.k:1.2*F.k);var R=cinta(q,4),R2=cinta(q.map(function(z,i){return i%3===2?z+1.7:z}),4);K.pinta(mask(R2.p),m8("i",3),{sep:0});K.pinta(mask(R.p),function(x,y){return m8("y",ab(R.uv(x,y)[1])<.5?5:3)},{sep:0});return}
 var ab1=e.ab==null?1:e.ab,mi=e.mira||[0,0],k=F.k,con=[u-la*w*1.02,v+4.5, u-la*w*.62,v-h*.42*ab1, u+la*w*.1,v-h*.98*ab1, u+la*w*.72,v-h*1.0*ab1, u+la*w*1.16,v-h*.62*ab1, u+la*w*.96,v+h*.42, u+la*w*.3,v+h*.86, u-la*w*.5,v+h*.72];
 function es(p,q){return p.map(function(c,i){return i%2?v+(c-v)*q:u+(c-u)*q})}
 K.pinta(mask(cur(F.l(es(con,1.2)),1,6)),m8("i",3),{sep:0});K.pinta(mask(cur(F.l(es(con,1.08)),1,6)),m8("m",3),{sep:0});
 var c=F(u+mi[0]*2.5,v+mi[1]*2),rI=h*k;K.pinta(mask(cur(F.l(con),1,6)),function(x,y){var q=F.inv(x,y),dx=x-c[0],dy=y-c[1],d=hy(dx*.95,dy),pw=(e.pup||.36)*rI;if(ab(dx)/pw+Math.pow(ab(dy)/(rI*.96),1.6)<1)return m8("i",3);if(q[1]<v-h*.98*ab1+3.4+ab(q[0]-u)*.05)return m8("y",2);if(d<rI*.50)return m8("y",5);if(d<rI*.92)return m8("y",dy>rI*.25?5:4);return m8("y",3)},{sep:0});
 var b=F(u-3.2+mi[0]*2,v-h*.42);K.pinta(mask(eli(b[0],b[1],2.4*k*.8,2.7*k*.8,0,12)),m8("w",5),{sep:0});var b2=F(u+3.6+mi[0]*2,v+h*.38);K.pinta(mask(eli(b2[0],b2[1],1.3*k*.8,1.3*k*.8,0,8)),m8("w",5),{sep:0})}
function cabezaN(K,F,e){var g=e.giro||0,k=F.k,fa=e.fa||0,O=F(0,0),L=luz(O[0]-3*k,O[1]-4*k,47*k,37*k,-.02),ea=e.ore||[0,0],mz=g*7,b=e.boca==null?.4:e.boca;
 [[-1,"m"],[1,"m"]].forEach(function(s){var d=s[0],i=d<0?0:1,tx=d*33+g*3+ea[i]*8,ty=-55+ab(ea[i])*7,A=[d*36+g*2,-13],B=[d*12+g*3,-28],x=d<0?A:B,y=d<0?B:A;oreja(K,F,x,y,[tx,ty],{m:"e",cv:3.4,d0:d<0?.2:.2,d1:.82,b:d<0?.1:-.2});
  /* corazón de neón de la oreja */var p=F(d*24+g*3,-22),q=F(d*29+g*3+ea[i]*5,-42+ab(ea[i])*4);neon(K,[p[0],p[1],2.6*k,(p[0]+q[0])/2,(p[1]+q[1])/2,1.9*k,q[0],q[1],.4],"m",fa,{d:i})});
 if(e.trasOrejas)e.trasOrejas();
 var P=[-14,-29,0,0, 0,-31,0,0, 16,-29,0,0, 29,-20,3,.6, 39,-6,8,.8, 46,8,12,.8, 41,21,11,.7, 27,30,8,.45, 9,33,5,.2, -9,33,5,-.2, -27,30,8,-.45, -41,21,11,-.7, -46,8,12,-.8, -39,-6,8,-.8, -29,-20,3,-.6],pn=peinaR(F(mz*.6,2)[0],F(mz*.6,2)[1],8*k,10*k,21,0,16*k);
 K.pinta(mask(pelo(F.p(P),11,{L:1.5})),function(x,y){var z=pn(x,y),q=F.inv(z[0],z[1]),u=q[0]-mz*.5,v=q[1],t=q5(L(z[0],z[1]));if((u*u)/(20*20)+(v-18)*(v-18)/(15*15)<1||v>19+ab(u)*.06)return m8("v",mx(1,mn(4,t-(v>26?1:0))));return m8("e",mn(4,t))},{som:1});
 /* rayas de neón: M en la frente, flechas en los cachetes */
 function nn(p,m,d){neon(K,F.c(p),m,fa,{d:d})}
 nn([mz*.4,-30,1.5,mz*.5,-19,1.7,mz*.55,-7,.4],"c",0);[-1,1].forEach(function(s){nn([s*7.5+g*2.5,-30,1.3,s*5.4+mz*.5,-22,1.5,s*6.4+mz*.5,-13,.4],"c",.8);nn([s*17+g*2,-27,1.3,s*13.4+mz*.4,-22,1.5,s*15+mz*.4,-17,.4],"c",1.6);
  nn([s*46+g*2,-1,.4,s*40+g*3,1.4,1.4,s*33+mz*.4,-.4,1.2,s*30+mz*.4,-5,.4],"m",2);nn([s*47+g*2,10,.4,s*40+g*3,11.4,1.5,s*32+mz*.4,8.6,1.3,s*26+mz*.4,4.6,.4],"m",2.6);nn([s*42+g*2,21,.4,s*36+g*3,20.4,1.4,s*29+mz*.4,16.4,1.2,s*25+mz*.4,12,.4],"m",3.2)});
 ojoN(K,F,-18+g*6,-2.4,12.4+g*1.4,12.6,-1,{ab:e.izq,mira:e.mira,pup:e.pup,ojo:e.ojo});ojoN(K,F,17+g*5,-2.4,12.4-g*1.4,12.6,1,{ab:e.der,mira:e.mira,pup:e.pup,ojo:e.ojo});
 /* chapitas encendidas */
 [[-26+g*6,12],[26+g*5,12]].forEach(function(c){for(var i=-1;i<2;i++){var a=F(c[0]+i*3.2,c[1]-1.6),z=F(c[0]+i*3.2-1.4,c[1]+2.2);K.lin([a[0],a[1],z[0],z[1]],"m",4,k>1.2?2:1,{on:1})}});
 if(b<0){[[-1],[1]].forEach(function(c){c=c[0];K.lin(cur(F.l([mz+c*17,13.6, mz+c*12,18, mz+c*5,18.6, mz,15.4]),0,6),'v',0,2,{on:1});K.pinta(mask(F.l([mz+c*9-2.4,17.6,mz+c*9+2.4,17.6,mz+c*8.6,25])),function(x){return m8('w',x>F(mz+c*9,0)[0]+.6?3:5)},{sep:2})})}else{
 /* sonrisota: media luna con colmillos */
 var H=9+b*17,wB=17+b*3,Bo=mask(cur(F.l([mz-wB,13, mz-8,17.4, mz,15.6, mz+8,17.4, mz+wB,13, mz+wB*.86,14+H*.62, mz+wB*.4,15+H, mz-wB*.4,15+H, mz-wB*.86,14+H*.62]),1,5)),q=F(mz,16+H);
 K.pinta(Bo,function(x,y){return m8("m",F.inv(x,y)[1]<16+H*.45?0:1)},{});K.pinta(cruza(mask(eli(q[0],q[1],9*k,H*.52*k,F.a)),Bo),function(x,y){return m8("p",x<q[0]-1?4:3)});
 var Mc=une(mask(F.l([mz-40,12,mz+40,12,mz+40,17.5,mz-40,17.5])),Bo);[[-13.4,3,1.5],[-9.2,10+b*4,2.9],[-4.6,2.6,1.4],[-1.5,2.6,1.4],[1.5,2.6,1.4],[4.6,2.6,1.4],[9.2,10+b*4,2.9],[13.4,3,1.5]].forEach(function(c){var u=mz+c[0],w=c[2];K.pinta(cruza(mask(cur(F.l([u-w,12.6,u+w,12.6,u+w*.5,14+c[1]*.6,u-c[0]*.05,15.4+c[1],u-w*.6,14+c[1]*.6]),1,3)),Mc),function(x,y){return m8("w",x>F(u,0)[0]+.8?3:5)},{sep:w>2?2:0})});
 if(b>.3)[-7,7].forEach(function(c){var u=mz+c;K.pinta(cruza(mask(F.l([u-2.2,16+H,u+2.2,16+H,u,16+H-8])),Bo),function(x){return m8("w",x>F(u,0)[0]+.5?3:5)},{sep:0})});}
 if(e.len){var LL=e.len;K.pinta(mask(cur(F.l([mz-6,15, mz+6,15, mz+7,18+LL*9, mz+4.4,22+LL*13, mz-.4,23+LL*14, mz-5,22+LL*12.6, mz-7,18+LL*8]),1,5)),function(x,y){var q=F.inv(x,y),u=q[0]-mz;return m8('p',ab(u+.2)<.7&&q[1]<19+LL*9?2:u<-1?4:3)})}
 /* hocico chiquito y nariz encendida */
 [[7,1],[-7,-1]].forEach(function(c){var u=mz+c[0],q=F(u,12.6),L=luz(q[0],q[1],10*k,8*k,.2);K.pinta(mask(pelo(F.p([u-9,11,0,0, u-3,6,0,0, u+4,6,0,0, u+9,11,0,0, u+8,16.4,c[1]>0?2:0,.5, u,19,1.5,c[1]*.4, u-8,16.4,c[1]<0?2:0,-.5]),41+c[0])),function(x,y){return m8("v",mx(2,mn(4,q5(L(x,y)))))},{sep:2});[[-2,-1],[2,1],[-1,3]].forEach(function(d){var z=F(u+c[1]*3+d[0]*c[1],12.4+d[1]);K.px(z[0],z[1],"m",3)})});
 var q=F(mz,7);K.pinta(mask(cur(F.l([mz-5.8,3.8, mz,2.8, mz+5.8,3.8, mz+3,8, mz,10, mz-3,8]),1,4)),function(x,y){return m8("m",y<q[1]-1*k&&x<q[0]+2?5:y<q[1]+1?4:3)});var z=F(mz,10),z2=F(mz,15);K.lin([z[0],z[1],z2[0],z2[1]],"v",0,1,{on:1})}
function bigotesN(K,F,mz,fa,op){op=op||{};[[-1,-9,0],[-1,1,1],[-1,10,2],[1,-9,3],[1,1,4],[1,10,5]].forEach(function(b){var o=sin(fa*TAU+b[2])*2,p=cur(F.l([mz+b[0]*13,11+b[1]*.25, mz+b[0]*32,7+b[1]*.7+o*.4, mz+b[0]*50,8+b[1]*1.2+o, mz+b[0]*(60-ab(b[1])*.3),4+b[1]*1.7+o*1.6]),0,8);K.lin(p,"c",4,1,{sinO:1});var n=p.length,q=[p[n-2],p[n-1]];K.px(q[0],q[1],"w",5);K.px(q[0]+1,q[1],"w",5);K.px(q[0],q[1]+1,"w",5);K.px(q[0]+1,q[1]+1,"w",5)})}
/* collar: aro delgado que rodea el cuello en perspectiva; se pinta ANTES de la cabeza para que la barba le caiga encima. ba: vaivén del cascabel */
function collar(K,F,fa,op){op=op||{};var cv=op.v==null?21:op.v,rx=op.rx||39,ry=op.ry||20,p=[],i,n=14;for(i=0;i<=n;i++){var a=-.16+(PI+.32)*i/n;p.push(cos(a)*rx,cv+sin(a)*ry,1.5+1.5*sin(cl((a),0,PI)))}var R=cinta(F.c(p),5);
 K.pinta(mask(R.p),function(x,y){var c=R.uv(x,y),w=c[1],s=c[0]*R.T,o=.5+.5*sin(c[0]*6-(fa||0)*TAU);if(w>.42)return m8("c",1);if((s+60)%13<2.2)return m8("y",4);return m8("c",w<-.25?(o>.5?5:4):3)},{som:1})}
function cascabel(K,F,v,a,fa){var c=F(0,v),G=marco(Math.round(c[0]),Math.round(c[1]),F.a+a,F.k),k=F.k;
 K.pinta(mask(eli(G.x,G.y-1*k,2.6*k,2.6*k,0,14)),m8("y",2),{sep:1});var o=G(0,6);K.pinta(mask(eli(o[0],o[1],6.8*k,6.8*k,0,26)),function(x,y){var q=G.inv(x,y),u=q[0],w=q[1]-6;if(ab(w-.4)<.8)return m8("y",1);if(ab(u)<1.1&&w>2)return m8("i",3);if(hy(u,w-2.8)<1.9)return m8("i",3);var d=-.6*u-.75*w;return m8("y",d>3.4?5:d>.6?4:d>-3.3?3:2)},{som:1})}
/* pata de neón apoyada, con garras y rayas */
function pataN(K,x,y,k,op){op=op||{};var F=marco(x,y,op.a||0,k),L=luz(F.x,F.y-3*k,18*k,15*k,.05+(op.b||0)),pn=peina(.001,1,5*k,5*k,13),fa=op.fa||0;
 if(op.brazo){var R=colaP(op.brazo,5,17);K.pinta(mask(R.f),function(X,Y){var z=pn(X,Y),c=R.uv(z[0],z[1]),P=R.at(c[0]),v=.5*P[4]*c[1]-.72*P[3]*c[1]+(op.b||0);return m8("e",v>.4?4:v>-.35?3:2)},{som:1});[.24,.44,.64].forEach(function(u,i){var p=R.at(u),r=p[2]*.9,s=op.ld||1;neon(K,[p[0]-p[4]*r*s,p[1]+p[3]*r*s,1.9,p[0]-p[4]*r*.3*s+p[3]*3,p[1]+p[3]*r*.3*s+p[4]*3,1.7,p[0]+p[4]*r*.35*s+p[3]*3,p[1]-p[3]*r*.35*s+p[4]*3,.4],i%2?"m":"c",fa,{d:i})})}
 [-11.6,-3.9,3.9,11.6].forEach(function(u,i){garra(K,F,u,7,PI/2-(u*.02),9,2.4,u<0?.12:-.12)});
 K.pinta(mask(pelo(F.p([-14,-8,0,0, -6,-13,0,0, 6,-13,0,0, 14,-8,0,0, 17,0,0,0, 16,6.4,0,0, 11.6,10,0,0, 0,10.6,0,0, -11.6,10,0,0, -16,6.4,0,0, -17,0,0,0]),5)),function(X,Y){var z=pn(X,Y),q=F.inv(z[0],z[1]);return m8(q[1]>-2?"v":"e",mn(4,q5(L(X,Y))))},{som:1});
 [-7.8,0,7.8].forEach(function(u){K.lin(cur(F.l([u*.92,1.6,u*1.06,6,u*1.02,10]),0,4),"v",0,k>1.1?2:1,{on:1})})}
/* guante de patita de Mia */
function guante(K,x,y,a,k,ver){var F=marco(x,y,a,k||1);K.pinta(mask(cur(F.l([-7,-4.4, -4,-5.6, -3,0, -4,5.6, -7,4.4]),1,4)),function(X,Y){return m8("b",Y<y?4:2)});K.pinta(mask(cur(F.l([-4,-6, 2,-7.4, 7,-5.6, 9,0, 7,5.6, 2,7.4, -4,6, -5,0]),1,5)),function(X,Y){var d=(X-x)*.6+(Y-y)*.8;return m8("w",d<1.5?4:d<5?2:1)});
 if(ver){[[7,-4],[8.6,0],[7,4]].forEach(function(q){var c=F(q[0]-1,q[1]);K.pinta(mask(eli(c[0],c[1],1.6,1.6,0,10)),m8("m",3),{sep:0})});var c=F(2,0);K.pinta(mask(eli(c[0],c[1],2.9,3.1,a,14)),function(X,Y){return m8("m",Y<c[1]-.6?4:3)},{sep:0})}
 else{[-2.6,2.6].forEach(function(v){K.lin(F.l([4,v,9,v*1.05]),"w",1,1,{on:1})});var c=F(0,0);K.pinta(mask(eli(c[0],c[1],1.8,1.8,0,10)),m8("m",3),{sep:0})}}
/* listón de neón suelto */
function liston(K,q,m,fa,op){var R=cinta(q,8);K.pinta(mask(R.p),function(x,y){var c=R.uv(x,y),p=R.at(c[0]),v=.4*p[4]*c[1]-.8*p[3]*c[1],o=sin(c[0]*R.T/9-(fa||0)*TAU);return m8(m,v>.25?5:o>.1?4:o>-.6?3:2)},op||{})}
function pecheraQ(Q,x,y){var pc=peinaR(x,y-26,8,8,61,.1),lp=luz(x,y,30,34,.1);Q.pinta(mask(pelo([x-22,y-20,0,0, x,y-26,0,0, x+24,y-20,3,.5, x+25,y,7,.5, x+12,y+18,8,.4, x-4,y+26,7,.1, x-18,y+12,7,-.4, x-25,y-4,5,-.5],19)),function(a,b){var z=pc(a,b);return m8("k",mx(1,q5(lp(z[0],z[1]))))},{som:1})}
/*@F2*/
/* ---- gata de pie: el torso se deforma con def2 y cada pata es cadera + rodilla + pie ---- */
function def2(g){return function(x,y){var h=cl((214-y)/112,0,1.3);return[x-(x-146)*g.sy*.3+g.sh*14*h+g.me*gs((x-194)/40)*h+g.dx,214-(214-y)*(1+g.sy)-g.ar*6*gs((x-144)/50)-g.an*gs((x-190)/40)*cl(h*1.4,0,1)-g.ho*gs((x-96)/40)*cl(h*1.4,0,1)-g.dy]}}
var TORSO2=[78,158,0,0, 84,140,3,.5, 97,121,5,.65, 117,106,4,.65, 144,100,3,.65, 170,107,5,.65, 190,126,7,.65, 203,150,7,.5, 200,176,4,.3, 180,170,4,-.3, 162,150,5,-.5, 136,148,6,-.6, 118,170,6,-.4, 100,190,5,-.4, 82,180,4,-.4],
 MUSLO2=[165,170,0,0, 168,152,3,.5, 181,140,4,.6, 198,144,6,.6, 208,162,7,.6, 207,182,5,.5, 196,196,3,.3, 178,196,0,0, 167,184,0,0],
 RY2=RAYAS2.map(function(q){return cinta(q,6)}),RA2=[[212,158,3,198,157,2.6,184,163,.3],[212,174,3,198,175,2.6,186,181,.3]].map(function(q){return cinta(q,6)}),
 LZ2=luz(134,146,84,58,.12),PN2=peina(.6,1,13,9,71),LA2=luz(186,170,28,34,.18),PA2=peina(.45,1,12,8,47),RC2=[9,11,14,15,12,1],
 HUESO2={dl:{h:[106,166],r:[15.5,11,9.5],an:[3,-9],k:[3.5,2],d:40,b:.1},dt:{h:[190,178],r:[16,9.5,8.5],an:[8,-8],k:[9,1.5],d:29,b:0},tt:{h:[164,150],r:[15,10.5,8.5],an:[3,-10],k:[-3,4],d:57,b:-.5},tl:{h:[92,164],r:[14,10.5,9],an:[3,-9],k:[3,2],d:42,b:-.45}};
/* pata que pisa: la rodilla se dobla sola cuando la cadera baja */
function pisa2(K,D,g,nom,P){var q=HUESO2[nom],h=D(q.h[0],q.h[1]),x=Math.round(P.x+g.dx),y=Math.round(P.y-g.dy),c=cos(P.a||0),s=sin(P.a||0),ax=x+q.an[0]*c-q.an[1]*s,ay=y+q.an[1]*c+q.an[0]*s,d=hy(ax-h[0],ay-h[1]),e=mx(0,q.d-d),kx=(h[0]+ax)/2+q.k[0]+e*.55,ky=(h[1]+ay)/2+q.k[1]-e*.05;pataF(K,x,y,P.k,{a:P.a||0,am:P.am||0,garras:P.ga,b:q.b+(P.b||0),key:"p2"+nom,brazo:[h[0],h[1],q.r[0],kx,ky,q.r[1],ax,ay,q.r[2]]})}
var MAN2=[[164,122,6.5,"c"],[190,160,7,"m"],[134,134,5.5,"y"]];
function gata2(K,g,D,I){function dm(x,y){var q=D(x,y);return[Math.round(q[0]),Math.round(q[1])]}
 pisa2(K,D,g,"tt",g.tt);if(g.tl.m==="F")pisa2(K,D,g,"tl",g.tl);
 K.pinta(mask(piel("torso2",TORSO2,37,{L:1.7},D)),function(x,y){var r=I(x,y),z=PN2(r[0],r[1]),t=mn(4,q5(LZ2(z[0],z[1])));if(z[1]>150+Math.pow((z[0]-146)/22,2)*7&&z[0]>104)return m8("k",mx(1,t));return m8(enRaya(RY2,r[0],r[1],z)?"r":"g",t)},{som:1});
 var mu=(g.dt.x-184)*.32,mv=mn(0,g.dt.y-215)*.35,Dm=function(x,y){var q=D(x,y),v=cl((y-140)/50,0,1);return[q[0]+mu*(.4+.6*v),q[1]+mv*v]},Im=inversa(Dm);
 pisa2(K,D,g,"dt",g.dt);
 K.pinta(mask(piel("muslo2",MUSLO2,8,{L:1.7},Dm)),function(x,y){var r=Im(x,y),z=PA2(r[0],r[1]),t=mn(4,q5(LA2(z[0],z[1])));return m8(enRaya(RA2,r[0],r[1],z)?"r":"g",t)},{som:1});
 pisa2(K,D,g,"dl",g.dl);
 if(g.li)return;MAN2.forEach(function(q,i){var z=i===1?Dm(q[0],q[1]):D(q[0],q[1]);manchon(K,Math.round(z[0]),Math.round(z[1]),q[2],q[3],i*3+2)});var a=dm(146,126),b=dm(122,162),c=Dm(196,182);huella(K,a[0],a[1],.3,1.5,"m");espiral(K,b[0],b[1],6,"c",3);garaCorazon(K,Math.round(c[0]),Math.round(c[1]),1,"y",3)}
/* tramo de una ola entre u0 y u1, con punta en la cola */
function tramo(q,u0,u1,op){var R=cinta(q,10),o=[],n=8;for(var i=0;i<=n;i++){var v=i/n,p=R.at(le(u0,u1,v));o.push(p[0],p[1],p[2]*(op&&op.pu?cl(v*op.pu,.04,1):1))}return o}
var OA2=[62,46,11,38,62,13,28,94,12,30,130,12,90,146,12,170,116,13,222,76,13,244,102,11,246,144,11,236,180,10],OF2=[243,170,9,231,196,12,190,207,11,150,204,8,124,206,1],
 LUNA2=[256,78,1,252,126,7,232,170,12,188,196,16,132,204,18,78,196,19,42,168,16,30,132,13,42,106,9],
 DEA2=[[.10,20,2.6,0],[.20,22,2.4,1],[.30,18,2.2,0],[.74,16,2.4,1],[.82,18,2.6,0],[.9,16,2.2,1]],DEF2=[[.12,18,2.6,1],[.3,20,2.6,0],[.5,20,2.4,1],[.68,18,2,0]],
 DEL2=[[.16,20,2.4,1,.9],[.27,24,2.8,0,1],[.38,24,2.8,1,1],[.50,28,3.2,0,1],[.62,26,3,2,1],[.74,24,3,0,1],[.20,22,2.2,0,.6,-1],[.34,24,2.6,1,.5,-1],[.47,20,2.4,2,.5,-1],[.6,26,2.8,0,.5,-1],[.72,24,2.6,1,.6,-1],[.84,22,2.6,0,.6,-1]];
var P2={g:{dx:0,dy:0,sy:0,sh:0,me:0,an:0,ho:0,ar:0,li:0,he:[76,126,-.1],gi:-.5,iz:.95,de:.95,bo:.45,len:0,ojo:"",mi:[-.4,.1],ore:[0,0],pup:.34,co:[196,156,218,142,230,110,225,74,229,42,245,22],ct:1,
  tl:{m:"P",x:42,y:187,a:-.3,k:.74,ab:1},dl:{x:104,y:215,a:0,k:1.02},tt:{x:149,y:216,a:0,k:.82},dt:{x:184,y:215,a:0,k:.98}},
 m:{ca:[0,3],pe:[-8,-17],F:[-8,-23,-.14],hom:-.1,cur:2,anc:9.4,e:{ojos:"feliz",boca:"rie",giro:-.5,vi:[.5,-.1],ore:[0,.2]},hv:0,hc:0,
  mI:{m:[-27,7],s:-1,a:-2.6,t:"puño",frente:1,l1:15,l2:17},mD:{m:[29,23],s:1,a:.4,t:"puño",frente:1,l1:15,l2:16},
  pi:[{o:[4,0],r:[22,12],p:[25,23],a:-.12,es:1,b:-.3},{o:[-4,0],r:[-23,10],p:[-29,23],a:.1,es:-1}],falda:[-23,8,-1,16,26,10],tr:[19,6,4.4,27,18,5.4,29,32,5.4,35,44,4.2],pt:5,am:-.3},
 b:{on:1,x:1,y:15,a:PI+.42,l0:62,l1:46,dob:-8,ui:28,ud:-29,su:0},o1:OA2,on1:1,o2:OF2,on2:1,lu:[0,0],go:1};
var HA2=[[75,12,7,39,2,5,-4,0,-6,.1,null,["c",.62]],[77,36,8,41,18,5,-2,2,-4,0,[.3,.36],["m",.66]],[59,54,7,31,28,3,-2,2,-2,-.1,null,["y",.7]]],
 HB2=[[90,-22,7,42,-24,6,-2,-4,-6,.1,null,["c",.62]],[100,0,8,46,-4,6,-2,2,-8,0,[.3,.36],["m",.66]],[90,26,7,44,16,4,-2,4,-4,-.1,null,["y",.7]]],
 HC2=[[34,72,7,24,34,5,-4,2,6,.1,null,["c",.66]],[24,80,8,16,38,5,-2,0,6,0,[.3,.36],["m",.7]],[-14,66,6,-13,34,-5,-2,-2,4,-.1,null,["y",.74]]];
function asi2(p){var q=def2(p.g)(147,100);return[q[0],q[1]-26]}
function cab2(E,T){var p=E.PT(T),q=E.PT(T-.7),a=def2(p.g)(100,140),b=def2(q.g)(100,140);return[p.g.he[0]+a[0]-100+cl(b[0]-a[0],-6,6)*.8,p.g.he[1]+a[1]-140+cl(b[1]-a[1],-6,6)*.6,p.g.he[2]+cl((b[0]-a[0])*.012,-.12,.12)]}
function gui2(E,T){var q=esqM(E.PT,T,asi2),p=E.PT(T),h=def2(p.g)(196,156);return[q.F,cab2(E,T),[p.g.co[0]+h[0]-196,p.g.co[1]+h[1]-156],[q.pe[0]+p.b.x+cos(p.b.a)*p.b.l1,q.pe[1]+p.b.y+sin(p.b.a)*p.b.l1]]}
/* pata delantera levantada: brazo y palma hacia la cámara */
function zarpa2(Q,g,D,P){var x=Math.round(P.x+g.dx),y=Math.round(P.y-g.dy),F=marco(x,y,Math.round(P.a/.035)*.035,P.k),w=F(10,16),h=D(98,176),kx=(h[0]+w[0])/2+(P.cx||2),ky=(h[1]+w[1])/2+(P.cy==null?10:P.cy),Lp=felpa([h[0],h[1],13,kx,ky,12,w[0],w[1],10],"z2",3,9);
 Q.pinta(mask(Lp.f),function(x,y){var c=Lp.uv(x,y),v=c[1];return m8(ab((c[0]*3.4+20)%1-.4)<.16&&v>-.3?"r":"g",v>.35?4:v>-.4?3:2)},{som:1});palma(Q,F,{abre:P.ab})}
/* lengua de pintura: sale gorda, se adelgaza y remata en gota */
function chorro(K,x,y,a,L,w,m,cv){if(L<3)return;var c=cos(a),s=sin(a),k=cv||0,S=cinta([x,y,w*1.5,x+c*L*.4-s*k*L*.10,y+s*L*.4+c*k*L*.10,w*.85,x+c*L*.78-s*k*L*.34,y+s*L*.78+c*k*L*.34,w*.55,x+c*L-s*k*L*.56,y+s*L+c*k*L*.56,w*.95],6);K.pinta(mask(S.p),function(X,Y){var q=S.uv(X,Y),p=S.at(q[0]),v=.42*p[4]*q[1]-.85*p[3]*q[1];return m8(m,v>.3&&q[0]>.12?5:v>-.15?3:2)},{})}
/* corona de salpicadura: tres murallas de pintura con picos que se abren hacia los lados */
function corona(K,cx,w,h,v,op){op=op||{};if(h<5)return;[["m",1,6,0],["c",.74,5,.5],["y",.46,6,.2]].forEach(function(l,j){var n=l[2],p=[cx-w*(1.02-.07*j),222],i;for(i=0;i<n;i++){var a=(i+.5+(l[3]-.25)*.5)/n,u=a*2-1,x=cx+u*w*(.94-.08*j),H=h*l[1]*(.55+.5*hs(i,j*7+3))*(1-.42*u*u),le1=u*H*(.36+.10*v),d=w/n*.5;p.push(x-d*1.0,224-H*.20,x-d*.42+le1*.30,224-H*.55,x-d*.20+le1*.78,224-H*.90,x+le1,224-H*1.02,x+d*.22+le1*.70,224-H*.84,x+d*.40+le1*.30,224-H*.5);}
  p.push(cx+w*(1.02-.07*j),222);K.pinta(mask(cur(p,1,4)),function(x,y){var u=(x-cx)/w,hh=(226-y)/(h*l[1]),z=sin(x*.42+j*2+v)*.5+sin(x*.17-v+j)*.5;return m8(l[0],hh<.10?2:z>.55&&hh<.8?5:z>-.2?3:z>-.75?4:2)},{});
  for(i=0;i<n;i++){var a=(i+.5+(l[3]-.25)*.5)/n,u=a*2-1,x=cx+u*w*(.94-.08*j),H=h*l[1]*(.55+.5*hs(i,j*7+3))*(1-.42*u*u),q=[x+u*H*(.5+.16*v),224-H*(1.18+.10*v),mx(1.2,3.2-v*.5),l[0]];if(q[0]>5&&q[0]<258)gotas(K,[q])}})}
/* charco de tres colores que se revuelven */
function charco(K,cx,cy,rx,ry,fa){if(rx<6)return;var p=[],n=26,i;for(i=0;i<n;i++){var a=i/n*TAU,q=1+.07*sin(a*3+fa*TAU)+.05*sin(a*5-fa*TAU*2+1);p.push(cx+cos(a)*rx*q,cy+sin(a)*ry*q)}K.pinta(mask(cur(p,1,4)),function(x,y){var u=(x-cx)/rx,v=(y-cy)/ry,w=v+.34*sin(u*5+fa*TAU)+.18*sin(u*11-fa*TAU+1),d=u*u+v*v,m=w<-.25?"y":w<.32?"c":"m";if(d>.86)return m8(m,2);return m8(m,ab(w+.25)<.07||ab(w-.32)<.06?2:v<-.35&&ab(w+.62)<.14?5:u+v<-.2?4:3)},{})}
/* estallido: masa de pintura con lenguas; hu: hueco que se abre en el centro */
function estallido(K,cx,cy,R,ro,op){op=op||{};if(R<6)return;["m","c","y"].forEach(function(m,j){var p=[],n=(op.n||11)-j*2,q=R*[1,.76,.48][j],i,d=TAU/n;
  /* cada lóbulo: valle, cuello angosto y gota redonda en la punta; largos y separaciones disparejos */
  for(i=0;i<n;i++){var a=(i+.5*hs(i,17+j))*d+ro+j*.4,h=.74+.42*hs(i,7+j*3),w=d*(.20+.10*hs(i,5+j));function P(an,rr){p.push(cx+cos(an)*q*rr*1.12,cy+sin(an)*q*rr*.92+(rr>.8?mx(0,rr-.8)*q*.10:0))}
   P(a-d*.46,.52);P(a-w*.95,.62+h*.06);P(a-w*.62,h*.86);P(a-w*.74,h*.98);P(a,h*1.12);P(a+w*.74,h*.98);P(a+w*.62,h*.86);P(a+w*.95,.62+h*.06)}
  K.pinta(mask(cur(p,1,3)),function(x,y){var dx=x-cx,dy=y-cy,r=hy(dx/1.12,dy/.92)/q,an=Math.atan2(dy,dx),l=-(dx*.5+dy*.8)/(r*q+1),z=sin(an*n*.5+r*9-ro*4+j*2);if(r>.60)return m8(m,l>.35?(z>.1?5:4):l>-.35?(z>.7?4:3):2);return m8(m,z>.72&&l>-.2?5:z>.2?4:z>-.75?3:2)},{})});
 for(var i=0;i<14;i++){var a=i/14*TAU+ro*1.7,d=R*(1.18+.3*hs(i,3));gotas(K,[[cl(cx+cos(a)*d*1.1,5,258),cl(cy+sin(a)*d*.9,6,223),1.6+2.6*hs(i,9),["m","c","y"][i%3]]])}}
/* pintura que escurre sobre una cabeza: L=[[u, largo],...] en coordenadas de F */
function chorreada(K,F,L,w,y0,yb,m,k){if(k<.04)return;var p=[],i,n=L.length;p.push(-w,yb);for(i=0;i<n;i++){var u=L[i][0],d=yb+L[i][1]*k,a=L[i][2]||3.4;p.push(u-a,yb+1,u-a*.8,d-3,u,d+1,u+a*.8,d-3,u+a,yb+1);if(i<n-1)p.push((u+L[i+1][0])/2,yb-2.4)}p.push(w,yb,w*.78,y0*.72+yb*.28,w*.4,y0,0,y0-1.4,-w*.4,y0,-w*.78,y0*.72+yb*.28);K.pinta(mask(cur(F.l(p),1,4)),function(x,y){var q=F.inv(x,y),l=-(q[0]*.5+(q[1]-yb)*.8)/w;return m8(m,q[1]>yb+1?(((q[0]+80)%6)<1.6?5:3):l>.55?5:l>.18?4:l>-.35?3:2)},{})}
/* figura de gatito para dibujar en el aire */
function fGato(cx,cy,r){var p=[0,1, -.55,.92, -.95,.45, -.98,-.1, -1.0,-.98, -.5,-.62, 0,-.68, .5,-.62, 1.0,-.98, .98,-.1, .95,.45, .55,.92, 0,1],o=[],i,j;for(i=0;i<p.length-2;i+=2)for(j=0;j<3;j++)o.push(cx+r*le(p[i],p[i+2],j/3),cy+r*le(p[i+1],p[i+3],j/3));o.push(cx,cy+r);return o}
function dib2(Z,E,p,T,s,f,t){if(E.pre&&E.pre(Z,t))return;var g=p.g,m=p.m,B=p.b,u=t/E.n,fa=E.fa?t/E.fa:u,O=new Capa(),Tl=new Capa(),K=new Capa(),Q=new Capa(),V=new Capa(),Bc=new Capa(),D=def2(g),I=inversa(D),M,i,an=D(196,156),co=g.co.slice(),q=[],anc={a:[g.dx,-g.dy]};
 for(i=0;i<6;i++){var w=mx(0,1-i*.22),b=blan(s[2],i/5,22);q.push(cl(co[i*2]+(an[0]-196-g.dx)*w+(i>1?b[0]*(i-1)/4:0)+g.dx,10,i===5?252:243),mx(i===5?4:18,co[i*2+1]+(an[1]-156+g.dy)*w+(i>1?b[1]*(i-1)/4*.8:0)-g.dy),RC2[i])}
 var J=armaM(p,E,T,asi2,s[0],{HC:HA2,HV:HB2,HL:HC2,ropa:2,nt:5});J.fExtra=mandil;J.cu=null;
 /* la brocha manda: las manos van donde está el palo */
 var bF=marco(J.pe[0]+B.x,J.pe[1]+B.y,Math.round(B.a/.035)*.035,1),bt=blan(s[3],.5,16),dob=B.dob+(-sin(B.a)*-1*bt[0]*-1+cos(B.a)*bt[1])*.7;
 if(B.on===1){if(B.ui!=null&&J.mI){J.mI.m=bF(B.ui,0);J.mI.a=B.a}if(B.ud!=null&&J.mD){J.mD.m=bF(B.ud,0);J.mD.a=B.a-(cos(B.a-.42)<-.5&&B.ud<-15?PI:0)}}
 if(E.mano)E.mano(J,p,t,f);
 if(E.atras)E.atras(O,p,t,f,bF);if(B.on===2)brocha(O,bF,B.l0,B.l1,{dob:dob});
 if(p.on1){var o=p.o1.slice(),tp=bF(B.l1+40,dob*.8);
  if(B.on===1&&!E.sueltaO&&!p.so){var ex=tp[0]-p.o1[0],ey=tp[1]-p.o1[1];for(i=0;i<4;i++){var w=[1,.6,.28,.08][i];o[i*3]=p.o1[i*3]+ex*w;o[i*3+1]=p.o1[i*3+1]+ey*w}}
  for(i=1;i<9;i++){o[i*3]+=1.6*sin(fa*TAU-i*1.1);o[i*3+1]+=1.6*cos(fa*TAU-i*1.3)}
  ola(O,o,{fa:fa,l:-1,de:p.on1>1?[]:DEA2,dr:p.on1>1?[]:[[.06,16,2.2,1],[.86,14,2]]})}
 if(p.go===1)gotas(O,[[8,48+3*sin(fa*TAU),3,"m"],[16,38+3*sin(fa*TAU+1.5),2,"c"],[242,48+3*sin(fa*TAU+3),3,"c"],[8,152+3*sin(fa*TAU+4),2.2,"c"]]);Z.capa(O);
 var R=felpa(q,"cola2",7,3,{paso:12});pintaCola(Tl,R,{an:24,b:.15});Tl.luna(['g','r']).contra([['c',3],['m',4]],{solo:['g','r'],ho:.45});Z.capa(Tl);
 if(m.pr==="mic")J.mI.fr2=function(e){micro(e,J.mI.m[0]+cos(m.pa)*4,J.mI.m[1]+sin(m.pa)*4-1,m.pa)};
 if(p.ch&&p.ch[2]>100){var Hc=new Capa();charco(Hc,p.ch[0],p.ch[1],p.ch[2],p.ch[3],fa);Z.capa(Hc)}
 if(m.no)M={poner:function(){}};else M=mia(Z,J);
 gata2(K,g,D,I);if(E.cuerpo)E.cuerpo(K,p,t,f,D);K.luna(['g','r'],anc).contra([['c',3],['m',4]],{solo:['g','r'],ho:.45,a:anc.a});Z.capa(K);M.poner();
 var h=cab2(E,T),F=red(0,h[0],h[1],h[2],1.06),oh=blan(s[1],.33,10),pb=D(92,168);
 pecheraQ(Q,Math.round(pb[0]+(F.x-g.dx-76)*.45+(g.px||0)),Math.round(mn(192,pb[1]+(F.y+g.dy-126)*.35+(g.py||0))));
 if(g.tl.m==="P"&&!g.tl.fr)zarpa2(Q,g,D,g.tl);
 cabeza(Q,F,{izq:g.iz,der:g.de,giro:g.gi,boca:g.bo,len:g.len,mira:g.mi,pup:g.pup,ojo:g.ojo,ceno:g.ceno,ore:[cl(g.ore[0]+oh[0]*.05+oh[1]*.05,-1.2,1.2),cl(g.ore[1]+oh[0]*.05-oh[1]*.05,-1.2,1.2)]});if(!g.li){var mq=F(28,-10);manchon(Q,Math.round(mq[0]),Math.round(mq[1]),5,"m",4)}bigotes(Q,F,g.gi*7,T/E.n*(E.bg||1));if(E.cara)E.cara(Q,F,p,t,f);Z.capa(Q);
 if(E.sobreM&&!m.no){var Sm=new Capa();E.sobreM(Sm,J,p,t,f);Z.capa(Sm)}
 if(g.tl.m==="P"&&g.tl.fr){var ZQ=new Capa();zarpa2(ZQ,g,D,g.tl);Z.capa(ZQ)}
 if(E.delante)E.delante(V,p,t,f,bF,F);
 if(p.lu[1]>p.lu[0]+.03){var lt=tramo(LUNA2,p.lu[0],p.lu[1],{pu:p.lu[0]>.02?2.4:9}),k=p.lu[1]-p.lu[0];ola(V,lt,{fa:fa,l:-1,es:9,de:DEL2.map(function(d){return[d[0],d[1]*cl(k*1.2,.3,1),d[2],d[3],d[4],d[5]]}),la:[.14,.9]})}
 function pon(){if(B.on===1){brocha(Bc,bF,B.l0,B.l1,{dob:dob,su:B.su});if(E.brocha)E.brocha(Bc,p,t,f,bF);Z.capa(Bc)}}
 if(p.on2&&!p.lu[1]){pon();ola(V,p.o2,{fa:fa,l:1,de:DEF2,dr:[]});gotas(V,[[112,202+2*sin(fa*TAU),3,"c"],[104,208+2*sin(fa*TAU+2),2,"m"]]);if(E.encima)E.encima(V,p,t,f,bF,F);Z.capa(V)}else{if(E.encima)E.encima(V,p,t,f,bF,F);Z.capa(V);pon()}}
var CARGA2={g:{sy:-.04,ho:-13,an:7,sh:.16,he:[84,140,-.06],gi:-.45,iz:1,de:1,bo:.12,pup:.8,mi:[-.6,.2],ore:[-.3,.3],tl:{m:"P",x:42,y:195,a:-.2,k:.78,ab:1.25}},
 m:{ca:[4,3],pe:[3,-17],F:[-3,-24,.14],hom:.25,cur:-2,hv:.15,e:{ojos:"aprieta",boca:"rie",giro:-.5,vi:[.1,0]},falda:[-23,8,3,17,28,9]},b:{x:8,y:14,a:-.28,l0:44,l1:34,dob:4,ui:-16,ud:12},on1:0,on2:0};
var GOLPE2={g:{ar:-.6,sh:-.1,he:[84,128,-.16],gi:-.4,iz:0,de:.9,bo:.8,mi:[-.6,.2],ore:[-.4,.6],tl:{m:"F",x:62,y:212,a:0,k:.9}},
 m:{ca:[5,2],pe:[-14,-14],F:[-16,-24,-.28],hom:.2,cur:3,hv:1,e:{ojos:"feliz",boca:"grita",giro:-.7,vi:[.6,-.3],ore:[.4,.7]},mI:{s:1},mD:{s:1},
  pi:[{o:[4,0],r:[24,10],p:[32,22],a:-.4,es:1,b:-.3},{o:[-4,0],r:[-26,6],p:[-30,21],a:.15,es:-1}],falda:[-22,6,8,18,38,6],tr:[20,8,4.4,38,10,5.4,54,18,5.2,68,24,4],pt:8,am:-1.2},
 b:{x:-24,y:17,a:PI-.36,l0:44,l1:40,dob:9,ui:9,ud:-7},on1:0,on2:0,lu:[0,1],go:0};
var ES2={
 idle:{n:12,c:9,loop:1,k:[[0,{}]],fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,b=.5-.5*cos(w),b2=.5-.5*cos(w-.9);
  g.sy=-.012+.024*b;g.ho=2.4*b2;g.he[1]+=1-2.6*b2;g.he[2]+=.05*sin(w-1);
  g.iz=g.de=[.95,.95,.95,.95,.95,.5,0,0,.4,.95,1,.95][fl(t)];g.mi=t<5?[-.4,.1]:t>8?[.6,-.5]:[0,0];g.bo=.45+.1*sin(w);g.ore[1]=[0,0,.9,-.5,.4,-.1,0,0,0,0,0,0][fl(t)];g.ore[0]=[0,0,0,0,0,0,0,0,0,.6,-.3,.1][fl(t)];
  /* saluda amasando el aire */g.tl.ab=1+.28*sin(w*2);g.tl.y+=3*sin(w*2-.6);g.tl.x+=2*sin(w*2+.8);g.tl.a+=.10*sin(w*2-.2);
  for(var i=1;i<6;i++){var k=i/5;g.co[i*2]+=sin(w-i*.95)*8*k-3*k;g.co[i*2+1]+=cos(w-i*.95)*3.4*k*k+2*k}
  m.pe[1]+=1.2-1.2*b2;m.F[2]+=.1*sin(w-.5);m.F[0]+=1.6*sin(w-.8);m.F[1]+=.8;p.b.a+=.07*sin(w-.2);p.b.y+=1.5*sin(w*2);m.hw=1;m.ff=.1*sin(w)}},
 tele:{n:8,c:14,lo:[4,8],fa:4,k:[[-1,{}],[1.6,{g:{ho:5,he:[78,118,.02],pup:.55},m:{pe:[-2,-16],F:[-6,-23,.0]},b:{x:0,y:18,a:PI*.62,l0:40,l1:10,dob:0,ui:10,ud:-10},on1:0,on2:0}],[3.6,CARGA2],[8,CARGA2]],
  fn:function(p,t){var g=p.g,k=cl((t-2.6)/1.2,0,1),w=(t%4)/4*TAU;g.me=9*k*sin(w);g.an+=2*k*cos(w*2);g.he[0]+=k*sin(w*2);g.tl.y-=k*5*mx(0,sin(w));g.tl.ab=1.1+.2*k*sin(w*2);for(var i=1;i<6;i++){var q=i/5;g.co[i*2]+=sin(w-i*.8)*9*q*k-6*k*q}p.b.a+=k*.05*(fl(t)%2?1:-1);p.b.y+=k*(fl(t)%2);p.b.su=k;p.go=k<.5?1:0},
  encima:function(V,p,t,f,bF){if(t<2.6)return;var c=bF(p.b.l1+30,0),i,v,a;/* la pintura se junta en la brocha */for(i=0;i<8;i++){v=1-((t/4+i*.37)%1);a=i*2.4+t*.25;gotas(V,[[cl(c[0]+cos(a)*(10+36*v),6,258),mx(5,c[1]+sin(a)*(8+34*v)),1.4+2*(1-v)+.4,["m","c","y"][i%3]]])}onda(V,c[0],c[1],10+18*(1-(t%4)/4),10+18*(1-(t%4)/4),2.6,(fl(t)%2)?"c":"m",4,.45)}},
 ata:{n:12,c:14,fa:6,k:[[-1,{}],[.6,{g:{ho:4,he:[80,122,0],pup:.6},m:{pe:[-3,-17],F:[-7,-23,0]},b:{x:0,y:18,a:PI*.8,l0:40,l1:18,dob:-6,ui:10,ud:-10},on1:0,on2:0}],[2,CARGA2],[3,{g:{ar:.2,ho:-8,sh:.0,he:[86,136,-.1],gi:-.4,iz:.6,de:1,bo:.6,ore:[-.5,.5],pup:.6,tl:{m:"F",x:62,y:212,a:0,k:.9}},m:{ca:[6,3],pe:[-2,-16],F:[-8,-24,.0],hom:.3,cur:0,hv:.3,e:{ojos:"aprieta",boca:"grita",giro:-.6,vi:[.5,0]},falda:[-28,8,-4,18,26,12]},b:{x:0,y:18,a:.75,l0:36,l1:40,dob:-16,ui:-6,ud:14},on1:0,on2:0,lu:[0,.30]},"i"],
   [4,{g:{ar:-.4,he:[88,130,-.16],gi:-.4,iz:.2,de:1,bo:.8,ore:[-.5,.6],tl:{m:"F",x:62,y:212,a:0,k:.9}},m:{ca:[6,3],pe:[-10,-15],F:[-14,-24,-.21],hom:.25,cur:2,hv:.6,e:{ojos:"aprieta",boca:"grita",giro:-.7,vi:[1,-.2]},falda:[-30,6,2,19,32,10]},b:{x:-14,y:20,a:1.95,l0:36,l1:44,dob:-18,ui:4,ud:-8},on1:0,on2:0,lu:[0,.72]},"l"],
   [5,GOLPE2,"o"],[6,cop(GOLPE2,{g:{he:[82,130,-.19],ho:-3},b:{a:PI-.24,y:16},lu:[.10,1]}),"o"],[8,{g:{he:[80,129,-.12],bo:.5,iz:.5,ar:-.3},m:{ca:[3,3],pe:[-11,-16],F:[-11,-24,-.2],hv:.6,e:{boca:"rie"},pt:6},b:{x:-10,y:16,a:PI+.1,l0:52,l1:42,dob:2,ui:18,ud:-16},on1:0,on2:0,lu:[.62,1],go:0}],
   [9,{g:{he:[77,128,-.1],bo:.45,iz:.8},m:{hv:.4},b:{x:-4,y:15,a:PI+.28,l0:58,l1:44,dob:-6,ui:24,ud:-24},on1:0,on2:0,lu:[.9,.9],go:0}],[12,{on1:1}]],
  fn:function(p,t){if(t>=9){p.on1=1;var k=cl((t-9)/3,0,1);p.on2=t>=10?1:0;p.lu=[0,0];p.o1=tramoN(OA2,.0,le(.35,1,k),10);p.o2=tramoN(OF2,le(.7,0,k),1,5)}},
  encima:function(V,p,t){if(t>=4.5&&t<10){var k=(t-5)/4,L=[[70,160,3,"m",-2,-9],[126,172,3.4,"c",0,-12],[158,174,2.4,"y",3,-10],[8,78,3.2,"c",-1,-7],[14,90,2,"m",-1,-5],[206,158,3,"m",4,-9],[8,190,2.6,"m",-1,-6],[20,206,2,"c",-1,-3],[96,186,2.6,"y",-3,-10],[184,186,2.6,"c",3,-11]];gotas(V,L.map(function(q){var v=mx(0,t-5);return[cl(q[0]+q[4]*v,4,258),mn(222,q[1]+q[5]*v+2.6*v*v),mx(.8,q[2]*(1-v*.14)),q[3]]}).filter(function(q){return q[2]>1&&q[1]<221}))}}},
 run:{n:12,c:13,loop:1,k:[[0,{g:{he:[70,128,-.08],gi:-.55,mi:[-.5,0],bo:.35,tl:{m:"F",k:.92,a:0},co:[198,154,224,146,240,122,236,92,240,64,254,46]},m:{ca:[0,5],pe:[-9,-17],F:[-9,-23,-.14],hv:.6,e:{vi:[.6,-.2]},tr:[19,7,4.4,33,14,5.4,45,24,5.4,56,32,4.2],pt:7,am:-.8},b:{a:PI+.38,l1:44},
   o1:[62,46,8,84,60,11,104,72,12,128,80,12,152,86,12,176,90,12,200,98,11,222,110,10,240,126,7,254,140,1],on1:1,on2:0}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU;
   function paso(P,ph,x0,A,L,y0){var v=((u+ph)%1+1)%1;if(v<.42){var q=v/.42,e=q*q*(3-2*q);P.x=x0+A-2*A*e;P.y=y0-sin(q*PI)*L;P.a=.45*sin(q*PI)*(q<.5?1:.4)-.0}else{var q=(v-.42)/.58;P.x=x0-A+2*A*q;P.y=y0;P.a=q>.86?.3:0}P.am=v<.42?.6*sin(v/.42*PI):0}
   paso(g.dl,0,104,21,17,215);paso(g.tl,.5,86,20,16,213);paso(g.dt,.54,186,19,13,215);paso(g.tt,.04,150,18,12,213);
   g.px=7;g.py=-7;g.dy=2+2.6*sin(w*2-.9);g.dl.y+=g.dy;g.tl.y+=g.dy;g.dt.y+=g.dy;g.tt.y+=g.dy;g.ho=4.5*sin(w*2+.3);g.an=4.5*sin(w*2+PI-.4);g.ar=.6*sin(w*2+1);g.he[1]+=1-2.4*sin(w*2-.3);g.he[2]+=.05*sin(w+.5);
   for(var i=1;i<6;i++){var k=i/5;g.co[i*2]+=sin(w*2-i*.9)*5*k-4*k;g.co[i*2+1]+=cos(w*2-i*.9)*4*k+3*k}
   m.pe[1]+=1.4*sin(w*2+.6);m.F[2]+=.07*sin(w*2-.6);p.b.a+=.05*sin(w*2);for(var i=2;i<10;i++){var k=i/9;p.o1[i*3+1]+=sin(w*2-i*1.05)*10*k;p.o1[i*3]+=0}}}
};
/* ---- fase 2, segunda tanda ---- */
var BASTA={on1:0,on2:0},ARR=[["m",0],["c",0]];
function anillo2(cx,cy,rx,ry,r,a0,a1,t){var o=[],n=9;for(var i=0;i<=n;i++){var a=le(a0,a1,i/n);o.push(cx+cos(a)*rx,cy+sin(a)*ry,r*(i===0||i===n?.35:1)*(1+.3*sin(a*2-t*TAU)))}return o}
Object.assign(ES2,{
 atb:{n:12,c:14,fa:6,k:[[-1,{b:{a:PI+.42-TAU}}],[.8,{g:{ho:12,sh:.12,he:[82,122,.05],iz:1,de:1,pup:.5,tl:{y:166}},m:{ca:[3,7],pe:[-2,-15],F:[-4,-22,.0]},b:{a:-1.75,x:-2,y:12,l0:44,l1:5,dob:0,ui:4,ud:-16},on1:0,on2:0}],[2,{g:{ho:36,sh:.42,sy:.05,an:-6,he:[92,120,.21],gi:-.3,iz:1,de:1,bo:.7,pup:.6,mi:[-.6,.6],ore:[.3,-.3],tl:{m:"P",x:50,y:128,a:-.05,k:.8,ab:1.25,cy:8},dl:{x:92,y:176,a:.35,k:1.02,am:.8}},m:{ca:[8,9],pe:[4,-15],F:[-1,-22,.14],hom:.2,cur:-2,hv:.1,e:{ojos:"aprieta",boca:"grita",vi:[0,.3]}},b:{a:-.42,x:4,y:12,l0:44,l1:32,dob:6,ui:-14,ud:12},on1:0,on2:0}],
   [3,{g:{ho:22,sh:.1,sy:.04,he:[80,120,.0],gi:-.4,iz:.9,de:.9,bo:.9,ore:[-.6,.6],tl:{m:"P",x:44,y:156,a:-.1,k:.9,ab:1.3,cy:8},dl:{x:84,y:196,a:.2,k:1.04,am:1}},m:{ca:[4,7],pe:[-4,-16],F:[-5,-23,.0],hv:.5,e:{ojos:"aprieta",boca:"grita",vi:[.4,-.3]}},b:{a:-1.85,x:-4,y:8,l0:46,l1:6,dob:16,ui:4,ud:-14},on1:0,on2:0},"i"],
   [4,{g:{ho:-10,sh:-.3,sy:-.07,he:[68,148,-.16],gi:-.5,iz:.3,de:.3,bo:.6,ore:[.7,-.7],tl:{m:"F",x:50,y:212,a:0,k:1.1,am:.7},dl:{x:98,y:213,a:0,k:1.14,am:.7}},m:{ca:[-3,5],pe:[-11,-14],F:[-10,-22,-.28],hv:.8,e:{ojos:"aprieta",boca:"grita",vi:[.4,-.6]}},b:{a:-PI-.05,x:-8,y:14,l0:50,l1:42,dob:14},on1:0,on2:0},"l"],
   [5.6,{g:{ho:-13,sh:-.3,sy:-.10,he:[68,151,-.16],gi:-.5,iz:.2,de:.2,ojo:"feliz",bo:.4,ore:[.5,-.5],tl:{m:"F",x:50,y:212,a:0,k:1.1,am:.7},dl:{x:98,y:213,a:0,k:1.14,am:.7}},m:{ca:[-3,6],pe:[-11,-13],F:[-10,-22,-.21],hv:.6,e:{ojos:"feliz",boca:"grita",vi:[.2,-.4]}},b:{a:-PI+.02,x:-8,y:14,l0:50,l1:42,dob:-4},on1:0,on2:0},"o"],
   [7.5,{g:{ho:-6,sy:-.03,he:[72,138,-.12],iz:.6,de:.6,bo:.3,tl:{m:"F",x:52,y:213,a:0,k:1},dl:{x:100,y:216,k:1.06}},m:{ca:[0,4],pe:[-9,-16],F:[-8,-23,-.14],hv:.3},b:{a:-PI+.3,x:-2,l0:56,l1:44},on1:0,on2:0}],[9.4,{g:{he:[76,124,-.1],tl:{m:"P",y:184}},b:{a:-PI+.5},on1:0,on2:0}],[12,{on1:1,b:{a:PI+.42-TAU}}]],
  fn:function(p,t){if(t>=9){var k=cl((t-9)/3,0,1);p.on1=1;p.on2=t>=10?1:0;p.o1=tramoN(OA2,.0,le(.35,1,k),10);p.o2=tramoN(OF2,le(.7,0,k),1,5)}},
  encima:function(V,p,t){if(t<3||t>=9)return;var v=t-4,i;if(t<4){estela(V,150,96,112,14,-1.2,-2.7,"m",3,{ry:.8});estela(V,150,96,110,8,-1.3,-2.68,"w",4,{ry:.8});return}
   var h=[64,96,92,62,28][fl(v)]||0;corona(V,76,[62,72,78,82,84][fl(v)],h,v);
   for(i=0;i<9;i++){var a=-PI*(i+.6)/9.4,u=v+.4;gotas(V,[[cl(76+cos(a)*(34+u*24),6,250),mn(221,206+sin(a)*(56+u*30)+u*u*6),3.4-u*.4,["c","m","y"][i%3]]].filter(function(q){return q[2]>.9}))}}},
 esp:{n:14,c:12,lo:[3,11],fa:8,k:[[-1,{}],[1.5,{g:{sy:-.08,he:[80,138,-.06],iz:.2,de:.2,bo:.1,ore:[.5,-.5]},m:{ca:[0,8],pe:[-5,-14]},b:{a:PI+.05,l1:36},on1:0,on2:0}],
   [3,{g:{sy:.03,ar:.9,ho:3,he:[78,118,.02],gi:-.4,ojo:"feliz",iz:0,de:0,bo:.9,ore:[-.3,.3],tl:{m:"P",x:40,y:166,a:-.1,k:.8,ab:1.3},co:[196,150,220,132,234,102,224,70,232,42,250,24]},m:{ca:[0,10],pe:[-3,-16],F:[-4,-24,.0],hom:.05,cur:0,hv:.5,hon:4,e:{ojos:"feliz",boca:"canta",giro:-.2,vi:[.1,-.5]}},b:{a:PI+.42,x:-2,y:12,l0:50,l1:40},on1:0,on2:0,go:0}],
   [11,{g:{sy:.03,ar:.9,ho:3,he:[78,118,.02],gi:-.4,ojo:"feliz",iz:0,de:0,bo:.9,ore:[-.3,.3],tl:{m:"P",x:40,y:166,a:-.1,k:.8,ab:1.3},co:[196,150,220,132,234,102,224,70,232,42,250,24]},m:{ca:[0,10],pe:[-3,-16],F:[-4,-24,.0],hom:.05,cur:0,hv:.5,hon:4,e:{ojos:"feliz",boca:"canta",giro:-.2,vi:[.1,-.5]}},b:{a:PI+.42,x:-2,y:12,l0:50,l1:40},on1:0,on2:0,go:0}],[14,{on1:1}]],
  fn:function(p,t){var g=p.g,m=p.m,k=t<2?0:t<3?t-2:t<11?1:cl(12.6-t,0,1),w=(t-3)/8*TAU;p.b.a+=.30*k*sin(w*2);p.b.dob+=k*14*cos(w*2);g.he[2]+=.08*k*sin(w);g.he[0]+=3*k*sin(w);g.tl.y+=6*k*sin(w*2);g.tl.a+=.2*k*sin(w*2+1);m.F[2]+=.14*k*sin(w*2-.4);m.pe[0]+=2*k*sin(w*2);g.me=5*k*sin(w*2);for(var i=1;i<6;i++){var q=i/5;g.co[i*2]+=sin(w*2-i*.8)*8*q*k}if(t>=12){var z=cl((t-12)/2,0,1);p.on1=1;p.on2=t>=13?1:0;p.o1=tramoN(OA2,0,le(.45,1,z),10);p.o2=tramoN(OF2,le(.6,0,z),1,5)}else p.on1=0},
  atras:function(O,p,t){var k=t<2?0:t<3?.6:t<11.2?1:mx(0,1-(t-11.2)*.6);if(k<.1)return;var u=((t-3)/8%1+1)%1;ola(O,anillo2(132,92,118*k,46*k,11*k,PI*.96,PI*2.04,u*2),{fa:u*2,l:-1,de:DEA2,la:[.1,.9]});ola(O,anillo2(132,184,121*k,25*k,10*k,PI*.98,PI*2.02,u*2+.5),{fa:u*2,l:-1,de:[]})},
  delante:function(V,p,t){var k=t<2?0:t<3?.6:t<11.2?1:mx(0,1-(t-11.2)*.6);if(k<.1)return;var u=((t-3)/8%1+1)%1,i;ola(V,anillo2(132,184,121*k,27*k,12*k,-.03*PI,PI*1.03,u*2),{fa:u*2,l:1,de:DEF2.concat([[.84,20,2.4,1],[.2,18,2.2,2]]),la:[.08,.92]});
   if(k===1)for(i=0;i<10;i++){var v=(u*2+i*.1+hs(i,4))%1,x=14+i*26,y=212-v*150;if(i%3===2)corazon(V,cl(x,6,252),y,v<.6?1:0,i%2?"m":"b",v<.6?3:4);else gotas(V,[[cl(x+4*sin(v*7),6,258),y,3.2*(1-v*.7),["m","c","y"][i%3]]])}}},
 dash:{n:8,c:16,loop:1,k:[[0,{g:{he:[62,132,-.12],gi:-.65,iz:.75,de:.8,bo:.6,ore:[.8,-.8],mi:[-.7,0],pup:.42,tl:{m:"F",k:.94},co:[200,150,224,144,240,130,248,112,244,92,254,78]},m:{ca:[-2,8],pe:[-16,-11],F:[-14,-21,-.28],hom:-.2,cur:5,hv:1,hw:2,hon:3,e:{ojos:"feliz",boca:"grita",vi:[.8,-.3],ore:[.6,-.6]},pi:[{o:[4,0],r:[22,8],p:[32,18],a:-.6,es:1,b:-.3},{o:[-4,0],r:[-20,12],p:[-14,24],a:-.3,es:1}],falda:[-20,8,8,16,34,4],tr:[20,8,4.4,38,10,5.4,54,16,5.2,68,20,4],pt:8,am:-1.2},b:{a:PI+.02,x:-10,y:16,l0:50,l1:38,dob:-4,ui:16,ud:-20},on1:1,on2:0,go:0,
   o1:[62,66,6,88,52,9,112,48,10,136,56,10,160,66,10,184,70,10,206,80,9,226,94,8,244,104,7,256,112,1]}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,c=cos(w),s=sin(w);
   function del(P,ph,x0){var a=w+ph;P.x=x0-34*cos(a);P.y=214-17*mx(0,-sin(a));P.a=-sin(a)<0?0:.5*-sin(a);P.k=P.k||1}function tra(P,ph,x0){var a=w+ph;P.x=x0+30*cos(a);P.y=214-15*mx(0,sin(a));P.a=.45*mx(0,sin(a))}
   del(g.dl,0,92);del(g.tl,-.55,78);tra(g.dt,0,180);tra(g.tt,-.5,160);
   g.dy=4+4*cos(w*2);g.px=9;g.py=-8;g.ar=-.9*c;g.ho=7*sin(w+.5);g.an=-7*sin(w+.5);g.sy=-.04+.03*c;g.sh=-.25-.12*c;g.he[0]-=5*c;g.he[1]-=3*s;g.he[2]+=.06*s;
   for(var i=1;i<6;i++){var k=i/5;g.co[i*2]+=sin(w-i*.9)*5*k;g.co[i*2+1]+=cos(w-i*.9)*11*k}m.pe[1]+=1.5*s;m.F[2]+=.07*s;p.b.a+=.05*sin(w+1);for(var i=2;i<10;i++){var k=i/9;p.o1[i*3+1]+=sin(w-i*.9)*12*k}},
  atras:function(O,p,t){var u=t/8,i;/* estela de pintura a ras de piso */ola(O,[96,214,4,130,212+3*sin(u*TAU),9,168,210+4*sin(u*TAU-1),12,206,208+5*sin(u*TAU-2),13,232,204+6*sin(u*TAU-3),10,248,200,2],{fa:u*2,l:-1,de:DEA2.map(function(d){return[d[0],d[1]*1.1,d[2],d[3],.7]})});for(i=0;i<5;i++){var v=(u*2+i*.37)%1;rayo(O,cl(40+v*190,4,210),[24,60,96,150,186][i],36,["w","m","c"][i%3],i%3?3:4,1.2)}},
  encima:function(V,p,t){var u=t/8,i;for(i=0;i<8;i++){var v=(u*2+i*.125)%1;gotas(V,[[cl(110+v*140,6,256),212-sin(v*PI)*(12+14*hs(i,3))+4*(i%2),3.4*(1-v*.6),["m","c","y"][i%3]]])}for(i=0;i<3;i++){v=(u*2+i*.33)%1;rayo(V,30+v*150,[222,206,176][i],30,"w",4,1)}}},
 tired:{n:10,c:7,loop:1,k:[[0,{g:{sy:-.17,ho:-8,he:[74,163,.14],gi:-.4,iz:.3,de:.26,bo:.14,len:1,mi:[0,.6],ore:[1,-1],pup:.3,tl:{m:"F",x:54,y:213,k:.94},dl:{x:112,y:216},co:[198,158,218,158,234,174,240,194,230,210,210,215]},m:{ca:[0,6],pe:[-10,-14],F:[-8,-21,-.35],hom:-.15,cur:4,hc:1,hon:1,e:{ojos:"duerme",boca:"o",giro:-.4,vi:[-.2,.3],ore:[.9,-.9]},tr:[14,12,4.4,18,26,5.4,18,40,5.4,18,52,4.2],pt:1,am:0},b:{a:PI-.36,x:-6,y:17,l0:52,l1:36,dob:10,ui:14,ud:-26},on1:0,on2:0,go:0}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,b=.5-.5*cos(w),b2=.5-.5*cos(w-.8);g.sy+=.055*b;g.ho+=3*b;g.he[1]-=2.6*b2;g.len=.8+.4*b2;g.bo+=.12*b;g.iz=g.de=t>=6&&t<8?0:.28;m.pe[1]-=1.8*b2;m.F[2]+=.07*sin(w-1);m.F[1]+=1.4*sin(w-1.4);p.b.a+=.03*sin(w-.6);g.co[9]+=2*sin(w);g.co[11]-=8*mx(0,sin(w))},
  encima:function(V,p,t,f,bF){var c=bF(p.b.l1+52,8),i;for(i=0;i<2;i++){var v=((t/10*2)+i*.5)%1;if(v<.4)chorro(V,c[0]+i*6-2,c[1]-2,PI/2,6+v*18,1.7,i?"c":"m",0);else gotas(V,[[c[0]+i*6-2,c[1]+4+(v-.4)*(v-.4)*170,2.4,i?"c":"m"]].filter(function(q){return q[1]<222}))}var F2=cab2(ES2.tired,t+20);gotas(V,[[F2[0]-40-3*((t/5)%1),F2[1]-22+14*((t/5)%1),2,"c"]])}},
 hit:{n:4,c:12,k:[[-.4,{}],[.2,{g:{sy:-.10,sh:.6,ho:4,he:[92,138,.22],gi:-.1,ojo:"aprieta",iz:.2,de:.2,bo:.7,ore:[1.1,-1.1],tl:{m:"P",x:52,y:176,a:.2,k:.74,ab:1.4}},m:{ca:[7,5],pe:[4,-14],F:[2,-21,.28],hom:.2,cur:-4,hv:.1,hc:.4,e:{ojos:"aprieta",boca:"grita",vi:[-.8,.4],ore:[1,-1]}},b:{a:PI+.75,x:-2,y:12,l0:50,l1:36,dob:14},on1:0,on2:0}],[1.3,{g:{sy:-.07,sh:.46,he:[90,138,.16],gi:-.1,ojo:"aprieta",iz:.2,de:.2,bo:.5,ore:[.9,-.9],tl:{m:"P",x:50,y:180,a:.1,k:.74,ab:1.3}},m:{ca:[5,5],pe:[2,-15],F:[0,-22,.21],hv:.1,hc:.3,e:{ojos:"aprieta",boca:"grita"}},b:{a:PI+.68,x:-2,y:12,l0:52,l1:38,dob:8},on1:0,on2:0}],[4,{on1:1}]],
  fn:function(p,t){if(t>=2){p.on1=1;p.on2=t>=3?1:0;p.o1=tramoN(OA2,0,t>=3?1:.5,10)}},
  encima:function(V,p,t){if(t<2)[[34,128,6],[20,152,4],[48,104,4]].forEach(function(q,i){chispa(V,q[0]-t*4,q[1]-t*3,q[2]-t*2,i%2?"y":"w");gotas(V,[[q[0]-8-t*7,q[1]+12-t*4,3-t*.6,["m","c","y"][i]]])})}},
 /* le pinta la nariz, la gata hace bizcos, estornuda pintura y Mia se carcajea */
 burla:{n:12,c:10,fa:12,k:[[-1,{}],[1.4,{g:{he:[78,124,-.05],mi:[.6,-.8],pup:.5,bo:.1},m:{ca:[0,5],pe:[-5,-16],F:[-6,-23,-.14],e:{ojos:"feliz",boca:"gato"}},b:{a:PI+.5,l0:54,l1:36},on1:0,on2:0}],[3,{g:{he:[78,128,-.05],mi:[.1,.7],pup:.16,iz:1,de:1,bo:0,ore:[.3,-.3]},m:{ca:[0,5],pe:[-11,-14],F:[-11,-21,-.28],e:{ojos:"feliz",boca:"gato"}},b:{a:PI-.62,x:-3,y:14,l0:50,l1:28,dob:0},on1:0,on2:0},"o"],[4.4,{g:{he:[79,125,-.03],mi:[.15,.8],pup:.12,iz:1,de:1,bo:0,ore:[.5,-.5]},m:{ca:[0,5],pe:[-9,-15],F:[-9,-22,-.21],e:{ojos:"feliz",boca:"rie"}},b:{a:PI-.22,x:-3,y:14,l0:52,l1:36,dob:4},on1:0,on2:0}],[6,{g:{sy:.05,ho:9,sh:.25,he:[90,108,.18],mi:[0,-.6],iz:.24,de:.24,bo:.65,ore:[-.6,.6],tl:{m:"P",x:46,y:172,ab:.5}},m:{ca:[1,8],pe:[-3,-15],F:[-4,-22,.0],e:{ojos:"feliz",boca:"o"}},b:{a:PI+.36,l0:54,l1:40},on1:0,on2:0}],
   [7,{g:{sy:-.09,ho:-12,sh:-.3,he:[84,142,-.22],ojo:"aprieta",iz:.2,de:.2,bo:.9,ore:[1.1,-1.1],tl:{m:"F",x:60,y:212,k:.94}},m:{ca:[-2,5],pe:[-1,-16],F:[1,-22,.21],hv:.5,e:{ojos:"feliz",boca:"grita"}},b:{a:PI+.66,x:0,y:12,l0:48,l1:32,dob:-12},on1:0,on2:0},"i"],[8.2,{g:{sy:-.05,ho:-8,he:[82,142,-.14],ojo:"aprieta",iz:.2,de:.2,bo:.5,ore:[.7,-.7],tl:{m:"F",x:60,y:212,k:.94}},m:{ca:[0,5],pe:[-6,-15],F:[-7,-22,-.14],hv:.3,e:{ojos:"feliz",boca:"grita"}},b:{a:PI+.5,l0:54,l1:40},on1:0,on2:0}],[10,{g:{he:[75,128,-.05],iz:.5,de:.95,bo:.12,len:.5}}],[12,{}]],
  fn:function(p,t){var q=fl(t)%2,k=t>=7&&t<11?1:0;p.m.pe[1]+=k*(q?1.6:-.6);p.m.F[1]+=k*(q?1:-.6);if(t>=8&&t<10)p.g.he[0]+=q?3:-3;p.on1=t<1||t>=9?1:0;p.on2=t<1||t>=10?1:0;if(t>=9)p.o1=tramoN(OA2,0,le(.4,1,cl((t-9)/2.4,0,1)),10);if(t>=10)p.o2=tramoN(OF2,le(.6,0,cl((t-10)/1.6,0,1)),1,5)},
  cara:function(Q,F,p,t){if(t>=3&&t<7){var n=F(-3.5,7);manchon(Q,Math.round(n[0]),Math.round(n[1]),5.5,"m",3)}},
  encima:function(V,p,t,f,bF,F){if(t>=7&&t<10){var v=t-7,n=F(-16,24),i;if(v<2)estallido(V,n[0]-20-v*8,n[1]+2+v*4,v<1?25:33,2.2+v*.3,{n:10});for(i=0;i<11;i++){var a=PI+(i-5)*.19,d=30+v*18+8*hs(i,7);gotas(V,[[cl(n[0]+cos(a)*d,5,258),cl(n[1]+sin(a)*d+v*v*6,6,221),3.6-v*.6,["m","c","y"][i%3]]].filter(function(q){return q[2]>1}))}}if(t>=8)suben(V,[[176,58,40,.2],[92,30,16,.6]],(t-8)/5)}},
 dib:{n:12,c:11,lo:[2,10],fa:8,k:[[-1,{}],[1.6,{g:{he:[82,136,-.04],gi:-.4,pup:.66,iz:1,de:1,bo:.2,ore:[-.3,.3],tl:{m:"P",x:44,y:190,a:-.25,k:.76}},m:{ca:[0,4]},on1:0,on2:0,go:0}],[10,{g:{he:[82,136,-.04],gi:-.4,pup:.66,iz:1,de:1,bo:.2,ore:[-.3,.3],tl:{m:"P",x:44,y:190,a:-.25,k:.76}},m:{ca:[0,4]},on1:0,on2:0,go:0}],[12,{on1:1}]],
  fn:function(p,t){var k=t<2?t/2:t<10?1:cl((12-t)/2,0,1),z=dib2F(t);if(z.p&&t>=2&&t<10){var bx=139+p.b.x,by=63+p.b.y,dx=z.p[0]-bx,dy=z.p[1]-by,d=hy(dx,dy);p.b.a=Math.atan2(dy,dx);if(p.b.a<0)p.b.a+=TAU;p.b.l1=cl(d-59,8,60);p.b.l0=mn(60,150-d);p.b.dob=0;p.b.ui=mn(28,p.b.l1);p.g.mi=[cl((z.p[0]-70)/24,-1,1),cl((z.p[1]-90)/30,-1.2,.2)];p.m.pe[0]+=(z.p[0]-50)*.06;p.m.F[2]+=(z.p[0]-50)*.004}p.g.tl.y-=5*k*sin(t*PI/2);p.g.tl.ab=1.1+.3*sin(t*PI/2)*k;if(t>=10.5){p.on1=1;p.o1=tramoN(OA2,0,t>=11?.7:.4,10)}else p.on1=0},
  atras:function(O,p,t){dib2F(t,O)}},
 can:{n:12,c:10,loop:1,k:[[0,{g:{he:[78,126,-.05],gi:-.35,ojo:"feliz",iz:0,de:0,bo:.3},m:{ca:[0,5],pe:[-3,-17],F:[-3,-24,-.07],hom:0,cur:0,hon:3,e:{ojos:"feliz",boca:"canta",giro:-.4,vi:[.2,0]},mI:{m:[-21,-6],s:-1,a:-.5,t:"puño",l1:14,l2:14},pr:"mic",pa:-.45,mD:{m:[31,-12],s:1,a:-.5,t:"abre"}},b:{on:0},on2:1,so:1,o1:[20,60,2,30,84,9,30,112,12,44,136,12,92,148,12,170,116,13,222,76,13,244,102,11,246,144,11,236,180,10]}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,bt=ab(sin(w));g.sy=.02-.05*(1-bt);g.ho=3*bt;g.he[1]+=4-7*bt;g.he[2]+=.12*sin(w);g.he[0]+=3.5*sin(w);g.bo=.15+.6*mx(0,sin(w*2+.6));g.ore=[.3*sin(w*2),-.3*sin(w*2)];g.me=4*sin(w);g.tl.y+=8*sin(w*2);g.tl.x+=3*sin(w);g.tl.a+=.22*sin(w);g.tl.ab=1.1+.2*sin(w*2);
   for(var i=1;i<6;i++){var k=i/5;g.co[i*2]+=sin(w-i*.5)*13*k-7*k;g.co[i*2+1]+=5*k*cos(w*2-i*.5)}
   m.pe[0]+=3.4*sin(w);m.pe[1]-=1.4*bt-1;m.F[0]+=1.6*sin(w-.5);m.F[2]+=.15*sin(w-.3);m.mD.m[1]+=11*sin(w*2);m.mD.a=-.6+.5*sin(w*2-.6);m.e.boca=["canta","canta","rie","canta","canta","o","canta","grita","rie","canta","o","rie"][fl(t)];m.ff=.16*sin(w);p.b.a+=.05*sin(w)},
  encima:function(V,p,t){for(var i=0;i<5;i++){var v=(t/12+i*.2)%1,x=[20,58,100,196,206][i]+sin(v*TAU+i)*6;if(v<.9)nota(V,x,[100,64,40,60,130][i]-v*[84,52,30,46,70][i],i%2,["m","c","y"][i%3])}}},
 entra:{n:14,c:11,fa:7,k:[[0,{}],[4,{g:{sy:-.16,ho:-10,he:[84,164,-.1],ojo:"aprieta",iz:.2,de:.2,bo:.1,ore:[1,-1],tl:{m:"F",x:60,y:213,k:.94}},m:{ca:[0,8],pe:[-6,-13],F:[-6,-21,-.14],e:{ojos:"aprieta",boca:"rie"}},b:{on:0},on1:0,on2:0,go:0}],
   [6,{g:{sy:.05,ar:1.3,ho:2,an:6,sh:-.2,he:[72,136,-.16],gi:-.5,iz:0,de:0,bo:1,ore:[.7,-.7],tl:{m:"F",x:36,y:211,k:1.06,am:.7},dl:{x:78,y:213,k:1.06,am:.7},co:[196,144,222,128,238,102,234,70,240,42,250,22]},m:{ca:[2,14],pe:[-2,-14],F:[-3,-23,.07],hom:0,cur:0,hv:.2,e:{ojos:"aprieta",boca:"grita",vi:[0,-.4]},mI:{m:[-22,-20],s:-1,a:-2.0,t:"puño"},mD:{m:[24,-18],s:1,a:-1.1,t:"puño"}},b:{on:0},on1:0,on2:0,go:0},"o"],
   [8,{g:{sy:.04,ar:.7,sh:-.1,he:[70,128,-.12],gi:-.5,iz:.2,de:.2,bo:.7,ore:[.3,-.3],tl:{m:"F",x:44,y:212,k:1,am:.6},dl:{x:90,y:216,k:1.03}},m:{ca:[0,9],pe:[-2,-15],F:[-3,-23,.07],hv:.3,e:{ojos:"feliz",boca:"grita",vi:[.2,-.4]}},b:{a:PI+.86,x:0,y:10,l0:22,l1:4,dob:0,ui:8,ud:-12},on1:0,on2:0,go:0}],
   [9.4,{g:{he:[80,122,-.02],iz:1,de:1,pup:.6,bo:.3,mi:[.2,-.9],tl:{m:"P",x:44,y:178,ab:1.3}},m:{ca:[0,5],pe:[-4,-16],F:[-5,-23,.0],hv:.4,e:{ojos:"feliz",boca:"grita"}},b:{a:PI+.10,x:0,y:14,l0:58,l1:44,dob:14},on1:1,on2:0,go:0}],[11,{g:{tl:{ab:1.2,y:184}},b:{a:PI+.50,dob:-14}}],[13,{}]],
  fn:function(p,t){if(t>=9){var z=cl((t-9)/3.2,0,1);p.on1=1;p.o1=tramoN(OA2,0,le(.2,1,z),10);p.on2=t>=11?1:0;p.o2=tramoN(OF2,le(.7,0,cl((t-11)/1.6,0,1)),1,5)}},
  pre:function(Z,t){if(t>=3.5)return false;/* la fase 1 todavía: se encoge, el aro truena de luz */var k=t/3,P=cop(P1,{g:{sy:-.10*k,he:[88-2*k+(fl(t)%2?2:-2)*k,166+8*k,-.07],ojo:t>=1?"aprieta":"",iz:.6,de:.6,pup:.7,bo:.1+.2*k,ore:[.8*k,-.8*k]},m:{pe:[-1,-23+3*k],e:{ojos:t>=1?"aprieta":"feliz",boca:"grita"},mI:{m:[-22,-29],s:-1,a:-1.9,t:"abre"},mD:{m:[22,-28],s:1,a:-1.2,t:"abre",atras:0},pr:""},x:{fl:1,ar:[160,62,[55,57,44,26][fl(t)]],v1:[46,76-k*10,-.1-k*.5,1-k*.75],v2:[238,74-k*10,.12+k*.5,1-k*.75],co:0}});
   var E0={n:14,PT:function(){return P}},z=[0,0],s=[0,1,2,3].map(function(){return[z,z,z]});dib1(Z,E0,P,0,s,0,0);
   var V=new Capa(),i;for(i=0;i<8;i++){var a=i/8*TAU+t*.6,d=le(120,24,mn(1,k*1.05));gotas(V,[[cl(140+cos(a)*d,6,258),cl(110+sin(a)*d*.85,6,222),2+2.4*k,["m","c","y"][i%3]]])}if(t>=1)estallido(V,132,188,[0,16,42,92][fl(t)],t*.3,{n:9});Z.capa(V);return true},
  encima:function(V,p,t){if(t<3.5||t>=9.5)return;var v=t-4;if(v<1)estallido(V,132,132,124,1,{n:12});else corona(V,132,111,[0,176,128,82,44,18][fl(v)],v*.6);for(var i=0;i<12;i++){var a=i/12*TAU+.3,d=70+v*22;gotas(V,[[cl(132+cos(a)*d,6,258),mn(222,130+sin(a)*d*.8+v*v*4),4-v*.6,["m","c","y"][i%3]]].filter(function(q){return q[2]>1&&q[1]<221}))}}},
 ko:{n:12,c:7,k:[[-.5,{}],[.8,{g:{sy:-.10,sh:.55,he:[92,138,.22],gi:-.1,ojo:"aprieta",iz:.2,de:.2,bo:.7,ore:[1,-1],tl:{m:"P",x:50,y:176,a:.2,k:.74,ab:1.4}},m:{ca:[7,5],pe:[4,-14],F:[2,-21,.28],hv:.1,hc:.4,e:{ojos:"aprieta",boca:"grita"}},b:{a:PI+.8,x:0,y:10,l0:50,l1:30,dob:12},on1:0,on2:0,go:0,ch:[132,214,1,1]}],
   [3,{g:{sy:-.04,sh:.1,he:[78,132,-.1],gi:-.4,iz:.9,de:.9,pup:.2,mi:[.3,-1],bo:.2,ore:[.4,-.4],tl:{m:"F",x:62,y:213,k:.92}},m:{ca:[0,5],pe:[-4,-16],F:[-4,-23,.0],hc:.6,e:{ojos:"feliz",boca:"o"},mI:{m:[-20,14],s:-1,a:2,t:"x"},mD:{m:[20,14],s:1,a:1,t:"x"}},b:{on:0},on1:0,on2:0,go:0,ch:[132,214,20,2]}],
   [5,{g:{sy:-.32,ho:-4,he:[76,166,.02],gi:-.4,iz:.0,de:.0,ojo:"aprieta",bo:.3,ore:[1,-1],tl:{m:"F",x:36,y:212,k:1,am:.5},dl:{x:96,y:214,k:1.04,am:.5},dt:{x:204,y:213},tt:{x:156,y:213},co:[198,166,216,174,230,185,234,197,221,205,202,208]},m:{ca:[0,8],pe:[-4,-13],F:[-4,-21,-.0],hc:1,e:{ojos:"aprieta",boca:"triste",ore:[1,-1]},mI:{m:[-22,8],s:-1,a:2.4,t:"abre"},mD:{m:[22,8],s:1,a:.7,t:"abre"},tr:[14,12,4.4,18,26,5.4,18,40,5.4,18,52,4.2],pt:1,am:0},b:{on:0},on1:0,on2:0,go:0,ch:[130,212,116,12]},"i"],
   [8,{g:{sy:-.29,he:[76,164,.05],gi:-.4,iz:.4,de:.4,pup:.3,mi:[.5,-.9],bo:.12,len:.8,ore:[.9,-.9],tl:{m:"F",x:36,y:212,k:1},dl:{x:96,y:214,k:1.04},dt:{x:204,y:213},tt:{x:156,y:213},co:[198,166,216,174,230,185,234,197,221,205,202,208]},m:{ca:[0,8],pe:[-3,-15],F:[-4,-23,-.07],hc:1,e:{ojos:"duerme",boca:"triste",ore:[.8,-.8]},mI:{m:[-26,12],s:-1,a:2.4,t:"x"},mD:{m:[26,12],s:1,a:.7,t:"x"},tr:[14,12,4.4,18,26,5.4,18,40,5.4,18,52,4.2],pt:1,am:0},b:{on:0},on1:0,on2:0,go:0,ch:[130,212,118,12]}],
   [11,{g:{sy:-.29,he:[76,164,.05],gi:-.4,ojo:"feliz",iz:0,de:0,bo:.12,len:.9,ore:[.6,-.6],tl:{m:"F",x:36,y:212,k:1},dl:{x:96,y:214,k:1.04},dt:{x:204,y:213},tt:{x:156,y:213},co:[198,166,216,174,230,185,234,197,221,205,202,208]},m:{ca:[0,8],pe:[-3,-16],F:[-4,-24,.07],hc:1,e:{ojos:"feliz",boca:"grita",ore:[.5,-.5]},mI:{m:[-24,-16],s:-1,a:-2.2,t:"abre"},mD:{m:[24,14],s:1,a:.7,t:"x"},tr:[14,12,4.4,18,26,5.4,18,40,5.4,18,52,4.2],pt:1,am:0},b:{on:0},on1:0,on2:0,go:0,ch:[130,212,118,12]}]],
  fn:function(p,t){if(t>=9.5)p.m.mI.a+=.5*sin(t*2.4)},
  cara:function(Q,F,p,t){if(t>=4.5)chorreada(Q,F,[[-30,10],[-17,24,3],[-3,12],[12,20,3.2],[27,14]],36,-33,-17,"m",cl((t-4)/4,0,1))},
  sobreM:function(K,J,p,t){if(t>=4.5)chorreada(K,J.F,[[-11,9,2.4],[-4,3,2.2],[4,10,2.4],[11,5,2.2]],16,-22,-13,"m",cl((t-4)/4,0,1))},
  encima:function(V,p,t){var v,i;/* la brocha sale volando y regresa hecha lluvia rosa */if(t>=1&&t<4.6){v=t-1;var F=marco(126+v*4,cl(74-sin(cl(v/3.4,0,1)*PI)*22+v*2,52,120),PI+.8+v*2.4,1);if(t<4)brocha(V,F,26,8,{dob:6})}
   if(t>=3.4&&t<5){v=t-3.4;estallido(V,120,24+v*26,[24,40][fl(v)],v,{n:9})}
   if(t>=5&&t<7.6){v=t-5;corona(V,132,111,[52,40,18][fl(v)],v);for(i=0;i<9;i++){var a=-PI*(i+.6)/9.4;gotas(V,[[cl(132+cos(a)*(90+v*16),6,258),mn(221,196+sin(a)*(40+v*10)+v*v*8),3-v*.7,"m"]].filter(function(q){return q[2]>1}))}}}}
});
/* gatito de pintura: contorno con la brocha, ojos y sonrisa, y truena */
function dib2F(t,K){var v=t-2;if(v<0||v>=8)return{};var cx=50,cy=54,r=26,L=fGato(cx,cy,r),n=L.length/2-1,i;if(v<6){var j=Math.min(n,Math.ceil((v+1)/6*n));if(K){trazo(K,L,0,mn(1,(v+1)/6),"c",3.2);chispa(K,L[j*2],L[j*2+1],3,"y")}return{p:[L[j*2],L[j*2+1]]}}
 if(K){if(v<7){K.pinta(mask(fGato(cx,cy-1,r+3)),function(x,y){return m8("c",x+y<cx+cy-22?5:x+y<cx+cy+6?4:3)},{});[[-10],[10]].forEach(function(s){K.lin(cur([cx+s[0]-5,cy+4,cx+s[0],cy-2,cx+s[0]+5,cy+4],0,6),"i",3,2,{on:1})});K.lin(cur([cx-6,cy+10,cx-3,cy+13,cx,cy+10,cx+3,cy+13,cx+6,cy+10],0,5),"m",2,2,{on:1})}else for(i=0;i<11;i++){var a=i/11*TAU;gotas(K,[[cx+cos(a)*34,cy+sin(a)*30,2.6,["c","m","y"][i%3]]])}}return{p:[cx+(v-6)*10,cy+r+4]}}
/* remuestrea una ola a n puntos entre u0 y u1 */
function tramoN(q,u0,u1,n){var R=cinta(q,10),o=[];for(var i=0;i<n;i++){var p=R.at(le(u0,u1,i/(n-1)));o.push(p[0],p[1],p[2]*(i===n-1&&u1<1?.3:i===0&&u0>.02?.2:1))}return o}
var DIB2=pieza(2,ES2,P2,asi2,gui2,dib2);
/*@F2fin*/
/*@F3*/
/* ---- gata de neón agazapada de frente. Valores: torso hondo al fondo, ancas en medio tono con filo de neón, patas y cabeza claras adelante ---- */
function def3(g){return function(x,y){var h=cl((216-y)/110,0,1.3);return[x-(x-128)*g.sy*.35+g.sh*14*h+g.me*h+g.dx,216-(216-y)*(1+g.sy)-g.an*cl(h*1.2,0,1)-g.dy]}}
var TOR3=[60,176,5,-.5, 64,140,5,-.4, 88,116,4,.3, 128,106,0,0, 176,110,5,.6, 204,132,7,.7, 212,166,8,.6, 200,200,4,.4, 170,208,5,.1, 126,210,0,0, 84,208,3,0, 66,200,4,-.4],
 TOR3V=[88,156,6,-.6, 90,138,3,-.4, 104,133,0,0, 134,130,0,0, 164,130,0,0, 184,140,4,.6, 190,158,7,.6, 178,182,8,.5, 160,196,7,.3, 128,200,6,0, 104,190,7,-.4, 90,172,7,-.6],
 AND3=[176,190,0,0, 177,162,3,.4, 188,140,4,.6, 206,133,5,.65, 224,144,7,.65, 232,167,8,.6, 231,192,6,.5, 221,212,3,.3, 192,214,0,0],
 ANI3=[66,190,0,0, 64,166,3,-.4, 52,148,4,-.6, 36,144,5,-.65, 22,156,6,-.65, 16,178,7,-.6, 20,200,5,-.5, 34,212,3,-.3, 58,212,0,0],
 PN3=peinaR(130,120,12,12,5,.2),LP3=luz(140,172,96,60,.10),LD3=luz(202,164,34,46,-.1),LI3=luz(42,172,30,42,-.12),PD3=peina(.55,1,12,10,47),PI3=peina(-.55,1,12,10,49),
 PAL3={g:"e",k:"v",p:"m"},
 CC3=[96,172,10,54,162,12,30,132,12,40,96,14,26,60,11,40,26,5],CM3=[196,160,10,226,142,12,239,108,12,222,74,14,234,44,11,226,20,5],CY3=[206,178,9,232,196,10,246,180,10,241,152,10,250,126,4];
function anca3(K,D,g,lado,fa,mu){var P=lado>0?AND3:ANI3,L=lado>0?LD3:LI3,pn=lado>0?PD3:PI3,Dm=function(x,y){var q=D(x,y),v=cl((214-y)/60,0,1);return[q[0]+mu[0]*(.35+.65*v),q[1]+mu[1]*v]},I=inversa(Dm);
 var pd=lado>0?[217,211,.94]:[30,210,.86],q=[pd[0]+g.dx+mu[0]*.5,pd[1]-g.dy+mu[2]];pataN(K,Math.round(q[0]),Math.round(q[1]),pd[2],{fa:fa,a:-.08*lado,b:lado>0?-.16:-.34});
 K.pinta(mask(piel("anca3"+lado,P,31+lado,{L:1.6},Dm)),function(x,y){var r=I(x,y),z=pn(r[0],r[1]),t=q5(L(z[0],z[1]));return m8("e",cl(lado>0?t:t-1,1,lado>0?3:2))},{som:1});
 (lado>0?[[232,150,"c"],[235,168,"m"],[233,186,"c"]]:[[14,160,"m"],[12,178,"c"],[16,196,"m"]]).forEach(function(c,i){var p=[],s=-lado;[[0,0,1.6],[12,2,1.7],[22,-1,1.4],[31,6,.4]].forEach(function(o){var w=Dm(c[0]+s*o[0],c[1]+o[1]);p.push(w[0],w[1],o[2])});neon(K,p,c[2],fa,{d:i})})}
var P3={g:{dx:0,dy:0,sy:0,sh:0,me:0,an:0,vu:0,he:[120,152,-.07],k:1.42,gi:-.35,iz:1,de:1,bo:.45,len:0,ojo:"",mi:[-.2,.1],ore:[-.05,.1],pup:.4,ai:[0,0,0],ad:[0,0,0],nt:0,
  pi:{m:"F",x:58,y:206,a:.06,k:1.08},pd:{m:"F",x:188,y:208,a:-.05,k:1.26}},
 m:{ca:[0,0],pe:[-2,-20],F:[-3,-25,-.07],hom:-.08,cur:1.6,anc:9.6,e:{ojos:"feliz",boca:"rie",giro:-.3,vi:[.2,-.3],ore:[0,0]},hv:0,
  mI:{m:[-29,11],s:1,a:-2.5,t:null,frente:1,l1:15,l2:17,go:[-6,5],ve:0},mD:{m:[30,6],s:-1,a:-.7,t:null,frente:1,l1:15,l2:16,go:[6,2],ve:0},
  pi:[{o:[4,0],r:[18,6],p:[26,11],a:-.5,es:1,b:-.2},{o:[-4,0],r:[-18,8],p:[-25,14],a:.4,es:-1}],falda:[-26,8,0,16,26,8],tr:[18,9,4.4,29,19,5.4,29,33,5.4,35,45,4.2],pt:4,am:.2},
 cc:CC3,cm:CM3,cy:CY3,fu:1,go:1,cs:0};
var HA3=[[-47,-27,6,-27,-1,-6,2,-2,8,.1,null,["c",.6]],[-40,-6,5,-24,8,-6,2,0,8,-.1,null,["m",.62]],[87,-39,7,41,-7,6,-2,8,6,0,null,["m",.6]],[95,-7,8,47,9,6,-2,4,8,0,[.3,.36],["c",.62]],[77,25,7,41,23,4,-2,4,6,-.1,null,["m",.66]]],
 HB3=[[-52,-26,6,-26,-12,-6,-2,2,6,.1,null,["c",.55]],[-62,0,6,-30,4,-6,0,2,6,0,null,["m",.6]],[54,-30,7,28,-16,6,-2,-2,6,0,null,["m",.6]],[70,-10,7,34,-2,6,-2,-2,6,0,[.3,.36],["c",.62]],[62,14,6,32,12,4,-2,0,4,-.1,null,["m",.66]]],
 HC3=[[-22,60,6,-20,30,-6,2,-2,4,.1,null,["c",.62]],[-30,46,5,-24,24,-6,2,-2,4,-.1,null,["m",.64]],[38,58,7,26,26,5,-2,2,6,0,null,["m",.64]],[28,68,8,20,32,5,-2,2,6,0,[.3,.36],["c",.66]],[14,64,7,12,34,4,-2,2,4,-.1,null,["m",.68]]];
function cab3(E,T){var p=E.PT(T),q=E.PT(T-.7),a=def3(p.g)(120,150),b=def3(q.g)(120,150);return[p.g.he[0]+a[0]-120+cl(b[0]-a[0],-6,6)*.8,p.g.he[1]+a[1]-150+cl(b[1]-a[1],-6,6)*.6,p.g.he[2]+cl((b[0]-a[0])*.012,-.12,.12),p.g.k]}
function asi3(p){var g=p.g,a=def3(g)(120,150),x=g.he[0]+a[0]-120,y=g.he[1]+a[1]-150,c=cos(g.he[2]),s=sin(g.he[2]),u=0,v=-42.4*g.k;return[x+u*c-v*s,y+u*s+v*c]}
function gui3(E,T){var q=esqM(E.PT,T,asi3),p=E.PT(T),h=def3(p.g)(190,160);return[q.F,cab3(E,T),[h[0]+p.g.vu*30,h[1]-p.g.vu*24]]}
function colas3(Z,p,s,u,t,g){var T=new Capa(),D=def3(g);function cola(q,cs,fa,sem,op,cr){if(cr!=null&&cr<.12)return;q=q.slice();if(cr!=null&&cr<1)q=tramoN(q,0,cr,q.length/3).map(function(v,i){return i%3===2?mx(v,2):v});var n=q.length/3,b0=D(q[0],q[1]),dx=b0[0]-q[0],dy=b0[1]-q[1];for(var i=0;i<n;i++){var w=mx(0,1-i*.25),b=blan(s,i/(n-1),24);q[i*3]=cl(q[i*3]+(dx-g.dx)*w+g.dx+(i?b[0]*i/(n-1):0),i===n-1?8:20,i===n-1?254:242);q[i*3+1]=mx(i===n-1?16:26,q[i*3+1]+(dy+g.dy)*w-g.dy+(i?b[1]*i/(n-1)*.8:0))}colaFuego(T,q,cs,fa,sem,Object.assign({h:12*p.fu},op||{}))}
 var cr=p.cr||[1,1,1];cola(p.cc,["c","m"],u,3,{co:p.co||.42},cr[0]);cola(p.cm,["m","c"],u+.3,7,{co:p.co||.42},cr[1]);if(p.cy)cola(p.cy,["y","m"],u+.6,11,{h:9*p.fu},cr[2]);
 T.contra([['c',4],['m',4]],{solo:['e'],ho:.4});if(p.go)gotas(T,[[52,40-5*((u*2)%1),2,"c"],[8,38+3*sin(u*TAU),2.6,"c"],[204,34+3*sin(u*TAU+2),2.4,"m"],[252,52+3*sin(u*TAU+4),2,"m"],[236,128-6*((u*2+.5)%1),2,"y"]]);Z.capa(T)}
/* pata delantera: apoyada (F) o garra hacia la cámara (P) */
function zarpa3(K,g,D,P,lado,fa){var vu=g.vu,h0=lado<0?(P.fr?[54,160]:[68,146]):[192,156],h1=lado<0?[88,144]:[180,140],h=mz(D(h0[0],h0[1]),D(h1[0],h1[1]),vu),x=Math.round(P.x+g.dx),y=Math.round(P.y-g.dy);
 if(P.m==="F"){var c=lado<0?[-7,0]:[14,0],fy=y-8*P.k,fx=x;pataN(K,x,y,P.k,{fa:fa,a:P.a,b:lado<0?.14:.18,brazo:[h[0],h[1],lado<0?17:18,(h[0]+fx)/2+c[0],(h[1]+fy)/2+2,lado<0?15:18,fx,fy,lado<0?13:16],ld:-lado,key:"n3"+lado});return}
 var F=marco(x,y,Math.round(P.a/.035)*.035,P.k),w=F(0,14),q=[h[0],h[1],17,(h[0]+w[0])/2+(P.cx==null?lado*8:P.cx),(h[1]+w[1])/2+(P.cy==null?-6:P.cy),16,w[0],w[1],17],R=felpa(q,"bg3"+lado,5,17),pn=peina(w[0]-h[0],w[1]-h[1],8,7,3);
 K.pinta(mask(R.f),function(x,y){var z=pn(x,y),c=R.uv(z[0],z[1]),P=R.at(c[0]),v=.5*P[4]*c[1]-.72*P[3]*c[1]+.02;return m8("e",v>.42?4:v>-.3?3:2)});[.22,.42,.62].forEach(function(t,i){var p=R.at(t),r=p[2]*.9,s=lado;neon(K,[p[0]-p[4]*r*s,p[1]+p[3]*r*s,1.7,p[0]-p[4]*r*.2*s+p[3]*3,p[1]+p[3]*r*.2*s+p[4]*3,1.7,p[0]+p[4]*r*.5*s+p[3]*2,p[1]-p[3]*r*.5*s+p[4]*2,.4],i%2?"m":"c",fa,{d:i})});
 palma(K,F,{pal:PAL3,abre:P.ab})}
function dib3(Z,E,p,T,s,f,t){if(E.pre&&E.pre(Z,t,E,p,T,s,f))return;var g=p.g,m=p.m,fa=(E.fa?t/E.fa:t/E.n)*(E.np||1),u=E.fa?t/E.fa:t/E.n,K=new Capa(),Q=new Capa(),V=new Capa(),L=new Capa(),L2=new Capa(),D=def3(g),I=inversa(D),M,anc=[g.dx,-g.dy],vu=g.vu;
 if(E.atras){var At=new Capa();E.atras(At,p,t,f);Z.capa(At)}
 if(p.fu>.05&&!p.cf)colas3(Z,p,s[2],u,t,g);
 var J=armaM(p,E,T,asi3,s[0],{HC:HA3,HV:HB3,HL:HC3,ropa:3,nt:5});
 [["mI",-1],["mD",1]].forEach(function(o){var h=J[o[0]],q=m[o[0]];if(!h||h.t)return;var gx=h.m[0]+q.go[0],gy=h.m[1]+q.go[1];h.fr2=function(e){guante(e,gx,gy,q.a,1.05,q.ve);if(q.pr==="mic")micro(e,gx+cos(q.pa)*3,gy+sin(q.pa)*3,q.pa);if(q.pr==="pluma")plumaT(e,gx+cos(q.pa)*4,gy+sin(q.pa)*4,q.pa,18)}});if(E.mano)E.mano(J,p,t,f);
 if(!m.no)M=mia(Z,J);if(m.dt&&M)M.poner();
 /* torso al fondo, en sombra honda */
 var TP=vu<=0?null:mz(TOR3,TOR3V,cl(vu,0,1)),tm=vu<=0?piel("tor3",TOR3,23,{L:1.7},D):vu>=1?piel("tor3v",TOR3V,23,{L:1.7},D):(function(){var a=pelo(TP,23,{L:1.7}),o=[];for(var i=0;i<a.length;i+=2){var q=D(a[i],a[i+1]);o.push(q[0],q[1])}return o})();
 if(vu>.45){pataN(K,112+g.dx+(g.pt||0),216-g.dy+(g.pt2||0),.62,{fa:fa,a:.2,b:-.4,brazo:[118,178-g.dy,14,106,194-g.dy,11,110+(g.pt||0),206-g.dy+(g.pt2||0),8]});pataN(K,164+g.dx-(g.pt||0),213-g.dy+(g.pt2||0),.66,{fa:fa,a:-.25,b:-.4,brazo:[152,178-g.dy,14,168,190-g.dy,11,166-(g.pt||0),203-g.dy+(g.pt2||0),8]})}
 K.pinta(mask(tm),function(x,y){var r=I(x,y),z=PN3(r[0],r[1]),t=q5(LP3(z[0],z[1]));return m8("e",vu>.5?mn(4,t):cl(t-1,1,2))},{som:1});
 if(vu<.55){var lq=peinaR(122,190,8,9,61,.1);anca3(K,D,g,-1,fa,g.ai);anca3(K,D,g,1,fa,g.ad);
  K.pinta(mask(piel("pech3",[90,192,3,-.4, 98,178,0,0, 160,178,0,0, 168,194,6,.5, 152,211,7,.4, 126,218,7,.1, 102,211,7,-.4],19,{},D)),function(x,y){var r=I(x,y),z=lq(r[0],r[1]);return m8("v",z[1]>202?1:z[0]<112?2:1)},{som:1})}
 K.luna(['e'],{a:anc,ho:.3}).contra([['m',4],['c',4]],{solo:['e','v'],ho:.36,a:anc});Z.capa(K);
 var h=cab3(E,T),F=red(0,h[0],h[1],h[2],g.k),oh=blan(s[1],.33,10),ob=blan(s[1],.7,16),P1c=new Capa();
 if(g.pi.m==="F"&&!g.pi.fr){zarpa3(P1c,g,D,g.pi,-1,fa);P1c.luna(['e'],{a:anc}).contra([['m',4],['c',4]],{solo:['e','v'],ho:.36,a:anc});Z.capa(P1c)}
 var tope=mn(41,(224-F.y)/g.k);collar(Q,F,fa,{v:tope-20});cascabel(Q,F,mn(tope-.5,(229-F.y)/g.k-13),cl(-F.a+ob[0]*.05+(p.cs||0),-.7,.7),fa);
 cabezaN(Q,F,{giro:g.gi,izq:g.iz,der:g.de,boca:g.bo,len:g.len,ojo:g.ojo,mira:g.mi,pup:g.pup,fa:fa,ore:[cl(g.ore[0]+oh[0]*.05+oh[1]*.05,-1.2,1.2),cl(g.ore[1]+oh[0]*.05-oh[1]*.05,-1.2,1.2)]});
 Q.luna(['e'],{a:[F.x,F.y]}).contra([['c',4],['m',4]],{solo:['e','v'],ho:.34,sem:.3,a:[F.x,F.y]});Z.capa(Q);
 if(g.pd.m==="F"&&!g.pd.fr){var P2c=new Capa();zarpa3(P2c,g,D,g.pd,1,fa);P2c.luna(['e'],{a:anc}).contra([['c',4],['m',4]],{solo:['e','v'],ho:.34,a:anc});Z.capa(P2c)}
 if(g.pi.m==="F"&&g.pi.fr){var P3c=new Capa();zarpa3(P3c,g,D,g.pi,-1,fa);P3c.luna(['e'],{a:anc}).contra([['m',4],['c',4]],{solo:['e','v'],ho:.36,a:anc});Z.capa(P3c)}
 if(!m.no&&!m.dt)M.poner();if(p.cf&&p.fu>.05)colas3(Z,p,s[2],u,t,g);if(E.delante){E.delante(L,p,t,f,F);Z.capa(L)}
 if(g.pd.m==="P"||g.pi.m==="P"){if(g.pi.m==="P")zarpa3(V,g,D,g.pi,-1,fa);if(g.pd.m==="P")zarpa3(V,g,D,g.pd,1,fa);V.luna(['e']).contra([['c',4],['m',4]],{solo:['e','v'],ho:.34});Z.capa(V)}
 if(!g.sb)bigotesN(L2,F,g.gi*7,T/E.n*(E.bg||1));if(E.encima)E.encima(L2,p,t,f,F);Z.capa(L2);if(E.post)E.post(Z,p,t,f)}
/* apaga el cuadro: todo cae a medianoche menos el neón. k: 1 negro .. 0 normal */
function apaga(Z,k,neonOff){var viva={},i,c=Z.c,E3=MA[MI.e];["c","m","y"].forEach(function(m){for(var t=3;t<6;t++)viva[MA[MI[m]][t]]=1});for(i=0;i<N;i++){var v=c[i];if(!v||v===INK)continue;if(!neonOff&&viva[v])continue;var l=((v&255)*.3+(v>>8&255)*.59+(v>>16&255)*.11)/255;c[i]=k>=1?E3[l>.62?1:0]:E3[l>.75?3:l>.45?2:l>.2?1:0]}}
/* cartón de la caja */
mat("q",["#2a1220","#5e3330","#94603f","#c48e58","#e2b880","#f6dcae"]);
function dibCaja(Z,E,p,T,s,f,t){var u=t/E.n,w=u*TAU,g=p.g,sq=sin(w*2),jg=sin(w*2-1.1),B=new Capa(),K=new Capa(),C=new Capa(),Q=new Capa(),L=new Capa(),V=new Capa(),bx=2*sin(w),i;
 function q(P,m,t,op){return function(){}}
 colas3(Z,p,s[2],u,t,g);
 /* fondo de la caja y solapas de atrás */
 function pol(K,P,fn,op){K.pinta(mask(P),fn,op||{som:1})}
 var yb=150+sq*1.4,bo=5+3*sq;/* cuánto se abomba */
 pol(B,[58+bx,yb,72+bx,yb-20-3*jg,196+bx,yb-22+3*jg,212+bx,yb],function(x,y){return m8("q",y<yb-14?3:2)});pol(B,[66+bx,yb,206+bx,yb,204+bx,yb+16,68+bx,yb+16],m8("q",0));Z.capa(B);
 /* Mia se asoma por atrás */
 var J=armaM(p,E,T,asi3,s[0],{HC:HA3,HV:HB3,HL:HC3,ropa:3,nt:5}),M=mia(Z,J);M.poner();
 /* la masa de pelo que no cabe */
 var D=function(x,y){return[x+(x-132)*.05*sq+bx+(y<150?2*sin(w-.5):0),y-sq*2*(y<160?1:0)]},I=inversa(D),pl=peinaR(130,110,12,12,5,.2),lz=luz(130,146,100,48,.10);
 K.pinta(mask(piel("cajaCuerpo",[34,168,4,-.4, 34,146,6,-.5, 52,126,6,-.3, 84,112,3,.2, 128,106,0,0, 176,110,4,.4, 208,124,7,.6, 228,146,8,.6, 230,168,7,.6, 220,184,9,.3, 204,180,6,0, 190,166,0,0, 76,166,0,0, 62,180,6,0, 46,184,9,-.3],23,{L:1.7},D)),function(x,y){var r=I(x,y),z=pl(r[0],r[1]);return m8("e",mn(3,q5(lz(z[0],z[1]))))},{});
 [[224,140,"c",-1],[228,158,"m",-1],[40,144,"m",1],[36,160,"c",1]].forEach(function(c,i){var p=[];[[0,0,1.7],[12,3,1.7],[24,0,1.3],[34,5,.4]].forEach(function(o){var z=D(c[0]+c[3]*o[0],c[1]+o[1]);p.push(z[0],z[1],o[2])});neon(K,p,c[2],u,{d:i})});K.luna(["e"]).contra([["m",4],["c",4]],{solo:["e"],ho:.36});Z.capa(K);
 /* frente de la caja, abombado por la panza */
 var x0=72+bx,x1=200+bx,pf=cur([x0,yb+4, x0+30,yb+5, x1-30,yb+5, x1,yb+4, x1+bo,yb+36, x1-6,224, x1-40,225, x0+40,225, x0+6,224, x0-bo,yb+36],1,6);
 C.pinta(mask(pf),function(x,y){var v=(y-yb)/74,uu=(x-x0)/(x1-x0);if(ab(x-(132+bx)-(y-190)*.02)<7)return m8("q",ab(x-(132+bx))>5.6?3:y<yb+30&&x<132+bx?5:4);if(uu>.90)return m8("q",1);if(v>.86)return m8("q",2);if(v<.26)return m8("q",2);if(hy((x-x0-44)/8,(y-yb-33)/1.4)<1||hy((x-x1+44)/7,(y-yb-60)/1.3)<1)return m8("q",2);return m8("q",uu<.10?4:3)},{som:1});
 /* patita y flechas impresas: nada de letras */
  [[164],[178]].forEach(function(a){var x=a[0]+bx;C.pinta(mask([x,194,x+5,201,x+2,201,x+2,212,x-2,212,x-2,201,x-5,201]),m8("q",1),{sep:0,on:1})});[[0,1.8,3.6,2.8],[-4.2,-1.8,1.6,2],[-1.5,-4.2,1.6,2.1],[1.6,-4.2,1.6,2.1],[4.3,-1.8,1.6,2]].forEach(function(z){C.pinta(mask(eli(99+bx+z[0]*1.5,206+z[1]*1.5,z[2]*1.5,z[3]*1.5,0,16)),m8("q",1),{sep:0,on:1})});
 /* solapas abiertas */
 pol(C,[x0+2,yb+5, x0-26-3*jg,yb+20+5*jg, x0-32-3*jg,yb+44+5*jg, x0-3,yb+34],function(x,y){return m8("q",x<x0-22?4:y>yb+30+(x-x0)*-.3?2:3)});pol(C,[x1-2,yb+5, x1+24+3*jg,yb+20-5*jg, x1+30+3*jg,yb+42-5*jg, x1+3,yb+34],function(x,y){return m8("q",x>x1+20?2:1)});
 pol(C,[x0+3,yb+4, x1-3,yb+4, x1-12,yb+20+3*sq, x0+12,yb+20+3*sq],function(x,y){return m8("q",y>yb+17+3*sq?2:y<yb+7?5:4)});
 /* un pie se le salió por el costado */
 var py=yb+50+2*sin(w*2-2);C.pinta(mask(eli(x1-1,py,9,12,0,18)),m8("q",0),{sep:0});pataN(C,Math.round(x1+12),Math.round(py),.82,{fa:u,a:-.5+.22*sin(w*2-1.4),b:-.05});C.contra([["m",4],["c",4]],{solo:["e","v"],ho:.36});Z.capa(C);
 /* cabeza encajada y manazas en la orilla */
 var h=cab3(E,T),F=red(0,h[0]+bx,h[1]-sq*1.6,h[2],g.k),ob=blan(s[1],.7,16);
 K=new Capa();K.pinta(mask(piel("cajaBarba",[82,150,0,0, 100,140,0,0, 160,140,0,0, 178,150,0,0, 172,166,7,.4, 150,172,8,.3, 130,175,8,0, 108,172,8,-.3, 88,166,7,-.4],19,{},D)),function(x,y){return m8("v",y>yb+12?1:2)},{});Z.capa(K);
 collar(Q,F,u,{v:20});cascabel(Q,F,39,cl(-F.a+.3*sin(w*2-1.6)+ob[0]*.03,-.7,.7),u);
 cabezaN(Q,F,{giro:g.gi,izq:g.iz,der:g.de,boca:g.bo,ojo:g.ojo,mira:g.mi,pup:g.pup,fa:u,ore:g.ore});Q.luna(["e"],{a:[F.x,F.y]}).contra([["c",4],["m",4]],{solo:["e","v"],ho:.34,sem:.3,a:[F.x,F.y]});Z.capa(Q);
 var a1=mx(0,sin(w*2)),a2=mx(0,-sin(w*2));pataN(L,Math.round(74+bx),Math.round(yb+6+2*a1),1.02+.06*a1,{fa:u,a:.08,b:.12});pataN(L,Math.round(188+bx),Math.round(yb+5+2*a2),1.06+.06*a2,{fa:u,a:-.08,b:.14});
 var gx=F(-22,-29),gz=F(20,-29);guante(L,gx[0],gx[1]+1*sin(w*2),1.9,1,0);guante(L,gz[0],gz[1]-1*sin(w*2),1.3,1,0);L.luna(["e"]).contra([["c",4],["m",4]],{solo:["e","v"],ho:.34});Z.capa(L);
 bigotesN(V,F,g.gi*7,u*2);suben(V,[[18,96,60,.1],[244,88,58,.6]],u);Z.capa(V)}
var CARGA3={g:{sy:-.03,an:-2,he:[118,158,-.05],gi:-.3,iz:.9,de:.9,bo:.08,pup:.85,mi:[-.2,.4],ore:[-.7,.7],ai:[-3,-7,0],ad:[4,-9,0],pi:{m:"F",x:52,y:210,k:1.14},pd:{m:"F",x:194,y:209,k:1.28}},
 m:{pe:[-6,-18],F:[-6,-23,-.14],hom:-.2,cur:3,e:{ojos:"aprieta",boca:"rie",vi:[-.1,.1]},mI:{m:[-24,20],a:2.4,go:[-3,5]},mD:{m:[20,20],a:.6,go:[3,5]}},
 cc:[96,172,10,58,166,12,34,142,12,30,106,14,50,74,11,78,50,5],cm:[196,160,10,228,146,12,244,114,12,238,80,14,216,58,11,190,44,5],cy:[206,178,9,234,194,10,248,174,10,244,146,10,250,118,4],fu:1.15,go:0};
var GOLPE3={g:{vu:1,he:[132,118,.105],k:1.26,gi:-.1,bo:1,mi:[-.1,.4],pup:.3,ore:[-.1,.15],pi:{m:"P",x:58,y:178,a:-.24,k:1.18},pd:{m:"P",x:206,y:166,a:.30,k:1.06}},
 m:{ca:[0,3],pe:[-1,-13],F:[-2,-23,.14],hom:.1,cur:-1.6,anc:9.4,hv:1,e:{ojos:"feliz",boca:"grita",giro:-.1,vi:[.1,-.6],ore:[.5,-.5]},mI:{m:[-33,4],a:-2.4,go:[-6,4]},mD:{m:[30,7],a:-.8,go:[6,3]},
  pi:[{o:[4,0],r:[19,4],p:[29,9],a:-.7,es:1,b:-.2},{o:[-4,0],r:[-17,4],p:[-27,8],a:.6,es:-1}],falda:[-25,4,-1,14,25,6],tr:[16,4,4.4,28,6,5.2,42,0,5,54,4,3.8],pt:7,am:-1.3},
 cc:[120,150,9,76,142,11,46,114,12,48,80,12,31,50,11,38,24,5],cm:[150,150,9,194,132,11,224,100,12,216,66,13,234,42,11,230,20,5],cy:[150,160,9,202,154,11,232,144,11,234,122,10,244,106,4],go:0};
var ES3={
 idle:{n:12,c:9,loop:1,k:[[0,{}]],fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,b=.5-.5*cos(w),b2=.5-.5*cos(w-.9);
  g.sy=.03*b;g.he[1]+=1.4-3*b2;g.he[2]+=.05*sin(w-1);g.he[0]+=1.2*sin(w-.6);g.ad=[1.5*b,-2.5*b,0];g.ai=[-1.5*b2,-2*b2,0];
  /* parpadeo lento de cariño y mirada */var o=[1,1,1,1,1,1,1,.55,0,0,.5,.9][fl(t)];g.iz=g.de=o;g.mi=t<4?[-.2,.1]:t<8?[.5,-.1]:[-.3,.2];g.pup=.4+.08*sin(w);g.bo=.45+.1*b2;
  g.ore=[[0,0,0,.7,-.4,.2,0,0,0,0,0,0][fl(t)]-.05,[0,0,0,0,0,0,0,0,0,.7,-.3,.1][fl(t)]+.1];
  /* amasa el piso con las dos manazas */g.pi.y+=1-3*mx(0,sin(w*2));g.pd.y+=1-3*mx(0,-sin(w*2));g.pi.k+=.05*mx(0,-sin(w*2));g.pd.k+=.05*mx(0,sin(w*2));
  function ond(q,a,f0){var n=q.length/3;for(var i=1;i<n;i++){var k=i/(n-1);q[i*3]+=sin(w-i*1.0+f0)*a*k;q[i*3+1]+=cos(w-i*1.0+f0)*a*.45*k}}ond(p.cc,7,0);ond(p.cm,7,1.6);ond(p.cy,3.4,3);
  m.pe[1]-=.8*b2;m.F[2]+=.1*sin(w-.6);m.F[0]+=1.8*sin(w-.9);m.mI.m[1]+=1.5*sin(w*2);m.mD.m[1]-=1.5*sin(w*2);m.ff=.1*sin(w);p.cs=.16*sin(w-1.4)}},
 tele:{n:8,c:14,lo:[4,8],fa:4,k:[[-1,{}],[1.4,{g:{sy:.03,he:[122,148,.0],bo:.3,pup:.6,ore:[.2,-.2]},fu:.9}],[3.7,CARGA3],[8,CARGA3]],
  fn:function(p,t){var g=p.g,k=cl((t-2.4)/1.3,0,1),w=(t%4)/4*TAU;g.me=6*k*sin(w);g.ad[1]-=4*k*mx(0,sin(w));g.ai[1]-=4*k*mx(0,-sin(w));g.ad[0]+=3*k*sin(w);g.ai[0]+=3*k*sin(w);g.he[0]-=4.5*k*sin(w);g.pi.y-=2*k*mx(0,sin(w));g.pd.y-=2*k*mx(0,-sin(w));p.cs=.3*k*sin(w+1);
   [p.cc,p.cm,p.cy].forEach(function(q,j){for(var i=2;i<q.length/3;i++)q[i*3]+=sin(w-i*.8+j*2)*4*k*(i/5)})},
  encima:function(V,p,t){if(t<2.6)return;for(var i=0;i<9;i++){var v=1-((t/4+i*.31)%1),a=i*2.2+.4;gotas(V,[[cl(128+cos(a)*(28+96*v),6,258),cl(118+sin(a)*(20+92*v),6,222),1.2+1.6*(1-v),["c","m","y"][i%3]]])}}},
 ata:{n:12,c:14,fa:6,k:[[-1,{}],[1.8,CARGA3],[3,{g:{vu:.7,sy:.04,dy:4,he:[128,130,.0],k:1.32,bo:.8,pup:.5,ore:[-.8,.8],pi:{m:"P",x:78,y:136,a:.2,k:.86,ab:.6,cy:4},pd:{m:"P",x:186,y:126,a:-.15,k:.8,ab:.6,cy:4}},m:{ca:[0,1],pe:[2,-17],F:[3,-24,.14],hv:.6,e:{ojos:"aprieta",boca:"grita",vi:[.2,.4]},mI:{m:[-28,14],a:2.6,go:[-5,5]},mD:{m:[26,14],a:.4,go:[5,5]}},cc:[120,150,9,80,150,11,46,132,12,36,98,12,24,68,11,30,40,5],cm:[150,150,9,194,142,11,226,118,12,228,84,13,240,56,11,238,32,5],cy:[150,160,9,202,164,11,234,158,11,240,136,10,250,118,4],go:0},"i"],
   [4,cop(GOLPE3,{g:{dy:2,he:[131,117,.05],bo:.9,pi:{x:62,y:160,k:1.04,a:-.05},pd:{x:203,y:150,k:.95,a:.12}}}),"l"],[5,GOLPE3,"o"],[6,cop(GOLPE3,{g:{sy:-.03,he:[131,123,.07],pi:{x:57,y:183,k:1.2},pd:{x:207,y:171,k:1.08}}}),"o"],
   [8,{g:{vu:.3,he:[124,146,.0],k:1.36,bo:.6,pi:{m:"F",x:56,y:209,k:1.14},pd:{m:"F",x:192,y:209,k:1.28},ai:[-3,-3,0],ad:[3,-3,0]},m:{hv:.4,pe:[-2,-18],F:[-3,-23,.0]}}],[9.6,{g:{sy:-.05,he:[120,154,-.05]}}],[12,{}]],
  delante:function(L,p,t){if(t<3.4||t>=7)return;var k=t<5?.6:1,q=t>=6?.55:1,c=p.g.pi,d=p.g.pd,ax=c.x+43,ay=c.y-8,bx=d.x-42,by=d.y-6;[[96,-2.5],[84,-2.4],[72,-2.3]].forEach(function(o,i){var a=le(o[1],-3.35,t>=6?.4:0);estela(L,ax,ay,o[0],(10-i)*q,a,le(o[1],-3.35,k),i%2?"m":"c",3);estela(L,ax,ay,o[0]-1.5,(5-i)*q,a+.1,le(o[1],-3.32,k),"w",5)});
   [[88,-.75],[76,-.85],[64,-.95]].forEach(function(o,i){var a=le(o[1],.15,t>=6?.4:0);estela(L,bx,by,o[0],(10-i)*q,a,le(o[1],.15,k),i%2?"c":"m",3);estela(L,bx,by,o[0]-1.5,(5-i)*q,a+.1,le(o[1],.12,k),"w",5)})},
  encima:function(V,p,t){if(t>=5&&t<9){var v=t-5;for(var i=0;i<10;i++){var a=i*.68+.2,r=30+v*20;gotas(V,[[cl(132+cos(a)*r*1.9,6,258),mn(222,206-ab(sin(a))*r*.7+v*v*2),2.6-v*.5,["c","m","y"][i%3]]])}}}},
 run:{n:12,c:13,loop:1,k:[[0,{m:{hv:.3,pe:[-4,-19]}}]],fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU;
   /* acecho pesado: planta una manaza, carga el peso, planta la otra */
   function pa(P,ph,x0,y0,k0){var v=((u+ph)%1+1)%1;if(v<.42){var q=v/.42,e=q*q*(3-2*q),s=sin(q*PI);P.x=x0+17-34*e;P.y=y0+3-30*s;P.k=k0*(1+.17*s);P.a=.26*s*(x0<128?-1:1)*(q<.5?1:.4)}else{var q=(v-.42)/.58;P.x=x0-17+34*q;P.y=y0+3-1.5*sin(q*PI);P.k=k0*(1.02-.04*q);P.a=0}return v}
   g.pi.fr=1;pa(g.pi,0,48,206,1.10);pa(g.pd,.5,190,207,1.24);
   var c=cos(w),s=sin(w);g.me=10*sin(w-2.2);g.sy=.055*sin(w*2-1.0);g.he[0]+=8*sin(w-2.5);g.he[1]+=1-5*sin(w*2-1.4);g.he[2]+=.10*sin(w-2.2);g.gi=-.35+.14*sin(w-2.2);
   g.ad=[6*sin(w-.4),-12*mx(0,sin(w-.4)),-9*mx(0,sin(w-.4))];g.ai=[6*sin(w+PI-.4),-12*mx(0,sin(w+PI-.4)),-9*mx(0,sin(w+PI-.4))];g.bo=.5+.12*sin(w*2);g.ore=[-.1+.2*sin(w*2-1),.15-.2*sin(w*2-1)];
   function ond(q,a,f0){var n=q.length/3;for(var i=1;i<n;i++){var k=i/(n-1);q[i*3]+=sin(w-i*.9+f0)*a*k;q[i*3+1]+=cos(w*2-i*.9+f0)*a*.4*k+4*k}}ond(p.cc,9,0);ond(p.cm,9,.5);ond(p.cy,3.4,1);
   m.F[2]+=.1*sin(w-3);m.mI.m[1]+=2*sin(w*2-2);m.mD.m[1]+=2*sin(w*2-2);p.cs=.4*sin(w-3.4)}}
};
/* ---- fase 3, segunda tanda ---- */
var FLY=GOLPE3;
function fEstrella(cx,cy,r){var o=[],i,j,p=[];for(i=0;i<=10;i++){var a=-PI/2+i*PI/5;p.push(cx+cos(a)*r*(i%2?.46:1),cy+sin(a)*r*(i%2?.46:1))}for(i=0;i<20;i+=2)for(j=0;j<3;j++)o.push(le(p[i],p[i+2],j/3),le(p[i+1],p[i+3],j/3));o.push(p[20],p[21]);return o}
function dib3F(t,K){var v=t-2;if(v<0||v>=8)return{};var cx=42,cy=48,r=27,L=fEstrella(cx,cy,r),n=L.length/2-1,i;if(v<6){var j=Math.min(n,Math.ceil((v+1)/6*n));if(K){trazo(K,L,0,mn(1,(v+1)/6),"y",2.8);chispa(K,L[j*2],L[j*2+1],4,"w")}return{p:[L[j*2],L[j*2+1]]}}
 if(K){if(v<7)K.pinta(mask(fEstrella(cx,cy,r+4)),function(x,y){return m8("y",x+y<cx+cy-14?5:x+y<cx+cy+10?4:3)},{});else for(i=0;i<10;i++){var a=i/10*TAU;chispa(K,cx+cos(a)*31,cy+sin(a)*29,2+i%2*2,i%2?"y":"c")}}return{p:[cx-4,cy-r+6]}}
function gira3(p,w,a){[p.cc,p.cm,p.cy].forEach(function(q,j){for(var i=1;i<q.length/3;i++){var k=i/(q.length/3-1);q[i*3]+=sin(w-i*.8+j*2.1)*a*k;q[i*3+1]+=cos(w-i*.8+j*2.1)*a*.6*k}})}
Object.assign(ES3,{
 atb:{n:12,c:14,fa:6,k:[[-1,{}],[2,{g:{sy:-.05,he:[124,154,.10],gi:-.2,iz:.75,de:.75,bo:.1,pup:.6,mi:[-.2,.5],ore:[-.8,.8],ai:[-3,-4,0],ad:[3,-4,0]},m:{ca:[0,2],pe:[2,-18],F:[1,-24,.14],hom:.1,cur:-2,e:{ojos:"aprieta",boca:"rie"},mI:{m:[-24,-22],a:-1.9,s:-1,go:[-3,-6]},mD:{m:[24,-22],a:-1.2,s:1,go:[3,-6]}},cc:[96,172,10,50,176,12,26,150,12,24,112,14,38,78,11,32,46,5],cm:[196,160,10,234,160,12,248,128,12,246,92,14,230,60,11,240,32,5],fu:1.2,go:0}],
   [3,{g:{he:[122,146,.02],gi:-.3,iz:.9,de:.9,bo:.6,pup:.4,ore:[-.5,.5]},m:{ca:[0,1],pe:[-1,-18],F:[-1,-24,.0],hv:.4,e:{ojos:"aprieta",boca:"grita"},mI:{m:[-30,-4],a:3.0,s:-1,go:[-6,0]},mD:{m:[30,-4],a:.1,s:1,go:[6,0]}},cf:1,cc:[64,150,10,28,170,12,24,198,12,48,208,14,82,206,11,112,190,5],cm:[214,150,10,238,172,12,240,198,12,214,208,14,178,206,11,148,190,5],cy:[206,178,9,232,196,10,246,180,10,241,152,10,250,126,4],fu:1.3,go:0},"i"],
   [4,{g:{sy:.02,he:[122,142,-.05],gi:-.3,bo:.9,pup:.3,ore:[-.4,.4]},m:{pe:[-2,-19],F:[-2,-24,-.07],hv:.6,e:{ojos:"feliz",boca:"grita"},mI:{m:[-20,-28],a:-1.5,s:-1,go:[1,-7],ve:1},mD:{m:[20,-28],a:-1.6,s:1,go:[-1,-7],ve:1}},cf:1,cc:[52,156,10,26,184,12,46,208,12,94,209,14,144,204,12,196,176,5],cm:[222,156,10,240,184,12,220,208,12,170,209,14,118,204,12,66,176,5],fu:1.4,go:0},"l"],
   [5,{g:{sy:-.03,he:[121,146,-.05],gi:-.3,bo:1,pup:.3,ore:[-.2,.2]},m:{pe:[-2,-17],F:[-2,-23,-.0],hv:.7,e:{ojos:"feliz",boca:"grita"},mI:{m:[-24,-20],a:-2.2,s:-1,go:[-4,-6],ve:1},mD:{m:[24,-20],a:-.9,s:1,go:[4,-6],ve:1}},cf:1,cc:[50,158,10,25,188,12,53,208,12,108,208,14,164,198,12,226,160,5],cm:[224,158,10,241,188,12,213,208,12,158,208,14,102,198,12,38,160,5],fu:1.5,go:0},"o"],
   [6.4,{g:{sy:-.03,he:[121,147,-.05],gi:-.3,bo:.8,pup:.34},m:{pe:[-2,-18],F:[-2,-24,.0],hv:.5,e:{ojos:"feliz",boca:"grita"},mI:{m:[-26,-14],a:-2.4,s:-1,go:[-5,-4],ve:1},mD:{m:[26,-14],a:-.7,s:1,go:[5,-4],ve:1}},cf:1,cc:[50,158,10,25,187,12,50,208,12,104,209,14,160,202,12,218,170,5],cm:[224,158,10,241,187,12,216,208,12,162,209,14,106,202,12,46,170,5],fu:1.2,go:0}],
   [8.6,{g:{he:[120,151,-.05]},m:{hv:.2},cf:0,cc:[70,168,10,30,176,12,18,146,12,28,108,14,18,72,11,30,38,5],cm:[210,158,10,238,160,12,247,126,12,236,90,14,242,56,11,232,28,5],go:0}],[12,{}]],
  encima:function(V,p,t){if(t<4||t>=9)return;var v=t-4,i;if(v<3){var r=[26,44,34][fl(v)];/* cada cola deja su barrido y donde se cruzan truena */estela(V,132,176,[92,104,110][fl(v)],[16,11,5][fl(v)],PI*1.02,le(PI*.62,PI*.2,mn(1,v)),'c',4,{ry:.40});estela(V,132,176,[92,104,110][fl(v)],[16,11,5][fl(v)],-.02*PI,le(PI*.38,PI*.8,mn(1,v)),'m',3,{ry:.40});estallido(V,132,190,r,v*.4,{n:10})}for(i=0;i<12;i++){var a=-PI*(i+.5)/12,u=v+.5;gotas(V,[[cl(132+cos(a)*(26+u*30),6,258),mn(221,196+sin(a)*(30+u*26)+u*u*5),3.6-u*.6,["c","m","y"][i%3]]].filter(function(q){return q[2]>1}))}}},
 esp:{n:14,c:12,lo:[3,11],fa:8,np:2,k:[[-1,{}],[1.5,{g:{sy:-.05,he:[120,156,-.03],iz:.3,de:.3,bo:-.1,ore:[.6,-.6]},m:{pe:[-4,-17],F:[-3,-23,-.14],e:{ojos:"aprieta",boca:"gato"},mI:{m:[-19,-6],a:-1.7,s:-1,go:[-1,-6]},mD:{m:[19,-6],a:-1.4,s:1,go:[1,-6]}},fu:.6}],
   [3,{g:{sy:.08,he:[121,146,.0],gi:-.15,iz:1,de:1,bo:1.15,pup:.16,mi:[0,-.1],ore:[-.3,.3]},m:{ca:[0,3],pe:[0,-18],F:[0,-24,.0],hom:0,cur:0,hv:1,hon:5,e:{ojos:"feliz",boca:"grita",giro:0,vi:[0,-1],ore:[.3,-.3]},mI:{m:[-24,-26],a:-2.0,s:-1,go:[-3,-6],ve:1},mD:{m:[24,-26],a:-1.1,s:1,go:[3,-6],ve:1}},cc:[96,172,10,50,166,12,22,138,12,28,102,14,18,66,11,30,34,5],cm:[196,160,10,234,146,12,247,112,12,236,76,14,244,46,11,234,20,5],fu:1.5,go:0}],
   [11,{g:{sy:.08,he:[121,146,.0],gi:-.15,iz:1,de:1,bo:1.15,pup:.16,mi:[0,-.1],ore:[-.3,.3]},m:{ca:[0,3],pe:[0,-18],F:[0,-24,.0],hom:0,cur:0,hv:1,hon:5,e:{ojos:"feliz",boca:"grita",giro:0,vi:[0,-1],ore:[.3,-.3]},mI:{m:[-24,-26],a:-2.0,s:-1,go:[-3,-6],ve:1},mD:{m:[24,-26],a:-1.1,s:1,go:[3,-6],ve:1}},cc:[96,172,10,50,166,12,22,138,12,28,102,14,18,66,11,30,34,5],cm:[196,160,10,234,146,12,247,112,12,236,76,14,244,46,11,234,20,5],fu:1.5,go:0}],[14,{}]],
  fn:function(p,t){var g=p.g,m=p.m,k=t<2?0:t<3?t-2:t<11?1:cl(12.6-t,0,1),w=(t-3)/8*TAU,q=fl(t)%2;g.he[0]+=k*(q?1.5:-1.5);g.he[1]+=k*(q?1:0);g.he[2]+=.05*k*sin(w);g.bo+=.08*k*q;gira3(p,w,11*k);m.F[2]+=.12*k*sin(w*2);m.mI.m[0]+=4*k*sin(w*2);m.mD.m[0]+=4*k*sin(w*2);g.pup+=.05*k*q;p.cs=.4*k*sin(w*4)},
  atras:function(V,p,t){if(t<3||t>=12)return;for(var i=0;i<3;i++){var v=((t-3)/8*2+i/3)%1,r=50+v*76;onda(V,130,118,r,r*.86,7.4-5.4*v,["c","m","y"][i],v<.4?5:v<.75?4:3,0)}},
  encima:function(V,p,t,f,F){if(t<3||t>=11.6)return;var q=F(-2,24),i;for(i=0;i<2;i++){var v=((t-3)/8*2+i/2)%1,r=46+v*74,a=.95;[[PI*.76],[PI*.24]].forEach(function(c){onda(V,q[0],q[1],r,r*.8,6-4*v,i?"m":"c",v<.5?4:3,0,[c[0]-a/2,a]);onda(V,q[0],q[1],r-1.5,(r-1.5)*.8,2.6-1.8*v,"w",5,0,[c[0]-a*.36,a*.72])})}for(i=0;i<8;i++){v=((t-3)/8*2+hs(i,8))%1;gotas(V,[[cl(16+i*33+5*sin(v*6+i),6,258),214-v*180,3*(1-v*.6),["c","m","y"][i%3]]])}}},
 dash:{n:8,c:16,loop:1,np:2,k:[[0,cop(FLY,{m:{pe:[-2,-13],e:{ojos:"aprieta",boca:"grita"},hon:4,hw:2},g:{he:[132,122,.05],k:1.28,bo:.7,pup:.3,ore:[.6,-.6],iz:.85,de:.85},cc:[120,150,9,82,132,11,58,102,12,64,70,12,48,44,11,56,20,5],cm:[150,150,9,190,130,11,214,98,12,204,66,13,220,42,11,212,20,5],cy:[150,160,9,200,146,11,232,130,11,236,106,10,248,84,4],fu:1.4})]],
  fn:function(p,t,u){var g=p.g,w=u*TAU,s=sin(w),c=cos(w);g.pi={m:"P",x:54+6*s,y:166+20*s,a:-.24+.12*s,k:1.02+.20*s,ab:1.15};g.pd={m:"P",x:210-6*-s,y:166-20*s,a:.28+.12*s,k:1.02-.20*s,ab:1.15};g.he[0]+=5*c;g.he[1]+=3.4*sin(w*2);g.he[2]+=.09*c;g.dy=2+2*sin(w*2+1);g.me=5*c;g.pt=7*s;g.pt2=-5*ab(s);gira3(p,w*2,9);p.m.F[2]+=.1*sin(w-.8);p.cs=.6*sin(w-1)},
  atras:function(V,p,t){/* líneas de fuga que se abren desde el centro */for(var i=0;i<16;i++){var v=((t/8*2)+hs(i,3))%1,a=i/16*TAU+.2,r=70+v*80,c=cos(a),s=sin(a),l=10+26*v,g=.6+1.6*v,x=132+c*r*1.1,y=118+s*r*.95;V.pinta(mask([x-s*g,y+c*g,x+c*l,y+s*l,x+s*g,y-c*g]),m8(["w","c","m"][i%3],i%3?3:4),{sep:0,sinO:1})}},
  encima:function(V,p,t){for(var i=0;i<7;i++){var v=((t/8*2)+i/7)%1,a=PI*(.1+.8*hs(i,6));gotas(V,[[cl(132+cos(a)*(50+v*90),6,258),cl(196+sin(a)*v*24,6,222),3.4*(1-v*.5),["c","m","y"][i%3]]])}}},
 tired:{n:10,c:7,loop:1,np:1,k:[[0,{g:{sy:-.10,he:[118,158,.09],gi:-.35,iz:.42,de:.40,bo:-.1,len:1,pup:.4,mi:[0,.7],ore:[1,-1],ai:[-4,4,0],ad:[4,4,0],pi:{m:"F",x:44,y:209,k:1.06},pd:{m:"F",x:200,y:210,k:1.24}},m:{ca:[0,5],pe:[-7,-15],F:[-7,-21,-.42],hom:-.2,cur:4,hc:1,hon:1,e:{ojos:"duerme",boca:"o",giro:-.5,vi:[-.2,.3],ore:[.9,-.9]},mI:{m:[-24,21],a:2.2,go:[-4,6]},mD:{m:[26,21],a:.9,go:[4,6]},tr:[12,12,4.4,16,26,5.4,16,40,5.4,16,52,4.2],pt:0,am:0},
   cc:[96,176,10,56,168,12,28,164,12,14,178,11,18,196,8,30,206,3],cm:[196,166,10,228,158,12,246,170,12,250,190,10,242,206,8,228,212,3],cy:[206,150,8,222,136,9,236,130,8,244,138,7,246,150,3],fu:.45,go:0}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,b=.5-.5*cos(w),b2=.5-.5*cos(w-.8);g.sy+=.06*b;g.he[1]-=2.4*b2;g.ad[1]-=3*b;g.ai[1]-=3*b;g.len=.8+.4*b2;g.iz=g.de=t>=6&&t<8?.1:.42;m.pe[1]-=1.4*b2;m.F[2]+=.07*sin(w-1);m.F[1]+=1.4*sin(w-1.4);p.cc[16]-=5*mx(0,sin(w));p.cc[13]-=3*mx(0,sin(w));p.cm[16]-=5*mx(0,sin(w-1.5));p.cs=.1*sin(w)},
  encima:function(V,p,t,f,F){var v=(t/10*2)%1,q=F(-36,-20);gotas(V,[[q[0]-4-v*5,q[1]+v*18,2.6*(1-v*.4),"c"]]);}},
 hit:{n:4,c:12,k:[[-.4,{}],[.2,{g:{sy:-.08,sh:.4,he:[134,150,.20],gi:.1,ojo:"aprieta",bo:.8,ore:[1.1,-1.1],ai:[4,2,0],ad:[6,2,0],pi:{m:"P",x:52,y:176,a:-.2,k:.86,ab:1.4},pd:{x:196}},m:{ca:[5,0],pe:[6,-17],F:[4,-22,.28],hom:.2,cur:-4,hv:.5,e:{ojos:"aprieta",boca:"grita",vi:[-.8,.4],ore:[1,-1]},mI:{m:[-24,-24],a:-2.1,s:-1,go:[-4,-5],ve:1},mD:{m:[30,-12],a:-.5,s:1,go:[6,-3],ve:1}},cc:[96,172,10,66,162,12,50,130,12,66,98,14,56,64,11,74,36,5],cm:[196,160,10,232,140,12,248,106,12,238,72,14,246,46,11,240,26,5],fu:.6,go:0}],[1.3,{g:{sy:-.05,sh:.3,he:[131,152,.14],gi:.0,ojo:"aprieta",bo:.6,ore:[.9,-.9],ai:[3,1,0],ad:[4,1,0]},m:{ca:[3,0],pe:[4,-18],F:[2,-23,.21],hv:.4,e:{ojos:"aprieta",boca:"grita"},mI:{m:[-26,-14],a:-2.4,s:-1,go:[-5,-3],ve:1},mD:{m:[30,-6],a:-.4,s:1,go:[6,-1],ve:1}},fu:.7,go:0}],[4,{}]],
  encima:function(V,p,t){if(t<2)[[40,150,7],[24,176,4],[60,116,5]].forEach(function(q,i){chispa(V,q[0]-t*4,q[1]-t*3,q[2]-t*2,i%2?"y":"w")})}},
 /* llama a la suerte: la manaza sube y dobla la muñeca, el cascabel suena, Mia se carcajea */
 burla:{n:12,c:10,k:[[-1,{}],[2,{g:{he:[118,152,-.12],gi:-.4,ojo:"feliz",bo:.75,pd:{m:"P",x:206,y:118,a:.12,k:.92,ab:.8,cx:16,cy:6},vu:0},m:{pe:[-3,-18],F:[-3,-24,-.07],e:{ojos:"feliz",boca:"grita"},mI:{m:[-12,-7],a:-.9,s:-1,go:[2,-4]},mD:{m:[28,8],a:.5,s:1,go:[5,4]}}}],[4,{g:{he:[120,154,-.02],gi:-.3,ojo:"feliz",bo:.95,pd:{m:"P",x:200,y:136,a:-.30,k:.98,ab:.4,cx:18,cy:6}},m:{pe:[2,-17],F:[1,-23,.14],e:{ojos:"feliz",boca:"grita"},mI:{m:[-12,-7],a:-.9,s:-1,go:[2,-4]},mD:{m:[28,8],a:.5,s:1,go:[5,4]}}}],[6,{g:{he:[118,151,-.12],gi:-.4,ojo:"feliz",bo:.75,pd:{m:"P",x:207,y:117,a:.14,k:.92,ab:.8,cx:16,cy:6}},m:{pe:[-3,-18],F:[-3,-24,-.07],e:{ojos:"feliz",boca:"grita"},mI:{m:[-12,-7],a:-.9,s:-1,go:[2,-4]},mD:{m:[28,8],a:.5,s:1,go:[5,4]}}}],[8,{g:{he:[120,154,-.02],gi:-.3,ojo:"feliz",bo:.95,pd:{m:"P",x:200,y:137,a:-.32,k:.98,ab:.4,cx:18,cy:6}},m:{pe:[2,-17],F:[1,-23,.14],e:{ojos:"feliz",boca:"grita"},mI:{m:[-12,-7],a:-.9,s:-1,go:[2,-4]},mD:{m:[28,8],a:.5,s:1,go:[5,4]}}}],[9.6,{g:{he:[120,152,-.07],iz:1,de:1,bo:.6,pd:{m:"P",x:200,y:170,a:0,k:1.0,ab:.8}}}],[12,{}]],
  fn:function(p,t){var k=t>1&&t<9?1:0,q=fl(t)%2;p.m.pe[1]+=k*(q?1.4:-.6);p.m.F[1]+=k*(q?1:-.6);gira3(p,t/12*TAU*2,7);p.cs=.6*k*sin(t*PI/2+.6)},
  encima:function(V,p,t){if(t>2&&t<10)suben(V,[[236,96,70,0],[226,84,60,.45],[250,110,70,.7]],(t-2)/8)}},
 dib:{n:12,c:11,lo:[2,10],fa:8,k:[[-1,{}],[1.8,{g:{he:[118,150,-.09],gi:-.5,pup:.62,bo:.2,ore:[-.3,.2]},m:{pe:[-4,-19],F:[-5,-24,-.21],mI:{m:[-30,-8],a:-2.8,s:1,go:[-7,-2],pr:"pluma",pa:-2.6}},go:0}],[10,{g:{he:[118,150,-.09],gi:-.5,pup:.62,bo:.2,ore:[-.3,.2]},m:{pe:[-4,-19],F:[-5,-24,-.21],mI:{m:[-30,-8],a:-2.8,s:1,go:[-7,-2],pr:"pluma",pa:-2.6}},go:0}],[12,{}]],
  fn:function(p,t){var z=dib3F(t),k=t<2?mx(0,t-1):t<10?1:cl((12-t)/2,0,1),x,y,i;if(z.p&&t>=2&&t<10){x=z.p[0];y=z.p[1];/* la cola cian es la que dibuja: su punta va en el trazo */p.cc=[96,172,10,52,166,12,26,146,12,30,le(118,y+52,.4),13,le(28,x,.55),le(100,y+26,.72),10,x,y+7,4];p.g.mi=[cl((x-60)/26,-1,.4),cl((y-86)/40,-1.1,.2)];p.m.mI.m[0]+=(x-42)*.22;p.m.mI.m[1]+=(y-48)*.30;p.m.mI.pa=-2.7-(y-48)*.012;p.m.F[2]+=(x-42)*.003}for(i=1;i<6;i++)p.cm[i*3]+=sin(t/8*TAU-i)*7*i/5},
  encima:function(V,p,t){dib3F(t,V)}},
 can:{n:12,c:10,loop:1,k:[[0,{g:{he:[120,152,-.03],gi:-.25,ojo:"feliz",bo:.5},m:{pe:[-1,-19],F:[-1,-25,-.07],hom:0,cur:0,hon:4,hv:.3,e:{ojos:"feliz",boca:"canta",giro:-.3,vi:[.1,-.3]},mI:{m:[-22,-3],a:-1.2,s:-1,l1:14,l2:14,go:[1,-5],pr:"mic",pa:-.4},mD:{m:[28,-16],a:-.9,s:1,go:[4,-6],ve:1}},go:0}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU,bt=ab(sin(w));g.sy=.03*bt-.02;g.he[1]+=3-6*bt;g.he[2]+=.11*sin(w);g.he[0]+=5*sin(w);g.bo=.3+.6*mx(0,sin(w*2+.6));g.ore=[.3*sin(w*2)-.1,-.3*sin(w*2)+.1];g.me=4*sin(w);g.pi.y+=1-5*mx(0,sin(w));g.pd.y+=1-5*mx(0,-sin(w));g.ad=[2*sin(w),-4*mx(0,-sin(w)),0];g.ai=[2*sin(w),-4*mx(0,sin(w)),0];
   [p.cc,p.cm,p.cy].forEach(function(q){for(var i=1;i<q.length/3;i++){var k=i/(q.length/3-1);q[i*3]+=sin(w-i*.45)*17*k*k;q[i*3+1]+=6*k*bt}});m.pe[0]+=3*sin(w);m.pe[1]-=1.6*bt-1;m.F[2]+=.15*sin(w-.3);m.mD.m[1]+=10*sin(w*2);m.mD.a+=.4*sin(w*2-.6);m.e.boca=["canta","canta","rie","canta","canta","o","canta","grita","rie","canta","o","rie"][fl(t)];m.ff=.16*sin(w);p.cs=.6*sin(w-.8);p.fu=1+.25*bt},
  encima:function(V,p,t){for(var i=0;i<5;i++){var v=(t/12+i*.2)%1,x=[70,84,196,206,14][i]+sin(v*TAU+i)*6;if(v<.9)nota(V,x,[110,60,96,60,120][i]-v*[80,46,70,50,70][i],i%2,["y","c","m"][i%3])}}},
 salto:{n:10,c:12,fa:5,k:[[-.6,{}],[1,cop(CARGA3,{g:{sy:-.12,he:[118,159,-.02],ojo:"",pup:.7}})],[2,cop(FLY,{g:{vu:.8,sy:.12,dy:2,he:[130,123,.0],bo:.6,pup:.5,pi:{x:76,y:176,k:.94,a:.1,ab:.5},pd:{x:190,y:170,k:.9,a:-.1,ab:.5},ore:[.8,-.8]},m:{hc:.0,hv:.3,e:{ojos:"aprieta"}},fu:1.4})],
   [3.4,cop(FLY,{g:{dy:3,he:[132,121,.0],k:1.22,bo:.9,pup:.62,mi:[0,.8],pi:{x:48,y:126,a:-.62,k:.95,ab:1.35,cx:-4,cy:6},pd:{x:217,y:119,a:.62,k:.92,ab:1.35,cx:4,cy:6},pt:-14,pt2:4,ore:[-.4,.4]},m:{pe:[-1,-13],F:[-1,-23,.0],mI:{m:[-27,-17],s:-1,a:-2.2,go:[-4,-6],ve:1},mD:{m:[27,-17],s:1,a:-.9,go:[4,-6],ve:1}},cc:[120,150,9,92,176,11,58,192,12,34,184,12,18,200,10,10,214,4],cm:[150,150,9,188,168,11,216,172,12,236,158,12,244,170,10,252,188,4],cy:[150,162,9,186,190,10,212,206,10,230,200,9,244,212,4],fu:1.4}),"o"],
   [6,cop(FLY,{g:{dy:4,he:[132,120,.035],k:1.22,bo:1,pup:.62,mi:[0,.8],pi:{x:48,y:121,a:-.7,k:.95,ab:1.4,cx:-4,cy:6},pd:{x:217,y:114,a:.7,k:.92,ab:1.4,cx:4,cy:6},pt:-15,pt2:3,ore:[-.5,.5]},m:{pe:[-1,-13],F:[-1,-23,.07],mI:{m:[-27,-20],s:-1,a:-2.2,go:[-4,-6],ve:1},mD:{m:[27,-20],s:1,a:-.9,go:[4,-6],ve:1}},cc:[120,150,9,92,174,11,58,184,12,36,172,12,18,184,10,8,200,4],cm:[150,150,9,188,164,11,216,162,12,236,146,12,246,156,10,254,172,4],cy:[150,162,9,186,186,10,212,198,10,232,190,9,246,202,4],fu:1.4})],
   [7.2,cop(FLY,{g:{vu:.9,sy:.05,he:[130,124,.0],bo:.7,pup:.4,pi:{x:58,y:182,a:-.1,k:1.16,ab:1.3},pd:{x:204,y:178,a:.1,k:1.1,ab:1.3},ore:[.7,-.7]},m:{hv:1,e:{ojos:"aprieta"}},fu:1.4})],
   [8,cop(CARGA3,{g:{sy:-.14,he:[120,160,.0],ojo:"aprieta",bo:.3,ore:[1,-1],ai:[-6,3,0],ad:[7,3,0],pi:{x:44,y:211,k:1.22,am:1},pd:{x:204,y:210,k:1.32}},m:{ca:[0,5],pe:[-1,-15],F:[-1,-22,.0],e:{ojos:"aprieta",boca:"grita"}},cc:CC3,cm:CM3,cy:CY3}),"c"],[10,{}]],
  encima:function(V,p,t){var v,i;if(t>=2&&t<4){v=t-2;corona(V,132,[64,84][fl(v)],[54,24][fl(v)],v)}if(t>=8){v=t-8;corona(V,132,112,[80,42][fl(v)]||0,v);for(i=0;i<10;i++){var a=-PI*(i+.5)/10;gotas(V,[[cl(132+cos(a)*(84+v*22),6,258),cl(190+sin(a)*(52+v*18)+v*v*8,6,222),3.4-v,["c","m","y"][i%3]]])}}}},
 caja:{n:10,c:9,loop:1,pre:function(Z,t,E,p,T,s,f){dibCaja(Z,E,p,T,s,f,t);return true},k:[[0,{g:{he:[128,128,-.03],k:1.30,gi:-.25,ojo:"feliz",bo:.35,ore:[-.1,.1]},m:{ca:[0,36],pe:[0,-20],F:[0,-25,.0],hom:0,cur:0,hon:3,e:{ojos:"feliz",boca:"gato",giro:0},mI:null,mD:null},cc:[110,142,9,64,134,11,36,110,11,46,80,13,30,50,10,42,24,5],cm:[170,142,9,214,132,11,238,104,11,224,74,13,238,46,10,230,22,5],cy:[186,150,8,226,146,9,246,130,9,240,108,9,250,88,4],go:0}]],
  fn:function(p,t,u){var g=p.g,m=p.m,w=u*TAU;g.he[1]+=2.4*sin(w*2-.5);g.he[2]+=.07*sin(w);g.bo=.35+.18*mx(0,sin(w*2));g.ore=[-.1+.3*mx(0,sin(w-1)),.1-.5*mx(0,sin(w*2-2))];/* a ratos abre los ojos para presumir */if(t>=6&&t<8){g.ojo="";g.iz=g.de=1;g.pup=.8;g.mi=[-.2,.2]}gira3(p,w,8);m.ca[1]-=12*mx(0,sin(w-.6));m.F[2]+=.14*sin(w);m.F[0]+=3*sin(w)}},
 entra:{n:14,c:11,fa:7,k:[[0,{}],[3,{g:{sy:-.10,he:[120,158,-.05],iz:.1,de:.1,bo:-.1,ore:[1,-1]},m:{ca:[0,6],pe:[-4,-14],F:[-3,-21,-.14],hc:.6,e:{ojos:"duerme",boca:"gato"},mI:{m:[-29,12],go:[-6,5]},mD:{m:[30,8],go:[6,2]}},cr:[0,0,0],go:0}],
   [4,{g:{sy:-.10,he:[120,158,-.05],iz:1,de:1,pup:.12,bo:-.1,ore:[.6,-.6]},m:{ca:[0,6],pe:[-4,-14],F:[-3,-21,-.14],hc:.5,e:{ojos:"duerme",boca:"gato"},mI:{m:[-29,12],go:[-6,5]},mD:{m:[30,8],go:[6,2]}},cr:[.3,0,0],go:0},"c"],
   [6,{g:{sy:-.03,he:[120,155,-.05],iz:.8,de:.8,pup:.12,bo:.1,ore:[.2,-.2]},m:{ca:[0,4],pe:[-2,-17],F:[-3,-23,-.07],hc:.2,e:{ojos:"aprieta",boca:"gato"},mI:{m:[-29,9],go:[-6,5]},mD:{m:[30,5],go:[6,2]}},cr:[1,.62,.15],fu:1.4,go:0}],
   [7.6,{g:{sy:.02,he:[120,150,-.02],iz:1,de:1,pup:.16,bo:.5,ore:[-.2,.2]},m:{ca:[0,3],pe:[0,-18],F:[-1,-24,.0],hv:.4,e:{ojos:"aprieta",boca:"grita"}},cr:[1,1,.9],fu:1.5,go:0}],
   [9,{g:{sy:.08,he:[121,146,.0],gi:-.15,iz:1,de:1,bo:1.2,pup:.16,ore:[-.4,.4]},m:{ca:[0,3],pe:[0,-18],F:[0,-24,.0],hv:1,e:{ojos:"feliz",boca:"grita",vi:[0,-1]},mI:{m:[-24,-26],a:-2.0,s:-1,go:[-3,-6],ve:1},mD:{m:[24,-26],a:-1.1,s:1,go:[3,-6],ve:1}},cr:[1,1,1],fu:1.6,go:0}],
   [10.4,{g:{sy:.06,he:[121,147,.0],gi:-.2,iz:1,de:1,bo:1.05,pup:.2,ore:[-.3,.3]},m:{ca:[0,3],pe:[0,-18],F:[0,-24,.0],hv:.8,e:{ojos:"feliz",boca:"grita",vi:[0,-.6]},mI:{m:[-26,-20],a:-2.2,s:-1,go:[-4,-5],ve:1},mD:{m:[26,-20],a:-1,s:1,go:[4,-5],ve:1}},cr:[1,1,1],fu:1.4,go:0}],[13,{cr:[1,1,1]}]],
  fn:function(p,t){if(t>=4.5&&t<9){var q=fl(t)%2;p.g.he[0]+=q?1:-1}},
  pre:function(Z,t){if(t>=3)return false;/* la fase 2: la pintura se cierra sobre ellas y se apagan las luces */var k=t/2,P=cop(P2,{g:{sy:-.05*k-.02,ho:-6*k,he:[78,126+10*k,-.08],iz:1,de:1,pup:.7-.45*(t>1?1:0),bo:.2,ore:[.6*k,-.6*k],tl:{m:"F",x:66,y:212,k:.94}},m:{ca:[0,4+3*k],pe:[-4,-16],e:{ojos:t>1?"aprieta":"feliz",boca:"o"}},b:{a:PI+.42-.5*k},on1:0,on2:0,go:0}),z=[0,0],s=[0,1,2,3].map(function(){return[z,z,z]}),E0={n:12,PT:function(){return P},atras:function(O){if(t<2)ola(O,anillo2(132,150-14*k,122-34*k,30,11+3*k,PI,PI*2,t*.5),{fa:t*.3,l:-1,de:DEA2})},delante:function(V){if(t<2){ola(V,anillo2(132,176-20*k,122-34*k,28,13+4*k,0,PI,t*.5),{fa:t*.3,l:1,de:DEF2});ola(V,anillo2(132,120-14*k,108-30*k,22,10+4*k,0,PI,t*.5+.5),{fa:t*.3+.4,l:1,de:DEF2})}}};
   dib2(Z,E0,P,0,s,0,0);if(t>=2)apaga(Z,1,1);return true},
  encima:function(V,p,t){var i;if(t>=5&&t<8){var c=[[40,60],[232,60],[246,150]][fl(t)-5];chispa(V,c[0],c[1],11,"y");chispa(V,c[0]-13,c[1]+9,4,"c");chispa(V,c[0]+11,c[1]-10,3,"m")}if(t>=8.5&&t<12){var v=t-9;for(i=0;i<2;i++){var r=46+(mx(0,v)*14+i*18);[[PI*.76],[PI*.24]].forEach(function(c){onda(V,120,180,r,r*.8,5-v,i?"m":"c",4,0,[c[0]-.45,.9])})}for(i=0;i<14;i++){var a=i/14*TAU+.2,d=60+mx(0,v)*30;gotas(V,[[cl(130+cos(a)*d*1.2,6,258),cl(116+sin(a)*d,6,222),3.6-v*.8,["c","m","y"][i%3]]].filter(function(q){return q[2]>1}))}}},
  atras:function(V,p,t){if(t>=8.5&&t<12)for(var i=0;i<3;i++){var r=54+(t-9)*16+i*13;onda(V,130,116,r,r*.88,6-(t-9)*1.4,["c","m","y"][i],4,0)}},
  post:function(Z,p,t){if(t<4)apaga(Z,1,1);else if(t<5)apaga(Z,1);else if(t<7)apaga(Z,.6);else if(t<8&&fl(t)%2)apaga(Z,.6)}},
 ko:{n:12,c:7,k:[[-.5,{}],[.8,{g:{sy:-.08,sh:.4,he:[134,150,.20],gi:.1,ojo:"aprieta",bo:.8,ore:[1.1,-1.1],ai:[4,2,0],ad:[6,2,0]},m:{ca:[5,0],pe:[6,-17],F:[4,-22,.28],hv:.5,e:{ojos:"aprieta",boca:"grita"},mI:{m:[-24,-24],a:-2.1,s:-1,go:[-4,-5],ve:1},mD:{m:[30,-12],a:-.5,s:1,go:[6,-3],ve:1}},fu:.7,go:0}],
   [3,{g:{sy:-.06,he:[118,157,-.05],iz:.5,de:.5,pup:.5,bo:-.1,ore:[1,-1]},m:{ca:[0,4],pe:[-4,-16],F:[-4,-22,-.21],hc:.8,e:{ojos:"duerme",boca:"o"},mI:{m:[-28,15],a:2.6,go:[-6,4]},mD:{m:[29,14],a:.5,go:[6,4]}},cr:[.7,.6,.4],fu:.4,go:0}],[4.4,{g:{sy:-.14,he:[120,160,.0],ojo:"feliz",bo:-.1,ore:[1,-1]},m:{ca:[0,6],pe:[-2,-15],F:[-2,-21,.0],hc:1,e:{ojos:"feliz",boca:"gato"},mI:{m:[-28,14],a:2.6,go:[-6,4]},mD:{m:[29,13],a:.5,go:[6,4]}},cr:[.3,.2,.0],fu:.2,go:0}]],
  pre:function(Z,t){if(t<5)return false;koGatito(Z,t);return true},
  encima:function(V,p,t){if(t<2)[[40,150,7],[24,176,4],[60,116,5]].forEach(function(q,i){chispa(V,q[0]-t*4,q[1]-t*3,q[2]-t*2,i%2?"y":"w")});if(t>=2)[[40,90],[230,80],[240,150]].forEach(function(c,i){polvo(V,c[0],c[1]-(t-2)*12,12-(t-2)*2.4,3,"v")});if(t>=4)nubeP(V,132,150,.62)},
  post:function(Z,p,t){if(t>=2&&t<4&&fl(t)%2)apaga(Z,.6)}}
});
/* nubota de peluche: k tamaño */
function nubeP(K,cx,cy,k){if(k<=0)return;[[-74,30,30],[74,28,30],[-46,-6,34],[48,-8,34],[0,-34,36],[-20,40,34],[30,42,34],[0,8,44]].forEach(function(q,i){polvo(K,cx+q[0]*k,cy+q[1]*k,q[2]*k,i%3===1?2:3,i%2?"v":"b")})}
/* final: el gatote quedó en gatito y Mia lo abraza sentada en el piso */
function koGatito(Z,t){var v=t-5,br=.5-.5*cos((t-7)*1.4),K=new Capa(),V=new Capa(),i;
 if(t>=6){var P=cop(P3,{m:{hc:1,hv:0}}),jo=cl((t-6)/1.4,0,1),y0=Math.round(4*(1-jo)*(1-jo)*0),ca=[134,203+y0],pe=[132,Math.round(182-br*1.2)],an=t>=9?.07:-.07,F=marco(pe[0]-3,pe[1]-27,an,1),fe=t>=8;
  var gx=pe[0]-14,gy=pe[1]+14;
  var J={ca:ca,pe:pe,F:F,hom:-.05,cur:1,anc:9.6,ropa:3,ff:.1*br,e:{ojos:"feliz",boca:fe?"rie":"gato",giro:-.4,vi:[0,.2],ore:[t===8?.7:0,t===9?-.7:0]},pelo:pelosM(HC3,HC3,0,[F.x,F.y],[[0,0],[0,0],[0,0]],{on:1.5,t:t/12}).map(function(q){q[1]=mn(q[1],220);return q}),
   piernas:[{o:[4,0],r:[154,200],p:[167,208],a:-1.0,es:1,b:-.2},{o:[-4,0],r:[112,201],p:[101,209],a:1.0,es:-1}],falda:[98,208,132,220,170,208],trenza:[F.x+14,F.y+12,4.4,F.x+20,F.y+26,5.4,F.x+22,F.y+40,5.4,F.x+26,F.y+52,4.2],nt:5,pt:3,am:.1,
   mI:{m:[pe[0]-22,pe[1]+17],s:-1,a:.4,t:null,frente:1,l1:15,l2:15},mD:{m:[gx+17,gy-9],s:1,a:2.8,t:null,frente:1,l1:15,l2:15}};
  J.mI.fr2=function(e){};J.mD.fr2=function(e){};
  /* gatito atigrado: del tamaño que siempre fue */
  J.eExtra=null;var M=mia(Z,J);M.poner();var G=new Capa(),kF=marco(gx,gy,-.10,.44),D0=function(x,y){return[x,y]};
  G.pinta(mask(pelo([gx-10,gy+8,0,0, gx+12,gy+6,0,0, gx+24,gy+14,2,.5, gx+25,gy+24,2,.5, gx+10,gy+29,2,0, gx-8,gy+28,2,-.4, gx-14,gy+18,2,-.5],9)),function(x,y){return m8((fl((x-gx+60)/5)%3===0&&y<gy+20)?"r":"g",x<gx+2?4:y>gy+22?2:3)},{som:1});
  var ti=sin(t*1.5),R=cinta([gx+22,gy+22,3.4,gx+34,gy+22-2*ti,3.4,gx+42,gy+12-3*ti,3,gx+40+3*ti,gy+2-3*ti,2],6);G.pinta(mask(R.p),function(x,y){var c=R.uv(x,y);return m8((c[0]*7)%2<.8?"r":"g",c[1]<0?4:3)},{som:1});
  cabeza(G,kF,{izq:0,der:0,ojo:"feliz",giro:-.3,boca:0,ore:[t===9?.8:0,t===10?-.8:0]});[[-9,27],[3,28]].forEach(function(q){pataF(G,gx+q[0],gy+q[1]-(t%2&&q[0]<0?1:0),.42,{})});
  G.lin(cur([gx-13,gy+14,gx,gy+17,gx+12,gy+13],0,6),"c",4,2,{on:1});G.pinta(mask(eli(gx-1,gy+18.5,2.6,2.6,0,12)),function(x,y){return m8("y",x+y<gx+gy+17?5:3)},{});Z.capa(G);
  var E2=new Capa();guante(E2,gx-15,gy+17,1.0,.9,0);var ca2=2.4*sin(t*1.9);guante(E2,gx+9+ca2,gy-11-ab(ca2)*.4,2.95,.9,0);Z.capa(E2)}
 nubeP(V,132,le(150,132,mn(1,v/3)),[1.0,.86,.5,.22][fl(v)]||0);if(t>=6&&t<9)for(i=0;i<8;i++){var a=i/8*TAU+.3,d=60+(t-6)*22;polvo(V,132+cos(a)*d,150+sin(a)*d*.7,9-(t-6)*2.6,3,i%2?"v":"b")}
 if(t>=8)suben(V,[[104,128,50,.1],[160,134,54,.55]],(t-8)/6+.15);if(t>=7)[[46,190,"c"],[218,182,"m"],[204,120,"y"]].forEach(function(q,i){chispa(V,q[0],q[1]-(t-7)*3,(t+i)%3+1,q[2])});Z.capa(V)}
var DIB3=pieza(3,ES3,P3,asi3,gui3,dib3);
/*@F3fin*/
/*@REG*/
function LISTO(fn){return function(st,f,n){var Z=hoja();fn(Z,st,f,n);return Z.lienzo()}}
TALLER.mia={fases:[[DIB1,ES1],[DIB2,ES2],[DIB3,ES3]].map(function(q,i){var t=tablas(q[1]);return{cara:[[161,49],[131,34],[119,47]][i],w:W,h:H,ox:132,oy:224,nf:t.nf,cps:t.cps,vuelta:t.vu,u:[15,23,22][i],dibuja:LISTO(q[0])}})};
})();
