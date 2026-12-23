/* NEONIA · multijugador en línea (capacidad "room" de claude.ai).
   Salas con código. Cada quien simula su propio mundo con la misma semilla y stage; por "presencia" se comparte
   posición, vida, nivel, emotes y revividas. La dificultad sube según cuántos juegan. Nada de esto es autoridad:
   todo lo que llega se valida y la página funciona sola si no hay sala. */
(function(N){"use strict";
var NET={room:null,rj:null,code:"",host:false,me:(function(){var k="neo-yo",v=null;try{v=sessionStorage.getItem(k)}catch(e){}if(!/^[a-z0-9]{6,10}$/.test(v||"")){v=(Math.random().toString(36)+"0000000").slice(2,10);try{sessionStorage.setItem(k,v)}catch(e){}}return v})(),name:"",peers:[],started:false,unsub:null,last:0,fr:{},rvT:0};N.NET=NET;
function clamp(v,a,b){v=+v;if(!(v===v))v=a;return Math.max(a,Math.min(b,v))}
function str(v,n){return String(v==null?"":v).replace(/[<>&"']/g,"").slice(0,n||14)}
/* conectar (si la vista lo permite) */
NET.init=function(){try{if(window.claude&&claude.use)claude.use("room").then(function(r){if(r){NET.room=r;if(N.scr==="menu"&&N.debug)N.debug.show("menu")}}).catch(function(){})}catch(e){}};
NET.available=function(){return!!NET.room};
function listPeers(){var L=[];try{if(NET.rj&&NET.rj.peers)L=NET.rj.peers()||[]}catch(e){}if(!L.length&&NET.peers.length)L=NET.peers;return L.filter(function(p){return p&&p.kind!=="agent"})}
NET.list=function(){return listPeers().map(function(p){var pr=p.presence||{};return{me:!!p.isMe||pr.id===NET.me,aw:!!p.away,id:str(pr.id||p.peer||"",12),n:str(pr.n||"Amigo"),h:typeof pr.h==="string"&&CH.D[pr.h]?pr.h:"nova",host:!!pr.host,ti:str(pr.ti,16),st:str(pr.st,8),pr:pr}})};
/* lo que la gente escribe → el código: letras en la palabra, números al final, sin importar acentos, espacios o si confundió O con 0 */
NET.limpia=function(c){c=String(c||"").toUpperCase().normalize("NFD").replace(/[^A-Z0-9]/g,"").slice(0,6);if(c.length!==6)return c;var L={0:"O",1:"I",2:"Z",5:"S",6:"G",8:"B",4:"A",3:"E",7:"T"},D={O:"0",Q:"0",I:"1",L:"1",Z:"2",S:"5",G:"6",B:"8",A:"4",E:"3",T:"7"};return c.slice(0,4).replace(/[0-9]/g,function(x){return L[x]||x})+c.slice(4).replace(/[A-Z]/g,function(x){return D[x]||x})};
NET.join=function(code,host,cb){code=NET.limpia(code);if(!code||!NET.room){cb&&cb(false);return}var nm=str(NET.name||N.S.nick||CH.D[N.S.sel].n);N.S.nick=nm;N.save();
 NET.room.join("neonia2-"+code).then(function(r){NET.rj=r;NET.code=code;NET.host=!!host;NET.started=false;NET.fr={};
  try{NET.unsub=r.onPeers(function(list){if(Array.isArray(list))NET.peers=list;NET.onChange()})}catch(e){}NET.push({st:"lobby",go:null,seed:null});cb&&cb(true)}).catch(function(){cb&&cb(false)})};
NET.leave=function(){if(NET.rj){try{if(typeof NET.unsub==="function")NET.unsub();NET.rj.leave()}catch(e){}}NET.rj=null;NET.unsub=null;NET.host=false;NET.started=false;NET.fr={};NET.peers=[]};
NET.push=function(o){if(!NET.rj)return;var base={id:NET.me,n:str(N.S.nick||"Yo"),h:N.S.sel,sk:(N.S.skin&&N.S.skin[N.S.sel])|0,ti:N.S.title||"",host:NET.host?1:0};for(var k in o)base[k]=o[k];try{NET.rj.presence(base)}catch(e){}};
NET.count=function(){return Math.max(1,Math.min(4,NET.list().filter(function(p){return p.st!=="out"&&!p.aw}).length))};
/* el anfitrión arranca: todos ven "go" y empiezan al mismo tiempo */
NET.hostStart=function(o){if(!NET.rj||!NET.host)return;var seed=(Math.random()*1e9)|0,go=Date.now()+3500,pl=NET.count();NET.started=true;var pk=N.X.pactList(o.pacts);NET.goSeen=seed;NET.push({st:"go",go:go,sn:Date.now(),seed:seed,stg:o.stage,rk:o.risk,pl:pl,pk:pk.join(",")});NET.countdown({stage:o.stage,risk:o.risk,players:pl,seed:seed,pacts:pk},go)};
NET.onChange=function(){if(N.scr==="amigos"&&N.debug&&N.debug.lobby)N.debug.lobby();if(NET.started||!NET.rj)return;var now=Date.now();NET.list().forEach(function(p){var pr=p.pr;var rel=typeof pr.sn==="number",fresh=typeof pr.go==="number"&&typeof pr.seed==="number"&&(rel?(pr.go-pr.sn>-1000&&pr.go-pr.sn<15000&&NET.goSeen!==pr.seed):(pr.go>now-1500&&pr.go<now+15000));if(!NET.started&&!p.me&&p.host&&fresh){NET.started=true;NET.goSeen=pr.seed;var goL=rel?now+(pr.go-pr.sn)-80:pr.go;NET.countdown({stage:clamp(pr.stg,0,N.STAGES.length-1)|0,risk:clamp(pr.rk,0,N.DIFF.length-1)|0,players:clamp(pr.pl,1,4)|0,seed:pr.seed|0,pacts:N.X.pactList(str(pr.pk,120))},goL)}})};
NET.countdown=function(o,go){var S0=N.STAGES[o.stage];if(S0&&S0.secret&&!N.PRUEBAS)o.stage=0;N.S.lastStage=o.stage;N.S.lastRisk=o.risk;N.save();
 N.debug.startCountAt({stage:o.stage,hero:N.S.sel,risk:o.risk,players:o.players,coop:1,seed:o.seed,pacts:o.pacts||[]},go)};
/* ---------- en partida ---------- */
NET.tick=function(dt){var R=N.R;if(!R||!R.coop||!NET.rj)return;var P=R.P,now=performance.now();
 if(now-NET.last>95){var vdt=Math.max(.05,(now-(NET.lpt||now-100))/1000),vx=NET.lpt?Math.round((P.x-NET.lpx)/vdt):0,vy=NET.lpt?Math.round((P.y-NET.lpy)/vdt):0;NET.lpx=P.x;NET.lpy=P.y;NET.lpt=now;NET.last=now;NET.push({st:R.over?"out":"play",x:Math.round(P.x),y:Math.round(P.y),vx:Math.abs(vx)>500?0:vx,vy:Math.abs(vy)>500?0:vy,f:P.face,an:P.an,hp:Math.ceil(P.hp),mx:P.max,lv:P.lv,k:R.kills,t:Math.floor(R.t),dn:P.down?1:0,rv:NET.rvId||null,rvp:Math.floor((NET.rvT||0)*10)/10,em:R.em||null,go:null})}
 var list=NET.list(),seen={};list.forEach(function(p){if(p.me)return;var pr=p.pr;if(pr.st!=="play"&&pr.st!=="out")return;var k=p.id||p.n;seen[k]=1;var o=NET.fr[k]||(NET.fr[k]={x:+pr.x||P.x,y:+pr.y||P.y,f:0});var nx=clamp(pr.x,0,9999),ny=clamp(pr.y,0,9999);if(nx!==o.tx||ny!==o.ty||o.rt==null){o.tx=nx;o.ty=ny;o.rt=now;o.vx=clamp(pr.vx,-500,500);o.vy=clamp(pr.vy,-500,500)}o.h=p.h;o.n=p.n;o.sk=clamp(pr.sk,0,N.SKINS.length-1)|0;o.lv=clamp(pr.lv,1,99)|0;o.hp=clamp(pr.hp,0,9999);o.mx=clamp(pr.mx,1,9999);o.dn=!!pr.dn;o.out=pr.st==="out";o.fc=pr.f<0?-1:1;o.an=["idle","run","atk","spc"].indexOf(pr.an)>=0?pr.an:"idle";o.k=clamp(pr.k,0,1e6)|0;o.em=pr.em&&typeof pr.em[0]==="string"?[str(pr.em[0],16),+pr.em[1]]:null;o.rv=str(pr.rv,12);o.rvp=clamp(pr.rvp,0,9);o.seen=now});
 for(var k in NET.fr){var o=NET.fr[k];if(!seen[k]&&now-(o.seen||0)>5000){delete NET.fr[k];continue}var la=Math.min(.22,(now-(o.rt||now))/1000),px=o.tx+(o.vx||0)*la,py=o.ty+(o.vy||0)*la,ex=px-o.x,ey=py-o.y;if(ex*ex+ey*ey>140*140){o.x=px;o.y=py}else{var f=Math.min(1,dt*14);o.x+=ex*f;o.y+=ey*f}o.ft=(o.ft||0)+dt}
 /* revivir: si un amigo está caído y estás encima 3 s */
 var tgt=null;for(var k2 in NET.fr){var q=NET.fr[k2];if(q.dn&&!q.out&&!P.down&&NET.cerca(P.x-q.x,P.y-q.y,NET.rvId===k2?1.25:1)){tgt=k2;break}}
 if(NET.rvHold>0){NET.rvHold-=dt;if(NET.rvHold<=0){NET.rvT=0;NET.rvId=null}}
 else if(tgt){NET.rvId=tgt;NET.rvT=(NET.rvT||0)+dt;NET.rvG=NET.RV.gracia;P.inv=Math.max(P.inv,.25);NET.escudo(R,NET.fr[tgt].x,NET.fr[tgt].y,dt);if(NET.rvT>=NET.RV.t){NET.rvT=NET.RV.t+.2;NET.rvHold=1.4;N.banner("¡Reviviste a "+NET.fr[tgt].n+"!","Trabajo en equipo");N.unlock("equipo")}}else if((NET.rvG=(NET.rvG||0)-dt)>0){}else{NET.rvT=Math.max(0,(NET.rvT||0)-dt*NET.RV.baja);if(NET.rvT<=0)NET.rvId=null}
 for(var ks in NET.fr){var hs=NET.fr[ks],qs=hs.rv&&hs.rvp>0&&NET.fr[hs.rv];if(qs&&qs.dn)NET.escudo(R,qs.x,qs.y,dt)}
 /* ¿alguien me está reviviendo? */
 if(P.down){if(!(NET.rvMe>0))R.downT-=dt;var helper=null,suma=0;for(var k3 in NET.fr){var h=NET.fr[k3];if(h.rv===NET.me){suma+=h.rvp;if(!helper||h.rvp>helper.rvp)helper=h}}NET.rvMe=Math.min(1,suma/NET.RV.t);if(helper)NET.escudo(R,P.x,P.y,dt);if(suma<NET.RV.t)helper=null;if(helper){P.down=false;NET.rvMe=0;P.hp=P.max*.5;P.inv=3;R.downT=0;empuja(P);N.banner("¡"+helper.n+" te revivió!","De vuelta a la pelea");SFX.play("curar")}
  else{var alive=Object.keys(NET.fr).some(function(k4){var z=NET.fr[k4];return!z.dn&&!z.out});if(R.downT<=0||!alive){P.down=false;R.over=true;SFX.play("derrota");SFX.stop(1);setTimeout(function(){N.results(false)},1400)}}}};
/* cuando te tumban: en equipo quedas caído 30 s esperando que te revivan */
NET.down=function(){var R=N.R;if(!R||!R.coop||!NET.rj)return false;var alive=Object.keys(NET.fr).some(function(k){var z=NET.fr[k];return!z.dn&&!z.out});if(!alive)return false;var P=R.P;P.down=true;P.hp=0;R.downT=40;N.banner("¡Caíste!","Arrástrate hacia tus amigos: te reviven si entran a tu círculo");SFX.play("derrota");return true};
NET.emote=function(i){var R=N.R;if(!R||!R.coop)return;var E=["¡VAMOS!","¡AYUDA!","✌ PAZ","GG","AQUI!"];R.em=[E[i%E.length],Date.now()];R.emT=2.4};
/* ---------- revivir: círculo grande, centrado en los pies del caído, igual en todas las pantallas ---------- */
NET.RV={t:2,rx:66,ry:46,gracia:1.2,baja:.45};
/* escudo: mientras alguien te revive, los bugs no pueden entrar al círculo ni sacar al que ayuda */
NET.escudo=function(R,x,y,dt){var V=NET.RV,i;for(i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.boss||e.mini)continue;var dx=e.x-x,dy=(e.y-y)*V.rx/V.ry,d=Math.hypot(dx,dy)||1,L=V.rx+6;if(d<L){var k=Math.min(L-d,170*dt);e.x+=dx/d*k;e.y+=dy/d*k*V.ry/V.rx;e.kx=0;e.ky=0}}for(i=0;i<(R.EB||[]).length;i++){var b=R.EB[i],bx=b.x-x,by=(b.y-y)*V.rx/V.ry;if(!b.dead&&bx*bx+by*by<V.rx*V.rx&&!b.boss){b.dead=1;b.t=0}}};
NET.cerca=function(dx,dy,k){return Math.pow(dx/(NET.RV.rx*k),2)+Math.pow(dy/(NET.RV.ry*k),2)<=1};
function empuja(P){var R=N.R,i;if(N.G&&N.G.burst)N.G.burst(P.x,P.y-14,"#2cf5ff",26);R.FX&&R.FX.push({ring:1,x:P.x,y:P.y-6,r:70,t:.5,T:.5,c:"#2cf5ff",grow:1});for(i=0;i<R.E.length;i++){var e=R.E[i],dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(!e.dead&&d<80&&!e.boss){e.kx=(e.kx||0)+dx/d*150;e.ky=(e.ky||0)+dy/d*150}}}
function circulo(g,x,y,p,t,c){x=Math.round(x);y=Math.round(y);var a,i,n=64,V=NET.RV,la=Math.floor(t*3)%2;g.globalAlpha=.16+.06*la;g.fillStyle=c;g.beginPath();g.ellipse(x,y,V.rx,V.ry,0,0,Math.PI*2);g.fill();g.globalAlpha=1;
 for(i=0;i<n;i++){a=-Math.PI/2+i/n*Math.PI*2;var on=i/n<p;if(!on&&(i+Math.floor(t*8))%4>1)continue;var px=Math.round(x+Math.cos(a)*V.rx),py=Math.round(y+Math.sin(a)*V.ry);g.fillStyle="#07050e";g.fillRect(px-1,py-1,on?4:3,on?4:3);g.fillStyle=on?"#ffffff":c;g.fillRect(px,py,on?2:1,on?2:1)}
 if(p>0){var w=36,by=y+V.ry+6;g.fillStyle="#07050e";g.fillRect(x-w/2-1,by-1,w+2,6);g.fillStyle="#1d1838";g.fillRect(x-w/2,by,w,4);g.fillStyle=c;g.fillRect(x-w/2,by,Math.round(w*p),4)}}
/* cuerpo tirado, recortado a su dibujo y centrado en sus pies */
var TI=new WeakMap();NET.tirado=function(g,src,x,y,fc){var c=TI.get(src);if(!c){var w=src.width,h=src.height,t0=document.createElement("canvas");t0.width=w;t0.height=h;var q=t0.getContext("2d");q.drawImage(src,0,0);var d=q.getImageData(0,0,w,h).data,a=w,b=h,m=0,n=0,i,j;for(j=0;j<h;j++)for(i=0;i<w;i++)if(d[(j*w+i)*4+3]>40){if(i<a)a=i;if(i>m)m=i;if(j<b)b=j;if(j>n)n=j}var W=Math.max(1,m-a+1),H=Math.max(1,n-b+1);c=document.createElement("canvas");c.width=H;c.height=W;var k=c.getContext("2d");k.translate(H,0);k.rotate(Math.PI/2);k.drawImage(t0,-a,-b);TI.set(src,c)}
 g.save();g.globalAlpha=.9;g.translate(Math.round(x),Math.round(y));if(fc<0)g.scale(-1,1);g.drawImage(c,-(c.width>>1),-Math.round(c.height*.62));g.restore();g.globalAlpha=1};
/* dibujar a los amigos en el mundo */
NET.draw=function(g,t,ents){var R=N.R;if(!R||!R.coop)return;if(R.P.down&&!R.over)circulo(g,R.P.x,R.P.y,NET.rvMe||0,t,"#2cf5ff");for(var kc in NET.fr){var oc=NET.fr[kc];if(oc.dn&&!oc.out)circulo(g,oc.x,oc.y,NET.rvId===kc?Math.min(1,(NET.rvT||0)/NET.RV.t):0,t,"#3dff7a")}for(var k in NET.fr){var o=NET.fr[k];if(o.out)continue;ents.push({y:o.y,fr:o})}};
NET.drawOne=function(g,o,t){var x=Math.round(o.x),y=Math.round(o.y);g.fillStyle="rgba(8,4,20,.45)";g.beginPath();g.ellipse(x,y,9,3,0,0,Math.PI*2);g.fill();
 var an=o.dn?"idle":o.an,nf=an==="run"?6:an==="idle"?8:4,src=N.heroF(o.h,an,Math.floor(o.ft*(an==="run"?11:8))%nf,o.sk|0);if(o.dn){NET.tirado(g,src,x,y,o.fc)}else{g.save();g.globalAlpha=o.dn?.55:.92;g.translate(x,y+3);if(o.fc<0)g.scale(-1,1);g.drawImage(src,-(src.width>>1),-src.height);g.restore()}g.globalAlpha=1;
 var nm=o.n.normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase();ST.txt(g,nm,x-nm.length*2,y-46,"#1b1230");ST.txt(g,nm,x-nm.length*2-1,y-47,"#2cf5ff");
 var bw=18,hp=Math.max(0,o.hp/o.mx);g.fillStyle="#1b1230";g.fillRect(x-bw/2,y+3,bw,3);g.fillStyle=hp>.3?"#2cf5ff":"#ff3d4d";g.fillRect(x-bw/2+1,y+4,Math.round((bw-2)*hp),1);
 if(o.dn){if(Math.floor(t*3)%2)ST.txt(g,"AYUDA!",x-11,y-56,"#ff3d4d");var R=N.R;}
 if(o.em&&"~^".indexOf(String(o.em[0]).charAt(0))<0&&Date.now()-o.em[1]<2600){var e=o.em[0].normalize("NFD").replace(/[̀-ͯ]/g,"");g.fillStyle="#f4f0ff";g.fillRect(x-e.length*2-3,y-64,e.length*4+5,9);ST.txt(g,e,x-e.length*2,y-62,"#1b1230")}};
NET.team=function(){return NET.list().filter(function(p){return p.pr&&(p.pr.st==="play"||p.pr.st==="out")}).map(function(p){return{n:p.me?"Tú":p.n,lv:clamp(p.pr.lv,1,99)|0,k:clamp(p.pr.k,0,1e6)|0,t:clamp(p.pr.t,0,1e5)|0,out:p.pr.st==="out",me:p.me}}).sort(function(a,b){return b.k-a.k})};
})(N);
