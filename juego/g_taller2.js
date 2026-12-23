/* NEONIA · Taller 2.0 (investigado en Vampire Survivors, HoloCure, 20 Minutes Till Dawn y Soulstone Survivors).
   · Tres ramas: Calle (ataque), Barrio (defensa) y Tianguis (utilidad). Las mejoras de abajo se abren con niveles de su rama
     (como las filas de runas de 20MTD) y cada rama remata con una mejora maestra que cambia cómo juegas.
   · Mejoras nuevas: Crítico, Cadencia, Área, Uno más (+1 proyectil), Armadura, Regeneración, Esquiva,
     Segunda oportunidad, Destierros, Suerte y Socio del barrio.
   · Reembolso total sin castigo (como VS y HoloCure): prueba combinaciones sin miedo.
   · Resumen de tus bonos permanentes. */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR;
var BR={calle:{n:"Calle",d:"Ataque: pega más fuerte y más seguido.",c:"#ff4f5e"},barrio:{n:"Barrio",d:"Defensa: aguanta más y levántate.",c:"#3dff7a"},tianguis:{n:"Tianguis",d:"Utilidad: más experiencia, chips y suerte.",c:"#ffd23c"}};
var OLD={};(N.TALLER||[]).forEach(function(t){OLD[t.id]=t});
function o(id,b,extra){var t=OLD[id]||{};var r={id:id,b:b,n:t.n,d:t.d,max:t.max,c:t.c};for(var k in extra)r[k]=extra[k];return r}
N.TALLER=[
 o("dmg","calle"),
 {id:"crit",b:"calle",n:"Crítico",d:"+2 % de probabilidad de crítico por nivel.",max:5,c:[200,400,700,1100,1600]},
 {id:"haste",b:"calle",n:"Cadencia",d:"Tus armas disparan 3 % más rápido por nivel.",max:5,c:[250,500,850,1300,1900]},
 {id:"area",b:"calle",n:"Área",d:"+4 % de tamaño de ataques por nivel.",max:5,c:[300,600,1000,1500,2100],req:5},
 {id:"amt",b:"calle",n:"Uno más",d:"+1 proyectil o golpe en TODAS tus armas, desde el primer segundo.",max:1,c:[6000],req:15,cap:1},
 o("hp","barrio"),
 {id:"arm",b:"barrio",n:"Armadura",d:"Recibes 1 de daño menos en cada golpe por nivel.",max:3,c:[400,900,1600]},
 {id:"reg",b:"barrio",n:"Regeneración",d:"Recuperas 0.1 de vida por segundo por nivel.",max:5,c:[250,500,850,1300,1900]},
 {id:"dodge",b:"barrio",n:"Esquiva",d:"+2 % de probabilidad de esquivar un golpe por nivel.",max:5,c:[300,600,1000,1500,2100],req:5},
 o("revive","barrio",{req:5}),
 {id:"second",b:"barrio",n:"Segunda oportunidad",d:"Empiezas con un escudo que bloquea un golpe. Al revivir sueltas una onda que limpia la pantalla y quedas intocable 3 s.",max:1,c:[5000],req:15,cap:1},
 o("mag","tianguis"),o("xp","tianguis"),o("chips","tianguis"),o("spd","tianguis"),o("reroll","tianguis"),
 {id:"ban",b:"tianguis",n:"Destierros",d:"+1 destierro en cada partida (quitas una carta que no quieres).",max:3,c:[400,900,1500],req:5},
 {id:"luck",b:"tianguis",n:"Suerte",d:"+6 % de que cada cofre traiga un premio extra por nivel.",max:3,c:[600,1200,2000],req:5},
 {id:"socio",b:"tianguis",n:"Socio del barrio",d:"El gritón te canta 4 cartas de Lotería en vez de 3, y el tianguis se pone 3 veces con 15 % de descuento.",max:1,c:[5000],req:15,cap:1}];
N.TALLER_BR=BR;
function lv(id){return(N.S.up&&N.S.up[id])||0}
function brLv(b){var t=0;N.TALLER.forEach(function(q){if(q.b===b)t+=lv(q.id)});return t}
function FREE(){return N.S.upFree||(N.S.upFree={})}
function spent(){var t=0;N.TALLER.forEach(function(q){var n=Math.max(0,lv(q.id)-(FREE()[q.id]||0));for(var i=0;i<n&&i<q.c.length;i++)t+=q.c[i]});return t}
/* las mejoras gratis de las Cápsulas no se reembolsan como chips */
if(N.GACHA&&N.GACHA._grant0){var oG0=N.GACHA._grant0;N.GACHA._grant0=function(p){if(p&&p.k==="upg"){FREE()[p.id]=(FREE()[p.id]||0)+1}return oG0.apply(this,arguments)}}
/* ---------- efectos en la partida ---------- */
var oSR=N.startRun;N.startRun=function(o2){var r=oSR.apply(this,arguments),R=N.R;try{if(R&&R.P){var P=R.P,tk=R.tk={crit:.02*lv("crit"),arm:lv("arm"),dodge:.02*lv("dodge"),luck:.06*lv("luck"),amt:lv("amt")?1:0,second:!!lv("second"),lot4:!!lv("socio"),socio:!!lv("socio"),tdisc:lv("socio")?.85:1};
 var m={};if(lv("haste"))m.cd=1-.03*lv("haste");if(lv("area"))m.area=1+.04*lv("area");if(lv("reg"))m.reg=.1*lv("reg");if(Object.keys(m).length&&N.CITY)N.CITY.buff("taller",{n:"Taller",c:"#c9c3e8",t:1e9,m:m});
 if(tk.second)P.shield=1;tk.rev=P.rev}}catch(e){}return r};
var oCol=N.SEC.collect;N.SEC.collect=function(gm){var R=N.R;if(R&&R.tk&&gm&&gm.k==="chest"&&R.tk.luck&&!gm._lk){gm._lk=1;if(Math.random()<R.tk.luck){gm.v=(gm.v||1)+1;N.toast&&N.toast("¡Suerte!","Este cofre trae un premio extra")}}return oCol.apply(this,arguments)};
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||!R.tk||!R.P||N.scr!=="game")return;var tk=R.tk,P=R.P;
 if(tk.second&&P.rev<tk.rev&&P.hp>0){var G=N.G;P.inv=Math.max(P.inv||0,3);G.shake(8);G.ring(P.x,P.y-6,140,"#3dff7a",.5);G.burst(P.x,P.y-16,"#3dff7a",40);SFX.play("explosion",{gap:0});var c=R.cam;R.E.forEach(function(e){if(e.dead||e.boss||e.mini)return;if(c&&(e.x<c.x-20||e.x>c.x+N.LW+20||e.y<c.y-20||e.y>c.y+N.LH+20))return;G.hitE(e,9999)});N.banner&&N.banner("¡Segunda oportunidad!","Te levantas y el barrio retumba")}
 tk.rev=P.rev;
 if(tk.socio&&R.tg&&!R.tg._s){R.tg._s=1;R.tg.at=[150,300,450].filter(function(t){return t>R.t})}};
/* ---------- pantalla ---------- */
var ICO={crit:["..kk....kk..",".kyyk..kyyk.","kyWyykkyyWyk","kyyyyyyyyyyk",".kyyyyyyyyk.","..kyyyyyyk..","...kyyyyk...","....kyyk....",".....kk....."],haste:["....kkkk....","..kkccccKk..",".kccWccccck.","kcccckcccck.","kccckkkccck.","kcccckcccck.",".kccccccck..","..kkcccckk..","....kkkk...."],
 dodge:["...kkk......","..kgggk.....",".kgWggk.kk..","..kgggk.kggk",".kgggkkkgggk","kggk..kgggk.","kgk...kggk..",".k.....kk..."],luck:["..kk..kk....",".kggkkggk...","kgWgkkgggk..",".kgggggggk..","..kgggggk...",".kgggkgggk..","kgggk.kgggk.",".kkk...kkk..","....kk......","....kk......"],
 ban:[".kkkkkkkk.","kWWWWWWWWk","kWrrWWrrWk","kWWrrrrWWk","kWWWrrWWWk","kWWrrrrWWk","kWrrWWrrWk","kWWWWWWWWk",".kkkkkkkk."],amt:["..kk..kk..",".kyyk.kyyk","kyWyykyWyk","kyyyykyyyk",".kyyk.kyyk","..kk..kk..","...kkkk...","..kWWWWk..","...kkkk..."],
 second:["...kkkk...","..kggggk..",".kgWgggk..","kgggkkgggk","kgggkkgggk","kgggggggk.",".kgggggk..","..kgggk...","...kgk....","....k....."],socio:["kkkkkkkkkk","kYYYYYYYYk","kYkkYYkkYk","kYYYYYYYYk","kkkkkkkkkk",".kWWWWWWk.",".kWyWWyWk.",".kWWWWWWk.",".kkkkkkkk."],
 xp:["....kk....","...kcck...","..kcWcck..",".kcccccck.","kcccccccck",".kcccccck.","..kcccck..","...kcck...","....kk...."],chips:[".kkkkkkk..","kyyyyyyyk.","kyWyyyyyk.","kyyyyyyyk.",".kkkkkkk..","kyyyyyyyk.","kyyyyyyyk.",".kkkkkkk.."],
 reroll:["..kkkkk...",".kccccck..","kcck..kcck","kck....kck","kck..kkkkk","kcck..kck.",".kccccck..","..kkkkk..."],revive:["..kk.kk...",".kppkppk..","kpWppppk..","kppppppk..",".kppppk...","..kppk....","...kk.....","..kkkk....",".kyyyyk..."]};
var PAL={k:"#1b1230",y:"#ffd23c",W:"#ffffff",c:"#2cf5ff",K:"#1a6a7a",g:"#3dff7a",r:"#ff4f5e",Y:"#ff8a1f",p:"#ff8fc0"};
function icon(id){if(N.icoUI&&N.ICOTAL[id]){var ta=N.ICOTAL[id],tc=N.icoUI({k:ta[0],id:ta[1]},32,1);tc.className="t2ic icx";return tc}var pmap={dmg:"dmg",hp:"hp",spd:"spd",mag:"mag",area:"area",reg:"reg",arm:"arm"};var c=document.createElement("canvas");c.width=c.height=16;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 if(pmap[id]){try{g.drawImage(N.icon("p",pmap[id]),0,0)}catch(e){}}else{var m=ICO[id]||ICO.crit,oy=Math.floor((16-m.length)/2);m.forEach(function(row,y){var ox=Math.floor((16-row.length)/2);for(var x=0;x<row.length;x++){var col=PAL[row[x]];if(col){g.fillStyle=col;g.fillRect(ox+x,oy+y,1,1)}}})}
 c.className="t2ic";return c}
SCR.taller=function(u){var w=h("div","tallerS t2");u.appendChild(w);var head=h("div","t2head");w.appendChild(head);head.appendChild(h("h1",null,"Taller"));var tag=U.chipsTag();head.appendChild(tag);
 var inv=h("span","t2inv");head.appendChild(inv);var rf=btn("Reembolsar todo","t2rf",function(){var s=spent();if(!s){N.toast("Nada que reembolsar","Todavía no compras mejoras");return}if(!rf.dataset.c){rf.dataset.c=1;rf.textContent="¿Seguro? Recuperas "+s.toLocaleString("es-MX")+" chips";SFX.play("aviso");return}
  N.S.chips+=s;var F=FREE();N.TALLER.forEach(function(q){N.S.up[q.id]=Math.min(lv(q.id),F[q.id]||0)});N.save();SFX.play("cofre");N.toast("Reembolso listo","+"+s.toLocaleString("es-MX")+" chips para armar otra combinación");delete rf.dataset.c;rf.textContent="Reembolsar todo";draw()});head.appendChild(rf);
 w.appendChild(h("p","sub","Mejoras permanentes para todos tus héroes. Las de abajo se abren subiendo niveles de su rama; cada rama remata con una mejora maestra. Puedes reembolsar todo sin perder nada."));
 var grid=h("div","t2grid");w.appendChild(grid);var sum=h("div","t2sum");w.appendChild(sum);
 function draw(){grid.innerHTML="";var nt=U.chipsTag();tag.replaceWith(nt);tag=nt;inv.textContent="Invertido: "+spent().toLocaleString("es-MX")+" chips";
  Object.keys(BR).forEach(function(b){var B=BR[b],col=h("div","t2col");col.style.setProperty("--bc",B.c);var bl=brLv(b);col.appendChild(h("div","t2bh","<b>"+B.n+"</b><span>"+B.d+"</span><em>Nivel de rama: "+bl+"</em>"));
   N.TALLER.filter(function(q){return q.b===b}).forEach(function(q){var l=lv(q.id),mx=l>=q.max,lock=!!q.req&&(bl-l)<q.req,cost=mx?0:q.c[l],can=!mx&&!lock&&N.S.chips>=cost;
    var n=h("div","t2n"+(q.cap?" cap":"")+(mx?" max":"")+(lock?" lock":""));n.appendChild(icon(q.id));var tx=h("div","t2t","<b>"+q.n+"</b><span>"+q.d+"</span>");n.appendChild(tx);
    var pips=h("div","pips");for(var i=0;i<q.max;i++)pips.appendChild(h("i",i<l?"on":""));tx.appendChild(pips);
    var lab=mx?"Máximo":lock?"🔒 "+q.req+" niveles de "+B.n:cost.toLocaleString("es-MX")+" chips";var bt=btn(lab,mx||lock?"locked":can?"prim":"locked",function(){if(mx||lock)return;if(N.S.chips<cost){SFX.play("bloqueado");N.toast("Te faltan chips",(cost-N.S.chips).toLocaleString("es-MX")+" más");return}N.S.chips-=cost;N.S.up[q.id]=l+1;N.save();SFX.play(q.cap?"logro":"cofre");if(q.cap)N.toast("¡Mejora maestra!",q.n);if(N.TALLER.every(function(z){return lv(z.id)>=z.max}))N.unlock("taller");draw()});n.appendChild(bt);col.appendChild(n)});grid.appendChild(col)});
  var L=[];var up=N.S.up||{};if(up.dmg)L.push("+"+(5*up.dmg)+" % daño");if(lv("crit"))L.push("+"+2*lv("crit")+" % crítico");if(lv("haste"))L.push("armas "+3*lv("haste")+" % más rápidas");if(lv("area"))L.push("+"+4*lv("area")+" % área");if(lv("amt"))L.push("+1 proyectil");
  if(up.hp)L.push("+"+10*up.hp+" vida");if(lv("arm"))L.push("-"+lv("arm")+" daño recibido");if(lv("reg"))L.push((.1*lv("reg")).toFixed(1)+" vida/s");if(lv("dodge"))L.push(2*lv("dodge")+" % esquiva");if(up.revive)L.push("+"+up.revive+" revivida");if(lv("second"))L.push("segunda oportunidad");
  if(up.mag)L.push("+"+10*up.mag+" % imán");if(up.xp)L.push("+"+5*up.xp+" % experiencia");if(up.chips)L.push("+"+10*up.chips+" % chips");if(up.spd)L.push("+"+3*up.spd+" % velocidad");if(up.reroll)L.push("+"+up.reroll+" cambios");if(lv("ban"))L.push("+"+lv("ban")+" destierros");if(lv("luck"))L.push(6*lv("luck")+" % cofre extra");if(lv("socio"))L.push("socio del barrio");
  sum.innerHTML="<b>Tus bonos permanentes</b>"+(L.length?"<p>"+L.join(" · ")+"</p>":"<p class='onote'>Aún no tienes mejoras. Empieza por Daño o Vida.</p>")}
 draw();w.appendChild(back("menu"))};
})(N);
