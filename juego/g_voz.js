/* NEONIA · VOCES: habla quien tenga su grabación (carpeta voz/, un mp3 por frase); si no hay, todo sigue igual con texto.
   Elizabeth suena por radio (banda estrecha, soplo y clic), NEONIA con eco metálico y cada jefe con su cuerpo. La música baja mientras hablan. */
(function(N){"use strict";
if(typeof SFX==="undefined")return;
var V=N.VOZ={on:1,base:"voz/",ids:{},err:{}},B={},LRU=[],cur=null,out=null,A0=null;
(N.VOZ_IDS||[]).forEach(function(i){V.ids[i]=1});
if(N.S&&N.S.opts&&N.S.opts.voz==null)N.S.opts.voz=.9;
if(location.protocol==="file:")V.on=0;/* abierto como archivo suelto no hay carpeta de voces */
V.ha=function(t){t=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");var h=5381;for(var i=0;i<t.length;i++)h=((Math.imul(h,33))^t.charCodeAt(i))>>>0;return("0000000"+h.toString(16)).slice(-8)};
function bus(){var A=SFX._ctx&&SFX._ctx();if(!A)return null;if(A0!==A){A0=A;out=A.createGain();out.connect(SFX._master?SFX._master():A.destination)}out.gain.value=(N.S.opts.voz==null?.9:N.S.opts.voz)*1.25;return A}
/* cuerpo de cada voz: [velocidad, tipo de cadena] */
var CU={op:[1,"radio"],nx:[.94,"ia"],fr:[.98,"mem"],neoniaexe:[.92,"ia"],bache:[.8,"cueva"],pinatota:[1.08,"seco"],antenon:[.96,"radio"],tren:[1,"mega"],virus:[.97,"ia"],rueda:[1.02,"mega"],catrina:[.97,"eco"],enmascarado:[.95,"mega"],tortilladora:[.95,"metal"],arbitro:[1,"mega"],serpiente:[.86,"cueva"],antivirus:[1,"seco"],apagon:[.88,"cueva"],mia:[1.05,"seco"],saul:[1,"seco"],badbuncio:[.97,"seco"]};
function curva(k){var c=new Float32Array(257);for(var i=0;i<257;i++){var x=i/128-1;c[i]=Math.tanh(x*k)/Math.tanh(k)}return c}
function cadena(A,k,src){var g=A.createGain(),f,d,fb,m,n=src;function fil(t,h,q){f=A.createBiquadFilter();f.type=t;f.frequency.value=h;if(q)f.Q.value=q;n.connect(f);n=f}function sat(x){var w=A.createWaveShaper();w.curve=curva(x);n.connect(w);n=w}
 function eco(t,v,w){d=A.createDelay(1);d.delayTime.value=t;fb=A.createGain();fb.gain.value=v;m=A.createGain();m.gain.value=w;n.connect(d);d.connect(fb);fb.connect(d);d.connect(m);m.connect(g)}
 if(k==="radio"){fil("highpass",330);fil("lowpass",3300);fil("peaking",1500,.9);f.gain.value=5;sat(1.7)}
 else if(k==="mega"){fil("highpass",240);fil("lowpass",4600);sat(2.4);eco(.11,.22,.24)}
 else if(k==="ia"){fil("highpass",140);eco(.013,.62,.55);eco(.19,.3,.16)}
 else if(k==="metal"){fil("bandpass",1300,.6);sat(2.2);eco(.02,.5,.4)}
 else if(k==="cueva"){fil("lowpass",5200);eco(.16,.38,.3)}
 else if(k==="eco"){eco(.24,.34,.26)}
 else if(k==="mem"){fil("highpass",180);fil("lowpass",5400);eco(.27,.4,.3)}
 n.connect(g);return g}
function soplo(A,t,d,g){/* aire de radio y clic de entrada */var n=Math.floor(A.sampleRate*Math.min(d+.3,9)),b=A.createBuffer(1,n,A.sampleRate),q=b.getChannelData(0);for(var i=0;i<n;i++)q[i]=(Math.random()*2-1)*(Math.random()<.0006?1:.13);var s=A.createBufferSource(),f=A.createBiquadFilter(),v=A.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=2100;v.gain.value=.055;s.connect(f);f.connect(v);v.connect(g);s.start(t);return s}
function carga(id){if(B[id])return B[id];var A=bus();if(!A)return Promise.reject();return B[id]=fetch(V.base+id+".mp3").then(function(r){if(!r.ok)throw r.status;return r.arrayBuffer()}).then(function(q){return new Promise(function(ok,no){A.decodeAudioData(q,ok,no)})}).then(function(b){LRU.push(id);if(LRU.length>36){var x=LRU.shift();delete B[x]}return b}).catch(function(e){delete B[id];V.err[id]=1;delete V.ids[id];V.fa=(V.fa||0)+1;if(V.fa>4&&!LRU.length)V.on=0;throw e})}
V.id=function(w,t){var i=w+"_"+V.ha(t);return V.ids[i]?i:null};
V.lista=function(L){if(!V.on)return;L.forEach(function(q){var i=V.id(q[0],q[1]);if(i)carga(i).catch(function(){})})};
V.pide=function(L){if(!V.on)return;L.forEach(function(i){if(V.ids[i])carga(i).catch(function(){})})};
V.calla=function(f){if(!cur)return;var c=cur;cur=null;try{var A=bus();c.g.gain.cancelScheduledValues(A.currentTime);c.g.gain.setValueAtTime(c.g.gain.value,A.currentTime);c.g.gain.linearRampToValueAtTime(0,A.currentTime+(f||.12));setTimeout(function(){try{c.s.stop();c.h&&c.h.stop()}catch(e){}},200)}catch(e){}clearTimeout(c.t);baja(0)};
var bj=0;function baja(x){var R=N.R;if(x&&!bj){bj=1;SFX.duck(true,"voz")}else if(!x&&bj){bj=0;if(!(R&&(R.choosing||R.paused)))SFX.duck(false)}}
V.hablando=function(){return!!cur};
/* w quién, t texto en pantalla; o.suave=1: no interrumpe a quien ya habla. Regresa la promesa con la duración (0 si no hay voz) */
V.di=function(w,t,o){o=o||{};if(!V.on||!N.S.opts.voz||!t)return Promise.resolve(0);var id=V.id(w,t);if(!id)return Promise.resolve(0);if(o.suave&&cur)return Promise.resolve(0);return V.toca(id,w,o)};
V.toca=function(id,w,o){o=o||{};var pide=V._p=(V._p||0)+1;
 return carga(id).then(function(b){if(pide!==V._p)return 0;V.calla(.06);var A=bus(),cu=CU[w]||[1,"seco"],s=A.createBufferSource(),t0=A.currentTime+(cu[1]==="radio"?.09:.02);s.buffer=b;s.playbackRate.value=cu[0];var g=cadena(A,cu[1],s),v=A.createGain();v.gain.value=o.vol||1;g.connect(v);v.connect(out);var d=b.duration/cu[0],h=w==="op"?soplo(A,A.currentTime,d,v):null;s.start(t0);baja(1);var c=cur={s:s,g:v,h:h,w:w};c.t=setTimeout(function(){if(cur===c){cur=null;try{h&&h.stop()}catch(e){}baja(0)}},(d+.35)*1000);return d}).catch(function(){return 0})};
/* jefes: cuando sale un globo de texto nuevo */
var ul=null,cd=0;var oU=N.update;N.update=function(dt){var r=oU.apply(this,arguments),R=N.R;if(cd>0)cd-=dt;if(R&&R.say&&R.say!==ul){ul=R.say;var e=R.say.e;if(e&&(e.boss||e.mini)&&cd<=0){var q=V.id(e.bid,R.say.txt);if(q){cd=2.2;V.di(e.bid,R.say.txt,{suave:cur&&cur.w==="op"?1:0})}}}return r};
/* al arrancar una zona se adelantan sus frases para que no haya pausa */
var oS=N.startRun;N.startRun=function(o){var r=oS.apply(this,arguments);try{var R=N.R,ch=R&&R.story,L=[];if(ch){L=L.concat(ch.pre||[]);if(ch.mid)L.push(ch.mid);if(ch.boss)L.push(ch.boss);if(ch.frag)L.push(["fr",ch.frag[1]])}V.lista(L)}catch(e){}return r};
var oR=N.results;if(oR)N.results=function(win){var r=oR.apply(this,arguments);try{var R=N.R,ch=R&&R.story;if(win&&ch&&ch.frag&&R.stF===2)setTimeout(function(){V.di("fr",ch.frag[1])},900)}catch(e){}return r};
V.muestra=function(){var L=Object.keys(V.ids||{});if(!L.length||!V.on){SFX.play("nivel");return}var id=L[Math.floor(Math.random()*L.length)];V.toca(id,id.split("_")[0])};
})(N);
