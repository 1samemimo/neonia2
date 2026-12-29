/* NEONIA · COFRES CON ESPECTÁCULO: antes eran iconos girando; ahora hay un cofre de verdad.
   Cae, truena contra el piso, tiembla con la luz saliéndose, revienta la tapa y los premios brincan uno por uno.
   Si trae evolución, se ve la receta: tu arma y su mejora se juntan y sale el arma nueva. Un toque lo acelera; nada se pierde. */
(function(N){"use strict";
var U=N.UI,OV=document.getElementById("ov");if(!U||!OV||!N.icoUI||typeof PX==="undefined"||!N.chestOpen)return;
var h=U.h,btn=U.btn,M=Math,TAU=M.PI*2,rd=M.round,fl=M.floor,sn=M.sin,cs=M.cos,CF=N.COFRE={err:null},INK="#120a24";
function warn(e){if(!CF.err){CF.err=String(e&&e.stack||e);console.warn("cofre",e)}}
function R(g,x,y,w,q,c){g.fillStyle=c;g.fillRect(rd(x),rd(y),rd(w),rd(q))}
function cl(v,a,b){return v<a?a:v>b?b:v}
/* ---------- el cofre: tres maderas (élite, minijefe, evolución) ---------- */
var PA={eli:{ma:"#a85a2c",mb:"#7a3c22",or:"#ffc83a",jo:"#2cf5ff",in:"#2a0f1c"},min:{ma:"#7a3ab8",mb:"#54248a",or:"#ffd23c",jo:"#ff4fd8",in:"#1c0a34"},evo:{ma:"#2c2a4e",mb:"#1c1a38",or:"#ffe27a",jo:"#ff5ab8",in:"#0c0620"}},CA={};
function cofre(t,ab){var k=t+ab;if(CA[k])return CA[k];var s=new PX.S(92,84,PA[t]),i,y=78;
 function tabla(x0,y0,x1,y1,sk){s.poly([x0,y0,x1,y0,x1-sk,y1,x0+sk,y1],"ma",function(u,v){var n=fl((u-x0)/9);return(u-x0)%9<1?0:n%2?(v<y0+3?3:2):(v>y1-4?1:2.4)})}
 if(ab===2){/* tapa echada hacia atrás, por dentro */s.poly([13,40,79,40,73,14,19,14],"mb",function(u,v){return v<18?3:v>34?0:1});s.poly([19,36,73,36,69,18,23,18],"in",1);for(i=0;i<3;i++)s.poly([19+i*24,40,25+i*24,40,25+i*23,13,20+i*23,13],"or",function(u,v){return v<18?4:2});s.poly([14,40,78,40,72,48,20,48],"in",0)}
 tabla(12,44,80,y,4);s.poly([10,42,82,42,81,49,11,49],"or",function(u,v){return v<44.4?4:v>47.4?1:u<34?3:2});
 [[14,20],[42,50],[72,78]].forEach(function(q){s.poly([q[0],49,q[1],49,q[1]-(q[0]>60?3:0),y,q[0]+(q[0]<20?3:0),y],"or",function(u,v){return u<q[0]+2?3:u>q[1]-2?1:2})});s.poly([15,y-5,77,y-5,76,y,16,y],"or",function(u,v){return v<y-3.4?3:1});
 [17,75].forEach(function(x){[54,62,70].forEach(function(v){s.ell(x,v,1.2,1.2,"#fff6d0",null,{fx:1,on:1,nol:1})})});
 if(ab!==2){var d=ab===1?-4:0;/* tapa cerrada (o entreabierta) */s.fill(function(u,v){var a=(u-46)/37,b=(v-43-d)/25;return v<43+d&&a*a*a*a+b*b<1},[8,14,84,44],"ma",function(u,v){return v<24+d?3:v<31+d?2.4:v<38+d?2:1});[[14,21],[42,50],[71,78]].forEach(function(q){s.fill(function(u,v){var a=(u-46)/37.6,b=(v-43-d)/25.8;return v<43+d&&u>q[0]&&u<q[1]&&a*a*a*a+b*b<1},[q[0],14,q[1],44],"or",function(u,v){return v<22+d?4:u<q[0]+2?3:2})});s.poly([9,38+d,83,38+d,83,43+d,9,43+d],"or",function(u,v){return v<40+d?4:u<34?3:1.6});if(ab===1)s.poly([12,39.4,80,39.4,80,42,12,42],"#fffbe0",null,{fx:1})}
 /* cerradura con joya */s.poly([38,40,54,40,54,56,46,61,38,56],"or",PX.sph(43,45,12,14,.2));s.ell(46,48.4,4.6,4.8,INK,null,{fx:1});s.ell(46,48,3.4,3.6,"jo",PX.sph(45,46.6,4,4,.3),{nol:1});s.rect(44.4,46,1.4,1.4,"#ffffff",null,{fx:1,nol:1});
 return CA[k]=s.render({vivo:1})}
CF.cofre=cofre;
function rayos(g,x,y,t,n,a,cols){g.save();g.globalAlpha=a;for(var i=0;i<n;i++){var b=i/n*TAU+t*.5;g.fillStyle=cols[i%cols.length];g.beginPath();g.moveTo(x,y);g.lineTo(x+cs(b-.1)*520,y+sn(b-.1)*520);g.lineTo(x+cs(b+.1)*520,y+sn(b+.1)*520);g.fill()}g.restore()}
function dato(c){if(c.k==="fus"){var F=N.fusInfo(c.a,c.b);return["Fusión","¡"+F.n+"!",F.d]}if(c.k==="evo"){var E=N.EVO[c.id];return["Evolución",E.n,E.d+(E.why?" "+E.why:"")]}if(c.k==="w")return[c.nw?"Arma nueva":"Arma",N.WEAP[c.id].n,c.nw?"Nivel 1":"Sube a nivel "+c.lv];if(c.k==="p")return[c.lv===1?"Mejora nueva":"Mejora",N.PASS[c.id].n,"Nivel "+c.lv];return["Premio","Bolsa de chips","+30 chips"]}
N.chestOpen=function(rw){var Rn=N.R,evo=rw.filter(function(c){return c.k==="evo"||c.k==="fus"})[0],tp=evo?"evo":rw.length>1?"min":"eli",col=evo?["#ff4fd8","#ffd23c","#2cf5ff","#8a6aff"]:tp==="min"?["#ffd23c","#ff8ad8"]:["#ffd23c","#fff0b0"],sv=!!(N.S.opts&&N.S.opts.rm),des=!N.S.opts||N.S.opts.flash!==0;
 var d=h("div","chestov cofX"+(evo?" evo":"")),cv=document.createElement("canvas"),z=M.max(2,M.min(4,fl(M.min(innerWidth/190,innerHeight/250)))),W=M.ceil(innerWidth/z),H=M.ceil(innerHeight/z);cv.width=W;cv.height=H;cv.style.width=W*z+"px";cv.style.height=H*z+"px";d.appendChild(cv);
 var ti=h("h2",null,evo?(evo.k==="fus"?"¡Cofre de fusión!":"¡Cofre de evolución!"):rw.length>1?"¡Cofre del minijefe!":"¡Cofre!"),fi=h("div","cofP n"+rw.length),pie=h("div","cofB");d.appendChild(ti);d.appendChild(fi);d.appendChild(pie);OV.appendChild(d);SFX.play("woosh");
 var tapa=!!OV.querySelector(".res"),g=cv.getContext("2d"),cx=rd(W/2),py=rd(H*(innerHeight<520?.98:.86)),t0=performance.now()/1000,ul=0,pa=[],hecho=0,fin=0,vel=0,once={},fl0=-9,T_ABRE=evo?1.5:1.12,T_UNO=evo?1.15:.36,sig=T_ABRE+.12,salto=0;
 function f1(k,fn){if(!once[k]){once[k]=1;fn()}}
 function chis(x,y,c,n,v,up){if(sv)n=rd(n/3);for(var i=0;i<n;i++){var a=up?-M.PI/2+(M.random()-.5)*1.5:M.random()*TAU,s=(v||80)*(.35+M.random()*.8);pa.push({x:x,y:y,vx:cs(a)*s,vy:sn(a)*s,t:0,T:.6+M.random()*.8,c:c[fl(M.random()*c.length)],m:up&&M.random()<.5?1:0})}}
 function da(c,i){if(c._dado)return;c._dado=1;var q=dato(c);try{if(c.k==="fus")N.applyFus(c.a,c.b);else if(c.k==="evo")N.applyEvo(c.id);else N.applyChoice(c)}catch(e){warn(e)}Rn.choosing=true;
  var b=h("div","cofI"+(c.k==="evo"||c.k==="fus"?" evo":"")),ic=h("span","cofIc");ic.appendChild(N.icoUI(c,rw.length>3?48:64,1));b.appendChild(ic);b.appendChild(h("small",null,q[0]));var n=h("b");n.textContent=q[1];b.appendChild(n);var p=h("span","cofD");p.textContent=q[2];b.appendChild(p);fi.appendChild(b);SFX.play(c.k==="evo"||c.k==="fus"?"victoria":"estrella",{gap:0})}
 function listo(){if(fin)return;fin=1;Rn.choosing=true;var ok=btn(evo?"¡A estrenarla!":"¡Genial!","big prim",function(){if(d.dataset.done)return;d.dataset.done=1;Rn.choosing=false;Rn.P.inv=M.max(Rn.P.inv,.8);SFX.duck(false);d.classList.add("out");setTimeout(function(){d.remove()},250);N.onLvlKey=null});pie.appendChild(ok);ok.focus({preventScroll:true})}
 N.onLvlKey=function(k){var b=pie.querySelector("button");if(k==="enter"||k===" "||k==="1"){if(b)b.click();else salto=1}return true};
 d.addEventListener("pointerdown",function(e){if(!e.target.closest("button"))salto=1});
 function lazo(){if(!d.isConnected){rw.forEach(da);return}requestAnimationFrame(lazo);try{pinta()}catch(e){warn(e);rw.forEach(da);listo()}}
 function pinta(){var n=performance.now()/1000,dt=M.min(.05,n-(ul||n)),u=n-t0+vel,i;ul=n;if(salto&&u<T_ABRE){vel+=T_ABRE-u;u=T_ABRE;salto=0}else if(salto){while(hecho<rw.length){da(rw[hecho]);hecho++}salto=0}
  g.imageSmoothingEnabled=false;g.clearRect(0,0,W,H);R(g,0,0,W,H,tapa?"#0b0724":"rgba(9,5,30,.88)");var ab=u>=T_ABRE,yy=py,x=cx,ox=0,oy=0,sy=1;
  if(ab)rayos(g,cx,py-44,n,evo?16:12,evo?.22:.15,col);
  if(u<.34){var k=u/.34;oy=-(1-k*k)*H*.9;}else if(u<.62){f1("cae",function(){SFX.play("explosion",{gap:0,v:.4});SFX.play("rebote",{gap:0});chis(cx-26,py-2,["#cfc4ec","#8a7ab4"],10,60);chis(cx+26,py-2,["#cfc4ec","#8a7ab4"],10,60)});var k2=(u-.34)/.28;oy=-M.abs(sn(k2*M.PI))*9*(1-k2);sy=k2<.18?.9:1}
  else if(!ab){var q=(u-.62)/(T_ABRE-.62);ox=sv?0:rd(sn(u*70)*(1+q*2.4));f1("t"+fl(q*5),function(){SFX.play("grieta",{gap:0})})}
  /* sombra */g.fillStyle="rgba(4,2,14,.6)";var sw=40*(1-cl(-oy/H,0,.7));g.beginPath();g.ellipse(cx,py,sw,5,0,0,TAU);g.fill();
  if(ab){f1("abre",function(){SFX.play("estalla",{gap:0});SFX.play("cofre",{gap:0});fl0=n;chis(cx,py-40,col.concat(["#ffffff"]),evo?90:54,170,1)});/* columna de luz */var w2=30+sn(n*9)*2;for(i=0;i<4;i++){g.globalAlpha=.13;R(g,cx-w2+i*7,0,(w2-i*7)*2,py-36,col[i%col.length])}g.globalAlpha=1}
  var im=cofre(tp,ab?2:u>.62&&fl(u*14)%2?1:0),iw=im.width,ih=rd(im.height*sy),fi2=sy!==1&&N.MOT&&N.MOT.fit(im,iw,ih)||im;g.drawImage(fi2,rd(x+ox-iw/2),rd(yy+oy-fi2.height+6));
  if(!ab&&u>.62){var q3=(u-.62)/(T_ABRE-.62);for(i=0;i<8;i++){var a=-M.PI*(.1+.8*(i/7)),l=10+q3*34+sn(n*20+i)*4;g.globalAlpha=.25+q3*.35;g.fillStyle=col[i%col.length];for(var j=0;j<l;j+=2)g.fillRect(rd(cx+ox+cs(a)*(34+j)),rd(py-36+sn(a)*(14+j)),2,2)}g.globalAlpha=1}
  /* receta: el arma y su mejora se juntan */
  if(evo&&ab&&hecho===0){var e0=evo,k4=cl((u-T_ABRE)/1.05,0,1),I=CF._ic||(CF._ic={}),key=e0.k+(e0.id||e0.a+e0.b);if(I.key!==key){I.key=key;I.a=N.icoUI(e0.k==="fus"?{k:"w",id:e0.a}:{k:"w",id:e0.id},64,1);I.b=N.icoUI(e0.k==="fus"?{k:"w",id:e0.b}:{k:"p",id:N.EVO[e0.id].p},64,1)}
   var yc=rd(H*.36),r=(1-k4*k4)*W*.3,gi=k4*k4*7,s2=32;[I.a,I.b].forEach(function(c,m){var an=gi+m*M.PI,X=cx+cs(an)*r,Y=yc+sn(an)*r*.45;R(g,X-s2/2-3,Y-s2/2-3,s2+6,s2+6,INK);R(g,X-s2/2-2,Y-s2/2-2,s2+4,s2+4,col[(m+fl(n*8))%col.length]);R(g,X-s2/2-1,Y-s2/2-1,s2+2,s2+2,"#1c1240");g.drawImage(c,rd(X-s2/2),rd(Y-s2/2),s2,s2)});if(k4<.35){R(g,cx-1,yc-5,3,11,"#ffffff");R(g,cx-5,yc-1,11,3,"#ffffff")}f1("junta",function(){SFX.play("sube",{gap:0})});if(k4>=1)f1("boom",function(){fl0=n;SFX.play("estalla",{gap:0});chis(cx,yc,col.concat(["#ffffff"]),80,190)})}
  if(ab&&hecho<rw.length&&u>=sig+(evo?1.05:0)&&!d.dataset.done){da(rw[hecho],hecho);hecho++;sig+=hecho===1&&evo?.6:T_UNO;chis(cx,py-44,col,12,120,1)}
  if(hecho>=rw.length)listo();
  if(ab&&!sv&&M.random()<dt*22)chis(cx+(M.random()-.5)*50,py-42,col,1,130,1);
  for(i=pa.length-1;i>=0;i--){var p=pa[i];p.t+=dt;if(p.t>p.T||p.y>H+8){pa.splice(i,1);continue}p.vy+=230*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t/p.T>.72&&fl(p.t*30)%2)continue;if(p.m){var fw=fl(p.t*12)%4,mw=fw===0?5:fw===2?1:3;R(g,p.x-mw/2-1,p.y-3,mw+2,7,INK);R(g,p.x-mw/2,p.y-2,mw,5,"#ffc83a");R(g,p.x-mw/2,p.y-2,mw,1,"#fff3b0")}else R(g,p.x,p.y,2,2,p.c)}
  if(des&&n-fl0<.14)R(g,0,0,W,H,"rgba(255,255,255,"+(.75*(1-(n-fl0)/.14)).toFixed(2)+")")}
 lazo()};
var st=document.createElement("style");st.textContent=[
".chestov.cofX{display:block;background:none;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none}.cofX>canvas{position:absolute;left:0;top:0;image-rendering:pixelated}.cofX>h2{position:absolute;left:12px;right:12px;top:calc(9% + env(safe-area-inset-top,0px));margin:0;text-align:center;font:700 clamp(26px,8vw,40px)/1.05 var(--px)!important}",
".cofP{position:absolute;left:10px;right:10px;top:calc(18% + env(safe-area-inset-top,0px));display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch}.cofI{width:min(31%,150px);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 6px 12px;background:#170e3ef0;box-shadow:0 0 0 2px #0b0726,inset 0 -4px 0 #ffd23c;text-align:center;animation:cofI .34s steps(8) both}@keyframes cofI{0%{transform:translateY(240px) scale(.3)}60%{transform:translateY(-14px) scale(1.1)}100%{transform:none}}.cofP.n1 .cofI{width:min(74%,280px)}.cofP.n4 .cofI,.cofP.n5 .cofI{width:min(31%,130px)}",
".cofIc{display:grid;place-items:center;min-height:64px}.cofIc canvas{image-rendering:pixelated}.cofI small{font-size:12.5px;color:#2cf5ff}.cofI b{font:700 16px/1.1 var(--px);color:#fff}.cofI .cofD{font-size:13px;line-height:1.3;color:#d8d2f4}.cofP.n1 .cofI b{font-size:22px}.cofP.n1 .cofD{font-size:15px}",
".cofI.evo{width:min(86%,330px)!important;box-shadow:0 0 0 2px #0b0726,0 0 0 4px #ffd23c,inset 0 -5px 0 #ff4fd8;background:#23104af5}.cofI.evo small{color:#ffd23c}.cofI.evo b{font-size:25px}.cofI.evo .cofD{font-size:14.5px}",
".cofB{position:absolute;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom));display:flex;justify-content:center}.cofB .nav{min-width:230px;width:auto;margin:0;text-align:center}body.rm .cofI{animation:none}",
"@media (max-height:520px){.cofX>h2{top:8px;font-size:24px!important}.cofP{top:48px}.cofI{padding:6px}.cofIc{min-height:48px}.cofB{bottom:8px}}"].join("");document.head.appendChild(st);
})(N);
