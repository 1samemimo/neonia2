/* NEONIA · Guardado en la nube (por cuenta de Claude) y modo desarrollador solo para el dueño */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR;
var C={on:false,status:"local",ts:0,busy:false,dirty:false,owner:false,user:null,db:null,doc:null,id:null};N.CLOUD=C;
function prog(S){return(S.earned||0)+((S.st&&S.st.runs)||0)*10+Object.keys(S.ach||{}).length*50}
function timeout(p,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error("tiempo"))},ms);p.then(function(v){clearTimeout(t);res(v)},function(e){clearTimeout(t);rej(e)})})}
function adopt(remote,why){try{localStorage.setItem(N.SK+"-respaldo",JSON.stringify(N.S))}catch(e){}N.S=N.norm(remote);try{localStorage.setItem(N.SK,JSON.stringify(N.S))}catch(e){}
 if(N.X&&N.X.applyOpts)N.X.applyOpts();if(!N.R&&N.scr&&N.scr!=="title"&&N.scr!=="splash"){N.busy=0;U.show(N.scr)}N.toast("☁ Progreso sincronizado",why)}
C.push=function(){if(!C.on||N.sandbox||C.busy)return;C.busy=true;C.dirty=false;var body={s:JSON.stringify(N.S),ts:N.S.ts||Date.now(),v:2};
 timeout(C.doc.set(body),12000).then(function(){C.busy=false;C.ts=body.ts;C.status="ok";if(C.dirty)C.queue()},function(){C.busy=false;C.status="err";C.dirty=true;setTimeout(C.queue,15000)})};
var qt=0;C.queue=function(){if(!C.on||N.sandbox)return;C.dirty=true;clearTimeout(qt);qt=setTimeout(C.push,5000)};
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&C.dirty){clearTimeout(qt);C.push()}});
C.pull=function(){return timeout(C.doc.get(),10000).then(function(snap){
  var fromCache=snap&&snap.metadata&&snap.metadata.fromCache;
  if(snap&&snap.exists){var d=snap.data(),remote=null;try{remote=JSON.parse(d.s)}catch(e){}
   if(remote&&remote.st){var L=N.S,lr=(L.st&&L.st.runs)||0;
    if(lr===0&&prog(remote)>0)adopt(remote,"Recuperamos tu progreso de tu cuenta.");
    else if((remote.ts||0)>(L.ts||0)+5000)adopt(remote,"Cargamos tu partida más reciente de otro dispositivo.");
    else if((L.ts||0)>(remote.ts||0))C.queue()}}
  else if(!fromCache){C.queue()}
  C.status="ok"},function(){C.status="err"})};
async function boot(){if(!window.claude||typeof claude.use!=="function"){if(location.protocol==="file:")C.owner=true;return}
 try{var user=await claude.use("user");C.user=user;if(user){try{C.owner=!!(await user.isOwner())}catch(e){}}}catch(e){}
 if(C.owner&&N.scr==="menu"){N.busy=0;U.show("menu")}
 try{var db=await claude.use("db");if(!db||!C.user)return;var id=await C.user.id();if(!id)return;C.db=db;C.id=id;C.doc=db.doc("data/users/"+id+"/save");C.on=true;C.status="sync";await C.pull()}catch(e){C.status="err"}}
setTimeout(boot,50);

/* ---------- respaldo manual: código de texto que puedes guardar donde quieras ---------- */
C.exportCode=function(){var j=JSON.stringify(N.S);return"NEONIA2:"+btoa(unescape(encodeURIComponent(j)))};
C.importCode=function(code){code=String(code||"").trim();if(code.indexOf("NEONIA2:")!==0)return false;try{var o=JSON.parse(decodeURIComponent(escape(atob(code.slice(8)))));if(!o||!o.st||!o.owned)return false;adopt(o,"Cargaste tu copia de respaldo.");N.save();return true}catch(e){return false}};

/* ---------- modo desarrollador ---------- */
var DEV={god:0,dmg:1,noSpawn:0,spd:1,fps:0};N.DEV=null;
function hsh(x){var v=2166136261;x=String(x);for(var i=0;i<x.length;i++){v^=x.charCodeAt(i);v=Math.imul(v,16777619)}return v>>>0}
var DEVH=4248091872;try{if(localStorage.getItem(N.SK+"-dev")===String(DEVH))C.codeDev=true}catch(e){}
C.tryCode=function(code){if(hsh("neonia·"+String(code||"").trim())!==DEVH)return false;C.codeDev=true;try{localStorage.setItem(N.SK+"-dev",String(DEVH))}catch(e){}return true};
C.devOff=function(){C.codeDev=false;try{localStorage.removeItem(N.SK+"-dev")}catch(e){}};
C.isDev=function(){return!!C.codeDev};
var real=null;
C.sandboxOn=function(){if(N.sandbox)return;real=JSON.stringify(N.S);N.sandbox=true;var S=N.S;N.HEROES.forEach(function(H0){S.owned[H0.id]=1});N.STAGES.forEach(function(s0){S.beat[s0.id]=1});S.chips=999999;
 var sc=N.SEC.S();sc.churu=3;sc.gato=1;sc.codeOK=1;sc.mural=3;sc.potras=3;sc.bbReady=1;sc.tv=1;sc.croq=9;sc.caja=1;sc.miaReady=1;sc.poema=1;
 N.X.S();N.SKINS.forEach(function(K,k){if(k&&K.req==null)N.HEROES.forEach(function(H0){S.skins[H0.id+":"+k]=1})});N.HEROES.forEach(function(H0){S.hw[H0.id]=3});if(N.SPASS)S.pass={xp:N.SPASS.TIERS*N.SPASS.XP,got:{}};
 for(var k in N.up||{});N.DEV=DEV;N.save();N.toast("🛠 Modo prueba","Todo desbloqueado. Tu progreso real está a salvo.")};
C.sandboxOff=function(){if(!N.sandbox)return;N.sandbox=false;N.DEV=null;try{sessionStorage.removeItem(N.SK+"-prueba")}catch(e){}if(real)N.S=N.norm(JSON.parse(real));real=null;N.X.applyOpts();N.toast("Modo prueba apagado","Volviste a tu progreso real.")};

/* panel del desarrollador */
SCR.dev=function(u){var w=h("div","devS");u.appendChild(w);w.appendChild(h("h1",null,"🛠 Desarrollador"));
 if(!C.isDev()){w.appendChild(h("p","sub","Escribe la contraseña de desarrollador."));var pr=h("div","rrow crow");var pi=h("input","inp",null,{type:"password",inputmode:"numeric",autocomplete:"off",placeholder:"Contraseña","aria-label":"Contraseña de desarrollador"});pr.appendChild(pi);pr.appendChild(btn("Entrar","prim",function(){if(C.tryCode(pi.value)){SFX.play("logro");N.busy=0;U.show("dev")}else{pi.value="";N.toast("Contraseña incorrecta","Intenta de nuevo");SFX.play("bloqueado")}}));w.appendChild(pr);setTimeout(function(){pi.focus()},50);w.appendChild(back("menu"));return}
 w.appendChild(h("p","sub",N.sandbox?"<b class='gold'>Modo prueba activo.</b> Todo lo que hagas aquí se borra al salir o recargar; tu progreso real y el de la nube no se tocan.":"Entra al modo prueba para tener todo desbloqueado sin tocar tu progreso real."));
 var row=h("div","rrow");w.appendChild(row);row.appendChild(btn(N.sandbox?"Salir del modo prueba":"Entrar al modo prueba",N.sandbox?"":"prim",function(){if(N.sandbox)C.sandboxOff();else C.sandboxOn();N.busy=0;U.show("dev")}));
 if(!N.sandbox){w.appendChild(back("menu"));return}
 var g=h("div","devg");w.appendChild(g);
 function sect(t){var s=h("div","dsec");s.appendChild(h("h3",null,t));g.appendChild(s);return s}
 function tog(s,label,k,vals){var r=h("div","seg");s.appendChild(h("label","dl",label));s.appendChild(r);vals.forEach(function(v){var b=btn(v[0],DEV[k]===v[1]?"on":"",function(){DEV[k]=v[1];r.querySelectorAll(".nav").forEach(function(z){z.classList.remove("on")});b.classList.add("on")});r.appendChild(b)})}
 var A=sect("Trucos de partida");tog(A,"Invencible","god",[["No",0],["Sí",1]]);tog(A,"Daño","dmg",[["×1",1],["×10",10],["×100",100]]);tog(A,"Aparición de bugs","noSpawn",[["Normal",0],["Sin bugs",1]]);tog(A,"Velocidad","spd",[["×1",1],["×2",2],["×4",4]]);tog(A,"Contador de FPS","fps",[["No",0],["Sí",1]]);
 var B=sect("Arranque rápido");var o={stage:0,hero:N.S.sel,risk:1,min:0,lv:1};
 function sel(label,list,k){B.appendChild(h("label","dl",label));var s=h("select","dsel");list.forEach(function(it){var op=document.createElement("option");op.value=it[0];op.textContent=it[1];if(String(o[k])===String(it[0]))op.selected=true;s.appendChild(op)});s.onchange=function(){o[k]=isNaN(+s.value)||k==="hero"?s.value:+s.value};B.appendChild(s)}
 sel("Stage",N.STAGES.map(function(s0,i){return[i,(i+1)+". "+s0.n+(s0.secret?" ★":"")]}),"stage");sel("Héroe",N.HEROES.map(function(H0){return[H0.id,CH.D[H0.id].n]}),"hero");sel("Dificultad",N.DIFF.map(function(d,i){return[i,d.n]}),"risk");
 sel("Empezar en el minuto",[[0,"0:00"],[180,"3:00"],[300,"5:00 · minijefe"],[540,"9:00"],[595,"9:55 · jefe"]],"min");sel("Nivel inicial",[[1,"1"],[5,"5"],[10,"10"],[20,"20"]],"lv");
 B.appendChild(btn("Empezar prueba","big prim",function(){var oo={stage:+o.stage,hero:o.hero,risk:+o.risk,players:1};U.startCount(oo);var mn=+o.min,lv=+o.lv;var iv=setInterval(function(){var R=N.R;if(R&&R.P&&N.scr==="game"){clearInterval(iv);R.t=mn;for(var i=1;i<lv;i++)C.lvUp()}},200)}));
 var J=sect("Jefes secretos y cualquier jefe");function bossRun(si,bid,hero){var oo={stage:si,hero:hero||o.hero,risk:+o.risk,players:1};U.startCount(oo);var iv=setInterval(function(){var R=N.R;if(R&&R.P&&N.scr==="game"){clearInterval(iv);R.bossCalled=1;R.t=Math.max(R.t,(R.S.bossAt||600)-2);setTimeout(function(){if(N.R===R&&!R.boss)N.BOSS.spawn(bid,!!(N.BOSS.D[bid]&&N.BOSS.D[bid].mini))},2600)}},200)}
 var sBB=-1,sMI=-1;N.STAGES.forEach(function(s0,i){if(s0.secret==="bb")sBB=i;if(s0.secret==="mia")sMI=i});
 if(sBB>=0)J.appendChild(btn("Pelear con Badbuncio","prim",function(){bossRun(sBB,"badbuncio")},"En su escenario secreto"));if(sMI>=0)J.appendChild(btn("Pelear con MiaWhikini","prim",function(){bossRun(sMI,"mia")},"En su cocina secreta"));
 J.appendChild(btn("El Apagador","",function(){var oo={stage:+o.stage,hero:o.hero,risk:+o.risk,players:1};U.startCount(oo);var iv=setInterval(function(){var R=N.R;if(R&&R.P&&N.scr==="game"){clearInterval(iv);R.won=false;R.wonOnce=1;R.bossCalled=1;R.inf={t:0,nm:1e9,na:1e9,ak:0};setTimeout(function(){if(N.R===R)N.BOSS.spawn("apagador",false)},2600)}},200)},"Jefe del modo infinito"));
 J.appendChild(h("label","dl","Cualquier jefe o minijefe en la zona elegida"));var bs=h("select","dsel");Object.keys(N.BOSS.D).forEach(function(k){var op=document.createElement("option");op.value=k;op.textContent=(N.BOSS.D[k].mini?"Minijefe · ":"Jefe · ")+N.BOSS.D[k].n;bs.appendChild(op)});J.appendChild(bs);J.appendChild(btn("Pelear","",function(){bossRun(+o.stage,bs.value)}));
 var Q=sect("Secretos");[["Popup de Pomeo",function(){N.SEC.popup("pomeo")}],["Popup de Papitas",function(){N.SEC.popup("papitas")}],["Club de Poesía",function(){N.busy=0;U.show("club")}],["Modo retro (Konami)",function(){N.S.opts.retro=!N.S.opts.retro;N.toast("Modo retro",N.S.opts.retro?"Encendido":"Apagado")}],["Ver código de Papitas",function(){var sc=N.SEC.S();N.toast("Código de Papitas",sc.code.split("").map(function(c){return{A:"ARR",B:"ABA",I:"IZ",D:"DER"}[c]}).join(" · "))}],["Reiniciar secretos (prueba)",function(){N.S.sec=null;N.SEC.S();N.toast("Secretos reiniciados","Solo en el modo prueba")}]].forEach(function(q){Q.appendChild(btn(q[0],"",q[1]))});
 Q.appendChild(h("p","onote","Los héroes secretos (Pomeo y Papitas) ya están en la lista de Arranque rápido."));
 var D=sect("Probar pantallas");[["Popup de Pomeo",function(){N.SEC.popup&&N.SEC.popup("pomeo")}],["Popup de Papitas",function(){N.SEC.popup&&N.SEC.popup("papitas")}],["Reto diario","diario"],["Códice","codice"],["Tienda","tienda"],["Pase","pase"]].forEach(function(q){D.appendChild(btn(q[0],"",function(){if(typeof q[1]==="string"){N.busy=0;U.show(q[1])}else q[1]()}))});
 var ex=h("div","rrow");w.appendChild(ex);if(C.codeDev)ex.appendChild(btn("Quitar el acceso de desarrollador en este dispositivo","",function(){C.sandboxOff();C.devOff();N.go("menu")}));
 w.appendChild(back("menu"))};
C.lvUp=function(){var R=N.R;if(!R)return;R.P.xp=R.P.xpN+1};
/* herramientas dentro de la partida (aparecen en la pausa con el modo prueba) */
C.tools=function(d,resume){if(!N.sandbox)return;var R=N.R,box=h("div","dtools");box.appendChild(h("b",null,"🛠 Herramientas"));
 var L=[["Invocar jefe",function(){if(!R.boss)N.BOSS.spawn(R.S.boss,false)}],["Invocar minijefe",function(){if(!R.mini)N.BOSS.spawn(R.S.mini||N.X.MINIS()[0],true)}],["El Apagador",function(){if(!R.boss){R.inf=R.inf||{t:0,nm:1e9,na:1e9,ak:0};N.BOSS.spawn("apagador",false)}}],
  ["Apagón",function(){R.ev={k:"apagon",t:18}}],["Hora feliz",function(){R.ev={k:"hora",t:30}}],["+5 niveles",function(){for(var i=0;i<5;i++)setTimeout(C.lvUp,i*400)}],["Cofre de evolución",function(){N.G.drop("chest",R.P.x+30,R.P.y,3)}],["Curar",function(){R.P.hp=R.P.max}],["Ir al 9:50",function(){R.t=590}],["Ganar ya",function(){if(R.boss)N.G.kill(R.boss);else{R.won=true;setTimeout(function(){N.results(true)},300)}}]];
 L.forEach(function(q){box.appendChild(btn(q[0],"",function(){resume();q[1]()}))});d.appendChild(box)};
/* FPS */
var fpsEl=null,fr=0,ft=0;C.frame=function(dt){if(!N.DEV||!N.DEV.fps){if(fpsEl){fpsEl.remove();fpsEl=null}return}if(!fpsEl){fpsEl=h("div","fps");document.body.appendChild(fpsEl)}fr++;ft+=dt;if(ft>=.5){fpsEl.textContent=Math.round(fr/ft)+" fps · "+(N.R?N.R.E.length+" bugs":"");fr=0;ft=0}};
N.debug.dev=function(){C.owner=true;N.busy=0;U.show("dev")};
})(N);
