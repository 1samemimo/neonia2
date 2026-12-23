import json,sys
W="estrella llave niebla cursor yoyo monedas nitro error bajo aerosol chancla aullido zarpazo papas rayo disco dron petardo sombrero lazo maraca chile".split()
L=[(1,0,1),(4,0,3),(8,0,6),(8,1,8.5)]
R=int(sys.argv[2]) if len(sys.argv)>2 else 6
J=[]
for s in range(1,R+1):
    for lv,ev,mi in L:
        for w in W:
            J.append(dict(modo='arma',w=w,lv=lv,ev=ev,min=mi,sem=100*s+lv+ev,esc='horda'))
            if s<=max(2,R//2): J.append(dict(modo='arma',w=w,lv=lv,ev=ev,min=mi,sem=100*s+lv+ev,esc='jefe',dur=25))
json.dump(J,open(sys.argv[1],'w'));print(len(J))
