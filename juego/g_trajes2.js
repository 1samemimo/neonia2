/* NEONIA · TRAJES DE TEMPORADA (12 dic – 6 ene): Reina de Oriente (Nova), Rey del desierto (Volt) y Doña Rosca (Lupe).
   Salen en la máquina De Reyes o se compran con chips mientras dure la temporada; el que lo gana se lo queda para siempre. */
(function(N){"use strict";
var AH=N.AH,X=N.X,U=N.UI;if(!AH||!AH.traje||!AH.kit||!X||!U)return;
var Q=AH.kit,M=Q.M,sq=Q.sq,tone=Q.tone,sph=Q.sph,tail=Q.tail,ORO=Q.ORO,BLA=Q.BLA,CIA=Q.CIA,L=[];
function str(s,x1,y1,x2,y2,m,t,ik,r){Q.str(s,x1,y1,x2,y2,m,t,ik,r,1)}
function so(s,x1,y1,x2,y2,m,t,r){Q.str(s,x1,y1,x2,y2,m,t,null,r)}
function P(s,p,m,b,ik,ax,ay){var x=0,y=0,n=p.length/2;for(var i=0;i<p.length;i+=2){x+=p[i]/n;y+=p[i+1]/n}ax=ax==null?.05:ax;ay=ay==null?.05:ay;s.poly(p,m,function(u,v){return tone((b==null?.5:b)-(u-x)*ax-(v-y)*ay)},{ink:ik})}
function E(s,x,y,rx,ry,m,b,ik){s.ell(x,y,rx,ry,m,sph(x-rx*.25,y-ry*.3,rx*1.15,ry*1.15,b||.1),{ink:ik})}
function px(s,x,y,w,h,c){sq(s,x,y,w,h,c)}
var REY=M(["#1a0a3c","#36166e","#5c2ab4","#8c5ae8","#caa8ff"]),GRA=M(["#380618","#7a0e2a","#c4203c","#f05058","#ffb0a0"]),ARM=M(["#7a6a88","#b8a8c4","#ece2f0","#ffffff","#ffffff"]),TUR=M(["#06303a","#0c6270","#16a6a6","#5ce2d2","#cffff4"]),ARE=M(["#5a3416","#9a6428","#dca04a","#f8d488","#fff4cc"]),PAN=M(["#5c2a10","#a05a1e","#e09a48","#f8c880","#fff0c8"]),VER=M(["#0c3420","#1a6a38","#30a850","#78dc78","#d0fcb8"]),NOC=M(["#0a0e34","#16205c","#26389a","#4a68d8","#a0b8ff"]);
function T(h,k,n,o){AH.traje(h,k,o);L.push({h:h,tr:k,n:n})}
/* armiño: cuello blanco con motitas */
function armi(s,p,ik,m){P(s,p,ARM,.6,ik,.03,.05);m.forEach(function(q){px(s,q[0],q[1],.9,1.4,"#2a1838")})}
/* corona de picos sobre el pelo; x,y = centro de la banda */
function corona(s,x,y,w,al,gem){P(s,[x-w,y+1.8,x-w-.8,y-al,x-w*.55,y-1.4,x-w*.36,y-al-1.6,x,y-1.6,x+w*.36,y-al-1.6,x+w*.55,y-1.4,x+w+.8,y-al,x+w,y+1.8],ORO,.62,"co",.03,.06);str(s,x-w,y+1.7,x+w,y+1.5,ORO,4,"co",.7);[-w*.8,-w*.36,w*.36,w*.8].forEach(function(d,i){E(s,x+d,y-(i%3?al+1.4:al)*.98,.9,.9,ARM,.3,"cp"+i)});E(s,x,y+.2,1.5,1.4,gem,.3,"cg");px(s,x-.6,y-.5,.8,.8,"#ffffff");px(s,x-w*.62,y+.1,1.3,1.1,"#2cf5ff");px(s,x+w*.48,y+.1,1.3,1.1,"#2cf5ff")}
/* capa que ondea: cuelga de los hombros */
function capaW(n){return function(c,q){return q===n?tail(c,24,22,1.4+2.2*(c.p.sp||0),c.p.ph||0,.85):undefined}}

/* ---------- NOVA · Reina de Oriente ---------- */
T("nova","reina","Reina de Oriente",{leg:NOC,shin:NOC,boot:GRA,sole:ORO,hand:ARM,arm:[[REY,0,1.45],[ARM,1.3,1.6,.2],[ORO,1.6,1.85,.2]],
 re:{tela:REY,"torso.tela":REY,"an.tela":REY,"af.tela":REY,"legs.tela":NOC,"legs.blanco":GRA,"legs.gris":NOC,naranja:GRA,rojo:GRA,"torso.oro":ORO,"torso.blanco":ARM},
 atras:["manto"],wv:capaW("manto"),
 pinta:{
  manto:function(s){P(s,[30,21.6,24,20.6,15.4,28,10.6,39.4,16,43.6,24.6,42.8,29.6,33],GRA,.5,"mt",.035,.02);P(s,[24,21,17,29.4,13.6,38.8,16.8,41,21.4,30],GRA,.24,"mt",.03,.02);P(s,[10.6,39.2,16,43.4,24.6,42.6,24.8,45,15.6,46,9.6,41.4],ARM,.6,"mb",.03,.05);[[12.4,41.4],[15.6,43.6],[19,43.6],[22.6,43.2]].forEach(function(q){px(s,q[0],q[1],1,1.5,"#2a1838")});[[17,33],[21.4,36.6],[16.6,37.6]].forEach(function(q){px(s,q[0]-.8,q[1],2.4,.8,"#ffd23c");px(s,q[0],q[1]-.8,.8,2.4,"#ffd23c")})},
  torso:function(s){P(s,[25.8,25,31.4,24.8,32,32,25.4,32.4],ORO,.4,"pe",.04,.05);[[27,26.6],[29.6,26.4],[28.2,28.8],[27,31],[29.8,30.8]].forEach(function(q){px(s,q[0],q[1],.9,.9,"#fff6c8")});str(s,22.8,32.2,34.2,31.8,GRA,3,"ci",1);E(s,28.6,32,1.7,1.5,CIA,.3,"he");armi(s,[21.6,22,28.4,24.2,35.2,21.6,35.4,25.2,28.6,28,21.2,25.6],"ar",[[23,23.4],[26,25.4],[30.4,25.4],[33.4,23.4]])},
  head:function(s){corona(s,29.4,9.6,7.2,4,GRA)}},
 sobre:function(s,c,x,y){P(s,[x-3.6,y-2.6,x+2.8,y-3,x+3.2,y+1.6,x-3.8,y+2.2],REY,.62,"ho",.06,.07);so(s,x-3.6,y+1.8,x+3,y+1.4,ORO,4,.6)}});

/* ---------- VOLT · Rey del desierto ---------- */
T("volt","desierto","Rey del desierto",{leg:GRA,shin:GRA,boot:ARE,sole:ORO,hand:Q.PIEL.lup,arm:[[TUR,0,1.4],[ORO,1.3,1.6,.2],[Q.PIEL.lup,1.5,1.9]],del:["acc"],
 re:{"torso.tela":TUR,tela:TUR,"legs.naranja":GRA,"legs.rojo":GRA,"legs.tela":ARE,"legs.gris":ARE,"legs.blanco":ARE,"torso.naranja":TUR,"torso.rojo":TUR,"torso.oro":ORO,"legs.oro":ORO,"torso.cian":ORO,"head.oro":ORO},
 atras:["manto"],wv:capaW("manto"),
 pinta:{
  manto:function(s){P(s,[29,21.4,22.4,20.6,14.6,28,10.8,38.4,15,42.4,23.6,41.8,28.6,32.6],NOC,.5,"mt",.035,.02);P(s,[22.4,21,16.4,29,13.6,37.6,16.4,40,20.6,30],NOC,.26,"mt",.03,.02);so(s,11,38.8,15.4,42.2,ORO,4,.8);so(s,15.4,42.2,23.6,41.6,ORO,3,.8);[[17,31],[20.6,35],[16,36.4],[22.6,38.6]].forEach(function(q){px(s,q[0]-.8,q[1],2.4,.8,"#fff0b0");px(s,q[0],q[1]-.8,.8,2.4,"#fff0b0")})},
  torso:function(s){P(s,[20.8,22,32,21.8,32.8,31.4,20.6,31.8],TUR,.5,"tu",.05,.05);P(s,[25.2,22,28.4,22,27.6,31.6,25.8,31.6],ARE,.6,"fr",.04,.04);[23.6,26,28.4].forEach(function(y){px(s,26.1,y,1.3,1.1,"#c4203c")});so(s,24.9,22.2,25.5,31.4,ORO,4,.45);so(s,28.7,22.2,27.9,31.4,ORO,3,.45);str(s,20.4,32.2,32.8,31.8,GRA,3,"fj",1.2);P(s,[22,32.4,25,32.4,24.4,38.4,22.6,37.2,21.2,38.6],GRA,.5,"fc",.05,.03);str(s,23,21.6,31,21.4,ORO,3,"cu",.9)},
  head:function(s){/* turbante de vueltas, joya y pluma */P(s,[31,8.4,33.4,1.4,37.4,-1.4,37,3.4,33.8,8.8],TUR,.62,"pl",.04,.03);so(s,32.4,8,36.4,.4,TUR,4,.4);
   s.fill(function(x,y){var u=(x-28)/8.8,v=(y-10.2)/6.4;return u*u+v*v<1&&y<13.4+(x-28)*-.05},[18,2,38,15],ARM,sph(25.4,6.4,10.4,8,.15),{ink:"tb"});[[20,12.6,33,5.2],[22.6,14,36,8.4],[19.8,9.4,28,4.2]].forEach(function(q){so(s,q[0],q[1],q[2],q[3],ARM,1,.5)});so(s,20,13.4,36.4,12.6,ORO,3,.9);P(s,[19.6,12,16.4,17,15.2,23.6,18.4,22,21.4,15],ARM,.5,"co",.05,.03);so(s,15.6,22.4,18.2,21.2,ORO,3,.6);E(s,30.6,9.6,2.2,2.3,GRA,.3,"jo");px(s,29.8,8.6,1,1,"#ffe0d0");str(s,28.9,12,32.4,11.8,ORO,4,"jb",.6)}},
 sobre:function(s,c,x,y){P(s,[x-3.6,y-2.8,x+2.8,y-3.2,x+3.2,y+1.4,x-3.6,y+2],TUR,.62,"ho",.06,.07);so(s,x-3.4,y+1.6,x+3,y+1.2,ORO,4,.7)}});

/* ---------- LUPE · Doña Rosca ---------- */
T("lupe","rosca","Doña Rosca",{leg:GRA,shin:GRA,boot:GRA,sole:ARM,arm:[[VER,0,1.2],[Q.PIEL.lup,1.1,1.95]],front:["nk","hd","ht","er","hj"],
 re:{tela:GRA,"torso.tela":[GRA,.15,1],gris:[GRA,.15,1],blanco:[ARM,.2,1],cian:VER,"legs.tela":GRA},
 mid:function(s,c){var J=c.J,p=c.p,a=J.nl.k,b=J.fl.k,x=J.hip[0],y=J.hip[1],w=Math.sin(((p.ph||0)-.15)*Math.PI*2)*1.4*(p.sp||0),m=Math.max(a[0],b[0]),l=Math.min(a[0],b[0]);P(s,[x-3,y-1.4,x+4.2,y-1.4,m+3,y+4,m+2+w,y+8,(l+x)/2-.4,y+8.4+w,l-2.4+w,y+7.4,x-3.6,y+3.4],GRA,.5,"fa",.06,.03);so(s,l-1.8+w,y+6.4,m+1.8+w,y+6.9,ARM,3,.8);so(s,l-1.4+w,y+4.8,m+1.6+w,y+5.2,VER,3,.45)},
 pinta:{
  torso:function(s){/* mandil con holán y una rosquita bordada */P(s,[22.6,24.6,30.4,24.4,31.6,34.6,21.6,35],ARM,.6,"ma",.04,.03);s.ell(26.6,29.2,2.8,2.4,PAN,sph(26,28.4,3.2,2.8,.2),{ink:"rb"});s.ell(26.6,29.2,1,.8,"#fff2f0",null,{fx:1});px(s,24.8,28,1,1,"#e8304e");px(s,28,28.2,1,1,"#30a850");px(s,26.2,31,1,.9,"#e8304e");so(s,21.6,34.8,31.6,34.4,GRA,3,.6)},
  gorro:function(s){/* la rosca de sombrero */var cx=26,cy=9.6;s.ell(cx,cy,10.6,5,PAN,sph(cx-3.4,cy-2.8,12,6.4,.22),{ink:"ro"});s.ell(cx+.2,cy-.7,4.2,1.7,GRA,function(){return 0},{ink:"ho"});[[-8,-.4,"#e8304e"],[-5.6,2.6,"#30a850"],[-1,3.6,"#fff6f0"],[3.6,3,"#e8304e"],[7.4,1,"#30a850"],[6.4,-2.6,"#fff6f0"],[-5.4,-3,"#fff6f0"],[1,-3.9,"#e8304e"]].forEach(function(q){px(s,cx+q[0]-1.1,cy+q[1]-.6,2.4,1.3,q[2])});[[-7,-2],[-3.4,2.2],[2,1.8],[5,-.6],[-2.6,-3.2]].forEach(function(q){px(s,cx+q[0],cy+q[1],.8,.8,"#ffffff")});
   /* el monito se asoma */E(s,cx+1,cy-4.6,1.8,1.8,ARM,.3,"mk");px(s,cx+.4,cy-4.9,.8,.9,"#2a1838");px(s,cx+1.8,cy-4.9,.8,.9,"#2a1838")}}});

/* ---------- al catálogo, hasta el final para no mover los números guardados ---------- */
var K0=N.SKINS.length;L.forEach(function(q){N.SKINS.push({n:q.n,c:1600,f:"traje",h:q.h,tr:q.tr,g:"Temporada de Reyes",temp:1})});
X.trajesTemp=function(){return L.map(function(q,i){return[q.h,K0+i]})};
function viva(){return!!(N.TEMPORADA&&N.TEMPORADA.viva())}
var oR=X.skinRow;X.skinRow=function(id,redraw){var w=oR.apply(this,arguments);try{X.trajesTemp().forEach(function(q){if(q[0]!==id)return;var k=q[1],K=N.SKINS[k],own=X.skinOwned(id,k);if(!own&&!viva())return;var cur=((N.S.skin&&N.S.skin[id])|0)===k,h=U.h,d=h("div","trj"+(cur?" on":"")),c=U.heroCanvas(id,144,"idle"),t=h("div","trT"),b;c.dataset.sk=k;d.appendChild(c);t.appendChild(h("small",null,K.g+(own?"":" · quedan "+N.TEMPORADA.dias()+" días")));t.appendChild(h("b",null,K.n));
  if(own)b=U.btn(cur?"✓ Puesto":"Ponérselo","prim",function(){N.S.skin[id]=cur?0:k;N.save();SFX.play("elegir");redraw()});else{var can=N.S.chips>=K.c;b=U.btn(K.c.toLocaleString("es-MX")+" chips",can?"prim":"locked",function(){if(N.S.chips<K.c)return;N.S.chips-=K.c;N.S.skins[id+":"+k]=1;N.S.skin[id]=k;N.save();if(N.unlock)N.unlock("skin1");SFX.play("cofre");N.toast("¡Traje nuevo!",K.n);redraw()})}
  t.appendChild(b);d.appendChild(t);w.insertBefore(d,w.children[1]||null)})}catch(e){console.warn("trajes de temporada",e)}return w};
})(N);
