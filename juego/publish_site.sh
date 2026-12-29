#!/bin/bash
# Reconstruye la edición web y la sube a GitHub Pages (1samemimo/neonia2)
set -e
cd /home/claude/neonia && ./deploy_site.sh >/dev/null
sed -i 's#\*\*Jugar:\*\* abre la página de GitHub Pages de este repositorio.#**Jugar:** https://1samemimo.github.io/neonia2/#' /home/claude/neonia2/README.md 2>/dev/null || true
cp -a site/index.html site/version.txt site/sw.js site/manifest.webmanifest site/icon-192.png site/icon-512.png site/portada.png site/.nojekyll /home/claude/neonia2/
mkdir -p /home/claude/neonia2/voz && rsync -a --delete /home/claude/neonia/voz/ /home/claude/neonia2/voz/ 2>/dev/null || cp -a /home/claude/neonia/voz/. /home/claude/neonia2/voz/
mkdir -p /home/claude/neonia2/arte && cp -a /home/claude/neonia/arte/esb.webp /home/claude/neonia2/arte/; [ -f /home/claude/neonia/arte/bichos.webp ] && cp -a /home/claude/neonia/arte/bichos.webp /home/claude/neonia2/arte/
# de los jefes solo se suben las hojas de los que ya están terminados (arte/listos.json)
for j in $(python3 -I -c "import json;print(' '.join(json.load(open('/home/claude/neonia/arte/listos.json'))))"); do cp -a /home/claude/neonia/arte/$j[123]_*.webp /home/claude/neonia2/arte/; done
cd /home/claude/neonia2 && git add -A
if git diff --cached --quiet; then echo "sin cambios"; exit 0; fi
git -c user.name="1samemimo" -c user.email="1samemimo@users.noreply.github.com" commit -qm "${1:-Actualización de NEONIA 2}"
git -c push.negotiate=true push origin main 2>&1 | tail -1
