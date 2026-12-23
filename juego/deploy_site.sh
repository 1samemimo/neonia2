#!/bin/sh
# Prepara site/ (GitHub Pages): edición para internet + app instalable (manifest, ícono, modo sin internet)
set -e
cd /home/claude/neonia
[ -n "$WEB" ] || python3 build_web.py >/dev/null
python3 - <<'PY'
import os
s=open(os.environ.get('WEB') or '/mnt/user-data/outputs/neonia2_web.html').read()
head='<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#160a30"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="NEONIA"><meta name="description" content="Sobrevive a la noche del Apagón, solo o con tus cuates. Juego gratis en pixel art, cyberpunk mexicano, para celular y compu."><meta property="og:type" content="website"><meta property="og:site_name" content="NEONIA"><meta property="og:title" content="NEONIA · sobrevive a la noche del Apagón"><meta property="og:description" content="Gratis, sin instalar. Solo o hasta 4 amigos, en celular o compu."><meta property="og:url" content="https://1samemimo.github.io/neonia2/"><meta property="og:image" content="https://1samemimo.github.io/neonia2/portada.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="es_MX"><meta name="twitter:card" content="summary_large_image">'
s=s.replace('</head>',head+'</head>',1)
s=s.replace('</body>','<script>if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})</script></body>',1)
open('/home/claude/neonia/site/index.html','w').write(s)
import re
m=re.search(r'NEO_BUILD="([a-z0-9]+)"',s)
open('/home/claude/neonia/site/version.txt','w').write(m.group(1) if m else 'x')
PY
ls site
