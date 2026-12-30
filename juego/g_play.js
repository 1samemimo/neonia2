/* NEONIA · la partida: héroe, armas, enemigos, oleadas, eventos, élites, jefe y efectos */
(function(N){"use strict";
var R=null,TAU=Math.PI*2,VIN=null;
function rnd(a,b){return a+Math.random()*(b-a)}function pick(a){return a[Math.floor(Math.random()*a.length)]}
function dist2(a,b){var dx=a.x-b.x,dy=a.y-b.y;return dx*dx+dy*dy}
/* curva de experiencia (cuadrática, estilo Brotato): cada nivel cuesta más y las dificultades altas piden más experiencia porque sueltan más bugs */
function xpNeed(lv){var k=(R&&R.rk&&R.rk.xpK)||1;return Math.floor((10+lv*8+lv*lv*1.2)*k)}
/* ---------- arranque ---------- */
N.startRun=function(o){var h=N.hero(o.hero),up=N.S.up,S0=N.STAGES[o.stage],rk=N.DIFF[o.risk]||N.DIFF[0];
 var P={id:h.id,h:h,x:0,y:0,face:1,mx:1,my:0,hp:0,max:100+20*0+10*(up.hp||0),inv:0,lv:1,xp:0,xpN:xpNeed(1),w:[],pas:{},rev:(up.revive||0)+(h.id==="glitchy"?1:0)+(h.id==="xolo"?1:0),shield:h.id==="kumo"?1:0,shT:0,spc:0,spcCD:h.cd||20,hits:0,runT:0,beatT:6,nitro:0,fly:h.id==="papitas"?1:0,an:"idle",anT:0,slow:0,grab:0,pull:null,decoy:null,turret:null,ring:0};
 P.hp=P.max;
 R={si:o.stage,S:S0,risk:o.risk,rk:rk,pl:o.players||1,t:0,P:P,E:[],B:[],EB:[],Z:[],G:[],FX:[],TX:[],kills:0,elites:0,chips:0,cam:{x:-N.LW/2,y:-N.LH/2},shake:0,stop:0,acc:0,boss:null,won:false,over:false,paused:false,choosing:false,ev:null,evDone:0,
  evAt:[rnd(85,115),rnd(205,240),rnd(355,390),rnd(495,525)],evN:0,form:{},eliteAt:[180,420].concat([300,540,250].slice(0,rk.el)),camp:{x:0,y:0,t:0,hunt:0,cd:0},found:0,dmgEarly:0,bossHit:0,rer:(up.reroll||0)+1,spawnSeq:0,cd:0,pk:{},time0:performance.now()};
 N.R=R;P.xpN=xpNeed(1);if(N.ANIM)N.ANIM.reset();N.AI.init(R);if(o.coop){R.coop=1;R.pl=Math.max(1,Math.min(4,o.players||1))}if(S0.noElite)R.eliteAt=[];if(h.id==="xolo"){P.max=Math.round(P.max*1.2);P.hp=P.max}R.map=N.MAP.build(o.stage);if(R.map){P.x=R.map.start.x;P.y=R.map.start.y;if(R.coop&&N.NET.rj){var ids=N.NET.list().map(function(q){return q.id}).sort(),ix=Math.max(0,ids.indexOf(N.NET.me));P.x+=(ix-(ids.length-1)/2)*30;var mv={x:P.x,y:P.y};N.MAP.unstick&&N.MAP.unstick(mv,0);P.x=mv.x;P.y=mv.y}R.cam={x:P.x-N.LW/2,y:P.y-14-N.LH/2};R.trainT=40+Math.random()*15;R.amb=[]}N.SEC.run(R);addWeapon(h.w);if(h.id==="turbo")R.P.w[0].lv=2;N.S.st.runs++;N.X.S();N.S.st.hr[h.id]=(N.S.st.hr[h.id]||0)+1;R.pk={};if(rk.adapt)N.X.adaptInit(R);R.pacts=N.X.pactList(o.pacts);if(N.SHOP)N.SHOP.start(R,o);if(N.LIFE)N.LIFE.init(R);R.pacts.forEach(function(id){R.pk[id]=1});if(R.pk.cristal){P.max=Math.max(30,Math.round(P.max*.5));P.hp=P.max}if(R.pk.elite)R.eliteAt=R.eliteAt.concat(R.eliteAt.map(function(t){return t+45}));if(o.daily)R.daily=o.daily;N.save();
 SFX.music(S0.song||S0.id);if(rk.id==="antisaul")setTimeout(function(){if(N.R===R)N.banner("Modo Anti Saúl","Aquí nadie gana parado")},2600);return R};
/* bugs que vuelan (ignoran paredes y cruzan el vacío) */
var FLY={zumbi:1,fantasmin:1,paloma:1,globo:1,cursor:1,spam:1,popup:1,disco:1,mmod:1,mosco:1,ajolotito:1,chispa:1,glifo:1,foco:1};
function isFly(e){return FLY[e.t]||e.stampede}
function addWeapon(id){R.P.w.push({id:id,lv:1,t:.4,a:0,t0:R.t});N.CODEX&&N.CODEX.see("arma",id)}
function wlv(w,base,per){return base*(1+per*(w.lv-1))}
/* ---------- dificultad progresiva: el multiplicador muerde poco a poco (min 0 = 45 %, min 5 = 100 %) ---------- */
function dk(key){var v=R.rk[key],k=Math.min(1,.45+R.t/60*.11);return 1+(v-1)*k}
/* ---------- multiplicadores ---------- */
function mul(){var P=R.P,up=N.S.up,p=P.pas,o={dmg:(1+.1*(p.dmg||0))*(1+.05*(up.dmg||0))*(P.id==="zafira"?1+Math.min(.4,Math.floor(R.chips/50)*.02):1)*(1+.06*(p.poema||0)),cd:(1-.07*(p.cd||0))*(P.id==="volt"?.85:1)*(P.id==="bombo"?.9:1),area:1+.12*(p.area||0),
 spd:70*(1+.08*(p.spd||0))*(1+.03*(up.spd||0))*(P.id==="brinco"?1.2:1)*(P.nitro>0?2:1)*(1+.06*(p.poema||0)),mag:36*(R.magB&&R.t<180?2:1)*(1+.3*(p.mag||0))*(1+.1*(up.mag||0))*(P.id==="pixa"?1.6:1)*(P.id==="pomeo"?1.4:1),ps:P.id==="nova"?1.1:1};var bf=R.bf;if(bf){o.dmg*=bf.dmg||1;o.cd*=bf.cd||1;o.spd*=bf.spd||1;o.mag*=bf.mag||1;o.area*=bf.area||1}if(N.pasMul)N.pasMul(P,o);return o}
/* ---------- buscar enemigos ---------- */
function nearest(x,y,max,skip){var b=null,bd=max*max;for(var i=0;i<R.E.length;i++){var e=R.E[i];if(e.dead||e.under||e.ally>0||(skip&&skip.indexOf(e)>=0))continue;var dx=e.x-x,dy=e.y-y,d=dx*dx+dy*dy;if(d<bd){bd=d;b=e}}return b}
function aimDir(){var P=R.P,e=nearest(P.x,P.y,220);if(e){var dx=e.x-P.x,dy=e.y-P.y,l=Math.hypot(dx,dy)||1;return[dx/l,dy/l,e]}return[P.mx,P.my,null]}
/* ---------- daño a enemigos ---------- */
function hitE(e,d,kx,ky,col){if(e.dead||e.under||e.trans>0||e.hide>0||e.ally>0)return;if(e.reflU>R.t){if(!(e.rfc>R.t)){e.rfc=R.t+.12;var ra=Math.atan2(R.P.y-12-(e.y-e.h*.45),R.P.x-e.x);N.BOSS.bul(e.x,e.y-e.h*.45,ra+(Math.random()-.5)*.3,150,{c:"#2cf5ff",r:3,dmg:6});SFX.play("ekisde",{gap:.1})}return}var M=mul(),crit=Math.random()<(R.P.id==="pomeo"?.18:.08)+(R.lot&&R.lot.crit||0)+(R.tk&&R.tk.crit||0),v=d*M.dmg*(crit?2:1)*(N.DEV?N.DEV.dmg||1:1);if(e.tired>0)v*=1.6;if(N.GOLPE&&(e.boss||e.mini))v=N.GOLPE.pega(e,v);if(e.shd>0&&N.foeShield)v=N.foeShield(e,v);if(R.P.id==="grafi"&&e.painted>0)v*=1.2;if(e.sh>0)v*=.5;if(e.mod==="blindado")v*=.6;if(e.beh==="tank")v*=.7;if(e.mod==="espejo"&&Math.random()<.33){spark(e.x,e.y-6,"#e8eeff",3);return}
 if(N.fusHit)N.fusHit(e,v);e.hp-=v;if(R.shared&&e.nid&&N.SH)N.SH.dmg(e,v);e.fl=.1;var cwk=R.cw||"otro";(R.dmgW||(R.dmgW={}))[cwk]=(R.dmgW[cwk]||0)+Math.min(v,e.max);e.kx+=(kx||0);e.ky+=(ky||0);if(R.boss===e)R.bossHit+=v;if(e.boss||e.mini){kx=(kx||0)*.15;ky=(ky||0)*.15}
 if(N.S.opts.dmg){var tx0=e._tx,iv=Math.max(1,Math.round(v));if(!crit&&tx0&&tx0.t>.22&&R.TX.indexOf(tx0)>=0){tx0.v+=iv;tx0.t=Math.max(tx0.t,.5)}else if(crit||R.TX.length<40){var nt={x:e.x+rnd(-4,4),y:e.y-e.h*.6,v:iv,t:crit?.8:.65,c:crit?"#ffd23c":"#e8e2ff"};R.TX.push(nt);if(!crit)e._tx=nt}}
 if(crit){var big=e.elite||e.mini||e.boss||e.max>=60;if(big&&!(R.hsT>R.t)){R.stop=2;R.hsT=R.t+.45}SFX.play("critico",{gap:.06});if(!(R.shT2>R.t)){shake(big?1.6:.7);R.shT2=R.t+.22}}else SFX.play("golpe",{gap:.045,var:.12});
 spark(e.x,e.y-e.h*.4,col||"#ffffff",crit?8:4);var IM=R.IMP||(R.IMP=[]);if(IM.length<36)IM.push({x:e.x+rnd(-2,2),y:e.y-e.h*.45+rnd(-2,2),t:crit?.1:.06,cr:crit,c:col||"#ffffff"});var Pv=R.P;if(Pv.id==="volt"&&!R.inChain){Pv.hits++;if(Pv.hits%12===0){R.inChain=1;chain(e.x,e.y,9*M.dmg,3,null);R.inChain=0}}if(e.hp<=0)kill(e)}
function kill(e){if(e.dead)return;e.dead=1;if(R.shared&&N.SH)N.SH.onKill(e);if(e.elite&&!(R.hsT>R.t)){R.stop=3;R.hsT=R.t+.5;shake(2.5)}if(N.ANIM)N.ANIM.die(e);if((e.boss||e.mini)&&N.FX2)N.FX2.shatter(e);N.SEC.kill(e);if(R.ad)R.ad.kw++;if(R.cnt){if(e.mini)R.cnt.mini++;if(e.t==="pinatin")R.cnt.pin++}var kw=R.cw||"otro";(R.killW||(R.killW={}))[kw]=(R.killW[kw]||0)+1;N.CODEX&&N.CODEX.see("bug",e.mini||e.boss?e.bid:e.t);R.kills++;N.S.st.kills++;if(N.S.st.kills>=1)N.unlock("primer");if(N.S.st.kills>=1000)N.unlock("kill1k");if(N.S.st.kills>=10000)N.unlock("kill10k");
 SFX.play("muerte",{gap:.05});burst(e.x,e.y-e.h*.4,e.col||"#ff4fd8",10);
 var xp=e.xp*(e.ver>1?1.5:1);if(e.elite){R.elites++;R.eChest=(R.eChest||0)+1;if(R.eChest<=3)drop("chest",e.x,e.y);else{for(var ec=0;ec<6;ec++)drop("chip",e.x+rnd(-12,12),e.y+rnd(-10,10),1)}xp=40}else if(e.trg){xp=Math.max(xp,15);for(var tc=0;tc<4;tc++)drop("chip",e.x+rnd(-10,10),e.y+rnd(-8,8),1)}
 if(e.mini){N.BOSS.miniDown(e);return}
 if(e.boss){bossDown(e);return}
 if(xp>0)drop("gem",e.x,e.y,xp);var r=Math.random();if(r<.012){if(!R.pk.sed)drop("heart",e.x+6,e.y)}else if(r<.032)drop("chip",e.x-6,e.y,1);else if(r<.039)drop("magnet",e.x,e.y+4);else if(r<.0415)drop("bomb",e.x,e.y+4);
 if(e.mod==="dorado"||e.gold)for(var i=0;i<5;i++)drop("chip",e.x+rnd(-10,10),e.y+rnd(-10,10),1);
 if(e.t==="pinatin"){N.S.st.pinatas++;if(N.S.st.pinatas>=20)N.unlock("pinatas");for(var j=0;j<8;j++)drop("chip",e.x+rnd(-14,14),e.y+rnd(-14,14),2);if(!R.pk.sed)drop("heart",e.x,e.y)}
 if(e.beh==="split"&&!e.small){spawn("mini",e.x-6,e.y);spawn("mini",e.x+6,e.y)}
 if(e.mod==="gemelo"){var a=spawn(e.t,e.x-6,e.y),b=spawn(e.t,e.x+6,e.y);[a,b].forEach(function(q){if(q){q.hp=q.max=e.max*.35;q.small=1;q.sc=.75}})}
 if(e.mod==="explosivo")tele({k:"circle",x:e.x,y:e.y,r:30,d:.55,fn:function(z){boom(z.x,z.y,30,14,true)}});
 /* globos y focos: menos balas, y casi ninguna si la pantalla ya está llena de ellas */if(e.beh==="balloon"){var nb=R.EB.length>90?0:R.EB.length>45?3:e.t==="foco"?5:6;if(nb)radial(e.x,e.y,nb,62,5,"#ff4fd8",Math.random()*6)}}
/* ---------- daño al héroe ---------- */
function hurt(d,src){var P=R.P;if(R.shared&&src&&src._tgG&&Math.abs(src.x-P.x)+Math.abs(src.y-P.y)>(src.r||10)+44)return;if(P.inv>0||R.won||R.over||(N.DEV&&N.DEV.god)||(N.ANIM&&N.ANIM.safe()))return;if((P.id==="brinco"&&Math.random()<.15)||(R.tk&&R.tk.dodge&&Math.random()<R.tk.dodge)){P.inv=.4;R.TX.push({x:P.x,y:P.y-30,v:"ESQUIVE!",t:.8,c:"#3dff7a"});return}if(P.nitro>0&&src&&src.t){return}if(P.shield){P.shield=0;P.shT=20;P.inv=.6;SFX.play("aviso");burst(P.x,P.y-16,"#5fe1d0",12);return}
 d=Math.max(1,d*dk("dmg")*(1+(R.shared?.05:.03)*(R.pl-1))*(N.DIF?N.DIF.dmg():1+.05*R.t/60)-(P.pas.arm||0)-(R.tk&&R.tk.arm||0));P.hp-=d;P.inv=.7;N.AI.hurt(src);N.SEC.hurt(d);if(N.dbgDmg){var dkey=src&&src.t?(src.elite?"élite":src.boss?"jefe":src.t):(typeof src==="string"?src:"otro");N.dbgDmg[dkey]=(N.dbgDmg[dkey]||0)+Math.round(d)}R.dmgEarly+=R.t<180?d:0;if(R.boss)R.bossNoDmg=false;SFX.play("dano");shake(3);R.flash=.12;N.X.vib(d>20?70:35);N.X.adaptHurt(R,d);
 if(src&&src.mod==="vampiro"){src.hp=Math.min(src.max,src.hp+d*2)}
 if(P.hp<=0){if(P.rev<=0&&N.NET.down())return;if(P.rev>0){P.rev--;P.hp=P.max*.5;P.inv=2;burst(P.x,P.y-16,"#3dff7a",30);SFX.play("curar");N.banner("¡De vuelta!","Usaste una revivida");return}R.over=true;P.hp=0;SFX.play("derrota");SFX.stop(1);setTimeout(function(){N.results(false)},N.FINAL&&N.FINAL.T||1400)}}
/* ---------- efectos ---------- */
function shake(v){var o=N.S.opts.shake;if(!o)return;R.shake=Math.max(R.shake,v*(o===1?.5:1))}
function spark(x,y,c,n){for(var i=0;i<n;i++){var a=Math.random()*TAU,s=rnd(30,90);R.FX.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:rnd(.2,.4),T:.4,c:c,g:120,sz:1})}}
function burst(x,y,c,n){for(var i=0;i<n;i++){var a=Math.random()*TAU,s=rnd(40,140);R.FX.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,t:rnd(.25,.5),T:.5,c:i%3?c:"#ffffff",g:160,sz:i%4?1:2})}}
function ring(x,y,r,c,t){R.FX.push({ring:1,x:x,y:y,r:r,t:t||.3,T:t||.3,c:c})}
function tele(o){o.t=0;o.tele=1;R.Z.push(o);return o}
function boom(x,y,r,dmg,hurtsPlayer){burst(x,y,"#ff9a4d",18);ring(x,y,r,"#ff9a4d",.3);SFX.play("explosion",{gap:.08});shake(4);if(hurtsPlayer&&Math.hypot(R.P.x-x,R.P.y-y)<r+6)hurt(dmg,"explosión");
 for(var i=0;i<R.E.length;i++){var e=R.E[i];if(!e.dead&&!e.boss&&Math.hypot(e.x-x,e.y-y)<r)hitE(e,dmg*1.5,0,0,"#ff9a4d")}}
function radial(x,y,n,spd,dmg,col,off){for(var i=0;i<n;i++){var a=i/n*TAU+(off||0);R.EB.push({x:x,y:y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,r:3,dmg:dmg,t:4,c:col||"#ff4fd8"})}}
function shoot(e,spd,dmg,col){var dx=R.P.x-e.x,dy=R.P.y-8-e.y+e.h*.4,l=Math.hypot(dx,dy)||1;R.EB.push({x:e.x,y:e.y-e.h*.4,vx:dx/l*spd,vy:dy/l*spd,r:3,dmg:dmg,t:4,c:col||"#d6ff3d"})}
/* ---------- recoger ---------- */
function drop(k,x,y,v){if(!(x===x&&y===y)||x==null||y==null){x=R.P.x;y=R.P.y+18}var mp=R.map;if(mp&&!mp.free(x,y)){var q=mp.near(x,y);x=q[0]+(Math.random()-.5)*6;y=q[1]+(Math.random()-.5)*6}if(k==="gem"&&R.G.length>420){var g0=R.G[0];if(g0.k==="gem"){g0.v+=v;return}}R.G.push({k:k,x:x,y:y,v:v||1,t:0,fly:0})}
function collect(gm){var P=R.P;if(gm.k==="gem"){var xg=gm.v*(1+.05*(R.clasif?0:N.S.up.xp||0))*(P.id==="pixa"?1.1:1)*(R.xpB&&R.t<120?1.5:1)*(R.xpAI||1)*(R.lot&&R.lot.xp||1);P.xp+=xg;R.xpTot=(R.xpTot||0)+xg;var gc=R.gemT>R.t-.45?(R.gemC=(R.gemC||0)+1):(R.gemC=0);R.gemT=R.t;SFX.play("gema",{gap:.03,var:.02,pitch:1+Math.min(gc,30)*.028})}
 else if(N.SEC.collect(gm)){}
 else if(gm.k==="heart"){N.SEC.heart();P.hp=Math.min(P.max,P.hp+(P.id==="lupe"?40:20)*Math.max(.4,R.rk.heal));SFX.play("curar");burst(P.x,P.y-16,"#ff8fc0",8)}
 else if(gm.k==="chip"){R.chips+=gm.v;SFX.play("chip",{gap:.04})}
 else if(gm.k==="magnet"){R.G.forEach(function(q){if(q.k==="gem")q.fly=1});SFX.play("elegir")}
 else if(gm.k==="bomb"){R.E.forEach(function(e){if(!e.boss&&!e.elite&&onScreen(e))hitE(e,999)});R.flash=.25;shake(6);SFX.play("explosion")}
 else if(gm.k==="chest"){R.chips+=25;SFX.play("cofre");(R.chestQ||(R.chestQ=[])).push(gm.v||1)}}
function onScreen(e){var c=R.cam;return e.x>c.x-20&&e.x<c.x+N.LW+20&&e.y>c.y-20&&e.y<c.y+N.LH+40}
/* ---------- aparecer enemigos ---------- */
function spawn(t,x,y,o){var st=N.EST[t];if(R.mirror&&!(N.SH&&N.SH.allow))return o&&(o.boss||o.mini)?null:{t:t,x:x,y:y,hp:0,max:1,dead:1,r:8,h:16,w:16,kx:0,ky:0,spd:0,dmg:0,xp:0,f:0,tt:0,sc:1,st:"",fl:0,stub:1};if(!st||(R.E.length>320&&!(o&&o.force)))return null;var m=R.t/60,hpM=dk("hp")*(R.S.hpK||1)*(N.DIF?N.DIF.hp(m):1+m*.12+m*m*.009)*(1+(R.shared?.1:.05)*(R.pl-1))*(R.inf?1+R.inf.t/60*.25:1),D=EN.E[t]||{};
 var e={t:t,x:x,y:y,hp:st[0]*hpM,max:st[0]*hpM,spd:st[1],dmg:st[2],r:st[3],xp:st[4],beh:st[5],h:(D.h||16)*(EN.ek?EN.ek(D):1),w:(D.w||16)*(EN.ek?EN.ek(D):1),kx:0,ky:0,fl:0,st:"",tt:rnd(0,2),f:Math.random()*4,vx:0,vy:0,sc:1,col:(D.pal&&(D.pal.b||D.pal.r||D.pal.p||D.pal.g||D.pal.j||D.pal.o||D.pal.m))||"#ff4fd8"};
 if(o)for(var k in o)e[k]=o[k];
 if(R.pk.prisa&&!e.boss&&!e.mini)e.spd*=1.2;if(!e.boss&&!e.mini)e.spT=.4;
 if(!e.boss&&!e.mini)N.AI.role(e);
 var mp=R.map;if(mp&&!e.stampede){var fl=FLY[t];e.x=Math.max(24,Math.min(mp.W-24,e.x));e.y=Math.max(24,Math.min(mp.H-24,e.y));if(!mp.free(e.x,e.y,fl)){var q=mp.near(e.x,e.y,fl);e.x=q[0];e.y=q[1]}}
 e.spd=Math.min(e.spd*dk("spd"),e.boss?60:80);
 if(!e.elite&&!e.boss&&!e.mini&&e.beh!=="treasure"&&!(EN.E[t]&&EN.E[t].hero)){var ch=.03+m*.012+R.rk.mod;if(Math.random()<ch){e.mod=pick(Object.keys(EN.MODS));if(e.mod==="gigante"&&N.ESB&&N.ESB.trae(t))e.mod="blindado"}if(m>=8&&Math.random()<.6)e.ver=3;else if(m>=4&&Math.random()<.5)e.ver=2}
 if(e.ver===2){e.hp*=1.4;e.max*=1.4}if(e.ver===3){e.hp*=1.9;e.max*=1.9}
 if(e.mod==="veloz")e.spd*=1.6;if(e.mod==="gigante"){e.hp*=2;e.max*=2;e.r*=1.6;e.spd*=.75;e.sc=1.6;e.h*=1.6}if(R.ev&&R.ev.k==="hora")e.gold=1;
 R.E.push(e);if(R.shared&&N.SH)N.SH.onSpawn(e);return e}
function around(d,dir){var mp=R.map,cx0=R.P.x,cy0=R.P.y;if(R.shared&&N.SH&&!dir){var cc=N.SH.center();if(cc){cx0=cc[0];cy0=cc[1]}}for(var k=0;k<10;k++){var a=(dir&&k<5?N.AI.spawnAngle():null);if(a==null)a=Math.random()*TAU;var ca=Math.cos(a),sa=Math.sin(a),ek=dir?Math.min(430,1/Math.max(Math.abs(ca)/(N.LW/2+44),Math.abs(sa)/(N.LH/2+44)))+k*6:0,x=cx0+ca*(dir?ek:d*1.3),y=cy0+sa*(dir?ek:d);if(!mp||(x>24&&y>24&&x<mp.W-24&&y<mp.H-24&&mp.free(x,y)))return[x,y]}var a2=Math.random()*TAU;return[cx0+Math.cos(a2)*d*1.3,cy0+Math.sin(a2)*d]}
function pool(){if(R.mini&&!R.mini.dead&&N.RITMO){var mp=N.RITMO.gente(R.mini.bid);if(mp)return mp}var m=R.t/60,S0=R.S,b=S0.base,x=S0.ex,p=[b[0],b[1]];if(m>=1)p.push(b[2]);if(m>=2){p.push(b[3]);p.push(x[0])}if(m>=4){p.push(b[4]);p.push(x[1])}if(m>=6){p.push(x[2]);if(x[3])p.push(x[3]);p.push("traga")}if(m>=8)p=p.concat(b).concat(x);return p}
function spawner(dt){var m=R.t/60;if(R.mirror||R.boss||R.sinBugs||(N.DEV&&N.DEV.noSpawn))return;if(R.mini&&R.mini.dead){R.mGone=(R.mGone||0)+dt;if(R.mGone>2){R.mini=null;R.mGone=0}}var mOn=R.mini&&!R.mini.dead;if(mOn)dt*=.45;var rate=(1.1+m*.48+m*m*.022)*dk("rate")*(R.S.rateK||1)*(1+(R.shared?.55:.2)*(R.pl-1))*(R.ev&&R.ev.k==="apagon"?1.6:1)*(R.pk.horda?1.4:1)*(R.inf?1.15+R.inf.t/60*.2:1)*(R.ad&&R.ad.br>0?.55:1)*(N.DIF?N.DIF.oleada():1);if(N.RITMO)rate=rate*N.RITMO.tope(R)+N.RITMO.falta(R);R.acc+=rate*dt;var D=Math.max(N.LW,N.LH)*.62;
 while(R.acc>=1){R.acc--;var pl0=pool(),t=N.AI.pickType(pl0)||pick(pl0);if(t==="pinatin"&&Math.random()<.7)t=mOn?t:"bitito";if(t==="traga"&&N.RITMO&&N.RITMO.vivos(R,"traga")>=2)t=R.S.base[2];var p=around(D,1);if(t==="topo")spawn(t,p[0],p[1],{under:1});else if(t==="popup"){var q=around(50);spawn(t,q[0],q[1],{life:8})}else spawn(t,p[0],p[1])}
 if(!mOn&&Math.random()<dt*.012)spawn("pinatin",around(D)[0],around(D)[1]);
 /* formaciones */
 if(R.t>120&&!R.form.c&&!mOn&&(!N.RITMO||N.RITMO.libre(R,30))){R.form.c=1;for(var i=0;i<26;i++){var a=i/26*TAU;spawn(R.S.base[0],R.P.x+Math.cos(a)*170,R.P.y+Math.sin(a)*120,{form:1})}}
 if(R.t>480&&!R.form.s&&!mOn&&(!N.RITMO||N.RITMO.libre(R,30))){R.form.s=1;for(var j=0;j<30;j++){var a2=j*.5,rr=220-j*3;spawn(R.S.base[1],R.P.x+Math.cos(a2)*rr,R.P.y+Math.sin(a2)*rr*.7)}}
 /* élites */
 R.eliteAt.forEach(function(at,i){if(R.t>=at&&!R.form["e"+i]&&!mOn&&(!N.RITMO||N.RITMO.libre(R,25))){R.form["e"+i]=1;spawnElite()}})}
var ELITE_OF={barrio:"megaEmb",tianguis:"gelaton",azoteas:"reina",metro:"fortaleza",nube:"gelaton",feria:"gelaton",panteon:"reina",arena:"megaEmb",tortilleria:"fortaleza",xochimilco:"gelaton",estadio:"megaEmb",piramide:"reina",laboratorio:"fortaleza",planta:"reina",nucleo:"gelaton",cine:"megaEmb",volcan:"fortaleza",central:"fortaleza"};
function spawnElite(){var id=ELITE_OF[R.S.id]||"gelaton",el=EN.EL[id],p=around(170),hp=300*R.rk.hp*(1+R.t/60*.12)*(1+(R.shared?.6:.25)*(R.pl-1));
 var e=spawn(el.base,p[0],p[1],{elite:id,hp:hp,max:hp,r:22,xp:40,sc:1});if(e){e.mod=null;e.ver=0;e.dmg*=1.25;e.spd*=.9;e.burst=3;e.h*=el.k}SFX.play("aviso");N.banner("¡Élite!",el.n)}
/* ---------- jefe ---------- */
function spawnBoss(){var p=around(120),B=EN.B[R.S.boss],hp=9500*R.rk.boss*[1,1.7,2.4,3][R.pl-1];
 var e=spawn("bitito",p[0],p[1],{boss:R.S.boss,hp:hp,max:hp,r:24,spd:34,dmg:16,xp:0,beh:"boss",h:60,w:64,pat:0,pt:2.5,ph:1});if(!e)return;e.mod=null;e.ver=0;R.boss=e;R.bossNoDmg=true;R.bossHit=0;
 R.E.forEach(function(q){if(!q.boss&&!q.elite&&Math.hypot(q.x-R.P.x,q.y-R.P.y)>140)q.dead=1});
 SFX.duck(true);SFX.play("jefe");N.bossIntro(R.S.bn,R.S.n);setTimeout(function(){SFX.duck(false);SFX.music("jefe")},2200)}
function bossAI(e,dt){var P=R.P;e.pt-=dt;var p2=R.risk>=2?.6:.5,fast=(e.hp<e.max*p2?1.35:1)*(1+R.risk*.1);if(e.hp<e.max*p2&&e.ph===1){e.ph=2;N.banner("¡Fase 2!",R.S.bn+" se enoja");SFX.play("aviso");shake(5)}
 if(e.dash>0){e.dash-=dt;e.x+=e.dvx*dt;e.y+=e.dvy*dt;if(Math.random()<.5)spark(e.x,e.y,"#ff9a4d",2);return}
 var dx=P.x-e.x,dy=P.y-e.y,l=Math.hypot(dx,dy)||1;e.x+=dx/l*e.spd*fast*dt*.6;e.y+=dy/l*e.spd*fast*dt*.6;
 if(e.pt<=0){var pat=e.pat++%4;e.pt=2.6/fast;e.st="tele";setTimeout(function(){if(e)e.st=""},700);
  if(pat===0){var tx=P.x,ty=P.y;tele({k:"circle",x:tx,y:ty,r:40,d:1,fn:function(){e.x=tx;e.y=ty-4;boom(tx,ty,42,e.dmg,true);radial(tx,ty,10,60,6,"#ffd23c");R.flash=N.S.opts.flash?.12:0}});SFX.play("aviso")}
  else if(pat===1){var n=e.ph>1?24:16;radial(e.x,e.y-20,n,62,7,"#ff4fd8");setTimeout(function(){if(!e.dead)radial(e.x,e.y-20,n,52,7,"#2cf5ff",.13)},450)}
  else if(pat===2){for(var i=0;i<6+e.ph*2;i++){var a=i/8*TAU;spawn(pick(R.S.base.slice(0,3)),e.x+Math.cos(a)*40,e.y+Math.sin(a)*30)}SFX.play("silbato")}
  else{var ang=Math.atan2(P.y-e.y,P.x-e.x);tele({k:"line",x:e.x,y:e.y,a:ang,len:220,w:24,d:.9,fn:function(){e.dash=.6;e.dvx=Math.cos(ang)*360;e.dvy=Math.sin(ang)*360;SFX.play("woosh")}});SFX.play("aviso")}}}
function infTick(dt){var I=R.inf;I.t+=dt;if(I.t>=300&&!I.a5){I.a5=1;N.unlock("inf5")}
 if(!R.mini&&!R.boss&&I.t>=I.nm){I.nm=I.t+100;var L=N.X.MINIS();N.BOSS.spawn(pick(L),true)}
 if(!R.boss&&I.t>=I.na){I.na=1e9;N.BOSS.D.apagador.hp=1.6*(1+.6*I.ak);N.banner("Algo apagó la ciudad…","El Apagador viene por ti");SFX.play("apagador");R.ev={k:"apagon",t:4};setTimeout(function(){if(N.R===R&&!R.over)N.BOSS.spawn("apagador",false)},2600)}}
function apagDown(e){var I=R.inf;R.boss=null;R.HZ=[];R.EB=[];R.say=null;R.ev=null;I.ak++;I.na=I.t+210;N.unlock("apagador");SFX.play("explosion");shake(8);R.flash=N.S.opts.flash?.3:0;for(var j=0;j<40;j++)drop("chip",e.x+rnd(-34,34),e.y+rnd(-34,34),3);drop("chest",e.x,e.y+10,5);N.banner("¡Prendiste la luz!","El Apagador volverá más fuerte…");setTimeout(function(){if(N.R===R)SFX.music(R.S.song||R.S.id)},1800)}
N.infGo=function(){if(!R)return;R.won=false;R.shown=0;R.wonOnce=1;R.inf={t:0,nm:70,na:240,ak:0};R.paused=false;R.P.inv=2;SFX.music("jefe2");N.banner("Modo infinito","Los bugs no paran de crecer. Algo te busca en la oscuridad…")};
function bossDown(e){if(e.bid==="apagador"&&R.inf){apagDown(e);return}R.boss=null;R.won=true;N.SEC.win();R.HZ=[];R.EB=[];R.say=null;if(R.mini){R.mini.dead=1;R.mini=null}SFX.stop(.6);SFX.play("explosion");shake(8);R.flash=.3;for(var i=0;i<6;i++)setTimeout(function(){burst(e.x+rnd(-20,20),e.y-20+rnd(-20,20),pick(["#ff4fd8","#ffd23c","#2cf5ff"]),24);SFX.play("explosion",{gap:0})},i*180);
 for(var j=0;j<30;j++)drop("chip",e.x+rnd(-30,30),e.y+rnd(-30,30),3);if(N.FINAL&&N.FINAL.barre)N.FINAL.barre(e,R);else R.E.forEach(function(q){if(!q.dead)q.dead=1});
 N.S.beat[R.S.id]=1;if(R.coop)N.unlock("coop");N.S.st.bosses++;N.unlock("b_"+R.S.id);if(R.bossNoDmg)N.unlock("sindano");if(R.P.w.length===1)N.unlock("unaarma");if(R.risk>=1)N.unlock("dificil");if(R.risk>=2)N.unlock("apocalipsis");if(R.risk>=3)N.unlock("antisaul");if(!R.found)N.unlock("movido");if(R.S.id==="barrio"&&R.dmgEarly===0)N.unlock("artista");
 N.X.S();if(R.risk>N.S.hw[R.P.id]||N.S.hw[R.P.id]==null)N.S.hw[R.P.id]=R.risk;if(R.pacts.length>=1)N.unlock("pacto1");if(R.pacts.length>=3)N.unlock("pacto3");if(R.pacts.length>=6)N.unlock("pacto6");
 setTimeout(function(){SFX.play("victoria");if(!R.coop&&N.infAsk)N.infAsk();else N.results(true)},2600)}
/* ---------- armas ---------- */
var SPRC={};function sprStar(){return SPRC.star||(SPRC.star=(function(){var s=new PX.S(9,9,{x:"#ffd23c"});CH.star(s,4,4,"x");return s.render()})())}
function proj(o){o.hit=[];R.B.push(o);return o}
/* evoluciones: arma en nivel 8 + su pasiva → el siguiente cofre la evoluciona */
function fire(w,dt){var D=N.WEAP[w.id],M=mul(),P=R.P,lv=w.lv,ev=w.ev,dmg=wlv(w,D.dmg,.22)*(ev?1.6:1)*(P.h&&P.h.w===w.id?1.15*(1+.1*(P.pas.firma||0)):1)*(N.famMul?N.famMul(w.id,0):1),area=M.area*(1+.06*(lv-1))*(ev?1.25:1)*(N.famMul?N.famMul(w.id,1):1),n=1+Math.floor((lv-1)/3)+(ev?2:0)+(R.lot&&R.lot.amt||0)+(R.tk&&R.tk.amt||0);R.cw=w.id;if(D.de&&N.ARMAS2)return N.ARMAS2.fire(w,D,dt,dmg,area,n,ev,lv,M,P);
 if(D.k==="orbit"){var cnt=ev?6:1+Math.floor(lv/3)+(P.id==="brinco"&&w.id==="yoyo"?1:0),rg0=D.range*area*(ev?1.3:1);w.a+=D.spd*(1+.06*lv)*(ev?1.35:1)*dt;for(var i=0;i<cnt;i++){var a=w.a+i/cnt*TAU,x=P.x+Math.cos(a)*rg0,y=P.y-12+Math.sin(a)*rg0*.7;
   for(var j=0;j<R.E.length;j++){var e=R.E[j];if(e.dead||e.under||e.ally>0)continue;if((e.x-x)*(e.x-x)+(e.y-e.h*.4-y)*(e.y-e.h*.4-y)<(e.r+5)*(e.r+5)&&!(e.oh>0)){e.oh=.35;hitE(e,dmg,Math.cos(a)*40,Math.sin(a)*40,D.col)}}
   w["p"+i]=[x,y]}w.cnt=cnt;return}
 w.t-=dt;if(w.t>0)return;if(/boomerang|homing|ricochet|fan|cone/.test(D.k)){var MZ=R.MZ||(R.MZ=[]);if(MZ.length<8)MZ.push({x:R.P.x+(R.P.face||1)*9,y:R.P.y-17,t:.07,c:D.col||"#ffffff"})}w.t=D.cd*M.cd*(1-.05*(lv-1))*(ev?.85:1);
 var ad=aimDir(),dx=ad[0],dy=ad[1],tg=ad[2],a0=Math.atan2(dy,dx);
 if(D.k==="boomerang"){var big=P.bigStar;if(big){P.bigStar=0;P.runT=0}for(var k=0;k<n;k++){var aa=a0+(k-(n-1)/2)*.35;proj({k:"boom",wid:w.id,nova:ev,x:P.x,y:P.y-14,vx:Math.cos(aa)*D.spd*M.ps,vy:Math.sin(aa)*D.spd*M.ps,dmg:dmg*(big?2:1),t:0,life:1.6,pierce:99,spr:big||ev?"bigstar":"star",back:0})}SFX.play("disparo",{var:.15})}
 else if(D.k==="arc"){var rg=D.range*area;R.FX.push({arc:1,x:P.x,y:P.y-12,a:a0,r:rg,t:.16,T:.16,c:ev?"#ffd23c":D.col});if(ev&&w.id==="zarpazo")R.FX.push({arc:1,x:P.x,y:P.y-12,a:a0+Math.PI,r:rg,t:.16,T:.16,c:"#ffd23c"});SFX.play("swing");
  R.E.forEach(function(e){if(e.dead||e.under||e.ally>0)return;var ex=e.x-P.x,ey=e.y-e.h*.4-P.y+12,d=Math.hypot(ex,ey);if(d<rg+e.r){var ang=Math.atan2(ey,ex),da=Math.abs(((ang-a0+Math.PI*3)%TAU)-Math.PI),db=Math.abs(((ang-a0+Math.PI*4)%TAU)-Math.PI);if(da<1.25||d<12||(ev&&w.id==="zarpazo"&&db<1.25))hitE(e,dmg*(ev&&w.id==="zarpazo"&&Math.random()<.25?2:1),ex/(d||1)*90,ey/(d||1)*90,D.col)}});
  if(w.id==="llave"&&(lv>=4||ev))chain(P.x,P.y,dmg*.6,ev?7:3+Math.floor(lv/3))}
 else if(D.k==="aura"){var rr=D.range*area*(ev?1.3:1);R.FX.push({ring:1,x:P.x,y:P.y-6,r:rr,t:.35,T:.35,c:ev?"#8ff0ff":D.col,fill:1});R.E.forEach(function(e){var d=Math.hypot(e.x-P.x,e.y-P.y);if(!e.dead&&!e.under&&!(e.ally>0)&&d<rr+e.r){e.slow=.5;hitE(e,dmg,0,0,D.col);if(ev&&!e.boss&&!e.mini&&d>14){e.kx+=(P.x-e.x)/d*40;e.ky+=(P.y-e.y)/d*40}}})}
 else if(D.k==="homing"){var ch=w.id==="chancla";for(var k2=0;k2<n+(ev&&ch?1:0);k2++)proj({k:ch?"chancla":"home",wid:w.id,ctrlz:ev&&w.id==="cursor",x:P.x,y:P.y-14,vx:(dx+rnd(-.3,.3))*D.spd,vy:(dy+rnd(-.3,.3))*D.spd,dmg:dmg,t:0,life:ch?2.4:2,pierce:ch?(ev?8:3):(ev?2:1),tg:tg,spr:w.id,turn:6});SFX.play("disparo",{var:.2})}
 else if(D.k==="ricochet"){for(var k3=0;k3<n;k3++)proj({k:"rico",wid:w.id,jack:ev,x:P.x,y:P.y-14,vx:Math.cos(a0+k3*.3)*D.spd,vy:Math.sin(a0+k3*.3)*D.spd,dmg:dmg,t:0,life:2,pierce:1,bounce:2+Math.floor(lv/2)+(ev?4:0),spr:"coin"});SFX.play("chip",{var:.2})}
 else if(D.k==="trail"){if(P.moving||ev)R.Z.push({k:"fire",wid:w.id,x:P.x+rnd(-3,3),y:P.y+rnd(-2,2),r:7*area,t:0,d:1.2*(P.id==="grafi"?1.5:1),dmg:dmg,tick:0,c:D.col});if(ev&&Math.random()<.35){var ra=Math.random()*TAU;R.Z.push({k:"fire",wid:w.id,x:P.x+Math.cos(ra)*30,y:P.y+Math.sin(ra)*20,r:8,t:0,d:1,dmg:dmg,tick:0,c:"#ff5a1f"})}}
 else if(D.k==="area"){for(var k4=0;k4<n+1;k4++){var e4=R.E.length?R.E[Math.floor(Math.random()*R.E.length)]:null;if(!e4||e4.dead||e4.ally>0)continue;(function(x,y){tele({k:"square",x:x,y:y,r:D.range*area*(ev?1.4:1),d:.35,c:ev?"#3a7bff":D.col,fn:function(z){R.cw=w.id;R.FX.push({sq:1,x:x,y:y,r:z.r,t:.25,T:.25,c:ev?"#3a7bff":D.col});R.E.forEach(function(e){if(!e.dead&&!e.under&&Math.abs(e.x-x)<z.r+e.r*.5&&Math.abs(e.y-e.h*.3-y)<z.r+e.r*.5){if(e.max<20&&!e.elite&&!e.boss&&!e.mini)hitE(e,999);else{hitE(e,dmg,0,0,D.col);if(ev&&!e.boss)e.stun=Math.max(e.stun||0,1)}}})}})})(e4.x,e4.y-e4.h*.3)}SFX.play("boton",{var:.3})}
 else if(D.k==="pulse"){var R2=D.range*area*(ev?1.15:1);R.FX.push({ring:1,x:P.x,y:P.y-8,r:R2,t:.35,T:.35,c:ev?"#ff4fd8":D.col,grow:1});if(ev)R.FX.push({ring:1,x:P.x,y:P.y-8,r:R2*.6,t:.35,T:.35,c:"#2cf5ff",grow:1});SFX.play("golpe",{var:.3});R.E.forEach(function(e){var ex=e.x-P.x,ey=e.y-P.y,d=Math.hypot(ex,ey);if(!e.dead&&!e.under&&d<R2+e.r){hitE(e,dmg,ex/(d||1)*160,ey/(d||1)*160,D.col);if(ev&&!e.boss&&!e.mini)e.stun=Math.max(e.stun||0,.6)}})}
 else if(D.k==="cone"){var rc=D.range*area,half=ev?.8:.6;for(var q=0;q<14;q++){var ca=a0+rnd(-half,half),cs=rnd(60,140);R.FX.push({x:P.x,y:P.y-12,vx:Math.cos(ca)*cs,vy:Math.sin(ca)*cs,t:rc/cs*.9,T:.4,c:q%2?D.col:"#ffffff",g:0,sz:q%3?1:2})}SFX.play("swing",{var:.3});
  R.E.forEach(function(e){if(e.dead||e.under)return;var ex=e.x-P.x,ey=e.y-e.h*.4-P.y+12,d=Math.hypot(ex,ey);if(d<rc+e.r){var da=Math.abs(((Math.atan2(ey,ex)-a0+Math.PI*3)%TAU)-Math.PI);if(da<half+.15)hitE(e,dmg,ex/(d||1)*60,ey/(d||1)*60,D.col)}});
  if(w.id==="aerosol")R.Z.push({k:"paint",wid:w.id,x:P.x+dx*rc*.7,y:P.y+dy*rc*.7,r:12*area*(ev?1.6:1),t:0,d:2.5*(P.id==="grafi"?1.5:1)*(ev?2:1),dmg:dmg*(ev?.5:.3),tick:0,c:D.col});
  if(w.id==="aullido"&&ev)for(var fl=1;fl<=3;fl++)R.Z.push({k:"fire",wid:w.id,x:P.x+dx*rc*fl/3,y:P.y+dy*rc*fl/3,r:10,t:0,d:3,dmg:dmg*.4,tick:0,c:"#ff8a1f",flor:1})}
 else if(D.k==="fan"){var cnt2=3+Math.floor(lv/2)+(ev?4:0);for(var k5=0;k5<cnt2;k5++){var fa=a0+(k5-(cnt2-1)/2)*(ev?.16:.22);proj({k:"lin",wid:w.id,x:P.x,y:P.y-14,vx:Math.cos(fa)*D.spd,vy:Math.sin(fa)*D.spd,dmg:dmg,t:0,life:1.1,pierce:ev?3:1,spr:"fry"})}SFX.play("disparo",{var:.25})}
 else if(D.k==="chain"){var hitT=[];for(var cc=0;cc<(ev?3:1);cc++){var e5=nearest(P.x,P.y,D.range*area*1.6,hitT);if(e5){hitT.push(e5);chain(e5.x,e5.y,dmg,3+Math.floor(lv/2)+(ev?4:0),e5)}}}}
function chain(x,y,dmg,n,first){var hit=[],cx=x,cy=y,cur=first||nearest(x,y,90);for(var i=0;i<n&&cur;i++){R.FX.push({bolt:1,x1:cx,y1:cy-10,x2:cur.x,y2:cur.y-cur.h*.4,t:.15,T:.15,c:"#fff36b"});hitE(cur,dmg,0,0,"#fff36b");hit.push(cur);cx=cur.x;cy=cur.y;cur=nearest(cx,cy,70,hit)}if(hit.length)SFX.play("chip",{var:.4})}
/* ---------- anti-campeo: si te quedas quieto, te ubican ---------- */
function huntCheck(dt){var P=R.P,C=R.camp;if(R.over||R.won)return;
 if(Math.hypot(P.x-C.x,P.y-C.y)>46){C.x=P.x;C.y=P.y;C.t=0;if(C.hunt){C.hunt=0;R.huntAlpha=0}return}
 C.t+=dt*(P.moving?.08:1);if(R.t<15||C.t<R.rk.camp)return;
 if(!C.hunt){C.hunt=1;C.cd=.4;R.found++;var sa=R.rk.id==="antisaul";if(R.found<2)N.banner(sa?"¡Te vimos, Saúl!":"¡Te encontraron!",sa?"Quedarse quieto no es estrategia":"Si te quedas quieto, te cazan");SFX.play("aviso");shake(3);
  var n=6+R.risk*4;for(var i=0;i<n;i++){var a=i/n*TAU;spawn(R.mini&&!R.mini.dead&&N.RITMO&&N.RITMO.gente(R.mini.bid)?N.RITMO.gente(R.mini.bid)[0]:R.risk>=2?"veloz":R.S.base[1],P.x+Math.cos(a)*120,P.y+Math.sin(a)*84,{hunter:1})}}
 C.cd-=dt;if(C.cd<=0){C.cd=[2.3,1.8,1.3,.9][R.risk];var tx=P.x+P.mx*8,ty=P.y+P.my*6;
  tele({k:"circle",x:tx,y:ty,r:26,d:.85,hunt:1,fn:function(z){R.FX.push({bolt:1,x1:z.x,y1:z.y-140,x2:z.x,y2:z.y,t:.18,T:.18,c:"#ff3d4d"});ring(z.x,z.y,28,"#ff3d4d",.3);burst(z.x,z.y,"#ff3d4d",12);SFX.play("explosion",{gap:.08});shake(3);
   if(Math.hypot(R.P.x-z.x,R.P.y-z.y)<z.r+5)hurt(9+R.t/60*1.2,"caza")}})}}
/* ---------- especial ---------- */
function bassPulse(r,dmg){var P=R.P;R.FX.push({ring:1,x:P.x,y:P.y-8,r:r,t:.35,T:.35,c:"#2cf5ff",grow:1});SFX.play("golpe",{gap:.05});R.E.forEach(function(e){var ex=e.x-P.x,ey=e.y-P.y,d=Math.hypot(ex,ey);if(!e.dead&&!e.under&&d<r+e.r){hitE(e,dmg*mul().dmg,ex/(d||1)*200,ey/(d||1)*200,"#2cf5ff");if(!e.boss&&!e.mini)e.stun=Math.max(e.stun||0,.5)}})}
N.special=function(){var P=R&&R.P;if(!P||R.paused||R.choosing||R.over||R.pk.mudo)return false;if(P.spc>0)return false;R.cw="especial";P.spc=P.spcCD;if(R.cnt)R.cnt.spec++;P.an="spc";P.anT=.7;var t=P.h.sp,M=mul();SFX.play("elegir");
 if(t==="dash"){var dx=P.mx,dy=P.my;P.inv=.6;for(var i=0;i<9;i++){(function(i){setTimeout(function(){if(!R)return;N.MAP.move(P,dx*11,dy*11,5,3,P.fly);R.Z.push({k:"fire",x:P.x,y:P.y,r:11,t:0,d:3,dmg:12*M.dmg,tick:0,c:"#ffd23c",star:1})},i*22)})(i)}}
 else if(t==="torreta"){P.turret={x:P.x+16,y:P.y,t:8,cd:0}}
 else if(t==="niebla"){P.inv=3;P.ghost=3;P.mist=3;ring(P.x,P.y-8,80,"#dff6ff",.5)}
 else if(t==="hackeo"){var cand=R.E.filter(function(e){return!e.dead&&!e.boss&&!e.mini&&!e.elite&&onScreen(e)}).sort(function(a,b){return dist2(a,P)-dist2(b,P)}).slice(0,6);cand.forEach(function(e){e.ally=7;R.FX.push({bolt:1,x1:P.x,y1:P.y-14,x2:e.x,y2:e.y-8,t:.2,T:.2,c:"#2cf5ff"})});N.banner("¡Hackeados!",cand.length+" bugs pelean por ti");shake(2)}
 else if(t==="pisoton"){P.inv=.9;P.jump=.8;setTimeout(function(){if(!R)return;boom(P.x,P.y,90,0,false);R.E.forEach(function(e){var ex=e.x-P.x,ey=e.y-P.y,d=Math.hypot(ex,ey);if(d<90&&!e.dead)hitE(e,34*M.dmg,ex/(d||1)*280,ey/(d||1)*280)})},700)}
 else if(t==="lluvia"){for(var j=0;j<22;j++)(function(j){setTimeout(function(){if(!R)return;var e=R.E[Math.floor(Math.random()*R.E.length)];if(e&&!e.dead){R.FX.push({bolt:1,x1:e.x,y1:e.y-120,x2:e.x,y2:e.y-6,t:.12,T:.12,c:"#ffd23c"});hitE(e,24*M.dmg,0,0,"#ffd23c");if(Math.random()<.3)drop("chip",e.x,e.y,1)}},j*90)})(j)}
 else if(t==="nitro"){P.nitro=3;P.inv=Math.max(P.inv,.3);N.banner("¡Nitro!","Atropella a los bugs");shake(2)}
 else if(t==="teleport"){P.decoy={x:P.x,y:P.y,t:3.5};P.x+=P.mx*90;P.y+=P.my*90;N.MAP.unstick(P);P.inv=.6;burst(P.x,P.y-14,"#3dff7a",20)}
 else if(t==="drop"){for(var b=0;b<4;b++)(function(b){setTimeout(function(){if(R)bassPulse(80+b*20,16)},b*450)})(b);shake(3)}
 else if(t==="muro"){var px=-P.my,py=P.mx;R.pwall=1;for(var w=-4;w<=4;w++)R.Z.push({k:"paint",wall:1,x:P.x+P.mx*26+px*w*12,y:P.y+P.my*26+py*w*12,r:9,t:0,d:6,dmg:6*M.dmg,tick:0,c:"#ff4fd8"});setTimeout(function(){if(R)R.pwall=0},6000)}
 else if(t==="huir"){R.E.forEach(function(e){if(!e.boss&&!e.mini)e.fear=3});for(var c=0;c<8;c++){var a=c/8*TAU;proj({k:"chancla",x:P.x,y:P.y-14,vx:Math.cos(a)*150,vy:Math.sin(a)*150,dmg:18*M.dmg,t:0,life:2.6,pierce:3,tg:null,spr:"chancla",turn:6})}N.banner("¡Ahorita vas a ver!","Todos huyen");shake(4)}
 else if(t==="guia"){for(var g2=0;g2<3;g2++){var a2=g2/3*TAU;proj({k:"home",x:P.x+Math.cos(a2)*14,y:P.y-10,vx:Math.cos(a2)*90,vy:Math.sin(a2)*90,dmg:14*M.dmg,t:0,life:8,pierce:99,tg:null,spr:"perro",turn:5})}N.banner("¡Guía de almas!","3 perritos espíritu cazan bugs")}
 else if(t==="ronroneo"){P.hp=Math.min(P.max,P.hp+P.max*.25*Math.max(.5,R.rk.heal));burst(P.x,P.y-16,"#ff8fc0",20);SFX.play("miau");for(var k=0;k<3;k++)(function(k){setTimeout(function(){if(R)bassPulse(70+k*20,8)},k*350)})(k)}
 else if(t==="papas"){P.cloud=6;N.banner("¡Lluvia de papas!","Tu nube llueve papas 6 s")}
 N.SEC.special();return true};
/* ---------- mejoras al subir de nivel ---------- */
/* evolución lista: arma en nivel 8 + su pasiva y aún sin evolucionar */
N.evoReady=function(){var P=R.P,r=null;P.w.forEach(function(w){var E=N.EVO[w.id];if(!r&&E&&!w.ev&&w.lv>=8&&P.pas[E.p])r=w});return r};
N.chestRewards=function(n){var out=[],w=N.evoReady();if(w){out.push({k:"evo",id:w.id});n--}var fu=N.fusReady&&N.fusReady();if(fu&&n>0&&(!w||n>1)){out.push({k:"fus",a:fu.a,b:fu.b});n--}var pool=N.choices().filter(function(c){return c.k==="w"||c.k==="p"});for(var i=0;i<n;i++){if(pool.length){var c=pool.splice(Math.floor(Math.random()*pool.length),1)[0];out.push(c)}else out.push({k:"chips"})}return out};
N.applyEvo=function(id){var P=R.P;if(R.cnt)R.cnt.evo++;P.w.forEach(function(w){if(w.id===id){w.ev=true}});N.S.evo=N.S.evo||{};N.S.evo[id]=1;N.save();N.unlock("evolucion");if(Object.keys(N.S.evo).length>=5)N.unlock("evo5");if(Object.keys(N.S.evo).length>=15)N.unlock("evo15");burst(P.x,P.y-20,"#ffd23c",40);shake(5);R.flash=N.S.opts.flash?.3:0};
N.choices=function(){var P=R.P,o=[];P.w.forEach(function(w){if(w.lv<8)o.push({k:"w",id:w.id,lv:w.lv+1})});if(P.w.length<4&&!R.pk.fiel)N.EXTRA_W.forEach(function(id){if(!P.w.some(function(w){return w.id===id}))o.push({k:"w",id:id,lv:1,nw:1})});
 var np=Object.keys(P.pas).length;Object.keys(N.PASS).forEach(function(id){var l=P.pas[id]||0;if(id==="reg"&&!R.rk.heal)return;if(id==="poema"&&!(N.S.sec&&N.S.sec.poema))return;if(l<5&&(l>0||np<6))o.push({k:"p",id:id,lv:l+1})});
 for(var i=o.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=o[i];o[i]=o[j];o[j]=t}o=o.filter(function(c){return!(R.ban&&R.ban[c.k+c.id])});var out=o.slice(0,3);if(!out.length)out=[{k:"heal"},{k:"chips"}];return out};
N.applyChoice=function(c){var P=R.P;if(c.k==="w"){var w=null;P.w.forEach(function(q){if(q.id===c.id)w=q});if(w)w.lv++;else addWeapon(c.id)}else if(c.k==="p"){N.SEC.passive();P.pas[c.id]=(P.pas[c.id]||0)+1;if(c.id==="hp"){P.max+=20;P.hp+=20}}else if(c.k==="heal")P.hp=P.max;else if(c.k==="chips")R.chips+=30;
 R.choosing=false;P.inv=Math.max(P.inv,.8);if(P.lv>=25)N.unlock("nivel30")};
/* ---------- bucle de la partida ---------- */
N.update=function(dt){if(R&&R.coop)N.NET.tick(dt);if(R&&R.emT>0)R.emT-=dt;if(!R||R.paused||R.choosing)return;if(R.stop>0){R.stop--;return}if(R.slow>0){R.slow-=dt;dt*=.35}if(R.tstop>0)R.tstop-=dt;if(N.FX2)N.FX2.tick(dt);
 var P=R.P,M=mul();R.t+=dt;
 if(R.t>=(R.S.bossAt||600)&&!R.boss&&!R.won&&!R.bossCalled){R.bossCalled=1;N.BOSS.spawn(R.S.boss,false)}
 if(R.S.mini&&R.t>=300&&!R.miniCalled&&!R.boss&&!R.won){R.miniCalled=1;N.BOSS.spawn(R.S.mini,true)}
 if(R.inf&&!R.over)infTick(dt);if(N.SHOP)N.SHOP.trailTick(R,dt);if(N.LIFE){N.LIFE.tick(R,dt);N.LIFE.feet(R,dt)}if(R.ad)N.X.adaptTick(R,dt);
 N.BOSS.tick(dt);N.AI.tick(dt);N.SEC.tick(dt);if(P.roll>0)P.roll-=dt;if(P.rollCd>0)P.rollCd-=dt;
 if(R.t>=600&&!R.ach10){R.ach10=1;N.unlock("aguante");if(R.S.id==="metro")N.unlock("metro10")}
 if(!R.over&&!R.won)spawner(dt);
 /* eventos sorpresa */
 if(R.evN<R.evAt.length&&R.t>=R.evAt[R.evN]&&!R.boss&&(!N.RITMO||N.RITMO.libre(R,30))){var k=N.EVX?N.EVX.pick(R):pick(["apagon","hora","estampida","meteoros"]);R.ev={k:k,t:N.EVX&&N.EVX[k]?N.EVX[k].t:k==="hora"?30:k==="apagon"?18:12};R.evN++;R.evDone++;if(R.evDone>=10)N.unlock("evento");
  if(N.EVX&&N.EVX[k])N.EVX[k].start(R);else N.banner({apagon:"¡Apagón!",hora:"¡Hora feliz!",estampida:"¡Estampida!",meteoros:"¡Lluvia de meteoritos!"}[k],{apagon:"Oscuridad total: más bugs y más rápidos. Busca sus ojos rojos",hora:"Bugs dorados: más chips",estampida:"Viene una oleada",meteoros:"Esquiva los círculos"}[k]);SFX.play("aviso");
  if(k==="apagon")N.SEC.ev("apagonStart");if(k==="estampida"){var side=Math.random()<.5?-1:1,t0=pick(R.S.base.slice(0,2));for(var s=0;s<34;s++)spawn(t0,R.P.x+side*N.LW*.7,R.P.y-90+s*6,{stampede:-side})}}
 if(R.ev){R.ev.t-=dt;if(N.EVX&&N.EVX[R.ev.k]&&N.EVX[R.ev.k].tick)N.EVX[R.ev.k].tick(R,dt);if(R.ev.k==="meteoros"&&Math.random()<dt*1.6){var mx=P.x+rnd(-140,140),my=P.y+rnd(-90,90);tele({k:"circle",x:mx,y:my,r:20,d:.9,fn:function(z){boom(z.x,z.y,22,12,true)}})}if(R.ev&&R.ev.t<=0){if(R.ev.k==="apagon")N.SEC.ev("apagonEnd");if(N.EVX&&N.EVX[R.ev.k]&&N.EVX[R.ev.k].end)N.EVX[R.ev.k].end(R);R.ev=null}}
 /* héroe */
 var mv=N.move();if(R.inv>0)mv={x:-mv.x,y:-mv.y};if(R.tstop>0)mv={x:0,y:0};if(P.down){mv=R.coop?{x:mv.x*.3,y:mv.y*.3}:{x:0,y:0};P.inv=1}var sp=M.spd*(P.slow>0?.55:1)*(P.grab>0?.2:1);P.slow-=dt;P.grab-=dt;P.moving=Math.abs(mv.x)+Math.abs(mv.y)>.1;
 if(!R.over){N.MAP.move(P,mv.x*sp*dt,mv.y*sp*dt,5,3,P.fly);if(P.pull){N.MAP.move(P,P.pull.x*dt,P.pull.y*dt,5,3);P.pull.t-=dt;if(P.pull.t<=0)P.pull=null}}
 if(P.moving){var l=Math.hypot(mv.x,mv.y);P.mx=mv.x/l;P.my=mv.y/l;if(Math.abs(mv.x)>.15)P.face=mv.x>0?1:-1}
 P.inv-=dt;P.spc=Math.max(0,P.spc-dt);if(P.nitro>0)P.nitro-=dt;if(P.mist>0){P.mist-=dt;R.E.forEach(function(e){if(!e.boss&&!e.mini&&Math.hypot(e.x-P.x,e.y-P.y)<80)e.stun=Math.max(e.stun||0,.2)})}
 if(P.id==="nova"){if(P.moving)P.runT+=dt;if(P.runT>=4&&!P.bigStar){P.bigStar=1;spark(P.x,P.y-20,"#ffd23c",8)}}
 if(P.id==="bombo"){P.beatT-=dt;if(P.beatT<=0){P.beatT=6;bassPulse(70,10)}}
 if(P.fly)P.slow=0;if(P.ghost)P.ghost-=dt;if(P.anT>0)P.anT-=dt;else P.an=P.moving?"run":"idle";P.f=(P.f||0)+dt*(P.an==="run"?22:P.an==="spc"?9:8);
 if(P.pas.reg&&!R.pk.sed)P.hp=Math.min(P.max,P.hp+.15*P.pas.reg*R.rk.heal*dt);
 huntCheck(dt);if(P.id==="kumo"&&!P.shield){P.shT-=dt;if(P.shT<=0)P.shield=1}
 if(P.ring>0){P.ring-=dt;R.E.forEach(function(e){if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<52&&!(e.oh>0)){e.oh=.3;hitE(e,9,0,0,"#ffb02e")}});if(Math.random()<.6)spark(P.x+Math.cos(R.t*9)*50,P.y+Math.sin(R.t*9)*36,"#ffb02e",1)}
 if(P.turret){var T=P.turret;T.t-=dt;T.cd-=dt;if(T.cd<=0){var te=nearest(T.x,T.y,160);if(te){T.cd=.35;chain(T.x,T.y-10,10,1,te)}}if(T.t<=0)P.turret=null}
 if(P.decoy){P.decoy.t-=dt;if(P.decoy.t<=0)P.decoy=null}
 if(P.cloud>0){P.cloud-=dt;if(Math.random()<dt*10){var ce=R.E[Math.floor(Math.random()*R.E.length)];if(ce&&!ce.dead&&Math.hypot(ce.x-P.x,ce.y-P.y)<160){R.FX.push({bolt:1,x1:ce.x,y1:ce.y-90,x2:ce.x,y2:ce.y-6,t:.1,T:.1,c:"#ffd23c"});hitE(ce,14*M.dmg,0,0,"#ffd23c")}}}
 if(!R.over&&!P.down)P.w.forEach(function(w){fire(w,dt);if(w.fb)fire(w.fb,dt)});
 /* subir de nivel */
 if(P.xp>=P.xpN&&!R.over&&!R.won){P.xp-=P.xpN;P.lv++;P.xpN=xpNeed(P.lv);R.choosing=true;SFX.play("nivel");SFX.duck(true);burst(P.x,P.y-20,"#2cf5ff",24);N.levelUp(N.choices())}
 if(R.chestQ&&R.chestQ.length&&!R.choosing){var nq=R.chestQ.shift();if(R.cnt)R.cnt.chests++;R.choosing=true;SFX.duck(true);N.chestOpen(N.chestRewards(nq))}
 /* proyectiles del héroe */
 for(var i=R.B.length-1;i>=0;i--){var b=R.B[i];b.t+=dt;
  if(b.k==="boom"){if(b.t>.45){var bx=P.x-b.x,by=P.y-14-b.y,bl=Math.hypot(bx,by)||1;b.vx+=(bx/bl*520-b.vx)*dt*4;b.vy+=(by/bl*520-b.vy)*dt*4;if(bl<10&&b.t>.6){R.B.splice(i,1);continue}}}
  if((b.k==="home"||b.k==="chancla")){if(!b.tg||b.tg.dead)b.tg=nearest(b.x,b.y,200);if(b.k==="chancla"&&b.t>1.2){b.tg=null;var cx=P.x-b.x,cy=P.y-14-b.y,cl=Math.hypot(cx,cy)||1;b.vx+=(cx/cl*230-b.vx)*dt*6;b.vy+=(cy/cl*230-b.vy)*dt*6;if(cl<10){R.B.splice(i,1);continue}}
   else if(b.tg){var tx=b.tg.x-b.x,ty=b.tg.y-b.tg.h*.4-b.y,tl=Math.hypot(tx,ty)||1,spd=Math.hypot(b.vx,b.vy);b.vx+=(tx/tl*spd-b.vx)*dt*b.turn;b.vy+=(ty/tl*spd-b.vy)*dt*b.turn}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.t>b.life){R.B.splice(i,1);continue}
  for(var j=0;j<R.E.length;j++){var e=R.E[j];if(e.dead||e.under||b.hit.indexOf(e)>=0)continue;var rr=e.r+4;if((e.x-b.x)*(e.x-b.x)+(e.y-e.h*.4-b.y)*(e.y-e.h*.4-b.y)<rr*rr){var bl2=Math.hypot(b.vx,b.vy)||1;R.cw=b.wid||"especial";hitE(e,b.dmg,b.vx/bl2*(b.ctrlz?240:50),b.vy/bl2*(b.ctrlz?240:50),N.WEAP[b.spr]?N.WEAP[b.spr].col:"#ffd23c");b.hit.push(e);
    if(b.nova&&!(e.nv>0)){e.nv=.4;ring(e.x,e.y-8,18,"#ffd23c",.2);R.E.forEach(function(o4){if(o4!==e&&!o4.dead&&!o4.under&&Math.hypot(o4.x-e.x,o4.y-e.y)<20)hitE(o4,b.dmg*.45,0,0,"#ffd23c")})}
    if(b.ctrlz&&!e.boss&&!e.mini&&!e.elite&&e.max<40&&Math.random()<.1&&!e.dead){spark(e.x,e.y-8,"#2cf5ff",10);R.TX.push({x:e.x,y:e.y-20,v:"CTRL+Z",t:.7,c:"#2cf5ff"});kill(e)}
    if(b.jack&&e.dead&&Math.random()<.3)drop("chip",e.x,e.y,1);if(b.k==="boom"||b.spr==="perro")setTimeout((function(bb,ee){return function(){var ix=bb.hit.indexOf(ee);if(ix>=0)bb.hit.splice(ix,1)}})(b,e),300);
    if(b.k==="rico"&&b.bounce>0){b.bounce--;var ne=nearest(b.x,b.y,110,b.hit);if(ne){var nx=ne.x-b.x,ny=ne.y-ne.h*.4-b.y,nl=Math.hypot(nx,ny)||1;b.vx=nx/nl*200;b.vy=ny/nl*200;b.t=0;continue}}
    if(--b.pierce<=0){R.B.splice(i,1);break}}}}
 /* balas enemigas */
 var mpb=R.map;for(var q=R.EB.length-1;q>=0;q--){var eb=R.EB[q];if(R.tstop>0)continue;
  if(eb.home>0){eb.home-=dt;var hx=P.x-eb.x,hy=P.y-12-eb.y,hl=Math.hypot(hx,hy)||1,hs=Math.hypot(eb.vx,eb.vy);eb.vx+=(hx/hl*hs-eb.vx)*dt*1.8;eb.vy+=(hy/hl*hs-eb.vy)*dt*1.8}
  if(eb.bounce>0){var cb=R.cam,nx=eb.x+eb.vx*dt,ny=eb.y+eb.vy*dt;if(nx<cb.x+4||nx>cb.x+N.LW-4||(mpb&&mpb.cell(nx,eb.y+4)===1)){eb.vx*=-1;eb.bounce--}if(ny<cb.y+4||ny>cb.y+N.LH-4||(mpb&&mpb.cell(eb.x,ny+4)===1)){eb.vy*=-1;eb.bounce--}}
  eb.x+=eb.vx*dt;eb.y+=eb.vy*dt;eb.t-=dt;if(eb.t<=0){R.EB.splice(q,1);continue}if(mpb&&!eb.boss&&!(eb.bounce>0)&&mpb.cell(eb.x,eb.y+6)===1){spark(eb.x,eb.y,eb.c,3);R.EB.splice(q,1);continue}
  if(R.pwall&&R.Z.some(function(Z){return Z.wall&&Math.hypot(eb.x-Z.x,eb.y+6-Z.y)<Z.r+2})){spark(eb.x,eb.y,"#ff4fd8",3);R.EB.splice(q,1);continue}if(!eb.miss&&Math.hypot(eb.x-P.x,eb.y-(P.y-12))<eb.r+6){if(P.id==="glitchy"&&Math.random()<.15){eb.miss=1;spark(eb.x,eb.y,"#3dff7a",4);continue}hurt(eb.dmg,"bala");R.EB.splice(q,1)}}
 /* zonas y avisos */
 for(var z=R.Z.length-1;z>=0;z--){var Z=R.Z[z];Z.t+=dt;if(Z.tele){if(Z.t>=Z.d){R.Z.splice(z,1);Z.fn&&Z.fn(Z)}continue}
  if(Z.t>=Z.d){R.Z.splice(z,1);continue}Z.tick-=dt;if(Z.tick<=0){Z.tick=.3;R.cw=Z.wid||"especial";R.E.forEach(function(e){if(!e.dead&&!e.under&&Math.hypot(e.x-Z.x,e.y-Z.y)<Z.r+e.r){var zq=1;/* a los grandes les caen muchas lumbres encima al mismo tiempo: de la cuarta en adelante pegan a un quinto */if((e.boss||e.mini||e.dummy)&&Z.k==="fire"){var fg=e._fg;if(!fg||fg.t<=R.t)fg=e._fg={t:R.t+.29,n:0};if(++fg.n>3)zq=.2}hitE(e,Z.dmg*zq,0,0,Z.c);if(Z.k==="paint"){e.slow=.6;e.painted=.6}}})}}
 /* enemigos */
 enemies(dt);
 /* recoger */
 var mr=M.mag;for(var g=R.G.length-1;g>=0;g--){var gm=R.G[g];gm.t+=dt;var gx=P.x-gm.x,gy=P.y-8-gm.y,gd=Math.hypot(gx,gy);if(gm.fly||gd<mr){gm.fly=1;var s2=160+gm.t*60;gm.x+=gx/(gd||1)*s2*dt;gm.y+=gy/(gd||1)*s2*dt}if(gd<9){collect(gm);R.G.splice(g,1)}}
 /* partículas y textos */
 for(var f=R.FX.length-1;f>=0;f--){var F=R.FX[f];F.t-=dt;if(F.t<=0){R.FX.splice(f,1);continue}if(F.vx!=null){F.x+=F.vx*dt;F.y+=F.vy*dt;F.vy+=(F.g||0)*dt;F.vx*=.96}}
 for(var x=R.TX.length-1;x>=0;x--){var X=R.TX[x];X.t-=dt;if(X.vy==null){var nm=typeof X.v==="number";X.vy=nm?-72-Math.random()*16:-30;X.vx=nm?(Math.random()-.5)*26:0;X.g=nm?125:0}X.vy+=X.g*dt;X.x+=X.vx*dt;X.y+=X.vy*dt;if(X.t<=0)R.TX.splice(x,1)}
 R.shake*=Math.pow(.02,dt);if(R.flash>0)R.flash-=dt;
 /* cámara suave */
 var tcx=P.x-N.LW/2,tcy=P.y-14-N.LH/2;if(N.ANIM){var la=N.ANIM.look(P,dt);tcx+=la[0];tcy+=la[1]}R.cam.x+=(tcx-R.cam.x)*Math.min(1,dt*8);R.cam.y+=(tcy-R.cam.y)*Math.min(1,dt*8);
 var mp=R.map;if(mp){R.cam.x=mp.W<=N.LW?(mp.W-N.LW)/2:Math.max(0,Math.min(mp.W-N.LW,R.cam.x));R.cam.y=mp.H<=N.LH?(mp.H-N.LH)/2:Math.max(0,Math.min(mp.H-N.LH,R.cam.y));N.MAP.flow(P.x,P.y);world(dt)}};
/* ---------- mundo: emisores, partículas de ambiente y trenes ---------- */
function world(dt){var mp=R.map,c=R.cam,LW=N.LW,LH=N.LH,A=mp.amb||{},i;
 for(i=0;i<mp.emit.length;i++){var em=mp.emit[i];if(em.x<c.x-30||em.x>c.x+LW+30||em.y<c.y-30||em.y>c.y+LH+60)continue;
  if(em.k==="vapor"){if(Math.random()<dt*5)R.FX.push({x:em.x+rnd(-3,3),y:em.y,vx:rnd(-4,4),vy:rnd(-16,-9),t:rnd(.9,1.5),T:1.5,c:"#9a94c0",g:-2,sz:2,soft:1})}
  else if(em.k==="agua"){if(Math.random()<dt*24)R.FX.push({x:em.x+rnd(-2,2),y:em.y,vx:rnd(-16,16),vy:rnd(-34,-14),t:.55,T:.55,c:"#bfe8ff",g:110,sz:1})}
  else if(em.k==="chispas"){if(Math.random()<dt*3){var sx=em.x+rnd(-300,300),sy=em.y+rnd(-200,200);for(var q2=0;q2<5;q2++)R.FX.push({x:sx,y:sy,vx:rnd(-60,60),vy:rnd(-70,-10),t:.35,T:.35,c:"#fff36b",g:180,sz:1})}}
  else if(em.k==="bits"){if(Math.random()<dt*6)R.FX.push({x:em.x+rnd(-160,160),y:em.y+rnd(-90,90),vx:0,vy:-14,t:1.2,T:1.2,c:Math.random()<.5?"#3dff7a":"#ff4fd8",g:0,sz:1,soft:1})}}
 var am=R.amb;if(am.length<90){if(A.rain&&Math.random()<dt*80)am.push({k:"r",x:rnd(0,LW+60),y:-8,vx:-40,vy:rnd(250,320),t:2});
  if(A.confeti&&Math.random()<dt*4)am.push({k:"c",x:rnd(0,LW),y:-4,vx:rnd(-8,8),vy:rnd(14,26),t:12,c:pick(["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#ff7a3d"])});
  if(A.wind&&Math.random()<dt*5)am.push({k:"w",x:-30,y:rnd(0,LH),vx:rnd(220,320),vy:rnd(-6,6),t:3});
  if(A.dust&&Math.random()<dt*6)am.push({k:"d",x:rnd(0,LW),y:rnd(0,LH),vx:rnd(-4,4),vy:rnd(-5,-1),t:rnd(3,6)});
  if(A.bits&&Math.random()<dt*8)am.push({k:"b",x:rnd(0,LW),y:LH+4,vx:0,vy:rnd(-30,-14),t:8,c:Math.random()<.6?"#3dff7a":"#ff4fd8"})}
 for(i=am.length-1;i>=0;i--){var a=am[i];a.t-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;if(a.k==="c")a.vx+=Math.sin(R.t*3+i)*6*dt;if(a.t<=0||a.y>LH+10||a.x>LW+40||a.y<-20){if(a.k==="r"&&Math.random()<.3)R.FX.push({ring:1,x:c.x+a.x,y:c.y+Math.min(LH-2,a.y),r:2,t:.2,T:.2,c:"#a8b8ff"});am.splice(i,1)}}
 /* bandas transportadoras: arrastran al héroe y a los bugs que caminan */
 if(mp.belts){var Pb=R.P;mp.belts.forEach(function(b){if(Pb.x>b.x&&Pb.x<b.x+b.w&&Pb.y>b.y&&Pb.y<b.y+b.h)N.MAP.move(Pb,b.dx*dt,b.dy*dt,5,3);R.E.forEach(function(e){if(!e.dead&&!e.boss&&!isFly(e)&&e.x>b.x&&e.x<b.x+b.w&&e.y>b.y&&e.y<b.y+b.h){e.x+=b.dx*dt;e.y+=b.dy*dt}})})}
 /* planta eléctrica: el piso se electrifica por zonas cada rato */
 if(mp.zap&&!R.won&&!R.over){R.zapT=(R.zapT==null?28:R.zapT)-dt;if(R.zapT<=0){R.zapT=24+Math.random()*10;var Pz=R.P,sz=48,x0=Math.floor(Pz.x/sz)*sz-sz*3,y0=Math.floor(Pz.y/sz)*sz-sz*2,par=Math.random()<.5?0:1;R.HZ=R.HZ||[];for(var zi=0;zi<7;zi++)for(var zj=0;zj<5;zj++)if((zi+zj)%2===par)R.HZ.push({k:"tile",x:x0+zi*sz,y:y0+zj*sz,w:sz,h:sz,warm:1.4,t:.8,dmg:10,hit:false});N.banner("¡Sobrecarga!","El piso se electrifica: busca los cuadros apagados");SFX.play("aviso");N.SEC.ev("zap");R.zapEndT=R.t+2.4}if(R.zapEndT&&R.t>=R.zapEndT){R.zapEndT=0;N.SEC.ev("zapEnd")}}
 /* trenes del metro: aviso y luego pasan arrasando con todo en la vía */
 if(mp.hz.length&&!R.won&&!R.over){R.trainT-=dt;if(R.trainT<=0&&!R.train){var ln=pick(mp.hz),dir=Math.random()<.5?1:-1;R.train={lane:ln,dir:dir,x:dir>0?-560:mp.W+40,warn:2.4,hit:false};tele({k:"band",y0:ln.y0,y1:ln.y1,d:2.4});SFX.play("aviso");N.banner("¡Viene el tren!","Sal de las vías: arrasa con todo");R.trainT=38+Math.random()*16}}
 if(R.train){var T=R.train;T.warn-=dt;if(T.warn<=0){if(!T.go){T.go=1;SFX.play("woosh");SFX.play("silbato");shake(4)}T.x+=T.dir*1500*dt;var x0=T.x,x1=T.x+520,P=R.P;
   if(!T.hit&&P.y>T.lane.y0+6&&P.y<T.lane.y1+4&&P.x>x0&&P.x<x1){T.hit=true;hurt(28,"tren");N.MAP.move(P,0,P.y<(T.lane.y0+T.lane.y1)/2?-60:60,5,3)}
   R.E.forEach(function(e){if(!e.dead&&e.y>T.lane.y0+6&&e.y<T.lane.y1+4&&e.x>x0&&e.x<x1&&!e.trainHit){e.trainHit=1;if(e.boss)hitE(e,R.boss?R.boss.max*.04:200);else hitE(e,999,T.dir*300,0,"#ff8a1f")}});
   if((T.dir>0&&T.x>mp.W+40)||(T.dir<0&&T.x<-600)){R.train=null;R.E.forEach(function(e){e.trainHit=0})}}}}
/* ---------- comportamiento de enemigos ---------- */
var GRID={};function gkey(x,y){return(Math.floor(x/24))+","+(Math.floor(y/24))}
function enemies(dt){var mp=R.map,P=R.P,i,e,tgx=P.decoy?P.decoy.x:P.x,tgy=P.decoy?P.decoy.y:P.y;GRID={};
 for(i=0;i<R.E.length;i++){e=R.E[i];if(e.dead)continue;var k=gkey(e.x,e.y);(GRID[k]||(GRID[k]=[])).push(e)}
 for(i=R.E.length-1;i>=0;i--){e=R.E[i];if(e.dead){R.E.splice(i,1);continue}
  e.f+=dt*6;e.fl-=dt;e.oh=(e.oh||0)-dt;e.sh=(e.sh||0)-dt;e.tt-=dt;if(e.life!=null){e.life-=dt;if(e.life<=0){e.dead=1;continue}}
  var tpp=R.shared&&N.SH?N.SH.tgt(e,tgx,tgy):null,dx=(tpp?tpp[0]:tgx)-e.x,dy=(tpp?tpp[1]:tgy)-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,sp=e.spd*(N.DIF&&!e.boss&&!e.mini?N.DIF.vel():1)*(e.slow>0?.55:1)*(R.ev&&R.ev.k==="apagon"?1.15:1);e.slow=(e.slow||0)-dt;var fly=isFly(e),ox=e.x,oy=e.y;
  var sr=!e.boss&&!e.mini&&!P.decoy?N.AI.steer(e,dt,ux,uy,d):null;if(sr){ux=sr[0];uy=sr[1]}
  else if(mp&&!fly&&d>28&&!P.decoy){var fd=N.MAP.dir(e.x,e.y);if(fd){ux=fd[0];uy=fd[1]}}
  if(d>Math.max(N.LW,N.LH)*1.3&&!e.boss&&!e.elite&&e.beh!=="spawner"&&!e.stampede){var p=around(Math.max(N.LW,N.LH)*.6);e.x=p[0];e.y=p[1];continue}
  if(e.stun>0){e.stun-=dt;e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=.85;e.ky*=.85;continue}
  if(e.fear>0){e.fear-=dt;e.x-=ux*sp*1.2*dt;e.y-=uy*sp*1.2*dt;continue}
  if(e.boss||e.mini){N.BOSS.ai(e,dt)}
  else if(N.DIF&&N.DIF.zarpa(e,d,ux,uy,dt,sp)){}
  else if(e.stampede){e.x+=e.stampede*150*dt;e.life=e.life==null?6:e.life}
  else switch(e.beh){
   case"chase":case"rata":e.x+=ux*sp*dt;e.y+=uy*sp*dt;break;
   case"swarm":e.x+=(ux-uy*Math.sin(R.t*4+e.tt)*.8)*sp*dt;e.y+=(uy+ux*Math.sin(R.t*4+e.tt)*.8)*sp*dt;break;
   case"tank":case"eater":if(e.beh==="eater"&&(e.eat||0)<5&&(e.eatT=(e.eatT||0)-dt)<=0){var food=null,fd=120*120;for(var j=0;j<R.E.length;j++){var o=R.E[j];if(o===e||o.dead||o.boss||o.mini||o.elite||o.gold||o.ally||o.beh==="eater")continue;var od=dist2(o,e);if(od<fd){fd=od;food=o}}
     if(food&&fd<d*d){var fx=food.x-e.x,fy=food.y-e.y,fl=Math.hypot(fx,fy)||1;e.x+=fx/fl*sp*1.3*dt;e.y+=fy/fl*sp*1.3*dt;if(fl<e.r+food.r){food.dead=1;e.eatT=1.5;e.xp+=food.xp||1;e.eat=(e.eat||0)+1;e.hp+=20;e.max+=20;e.sc=Math.min(2,1+e.eat*.15);e.r+=1;burst(food.x,food.y,"#7a3cff",8);if(e.eat>=5&&!e.trg){e.trg=1;e.mod="gigante"}}break}}
    e.x+=ux*sp*dt;e.y+=uy*sp*dt;break;
   case"shooter":if(d>90){e.x+=ux*sp*dt;e.y+=uy*sp*dt}else if(d<60){e.x-=ux*sp*dt;e.y-=uy*sp*dt}if(e.tt<=0){if(e.st==="tele"){e.st="";e.tt=2.4;shoot(e,80,6,e.t==="jarrito"?"#c0306a":"#d6ff3d");if(e.t==="carta"&&Math.random()<.3)R.E.forEach(function(q){if(!q.dead&&dist2(q,e)<3600)q.hp=Math.min(q.max,q.hp+5)})}else{e.st="tele";e.tt=.6}}break;
   case"charger":case"dasher":if(e.dash>0){e.dash-=dt;e.x+=e.dvx*dt;e.y+=e.dvy*dt;if(e.dash<=0){e.st="";e.tt=e.beh==="dasher"?1.4:2.2}}
    else if(e.st==="tele"){if(e.tt<=0){e.dash=e.beh==="dasher"?.35:.55;var s3=e.beh==="dasher"?250:240;e.dvx=e.ax*s3;e.dvy=e.ay*s3}}
    else{if(e.beh==="charger"){e.x+=ux*sp*dt;e.y+=uy*sp*dt}if(e.tt<=0&&d<150){e.st="tele";e.tt=e.beh==="dasher"?.5:.8;e.ax=ux;e.ay=uy}}break;
   case"masa":e.x+=ux*sp*dt;e.y+=uy*sp*dt;e.pd=(e.pd==null?1.2:e.pd)-dt;if(e.pd<=0){e.pd=1.3;(R.HZ||(R.HZ=[])).push({k:"pool",x:e.x,y:e.y,r:12,t:3.5,d:3.5,dmg:0,c:"#e8d8a0",slow:1,cd:0})}break;
   case"bomber":if(e.st==="tele"){if(e.tt<=0){boom(e.x,e.y,32,e.dmg,true);if(e.t==="probeta")(R.HZ||(R.HZ=[])).push({k:"pool",x:e.x,y:e.y,r:22,t:4,d:4,dmg:4,c:"#b45aff",cd:0});e.dead=1}}else{e.x+=ux*sp*dt;e.y+=uy*sp*dt;if(d<28){e.st="tele";e.tt=.9;tele({k:"circle",x:e.x,y:e.y,r:32,d:.9})}}break;
   case"split":e.x+=ux*sp*dt;e.y+=uy*sp*dt;break;
   case"teleport":e.x+=ux*sp*dt;e.y+=uy*sp*dt;if(e.tt<=0){if(e.st==="tele"){e.st="";e.tt=3.8;var a=Math.random()*TAU;e.x=P.x+Math.cos(a)*72;e.y=P.y+Math.sin(a)*50;spark(e.x,e.y-8,"#d9c8ff",8)}else{e.st="tele";e.tt=.5}}break;
   case"healer":if(d<110){e.x-=ux*sp*dt;e.y-=uy*sp*dt}else{e.x+=ux*sp*.4*dt;e.y+=uy*sp*.4*dt}if(e.tt<=0){e.tt=3;R.E.forEach(function(q){if(!q.dead&&q!==e&&!q.boss&&dist2(q,e)<3600){q.hp=Math.min(q.max,q.hp+10);spark(q.x,q.y-10,"#3dff7a",2)}});ring(e.x,e.y-6,60,"#3dff7a",.4)}break;
   case"spawner":if(e.tt<=0){e.tt=4;e.kids=(e.kids||[]).filter(function(q){return!q.dead});if(e.kids.length<6)for(var n=0;n<2;n++){var kid=spawn(e.t==="fragmento"?pick(pool().filter(function(q){return q!=="fragmento"&&q!=="nido"})):"bitito",e.x+rnd(-10,10),e.y+8);if(kid){kid.xp=Math.ceil(kid.xp*.3);e.kids.push(kid)}}}break;
   case"shielder":e.x+=ux*sp*dt;e.y+=uy*sp*dt;R.E.forEach(function(q){if(!q.dead&&q!==e&&dist2(q,e)<3600)q.sh=.3});break;
   case"burrow":if(e.under){if(e.st==="tele"){if(e.tt<=0){e.under=0;e.st="";e.tt=2.6;spark(e.x,e.y,"#8a7a6a",10);if(d<13)hurt(e.dmg,e)}}else{e.x+=ux*sp*.8*dt;e.y+=uy*sp*.8*dt;if(d<24&&e.tt<=0){e.st="tele";e.tt=.55}}}else if(e.tt<=0){e.under=1;e.tt=1.8}break;
   case"slasher":if(d>38){e.x+=ux*sp*dt;e.y+=uy*sp*dt}if(e.tt<=0){if(e.st==="tele"){e.st="";e.tt=2.2;ring(e.x,e.y-8,44,"#9b5cff",.2);if(d<46)hurt(e.dmg,e)}else if(d<50){e.st="tele";e.tt=.6}}break;
   case"treasure":e.x-=ux*sp*dt;e.y-=uy*sp*dt;e.life=e.life==null?15:e.life;break;
   case"sapper":e.x+=ux*sp*dt;e.y+=uy*sp*dt;for(var gi=R.G.length-1;gi>=0;gi--){var gg=R.G[gi];if(gg.k!=="gem"||gg.fly)continue;var gx=e.x-gg.x,gy=e.y-gg.y,gd=Math.hypot(gx,gy);if(gd<80){if(gd>1){gg.x+=gx/gd*60*dt;gg.y+=gy/gd*60*dt}if(gd<8)R.G.splice(gi,1)}}break;
   case"bouncer":if(!e.vx){e.vx=(Math.random()<.5?-1:1)*sp;e.vy=(Math.random()<.5?-1:1)*sp}e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.x<R.cam.x+8||e.x>R.cam.x+N.LW-8)e.vx*=-1;if(e.y<R.cam.y+16||e.y>R.cam.y+N.LH-4)e.vy*=-1;break;
   case"ambush":if(e.st==="go"){e.x+=ux*sp*2.2*dt;e.y+=uy*sp*2.2*dt;if(e.tt<=0)e.st=""}else if(e.st==="tele"){if(e.tt<=0){e.st="go";e.tt=2}}else if(d<46){e.st="tele";e.tt=.35}break;
   case"balloon":e.x+=ux*sp*dt;e.y+=uy*sp*dt;if(d<22){e.st="tele";if(e.tt<=0&&!e.pop){e.pop=1;e.tt=.5}else if(e.pop&&e.tt<=0)kill(e)}break;
   case"swoop":if(e.dash>0){e.dash-=dt;e.x+=e.dvx*dt;e.y+=e.dvy*dt}else if(e.st==="tele"){if(e.tt<=0){e.st="";e.dash=.5;e.dvx=(e.ax-e.x)*2;e.dvy=(e.ay-e.y)*2;e.tt=2.5}}else{var oa=R.t*1.5+e.tt;e.x+=((P.x+Math.cos(oa)*90)-e.x)*dt*1.5;e.y+=((P.y+Math.sin(oa)*60)-e.y)*dt*1.5;if(e.tt<=0){e.st="tele";e.tt=.6;e.ax=P.x;e.ay=P.y;tele({k:"circle",x:P.x,y:P.y,r:10,d:.6})}}break;
   case"roller":if(e.roll>0){e.roll-=dt;e.x+=e.rvx*dt;e.y+=e.rvy*dt}else if(e.st==="tele"){if(e.tt<=0){e.st="";e.roll=1.6;e.tt=1.5}}else if(e.tt<=0&&(Math.abs(dx)<10||Math.abs(dy)<10)&&d<170){e.st="tele";e.tt=.5;e.rvx=Math.abs(dy)<10?Math.sign(dx)*150:0;e.rvy=Math.abs(dx)<10?Math.sign(dy)*150:0;tele({k:"line",x:e.x,y:e.y,a:Math.atan2(e.rvy,e.rvx),len:170,w:14,d:.5})}break;
   case"grabber":e.x+=ux*sp*dt;e.y+=uy*sp*dt;if(d<14&&!(P.grab>0)){P.grab=1.4;SFX.play("aviso");spark(P.x,P.y-12,"#eef2ff",10)}break;
   case"spinner":e.spin=(e.spin||0)+dt*(3+(e.max-e.hp)/e.max*6);if(d<26&&P.inv<=0)hurt(e.dmg,e);break;
   case"patrol":if(e.cx==null){e.cx=e.x;e.cy=e.y}e.pa=(e.pa||0)+dt*.7;e.x=e.cx+Math.cos(e.pa)*70;e.y=e.cy+Math.sin(e.pa)*45;break;
   case"puller":e.x+=ux*sp*dt;e.y+=uy*sp*dt;if(e.tt<=0){if(e.st==="tele"){e.st="";e.tt=4;P.pull={x:-ux*90,y:-uy*90,t:1}}else if(d<140){e.st="tele";e.tt=.6}}break;
   case"blocker":break;
   case"replicator":e.x+=ux*sp*dt;e.y+=uy*sp*dt;if(e.tt<=0){if(e.st==="tele"){e.st="";e.tt=4;var cntS=0;R.E.forEach(function(q){if(q.t==="spam"||q.t==="nanobot")cntS++});if(cntS<40){var cp=spawn(e.t==="nanobot"?"nanobot":"spam",e.x+6,e.y+4);if(cp)cp.xp=0}}else{e.st="tele";e.tt=.5}}break;
   case"turret":e.sa=(e.sa||0)+dt*2;if(e.tt<=0){e.tt=.28;var ta=e.sa;R.EB.push({x:e.x,y:e.y-10,vx:Math.cos(ta)*55,vy:Math.sin(ta)*55,r:2.5,dmg:5,t:4,c:pick(["#ff4fd8","#ffd23c","#2cf5ff","#3dff7a"])})}break;
   default:e.x+=ux*sp*dt;e.y+=uy*sp*dt}
  if(e.elite&&!e.boss&&!e.mini)N.BOSS.elite(e,dt);
  if(e.mod==="magnetico")R.G.forEach(function(gm){if(gm.k==="gem"&&!gm.fly){var mx=e.x-gm.x,my=e.y-gm.y,md=Math.hypot(mx,my);if(md<70&&md>1){/* encima del imán ya no se jala: 0/0 dejaba la gema sin lugar y congelaba el juego */gm.x+=mx/md*40*dt;gm.y+=my/md*40*dt}}});
  if(e.mod==="dorado"){e.x-=ux*sp*.8*dt;e.y-=uy*sp*.8*dt}
  /* empuje y separación */
  e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=Math.pow(.0005,dt);e.ky*=Math.pow(.0005,dt);
  if(!e.boss&&!e.under){var gx2=Math.floor(e.x/24),gy2=Math.floor(e.y/24);for(var ax=-1;ax<=1;ax++)for(var ay=-1;ay<=1;ay++){var cell=GRID[(gx2+ax)+","+(gy2+ay)];if(!cell)continue;for(var c=0;c<cell.length;c++){var o2=cell[c];if(o2===e||o2.boss)continue;var sx=e.x-o2.x,sy=e.y-o2.y,sd=sx*sx+sy*sy,mn=(e.r+o2.r)*.8;if(sd<mn*mn&&sd>.01){var s4=Math.sqrt(sd),push=(mn-s4)*.5;e.x+=sx/s4*push;e.y+=sy/s4*push}}}}
  /* paredes: deslizar */
  if(mp&&!fly){var bw=e.boss?8:4,bh=e.boss?4:2;if(mp.box(e.x,e.y,bw,bh)){if(!mp.box(e.x,oy,bw,bh))e.y=oy;else if(!mp.box(ox,e.y,bw,bh))e.x=ox;else{e.x=ox;e.y=oy;if(mp.box(e.x,e.y,bw,bh))N.MAP.unstick(e)}if(e.roll>0)e.roll=0;if(e.dash>0&&!e.boss)e.dash=0;e.kx*=.3;e.ky*=.3}}
  /* contacto */
  if(e.ally>0){e.ally-=dt;var foe=null,fd2=1e9;for(var ai=0;ai<R.E.length;ai++){var o3=R.E[ai];if(o3===e||o3.dead||o3.ally>0||o3.under)continue;var d3=dist2(o3,e);if(d3<fd2){fd2=d3;foe=o3}}if(foe){var fx=foe.x-e.x,fy=foe.y-e.y,fl=Math.hypot(fx,fy)||1;e.x=ox+fx/fl*Math.max(50,e.spd)*1.2*dt;e.y=oy+fy/fl*Math.max(50,e.spd)*1.2*dt;if(fl<e.r+foe.r+4&&!(e.oh>0)){e.oh=.4;foe.hackedBy=1;hitE(foe,12*mul().dmg,fx/fl*60,fy/fl*60,"#2cf5ff")}}continue}
  if(!e.under&&e.dmg>0&&e.beh!=="spinner"&&Math.abs(P.x-e.x)<e.r+6&&Math.abs(P.y-e.y)<e.r+6&&e.beh!=="healer"){if(P.nitro>0){if(!(e.oh>0)){e.oh=.35;hitE(e,22*mul().dmg,(e.x-P.x)*8,(e.y-P.y)*8,"#ffb02e");shake(1)}}else hurt(e.dmg,e)}}}
/* ---------- dibujo ---------- */
/* hoyo de luz: cinco escalones con borde tramado, en pixeles enteros */
var HOYO={};function hoyo(r){var k=HOYO[r];if(k)return k;var c=document.createElement("canvas"),d=r*2+2;c.width=c.height=d;var g=c.getContext("2d"),im=g.createImageData(d,d),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],E=[1,.92,.74,.5,.24,0],x,y;for(y=0;y<d;y++)for(x=0;x<d;x++){var a=(x-r)/r,b=(y-r)/r*1.06,q=Math.sqrt(a*a+b*b),z=q<.38?0:q<.58?1+(q-.38)*5:q<1?2+(q-.58)/.42*3:5,n=Math.floor(z),f=z-n;if(f>.78&&B[(y&3)*4+(x&3)]/16<(f-.78)/.22)n++;im.data[(y*d+x)*4+3]=255*E[Math.min(5,n)]}g.putImageData(im,0,0);return HOYO[r]=c}
N.HOYO=hoyo;
N.render=function(t){var g=N.g,LW=N.LW,LH=N.LH;if(!R)return;var P=R.P,sk=R.shake,cm=N.MOT?N.MOT.cam(R):[Math.round(R.cam.x),Math.round(R.cam.y)],cx=cm[0]+Math.round((Math.random()-.5)*sk*2),cy=cm[1]+Math.round((Math.random()-.5)*sk*2),L=[],LZ=N.LUZ&&N.LUZ.activa()&&!(R.ev&&R.ev.k==="apagon")?N.LUZ:null;if(LZ)LZ.cola.length=0;
 var mp=R.map,props=[];
 if(mp){g.fillStyle="#0b0820";g.fillRect(0,0,LW,LH);if(mp.par)mp.par(g,cx,cy,LW,LH,t);g.save();g.translate(-cx,-cy);var fsx=Math.max(0,cx),fsy=Math.max(0,cy),fsw=Math.min(mp.W,cx+LW)-fsx,fsh=Math.min(mp.H,cy+LH)-fsy;if(fsw>0&&fsh>0)g.drawImage(mp.floor,fsx,fsy,fsw,fsh,fsx,fsy,fsw,fsh);
  if(mp.belts)mp.belts.forEach(function(b){if(b.x>cx+LW||b.y>cy+LH||b.x+b.w<cx||b.y+b.h<cy)return;g.fillStyle="rgba(255,210,60,.35)";var hzB=b.w>b.h,ph=((t*(b.dx||b.dy)*.6)%16+16)%16;if(hzB){for(var k=b.x+ph;k<b.x+b.w-6;k+=16){var dir=b.dx>0?1:-1;for(var j=0;j<3;j++)g.fillRect(Math.round(k+(dir>0?j:-j)),Math.round(b.y+b.h/2-3+j),1,1),g.fillRect(Math.round(k+(dir>0?j:-j)),Math.round(b.y+b.h/2+3-j),1,1)}}else{for(var k2=b.y+ph;k2<b.y+b.h-6;k2+=16){var dir2=b.dy>0?1:-1;for(var j2=0;j2<3;j2++)g.fillRect(Math.round(b.x+b.w/2-3+j2),Math.round(k2+(dir2>0?j2:-j2)),1,1),g.fillRect(Math.round(b.x+b.w/2+3-j2),Math.round(k2+(dir2>0?j2:-j2)),1,1)}}});
  mp.water.forEach(function(w){if(w.x<cx-40||w.x>cx+LW+40||w.y<cy-20||w.y>cy+LH+20)return;var ph=(t*(w.f?14:5)+w.x)%(w.w*2);g.fillStyle="rgba(255,255,255,.28)";g.fillRect(Math.round(w.x-w.w+ph),Math.round(w.y-1),3,1);g.fillStyle=hexA(w.c,.35);g.fillRect(Math.round(w.x-w.w*.6+((ph*1.7)%(w.w*1.2))),Math.round(w.y+1),4,1)})}
 else{var tl=N.tile(R.si),pat=g.createPattern(tl,"repeat");g.save();g.translate(-cx,-cy);g.fillStyle=pat;g.fillRect(cx,cy,LW,LH);
 var c0x=Math.floor(cx/160)-1,c0y=Math.floor(cy/160)-1,c1x=Math.floor((cx+LW)/160)+1,c1y=Math.floor((cy+LH)/160)+1;
 for(var ix=c0x;ix<=c1x;ix++)for(var iy=c0y;iy<=c1y;iy++)N.cellProps(R.si,ix,iy).forEach(function(p){if(p.deco)deco(g,p,t);else props.push(p)})}
 /* zonas y avisos */
 if(N.VIDA&&mp)N.VIDA.piso(g,R,t,cx,cy,LW,LH);
 R.Z.forEach(function(z){if(N.VFX&&N.VFX.zona(g,z,t,L))return;if(z.tele){var k=Math.min(1,z.t/z.d),bl=Math.floor(t*12)%2;g.strokeStyle=bl?"#ff3d4d":"#ff8a8a";g.fillStyle="rgba(255,61,77,"+(.1+k*.25)+")";
   if(z.k==="circle"){g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.55,0,0,TAU);g.fill();if(N.S.opts.pat){g.save();g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.55,0,0,TAU);g.clip();g.translate(z.x,z.y);N.X.hatch(g,t);g.restore();ST.txt(g,"!",Math.round(z.x)-1,Math.round(z.y)-2,bl?"#ffffff":"#ff3d4d")}g.beginPath();g.ellipse(z.x,z.y,z.r*k,z.r*.55*k,0,0,TAU);g.stroke()}
   if(z.hunt){var cr=Math.round(z.r*(1.6-k*.6));g.strokeStyle=bl?"#ffffff":"#ff3d4d";g.beginPath();g.ellipse(z.x,z.y,cr,cr*.55,0,0,TAU);g.stroke();g.fillStyle=bl?"#ffffff":"#ff3d4d";g.fillRect(Math.round(z.x)-cr-4,Math.round(z.y),8,1);g.fillRect(Math.round(z.x)+cr-4,Math.round(z.y),8,1);g.fillRect(Math.round(z.x),Math.round(z.y-cr*.55)-4,1,8);g.fillRect(Math.round(z.x),Math.round(z.y+cr*.55)-4,1,8)}
   else if(z.k==="line"){g.save();g.translate(z.x,z.y);g.rotate(z.a);g.fillRect(0,-z.w/2,z.len,z.w);if(N.S.opts.pat){g.save();g.beginPath();g.rect(0,-z.w/2,z.len,z.w);g.clip();N.X.hatch(g,t);g.restore()}g.fillStyle="rgba(255,255,255,.4)";g.fillRect(0,-1,z.len*k,2);g.restore()}
   else if(z.k==="square"){g.strokeStyle=z.c;g.strokeRect(Math.round(z.x-z.r)+.5,Math.round(z.y-z.r)+.5,z.r*2,z.r*2)}
   else if(z.k==="band"){g.fillStyle="rgba(255,61,77,"+(.12+k*.22)*(bl?1:.6)+")";g.fillRect(cx,z.y0,LW,z.y1-z.y0);g.fillStyle=bl?"#ff3d4d":"#ffd23c";for(var bx=Math.floor(cx/24)*24;bx<cx+LW;bx+=24){g.fillRect(bx,z.y0+2,12,3);g.fillRect(bx+12,z.y1-5,12,3)}}}
  else{var a=1-z.t/z.d;g.globalAlpha=Math.min(1,a*2)*.8;g.fillStyle=z.c;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.55,0,0,TAU);g.fill();if(z.k==="fire"&&Math.random()<.3)R.FX.push({x:z.x+rnd(-4,4),y:z.y,vx:0,vy:-30,t:.3,T:.3,c:"#ffd23c",g:0,sz:1});g.globalAlpha=1;if(z.k==="fire")L.push([z.x,z.y,14,z.c,.18])}});
 if(N.BOSS&&N.BOSS.piso)N.BOSS.piso(g,t);
 /* gemas y premios */
 if(N.MAP.drawAnims)N.MAP.drawAnims(g,t);if(N.LIFE)N.LIFE.drawFeet(g,R);if(N.SHOP)N.SHOP.trailDraw(g,R);
 R.G.forEach(function(q){var y=q.y+Math.round(Math.sin(t*5+q.x)*1.4);if(q.x<cx-20||q.x>cx+LW+20||q.y<cy-20||q.y>cy+LH+20)return;if(N.REC&&N.REC.pinta(g,q.k,q.x,y,t,q)){var zl=N.REC.LZ[q.k];if(zl)L.push([q.x,y-6,zl[1],zl[0],zl[2]]);return}if(N.VFX&&N.VFX.pick(g,q,y,t))return;if(q.k==="gem"){var cc=q.v>=25?"#ff4fd8":q.v>=5?"#3dff7a":"#2cf5ff",s=q.v>=25?2:1;g.fillStyle=cc;g.fillRect(q.x-s,y-1,2*s+1,1);g.fillRect(q.x,y-1-s,1,2*s+1);g.fillStyle="#fff";g.fillRect(q.x,y-1,1,1)}
  else if(q.k==="heart"){var hs=heartSpr();g.drawImage(hs,q.x-4,y-6)}else if(q.k==="chip"){g.fillStyle="#ffd23c";g.fillRect(q.x-1,y-2,3,3);g.fillStyle="#fff7b0";g.fillRect(q.x-1,y-2,1,1)}
  else if(!N.SEC.drawPick(g,q,y)){var ic={magnet:"#3a7bff",bomb:"#ff3d4d",chest:"#ffd23c"}[q.k]||"#ffffff";g.fillStyle="#1b1230";g.fillRect(q.x-5,y-9,10,9);g.fillStyle=ic;g.fillRect(q.x-4,y-8,8,7);g.fillStyle="#fff";g.fillRect(q.x-3,y-7,2,1);L.push([q.x,y-4,16,ic,.35])}});
 /* entidades ordenadas por y */
 var ents=[];props.forEach(function(p){ents.push({y:p.y+p.s.height-2,p:p})});if(mp)mp.visible(cx-8,cy-8,LW+16,LH+90).forEach(function(o){ents.push({y:o.base,o:o})});R.E.forEach(function(e){ents.push({y:e.y+(isFly(e)&&mp?4000:0),e:e})});ents.push({y:P.y,pl:1});if(R.train&&R.train.warn<=0)ents.push({y:R.train.lane.y1-8,tr:1});N.NET.draw(g,t,ents);if(N.VIDA)N.VIDA.ents(ents,cx,cy,LW,LH,t);
 if(P.decoy)ents.push({y:P.decoy.y,dec:1});if(P.turret)ents.push({y:P.turret.y,tur:1});ents.sort(function(a,b){return a.y-b.y});if(LZ){LZ.brillan(ents,L);if(N.VIVO)N.VIVO.luces(L);if(!N.S.opts.sinSombras)LZ.sombras(g,ents,cx,cy,LW,LH)}
 ents.forEach(function(o){if(o.vi){N.VIDA.draw(g,o.vi,t)}else if(o.p){var p=o.p;g.drawImage(p.s,Math.round(p.x),Math.round(p.y));if(p.light)L.push([p.x+p.s.width/2,p.y+(p.ly||0),40,p.light,.28])}
  else if(o.o){var ob=o.o,fd=ob.fade&&P.x>ob.x+4&&P.x<ob.x+ob.img.width-4&&P.y<ob.base&&P.y>ob.y+4;if(fd)g.globalAlpha=.42;var qo=N.GFX?N.GFX.q:3,io=ob.img;if(io.cuadros&&qo>0)io=io.cuadros[Math.floor(t*(io.cps||8)+(ob.x*7+ob.y*3)%97)%io.cuadros.length];if(!(N.VIDA&&N.VIDA.obj(g,ob,t)))g.drawImage(N.CLARO?N.CLARO.im(io,ob):io,ob.x,ob.y);if(ob.img.vivo&&qo>0)ob.img.vivo(g,ob.x,ob.y,t,qo,L);g.globalAlpha=1}
  else if(o.tr){var TT=R.train,TI=N.MAP.extra.tren(),ty=TT.lane.y0+30;g.save();if(TT.dir<0){g.translate(Math.round(TT.x)+TI.width,ty);g.scale(-1,1);g.drawImage(TI,0,0)}else g.drawImage(TI,Math.round(TT.x),ty);g.restore();for(var wl=0;wl<4;wl++)L.push([TT.x+65+wl*130,ty+30,60,"#7ff0ff",.25])}
  else if(o.fr)N.NET.drawOne(g,o.fr,t);
  else if(o.e)drawE(g,o.e,t);
  else if(o.pl)drawP(g,t);
  else if(o.dec){g.globalAlpha=.5;var dsp=N.heroF(P.id,"idle",Math.floor(t*8)%8);g.drawImage(dsp,Math.round(P.decoy.x-20),Math.round(P.decoy.y-37));g.globalAlpha=1}
  else if(o.tur){var T=P.turret;g.fillStyle="#3b4a6b";g.fillRect(T.x-3,T.y-6,7,6);g.fillStyle="#8ff0ff";g.fillRect(T.x-1,T.y-10,3,3);L.push([T.x,T.y-9,14,"#8ff0ff",.4])}});
 /* héroe al frente cuando la horda lo tapa: contorno de luz y sprite encima */
 if(!P.down&&N.heroTop){var nt=0;for(var hi=0;hi<R.E.length&&nt<2;hi++){var he=R.E[hi];if(he.y>P.y-2&&he.y<P.y+30&&Math.abs(he.x-P.x)<20&&!he.boss)nt++}if(R.boss&&R.boss._vt>.3)nt=2;if(nt>1)N.heroTop(g,t,drawP)}
 /* proyectiles */
 R.B.forEach(function(b){var x=Math.round(b.x),y=Math.round(b.y);if(N.VFX&&N.VFX.b(g,b,x,y,t,L))return;if(b.spr==="star"){g.drawImage(sprStar(),x-4,y-4);L.push([x,y,10,"#ffd23c",.4])}else if(b.spr==="bigstar"){g.drawImage(sprStar(),x-9,y-9,18,18);L.push([x,y,22,"#ffd23c",.55])}else if(b.spr==="onda"){g.fillStyle="rgba(44,245,255,.35)";g.beginPath();g.arc(x,y,9,0,TAU);g.fill();g.fillStyle="#8ff0ff";g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.fillStyle="#ffffff";g.beginPath();g.arc(x,y,3,0,TAU);g.fill();L.push([x,y,30,"#2cf5ff",.55])}else if(b.spr==="perro"){g.globalAlpha=.85;g.fillStyle="#ffd9a0";g.fillRect(x-4,y-2,7,4);g.fillRect(x+2,y-4,3,3);g.fillStyle="#ff8a1f";g.fillRect(x+3,y-5,1,1);g.fillRect(x-5,y-3,2,1);g.globalAlpha=1;L.push([x,y,14,"#8ff0ff",.4])}else if(b.spr==="coin"){g.fillStyle="#ffd23c";g.fillRect(x-1,y-2,3,4);g.fillStyle="#fff7b0";g.fillRect(x-1,y-2,1,1)}
  else if(b.spr==="fry"){g.fillStyle="#ffd23c";g.fillRect(x-2,y,4,1);g.fillRect(x-1,y-1,1,3)}else if(b.spr==="chancla"){g.fillStyle="#2fe07a";g.fillRect(x-3,y-1,6,3);g.fillStyle="#9affc0";g.fillRect(x-2,y-1,3,1)}
  else{var col=(N.WEAP[b.spr]||{}).col||"#2cf5ff";g.fillStyle=col;g.fillRect(x-1,y-2,2,4);g.fillRect(x-2,y-1,4,2);L.push([x,y,8,col,.4])}});
 R.EB.forEach(function(b){var x=Math.round(b.x),y=Math.round(b.y);if(N.VFX&&N.VFX.eb(g,b,x,y,t,L))return;if(b.s&&N.BOSS.shape(g,b,x,y,t)){L.push([x,y,8,b.c,.3]);return}g.fillStyle="#1b1230";g.fillRect(x-2,y-2,5,5);g.fillStyle=b.c;g.fillRect(x-1,y-1,3,3);g.fillStyle="#fff";g.fillRect(x,y,1,1);L.push([x,y,7,b.c,.35])});
 if(N.MAP.drawAnims)N.MAP.drawAnims(g,t,1);if(N.LIFE)N.LIFE.draw(g,R,t);N.BOSS.draw(g,t,L);N.SEC.draw(g,t,L);
 /* efectos */
 R.FX.forEach(function(F){var k=F.t/F.T;if(N.VFX&&N.VFX.fx(g,F,k,L))return;if(F.ring){g.strokeStyle=F.c;g.globalAlpha=k;var rr=F.grow?F.r*(1-k*.6):F.r;g.beginPath();g.ellipse(F.x,F.y,rr,rr*.6,0,0,TAU);g.stroke();if(F.fill){g.fillStyle=F.c;g.globalAlpha=k*.12;g.fill()}g.globalAlpha=1}
  else if(F.arc){g.strokeStyle=F.c;g.lineWidth=2;g.globalAlpha=k;g.beginPath();g.arc(F.x,F.y,F.r*.8,F.a-1.1+(1-k)*.6,F.a+1.1+(1-k)*.6);g.stroke();g.lineWidth=1;g.globalAlpha=1}
  else if(F.bolt){g.strokeStyle=F.c;g.beginPath();g.moveTo(F.x1,F.y1);var segs=5;for(var s=1;s<=segs;s++){var px=F.x1+(F.x2-F.x1)*s/segs+(s<segs?rnd(-4,4):0),py=F.y1+(F.y2-F.y1)*s/segs+(s<segs?rnd(-4,4):0);g.lineTo(px,py)}g.stroke();L.push([F.x2,F.y2,16,F.c,.4])}
  else if(F.sq){g.fillStyle=F.c;g.globalAlpha=k*.6;g.fillRect(F.x-F.r,F.y-F.r,F.r*2,F.r*2);g.globalAlpha=1}
  else{if(F.soft)g.globalAlpha=Math.min(1,k*1.4)*.55;g.fillStyle=F.c;g.fillRect(Math.round(F.x),Math.round(F.y),F.sz,F.sz);g.globalAlpha=1}});
 if(N.VIDA&&mp)N.VIDA.cielo(g,R,t);if(mp)mp.top.forEach(function(o){var w=o.img.width,h=o.img.height,k2=(o.par||1)-1,dx=(o.x+w/2-cx-LW/2)*k2,dy=(o.y+h/2-cy-LH/2)*k2,x=Math.round(o.x+dx),y=Math.round(o.y+dy);if(x>cx+LW||y>cy+LH||x+w<cx||y+h<cy)return;if(N.CLARO){g.globalAlpha=N.CLARO.techo(o,x,y,P);g.drawImage(N.CLARO.im(o.img,o),x,y);g.globalAlpha=1;return}g.drawImage(o.img,x,y)});
 if(N.ANIM)N.ANIM.draw(g,t);function numeros(){var kk=N.TXK();R.TX.forEach(function(X){if(X.t<.14&&Math.floor(t*30)%2)return;var sv=String(X.v),cr=X.c==="#ffd23c",z=typeof X.v==="number"?(kk>2?2:1):Math.min(2,kk),tx=Math.round(X.x-sv.length*2*z),ty=Math.round(X.y);if(z>1){g.save();g.translate(tx,ty);g.scale(z,z);tx=0;ty=0}if(cr){ST.txt(g,sv,tx-1,ty,"#b01040");ST.txt(g,sv,tx+1,ty,"#b01040");ST.txt(g,sv,tx,ty-1,"#b01040")}ST.txt(g,sv,tx+1,ty+1,"#1b1230");ST.txt(g,sv,tx,ty,X.c);if(z>1)g.restore()});}if(LZ)LZ.cola.push(numeros);else numeros();
 g.restore();
 /* luces */
 if(mp&&!(R.ev&&R.ev.k==="apagon"))mp.lights.forEach(function(l){if(l[0]+l[2]<cx||l[0]-l[2]>cx+LW||l[1]+l[2]<cy||l[1]-l[2]>cy+LH)return;var a=l[4];if(l[5])a*=(Math.sin(t*23+l[0])>-.7?1:.25)*(.75+.25*Math.sin(t*3+l[1]));L.push([l[0],l[1],l[2],l[3],a])});
 if(!LZ){L.push([P.x-cx,P.y-14-cy,46,"#8ab8ff",.1]);g.globalCompositeOperation="lighter";L.forEach(function(l){var lx=l[0]-(l===L[L.length-1]?0:cx),ly=l[1]-(l===L[L.length-1]?0:cy);if(!(isFinite(lx)&&isFinite(ly)&&l[2]>0&&isFinite(l[2])))return;var r=g.createRadialGradient(lx,ly,0,lx,ly,l[2]);r.addColorStop(0,hexA(l[3],l[4]));r.addColorStop(1,hexA(l[3],0));g.fillStyle=r;g.fillRect(lx-l[2],ly-l[2],l[2]*2,l[2]*2)});g.globalCompositeOperation="source-over"}
 if(N.FX2){N.FX2.draw(g);N.FX2.paws(g)}if(N.fusDraw)N.fusDraw(g);
 if(R.pk.noche&&!(R.ev&&R.ev.k==="apagon")){var nx=P.x-cx,ny=P.y-14-cy,nr=118+(P.id==="kumo"||P.id==="pixa"?22:0),ng=g.createRadialGradient(nx,ny,30,nx,ny,nr);ng.addColorStop(0,"rgba(4,2,12,0)");ng.addColorStop(.6,"rgba(4,2,12,.55)");ng.addColorStop(1,"rgba(4,2,12,.93)");g.fillStyle=ng;g.fillRect(0,0,LW,LH);g.fillStyle="rgba(4,2,12,.93)";g.fillRect(0,0,Math.max(0,nx-nr),LH);g.fillRect(nx+nr,0,LW,LH);g.fillRect(0,0,LW,Math.max(0,ny-nr));g.fillRect(0,ny+nr,LW,LH)}
 if(R.ev&&R.ev.k==="apagon"){/* apagón: casi negro total; solo tu linterna, los ojos de los bugs y los avisos se ven */var px2=P.x-cx,py2=P.y-14-cy,fl=Math.random()<.02?.78:1,rad=(96+(P.id==="kumo"||P.id==="pixa"?22:0))*fl;
  /* una sola capa de noche y cada luz le abre un hoyo redondo por escalones (antes se oscurecía dos veces y la linterna salía cuadrada) */
  var nc=N._noc||(N._noc=document.createElement("canvas")),ng2;if(nc.width!==LW||nc.height!==LH){nc.width=LW;nc.height=LH}ng2=nc.getContext("2d");ng2.globalCompositeOperation="source-over";ng2.clearRect(0,0,LW,LH);ng2.fillStyle="rgba(3,2,12,.93)";ng2.fillRect(0,0,LW,LH);ng2.globalCompositeOperation="destination-out";
  var LN=[[px2,py2,rad+(Math.floor(t*7)%2?1:0)]];if(N.LUCES_AP)N.LUCES_AP(LN,cx,cy,t);LN.forEach(function(q){if(q[0]<-q[2]||q[1]<-q[2]||q[0]>LW+q[2]||q[1]>LH+q[2])return;var im=hoyo(Math.round(q[2]));ng2.drawImage(im,Math.round(q[0]-im.width/2),Math.round(q[1]-im.height/2))});g.drawImage(nc,0,0);
  R.E.forEach(function(e){var ex=Math.round(e.x-cx),ey=Math.round(e.y-cy-(e.h||16)*.6);if(ex<-4||ey<-4||ex>LW+4||ey>LH+4||Math.hypot(ex-px2,ey-py2)<rad*.6)return;var on=Math.floor(t*2+e.tt*3)%7;if(!on)return;g.fillStyle=e.boss||e.mini?"#ff3dff":"#ff3d4d";g.fillRect(ex-3,ey,2,1);g.fillRect(ex+2,ey,2,1)});
  R.Z.forEach(function(z){if(!z.tele||z.k!=="circle")return;g.strokeStyle=Math.floor(t*12)%2?"#ff3d4d":"#ff8a8a";g.beginPath();g.ellipse(z.x-cx,z.y-cy,z.r,z.r*.55,0,0,TAU);g.stroke()});
  R.EB.forEach(function(b){var bx=Math.round(b.x-cx),by=Math.round(b.y-cy);g.fillStyle=b.c;g.fillRect(bx-1,by-1,2,2)})}
 var AP=R.ev&&R.ev.k==="apagon";if(mp){if(AP)g.globalAlpha=.22;R.amb.forEach(function(a){if(a.k==="r"){g.fillStyle="rgba(170,190,255,.32)";g.fillRect(Math.round(a.x),Math.round(a.y),1,5)}else if(a.k==="c"){g.fillStyle=a.c;g.fillRect(Math.round(a.x),Math.round(a.y),2,1)}else if(a.k==="w"){g.fillStyle="rgba(200,210,255,.18)";g.fillRect(Math.round(a.x),Math.round(a.y),14,1)}else if(a.k==="d"){g.fillStyle="rgba(200,255,220,.25)";g.fillRect(Math.round(a.x),Math.round(a.y),1,1)}else if(a.k==="b"){var ga=g.globalAlpha;g.fillStyle=a.c;g.globalAlpha=ga*.4;g.fillRect(Math.round(a.x),Math.round(a.y),1,2);g.globalAlpha=ga}});g.globalAlpha=1;if(mp.amb&&mp.amb.tint&&!AP&&!LZ){g.globalCompositeOperation="soft-light";g.fillStyle=mp.amb.tint;g.fillRect(0,0,LW,LH);g.fillRect(0,0,LW,LH);g.globalCompositeOperation="source-over"}}
 if(LZ)LZ.post(g,t,cx,cy,LW,LH,L);else if(N.ATMO)N.ATMO.post(g,t,cx,cy,LW,LH);if(N.ANIM)N.ANIM.post(g,t,cx,cy,LW,LH);if(!VIN||VIN.width!==LW||VIN.height!==LH){VIN=document.createElement("canvas");VIN.width=LW;VIN.height=LH;var vg=VIN.getContext("2d"),v=vg.createRadialGradient(LW/2,LH/2,Math.min(LW,LH)*.35,LW/2,LH/2,Math.max(LW,LH)*.7);v.addColorStop(0,"rgba(8,4,24,0)");v.addColorStop(1,"rgba(8,4,24,.55)");vg.fillStyle=v;vg.fillRect(0,0,LW,LH)}if(!LZ)g.drawImage(VIN,0,0);
 if(R.flash>0&&N.S.opts.flash&&!(N.ANIMO&&N.ANIMO.im)){g.fillStyle="rgba(255,240,240,"+Math.min(.5,R.flash*2)+")";g.fillRect(0,0,LW,LH)}
 if(P.hp<P.max*.25&&!R.over){g.fillStyle="rgba(255,30,60,"+(.12+Math.sin(t*6)*.06)+")";g.fillRect(0,0,LW,3);g.fillRect(0,LH-3,LW,3);g.fillRect(0,0,3,LH);g.fillRect(LW-3,0,3,LH)}
 if(N.touch){var tk=N.LW/innerWidth,tx0=N.touch.x0*tk,ty0=N.touch.y0*tk,tx1=N.touch.x*tk,ty1=N.touch.y*tk;g.strokeStyle="rgba(255,255,255,.35)";g.beginPath();g.arc(tx0,ty0,22,0,TAU);g.stroke();var jx=tx1-tx0,jy=ty1-ty0,jl=Math.hypot(jx,jy);if(jl>22){jx=jx/jl*22;jy=jy/jl*22}g.fillStyle="rgba(255,255,255,.3)";g.beginPath();g.arc(tx0+jx,ty0+jy,9,0,TAU);g.fill()}
 if(N.LIFE&&!LZ){N.LIFE.fog(g,R,t,LW,LH);N.LIFE.bloom(g,LW,LH)}if(N.FX2)N.FX2.overlay(g,LW,LH,t);
 N.present()};
function hexA(h,a){var n=parseInt(h.slice(1),16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
var HS=null;function heartSpr(){if(HS)return HS;var s=new PX.S(9,9,{});CH.heart(s,4,4,"#ff4f8b");return HS=s.render()}
function deco(g,p,t){if(p.deco==="puddle"){g.fillStyle="#24285a";g.fillRect(p.x-14,p.y-2,28,5);g.fillRect(p.x-10,p.y-3,20,7);g.fillStyle="#a03a8a";g.fillRect(p.x-6,p.y,5,1);g.fillStyle="#2a8aa8";g.fillRect(p.x+2,p.y+1,7,1)}
 else if(p.deco==="lights"){for(var i=0;i<10;i++){var y=p.y+Math.round(Math.sin(i/9*Math.PI)*6);g.fillStyle=(Math.floor(t*4)+i)%5?"#ffe08a":"#fff6d0";g.fillRect(p.x+i*16,y,2,2)}}
 else if(p.deco==="patch"){g.fillStyle="#5a3048";g.fillRect(p.x,p.y,56,26);g.fillStyle="#6e3a58";g.fillRect(p.x,p.y,56,1)}

 else if(p.deco==="lane"){for(var k=0;k<160;k+=26){g.fillStyle="#ffd23c";g.fillRect(p.x+k,p.y,13,2)}}
 else if(p.deco==="cross"){for(var c=0;c<6;c++){g.fillStyle="#cfcae6";g.globalAlpha=.75;g.fillRect(p.x+c*10,p.y,6,40);g.globalAlpha=1}}
 else if(p.deco==="manhole"){g.fillStyle="#2a2840";g.beginPath();g.ellipse(p.x,p.y,8,4,0,0,7);g.fill();g.fillStyle="#3a3658";g.fillRect(p.x-5,p.y-1,10,1);g.fillRect(p.x-4,p.y+1,8,1)}
 else if(p.deco==="crates"){g.fillStyle="#6a4232";g.fillRect(p.x,p.y,14,10);g.fillRect(p.x+16,p.y+2,12,8);g.fillStyle="#8a5a3a";g.fillRect(p.x,p.y,14,2);g.fillRect(p.x+16,p.y+2,12,2);var fc=["#ff3d4d","#ffd23c","#3dff7a"];for(var f=0;f<5;f++){g.fillStyle=fc[f%3];g.fillRect(p.x+2+f*2,p.y-2,2,2)}}
 else if(p.deco==="tarp"){g.fillStyle="#3a2a48";g.fillRect(p.x,p.y,40,14);g.fillStyle="#ff4fd8";g.globalAlpha=.3;g.fillRect(p.x,p.y,40,2);g.globalAlpha=1}
 else if(p.deco==="cloud"){g.fillStyle="#3a2a6a";g.beginPath();g.ellipse(p.x,p.y,26,8,0,0,7);g.fill();g.fillStyle="#4a3a80";g.beginPath();g.ellipse(p.x-4,p.y-3,16,5,0,0,7);g.fill()}
 else if(p.deco==="spark"){if(Math.floor(t*3+p.x)%3===0){g.fillStyle="#c8a0ff";g.fillRect(p.x,p.y-2,1,5);g.fillRect(p.x-2,p.y,5,1)}}
 else if(p.deco==="yellow"){g.fillStyle="#ffd23c";g.fillRect(p.x,p.y,160,4);g.fillStyle="#c9a020";for(var j=0;j<160;j+=3)g.fillRect(p.x+j,p.y+1,1,1)}}
var NOF=N.NOFLIP={taquillera:1};/* traen letreros: no se voltean */
function drawE(g,e,t){var fr=Math.floor(e.f)%4,src;var x=Math.round(e.x),y=Math.round(e.y);if(e.hide>0||e.nv)return;
 var mio=N.ESB?N.ESB.src(e,t):null;if(e.mini){if(e.bid==="eco"){var hs=N.heroF(R.P.id,"run",Math.floor(e.f*1.5)%6);src=N.flashF(hs,"eco"+R.P.id+Math.floor(e.f*1.5)%6,"#3a1a6a");g.globalAlpha=.35;g.drawImage(N.flashF(hs,"ecoc"+R.P.id+Math.floor(e.f*1.5)%6,"#2cf5ff"),x-21,y-36);g.globalAlpha=1}else if(e.art==="EL")src=N.eliteF(e.bid,fr);else{var mk="mX"+e.bid+fr+e.st;src=(N.bossSpr&&N.bossSpr(e))||N.cache[mk]||(N.cache[mk]=EN.frameX(e.bid,fr,e.st,1.5))}}else
 if(e.under){g.fillStyle=e.st==="tele"?"#5a3a2a":"#2a1d33";g.fillRect(x-8,y-1,16,3);if(e.st==="tele"){g.fillStyle=Math.floor(t*16)%2?"#ffd23c":"#ff3d4d";g.fillRect(x-1,y-8,2,4);g.fillRect(x-1,y-3,2,1)}if(Math.floor(t*8)%2){g.fillStyle="#8a7a6a";g.fillRect(x-4,y-2,2,1);g.fillRect(x+3,y-2,2,1)}return}
 if(mio)src=mio;else if(e.boss&&e.art==="CH"){var an=e.poseT>0?e.pose:e.dash>0?"run":e.st==="tele"?"atk":"idle",cid=e.bid==="mia"&&e.ph>=3?"miagato":e.bid,rg=typeof RIG!=="undefined"&&RIG.has(cid),nf=rg?({idle:8,run:8,atk:6,spc:6,pose:4,moch:6}[an]||8):an==="idle"?8:an==="run"?6:4,rsw=rg?RIG.spring(e,(e.vs||0)*60,R.P.x<e.x?-1:1,1/60):0;src=N.bossF(cid,an,Math.floor(e.f*(rg?2:1.3))%nf,e.bot?1:0,rsw)}
 else if(e.boss){var bk="bX"+e.boss+fr+e.st;src=(N.bossSpr&&N.bossSpr(e))||N.cache[bk]||(N.cache[bk]=EN.frameX(e.boss,fr,e.st,2));if(e.bid==="apagador")src=N.X.shadowF(src,"ap"+fr+e.st)}
 else if(EN.E[e.t]&&EN.E[e.t].hero){src=N.heroF(e.t,"run",Math.floor(e.f*1.5)%6,0)}else if(e.elite&&EN.EL[e.elite])src=N.eliteF(e.elite,fr);else src=(e._esrc&&e._ef===fr&&e._es===e.st&&e._em===e.mod&&e._ev===e.ver)?e._esrc:(e._ef=fr,e._es=e.st,e._em=e.mod,e._ev=e.ver,e._esrc=N.enF(e.t,fr,e.st,e.mod,e.ver));
 var sc=e.sc||1,w=src.width*sc,h=src.height*sc,flip=R.P.x<e.x&&!(e.bid&&NOF[e.bid])&&!src._fijo,bw0=(src._bw||src.width)*sc,bh0=(src._bh||src.height)*sc,oc=0;
 g.fillStyle="rgba(8,4,20,.4)";g.beginPath();g.ellipse(x,y,Math.max(4,bw0*.3),Math.max(2,bw0*.1),0,0,TAU);g.fill();
 if(e.gold&&!e.mod){g.fillStyle="rgba(255,210,60,.25)";g.beginPath();g.ellipse(x,y-bh0*.4,bw0*.5,bh0*.5,0,0,TAU);g.fill()}
 if(e.spT>0&&N.LIFE)g.globalAlpha=N.LIFE.spawnFx(g,e,x,y,w,h);if(e.mod==="fantasmal")g.globalAlpha=.55;if(e.t==="mlurk"&&Math.hypot(R.P.x-e.x,R.P.y-e.y)>44){g.globalAlpha=.14;oc=1}
 if(e.ally>0){g.fillStyle="rgba(44,245,255,.35)";g.beginPath();g.ellipse(x,y-bh0*.4,bw0*.55,bh0*.55,0,0,TAU);g.fill()}
 var BB=(e.boss||e.mini)&&N.FX2;if(BB)N.FX2.pre(g,e,src,x,y,w,h,flip,t);var bob=BB?N.FX2.bob(e,t):0;
 var fk=src._es?src._ak:e.t+fr+(e.st||"")+(e.mod||"")+(e.ver||"")+(e.elite||"")+(e.boss||"")+(e.bid||""),dsrc=e.fl>0&&N.S.opts.flash&&!BB?N.flashF(src,fk):src;e._s=src;e._k=fk;e._w=w;e._sh=h;e._fl=flip;
 if(!BB&&N.CLARO&&dsrc===src)dsrc=N.CLARO.halo(src,fk,e);if(e.boss&&src._ho&&N.VENTANA)dsrc=N.VENTANA(e,dsrc,x,Math.round(y+3-bob)+(src._dy||0),w,h,flip);
 var an=N.ANIM?N.ANIM.e(e,t):null;g.save();g.translate(x+(an?Math.round(an.dx):0),Math.round(y+3-bob)+(src._dy||0));var dw=an?Math.round(w*an.sx):w,dh=an?Math.round(h*an.sy):h;if(an&&an.dy)g.translate(0,Math.round(an.dy));if(flip)g.scale(-1,1);var fq=N.MOT&&sc===1?N.MOT.fit(dsrc,dw,dh):null,sz=an&&an.incl?(flip?-an.incl:an.incl):0;if(sz&&N.PESO)N.PESO.pinta(g,fq||dsrc,fq?fq.width:dw,fq?fq.height:dh,sz);else if(fq)g.drawImage(fq,-Math.round(fq.width/2),-fq.height);else g.drawImage(dsrc,-Math.round(dw/2),-dh,dw,dh);/* a los jefes el golpe los aclara, no los borra */if(BB&&e.fl>0&&N.S.opts.flash){var fb=N.flashF(src,fk),fb2=N.MOT&&sc===1?N.MOT.fit(fb,dw,dh):null;g.globalAlpha=src._ho?.2:.42;if(sz&&N.PESO)N.PESO.pinta(g,fb2||fb,fb2?fb2.width:dw,fb2?fb2.height:dh,sz);else if(fb2)g.drawImage(fb2,-Math.round(fb2.width/2),-fb2.height);else g.drawImage(fb,-Math.round(dw/2),-dh,dw,dh)}g.globalAlpha=1;if(oc&&src._oj)g.drawImage(src._oj,-Math.round(dw/2),-dh);if(BB&&N.VIVO&&!sz&&!fq)N.VIVO.brillo(g,src,e,t,dw,dh);g.restore();if(BB&&N.VIVO)N.VIVO.golpe(g,e,t,w,h,flip);if(BB)N.FX2.post(g,e,src,x,y-bob,w,h,flip,t);
 if(e.stun>0){for(var i=0;i<3;i++){var a=t*6+i*2.1;g.fillStyle="#ffd23c";g.fillRect(x+Math.cos(a)*7,y-bh0-2+Math.sin(a)*2,1,1)}}
 if(e.sh>0){g.strokeStyle="rgba(143,240,255,.6)";g.beginPath();g.ellipse(x,y-bh0*.45,bw0*.45,bh0*.5,0,0,TAU);g.stroke()}
 if((e.elite||e.mini)&&!e.boss){var bw=e.mini?34:24;g.fillStyle="#1b1230";g.fillRect(x-bw/2,y-h-4,bw,3);g.fillStyle="#ffd23c";g.fillRect(x-bw/2+1,y-h-3,(bw-2)*Math.max(0,e.hp/e.max),1)}}
function drawP(g,t){var P=R.P;if(P.cloud>0||P.fly&&N.MAP.cur&&N.MAP.cur.cell(P.x,P.y)===2){var cl=ST.SP.cloud;if(cl){g.globalAlpha=.9;g.drawImage(cl,Math.round(P.x-24),Math.round(P.y-14),48,20);g.globalAlpha=1}}if(P.nitro>0&&Math.random()<.7)R.FX.push({x:P.x-P.mx*8,y:P.y-2,vx:-P.mx*30,vy:-10,t:.3,T:.3,c:"#ffb02e",g:0,sz:2});var spP=N.sprHas&&N.sprHas(P.id),rgP=typeof RIG!=="undefined"&&RIG.has(P.id),pfi=spP?(function(){var q=N.sprAnim(P.id,P.an);if(q&&q.cyc){var qi=Math.floor(P.f/(P.an==="run"?22:8)*q.n/q.cyc);return q.uno?Math.min(q.n-1,qi):qi%q.n}return P.an==="run"?Math.floor(P.f*.55)%8:Math.floor(P.f*.9)%8})():Math.floor(P.f)%(rgP?({idle:8,run:8,atk:6,spc:6,pose:4}[P.an]||8):P.an==="run"?12:P.an==="idle"?8:4);N.RIGSW=rgP?RIG.spring(P,(P.mx||0)*(P.spd||80)*(P.moving?1:0),P.face||1,1/60):0;var src=(N.CLARO?N.CLARO.heroe:String)(N.heroF(P.id,P.an,!rgP&&!spP&&P.an==="run"?pfi/2:pfi)),x=Math.round(P.x),y=Math.round(P.y);N.RIGSW=0;if(N.FINAL&&N.FINAL.hero&&(R.over||R.won)&&N.FINAL.hero(g,t,P,R))return;
 g.fillStyle="rgba(8,4,20,.45)";g.beginPath();g.ellipse(x,y,9,3,0,0,TAU);g.fill();
 if(R.em&&R.emT>0&&"~^".indexOf(String(R.em[0]).charAt(0))<0){var em=R.em[0];g.fillStyle="#f4f0ff";g.fillRect(x-em.length*2-3,y-64,em.length*4+5,9);ST.txt(g,em,x-em.length*2,y-62,"#1b1230")}
 if(P.down){N.NET.tirado(g,src,x,y,P.face);if(Math.floor(t*3)%2)ST.txt(g,"CAISTE "+Math.ceil(R.downT||0),x-20,y-26,"#ff3d4d");return}
 if(N.MOT?P.blk>0&&Math.floor(t*18)%2&&!P.ghost:P.inv>0&&Math.floor(t*20)%2&&!P.ghost)g.globalAlpha=.6;if(P.ghost>0)g.globalAlpha=.5;
 P._ls=src;var dsrc=(N.MOT?P.fla>0:P.inv>.55)&&N.S.opts.flash?N.flashF(src,"p"+P.id+P.an+pfi+"_"+(N.S.skin&&N.S.skin[P.id]||"")+(P.rsw||0),"#ffffff"):src;
 var pa=N.ANIM?N.ANIM.p(P,t,src,P.id+P.an+pfi+"_"+(N.S.skin&&N.S.skin[P.id]||"")+(P.rsw||0)):null;var pw=pa?Math.round(src.width*pa.sx):src.width,ph=pa?Math.round(src.height*pa.sy):src.height;g.save();g.translate(x,y+3);if(P.roll>0&&N.MOT){var gi=N.MOT.gira(dsrc,Math.floor((1-P.roll/.5)*8));if(P.face<0)g.scale(-1,1);g.drawImage(gi,-(gi.width>>1),-20-(gi.height>>1));g.restore();g.globalAlpha=1;return}if(P.roll>0){g.translate(0,-20);g.rotate((1-P.roll/.5)*Math.PI*2*(P.face<0?-1:1));g.translate(0,20)}if(P.face<0)g.scale(-1,1);var pq=N.MOT?N.MOT.fit(dsrc,pw,ph):null,pz=N.VIVO&&N.PESO?N.VIVO.inclina(P,t):0;if(P.face<0)pz=-pz;if(pz)N.PESO.pinta(g,pq||dsrc,pq?pq.width:pw,pq?pq.height:ph,pz);else if(pq)g.drawImage(pq,-Math.round(pq.width/2),-pq.height);else g.drawImage(dsrc,-Math.round(pw/2),-ph,pw,ph);g.restore();if(N.MOT&&P.inv>.05&&!(P.blk>0)&&!P.__ht&&N.heroTop&&Math.floor(t*9)%2){P.__ht=1;try{N.heroTop(g,t,drawP)}finally{P.__ht=0}}g.globalAlpha=1;
 g.globalAlpha=1;if(P.shield){g.strokeStyle="rgba(95,225,208,.7)";g.beginPath();g.ellipse(x,y-14,13,17,0,0,TAU);g.stroke()}
 P.w.forEach(function(w){if(N.WEAP[w.id].de)return;if(N.WEAP[w.id].k==="orbit"&&N.VFX&&N.VFX.on&&N.VFX.orb(g,w,P,t))return;if(N.WEAP[w.id].k==="orbit")for(var i=0;i<(w.cnt||1);i++){var p=w["p"+i];if(!p)continue;g.fillStyle="#1b1230";g.fillRect(Math.round(p[0])-3,Math.round(p[1])-3,6,6);g.fillStyle=N.WEAP[w.id].col;g.fillRect(Math.round(p[0])-2,Math.round(p[1])-2,4,4);g.fillStyle="#fff";g.fillRect(Math.round(p[0])-1,Math.round(p[1])-2,1,1)}});
 var bw=18,hp=Math.max(0,P.hp/P.max);g.fillStyle="#1b1230";g.fillRect(x-bw/2,y+3,bw,3);g.fillStyle=hp>.3?"#3dff7a":"#ff3d4d";g.fillRect(x-bw/2+1,y+4,Math.round((bw-2)*hp),1)}
N.G={tele:tele,boom:boom,radial:radial,shoot:shoot,spawn:spawn,hurt:hurt,burst:burst,spark:spark,ring:ring,shake:shake,around:around,hitE:hitE,drop:drop,kill:kill,pool:pool};
})(N);
