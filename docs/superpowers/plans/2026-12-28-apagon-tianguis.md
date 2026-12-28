# Apagón en el Tianguis · Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un archivo que el autor abra en Roblox Studio con la versión 1 jugable y lista para publicar.

**Architecture:** Las reglas son módulos puros en `src/shared`, probados aquí con Lune. El servidor manda en todo (dinero, robos, daño, compras) y usa esos módulos; el cliente solo muestra y pide. El mundo se genera por código y Rojo arma el archivo.

**Tech Stack:** Luau, Rojo 7.8.1, Lune 0.11.2, Selene 0.33.0, StyLua 2.7.0 (instalados con cargo).

**Spec:** `docs/superpowers/specs/2026-12-28-apagon-tianguis-design.md`

## Global Constraints

- El código vive en un repositorio **privado**; las rutas de abajo parten de su raíz. Nada se sube a neonia2.
- Todos los números salen de la spec y viven en `src/shared/Config.luau` o `Catalogo.luau`.
- El cliente nunca envía precios, cantidades, daño ni ids de otro jugador como verdad. El servidor revisa tipo, distancia y tiempo entre peticiones.
- No se venden monedas, suerte ni azar por Robux.
- Todo texto visible sale de `Textos.luau`, en `es` y `en`.
- Módulos compartidos: `--!strict`, sin servicios de Roblox, `require` por ruta de texto; reciben tiempo y azar como argumentos.
- Prueba completa: `lune run tests/correr`. Revisión: `selene src && stylua --check src tests`. Ambas deben terminar con código 0.

## Review Focus

1. Ladrón o dueño se desconecta con una pieza cargada: vuelve al dueño, sin duplicarse ni perderse (Tarea 3 y 7).
2. Falla el guardado al entrar: el jugador no juega con un perfil vacío que borre el bueno (Tarea 4).
3. Dos jugadores compran el mismo alebrije a la vez: uno lo recibe y al otro no se le cobra (Tarea 6).
4. Puesto lleno al comprar, robar o recibir premio: se rechaza sin cobrar, o se paga el valor de venta en el premio (Tareas 2, 3 y 5).
5. Reloj atrás o ausencia de semanas: el ingreso desconectado queda entre 0 y 8 horas (Tarea 2).

---

### Task 1: Proyecto, catálogo y textos

**Files:** Create `default.project.json`, `selene.toml`, `stylua.toml`, `.gitignore`, `src/shared/Config.luau`, `src/shared/Catalogo.luau`, `src/shared/Textos.luau`, `tests/correr.luau`, `tests/catalogo.luau`, `tests/textos.luau`

**Interfaces (Produces):**
- `Catalogo.lista: {Alebrije}`, `Catalogo.porId: {[string]: Alebrije}`; `Alebrije = {id: string, rareza: "comun"|"raro"|"epico"|"legendario"|"apagon", precio: number, ingreso: number}`. Ids: nombre en minúsculas sin acentos; `serpiente` para Serpiente Emplumada.
- `Catalogo.sortearDesfile(azar: () -> number): string`; `azar` devuelve [0,1).
- `Textos.t(idioma: string, clave: string, valores: {[string]: any}?): string`; idioma desconocido usa `en`.
- `tests/correr.luau` ejecuta cada `tests/*.luau`, que devuelve `{[nombre]: () -> ()}`, y termina con código 1 si algo falla.

- [ ] Escribir pruebas: hay 20 alebrijes (7/5/3/2/3); cada precio e ingreso coincide con la tabla de la spec; `sortearDesfile` con 0, .60, .88 y .98 da común, raro, épico y legendario, y nunca `apagon`; `es` y `en` tienen las mismas claves y hay `alebrije.<id>` para cada id.
- [ ] Correr `lune run tests/correr`; debe fallar por módulos inexistentes.
- [ ] Implementar. `Config` contiene todos los números restantes de la spec.
- [ ] Correr pruebas, revisión y `rojo build -o Apagon.rbxlx`; todo pasa.
- [ ] Commit: `proyecto, catálogo y textos`.

### Task 2: Economía

**Files:** Create `src/shared/Perfil.luau`, `src/shared/Economia.luau`, `tests/economia.luau`

**Interfaces:**
- Consumes: `Catalogo.porId`, `Config`.
- Produces: `Pieza = {uid: string, id: string, vitrina: boolean}`; `Perfil = {version: number, monedas: number, piezas: {Pieza}, espacios: number, coleccion: {[string]: boolean}, segundosJugados: number, ultimaSalida: number}`; `Pases = {doble: boolean, grande: boolean, neon: boolean}`.
- `Perfil.nuevo(): Perfil`; `Perfil.reparar(crudo: any): Perfil`.
- `Economia.capacidad(p, pases): number`, `.vitrinas(pases): number`, `.ingreso(p, pases): number`, `.desconectado(p, pases, ahora: number): number`.
- `.comprar(p, pases, id, uid): (boolean, string?)`, `.vender(p, uid): (boolean, string?)`, `.valorVenta(id): number`, `.ampliar(p): (boolean, string?)`, `.ponerVitrina(p, pases, uid): (boolean, string?)`. Errores: `sin_monedas`, `lleno`, `no_existe`, `maximo`, `vitrina_llena`.

- [ ] Escribir pruebas: perfil nuevo tiene 50 monedas y 6 espacios; comprar Tlacuache deja 25; lleno o sin monedas no cambia nada; comprar uno `apagon` da `no_existe`; costos de ampliación exactos y luego `maximo`; venta de Lucero = 360,000; `doble` duplica; `grande` suma 2 espacios y da 2 vitrinas; desconectado con reloj atrás = 0, y con 30 días = 8 h al 50 %; `reparar` conserva campos válidos y corrige monedas negativas o NaN a 0.
- [ ] Ver fallar, implementar, ver pasar, revisión.
- [ ] Commit: `economía`.

### Task 3: Ciclo, robo y jefe

**Files:** Create `src/shared/Ciclo.luau`, `src/shared/Robo.luau`, `src/shared/Jefe.luau`, `tests/ciclo.luau`, `tests/robo.luau`, `tests/jefe.luau`

**Interfaces:**
- Consumes: `Perfil`, `Pases`, `Economia`.
- Produces: `Ciclo.fase(segundos: number): ("dia"|"aviso"|"apagon", number)`; el número es lo que falta para la fase siguiente.
- `Robo.nuevo(): Estado`; `.puede(e, ladron: number, dueno: number, perfiles: {[number]: Perfil}, pases: {[number]: Pases}, uid: string): (boolean, string?)`; `.tomar(...)` con los mismos argumentos; `.entregar(e, ladron, perfiles, pases, ahora: number): (boolean, string?)`; `.soltar(e, jugador: number)` cancela lo que ese jugador carga o le están cargando; `.terminar(e)` cancela todo y reinicia límites.
- La pieza sigue en el perfil del dueño hasta `entregar`. Errores: `nuevo`, `vitrina`, `limite`, `lleno`, `cargando`, `no_existe`, `propio`.
- `Jefe.nuevo(jugadores: number): EstadoJefe`; `.golpear(e, jugador, ahora): boolean`; `.vivo(e): boolean`; `.premios(e, azar): {[number]: {alebrije: string?}}`; `.monedas(ingreso: number): number`.

- [ ] Pruebas de ciclo: 0 = día; 230 = aviso; 240 = apagón; 315 = día.
- [ ] Pruebas de robo: entregar mueve la pieza una sola vez y paga 50 % al dueño; segunda pérdida del mismo dueño da `limite`; 599 s jugados de cualquiera da `nuevo`, 600 permite; `soltar` del ladrón y del dueño deja la pieza en su lugar; vender una pieza que alguien carga hace que `entregar` dé `no_existe`; una pieza del Apagón paga como seguro su valor de venta.
- [ ] Pruebas de jefe: 3 jugadores = 1,800 de vida; golpes a menos de 0.5 s no cuentan; menos de 1 % de daño no da premio; `monedas(0)` = 100 y `monedas(10)` = 1,200; sorteo 70/25/5 en sus límites.
- [ ] Ver fallar, implementar, ver pasar, revisión.
- [ ] Commit: `ciclo, robo y jefe`.

### Task 4: Guardado seguro

**Files:** Create `src/server/AlmacenSesion.luau`, `src/server/ServicioDatos.luau`, `tests/almacen.luau`

**Interfaces:**
- Produces: `AlmacenSesion.nuevo(almacen: {UpdateAsync: (any, string, (any) -> any) -> any}, servidor: string, reloj: () -> number, esperar: (number) -> ())`; métodos `:abrir(clave): (Perfil?, string?)`, `:guardar(clave, perfil): boolean`, `:cerrar(clave, perfil): boolean`.
- `ServicioDatos.obtener(jugador): Perfil?`, `.alCargar(funcion)`, `.iniciar()`.
- Candado: `{servidor, hasta}` dentro del mismo valor, dura 180 s y se renueva al guardar cada 60 s. `abrir` reintenta 6 veces cada 5 s. Se usa este módulo propio porque desde aquí no se puede descargar ProfileStore.

- [ ] Pruebas con almacén falso: abrir, guardar y reabrir conserva datos; un segundo servidor no abre mientras el candado sigue vivo y sí tras cerrar o vencer; un servidor que perdió el candado no sobrescribe; si `UpdateAsync` falla siempre, `abrir` devuelve `nil, "fallo"` y no escribe nada.
- [ ] Ver fallar, implementar, ver pasar.
- [ ] `ServicioDatos`: si no abre, expulsar con el texto `error.datos`; guardar al salir y en `BindToClose`; pagar el ingreso desconectado al cargar.
- [ ] Commit: `guardado seguro`.

### Task 5: Mundo y puestos

**Files:** Create `src/server/Mundo.luau`, `src/server/ModeloAlebrije.luau`, `src/server/ServicioPuestos.luau`, `src/server/ServicioPases.luau`, `src/server/Red.luau`, `src/server/init.server.luau`

**Interfaces:**
- `Mundo.crear(): {puestos: {Model}, inicioDesfile: CFrame, finDesfile: CFrame, jefe: CFrame}`; `ModeloAlebrije.crear(id): Model`.
- `ServicioPuestos.puestoDe(jugador): Model?`, `.refrescar(jugador)`, `.darPremio(jugador, id)`; `ServicioPases.de(jugador): Pases`.
- `Red.evento(nombre): RemoteEvent`; `Red.limitar(jugador, accion, segundos): boolean`. Eventos: `Estado` (al cliente), `Aviso` (al cliente), `Vender`, `Ampliar`, `PonerVitrina`, `Golpear`, `ComprarPase`.

- [ ] Construir calle con 8 puestos y una silueta distinta por alebrije (máximo 15 piezas cada uno, color por rareza).
- [ ] Asignar puesto al entrar, mostrar piezas, pagar cada segundo y liberar al salir.
- [ ] Pases con ids en `Config.pases` (0 = desactivado): consultar al entrar y aplicar al terminar una compra; si la consulta falla, reintentar 3 veces.
- [ ] `darPremio` con puesto lleno paga `Economia.valorVenta`.
- [ ] Correr pruebas, revisión y `rojo build`.
- [ ] Commit: `mundo y puestos`.

### Task 6: Desfile y compra

**Files:** Create `src/shared/Desfile.luau`, `src/server/ServicioDesfile.luau`, `tests/desfile.luau`

**Interfaces:** `Desfile.nuevo(): Estado`; `.agregar(e, uid, id, ahora)`; `.comprar(e, uid, perfil, pases, ahora): (boolean, string?)`, que retira el artículo solo si `Economia.comprar` acepta; `.vencidos(e, ahora): {string}` tras 40 s.

- [ ] Pruebas: dos compras del mismo `uid` cobran solo al primero; comprador sin monedas no retira el artículo; vence a los 40 s y ya no se puede comprar.
- [ ] Ver fallar, implementar, ver pasar.
- [ ] Servicio: aparición cada 4 s, movimiento y `ProximityPrompt` con nombre, precio e ingreso visibles.
- [ ] Commit: `desfile`.

### Task 7: Apagón en vivo

**Files:** Create `src/server/ServicioCiclo.luau`, `src/server/ServicioRobo.luau`, `src/server/ServicioJefe.luau`, `src/server/Chancla.luau`

**Interfaces:** `ServicioCiclo.alCambiar(funcion: (fase: string) -> ())`; `ServicioRobo.golpeado(jugador)`; `ServicioJefe.golpear(jugador)`.

- [ ] Ciclo: cambia luces y atributos `Fase` y `FinFase` de `workspace`.
- [ ] Robo: acción de 3 s, velocidad 10 al cargar, entrega al pisar el puesto propio; `soltar` al recibir golpe, morir o salir, y `terminar` al volver la luz. Al salir un jugador, `soltar` corre **antes** de cerrar su perfil.
- [ ] Jefe: Rey Bache de piedra con conos; aparece en el apagón, camina por la calle y empuja a quien toca, sin matar. Premios al caer y retirada si vuelve la luz.
- [ ] Chancla: el servidor busca objetivos a 8 studs frente al jugador; máximo un golpe cada 0.5 s.
- [ ] Correr pruebas, revisión y `rojo build`.
- [ ] Commit: `apagón en vivo`.

### Task 8: Pantalla del jugador

**Files:** Create `src/client/init.client.luau`, `src/client/Interfaz.luau`, `src/client/Coleccion.luau`, `src/client/Tienda.luau`, `src/client/Efectos.luau`, `src/client/Guia.luau`

- [ ] Arriba: monedas, ingreso y tiempo para el apagón. Abajo: Mi puesto, Colección y Tienda, con botones de al menos 48 px y sin tapar los controles táctiles.
- [ ] Mi puesto permite vender (con confirmación), ampliar y elegir vitrina. Colección muestra 20 siluetas.
- [ ] Tienda muestra los 3 pases con lo que dan, sin cuentas regresivas ni ventanas automáticas.
- [ ] Guía de 4 pasos: compra, gana, protege y apagón.
- [ ] Apagón: oscurecer, aviso de 10 s, vida del jefe y flecha a tu puesto al cargar. Sin parpadeos rápidos.
- [ ] Correr pruebas, revisión y `rojo build`.
- [ ] Commit: `pantalla del jugador`.

### Task 9: Medición y guía de publicación

**Files:** Create `src/server/ServicioMetricas.luau`, `tests/armado.luau`, `docs/PROBAR.md`, `docs/PUBLICAR.md`

- [ ] Registrar con `AnalyticsService` el embudo inicial (entra, primera compra, primer apagón, primer jefe) y las monedas ganadas y gastadas. Un error de medición nunca detiene el juego.
- [ ] `tests/armado.luau` abre `Apagon.rbxlx` y comprueba que están los módulos del servidor, cliente y compartidos.
- [ ] `PROBAR.md`: abrir en Studio; probar con 2 jugadores simulados, celular, salida con pieza cargada, puesto lleno, reingreso con avance y compra de prueba. Cada punto dice qué se debe ver.
- [ ] `PUBLICAR.md`: crear los pases y dónde pegar sus ids, 8 jugadores por servidor, servidores privados, cuestionario de contenido, requisitos de audiencia por confirmar en Creator Hub, y qué números revisar.
- [ ] Correr todo, enviar `Apagon.rbxlx` al autor y corregir lo que falle en Studio **antes** de llamarlo listo.
- [ ] Commit: `medición y guías`.
