#!/bin/bash
# detiene el motor (solo por su PID guardado y sus hijos); lo ya medido no se pierde
cd /home/claude/work/balance; P=$(cat motor.pid 2>/dev/null) || { echo "no hay motor corriendo";exit 0; }
hijos(){ local c; for c in $(ps -o pid= --ppid $1);do hijos $c;echo $c;done; }
[ "$(readlink /proc/$P/cwd 2>/dev/null)" = "$PWD" ] && { L=$(hijos $P);kill $P $L 2>/dev/null;echo "alto $P" $L; }; rm -f motor.pid
