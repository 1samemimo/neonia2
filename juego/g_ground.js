/* NEONIA — g_ground.js: pasada de detalle del suelo (remake visual de mapas)
   Al construir cada mapa: sombra de contacto al pie de muros y objetos (oclusión ambiental),
   y miles de detalles pintados según el mundo: grietas, manchas, chicles, basura, charcos con
   reflejo neón, marcas de llanta, pasto, piedritas, hojas, flores, circuitos y tornillos.
   Toma el color real del piso en cada punto para que todo combine. */
(function(N){"use strict";
var M=N.MAP;if(!M||!M.build)return;
var URB={barrio:1,tianguis:1,azoteas:1,metro:1,arena:1,estadio:1,tortilleria:1,feria:1},NAT={xochimilco:1,panteon:1,piramide:1},TEC={nube:1,laboratorio:1,planta:1,nucleo:1};
var NEON=["#ff4fd8","#2cf5ff","#ffd23c","#b07aff","#3dff7a"];
function R0(seed){return function(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
function hx(r,g,b){return"rgb("+Math.max(0,Math.min(255,r|0))+","+Math.max(0,Math.min(255,g|0))+","+Math.max(0,Math.min(255,b|0))+")"}
var ob=M.build;M.build=function(si){var m=ob.apply(this,arguments);if(m&&m.floor&&!m.gdone){m.gdone=1;try{detail(m,si)}catch(e){console.warn("suelo",e)}}return m};
function detail(m,si){var S0=N.STAGES[si]||{},th=S0.map||S0.id||"",cv=m.floor,g=cv.getContext("2d"),W=cv.width,H=cv.height,fx=m.fx||0,fy=m.fy||0,CS=Math.round(m.W/m.gw)||16,gw=m.gw,gh=m.gh,sol=m.sol,rn=R0((si+3)*7919);
 var img=g.getImageData(0,0,W,H),d=img.data;
 function col(x,y){x=Math.max(0,Math.min(W-1,Math.round(x-fx)));y=Math.max(0,Math.min(H-1,Math.round(y-fy)));var i=(y*W+x)*4;return d[i+3]?[d[i],d[i+1],d[i+2]]:null}
 function free(x,y){var i=Math.floor(x/CS),j=Math.floor(y/CS);return i>=0&&j>=0&&i<gw&&j<gh&&sol[j*gw+i]===0}
 function sh(c,k){return hx(c[0]*k,c[1]*k,c[2]*k)}
 function P(x,y,w,h,c){g.fillRect(Math.round(x-fx),Math.round(y-fy),w,h)}
 g.save();
 /* 1) sombra de contacto: al sur de lo sólido, y un filo a los lados */
 var sc=document.createElement("canvas");sc.width=CS;sc.height=12;var sg=sc.getContext("2d");for(var k=0;k<12;k++){sg.fillStyle="rgba(6,2,18,"+(.42*(1-k/12)*(1-k/12))+")";sg.fillRect(0,k,CS,1)}
 for(var j=1;j<gh;j++)for(var i=0;i<gw;i++){if(sol[j*gw+i]!==0)continue;var up=sol[(j-1)*gw+i];if(up===1)g.drawImage(sc,i*CS-fx,j*CS-fy);
  if(i>0&&sol[j*gw+i-1]===1){g.fillStyle="rgba(6,2,18,.22)";g.fillRect(i*CS-fx,j*CS-fy,2,CS);g.fillStyle="rgba(6,2,18,.1)";g.fillRect(i*CS-fx+2,j*CS-fy,2,CS)}
  if(i<gw-1&&sol[j*gw+i+1]===1){g.fillStyle="rgba(6,2,18,.16)";g.fillRect((i+1)*CS-fx-2,j*CS-fy,2,CS)}}
 /* 2) detalles */
 var n=Math.round(m.W*m.H/2300),kind=URB[th]?"u":NAT[th]?"n":TEC[th]?"t":"u";
 for(var q=0;q<n;q++){var x=rn()*m.W,y=rn()*m.H;if(!free(x,y))continue;var c=col(x,y);if(!c)continue;var r=rn();
  if(kind==="u"){
   if(r<.22){/* grieta ramificada */g.fillStyle=sh(c,.62);var cx=x,cy=y,dx=rn()<.5?1:-1,L=6+rn()*14;for(var s=0;s<L;s++){P(cx,cy,1,1);cx+=dx;if(rn()<.45)cy+=rn()<.5?1:-1;if(rn()<.08){var bx=cx,by=cy;for(var b2=0;b2<4;b2++){by+=1;bx+=rn()<.5?1:0;P(bx,by,1,1)}}}g.fillStyle=sh(c,1.12);P(x+1,y+1,1,1)}
   else if(r<.38){/* mancha */g.fillStyle=sh(c,.82);var rw=3+rn()*6,rh=2+rn()*3;for(var a=0;a<10;a++)P(x+(rn()-.5)*rw*2,y+(rn()-.5)*rh*2,2,1)}
   else if(r<.5){/* chicles */g.fillStyle=sh(c,.7);P(x,y,2,1);g.fillStyle=sh(c,1.25);P(x,y,1,1)}
   else if(r<.6){/* basura de colores */g.fillStyle=NEON[(rn()*NEON.length)|0];g.globalAlpha=.55;P(x,y,2,1);g.globalAlpha=1;g.fillStyle=sh(c,.6);P(x,y+1,2,1)}
   else if(r<.66){/* charco con reflejo neón */var pw=6+rn()*10|0,ph=2+rn()*2|0;g.fillStyle=sh(c,.55);P(x-pw/2,y-ph/2,pw,ph);P(x-pw/2+1,y-ph/2-1,pw-2,1);P(x-pw/2+1,y+ph/2,pw-2,1);g.fillStyle=NEON[(rn()*NEON.length)|0];g.globalAlpha=.5;P(x-pw/4,y-ph/2,Math.max(2,pw/3|0),1);g.globalAlpha=.25;P(x-pw/4+1,y-ph/2+1,Math.max(1,pw/4|0),1);g.globalAlpha=1}
   else if(r<.7){/* marcas de llanta */g.fillStyle=sh(c,.78);var tl=14+rn()*20;for(var u=0;u<tl;u+=2){P(x+u,y+Math.sin(u*.12)*2,2,1);P(x+u,y+4+Math.sin(u*.12)*2,2,1)}}
   else if(r<.73){/* coladera */g.fillStyle=sh(c,.5);P(x,y,6,4);g.fillStyle=sh(c,.85);for(var v=0;v<3;v++)P(x+1+v*2,y+1,1,2)}
   else{/* granito y piedritas */g.fillStyle=sh(c,rn()<.5?.78:1.18);P(x,y,1,1);if(rn()<.4)P(x+2,y+1,1,1)}}
  else if(kind==="n"){
   if(r<.34){/* mata de pasto */var gc=th==="panteon"?[70,96,64]:th==="piramide"?[120,120,60]:[60,140,80];g.fillStyle=hx(gc[0]*.7,gc[1]*.7,gc[2]*.7);P(x,y,1,2);P(x+2,y,1,2);P(x-2,y+1,1,1);g.fillStyle=hx(gc[0],gc[1],gc[2]);P(x+1,y-2,1,3);P(x-1,y-1,1,2);P(x+3,y-1,1,1)}
   else if(r<.5){/* piedritas */g.fillStyle=sh(c,.68);P(x,y+1,3,1);g.fillStyle=sh(c,1.22);P(x,y,2,1)}
   else if(r<.62){/* hojas */g.fillStyle=th==="panteon"?"#a85a2a":"#6a8a3a";P(x,y,2,1);P(x+1,y+1,1,1)}
   else if(r<.7){/* flores */g.fillStyle=th==="panteon"?"#ff9a1f":th==="xochimilco"?"#ff6fb0":"#ffd23c";P(x,y,1,1);P(x-1,y+1,1,1);P(x+1,y+1,1,1);P(x,y+2,1,1);g.fillStyle="#fff3b0";P(x,y+1,1,1)}
   else if(r<.82){/* tierra removida */g.fillStyle=sh(c,.8);for(var a2=0;a2<6;a2++)P(x+(rn()-.5)*8,y+(rn()-.5)*4,2,1)}
   else{g.fillStyle=sh(c,rn()<.5?.8:1.15);P(x,y,1,1)}}
  else{
   if(r<.2){/* pistas de circuito */var cc=NEON[(rn()*NEON.length)|0];g.fillStyle=sh(c,.7);var tx=x,ty=y,len=8+rn()*20;for(var s2=0;s2<len;s2++){P(tx,ty,1,1);if(s2%7===6){if(rn()<.5)ty+=rn()<.5?1:-1}else tx+=1}g.fillStyle=cc;g.globalAlpha=.6;P(tx,ty-1,2,2);P(x-1,y-1,2,2);g.globalAlpha=1}
   else if(r<.36){/* costura de panel */g.fillStyle=sh(c,.72);P(x,y,12,1);g.fillStyle=sh(c,1.15);P(x,y+1,12,1)}
   else if(r<.48){/* tornillos */g.fillStyle=sh(c,.6);P(x,y,2,2);g.fillStyle=sh(c,1.3);P(x,y,1,1)}
   else if(r<.56){/* rejilla de ventilación */g.fillStyle=sh(c,.62);for(var v2=0;v2<4;v2++)P(x,y+v2*2,8,1)}
   else if(r<.62){/* franja de peligro */for(var hz=0;hz<4;hz++){g.fillStyle=hz%2?"#1b1230":"#ffd23c";g.globalAlpha=.5;P(x+hz*2,y,2,2)}g.globalAlpha=1}
   else{g.fillStyle=sh(c,rn()<.5?.82:1.16);P(x,y,1,1)}}}
 g.restore()}
})(N);
