/* NEONIA · Cinemática de las Cápsulas: ficha que cae, manivela con trinquete, cápsula que rueda y rebota, acercamiento,
   suspenso con cambio de color, grietas y rayos, estallido, estrellas que se estampan una por una y fanfarria. Toca para saltar. */
(function(N){"use strict";
var G=N.GACHA,TAU=Math.PI*2,W=200,H=150;
var RC={c:"#a8a2c8",r:"#2cf5ff",e:"#b07aff",l:"#ffd23c"},RN={c:"Común",r:"Raro",e:"Épico",l:"Legendario"},RS={c:1,r:2,e:3,l:4};
if(SFX.add){SFX.add("moneda",function(t,p,tone){tone("sine",2093*p,0,t,.002,.09,.12);tone("sine",2637*p,0,t+.06,.002,.16,.1)});
 SFX.add("trinquete",function(t,p,tone,noise){noise(t,.03,.18,5200,1800,4,null,"bandpass");tone("square",320*p,180*p,t,.001,.02,.05)});
 SFX.add("rebote",function(t,p,tone){tone("triangle",180*p,90*p,t,.002,.12,.18)});
 SFX.add("sube",function(t,p,tone){tone("sawtooth",220,880,t,.05,1.1,.06);tone("sine",440,1760,t,.05,1.1,.06)});
 SFX.add("grieta",function(t,p,tone,noise){noise(t,.12,.25,6000,900,1.5,null,"highpass")});
 SFX.add("estalla",function(t,p,tone,noise){noise(t,.45,.3,4000,300,.7);tone("square",880*p,220*p,t,.003,.3,.1)});
 SFX.add("estrella",function(t,p,tone){tone("square",1046*p,0,t,.002,.08,.08);tone("sine",2093*p,0,t+.02,.002,.18,.07)});
 SFX.add("fanfarria",function(t,p,tone){[523,659,784,1046].forEach(function(f,i){tone("square",f,0,t+i*.09,.004,.14,.07)});[523,659,784].forEach(function(f){tone("triangle",f*2,0,t+.42,.01,.9,.06)})})}
function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function ease(t){return t<0?0:t>1?1:1-Math.pow(1-t,3)}
/* dibujo de la máquina en el lienzo bajo */
function machine(g,t,crank,lights,shake){var ox=Math.round((Math.random()-.5)*shake),cx=100+ox;
 px(g,cx-34,18,68,58,"#1b1230");g.fillStyle="#1c2c5e";g.beginPath();g.arc(cx,47,27,0,TAU);g.fill();px(g,cx-27,47,54,27,"#1c2c5e");
 for(var i=0;i<16;i++){var a=i*1.7+Math.sin(t*(crank>0?9:1.4)+i)*(crank>0?.35:.08),r=6+(i*7)%18,x=cx+Math.cos(a)*r*.95,y=58+Math.sin(a)*r*.5-(i%4)*3,col=["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#b07aff"][i%5];px(g,x-3,y-3,7,7,"#1b1230");px(g,x-2,y-2,5,3,col);px(g,x-2,y+1,5,2,"#f4f0ff");px(g,x-1,y-1,1,1,"#ffffff")}
 g.fillStyle="rgba(255,255,255,.35)";g.fillRect(cx-20,26,4,18);g.fillRect(cx-15,24,3,6);
 px(g,cx-38,74,76,60,"#1b1230");px(g,cx-36,76,72,56,"#ff4fd8");px(g,cx-36,76,72,4,"#ff9ff0");px(g,cx-36,126,72,6,"#a02a85");
 for(var b=0;b<14;b++){var on=Math.floor(lights+b)%3===0;var bx=b<7?cx-35+b*10:cx-35+(b-7)*10,by=b<7?78:129;px(g,bx,by,3,2,on?"#fff6c0":"#7a1a6a")}
 if(typeof ST!=="undefined")ST.txt(g,"NEONIA",cx-11,84,"#1b1230");
 px(g,cx-26,96,20,20,"#1b1230");px(g,cx-24,98,16,16,"#ffd23c");var a2=crank*TAU;px(g,cx-16+Math.cos(a2)*6-2,106+Math.sin(a2)*6-2,5,5,"#1b1230");px(g,cx-16+Math.cos(a2)*6-1,106+Math.sin(a2)*6-1,3,3,"#fff6c0");
 px(g,cx+8,94,18,4,"#1b1230");px(g,cx+10,95,14,2,"#5a1a4a");px(g,cx+6,108,22,18,"#1b1230");px(g,cx+8,110,18,14,"#3a1a5a")}
function capsule(g,x,y,s,col,open,crack,t){s=Math.max(1,Math.round(s));var w=8*s,h=8*s;x=Math.round(x-w/2);y=Math.round(y-h/2);
 if(open>0){var d=open*40;px(g,x-d,y-d*.4,w,h/2,"#1b1230");px(g,x-d+s,y-d*.4+s,w-2*s,h/2-s,col);px(g,x+d,y+h/2+d*.3,w,h/2,"#1b1230");px(g,x+d+s,y+h/2+d*.3,w-2*s,h/2-s,"#f4f0ff");return}
 px(g,x,y,w,h,"#1b1230");px(g,x+s,y+s,w-2*s,h/2-s,col);px(g,x+s,y+h/2,w-2*s,h/2-s,"#f4f0ff");px(g,x+s*2,y+s*2,s*2,s,"#ffffff");px(g,x+s,y+h/2-s,w-2*s,s,"#1b1230");
 if(crack>0){g.strokeStyle="#ffffff";g.lineWidth=1;g.beginPath();g.moveTo(x+w/2,y+s);g.lineTo(x+w/2-s*1.5,y+h*.35);g.lineTo(x+w/2+s,y+h*.55);if(crack>.5){g.lineTo(x+w/2-s,y+h*.8)}g.stroke()}}
function rays(g,cx,cy,col,t,a){g.save();g.globalAlpha=a;g.fillStyle=col;for(var i=0;i<12;i++){var an=t*.6+i*TAU/12;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an-.09)*220,cy+Math.sin(an-.09)*220);g.lineTo(cx+Math.cos(an+.09)*220,cy+Math.sin(an+.09)*220);g.fill()}g.restore()}
function itemArt(p){var c=document.createElement("canvas");c.width=c.height=48;var g=c.getContext("2d");g.imageSmoothingEnabled=false;
 try{if(p.k==="skin"||p.k==="gskin"){var hid=p.k==="skin"?p.pick[0]:N.S.sel,k=p.k==="skin"?p.pick[1]:N.X.galIdx();var im=N.heroF(hid,"idle",0,k);g.drawImage(im,4,4,40,40)}
  else if(p.k==="chips"){for(var i=0;i<5;i++){px(g,12,34-i*5,24,6,"#1b1230");px(g,13,35-i*5,22,4,"#ffd23c");px(g,13,35-i*5,22,1,"#fff3a8")}}
  else if(p.k==="trail"){var tr=N.TRAILS.filter(function(q){return q.id===p.id})[0],cs=tr&&tr.c?tr.c:["#ff4fd8","#2cf5ff","#ffd23c"];for(var j=0;j<14;j++)px(g,6+j*2.6,30-j*1.4+(j%2),3,3,cs[j%cs.length])}
  else if(p.k==="title"){px(g,4,18,40,14,"#1b1230");px(g,5,19,38,12,"#b07aff");px(g,2,22,4,8,"#6a3cb0");px(g,42,22,4,8,"#6a3cb0");if(typeof ST!=="undefined")ST.txt(g,"TITULO",12,23,"#fff6ff")}
  else if(p.k==="stamp"){var own=N.S.owned[p.id],im3=N.heroF(p.id,"idle",0,0);px(g,2,2,44,44,"#1b1230");px(g,3,3,42,42,own?"#ffd23c":"#8a80b0");px(g,4,4,40,40,"#2a1850");g.drawImage(im3,4,4,40,40);if(!own){g.globalCompositeOperation="source-atop";g.fillStyle="rgba(20,10,40,.55)";g.fillRect(4,4,40,40);g.globalCompositeOperation="source-over"}px(g,33,33,13,13,"#1b1230");px(g,34,34,11,11,own?"#ffd23c":"#b07aff");if(typeof ST!=="undefined")ST.txt(g,own?"+":"?",38,37,"#1b1230")}
  else if(p.k==="gold"&&N.LOT){g.drawImage(N.LOT.cardEl(p.id,1),9,3)}
  else if(p.k==="hero"){var im2=N.heroF(p.id,"idle",0,0);g.drawImage(im2,4,4,40,40)}
  else if(p.k==="fichas"){for(var f2=0;f2<3;f2++){px(g,8+f2*10,18,12,12,"#1b1230");px(g,9+f2*10,19,10,10,"#ff4fd8");px(g,11+f2*10,21,3,2,"#ffc2f2")}}
  else if(p.k==="upg"){px(g,20,8,8,30,"#1b1230");px(g,21,9,6,28,"#c9c3e8");px(g,14,8,20,8,"#1b1230");px(g,15,9,18,6,"#ffd23c")}
  else{px(g,18,10,12,6,"#1b1230");px(g,14,16,20,24,"#1b1230");px(g,16,18,16,20,"#3dff7a");px(g,16,18,16,4,"#a8ffbf");px(g,20,12,8,4,"#c8c6d8")}}catch(e){}return c}
G.cinema=function(res,done){var ov=document.createElement("div");ov.className="gcine";var cv=document.createElement("canvas");cv.width=W;cv.height=H;ov.appendChild(cv);var info=document.createElement("div");info.className="ginfo";ov.appendChild(info);var hint=document.createElement("div");hint.className="ghint";hint.textContent="Toca para saltar";ov.appendChild(hint);document.body.appendChild(ov);
 var g=cv.getContext("2d");g.imageSmoothingEnabled=false;function fit(){var k=Math.max(1,Math.floor(Math.min(innerWidth/W,innerHeight*.66/H)));cv.style.width=W*k+"px";cv.style.height=H*k+"px"}fit();addEventListener("resize",fit);
 var multi=res.length>1,best=res.reduce(function(a,b){return RS[b.r]>RS[a.r]?b:a}),T0=performance.now(),last=-1,skip=false,phase=0,ended=false,parts=[],idx=0,reveal=[],ticks={};
 var D_CRANK=1.9,D_DROP=2.5,D_ZOOM=3.1,D_SHAKE=best.r==="l"?4.6:best.r==="e"?4.1:3.6,D_OPEN=D_SHAKE+.35;
 function once(k,fn){if(!ticks[k]){ticks[k]=1;fn()}}
 function burst(cx,cy,col,n){for(var i=0;i<n;i++){var a=Math.random()*TAU,s=30+Math.random()*90;parts.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,t:1+Math.random(),c:Math.random()<.5?col:"#ffffff"})}}
 function showInfo(list){info.innerHTML="";list.forEach(function(q,i){var d=document.createElement("div");d.className="gi r"+q.r;d.style.setProperty("--rc",RC[q.r]);d.style.animationDelay=(i*.08)+"s";var art=itemArt(q.p||{});art.className="gart";d.appendChild(art);var st=document.createElement("i");st.textContent="★".repeat(RS[q.r]);d.appendChild(st);var b=document.createElement("b");b.textContent=RN[q.r];d.appendChild(b);var s=document.createElement("span");s.textContent=q.t;d.appendChild(s);info.appendChild(d)});hint.textContent="Toca para continuar"}
 function finish(){if(ended)return;ended=true;showInfo(res);if(best.r==="l"||best.r==="e")SFX.play("fanfarria");phase=9}
 ov.addEventListener("click",function(){if(phase===9){ov.remove();removeEventListener("resize",fit);done&&done();return}skip=true;finish()});
 function frame(){if(!ov.isConnected)return;var t=(performance.now()-T0)/1000,dt=last<0?.016:Math.min(.05,t-last);last=t;g.fillStyle="#0b0820";g.fillRect(0,0,W,H);
  for(var s=0;s<40;s++){var sx=(s*53)%W,sy=(s*29)%H;if(Math.floor(t*2+s)%5)px(g,sx,sy,1,1,"#3a2f80")}
  if(phase!==9){
   var crank=t>.7&&t<D_CRANK?(t-.7)/(D_CRANK-.7)*2:t>=D_CRANK?2:0,shake=t>.7&&t<D_CRANK?1.2:0;
   if(t<D_ZOOM){machine(g,t,crank,t*6,shake);
    if(t<.65){var cy=-10+ease(t/.6)*104;px(g,108,cy,6,6,"#1b1230");px(g,109,cy+1,4,4,"#ffd23c")}else once("coin",function(){SFX.play("moneda")});
    if(crank>0&&Math.floor(crank*8)!==ticks.k){ticks.k=Math.floor(crank*8);SFX.play("trinquete",{gap:.05})}
    if(t>=D_CRANK){var u=Math.min(1,(t-D_CRANK)/(D_DROP-D_CRANK)),bx=117,by=96+ease(u)*20-Math.abs(Math.sin(u*Math.PI*3))*(1-u)*10;once("drop",function(){SFX.play("rebote")});if(u>.5)once("b2",function(){SFX.play("rebote",{gap:0})});
     if(multi){for(var m=0;m<Math.min(res.length,6);m++)capsule(g,bx-8+m*4,by+2-m%2*3,1,RC[res[m].r==="l"||res[m].r==="e"?"r":"c"],0,0,t)}else capsule(g,bx,by,1,RC.c,0,0,t)}}
   else{var z=Math.min(1,(t-D_ZOOM)/.5),col0=RC.r,colF=RC[best.r],swap=t>D_ZOOM+.7&&RS[best.r]>=3,col=swap?colF:best.r==="c"?RC.c:col0;once("zoom",function(){SFX.play("sube")});if(swap)once("swap",function(){SFX.play("estrella");burst(100,75,colF,20)});
    g.fillStyle="rgba(11,8,32,.85)";g.fillRect(0,0,W,H);rays(g,100,75,col,t,.12+z*.18);var sc=1+z*5,sk=t>D_SHAKE-1&&t<D_OPEN?(t-(D_SHAKE-1))*(RS[best.r]*1.2):0;
    var cr=t>D_SHAKE-.6?Math.min(1,(t-(D_SHAKE-.6))/.6):0;if(cr>0)once("cr",function(){SFX.play("grieta")});if(cr>.5)once("cr2",function(){SFX.play("grieta",{gap:0})});
    if(t<D_OPEN){capsule(g,100+(Math.random()-.5)*sk,75+(Math.random()-.5)*sk,sc,col,0,cr,t);if(cr>0){g.globalAlpha=cr*.5;rays(g,100,75,"#ffffff",t*3,cr*.25);g.globalAlpha=1}}
    else{once("open",function(){SFX.play("estalla");burst(100,75,colF,best.r==="l"?120:best.r==="e"?70:40);if(!N.S.opts.flash)return;ticks.fl=t});var op=Math.min(1,(t-D_OPEN)/.4);capsule(g,100,75,6,col,op,0,t);
     if(ticks.fl&&t-ticks.fl<.15){g.fillStyle="rgba(255,255,255,"+(1-(t-ticks.fl)/.15)+")";g.fillRect(0,0,W,H)}
     if(!multi){var it=itemArt(res[0].p||{});g.drawImage(it,100-24,75-30-op*6);var n=RS[res[0].r];for(var k=0;k<n;k++){if(t>D_OPEN+.35+k*.22){once("st"+k,function(){SFX.play("estrella",{gap:0})});px(g,100-n*7+k*14,104,10,10,"#1b1230");g.fillStyle=RC[res[0].r];g.beginPath();var sx2=100-n*7+k*14+5,sy2=109;for(var q=0;q<10;q++){var aa=q/10*TAU-Math.PI/2,rr=q%2?2:5;g.lineTo(sx2+Math.cos(aa)*rr,sy2+Math.sin(aa)*rr)}g.fill()}}
      if(t>D_OPEN+.35+n*.22+.3)finish()}else if(t>D_OPEN+.5)finish()}}}
  else{rays(g,100,75,RC[best.r],t,.12);if(!multi){var it2=itemArt(res[0].p||{});g.drawImage(it2,76,40)}}
  for(var i=parts.length-1;i>=0;i--){var P=parts[i];P.t-=dt;P.vy+=90*dt;P.x+=P.vx*dt;P.y+=P.vy*dt;if(P.t<=0){parts.splice(i,1);continue}g.globalAlpha=Math.min(1,P.t);px(g,P.x,P.y,2,2,P.c)}g.globalAlpha=1;
  requestAnimationFrame(frame)}
 frame()};
/* conectar con la pantalla: reemplaza la animación simple */
G.itemArt=itemArt;

})(N);
