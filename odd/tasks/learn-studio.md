# learn-studio — make your own small apps with blocks and pseudocode (definition, not approved yet)

A place to create: windows with real pieces of each system, programs made with blocks and pseudocode together, that can listen to what happens and ask the device for data.

## Specs

- **S1** (user): "una forma que nos permita usar los formatos convencionales mediante la api de cada dispositivo, en el navegador es html, en el escritorio [...] system o de window, y en movil [...]"
- **S2** (user): "una adaptacion minima para hacer cosas bobas y mostrar el potencial que tiene el desarrollar y que basicamente el hecho de que se pueda hacer todo con ia, no significa que pierda sentido el hacer cosas a mano"
- **S3** (user): "este es compilado, lo que nos inidica que no podemos recibir directamente la api de reactnative [...] creo que esto es vital que quede bien definido"
- **S4** (user): "algo tipo scratch pero un poquito mas trabajado y que evidentemente permita una interfaz para meter scripts o funciones escritas en pseudo codigo"
- **S5** (user): "listeners que recuperen variables que no esten en el codigo, ejemplo que si oprime el boton pueda del sistema traerse una variable ejemplo hora, otras variables, que pueda traerse posiciones en pantalla etc, basicamente un pseudo codigo bien hecho y pensado para 'tontos en tema ui'"

## Definition

**The rule of the build (S3).** What the learner writes is read by the engine that travels inside the app; it is never compiled nor given an API of the platform. The engine only knows three closed catalogs: pieces, events and data of the device. Each platform has a translator for them, compiled in its build. New programs, projects and sections need no build; a new entry of a catalog does, and the material says it with `minApp`. A program that uses an entry the app does not know says so on its line.

**Pieces** (first version), one per line inside `VENTANA "title" ... FIN VENTANA`, each with a name:

| Piece | Web | Windows | Android |
|---|---|---|---|
| `TEXTO aviso "Hola"` | p | Label | TextView |
| `BOTON sumar "Sumar"` | button | Button | native touchable |
| `CAMPO nombre "Tu nombre"` | input | TextBox | EditText |
| `DIBUJO cara "🙂"` | span | Label | TextView |

The name is a variable: assigning changes what is seen, reading a `CAMPO` gives what was written. `SIEMPRE` (already taught) keeps a text up to date by itself.

**Events**: the `CUANDO ... HACER` that the course teaches. `tocan sumar`, `escriben nombre`, `acercan sumar` (pointer over it; on a phone, a touch near it), `pasa segundo`, `abren ventana`, `aprietan "a"` (only with a keyboard).

**Data of the device**, only to read: `HORA()`, `MINUTO()`, `SEGUNDO()`, `DIA()`, `MES()`, `AZAR(1, 6)`, `ANCHO()`, `ALTO()` of the window, `TOQUE_X()`, `TOQUE_Y()` of the last touch, `POSICION_X(sumar)`, `POSICION_Y(sumar)`, `DISPOSITIVO()`. Nothing that needs a permission (place, camera, contacts, files). In a test they have fixed values, so an exercise can be checked.

**For who knows nothing about screens.** Pieces place themselves one under the other, with good size, colours and spaces; no measure is ever needed. `MOVER(piece, x, y)` takes one out of that order. `ESCONDER`, `MOSTRARSE` and `COLOR(piece, "rojo")` with names of colours. An unknown name suggests the nearest. A window with no reaction still opens.

**Blocks (S4).** Blocks and text are two views of one tree; what one changes is seen in the other. Blocks for pieces, events, device data and each instruction. A `FUNCION` written in pseudocode becomes a block with a slot per parameter; a block "script" holds loose pseudocode among the others. Comments are kept. Blocks can be dragged or placed by touching, and with the keyboard.

**Engine.** From "runs and ends" to "stays listening": it starts, shows the window and answers events one at a time. Each event has the limits of today (steps, size, time); one that goes over them stops the program with its line, without closing the app. Events that arrive meanwhile wait, at most 50. It runs in the device of the learner, never in the server.

**Windows window.** Only from the PC build: a fixed program of `System.Windows.Forms` that receives the description as data. Text of the learner is never turned into code of the system.

**Projects of the learner** are saved on the device by themselves, with a name. Sharing is out of the first version.

## Stages, each one tried in the playground before the next

1. Engine that listens, the pieces, events and device data on the web
2. Real window of Windows
3. Blocks, with functions as blocks and scripts
4. The app and the phone
5. Section "Interfaces" with silly projects: counter, dice, guess the number, traffic light, a shy button that runs away
6. Scenes: characters that move and collide, on the same engine

## Open

- Name of the place: "Estudio" is a proposal.
- Stage 6 depends on how the others go.

## Log

- **L1** (user): the texts of S1 to S5, in five messages.
