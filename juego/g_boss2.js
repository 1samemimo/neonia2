/* NEONIA · Peleas de jefe 2.0 (sobre g_boss.js).
   · Ataques propios por jefe (ya no solo anillos y abanicos): grietas del Rey Bache, vías del Gusano Tren, muros de cempasúchil de
     la Catrina, llave luchística del Enmascarado y el Rudo, prensas de la Tortilladora, radar del Antenón, burbujas del Ajolote,
     tarjeta roja del Árbitro y jaula de cuarentena de la Dra. Cuarentena. Todos con aviso claro antes de pegar.
   · Guardia: si le pegas seguido se llena; al romperla el jefe queda aturdido 3 s y recibe más daño.
   · Fases que se ven: grietas brillantes en el cuerpo (fase 2) y aura con ojos encendidos (fase 3); la arena se cierra un poco.
   · Último aliento: con 12 % de vida el jefe se enfurece, ataca más seguido y suelta su ataque firma.
   · Barra de vida con marcas de fase y barra de guardia.
   · Máquina de estados de animación (idle, move, windup, attack, recover, tired, hurt, phase, rage, death) lista para conectar
     las animaciones de SpriteCook: si existe la tira del estado en el atlas, se usa; si no, el dibujo procedural. */
(function(N){"use strict";
var BO=N.BOSS,A=BO.A,D=BO.D,TAU=Math.PI*2;if(!BO||!A)return;
function G(){return N.G}function rnd(a,b){return a+Math.random()*(b-a)}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
var H=[];function R_(){return N.R}

/* ================= ataques firma ================= */
A.grietas=function(e,o,lv){var P=R_().P,n=1+Math.min(3,lv),base=Math.atan2(P.y-e.y,P.x-e.x),spread=.5;e.st="tele";
 for(var k=0;k<n;k++){(function(k){var a=base+(k-(n-1)/2)*spread,len=150+lv*20;G().tele({k:"line",x:e.x,y:e.y,a:a,len:len,w:12,d:1.1,fn:function(){if(e.dead)return;e.st="";
   for(var s=0;s<8;s++)(function(s){BO.later(e,s*.07,function(){var x=e.x+Math.cos(a)*(18+s*len/8),y=e.y+Math.sin(a)*(18+s*len/8);G().boom(x,y,13,e.dmg*.7,true);G().burst(x,y,"#5a4a3a",8)})})(s)}})})(k)}
 SFX.play("aviso");return{t:2.2,heavy:1}};
A.vias=function(e,o,lv){var R=R_(),P=R.P,n=Math.min(3,1+lv),c=R.cam;if(!c)return{t:1};var ys=[];for(var i=0;i<n;i++)ys.push(P.y+(i-(n-1)/2)*34+rnd(-6,6));
 ys.forEach(function(y,i){var dir=i%2?-1:1;H.push({k:"via",y:y,x0:c.x-40,x1:c.x+N.LW+40,dir:dir,t:0,d:1.3+i*.25,run:0,e:e,dmg:e.dmg})});SFX.play("silbato");BO.say(e,"¡Váaamonos!");return{t:3.2,heavy:1}};
A.cempasuchil=function(e,o,lv){var P=R_().P,a=Math.atan2(P.y-e.y,P.x-e.x),w=Math.min(3,1+lv),m=BO.mouth(e);
 for(var k=0;k<w;k++)(function(k){BO.later(e,k*.9,function(){if(e.dead)return;var gap=Math.floor(rnd(2,9)),nx=-Math.sin(a),ny=Math.cos(a);for(var i=0;i<12;i++){if(i===gap||i===gap+1)continue;var off=(i-5.5)*11;BO.bul(m[0]+nx*off,m[1]+ny*off,a,44+lv*6,{c:i%2?"#ff8a1f":"#ffd23c",r:4,dmg:e.dmg*.5,life:7})}SFX.play("disparo",{gap:.05})})})(k);
 return{t:1.2+w*.9}};
A.llave=function(e,o,lv){var R=R_(),P=R.P,a=Math.atan2(P.y-e.y,P.x-e.x),len=Math.min(220,Math.hypot(P.x-e.x,P.y-e.y)+40);e.st="tele";
 G().tele({k:"line",x:e.x,y:e.y,a:a,len:len,w:18,d:.9,fn:function(){if(e.dead)return;e.st="";e.dash=.42;e.dvx=Math.cos(a)*len/.42;e.dvy=Math.sin(a)*len/.42;e.grab=.5;SFX.play("woosh")}});BO.say(e,"¡Ven acá!");return{t:2.1,heavy:1}};
A.prensa=function(e,o,lv){var P=R_().P,cells=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)cells.push([P.x+i*30,P.y+j*22]);cells.sort(function(){return Math.random()-.5});var n=Math.min(9,5+lv);
 cells.slice(0,n).forEach(function(c,i){BO.later(e,i*.22,function(){if(e.dead)return;G().tele({k:"square",x:c[0],y:c[1],r:13,d:.75,fn:function(z){G().boom(z.x,z.y,14,e.dmg*.8,true);G().burst(z.x,z.y,"#f4ecd6",10)}})})});SFX.play("aviso");return{t:2.6,heavy:1}};
A.radar=function(e,o,lv){var P=R_().P,a0=Math.atan2(P.y-e.y,P.x-e.x)-1.6,sw=3.2*(Math.random()<.5?1:-1);H.push({k:"radar",e:e,a0:a0,sw:sw,t:0,warn:.8,d:2.4,dmg:e.dmg*.6,len:230});e.st="tele";SFX.play("aviso");return{t:3.4,heavy:1}};
A.burbujas=function(e,o,lv){var P=R_().P,m=BO.mouth(e),n=3+lv;for(var i=0;i<n;i++){var a=Math.atan2(P.y-m[1],P.x-m[0])+(i-(n-1)/2)*.45,b=BO.bul(m[0],m[1],a,28,{c:"#8ff0ff",r:7,dmg:e.dmg*.5,life:2.6});b.pop=1}SFX.play("disparo");return{t:2.4}};
A.tarjeta=function(e,o,lv){H.push({k:"card",e:e,t:0,d:2.2,x:R_().P.x,y:R_().P.y,dmg:e.dmg});SFX.play("silbato");BO.say(e,"¡Tarjeta roja!");return{t:2.6,heavy:1}};
A.cuarentena=function(e,o,lv){var P=R_().P;H.push({k:"jaula",e:e,x:P.x,y:P.y,r:70,t:0,d:4,dmg:e.dmg*.4});BO.say(e,"Quédate quieto. Es por tu bien.");SFX.play("aviso");return{t:3,heavy:1}};
/* qué ataque firma usa cada jefe y en qué fases */
var SIG={bache:["grietas"],tren:["vias"],catrina:["cempasuchil"],enmascarado:["llave"],rudo:["llave"],tortilladora:["prensa"],antenon:["radar"],ajolote:["burbujas"],arbitro:["tarjeta"],antivirus:["cuarentena"],
 pinatota:["cempasuchil"],virus:["radar"],rueda:["vias"],serpiente:["grietas"],apagon:["radar"],montacargas:["prensa"],toro:["llave"],jaguar:["llave"],trajinera:["burbujas"],mascota:["tarjeta"],torre:["radar"],ventanota:["prensa"]};
Object.keys(SIG).forEach(function(id){var d=D[id];if(!d||!d.ph)return;d.ph.forEach(function(list,i){if(!Array.isArray(list))return;SIG[id].forEach(function(n){list.push({n:n});if(i>=1)list.push({n:n})})});d.sig=SIG[id][0]});

/* ================= peligros propios (vías, radar, tarjeta, jaula) ================= */
function tickH(dt){var R=R_();if(!R)return;var P=R.P;for(var i=H.length-1;i>=0;i--){var h=H[i];h.t+=dt;if(h.e&&h.e.dead&&h.k!=="via"){H.splice(i,1);continue}
 if(h.k==="via"){if(h.t>=h.d&&!h.run){h.run=1;h.tx=h.dir>0?h.x0:h.x1;SFX.play("woosh")}if(h.run){h.tx+=h.dir*620*dt;if(Math.abs(P.y-h.y)<9&&Math.abs(P.x-h.tx)<34&&!(P.inv>0)){G().hurt(h.dmg,"el tren");P.pull={x:h.dir*240,y:(P.y<h.y?-1:1)*80,t:.25}}if((h.dir>0&&h.tx>h.x1+80)||(h.dir<0&&h.tx<h.x0-80))H.splice(i,1)}}
 else if(h.k==="radar"){if(h.t>h.warn+h.d){H.splice(i,1);if(h.e)h.e.st="";continue}if(h.t>h.warn){h.e.st="";var q=(h.t-h.warn)/h.d,a=h.a0+h.sw*q,dx=P.x-h.e.x,dy=P.y-8-(h.e.y-(h.e.h||60)*.45),along=dx*Math.cos(a)+dy*Math.sin(a),perp=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(along>20&&along<h.len&&perp<7&&!(P.inv>0))G().hurt(h.dmg,"el radar")}}
 else if(h.k==="card"){if(h.t<h.d){h.x+=(P.x-h.x)*Math.min(1,dt*2.2);h.y+=(P.y-h.y)*Math.min(1,dt*2.2)}else{H.splice(i,1);G().boom(h.x,h.y,26,h.dmg,true);G().burst(h.x,h.y,"#ff3d4d",16)}}
 else if(h.k==="jaula"){var k=h.t/h.d,rr=h.r*(1-k*.55),d=Math.hypot(P.x-h.x,(P.y-h.y)/.6);if(h.t>.8&&d>rr&&d<rr+14&&!(P.inv>0)){G().hurt(h.dmg,"la cuarentena");P.pull={x:(h.x-P.x)*2,y:(h.y-P.y)*2,t:.2}}if(h.t>=h.d)H.splice(i,1)}}
 /* burbujas que revientan en anillos */(R.EB||[]).forEach(function(b){if(b.pop&&b.t<.05&&!b.popped){b.popped=1;for(var j=0;j<8;j++)BO.bul(b.x,b.y,j/8*TAU,52,{c:"#2cf5ff",r:3,dmg:b.dmg*.6})}})}
function drawH(g,t,top){var R=R_();if(!R)return;var bl=Math.floor(t*10)%2;H.forEach(function(h){
 if(h.k==="via"&&!top){var w=h.x1-h.x0;if(!h.run){g.fillStyle="rgba(255,61,77,"+(.12+.12*bl)+")";px(g,h.x0,h.y-9,w,18);g.fillStyle=bl?"#ff3d4d":"#ffd23c";for(var x=h.x0;x<h.x1;x+=12)px(g,x,h.y-9,6,1),px(g,x+6,h.y+8,6,1);var sx=h.dir>0?h.x0+44:h.x1-48;px(g,sx,h.y-22,5,13,"#120a20");px(g,sx+1,h.y-21,3,3,bl?"#ff3d4d":"#5a1a2a");px(g,sx+1,h.y-17,3,3,"#3a2a10");px(g,sx+1,h.y-13,3,3,"#1a3a1a")}}
 if(h.k==="via"&&top&&h.run&&h.skin==="calesa"){var tx2=Math.round(h.tx),y2=Math.round(h.y),f2=h.dir,lg=Math.floor(t*14)%2;px(g,tx2+f2*6-6,y2-12,12,7,"#120a20");px(g,tx2+f2*6-5,y2-11,10,5,"#e8e2d0");px(g,tx2+f2*14-1,y2-14,3,4,"#e8e2d0");px(g,tx2+f2*6-4,y2-5,1,5-lg,"#2a2240");px(g,tx2+f2*6+3,y2-5,1,4+lg,"#2a2240");px(g,tx2-f2*14-10,y2-18,20,12,"#120a20");px(g,tx2-f2*14-9,y2-17,18,10,"#ffd23c");px(g,tx2-f2*14-9,y2-17,18,2,"#1b1230");px(g,tx2-f2*14-7,y2-14,6,4,"#8ff0ff");px(g,tx2-f2*14-8,y2-5,5,5,"#1b1230");px(g,tx2-f2*14+3,y2-5,5,5,"#1b1230");px(g,tx2-f2*14-6,y2-3,1,1,"#c8b08a");px(g,tx2-f2*14+5,y2-3,1,1,"#c8b08a")}
 else if(h.k==="via"&&top&&h.run){var tx=Math.round(h.tx),y=Math.round(h.y);for(var c=0;c<3;c++){var cx=tx-h.dir*c*30-15;px(g,cx,y-14,28,14,"#120a20");px(g,cx+1,y-13,26,12,c?"#3a2a5a":"#ff4fd8");px(g,cx+3,y-11,22,4,"#8ff0ff");px(g,cx+1,y-3,26,1,"#2cf5ff")}px(g,tx+h.dir*14-1,y-8,2,2,"#ffffff")}
 if(h.k==="radar"&&top&&h.e){var e=h.e,m=BO.mouth(e),q=h.t<h.warn?0:(h.t-h.warn)/h.d,a=h.a0+h.sw*q;g.save();g.translate(m[0],m[1]);g.rotate(a);if(h.t<h.warn){g.fillStyle=bl?"rgba(255,61,77,.6)":"rgba(255,138,138,.35)";g.fillRect(20,-1,h.len,2);var a2=h.a0+h.sw;g.rotate(a2-a);g.fillRect(20,-1,h.len*.4,1)}else{g.globalCompositeOperation="lighter";g.fillStyle="rgba(255,79,216,.35)";g.fillRect(18,-5,h.len,10);g.fillStyle="#ffd0f4";g.fillRect(18,-2,h.len,4);g.fillStyle="#ffffff";g.fillRect(18,-1,h.len,2)}g.restore()}
 if(h.k==="card"&&!top){var k=h.t/h.d,x=Math.round(h.x),y=Math.round(h.y),r=Math.round(26-k*6);g.fillStyle=bl?"#ff3d4d":"#ff8a8a";for(var j=0;j<32;j++){if(j%3===0)continue;var an=j/32*TAU;px(g,x+Math.cos(an)*r,y+Math.sin(an)*r*.55,2,1)}px(g,x-3,y-20,7,10,"#120a20");px(g,x-2,y-19,5,8,"#ff3d4d")}
 if(h.k==="jaula"&&!top){var k2=h.t/h.d,rr=h.r*(1-k2*.55);g.fillStyle=h.t>.8?(bl?"#3dff7a":"#c8ffd8"):"rgba(61,255,122,.5)";for(var j2=0;j2<60;j2++){var a3=j2/60*TAU;px(g,h.x+Math.cos(a3)*rr,h.y+Math.sin(a3)*rr*.6,2,2)}for(var j3=0;j3<12;j3++){var a4=j3/12*TAU+t;px(g,h.x+Math.cos(a4)*rr,h.y+Math.sin(a4)*rr*.6-12,1,12,"rgba(61,255,122,.45)")}}})}

/* ================= guardia, último aliento, fases visibles, estados ================= */
function bosses(){var R=R_(),L=[];if(R.boss&&!R.boss.dead)L.push(R.boss);if(R.mini&&!R.mini.dead)L.push(R.mini);return L}
function tickB(dt){var R=R_();if(!R)return;bosses().forEach(function(e){var dmg=Math.max(0,(e._lhp==null?e.hp:e._lhp)-e.hp);e._lhp=e.hp;
  /* guardia */if(e.pzCd>0)e.pzCd-=dt;else{e.pz=Math.max(0,(e.pz||0)+dmg/(e.max*(e.mini?.07:.09))-dt*.06);if(e.pz>=1&&!(e.trans>0)){e.pz=0;e.pzCd=9;e.tired=3;e.act=null;e.dash=0;e.st="";G().shake(5);R.stop=4;G().burst(e.x,e.y-(e.h||60)*.5,"#ffd23c",26);N.banner("¡Guardia rota!","Aturdido 3 s: pégale con todo");SFX.play("critico",{gap:0})}}
  /* último aliento */if(!e.mini&&!e.rage&&e.hp<e.max*.12&&e.hp>0){e.rage=1;e.trans=1.2;e.act=null;var d=D[e.bid]||{};N.banner("¡Último aliento!",(d.n||"El jefe")+" se lanza con todo");BO.say(e,"¡No me voy solo!");G().shake(7);SFX.play("jefe");if(R.arena&&R.arena.r0==null)R.arena.r0=R.arena.r;
   BO.later(e,1.3,function(){if(e.dead)return;BO.run(e,{n:d.sig||"anillos"},3)});BO.later(e,3.2,function(){if(!e.dead)BO.run(e,{a:"anillos",n2:1},3)})}
  if(e.rage&&!(e.trans>0)&&e.pt>0)e.pt-=dt*.45;
  /* la arena se cierra en cada fase */if(R.arena&&R.arena.e===e){if(R.arena.r0==null){R.arena.r0=R.arena.r;R.arena.ry0=R.arena.ry}var f=1-.07*((e.ph||1)-1)-(e.rage?.05:0);R.arena.r+=(R.arena.r0*f-R.arena.r)*Math.min(1,dt*1.5);R.arena.ry+=(R.arena.ry0*f-R.arena.ry)*Math.min(1,dt*1.5)}
  /* llave luchística: si te alcanza durante la embestida, te agarra y te azota */if(e.grab>0){e.grab-=dt;var P=R.P;if(Math.hypot(P.x-e.x,P.y-e.y)<18&&!(P.inv>0)){e.grab=0;G().hurt(e.dmg*1.2,"una llave");P.pull={x:(P.x-e.x)*9,y:(P.y-e.y)*9-60,t:.35};G().shake(6);N.banner("¡Llave!","Te azotaron contra las cuerdas")}}
  /* estado de animación */var s=e.dead?"death":e.trans>0?(e.rage&&e.trans<1.25?"rage":"phase"):e.tired>0?"tired":e.st==="tele"?"windup":(e.dash>0||e.act)?"attack":dmg>e.max*.004?"hurt":(Math.hypot(e.x-(e._lx||e.x),e.y-(e._ly||e.y))>dt*6?"move":"idle");
  if(s==="hurt"&&e.anS!=="hurt"&&e.anT<.25&&e.anS!=="idle"&&e.anS!=="move")s=e.anS;if(s!==e.anS){e.anP=e.anS;e.anS=s;e.anT=0}else e.anT=(e.anT||0)+dt;e._lx=e.x;e._ly=e.y})}
N.BANIM={state:function(e){return e.anS||"idle"},STATES:["intro","idle","move","windup","attack","recover","tired","hurt","phase","rage","death"]};
/* sprite por estado si existe en el atlas (para cuando lleguen las animaciones de SpriteCook) */
N.bossSpr=function(e){if(!N.SPRA||!N.sprHas)return null;var id=e.bid||e.boss,A2=N.SPRA[id];if(!A2||!N.sprHas(id))return null;var st=e.anS||"idle",an=A2[st]?st:A2.idle?"idle":null;if(!an)return null;var D2=A2[an],n=D2.n||1,f=Math.floor((e.anT||0)*(D2.fps||10));if(D2.once)f=Math.min(n-1,f);return N.sprFrame?N.sprFrame(id,an,f):null};
/* cuerpo que cambia por fase: grietas brillantes (fase 2) y aura con ojos (fase 3), dibujadas en píxel sobre el jefe */
function cracks(e){if(e._ck)return e._ck;var seed=0;for(var i=0;i<(e.bid||"").length;i++)seed=seed*31+e.bid.charCodeAt(i);function r(){seed=(seed*16807)%2147483647;return(seed&65535)/65536}
 var L=[],w=(e.r||20)*1.4,h=(e.h||60)*.8;for(var k=0;k<5;k++){var x=(r()-.5)*w,y=-h*(.15+r()*.7),pts=[[x,y]];for(var s=0;s<4;s++){x+=(r()-.5)*10;y+=(r()-.3)*8;pts.push([x,y])}L.push(pts)}return e._ck=L}
function drawPhase(g,t){bosses().forEach(function(e){if(e.mini)return;var ph=e.ph||1;if(ph<2&&!e.rage)return;var x0=Math.round(e.x),y0=Math.round(e.y),pul=.55+.45*Math.sin(t*6);g.save();g.globalCompositeOperation="lighter";g.globalAlpha=pul;
 cracks(e).forEach(function(pts,i){if(ph<3&&i>2)return;g.fillStyle=e.rage?"#ff3d4d":ph>=3?"#ffd23c":"#ff8a1f";for(var j=1;j<pts.length;j++){var a=pts[j-1],b=pts[j],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])));for(var s=0;s<=n;s++)px(g,x0+a[0]+(b[0]-a[0])*s/n,y0+a[1]+(b[1]-a[1])*s/n,1,1)}});
 if(ph>=3||e.rage){g.globalAlpha=.5;for(var k=0;k<6;k++){var q=(t*.8+k/6)%1;px(g,x0+Math.sin(k*2.1+t)*((e.r||20)*.9),y0-q*(e.h||60)*1.1,1,2,e.rage?"#ff3d4d":"#ffd23c")}}g.restore();g.globalAlpha=1})}

/* ================= HUD: marcas de fase y guardia ================= */
function hud(){var R=R_(),HUD=document.getElementById("hud");if(!HUD||!R)return;var bb=HUD.querySelector(".bossbar");if(!bb||bb.hidden)return;var bo=R.boss||R.mini;if(!bo)return;var d=D[bo.bid]||{};
 if(bb.dataset.bid!==String(bo.bid)+(bo.mini?"m":"")){bb.dataset.bid=String(bo.bid)+(bo.mini?"m":"");[].forEach.call(bb.querySelectorAll(".phm,.gd"),function(q){q.remove()});var bar=bb.querySelector("i");var host=bar&&bar.parentNode;if(host){(d.th||[.66,.33]).forEach(function(v){var m=document.createElement("u");m.className="phm";m.style.left=(v*100)+"%";host.appendChild(m)})}var gd=document.createElement("em");gd.className="gd";gd.innerHTML="<s></s>";bb.appendChild(gd)}
 var gs=bb.querySelector(".gd s");if(gs)gs.style.width=Math.round(Math.min(1,bo.pz||0)*100)+"%";bb.classList.toggle("ph2",(bo.ph||1)===2);bb.classList.toggle("ph3",(bo.ph||1)>=3);bb.classList.toggle("rage",!!bo.rage)}

var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=R_();if(!R||R.paused||R.choosing||N.scr!=="game")return;tickH(dt);tickB(dt);hud()};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(!tp)drawH(g,t,0);if(oDA)oDA.apply(this,arguments);if(tp){drawH(g,t,1);drawPhase(g,t)}};
BO.H2=H;
})(N);
