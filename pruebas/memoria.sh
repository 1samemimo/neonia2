cd /home/claude/tests
for z in $1; do echo "== zona $z $(date +%H:%M)"; (timeout 420 nice -n 5 python3 -P fallas.py http://127.0.0.1:8768/v54m.html $z > /tmp/mem_z.txt 2>&1 &) ; sleep 6
 for i in $(seq 1 42); do sleep 10; r=$(ps aux --sort=-rss | grep "type=renderer" | grep -v grep | head -1 | awk '{print int($6/1024)}'); printf "%s " "$r"; pgrep -f "fallas.py http" >/dev/null || break; done; echo; grep "FALLAS\|crashed\|^X\|ERR" /tmp/mem_z.txt | head -3 | cut -c1-2200; done; echo LISTO
