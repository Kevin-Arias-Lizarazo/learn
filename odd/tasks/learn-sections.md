# learn-sections — sections as a path of topics, 50 levels each, skip exam, calm sound

Continues `learn-game-ui.md` (its T5 roadmap and T6 rewards come after this).
Section = playable stage. Topic = one circle on the section path. Phase = one level (a `Lesson`).

## Specs

- **S1** (sound): "el sonido es horrible se deberia buscar un sonido mas parecidos de estos que te tranquiliza y relaja" — use real relaxing recordings with a licence that allows it, not generated tones.
- **S7** (sound choice, about the audition page): "me gustaron estos menos ambiente estereo" and "has un selector donde puedas seleccionar la musica" — approved: piano-calm, piano-lofi, calm-melody, rain, lake, forest, river.
- **S2** (skip exam): "poco dinamico, ejemplo si ya me se toda la parte de tgs entonces deberia podermela saltar haciendo un examen largo y sin ayudas de ningun tipo"
- **S6** (exam rules, replaces the earlier "graded only at the end"): "si pero para el examen si te cuente las faltas en caliente pero no puedas devolverte y si erras en mas del 20% directamente te saque del examen"
- **S3** (amount): "mas niveles por seccion actualmente hay 5 niveles por seccion algo insuficiente a mi parecer para interiorizar conceptos y explicar todo lo relacionado, deberia ser por ahi unas 50"
- **S4** (view): "para que no se haga tan pesado me gustaria redefinir la vista de secciones con un dibujo". The drawing, titled "Pantalla", top to bottom:
  - Header row (buttons are rectangles, see L7): diamond on the left "boton para brra lateral"; wide box in the middle "pseudo codigo(Seccion)"; diamond on the right "boton menu rapido".
  - Below, one vertical column of circles in the center, each with its label at the right: "Variames (fase 1 que es, fase 2 como leer...)", "operadores", "condicionales", "bucles", "funciones".
  - An arrow pointing down: "resto de lecciones de la seccion".
- **S5** (carried over, still binding): nothing is asked, shown in code or drawn before a card has taught it; calm rioplatense Spanish; reading areas stay still; animation everywhere else.
- **S8** (partial skip): "LA FUNCIONALIDAD DE SALTARSE PARTE DE UNA SECCION CON UN EXAMEN"

## Contract

- `Stage.topics: Topic[]`; `Topic = { id, title, description, lessons: Lesson[] }`. A lesson is a phase; its title says what the phase is about. `Stage.lessons` is replaced by topics; helpers return the flat ordered list.
- Topics unlock in order inside a section; phases unlock in order inside a topic. Completing a section still means every phase is complete.
- `GET /path`: each stage has `topics: [{ topicId, title, description, unlocked, completed, completedLessons, totalLessons, lessons: LessonProgress[] }]`, plus `completedLessons`, `totalLessons` and `exam: { available, passed, questionCount, maxMistakes, bestPercent, openAttempt }`. Keep the flat `lessons` array until the mobile app stops using it.
- Exam: 40 questions sampled evenly over the topics, one at a time, in a fixed order. Available when the section is unlocked and not complete.
  - `maxMistakes = floor(questionCount * 0.2)` (8 of 40). The mistake after that one (the 9th) ends the attempt at once as failed. Answering every question without exceeding it passes.
  - `POST /stages/:id/exam` creates or resumes the open attempt: `{ examId, stageId, status, answered, total, mistakes, maxMistakes, question: ClientExercise | null }`. Only the current question is ever sent. Questions carry no explanation, concept or any other hint.
  - `POST /exams/:examId/answers` with `{ exerciseId, answer }` accepts only the current question, once. It is final: no going back, no changing, no skipping. It returns `{ correct, status, answered, total, mistakes, maxMistakes, question, result }`, where `question` is the next one or null, and `result` is null until the attempt ends. It says right or wrong but never shows the correct answer or an explanation.
  - `result = { passed, percent, correctCount, answered, total, topics: [{ topicId, title, correct, answered }] }`. `GET /exams/:examId` returns the current state, so a closed app resumes on the same question with the same mistakes.
  - Passing completes every phase of the section, marked as skipped by exam, unlocks what depends on it, and gives one fixed XP reward once. Failing changes no lesson progress. Exam answers never touch XP, review queue or attempt counters.
  - A retry after failing samples different questions as far as the pool allows.

- Partial exam (S8): `POST /stages/:id/exam` accepts an optional `{ throughTopicId }`. It covers every incomplete topic from the first one through that topic, 10 questions per topic, at most 40, spread evenly. Same rules as the full exam: one at a time, final answers, live mistakes, `maxMistakes = floor(total * 0.2)`, no help. Passing completes the phases of those topics only (skipped by exam), opens the next topic and gives 20 XP per topic skipped, once. Without `throughTopicId` it is the full section exam, unchanged.
  - One open attempt per section. Exam state and result include `scope: "section" | "topics"` and the covered topics.
  - From the app: the current topic offers "Saltar este tema con un examen"; a locked topic offers "Saltar hasta acá con un examen", which covers the topics before it and leaves that one open to play.

## Sections

- **Sistemas y TGS**, 10 topics x 5 phases: qué es un sistema; entradas, proceso y salidas; partes y relaciones; límites y entorno; retroalimentación; subsistemas y jerarquía; propiedades (sinergia, emergencia, entropía, homeostasis, equifinalidad); tipos de sistemas; modelar un sistema; el software como sistema.
- **Pseudocódigo**, 10 topics x 5 phases: algoritmos; mostrar en pantalla; variables; leer datos; operadores; condicionales; bucles; contadores y acumuladores; funciones; resolver problemas.

## New card visuals

- `synergy`: separate parts lift little; together they lift the load
- `emergence`: simple dots move and a pattern appears that no dot has
- `entropy-order`: an ordered set drifts into disorder; energy put in restores it
- `homeostasis`: a value is pushed away and the system brings it back to its range
- `equifinality`: different paths reach the same goal
- `open-closed-system`: one system exchanges with its environment, the other does not
- `black-box`: inputs and outputs are visible, the inside is hidden, then opened
- `process-map`: a start, steps, a decision and an end connected by arrows
- `arithmetic-operators`: two numbers go through + - * / and give results
- `operator-precedence`: 2 + 3 * 4: the product resolves first, then the sum
- `logic-gates`: Y needs both true, O needs one, NO flips the value
- `nested-condition`: a second question opens only inside one branch
- `nested-loops`: for each outer turn the inner loop runs completely
- `function-machine`: a named machine is called, does its steps and goes back to the caller
- `function-parameters`: values enter the named slots of a function
- `function-return`: a function gives a value back and the caller stores it
- `counter`: a counter goes up by one only when something happens
- `trace-table`: a table fills line by line with the value of each variable
- `problem-breakdown`: a big problem splits into small ones that are solved and joined

## Pseudocode syntax for functions

`FUNCION sumar(a, b)` / body / `RETORNAR a + b` / `FIN FUNCION`; call: `total <- sumar(2, 3)`. A function without a value has no `RETORNAR` and is called on its own line: `saludar("Ana")`. Logical operators are `Y`, `O`, `NO`. No arrays: they belong to a later section.

## Tasks

- **T1** [S2 S3 S6] Topics in the content model, progress per topic, exam API; move current lessons into topics without losing progress — done, see commit "feat: organize sections into topics and add the skip exam API"
- **T2** [S1 S7] Replace generated ambients with the approved recordings; a selector for music and nature sound, combinable, with volumes; credits in the repo — code done in commit "feat(mobile): relaxing music with a selector"; done; music repeats on the beat and effects are kalimba, both chosen by ear
- **T3** [S4] Section screen from the drawing: sidebar, section title, quick menu, vertical path of topics with their phases — done and checked in the browser
- **T4** [S2 S6] Exam screens: one question at a time, live mistake counter, no going back, out at the 9th mistake, result by topic — done and checked in the browser
- **T5** [S3 S5] Systems content: 50 phases — done, read by an independent reviewer and corrected
- **T6** [S3 S5] Pseudocode content: 50 phases — done, read by an independent reviewer and corrected
- **T9** [S8 S6] Skip part of a section with an exam, API and app — done, see commit "feat: skip part of a section with an exam"
- **T8** [S3 S5] Animated visuals for the new topics (list above), same story format as the existing ones — code done in commit "feat(mobile): nineteen new diagram stories"; browser check pending in T7
- **T7** [S1 S2 S3 S4] Walk the whole result in the browser and on Android — commit pending

## Log

- **L1**: "el sonido es horrible se deberia buscar un sonido mas parecidos de estos que te tranquiliza y relaja , el aprendizaje tiene mejor pinta pero parece poco dinamico, ejemplo si ya me se toda la parte de tgs entonces deberia podermela saltar haciendo un examen largo y sin ayudas de ningun tipo, mas niveles por seccion actualmente hay 5 niveles por seccion algo insuficiente a mi parecer para interiorizar conceptos y explicar todo lo relacionado, deberia ser por ahi unas 50, para que no se haga tan pesado me gustaria redefinir la vista de secciones con un dibujo" (drawing described in S4)
- **L2** (choices made by the agent, open to change by the user): 40 questions and 80% to pass; the topic lists above beyond the five names in the drawing; the sidebar lists sections with progress; the quick menu holds review, exam, sound and roadmap.
- **L3** (exam rules changed by the user): "si pero para el examen si te cuente las faltas en caliente pero no puedas devolverte y si erras en mas del 20% directamente te saque del examen"
- **L4** (after listening to the audition page): "me gustaron estos menos ambiente estereo ... has un selector donde puedas seleccionar la musica"
- **L5** (user): "podrias mover la musica al final, es que estoy usando el canal de audio" — no test may play audio until the user says so; remaining music checks go last.
- **L6** (evidence, browser with a test database): drawing layout, sidebar, quick menu, exam intro; 8 mistakes stay in, the 9th ends the exam; a pass with exactly 8 mistakes completes 50/50 and unlocks the next section. Independent readers found concept errors in both sections; fixes in progress.
- **L7** (user): "si, solo una cosa el hecho de que los menos (barra lateral y menu rapido los haya dibujado de rectangulos no significa que deberian serlo era para que se identificaran rapidos, si me preguntas a mi deberian ser rectangulos por un tema de visibilidad" — the diamonds were only markers in the drawing; both buttons are now labelled rectangles. The rest of this version is approved.
- **L8** (user): "ALGO RAPIDO, DELEGALO DE SER POSIBLE LA FUNCIONALIDAD DE SALTARSE PARTE DE UNA SECCION CON UN EXAMEN"
- **L9** (evidence and lesson): partial exam walked in the browser with a test database (2 topics, 20 questions, 4 mistakes; resume after reload; result; next topic open). A browser test reached the real API on reload and created an empty exam in the user's database; it was removed after a backup. Test the app with its own server: `EXPO_PUBLIC_API_URL=http://localhost:3001 npx expo start --web --port 8082`, never by redirecting requests from the page. The same incident showed that resuming a missing exam silently started a new one; fixed.
- **L10** (user): "audio vamos con esa"; picked the kalimba family for every effect on an audition page. Effects are built from one CC0 recording. Checked in the isolated browser app: right sound at the right moment, music repeats whole, nature crossfades, silence on leaving.
