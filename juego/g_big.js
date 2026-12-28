/* NEONIA — g_big.js: jefes imponentes y arenas de jefe
   - Los jefes se dibujan al doble de resolución con el motor de píxeles (sin escalar ni mezclar tamaños de píxel),
     los minijefes a 1.5x y los jefes-personaje (Badbuncio, MiaWhikini) a 2.5x. Hitbox y alturas crecen con ellos.
   - Cuando aparece un jefe, el lugar se vuelve arena: el piso se ilumina con anillos y emblema del mundo,
     se levantan torres de energía con arcos eléctricos, muro de energía, reflectores y oscuridad fuera.
     Badbuncio pelea en una pista de carreras (meta a cuadros, carriles, banderines) y Mia en su set de stream
     (pantalla gigante EN VIVO con chat, corazones en el piso). */
(function(N){"use strict";
var B=N.BIG={},TAU=Math.PI*2;
function cl(v,a,b){return v<a?a:v>b?b:v}
function ease(k){k=cl(k,0,1);return 1-Math.pow(1-k,3)}
/* ---------- sprites de alta resolución nativa ---------- */
EN.frameX=function(id,f,st,k){var D=EN.E[id]||EN.B[id];var s=new PX.S(Math.round(D.w*k),Math.round(D.h*k),D.pal);s.sc=k;D.draw(s,f||0,st);return s.render({rim:EN.B[id]?"#ffb04f":"#ff6fb0"})};
var oSp=N.BOSS.spawn;N.BOSS.spawn=function(id,mini){var e=oSp.apply(this,arguments);if(e&&!e.bigOk){e.bigOk=1;
 if(e.art==="CH"){e.h=92;e.w=64;e.r=30}else if(mini){if(e.art!=="EL"){e.h=Math.round(e.h*1.5);e.w=Math.round(e.w*1.5);e.r=24}}else{e.h=Math.round(e.h*2*.9);e.w=Math.round(e.w*2*.9);e.r=36;if(e.bid==="apagador")e.sc=1}
 if(!mini)B.start(e)}return e};
/* ---------- arena ---------- */
var COL={barrio:["#ff4fd8","#2cf5ff"],tianguis:["#ff8a1f","#ffd23c"],azoteas:["#2cf5ff","#b07aff"],metro:["#20c9a6","#ffd23c"],nube:["#2cf5ff","#ff4fd8"],feria:["#ffd23c","#ff4fd8"],panteon:["#ff9a1f","#b07aff"],arena:["#ff3d4d","#ffd23c"],tortilleria:["#ffd23c","#ff8a1f"],xochimilco:["#3dff7a","#ff6fb0"],estadio:["#3dff7a","#f4f0ff"],piramide:["#ffb02e","#2cf5ff"],laboratorio:["#3dff7a","#2cf5ff"],planta:["#ffd23c","#2cf5ff"],nucleo:["#ff4fd8","#2cf5ff"],badbuncio:["#ffb02e","#ff3d4d"],mia:["#ff4fd8","#b07aff"]};
function rgba(h,a){var n=parseInt(h.slice(1),16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
B.start=function(e){var R=N.R,P=R.P;if(!R||!P)return;var id=R.S&&R.S.id||"",c=COL[e.bid]||COL[id]||["#ff4fd8","#2cf5ff"];
 var L=[[P.x,P.y]],i;if(R.coop&&N.NET)for(var kf in N.NET.fr){var fo=N.NET.fr[kf];if(fo&&!fo.out)L.push([fo.x,fo.y])}
 var px0=L[0][0],py0=L[0][1];if(!R.mirror&&L.length>1){px0=py0=0;L.forEach(function(q){px0+=q[0]/L.length;py0+=q[1]/L.length});if(Math.hypot(px0-P.x,py0-P.y)>420){px0=P.x;py0=P.y}}
 var r=B.radio(e),ry0=Math.round(r*.74),mx=px0+cl((e.x-px0)/2,-70,70),my=py0+cl((e.y-py0)/2,-60,60),mp=R.map;
 if(mp){if(mp.W>r*2+40)mx=cl(mx,r+18,mp.W-r-18);if(mp.H>ry0*2+110)my=cl(my,ry0+76,mp.H-ry0-20)}
 if(e.arx!=null){mx=e.arx;my=e.ary}else if(!R.mirror){e.arx=Math.round(mx);e.ary=Math.round(my);mx=e.arx;my=e.ary}
 R.arena={x:mx,y:my,r:r,ry:ry0,t:0,end:0,e:e,c:c[0],c2:c[1],k:e.bid==="badbuncio"?"pista":e.bid==="mia"?"stream":"jefe",bump:0,arc:[]};if(typeof SFX!=="undefined")SFX.play("sube",{gap:.2})};
/* un poco más amplia si van varios */
/* 23 dic: Samuel lo sintió encerrado y el jefe lo tapaba. Ahora caben el jefe, tú y una vuelta completa alrededor */
B.radio=function(e){var R=N.R,n=R&&R.coop?Math.max(1,R.pl|0):1,gr=e&&(N.HOJA&&N.HOJA[e.bid]);return(gr?252:222)+(n-1)*10+(e&&!gr&&(e.w||0)>130?8:0)};
B.tick=function(dt){var R=N.R,A=R&&R.arena;if(!A)return;A.t+=dt;var e=A.e;if(!e||e.dead||R.boss!==e){A.end+=dt;if(A.end>1.1)R.arena=null;return}
 var lim=function(o,m){if(e.bid==="enmascarado"&&N.JEFE_RING&&N.JEFE_RING())return 0;/* su límite son las cuerdas */if(N.FORMA&&A.esc)return N.FORMA.lim(A,o,m);var dx=(o.x-A.x)/(A.r-m),dy=(o.y-A.y)/(A.ry-m*.7),q=Math.hypot(dx,dy);if(q>1){o.x=A.x+dx/q*(A.r-m);o.y=A.y+dy/q*(A.ry-m*.7);return 1}return 0};
 if(A.t>.5){if(lim(R.P,8)){A.bump-=dt;if(A.bump<=0){A.bump=.35;if(N.G)N.G.spark(R.P.x,R.P.y-10,A.c,5);if(typeof SFX!=="undefined")SFX.play("hover",{gap:.2})}if(N.MAP&&N.MAP.unstick)N.MAP.unstick(R.P)}
  if(!e.under&&lim(e,18)&&N.MAP&&N.MAP.unstick)N.MAP.unstick(e)}};
function ell(g,x,y,rx,ry,a0,a1){g.beginPath();g.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),0,a0==null?0:a0,a1==null?TAU:a1)}
function pylon(g,x,y,h,c,t,i){x=Math.round(x);y=Math.round(y);h=Math.round(h);if(h<2)return;g.fillStyle="rgba(6,2,16,.45)";g.fillRect(x-4,y-1,9,3);g.fillStyle="#1b1230";g.fillRect(x-3,y-h,7,h);g.fillStyle="#3a3060";g.fillRect(x-2,y-h,5,h-1);g.fillStyle="#5a5090";g.fillRect(x-2,y-h,1,h-1);
 for(var k=4;k<h-4;k+=5){g.fillStyle=Math.floor(t*6+i+k)%4===0?c:"#241a44";g.fillRect(x,y-h+k,1,2)}
 var on=.6+.4*Math.sin(t*5+i);g.fillStyle=c;g.fillRect(x-3,y-h-3,7,3);g.fillStyle="#ffffff";g.fillRect(x-1,y-h-3,3,1);g.globalAlpha=.25*on;g.fillRect(x-6,y-h-6,13,9);g.globalAlpha=1}
B.drawBack=function(g,t){var R=N.R,A=R&&R.arena;if(!A)return;var k=ease(A.t/.9)*(1-ease(A.end/1)),x=A.x,y=A.y,rx=A.r*k,ry=A.ry*k;if(k<=.01)return;
 g.save();
 /* piso de la arena */
 g.fillStyle="rgba(6,3,16,"+(.38*k)+")";ell(g,x,y,rx,ry);g.fill();
 var gr=g.createRadialGradient(x,y,4,x,y,rx);gr.addColorStop(0,rgba(A.c,.16*k));gr.addColorStop(.7,rgba(A.c,.04*k));gr.addColorStop(1,rgba(A.c,.12*k));g.fillStyle=gr;ell(g,x,y,rx,ry);g.fill();
 g.lineWidth=1;[.34,.6,.92].forEach(function(f,j){g.strokeStyle=rgba(j===1?A.c2:A.c,(.28+j*.08)*k);ell(g,x,y,rx*f,ry*f);g.stroke()});
 /* anillo de segmentos que gira */
 g.strokeStyle=rgba(A.c,.7*k);g.lineWidth=2;for(var i=0;i<24;i++){var a=i/24*TAU+t*.35;ell(g,x,y,rx*.78,ry*.78,a,a+.11);g.stroke()}g.lineWidth=1;
 g.fillStyle=rgba(A.c2,.8*k);for(var j2=0;j2<16;j2++){var b=j2/16*TAU-t*.22,px=x+Math.cos(b)*rx*.86,py=y+Math.sin(b)*ry*.86;g.fillRect(Math.round(px)-1,Math.round(py),3,1);g.fillRect(Math.round(px),Math.round(py)-1,1,3)}
 /* tema */
 if(A.k==="pista"){g.strokeStyle="rgba(255,255,255,"+(.35*k)+")";for(var L=0;L<3;L++){for(var s=0;s<36;s++){var aa=s/36*TAU;if(s%2)continue;ell(g,x,y,rx*(.45+L*.13),ry*(.45+L*.13),aa,aa+.09);g.stroke()}}
  for(var q=0;q<10;q++)for(var w=0;w<2;w++){g.fillStyle=(q+w)%2?"rgba(255,255,255,"+(.7*k)+")":"rgba(20,10,30,"+(.7*k)+")";g.fillRect(Math.round(x+rx*.4+q*4),Math.round(y-2+w*4),4,4)}
  g.fillStyle=rgba("#ffd23c",.8*k);g.font="8px 'Pixelify Sans',monospace";}
 else if(A.k==="stream"){for(var hh=0;hh<14;hh++){var ha=hh/14*TAU+t*.15,hx=Math.round(x+Math.cos(ha)*rx*.5),hy=Math.round(y+Math.sin(ha)*ry*.5);g.fillStyle=rgba(hh%2?A.c:A.c2,.55*k);g.fillRect(hx-2,hy-1,2,2);g.fillRect(hx+1,hy-1,2,2);g.fillRect(hx-2,hy+1,5,1);g.fillRect(hx-1,hy+2,3,1);g.fillRect(hx,hy+3,1,1)}}
 else{/* emblema central: chip de NEONIA (rombo con circuito) que gira y late */var pr=Math.min(34,rx*.2),pa=t*.3,pul=.5+.5*Math.sin(t*3);g.strokeStyle=rgba(A.c,(.5+.3*pul)*k);g.lineWidth=2;g.beginPath();for(var v=0;v<4;v++){var va=pa+v/4*TAU;g[v?"lineTo":"moveTo"](x+Math.cos(va)*pr,y+Math.sin(va)*pr*.7)}g.closePath();g.stroke();g.lineWidth=1;g.beginPath();for(var v2=0;v2<4;v2++){var vb=pa+v2/4*TAU;g[v2?"lineTo":"moveTo"](x+Math.cos(vb)*pr*.55,y+Math.sin(vb)*pr*.55*.7)}g.closePath();g.stroke();for(var v3=0;v3<4;v3++){var vc=pa+Math.PI/4+v3/4*TAU;g.beginPath();g.moveTo(x+Math.cos(vc)*pr*.45,y+Math.sin(vc)*pr*.45*.7);g.lineTo(x+Math.cos(vc)*pr*1.25,y+Math.sin(vc)*pr*1.25*.7);g.stroke();g.fillStyle=rgba(A.c,(.6+.3*pul)*k);g.fillRect(Math.round(x+Math.cos(vc)*pr*1.25)-1,Math.round(y+Math.sin(vc)*pr*1.25*.7)-1,3,3)}}
 /* reflectores barriendo el piso */
 g.globalCompositeOperation="lighter";for(var sp=0;sp<2;sp++){var sa=t*.6+sp*Math.PI,sx=x+Math.cos(sa)*rx*.55,sy=y+Math.sin(sa*1.3)*ry*.5,ox=x+(sp?1:-1)*rx*1.2,oy=y-ry*1.6;g.fillStyle=rgba(sp?A.c2:"#f4f0ff",.07*k);g.beginPath();g.moveTo(ox,oy);g.lineTo(sx-22,sy);g.lineTo(sx+22,sy);g.closePath();g.fill();g.fillStyle=rgba(sp?A.c2:"#f4f0ff",.12*k);ell(g,sx,sy,24,10);g.fill()}
 g.globalCompositeOperation="source-over";
 /* onda de entrada */
 if(A.t<1.2){var wk=A.t/1.2;g.strokeStyle=rgba("#ffffff",(1-wk)*.8);g.lineWidth=3;ell(g,x,y,A.r*1.15*ease(wk),A.ry*1.15*ease(wk));g.stroke();g.lineWidth=1}
 /* muro trasero */
 wall(g,A,x,y,rx,ry,k,t,Math.PI,TAU,.2);
 /* pantalla EN VIVO de Mia al fondo */
 if(A.k==="stream")screen(g,A,x,Math.round(y-ry-48),k,t);
 /* torres traseras */
 towers(g,A,x,y,rx,ry,k,t,0);
 g.restore()};
function wall(g,A,x,y,rx,ry,k,t,a0,a1,al){var H=28*k,n=40;g.beginPath();for(var i=0;i<=n;i++){var a=a0+(a1-a0)*i/n;g[i?"lineTo":"moveTo"](x+Math.cos(a)*rx,y+Math.sin(a)*ry)}for(var j=n;j>=0;j--){var b=a0+(a1-a0)*j/n;g.lineTo(x+Math.cos(b)*rx,y+Math.sin(b)*ry-H)}g.closePath();var gr=g.createLinearGradient(0,y-ry-H,0,y+ry);gr.addColorStop(0,rgba(A.c,0));gr.addColorStop(1,rgba(A.c,al*k));g.fillStyle=gr;g.fill();
 g.strokeStyle=rgba(A.c,.55*k);for(var s=0;s<3;s++){var off=((t*14+s*H/3)%H);g.beginPath();for(var m=0;m<=n;m++){var c=a0+(a1-a0)*m/n;g[m?"lineTo":"moveTo"](x+Math.cos(c)*rx,y+Math.sin(c)*ry-off)}g.globalAlpha=1-off/H;g.stroke()}g.globalAlpha=1;
 g.strokeStyle=rgba("#ffffff",.5*k);ell(g,x,y,rx,ry,a0,a1);g.stroke()}
function towers(g,A,x,y,rx,ry,k,t,front){var n=10;for(var i=0;i<n;i++){var a=i/n*TAU+.15,s=Math.sin(a);if(front?s<0:s>=0)continue;var px=x+Math.cos(a)*rx,py=y+Math.sin(a)*ry;pylon(g,px,py,30*ease(A.t/1.1)*(1-ease(A.end)),i%2?A.c2:A.c,t,i)}
 /* arcos eléctricos entre torres vecinas */
 if(!front&&k>.9&&!(N.S.opts&&N.S.opts.rm)){var seg=Math.floor(t*2.5)%n,a1=seg/n*TAU+.15,a2=(seg+1)/n*TAU+.15,x1=x+Math.cos(a1)*rx,y1=y+Math.sin(a1)*ry-30,x2=x+Math.cos(a2)*rx,y2=y+Math.sin(a2)*ry-30;if((t*2.5%1)<.35){g.strokeStyle=rgba("#ffffff",.9);g.beginPath();g.moveTo(x1,y1);for(var j=1;j<6;j++){var f=j/6;g.lineTo(x1+(x2-x1)*f+(Math.random()-.5)*6,y1+(y2-y1)*f+(Math.random()-.5)*6)}g.lineTo(x2,y2);g.stroke();g.strokeStyle=rgba(A.c2,.5);g.lineWidth=3;g.stroke();g.lineWidth=1}}}
function screen(g,A,x,y,k,t){var w=Math.round(112*k),h=Math.round(54*k);if(w<10)return;var x0=Math.round(x-w/2);g.fillStyle="#140c26";g.fillRect(x0-3,y-3,w+6,h+6);g.fillStyle="#0a0616";g.fillRect(x0,y,w,h);g.fillStyle="#2a1a4a";g.fillRect(x0-3,y+h+3,w+6,2);g.fillRect(x-2,y+h+5,4,22);
 g.fillStyle="#ff3d4d";g.fillRect(x0+3,y+3,21,7);if(typeof ST!=="undefined")ST.txt(g,"VIVO",x0+5,y+4,"#ffffff");var v=1200+Math.floor(t*7)%400;if(typeof ST!=="undefined")ST.txt(g,v+"",x0+28,y+4,"#ff6fb0");
 /* gatito en cámara */var cx=x0+Math.round(w*.32),cy=y+38,bl=Math.floor(t*.8)%6===0;g.fillStyle="#a8704f";g.fillRect(cx-10,cy-14,20,14);g.fillRect(cx-10,cy-18,4,4);g.fillRect(cx+6,cy-18,4,4);g.fillStyle="#f4dcc0";g.fillRect(cx-5,cy-6,10,6);g.fillStyle="#1b1230";if(!bl){g.fillRect(cx-6,cy-10,2,3);g.fillRect(cx+4,cy-10,2,3)}else{g.fillRect(cx-6,cy-9,3,1);g.fillRect(cx+4,cy-9,3,1)}g.fillStyle="#ff6fb0";g.fillRect(cx-1,cy-7,2,1);g.fillStyle="#9b6bff";g.fillRect(cx-11,cy-15,22,2);g.fillRect(cx-12,cy-13,3,5);g.fillRect(cx+9,cy-13,3,5);
 /* chat que sube */var lines=["miau","♥♥♥","XD","GG","jaja","¡holaaa mia!","F","pog","uwu","+1"],cols=["#2cf5ff","#ffd23c","#ff6fb0","#3dff7a","#b07aff"];for(var i=0;i<5;i++){var li=(Math.floor(t*1.5)+i)%lines.length,ly=y+h-8-i*8;if(typeof ST!=="undefined"){ST.txt(g,"·",x0+w-46,ly,cols[(li+i)%5]);ST.txt(g,lines[li].replace("♥","<3").replace("¡","").replace("!",""),x0+w-42,ly,"#e8e4f4")}}
 g.globalAlpha=.08+.04*Math.sin(t*3);g.fillStyle="#ffffff";for(var s=0;s<h;s+=3)g.fillRect(x0,y+s,w,1);g.globalAlpha=1}
B.drawTop=function(g,t){var R=N.R,A=R&&R.arena;if(!A)return;var k=ease(A.t/.9)*(1-ease(A.end/1)),x=A.x,y=A.y,rx=A.r*k,ry=A.ry*k;if(k<=.01)return;g.save();
 towers(g,A,x,y,rx,ry,k,t,1);wall(g,A,x,y,rx,ry,k,t,0,Math.PI,.1);
 /* oscuridad afuera para enfocar la pelea */
 g.fillStyle="rgba(4,2,12,"+(.5*k)+")";g.beginPath();g.rect(x-3000,y-3000,6000,6000);g.ellipse(x,y,rx+2,ry+2,0,0,TAU,true);g.fill("evenodd");g.restore()};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){if(!top)B.drawBack(g,t);oDA.apply(this,arguments);if(top)B.drawTop(g,t)};
})(N);
