/* NEONIA · Jefe amigo: SAÚL, de Mérida, Yucatán. Pelo chino, guayabera blanca, pantalón caqui y mocasines.
   Todos sus ataques son de Yucatán y Mérida:
   · Marquesitas: las avienta como bumerán y regresan.         · Cenote: se clava en un cenote y sale junto a ti con chapuzón.
   · Habanero: lanza chiles que dejan el piso ardiendo.          · Calor de Mérida: rayos de sol que caen siguiéndote.
   · Hamaca: una hamaca gigante se columpia de lado a lado.      · Calesa: calesas del Paseo de Montejo cruzan por carriles.
   · Serpiente de Kukulcán: una serpiente de luz baja en escalones, como en Chichén Itzá.
   · ¡Bomba!: recita una bomba yucateca y explota todo a su alrededor.
   Los jefes de amigos (Badbuncio, MiaWhikini y Saúl) ahora se desbloquean jugando: aparecen en "Retos de amigos". */
(function(N){"use strict";
if(typeof CH==="undefined"||!N.BOSS)return;
var BO=N.BOSS,A=BO.A,TAU=Math.PI*2,sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
function G(){return N.G}function rnd(a,b){return a+Math.random()*(b-a)}

/* ---------- diseño (motor de personajes, dibujado a 2.5x para jefe) ---------- */
CH.D.saul={n:"Saúl",pal:{skin:"#c98a5e",hair:"#1e1410",c:"#f6f2e8",d:"#c8b08a",shoe:"#6a3e22",sock:"#e8e2d0",e:"#3a2414",pl:"#d8d0bc",bt:"#c8c0b0",em:"#3aa66a",m:"#ffd23c",tan:"#e0b060",br:"#8a5a2a"},
 hair:function(s,p,v){/* pelo chino: muchos rizos chiquitos, cada uno con su volumen */var C=[[10.6,15.5],[11.4,11.8],[13,8.6],[15.6,6.4],[18.6,5.2],[21.8,5],[24.8,6],[27.2,8.2],[28.6,11.4],[29.2,15],[13.6,12],[16.4,9],[19.4,7.6],[22.6,7.6],[25.6,9.4],[27.2,13]];
  if(v==="b"){C=C.concat([[14,16],[18,14],[22,14],[26,16],[16,19],[20,18],[24,19]])}
  for(var i=0;i<C.length;i++){var q=C[i],r=i<10?3:2.6;s.ell(q[0],q[1],r,r*.9,"hair",sph(q[0]-.9,q[1]-1.1,r,r*.9,.04))}
  if(v!=="b")s.dots([15,7,19,5,23,5,27,9,12,11],"m",1)},
 body:function(s,p,v){/* guayabera: dos alforzas por lado, bolsas y botones */if(v==="b"){s.dots([16,25,16,27,16,29,16,31,24,25,24,27,24,29,24,31],"pl",2);return}
  s.dots([15.5,25,15.5,27,15.5,29,15.5,31,17.5,25,17.5,27,17.5,29,17.5,31,22.5,25,22.5,27,22.5,29,22.5,31,24.5,25,24.5,27,24.5,29,24.5,31],"pl",2);
  s.rect(14.6,29.6,3.6,2.4,"pl",flat(2));s.rect(21.8,29.6,3.6,2.4,"pl",flat(2));s.dots([20,25.5,20,27.5,20,29.5,20,31.5],"bt",1);s.dots([14.6,26,25.4,26],"em",1)},
 item:function(s,p,v,h){if(!h||v==="b")return;/* una marquesita en la mano */var x=h[0],y=h[1];s.cap(x-1,y-3,x+2,y+3,1.4,"tan",cyl(x,1.4,y-3,y+3));s.dots([x,y-1,x+1,y+1],"br",1)}};
/* poses: usa las generales del motor */

/* ---------- ataques yucatecos ---------- */
var CREPE="#e0b060",AGUA="#2cf5ff",CHILE="#ff8a1f",SOL="#ffd23c";
A.marquesitas=function(e,o,lv){var m=BO.mouth(e),n=3+lv,base=BO.aimA(e,120),bs=[];for(var i=0;i<n;i++){var a=base+(i-(n-1)/2)*.32;bs.push(BO.bul(m[0],m[1],a,130,{c:CREPE,s:"marq",r:4,dmg:e.dmg*.55,life:3.4}))}
 BO.later(e,.75,function(){bs.forEach(function(b){b.vx*=-1.1;b.vy*=-1.1})});SFX.play("swing");return{t:2}};
A.cenote=function(e,o,lv){var P=N.R.P,q=N.AI?N.AI.predict(1):[P.x,P.y],x=q[0]+rnd(-20,20),y=q[1]+rnd(-14,14);e.st="tele";e.hide=1.15;
 G().tele({k:"circle",x:x,y:y,r:30,d:1.1,fn:function(){if(e.dead)return;var mp=N.MAP.cur,qq=mp?mp.near(x,y):[x,y];e.x=qq[0];e.y=qq[1];e.st="";e.hide=0;G().boom(x,y,30,e.dmg*.8,true);G().burst(x,y,AGUA,24);
  for(var i=0;i<12+lv*4;i++)BO.bul(x,y-6,i/(12+lv*4)*TAU,58+lv*6,{c:i%2?AGUA:"#8ff0ff",s:"gota",r:3,dmg:e.dmg*.45});A.zonas(e,{n:1,at:[x,y],r:28,c:"#1a6a8a",slow:1,dmg:0,dur:6},lv)}});
 BO.say(e,"¡Me voy al cenote!");SFX.play("woosh");return{t:2.2,heavy:1}};
A.habanero=function(e,o,lv){var P=N.R.P,n=3+lv;for(var i=0;i<n;i++)(function(i){var x=P.x+rnd(-70,70),y=P.y+rnd(-50,50);BO.later(e,i*.18,function(){if(e.dead)return;G().tele({k:"circle",x:x,y:y,r:16,d:.95,fn:function(z){G().boom(z.x,z.y,16,e.dmg*.6,true);G().burst(z.x,z.y,CHILE,12);A.zonas(e,{n:1,at:[z.x,z.y],r:15,c:"#ff5a1f",dmg:e.dmg*.15,dur:4},lv)}})})})(i);
 BO.say(e,"¡Pica, pica, habanero!");SFX.play("aviso");return{t:2.3,heavy:1}};
A.calor=function(e,o,lv){var n=5+lv*2;for(var i=0;i<n;i++)(function(i){BO.later(e,i*.32,function(){if(e.dead)return;var P=N.R.P;G().tele({k:"circle",x:P.x+rnd(-10,10),y:P.y+rnd(-8,8),r:18,d:.8,fn:function(z){G().boom(z.x,z.y,18,e.dmg*.55,true);G().burst(z.x,z.y,SOL,14)}})})})(i);
 N.R.heatT=n*.32+1.5;BO.say(e,"¡Mare, qué calor!");SFX.play("aviso");return{t:n*.32+1}};
A.hamaca=function(e,o,lv){var R=N.R,P=R.P,vert=Math.random()<.5;HZ.push({k:"hamaca",x:P.x,y:P.y,vert:vert,len:180,amp:70,sp:1.6+lv*.25,t:0,warn:1,d:5.5,dmg:e.dmg*.6,e:e});BO.say(e,"¡A columpiarse!");SFX.play("aviso");return{t:3}};
A.calesa=function(e,o,lv){var r=A.vias(e,o,lv);(BO.H2||[]).forEach(function(h){if(h.k==="via"&&h.t===0)h.skin="calesa"});BO.say(e,"¡Abran paso, que va la calesa!");return r};
A.kukulcan=function(e,o,lv){var P=N.R.P,m=BO.mouth(e),a=Math.atan2(P.y-m[1],P.x-m[0]),n=16+lv*4;for(var i=0;i<n;i++)(function(i){BO.later(e,i*.06,function(){if(e.dead)return;var step=Math.floor(i/3)%2?.35:-.35,b=BO.bul(m[0],m[1],a+step,96,{c:i===0?"#ffffff":i%2?SOL:"#ff8a1f",s:i===0?"cabeza":"escama",r:i===0?5:3,dmg:e.dmg*.5,life:4})})})(i);
 BO.say(e,"¡Baja la serpiente de Kukulcán!");SFX.play("disparo");return{t:2.4}};
var BOMBAS=["¡Bomba! En el Paseo de Montejo me puse a caminar… ¡y de lo que hacía calor me tuve que sentar!","¡Bomba! Una marquesita con queso te voy a regalar… ¡pero primero, mi'jo, me tienes que esquivar!","¡Bomba! En un cenote azul me fui a nadar… ¡y salí junto a ti para hacerte sudar!","¡Bomba! De Progreso a Valladolid te voy a perseguir… ¡y ni la hamaca te va a dejar dormir!"];
A.bomba=function(e,o,lv){var R=N.R,txt=BOMBAS[Math.floor(Math.random()*BOMBAS.length)];BO.say(e,txt);R.say&&(R.say.t=3.4);e.st="tele";SFX.play("silbato");
 G().tele({k:"circle",x:e.x,y:e.y,r:84,d:2,fn:function(){if(e.dead)return;e.st="";G().boom(e.x,e.y,84,e.dmg*1.1,true);G().shake(7);for(var i=0;i<24;i++)BO.bul(e.x,e.y-10,i/24*TAU,70,{c:i%3?SOL:"#ffffff",s:"gota",r:3,dmg:e.dmg*.4})}});return{t:3,heavy:1}};
BO.D.saul={n:"Saúl",spd:40,th:[.66,.33],hp:1.05,line:["¡Ira, ira! Llegó Saúl de Mérida","¡Mare! Ahora sí me enojé","¡Bomba! ¡Hasta Progreso te mando!"],sig:"bomba",ph:[
 [{a:"marquesitas",pose:"atk"},{a:"habanero",pose:"spc"},{a:"cenote"},{a:"invoca",t:["zumbi","bitito","veloz"],n:4,pose:"pose"}],
 [{a:"calor"},{a:"hamaca"},{a:"calesa"},{a:"marquesitas",pose:"atk"},{a:"cenote"}],
 [{a:"kukulcan"},{a:"bomba"},{a:"calesa"},{a:"habanero",pose:"spc"},{a:"hamaca"},{a:"cenote"}]]};

/* ---------- peligros propios: hamaca ---------- */
var HZ=[];
function tick(dt){var R=N.R;if(!R||R.paused||R.choosing)return;var P=R.P;if(R.heatT>0)R.heatT-=dt;
 for(var i=HZ.length-1;i>=0;i--){var h=HZ[i];h.t+=dt;if(h.e&&h.e.dead||h.t>h.warn+h.d){HZ.splice(i,1);continue}if(h.t<h.warn)continue;
  var off=Math.sin((h.t-h.warn)*h.sp)*h.amp,cx=h.vert?h.x+off:h.x,cy=h.vert?h.y:h.y+off*.7,dx=P.x-cx,dy=P.y-cy;var along=h.vert?dy:dx,perp=h.vert?Math.abs(dx):Math.abs(dy);
  if(Math.abs(along)<h.len/2&&perp<6&&!(P.inv>0)){G().hurt(h.dmg,"la hamaca");P.pull={x:h.vert?(dx>0?160:-160):0,y:h.vert?0:(dy>0?110:-110),t:.2}}}}
function px(g,x,y,w,hh,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,hh)}
function draw(g,t,top){var R=N.R;if(!R)return;var bl=Math.floor(t*10)%2;
 HZ.forEach(function(h){var warn=h.t<h.warn,off=warn?0:Math.sin((h.t-h.warn)*h.sp)*h.amp;var cx=h.vert?h.x+off:h.x,cy=h.vert?h.y:h.y+off*.7,L=h.len/2;
  if(!top&&warn){g.fillStyle=bl?"rgba(255,61,77,.5)":"rgba(255,138,138,.3)";for(var s=-h.amp;s<=h.amp;s+=6){if(h.vert)px(g,h.x+s,h.y-L,1,h.len);else px(g,h.x-L,h.y+s*.7,h.len,1)}}
  if(top&&!warn){/* hamaca tejida de colores con cuerdas */var cols=["#ff3d4d","#ffd23c","#3dff7a","#2cf5ff","#ff4fd8"];for(var k=-L;k<L;k+=2){var sag=Math.round(Math.sin((k+L)/h.len*Math.PI)*5),c=cols[Math.floor((k+L)/8)%cols.length];if(h.vert){px(g,cx+sag-1,cy+k,3,2,c);px(g,cx+sag+2,cy+k,1,2,"#120a20")}else{px(g,cx+k,cy+sag-1,2,3,c);px(g,cx+k,cy+sag+2,2,1,"#120a20")}}
   g.fillStyle="#c8b08a";if(h.vert){px(g,cx,cy-L-10,1,10);px(g,cx,cy+L,1,10)}else{px(g,cx-L-10,cy,10,1);px(g,cx+L,cy,10,1)}}});
 if(top&&R.heatT>0&&R.cam){g.save();g.globalCompositeOperation="lighter";g.globalAlpha=.08+.04*Math.sin(t*8);g.fillStyle="#ff8a1f";g.fillRect(R.cam.x,R.cam.y,N.LW,N.LH);g.restore();g.globalAlpha=1;
  g.fillStyle="rgba(255,220,150,.35)";for(var w=0;w<26;w++){var x=R.cam.x+((w*61+t*20)%N.LW),y=R.cam.y+((w*37-t*30)%N.LH+N.LH)%N.LH;px(g,x+Math.round(Math.sin(t*6+w)*2),y,1,3)}}}
/* formas de bala nuevas */
var oS=BO.shape;BO.shape=function(g,b,x,y,t){var s=b.s;x=Math.round(x);y=Math.round(y);
 if(s==="marq"){g.fillStyle="#1b1230";g.fillRect(x-4,y-2,9,5);g.fillStyle=CREPE;g.fillRect(x-3,y-1,7,3);g.fillStyle="#8a5a2a";g.fillRect(x-2,y-1,1,3);g.fillRect(x+1,y-1,1,3);g.fillStyle="#fff2c0";g.fillRect(x-3,y-1,7,1);return true}
 if(s==="gota"){g.fillStyle="#1b1230";g.fillRect(x-2,y-2,4,4);g.fillStyle=b.c;g.fillRect(x-1,y-1,2,2);g.fillStyle="#ffffff";g.fillRect(x-1,y-1,1,1);return true}
 if(s==="escama"||s==="cabeza"){var r=s==="cabeza"?3:2;g.fillStyle="#1b1230";g.fillRect(x-r-1,y-r-1,r*2+2,r*2+2);g.fillStyle=b.c;g.fillRect(x-r,y-r,r*2,r*2);if(s==="cabeza"){g.fillStyle="#ff3d4d";g.fillRect(x-1,y-1,1,1);g.fillRect(x+1,y-1,1,1)}return true}
 return oS?oS.apply(this,arguments):false};

/* ---------- su reto (stage) y desbloqueo visible ---------- */
N.STAGES.push({id:"saul",w:3,secret:"saul",n:"Reto de Saúl",boss:"saul",bn:"SAÚL",bossAt:40,song:"arena",map:"piramide",noElite:1,base:["bitito","zumbi","veloz"],ex:["embestidor"],floor:["#5a4a2a","#64522e","#4a3e22"],accent:"#ffd23c",hpK:1.3,rateK:.7});
/* quién abre cada reto de amigo jugando normal */
N.FRIEND={bb:{after:"tianguis",n:"Badbuncio"},mia:{after:"metro",n:"MiaWhikini"},saul:{after:"feria",n:"Saúl"}};
N.friendOpen=function(S0){var F=N.FRIEND[S0.secret];if(!F)return false;var sec=N.SEC.S();if(S0.secret==="bb"&&sec.bbReady)return true;if(S0.secret==="mia"&&sec.miaReady)return true;return!!N.S.beat[F.after]};
N.friendReq=function(S0){var F=N.FRIEND[S0.secret];if(!F)return"🔒";var st=null;N.STAGES.forEach(function(q){if(q.id===F.after)st=q});return"🔒 Vence a "+(st?N.NOM(st.bn)+" ("+st.n+")":"un jefe")};
var oWin=N.SEC.win;N.SEC.win=function(){var r=oWin.apply(this,arguments);var R=N.R;if(R&&R.S&&R.S.id==="saul"){N.S.sec=N.S.sec||{};N.unlock&&N.unlock("saul");N.save()}return r};
if(N.ACH&&!N.ACH.some(function(a){return a[0]==="saul"}))N.ACH.push(["saul","¡Bomba! Le ganaste a Saúl","Vence a Saúl en su reto.",1200]);

var oU=N.update;N.update=function(dt){oU.apply(this,arguments);if(N.scr==="game")tick(dt)};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(!tp)draw(g,t,0);if(oDA)oDA.apply(this,arguments);if(tp)draw(g,t,1)};
})(N);
