/* NEONIA · Pulido de jefes: aura por fase, estelas al moverse, respiración, furia, estallido en píxeles y cámara lenta al caer.
   También los ataques nuevos de Badbuncio con la personalidad de Kelvo ("em no", "ekisde", "mimimi") y sonidos nuevos. */
(function(N){"use strict";
var FX={};N.FX2=FX;var TAU=Math.PI*2;
var THEME={rey:"#ffd23c",rueda:"#ff4fd8",catrina:"#ff9f1c",enmascarado:"#ff3d4d",tortilladora:"#ffd23c",ajolote:"#ff8fc0",arbitro:"#f4f0ff",serpiente:"#3dff7a",antivirus:"#2cf5ff",apagon:"#ffd23c",neoniaexe:"#2cf5ff",badbuncio:"#2f57e6",mia:"#ff8fc0",apagador:"#ff3d4d"};
function col(e){return THEME[e.bid]||(e.mini?"#b07aff":"#ff4fd8")}
FX.bob=function(e,t){if(!(e.boss||e.mini))return 0;return(Math.floor(t*2.2+(e.x%7))%2)};
FX.pre=function(g,e,src,x,y,w,h,flip,t){var R=N.R;e._src=src;e._flip=flip;var c=col(e),ph=e.ph||1;
 if(e.bid==="mia"&&ph>=3&&!e._tf){e._tf=1;BO.say(e,"¡Modo gatita activado! ✨ ¡Miau, chat!");SFX.play("miau");R.flash=N.S.opts.flash?.25:0;for(var q=0;q<30;q++){var aa=Math.random()*TAU;N.G.spark(e.x+Math.cos(aa)*20,e.y-20+Math.sin(aa)*16,q%2?"#ff8fc0":"#fff1e0",2)}}
 /* estela: guarda posiciones cuando se mueve rápido */
 var hist=e._h||(e._h=[]);e._ht=(e._ht||0)+.016;var mv=e._lx!=null?Math.hypot(e.x-e._lx,e.y-e._ly):0;e._lx=e.x;e._ly=e.y;
 if(e._ht>.05){e._ht=0;if(mv>1.6||e.dash>0)hist.push({x:x,y:y,a:.5});if(hist.length>5)hist.shift()}
 for(var i=0;i<hist.length;i++){var q=hist[i];q.a-=.03;if(q.a<=0)continue;g.globalAlpha=q.a*.6;var sil=N.flashF(src,"gh"+(e.bid||"")+src.width+"x"+src.height+c,c);g.save();g.translate(q.x,Math.round(q.y-h+3));if(flip){g.scale(-1,1)}g.drawImage(sil,-Math.round(w/2),0,w,h);g.restore()}
 g.globalAlpha=1;
 /* aura: píxeles que suben, más intensos en cada fase */
 var n=e.boss?(3+ph*3):3;for(var k=0;k<n;k++){var s=(t*.6+k/n)%1,ax=x+Math.sin(k*2.4+t*1.3)*(w*.42),ay=y-s*(h*.95);g.globalAlpha=(1-s)*.75;g.fillStyle=k%3?c:"#ffffff";g.fillRect(Math.round(ax),Math.round(ay),1,k%4?1:2)}
 /* anillo en el piso que late */
 g.globalAlpha=.25+Math.sin(t*4)*.1;g.strokeStyle=c;g.lineWidth=1;g.beginPath();g.ellipse(x,y,w*.38+Math.sin(t*3)*1.5,w*.13,0,0,TAU);g.stroke();g.globalAlpha=1};
FX.post=function(g,e,src,x,y,w,h,flip,t){var c=col(e),ph=e.ph||1,last=e.boss&&N.BOSS.D[e.bid]&&ph>=N.BOSS.D[e.bid].ph.length;
 /* furia en la última fase: contorno que late */
 if(last&&Math.floor(t*3)%2){g.globalAlpha=.28;var sil=N.flashF(src,"fu"+(e.bid||"")+src.width+"x"+src.height,"#ff3d4d");g.save();g.translate(x,Math.round(y-h+3));if(flip)g.scale(-1,1);g.drawImage(sil,-Math.round(w/2),0,w,h);g.restore();g.globalAlpha=1}
 /* chispas que orbitan desde la fase 2 */
 if(ph>=2){for(var i=0;i<ph*2;i++){var a=t*2.2+i*TAU/(ph*2),ox=Math.cos(a)*(w*.55),oy=Math.sin(a)*(w*.18);g.fillStyle=i%2?c:"#fff";g.fillRect(Math.round(x+ox),Math.round(y-h*.45+oy),1,1)}}
 /* jefes secretos: glitch RGB en la fase final y detalles propios */
 if(e.art==="CH"&&last&&Math.floor(t*7)%9===0){g.globalAlpha=.5;g.save();g.translate(x,Math.round(y-h+3));if(flip)g.scale(-1,1);g.drawImage(N.flashF(src,"gr"+e.bid,"#ff2d6f"),-Math.round(w/2)-2,0,w,h);g.drawImage(N.flashF(src,"gc"+e.bid,"#2cf5ff"),-Math.round(w/2)+2,0,w,h);g.restore();g.globalAlpha=1}
 if(e.bid==="badbuncio"&&Math.floor(t*1.5)%3===0){var lx=x+(flip?-1:1)*w*.35,ly=y-h-4-((t*14)%10);g.globalAlpha=.85;if(typeof ST!=="undefined")ST.txt(g,"XD",Math.round(lx),Math.round(ly),"#ffd23c");g.globalAlpha=1}
 if(e.bid==="mia"){for(var j=0;j<2;j++){var s=(t*.5+j*.5)%1;g.globalAlpha=1-s;g.fillStyle="#ff8fc0";var hx=Math.round(x-w*.3+j*w*.6),hy=Math.round(y-h-s*14);g.fillRect(hx-1,hy,1,1);g.fillRect(hx+1,hy,1,1);g.fillRect(hx-1,hy+1,3,1);g.fillRect(hx,hy+2,1,1)}g.globalAlpha=1}
 /* escudo de "em no" */
 if(e.bid==="badbuncio"&&!N.R.say&&BO.D.badbuncio.taunt&&Math.random()<.003)BO.say(e,BO.D.badbuncio.taunt[Math.floor(Math.random()*BO.D.badbuncio.taunt.length)]);
 if(e.reflU>N.R.t){g.globalAlpha=.55+Math.sin(t*20)*.2;g.strokeStyle="#2cf5ff";g.lineWidth=1;g.beginPath();for(var q=0;q<6;q++){var aa=q/6*TAU+t,rx=w*.62,ry=h*.62;var px=x+Math.cos(aa)*rx,py=y-h*.45+Math.sin(aa)*ry;if(q===0)g.moveTo(px,py);else g.lineTo(px,py)}g.closePath();g.stroke();g.globalAlpha=1}};
/* estallido en píxeles al morir */
FX.shatter=function(e){var R=N.R,src=e._src;if(!R||!src)return;var w=src.width*(e.sc||1),h=src.height*(e.sc||1),g=src.getContext("2d"),d;try{d=g.getImageData(0,0,src.width,src.height).data}catch(er){return}
 R.SHD=R.SHD||[];var step=e.boss?2:3,x0=e.x-w/2,y0=e.y-h+3;
 for(var yy=0;yy<src.height;yy+=step)for(var xx=0;xx<src.width;xx+=step){var i=(yy*src.width+xx)*4;if(d[i+3]<40)continue;var px=e._flip?(src.width-1-xx):xx,X=x0+px*(e.sc||1),Y=y0+yy*(e.sc||1),a=Math.atan2(Y-(e.y-h/2),X-e.x)+(Math.random()-.5)*.8,sp=30+Math.random()*90;
  R.SHD.push({x:X,y:Y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,t:.9+Math.random()*.7,c:"rgb("+d[i]+","+d[i+1]+","+d[i+2]+")",s:step})}
 if(R.SHD.length>900)R.SHD.splice(0,R.SHD.length-900);R.slow=e.boss?.7:.25;SFX.play("rompe")};
FX.tick=function(dt){var R=N.R;if(!R||!R.SHD)return;for(var i=R.SHD.length-1;i>=0;i--){var p=R.SHD[i];p.t-=dt;p.vy+=160*dt;p.vx*=.98;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t<=0)R.SHD.splice(i,1)}};
FX.draw=function(g){var R=N.R;if(!R||!R.SHD)return;for(var i=0;i<R.SHD.length;i++){var p=R.SHD[i];g.globalAlpha=Math.min(1,p.t*1.6);g.fillStyle=p.c;g.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}g.globalAlpha=1};

/* ---------- Badbuncio: ataques con la personalidad de Kelvo ---------- */
var BO=N.BOSS,A=BO.A;
function aim(e){var P=N.R.P;return Math.atan2(P.y-12-(e.y-e.h*.45),P.x-e.x)}
A.emno=function(e,o,lv){e.pose="spc";e.poseT=1.8;e.reflU=N.R.t+2.2+lv*.3;BO.say(e,"em no");SFX.play("aviso");return{t:2.6}};
A.ekisde=function(e,o,lv){e.pose="atk";e.poseT=1.6;BO.say(e,Math.random()<.5?"pues es que siento que si hablo pues ekisde":"ekisde");var n=3+lv;for(var k=0;k<n;k++)(function(k){BO.later(e,k*.32,function(){if(e.dead)return;var a0=aim(e);for(var i=-3;i<=3;i++)BO.bul(e.x,e.y-e.h*.45,a0+i*.15,100+lv*12,{s:(i+k)%2?"x":"d",c:"#ffd23c",r:3,dmg:7,acc:-8})})})(k);return{t:1.6+n*.32,heavy:1}};
A.mimimi=function(e,o,lv){e.pose="pose";e.poseT=1.4;BO.say(e,"mimimi");for(var r=0;r<3;r++)(function(r){BO.later(e,r*.5,function(){if(e.dead)return;var n=22,gap=Math.floor(Math.random()*n);for(var i=0;i<n;i++){if(Math.abs(i-gap)<2)continue;var a=i/n*TAU+r*.14;BO.bul(e.x,e.y-e.h*.4,a,70+r*8,{s:"mi",c:"#b07aff",r:3,dmg:6})}})})(r);return{t:2.4,heavy:1}};
var oldShape=BO.shape;BO.shape=function(g,b,x,y,t){if(b.s==="x"||b.s==="d"||b.s==="mi"){var L=b.s==="x"?["#.#",".#.","#.#"]:b.s==="d"?["##.","#.#","##."]:[".##",".#.","##."];g.fillStyle="#1b1230";g.fillRect(x-2,y-2,5,5);g.fillStyle=b.c;for(var j=0;j<3;j++)for(var i=0;i<3;i++)if(L[j][i]==="#")g.fillRect(x-1+i,y-1+j,1,1);return true}return oldShape(g,b,x,y,t)};
var D=BO.D.badbuncio;if(D){D.line=["ke kieres ✌","em no. pobre wei","em sí… MODO BOT ✌"];D.ph[0].splice(2,0,"emno");D.ph[1].splice(1,0,"ekisde");D.ph[1].push("mimimi");D.ph[2].splice(1,0,"ekisde","emno","mimimi");D.taunt=["ke kieres","em no","em sí","pobre wei","limonagrio","mimimi"]}


/* ---------- homenaje a JoJo (original: sin personajes ni dibujos de la serie) ---------- */
var GO=["....#.#","####...","...#...","...#...","####..."];
function goGlyph(g,x,y,c){g.fillStyle="#1b1230";for(var j=0;j<GO.length;j++)for(var i=0;i<7;i++)if(GO[j][i]==="#")g.fillRect(x+i-1,y+j-1,3,3);g.fillStyle=c;for(j=0;j<GO.length;j++)for(i=0;i<7;i++)if(GO[j][i]==="#")g.fillRect(x+i,y+j,1,1)}
FX.menace=function(g,e,x,y,w,h,t){for(var k=0;k<3;k++){var s=(t*.7+k/3)%1,gx=Math.round(x+(k%2?1:-1)*(w*.55+k*3)+Math.sin(t*3+k)*2),gy=Math.round(y-h*.6-s*18);g.globalAlpha=Math.min(1,(1-s)*1.6);goGlyph(g,gx,gy,k===1?"#ff4fd8":"#b07aff")}g.globalAlpha=1};
A.rush=function(e,o,lv){e.pose="atk";e.poseT=2;e.stand=N.R.t+2.1;BO.say(e,"¡EMNO EMNO EMNO EMNO!");var n=26+lv*6;for(var i=0;i<n;i++)(function(i){BO.later(e,.45+i*.05,function(){if(e.dead)return;var a=aim(e)+(Math.random()-.5)*.7;BO.bul(e.x+(Math.random()-.5)*10,e.y-e.h*.5+(Math.random()-.5)*10,a,170+lv*15,{s:"puno",c:"#b07aff",r:3,dmg:5,life:2.2});if(i%3===0)SFX.play("golpe",{gap:.03})})})(i);return{t:.6+n*.05+.4,heavy:1}};
A.tiempo=function(e,o,lv){var R=N.R,P=R.P;e.pose="pose";e.poseT=2.4;BO.say(e,"¡Tiempo, detente!");SFX.play("tiempo");R.tstop=1.9;var n=16,gap=Math.floor(Math.random()*n);
 BO.later(e,.35,function(){if(e.dead)return;for(var i=0;i<n;i++){if(Math.abs(i-gap)<2||Math.abs(i-gap)>n-2)continue;var a=i/n*TAU,bx=P.x+Math.cos(a)*78,by=P.y-12+Math.sin(a)*58;BO.bul(bx,by,a+Math.PI,95,{s:i%2?"x":"d",c:"#ffd23c",r:3,dmg:8,life:3})}});
 BO.later(e,1.95,function(){if(!e.dead)BO.say(e,"…y el tiempo vuelve a correr")});return{t:3,heavy:1}};
var oldShape2=BO.shape;BO.shape=function(g,b,x,y,t){if(b.s==="puno"){g.fillStyle="#1b1230";g.fillRect(x-3,y-3,7,6);g.fillStyle=b.c;g.fillRect(x-2,y-2,5,4);g.fillStyle="#e6d4ff";g.fillRect(x-2,y-2,5,1);g.fillStyle="#6a3cb0";g.fillRect(x-1,y,1,1);g.fillRect(x+1,y,1,1);return true}return oldShape2(g,b,x,y,t)};
if(D){D.ph[1].push("rush");D.ph[2].push("tiempo","rush");D.taunt.push("¡Recta final! ✌","¡Último giro, potras!","¡A la pista!");D.line=["ke kieres ✌ ¡A la pista!","em no. pobre wei… ¡Último giro!","em sí… ¡RECTA FINAL! ✌"]}
/* espíritu detrás de Badbuncio durante la ráfaga */
var oldPost=FX.post;FX.post=function(g,e,src,x,y,w,h,flip,t){if(e.stand>N.R.t){g.globalAlpha=.5+Math.sin(t*30)*.12;var sil=N.flashF(src,"st"+(e.bid||"")+src.width+"x"+src.height,"#b07aff");g.save();g.translate(x+(flip?8:-8)+Math.round(Math.sin(t*40)),Math.round(y-h-6));if(flip)g.scale(-1,1);g.drawImage(sil,-Math.round(w/2),0,w,h);g.restore();g.globalAlpha=1}
 oldPost(g,e,src,x,y,w,h,flip,t);if(e.bid==="badbuncio"&&((e.ph||1)>=2||e.poseT>0))FX.menace(g,e,x,y,w,h,t);
 if(e.bid==="mia")miaFx(g,e,x,y,w,h,t)};

/* ---------- Badbuncio ingeniero en energías ---------- */
A.solar=function(e,o,lv){BO.say(e,"¡Energía solar, compa! ☀");var r=A.laser(e,{n:2,c:"#ffd23c",sweep:2.2,dur:2.2},lv);return r};
A.eolica=function(e,o,lv){var R=N.R,P=R.P;e.pose="atk";e.poseT=1.4;BO.say(e,"¡Energía eólica! Viento a favor ✌");var pts=[];for(var k=0;k<3;k++){var a=k/3*TAU+Math.random();pts.push({x:P.x+Math.cos(a)*105,y:P.y+Math.sin(a)*72})}
 pts.forEach(function(q){N.G.tele({k:"circle",x:q.x,y:q.y,r:12,d:.9,c:"#2cf5ff"})});
 for(var i=0;i<16;i++)(function(i){BO.later(e,.95+i*.13,function(){if(e.dead)return;pts.forEach(function(q,j){for(var m=0;m<3;m++){var a=i*.42+m*TAU/3+j;BO.bul(q.x,q.y,a,62+lv*6,{c:"#2cf5ff",r:3,dmg:6,life:2.4})}})})})(i);return{t:3.2,heavy:1}};
if(D){D.ph[0].push("solar");D.ph[1].push("eolica");D.ph[2].push("solar");D.taunt.push("Ingeniero en energías, compa ✌","Aquí lo que manda es la eficiencia","Yo apoyo a Leo Montañez ✌")}

/* ---------- MiaWhikini: transmisión en vivo alrededor de ella ---------- */
var CHAT=["JAJA","<3","GG","OMG","XD","WOW","F","UwU"];
function miaFx(g,e,x,y,w,h,t){var ph=e.ph||1;if(Math.floor(t*2)%2){g.fillStyle="#ff3d4d";g.fillRect(Math.round(x+w*.45),Math.round(y-h-2),2,2);if(typeof ST!=="undefined")ST.txt(g,"VIVO",Math.round(x+w*.45)+4,Math.round(y-h-3),"#ff8fa0")}
 var n=2+ph;for(var k=0;k<n;k++){var s=(t*.35+k/n)%1,side=k%2?1:-1,cx=Math.round(x+side*(w*.6+6)),cy=Math.round(y-h*.3-s*30);g.globalAlpha=Math.min(1,(1-s)*1.5);var msg=CHAT[(k+Math.floor(t*.35))%CHAT.length];
  g.fillStyle="#1b1230";g.fillRect(cx-2,cy-2,msg.length*4+3,9);g.fillStyle=k%3===0?"#ff8fc0":"#2a2050";g.fillRect(cx-1,cy-1,msg.length*4+1,7);if(typeof ST!=="undefined")ST.txt(g,msg,cx,cy,k%3===0?"#1b1230":"#f4f0ff")}g.globalAlpha=1;
 if(e._lx!=null&&(Math.floor(t*6)%2===0)&&Math.hypot(e.x-e._lx,e.y-e._ly)>.6){var R=N.R;R.paws=R.paws||[];R.paws.push({x:x,y:y,t:1.2});if(R.paws.length>16)R.paws.shift()}}
FX.paws=function(g){var R=N.R;if(!R||!R.paws)return;for(var i=R.paws.length-1;i>=0;i--){var p=R.paws[i];p.t-=.016;if(p.t<=0){R.paws.splice(i,1);continue}g.globalAlpha=p.t*.5;g.fillStyle="#ff8fc0";var px=Math.round(p.x),py=Math.round(p.y);g.fillRect(px-1,py,3,2);g.fillRect(px-2,py-2,1,1);g.fillRect(px,py-3,1,1);g.fillRect(px+2,py-2,1,1)}g.globalAlpha=1};
A.maullido=function(e,o,lv){e.pose="atk";e.poseT=1.6;BO.say(e,["¡Miau, chat!","¡Nuevo seguidor!","¡Gracias por el follow!"][Math.floor(Math.random()*3)]);SFX.play("miau");for(var r=0;r<3;r++)(function(r){BO.later(e,.3+r*.45,function(){if(e.dead)return;var n=20,gap=Math.floor(Math.random()*n);for(var i=0;i<n;i++){if(Math.abs(i-gap)<2)continue;BO.bul(e.x,e.y-e.h*.4,i/n*TAU+r*.15,75+r*10,{s:"mi",c:"#ff8fc0",r:3,dmg:6})}})})(r);return{t:2.2,heavy:1}};
var DM=BO.D.mia;if(DM){DM.ph[0].push("maullido");DM.ph[2].push("maullido")}
/* ---------- capa final: tiempo detenido y "continuará" ---------- */
FX.overlay=function(g,LW,LH,t){var R=N.R;if(!R)return;
 if(R.tstop>0){if(N.S.opts.flash){g.globalCompositeOperation="difference";g.fillStyle="#ffffff";g.fillRect(0,0,LW,LH);g.globalCompositeOperation="source-over";g.fillStyle="rgba(120,40,200,.18)";g.fillRect(0,0,LW,LH)}else{g.fillStyle="rgba(60,20,110,.45)";g.fillRect(0,0,LW,LH)}
  var a=Math.max(0,Math.min(1,R.tstop));g.strokeStyle="rgba(255,255,255,"+(.25*a)+")";g.beginPath();g.arc(R.P.x-R.cam.x,R.P.y-12-R.cam.y,(1.9-R.tstop)*160,0,TAU);g.stroke()}
 if(R.over&&R.boss&&R.boss.bid==="badbuncio"){R.tbc=(R.tbc||0)+.016;g.fillStyle="rgba(120,80,30,"+Math.min(.45,R.tbc*.6)+")";g.fillRect(0,0,LW,LH);if(R.tbc>.25){var bx=8,by=LH-26;g.fillStyle="#1b1230";g.beginPath();g.moveTo(bx-1,by+8);g.lineTo(bx+12,by-2);g.lineTo(bx+12,by+3);g.lineTo(bx+70,by+3);g.lineTo(bx+70,by+14);g.lineTo(bx+12,by+14);g.lineTo(bx+12,by+19);g.closePath();g.fill();g.fillStyle="#d8b04a";g.beginPath();g.moveTo(bx+1,by+8);g.lineTo(bx+11,by);g.lineTo(bx+11,by+4);g.lineTo(bx+69,by+4);g.lineTo(bx+69,by+13);g.lineTo(bx+11,by+13);g.lineTo(bx+11,by+17);g.closePath();g.fill();if(typeof ST!=="undefined")ST.txt(g,"CONTINUARA",bx+16,by+6,"#3a2410")}}};
if(SFX.add){SFX.add("tiempo",function(t,p,tone,noise){tone("sine",1200,60,t,.01,.9,.16);tone("triangle",600,30,t+.05,.01,1.1,.1);noise(t,.6,.08,4000,300,1)})}

/* ---------- sonidos nuevos ---------- */
if(SFX.add){
 SFX.add("compra",function(t,p,tone){[988,1319,1760].forEach(function(f,i){tone("square",f*p,0,t+i*.05,.002,.08,.07)})});
 SFX.add("pase",function(t,p,tone){[523,659,784,1046].forEach(function(f,i){tone("triangle",f*p,0,t+i*.07,.004,.16,.12)})});
 SFX.add("mision",function(t,p,tone){tone("sine",1046*p,0,t,.004,.25,.14);tone("sine",1568*p,0,t+.09,.004,.32,.12)});
 SFX.add("rompe",function(t,p,tone,noise){noise(t,.5,.32,3000,200,.8);tone("square",420*p,60,t,.003,.45,.12);tone("sawtooth",160*p,40,t+.05,.01,.6,.1)});
 SFX.add("apagador",function(t,p,tone,noise){tone("sawtooth",110,38,t,.1,1.6,.16);noise(t,1.4,.12,900,120,2);tone("sine",55,30,t,.2,1.8,.2)});
 SFX.add("hover",function(t,p,tone){tone("square",1650*p,1500*p,t,.001,.018,.035)});
 SFX.add("ekisde",function(t,p,tone){tone("square",700*p,1400*p,t,.002,.06,.08);tone("square",1400*p,700*p,t+.07,.002,.06,.08)})}
/* sonido suave al pasar el cursor o enfocar un botón */
var lastH=null;document.addEventListener("pointerover",function(ev){var b=ev.target.closest&&ev.target.closest("button.nav");if(b&&b!==lastH){lastH=b;SFX.play("hover",{gap:.05})}});
document.addEventListener("focusin",function(ev){var b=ev.target.closest&&ev.target.closest("button.nav");if(b&&b!==lastH&&ev.target.matches(":focus-visible")){lastH=b;SFX.play("hover",{gap:.05})}});
})(N);
