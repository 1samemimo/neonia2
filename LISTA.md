# NEONIA · en qué va (28 dic 2026, 22:00)

La página que se juega está en la rama `main` (versión 47). Esta rama (`taller`) guarda el código en curso para poder seguir desde cualquier lado.

- `juego/` módulos del juego. Se arma con `python3 build_web.py`; el orden de los módulos está en `build2.py`. Guía general: `CLAUDE.md`.
- `jefes/` taller de dibujo de los jefes grandes. `hornea.py <jefe>` escribe las hojas en `arte/`; el jefe entra al juego cuando su nombre está en `arte/listos.json`.
- `bichos/` taller de los enemigos nuevos. `motor_b.js` y `comun_b.js` son los pinceles; `barrio.js` trae los primeros; `tb.py` saca la hoja para revisarlos.
- `balance/` simulador de partidas y banco de armas (`bal2.py`, `indice.py`).
- `menu/` robots que revisan el menú, los héroes y las capturas.
- `pruebas/` partidas de prueba automáticas.

## Ya quedó
Menú nuevo, Cartelera, 28 armas de la casa, compañeros redibujados, parche 1.4 y seis jefes en el modelo grande: Bache, Piñatota, Antenón, Badbuncio, Mia y Saúl.

## Orden de trabajo
1. Jefes que faltan en el modelo grande. En dibujo: Gusano Tren, Virus Rey y Rueda Loca. Siguen: Catrina, Enmascarado, Tortilladora, Ajolote, Árbitro, Serpiente, Dra. Cuarentena, Apagón y NEONIA.EXE.
2. Enemigos con el mismo modelo, zona por zona. Listos en el taller: Bitito, Veloz y Gelatín. Falta conectarlos al juego.
3. Minijefes, élites y jefes de temporada.
4. Motor de animación: pasar de un movimiento a otro sin brinco, arranque, freno y vuelta, barridos y cámara de cinemáticas. Después, revisar todas las cinemáticas con los modelos nuevos.
5. Balance de las zonas 10 y 13.
6. Fluidez en celular y cacería de errores.
7. Ficha y calificación de cada nivel; mejorar los más flojos.
8. Historia, niveles nuevos y final de verdad.
9. Equipo que se gana venciendo jefes.
10. Voces, cuando haya créditos. Tráiler y página de presentación.
