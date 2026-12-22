# learn-app — App para aprender algoritmia y desarrollo de software

App móvil (React Native/Expo) tipo Duolingo: camino único integral por etapas con curva de aprendizaje medida, evaluación mixta progresiva, contenido servido por API.

## Specs

- **S1** (solicitud original): "quiero hacer una aplicacion para apreder algoritmia, y otras cosas relacionadas a desarrollo de softare"
- **S2** (formato): "quiero que sea algo pensado por etapas y asi tipo duolingo con una curva de aprendizaje medida" → etapas con desbloqueo secuencial, XP, racha y repaso espaciado (SRS) de conceptos fallados.
- **S3** (plataforma): "App móvil" con React Native/Expo — "creo que lo mejor es usar react native, para poder depurarla en el pc".
- **S4** (evaluación): "Mixto progresivo" — lecciones conceptuales con ejercicios interactivos primero (opción múltiple, completar pseudocódigo, ordenar pasos, predecir salida); código real ejecutable a partir de etapas avanzadas.
- **S5** (contenido): "Camino único integral" — "primero pseudo codigo, despues orientacion a objetos, despues arquitectura". Etapas: 1) Lógica y pseudocódigo, 2) Estructuras de datos, 3) Algoritmia (Big-O, búsqueda, ordenamiento), 4) Lenguaje real (traducción de pseudocódigo), 5) POO, 6) Arquitectura y prácticas (Git, testing, capas).
- **S6** (comunicación): "lo que me gustaria es que vaya por api por lo cual creo que lo mejor es definir las estructuras y formas de comunicar" → contrato API-first: schema Zod del contenido y del protocolo móvil↔API definidos antes de las pantallas.

## Tasks

- **T1** [S6] Scaffold monorepo pnpm + TypeScript (packages `shared`, `content`, `api` vacíos) — commit `89e96d0`
- **T2** [S6] Contrato de datos: schema Zod de contenido (Path/Stage/Lesson/Exercise con 4 tipos) y tipos del protocolo móvil↔API en `packages/shared` — commit `45a6263`
- **T3** [S2] Motor de progresión en `shared`: XP por ejercicio, umbrales de lección, desbloqueo de lección/etapa, racha — tests — commit `81d1132`
- **T4** [S2] Programador SRS (SM-2 simplificado) en `shared` — tests — commit `38df13b` (fix `fix(shared): correct SRS ladder expectation in test`)
- **T5** [S5] Contenido semilla etapa 1 (pseudocódigo): 4 lecciones con los 4 tipos de ejercicio, validado contra el schema — commit `c50c7e2` (incluye etapas 2-3 preview)
- **T6** [S6][S4] API Fastify + SQLite: `GET /path`, `GET /stages/:id`, `GET /lessons/:id`, `POST /lessons/:id/attempts`, `GET /review`, `POST /review/:id/attempts`; gradado en servidor sin exponer respuestas; tests de integración — commit `310a7f8`
- **T7** [S3] App Expo RN: navegación Camino/Lección/Repaso conectada a la API — commit `438b158`
- **T8** [S4] Reproductor de lección con los 4 tipos de ejercicio + pantalla de resultados — commit `438b158` (repaso graduado server-side, corrección del contrato en el mismo commit)
- **T9** [S6] README con setup y contrato API — commit `601bc46`

## Log

- **L1**: "quiero hacer una aplicacion para apreder algoritmia, y otras cosas relacionadas a desarrollo de softare, quiero que sea algo pensado por etapas y asi tipo duolingo con una curva de aprendizaje medida"
- **L2** (respuestas de definición): plataforma "App móvil"; evaluación "Mixto progresivo"; contenido "Camino único integral"; stack (textual): "primero pseudo codigo, despues orientacion a objetos, despues arquitectura, como evidentemente para hacerla movil, creo que lo mejor es usar react native, para poder depurarla en el pc, evidentemente lo que me gustaria es que vaya por api por lo cual creo que lo mejor es definir las estructuras y formas de comunicar"
