# NEONIA: Apagón en el Tianguis · Diseño de la versión 1

Estado: idea aprobada por el autor el 2026-12-28 ("Va"). Lo marcado **(propuesta)** lo decidió Claude y se puede cambiar.

## Para qué

Un juego de Roblox que genere ingresos. No hay ganancia garantizada: la versión 1 existe para averiguar, con poco trabajo, si la gente vuelve al día siguiente.

## Cómo se juega

1. Tienes un puesto en una calle de tianguis neón. Por la calle desfilan alebrijes con precio fijo y a la vista.
2. Los compras, los pones en tu puesto y dan monedas cada segundo, incluso desconectado.
3. Cada pocos minutos hay un apagón. Puedes robar, defender o pegarle entre todos al Rey Bache.
4. Vuelve la luz, mejoras el puesto y completas la colección.

## Reglas y números (propuesta; todos en un solo archivo de ajustes)

**Servidor:** 8 jugadores, 8 puestos. Empiezas con 50 monedas y 6 espacios.

**Ciclo:** 240 s de día (los últimos 10 s avisan) y 75 s de apagón.

**Desfile:** sale un alebrije cada 4 s y tarda 40 s en cruzar. Probabilidad por rareza: común 60, raro 28, épico 10, legendario 2. Lo compra quien complete primero la acción.

| Rareza | Alebrije (precio / monedas por segundo) |
|---|---|
| Común | Tlacuache 25/1 · Chapulín 60/2 · Gato 150/4 · Gallo 350/8 · Ajolote 800/16 · Conejo 1,800/30 · Iguana 4,000/55 |
| Raro | Xolo 9,000/100 · Búho 18,000/180 · Armadillo 36,000/320 · Coyote 70,000/560 · Mono 140,000/1,000 |
| Épico | Jaguar 350,000/2,200 · Quetzal 800,000/4,500 · Venado 1,800,000/9,000 |
| Legendario | Nahual 6,000,000/25,000 · Serpiente Emplumada 15,000,000/55,000 |
| Del Apagón (solo del jefe) | Bachecito 150/s · Cometa 800/s · Lucero 6,000/s |

**Espacios:** se amplían de 6 a 12. Costos: 500 · 4,000 · 32,000 · 256,000 · 2,048,000 · 16,384,000. Vender devuelve 50 % del precio; los Del Apagón se venden por 60 s de su ingreso.

**Desconectado:** 50 % del ingreso, con tope de 8 horas.

**Robo, solo durante el apagón:**
- Mantienes la acción 3 s, cargas la pieza caminando lento y la llevas a tu puesto. Un golpe de chancla te la tira y regresa a su dueño.
- Si vuelve la luz, alguien se desconecta o muere el ladrón, la pieza regresa.
- Cada jugador pierde como máximo una pieza por apagón y recibe un seguro de 50 % de su precio.
- Todos tienen un lugar protegido (la vitrina).
- En los primeros 10 minutos de juego no te pueden robar ni puedes robar.

**Rey Bache:** 600 de vida por jugador presente al empezar. La chancla quita 10 y pega cada 0.5 s. Quien haga al menos 1 % del daño recibe 120 s de su propio ingreso (mínimo 100 monedas) y 35 % de probabilidad de un Del Apagón: Bachecito 70, Cometa 25, Lucero 5. Si no tiene espacio, recibe su valor de venta.

## Ingresos

| Pase | Robux | Qué da |
|---|---|---|
| Doble Moneda | 199 | Ingreso del puesto x2, también desconectado |
| Puesto Grande | 149 | 2 espacios más y una segunda vitrina |
| Paquete Neón | 99 | Puesto y chancla con aspecto especial |

También servidores privados, que se activan en la configuración de Roblox. **No** se venden monedas, suerte ni nada al azar por Robux.

## Aspecto e idiomas

Calle nocturna neón. Todo se construye con piezas simples generadas por código. Textos en español e inglés según el idioma del jugador. Se usa en celular primero, con botones grandes.

## Fuera de la versión 1

Intercambios, eventos de temporada, más jefes o calles, códigos, tablas globales y anuncios. Badbuncio no entra, ni ninguna parodia de una persona real.

## Qué sería un fracaso aunque funcione

- Que un jugador nuevo se vaya porque le robaron todo.
- Que alguien pierda su avance o su compra.
- Que el juego presione a niños para gastar.

## Cómo decidimos después de publicar

Se mide regreso al día siguiente, duración de la sesión y compras. Con al menos 1,000 jugadores nuevos **(propuesta)** se compara el regreso con el de juegos similares en Creator Hub:
- **Por debajo de la mediana:** se cambia la idea o los primeros minutos; no se agrega contenido.
- **Alrededor de la mediana:** dos rondas de ajustes.
- **Claramente arriba:** se invierte en eventos, contenido y anuncios.

## Caminos considerados

1. **Robo + apagón cooperativo (elegido):** mezcla lo popular con un momento propio. Riesgo: hay mucha competencia en juegos de robo.
2. **Pasar NEONIA tal cual a Roblox:** aprovecha lo conocido, pero hay que rehacer código y arte, y es mucho más grande para una primera prueba.
3. **Simulador de colección sin robo:** más fácil, pero sin nada que lo distinga.

## Límites y pendientes

- Claude escribe y prueba aquí la lógica. El juego real (cámara, celular, compras, guardado) solo se puede probar en Roblox Studio, y eso lo hace el autor.
- El repositorio neonia2 es público: el código del juego debe ir en uno privado.
- Tiempo, computadora y presupuesto del autor: sin responder. Se supone 0 de presupuesto.
- **Por confirmar en Creator Hub:** para llegar a menores de 16 Roblox pide verificar la cuenta y una evaluación del juego. Las guías externas no coinciden en costo ni en número de jugadas.
