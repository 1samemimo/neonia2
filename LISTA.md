# NEONIA · en qué va (29 dic 2026, 14:50)

La página que se juega está en la rama `main` (versión 51). Esta rama (`taller`) guarda el código en curso para poder seguir desde cualquier lado.

- `juego/` módulos del juego. Se arma con `python3 build_web.py`; el orden de los módulos está en `build2.py`. Guía general: `CLAUDE.md`.
- `jefes/` taller de dibujo de los jefes grandes. `hornea.py <jefe>` escribe las hojas en `arte/`; el jefe entra al juego cuando su nombre está en `arte/listos.json`.
- `bichos/` taller de los enemigos. `motor_b.js` y `comun_b.js` son los pinceles; `barrio.js`, `calle.js`, `metro.js` y `fiesta.js` traen los 55. `hornea_b.py` y luego `junta_b.py` arman `arte/bichos.webp`.
- `balance/` simulador de partidas y banco de armas (`bal2.py`, `indice.py`).
- `menu/` robots que revisan el menú, los héroes y las capturas.
- `pruebas/` partidas de prueba automáticas (`ronda.sh` corre todo).

## Ya quedó
Menú nuevo, Cartelera, 28 armas de la casa, compañeros redibujados, parche 1.4, **los 55 enemigos redibujados** y nueve jefes en el modelo grande: Bache, Piñatota, Antenón, Gusano Tren, Virus Rey, Rueda Loca, Badbuncio, Mia y Saúl. Las escenas de entrada rematan con el modelo nuevo.

## Orden de trabajo
1. Reglas del lugar: cada zona con su propia mecánica (`g_reglas.js`; el arte ya está en `g_reglas_arte.js`).
2. Jefes que faltan en el modelo grande. En dibujo: Catrina. Siguen: Enmascarado, Tortilladora, Ajolote, Árbitro, Serpiente, Dra. Cuarentena, Apagón y NEONIA.EXE.
3. Minijefes, élites y jefes de temporada.
4. Balance por zona (Panteón está demasiado duro; las tres primeras, fáciles).
5. Optimización y cacería de errores.
6. Cuaderno de niveles con ficha de 18 puntos.
7. Historia y niveles nuevos (`BIBLIA.md`).
