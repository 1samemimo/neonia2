/* NEONIA · Ritmo de partida: menos letreros, más bugs
   Sale de la auditoría del 21 dic 2026 (2 partidas medidas): 10 a 11.5 avisos por minuto, el Tragabits se comía la horda
   y al minijefe, y los minutos 6 a 9 eran los más vacíos.
   1. Un solo aviso a la vez, con fila corta y prioridad.   2. Logros y maestría se cuentan al final, no a media pelea.
   3. Un suceso grande a la vez (N.RITMO.libre).            4. Mínimo de bugs vivos que sube cada minuto.
   5. El minijefe llega con su propia gente y los demás huyen.   6. La antena ya no pausa: pisas el círculo que quieras. */
(function(N){"use strict";
var TAU=Math.PI*2,RT=N.RITMO={},OV=document.getElementById("ov");
function vivoMini(R){return R&&R.mini&&!R.mini.dead}
/* ---------- 3 · un suceso grande a la vez ---------- */
RT.libre=function(R,gap){if(!R)return false;if(R.t<(R.bigT||0)+(gap||30)||vivoMini(R))return false;R.bigT=R.t;return true};
/* ---------- 4 · mínimo de bugs vivos ---------- */
var MIN=[9,17,30,44,58,71,82,92,100,108];
RT.vivos=function(R,t){var n=0;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(!e.dead&&(!t||e.t===t))n++}return n};
RT.falta=function(R){if(R.t<12||R.arena||R.tut)return 0;if(R.rtT==null||R.t-R.rtT>.5||R.t<R.rtT){R.rtT=R.t;R.rtN=RT.vivos(R)}
 var m=Math.min(9,R.t/60),i=Math.floor(m),lo=MIN[i],hi=MIN[Math.min(9,i+1)],mn=(lo+(hi-lo)*(m-i))*(vivoMini(R)?.35:1)*(R.ad&&R.ad.br>0?.6:1)*(R.lowfx?.75:1)*(N.DIF?N.DIF.oleada():1);
 return Math.max(0,Math.min(14,(mn-R.rtN)*.45))};
/* tope suave: con la pantalla llena salen menos, para que no sea injusto ni pese en el celular */
RT.tope=function(R){var n=R.rtN||0;return n>200?.15:n>175?.4:n>150?.7:1};
/* ---------- 5 · la gente de cada minijefe ---------- */
var GENTE={megaEmb:["embestidor","embestidor","cono"],gelaton:["gelatin","gelatin","mini"],reina:["zumbi"],fortaleza:["torniquete","boleto"],ventanota:["cursor","spam","fragmento"],toro:["patito","algodon","globo"],alebrije:["calaverita","vela"],rudo:["luchadorcito"],montacargas:["masa","tortilla"],trajinera:["ajolotito","mosco"],mascota:["balon","porrista"],jaguar:["jaguarcito","glifo"],dron:["nanobot","probeta"],torre:["chispa","foco"],eco:["fragmento"],mariachi:["calaverita","vela"],rataMetro:["rata"],pinatero:["globo","algodon"]};
var GB={apagador:["chispa","foco","fantasmin"]};
RT.GENTE=GENTE;RT.gente=function(b){return GENTE[b]||null};
var BO=N.BOSS,G=N.G;
var oSp=BO.spawn;BO.spawn=function(id,mini){var R=N.R,e=oSp.apply(this,arguments);if(e&&R&&!R.mirror&&(mini&&GENTE[id]||GB[id])){var L=mini?GENTE[id]:GB[id];
  /* los demás bugs le tienen miedo: salen corriendo y se pierden fuera de la pantalla */
  R.E.forEach(function(q){if(q===e||q.dead||q.boss||q.mini||q.elite||L.indexOf(q.t)>=0)return;q.fear=Math.max(q.fear||0,5);q.huye=1});
  for(var i=0;i<5;i++){var a=i/5*TAU,f=G.spawn(L[i%L.length],e.x+Math.cos(a)*34,e.y+Math.sin(a)*24,{force:1});if(f)f.mod=null}}return e};
var oGS=G.spawn;G.spawn=function(t,x,y,o){var R=N.R;if(R&&!R.mirror&&!(N.SH&&N.SH.allow)&&!(o&&(o.boss||o.mini))){var L=vivoMini(R)?GENTE[R.mini.bid]:R.boss&&!R.boss.dead?GB[R.boss.bid]:null;if(L&&L.indexOf(t)<0&&N.EST&&N.EST[t])t=L[Math.floor(Math.random()*L.length)]}return oGS.call(this,t,x,y,o)};
/* ---------- 1 · avisos: uno a la vez ---------- */
var Q=[],cur=null,curEnd=0,quiet=0;
function combate(R){return R&&(R.boss&&!R.boss.dead||vivoMini(R))}
function show(b){if(cur&&cur.isConnected)cur.remove();var e=document.createElement("div");e.className="ban";var t=document.createElement("b"),d=document.createElement("span");t.innerHTML=b.t;d.innerHTML=b.d||"";e.appendChild(t);e.appendChild(d);OV.appendChild(e);cur=e;N.banT=Date.now();var len=(b.t+b.d).length,ms=Math.min(3000,1500+len*16);curEnd=performance.now()+ms;setTimeout(function(){e.classList.add("out")},ms);setTimeout(function(){e.remove()},ms+450)}
N.banner=function(t,d){var R=N.R,b={t:String(t==null?"":t),d:String(d==null?"":d),at:performance.now(),p:combate(R)?1:2};if(N.banMudo>performance.now()&&N.scr==="game")return;if(document.querySelector("#ov .res:not(.infask)"))return;/* ya se acabó la partida: nada tapa los resultados */N.banT=Date.now();if(N.scr!=="game"||!R){show(b);return}
 if(Q.length&&Q[Q.length-1].t===b.t)return;if(cur&&cur.isConnected&&cur.firstChild&&cur.firstChild.innerHTML===b.t&&performance.now()<curEnd)return;
 if(performance.now()>=curEnd-250&&!Q.length){show(b);return}Q.push(b);Q.sort(function(a,c){return a.p-c.p||a.at-c.at});if(Q.length>2)Q.length=2};
/* letrero que no espera su turno (retos de jefe) y, si se pide, calla a los demás un rato */
N.bannerYa=function(t,d,mudo){Q.length=0;N.banMudo=0;show({t:String(t),d:String(d||""),at:performance.now(),p:0});N.banMudo=mudo?performance.now()+mudo*1000:0};
var bA={t:0,v:0};N.banAbajo=function(){var n=performance.now();if(n-bA.t>220){bA.t=n;bA.v=cur&&cur.isConnected&&!cur.classList.contains("out")?cur.getBoundingClientRect().bottom:0;if(bA.v>innerHeight*.6)bA.v=0}return bA.v};
/* ---------- 2 · logros al final ---------- */
var inU=0,oUn=N.unlock;N.unlock=function(){inU++;try{return oUn.apply(this,arguments)}finally{inU--}};
var oT=N.toast;N.toast=function(t,d){var R=N.R;if(N.scr==="game"&&R&&!R.shown&&!R.tut){var s=String(t);if(inU||/^Maestría/.test(s)){(R.fin||(R.fin=[])).push([s.replace(/^\S*🏆\s*/u,"").replace("🏆","").trim(),String(d||"")]);return}if(/^Familia /.test(s))return}return oT.apply(this,arguments)};
var oR=N.results;N.results=function(win){var R=N.R,L=R&&R.fin,first=R&&!R.shown,r=oR.apply(this,arguments);try{if(first&&L&&L.length){var box=OV.querySelector(".res.win,.res.lose,.res");if(box&&!box.querySelector(".finl")){var el=document.createElement("div");el.className="finl";el.innerHTML="<b>Lo que lograste en esta partida</b>";var ul=document.createElement("div");ul.className="fing";L.slice(0,8).forEach(function(q){var c=document.createElement("div");c.innerHTML="<i>🏆</i><span><b></b><small></small></span>";c.querySelector("span b").textContent=q[0];c.querySelector("small").textContent=q[1];ul.appendChild(c)});if(L.length>8){var m=document.createElement("small");m.textContent="y "+(L.length-8)+" más en Logros";el.appendChild(ul);el.appendChild(m)}else el.appendChild(ul);var row=box.querySelector(".rrow");if(row&&row.parentNode)row.parentNode.insertBefore(el,row);else box.appendChild(el)}}}catch(e){console.warn(e)}return r};
/* ---------- 6 · antena sin pausa ---------- */
RT.antena=function(a,FREQ,C){var R=N.R,ks=Object.keys(FREQ).sort(function(){return Math.random()-.5}).slice(0,3);R.fq={x:a.x,y:a.y+4,t:12,L:ks.map(function(k,i){var an=-Math.PI/2+(i-1)*2.1;return{k:k,F:FREQ[k],x:a.x+Math.cos(an+Math.PI)*46*(i===1?0:1)+(i===0?-46:i===2?46:0)*(i===1?0:.2),y:a.y+(i===1?44:-6)}}),C:C};SFX.play("cofre");N.banner("Antena hackeada","Pisa el círculo de la frecuencia que quieras")};
var px=function(g,x,y,w,h){g.fillRect(Math.round(x),Math.round(y),w,h)};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||N.scr!=="game"){Q.length=0;return}var now=performance.now();
 while(Q.length&&now-Q[0].at>(Q[0].p===1?6000:3500))Q.shift();if(Q.length&&now>=curEnd-200&&!R.paused)show(Q.shift());
 if(R.paused||R.choosing||!R.P)return;var P=R.P,i;
 if(!R.mirror&&(vivoMini(R)||R.huyA)){R.huyA=0;for(i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||!q.huye)continue;R.huyA=1;if(!vivoMini(R)){q.huye=0;q.fear=0;continue}q.fear=2;if(Math.abs(q.x-P.x)>N.LW*.62||Math.abs(q.y-P.y)>N.LH*.6)q.dead=1}}
 var f=R.fq;if(f){f.t-=dt;var got=null;f.L.forEach(function(o){if(Math.hypot(P.x-o.x,(P.y-o.y)*1.5)<15)got=o});if(!got&&f.t<=0)got=f.L[1];if(got){f.C.buff(got.k,got.F);SFX.play("elegir");G.burst(got.x,got.y-6,got.F.c,22);G.ring&&G.ring(got.x,got.y,34,got.F.c,.4);R.fq=null}}};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,top){if(oDA)oDA.apply(this,arguments);var R=N.R,f=R&&R.fq;if(!f||typeof ST==="undefined")return;
 f.L.forEach(function(o,i){var x=Math.round(o.x),y=Math.round(o.y),r=15,c=o.F.c;if(!top){g.globalAlpha=.22;g.fillStyle=c;for(var dy=-9;dy<=9;dy++){var w=Math.floor(Math.sqrt(Math.max(0,1-dy*dy/81))*r);px(g,x-w,y+dy,w*2+1,1)}g.globalAlpha=1;for(var j=0;j<36;j++){if((j+Math.floor(t*9))%4===0)continue;var a=j/36*TAU;px(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.6,2,1)}
   /* tiempo que queda */if(f.t<4&&Math.floor(t*6)%2)return}
  else{var b=Math.round(Math.sin(t*3+i)*1.5),yy=y-13+b;g.fillStyle="#1b1230";px(g,x-5,yy-5,11,11);g.fillStyle=c;px(g,x-4,yy-4,9,9);g.fillStyle="#ffffff";px(g,x-3,yy-3,2,1);g.fillStyle="#1b1230";px(g,x-2,yy+1,1,2);px(g,x,yy-1,1,4);px(g,x+2,yy-2,1,5);
   var L=String(o.F.n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase(),wd=L.length*4;ST.txt(g,L,x-Math.round(wd/2)+1,y+13,"#0b0726");ST.txt(g,L,x-Math.round(wd/2),y+12,"#ffffff")}})};
/* ---------- un lugar fijo para cada cosa ---------- */
var hT=0;setInterval(function(){if(N.scr!=="game")return;var H=document.getElementById("hud"),ws=H&&H.querySelector(".ws"),bf=H&&H.querySelector(".bufs");if(ws&&bf&&bf.firstChild){var b=ws.getBoundingClientRect().bottom+6;if(Math.abs(b-hT)>1){hT=b;bf.style.top=Math.round(b)+"px"}}
 var R=N.R,bo=R&&R.boss&&!R.boss.dead,am=bo&&/^(badbuncio|mia|saul)$/.test(R.boss.bid);document.body.classList.toggle("medidor",!!am);document.body.classList.toggle("enJefe",!!bo)},400);
var st=document.createElement("style");st.textContent=[
"#ov .stToast.chico p{display:none}#ov .stToast.chico{width:auto!important;padding:5px 10px!important;opacity:.9}#ov .stToast.chico canvas{width:24px!important;height:24px!important}#hud .dif{display:none!important}body.enJefe #ov .ban{top:calc(58px + env(safe-area-inset-top,0px))!important;padding:3px 26px 4px!important;max-width:min(560px,86vw)}body.enJefe #ov .ban b{font-size:17px!important;line-height:1.1}body.enJefe #ov .ban span{font-size:12.5px!important;line-height:1.25}@media(max-width:620px){body.enJefe #ov .ban{top:calc(84px + env(safe-area-inset-top,0px))!important;min-width:min(290px,76vw)}}"+
/* celular acostado: el letrero se va a la esquina de abajo a la izquierda, para no taparle la cara al jefe */
"@media(max-height:480px) and (orientation:landscape){body.enJefe #ov .ban{top:auto!important;bottom:calc(104px + env(safe-area-inset-bottom,0px))!important;left:calc(8px + env(safe-area-inset-left,0px))!important;transform:none!important;text-align:left!important;max-width:min(230px,30vw)!important;min-width:0!important;padding:5px 12px 6px!important;background:#1b1230e0!important;border-left:3px solid #ffd23c;animation:none!important}}",
/* racha: chica, arriba, junto a las bajas */
".stk{left:auto!important;right:calc(14px + env(safe-area-inset-right,0px))!important;top:calc(66px + env(safe-area-inset-top,0px))!important;bottom:auto!important;transform:none!important;padding:2px 7px 5px!important;gap:5px!important;background:#0b0818aa!important;box-shadow:none!important;border-width:1px!important}.stk span{font-size:10px!important}.stk b{font-size:14px!important}body:has(#hud .tmhud:not(:empty)) .stk{display:none!important}",
"@media (max-height:480px){.stk{top:calc(58px + env(safe-area-inset-top,0px))!important}}",
".finl{margin:12px auto;max-width:560px;text-align:left}.finl>b{display:block;font:600 14px var(--px);color:#ffd23c;margin-bottom:8px}.finl>small{color:#a59cd0;font-size:12px}.fing{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:6px}.fing>div{display:flex;gap:8px;align-items:center;background:#1b1444;padding:7px 9px;box-shadow:0 0 0 2px #b08a1c}.fing i{font-style:normal;font-size:24px;line-height:1}.fing span b{display:block;font:600 13px var(--px);color:#fff}.fing small{color:#cfc6ff;font-size:11.5px;line-height:1.25;display:block}"
].join("\n");document.head.appendChild(st);
})(N);
