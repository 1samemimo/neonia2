#!/bin/bash
cd /home/claude/work/balance; O=out/verif.txt; : > $O
echo "== partida completa" >> $O; timeout 280 nice -n 5 python3 -P verif.py 0 nova >> $O 2>&1
echo "== jefes amigos" >> $O; timeout 200 nice -n 5 python3 -P t7a_bal.py >> $O 2>&1
echo "== minijefes" >> $O; NEO=file:///home/claude/work/balance/fin.html timeout 200 nice -n 5 python3 -P t112a_bal.py >> $O 2>&1
echo "== dos jugadores" >> $O; timeout 200 nice -n 5 python3 -P mp_bal.py 0,0:megaEmb >> $O 2>&1
echo "== cerebro" >> $O; timeout 100 nice -n 5 python3 -P prueba2.py --html /home/claude/work/balance/fin.html >> $O 2>&1
echo "== costo" >> $O; timeout 100 nice -n 5 python3 -P costo.py --html /home/claude/work/balance/f0.html --extra /home/claude/neonia/g_balance.js >> $O 2>&1
echo "== FIN" >> $O
