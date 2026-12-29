cd /home/claude/tests
for z in 1 1 4 6 7 8 10 11 12 13 14 18 19 0 2; do echo "== zona $z $(date +%H:%M)"; timeout 400 nice -n 12 python3 -P fallas.py http://127.0.0.1:8768/v54a.html $z 2>&1 | grep -v agent-proxy | cut -c1-2600; done; echo LISTO
