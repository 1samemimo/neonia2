#!/bin/bash
cd /home/claude/work/balance; O=out/verif2.txt; : > $O
echo "== partida completa" >> $O; timeout 200 nice -n 5 python3 -P verif.py 0 nova 2>&1 | cut -c1-420 >> $O
echo "== jefes amigos" >> $O; timeout 150 nice -n 5 python3 -P t7a_bal.py >> $O 2>&1
echo "== minijefes" >> $O; NEO=file:///home/claude/work/balance/fin.html timeout 150 nice -n 5 python3 -P t112a_bal.py >> $O 2>&1
echo "== FIN" >> $O
