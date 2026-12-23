import asyncio,sys,collections,re
from playwright.async_api import async_playwright
async def main():
    U=sys.argv[1];src=open(U).read().split('\n');mod={};cur='?'
    for i,l in enumerate(src):
        m=re.match(r'^/\* ?NEONIA[^a-zA-Z0-9]*(.{0,34})',l)
        if m:cur=m.group(1)
        mod[i]=cur
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True);pg=await c.new_page();await pg.add_init_script("window.__NO_DIRECTO=1;window.__NEO_BROKERS=[];window.__NEO_RELAYS=[]")
        s=await c.new_cdp_session(pg);await s.send('Emulation.setCPUThrottlingRate',{'rate':4});await pg.goto('file://'+U);await pg.wait_for_timeout(1200);await s.send('Profiler.enable');await s.send('Profiler.start');await pg.wait_for_timeout(4000);P=(await s.send('Profiler.stop'))['profile']
        N={n['id']:n for n in P['nodes']};par={ch:n['id'] for n in P['nodes'] for ch in n.get('children',[])};tot=collections.Counter();T=len(P['samples'])
        for i,k in collections.Counter(P['samples']).items():
            seen=set();j=i
            while True:
                f=N[j]['callFrame'];x=f"{f['functionName'] or '(anon)'} @{mod.get(f['lineNumber'],'-')}:{f['lineNumber']+1}"
                if x not in seen:seen.add(x);tot[x]+=k
                if j not in par:break
                j=par[j]
        [print(f'{100*v/T:5.1f}%  {k}') for k,v in tot.most_common(26)];await b.close()
asyncio.run(main())
