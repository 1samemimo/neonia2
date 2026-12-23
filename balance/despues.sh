#!/bin/bash
# despues.sh ARCHIVO_JS SUFIJO nombre:trabajos ...
cd /home/claude/work/balance; E=/home/claude/work/balance/$1.js;S=$2;shift 2
for q in "$@";do n=${q%%:*};j=${q##*:}; bash cola2.sh out/$n$S.jsonl $j.json --extra $E > out/$n$S.log 2>&1;done
