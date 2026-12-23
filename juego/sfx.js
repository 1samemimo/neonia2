/* NEONIA · audio procedural con WebAudio: canales (general, música, efectos), variación de tono, límite de repetición, música por pantalla con fundidos y "ducking" */
var SFX=(function(){"use strict";
var A=null,MASTER=null,MUS=null,FX=null,DUCK=null,vol={master:.8,music:.6,sfx:.8},mus=null,last={},NB=null,CP=null,EQ=null,UI=null,FXR=null;
var DEUI={boton:1,mover:1,hover:1,confirmar:1,atras:1,bloqueado:1,aviso:1,cuenta:1,ya:1};
function op(){return(typeof N!=="undefined"&&N&&N.S&&N.S.opts)||{}}
/* salida: 0 normal · 1 bocina de celular · 2 audífonos · 3 noche */
function afina(){var o=op(),m=o.bocina|0;try{if(navigator.audioSession)navigator.audioSession.type=o.mezcla?"ambient":"auto"}catch(e){}if(!A||!EQ)return;EQ[0].frequency.value=m===1?150:20;EQ[1].gain.value=m===2?4:m===1?-3:m===3?-5:0;EQ[2].gain.value=m===1?4.5:m===3?-1:0;CP.threshold.value=m===3?-34:m===1?-20:-14;CP.ratio.value=m===3?12:m===1?6:4;CP.release.value=m===3?.4:.25;apply()}
function ctx(){if(!A){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C();MASTER=A.createGain();CP=A.createDynamicsCompressor();CP.threshold.value=-14;CP.ratio.value=4;/* tono según dónde se escucha */EQ=[A.createBiquadFilter(),A.createBiquadFilter(),A.createBiquadFilter()];EQ[0].type="highpass";EQ[0].frequency.value=20;EQ[1].type="lowshelf";EQ[1].frequency.value=170;EQ[2].type="peaking";EQ[2].frequency.value=2600;EQ[2].Q.value=.8;MASTER.connect(EQ[0]);EQ[0].connect(EQ[1]);EQ[1].connect(EQ[2]);EQ[2].connect(CP);var TP=A.createWaveShaper(),tc=new Float32Array(2049);for(var ti=0;ti<2049;ti++){var tx=ti/1024-1,ta=Math.abs(tx),ty=ta<.7?ta:.7+.19*Math.tanh((ta-.7)/.19);tc[ti]=tx<0?-ty:ty}TP.curve=tc;CP.connect(TP);TP.connect(A.destination);
  MUS=A.createGain();DUCK=A.createGain();MUS.connect(DUCK);DUCK.connect(MASTER);FX=A.createGain();FX.connect(MASTER);UI=A.createGain();UI.connect(MASTER);apply();afina()}
 if(A.state==="suspended")A.resume();return A}
function apply(){if(!A)return;var o=op();MASTER.gain.value=o.mudo?0:vol.master*((o.bocina|0)===3?.85:1);if(UI)UI.gain.value=(vol.ui==null?.8:vol.ui)*.7;MUS.gain.value=vol.music*.55;FX.gain.value=vol.sfx*.7}
function setVol(k,v){vol[k]=v;apply()}
function env(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)}
function tone(type,f0,f1,t,a,d,v,dest){var o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+a+d);env(g,t,a,d,v);o.connect(g);g.connect(dest||FX);o.start(t);o.stop(t+a+d+.05)}
function noiseBuf(){if(NB)return NB;NB=A.createBuffer(1,A.sampleRate,A.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NB}
function noise(t,d,v,f0,f1,q,dest,type){var s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();s.buffer=noiseBuf();fl.type=type||"lowpass";fl.frequency.setValueAtTime(f0,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+d);fl.Q.value=q||1;env(g,t,.004,d,v);s.connect(fl);fl.connect(g);g.connect(dest||FX);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
function hz(n){return 440*Math.pow(2,(n-69)/12)}
var P={
 boton:function(t,p){tone("square",1300*p,900*p,t,.002,.035,.09)},
 mover:function(t,p){tone("triangle",900*p,0,t,.002,.03,.06)},
 atras:function(t,p){tone("square",700*p,400*p,t,.002,.06,.08)},
 confirmar:function(t,p){tone("square",hz(76)*p,0,t,.002,.05,.1);tone("square",hz(83)*p,0,t+.05,.002,.09,.1)},
 bloqueado:function(t){tone("square",160,120,t,.002,.12,.12)},
 disparo:function(t,p){tone("square",900*p,500*p,t,.002,.05,.05)},
 golpe:function(t,p){noise(t,.05,.35,2600*p,500,1);tone("sine",170*p,60,t,.002,.07,.35)},
 critico:function(t,p){noise(t,.09,.5,6000,500);tone("square",900*p,300,t,.002,.07,.14);tone("sine",200,50,t,.002,.13,.5)},
 muerte:function(t,p){noise(t,.12,.35,4000*p,300,1.5,null,"bandpass");tone("square",600*p,120,t,.002,.1,.07)},
 gema:function(t,p){tone("square",hz(84)*p,0,t,.002,.04,.08);tone("square",hz(88)*p,0,t+.04,.002,.06,.08)},
 chip:function(t,p){tone("triangle",hz(91)*p,0,t,.002,.08,.1);tone("triangle",hz(96)*p,0,t+.05,.002,.12,.08)},
 nivel:function(t){[72,76,79,84,88].forEach(function(n,i){tone("triangle",hz(n),0,t+i*.06,.004,.18,.22);tone("square",hz(n+12),0,t+i*.06,.002,.05,.04)})},
 elegir:function(t){[79,84,91].forEach(function(n,i){tone("triangle",hz(n),0,t+i*.05,.004,.2,.2)});noise(t,.3,.12,8000,3000,1,null,"highpass")},
 cofre:function(t){tone("sawtooth",200,1200,t,.01,.5,.1);[79,83,86,91].forEach(function(n,i){tone("triangle",hz(n),0,t+.45+i*.03,.01,.7,.16)})},
 aviso:function(t){tone("square",880,0,t,.002,.06,.12);tone("square",880,0,t+.11,.002,.06,.12)},
 explosion:function(t,p){noise(t,.5,.7,2400*p,60,.7);tone("sine",120*p,35,t,.002,.45,.6)},
 dano:function(t){tone("square",220,110,t,.002,.12,.18);noise(t,.08,.25,1500,400)},
 curar:function(t){[76,79,83].forEach(function(n,i){tone("sine",hz(n),0,t+i*.07,.01,.28,.2)})},
 jefe:function(t){[40,47,52].forEach(function(n){tone("sawtooth",hz(n),hz(n)*.98,t,.08,1.4,.14)});noise(t,.9,.45,800,80);tone("sine",90,30,t,.002,.8,.7)},
 victoria:function(t){[[72,0],[76,.12],[79,.24],[84,.36],[84,.6],[88,.6],[91,.6]].forEach(function(q){tone("square",hz(q[0]),0,t+q[1],.005,q[1]>=.6?.8:.14,.1);tone("triangle",hz(q[0]-12),0,t+q[1],.005,q[1]>=.6?.9:.16,.18)})},
 derrota:function(t){[64,61,57,52].forEach(function(n,i){tone("triangle",hz(n),hz(n)*.97,t+i*.18,.01,.26,.2)})},
 cuenta:function(t){tone("square",hz(72),0,t,.004,.12,.12)},
 ya:function(t){tone("square",hz(84),0,t,.004,.3,.14);tone("triangle",hz(72),0,t,.004,.35,.18)},
 miau:function(t,p){var o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter();o.type="sawtooth";f.type="bandpass";f.Q.value=6;o.frequency.setValueAtTime(520*p,t);o.frequency.linearRampToValueAtTime(820*p,t+.12);o.frequency.linearRampToValueAtTime(460*p,t+.38);f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(1600,t+.15);f.frequency.linearRampToValueAtTime(700,t+.38);env(g,t,.03,.38,.25);o.connect(f);f.connect(g);g.connect(FX);o.start(t);o.stop(t+.45)},
 silbato:function(t){var o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type="sine";o.frequency.value=2600;l.frequency.value=28;lg.gain.value=120;l.connect(lg);lg.connect(o.frequency);env(g,t,.01,.5,.2);o.connect(g);g.connect(FX);o.start(t);l.start(t);o.stop(t+.55);l.stop(t+.55)},
 logro:function(t){[84,88,91,96].forEach(function(n,i){tone("square",hz(n),0,t+i*.07,.004,.12,.07);tone("triangle",hz(n-12),0,t+i*.07,.004,.2,.14)})},
 woosh:function(t){noise(t,.25,.18,400,4000,1,null,"bandpass")},
 swing:function(t,p){noise(t,.09,.2,900*p,3000,2,null,"bandpass")}};
/* reproduce con variación de tono y límite de repetición (para que 50 golpes seguidos no saturen) */
function play(n,opt){if(!ctx())return;opt=opt||{};var now=A.currentTime,gap=opt.gap!=null?opt.gap:.035;if(last[n]&&now-last[n]<gap)return;last[n]=now;var p=(opt.pitch||1)*(1+(opt.var==null?.06:opt.var)*(Math.random()*2-1));if(P[n]){if(DEUI[n]&&UI){var fx=FX;FX=UI;try{P[n](now+.005,p)}finally{FX=fx}}else P[n](now+.005,p)}}
/* música: cada pista es un loop de 4 compases con bajo, batería, acordes y melodía */
var SONGS={
 titulo:{bpm:92,root:45,prog:[0,-4,3,-2],lead:[12,15,19,22,19,15,12,10],pad:1,drums:1},
 menu:{bpm:84,root:48,prog:[0,5,-3,2],lead:[7,12,14,12,7,5,7,10],pad:1,drums:0},
 barrio:{bpm:108,root:45,prog:[0,-4,3,-2],lead:[12,15,19,15,12,10,7,10],drums:2},
 tianguis:{bpm:116,root:50,prog:[0,5,7,5],lead:[12,16,19,16,21,19,16,14],drums:2},
 azoteas:{bpm:100,root:47,prog:[0,-2,-5,-7],lead:[12,14,15,19,15,14,12,10],drums:2},
 metro:{bpm:124,root:43,prog:[0,0,3,-2],lead:[12,12,15,17,15,12,10,7],drums:2},
 nube:{bpm:96,root:52,prog:[0,5,-3,2],lead:[12,14,19,21,19,14,12,7],pad:1,drums:2},
 jefe:{bpm:138,root:40,prog:[0,0,-2,-4],lead:[12,12,15,12,19,17,15,12],drums:3},
 jefe2:{bpm:156,root:41,prog:[0,-2,-4,-5],lead:[12,15,17,19,22,19,17,15],drums:3},
 feria:{bpm:126,root:48,prog:[0,5,7,0],lead:[12,16,19,24,19,16,14,12],drums:2},
 panteon:{bpm:92,root:45,prog:[0,-4,-2,-5],lead:[12,13,16,19,16,13,12,11],pad:1,drums:2},
 arena:{bpm:132,root:43,prog:[0,0,5,7],lead:[12,12,19,17,15,17,12,10],drums:3},
 fabrica:{bpm:118,root:40,prog:[0,3,0,-2],lead:[12,10,12,15,12,10,7,10],drums:2},
 canales:{bpm:104,root:50,prog:[0,5,-3,2],lead:[12,14,16,19,21,19,16,14],pad:1,drums:2},
 estadio:{bpm:128,root:47,prog:[0,5,7,5],lead:[12,12,16,19,19,16,12,14],drums:3},
 piramide:{bpm:100,root:42,prog:[0,-2,-5,-2],lead:[12,15,17,15,12,10,12,7],pad:1,drums:2},
 lab:{bpm:120,root:52,prog:[0,2,-3,-5],lead:[12,19,12,17,12,15,12,14],drums:2},
 planta:{bpm:134,root:38,prog:[0,0,-1,-3],lead:[12,12,13,12,15,13,12,10],drums:3},
 nucleo:{bpm:144,root:44,prog:[0,-4,-7,-2],lead:[12,15,19,24,22,19,15,17],pad:1,drums:3}};
function music(name){if(!ctx())return;if(mus&&mus.name===name)return;stop(1.2);var S=SONGS[name]||SONGS.barrio,b=60/S.bpm,g=A.createGain();g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(1,A.currentTime+1.2);g.connect(MUS);
 var t0=A.currentTime+.08,step=0,run={g:g,on:true,name:name};
 function sched(){if(!run.on)return;while(t0+step*b/2<A.currentTime+.35){var t=t0+step*b/2,bar=Math.floor(step/8)%4,r=S.root+S.prog[bar],i=step%8;
   tone("sawtooth",hz(r),0,t,.005,b*.42,.1,g);
   if(S.drums){if(i%4===0||(S.drums>2&&i%2===0))tone("sine",150,40,t,.002,.18,.45,g);if(S.drums>1&&i%4===2)noise(t,.12,.22,2500,900,1,g);if(i%2===1)noise(t,.035,.09,9000,6000,1,g,"highpass")}
   if(S.pad&&i===0){[0,7,12,16].forEach(function(k){tone("triangle",hz(r+12+k),0,t,.4,b*3.4,.035,g)})}
   if(step%2===0)tone("square",hz(r+24+S.lead[(step/2)%8]),0,t,.01,b*.8,.035,g);step++}run.id=setTimeout(sched,70)}
 sched();mus=run}
function stop(fade){if(mus){var m=mus;m.on=false;clearTimeout(m.id);try{m.g.gain.cancelScheduledValues(A.currentTime);m.g.gain.setValueAtTime(m.g.gain.value,A.currentTime);m.g.gain.linearRampToValueAtTime(0,A.currentTime+(fade||.3));setTimeout(function(){try{m.g.disconnect()}catch(e){}},(fade||.3)*1000+200)}catch(e){}mus=null}}
/* baja la música un momento (mejoras, jefe) para que se oiga lo importante */
function duck(on,quien){if(!A)return;if(quien==="voz"&&op().baja===0)return;DUCK.gain.cancelScheduledValues(A.currentTime);DUCK.gain.setValueAtTime(DUCK.gain.value,A.currentTime);DUCK.gain.linearRampToValueAtTime(on?.35:1,A.currentTime+.25)}
function add(n,f){P[n]=function(t,p){f(t,p,tone,noise)}}
return{add:add,play:play,music:music,stop:stop,duck:duck,setVol:setVol,afina:afina,vol:vol,unlock:ctx,list:Object.keys(P),songs:SONGS,_ctx:function(){return ctx()?A:null},_bus:function(){return MUS},_master:function(){return MASTER}}})();
