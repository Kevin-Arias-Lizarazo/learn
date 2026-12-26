# learn-paradigms — fourth playable section: Paradigmas de programación

Same rules and structure as `learn-sections.md` (its S5, S8 and `## Contract` are binding). 10 topics x 5 phases. Diagrams follow `odd/animation-guide.md`.

## Specs

- **S1** (order of the user's list): after the bases of algorithms, "paradigmas de programación": what a paradigm is and the ones there are.
- **S2** (still binding): nothing is asked, used or drawn before a card teaches it; about 50 phases per section; calm rioplatense Spanish; card programs go in `code`/`output`.
- **S3** (user): "especifica muy bien el tema animaciones porque el modelo de sub agente no es ni opus ni fable". Texts, positions, times and movements of every diagram are written here; the worker does not invent them.

## Section

Id `stage-paradigms`, depends on `stage-algorithms` (lists are used). It replaces `planned-paradigms`. Object-oriented and functional programming have their own planned sections later: here they are a first look, with no classes, inheritance or recursion on lists.

Topics: 1 qué es un paradigma; 2 imperativo: órdenes y estado; 3 estructurado y por funciones; 4 declarativo: decir qué; 5 objetos; 6 funcional; 7 lógico; 8 eventos y reactivo; 9 comparar soluciones; 10 elegir y combinar.

## Syntax added by this section

- Query: `MOSTRAR nombre DE alumnos DONDE nota >= 6`
- Object: `saldo` is its data, `depositar(monto)` its action; a message is `cuenta.depositar(50)`
- Functions on lists: `FILTRAR(lista, esPar)`, `TRANSFORMAR(lista, doble)`, `SUMAR(lista)`
- Logic: fact `madre(Ana, Luz)`; rule `abuela(X, Z) SI madre(X, Y) Y madre(Y, Z)`; capital single letters stand for anyone
- Event: `CUANDO tocan comprar HACER ... FIN CUANDO`
- Reactive: `SIEMPRE total = precio * cantidad`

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
- b1: `ActiveLine` on `call1` 0-1700. Token `Ana` (width 36, `accent`) from the right of `main` minus 8, y of call1, to the centre of `fn`: stops 450 and 1150, hides at 1100; `fn` lights 1100-1800.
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
- **T2** [S3] Group A: 6 diagrams — commit pending
- **T3** [S3] Group B: 7 diagrams — commit pending
- **T4** [S1 S2] Content: 50 phases — commit pending
- **T5** [S2] Independent readings, fixes, browser walk — commit pending

## Log

- **L1** (user): "continua, un corte de luz pero ya volvimos especifica muy bien el tema animaciones porque el modelo de sub agente no es ni opus ni fable".
