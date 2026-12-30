# lo que aún no se publica se queda fuera
cd /home/claude/neonia && SKIPM=g_zona_central.js,g_central_bugs.js,g_central_mini.js,g_central_jefa.js,g_central_textos.js python3 build_web.py | tail -1 && cp /mnt/user-data/outputs/neonia2_web.html /home/claude/work/pub/$1.html && cp /mnt/user-data/outputs/version.txt /home/claude/work/pub/version.txt
