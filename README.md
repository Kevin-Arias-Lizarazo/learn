# learn

App estilo Duolingo para aprender algoritmia y desarrollo de software: un camino único por etapas con curva de aprendizaje medida, XP, racha y repaso espaciado (SRS) de los conceptos que fallás.

## Estructura

Monorepo pnpm:

| Paquete | Qué es |
| --- | --- |
| `packages/shared` | Contrato de datos: schema Zod del contenido, tipos del protocolo móvil↔API, motor de progresión y SRS (todo testeado, sin I/O) |
| `packages/content` | Contenido semilla: etapas, lecciones y ejercicios (JSON-like tipado, validado al cargar) |
| `apps/api` | API Fastify + SQLite: gradado en servidor, progreso, cola de repaso |
| `apps/mobile` | App Expo (React Native): camino, reproductor de lecciones, repaso |

## El camino (etapas)

Etapas jugables (por ahora solo las dos primeras):

1. **Sistemas y TGS** (`stage-tgs`)
2. **Pseudocódigo** (`stage-pseudocode`) — depende de TGS (`dependsOn: ["stage-tgs"]`)

El resto de la hoja de ruta son secciones planificadas (`planned` en `GET /path`), con su propio `dependsOn` en grafo: bases de algoritmos, estructuras de datos, paradigmas de programación, programación orientada a objetos, programación funcional, requerimientos y procesos, arquitecturas y patrones de diseño. Todas dependen eventualmente de pseudocódigo. Las lecciones ya escritas de estructuras de datos y algoritmia quedan en el repo, sin usar todavía por el camino.

Las lecciones usan 4 tipos de ejercicio: opción múltiple, completar pseudocódigo, ordenar pasos y predecir la salida. La etapa de Sistemas no usa pseudocódigo (opción múltiple, completar y ordenar); la de Pseudocódigo cubre los cuatro.

En la app, todas las lecciones arrancan con tarjetas cortas de teoría (3-4 por lección) con diagramas animados que se reproducen una vez al entrar y se pueden repetir, y cada lección declara un `soundscape` ambiental. El tema espacial, los componentes animados, el feedback con sonido/háptica silenciable y la reducción de movimiento viven en `apps/mobile/src/theme.ts`, `apps/mobile/src/components/kit` y `apps/mobile/src/feedback.ts`.

## Cómo corre

Requisitos: Node ≥ 22, pnpm ≥ 9.

```bash
pnpm install
pnpm test        # suites de shared, content, api y mobile
pnpm build       # compila los 3 paquetes TS

# regenerar los sonidos cortos de feedback (WAV sintetizados, sin descargas)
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
| `GET /path` | Camino completo con XP, racha, estado de desbloqueo por lección, `dependsOn` por etapa y secciones planificadas (`planned`) |
| `GET /stages/:id` | Una etapa con su progreso |
| `GET /lessons/:id` | Teoría + ejercicios sin respuestas |
| `POST /lessons/:id/attempts` | Corrige una respuesta; devuelve veredicto, explicación, XP ganado |
| `POST /lessons/:id/complete` | Cierra la lección; umbral 70% la marca completada y desbloquea la siguiente |
| `GET /review` | Conceptos vencidos de la cola SRS (con ejercicio sin respuestas) |
| `POST /review/attempts` | Corrige un repaso server-side y avanza/resetea su nivel SRS |

### Reglas de progresión (`packages/shared/src/progression.ts`)

- XP: 10 por ejercicio correcto al primer intento, 3 en reintento, 0 si falla.
- Lección completada: ≥ 70% de ejercicios correctos.
- Desbloqueo: una lección se abre cuando la anterior está completada; una etapa se abre cuando todas las etapas de las que depende (`dependsOn`) están completas. Sin dependencias, la etapa está abierta. XP es recompensa, no bloqueo.
- Racha: días consecutivos con al menos un intento; un día de gap la resetea.
- SRS (SM-2 simplificado): fallo → concepto a repaso (disponible ya); acierto → 3, 7, 14, 30 días; mastery lo saca de la cola.

## Contenido

El contenido es dato, no código: se declara en `packages/content/src/stage*.ts` y se valida contra el schema Zod al cargar (`Path.parse`). Agregar una lección es agregar un objeto; el motor, la API y la app lo toman sin cambios.

- **Orden de enseñanza (S10)**: cada tarjeta declara qué conceptos enseña (`teaches`) y cada ejercicio qué conceptos necesita además del propio (`requires`). `validateLearningOrder` en `packages/shared` recorre las etapas en orden de dependencias y las lecciones en orden, y falla al cargar con lección, ejercicio y concepto si algo se pide antes de enseñarse. `teaches` y `requires` son internos: la API los quita de las respuestas.
- **Guarda independiente de la metadata**: un test de contenido (`packages/content/test/pseudocode-guard.test.ts`) detecta sintaxis de pseudocódigo en prompts, opciones, código, plantillas, pasos, huecos y texto de tarjetas (palabras clave en mayúscula, `<-`, comparaciones, aritmética sobre variables, etc.) y exige que el concepto correspondiente esté declarado y ya enseñado; el español común en minúscula (`si`, `para`, `y`, `leer`) no dispara nada. Hay un fixture que reproduce el viejo `tgs-l2-e3` como caso que debe fallar.
- **Sistemas y TGS** tiene 5 lecciones cortas sin pseudocódigo alguno; **Pseudocódigo** tiene 11 lecciones cortas en orden (algoritmo, INICIO/FIN y ESCRIBIR, variables y `<-`, LEER, aritmética y actualización, intercambio con auxiliar, comparaciones, SI/SI NO, MOD, MIENTRAS, PARA y acumuladores). Cada lección tiene 3-4 tarjetas con `visual` de la lista cerrada y 3-4 ejercicios.
- **Calidad**: los pasos de `order_steps` no se repiten (validado en el schema), cada `predict_output` tiene una única salida aceptada exacta y la dificultad crece de forma estricta a lo largo de todo el camino. `CONTENT_VERSION` es `0.3.0`.
