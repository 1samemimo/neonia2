/* NEONIA · Innovaciones con alma de barrio:
   1) La Ofrenda (Día de Muertos): cuando te tumban, tu mejor arma se queda en una ofrenda. En tu siguiente partida
      aparece el altar cerca del minuto 1:20: quédate 2 s en él y recuperas su alma (sube niveles o vuelve a tu equipo).
   2) ¡Llave!: cuando le rompes la guardia a un jefe o minijefe, tócalo y le aplicas una llave de lucha libre.
      Mucho daño, te vuelves intocable un momento y el jefe queda aturdido. Una por cada guardia rota. */
(function(N){"use strict";
var TAU=Math.PI*2;
function rnd(a,b){return a+Math.random()*(b-a)}
function px(g,x,y,w,h,c){if(c)g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function radio(t){if(N.STORY&&N.STORY.toast)N.STORY.toast(["op",t])}
function wname(id){return N.WEAP[id]?N.WEAP[id].n:id}
function normal(R){return R&&R.P&&!R.daily&&!R.inf&&!R.coop&&!(N.NET&&N.NET.rj)&&!(R.S&&(R.S.id==="badbuncio"||R.S.id==="mia"||R.S.id==="saul"))}
/* ---------- guardar la ofrenda al caer ---------- */
function best(R){var P=R.P,dw=R.dmgW||{},b=null,bs=-1;P.w.forEach(function(w){var s=(w.lv||1)*1000+(dw[w.id]||0)/100+(w.ev?5000:0);if(s>bs){bs=s;b=w}});return b}
var oR=N.results;N.results=function(win){var R=N.R,died=R&&!win&&!R.wonOnce&&R.over;var b=(died&&normal(R)&&R.t>60)?best(R):null;var r=oR.apply(this,arguments);
 if(b){N.S.ofrenda={w:b.id,lv:b.lv,ev:!!b.ev,hero:R.P.id,stage:R.S?R.S.n:"",t:Math.round(R.t),ts:Date.now()};try{N.save()}catch(e){}
  try{var d=document.querySelector("#ov .res.lose");if(d&&!d.querySelector(".rofr")){var row=d.querySelector(".rrow"),x=document.createElement("div");x.className="rofr";var ic=N.icon("w",b.id),cv=document.createElement("canvas");cv.width=cv.height=16;cv.getContext("2d").drawImage(ic,0,0);x.appendChild(cv);var sp=document.createElement("span");sp.innerHTML="Tu <b>"+wname(b.id)+"</b> se queda en la ofrenda. Recupérala en tu próxima partida.";x.appendChild(sp);if(row)d.insertBefore(x,row);else d.appendChild(x)}}catch(e){}}
 return r};
/* ---------- el altar en la siguiente partida ---------- */
function spot(d0,d1){var R=N.R,P=R.P,m=R.map;for(var i=0;i<16;i++){var a=Math.random()*TAU,d=rnd(d0,d1),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.75;if(m){x=Math.max(40,Math.min(m.W-40,x));y=Math.max(40,Math.min(m.H-40,y));if(m.free&&!m.free(x,y))continue}return[x,y]}return[P.x+d0,P.y]}
function claim(R,o){var P=R.P,G=N.G,id=o.w,w=null;P.w.forEach(function(q){if(q.id===id||(q.fb&&q.fb.id===id))w=q});var msg;
 if(w&&w.id===id&&w.lv<8){var k=Math.min(2,8-w.lv);for(var i=0;i<k;i++)N.applyChoice({k:"w",id:id,lv:w.lv+1});msg=wname(id)+" sube "+k+(k>1?" niveles":" nivel")}
 else if(!w&&P.w.length<4&&N.WEAP[id]){N.applyChoice({k:"w",id:id,lv:1,nw:1});var nw=null;P.w.forEach(function(q){if(q.id===id)nw=q});var add=Math.max(0,Math.min(3,(o.lv||1)-2));for(var j=0;j<add;j++)if(nw&&nw.lv<8)N.applyChoice({k:"w",id:id,lv:nw.lv+1});msg=wname(id)+" vuelve a tu equipo en nivel "+(nw?nw.lv:1)}
 else{if(N.CITY)N.CITY.buff("velas",{n:"Velas de la ofrenda",c:"#ff9a1f",t:90,m:{dmg:1.2,reg:.5}});for(var c=0;c<12;c++)G.drop("chip",P.x+rnd(-20,20),P.y+rnd(-16,16),1);msg="Velas: +20 % de daño y curación por 90 s"}
 delete N.S.ofrenda;try{N.save()}catch(e){}N.unlock&&N.unlock("ofrenda");SFX.play("logro");G.burst(o.x,o.y-14,"#ff9a1f",24);G.burst(o.x,o.y-14,"#ffd23c",14);G.shake(3);N.banner("Recuperaste el alma",msg);radio("Lo que se recuerda no se muere. Úsala bien.")}
function tick(R,dt){if(!normal(R)||R.paused||R.choosing||R.won||R.over)return;var s=R.ofr||(R.ofr={st:null,done:0,at:rnd(70,95)});
 if(!s.st&&!s.done&&N.S.ofrenda&&R.t>=s.at&&!R.boss){var p=spot(100,140),o=N.S.ofrenda;s.st={x:p[0],y:p[1],w:o.w,lv:o.lv,in:0,life:75,petal:[]};s.done=1;radio("Alguien dejó una ofrenda con tu "+wname(o.w)+". Ve por ella.");N.banner("¡Una ofrenda!","Tu "+wname(o.w)+" te espera en el altar");SFX.play("silbato",{gap:.4})}
 var st=s.st;if(!st)return;st.life-=dt;if(st.life<=0||R.boss){s.st=null;radio("Se apagaron las velas. La ofrenda te espera otra vez.");return}
 if(Math.random()<dt*6&&st.petal.length<16)st.petal.push({x:st.x+rnd(-16,16),y:st.y-30,vy:rnd(8,16),vx:rnd(-6,6),t:2.4});st.petal.forEach(function(q){q.t-=dt;q.y+=q.vy*dt;q.x+=q.vx*dt+Math.sin(q.t*4)*.2});st.petal=st.petal.filter(function(q){return q.t>0});
 var P=R.P,inside=Math.abs(P.x-st.x)<18&&P.y>st.y-10&&P.y<st.y+14;if(inside){st.in+=dt;if(Math.random()<dt*10)N.G.spark(st.x+rnd(-8,8),st.y-18,"#ffd23c",1);if(st.in>=2){var o=st;s.st=null;claim(R,o)}}else st.in=Math.max(0,st.in-dt)}
function altar(g,st,t){var x=Math.round(st.x),y=Math.round(st.y),fl=Math.floor(t*8)%3;
 px(g,x-17,y+1,34,3,"rgba(0,0,0,.35)");
 /* escalones */px(g,x-16,y-6,32,7,"#1b1230");px(g,x-15,y-5,30,5,"#6a2a58");px(g,x-15,y-5,30,1,"#9a3a7a");
 px(g,x-12,y-12,24,7,"#1b1230");px(g,x-11,y-11,22,5,"#7a3a6a");px(g,x-11,y-11,22,1,"#b05a90");
 /* cempasúchil en los bordes */var M=["#ff9a1f","#ffb02e","#ffd23c"];for(var i=0;i<8;i++){px(g,x-15+i*4,y-7,2,2,M[i%3]);px(g,x-11+i*3,y-13,2,2,M[(i+1)%3])}
 /* papel picado */for(var j=0;j<6;j++){var c=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#b07aff","#ff9a1f"][j];px(g,x-15+j*5,y-40+(j%2),4,4,c);px(g,x-14+j*5,y-37+(j%2),2,1,"#1b1230")}px(g,x-16,y-41,32,1,"#8a80b0");
 /* marco con el arma (ícono nativo 16×16, sin escalar) */px(g,x-10,y-32,20,20,"#1b1230");px(g,x-9,y-31,18,18,"#ffd23c");px(g,x-8,y-30,16,16,"#2a1850");px(g,x-9,y-31,18,1,"#fff3b0");
 var ic=N.icon("w",st.w);if(ic){g.drawImage(ic,x-8,y-30+Math.round(Math.sin(t*3)))}
 /* velas */[[-13,-17],[11,-17],[-9,-21],[7,-21]].forEach(function(v,k){var vx=x+v[0],vy=y+v[1];px(g,vx,vy,2,5,"#f4f0ff");px(g,vx,vy+4,2,1,"#c8c0e0");var f=(fl+k)%3;px(g,vx,vy-2-(f===2?1:0),2,2,f?"#ffd23c":"#ff9a1f");px(g,vx,vy-3-(f===2?1:0),1,1,"#fff6e0")});
 st.petal.forEach(function(q){px(g,q.x,q.y,1,1,q.t>1.2?"#ff9a1f":"#ffd23c")});
 if(st.in>0){var n=Math.floor(st.in/2*24);for(var k2=0;k2<n;k2++){var a=-Math.PI/2+k2/24*TAU;px(g,x+Math.cos(a)*20,y+2+Math.sin(a)*8,1,1,"#ffd23c")}}}
function arrow(g,x,y,col,t){var R=N.R,cam=R.cam;if(!cam)return;var LW=N.LW,LH=N.LH,m=12;if(x>cam.x+m&&x<cam.x+LW-m&&y>cam.y+m&&y<cam.y+LH-m)return;
 var cx=cam.x+LW/2,cy=cam.y+LH/2,dx=x-cx,dy=y-cy,s=Math.min((LW/2-m)/Math.abs(dx||1e-3),(LH/2-m)/Math.abs(dy||1e-3)),ax=Math.round(cx+dx*s),ay=Math.round(cy+dy*s),a=Math.atan2(dy,dx),bl=Math.floor(t*4)%2;
 for(var k=0;k<5;k++){var w=5-k;for(var j=-w;j<=w;j++){var ox=Math.round(Math.cos(a)*k-Math.sin(a)*j*.6),oy=Math.round(Math.sin(a)*k+Math.cos(a)*j*.6);px(g,ax+ox,ay+oy,1,1,bl?col:"#ffffff")}}}
/* ---------- ¡Llave! ---------- */
var LL=["¡LA DE A CABALLO!","¡TAPATÍA!","¡QUEBRADORA!","¡HURACARRANA!","¡PLANCHA!","¡TOPE SUICIDA!","¡LA CAVERNARIA!"];
function lucha(R,dt){if(R.paused||R.choosing||R.won||R.over)return;var P=R.P;[R.boss,R.mini].forEach(function(e){if(!e||e.dead||e.hp<=0)return;
 if(e.tired>0){if(!e._llHint){e._llHint=1;e._llOk=1;R.TX&&R.TX.push({x:e.x,y:e.y-(e.h||60)-8,v:"¡TÓCALO!",t:1.4,c:"#ffd23c"})}
  var reach=(e.r||24)+12;if(e._llOk&&Math.hypot(P.x-e.x,P.y-(e.y-6))<reach){e._llOk=0;var G=N.G,pct=e.mini?.12:.07,dmg=e.max*pct;e.hp-=dmg;R.bossHit=(R.bossHit||0)+dmg;P.inv=Math.max(P.inv||0,1.2);R.stop=6;R.flash=N.S.opts&&N.S.opts.flash===0?0:.18;G.shake(7);
   e.tired=Math.max(e.tired,1.4);e.stun=Math.max(e.stun||0,1.4);var a=Math.atan2(e.y-P.y,e.x-P.x);e.kx=(e.kx||0)+Math.cos(a)*70;e.ky=(e.ky||0)+Math.sin(a)*50;
   G.burst(e.x,e.y-(e.h||60)*.4,"#ffd23c",30);G.burst(e.x,e.y-4,"#c8b090",16);G.ring(e.x,e.y-4,46,"#ffd23c",.35);SFX.play("explosion",{gap:0});SFX.play("golpe",{gap:0,pitch:.7});
   var n=LL[Math.floor(Math.random()*LL.length)];R.TX&&R.TX.push({x:e.x,y:e.y-(e.h||60)-10,v:n,t:1.4,c:"#ffd23c"});R.TX&&R.TX.push({x:e.x+8,y:e.y-(e.h||60)+6,v:"-"+Math.round(dmg),t:1.1,c:"#ffffff"});
   N.S.llaves=(N.S.llaves||0)+1;if(N.unlock)N.unlock("llave");if(N.S.llaves>=10&&N.unlock)N.unlock("luchador");
   if(e.hp<=0){e.hp=1;N.G.hitE(e,5)}}}else{e._llHint=0;e._llOk=0}})}
/* ---------- enganches ---------- */
var oU=N.update;N.update=function(dt){oU.apply(this,arguments);var R=N.R;if(!R||!R.P||N.scr!=="game"||R.stop>0)return;tick(R,dt);lucha(R,dt)};
var oDA=N.MAP.drawAnims;N.MAP.drawAnims=function(g,t,tp){if(oDA)oDA.apply(this,arguments);var R=N.R;if(!tp||!R||!R.ofr||!R.ofr.st)return;var st=R.ofr.st;altar(g,st,t);arrow(g,st.x,st.y-12,"#ff9a1f",t)};
var oLI=N.LITE;N.LITE=function(hole){if(oLI)oLI.apply(this,arguments);var R=N.R;if(R&&R.ofr&&R.ofr.st)hole(R.ofr.st.x,R.ofr.st.y-16,46,.8)};
if(N.ACH)[["ofrenda","Lo que se recuerda","Recupera el alma de un arma en la ofrenda.",300],["llave","¡A la lona!","Aplícale una llave a un jefe con la guardia rota.",300],["luchador","Luchador del barrio","Aplica 10 llaves en total.",600]].forEach(function(a){if(!N.ACH.some(function(q){return q[0]===a[0]}))N.ACH.push(a)});
})(N);
