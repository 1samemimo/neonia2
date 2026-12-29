/* BICHOS DEL CINE DE MEDIANOCHE · palomito, claqueta, extra (y sus cinco trajes), rollo, butaca */
(function(){"use strict";
var Lz=MB.Lz,cl=MB.cl,mz=MB.mz,md=MB.md,hh=MB.hh,sp=MB.sp,mv=MB.mv,tr3=MB.tr3,tubT=MB.tubT,luzT=MB.luzT,claves=MB.claves,suma=MB.suma,TAU=MB.TAU,PI=MB.PI,RD=MB.RD,sin=Math.sin,cos=Math.cos,ab=Math.abs,mx=Math.max,mn=Math.min,fl=Math.floor,rd=Math.round;
var R=CB.R,ojo=CB.ojo,pata=CB.pata,paso=CB.paso,brinco=CB.brinco,sigue=CB.sigue,dientes=CB.dientes,bola=CB.bola,nuevo=CB.nuevo;
function reg(id,w,h,ox,oy,nf,cps,f,o){var F={w:w,h:h,ox:ox,oy:oy,nf:nf,cps:cps,dibuja:function(st,k,n){var L=nuevo(w,h,ox,oy);window.__an=null;f(L,st,k,n);if(L.an)window.__an=L.an;return L.sal()}};for(var k in o||{})F[k]=o[k];TALLER[id]={fases:[F]}}

/* ═════════ AYUDAS DE ESTE ARCHIVO ═════════ (las primeras son las mismas de calle.js, para que todo salga de la misma mano) */
function art(x0,y0,a,sx,sy){a=a||0;sx=sx||1;sy=sy||1;var c=cos(a),s=sin(a),Q=function(x,y){return[x0+x*sx*c-y*sy*s,y0+x*sx*s+y*sy*c]};Q.po=function(A){return mv(A,x0,y0,a,sx,sy)};Q.iv=function(x,y){var X=x-x0,Y=y-y0;return[(X*c+Y*s)/sx,(Y*c-X*s)/sy]};return Q}
function ojop(L,x,y,w,h,o){o=o||{};o.mx=o.mx||0;o.pw=o.pw||2;o.ph=o.ph||2;x=rd(x);y=rd(y);var g=ojo(L,x,y,w,h,o),ce=o.ce||0;if(ce>.86)return g;var al=mx(1,rd(h*(1-ce))),y0=y+rd((h-al)*.55),ph=mn(al,o.ph);L.rec(cl(x+rd((w-o.pw)/2+o.mx),x,x+w-o.pw),cl(y0+rd((al-ph)/2+(o.my||0)),y0,y0+al-ph),o.pw,ph,R.OJO,0,{en:g});return g}
var KO=[["##....","..##..","....##","....##","..##..","##...."],["#...","###.",".###","###.","#..."]];
function nock(L,x,y,k,d){var F=KO[k>2.1?0:1],w=F[0].length,h=F.length,g=++L.n,X=rd(x-w/2),Y=rd(y-h/2),i,j;for(j=-2;j<h+2;j++)for(i=-2;i<w+2;i++){var e=(i<-1||i>w)+(j<-1||j>h);if(e>1||e&&((i<0||i>w-1)&&(j<0||j>h-1)))continue;var c=F[j]&&F[j][d<0?w-1-i:i];L.pt(X+i,Y+j,R.OJO,e||c==="#"?0:2,{g:g})}}
var CEN=MB.CEN,ORO=["#5c2a10","#b8701c","#ffc93a","#fff0a0","#ffffff"];
function estre(L,x,y,n,Ra){Ra=Ra||CEN;x=rd(x);y=rd(y);for(var i=-n;i<=n;i++){var t=ab(i)>1?1:2;L.pt(x+i,y,Ra,t,{fx:1});L.pt(x,y+i,Ra,t,{fx:1})}if(n>2)L.pts([x-2,y-2,x+2,y-2,x-2,y+2,x+2,y+2],Ra,1,{fx:1});L.rec(x-1,y-1,3,3,Ra,3,{fx:1});L.pt(x,y,Ra,4,{fx:1})}
function gotas(L,A,Ra){(A||[]).forEach(function(z){if(z[2]<1.2)L.rec(rd(z[0]),rd(z[1]),z[2]<.9?1:2,z[2]<.9?1:2,Ra,4,{fx:1});else L.ell(z[0],z[1],z[2],z[2],Ra,function(x,y){return x<z[0]&&y<z[1]?5:3},{fx:1})})}
function nubes(L,A,Ra){(A||[]).forEach(function(z){L.ell(z[0],z[1],z[2],z[2]*.86,Ra||R.HUM,function(x,y){return y<z[1]-z[2]*.1&&x<z[0]+z[2]*.4?4:3},{fx:1})})}
/* puntos sueltos a lista plana */
function pl(){for(var o=[],i=0;i<arguments.length;i++)o.push(arguments[i][0],arguments[i][1]);return o}
/* par de ojos con el centro de cada uno; o.x_ los noquea, o.su los pone de susto */
function parpado(L,g,x,y,w,n,Ra,t){x=rd(x);y=rd(y);for(var j=-1;j<n;j++)for(var i=-1;i<=w;i++){if(j<0&&(i<1||i>w-2))continue;L.pt(x+i,y+j,Ra,j===n-1?0:t==null?3:t,{g:g})}}
function par(L,p,q,w,h,o,pa,pt){o=o||{};var k=w>5&&q[0]-p[0]>=9.4?3:2;if(o.x_){nock(L,p[0],p[1],k,1);nock(L,q[0],q[1],k,-1);return}
 [[p,0],[q,1]].forEach(function(z){var X=z[0][0]-w/2,Y=z[0][1]-h/2,g=(o.su?ojop:ojo)(L,X,Y,w,h,{ce:o.ce,mx:o.mx==null?(w%2?.4:1):o.mx,my:o.my,en:o.en,iz:z[1],pa:pa,pt:pt,pw:o.pw||2,ph:o.ph||(o.su?2:h>5?4:3)});if(o.fl)parpado(L,g,X,Y,w,o.fl,pa,pt)})}
/* hilera de muelas cuadradas, parejas aunque la cara se ladee */
function muelas(L,p,n,an,w,h,Ra,t,op){for(var i=0;i<n;i++)L.rec(rd(p[0])+i*(w+1),rd(p[1]+i*(w+1)*Math.tan(an||0)),w,h,Ra||R.DIE,t==null?2:t,op||{})}
function rayas(L,A,Ra,t){(A||[]).forEach(function(z){L.ln(z,Ra||R.AMA,t==null?4:t,{fx:1})})}
function granos(L,A,Ra,t){(A||[]).forEach(function(z){L.rec(rd(z[0]),rd(z[1]),z[2],z[2],Ra,t,{fx:1})})}


/* cachetes, tenis y guantes: lo que comparten */
function tenis(L,x,y,a,Ra,t){var Q=art(x,y,a||0);L.cur(Q.po([-2.6,-3.4,.8,-3.6,2,-2.2,4.6,-1.4,4.8,.4,-3,.4]),Ra||R.ROJ,function(X,Y){return Y<Q(0,-2)[1]?(t?4:3):(t?3:2)},{});L.ln(pl(Q(-2.8,.2),Q(4.6,.2)),R.BLA,t?4:2,{})}
function guante(L,x,y,r,t){return L.ell(x,y,r||2.5,r||2.4,R.BLA,function(X,Y){return Y>y+.8?2:t?4:3})}
/* ═════════ PALOMITO ═════════ grano de maíz que aguanta la respiración para no tronar: ya se le salió una palomita y no le ha dicho a nadie */
var PAM=["#7a4a2c","#c98f4c","#ecd29a","#fff3d0","#ffffff"];
function palomita(L,x,y,r,se,op){var B=[[-.62,.16,.62],[.6,.2,.6],[-.1,-.55,.72],[.05,.45,.6]],i,g=++L.n,o={g:g,li:0};if(op)for(i in op)o[i]=op[i];B.forEach(function(b,k){var a=(se||0)*1.7,c=cos(a),s=sin(a),X=x+(b[0]*c-b[1]*s)*r,Y=y+(b[0]*s+b[1]*c)*r;L.ell(X,Y,b[2]*r,b[2]*r*.94,PAM,function(u,v){var q=-.55*(u-X)-.75*(v-Y);return q>b[2]*r*.32?4:q>-b[2]*r*.42?3:2},o)});L.rec(rd(x-.8),rd(y-.2),r>3?2:1,2,PAM,1,{en:g})}
function palomito(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,ca=E.ca||0,Q=art(x0,y0-5,a,sx,sy),Ra=ca>1?R.NAR:R.AMA,g,p,q,i,pf=E.pf||[0,0],pn=E.pn||[0,0],o=E.oj||{},m=E.ma;
 /* pie y brazo de atrás */
 p=Q(3.4,-1);pata(L,p[0],p[1],x0+3.6+pf[0]*5,-2-pf[1]*4,6.4,1.5,1.3,R.CAF,1,1);tenis(L,x0+3.6+pf[0]*5,-.6-pf[1]*4,-pf[1]*.4,R.ROJ,0);
 p=Q(8,-9);q=Q(m[2],m[3]);L.tubo([p[0],p[1],1.4,(p[0]+q[0])/2+1.4,(p[1]+q[1])/2+1.6,1.3,q[0],q[1],1.3],R.CAF,1);if(E.at)guante(L,q[0],q[1],2.6,0);
 /* palomitas que ya se le salieron: van detrás de la punta */
 (E.pe||[]).forEach(function(z){var u=Q(z[0],z[1]);palomita(L,u[0],u[1],z[2],z[3])});
 /* grano */
 var k=E.infl||0;p=Q(0,-10);g=L.cur(Q.po([-9.2-k,-1.8,-11.4-k*1.6,-7.8,-9.2-k,-14.4,-4.6,-19.8,.4,-25.4,5,-20,9.4+k,-14.2,11.6+k*1.6,-7.6,9.4+k,-1.6,5,.4,-5,.4]),Ra,bola(p[0]-1,p[1]+1,12.6,13.4,.04,4),{});
 L.f(function(X,Y){var v=Q.iv(X,Y);return v[1]<-20.6+(md(fl(v[0]+20),4)<2?1.4:0)},[x0-18,-60,x0+18,-6],PAM,function(X,Y){var v=Q.iv(X,Y);return v[0]<0?4:3},{en:g});
 q=Q(-6.2,-13.4);L.ell(q[0],q[1],1.5,2.6,Ra,5,{en:g});q=Q(-8.6,-8.4);L.ell(q[0],q[1],.9,1.4,Ra,5,{en:g});
 /* calor en los cachetes */
 [[-5.4,-6.2],[8.6,-6.2]].forEach(function(z){q=Q(z[0],z[1]);L.ell(q[0],q[1],2.6+k*.5,1.9+k*.5,R.ROJ,ca>1?3:4,{en:g})});
 if(k>.4)[[-10.6-k,-6.4],[11-0+k,-6.4]].forEach(function(z,i){q=Q(z[0],z[1]);L.ell(q[0],q[1],3+k,3+k,Ra,bola(q[0],q[1],3.4+k,3.4+k,i?-.1:.2,4),{sb:0})});
 /* cara de «no pasa nada» */
 p=Q(-2.4,-12.4);q=Q(6,-12.4);par(L,p,q,6,o.gr?8:7,o,Ra,3);
 if(!o.x_){var c1=Q(-5,-17.6+(o.ce||0)),c2=Q(-1,-18.8+(E.cj||0)),c3=Q(4.6,-18.8+(E.cj||0)),c4=Q(8.4,-17.4+(o.ce||0));L.ln(pl(c1,c2),R.CAF,0,{en:g,g:2});L.ln(pl(c3,c4),R.CAF,0,{en:g,g:2})}
 if(E.bo){q=Q(1.8,-4.4);L.ell(q[0],q[1],2.8,2.6*E.bo,R.BOC,function(X,Y){return Y>q[1]+1?3:1},{})}else if(!E.at){q=Q(1.8,-5);L.ln([q[0]-3,q[1]+.6,q[0]-1.4,q[1]-.6,q[0]+.2,q[1]+.6,q[0]+1.8,q[1]-.6,q[0]+3.2,q[1]+.6],R.CAF,0,{en:g})}
 /* pie y brazo de adelante */
 p=Q(-3.6,-1);pata(L,p[0],p[1],x0-3.4+pn[0]*5,-2-pn[1]*4,6.4,1.7,1.4,R.CAF,2,1);tenis(L,x0-3.4+pn[0]*5,-.6-pn[1]*4,-pn[1]*.4,R.ROJ,1);
 p=Q(-8.4,-8.4);q=Q(m[0],m[1]);L.tubo([p[0],p[1],1.5,(p[0]+q[0])/2-1,(p[1]+q[1])/2+2,1.4,q[0],q[1],1.4],R.CAF,luzT(0));guante(L,q[0],q[1],2.8,1);
 if(!E.at){q=Q(m[2],m[3]);guante(L,q[0],q[1],2.4,1)}
 L.an=Q(.4,-26);gotas(L,(E.go||[]).map(function(z){var u=Q(z[0],z[1]);return[u[0],u[1],z[2]]}),R.CIA);granos(L,E.mi,PAM,3);rayas(L,E.ra,R.AMA,4)}
reg("palomito",64,56,31,51,{run:8,tele:5,hit:2},{run:13,tele:12,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 if(st==="run")E={y:-b*3,sy:.94+.08*b,sx:1.05-.07*b,a:w*.1,pn:paso(u),pf:paso(u+.5),ma:[-1.4,-4.2+w*.4,4.8,-4+w*.4],ca:0,infl:.25+.2*b,pe:[[5.4+sigue(u*2,.2,.6),-24.6,3.4,.3]],oj:{mx:f<4?1.4:-.6,my:f%4===3?-1:0,gr:1,ce:f===6?.8:0,pw:3,ph:4},go:[[-11.5-md(f*1.4,5),-20+md(f*2,8),1.3],[13+md(f*1.2+2,5),-18+md(f*2+4,8),1.3]]};
 else if(st==="tele"){var j=[0,0,0,.9,-.9][f],q=[.7,1.2,1.7,2.3,2.5][f];E={x:j,y:0,sy:[.92,1,1.05,1.1,1.08][f],sx:[1.06,1.02,1.04,1.08,1.11][f],a:j*.04,pn:[-.5,0],pf:[.7,0],ma:[-2.6-q*.3,-4.4,5.6+q*.3,-4.2],ca:f>1?2:1,infl:q,cj:-1,pe:[[5.4,-24.8,3.4+q*.5,.3],[-4.6,-23.6,1+q*1.2,1.2],[.8,-28.6,q*1.5,2.1],[10.6,-20.4,q*1.1,.8],[-9.8,-19.4,q*1,1.9]].slice(0,2+mn(3,f)),oj:{gr:1,su:f>1,ce:f===0?.3:0,mx:f===3?1:f===4?-1:0,pw:2,ph:3},ra:f>2?[[-19,-30,-22-j*2,-33],[19,-30,22-j*2,-33],[0,-40+j,0,-43]]:[],go:[[-14,-24-f,1.4],[15,-22-f*1.4,1.4]]}}
 else E=[{x:-3,y:-3,a:-.34,sy:.88,sx:1.12,pn:[.8,.8],pf:[1.3,1],ma:[-14,-14,13,-15],infl:0,bo:1,pe:[[-1,-27,3.4,1]],oj:{x_:1},mi:[[12,-34,2],[17,-27,3],[-17,-28,2]]},{x:-1.6,y:-.6,a:-.16,sy:.96,sx:1.05,pn:[.2,0],pf:[.8,.2],ma:[-12,-9,12,-10],infl:.2,bo:.6,pe:[[3,-26,3.4,.6]],oj:{x_:1},mi:[[20,-18,2],[-20,-16,2]]}][f];
 palomito(L,E)},{cy:19});

/* ═════════ CLAQUETA ═════════ pizarra de director con mandíbula: muerde con su propia tapa y grita ¡corte! */
function claqueta(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,Q=art(x0,y0-7,a,sx,sy),T,g,p,q,i,ap=E.ap||0,o=E.oj||{},pf=E.pf||[0,0],pn=E.pn||[0,0],A;
 p=Q(5,0);pata(L,p[0],p[1],x0+5+pf[0]*5.4,-2.4-pf[1]*4.4,8.6,1.6,1.4,R.CAF,1,1);tenis(L,x0+5+pf[0]*5.4,-.6-pf[1]*4.4,-pf[1]*.5,R.AMA,0);
 /* la garganta entre las dos tapas */
 A=-ap;T=art(Q(-12,-18.6)[0],Q(-12,-18.6)[1],a+A,sx,sy);
 if(ap>.14){L.poly(pl(Q(-11,-18),T(1,-1),T(23,-1),Q(12.4,-18)),R.BOC,function(X,Y){return Y>Q(0,-20.6)[1]?2:1},{});if(ap>.4){p=Q(-4,-18);q=E.le||[15,-23];q=Q(q[0],q[1]);L.tubo([p[0],p[1],3,(p[0]+q[0])/2,(p[1]+q[1])/2-1.6,2.8,q[0],q[1],2.1],R.LEN,luzT(0,3,2,1))}}
 /* pizarra */
 g=L.poly(Q.po([-13,-18.4,13,-18.4,13.6,.4,-13.4,.4]),R.AZU,function(X,Y){var v=Q.iv(X,Y);return v[1]>-1.6?0:v[0]<-10?2:1},{});
 L.poly(Q.po([-13.2,-1.8,13.4,-1.8,13.4,.4,-13.4,.4]),R.CAF,function(X,Y){return Q.iv(X,Y)[1]<-.6?3:2},{en:g});
 [[-10.6,-4.4,5],[-3.6,-4.4,4],[3.6,-4.4,7.4]].forEach(function(z){L.ln(pl(Q(z[0],z[1]),Q(z[0]+z[2],z[1])),R.BLA,z[2]>5?3:2,{en:g})});
 p=Q(8.4,-15.4);L.ln(pl(Q(6.6,-14.6),Q(9.8,-15.6)),R.BLA,1,{en:g});
 /* vara de abajo con rayas y dientes */
 function vara(U,y1,y2,s,t){var gg=L.poly(U.po([0,y1,25.6,y1,25.6,y2,0,y2]),R.NEG,function(X,Y){return U.iv(X,Y)[1]<y1+1.2?3:2},{});for(var i=0;i<4;i++)L.poly(U.po([2+i*6.4,y1,5.2+i*6.4,y1,5.2+i*6.4+s*2,y2,2+i*6.4+s*2,y2]),R.BLA,function(X,Y){return U.iv(X,Y)[1]<y1+1.4?4:t},{en:gg});return gg}
 var V=art(Q(-12.4,-18.4)[0],Q(-12.4,-18.4)[1],a,sx,sy);vara(V,-.4,4.6,1,3);
 if(ap>.14)for(i=0;i<5;i++)L.poly(V.po([4+i*4.4,.2,7.8+i*4.4,.2,6+i*4.4,-3.8-(i%2)]),R.DIE,function(X,Y){return V.iv(X,Y)[0]<6+i*4.4?2:1},{});
 /* tapa de arriba: la quijada */
 if(ap>.14)for(i=0;i<5;i++)L.poly(T.po([5+i*4.2,-.8,8.8+i*4.2,-.8,7.2+i*4.2,3+(i%2)]),R.DIE,function(X,Y){return T.iv(X,Y)[0]<7+i*4.2?2:1},{});
 vara(T,-5.8,-.6,-1,3);
 /* bisagra dorada */
 q=Q(-12,-18.8);L.ell(q[0],q[1],3.4,3.4,R.AMA,bola(q[0],q[1],3.6,3.6,0,4),{});L.rec(rd(q[0]),rd(q[1]),1,1,R.CAF,0,{li:-1});
 /* ojos sobre la pizarra */
 p=Q(-1.2,-9.6);q=Q(7.4,-9.6);par(L,p,q,7,7,{ce:o.ce,mx:o.mx==null?1.4:o.mx,my:o.my,en:o.en==null?2:o.en,x_:o.x_,pw:3,ph:4},R.AZU,2);
 p=Q(-5,0);pata(L,p[0],p[1],x0-5+pn[0]*5.4,-2.4-pn[1]*4.4,8.6,1.8,1.5,R.CAF,2,1);tenis(L,x0-5+pn[0]*5.4,-.6-pn[1]*4.4,-pn[1]*.5,R.AMA,1);
 L.an=T(13,-6);granos(L,E.mi,R.BLA,3);rayas(L,E.ra,R.CIA,4)}
reg("claqueta",76,64,34,59,{run:8,tele:4,go:4,hit:2},{run:13,tele:12,go:15,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 if(st==="run")E={y:-b*3.2,sy:.95+.07*b,sx:1.03-.04*b,a:.05+w*.06,pn:paso(u),pf:paso(u+.5),ap:.1+mx(0,sigue(u*2,.3,.2)),oj:{ce:f===5?.7:0}};
 else if(st==="tele")E=[{y:1,sy:.92,sx:1.05,a:-.06,ap:.4,pn:[-.4,0],pf:[.6,0],oj:{ce:.3,en:3}},{x:-1.6,y:1.4,sy:.9,sx:1.06,a:-.14,ap:.8,pn:[-.2,0],pf:[.7,0],oj:{en:3},le:[12,-24]},{x:-2.6,y:1.6,sy:.89,sx:1.07,a:-.2,ap:1.06,pn:[-.2,0],pf:[.8,0],oj:{en:4},le:[13,-27],ra:[[-16,-46,-19,-49],[4,-52,5,-56]]},{x:-2,y:1.6,sy:.9,sx:1.06,a:-.17,ap:.98,pn:[-.2,0],pf:[.8,0],oj:{en:4,mx:2},le:[15,-25],ra:[[-18,-44,-22,-46],[8,-51,10,-55]]}][f];
 else if(st==="go")E=[{x:4,y:-5,sy:1.05,a:.3,ap:.72,pn:[-1,.6],pf:[.5,1],oj:{en:4,mx:2},le:[17,-20],ra:[[-22,-20,-28,-20],[-20,-12,-27,-12]]},{x:7,y:-2,sy:.95,sx:1.06,a:.42,ap:0,pn:[-.8,.2],pf:[1,.2],oj:{ce:.4,en:3,mx:2},ra:[[26,-26,31,-30],[29,-19,35,-19],[26,-12,31,-8]]},{x:5,y:.6,sy:.9,sx:1.08,a:.22,ap:.16,pn:[-.6,0],pf:[.9,0],oj:{ce:.2,en:3}},{x:2,y:0,a:.08,ap:0,pn:[-.3,0],pf:[.5,0],oj:{}}][f];
 else E=[{x:-3,y:-2,a:-.36,sy:.92,sx:1.05,ap:.9,le:[8,-28],pn:[.8,.8],pf:[1.3,1],oj:{x_:1},mi:[[18,-34,2],[22,-24,2],[-22,-34,1]]},{x:-1.6,y:0,a:-.18,ap:.4,pn:[.2,0],pf:[.8,.2],oj:{x_:1},mi:[[24,-16,2]]}][f];
 claqueta(L,E)},{cy:21.6});

/* ═════════ ROLLO ═════════ lata de película que se cree boliche: la cara no gira, lo demás sí; la cinta lo persigue */
var CIN=["#0a0716","#2a1f3e","#4b3a63","#c98a4a","#ffd890"];
function cinta(L,P,w){/* tira plana con perforaciones */var T=tubT(tr3(P,w||2.7),7),g=L.f(T.te,T.bb,CIN,function(x,y,A){return ab(A.w)>.42?1:md(A.s,6)<4.4?3:1},{li:0});L.f(T.te,T.bb,CIN,function(x,y,A){return ab(A.w)>.42&&ab(A.w)<.95&&md(A.s,3)<1.2?4:null},{en:g});return g}
function rollo(L,E){var x0=E.x||0,y0=E.y||0,sx=E.sx||1,sy=E.sy||1,cx=x0,cy=y0-17.4,r=15,g,i,q,o=E.oj||{},an=E.an||0,pf=E.pf||[0,0],pn=E.pn||[0,0];
 if(E.co)cinta(L,E.co);
 if(!E.ru){pata(L,cx+4,cy+11,x0+5+pf[0]*4.6,-2.2-pf[1]*3.6,7,1.7,1.5,R.GRI,2,1);tenis(L,x0+5+pf[0]*4.6,-.6-pf[1]*3.6,-pf[1]*.4,R.CIA,0)}
 /* canto y carrete */
 L.ell(cx+1.4,cy+.6,r*sx,r*sy,R.MET,1,{});
 g=L.ell(cx,cy,r*sx,r*sy,R.MET,function(x,y){var u=(x-cx)/sx,v=(y-cy)/sy,d=Math.hypot(u,v),k=-.55*u-.75*v;return d>r-2?(k>4?5:k>-4?4:2):k>5?4:k>-7?3:2},{});
 /* cinco ventanas redondas donde se ve la película enrollada */
 for(i=0;i<5;i++){var A=an+i*TAU/5,X=cx+cos(A)*10.6*sx,Y=cy+sin(A)*10.6*sy;L.f(function(x,y){var u=(x-X)/3.5,v=(y-Y)/3.5;return u*u+v*v<=1},[X-5,Y-5,X+5,Y+5],CIN,function(x,y){var d=Math.hypot(x-cx,y-cy);return md(fl(d),3)===0?3:x-X+y-Y<-2.6?0:1},{en:g})}
 /* centro de latón con la cara */
 var h=L.ell(cx+.6,cy,7.6*sx,7*sy,R.AMA,bola(cx,cy,8,7.4,.02,4),{});L.ell(cx-3.2,cy-4.6,1.4,.9,R.AMA,5,{en:h});
 par(L,[cx-2.4,cy-2],[cx+4.6,cy-2],6,6,{ce:o.ce,mx:o.mx==null?1:o.mx,my:o.my,en:o.en==null?2:o.en,x_:o.x_,pw:2,ph:3},R.AMA,2);
 if(E.bo){L.poly([cx-3.4,cy+2.4,cx+6,cy+2.4,cx+4.6,cy+2.4+4*E.bo,cx-1.6,cy+2.4+4*E.bo],R.BOC,1,{});muelas(L,[cx-2.6,cy+2.4],4,0,1,1.6,R.DIE,2,{li:-1})}else{L.ln([cx-2,cy+3.6,cx,cy+4.6,cx+3,cy+4.4,cx+5,cy+3],R.CAF,0,{en:h})}
 if(!E.ru){pata(L,cx-4,cy+11.6,x0-4+pn[0]*4.6,-2.2-pn[1]*3.6,7,1.9,1.6,R.GRI,3,1);tenis(L,x0-4+pn[0]*4.6,-.6-pn[1]*3.6,-pn[1]*.4,R.CIA,1)}
 if(E.vu)E.vu.forEach(function(z){var P=[];for(var k=0;k<=7;k++){var b=z[1]+k/7*z[2];P.push(cx+cos(b)*z[0],cy+sin(b)*z[0],mx(.4,z[3]*sin((k+.6)/8*PI)))}L.tubo(P,R.CIA,4,{fx:1})});
 L.an=[cx,cy-r*sy-1];granos(L,E.mi,CIN,4);nubes(L,E.po);rayas(L,E.ra,R.AMA,4)}
reg("rollo",94,58,50,52,{run:8,tele:4,go:6,hit:2},{run:12,tele:12,go:18,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 function co(a,c){return[-10,-8,-17,-4+a,-23,-8+c,-29,-4-a,-35,-7-c]}
 if(st==="run")E={x:w*1.2,y:-b*2.4,sy:.97+.05*b,sx:1.02-.03*b,an:u*TAU/3,pn:paso(u),pf:paso(u+.5),co:co(sigue(u,.2,2.4),sigue(u,.45,2.6)),oj:{ce:f===6?.8:0}};
 else if(st==="tele")E=[{x:-1,y:1,sy:.94,sx:1.05,an:-.2,pn:[-.3,0],pf:[.4,0],co:co(1,0),oj:{ce:.3,en:3}},{x:-2.4,y:1.4,sy:.91,sx:1.07,an:-.7,pn:[-.2,0],pf:[.5,0],co:co(-1,1),oj:{en:3}},{x:-4,y:1.6,sy:.9,sx:1.08,an:-1.2,pn:[.1,0],pf:[.7,0],bo:.8,co:co(2,-2),oj:{en:4},po:[[-13,-3,2.4],[-17,-5,1.8]],ra:[[16,-34,19,-37]]},{x:-3.2,y:1.6,sy:.91,sx:1.07,an:-1,pn:[0,0],pf:[.6,0],bo:.9,co:co(-2,2),oj:{en:4,mx:2},po:[[-15,-4,2.8],[-20,-7,1.8]],ra:[[18,-31,22,-33]]}][f];
 else if(st==="go")E={ru:1,x:2,y:2.4-ab(sin(u*TAU))*1.2,sx:1.05,sy:.97,an:u*TAU/3+f*.9,bo:1,oj:{en:4,mx:2},co:[-8,-8+w,-18,-10-w*2,-26,-5+w*2.4,-33,-10-w*2,-40,-6+w*2],vu:[[18,PI*.62+w*.1,1.3,1.4],[21,PI*.8-w*.1,.8,1.1]],po:[[-13-f%3*3,-3-f%3,2.8-f%3*.6]]};
 else E=[{x:-3,y:-3,sy:.9,sx:1.1,an:.6,pn:[.8,.8],pf:[1.3,1],bo:.7,oj:{x_:1},co:[-10,-14,-16,-22,-12,-31,-20,-37,-30,-34],mi:[[17,-38,2],[21,-29,2]]},{x:-1.6,y:-.4,sy:.97,an:.3,pn:[.2,0],pf:[.8,.2],bo:.4,oj:{x_:1},co:[-10,-11,-17,-14,-20,-21,-28,-22,-35,-15],mi:[[23,-20,2]]}][f];
 rollo(L,E)},{cy:18.4});

/* ═════════ BUTACA ═════════ se hace la dormida: abre un ojo para ver si ya te volteaste, y se te acerca de puntitas */
function butaca(L,E){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,ap=E.ap||0,Q=art(x0,y0-9,a,sx,sy),g,p,q,i,P=E.p||[[0,0],[0,0],[0,0],[0,0]],o=E.oj||{},B=E.br||[0,0],k;
 function pie(hx,X,t){q=Q(hx,-1);var fx=x0+hx+X[0]*4.6;pata(L,q[0],q[1],fx,-2.4-X[1]*4,8.6,1.7,1.3,R.MET,t?luzT(-.1,4,3,2):1,1);L.ell(fx+.6,-1.4-X[1]*4,2.7,1.6,R.AMA,t?3:2)}
 pie(-7,P[0],0);pie(10,P[1],0);
 /* respaldo acolchonado */
 g=L.cur(Q.po([-13,2,-14.4,-10,-13.2,-22,-8.6,-29,0,-31,8.6,-29,13.2,-22,14.4,-10,13,2]),R.ROJ,function(X,Y){var v=Q.iv(X,Y);return v[0]<-10?1:v[0]<-6?3:v[0]>9.6?1:v[1]<-27?4:2},{});
 L.f(function(X,Y){var v=Q.iv(X,Y),e=Math.pow(ab(v[0])/12.4,2.4)+Math.pow(ab(v[1]+13)/16.4,2.4);return e>.82&&e<1.05&&v[1]<-8},[x0-30,-60,x0+30,0],R.AMA,function(X,Y){var v=Q.iv(X,Y);return v[0]+v[1]<-22?4:v[0]>6?2:3},{en:g});
 [[-4,-25],[4,-25],[0,-22.4]].forEach(function(z){q=Q(z[0],z[1]);L.rec(rd(q[0]),rd(q[1]),2,1,R.ROJ,1,{en:g});L.pt(rd(q[0]),rd(q[1])-1,R.ROJ,4,{en:g})});
 /* boca: se abre levantando el respaldo del asiento */
 if(ap>.05){k=9*ap;L.poly(Q.po([-11,-8,11.6,-8,12.4,-8+k+3,-11.6,-8+k+3]),R.BOC,function(X,Y){return Q.iv(X,Y)[1]>-8+k*.7?2:1},{});for(i=0;i<5;i++)L.poly(Q.po([-10+i*4.4,-8.2,-6+i*4.4,-8.2,-8+i*4.4,-4.6-(i%2)]),R.DIE,function(X,Y){return Q.iv(X,Y)[0]<-8+i*4.4?2:1},{});if(ap>.5){q=Q(1,-8+k+1);L.ell(q[0],q[1],7,2.6,R.LEN,function(X,Y){return Y<q[1]-.4?3:2},{})}}
 /* asiento: cojín gordo que hace de quijada */
 k=9*ap;var ay=-8.6+k,h=L.cur(Q.po([-14,ay+1,-12,ay-.8,0,ay-1.4,12.4,ay-.8,14.6,ay+1,14.8,ay+6,12,ay+8.4,0,ay+9,-12,ay+8.4,-14.6,ay+6]),R.ROJ,function(X,Y){var v=Q.iv(X,Y);return v[1]<ay+1?4:v[1]<ay+4?3:v[0]>10||v[1]>ay+7?1:2},{});
 if(ap>.3)for(i=0;i<4;i++)L.poly(Q.po([-8.4+i*4.6,ay-.6,-4.6+i*4.6,ay-.6,-6.4+i*4.6,ay-3.6]),R.DIE,2,{});
 L.poly(Q.po([-14.4,ay+6.6,14.6,ay+6.6,13.8,ay+8.6,-13.6,ay+8.6]),R.AMA,2,{en:h});
 /* cara */
 p=Q(-3.4,-15.4+(E.cy||0));q=Q(5.8,-15.4+(E.cy||0));
 if(o.dor){/* dormida: dos rayitas con pestañas… o un ojo espiando */[p,q].forEach(function(z,j){if(j===1&&o.esp){ojo(L,z[0]-3.4,z[1]-2.4,7,5,{ce:.36,mx:2,pw:3,ph:3,en:1,pa:R.ROJ,pt:3})}else{L.ln([z[0]-3.6,z[1],z[0]-1.6,z[1]+1.4,z[0]+1.6,z[1]+1.4,z[0]+3.4,z[1]],R.ROJ,0,{en:g,g:2});L.pts([z[0]-4.4,z[1]+1.6,z[0]+3.6,z[1]+1.8],R.ROJ,0,{en:g})}});
  if(E.gl){q=Q(6,-11);L.ell(q[0]+E.gl*.5,q[1],E.gl,E.gl,R.CIA,function(X,Y){return X<q[0]+E.gl*.3&&Y<q[1]-E.gl*.2?5:3},{})}}
 else par(L,p,q,7,7,{ce:o.ce,mx:o.mx==null?1.4:o.mx,my:o.my,en:o.en==null?2:o.en,x_:o.x_,pw:3,ph:4},R.ROJ,3);
 /* número de asiento: placa sin letra */
 q=Q(1,-28);L.rec(rd(q[0])-3,rd(q[1]),6,3,R.AMA,function(X,Y){return Y<q[1]+1?4:3},{li:0});L.rec(rd(q[0])-1,rd(q[1])+1,2,1,R.CAF,1,{li:-1});
 pie(-10,P[2],1);pie(7,P[3],1);
 /* descansabrazos: brazos de madera con mano dorada */
 [[-14.4,-1,B[0]],[14.8,1,B[1]]].forEach(function(z,j){var u=Q(z[0],-1),v=Q(z[0]+z[1]*z[2]*3,-10.6-z[2]*3.4),w=Q(z[0]+z[1]*z[2]*5+3.4+(z[2]>0?z[1]*2:0),-12-z[2]*9);L.tubo([u[0],u[1],2,v[0],v[1],2.1],R.CAF,j?luzT(-.15):luzT(.1));L.tubo([v[0]-1,v[1],2.3,(v[0]+w[0])/2,(v[1]+w[1])/2-.6,2.4,w[0],w[1],2.2],R.CAF,luzT(.1));var m=L.ell(w[0]+.6,w[1],3,2.7,R.AMA,bola(w[0],w[1],3.2,3,0,4),{});if(z[2]>.4)[-1,0,1].forEach(function(d){L.tubo([w[0]+d*1.6,w[1]-1.6,1.1,w[0]+d*3+z[1],w[1]-5,.9],R.AMA,d<1?4:3)})});
 L.an=Q(0,-31);(E.zz||[]).forEach(function(z){var X=rd(z[0]),Y=rd(z[1]),m=z[2];L.rec(X,Y,m,1,R.CRE,4,{fx:1});for(var i=1;i<m-1;i++)L.pt(X+m-1-i,Y+i,R.CRE,4,{fx:1});L.rec(X,Y+m-1,m,1,R.CRE,4,{fx:1})});rayas(L,E.ra,R.AMA,4);granos(L,E.mi,R.CRE,4)}
reg("butaca",76,68,35,62,{run:8,tele:4,go:8,hit:2},{run:7,tele:12,go:13,hit:10},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w),Z4=[[0,0],[0,0],[0,0],[0,0]];
 if(st==="run")E={sy:1+.03*w,sx:1-.02*w,p:Z4,cy:-w*.6,oj:{dor:1,esp:f===5||f===6},gl:f<5?[1.4,2,2.7,3.3,2.3][f]:0,zz:f>4?[]:[[17+f,-40-f*1.6,4],[23+f,-47-f*1.4,5]]};
 else if(st==="tele")E=[{y:1.4,sy:.93,sx:1.04,p:Z4,ap:.2,br:[.3,.3],oj:{en:3}},{y:-1,sy:1.02,p:Z4,ap:.6,br:[.8,.8],oj:{en:4}},{x:-.8,y:-2,sy:1.05,p:Z4,ap:.96,br:[1.2,1.2],oj:{en:4},ra:[[-22,-40,-25,-43],[24,-40,27,-43]]},{x:.8,y:-1.4,sy:1.03,p:Z4,ap:.86,br:[1.1,1.3],oj:{en:4,mx:2},ra:[[-24,-37,-28,-39],[26,-37,30,-39]]}][f];
 else if(st==="go")E={y:-b*2.6,sy:.97+.06*b,sx:1.02-.03*b,a:.06+w*.05,p:[paso(u+.5),paso(u),paso(u),paso(u+.5)],ap:.12+.1*b,br:[.55+.2*w,.55-.2*w],oj:{mx:2,en:1}};
 else E=[{x:-3,y:-2.4,a:-.26,sy:.92,sx:1.06,p:[[.4,.4],[1,.8],[.4,.6],[1.2,1]],ap:.5,br:[.9,1.1],oj:{x_:1},mi:[[20,-42,2],[24,-32,2]]},{x:-1.4,y:0,a:-.12,p:[[0,0],[.6,.1],[0,0],[.7,.2]],ap:.2,br:[.5,.6],oj:{x_:1},mi:[[27,-24,2]]}][f];
 butaca(L,E)},{cy:18.4});


/* ═════════ EXTRA ═════════ doble de acción muy entregado: un cuerpo, seis trajes, y una muerte larguísima */
var PIEL=["#3a1520","#8a4634","#c47848","#e8a468","#ffd09a","#ffe8c4"],GRP=["#1a1826","#6c6a80","#a5a4b6","#d4d3de","#f2f2f8","#ffffff"],VEN=["#4a3a34","#8c7a66","#bcaa8c","#e4d6b6","#fff4d8","#ffffff"];
var TRAJE={"":{t:R.ROJ,p:R.AZU,k:PIEL,b:R.AMA,g:R.BLA},m:{t:R.MET,p:R.GRI,k:GRP,b:R.GRI,g:R.BLA},v:{t:R.AZU,p:R.CAF,k:PIEL,b:R.CAF,g:R.CRE},g:{t:R.VER,p:R.VER,k:PIEL,b:R.GRI,g:R.CAF},t:{t:VEN,p:VEN,k:VEN,b:VEN,g:VEN},b:{t:R.ROS,p:R.MOR,k:PIEL,b:R.BLA,g:R.BLA}};
function bota(L,x,y,a,Ra,t){var Q=art(x,y,a||0);L.cur(Q.po([-2.4,-4.4,1.2,-4.4,2,-2.4,4.8,-1.6,5,.4,-2.8,.4]),Ra,function(X,Y){return Q.iv(X,Y)[1]<-2.6?(t?4:3):(t?3:2)},{});L.ln(pl(Q(-2.8,.4),Q(4.8,.4)),Ra,0,{})}
function extra(L,E,tr){var x0=E.x||0,y0=E.y||0,a=E.a||0,sx=E.sx||1,sy=E.sy||1,T=TRAJE[tr],Q=art(x0,y0+(E.hy==null?-11.5:E.hy),a,sx,sy),H=art(Q(.6+(E.cx||0),-11)[0],Q(.6,-11+(E.cb||0))[1],a+(E.ca||0),sx,sy),P=E.pies,m=E.man,o=E.oj||{},g,h,p,q,i,ve=E.ve||0;
 function pierna(hx,F,t){p=Q(hx,-1);pata(L,p[0],p[1],F[0]+x0*(E.fx==null?1:0),F[1]-3.4,9.4,2.5,2,T.p,t?luzT(0):1,F[3]||1);bota(L,F[0]+x0*(E.fx==null?1:0),F[1],F[2],T.b,t)}
 function brazo(sh,M,t){p=Q(sh[0],sh[1]);q=Q(M[0],M[1]);var dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,do_=(M[2]||0)*mx(0,11-l)*.5;L.tubo([p[0],p[1],2.4,(p[0]+q[0])/2-dy/l*do_,(p[1]+q[1])/2+dx/l*do_,2.1,q[0],q[1],1.8],T.t,t?luzT(.05):1);var u=L.ell(q[0]+dx/l,q[1]+dy/l,2.7,2.6,T.g,bola(q[0]+dx/l,q[1]+dy/l,2.8,2.8,t?0:-.3,4),{});return q}
 /* lo que cuelga por atrás */
 if(tr===""&&a<-1)L.tubo(tr3([x0-12,-3,x0-6,-1.8,x0+2,-2.4,x0+8,-1.6],1.7),R.CIA,luzT(0));else if(tr==="")L.tubo(tr3(pl(H(-4,1.6),H(-9,2+ve*.5),H(-14,1+ve),H(-19,3+ve*1.6)),1.8),R.CIA,luzT(0));
 if(tr==="t")[[-5,-3,0],[-4,2,1]].forEach(function(z){p=Q(z[0],z[1]);L.tubo([p[0],p[1],1.3,p[0]-5,p[1]+1+ve*.6,1.2,p[0]-10-z[2]*2,p[1]+ve*1.4+z[2]*2,1],VEN,2)});
 if(tr==="g"){p=Q(-6,-9);L.poly(Q.po([-9.4,-10.4,-4,-10.4,-4,-1,-9.4,-1]),R.VER,function(X,Y){return Q.iv(X,Y)[0]<-7.4?3:1},{});q=Q(-8,-19);L.ln([p[0]-2,p[1]-1,q[0]+ve*.6,q[1]],R.MET,3,{});L.rec(rd(q[0]+ve*.6)-1,rd(q[1])-1,2,2,R.ROJ,4,{})}
 brazo([3.6,-9],m[1],0);var ma1=q;
 pierna(2.6,P[1],0);pierna(-2.4,P[0],1);
 /* saco */
 if(tr==="b")L.poly(Q.po([-5,-2,-9.4+ve*.4,6+ve*.3,-4,4.4,-1,-1]),R.ROS,function(X,Y){return Q.iv(X,Y)[0]<-6?3:2},{});
 g=L.cur(Q.po([-5.4,1.4,-6.6,-6.6,-4.6,-11.6,0,-12.6,5,-11.6,6.8,-6.6,5.6,1.4,0,2.2]),T.t,function(X,Y){var v=Q.iv(X,Y);return v[0]<-3.6?2+(v[1]<-6?2:1):v[0]>4?1:v[1]<-9.6?4:3},{});
 if(tr===""){L.poly(Q.po([-1.4,-12,4.4,-12,3.4,-3.6,-.4,-3.6]),R.CRE,function(X,Y){return Q.iv(X,Y)[0]<1?4:3},{en:g});L.poly(Q.po([-6,-2.6,6.4,-2.6,6.2,.2,-5.8,.2]),R.AMA,function(X,Y){return Q.iv(X,Y)[0]<0?4:3},{en:g});q=Q(1.4,-1.2);L.rec(rd(q[0])-1,rd(q[1])-1,3,2,R.CAF,1,{en:g})}
 else if(tr==="m"){L.poly(Q.po([-1.2,-12,4.4,-12,1.6,-4]),R.BLA,3,{en:g});q=Q(1.6,-10.4);L.poly([q[0]-3,q[1]-1.6,q[0],q[1],q[0]-3,q[1]+1.8],R.NEG,1,{en:g});L.poly([q[0]+3,q[1]-1.6,q[0],q[1],q[0]+3,q[1]+1.8],R.NEG,2,{en:g});q=Q(1.4,-5);L.pts([q[0],q[1],q[0],q[1]+3],R.NEG,0,{en:g})}
 else if(tr==="v"){L.poly(Q.po([-6.6,-12,-1.4,-12,-2.6,2,-6,2]),R.CAF,function(X,Y){return Q.iv(X,Y)[0]<-4?3:2},{en:g});L.poly(Q.po([3.4,-12,7,-12,6,2,4,2]),R.CAF,1,{en:g});L.poly(Q.po([-5,-12.6,6,-12.6,1.4,-6.4]),R.ROJ,function(X,Y){return Q.iv(X,Y)[0]<0?4:3},{});q=Q(-3.8,-5.4);estre2(L,q[0],q[1]);L.poly(Q.po([-6,-.8,6,-.8,6,1.4,-6,1.4]),R.CAF,1,{en:g});q=Q(1,.4);L.rec(rd(q[0])-1,rd(q[1])-1,3,2,R.AMA,4,{en:g})}
 else if(tr==="g"){L.poly(Q.po([-6.4,-2.4,6.4,-2.4,6.2,.4,-6,.4]),R.CAF,2,{en:g});[[-3.6],[1.6]].forEach(function(z){q=Q(z[0],-6);L.rec(rd(q[0]),rd(q[1]),4,4,R.VER,function(X,Y){return Y<q[1]+1?4:2},{en:g,li:-1})});L.ln(pl(Q(-4,-12),Q(3,-2)),R.CAF,1,{en:g,g:2})}
 else if(tr==="t")for(i=0;i<4;i++)L.ln(pl(Q(-7,-10+i*3.4),Q(0,-8.6+i*3.4),Q(7,-10.6+i*3.4)),VEN,i%2?1:0,{en:g});
 else{L.poly(Q.po([-.6,-12,4.2,-12,1.8,-5]),R.BLA,4,{en:g});for(i=0;i<6;i++){q=Q(-5+(i*4.3)%10,-9+(i*3.7)%9);L.pt(rd(q[0]),rd(q[1]),R.ROS,(i+(E.br||0))%2?5:4,{en:g})}q=Q(2,-11);L.poly([q[0]-2.6,q[1]-1.4,q[0]+2.6,q[1]+1.6,q[0]+2.6,q[1]-1.4,q[0]-2.6,q[1]+1.6],R.MOR,3,{})}
 if(tr==="v"){/* reata enrollada en la cintura */q=Q(-6.4,1.6);L.f(function(X,Y){var u=(X-q[0])/4,v=(Y-q[1])/4.6,d=u*u+v*v;return d<1&&d>.2},[q[0]-5,q[1]-6,q[0]+5,q[1]+6],R.CRE,function(X,Y){return md(fl(X)+fl(Y),3)===0?2:X<q[0]?4:3},{})}
 /* cabeza */
 var hc=H(1,-7.4);h=L.cur(H.po([-7,-3.6,-8,-8,-6.4,-13,-1,-15.4,5,-15,8.8,-11.4,9.4,-7,8,-2.6,4,.4,-2,.4,-5.6,-1.2]),T.k,bola(hc[0],hc[1],9.4,8.4,.08,4),{});
 if(tr!=="t"){q=H(-6.6,-5.4);L.ell(q[0],q[1],1.8,2.2,T.k,function(X,Y){return X<q[0]?3:1},{});}
 else for(i=0;i<5;i++)L.ln(pl(H(-8.6,-13+i*3),H(0,-11.4+i*3+(i%2)*1.4),H(10,-13.4+i*3)),VEN,i%2?1:0,{en:h});
 p=H(-.2,-6.8);q=H(6,-6.8);
 if(tr==="t"){L.poly(H.po([-3.4,-9.4,9.4,-9.6,9,-4,-3,-4]),R.NEG,1,{en:h});if(o.x_){nock(L,p[0],p[1],2,1);nock(L,q[0],q[1],2,-1)}else[p,q].forEach(function(z,j){L.ell(z[0],z[1],o.ce>.6?2:2.2,o.ce>.6?.8:2,R.VER,function(X,Y){return X<z[0]+.4&&Y<z[1]+.4?5:3},{fx:1})})}
 else par(L,p,q,5,6,{ce:o.ce,mx:o.mx,my:o.my,en:o.en,x_:o.x_,su:o.su,pw:2,ph:3},T.k,3);
 if(tr==="g"&&!o.x_){}
 /* boca y bigote */
 if(E.bo){q=H(3.4,-1.6);L.ell(q[0],q[1],2.6,1.9*E.bo,R.BOC,function(X,Y){return Y>q[1]+.6?3:1},{})}else L.ln(pl(H(1.4,-1.8),H(3.4,-1.2),H(5.8,-2)),T.k,0,{en:h});
 if(tr==="m"){q=H(3.6,-3.4);L.tubo(tr3([q[0],q[1],q[0]-3.6,q[1]+1,q[0]-6,q[1]-1.4+ve*.3],.9),R.NEG,0);L.tubo(tr3([q[0],q[1],q[0]+3.6,q[1]+1,q[0]+6,q[1]-1.4+ve*.3],.9),R.NEG,0)}
 gorro(L,H,tr,E,ve);
 brazo([-3.6,-9],m[0],1);
 if(tr==="b"&&!E.sinb){L.tubo(tr3([q[0]+4,q[1]+5,q[0]-6,q[1]-6],.9),R.BLA,luzT(0));L.ell(q[0]-6.4,q[1]-6.6,1.7,1.7,R.AMA,4,{})}
 L.an=H(1,-19);granos(L,E.mi,R.CRE,4);rayas(L,E.ra,R.AMA,4);nubes(L,E.po)}
function estre2(L,x,y){x=rd(x);y=rd(y);L.pts([x,y-1,x-1,y,x,y,x+1,y,x-1,y+1,x+1,y+1],R.AMA,4,{})}
function gorro(L,H,tr,E,ve){var g,q,G=E.go?art(H(1,-10)[0]+E.go[0],H(1,-10)[1]+E.go[1],E.go[2]||0):art(H(1,-10)[0],H(1,-10)[1]-(E.gy||0),(E.a||0)+(E.ca||0));
 if(tr===""){g=L.cur(G.po([-9.6,1.4,-10,-3.4,-6.6,-7.8,0,-9.4,6.6,-8,10,-3.6,9.8,.6,4,-.8,-3,-.6]),R.AMA,bola(G(0,-3)[0],G(0,-3)[1],10,7,.05,4),{});L.poly(G.po([-2.2,-9.8,2.8,-9.8,3.4,-1,-2.4,-1]),R.ROJ,function(X,Y){return G.iv(X,Y)[0]<0?4:3},{en:g});L.tubo(tr3(pl(G(3,-.6),G(11.6,-.4)),1.3),R.AMA,2);q=G(-7,-.4);L.ell(q[0],q[1],1.5,1.5,R.MET,4,{})}
 else if(tr==="m"){L.poly(G.po([-6.4,-1,-7.4,-13.4,8.4,-13.4,7.4,-1]),R.GRI,function(X,Y){var v=G.iv(X,Y);return v[0]<-4?3:v[0]>4?1:2},{});L.poly(G.po([-6.4,-4.4,7.4,-4.4,7.4,-1.4,-6.4,-1.4]),R.BLA,function(X,Y){return G.iv(X,Y)[0]>4?1:2},{});L.cur(G.po([-11,-1.4,0,-2.4,12,-1.4,11,.8,0,.4,-10,.8]),R.GRI,function(X,Y){return G.iv(X,Y)[1]<-.4?3:1},{})}
 else if(tr==="v"){L.cur(G.po([-6.6,-1,-6.4,-8,-3,-10.8,.6,-8.8,4.4,-10.8,7.6,-7.6,7.6,-1]),R.CAF,function(X,Y){var v=G.iv(X,Y);return v[0]<-3?4:v[0]>4?2:3},{});L.poly(G.po([-6.8,-3.6,7.8,-3.6,7.8,-1.2,-6.8,-1.2]),R.ROJ,3,{});L.cur(G.po([-15,-4.4,-9,-.4,0,-.4,9.4,-.4,16,-4.6,13,1.4,0,2.4,-12,1.4]),R.CAF,function(X,Y){var v=G.iv(X,Y);return v[1]<.2?4:v[0]>6?1:2},{})}
 else if(tr==="g"){g=L.cur(G.po([-10,1.8,-10,-4,-6,-8.4,1,-9.4,7,-7.8,10.6,-3.4,10.6,1.2,4,0,-4,.2]),R.VER,bola(G(0,-3)[0],G(0,-3)[1],10.6,7,-.05,4),{});[[-2,-3.2],[5,-3.2]].forEach(function(z){q=G(z[0],z[1]);L.ell(q[0],q[1],3.2,2.8,R.GRI,1,{});L.ell(q[0],q[1],2.1,1.8,R.CIA,function(X,Y){return X+Y<q[0]+q[1]-.6?5:3},{li:-1})})}
 else if(tr==="t"){q=G(-7,-2);L.tubo([q[0],q[1],1.4,q[0]-5,q[1]+1+ve*.6,1.3,q[0]-10,q[1]-1+ve*1.6,1],VEN,3);q=G(-1,-6);L.tubo([q[0],q[1],1.2,q[0]-2,q[1]-3,1.1,q[0]-6+ve*.6,q[1]-4,.9],VEN,4)}
 else{g=L.poly(G.po([-6.6,-1,-6.2,-6.6,7.4,-6.6,7.8,-1]),R.CRE,function(X,Y){var v=G.iv(X,Y);return v[0]<-3?4:v[0]>4?2:3},{});L.poly(G.po([-6.6,-3.8,7.8,-3.8,7.8,-1.2,-6.6,-1.2]),R.ROS,function(X,Y){return G.iv(X,Y)[0]>4?2:3},{});L.cur(G.po([-12,-1.4,0,-2,13,-1.4,12.4,.8,0,.6,-11.4,.8]),R.CRE,function(X,Y){return G.iv(X,Y)[1]<-.4?4:2},{})}}
["","m","v","g","t","b"].forEach(function(tr){reg("extra"+tr,88,72,44,62,{run:8,tele:4,go:4,hit:2,mue:6},{run:13,tele:11,go:14,hit:10,mue:6},function(L,st,f,n){var u=f/n,E,w=sin(u*TAU),b=ab(w);
 function pp(q,c){return[c+q[0]*6.6,-.5-q[1]*5.4,-q[1]*.7*(q[0]<0?-1:.3)]}
 if(st==="run"){var A=paso(u),B=paso(u+.5);E={y:-b*2.8,sy:.97+.05*b,a:.12+w*.03,pies:[pp(A,-1.6),pp(B,1.8)],man:[[-3+B[0]*6,-4.6-ab(B[0])*1.4,1],[4+A[0]*6,-4.6-ab(A[0])*1.4,1]],ca:-.06+w*.04,ve:sigue(u*2,.25,1.8),oj:{ce:f===6?.8:0,en:1},br:f}}
 else if(st==="tele")E=[{y:1,sy:.95,sx:1.03,a:-.08,pies:[[-4,-.5],[5,-.5]],man:[[-8,-6,1],[8,-7,-1]],oj:{en:2},ve:.6,fx:0},{x:-1.4,y:1.8,sy:.92,sx:1.05,a:-.16,pies:[[-5,-.5],[6,-.5]],man:[[-10,-12,1],[9,-10,-1]],oj:{en:3},bo:.6,ve:1.4,fx:0},{x:-2,y:2,sy:.91,sx:1.06,a:-.2,pies:[[-5,-.5],[6.4,-.5]],man:[[-9,-17,1],[10,-13,-1]],oj:{en:3},bo:1,ve:2,fx:0,ra:[[-20,-34,-24,-37],[16,-36,19,-40]]},{x:-1.4,y:2,sy:.92,sx:1.05,a:-.16,pies:[[-5,-.5],[6.4,-.5]],man:[[-10,-15,1],[10,-15,-1]],oj:{en:3},bo:.8,ve:-1,fx:0,ra:[[-22,-31,-27,-33],[18,-33,22,-36]]}][f];
 else if(st==="go")E=[{x:3,y:-6,a:.5,pies:[[-13,-7,.7],[-7,-3,.5]],man:[[12,-10,0],[13,-6,0]],oj:{en:3,mx:1},bo:1,ve:-2,fx:0,ra:[[-24,-14,-31,-14],[-22,-22,-28,-22]]},{x:6,y:-4,a:.62,pies:[[-11,-6,.8],[-6,-1.6,.3]],man:[[15,-10,0],[15,-5,0]],oj:{en:3,mx:1},bo:1,ve:-1.4,fx:0,ra:[[-18,-10,-26,-10]]},{x:4,y:1,sy:.93,sx:1.05,a:.26,pies:[[-5,-.5],[9,-.5]],man:[[8,-3,1],[11,-8,-1]],oj:{en:2,ce:.3},ve:1.6,fx:0,po:[[-10,-3,2.6],[-14,-4,1.8]]},{x:1.6,y:.4,a:.08,pies:[[-4,-.5],[6,-.5]],man:[[-5,-3,1],[8,-5,-1]],oj:{en:1},ve:.6,fx:0}][f];
 else if(st==="hit")E=[{x:-3,y:-2,a:-.36,pies:[[2,-4,-.5],[9,-6,-.7]],man:[[-11,-14,1],[11,-15,-1]],oj:{x_:1},bo:1,gy:3,ve:-2,fx:0,mi:[[18,-40,2],[22,-30,2]]},{x:-1.6,a:-.18,pies:[[-3,-.5],[6,-.5,-.1]],man:[[-9,-8,1],[9,-9,-1]],oj:{x_:1},bo:.6,gy:1,ve:.6,fx:0}][f];
 /* la gran escena: herido, mano a la frente, vuelta, de rodillas, tirado… y dedo arriba */
 else E=[{x:-2,y:1,a:-.2,pies:[[-5,-.5],[6,-.5]],man:[[2,-6,1],[9,-14,-1]],oj:{su:1,my:-1},bo:1,gy:2,ve:1,fx:0,sinb:1},{x:-2,a:-.3,ca:-.2,pies:[[-4,-.5],[6,-.5,-.2]],man:[[7,-19,0],[-9,-8,1]],oj:{ce:1},bo:1,ve:2,fx:0,sinb:1},{x:1,y:-1,a:.2,ca:.24,pies:[[-7,-3,.7],[2,-.5]],man:[[-12,-12,1],[12,-13,-1]],oj:{ce:.9},bo:.7,gy:4,ve:-2,fx:0,sinb:1,ra:[[-19,-14,-23,-19],[20,-12,24,-17]]},{hy:-6.4,a:-.1,ca:-.26,pies:[[-10,-.5,.2,-1],[6.6,-.5]],man:[[6,-18,0],[12,-15,-1]],oj:{ce:1},bo:1.1,ve:1,fx:0,sinb:1},{x:8,hy:-4.6,a:-1.5,ca:.1,pies:[[21,-2.4,-1.2],[22,-.6,-1.1]],man:[[2,3.4,0],[5,-14,0]],oj:{x_:1},bo:.9,go:[-10,3.6,-.2],ve:0,fx:0,sinb:1,po:[[-22,-3,2.4],[26,-3,2]]},{x:8,hy:-4.6,a:-1.5,ca:.1,pies:[[21,-2.4,-1.2],[22,-.6,-1.1]],man:[[13,-8,0],[2,3,0]],oj:{ce:.5,mx:1},go:[-10,3.6,-.2],ve:0,fx:0,sinb:1,pul:1}][f];
 extra(L,E,tr);if(E.pul){var q=[mn(20,(E.x||0)-8.4),-19];L.rec(rd(q[0])-1,rd(q[1])-4,2,4,TRAJE[tr].g,4,{})}},{cy:23})});

})();
