# Edición para internet: neonia2.html + salas P2P (Trystero) -> neonia2_web.html
import subprocess,re
subprocess.run(['python3','build2.py'],check=True,cwd='/home/claude/neonia')
src=open('/mnt/user-data/outputs/neonia2.html').read()
tr=open('/home/claude/neonia/vendor_tryst.js').read().replace('</script','<\\/script')
web=open('/home/claude/neonia/g_red.js').read()+'\n'+open('/home/claude/neonia/g_web.js').read()+'\n'+open('/home/claude/neonia/g_sala2.js').read()
firma=open('/home/claude/neonia/vendor_firma.js').read().replace('</script','<\\/script')
perfil=open('/home/claude/neonia/g_perfil.js').read()+'\n'+open('/home/claude/neonia/g_tabla.js').read()+'\n'+open('/home/claude/neonia/g_cuenta.js').read()+'\n'+open('/home/claude/neonia/g_capsulas.js').read()+''.join('\n'+open('/home/claude/neonia/'+f).read() for f in ('g_interfaz.js','g_interfaz2.js','g_portada.js','g_interfaz3.js','g_interfaz4.js','g_interfaz5.js','g_interfaz6.js'))
_tf=lambda t:re.sub(r'(font(?:-family)?:[^;"\'}`]*?)(?:Inter,)?system-ui(?:,-apple-system)?(?:,sans-serif)?(?![^{]*letraF)',r'\1var(--tf)',t)
web=_tf(web);k=perfil.index('NEONIA · INTERFAZ 2.0');perfil=_tf(perfil[:k])+perfil[k:]
i=src.index('<script>\n')
j=src.rindex('</script>')
out=src[:i]+'<script>'+tr+'</script>\n'+'<script>'+firma+'</script>\n'+src[i:j]+'\n'+web+'\n'+perfil+'\n'+src[j:]
out=out.replace('<title>NEONIA</title>','<title>NEONIA</title>',1)
import hashlib
ver=hashlib.sha256(out.encode()).hexdigest()[:10]
out=out.replace('<script>','<script>window.NEO_BUILD="'+ver+'";</script>\n<script>',1)
open('/mnt/user-data/outputs/neonia2_web.html','w').write(out)
open('/mnt/user-data/outputs/version.txt','w').write(ver)
print(len(out))
