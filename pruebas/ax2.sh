cd /home/claude/tests
for z in 1 5 9 3 12 2; do echo "== zona $z"; timeout 240 nice -n 10 python3 -P ax.py http://127.0.0.1:8768/v53a.html $z 2>&1 | grep -v agent-proxy | grep "ERR\|\[\[" | cut -c1-900; done; echo LISTO
