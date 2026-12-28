/* NEONIA · Códice, pactos, reto diario, modo infinito, aspectos y accesibilidad (datos y lógica; las pantallas viven en g_ui2.js) */
(function(N){"use strict";
var X={};N.X=X;
function S(){var s=N.S;if(!s.cx)s.cx={b:{},w:{}};s.cx.b=s.cx.b||{};s.cx.w=s.cx.w||{};s.skin=s.skin||{};s.skins=s.skins||{};s.dlog=s.dlog||{};s.inf=s.inf||{};s.hw=s.hw||{};var st=s.st;st.hr=st.hr||{};if(!Array.isArray(st.wr))st.wr=[0,0,0,0];return s}
X.S=S;
function pad(n){return(n<10?"0":"")+n}

/* ---------------- logros nuevos ---------------- */
[["codice25","Coleccionista","Descubre 25 entradas del Códice.",150],["codice_all","Enciclopedia bug","Descubre todos los bugs normales del Códice.",500],
 ["pacto1","Trato hecho","Gana una zona con al menos un pacto.",150],["pacto3","Contrato maldito","Gana una zona con 3 pactos o más.",300],["pacto6","Sin letra chiquita","Gana una zona con 6 pactos o más.",800],
 ["diario","Rutina","Termina un reto diario.",100],["diario_win","Reto superado","Gana un reto diario.",250],["diario7","Constancia","Juega el reto diario 7 días distintos.",400],
 ["inf5","Sin fin","Aguanta 5 minutos en modo infinito.",300],["apagador","Prendiste la luz","Derrota a El Apagador en modo infinito.",1000],
 ["skin1","Cambio de look","Consigue tu primer aspecto.",50],["dorado","Edición dorada","Gana en Pesadilla o más para dorar a un héroe.",200]].forEach(function(a){N.ACH.push(a)});

/* ---------------- Códice ---------------- */
var EN_N={bitito:["Bitito","El bug más común: va directo hacia ti."],veloz:["Veloz","Rápido y frágil. Llega antes que todos."],zumbi:["Zumbi","Vuela en enjambre y rodea."],tanque:["Tanque","Lento y pesado; aguanta muchísimo."],
 escupin:["Escupín","Se queda lejos y dispara."],embestidor:["Embestidor","Se prepara, apunta y embiste en línea recta."],bomba:["Bombita","Corre hacia ti y explota."],gelatin:["Gelatín","Al morir se divide en dos."],
 mini:["Minibit","Pequeño, rápido y siempre en montón."],fantasmin:["Fantasmín","Se teletransporta cerca de ti."],curita:["Curita","Cura a los bugs que tiene alrededor. Mátalo primero."],nido:["Nido","Suelta bugs sin parar mientras viva."],
 antenita:["Antenita","Les pone escudo a sus amigos."],topo:["Topo","Viaja bajo tierra y sale justo debajo de ti."],pulpo:["Pulpo","Lanza tajos con sus tentáculos."],pinatin:["Piñatín","Huye de ti; si lo rompes, suelta chips."],
 iman:["Imán","Se roba tus gemas de experiencia."],cono:["Cono","Rebota por todo el mapa."],rata:["Rata de coladera","Rápida y escurridiza."],letrero:["Letrero","Te espera escondido y salta de sorpresa."],
 globo:["Globo","Flota hacia ti y revienta en ráfaga."],carta:["Carta","Dispara cartas filosas."],jarrito:["Jarrito","Escupe chorros de refresco."],paloma:["Paloma","Baja en picada."],
 tinacoE:["Tinaco","Rueda sin frenos."],sabana:["Sábana","Te atrapa y te frena."],torniquete:["Torniquete","Gira y golpea todo a su alrededor."],boleto:["Boleto","Se lanza en carrera recta."],
 vagon:["Vagón","Patrulla por las vías."],cursor:["Cursor","Te jala hacia él."],popup:["Pop-up","Aparece para estorbarte el paso."],spam:["Spam","Se copia a sí mismo."],
 disco:["Disco","Torreta que dispara en círculo."],traga:["Tragabits","Se come a otros bugs y crece."],algodon:["Algodón","Se deshace en nubecitas."],patito:["Patito de feria","Dispara en fila, como en el tiro al blanco."],
 calaverita:["Calaverita","Persigue sin miedo a nada."],vela:["Vela","Lanza flamitas."],luchadorcito:["Luchadorcito","Se lanza como desde la tercera cuerda."],tortilla:["Tortilla","Rebota calientita."],
 masa:["Masa","Se pega a otros y crece."],ajolotito:["Ajolotito","Nada en grupo."],mosco:["Mosco","Zumba en enjambre."],balon:["Balón","Rebota por la cancha."],
 porrista:["Porrista","Anima y cura a los bugs."],glifo:["Glifo","Aparece y desaparece."],jaguarcito:["Jaguarcito","Acecha escondido y salta."],nanobot:["Nanobot","Se replica."],
 probeta:["Probeta","Explota en químicos."],chispa:["Chispa","Cae en picada, electrizante."],foco:["Foco","Flota y truena."],fragmento:["Fragmento","Suelta pedazos de código."]};
var SECRET_B={badbuncio:1,mia:1,apagador:1};
function where(id){for(var i=0;i<N.STAGES.length;i++){var s=N.STAGES[i];if(s.secret)continue;if((s.base||[]).indexOf(id)>=0||(s.ex||[]).indexOf(id)>=0)return s.n}return"Sale de otros bugs"}
function whereB(id){for(var i=0;i<N.STAGES.length;i++){var s=N.STAGES[i];if(s.boss===id)return s.n+" · jefe";if(s.mini===id)return s.n+" · minijefe"}return id==="apagador"?"Modo infinito":"Secreto"}
N.CODEX={
 see:function(k,id){var s=S();if(k==="bug"){if(id)s.cx.b[id]=(s.cx.b[id]||0)+1}else if(k==="arma"){s.cx.w[id]=1}},
 bugs:function(){var s=S();return Object.keys(N.EST).map(function(id){var nm=EN_N[id]||[id,""];return{id:id,n:nm[0],d:nm[1],k:s.cx.b[id]||0,w:where(id)}})},
 bosses:function(){var s=S(),D=N.BOSS.D;return Object.keys(D).map(function(id){var d=D[id];return{id:id,n:d.n,mini:!!d.mini,sec:!!SECRET_B[id],k:s.cx.b[id]||0,w:whereB(id),line:(d.line||[])[0]||""}})},
 weapons:function(){var s=S();return Object.keys(N.WEAP).map(function(id){var W=N.WEAP[id],E=N.EVO[id];return{id:id,n:W.n,d:W.d,seen:!!s.cx.w[id],ev:E?{n:E.n,p:N.PASS[E.p]?N.PASS[E.p].n:E.p,got:!!(N.S.evo&&N.S.evo[id])}:null}})},
 count:function(){var a=0,t=0;N.CODEX.bugs().forEach(function(b){t++;if(b.k)a++});N.CODEX.bosses().forEach(function(b){t++;if(b.k)a++});N.CODEX.weapons().forEach(function(w){t++;if(w.seen)a++;if(w.ev){t++;if(w.ev.got)a++}});return{a:a,t:t}},
 check:function(){var c=N.CODEX.count();if(c.a>=25)N.unlock("codice25");if(N.CODEX.bugs().every(function(b){return b.k>0}))N.unlock("codice_all")},
 name:function(id){return(EN_N[id]||[id])[0]}};

/* sombra de El Apagador: silueta oscura con orilla roja y ojos encendidos */
var SH={};X.shadowF=function(src,key){if(SH[key])return SH[key];var w=src.width,h=src.height,c=document.createElement("canvas");c.width=w+2;c.height=h+2;var g=c.getContext("2d");g.drawImage(src,1,1);var im=g.getImageData(0,0,w+2,h+2),d=im.data,o=new Uint8ClampedArray(d.length);
 for(var y=0;y<h+2;y++)for(var x=0;x<w+2;x++){var i=(y*(w+2)+x)*4;if(d[i+3]>20){var lum=(d[i]*.3+d[i+1]*.59+d[i+2]*.11);if(lum>205){o[i]=255;o[i+1]=61;o[i+2]=77;o[i+3]=255}else{o[i]=14+lum*.05;o[i+1]=6;o[i+2]=26+lum*.08;o[i+3]=245}}
  else{var nb=0;for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w+2||yy>=h+2)continue;if(d[(yy*(w+2)+xx)*4+3]>20)nb=1}if(nb){o[i]=200;o[i+1]=20;o[i+2]=60;o[i+3]=200}}}
 im.data.set(o);g.putImageData(im,0,0);return SH[key]=c};

/* ---------------- Pactos ---------------- */
N.PACTS=[
 {id:"cristal",n:"Cristal",ic:"💎",d:"Empiezas con la mitad de vida máxima.",b:.25},
 {id:"sed",n:"Sin curas",ic:"🥀",d:"No caen corazones y no regeneras vida.",b:.25},
 {id:"horda",n:"Horda",ic:"🐜",d:"Salen 40% más bugs.",b:.25},
 {id:"prisa",n:"Prisa",ic:"💨",d:"Los bugs son 20% más rápidos.",b:.2},
 {id:"elite",n:"Realeza",ic:"👑",d:"Aparecen el doble de élites.",b:.2},
 {id:"mudo",n:"Sin especial",ic:"🔇",d:"No puedes usar tu especial.",b:.3},
 {id:"noche",n:"Noche eterna",ic:"🌑",d:"Toda la partida solo ves cerca de ti.",b:.3},
 {id:"fiel",n:"Una sola arma",ic:"🗡️",d:"Nunca te ofrecen armas nuevas.",b:.35},
 {id:"jefazo",n:"Jefes furiosos",ic:"😡",d:"Jefes y minijefes con 50% más vida y más rápidos.",b:.25}];
X.pact=function(id){for(var i=0;i<N.PACTS.length;i++)if(N.PACTS[i].id===id)return N.PACTS[i];return null};
X.pactList=function(a){var out=[];(Array.isArray(a)?a:String(a||"").split(",")).forEach(function(id){if(X.pact(id)&&out.indexOf(id)<0)out.push(id)});return out};
X.pactBonus=function(a){var b=0;X.pactList(a).forEach(function(id){b+=X.pact(id).b});return b};
X.pactsOpen=function(){return(N.S.st.wins||0)>=1||Object.keys(N.S.beat||{}).length>0};

/* ---------------- Reto diario ---------------- */
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
X.today=function(d){d=d||new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
X.daily=function(key){key=key||X.today();var r=rng(hash("neonia2·"+key)),H=N.HEROES.filter(function(h){return h.price!==-2}).map(function(h){return h.id}),SS=[];N.STAGES.forEach(function(s,i){if(!s.secret)SS.push(i)});
 var hero=H[Math.floor(r()*H.length)],stage=SS[Math.floor(r()*SS.length)],w2=(N.STAGES[stage].w||1)===2,pk=N.PACTS.map(function(p){return p.id});for(var i=pk.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=pk[i];pk[i]=pk[j];pk[j]=t}
 return{key:key,hero:hero,stage:stage,risk:4,pacts:pk.slice(0,2)}};
X.dailyScore=function(R,win){return Math.round(R.kills+Math.floor(R.t)*2+R.P.lv*20+(R.elites||0)*80+(win?2500:0)+(R.inf?Math.floor(R.inf.t)*4+R.inf.ak*800:0))};
X.streak=function(){var s=S(),n=0,d=new Date();for(var i=0;i<400;i++){if(s.dlog[X.today(d)]!=null)n++;else if(i>0)break;d.setDate(d.getDate()-1)}return n};
X.lastDays=function(n){var s=S(),out=[],d=new Date();for(var i=0;i<n;i++){var k=X.today(d);out.push({k:k,v:s.dlog[k]});d.setDate(d.getDate()-1)}return out};

/* ---------------- Modo infinito: El Apagador ---------------- */
N.BOSS.D.apagador={n:"El Apagador",art:"apagon",mv:"keep",keep:110,spd:44,hp:1.6,th:[.66,.33],line:["Te quedaste demasiado tiempo.","Aquí ya no hay luz para nadie.","Cierra los ojos. Ya casi."],
 ph:[[{a:"dirigidos",s:"chispa",c:"#ff3d4d",n:7},"apagon",{a:"embestida",n:3}],[{a:"tiles",s:40},"apagon",{a:"laser",n:3},{a:"espiral",s:"data",arms:4,c:"#ff3d4d"}],[{a:"muro"},"apagon",{a:"lluvia",kind:"rayo",n:14},{a:"dirigidos",n:9,c:"#ff3d4d"},{a:"embestida",n:4}]]};
X.MINIS=function(){var D=N.BOSS.D;return Object.keys(D).filter(function(k){return D[k].mini&&!SECRET_B[k]&&k!=="eco"})};

/* ---------------- Aspectos ---------------- */
N.SKINS=[{n:"Original",c:0},{n:"Neón",c:250,f:"hue",h:150},{n:"Retro",c:250,f:"hue",h:-100},{n:"Sombra",c:400,f:"shadow"},{n:"Dorado",c:0,f:"gold",req:2}];
X.skinOwned=function(id,k){var s=S(),K=N.SKINS[k];if(!K)return false;if(!k)return true;if(K.req!=null)return(s.hw[id]!=null&&s.hw[id]>=K.req);return!!s.skins[id+":"+k]};
function hsv2rgb(h,s,v){var c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c,r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return[(r+m)*255,(g+m)*255,(b+m)*255]}
X.skinF=function(src,k){var K=N.SKINS[k];if(!K||!K.f)return src;var c=document.createElement("canvas");c.width=src.width;c.height=src.height;var g=c.getContext("2d");g.drawImage(src,0,0);var im=g.getImageData(0,0,c.width,c.height),d=im.data;
 for(var i=0;i<d.length;i+=4){if(d[i+3]<10)continue;var r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),v=mx,s=mx?(mx-mn)/mx:0,h=0;
  if(mx!==mn){if(mx===r)h=((gg-b)/(mx-mn))%6;else if(mx===gg)h=(b-r)/(mx-mn)+2;else h=(r-gg)/(mx-mn)+4;h*=60;if(h<0)h+=360}
  var skin=h>=8&&h<=46&&s>=.12&&s<=.6&&v>=.55;if(skin||v<.16)continue;
  if(K.f==="hue"){if(s<.12)continue;h=(h+K.h+720)%360}
  else if(K.f==="shadow"){if(s<.08&&v>.85)continue;h=262+s*16;s=Math.min(1,s*.3+.22);v=v*.68}
  else if(K.f==="gold"){if(s<.08&&v>.85)continue;h=38+v*14;s=Math.min(1,.5+s*.45);v=Math.min(1,v*1.06+.04)}
  var o=hsv2rgb(h,s,v);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}
 g.putImageData(im,0,0);return c};


/* ---------------- Dificultad adaptativa con IA ---------------- */
var NUM=["ai","xpK","hp","dmg","rate","spd","mod","el","boss","heal","camp","chips"];
X.adaptRk=function(lv){var ex=Math.max(0,Math.min(1,lv-3)),a=Math.max(0,Math.min(3,lv)),i=Math.min(2,Math.floor(a)),f=a-i,A=N.DIFF[i],B=N.DIFF[i+1],r=N.DIFF[Math.min(3,Math.round(a))],o={id:"adapt",adapt:1,n:"IA · "+r.n,ch:r.ch,col:"#2cf5ff"};NUM.forEach(function(k){o[k]=(A[k]+(B[k]-A[k])*f)*(ex&&/^(hp|dmg|rate|boss)$/.test(k)?1+ex*.35:1)});o.el=Math.round(o.el);return o};
X.adaptInit=function(R){var s=N.S,st=s.adLv!=null?s.adLv:.6;R.ad={lv:Math.max(.2,st-.25),t:0,ev:0,dw:0,kw:0,br:0,hT:30,sum:0,n:0,peak:0};R.rk=X.adaptRk(R.ad.lv);R.risk=Math.min(3,Math.round(R.ad.lv))};
X.adaptHurt=function(R,d){if(R.ad)R.ad.dw+=d};X.adaptKill=function(R){if(R.ad)R.ad.kw+=1};
X.adaptTick=function(R,dt){var A=R.ad;if(!A)return;var k=Math.exp(-dt/20);A.dw*=k;A.kw*=k;A.t+=dt;A.br-=dt;A.hT-=dt;A.ev-=dt;if(A.ev>0)return;A.ev=4;
 var P=R.P,hp=P.hp/P.max,dw=A.dw/P.max,kp=A.kw/20,lv=A.lv,cap=A.t<60?.04:1;
 if(hp<.3||dw>.45){lv-=.2;if(A.br<=0)A.br=9;if(hp<.25&&A.hT<=0&&!(R.pk&&R.pk.sed)){A.hT=60;var a=Math.random()*6.28;N.G.drop("heart",P.x+Math.cos(a)*90,P.y+Math.sin(a)*60)}}
 else if(hp<.5||dw>.25)lv-=.08;
 else if(hp>.75&&dw<.06)lv+=Math.min(cap,.06+(kp>2?.03:0));
 else if(hp>.55&&dw<.15)lv+=Math.min(cap,.025);
 if(R.boss||R.mini)lv=Math.min(lv,A.lv);/* nunca sube en pleno jefe */
 A.lv=Math.max(0,Math.min(4,lv));A.sum+=A.lv;A.n++;A.peak=Math.max(A.peak,A.lv);R.rk=X.adaptRk(A.lv);R.risk=Math.min(3,Math.round(A.lv))};
X.adaptEnd=function(R){if(!R.ad||!R.ad.n)return;var avg=R.ad.sum/R.ad.n;N.S.adLv=N.S.adLv!=null?N.S.adLv*.6+avg*.4:avg};

/* ---------------- Accesibilidad ---------------- */
X.applyOpts=function(){var O=N.S.opts,B=document.body;if(!B)return;if(O.cam==null)O.cam=1;if(N.X._cam!==O.cam){N.X._cam=O.cam;try{N.resize()}catch(e){}}B.classList.toggle("bighud",!!O.hud);B.classList.toggle("hc",!!O.hc);B.classList.toggle("rm",!!O.rm);B.classList.toggle("t115",O.txt===1.15);B.classList.toggle("t130",O.txt===1.3)};
X.vib=function(ms){try{if(N.S.opts.vib&&navigator.vibrate)navigator.vibrate(ms||35)}catch(e){}};
/* rayas diagonales dentro de un aviso, para no depender solo del color */
X.hatch=function(g,t){g.strokeStyle="rgba(255,255,255,.42)";g.lineWidth=1;var o=Math.floor(t*14)%6;g.beginPath();for(var i=-200+o;i<200;i+=6){g.moveTo(i,-120);g.lineTo(i+120,120)}g.stroke()};
X.applyOpts();
})(N);
