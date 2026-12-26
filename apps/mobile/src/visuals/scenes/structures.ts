import { beat, fade, keep, light, link, row, send, set, show, together, write, type Scene } from "./scene";

/** Data structures section. */
export const STRUCTURE_SCENES = {
  "vector-access": {
    label: "Diagrama: un vector de cinco casilleros numerados; al pedir el 4 se llega directo a su valor, sin pasar por los otros",
    draws: ["vector", "acceso-directo", "posicion-lista"],
    boxes: row("c", [20, 74, 52, 40, 5], ["12", "7", "30", "25", "9"]),
    free: { p1: ["1", 46, 130], p2: ["2", 103, 130], p3: ["3", 160, 130], p4: ["4", 217, 130], p5: ["5", 274, 130] },
    note: "se calcula el lugar y se llega directo",
    beats: [
      beat("Un vector: casilleros iguales, uno al lado del otro.", show("c1 c2 c3 c4 c5"), write("p1 p2 p3 p4 p5", "textMuted")),
      beat("Alguien pide el casillero 4.", send("notas[4]", [[100, 26], "c4.top"])),
      beat("No mira los tres anteriores: va directo.", light("c4"), send("25", ["c4.top", [280, 26]], "success", true)),
      beat("Con mil casilleros haría el mismo trabajo.", keep("c4"))
    ]
  },
  "vector-shift": {
    label: "Diagrama: para meter un 5 en el segundo lugar de 4, 7, 9 y 12, los valores 12, 9 y 7 se corren un lugar cada uno",
    draws: ["correr-lugares", "vector"],
    boxes: row("c", [20, 84, 52, 40, 5], ["v1:=4", "v2:=7", "v3:=9", "v4:=12", "v5:="]),
    note: "entró uno y se movieron tres",
    beats: [
      beat("Queremos meter un 5 en el segundo lugar.", show("c1 c2 c3 c4 c5"), send("5", [[60, 30], "c2.top"], "warning")),
      beat("Está ocupado. El último se corre primero.", together(set("v4", ""), send("12", ["c4.center", "c5.center"])), set("v5", "12")),
      beat("Después el 9, y después el 7.", together(set("v3", ""), send("9", ["c3.center", "c4.center"])), set("v4", "9"), together(set("v2", ""), send("7", ["c2.center", "c3.center"])), set("v3", "7")),
      beat("Recién ahora hay lugar para el 5.", send("5", [[60, 30], "c2.top"], "warning"), set("v2", "5", "warning"), keep("c2"))
    ]
  },
  "matrix-cell": {
    label: "Diagrama: una sala de tres filas y tres columnas de asientos; la fila 2 y la columna 3 se cruzan en un solo asiento",
    draws: ["matriz", "posicion-lista"],
    boxes: {
      ...row("a", [96, 32, 58, 34, 6], ["0", "1", "0"]),
      ...row("b", [96, 72, 58, 34, 6], ["1", "0", "1"]),
      ...row("c", [96, 112, 58, 34, 6], ["0", "0", "0"])
    },
    free: { f1: ["fila 1", 56, 53], f2: ["fila 2", 56, 93], f3: ["fila 3", 56, 133], k1: ["col. 1", 125, 22], k2: ["col. 2", 189, 22], k3: ["col. 3", 253, 22] },
    note: "sala[2][3]: primero la fila, después la columna",
    beats: [
      beat("Una sala: filas y columnas de asientos.", show("a1 a2 a3 b1 b2 b3 c1 c2 c3"), write("f1 f2 f3 k1 k2 k3", "textMuted")),
      beat("Primero se elige la fila 2.", light("b1 b2 b3", "accent")),
      beat("Después, la columna 3.", light("a3 b3 c3", "warning")),
      beat("Se cruzan en un solo asiento: vale 1.", keep("b3"))
    ]
  },
  "array-grow": {
    label: "Diagrama: una lista guardada en cuatro casilleros está llena; se pide un lugar de ocho, se copian los cuatro valores y entra el nuevo",
    draws: ["capacidad", "lista-dinamica"],
    boxes: { ...row("o", [20, 24, 36, 34, 5], ["3", "8", "5", "1"]), ...row("n", [18, 112, 32, 34, 4], ["w1:=", "w2:=", "w3:=", "w4:=", "w5:=", "", "", ""]) },
    note: "copiar cuesta, pero pasa pocas veces",
    beats: [
      beat("Cuatro casilleros, todos llenos.", show("o1 o2 o3 o4")),
      beat("Llega un 9 y no hay lugar.", send("9", [[288, 41], "o4.right", [288, 41]], "danger")),
      beat("Se piden ocho casilleros en otra parte.", show("n1 n2 n3 n4 n5 n6 n7 n8")),
      beat("Se copian los cuatro valores.", together(send("3", ["o1.bottom", "n1.top"]), send("8", ["o2.bottom", "n2.top"]), send("5", ["o3.bottom", "n3.top"]), send("1", ["o4.bottom", "n4.top"])), together(set("w1", "3"), set("w2", "8"), set("w3", "5"), set("w4", "1")), fade("o1 o2 o3 o4")),
      beat("Entra el 9, y sobran lugares.", send("9", [[288, 41], "n5.top"], "success"), set("w5", "9", "success"), keep("n5"))
    ]
  },
  "linked-nodes": {
    label: "Diagrama: tres nodos con los valores 4, 7 y 9; cada uno señala al siguiente y el último señala a NADA",
    draws: ["nodo", "enlace"],
    boxes: { n1: [12, 70, 60, 46, "4"], n2: [98, 70, 60, 46, "7"], n3: [184, 70, 60, 46, "9"], end: [270, 78, 44, 30, "NADA"] },
    note: "al tercero se llega pasando por los otros",
    beats: [
      beat("Cada nodo guarda un valor.", show("n1 n2 n3")),
      beat("Y además señala cuál sigue.", link("n1.right", "n2.left"), link("n2.right", "n3.left")),
      beat("El último no señala a otro: señala a NADA.", show("end"), link("n3.right", "end.left")),
      beat("Se recorre siguiendo las flechas.", light("n1"), light("n2"), light("n3"), keep("n3"))
    ]
  },
  "linked-insert": {
    label: "Diagrama: entre los nodos 4 y 9 entra un nodo 7; primero el 7 señala al 9, después el 4 señala al 7, y ningún valor se mueve",
    draws: ["insertar-enlazada", "enlace"],
    boxes: { a: [30, 30, 64, 42, "4"], c: [226, 30, 64, 42, "9"], b: [128, 112, 64, 42, "7"] },
    note: "cambiaron dos flechas y no se movió ningún valor",
    beats: [
      beat("El 4 señala al 9.", show("a c"), link("a.right", "c.left")),
      beat("Aparece un nodo nuevo, el 7.", show("b", "warning")),
      beat("Primero, el 7 señala al 9.", link("b.right", "c.bottom", "warning")),
      beat("Después, el 4 deja al 9 y señala al 7.", fade("a.right>c.left", 0), link("a.bottom", "b.left", "success")),
      beat("Siguiendo las flechas: 4, 7, 9.", light("a"), light("b"), light("c"))
    ]
  },
  "stack-lifo": {
    label: "Diagrama: tres platos A, B y C se apilan uno sobre otro; al sacar uno sale C, que fue el último en entrar",
    draws: ["pila"],
    boxes: { s3: [124, 46, 72, 34, "v3:="], s2: [124, 86, 72, 34, "v2:="], s1: [124, 126, 72, 34, "v1:="] },
    note: "el último que entró es el primero que sale",
    beats: [
      beat("Una pila vacía, con lugar para platos.", show("s1 s2 s3")),
      beat("Entra A, y queda abajo.", send("A", [[280, 30], "s1.right"]), set("v1", "A")),
      beat("Entra B encima, y después C.", send("B", [[280, 30], "s2.right"]), set("v2", "B"), send("C", [[280, 30], "s3.right"], "warning"), set("v3", "C", "warning")),
      beat("Al sacar uno sale C, el de arriba.", light("s3", "warning"), together(set("v3", ""), send("C", ["s3.left", [40, 30]], "warning", true)))
    ]
  },
  "queue-fifo": {
    label: "Diagrama: Ana, Beto y Caro hacen fila; se atiende a Ana, que llegó primero, y los demás avanzan un lugar",
    draws: ["cola"],
    boxes: row("q", [84, 74, 62, 40, 8], ["v1:=", "v2:=", "v3:="]),
    free: { out: ["salida", 36, 134], in: ["entrada", 280, 134] },
    note: "el primero que llegó es el primero que sale",
    beats: [
      beat("Una fila vacía: se entra por la derecha.", show("q1 q2 q3"), write("out in", "textMuted")),
      beat("Llega Ana y ocupa el primer lugar.", send("Ana", [[284, 34], "q1.top"]), set("v1", "Ana")),
      beat("Llegan Beto y Caro, detrás.", send("Beto", [[284, 34], "q2.top"]), set("v2", "Beto"), send("Caro", [[284, 34], "q3.top"]), set("v3", "Caro")),
      beat("Se atiende a la primera: sale Ana.", light("q1", "success"), together(set("v1", ""), send("Ana", ["q1.left", [34, 94]], "success", true))),
      beat("Beto y Caro avanzan un lugar.", together(set("v2", ""), send("Beto", ["q2.center", "q1.center"])), set("v1", "Beto"), together(set("v3", ""), send("Caro", ["q3.center", "q2.center"])), set("v2", "Caro"))
    ]
  },
  "map-lookup": {
    label: "Diagrama: una agenda une cada nombre con su teléfono; se pregunta por beto y responde 5520, sin revisar los demás",
    draws: ["mapa"],
    boxes: { k1: [96, 20, 66, 34, "ana"], x1: [196, 20, 66, 34, "4211"], k2: [96, 70, 66, 34, "beto"], x2: [196, 70, 66, 34, "5520"], k3: [96, 120, 66, 34, "caro"], x3: [196, 120, 66, 34, "3098"] },
    note: "se busca por la clave, no por la posición",
    beats: [
      beat("Cada clave está unida a un valor.", show("k1 k2 k3"), together(link("k1.right", "x1.left"), link("k2.right", "x2.left"), link("k3.right", "x3.left")), show("x1 x2 x3")),
      beat("Preguntan por la clave beto.", send("beto", [[36, 30], "k2.left"], "warning")),
      beat("La clave lleva a su valor.", light("k2", "warning"), light("x2", "success")),
      beat("Y el mapa responde 5520.", send("5520", ["x2.right", [292, 34]], "success", true), keep("x2"))
    ]
  },
  "hash-buckets": {
    label: "Diagrama: una cuenta con las letras de cada palabra elige su casillero; sol va al 3, luna al 0 y mar también al 3, donde quedan las dos",
    draws: ["funcion-hash", "operador-mod"],
    boxes: { h: [92, 62, 90, 48, "la cuenta", "letras MOD 4"], b0: [222, 4, 90, 38, "casillero 0", "g0:="], b1: [222, 46, 90, 38, "casillero 1", "g1:="], b2: [222, 88, 90, 38, "casillero 2", "g2:="], b3: [222, 130, 90, 38, "casillero 3", "g3:="] },
    note: "misma cuenta, mismo casillero",
    beats: [
      beat("Una cuenta elige el casillero de cada palabra.", show("h", "primaryBright"), show("b0 b1 b2 b3")),
      beat("sol tiene 3 letras: va al casillero 3.", send("sol", [[34, 40], "h.left"]), send("3", ["h.right", "b3.left"]), set("g3", "sol", "accent")),
      beat("luna tiene 4: el resto da 0.", send("luna", [[34, 40], "h.left"], "warning"), send("0", ["h.right", "b0.left"], "warning"), set("g0", "luna", "warning")),
      beat("mar también da 3: comparten casillero.", send("mar", [[34, 40], "h.left"], "danger"), send("3", ["h.right", "b3.left"], "danger"), set("g3", "sol, mar", "danger")),
      beat("Para buscar, se repite la cuenta y se mira ahí.", keep("b3"))
    ]
  },
  "set-unique": {
    label: "Diagrama: a un conjunto de colores entran rojo y azul; cuando rojo llega otra vez no se agrega, porque ya está",
    draws: ["conjunto"],
    boxes: { s: [176, 24, 124, 128, "colores", "", "", "", ""], e1: [192, 78, 92, 28, "v1:="], e2: [192, 114, 92, 28, "v2:="] },
    note: "cada valor está una sola vez",
    beats: [
      beat("Un conjunto vacío.", show("s", "primaryBright"), show("e1 e2")),
      beat("Entra rojo.", send("rojo", [[50, 60], "s.left"]), set("v1", "rojo")),
      beat("Entra azul.", send("azul", [[50, 60], "s.left"]), set("v2", "azul")),
      beat("Llega rojo otra vez: ya está.", send("rojo", [[50, 60], "s.left", [50, 60]], "danger"), light("e1", "danger")),
      beat("El conjunto sigue con dos colores.", keep("e1 e2"))
    ]
  },
  "tree-search": {
    label: "Diagrama: un árbol con raíz 8; para buscar el 6 se va a la izquierda de 8, a la derecha de 4, y se encuentra en dos pasos",
    draws: ["arbol", "arbol-busqueda", "comparaciones"],
    boxes: {
      r: [138, 8, 44, 30, "8"],
      a: [62, 66, 44, 30, "4"],
      b: [214, 66, 44, 30, "12"],
      a1: [24, 126, 44, 30, "2"],
      a2: [100, 126, 44, 30, "6"],
      b1: [176, 126, 44, 30, "10"],
      b2: [252, 126, 44, 30, "14"]
    },
    note: "cada pregunta descarta una rama entera",
    beats: [
      beat("Los menores a la izquierda, los mayores a la derecha.", show("r a b"), together(link("r.bottom", "a.top", "textMuted", false), link("r.bottom", "b.top", "textMuted", false)), show("a1 a2 b1 b2"), together(link("a.bottom", "a1.top", "textMuted", false), link("a.bottom", "a2.top", "textMuted", false), link("b.bottom", "b1.top", "textMuted", false), link("b.bottom", "b2.top", "textMuted", false))),
      beat("Buscamos el 6. Es menor que 8: a la izquierda.", light("r", "warning"), together(send("6", ["r.left", "a.left"]), fade("b b1 b2 r.bottom>b.top b.bottom>b1.top b.bottom>b2.top"))),
      beat("Es mayor que 4: a la derecha.", light("a", "warning"), together(send("6", ["a.right", "a2.right"]), fade("a1 a.bottom>a1.top"))),
      beat("Encontrado, sin mirar los otros cuatro.", keep("a2"))
    ]
  },
  "graph-walk": {
    label: "Diagrama: desde casa se llega en un paso a plaza y club, y en dos pasos a escuela y río",
    draws: ["grafo", "recorrer-grafo"],
    boxes: {
      home: [10, 74, 70, 44, "casa", "d0:="],
      p: [124, 18, 74, 44, "plaza", "d1:="],
      c: [124, 126, 74, 44, "club", "d2:="],
      e: [238, 18, 74, 44, "escuela", "d3:="],
      r: [238, 126, 74, 44, "río", "d4:="]
    },
    note: "primero los de cerca, después los de lejos",
    beats: [
      beat("Lugares unidos por calles.", show("home p c e r"), together(link("home.right", "p.left", "textMuted", false), link("home.right", "c.left", "textMuted", false), link("p.right", "e.left", "textMuted", false), link("c.right", "r.left", "textMuted", false))),
      beat("Salimos de casa: 0 pasos.", light("home"), set("d0", "0", "accent")),
      beat("Sus vecinos están a 1 paso.", light("p c", "warning"), together(set("d1", "1", "warning"), set("d2", "1", "warning"))),
      beat("Los vecinos de ellos, a 2.", light("e r", "success"), together(set("d3", "2", "success"), set("d4", "2", "success")))
    ]
  },
  "structure-choice": {
    label: "Diagrama: tres necesidades y su estructura; deshacer usa una pila, atender por orden de llegada usa una cola y buscar por nombre usa un mapa",
    draws: ["pila", "cola", "mapa", "preguntas-estructura"],
    boxes: {
      n1: [10, 14, 150, 40, "deshacer lo último"],
      n2: [10, 70, 150, 40, "atender por llegada"],
      n3: [10, 126, 150, 40, "buscar por nombre"],
      e1: [214, 14, 92, 40, "pila"],
      e2: [214, 70, 92, 40, "cola"],
      e3: [214, 126, 92, 40, "mapa"]
    },
    beats: [
      beat("Tres necesidades distintas.", show("n1 n2 n3")),
      beat("Volver a lo último: una pila.", light("n1"), link("n1.right", "e1.left"), show("e1", "accent")),
      beat("Respetar el orden de llegada: una cola.", light("n2", "warning"), link("n2.right", "e2.left", "warning"), show("e2", "warning")),
      beat("Encontrar por nombre: un mapa.", light("n3", "success"), link("n3.right", "e3.left", "success"), show("e3", "success")),
      beat("La necesidad elige la estructura.", keep("e1 e2 e3", "primaryBright"))
    ]
  }
} satisfies Record<string, Scene>;
