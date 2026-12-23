/* NEONIA · MOTOR 2: movimiento limpio.
   · fit(): aplasta y estira quitando o repitiendo los renglones con MENOS detalle (nunca los ojos ni el filo). Antes el lienzo se escalaba
     y se comía renglones al azar: por eso los personajes "temblaban".
   · gira(): giros de 45° con remuestreo limpio (EPX) y contorno de tinta rehecho. Nada de rotar el dibujo en crudo.
   · cam(): la cámara y el héroe se redondean juntos; se acabó el brinquito de 1 pixel al caminar.
   · trazo(): los círculos, arcos y líneas del juego se dibujan pixel por pixel, sin orillas borrosas.
   · héroe: el golpe es un destello de 1–2 cuadros (antes se quedaba la silueta rosa) y la invulnerabilidad es un filo que parpadea. */
(function(N){"use strict";
if(!N||typeof PX==="undefined")return;
var M=N.MOT={on:1,n:0},TAU=Math.PI*2;
/* ---------- estirar con criterio ---------- */
var IN=new WeakMap();
function datos(src){var q=IN.get(src);if(q)return q;var w=src.width,h=src.height,c=src.getContext?src:null;if(!c){c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(src,0,0)}
 var d=c.getContext("2d").getImageData(0,0,w,h).data,fr=new Float32Array(h),fc=new Float32Array(w),x,y,i,j,lr=[],lc=[];
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=(y*w+x)*4;if(d[i+3]){lr[y]=1;lc[x]=1}
  if(y<h-1){j=i+w*4;fr[y]+=d[i+3]!==d[j+3]?140:d[i+3]?Math.abs(d[i]-d[j])+Math.abs(d[i+1]-d[j+1])+Math.abs(d[i+2]-d[j+2]):0}
  if(x<w-1){j=i+4;fc[x]+=d[i+3]!==d[j+3]?140:d[i+3]?Math.abs(d[i]-d[j])+Math.abs(d[i+1]-d[j+1])+Math.abs(d[i+2]-d[j+2]):0}}
 function top(f,l,n,cab){var a=0,b=n-1,o=[],k;while(a<n&&!l[a])a++;while(b>a&&!l[b])b--;for(k=a+2;k<b-1;k++)o.push([f[k]*(cab&&k<a+(b-a)*.42?1.7:1),k]);o.sort(function(p,q){return p[0]-q[0]});return o.map(function(p){return p[1]})}
 q={w:w,h:h,r:top(fr,lr,h,1),c:top(fc,lc,w,0),k:{}};IN.set(src,q);return q}
function elige(L,n){var o=[],sep=n>4?2:3,i,j,ok;for(;sep>=1&&o.length<n;sep--)for(i=0;i<L.length&&o.length<n;i++){ok=1;for(j=0;j<o.length;j++)if(Math.abs(o[j]-L[i])<sep){ok=0;break}if(ok)o.push(L[i])}return o.sort(function(a,b){return a-b})}
M.fit=function(src,dw,dh){if(!M.on||!src||!src.width)return null;var w=src.width,h=src.height;if(dw===w&&dh===h)return src;var ax=dw-w,ay=dh-h;if(Math.abs(ax)>w*.34||Math.abs(ay)>h*.34)return null;if(w>90){ax=Math.round(ax/2)*2;ay=Math.round(ay/2)*2;if(!ax&&!ay)return src}
 var q=datos(src),k=ax+"|"+ay,c=q.k[k];if(c)return c;var rs=elige(q.r,Math.abs(ay)),cs=elige(q.c,Math.abs(ax)),a=src,b,g,i,p,o;
 if(rs.length){b=document.createElement("canvas");b.width=w;b.height=h+(ay>0?rs.length:-rs.length);g=b.getContext("2d");p=0;o=0;for(i=0;i<=rs.length;i++){var e=i<rs.length?rs[i]+(ay>0?1:0):h;if(e>p){g.drawImage(a,0,p,w,e-p,0,o,w,e-p);o+=e-p}if(ay>0)p=e-1;else p=e+1;if(i===rs.length-1&&ay>0)p=e-1}a=b}
 if(cs.length){var H=a.height;b=document.createElement("canvas");b.width=w+(ax>0?cs.length:-cs.length);b.height=H;g=b.getContext("2d");p=0;o=0;for(i=0;i<=cs.length;i++){var e2=i<cs.length?cs[i]+(ax>0?1:0):w;if(e2>p){g.drawImage(a,p,0,e2-p,H,o,0,e2-p,H);o+=e2-p}if(ax>0)p=e2-1;else p=e2+1}a=b}
 M.n++;return q.k[k]=a};
/* ---------- giro limpio: 0 45 90 … 315 ---------- */
var GI=new WeakMap();
function epx(d,w,h){var o=new Uint32Array(w*h*4),W=w*2;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var P=d[y*w+x],A=y?d[(y-1)*w+x]:0,B=x<w-1?d[y*w+x+1]:0,C=x?d[y*w+x-1]:0,D=y<h-1?d[(y+1)*w+x]:0,a=P,b=P,c=P,e=P;if(C===A&&C!==D&&A!==B)a=A;if(A===B&&A!==C&&B!==D)b=B;if(D===C&&D!==B&&C!==A)c=C;if(B===D&&B!==A&&D!==C)e=D;var i=y*2*W+x*2;o[i]=a;o[i+1]=b;o[i+W]=c;o[i+W+1]=e}return o}
M.gira=function(src,oct){oct=((oct%8)+8)%8;if(!oct)return src;var L=GI.get(src);if(!L)GI.set(src,L=[]);if(L[oct])return L[oct];var w=src.width,h=src.height,S=Math.ceil(Math.hypot(w,h))+2|1,cv=document.createElement("canvas");cv.width=cv.height=S;var g=cv.getContext("2d");
 if(oct%2===0){g.translate(S/2|0,S/2|0);g.rotate(oct*Math.PI/4);g.drawImage(src,-(w>>1),-(h>>1));return L[oct]=cv}
 var t=document.createElement("canvas");t.width=w;t.height=h;t.getContext("2d").drawImage(src,0,0);var d=new Uint32Array(t.getContext("2d").getImageData(0,0,w,h).data.buffer),u=epx(d,w,h),u2=epx(u,w*2,h*2),W=w*4,H=h*4,im=g.createImageData(S,S),D=new Uint32Array(im.data.buffer),an=-oct*Math.PI/4,ca=Math.cos(an),sa=Math.sin(an);
 for(var y=0;y<S;y++)for(var x=0;x<S;x++){var dx=x+.5-S/2,dy=y+.5-S/2,X=Math.floor((dx*ca-dy*sa+w/2)*4),Y=Math.floor((dx*sa+dy*ca+h/2)*4);if(X<0||Y<0||X>=W||Y>=H)continue;D[y*S+x]=u2[Y*W+X]}
 g.putImageData(im,0,0);return L[oct]=cv};
/* ---------- cámara y héroe amarrados al mismo pixel ---------- */
var ox=null,oy=null;
M.cam=function(R){var P=R.P,c=R.cam,mp=R.map,dx=P.x-c.x,dy=P.y-c.y,LX=mp&&(c.x<=.01||c.x>=mp.W-N.LW-.01),LY=mp&&(c.y<=.01||c.y>=mp.H-N.LH-.01);if(ox==null||Math.abs(dx-ox)>.8)ox=Math.round(dx);if(oy==null||Math.abs(dy-oy)>.8)oy=Math.round(dy);
 var x=LX||R.camFix?Math.round(c.x):Math.round(P.x)-ox,y=LY||R.camFix?Math.round(c.y):Math.round(P.y)-oy;if(mp){if(mp.W>N.LW)x=Math.max(0,Math.min(mp.W-N.LW,x));if(mp.H>N.LH)y=Math.max(0,Math.min(mp.H-N.LH,y))}return[x,y]};
/* ---------- trazos pixel por pixel en el lienzo del juego ---------- */
function trazos(g){if(!g||g.__mot)return;g.__mot=1;var Q=[],nat={},sucio=0;["beginPath","ellipse","arc","moveTo","lineTo","closePath","rect","fill","stroke","clip","quadraticCurveTo","bezierCurveTo","arcTo","roundRect"].forEach(function(k){nat[k]=g[k]});
 function llano(){var m=g.getTransform();return(m.a===1||m.a===-1)&&m.d===1&&!m.b&&!m.c}
 g.beginPath=function(){Q.length=0;sucio=0;nat.beginPath.call(g)};
 g.ellipse=function(x,y,rx,ry,r,a,b,cc){Q.push(["e",x,y,Math.abs(rx),Math.abs(ry),r||0,a,b,cc]);nat.ellipse.call(g,x,y,Math.abs(rx),Math.abs(ry),r||0,a,b,!!cc)};
 g.arc=function(x,y,r,a,b,cc){r=Math.max(0,r);Q.push(["e",x,y,r,r,0,a,b,cc]);nat.arc.call(g,x,y,r,a,b,!!cc)};
 g.moveTo=function(x,y){Q.push(["m",x,y]);nat.moveTo.call(g,x,y)};g.lineTo=function(x,y){Q.push(["l",x,y]);nat.lineTo.call(g,x,y)};g.closePath=function(){Q.push(["z"]);nat.closePath.call(g)};
 ["rect","quadraticCurveTo","bezierCurveTo","arcTo","roundRect"].forEach(function(k){if(nat[k])g[k]=function(){Q.push(["n"]);return nat[k].apply(g,arguments)}});
 function rehace(){nat.beginPath.call(g);Q.forEach(function(q){if(q[0]==="e")nat.ellipse.call(g,q[1],q[2],q[3],q[4],q[5],q[6],q[7],!!q[8]);else if(q[0]==="m")nat.moveTo.call(g,q[1],q[2]);else if(q[0]==="l")nat.lineTo.call(g,q[1],q[2]);else if(q[0]==="z")nat.closePath.call(g)});sucio=0}
 g.clip=function(){if(sucio)rehace();return nat.clip.apply(g,arguments)};
 g.fill=function(){if(!arguments.length&&M.on&&Q.length===1&&Q[0][0]==="e"&&!Q[0][5]&&Math.abs(Q[0][7]-Q[0][6])>6.2&&llano()){var q=Q[0],cx=Math.round(q[1]),cy=Math.round(q[2]),rx=q[3],ry=Math.max(.5,q[4]),R=Math.round(ry);nat.beginPath.call(g);for(var y=-R;y<R||y===0;y++){var v=(y+.5)/ry,u=1-v*v;if(u<=0){if(R>0)continue;u=1}var w=Math.round(rx*Math.sqrt(u));if(w>0)nat.rect.call(g,cx-w,cy+y,w*2,1)}nat.fill.call(g);sucio=1;return}
  if(sucio)rehace();return nat.fill.apply(g,arguments)};
 g.stroke=function(){if(arguments.length||!M.on||!Q.length||g.lineWidth>4||!llano()||(g.getLineDash&&g.getLineDash().length)){if(sucio)rehace();return nat.stroke.apply(g,arguments)}
  for(var i=0;i<Q.length;i++)if(Q[i][0]==="n"||Q[i][5]&&Q[i][0]==="e"){if(sucio)rehace();return nat.stroke.apply(g,arguments)}
  var lw=Math.max(1,Math.round(g.lineWidth)),h=lw>>1,X=null,Y=null,X0=0,Y0=0,lx=1e9,ly=1e9;nat.beginPath.call(g);
  function pt(x,y){x=Math.round(x)-h;y=Math.round(y)-h;if(x===lx&&y===ly)return;lx=x;ly=y;nat.rect.call(g,x,y,lw,lw)}
  function li(a,b,c,d){var n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))));if(n>900)n=900;for(var k=0;k<=n;k++)pt(a+(c-a)*k/n,b+(d-b)*k/n)}
  Q.forEach(function(q){if(q[0]==="m"){X=X0=q[1];Y=Y0=q[2]}else if(q[0]==="l"){if(X==null){X=X0=q[1];Y=Y0=q[2]}else{li(X,Y,q[1],q[2]);X=q[1];Y=q[2]}}else if(q[0]==="z"){if(X!=null)li(X,Y,X0,Y0)}else{var a=q[6],b=q[7],D=b-a;if(q[8]&&D>0)D-=TAU;if(!q[8]&&D<0)D+=TAU;D=Math.max(-TAU,Math.min(TAU,D));var n=Math.min(1400,Math.ceil(Math.abs(D)*Math.max(q[3],q[4])*1.15)+2);for(var k=0;k<=n;k++){var t=a+D*k/n;pt(q[1]-.5+Math.cos(t)*q[3],q[2]-.5+Math.sin(t)*q[4])}}});
  nat.fill.__s=0;var fs=g.fillStyle;g.fillStyle=g.strokeStyle;nat.fill.call(g);g.fillStyle=fs;sucio=1}}
trazos(N.g);M.trazos=trazos;
/* ---------- héroe ---------- */
var AN=N.ANIM;
if(AN&&AN.p){var oP=AN.p;AN.p=function(P,t){var hp0=P.lhp,o=oP.apply(this,arguments);if(hp0!=null&&P.hp<hp0-.01){P.blk=.55;P.fla=.09}var dt=Math.max(0,Math.min(.05,t-(P.mlt||t)));P.mlt=t;if(P.blk>0)P.blk-=dt;if(P.fla>0)P.fla-=dt;
  if(N.AH&&N.AH.mine&&N.AH.mine(P.id)){/* los cuadros ya respiran y corren: aquí solo arrancar, frenar y golpe */o.sx=1;o.sy=1;o.r=0;var k;if(P.ssT>0){k=Math.min(1,P.ssT/.16);if(P.ssK>0){o.sy+=.09*k;o.sx-=.07*k}else{o.sy-=.1*k;o.sx+=.1*k}}if(P.hT>0){k=Math.min(1,P.hT/.2);o.sy-=.1*k;o.sx+=.12*k}}
  return o}}
})(typeof N!=="undefined"?N:null);
