#!/bin/bash
# ronda completa de una versión: bash ronda.sh vNN
V=$1; O=/tmp/ronda_$V; mkdir -p "$O"; cd /home/claude/tests
cp /home/claude/work/pub/$V.html /home/claude/work/pub/web2.html
NEO=http://127.0.0.1:8767/$V.html timeout 420 python3 -P t3a.py 844 390 ${V}h 1 > "$O/t3a.txt" 2>&1
timeout 300 python3 -P red2.py > "$O/red.txt" 2>&1
timeout 280 flock /tmp/safari.lock python3 -P safj.py http://127.0.0.1:8767/$V.html 1 "$O/safj.png" > "$O/saf.txt" 2>&1
echo fin > "$O/fin.txt"
