# learn-paradigms — fourth playable section: Paradigmas de programación

Same rules and structure as `learn-sections.md` (its S5, S8 and `## Contract` are binding). 10 topics x 5 phases. Diagrams follow `odd/animation-guide.md`.

## Specs

- **S1** (order of the user's list): after the bases of algorithms, "paradigmas de programación": what a paradigm is and the ones there are.
- **S2** (still binding): nothing is asked, used or drawn before a card teaches it; about 50 phases per section; calm rioplatense Spanish; card programs go in `code`/`output`.
- **S3** (user): "especifica muy bien el tema animaciones porque el modelo de sub agente no es ni opus ni fable". Texts, positions, times and movements of every diagram are written here; the worker does not invent them.

## Section

Id `stage-paradigms`, depends on `stage-algorithms` (lists are used). It replaces `planned-paradigms`. Object-oriented and functional programming have their own planned sections later: here they are a first look, with no classes, inheritance or recursion on lists.

Topics: 1 qué es un paradigma; 2 imperativo: órdenes y estado; 3 estructurado y por funciones; 4 declarativo: decir qué; 5 objetos; 6 funcional; 7 lógico; 8 eventos y reactivo; 9 comparar soluciones; 10 elegir y combinar.

## Notation, exact

Taught in this section, in this order, always in a card before it is used. Ordinary pseudocode and lists come from the earlier sections. Words in capitals are fixed.

```
TABLA alumnos: nombre, nota          MOSTRAR nombre DE alumnos DONDE nota >= 6
  "Ana", 8                           (one output per row that matches, in table order)
  "Luz", 4
  "Leo", 6
FIN TABLA

OBJETO cuenta                        INICIO
  saldo <- 100                         cuenta.depositar(50)
  ACCION depositar(monto)              ESCRIBIR cuenta.saldo
    saldo <- saldo + monto           FIN            => 150
  FIN ACCION
FIN OBJETO

FUNCION esPar(n)                     INICIO
  RETORNAR n MOD 2 == 0                pares <- FILTRAR([1, 2, 3, 4], esPar)
FIN FUNCION                            ESCRIBIR pares
                                     FIN            => [2, 4]
FILTRAR(lista, f): keeps the values for which f gives verdadero
TRANSFORMAR(lista, f): new list with f applied to each value
SUMAR(lista): the total. None of the three changes the original list.

madre(Ana, Luz)                      ¿abuela(Ana, X)?   => X = Leo
madre(Luz, Leo)                      ¿madre(Leo, Ana)?  => falso
abuela(X, Z) SI madre(X, Y) Y madre(Y, Z)
A single capital letter stands for anyone. What cannot be deduced is falso.

carrito <- 0                         Text of the card: "Si tocan comprar dos veces, ..."
CUANDO tocan comprar HACER           => 1, 2
  carrito <- carrito + 1
  ESCRIBIR carrito
FIN CUANDO

INICIO
  precio <- 10
  cantidad <- 2
  SIEMPRE total = precio * cantidad
  cantidad <- 3
  ESCRIBIR total                     => 30
FIN
```

This is teaching notation, not a real language: one card of topic 1 or 4 says so. `=` appears only after SIEMPRE and means "is always"; `<-` keeps meaning "store now".

## Phases

Phase ids `para-<topic>-<n>`. Each line: title: what the phase teaches (concept) and what it must show. Four cards when a program needs a card that explains its parts first; otherwise three.

1. **Qué es un paradigma** (`para-que-es`)
   1. Una forma de pensar: a paradigm is a way of thinking and organising a solution, not a language (`paradigma`). Visual paradigm-lenses.
   2. El mismo problema, tres formas: add 2, 4, 6 with orders, by saying what is wanted, and with a function; all give 12.
   3. Paradigma no es lenguaje: one language allows several paradigms; a paradigm exists in many languages.
   4. Un mapa de paradigmas: imperative (how, step by step) and declarative (what); the others belong mostly to one side: structured and objects usually imperative, functional and logic declarative. Say "usualmente".
   5. Reconocer pistas: given a short everyday description, tell which side it is on.
2. **Imperativo: órdenes y estado** (`para-imperativo`)
   1. Órdenes en secuencia (`paradigma-imperativo`). 2. El estado: all the values stored at a moment (`estado-programa`), visual state-changes. 3. Seguir el estado línea por línea. 4. El orden cambia el resultado: same orders, other order, other state. 5. Ventajas y riesgos: direct control; many variables that change are hard to follow.
3. **Estructurado y por funciones** (`para-estructurado`)
   1. Tres piezas: sequence, decision, repetition (`programacion-estructurada`), visual structured-blocks. 2. Leer un programa por piezas. 3. Funciones para no repetir (`programa-por-funciones`), visual procedure-reuse. 4. Partir un problema en funciones. 5. Saltar sin orden confunde: before structured programming, programs jumped from line to line; structure is still imperative.
4. **Declarativo: decir qué** (`para-declarativo`)
   1. Cómo y qué (`como-y-que`), visual how-vs-what. 2. Una consulta (`consulta-declarativa`): table and MOSTRAR, visual query-filter. 3. Escribir consultas with other conditions. 4. Quién decide los pasos: somebody still executes steps, but the program does not write them. 5. Consulta o bucle: the same result with a loop and with a query.
5. **Objetos** (`para-objetos`)
   1. Datos y acciones juntos (`objeto`), visual object-message. 2. Mandar un mensaje (`mensaje`): `cuenta.depositar(50)`. 3. El objeto cuida su dato: an action that refuses a withdrawal larger than the balance. 4. Objetos que colaboran (`objetos-colaboran`), visual objects-collaborate. 5. Cuándo ayudan: things with their own state and behaviour. No classes, inheritance or polymorphism: "lo vas a ver en su sección".
6. **Funcional** (`para-funcional`)
   1. Funciones puras (`funcion-pura`): same input same output and nothing outside changes, visual pure-function. 2. Reconocer una función impura: it shows something, reads, or changes a variable of outside. 3. Filtrar y transformar. 4. Encadenar funciones (`funciones-encadenadas`), visual function-pipeline: `SUMAR(TRANSFORMAR(FILTRAR(lista, esPar), doble))` is read from inside to outside; show it also in three lines. 5. No cambiar la lista original: a new list is produced.
7. **Lógico** (`para-logico`)
   1. Hechos (`hecho-logico`). 2. Reglas (`regla-logica`), visual facts-rules. 3. Preguntar: questions with and without X. 4. Seguir una deducción step by step. 5. Lo que no se sabe es falso: only what follows from facts and rules is true for the program.
8. **Eventos y reactivo** (`para-eventos`)
   1. Un programa que espera (`evento`), visual event-flow. 2. Escribir una reacción with CUANDO. 3. Varios eventos: the order in which they happen decides, not the order in which they are written. 4. Valores que se actualizan solos (`valor-reactivo`), visual reactive-cells. 5. SIEMPRE no es <-: with `<-` total keeps the old value; with SIEMPRE it is recalculated.
9. **Comparar soluciones** (`para-comparar`)
   1. Un problema, dos soluciones: count the passing grades with a loop and with FILTRAR and LONGITUD. 2. Qué comparar: how clear it is, how much changes state, how easy it is to test, how many steps. 3. Qué cambia y qué no: the result is the same. 4. Traducir de una forma a otra. 5. Ninguno gana siempre: it depends on the problem.
10. **Elegir y combinar** (`para-elegir`)
   1. Pistas para elegir: data to ask about → query; things with state → objects; calculations → functions; clicks → events; relations and rules → logic. 2. Combinar en un programa (`multiparadigma`), visual paradigm-mix. 3. Diseñar una tienda. 4. Errores al elegir: forcing one paradigm everywhere. 5. Repaso del mapa: goes over all of them and says what comes next in the path.

## Diagram scripts

Texts, boxes, durations and captions are already in `src/visuals/specs.ts` and `src/visuals/layout.ts`. Below, `b1` is the second beat (they count from 0) and numbers are ms from the start of that beat. "right of X" is `X.x + X.w`; "middle of X" is `X.y + X.h / 2`. When a line says "lights", use `HaloRect` without `keep`, from 0 to 900. In all of them b0 builds the scene as section 2 of the guide says, unless a line says otherwise, and the last beat shows `note` at 200 if the layout has it.

### Group A — `ParadigmBasicsVisuals.tsx`

**paradigm-lenses** (the same problem, three ways, one answer)
- b0: only `problem` and its text appear. The other boxes wait.
- b1: `steps` draws its border 0-500; `FlowLine` from the bottom of `problem` (x 110) to the top centre of `steps`, 0-600; texts steps1 at 500, steps2 at 750, steps3 at 1000.
- b2: the same with `want`, line from x 160. b3: the same with `fn`, line from x 210.
- b4: `result` box 0-400; three `FlowLine` in `success` from the bottom centre of each box to the top of `result` (its x at 140, 160 and 180), all 200-900; text `result` at 1000 in `success`; halo `keep` on `result` at 1000.

**structured-blocks** (sequence, decision, repetition; each box has a small drawing inside, between y 60 and y 134)
- b0: the 3 boxes and their titles.
- b1, in `seq`: three `Rect` of 54x12, rx 4, centred at x 57, y 66, 90 and 114, joined by two short lines. They fill with `success` one after the other at 200, 600 and 1000 (at rest `surfaceSoft`). A 5-radius dot in `accent` goes down with them.
- b2, in `dec`: a rhombus centred at (160, 74), 26 wide and 20 high; two lines to two `Rect` of 34x12 centred at (137, 116) and (183, 116). The rhombus turns `warning` at 200; the dot goes to the LEFT one 500-1100, which turns `success`; the right one stays off for the whole story, at 0.35 opacity from 1100.
- b3, in `rep`: one `Rect` of 54x12 centred at (263, 84) and a curved arrow that returns from its right side to its left side going below (lowest point y 122). The dot makes the loop exactly 2 times (200-700 and 700-1200) and then goes down out of the loop to (263, 130) 1200-1600. The `Rect` flashes `warning` each time the dot passes and ends in `success`.
- b4: halo `keep` in `success` on the three boxes. No movement.
- The dot may use `AnimatedCircle` with `cx`, `cy` from `tokenAt`; for the loop, 5 stops per turn over the curve.

**procedure-reuse**
- b0: `main`, `fn`, `screen` with `call1`, `call2`, `fn`, `once`. `out1` and `out2` do not exist yet.
- b1: `ActiveLine` on `call1` 0-1700. Token `Ana` (width 36, `accent`) from the right of `main` minus 8, y of call1, to the left edge of `fn`: stops 450 and 1150, hides at 1100; `fn` lights 1100-1800.
- b2: token `Hola, Ana` (width 62, `success`) from the right of `fn` minus 8 to `out1`: stops 200 and 850, hides at 800; `out1` appears at 850.
- b3 and b4: the same with `call2`, `Leo`, `out2`, in `warning` for the token `Leo`. In b4 also halo `keep` on `fn` at 1000: it is the same one both times.

**how-vs-what**
- b0: `how` and `what` with their titles only.
- b1: how1, how2, how3 appear at 200, 750 and 1300, each with an `ActiveLine` of 500 that starts with it.
- b2: what1 and what2 appear together at 300; `what` lights.
- b3: `result` box 0-400; one `FlowLine` from the bottom centre of `how` to (140, 142) and one from the bottom centre of `what` to (180, 142), both 200-900 in `success`; text `result` at 1000; halo `keep` on it.

**query-filter**
- b0: the 3 rows with names and grades, one every 200. The query waits.
- b1: `query` box and text; from 700 to 1500 the three grades get an `ActiveLine`-like bar at the same time (the condition looks at `nota`).
- b2: `row1` lights in `success`; token `Ana` (width 40, `success`) from the right of `row1` to the centre of `out1`: stops 450 and 1150, hides 1100; box `out1` 700-1100, text at 1150.
- b3: `row2` gets a `danger` halo 0-900 and then its box and texts fade to 0.35 opacity 600-1100 and stay there. Nothing travels. `note` appears HERE at 900, not in the last beat.
- b4: like b2 with `row3`, `Leo`, `out2`.

**paradigm-mix**
- b0: `app` box and its title.
- b1: `screen` box 0-400, screen1 at 300, screen2 at 600 in `accent`, box lights. b2: `cart` the same, cart2 in `primaryBright`.
- b3: `total` the same from 0 and `data` the same from 1000; total2 in `warning`, data2 in `success`.
- b4: halo `keep` on `app`.

### Group B — `ParadigmStyleVisuals.tsx`

**object-message**
- b0: `object` with `title`; inside it `data` (dataName, value `100`) at 400 and `action` at 700. The value uses `ChangingValue`: `100` from b0 900, `150` from b3 500.
- b1: text `message` at 0; token `depositar(50)` (width 90, `accent`) stops: 300 at (64, 60), 700 at (64, 60), 1500 at (left of `action` + 20, middle of `action`), hides at 1450.
- b2: `action` lights 0-1500 in `warning`.
- b3: `FlowLine` from the top centre of `action` to the bottom centre of `data`, 0-450, `success`; value changes at 500; halo `keep` on `data` at 600.

**objects-collaborate**
- b0: both boxes with title, label and value: `pendiente` in `warning`, `100`.
- b1: `order` lights 0-500; token `pagar(30)` (width 66, `accent`) stops: 300 at (right of `order` - 10, 68), 1200 at (left of `account` + 10, 68), hides at 1150.
- b2: `account` lights in `warning` 0-900; accountValue changes to `70` at 600.
- b3: token `listo` (width 44, `success`) back: stops 200 at (left of `account` + 10, 100), 1000 at (right of `order` - 10, 100), hides at 950.
- b4: orderValue changes to `pagado` in `success` at 200; halo `keep` on `order` at 300.

**pure-function**
- b0: only `machine` and its text.
- b1: token `4` (width 30, `accent`) stops: 200 at (40, 66), 850 at (centre of `machine`), hides at 800; `machine` lights 800-1300; token `8` (width 30, `success`) stops: 1200 at the centre, 1850 at (280, 66), hides at the start of b2; text `first` at 1900.
- b2: a new token `4` appears at (40, 66) at 200 and rests until 900; then travels to the centre and arrives at 1450, hides at 1400.
- b3: `machine` lights 0-500; token `8` from the centre 300 to (280, 66) 950, and it stays there; text `second` at 1000; note at 1300.
- The two rounds use the same times and colours: the point is that they are identical.

**function-pipeline** (rows from top to bottom; positions 2 and 4 keep their column)
- b0: `la` and the cells a1-a4 with their values, one every 180.
- b1: `lb` at 0; a1 and a3 get a `danger` halo 0-700 and stay in place; tokens `2` and `4` (width 30, `accent`) go down together from a2 to b2 and from a4 to b4: stops 500 and 1200, hide 1150; boxes b2, b4 700-1100, values at 1200.
- b2: `lc` at 0; the same from b2 to c2 and from b4 to c4. The token leaves with the old value (`2`, `4`) and the box shows the new one (`4`, `8`) in `warning` at 1200.
- b3: `ls` at 0; tokens `4` and `8` from c2 and c4 to the centre of `sum`, stops 300 and 1050, hide 1000; `sum` box 600-1000 and value `12` in `success` at 1050.
- b4: halo `keep` in `primaryBright` on a1, a2, a3 and a4 at 100 (the list did not change), and halo `keep` in `success` on `sum`.

**facts-rules**
- b0: `fact1` and its text. b1: `fact2` and its text, with halo.
- b2: `rule` box, rule1 at 300 in `primaryBright`, rule2 at 700, rule3 at 1000.
- b3: `FlowLine` from the right middle of `fact1` to the left of `rule` at the height of rule2 - 4, 0-600, `accent`, and `ActiveLine` on rule2 600-1500; the same from `fact2` to rule3, 500-1100, `warning`, and `ActiveLine` 1100-1650.
- b4: `FlowLine` from the bottom of `rule` (x 210) to the top of `conclusion` (x 200), 0-500, `success`; `conclusion` box 200-600, text at 600 in `success`; halo `keep`.

**event-flow**
- b0: `button`, `handler`, `cart` with texts and value `0`. From 1000, a soft waiting pulse on `button` with `ambient` is not needed: leave it still.
- b1: a "touch": circle of radius 6 to 20 centred on `button`, `accent`, opacity 0.9 to 0, 200-900; `button` lights 200-1100.
- b2: token `toque` (width 48, `accent`) stops: 100 at (right of `button` - 14, middle of `button` + 26), 900 at (left of `handler` + 20, same y), hides at 850; `ActiveLine` on handler1 900-1700.
- b3: `ActiveLine` on handler2 0-1200; `FlowLine` from the right middle of `handler` to the left middle of `cart`, 200-700; cartValue changes to `1` in `success` at 800.
- b4: halo `keep` on `button` at 200 in `primaryBright`: it is waiting again.

**reactive-cells**
- b0: the 3 boxes with their names; `priceValue` at 900 and amountValue `2` at 1000. totalValue does not exist yet. Two still lines (opacity 0.4, `border`) join `price` and `amount` with `total`.
- b1: tokens `10` and `2` (width 32, `accent`) from the right middle of their boxes to the left middle of `total`: stops 200 and 900, hide 850; totalValue `20` at 950.
- b2: `amount` lights in `warning` 0-900; amountValue changes from `2` to `3` in `warning` at 500. `total` still says 20: that is the point of this beat.
- b3: token `3` (width 32, `warning`) from `amount` to `total`: stops 200 and 1100, hides 1050; `total` lights 1050-1500.
- b4: totalValue changes to `30` in `success` at 100; halo `keep` on `total` at 200.

## Concepts drawn by each diagram

paradigm-lenses: `paradigma`; state-changes: `estado-programa`, `paradigma-imperativo`; structured-blocks: `programacion-estructurada`; procedure-reuse: `programa-por-funciones`; how-vs-what: `como-y-que`; query-filter: `consulta-declarativa`; object-message: `objeto`, `mensaje`; objects-collaborate: `objetos-colaboran`; pure-function: `funcion-pura`; function-pipeline: `funciones-encadenadas`; facts-rules: `hecho-logico`, `regla-logica`; event-flow: `evento`; reactive-cells: `valor-reactivo`; paradigm-mix: `multiparadigma`.

## Tasks

- **T1** [S3] Guide, movement pieces, frame sheet, texts and positions of the 14 diagrams, reference diagram — done by the parent
- **T2** [S3] Group A: 6 diagrams — done, looked at frame by frame
- **T3** [S3] Group B: 7 diagrams — done, looked at frame by frame
- **T4** [S1 S2] Content: 50 phases — written by the parent after the first version proved repetitive
- **T5** [S2] Independent readings, fixes, browser walk — done: one independent reading, browser walk and exam

## Log

- **L1** (user): "continua, un corte de luz pero ya volvimos especifica muy bien el tema animaciones porque el modelo de sub agente no es ni opus ni fable".
- **L2** (review of the frame sheets): three scripts sent a pill over the name of its target box and one circle showed before its moment; fixed, and added to the guide.
- **L3** (parent reading): the first version of the 50 phases was correct and green but taught little: every card of topic 1 added 2, 4 and 6, most answers were 12, and some orderings only existed to satisfy a test. Causes: the rule "use the data of the diagram" and tests that forced code and paradigm diagrams in every phase. The phases were rewritten with varied situations; those tests were removed and the ones about truth, order and answers kept.
- **L4** (independent reading): no wrong answer key; about 30 defects fixed. A card with its own program no longer carries a diagram with other data.
