/* NEONIA · Cápsulas NEONIA (gacha): fichas del juego, probabilidades visibles, garantía cada 10 y legendario asegurado a las 50.
   Sin dinero real: las fichas salen de misiones, jefes, el regalo diario o se cambian por chips. */
(function(N){"use strict";
var U=N.UI,h=U.h,btn=U.btn,back=U.back,SCR=U.SCR,X=N.X,SH=N.SHOP;var G={};N.GACHA=G;
function S(){var s=N.S;s.gc=s.gc||{f:3,p10:0,p50:0,hist:[],n:0};return s.gc}G.S=S;
function n(v){return(+v||0).toLocaleString("es-MX")}
/* exclusivos de cápsula */
N.SKINS.push({n:"Galaxia",c:0,f:"galaxy",gacha:1});var GAL=N.SKINS.length-1;X.galIdx=function(){return GAL};
N.TRAILS.push({id:"cometa",n:"Cometa",c:["#ffffff","#8ff0ff","#b07aff"],sh:"star",gacha:1});
N.TITLES.push({id:"suertudo",n:"Suertudo"},{id:"capsulero",n:"Coleccionista de cápsulas"});
var oldOwned=X.skinOwned;X.skinOwned=function(id,k){var K=N.SKINS[k];if(K&&K.gacha)return!!(N.S.gcSk&&N.S.gcSk[k]);return oldOwned(id,k)};
var oldF=X.skinF;X.skinF=function(src,k){var K=N.SKINS[k];if(!K||K.f!=="galaxy")return oldF(src,k);var c=document.createElement("canvas");c.width=src.width;c.height=src.height;var g=c.getContext("2d");g.drawImage(src,0,0);var im=g.getImageData(0,0,c.width,c.height),d=im.data,w=c.width;
 for(var i=0;i<d.length;i+=4){if(d[i+3]<10)continue;var x=(i>>2)%w,y=Math.floor((i>>2)/w),l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;if(l<.1)continue;var star=((x*7+y*13)%23)===0&&l>.3;
  d[i]=star?255:30+l*90;d[i+1]=star?255:20+l*60;d[i+2]=star?255:90+l*150}g.putImageData(im,0,0);return c};
/* tabla de premios por rareza */
var RAR=[{id:"c",n:"Común",st:"★",col:"#a8a2c8",p:.60},{id:"r",n:"Raro",st:"★★",col:"#2cf5ff",p:.30},{id:"e",n:"Épico",st:"★★★",col:"#b07aff",p:.085},{id:"l",n:"Legendario",st:"★★★★",col:"#ffd23c",p:.015}];G.RAR=RAR;
function pickArr(a){return a[Math.floor(Math.random()*a.length)]}
function prize(r){var s=N.S;SH.S();
 if(r==="c"){return Math.random()<.6?{k:"chips",v:50+Math.floor(Math.random()*8)*10}:{k:"boost",id:pickArr(N.BOOSTS).id,q:1}}
 if(r==="r"){var tr=N.TRAILS.filter(function(t){return t.p&&!s.trails[t.id]});if(tr.length&&Math.random()<.5)return{k:"trail",id:pickArr(tr).id};var tt=["cazabugs","noctambulo","tianguis"].filter(function(t){return!s.titles[t]});if(tt.length&&Math.random()<.4)return{k:"title",id:pickArr(tt)};return{k:"boost",id:pickArr(N.BOOSTS).id,q:2}}
 if(r==="e"&&Math.random()<.35){var ups=Object.keys(N.S.up||{});var all=(N.TALLER||[]).map(function(u){return u.id}).filter(function(id){return(N.S.up[id]||0)<5});if(all.length&&Math.random()<.5)return{k:"upg",id:pickArr(all)};return Math.random()<.5?{k:"fichas",v:3}:{k:"chips",v:600}}
 if(r==="e"){var sk=[];N.HEROES.forEach(function(H0){if(!s.owned[H0.id])return;for(var j=1;j<=3;j++)if(!X.skinOwned(H0.id,j))sk.push([H0.id,j])});if(sk.length)return{k:"skin",h:pickArr(sk)[0],j:0,pick:pickArr(sk)};return{k:"chips",v:400}}
 var L=[];var hs=N.HEROES.filter(function(H0){return!s.owned[H0.id]&&H0.price>0});if(hs.length&&Math.random()<.5)return{k:"hero",id:pickArr(hs).id};if(!(s.gcSk&&s.gcSk[GAL]))L.push({k:"gskin"});if(!s.trails.cometa)L.push({k:"trail",id:"cometa"});if(!s.titles.suertudo)L.push({k:"title",id:"suertudo"});return L.length?pickArr(L):{k:"chips",v:1200}}
function grant(p){var s=N.S,SS=SH.S(),dup=false,txt="";
 if(p.k==="chips"){s.chips+=p.v;s.earned+=p.v;txt=n(p.v)+" chips"}
 else if(p.k==="boost"){SS.bag[p.id]=(SS.bag[p.id]||0)+p.q;var b=N.BOOSTS.filter(function(q){return q.id===p.id})[0];txt=b.ic+" "+b.n+" ×"+p.q}
 else if(p.k==="trail"){if(SS.trails[p.id])dup=true;SS.trails[p.id]=1;txt="Estela "+N.TRAILS.filter(function(t){return t.id===p.id})[0].n}
 else if(p.k==="title"){if(SS.titles[p.id])dup=true;SS.titles[p.id]=1;txt="Título «"+SH.titleName(p.id)+"»"}
 else if(p.k==="skin"){var q=p.pick;s.skins[q[0]+":"+q[1]]=1;txt="Aspecto "+N.SKINS[q[1]].n+" para "+CH.D[q[0]].n;N.unlock("skin1")}
 else if(p.k==="hero"){if(s.owned[p.id])dup=true;s.owned[p.id]=1;txt="¡Héroe "+CH.D[p.id].n+"!"}
 else if(p.k==="fichas"){S().f+=p.v;txt="🎟 "+p.v+" fichas"}
 else if(p.k==="upg"){s.up[p.id]=(s.up[p.id]||0)+1;var U0=(N.TALLER||[]).filter(function(u){return u.id===p.id})[0];txt="Mejora gratis: "+(U0?U0.n:p.id)}
 else if(p.k==="gskin"){s.gcSk=s.gcSk||{};s.gcSk[GAL]=1;txt="Aspecto Galaxia (todos los héroes)";N.unlock("skin1")}
 if(dup){var back=p.r==="l"?500:p.r==="e"?200:80;s.chips+=back;txt+=" (repetido: +"+back+" chips)"}return txt}
G.pull=function(){var g=S();if(g.f<1)return null;g.f--;g.n++;g.p10++;g.p50++;var soft=g.p50>40?(g.p50-40)*.05:0,roll=Math.random(),r;
 if(g.p50>=50||roll<RAR[3].p+soft)r="l";else if(g.p10>=10||roll<RAR[3].p+soft+RAR[2].p)r="e";else if(roll<RAR[3].p+soft+RAR[2].p+RAR[1].p)r="r";else r="c";
 if(r==="l"){g.p50=0;g.p10=0}else if(r==="e")g.p10=0;var p=prize(r);p.r=r;var txt=grant(p);g.hist.unshift({r:r,t:txt});if(g.hist.length>12)g.hist.pop();
 if(g.n>=1)N.unlock("capsula1");if(r==="l")N.unlock("capsulaL");if(g.n>=50){SH.S().titles.capsulero=1}N.save();return{r:r,t:txt,p:p}};
G.give=function(k){var g=S();g.f+=k;N.save()};
[["capsula1","¡Gira la manivela!","Abre tu primera cápsula.",50],["capsulaL","Suerte legendaria","Saca un premio legendario.",300]].forEach(function(a){N.ACH.push(a)});
/* fichas: misiones, jefes y el regalo diario (sin dinero real) */
var oldEnd=SH.end;SH.end=function(R,win,daily){var r=oldEnd(R,win,daily);var f=r.done.length+(win?1:0);if(f){G.give(f);r.fichas=f}return r};

/* ---------- pantalla ---------- */
var MACH=null;
function machine(){var c=document.createElement("canvas");c.width=96;c.height=120;c.className="gmach";return c}
function drawMachine(c,t,crank,drop){var g=c.getContext("2d");g.imageSmoothingEnabled=false;g.clearRect(0,0,96,120);
 function R(x,y,w,hh,col){g.fillStyle=col;g.fillRect(x,y,w,hh)}
 R(14,4,68,64,"#1b1230");R(16,6,64,60,"#16224a");R(16,6,64,10,"#1c2c5e");for(var sl=8;sl<66;sl+=3)R(16,sl,64,1,"#122042");R(16,6,64,1,"#3a5aa8");R(16,65,64,1,"#0c1430");for(var rf=0;rf<18;rf++){R(20+rf,8+rf*2,1,2,"rgba(143,240,255,.28)")}R(72,10,2,22,"rgba(143,240,255,.18)");for(var i=0;i<14;i++){var x=20+(i*13)%52,y=30+((i*7)%26)+Math.round(Math.sin(t*2+i)*1.2),col=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#b07aff"][i%5];R(x,y,9,9,"#1b1230");R(x+1,y+1,7,4,col);R(x+1,y+5,7,3,"#f4f0ff");R(x+2,y+2,2,1,"#ffffff")}
 R(10,66,76,50,"#1b1230");R(12,68,72,46,"#2a1850");R(12,68,72,2,"#ff4fd8");R(12,70,72,1,"#ff8fe6");R(12,112,72,2,"#b0308f");R(12,70,2,42,"#ff4fd8");R(82,70,2,42,"#b0308f");R(16,73,64,9,"#120a26");R(16,73,64,1,"#ffd23c");R(16,81,64,1,"#c09020");
 if(typeof ST!=="undefined")ST.txt(g,"CAPSULAS",24,75,"#ffd23c");R(62,102,14,8,"#1b1230");R(63,103,12,6,"#05031a");R(63,103,12,1,"#2cf5ff");R(20,88,10,3,"#1b1230");R(21,89,8,1,"#2cf5ff");
 R(40,84,16,16,"#1b1230");R(42,86,12,12,"#ffd23c");var a=crank*Math.PI*2;R(Math.round(48+Math.cos(a)*5)-2,Math.round(92+Math.sin(a)*5)-2,4,4,"#1b1230");
 R(62,92,16,14,"#1b1230");R(64,94,12,10,"#3a1a5a");if(drop){R(66,96-Math.max(0,4-drop*4),8,8,drop.c||"#ffd23c")}}
SCR.gacha=function(u){var g=S(),w=h("div","gachaS");u.appendChild(w);var head=h("div","shead");head.appendChild(h("h1",null,"Cápsulas NEONIA"));var tag=h("div","chipsTag gtag","🎟 "+g.f+" fichas");head.appendChild(tag);head.appendChild(U.chipsTag());w.appendChild(head);
 w.appendChild(h("p","sub","Gira la manivela y saca premios. Todo se gana jugando: fichas por misiones, por vencer jefes y por el regalo diario. Nada cuesta dinero real."));
 var grid=h("div","ggrid");w.appendChild(grid);var A=h("div","gleft"),B=h("div","gright");grid.appendChild(A);grid.appendChild(B);
 var mc=machine();A.appendChild(mc);var stage=h("div","greveal");A.appendChild(stage);var row=h("div","rrow");A.appendChild(row);var crank=0,t0=performance.now(),dropC=null,busy=false,raf=0;
 function loop(){if(!mc.isConnected){cancelAnimationFrame(raf);return}var t=(performance.now()-t0)/1000;drawMachine(mc,t,crank,dropC);raf=requestAnimationFrame(loop)}loop();
 function refresh(){var gg=S();tag.textContent="🎟 "+gg.f+" fichas";var ct=head.querySelectorAll(".chipsTag")[1];if(ct){var nt=U.chipsTag();ct.replaceWith(nt)}p1.classList.toggle("locked",gg.f<1);p10.classList.toggle("locked",gg.f<9);pity.innerHTML="Garantía: épico o mejor en <b>"+(10-gg.p10)+"</b> · legendario seguro en <b>"+(50-gg.p50)+"</b>";hist()}
 function show(res,i,cb){var R0=RAR.filter(function(q){return q.id===res.r})[0];dropC={c:R0.col};SFX.play(res.r==="l"?"logro":res.r==="e"?"pase":"cofre");var cd=h("div","gcard r"+res.r,"<i>"+R0.st+"</i><b>"+R0.n+"</b><span></span>");cd.querySelector("span").textContent=res.t;cd.style.setProperty("--rc",R0.col);stage.appendChild(cd);setTimeout(cb,res.r==="l"?900:420)}
 function spin(k){if(busy)return;var gg=S();if(gg.f<(k===10?9:1)){N.toast("Te faltan fichas","Cámbialas por chips o juega misiones");SFX.play("bloqueado");return}busy=true;stage.innerHTML="";if(k===10)gg.f+=1;var res=[];for(var i=0;i<k;i++)res.push(G.pull());
  var fin=function(){res.forEach(function(q){var R0=RAR.filter(function(z){return z.id===q.r})[0],cd=h("div","gcard r"+q.r,"<i>"+R0.st+"</i><b>"+R0.n+"</b><span></span>");cd.querySelector("span").textContent=q.t;cd.style.setProperty("--rc",R0.col);stage.appendChild(cd)});busy=false;refresh()};
  if(G.cinema)G.cinema(res,fin);else fin()}
 var p1=btn("Girar ×1 <small>1 ficha</small>","big prim",function(){spin(1)});var p10=btn("Girar ×10 <small>9 fichas · 1 gratis</small>","big",function(){spin(10)});row.appendChild(p1);row.appendChild(p10);
 var buy=btn("Cambiar 150 chips por 1 ficha","",function(){if(N.S.chips<150){N.toast("Te faltan chips","Juega una partida más");return}N.S.chips-=150;S().f++;N.save();SFX.play("compra");refresh()});A.appendChild(buy);
 var pity=h("p","gpity");B.appendChild(pity);B.appendChild(h("h3",null,"Probabilidades"));var tb=h("div","grates");RAR.forEach(function(q){tb.appendChild(h("div","gr","<b style='color:"+q.col+"'>"+q.st+" "+q.n+"</b><span>"+(q.p*100).toFixed(1)+"%</span>"))});B.appendChild(tb);
 B.appendChild(h("p","onote","Común: chips o potenciadores · Raro: estelas, títulos o potenciadores ×2 · Épico: aspectos de tus héroes, una mejora gratis del Taller, 3 fichas o 600 chips · Legendario: ¡un héroe que no tengas!, aspecto Galaxia, estela Cometa o título «Suertudo». Los repetidos se convierten en chips. Desde la cápsula 41 sube la probabilidad de legendario."));
 B.appendChild(h("h3",null,"Últimos premios"));var hl=h("div","ghist");B.appendChild(hl);function hist(){hl.innerHTML="";S().hist.forEach(function(q){var R0=RAR.filter(function(z){return z.id===q.r})[0],d=h("div","gh");d.style.setProperty("--rc",R0.col);d.textContent=R0.st+" "+q.t;hl.appendChild(d)});if(!S().hist.length)hl.appendChild(h("p","onote","Aún no giras la máquina."))}
 refresh();w.appendChild(back("menu"))};
})(N);
