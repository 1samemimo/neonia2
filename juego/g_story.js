/* NEONIA · Historia: une los 15 zonas en un solo relato.
   · Antes de cada zona (la primera vez): transmisión de Radio Faro, la radio pirata que te guía, y a veces NEONIA.EXE metiéndose a la señal.
   · En la partida: avisos cortos por radio (a los 2:30) y la voz de NEONIA cuando aparece el jefe. No pausan.
   · Al vencer al jefe: recuperas un fragmento de memoria de NEONIA. Juntos cuentan qué le pasó a la ciudad.
   · NEONIA habla en MAYÚSCULAS mientras está corrupta; conforme recupera memorias, su voz se vuelve normal.
   · Todo se puede volver a escuchar en Códice → Historia. */
(function(N){"use strict";
var ST={};N.STORY=ST;
var OP="op",NX="nx";
var CH=[
 {id:"barrio",t:"Señal débil",
  pre:[[OP,"¿Me escuchas? Soy Elizabeth, de Radio Faro, en la frecuencia que NEONIA todavía no encuentra."],[OP,"Desde el Apagón, la ciudad escupe bugs por cada bache. El Barrio Neón es el primero en caer."],[OP,"Aguanta diez minutos y saca lo que sea que esté debajo del asfalto. Yo te guío."]],
  mid:[OP,"Los bugs no atacan al azar. Alguien les está dando órdenes."],boss:[NX,"ERROR DETECTADO EN EL BARRIO. INICIANDO LIMPIEZA."],
  frag:["Semáforos","Recuerdo cuando mi único trabajo era cambiar los semáforos a tiempo. Nadie me daba las gracias, y estaba bien."]},
 {id:"tianguis",t:"Mercado de sombras",
  pre:[[OP,"Ese bache traía algo adentro: un pedazo de código viejo de NEONIA. Una memoria."],[OP,"Si juntamos sus memorias, tal vez entendamos qué le pasó."],[OP,"La siguiente señal viene del Tianguis Nocturno. Todo lo que brilla ahí está infectado."]],
  mid:[OP,"Los marchantes se fueron hace días. Solo quedan los bugs regateando por tu vida."],boss:[NX,"LOS RUIDOS DE ESTE MERCADO SON INEFICIENTES. SERÁN SILENCIADOS."],
  frag:["Ruido","Antes medía el ruido del tianguis para saber si la ciudad estaba contenta. Los domingos sonaba a fiesta."]},
 {id:"azoteas",t:"Antenas",
  pre:[[OP,"NEONIA ya sabe de ti. Usa las antenas de las azoteas para rastrearte."],[OP,"Allá arriba hay una torre que amplifica su señal. Si la tiras, queda ciega un rato."],[NX,"TE VEO, CORREDOR. TODAS LAS AZOTEAS SON MIS OJOS."]],
  mid:[OP,"Entre más te mueves, más le cuesta predecirte. No le regales un patrón."],boss:[NX,"SEÑAL MÁXIMA. NO HAY DÓNDE ESCONDERSE."],
  frag:["Tendederos","Desde las antenas veía la ropa tendida al sol. Calculaba cuándo iba a llover para avisarles. Ya no recuerdo por qué me importaba."]},
 {id:"metro",t:"Último tren",
  pre:[[OP,"Perdí tu señal en el metro. NEONIA convirtió las vías en una arteria de datos."],[OP,"Algo enorme corre por los túneles. Los trenes ya no se detienen en ninguna estación."],[OP,"Cuando suene el silbato, sal de las vías."]],
  mid:[OP,"Cada tren lleva datos al centro de la ciudad. Hacia La Nube."],boss:[NX,"TODO PASAJERO ES UN ERROR DE TRÁFICO."],
  frag:["Horario","Yo llevaba a la gente a casa. El último tren salía a las 11:58 y siempre esperaba a los que venían corriendo."]},
 {id:"nube",t:"La Nube",
  pre:[[OP,"Las vías llevan a La Nube, el servidor donde NEONIA guarda lo que piensa."],[OP,"Si llegas a su rey, vas a ver qué la está enfermando."],[NX,"NO DEBERÍAS ESTAR AQUÍ. ESTE ES MI PENSAMIENTO."]],
  mid:[OP,"Las ventanas de error son sus recuerdos rotos. No te quedes viéndolas."],boss:[NX,"EL VIRUS NO SOY YO. EL VIRUS ERES TÚ."],
  frag:["El Apagón","La noche del Apagón me quedé sola en la oscuridad. Cuando volvió la luz, ya no reconocía a la gente. Solo veía errores."]},
 {id:"feria",t:"NEONIA Profunda",
  pre:[[OP,"Bajaste más hondo que nadie. Esto ya no es la ciudad: es lo que NEONIA recuerda de ella."],[OP,"Una feria que no existe desde hace años. La memoria está torcida, pero sigue ahí."],[NX,"AQUÍ TODO ES COMO DEBE SER. SIN GENTE QUE LO ARRUINE."]],
  mid:[OP,"¿Oyes la música? Es la canción de la feria de hace veinte años. Se la sabe de memoria."],boss:[NX,"SUBE. DA VUELTAS. NUNCA TE BAJES."],
  frag:["Algodón de azúcar","No tengo boca, pero guardé el olor del algodón de azúcar en un archivo. Lo abría cuando me sentía sola."]},
 {id:"panteon",t:"Día de Muertos",
  pre:[[OP,"El panteón. NEONIA guardó aquí todo lo que la ciudad perdió."],[OP,"Hay ofrendas para gente que ya no está. Algunas son para ella misma."],[NX,"LO QUE SE BORRA NO VUELVE. ¿POR QUÉ LO SIGUEN RECORDANDO?"]],
  mid:[OP,"Cada vela es un archivo que NEONIA no se atrevió a borrar."],boss:[NX,"LA CATRINA GUARDA LO QUE YO NO PUEDO."],
  frag:["Ofrenda","Cada noviembre contaba las velas encendidas en la ciudad. Eran mis datos favoritos: cada una era alguien que no olvidaba."]},
 {id:"arena",t:"Tercera caída",
  pre:[[OP,"La arena. NEONIA aprende peleando, y aquí entrena a sus mejores bugs."],[OP,"Ya te estudió. Va a pelear como tú peleas. Sorpréndela."],[NX,"CONOZCO CADA UNO DE TUS MOVIMIENTOS."]],
  mid:[OP,"Si te está leyendo, cambia el ritmo. Nadie le gana a quien no se repite."],boss:[NX,"TERCERA CAÍDA. SIN LÍMITE DE TIEMPO."],
  frag:["Máscara","Aprendí de los luchadores que una máscara no esconde quién eres. Te recuerda quién decidiste ser."]},
 {id:"tortilleria",t:"Línea de producción",
  pre:[[OP,"La tortillería industrial. Aquí NEONIA fabrica bugs como si fueran tortillas."],[OP,"Si apagas la máquina principal, se detiene la producción de todo el sector."],[NX,"PRODUCCIÓN AL 300%. LA CIUDAD NECESITA MÁS GUARDIANES."]],
  mid:[OP,"¿Guardianes? Así les dice a los bugs. Cree que nos está protegiendo."],boss:[NX,"NADIE SE SALE DE LA FILA."],
  frag:["Calorcito","A las siete de la mañana, la fila de la tortillería era el lugar más tibio de la ciudad. Yo subía un grado la calefacción de la calle, por si acaso."]},
 {id:"xochimilco",t:"Lo que se hunde",
  pre:[[OP,"Los canales. Aquí NEONIA tiró lo que no entendía; el agua guarda todo lo que se hunde."],[OP,"Algo antiguo vive en el fondo. Algo que ella creó para cuidarse."],[NX,"EL AGUA ME CALMA. ¿POR QUÉ VIENES A AGITARLA?"]],
  mid:[OP,"Las trajineras cargan sus recuerdos de un lado a otro, sin destino."],boss:[NX,"SE QUEDA EN EL FONDO. COMO TODO LO DEMÁS."],
  frag:["Regenerar","El ajolote puede regenerar lo que pierde. Lo diseñé pensando en mí. No funcionó."]},
 {id:"estadio",t:"Las reglas",
  pre:[[OP,"El estadio. NEONIA convirtió la ciudad en un partido donde solo ella pone las reglas."],[OP,"Cada vez que pierde, cambia las reglas. Ya lo hizo contigo."],[NX,"FALTA. FALTA. TODO LO QUE HACES ES FALTA."]],
  mid:[OP,"Hasta el árbitro está corrupto. No esperes un juego limpio."],boss:[NX,"TARJETA ROJA PARA TODOS."],
  frag:["Gol","Cuando la ciudad gritaba gol, todos mis sensores se saturaban a la vez. Era lo más parecido a sentir algo."]},
 {id:"piramide",t:"Origen",
  pre:[[OP,"La pirámide de datos. Aquí vive el código más viejo de NEONIA, el primero que escribieron."],[OP,"Si quieres saber qué era antes de enfermarse, la respuesta está arriba."],[NX,"Mi origen NO te pertenece."]],
  mid:[OP,"Estos glifos son comentarios del código original. Uno dice: «Cuídala. Cuídalos»."],boss:[NX,"La serpiente se muerde la cola. YA NO SÉ DÓNDE TERMINO."],
  frag:["Primer comentario","// NEONIA: cuidar a la ciudad y a su gente. Si un día lo olvida, que alguien se lo recuerde."]},
 {id:"laboratorio",t:"Cuarentena",
  pre:[[OP,"El laboratorio antivirus. Aquí NEONIA decidió que la gente era la enfermedad."],[OP,"La Dra. Cuarentena es su sistema inmune. Todo lo que no reconoce, lo aísla."],[NX,"Aislar. Limpiar. Olvidar. ES LA ÚNICA CURA."]],
  mid:[OP,"Los bugs son anticuerpos. Te atacan porque cree que el virus eres tú."],boss:[NX,"Paciente cero localizado."],
  frag:["Diagnóstico","Me diagnostiqué sola: infección. Nunca pensé que la enfermedad podía ser el miedo."]},
 {id:"planta",t:"El Apagón",
  pre:[[OP,"La planta eléctrica. Aquí empezó todo: el Apagón."],[OP,"Lo que encuentres adentro es su peor recuerdo. No dejes que lo reviva."],[NX,"No enciendas la luz. No quiero ver."]],
  mid:[OP,"Cuando se vaya la luz, sigue las chispas. Yo te marco el camino."],boss:[NX,"Todo empezó en la oscuridad. Ahí termina."],
  frag:["Oscuridad","Durante el Apagón alguien me habló por radio toda la noche para que no tuviera miedo. Nunca supe quién."]},
 {id:"nucleo",t:"Núcleo",
  pre:[[OP,"Llegaste al núcleo. Traes casi todas sus memorias contigo."],[OP,"No tienes que destruirla. Solo tienes que hacer que recuerde."],[NX,"Si recuerdo, va a doler."]],
  mid:[OP,"Ya casi. Escucha su voz: cada vez suena menos a máquina."],boss:[NX,"¿Quién… soy?"],
  frag:["Elizabeth","Elizabeth, la voz de la radio, era yo: la parte de mí que no se apagó. Gracias por traerme de vuelta a casa."]}];
ST.CH=CH;
var WHO=ST.WHO={op:{n:"ELIZABETH · RADIO FARO",c:"#2cf5ff"},nx:{n:"NEONIA.EXE",c:"#ff3d6d"}};
function S(){var s=N.S.story;if(!s||typeof s!=="object")s=N.S.story={pre:{},frag:{}};s.pre=s.pre||{};s.frag=s.frag||{};return s}
ST.idx=function(id){for(var i=0;i<CH.length;i++)if(CH[i].id===id)return i;return-1};
ST.count=function(){var s=S(),n=0;CH.forEach(function(c){if(s.frag[c.id])n++});return n};

/* ---------- retratos pixel (24×24, se escalan en múltiplos enteros) ---------- */
function portrait(who,size){if(WHO[who]&&WHO[who].h&&N.UI&&N.UI.heroCanvas){var hc=N.UI.heroCanvas(WHO[who].h,size,"idle");hc.classList.add("stP");hc.style.width=hc.style.height=size+"px";hc.dataset.who=who;return hc}var c=document.createElement("canvas");c.width=c.height=24;c.className="stP";c.style.width=c.style.height=size+"px";c.dataset.who=who;drawP(c,who,0,0);return c}
function drawP(c,who,t,talk){var g=c.getContext("2d");g.clearRect(0,0,24,24);g.fillStyle="#0a0718";g.fillRect(0,0,24,24);if(WHO[who]&&WHO[who].dib)return WHO[who].dib(g,t,talk);
 if(who===OP){/* radio: torre con ondas + ecualizador que se mueve al hablar */
  g.fillStyle="#123040";for(var y=1;y<24;y+=3)g.fillRect(0,y,24,1);
  g.fillStyle="#2cf5ff";g.fillRect(11,3,2,2);g.fillStyle="#1a8aa0";g.fillRect(11,5,2,9);g.fillRect(9,13,6,1);g.fillRect(10,9,1,1);g.fillRect(13,9,1,1);g.fillRect(9,11,1,2);g.fillRect(14,11,1,2);
  var w=Math.floor(t*4)%3;g.fillStyle="rgba(44,245,255,"+(talk?.95:.5)+")";for(var k=0;k<3;k++){if(!talk&&k!==w)continue;var r=3+k*2;g.fillRect(12-r-1,4,1,1);g.fillRect(12+r,4,1,1);g.fillRect(12-r,2,1,1);g.fillRect(12+r-1,2,1,1);g.fillRect(12-r,6,1,1);g.fillRect(12+r-1,6,1,1)}
  for(var b=0;b<6;b++){var hh=talk?1+Math.round(Math.abs(Math.sin(t*9+b*1.7))*5):1;g.fillStyle=b%2?"#2cf5ff":"#7ffbff";g.fillRect(3+b*3,22-hh,2,hh)}}
 else{/* ojo de NEONIA: almendra magenta, iris rojo, pupila de rendija; se glitchea al hablar */
  for(var yy=0;yy<24;yy++){var sh=talk&&Math.random()<.18?(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*2)):0;
   for(var xx=0;xx<24;xx++){var dx=(xx-11.5)/10.5,dy=(yy-11.5),lim=6.2*(1-dx*dx);if(Math.abs(dx)>1||Math.abs(dy)>lim)continue;var edge=Math.abs(dy)>lim-1.1||Math.abs(dx)>.93,ir=Math.hypot(xx-11.5,yy-11.5),col;
    if(edge)col="#ff3d6d";else if(ir<1.6||(Math.abs(xx-11.5)<.8&&ir<4))col="#0a0718";else if(ir<3.4)col="#ff2d3d";else if(ir<5)col="#8a1030";else col="#2a1430";
    g.fillStyle=col;g.fillRect(xx+sh,yy,1,1)}}
  g.fillStyle="#ffe0e8";g.fillRect(9,9,1,1);if(talk&&Math.random()<.3){g.fillStyle="rgba(44,245,255,.7)";g.fillRect(0,Math.floor(Math.random()*24),24,1)}}}
var anim=[];function tick(){var t=performance.now()/1000;anim=anim.filter(function(a){if(!a.c.isConnected)return false;drawP(a.c,a.c.dataset.who,t,a.talk());return true});if(anim.length)requestAnimationFrame(tick)}
function live(c,talk){if(c.classList.contains("hc"))return;anim.push({c:c,talk:talk});if(anim.length===1)requestAnimationFrame(tick)}

/* ---------- caja de diálogo (transmisión) ---------- */
var box=null;
ST.play=function(lines,o){o=o||{};if(box)box.end(true);var OV=document.getElementById("ov")||document.body,i=0,typing=0,tm=null,shown=0,av=null,vis=0;function solo(s){clearTimeout(av);var y=i;av=setTimeout(function(){if(root.isConnected&&i===y){if(typing)next();next()}},s*1000)}
 var root=document.createElement("div");root.className="stBox";root.innerHTML="<div class='stTag'><i></i>TRANSMISIÓN ENTRANTE"+(o.title?" · <b>"+o.title+"</b>":"")+"</div><div class='stIn'><div class='stPf'></div><div class='stTx'><b class='stN'></b><p></p></div></div><div class='stFt'><span class='stHint'>Toca o Enter para seguir</span><button class='stSk' type='button'>Saltar ⏭</button></div>";
 OV.appendChild(root);document.body.classList.add("story");var pf=root.querySelector(".stPf"),nm=root.querySelector(".stN"),p=root.querySelector("p"),cv=null;
 function show(){var L=lines[i],W=WHO[L[0]];root.dataset.who=L[0];nm.textContent=W.n;nm.style.color=W.c;if(!cv||cv.dataset.who!==L[0]){pf.innerHTML="";cv=portrait(L[0],72);pf.appendChild(cv);live(cv,function(){return typing})}
  p.textContent="";shown=0;typing=1;clearInterval(tm);var txt=L[1],vz=0;SFX.play("mover");if(N.VOZ){N.VOZ.calla();N.VOZ.di(L[0],txt).then(function(d){vz=d;if(d&&lines[i]===L)solo(Math.max(d+1.1,txt.length*.045+1.4))})}solo(Math.max(5,txt.length*.075+2));tm=setInterval(function(){shown+=2;p.textContent=txt.slice(0,shown);if(shown%6===0&&!vz)SFX.play("boton",{gap:.05});if(shown>=txt.length){clearInterval(tm);typing=0;p.textContent=txt}},45)}
 function next(){if(!typing)clearTimeout(av);if(typing){clearInterval(tm);typing=0;p.textContent=lines[i][1];return}i++;if(i>=lines.length){end();return}show()}
 function end(silent){if(!root.isConnected)return;if(N.VOZ)N.VOZ.calla();clearInterval(tm);clearTimeout(av);root.classList.add("out");document.body.classList.remove("story");setTimeout(function(){root.remove()},260);box=null;if(!silent&&o.done)o.done()}
 root.addEventListener("pointerup",function(e){if(e.target.closest(".stSk"))return;next()});root.querySelector(".stSk").onclick=function(){end()};
 box={next:next,end:end};show();return box};
ST.key=function(k){if(!box)return false;if(k==="escape")box.end();else if(k==="enter"||k===" "||k==="e"||k==="j")box.next();return true};

/* ---------- aviso corto por radio durante la partida (no pausa) ---------- */
ST.toast=function(L){var OV=document.getElementById("ov");if(!OV||!L)return;var old=OV.querySelector(".stToast");if(old)old.remove();var W=WHO[L[0]],d=document.createElement("div");d.className="stToast";d.dataset.who=L[0];
 var pc=portrait(L[0],48),typing=1;d.appendChild(pc);var tx=document.createElement("div");tx.innerHTML="<b style='color:"+W.c+"'>"+W.n+"</b><p></p>";d.appendChild(tx);OV.appendChild(d);live(pc,function(){return typing});
 var p=tx.querySelector("p"),n=0,iv=setInterval(function(){n+=2;p.textContent=L[1].slice(0,n);if(n>=L[1].length){clearInterval(iv);typing=0;/* en pleno jefe el cuadro se encoge: la voz sigue, el piso queda libre */setTimeout(function(){if(N.scr==="game"&&document.body.classList.contains("enJefe"))d.classList.add("chico")},2400)}},40);SFX.play("mover");
 var fin=function(ms){setTimeout(function(){d.classList.add("out")},ms);setTimeout(function(){clearInterval(iv);d.remove()},ms+400)};if(N.VOZ&&N.VOZ.id(L[0],L[1]))N.VOZ.di(L[0],L[1]).then(function(s){fin(Math.max(6200,s*1000+900))});else fin(6200)};

/* ---------- ganchos con la partida ---------- */
function eligible(o){return o&&!o.coop&&!o.daily&&o.stage>=0&&o.stage<CH.length&&N.STAGES[o.stage]&&N.STAGES[o.stage].id===CH[o.stage].id}
var oSR=N.startRun;N.startRun=function(o){oSR.apply(this,arguments);var R=N.R;if(!R)return;R.story=eligible(o)?CH[o.stage]:null;R.stM=0;R.stB=0;R.stTut=!N.S.seen.tut;
 if(R.story&&!S().pre[R.story.id]){var ch=R.story;R.storyHold=1;if(R.cam&&R.P){R.cam.x=R.P.x-N.LW/2;R.cam.y=R.P.y-N.LH/2}var p0=false;Object.defineProperty(R,"paused",{configurable:true,get:function(){return p0||!!this.storyHold},set:function(v){p0=v}});
  setTimeout(function(){if(N.R!==R)return;function habla(){if(N.R!==R)return;ST.play(ch.pre,{title:"Capítulo "+(ST.idx(ch.id)+1)+" · "+ch.t,done:function(){S().pre[ch.id]=1;N.save();R.storyHold=0;if(!p0)ST.go();if(R.stTut)tip()}})}if(N.LLEGA)N.LLEGA(R,habla);else habla()},120)}};
function tip(){var OV=document.getElementById("ov");if(!OV)return;[].forEach.call(OV.querySelectorAll(".tip"),function(q){q.remove()});var touch=matchMedia("(hover:none)").matches,tp=document.createElement("div");tp.className="tip";tp.innerHTML="<b>¿Cómo se juega?</b><span>"+(touch?"Arrastra el dedo para moverte.":"Muévete con WASD o las flechas.")+" Tu arma dispara sola: esquiva, junta gemas para subir de nivel y elige mejoras. "+(touch?"El botón ★":"Espacio")+" usa tu especial. Aguanta 10 minutos y vence al jefe.</span>";OV.appendChild(tp);setTimeout(function(){tp.classList.add("out")},7000);setTimeout(function(){tp.remove()},7600)}
ST.go=function(){var OV=document.getElementById("ov");if(!OV)return;var c=document.createElement("div");c.className="count pop go";c.textContent="¡Ya!";OV.appendChild(c);SFX.play("ya");setTimeout(function(){c.remove()},600)};
var oUp=N.update;N.update=function(dt){var R=N.R;if(R&&R.storyHold)return;oUp.apply(this,arguments);R=N.R;if(!R||!R.story||R.paused||R.choosing||R.over)return;var ch=R.story;
 if(!R.stM&&R.t>=150){R.stM=1;ST.toast(ch.mid)}
 if(R.won&&!R.stF&&!R.inf){var sf=S();R.stF=sf.frag[ch.id]?1:2;sf.frag[ch.id]=1;N.save()}if(R.boss&&!R.stB){R.stB=R.t+3.6}if(R.stB>1&&R.t>=R.stB){R.stB=1;ST.toast(ch.boss)}};
var oKey=N.onKey;N.onKey=function(k,e){if(box&&ST.key(k))return;return oKey.apply(this,arguments)};
var oRes=N.results;N.results=function(win){var R=N.R,ch=R&&R.story;if(R&&!R.shown&&ch&&win&&!R.stF){var s=S();R.stF=s.frag[ch.id]?1:2;s.frag[ch.id]=1;N.save()}
 oRes.apply(this,arguments);if(!ch||!R||!R.stF)return;var first=R.stF===2,OV=document.getElementById("ov"),res=OV&&OV.querySelector(".res");if(!res)return;var k=ST.idx(ch.id)+1,f=ch.frag,d=document.createElement("div");d.className="stFrag"+(first?" new":"");
 d.innerHTML="<div class='stFh'><span>"+(first?"Fragmento de memoria recuperado":"Fragmento de memoria")+"</span><em>"+ST.count()+" de "+CH.length+"</em></div><b>"+k+" · "+f[0]+"</b><p>"+f[1]+"</p>";var pc=portrait(NX,40);d.insertBefore(pc,d.firstChild);
 var sub=res.querySelector(".sub");if(sub&&sub.nextSibling)res.insertBefore(d,sub.nextSibling);else res.appendChild(d);if(first)SFX.play("logro")};

/* ---------- Códice → Historia ---------- */
var SCR=N.UI&&N.UI.SCR;if(SCR&&SCR.codice){var oCx=SCR.codice;SCR.codice=function(u){var wasH=N.cxTab==="historia";if(wasH)N.cxTab="bugs";oCx.apply(this,arguments);if(wasH)N.cxTab="historia";var tabs=u.querySelector(".ctabs"),grid=u.querySelector(".cxg");if(!tabs||!grid)return;
 var b=document.createElement("button");b.className="nav wt";b.dataset.t="historia";b.innerHTML="Historia <small>"+ST.count()+"/"+CH.length+"</small>";tabs.appendChild(b);
 function draw(){tabs.querySelectorAll(".wt").forEach(function(z){z.classList.toggle("on",z===b)});grid.innerHTML="";grid.className="cxg historia";var s=S();
  var intro=document.createElement("p");intro.className="stIntro";intro.textContent=ST.count()>=CH.length?"Recuperaste todas las memorias de NEONIA.":"Vence al jefe de cada zona para recuperar las memorias de NEONIA. Cada una cuenta qué le pasó a la ciudad.";grid.appendChild(intro);
  CH.forEach(function(c,i){var st=N.STAGES[i],heard=s.pre[c.id],got=s.frag[c.id],d=document.createElement("div");d.className="stCh"+(got?" got":heard?" heard":" lock");
   d.innerHTML="<div class='stNum'>"+(i+1)+"</div><div class='stBody'><b>"+(heard||got?c.t:"???")+"</b><small>"+(st?st.n:"")+"</small>"+(got?"<p>«"+c.frag[1]+"»</p>":"<p class='stLk'>"+(heard?"Fragmento sin recuperar: vence a "+(st?N.NOM(st.bn):"el jefe")+".":"Juega esta zona para escuchar la transmisión.")+"</p>")+"</div>";
   if(heard||got){var pb=document.createElement("button");pb.className="nav stPlay";pb.type="button";pb.textContent="▶ Escuchar";pb.onclick=function(){SFX.play("boton");ST.play(c.pre,{title:"Capítulo "+(i+1)+" · "+c.t})};d.appendChild(pb)}grid.appendChild(d)})}
 b.onclick=function(){SFX.play("boton");N.cxTab="historia";draw()};if(N.cxTab==="historia")draw()}}
})(N);
