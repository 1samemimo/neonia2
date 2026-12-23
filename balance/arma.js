/* banco de armas: horda constante (45 vivos) y blanco grande, sin subir de nivel ni morir */
(function(){var B=BOT,DT=1/30,TAU=Math.PI*2;
var oAI=N.BOSS.ai;N.BOSS.ai=function(e,dt){if(e.dummy){var P=N.R.P,dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,s=d>70?34:d<46?-20:0;e.x+=dx/d*s*dt;e.y+=dy/d*s*dt;return}return oAI.apply(this,arguments)};
var ac=null,oF=N.fusHit;N.fusHit=function(e,v){if(ac){var q=Math.max(0,Math.min(v,e.hp)),k=N.R.cw||"otro";ac.d+=q;ac.b+=v;ac.w[k]=(ac.w[k]||0)+q;if(e.dummy)ac.j+=v}return oF?oF.apply(this,arguments):undefined};
B.arma=function(o){var R=B.nueva({stage:o.stage||0,hero:o.hero||"kumo",estilo:"rec",sem:o.sem,hab:1}),P=R.P,r0=__pn(),i;B.o=o;B.fijo=1;B.pega=o.pega||1;B.n=0;
 R.ad=null;R.rk=N.X.adaptRk(o.ad==null?1:o.ad);R.risk=1;R.evAt=[];R.eliteAt=[];R.miniCalled=R.bossCalled=R.errDone=1;R.form={c:1,s:1,e0:1,e1:1,e2:1};R.balOk=1;P.spc=1e9;
 if(!o.firma)P.h=Object.assign({},P.h,{w:"_"});P.w=[{id:o.w,lv:o.lv,t:.4,a:0,t0:0,ev:o.ev?true:undefined}];if(o.pas)P.pas=Object.assign({},o.pas);if(o.armas)P.w=o.armas.map(function(q){return{id:q[0],lv:q[1],t:.4,a:0,t0:0,ev:q[2]?true:undefined}});
 P.shield=0;P.shT=1e9;var T0=o.min*60;R.t=T0;B.paso(R);R.sq={next:1e9,cur:null,last:"",pend:[],n:0,heal:[],hk:1e9};if(R.cy)R.cy.nd=R.cy.na=R.cy.ni=1e9;if(R.tg)R.tg.at=[];if(R.lot){R.lot.n=99;R.lot.pend=0}
 function limpia(){P.xp=0;P.xpN=1e12;for(var i=R.G.length-1;i>=0;i--)if(R.G[i].k!=="gem")R.G.splice(i,1);if(R.G.length>60)R.G.length=60;P.shield=0;R.ev=null;if(R.cy)R.cy.st=0;if(R.calle)R.calle=null}
 var sp=N.DEV;N.DEV=Object.assign({},sp||{},{noSpawn:1});var jefe=o.esc==="jefe",D=null;R.E.forEach(function(e){e.dead=1});
 if(jefe){D=N.G.spawn("bitito",P.x+60,P.y,{force:1,mini:1,dummy:1,bid:"dummy",hp:1e9,max:1e9,r:30,h:80,w:60,spd:30,dmg:0,xp:0,beh:"boss"});if(D)D.mod=null}
 var n0=o.n||45,pool=N.G.pool().filter(function(t){return t!=="traga"&&t!=="pinatin"&&N.EST[t][2]>=0});
 function llena(){var v=0;for(var i=0;i<R.E.length;i++)if(!R.E[i].dead)v++;while(v<n0){var a=Math.random()*TAU,d=110+Math.random()*70,e=N.G.spawn(pool[Math.floor(Math.random()*pool.length)],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,{force:1});if(!e)break;e.mod=null;v++}}
 var cal=8,dur=o.dur||45,t1=T0+cal,g=0,dm=0;ac=null;var k0=0,hp;P.hp=P.max=1e6;
 while(R.t<t1+dur&&__pn()-r0<60000){if(!jefe)llena();hp=P.hp;R.t=Math.min(R.t,T0+cal+dur);if(!ac&&R.t>=t1){ac={d:0,b:0,j:0,w:{}};k0=R.kills}B.paso(R);limpia();if(ac&&P.hp<hp-.3){g++;dm+=hp-P.hp}P.hp=1e6;P.max=1e6;if(R.E.length>200)break;if(R.t>=t1+dur-.001)break}
 var a=ac||{d:0,b:0,j:0};ac=null;N.DEV=sp;return{o:o,dps:+(a.d/dur).toFixed(1),bruto:+(a.b/dur).toFixed(1),jefe:+(a.j/dur).toFixed(1),bm:+((R.kills-k0)/dur*60).toFixed(0),golpes:g,dmg:+(dm/dur*60).toFixed(0),ms:Math.round(__pn()-r0),dm:Object.assign({},N.dbgDmg),pos:[Math.round(P.x),Math.round(P.y),R.E.length,+(B.sp||0).toFixed(0)],err:(window.__ter||[]).splice(0).slice(0,2)}};
})();0
