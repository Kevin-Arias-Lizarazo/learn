# learn-projects — one real problem, an empty editor and very little help

A place in the menu with problems to solve by writing a whole program. They come with the material, so more can be added without a new build.

## Specs

- **S1** (user): "un nuevo desafio que se llame proyecto o algo asi donde te den un problema y tenga que resolverse con muy poca ayuda"
- **S2** (user's answers): in its own place of the menu, "para elegir cuál hacer"; "No: da un premio especial, pero no traba el camino"; "Un solo problema, de una vez (10 a 20 minutos)"; "Solo el resultado de las pruebas: qué dio y qué esperaba"; "Los que quieras; se guarda lo escrito para seguir otro día".
- **S3** (user): "ejemplo para algoritmia sea un problema con un enunciado largo que describa un problema o fisico o matematico con ya la solucion desarrollada y que solo haya que pasarla a codigo , ese seria un ejemplo"
- **S4** (user): "que pueda haber mas de uno por seccion, inicialmente trabaja uno por sesion pero despues ya se agregan mas"
- **S5** (agreed): a project opens when its section is finished; 100 XP and a medal with its name, only once; the solution is never seen before solving it.

## Design, binding

**Content.** `projects` in the path, optional (`[]` without it, so older material stays valid): `{ id, stageId, title, statement: string[] (paragraphs), mustUse?, avoid?, tests: [{ inputs, output }] (2-6), solution: string[] (at most 60 lines), requires: string[] }`. Any number per section. Loading checks: unique ids (also against phases and exercises), a section that exists, the solution right for its tests and words, an empty program wrong, and every concept of `requires` taught in the section or in the ones it depends on. The pack script also refuses to lose a published project.

**Stored.** New table `projects (user_id, project_id, code, completed_at)`, created if missing; no other table changes. Progress of a project that left the material stays stored.

**API.**
- `GET /projects` -> `{ projects: [{ id, title, stageId, stageTitle, unlocked, started, completed }] }` in the order of the sections and then as authored.
- `GET /projects/:id` -> `{ id, title, stageTitle, statement, mustUse?, avoid?, example: { inputs, output }, code, completed, solution? }`: `code` is what was saved (`""` at first), `example` is the first test, `solution` only when completed. 404 unknown, 403 locked.
- `PUT /projects/:id/code { code }` saves the text (at most 8,000 characters), whatever it is.
- `POST /projects/:id/run { code }` -> as the exercise one, with the example. Stores nothing.
- `POST /projects/:id/check { code }` saves the text, runs every test and answers `{ correct, passed, total, failure?, xpEarned, xp, solution? }`. `failure` as in the exercises, of the first test that fails: here the data and the expected output of that test are shown. The first time that it is right: completed, 100 XP, and it counts for the streak. Later: 0 XP and it stays completed, even if a new text is wrong.
- Open when every phase of its section is completed. Once open it never closes again (as in `rememberOpened`), and one started or completed is always open.
- Developer mode: `POST /developer/go { stageId }` leaves that whole section finished, with everything it needs.

**App.**
- Quick menu row "Proyectos" ("2 de 7 resueltos"), only when the material has any. Screen `/proyectos`: cards by section with title and state: "Por empezar", "Empezado", "Resuelto" with its medal, or locked with "Se abre al terminar <section>".
- Screen `/proyecto/:id`: statement in short paragraphs, "Con estos datos" and "Tiene que mostrar" of the example, "Usá" and "No uses" if there are, the editor of the exercise (empty, never a starter), "Probar" and "Entregar". On a wide screen (900 px or more) statement and editor side by side, each with its own scroll; on a phone one above the other, and the statement can be folded.
- What is written is saved by itself 800 ms after the last key and when leaving, with a small "Guardado". A failed save says "No se pudo guardar" and tries again every 5 s and with the next key; what the server does not have is kept on the device and comes back when the project is opened again. Returning finds the text as it was.
- After "Entregar": wrong, "Pasaron 2 de 4 pruebas" and the failure block, nothing else, and the editor stays open to go on. Right the first time, the celebration of the kit with the medal, "+100 XP" and "Una forma de hacerlo" with the solution. A solved one can be opened, changed and delivered again.
- Developer screen: the list of levels ends with "Sección terminada".
- The section screen, when a section has just been finished and has open projects, does not interrupt: the menu button shows a small dot until the list is opened.
Spanish with voseo, the components of the kit, 360 px, phone keyboard open, reduced motion, labels for screen readers.

## Tasks

- **T1** [S1 S2 S4 S5] Schema, storage, API, developer mode, pack script
- **T2** [S1 S2 S5] Screens
- **T3** Parent [S3 S4]: seven projects, content 0.15.0, README
- **T4** Parent: independent check of stored progress and solutions, trial on screen

## Log

- **L1** (user): the text of S1, then the form of S2, S3 and S4.
- **L2** Independent check of `9a20fbd`: storage, XP, opening and solutions held. Fixed: text lost when leaving without connection; rules missing in the statements of Kiosco, Raíz and Mediciones. Left: the dot of new projects is shared by the real and the test progress; two tabs can cross progress when one switches it.
