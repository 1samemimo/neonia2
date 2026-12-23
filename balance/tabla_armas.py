import json,sys,collections,statistics as st
D=collections.defaultdict(lambda:collections.defaultdict(list))
for f in sys.argv[1].split(','):
    for l in open(f):
        r=json.loads(l);o=r['o'];k=(o['lv'],o['ev'])
        if o['esc']=='horda':D[k][o['w']].append(('h',r['dps'],r['bm'],r['golpes']))
        else:D[k][o['w']].append(('j',r['jefe'],0,0))
def m(L):return st.mean(L) if L else 0
T={}
for k in sorted(D):
    for w in D[k]:
        L=D[k][w];h=[x[1] for x in L if x[0]=='h'];j=[x[1] for x in L if x[0]=='j'];T[(k,w)]=(m(h),m(j),m([x[2] for x in L if x[0]=='h']),m([x[3] for x in L if x[0]=='h']),len(h),(st.stdev(h)/len(h)**.5/m(h)*100 if len(h)>1 and m(h) else 0))
ws=sorted({w for _,w in T});ks=sorted(D)
med={k:(st.median([T[(k,w)][0] for w in ws if (k,w) in T]),st.median([T[(k,w)][1] for w in ws if (k,w) in T])) for k in ks}
print('medianas (horda, jefe) por nivel:',{str(k):(round(a,1),round(b,1)) for k,(a,b) in med.items()})
I={}
for k in ks:
    for w in ws:
        if (k,w) in T:
            h,j=T[(k,w)][:2];I[(k,w)]=((max(h,.1)/med[k][0])**.65*(max(j,.1)/max(med[k][1],.1))**.35)
for k in ks:
    mm=st.median([I[(k,w)] for w in ws if (k,w) in I])
    for w in ws:
        if (k,w) in I:I[(k,w)]/=mm
print('%-10s'%'arma'+''.join('| nv%d%s  idx  hor  jef gol ±%% '%(k[0],'*' if k[1] else ' ') for k in ks))
for w in sorted(ws,key=lambda w:-sum(I.get((k,w),1) for k in ks)):
    s='%-10s'%w
    for k in ks:
        if (k,w) in T:
            t=T[(k,w)];i=I[(k,w)];s+='| %5.2f%s %5.0f%5.0f %3.0f %3.0f '%(i,'!' if i<.7 or i>1.4 else ' ',t[0],t[1],t[3],t[5])
        else:s+='|'+' '*28
    print(s)
json.dump({w:[round(I.get((k,w),0),3) for k in ks] for w in ws},open(sys.argv[1].split(',')[0].replace('.jsonl','_idx.json'),'w'))
json.dump({w:[round(T[(k,w)][1],1) if (k,w) in T else 0 for k in ks] for w in ws},open(sys.argv[1].split(',')[0].replace('.jsonl','_jefe.json'),'w'))
