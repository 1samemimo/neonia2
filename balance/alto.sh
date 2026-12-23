#!/bin/bash
# alto.sh NOMBRE: detiene solo MI cola "bash cola2.sh out/NOMBRE.jsonl", por PID y con sus hijos
D=/home/claude/work/balance; hijos(){ local c; for c in $(ps -o pid= --ppid $1);do hijos $c;echo $c;done; }
for p in $(pgrep -f "^bash cola2.sh out/$1.jsonl");do [ "$(readlink /proc/$p/cwd 2>/dev/null)" = "$D" ] && { L=$(hijos $p);kill $p $L 2>/dev/null;echo "alto $p" $L; };done
