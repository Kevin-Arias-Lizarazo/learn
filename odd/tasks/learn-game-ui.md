# learn-game-ui — learn feels like a videogame

Animated, guided UI for the Expo app plus the content/unlock fixes it depends on.
First delivery: T1-T4 (one complete lesson the user can try). T5-T8 wait for the user's feedback on it.

## Specs

- **S1** (animation): "quiero animaciones para todo que paresca casi un videojugo de la cantidad de animaciones"
- **S2** (guided lesson): "que no sean tan compactas sino mas bien sean mas tranquilas, que haya algo mas guiado con una ui con animaciones, barrita de progreso de la leccion y asi"
- **S3** (roadmap): "me gustaria que saliera como una hoja de ruta desde algun menu de como se avanza" and "haces un grafo de como se van desbloqueando secciones"
- **S4** (order and scope): "esto no va ir en este orden especifico a excepcion de los primeros 2 que creo yo que es la base para cualquier desarrollo"; "de momento solo vamos a poner lo de las tgs y las bases de pseudo codigo"
- **S5** (future sections, all listed on the roadmap): "bases de lo que es un algoritmo", "que son los paradigmas de programacion", "programacion orientada a objetos", "programacion funcional", "estructuras de datos", "que es un requerimiento, que es una feature, como levantar un requerimiento, como hacer un mapa de procesos", "arquitecturas", "patrones de diseño"
- **S6** (method): "mejor busca como enrutar y todo desde la documentacion en lugar de inventarte soluciones" — check official docs for the installed version before using a library API.
- **S7** (approved plan): space theme (each section is a planet, the map is a galaxy); a small robot mascot drawn in code; the screen stays still while the learner reads; celebration size matches the achievement; reduced motion respected; sound can be muted.

- **S8** (feedback, more motion): "mas animaciones a mi parecer hay pocas o son muy cortas"
- **S9** (feedback, sound): "agregar sonido segun la leccion"
- **S10** (feedback, order of teaching): "mala categorizacion de informacion en una parte se preguntan condicionales sin haberlos visto y asi" — nothing may be asked, shown in code or needed by an exercise before a card has taught it.

## Tasks

- **T1** [S3 S4 S5] Unique stage ids with a test; unlock by `dependsOn` graph instead of list position; only TGS and pseudocode playable, everything else planned — done, see commit "feat: unlock sections by dependency graph"
- **T2** [S1 S6] Upgrade Expo from SDK 52 to the current stable SDK; install Reanimated 4, gesture-handler, SVG, haptics and audio with the versions that SDK selects; app still runs on web — done, see commit "build(mobile): upgrade to Expo SDK 58"
- **T3** [S1 S7] Animation foundation: `theme.ts` tokens, reusable animated kit, sound/haptics with mute, reduced motion — done, see commit "feat(mobile): animated guided lessons"
- **T4** [S1 S2 S7] Guided lesson: short theory cards with animated diagrams, animated progress bar, correct/wrong feedback, combo, drag to order; render every `___` when a line has several blanks — done, see commits "feat: add theory cards to lessons" and "feat(mobile): animated guided lessons"
- **T5** [S3 S7] Roadmap as an animated galaxy map, reachable from a menu — done, see commit "feat(mobile): galaxy roadmap, rewards and Orbit the robot"
- **T6** [S1 S7] Lesson-end celebration, streak and level, animated welcome, robot mascot — done, see commit "feat(mobile): galaxy roadmap, rewards and Orbit the robot"
- **T7** [S2 S10] Re-sequence content: more, shorter lessons; cards declare what they teach, exercises what they need, validated by tests; remove code from the systems section — done, see commit "feat(content): teach every concept before asking it"
- **T8** [S1] Measure smoothness on Android and walk the whole flow on web and Android — commit pending
- **T9** [S1 S8] Longer, richer and more numerous animations in lesson, path and welcome; visuals for every pseudocode card — done, see commit "feat(mobile): longer diagram stories and lesson soundscapes"
- **T10** [S9] Soundscape per lesson plus effects synchronized with each diagram — done, see commit "feat(mobile): longer diagram stories and lesson soundscapes"

## Log

- **L1**: "haber has un super plan para esto , quiero animaciones para todo que paresca casi un videojugo de la cantidad de animaciones"
- **L2** (plan approved; space theme and robot mascot were the stated defaults): "dale"
- **L3** (evidence): `stage-2` is the id of both the pseudocode and the data-structures stages; Expo SDK 52 bundles Reanimated ~3.16.1, and Reanimated 3 is no longer maintained per its docs.
- **L4** (evidence): on SDK 58 in the web browser, welcome -> path -> theory -> wrong answer -> correct answer works and XP persists (10). Android not run yet. Found: only the first `___` of a line is rendered as a blank.
- **L5** (evidence, web only): full tgs-l1 lesson played: 5 cards, wrong answer, multi-blank, combo x3, drag first->last, arrow reorder, completion and unlock of tgs-l2; mute survives reload. Not run on Android; reduced motion and audible sound not checked. Reorder gesture needs `runOnJS: true` (callbacks set React state).
- **L6** (follow-up for T6): completion shows xpEarned as correctCount * 10, which is wrong on retries or replays; it must report the XP really earned.
- **L7** (user feedback after playing the first lesson): "mas animaciones a mi parecer hay pocas o son muy cortas, agregar sonido segun la leccion, mala categorizacion de informacion en una parte se preguntan condicionales sin haberlos visto y asi"
- **L8** (evidence): tgs-l2-e3 shows SI/SI NO before pseudocode; s1-l1 uses variables before s1-l2; MOD, Y/O, PASO, accumulators and swap variables are asked without a card. s1-l4-e4 repeats the step "LEER n".
- **L9** (evidence, web only): final frame of all 18 visuals reviewed in the browser; 7 ambients play one at a time, stop on leaving, music and effects mute separately; all 56 exercises accept their stored answer. Not listened to by a human yet, not run on Android. `apps/mobile/src/visuals/layout.ts` mirrors component coordinates by hand: update both together.
- **L10** (evidence, browser, audio blocked): intro and greeting, wrong and right feedback, end of phase with real XP and next phase, levels in the sidebar, galaxy map, unlock after passing the exam, planet sheets. T8 (Android) waits for a running device: the device tool of this environment is missing.
