# learn-studio — make your own small apps with blocks and pseudocode 

A place to create: windows with real pieces of each system, programs made with blocks and pseudocode together, that can listen to what happens and ask the device for data.

## Specs

- **S1** (user): "una forma que nos permita usar los formatos convencionales mediante la api de cada dispositivo, en el navegador es html, en el escritorio [...] system o de window, y en movil [...]"
- **S2** (user): "una adaptacion minima para hacer cosas bobas y mostrar el potencial que tiene el desarrollar y que basicamente el hecho de que se pueda hacer todo con ia, no significa que pierda sentido el hacer cosas a mano"
- **S3** (user): "este es compilado, lo que nos inidica que no podemos recibir directamente la api de reactnative [...] creo que esto es vital que quede bien definido"
- **S4** (user): "algo tipo scratch pero un poquito mas trabajado y que evidentemente permita una interfaz para meter scripts o funciones escritas en pseudo codigo"
- **S5** (user): "listeners que recuperen variables que no esten en el codigo, ejemplo que si oprime el boton pueda del sistema traerse una variable ejemplo hora, otras variables, que pueda traerse posiciones en pantalla etc, basicamente un pseudo codigo bien hecho y pensado para 'tontos en tema ui'"

- **S6** (user): "es mas para el tema de los listeners que en los lenguajes suele ser todo un complique agregar listeners a botones, mover objetos, borrar lo que se a pintado, listener de redimencionado y asi"
- **S7** (user): "un boton de ver para que puedan ver en pantalla completa lo que se hizo, o bueno casi completa porque como seria una vista seguiria teniendo la barra de navegacion porque seguiria dentro de la aplicacion"

## Definition

**The rule of the build (S3).** What the learner writes is read by the engine that travels inside the app; it is never compiled nor given an API of the platform. The engine only knows three closed catalogs: pieces, events and data of the device. Each platform has a translator for them, compiled in its build. New programs, projects and sections need no build; a new entry of a catalog does, and the material says it with `minApp`. A program that uses an entry the app does not know says so on its line.

**Pieces** (first version), one per line inside `VENTANA "title" ... FIN VENTANA`, each with a name:

| Piece | Web | Windows | Android |
|---|---|---|---|
| `TEXTO aviso "Hola"` | p | Label | TextView |
| `BOTON sumar "Sumar"` | button | Button | native touchable |
| `CAMPO nombre "Tu nombre"` | input | TextBox | EditText |
| `DIBUJO cara "🙂"` | span | Label | TextView |
| `LIENZO hoja` | canvas | PictureBox | svg |

On a `LIENZO`: `PINTAR(hoja, x, y, "rojo")` leaves a dot, `LINEA(hoja, x1, y1, x2, y2, "rojo")` a line, `LIMPIAR(hoja)` erases everything. Positions count from its own corner.

The name is a variable: assigning changes what is seen, reading a `CAMPO` gives what was written. `SIEMPRE` (already taught) keeps a text up to date by itself.

**Events**: the `CUANDO ... HACER` that the course teaches. `tocan sumar`, `escriben nombre`, `acercan sumar` (pointer over it; on a phone, a touch near it), `pasa segundo`, `abren ventana`, `aprietan a` (only with a keyboard; names for the special ones: `flecha_arriba`, `espacio`, `enter`…), `arrastran hoja` (pressed and moving, on any piece), `cambia ventana` (its size).

**Data of the device**, only to read: `HORA()`, `MINUTO()`, `SEGUNDO()`, `DIA()`, `MES()`, `AZAR(1, 6)`, `ANCHO()`, `ALTO()` of the window, `TOQUE_X()`, `TOQUE_Y()` of the last touch, `POSICION_X(sumar)`, `POSICION_Y(sumar)`, `DISPOSITIVO()`. Nothing that needs a permission (place, camera, contacts, files). In a test they have fixed values, so an exercise can be checked.

**For who knows nothing about screens.** Pieces place themselves one under the other, with good size, colours and spaces; no measure is ever needed. `MOVER(piece, x, y)` takes one out of that order. `ESCONDER`, `MOSTRARSE` and `COLOR(piece, "rojo")` with names of colours. An unknown name suggests the nearest. A window with no reaction still opens.

**Blocks (S4).** Blocks and text are two views of one tree; what one changes is seen in the other. Blocks for pieces, events, device data and each instruction. A `FUNCION` written in pseudocode becomes a block with a slot per parameter; a block "script" holds loose pseudocode among the others. Comments are kept. Blocks can be dragged or placed by touching, and with the keyboard.

**Engine.** From "runs and ends" to "stays listening": it starts, shows the window and answers events one at a time. Each event has the limits of today (steps, size, time); one that goes over them stops the program with its line, without closing the app. Events that arrive meanwhile wait, at most 50. It runs in the device of the learner, never in the server.

**Windows window.** Only from the PC build: a fixed program of `System.Windows.Forms` that receives the description as data. Text of the learner is never turned into code of the system.

**"Ver" (S7).** A button that leaves only what was made, in the whole view, under a bar of the app with "← Volver" and the title of its window. It starts again from the beginning; coming back stops it.

**Projects of the learner** are saved on the device by themselves, with a name. Sharing is out of the first version.

## Stages, each one tried in the playground before the next

1. Engine that listens, the pieces, events and device data on the web
2. Real window of Windows
3. Blocks, with functions as blocks and scripts
4. The app and the phone
5. Section "Interfaces" with silly projects: counter, dice, guess the number, traffic light, a shy button that runs away
6. Scenes: characters that move and collide, on the same engine

## Stage 1, binding

- `packages/shared/src/pseudocode/session.ts`: `openProgram(lines, device)` -> `{ view, output, error?, send(event), close() }`. Nothing asynchronous inside: the host sends the events (`{ type: "touch", piece, x, y }`, `"write"`, `"near"`, `"drag"`, `"key"`, `"second"`, `"resize"`) and each `send` returns the new `view` and `error?`. `view` is plain data: `{ title, pieces: [{ id, type, text, value?, x?, y?, hidden, colour?, marks? }] }`, with no function nor object of the engine. `device` gives the data (`now`, `random`, size, touch, position of a piece, name) as functions of the host.
- A program with `VENTANA` needs no `INICIO`; if it has one, it runs before `abren ventana`. The variables of the program and the names of the pieces are shared by every `CUANDO`. Functions and classes work as always. `LEER` in a window says to use a `CAMPO`. `runPseudocode` with a `VENTANA` says that it is seen with "Ver".
- Limits: those of today for each event; 100 pieces, 5,000 marks on a canvas (the oldest go), 2,000 characters per text. After an error the session takes no more events.
- Messages as in the engine: one sentence, voseo, what is wrong and how it is written: piece without name, repeated name, piece outside VENTANA, event that does not exist (with the nearest), event of a piece that is not there, colour that does not exist (with the list), `HORA` without parentheses, saving a value in a function of the device.
- Colours: rojo, naranja, amarillo, verde, celeste, azul, violeta, rosa, marrón, gris, negro, blanco.
- Playground: a group "Ventanas" with five examples (contador, dado, adivinar el número, semáforo, el botón tímido) and one of drawing; a live view beside the editor that starts again with "Probar" and a "Ver" button (S7). The translator to HTML is its own file, `scripts/playground/window.ts`, and only uses `view` and `send`. Real elements: `button`, `input`, `p`, `canvas`. The text of the learner always enters as text, never as HTML.
- Everything the course and the exercises run today gives the same result.

## Redesign after trying stage 1 (approved, L3; it replaces the notation of the definition above)

The user rejected the first notation: "esto debe ser mas parecido a un listener, y al no tener importaciones puede chocar con implementaciones propias de algo llamado ventana". What replaces it:

- `IMPORTAR pantalla`, `IMPORTAR reloj`, `IMPORTAR azar`: modules, the closed catalogs of the build. Without importing, none of their names exists. `NUEVO pantalla.Boton({ "texto": "Acá" })`.
- `IMPORTAR` is always written by hand: no example, block nor message adds it by itself, and nothing works without it.
- `boton.cuando("tocar", saludar)` registers a function; `boton.olvidar("tocar", saludar)` takes it out. Same shape as addEventListener. One single word for it everywhere (E1).
- The event is a copy of plain data, written as JSON, with no field that says its type and with no check: `{ "pieza": "timido", "x": 120, "y": 48 }`. Asking for what it does not bring is an error on that line that says what happened and not how to solve it.
- No FORMA nor parser in the language: whoever needs one writes a function.
- Objects do not travel, data does: putting an object in a JSON is an error.
- Beside the live view: the list of what is registered ("timido → tocar → saludar") and the last events in JSON as they happen, lighting up the function that was called.
- What happened can be saved as a list of events and played again: also how the exercises will be graded.

- A function uses what is outside only when it says so: `FUNCION saludar(evento) USA aviso, juego`. With `USA` it reads and changes those variables of the program; without it, the error of today. Classes and actions as today. Course programs do not change.
- The help of an error: a light bulb button (drawn, with its label) beside every error of the editor. It opens why that kind of error happens and how it is solved in general, never the solution of that program. Every error of the engine has a `code`, and each code its help. Not in exams nor projects.
- An explanation of `cuando` that says that the industry calls it listener, with `addEventListener` of JavaScript beside it, so the documentation can be understood.
- The panel of events is behind a button and opens by itself when a reaction fails, showing the event it failed with. Step by step debugging is for later.

### Notation, binding

```
IMPORTAR pantalla
IMPORTAR azar

ventana <- NUEVO pantalla.Ventana("El botón tímido")
aviso <- NUEVO pantalla.Texto("Atrapame si podés")
timido <- NUEVO pantalla.Boton({ "texto": "Acá", "color": "rosa" })
ventana.agregar(aviso)
ventana.agregar(timido)

FUNCION escapar(evento) USA timido, ventana
  timido.mover(azar.entre(0, ventana.ancho - 130), azar.entre(80, ventana.alto - 60))
FIN FUNCION

FUNCION atrapado(evento) USA aviso
  aviso.texto <- "¡Me agarraste en " + evento.x + "!"
FIN FUNCION

timido.cuando("acercar", escapar)
timido.cuando("tocar", atrapado)
ventana.abrir()
```

- Pieces: `Ventana`, `Texto`, `Boton`, `Campo`, `Dibujo`, `Lienzo`; built with a text or with a JSON of its data. Attributes: `texto` (all but Campo and Lienzo), `pista` and `valor` (Campo), `color`, `visible`, `x`, `y`, `ancho`, `alto`. Actions: `mover(x, y)`, `cuando`, `olvidar`; Lienzo also `punto`, `linea`, `limpiar`; Ventana also `agregar`, `quitar`, `abrir`, `cerrar`.
- Events of a piece: `tocar`, `acercar`, `arrastrar`, `escribir`; of a Ventana also `tecla`, `redimensionar`, `segundo`. Data: `{ "pieza", "x", "y" }`, `{ "pieza", "valor" }`, `{ "tecla" }`, `{ "ancho", "alto" }`, `{ "segundos" }`; `pieza` is the name of the variable the piece was first saved in.
- `reloj`: `hora()`, `minuto()`, `segundo()`, `dia()`, `mes()`. `azar`: `entre(a, b)`, `elegir(lista)`.
- JSON between braces, names always in quotes, any expression as value; read and changed with a dot; `IMPORTAR json` for the rest: `json.claves(dato)`, `json.valores(dato)`, `json.cantidad(dato)`, `json.obtener(dato, name or position)`, `json.tiene(dato, "x")`; `ESCRIBIR` shows standard JSON (`true`, `false`, `null`).
- `mapa.obtener_json()` (L8): a map builds, a JSON is only data. It gives a new JSON with a copy of what the map has: names must be texts, a function, an object or another map inside is an error that names it, and nothing is interpreted ("80" stays a text). Without a module.
- `PARA CADA clave, valor EN dato HACER ... FIN PARA` over a JSON or a MAPA; `PARA CADA x EN lista HACER` over a list or a CONJUNTO (two names: position and value). Without a module.
- INICIO and FIN stay optional in a program that opens a window. All that the first notation added to the language (VENTANA, TEXTO, BOTON..., HORA(), CUANDO tocan of a piece) goes away; `CUANDO` of the course stays as it was.

### Evidence behind it

- **E1. Lukkarinen, Lehtinen, Haaranen and Malmi, 2021**, "An Event Listener or an Event Handler?" (Koli Calling, accepted manuscript at aaltodoc.aalto.fi). Students take the listener for something active that waits and calls the handler, and some think that registering waits for the click. Advice: one term for each concept, clarify the difference between what happens and its representation as data, explain the relations and the Observer pattern. Small: 26 to 28 answers, one course.
- **E2. Sinha and Kapur, 2021**, Review of Educational Research: 53 studies, 166 comparisons. Trying to solve before being taught beats being taught first (g 0.36; 0.37 to 0.58 when done well). It needs the explanation afterwards. The trend was the opposite with children of second to fifth grade.
- **E3. Weintrop and Wilensky, 2017**: with blocks they learned more in 5 weeks; after 10 weeks of Java the difference was gone. Blocks do not prepare by themselves for text.
- **E4. PRIMM** (primmportal.com): predict, run, investigate, modify and only then make. Starting from an empty editor is hard for beginners.
- **E5. Politz and others, 2019**, "Event Loops as First-Class Values" (arXiv 1902.00735): describing the reactions and running them are two tasks; mixing them burdens students. Being able to record a run made testing and teaching simpler.
- **E6. Error messages**: reviews (Becker and others, 2019; Denny and others, 2020) say that they are a real difficulty for beginners and that results on how to improve them are mixed. Read only in their abstracts.

## Open

- Name of the place: "Estudio" is a proposal.
- Stage 6 depends on how the others go.

## Tasks

- **T1** Engine and playground with the new notation
- **T2** Help of every error (codes, texts, light bulb), explanation of `cuando`, panel of events
- **T3** Attack and use as a new customer; fix and repeat until nothing important is left
- **T4** Stage 2, the window of Windows, then T3 again
- **T5** Stage 3, blocks, then T3 again
- **T6** Stage 4, the app and the phone, then T3 again
- **T7** Stage 5, the section, then T3 again

## Log

- **L1** (user): the texts of S1 to S5, in five messages.
- **L2** (user): S6 and S7, starting with "claro", after the definition: approved with those additions. Applications first, scenes later on the same engine.
- **L3** (user): "1 usar cuando, con una aclaracion [...] que quede claro que en la industria se le dice listener, porque asi relacionen y entiendan documentacion / 2 totalmente de acuerdo, para esto ademas de los errores podemos diseñar un boton junto a los errores que sea un boton con forma de bombillo que indique porque sucede cada error, y como se puede solucionar de forma generalizada, asi les damos el error y de paso le damos un tip para el futuro y el presente / 3 si importar for ever, porque si presentamos un ejercicio con la clase ventan entonces no queremos que el nuevo llegue y intente usar ventana y le salga errores desconocidos, esas magias de desaparecer sintaxis dejaselas a bun / 4 escondido en un boton a no ser que un evento de un error, para lo de seguir un estado y asi para un futuro con un modo depuracion pero de momento no lo veo necesario".
- **L4** (user): "Opcion A" (USA); "hagas todo por sub agentes de momento [...] itera una a una las tareas hasta que quede algo pulido para clientes".
- **L5** (user), about reading a JSON by a name in a variable: "importar un modulo llamado JSON y entonces tenga una funcion llamada claves que devuelva las claves, que se pueda iterar algo asi  //import JSON;let size = JSON.getLength(jsonobject);let position=0;JSON.get(position,jsonobject);".
- **L6** (user): "vale pero json tambien debe traer un metodo para recuperar tambien solo los valores". The vale is taken as the approval of the six open decisions as they were recommended: the section after Patrones with the free studio open from the start; crashes without a grade; a way to know if a text is a number (`numeros.es_numero`); the pet rock graded once and then free; few and short window exercises in the exam; `pista` for the grey text of a Campo.
- **L7** (user): "apruebo la version A y B": the module json and `PARA CADA`.
- **L8** (user), about making a JSON from data: "tomar una lista de datos y poder crear en base a esto un json o un hashmap, lo que si quiero que quede bastante separado es que es un json a los objetos de js que puede hasta asignarsele funciones, eso es lo que no quiero"; "ya decidi, creo que lo ideal es que mapa tenga un metodo estatico que pueda devolver un json o directamente uno dinamico para devolverlo , una de esas dos es la mas sana". The parent took the dynamic one, as the pieces do, with a Spanish name.
- **L9** (evidence, 2027-01-01): T1, T2 and T4 to T7 joined in `0f0fe96`: language, window of Windows, blocks as a second view, Estudio in the app, Interfaces (10 topics, 50 phases, exam, `proy-piedra`). 2,214 tests and 19 journeys of `e2e` pass; native review of `apps/api/src` and `native` approved. T3 (a new customer on the joined app) is pending. Left for later: dragging blocks, runtime warnings of the engine in the app, drawings and icons of Interfaces, scenes in the playground, Android.
- **L10** (user, 2027-01-02): web version on GitHub Pages, chosen route B: the backend lives in the browser (localStorage), not a public API. Spec .work/web-spec.md; worktree .work/wt/web (branch web-app). Deploy details later.
- **L11** (2027-01-02): web published on gh-pages /app with the in-browser backend; base path EXPO_PUBLIC_WEB_BASE=learn/app in the linking, root 404 redirect as safety net. Deploy: export with that env, rewrite "/_expo and "/assets/ to /learn/app/, copy to gh-pages app/ + 404.html.
