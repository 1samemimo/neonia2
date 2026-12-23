/* NEONIA — g_music.js: música nueva, synthwave oscuro (neón noir)
   - Secuenciador a 16avos con secciones que cambian (A, B, A2 y quiebre) para que nada se sienta en bucle.
   - Bombo con "sidechain" que hace respirar a bajo y pads; bajo rodante de octavas; pads de sierras desafinadas;
     arpegio con eco; melodía propia por canción (semilla) en las secciones fuertes; reverberación real.
   - Jefes: más rápido, bombo a negras y bajo agresivo. Título y menú: entrada lenta sin bombo. */
(function(){"use strict";
if(typeof SFX==="undefined")return;
var M={A:null},cur=null,oldStop=SFX.stop;
function impulse(A,dur,dec){var n=Math.floor(A.sampleRate*dur),b=A.createBuffer(2,n,A.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,dec)}return b}
function graph(){var A=SFX._ctx&&SFX._ctx();if(!A)return null;if(M.A!==A){M.A=A;M.out=A.createGain();M.out.gain.value=.95;M.out.connect(SFX._bus());
  M.rev=A.createConvolver();M.rev.buffer=impulse(A,2.4,2.4);M.revG=A.createGain();M.revG.gain.value=.3;M.rev.connect(M.revG);M.revG.connect(M.out);
  M.dly=A.createDelay(1.5);M.fb=A.createGain();M.fb.gain.value=.36;M.lp=A.createBiquadFilter();M.lp.type="lowpass";M.lp.frequency.value=3200;M.dly.connect(M.lp);M.lp.connect(M.fb);M.fb.connect(M.dly);M.dlyG=A.createGain();M.dlyG.gain.value=.32;M.lp.connect(M.dlyG);M.dlyG.connect(M.out);M.dlyG.connect(M.rev)}return A}
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rnd(seed){return function(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
/* ---- voces ---- */
function env(A,g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)}
function kick(A,t,out){var o=A.createOscillator(),g=A.createGain();o.type="sine";o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);env(A,g,t,.002,.34,.95);o.connect(g);g.connect(out);o.start(t);o.stop(t+.4)}
var NB=null;function nbuf(A){if(NB&&NB.sampleRate===A.sampleRate)return NB;NB=A.createBuffer(1,A.sampleRate,A.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NB}
function noise(A,t,dur,v,type,f,out,send){var s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();s.buffer=nbuf(A);fl.type=type;fl.frequency.value=f;env(A,g,t,.001,dur,v);s.connect(fl);fl.connect(g);g.connect(out);if(send)g.connect(send);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
function snare(A,t,out){noise(A,t,.2,.32,"bandpass",1900,out,M.rev);var o=A.createOscillator(),g=A.createGain();o.type="triangle";o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(140,t+.08);env(A,g,t,.001,.1,.25);o.connect(g);g.connect(out);o.start(t);o.stop(t+.15)}
function hat(A,t,open,v,out){noise(A,t,open?.22:.035,v,"highpass",open?6500:8500,out)}
function bass(A,t,m,len,v,out,bright){var o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain();o.type="sawtooth";o.frequency.value=hz(m);f.type="lowpass";f.Q.value=6;f.frequency.setValueAtTime(bright?1900:1300,t);f.frequency.exponentialRampToValueAtTime(220,t+len*.9);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);o.connect(f);f.connect(g);g.connect(out);o.start(t);o.stop(t+len+.02)}
function pad(A,t,notes,len,v,out){notes.forEach(function(m){[-8,8].forEach(function(dt){var o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain();o.type="sawtooth";o.frequency.value=hz(m);o.detune.value=dt;f.type="lowpass";f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1600,t+len*.5);f.frequency.linearRampToValueAtTime(800,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+len*.25);g.gain.setValueAtTime(v,t+len*.75);g.gain.linearRampToValueAtTime(0,t+len);o.connect(f);f.connect(g);g.connect(out);g.connect(M.rev);o.start(t);o.stop(t+len+.05)})})}
function pluck(A,t,m,len,v,type,out,cut){var o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain();o.type=type;o.frequency.value=hz(m);f.type="lowpass";f.frequency.setValueAtTime(cut||3600,t);f.frequency.exponentialRampToValueAtTime(600,t+len);env(A,g,t,.004,len,v);o.connect(f);f.connect(g);g.connect(out);g.connect(M.dly);o.start(t);o.stop(t+len+.05)}
function lead(A,t,m,len,v,out){var o=A.createOscillator(),o2=A.createOscillator(),lf=A.createOscillator(),lg=A.createGain(),f=A.createBiquadFilter(),g=A.createGain();o.type="sawtooth";o2.type="square";o.frequency.value=o2.frequency.value=hz(m);o2.detune.value=-1200;lf.frequency.value=5.5;lg.gain.value=6;lf.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);f.type="lowpass";f.frequency.value=2600;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v,t+len*.8);g.gain.linearRampToValueAtTime(0,t+len);o.connect(f);o2.connect(f);f.connect(g);g.connect(out);g.connect(M.dly);g.connect(M.rev);[o,o2,lf].forEach(function(x){x.start(t);x.stop(t+len+.05)})}
/* ---- canciones ---- */
function chord(root,off){var r=root+off,maj=[3,8,10,-4,-2,-9,15].indexOf(off)>=0;return[r,r+(maj?4:3),r+7]}
function songOf(name){var S=(SFX.songs&&SFX.songs[name])||{bpm:108,root:45,prog:[0,-4,3,-2],drums:2},boss=/jefe/.test(name),calm=name==="titulo"||name==="menu",R=rnd(hash(name)+7);
 var penta=[0,3,5,7,10,12,15],mot=[];for(var i=0;i<16;i++)mot.push(R()<(boss?.75:.6)?penta[Math.floor(R()*penta.length)]:null);
 return{name:name,bpm:boss?Math.max(S.bpm,140):calm?Math.min(S.bpm,92):Math.max(96,S.bpm-4),root:S.root,prog:S.prog,drums:calm?1:boss?3:(S.drums||2),boss:boss,calm:calm,fl:({xochimilco:"marimba",tianguis:"marimba",panteon:"marimba",piramide:"marimba",saul:"marimba",feria:"trompeta",arena:"trompeta",tortilleria:"trompeta",estadio:"trompeta"})[name]||null,mot:mot,arpPat:[0,1,2,1,2,0,1,2].map(function(x){return x})}}
function play(name){var A=graph();if(!A)return;if(cur&&cur.name===name)return;stopNew(1.2);var S=songOf(name),out=A.createGain(),duckG=A.createGain();out.gain.setValueAtTime(0,A.currentTime);out.gain.linearRampToValueAtTime(1,A.currentTime+1.4);duckG.connect(out);out.connect(M.out);
 var run={name:name,on:true,out:out},b16=60/S.bpm/4,t0=A.currentTime+.1,step=0;
 function sched(){if(!run.on)return;while(t0+step*b16<A.currentTime+.3){var t=t0+step*b16,i=step%16,bar=Math.floor(step/16),sec=Math.floor(bar/8)%4,brk=sec===3||(S.calm&&bar<8),pr=S.prog[bar%4],ch=chord(S.root,pr);
   /* batería */
   if(!brk){var k=S.drums>=3?i%4===0:(i===0||i===8||(sec===1&&i===10));if(k){kick(A,t,out);duckG.gain.cancelScheduledValues(t);duckG.gain.setValueAtTime(.45,t);duckG.gain.linearRampToValueAtTime(1,t+b16*3)}
    if(S.drums>=2&&(i===4||i===12))snare(A,t,out);if(S.drums>=2&&sec===1&&i===15&&bar%2)snare(A,t,out)}
   if(S.drums>=1&&(S.drums>=3?true:i%2===0))hat(A,t,i%8===6&&!brk,i%4===2?.07:.04,out);
   /* bajo rodante */
   if(brk){if(i===0)bass(A,t,ch[0]-12,b16*15,.16,duckG,false)}else if(i%2===0){bass(A,t,ch[0]-12+(i%4===2?12:0),b16*1.8,S.boss?.2:.17,duckG,S.boss)}
   /* pads por compás */
   if(i===0)pad(A,t,[ch[0]+12,ch[1]+12,ch[2]+12],b16*16,brk?.045:.03,duckG);
   /* arpegio con eco */
   if((sec===2||sec===3||S.calm)&&i%2===0){var ap=S.arpPat[(i/2)%8];pluck(A,t,ch[ap]+24+(i>=8?12:0),b16*1.5,.045,"square",out,3000)}
   /* sabor de barrio: marimba o trompeta según el mundo */
   if(S.fl&&!brk&&(sec===0||sec===2)&&(i===0||i===3||i===6||i===10||i===12)){var mk=S.fl==="marimba";pluck(A,t,ch[(i/3|0)%3]+(mk?24:12)+(i===12?12:0),b16*(mk?1.3:2.2),mk?.05:.032,mk?"triangle":"sawtooth",out,mk?2600:1700)}
   /* melodía propia en secciones fuertes */
   if((sec===1||sec===2)&&!S.calm&&i%2===0){var mi=((bar%2)*8+i/2),n=S.mot[mi];if(n!=null){var nx=S.mot[mi+1]==null?2:1;lead(A,t,S.root+24+n,b16*2*nx*.95,.055,out)}}
   step++}run.id=setTimeout(sched,25)}
 sched();cur=run}
function stopNew(fade){if(cur){var m=cur,A=M.A;m.on=false;clearTimeout(m.id);try{m.out.gain.cancelScheduledValues(A.currentTime);m.out.gain.setValueAtTime(m.out.gain.value,A.currentTime);m.out.gain.linearRampToValueAtTime(0,A.currentTime+(fade||.3));setTimeout(function(){try{m.out.disconnect()}catch(e){}},(fade||.3)*1000+300)}catch(e){}cur=null}}
SFX.music=function(name){try{oldStop(.2);play(name)}catch(e){console.warn("música",e)}};
SFX.stop=function(f){stopNew(f);oldStop(f)};
})();
