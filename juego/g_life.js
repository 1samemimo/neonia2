/* NEONIA · Mundo vivo y acabado: brillo neón (bloom), luciérnagas/polillas en las luces, niebla que se desliza,
   parvadas que cruzan, partículas por mundo, polvo al correr, aparición de bugs con portal y destellos en gemas. */
(function(N){"use strict";
var L={};N.LIFE=L;var TAU=Math.PI*2;
function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function hh(a,b){var x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)}
/* tema de partículas por stage */
var TH={barrio:"polilla",tianguis:"papel",azoteas:"polilla",metro:"bits",nube:"bits",feria:"papel",panteon:"petalo",arena:"chispa",tortilleria:"harina",xochimilco:"luciernaga",estadio:"papel",piramide:"polvo",laboratorio:"burbuja",planta:"chispa",nucleo:"bits",badbuncio:"papel",mia:"corazon"};
var COLS={polilla:["#fff3c0","#ffd9a0"],papel:["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff9a4d"],bits:["#3dff7a","#2cf5ff"],petalo:["#ff9f1c","#ffb627"],chispa:["#ffd23c","#ff8a1f"],harina:["#f4ecd6","#ffffff"],luciernaga:["#c8ff5a","#f4ff9a"],polvo:["#c8a878","#e8d0a0"],burbuja:["#8ff0ff","#c8fbff"],corazon:["#ff8fc0","#ffc2dd"]};
L.init=function(R){var m=R.map;R.life={p:[],flock:null,fT:8+Math.random()*10,fog:[],th:TH[R.S.id]||"polilla"};var f=R.life.fog;for(var i=0;i<5;i++)f.push({x:Math.random()*1,y:Math.random(),s:.4+Math.random()*.6,w:120+Math.random()*160});
 /* polillas y luciérnagas alrededor de las luces del mapa */var lt=m&&m.lights?m.lights.slice(0,40):[];R.life.lt=lt};
L.tick=function(R,dt){var Lf=R.life;if(!Lf)return;var cam=R.cam,th=Lf.th,cs=COLS[th]||COLS.polilla;
 /* partículas del ambiente cerca de la cámara */var want=th==="polilla"||th==="luciernaga"?26:34;
 while(Lf.p.length<want){var fall=th==="papel"||th==="petalo"||th==="harina"||th==="polvo"||th==="corazon",up=th==="burbuja"||th==="chispa"||th==="bits";
  var o={x:cam.x+Math.random()*N.LW,y:cam.y+(fall?-10:up?N.LH+10:Math.random()*N.LH),vx:(Math.random()-.5)*(fall?14:8),vy:fall?10+Math.random()*16:up?-(8+Math.random()*14):0,ph:Math.random()*TAU,c:cs[Math.floor(Math.random()*cs.length)],t:6+Math.random()*6,k:th};
  if(th==="polilla"&&Lf.lt.length){var l=Lf.lt[Math.floor(Math.random()*Lf.lt.length)];o.ox=l[0];o.oy=l[1]-14;o.r=6+Math.random()*12;o.x=o.ox;o.y=o.oy}Lf.p.push(o)}
 for(var i=Lf.p.length-1;i>=0;i--){var q=Lf.p[i];q.t-=dt;q.ph+=dt*(q.k==="polilla"?6:2);
  if(q.ox!=null){q.x=q.ox+Math.cos(q.ph)*q.r;q.y=q.oy+Math.sin(q.ph*1.3)*q.r*.5}else{q.x+=(q.vx+Math.sin(q.ph)*6)*dt;q.y+=q.vy*dt;if(q.k==="luciernaga"||q.k==="polilla"){q.x+=Math.cos(q.ph*.7)*10*dt;q.y+=Math.sin(q.ph*.9)*8*dt}}
  if(q.t<=0||q.x<cam.x-40||q.x>cam.x+N.LW+40||q.y<cam.y-40||q.y>cam.y+N.LH+40)Lf.p.splice(i,1)}
 /* parvada que cruza de vez en cuando */Lf.fT-=dt;if(Lf.fT<=0&&!Lf.flock){Lf.fT=18+Math.random()*16;var dir=Math.random()<.5?1:-1;Lf.flock={x:dir>0?cam.x-30:cam.x+N.LW+30,y:cam.y+20+Math.random()*N.LH*.4,d:dir,n:5+Math.floor(Math.random()*5),t:0}}
 if(Lf.flock){var F=Lf.flock;F.t+=dt;F.x+=F.d*60*dt;F.y-=4*dt;if(F.t>12)Lf.flock=null}};
L.draw=function(g,R,t){var Lf=R.life;if(!Lf)return;for(var i=0;i<Lf.p.length;i++){var q=Lf.p[i],a=Math.min(1,q.t*.5);g.globalAlpha=a;
  if(q.k==="luciernaga"||q.k==="polilla"){var on=q.k==="polilla"||Math.sin(q.ph*2)>.2;if(!on)continue;px(g,q.x,q.y,1,1,q.c);g.globalAlpha=a*.25;px(g,q.x-1,q.y-1,3,3,q.c)}
  else if(q.k==="papel"){var w=Math.sin(q.ph*3)>0?2:1;px(g,q.x,q.y,w,2,q.c)}else if(q.k==="petalo"){px(g,q.x,q.y,2,1,q.c);px(g,q.x+1,q.y+1,1,1,q.c)}
  else if(q.k==="burbuja"){g.strokeStyle=q.c;g.strokeRect(Math.round(q.x)+.5,Math.round(q.y)+.5,2,2)}else if(q.k==="corazon"){px(g,q.x,q.y,1,1,q.c);px(g,q.x+2,q.y,1,1,q.c);px(g,q.x,q.y+1,3,1,q.c);px(g,q.x+1,q.y+2,1,1,q.c)}
  else px(g,q.x,q.y,1,q.k==="bits"?2:1,q.c)}g.globalAlpha=1;
 if(Lf.flock){var F=Lf.flock;for(var k=0;k<F.n;k++){var row=Math.floor((k+1)/2),side=k%2?1:-1,bx=F.x-F.d*row*7,by=F.y+side*row*4+Math.sin(t*3+k)*1.5,up=Math.floor(t*8+k)%2;g.fillStyle="rgba(20,12,40,.85)";g.fillRect(Math.round(bx)-2,Math.round(by)-(up?1:0),2,1);g.fillRect(Math.round(bx),Math.round(by),1,1);g.fillRect(Math.round(bx)+1,Math.round(by)-(up?1:0),2,1)}}};
/* niebla que se desliza (capa superior, muy tenue) */
L.fog=function(g,R,t,LW,LH){var Lf=R.life;if(!Lf||(R.ev&&R.ev.k==="apagon"))return;for(var i=0;i<Lf.fog.length;i++){var f=Lf.fog[i],x=((f.x*LW*2+t*8*f.s-R.cam.x*.3)%(LW+f.w*2)+(LW+f.w*2))%(LW+f.w*2)-f.w,y=f.y*LH+Math.sin(t*.2+i)*6;var gr=g.createRadialGradient(x,y,4,x,y,f.w*.5);gr.addColorStop(0,"rgba(190,170,255,.07)");gr.addColorStop(1,"rgba(190,170,255,0)");g.fillStyle=gr;g.fillRect(x-f.w*.5,y-f.w*.25,f.w,f.w*.5)}};
/* brillo neón: se reduce la imagen y se suma suavizada (bloom barato que funciona en todos los navegadores) */
var bc=null,bg=null;L.bloom=function(g,LW,LH){if(!N.S.opts.glow)return;var w=Math.max(1,Math.floor(LW/4)),h=Math.max(1,Math.floor(LH/4));if(!bc){bc=document.createElement("canvas");bg=bc.getContext("2d")}if(bc.width!==w||bc.height!==h){bc.width=w;bc.height=h}
 bg.imageSmoothingEnabled=true;bg.globalCompositeOperation="copy";bg.drawImage(g.canvas,0,0,w,h);bg.globalCompositeOperation="multiply";bg.drawImage(bc,0,0);bg.globalCompositeOperation="source-over";
 var sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.globalCompositeOperation="lighter";g.globalAlpha=.17;g.drawImage(bc,0,0,LW,LH);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.imageSmoothingEnabled=sm};
/* polvo al correr, al girar y al frenar */
L.feet=function(R,dt){var P=R.P,Lf=R.life;if(!Lf)return;Lf.dust=Lf.dust||[];var f=Math.floor(P.f||0)%6;if(P.moving&&P.an==="run"&&f!==Lf.lf&&(f===1||f===4)){for(var k=0;k<2;k++)Lf.dust.push({x:P.x-P.mx*4+(Math.random()-.5)*4,y:P.y-1,vx:-P.mx*10+(Math.random()-.5)*8,vy:-4-Math.random()*6,t:.35})}Lf.lf=f;
 if(P.face!==Lf.face&&P.moving){for(var j=0;j<5;j++)Lf.dust.push({x:P.x,y:P.y-1,vx:(Math.random()-.5)*30,vy:-6-Math.random()*8,t:.4})}Lf.face=P.face;
 if(Lf.wasMoving&&!P.moving){for(var q=0;q<3;q++)Lf.dust.push({x:P.x+(Math.random()-.5)*6,y:P.y-1,vx:(Math.random()-.5)*16,vy:-3,t:.3})}Lf.wasMoving=P.moving;
 for(var i=Lf.dust.length-1;i>=0;i--){var d=Lf.dust[i];d.t-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=20*dt;if(d.t<=0)Lf.dust.splice(i,1)}};
L.drawFeet=function(g,R){var Lf=R.life;if(!Lf||!Lf.dust)return;for(var i=0;i<Lf.dust.length;i++){var d=Lf.dust[i];g.globalAlpha=Math.min(1,d.t*3)*.7;px(g,d.x,d.y,d.t>.2?2:1,d.t>.2?2:1,"#c8c0e0")}g.globalAlpha=1};
/* aparición de bugs: portal en el piso y materialización */
L.spawnFx=function(g,e,x,y,w,h){if(!(e.spT>0))return 1;e.spT-=1/60;var k=Math.max(0,e.spT/.4);g.strokeStyle="rgba(255,79,216,"+(k*.9)+")";g.beginPath();g.ellipse(x,y,w*.5*(1.4-k*.6),w*.16*(1.4-k*.6),0,0,TAU);g.stroke();for(var i=0;i<3;i++){px(g,x+(hh(e.x,i)-.5)*w,y-(1-k)*h*hh(i,e.y),1,2,"#ff4fd8")}return 1-k*.85};
})(N);
