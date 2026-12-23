/* ================= ARENA: sobrevive, sube de nivel y crece ================= */
var A=null,AW=2400,JOY=null,KEYS={},lastPush=0,lastFL=0,SPRB=[],SPRF=[],GHO={};
function mkImg(svg){var im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);return im}
function ghostSpr(id){if(!GHO[id]){var h=heroById(id);GHO[id]=[0,1,2,3,4].map(function(p){return mkImg(chibi(h,p,140,true))})}return GHO[id]}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function fmtT(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function circ(x,y,r){g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}
function rrect(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
var IC2={laser:'<path d="M4 20L20 4M13 4h7v7"/>',orb:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="3 4"/>',pulse:'<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="10"/>',bolt:'<path d="M13 2L5 13h6l-1 9 8-12h-6z"/>',dron:'<rect x="8" y="9" width="8" height="7" rx="2"/><path d="M3 6h6M15 6h6M6 6v3M18 6v3"/>',
spd:'<path d="M5 12h10M11 6l6 6-6 6M2 8h4M2 16h4"/>',hp:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',mag:'<path d="M6 4v8a6 6 0 0 0 12 0V4M6 8h4M14 8h4"/>',cd:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',dmg:'<path d="M12 3l2.5 6 6.5.5-5 4.2 1.6 6.3L12 16.5 6.4 20l1.6-6.3-5-4.2L9.5 9z"/>',area:'<path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/>',reg:'<path d="M12 4v16M4 12h16"/>',chips:'<path d="M12 2l8 10-8 10-8-10z"/>'};
var WEP={laser:{n:"Láser",a:"#2cf5ff",b:"#0a4f7a",d:["Dispara al Glitch más cercano.","Un disparo extra.","30 % más de daño.","Los disparos atraviesan enemigos.","Otro disparo extra y más rápido."]},
orb:{n:"Órbita",a:"#ff4fd8",b:"#6a1b5c",d:["Dos chips giran a tu alrededor y golpean.","Un chip más.","Giran más rápido y pegan más.","Un chip más.","Dos chips más y radio mayor."]},
pulse:{n:"Pulso",a:"#ffc93c",b:"#7a4a00",d:["Una onda daña y empuja a los cercanos.","Onda más grande.","Más daño.","Sale más seguido.","Onda enorme."]},
bolt:{n:"Rayo",a:"#7cc4ff",b:"#1d3f8a",d:["Un rayo salta entre 3 enemigos.","Salta a uno más.","Más daño.","Salta a dos más.","Sale más seguido."]},
dron:{n:"Drones",a:"#3dff7a",b:"#0e5a2a",d:["Misiles que persiguen y explotan.","Un misil más.","Explosión más grande.","Un misil más.","Más daño y más seguido."]}};
var PAS={spd:{n:"Velocidad",d:"Te mueves 10 % más rápido."},hp:{n:"Vida",d:"+25 de vida máxima y te cura."},mag:{n:"Imán",d:"Recoges cosas 35 % más lejos."},cd:{n:"Turbo",d:"Tus armas recargan 8 % más rápido."},dmg:{n:"Potencia",d:"15 % más de daño."},area:{n:"Área",d:"Ondas, órbitas y explosiones 15 % más grandes."},reg:{n:"Regeneración",d:"Recuperas vida poco a poco."}};
var ET={bit:{hp:10,sp:74,r:15,dmg:8,xp:1,c:"#ff2bd6",c2:"#a3168f"},run:{hp:7,sp:145,r:12,dmg:6,xp:1,c:"#2cf5ff",c2:"#0a4f6a"},tank:{hp:75,sp:46,r:27,dmg:16,xp:5,c:"#8b5cf6",c2:"#3b1d7a"},split:{hp:26,sp:82,r:19,dmg:10,xp:2,c:"#ff7a2e",c2:"#a33c00"},boss:{hp:1600,sp:62,r:62,dmg:28,xp:40,c:"#ff2e4d",c2:"#4a0612"}};
function aStat(){var p=A.p,h=A.h.id;return{spd:175*(1+.1*(p.spd||0))*(h==="brinco"?1.2:1),pick:70*(1+.35*(p.mag||0))*(h==="pixa"?1.6:1)*(h==="pomeo"?1.4:1),cd:(1-.08*(p.cd||0))*(h==="volt"?.85:1),dmg:1+.15*(p.dmg||0),area:(1+.15*(p.area||0))*(h==="nube"?1.3:1),reg:.6*(p.reg||0)}}
function arenaStart(seed,fr){var h=hero();prepSpr(h);
A={R:mulberry(seed||((Math.random()*1e9)|0)),t:0,h:h,x:AW/2,y:AW/2,face:1,mv:false,hp:100,hpM:100,lv:1,xp:0,xpN:6,kills:0,cf:0,chips:0,en:[],sh:[],gm:[],fx:[],tx:[],pt:[],w:{laser:1},p:{},cdT:{laser:.4,orb:0,pulse:1,bolt:1,dron:1},orbA:0,orbs:null,inv:0,alive:true,paused:false,choosing:false,pend:0,acc:0,hn:0,bossN:0,boss:null,shT:0,shield:h.id==="kumo"?1:0,revived:false,won:false,fr:!!fr,shake:0,grow:1,lvFx:0,magAll:0,tut:S.tutoA?0:6,earn:0,rec:false};
if(h.id==="turbo")A.w.dron=1;
A.S=aStat();PI=0;scr="arena";hc={};FRG={};JOY=null;
$("ttl").hidden=true;$("app").hidden=true;$("over").hidden=true;$("lob").hidden=true;$("pau").hidden=true;$("hud").hidden=true;$("ahud").hidden=false;muStart();banner("¡Sobrevive 8 minutos!")}
function pcx(){return A.x}function pcy(){return A.y-22*A.grow}
function nearest(x,y,n,maxD,excl){var arr=[],i,e,d;for(i=0;i<A.en.length;i++){e=A.en[i];if(e.dead||(excl&&excl.indexOf(e)>=0))continue;d=(e.x-x)*(e.x-x)+(e.y-y)*(e.y-y);if(maxD&&d>maxD*maxD)continue;arr.push([d,e])}arr.sort(function(a,b){return a[0]-b[0]});return arr.slice(0,n).map(function(a){return a[1]})}
function aStep(dt){var S2=A.S,mx=0,my=0,dx,dy,d;A.t+=dt;
if(JOY){dx=JOY.x-JOY.ox;dy=JOY.y-JOY.oy;d=Math.hypot(dx,dy);if(d>8){var m=Math.min(1,d/60);mx=dx/d*m;my=dy/d*m}}
if(KEYS.a||KEYS.arrowleft)mx-=1;if(KEYS.d||KEYS.arrowright)mx+=1;if(KEYS.w||KEYS.arrowup)my-=1;if(KEYS.s||KEYS.arrowdown)my+=1;
d=Math.hypot(mx,my);if(d>1){mx/=d;my/=d}A.mv=d>.05;if(Math.abs(mx)>.05)A.face=mx<0?-1:1;
A.x=cl(A.x+mx*S2.spd*dt,30,AW-30);A.y=cl(A.y+my*S2.spd*dt,60,AW-20);
if(A.inv>0)A.inv-=dt;if(A.lvFx>0)A.lvFx-=dt;if(A.tut>0)A.tut-=dt;
if(S2.reg)A.hp=Math.min(A.hpM,A.hp+S2.reg*dt);
if(A.h.id==="kumo"&&!A.shield){A.shT+=dt;if(A.shT>20){A.shield=1;A.shT=0}}
A.grow=1+Math.min(.5,(A.lv-1)*.025);
spawnA(dt);weaponsA(dt);enemiesA(dt);bulletsA(dt);pickA(dt);
var pi=Math.floor(A.t/120)%PAL.length;if(pi!==PI){PI=pi;banner(PAL[PI].n)}
if(A.t>=480&&!A.won)winA()}
function spawnA(dt){var t=A.t,R=A.R,i;
if(A.en.length<230){A.acc+=(1.1+t*.032)*dt;while(A.acc>=1){A.acc-=1;var r=R(),k=t>180&&r<.15?"split":t>120&&r<.27?"tank":t>60&&r<.5?"run":"bit";spawnE(k,R()*6.2832)}}
var hn=Math.floor(t/60);if(hn>A.hn){A.hn=hn;var n=18+hn*4;for(i=0;i<n;i++)spawnE(t>90&&i%3===0?"run":"bit",i/n*6.2832);banner("¡Horda!")}
var bn=Math.floor(t/150);if(bn>A.bossN&&bn<=3){A.bossN=bn;spawnE("boss",R()*6.2832);banner("¡Llegó el Gran Glitch!");sfx(110,1,"sawtooth",.08,55)}}
function spawnE(k,ang){var T0=ET[k],a=ang!==undefined?ang:Math.random()*6.2832,dist=Math.max(W,Hh)*.62+60,hm=(1+A.t/110)*(k==="boss"?1+(A.bossN-1)*.9:1);
var e={k:k,x:cl(A.x+Math.cos(a)*dist,10,AW-10),y:cl(A.y+Math.sin(a)*dist,10,AW-10),hp:T0.hp*hm,hpM:T0.hp*hm,r:T0.r,sp:T0.sp*(1+A.t/900),dmg:T0.dmg*(1+A.t/400),kx:0,ky:0,fl:0,ph:Math.random()*6,oh:0,dash:0,cd:3};
A.en.push(e);if(k==="boss")A.boss=e;return e}
function weaponsA(dt){var S2=A.S,w=A.w,lv,k,i,px=pcx(),py=pcy();for(k in A.cdT)A.cdT[k]-=dt;
if((lv=w.laser)&&A.cdT.laser<=0){var shots=1+(lv>=2?1:0)+(lv>=5?1:0),ts=nearest(px,py,shots,640);if(ts.length){A.cdT.laser=(lv>=5?.55:.75)*S2.cd;for(i=0;i<shots;i++){var tg=ts[i%ts.length],a=Math.atan2(tg.y-py,tg.x-px)+(i>=ts.length?(i-ts.length+1)*.18:0);A.sh.push({k:"l",x:px,y:py,vx:Math.cos(a)*580,vy:Math.sin(a)*580,life:1.1,dmg:14*(lv>=3?1.3:1)*S2.dmg,pierce:lv>=4?3:1,hit:[]})}sfx(1200,.05,"square",.016,900)}}
if((lv=w.orb))A.orbA+=dt*(3+(lv>=3?1.2:0));
if((lv=w.pulse)&&A.cdT.pulse<=0){A.cdT.pulse=(lv>=4?2.3:3.1)*S2.cd;var rad=110*S2.area*(1+(lv>=2?.25:0)+(lv>=5?.45:0)),dm=(18+(lv>=3?14:0)+lv*3)*S2.dmg;A.fx.push({k:"ring",x:px,y:py,r:rad,t:0,d:.4,c:"#ffd36b"});
 A.en.forEach(function(e){var dx=e.x-px,dy=e.y-py,d=Math.hypot(dx,dy);if(d<rad+e.r){hitE(e,dm);if(d>0){var kb=e.k==="boss"?60:280;e.kx+=dx/d*kb;e.ky+=dy/d*kb}}});sfx(180,.25,"sine",.07,90)}
if((lv=w.bolt)&&A.cdT.bolt<=0){var n=3+(lv>=2?1:0)+(lv>=4?2:0),dm2=(22+(lv>=3?14:0)+lv*3)*S2.dmg,cx=px,cy=py,hitL=[],pts=[[px,py]];
 for(i=0;i<n;i++){var nx=nearest(cx,cy,1,i?240:470,hitL)[0];if(!nx)break;hitL.push(nx);pts.push([nx.x,nx.y]);cx=nx.x;cy=nx.y}
 if(hitL.length){A.cdT.bolt=(lv>=5?1.6:2.3)*S2.cd;hitL.forEach(function(e){hitE(e,dm2)});A.fx.push({k:"bolt",pts:pts,t:0,d:.2});sfx(900,.12,"sawtooth",.03,200)}else A.cdT.bolt=.3}
if((lv=w.dron)&&A.cdT.dron<=0){var mm=1+(lv>=2?1:0)+(lv>=4?1:0),tg2=nearest(px,py,mm,720);if(tg2.length){A.cdT.dron=(lv>=5?1.2:1.7)*S2.cd;for(i=0;i<mm;i++){var a2=-Math.PI/2+(i-(mm-1)/2)*.7;A.sh.push({k:"m",x:px,y:py-6,vx:Math.cos(a2)*260,vy:Math.sin(a2)*260,life:2.4,tg:tg2[i%tg2.length],dmg:(24+(lv>=5?14:0)+lv*4)*S2.dmg,rad:(46+(lv>=3?22:0))*S2.area})}sfx(420,.12,"square",.02,760)}else A.cdT.dron=.3}}
function enemiesA(dt){var i,j,e,o,cs=70,GR={},px=pcx(),py=pcy(),pr2=17*A.grow,odm=0,orbs=null;
for(i=0;i<A.en.length;i++){e=A.en[i];var key=((e.x/cs)|0)+","+((e.y/cs)|0);(GR[key]||(GR[key]=[])).push(e)}
if(A.w.orb){var lv=A.w.orb,cnt=[0,2,3,3,4,6][lv],rr=(72+(lv>=5?24:0))*A.S.area;orbs=[];for(i=0;i<cnt;i++){var a=A.orbA+i/cnt*6.2832;orbs.push([px+Math.cos(a)*rr,py+Math.sin(a)*rr*.85])}odm=(10+(lv>=3?7:0))*A.S.dmg}A.orbs=orbs;
var fk=Math.pow(.02,dt);
for(i=0;i<A.en.length;i++){e=A.en[i];if(e.dead)continue;var dx=px-e.x,dy=py-e.y,d=Math.hypot(dx,dy)||1,sp=e.sp;
 if(e.k==="boss"){e.cd-=dt;if(e.cd<=0){e.cd=4.5;e.dash=.6;for(var s2=0;s2<5;s2++){var mn=spawnE("bit");mn.x=e.x+(Math.random()-.5)*90;mn.y=e.y+(Math.random()-.5)*90}}if(e.dash>0){e.dash-=dt;sp*=3.2}}
 if(e.k==="run")sp*=1+.25*Math.sin(A.t*4+e.ph);
 e.x+=(dx/d*sp+e.kx)*dt;e.y+=(dy/d*sp+e.ky)*dt;e.kx*=fk;e.ky*=fk;if(e.fl>0)e.fl-=dt;
 var gx=(e.x/cs)|0,gy=(e.y/cs)|0;for(var ox=-1;ox<=1;ox++)for(var oy=-1;oy<=1;oy++){var c=GR[(gx+ox)+","+(gy+oy)];if(!c)continue;for(j=0;j<c.length;j++){o=c[j];if(o===e||o.dead)continue;var ex=e.x-o.x,ey=e.y-o.y,dd=ex*ex+ey*ey,mr=(e.r+o.r)*.9;if(dd<mr*mr&&dd>.01){var dl=Math.sqrt(dd),push=(mr-dl)*.5;e.x+=ex/dl*push;e.y+=ey/dl*push}}}
 if(orbs)for(var q=0;q<orbs.length;q++){var ox2=orbs[q][0]-e.x,oy2=orbs[q][1]-e.y;if(ox2*ox2+oy2*oy2<(e.r+13)*(e.r+13)&&e.oh<=A.t){e.oh=A.t+.35;hitE(e,odm);e.kx-=ox2*3;e.ky-=oy2*3}}
 if(d<e.r+pr2&&A.inv<=0&&A.alive)hurtA(e.dmg)}
A.en=A.en.filter(function(x){return!x.dead})}
function hitE(e,dm){if(e.dead)return;e.hp-=dm;e.fl=.09;if(A.tx.length<50)A.tx.push({x:e.x+(Math.random()-.5)*12,y:e.y-e.r,v:Math.max(1,Math.round(dm)),t:0});if(e.hp<=0)killE(e)}
function burstA(x,y,c,n){if(RM)n=Math.ceil(n/3);for(var i=0;i<n&&A.pt.length<400;i++){var a=Math.random()*6.28,s=40+Math.random()*200;A.pt.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.35+Math.random()*.35,c:c,s:2+Math.random()*3})}}
function killE(e){if(e.dead)return;e.dead=true;A.kills++;var T0=ET[e.k],r=Math.random(),i;burstA(e.x,e.y,T0.c,e.k==="boss"?50:7);
A.gm.push({k:"x",x:e.x,y:e.y,v:T0.xp});
if(e.k==="boss"){A.gm.push({k:"h",x:e.x+24,y:e.y});for(i=0;i<12;i++)A.gm.push({k:"c",x:e.x+(Math.random()-.5)*90,y:e.y+(Math.random()-.5)*90});A.boss=null;A.shake=14;sWin();banner("¡Jefe derrotado!")}
else if(r<.035)A.gm.push({k:"c",x:e.x,y:e.y});else if(r<.043)A.gm.push({k:"h",x:e.x,y:e.y});else if(r<.047)A.gm.push({k:"g",x:e.x,y:e.y});
if(A.t>90&&Math.random()<(S.sec.pomeo?.0006:.003))A.gm.push({k:"churu",x:e.x,y:e.y});
if(A.t>240&&Math.random()<(S.sec.nube?.0005:.0025))A.gm.push({k:"nube",x:e.x,y:e.y});
if(e.k==="split")for(i=0;i<2;i++){var b=spawnE("bit");b.x=e.x+(i?16:-16);b.y=e.y;b.hp=b.hpM*.6}
if(A.gm.length>450)A.gm.splice(0,30);
if(A.kills%3===0)sfx(220+Math.random()*80,.06,"square",.018,90)}
function bulletsA(dt){var i,j,b,e;for(i=A.sh.length-1;i>=0;i--){b=A.sh[i];b.life-=dt;
 if(b.k==="m"){if(!b.tg||b.tg.dead)b.tg=nearest(b.x,b.y,1,520)[0];if(b.tg){var a=Math.atan2(b.tg.y-b.y,b.tg.x-b.x),f=Math.min(1,dt*5);b.vx+=(Math.cos(a)*380-b.vx)*f;b.vy+=(Math.sin(a)*380-b.vy)*f}}
 b.x+=b.vx*dt;b.y+=b.vy*dt;var done=b.life<=0;
 for(j=0;j<A.en.length&&!done;j++){e=A.en[j];if(e.dead)continue;var dx=e.x-b.x,dy=e.y-b.y;if(dx*dx+dy*dy<(e.r+7)*(e.r+7)){
  if(b.k==="l"){if(b.hit.indexOf(e)>=0)continue;b.hit.push(e);hitE(e,b.dmg);e.kx+=b.vx*.08;e.ky+=b.vy*.08;if(b.hit.length>=b.pierce)done=true}else done=true}}
 if(done){if(b.k==="m")explode(b);A.sh.splice(i,1)}}}
function explode(b){A.fx.push({k:"boom",x:b.x,y:b.y,r:b.rad,t:0,d:.3});A.en.forEach(function(e){var dx=e.x-b.x,dy=e.y-b.y;if(dx*dx+dy*dy<(b.rad+e.r)*(b.rad+e.r))hitE(e,b.dmg)});sfx(140,.18,"sawtooth",.035,60)}
function pickA(dt){var pk=A.S.pick,px=pcx(),py=pcy(),i;for(i=A.gm.length-1;i>=0;i--){var q=A.gm[i],dx=px-q.x,dy=py-q.y,d=Math.hypot(dx,dy);
 if(q.fly||d<pk||A.magAll>0){q.fly=true;var sp=Math.max(340,620-d);q.x+=dx/(d||1)*sp*dt;q.y+=dy/(d||1)*sp*dt}
 if(d<24){A.gm.splice(i,1);collectA(q)}}
if(A.magAll>0)A.magAll-=dt}
function collectA(q){switch(q.k){
case"x":A.xp+=q.v;if(Math.random()<.5)sfx(1500+Math.random()*400,.04,"triangle",.018);while(A.xp>=A.xpN){A.xp-=A.xpN;levelUp()}break;
case"c":A.cf+=(A.h.id==="zafira"?1.25:1)*5;A.chips=Math.floor(A.cf);sChip();break;
case"h":A.hp=Math.min(A.hpM,A.hp+(A.h.id==="pomeo"?40:25));sfx(660,.2,"triangle",.05,990);burstA(A.x,A.y-30,"#ff4d6d",10);break;
case"g":A.magAll=1.6;A.gm.forEach(function(x){x.fly=true});sfx(500,.3,"sine",.06,1500);break;
case"churu":secretoA("pomeo");break;case"nube":secretoA("nube");break}}
function levelUp(){A.lv++;A.xpN=Math.floor(6+A.lv*3.4+A.lv*A.lv*.14);A.pend++;A.lvFx=.9;A.hp=Math.min(A.hpM,A.hp+A.hpM*.1);sWin();if(!A.choosing)showOpts()}
function showOpts(){if(!A||A.pend<=0){if(A)A.choosing=false;$("lvup").hidden=true;return}A.choosing=true;JOY=null;$("lvn").textContent=A.lv-A.pend+1;
var pool=[],k,nw=Object.keys(A.w).length;for(k in WEP){if(A.w[k]){if(A.w[k]<5)pool.push({t:"w",k:k})}else if(nw<4)pool.push({t:"w",k:k})}for(k in PAS)if((A.p[k]||0)<5)pool.push({t:"p",k:k});
pool.sort(function(){return Math.random()-.5});pool=pool.slice(0,3);if(!pool.length)pool=[{t:"x"}];
$("opts").innerHTML=pool.map(function(o,i){var nm,lt,ds,a,b,ic;if(o.t==="w"){var W2=WEP[o.k],c2=A.w[o.k]||0;nm=W2.n;lt=c2?"Nivel "+(c2+1):"Nueva arma";ds=W2.d[c2];a=W2.a;b=W2.b;ic=IC2[o.k]}else if(o.t==="p"){var P2=PAS[o.k];nm=P2.n;lt="Nivel "+((A.p[o.k]||0)+1);ds=P2.d;a="#6a7bff";b="#1d1f5c";ic=IC2[o.k]}else{nm="Bolsa de chips";lt="Extra";ds="+25 chips.";a="#ffd36b";b="#7a4a00";ic=IC2.chips}
 return'<button class="opt" data-i="'+i+'"><span class="oi" style="--a:'+a+';--b:'+b+'"><svg viewBox="0 0 24 24">'+ic+'</svg></span><span><b>'+nm+'</b><span class="nw">'+lt+'</span><small>'+ds+'</small></span></button>'}).join("");
$("lvup").hidden=false;
[].forEach.call($("opts").children,function(bt){bt.onclick=function(){var o=pool[+bt.dataset.i];if(o.t==="w"){A.w[o.k]=(A.w[o.k]||0)+1;if(A.w[o.k]===1)A.cdT[o.k]=0}else if(o.t==="p"){A.p[o.k]=(A.p[o.k]||0)+1;if(o.k==="hp"){A.hpM+=25;A.hp+=25}}else{A.cf+=25;A.chips=Math.floor(A.cf)}
 A.S=aStat();A.pend--;sfx(880,.1,"triangle",.05);sfx(1320,.12,"triangle",.04,0,.08);showOpts()}})}
function hurtA(dm){if(A.shield){A.shield=0;A.shT=0;A.inv=1;sfx(600,.3,"triangle",.06,200);burstA(A.x,A.y-30,"#3dff7a",16);return}
A.hp-=dm;A.inv=.45;A.shake=8;sfx(160,.15,"sawtooth",.06,80);try{if(navigator.vibrate)navigator.vibrate(30)}catch(_){}
if(A.hp<=0){A.hp=0;if(A.h.id==="glitchy"&&!A.revived){A.revived=true;A.hp=A.hpM*.5;A.inv=2;banner("¡Glitchy se reinicia!");A.en.forEach(function(e){if(e.k!=="boss"&&Math.hypot(e.x-A.x,e.y-A.y)<280)killE(e)});return}dieA()}}
function dieA(){A.alive=false;A.shake=16;sCrash();burstA(A.x,A.y-30,"#ffffff",30);commitA();if(RJ&&A.fr)friendPush();setTimeout(showOverA,900)}
function winA(){A.won=true;A.alive=false;sWin();burstA(A.x,A.y-30,"#ffd36b",40);commitA();if(RJ&&A.fr)friendPush();setTimeout(showOverA,900)}
function commitA(){var bonus=Math.floor(A.t/10)+Math.floor(A.kills/8)+(A.won?150:0);A.earn=A.chips+bonus;S.chips+=A.earn;S.runs++;S.tutoA=1;
if(A.t>(S.bestAT||0)){S.bestAT=A.t;A.rec=true}misAdd("runs",1);misAdd("chips",A.earn);misAdd("akills",A.kills);misAdd("atime",Math.floor(A.t));misAdd("alv",A.lv);save()}
function showOverA(){if(!A)return;scr="aover";$("lvup").hidden=true;$("pau").hidden=true;
$("overb").innerHTML='<h2>'+(A.won?"¡Salvaste el distrito!":"¡El Glitch te alcanzó!")+'</h2><div class="score">'+fmtT(A.t)+'</div>'+(A.rec?'<span class="rec">¡Nuevo récord!</span>':'<p class="m" style="margin:0">Mejor tiempo: '+fmtT(S.bestAT||0)+'</p>')+
'<div class="stats"><div><b>'+A.lv+'</b><small>nivel</small></div><div><b>'+fmt(A.kills)+'</b><small>derrotados</small></div><div><b>+'+fmt(A.earn)+'</b><small>chips</small></div></div>'+
(A.fr?'<div class="pn" style="text-align:left"><h2>Tabla de la sala</h2><div class="fl" id="ofr"></div></div>':"")+
(misReady()?'<p style="margin:12px 0 0;color:var(--ye)">Tienes misiones listas para cobrar.</p>':"")+
'<div class="btns"><button class="btn" id="oag">'+(A.fr?"Volver a la sala":"Otra vez")+'</button><button class="btn gh" id="oho">Inicio</button></div>';
$("over").hidden=false;$("ahud").hidden=true;$("tut").hidden=true;
$("oag").onclick=function(){$("over").hidden=true;if(A&&A.fr){A=null;openLobby()}else arenaStart()};
$("oho").onclick=function(){$("over").hidden=true;leaveRoom();A=null;goHome()};if(A.fr)renderFriendsList($("ofr"),true)}
function secretoA(id){var d=SECD[id],nuevo=!S.sec[id],hh=heroById(id);S.sec[id]=1;if(nuevo)S.owned[id]=1;save();A.cf+=nuevo?100:25;A.chips=Math.floor(A.cf);burstA(A.x,A.y-30,"#ffd36b",30);sWin();
$("seci").src=d.img;$("sect").textContent="“"+d.t+"”";var e=$("sec");e.classList.add("on");clearTimeout(secretoA.t);secretoA.t=setTimeout(function(){e.classList.remove("on")},3800);
toast(nuevo?"¡Desbloqueaste a "+hh.n+"!":"¡Otra vez el secreto!",nuevo?"Ya puedes elegirlo en Héroes · +100 chips":"+25 chips")}
function apausa(){if(scr!=="arena"||!A||!A.alive||A.paused||A.choosing)return;A.paused=true;JOY=null;$("pau").hidden=false}

/* --- dibujo de la arena --- */
function eyesE(x,y,s,e){var dx=A.x-e.x,dy=(A.y-20)-e.y,d=Math.hypot(dx,dy)||1,px=dx/d*s*.35,py=dy/d*s*.35;g.fillStyle="#fff";circ(x-s*.9,y,s*.62);circ(x+s*.9,y,s*.62);g.fillStyle="#1a1430";circ(x-s*.9+px,y+py,s*.32);circ(x+s*.9+px,y+py,s*.32)}
function drawE(e,x,y){var T0=ET[e.k],r=e.r,fl=e.fl>0,col=fl?"#ffffff":T0.c,wob=1+Math.sin(T*8+e.ph)*.07;
if(e.k==="boss"){drawBoss(e,x,y);return}
g.fillStyle="rgba(0,0,0,.38)";g.beginPath();g.ellipse(x,y+r*.85,r*.95,r*.3,0,0,7);g.fill();
g.strokeStyle="#1a1430";g.lineWidth=2.5;
if(e.k==="bit"||e.k==="split"){g.fillStyle=col;g.beginPath();g.ellipse(x,y,r*wob,r/wob,0,0,7);g.fill();g.stroke();g.fillStyle=fl?"#fff":T0.c2;g.beginPath();g.ellipse(x,y+r*.42,r*.7*wob,r*.36/wob,0,0,7);g.fill();
 if(e.k==="split"){g.strokeStyle=hexA("#1a1430",.5);g.lineWidth=2;g.beginPath();g.moveTo(x-r*.6,y-r*.55);g.lineTo(x+r*.6,y-r*.55);g.stroke()}
 g.fillStyle=col;g.fillRect(x-1.5,y-r*1.45,3,r*.5);g.fillStyle="#fff";circ(x,y-r*1.5,2.5);eyesE(x,y-r*.12,r*.33,e)}
else if(e.k==="run"){var a=Math.atan2((A.y-20)-e.y,A.x-e.x);g.save();g.translate(x,y);g.rotate(a);g.fillStyle=hexA(T0.c,.28);g.beginPath();g.moveTo(-r*2.4,0);g.lineTo(-r*.5,-r*.55);g.lineTo(-r*.5,r*.55);g.closePath();g.fill();
 g.fillStyle=col;g.beginPath();g.moveTo(r*1.3,0);g.lineTo(-r*.8,-r*.95);g.lineTo(-r*.35,0);g.lineTo(-r*.8,r*.95);g.closePath();g.fill();g.stroke();g.fillStyle="#fff";circ(r*.35,-r*.22,r*.22);circ(r*.35,r*.22,r*.22);g.fillStyle="#1a1430";circ(r*.45,-r*.22,r*.11);circ(r*.45,r*.22,r*.11);g.restore()}
else{g.fillStyle=col;rrect(x-r,y-r*1.05,r*2,r*1.9,r*.45);g.fill();g.stroke();g.fillStyle=fl?"#fff":T0.c2;rrect(x-r*.8,y+r*.35,r*1.6,r*.4,r*.2);g.fill();
 g.fillStyle="#fff";circ(x,y-r*.15,r*.42);var dx=A.x-e.x,dy=(A.y-20)-e.y,dd=Math.hypot(dx,dy)||1;g.fillStyle="#1a1430";circ(x+dx/dd*r*.15,y-r*.15+dy/dd*r*.15,r*.2);
 g.strokeStyle="#1a1430";g.lineWidth=3;g.beginPath();g.moveTo(x-r*.55,y-r*.72);g.lineTo(x-r*.1,y-r*.55);g.moveTo(x+r*.55,y-r*.72);g.lineTo(x+r*.1,y-r*.55);g.stroke()}
if(e.hp<e.hpM){var bw=r*1.7;g.fillStyle="rgba(0,0,0,.6)";g.fillRect(x-bw/2,y-r*1.35-6,bw,4);g.fillStyle="#ff4d6d";g.fillRect(x-bw/2,y-r*1.35-6,bw*Math.max(0,e.hp/e.hpM),4)}}
function drawBoss(e,x,y){var r=e.r,fl=e.fl>0,j=Math.random()<.18?(Math.random()-.5)*10:0,i;g.fillStyle="rgba(0,0,0,.42)";g.beginPath();g.ellipse(x,y+r*.85,r,r*.3,0,0,7);g.fill();
if(e.dash>0){g.fillStyle="rgba(255,46,77,.25)";circ(x,y,r*1.6)}
g.globalAlpha=.5;g.fillStyle="#2cf5ff";rrect(x-r+j-5,y-r,r*2,r*1.8,r*.35);g.fill();g.fillStyle="#ff2bd6";rrect(x-r-j+5,y-r,r*2,r*1.8,r*.35);g.fill();g.globalAlpha=1;
g.fillStyle=fl?"#fff":"#2a0a14";rrect(x-r,y-r,r*2,r*1.8,r*.35);g.fill();g.strokeStyle="#ff2e4d";g.lineWidth=4;g.stroke();
g.fillStyle="#ff2e4d";g.beginPath();for(i=0;i<5;i++){var sx=x-r*.8+i*r*.32;g.moveTo(sx,y-r+2);g.lineTo(sx+r*.16,y-r-r*.42);g.lineTo(sx+r*.32,y-r+2)}g.fill();
g.fillStyle="#ffd36b";g.beginPath();g.moveTo(x-r*.72,y-r*.4);g.lineTo(x-r*.12,y-r*.18);g.lineTo(x-r*.6,y);g.closePath();g.moveTo(x+r*.72,y-r*.4);g.lineTo(x+r*.12,y-r*.18);g.lineTo(x+r*.6,y);g.closePath();g.fill();
var my=y+r*.28;g.fillStyle="#fff";g.beginPath();g.moveTo(x-r*.6,my);for(i=0;i<=6;i++)g.lineTo(x-r*.6+i*r*.2,my+(i%2?r*.22:0));g.lineTo(x+r*.6,my+r*.32);g.lineTo(x-r*.6,my+r*.32);g.closePath();g.fill()}
function drawGem(q,x,y){var b=Math.sin(T*5+x*.05)*2;
if(q.k==="x"){var big=q.v>=5,s=big?7:5,c=big?"#3dff7a":"#2cf5ff";g.fillStyle=hexA(c,.28);dia(x,y+b,s*1.9,s*2.5);g.fillStyle=c;dia(x,y+b,s,s*1.45);g.fillStyle="#fff";dia(x,y+b-s*.3,s*.35,s*.45)}
else if(q.k==="c"){g.fillStyle="rgba(255,211,107,.3)";circ(x,y+b,13);g.fillStyle="#ffd36b";circ(x,y+b,8);g.fillStyle="#fff6d0";circ(x-2.5,y+b-2.5,2.8)}
else if(q.k==="h"){g.fillStyle="rgba(255,77,109,.3)";circ(x,y+b,15);g.fillStyle="#ff4d6d";g.beginPath();g.moveTo(x,y+b+8);g.bezierCurveTo(x-13,y+b-2,x-7,y+b-12,x,y+b-5);g.bezierCurveTo(x+7,y+b-12,x+13,y+b-2,x,y+b+8);g.fill()}
else if(q.k==="g"){g.fillStyle="rgba(255,79,216,.3)";circ(x,y+b,16);g.fillStyle="#ff4fd8";circ(x,y+b,10);g.strokeStyle="#141a4a";g.lineWidth=2.5;g.beginPath();g.arc(x,y+b,5,Math.PI,0,true);g.stroke()}
else if(q.k==="churu"){g.fillStyle="rgba(255,211,107,.35)";circ(x,y+b,18);g.save();g.translate(x,y+b);g.rotate(-.55);g.fillStyle="#ff9a3d";g.strokeStyle="#1a1430";g.lineWidth=2;g.beginPath();g.rect(-5,-15,10,30);g.fill();g.stroke();g.fillStyle="#fff";g.fillRect(-5,-4,10,4);g.restore()}
else if(q.k==="nube")nubeDraw(x,y+b-6,10)}
function drawHeroAt(imgs,x,y,gr,face,mv,alpha){var sh=80*gr,sw=sh/1.2,fr=mv?[1,2,3,4][Math.floor(T*10)%4]:0,im=imgs[fr],bob=mv?0:Math.sin(T*3)*2;
g.fillStyle="rgba(0,0,0,.4)";g.beginPath();g.ellipse(x,y,sw*.3,sw*.09,0,0,7);g.fill();
if(!im||!im.complete||!im.naturalWidth)return;g.save();g.globalAlpha=alpha;g.translate(x,y);g.scale(face,1);g.drawImage(im,-sw/2,-sh+bob+sh*.06,sw,sh);g.restore()}
function aDraw(dt){var P=PAL[PI],cx=A.x-W/2,cy=(A.y-30)-Hh*.52,i,x,y,q;g.save();
if(A.shake>0){A.shake=Math.max(0,A.shake-dt*30);g.translate((Math.random()-.5)*A.shake,(Math.random()-.5)*A.shake)}
g.fillStyle="#04050f";g.fillRect(-20,-20,W+40,Hh+40);
var fg=g.createRadialGradient(W/2,Hh*.5,30,W/2,Hh*.5,Math.max(W,Hh)*.8);fg.addColorStop(0,hexA(P.k2,.95));fg.addColorStop(1,"rgba(4,5,15,1)");g.fillStyle=fg;g.fillRect(-cx,-cy,AW,AW);
var gs=80,x0=Math.floor(cx/gs)*gs,y0=Math.floor(cy/gs)*gs;
for(x=x0;x<cx+W;x+=gs)for(y=y0;y<cy+Hh;y+=gs){if(x<0||y<0||x>=AW||y>=AW)continue;var hh=((x*73856093)^(y*19349663))>>>0;if(hh%13===0){g.fillStyle=hexA(P.gr,.05+.05*Math.sin(T*2+hh%7));g.fillRect(x-cx+3,y-cy+3,gs-6,gs-6)}}
g.strokeStyle=hexA(P.gr,.16);g.lineWidth=1;g.beginPath();for(x=x0;x<=cx+W+gs;x+=gs){if(x<0||x>AW)continue;g.moveTo(x-cx,Math.max(0,-cy));g.lineTo(x-cx,Math.min(Hh,AW-cy))}for(y=y0;y<=cy+Hh+gs;y+=gs){if(y<0||y>AW)continue;g.moveTo(Math.max(0,-cx),y-cy);g.lineTo(Math.min(W,AW-cx),y-cy)}g.stroke();
g.strokeStyle="rgba(255,43,214,.3)";g.lineWidth=14;g.strokeRect(-cx,-cy,AW,AW);g.strokeStyle="#ff2bd6";g.lineWidth=3;g.strokeRect(-cx,-cy,AW,AW);
for(i=0;i<A.gm.length;i++){q=A.gm[i];x=q.x-cx;y=q.y-cy;if(x<-30||x>W+30||y<-30||y>Hh+30)continue;drawGem(q,x,y)}
var ents=[];for(i=0;i<A.en.length;i++){var e=A.en[i];x=e.x-cx;y=e.y-cy;if(x<-90||x>W+90||y<-90||y>Hh+90)continue;ents.push([e.y+e.r*.85,0,e])}
ents.push([A.y,1,null]);for(var k in FRG){var o=FRG[k];if(o.al)ents.push([o.y,2,o])}
ents.sort(function(a,b){return a[0]-b[0]});
for(i=0;i<ents.length;i++){var it=ents[i];if(it[1]===0)drawE(it[2],it[2].x-cx,it[2].y-cy);
 else if(it[1]===2){var go=it[2];drawHeroAt(ghostSpr(go.h),go.x-cx,go.y-cy,1+Math.min(.5,(go.lv-1)*.025),go.f,go.mv,.6);g.font="700 13px Rajdhani,sans-serif";g.textAlign="center";g.fillStyle="rgba(0,0,0,.6)";var tw=g.measureText(go.n).width+12;g.fillRect(go.x-cx-tw/2,go.y-cy-96,tw,18);g.fillStyle="#ffd36b";g.fillText(go.n+" · Nv "+go.lv,go.x-cx,go.y-cy-83)}
 else{var px=A.x-cx,py=A.y-cy;if(A.lvFx>0){g.strokeStyle=hexA("#ffd36b",A.lvFx);g.lineWidth=4;g.beginPath();g.arc(px,py-34*A.grow,40*A.grow+(1-A.lvFx)*50,0,7);g.stroke()}
  if(!(A.inv>0&&A.alive&&Math.floor(T*16)%2===0))drawHeroAt(SPRF,px,py,A.grow,A.face,A.mv&&A.alive,1);
  if(A.shield){g.strokeStyle="rgba(61,255,122,.85)";g.lineWidth=3;g.fillStyle="rgba(61,255,122,.12)";g.beginPath();g.arc(px,py-36*A.grow,44*A.grow,0,7);g.fill();g.stroke()}
  var bw=50*A.grow;g.fillStyle="rgba(0,0,0,.65)";g.fillRect(px-bw/2,py+8,bw,6);g.fillStyle=A.hp/A.hpM>.35?"#3dff7a":"#ff4d6d";g.fillRect(px-bw/2,py+8,bw*A.hp/A.hpM,6)}}
if(A.orbs)for(i=0;i<A.orbs.length;i++){x=A.orbs[i][0]-cx;y=A.orbs[i][1]-cy;g.fillStyle="rgba(255,79,216,.3)";circ(x,y,14);g.fillStyle="#ff4fd8";dia(x,y,7,10);g.fillStyle="#ffe0fa";dia(x,y,3,4)}
g.lineCap="round";
for(i=0;i<A.sh.length;i++){var b=A.sh[i];x=b.x-cx;y=b.y-cy;if(b.k==="l"){g.strokeStyle="rgba(44,245,255,.35)";g.lineWidth=9;g.beginPath();g.moveTo(x-b.vx*.035,y-b.vy*.035);g.lineTo(x,y);g.stroke();g.strokeStyle="#e8ffff";g.lineWidth=3.5;g.stroke()}
 else{g.strokeStyle="rgba(61,255,122,.35)";g.lineWidth=6;g.beginPath();g.moveTo(x-b.vx*.06,y-b.vy*.06);g.lineTo(x,y);g.stroke();g.fillStyle="#3dff7a";circ(x,y,5.5);g.fillStyle="#fff";circ(x,y,2)}}
for(i=A.fx.length-1;i>=0;i--){var f=A.fx[i];f.t+=dt;if(f.t>=f.d){A.fx.splice(i,1);continue}var p=f.t/f.d;
 if(f.k==="ring"){g.strokeStyle=hexA(f.c,1-p);g.lineWidth=8*(1-p)+2;g.beginPath();g.arc(f.x-cx,f.y-cy,f.r*(.2+.8*p),0,7);g.stroke()}
 else if(f.k==="boom"){g.fillStyle=hexA("#ffb03d",.45*(1-p));circ(f.x-cx,f.y-cy,f.r*(.4+.6*p));g.strokeStyle=hexA("#fff3c4",1-p);g.lineWidth=3;g.beginPath();g.arc(f.x-cx,f.y-cy,f.r*(.4+.6*p),0,7);g.stroke()}
 else if(f.k==="bolt"){g.beginPath();for(var s=0;s<f.pts.length;s++){var a1=f.pts[s];if(s===0){g.moveTo(a1[0]-cx,a1[1]-cy);continue}var a0=f.pts[s-1];g.lineTo((a0[0]+a1[0])/2-cx+(Math.random()-.5)*24,(a0[1]+a1[1])/2-cy+(Math.random()-.5)*24);g.lineTo(a1[0]-cx,a1[1]-cy)}g.strokeStyle=hexA("#7cc4ff",.5*(1-p));g.lineWidth=9;g.stroke();g.strokeStyle=hexA("#ffffff",1-p);g.lineWidth=3;g.stroke()}}
for(i=A.pt.length-1;i>=0;i--){var pt=A.pt[i];pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.vx*=.92;pt.vy*=.92;pt.l-=dt;if(pt.l<=0){A.pt.splice(i,1);continue}g.globalAlpha=Math.min(1,pt.l*2.5);g.fillStyle=pt.c;g.fillRect(pt.x-cx,pt.y-cy,pt.s,pt.s)}g.globalAlpha=1;
g.font="800 15px Rajdhani,sans-serif";g.textAlign="center";for(i=A.tx.length-1;i>=0;i--){var tx=A.tx[i];tx.t+=dt;tx.y-=40*dt;if(tx.t>.6){A.tx.splice(i,1);continue}g.globalAlpha=1-tx.t/.6;g.fillStyle="#1a1430";g.fillText(tx.v,tx.x-cx+1,tx.y-cy+1);g.fillStyle="#fff";g.fillText(tx.v,tx.x-cx,tx.y-cy)}g.globalAlpha=1;
g.restore();
if(JOY&&scr==="arena"){var jx=JOY.x-JOY.ox,jy=JOY.y-JOY.oy,jd=Math.hypot(jx,jy),jm=Math.min(1,60/(jd||1));g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=2;g.fillStyle="rgba(255,255,255,.08)";g.beginPath();g.arc(JOY.ox,JOY.oy,60,0,7);g.fill();g.stroke();g.fillStyle="rgba(44,245,255,.55)";circ(JOY.ox+jx*(jd>60?jm:1),JOY.oy+jy*(jd>60?jm:1),26)}
if(A.hp/A.hpM<.3&&A.alive){g.fillStyle="rgba(255,46,77,"+(.1+.08*Math.sin(T*8))+")";g.fillRect(0,0,W,Hh)}}
function aHud(){$("axp").style.width=Math.min(100,A.xp/A.xpN*100)+"%";hset("alv","Nivel "+A.lv);hset("atm",fmtT(A.t)+" / 8:00");hset("akl",'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#ff4d6d" stroke-width="2.4"><circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg> '+fmt(A.kills));hset("ach",CHIP+" "+fmt(A.chips));
var b=A.boss;$("aboss").hidden=!b;if(b)$("abh").style.width=Math.max(0,b.hp/b.hpM*100)+"%";
if(A.tut>0){$("tut").hidden=false;hset("tutt","Arrastra el dedo para moverte. Tu héroe ataca solo. Junta los cristales para subir de nivel.")}else $("tut").hidden=true;
if(A.fr&&T-lastFL>.6){lastFL=T;renderFriendsList($("afr"),false)}}
addEventListener("keydown",function(e){KEYS[e.key.toLowerCase()]=1;if(scr!=="arena")return;if(e.key==="Escape"||e.key==="p"||e.key==="P")apausa();if(e.key.indexOf("Arrow")===0||e.key===" ")e.preventDefault()});
addEventListener("keyup",function(e){KEYS[e.key.toLowerCase()]=0});addEventListener("blur",function(){KEYS={}});
cv.addEventListener("pointerdown",function(e){if(scr!=="arena")return;JOY={ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener("pointermove",function(e){if(JOY&&e.pointerId===JOY.id){JOY.x=e.clientX;JOY.y=e.clientY}});
["pointerup","pointercancel"].forEach(function(t){cv.addEventListener(t,function(e){if(JOY&&e.pointerId===JOY.id)JOY=null})});
$("apz").onclick=apausa;$("playA").onclick=function(){arenaStart()};

/* ================= CON AMIGOS (sala en tiempo real) ================= */
var ROOM=null,RJ=null,RCODE="",HOST=false,FRG={},rUnsub=null,STARTED=false;
if(window.claude&&claude.use){try{claude.use("room").then(function(r){if(r){ROOM=r;$("bfr").hidden=false}}).catch(function(){})}catch(e){}}
function peersL(){try{return RJ?RJ.peers().filter(function(p){return p.kind==="viewer"}):[]}catch(e){return[]}}
function openLobby(){if(!ROOM)return;scr="menu";$("app").hidden=false;$("ahud").hidden=true;$("over").hidden=true;if(RJ){STARTED=false;FRG={};try{RJ.presence({st:"lobby",go:null,seed:null,al:null,x:null,y:null,h:S.sel})}catch(e){}}$("lob").hidden=false;renderLobby()}
function renderLobby(){var b=$("lobb");
if(!RJ){b.innerHTML='<h2>Jugar con amigos</h2><p class="m">Todos juegan la Arena al mismo tiempo, con las mismas oleadas y jefes. Se ven moverse por la arena y gana quien dure más. Tus amigos tienen que abrir esta misma página en claude.ai.</p><label for="lnm" class="lbl">Tu nombre en la sala</label><input id="lnm" class="inp" maxlength="14" autocomplete="off"><div class="btns"><button class="btn mg" id="lcr">Crear sala</button></div><label for="lcd" class="lbl">¿Ya tienes un código?</label><div class="jrow"><input id="lcd" class="inp" maxlength="6" placeholder="Código" autocomplete="off" autocapitalize="characters"><button class="btn" id="lun">Unirme</button></div><p id="lmsg" class="m" style="margin:10px 0 0"></p><button class="btn gh" id="lx" style="width:100%;margin-top:12px">Cerrar</button>';
 $("lnm").value=S.nick||hero().n;$("lcr").onclick=function(){var c="",AB="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";for(var i=0;i<4;i++)c+=AB[ri(AB.length)];joinRoom(c,true)};$("lun").onclick=function(){joinRoom($("lcd").value,false)};$("lx").onclick=function(){$("lob").hidden=true};return}
b.innerHTML='<h2>Sala <span class="code" id="lcode"></span></h2><p class="m">Comparte este código con tus amigos.</p><div class="fl" id="lpl" style="text-align:left;margin-top:12px"></div><div class="btns">'+(HOST?'<button class="btn mg" id="lgo">Empezar partida</button>':'<p class="m" style="margin:0">Esperando a que el anfitrión empiece…</p>')+'<button class="btn gh" id="lsal">Salir de la sala</button><button class="btn gh" id="lx2">Cerrar</button></div>';
$("lcode").textContent=RCODE;var pl=$("lpl");peersL().forEach(function(p){var pr=p.presence||{},d=document.createElement("div");d.textContent=(p.isMe?"Tú":String(pr.n||"Amigo").slice(0,14))+" · "+heroById(String(pr.h||"nova")).n+(pr.host?" · anfitrión":"");if(p.isMe)d.style.borderLeftColor="var(--ye)";pl.appendChild(d)});
if($("lgo"))$("lgo").onclick=hostStart;$("lsal").onclick=function(){leaveRoom();renderLobby()};$("lx2").onclick=function(){$("lob").hidden=true}}
function joinRoom(code,host){code=String(code||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);if(!code||!ROOM)return;var nm=String($("lnm")?$("lnm").value:S.nick||"").replace(/[<>]/g,"").trim().slice(0,14)||hero().n;S.nick=nm;save();
ROOM.join("neonia-"+code).then(function(r){RJ=r;RCODE=code;HOST=!!host;STARTED=false;FRG={};r.presence({n:nm,h:S.sel,st:"lobby",host:HOST?1:0,go:null,seed:null});rUnsub=r.onPeers(onPeersCh);renderLobby()}).catch(function(){var m=$("lmsg");if(m)m.textContent="No se pudo entrar a la sala. Revisa el código."})}
function leaveRoom(){if(RJ){try{if(rUnsub)rUnsub();RJ.leave()}catch(e){}}RJ=null;rUnsub=null;HOST=false;STARTED=false;FRG={}}
function onPeersCh(){if(!RJ)return;if(!$("lob").hidden&&scr==="menu")renderLobby();
if(!STARTED&&scr==="menu"){var now=Date.now();peersL().forEach(function(p){var pr=p.presence||{};if(!STARTED&&pr.host&&typeof pr.go==="number"&&pr.go>now-1500&&typeof pr.seed==="number"){STARTED=true;countdownStart(pr.seed,pr.go)}})}}
function hostStart(){if(!RJ||!HOST)return;var seed=(Math.random()*1e9)|0,go=Date.now()+3500;STARTED=true;RJ.presence({go:go,seed:seed,st:"go"});countdownStart(seed,go)}
function countdownStart(seed,go){$("lob").hidden=true;var el=$("cdown");(function tick(){var s=Math.ceil((go-Date.now())/1000);if(s>0&&s<10){el.textContent=s;el.hidden=false;setTimeout(tick,100)}else{el.hidden=true;el.textContent="";arenaStart(seed,true)}})()}
function friendPush(){if(!RJ||!A)return;try{RJ.presence({st:"play",x:Math.round(A.x),y:Math.round(A.y),f:A.face,lv:A.lv,k:A.kills,t:Math.floor(A.t),al:A.alive?1:0,mv:A.mv?1:0,h:S.sel,n:S.nick||hero().n})}catch(e){}}
function ghostUpd(dt){if(!RJ||!A||!A.fr)return;var now=T;peersL().forEach(function(p){if(p.isMe)return;var pr=p.presence||{};if(pr.st!=="play"||typeof pr.x!=="number"||typeof pr.y!=="number")return;var k=String(p.peer||pr.n||"x"),o=FRG[k];if(!o)o=FRG[k]={x:pr.x,y:pr.y};
 o.tx=cl(pr.x,0,AW);o.ty=cl(pr.y,0,AW);o.h=typeof pr.h==="string"?pr.h:"nova";o.n=String(pr.n||"Amigo").slice(0,14);o.lv=cl(+pr.lv||1,1,99);o.al=!!pr.al;o.f=pr.f<0?-1:1;o.mv=!!pr.mv;o.seen=now});
for(var k in FRG){var o=FRG[k];if(now-o.seen>5){delete FRG[k];continue}var f=Math.min(1,dt*10);o.x+=(o.tx-o.x)*f;o.y+=(o.ty-o.y)*f}}
function renderFriendsList(el,full){if(!el)return;var L=peersL().map(function(p){var pr=p.presence||{};return{me:p.isMe,n:String(pr.n||"Amigo").slice(0,14),lv:+pr.lv||1,k:+pr.k||0,t:+pr.t||0,al:!!pr.al,st:pr.st}}).filter(function(x){return x.st==="play"}).sort(function(a,b){return(b.t-a.t)||(b.k-a.k)});
el.textContent="";L.slice(0,full?12:4).forEach(function(x,i){var d=document.createElement("div");d.textContent=(i+1)+". "+(x.me?"Tú":x.n)+" · Nv "+x.lv+" · "+fmtT(x.t)+(x.al?"":" · fuera");if(x.me)d.style.borderLeftColor="var(--ye)";if(!x.al)d.style.opacity=".65";el.appendChild(d)})}
$("bfr").onclick=openLobby;
