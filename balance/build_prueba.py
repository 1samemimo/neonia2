import os
import sys
src=open('neonia2.src.html').read()
import os
SKIPM=os.environ.get("SKIPM","").split(",")
SN=os.environ.get("NEO_SNAP","")
def _s(f):
    q=os.path.join(SN,f)
    return q if SN and os.path.exists(q) else f
js="".join(open(_s(f)).read()+"\n" for f in [f for f in ['px.js','chars.js','enemies.js','enemies2.js','stages.js','sfx.js','g_core.js','g_map.js','g_maps.js','g_maps2.js','g_play.js','g_ai.js','g_boss.js','g_secret.js','g_secret2.js','g_secret3.js','g_fx.js','g_life.js','g_net.js','g_extra.js','g_arms.js','g_fusion.js','g_ui.js','g_ui2.js','g_shop.js','g_gacha.js','g_gacha2.js','g_cloud.js','g_look.js','g_world.js','g_ground.js','g_big.js','g_tone.js','g_atmo.js','g_luz.js','g_spra.js','g_spr.js','g_title.js','g_music.js','g_musica2.js','g_anim.js','g_ai2.js','g_story.js','g_feel.js','g_city.js','g_events.js','g_prog.js','g_boss2.js','g_saul.js','g_foes.js','g_more.js','g_loteria.js','g_polish.js','g_firmas.js','g_resume.js','g_tianguis.js','g_familias.js','g_resumen.js','g_ofrenda.js','g_maestria.js','g_gacha3.js','g_evo2.js','g_album.js','g_pausa.js','g_share.js','g_novedades.js','g_voz.js','g_taller2.js','g_coop2.js','g_emotes.js','g_shared.js','g_sala.js','g_jefes_amigos.js','g_jefes2.js','g_arte_heroes.js','g_texturas.js','g_mascotas.js','g_arq.js','g_muros.js','g_utileria.js','g_iconos.js','g_arte_jefes.js','g_arte_jefes3.js','g_arte_jefes4.js','g_arte_amigos.js','g_arte_enemigos.js','g_arte_menu.js','g_motor.js','g_acabado.js','g_cartas.js','g_vfx.js','g_almas.js','g_calles.js','g_vida.js','g_peleas.js','g_esbirros.js','g_arenas.js','g_peso.js','g_vivo.js','g_emotes2.js','g_cine.js','g_llegada.js','g_cine_jefes.js','g_ambiente.js','g_ritmo.js','g_talentos.js','g_lore.js','g_fotos.js','g_inicio.js','g_siguiente.js','g_gente.js','g_posadas.js','g_historias_txt.js','g_historias.js','g_menuadapt.js','g_menupro.js','g_grafica.js','g_balance.js','g_parche.js','g_pruebas.js','g_zona_cine.js'] if f not in SKIPM])
js=js.replace("/* NEONIA · Balance y cerebro","N.PARCHE="+open('parche.json').read().strip()+";\n/* NEONIA · Balance y cerebro",1)
import glob
vozs=sorted(os.path.basename(x)[:-4] for x in glob.glob("voz/*.mp3"))
js=js.replace("/* NEONIA · VOCES:","N.VOZ_IDS="+repr(vozs).replace("'",'"')+";\n/* NEONIA · VOCES:",1)
import json
js=js.replace('/* NEONIA · Balance y cerebro','N.PARCHE='+json.dumps(json.load(open(_s('parche.json'))),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n/* NEONIA · Balance y cerebro',1)
imgs='N.SEC.IMG_POMEO="'+open('pomeo.b64').read().strip()+'";N.SEC.IMG_PAPITAS="'+open('pusheen.b64').read().strip()+'";\n'
js=js.replace('/* NEONIA 2 · pantallas, menús',imgs+'/* NEONIA 2 · pantallas, menús',1)
import base64
ff=''.join("@font-face{font-family:'Pixelify Sans';font-style:normal;font-display:swap;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2')}"%(w,base64.b64encode(open('fonts/pixelify-sans-latin-%s-normal.woff2'%w,'rb').read()).decode()) for w in ('400','600','700'))
src=src.replace('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/pixelify-sans@5/index.css">','').replace('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/pixelify-sans@5/700.css">','')
ff+=''.join("@font-face{font-family:'NeoNum';font-style:normal;font-display:swap;font-weight:%s;unicode-range:U+0030-0039;src:url(data:font/woff2;base64,%s) format('woff2')}"%(w,base64.b64encode(open('fonts/silkscreen-latin-%s-normal.woff2'%w,'rb').read()).decode()) for w in ('400','700'))
src=src.replace('<style>','<style>'+ff,1)
out=src.replace('<!--JS-->','<script>\n'+js+'</script>')
open(os.environ.get('NEO_OUT','/mnt/user-data/outputs/neonia2.html'),'w').write(out)
print(len(out))
