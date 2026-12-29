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

Etapas jugables (por ahora las diez). Cada etapa es una sección con un camino de temas, y cada tema tiene sus fases (una fase es una lección):

1. **Sistemas y TGS** (`stage-tgs`)
2. **Pseudocódigo** (`stage-pseudocode`) — depende de TGS (`dependsOn: ["stage-tgs"]`)
3. **Bases de algoritmos** (`stage-algorithms`) — depende de Pseudocódigo (`dependsOn: ["stage-pseudocode"]`)
4. **Paradigmas de programación** (`stage-paradigms`) — depende de Bases de algoritmos (`dependsOn: ["stage-algorithms"]`)
5. **Programación orientada a objetos** (`stage-objects`) — depende de Paradigmas de programación (`dependsOn: ["stage-paradigms"]`)
6. **Estructuras de datos** (`stage-structures`) — depende de Bases de algoritmos (`dependsOn: ["stage-algorithms"]`)
7. **Programación funcional** (`stage-functional`) — depende de Paradigmas de programación (`dependsOn: ["stage-paradigms"]`)
8. **Requerimientos y procesos** (`stage-requirements`) — depende de Pseudocódigo (`dependsOn: ["stage-pseudocode"]`)
9. **Arquitecturas** (`stage-architecture`) — depende de Estructuras de datos, Programación orientada a objetos y Requerimientos y procesos (`dependsOn: ["stage-structures", "stage-objects", "stage-requirements"]`)
10. **Patrones de diseño** (`stage-patterns`) — depende de Arquitecturas (`dependsOn: ["stage-architecture"]`)

Los temas se desbloquean en orden dentro de la sección y las fases en orden dentro del tema. Las diez secciones de la hoja de ruta ya se pueden jugar (500 fases). `planned` en `GET /path` queda vacío y sirve para anunciar secciones futuras. Los `dependsOn` forman un grafo, no una línea: Estructuras de datos sale de Algoritmos, Requerimientos de Pseudocódigo, y las dos se juntan con Objetos en Arquitecturas.

Las lecciones usan 4 tipos de ejercicio: opción múltiple, completar pseudocódigo, ordenar pasos y predecir la salida. La etapa de Sistemas no usa pseudocódigo (opción múltiple, completar y ordenar); las de Pseudocódigo, Bases de algoritmos y Paradigmas cubren los cuatro.

En la app, todas las lecciones arrancan con tarjetas cortas de teoría (3-4 por lección) con diagramas animados que se reproducen una vez al entrar y se pueden repetir, y cada lección declara un `soundscape` ambiental. El tema espacial, los componentes animados, el feedback con sonido/háptica silenciable y la reducción de movimiento viven en `apps/mobile/src/theme.ts`, `apps/mobile/src/components/kit` y `apps/mobile/src/feedback.ts`.

## Probarla en Windows sin instalar nada

Bajá el `.zip` de [Releases](https://github.com/Kevin-Arias-Lizarazo/learn/releases), descomprimilo y hacé doble clic en `learn.cmd`: se abre en `http://localhost:4321`. Trae todo adentro y funciona sin internet. El progreso queda en `%LOCALAPPDATA%\learn\progress.db`, así que no se pierde al cambiar de versión.

Para armar ese paquete desde el código (en Windows): `pnpm install` y `pnpm package:desktop`; queda en `release/`. Es la misma API, que con `webDir` también sirve la app web exportada, solo para esa computadora.

## Cómo corre

Requisitos: Node ≥ 22, pnpm ≥ 9.

```bash
pnpm install
pnpm test        # suites de shared, content, api y mobile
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

## Contrato móvil ↔ API

Definido en `packages/shared/src/protocol.ts` (tipos Zod compartidos por API y app). Principio central: **el servidor nunca envía las respuestas correctas** (`correctIndex`, outputs aceptados van fuera; los pasos de `order_steps` llegan mezclados) — todo gradado ocurre en `POST …/attempts`.

| Método y ruta | Para qué |
| --- | --- |
| `GET /path` | Camino completo con XP, racha, temas y fases con desbloqueo, totales, estado del examen por sección, `dependsOn` por etapa, secciones planificadas y el arreglo plano `lessons` mientras la app lo siga usando |
| `GET /stages/:id` | Una etapa con su progreso (temas, fases y examen) |
| `GET /lessons/:id` | Teoría + ejercicios sin respuestas |
| `POST /lessons/:id/attempts` | Corrige una respuesta; devuelve veredicto, explicación, XP ganado (403 si la fase está bloqueada) |
| `POST /lessons/:id/complete` | Cierra la fase; umbral 70% la marca completada, desbloquea la siguiente y reporta el XP ganado en la corrida |
| `POST /stages/:id/exam` | Crea o retoma el intento abierto de examen: `{ examId, stageId, status, answered, total, mistakes, maxMistakes, question }`; acepta `{ throughTopicId }` opcional para un examen parcial y, si hay otro intento abierto, responde 409 con ese intento; solo manda la pregunta actual y sin pistas |
| `GET /exams/:examId` | Estado actual del intento para retomar en la misma pregunta con las mismas faltas |
| `POST /exams/:examId/answers` | Responde solo la pregunta actual, una vez y sin volver atrás; devuelve `{ correct, status, answered, total, mistakes, maxMistakes, question, result }` (sin respuesta correcta ni explicación) |
| `GET /review` | Conceptos vencidos de la cola SRS (con ejercicio sin respuestas) |
| `POST /review/attempts` | Corrige un repaso server-side y avanza/resetea su nivel SRS |

### Reglas de progresión (`packages/shared/src/progression.ts`)

- XP: 10 por ejercicio correcto al primer intento, 3 en reintento, 0 si falla.
- Lección completada: ≥ 70% de ejercicios correctos.
- Desbloqueo: los temas se abren en orden dentro de la sección y las fases en orden dentro del tema; una etapa se abre cuando todas las etapas de las que depende (`dependsOn`) están completas. Sin dependencias, la etapa está abierta. XP es recompensa, no bloqueo.
- Examen de sección: 40 preguntas muestreadas parejo entre los temas (o el pool completo si hay menos de 40), una por vez y en orden fijo. Se permiten `maxMistakes = floor(questionCount * 0.2)` faltas (8 de 40): la falta siguiente termina el intento al instante como fallido; responder todas sin pasarse aprueba. Las faltas se cuentan en caliente, no se puede volver atrás ni cambiar una respuesta y las respuestas son finales; reenviar la misma respuesta (doble toque o reintento de red) es idempotente. Un intento sin terminar se retoma en la misma pregunta con las mismas faltas, y los pasos de `order_steps` conservan su orden mezclado. Aprobar completa todas las fases marcadas como salteadas por examen, desbloquea lo que depende de la sección y da una recompensa fija de XP una sola vez. Fallar no cambia el progreso. Las respuestas del examen no tocan XP, cola de repaso ni contadores de intentos, y el resultado final solo muestra aciertos y respondidas por tema.
- Examen parcial (`{ throughTopicId }`): cubre los temas incompletos desde el primero hasta ese tema, con 10 preguntas por tema (máximo 40) repartidas parejo y las mismas reglas del examen completo. Aprobar completa solo las fases de esos temas (marcadas como salteadas por examen, conservando las ya jugadas con su mejor resultado), abre el tema siguiente y da 20 XP por tema salteado una sola vez. El estado y el resultado de un intento parcial incluyen `scope: "topics"` y `coveredTopics`. Con un intento abierto de otro rango responde 409 con ese intento para ofrecer continuarlo.
- Racha: días consecutivos con al menos un intento; un día de gap la resetea.
- SRS (SM-2 simplificado): fallo → concepto a repaso (disponible ya); acierto → 3, 7, 14, 30 días; mastery lo saca de la cola.

## Contenido

El contenido es dato, no código: cada sección vive en su carpeta (`packages/content/src/systems/`, `packages/content/src/pseudocode/`, `packages/content/src/algorithms/` y `packages/content/src/paradigms/`), con un archivo por tema y un `index.ts` que ordena los temas. Se valida contra el schema Zod al cargar (`Path.parse`). Agregar una fase es agregar un objeto; el motor, la API y la app lo toman sin cambios.

- **Orden de enseñanza (S10)**: cada tarjeta declara qué conceptos enseña (`teaches`) y cada ejercicio qué conceptos necesita además del propio (`requires`). `validateLearningOrder` en `packages/shared` recorre las etapas en orden de dependencias, los temas en orden y las fases en orden, y falla al cargar con lección, ejercicio y concepto si algo se pide antes de enseñarse. `teaches` y `requires` son internos: la API los quita de las respuestas (y el examen no muestra ni explicación ni concepto).
- **Guarda independiente de la metadata**: un test de contenido (`packages/content/test/pseudocode-guard.test.ts`) detecta sintaxis de pseudocódigo en prompts, opciones, código, plantillas, pasos, huecos y texto de tarjetas (palabras clave en mayúscula, `<-`, comparaciones, aritmética sobre variables, listas `[...]`, posiciones `lista[i]`, `LONGITUD`, `DIV`, recursión y `O(...)`) y exige que el concepto correspondiente esté declarado y ya enseñado; el español común en minúscula (`si`, `para`, `y`, `leer`) no dispara nada. Hay un fixture que reproduce el viejo `tgs-l2-e3` como caso que debe fallar.
- **Sistemas y TGS** no usa pseudocódigo; **Pseudocódigo** cubre los cuatro tipos de ejercicio en orden (algoritmo, INICIO/FIN y ESCRIBIR, variables y `<-`, LEER, aritmética y actualización, intercambio con auxiliar, comparaciones, SI/SI NO, MOD, MIENTRAS, PARA y acumuladores). **Bases de algoritmos** agrega listas con posiciones desde 1, `LONGITUD`, `DIV`, recorridos, búsqueda lineal y binaria, selección/burbujeo/inserción, conteo de pasos y crecimiento (constante, logarítmico, lineal, cuadrático y notación `O(...)`), recursión y elección de estrategias. **Paradigmas de programación** suma su notación de enseñanza: `TABLA`/`MOSTRAR` para consultas declarativas, `OBJETO`/`ACCION` para objetos, `FILTRAR`/`TRANSFORMAR`/`SUMAR` para listas, hechos/reglas/preguntas lógicas, `CUANDO` para eventos y `SIEMPRE` para valores reactivos. Cada fase tiene 3-4 tarjetas con `visual` de la lista cerrada y 3-4 ejercicios.
- **Calidad**: los ids de etapa, tema, lección y ejercicio son únicos; los pasos de `order_steps` no se repiten (validado en el schema); cada `predict_output` de programa tiene una única salida aceptada exacta (las respuestas de Sistemas aceptan sinónimos cortos); y la dificultad no decrece a lo largo de todo el camino. `CONTENT_VERSION` es `0.6.0`.
