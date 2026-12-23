#!/bin/bash
cd /home/claude/work/balance; echo $$ > cola.pid
for q in "nov0 jN" "her0 jH" "pas0 jP" "mun0 jM";do set -- $q; bash cola2.sh out/$1.jsonl $2.json > out/$1.log 2>&1;done
