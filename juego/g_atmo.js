/* NEONIA — g_atmo.js: atmósfera y luz de pixel art (tono serio)
   Investigación aplicada: mapa de luz con oscuridad ambiental y charcos de luz (Children of Morta, Graveyard Keeper),
   gradación de color por zona tipo LUT, haces de luz y polvo en suspensión (Hyper Light Drifter, Blasphemous).
   - Mapa de luz a media resolución, posterizado en 4 niveles con tramado ordenado (Bayer 4x4): la luz cae en bandas
     de pixel art, no en degradados suaves.
   - La oscuridad se tiñe con el color de sombra de cada mundo; un baño de color "soft-light" armoniza la paleta.
   - Luces: el héroe, las del mapa (con parpadeo), los disparos, el jefe y las explosiones.
   - Haces de luz diagonales y motas en los mundos que lo piden. */
(function(N){"use strict";
var A=N.ATMO={},LM=null,lg=null,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
var G={barrio:[.46,"#1a0a38","#ff4fd8",0],tianguis:[.38,"#2a1020","#ffb02e",1],azoteas:[.4,"#101a3a","#2cf5ff",1],metro:[.52,"#08141e","#20c9a6",0],nube:[.34,"#10183a","#2cf5ff",1],
 feria:[.38,"#2a0a2a","#ffd23c",0],panteon:[.56,"#0e0a1e","#ff9a1f",1],arena:[.42,"#200818","#ff3d4d",1],tortilleria:[.36,"#2a1408","#ffd23c",1],xochimilco:[.42,"#081a1a","#3dff7a",1],
 estadio:[.3,"#0a1a10","#f4f0ff",1],piramide:[.5,"#1a0e08","#ffb02e",1],laboratorio:[.46,"#061a14","#3dff7a",0],planta:[.5,"#0a0e1a","#ffd23c",0],nucleo:[.56,"#12041e","#ff4fd8",0],
 badbuncio:[.38,"#1a0e08","#ffb02e",1],mia:[.36,"#1a0820","#ff6fd8",0],_:[.42,"#140a28","#b07aff",0]};
function rgb(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
A.post=function(g,t,cx,cy,LW,LH){var R=N.R;if(!R||!R.P||N.scr!=="game")return;if(R.ev&&R.ev.k==="apagon")return;var S=R.S||{},cf=G[S.map||S.id]||G[S.id]||G._,P=R.P;
 var dv=LW*LH>300000?3:2,w=Math.ceil(LW/dv),h=Math.ceil(LH/dv);if(!LM||LM.width!==w||LM.height!==h){LM=document.createElement("canvas");LM.width=w;LM.height=h;lg=LM.getContext("2d",{willReadFrequently:true});A._f=0}
 A._f=(A._f||0)+1;var redo=A._f===1||A._f%(A.cada||2)===0;if(redo){
 lg.globalCompositeOperation="source-over";lg.fillStyle="#000";lg.fillRect(0,0,w,h);lg.globalCompositeOperation="destination-out";
 function hole(x,y,r,a){if(x+r<0||y+r<0||x-r>LW||y-r>LH)return;x/=dv;y/=dv;r/=dv;var gr=lg.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,"rgba(0,0,0,"+a+")");gr.addColorStop(.5,"rgba(0,0,0,"+(a*.7)+")");gr.addColorStop(1,"rgba(0,0,0,0)");lg.fillStyle=gr;lg.fillRect(x-r,y-r,r*2,r*2)}
 hole(P.x-cx,P.y-14-cy,104,1);
 var mp=R.map;if(mp&&mp.lights)for(var i=0;i<mp.lights.length;i++){var l=mp.lights[i],a=Math.min(1,l[4]*2.6);if(l[5])a*=Math.sin(t*23+l[0])>-.7?1:.35;hole(l[0]-cx,l[1]-cy,l[2]*1.6,a)}
 if(R.B)for(var j=0,n=0;j<R.B.length&&n<40;j++){var b=R.B[j];if(b&&b.x!=null){hole(b.x-cx,b.y-cy,16,.45);n++}}
 if(R.boss&&!R.boss.dead)hole(R.boss.x-cx,R.boss.y-cy-(R.boss.h||60)*.45,100,.75);
 if(R.arena)hole(R.arena.x-cx,R.arena.y-cy,R.arena.r*(R.arena.esc?1.7:.9),R.arena.esc?.92:.55);
 if(R.FX)for(var q=0,m=0;q<R.FX.length&&m<12;q++){var f=R.FX[q];if(f&&f.sz>=3){hole(f.x-cx,f.y-cy,22,.5);m++}}
 if(N.LITE)N.LITE(function(x,y,r,a){hole(x-cx,y-cy,r,a)});
 /* posterizado con tramado ordenado y teñido con el color de sombra del mundo */
 var id=lg.getImageData(0,0,w,h),d=id.data,sc=rgb(cf[1]),dk=cf[0]*255;
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){var k=(y*w+x)*4,v=d[k+3]/255*7+(BAY[(y&3)*4+(x&3)]/16-.5)*.34;v=v<0?0:v>7?7:Math.round(v);/* multiplica: los negros de tinta siguen negros y la sombra se tiñe */var m=v/7*Math.min(1,cf[0]*1.32);d[k]=255-(255-Math.min(255,sc[0]*2.2+26))*m;d[k+1]=255-(255-Math.min(255,sc[1]*2.2+22))*m;d[k+2]=255-(255-Math.min(255,sc[2]*2.2+44))*m;d[k+3]=255}
 lg.putImageData(id,0,0)}g.save();g.imageSmoothingEnabled=false;g.globalCompositeOperation="multiply";g.drawImage(LM,0,0,w*dv,h*dv);g.globalCompositeOperation="source-over";
 if(A.simple){g.restore();return}
 /* baño de color tipo LUT */
 g.globalCompositeOperation="soft-light";g.fillStyle=cf[2];g.globalAlpha=.16;g.fillRect(0,0,LW,LH);g.globalAlpha=1;
 /* haces de luz y motas */
 if(cf[3]&&!(N.S.opts&&N.S.opts.rm)){g.globalCompositeOperation="lighter";var hc=rgb(cf[2]);for(var r=0;r<3;r++){var ox=((t*6+r*170)%(LW+200))-100,wd=26+r*10;g.fillStyle="rgba("+hc[0]+","+hc[1]+","+hc[2]+","+(.035+.015*Math.sin(t*.7+r))+")";g.beginPath();g.moveTo(ox,0);g.lineTo(ox+wd,0);g.lineTo(ox+wd-LH*.55,LH);g.lineTo(ox-LH*.55,LH);g.closePath();g.fill()}
  g.fillStyle="rgba(255,240,210,.5)";for(var s=0;s<14;s++){var sx=((s*97+t*(5+s%3*3))%LW),sy=((s*53+t*(2+s%4))%LH);g.fillRect(Math.round(sx),Math.round(sy),1,1)}}
 g.restore()};
})(N);
