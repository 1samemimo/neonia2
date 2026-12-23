/* NEONIA · Fusiones: dos armas en nivel 6 o más se funden en un cofre. Liberan un espacio, disparan las dos a la vez
   y suman un efecto híbrido según el tipo de la segunda (salto eléctrico, explosión, fuego o aturdir). */
(function(N){"use strict";
var KFX={chain:"chain",arc:"stun",area:"boom",pulse:"boom",cone:"burn",trail:"burn",aura:"stun",orbit:"stun",homing:"chain",boomerang:"boom",ricochet:"chain",fan:"burn"};
var FXN={chain:["⚡","Cada golpe salta a 2 bugs cercanos"],boom:["💥","Los golpes a veces explotan"],burn:["🔥","Los golpes dejan fuego en el piso"],stun:["💫","Los golpes aturden un momento"]};
N.FUSFX=FXN;
N.fusReady=function(){var R=N.R,P=R.P,c=P.w.filter(function(w){return w.lv>=6&&!w.fb});if(c.length<2)return null;c.sort(function(a,b){return b.lv-a.lv});return{a:c[0].id,b:c[1].id}};
N.fusInfo=function(a,b){var fx=KFX[N.WEAP[b].k]||"chain";return{n:N.WEAP[a].n+" + "+N.WEAP[b].n,fx:fx,ic:FXN[fx][0],d:FXN[fx][1]}};
N.applyFus=function(a,b){var R=N.R,P=R.P,A=null,B=null;P.w.forEach(function(w){if(w.id===a)A=w;if(w.id===b)B=w});if(!A||!B)return;P.w=P.w.filter(function(w){return w!==B});A.fb=B;var inf=N.fusInfo(a,b);A.fx=inf.fx;A.fusN=inf.n;R.fxw=R.fxw||{};R.fxw[a]=inf.fx;R.fxw[b]=inf.fx;
 N.S.fus=N.S.fus||{};N.S.fus[a+"+"+b]=1;N.save();N.unlock("fusion");if(Object.keys(N.S.fus).length>=5)N.unlock("fusion5");N.G.burst(P.x,P.y-20,"#2cf5ff",40);N.G.shake(6);R.flash=N.S.opts.flash?.35:0;SFX.play("estalla");if(R.cnt)R.cnt.evo++};
[["fusion","Fusión","Funde dos armas en un cofre.",200],["fusion5","Alquimista neón","Descubre 5 fusiones distintas.",500]].forEach(function(a){N.ACH.push(a)});
/* efecto híbrido al golpear (sin recursión) */
var busy=false;N.fusHit=function(e,d){var R=N.R;if(busy||!R||!R.fxw)return;var fx=R.fxw[R.cw];if(!fx||e.dead)return;busy=true;try{
 if(fx==="chain"){var n=0;for(var i=0;i<R.E.length&&n<2;i++){var q=R.E[i];if(q===e||q.dead||q.ally>0)continue;var dx=q.x-e.x,dy=q.y-e.y;if(dx*dx+dy*dy<70*70){n++;N.G.hitE(q,d*.4,0,0,"#8ff0ff");(R.zap=R.zap||[]).push({x1:e.x,y1:e.y-e.h*.4,x2:q.x,y2:q.y-q.h*.4,t:.12})}}}
 else if(fx==="boom"){if(Math.random()<.22)N.G.boom(e.x,e.y-4,18,d*.6,false)}
 else if(fx==="burn"){if(Math.random()<.2)R.Z.push({k:"fire",x:e.x,y:e.y,r:10,t:0,d:1.6,dmg:Math.max(2,d*.25),tick:0,c:"#ff8a1f"})}
 else if(fx==="stun"){if(!e.boss&&!e.mini)e.stun=Math.max(e.stun||0,.35)}}finally{busy=false}};
N.fusDraw=function(g){var R=N.R;if(!R||!R.zap)return;for(var i=R.zap.length-1;i>=0;i--){var z=R.zap[i];z.t-=1/60;if(z.t<=0){R.zap.splice(i,1);continue}g.strokeStyle="#8ff0ff";g.globalAlpha=Math.min(1,z.t*10);g.beginPath();g.moveTo(z.x1,z.y1);var mx=(z.x1+z.x2)/2+(Math.random()-.5)*10,my=(z.y1+z.y2)/2+(Math.random()-.5)*10;g.lineTo(mx,my);g.lineTo(z.x2,z.y2);g.stroke();g.globalAlpha=1}};
})(N);
