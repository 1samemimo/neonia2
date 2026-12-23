/* NEONIA · ENCARGOS: en la partida normal, a veces un vecino te pide un favor. Si te acercas, lo aceptas; si no, no pasa nada y se va.
   Son cortos (menos de un minuto), pagan en el momento y cada quien da las gracias a su modo. Solo en partidas de uno. */
(function(N){"use strict";
var HI=N.HISTORIAS,GN=N.GENTE;if(!HI||!GN)return;var F=Math.floor,EC=N.ENCARGOS={v:1,err:null},U=N.UI;
function warn(e){if(!EC.err){EC.err=String(e&&e.stack||e);console.warn("encargos",e)}}
function rnd(a,b){return a+Math.random()*(b-a)}
function R2(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x|0,y|0,w,h)}
var FUERA={nube:1,nucleo:1,laboratorio:1,planta:1,cine:1};
/* g quién · p qué pide · k tipo · ic cosa · n cuántas · q letrero · f gracias · r premio */
var L=[
 {id:"beto",g:"chamaco",p:"Se me fueron las pelotas y mi mamá no me deja cruzar.",k:"junta",ic:"pelota",n:5,q:"Pelotas",f:"¡Eres bien rápido! Toma mi domingo.",r:"chips"},
 {id:"luz",g:"tecnico",p:"Tres tableros y prende la cuadra. Yo te digo cuáles.",k:"prende",ic:"tablero",n:3,q:"Tableros",f:"Ya jaló. Llévate esto, sobra en la camioneta.",r:"cofre"},
 {id:"queta",g:"vecina",p:"Llévele esta ollita a mi hermana. Está aquí a la vuelta.",k:"lleva",ic:"olla",n:1,a:"senora",q:"La ollita",f:"¡Todavía caliente! Pruébele, ándele.",r:"vida"},
 {id:"discos",g:"don",p:"Perdí mis discos. Son de acetato, no se ría.",k:"junta",ic:"disco",n:4,q:"Discos",f:"Le pongo una. La que sea, pero que sea esta.",r:"ritmo"},
 {id:"velas",g:"senora",p:"Hoy cumple años mi viejo. ¿Me prende unas velitas?",k:"prende",ic:"vela",n:3,q:"Velitas",f:"Se ven re bonitas. Que Dios me lo cuide.",r:"nivel",z:{panteon:1,piramide:1,xochimilco:1,barrio:1}},
 {id:"mandado",g:"joven",p:"Un dron me tiró el mandado. Todo.",k:"junta",ic:"bolsa",n:5,q:"Mandado",f:"Hasta los huevos salieron enteros. No lo puedo creer.",r:"vida"},
 {id:"recibos",g:"guarda",p:"Se volaron los recibos de la luz. Si no los junto, los cobran doble.",k:"junta",ic:"recibo",n:5,q:"Recibos",f:"El tuyo se perdió. Qué lástima, ¿verdad?",r:"chips"},
 {id:"antena",g:"mama",p:"Mi hijo dejó chueca la antena y no agarro Radio Faro.",k:"prende",ic:"antena",n:2,q:"Antenas",f:"Ya se oye. La muchacha manda saludos.",r:"nivel"},
 {id:"abue",g:"2",p:"¿Le lleva esto a mi abuelita? Es una papa. Es su favorita.",k:"lleva",ic:"papa",n:1,a:"vecina",q:"La papa",f:"Ay, mi niña. Dígale que ya cené, que no se preocupe.",r:"cofre"},
 {id:"pilas",g:"don",p:"Se le acabó la pila al radio. Traía nuevas, pero se me regaron.",k:"junta",ic:"pila",n:4,q:"Pilas",f:"A ver… ¡habló! Dice que gracias, joven.",r:"nivel"},
 {id:"barda",g:"joven",p:"Nomás falta una mano de pintura. Nadie nos ve.",k:"prende",ic:"barda",n:2,q:"Bardas",f:"Quedó chida. Tú no viste nada y yo tampoco.",r:"ritmo"},
 {id:"platos",g:"chela",p:"Me faltan platos y hay fila. ¿Me ayuda?",k:"junta",ic:"plato",n:4,q:"Platos",f:"Con todo, ¿verdad? Para usted no hay cuenta.",r:"vida",z:{tianguis:1,barrio:1,feria:1}},
 {id:"piezas",g:"tecnico",p:"Una pieza rodó para allá, otra para allá y una no sé.",k:"junta",ic:"refaccion",n:3,q:"Piezas",f:"Embonó a la primera. Eso nunca pasa.",r:"cofre"},
 {id:"latas",g:"guarda",p:"Latas de pintura tiradas. Si las ve mi jefe, me toca a mí.",k:"junta",ic:"lata",n:4,q:"Latas",f:"Esta rosa me la quedo. Digo, la guardo.",r:"chips"}];EC.L=L;
var PR={chips:["+30 chips",function(R){R.chips=(R.chips||0)+30;for(var i=0;i<8;i++)N.G.drop("chip",R.P.x+rnd(-26,26),R.P.y+rnd(-16,20),2)}],vida:["Recuperaste vida",function(R){R.P.hp=Math.min(R.P.max,R.P.hp+R.P.max*.45);SFX.play("curar")}],cofre:["Un cofre para ti",function(R){N.G.drop("chest",R.P.x+30,R.P.y+4,1)}],nivel:["Subes de nivel",function(R){R.encXP=1}],ritmo:["Armas más rápidas 25 s",function(R){if(N.CITY&&N.CITY.buff)N.CITY.buff("encargo",{n:"Buena vibra",c:"#ffd23c",t:25,m:{cd:.75}})}]};
function S(){var s=N.S.enc;if(!s||typeof s!=="object")s=N.S.enc={v:{},n:0};return s}
function puede(R){var id=R.S&&(R.S.map||R.S.id);return R.map&&!R.coop&&!R.mirror&&!R.his&&!R.hilo&&!R.clasif&&!R.daily&&!R.inf&&!FUERA[id]&&!R.S.secret&&!R.sandbox}
function nace(R){var id=R.S.map||R.S.id,s=S(),C=L.filter(function(q){return(!q.z||q.z[id])&&q.id!==R.encU});var nu=C.filter(function(q){return!s.v[q.id]});if(nu.length)C=nu;var q=C[F(Math.random()*C.length)],p=HI.sitios(R,1,5,10)[0];if(!q||!p)return;R.encU=q.id;R.enc={q:q,x:p[0],y:p[1],st:0,t:0,n:0,pts:[]};SFX.play("campana")}
function acepta(R){var E=R.enc,q=E.q;E.st=1;E.t=0;E.tl=q.k==="prende"?70:q.k==="lleva"?55:60;E.pts=HI.sitios(R,q.n,q.k==="lleva"?14:7,q.k==="lleva"?24:q.k==="prende"?20:18,{sep:q.k==="junta"?90:150}).map(function(p,i){return{x:p[0],y:p[1],i:i,on:0,p:0}});E.gl={t:4.4,x:q.p};SFX.play("cofre");N.banner("Encargo",q.q+(q.n>1?" · "+q.n:""))}
function cumple(R){var E=R.enc,q=E.q,s=S();E.st=2;E.t=0;s.v[q.id]=1;s.n++;SFX.play("logro");PR[q.r][1](R);N.banner("¡Encargo cumplido!",PR[q.r][0]);E.gl={t:4.6,x:q.f};N.G.burst(R.P.x,R.P.y-20,"#ffe27a",18);if(q.k==="lleva"){E.x2=E.pts[0].x;E.y2=E.pts[0].y}try{N.unlock("enc1");if(s.n>=10)N.unlock("enc10");if(Object.keys(s.v).length>=L.length)N.unlock("encT")}catch(e){}N.save()}
function tick(R,dt){var P=R.P,E=R.enc;if(R.encXP&&!R.choosing){R.encXP=0;P.xp=Math.max(P.xp,P.xpN)}if(!R.encT)R.encT=[rnd(52,72),rnd(238,262),rnd(438,462)];
 if(!E){if(R.encT.length&&R.t>=R.encT[0]){if(R.t>R.encT[0]+45){R.encT.shift();return}if(!R.boss&&!(R.mini&&!R.mini.dead)&&!R.ev&&!(R.posada&&!R.posada.st)&&!R.sinBugs&&R.t-(R.bigT||0)>5){R.encT.shift();nace(R)}}return}
 E.t+=dt;if(E.gl&&(E.gl.t-=dt)<=0)E.gl=null;var q=E.q,i,p,dx=P.x-E.x,dy=P.y-E.y;
 if(R.boss&&E.st<2){R.enc=null;return}
 if(E.st===0){if(dx*dx+dy*dy<30*30)acepta(R);else if(E.t>38)R.enc=null;return}
 if(E.st===2){if(E.t>5)R.enc=null;return}
 E.tl-=dt;for(i=0;i<E.pts.length;i++){p=E.pts[i];if(p.on)continue;var a=P.x-p.x,b=P.y-p.y,d=a*a+b*b;if(q.k==="prende"){if(d<32*32){p.p+=dt/2.2;if((p.s=(p.s||0)-dt)<=0){p.s=.32;SFX.play("mover",{gap:.1,pitch:.8+p.p*.8})}if(p.p>=1){p.on=1;E.n++;SFX.play("cofre");N.G.burst(p.x,p.y-12,"#ffe27a",12)}}else p.p=Math.max(0,p.p-dt*.15)}else if(d<24*24){p.on=1;E.n++;SFX.play("cofre");N.G.burst(p.x,p.y-10,"#ffe27a",10)}}
 if(E.n>=q.n)cumple(R);else if(E.tl<=0){R.enc=null;N.toast("Se acabó el tiempo","El vecino se fue. Será para la otra")}}
var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments),R=N.R;try{if(R&&R.P&&N.scr==="game"&&!R.paused&&!R.choosing&&!R.over&&!R.won&&!(R.stop>0)&&puede(R))tick(R,dt)}catch(e){warn(e)}return r};
if(N.VIDA&&N.VIDA.ents){var oV=N.VIDA.ents;N.VIDA.ents=function(ents){oV.apply(this,arguments);var R=N.R,E=R&&R.enc;if(!E)return;try{var t=performance.now()/1000,q=E.q,P=R.P;function pone(im,x,y,b){ents.push({y:b==null?y:b,o:{img:im,x:Math.round(x-im.width/2),y:Math.round(y-im.height+1),base:b==null?y:b}})}
 pone(GN.cuadro(q.g,E.st===0?F(t*3)%2:0,P.x<E.x),E.x,E.y);if(E.st===1||q.k==="prende")E.pts.forEach(function(p){if(q.k==="lleva"){return}if(q.k==="junta"&&p.on)return;pone(HI.cosa(q.ic,p.on),p.x,p.y-(q.k==="junta"?Math.round(Math.sin(t*3+p.i)*2)+3:0),p.y)});
 if(q.k==="lleva"&&E.pts[0])pone(GN.cuadro(q.a,E.st===2?F(t*6)%2:0,P.x<E.pts[0].x),E.pts[0].x,E.pts[0].y);if(q.k==="lleva"&&E.st===1)pone(HI.cosa(q.ic),P.x,P.y-42,P.y+2)}catch(e){warn(e)}}}
var oD=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oD)oD.apply(this,arguments);var R=N.R,E=R&&R.enc;if(!E)return;try{var q=E.q,P=R.P;if(!tp){if(E.st===0)HI.aro(g,E.x,E.y,22,0,"#ffe27a",t);if(E.st===1)E.pts.forEach(function(p){if(!p.on)HI.aro(g,p.x,p.y+(q.k==="prende"?4:0),q.k==="prende"?32:q.k==="lleva"?18:12,p.p,"#3dff7a",t)});return}
 if(E.st===0){var x=Math.round(E.x),y=Math.round(E.y)-52-(F(t*3)%2);R2(g,x-7,y-13,14,14,"#07050e");R2(g,x-6,y-12,12,12,"#ffe27a");R2(g,x-2,y+1,4,2,"#07050e");R2(g,x-1,y,2,2,"#ffe27a");R2(g,x-1,y-10,2,5,"#7a2a10");R2(g,x-1,y-3,2,2,"#7a2a10");HI.flecha(g,P,E.x,E.y-10,t,"#ffe27a")}
 if(E.st===1){var b=null,bd=1e9;E.pts.forEach(function(p){if(p.on)return;var d=Math.hypot(p.x-P.x,p.y-P.y);if(d<bd){bd=d;b=p}});if(b)HI.flecha(g,P,b.x,b.y,t,"#3dff7a")}
 if(E.gl&&N.LORE&&N.LORE.globo){var X=E.st===2&&E.x2?E.x2:E.x,Y=E.st===2&&E.x2?E.y2:E.y;N.LORE.globo(g,X,Y-46,E.gl.x,"#ffd23c")}}catch(e){warn(e)}};
if(N.LUZ&&N.LUZ.post){var oP=N.LUZ.post;N.LUZ.post=function(g,t,cx,cy,LW,LH,Q){var E=N.R&&N.R.enc;if(E){Q.push([E.x,E.y-14,40,"#ffd98a",.18]);if(E.st===1)E.pts.forEach(function(p){Q.push([p.x,p.y-8,p.on?44:26,p.on?"#ffe8a0":"#8fffb0",.16])})}return oP.apply(this,arguments)}}
var oH=N.hud;if(oH)N.hud=function(){var r=oH.apply(this,arguments),R=N.R,E=R&&R.enc,e=document.querySelector("#hud .encH");if(!E||E.st!==1){if(e)e.hidden=true;return r}if(!e){e=U.h("div","hisH encH");document.getElementById("hud").appendChild(e)}e.hidden=false;var x=E.q.q+(E.q.n>1?" "+E.n+"/"+E.q.n:"")+" · "+Math.max(0,Math.ceil(E.tl))+" s";if(e._x!==x){e._x=x;e.textContent=x}return r};
if(N.ACH)N.ACH.push(["enc1","Buen vecino","Cumple un encargo durante una partida.",100],["enc10","El que siempre ayuda","Cumple 10 encargos.",500],["encT","Todo el barrio te conoce","Cumple los "+L.length+" encargos distintos.",1500]);
var st=document.createElement("style");st.textContent="#hud .hisH.encH{top:calc(124px + env(safe-area-inset-top));border-color:#3dff7a}";document.head.appendChild(st);
})(N);
