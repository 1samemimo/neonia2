/* NEONIA · Remake visual: íconos pixel art de menú y menú principal nuevo */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,SCR=U.SCR;
/* íconos 10×10: k=contorno, #=color, d=sombra, l=brillo, w=blanco, y=acento */
var IC={
 play:["..........","..kk......","..k#kk....","..k#l#kk..","..k#ll##k.","..k#ll##k.","..k#l#kk..","..k#kk....","..kk......",".........."],
 cal:[".k.k..k.k.","kkkkkkkkkk","k########k","kdddddddd k".replace(" ",""),"kkkkkkkkkk","kwwwwwwwwk","kwdwwdwwdk","kwwwwwwwwk","kwdwwdwyyk","kkkkkkkkkk"],
 amigos:["..kk..kk..",".k##kkllk.",".k##kkllk.","..kk..kk..",".kkkkkkkk.","k###kklllk","k###kklllk","kdddkkdddk","kkkkkkkkkk",".........."],
 heroe:["...kkkk...","..k####k..",".k##ll##k.",".k######k.",".kkkkkkkk.",".kwwkkwwk.",".kwyywyyk.".replace("wyyw","wyyw"),"..kwwwwk..","...kkkk...",".........."],
 taller:[".......kk.","......k#lk",".....k#lk.","....k#lk..","...k#lk...","..k#lk....",".kddk.....","kddk......","kdk.......",".k........"],
 tienda:["...kkkk...","..k.kk.k..",".kkkkkkkk.","k########k","k#lllll##k","k#l#yy#l#k","k##lllll#k","kdddddddd k".replace(" ",""),"kkkkkkkkkk",".........."],
 pase:["kkkkkkkkkk","k##k####lk","k##.#yy##k",".k#k####k.",".k#.#yy#k.","k##k####lk","kd#.#####k","kkkkkkkkkk","..........",".........."],
 codice:[".kkkkkkkk.","k###kk###k","k#l#kk#l#k","k###kk###k","k#l#kk#l#k","k###kk###k","kdddkkdddk","kwwwwwwwwk",".kkkkkkkk.",".........."],
 logros:["kkkkkkkkkk","k#k####k#k","k#k#ll#k#k",".kk####kk.","..k####k..","...kddk...","....kk....","...k##k...","..kkkkkk..","..kddddk.."],
 opc:["...kkkk...",".kk####kk.",".k##kk##k.","k##k..k##k","k#k....k#k","k#k....k#k","k##k..k##k",".k##kk##k.",".kk####kk.","...kkkk..."],
 cred:["..........",".kk...kk..","k##k.k##k.","k#l#k###k.","k########k".slice(0,10),".k######k.","..k####k..","...k##k...","....kk....",".........."],
 club:["........kk",".......k#k","......k#k.",".....k#k..","....k#k...","...k#k....","..klk.....",".kwk......","kkk.......",".........."],
gacha:["..kkkkkk..",".k######k.","k#lw##ly#k","k##y#lw##k","k#w##y##lk","kkkkkkkkkk","k#dddddd#k","k#dkyykd#k","k#dddddd#k","kkkkkkkkkk"],
 objetos:["kkkkkkkkk.","k##y####kk","k#yyy###kd","k##y####kd","k#######kd","k#lllll#kd","k#######kd","kkkkkkkkkd",".dddddddd.",".........."],
 loteria:[".kkkkkkk..",".kwwwwwk..",".kw#l#wkk.",".kw###wk#k",".kwd#dwk#k",".kwwwwwk#k",".kw###wk#k",".kwwwwwk#k",".kkkkkkk#k","...kkkkkk."],
 dev:["..kkkk....",".k####k...",".k#ll#kk..",".kk##k##k.","...kk.k#k.","......k#k.","......k#k.",".....k##k.",".....kddk.","......kk.."]};
var COL={play:["#2cf5ff","#c7fdff","#16a9c4"],cal:["#ff4f5e","#ffd0d5","#b8303d"],amigos:["#ff4fd8","#ffc2f2","#9a2a86"],heroe:["#2cf5ff","#d4feff","#1a8aa8"],taller:["#c9c3e8","#ffffff","#7a72a8"],tienda:["#ffd23c","#fff3b0","#b8901c"],
 pase:["#b07aff","#e6d4ff","#6a3cb0"],codice:["#7a6cff","#d8d2ff","#4a3ca8"],logros:["#ffd23c","#fff8c8","#b8901c"],opc:["#a59cd0","#ffffff","#6a6290"],cred:["#ff4f7a","#ffc2d2","#a8304e"],club:["#ffd23c","#fff3b0","#b8901c"],dev:["#ff9f3c","#ffd9a8","#a8601c"],gacha:["#ff4fd8","#cfe9ff","#b0308f"],objetos:["#3dff7a","#c8ffd8","#1c8a4a"],loteria:["#ff8a1f","#ffe0b0","#6a3a20"]};
var CACHE={};
function icon(k,size){var c=document.createElement("canvas");c.className="ic";c.width=c.height=10;var g=c.getContext("2d"),m=IC[k]||IC.play,cl=COL[k]||COL.play;
 for(var y=0;y<10;y++)for(var x=0;x<10;x++){var ch=(m[y]||"")[x];if(!ch||ch===".")continue;g.fillStyle=ch==="k"?"#0b0726":ch==="#"?cl[0]:ch==="l"?cl[1]:ch==="d"?cl[2]:ch==="w"?"#f4f0ff":ch==="y"?"#ffd23c":cl[0];g.fillRect(x,y,1,1)}
 if(size){c.style.width=c.style.height=size+"px"}c.setAttribute("aria-hidden","true");return c}
N.UI.pxIcon=icon;
function tile(ic,label,sub,fn,cls,badge){var b=btn("","tl "+(cls||""),fn);b.appendChild(icon(ic));b.appendChild(h("b",null,label));if(sub)b.appendChild(h("small",null,sub));if(badge){var bd=h("span","bdg",badge);bd.setAttribute("aria-label",badge);b.appendChild(bd)}b.setAttribute("aria-label",label+(sub?". "+sub:"")+(badge?". "+badge:""));return b}

SCR.menu=function(u){SFX.music("menu");var S=N.S,X=N.X,w=h("div","menu3");u.appendChild(w);var L=h("div","m3l"),Rr=h("div","m3r");w.appendChild(L);w.appendChild(Rr);
 var logo=h("div","logo3","NEONIA");logo.setAttribute("role","heading");logo.setAttribute("aria-level","1");L.appendChild(logo);
 var si=Math.min(S.lastStage||0,N.STAGES.length-1),rk=N.DIFF[S.lastRisk!=null&&N.DIFF[S.lastRisk]?S.lastRisk:4];
 L.appendChild(tile("play","JUGAR",(S.st.runs?"Sigue en ":"Empieza en ")+N.STAGES[si].n+" · "+rk.n,function(){N.PULE?N.PULE.jugar():N.go("prep")},"big prim play"));
 var dy=X.daily(),dp=X.S().dlog[dy.key]!=null,r1=h("div","m3row");L.appendChild(r1);
 r1.appendChild(tile("cal","Reto diario",CH.D[dy.hero].n+" · "+N.STAGES[dy.stage].n,function(){N.go("diario")},"",dp?null:"HOY"));
 var av=N.NET.available();r1.appendChild(tile("amigos","Con amigos",av?(N.NET.rj?"Sala "+N.NET.code:"Salas en línea"):"Dentro de claude.ai",function(){if(N.NET.available())N.go("amigos");else N.toast("Con amigos","Abre NEONIA en claude.ai (desde el enlace) para crear o unirte a una sala.")}));
 var G=h("div","m3grid");L.appendChild(G);var own=N.HEROES.filter(function(x){return S.owned[x.id]}).length,cc=N.CODEX.count(),sh=N.SHOP,gift=sh&&S.gift!==X.today(),pend=sh?sh.pending():0,tier=sh?sh.tier():0;
 var ms=sh?sh.missions().filter(function(m){return!m.done}).length:0;
 G.appendChild(tile("heroe","Héroes",own+"/"+N.HEROES.length,function(){N.go("heroes")}));
 G.appendChild(tile("taller","Taller","Mejoras",function(){N.go("taller")}));
 G.appendChild(tile("tienda","Tienda",gift?"Regalo listo":"Ofertas",function(){N.go("tienda")},"",gift?"¡1!":null));
 G.appendChild(tile("pase","Pase","Nv "+tier+(ms?" · "+ms+" misiones":""),function(){N.go("pase")},"",pend?pend+"":null));
 var gf=N.GACHA?N.GACHA.S().f:0,gfree=N.GACHA&&N.GACHA.S().day!==(N.X&&N.X.today?N.X.today():"");G.appendChild(tile("gacha","Cápsulas",gfree?"Tirada gratis":gf+" fichas",function(){N.go("gacha")},"",gfree?"GRATIS":gf?gf+"":null));
 G.appendChild(tile("codice","Códice",cc.a+"/"+cc.t,function(){N.go("codice")}));
 G.appendChild(tile("objetos","Objetos","Biblia",function(){N.go("objetos")}));
 var lts=N.LOT?N.LOT.S():null;G.appendChild(tile("loteria","Lotería",lts?Object.keys(lts.mk).length+"/16 en tu tabla":"Tu tabla",function(){N.go("loteria")}));
 G.appendChild(tile("logros","Logros",Object.keys(S.ach).length+"/"+N.ACH.length,function(){N.go("logros")}));
 if(N.SEC.secrets()>=3)G.appendChild(tile("club","Club","Poesía",function(){N.go("club")},"club"));
 if(N.CLOUD&&N.CLOUD.isDev())G.appendChild(tile("dev","Dev",N.sandbox?"Prueba ON":"Solo tú",function(){N.go("dev")},"devb"));
 var F=h("div","m3foot");L.appendChild(F);F.appendChild(tile("opc","Opciones",null,function(){N.go("opciones")}));if(N.PERFIL)F.appendChild(tile("heroe",N.PERFIL.yo?N.PERFIL.yo.n.replace(/[<>&]/g,""):"Perfil",null,function(){N.go("perfil")},"tperf"));F.appendChild(tile("cred","Créditos",null,function(){N.go("creditos")}));
 /* derecha: héroe en su pedestal */
 var top=h("div","m3top");Rr.appendChild(top);top.appendChild(U.chipsTag());if(sh){var pp=h("div","mpass","<span>Pase "+tier+"</span><i><u style='width:"+Math.round((tier>=N.SPASS.TIERS?1:(S.pass.xp%N.SPASS.XP)/N.SPASS.XP)*100)+"%'></u></i>");top.appendChild(pp)}
 var ped=h("div","ped");Rr.appendChild(ped);var hc=U.heroCanvas(S.sel,220,"idle");ped.appendChild(hc);var H0=N.hero(S.sel);
 Rr.appendChild(h("div","hname",CH.D[S.sel].n));var tt=sh&&S.title?sh.titleName(S.title):"";Rr.appendChild(h("div","ttl",tt?"«"+tt+"»":H0.r));
 var st=S.st;Rr.appendChild(h("div","mstats","<span><b>"+st.runs+"</b> partidas</span><span><b>"+st.kills.toLocaleString("es-MX")+"</b> bajas</span><span><b>"+st.bosses+"</b> jefes</span>"));
 Rr.appendChild(btn("Cambiar héroe","chg",function(){N.go("heroes")}))};
})(N);
