/* NEONIA · núcleo: lienzo pixel-perfect, guardado, datos, entrada y cachés */
var N=window.N={};
(function(N){"use strict";
var cv=document.getElementById("cv"),G=cv.getContext("2d"),lo=document.createElement("canvas"),g=lo.getContext("2d");
N.cv=cv;N.G=G;N.lo=lo;N.g=g;
N.resize=function(){N.IW=innerWidth;var d=Math.min(window.devicePixelRatio||1,3),W=Math.round(innerWidth*d),H=Math.round(innerHeight*d),cv0=N.GFX?N.GFX.cam:N.S&&N.S.opts?N.S.opts.cam2:2;/* cámara: 0 cerca · 1 normal · 2 lejos */if(cv0==null)cv0=2;var m=Math.min(W,H),k=Math.max(1,cv0===0?Math.floor(m/200):cv0===1?Math.round(m/290):Math.floor(m/345));while(k<12&&(W/k)*(H/k)>[150000,215000,400000][cv0])k++;
 /* 28 dic: en teléfono la vista es más amplia (472 de ancho; 610 contra jefes, para que quepa el ruedo). El lienzo va al doble y la
   pantalla lo ajusta, así pesa menos que antes. En computadora y tableta la cámara solo se mueve en pasos enteros */
 var tel=cv0===2&&Math.min(innerWidth,innerHeight)<=520&&d>=1.5;if(tel){var fz=d*(N.lejos?.645:.833);k=2;N.k=2;N.d=d;N.LW=Math.ceil(W/fz);N.LH=Math.ceil(H/fz);cv.width=N.LW*2;cv.height=N.LH*2;cv.style.imageRendering="auto"}
 else{if(N.lejos&&k>=3&&(W/(k-1))*(H/(k-1))<=1000000)k--;N.k=k;N.d=d;N.LW=Math.ceil(W/k);N.LH=Math.ceil(H/k);cv.width=W;cv.height=H;cv.style.imageRendering=""}lo.width=N.LW;lo.height=N.LH;g.imageSmoothingEnabled=false;G.imageSmoothingEnabled=false};
/* tamaño de la letra chica dentro del juego según qué tan lejos esté la cámara */
N.TXK=function(){var q=(N.IW||innerWidth)/(N.LW||1);return q<.75?3:q<1.9?2:1};
N.present=function(){G.imageSmoothingEnabled=false;if(N.acerca>1){var zw=N.LW/N.acerca,zh=N.LH/N.acerca;G.drawImage(lo,(N.LW-zw)/2,(N.LH-zh)/2,zw,zh,0,0,N.LW*N.k,N.LH*N.k)}else G.drawImage(lo,0,0,N.LW*N.k,N.LH*N.k);if(N.S&&N.S.opts.retro){G.fillStyle="rgba(0,0,0,.22)";for(var y=0;y<cv.height;y+=N.k*2)G.fillRect(0,y,cv.width,Math.max(1,N.k/2));G.fillStyle="rgba(80,255,140,.05)";G.fillRect(0,0,cv.width,cv.height)}};
window.addEventListener("resize",N.resize);N.resize();
/* deja los dos lienzos como nuevos cuando un dibujo se quedó a medias */
N.lienzo=function(){[g,G].forEach(function(c){for(var i=0;i<60;i++)c.restore();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation="source-over";c.imageSmoothingEnabled=false;try{c.filter="none"}catch(e){}c.shadowBlur=0;c.setLineDash([]);c.lineWidth=1})};
/* ---------- guardado ---------- */
var SK="neonia2-save";
function defS(){return{v:2,chips:0,earned:0,owned:{nova:1},sel:"nova",up:{},ach:{},st:{kills:0,runs:0,time:0,wins:0,pinatas:0,bosses:0,deaths:0,dmg:0,maxK:0,maxLv:0,hr:{},wr:[0,0,0,0]},beat:{},best:{},opts:{master:.8,music:.6,sfx:.8,shake:2,flash:1,dmg:1,speed:1,pat:0,vib:1,hud:0,txt:1,hc:0,glow:1,rm:(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)?1:0},cx:{b:{},w:{}},skin:{},skins:{},dlog:{},inf:{},hw:{},lastStage:0,lastRisk:4,seen:{}}}
N.load=function(){var s;try{s=JSON.parse(localStorage.getItem(SK))}catch(e){}var d=defS();if(!s)return d;for(var k in d)if(s[k]===undefined)s[k]=d[k];for(k in d.opts)if(s.opts[k]===undefined)s.opts[k]=d.opts[k];for(k in d.st)if(s.st[k]===undefined)s.st[k]=d.st[k];s.lastRisk=4;if(s.v<2){s.v=2;if(s.lastRisk>1)s.lastRisk=1}return s};
N.SK=SK;N.save=function(){if(N.sandbox){try{sessionStorage.setItem(SK+"-prueba",JSON.stringify(N.S))}catch(e){}return}N.S.ts=Date.now();try{localStorage.setItem(SK,JSON.stringify(N.S))}catch(e){}if(N.CLOUD&&N.CLOUD.queue)N.CLOUD.queue()};
/* número que se le muestra a la gente: los retos de amigos no cuentan */
N.NUM=function(i){var n=0;for(var k=0;k<=i;k++)if(N.STAGES[k]&&!N.STAGES[k].secret)n++;return n};
/* nombre de jefe en letra normal: «EL REY BACHE» → «El Rey Bache» */
N.NOM=function(b){return/[a-zá-ú]{3}/.test(b=String(b||""))?b:b.toLowerCase().replace(/(^|[\s·.])([a-zá-úñ])/g,function(m,a,c){return a+c.toUpperCase()}).replace(/ (De|Del|La|Las|Los|El|Y) /g,function(m){return m.toLowerCase()}).replace(/\.exe/i,".EXE").replace(/^Neonia/,"NEONIA")};
N.norm=function(s){var d=defS();for(var k in d)if(s[k]===undefined)s[k]=d[k];for(k in d.opts)if(s.opts[k]===undefined)s.opts[k]=d.opts[k];for(k in d.st)if(s.st[k]===undefined)s.st[k]=d.st[k];return s};
N.reset=function(){N.S=defS();N.save()};
N.S=N.load();
/* ---------- datos: héroes ---------- */
N.HEROES=[
 {id:"nova",price:0,w:"estrella",sp:"dash",cd:14,r:"Corredora estrella",esp:"Estela estelar: se lanza intocable dejando estrellas que queman.",pas:"Estrella fugaz: tras 4 s corriendo, su siguiente estrella sale gigante y pega doble."},
 {id:"volt",price:400,w:"llave",sp:"torreta",cd:18,r:"Mecánico eléctrico",esp:"Torreta Tesla: pone una torreta que encadena rayos 8 s.",pas:"Sobrecarga: cada 12 golpes suelta un rayo que salta entre 3 bugs."},
 {id:"kumo",price:600,w:"niebla",sp:"niebla",cd:16,r:"Guardián de la niebla",esp:"Forma de niebla: 3 s intocable; los bugs cerca quedan congelados de miedo.",pas:"Escudo de nube que bloquea un golpe y se recarga cada 20 s."},
 {id:"pixa",price:800,w:"cursor",sp:"hackeo",cd:22,r:"Hacker de visor",esp:"Hackeo: convierte a 6 bugs en sus aliados por 7 s.",pas:"Recoge 60 % más lejos y gana 10 % más de experiencia."},
 {id:"brinco",price:1000,w:"yoyo",sp:"pisoton",cd:12,r:"Acróbata callejero",esp:"Mortal: salta intocable y cae con una onda que avienta todo.",pas:"Esquiva: 15 % de probabilidad de no recibir un golpe. 20 % más rápido."},
 {id:"zafira",price:1200,w:"monedas",sp:"lluvia",cd:18,r:"Coleccionista de chips",esp:"Lluvia de monedas: 22 monedas caen del cielo sobre los bugs.",pas:"Interés: cada 50 chips de la partida le dan +2 % de daño (hasta +40 %). +25 % de chips."},
 {id:"turbo",price:1500,w:"nitro",sp:"nitro",cd:15,r:"Piloto",esp:"Nitro: 3 s al doble de velocidad; atropella a los bugs en vez de recibir daño.",pas:"Empieza con su arma en nivel 2."},
 {id:"glitchy",price:-1,cond:"Sobrevive 10 min en Metro Glitch.",ach:"metro10",w:"error",sp:"teleport",cd:12,r:"Ex virus reformado",esp:"Teletransporte: deja un señuelo que distrae a todos.",pas:"Revive una vez. 15 % de las balas enemigas lo atraviesan."},
 {id:"bombo",price:2200,w:"bajo",sp:"drop",cd:18,r:"DJ del barrio",esp:"Drop: 4 golpes de bajo que empujan y aturden todo a su alrededor.",pas:"Ritmo: cada 6 s suelta un pulso de bajo automático."},
 {id:"grafi",price:-1,cond:"Gana el Barrio Neón sin daño en los primeros 3 min.",ach:"artista",w:"aerosol",sp:"muro",cd:16,r:"Grafitera",esp:"Muro de pintura: pinta una barda que frena bugs y detiene balas 6 s.",pas:"Sus charcos duran 50 % más y los bugs pintados reciben 20 % más daño."},
 {id:"lupe",price:-1,cond:"Rompe 20 Piñatines.",ach:"pinatas",w:"chancla",sp:"huir",cd:20,r:"Abuela patinadora",esp:"¡Ahorita vas a ver!: todos huyen y avienta 8 chanclas teledirigidas.",pas:"Los corazones le curan el doble."},
 {id:"xolo",price:2500,w:"aullido",sp:"guia",cd:22,r:"Perrito guía",esp:"Guía de almas: llama a 3 perritos espíritu que cazan bugs 8 s.",pas:"+1 revivida y 20 % más de vida."},
 {id:"pomeo",price:-2,cond:"Secreto.",w:"zarpazo",sp:"ronroneo",cd:20,r:"Gato de la azotea",esp:"Ronroneo: se cura 25 % y suelta 3 ondas que empujan a los bugs.",pas:"Curiosidad: 40 % más alcance para recoger y 10 % más críticos."},
 {id:"papitas",price:-2,cond:"Secreto.",w:"papas",sp:"papas",cd:20,r:"Gatito en su nube",esp:"Lluvia de papas: su nube llueve papas sobre los bugs 6 s.",pas:"Flota: cruza el agua y el vacío, y nada lo frena."}];
N.hero=function(id){for(var i=0;i<N.HEROES.length;i++)if(N.HEROES[i].id===id)return N.HEROES[i];return N.HEROES[0]};
/* ---------- armas (todas suben hasta nivel 8) ---------- */
N.WEAP={
 estrella:{n:"Estrella bumerán",k:"boomerang",cd:1.25,dmg:11,spd:190,col:"#ffd23c",d:"Va al enemigo más cercano y regresa."},
 llave:{n:"Llave voltaica",k:"arc",cd:1.05,dmg:17,range:36,col:"#8ff0ff",d:"Golpe en arco; desde nivel 4 salta un rayo."},
 niebla:{n:"Velo de niebla",k:"aura",cd:.45,dmg:4,range:34,col:"#dff6ff",d:"Aura que frena y daña."},
 cursor:{n:"Cursor",k:"homing",cd:.85,dmg:9,spd:160,col:"#2cf5ff",d:"Busca enemigos; a veces los confunde."},
 yoyo:{n:"Yo-yo neón",k:"orbit",cd:0,dmg:8,range:30,spd:3.4,col:"#ff3d8b",d:"Gira a tu alrededor."},
 monedas:{n:"Monedas rebotonas",k:"ricochet",cd:1.15,dmg:8,spd:200,col:"#ffd23c",d:"Rebotan de enemigo en enemigo."},
 nitro:{n:"Estela nitro",k:"trail",cd:.11,dmg:5,col:"#ffb02e",d:"Deja fuego al correr."},
 error:{n:"Error 404",k:"area",cd:1.5,dmg:20,range:14,col:"#3dff7a",d:"Cuadros que borran enemigos."},
 bajo:{n:"Bajo",k:"pulse",cd:2.1,dmg:13,range:62,col:"#2cf5ff",d:"Ondas que empujan."},
 aerosol:{n:"Aerosol",k:"cone",cd:.8,dmg:7,range:48,col:"#ff4fd8",d:"Cono de pintura con charcos."},
 chancla:{n:"Chancla teledirigida",k:"homing",cd:1.15,dmg:15,spd:150,col:"#2fe07a",d:"Persigue y regresa a la mano."},
 aullido:{n:"Aullido",k:"cone",cd:1.35,dmg:13,range:62,col:"#ffd9a0",d:"Ondas en abanico."},
 zarpazo:{n:"Zarpazo",k:"arc",cd:.55,dmg:9,range:28,col:"#ffffff",d:"Arañazo rapidísimo."},
 papas:{n:"Papas voladoras",k:"fan",cd:1,dmg:7,spd:200,col:"#ffd23c",d:"Abanico de papas."},
 rayo:{n:"Rayo",k:"chain",cd:1.6,dmg:14,range:90,col:"#fff36b",d:"Cae un rayo que salta entre enemigos."}};
/* evoluciones: arma en nivel 8 + pasiva (p) → cofre */
N.EVO={estrella:{p:"mag",n:"Supernova",d:"Más estrellas, gigantes, que estallan al pegar."},llave:{p:"cd",n:"Tormenta Tesla",d:"Cada golpe encadena 7 rayos."},niebla:{p:"area",n:"Tifón",d:"Aura enorme que jala a los bugs hacia ti."},cursor:{p:"cd",n:"Ctrl+Z",d:"Cursores que avientan lejos y a veces deshacen bugs."},
 yoyo:{p:"spd",n:"Yo-yo Ciclón",d:"6 yo-yos girando más lejos y más rápido."},monedas:{p:"dmg",n:"Jackpot",d:"Rebotan 4 veces más y sueltan chips."},nitro:{p:"spd",n:"Rueda de fuego",d:"Fuego aunque estés quieto y un anillo de llamas."},error:{p:"area",n:"Pantallazo azul",d:"Más cuadros, más grandes, que congelan."},
 bajo:{p:"area",n:"Drop total",d:"Ondas dobles que aturden."},aerosol:{p:"arm",n:"Mural vivo",d:"Charcos de pintura gigantes y duraderos."},chancla:{p:"arm",n:"Chancla celestial",d:"Chanclas que atraviesan 8 bugs."},aullido:{p:"hp",n:"Camino de cempasúchil",d:"El aullido deja flores de fuego."},
 zarpazo:{p:"dmg",n:"Siete vidas",d:"Arañazo doble (adelante y atrás) con críticos."},papas:{p:"dmg",n:"Combo agrandado",d:"7 papas más que atraviesan 3 bugs."},rayo:{p:"cd",n:"Tormenta perfecta",d:"3 rayos a la vez que saltan más."}};
N.EXTRA_W=["estrella","yoyo","bajo","rayo","error","papas","nitro","cursor"];
N.PASS={
 dmg:{n:"Fuerza",d:"+10 % de daño.",ic:"#ff4f5e"},hp:{n:"Corazón",d:"+20 de vida máxima.",ic:"#ff8fc0"},spd:{n:"Tenis",d:"+8 % de velocidad.",ic:"#ffd23c"},
 mag:{n:"Imán",d:"+30 % de alcance para recoger.",ic:"#3a7bff"},cd:{n:"Batería",d:"Armas 7 % más rápidas.",ic:"#8ff0ff"},area:{n:"Altavoz",d:"+12 % de tamaño de ataques.",ic:"#9b5cff"},
 poema:{n:"Poema",d:"+6 % de daño y de velocidad. Del Club de Poesía.",ic:"#ff8fc0"},reg:{n:"Taquito",d:"Recuperas 0.15 de vida por segundo.",ic:"#3dff7a"},arm:{n:"Rebozo",d:"Recibes 1 menos de daño por golpe.",ic:"#c8c0e0"}};
N.TALLER=[
 {id:"dmg",n:"Daño",d:"+5 % de daño por nivel.",max:5,c:[150,300,500,800,1200]},
 {id:"hp",n:"Vida",d:"+10 de vida máxima por nivel.",max:5,c:[120,250,400,650,1000]},
 {id:"spd",n:"Velocidad",d:"+3 % de velocidad por nivel.",max:3,c:[200,450,800]},
 {id:"mag",n:"Imán",d:"+10 % de alcance para recoger.",max:3,c:[150,350,700]},
 {id:"xp",n:"Experiencia",d:"+5 % de experiencia por nivel.",max:3,c:[250,550,1000]},
 {id:"chips",n:"Chips",d:"+10 % de chips por partida.",max:3,c:[300,700,1300]},
 {id:"reroll",n:"Rerolls",d:"+1 reroll en cada partida.",max:2,c:[400,900]},
 {id:"revive",n:"Revivir",d:"+1 revivida por partida.",max:1,c:[1500]}];
/* ---------- enemigos: estadísticas y comportamiento ---------- */
N.EST={bitito:[8,38,6,6,1,"chase"],veloz:[4,72,4,5,1,"chase"],zumbi:[5,58,5,6,1,"swarm"],tanque:[42,22,10,11,4,"tank"],escupin:[12,26,6,9,2,"shooter"],embestidor:[24,30,12,11,3,"charger"],
 bomba:[10,50,18,7,2,"bomber"],gelatin:[16,30,7,8,2,"split"],mini:[5,46,4,5,1,"chase"],fantasmin:[12,32,7,8,2,"teleport"],curita:[14,36,0,8,3,"healer"],nido:[60,0,0,13,6,"spawner"],
 antenita:[16,26,0,8,3,"shielder"],topo:[18,44,6,9,2,"burrow"],pulpo:[22,30,10,11,3,"slasher"],pinatin:[26,62,0,10,0,"treasure"],iman:[14,36,5,9,2,"sapper"],
 cono:[10,62,6,7,1,"bouncer"],rata:[8,72,4,7,1,"chase"],letrero:[26,34,12,12,3,"ambush"],globo:[6,26,0,8,1,"balloon"],carta:[18,28,6,10,2,"shooter"],jarrito:[16,26,6,9,2,"shooter"],
 paloma:[6,82,6,7,1,"swoop"],tinacoE:[30,0,12,10,3,"roller"],sabana:[18,40,0,10,2,"grabber"],torniquete:[60,0,10,12,4,"spinner"],boleto:[8,0,8,7,1,"dasher"],vagon:[40,64,14,13,4,"patrol"],
 cursor:[10,40,0,7,2,"puller"],popup:[20,0,0,13,2,"blocker"],spam:[3,42,3,5,1,"replicator"],disco:[30,0,6,11,4,"turret"],traga:[40,35,10,12,5,"eater"],
 algodon:[14,34,6,9,2,"split"],patito:[14,24,6,9,2,"shooter"],calaverita:[9,62,6,7,1,"chase"],vela:[16,8,6,6,2,"shooter"],luchadorcito:[20,30,11,8,2,"charger"],tortilla:[10,60,6,8,1,"bouncer"],masa:[24,26,6,10,2,"masa"],
 ajolotito:[8,50,5,7,1,"swarm"],mosco:[4,76,4,5,1,"swarm"],balon:[12,70,7,8,1,"bouncer"],porrista:[16,36,0,9,3,"healer"],glifo:[14,34,6,9,2,"teleport"],jaguarcito:[20,40,10,9,2,"ambush"],nanobot:[5,44,4,6,1,"replicator"],
 probeta:[12,44,16,7,2,"bomber"],chispa:[7,82,6,7,1,"swoop"],foco:[8,30,0,8,1,"balloon"],fragmento:[70,0,0,13,6,"spawner"]};
N.STAGES=[
 {id:"barrio",mini:"megaEmb",w:1,hpK:.9,n:"Barrio Neón",boss:"bache",bn:"EL REY BACHE",base:["bitito","veloz","gelatin","zumbi","embestidor"],ex:["cono","rata","letrero"],floor:["#1b1930","#232040","#15132a"],accent:"#ff4fd8"},
 {id:"tianguis",mini:"gelaton",w:1,n:"Tianguis Nocturno",boss:"pinatota",bn:"LA PIÑATOTA GLITCH",base:["bitito","escupin","bomba","nido","pinatin"],ex:["globo","carta","jarrito"],floor:["#2a1f2e","#30233a","#231a28"],accent:"#ffd23c"},
 {id:"azoteas",mini:"reina",w:1,n:"Azoteas",boss:"antenon",bn:"ANTENÓN",base:["zumbi","fantasmin","antenita","embestidor","escupin"],ex:["paloma","tinacoE","sabana"],floor:["#383150","#3e3658","#302a46"],accent:"#ff9a4d"},
 {id:"metro",mini:"fortaleza",w:1,n:"Metro Glitch",hpK:.8,rateK:.9,boss:"tren",bn:"EL GUSANO TREN",base:["bitito","topo","pulpo","tanque","curita"],ex:["torniquete","boleto","vagon"],floor:["#3a2e4c","#43365a","#33283f"],accent:"#3dff7a"},
 {id:"nube",mini:"ventanota",w:1,n:"La Nube",boss:"virus",bn:"EL VIRUS REY",base:["bitito","fantasmin","gelatin","iman","veloz"],ex:["cursor","popup","spam","disco"],floor:["#2a1a4a","#34205a","#22163e"],accent:"#b13dff"},
 /* ===== MUNDO 2 · NEONIA PROFUNDA (difíciles) ===== */
 {id:"feria",w:2,n:"Feria Neón",boss:"rueda",bn:"LA RUEDA LOCA",mini:"toro",song:"feria",base:["bitito","algodon","patito","veloz","globo"],ex:["cono","pinatin","bomba","calaverita"],floor:["#3a2a30","#42303a","#30222a"],accent:"#ff4fd8",hpK:1.17,rateK:1.05},
 {id:"panteon",w:2,n:"Panteón de Cempasúchil",boss:"catrina",bn:"LA CATRINA NEÓN",mini:"alebrije",song:"panteon",base:["calaverita","fantasmin","vela","zumbi","bitito"],ex:["curita","sabana","paloma","glifo"],floor:["#22303a","#2a3844","#1c2830"],accent:"#ff8a1f",hpK:1.24,rateK:1.08},
 {id:"arena",w:2,n:"Arena de Lucha",boss:"enmascarado",bn:"EL ENMASCARADO BUG",mini:"rudo",song:"arena",base:["luchadorcito","bitito","embestidor","veloz","escupin"],ex:["tanque","pulpo","boleto","porrista"],floor:["#2a1a2e","#341f38","#221624"],accent:"#2cf5ff",hpK:1.31,rateK:1.1},
 {id:"tortilleria",w:2,n:"Tortillería Industrial",boss:"tortilladora",bn:"LA TORTILLADORA 3000",mini:"montacargas",song:"fabrica",base:["tortilla","masa","bitito","tanque","bomba"],ex:["vagon","torniquete","nido","probeta"],floor:["#33384c","#3c4258","#2a2e40"],accent:"#ffd23c",hpK:1.38,rateK:1.12},
 {id:"xochimilco",w:2,n:"Canales de Xochimilco",boss:"ajolote",bn:"EL AJOLOTE KAIJU",mini:"trajinera",song:"canales",base:["ajolotito","mosco","gelatin","rata","bitito"],ex:["globo","paloma","topo","algodon"],floor:["#1e3a34","#24443c","#18302a"],accent:"#3dff7a",hpK:1.45,rateK:1.14},
 {id:"estadio",w:2,n:"Estadio Neón",boss:"arbitro",bn:"EL ÁRBITRO GLITCH",mini:"mascota",song:"estadio",base:["balon","porrista","veloz","embestidor","bitito"],ex:["cono","letrero","sabana","luchadorcito"],floor:["#1e4030","#24483a","#183428"],accent:"#f4f4ff",hpK:1.42,rateK:1.17},
 {id:"piramide",w:2,n:"Pirámide Digital",boss:"serpiente",bn:"LA SERPIENTE DE DATOS",mini:"jaguar",song:"piramide",base:["calaverita","jaguarcito","glifo","pulpo","fantasmin"],ex:["antenita","topo","curita","chispa"],floor:["#3a3428","#443c2e","#302a20"],accent:"#2cf5ff",hpK:1.59,rateK:1.19},
 {id:"laboratorio",w:2,n:"Laboratorio Antivirus",boss:"antivirus",bn:"DRA. CUARENTENA",mini:"dron",song:"lab",base:["nanobot","probeta","cursor","iman","bitito"],ex:["popup","disco","spam","masa"],floor:["#c8ccdc","#d8dcec","#b8bccc"],accent:"#3dff7a",hpK:1.66,rateK:1.22},
 {id:"planta",w:2,n:"Planta Eléctrica",boss:"apagon",bn:"EL GRAN APAGÓN",mini:"torre",song:"planta",base:["chispa","foco","tanque","zumbi","veloz"],ex:["disco","torniquete","antenita","nanobot"],floor:["#2a2a36","#323240","#22222c"],accent:"#fff36b",hpK:1.62,rateK:1.25},
 {id:"nucleo",w:2,n:"Núcleo de NEONIA",boss:"neoniaexe",bn:"NEONIA.EXE",mini:"eco",song:"nucleo",base:["veloz","chispa","glifo","nanobot","fragmento"],ex:["traga","spam","disco","luchadorcito","calaverita"],floor:["#1a1030","#22163e","#140c26"],accent:"#b13dff",hpK:1.8,rateK:1.28}];
/* dificultades: hp/dmg/rate/spd = multiplicadores de bugs; mod = +prob. de modificador; el = élites extra; boss = vida del jefe;
   heal = curación (regeneración y corazones); camp = segundos quieto antes de que te ubiquen; chips = premio */
N.DIFF=[
 {id:"normal",n:"Normal",ai:.5,xpK:1,ch:1,hp:.8,dmg:.8,rate:.85,spd:1,mod:0,el:0,boss:1,heal:1,camp:9,chips:1,col:"#3dff7a",d:"Ya es un reto. Muévete o te encuentran."},
 {id:"dificil",n:"Difícil",ai:.75,xpK:1.25,ch:2,hp:1.3,dmg:1.3,rate:1.2,spd:1.08,mod:.08,el:1,boss:1.6,heal:.7,camp:7,chips:1.7,col:"#ffd23c",d:"Más bugs, más rápidos, curas menos y 1 élite extra."},
 {id:"pesadilla",n:"Pesadilla",ai:1,xpK:1.45,ch:3,hp:1.7,dmg:1.7,rate:1.45,spd:1.15,mod:.18,el:2,boss:2.3,heal:.45,camp:5,chips:2.6,col:"#ff7a1f",d:"Para expertos: 2 élites extra y el jefe aguanta el doble."},
 {id:"antisaul",n:"Anti Saúl",ai:1.25,xpK:1.7,ch:4,hp:2.3,dmg:2.2,rate:1.8,spd:1.25,mod:.3,el:3,boss:3.2,heal:0,camp:3,chips:4,col:"#ff3d4d",d:"Cero regeneración. Si te quedas quieto 3 s, te cazan. Nadie gana parado."},
 {id:"adapt",adapt:1,n:"Adaptativa",ai:.5,xpK:1,ch:0,hp:.8,dmg:.8,rate:.85,spd:1,mod:0,el:0,boss:1,heal:1,camp:9,chips:1,col:"#2cf5ff",d:"Única dificultad: la IA lee cómo juegas y sube o baja la presión en tiempo real, de Normal hasta Pesadilla, con respiros cuando vas mal."}];
N.RISK=N.DIFF;
/* ---------- logros ---------- */
N.ACH=[
 ["primer","Primer bug","Derrota a tu primer enemigo.",50],["kill1k","Exterminador","1,000 bajas en total.",200],["kill10k","Plaga controlada","10,000 bajas en total.",500],
 ["aguante","Aguante","Sobrevive 10 minutos en cualquier stage.",150],["b_barrio","Rey de los baches","Vence al Rey Bache.",150],["b_tianguis","Piñata rota","Vence a la Piñatota Glitch.",200],
 ["b_azoteas","Señal perdida","Vence a Antenón.",250],["b_metro","Fin de la línea","Vence al Gusano Tren.",300],["b_nube","Reinicio del sistema","Vence al Virus Rey.",500],
 ["sindano","Sin despeinarse","Vence a un jefe sin recibir daño durante la pelea.",300],["unaarma","Con lo mínimo","Gana una zona con una sola arma.",250],["nivel30","Imparable","Llega a nivel 25 en una partida.",150],
 ["metro10","Sobreviviente del Metro","Sobrevive 10 minutos en Metro Glitch. Desbloquea a Glitchy.",0],["artista","Artista urbana","Gana el Barrio Neón sin daño en los primeros 3 min. Desbloquea a Grafi.",0],
 ["pinatas","Rompepiñatas","Rompe 20 Piñatines. Desbloquea a Doña Lupe.",0],["ahorro","Ahorrador","Junta 10,000 chips en total.",0],["apocalipsis","Pesadilla neón","Gana una zona en Pesadilla.",600],["antisaul","Anti Saúl","Gana una zona en Anti Saúl. Sin trucos.",1500],["dificil","Picoso","Gana una zona en Difícil.",250],["movido","Ni un segundo quieto","Gana una zona sin que te ubiquen por quedarte quieto.",300],["taller","Taller completo","Compra todas las mejoras del Taller.",0],
 ["evento","Sorpresa","Sobrevive a 10 eventos sorpresa.",100],["elite","Cazaélites","Derrota 25 élites.",200],
 ["coop","Mejor en equipo","Gana una zona jugando con amigos.",300],["equipo","Nadie se queda atrás","Revive a un amigo caído.",200],["evolucion","¡Evolución!","Evoluciona un arma por primera vez.",200],["evo5","Laboratorio de armas","Descubre 5 evoluciones.",400],["evo15","Arsenal completo","Descubre las 15 evoluciones.",1500],["minijefe","Medio camino","Vence a tu primer minijefe.",100],["minis10","Cazaminijefes","Vence a 10 minijefes.",300],
 ["b_feria","Se acabó la vuelta","Vence a la Rueda Loca.",400],["b_panteon","Flor de muerto","Vence a la Catrina Neón.",450],["b_arena","Dos de tres caídas","Vence al Enmascarado Bug.",500],["b_tortilleria","Kilo de victoria","Vence a la Tortilladora 3000.",550],["b_xochimilco","Ajolote en paz","Vence al Ajolote Kaiju.",600],
 ["b_estadio","Silbatazo final","Vence al Árbitro Glitch.",650],["b_piramide","Equinoccio","Vence a la Serpiente de Datos.",700],["b_laboratorio","Alta médica","Vence a la Dra. Cuarentena.",750],["b_planta","Se hizo la luz","Vence al Gran Apagón.",800],["b_nucleo","Fin del juego… ¿o no?","Vence a NEONIA.EXE.",1500],
 ["pomeo","El gato de la azotea","Encuentra a Pomeo (3 churus, un tinaco y 30 s de cuidado).",500],["papitas","Papas con nube","Encuentra a Papitas (5 papas doradas, un código y una nube).",500],
 ["badbuncio","✌ Te gané, Badbuncio","Vence a Badbuncio en sus 3 escenarios.",1200],["miawhikini","Saludos al chat","Vence a MiaWhikini en su stream.",1200],
 ["poesia","Club de Poesía","Escribe tu primer poema.",150],["solotu","Solo tú","Sobrevive al día 3 del club.",400],
 ["konami","Arriba, arriba, abajo, abajo","Encuentra el código clásico en el menú.",150],["rosebud","Truco de constructor","Escribe el truco de la casa en el menú.",50],["hadou","Combo de pelea","Abajo, abajo-adelante, adelante + especial.",200],["barrelroll","Giro de piloto","Usa el especial dos veces rapidísimo.",100],
 ["pacifista","Pacifista","Gana una zona sin derrotar bugs en el primer minuto y medio.",400],["minimalista","Minimalista","Gana una zona sin agarrar ninguna mejora pasiva.",500],["velocista","Velocista","Vence a un jefe en menos de 60 s desde que aparece.",500],
 ["ileso3","Intocable","Vence a un jefe sin recibir daño en su fase 3.",600],["impredecible","Impredecible","Gana una zona cambiando 4 veces tu forma de jugar.",400],["sintaller","Sin ayuda","Gana una zona del Mundo 2 sin mejoras del Taller.",800],
 ["antisaul2","Anti Saúl de verdad","Gana una zona del Mundo 2 en Anti Saúl.",2000],["arrollador","Arrollador","Con Turbo, atropella 40 bugs con Nitro en una partida.",250],["hacker","Hacker ético","Con Pixa, tus bugs hackeados derrotan a 25 bugs en una partida.",250],
 ["tren40","Hora pico","Que el tren del metro arrase con 40 bugs en una partida.",250],["electricista","Electricista","Sobrevive 4 sobrecargas de la planta sin un toque.",300],["coleccion","Coleccionista","Ten a los 14 héroes.",1000],["maraton","Maratonista","Camina 1 km en total (100,000 px).",200]];
N.unlock=function(id){if(N.S.ach[id])return false;N.S.ach[id]=Date.now();var a=null;for(var i=0;i<N.ACH.length;i++)if(N.ACH[i][0]===id)a=N.ACH[i];if(a&&a[3]){N.S.chips+=a[3];N.S.earned+=a[3]}
 if(id==="metro10")N.S.owned.glitchy=1;if(id==="pomeo")N.S.owned.pomeo=1;if(id==="papitas")N.S.owned.papitas=1;if(id==="artista")N.S.owned.grafi=1;if(id==="pinatas")N.S.owned.lupe=1;N.save();if(N.toast&&a)N.toast("🏆 "+a[1],a[2]+(a[3]?" · +"+a[3]+" chips":""));SFX.play("logro");return true};
/* ---------- entrada: teclado, control y táctil ---------- */
var K={};N.K=K;N.axis={x:0,y:0};N.touch=null;N.pad={x:0,y:0,on:false};
window.addEventListener("keydown",function(e){var k=e.key.toLowerCase();K[k]=1;if(N.onKey&&N.onKey(k,e)!==false&&/arrow| /.test(k)&&N.scr==="game")e.preventDefault()});
window.addEventListener("keyup",function(e){K[e.key.toLowerCase()]=0});
window.addEventListener("blur",function(){for(var k in K)K[k]=0;if(N.onBlur)N.onBlur()});
cv.addEventListener("pointerdown",function(e){if(N.scr!=="game")return;N.touch={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",function(e){if(N.touch&&N.touch.id===e.pointerId){N.touch.x=e.clientX;N.touch.y=e.clientY}});
function endT(e){if(N.touch&&N.touch.id===e.pointerId)N.touch=null}cv.addEventListener("pointerup",endT);cv.addEventListener("pointercancel",endT);
var padPrev={};
N.pollPad=function(){var ps=navigator.getGamepads?navigator.getGamepads():[],p=null;for(var i=0;i<ps.length;i++)if(ps[i]){p=ps[i];break}N.pad.on=!!p;if(!p){N.pad.x=N.pad.y=0;return}
 var x=p.axes[0]||0,y=p.axes[1]||0;if(Math.abs(x)<.2)x=0;if(Math.abs(y)<.2)y=0;if(p.buttons[14]&&p.buttons[14].pressed)x=-1;if(p.buttons[15]&&p.buttons[15].pressed)x=1;if(p.buttons[12]&&p.buttons[12].pressed)y=-1;if(p.buttons[13]&&p.buttons[13].pressed)y=1;N.pad.x=x;N.pad.y=y;
 var map={0:"enter",1:"escape",9:"escape",2:" ",3:"r",4:" ",5:" ",7:" "},dir=[["arrowup",y<-.6],["arrowdown",y>.6],["arrowleft",x<-.6],["arrowright",x>.6]];
 for(var b in map){var on=p.buttons[b]&&p.buttons[b].pressed;if(on&&!padPrev[b]&&N.onKey)N.onKey(map[b],{pad:1});padPrev[b]=on}
 dir.forEach(function(d){var on=d[1],t=performance.now();if(on&&(!padPrev[d[0]]||t-padPrev[d[0]]>260)){if(N.scr!=="game"&&N.onKey)N.onKey(d[0],{pad:1});padPrev[d[0]]=t}else if(!on)padPrev[d[0]]=0})};
N.move=function(){var x=0,y=0;if(K.a||K.arrowleft)x--;if(K.d||K.arrowright)x++;if(K.w||K.arrowup)y--;if(K.s||K.arrowdown)y++;
 if(N.pad.x||N.pad.y){x=N.pad.x;y=N.pad.y}
 if(N.touch){var dx=N.touch.x-N.touch.x0,dy=N.touch.y-N.touch.y0,l=Math.hypot(dx,dy);if(l>6){var m=Math.min(1,l/46);x=dx/l*m;y=dy/l*m}}
 var l2=Math.hypot(x,y);if(l2>1){x/=l2;y/=l2}return{x:x,y:y}};
/* ---------- cachés de sprites ---------- */
var C={};N.cache=C;
N.heroF=function(id,an,f,sk){if(sk==null)sk=N.S&&N.S.skin&&N.S.skin[id];sk=sk|0;var k="h"+id+an+f+(sk?"_"+sk:"")+"|"+(N.RIGSW||0);if(C[k])return C[k];var c=CH.frame(id,an,f);if(sk&&N.X&&N.X.skinF)c=N.X.skinF(c,sk);return C[k]=c};
N.bossF=function(id,an,f,bot,sw){var k="B"+id+an+f+(bot?1:0)+"|"+(sw||0);return C[k]||(C[k]=CH.bossF(id,an,f,null,bot,sw))};
N.enF=function(id,f,st,mod,ver){var k="e"+id+f+(st||"")+(mod||"")+(ver||"");if(C[k])return C[k];var c;if(mod)c=EN.mod(id,f,mod,st);else if(ver>1)c=EN.ver(id,f,ver,st);else c=EN.frame(id,f,st);return C[k]=c};
N.eliteF=function(id,f){var k="E"+id+f;return C[k]||(C[k]=EN.elite(id,f))};
N.flashF=function(src,key,col){var k="F"+key+(col||"");return C[k]||(C[k]=PX.flash(src,col||"#ffffff"))};

/* ---------- íconos de armas y pasivas (16×16 pixel art) ---------- */
N.icon=function(k,id){var key="I"+k+id;if(C[key])return C[key];var s=new PX.S(16,16,{}),sph=PX.sph,cyl=PX.cyl,flat=PX.flat;
 var W={estrella:function(){s.poly([8,1,10,6,15,6,11,9,13,14,8,11,3,14,5,9,1,6,6,6],"#ffd23c",sph(6,5,8,8,.2))},
  llave:function(){s.cap(4,12,10,6,1.2,"#b9c3dc",flat(3));s.ell(11,5,3,3,"#b9c3dc",sph(10,4,3,3,.2));s.dot(12,4,"#2a2140")},
  niebla:function(){s.ell(6,10,4,3,"#dff6ff",sph(5,9,4,3,.3));s.ell(10,8,4.5,4,"#dff6ff",sph(9,6,5,4,.3));s.ell(12,11,3,2.4,"#bfe8ff",sph(11,10,3,3,.2))},
  cursor:function(){s.poly([4,2,4,13,7,10,9,14,11,13,9,9,13,9],"#f4f0ff",sph(6,5,6,8,.3))},
  yoyo:function(){s.cap(8,1,8,6,.4,"#f4f0ff",3,{nol:1});s.ell(8,10,4.5,4.5,"#ff3d8b",sph(7,8,5,5,.2));s.rect(4,10,9,1,"#ff8fc0",3,{on:1})},
  monedas:function(){s.ell(6,9,4,4,"#ffd23c",sph(5,8,4,4,.2));s.ell(11,7,4,4,"#ffd23c",sph(10,6,4,4,.2));s.dots([11,6,11,7,11,8],"#c9a020")},
  nitro:function(){s.poly([8,1,12,7,11,13,5,13,4,7],"#ff7a1f",sph(7,6,6,8,.2));s.poly([8,5,10,9,9,13,7,13,6,9],"#ffd23c",flat(3))},
  error:function(){s.rect(2,3,12,10,"#0d2a1a",flat(2));s.rect(2,3,12,2,"#3dff7a",flat(3));ST.txt&&0;s.dots([4,7,4,8,5,9,6,7,6,8,6,9,6,10,8,7,8,8,8,9,9,7,9,10,10,7,10,8,10,9,12,7,12,8,13,9,11,9,12,9,12,10],"#3dff7a",3,1)},
  bajo:function(){s.rect(3,2,10,12,"#3b3f66",cyl(8,5,2,14));s.ell(8,9,3.4,3.4,"#ff3db8",sph(7,8,3.4,3.4,.1));s.ell(8,4.4,1.4,1.2,"#ff3db8",flat(2))},
  aerosol:function(){s.rect(5,4,6,10,"#2cf5ff",cyl(8,3,4,14));s.rect(6,2,4,2,"#f4f0ff",3);s.dot(10,1,"#2b2140");s.dots([12,2,13,1,13,3,14,2],"#ff4fd8",3,1)},
  chancla:function(){s.poly([3,10,6,3,10,3,13,10,11,14,5,14],"#2fe07a",sph(7,6,6,8,.2));s.cap(5,8,11,8,.6,"#1a8a4a",2)},
  aullido:function(){for(var i=0;i<3;i++){var r=3+i*3;for(var a=-3;a<=3;a++){var t=a*.28;s.dot(3+Math.cos(t)*r,8+Math.sin(t)*r,"#ffd9a0",3)}}},
  zarpazo:function(){for(var i=0;i<3;i++)s.cap(4+i*3,3,7+i*3,13,.6,"#f4f0ff",3)},
  papas:function(){s.poly([3,8,13,8,12,15,4,15],"#ff3b5c",sph(6,10,6,6,.1));for(var i=0;i<4;i++)s.rect(4+i*2.4,2+(i%2)*2,2,7,"#ffd23c",3)},
  rayo:function(){s.poly([9,1,4,9,8,9,6,15,12,6,8,6],"#fff36b",sph(7,5,5,8,.3))}};
 var Pz={dmg:function(){s.cap(3,13,12,4,1,"#d8dce8",flat(3));s.cap(3,13,5,11,1.2,"#ff4f5e",2);s.cap(2,10,6,14,.7,"#ffd23c",2)},
  hp:function(){CH.heart(s,8,7,"#ff4f8b");s.ell(8,8,5,4,"#ff4f8b",sph(6,6,5,5,.2),{clip:function(x,y){return y>6.5}});s.ell(5.5,5.5,2.6,2.4,"#ff4f8b",sph(5,5,3,3,.2));s.ell(10.5,5.5,2.6,2.4,"#ff4f8b",sph(10,5,3,3,.2));s.poly([3.5,7,12.5,7,8,13],"#ff4f8b",sph(7,8,5,5,.1))},
  spd:function(){s.poly([2,10,7,6,10,6,14,10,14,13,2,13],"#ffd23c",sph(6,8,7,5,.2));s.rect(2,12,12,1,"#f4f0ff",3);s.dots([8,8,10,8],"#2b2140")},
  mag:function(){s.cap(4,4,4,10,1.6,"#ff3d4d",flat(2));s.cap(12,4,12,10,1.6,"#ff3d4d",flat(2));s.ell(8,10,4,3.4,"#ff3d4d",sph(7,9,4,4,.1),{clip:function(x,y){return y>9}});s.rect(2,2,4,2,"#d8dce8",3);s.rect(10,2,4,2,"#d8dce8",3)},
  cd:function(){s.rect(4,3,8,11,"#3a7bff",cyl(8,4,3,14));s.rect(6,1,4,2,"#d8dce8",3);s.rect(5,8,6,5,"#8ff0ff",flat(3))},
  area:function(){for(var i=1;i<4;i++){for(var a=0;a<12;a++){var t=a/12*Math.PI*2;s.dot(8+Math.cos(t)*i*2.2,8+Math.sin(t)*i*2.2,"#9b5cff",i===3?2:3)}}s.dot(8,8,"#f4f0ff")},
  reg:function(){s.ell(8,10,6,4.4,"#ffd23c",sph(6,8,6,5,.2),{clip:function(x,y){return y>7}});s.dots([4,8,6,7,8,7,10,7,12,8],"#3dbf6a",3);s.dots([5,8,9,8,11,8],"#ff3d4d",3)},
  arm:function(){s.poly([3,3,13,3,13,8,8,14,3,8],"#9c7bff",sph(6,5,6,7,.2));s.dots([5,5,7,6,9,5,11,6],"#18c6b8",3)}};
 if(k==="w"&&W[id])W[id]();else if(k==="w"&&N.ICW&&N.ICW[id])N.ICW[id](s,sph,cyl,flat);else if(k==="p"&&Pz[id])Pz[id]();else if(k==="p"&&N.ICP&&N.ICP[id])N.ICP[id](s,sph,cyl,flat);else s.rect(3,3,10,10,"#ffd23c",2);
 return C[key]=s.render()};
/* ---------- piso y utilería del mundo ---------- */
function H(x,y){var h=(x*374761393+y*668265263)>>>0;h=(h^(h>>>13))*1274126177>>>0;return(h>>>8)/16777216}N.H=H;
N.tile=function(si){var k="T"+si;if(C[k])return C[k];var S0=N.STAGES[si],t=document.createElement("canvas");t.width=t.height=64;var x=t.getContext("2d"),f=S0.floor,i;
 x.fillStyle=f[0];x.fillRect(0,0,64,64);
 if(si===0){for(i=0;i<160;i++){x.fillStyle=H(i,1)>.5?f[1]:f[2];x.fillRect(Math.floor(H(i,2)*64),Math.floor(H(i,3)*64),1,1)}}
 if(si===1){for(var yy=0;yy<64;yy+=16)for(var xx=0;xx<64;xx+=16){x.fillStyle=((xx+yy)/16)%2?f[1]:f[0];x.fillRect(xx,yy,16,16);x.fillStyle=f[2];x.fillRect(xx,yy,16,1);x.fillRect(xx,yy,1,16)}}
 if(si===2){x.fillStyle=f[2];for(i=0;i<64;i+=16){x.fillRect(0,i,64,1);x.fillRect(i+(i%32?8:0),0,1,64)}for(i=0;i<40;i++){x.fillStyle=f[1];x.fillRect(Math.floor(H(i,4)*64),Math.floor(H(i,5)*64),1,1)}}
 if(si===3){for(i=0;i<64;i+=32){x.fillStyle=f[2];x.fillRect(0,i,64,1);x.fillRect(i,0,1,64)}x.fillStyle=f[1];x.fillRect(1,1,30,1);x.fillRect(33,33,30,1)}
 if(si===4){for(i=0;i<70;i++){x.fillStyle=H(i,6)>.6?"#4a2c78":f[1];x.fillRect(Math.floor(H(i,7)*64),Math.floor(H(i,8)*64),1,1)}x.fillStyle="#3a7bff";x.globalAlpha=.35;x.fillRect(4,40,24,1);x.fillRect(28,40,1,12);x.fillRect(28,52,20,1);x.globalAlpha=1}
 return C[k]=t};
/* utilería por celda de 160 px (determinista: el mundo es infinito) */
N.cellProps=function(si,cx,cy){var out=[],h=H(cx*7+si,cy*13+si);ST.props();var SP=ST.SP;
 if(si===0){if(h<.35)out.push({s:SP.lamp,x:cx*160+40,y:cy*160+50,light:"#ffe8a0",ly:7});else if(h<.5)out.push({s:SP.cart,x:cx*160+60,y:cy*160+70});if(H(cx,cy+3)<.3)out.push({deco:"puddle",x:cx*160+100,y:cy*160+120});if(cy%3===0)out.push({deco:"lane",x:cx*160,y:cy*160+96});if(H(cx+4,cy)<.18)out.push({deco:"cross",x:cx*160+20,y:cy*160+10});if(H(cx,cy+7)<.3)out.push({deco:"manhole",x:cx*160+130,y:cy*160+40})}
 if(si===1){if(h<.3)out.push({s:SP.pin,x:cx*160+50,y:cy*160+40,light:"#ff4fd8",ly:12});if(H(cx+1,cy)<.4)out.push({deco:"lights",x:cx*160,y:cy*160+20});if(H(cx,cy+2)<.35)out.push({deco:"crates",x:cx*160+110,y:cy*160+110});if(H(cx+3,cy+1)<.3)out.push({deco:"tarp",x:cx*160+20,y:cy*160+130})}
 if(si===2){if(h<.3)out.push({s:SP.tinaco,x:cx*160+40,y:cy*160+60});else if(h<.45)out.push({s:SP.ant,x:cx*160+70,y:cy*160+40});if(H(cx,cy+5)<.25)out.push({deco:"patch",x:cx*160+20,y:cy*160+90})}
 if(si===3){if(h<.35)out.push({s:SP.pillar,x:cx*160+80,y:cy*160+40,light:"#3dff7a",ly:4});if(H(cx+2,cy)<.4)out.push({deco:"yellow",x:cx*160,y:cy*160+140})}
 if(si===4){if(h<.3)out.push({s:SP.server,x:cx*160+60,y:cy*160+50,light:"#ff3db8",ly:6});else if(h<.5)out.push({deco:"cloud",x:cx*160+30,y:cy*160+90});if(H(cx,cy+9)<.4)out.push({deco:"spark",x:cx*160+100,y:cy*160+30})}
 return out};
/* fuente de pixeles (reusa la de las zonas) */
N.txt=function(s,x,y,c){ST.txt(N.g,s,x,y,c)};
N.fmt=function(t){t=Math.max(0,Math.floor(t));var m=Math.floor(t/60),s=t%60;return(m<10?"0":"")+m+":"+(s<10?"0":"")+s};
})(N);
