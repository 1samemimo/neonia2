#!/bin/bash
# cola.sh salida.jsonl trabajos.json [extras de sim.py]: repite hasta terminar, prioridad baja, un proceso a la vez
cd /home/claude/work/balance
echo $$ > /home/claude/work/balance/cola.pid
O=$1;J=$2;shift 2
for i in $(seq 1 200);do
 R=$(flock /tmp/balance.lock nice -n 15 timeout 400 python3 -P sim.py $O $J --seg 100 "$@" 2>&1)
 echo "$R" | tail -3
 echo "$R" | grep -q "^faltan 0 de" && break
 sleep 1
done
echo TERMINADO $O
