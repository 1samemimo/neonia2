import re
import os
import sys
src=open('neonia2.src.html').read()
import os
SKIPM=os.environ.get("SKIPM","").split(",")
SN=os.environ.get("NEO_SNAP","")
def _s(f):
    q=os.path.join(SN,f)
    return q if SN and os.path.exists(q) else f
js="".join(open(_s(f)).read()+"\n" for f in [f for f in ['px.js','chars.js','enemies.js','enemies2.js','stages.js','sfx.js','g_core.js','g_map.js','g_maps.js','g_maps2.js','g_play.js','g_ai.js','g_boss.js','g_secret.js','g_secret2.js','g_secret3.js','g_fx.js','g_life.js','g_net.js','g_extra.js','g_arms.js','g_fusion.js','g_ui.js','g_ui2.js','g_shop.js','g_gacha.js','g_gacha2.js','g_cloud.js','g_look.js','g_world.js','g_ground.js','g_big.js','g_tone.js','g_atmo.js','g_luz.js','g_spra.js','g_spr.js','g_title.js','g_music.js','g_musica2.js','g_anim.js','g_ai2.js','g_story.js','g_feel.js','g_city.js','g_events.js','g_prog.js','g_boss2.js','g_saul.js','g_foes.js','g_more.js','g_loteria.js','g_polish.js','g_firmas.js','g_resume.js','g_tianguis.js','g_familias.js','g_resumen.js','g_ofrenda.js','g_maestria.js','g_gacha3.js','g_evo2.js','g_album.js','g_pausa.js','g_share.js','g_novedades.js','g_voz.js','g_taller2.js','g_coop2.js','g_emotes.js','g_shared.js','g_sala.js','g_jefes_amigos.js','g_jefes2.js','g_arte_heroes.js','g_texturas.js','g_mascotas.js','g_arq.js','g_muros.js','g_utileria.js','g_iconos.js','g_arte_jefes.js','g_arte_jefes3.js','g_arte_jefes4.js','g_arte_amigos.js','g_arte_enemigos.js','g_bichos.js','g_letrero.js','g_arte_menu.js','g_motor.js','g_acabado.js','g_cartas.js','g_vfx.js','g_almas.js','g_calles.js','g_vida.js','g_peleas.js','g_esbirros.js','g_arenas.js','g_peso.js','g_vivo.js','g_emotes2.js','g_cine.js','g_llegada.js','g_cine_jefes.js','g_ambiente.js','g_musica3.js','g_ritmo.js','g_talentos.js','g_lore.js','g_fotos.js','g_inicio.js','g_siguiente.js','g_gente.js','g_posadas.js','g_historias_txt.js','g_historias.js','g_encargos.js','g_foto.js','g_menuadapt.js','g_menupro.js','g_grafica.js','g_armas2.js','g_armas2_ico.js','g_balance.js','g_parche.js','g_alhilo.js','g_amigos3.js','g_rescate.js','g_hojas.js','g_esbirros2.js','g_trajes.js','g_pruebas.js','g_zona_cine.js','g_zona_volcan.js','g_zona_central.js','g_central_bugs.js','g_central_mini.js','g_central_textos.js','g_hojas_zona.js','g_contratos.js','g_ruedo.js','g_escenarios.js','g_escenarios2.js','g_escenarios3.js','g_escenarios4.js','g_escenarios5.js','g_central_jefa.js','g_camara.js','g_claro.js','g_golpe.js','g_dificultad.js','g_llamada.js','g_reglas_arte.js','g_reglas.js','g_rosca.js','g_estelar.js','g_pulido.js','g_trajes2.js','g_compas.js','g_compas_arte.js','g_finales.js','g_animo.js','g_cofre.js'] if f not in SKIPM])
import glob
vozs=sorted(os.path.basename(x)[:-4] for x in glob.glob("voz/*.mp3"))
js=js.replace("/* NEONIA · VOCES:","N.VOZ_IDS="+repr(vozs).replace("'",'"')+";\n/* NEONIA · VOCES:",1)
import json
import glob as _gl
import hashlib as _hl,os as _os
_dh=open('/home/claude/neonia/arte/datos.json').read() if _os.path.exists('/home/claude/neonia/arte/datos.json') else '{}'
# solo salen los jefes ya terminados (arte/listos.json); NEO_TODO=1 los mete todos para probar
_ls=json.load(open('/home/claude/neonia/arte/listos.json')) if _os.path.exists('/home/claude/neonia/arte/listos.json') else []
_dh=_dh if _os.environ.get('NEO_TODO') else json.dumps({k:v for k,v in json.loads(_dh).items() if k in _ls},separators=(',',':'))
_hv=_hl.md5(_dh.encode()+b''.join(str(_os.path.getsize(f)).encode() for f in sorted(_gl.glob('/home/claude/neonia/arte/*.webp')))).hexdigest()[:8]
_eb=open('/home/claude/neonia/arte/esb.json').read() if _os.path.exists('/home/claude/neonia/arte/esb.json') else 'null'
js=js.replace('/* NEONIA · ESBIRROS DE LOS JEFES AMIGOS','N.ESB_D='+_eb+';\n/* NEONIA · ESBIRROS DE LOS JEFES AMIGOS',1)
_bj=open('/home/claude/neonia/arte/bichos_j.json').read() if _os.path.exists('/home/claude/neonia/arte/bichos_j.json') else 'null'
_bv=_hl.md5(open('/home/claude/neonia/arte/bichos.webp','rb').read()).hexdigest()[:8] if _os.path.exists('/home/claude/neonia/arte/bichos.webp') else ''
js=js.replace('/* NEONIA · BICHOS EN HOJA','N.BICHO='+_bj+';N.BICHO_V="'+_bv+'";\n/* NEONIA · BICHOS EN HOJA',1)
_em=json.load(open('/home/claude/neonia/arte/empalmes.json')) if _os.path.exists('/home/claude/neonia/arte/empalmes.json') else {}
_em=json.dumps({k:v for k,v in _em.items() if k in _ls},separators=(',',':'))
js=js.replace('/* NEONIA · HOJAS: los jefes','N.HOJA='+_dh+';N.HOJA_V="'+_hv+'";N.EMPALME='+_em+';\n/* NEONIA · HOJAS: los jefes',1)
_pv=json.load(open(_s('parche.json')))['v'];PANT=[{k:q[k] for k in('v','fecha','notas')} for q in sorted((json.load(open(f)) for f in _gl.glob('/home/claude/neonia/parches/parche_*.json')),key=lambda q:q['v'],reverse=True) if q['v']!=_pv]
js=js.replace('/* NEONIA · Balance y cerebro','N.PARCHE='+json.dumps(json.load(open(_s('parche.json'))),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';N.PARCHES='+json.dumps(PANT,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n/* NEONIA · Balance y cerebro',1)
imgs='N.SEC.IMG_POMEO="'+open('pomeo.b64').read().strip()+'";N.SEC.IMG_PAPITAS="'+open('pusheen.b64').read().strip()+'";\n'
js=js.replace('/* NEONIA 2 · pantallas, menús',imgs+'/* NEONIA 2 · pantallas, menús',1)
import base64
_neo=lambda n:base64.b64encode(open('fonts/neo/neonia-%s.woff2'%n,'rb').read()).decode()
ff=''.join("@font-face{font-family:'%s';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,%s) format('woff2')}"%(f,_neo(n)) for f,n in (('Neonia Texto','texto'),('Neonia Boton','boton'),('Neonia Titulo','titulo')))
src=src.replace('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/pixelify-sans@5/index.css">','').replace('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/pixelify-sans@5/700.css">','')
src=src.replace('<style>','<style>'+ff,1)
js=re.sub(r'(font:[^;"\'}`]*?)(?:Inter,)?system-ui(?:,sans-serif)?',r'\1var(--tf)',js);js=js.replace("'Pixelify Sans'","'Neonia Boton'")
src=re.sub(r'(font(?:-family)?:[^;"\'}`]*?)(?:Inter,)?system-ui(?:,-apple-system)?(?:,sans-serif)?',r'\1var(--tf)',src).replace('"NeoNum","Pixelify Sans",var(--tf)','"Neonia Boton",system-ui,sans-serif').replace('"NeoNum","Pixelify Sans",system-ui','"Neonia Boton",system-ui')
out=src.replace('<!--JS-->','<script>\n'+js+'</script>')
open(os.environ.get('NEO_OUT','/mnt/user-data/outputs/neonia2.html'),'w').write(out)
print(len(out))
