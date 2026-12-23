N.PARCHE={"v":"1.0","fecha":"22 dic 2026",
"armas":{
 "error":{"dmg": [0.7, 0.55, 0.5, 0.5], "cd": 1.1, "area": [0.55, 0.64, 0.7, 0.72]},
 "petardo":{"dmg": [0.65, 0.55, 0.5, 0.5], "cd": 1.05, "area": [0.6, 0.7, 0.74, 0.75]},
 "aerosol":{"dmg": [0.55, 0.65, 0.8, 0.65]},
 "chancla":{"dmg": [0.78, 0.66, 0.55, 0.68]},
 "monedas":{"dmg": [1.05, 0.75, 0.52, 0.58]},
 "llave":{"dmg": [1.1, 0.62, 0.7, 0.9]},
 "estrella":{"dmg": [0.85, 0.8, 0.8, 1.1]},
 "sombrero":{"dmg": [0.8, 0.9, 0.85, 1.25]},
 "papas":{"dmg": [0.85, 0.82, 0.8, 0.75]},
 "dron":{"dmg": [1.45, 1, 0.8, 0.8]},
 "cursor":{"dmg": [1.45, 0.95, 0.8, 0.9]},
 "rayo":{"dmg": [1, 1.05, 1.05, 0.85]},
 "aullido":{"dmg": [1.2, 1.4, 1.35, 0.75]},
 "bajo":{"dmg": [0.95, 1.25, 1.15, 1.6]},
 "nitro":{"dmg": [0.85, 1.55, 1.7, 1.7], "area": [1, 1.15, 1.25, 1.3]},
 "lazo":{"dmg": [1.1, 1.4, 1.35, 1.6]},
 "maraca":{"dmg": [1.2, 1.5, 1.4, 1.9]},
 "niebla":{"dmg": [1.25, 1.5, 1.45, 1.65], "area": [1.05, 1.08, 1.05, 1.05]},
 "chile":{"dmg": [1.5, 1.55, 1.6, 2], "area": [1.08, 1.08, 1.08, 1.2]},
 "yoyo":{"dmg": [1.3, 1.6, 1.35, 1.6], "area": [1.15, 1.15, 1.1, 1.25]},
 "disco":{"dmg": [1.5, 1.8, 1.75, 1.9], "area": [1.2, 1.2, 1.15, 1.3]},
 "zarpazo":{"dmg": [1.7, 1.7, 1.45, 1.5], "area": [1.25, 1.2, 1.15, 1.15]}},
"heroes":{},
"bichos":{},
"jefes":{},
"zonas":{},
"notas":[
 ["baja", "Error 404", "Sus cuadros son más chicos, pegan menos y tardan un poco más: borraba media pantalla él solo."],
 ["baja", "Petardo", "Explosión más chica y con menos daño: era la mejor arma para cualquier héroe y ya no había que elegir."],
 ["baja", "Aerosol", "Pega menos, sobre todo al principio: limpiaba la calle sin esfuerzo."],
 ["baja", "Chancla teledirigida", "Pega menos conforme la subes: perseguía y tumbaba a los jefes casi sola."],
 ["baja", "Monedas rebotonas", "Cada rebote pega menos en niveles altos: con tantos rebotes el daño se disparaba."],
 ["ajuste", "Llave voltaica", "Pega un poco más al empezar y menos desde el nivel 4, cuando ya suelta rayos."],
 ["ajuste", "Estrella bumerán", "Pega un poco menos al subirla y un poco más ya evolucionada."],
 ["ajuste", "Sombrero volador", "Menos daño al principio y más daño evolucionado: su evolución se sentía floja."],
 ["baja", "Papas voladoras", "Pegan un poco menos: iban arriba de casi todas."],
 ["ajuste", "Dron mensajero", "Pega más en nivel 1, que casi no servía, y menos en niveles altos."],
 ["ajuste", "Cursor", "Pega más en nivel 1 y un poco menos cuando ya lo subiste."],
 ["ajuste", "Rayo", "Casi igual; solo su evolución baja un poco."],
 ["ajuste", "Aullido", "Pega más mientras lo subes y menos ya evolucionado, que tumbaba jefes en segundos."],
 ["sube", "Bajo", "Pega más, sobre todo evolucionado: empujaba bien pero casi no hacía daño."],
 ["sube", "Estela nitro", "Su fuego quema más y es más ancho: los bugs lo cruzaban como si nada."],
 ["sube", "Lazo charro", "Pega más en todos los niveles: se quedaba atrás de las otras armas."],
 ["sube", "Maracas", "Sus ondas pegan más, sobre todo evolucionadas."],
 ["sube", "Velo de niebla", "Quema más y cubre un poco más: Kumo se quedaba sin daño muy temprano."],
 ["sube", "Chile en polvo", "Pica mucho más y llega un poco más lejos: era de las armas más flojas."],
 ["sube", "Yo-yo neón", "Pega más, gira más lejos, empuja, y ahora su hilo también lastima a los que se meten entre tú y él."],
 ["sube", "Disco de vinilo", "Pega más, gira más lejos, empuja y también lastima a los bugs que se te pegan."],
 ["sube", "Zarpazo", "Pega más y alcanza más lejos: había que estar encima de los bugs para tocarlos."],
 ["ajuste", "Jefes", "Su vida ahora depende de qué tan fuerte llegas: las peleas duran entre uno y dos minutos, ni un suspiro ni una eternidad."],
 ["ajuste", "Dificultad", "Sube más despacio y afloja antes cuando vas mal. En los primeros tres minutos ningún bug te quita un tercio de la vida de un golpe."],
 ["ajuste", "Bugs", "Atacan por turnos y se reparten a tu alrededor: siempre hay por dónde salir, y ya nadie dispara desde fuera de la pantalla."]]};
/* NEONIA · Balance y cerebro de la horda (se carga al final, después de g_talentos.js)
   1. Balance: los números NO viven aquí. Viven en parche.json y llegan en N.PARCHE (se pone después de g_core.js y antes de
      este archivo). Sin parche, o si viene mal formado, todo vale 1 y el juego corre igual. Cada valor se acota entre 0.5 y 2.
      Aquí solo está la mecánica: vida de jefes según tu build, ritmo de la dificultad y primeros tres minutos.
   2. Horda con papeles: unos te cierran el paso, otros flanquean, otros te arrean hacia los que disparan. Se reparten
      alrededor de ti en lugar de encimarse y siempre queda un hueco por dónde salir.
   3. Turnos: solo unos cuantos ataques avisados al mismo tiempo, y nadie dispara desde fuera de la pantalla.
   4. Jefes: escogen su siguiente ataque según cómo juegas (lejos, en círculos, arrinconado, pegado) y no repiten.
   5. Memoria entre partidas (N.S.apr): resumen chico de cómo juegas y qué te cuesta. No se le anuncia al jugador.
   En equipo solo decide el anfitrión: con R.mirror no se crean, mueven ni reparten enemigos aquí. */
(function(N){"use strict";
var AI=N.AI,BO=N.BOSS,G=N.G;if(!AI||!BO||!G)return;
var TAU=Math.PI*2,BA=N.BALANCE={on:1,err:null,arma:{},area:{},hero:{}};
function cl(v,a,b){return v<a?a:v>b?b:v}
function warn(x){if(!BA.err){BA.err=String(x&&x.stack||x);console.warn("balance",BA.err)}}
function dif(a,b){return((a-b+Math.PI*5)%TAU)-Math.PI}
function nivel(){var R=N.R;return R&&R.ad?R.ad.lv:1}

/* ================= 1 · BALANCE ================= */
/* lector del parche. Cada valor es un número, o una lista de 4 para las armas: nivel 1, 4, 8 y evolucionada */
var PA=BA.parche={v:"",fecha:"",armas:{},heroes:{},bichos:{},jefes:{},zonas:{},notas:[]},CAMPOS={armas:["dmg","cd","area"],heroes:["dmg","hp","vel","cd","area"],bichos:["hp","dmg","vel"],jefes:["hp","dmg"],zonas:["hp","ritmo"]};
function num(v){v=typeof v==="number"&&isFinite(v)?v:1;return cl(v,.5,2)}
function lee_(P){if(!P||typeof P!=="object"||Array.isArray(P))return;if(typeof P.v==="string"||typeof P.v==="number")PA.v=String(P.v).slice(0,12);if(typeof P.fecha==="string")PA.fecha=P.fecha.slice(0,40);
 Object.keys(CAMPOS).forEach(function(g){var S=P[g];if(!S||typeof S!=="object"||Array.isArray(S))return;Object.keys(S).forEach(function(id){var q=S[id],o={},n=0;if(!q||typeof q!=="object")return;CAMPOS[g].forEach(function(k){var v=q[k];if(v==null)return;
   if(Array.isArray(v)){if(g!=="armas"||k==="cd"||v.length!==4)return;o[k]=v.map(num);n++}else if(typeof v==="number"&&isFinite(v)){o[k]=num(v);n++}});if(n)PA[g][id]=o})});
 if(Array.isArray(P.notas))P.notas.forEach(function(q){if(Array.isArray(q)&&q.length>=3&&PA.notas.length<80)PA.notas.push([String(q[0]).slice(0,12),String(q[1]).slice(0,60),String(q[2]).slice(0,220)])})}
try{lee_(N.PARCHE)}catch(x){warn(x)}
/* lo que no cambia en la partida se aplica una vez: recarga de armas, bugs y zonas */
Object.keys(PA.armas).forEach(function(id){var W=N.WEAP[id],q=PA.armas[id];if(!W)return;if(q.dmg)BA.arma[id]=q.dmg;if(q.area)BA.area[id]=q.area;if(q.cd){if(W.cd)W.cd=+(W.cd*q.cd).toFixed(3);else if(W.spd)W.spd=+(W.spd/q.cd).toFixed(3)}});
Object.keys(PA.bichos).forEach(function(t){var E=N.EST[t],q=PA.bichos[t];if(!E)return;E[0]*=q.hp||1;E[1]*=q.vel||1;E[2]*=q.dmg||1});
N.STAGES.forEach(function(S){var q=PA.zonas[S.id];if(!q)return;S.hpK=(S.hpK||1)*(q.hp||1);S.rateK=(S.rateK||1)*(q.ritmo||1)});
/* las que giran no apartaban a nadie: los bugs se quedaban pegados adentro del círculo */
BA.empuja={yoyo:75,disco:75};
function busca(id){var P=N.R&&N.R.P,L=P&&P.w;if(!L)return null;for(var i=0;i<L.length;i++){if(L[i].id===id)return L[i];if(L[i].fb&&L[i].fb.id===id)return L[i].fb}return null}
function curva(T,w){if(!T)return 1;if(typeof T==="number")return T;if(!w)return T[0];if(w.ev)return T[3];var l=w.lv||1;return l<=4?T[0]+(T[1]-T[0])*(l-1)/3:T[1]+(T[2]-T[1])*Math.min(1,(l-4)/4)}
var oFM=N.famMul;N.famMul=function(id,kind){var v=oFM?oFM.apply(this,arguments):1;if(!BA.on)return v;var T=kind===0?BA.arma[id]:BA.area[id];return T?v*curva(T,busca(id)):v};

var oFH=N.fusHit;N.fusHit=function(e,v){var R=N.R,k=BA.on&&R&&BA.empuja[R.cw];if(k&&e&&!e.boss&&!e.mini&&!e.elite){var P=R.P,dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;e.kx+=dx/d*k;e.ky+=dy/d*k}return oFH?oFH.apply(this,arguments):undefined};

/* fuerza de tu build contra un solo blanco (daño por segundo). Base medida por arma en nivel 1, 4, 8 y evolucionada */
var UNO={aerosol:[26,66,117,627],aullido:[9,21,40,674],bajo:[6,16,26,56],chancla:[14,66,184,649],chile:[7,17,32,79],cursor:[11,52,151,313],disco:[6,20,38,76],dron:[10,52,147,467],error:[29,98,250,715],estrella:[12,58,114,272],lazo:[10,30,49,121],llave:[13,46,91,228],maraca:[6,14,24,52],monedas:[7,27,58,117],niebla:[9,22,37,74],nitro:[17,35,64,351],papas:[18,55,105,232],petardo:[21,81,198,552],rayo:[10,22,38,79],sombrero:[10,49,88,222],yoyo:[7,21,42,88],zarpazo:[12,28,54,151]};
var ULT={dmg:1,cd:1};var oPM=N.pasMul;N.pasMul=function(P,o){if(oPM)oPM.apply(this,arguments);var q=PA.heroes[P.id];if(q){if(q.dmg)o.dmg*=q.dmg;if(q.cd)o.cd*=q.cd;if(q.vel)o.spd*=q.vel;if(q.area)o.area*=q.area}ULT.dmg=o.dmg;ULT.cd=o.cd};
BA.fuerza=function(){var P=N.R&&N.R.P,s=0;if(!P)return 0;function una(w){var T=UNO[w.id];if(T)s+=curva(T,w)*N.famMul(w.id,0)*(P.h&&P.h.w===w.id?1.15:1)}P.w.forEach(function(w){una(w);if(w.fb)una(w.fb)});return s*ULT.dmg/Math.max(.35,ULT.cd)};
/* vida de jefes y minijefes según tu build. Medido: con fuerza 284 un jefe pierde ~284 de vida por segundo (y menos de lo
   proporcional cuando vas muy fuerte). La meta es que dure 60 a 120 s: quien va fuerte lo tumba antes, pero no en un suspiro,
   y quien va corto no pelea cinco minutos. La dificultad adaptativa pesa menos aquí: antes el mismo jefe duraba de 11 a 158 s */
function vidaJefe(e,R,f){var lv=1+Math.max(0,Math.min(16,(R.P.lv||1)-10))*.075,b=e.max/((R.rk.boss||1)*lv*7500);return b*21000*Math.pow(cl(f,110,1100)/284,.65)*Math.pow((R.rk.boss||1)/1.45,.3)}
var oBS=BO.spawn;BO.spawn=function(id,mini){var e=oBS.apply(this,arguments),R=N.R;try{var qj=PA.jefes[id];if(e&&!e.dead&&!e.stub&&qj&&R&&!R.mirror&&!(N.SH&&N.SH.allow)){if(qj.dmg)e.dmg*=qj.dmg;if(qj.hp){e.hp=e.max=Math.round(e.max*qj.hp);if(e._jl!=null)e._jl=e.hp}}if(e&&!e.dead&&!e.stub&&BA.on&&R&&R.rk&&!R.inf&&!R.mirror&&!(N.SH&&N.SH.allow)&&!/^(badbuncio|mia|saul|apagador)$/.test(id)){var f=BA.fuerza(),v;e._fz=f;e._t0=R.t;
  if(f>0){v=mini?e.max*cl(Math.pow(f/158,.35),.65,1.5):vidaJefe(e,R,f);if(isFinite(v)&&v>0){e.hp=e.max=Math.round(v);if(e._lhp!=null)e._lhp=e.hp;if(e._jl!=null)e._jl=e.hp}}}}catch(x){warn(x)}return e};
/* si la pelea se alarga, el jefe se va agotando, cada vez más rápido (nunca muere solo: el último golpe es tuyo) */
function agota(R,d){var e=R.boss,q=75;if(!e||e.dead){e=R.mini;q=45}if(!e||e.dead||e._t0==null||e.trans>0)return;var x=R.t-e._t0-q;if(x>0&&e.hp>e.max*.03)e.hp-=e.max*(.004+.0004*Math.min(40,x))*d}

/* dificultad adaptativa: subía de Normal a Difícil en un minuto en cuanto dejabas de recibir golpes y luego te aplastaba.
   Ahora sube más despacio y con tope por minuto, y afloja antes cuando vas mal. Sigue siendo la única dificultad */
var X=N.X,oAT=X&&X.adaptTick;if(oAT)X.adaptTick=function(R,dt){var A=R&&R.ad,a=A?A.lv:0,r=oAT.apply(this,arguments);if(!A||!BA.on||R.coop||A.lv===a)return r;var P=R.P,l=A.lv,h=P.hp/P.max,w=solo(R)?mem().w:0,tope=.85+R.t/60*.17+Math.max(0,w)*.12;
 if(l>a){l=a+(l-a)*(R.t<180?.4:.6)*(w<=-2?.7:1);if(l>tope)l=Math.max(a,tope)}else if(h<.5)l=Math.max(0,l-.05);if(h<.42&&A.br<=0)A.br=7;A.lv=cl(l,0,3);R.rk=X.adaptRk(A.lv);R.risk=Math.min(3,Math.round(A.lv));return r};
/* el hilo también pega: quien se metía entre tú y lo que gira quedaba a salvo y te mordía sin parar */
function hilo(R,d){var P=R.P,L=P.w,i,j,w,W,e,E=R.E,n=E.length;if(P.down)return;for(i=0;i<L.length*2;i++){w=L[i>>1];if(i&1)w=w.fb;if(!w||!(W=N.WEAP[w.id])||W.k!=="orbit"||!w.p0)continue;w._h=(w._h||0)-d;if(w._h>0)continue;w._h=.3;
  var x=w.p0[0]-P.x,y=(w.p0[1]-P.y+12)/.7,rg=(x*x+y*y)*.55,v=W.dmg*(1+.22*(w.lv-1))*(w.ev?1.6:1)*(P.h&&P.h.w===w.id?1.15:1)*N.famMul(w.id,0)*.55,cw=R.cw;R.cw=w.id;
  for(j=0;j<n;j++){e=E[j];if(!e||e.dead||e.under||e.ally>0||e.oh>0)continue;x=e.x-P.x;y=(e.y-e.h*.4-P.y+12)/.7;if(x*x+y*y<rg){e.oh=.35;G.hitE(e,v,0,0,W.col)}}R.cw=cw}}

/* ================= 2 y 3 · LA HORDA ================= */
/* conductas que caminan hacia ti: a estas se les puede dar un papel */
var CAM={chase:1,rata:1,swarm:1,tank:1,masa:1,split:1,charger:1,grabber:1,sapper:1,shielder:1,shooter:1,puller:1,bomber:1};
/* conductas con ataque avisado que se dispara con su reloj (tt) */
var TUR={shooter:1,charger:1,dasher:1,slasher:1,swoop:1,roller:1,puller:1,teleport:1};
/* carácter de la noche: cambia qué papel sale más; nunca se repite el de la partida anterior */
var TEMP=[{id:"cazadores",p:[.55,.3,.15]},{id:"tenaza",p:[.2,.65,.15]},{id:"arrieros",p:[.2,.25,.55]},{id:"parejos",p:[.34,.33,.33]}];
var H=null,NS=12,SEC=new Float32Array(NS),FIL=[0,0];
function horda(R){if(H&&H.R===R)return H;var a=mem(),k=Math.floor(Math.random()*TEMP.length);if(k===a.tp)k=(k+1)%TEMP.length;a.tp=k;
 return H={R:R,t:0,tp:k,sal:-1,salT:0,tk:0,act:0,sh:null,shT:0,ap:0,rin:0,vuelta:0,la:null,lej:0,peg:0,lz:0,ob:0,maxA:0}}
/* cuántos avisos caben a la vez: 2 al principio, hasta 6 cuando vas sobrado; con jefe en pantalla, menos */
function cupo(R){var n=2+Math.round(1.35*nivel());if(R.t<90)n=2;if(R.boss&&!R.boss.dead||R.mini&&!R.mini.dead)n=Math.max(1,n-2);if(R.ev&&(R.ev.k==="apagon"||R.ev.k==="meteoros"||R.ev.k==="tormenta"||R.ev.k==="sismo"))n=Math.max(1,n-1);return Math.min(6,n)}
function turnos(R,h){var P=R.P,E=R.E,i,e,n=0,cam=R.cam,x0=cam.x-6,x1=cam.x+N.LW+6,y0=cam.y-6,y1=cam.y+N.LH+14;
 for(i=0;i<E.length;i++){e=E[i];if(e.dead||e.boss||e.mini)continue;if(e.st==="tele"&&TUR[e.beh]||e.dash>0||e.roll>0||e.snp&&e.snp.aim>0||e.lpv&&e.lpv.st)n++}
 for(i=0;i<R.Z.length&&i<40;i++){e=R.Z[i];if(e.tele&&e.k==="circle"&&Math.abs(e.x-P.x)<90&&Math.abs(e.y-P.y)<90)n+=.5}
 var c=cupo(R);h.act=n;if(n>h.maxA)h.maxA=n;
 for(i=0;i<E.length;i++){e=E[i];if(e.dead||e.boss||e.mini||e.elite||e.stun>0||e.ally>0)continue;
  if(TUR[e.beh]){if(e.st==="tele"||e.dash>0||e.roll>0||e.tt>.1)continue;
   if(e.x<x0||e.x>x1||e.y<y0||e.y>y1){if(e.beh==="shooter"||e.beh==="roller")e.tt=.3+Math.random()*.3;continue}
   if(n>=c)e.tt=.18+Math.random()*.4;else n++}
  else if(e.snp&&e.snp.cd<.1&&!(e.snp.aim>0)){if(n>=c)e.snp.cd=.25+Math.random()*.4;else n++}
  else if(e.lpv&&e.lpv.cd<.1&&!e.lpv.st){if(n>=c)e.lpv.cd=.25+Math.random()*.4;else n++}}}
/* primeros tres minutos: nadie te quita un tercio de la vida de un solo golpe mientras apenas estás aprendiendo */
function suave(R){var E=R.E,i,e,c=9+R.t/20;for(i=E.length-1;i>=0;i--){e=E[i];if(e._sv)break;e._sv=1;if(!e.dead&&!e.boss&&!e.mini&&!e.elite&&e.dmg>c)e.dmg=c}}
/* reparte papeles y corrimientos 5 veces por segundo; por cuadro solo se suma un vector */
function reparte(R,h){var P=R.P,E=R.E,i,e,dx,dy,d,b,s,k,lv=nivel(),pm=R.pm||{},T=TEMP[h.tp].p,m=R.map,cor=pm.mv>.45&&Math.hypot(pm.vx,pm.vy)>14,hd=cor?Math.atan2(pm.vy,pm.vx):0;
 for(k=0;k<NS;k++)SEC[k]=0;var sx=0,sy=0,sn=0,tot=0;
 for(i=0;i<E.length;i++){e=E[i];if(e.dead||e.under||e.ally>0)continue;dx=e.x-P.x;dy=e.y-P.y;d=dx*dx+dy*dy;if(d>230*230){e._bk=0;continue}
  d=Math.sqrt(d);b=Math.atan2(dy,dx);if(b<0)b+=TAU;e._bb=b;e._bd=d;s=Math.floor(b/TAU*NS)%NS;e._bs=s;if(d<150){SEC[s]+=d<80?1.4:1;tot++}if(e.beh==="shooter"&&d<220){sx+=dx;sy+=dy;sn++}}
 h.sh=sn>1?Math.atan2(sy,sx):null;
 /* la salida: el rumbo libre con menos bugs. Se queda unos segundos para que dé tiempo de usarla */
 h.salT-=.2;if(h.salT<=0||h.sal<0||tapado(m,P,h.sal)){var best=-1,bv=1e9;for(k=0;k<NS;k++){if(tapado(m,P,k))continue;var v=SEC[k]*2+SEC[(k+1)%NS]+SEC[(k+NS-1)%NS]+(cor?Math.abs(dif((k+.5)/NS*TAU,hd))*.7:0)+(k===h.sal?-1.5:0);if(v<bv){bv=v;best=k}}h.sal=best;h.salT=4+Math.random()*2}
 var prob=R.t<50?0:cl((R.t-50)/110,0,1)*(.2+.15*lv),lim=Math.max(2,tot/NS*1.7),anch=lv>2.2?0:1;
 for(i=0;i<E.length;i++){e=E[i];if(e.dead||!(e._bd<230)||e.boss||e.mini||e.elite||e.sq||e._tgG||!CAM[e.beh]||e.form||e.hunter){e._bk=0;continue}
  d=e._bd;if(d<30){e._bk=0;continue}
  if((i+h.tk)%3===0||e._bl==null)e._bl=N.MAP.clear(e.x,e.y,P.x,P.y)?1:0;if(!e._bl){e._bk=0;continue}
  if(e._pp==null||e._pt<R.t){e._pt=R.t+3+Math.random()*3;if(Math.random()<prob){var q=Math.random();e._pp=q<T[0]?1:q<T[0]+T[1]?2:3}else e._pp=0}
  var goal=null,f=0,df;b=e._bb;s=e._bs;
  if(d>44){if(e._pp===1&&cor)goal=hd;else if(e._pp===2)goal=(cor?hd:b)+(e.side||1)*1.75;else if(e._pp===3)goal=h.sh!=null?h.sh+Math.PI:cor?hd+Math.PI:null}
  if(e.beh==="shooter")goal=null;
  if(goal!=null){df=dif(goal,b);if(Math.abs(df)>.4)f=cl(df*.8,-.95,.95)}
  /* que no se encimen: si tu rumbo ya va lleno, te corres al de junto */
  if(!f&&d>42&&SEC[s]>lim){var iz=SEC[(s+NS-1)%NS],de=SEC[(s+1)%NS];if(Math.min(iz,de)<SEC[s]-1)f=iz<de?-.6:iz>de?.6:(i%2?.6:-.6)}
  /* la salida se respeta: quien iba a taparla se hace a un lado */
  if(h.sal>=0&&d<135&&tot>7&&lv<2.7){df=dif(b,(h.sal+.5)/NS*TAU);if(Math.abs(df)<(anch?.62:.36))f=df>=0?.85:-.85}
  e._bf=f;e._bk=f?1:0}}
function tapado(m,P,k){if(!m)return false;var a=(k+.5)/NS*TAU,c=Math.cos(a),s=Math.sin(a);if(m.box(P.x+c*34,P.y+s*34,5,3,P.fly)||m.box(P.x+c*70,P.y+s*70,5,3,P.fly))return true;var A=N.R.arena;if(A&&!A.end){var x=(P.x+c*60-A.x)/A.r,y=(P.y+s*60-A.y)/A.ry;if(x*x+y*y>1)return true}return false}
var oST=AI.steer;AI.steer=function(e,dt,ux,uy,d){var r=oST.apply(this,arguments);if(!e._bk||!BA.on||d<34||e.sq||e.snp&&e.snp.aim>0||e.lpv&&e.lpv.st||e.st==="tele")return r;
 if(r){ux=r[0];uy=r[1];if(!ux&&!uy)return r}var f=e._bf*(d<60?(d-34)/26:1),w=1-Math.abs(f)*.5,x=ux*w+uy*f,y=uy*w-ux*f,l=Math.sqrt(x*x+y*y)||1;FIL[0]=x/l;FIL[1]=y/l;return FIL};

/* ================= 4 · JEFES QUE TE LEEN ================= */
/* de qué va cada ataque. acerca: llega a ti · carril: cruza de lado a lado · zona: marca el piso donde estás · denso: muchas balas
   barre: rayo que gira · onda: sale del jefe · cierra: te encierra o te quita espacio · gente: llama esbirros · respiro: poca presión */
var CLS={salto:"acerca",embestida:"acerca",rodar:"acerca",jalon:"acerca",teleport:"acerca",llave:"acerca",jSumidero:"acerca",jTope:"acerca",jPlancha:"acerca",jSumerge:"acerca",jVals:"acerca",jSinFrenos:"carril",pEmbiste:"acerca",pToro:"acerca",pBrinco:"acerca",arrancon:"acerca",derrape:"acerca",jalar:"acerca",
 vias:"carril",jAplanadora:"carril",jMetro:"carril",jOla:"carril",jTiro:"carril",jPenal:"carril",granpremio:"carril",ola:"carril",s_calesa:"carril",
 lluvia:"zona",zonas:"zona",tiles:"zona",prensa:"zona",jHoyos:"zona",jColacion:"zona",jEstatica:"zona",jCorrupto:"zona",jSendero:"zona",jPrensa:"zona",jComal:"zona",jTortillazo:"zona",jGlifos:"zona",jProbetas:"zona",jVAR:"zona",tarjeta:"zona",grietas:"zona",panuchos:"zona",piedrota:"zona",corazones:"zona",garabatos:"zona",tanques:"zona",
 espiral:"denso",abanico:"denso",anillos:"denso",rebote:"denso",dirigidos:"denso",burbujas:"denso",jBoletos:"denso",jSillas:"denso",jSilbato:"denso",cempasuchil:"denso",emotes:"denso",raid:"denso",habaneritos:"denso",rehilete:"denso",turbinas:"denso",
 laser:"barre",radar:"barre",jBarrido:"barre",jEnlace:"barre",kukulcan:"barre",ondas:"onda",pisoton:"onda",jSobrecarga:"onda",jVuelta:"onda",jarana:"onda",bomba:"onda",
 muro:"cierra",cuarentena:"cierra",jPapel:"cierra",jFuera:"cierra",jEscaneo:"cierra",jCables:"cierra",jBanda:"cierra",cartas:"cierra",ventanas:"cierra",jPopups:"cierra",jLirios:"cierra",apagon:"cierra",ban:"cierra",
 invoca:"gente",jConos:"gente",jDulcitos:"gente",jArchivos:"gente",jCanastillas:"gente",jCalaquitas:"gente",jRuditos:"gente",jKilos:"gente",jCharales:"gente",jAbanderados:"gente",jSerpentines:"gente",jEnfermeros:"gente",jFoquitos:"gente",jEcos:"gente",jSatelites:"gente",jSuelta:"gente",jVelas:"gente",aluxes:"gente",iguanas:"gente",potras:"gente",tecnicos:"gente",marquesiteros:"gente",
 jDescarga:"respiro",jRegenera:"respiro",siestita:"respiro",mimir:"respiro",nop:"respiro",s_hamaca:"respiro"};
var FIT={lejos:{acerca:2.6,carril:1.8,barre:1.5,denso:.8,onda:.45,gente:.7,respiro:.5,cierra:.8},
 circulos:{barre:2.1,carril:2.1,acerca:1.5,cierra:1.4,denso:1,zona:.6,onda:.8,gente:.7},
 rincon:{zona:2.1,barre:1.2,denso:.9,acerca:.7,carril:.5,cierra:.2,onda:.5,gente:.6},
 pegado:{onda:2.4,barre:1.6,zona:1.3,denso:1.1,acerca:.5,carril:.7,gente:.7},
 quieto:{zona:2.4,carril:1.8,acerca:1.3,denso:1,gente:.6}};
BA.CLS=CLS;
function nom(s){var n=typeof s==="string"?s:s?(s.a||s.n):"";return String(n||"")}
function raiz(n){var i=n.indexOf("~");return i<0?n:n.slice(0,i)}
/* cómo vas en esta pelea: se mide 5 veces por segundo contra el jefe en pantalla */
function lee(R,h){var P=R.P,e=R.boss&&!R.boss.dead?R.boss:R.mini&&!R.mini.dead?R.mini:null;if(!e){h.la=null;h.vuelta=h.lej=h.peg=h.rin=h.qt=0;return}
 var dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),k=.06;if(h.la!=null){var g=dif(a,h.la);h.vuelta+=((Math.abs(g)<.6?g/.2:0)-h.vuelta)*k}h.la=a;
 h.lej+=((d>150?1:0)-h.lej)*k;h.peg+=((d<(e.r||24)+34?1:0)-h.peg)*k;h.qt=(h.qt||0)+((P.moving?0:1)-(h.qt||0))*k;
 var n=0;for(var i=0;i<NS;i+=2)if(tapado(R.map,P,i))n++;h.rin+=((n>=3?1:0)-h.rin)*.12}
function situ(h){if(BA.fz)return BA.fz;if(!h)return"";if(h.rin>.55)return"rincon";if(h.qt>.6)return"quieto";if(h.lej>.55)return"lejos";if(Math.abs(h.vuelta)>.45)return"circulos";if(h.peg>.5)return"pegado";return""}
var oUS=AI.used;AI.used=function(e,spec){if(e){var L=e._ult||(e._ult=[]);L.push(raiz(nom(spec)));if(L.length>3)L.shift()}return oUS.apply(this,arguments)};
var oCH=AI.choose;AI.choose=function(e,list){try{if(!BA.on||!e||!list||list.length<2)return oCH.apply(this,arguments);var R=N.R,pm=R.pm,S=e._pe,L=e._ult||[],u=L[L.length-1],x,i;
  /* minijefes: su ciclo se aprende, así que se respeta; solo se brinca el ataque repetido */
  if(S&&e.mini&&S.F&&S.F.ciclo){x=oCH.apply(this,arguments);for(i=0;i<2&&raiz(nom(x))===u;i++)x=oCH.apply(this,arguments);return x}
  if(!pm)return oCH.apply(this,arguments);
  var h=H&&H.R===R?H:null,si=situ(h),F=FIT[si],K=cl((R.rk&&R.rk.ai)||1,.5,1.25),hp=R.P.hp/R.P.max,W=[],tot=0,v,n,c,p,uc=CLS[u],oth=0;
  for(i=0;i<list.length;i++)if(raiz(nom(list[i]))!==u)oth++;
  for(i=0;i<list.length;i++){n=nom(list[i]);x=raiz(n);v=1;if(oth&&x===u)v=0;else{c=CLS[x];if(L.length>1&&list.length>3&&x===L[L.length-2])v*=.45;if(c&&c===uc)v*=.6;
    if(F&&c&&F[c])v*=F[c]>1?1+(F[c]-1)*(1+.7*K):F[c];
    /* lo que te cuesta sale más si vas bien y menos si andas tocado: aprieta, no remata */
    p=pm.pat[(e.bid||"x")+":"+n]||null;var hit=((p?p.h:0)+1+pega(x))/((p?p.u:0)+2.5);v*=hp>.45?1+hit*1.5*K:Math.max(.45,1.35-hit);
    if(c==="gente"&&R.E.length>26)v*=.4;if(c==="respiro"&&hp>.7)v*=.8}
   W.push(v);tot+=v}
  if(!(tot>0))return oCH.apply(this,arguments);v=Math.random()*tot;for(i=0;i<W.length;i++){v-=W[i];if(v<=0&&W[i]>0)break}i=Math.min(i,list.length-1);if(!(W[i]>0))for(i=0;i<W.length&&!(W[i]>0);)i++;e.prevP=e.lastP;e.lastP=i;return list[i]}catch(x2){warn(x2);return oCH.apply(this,arguments)}};

/* ================= 5 · MEMORIA ENTRE PARTIDAS ================= */
/* apr: n partidas · w racha (+ganadas, −perdidas) · m minuto en que sueles caer · d distancia a la que peleas · tp último carácter
   t0 muertes seguidas antes del minuto 3 · e qué bugs te pegan · a qué ataques de jefe te pegan [usos, aciertos] */
function mem(){var s=N.S;if(!s.apr||typeof s.apr!=="object"||s.apr.v!==1)s.apr={v:1,n:0,w:0,m:0,d:80,tp:-1,t0:0,e:{},a:{}};return s.apr}
BA.mem=mem;
function solo(R){return R&&!R.coop&&!R.shared&&!R.mirror&&!R.daily&&!R.tut}
/* qué tanto te ha pegado antes este ataque (0 a .8), solo si jugaste contra él */
function pega(x){var R=N.R;if(!solo(R)||mem().w<0)return 0;var q=mem().a[x];return q&&q[0]>=2?Math.min(.8,q[1]/q[0]):0}
function poda(o,max,val){var K=Object.keys(o);if(K.length<=max)return;K.sort(function(a,b){return val(o[b])-val(o[a])});for(var i=max;i<K.length;i++)delete o[K[i]]}
function aprende(R){var a=mem(),k,p,q,s=0,win=!!(R.won||R.wonOnce);a.n++;a.w=win?Math.min(5,Math.max(1,a.w+1)):Math.max(-5,Math.min(-1,a.w-1));
 if(!win){var mi=R.t/60;a.m=a.m?+(a.m*.6+mi*.4).toFixed(1):+mi.toFixed(1);a.t0=R.t<185?Math.min(4,a.t0+1):0}else a.t0=0;
 if(R.pm)a.d=Math.round(a.d*.6+R.pm.dist*.4);
 for(k in a.e){a.e[k]=+(a.e[k]*.6).toFixed(2);if(a.e[k]<.03)delete a.e[k]}
 if(H&&H.R===R&&H.go){for(k in H.go)s+=H.go[k];if(s>3)for(k in H.go)a.e[k]=+((a.e[k]||0)+H.go[k]/s*.4).toFixed(2)}poda(a.e,8,function(v){return v});
 if(R.pm)for(k in R.pm.pat){p=R.pm.pat[k];k=raiz(k.split(":")[1]||"");if(!CLS[k])continue;q=a.a[k]||(a.a[k]=[0,0]);q[0]=+(q[0]*.7+p.u).toFixed(1);q[1]=+(q[1]*.7+p.h).toFixed(1)}poda(a.a,14,function(v){return v[0]})}
BA.aprende=aprende;
var oHU=AI.hurt;AI.hurt=function(src){try{var R=N.R;if(H&&H.R===R&&src&&src.t&&!src.boss&&!src.mini){var g=H.go||(H.go={});g[src.t]=(g[src.t]||0)+1}}catch(x){}return oHU.apply(this,arguments)};
/* la partida que sigue arranca pareja: si te tumbaron temprano, más suave; si vienes ganando, un poco más viva */
var oSR=N.startRun;N.startRun=function(o){var r=oSR.apply(this,arguments),R=N.R;try{H=null;var qh=R&&PA.heroes[R.P.id];if(qh&&qh.hp){R.P.max=Math.max(20,Math.round(R.P.max*qh.hp));R.P.hp=R.P.max}if(R&&BA.on){horda(R);if(solo(R)&&R.ad){var a=mem(),z=a.t0>0?-.16*a.t0:a.w<=-3?-.12:a.w>=2?.07*Math.min(4,a.w):0;if(z){R.ad.lv=cl(R.ad.lv+z,0,1.6);R.rk=N.X.adaptRk(R.ad.lv);R.risk=Math.min(3,Math.round(R.ad.lv))}
   var B=R.S&&R.S.base?R.S.base.concat(R.S.ex||[]):[];H.gu=B.length?B[Math.floor(Math.random()*B.length)]:null}}}catch(x){warn(x)}return r};
/* de los bugs que tocan: cada noche uno sale un poco más, y el que te trae frito sale menos si vienes perdiendo (más si vienes ganando) */
var oPT=AI.pickType;AI.pickType=function(list){var t=oPT.apply(this,arguments),R=N.R;if(!BA.on||!H||H.R!==R||R.mirror)return t;try{if(!t&&H.gu&&list.indexOf(H.gu)>=0&&H.gu!=="traga"&&H.gu!=="pinatin"&&Math.random()<.13)t=H.gu;if(!solo(R))return t;var a=mem(),k,b=null,bv=.22;for(k in a.e)if(a.e[k]>bv&&list.indexOf(k)>=0){bv=a.e[k];b=k}
  if(b){if(a.w<0&&t===b&&Math.random()<.5)return list[0]===b&&list[1]?list[1]:list[0];if(a.w>1&&!t&&Math.random()<.08)return b}}catch(x){warn(x)}return t};

/* ================= RELOJ ================= */
var oU=N.update;N.update=function(dt){var R=N.R,t0=R?R.t:0,r=oU.apply(this,arguments);R=N.R;if(!R||!BA.on||!R.P||N.scr!=="game"||R.paused||R.choosing)return r;var d=R.t-t0;if(!(d>0)||d>.2)return r;
 try{var h=horda(R);if((R.won||R.over)&&!h.ap){h.ap=1;if(solo(R)&&R.t>20)aprende(R)}if(R.won||R.over)return r;
  if(R.t<180&&!R.mirror)suave(R);turnos(R,h);hilo(R,d);if(!R.mirror)agota(R,d);h.t+=d;if(h.t>=.2){h.t=0;h.tk++;lee(R,h);if(!R.mirror&&!(R.boss&&!R.boss.dead))reparte(R,h);else if(h.lz!==1){h.lz=1;for(var i=0;i<R.E.length;i++)R.E[i]._bk=0}if(!R.boss)h.lz=0}}catch(x){warn(x)}
 return r};
BA.estado=function(){return H&&{tp:TEMP[H.tp].id,sal:H.sal,act:H.act,max:H.maxA,cupo:N.R?cupo(N.R):0,situ:situ(H),gu:H.gu,err:BA.err}};
})(N);
