/* NEONIA · LA PRIMERA PARTIDA: quien llega por primera vez juega de inmediato y aprende haciéndolo, sin leer un instructivo.
   1 sigue el caminito de gemas (moverse) · 2 unos cuantos bugs lentos (tu arma dispara sola) · 3 primera mejora · 4 te rodean: usa ★ · y ya, a sobrevivir.
   Después, pistas cortas la primera vez que pasa cada cosa (N.PISTA) y dos señales en el menú. Quien ya jugó no ve nada de esto. */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,G=null,EN_CURSO=0,TOCA=function(){return matchMedia("(hover:none)").matches};
function seen(){return N.S.seen=N.S.seen||{}}
/* ¿es alguien que nunca ha jugado? (con invitación o en pruebas automáticas, el camino normal) */
N.NUEVO=function(){var S=N.S,s=S.st||{};if(navigator.webdriver&&!window.__INI&&!/[?&]ini=1/.test(location.search))return false;return!(S.seen&&S.seen.tut)&&!s.runs&&!s.kills&&!N.sandbox&&!/[?&](sala|rep|diag)=/.test(location.search)};

/* ---------- portada para quien llega: JUGAR directo, o traer su perfil ---------- */
var oT=U.SCR.title;U.SCR.title=function(u){var r=oT.apply(this,arguments);try{if(!N.NUEVO())return r;var d=u.querySelector(".title");if(!d)return r;var pr=d.querySelector(".press");if(pr)pr.remove();
  var m=h("div","iniB"),a=btn("Ya tengo perfil","",function(e){SFX.play("elegir");N.go("perfil")}),b=btn("Ver el menú","",function(){SFX.play("elegir");N.go("menu")});
  a.onclick=function(e){e.stopPropagation();SFX.play("elegir");N.go("perfil")};b.onclick=function(e){e.stopPropagation();SFX.play("elegir");N.go("menu")};var J=btn("JUGAR","big prim iniJ");J.onclick=function(e){e.stopPropagation();SFX.play("confirmar");N.INICIA()};d.appendChild(J);m.appendChild(a);m.appendChild(b);d.appendChild(m);
  d.onclick=function(){SFX.play("elegir");N.INICIA()}}catch(e){console.warn("inicio",e)}return r};
N.INICIA=function(){if(EN_CURSO)return;EN_CURSO=1;setTimeout(function(){EN_CURSO=0},1500);var S=N.S;seen().tut=1;if(N.NOV)S.newsSeen=N.NOV;S.story=S.story&&typeof S.story==="object"?S.story:{pre:{},frag:{}};S.story.pre=S.story.pre||{};S.story.pre.barrio=1;N.GUIAR=1;N.save();U.startCount({stage:0,hero:S.sel||"nova",risk:4,players:1,pacts:[]})};
var oK=N.onKey;N.onKey=function(k,e){if(N.scr==="title"&&(k==="enter"||k===" ")&&N.NUEVO()){N.INICIA();return}return oK.apply(this,arguments)};

/* ---------- globo de guía: dibujo de píxeles + una línea ---------- */
var MANO=["....kk......","...kwwk.....","...kwwk.....","...kwwkkk...","...kwwkwwkk.","...kwwkwwkwk","kk.kwwwwwwwk","kwkkwwwwwwwk","kwwkwwwwwwwk",".kwwwwwwwwwk","..kwwwwwwwk.","...kwwwwwwk.","...kddddddk.","...kkkkkkkk."],COL={k:"#07050e",w:"#fffcf0",d:"#ff4fd8"};
function mano(){var c=document.createElement("canvas");c.width=12;c.height=14;var g=c.getContext("2d");MANO.forEach(function(f,y){for(var x=0;x<12;x++)if(COL[f[x]]){g.fillStyle=COL[f[x]];g.fillRect(x,y,1,1)}});return c}
var box=null;
function di(tx,tipo){var OV=document.getElementById("ov");if(!OV)return;if(box)box.remove();box=h("div","guia");if(tipo==="mueve"){var p=h("div","gm");if(TOCA()){p.appendChild(h("i","ga"));p.appendChild(mano())}else"WASD".split("").forEach(function(k){p.appendChild(h("kbd","k"+k,k))});box.appendChild(p)}
 box.appendChild(h("b",null,tx));OV.appendChild(box);try{SFX.play("mover")}catch(e){}}
function calla(){if(box){var b=box;box=null;b.classList.add("out");setTimeout(function(){b.remove()},260)}}
/* pista corta: una sola vez en la vida de cada jugador */
var fila=[],pt=0;N.PISTA=function(id,tx){var s=seen();if(s["p_"+id])return false;s["p_"+id]=1;fila.push(tx);return true};
function pistas(dt){if(pt>0){pt-=dt;if(pt<=0)calla();return}if(!fila.length||box)return;di(fila.shift());pt=4.6}

/* ---------- la guía ---------- */
var oS=N.startRun;N.startRun=function(o){oS.apply(this,arguments);var R=N.R;calla();fila=[];pt=0;G=null;if(!R)return;/* también quien pasó primero por el menú */var g=N.GUIAR||o.stage===0&&N.NUEVO();if(g)seen().tut=1;N.GUIAR=0;if(!g||o.coop||o.daily)return;R.sinBugs=1;R.stTut=0;R.P.spc=0;G={R:R,p:0,t:0,gm:[]}};
function camino(){/* hacia el lado con más calle libre */var R=G.R,P=R.P,m=R.map,mejor=0,ma=0;for(var k=0;k<16;k++){var a=k/16*Math.PI*2,n=0;for(var d=16;d<=150;d+=8){if(m&&!m.free(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d))break;n=d}if(Math.abs(Math.sin(a))<.35)n*=1.15;if(n>mejor){mejor=n;ma=a}}G.a=ma;mejor=Math.min(140,mejor);
 for(var i=0;i<7;i++){var q=34+i*(mejor-34)/6,n0=R.G.length;N.G.drop("gem",P.x+Math.cos(ma)*q,P.y+Math.sin(ma)*q,1);if(R.G.length>n0)G.gm.push(R.G[R.G.length-1])}G.x0=P.x;G.y0=P.y}
function bugs(n,d,abre){var R=G.R,P=R.P,L=[],t=R.S.base[0];for(var i=0;i<n;i++){var a=abre?i/n*Math.PI*2+.2:G.a+(i-(n-1)/2)*.38,e=N.G.spawn(t,P.x+Math.cos(a)*d,P.y+Math.sin(a)*d*(abre?.9:1),{force:1});if(e){e.spd*=abre?.8:.6;e.mod=null;e.ver=1;e.dmg=Math.min(e.dmg,4);L.push(e)}}return L}
function vivos(L){return L.filter(function(e){return!e.dead}).length}
function paso(n){G.p=n;G.t=0}
function guia(dt){var R=G.R,P=R.P;if(N.R!==R||R.over){G=null;calla();return}G.t+=dt;/* la regla de la zona espera a que acabe la guía */if(G.p<5||box)R._rgT=Math.max(R._rgT||26,R.t+3);
 switch(G.p){
 case 0:camino();di(TOCA()?"Arrastra el dedo y sigue las gemas":"Muévete y sigue las gemas","mueve");paso(1);break;
 case 1:var mov=Math.hypot(P.x-G.x0,P.y-G.y0),q=G.gm.filter(function(g){return R.G.indexOf(g)>=0}).length;if(q<=2||mov>120||G.t>26){di("Tu arma dispara sola. Tú esquiva.");G.a=Math.atan2(P.my||0,P.mx||P.face||1);G.L=bugs(3,105);paso(2)}break;
 case 2:if(!vivos(G.L)&&G.t>1.2||G.t>14){di("Junta las gemas que sueltan y subes de nivel");G.L=bugs(5,120,1);G.xp=1;paso(3)}break;
 case 3:/* la primera mejora llega pronto y siempre */if(G.t>5&&!vivos(G.L)&&P.lv<2&&!R.G.length){P.xp=P.xpN}else if(G.t>16&&P.lv<2)P.xp=P.xpN;if(P.lv>=2&&!R.choosing){P.spc=0;G.sp=(R.cnt&&R.cnt.spec)||0;G.L=bugs(14,118,1);di(TOCA()?"¡Te rodearon! Toca ★":"¡Te rodearon! Presiona Espacio");document.body.classList.add("guiaSp");paso(4)}break;
 case 4:if(((R.cnt&&R.cnt.spec)||0)>G.sp||G.t>13){document.body.classList.remove("guiaSp");R.sinBugs=0;di(((R.cnt&&R.cnt.spec)||0)>G.sp?"¡Eso! Se recarga solo. Aguanta hasta que salga el jefe.":"★ es tu especial. Aguanta hasta que salga el jefe.");paso(5)}break;
 case 5:if(G.t>5&&box&&!G.f){G.f=1;calla()}var C=N.STORY&&N.STORY.CH[0];if(C&&!G.r&&G.t>8){G.r=1;N.STORY.toast(C.pre[0])}if(C&&G.r===1&&G.t>21){G.r=2;N.STORY.toast(C.pre[1])}if(G.t>34){if(C)N.STORY.toast(C.pre[2]);G=null}break}}
/* pistas de la partida: solo en las primeras partidas */
var ch=0;function mira(R,dt){ch-=dt;if(ch>0||(N.S.st.runs||0)>6)return;ch=.4;var P=R.P,i;if(P.hp<P.max*.4&&R.t>20)N.PISTA("vida","Poca vida: busca un corazón y aléjate");
 for(i=0;i<R.G.length;i++)if(R.G[i].k==="chest"&&Math.hypot(R.G[i].x-P.x,R.G[i].y-P.y)<220){N.PISTA("cofre","¡Un cofre! Písalo para abrirlo");break}
 if(R.mini&&!R.mini.dead)N.PISTA("mini","Minijefe: sal de lo que marca en el piso");if(R.boss)N.PISTA("jefe","El jefe siempre avisa en el piso antes de pegar")}
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||N.scr!=="game")return;if(R.over||R.won){if(box)calla();if(G){G=null;document.body.classList.remove("guiaSp")}return}if(R.paused||R.choosing||R.storyHold||R.lleg)return;try{if(G)guia(dt);else if(!R.coop){mira(R,dt);pistas(dt)}}catch(e){console.warn("guía",e);R.sinBugs=0;G=null;calla()}};
/* flecha hacia la siguiente gema: baja y sube junto a ella */
var oRn=N.render;N.render=function(){var r=oRn.apply(this,arguments),R=N.R;if(!G||G.R!==R||G.p!==1||R.paused)return r;var P=R.P,b=null,bd=1e9;G.gm.forEach(function(g){if(R.G.indexOf(g)<0)return;var d=Math.hypot(g.x-P.x,g.y-P.y);if(d<bd){bd=d;b=g}});if(!b)return r;var g=N.g,cm=N.MOT?N.MOT.cam(R):[Math.round(R.cam.x),Math.round(R.cam.y)],x=Math.round(b.x)-cm[0],y=Math.round(b.y)-cm[1]-16-[0,1,2,3,2,1][Math.floor(performance.now()/90)%6];
 for(var i=0;i<6;i++){g.fillStyle="#07050e";g.fillRect(x-6+i,y+i-1,13-i*2,2)}for(i=0;i<5;i++){g.fillStyle=i<2?"#fff36b":"#ffb03a";g.fillRect(x-4+i,y+i,9-i*2,1)}return r};
/* al elegir la primera mejora: una línea que dice qué hacer */
var oL=N.levelUp;N.levelUp=function(){var r=oL.apply(this,arguments);try{if(G&&G.p===3){calla();var c=document.querySelector("#ov .lvl p");if(c)c.textContent="Toca la carta que más te guste. La ★ es buena para empezar."}}catch(e){}return r};

/* ---------- después de la primera partida: el menú señala una cosa a la vez ---------- */
var oM=U.SCR.menu;U.SCR.menu=function(u){var r=oM.apply(this,arguments);try{var s=seen(),st=N.S.st;if(!st.runs||st.runs>12)return r;var que=!s.m_taller&&(N.S.chips||0)>=60?["m_taller","Taller","Gasta aquí tus chips: te hacen más fuerte para siempre"]:!s.m_amigos&&st.runs>=2?["m_amigos","Con amigos","Juega con tus cuates: les mandas el enlace y listo"]:null;if(!que)return r;
  setTimeout(function(){if(N.scr!=="menu"||document.querySelector(".newsov"))return;var t=[].filter.call(u.querySelectorAll(".tl"),function(b){var q=b.querySelector("b");return q&&q.textContent===que[1]})[0];if(!t)return;s[que[0]]=1;N.save();t.classList.add("mira");var g=h("div","guiaM",que[2]);t.appendChild(g);t.scrollIntoView({block:"center"});setTimeout(function(){t.classList.remove("mira");g.remove()},9000)},900)}catch(e){}return r};

/* ---------- la radio avanza sola cuando termina de hablar (tocar la adelanta) ---------- */
var st=document.createElement("style");st.textContent=".title button.iniJ{display:block;width:fit-content;margin:22px auto 0;font:34px/1 var(--px);padding:16px 54px;min-height:68px;text-align:center;color:#fff;background:linear-gradient(#ff6fe0 0 50%,#e83cc0 50%)!important;border:3px solid #ffa8ec!important;border-bottom-color:#a0208c;border-right-color:#a0208c;box-shadow:0 0 0 4px #07050e,0 6px 0 4px #07050e,0 0 30px #ff4fd888;text-shadow:0 3px 0 #7a1470;clip-path:none;animation:iniJ 1.4s steps(5) infinite}@keyframes iniJ{50%{transform:translateY(-4px)}}.iniB{display:flex;gap:10px;justify-content:center;margin-top:14px}.iniB button{font-size:14px;padding:8px 14px;min-height:46px;width:142px;text-align:center}"
+".guia{position:fixed;left:0;right:0;margin:0 auto;width:fit-content;top:21%;display:flex;align-items:center;gap:12px;background:#120a26f0;border:3px solid #2cf5ff;box-shadow:0 0 0 3px #07050e,0 0 22px #2cf5ff55;padding:10px 16px;max-width:min(460px,86vw);pointer-events:none;z-index:7;animation:giE .22s steps(4) both}.guia b{font:18px/1.25 var(--px);color:#fff;text-shadow:0 2px 0 #07050e}.guia.out{animation:giS .24s steps(4) both}"
+"@keyframes giE{0%{transform:translateY(-14px) scale(.9);opacity:0}}@keyframes giS{100%{transform:translateY(-10px);opacity:0}}"
+".gm{position:relative;width:74px;height:54px;flex:none}.gm canvas{position:absolute;left:19px;top:8px;width:36px;height:42px;image-rendering:pixelated;animation:giM 1.7s steps(12) infinite}.gm .ga{position:absolute;left:13px;top:2px;width:46px;height:46px;border:3px dashed #2cf5ff88;border-radius:50%}@keyframes giM{0%,100%{transform:translate(0,0)}25%{transform:translate(17px,-5px)}50%{transform:translate(2px,8px)}75%{transform:translate(-17px,-3px)}}"
+".gm kbd{position:absolute;width:22px;height:22px;font:14px/20px var(--px);text-align:center;color:#fff;background:#2a1a4e;border:2px solid #7a5ad0;animation:giK 1.6s steps(1) infinite}.gm .kW{left:26px;top:2px}.gm .kA{left:1px;top:28px;animation-delay:.4s}.gm .kS{left:26px;top:28px;animation-delay:.8s}.gm .kD{left:51px;top:28px;animation-delay:1.2s}@keyframes giK{0%{background:#2cf5ff;color:#07050e}25%{background:#2a1a4e;color:#fff}}"
+"body.guiaSp #hud .spc{animation:giP .7s steps(4) infinite;z-index:8}@keyframes giP{0%,100%{box-shadow:0 0 0 0 #fff36b}50%{box-shadow:0 0 0 12px #fff36b66;transform:scale(1.12)}}"
+".tl.mira{outline:3px solid #fff36b;outline-offset:2px;position:relative;z-index:4;animation:giT 1s steps(3) infinite}@keyframes giT{50%{outline-color:#ff4fd8}}.guiaM{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%);width:max-content;max-width:190px;background:#fff36b;color:#1b1230;font:14px/1.25 var(--px);padding:8px 10px;border:3px solid #07050e;pointer-events:none;z-index:9;white-space:normal}.guiaM::after{content:'';position:absolute;left:50%;top:100%;margin-left:-7px;border:7px solid transparent;border-top-color:#fff36b}";document.head.appendChild(st);
})(N);
