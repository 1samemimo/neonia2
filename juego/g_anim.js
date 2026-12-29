/* NEONIA — g_anim.js: animación procedimental de personajes y cinemáticas
   - Bugs: brotan del suelo con rebote, pasos con aplastar/estirar, se inclinan al moverse,
     se agachan y tiemblan antes de atacar (anticipación), se aplastan al recibir golpe,
     y al morir hacen "pop" blanco que se hunde en el suelo.
   - Héroe: estirón al arrancar, aplastón al frenar, rebote al correr, respiración en reposo,
     reacción al golpe, estela de fantasmas en rodar/nitro.
   - Cámara con anticipación hacia donde corres.
   - Cinemáticas en el canvas: intro de jefe (barras, foco, close-up 2x en banda, paneo),
     cambio de fase, iris de entrada al mundo, derrota (desaturar + iris) y victoria (rayos). */
(function(N){"use strict";
var A=N.ANIM={},TAU=Math.PI*2,D=[],GH=[],TMP=null,lt=0;
function cl(v,a,b){return v<a?a:v>b?b:v}
function back(k){var c=1.9;k-=1;return 1+(c+1)*k*k*k+c*k*k}
function ease(k){k=cl(k,0,1);return 1-Math.pow(1-k,3)}
function rm(){return N.S&&N.S.opts&&N.S.opts.rm}
A.reset=function(){D.length=0;GH.length=0};

/* ---------- bugs ---------- */
A.e=function(e,t){var R=N.R,o={sx:1,sy:1,r:0,dx:0};if(rm())return o;
 if(e.bn==null){e.bn=t;e.px=e.x;e.py=e.y;e.vs=0;e.sps=0;e.ph0=Math.random()*6}
 var mvx=e.x-e.px,mvy=e.y-e.py;e.px=e.x;e.py=e.y;e.vs=e.vs*.8+cl(mvx,-4,4)*.2;e.sps=e.sps*.85+Math.min(3,Math.hypot(mvx,mvy))*.15;
 var big=e.boss||e.mini,age=t-e.bn,c=R&&R.cine;
 if(e.boss&&c&&c.e===e&&c.k==="jefe"&&c.t<.7){var kb=cl(c.t/.7,0,1),b0=back(kb);o.sy=Math.max(.05,b0);o.sx=1+(1-kb)*.35}
 else if(age<.36&&!big){var k=age/.36,b=back(k);o.sy=Math.max(.06,b);o.sx=1+(1-k)*.45-(b-1)*.5}
 else if(e.sps>.12){var s=Math.abs(Math.sin(e.f*Math.PI*.5)),amp=big?.02:.035;o.sy=1+amp*s-amp*.4;o.sx=1-amp*.6*s+amp*.25;o.r=cl(e.vs*(big?.03:.09),-.14,.14)}
 else{var br=Math.sin(t*3+e.ph0)*(big?.008:.012);o.sy=1+br;o.sx=1-br*.6}
 if(e.st==="tele"){o.sy*=.87;o.sx*=1.1;o.dx=(Math.random()-.5)*1.4}
 if(e.fl>0){var h=cl(e.fl/.1,0,1)*(big?.35:1);o.sx*=1+.26*h;o.sy*=1-.22*h;o.r+=cl((e.kx||0)/60,-1,1)*.2*h}
 if(e.stun>0)o.r+=Math.sin(t*14)*.07;
 return o};
A.die=function(e){if(e.boss||e.mini||!e._s)return;if(D.length>28)D.shift();D.push({s:e._s,k:e._k,x:e.x,y:e.y,w:e._w,h:e._sh,fl:e._fl,t:0,T:.2,c:e.col||"#ff4fd8",el:!!e.elite})};

/* ---------- héroe ---------- */
A.p=function(P,t,src,key){var o={sx:1,sy:1,r:0},dt=cl(t-(P.alt||t),0,.05);P.alt=t;
 if(P.lhp!=null&&P.hp<P.lhp-.01)P.hT=.2;P.lhp=P.hp;
 var mv=P.an==="run"||P.an==="arr"||P.an==="vue";if(P.wasMv!=null&&mv!==P.wasMv){P.ssT=.09;P.ssK=mv?1:-1}P.wasMv=mv;
 if((P.roll>0||P.nitro>0||P.dash>0)&&!P.down){P.ghT=(P.ghT||0)-dt;if(P.ghT<=0){P.ghT=.035;if(GH.length>24)GH.shift();GH.push({s:src,k:key,x:P.x,y:P.y,fl:P.face<0,t:0,T:.24,c:P.nitro>0?"#ffb02e":"#2cf5ff",rot:P.roll>0?(1-P.roll/.5)*TAU*(P.face<0?-1:1):0})}}
 if(rm())return o;
 if(P.ssT>0){P.ssT-=dt;var k=cl(P.ssT/.16,0,1);if(P.ssK>0){o.sy=1+.13*k;o.sx=1-.1*k}else{o.sy=1-.13*k;o.sx=1+.13*k}}
 if(P.an==="run"){var s=Math.abs(Math.sin(P.f*Math.PI/3));o.sy*=1+.045*s-.02;o.sx*=1-.03*s+.01;o.r=cl(P.mx||0,-1,1)*.07}
 else{var b=Math.sin(t*2.6);o.sy*=1+.018*b;o.sx*=1-.01*b}
 if(P.hT>0){P.hT-=dt;var hk=cl(P.hT/.2,0,1);o.sx*=1+.22*hk;o.sy*=1-.18*hk;o.r+=(Math.random()-.5)*.12*hk}
 return o};

/* ---------- capa de mundo: pops de muerte y fantasmas ---------- */
A.draw=function(g,t){var dt=cl(t-(lt||t),0,.05),i,p,k;lt=t;
 for(i=GH.length-1;i>=0;i--){p=GH[i];p.t+=dt;k=p.t/p.T;if(k>=1){GH.splice(i,1);continue}
  var gi=N.flashF(p.s,"gh"+p.k,p.c);g.globalAlpha=.45*(1-k);var gw=gi.width,gh=gi.height;g.save();g.translate(Math.round(p.x),Math.round(p.y)+3-gh/2);if(p.rot)g.rotate(p.rot);if(p.fl)g.scale(-1,1);g.drawImage(gi,-Math.round(gw/2),-Math.round(gh/2));g.restore()}
 g.globalAlpha=1;
 for(i=D.length-1;i>=0;i--){p=D[i];p.t+=dt;k=p.t/p.T;if(k>=1){D.splice(i,1);continue}
  /* muerte en pixel: 1 destello blanco a tamaño real y luego la silueta en su color se hunde y se apaga (sin escalar = sin mixels) */
  var img=k<.3?N.flashF(p.s,p.k):N.flashF(p.s,"dc"+p.k,p.c),sink=k<.3?0:Math.round((k-.3)/.7*3);g.globalAlpha=k<.3?.95:.7*(1-(k-.3)/.7);g.save();g.translate(Math.round(p.x),Math.round(p.y)+sink);if(p.fl)g.scale(-1,1);g.drawImage(img,-Math.round(p.w/2),-p.h,p.w,p.h);g.restore();
  if(p.el&&k<.6){var rr=Math.round(4+k*30);g.globalAlpha=(1-k/.6)*.8;g.fillStyle=p.c;for(var a2=0;a2<20;a2++){var an=a2/20*TAU;g.fillRect(Math.round(p.x+Math.cos(an)*rr),Math.round(p.y-p.h*.35+Math.sin(an)*rr*.62),2,1)}}}
 g.globalAlpha=1};

/* ---------- cámara con anticipación + paneo de cinemática ---------- */
A.look=function(P,dt){var R=N.R,ox=0,oy=0,c=R.cine;if(N.BIG)N.BIG.tick(dt);
 var tx=rm()?0:cl(P.mx||0,-1,1)*16,ty=rm()?0:cl(P.my||0,-1,1)*9;A.lx=(A.lx||0)+(tx-(A.lx||0))*Math.min(1,dt*2.2);A.ly=(A.ly||0)+(ty-(A.ly||0))*Math.min(1,dt*2.2);ox=A.lx;oy=A.ly;
 if(c){c.t+=dt;if(c.t>=c.T||!c.e||c.e.dead&&c.k!=="fin"){R.cine=null}else if(c.k==="jefe"){var k=c.t/c.T,w=k<.28?ease(k/.28):k>.74?1-ease((k-.74)/.26):1;w*=.85;ox=ox*(1-w)+(c.e.x-P.x)*w;oy=oy*(1-w)+(c.e.y-(c.e.h||60)*.4-P.y+14)*w}}
 /* pelea de jefe: la cámara encuadra la arena completa; si no cabe en la pantalla, acompaña lo justo para que tú siempre te veas */
 var Q=R.arena,vv=Q&&!Q.end&&Q.e&&!Q.e.dead&&!P.down&&Q.t>.15?1:0;A.ck=(A.ckR===R?A.ck||0:0);A.ckR=R;A.ck+=((vv?1:0)-A.ck)*Math.min(1,dt*(vv?2.6:3.4));if(A.ck<.004)A.ck=0;if(vv)A.cq=Q;
 if(A.ck>0&&A.cq&&!c){var q=A.cq,fx=cl(1-(N.LW/2-30)/(q.r*(q.ex||1)),.1,1),fy=cl(1-(N.LH/2-74)/q.ry,.16,1),gx=q.x+(P.x-q.x)*fx-P.x,gy=q.y-24+(P.y-q.y)*fy-P.y+14;/* la cabeza del jefe siempre se ve: si queda bajo el marcador, la cámara sube sin perderte a ti */var e0=q.e,ap=e0._s&&e0._s._alto&&innerHeight<520,hh=e0._s&&e0._s._alto?e0._s._alto+4:Math.min(170,(e0._sh||e0.h||60)*(e0.sc&&!e0._sh?e0.sc:1))+8,tp=Math.round((ap?16:96)*N.LW/Math.max(1,innerWidth)),cc=P.y-14+gy,nd=e0.dead||e0.hide>0?0:tp-(e0.y-hh-(cc-N.LH/2)),rm2=cc+N.LH/2-P.y-(ap?112*N.LH/innerHeight:Math.min(58,N.LH*.16));nd=cl(Math.min(nd,rm2),0,120);A.nd=(A.nd||0)+(nd-(A.nd||0))*Math.min(1,dt*2.4);gy-=A.nd;ox+=(gx-ox)*A.ck;oy+=(gy-oy)*A.ck}
 else if(!c&&R.mini&&!R.mini.dead&&!rm()){var mm=R.mini,ddx=mm.x-P.x,ddy=mm.y-P.y;if(Math.abs(ddx)<N.LW*.8&&Math.abs(ddy)<N.LH*.8){A.mx2=(A.mx2||0)+(cl(ddx*.22,-38,38)-(A.mx2||0))*Math.min(1,dt*2);A.my2=(A.my2||0)+(cl(ddy*.22,-44,44)-(A.my2||0))*Math.min(1,dt*2)}ox+=A.mx2||0;oy+=A.my2||0}else{A.mx2=(A.mx2||0)*.95;A.my2=(A.my2||0)*.95;if(!c){ox+=A.mx2;oy+=A.my2}}
 R.camFix=A.ck>.55;
 return[ox,oy]};
A.safe=function(){var R=N.R;return!!(R&&R.cine&&R.cine.k==="jefe"&&R.cine.t<R.cine.T)};

/* ---------- capa de pantalla: cinemáticas ---------- */
function band(g,c,k,cx,cy,LW,LH,col){var e=c.e;if(!e)return;var bh=Math.round(Math.min(96,LH*.36)/2)*2,y0=Math.round(LH*.5-bh/2)-(c.k==="fase"?0:8);
 var ia=cl((k-.12)/.16,0,1),oa=cl((k-.8)/.14,0,1);if(ia<=0||oa>=1)return;var off=Math.round((1-ease(ia))*LW-ease(oa)*LW);
 var ro=N.ANIMO&&N.ANIMO.rostro&&N.ANIMO.rostro(e),bx=e.x-cx+(ro?ro[0]+(rm()?0:Math.round((.5-k)*26)):0),by=ro?e.y-cy+3+ro[1]:e.y-cy-(e.h||60)*(e.sc||1)*.5,sw=LW/2,sh=bh/2,sx=Math.round(cl(bx-sw/2,0,LW-sw)),sy=Math.round(cl(by-sh/2,0,LH-sh));
 if(!TMP||TMP.width!==LW||TMP.height!==bh){TMP=document.createElement("canvas");TMP.width=LW;TMP.height=bh}var tg=TMP.getContext("2d");tg.imageSmoothingEnabled=false;tg.clearRect(0,0,LW,bh);if(!(N.ANIMO&&N.ANIMO.cinta&&N.ANIMO.cinta(tg,e,k,LW,bh,c.k)))tg.drawImage(g.canvas,sx,sy,sw,sh,0,0,LW,bh);
 var sl=14;g.save();g.beginPath();g.moveTo(off+sl,y0);g.lineTo(off+LW+sl,y0);g.lineTo(off+LW-sl,y0+bh);g.lineTo(off-sl,y0+bh);g.closePath();g.fillStyle="#05030d";g.fill();g.clip();
 g.drawImage(TMP,off,y0);var gr=g.createLinearGradient(0,y0,0,y0+bh);gr.addColorStop(0,"rgba(10,4,30,.55)");gr.addColorStop(.35,"rgba(10,4,30,0)");gr.addColorStop(.75,"rgba(10,4,30,0)");gr.addColorStop(1,"rgba(10,4,30,.6)");g.fillStyle=gr;g.fillRect(off-sl,y0,LW+sl*2,bh);
 if(!rm()){g.fillStyle="rgba(255,255,255,.55)";for(var i=0;i<12;i++){var ly=y0+3+((i*37)%(bh-6)),ln=18+(i*13)%40,lx=((c.t*(700+i*40)+i*113)%(LW+80))-40;g.fillRect(Math.round(off+LW-lx),ly,ln,1)}}
 g.restore();g.fillStyle=col;g.fillRect(off-sl,y0-2,LW+sl*2,2);g.fillRect(off-sl,y0+bh,LW+sl*2,2);g.fillStyle="#ffffff";g.fillRect(off-sl,y0-3,LW+sl*2,1)}
A.post=function(g,t,cx,cy,LW,LH){var R=N.R;if(!R)return;var dt=cl(t-(A.pt||t),0,.05);A.pt=t;
 /* iris de entrada al mundo */
 /* con su propio reloj: así el mundo se ve mientras cuentan 3, 2, 1 o habla la radio (antes se quedaba en negro) */R.irT=(R.irT||0)+dt;if(R.irT<.9&&!R.cine){var ik=ease(R.irT/.9),P=R.P,px=R.lleg?LW/2:P.x-cx,py=R.lleg?LH/2:P.y-14-cy,rr=ik*Math.hypot(LW,LH);g.fillStyle="#05030d";g.beginPath();g.rect(0,0,LW,LH);g.arc(px,py,Math.max(1,rr),0,TAU,true);g.fill("evenodd")}
 var c=R.cine;
 if(c&&c.e){var k=c.t/c.T,w=k<.22?ease(k/.22):k>.82?1-ease((k-.82)/.18):1,e=c.e,bx=e.x-cx,by=e.y-cy-(e.h||60)*.45;
  if(c.k==="jefe"){var dg=g.createRadialGradient(bx,by,26,bx,by,150);dg.addColorStop(0,"rgba(4,2,12,0)");dg.addColorStop(1,"rgba(4,2,12,"+(.62*w)+")");g.fillStyle=dg;g.fillRect(0,0,LW,LH);
   band(g,c,k,cx,cy,LW,LH,"#ff3d4d");var hh=Math.round(LH*.13*w);g.fillStyle="#000";g.fillRect(0,0,LW,hh);g.fillRect(0,LH-hh,LW,hh)}
  else if(c.k==="fase"){band(g,c,k,cx,cy,LW,LH,"#ffd23c");var h2=Math.round(LH*.08*w);g.fillStyle="#000";g.fillRect(0,0,LW,h2);g.fillRect(0,LH-h2,LW,h2)}}
 /* subir de nivel: pilar de luz, anillo y chispas que suben */
 if(R.lvFx>0){R.lvFx-=dt*.85;var lk=Math.max(0,R.lvFx),LP=R.P,lx=Math.round(LP.x-cx),ly=Math.round(LP.y-cy);g.save();g.globalCompositeOperation="lighter";var pg=g.createLinearGradient(lx-16,0,lx+16,0);pg.addColorStop(0,"rgba(255,210,60,0)");pg.addColorStop(.5,"rgba(255,236,150,"+(.6*lk)+")");pg.addColorStop(1,"rgba(255,210,60,0)");g.fillStyle=pg;g.fillRect(lx-16,0,32,ly+3);
  var rr2=(1-lk)*46+6;g.strokeStyle="rgba(255,226,120,"+lk+")";g.lineWidth=2;g.beginPath();g.ellipse(lx,ly,rr2,rr2*.4,0,0,TAU);g.stroke();g.lineWidth=1;g.fillStyle="rgba(255,250,210,"+lk+")";for(var si=0;si<12;si++){var sxp=lx+Math.round(Math.sin(si*2.3)*12),syp=ly-Math.round(((1-lk)*140+si*17)%(ly+4));g.fillRect(sxp,syp,1,3);g.fillRect(sxp-1,syp+1,3,1)}g.restore()}
 /* derrota: el mundo pierde color y se cierra el iris sobre ti */
 if(R.over){R.ovT=(R.ovT||0)+dt;var ok=cl((R.ovT-(N.FINAL?.75:0))/1.35,0,1),P2=R.P,gr=cl(R.ovT/.5,0,1);g.globalCompositeOperation="saturation";g.fillStyle="rgba(128,128,128,"+(N.FINAL?gr*.7+ok*.25:ok*.95)+")";g.fillRect(0,0,LW,LH);g.globalCompositeOperation="source-over";g.fillStyle="rgba(60,0,20,"+(ok*.25)+")";g.fillRect(0,0,LW,LH);if(N.FINAL&&N.FINAL.encima)N.FINAL.encima(g,t,cx,cy);
  var ir=(1-ease(ok))*Math.hypot(LW,LH)+34*(1-ok*.6),qx=P2.x-cx,qy=P2.y-16-cy;g.fillStyle="#05030d";g.beginPath();g.rect(0,0,LW,LH);g.arc(qx,qy,Math.max(1,ir),0,TAU,true);g.fill("evenodd")}
 else R.ovT=0;
 /* victoria: rayos dorados desde el héroe y barras de cine */
 if(R.won&&!R.inf){R.wnT=(R.wnT||0)+dt;var wk=cl(R.wnT/.6,0,1),P3=R.P,vx=P3.x-cx,vy=P3.y-16-cy;g.save();g.globalCompositeOperation="lighter";for(var i=0;i<12;i++){var a=i/12*TAU+t*.35;g.fillStyle="rgba(255,210,60,"+(.09*wk)+")";g.beginPath();g.moveTo(vx,vy);g.lineTo(vx+Math.cos(a-.09)*LW,vy+Math.sin(a-.09)*LW);g.lineTo(vx+Math.cos(a+.09)*LW,vy+Math.sin(a+.09)*LW);g.closePath();g.fill()}g.restore();if(N.FINAL&&N.FINAL.encima)N.FINAL.encima(g,t,cx,cy);var vh=Math.round(LH*.1*ease(wk));g.fillStyle="#000";g.fillRect(0,0,LW,vh);g.fillRect(0,LH-vh,LW,vh)}
 else R.wnT=0};

/* ---------- ganchos ---------- */
var oLU=N.levelUp;if(oLU)N.levelUp=function(ch,chest){var R=N.R;if(R&&!chest)R.lvFx=1;return oLU.apply(this,arguments)};
var oBI=N.bossIntro;N.bossIntro=function(name,stage){var R=N.R;if(R&&R.boss&&N.scr==="game")R.cine={t:0,T:2.6,e:R.boss,k:"jefe"};return oBI.apply(this,arguments)};
if(N.SEC&&N.SEC.phase){var oPh=N.SEC.phase;N.SEC.phase=function(e){var R=N.R;if(R&&e&&!e.mini&&e.boss)R.cine={t:0,T:1.4,e:e,k:"fase"};return oPh.apply(this,arguments)}}
})(N);
