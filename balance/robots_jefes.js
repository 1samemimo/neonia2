T.JE=['bache','pinatota','antenon','tren','virus','rueda','catrina','enmascarado','tortilladora','ajolote','arbitro','serpiente','antivirus','apagon','neoniaexe'];
T.BJ={
 bache:function(e,M,P,Q){var a=Math.atan2(P.y-M.y,P.x-M.x)+.15;T.go(M.x+Math.cos(a)*128,M.y+Math.sin(a)*84,4)},
 pinatota:function(e,M,P,Q){var L=M.c.filter(c=>!c.m).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(L[0])T.go(L[0].x,L[0].y,3)},
 antenon:function(e,M,P,Q){T.go(Q.x+Math.cos(M.a)*66,Q.y+Math.sin(M.a)*46,4)},
 tren:function(e,M,P,Q){if(M.l!==M.s)T.go(M.pl[0],M.pl[1],4);else T.go(M.pl[0],Q.y-M.s*46,4)},
 virus:function(e,M,P,Q){var L=M.c.filter(c=>c.b&&!c.o).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(!L[0])return;var c=L[0],gx=c.x,gy=c.y;/* camina por los pasillos entre cuadros */var sx=c.x+(P.x>c.x?29:-29);if(Math.abs(P.y-c.y)>10){if(Math.abs(P.x-sx)>4){var ey=[-1,0,1,2].map(k=>Q.y+6-66+k*44+ (k-0)*0);var cy=[Q.y-60,Q.y-16,Q.y+28,Q.y+72].sort((a,b)=>Math.abs(a-P.y)-Math.abs(b-P.y))[0];if(Math.abs(P.y-cy)>4){gx=P.x;gy=cy}else{gx=sx;gy=cy}}else{gx=sx;gy=c.y}}T.go(gx,gy,3)},
 rueda:function(e,M,P,Q){var b=null,bd=1e9;for(var i=0;i<8;i++){if(![0,1,0,1,0,2,0,1][i])continue;var a=M.a+(i+.5)/8*6.2832,x=Q.x+Math.cos(a)*76,y=Q.y+Math.sin(a)*53,d=Math.hypot(x-P.x,y-P.y);if(d<bd){bd=d;b=[x,y]}}T.go(b[0],b[1],4)},
 catrina:function(e,M,P,Q){var q=M.p[M.i];if(q)T.go(q[0],q[1],4)},
 enmascarado:function(e,M,P,Q){if(M.f==='s'){var a=M.fj?Math.atan2(P.y-M.y,P.x-M.x):0;if(M.fj){if(T._f!==M){T._f=M;T._a=Math.atan2(Q.y-M.y,Q.x-M.x)}T.go(M.x+Math.cos(T._a)*80,M.y+Math.sin(T._a)*60,3)}else T.orb({x:Q.x,y:Q.y},60)}else T.go(e.x+(P.x>e.x?38:-38),e.y+8,4)},
 tortilladora:function(e,M,P,Q){var a=M.a-Math.PI/2;T.go(Q.x+Math.cos(a)*26,Q.y+Math.sin(a)*18,4)},
 ajolote:function(e,M,P,Q){var cur=M.p.filter(o=>o.h<=0&&Math.hypot(P.x-o.x,(P.y-o.y)*1.45)<21)[0];if(cur&&cur.s<.75){T.dir={x:0,y:0};return}var L=M.p.filter(o=>o.h<=0&&o!==cur&&o.s<.3).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(L[0])T.go(L[0].x,L[0].y,4)},
 arbitro:function(e,M,P,Q){var b=M.b,ex=e.x+Math.cos(M.t*1.15)*20,dx=b.x-ex,dy=b.y-(e.y-10),l=Math.hypot(dx,dy)||1,tx=b.x+dx/l*26,ty=b.y+dy/l*26;if(Math.hypot(b.vx,b.vy)>40)return T.go(b.x+dx/l*40,b.y+dy/l*40,4);if(Math.hypot(tx-P.x,ty-P.y)<10||T._k>0){T._k=(T._k||12)-1;T.go(b.x-dx/l*20,b.y-dy/l*20,1)}else T.go(tx,ty,4)},
 serpiente:function(e,M,P,Q){var b=null,bd=1e9;M.p.forEach(o=>{var a=M.a+Math.PI,x=o.x+Math.cos(a)*46,y=o.y+Math.sin(a)*34,d=Math.hypot(x-P.x,y-P.y);if(d<bd){bd=d;b=[x,y]}});T.go(b[0],b[1],4)},
 antivirus:function(e,M,P,Q){T.go(e.x,e.y,4)},
 apagon:function(e,M,P,Q){var L=M.p.filter(o=>!o.on).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(L[0])T.go(L[0].x,L[0].y,4)},
 neoniaexe:function(e,M,P,Q){if(M.f==='m'){var a=Math.atan2(e.y-M.ay,e.x-M.ax);T.go(e.x+Math.cos(a)*52,e.y+Math.sin(a)*46,4)}else{var r=N.PEL.B.neoniaexe.rec(M),cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2;T.go(P.x+(P.x>cx?1:-1)*30,P.y+(P.y>cy?1:-1)*30,2)}}};
T.jefe=function(si,o){o=o||{};T.t0=o.t0||560;T.start(si);var R=N.R,P=R.P;T.dir=null;T.step(1);R.bossCalled=1;R.bf={dmg:5};var e=N.BOSS.spawn(R.S.boss,false);T.step(.3);e.hp=e.max=(o.hp||e.max*40);if(e._pe)e._pe.hp=e.hp;T.step(4);if(o.ph>1){e.hp=e.max*(o.ph===2?.6:.3);T.step(2);if(o.ph===3)T.step(2)}T.E=e;return e};
/* fuerza el momento y lo juega con el bot; devuelve cómo acabó */
T.momento=function(id,caps,s){var e=T.E,S=e._pe,P=N.R.P,Q=N.R.arena,o={caps:{},tr:{}};N.dbgDmg={};N.PEL.log=0;o.f=N.PEL.forzar();var t0=N.R.t,M=S.M,hp=P.hp;T.maxEB=T.maxE=0;
 T.step(s||18,function(i){P.hp=Math.max(P.hp,5000);if(!S.M){o.dur=+(N.R.t-t0).toFixed(1);o.gano=e.tired>1.5;o.t=e.tired;return 1}if(e.dead)return 1;for(var k in caps)if(!o.caps[k]&&caps[k](e,S.M,P,Q))o.caps[k]=T.shot();var tk=id==='virus'?'n'+S.M.n:null;if(tk)o.tr[tk]=(o.tr[tk]||0)+1;if(id==='virus'&&i%40===0)(o.pos=o.pos||[]).push([P.x-Q.x|0,P.y-Q.y|0,S.M.c.map(c=>(c.b?'B':'-')+(c.o?'!':'')).join('')]);if(!T.quieto)T.BJ[id](e,S.M,P,Q);else T.dir={x:0,y:0}});
 T.dir=null;o.dmg=N.dbgDmg;o.err=N.PEL.err||N.J2.err||null;o.edmg=e.dmg;o.ctrl=!!S.ctrl;o.hide=e.hide;o.under=e.under||0;o.ev=N.R.ev&&N.R.ev.k||null;o.spc=+P.spc.toFixed(1);o.max=[T.maxEB,T.maxE];return o};0
