/* NEONIA · LUZ: el cuadro completo pasa por la tarjeta gráfica (WebGL) antes de llegar a la pantalla.
   Todo se calcula pixel por pixel a la resolución del juego, así que nunca se ve borroso:
   · la noche oscurece y cada luz pinta con su color, en bandas duras con tramado de Bayer (nada de degradado suave)
   · el piso y los objetos tienen relieve: la luz que pasa por un lado marca sus orillas
   · lo que es neón (muy vivo y brillante) se queda encendido y suelta brillo
   · cada mundo tiene su propia receta de color: sombra, luz, contraste y saturación
   · sombras largas con dirección para héroes, bugs, jefes y objetos
   Si el celular no puede con WebGL o va lento, el juego regresa solo a la atmósfera anterior (g_atmo.js). */
(function(N){"use strict";
var Z=N.LUZ={on:1,ok:null,L:[],cola:[],ms:0,n:0,err:null},MX=28,cv=null,gl=null,P0,P1,P2,T0,FA,FB,W=0,H=0,bw=0,bh=0,U={},buf,FL=new Float32Array(MX*4),FC=new Float32Array(MX*3);
/* receta: amb = luz de la noche · g = cuánto se levantan los oscuros · so/lu = tinte de sombras y de luces · sa saturación · co contraste · ne brillo */
var RC={barrio:{amb:[.58,.50,.84],g:.74,so:[.10,.03,.26],lu:[1.05,.94,1.0],sa:1.16,co:.34,ne:.85},
 tianguis:{amb:[.70,.48,.62],g:.74,so:[.15,.03,.18],lu:[1.10,.98,.84],sa:1.15,co:.34,ne:.7},
 azoteas:{amb:[.52,.60,.96],g:.74,so:[.0,.09,.30],lu:[1.0,1.02,1.04],sa:1.12,co:.34,ne:.75},
 metro:{amb:[.54,.63,.66],g:.76,so:[.02,.09,.13],lu:[1.04,1.04,.90],sa:1.1,co:.36,ne:.75},
 nube:{amb:[.56,.56,1.0],g:.78,so:[.07,.04,.26],lu:[.98,1.02,1.08],sa:1.16,co:.28,ne:.9},
 feria:{amb:[.70,.48,.74],g:.76,so:[.16,.02,.20],lu:[1.08,.98,.92],sa:1.18,co:.32,ne:.85},
 panteon:{amb:[.44,.42,.76],g:.74,so:[.06,.03,.20],lu:[1.12,.98,.80],sa:1.14,co:.38,ne:.8},
 arena:{amb:[.60,.50,.74],g:.80,so:[.10,.02,.18],lu:[1.08,.98,.96],sa:1.1,co:.32,ne:.7},
 tortilleria:{amb:[.74,.56,.50],g:.76,so:[.16,.05,.08],lu:[1.10,1.0,.84],sa:1.1,co:.34,ne:.7},
 xochimilco:{amb:[.40,.62,.66],g:.76,so:[.01,.09,.14],lu:[1.06,1.04,.90],sa:1.14,co:.34,ne:.75},
 estadio:{amb:[.56,.68,.62],g:.80,so:[.03,.10,.12],lu:[1.04,1.04,.98],sa:1.1,co:.32,ne:.65},
 piramide:{amb:[.64,.50,.48],g:.76,so:[.14,.05,.10],lu:[1.12,1.0,.80],sa:1.12,co:.36,ne:.8},
 laboratorio:{amb:[.46,.68,.62],g:.78,so:[.02,.10,.11],lu:[1.0,1.06,.98],sa:1.1,co:.34,ne:.85},
 planta:{amb:[.44,.50,.70],g:.74,so:[.05,.05,.17],lu:[1.10,1.02,.82],sa:1.1,co:.38,ne:.9},
 nucleo:{amb:[.52,.38,.76],g:.74,so:[.13,.0,.22],lu:[1.06,.94,1.04],sa:1.2,co:.36,ne:.95},
 badbuncio:{amb:[.74,.58,.56],g:.78,so:[.16,.05,.13],lu:[1.10,1.0,.86],sa:1.12,co:.32,ne:.7},
 mia:{amb:[.74,.56,.80],g:.80,so:[.16,.04,.20],lu:[1.06,.98,1.02],sa:1.14,co:.28,ne:.85},
 saul:{amb:[.46,.66,.74],g:.78,so:[.02,.09,.16],lu:[1.08,1.04,.92],sa:1.14,co:.32,ne:.75},
 _:{amb:[.56,.46,.80],g:.76,so:[.10,.03,.22],lu:[1.05,.98,.98],sa:1.12,co:.34,ne:.8}};
Z.RC=RC;
var VS="attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
/* 1 · recoge lo que brilla */
var F1="precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 p;vec3 k(vec2 o){vec3 c=texture2D(t,vec2(v.x,1.-v.y)+o*p).rgb;float M=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b));return c*smoothstep(.58,.92,M)*(.22+.78*smoothstep(.22,.6,(M-m)/max(M,.01)));}void main(){gl_FragColor=vec4((k(vec2(-1.,-1.))+k(vec2(1.,-1.))+k(vec2(-1.,1.))+k(vec2(1.,1.)))*.25,1.);}";
/* 2 · lo esparce */
var F2="precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.204;c+=(texture2D(t,v+p*1.41).rgb+texture2D(t,v-p*1.41).rgb)*.304;c+=(texture2D(t,v+p*3.29).rgb+texture2D(t,v-p*3.29).rgb)*.094;gl_FragColor=vec4(c,1.);}";
/* 3 · luz, relieve y color */
var F3="#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec2 v;uniform sampler2D t,b;uniform vec2 s;uniform vec2 cam;uniform vec4 L["+MX+"];uniform vec3 C["+MX+"];uniform vec3 amb,so,lu;uniform vec4 k;uniform vec4 q;uniform float vi,re,T;"+
"float lm(vec2 o){return dot(texture2D(t,(o+.5)/s).rgb,vec3(.3,.59,.11));}"+
"float by(vec2 p){p=mod(p,4.);float x=p.x,y=p.y;float r=mod(x+2.*mod(y,2.),2.)*0.;vec4 m=y<1.?vec4(0.,8.,2.,10.):y<2.?vec4(12.,4.,14.,6.):y<3.?vec4(3.,11.,1.,9.):vec4(15.,7.,13.,5.);return ((x<1.?m.x:x<2.?m.y:x<3.?m.z:m.w)+.5)/16.-.5+r;}"+
"void main(){vec2 p=floor(vec2(v.x,1.-v.y)*s);vec3 c=texture2D(t,(p+.5)/s).rgb;float M=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b)),sa=(M-m)/max(M,.01);"+
"vec2 n=vec2(lm(p-vec2(1.,0.))-lm(p+vec2(1.,0.)),lm(p-vec2(0.,1.))-lm(p+vec2(0.,1.)));float ba=by(p+floor(cam));"+
"vec3 base=pow(c,vec3(k.x));"+
/* la luna: siempre arriba a la izquierda */
"vec2 w=(p+cam)*.0062+vec2(T*.021,T*.012);float nb=sin(w.x*3.1+sin(w.y*2.3)*1.4)+sin(w.y*4.1-w.x*1.7+sin(w.x*2.9)*1.2);nb=floor(smoothstep(-.5,1.1,nb)*3.+ba*.8+.4)/3.;"+/* nubes que cruzan */"vec3 a=amb*(1.+clamp(dot(n,vec2(.62,.78)),-.4,.5)*re)*mix(1.,.80+.24*nb,q.w);vec3 hz=vec3(0.);"+
"for(int i=0;i<"+MX+";i++){vec4 l=L[i];if(l.w<=0.)break;vec2 d=(l.xy-p)*vec2(1.,1.42);float u=length(d)/l.z;if(u<1.){float f=1.-u;f=f*f*(3.-2.*f);float w=clamp(1.+dot(n,d/max(1.,length(d)))*re*2.2,.45,1.9);a+=C[i]*f*w*l.w;hz+=C[i]*f*f*l.w;}}"+
/* bandas duras con tramado: así ilumina el pixel art */
"float A=max(a.r,max(a.g,a.b)),A1=A<1.05?A:1.05+(A-1.05)/(1.+(A-1.05)*2.2),B=floor(A1*q.x+ba*q.y+.5)/q.x;a*=B/max(A,.001);"+/* donde hay mucha luz, el color se vuelve más neutro y no se quema */"a=mix(a,vec3(dot(a,vec3(.34))),smoothstep(1.,1.45,A1)*.35);"+
"vec3 o=base*a;"+
/* el neón no se apaga */
"float em=smoothstep(.56,.86,M)*smoothstep(.34,.66,sa);o=mix(o,max(o,c*1.04),em*.86);"+
"float wh=smoothstep(.9,.99,m);o=mix(o,c*.94,wh*.55);"+
"float hv=floor(max(hz.r,max(hz.g,hz.b))*10.+ba*.6)/10.;o+=hz/max(.001,max(hz.r,max(hz.g,hz.b)))*max(0.,hv)*q.z;"+
"o+=texture2D(b,v).rgb*k.w;"+
/* color del mundo */
"float Y=clamp(dot(o,vec3(.3,.59,.11)),0.,1.);o=mix(vec3(Y),o,k.z);o+=so*(1.-Y)*(1.-Y)*.30*smoothstep(0.,.05,M);o*=mix(vec3(1.),lu,smoothstep(.2,.8,Y));o=clamp(o,0.,1.);o=mix(o,o*o*(3.-2.*o),k.y);"+
"vec2 e=(p/s-.5)*2.;float V=dot(e,e);V=floor(smoothstep(.75,2.1,V)*7.+ba*.7)/7.;o*=1.-clamp(V,0.,1.)*vi;gl_FragColor=vec4(o,1.);}";
function sh(ty,s){var x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x)||"sombreador");return x}
function pr(f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,"a");gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||"programa");return p}
function tx(li){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);var f=li?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x}
function fb(w,h){var t=tx(1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t:t,f:f}}
function un(p,L){var o={};L.forEach(function(k){o[k]=gl.getUniformLocation(p,k)});return o}
function abre(){try{cv=document.createElement("canvas");var op={alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:"high-performance"};gl=cv.getContext("webgl",op)||cv.getContext("experimental-webgl",op);if(!gl)throw new Error("sin webgl");
  P0=pr(F1);P1=pr(F2);P2=pr(F3);U.a=un(P0,["t","p"]);U.b=un(P1,["t","p"]);U.c=un(P2,["t","b","s","cam","L","C","amb","so","lu","k","q","vi","re","T"]);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);T0=tx(0);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);W=H=0;
  cv.addEventListener("webglcontextlost",function(e){e.preventDefault();Z.ok=false},false);cv.addEventListener("webglcontextrestored",function(){Z.ok=null},false);Z.ok=true}catch(x){Z.ok=false;Z.err=String(x&&x.message||x)}}
/* ¿se usa en este cuadro? calidad media o alta, dentro de una partida */
Z.activa=function(){if(!Z.on||window.__SINLUZ||N.scr!=="game"||!N.R)return false;var o=N.S&&N.S.opts;if(o&&(o.luz===0||(o.luz==null||o.luz<0)&&o.luzA0))return false;if(N.GFX&&N.GFX.q<2)return false;if(Z.ok===null)abre();return Z.ok===true};
function rgb(h){if(typeof h!=="string"||h.charAt(0)!=="#")return[1,1,1];var n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}
var CC={};function col(h){return CC[h]||(CC[h]=(function(){var c=rgb(h),M=Math.max(c[0],c[1],c[2],.01);return[c[0]/M,c[1]/M,c[2]/M]})())}
function pinta(p,des,w,h){gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,des);gl.viewport(0,0,w,h)}
/* un cuadro cualquiera (partida o cinemática): A = [x, y, radio, color, fuerza, prioridad] en coordenadas del mundo */
function cuadro(g,t,cx,cy,LW,LH,A,r,o){var i,n=0,gw=o.gw==null?1:o.gw,pul=o.pul||[1,1,1];
 if(W!==LW||H!==LH){W=LW;H=LH;cv.width=W;cv.height=H;bw=Math.max(2,Math.ceil(W/3));bh=Math.max(2,Math.ceil(H/3));if(FA){gl.deleteFramebuffer(FA.f);gl.deleteTexture(FA.t);gl.deleteFramebuffer(FB.f);gl.deleteTexture(FB.t)}FA=fb(bw,bh);FB=fb(bw,bh)}
 A.sort(function(p,q){return q[5]-p[5]});for(i=0;i<A.length&&n<MX;i++){var a=A[i],c=col(a[3]);FL[n*4]=a[0]-cx;FL[n*4+1]=a[1]-cy;FL[n*4+2]=a[2];FL[n*4+3]=a[4];FC[n*3]=c[0];FC[n*3+1]=c[1];FC[n*3+2]=c[2];n++}for(i=n;i<MX;i++)FL[i*4+3]=0;Z.n=n;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,g.canvas);
 pinta(P0,FA.f,bw,bh);gl.uniform1i(U.a.t,0);gl.uniform2f(U.a.p,.75/W,.75/H);gl.drawArrays(gl.TRIANGLES,0,3);
 pinta(P1,FB.f,bw,bh);gl.bindTexture(gl.TEXTURE_2D,FA.t);gl.uniform1i(U.b.t,0);gl.uniform2f(U.b.p,1/bw,0);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindFramebuffer(gl.FRAMEBUFFER,FA.f);gl.bindTexture(gl.TEXTURE_2D,FB.t);gl.uniform2f(U.b.p,0,1/bh);gl.drawArrays(gl.TRIANGLES,0,3);
 pinta(P2,null,W,H);gl.bindTexture(gl.TEXTURE_2D,T0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,FA.t);gl.activeTexture(gl.TEXTURE0);var u=U.c;gl.uniform1i(u.t,0);gl.uniform1i(u.b,1);gl.uniform2f(u.s,W,H);gl.uniform2f(u.cam,cx,cy);gl.uniform4fv(u.L,FL);gl.uniform3fv(u.C,FC);gl.uniform3f(u.amb,r.amb[0]*pul[0],r.amb[1]*pul[1],r.amb[2]*pul[2]);gl.uniform3fv(u.so,r.so);gl.uniform3fv(u.lu,r.lu);gl.uniform4f(u.k,r.g,r.co,r.sa,r.ne*gw);gl.uniform1f(u.T,t%4096);gl.uniform4f(u.q,8,.5,.13,o.nub==null?1:o.nub);gl.uniform1f(u.vi,o.vi==null?.5:o.vi);gl.uniform1f(u.re,o.re==null?1:o.re);gl.drawArrays(gl.TRIANGLES,0,3);
 g.imageSmoothingEnabled=false;g.globalAlpha=1;g.globalCompositeOperation="copy";g.drawImage(cv,0,0);g.globalCompositeOperation="source-over"}
/* para las cinemáticas: receta propia; devuelve false si no hay tarjeta gráfica */
Z.pinta=function(g,t,W0,H0,A,r,o){if(!Z.on||window.__SINLUZ)return false;var q=N.S&&N.S.opts;if(q&&(q.luz===0||(q.luz==null||q.luz<0)&&q.luzA0))return false;if(Z.ok===null)abre();if(Z.ok!==true)return false;for(var i=0;i<A.length;i++)if(A[i].length<6)A[i][5]=A[i][4]*A[i][2];cuadro(g,t,0,0,W0,H0,A,r||RC._,o||{});return true};
/* jefe:{fase:[luz propia, resplandor, luz de la arena]} */
var CLARO={ajolote:{1:[.03,.35,.62],2:[.03,.4,.7]}};Z.CLARO=CLARO;
/* L: [x,y,radio,color,fuerza] en coordenadas del mundo */
Z.post=function(g,t,cx,cy,LW,LH,L){var t0=performance.now(),R=N.R,P=R.P,S=R.S||{},r=RC[S.map||S.id]||RC[S.id]||RC._,i,A=[];
 /* luces: el héroe, los amigos, las del mapa, balas y efectos; ganan las más fuertes */
 A.push([P.x,P.y-6,124,"#ffe2c4",.36,9e9]);for(var k in(N.NET&&N.NET.fr||{})){var f=N.NET.fr[k];if(R.coop&&f&&!f.out)A.push([f.x,f.y-6,100,"#ffe2c4",.32,8e9])}
 var b=R.boss&&!R.boss.dead?R.boss:R.mini&&!R.mini.dead?R.mini:null;/* cuerpos grandes de piel clara: menos resplandor, para que no se quemen */var cl=b&&b===R.boss&&(CLARO[b.bid]||{})[b.ph||1]||null;if(b)A.push([b.x,b.y-(b.h||60)*.4,R.boss?128:92,b.luzC||"#ffd0e8",cl?cl[0]:b._s&&b._s._ho?.15:.34,7e9]);
 if(R.arena)A.push([R.arena.x,R.arena.y,R.arena.r*1.45,R.arena.luz||"#e6d4ff",(R.arena.esc?.42:.30)*(cl?cl[2]:1),6e9]);
 if(N.LITE)try{N.LITE(function(x,y,q,f){L.push([x,y,q*.75,"#ffd8a0",f*.34])})}catch(e){}
 for(i=0;i<L.length;i++){var l=L[i];if(!l||!isFinite(l[0])||!isFinite(l[1])||!(l[2]>0))continue;var x=l[0]-cx,y=l[1]-cy,rr=l[2]*1.62+6;if(x+rr<0||y+rr<0||x-rr>LW||y-rr>LH)continue;var ti=l[2]<34?.88+.12*Math.sin(t*(7+(l[0]*13%5))+l[0]*.7+l[1]):.96+.04*Math.sin(t*3.1+l[0]);A.push([l[0],l[1],rr,l[3],Math.min(1.35,l[4]*3.5)*ti,l[2]*l[4]*(l[2]>24?6:1)])}
 cuadro(g,t,cx,cy,LW,LH,A,r,{gw:(N.S.opts&&N.S.opts.glow===0?0:1)*(cl?cl[1]:1),pul:R.ev&&R.ev.k==="eclipse"?[1.25,.62,.62]:[1,1,1],nub:/nube|nucleo|metro|laboratorio|tortilleria|planta/.test(S.map||S.id||"")||R.arena?0:1});
 /* lo que no se ilumina: números, globos y avisos */
 if(Z.cola.length){g.save();g.translate(-cx,-cy);Z.cola.forEach(function(f){try{f(g,t)}catch(x){}});g.restore();Z.cola.length=0}
 Z.ms+=(performance.now()-t0-Z.ms)*.05};
/* ---------- lo que brilla, ilumina ----------
   Mira una sola vez los pixeles de cada objeto o bug: si trae neón (muy vivo y claro), saca su color promedio y le pone su propia luz. */
var EM=new WeakMap(),ET={};
function brillo(im){var q=EM.get(im);if(q!==undefined)return q;q=null;try{var w=im.width,h=im.height,c=im.getContext?im:null;if(!c){c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0)}
  var d=c.getContext("2d").getImageData(0,0,w,h).data,n=0,R=0,G=0,B=0,X=0,Y=0,tot=0;for(var i=0;i<d.length;i+=4){if(d[i+3]<150)continue;tot++;var M=Math.max(d[i],d[i+1],d[i+2]),m=Math.min(d[i],d[i+1],d[i+2]);if(M<205||(M-m)/M<.5)continue;n++;R+=d[i];G+=d[i+1];B+=d[i+2];X+=(i/4)%w;Y+=(i/4/w)|0}
  if(n>7&&n>tot*.02){R/=n;G/=n;B/=n;q={x:X/n-w/2,y:Y/n-h,r:Math.min(64,17+Math.sqrt(n)*2.6),a:Math.min(.32,.10+n/900),c:"#"+((1<<24)|(R|0)<<16|(G|0)<<8|(B|0)).toString(16).slice(1)}}}catch(e){}EM.set(im,q);return q}
Z.brillan=function(ents,L){var n=0;for(var i=0;i<ents.length&&n<60;i++){var o=ents[i],q;if(o.o&&o.o.img&&o.o.img.width<170){var b=o.o;q=brillo(b.img);if(q){L.push([b.x+b.img.width/2+q.x,b.y+b.img.height+q.y,q.r,q.c,q.a]);n++}}
  else if(o.e&&o.e._s&&!o.e.dead&&!o.e.boss&&!o.e.mini&&!(o.e.hide>0)){var e=o.e,k=e.elite||e.t;q=ET[k];if(q===undefined){q=brillo(e._s);if(q)q={r:q.r*.8,a:q.a*.6,c:q.c};ET[k]=q}if(q&&e.id!==0&&(i%2===0||e.elite)){L.push([e.x,e.y-6,q.r,q.c,q.a]);n++}}}};
/* ---------- sombras con dirección (la luna está arriba a la izquierda) ---------- */
var sc=null,sg=null;
Z.sombras=function(g,ents,cx,cy,LW,LH){if(!sc){sc=document.createElement("canvas");sg=sc.getContext("2d")}if(sc.width!==LW||sc.height!==LH){sc.width=LW;sc.height=LH}sg.setTransform(1,0,0,1,0,0);sg.globalCompositeOperation="source-over";sg.clearRect(0,0,LW,LH);sg.imageSmoothingEnabled=false;var n=0;
 function una(im,x,y,w,h,fl,al){sg.setTransform(fl?-1:1,0,-.62,.40,Math.round(x-cx),Math.round(y-cy));sg.drawImage(im,-Math.round(w/2),-h,w,h);n++}
 for(var i=0;i<ents.length&&n<190;i++){var o=ents[i];if(o.e){var e=o.e;if(e.dead||e.hide>0||e.under||!e._s||e.mod==="fantasmal")continue;una(e._s,e.x,e.y+2,e._w||e._s.width,e._sh||e._s.height,e._fl)}
  else if(o.pl){var P=N.R.P;if(P._ls&&!P.down)una(P._ls,P.x,P.y+3,P._ls.width,P._ls.height,P.face<0)}
  else if(o.fr&&o.fr._ls)una(o.fr._ls,o.fr.x,o.fr.y+3,o.fr._ls.width,o.fr._ls.height,o.fr.fc<0);
  else if(o.o&&!o.o.sinSombra){var b=o.o;if(b.img&&b.img.width<150)una(b.img,b.x+b.img.width/2,Math.min(b.base+1,b.y+b.img.height),b.img.width,b.img.height,0)}}
 if(!n)return;sg.setTransform(1,0,0,1,0,0);sg.globalCompositeOperation="source-in";sg.fillStyle="#05030e";sg.fillRect(0,0,LW,LH);g.globalAlpha=.42;g.drawImage(sc,cx,cy);g.globalAlpha=1};
})(N);
