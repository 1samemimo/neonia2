#!/bin/bash
# revisa sintaxis, arma en pub2 y captura: ui.sh NOMBRE salida.png "pantallas;;separadas" WxH escala [previo]
cd /home/claude/neonia
for f in g_interfaz g_interfaz2 g_interfaz3 g_interfaz4 g_interfaz5 g_portada g_letrero g_arte_menu g_ui g_menupro g_iconos; do [ -f $f.js ] && { node -e "new Function(require('fs').readFileSync('$f.js','utf8'))" 2>/tmp/ui_err || { echo "MAL $f"; head -4 /tmp/ui_err | cut -c1-200; exit 1; }; }; done
if [ "$1" != "-" ]; then bash /home/claude/tests/haz2.sh $1 | tail -1; fi
N=${1/-/v46d}; [ -z "$2" ] && exit 0
cd /home/claude/tests; timeout 200 python3 -P foto3.py http://127.0.0.1:8768/$N.html "$2" "$3" ${4:-440x900} ${5:-1.25} "${6:-N.S.st.runs=14}" 2>&1 | grep -v "agent-proxy\|^- \|^If a\|^Allowed\|^Use the\|Canvas2D" | tail -5
