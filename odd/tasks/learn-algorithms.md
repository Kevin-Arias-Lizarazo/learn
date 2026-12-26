# learn-algorithms — third playable section: Bases de algoritmos

Same rules and structure as `learn-sections.md` (its S3, S5, S8 and `## Contract` are binding). 10 topics x 5 phases.

## Specs

- **S1** (original order of the user): after pseudocode, "las bases de lo que es un algoritmo".
- **S2** (still binding): nothing is asked, used or drawn before a card teaches it; about 50 phases per section; calm rioplatense Spanish; exams and partial exams work for the section.

## Section

Id `stage-algorithms`, title "Bases de algoritmos", depends on `stage-pseudocode`. It replaces `planned-algorithms`; planned sections that depended on it now depend on `stage-algorithms`.

Topics: 1 qué hace bueno a un algoritmo; 2 probar con casos; 3 listas; 4 recorrer una lista; 5 buscar uno por uno; 6 búsqueda binaria; 7 ordenar; 8 contar pasos y crecimiento; 9 recursión; 10 elegir y diseñar.

## Syntax added by this section

- List: `numeros <- [4, 8, 15]`. Positions start at 1: `numeros[1]` is 4. Change one: `numeros[2] <- 10`. Size: `LONGITUD(numeros)`. Lists are taught here as "varios valores en fila bajo un nombre"; stacks, queues and maps belong to the data structures section.
- Integer division for the middle: `DIV`, as in `7 DIV 2` = 3. It is taught before use.
- Everything else is the pseudocode of the previous section.

## New card visuals

- `list-boxes`: a list is a row of numbered boxes under one name; one position is read
- `list-traverse`: a marker visits each position in order while i goes up
- `list-maximum`: the best value so far is replaced only when a bigger one appears
- `linear-search`: positions are checked one by one until the value is found
- `binary-search`: an ordered list is halved at each step, discarding the side that cannot hold the value
- `selection-sort`: the smallest of the unsorted part moves to the front, step by step
- `bubble-sort`: neighbours in the wrong order swap and the largest ends last
- `insertion-sort`: each value is inserted in its place among the ones already in order
- `growth-curves`: steps for constant, logarithmic, linear and quadratic work as n grows
- `step-counter`: each executed line adds one to a counter while the program runs
- `recursion-stack`: calls pile up until the base case and then return one by one
- `divide-conquer`: a problem is halved, both halves are solved and joined
- `test-cases`: normal, edge and invalid inputs go through a program and are compared with the expected result
- `algorithm-properties`: three checks: it is precise, it ends, it gives the right answer

## Tasks

- **T1** [S1 S2] Content: 50 phases with executed programs; section enabled in the path — commit pending
- **T2** [S2] The 14 visuals above — code done, see commit "feat(mobile): fourteen algorithm diagrams"; browser check in T3
- **T3** [S2] Independent reading as a beginner, fixes, browser walk with a test database — commit pending

## Log

- **L1** (user): "continua". The question of which section comes next was open; the agent chose Bases de algoritmos because the user's first list puts it right after pseudocode.
- **L2** (review): the 40 word limit counted code, so card examples were cut until they lost their idea. Cards now have `code` (up to 20 lines) and `output`; `text` stays at 40 words. Three answer keys were wrong after options were moved; fixed, and all 75 multiple-choice keys were read one by one.
