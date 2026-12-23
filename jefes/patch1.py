p='/home/claude/neonia/g_jefes2.js'
s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90])
    s=s.replace(a,b)
# --- esbirros propios de NEONIA.EXE
rep('''   s.dots(t?[4,6,7,6]:[4,6,7,6,5,8,6,8],t?"#ff8a1f":"#8a5a2a")}}};
Object.keys(MIN)''','''   s.dots(t?[4,6,7,6]:[4,6,7,6,5,8,6,8],t?"#ff8a1f":"#8a5a2a")}},
 memorin:{n:"Recuerdo Corrupto",d:"Esbirro de NEONIA.EXE: una foto vieja que parpadea y salta hacia ti.",w:16,h:18,b:"j_glitch",st:[14,48,7,7,1,"j_glitch"],
  draw:function(s,f,st){var t=st==="tele",y=f%2?-1:0,o=t?1:0;s.rect(2+o,2+y,12,14,"#f4ecf8",cyl(7,8,2,16));s.rect(3+o,3+y,10,8,"#3a1a5a",flat(2),{on:1});s.poly([3+o,11+y,7+o,6+y,10+o,9+y,13+o,7+y,13+o,11+y],"#ff3d6d",flat(2),{on:1});s.ell(10+o,5+y,1.4,1.4,"#ffd23c",flat(4),{nol:1});
   s.dots([5+o,13+y,10+o,13+y],K);s.dots([7+o,14+y,8+o,14+y],"#8a5a9a");if(t)s.rect(1,6+y,14,1,"#2cf5ff",flat(3),{on:1})}},
 ojito:{n:"Ojito de NEONIA",d:"Esbirro de NEONIA.EXE: te vigila a distancia, abre la pupila y dispara tres datos.",w:18,h:16,b:"j_flag",st:[20,0,0,8,2,"j_flag"],fly:1,
  draw:function(s,f,st){var t=st==="tele",y=f%2;s.poly([0,7+y,5,2+y,13,2+y,18,7+y,13,12+y,5,12+y],"#8a1040",sph(7,5+y,10,8,.1));s.ell(9,7+y,5,4.2,"#f4ecf8",sph(7,5+y,6,5,.2));s.ell(9,7+y,t?3.2:2.4,t?3.2:2.6,"#ff3d6d",flat(t?3:2),{nol:1});s.rect(8.5,5+y,1,4,K,flat(0),{nol:1});s.dot(7,5+y,"#ffffff");s.dots([5,14+y,9,15,13,14+y],"#ff3d6d",3)}}};
Object.keys(MIN)''')
rep('foquito:"El Gran Apagón"};','foquito:"El Gran Apagón",memorin:"NEONIA.EXE",ojito:"NEONIA.EXE"};')
rep('bul(e.x,e.y-12,a+i*.2,84,{c:"#ffd23c",s:"bandera",','bul(e.x,e.y-12,a+i*.2,84,{c:e.t==="ojito"?"#ff3d6d":"#ffd23c",s:e.t==="ojito"?"data":"bandera",')
rep('''var t=pick(["conito","archivito","calaquita","rudito","kilito","dulcito"]);summon(e,t,2+lv,6,52);say(e,"Ecos de los que venciste.")''','''summon(e,"memorin",2+lv,6,52);if(lv>=2)summon(e,"ojito",lv-1,2,72);say(e,"Esto es lo que queda de ustedes.")''')
rep('{n:"jArchivos",mem:"El Virus Rey"}]','{n:"jCorrupto",mem:"El Virus Rey"},{n:"jEcos"}]')
rep('{n:"jSinFrenos",mem:"El Gusano Tren"},V("copia",{l:["laser","muro","tiles"]})]]','{n:"jSinFrenos",mem:"El Gusano Tren"},{n:"jEcos"},V("copia",{l:["laser","muro","tiles"]})]]')
# --- vuelta a la orilla compartida por el tren y NEONIA.EXE
a=s.index('   if(e.jLoop>0){var Q=ar();'); b=s.index("   follow(e,\"vagoncito\")}")
loop=s[a:b].strip()
s=s[:a]+'   loopTick(e,dt);\n'+s[b:]
a=s.index('draw:function(g,e,t,top){if(top||!e.jLoopW'); b=s.index('},\n virus:{tick:')
body=s[a+len('draw:'):b]
s=s[:a]+'draw:loopDraw'+s[b:]
rep('var MECH={\n bache:{},','/* vuelta completa por la orilla: primero se pinta la ruta, luego corre por ella (tren y NEONIA.EXE) */\nfunction loopTick(e,dt){'+loop+'}\nvar loopDraw='+body+';\nvar MECH={\n bache:{},')
rep(' neoniaexe:{}};',' neoniaexe:{tick:function(e,dt){loopTick(e,dt)},draw:loopDraw}};')
s=s.replace('J.loopWarn={t:0,d:1};','')
# --- errores visibles
rep('try{console.warn("jefes2",x)}catch(y){}','console.error("jefes2:",J.err)')
# --- icono del carril: siempre dentro de la pantalla, sin escalar
a=s.index('    var ic=SK[h.skin]&&SK[h.skin](),ex='); b=s.index('    if(h.skin==="tren"){g.fillStyle=bl?"#ffd23c":"#c8a020"')
s=s[:a]+'''    var ic=SK[h.skin]&&SK[h.skin](),cm=R_().cam,ex=h.dir>0?Math.max(h.x0,cm.x)+3:Math.min(h.x1,cm.x+N.LW)-3;if(ic&&Math.floor(t*5)%2){g.save();g.translate(Math.round(ex),Math.round(h.y+h.hw*.6-ic.height));if(h.dir<0)g.scale(-1,1);g.drawImage(ic,0,0);g.restore()}
'''+s[b:]
# --- regla: con el jefe vivo solo hay esbirros suyos
rep('/* ======================= 5 · GANCHOS ======================= */','''/* ======================= 5 · SOLO ESBIRROS DEL JEFE =======================
   Con un jefe normal en pantalla no queda ni entra ningún bicho genérico del stage:
   · al llegar corre a todos (los normales sueltan su gema; élites y minijefe dejan su cofre), cancela los eventos que traen
     oleadas (estampida, serenata, piñata gigante) y las escuadras que venían en camino;
   · N.G.spawn se bloquea para cualquier tipo ajeno y lo que aparezca por dentro del motor se borra en el mismo cuadro, antes de dibujarse;
   · en su lugar, un goteo ligero de esbirros propios (solo lo genera el anfitrión; al invitado le llegan por la red). */
var OWN={bache:["conito"],pinatota:["dulcito"],antenon:["satelitin"],tren:["vagoncito"],virus:["archivito","popupcito"],rueda:["canastilla"],catrina:["velita","calaquita"],enmascarado:["rudito"],tortilladora:["kilito"],
 ajolote:["charal","lirio"],arbitro:["abanderado"],serpiente:["serpentin","serpiseg"],antivirus:["enfermerobot"],apagon:["foquito"],neoniaexe:["memorin","ojito"]};
/* goteo: tipo, cuántos por tanda, tope vivos, cada cuántos segundos */
var DRIP={bache:["conito",2,3,9],pinatota:["dulcito",2,3,9],virus:["archivito",2,4,9],rueda:["canastilla",1,2,11],catrina:["calaquita",2,3,10],enmascarado:["rudito",1,2,11],tortilladora:["kilito",2,3,9],ajolote:["charal",4,6,9],
 arbitro:["abanderado",1,2,12],serpiente:["serpentin",2,3,10],antivirus:["enfermerobot",1,1,16],apagon:["foquito",2,3,9],neoniaexe:["memorin",2,3,9]};
function owned(b,e){return e===b||(OWN[b.bid]||[]).indexOf(e.t)>=0&&!e.boss&&!e.mini&&!e.elite}
function banish(R,b){var c=R.cam,hunt=0;for(var i=0;i<R.E.length;i++){var q=R.E[i];if(q.dead||owned(b,q))continue;if(q.hunter)hunt++;
  if(!q._jout){q._jout=1;var vis=c&&q.x>c.x-10&&q.x<c.x+N.LW+10&&q.y>c.y-10&&q.y<c.y+N.LH+20&&!(q.spT>.38);if(vis)G().burst(q.x,q.y-(q.h||16)*.5,"#8a7a9a",5);
   if(q.elite||q.mini)G().drop("chest",q.x,q.y,1);else if(vis&&q.xp>0)G().drop("gem",q.x,q.y,q.xp)}
  q.dead=1;if(R.mini===q){R.mini=null;if(R.say&&R.say.e===q)R.say=null}}
 if(hunt&&DRIP[b.bid])summonNear(b,DRIP[b.bid][0],2,5)}
var EVB={estampida:1,serenata:1,pinata:1};
function clearWaves(R){if(R.ev&&EVB[R.ev.k]){var X=N.EVX&&N.EVX[R.ev.k];if(R.ev.k==="pinata"&&R.pin){R.pin.dead=1;R.pin=null}else if(X&&X.end)X.end(R);R.ev=null}if(R.sq){if(R.sq.pend)R.sq.pend.length=0;R.sq.cur=null}}
function summonNear(b,t,n,cap){var P=R_().P;return summon({x:P.x,y:P.y,get dead(){return b.dead}},t,n,cap,92)}
var oGS=N.G.spawn;N.G.spawn=function(t,x,y,o){var R=N.R,b=R&&R.boss;if(b&&!b.dead&&Bx[b.bid]&&!(N.SH&&N.SH.allow)&&!(o&&(o.boss||o.mini))&&(OWN[b.bid]||[]).indexOf(t)<0)return null;return oGS.apply(this,arguments)};
function drip(R,b,dt){var d=DRIP[b.bid];if(!d||R.mirror||b.trans>0)return;J.dr=(J.dr==null?6:J.dr)-dt;if(J.dr>0)return;J.dr=d[3]*(R.pl>1?.8:1);summon(b,d[0],d[1],d[2]+(R.pl>2?2:0),58)}

/* ======================= 6 · GANCHOS ======================= */''')
rep("J.lore=b.lore.slice();J.loreT=R.t+2.7}","J.lore=b.lore.slice();J.loreT=R.t+2.7;J.dr=7;clearWaves(R);banish(R,e)}")
rep("  var M=MECH[b.bid];if(M&&M.tick)M.tick(b,dt,R,dmg);","  banish(R,b);if(R.ev&&EVB[R.ev.k])clearWaves(R);drip(R,b,dt);\n  var M=MECH[b.bid];if(M&&M.tick)M.tick(b,dt,R,dmg);")
rep("J.MIN=MIN;J.B=Bx;","J.MIN=MIN;J.B=Bx;J.OWN=OWN;")
open(p,'w').write(s)
