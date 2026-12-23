#!/usr/bin/env python3
"""MOTOR DE BALANCE DE NEONIA
Simula, mide, compara contra las metas, propone cambios chicos, los prueba con partidas NUEVAS y solo se queda con lo que mejoró.

  python3 -P motor.py armas            solo armas
  python3 -P motor.py heroes           solo héroes
  python3 -P motor.py zonas            zonas, jefes y bugs
  python3 -P motor.py todo --rapido    todo, con menos repeticiones (unas 2 horas; sin --rapido son varias más)
  python3 -P motor.py estado           en qué va
Opciones: --seg 1500 (se detiene a los 1500 s; la misma orden sigue donde se quedó) · --ensayo (no escribe parche.json)
          --prueba (recorre todo en chiquito, en unos 15 minutos, sin tocar parche.json)
          --nuevo (olvida la corrida a medias y vuelve a compilar)

Escribe /home/claude/neonia/parche.json (sube la versión: 1.0 a 1.1) y guarda el anterior en motor/historial.
Corre un solo navegador a la vez y con prioridad baja."""
import asyncio,sys,os,json,time,hashlib,random,subprocess,fcntl,copy,datetime,statistics as st,collections

# =====================================  METAS  =====================================
METAS={
 'armas':   {'idx':(.70,1.40)},      # fuerza de cada arma contra la mediana de su mismo nivel (65 % horda, 35 % un solo blanco)
 'heroes':  {'gana':(.40,.60)},      # victorias por héroe en los tres primeros mundos, con el robot normal
 'zonas':   {'gana':(.35,.65)},      # victorias por zona (del mundo 5 en adelante, con algo de Taller)
 'jefes':   {'dura':(60,120)},       # segundos que dura el jefe con un build normal
 'minis':   {'dura':(18,75)},        # segundos que dura el minijefe de la zona
 'bichos':  {'parte':(0,.22)},       # ningún tipo de bug causa más de esta parte del daño que recibes
}
PASO=.12          # cambio máximo por parche y por valor
CERTEZA=.75       # probabilidad mínima (remuestreo) de que el cambio de verdad haya mejorado
LIM=(.5,2.)       # lo mismo que acota el juego al leer el parche
#                 repeticiones: medir (semillas A) y verificar (semillas B, siempre distintas)
REP={'rapido':{'armas':(2,1,3,2),'heroes':(6,9),'zonas':(4,6),'rondas':1},'normal':{'armas':(5,3,6,3),'heroes':(18,24),'zonas':(12,16),'rondas':3}}
# ===================================================================================
D='/home/claude/work/balance/';M=D+'motor/';NEO='/home/claude/neonia/';PJ=NEO+'parche.json'
HEROES='nova volt kumo pixa brinco zafira turbo glitchy bombo grafi lupe xolo pomeo papitas'.split()
ARMAS='estrella llave niebla cursor yoyo monedas nitro error bajo aerosol chancla aullido zarpazo papas rayo disco dron petardo sombrero lazo maraca chile'.split()
NIV=[(1,0,1),(4,0,3),(8,0,6),(8,1,8.5)]
ZONAS='barrio tianguis azoteas metro nube feria panteon arena tortilleria xochimilco estadio piramide laboratorio planta nucleo badbuncio mia saul cine volcan'.split()
JEFE=dict(zip(ZONAS,'bache pinatota antenon tren virus rueda catrina enmascarado tortilladora ajolote arbitro serpiente antivirus apagon neoniaexe badbuncio mia saul proyeccionista dongoyo'.split()))
NOMH=dict(nova='Nova',volt='Volt',kumo='Kumo',pixa='Pixa',brinco='Brinco',zafira='Zafira',turbo='Turbo',glitchy='Glitchy',bombo='Bombo',grafi='Grafi',lupe='Doña Lupe',xolo='Xolo',pomeo='Pomeo',papitas='Papitas')
NOMA=dict(estrella='Estrella bumerán',llave='Llave voltaica',niebla='Velo de niebla',cursor='Cursor',yoyo='Yo-yo neón',monedas='Monedas rebotonas',nitro='Estela nitro',error='Error 404',bajo='Bajo',aerosol='Aerosol',chancla='Chancla teledirigida',aullido='Aullido',zarpazo='Zarpazo',papas='Papas voladoras',rayo='Rayo',disco='Disco de vinilo',dron='Dron mensajero',petardo='Petardo',sombrero='Sombrero volador',lazo='Lazo charro',maraca='Maracas',chile='Chile en polvo')
NOMZ=dict(barrio='Barrio Neón',tianguis='Tianguis Nocturno',azoteas='Azoteas',metro='Metro Glitch',nube='La Nube',feria='Feria Neón',panteon='Panteón de Cempasúchil',arena='Arena de Lucha',tortilleria='Tortillería Industrial',xochimilco='Canales de Xochimilco',estadio='Estadio Neón',piramide='Pirámide Digital',laboratorio='Laboratorio Antivirus',planta='Planta Eléctrica',nucleo='Núcleo de NEONIA')
NOMJ=dict(bache='El Rey Bache',pinatota='La Piñatota Glitch',antenon='Antenón',tren='El Gusano Tren',virus='El Virus Rey',rueda='La Rueda Loca',catrina='La Catrina Neón',enmascarado='El Enmascarado Bug',tortilladora='La Tortilladora 3000',ajolote='El Ajolote Kaiju',arbitro='El Árbitro Glitch',serpiente='La Serpiente de Datos',antivirus='Dra. Cuarentena',apagon='El Gran Apagón',neoniaexe='NEONIA.EXE')
NOMZ.update(badbuncio='Reto de Badbuncio',mia='Stream de Mia',saul='Reto de Saúl',cine='Cine de Medianoche',volcan='Las Faldas de Don Goyo');NOMJ.update(badbuncio='Badbuncio',mia='Mia',saul='Saúl',proyeccionista='El Proyeccionista',dongoyo='Don Goyo')
T0=time.time();ARG=sys.argv[1:]
def op(n,d=None):return ARG[ARG.index(n)+1] if n in ARG else d
SEG=float(op('--seg','1e9'));ENSAYO='--ensayo' in ARG
class Pausa(Exception):pass
if '--prueba' in ARG:  # revisa en unos minutos que todo el camino funcione, en una carpeta aparte y sin tocar parche.json
    M=D+'motor_prueba/';ENSAYO=True;HEROES=HEROES[:4];ARMAS=ARMAS[:6];ZONAS_P=['barrio','tianguis','feria'];REP['rapido']=REP['normal']={'armas':(1,1,1,1),'heroes':(2,2),'zonas':(2,2),'rondas':1}
else:ZONAS_P=ZONAS[3:15]+['saul','cine','volcan']
def di(*a):
    s=' '.join(str(x) for x in a);print(s,flush=True);os.makedirs(M,exist_ok=True);open(M+'bitacora.txt','a').write(time.strftime('%H:%M:%S ')+s+'\n')
def lim(v):return round(max(LIM[0],min(LIM[1],v)),2)
def media(L):return st.mean(L) if L else float('nan')

# ---------- estado: permite cortar y seguir ----------
def guarda(E):
    os.makedirs(M+'historial',exist_ok=True);t=M+'estado.tmp';json.dump(E,open(t,'w'),ensure_ascii=False,indent=1);os.replace(t,M+'estado.json')
def compila():
    subprocess.run(['python3','build2.py'],cwd=NEO,env=dict(os.environ,SKIPM='g_balance.js',NEO_OUT=M+'juego.html'),check=True,stdout=subprocess.DEVNULL)
    open(M+'g_balance.js','w').write(open(NEO+'g_balance.js').read())
def estado(partes,modo):
    f=M+'estado.json'
    if os.path.exists(f) and '--nuevo' not in ARG:
        E=json.load(open(f))
        if not E.get('fin'):
            if E['modo']!=modo or E['partes']!=partes:di('Hay una corrida a medias de',E['partes'],E['modo']+': la sigo. (Usa --nuevo para empezar otra.)')
            return E
    di('Corrida nueva:',partes,modo);os.makedirs(M+'historial',exist_ok=True);compila()
    P=json.load(open(PJ)) if os.path.exists(PJ) else {'v':'0.9'}
    for k in('armas','heroes','bichos','jefes','zonas'):P.setdefault(k,{})
    E={'id':time.strftime('%Y%m%d-%H%M%S'),'modo':modo,'partes':partes,'hechas':[],'base':P,'nuevo':copy.deepcopy(P),'cambios':[],'fin':False};guarda(E);return E

# ---------- medir: un navegador por parche; lo ya medido se guarda y no se repite ----------
MEM={}
def carga(E):
    f=M+'medidas_%s.jsonl'%E['id'];MEM.clear()
    if os.path.exists(f):
        for l in open(f):
            try:q=json.loads(l);MEM[q['k']]=q['r']
            except Exception:pass
def clave(P,j):
    arm=P['armas'].get(j['w'],{}) if j.get('modo')=='arma' else P['armas'];z=ZONAS[j.get('stage',0)]
    q=[j,arm,P['bichos'],P['zonas'].get(z,{})]+([] if j.get('modo')=='arma' else [P['heroes'].get(j['hero'],{}),P['jefes']])
    return hashlib.sha1(json.dumps(q,sort_keys=True).encode()).hexdigest()[:20]
async def abre(pw,P):
    b=await pw.chromium.launch(args=['--js-flags=--max-old-space-size=1500']);pg=await b.new_page(viewport={'width':390,'height':844});pg.errs=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]));await pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.add_init_script("window.__SINLUZ=1;window.__NO_DIRECTO=1;"+open(D+'reloj.js').read());await pg.goto('file://'+M+'juego.html')
    await pg.add_script_tag(content='N.PARCHE='+json.dumps(P)+';');await pg.add_script_tag(content=open(M+'g_balance.js').read())
    await pg.evaluate(open(D+'bot.js').read());await pg.evaluate("window.__Tgo=T.go;0");await pg.evaluate(open(D+'robots_minis.js').read());await pg.evaluate(open(D+'robots_jefes.js').read());await pg.evaluate("T.go=__Tgo;BOT.prep();0");await pg.evaluate(open(D+'arma.js').read())
    if await pg.evaluate("!N.BALANCE||N.BALANCE.err"):raise RuntimeError('g_balance.js no cargó: '+str(await pg.evaluate("N.BALANCE&&N.BALANCE.err")))
    return b,pg
def mide(E,P,J,que):
    """corre los trabajos J con el parche P y regresa los resultados en el mismo orden"""
    from playwright.async_api import async_playwright
    F=[j for j in J if clave(P,j) not in MEM]
    if F:
        di('  midiendo',que+':',len(F),'de',len(J),'pruebas por correr');f=open(M+'medidas_%s.jsonl'%E['id'],'a')
        async def va():
            async with async_playwright() as pw:
                b,pg=await abre(pw,P);t=time.time()
                try:
                    for i,j in enumerate(F):
                        if time.time()-T0>SEG:raise Pausa()
                        for intento in(1,2):
                            try:r=await asyncio.wait_for(pg.evaluate("o=>o.modo==='arma'?BOT.arma(o):BOT.partida(o)",j),300);break
                            except Exception as x:
                                di('  falla en',j,str(x)[:160]);r=None
                                try:await b.close()
                                except Exception:pass
                                b,pg=await abre(pw,P)
                        if r is None:r={'o':j,'falla':1}
                        if pg.errs:r['pe']=pg.errs[:2];pg.errs.clear()
                        k=clave(P,j);MEM[k]=r;f.write(json.dumps({'k':k,'r':r},ensure_ascii=False)+'\n');f.flush()
                        if (i+1)%25==0:di('   ',i+1,'/',len(F),'%.1f s por prueba'%((time.time()-t)/(i+1)))
                finally:
                    try:await b.close()
                    except Exception:pass
        asyncio.run(va());f.close()
    return [MEM[clave(P,j)] for j in J]

# ---------- armas ----------
def fuera(x,a,b):
    import math
    return max(0,math.log(a/max(x,1e-3)),math.log(max(x,1e-3)/b))
def jobsA(ws,s0,nh,nj):
    return [dict(modo='arma',w=w,lv=lv,ev=ev,min=mi,sem=s0+s*100+lv+ev,esc=e,**({'dur':25} if e=='jefe' else {})) for w in ws for lv,ev,mi in NIV for e,n in(('horda',nh),('jefe',nj)) for s in range(n)]
def fuerza(R):
    H=collections.defaultdict(list);J=collections.defaultdict(list)
    for r in R:
        if r.get('falla'):continue
        o=r['o'];(H if o['esc']=='horda' else J)[(o['w'],NIV.index((o['lv'],o['ev'],o['min'])))].append(r['dps'] if o['esc']=='horda' else r['jefe'])
    return {k:(media(H[k]),media(J.get(k,[0]))) for k in H}
def indices(F,ref=None):
    ref=ref or [(st.median([F[k][0] for k in F if k[1]==n]),st.median([F[k][1] for k in F if k[1]==n])) for n in range(4)]
    I={k:(max(h,.1)/ref[k[1]][0])**.65*(max(j,.1)/max(ref[k[1]][1],.1))**.35 for k,(h,j) in F.items()};return I,ref
def lista4(v,d=1.):return list(v) if isinstance(v,list) else [float(v if v is not None else d)]*4
def armas(E,rep):
    nh,nj,vh,vj=rep['armas'];a,b=METAS['armas']['idx']
    for ronda in range(E.setdefault('ronda',{}).get('armas',0),rep['rondas']):
        P=copy.deepcopy(E['nuevo']);I,ref=indices(fuerza(mide(E,P,jobsA(ARMAS,10000*(ronda+1),nh,nj),'armas, ronda %d'%(ronda+1))))
        mal=[k for k in I if fuera(I[k],a*1.05,b*.95)];tabla_armas(E,I,ronda);di('  fuera de meta:',len([k for k in I if fuera(I[k],a,b)]),'de',len(I))
        if not mal:break
        C=copy.deepcopy(P)
        for w,n in mal:
            q=C['armas'].setdefault(w,{});x=I[(w,n)];f=max(1-PASO,min(1+PASO,(1.15 if x>1 else .85)/x));v=lista4(q.get('dmg'));n1=lim(v[n]*f)
            if n1==v[n]:z=lista4(q.get('area'));z[n]=lim(z[n]*(1+(f-1)*.6));q['area']=z
            else:v[n]=n1;q['dmg']=v
        ws=sorted({w for w,_ in mal});Jv=jobsA(ws,10000*(ronda+1)+5000,vh,vj);A,_=indices(fuerza(mide(E,P,Jv,'armas, verificación con el valor de antes')),ref);B,_=indices(fuerza(mide(E,C,Jv,'armas, verificación con el valor nuevo')),ref);ok=0
        for w,n in mal:
            k=(w,n);s=fuera(A[k],a*1.05,b*.95)-fuera(B[k],a*1.05,b*.95);bien=s>.015
            for c in('dmg','area'):
                if c in C['armas'][w]:
                    va=lista4(P['armas'].get(w,{}).get(c));vb=lista4(C['armas'][w][c])
                    if va[n]!=vb[n]:
                        if bien:va[n]=vb[n];E['nuevo']['armas'].setdefault(w,{})[c]=va;E['cambios'].append(['arma',w,n,c,round(I[k],2),round(B[k],2)]);ok+=1
        di('  propuestos',len(mal),'· se quedan',ok);E['ronda']['armas']=ronda+1;guarda(E)
        if not ok:break
def tabla_armas(E,I,r):
    L=['arma        nv1   nv4   nv8   evo']+['%-10s '%w+' '.join('%5.2f'%I.get((w,n),0) for n in range(4)) for w in sorted(ARMAS,key=lambda w:-sum(I.get((w,n),0) for n in range(4)))]
    open(M+'armas_%s_r%d.txt'%(E['id'],r+1),'w').write('\n'.join(L)+'\n');print('\n'.join(L))

# ---------- partidas ----------
def avance(r):
    """qué tan lejos llegó: 1 si ganó; si no, cuenta los minutos y lo que le bajó al jefe"""
    if r.get('won'):return 1.
    b=r.get('boss');return .5+.35*(1-(b.get('q') or 1)) if b else .5*min(1,r.get('t',0)/600)
def certeza(A,B,sube):
    """probabilidad, por remuestreo de pares con la misma semilla, de que B vaya en la dirección buscada"""
    d=[(y-x)*(1 if sube else -1) for x,y in zip(A,B)];z=random.Random(7);n=len(d)
    return sum(sum(z.choice(d) for _ in range(n))>0 for _ in range(2000))/2000
def gana(R):return sum(r.get('won',0) for r in R)/max(1,len(R))
def jobsH(hs,s0,n):return [dict(stage=i%3,hero=h,estilo='azar' if (i//3)%2 else 'rec',sem=s0+i*13) for h in hs for i in range(n)]
def linea(n,R):
    b=[r['boss']['t'] for r in R if r.get('boss') and r['boss'].get('t')];c=[r['t']/60 for r in R if r.get('over')]
    return '%-12s gana %3.0f%% (%d de %d)  cae en el min %4.1f  jefe %4.0f s  dificultad %.2f'%(n,100*gana(R),sum(r.get('won',0) for r in R),len(R),media(c),media(b),media([r.get('ad',0) for r in R]))
def heroes(E,rep):
    n,nv=rep['heroes'];a,b=METAS['heroes']['gana']
    for ronda in range(E.setdefault('ronda',{}).get('heroes',0),rep['rondas']):
        P=copy.deepcopy(E['nuevo']);J=jobsH(HEROES,20000+1000*ronda,n);R=mide(E,P,J,'héroes, ronda %d'%(ronda+1));X={h:[r for r in R if r['o']['hero']==h] for h in HEROES}
        T='\n'.join(linea(NOMH[h],X[h]) for h in HEROES)+'\n'+linea('TODOS',R);open(M+'heroes_%s_r%d.txt'%(E['id'],ronda+1),'w').write(T+'\n');di(T)
        C=copy.deepcopy(P);prop={}
        for h in HEROES:
            g=gana(X[h]);
            if a<=g<=b:continue
            q=C['heroes'].setdefault(h,{});sube=g<a;f=1+min(PASO,abs(g-(a if sube else b))*.4+.04)*(1 if sube else -1);tem=media([r['t'] for r in X[h] if r.get('over')] or [600])<330
            for c in(['hp','dmg'] if sube and (tem or g<.2) else ['dmg']):q[c]=lim(q.get(c,1)*f)
            prop[h]=sube
        if not prop:break
        hs=list(prop);Jv=jobsH(hs,25000+1000*ronda,nv);A=mide(E,P,Jv,'héroes, verificación con el valor de antes');B=mide(E,C,Jv,'héroes, verificación con el valor nuevo');ok=0
        for h in hs:
            x=[r for r in A if r['o']['hero']==h];y=[r for r in B if r['o']['hero']==h];p=certeza([avance(r) for r in x],[avance(r) for r in y],prop[h]);g0,g1=gana(x),gana(y);pasado=(g1>b+.15) if prop[h] else (g1<a-.15)
            gt=gana(X[h]+x);sigue=gt<a if prop[h] else gt>b  # con todas las partidas del valor de antes, ¿de verdad estaba fuera de meta?
            bien=p>=CERTEZA and not pasado and sigue;di('  %-10s %s %s: gana %.0f%% → %.0f%%, certeza %.0f%% → %s'%(NOMH[h],'sube' if prop[h] else 'baja',C['heroes'][h],100*g0,100*g1,100*p,'se queda' if bien else 'se descarta' if sigue else 'se descarta: ya estaba en meta'))
            if bien:
                for c,v in C['heroes'][h].items():
                    if v!=P['heroes'].get(h,{}).get(c,1):E['cambios'].append(['heroe',h,prop[h],c,round(g0,2),round(g1,2)])
                E['nuevo']['heroes'][h]=C['heroes'][h];ok+=1
        E['ronda']['heroes']=ronda+1;guarda(E)
        if not ok:break
def jobsZ(zs,s0,n):
    H=['nova','lupe','volt','xolo','pixa','zafira'];return [dict(stage=ZONAS.index(z),hero=H[i%6],estilo='rec',sem=s0+i*17,**({'S':{'up':{'dmg':2,'hp':2,'spd':1}}} if ZONAS.index(z)>=5 else {})) for z in zs for i in range(n)]
def zonas(E,rep):
    n,nv=rep['zonas'];a,b=METAS['zonas']['gana'];d0,d1=METAS['jefes']['dura']
    for ronda in range(E.setdefault('ronda',{}).get('zonas',0),rep['rondas']):
        P=copy.deepcopy(E['nuevo']);R=mide(E,P,jobsZ(ZONAS_P,30000+1000*ronda,n),'zonas, ronda %d'%(ronda+1));X={z:[r for r in R if ZONAS[r['o']['stage']]==z] for z in ZONAS_P}
        T='\n'.join(linea(z,X[z]) for z in ZONAS_P)+'\n'+linea('TODAS',R);open(M+'zonas_%s_r%d.txt'%(E['id'],ronda+1),'w').write(T+'\n');di(T)
        C=copy.deepcopy(P);prop={}
        for z in ZONAS_P:
            g=gana(X[z]);t=[r['boss']['t'] for r in X[z] if r.get('boss') and r['boss'].get('t')];j=JEFE[z]
            if len(t)>=2 and not d0<=st.median(t)<=d1:q=C['jefes'].setdefault(j,{});q['hp']=lim(q.get('hp',1)*max(1-PASO,min(1+PASO,85/st.median(t))));prop.setdefault(z,{})['jefe']=st.median(t)
            if not a<=g<=b:
                s=1 if g>b else -1;q=C['zonas'].setdefault(z,{});q['hp']=lim(q.get('hp',1)*(1+s*min(PASO,.05+abs(g-(b if s>0 else a))*.2)));prop.setdefault(z,{})['zona']=s<0
        dm=collections.Counter()
        for r in R:
            for k,v in (r.get('dmg') or {}).items():dm[k]+=v
        tot=sum(dm.values()) or 1;di('  de dónde viene el daño:',', '.join('%s %.0f%%'%(k,100*v/tot) for k,v in dm.most_common(6)));abuso=[k for k,v in dm.items() if v/tot>METAS['bichos']['parte'][1] and k in E.get('bugs',[])]
        for k in abuso:q=C['bichos'].setdefault(k,{});q['dmg']=lim(q.get('dmg',1)*(1-PASO*.8))
        if not prop and not abuso:break
        zs=list(prop) or ZONAS_P[:4];Jv=jobsZ(zs,35000+1000*ronda,nv);A=mide(E,P,Jv,'zonas, verificación con el valor de antes');B=mide(E,C,Jv,'zonas, verificación con el valor nuevo');ok=0
        for z in prop:
            x=[r for r in A if ZONAS[r['o']['stage']]==z];y=[r for r in B if ZONAS[r['o']['stage']]==z]
            if 'jefe' in prop[z]:
                tx=[r['boss']['t'] for r in x if r.get('boss') and r['boss'].get('t')];ty=[r['boss']['t'] for r in y if r.get('boss') and r['boss'].get('t')];bien=bool(tx and ty) and fuera(st.median(ty),d0,d1)<fuera(st.median(tx),d0,d1)-.01
                di('  %-20s jefe: %s s → %s s → %s'%(NOMJ[JEFE[z]],round(st.median(tx)) if tx else '-',round(st.median(ty)) if ty else '-','se queda' if bien else 'se descarta'))
                if bien:E['nuevo']['jefes'][JEFE[z]]=C['jefes'][JEFE[z]];E['cambios'].append(['jefe',JEFE[z],C['jefes'][JEFE[z]]['hp']>P['jefes'].get(JEFE[z],{}).get('hp',1),'hp',round(st.median(tx)),round(st.median(ty))]);ok+=1
            if 'zona' in prop[z]:
                f=prop[z]['zona'];p=certeza([avance(r) for r in x],[avance(r) for r in y],f);g1=gana(y);gt=gana(X[z]+x);bien=p>=CERTEZA and (gt<a if f else gt>b) and not ((g1>b+.2) if f else (g1<a-.2));di('  %-20s %s: gana %.0f%% → %.0f%%, certeza %.0f%% → %s'%(NOMZ[z],'más tranquila' if f else 'más brava',100*gana(x),100*g1,100*p,'se queda' if bien else 'se descarta'))
                if bien:E['nuevo']['zonas'][z]=C['zonas'][z];E['cambios'].append(['zona',z,f,'hp',round(gana(x),2),round(g1,2)]);ok+=1
        for k in abuso:
            pa=lambda Q:sum((r.get('dmg') or {}).get(k,0) for r in Q)/max(1,sum(sum((r.get('dmg') or {}).values()) for r in Q))
            if pa(B)<pa(A):E['nuevo']['bichos'][k]=C['bichos'][k];E['cambios'].append(['bicho',k,False,'dmg',round(pa(A),2),round(pa(B),2)]);ok+=1
        E['ronda']['zonas']=ronda+1;guarda(E)
        if not ok:break

# ---------- notas para el jugador y escritura ----------
def tam(r):return 'un poco ' if abs(r-1)<.07 else ''
def notas(E):
    A,B=E['base'],E['nuevo'];N=[]
    for w in ARMAS:
        p,q=A['armas'].get(w,{}),B['armas'].get(w,{});d0,d1=lista4(p.get('dmg')),lista4(q.get('dmg'));z0,z1=lista4(p.get('area')),lista4(q.get('area'))
        S=[i for i in range(4) if d1[i]>d0[i]+.004];J=[i for i in range(4) if d1[i]<d0[i]-.004];mz=media([y/x for x,y in zip(z0,z1)])
        if not S and not J and abs(mz-1)<.004:continue
        cu=lambda L:'' if len(L)>2 else (' ya evolucionada' if L==[3] else ' al empezar' if max(L)<=1 and 0 in L else ' en niveles altos' if min(L)>=2 else ' a media partida')
        fr=[]
        if S:fr.append('pega '+tam(media([d1[i]/d0[i] for i in S]))+'más'+cu(S))
        if J:fr.append('pega '+tam(media([d1[i]/d0[i] for i in J]))+'menos'+cu(J))
        if abs(mz-1)>=.004:fr.append('alcanza '+('más' if mz>1 else 'menos')+' lejos')
        t='ajuste' if S and J else 'sube' if S or (not J and mz>1) else 'baja';por={'sube':'se quedaba atrás de las demás','baja':'iba muy por arriba de las demás','ajuste':'así rinde parejo desde el primer nivel'}[t];s=' y '.join(fr)+': '+por+'.';N.append([t,NOMA[w],s[0].upper()+s[1:]])
    for h in HEROES:
        p,q=A['heroes'].get(h,{}),B['heroes'].get(h,{});fr=[];sg=0
        for c,(mas,men) in {'dmg':('pega','pega'),'hp':('aguanta','aguanta'),'vel':('corre','corre')}.items():
            r=q.get(c,1)/p.get(c,1)
            if abs(r-1)>.004:fr.append('%s %d %% %s'%(mas,round(abs(r-1)*100),'más' if r>1 else 'menos'));sg+=1 if r>1 else -1
        if fr:s=' y '.join(fr)+(': le costaba más que a los demás llegar al jefe.' if sg>0 else ': ganaba con mucha más facilidad que los demás.');N.append(['sube' if sg>0 else 'baja',NOMH[h],s[0].upper()+s[1:]])
    for z in ZONAS:
        r=B['zonas'].get(z,{}).get('hp',1)/A['zonas'].get(z,{}).get('hp',1)
        if abs(r-1)>.004:N.append(['ajuste',NOMZ[z],'Sus bugs aguantan un poco '+('más: se ganaba casi sin querer.' if r>1 else 'menos: casi nadie llegaba al final.')])
        j=JEFE[z];r=B['jefes'].get(j,{}).get('hp',1)/A['jefes'].get(j,{}).get('hp',1)
        if abs(r-1)>.004:N.append(['sube' if r>1 else 'baja',NOMJ[j],'Tiene %d %% %s vida: la pelea %s.'%(round(abs(r-1)*100),'más' if r>1 else 'menos','se acababa demasiado pronto' if r>1 else 'se hacía muy larga')])
    for k in B['bichos']:
        r=B['bichos'][k].get('dmg',1)/A['bichos'].get(k,{}).get('dmg',1)
        if abs(r-1)>.004:N.append(['baja',E.get('nomb',{}).get(k,k.capitalize()),'Pega un poco menos: causaba demasiados de los golpes que recibías.'])
    return N
MES='ene feb mar abr may jun jul ago sep oct nov dic'.split()
def texto(P):
    f=lambda o:json.dumps(o,ensure_ascii=False);s='{"v":%s,"fecha":%s'%(f(P['v']),f(P['fecha']))
    for g in('armas','heroes','bichos','jefes','zonas'):s+=',\n"%s":{'%g+',\n '.join('"%s":%s'%(k,f(v)) for k,v in P[g].items())+'}'
    return s+',\n"notas":[\n'+',\n'.join(' '+f(n) for n in P['notas'])+']}\n'
def escribe(E):
    N=notas(E)
    if not N:di('Nada mejoró de verdad: el parche se queda como está ('+E['base'].get('v','')+').');return
    P=copy.deepcopy(E['nuevo']);v=(str(E['base'].get('v','1.0')).split('.')+['0'])[:2];P['v']='%s.%d'%(v[0],int(v[1])+1);h=datetime.date.today();P['fecha']='%d %s %d'%(h.day,MES[h.month-1],h.year);P['notas']=N;s=texto(P);json.loads(s)
    if ENSAYO:open(M+'parche_ensayo.json','w').write(s);di('Ensayo: parche',P['v'],'en',M+'parche_ensayo.json');return
    json.dump(E['base'],open(M+'historial/parche_%s.json'%E['base'].get('v','x'),'w'),ensure_ascii=False,indent=1);open(PJ,'w').write(s);di('Parche',P['v'],'escrito en',PJ,'·',len(N),'notas')
def main():
    if not ARG or ARG[0] in('-h','--help'):print(__doc__);return
    if ARG[0]=='estado':
        f=M+'estado.json';E=json.load(open(f)) if os.path.exists(f) else None
        print('sin corridas' if not E else json.dumps({k:E[k] for k in('id','modo','partes','hechas','fin','cambios')},ensure_ascii=False,indent=1));return
    partes=['armas','heroes','zonas'] if ARG[0]=='todo' else [ARG[0]]
    if any(p not in('armas','heroes','zonas') for p in partes):sys.exit('Partes: armas, heroes, zonas, todo o estado')
    os.makedirs(M,exist_ok=True);os.nice(15);candado=open('/tmp/balance.lock','w');fcntl.flock(candado,fcntl.LOCK_EX)
    E=estado(partes,'rapido' if '--rapido' in ARG else 'normal');carga(E);rep=REP[E['modo']]
    if 'bugs' not in E:
        import re
        s=open(NEO+'g_core.js').read();E['bugs']=re.findall(r'(\w+):\[[\d.]+,',s[s.index('N.EST={'):s.index('N.STAGES=[')]);x=open(NEO+'g_extra.js').read();E['nomb']=dict(re.findall(r'(\w+):\["([^"]+)","[^"]*"\]',x));guarda(E)
    try:
        for p in E['partes']:
            if p in E['hechas']:continue
            di('== '+p.upper()+' ==');{'armas':armas,'heroes':heroes,'zonas':zonas}[p](E,rep);E['hechas'].append(p);guarda(E);escribe(E)  # lo ganado hasta aquí ya queda en el parche
        E['fin']=True;guarda(E)
    except Pausa:di('Pausa a los %d s. La misma orden sigue donde se quedó.'%(time.time()-T0));sys.exit(3)
if __name__=='__main__':main()
