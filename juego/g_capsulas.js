/* NEONIA · CÁPSULAS 3.0: el puesto, los premios y la apertura, hechos otra vez.
   · Tres máquinas: la del barrio, la destacada (cambia cada lunes) y la de temporada.
   · Premios que se usan: compañeros que te siguen, trajes, remates, fondos y marcos para tu tarjeta. Lo que ya tienes no vuelve a salir
     (menos los compañeros y las estampas, que suben de nivel).
   · Vitrina: se ve TODO lo que puede salir, y casi todo se puede canjear con estrellitas. Nadie depende solo de la suerte.
   · Garantías a la vista: épico cada 10, legendario a las 50, y si tu legendario no fue el destacado, el siguiente sí.
   · Apertura: le das vuelta a la manivela, ruedan las cápsulas y se abren una por una; el color va subiendo cuando viene algo bueno.
   Todo se gana jugando. Nada cuesta dinero real. */
(function(N){"use strict";
var G=N.GACHA,U=N.UI,CO=N.COMPAS,CU=N.CUENTA,TE=N.TEMPORADA,SH=N.SHOP,X=N.X;if(!G||!U||!CO||!CU)return;
var h=U.h,btn=U.btn,SCR=U.SCR,M=Math,TAU=M.PI*2,rd=M.round,fl=M.floor,sn=M.sin,cs=M.cos,CP=N.CAPS={err:null},oldG=SCR.gacha,INK="#1b1230";
function warn(e){if(!CP.err){CP.err=String(e&&e.stack||e);console.warn("cápsulas",e)}}
function num(v){return(+v||0).toLocaleString("es-MX")}
function pick(a){return a[fl(M.random()*a.length)]}
function hn(id){return window.CH&&CH.D[id]?CH.D[id].n:id}
function S(){var g=G.S();if(g.st==null)g.st=0;if(g.sg==null)g.sg=0;if(g.day==null)g.day="";return g}
function hoy(){return X.today()}
function semana(){return fl((Date.now()/864e5+3)/7)}
function quedan(){var d=Date.now()/864e5+3;return M.max(1,M.ceil(7-d%7))}
var RAR=[{id:"c",n:"Común",st:"★",col:"#b8b0d8",p:.42},{id:"r",n:"Raro",st:"★★",col:"#2cf5ff",p:.42},{id:"e",n:"Épico",st:"★★★",col:"#c08aff",p:.135},{id:"l",n:"Legendario",st:"★★★★",col:"#ffd23c",p:.025}],RI={c:0,r:1,e:2,l:3};
G.RAR=RAR;var PE=10,PL=50,SOFT=36;CP.RAR=RAR;
function rar(id){return RAR[RI[id]]}
function pool(){return N.HEROES.filter(function(H){return H.price!==-2})}
function rand(L){return L.length?pick(L):null}

/* ================= MÁQUINAS ================= */
function trajesDe(f){var L=[];N.HEROES.forEach(function(H){if(!N.S.owned[H.id])return;var k=X.trajeDe(H.id);if(k&&(!f||!X.skinOwned(H.id,k)))L.push([H.id,k])});return L}
CP.maquinas=function(){var w=semana(),L=CO.L.filter(function(q){return q.r==="l"&&!q.temp}),T=trajesDe(0),F=G.featured(),out=[];
 out.push({id:"barrio",n:"La del barrio",c:"#ff4fd8",th:{a:"#ff4fd8",d:"#8a2a78",l:"#ffb0ec",t:"CAPSULAS"},sub:"De todo un poco. Aquí salen todos los premios.",L:L[(w+1)%L.length].id,T:T.length?T[(w*7+3)%T.length]:null});
 out.push({id:"dest",n:"Destacada",c:"#ffd23c",th:{a:"#ffd23c",d:"#a87a10",l:"#fff1a8",t:"DESTACADA",oro:1},L:L[w%L.length].id,T:T.length?T[(w*5+1)%T.length]:null,F:F,dias:quedan(),sub:CO.BY[L[w%L.length].id].n+(T.length?" y "+N.SKINS[T[(w*5+1)%T.length][1]].n:"")+" salen más."});
 if(TE&&TE.viva())out.push({id:"temp",n:"De Reyes",c:"#ff5a6a",th:{a:"#e8304e",d:"#1f7a44",l:"#ffe98a",t:"REYES",oro:1},L:"camellito",T:X.trajesTemp?X.trajesTemp()[0]:null,E:X.trajesTemp?null:"pinatita",dias:TE.dias(),sub:"Camellito, Piñatita y los trajes de Reyes solo salen aquí."});return out};
function maq(id){var L=CP.maquinas();return L.filter(function(q){return q.id===id})[0]||L[0]}

/* ================= PREMIOS ================= */
function sinTener(L,f,temp){return L.filter(function(q){return q.r===f&&(temp?q.temp:!q.temp)})}
function cosm(r,temp){var o=[];sinTener(CU.FO,r,temp).forEach(function(q){if(!CU.tieneF(q.id))o.push({k:"fondo",id:q.id})});sinTener(CU.MA,r,temp).forEach(function(q){if(!CU.tieneM(q.id))o.push({k:"marco",id:q.id})});return o}
function remates(r,temp){return sinTener(CO.RM,r,temp).filter(function(q){return!CO.S().rm[q.id]}).map(function(q){return{k:"remate",id:q.id}})}
function compa(r,temp){var L=sinTener(CO.L,r,temp),n=L.filter(function(q){return!CO.lv(q.id)}),u=L.filter(function(q){return CO.lv(q.id)<5});L=n.length&&M.random()<.7?n:u.length?u:L;return L.length?{k:"comp",id:pick(L).id}:null}
function estampa(B){return B.id==="dest"&&B.F&&M.random()<.5?pick(B.F):pick(pool()).id}
function dorada(){var g=N.S.gold||(N.S.gold={}),L=N.LOT?N.LOT.CARDS.filter(function(c){return!g[c.id]}):[];return L.length?{k:"gold",id:pick(L).id}:null}
function recolor(){var L=[];N.HEROES.forEach(function(H){if(!N.S.owned[H.id])return;for(var j=1;j<=3;j++)if(!X.skinOwned(H.id,j))L.push({k:"skin",pick:[H.id,j]})});return rand(L)}
function traje(){var q=rand(trajesDe(1));return q?{k:"skin",pick:q}:null}
function mejora(){var L=(N.TALLER||[]).filter(function(u){return!u.cap&&!u.req&&(N.S.up[u.id]||0)<u.max});return L.length?{k:"upg",id:pick(L).id}:null}
function saldo(L){var t=0,i,x;L=L.filter(function(q){return q[0]>0&&q[1]});L.forEach(function(q){t+=q[0]});x=M.random()*t;for(i=0;i<L.length;i++){x-=L[i][0];if(x<=0)return L[i][1]}return L.length?L[L.length-1][1]:{k:"chips",v:300}}
function premio(r,B,g){var SS=SH.S(),T=[];
 if(r==="c")return saldo([[36,{k:"chips",v:100+fl(M.random()*11)*10}],[40,{k:"boost",id:pick(N.BOOSTS).id,q:1}],[24,{k:"estr",v:2+fl(M.random()*2)}]]);
 if(r==="r"){N.TRAILS.forEach(function(t){if(t.p&&!SS.trails[t.id])T.push({k:"trail",id:t.id})});["cazabugs","noctambulo","tianguis"].forEach(function(t){if(!SS.titles[t])T.push({k:"title",id:t})});
  return saldo([[30,compa("r")],[14,rand(remates("r"))],[24,rand(cosm("r"))],[21,{k:"stamp",id:estampa(B),q:1}],[8,rand(T)],[4,{k:"boost",id:pick(N.BOOSTS).id,q:2}]])}
 if(r==="e"){if(B.id==="temp"&&M.random()<.55){var te=remates("e",1).concat(cosm("e",1),(X.trajesTemp?X.trajesTemp():[]).filter(function(q){return N.S.owned[q[0]]&&!X.skinOwned(q[0],q[1])}).map(function(q){return{k:"skin",pick:q}}));if(te.length&&M.random()<.55)return pick(te);return{k:"comp",id:"pinatita"}}
  if(B.id==="dest"&&M.random()<.5){if(B.T&&!X.skinOwned(B.T[0],B.T[1]))return{k:"skin",pick:B.T};return{k:"stamp",id:pick(B.F),q:2}}
  return saldo([[26,compa("e")],[20,traje()],[14,rand(cosm("e"))],[9,rand(remates("e"))],[12,{k:"stamp",id:estampa(B),q:2}],[10,dorada()],[5,recolor()],[4,mejora()]])}
 /* legendario: en las máquinas con estrella, mitad y mitad; si no te tocó, el siguiente es seguro */
 if(B.id!=="barrio"){if(g.sg||M.random()<.5){g.sg=0;return{k:"comp",id:B.L}}g.sg=1}
 var un=pool().filter(function(H){return!N.S.owned[H.id]}),L=remates("l").concat(cosm("l"));if(!(N.S.gcSk&&Object.keys(N.S.gcSk).length))L.push({k:"gskin"});if(!SS.trails.cometa)L.push({k:"trail",id:"cometa"});if(!SS.titles.suertudo)L.push({k:"title",id:"suertudo"});
 var cL=compa("l");if(cL&&B.id==="dest"&&cL.id===B.L)cL=compa("l");
 return saldo([[42,cL],[30,un.length?{k:"hero",id:pick(un).id}:null],[24,rand(L)],[un.length?4:12,{k:"stamp",id:estampa(B),q:3}]])}
function estampar(id,q){var s=N.S,FA=s.fama||(s.fama={}),FR=s.frag||(s.frag={});if(s.owned[id]){var a=FA[id]||0,b=M.min(10,a+q),ov=a+q-b;FA[id]=a+q;if(ov>0)S().st+=ov*3;return{t:"Estampa de "+hn(id)+(q>1?" ×"+q:""),s:ov>0&&a>=10?"Fama al máximo: +"+ov*3+" estrellitas":"Fama "+M.min(10,a)+" → "+b,nv:0}}
 var f=(FR[id]||0)+q;if(f>=5){s.owned[id]=1;FR[id]=f-5;if(N.unlock)N.unlock("fragmentos");return{t:"¡Desbloqueaste a "+hn(id)+"!",s:"Juntaste sus 5 fragmentos",nv:1}}FR[id]=f;return{t:"Fragmento de "+hn(id)+(q>1?" ×"+q:""),s:f+" de 5 para desbloquearlo",nv:0}}
var SOB={r:6,e:15,l:40};
function da(p){var s=N.S,q,n;
 if(p.k==="stamp")return estampar(p.id,p.q);
 if(p.k==="hero"&&s.owned[p.id])return estampar(p.id,3);
 if(p.k==="comp"){q=CO.da(p.id,1);n=CO.BY[p.id];if(q.sobra){S().st+=SOB[n.r];return{t:n.n,s:"Ya está al máximo: +"+SOB[n.r]+" estrellitas",nv:0}}return{t:n.n,s:q.nuevo?n.d:"Sube a nivel "+q.lv+": su gracia sale más seguido",nv:q.nuevo?1:0,lv:q.lv}}
 if(p.k==="remate"){n=CO.daRemate(p.id);return{t:"Remate "+CO.RB[p.id].n,s:"Así truenan los bugs que vences",nv:1}}
 if(p.k==="fondo"){CU.daFondo(p.id);return{t:"Fondo "+CU.FB[p.id].n,s:"Para tu tarjeta de jugador",nv:1}}
 if(p.k==="marco"){CU.daMarco(p.id);return{t:"Marco "+CU.MB[p.id].n,s:"Para tu tarjeta de jugador",nv:1}}
 if(p.k==="estr"){S().st+=p.v;return{t:p.v+" estrellitas extra",s:"Para canjear en la vitrina",nv:0}}
 if(p.k==="skin"){s.skins[p.pick[0]+":"+p.pick[1]]=1;if(N.unlock)N.unlock("skin1");var K=N.SKINS[p.pick[1]];return{t:(K.f==="traje"?"Traje ":"Color ")+K.n,s:"Para "+hn(p.pick[0]),nv:1}}
 if(p.k==="gold"){(s.gold||(s.gold={}))[p.id]=1;return{t:"Carta dorada: "+N.LOT.card(p.id).n,s:"+8 % de daño cada vez que la elijas",nv:1}}
 var t=G._grant0(p);return{t:t.replace(/^[^\wÀ-ÿ¡«]+/,""),s:{chips:"Para el Taller y la Tienda",boost:"Úsalo en tu próxima partida",trail:"Rastro que dejas al correr",title:"Para tu tarjeta de jugador",hero:"Ya lo puedes elegir",upg:"Mejora permanente",gskin:"Para todos tus héroes"}[p.k]||"",nv:/chips|boost|upg/.test(p.k)?0:1}}
CP.da=da;CP.premio=premio;
G.pull=function(ban,free){var g=S(),B=maq(ban||"barrio");if(!free){if(g.f<1)return null;g.f--}g.n++;g.p10++;g.p50++;g.st++;
 var so=g.p50>SOFT?(g.p50-SOFT)*.055:0,x=M.random(),r=g.p50>=PL||x<RAR[3].p+so?"l":g.p10>=PE||x<RAR[3].p+so+RAR[2].p?"e":x<RAR[3].p+so+RAR[2].p+RAR[1].p?"r":"c";
 if(r==="l"){g.p50=0;g.p10=0}else if(r==="e")g.p10=0;var p=premio(r,B,g);p.r=r;var o=da(p);g.hist.unshift({r:r,t:o.t});if(g.hist.length>20)g.hist.length=20;
 if(N.unlock){N.unlock("capsula1");if(r==="l")N.unlock("capsulaL")}if(g.n>=50)SH.S().titles.capsulero=1;N.save();return{r:r,t:o.t,s:o.s,nv:o.nv,lv:o.lv,p:p}};

/* ================= CÓMO SE VE CADA PREMIO ================= */
var TIPO={comp:"Compañero",remate:"Remate",fondo:"Fondo de tarjeta",marco:"Marco de tarjeta",stamp:"Estampa",hero:"Héroe",gold:"Lotería",chips:"Chips",boost:"Potenciador",trail:"Estela",title:"Título",upg:"Taller",gskin:"Color",estr:"Estrellitas"};
function tipo(p){return p.k==="skin"?(N.SKINS[p.pick[1]].f==="traje"?"Traje":"Color"):TIPO[p.k]||""}
/* g=1 grande (apertura) · 0 chico (cuadrícula) */
function arte(p,g){var e;
 if(p.k==="comp")e=CO.lienzo(p.id,g?3:2,g?2:1);
 else if(p.k==="skin"||p.k==="hero"||p.k==="gskin"||p.k==="stamp"){e=U.heroCanvas(p.k==="skin"?p.pick[0]:p.k==="gskin"?N.S.sel:p.id,g?216:72,"idle");if(p.k==="skin")e.dataset.sk=p.pick[1];else if(p.k==="gskin")e.dataset.sk=X.galIdx();else e.dataset.sk=0;e.style.width=e.style.height=(g?216:72)+"px"}
 else if(p.k==="remate"){e=CO.muestra(p.id,g?84:44,g?84:44);e.style.width=e.style.height=(g?210:72)+"px"}
 else if(p.k==="fondo"){e=CU.fondo(p.id,g?120:72,g?66:42,0);e.style.width=(g?240:72)+"px";e.style.height=(g?132:42)+"px"}
 else if(p.k==="marco"){var o=CU.yo();o.mk=p.id;e=CU.avatar(g?60:34,g?3:2,o)}
 else if(p.k==="gold"){e=N.LOT.cardEl(p.id,g?4:2);e.style.imageRendering="pixelated"}
 else if(p.k==="estr"){e=estrellota(g?5:2)}
 else{e=G.itemArt(p);e.style.width=e.style.height=(g?192:48)+"px";e.style.imageRendering="pixelated"}
 e.classList.add("gcA");return e}
CP.arte=arte;
function estrellota(z){var c=document.createElement("canvas");c.width=c.height=32;var g=c.getContext("2d");[[16,17,14,6,INK],[16,16,12,5,"#ffb02e"],[15,15,9,4,"#ffe98a"]].forEach(function(q){for(var y=0;y<32;y++)for(var x=0;x<32;x++){var a=M.atan2(y+.5-q[1],x+.5-q[0])+M.PI/2,k=M.abs(((a/(TAU/5)%1)+1)%1-.5)*2,r=q[3]+(q[2]-q[3])*k*k;if(M.hypot(x+.5-q[0],y+.5-q[1])<=r){g.fillStyle=q[4];g.fillRect(x,y,1,1)}}});c.style.width=c.style.height=32*z+"px";c.style.imageRendering="pixelated";return c}
/* ponerse lo que salió */
function puesto(p){var s=N.S,SS=SH.S();if(p.k==="comp")return CO.S().on===p.id;if(p.k==="remate")return CO.S().r===p.id;if(p.k==="fondo")return CU.S().bg===p.id;if(p.k==="marco")return CU.S().mk===p.id;if(p.k==="skin")return((s.skin&&s.skin[p.pick[0]])|0)===p.pick[1];if(p.k==="trail")return SS.trail===p.id||s.trail===p.id;if(p.k==="title")return s.title===p.id;if(p.k==="hero")return s.sel===p.id;return null}
function ponte(p){var s=N.S;if(p.k==="comp")CO.S().on=p.id;else if(p.k==="remate")CO.S().r=p.id;else if(p.k==="fondo")CU.S().bg=p.id;else if(p.k==="marco")CU.S().mk=p.id;else if(p.k==="skin"){s.skin=s.skin||{};s.skin[p.pick[0]]=p.pick[1]}else if(p.k==="trail")s.trail=p.id;else if(p.k==="title")s.title=p.id;else if(p.k==="hero")s.sel=p.id;N.save();SFX.play("elegir")}
function tengo(p){var s=N.S;return p.k==="comp"?CO.lv(p.id)>0:p.k==="remate"?!!CO.S().rm[p.id]:p.k==="fondo"?CU.tieneF(p.id):p.k==="marco"?CU.tieneM(p.id):p.k==="skin"?X.skinOwned(p.pick[0],p.pick[1]):p.k==="hero"||p.k==="stamp"?!!s.owned[p.id]:p.k==="gold"?!!(s.gold&&s.gold[p.id]):p.k==="trail"?!!SH.S().trails[p.id]:p.k==="title"?!!SH.S().titles[p.id]:false}
var PR={comp:{r:30,e:70,l:160},remate:{r:25,e:45,l:90},fondo:{r:20,e:40,l:80},marco:{r:20,e:40,l:80},skin:{e:80},gold:{e:35},stamp:{r:20}};
function precio(p){var q=PR[p.k];return q?q[p.r]||0:0}
function rareza(p){return p.k==="comp"?CO.BY[p.id].r:p.k==="remate"?CO.RB[p.id].r:p.k==="fondo"?CU.FB[p.id].r:p.k==="marco"?CU.MB[p.id].r:p.k==="gold"||p.k==="skin"?"e":p.k==="stamp"?"r":"l"}
function nombre(p){return p.k==="comp"?CO.BY[p.id].n:p.k==="remate"?CO.RB[p.id].n:p.k==="fondo"?CU.FB[p.id].n:p.k==="marco"?CU.MB[p.id].n:p.k==="skin"?N.SKINS[p.pick[1]].n:p.k==="hero"||p.k==="stamp"?hn(p.id):p.k==="gold"?N.LOT.card(p.id).n:p.id}
/* ficha de un premio */
function ficha(p,re,res){p.r=p.r||rareza(p);var R=rar(p.r),v=CU.ventana(tipo(p),"gcF"),c=v.c,t=tengo(p),b=h("div","gcFa");v.o.style.setProperty("--rc",R.col);b.appendChild(arte(p,1));c.appendChild(b);c.appendChild(h("i","gcSt",R.st+" "+R.n));var n=h("b","gcFn");n.textContent=nombre(p);c.appendChild(n);
 var d=p.k==="comp"?CO.BY[p.id].d:p.k==="skin"?"Traje para "+hn(p.pick[0])+(t?".":". Se anima igual que el original.")+(N.S.owned[p.pick[0]]?"":" Todavía no tienes a "+hn(p.pick[0])+"."):p.k==="remate"?"Así truenan los bugs que vences. Solo se ve, no pega más.":p.k==="fondo"||p.k==="marco"?"Se ve en tu tarjeta de jugador y en el menú.":p.k==="stamp"?(t?G.famaTxt(p.id):"Con 5 fragmentos se desbloquea. Llevas "+((N.S.frag&&N.S.frag[p.id])||0)+"."):p.k==="gold"?"Esa carta de la Lotería te da +8 % de daño cada vez que la eliges.":res?res.s:"";c.appendChild(h("p","onote",d));
 if(p.k==="comp"){var lv=CO.lv(p.id),l=h("div","gcLv");for(var i=1;i<=5;i++)l.appendChild(h("i",i<=lv?"on":""));l.appendChild(h("span",null,lv?"Nivel "+lv+" de 5 · su gracia sale cada "+rd(CO.cd(p.id,lv))+" s":"Repetido sube de nivel (máximo 5)"));c.appendChild(l)}
 var ro=h("div","gcBo");c.appendChild(ro);
 if(t&&puesto(p)!==null){var on=puesto(p);ro.appendChild(btn(on?"✓ Puesto":p.k==="comp"?"Que me acompañe":p.k==="hero"?"Elegirlo":"Ponérmelo",on?"":"big prim",function(){ponte(p);v.cierra();re&&re()}))}
 var co=precio(p),pu=p.k==="comp"?CO.lv(p.id)<5:p.k==="stamp"?true:!t;if(co&&pu&&!res){var g=S(),ok=g.st>=co,tm=(p.k==="comp"?CO.BY[p.id]:p.k==="remate"?CO.RB[p.id]:p.k==="fondo"?CU.FB[p.id]:p.k==="marco"?CU.MB[p.id]:{}).temp;if(tm&&!(TE&&TE.viva()))c.appendChild(h("p","onote","Regresa en diciembre."));else{var bb=btn((t?p.k==="comp"?"Subir de nivel":"Otra estampa":"Canjear")+" · ✦ "+co,ok&&!t?"prim":"",function(){if(S().st<co){SFX.play("bloqueado");N.toast("Te faltan "+(co-S().st)+" estrellitas","Cada tirada te da 1 y los repetidos dan más");return}S().st-=co;var o=da(p);N.save();SFX.play("fanfarria");v.cierra();N.toast(o.t,o.s);re&&re()});if(!ok)bb.classList.add("gcNo");ro.appendChild(bb);c.appendChild(h("p","onote gcTe","Tienes ✦ "+g.st))}}
 return v}
CP.ficha=ficha;

/* ================= EL PUESTO (escena viva) ================= */
function R(g,x,y,w,q,c){g.fillStyle=c;g.fillRect(rd(x),rd(y),rd(w),rd(q))}
function luzP(g,x,y,rx,ry,c,a){for(var i=3;i>0;i--){g.globalAlpha=a*(.35+.2*(3-i));g.fillStyle=c;for(var j=-ry*i/3;j<=ry*i/3;j++){var w=M.sqrt(M.max(0,1-M.pow(j/(ry*i/3),2)))*rx*i/3;g.fillRect(rd(x-w),rd(y+j),rd(w*2),1)}}g.globalAlpha=1}
function toldo(g,W,y,al,c1,c2,t){for(var x=0,i=0;x<W;x+=12,i++){var c=i%2?c2:c1;R(g,x,y,12,al,c);R(g,x,y,12,2,i%2?"#ffffff":c1);R(g,x,y+al,12,3,c);R(g,x+1,y+al+3,10,2,c);R(g,x+3,y+al+5,6,1,c)}R(g,0,y+al-3,W,1,"rgba(10,4,30,.35)");for(i=0;i<W/13;i++){var on=(fl(t*5)+i)%4;R(g,i*13+5,y+al+8+(i%2),3,3,on?"#ffb84a":"#fff6d0");R(g,i*13+6,y+al+7+(i%2),1,1,"#4a3a2a")}}
var MQ=document.createElement("canvas");
function pedestal(g,x,y,w,c,cd){R(g,x-w/2-1,y-1,w+2,16,INK);R(g,x-w/2,y,w,3,c);R(g,x-w/2+2,y+3,w-4,11,cd);R(g,x-w/2+2,y+3,3,11,c);for(var i=0;i<3;i++)R(g,x-6+i*5,y+7,2,2,"#ffffff")}
CP.escena=function(g,W,H,t,B,o){o=o||{};var cx=rd(W/2),piso=H-26,i,x,y,te=B.id==="temp",ds=B.id==="dest";g.imageSmoothingEnabled=false;
 if(te){CU.FB.reyes.f(g,W,piso,t);R(g,0,piso-34,W,34,"rgba(20,8,40,.35)")}
 else if(ds){R(g,0,0,W,H,"#1c0a2e");for(x=0;x<W;x+=7){var on=sn(x*.32)*3;R(g,x,0,7,piso,["#5a1030","#7a1838","#9a2444","#7a1838"][(x/7)%4]);R(g,x+on*.2,0,1,piso,"#b8385a")}for(i=0;i<2;i++){var lx=cx+(i?-1:1)*W*.46,sw=sn(t*.7+i*2)*14;g.globalAlpha=.13;g.fillStyle="#ffe98a";g.beginPath();g.moveTo(lx,0);g.lineTo(cx-46+sw,piso);g.lineTo(cx+46+sw,piso);g.fill();g.globalAlpha=1}}
 else{var C=["#160b38","#1e0f48","#2c1560","#421e74"];C.forEach(function(c,j){R(g,0,piso*j/4,W,piso/4+1,c)});for(x=-4,i=0;x<W;i++){var w=16+(i*7)%13,al=piso*(.4+((i*37)%50)/130);R(g,x,piso-al,w,al,"#1a0c3c");for(y=piso-al+5;y<piso-8;y+=7)for(var a=x+3;a<x+w-4;a+=5)if((a*7+y*3+i*11)%5<2)R(g,a,y,2,3,(fl(t*.4)+a)%9?["#ffb84a","#2cf5ff","#ff8ad8"][(a+rd(y))%3]:"#2a1650");x+=w+2}
  /* repisas con mercancía */[[2,0],[W-38,1]].forEach(function(q){for(var r=0;r<2;r++){var yy=piso-78+r*30;R(g,q[0]-1,yy+17,38,4,INK);R(g,q[0],yy+17,36,2,"#a8643a");for(var k=0;k<3;k++){var c=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff8a3d","#b07aff"][(k+r*3+q[1]*2)%6];R(g,q[0]+1+k*12,yy+5,11,12,INK);R(g,q[0]+2+k*12,yy+6,9,10,c);R(g,q[0]+2+k*12,yy+6,9,2,"#ffffff");R(g,q[0]+5+k*12,yy+9,3,4,INK)}}})}
 /* piso con reflejo */
 R(g,0,piso,W,H-piso,ds?"#2a0f2c":te?"#2c1440":"#1c1040");for(i=0;i<W/18+1;i++)R(g,i*18-((H-piso)%3),piso,1,H-piso,"rgba(255,255,255,.05)");R(g,0,piso,W,1,B.c);R(g,0,piso+12,W,1,"rgba(255,255,255,.06)");
 luzP(g,cx,piso+10,74,11,B.c,.2);
/* toldo atrás del letrero */
 if(te)toldo(g,W,0,13,"#e8304e","#2fa85a",t);else if(!ds)toldo(g,W,0,13,"#ff4fa0","#fff2e4",t);else{for(x=0,i=0;x<W;x+=16,i++){R(g,x,0,16,8,"#c83a5a");R(g,x+1,8,14,4,"#c83a5a");R(g,x+4,12,8,2,"#c83a5a");R(g,x,0,1,9,"#7a1838");R(g,x+3,13,10,1,"#ffd23c")}R(g,0,0,W,2,"#ffd23c")}
 /* máquina */
 G.drawMachine(MQ,t,o.crank||0,o.drop||null,B.th);var mx=cx-64+(o.sh||0),my=piso-150+(o.dy||0);
 g.save();g.globalAlpha=.13;g.beginPath();g.rect(0,piso+2,W,H-piso);g.clip();g.translate(0,(piso+5)*2-1);g.scale(1,-1);g.drawImage(MQ,mx,my);g.restore();
 g.drawImage(MQ,mx,my);
 /* adorno de arriba */
 var ax=cx,ay=my-1;if(ds){R(g,ax-12,ay-9,24,10,INK);R(g,ax-11,ay-3,22,4,"#ffd23c");for(i=0;i<5;i++){R(g,ax-11+i*5,ay-8+(i%2)*2,2,6,"#ffd23c");R(g,ax-11+i*5,ay-9+(i%2)*2,2,2,i%2?"#2cf5ff":"#ff4f6a")}}else{var k=8,cS=te?"#ffe98a":"#2cf5ff";for(i=0;i<10;i++){var an=-M.PI/2+i/10*TAU,q=i%2?3:k;for(var j=0;j<q;j++)R(g,ax+cs(an)*j-1,ay-5+sn(an)*j-1,2,2,j>q-3?"#ffffff":cS)}}
 /* lo mejor de la semana, en su pedestal */
 if(!o.solo){var px=M.max(21,cx-78),qx=M.min(W-21,cx+78),yP=piso+1;luzP(g,px,yP+2,19,5,"#ffffff",.12);luzP(g,qx,yP+2,19,5,"#ffffff",.12);
  pedestal(g,px,yP,36,B.c,B.th.d);pedestal(g,qx,yP,36,B.c,B.th.d);
  var f=fl(t*7)%6,im=CO.cuadro(B.L,fl(t/2.6)%2&&t%2.6<.7?"gracia":"idle",f,1),z=CO.BY[B.L].fly?5+rd(sn(t*3)*1.5):0;if(im)g.drawImage(im,px-18,yP-33-z);
  if(B.E){im=CO.cuadro(B.E,"idle",f,1);if(im)g.drawImage(im,qx-18,yP-33)}
  else if(B.T){try{var he=N.heroF(B.T[0],"idle",fl(t*8)%8,B.T[1]);g.drawImage(he,qx-(he.width>>1),yP-he.height+3)}catch(e){}}
  for(i=0;i<5;i++){var u=(t*.6+i*.21)%1,sx=(i%2?qx:px)+sn(i*2.6)*17,sy=yP-6-u*34;if(u<.8)R(g,sx,sy,1,1,"#fff6c0")}}};

/* ================= PANTALLA ================= */
var MB=null,ocup=false;
function girar(B,k,free,re){if(ocup)return;var g=S(),need=k===10?9:1;if(!free&&g.f<need){SFX.play("bloqueado");faltan(need-g.f,re);return}if(free)g.day=hoy();if(k===10)g.f+=1;var L=[];for(var i=0;i<k;i++)L.push(G.pull(B.id,free&&i===0));ocup=true;CP.abre(L.filter(Boolean),B,function(otra){ocup=false;re();if(otra)girar(maq(B.id),k,false,re)})}
function faltan(n,re){var v=CU.ventana(n===1?"Te falta 1 ficha":"Te faltan "+n+" fichas"),c=v.c;c.appendChild(h("p","onote","Se ganan jugando: 1 por misión del pase, 1 por cada jefe que venzas, por el regalo diario y al subir de nivel de jugador."));var co=n*150,ok=N.S.chips>=co;var b=btn("Cambiar "+num(co)+" chips por "+n+(n===1?" ficha":" fichas"),"big"+(ok?" prim":""),function(){if(N.S.chips<co){SFX.play("bloqueado");N.toast("Te faltan chips","Llevas "+num(N.S.chips));return}N.S.chips-=co;S().f+=n;N.save();SFX.play("compra");v.cierra();re()});c.appendChild(b);if(!ok)c.appendChild(h("p","onote","Tienes "+num(N.S.chips)+" chips."));c.appendChild(btn("Jugar por fichas","big",function(){v.cierra();N.PULE?N.PULE.jugar():N.go("prep")}))}
SCR.gacha=function(u){var L=CP.maquinas(),tb=G._tab;if(tb==="tienda"||tb==="col")G._tab=L[0].id;var g=S(),B=maq(MB||(TE&&TE.viva()?"temp":"dest"));MB=B.id;
 var w=h("div","gcS");u.appendChild(w);var he=h("div","shead");he.appendChild(h("h1",null,"Cápsulas"));var tf=h("div","chipsTag gtag","🎟 "+g.f+" fichas"),ts=h("div","chipsTag gtag gst","✦ "+num(g.st)+" estrellitas");he.appendChild(tf);he.appendChild(ts);he.appendChild(U.chipsTag());w.appendChild(he);
 function re(){if(N.scr!=="gacha")return;var y=u.scrollTop;u.innerHTML="";SCR.gacha(u);u.scrollTop=y}
 var tabs=h("div","gcT");tabs.style.gridTemplateColumns="repeat("+L.length+",1fr)";L.forEach(function(q){var b=btn("","wt gcTb"+(q.id===B.id?" on":""),function(){MB=q.id;re()});b.style.setProperty("--mc",q.c);b.appendChild(h("b",null,q.n));b.appendChild(h("small",null,q.dias?"Quedan "+q.dias+(q.dias===1?" día":" días"):"Siempre"));tabs.appendChild(b)});w.appendChild(tabs);
 /* escena */
 var bx=h("div","gcE"),cv=document.createElement("canvas"),aw=M.min(640,(u.clientWidth||innerWidth)-20),bajo=innerHeight<560;cv.width=fl(aw/2);cv.height=bajo?178:186;cv.style.width=cv.width*2+"px";cv.style.height=cv.height*2+"px";cv.setAttribute("role","img");cv.setAttribute("aria-label","Máquina de cápsulas: "+B.n+". "+B.sub);bx.appendChild(cv);
 var vi=btn("","wt gcVi",function(){vitrina(re,"comp")});vi.appendChild(h("b",null,"Ver premios"));bx.appendChild(vi);w.appendChild(bx);
 var gx=cv.getContext("2d"),tl=0;(function lazo(ts0){if(!cv.isConnected)return;var t=performance.now()/1000;if(t-tl>.055&&!ocup&&!document.hidden){tl=t;try{CP.escena(gx,cv.width,cv.height,t,B)}catch(e){warn(e)}}requestAnimationFrame(lazo)})();
 try{CP.escena(gx,cv.width,cv.height,1,B)}catch(e){warn(e)}setTimeout(function(){},0);
 /* lo destacado, con nombre */
 var de=h("div","gcD"),l1=[{k:"comp",id:B.L,r:"l"}];if(B.E)l1.push({k:"comp",id:B.E,r:"e"});else if(B.T)l1.push({k:"skin",pick:B.T,r:"e"});l1.forEach(function(p){var b=btn("","wt gcDb",function(){ficha(p,re)});b.style.setProperty("--rc",rar(p.r).col);b.appendChild(h("i",null,rar(p.r).st));var n=h("b");n.textContent=nombre(p);b.appendChild(n);b.appendChild(h("small",null,p.k==="comp"?CO.BY[p.id].d:"Traje para "+hn(p.pick[0])+(tengo(p)?" · ya es tuyo":"")));de.appendChild(b)});w.appendChild(de);
 /* garantías */
 var pi=h("div","gcP");[["Épico o mejor",PE,g.p10,"#c08aff"],["Legendario"+(B.id!=="barrio"&&g.sg?" destacado":""),PL,g.p50,"#ffd23c"]].forEach(function(q){var f=q[1]-q[2],d=h("div");d.style.setProperty("--rc",q[3]);d.appendChild(h("span",null,q[0]));d.appendChild(h("b",null,f<=1?"¡El próximo!":"en "+f));var ba=h("i");ba.appendChild(h("u"));ba.firstChild.style.width=rd(q[2]/q[1]*100)+"%";d.appendChild(ba);pi.appendChild(d)});
 /* botones, siempre a la mano */
 var go=h("div","gcGo"),gr=g.day!==hoy();go.appendChild(pi);if(gr)go.appendChild(btn("¡Gratis!<small>la de hoy</small>","wt gcB gr",function(){girar(B,1,true,re)}));go.appendChild(btn("Girar ×1<small>1 ficha</small>","wt gcB"+(g.f<1?" no":gr?"":" un"),function(){girar(B,1,false,re)}));go.appendChild(btn("Girar ×10<small>9 fichas</small>","wt gcB dz"+(g.f<9?" no":""),function(){girar(B,10,false,re)}));
 /* accesos */
 var ac=h("div","gcAc"),al=N.ALBUM?N.ALBUM.ready():0;[["Vitrina","Mira y canjea con ✦",function(){vitrina(re,"comp")}],["Álbum",al?al+" por cobrar":"Colecciones con premio",function(){N.go("album")},al],["Probabilidades","Y tus últimos premios",function(){probas()}]].forEach(function(q){var b=btn("","wt gcAb"+(q[3]?" ya":""),q[2]);b.appendChild(h("b",null,q[0]));b.appendChild(h("small",null,q[1]));ac.appendChild(b)});w.appendChild(ac);
 if(G.loyalty)G.loyalty(w,re);w.appendChild(go);w.appendChild(U.back("menu"));var pb=parseFloat(getComputedStyle(u).paddingBottom)||0;w.style.setProperty("--gcb",-pb+"px");go.style.marginBottom=-pb+"px"};
SCR.gacha.re=function(u){u.innerHTML="";SCR.gacha(u)};
SCR.album=function(u){G._tab="col";oldG(u);var w=u.firstChild;if(w)w.classList.add("gcAl");var b=u.querySelector(".back,[data-back]");if(b)b.onclick=function(){SFX.play("atras");N.go("gacha")}};
function probas(){var v=CU.ventana("Probabilidades"),c=v.c;RAR.forEach(function(q){var d=h("div","gcPr");d.style.setProperty("--rc",q.col);d.appendChild(h("b",null,q.st+" "+q.n));d.appendChild(h("span",null,(q.p*100).toFixed(1)+" %"));d.appendChild(h("small",null,{c:"Chips, potenciadores o estrellitas",r:"Compañeros, remates, fondos, marcos, estampas, estelas y títulos",e:"Compañeros, trajes, fondos, marcos, remates, cartas doradas, estampas ×2",l:"Compañeros, héroes que no tengas, remates y marcos únicos, estampas ×3"}[q.id]));c.appendChild(d)});
 c.appendChild(h("p","onote","Épico o mejor seguro cada "+PE+" tiradas. Desde la "+(SOFT+1)+" sube la probabilidad de legendario y en la "+PL+" es seguro. En la destacada y la de temporada, la mitad de los legendarios son el de la foto; si no te tocó, el siguiente lo es. La cuenta vale para todas las máquinas."));c.appendChild(h("p","onote","Los trajes, remates, fondos y marcos no se repiten. Los compañeros repetidos suben de nivel. Nada cuesta dinero real."));
 var H=S().hist;if(H.length){c.appendChild(h("b","gcHt","Tus últimos premios"));H.slice(0,14).forEach(function(q){var d=h("div","gcHi");d.style.setProperty("--rc",rar(q.r).col);d.textContent=rar(q.r).st+" "+q.t;c.appendChild(d)})}}

/* ================= VITRINA ================= */
function lista(k){var temp=TE&&TE.viva();function o(L,kk){return L.filter(function(q){return q.r!=="c"&&(!q.temp||temp||tengo({k:kk,id:q.id}))}).sort(function(a,b){return RI[b.r]-RI[a.r]}).map(function(q){return{k:kk,id:q.id,r:q.r}})}
 if(k==="comp")return o(CO.L,"comp");if(k==="remate")return o(CO.RM,"remate");if(k==="fondo")return o(CU.FO,"fondo");if(k==="marco")return o(CU.MA,"marco");
 if(k==="skin")return(X.trajesTemp?X.trajesTemp().filter(function(q){return temp||X.skinOwned(q[0],q[1])}):[]).concat(trajesDe(0)).map(function(q){return{k:"skin",pick:q,r:"e"}});if(k==="stamp")return pool().map(function(H){return{k:"stamp",id:H.id,r:"r"}});if(k==="gold")return N.LOT?N.LOT.CARDS.map(function(c){return{k:"gold",id:c.id,r:"e"}}):[];return[]}
function vitrina(re,k0){var v=CU.ventana("Vitrina","gcV"),c=v.c,tp=h("p","onote"),tabs=h("div","gcVt"),g=h("div","gcG"),k=k0||"comp";c.appendChild(tp);c.appendChild(tabs);c.appendChild(g);
 var fi=btn("1 ficha · ✦ 10","gcFi",function(){if(S().st<10){SFX.play("bloqueado");N.toast("Te faltan estrellitas","Cada tirada te da 1");return}S().st-=10;S().f++;N.save();SFX.play("compra");pinta();re&&re()});
 [["comp","Compañeros"],["skin","Trajes"],["remate","Remates"],["fondo","Fondos"],["marco","Marcos"],["stamp","Estampas"],["gold","Doradas"]].forEach(function(q){var b=btn(q[1],q[0]===k?"act":"",function(){k=q[0];[].forEach.call(tabs.children,function(z){z.classList.remove("act")});b.classList.add("act");pinta()});tabs.appendChild(b)});
 function pinta(){tp.innerHTML="Tienes <b>✦ "+num(S().st)+"</b>. Toca algo para verlo grande o canjearlo.";tp.appendChild(fi);g.innerHTML="";var L=lista(k),T=0;L.forEach(function(p){var t=tengo(p);if(t)T++;var b=btn("","gcC"+(t?" si":""),function(){ficha(p,function(){pinta();re&&re()})});b.style.setProperty("--rc",rar(p.r).col);var a=h("span","gcCa");a.appendChild(arte(p,0));b.appendChild(a);var n=h("b");n.textContent=nombre(p);b.appendChild(n);b.appendChild(h("small",null,p.k==="stamp"?t?"Fama "+G.rank(p.id)+"/10":((N.S.frag&&N.S.frag[p.id])||0)+"/5 fragmentos":p.k==="comp"&&t?"Nivel "+CO.lv(p.id):t?"✓ Tuyo":"✦ "+precio(p)));g.appendChild(b)});if(!L.length)g.appendChild(h("p","onote","Todavía no hay nada aquí."))}
 pinta();return v}
CP.vitrina=vitrina;

/* ================= APERTURA ================= */
function disc(g,x,y,r,c,m){x=rd(x);y=rd(y);g.fillStyle=c;for(var j=m===2?0:-r;j<=(m===1?0:r);j++){var w=fl(M.sqrt(r*r-j*j+r*.3));g.fillRect(x-w,y+j,w*2+1,1)}}
var CC={c:["#c9c2e8","#8a82b4","#ffffff"],r:["#2cc8f5","#1a7ab0","#b8f6ff"],e:["#a86af5","#6a36b8","#e6ccff"],l:["#ffc83a","#c07a14","#fff6c0"]};
/* cápsula: tapa de color con luz arriba a la izquierda, faja metálica y base clara; ab = qué tan abierta */
function capsula(g,x,y,r,ra,ab,gr,dx){var C=CC[ra];x=rd(x+(dx||0));y=rd(y);ab=rd(ab||0);
 disc(g,x,y+ab,r+1,"#120a24",2);disc(g,x,y+ab,r,"#cfc8ea",2);disc(g,x-rd(r*.12),y+ab-rd(r*.1),r-rd(r*.16)-1,"#f6f2ff",2);R(g,x-r,y+ab,r*2+1,M.max(1,rd(r*.1)),"#8a82b4");
 disc(g,x,y-ab,r+1,"#120a24",1);disc(g,x,y-ab,r,C[1],1);disc(g,x-rd(r*.12),y-ab-rd(r*.06),r-rd(r*.16),C[0],1);
 var f=M.max(1,rd(r*.15));R(g,x-r-1,y-ab-f+1,r*2+3,f+1,"#120a24");R(g,x-r,y-ab-f+1,r*2+1,f,"#6a6490");R(g,x-r,y-ab-f+1,r*2+1,M.max(1,rd(f*.4)),"#d8d2f4");
 if(r>9){R(g,x-rd(r*.55),y-ab-rd(r*.66),rd(r*.32),M.max(1,rd(r*.09)),C[2]);R(g,x-rd(r*.68),y-ab-rd(r*.54),M.max(2,rd(r*.14)),rd(r*.2),C[2]);var n=RI[ra]+1,z=M.max(2,rd(r*.13));for(var i=0;i<n;i++){var ex=x+(i-(n-1)/2)*(z+2.4),ey=y-ab-rd(r*.34);R(g,ex-z/2,ey-z/2-1,z,z+2,"#120a24");R(g,ex-z/2-1,ey-z/2,z+2,z,"#120a24");R(g,ex-z/2,ey-z/2,z,z,"#ffffff")}}
 else R(g,x-rd(r*.5),y-ab-rd(r*.6),2,1,C[2]);
 if(gr>0&&!ab){g.fillStyle="#ffffff";var p=[[0,-.95],[.16,-.7],[-.1,-.48],[.14,-.24],[-.04,0],[.12,.24],[-.12,.5]],k=M.min(p.length-1,M.ceil(gr*(p.length-1)));for(i=0;i<k;i++)for(var u=0;u<1;u+=.06)g.fillRect(rd(x+(p[i][0]+(p[i+1][0]-p[i][0])*u)*r),rd(y+(p[i][1]+(p[i+1][1]-p[i][1])*u)*r),M.max(1,rd(r*.08)),M.max(1,rd(r*.08)))}}
CP.capsula=capsula;
function rayos(g,W,H,x,y,c,t,a,n){g.save();g.globalAlpha=a;g.fillStyle=c;n=n||12;for(var i=0;i<n;i++){var b=i/n*TAU+t*.35,q=.085*12/n;g.beginPath();g.moveTo(x,y);g.lineTo(x+cs(b-q)*600,y+sn(b-q)*600);g.lineTo(x+cs(b+q)*600,y+sn(b+q)*600);g.fill()}g.restore()}
CP.abre=function(L,B,fin){var o=h("div","gcX"),cv=document.createElement("canvas"),z=M.max(2,M.min(fl(innerWidth/186),fl(innerHeight/300))),W=M.ceil(innerWidth/z),H=M.ceil(innerHeight/z),g,t0=performance.now()/1000,fz="entra",tz=0,ult=0,i=-1,pa=[],raf=0,suave=!!(N.S.opts&&N.S.opts.rm),des=!N.S.opts||N.S.opts.flash!==0,best=L.reduce(function(a,b){return RI[b.r]>RI[a.r]?b:a}),crank=0,hechos={},fl0=0,cae=[],cx,cy,multi=L.length>1,abi=0,once={};
 cv.width=W;cv.height=H;cv.style.width=W*z+"px";cv.style.height=H*z+"px";g=cv.getContext("2d");o.appendChild(cv);cx=rd(W/2);var ap=innerHeight<560&&innerWidth>innerHeight;cy=rd(H*(ap?.46:.40));
 var ca=h("div","gcR"),av=h("div","gcM"),sk=btn("Saltar","gcSk",salta),av2=h("div","gcTo");o.appendChild(ca);o.appendChild(av);o.appendChild(av2);o.appendChild(sk);document.body.appendChild(o);
 function f1(k,fn){if(!once[k]){once[k]=1;fn()}}
 function pasa(f){fz=f;tz=performance.now()/1000;once={}}
 function chis(x,y,c,n,v){if(suave)n=rd(n/3);for(var j=0;j<n;j++){var a=M.random()*TAU,s=(v||70)*(.3+M.random());pa.push({x:x,y:y,vx:cs(a)*s,vy:sn(a)*s-16,t:0,T:.5+M.random()*.7,c:M.random()<.6?c:"#ffffff",s:M.random()<.3?2:1})}}
 av.innerHTML="<b>¡Dale vuelta!</b><small>Toca la manivela</small>";
 function gira(){if(fz!=="espera"&&fz!=="entra")return;av.classList.add("fuera");pasa("gira")}
 o.addEventListener("pointerdown",function(e){if(e.target.closest("button"))return;if(fz==="espera"||fz==="entra")gira();else if(fz==="lista")sig();else if(fz==="muestra"&&performance.now()/1000-tz>.35)sig()});
 function kd(e){if(e.key==="Enter"||e.key===" "){if(e.target.closest&&e.target.closest("button"))return;e.preventDefault();e.stopPropagation();if(fz==="espera"||fz==="entra")gira();else if(fz==="muestra")sig()}else if(e.key==="Escape"){e.stopPropagation();if(fz==="fin")cierra(0);else salta()}}document.addEventListener("keydown",kd,true);
 function salta(){if(fz==="fin")return;var j;for(j=M.max(0,i+(fz==="cap"?0:1));j<L.length;j++)if(L[j].r==="l"&&!hechos[j]){i=j-1;av.classList.add("fuera");sig();return}resumen()}
 function sig(){ca.className="gcR";ca.innerHTML="";av2.textContent="";i++;if(i>=L.length){multi?resumen():resumen();return}if(ap)cx=rd(W*.3);abi=0;pasa("cap")}
 function ensena(){var q=L[i],R0=rar(q.r);hechos[i]=1;pasa("muestra");ca.innerHTML="";ca.style.setProperty("--rc",R0.col);ca.style.top=cy*z+"px";ca.classList.toggle("ap",ap);var a=h("div","gcRa");a.appendChild(arte(q.p,1));ca.appendChild(a);var tx=h("div","gcRt"),st=h("div","gcRs");for(var j=0;j<=RI[q.r];j++){var s=h("i",null,"★");s.style.animationDelay=.12+j*.13+"s";st.appendChild(s);(function(j){setTimeout(function(){if(fz==="muestra"&&o.isConnected)SFX.play("estrella",{gap:0})},120+j*130)})(j)}tx.appendChild(st);tx.appendChild(h("small",null,tipo(q.p)+" · "+R0.n));var n=h("b");n.textContent=q.t;tx.appendChild(n);var d=h("p");d.textContent=q.s||"";tx.appendChild(d);if(q.nv)tx.appendChild(h("em",null,"¡Nuevo!"));else if(q.lv)tx.appendChild(h("em","lv","Nivel "+q.lv));ca.appendChild(tx);ca.className="gcR ya r"+q.r+(ap?" ap":"");av2.textContent=multi?(i+1)+" de "+L.length+" · toca para seguir":"Toca para seguir";if(q.r==="l")SFX.play("fanfarria")}
 function resumen(){if(fz==="fin")return;pasa("fin");ca.remove();av.remove();av2.remove();sk.remove();var s=h("div","gcZ"),bb=h("div","gcZb"+(multi?"":" uno")),g2=S();s.appendChild(bb);bb.appendChild(h("b","gcZt",multi?"Tu tirada de 10":"Tu premio"));var gr=h("div","gcG");
  L.slice().sort(function(a,b){return RI[b.r]-RI[a.r]}).forEach(function(q,j){var b=btn("","gcC si"+(q.r==="l"?" oro":""),function(){if(/^(chips|boost|upg|estr)$/.test(q.p.k))return;ficha(q.p,null,q)});b.style.setProperty("--rc",rar(q.r).col);b.style.animationDelay=j*.05+"s";var a=h("span","gcCa");a.appendChild(arte(q.p,0));b.appendChild(a);var n=h("b");n.textContent=q.t.replace(/^(Traje|Color|Remate|Fondo|Marco|Estela) /,"");b.appendChild(n);b.appendChild(h("small",null,tipo(q.p)));if(q.nv)b.appendChild(h("em",null,"Nuevo"));else if(q.lv)b.appendChild(h("em","lv","Nv "+q.lv));gr.appendChild(b)});bb.appendChild(gr);
  if(L.some(function(q){return q.nv&&puesto(q.p)===false}))bb.appendChild(h("p","onote","Toca un premio para verlo y ponértelo."));
  var ro=h("div","rrow"),nd=multi?9:1;ro.appendChild(btn("Listo",g2.f>=nd?"":"prim",function(){cierra(0)}));if(g2.f>=nd)ro.appendChild(btn((multi?"Otras 10":"Otra")+" <small>🎟 "+g2.f+"</small>","prim",function(){cierra(1)}));bb.appendChild(ro);o.appendChild(s);SFX.play("pase")}
 function cierra(otra){cancelAnimationFrame(raf);document.removeEventListener("keydown",kd,true);o.remove();fin&&fin(otra)}
 function lazo(){if(!o.isConnected)return;raf=requestAnimationFrame(lazo);try{dib()}catch(e){warn(e);if(fz!=="fin")resumen()}}
 function dib(){var n=performance.now()/1000,dt=M.min(.05,n-(ult||n)),t=n-t0,u=n-tz,j;ult=n;g.imageSmoothingEnabled=false;var osc=0;
  if(fz==="entra"||fz==="espera"||fz==="gira"||fz==="cae"){
   var sh=0,dy=0,dr=null;if(fz==="entra"){if(u>.45)pasa("espera")}else if(fz==="espera"){if(u>2.2)gira()}
   else if(fz==="gira"){crank=u<.95?u/.95*2:2;sh=suave?0:rd(sn(u*60)*(u<.95?1.4:0));var kk=fl(u*13);if(u<.95&&kk!==once.k){once.k=kk;SFX.play("trinquete",{gap:.04})}
    if(best.r==="l"&&u>.95){f1("apa",function(){SFX.play("bloqueado")});osc=u<1.7?.86:0;if(u>1.7)f1("luz",function(){SFX.play("sube");fl0=n;chis(cx,H*.4,"#ffd23c",60,150)})}
    if(u>(best.r==="l"?2.2:1.02))pasa("cae")}
   else{dr=CC[L[0].r==="l"||L[0].r==="e"?"r":L[0].r][0];f1("p",function(){SFX.play("rebote")});var nn=L.length,yB=0;for(j=0;j<nn;j++){f1("c"+j,function(){});var v=u-j*.09;if(v<0)continue;if(!cae[j]){cae[j]={x:cx+30,y:0,vy:-30-M.random()*30,vx:-46+M.random()*70,b:0};SFX.play("rebote",{gap:.05})}}
    if(u>.7+nn*.09){sig();return}}
   var es=document._gcE||(document._gcE=document.createElement("canvas")),eh=186;if(es.width!==W||es.height!==eh){es.width=W;es.height=eh}CP.escena(es.getContext("2d"),W,eh,t,B,{crank:crank%1,sh:sh,drop:dr,solo:W<150});R(g,0,0,W,H,"#0b0622");var ey=rd(H*.5-eh*.56);g.drawImage(es,0,ey);R(g,0,ey+eh,W,H-ey-eh,B.id==="dest"?"#2a0f2c":B.id==="temp"?"#2c1440":"#1c1040");for(j=0;j<5;j++)R(g,0,ey+eh+14+j*(9+j*4),W,1,"rgba(255,255,255,.05)");R(g,0,0,W,ey,B.id==="temp"?"#0a1038":"#12082c");if(ey>0)R(g,0,ey-2,W,2,B.c);
   if(fz==="espera"||fz==="entra"){var mx=cx,my=ey+eh-26-150+124,q=2+fl(t*4)%3;g.strokeStyle="#ffffff";g.strokeRect(mx-13-q+.5,my-13-q+.5,26+q*2,26+q*2);
    /* manita que señala */var hx=mx+13+fl(t*4)%2*2,hy=my+9+fl(t*4)%2*2;[["#120a24",0,0,7,9],["#120a24",-1,-7,4,9],["#ffd9b0",1,1,5,7],["#ffd9b0",0,-6,2,8]].forEach(function(z0){R(g,hx+z0[1],hy+z0[2],z0[3],z0[4],z0[0])})}
   cae.forEach(function(c,k){if(!c)return;c.vy+=360*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;var piso=ey+eh-26-150+130,ys=piso+c.y,lim=ey+eh+M.min(26,H-ey-eh-12)+(k%3)*4;if(ys>lim&&c.vy>0){c.y=lim-piso;c.vy*=-.45;c.vx*=.8;if(c.b++<2)SFX.play("rebote",{gap:.05})}if(c.x<12||c.x>W-12)c.vx*=-1;var rr=L[k].r;capsula(g,c.x,piso+c.y,6,rr==="l"?"e":rr,0,0)});
   if(osc){R(g,0,0,W,H,"rgba(4,2,14,"+osc+")");if(fl(u*6)%2)R(g,cx-1,ey+eh-26-150+123,3,3,"#ffd23c")}
  }else{var q=L[i],ra=q?q.r:best.r,col=rar(ra).col,vis=ra;R(g,0,0,W,H,"#0b0622");
   if(fz==="cap"){var D={c:.42,r:.62,e:1.25,l:1.9}[ra]*(multi?1:1.15),k=M.min(1,u/.16),esc=RI[ra]>=2?["r","e","l"].slice(0,RI[ra]):[ra];vis=esc[M.min(esc.length-1,fl(M.max(0,u-.2)/(D-.2)*esc.length))];col=rar(vis).col;rayos(g,W,H,cx,cy,col,t,.07+.1*RI[vis]*k,12);
    if(vis!==once.v){if(once.v)SFX.play("grieta",{gap:0});once.v=vis;if(u>.2){chis(cx,cy,col,26,120);fl0=n;SFX.play("sube",{gap:0})}}
    f1("z",function(){SFX.play("rebote",{gap:0})});var am=suave?0:M.min(4,1+u*3),w0=fl(u*5)%2&&u>.18?sn(u*48)*am:0,rad=rd(M.min(30,W*.16)*(k<1?k*1.12:1));capsula(g,cx,cy+(k<1?rd((1-k)*-40):0),M.max(4,rad),vis,0,M.max(0,(u-D*.35)/(D*.6)),w0);
    if(u>D){SFX.play("estalla",{gap:0});fl0=n;chis(cx,cy,rar(ra).col,[14,22,46,90][RI[ra]],[80,100,140,190][RI[ra]]);pasa("abre")}}
   else if(fz==="abre"){rayos(g,W,H,cx,cy,col,t,.1+.1*RI[ra],12);capsula(g,cx,cy,rd(M.min(30,W*.16)),ra,u*130,0,0);if(u>.12)ensena()}
   else if(fz==="muestra"){rayos(g,W,H,cx,cy,col,t,[.05,.1,.2,.26][RI[ra]],12);if(ra==="l"){rayos(g,W,H,cx,cy,"#ffffff",-t*.6,.07,8);if(M.random()<dt*7&&!suave)chis(M.random()*W,M.random()*H*.6,pick(["#ffd23c","#ff4fd8","#2cf5ff"]),14,60)}
    disc(g,cx,cy,rd(M.min(W*.36,66)),"rgba(11,6,34,.5)");if(multi&&u>(ra==="c"?.85:1.25)&&RI[ra]<2&&!q.nv){sig();return}}
   else if(fz==="fin"){rayos(g,W,H,cx,cy,rar(best.r).col,t,.09,12)}
   /* charola: las que faltan */
   if(multi&&fz!=="fin"){var by=H-22,aw=M.min(17,fl((W-16)/L.length));for(j=0;j<L.length;j++){var X0=rd(W/2)+(j-(L.length-1)/2)*aw;if(j<=i&&!(j===i&&fz==="cap")){R(g,X0-3,by-2,7,5,"#120a24");R(g,X0-2,by-3,5,7,"#120a24");R(g,X0-2,by-2,5,5,rar(L[j].r).col);R(g,X0-2,by-2,5,1,"#ffffff")}else if(j>i)capsula(g,X0,by,5,L[j].r==="l"?"e":L[j].r,0,0)}}}
  for(j=pa.length-1;j>=0;j--){var p=pa[j];p.t+=dt;if(p.t>p.T){pa.splice(j,1);continue}p.vy+=80*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t/p.T>.7&&fl(p.t*30)%2)continue;R(g,p.x,p.y,p.s,p.s,p.c)}
  if(des&&fl0&&n-fl0<.16){R(g,0,0,W,H,"rgba(255,255,255,"+(.7*(1-(n-fl0)/.16)).toFixed(2)+")")}
 }
 lazo();return o};
G.cinema=function(L,fin){return CP.abre(L,maq(MB||"barrio"),fin)};

/* ================= ÁLBUM: colecciones nuevas ================= */
if(N.ALBUM&&N.ALBUM.SETS){N.TITLES.push({id:"patio",n:"Dueño del patio"},{id:"tronador",n:"Tronador"});
 N.ALBUM.SETS.unshift({id:"patio5",n:"Buena compañía",d:"Ten 5 compañeros.",p:function(){return[M.min(5,Object.keys(CO.S().lv).length),5]},rw:"6 fichas",go:function(){S().f+=6}},
 {id:"patio12",n:"El patio completo",d:"Ten 12 compañeros.",p:function(){return[M.min(12,Object.keys(CO.S().lv).length),12]},rw:"Título «Dueño del patio» y 10 fichas",go:function(){SH.S().titles.patio=1;S().f+=10}},
 {id:"compa5",n:"Inseparables",d:"Lleva a un compañero a nivel 5.",p:function(){var L=CO.S().lv,m=0;for(var k in L)m=M.max(m,L[k]);return[M.min(5,m),5]},rw:"30 estrellitas",go:function(){S().st+=30}},
 {id:"remates",n:"Tronador",d:"Ten 6 remates.",p:function(){return[M.min(6,Object.keys(CO.S().rm).length),6]},rw:"Título «Tronador» y 1,000 chips",go:function(){SH.S().titles.tronador=1;N.S.chips+=1000;N.S.earned=(N.S.earned||0)+1000}},
 {id:"galeria",n:"Galería propia",d:"Junta 12 fondos o marcos.",p:function(){return[M.min(12,Object.keys(CU.S().fo).length+Object.keys(CU.S().ma).length),12]},rw:"8 fichas",go:function(){S().f+=8}})}

/* ================= ESTILOS ================= */
var st=document.createElement("style");st.textContent=[
"#ui .gcS{max-width:640px!important;width:100%;margin:0 auto;position:relative}.gcT{display:grid;gap:6px;margin:0 0 8px}#ui .nav.gcTb{display:block!important;width:100%!important;min-width:0;margin:0!important;padding:8px 4px!important;text-align:center;background:#1a1240!important;border:0!important;box-shadow:inset 0 -4px 0 #0f0a2a!important}#ui .nav.gcTb b{display:block;font:700 16px/1.1 var(--px);color:#cfc8f4}#ui .nav.gcTb small{display:block;font:12px/1.2 system-ui;color:#9a90c8;margin-top:3px}#ui .nav.gcTb.on{background:var(--mc)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -4px 0 rgba(0,0,0,.28)!important}#ui .nav.gcTb.on b,#ui .nav.gcTb.on small{color:#1b0d2e;text-shadow:none}",
".gcE{position:relative;display:flex;justify-content:center;overflow:hidden;background:#12082c;margin:0 calc(50% - 50vw)}@media (min-width:700px){.gcE{margin:0}}.gcE canvas{image-rendering:pixelated;display:block;flex:none}#ui .nav.gcVi{position:absolute;left:50%;transform:translateX(-50%)!important;bottom:9px;width:auto!important;margin:0!important;padding:7px 10px!important;font-size:14px;background:#160d3ae6!important;border:0!important;box-shadow:0 0 0 2px #0b0726!important}",
".gcD{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}#ui .nav.gcDb{display:flex!important;flex-direction:column;align-items:flex-start;gap:2px;width:100%!important;min-width:0;margin:0!important;padding:9px 10px 11px!important;text-align:left;background:#1a1240!important;border:0!important;box-shadow:inset 0 -4px 0 var(--rc)!important}.gcDb i{font:12px/1 system-ui;color:var(--rc);font-style:normal;letter-spacing:1px}.gcDb b{font:700 16px/1.1 var(--px);color:#fff}.gcDb small{font:12.5px/1.3 system-ui;color:#c9c2e8}",
".gcP{flex:1 0 100%;display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 2px}.gcP div{display:grid;grid-template-columns:auto 1fr;align-items:baseline;gap:3px 6px;min-width:0}.gcP span{font-size:12.5px;color:#c9c2e8;white-space:nowrap}.gcP b{font:700 14px/1.1 var(--px);color:var(--rc);text-align:right;white-space:nowrap}.gcP i{grid-column:1/-1;display:block;height:7px;background:#0b0726;box-shadow:0 0 0 1px #3a2c7a}.gcP u{display:block;height:100%;background:var(--rc);box-shadow:inset 0 3px 0 rgba(255,255,255,.45)}",
".gcGo{position:sticky;bottom:var(--gcb,0px);z-index:5;display:flex;flex-wrap:wrap;gap:6px;padding:14px 0 calc(12px + env(safe-area-inset-bottom,0px));margin:8px 0 0;background:linear-gradient(transparent,#0d0826 12px)}#ui .gcS .nav::before,#ui .gcS .nav::after{display:none!important}#ui .nav.gcB{flex:1 1 0;min-width:0;width:auto!important;margin:0!important;padding:10px 4px 12px!important;text-align:center;font:700 18px/1.1 var(--px);background:#2f2272!important;border:0!important;box-shadow:inset 0 3px 0 #5a48b8,inset 0 -5px 0 #150d3c,0 0 0 2px #0b0726!important}#ui .nav.gcB small{display:block;font:12.5px/1.2 system-ui;color:#d8d2f4;margin-top:4px}#ui .nav.gcB.dz,#ui .nav.gcB.un{background:#ff4fd8!important;color:#1b0d2e;text-shadow:none;box-shadow:inset 0 3px 0 #ffb0ec,inset 0 -5px 0 #a8287f,0 0 0 2px #0b0726!important}#ui .nav.gcB.un{background:#b03a98!important;color:#fff}#ui .nav.gcB.dz small{color:#4a1238}#ui .nav.gcB.gr{background:#3dd878!important;color:#06281a;text-shadow:none;box-shadow:inset 0 3px 0 #c8ffd8,inset 0 -5px 0 #1c7a44,0 0 0 2px #0b0726!important}#ui .nav.gcB.gr small{color:#0c4a2c}#ui .nav.gcB.no{background:#241a52!important;color:#a59cd0;box-shadow:inset 0 -5px 0 #150d3c,0 0 0 2px #0b0726!important}#ui .nav.gcB.no small{color:#8a80b8}",
".gcAc{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 8px}#ui .nav.gcAb{width:100%!important;min-width:0;margin:0!important;padding:10px 6px!important;text-align:center;border:0!important;background:#211850!important;box-shadow:inset 0 -4px 0 #0f0a2a!important}.gcAb b{display:block;font:700 14.5px/1.1 var(--px);color:#fff}.gcAb small{display:block;font:12px/1.25 system-ui;color:#b9b0e6;margin-top:4px}#ui .nav.gcAb.ya{box-shadow:inset 0 0 0 2px #ffd23c!important}.gcAb.ya small{color:#ffd23c}",
".gcAl .g3tabs,.gcAl>.sub,.gcAl .shead{display:none!important}",
"body .ctaW.gcV .ctaB{max-width:620px}.gcVt{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 10px;padding:0 16px 4px}.gcVt::-webkit-scrollbar{display:none}body .ctaW .ctaB .gcVt button.nav{flex:none;font-size:14px!important;padding:8px 12px;background:#211850!important}body .ctaW .ctaB .gcVt button.nav.act{background:#2cf5ff!important;color:#120a2e}body .ctaW .ctaB button.nav.gcFi{display:inline-block;min-height:36px;padding:6px 10px;margin:6px 0 0 8px;font-size:14px!important}.gcV .onote b{color:#ffd23c}",
".gcG{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:7px}body .ctaW .ctaB button.nav.gcC,.gcX button.nav.gcC{appearance:none;position:relative;display:flex;flex-direction:column;align-items:center;width:100%;min-width:0;margin:0;padding:6px 4px 10px;border:0!important;border-radius:0!important;cursor:pointer;text-align:center;background:#1a1240!important;box-shadow:inset 0 -5px 0 var(--rc)!important}.gcX button.nav.gcC::before,.gcX button.nav.gcC::after{display:none!important}.gcC .gcCa{display:grid;place-items:center;width:100%;height:78px;overflow:hidden;background:#0f0930}.gcC .gcA{flex:none}.ctaW .gcC:not(.si) .gcA{opacity:.55}.ctaW .gcC:not(.si) .gcA.cprm{opacity:.85}.gcC b{font:700 13.5px/1.12 var(--px);color:#fff;margin:6px 0 3px}.gcC small{font:12px/1.2 system-ui;color:#c9c2e8}.gcC em,.gcRt em{font:700 12px/1 var(--px);font-style:normal;background:#ff4fd8;color:#1b0d2e;padding:4px 6px}.gcC em{position:absolute;left:0;top:0}.gcC em.lv,.gcRt em.lv{background:#3dff7a}",
".ctaW.gcF .ctaB{box-shadow:0 0 0 3px #0b0726,0 0 0 6px var(--rc),0 10px 0 6px #05031a}.gcFa{display:grid;place-items:center;height:226px;margin:-14px -16px 12px;overflow:hidden;background:repeating-conic-gradient(from 0deg at 50% 50%,#ffffff10 0 15deg,#0000 0 30deg),#0f0930}.gcFa .gcA{flex:none}.gcSt{display:block;color:var(--rc);font:14px system-ui;font-style:normal}.gcFn{display:block;font:700 24px/1.1 var(--px);color:#fff;margin:3px 0 8px}.gcLv{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:0 0 10px}.gcLv i{width:18px;height:10px;background:#0b0726;box-shadow:inset 0 0 0 2px #4a3a9a}.gcLv i.on{background:#3dff7a;box-shadow:inset 0 3px 0 #d8ffe4}.gcLv span{font-size:13px;color:#c9c2e8;margin-left:6px}.gcBo{display:grid;gap:8px}body .ctaW .ctaB .gcBo button.nav{width:100%;margin:0}body .ctaW .ctaB .gcBo button.nav.gcNo{color:#a59cd0}.ctaW .gcTe{margin:8px 0 0}",
".gcPr{display:grid;grid-template-columns:1fr auto;gap:2px 10px;background:#1a1240;border-left:4px solid var(--rc);padding:9px 12px;margin-bottom:6px}.gcPr b{color:var(--rc);font:700 15px system-ui}.gcPr span{font:700 15px var(--px);color:#fff}.gcPr small{grid-column:1/-1;color:#c9c2e8;font-size:13px;line-height:1.35}.gcHt{display:block;font:700 17px var(--px);color:#fff;margin:12px 0 6px}.gcHi{border-left:3px solid var(--rc);background:#1a1240;padding:6px 10px;margin-bottom:4px;font-size:13.5px}",
".gcX{position:fixed;inset:0;z-index:65;background:#0b0622;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none}.gcX>canvas{position:absolute;left:0;top:0;image-rendering:pixelated}.gcM{position:absolute;left:0;right:0;bottom:max(9%,calc(20px + env(safe-area-inset-bottom)));text-align:center;pointer-events:none;transition:opacity .15s steps(3)}.gcM.fuera{opacity:0}.gcM b{display:block;font:700 34px/1.1 var(--px);color:#fff;text-shadow:0 4px 0 #1b1230,0 0 0 #1b1230;animation:gcL .7s steps(2) infinite}@keyframes gcL{50%{color:#ffd23c}}.gcM small{font-size:15px;color:#e6e0ff}",
".gcX button.nav{font:700 16px var(--px);color:#fff;cursor:pointer;border-radius:0!important;border:0!important;text-shadow:none}.gcX button.nav:focus-visible{outline:3px solid #fff;outline-offset:1px}.gcX button.nav.gcSk{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));width:auto;margin:0;padding:11px 16px;background:#160d3ad9!important;box-shadow:0 0 0 2px #4a3a9a!important}.gcX button.nav.gcSk::before,.gcX button.nav.gcSk::after{display:none!important}",
".gcR{position:absolute;left:0;right:0;pointer-events:none;visibility:hidden}.gcR.ya{visibility:visible}.gcRa{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);animation:gcP .34s steps(7)}@keyframes gcP{0%{transform:translate(-50%,-50%) scale(.25)}55%{transform:translate(-50%,-50%) scale(1.16)}100%{transform:translate(-50%,-50%) scale(1)}}.gcRa .gcA{display:block}.gcRt{position:absolute;left:16px;right:16px;top:134px;text-align:center}.gcRs i{display:inline-block;font:30px/1 system-ui;color:var(--rc);font-style:normal;margin:0 1px;animation:gcS .22s steps(4) both;text-shadow:0 3px 0 #120a24}@keyframes gcS{0%{transform:scale(3);opacity:0}}.gcRt small{display:block;font:14px system-ui;color:var(--rc);margin:6px 0 2px}.gcRt b{display:block;font:700 clamp(24px,7.2vw,30px)/1.08 var(--px);color:#fff;text-shadow:0 4px 0 #120a24}.gcRt p{max-width:320px;margin:7px auto 10px;color:#e6e0ff;font-size:15px;line-height:1.35}.gcRt em{display:inline-block;font-size:15px;padding:6px 10px}.gcTo{position:absolute;left:0;right:0;bottom:calc(58px + env(safe-area-inset-bottom));text-align:center;font-size:14px;color:#c9c2e8;pointer-events:none}",
".gcZ{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}.gcZb{width:100%;max-width:560px;max-height:100%;overflow:auto;background:#160d3af2;box-shadow:0 0 0 3px #0b0726,0 0 0 6px #ffd23c;padding:16px 14px}.gcZb.uno{max-width:330px}.gcZb.uno .gcG{grid-template-columns:minmax(150px,200px);justify-content:center}.gcZt{display:block;text-align:center;font:700 24px/1.1 var(--px);color:#fff;margin-bottom:12px}.gcZ .gcC{animation:gcS2 .2s steps(4) both}@keyframes gcS2{0%{transform:translateY(14px);opacity:0}}.gcZ .gcC.oro .gcCa{background:repeating-conic-gradient(from 0deg at 50% 50%,#ffd23c55 0 15deg,#0f0930 0 30deg)}.gcZ .onote{text-align:center;color:#c9c2e8;font-size:14px;margin:10px 0 0}.gcZ .rrow{position:sticky;bottom:-16px;z-index:3;background:#160d3a;padding:10px 0 14px;margin-bottom:-14px;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:8px}.gcZ .rrow button.nav{width:100%;margin:0;padding:13px 8px;text-align:center;font-size:18px;background:#2a1f63!important;box-shadow:inset 0 3px 0 #4a3a9a,inset 0 -4px 0 #0f0a2a!important}.gcZ .rrow button.nav.prim{background:#ff4fd8!important;color:#1b0d2e;box-shadow:inset 0 3px 0 #ffb0ec,inset 0 -4px 0 #a8287f!important}.gcZ .rrow button.nav small{font-size:13px;margin-left:4px}.gcZ .rrow button.nav.prim small{color:#4a1238}.gcZ .rrow button.nav::before,.gcZ .rrow button.nav::after{display:none!important}",
".gcR.ap .gcRa{left:30%;scale:.85}.gcR.ap .gcRt{left:50%;right:20px;top:-86px;text-align:left}.gcR.ap .gcRt p{margin:7px 0 10px}@media (max-height:560px) and (orientation:landscape){.gcM{left:20px;right:auto;bottom:22px;text-align:left}.gcM b{font-size:28px}.gcTo{bottom:64px}}.gcZ .rrow{max-width:none!important;width:100%!important;box-sizing:border-box}body.rm .gcRa,body.rm .gcRs i,body.rm .gcZ .gcC,body.rm .gcM b{animation:none}"].join("");document.head.appendChild(st);
})(N);
