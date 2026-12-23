/* NEONIA · motor de pixel art (paletas con tono desplazado, luz superior izquierda, contorno selectivo) */
var PX=(function(){"use strict";
var OL="#1b1230",RC={},PX_RIM=null;
/* ESTILO NOVA («tinta»): contorno casi negro, sombras profundas en masas, separación interior marcada y el color guardado para los acentos.
   LOOK.on=0 regresa al acabado anterior. masa: cuánto oscurece el material dominante; acento: cuánto aviva los chicos. */
var LOOK={on:1,cel:1,ink:"#07050e",s0:.62,s1:.36,s2:.06,sep:.6,masa:.8,acento:1.08};
function lum(h){var c=h2r(h);return(c[0]*.2126+c[1]*.7152+c[2]*.0722)/255}
function grade(hex,k,s){var q=toHsv(hex);return hsv(q[0],q[1]*(s||1),q[2]*k)}
function h2r(h){h=h.replace("#","");if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];var n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function r2h(r,g,b){return"#"+((1<<24)|(Math.round(r)<<16)|(Math.round(g)<<8)|Math.round(b)).toString(16).slice(1)}
function toHsl(hex){var c=h2r(hex),r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;if(mx!==mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]}
function hsl(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(100,s))/100;l=Math.max(0,Math.min(100,l))/100;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return r2h((r+m)*255,(g+m)*255,(b+m)*255)}
function tw(h,t,a){var d=((t-h+540)%360)-180;return h+(d<0?-1:1)*Math.min(Math.abs(d),a)}
/* rampa de 5 tonos (HSV, estilo de los pixel artists): 0 profundo · 1 sombra · 2 base · 3 luz · 4 brillo.
   Sombras: más oscuras, algo más saturadas y giradas hacia violeta. Luces: más claras, menos saturadas y giradas hacia amarillo. */
function toHsv(hex){var c=h2r(hex),r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h=0;if(d){h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,mx?d/mx*100:0,mx*100]}
function hsv(h,s,v){h=((h%360)+360)%360;s=Math.max(0,Math.min(100,s))/100;v=Math.max(0,Math.min(100,v))/100;var c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c,r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return r2h((r+m)*255,(g+m)*255,(b+m)*255)}
function ramp(hex){if(RC[hex])return RC[hex];var q=toHsv(hex),h=q[0],s=q[1],v=q[2],gr=s<9;if(gr)h=238;
 var hs=gr?0:1,r=[
  hsv(tw(h,262,gr?0:26),Math.min(92,s+(gr?16:12)),v*.6-4),
  hsv(tw(h,262,gr?0:13),Math.min(92,s+(gr?10:7)),v*.8-2),
  hex,
  hsv(tw(h,56,9*hs),s*.8,Math.min(100,v*1.12+8)),
  hsv(tw(h,56,17*hs),s*.52,Math.min(100,v*1.25+16))];
 return RC[hex]=r}
function mix(a,b,t){var x=h2r(a),y=h2r(b);return r2h(x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t,x[2]+(y[2]-x[2])*t)}
var LV=null,LX=-.52,LY=-.62,LZ=.58;
/* CEL: tres planos limpios por material, como Nova. Nada de degradado de esfera (eso es lo que hace que un sprite parezca 3D). */
function tone(v){LV=v>.84?3+(v-.84)/.22:v>.02?2+(v-.02)/.82:v>-.42?1+(v+.42)/.44:Math.max(0,1+(v+.42)/.5);return LOOK.cel?(v>.84?3:v>.02?2:v>-.42?1:0):v>.9?4:v>.55?3:v>.1?2:v>-.28?1:0}
/* formas de luz */
function sph(cx,cy,rx,ry,b){b=b||0;return function(x,y){var nx=(x-cx)/rx,ny=(y-cy)/ry,d=nx*nx+ny*ny;if(d>1){var k=1/Math.sqrt(d);nx*=k;ny*=k;d=1}return tone(LX*nx+LY*ny+LZ*Math.sqrt(1-d)+b)}}
function cyl(cx,rx,y0,y1,b){b=b||0;return function(x,y){var nx=Math.max(-1,Math.min(1,(x-cx)/rx)),v=(y-y0)/((y1-y0)||1);return tone(LX*nx+LZ*Math.sqrt(1-nx*nx)+.18-v*.42+b)}}
function flat(t){return function(){return t}}
/* lienzo de sprite */
function S(w,h,pal){this.w=w;this.h=h;this.pal=pal||{};var n=w*h;this.m=new Array(n);this.t=new Int8Array(n);this.c=new Array(n);this.l=new Int16Array(n);this.o=new Uint8Array(n);this.q=new Int16Array(n);this.z=new Float32Array(n);this.GE=[null];this.nq={};this.L=0;this.ox=0;this.oy=0;this.sc=1;this.ink={}}
var P=S.prototype;
P.hex=function(mat){if(!mat)return"#1b1230";return mat.charAt(0)==="#"?mat:(this.pal[mat]||"#ff00ff")};
P.fill=function(test,bb,mat,form,op){op=op||{};var L=++this.L,k=this.sc,ox=this.ox*k,oy=this.oy*k,w=this.w,x0=Math.max(0,Math.floor(bb[0]*k+ox)),y0=Math.max(0,Math.floor(bb[1]*k+oy)),x1=Math.min(w-1,Math.ceil(bb[2]*k+ox)),y1=Math.min(this.h-1,Math.ceil(bb[3]*k+oy)),fx=op.fx?this.hex(mat):null,ex=op.ex?ramp(this.hex(mat)):null,rel=this.tx,nk=rel?(this.nq[mat]=(this.nq[mat]||0)+1):0;if(rel)this.GE[L]=[Math.round((bb[0]+bb[2])/2*k+ox),Math.round((bb[1]+bb[3])/2*k+oy),(bb[2]-bb[0])/2-1,(bb[3]-bb[1])/2-1,semi(mat)+nk*7,op.tx||rel[mat]||'x'];
 for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var lx=(x+.5-ox)/k,ly=(y+.5-oy)/k;if(!test(lx,ly))continue;if(op.clip&&!op.clip(lx,ly))continue;var i=y*w+x;if(op.under&&this.m[i])continue;if(op.on&&!this.m[i])continue;if(op.onm&&op.onm.indexOf(this.m[i])<0)continue;if(op.not&&op.not.indexOf(this.m[i])>=0)continue;
  LV=null;var t=typeof form==="function"?form(lx,ly):(form==null?2:form);if(rel){this.q[i]=L;this.z[i]=LV==null?t+.5:LV}if(op.ink)this.ink[L]=op.ink;this.m[i]=mat;this.t[i]=t;this.c[i]=fx||(ex?ex[t]:null);this.l[i]=op.nocast?0:L;this.o[i]=op.nol?0:1}
 return this};
P.ell=function(cx,cy,rx,ry,mat,form,op){return this.fill(function(x,y){var a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<=1},[cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1],mat,form,op)};
P.rect=function(x,y,w,h,mat,form,op){return this.fill(function(a,b){return a>=x&&a<x+w&&b>=y&&b<y+h},[x-1,y-1,x+w+1,y+h+1],mat,form,op)};
P.cap=function(x1,y1,x2,y2,r,mat,form,op){var dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1e-6;return this.fill(function(x,y){var t=((x-x1)*dx+(y-y1)*dy)/l2;t=t<0?0:t>1?1:t;var ex=x1+dx*t-x,ey=y1+dy*t-y;return ex*ex+ey*ey<=r*r},[Math.min(x1,x2)-r-1,Math.min(y1,y2)-r-1,Math.max(x1,x2)+r+1,Math.max(y1,y2)+r+1],mat,form,op)};
P.poly=function(p,mat,form,op){var a=1e9,b=1e9,c=-1e9,d=-1e9,i;for(i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}
 return this.fill(function(x,y){var ins=false,n=p.length;for(var i=0,j=n-2;i<n;j=i,i+=2){var xi=p[i],yi=p[i+1],xj=p[j],yj=p[j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins}return ins},[a-1,b-1,c+1,d+1],mat,form,op)};
/* pixel suelto: color exacto ("#hex") o material+tono */
P.dot=function(x,y,mat,t,nol){if(!mat)return this;if(this.sc!==1){var k=this.sc,c=mat.charAt(0)==="#"&&t==null?mat:ramp(this.hex(mat))[t==null?2:t];return this.rect(Math.floor(x),Math.floor(y),1,1,c,null,{fx:1,nol:nol,nocast:1})}var X=Math.floor(x+this.ox),Y=Math.floor(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return this;var i=Y*this.w+X;this.m[i]=mat;this.t[i]=t==null?2:t;this.c[i]=mat.charAt(0)==="#"&&t==null?mat:ramp(this.hex(mat))[t==null?2:t];this.l[i]=0;this.q[i]=0;this.z[i]=(t==null?2:t)+.5;this.o[i]=nol?0:1;return this};
P.dots=function(a,mat,t,nol){for(var k=0;k<a.length;k+=2)this.dot(a[k],a[k+1],mat,t,nol);return this};
P.del=function(x,y){var X=Math.floor(x+this.ox),Y=Math.floor(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return this;this.m[Y*this.w+X]=undefined;return this};
P.has=function(x,y){var X=Math.floor(x+this.ox),Y=Math.floor(y+this.oy);if(X<0||Y<0||X>=this.w||Y>=this.h)return null;return this.m[Y*this.w+X]};
/* mapa de texto: cada letra → [material,tono] o "#hex" */
P.map=function(x,y,rows,key){for(var j=0;j<rows.length;j++)for(var i=0;i<rows[j].length;i++){var k=key[rows[j][i]];if(!k)continue;if(typeof k==="string")this.dot(x+i,y+j,k);else this.dot(x+i,y+j,k[0],k[1],k[2])}return this};
P.render=function(opt){opt=opt||{};if(this.tx&&LOOK.rel!==0)return relieve(this,opt);var w=this.w,h=this.h,n=w*h,cv=document.createElement("canvas");cv.width=w;cv.height=h;var g=cv.getContext("2d"),id=g.createImageData(w,h),D=id.data,i,j,x,y,col=new Array(n),t=new Int8Array(this.t);
 for(i=w;i<n;i++){if(!this.m[i]||this.c[i])continue;j=i-w;if(this.m[j]&&this.m[j]!==this.m[i]&&this.l[j]>this.l[i]&&t[i]>0)t[i]--}
 var look=LOOK.on&&!opt.plano,G={};
 if(look){var ar={},tot=0;for(i=0;i<n;i++)if(this.m[i]&&!this.c[i]){var hk=this.hex(this.m[i]);ar[hk]=(ar[hk]||0)+1;tot++}
  Object.keys(ar).forEach(function(k){var f=ar[k]/(tot||1),R0=ramp(k),q=toHsv(R0[2]),piel=q[0]>8&&q[0]<42&&q[1]>18&&q[1]<68&&q[2]>45,claro=q[2]>82&&q[1]<22,kv=1,ks=1;
   if(!piel){if(f>.2){kv=claro?.94:1-(1-LOOK.masa)*Math.min(1,(f-.12)/.25)*(opt.vivo?.45:1);ks=1.04}else if(f<.08&&q[1]>35){kv=LOOK.acento;ks=1.08}}
   G[k]=R0.map(function(c,j){c=kv===1&&ks===1?c:grade(c,kv,ks);return j===0?mix(c,LOOK.ink,(f>.2&&!piel?.76:LOOK.s0)*(piel?.55:1)):j===1?mix(c,LOOK.ink,(f>.2&&!piel?.5:LOOK.s1)*(piel?.5:1)):j===2?mix(c,LOOK.ink,LOOK.s2):c})})}
 for(i=0;i<n;i++){if(!this.m[i])continue;col[i]=this.c[i]||(look?G[this.hex(this.m[i])]:ramp(this.hex(this.m[i])))[t[i]]}
 /* separación interior: lo que queda debajo de otra pieza lleva línea de tinta (como las piernas y brazos de Nova) */
 if(look)for(i=w;i<n;i++){if(!this.m[i]||this.c[i]||!this.l[i])continue;j=i-w;if(this.m[j]&&this.m[j]!==this.m[i]&&this.l[j]>this.l[i]&&t[i]<=2)col[i]=G[this.hex(this.m[i])][0]}
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(!this.m[i])continue;var nb=[x>0?i-1:-1,x<w-1?i+1:-1,y<h-1?i+w:-1,y>0?i-w:-1];for(var q=0;q<4;q++){j=nb[q];if(j<0||!this.m[j])continue;var gg=this.ink[this.l[j]];if(!gg||this.l[j]<=this.l[i]||this.ink[this.l[i]]===gg)continue;col[i]=look?LOOK.ink:mix(ramp(this.hex(this.m[j]))[0],OL,.4);break}}
 /* luz de borde neón: la ciudad ilumina el contorno derecho/inferior del sprite (lado de sombra) */
 var rim=opt.rim!==undefined?opt.rim:PX_RIM;if(look&&!opt.orilla)rim=null;if(rim){for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(!this.m[i]||this.c[i]&&opt.rimSkipFx)continue;var er=x===w-1||!this.m[i+1],eb=y===h-1||!this.m[i+w];if(!er&&!eb)continue;var mt=this.m[i],sk=mt==="skin"||mt==="e",a=(er?.42:.22)*(t[i]<=1?1:t[i]===2?.8:.5)*(sk?.45:1);if(a>.05)col[i]=mix(col[i],rim,a)}}
 var ol=opt.ol||(look?LOOK.ink:OL);
 if(!opt.noOutline)for(y=0;y<h;y++)for(x=0;x<w;x++){i=y*w+x;if(this.m[i])continue;
  var up=y>0&&this.m[i-w]&&this.o[i-w],dn=y<h-1&&this.m[i+w]&&this.o[i+w],lf=x>0&&this.m[i-1]&&this.o[i-1],rt=x<w-1&&this.m[i+1]&&this.o[i+1];
  if(!(up||dn||lf||rt))continue;
  /* contorno selectivo (Lospec): lado iluminado (arriba/izq.) con un tono oscuro del propio objeto; lado en sombra (abajo/der.) casi negro */
  var self=this,soft=function(k){if(look)return ol;return mix(self.c[k]?mix(self.c[k],"#000000",.5):ramp(self.hex(self.m[k]))[0],ol,.45)};if(up||lf){col[i]=(up&&!lf&&y>h*.86)?soft(i-w):ol}else{col[i]=soft(dn?i+w:i+1)}}
 for(i=0;i<n;i++){if(!col[i])continue;var c=h2r(col[i]);D[i*4]=c[0];D[i*4+1]=c[1];D[i*4+2]=c[2];D[i*4+3]=255}
 g.putImageData(id,0,0);return cv};
/* ======================= RELIEVE: el pincel de los jefes =======================
   Cada forma guarda su luz continua y su centro. Encima se le pone la textura de su material (láminas y remaches, pelo, escama, tela,
   piedra, madera, papel, piel…), anclada a la pieza: si el brazo se mueve, su textura se mueve con él. Luego sombra de una pieza sobre
   otra, filos con luz, línea de tinta entre piezas, contorno grueso del lado de la sombra y un contraluz de neón. */
function semi(m){for(var h=7,i=0;i<m.length;i++)h=h*31+m.charCodeAt(i)|0;return(h>>>0)%997}
function hh(a,b,c){var h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul((c||0)|0,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn(x,y,s){var a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);var p=hh(a,b,s),q=hh(a+1,b,s),r=hh(a,b+1,s),t=hh(a+1,b+1,s);return p+(q-p)*u+(r-p)*v+(p-q-r+t)*u*v}
function md(a,b){a%=b;return a<0?a+b:a}
var TEX={
 x:function(){return 0},
 /* lámina: placas con junta, remaches, raspones y filo gastado */
 metal:function(u,w,g){var a=Math.min(g[2],g[3]),z=0;if(a<4.2)return 0;if(a>8){var P=15,H=12,f=Math.floor((w+H*8+5)/H),x=md(u+4+(f%2)*7,P),y=md(w+H*8+5,H);if(x===0||y===0)return -1.15;if(x===1||y===1)z+=.55;if(x===3&&y===3)return 1.9;if(x===3&&y===4||x===4&&y===4)return -1.2}
  var i=Math.floor(u/8),j=Math.floor(w/8),h=hh(i,j,g[4]);if(h>.6){var x2=md(u,8)-2,y2=md(w,8)-1;if(x2>=0&&x2<4&&y2===3-x2)z+=1;else if(x2>=1&&x2<4&&y2===4-x2)z-=.55}
  if(hh(u,99,g[4])>.88&&w>-g[3]*.2&&hh(u,98,g[4])*g[3]*1.6>w)z-=.7;return z},
 /* tubo o pieza cromada: bandas de reflejo */
 cromo:function(u,w,g){var v=g[2]>g[3]?w/g[3]:u/g[2];return v>-.62&&v<-.3?1.1:v>.18&&v<.4?-.9:v>.6?.7:0},
 /* pelo: mechones en filas alternadas */
 pelo:function(u,w,g){if(Math.min(g[2],g[3])<3)return 0;var y=Math.floor(w/4),x=u+(md(y,2)*3)+Math.floor(hh(Math.floor(u/6),y,g[4])*2),a=md(x,6),b=md(w,4);return a===b+1?-1.05:a===b+2?.75:a===b&&b<2?.3:0},
 lana:function(u,w,g){var y=Math.floor(w/5),x=u+md(y,2)*3,a=md(x,6)-2.5,b=md(w,5)-2,d=a*a+b*b*1.3;return d>6.4?-1:a<0&&b<0&&d>1?.8:0},
 /* escama */
 escama:function(u,w,g){if(Math.min(g[2],g[3])<4)return 0;var y=Math.floor(w/4),x=md(u+md(y,2)*3,6),b=md(w,4),c=[1,0,0,1,2,2][x];return b===3-c?-1.1:b===(x<3?1:2)-c&&x<4?.8:0},
 /* piel con cuerpo: músculo suave, venas y poros en racimo */
 piel:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<4)return 0;return(vn(u/6,w/5,g[4])-.5)*.75},
 cuero:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<4)return 0;var n=vn(u/7,w/5,g[4]),z=(n-.5)*1;var k=vn(u/5+9,w/4,g[4]+3);if(Math.abs(k-.5)<.035)z-=1;if(hh(Math.floor(u/3),Math.floor(w/3),g[4])>.93&&md(u,3)<2&&md(w,3)===0)z+=.8;return z},
 /* tela: pliegues que caen y se abren hacia abajo */
 tela:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<4)return 0;var q=(w+g[3])/(2*g[3]+1),n=(vn(u/9,w/14,g[4])-.5)*3.4,k=Math.sin((u*(1-.12*q)+n+w*.16)/2.15);return k>.72?-.95*(.45+q*.75):k<-.8?.8*(.4+q*.6):0},
 mezclilla:function(u,w,g){var z=TEX.tela(u,w,g)*.8;if(md(u+w,4)===0&&hh(u,w,g[4])>.45)z+=.35;return z},
 /* piedra y asfalto: lajas con grieta y grano */
 piedra:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<3.5)return 0;var S=11,ci=Math.floor(u/S),cj=Math.floor(w/S),b1=1e9,b2=1e9,id=0,ck=ci*64+cj,V=g[6]||(g[6]={}),P=V[ck],i;if(!P){P=V[ck]=[];for(i=-1;i<2;i++)for(var j=-1;j<2;j++)P.push((ci+i+.15+hh(ci+i,cj+j,g[4])*.7)*S,(cj+j+.15+hh(cj+j,ci+i,g[4]+5)*.7)*S,(ci+i)*7+(cj+j))}for(i=0;i<27;i+=3){var x=u-P[i],y=w-P[i+1],d=x*x+y*y;if(d<b1){b2=b1;b1=d;id=P[i+2]}else if(d<b2)b2=d}b1=Math.sqrt(b1);b2=Math.sqrt(b2);var e=b2-b1;if(a>7&&e<.9)return -1.3;var z=(hh(id,3,g[4])-.5)*.75;if(a>7&&e<2&&w<g[3])z+=.5;var p=hh(Math.floor(u/2),w,g[4]+1);if(p>.94)z+=.9;else if(p<.05)z-=.7;return z},
 roca:function(u,w,g){return TEX.piedra(u,w,g)},
 /* madera: veta y nudos */
 madera:function(u,w,g){var lar=g[2]>g[3],a=lar?w:u,b=lar?u:w,n=vn(b/9,a/3,g[4])*3.6,k=md(a+n,4);var z=k<1?-1:k<2?.45:0;if(Math.min(g[2],g[3])<3)z*=.6;return z},
 /* papel picado en flecos */
 papel:function(u,w,g){var b=md(w,5),y=Math.floor(w/5),x=u+md(y,2)*2;return b===4?(md(x,4)<2?-1.4:-.5):b>=2&&md(x,4)===3?-1:b===0?.75:0},
 /* gelatina: burbujas y luz que se junta abajo */
 gel:function(u,w,g){var a=Math.min(g[2],g[3]),z=0;if(a<4)return .3;var S=12,ci=Math.floor(u/S),cj=Math.floor(w/S);if(hh(ci,cj,g[4])>.42){var x=u-(ci+.3+hh(ci,cj,3)*.4)*S,y=w-(cj+.3+hh(cj,ci,5)*.4)*S,r=1.6+hh(ci,cj,8)*2,d=Math.hypot(x,y);if(d<r+.5&&d>r-.6)z+=x+y<0?1.3:.55;else if(d<=r-.6)z-=.35}var q=(u*u)/(g[2]*g[2])+(w*w)/(g[3]*g[3]);if(q>.62&&w>g[3]*.35)z+=1;return z},
 /* vidrio y pantalla: dos rayas de reflejo */
 vidrio:function(u,w,g){var k=md(u+w,26);return k<3?1.2:k>4&&k<6?1:0},
 pantalla:function(u,w){return md(w,3)===0?-.6:0},
 oro:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<2.5)return .25;var k=Math.sin((u+w*1.3)/2.7+g[4]);return k>.8?1:k<-.82?-.95:0},
 hueso:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<2.5)return 0;var lar=g[2]>g[3],q=lar?u:w,z=0;if(md(q+Math.round(vn(u/3,w/3,g[4])*2),6)===0)z-=.75;if(w>g[3]*.45)z-=.5;return z},
 /* goma con dibujo */
 goma:function(u,w,g){if(Math.min(g[2],g[3])<4)return 0;return md(u+w,5)===0?-.8:md(u-w,7)===0?.6:0},
 pluma:function(u,w,g){var k=md(w*2+Math.abs(u),6);return k===0?-1:k===2?.6:0},
 masa:function(u,w,g){var n=vn(u/4,w/4,g[4]);return n>.72?.8:n<.24?-.8:0},
 flor:function(u,w,g){var a=Math.atan2(w,u),k=Math.cos(a*5+g[4]);return k<-.55?-1:k>.75?.6:0},
 cabello:function(u,w,g){var k=md(u+Math.round(vn(w/8,u/9,g[4])*3),4);return k===0?-1:k===1?.6:0},
 /* membrana: poros en anillo y venas */
 virus:function(u,w,g){var a=Math.min(g[2],g[3]);if(a<5)return 0;var S=11,ci=Math.floor(u/S),cj=Math.floor(w/S),z=0;var x=u-(ci+.3+hh(ci,cj,g[4])*.4)*S,y=w-(cj+.3+hh(cj,ci,g[4]+2)*.4)*S,r=1.8+hh(ci,cj,9)*1.8,d=Math.hypot(x,y);if(d<r-.4)return -1.3;if(d<r+.9)z+=x+y<0?-.4:.95;else{var k=vn(u/8,w/8,g[4]+4);if(Math.abs(k-.5)<.045)z+=.9;else if(k<.36)z-=.45}return z},
 /* humo y sombra viva: jirones */
 humo:function(u,w,g){var n=vn(u/6,w/9,g[4]);return n>.66?.9:n<.32?-.9:0},
 chicle:function(u,w,g){var q=u/g[2]+w/g[3];return q<-.7&&q>-1.05?1:0}
};
/* filo: cuánta luz agarra el borde de arriba y cuánta sombra el de abajo */
var FILO={metal:[1.1,.9],cromo:[.9,.8],piedra:[.8,.9],roca:[.8,.9],oro:[1,1],madera:[.7,.8],vidrio:[1,.6],tela:[.5,.7],mezclilla:[.5,.7],cuero:[.5,.8],piel:[.35,.75],pelo:[.4,.6],lana:[.4,.6],escama:[.5,.7],hueso:[.4,.8],papel:[.5,.7],gel:[1,.4],goma:[.5,.7],x:[.4,.6]},F0=[.4,.6],GC={},RG={};
/* rampa del pincel: cada paso gira cerca de 18° (sombras a violeta, luces a amarillo), la saturación manda en el centro y el salto de luz
   se achica conforme sube. Nunca muy vivo Y muy claro a la vez. */
function rampaR(hex){var q=toHsv(hex),h=q[0],s=q[1],v=q[2],gr=s<11;if(gr){h=242;s=Math.max(s,7)}var k=gr?.35:1,pi=q[0]>8&&q[0]<42&&s>18&&s<72&&v>45,LH=pi?38:52;if(pi)k=.72;
 return[hsv(tw(h,262,34*k),Math.min(90,s*1.02+10),v*.50),hsv(tw(h,262,17*k),Math.min(92,s*1.04+6),v*.74),hsv(h,s,v),hsv(tw(h,LH,15*k),s*(pi?.86:.80),Math.min(98,v+(100-v)*.42+3)),hsv(tw(h,LH,28*k),s*(pi?.56:.46),Math.min(100,v+(100-v)*.74+6))]}
function relieve(S,opt){var w=S.w,h=S.h,n=w*h,m=S.m,C=S.c,Q=S.q,l=S.l,Z=S.z,o=S.o,GE=S.GE,ink=LOOK.ink,i,j,x,y,g,b,SU=S.sub||0;
 /* materiales a números y recuadro ocupado: todo lo demás corre sobre arreglos simples */
 var M=new Uint8Array(n),F=new Uint8Array(n),t=new Int8Array(n),kp=new Uint8Array(n),col=new Array(n),ids={},MT=[null],nm=1,x0=w,x1=0,y0=h,y1=0,ar=[0],tot=0;
 for(i=0;i<n;i++){var a=m[i];if(!a)continue;var k=ids[a];if(!k){k=ids[a]=nm++;MT[k]=S.hex(a);ar[k]=0}M[i]=k;if(C[i])F[i]=1;else{ar[k]++;tot++}x=i%w;y=(i-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 var X0=Math.max(2,x0),X1=Math.min(w-3,x1),Y0=Math.max(3,y0),Y1=Math.min(h-3,y1);
 var FN=GE.map(function(g){return g&&TEX[g[5]]||null}),FI=GE.map(function(g){return g?FILO[g[5]]||F0:F0}),BG=GE.map(function(g){return g?Math.min(g[2],g[3])>2.6:false});
 for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){i=y*w+x;if(!M[i]||F[i])continue;var lq=Q[i],mi=M[i];g=GE[lq];if(!g){b=Math.floor(Z[i]);t[i]=b<0?0:b>4?4:b;kp[i]=1;continue}var d=FN[lq]?FN[lq](x-g[0],y-g[1],g):0,z=Z[i]+d;/* sub-pixel (Metal Slug): el brillo se corre dentro de la pieza en vez de mover pixeles */if(SU&&BG[lq])z+=SU*((x-g[0])/(g[2]+1)*.6-(y-g[1])/(g[3]+1)*.5);/* luz que rebota del piso */if(BG[lq]&&g[3]>5&&z<1.35){var yy=(y-g[1])/g[3],xx=(x-g[0])/g[2];if(yy>.5&&yy<.9&&xx>-.35&&xx<.8)z+=.75}if(d>1.2||d<-1)kp[i]=1;
  if(x<X0||x>X1||y<Y0||y>Y1){t[i]=z<0?0:z>=5?4:z|0;continue}
  /* filos de la pieza */
  if(BG[lq]){var up=i-w,lf=i-1,dn=i+w,rt=i+1;if(!M[up]||Q[up]<lq&&!F[up]||!M[lf]||Q[lf]<lq&&!F[lf])z+=FI[lq][0];else if(!M[dn]||Q[dn]<lq&&!F[dn]||!M[rt]||Q[rt]<lq&&!F[rt])z-=FI[lq][1]}
  /* sombra que echa la pieza de encima (arriba a la izquierda) */
  var L=l[i];if(L){if(l[j=i-w]>L&&M[j]!==mi)z-=1.3;else if(l[j=i-w-1]>L&&M[j]!==mi)z-=1.1;else if(l[j=i-w*2]>L&&M[j]!==mi)z-=.9;else if(l[j=i-w*2-2]>L&&M[j]!==mi)z-=.7;else if(l[j=i-w*3-1]>L&&M[j]!==mi)z-=.55}
  t[i]=z<0?0:z>=5?4:z|0}
 /* racimos limpios: un pixel solo que no es detalle a propósito se junta con sus vecinos */
 var D4=[-1,1,-w,w];for(var v=0;v<2;v++){var t0=new Int8Array(t);for(y=Y0;y<=Y1;y++)for(i=y*w+X0,x=X0;x<=X1;x++,i++){mi=M[i];if(!mi||F[i]||kp[i])continue;var a1=t0[i],eq=0,su=0,ne=0;for(b=0;b<4;b++){j=i+D4[b];if(M[j]===mi&&!F[j]){ne++;su+=t0[j];if(t0[j]===a1)eq++}}if(ne>2&&!eq)t[i]=Math.round(su/ne)}}
 var gk=opt.gk||S.gk,G=gk&&GC[gk];if(!G){G={};if(gk)GC[gk]=G}
 var hs={};for(k=1;k<nm;k++)hs[MT[k]]=(hs[MT[k]]||0)+ar[k];
 for(var hk in hs)if(!G[hk]){var f=hs[hk]/(tot||1),q=toHsv(hk),R0=q[2]<33&&f>.03?rampaR(hsv(q[0],q[1]*.92,33)):rampaR(hk);q=toHsv(R0[2]);var piel=q[0]>8&&q[0]<42&&q[1]>18&&q[1]<68&&q[2]>45,kv=1;if(!piel&&f>.18&&q[2]>40)kv=1-.16*Math.min(1,(f-.12)/.25);
  G[hk]=R0.map(function(c,j){if(kv!==1&&j<3)c=grade(c,kv,1.04);return j===0?mix(c,ink,piel?.42:.7):j===1?mix(c,ink,piel?.16:.34):c})}
 var RM=MT.map(function(a){return a&&G[a]}),IK=S.ink;
 for(y=y0;y<=y1;y++)for(i=y*w+x0,x=x0;x<=x1;x++,i++){if(M[i])col[i]=F[i]?C[i]:RM[M[i]][t[i]]}
 /* tinta entre piezas: la de abajo recibe la línea */
 var N4=[-w,-1,1,w];for(y=Math.max(1,y0);y<=Math.min(h-2,y1);y++)for(x=Math.max(1,x0);x<=Math.min(w-2,x1);x++){i=y*w+x;if(!M[i])continue;L=l[i];for(b=0;b<4;b++){j=i+N4[b];if(l[j]<=L||!M[j])continue;var gg=IK[l[j]];if(gg&&IK[L]!==gg){col[i]=ink;break}if(b<2&&L&&!F[i]&&!F[j]&&M[j]!==M[i]){col[i]=RM[M[i]][0];break}}}
 /* contraluz de neón: una línea adentro del borde derecho, solo en la parte alta */
 var rim=opt.rim,E=new Uint8Array(n),RX={};for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){i=y*w+x;if(!M[i]||!o[i])continue;var er=x>=w-1||!M[i+1],eb=y>=h-1||!M[i+w];if(er||eb)E[i]=er?1:2}
 if(rim&&LOOK.rim!==0)for(y=y0;y<=y0+(y1-y0+1)*.8;y++)for(x=Math.max(1,x0);x<=x1;x++){i=y*w+x;if(E[i]!==1||F[i])continue;j=i-1;if(!M[j]||F[j])continue;var fy=(y-y0)/(y1-y0+1)<.55,rk=col[j]+fy;col[j]=RX[rk]||(RX[rk]=mix(col[j],rim,fy?.5:.28))}
 /* lado de la sombra: contorno de dos pixeles */
 for(y=y0;y<=y1;y++)for(i=y*w+x0,x=x0;x<=x1;x++,i++)if(E[i]&&!F[i]&&t[i]<4&&M[i-1])col[i]=ink;
 if(!opt.noOutline)for(y=Math.max(0,y0-1);y<=Math.min(h-1,y1+1);y++)for(x=Math.max(0,x0-1);x<=Math.min(w-1,x1+1);x++){i=y*w+x;if(M[i])continue;if(y>0&&M[i-w]&&o[i-w]||y<h-1&&M[i+w]&&o[i+w]||x>0&&M[i-1]&&o[i-1]||x<w-1&&M[i+1]&&o[i+1])col[i]=ink}
 var cv=document.createElement("canvas");cv.width=w;cv.height=h;var cx=cv.getContext("2d"),id=cx.createImageData(w,h),D=new Uint32Array(id.data.buffer);for(i=0;i<n;i++){var ch=col[i];if(!ch)continue;var c=RG[ch];if(c===undefined){var c3=h2r(ch);c=RG[ch]=(255<<24|c3[2]<<16|c3[1]<<8|c3[0])>>>0}D[i]=c}cx.putImageData(id,0,0);cv._rel=1;return cv}
function big(cv,k){var c=document.createElement("canvas");c.width=cv.width*k;c.height=cv.height*k;var g=c.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,c.width,c.height);return c}
/* silueta blanca para el destello de golpe */
function flash(cv,colr){var c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;var g=c.getContext("2d");g.drawImage(cv,0,0);g.globalCompositeOperation="source-atop";g.fillStyle=colr||"#fff";g.fillRect(0,0,c.width,c.height);return c}
/* cuadros intermedios: se mezclan las DOS poses vecinas (no la imagen), así el brazo pasa por en medio y se vuelve a dibujar */
function tween(fn,st,f,ph,n,o){var i=Math.floor(f),k=f-i;if(k<.01)return fn(st,i,ph);o=o||{};var j=i+1,A=fn(st,i,ph),B;if(o.fin&&j>=n)B=fn(o.fin,0,ph);else B=fn(st,j>=n?(o.quieto?n-1:0):j,ph);
 for(var q in A){var a=A[q],b=B[q];if(q==="f")A.f=i+k;else if(q==="ph"||q==="k"&&b==null)continue;else if(typeof a==="number"&&typeof b==="number"){if(q==="a"&&b<a-1)b+=Math.PI*2;A[q]=a+(b-a)*k}else if(Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&typeof a[0]==="number")A[q]=a.map(function(v,z){return typeof v==="number"&&typeof b[z]==="number"?v+(b[z]-v)*k:v})}
 if("a" in A&&"s" in A&&"c" in A){A.s=Math.sin(A.a);A.c=Math.cos(A.a)}return A}
/* medio cuadro en calidad normal; cuadro entero en la más baja */
function paso(x){var G=typeof window!=="undefined"&&window.N&&window.N.GFX,k=G&&G.q<1?1:2;return Math.floor(x*k)/k}
return{tween:tween,paso:paso,lv:function(z){LV=z},TEX:TEX,GC:GC,LOOK:LOOK,rim:function(c){PX_RIM=c},S:S,hsv:hsv,toHsv:toHsv,ramp:ramp,mix:mix,sph:sph,cyl:cyl,flat:flat,big:big,flash:flash,OL:OL,hsl:hsl,toHsl:toHsl}})();
