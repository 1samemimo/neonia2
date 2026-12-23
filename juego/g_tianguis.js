/* NEONIA · El tianguis de Doña Chela (idea de Brotato y del mercader de Vampire Survivors, a la mexicana).
   A los 3:20 y a los 6:40 se pone un puesto en la calle. Métete a su toldo y gasta los chips DE ESTA PARTIDA
   (los que se convierten en chips del menú al final). Decisión real: poder ahora o chips para el taller.
   El puesto dura 45 s y lo marcan una flecha y un aviso de Radio Faro. */
(function(N){"use strict";
var T={};N.TIANG=T;var TAU=Math.PI*2;
function rnd(a,b){return a+Math.random()*(b-a)}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function radio(t){if(N.STORY&&N.STORY.toast)N.STORY.toast(["op",t])}
function playable(R){return R&&R.P&&!R.won&&!R.over&&!R.boss&&!R.inf&&!(R.S&&(R.S.id==="badbuncio"||R.S.id==="mia"||R.S.id==="saul"))}
function spot(d0,d1){var R=N.R,P=R.P,m=R.map;for(var i=0;i<16;i++){var a=Math.random()*TAU,d=rnd(d0,d1),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.75;if(m){x=Math.max(40,Math.min(m.W-40,x));y=Math.max(40,Math.min(m.H-40,y));if(m.free&&!m.free(x,y))continue}return[x,y]}return[P.x+d0,P.y]}
var ITEMS={
 taco:{n:"Tacos de canasta",d:"Curas 40 % de tu vida.",c:"#ff8a1f",p:18,ok:function(R){return R.P.hp<R.P.max*.95},go:function(R){var P=R.P;P.hp=Math.min(P.max,P.hp+P.max*.4);N.G.burst(P.x,P.y-16,"#3dff7a",12);SFX.play("curar")}},
 horchata:{n:"Agua de horchata",d:"+1 cambio y +1 destierro en las cartas de nivel.",c:"#e8e2ff",p:16,go:function(R){R.rer=(R.rer||0)+1;R.banN=(R.banN==null?2:R.banN)+1}},
 llave:{n:"Llave de cruz",d:"Sube un nivel a tu arma más baja.",c:"#8ff0ff",p:32,ok:function(R){return R.P.w.some(function(w){return w.lv<8})},go:function(R){var w=R.P.w.filter(function(q){return q.lv<8}).sort(function(a,b){return a.lv-b.lv})[0];if(w){N.applyChoice({k:"w",id:w.id,lv:w.lv+1});N.toast("Llave de cruz",N.WEAP[w.id].n+" sube a nivel "+w.lv)}}},
 estampita:{n:"Estampita de la suerte",d:"+1 nivel a una de tus pasivas (o una nueva si tienes espacio).",c:"#ffd23c",p:30,ok:function(R){return pasOpts(R).length>0},go:function(R){var L=pasOpts(R),id=L[Math.floor(Math.random()*L.length)];if(id){N.applyChoice({k:"p",id:id});N.toast("Estampita",N.PASS[id].n+" sube")}}},
 billete:{n:"Billete de Lotería",d:"El gritón te canta una carta extra ahora mismo.",c:"#ff4fd8",p:55,ok:function(R){return !!(N.LOT&&R.lot&&R.lot.has.length<6)},go:function(R){setTimeout(function(){if(N.LOT&&N.R===R)N.LOT.offer()},350)}},
 chicle:{n:"Chicle de menta",d:"+25 % de daño y de velocidad por 30 s.",c:"#3dff7a",p:12,go:function(R){if(N.CITY)N.CITY.buff("chicle",{n:"Chicle de menta",c:"#3dff7a",t:30,m:{dmg:1.25,spd:1.25}})}},
 iman:{n:"Imán de refri",d:"Todas las gemas del mapa vienen a ti y recoges el triple de lejos por 25 s.",c:"#3a7bff",p:10,go:function(R){(R.G||[]).forEach(function(q){if(q.k==="gem")q.fly=1});if(N.CITY)N.CITY.buff("imanrefri",{n:"Imán de refri",c:"#3a7bff",t:25,m:{mag:3}})}}};
T.ITEMS=ITEMS;
function pasOpts(R){var P=R.P,np=Object.keys(P.pas).length;return Object.keys(N.PASS).filter(function(id){var l=P.pas[id]||0;if(id==="reg"&&!(R.rk&&R.rk.heal))return false;if(id==="poema")return false;return l<5&&(l>0||np<6)})}
function price(R,k){if(N.LORE&&N.LORE.casa&&N.LORE.casa(R))return 0;return Math.round(ITEMS[k].p*(1+R.t/500)*(R.tk&&R.tk.tdisc||1))}
function S(){var R=N.R;if(!R.tg)R.tg={at:[200,400],st:null,n:0};return R.tg}
T.tick=function(dt){var R=N.R;if(!R||!R.P||R.paused||R.choosing)return;var s=S(),P=R.P;
 if(!s.st&&s.at.length&&R.t>=s.at[0]&&playable(R)&&!(R.mini&&!R.mini.dead)&&(!N.RITMO||N.RITMO.libre(R,25))){s.at.shift();var p=spot(100,140);s.st={x:p[0],y:p[1],life:45,in:0,used:0};SFX.play("silbato",{gap:.5});radio(["Doña Chela puso su puesto cerca. Pasa a gastar tus chips.","Se armó el tianguis: hay tacos, horchata y cosas raras. Corre.","Puesto de Doña Chela a la vista. Dura poquito."][Math.floor(Math.random()*3)])}
 var t=s.st;if(!t)return;if(t.used){t.used-=dt;if(t.used<=0)s.st=null;return}t.life-=dt;if(t.life<=0||R.boss){s.st=null;radio("Doña Chela ya levantó el puesto.");return}
 var inside=Math.abs(P.x-t.x)<20&&P.y>t.y-8&&P.y<t.y+14;if(inside){t.in+=dt;if(t.in>.35&&!document.querySelector("#ov .tgx,#ov .lotx,#ov .lvl,#ov .antx,#ov .chestov")){open();t.used=1.2}}else t.in=0};
function open(){var R=N.R,OV=document.getElementById("ov");if(!OV)return;R.paused=true;SFX.duck(true);SFX.play("cofre");var s=S();s.n++;
 var keys=Object.keys(ITEMS).filter(function(k){return !ITEMS[k].ok||ITEMS[k].ok(R)}).sort(function(){return Math.random()-.5}).slice(0,4);
 var d=document.createElement("div");d.className="res tgx";d.innerHTML="<h2>Tianguis de Doña Chela</h2><p class='sub'>“"+(N.LORE&&N.LORE.chela?N.LORE.chela(R):"Pásele, pásele, ¿qué le damos?")+"” · Pagas con los chips de esta partida.</p>";
 var bal=document.createElement("div");bal.className="tgbal";d.appendChild(bal);var row=document.createElement("div");row.className="tgr";d.appendChild(row);
 function upd(){bal.innerHTML="Tus chips de la partida: <b>"+Math.floor(R.chips||0)+"</b>";[].forEach.call(row.querySelectorAll(".tgc"),function(b){var k=b.dataset.k,pr=price(R,k),can=(R.chips||0)>=pr&&!b.dataset.sold&&(!ITEMS[k].ok||ITEMS[k].ok(R));b.classList.toggle("no",!can);b.querySelector(".pr").textContent=b.dataset.sold?"Vendido":pr+" chips"})}
 keys.forEach(function(k,i){var I=ITEMS[k],b=document.createElement("button");b.type="button";b.className="nav tgc";b.dataset.k=k;b.style.setProperty("--c",I.c);b.innerHTML="<i></i><b>"+I.n+"</b><span>"+I.d+"</span><em class='pr'></em><small>"+(i+1)+"</small>";
  if(N.icoUI)b.insertBefore(N.icoUI({k:"o",id:k==="llave"?"crucet":k},64),b.children[1]);b.onclick=function(){var pr=price(R,k);if(b.dataset.sold)return;if((R.chips||0)<pr||(I.ok&&!I.ok(R))){SFX.play("bloqueado");return}R.chips-=pr;b.dataset.sold=1;if(N.LORE&&N.LORE.compro)N.LORE.compro(R);SFX.play("chip");I.go(R);upd();if(k==="billete")close()};row.appendChild(b)});
 var leave=document.createElement("button");leave.type="button";leave.className="nav tgl";leave.textContent="Seguir peleando";leave.onclick=close;d.appendChild(leave);
 function close(){if(!d.isConnected)return;d.remove();R.paused=false;SFX.duck(false);SFX.play("confirmar");if(R.P)R.P.inv=Math.max(R.P.inv||0,.8)}
 d._pick=function(i){var bs=row.querySelectorAll(".tgc");if(bs[i])bs[i].click()};d._close=close;OV.appendChild(d);upd();setTimeout(function(){var f=row.querySelector(".tgc:not(.no)")||leave;f.focus({preventScroll:true})},60)}
T.open=open;
var oKey=N.onKey;N.onKey=function(k,e){var OV=document.getElementById("ov"),m=OV&&OV.querySelector(".tgx");if(m){if(k>="1"&&k<="4"){m._pick(+k-1);return}if(k==="escape"){m._close();return}
 if(k==="arrowleft"||k==="arrowright"||k==="a"||k==="d"||k==="arrowup"||k==="arrowdown"||k==="w"||k==="s"){var bs=[].slice.call(m.querySelectorAll(".tgc,.tgl")),i=bs.indexOf(document.activeElement),dir=(k==="arrowleft"||k==="a"||k==="arrowup"||k==="w")?-1:1;bs[(i+dir+bs.length)%bs.length].focus();return}
 if(k==="enter"||k===" "){if(document.activeElement&&m.contains(document.activeElement))document.activeElement.click();return}return}return oKey.apply(this,arguments)};
/* puesto en pixel nativo (32×30): toldo a rayas, mesa con fruta y la silueta de Doña Chela */
function stall(g,x,y,t,used){var a=used?.45:1;g.globalAlpha=a;px(g,x-17,y+1,34,3,"rgba(0,0,0,.35)");
 px(g,x-15,y-20,1,21,"#4e3020");px(g,x+14,y-20,1,21,"#4e3020");
 for(var i=0;i<32;i++){var c=Math.floor((i+Math.floor(t*2)*0)/4)%2?"#ffd23c":"#ff4f8a";px(g,x-16+i,y-26,1,6,c);px(g,x-16+i,y-20,1,1,i%4<2?"#c0306a":"#c09020")}
 for(var j=0;j<8;j++)px(g,x-16+j*4,y-19,2,2,j%2?"#ffd23c":"#ff4f8a");px(g,x-16,y-27,32,1,"#1b1230");
 /* Doña Chela */px(g,x-3,y-15,6,6,"#1b1230");px(g,x-2,y-14,4,4,"#c98a62");px(g,x-3,y-16,6,2,"#3a2a58");px(g,x-4,y-9,8,6,"#ff8a1f");px(g,x-4,y-9,8,1,"#1b1230");
 /* mesa */px(g,x-14,y-6,28,6,"#1b1230");px(g,x-13,y-5,26,4,"#9a6038");px(g,x-13,y-5,26,1,"#c8743a");
 var F=["#3dbb5a","#ff4f5e","#ffd23c","#ff8a1f","#9b5cff"];for(var k=0;k<6;k++){px(g,x-12+k*4,y-8,3,2,F[k%5]);px(g,x-12+k*4,y-8,1,1,"#ffffff")}
 px(g,x-14,y,1,1,"#1b1230");px(g,x+13,y,1,1,"#1b1230");
 if(!used&&typeof ST!=="undefined"&&Math.floor(t*2)%2)ST.txt(g,"$",x+10,y-15,"#ffd23c");g.globalAlpha=1}
function arrow(g,x,y,col,t){var R=N.R,cam=R.cam;if(!cam)return;var LW=N.LW,LH=N.LH,m=12;if(x>cam.x+m&&x<cam.x+LW-m&&y>cam.y+m&&y<cam.y+LH-m)return;
 var cx=cam.x+LW/2,cy=cam.y+LH/2,dx=x-cx,dy=y-cy,s=Math.min((LW/2-m)/Math.abs(dx||1e-3),(LH/2-m)/Math.abs(dy||1e-3)),ax=Math.round(cx+dx*s),ay=Math.round(cy+dy*s),a=Math.atan2(dy,dx),bl=Math.floor(t*4)%2;
 for(var k=0;k<5;k++){var w=5-k;for(var j=-w;j<=w;j++){var ox=Math.round(Math.cos(a)*k-Math.sin(a)*j*.6),oy=Math.round(Math.sin(a)*k+Math.cos(a)*j*.6);px(g,ax+ox,ay+oy,1,1,bl?col:"#ffffff")}}}
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);var R=N.R;if(!R||!R.tg||!R.tg.st)return;var st=R.tg.st;
 if(!tp){var r=24,x=Math.round(st.x),y=Math.round(st.y)+4;g.fillStyle="rgba(255,210,60,.35)";for(var i=0;i<40;i++){if((i+Math.floor(t*6))%3===0)continue;var a=i/40*TAU;px(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.45,1,1)}return}
 stall(g,Math.round(st.x),Math.round(st.y),t,st.used>0);if(!st.used){arrow(g,st.x,st.y-10,"#ffd23c",t);if(st.life<10&&Math.floor(t*4)%2&&typeof ST!=="undefined")ST.txt(g,String(Math.ceil(st.life)),Math.round(st.x)-3,Math.round(st.y)-36,"#ff4f5e")}};
var oLI=N.LITE;N.LITE=function(hole){if(oLI)oLI.apply(this,arguments);var R=N.R;if(R&&R.tg&&R.tg.st)hole(R.tg.st.x,R.tg.st.y-12,40,.7)};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(R&&N.scr==="game"&&!(R.stop>0))T.tick(dt)};
})(N);
