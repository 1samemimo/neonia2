# NEONIA · guía para seguir trabajando el juego

Survivors-like cyberpunk-mexicano en un solo archivo HTML5 (canvas, JS sin librerías). Dueño y director: Samuel. Juego y plática en español de México.
Se juega en https://1samemimo.github.io/neonia2/ (rama `main` = lo publicado; rama `taller` = todo el código fuente y estas notas).

## Lee primero, en este orden
1. `BIBLIA.md`: historia, personajes, actos, jefe final y cómo se escribe. Manda sobre cualquier texto.
2. `PENDIENTES.md`: lo que pidió Samuel, con sus palabras y en orden. Lo nuevo va al final. Nada se borra sin marcarlo.
3. `NIVELES.md` (si existe): ficha y calificación de cada nivel.
4. `ART.md` y `STUDIO.md`: estándar de dibujo. El nivel a igualar es Nova.

## Cómo está hecho
- Módulos `g_*.js`, cada uno un IIFE que cuelga cosas de `N`. El orden vive en `build2.py`. Lo de internet (salas, perfiles, cápsulas) se agrega en `build_web.py`.
- Los módulos nuevos envuelven funciones de los viejos (`var o=N.update;N.update=function(){…}`). Un módulo nuevo = un archivo nuevo.
- Todo se dibuja con código: `px.js` (motor de sprites), `g_iconos.js` (íconos), `g_vfx.js` (efectos). Nada de imágenes estiradas: cada tamaño se dibuja nativo.
- Balance: los números viven en `parche.json`, no en el código.

## Armar, probar y publicar
- Armar: `python3 build2.py` (juego solo) o `python3 build_web.py` (con internet).
- Probar antes de publicar: partida completa ganada en celular simulado, tres jugadores en la misma partida, motor de Safari, todas las pantallas del menú en 390, 360, acostado y escritorio. Cero errores en consola.
- Publicar: `./publish_site.sh "qué cambió"` y respaldo con `./respalda.sh "qué cambió"`. Guardar copia de cada versión.
- En el juego, Opciones → Medidor de rendimiento muestra cuadros por segundo reales en el aparato.

## Reglas que no se rompen
- Nada que cueste dinero. Nunca pedir ni guardar claves.
- Sin personajes, marcas ni canciones con derechos. Los personajes inspirados en amigos llevan solo su forma de hablar, nunca datos privados ni fotos.
- Que nada se vea 3D, ni hecho por IA, ni acartonado. Que se entienda en un teléfono.
- Dificultad adaptativa única. Sin dinero real en la tienda.
- Pomeo y Papitas se quedan.
