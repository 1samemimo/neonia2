/* NEONIA · jefes secretos: Badbuncio (con sus Potras) y MiaWhikini (con sus mishis). Cada fase cambia de escenario. */
(function(N){"use strict";
var BO=N.BOSS,A=BO.A,M=N.MAP,R=M.R,SPR=M.SPR,H=N.H,TAU=Math.PI*2,cv=M.cv,put=M.put,mk=M.mk,NEON=M.NEON,sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
function G(){return N.G}
/* ---------- esbirros ---------- */
N.EST.potra1=[60,62,9,10,5,"chase"];N.EST.potra2=[50,70,8,10,5,"chase"];N.EST.potra3=[70,56,10,10,5,"charger"];
N.EST.mmod=[20,40,8,11,3,"slasher"];N.EST.msub=[16,36,0,10,3,"healer"];N.EST.mlurk=[14,50,7,10,2,"ambush"];
["potra1","potra2","potra3"].forEach(function(id){EN.E[id]={n:CH.D[id].n,w:40,h:34,pal:{},hero:1,draw:function(){}}});
/* ---------- ataques nuevos ---------- */
A.mochila=function(e,o,lv){e.pose="moch";e.poseT=2;var r=A.embestida(e,{n:1,spd:310},lv);BO.later(e,1.55,function(){if(!e.dead)A.pisoton(e,{r:58,c:"#ff9a4d",s:"paz"},lv)});BO.say(e,["¡MOCHILAZO!","¡Ahí va la mochila!"][Math.floor(Math.random()*2)]);return{t:3.2,heavy:1}};
A.carriles=function(e,o,lv){var Rr=N.R,c=Rr.cam,lanes=6,lh=Math.floor(N.LH/lanes),safe=Math.floor(Math.random()*lanes),dir=Math.random()<.5?1:-1;N.banner("¡Carriles!","Busca el carril libre");
 for(var i=0;i<lanes;i++){if(i===safe||(lv<3&&i===(safe+3)%lanes))continue;(function(i){var y0=c.y+i*lh,y1=y0+lh;G().tele({k:"band",y0:y0,y1:y1,d:1.2});BO.later(e,1.2,function(){for(var k=0;k<3;k++)BO.bul(dir>0?c.x-20-k*40:c.x+N.LW+20+k*40,y0+lh/2+4,dir>0?0:Math.PI,280,{r:8,s:"potra",c:"#8a4a2a",dmg:9,life:3,ghost:1})})})(i)}SFX.play("silbato");return{t:2.8,heavy:1}};
A.agua=function(e,o,lv){e.pose="pose";e.poseT=2.6;e.tired=2.6;e.hp=Math.min(e.max,e.hp+e.max*.03);BO.say(e,"¡Pausa para el agua! 💧");return{t:2.8}};
A.encuesta=function(e,o,lv){var Rr=N.R,c=Rr.cam,P=Rr.P,vert=Math.random()<.5,mid=vert?c.x+N.LW/2:c.y+N.LH/2,pIn=vert?(P.x<mid?0:1):(P.y<mid?0:1),pick=Math.random()<.7?pIn:1-pIn;
 var rA=vert?{x:c.x,y:c.y,w:N.LW/2,h:N.LH}:{x:c.x,y:c.y,w:N.LW,h:N.LH/2},rB=vert?{x:mid,y:c.y,w:N.LW/2,h:N.LH}:{x:c.x,y:mid,w:N.LW,h:N.LH/2},bad=pick?rB:rA;
 BO.hz({k:"half",a:rA,b:rB,bad:bad,warm:2.2,t:.5,dmg:e.dmg*.8,hit:false});BO.say(e,"¡Chat, voten! ¿A o B?");SFX.play("aviso");return{t:3.2,heavy:1}};
A.karaoke=function(e,o,lv){e.pose="canta";e.poseT=3;BO.say(e,"🎤 ¡Karaoke time!");A.muro(e,{s:"nota",c:"#ff4fd8"},lv);BO.later(e,1.3,function(){if(!e.dead)A.muro(e,{s:"nota",c:"#2cf5ff"},lv)});if(lv>2)BO.later(e,2.6,function(){if(!e.dead)A.muro(e,{s:"nota",c:"#ffd23c"},lv)});return{t:3.4}};
A.siesta=function(e,o,lv){e.pose="siesta";e.poseT=3.2;e.tired=3.2;BO.say(e,"Zzz… cinco minutitos más…");for(var i=0;i<6;i++)(function(i){BO.later(e,.4+i*.45,function(){if(e.dead)return;var m=BO.mouth(e);BO.bul(m[0],m[1]-10,BO.aimA(e,50)+(Math.random()-.5)*1.4,46,{s:"zzz",c:"#c8c0ff",home:2,life:6,dmg:6})})})(i);return{t:3.6}};
/* ---------- personalidades ---------- */
BO.D.badbuncio={n:"Badbuncio",spd:42,th:[.66,.33],line:["¡Badbuncio en la casa! ✌","¡A la pista! ¡Relevos!","MODO BOT ACTIVADO ✌"],ph:[
 [{a:"anillos",s:"paz",c:"#ff9a4d",pose:"spc"},"mochila",{a:"zonas",c:"#ff9a4d",r:22,dur:6,pose:"atk"},{a:"invoca",t:["potra1","potra2","potra3"],n:3,pose:"pose"}],
 ["carriles",{a:"invoca",t:["potra1","potra2","potra3"],n:4,pose:"pose"},"agua",{a:"embestida",n:2},{a:"abanico",s:"paz",c:"#ff9a4d"}],
 [{a:"laser",n:2,c:"#ff4fd8",sweep:2.4,dur:2.6},{a:"rebote",s:"roca",c:"#8a84a8",n:6},"carriles",{a:"muro",s:"paz",c:"#ff9a4d"},"mochila"]]};
BO.D.mia={n:"MiaWhikini",mv:"keep",keep:120,spd:38,th:[.66,.33],line:["¡Hola, chat! Hoy jugamos contra ti","Mi hogar es tu hogar… pero esta es MI cocina","La curiosidad mató al gato… ¡pero el gato murió sabiendo!"],ph:[
 ["encuesta",{a:"espiral",s:"chat",c:"#f4f0ff",arms:3,pose:"atk"},{a:"rebote",s:"estambre",c:"#ff8fc0",n:5},{a:"invoca",t:["mmod","msub","mlurk"],n:4}],
 [{a:"abanico",s:"sarten",c:"#9aa6c4",vol:3,pose:"sarten"},{a:"lluvia",n:8},"karaoke",{a:"zonas",c:"#ff4fd8",pose:"dibujo"}],
 ["siesta",{a:"espiral",s:"estrella",c:"#ffd23c",arms:4},{a:"rebote",s:"luna",c:"#f4ecd6",n:3,b:4},"encuesta","karaoke"]]};
/* ---------- formas nuevas de balas ---------- */
var old=BO.shape;BO.shape=function(g,b,x,y,t){var s=b.s;
 if(s==="paz"){g.strokeStyle="#1b1230";g.beginPath();g.arc(x,y,4,0,TAU);g.stroke();g.strokeStyle=b.c;g.beginPath();g.arc(x,y,3,0,TAU);g.stroke();g.fillStyle=b.c;g.fillRect(x,y-3,1,6);g.fillRect(x-2,y+1,1,1);g.fillRect(x+2,y+1,1,1);return 1}
 if(s==="roca"){g.fillStyle="#1b1230";g.fillRect(x-5,y-4,11,9);g.fillStyle="#8a84a8";g.fillRect(x-4,y-3,9,7);g.fillStyle="#b8b4cc";g.fillRect(x-4,y-3,4,2);g.fillStyle="#5a5472";g.fillRect(x+1,y+1,3,2);return 1}
 if(s==="chat"){g.fillStyle="#1b1230";g.fillRect(x-5,y-4,11,8);g.fillStyle="#f4f0ff";g.fillRect(x-4,y-3,9,6);g.fillRect(x-3,y+3,2,2);g.fillStyle=["#ff4fd8","#2cf5ff","#3dff7a"][Math.floor((x+y)/9)%3];g.fillRect(x-3,y-2,5,1);g.fillRect(x-3,y,7,1);return 1}
 if(s==="estambre"){g.fillStyle="#1b1230";g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.fillStyle=b.c;g.beginPath();g.arc(x,y,5,0,TAU);g.fill();g.strokeStyle="#ffffff";g.globalAlpha=.6;g.beginPath();g.arc(x,y,3,-1,1.5);g.stroke();g.beginPath();g.moveTo(x-4,y-2);g.lineTo(x+3,y+3);g.stroke();g.globalAlpha=1;return 1}
 if(s==="sarten"){var a=Math.atan2(b.vy,b.vx)+t*12;g.save();g.translate(x,y);g.rotate(a);g.fillStyle="#2a2a40";g.beginPath();g.arc(0,0,4,0,TAU);g.fill();g.fillStyle="#9aa6c4";g.beginPath();g.arc(0,0,3,0,TAU);g.fill();g.fillStyle="#5a3a2a";g.fillRect(4,-1,5,2);g.restore();return 1}
 if(s==="nota"){g.fillStyle="#1b1230";g.fillRect(x-3,y,5,4);g.fillStyle=b.c;g.fillRect(x-2,y+1,3,2);g.fillRect(x,y-5,1,6);g.fillRect(x,y-5,3,1);return 1}
 if(s==="zzz"){ST.txt(g,"Z",x-1,y-2,b.c);return 1}
 if(s==="estrella"){g.fillStyle=b.c;g.fillRect(x-1,y-3,2,6);g.fillRect(x-3,y-1,6,2);g.fillStyle="#ffffff";g.fillRect(x,y,1,1);return 1}
 if(s==="luna"){g.fillStyle="#1b1230";g.beginPath();g.arc(x,y,7,0,TAU);g.fill();g.fillStyle=b.c;g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.fillStyle="#2a1a4a";g.beginPath();g.arc(x+3,y-2,5,0,TAU);g.fill();return 1}
 if(s==="potra"){var hf=N.heroF("potra"+(1+Math.floor((x*7+y)%3)),"run",Math.floor(t*12)%6);g.save();g.translate(x,y-30);if(b.vx<0){g.scale(-1,1);g.drawImage(hf,-20,0)}else g.drawImage(hf,-20,0);g.restore();return 1}
 return old(g,b,x,y,t)};
/* ---------- peligro de la encuesta (mitad A o B) ---------- */
var oldTick=BO.tick;BO.tick=function(dt){oldTick(dt);var Rr=N.R;if(!Rr||!Rr.HZ)return;var P=Rr.P;for(var i=Rr.HZ.length-1;i>=0;i--){var h=Rr.HZ[i];if(h.k!=="half")continue;if(h.warm>0){h.warm-=dt;continue}h.t-=dt;var r=h.bad;if(!h.hit&&P.x>r.x&&P.x<r.x+r.w&&P.y>r.y&&P.y<r.y+r.h){h.hit=true;G().hurt(h.dmg,"jefe")}if(h.t<=0)Rr.HZ.splice(i,1)}
 if(Rr.boss&&Rr.boss.bid==="mia"&&Rr.E.some(function(e){return e.t==="msub"&&!e.dead}))Rr.boss.sh=.3};
var oldDraw=BO.draw;BO.draw=function(g,t,L){var Rr=N.R;if(Rr&&Rr.HZ)Rr.HZ.forEach(function(h){if(h.k!=="half")return;var bl=Math.floor(t*10)%2;if(h.warm>0){[["A",h.a],["B",h.b]].forEach(function(q){var r=q[1];g.strokeStyle=q[0]==="A"?"#ff4fd8":"#2cf5ff";g.strokeRect(r.x+2.5,r.y+2.5,r.w-5,r.h-5);ST.txt(g,q[0]+" "+(q[0]==="A"?"":"")+"VOTA",Math.round(r.x+r.w/2-10),Math.round(r.y+r.h/2),q[0]==="A"?"#ff4fd8":"#2cf5ff")});if(h.warm<1){var r2=h.bad;g.fillStyle="rgba(255,61,77,"+(bl?.25:.12)+")";g.fillRect(r2.x,r2.y,r2.w,r2.h)}}else{var r3=h.bad;g.fillStyle="rgba(255,61,77,.5)";g.fillRect(r3.x,r3.y,r3.w,r3.h);L.push([r3.x+r3.w/2,r3.y+r3.h/2,r3.w*.6,"#ff3d4d",.3])}});oldDraw(g,t,L)};
/* ---------- arenas ---------- */
function cieloSimple(g,cx,cy,vw,vh,t){var gr=g.createLinearGradient(0,0,0,vh);gr.addColorStop(0,"#1a0f40");gr.addColorStop(1,"#3a1a5a");g.fillStyle=gr;g.fillRect(0,0,vw,vh);for(var i=0;i<90;i++){var f=.2,x=((H(i,1)*3000-cx*f)%vw+vw)%vw,y=((H(1,i)*3000-cy*f)%vh+vh)%vh;g.fillStyle=Math.floor((t||0)*2+i)%7?"#8a7ad0":"#ffffff";g.fillRect(Math.round(x),Math.round(y),1,1)}g.fillStyle="#f4ecd6";g.beginPath();g.arc(vw*.8-cx*.05,vh*.2,22,0,TAU);g.fill()}
function wallMural(w){var a=cv(w,96),g=a[1];g.fillStyle="#3a3a52";g.fillRect(0,0,w,96);for(var y=0;y<96;y+=8)for(var x=(y/8)%2?0:12;x<w;x+=24){g.fillStyle=H(x,y)>.5?"#44445e":"#3e3e58";g.fillRect(x,y,23,7)}
 var cols=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff9a4d"];for(var i=0;i<14;i++){g.fillStyle=cols[i%5];g.globalAlpha=.55;g.beginPath();g.ellipse(H(i,3)*w,20+H(3,i)*60,20+H(i,4)*30,8+H(i,5)*10,0,0,TAU);g.fill()}g.globalAlpha=1;
 var t="BADBUNCIO";for(var k=0;k<t.length;k++){ST.txt(g,t[k],w/2-70+k*16+2,34,"#1b1230");g.save();g.translate(w/2-70+k*16,32);g.scale(3,3);ST.txt(g,t[k],0,0,cols[k%5]);g.restore()}
 g.strokeStyle="#f4f0ff";g.lineWidth=3;g.beginPath();g.arc(w/2+110,48,16,0,TAU);g.stroke();g.beginPath();g.moveTo(w/2+110,32);g.lineTo(w/2+110,64);g.moveTo(w/2+110,48);g.lineTo(w/2+99,60);g.moveTo(w/2+110,48);g.lineTo(w/2+121,60);g.stroke();g.lineWidth=1;
 g.fillStyle="#1e1e30";g.fillRect(0,88,w,8);return a[0]}
M.DEFS.secretoBB={W:3456,H:1088,make:function(m,K,r){var W=m.W,Hh=m.H;m.par=cieloSimple;
 /* zona 1: el mural */m.paint(0,0,1152,Hh,"asf");K.walk(m,0,96,1152,40);var WM=wallMural(1152);m.add({img:WM,x:0,y:0,base:96});m.solid(0,0,1152,96);M.decals(m,0,136,1152,940,["grieta","mancha","chicle","basura"],1.4);
 for(var l=100;l<1100;l+=200)put(m,SPR.lampara(),l,132,[6,4],{light:["#ffe8a0",58,.26],ly:46});K.road(m,0,600,1152,96,{});for(var p=0;p<8;p++)K.puddle(m,100+r()*950,300+r()*700,10+r()*8,NEON[p%6]);
 /* zona 2: la pista */m.paint(1152,0,1152,Hh,"pasto",{c:"#1e5a3a"});m.draw(function(g){var cx=1728,cy=560;for(var k=0;k<6;k++){g.strokeStyle=k%2?"#c86a3a":"#b0583a";g.lineWidth=16;g.beginPath();g.ellipse(cx,cy,470-k*16,380-k*16,0,0,TAU);g.stroke()}g.lineWidth=1;g.strokeStyle="rgba(255,255,255,.7)";for(var k2=0;k2<7;k2++){g.beginPath();g.ellipse(cx,cy,478-k2*16,388-k2*16,0,0,TAU);g.stroke()}g.fillStyle="#f4f0ff";g.fillRect(cx-4,cy+290,8,96);ST.txt(g,"META",cx-8,cy+300,"#1b1230")});
 for(var b=0;b<6;b++)put(m,M.extra.cerca(160),1200+b*180,60,null,{noShadow:1});
 /* zona 3: la cima (vacío alrededor, se ve el cielo) */m.paint(2304,0,1152,Hh,"void");m.paint(2400,100,960,900,"tierra",{c:"#4a4458",clip:function(x,y){var dx=(x-2880)/480,dy=(y-550)/450;return dx*dx+dy*dy<1}});
 for(var j=0;j<m.gh;j++)for(var i=0;i<m.gw;i++){var x=i*16+8,y=j*16+8;if(x>2304){var dx=(x-2880)/470,dy=(y-550)/440;m.sol[j*m.gw+i]=dx*dx+dy*dy<1?0:2}}
 M.edges(m,{fh:30,rimT:"#8a84a8",rimB:"#1a1230",rimL:"#6a6488",rimR:"#1a1230",face:function(g,x,y,fh){for(var k=0;k<fh;k++){g.fillStyle=PX.mix("#5a5472","#1a0f40",k/fh);g.fillRect(x,y+k,16,1)}}});
 for(var q=0;q<14;q++){var a=q/14*TAU,rx=2880+Math.cos(a)*330,ry=550+Math.sin(a)*300;put(m,mk("roca"+(q%3),30,22,{p:"#7a7498"},function(s){s.ell(15,13,13,8,"p",sph(11,9,13,8,.15));s.ell(10,10,6,4,"p",4)}),rx,ry,[20,8],{})}
 m.draw(function(g){g.fillStyle="#ffd23c";g.fillRect(2878,520,4,40);g.fillStyle="#ff4fd8";g.beginPath();g.moveTo(2882,520);g.lineTo(2906,528);g.lineTo(2882,536);g.fill();ST.txt(g,"CIMA",2870,566,"#f4f0ff")});
 m.solid(1136,0,32,Hh);m.solid(2288,0,32,Hh);border(m);
 m.zones=[{x:576,y:640,n:"El Mural",d:"Donde todo empezó ✌"},{x:1728,y:600,n:"La Pista",d:"¡Relevos con las Potras!"},{x:2880,y:600,n:"La Cima",d:"Modo bot: todo o nada"}];m.start={x:576,y:760};m.amb={confeti:1,tint:"rgba(60,20,60,.06)"}}};
M.DEFS.secretoMia={W:3456,H:1088,make:function(m,K,r){var W=m.W,Hh=m.H;m.par=cieloSimple;
 /* zona 1: el cuarto del stream */m.paint(0,0,1152,Hh,"alfombra",{c:"#6a2a5a"});m.paint(0,0,1152,120,"concreto",{c:"#e8c8d8"});m.solid(0,0,1152,120);
 m.add({img:(function(){var a=cv(1152,120),g=a[1];g.fillStyle="#f0d0e0";g.fillRect(0,0,1152,120);for(var i=0;i<30;i++){g.fillStyle=i%2?"#ffe4ec":"#f8d8e6";g.fillRect(i*40,0,20,110)}g.fillStyle="#2a2230";g.fillRect(420,30,320,70);g.fillStyle="#1a1426";g.fillRect(430,36,140,58);g.fillRect(590,36,140,58);g.fillStyle="#ff8fc0";g.fillRect(434,40,132,50);g.fillStyle="#8ff0ff";g.fillRect(594,40,132,50);ST.txt(g,"EN VIVO",440,44,"#ff3d4d");ST.txt(g,"CHAT",600,44,"#1b1230");for(var c=0;c<5;c++){g.fillStyle=["#ff4fd8","#3dff7a","#ffd23c","#2cf5ff","#ff9a4d"][c];g.fillRect(600,54+c*7,40+H(c,2)*80,3)}
  ST.txt(g,"MI HOGAR ES TU HOGAR",60,50,"#c0407a");g.fillStyle="#fff6c0";g.beginPath();g.arc(860,60,26,0,TAU);g.fill();g.fillStyle="#f0d0e0";g.beginPath();g.arc(860,60,18,0,TAU);g.fill();return a[0]})(),x:0,y:0,base:120});
 put(m,M.extra.mesa(),576,300,[24,8],{});for(var pl=0;pl<6;pl++){var px=150+pl*170,py=860;put(m,ST.SP.cat,px,py,[12,6],{})}M.decals(m,0,120,1152,960,["basura","chicle"],.8);m.light(576,200,200,"#ff8fc0",.16);m.light(860,140,80,"#fff6c0",.3);
 /* zona 2: la cocina */m.paint(1152,0,1152,Hh,"losa",{c:"#8a80a4",t:32});m.draw(function(g){for(var y=0;y<Hh;y+=32)for(var x=1152;x<2304;x+=32)if(((x-1152)/32+y/32)%2){g.fillStyle="rgba(30,20,50,.6)";g.fillRect(x,y,32,32)}});M.decals(m,1152,0,1152,Hh,["mancha","basura","chicle"],.8);
 [[1200,140,1056,60],[1200,880,300,60],[1956,880,300,60]].forEach(function(c){K.bld(m,c[0],c[1],c[2],c[3]+40,{hb:30,shop:false,sign:null,items:false,wall:"#e8e0f0",roof:"#c8c0d8"})});
 for(var f=0;f<4;f++){m.light(1300+f*230,250,40,"#ff8a1f",.35,1);m.emit.push({x:1300+f*230,y:230,k:"vapor"})}
 for(var s2=0;s2<10;s2++){var sx=1220+s2*100,sy=s2%2?820:330;put(m,mk("girasol",16,30,{y:"#ffd23c",c:"#7a4a2a",g:"#3a9a4a"},function(s){s.rect(7,12,2,17,"g",2);s.ell(5,20,3,1.6,"g",3);for(var k=0;k<8;k++){var a=k/8*TAU;s.ell(8+Math.cos(a)*4.5,8+Math.sin(a)*4.5,2.4,2.4,"y",sph(7,7,3,3,.3))}s.ell(8,8,3,3,"c",2)}),sx,sy,[8,6],{})}
 /* zona 3: la siesta (nube con luna) */m.paint(2304,0,1152,Hh,"void");m.paint(2380,80,1000,920,"imper",{c:"#8a80c0",s:9999,clip:function(x,y){var dx=(x-2880)/500,dy=(y-540)/460;return dx*dx+dy*dy<1}});
 for(var j=0;j<m.gh;j++)for(var i=0;i<m.gw;i++){var x=i*16+8,y=j*16+8;if(x>2304){var dx=(x-2880)/490,dy=(y-540)/450;m.sol[j*m.gw+i]=dx*dx+dy*dy<1?0:2}}
 M.edges(m,{fh:24,rimT:"#ffffff",rimB:"#9a90c8",rimL:"#e8e0ff",rimR:"#9a90c8",face:function(g,x,y,fh){for(var k=0;k<fh;k++){g.fillStyle=PX.mix("#c8c0ec","#3a1a5a",k/fh);g.fillRect(x,y+k,16,1)}}});
 m.draw(function(g){g.fillStyle="rgba(255,246,192,.5)";g.beginPath();g.arc(2880,540,60,0,TAU);g.fill();g.fillStyle="#d8d0f4";g.beginPath();g.arc(2900,528,52,0,TAU);g.fill();for(var k=0;k<40;k++){g.fillStyle="#fff6c0";g.fillRect(2400+H(k,7)*960,120+H(7,k)*840,2,2)}});m.light(2880,540,160,"#fff6c0",.18);
 m.solid(1136,0,32,Hh);m.solid(2288,0,32,Hh);border(m);
 m.zones=[{x:576,y:600,n:"El Stream",d:"¡Saluden al chat!"},{x:1728,y:560,n:"La Cocina",d:"Mi hogar es tu hogar"},{x:2880,y:620,n:"La Siesta",d:"Shh… está durmiendo (o eso parece)"}];m.start={x:576,y:720};m.amb={tint:"rgba(80,20,60,.06)"}}};
function border(m){m.solid(0,0,m.W,16);m.solid(0,m.H-16,m.W,16);m.solid(0,0,16,m.H);m.solid(m.W-16,0,16,m.H)}
/* ---------- stages secretos ---------- */
N.STAGES.push({id:"badbuncio",w:3,secret:"bb",n:"Reto de Badbuncio",boss:"badbuncio",bn:"BADBUNCIO",bossAt:40,song:"arena",map:"secretoBB",noElite:1,base:["potra1","potra2","bitito","veloz","potra3"],ex:["embestidor","cono"],floor:["#2a2a3a","#323244","#222230"],accent:"#ff9a4d",hpK:1.3,rateK:.7});
N.STAGES.push({id:"mia",w:3,secret:"mia",n:"Stream de MiaWhikini",boss:"mia",bn:"MIAWHIKINI",bossAt:40,song:"nube",map:"secretoMia",noElite:1,base:["mmod","msub","mlurk","bitito","zumbi"],ex:["globo","sabana"],floor:["#5a2a4a","#642e52","#4a2240"],accent:"#ff8fc0",hpK:1.3,rateK:.7});
})(N);
