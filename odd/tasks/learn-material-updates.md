# learn-material-updates — new sections, phases and drawings without a new build

The downloaded app keeps profile and progress on the computer and gets its material (sections, phases, exercises, drawings, images) from a published pack.

## Specs

- **S1** (user): "el chiste es que se pudiera extender agregando sin rehacer builds"
- **S2** (user): "lo que quiero es que los perfiles se mantengan en local y el progreso tambien pero se pueda actualizar el material desde un servidor donde se encuentren las secciones, y los niveles y imagenes"
- **S3** (user's choices): one profile per computer, as now. The server is GitHub: "desde github si se puede pues me valdria solo una duda como bajo niveles del github y las animaciones nuevas, con una pagina de versionado?" The address is configurable, so it can move to a VPS.

## Design, binding

**Pack.** `material-<version>.json` = `{ format: 1, version, path, scenes }`: `path` is what `LEARN_PATH` is today and `scenes` is `SCENE_SOURCES` (plain data). `latest.json` = `{ format: 1, version, minApp, file, sha256, size, images: [{ name, sha256, size }], notes }`. `versions.json` = list of `{ version, date, notes, phases }`, newest first. Zod schemas for the three live in `packages/shared/src/material.ts`, with a schema for a scene source that accepts every current scene.

**Images.** A lesson card may have `image: { name, alt }` besides or instead of `visual`. Names match `^[a-z0-9-]+\.(png|jpg|webp)$` (no svg). They are published in `images/` and served by the API at `GET /material/images/:name`. None exists yet: support and tests only.

**API** (`apps/api/src/material.ts`). `LEARN_PATH` stops being imported by `learning.ts`, `exam.ts` and `server.ts`: they read the current material.
- Start: use the newest valid of bundled and stored material (`<materialDir>/current.json`). A stored pack that does not parse, has another `format` or is older than the bundled one is ignored.
- Check: in the background after start, never delaying it, only if a `materialUrl` is set: fetch `latest.json` (10 s timeout), skip if not newer or if `minApp` is above the app version, download the file and its images, check size (at most 20 MB in all) and sha256, validate schema, stage graph and learning order, and write with a temporary file plus rename. Any failure leaves everything as it was and is reported only in the status.
- `GET /material` -> `{ version, status: "current" | "checking" | "ready" | "offline" | "app-too-old" | "failed", next?: { version, notes } }`. `POST /material/apply` switches to the downloaded pack without restarting and answers the same shape. The next start uses it anyway.
- `GET /lessons/:id` also returns `scenes`: the sources of the scenes its cards use.
- The dev server (`server.ts`) does not update unless `MATERIAL_URL` is set. `desktop.ts` uses `https://kevin-arias-lizarazo.github.io/learn/` by default, `MATERIAL_URL` replaces it and `MATERIAL_URL=off` disables it. Only `https:` addresses, or `http:` to localhost.

**Progress is never lost or closed again.** Progress is stored by id and stays even if an id is not in the material. A section, topic or phase where the learner already completed something stays open when the new material adds phases before it or adds phases to a section that was complete. An open exam whose questions no longer exist is discarded and a new one can start.

**App.** `LessonVisual` draws, in this order: the scene that came with the lesson, a scene in the build, a component of the build, nothing. An unknown or broken drawing never breaks the lesson. The section screen shows a calm labelled bar when the status is `ready` ("Hay material nuevo", the notes, button "Usar ahora") and one line when it is `app-too-old` ("Hay una versión nueva de la app para descargar"). Other statuses show nothing. The quick menu shows "Material <version>". Spanish with voseo.

**Publishing.** `pnpm material:pack` writes the files to `release/material/` with `minApp` and notes given as arguments. It fails if a lesson or exercise id of the previous published version is missing, or if the version is not newer. It also writes `index.html`: a plain page with the versions, dates, notes and downloads of the build. The parent publishes it to the `gh-pages` branch.

## Tasks

- **T1** [S1 S2 S3] Schemas, material in the API, updates, progress rules, tests
- **T2** [S1 S2] Scenes and images from the lesson, update bar, menu line, tests
- **T3** [S3] Pack script, versions page, README, app version 0.2.0
- **T4** Parent: review, isolated end-to-end test (old build gets a new section), publish gh-pages and release 0.2.0

## Log

- **L1** (user): "solo una duda a donde se supone que apunta la build de pc si no hay porque el chiste es que se pudiera extender agregando sin rehacer builds"
- **L2** (user): the text of S2, then the choices of S3.

- **L3** (user): "ahora ordena las secciones segun lo que tu consideres es necesario para aprender lo siguiente". Order: systems, pseudocode, algorithms, structures, paradigms, objects, functional, patterns, requirements, architecture. Published as material 0.13.0.
