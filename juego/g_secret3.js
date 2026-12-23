/* NEONIA · Mundos secretos vivos: capa animada sobre el mapa (turbinas, paneles, carrera de potras, pantalla gigante, stream, cocina, siesta) */
(function(N){"use strict";
var TAU=Math.PI*2;function hh(a,b){var x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)}
function txt(g,s,x,y,c){if(typeof ST!=="undefined")ST.txt(g,s,Math.round(x),Math.round(y),c)}
function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
var GO=["....#.#","####...","...#...","...#...","####..."];
function go(g,x,y,c){for(var j=0;j<5;j++)for(var i=0;i<7;i++)if(GO[j][i]==="#"){px(g,x+i-1,y+j-1,3,3,"#1b1230")}for(j=0;j<5;j++)for(i=0;i<7;i++)if(GO[j][i]==="#")px(g,x+i,y+j,1,1,c)}
/* ---- Badbuncio ---- */
function turbine(g,x,y,t,s){px(g,x-1,y-60,3,60,"#c8c6d8");px(g,x+1,y-60,1,60,"#8a84a8");px(g,x-3,y-64,7,5,"#e8e6f4");var a0=t*2.4*s;for(var k=0;k<3;k++){var a=a0+k*TAU/3;for(var r=3;r<26;r++){var bx=x+Math.cos(a)*r,by=y-62+Math.sin(a)*r;px(g,bx,by,r<20?2:1,r<20?2:1,r%6===0?"#ffffff":"#dcdaf0")}}px(g,x-1,y-63,3,3,"#ffd23c");if(Math.floor(t*2)%2)px(g,x,y-66,1,1,"#ff3d4d")}
function solar(g,x,y,t){for(var i=0;i<5;i++){var X=x+i*44;g.fillStyle="#1b1230";g.beginPath();g.moveTo(X-1,y+19);g.lineTo(X+8,y-1);g.lineTo(X+42,y-1);g.lineTo(X+33,y+19);g.fill();g.fillStyle="#1e3a8a";g.beginPath();g.moveTo(X,y+18);g.lineTo(X+8,y);g.lineTo(X+41,y);g.lineTo(X+33,y+18);g.fill();g.strokeStyle="#3a6ad0";g.lineWidth=1;for(var c=1;c<4;c++){g.beginPath();g.moveTo(X+c*8.5+.5,y+18);g.lineTo(X+8+c*8.5+.5,y);g.stroke()}g.beginPath();g.moveTo(X+4,y+9.5);g.lineTo(X+37,y+9.5);g.stroke();
  var gl=((t*.6+i*.13)%1.6)*48-6;if(gl>0&&gl<44){g.fillStyle="rgba(200,240,255,.7)";g.fillRect(Math.round(X+gl*.75+4),y+1,2,17)}px(g,X+18,y+19,2,6,"#5a5472")}txt(g,"ENERGIA LIMPIA",x+50,y+30,"#3dff7a")}
function screenBB(g,x,y,t){px(g,x-64,y-38,128,72,"#1b1230");px(g,x-60,y-34,120,64,"#0d1830");var ph=Math.floor(t/2.5)%4,msg=["EM NO","KE KIERES","XD","RECTA FINAL"][ph];txt(g,msg,x-msg.length*2,y-6,["#2cf5ff","#ff4fd8","#ffd23c","#3dff7a"][ph]);for(var s=0;s<64;s+=2)px(g,x-60,y-34+s,120,1,"rgba(0,0,0,.25)");px(g,x-3,y+34,6,30,"#3a3450")}
function racers(g,t){var cx=1728,cy=560;for(var k=0;k<3;k++){var a=t*(.42+k*.04)+k*1.7,x=cx+Math.cos(a)*436,y=cy+Math.sin(a)*346,f=Math.floor(t*11+k)%6,img=N.heroF("potra"+(k+1),"run",f,0);g.fillStyle="rgba(8,4,20,.35)";g.beginPath();g.ellipse(x,y,6,2,0,0,TAU);g.fill();if(!(N.ESB&&N.ESB.pinta(g,"potra"+(k+1),x,y+2,t+k,-Math.sin(a)<0))){g.save();g.translate(Math.round(x),Math.round(y-img.height+3));if(-Math.sin(a)<0)g.scale(-1,1);g.drawImage(img,-Math.round(img.width/2),0);g.restore();}
  if(Math.floor(t*8+k)%2)px(g,x-Math.cos(a)*8,y-Math.sin(a)*6,1,1,"#c86a3a")}
 var lead=[0,1,2].sort(function(p,q){return((t*(.42+q*.04)+q*1.7)%TAU)-((t*(.42+p*.04)+p*1.7)%TAU)});px(g,cx-40,cy-60,80,30,"#1b1230");px(g,cx-38,cy-58,76,26,"#2a2050");txt(g,"1 POTRA "+(lead[0]+1),cx-32,cy-54,"#ffd23c");txt(g,"2 POTRA "+(lead[1]+1),cx-32,cy-44,"#c8c6d8")}
function gates(g,t){var x=1728,y=560+300;for(var i=0;i<6;i++){px(g,x-60+i*20,y-16,4,20,"#e8e6f4");px(g,x-60+i*20,y-18,22,3,i%2?"#ff4fd8":"#2cf5ff")}var f=Math.sin(t*5);for(var j=0;j<4;j++){var fx=1300+j*280,fy=80;px(g,fx,fy,2,40,"#c8c6d8");for(var w=0;w<12;w++)px(g,fx+2+w,fy+Math.round(Math.sin(t*6+w*.5)*1.5),1,8,j%2?"#ff4fd8":"#2cf5ff")}}
function bbAnims(m){m.anims=m.anims||[];m.animsTop=m.animsTop||[];m.anims.push(function(g,t){solar(g,260,980,t);racers(g,t);gates(g,t);txt(g,"EM NO",130,420,"rgba(255,79,216,.55)");txt(g,"KE KIERES",860,700,"rgba(44,245,255,.5)");txt(g,"POBRE WEI",420,880,"rgba(255,210,60,.5)")});
 m.animsTop.push(function(g,t){turbine(g,70,240,t,1);turbine(g,1080,240,t,.8);turbine(g,2400,1000,t,1.2);screenBB(g,1728,52,t);
  for(var k=0;k<4;k++){var s=(t*.4+k/4)%1;g.globalAlpha=1-s;go(g,2800+k*40-60,560-s*80-k*10,k%2?"#ff4fd8":"#b07aff")}g.globalAlpha=1;
})}
/* ---- MiaWhikini ---- */
function streamRoom(g,t){var v=1200+Math.floor(t*3.7);px(g,440,96,60,9,"#1b1230");txt(g,v+" VIEWERS",442,98,"#ff8fc0");if(Math.floor(t*2)%2)px(g,434,46,4,4,"#ff3d4d");
 for(var i=0;i<6;i++){var y=94-((t*9+i*9)%54);if(y<40)continue;g.fillStyle=["#ff4fd8","#3dff7a","#ffd23c","#2cf5ff","#ff9a4d","#b07aff"][i];g.fillRect(600,Math.round(y),30+hh(i,3)*90,3)}
 for(var c=0;c<6;c++){var cx=150+c*170,cy=860,wag=Math.round(Math.sin(t*5+c)*2);px(g,cx-9+wag,cy-10,1,4,"#c8c0d8");px(g,cx-10+wag,cy-12,1,2,"#c8c0d8");if(Math.floor(t*.7+c)%5===0){var s=(t*.7)%1;g.globalAlpha=1-s;px(g,cx-1,cy-26-s*10,1,1,"#ff8fc0");px(g,cx+1,cy-26-s*10,1,1,"#ff8fc0");px(g,cx-1,cy-25-s*10,3,1,"#ff8fc0");px(g,cx,cy-24-s*10,1,1,"#ff8fc0");g.globalAlpha=1}}}
function kitchen(g,t){for(var f=0;f<4;f++){var x=1300+f*230,y=240;px(g,x-10,y-4,20,10,"#5a5472");px(g,x-12,y-6,24,3,"#8a84a8");for(var b=0;b<3;b++){var s=(t*1.6+b*.33+f*.2)%1;px(g,x-6+b*5,y-6-s*6,2,2,"rgba(255,255,255,"+(1-s)*.8+")")}}
 px(g,2150,170,30,16,"#1b1230");px(g,2152,172,26,12,"#2a2050");if(Math.floor(t*1.5)%2)txt(g,"12 00",2153,175,"#3dff7a");
 for(var l=0;l<3;l++){var lx=1450+l*300,sw=Math.sin(t*1.4+l)*6;g.strokeStyle="#3a3450";g.beginPath();g.moveTo(lx,120);g.lineTo(lx+sw,160);g.stroke();px(g,lx+sw-6,160,12,5,"#ffd23c");g.fillStyle="rgba(255,210,60,.08)";g.beginPath();g.moveTo(lx+sw-6,165);g.lineTo(lx+sw-30,260);g.lineTo(lx+sw+30,260);g.lineTo(lx+sw+6,165);g.fill()}}
function siesta(g,t){for(var z=0;z<3;z++){var s=(t*.35+z/3)%1;g.globalAlpha=1-s;txt(g,"Z",2900+z*6+Math.sin(t+z)*4,500-s*60-z*6,"#e8e0ff");g.globalAlpha=1}
 var sh=(t*.18)%1;if(sh<.25){var k=sh/.25,x=2450+k*700,y=150+k*120;g.strokeStyle="rgba(255,246,192,"+(1-k)+")";g.beginPath();g.moveTo(x,y);g.lineTo(x-24,y-6);g.stroke()}
 g.globalAlpha=.12+Math.sin(t*1.2)*.06;g.fillStyle="#fff6c0";g.beginPath();g.arc(2880,540,78,0,TAU);g.fill();g.globalAlpha=1;
 for(var k=0;k<30;k++){var x=2420+hh(k,7)*920,y=110+hh(7,k)*860;if(Math.floor(t*2+k)%5===0)px(g,x-1,y,3,1,"#ffffff"),px(g,x,y-1,1,3,"#ffffff")}}
function miaAnims(m){m.animsTop=m.animsTop||[];m.animsTop.push(function(g,t){streamRoom(g,t);kitchen(g,t);siesta(g,t)})}

/* ---------- decoración densa (props reales del motor + piezas propias) ---------- */
var M=N.MAP;function SPR(){return M.SPR}
function img(w,h,fn){var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d");fn(g,w,h);return c}
function R2(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function podio(){return img(72,44,function(g){R2(g,0,20,24,24,"#1b1230");R2(g,24,8,24,36,"#1b1230");R2(g,48,26,24,18,"#1b1230");R2(g,1,21,22,22,"#c8c6d8");R2(g,25,9,22,34,"#ffd23c");R2(g,49,27,22,16,"#c86a3a");R2(g,25,9,22,3,"#fff3a8");R2(g,1,21,22,2,"#ffffff");if(typeof ST!=="undefined"){ST.txt(g,"2",10,30,"#1b1230");ST.txt(g,"1",34,20,"#1b1230");ST.txt(g,"3",58,33,"#1b1230")}R2(g,33,0,6,7,"#ffd23c");R2(g,31,1,2,3,"#ffd23c");R2(g,39,1,2,3,"#ffd23c");R2(g,35,7,2,2,"#b8901c")})}
function tribuna(w){return img(w,90,function(g){for(var r=0;r<6;r++){R2(g,0,r*14,w,14,r%2?"#3a3450":"#443e5c");R2(g,0,r*14+12,w,2,"#1b1230")}R2(g,0,84,w,6,"#1b1230")})}
function setup(){return img(96,56,function(g){R2(g,4,30,88,8,"#1b1230");R2(g,5,31,86,6,"#5a3a6a");R2(g,10,38,4,16,"#2a2230");R2(g,82,38,4,16,"#2a2230");R2(g,14,6,32,22,"#1b1230");R2(g,50,6,32,22,"#1b1230");R2(g,16,8,28,18,"#ff8fc0");R2(g,52,8,28,18,"#8ff0ff");R2(g,28,26,4,5,"#2a2230");R2(g,64,26,4,5,"#2a2230");R2(g,30,33,36,3,"#2a2230");R2(g,72,32,8,4,"#f4f0ff")})}
function bed(){return img(40,18,function(g){R2(g,0,6,40,12,"#1b1230");R2(g,1,7,38,10,"#ff8fc0");R2(g,4,4,32,6,"#1b1230");R2(g,5,5,30,5,"#ffc2dd");R2(g,8,9,24,6,"#fff1f6")})}
function yarn(c){return img(10,10,function(g){g.fillStyle="#1b1230";g.beginPath();g.arc(5,5,5,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.arc(5,5,4,0,TAU);g.fill();g.strokeStyle="rgba(255,255,255,.55)";g.beginPath();g.arc(4,4,2.4,0,TAU);g.stroke()})}
function fridge(){return img(28,60,function(g){R2(g,0,0,28,60,"#1b1230");R2(g,1,1,26,58,"#e8e6f4");R2(g,1,22,26,2,"#9a96b8");R2(g,22,6,2,10,"#9a96b8");R2(g,22,28,2,16,"#9a96b8");R2(g,6,32,6,6,"#ff8fc0");R2(g,13,36,5,5,"#ffd23c");R2(g,6,10,8,4,"#2cf5ff")})}
function pillow(){return img(30,14,function(g){R2(g,1,0,28,14,"#1b1230");R2(g,2,1,26,12,"#e8e0ff");R2(g,4,3,10,3,"#ffffff")})}
var DD=N.MAP.DEFS,oldBB=DD.secretoBB&&DD.secretoBB.make,oldMia=DD.secretoMia&&DD.secretoMia.make;
if(oldBB)DD.secretoBB.make=function(m,K,r){oldBB(m,K,r);m.anims=m.anims||[];m.animsTop=m.animsTop||[];var S=SPR(),put=M.put;
 for(var x=60;x<1120;x+=130)put(m,S.arbol(Math.floor(r()*3)),x+r()*30,1060,[10,6],{});
 [[200,180],[520,180],[860,180]].forEach(function(q){put(m,S.banca(),q[0],q[1],[22,6],{})});
 [[260,592],[700,592],[480,712]].forEach(function(q,i){put(m,S.auto(i),q[0],q[1],[36,10],{})});
 put(m,S.puesto(0),330,420,[40,10],{light:["#ffd23c",60,.25],ly:30});put(m,S.puesto(1),820,470,[40,10],{light:["#ff4fd8",60,.25],ly:30});
 for(var b=0;b<7;b++)put(m,S.bote(),120+b*150+r()*40,330+r()*500,[8,4],{});
 for(var c=0;c<10;c++)put(m,S.cempa(),1240+r()*960,200+r()*120,null,{noShadow:1});
 put(m,podio(),1728,600,[60,12],{light:["#ffd23c",90,.22],ly:30});var tw=1080;m.add({img:tribuna(tw),x:1170,y:-6,base:84});m.solid(1170,0,tw,84);
 for(var k=0;k<12;k++)put(m,S.cristal(k%3),2880+Math.cos(k*.52)*260,560+Math.sin(k*.52)*230,[10,6],{light:[["#2cf5ff","#ff4fd8","#b07aff"][k%3],40,.3],ly:14});
 put(m,S.antena(),2700,300,[8,6],{light:["#ff3d4d",30,.4,1],ly:58});put(m,S.antena(),3060,780,[8,6],{light:["#ff3d4d",30,.4,1],ly:58});
 m.anims.push(function(g,t){/* público en la tribuna */for(var i=0;i<140;i++){var x=1180+(i*37)%1060,row=Math.floor(i/24)%5,y=6+row*14+(Math.floor(t*3+i)%7===0?-2:0);R2(g,x,y,5,6,["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff9a4d","#f4f0ff"][i%6]);R2(g,x+1,y-3,3,3,"#e0a27c")}
  /* rocas flotando en el vacío de la cima */for(var j=0;j<10;j++){var a=j*.63,rx=2880+Math.cos(a)*560,ry=560+Math.sin(a)*500+Math.sin(t*1.3+j)*4;R2(g,rx-6,ry-3,12,6,"#1b1230");R2(g,rx-5,ry-3,10,4,"#7a7498");R2(g,rx-4,ry-3,6,1,"#a8a2c8")}});
 m.animsTop.push(function(g,t){/* foquitos de colores cruzando la calle */for(var L=0;L<3;L++){var y0=250+L*260;for(var x=0;x<1152;x+=8){var y=y0+Math.sin(x/1152*Math.PI)*28;R2(g,x,y,8,1,"rgba(30,20,40,.8)");if(x%32===0){var on=Math.floor(t*3+x/32+L)%3;R2(g,x,y+1,2,3,on===0?"#ffd23c":on===1?"#ff4fd8":"#2cf5ff")}}}})};
if(oldMia)DD.secretoMia.make=function(m,K,r){oldMia(m,K,r);m.anims=m.anims||[];m.animsTop=m.animsTop||[];var put=M.put;
 put(m,setup(),300,330,[80,10],{light:["#ff8fc0",70,.25],ly:30});put(m,bed(),860,420,[34,8],{});put(m,bed(),180,620,[34,8],{});
 ["#ff8fc0","#2cf5ff","#ffd23c","#b07aff"].forEach(function(c,i){put(m,yarn(c),420+i*140+r()*40,560+r()*300,null,{})});
 put(m,fridge(),2240,250,[24,8],{});for(var k=0;k<5;k++)put(m,ST.SP.cat,1300+r()*900,500+r()*300,[10,6],{});
 for(var p=0;p<8;p++)put(m,pillow(),2500+r()*760,200+r()*680,null,{noShadow:1});
 m.animsTop.push(function(g,t){/* tira RGB bajo la pared del cuarto */for(var x=0;x<1152;x+=4){var h=(x/4+t*40)%360;g.fillStyle="hsl("+h+",90%,62%)";g.fillRect(x,118,4,2)}
  /* anillo de luz */g.globalAlpha=.6+Math.sin(t*2)*.1;g.strokeStyle="#fff6e0";g.lineWidth=2;g.beginPath();g.arc(120,190,14,0,TAU);g.stroke();g.lineWidth=1;g.globalAlpha=1;
  /* flamas de la estufa */for(var f=0;f<4;f++){var x0=1300+f*230;for(var q=0;q<3;q++){var fh=3+Math.floor((Math.sin(t*14+q*2+f)+1)*2);R2(g,x0-5+q*4,244-fh,2,fh,q%2?"#ffd23c":"#ff8a1f")}}
  /* ovejitas saltando la cerca en la siesta */R2(g,2780,700,40,2,"#e8e0ff");for(var c=0;c<6;c++)R2(g,2782+c*7,692,2,8,"#e8e0ff");for(var sh=0;sh<2;sh++){var u=((t*.35+sh*.5)%1),sx=2720+u*160,sy=694-Math.max(0,Math.sin(u*Math.PI))*26;R2(g,sx-5,sy-6,11,7,"#1b1230");R2(g,sx-4,sy-5,9,5,"#ffffff");R2(g,sx+3,sy-6,4,4,"#3a3450");R2(g,sx-3,sy,1,3,"#3a3450");R2(g,sx+2,sy,1,3,"#3a3450")}})};

/* enganchar a los mapas existentes */
var D=N.MAP.DEFS;["secretoBB","secretoMia"].forEach(function(k){var d=D[k];if(!d)return;var mk=d.make;d.make=function(m,K,r){mk(m,K,r);if(k==="secretoBB")bbAnims(m);else miaAnims(m)}});
N.MAP.drawAnims=function(g,t,top){var m=N.R&&N.R.map;if(!m)return;var L=top?m.animsTop:m.anims;if(!L)return;for(var i=0;i<L.length;i++)L[i](g,t)};
})(N);
