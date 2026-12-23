#!/bin/bash
# compila el código actual y agrega parche.json + g_balance.js al final (como quedará integrado)
cd /home/claude/neonia && SKIPM=g_balance.js NEO_OUT=/home/claude/work/balance/f0.html nice -n 15 python3 build2.py && python3 - <<'P'
import json
s=open('/home/claude/work/balance/f0.html').read();b=open('/home/claude/neonia/g_balance.js').read();P=json.load(open('/home/claude/neonia/parche.json'))
i=s.rindex('</script>');o=s[:i]+'N.PARCHE='+json.dumps(P,ensure_ascii=False)+';\n'+b+'\n'+s[i:]
open('/home/claude/work/balance/fin.html','w').write(o);print('fin.html',len(o),'parche',P['v'])
P
