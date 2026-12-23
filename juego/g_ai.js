/* NEONIA · IA adaptativa.
   1) Modelo del jugador: cada 0.25 s mide cuánto te mueves, si giras en círculo, si zigzagueas, a qué distancia peleas.
   2) Jefes y minijefes eligen su siguiente ataque con pesos: lo que mejor funciona contra TI (aciertos/usos, aprendido en la
      partida) × lo que encaja con tu estilo × no repetir. Apuntan adelantado según qué tan predecible eres.
   3) Los bugs normales tienen roles (directo, corta-camino, flanqueo) y el director decide de qué lado y qué tipo de bugs mandar. */
(function(N){"use strict";
var AI={};N.AI=AI;var TAU=Math.PI*2;
function ema(a,b,k){return a+(b-a)*k}
var STY={campista:{n:"te quedas quieto",fit:{lluvia:2,zonas:2,tiles:2.2,salto:1.6,muro:.8,ondas:1.2}},
 zigzag:{n:"zigzagueas",fit:{ondas:1.8,espiral:1.7,anillos:1.6,abanico:.6,laser:1.3,lluvia:1.3}},
 circulos:{n:"corres en círculos",fit:{abanico:1.7,laser:1.8,embestida:1.5,muro:1.4,dirigidos:1.3}},
 corredor:{n:"huyes de lejos",fit:{embestida:1.9,salto:1.6,jalon:2,teleport:1.7,laser:1.3,dirigidos:1.5,muro:1.6,rodar:1.8}},
 peleador:{n:"peleas muy de cerca",fit:{pisoton:2.2,ondas:1.7,anillos:1.6,rebote:1.4,invoca:.8,zonas:1.3}},
 equilibrado:{n:"juegas balanceado",fit:{}}};
AI.STY=STY;
var TAUNT={campista:["¿Te quedaste dormido?","Quieto no vas a ganar."],zigzag:["Zigzag… ya te vi el truco.","Tanto brinco no te salva."],circulos:["Siempre en círculos… predecible.","Te corto la vuelta."],corredor:["¡Deja de correr!","Te cierro el paso."],peleador:["¿Muy de cerquita, no?","Te gusta el contacto…"],equilibrado:["Nada mal…","Te estoy estudiando."]};
function K(){var R=N.R;return(R&&R.rk&&R.rk.ai)||1}
AI.init=function(R){R.pm={t:0,lx:R.P.x,ly:R.P.y,la:null,vx:0,vy:0,mv:.5,turn:0,str:.5,zig:0,dist:80,style:"equilibrado",styleT:0,pat:{},cur:null,adapt:0,lastAdapt:-99,lead:.4,seen:{}}};
/* ---------- muestreo del estilo ---------- */
AI.tick=function(dt){var R=N.R;if(!R||!R.pm)return;var pm=R.pm,P=R.P;pm.t+=dt;if(pm.t<.25)return;var st=pm.t;pm.t=0;
 var vx=(P.x-pm.lx)/st,vy=(P.y-pm.ly)/st,sp=Math.hypot(vx,vy);pm.lx=P.x;pm.ly=P.y;var moving=sp>15?1:0;pm.mv=ema(pm.mv,moving,.05);
 if(moving){var a=Math.atan2(vy,vx);if(pm.la!=null){var da=((a-pm.la+Math.PI*3)%TAU)-Math.PI;pm.turn=ema(pm.turn,da>.06?1:da<-.06?-1:0,.04);pm.str=ema(pm.str,Math.abs(da)<.06?1:0,.05);var rev=(pm.vx*vx+pm.vy*vy)<-.3*sp*Math.hypot(pm.vx,pm.vy)?1:0;pm.zig=ema(pm.zig,rev,.05)}pm.la=a;pm.vx=ema(pm.vx,vx,.5);pm.vy=ema(pm.vy,vy,.5)}else{pm.vx*=.5;pm.vy*=.5}
 var nd=999;R.E.forEach(function(e){if(e.dead||e.ally>0)return;var d=Math.hypot(e.x-P.x,e.y-P.y);if(d<nd)nd=d});if(nd<400)pm.dist=ema(pm.dist,nd,.04);
 /* qué tan predecible eres: más recto = más adelantado apuntan */
 pm.lead=Math.max(.15,Math.min(.95,pm.str*.9+Math.abs(pm.turn)*.3-pm.zig*1.5))*Math.min(1,K());
 pm.styleT+=st;if(pm.styleT>=4){pm.styleT=0;var s="equilibrado";if(pm.mv<.35)s="campista";else if(pm.zig>.12)s="zigzag";else if(Math.abs(pm.turn)>.32)s="circulos";else if(pm.dist>95)s="corredor";else if(pm.dist<42)s="peleador";
  if(s!==pm.style){pm.style=s;pm.seen[s]=1;var boss=R.boss||R.mini;if(boss&&!boss.dead&&R.t-pm.lastAdapt>18){pm.lastAdapt=R.t;pm.adapt++;var tl=TAUNT[s];R.say={e:boss,txt:tl[Math.floor(Math.random()*tl.length)],t:2.6};}}}};
/* ---------- apuntar adelantado ---------- */
AI.aim=function(e,spd,from){var R=N.R,P=R.P,pm=R.pm;var o=from||[e.x,e.y-(e.h||40)*.45];if(!pm)return Math.atan2(P.y-12-o[1],P.x-o[0]);var dx=P.x-o[0],dy=P.y-12-o[1],d=Math.hypot(dx,dy),t=Math.min(1.4,d/(spd||80))*pm.lead;return Math.atan2(dy+pm.vy*t,dx+pm.vx*t)};
AI.predict=function(t){var R=N.R,P=R.P,pm=R.pm;if(!pm)return[P.x,P.y];var k=pm.lead*t;return[P.x+pm.vx*k,P.y+pm.vy*k]};
/* sentido de giro del jugador alrededor de un punto (+1 / -1) */
AI.orbitDir=function(x,y){var R=N.R,P=R.P,pm=R.pm;if(!pm)return 1;var rx=P.x-x,ry=P.y-y;return(rx*pm.vy-ry*pm.vx)>=0?1:-1};
/* ---------- memoria de ataques: cuál te pega y cuál esquivas ---------- */
function pname(spec){return typeof spec==="string"?spec:(spec.a||spec.n)}
AI.used=function(e,spec){var R=N.R,pm=R.pm;if(!pm)return;var n=pname(spec),k=(e.bid||"x")+":"+n,p=pm.pat[k]||(pm.pat[k]={u:0,h:0});p.u++;pm.cur={k:k,t:R.t,e:e}};
AI.hurt=function(src){var R=N.R,pm=R&&R.pm;if(!pm||!pm.cur)return;if(R.t-pm.cur.t>3.6)return;if(src&&src.t&&!src.boss&&!src.mini)return;var p=pm.pat[pm.cur.k];if(p&&!pm.cur.hit){p.h++;pm.cur.hit=1}};
AI.choose=function(e,list){var R=N.R,pm=R.pm;if(!pm)return list[e.pat++%list.length];var sty=STY[pm.style]||STY.equilibrado,best=null,tot=0,ws=[];
 list.forEach(function(spec,i){var n=pname(spec),p=pm.pat[(e.bid||"x")+":"+n]||{u:0,h:0},hit=(p.h+1)/(p.u+2),w=(1+hit*2.2*K())*Math.pow(sty.fit[n]||1,K());if(e.lastP===i)w*=.25;if(e.prevP===i)w*=.6;if(n==="copia")w*=1.2;
  /* situación: lejos -> acercarse; cerca -> castigar; jefe con poca vida -> desesperado */
  var d=Math.hypot(R.P.x-e.x,R.P.y-e.y);if(d>180&&/embestida|salto|jalon|teleport|rodar/.test(n))w*=1.6;if(d<70&&/pisoton|ondas|anillos/.test(n))w*=1.5;if(e.hp<e.max*.25&&/espiral|muro|ondas|lluvia/.test(n))w*=1.3;
  if(R.P.hp<R.P.max*.3&&/embestida|salto|dirigidos/.test(n))w*=1.3;ws.push(w);tot+=w});
 var r=Math.random()*tot,i=0;for(;i<ws.length;i++){r-=ws[i];if(r<=0)break}i=Math.min(i,list.length-1);e.prevP=e.lastP;e.lastP=i;return list[i]};
/* ---------- bugs normales: roles y director ---------- */
AI.role=function(e){var r=Math.random(),k=K();e.role=r<.18*k?"flanco":r<.42*k?"corte":"directo";e.side=Math.random()<.5?1:-1};
AI.steer=function(e,dt,ux,uy,d){var R=N.R,P=R.P,pm=R.pm;if(!pm||e.role==="directo"||d>230||d<26)return null;e.thk=(e.thk||0)-dt;if(e.thk<=0){e.thk=.35+Math.random()*.2;e.okLine=N.MAP.clear(e.x,e.y,P.x,P.y)}if(!e.okLine)return null;
 if(e.role==="corte"){var q=AI.predict(Math.min(1.3,d/Math.max(30,e.spd))),tx=q[0]-e.x,ty=q[1]-e.y,tl=Math.hypot(tx,ty)||1;return[tx/tl,ty/tl]}
 if(e.role==="flanco"&&d>55){var a=Math.atan2(uy,ux)+e.side*.9;return[Math.cos(a),Math.sin(a)]}return null};
/* de qué lado aparecen: si corres derecho, te esperan adelante */
AI.spawnAngle=function(){var R=N.R,pm=R.pm;if(!pm||pm.mv<.5||Math.random()>.45*K())return null;var h=Math.atan2(pm.vy,pm.vx);if(pm.style==="circulos")h+=pm.turn>0?.9:-.9;return h+(Math.random()-.5)*1.1};
/* qué tipo de bug conviene mandarte (de los que hay en esta zona) */
var CAT={rapido:["chase-fast","swoop","dasher","charger"],distancia:["shooter","turret"],area:["bomber","balloon","masa"],emboscada:["ambush","teleport","burrow"]};
AI.pickType=function(list){var R=N.R,pm=R.pm;if(!pm||Math.random()>.35*K())return null;var want={corredor:["rapido","emboscada"],circulos:["emboscada","distancia"],campista:["distancia","area"],peleador:["area","rapido"],zigzag:["distancia","area"]}[pm.style];if(!want)return null;
 var c=want[Math.floor(Math.random()*want.length)],ok=list.filter(function(t){var st=N.EST[t];if(!st)return false;var b=st[5];if(c==="rapido")return(b==="chase"&&st[1]>=60)||CAT.rapido.indexOf(b)>=0;return CAT[c].indexOf(b)>=0});return ok.length?ok[Math.floor(Math.random()*ok.length)]:null};
AI.summary=function(){var R=N.R,pm=R&&R.pm;if(!pm)return null;var top=null;Object.keys(pm.pat).forEach(function(k){var p=pm.pat[k];if(p.u>=2&&(!top||p.h/p.u>top.r))top={k:k.split(":")[1],r:p.h/p.u}});return{style:(STY[pm.style]||STY.equilibrado).n,adapt:pm.adapt,top:top}};
})(N);
