# learn-objects — fifth playable section: Programación orientada a objetos

Same rules as `learn-sections.md` (S5, S8, `## Contract`) and `learn-paradigms.md`. 10 topics x 5 phases. Diagrams follow `odd/animation-guide.md`.

## Specs

- **S1** (order of the user's list): object-oriented programming, after paradigms. The user answered "continua" to the recommendation of doing it now.
- **S2** (still binding): nothing is asked, used or drawn before a card teaches it; about 50 phases; calm rioplatense Spanish; varied situations; a card with its own program carries no diagram with other data.
- **S3** (user): "especifica muy bien el tema animaciones porque el modelo de sub agente no es ni opus ni fable".

## Section

Id `stage-objects`, title "Programación orientada a objetos", depends on `stage-paradigms`; replaces `planned-oop`.

Topics: 1 clases y objetos; 2 atributos y estado; 3 acciones; 4 construir objetos; 5 encapsulamiento; 6 objetos que tienen objetos; 7 herencia; 8 polimorfismo; 9 contratos; 10 diseñar con objetos.

## Notation, exact

```
CLASE Perro
  PRIVADO edad <- 0
  nombre
  CONSTRUIR(unNombre)
    nombre <- unNombre
  FIN CONSTRUIR
  ACCION cumplir()
    edad <- edad + 1
  FIN ACCION
  ACCION presentar()
    RETORNAR nombre + " tiene " + edad
  FIN ACCION
FIN CLASE
INICIO
  rocco <- NUEVO Perro("Rocco")
  rocco.cumplir()
  ESCRIBIR rocco.presentar()
FIN
```

- `CLASE Gato HEREDA Animal`: gets its data and actions; an action with the same name replaces the inherited one. A class without CONSTRUIR uses the inherited one.
- `ESTE`: the object that is running the action (`ESTE.cumplir()`).
- `CONTRATO Pagable` / `ACCION pagar(monto)` (no body) / `FIN CONTRATO`; `CLASE Tarjeta CUMPLE Pagable`. Creating an object of a class that does not have every action of its contract is an error.
- `PRIVADO dato <- valor`: reading or changing it from outside is an error.
- Two variables may name the same object; assigning an object does not copy it.

## Diagram scripts

Read the introduction of `## Diagram scripts` in `learn-paradigms.md`: same words, same meaning (`b1` is the second beat, numbers are ms from its start, "lights" is a `HaloRect` without `keep` from 0 to 900). Texts, boxes and durations are already in `specs.ts` and `layout.ts`.
**Pills never cover a name**: they stop with their centre ON the border of the target box and leave from the border of the origin. "border left/right/top/bottom of X" is that point, at the middle of that side. In every last beat, `note` (if any) appears at 200.

### Group A — `ObjectBasicsVisuals.tsx`

**class-mold**
- b0: `mold` with `stroke` primaryBright and its 3 texts.
- b1: `mold` lights 0-600. `FlowLine` accent from (122, 74) to (190, 45), 200-800. `first` box 700-1100; firstTitle at 1100 in `accent`, first1 at 1250, first2 at 1400.
- b2: the same with `FlowLine` in `warning` from (122, 98) to (190, 125), box `second`, title in `warning`.
- b3: halos `keep` at 200: `first` in accent and `second` in warning.

**own-state**
- b0: both boxes, names, labels and value `0` in each (`ChangingValue`; home changes later to `1`).
- b1: token `gol()` (width 48, accent) shows at 100; stops 300 at (160, 24), 700 at (160, 24), 1500 at the border top of `home`; hides at 1450.
- b2: `home` lights 0-900 in warning; homeValue changes to `1` in success at 400.
- b3: halo `keep` in success on `home` at 200. `away` does not move or light at all: that is the point.

**method-call**
- b0: `object`, `title`, then `data` with its text at 500 and `action` with its text at 800.
- b1: token `total(3)` (width 56, accent) shows at 100; stops 300 at (44, 107), 700 at (44, 107), 1500 at the border left of `action`; hides at 1450.
- b2: `action` lights in warning 0-1500; `data` lights in accent 300-1200 (the action is reading it).
- b3: token `300` (width 40, success) shows at 100; stops 200 at the border right of `action`, 1000 at (272, 107); it stays there until the end. Halo is not used.

**constructor-build**
- b0: only `order` with its text.
- b1: `object` box 0-600, objectTitle at 500, label1 at 700, label2 at 850, `slot1` 700-1100 and `slot2` 850-1250, both empty.
- b2: token `Ana` (width 38, accent) shows at 100; stops 250 at (170, 46), 1050 at the border top of `slot1`; hides at 1000; value1 in accent at 1050.
- b3: token `100` (width 38, warning) shows at 100; stops 250 at (236, 46), 1050 at the border right of `slot2`; hides at 1000; value2 in warning at 1050.
- b4: halo `keep` in success on `object` at 200.

**capsule-guard**
- b0: `wall` box with `stroke` primaryBright, title; `data` at 400, dataName and value `100` (`ChangingValue`) at 700; `door` at 700 with its text at 900.
- b1: token `saldo <- -50` (width 84, danger) shows at 100; stops 300 at (56, 72), 900 at (110, 72) (it touches the wall), 1300 at (56, 72) (it bounces back); hides at 1450. `wall` halo in danger 850-1350. Text `blocked` in danger at 1400.
- b2: token `retirar(30)` (width 76, accent) shows at 100; stops 300 at (56, 111), 700 at (56, 111), 1400 at the border left of `door`; hides at 1350. `door` halo in success 1300-1850. Text `allowed` in success at 1400.
- b3: `FlowLine` in success from the border top of `door` to the border bottom of `data`, 0-400 (it is short); value changes to `70` in success at 500; halo `keep` in success on `data` at 600.

**has-a**
- b0: `car` with carTitle; `engine` inside at 400 with engineTitle at 700, engineLabel at 850 and value `apagado` in textMuted (`ChangingValue`) at 1000; `action` box at 600 with its text at 900.
- b1: token `arrancar()` (width 66, accent) shows at 100; stops 300 at (44, 63), 1100 at the border left of `action`; hides at 1050; `action` lights 1100-1650.
- b2: `FlowLine` in warning from the border right of `action` plus 2 to (202, 63), 100-600; `engine` lights in warning 600-1500.
- b3: engineValue changes to `prendido` in success at 200.
- b4: halo `keep` in success on `car` at 200.

### Group B — `ObjectRelationsVisuals.tsx`

**inherit-tree**
- b0: `parent` with `stroke` primaryBright, parentTitle at 300, parent1 at 500, parent2 at 700.
- b1: `FlowLine` accent from (134, 70) to (90, 94), 0-600; `left` box 500-900; leftTitle at 900; left1 at 1100 in `accent` (it came from above).
- b2: left2 at 200 in `success`; `left` lights in success 200-1100.
- b3: `FlowLine` accent from (186, 70) to (230, 94), 0-600; `right` box 500-900; rightTitle at 900; right1 at 1100 in `accent`; right2 at 1450 in `warning`.
- b4: halo `keep` in primaryBright on `parent` at 200.

**override-action**
- b0: `parent`, its title, action and value (`volando` in accent).
- b1: `FlowLine` accent from (142, 84) to (178, 84), 0-500; `child` box 400-900; childTitle at 900, childAction at 1050, child value `volando` in accent (`ChangingValue`) at 1200.
- b2: the child value `volando` gets a danger line across it: `FlowLine` without arrow in danger from (218, 104) to (270, 104), 300-700; the value and the line must be gone at 1500. For that, end the value with the next step of `ChangingValue` at b3 0, and give the line an opacity that fades 1300-1500 (use a `Line` with `useAnimatedProps` if `FlowLine` cannot fade).
- b3: child value `nadando` in success at 0 (that is the next step of `ChangingValue`); `child` lights in success 0-900.
- b4: halos `keep` at 200: `parent` in accent, `child` in success.

**same-message**
- b0: the 3 lower boxes with their titles, one every 200, and `sender` at 700 with its text at 900.
- b1: three tokens `sonar()` (width 50, accent) show at 100 at the border bottom of `sender`, all with a stop at 400 there, and travel at the same time, 400-1300, each to the border top of its box; hide at 1250.
- b2: `one` lights 0-600 and oneValue appears at 200 in accent; `two` lights 600-1200 and twoValue at 800 in warning; `three` lights 1200-1800 and threeValue at 1400 in success.
- b3: halos `keep` at 200 on the three boxes, each with its colour.

**contract-check**
- b0: `contract` with `stroke` primaryBright, its title and contract1. The three classes wait.
- b1: `one` box 0-400, title at 300, oneValue at 600; contract1 gets an `ActiveLine` 700-1500; halo `keep` in success on `one` at 1000.
- b2: the same with `two` (ActiveLine 700-1400, halo at 1000).
- b3: the same with `three`; threeValue in `danger`; halo in danger WITHOUT keep 900-1700, and from 1300 to 1700 the box and its two texts fade to 0.4 and stay there.
- b4: nothing new except `note`.

**responsibility-split**
- b0: `big` with its title and the 3 tasks, one every 250.
- b1: token `cobrar()` (width 54, accent) shows at 100; stops 250 at (border right of `big` - 10, 76), 950 at the border left of `one`; hides at 900. task1 fades to 0.25 from 250 to 500 and stays there. `one` box 600-900, oneTitle at 950, oneValue at 1000 in accent.
- b2: the same with `imprimir()` (width 62, warning), y 98, task2, `two`. b3: the same with `guardar()` (width 58, success), y 120, task3, `three`.
- b4: halos `keep` at 200 on `one`, `two` and `three` with their colours; `big` and its title fade to 0.3 from 200 to 700.

**composition-swap**
- b0: `robot` with its title; `slot` box at 400 with value `ruedas` in accent (`ChangingValue`) at 700; `action` at 900.
- b1: `slot` lights 0-600; result `rueda` in accent (`ChangingValue`) at 600.
- b2: the slot value `ruedas` leaves: its next step in `ChangingValue` is an empty string at 300. Token `ruedas` (width 50, accent) shows at 200; stops 300 at the border right of `slot`, 1000 at (276, 71); hides at 1050. Token `patas` (width 46, warning) shows at 600; stops 700 at (44, 71), 1500 at the border left of `slot`; hides at 1450; slot value `patas` in warning at 1500.
- b3: `slot` lights in warning 0-600; result changes to `camina` in warning at 600.
- b4: halo `keep` in success on `robot` at 200.

## Concepts drawn by each diagram

class-mold: `clase-molde`, `instancia`; own-state: `estado-propio`; method-call: `accion-devuelve`; constructor-build: `constructor`; capsule-guard: `dato-privado`; has-a: `composicion`; inherit-tree: `herencia`; override-action: `redefinir-accion`; same-message: `polimorfismo`; contract-check: `contrato`; responsibility-split: `una-responsabilidad`; composition-swap: `composicion-flexible`.

## Tasks

- **T1** [S3] Texts, positions, times and scripts of the 12 diagrams — done by the parent
- **T2** [S3] Group A: 6 diagrams — done, looked at frame by frame
- **T3** [S3] Group B: 6 diagrams — done, looked at frame by frame
- **T4** [S1 S2] Class interpreter for tests and the 50 phases, written by the parent — done, 02733e6
- **T5** [S2] Independent reading, fixes, browser walk — done: one independent reading (42 points), browser walk and exam

## Log

- **L1** (user): "continua".
- **L2** (independent reading): no wrong key in 153 exercises; 42 points fixed, ten of them things used before being taught.
