/* NEONIA · Cápsulas 2.0: que tirar SIRVA (investigado en HoloCure, Genshin/Star Rail, Brawl Stars y Marvel Snap).
   · Fama de héroe (como los rangos G de HoloCure): cada Estampa de un héroe que tienes sube su Fama (máx. 10).
     Cada rango: +2 de vida, +1 % de daño y +1 % de velocidad en sus partidas. Rango 6: especial 10 % más rápido.
     Rango 10: +1 cambio de cartas y nombre dorado. Los repetidos ya no son "nada": siempre hacen más fuerte a alguien.
   · Fragmentos: las estampas de héroes que NO tienes son fragmentos; con 5 lo desbloqueas.
   · Máquina destacada de la semana: 2 héroes con 50 % de las estampas. Rota cada semana y todos regresan (sin presión).
   · Estrellitas (como Starglitter de Genshin o las Tears de HoloCure): cada tirada da 1. Se cambian por lo que TÚ elijas.
   · Cartas doradas de Lotería: si tienes la dorada, esa carta te da además +8 % de daño cuando la eliges.
   · Garantías visibles: épico o mejor cada 10; legendario seguro a las 60 y probabilidad creciente desde la 45.
   · Una tirada gratis cada día. Todo se gana jugando; nada cuesta dinero real. */
(function(N){"use strict";
var G=N.GACHA;if(!G)return;var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR,SH=N.SHOP,X=N.X;
function n(v){return(+v||0).toLocaleString("es-MX")}
function S(){var g=G.S();if(g.st==null)g.st=0;if(g.day==null)g.day="";return g}
function FA(){return N.S.fama||(N.S.fama={})}
function FR(){return N.S.frag||(N.S.frag={})}
function GO(){return N.S.gold||(N.S.gold={})}
function hn(id){return typeof CH!=="undefined"&&CH.D[id]?CH.D[id].n:id}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function pool(){return N.HEROES.filter(function(H){return H.price!==-2})}
function today(){return X&&X.today?X.today():new Date().toDateString()}
var RAR=[{id:"c",n:"Común",st:"★",col:"#a8a2c8",p:.55},{id:"r",n:"Raro",st:"★★",col:"#2cf5ff",p:.33},{id:"e",n:"Épico",st:"★★★",col:"#b07aff",p:.10},{id:"l",n:"Legendario",st:"★★★★",col:"#ffd23c",p:.02}];
G.RAR=RAR;var PE=10,PL=60,SOFT=45;
/* ---------- Fama ---------- */
G.rank=function(id){return Math.min(10,FA()[id]||0)};
G.famaTxt=function(id){var r=G.rank(id);if(!r)return"Fama 0: consigue estampas en las Cápsulas para hacerlo más fuerte.";return"Fama "+r+"/10: +"+(r*2)+" de vida, +"+r+" % de daño y de velocidad"+(r>=6?", especial 10 % más rápido":"")+(r>=10?", +1 cambio y nombre dorado":"")+"."};
var oSR=N.startRun;N.startRun=function(o){var r=oSR.apply(this,arguments),R=N.R;try{if(R&&R.P){var P=R.P,k=G.rank(P.id);if(k>0){P.max+=2*k;P.hp+=2*k;if(N.CITY)N.CITY.buff("fama",{n:"Fama "+k,c:"#ffd23c",t:1e9,m:{dmg:1+.01*k,spd:1+.01*k}});if(k>=6)P.spcCD=(P.spcCD||20)*.9;if(k>=10)R.rer=(R.rer||0)+1}}}catch(e){}return r};
/* ---------- semana destacada ---------- */
function week(){return Math.floor((Date.now()/864e5+3)/7)}
G.featured=function(w){var L=pool().map(function(H){return H.id}),k=((w==null?week():w)*2)%L.length;return[L[k],L[(k+1)%L.length]]};
/* ---------- premios ---------- */
function stamp(banner){var F=G.featured(),L=pool().map(function(H){return H.id});return banner==="dest"&&Math.random()<.5?pick(F):pick(L)}
function giveStamp(id,q){var s=N.S,out;if(s.owned[id]){var a=FA()[id]||0,b=Math.min(10,a+q),over=a+q-b;FA()[id]=a+q;if(over>0)S().st+=over*3;out="Estampa de "+hn(id)+(q>1?" ×"+q:"")+" · Fama "+Math.min(10,a)+" → "+b+(over>0?" (máximo: +"+over*3+" estrellitas)":"")}
 else{var f=(FR()[id]||0)+q;FR()[id]=f;if(f>=5){s.owned[id]=1;FR()[id]=f-5;out="¡Desbloqueaste a "+hn(id)+" con 5 fragmentos!";if(N.unlock)N.unlock("fragmentos")}else out="Fragmento de "+hn(id)+(q>1?" ×"+q:"")+" · "+f+"/5 para desbloquearlo"}
 return out}
function cosmeticLeft(){var s=N.S,SS=SH.S(),L=[];N.TRAILS.forEach(function(t){if(t.p&&!SS.trails[t.id])L.push({k:"trail",id:t.id})});["cazabugs","noctambulo","tianguis"].forEach(function(t){if(!SS.titles[t])L.push({k:"title",id:t})});return L}
function skinLeft(){var s=N.S,L=[];N.HEROES.forEach(function(H){if(!s.owned[H.id])return;for(var j=1;j<=3;j++)if(!X.skinOwned(H.id,j))L.push([H.id,j])});return L}
function goldLeft(){return N.LOT?N.LOT.CARDS.filter(function(c){return!GO()[c.id]}):[]}
function prize(r,banner){var s=N.S,SS=SH.S();
 if(r==="c")return Math.random()<.55?{k:"chips",v:60+Math.floor(Math.random()*7)*10}:{k:"boost",id:pick(N.BOOSTS).id,q:1};
 if(r==="r"){var x=Math.random(),cl=cosmeticLeft();if(x<.6)return{k:"stamp",id:stamp(banner),q:1};if(x<.75&&cl.length)return pick(cl);return{k:"boost",id:pick(N.BOOSTS).id,q:2}}
 if(r==="e"){var y=Math.random(),sk=skinLeft(),gl=goldLeft(),up=(N.TALLER||[]).filter(function(u){return!u.cap&&!u.req&&(N.S.up[u.id]||0)<u.max});
  if(y<.38)return{k:"stamp",id:stamp(banner),q:2};if(y<.62&&gl.length)return{k:"gold",id:pick(gl).id};if(y<.84&&sk.length)return{k:"skin",pick:pick(sk)};if(up.length)return{k:"upg",id:pick(up).id};return{k:"stamp",id:stamp(banner),q:2}}
 var F=G.featured(),un=(banner==="dest"?F:pool().map(function(H){return H.id})).filter(function(id){return!s.owned[id]});var z=Math.random();
 if(un.length&&z<.45)return{k:"hero",id:pick(un)};var L=[];if(!(s.gcSk&&Object.keys(s.gcSk).length))L.push({k:"gskin"});if(!SS.trails.cometa)L.push({k:"trail",id:"cometa"});if(!SS.titles.suertudo)L.push({k:"title",id:"suertudo"});
 if(L.length&&z<.75)return pick(L);return{k:"stamp",id:banner==="dest"?pick(F):stamp(banner),q:3}}
function grant(p){var s=N.S,SS=SH.S(),dup=false,txt="";
 if(p.k==="stamp")return giveStamp(p.id,p.q);
 if(p.k==="gold"){GO()[p.id]=1;var C0=N.LOT.card(p.id);return"Carta dorada: "+C0.n+" (+8 % de daño al elegirla)"}
 if(p.k==="skin"){var q=p.pick;s.skins[q[0]+":"+q[1]]=1;if(N.unlock)N.unlock("skin1");return"Aspecto "+N.SKINS[q[1]].n+" para "+hn(q[0])}
 if(p.k==="hero"&&s.owned[p.id])return giveStamp(p.id,3);
 var old=G._grant0;txt=old(p);if(/repetido/.test(txt)){S().st+=3;txt+=" · +3 estrellitas"}return txt}
/* premios "de siempre" (chips, potenciadores, estelas, títulos, héroe, Galaxia, Taller) */
(function(){G._grant0=function(p){var s=N.S,SS=SH.S(),dup=false,txt="";
 if(p.k==="chips"){s.chips+=p.v;s.earned+=p.v;txt=n(p.v)+" chips"}
 else if(p.k==="boost"){SS.bag[p.id]=(SS.bag[p.id]||0)+p.q;var b=N.BOOSTS.filter(function(q){return q.id===p.id})[0];txt=b.ic+" "+b.n+" ×"+p.q}
 else if(p.k==="trail"){if(SS.trails[p.id])dup=true;SS.trails[p.id]=1;txt="Estela "+N.TRAILS.filter(function(t){return t.id===p.id})[0].n}
 else if(p.k==="title"){if(SS.titles[p.id])dup=true;SS.titles[p.id]=1;txt="Título «"+SH.titleName(p.id)+"»"}
 else if(p.k==="hero"){s.owned[p.id]=1;txt="¡Héroe "+hn(p.id)+"!"}
 else if(p.k==="upg"){s.up[p.id]=(s.up[p.id]||0)+1;var U0=(N.TALLER||[]).filter(function(u){return u.id===p.id})[0];txt="Mejora gratis del Taller: "+(U0?U0.n:p.id)}
 else if(p.k==="gskin"){s.gcSk=s.gcSk||{};var gi=N.SKINS.length-1;for(var i=0;i<N.SKINS.length;i++)if(N.SKINS[i].f==="galaxy")gi=i;s.gcSk[gi]=1;txt="Aspecto Galaxia (todos los héroes)";if(N.unlock)N.unlock("skin1")}
 if(dup){var bk=p.r==="l"?500:p.r==="e"?200:80;s.chips+=bk;txt+=" (repetido: +"+bk+" chips)"}return txt}})();
G.pull=function(banner,free){var g=S();if(!free){if(g.f<1)return null;g.f--}g.n++;g.p10++;g.p50++;g.st++;
 var soft=g.p50>SOFT?(g.p50-SOFT)*.06:0,roll=Math.random(),r;
 if(g.p50>=PL||roll<RAR[3].p+soft)r="l";else if(g.p10>=PE||roll<RAR[3].p+soft+RAR[2].p)r="e";else if(roll<RAR[3].p+soft+RAR[2].p+RAR[1].p)r="r";else r="c";
 if(r==="l"){g.p50=0;g.p10=0}else if(r==="e")g.p10=0;var p=prize(r,banner);p.r=r;var txt=grant(p);g.hist.unshift({r:r,t:txt});if(g.hist.length>14)g.hist.pop();
 if(N.unlock){N.unlock("capsula1");if(r==="l")N.unlock("capsulaL")}if(g.n>=50)SH.S().titles.capsulero=1;N.save();return{r:r,t:txt,p:p}};
/* ---------- tienda de estrellitas ---------- */
var SHOP=[{id:"stamp",n:"Estampa a elegir",d:"Sube 1 la Fama del héroe que quieras.",c:20,need:"own"},{id:"frag",n:"Fragmento a elegir",d:"Para desbloquear un héroe que no tienes (5 fragmentos).",c:20,need:"lock"},
 {id:"gold",n:"Carta dorada a elegir",d:"Esa carta de Lotería te dará +8 % de daño cada vez que la elijas.",c:35,need:"gold"},{id:"skin",n:"Aspecto sorpresa",d:"Un aspecto que todavía no tengas.",c:40},{id:"ficha",n:"1 ficha",d:"Una tirada más.",c:10}];
function buy(it,sel){var g=S();if(g.st<it.c){SFX.play("bloqueado");N.toast("Te faltan estrellitas","Cada tirada te da 1");return false}var t="";
 if(it.id==="stamp"){if(!sel)return false;t=giveStamp(sel,1)}else if(it.id==="frag"){if(!sel)return false;t=giveStamp(sel,1)}
 else if(it.id==="gold"){if(!sel)return false;GO()[sel]=1;t="Carta dorada: "+N.LOT.card(sel).n}
 else if(it.id==="skin"){var sk=skinLeft();if(!sk.length){N.toast("Ya tienes todos","No quedan aspectos por sacar");return false}var q=pick(sk);N.S.skins[q[0]+":"+q[1]]=1;t="Aspecto "+N.SKINS[q[1]].n+" para "+hn(q[0])}
 else if(it.id==="ficha"){g.f++;t="1 ficha"}
 g.st-=it.c;N.save();SFX.play("compra");N.toast("¡Canjeado!",t);return true}
/* ---------- máquina (pixel nativo) ---------- */
function drawMachine(c,t,crank,drop,dest){var W=128,H=160;if(c.width!==W){c.width=W;c.height=H}var g=c.getContext("2d");g.imageSmoothingEnabled=false;g.clearRect(0,0,W,H);
 function R(x,y,w,hh,col){g.fillStyle=col;g.fillRect(x,y,w,hh)}
 function disc(cx,cy,r,col){g.fillStyle=col;for(var dy=-r;dy<=r;dy++){var w=Math.floor(Math.sqrt(r*r-dy*dy+.3));g.fillRect(cx-w,cy+dy,w*2+1,1)}}
 var TM=dest&&typeof dest==="object"?dest:null;if(TM)dest=TM.oro;var acc=TM?TM.a:dest?"#ffd23c":"#ff4fd8",accD=TM?TM.d:dest?"#a87a10":"#8a2a78",accL=TM?TM.l:dest?"#fff1a8":"#ffb0ec",O="#1b1230";
 /* sombra en el piso */
 g.fillStyle="rgba(5,3,20,.55)";for(var sy=0;sy<5;sy++){var sw=52-sy*6;R(64-sw,153+sy,sw*2,1,"rgba(5,3,20,"+(.5-sy*.08)+")")}
 /* letrero de arriba con focos que corren */
 R(10,1,108,22,O);R(12,3,104,18,"#120a26");R(12,3,104,1,accD);
 for(var b=0;b<26;b++){var on=Math.floor(t*8+b)%4===0;var bx=12+b*4,col=on?accL:"#3a2a58";R(bx+1,4,2,1,col);R(bx+1,19,2,1,on?accL:"#3a2a58")}
 if(typeof ST!=="undefined"){var tx=TM?TM.t:dest?"DESTACADA":"CAPSULAS",tw=tx.length*4;ST.txt(g,tx,64-Math.round(tw/2)+1,9,O);ST.txt(g,tx,64-Math.round(tw/2),8,dest?"#ffd23c":"#ffe066")}
 /* domo de cristal */
 var gx=14,gy=24,gw=100,gh=74;R(gx,gy+6,gw,gh-6,O);R(gx+6,gy,gw-12,6,O);R(gx+2,gy+3,gw-4,4,O);
 R(gx+2,gy+7,gw-4,gh-9,"#13204a");R(gx+7,gy+2,gw-14,6,"#13204a");R(gx+3,gy+5,gw-6,3,"#13204a");
 for(var bnd=0;bnd<gh;bnd+=4)R(gx+2,gy+7+bnd,gw-4,1,"#16285a");
 /* cápsulas que rebotan (de arriba hacia abajo, las de enfrente tapan a las de atrás) */
 var CAP=[["#ff4fd8","#a8287f"],["#2cf5ff","#1a8aa8"],["#ffd23c","#b88a10"],["#3dff7a","#1f9e5a"],["#b07aff","#6a3ab8"],["#ff8a3d","#b0501a"]];
 var sp=crank?8:1.6,amp=crank?3:1;for(var i=0;i<16;i++){var row=Math.floor(i/6),col=i%6;if(row%2&&col===5)continue;var cx=26+col*15+(row%2?8:0)+Math.round(Math.sin(t*sp*.7+i*1.7)*(crank?2:0)),cy=gy+gh-14-row*14+Math.round(Math.sin(t*sp+i*2.3)*amp);
  if(cy<gy+10)cy=gy+10;var cc=(dest&&i%3===0)?CAP[2]:CAP[i%6];disc(cx,cy,7,O);disc(cx,cy,6,"#f4f0ff");g.fillStyle=cc[0];for(var dy=-6;dy<=0;dy++){var w=Math.floor(Math.sqrt(36-dy*dy+.3));g.fillRect(cx-w,cy+dy,w*2+1,1)}
  R(cx-6,cy,13,1,cc[1]);R(cx-3,cy-4,2,1,"#ffffff");R(cx-4,cy-3,1,1,"#ffffff");R(cx+2,cy+3,3,1,"#c9c2e8")}
 /* reflejos del cristal */
 g.fillStyle="rgba(190,235,255,.22)";for(var k=0;k<22;k++){g.fillRect(gx+10+k,gy+10+k*2,2,2)}g.fillStyle="rgba(190,235,255,.12)";for(var k2=0;k2<14;k2++){g.fillRect(gx+20+k2,gy+10+k2*2,1,2)}
 R(gx+gw-8,gy+12,2,gh-24,"rgba(190,235,255,.10)");
 /* aro de metal */
 R(10,96,108,7,O);R(12,97,104,2,"#9aa0c8");R(12,99,104,2,"#6a6f98");R(12,101,104,1,"#3a3f68");
 /* gabinete */
 R(14,103,100,48,O);R(16,104,96,46,"#2a1850");R(16,104,4,46,"#3a2468");R(108,104,4,46,"#1e1040");
 R(16,104,96,2,acc);R(16,148,96,2,accD);
 /* tubos de neón a los lados */
 var fl=(Math.floor(t*13)%17===0)?.4:1;g.globalAlpha=fl;R(20,108,2,38,acc);R(106,108,2,38,acc);g.globalAlpha=1;
 /* ranura de ficha con brillo */
 var pul=.5+.5*Math.sin(t*4);R(28,112,18,14,O);R(30,114,14,10,"#120a26");R(36,115,2,8,pul>.5?"#ffe066":"#b88a10");R(30,128,14,2,"#3a2a58");
 if(typeof ST!=="undefined")ST.txt(g,"1",33,130,"#ffd23c");
 /* manivela que gira */
 var mx=64,my=124,a=crank*Math.PI*2+(crank?t*10:0);disc(mx,my,11,O);disc(mx,my,10,"#ffd23c");disc(mx,my,8,"#e0a420");disc(mx,my,3,"#8a5a10");
 var hx=Math.round(mx+Math.cos(a)*8),hy=Math.round(my+Math.sin(a)*8);R(Math.min(mx,hx),Math.min(my,hy),Math.abs(hx-mx)+1,1,"#8a5a10");disc(hx,hy,3,O);disc(hx,hy,2,"#ff4fd8");R(hx-1,hy-1,1,1,"#ffb0ec");
 /* salida de la cápsula */
 R(82,112,24,26,O);R(84,114,20,22,"#0c0620");R(84,114,20,2,"#3a2a58");
 if(drop){disc(94,127,6,O);disc(94,127,5,"#f4f0ff");g.fillStyle=drop;for(var dy2=-5;dy2<=0;dy2++){var w2=Math.floor(Math.sqrt(25-dy2*dy2+.3));g.fillRect(94-w2,127+dy2,w2*2+1,1)}R(92,124,2,1,"#ffffff")}
 R(84,135,20,1,accD);
 /* patas */
 R(20,151,10,4,O);R(98,151,10,4,O);R(22,151,6,2,"#3a2a58");R(100,151,6,2,"#3a2a58")}
G.drawMachine=drawMachine;
/* ---------- tarjeta de cliente frecuente (sellos por tiradas) ---------- */
var MS=[[10,"300 chips y 5 ✦",function(){N.S.chips+=300;N.S.earned=(N.S.earned||0)+300;S().st+=5;return"300 chips y 5 estrellitas"}],
 [25,"Aspecto sorpresa",function(){var sk=skinLeft();if(!sk.length){S().st+=40;return"Ya tienes todos los aspectos: +40 estrellitas"}var q=pick(sk);N.S.skins[q[0]+":"+q[1]]=1;return"Aspecto "+N.SKINS[q[1]].n+" para "+hn(q[0])}],
 [45,"Estampa ×2 al héroe con menos Fama",function(){var L=pool().filter(function(H){return N.S.owned[H.id]&&G.rank(H.id)<10}).sort(function(a,b){return G.rank(a.id)-G.rank(b.id)});if(!L.length){S().st+=40;return"+40 estrellitas"}return giveStamp(L[0].id,2)}],
 [70,"Carta dorada de Lotería",function(){var L=goldLeft();if(!L.length){S().st+=35;return"+35 estrellitas"}var c0=pick(L);GO()[c0.id]=1;return"Carta dorada: "+c0.n}],
 [100,"Un héroe que no tengas",function(){var L=pool().filter(function(H){return!N.S.owned[H.id]});if(!L.length){S().st+=60;return"Ya tienes a todos: +60 estrellitas"}var H0=pick(L);N.S.owned[H0.id]=1;return"¡Héroe "+hn(H0.id)+"!"}]];
function msNext(g){g.ms=g.ms||{};for(var i=0;i<MS.length;i++)if(!g.ms[MS[i][0]])return MS[i];var k=100+30*Math.max(1,Math.ceil((g.n-99)/30));while(g.ms[k])k+=30;return[k,"15 estrellitas",function(){S().st+=15;return"15 estrellitas"}]}
function loyalty(box,re){var g=S(),m=msNext(g),prev=0;for(var i=0;i<MS.length;i++)if(MS[i][0]<m[0])prev=MS[i][0];if(m[0]>100)prev=m[0]-30;
 var tot=m[0]-prev,done=Math.max(0,Math.min(tot,g.n-prev)),ready=g.n>=m[0],c=h("div","g3loy"+(ready?" ready":""));
 c.appendChild(h("div","g3lh","<b>Tarjeta del cliente</b><span>"+g.n+" tiradas</span>"));
 var holes=h("div","g3holes");var nh=Math.min(10,tot),per=tot/nh;for(var k=0;k<nh;k++){var on=done>=Math.round((k+1)*per);holes.appendChild(h("i",on?"on":""))}c.appendChild(holes);
 var foot=h("div","g3lf");foot.appendChild(h("span",null,ready?"¡Ya llenaste el sello "+m[0]+"!":"Sello "+m[0]+" · faltan "+(m[0]-g.n)));foot.appendChild(h("b",null,m[1]));c.appendChild(foot);
 if(ready){var cb=btn("Cobrar premio","prim g3cob",function(){var t=m[2]();g.ms[m[0]]=1;N.save();SFX.play("fanfarria");N.toast("Tarjeta del cliente",t);re()});c.appendChild(cb)}
 box.appendChild(c)}
G.loyalty=loyalty;
/* ---------- cinemática nueva: la misma máquina del barrio ---------- */
var RCOL={c:"#c9c2e8",r:"#2cf5ff",e:"#b07aff",l:"#ffd23c"},RDK={c:"#6a6490",r:"#1a8aa8",e:"#6a3ab8",l:"#b88a10"},RSV={c:1,r:2,e:3,l:4};
G.cinema=function(res,done){var CW=180,CH=190,ov=h("div","gcine g4cine"),cv=document.createElement("canvas");cv.width=CW;cv.height=CH;ov.appendChild(cv);var info=h("div","g4res");ov.appendChild(info);var hint=h("div","ghint","Toca para saltar");ov.appendChild(hint);document.body.appendChild(ov);
 var g=cv.getContext("2d");g.imageSmoothingEnabled=false;var mc=document.createElement("canvas");mc.width=128;mc.height=160;
 function fit(){var k=Math.max(1,Math.floor(Math.min((innerWidth-20)/CW,(innerHeight-90)/CH)));cv.style.width=CW*k+"px";cv.style.height=CH*k+"px"}fit();addEventListener("resize",fit);
 var multi=res.length>1,best=res.reduce(function(a,b){return RSV[b.r]>RSV[a.r]?b:a}),T0=performance.now(),last=-1,phase=0,parts=[],ticks={},R=best.r;
 /* el color de la cápsula avisa la rareza (rojo a dorado) poco antes de abrir */
 var T_COIN=.55,T_CRANK=1.55,T_DROP=2.15,T_ZOOM=2.6,T_OPEN=R==="l"?4.4:R==="e"?3.9:3.4;
 function once(k,fn){if(!ticks[k]){ticks[k]=1;fn()}}
 function P(x,y,w,hh,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,hh)}
 function disc(cx,cy,r,col){cx=Math.round(cx);cy=Math.round(cy);g.fillStyle=col;for(var dy=-r;dy<=r;dy++){var w=Math.floor(Math.sqrt(r*r-dy*dy+.3));g.fillRect(cx-w,cy+dy,w*2+1,1)}}
 function cap(cx,cy,r,top,dk,open){cx=Math.round(cx);cy=Math.round(cy);disc(cx,cy+(open?2:0),r+1,"#1b1230");g.fillStyle="#f4f0ff";for(var dy=0;dy<=r;dy++){var w=Math.floor(Math.sqrt(r*r-dy*dy+.3));g.fillRect(cx-w,cy+dy+(open?2:0),w*2+1,1)}
  var oy=open?-Math.round(open):0;g.fillStyle=top;for(var dy2=-r;dy2<=0;dy2++){var w2=Math.floor(Math.sqrt(r*r-dy2*dy2+.3));g.fillRect(cx-w2,cy+dy2+oy,w2*2+1,1)}
  P(cx-r,cy+oy,r*2+1,Math.max(1,Math.round(r/7)),dk);P(cx-Math.round(r*.5),cy-Math.round(r*.6)+oy,Math.max(2,Math.round(r/4)),Math.max(1,Math.round(r/7)),"#ffffff");P(cx+Math.round(r*.3),cy+Math.round(r*.55)+(open?2:0),Math.max(2,Math.round(r/3)),1,"#c9c2e8")}
 function burst(cx,cy,col,n,sp){for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,s=(sp||60)*(.4+Math.random());parts.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:.7+Math.random()*.8,c:Math.random()<.6?col:"#ffffff"})}}
 function rays(cx,cy,col,t,a){g.save();g.globalAlpha=a;g.fillStyle=col;for(var i=0;i<12;i++){var an=i/12*Math.PI*2+t*.6;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an-.09)*160,cy+Math.sin(an-.09)*160);g.lineTo(cx+Math.cos(an+.09)*160,cy+Math.sin(an+.09)*160);g.fill()}g.restore()}
 function results(){if(phase===9)return;phase=9;cv.style.display="none";hint.textContent="Toca afuera para continuar";info.innerHTML="";
  var top=h("div","g4best");top.style.setProperty("--rc",RCOL[best.r]);var art=G.itemArt?G.itemArt(best.p||{}):h("i");art.className="g4art";top.appendChild(art);var tx=h("div","g4bt");tx.appendChild(h("i",null,"★".repeat(RSV[best.r])+" "+RAR.filter(function(z){return z.id===best.r})[0].n));tx.appendChild(h("b",null,best.t));tx.appendChild(h("small",null,multi?"Lo mejor de tus "+res.length+" tiradas":"Tu premio"));top.appendChild(tx);info.appendChild(top);
  if(multi){var rest=res.slice();rest.splice(rest.indexOf(best),1);var chips=0,nc=0,grid=h("div","g4grid");
   rest.forEach(function(q,i){if(q.p&&q.p.k==="chips"){chips+=q.p.v;nc++;return}var d=h("div","g4c r"+q.r);d.style.setProperty("--rc",RCOL[q.r]);d.style.animationDelay=(.15+i*.07)+"s";var a2=G.itemArt?G.itemArt(q.p||{}):h("i");a2.className="g4ca";d.appendChild(a2);d.appendChild(h("i",null,"★".repeat(RSV[q.r])));d.appendChild(h("span",null,q.t));grid.appendChild(d)});
   if(nc){var d2=h("div","g4c rc");d2.style.setProperty("--rc",RCOL.c);d2.appendChild(h("b","g4chip","◎"));d2.appendChild(h("i",null,"★ ×"+nc));d2.appendChild(h("span",null,n(chips)+" chips"));grid.appendChild(d2)}info.appendChild(grid)}
  var gg=S(),m=msNext(gg),pr=h("div","g4prog");pr.innerHTML="<span>✦ +"+res.length+" estrellitas · tienes "+gg.st+"</span><span>Tarjeta: "+gg.n+"/"+m[0]+(gg.n>=m[0]?" · ¡premio listo!":"")+"</span><span>Legendario seguro en "+(PL-gg.p50)+"</span>";info.appendChild(pr);
  var ok=btn("Listo","prim g4ok",function(e){e&&e.stopPropagation&&e.stopPropagation();close()});info.appendChild(ok);
  if(best.r==="l"||best.r==="e")SFX.play("fanfarria")}
 function close(){if(!ov.isConnected)return;ov.remove();removeEventListener("resize",fit);done&&done()}
 ov.addEventListener("click",function(e){if(phase===9){if(e.target===ov||e.target===hint)close();return}results()});
 function frame(){if(!ov.isConnected||phase===9)return;var t=(performance.now()-T0)/1000,dt=last<0?.016:Math.min(.05,t-last);last=t;
  g.fillStyle="#0b0820";g.fillRect(0,0,CW,CH);for(var s2=0;s2<46;s2++){var sx=(s2*53)%CW,sy=(s2*37)%CH;if(Math.floor(t*2+s2)%5)P(sx,sy,1,1,s2%7?"#2a2260":"#4a3fa0")}
  var shake=t>T_COIN&&t<T_CRANK?1:0,ox=shake?Math.round(Math.sin(t*60)):0;
  if(t<T_ZOOM){var crank=t<T_COIN?0:Math.min(1,(t-T_COIN)/(T_CRANK-T_COIN))*2;G.drawMachine(mc,t,crank,t>T_CRANK?(R==="c"?RCOL.c:"#ff4fd8"):null,false);
   /* piso y luz de la máquina */
   P(0,176,CW,14,"#120c2a");P(0,176,CW,1,"#2a2260");g.drawImage(mc,26+ox,18);
   if(t<T_COIN){var u=t/T_COIN,cy=-6+u*u*134;P(51,cy,8,8,"#1b1230");P(52,cy+1,6,6,"#ffd23c");P(53,cy+2,2,2,"#fff1a8")}else once("coin",function(){SFX.play("moneda")});
   if(t>T_COIN&&t<T_CRANK){var kk=Math.floor((t-T_COIN)*9);if(ticks.k!==kk){ticks.k=kk;SFX.play("trinquete",{gap:.05})}}
   if(t>T_CRANK)once("drop",function(){SFX.play("rebote");burst(120,145,"#ff4fd8",8,40)})}
  else{var z=Math.min(1,(t-T_ZOOM)/.35),rr=Math.round(8+z*22),cx=90,cy=Math.round(150-z*58);once("zoom",function(){SFX.play("sube")});
   var tease=t>T_ZOOM+.45&&RSV[R]>=3,col=tease?RCOL[R]:(R==="c"?RCOL.c:"#ff4fd8"),dk=tease?RDK[R]:(R==="c"?RDK.c:"#a8287f");if(tease)once("tease",function(){SFX.play("estrella");burst(cx,cy,RCOL[R],18,70)});
   if(R==="l"&&t>T_ZOOM+.45)rays(cx,cy,RCOL.l,t,.18);
   var wob=t<T_OPEN?Math.round(Math.sin(t*(R==="l"?26:18))*(t>T_OPEN-.6?3:1)*z):0;
   if(t<T_OPEN){P(cx-rr-6,cy+rr+4,rr*2+12,3,"rgba(5,3,20,.6)");cap(cx+wob,cy,rr,col,dk,0);var cr=(t-(T_OPEN-.7))/.7;if(cr>0){for(var q=0;q<Math.floor(cr*6);q++)P(cx+wob-rr+6+q*5,cy-1+(q%2?1:-1),3,1,"#1b1230")}}
   else{once("open",function(){SFX.play("cofre");burst(cx,cy-8,RCOL[R],R==="l"?60:R==="e"?40:24,R==="l"?130:90);for(var b=0;b<res.length&&b<10;b++)burst(cx,cy,RCOL[res[b].r],4,70)});var o=Math.min(1,(t-T_OPEN)/.3);rays(cx,cy-6,RCOL[R],t,.12+.2*(1-o));cap(cx,cy+6,rr,col,dk,Math.round(o*16));
    if(G.itemArt){var it=G.itemArt(best.p||{});g.drawImage(it,cx-24,cy-48-Math.round(o*6))}
    if(t>T_OPEN+.9)results()}}
  for(var i=parts.length-1;i>=0;i--){var Q=parts[i];Q.t-=dt;Q.vy+=110*dt;Q.x+=Q.vx*dt;Q.y+=Q.vy*dt;if(Q.t<=0){parts.splice(i,1);continue}g.globalAlpha=Math.min(1,Q.t*1.5);P(Q.x,Q.y,2,2,Q.c)}g.globalAlpha=1;
  requestAnimationFrame(frame)}
 frame()};
/* ---------- pantalla ---------- */
SCR.gacha=function(u){var g=S(),tab=G._tab||"barrio",w=h("div","gachaS g3");u.appendChild(w);
 var head=h("div","shead");head.appendChild(h("h1",null,"Cápsulas NEONIA"));var tf=h("div","chipsTag gtag"),ts=h("div","chipsTag gtag gst");head.appendChild(tf);head.appendChild(ts);var tc=U.chipsTag();head.appendChild(tc);w.appendChild(head);
 w.appendChild(h("p","sub","Todo se gana jugando. Las estampas suben la Fama de tus héroes, los fragmentos desbloquean héroes nuevos y cada tirada te da una estrellita ✦ para canjear lo que tú quieras."));
 var tabs=h("div","ctabs g3tabs");w.appendChild(tabs);var body=h("div","g3body");w.appendChild(body);var F=G.featured(),NF=G.featured(week()+1);
 [["barrio","Máquina del barrio"],["dest","Destacados: "+hn(F[0])+" y "+hn(F[1])],["tienda","Estrellitas"],["col","Tu colección"]].forEach(function(q){var b=btn(q[1],"wt",function(){G._tab=q[0];SFX.play("boton");SCR.gacha.re(u)});b.dataset.t=q[0];b.classList.toggle("on",q[0]===tab);tabs.appendChild(b)});
 function tags(){var gg=S();tf.textContent="🎟 "+gg.f+" fichas";ts.textContent="✦ "+gg.st+" estrellitas";var nt=U.chipsTag();tc.replaceWith(nt);tc=nt}
 if(tab==="barrio"||tab==="dest")machineTab(body,tab,tags,F,NF);else if(tab==="tienda")shopTab(body,tags);else colTab(body);
 tags();w.appendChild(back("menu"))};
SCR.gacha.re=function(u){u.innerHTML="";SCR.gacha(u)};
function machineTab(body,tab,tags,F,NF){var dest=tab==="dest",grid=h("div","ggrid");body.appendChild(grid);var A=h("div","gleft"),B=h("div","gright");grid.appendChild(A);grid.appendChild(B);
 var mc=document.createElement("canvas");mc.width=128;mc.height=160;mc.className="gmach"+(dest?" dest":"");A.appendChild(mc);var stage=h("div","greveal");A.appendChild(stage);var row=h("div","rrow");A.appendChild(row);
 var crank=0,t0=performance.now(),dropC=null,busy=false,raf=0;function loop(){if(!mc.isConnected){cancelAnimationFrame(raf);return}drawMachine(mc,(performance.now()-t0)/1000,crank,dropC,dest);raf=requestAnimationFrame(loop)}loop();
 var g=S(),freeOk=g.day!==today();
 function spin(k,free){if(busy)return;var gg=S();var need=k===10?9:1;if(!free&&gg.f<need){N.toast("Te faltan fichas","Gánalas en misiones, jefes y el regalo diario, o cambia chips");SFX.play("bloqueado");return}busy=true;stage.innerHTML="";crank=1;
  if(free){gg.day=today()}if(k===10)gg.f+=1;var res=[];for(var i=0;i<k;i++)res.push(G.pull(tab,free&&i===0));
  var fin=function(){crank=0;res.forEach(function(q){var R0=RAR.filter(function(z){return z.id===q.r})[0],cd=h("div","gcard r"+q.r,"<i>"+R0.st+"</i><b>"+R0.n+"</b><span></span>");cd.querySelector("span").textContent=q.t;cd.style.setProperty("--rc",R0.col);stage.appendChild(cd)});busy=false;upd()};
  if(G.cinema)G.cinema(res,fin);else fin()}
 var pf=btn("Gratis hoy <small>1 tirada</small>","big prim gfree",function(){if(S().day===today())return;spin(1,true)});var p1=btn("Girar ×1 <small>1 ficha</small>","big"+(freeOk?"":" prim"),function(){spin(1)});var p10=btn("Girar ×10 <small>9 fichas · 1 gratis</small>","big",function(){spin(10)});
 if(freeOk)row.appendChild(pf);row.appendChild(p1);row.appendChild(p10);
 var buyB=btn("Cambiar 150 chips por 1 ficha","",function(){if(N.S.chips<150){N.toast("Te faltan chips","Juega una partida más");return}N.S.chips-=150;S().f++;N.save();SFX.play("compra");upd()});A.appendChild(buyB);
 if(dest){var fb=h("div","g3feat");F.forEach(function(id){var c=h("div","g3fh");c.appendChild(U.heroCanvas?U.heroCanvas(id,72,"idle"):h("i"));c.appendChild(h("b",null,hn(id)));c.appendChild(h("small",null,N.S.owned[id]?"Fama "+G.rank(id)+"/10":"Fragmentos "+(FR()[id]||0)+"/5"));fb.appendChild(c)});B.appendChild(fb);
  B.appendChild(h("p","onote","Esta semana, la mitad de las estampas y los héroes legendarios de esta máquina son de <b>"+hn(F[0])+"</b> o <b>"+hn(F[1])+"</b>. La próxima semana: "+hn(NF[0])+" y "+hn(NF[1])+". Todos regresan en la rotación."))}
 loyalty(B,function(){var u=document.getElementById("ui");SCR.gacha.re(u)});var pity=h("div","g3pity");B.appendChild(pity);B.appendChild(h("h3",null,"Probabilidades"));var tb=h("div","grates");RAR.forEach(function(q){tb.appendChild(h("div","gr","<b style='color:"+q.col+"'>"+q.st+" "+q.n+"</b><span>"+(q.p*100).toFixed(1)+"%</span>"))});B.appendChild(tb);
 B.appendChild(h("div","g3what","<p><b style='color:#a8a2c8'>★ Común</b> chips o potenciadores para tu próxima partida.</p><p><b style='color:#2cf5ff'>★★ Raro</b> estampa de héroe (sube su Fama), estelas, títulos o potenciadores ×2.</p><p><b style='color:#b07aff'>★★★ Épico</b> estampa ×2, carta dorada de Lotería, aspecto o una mejora gratis del Taller.</p><p><b style='color:#ffd23c'>★★★★ Legendario</b> un héroe que no tengas, estampa ×3, aspecto Galaxia, estela Cometa o título «Suertudo».</p><p class='onote'>Cada tirada da 1 estrellita. Desde la tirada "+(SOFT+1)+" sube la probabilidad de legendario y en la "+PL+" es seguro.</p>"));
 B.appendChild(h("h3",null,"Últimos premios"));var hl=h("div","ghist");B.appendChild(hl);
 function upd(){tags();var gg=S();p1.classList.toggle("locked",gg.f<1);p10.classList.toggle("locked",gg.f<9);if(pf.isConnected&&gg.day===today())pf.remove();
  pity.innerHTML="<div><span>Épico o mejor en</span><b>"+(PE-gg.p10)+"</b><i><u style='width:"+Math.round(gg.p10/PE*100)+"%'></u></i></div><div class='l'><span>Legendario seguro en</span><b>"+(PL-gg.p50)+"</b><i><u style='width:"+Math.round(gg.p50/PL*100)+"%'></u></i></div>";
  hl.innerHTML="";gg.hist.forEach(function(q){var R0=RAR.filter(function(z){return z.id===q.r})[0],d=h("div","gh");d.style.setProperty("--rc",R0.col);d.textContent=R0.st+" "+q.t;hl.appendChild(d)});if(!gg.hist.length)hl.appendChild(h("p","onote","Aún no giras la máquina."))}
 upd()}
function shopTab(body,tags){var box=h("div","g3shop");body.appendChild(box);box.appendChild(h("p","onote","Cada tirada te da 1 estrellita ✦ y los repetidos dan 3 más. Aquí las cambias por exactamente lo que quieres."));
 SHOP.forEach(function(it){var c=h("div","g3it");c.appendChild(h("b",null,it.n));c.appendChild(h("p",null,it.d));var sel=null;
  if(it.need){sel=document.createElement("select");sel.className="g3sel";var opts=it.need==="own"?pool().filter(function(H){return N.S.owned[H.id]}).map(function(H){return[H.id,hn(H.id)+" · Fama "+G.rank(H.id)+"/10"]}):it.need==="lock"?pool().filter(function(H){return!N.S.owned[H.id]}).map(function(H){return[H.id,hn(H.id)+" · "+(FR()[H.id]||0)+"/5"]}):goldLeft().map(function(C0){return[C0.id,C0.num+" · "+C0.n]});
   if(!opts.length){c.appendChild(h("small","onote",it.need==="lock"?"Ya tienes a todos los héroes.":it.need==="gold"?"Ya tienes todas las doradas.":"—"))}else{opts.forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];sel.appendChild(op)});c.appendChild(sel)}}
  var b=btn("Canjear · ✦ "+it.c,"",function(){if(buy(it,sel&&sel.value)){tags();var u=body.parentNode.parentNode;SCR.gacha.re(u)}});if(it.need&&(!sel||!sel.options.length))b.classList.add("locked");c.appendChild(b);box.appendChild(c)})}
function colTab(body){var box=h("div","g3col");body.appendChild(box);var own=0,tot=0;
 pool().forEach(function(H){var id=H.id,o=!!N.S.owned[id],c=h("div","g3c"+(o?"":" lock"));if(U.heroCanvas)c.appendChild(U.heroCanvas(id,56,"idle"));var r=G.rank(id),nm=h("b",null,hn(id));if(r>=10)nm.className="gold";c.appendChild(nm);
  if(o){own++;var bar=h("i","g3bar");for(var k=0;k<10;k++)bar.appendChild(h("u",k<r?"on":""));c.appendChild(bar);c.appendChild(h("small",null,"Fama "+r+"/10"))}else c.appendChild(h("small",null,"Fragmentos "+(FR()[id]||0)+"/5"));tot++;box.appendChild(c)});
 var gl=N.LOT?N.LOT.CARDS.filter(function(c){return GO()[c.id]}).length:0;body.appendChild(h("p","onote","Héroes: "+own+"/"+tot+" · Cartas doradas: "+gl+"/"+(N.LOT?N.LOT.CARDS.length:0)+" · Tiradas totales: "+n(S().n)));
 if(N.LOT){var gd=h("div","g3gold");N.LOT.CARDS.forEach(function(C0){var e=N.LOT.cardEl(C0.id,2,GO()[C0.id]?"":"dim");gd.appendChild(e)});body.appendChild(gd)}}
/* ---------- cartas doradas en la Lotería ---------- */
if(N.LOT){var oT=N.LOT.take;N.LOT.take=function(id,silent){var r=oT.apply(this,arguments);if(!silent&&GO()[id]&&N.CITY){N.CITY.buff("oro_"+id,{n:"Carta dorada",c:"#ffd23c",t:1e9,m:{dmg:1.08}});N.toast&&N.toast("Carta dorada","+8 % de daño en esta partida")}return r};
 var oCE=N.LOT.cardEl;N.LOT.cardEl=function(id,k,cls,marked){var c=oCE.apply(this,arguments);if(id&&GO()[id]){var g=c.getContext("2d");g.fillStyle="#ffd23c";g.fillRect(1,1,28,1);g.fillRect(1,40,28,1);g.fillRect(1,1,1,40);g.fillRect(28,1,1,40);g.fillStyle="#fff3b0";[[3,3],[26,3],[3,38],[26,38]].forEach(function(p){g.fillRect(p[0],p[1],1,1)});c.classList.add("gold")}return c}}
if(N.ACH)[["fragmentos","Pieza por pieza","Desbloquea un héroe con 5 fragmentos de las Cápsulas.",300]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)});
})(N);
