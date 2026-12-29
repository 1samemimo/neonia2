#!/bin/bash
# Guarda el código en curso en la rama "taller" del repositorio (la página que se juega es la rama main y no cambia).
# No sube notas personales (PENDIENTES, encargos), chats, capturas ni archivos temporales.
set -e
R=/home/claude/neonia2; W=/home/claude/neonia2_taller
if [ ! -d $W ]; then
  if git -C $R ls-remote --exit-code origin taller >/dev/null 2>&1; then git -C $R fetch -q origin taller:taller 2>/dev/null || true; git -C $R worktree add -q $W taller; else git -C $R worktree add -q --orphan -b taller $W; fi
fi
rm -rf $W/juego $W/jefes $W/balance $W/pruebas; mkdir -p $W/juego/fonts $W/juego/arte $W/jefes $W/bichos $W/menu $W/balance $W/pruebas
copia(){ local de=$1 a=$2; shift 2; for e in "$@"; do find "$de" -maxdepth 1 -type f -name "*.$e" -exec cp {} "$a/" \;; done; }
copia /home/claude/neonia $W/juego js py sh css json b64 webmanifest
cp /home/claude/neonia/fonts/*.woff2 $W/juego/fonts/ 2>/dev/null || true
cp /home/claude/neonia/arte/*.json /home/claude/neonia/arte/esb.webp $W/juego/arte/
copia /home/claude/work/jefes2 $W/jefes js py
copia /home/claude/work/bichos2 $W/bichos js py
copia /home/claude/work/menu $W/menu py
copia /home/claude/work/balance $W/balance js py sh
copia /home/claude/tests $W/pruebas py sh
for m in CLAUDE.md MOTOR_ANIMACION.md; do [ -f /home/claude/neonia/$m ] && cp /home/claude/neonia/$m $W/$m; done
[ -f /home/claude/work/LISTA.md ] && cp /home/claude/work/LISTA.md $W/LISTA.md
# nada que parezca llave
if grep -rIlE "ghp_[A-Za-z0-9]{20}|github_pat_[A-Za-z0-9_]{20}|BEGIN [A-Z ]*PRIVATE KEY|sk-[A-Za-z0-9]{24}" $W --exclude-dir=.git --exclude=respalda.sh; then echo "PARO: hay algo que parece una llave"; exit 1; fi
cd $W && git add -A
if git diff --cached --quiet; then echo "respaldo sin cambios"; exit 0; fi
git -c user.name="1samemimo" -c user.email="1samemimo@users.noreply.github.com" commit -qm "${1:-Respaldo del taller}"
git push origin taller 2>&1 | tail -1
