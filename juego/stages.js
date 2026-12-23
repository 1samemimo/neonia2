/* NEONIA · stages: escenas de muestra 320×180 en pixel art + pase de luz neón */
var ST=(function(){"use strict";
var S=PX.S,sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
function H(x,y){var h=(x*374761393+y*668265263)>>>0;h=(h^(h>>>13))*1274126177>>>0;return(h>>>8)/16777216}
function R(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
/* fuente 3×5 */
var F={"-":"000000111000000","+":"000010111010000","¡":"010000010010010","¿":"010000010100011","%":"101001010100101","'":"010010000000000","♪":"011010010110110","(":"010100100100010",")":"010001001001010",A:"010101111101101",B:"110101110101110",C:"011100100100011",D:"110101101101110",E:"111100110100111",F:"111100110100100",G:"011100101101011",H:"101101111101101",I:"111010010010111",K:"101101110101101",L:"100100100100111",M:"101111111101101",N:"110101101101101",O:"010101101101010",P:"110101110100100",R:"110101110101101",S:"011100010001110",T:"111010010010010",U:"101101101101111",V:"101101101101010",X:"101101010101101",Y:"101101010010010",Z:"111001010100111","0":"111101101101111","1":"010110010010111","2":"110001010100111","4":"101101111001001","!":"010010010000010",J:"001001001101010",W:"101101111111101",Q:"010101101011001","?":"110001010000010",":":"000010000010000","3":"110001010001110","5":"111100110001110","6":"011100110101010","7":"111001010010010","8":"010101010101010","9":"010101011001110","/":"001001010100100",".":"000000000000010"," ":"000000000000000"};
var NC={};function norm(s){s=String(s);var o=NC[s];if(o!=null)return o;o=s.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");NC[s]=o;return o}
function txt(g,s,x,y,c){s=norm(s);for(var i=0;i<s.length;i++){var b=F[s[i]]||F[" "];for(var j=0;j<15;j++)if(b[j]==="1")R(g,x+i*4+j%3,y+Math.floor(j/3),1,1,c)}}
function sign(g,s,x,y,c,L){var w=s.length*4+3;R(g,x,y,w,9,"#0d0b1c");R(g,x,y,w,1,c);R(g,x,y+8,w,1,c);R(g,x,y,1,9,c);R(g,x+w-1,y,1,9,c);txt(g,s,x+2,y+2,c);if(L)L.push([x+w/2,y+4,w*.9,c,.32])}
/* sprites de utilería */
var SP={};
function mk(w,h,pal,fn){var s=new S(w,h,pal);fn(s);return s.render()}
function props(){if(SP.ok)return;SP.ok=1;
 SP.lamp=mk(12,46,{p:"#4a4a6e",l:"#ffe8a0"},function(s){s.rect(5,8,2,36,"p",cyl(6,1.5,8,44));s.rect(4,42,4,3,"p",2);s.cap(6,8,9,6,.7,"p",2);s.ell(9,7,2.6,1.4,"l",flat(4),{nol:1})});
 SP.cart=mk(40,34,{b:"#e8e4f4",r:"#ff3d4d",u:"#ff4fd8",w:"#ffffff",k:"#3a3a5a",y:"#ffd23c"},function(s){s.poly([4,12,20,2,36,12],"u",sph(16,4,18,10,.2));for(var i=0;i<4;i++)s.poly([8+i*8,12,20,2,12+i*8,12],"w",sph(16,4,18,10,.2),{on:1});s.rect(19,11,2,10,"k",2);s.rect(6,20,28,9,"b",cyl(18,14,20,29));s.rect(6,23,28,2,"r",3,{on:1});s.ell(11,30,2.6,2.6,"k",sph(10,29,3,3));s.ell(29,30,2.6,2.6,"k",sph(28,29,3,3));s.dots([10,19,14,19,26,19],"y",3)});
 SP.tinaco=mk(22,30,{t:"#2a2a3a",l:"#3a3a52",b:"#5a5a7a"},function(s){s.rect(2,24,18,4,"b",cyl(11,9,24,28));s.ell(11,15,8.4,10,"t",cyl(9,9,5,25,.1));s.ell(11,6,7,2.6,"l",sph(9,5,8,3,.2));for(var i=0;i<3;i++)s.rect(3,10+i*5,16,1,"t",3,{on:1})});
 SP.ant=mk(22,40,{a:"#8a8fb0"},function(s){s.rect(10,4,1,34,"a",3);for(var i=0;i<5;i++)s.rect(4+i,6+i*5,14-i*2,1,"a",i%2?2:3)});
 SP.pillar=mk(18,44,{p:"#3a4468",w:"#e8eeff"},function(s){s.rect(3,0,12,44,"p",cyl(9,6,0,44));s.rect(3,4,12,1,"w",3,{on:1});s.rect(3,40,12,1,"w",3,{on:1})});
 SP.server=mk(18,30,{k:"#241a40",g:"#3dff7a",p:"#ff3db8"},function(s){s.rect(2,2,14,26,"k",cyl(8,7,2,28,.1));for(var i=0;i<5;i++){s.rect(4,5+i*5,10,1,"#3a2a60",2);s.dot(13,5+i*5,i%2?"g":"p",4,1)}});
 SP.cloud=mk(64,26,{c:"#eae6ff"},function(s){s.ell(32,17,30,8,"c",sph(26,12,32,12,.3));s.ell(20,12,12,9,"c",sph(17,7,13,10,.35));s.ell(38,10,14,10,"c",sph(34,5,15,11,.35));s.ell(52,14,10,7,"c",sph(50,10,11,8,.35))});
 SP.pin=mk(18,22,{a:"#ffd23c",b:"#2cf5ff",c:"#ff4fd8",g:"#3dff7a"},function(s){s.rect(8,0,1,5,"#c8c0e0",2);var c=["a","b","g","c","b"];for(var i=0;i<5;i++){var t=-Math.PI/2+i*Math.PI*2/5;s.poly([9+Math.cos(t)*2.5-Math.sin(t)*1.6,13+Math.sin(t)*2.5+Math.cos(t)*1.6,9+Math.cos(t)*8,13+Math.sin(t)*8,9+Math.cos(t)*2.5+Math.sin(t)*1.6,13+Math.sin(t)*2.5-Math.cos(t)*1.6],c[i],sph(6,10,10,10,.2))}s.ell(9,13,3.2,3.2,"c",sph(8,12,4,4,.2))});
 SP.cat=mk(16,10,{f:"#8d90a3",w:"#f4f2fa"},function(s){s.ell(8,7,6,2.8,"f",sph(6,5,7,4,.2));s.ell(12,5,2.8,2.4,"f",sph(11,4,3,3,.2));s.poly([10,4,10.5,1,12,3],"f",3);s.poly([13,3,14.5,1,14.5,4.5],"f",3);s.dots([11,5,13,5],"#3a3a52");s.cap(2,8,0,5,.8,"f",2)});
 SP.shirt=[];["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a"].forEach(function(c){SP.shirt.push(mk(10,10,{c:c},function(s){s.poly([1,2,4,0,6,0,9,2,8,4,7,3,7,9,3,9,3,3,2,4],"c",sph(4,3,6,7,.2))}))})}
function shadow(g,x,y,w){g.fillStyle="rgba(8,4,20,.45)";g.beginPath();g.ellipse(x,y,w,w*.32,0,0,7);g.fill()}
function put(g,cv,x,y,flip){x=Math.round(x);y=Math.round(y);if(flip){g.save();g.translate(x+cv.width,y);g.scale(-1,1);g.drawImage(cv,0,0);g.restore()}else g.drawImage(cv,x,y)}
function hero(g,id,x,y,an,f,flip){var c=CH.frame(id,an,f);shadow(g,x,y,8);put(g,c,x-20,y-37,flip)}
function foe(g,id,x,y,f,st,flip){var c=EN.frame(id,f,st);shadow(g,x,y,c.width*.32);put(g,c,x-c.width/2,y-c.height+2,flip)}
function gem(g,x,y,c){R(g,x,y-1,1,1,"#ffffff");R(g,x-1,y,3,1,c);R(g,x,y+1,1,1,c)}
function tag(g,s,x,y,c){var w=s.length*4+3;R(g,x-w/2,y,w,7,"rgba(10,6,26,.8)");txt(g,s,x-w/2+2,y+1,c)}
/* ========== ESCENAS ========== */
function bgBarrio(g,t,L){var i,x,y;
 R(g,0,0,320,180,"#16142a");
 for(i=0;i<11;i++){x=i*31-8;var bh=22+Math.floor(H(i,1)*16);R(g,x,36-bh,29,bh,i%2?"#201c3a":"#1b1833");R(g,x,36-bh,29,1,"#2c2650");for(var wy=40-bh;wy<32;wy+=5)for(var wx=x+3;wx<x+26;wx+=5)if(H(wx,wy)>.55)R(g,wx,wy,2,2,H(wy,wx)>.5?"#ffd98a":"#7ff0ff")}
 sign(g,"TACOS",26,14,"#ff4fd8",L);sign(g,"NEONIA",118,6,"#2cf5ff",L);sign(g,"24H",226,18,"#ffd23c",L);
 R(g,0,36,320,16,"#29254a");for(x=0;x<320;x+=16)R(g,x,36,1,16,"#211d3d");R(g,0,36,320,1,"#3c3668");R(g,0,52,320,2,"#4a4472");R(g,0,54,320,1,"#0f0d20");
 R(g,0,55,320,125,"#1b1930");for(i=0;i<700;i++){x=Math.floor(H(i,3)*320);y=55+Math.floor(H(i,4)*125);R(g,x,y,1,1,H(i,5)>.5?"#232040":"#15132a")}
 for(x=0;x<320;x+=26)R(g,x,117,13,2,"#ffd23c");for(i=0;i<6;i++)R(g,268,62+i*10,34,5,"#cfcae6");
 [[60,150,18,5],[238,88,14,4]].forEach(function(p){for(var yy=-p[3];yy<=p[3];yy++){var hw=Math.round(p[2]*Math.sqrt(1-Math.pow(yy/(p[3]+.5),2)));R(g,p[0]-hw,p[1]+yy,hw*2,1,"#211f44")}R(g,p[0]-6,p[1]-1,5,1,"#a03a8a");R(g,p[0]+2,p[1]+1,7,1,"#2a8aa8")});
 props();[30,130,230].forEach(function(lx){put(g,SP.lamp,lx-6,8);L.push([lx+3,14,46,"#ffe8a0",.38]);L.push([lx+3,62,34,"#ffe8a0",.16])});put(g,SP.cart,170,22);
}
var STG=[];
/* 1 · BARRIO NEÓN */
STG.push({id:"barrio",n:"Barrio Neón",draw:function(g,t,L){var i,x,y,fr=Math.floor(t*8);
 bgBarrio(g,t,L);
 var E=[["bitito",200,100],["bitito",222,120],["veloz",188,140],["veloz",204,152],["gelatin",90,84],["bitito",246,150],["embestidor",268,104]];
 for(i=0;i<14;i++)gem(g,40+H(i,7)*240,70+H(i,8)*100,i%3?"#2cf5ff":"#3dff7a");
 for(i=0;i<9;i++)R(g,250-i*10,104,5,1,"#ff3d4d");
 var ents=[[0,"nova",150,118],[0,"volt",104,140],[1]].concat(E.map(function(e){return[2].concat(e)}));
 ents.slice().sort(function(a,b){return(a[3]||0)-(b[3]||0)}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr,e[1]==="volt"?0:0);else if(e[0]===2)foe(g,e[1],e[2],e[3],fr+e[2],e[1]==="embestidor"?"tele":"",1)});
 tag(g,"SAUL",104,145,"#ffd23c");CH.star&&0;var sx=176+((t*60)%40);var st=new S(9,9,{x:"#ffd23c"});CH.star(st,4,4,"x");put(g,st.render(),sx,96);L.push([sx+4,100,16,"#ffd23c",.4]);
 L.push([150,110,40,"#2cf5ff",.1])}});
/* 2 · TIANGUIS NOCTURNO */
STG.push({id:"tianguis",n:"Tianguis Nocturno",draw:function(g,t,L){var i,x,y,fr=Math.floor(t*8);
 R(g,0,0,320,180,"#271c2c");for(y=60;y<180;y+=16)for(x=0;x<320;x+=16){R(g,x+((y/16)%2)*8,y,16,16,((x+y)/16)%2?"#2d2133":"#291e2e");R(g,x,y,16,1,"#22182a")}
 R(g,0,0,320,60,"#1c1424");var cols=[["#ff4fd8","#ffffff"],["#2fd27a","#f4fff0"],["#ffd23c","#ff7a1f"],["#2cf5ff","#ffffff"]];
 for(i=0;i<4;i++){x=6+i*80;var c=cols[i];R(g,x+4,24,2,34,"#5a4a5a");R(g,x+64,24,2,34,"#5a4a5a");for(var k=0;k<14;k++)R(g,x+k*5,16,5,9,k%2?c[1]:c[0]);for(k=0;k<14;k++){R(g,x+k*5+1,25,3,1,k%2?c[1]:c[0])}
  R(g,x+2,44,66,10,"#6a4a3a");R(g,x+2,44,66,1,"#8a6a4a");for(k=0;k<12;k++){var cc=["#ff3d4d","#ffd23c","#3dff7a","#ff9a1f","#ff4fd8"][(k+i)%5];R(g,x+5+k*5,41,3,3,cc);R(g,x+5+k*5,41,1,1,"#ffffff")}L.push([x+35,36,40,c[0],.14])}
 sign(g,"TODO A 10",92,30,"#ffd23c",L);
 var pp=["#ff4fd8","#2fd27a","#ffd23c","#2cf5ff","#ff9a1f"];for(i=0;i<32;i++){x=i*10+2;y=3+Math.round(Math.sin(i*.5)*1.5);R(g,x,y,8,8,pp[i%5]);R(g,x+2,y+2,1,1,"#1c1424");R(g,x+5,y+2,1,1,"#1c1424");R(g,x+3,y+5,2,1,"#1c1424");R(g,x+1,y+7,1,1,"#1c1424");R(g,x+6,y+7,1,1,"#1c1424")}R(g,0,3,320,1,"#3a2a40");
 props();put(g,SP.pin,140,10);put(g,SP.pin,262,10);
 for(i=0;i<20;i++){x=i*16+8;y=62+Math.round(Math.sin(i/19*Math.PI)*8);R(g,x,y,2,2,(fr+i)%6?"#ffe08a":"#fff6d0");L.push([x+1,y+1,12,"#ffd98a",.22])}
 var E=[["escupin",226,112,"tele"],["bomba",176,150,"tele"],["pinatin",270,150,""],["bitito",206,88,""],["bitito",120,92,""],["veloz",96,160,""]];
 g.strokeStyle="#ff3d4d";g.setLineDash([2,2]);g.beginPath();g.ellipse(176,148,18,7,0,0,7);g.stroke();g.setLineDash([]);
 for(i=0;i<10;i++){x=40+H(i,9)*250;y=80+H(i,10)*90;R(g,x,y,2,2,["#ff4fd8","#ffd23c","#3dff7a"][i%3]);R(g,x,y,1,1,"#ffffff")}
 var ents=[[0,"lupe",150,124],[0,"bombo",80,132]].concat(E.map(function(e){return[2].concat(e)}));
 ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else foe(g,e[1],e[2],e[3],fr+e[2],e[4],1)});
 tag(g,"DANI",80,137,"#2cf5ff");var cx=170+((t*70)%50),cy=104-Math.sin(((t*70)%50)/50*Math.PI)*10;R(g,cx,cy,5,3,"#2fe07a");R(g,cx,cy,5,1,"#9affc0");L.push([cx+2,cy+1,10,"#2fe07a",.3])}});
/* 3 · AZOTEAS */
STG.push({id:"azoteas",n:"Azoteas",draw:function(g,t,L){var i,x,y,fr=Math.floor(t*8);
 var gr=g.createLinearGradient(0,0,0,46);gr.addColorStop(0,"#0b0920");gr.addColorStop(1,"#2a1748");g.fillStyle=gr;g.fillRect(0,0,320,46);
 for(i=0;i<40;i++)R(g,H(i,11)*320,H(i,12)*30,1,1,H(i,13)>.8?"#ffffff":"#8a7ab8");
 g.fillStyle="#f4ecd6";g.beginPath();g.arc(272,18,13,0,7);g.fill();R(g,266,14,3,3,"#d8ceb4");R(g,276,22,4,3,"#d8ceb4");R(g,272,10,2,2,"#d8ceb4");L.push([272,18,46,"#f4ecd6",.22]);
 for(i=0;i<22;i++){x=i*15;var bh=6+Math.floor(H(i,14)*12);R(g,x,44-bh,14,bh,"#140f2a");if(H(i,15)>.4)R(g,x+4,44-bh+3,1,1,"#ffd98a")}
 R(g,0,44,320,136,"#383150");for(y=44;y<180;y+=12)R(g,0,y,320,1,"#302a46");for(x=0;x<320;x+=24)R(g,x,44,1,136,"#302a46");
 [[12,104,48,30],[168,140,72,24],[232,62,36,14]].forEach(function(p){R(g,p[0],p[1],p[2],p[3],"#5a3048");R(g,p[0],p[1],p[2],1,"#6e3a58");for(var xx=p[0];xx<p[0]+p[2];xx+=12)R(g,xx,p[1],1,p[3],"#4e2a40")});
 R(g,0,44,320,5,"#4f4670");R(g,0,44,320,1,"#6a5e94");
 props();put(g,SP.tinaco,22,34);put(g,SP.cat,26,30);put(g,SP.ant,80,8);put(g,SP.ant,196,6);put(g,SP.tinaco,288,98);
 g.strokeStyle="#c8c0e0";g.beginPath();g.moveTo(120,40);g.quadraticCurveTo(170,52,226,42);g.stroke();for(i=0;i<4;i++){var sx=134+i*22,sy=44+Math.sin(i/3*Math.PI)*4;put(g,SP.shirt[i],sx,sy+Math.round(Math.sin(t*3+i)))}
 g.strokeStyle="#ff3d4d";g.setLineDash([2,2]);g.beginPath();g.ellipse(226,150,16,6,0,0,7);g.stroke();g.setLineDash([]);if(fr%4<2){R(g,225,100,2,8,"#fff7b0");R(g,223,108,2,8,"#fff7b0");R(g,225,116,2,8,"#fff7b0");L.push([226,140,24,"#fff7b0",.35])}
 var E=[["zumbi",200,74],["zumbi",214,80],["zumbi",228,74],["zumbi",242,80],["zumbi",256,74],["fantasmin",100,150],["antenita",250,128],["embestidor",60,92]];
 var ents=[[0,"kumo",150,120],[0,"pixa",120,150]].concat(E.map(function(e){return[2].concat(e)}));
 ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else foe(g,e[1],e[2],e[3]+Math.round(Math.sin(t*4+e[2]*.1)*(e[1]==="zumbi"?3:0)),fr+e[2],"",1)});
 tag(g,"MAYA",120,155,"#ff4fd8");L.push([30,176,80,"#ff9a4d",.18]);L.push([290,176,80,"#ff4fd8",.14])}});
/* 4 · METRO GLITCH */
STG.push({id:"metro",n:"Metro Glitch",draw:function(g,t,L){var i,x,y,fr=Math.floor(t*8);
 R(g,0,0,320,42,"#2a3350");for(y=0;y<42;y+=6)R(g,0,y,320,1,"#34406a");for(x=0;x<320;x+=8)R(g,x,0,1,42,"#34406a");
 sign(g,"METRO",30,10,"#ff9a1f",L);sign(g,"LINEA 4",130,10,"#2cf5ff",L);sign(g,"SALIDA",236,10,"#3dff7a",L);
 R(g,0,42,320,78,"#3a2e4c");for(y=42;y<120;y+=13)for(x=0;x<320;x+=26){R(g,x,y,26,1,"#33283f");R(g,x,y,1,13,"#33283f")}
 R(g,0,112,320,6,"#ffd23c");for(x=1;x<320;x+=3)R(g,x,113,1,1,"#c9a020"),R(g,x+1,115,1,1,"#c9a020");R(g,0,118,320,4,"#120e1c");
 R(g,0,122,320,58,"#17131f");for(i=0;i<500;i++)R(g,H(i,16)*320,122+H(i,17)*58,1,1,H(i,18)>.5?"#221c2c":"#100c16");
 for(x=0;x<320;x+=9)R(g,x,128,4,46,"#3a2a2a");R(g,0,134,320,2,"#9aa6c4");R(g,0,134,320,1,"#e0e6f4");R(g,0,162,320,2,"#9aa6c4");R(g,0,162,320,1,"#e0e6f4");
 props();[56,176,296].forEach(function(px){put(g,SP.pillar,px-9,0)});
 if(fr%4<2){for(i=0;i<4;i++){x=270+i*10;g.fillStyle="#ff3d4d";g.beginPath();g.moveTo(x,140);g.lineTo(x+6,148);g.lineTo(x,156);g.lineTo(x+3,148);g.fill()}L.push([316,148,40,"#ff3d4d",.4])}
 L.push([318,148,30,"#fff2b0",.3]);
 for(i=0;i<6;i++){x=Math.floor(H(i+fr,19)*300);y=50+Math.floor(H(i,20)*60);R(g,x,y,6,2,i%2?"#ff3db8":"#3dff7a")}
 var E=[["tanque",210,92],["pulpo",240,108],["curita",190,70],["topo",110,100],["bitito",260,80],["veloz",80,76]];
 var ents=[[0,"turbo",150,104],[0,"glitchy",120,84]].concat(E.map(function(e){return[2].concat(e)}));
 ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else foe(g,e[1],e[2],e[3],fr+e[2],e[1]==="pulpo"?"tele":"",1)});
 tag(g,"LEO",120,89,"#3dff7a");for(i=0;i<5;i++){x=118-i*7;R(g,x,100,4,3,i%2?"#ffb02e":"#ff7a1f");L.push([x+2,101,9,"#ffb02e",.3])}
 R(g,186,62,2,6,"#3dff7a");R(g,184,64,6,2,"#3dff7a");L.push([210,92,20,"#3dff7a",.18])}});
/* 5 · LA NUBE */
STG.push({id:"nube",n:"La Nube",draw:function(g,t,L){var i,x,y,fr=Math.floor(t*8);
 var gr=g.createLinearGradient(0,0,0,180);gr.addColorStop(0,"#140a30");gr.addColorStop(.6,"#3a1660");gr.addColorStop(1,"#5a1a6a");g.fillStyle=gr;g.fillRect(0,0,320,180);
 for(i=0;i<50;i++)R(g,H(i,21)*320,H(i,22)*90,1,1,H(i,23)>.8?"#ffffff":"#9a7ad8");
 for(i=0;i<12;i++){x=Math.floor(H(i,24)*320);y=(Math.floor(t*40)+i*23)%180;R(g,x,y,1,4,"#2cf5ff");R(g,x,y+4,1,2,"#1a7a9a")}
 var b=EN.frame("virus",fr%3);g.globalAlpha=.55;put(g,b,226,4);g.globalAlpha=1;L.push([258,36,50,"#b13dff",.3]);
 props();[[-8,96],[54,118],[120,92],[176,130],[236,104],[276,140],[10,150],[90,156],[200,160]].forEach(function(p){put(g,SP.cloud,p[0],p[1])});
 for(i=0;i<8;i++){x=20+i*38;R(g,x,124,14,1,"#2cf5ff");R(g,x+14,124,1,6,"#2cf5ff");R(g,x+14,130,10,1,"#2cf5ff")}
 put(g,SP.server,24,54+Math.round(Math.sin(t*2)*2));put(g,SP.server,286,60+Math.round(Math.sin(t*2+1)*2));
 [[96,40],[176,58]].forEach(function(p,k){R(g,p[0],p[1],40,22,"#e8e4ff");R(g,p[0],p[1],40,5,"#3a7bff");txt(g,"ERROR",p[0]+2,p[1]+8,"#ff3d4d");R(g,p[0]+34,p[1]+1,4,3,"#ff3d4d");R(g,p[0]+12,p[1]+15,16,4,"#c9c2e8");txt(g,"OK",p[0]+16,p[1]+15,"#1b1230");L.push([p[0]+20,p[1]+11,30,"#8ff0ff",.12])});
 var E=[["fantasmin",210,132],["iman",100,138],["bitito",240,150],["gelatin",70,160],["veloz",180,170]];
 var ents=[[0,"zafira",150,140],[0,"brinco",126,160]].concat(E.map(function(e){return[2].concat(e)}));
 ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else foe(g,e[1],e[2],e[3],fr+e[2],"",1)});
 tag(g,"ARI",126,165,"#ffd23c");for(i=0;i<3;i++){x=170+i*8+((t*50)%30),y=128-i*3;R(g,x,y,3,3,"#ffd23c");R(g,x,y,1,1,"#ffffff");L.push([x+1,y+1,8,"#ffd23c",.35])}}});

/* ========== JEFE SECRETO: BADBUNCIO (3 fases, 3 arenas) ========== */
var BC={};function bF(an,f,bot){var k=an+f+(bot?"b":"");return BC[k]||(BC[k]=CH.bossF("badbuncio",an,f,null,bot))}
function boss(g,an,f,x,y,bot){var c=bF(an,f,bot);shadow(g,x,y,18);put(g,c,x-c.width/2,y-c.height+4)}
function potra(g,n,x,y,an,f,gold){var c=CH.frame("potra"+n,an,f);if(gold){var q=document.createElement("canvas");q.width=c.width;q.height=c.height;var h=q.getContext("2d");h.drawImage(c,0,0);h.globalAlpha=.38;h.drawImage(PX.flash(c,"#ffd23c"),0,0);c=q}shadow(g,x,y,7);put(g,c,x-20,y-37,1)}
function mural(g,x,y){R(g,x,y,52,32,"#14101e");R(g,x,y,52,1,"#2a4ad6");R(g,x,y+31,52,1,"#2a4ad6");R(g,x,y,1,32,"#2a4ad6");R(g,x+51,y,1,32,"#2a4ad6");
 var cx=x+16,cy=y+16,rays=[["#ffd23c",-2.3],["#ff4fd8",-.4],["#3dff7a",.5],["#ffd23c",1.3],["#9b5cff",3],["#2cf5ff",-1.3]];rays.forEach(function(r){for(var d=7;d<20;d++){var px=cx+Math.cos(r[1])*d,py=cy+Math.sin(r[1])*d*.8;if(px>x+1&&px<x+50&&py>y+1&&py<y+30){R(g,px,py,2,2,r[0])}}});
 g.fillStyle="#d8dce8";g.beginPath();g.ellipse(cx,cy-1,6,7,0,0,7);g.fill();R(g,cx-1,cy+5,3,2,"#d8dce8");g.fillStyle="#14101e";g.beginPath();g.ellipse(cx-3,cy,2.2,1.3,.5,0,7);g.fill();g.beginPath();g.ellipse(cx+3,cy,2.2,1.3,-.5,0,7);g.fill();R(g,cx-4,cy-1,1,1,"#2cf5ff");R(g,cx+3,cy-1,1,1,"#2cf5ff");
 txt(g,"BB",x+38,y+24,"#5a5070")}
function dashLine(g,x1,y1,x2,y2,c){var n=Math.hypot(x2-x1,y2-y1)/3;for(var i=0;i<n;i+=2)R(g,x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,2,1,c)}
function ring(g,x,y,r,c){g.strokeStyle=c;g.setLineDash([2,2]);g.beginPath();g.ellipse(x,y,r,r*.4,0,0,7);g.stroke();g.setLineDash([])}
var BOSS=[
{id:"mural",n:"Fase 1 · Paz y amor",draw:function(g,t,L){var fr=Math.floor(t*8),i;bgBarrio(g,t,L);mural(g,264,12);L.push([280,28,40,"#ff4fd8",.22]);L.push([280,28,60,"#2cf5ff",.1]);
 var ph=Math.floor(t*1.2)%3;ring(g,80,150,10,"#ff3d4d");ring(g,250,160,10,"#ff3d4d");ring(g,60,96,10,"#ff3d4d");
 if(ph!==2){for(i=0;i<2;i++){var a=i?-.42:.42;dashLine(g,188,108,188-Math.cos(a)*120,108+Math.sin(a)*120*.7,"#ffd23c")}L.push([188,104,26,"#ffd23c",.35])}
 g.strokeStyle="rgba(255,255,255,.7)";g.setLineDash([2,3]);g.beginPath();g.moveTo(200,96);g.quadraticCurveTo(280,40,240,130);g.stroke();g.setLineDash([]);
 var ents=[[0,"nova",96,128],[0,"kumo",126,156],[3,1,250,120],[3,2,270,146],[3,3,230,160],[2,0,200,112]];ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else if(e[0]===3)potra(g,e[1],e[2],e[3],"run",fr+e[1]);else boss(g,["idle","atk","moch"][ph],fr%4+(ph===0?fr%8-fr%4:0),e[2],e[3],0)});
 tag(g,"SAUL",126,161,"#ffd23c")}},
{id:"pista",n:"Fase 2 · La gran carrera",draw:function(g,t,L){var fr=Math.floor(t*8),i,x,y;
 var gr=g.createLinearGradient(0,0,0,48);gr.addColorStop(0,"#0b0920");gr.addColorStop(1,"#241446");g.fillStyle=gr;g.fillRect(0,0,320,48);
 for(i=0;i<5;i++){x=20+i*70;R(g,x,4,2,30,"#3a3460");R(g,x-5,2,12,4,"#f4f0ff");L.push([x+1,4,50,"#f4f0ff",.22])}
 R(g,0,26,320,20,"#1c1636");for(x=0;x<320;x+=4)R(g,x,28+(x%8?0:1),3,3,["#ff4fd8","#2cf5ff","#ffd23c","#3dff7a","#9b5cff"][(x/4)%5]);R(g,0,44,320,1,"#3a2f60");
 R(g,0,48,320,4,"#f4f0ff");for(x=0;x<320;x+=10)R(g,x,48,2,10,"#d8d4ea");
 R(g,0,58,320,122,"#5a3a40");for(i=0;i<600;i++)R(g,H(i,31)*320,58+H(i,32)*122,1,1,H(i,33)>.5?"#64424a":"#4e3238");
 for(y=82;y<180;y+=24)for(x=0;x<320;x+=12)R(g,x,y,7,1,"#e8e4f4");
 for(y=58;y<180;y+=4)for(x=0;x<8;x+=4)R(g,262+x+((y/4)%2)*4,y,4,4,"#f4f0ff"),R(g,266+x-((y/4)%2)*4,y,4,4,"#1b1230");
 var lane=Math.floor(t/1.4)%4,ly=58+lane*24+(lane>0?1:0);if(fr%4<2){g.fillStyle="rgba(255,61,77,.28)";g.fillRect(0,ly,320,23)}for(i=0;i<5;i++){var ax=10+i*24;R(g,ax,ly+10,4,1,"#ff3d4d");R(g,ax+4,ly+9,1,3,"#ff3d4d")}
 var run=(t*120)%420-60;for(i=0;i<3;i++)potra(g,i+1,run-i*26,ly+22,"run",fr+i);
 var ents=[[0,"brinco",150,128],[0,"pixa",196,150],[0,"lupe",110,166],[2,0,44,172]];ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else boss(g,"spc",fr,e[2],e[3],0)});
 R(g,236,64,22,8,"rgba(10,6,26,.85)");txt(g,"VUELTA 2",225,66,"#ffd23c");tag(g,"MAYA",196,155,"#ff4fd8");tag(g,"DANI",110,171,"#2cf5ff")}},
{id:"cima",n:"Fase 3 · La cima",draw:function(g,t,L){var fr=Math.floor(t*8),i,x,y;
 var gr=g.createLinearGradient(0,0,0,70);gr.addColorStop(0,"#3a1a6a");gr.addColorStop(.55,"#ff4f8b");gr.addColorStop(1,"#ffb05a");g.fillStyle=gr;g.fillRect(0,0,320,70);
 g.fillStyle="#ffe3a0";g.beginPath();g.arc(248,58,14,0,7);g.fill();L.push([248,58,70,"#ffb05a",.35]);
 g.fillStyle="#5a2a6a";g.beginPath();g.moveTo(0,62);for(x=0;x<=320;x+=20)g.lineTo(x,48+Math.sin(x*.05)*8+H(x,40)*6);g.lineTo(320,80);g.lineTo(0,80);g.fill();
 g.fillStyle="#3a1c4a";g.beginPath();g.moveTo(0,72);for(x=0;x<=320;x+=16)g.lineTo(x,64+Math.sin(x*.08+1)*5);g.lineTo(320,84);g.lineTo(0,84);g.fill();
 R(g,0,76,320,104,"#6a4636");for(i=0;i<700;i++){x=H(i,41)*320;y=76+H(i,42)*104;R(g,x,y,H(i,43)>.8?2:1,1,H(i,44)>.5?"#7a5442":"#5a3a2e")}
 for(i=0;i<26;i++){x=H(i,45)*320;y=80+H(i,46)*96;R(g,x,y,1,3,"#c8a860");R(g,x+1,y-1,1,4,"#b89850");R(g,x+2,y+1,1,2,"#c8a860")}
 function tree(tx,ty,k){g.strokeStyle="#2a1a20";g.lineWidth=2;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+3*k,ty-18);g.lineTo(tx-6*k,ty-30);g.moveTo(tx+3*k,ty-18);g.lineTo(tx+14*k,ty-28);g.lineTo(tx+20*k,ty-26);g.moveTo(tx-6*k,ty-30);g.lineTo(tx-12*k,ty-34);g.stroke();g.lineWidth=1;for(var j=0;j<18;j++)R(g,tx+(H(j,tx)-.5)*36*k,ty-26-H(j,ty)*14,2,2,H(j,7)>.5?"#a8b85a":"#7a9a4a")}
 tree(18,100,1);tree(300,96,-1);tree(60,178,1);
 [[100,96,9],[232,120,8],[40,140,7],[280,162,10]].forEach(function(r){g.fillStyle="#7a7a8a";g.beginPath();g.ellipse(r[0],r[1],r[2],r[2]*.7,0,0,7);g.fill();R(g,r[0]-r[2]*.5,r[1]-r[2]*.5,r[2]*.6,2,"#a8a8b8");R(g,r[0]-r[2],r[1]+r[2]*.4,r[2]*2,2,"#4a4a5a")});
 for(i=0;i<3;i++){x=70+i*90;dashLine(g,x,78,x,178,"#ff9a4d")}var rk=(t*90)%110;g.fillStyle="#8a8a9a";g.beginPath();g.arc(160,78+rk,5,0,7);g.fill();
 var ang=t*.6;g.save();g.translate(170,104);g.rotate(ang);g.fillStyle=fr%4<2?"rgba(255,210,60,.22)":"rgba(255,210,60,.12)";g.fillRect(0,-7,240,14);g.fillStyle="rgba(255,240,160,.5)";g.fillRect(0,-1,240,2);g.restore();L.push([170,100,30,"#ff3d4d",.35]);
 var ents=[[0,"zafira",110,150],[0,"turbo",206,160],[0,"xolo",150,170],[0,"volt",250,140],[3,1,60,120],[3,2,290,128],[3,3,128,92],[2,0,170,116]];ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else if(e[0]===3)potra(g,e[1],e[2],e[3],"atk",fr+e[1],1);else boss(g,fr%16<8?"pose":"idle",fr%8,e[2],e[3],1)});
 tag(g,"SAUL",206,165,"#ffd23c");tag(g,"ARI",250,145,"#3dff7a")}}];
function renderBoss(cv,idx,t){var g=lo.getContext("2d"),L=[];g.imageSmoothingEnabled=false;BOSS[idx].draw(g,t,L);var k=cv.width/320,G=cv.getContext("2d");G.imageSmoothingEnabled=false;G.drawImage(lo,0,0,cv.width,cv.height);
 G.globalCompositeOperation="lighter";L.forEach(function(l){var r=G.createRadialGradient(l[0]*k,l[1]*k,0,l[0]*k,l[1]*k,l[2]*k);r.addColorStop(0,hexA(l[3],l[4]));r.addColorStop(1,hexA(l[3],0));G.fillStyle=r;G.fillRect((l[0]-l[2])*k,(l[1]-l[2])*k,l[2]*2*k,l[2]*2*k)});G.globalCompositeOperation="source-over";
 var v=G.createRadialGradient(cv.width/2,cv.height/2,cv.height*.35,cv.width/2,cv.height/2,cv.width*.62);v.addColorStop(0,"rgba(8,4,24,0)");v.addColorStop(1,"rgba(8,4,24,.5)");G.fillStyle=v;G.fillRect(0,0,cv.width,cv.height);
 bossBar(G,cv,k,"BADBUNCIO · EL BOT SECRETO",[.86,.55,.18][idx],idx,["#ff3db8","#ffd23c"])}
function bossBar(G,cv,k,name,hp,idx,cc){var bw=cv.width*.62,bx=(cv.width-bw)/2,by=15*k;G.fillStyle="rgba(10,6,26,.85)";G.fillRect(bx-4*k,by-12*k,bw+8*k,22*k);G.fillStyle="#3a1030";G.fillRect(bx,by,bw,6*k);var gg=G.createLinearGradient(bx,0,bx+bw,0);gg.addColorStop(0,cc[0]);gg.addColorStop(1,cc[1]);G.fillStyle=gg;G.fillRect(bx,by,bw*hp,6*k);
 G.fillStyle="#0d0a1c";G.fillRect(bx+bw/3-k*.5,by,k,6*k);G.fillRect(bx+bw*2/3-k*.5,by,k,6*k);G.fillStyle="#fff";G.font="bold "+Math.round(6.5*k)+"px system-ui,sans-serif";G.textBaseline="alphabetic";G.textAlign="left";G.fillText(name,bx,by-3*k);G.textAlign="right";G.fillStyle=cc[1];G.fillText("FASE "+(idx+1)+"/3",bx+bw,by-3*k);G.textAlign="left"}
function lightPass(G,cv,k,L){G.globalCompositeOperation="lighter";L.forEach(function(l){var r=G.createRadialGradient(l[0]*k,l[1]*k,0,l[0]*k,l[1]*k,l[2]*k);r.addColorStop(0,hexA(l[3],l[4]));r.addColorStop(1,hexA(l[3],0));G.fillStyle=r;G.fillRect((l[0]-l[2])*k,(l[1]-l[2])*k,l[2]*2*k,l[2]*2*k)});G.globalCompositeOperation="source-over";
 var v=G.createRadialGradient(cv.width/2,cv.height/2,cv.height*.35,cv.width/2,cv.height/2,cv.width*.62);v.addColorStop(0,"rgba(8,4,24,0)");v.addColorStop(1,"rgba(8,4,24,.5)");G.fillStyle=v;G.fillRect(0,0,cv.width,cv.height)}
/* ========== JEFA SECRETA: MIAWHIKINI (3 fases) ========== */
var MC={};function mF(an,f){var k=an+f;return MC[k]||(MC[k]=CH.bossF("mia",an,f))}
function mia(g,an,f,x,y){var c=mF(an,f);shadow(g,x,y,16);put(g,c,x-c.width/2,y-c.height+4)}
function sunflower(g,x,y,h){R(g,x,y-h,1,h,"#2fa05a");R(g,x+1,y-h/2,2,1,"#3dbf6a");for(var i=0;i<8;i++){var a=i/8*Math.PI*2;R(g,x+Math.round(Math.cos(a)*3),y-h+Math.round(Math.sin(a)*3),2,2,"#ffc21f")}R(g,x-1,y-h-1,3,3,"#7a4a2a")}
function moon(g,x,y,r,bg){g.fillStyle="#fff3c8";g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=bg;g.beginPath();g.arc(x+r*.45,y-r*.25,r*.85,0,7);g.fill()}
function noteP(g,x,y,c){R(g,x,y,1,4,c);R(g,x-2,y+3,3,2,c);R(g,x+1,y,2,1,c)}
var MIA=[
{id:"stream",n:"Fase 1 · ¡En directo!",draw:function(g,t,L){var fr=Math.floor(t*8),i,x,y;
 R(g,0,0,320,66,"#34224a");for(y=4;y<64;y+=10)for(x=(y/10%2)*10;x<320;x+=20)R(g,x,y,1,1,"#523670");R(g,0,4,320,2,"#ff6fa8");L.push([160,5,160,"#ff6fa8",.12]);
 R(g,12,14,60,38,"#e8dcf0");R(g,14,16,56,34,"#121a48");for(i=0;i<14;i++)R(g,16+H(i,60)*52,18+H(i,61)*30,1,1,"#ffffff");moon(g,52,28,8,"#121a48");R(g,41,16,2,34,"#e8dcf0");L.push([42,33,40,"#c8d4ff",.12]);
 R(g,92,30,64,3,"#7a5040");[["#ff9ac0",98],["#ffd23c",112],["#8ff0ff",126],["#c8a0ff",140]].forEach(function(q){R(g,q[1],24,8,6,q[0]);R(g,q[1]+1,22,2,2,q[0]);R(g,q[1]+5,22,2,2,q[0]);R(g,q[1]+2,26,1,1,"#2a1d3a");R(g,q[1]+5,26,1,1,"#2a1d3a")});
 R(g,196,48,108,6,"#6a4232");R(g,196,54,108,2,"#4a2c22");R(g,206,26,38,20,"#0d0a1c");R(g,208,28,34,16,"#2cf5ff");R(g,250,28,40,18,"#0d0a1c");R(g,252,30,36,14,"#ff6fa8");txt(g,"EN VIVO",256,34,"#ffffff");L.push([228,36,36,"#2cf5ff",.25]);L.push([270,38,36,"#ff6fa8",.25]);
 for(i=0;i<4;i++)R(g,212+i*8,32+(i%2)*4,5,2,"#0a4a66");sunflower(g,186,48,14);sunflower(g,191,48,18);R(g,184,44,10,6,"#ff9ac0");
 R(g,0,66,320,114,"#4a2e3e");for(y=66;y<180;y+=9)R(g,0,y,320,1,"#3e2634");for(i=0;i<30;i++)R(g,H(i,62)*320,66+Math.floor(H(i,63)*12)*9,1,9,"#3e2634");
 g.fillStyle="#7a3a5a";g.beginPath();g.ellipse(150,128,70,22,0,0,7);g.fill();g.strokeStyle="#ff9ac0";g.beginPath();g.ellipse(150,128,62,18,0,0,7);g.stroke();
 ring(g,96,150,13,"#2cf5ff");ring(g,204,150,13,"#ff6fa8");txt(g,"A",95,148,"#2cf5ff");txt(g,"B",203,148,"#ff6fa8");R(g,108,58,104,11,"rgba(10,6,26,.85)");txt(g,"ENCUESTA: A O B?",112,61,"#ffd23c");
 for(i=0;i<5;i++){x=(186+i*22+t*40)%330-10;noteP(g,x,96+Math.sin(t*4+i)*8,["#ff6fa8","#ffd23c","#2cf5ff"][i%3])}
 var ents=[[0,"nova",120,160],[0,"pomeo",206,168],[4,"mmod",80,118,"tele"],[4,"mmod",232,122,""],[4,"msub",150,96,""],[4,"mlurk",60,160,""],[2,0,160,124]];ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else if(e[0]===4)foe(g,e[1],e[2],e[3],fr+e[2],e[4],1);else mia(g,"canta",fr,e[2],e[3])});
 R(g,252,70,66,106,"rgba(10,6,26,.75)");var msgs=[["LUNA","HOLI!","#2cf5ff"],["KIKO","MIAU","#ffd23c"],["SAUL","UWU","#3dff7a"],["ARI","GG","#ff6fa8"],["MAYA","MISHI!","#c8a0ff"],["DANI","SUB X5","#ffd23c"],["LEO","JAJA","#2cf5ff"],["NOVA","TE AMO MIA","#ff6fa8"]];var off=Math.floor(t*1.5);for(i=0;i<8;i++){var m=msgs[(i+off)%8];txt(g,m[0],255,74+i*12,m[2]);txt(g,m[1],255,80+i*12,"#e8e4f4")}
 R(g,4,168,30,9,"#ff3d4d");txt(g,"EN VIVO",6,170,"#ffffff");R(g,36,168,30,9,"rgba(10,6,26,.8)");txt(g,"1.1 MIL",38,170,"#e8e4f4")}},
{id:"cocina",n:"Fase 2 · Cocina con Mia",draw:function(g,t,L){var fr=Math.floor(t*8),i,x,y;
 R(g,0,0,320,62,"#3e2440");for(y=0;y<62;y+=8)R(g,0,y,320,1,"#4e3054");for(x=0;x<320;x+=8)R(g,x,0,1,62,"#4e3054");
 R(g,0,0,320,14,"#6a4232");for(x=6;x<320;x+=40)R(g,x,2,34,10,"#7a5040");
 R(g,10,16,36,46,"#e8e4f4");R(g,10,38,36,1,"#b8b0d0");R(g,40,22,2,8,"#b8b0d0");R(g,40,42,2,8,"#b8b0d0");
 R(g,56,40,264,22,"#d8d0e8");R(g,56,40,264,2,"#f4f0ff");R(g,120,34,48,6,"#3a3a52");for(i=0;i<2;i++){R(g,124+i*24,28,16,7,"#8a8fb0");R(g,123+i*24,28,18,1,"#b8c0d8");var st=Math.floor(t*6+i*2)%4;R(g,129+i*24,22-st,2,2,"#dfe8ff");R(g,133+i*24,19-st,2,2,"#dfe8ff")}L.push([144,34,30,"#ff9a4d",.25]);
 for(i=0;i<5;i++){x=200+i*12;R(g,x,16,1,10,"#8a8fb0");R(g,x-2,26,5,3,"#b8c0d8")}
 for(i=0;i<4;i++){x=70+i*10;R(g,x,30,8,10,"#c84a5a");R(g,x,32,8,2,"#ffd23c");R(g,x+1,30,6,1,"#e86a7a")}txt(g,"CROQUETAS",62,54,"#7a3a4a");
 sunflower(g,286,40,12);R(g,282,36,8,4,"#2cf5ff");
 for(y=62;y<180;y+=12)for(x=0;x<320;x+=12)R(g,x,y,12,12,((x+y)/12)%2?"#4a3050":"#3a2440");
 for(i=0;i<5;i++)R(g,0,118+i*7,320,1,"#ff6fa8");L.push([160,132,120,"#ff6fa8",.08]);for(i=0;i<6;i++){x=(t*70+i*58)%340-10;y=118+((i*3)%5)*7-3;R(g,x,y,3,3,"#ffd23c");R(g,x+2,y-5,1,5,"#ffd23c")}
 for(i=0;i<16;i++){x=30+H(i,64)*260;y=70+H(i,65)*40;R(g,x,y,2,2,"#a8683a");R(g,x,y,1,1,"#c88a5a")}
 var a=(t*2)%1;for(i=0;i<3;i++){x=170+a*60+i*6;y=86-Math.sin(a*Math.PI)*30+i*3;R(g,x,y,3,2,["#ffd23c","#3dff7a","#ff9a4d"][i])}
 var ents=[[0,"lupe",110,150],[0,"bombo",220,164],[4,"mmod",70,112,""],[4,"msub",250,104,""],[4,"mmod",270,150,"tele"],[2,0,160,104]];ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else if(e[0]===4)foe(g,e[1],e[2],e[3],fr+e[2],e[4],1);else mia(g,"sarten",fr,e[2],e[3])});
 tag(g,"KIKO",220,169,"#ffd23c")}},
{id:"siesta",n:"Fase 3 · Siesta en la nube",draw:function(g,t,L){var fr=Math.floor(t*8),i,x,y;
 var gr=g.createLinearGradient(0,0,0,180);gr.addColorStop(0,"#070b26");gr.addColorStop(.6,"#16245e");gr.addColorStop(1,"#2a3a86");g.fillStyle=gr;g.fillRect(0,0,320,180);
 for(i=0;i<70;i++){x=H(i,66)*320;y=H(i,67)*150;R(g,x,y,1,1,(fr+i)%9?"#c8d4ff":"#ffffff");if(i%9===0){R(g,x-1,y,3,1,"#8a9aff");R(g,x,y-1,1,3,"#8a9aff")}}
 moon(g,262,40,22,"#0e1640");L.push([256,40,70,"#fff3c8",.22]);
 props();[[-10,120],[40,146],[110,128],[176,150],[236,124],[280,156],[10,166],[150,168]].forEach(function(p){put(g,SP.cloud,p[0],p[1])});
 g.fillStyle="#eef2ff";g.beginPath();g.ellipse(160,118,34,9,0,0,7);g.fill();g.beginPath();g.ellipse(146,112,14,8,0,0,7);g.fill();g.beginPath();g.ellipse(172,111,16,9,0,0,7);g.fill();
 for(i=0;i<3;i++){x=60+i*100+((i*37)%20);y=136+(i%2)*14;ring(g,x,y,10,"#ff3d4d");var fy=(t*80+i*40)%140;R(g,x,y-70+fy*.5,2,6,"#fff3c8");R(g,x-1,y-64+fy*.5,4,2,"#ffd23c")}
 [[96,102],[228,108]].forEach(function(b,k){var bob=Math.round(Math.sin(t*3+k)*2);R(g,b[0]-6,b[1]-6+bob,12,12,"#c8a0ff");R(g,b[0]-6,b[1]-6+bob,12,2,"#e8d8ff");txt(g,"?",b[0]-1,b[1]-3+bob,"#ffffff");L.push([b[0],b[1],16,"#c8a0ff",.3])});
 var ents=[[0,"kumo",118,166],[0,"papitas",206,160],[0,"glitchy",250,170],[4,"mlurk",70,150,"tele"],[4,"msub",290,130,""],[2,0,160,114]];ents.sort(function(a,b){return a[3]-b[3]}).forEach(function(e){if(e[0]===0)hero(g,e[1],e[2],e[3],"run",fr);else if(e[0]===4)foe(g,e[1],e[2],e[3],fr+e[2],e[4],1);else mia(g,"siesta",fr,e[2],e[3])});
 tag(g,"LUNA",250,175,"#2cf5ff")}}];
function renderMia(cv,idx,t){var g=lo.getContext("2d"),L=[];g.imageSmoothingEnabled=false;MIA[idx].draw(g,t,L);var k=cv.width/320,G=cv.getContext("2d");G.imageSmoothingEnabled=false;G.drawImage(lo,0,0,cv.width,cv.height);lightPass(G,cv,k,L);bossBar(G,cv,k,"MIAWHIKINI · LA MISHI STREAMER",[.9,.58,.22][idx],idx,["#ff6fa8","#c8a0ff"])}
/* ========== CLUB DE POESÍA (homenaje secreto) ========== */
var WORDS=[["ESTRELLA","nova"],["CHANCLA","lupe"],["CHURU","pomeo"],["PAPAS","papitas"],["NIEBLA","kumo"],["BAJO","bombo"],["PINTURA","grafi"],["RAYO","volt"],["CORONA","zafira"],["NITRO","turbo"]];
function poem(cv,t,gl){var g=lo.getContext("2d"),i,x,y,fr=Math.floor(t*8);g.imageSmoothingEnabled=false;
 if(!gl){var gr=g.createLinearGradient(0,0,0,180);gr.addColorStop(0,"#ffe3ef");gr.addColorStop(1,"#ffd0e4");g.fillStyle=gr;g.fillRect(0,0,320,180);for(i=0;i<40;i++)R(g,(H(i,50)*320+t*6*(i%3+1))%320,H(i,51)*180,2,2,i%2?"#ffb8d6":"#fff4fa")}
 else{R(g,0,0,320,180,"#1a0a12");for(i=0;i<60;i++)R(g,H(i+fr,52)*320,H(i,53)*180,H(i,54)*30,1,i%3?"#3a0a1a":"#ff3d4d")}
 var px=36,py=16;R(g,px+3,py+3,190,150,gl?"#000":"#e8a8c4");R(g,px,py,190,150,gl?"#2a1016":"#fffaf2");for(y=py+22;y<py+148;y+=10)R(g,px+6,y,178,1,gl?"#4a1a24":"#f6cadb");R(g,px+16,py,1,150,gl?"#6a1020":"#ffb0c8");
 txt(g,gl?"ESCRIBE UN P0EMA":"ESCRIBE UN POEMA",px+30,py+8,gl?"#ff3d4d":"#c0407a");
 for(i=0;i<10;i++){var col=i%2,row=Math.floor(i/2),wx=px+30+col*76,wy=py+28+row*20,w=WORDS[i][0];
  if(gl){var bad=["ERROR","SOLO TU","NO","AYUDA","ERROR"][(i+fr)%5];w=H(i,fr)>.4?bad:w;wx+=Math.round((H(i,fr+1)-.5)*6)}
  var sel=!gl&&i===(Math.floor(t*1.5)%10);if(sel)R(g,wx-3,wy-2,w.length*4+5,9,"#ffd6e8");txt(g,w,wx,wy,gl?(i%2?"#ff3d4d":"#8a2a3a"):sel?"#e0407e":"#5a3a6a")}
 txt(g,gl?"0/10":(Math.floor(t*1.5)%10+1)+"/10",px+150,py+140,gl?"#ff3d4d":"#c0407a");
 var ids=["nova","lupe","pomeo"];ids.forEach(function(id,k){var hop=!gl&&WORDS[Math.floor(t*1.5)%10][1]===id?Math.abs(Math.sin(t*10))*6:0;var c=CH.frame(id,"idle",fr+k*2);var X=236+k*0,Y=30+k*46;if(gl){g.globalAlpha=.6;put(g,PX.flash(c,k===1?"#ff3d4d":"#3a0a1a"),X+Math.round((H(k,fr)-.5)*6),Y);g.globalAlpha=1}else put(g,c,X,Y-hop)});
 if(gl){R(g,96,66,128,44,"#d8d4ea");R(g,96,66,128,9,"#3a7bff");txt(g,"AVISO",100,68,"#ffffff");R(g,214,67,8,6,"#ff3d4d");txt(g,"NEONIA.CHR ELIMINADO",102,82,"#1b1230");R(g,140,96,40,10,"#c9c2e8");txt(g,"OK",154,99,"#1b1230");
  if(fr%6<3){g.drawImage(lo,0,40,320,20,4,40,320,20)}}
 var k=cv.width/320,G=cv.getContext("2d");G.imageSmoothingEnabled=false;G.drawImage(lo,0,0,cv.width,cv.height);
 if(gl){G.fillStyle="rgba(255,0,40,.06)";for(y=0;y<cv.height;y+=3*k)G.fillRect(0,y,cv.width,k)}}
/* ---------- render con pase de luz ---------- */
var lo=document.createElement("canvas");lo.width=320;lo.height=180;
function render(cv,idx,t,hud){var g=lo.getContext("2d"),L=[];g.imageSmoothingEnabled=false;STG[idx].draw(g,t,L);
 var k=cv.width/320,G=cv.getContext("2d");G.imageSmoothingEnabled=false;G.drawImage(lo,0,0,cv.width,cv.height);
 G.globalCompositeOperation="lighter";L.forEach(function(l){var r=G.createRadialGradient(l[0]*k,l[1]*k,0,l[0]*k,l[1]*k,l[2]*k);r.addColorStop(0,hexA(l[3],l[4]));r.addColorStop(1,hexA(l[3],0));G.fillStyle=r;G.fillRect((l[0]-l[2])*k,(l[1]-l[2])*k,l[2]*2*k,l[2]*2*k)});
 G.globalCompositeOperation="source-over";var v=G.createRadialGradient(cv.width/2,cv.height/2,cv.height*.35,cv.width/2,cv.height/2,cv.width*.62);v.addColorStop(0,"rgba(8,4,24,0)");v.addColorStop(1,"rgba(8,4,24,.55)");G.fillStyle=v;G.fillRect(0,0,cv.width,cv.height);
 if(hud)drawHud(G,cv.width,cv.height,idx,t)}
function hexA(h,a){var n=parseInt(h.slice(1),16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
function drawHud(G,w,h,idx,t){var k=w/320;G.fillStyle="rgba(10,6,26,.7)";G.fillRect(0,0,w,5*k);G.fillStyle="#2cf5ff";G.fillRect(0,0,w*(.35+.1*idx),5*k);G.fillStyle="#fff";G.font="bold "+Math.round(7*k)+"px system-ui,sans-serif";G.textBaseline="top";
 G.fillText("Nv "+(8+idx*4),4*k,8*k);var m=2+idx*2,s=Math.floor(t*7)%60;G.textAlign="center";G.fillText((m<10?"0":"")+m+":"+(s<10?"0":"")+s,w/2,8*k);G.textAlign="right";G.fillText((120+idx*230)+" bajas",w-4*k,8*k);G.textAlign="left";
 for(var i=0;i<4;i++){G.fillStyle="rgba(10,6,26,.75)";G.fillRect((4+i*13)*k,17*k,11*k,11*k);G.strokeStyle=["#ffd23c","#2cf5ff","#ff4fd8","#3dff7a"][i];G.lineWidth=k*.8;G.strokeRect((4+i*13)*k,17*k,11*k,11*k)}}
return{STG:STG,BOSS:BOSS,MIA:MIA,render:render,renderBoss:renderBoss,renderMia:renderMia,poem:poem,txt:txt,SP:SP,props:props,H:H,sign:sign,moon:moon,sunflower:sunflower}})();
