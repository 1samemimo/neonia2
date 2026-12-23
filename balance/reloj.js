/* reloj virtual: los temporizadores del juego corren con el tiempo simulado, no con el real */
(function(){
 var now=1e6,Q=[],id=1,nx=Infinity;window.__pn=performance.now.bind(performance);window.__st=setTimeout.bind(window);
 function rec(){nx=Infinity;for(var i=0;i<Q.length;i++)if(Q[i].d<nx)nx=Q[i].d}
 function add(f,ms,rep,a){ms=Math.max(rep?1:0,+ms||0);var q={id:id++,f:f,d:now+ms,r:rep?ms:0,a:a};Q.push(q);if(q.d<nx)nx=q.d;return q.id}
 function del(i){for(var k=0;k<Q.length;k++)if(Q[k].id===i){Q.splice(k,1);return}}
 performance.now=function(){return now};var D0=Date.now();Date.now=function(){return D0+now-1e6};
 window.setTimeout=function(f,ms){return add(f,ms,0,[].slice.call(arguments,2))};window.setInterval=function(f,ms){return add(f,Math.max(16,ms||0),1,[].slice.call(arguments,2))};
 window.clearTimeout=window.clearInterval=del;window.requestAnimationFrame=function(){return 0};window.cancelAnimationFrame=function(){};
 window.__adv=function(ms){var end=now+ms,g=0;while(nx<=end&&g++<3000){var b=null;for(var i=0;i<Q.length;i++)if(Q[i].d<=end&&(!b||Q[i].d<b.d||Q[i].d===b.d&&Q[i].id<b.id))b=Q[i];if(!b)break;now=Math.max(now,b.d);if(b.r)b.d=now+b.r;else del(b.id);try{typeof b.f==="function"?b.f.apply(null,b.a):0}catch(e){(window.__ter=window.__ter||[]).push(String(e&&e.stack||e).slice(0,300))}rec()}now=end};
 window.__qn=function(){return Q.length};window.__limpiaQ=function(k){Q=k?Q.filter(k):[];rec()};
 var s=1;window.__semilla=function(n){s=n>>>0||1};Math.random=function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
})();
