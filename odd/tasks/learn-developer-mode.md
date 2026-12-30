# learn-developer-mode — put the app at any section and level

A locked section of the app that, once unlocked with a signed code, sets where the learner is. New content is tested by going straight to it.

## Specs

- **S1** (user): "abrir el motor de la app para poder setear el nivel y la seccion en la que se encuentra, asi si se agrega una nueva no tenemos que re testear el resto, solo la nueva parte"
- **S2** (user): "este modo evidentemente no es reversible"
- **S3** (user): "que compruebe si el codigo que le dieron es compatible con la hora mas la seed mas el string random, para que no se pueda adivinar"; "solo hora sin minutos"; "un string que se genera aleatoriamente al entrar al apartado"
- **S4** (user), about the change of hour: "si eres desarrollador te esperas": only the current hour is valid.
- **S5** (user), about explanations on screen: "nada de eso es el apartado de desarrollo y que le importa al usuario final". No help texts, no expiry, no reason when a code fails.
- **S6** (agreed): the app can check a code but never create one. "Ir ahí" works on a separate test progress; the real one is never changed.

## Design, binding

**Code.** Ed25519 with `node:crypto`, no new dependency. Message, UTF-8: `learn-developer|<string>|<build>|<YYYY-MM-DDTHH>` with the hour in UTC and `<build>` the app version. The code is the signature in base64url without padding (86 characters); spaces and line breaks around or inside a pasted code are ignored. `apps/api/src/developer-code.ts` holds the message and the check; the signing script reuses the message function, so both can never differ.

**Keys.** One 32-byte random seed per app version in `.developer-keys/<version>.seed` (hex), git-ignored, created by `scripts/package-desktop.mjs` when missing and reused when present. Only the public key goes into the build (esbuild `define` of `process.env.LEARN_DEVELOPER_KEY`). Neither the seed nor the private key may appear in any file of the package: the packaging script checks it and fails otherwise. `pnpm developer:code <string> [--build <version>]` prints only the code; clear error if there is no seed for that version.

**API** (`apps/api/src/developer.ts`, `buildApp` option `developerKey`, an injectable clock for tests).
- `GET /developer` -> `{ available, unlocked, testing, challenge? }`. `available` is false without a key and not unlocked. When available and locked, every GET makes a new `challenge` (`randomBytes`, 16 characters from A-Z2-7) kept only in memory; only the last one is valid.
- `POST /developer/unlock { code }` -> same shape, or 403 `{ error: "invalid code" }` whatever the reason. A used challenge stops being valid. Unlocking is stored in the real progress database (`state` key `developer`) and nothing can undo it.
- `POST /developer/go { lessonId }` -> 403 when locked, 404 for an unknown lesson. Empties the test progress, completes what the lesson needs, starts using the test progress and answers the same shape.
- `POST /developer/progress { testing }` -> 403 when locked. Switches between real and test progress without changing either. The choice survives a restart.
- Test progress is another database file next to the real one (`<dbPath>.test.db`; `:memory:` when the real one is), opened only when unlocked. Every existing route works on the progress in use. Applying new material adapts both.
- `src/server.ts` run from source: `LEARN_DEVELOPER=1` starts unlocked without a code and without writing the mark in the real database. This option is only read in the `isMain` block, so it does not exist in the build.

**Going to a level.** Every phase of every section the chosen one depends on (transitively), every previous topic of its section and every previous phase of its topic are completed by the functions that grade a right answer and complete a phase, so XP, streak and opened phases are what playing perfectly would give. The result is checked with `getPath`: the chosen phase is open and not completed, and the one after it is closed. All in one transaction: if anything fails the previous test progress stays. The last phase of the whole path has to take less than 5 s.

**App.** Quick menu row "Desarrollador", only when `available` or `unlocked`. Screen `/desarrollador`:
- Locked: the string (selectable, with nothing else around it but its label "Código de esta pantalla"), a field "Código de desbloqueo", the button "Desbloquear" and one line: "Este modo no se puede quitar." A failed code shows "Código incorrecto."
- Unlocked: choose section, topic and level (labelled lists, not free text) and the button "Ir ahí", which ends on that section. A two-option switch "Mi progreso" / "Progreso de prueba".
- While testing, the section screen shows a thin bar "Progreso de prueba", with the button "Desarrollador".
Spanish with voseo, the components of the kit, works at 360 px wide and with the phone keyboard open.

## Tasks

- **T1** [S1-S4 S6] Codes, keys, API, tests
- **T2** [S1 S2 S5 S6] Screen, bar, menu row, tests
- **T3** [S3 S6] Packaging, signing command, README, app version 0.3.0
- **T4** Parent: review, independent check of the lock, trial on the packaged build and on Android

## Log

- **L1** (user): "seria ejemplo tener un apartado de desarrollador con el cual poder setear el estado de la aplicacion, ayudame a definir como lo quiero"
- **L2** (user): "si", to start with the definition above.
- **L3** Independent check: the lock held in 105 attempts; a damaged test database stopped the app from starting, fixed with tests.
