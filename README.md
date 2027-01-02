# learn

App estilo Duolingo para aprender algoritmia y desarrollo de software: un camino único por etapas con curva de aprendizaje medida, XP, racha y repaso espaciado (SRS) de los conceptos que fallás.

## Estructura

Monorepo pnpm:

| Paquete | Qué es |
| --- | --- |
| `packages/shared` | Contrato de datos: schema Zod del contenido, tipos del protocolo móvil↔API, motor de progresión, examen y SRS (todo testeado, sin I/O) |
| `packages/content` | Contenido semilla: secciones, temas, fases y ejercicios (JSON-like tipado, validado al cargar) |
| `apps/api` | API Fastify + SQLite: gradado en servidor, progreso por tema, examen de sección y cola de repaso |
| `apps/mobile` | App Expo (React Native): camino, reproductor de lecciones, repaso |

## El camino (etapas)

Etapas jugables (por ahora las once). Cada etapa es una sección con un camino de temas, y cada tema tiene sus fases (una fase es una lección):

1. **Sistemas y TGS** (`stage-tgs`)
2. **Pseudocódigo** (`stage-pseudocode`) — depende de TGS (`dependsOn: ["stage-tgs"]`)
3. **Bases de algoritmos** (`stage-algorithms`) — depende de Pseudocódigo (`dependsOn: ["stage-pseudocode"]`)
4. **Estructuras de datos** (`stage-structures`) — depende de Bases de algoritmos (`dependsOn: ["stage-algorithms"]`)
5. **Paradigmas de programación** (`stage-paradigms`) — depende de Bases de algoritmos (`dependsOn: ["stage-algorithms"]`)
6. **Programación orientada a objetos** (`stage-objects`) — depende de Paradigmas de programación (`dependsOn: ["stage-paradigms"]`)
7. **Programación funcional** (`stage-functional`) — depende de Paradigmas de programación (`dependsOn: ["stage-paradigms"]`)
8. **Patrones de diseño** (`stage-patterns`) — depende de Programación orientada a objetos y Estructuras de datos (`dependsOn: ["stage-objects", "stage-structures"]`)
9. **Interfaces** (`stage-interfaces`) — depende de Patrones de diseño y Programación funcional (`dependsOn: ["stage-patterns", "stage-functional"]`)
10. **Requerimientos y procesos** (`stage-requirements`) — depende de Pseudocódigo (`dependsOn: ["stage-pseudocode"]`)
11. **Arquitecturas** (`stage-architecture`) — depende de Patrones de diseño y Requerimientos y procesos (`dependsOn: ["stage-patterns", "stage-requirements"]`)

Los temas se desbloquean en orden dentro de la sección y las fases en orden dentro del tema. Las once secciones de la hoja de ruta ya se pueden jugar (550 fases, 50 por sección). `planned` en `GET /path` queda vacío y sirve para anunciar secciones futuras. Los `dependsOn` forman un grafo, no una línea: Estructuras de datos y Paradigmas salen de Algoritmos y se juntan en Patrones; Patrones y Requerimientos se juntan en Arquitecturas, el final del camino.

Las lecciones usan 5 tipos de ejercicio: opción múltiple, completar pseudocódigo, ordenar pasos, predecir la salida y escribir el programa. Este último es un editor: lo que se escribe se ejecuta con varios datos (`packages/shared/src/pseudocode`) y vale cualquier solución que dé bien. La etapa de Sistemas no usa pseudocódigo (opción múltiple, completar y ordenar); las de Pseudocódigo, Bases de algoritmos y Paradigmas cubren los cuatro.

En la app, todas las lecciones arrancan con tarjetas cortas de teoría (3-4 por lección) con diagramas animados que se reproducen una vez al entrar y se pueden repetir, y cada lección declara un `soundscape` ambiental. El tema espacial, los componentes animados, el feedback con sonido/háptica silenciable y la reducción de movimiento viven en `apps/mobile/src/theme.ts`, `apps/mobile/src/components/kit` y `apps/mobile/src/feedback.ts`.

## Probarla en Windows sin instalar nada

Bajá el `.zip` de [Releases](https://github.com/Kevin-Arias-Lizarazo/learn/releases), descomprimilo y hacé doble clic en `learn.cmd`: se abre en `http://localhost:4321`. Trae todo adentro y funciona sin internet. El progreso queda en `%LOCALAPPDATA%\learn\progress.db`, así que no se pierde al cambiar de versión.

Con internet, al abrirse busca material nuevo (secciones, fases, ejercicios, dibujos e imágenes) sin descargar la app otra vez: ver [Material sin rehacer la app](#material-sin-rehacer-la-app).

Para armar ese paquete desde el código (en Windows): `pnpm install` y `pnpm package:desktop`; queda en `release/`. Es la misma API, que con `webDir` también sirve la app web exportada, solo para esa computadora.

## Estudio

En Menú → Estudio cada persona arma sus propias ventanas con pseudocódigo (`IMPORTAR pantalla`): se prueban al lado del editor, "Ver" las muestra en grande y quedan guardadas solo en ese dispositivo. En la app para Windows también se pueden abrir como una ventana de verdad.

- **Una ventana de Windows sin la app**: `node scripts/native-window.mjs programa.txt` abre el programa de ese archivo y termina cuando se cierra la ventana.
- **Mientras se desarrolla la app**: levantá la API con `LEARN_NATIVE_WINDOW` y la dirección exacta de la app, por ejemplo `LEARN_NATIVE_WINDOW=http://localhost:8081`. Solo esa página, en esta computadora, puede abrir ventanas. Sin la variable está apagado, y el paquete no la usa.

## Proyectos

En Menú → Proyectos hay problemas para resolver con un editor vacío; se abren al terminar su sección, dan 100 XP y una medalla, y no traban el camino. Viven en `packages/content/src/projects.ts` y viajan con el material: agregar otro, también en una sección que ya tiene, es escribir enunciado, pruebas y solución. Uno que abre una ventana, como la piedra mascota de Interfaces, lleva escenas en lugar de pruebas: qué se hace en la ventana y qué se tiene que ver.

## Probar solo el editor de programas

`pnpm playground` abre en `http://localhost:4500` el editor y el motor de pseudocódigo solos, sin la app, la API ni progreso guardado. Se puede escribir libre o elegir cualquier ejercicio o proyecto, probarlo con otros datos, corregirlo y ver una solución. `PORT` cambia el puerto.

## Probarla en Android

Con un emulador o un teléfono, usando Expo Go: ver [desplegar](docs/desplegar-react-native.md), [conectarse y depurar](docs/depurar-android.md) y [el dispositivo en la barra lateral](docs/dispositivo-barra-lateral.md).

## Cómo corre

Requisitos: Node ≥ 22, pnpm ≥ 9.

```bash
pnpm install
pnpm test        # suites de shared, content, api y mobile
pnpm e2e         # usa la app en un navegador como una persona: nivel, examen, repaso, proyecto y desarrollador
pnpm build       # compila los 3 paquetes TS

# regenerar los efectos a partir de una nota de kalimba grabada (requiere ffmpeg)
node apps/mobile/scripts/generate-sounds.mjs

# 1) levantar la API (puerto 3000)
pnpm --filter @learn/api dev

# 2) levantar la app (otra terminal)
pnpm --filter @learn/mobile start
```

La app espera la API en `http://localhost:3000`. Para probarla en un celular real (Expo Go), apuntala a la IP LAN de tu máquina:

```bash
# en apps/mobile
EXPO_PUBLIC_API_URL=http://192.168.1.X:3000 pnpm start
```

En el navegador (`pnpm --filter @learn/mobile start` + `w`) funciona directo con localhost.

### Recorridos de la app

`pnpm e2e` exporta la app web y la usa con Playwright (carpeta `e2e`). Cada recorrido levanta su propio servidor
con un progreso vacío y temporal: nunca toca el tuyo. Si ya exportaste la app y solo cambiaste un recorrido, alcanza con
`pnpm --filter @learn/e2e e2e`. La primera vez hace falta el navegador:
`pnpm --filter @learn/e2e exec playwright install chromium --only-shell`. GitHub corre todo esto con cada cambio.

## Contrato móvil ↔ API

Definido en `packages/shared/src/protocol.ts` (tipos Zod compartidos por API y app). Principio central: **el servidor nunca envía las respuestas correctas** (`correctIndex`, outputs aceptados van fuera; los pasos de `order_steps` llegan mezclados) — todo gradado ocurre en `POST …/attempts`.

| Método y ruta | Para qué |
| --- | --- |
| `GET /path` | Camino completo con XP, racha, temas y fases con desbloqueo, totales, estado del examen por sección, `dependsOn` por etapa, secciones planificadas y el arreglo plano `lessons` mientras la app lo siga usando |
| `GET /stages/:id` | Una etapa con su progreso (temas, fases y examen) |
| `GET /lessons/:id` | Teoría + ejercicios sin respuestas; `scenes` trae los dibujos de sus tarjetas que llegaron con el material |
| `POST /lessons/:id/attempts` | Corrige una respuesta; devuelve veredicto, explicación, XP ganado (403 si la fase está bloqueada) |
| `POST /lessons/:id/complete` | Cierra la fase; umbral 70% la marca completada, desbloquea la siguiente y reporta el XP ganado en la corrida |
| `POST /stages/:id/exam` | Crea o retoma el intento abierto de examen: `{ examId, stageId, status, answered, total, mistakes, maxMistakes, question }`; acepta `{ throughTopicId }` opcional para un examen parcial y, si hay otro intento abierto, responde 409 con ese intento; solo manda la pregunta actual y sin pistas |
| `GET /exams/:examId` | Estado actual del intento para retomar en la misma pregunta con las mismas faltas |
| `POST /exams/:examId/answers` | Responde solo la pregunta actual, una vez y sin volver atrás; devuelve `{ correct, status, answered, total, mistakes, maxMistakes, question, result }` (sin respuesta correcta ni explicación) |
| `GET /review` | Conceptos vencidos de la cola SRS (con ejercicio sin respuestas) |
| `POST /review/attempts` | Corrige un repaso server-side y avanza/resetea su nivel SRS |
| `GET /material` | `{ version, status, next? }`: material en uso y estado de la búsqueda (`current`, `checking`, `ready`, `offline`, `app-too-old`, `failed`) |
| `POST /material/apply` | Empieza a usar el material descargado, sin reiniciar; responde lo mismo |
| `GET /material/images/:name` | Imagen del material en uso |
| `GET /developer` | `{ available, unlocked, testing, challenge? }`: modo desarrollador; mientras está bloqueado, cada pedido genera un `challenge` nuevo e invalida el anterior |
| `POST /developer/unlock` | `{ code }`: desbloquea para siempre; 403 `invalid code` sin decir por qué |
| `POST /developer/go` | `{ lessonId }`: deja el progreso de prueba justo antes de esa fase y empieza a usarlo (403 si está bloqueado) |
| `POST /developer/progress` | `{ testing }`: cambia entre el progreso real y el de prueba |

### Reglas de progresión (`packages/shared/src/progression.ts`)

- XP: 10 por ejercicio correcto al primer intento, 3 en reintento, 0 si falla.
- Lección completada: ≥ 70% de ejercicios correctos.
- Desbloqueo: los temas se abren en orden dentro de la sección y las fases en orden dentro del tema; una etapa se abre cuando todas las etapas de las que depende (`dependsOn`) están completas. Sin dependencias, la etapa está abierta. XP es recompensa, no bloqueo.
- Examen de sección: 40 preguntas muestreadas parejo entre los temas (o el pool completo si hay menos de 40), una por vez y en orden fijo. Se permiten `maxMistakes = floor(questionCount * 0.2)` faltas (8 de 40): la falta siguiente termina el intento al instante como fallido; responder todas sin pasarse aprueba. Las faltas se cuentan en caliente, no se puede volver atrás ni cambiar una respuesta y las respuestas son finales; reenviar la misma respuesta (doble toque o reintento de red) es idempotente. Un intento sin terminar se retoma en la misma pregunta con las mismas faltas, y los pasos de `order_steps` conservan su orden mezclado. Aprobar completa todas las fases marcadas como salteadas por examen, desbloquea lo que depende de la sección y da una recompensa fija de XP una sola vez. Fallar no cambia el progreso. Las respuestas del examen no tocan XP, cola de repaso ni contadores de intentos, y el resultado final solo muestra aciertos y respondidas por tema.
- Examen parcial (`{ throughTopicId }`): cubre los temas incompletos desde el primero hasta ese tema, con 10 preguntas por tema (máximo 40) repartidas parejo y las mismas reglas del examen completo. Aprobar completa solo las fases de esos temas (marcadas como salteadas por examen, conservando las ya jugadas con su mejor resultado), abre el tema siguiente y da 20 XP por tema salteado una sola vez. El estado y el resultado de un intento parcial incluyen `scope: "topics"` y `coveredTopics`. Con un intento abierto de otro rango responde 409 con ese intento para ofrecer continuarlo.
- Racha: días consecutivos con al menos un intento; un día de gap la resetea.
- SRS (SM-2 simplificado): fallo → concepto a repaso (disponible ya); acierto → 3, 7, 14, 30 días; mastery lo saca de la cola.

## Material sin rehacer la app

La app descargada lee secciones, fases, ejercicios, dibujos (escenas como datos) e imágenes de un paquete publicado. El perfil y el progreso quedan siempre en la computadora.

- **Buscar**: al abrirse, la API pide `latest.json` en segundo plano a `https://kevin-arias-lizarazo.github.io/learn/`. Si hay una versión más nueva que esta app entiende (`minApp`), la descarga, revisa tamaño, sha256, schema, grafo de secciones y orden de enseñanza, y la guarda en `%LOCALAPPDATA%\learn\material\`. La app ofrece "Usar ahora"; si no, se usa en el próximo inicio. Si algo falla, sigue el material anterior.
- **Otra dirección**: `MATERIAL_URL` la reemplaza (solo `https:`, o `http:` en localhost, sin redirecciones) y `MATERIAL_URL=off` la apaga. El servidor de desarrollo no busca nada salvo que definas `MATERIAL_URL`.
- **Progreso**: se guarda por id. Lo que ya estaba abierto no se vuelve a cerrar aunque lleguen fases antes o en una sección completa, y lo hecho en una fase que ya no está se conserva. Un examen abierto con preguntas que cambiaron o ya no existen se descarta para empezar otro.
- **Imágenes**: una tarjeta puede llevar `image: { name, alt }` (png, jpg o webp). El archivo va en `packages/content/images/`. Solo se ven con material descargado: la app no trae imágenes adentro.

Para publicar: subí `CONTENT_VERSION` en `packages/content/src/index.ts` y ejecutá

```bash
pnpm material:pack --min-app 0.2.0 --notes "Qué trae"
```

Deja en `release/material/` el paquete, `latest.json`, `versions.json`, las imágenes y una página con las versiones; ese contenido reemplaza al de la rama `gh-pages`. Compara con lo publicado y falla si la versión no es más nueva o si falta una fase o un ejercicio que ya estaba. `--min-app` es la app más vieja que entiende el material: subila solo si usa algo que las anteriores no conocen (un tipo de ejercicio o una operación de dibujo); un dibujo nuevo hecho con las operaciones de siempre no lo necesita.

## Modo desarrollador

Pone la app en cualquier sección, tema y nivel para probar solo lo nuevo. Está en el menú rápido, en "Desarrollador" (`/desarrollador`). Usa un progreso aparte (`<base de datos>.test.db`): el real no cambia. Desbloquearlo no se puede deshacer.

- **Desde el código**: levantá la API con `LEARN_DEVELOPER=1`. Queda desbloqueado solo en esa corrida; el paquete no tiene esta opción.
- **En la app descargada**: la pantalla muestra un código. Con él, desde la raíz del repositorio:

  ```bash
  pnpm -s developer:code <string> [--build <version>]
  ```

  La respuesta sirve hasta que cambia la hora y solo para esa pantalla: si salís y volvés a entrar, el código es otro. Sin `--build` usa la versión de `apps/mobile/app.json`; `-s` evita que pnpm escriba el nombre del comando.
- **Claves**: `pnpm package:desktop` crea una semilla por versión en `.developer-keys/` (fuera de git) y la reutiliza si ya existe. Guardala: sin ella no se pueden hacer códigos para esa versión. El paquete solo lleva la clave pública, que comprueba códigos pero no los crea.

## Contenido

El contenido es dato, no código: cada sección vive en su carpeta (`packages/content/src/systems/`, `packages/content/src/pseudocode/`, `packages/content/src/algorithms/` y `packages/content/src/paradigms/`), con un archivo por tema y un `index.ts` que ordena los temas. Se valida contra el schema Zod al cargar (`Path.parse`). Agregar una fase es agregar un objeto; el motor, la API y la app lo toman sin cambios.

- **Orden de enseñanza (S10)**: cada tarjeta declara qué conceptos enseña (`teaches`) y cada ejercicio qué conceptos necesita además del propio (`requires`). `validateLearningOrder` en `packages/shared` recorre las etapas en orden de dependencias, los temas en orden y las fases en orden, y falla al cargar con lección, ejercicio y concepto si algo se pide antes de enseñarse. `teaches` y `requires` son internos: la API los quita de las respuestas (y el examen no muestra ni explicación ni concepto).
- **Guarda independiente de la metadata**: un test de contenido (`packages/content/test/pseudocode-guard.test.ts`) detecta sintaxis de pseudocódigo en prompts, opciones, código, plantillas, pasos, huecos y texto de tarjetas (palabras clave en mayúscula, `<-`, comparaciones, aritmética sobre variables, listas `[...]`, posiciones `lista[i]`, `LONGITUD`, `DIV`, recursión y `O(...)`) y exige que el concepto correspondiente esté declarado y ya enseñado; el español común en minúscula (`si`, `para`, `y`, `leer`) no dispara nada. Hay un fixture que reproduce el viejo `tgs-l2-e3` como caso que debe fallar.
- **Sistemas y TGS** no usa pseudocódigo; **Pseudocódigo** cubre los cuatro tipos de ejercicio en orden (algoritmo, INICIO/FIN y ESCRIBIR, variables y `<-`, LEER, aritmética y actualización, intercambio con auxiliar, comparaciones, SI/SI NO, MOD, MIENTRAS, PARA y acumuladores). **Bases de algoritmos** agrega listas con posiciones desde 1, `LONGITUD`, `DIV`, recorridos, búsqueda lineal y binaria, selección/burbujeo/inserción, conteo de pasos y crecimiento (constante, logarítmico, lineal, cuadrático y notación `O(...)`), recursión y elección de estrategias. **Paradigmas de programación** suma su notación de enseñanza: `TABLA`/`MOSTRAR` para consultas declarativas, `OBJETO`/`ACCION` para objetos, `FILTRAR`/`TRANSFORMAR`/`SUMAR` para listas, hechos/reglas/preguntas lógicas, `CUANDO` para eventos y `SIEMPRE` para valores reactivos. Cada fase tiene 3-4 tarjetas con `visual` de la lista cerrada y 3-4 ejercicios.
- **Calidad**: los ids de etapa, tema, lección y ejercicio son únicos; los pasos de `order_steps` no se repiten (validado en el schema); cada `predict_output` de programa tiene una única salida aceptada exacta (las respuestas de Sistemas aceptan sinónimos cortos); y la dificultad no decrece a lo largo de todo el camino. `CONTENT_VERSION` es `0.6.0`.

### Versión web

En [kevin-arias-lizarazo.github.io/learn/app](https://kevin-arias-lizarazo.github.io/learn/app/) se puede usar sin descargar nada: el progreso queda guardado en el navegador. No trae la ventana de Windows ni el modo desarrollador.
