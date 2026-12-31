# learn-write-code — an exercise where the learner writes the program

A small text editor inside the lesson. What is written is run and checked by what it does, never compared with one solution text.

## Specs

- **S1** (user): "nuevo tipo de ejercicio, para saber si se aprendieron la sintaxis necesitamos un tipo de ejercicio tipo editor de texto"
- **S2** (user): "un nuevo desafio que se llame proyecto o algo asi donde te den un problema y tenga que resolverse con muy poca ayuda, has el del primer tipo y despues vuelve para las especificaciones de la segunda". Out of this document: only S1 is built here.
- **S3** (standing rules): nothing is asked before it is taught; exercises stand alone; interface in Spanish with voseo, clear and short; works on a phone; reduced motion.

## Design, binding

**Exercise** `kind: "write_code"`: `{ id, prompt, starter?: string[], mustUse?: string[], tests: [{ inputs: string[], output: string[] }] (1-5), solution: string[], explanation, concept, requires }`. `mustUse` are words of the language (`PARA`, `FUNCION`) that the program has to contain outside texts and comments. The content schema, `EXERCISE_KINDS`, answers, grading, exam questions, review and `correctAnswer` know it. Loading content checks that the solution passes its own tests and `mustUse`, that the starter alone does not, and that the solution has at most 30 lines. `avoid?: string[]` are words of the language that it must not contain outside texts and comments; a program that has one is wrong with `{ forbidden: "PARA" }`, and the screen says "No uses: PARA".

**Engine** `packages/shared/src/pseudocode/`: one interpreter for all the notation the course teaches, made from the three test helpers in `packages/content/test/helpers/{interpreter,objects,paradigms}.ts`, which disappear or become thin calls to it; the content tests use the engine. No `eval` nor `Function`. It never throws for a learner's text: `runPseudocode(lines, inputs)` -> `{ output: string[], error?: { line: number (1-based), message } }`, with whatever was printed before the error.
- Messages in Spanish with voseo, one sentence, that name what is wrong and never show the solution: an unknown instruction (with "¿Quisiste escribir ESCRIBIR?" when one is close), a block without its end (pointing at the line that opens it), an end without a block, a missing ENTONCES or HACER, a text without its closing quote, a variable or function that does not exist, a wrong number of parameters, a position outside a list, a division by zero, LEER without data left, a missing INICIO or FIN.
- Forgiving in what is not syntax: words of the language in lower case or with accents, `←` or `<-`, curly quotes, tabs, trailing spaces, blank lines. Names keep their case.
- Safe: 100,000 steps, 500 printed lines, texts of 10,000 characters, lists and structures of 10,000 elements, 200 nested calls, 200 lines and 8,000 characters of program. Any limit ends as an error with its line ("El programa no termina: revisá la condición del MIENTRAS." for steps). The worst program ends in less than 1 s and cannot exhaust memory.

**API**.
- `GET /lessons/:id` sends of this exercise: prompt, starter, mustUse, the first test as `example` and nothing else (no solution, no other tests).
- `POST /exercises/:exerciseId/run { code: string }` -> `{ output, error? }` with the inputs of the first test. It changes nothing stored. 404 unknown or another kind, 403 when its phase is locked, 400 for a wrong body or a text over the limit.
- Answer `{ code: string }`. Right when every test gives exactly its output (compared line by line, ignoring trailing spaces, numbers and texts as printed) and `mustUse` is met.
- The grade of this kind adds `solution: string[]` and, when wrong, `failure`: the error with its line; or `{ inputs, expected, got }` of the first test that fails; or `{ missing: "PARA" }`. In an exam none of these are sent.

**App** `components/exercises/WriteCodeExercise.tsx`.
- Multi-line editor in a monospace font with line numbers that stay aligned with their lines, no autocorrect, no automatic capitals, no spell check and no smart quotes. It grows with the text (at least 6 lines). Long lines scroll sideways instead of wrapping, so the numbers never lie; if a platform cannot, the number stays beside the first visual line.
- Enter keeps the indentation of the line, two spaces more after a line that opens a block. Tab inserts two spaces on the web without leaving the field; Escape then Tab leaves it.
- A row of keys over the keyboard with what is hard to type on a phone: `←` `"` `(` `)` `[` `]` `,` `<=` `>=` `<>` and indentation. Never words of the language: writing them is the exercise. Each inserts at the cursor and keeps the focus.
- Above the editor: "Tiene que mostrar" with the output of the example and, if it has inputs, "Con estos datos". `mustUse` as "Usá: PARA".
- Button "Probar" (never in exams): shows what the program printed, or the error with its line marked in the editor. "Corregir" as in the others.
- After a wrong answer, the feedback shows the failure in one block (line and message; or data, expected and what came out) and "Una forma de hacerlo" with the solution. After a right one only the usual feedback.
- The keyboard never hides the line being written nor the buttons cannot be reached. 360 px wide, reduced motion, labels for screen readers.

## Tasks

- **T1** [S1 S3] Engine, with every program of the course as its test
- **T2** [S1] Schema, API, exam, review, developer mode
- **T3** [S1 S3] Editor in lesson, exam and review
- **T4** Parent: exercises for the course (content 0.14.0), README
- **T5** [S1] After the independent check: time limits, lists compared by content, clearer messages, `avoid`
- **T6** Parent: independent check of the engine, trial on screen

## Log

- **L1** (user): the text of S1 and S2, one request.
- **L2** Independent check of `93e824c`: no escape, no leak, no write. To fix: two programs over 1 s that freeze the server, up to 3.4 s when grading; a program without INICIO read as facts; `l == []` always false; misleading messages (`=>`, "SI NO condition", FUNCION inside CLASE, `FIN.`, names with spaces or hyphens, text without quotes, capitals of a name, words of other languages); prompts that forbid something nobody checks.
- **L3** Decided: 30 lines of solution, because the programs with several classes need them.
