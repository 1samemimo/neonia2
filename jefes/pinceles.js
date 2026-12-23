/* PINCELES de NEONIA para el taller de jefes: B.E, B.PG, B.MC… (los mismos del juego). Luz arriba a la izquierda. */
var B=(function(){"use strict";
var TAU=Math.PI*2,PI=Math.PI,RD=PI/180,flat=PX.flat,sin=Math.sin,cos=Math.cos,rd=Math.round,ab=Math.abs,mx=Math.max,mn=Math.min,pw=Math.pow;
function cl(v,a,b){return v<a?a:v>b?b:v}
/* luz en planos, como Nova: sombra, base y un solo brillo por material */
function tn(v){PX.lv(v>.74?3+(v-.74)/.26:v>.02?2+(v-.02)/.72:mx(.4,1+(v+.6)/.62));return v>.74?3:v>.02?2:1}
function sph(cx,cy,rx,ry,b){b=b||0;return function(x,y){var nx=(x-cx)/rx,ny=(y-cy)/ry,d=nx*nx+ny*ny;if(d>1){var k=1/Math.sqrt(d);nx*=k;ny*=k;d=1}return tn(-.52*nx-.62*ny+.58*Math.sqrt(1-d)+b)}}
function cyl(cx,rx,y0,y1,b){b=b||0;return function(x,y){var nx=mx(-1,mn(1,(x-cx)/rx)),v=(y-y0)/((y1-y0)||1);return tn(-.52*nx+.58*Math.sqrt(1-nx*nx)+.18-v*.42+b)}}
/* el material se nombra por su tono base: la rampa y la tinta las pone el motor */
function MT(t){return t[2]}
/* ---------- pinceles con volumen ---------- */
function E(s,x,y,rx,ry,m,b,op){return s.ell(x,y,rx,ry,m,sph(x,y,rx,ry,b||0),op)}
function F(s,x,y,rx,ry,m,t,op){op=op||{};if(op.nol==null)op.nol=1;return s.ell(x,y,rx,ry,m,flat(t),op)}
function RC(s,x,y,w,h,m,b,op){return s.rect(x,y,w,h,m,cyl(x+w/2,w/2,y,y+h,b||0),op)}
function PL(s,p,m,b,op){var a=1e9,c=-1e9,d=1e9,e=-1e9;for(var i=0;i<p.length;i+=2){a=mn(a,p[i]);c=mx(c,p[i]);d=mn(d,p[i+1]);e=mx(e,p[i+1])}return s.poly(p,m,sph((a+c)/2,(d+e)/2,(c-a)/2*1.1,(e-d)/2*1.1,b||0),op)}
function PG(s,p,m,t,op){return s.poly(p,m,typeof t==="function"?t:flat(t),op)}
function T(s,x1,y1,x2,y2,r1,r2,m,b,op){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6,R=mx(r1,r2),q=sph(0,0,1,1,b||0),nx=0,ny=0,nr=1;
 return s.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;t=t<0?0:t>1?1:t;nx=x-x1-dx*t;ny=y-y1-dy*t;nr=r1+(r2-r1)*t;return nx*nx+ny*ny<=nr*nr},[mn(x1,x2)-R-1,mn(y1,y2)-R-1,mx(x1,x2)+R+1,mx(y1,y2)+R+1],m,function(){return q(nx/nr,ny/nr)},op)}
function LN(s,x1,y1,x2,y2,r,c,op){op=op||{};op.fx=1;if(op.nol==null)op.nol=1;return s.cap(x1,y1,x2,y2,r,c,null,op)}
function FX(s,x,y,w,h,c,op){op=op||{};op.fx=1;op.nol=1;return s.rect(x,y,w,h,c,null,op)}
function dir(a){return[sin(a*RD),cos(a*RD)]}
/* lienzo cuyos pixeles sueltos heredan la capa de abajo: así una pestaña no recibe contorno ni sombra ajena */
function lienzo(w,h,pal){var s=new PX.S(w,h,pal),d=PX.S.prototype.dot;s.dot=function(x,y,m,t,nol){var X=Math.floor(x+this.ox),Y=Math.floor(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return this;var i=Y*this.w+X,l=this.m[i]?this.l[i]:0,o=this.m[i]?this.o[i]:0;d.call(this,x,y,m,t,nol);this.l[i]=l;if(nol)this.o[i]=o;return this};return s}
function P0(s,x,y,c){return s.dot(rd(x),rd(y),c,null,1)}
/* mechón: curva suave por puntos [x,y,r,...] con hebras y banda de brillo. sh=[desde,hasta] a lo largo · hb: hebras */
function MC(s,p,m,b,op,sh,hb){var n=p.length/3,X=[],Y=[],R=[],i,j,D=5;b=b||0;
 function g(k,o){return p[cl(k,0,n-1)*3+o]}
 for(i=0;i<n-1;i++)for(j=0;j<D+(i===n-2?1:0);j++){var t=j/D,t2=t*t,t3=t2*t;[X,Y].forEach(function(L,o){var a=g(i-1,o),q=g(i,o),c=g(i+1,o),d=g(i+2,o);L.push(.5*(2*q+(c-a)*t+(2*a-5*q+4*c-d)*t2+(3*q-a-3*c+d)*t3))});R.push(g(i,2)+(g(i+1,2)-g(i,2))*t)}
 var L=X.length,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(i=0;i<L;i++){x0=mn(x0,X[i]-R[i]);x1=mx(x1,X[i]+R[i]);y0=mn(y0,Y[i]-R[i]);y1=mx(y1,Y[i]+R[i])}
 var gx=Math.floor(x0)-1,gy=Math.floor(y0)-1,gw=Math.ceil(x1)-gx+2,gh=Math.ceil(y1)-gy+2,B=new Float32Array(gw*gh).fill(9),V=new Float32Array(gw*gh),W=new Float32Array(gw*gh),U=new Float32Array(gw*gh),Q=new Float32Array(gw*gh);
 for(i=0;i<L-1;i++){var dx=X[i+1]-X[i],dy=Y[i+1]-Y[i],l2=dx*dx+dy*dy||1e-6,ll=Math.sqrt(l2),M=mx(R[i],R[i+1]),ax=Math.floor(mn(X[i],X[i+1])-M),bx=Math.ceil(mx(X[i],X[i+1])+M),ay=Math.floor(mn(Y[i],Y[i+1])-M),by=Math.ceil(mx(Y[i],Y[i+1])+M);
  for(var yy=ay;yy<=by;yy++)for(var xx=ax;xx<=bx;xx++){var px=xx+.5,py=yy+.5,t=((px-X[i])*dx+(py-Y[i])*dy)/l2;t=t<0?0:t>1?1:t;var ex=px-X[i]-dx*t,ey=py-Y[i]-dy*t,r=R[i]+(R[i+1]-R[i])*t,d=(ex*ex+ey*ey)/(r*r),k=(yy-gy)*gw+xx-gx;if(d<=1.0001&&d<B[k]){B[k]=d;V[k]=(-.52*ex-.62*ey)/r;W[k]=(ey*dx-ex*dy)/ll/r;U[k]=(i+t)/(L-1);Q[k]=r}}}
 var h=0,de=op&&op.de||-9,ha=op&&op.a||9;return s.fill(function(x,y){h=(Math.floor(y)-gy)*gw+Math.floor(x)-gx;if(!(B[h]<2))return false;var c=U[h]-.05*ab(W[h]);return c>=de&&c<=ha},[x0-1,y0-1,x1+1,y1+1],m,
 function(){var v=V[h]+.58*Math.sqrt(mx(0,1-B[h]))+b,w=W[h],u=U[h],r=Q[h];if(sh&&u>sh[0]&&u<sh[1]&&ab(w)<.7)v+=.5;var q=tn(v);if(hb&&r>2.4){var z=w*hb+7.5;z-=Math.floor(z);if(z*r/hb<1.05&&q>0)q--}return q},op)}
/* falda con pliegues: q=[c,y0,y1,w0,w1,vaivén,fase,nPliegues,onda] */
function zz(v){v=v/TAU+.25;v-=Math.floor(v);return v<.5?v*4-1:3-v*4}
function falda(s,q,m,b,op){var c=q[0],y0=q[1],y1=q[2],w0=q[3],w1=q[4],sh=q[5],ph=q[6],k=q[7],es=q[8];function U(x,y){var v=(y-y0)/(y1-y0);return(x-c-sh*v*v)/(w0+(w1-w0)*pw(mx(0,v),.6))}
 return s.fill(function(x,y){if(y<y0)return false;var u=U(x,y);return u>=-1&&u<=1&&y<=y1-4*u*u+es*zz(u*k+ph)},[c-w1-ab(sh)-3,y0-1,c+w1+ab(sh)+3,y1+es+2],m,function(x,y){var u=U(x,y),v=(y-y0)/(y1-y0),f=zz(u*k+ph+1.1);return tn(.34-u*.34+f*.5*(.35+v*.65)-v*.12+(b||0))},op)}
/* vuelo de falda en planos limpios: pliegue oscuro que se abre hacia abajo, base y un plano de luz del lado izquierdo */
function vuelo(s,q,m,op,b){var c=q[0],y0=q[1],y1=q[2],w0=q[3],w1=q[4],sh=q[5],ph=q[6],k=q[7],es=q[8];b=b||0;function U(x,y){var v=(y-y0)/(y1-y0);return(x-c-sh*v*v)/(w0+(w1-w0)*pw(mx(0,v),.6))}
 return s.fill(function(x,y){if(y<y0)return false;var u=U(x,y);return u>=-1&&u<=1&&y<=y1-4*u*u+es*zz(u*k+ph)},[c-w1-ab(sh)-3,y0-1,c+w1+ab(sh)+3,y1+es+2],m,function(x,y){var u=U(x,y),v=(y-y0)/(y1-y0),g=zz(u*k+ph),t=g<-1+.85*v?1:g>.3-.2*v&&u<.3&&v>.12?3:2;if(u>.66&&t>1)t--;return cl(t+b,0,4)},op)}
/* orilla de la falda: una sola cinta de color, sin puntitos */
function orla(s,q,up,c1,gr){var w=q[4];for(var x=-w;x<=w;x+=.5){var u=x/w,y=q[2]-4*u*u+q[8]*zz(u*q[7]+q[6])-up,X=q[0]+q[5]+x;for(var j=0;j<(gr||1);j++)if(s.has(X,y-j))s.dot(X,y-j,c1,null,1)}}
/* tajo de barrido: media luna que nace en punta y engorda hacia donde va el golpe */
function tajo(s,x,y,r,g,a0,a1,c1,c2,c3){var d=a1<a0?-1:1,A=ab(a1-a0);function fr(X,Y){var q=Math.atan2(Y-y,X-x),k=(q-a0)*d;while(k<-.3)k+=TAU;while(k>TAU-.3)k-=TAU;return k/A}
 s.fill(function(X,Y){var k=fr(X,Y);if(k<0||k>1)return false;var h=Math.hypot(X-x,Y-y),w=g*pw(k,.7);return h<=r&&h>=r-w},[x-r-1,y-r-1,x+r+1,y+r+1],c1,null,{fx:1,nol:1,nocast:1});
 s.fill(function(X,Y){var k=fr(X,Y);if(k<.25||k>1)return false;var h=Math.hypot(X-x,Y-y),w=g*pw(k,.7);return h<=r-w*.12&&h>=r-w*.62},[x-r-1,y-r-1,x+r+1,y+r+1],c2,null,{fx:1,nol:1,nocast:1});
 if(c3)s.fill(function(X,Y){var k=fr(X,Y);if(k<.5||k>1)return false;var h=Math.hypot(X-x,Y-y),w=g*pw(k,.7);return h<=r-w*.2&&h>=r-w*.42},[x-r-1,y-r-1,x+r+1,y+r+1],c3,null,{fx:1,nol:1,nocast:1})}
/* gota y mancha de pintura de luz */
function gota(s,x,y,r,m){s.fill(function(X,Y){var dx=X-x,dy=Y-y;if(dy<0)return ab(dx)<r*(1+dy/(r*2.6));return dx*dx+dy*dy<=r*r},[x-r-1,y-r*2.8,x+r+1,y+r+1],m,function(X,Y){return X<x&&Y<y+r*.3?3:2},{ink:"go"})}

return {cl:cl,tn:tn,sph:sph,cyl:cyl,MT:MT,E:E,F:F,RC:RC,PL:PL,PG:PG,T:T,LN:LN,FX:FX,dir:dir,lienzo:lienzo,P0:P0,MC:MC,zz:zz,falda:falda,vuelo:vuelo,orla:orla,tajo:tajo,gota:gota};
})();
