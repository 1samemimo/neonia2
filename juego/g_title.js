/* NEONIA — g_title.js: pantalla de inicio y fondo del menú, remake neón noir
   Ciudad nocturna con tres capas de edificios en parallax, ventanas encendidas, letreros de neón que parpadean,
   luna con halo tramado, cielo en bandas de pixel art, lluvia, vapor, calle mojada que refleja el neón con ondas,
   y Nova (sprite nuevo) cruzando la calle. Todo dibujado a resolución baja, sin suavizado. */
(function(N){"use strict";
var L=null,KW=0,KH=0,SIGNS=["NEONIA","TACOS","24H","BUGS","CAFE","LUCHA","METRO","ABARROTES","ELOTES"];
function R(s){return function(){s=(s*16807)%2147483647;return(s-1)/2147483646}}
function layer(W,H,top,col,win,seed,signs){var c=document.createElement("canvas");c.width=W*2;c.height=H;var g=c.getContext("2d"),r=R(seed),x=0,S=[];
 while(x<W*2){var bw=14+Math.floor(r()*30),bh=Math.floor(H*(top+r()*.22)),y=H-bh;g.fillStyle=col;g.fillRect(x,y,bw,bh);
  if(r()<.4){g.fillRect(x+Math.floor(bw/2),y-6-Math.floor(r()*10),1,8+Math.floor(r()*10))}
  if(r()<.3){g.fillRect(x+2,y-3,bw-4,3)}
  for(var wy=y+4;wy<H-6;wy+=4)for(var wx=x+2;wx<x+bw-2;wx+=3)if(r()<win){g.fillStyle=r()<.7?"rgba(255,200,120,.55)":r()<.5?"rgba(120,220,255,.5)":"rgba(255,90,200,.5)";g.fillRect(wx,wy,1,2)}
  g.fillStyle=col;if(signs&&r()<.45)S.push({x:x+2,y:y+6+Math.floor(r()*Math.max(4,bh*.3)),t:SIGNS[Math.floor(r()*SIGNS.length)],c:["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff8a1f"][Math.floor(r()*5)],ph:r()*10});
  x+=bw+Math.floor(r()*3)}
 return{c:c,s:S}}
function build(W,H){L={far:layer(W,Math.floor(H*.78),.35,"#160c2c",.08,11,false),mid:layer(W,Math.floor(H*.84),.3,"#0f0820",.14,23,true),near:layer(W,Math.floor(H*.9),.2,"#07040f",.05,37,true)};KW=W;KH=H}
var RF=null;
function drawLayer(g,Ly,off,yb,t,W){var w=Ly.c.width/2,o=((off%w)+w)%w;g.drawImage(Ly.c,-o,yb-Ly.c.height);g.drawImage(Ly.c,w-o,yb-Ly.c.height);
 if(typeof ST==="undefined")return;Ly.s.forEach(function(s){var on=Math.sin(t*(2+s.ph)+s.ph*7)>-.85||Math.floor(t*12+s.ph)%7;if(!on)return;[0,w].forEach(function(k){var x=s.x-o+k,y=yb-Ly.c.height+s.y;if(x<-40||x>W+4)return;g.globalAlpha=.25;g.fillStyle=s.c;g.fillRect(x-2,y-2,s.t.length*4+4,9);g.globalAlpha=1;ST.txt(g,s.t,x,y,s.c)})})}
var oT=N.renderTitle;
N.renderTitle=function(t){var g=N.g,W=N.LW,H=N.LH;if(!g)return oT&&oT.apply(this,arguments);if(!L||KW!==W||KH!==H)build(W,H);g.save();g.imageSmoothingEnabled=false;
 /* cielo en bandas */
 var bands=["#06030e","#0a0518","#110722","#1a0a2e","#260d38","#341040","#46143f","#5a1a44"];for(var i=0;i<bands.length;i++){g.fillStyle=bands[i];g.fillRect(0,Math.floor(H*.68*i/bands.length),W,Math.ceil(H*.68/bands.length)+1)}
 /* luna con halo tramado */
 var mx=Math.floor(W*.76),my=Math.floor(H*.2);for(var y=-26;y<=26;y++)for(var x=-26;x<=26;x++){var d=Math.sqrt(x*x+y*y);if(d<=12){g.fillStyle=d<9?"#ffe8f4":"#ffb8dc";g.fillRect(mx+x,my+y,1,1)}else if(d<20&&((x+y+Math.floor(d))%3===0)){g.fillStyle="rgba(255,120,200,.25)";g.fillRect(mx+x,my+y,1,1)}}
 g.fillStyle="#2a0f3a";g.fillRect(mx-30,my+4,24,3);g.fillRect(mx+8,my-6,30,2);
 /* ciudad en tres capas */
 var sb=Math.floor(H*.8);drawLayer(g,L.far,t*4,sb-12,t,W);g.fillStyle="rgba(90,30,90,.25)";g.fillRect(0,sb-40,W,30);drawLayer(g,L.mid,t*9,sb-4,t,W);drawLayer(g,L.near,t*18,sb+2,t,W);
 /* calle mojada con reflejos */
 g.fillStyle="#08050f";g.fillRect(0,sb,W,H-sb);g.fillStyle="#1a1030";g.fillRect(0,sb,W,1);
 var rh=Math.min(sb,(H-sb)*2);if(!RF||RF.width!==W||RF.height!==rh){RF=document.createElement("canvas");RF.width=W;RF.height=rh}var rg=RF.getContext("2d");rg.globalCompositeOperation="copy";rg.drawImage(g.canvas,0,sb-rh,W,rh,0,0,W,rh);for(var ry=0;ry<H-sb;ry++){var sy=rh-1-ry*2;if(sy<0)break;var sh=Math.round(Math.sin(t*3+ry*.7)*1.5);g.globalAlpha=.32*(1-ry/(H-sb));g.drawImage(RF,0,sy,W,1,sh,sb+1+ry,W,1)}g.globalAlpha=1;
 for(var lx=0;lx<W;lx+=24){g.fillStyle="rgba(255,210,60,.35)";g.fillRect(((lx-t*30)%W+W)%W,sb+Math.floor((H-sb)*.55),10,1)}
 /* Nova cruzando */
 if(N.heroF){var fr=Math.floor(t*12)%8,src=(function(){N.SPR_BIG=1;var q=N.heroF("nova","run",fr);N.SPR_BIG=0;return q})();if(src){var nx=Math.floor(((t*42)%(W+120))-60),ny=Math.floor(H*.95);g.drawImage(src,nx-Math.floor(src.width/2),ny-src.height);g.globalAlpha=.22;g.save();g.translate(nx,ny);g.scale(1,-1);g.drawImage(src,-Math.floor(src.width/2),-src.height);g.restore();g.globalAlpha=1}}
 /* vapor y lluvia */
 for(var v=0;v<3;v++){var vx=Math.floor((W*.2+v*W*.33+Math.sin(t+v)*6)),vy=sb-6-((t*14+v*20)%40);g.fillStyle="rgba(200,190,230,"+(.12*(1-((t*14+v*20)%40)/40))+")";g.fillRect(vx-6,Math.floor(vy),12,5);g.fillRect(vx-3,Math.floor(vy)-3,8,3)}
 g.fillStyle="rgba(170,190,255,.35)";for(var k=0;k<90;k++){var rx=((k*73+t*60)%(W+40))-20,ry2=((k*131+t*260)%(H+20))-10;g.fillRect(Math.floor(rx),Math.floor(ry2),1,4)}
 g.fillStyle="rgba(170,190,255,.5)";for(var q=0;q<10;q++){var px=(q*97+Math.floor(t*7)*31)%W,py=sb+4+(q*13)%(H-sb-6);g.fillRect(px-1,py,3,1)}
 /* viñeta */
 var vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(4,2,10,.65)");g.fillStyle=vg;g.fillRect(0,0,W,H);
 g.restore();if(N.present)N.present()};
})(N);
