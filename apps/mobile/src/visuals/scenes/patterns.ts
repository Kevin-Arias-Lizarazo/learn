import { beat, fade, keep, light, link, row, send, set, show, together, write, type Scene } from "./scene";

/** Design patterns section. */
export const PATTERN_SCENES = {
  "pattern-parts": {
    label: "Diagrama: un patrón tiene cuatro partes: el nombre, el problema que dice cuándo sirve, la solución que dice qué objetos hay y el costo",
    draws: ["partes-patron"],
    boxes: {
      n: [110, 8, 100, 38, "nombre"],
      p: [6, 76, 84, 62, "problema", "cuándo", "sirve"],
      s: [118, 76, 84, 62, "solución", "qué objetos", "hay"],
      c: [230, 76, 84, 62, "costo", "qué se", "complica"]
    },
    note: "la receta es la misma en cualquier programa",
    beats: [
      beat("Todo empieza en un problema que se repite.", show("p", "warning")),
      beat("La solución dice qué objetos hay y cómo se hablan.", link("p.right", "s.left"), show("s", "success")),
      beat("Y siempre trae un costo.", link("s.right", "c.left", "danger"), show("c", "danger")),
      beat("El nombre junta todo en una palabra.", show("n", "primaryBright"), light("p s c"))
    ]
  },
  "pattern-worth": {
    label: "Diagrama: usar un patrón hace más fácil cambiar y probar una parte, pero suma piezas; si nada cambia, solo queda el costo",
    draws: ["patron-de-mas"],
    boxes: {
      d: [100, 6, 120, 38, "usar un patrón"],
      a: [10, 72, 142, 38, "cambiar una parte", "a:="],
      b: [10, 122, 142, 38, "probarla sola", "b:="],
      c: [168, 72, 142, 38, "piezas", "c:="],
      e: [168, 122, 142, 38, "leer el programa", "e:="]
    },
    note: "conviene si hay algo que cambia seguido",
    beats: [
      beat("Una decisión: usar un patrón acá.", show("d", "primaryBright")),
      beat("Lo que se gana.", show("a b"), set("a", "más fácil", "success"), set("b", "más fácil", "success")),
      beat("Lo que se paga.", show("c e"), set("c", "más", "danger"), set("e", "más largo", "danger")),
      beat("Si nada cambia, solo queda el costo.", fade("a b"), keep("c e", "danger"))
    ]
  },
  "offline-commands": {
    label: "Diagrama: sin señal, la app anota mandar foto y borrar nota en una cola; cuando vuelve la señal se hacen en ese orden",
    draws: ["comando-cola"],
    boxes: { t: [8, 64, 66, 50, "app"], x: [96, 38, 112, 40, "a:="], y: [96, 100, 112, 40, "b:="], w: [248, 64, 64, 50, "internet"] },
    note: "primero la que llegó primero",
    beats: [
      beat("No hay señal: la app no puede mandar nada.", show("t"), show("x y")),
      beat("Anota cada orden para después.", light("t"), set("a", "mandar foto", "accent"), set("b", "borrar nota", "accent")),
      beat("Vuelve la señal y se hace la primera.", show("w", "success"), together(set("a", ""), send("foto", ["x.right", "w.top"], "success"))),
      beat("Después, la segunda.", together(set("b", ""), send("nota", ["y.right", "w.bottom"], "success"))),
      beat("Quien vacía la cola solo les pide: hacer.", keep("w", "success"))
    ]
  },
  "factory-make": {
    label: "Diagrama: el programa pide un transporte para el mar; la fábrica elige la clase Barco, crea el objeto y lo entrega",
    draws: ["fabrica"],
    boxes: { p: [8, 64, 78, 50, "programa", "r:="], f: [120, 64, 84, 50, "fábrica"], a: [240, 10, 72, 38, "Camion"], b: [240, 70, 72, 38, "Barco"], c: [240, 130, 72, 38, "Avion"] },
    note: "quien pide no nombra ninguna clase",
    beats: [
      beat("La fábrica conoce tres clases.", show("p"), show("f", "primaryBright"), show("a b c")),
      beat("El programa pide: algo para el mar.", send("mar", ["p.right", "f.left"])),
      beat("La fábrica elige la clase y crea el objeto.", light("f"), link("f.right", "b.left", "warning"), light("b", "warning")),
      beat("Y entrega un objeto listo.", send("barco", [[162, 132], [47, 132]], "success"), set("r", "un barco", "success"), keep("p"))
    ]
  },
  "builder-steps": {
    label: "Diagrama: un pedido de hamburguesa se arma por pasos, pan, queso y palta, y recién al final se entrega completo",
    draws: ["armador"],
    boxes: { b: [94, 10, 132, 108, "armador", "", "", "", ""], x: [108, 38, 104, 22, "v1:="], y: [108, 64, 104, 22, "v2:="], z: [108, 90, 104, 22, "v3:="], r: [94, 138, 132, 36, "r:="] },
    beats: [
      beat("El armador empieza sin nada.", show("b", "primaryBright"), show("x y z")),
      beat("Primer paso: el pan.", send("pan", [[40, 49], "x.left"]), set("v1", "pan integral")),
      beat("Después, solo lo que se quiera agregar.", send("queso", [[44, 75], "y.left"]), set("v2", "queso"), send("palta", [[44, 101], "z.left"]), set("v3", "palta")),
      beat("Al final se pide el resultado.", link("b.bottom", "r.top", "success"), show("r", "success"), set("r", "hamburguesa lista", "success")),
      beat("Nunca hubo una a medio hacer dando vueltas.", keep("r"))
    ]
  },
  "single-instance": {
    label: "Diagrama: tres partes del programa piden la configuración y las tres reciben el mismo objeto, que se creó una sola vez",
    draws: ["instancia-unica"],
    boxes: { a: [10, 10, 84, 40, "pantalla"], b: [10, 72, 84, 40, "audio"], c: [10, 134, 84, 40, "red"], u: [208, 56, 100, 72, "configuración", "n:=sin crear"] },
    beats: [
      beat("Tres partes necesitan la configuración.", show("a b c"), show("u")),
      beat("La primera la pide: se crea.", link("a.right", "u.left"), set("n", "creada", "success"), light("u", "success")),
      beat("La segunda recibe la misma.", link("b.right", "u.left")),
      beat("Y la tercera también.", link("c.right", "u.left")),
      beat("Un solo objeto: si una lo cambia, lo ven todas.", keep("u", "warning"))
    ]
  },
  "strategy-swap": {
    label: "Diagrama: el mapa tiene un hueco para la forma de viajar; con auto da 10 minutos y con bici da 25, sin cambiar el mapa",
    draws: ["estrategia"],
    boxes: { m: [96, 14, 128, 96, "mapa", "", "", "t:="], s: [114, 44, 92, 30, "e:="], a: [14, 136, 92, 34, "en auto"], b: [214, 136, 92, 34, "en bici"] },
    beats: [
      beat("El mapa tiene un hueco: cómo viajar.", show("m", "primaryBright"), show("s"), show("a b")),
      beat("Se le pone la estrategia auto.", light("a"), link("a.top", "s.left"), set("e", "auto", "accent")),
      beat("El mapa la usa y da 10 minutos.", light("s"), set("t", "10 min", "accent")),
      beat("Se cambia por bici.", fade("a.top>s.left", 0), light("b", "warning"), link("b.top", "s.right", "warning"), set("e", "bici", "warning"), set("t", "25 min", "warning")),
      beat("Cambió la forma de calcular, no el mapa.", keep("m", "primaryBright"))
    ]
  },
  "observer-notify": {
    label: "Diagrama: un sensor pasa de 20 a 30 grados y avisa a los dos anotados, la pantalla y el ventilador; la alarma no está anotada y no recibe nada",
    draws: ["observador"],
    boxes: { s: [12, 60, 92, 60, "sensor", "v:=20°"], a: [214, 8, 96, 46, "pantalla", "p:=20°"], b: [214, 70, 96, 46, "ventilador", "q:=quieto"], c: [214, 132, 96, 46, "alarma", "callada"] },
    beats: [
      beat("Dos objetos se anotaron para enterarse.", show("s", "primaryBright"), show("a b c"), together(link("a.left", "s.right", "textMuted"), link("b.left", "s.right", "textMuted"))),
      beat("Algo cambia: sube a 30 grados.", set("v", "30°", "warning"), light("s", "warning")),
      beat("El sensor avisa a los anotados.", together(light("a", "accent"), light("b", "accent")), together(set("p", "30°", "success"), set("q", "girando", "success"))),
      beat("La alarma no se anotó: no se entera.", fade("c", 0.4), keep("a b"))
    ]
  },
  "adapter-plug": {
    label: "Diagrama: el programa pide cobrar, el servicio externo solo entiende pay; el adaptador traduce de uno al otro",
    draws: ["adaptador"],
    boxes: { p: [8, 64, 82, 56, "programa", "cobrar()"], a: [118, 64, 84, 56, "adaptador", "traduce"], s: [230, 64, 82, 56, "servicio", "pay()"] },
    beats: [
      beat("El programa sabe pedir cobrar().", show("p")),
      beat("El servicio solo entiende pay().", show("s", "danger")),
      beat("En el medio, un adaptador.", show("a", "warning")),
      beat("Recibe un pedido y lo traduce.", send("cobrar", [[49, 38], [160, 38]]), light("a", "warning"), send("pay", [[160, 38], [271, 38]], "warning"), light("s", "success")),
      beat("Ninguno de los dos tuvo que cambiar.", keep("p s"))
    ]
  },
  "facade-door": {
    label: "Diagrama: para ver una película hay que prender el equipo, bajar la luz y cargar el video; la fachada lo hace con un solo botón",
    draws: ["fachada"],
    boxes: { u: [8, 68, 68, 44, "vos"], f: [106, 60, 92, 60, "fachada", "verPeli()"], a: [234, 10, 78, 40, "equipo"], b: [234, 71, 78, 40, "luces"], c: [234, 132, 78, 40, "video"] },
    beats: [
      beat("Tres aparatos, cada uno con sus botones.", show("u"), show("a b c")),
      beat("Una fachada ofrece una sola acción.", show("f", "primaryBright"), link("u.right", "f.left")),
      beat("Ella habla con los tres, en orden.", link("f.top", "a.left", "success"), light("a", "success"), link("f.right", "b.left", "success"), light("b", "success"), link("f.bottom", "c.left", "success"), light("c", "success")),
      beat("Vos tocaste un solo botón.", keep("f", "primaryBright"))
    ]
  },
  "decorator-wrap": {
    label: "Diagrama: un café de 100 se envuelve con leche, que suma 30, y después con crema, que suma 50; el total es 180",
    draws: ["decorador"],
    boxes: { c: [10, 10, 220, 160, "?crema + 50", "", "", "", "", "", "", ""], l: [32, 40, 176, 116, "?leche + 30", "", "", "", ""], k: [60, 74, 120, 64, "café", "100"], t: [244, 66, 70, 50, "total", "t:=100"] },
    beats: [
      beat("Un café simple vale 100.", show("k", "primaryBright"), show("t")),
      beat("Se envuelve con leche: suma 30.", show("l", "accent"), write("l.1", "accent"), set("t", "130", "accent")),
      beat("Eso se envuelve con crema: suma 50.", show("c", "warning"), write("c.1", "warning"), set("t", "180", "warning")),
      beat("El café de adentro no cambió.", keep("k"))
    ]
  },
  "proxy-guard": {
    label: "Diagrama: el intermediario recibe los pedidos en lugar del archivo; a quien no tiene permiso lo rechaza y a quien tiene lo deja pasar",
    draws: ["intermediario"],
    boxes: { p: [126, 58, 88, 64, "intermediario", "ver()"], a: [246, 58, 66, 64, "archivo", "ver()"] },
    beats: [
      beat("Delante del archivo hay un intermediario.", show("a"), show("p", "primaryBright")),
      beat("Llega alguien sin permiso.", send("Leo", [[30, 60], "p.left", [30, 60]], "danger"), light("p", "danger")),
      beat("Llega Ana, que sí tiene.", send("Ana", [[30, 120], "p.left"], "success"), light("p", "success")),
      beat("Recién ahí se molesta al archivo.", link("p.right", "a.left", "success"), light("a", "success")),
      beat("Para afuera, los dos ofrecen lo mismo: ver().", keep("p a", "accent"))
    ]
  },
  "command-undo": {
    label: "Diagrama: cada acción se guarda como un objeto en una pila; deshacer saca el último, sumar 5, y el total vuelve de 15 a 10",
    draws: ["comando"],
    boxes: { t: [16, 62, 90, 58, "total", "v:=0"], b: [214, 96, 90, 34, "c1:="], c: [214, 54, 90, 34, "c2:="], h: [214, 138, 90, 28, "historia"] },
    beats: [
      beat("Un total en 0 y una historia vacía.", show("t", "primaryBright"), show("h b c")),
      beat("Se hace sumar 10, y se guarda.", send("+10", ["t.right", "b.left"]), set("v", "10", "accent"), set("c1", "sumar 10", "accent")),
      beat("Se hace sumar 5, y se guarda encima.", send("+5", ["t.right", "c.left"]), set("v", "15", "accent"), set("c2", "sumar 5", "accent")),
      beat("Deshacer: se saca el de arriba y se da vuelta.", set("c2", ""), send("-5", ["c.left", "t.right"], "warning"), set("v", "10", "warning")),
      beat("Como la acción es un objeto, se pudo guardar.", keep("t"))
    ]
  },
  "state-switch": {
    label: "Diagrama: un molinete cerrado responde primero pagá; al recibir una moneda pasa a abierto y ahora responde adelante",
    draws: ["patron-estado"],
    boxes: { m: [98, 10, 124, 74, "molinete", "s:=cerrado", "r:="], c: [22, 126, 112, 44, "Cerrado", "«primero pagá»"], a: [186, 126, 112, 44, "Abierto", "«adelante»"] },
    beats: [
      beat("El molinete arranca en el estado Cerrado.", show("m", "primaryBright"), show("c a"), link("m.bottom", "c.top")),
      beat("Alguien empuja: responde el estado.", light("c"), set("r", "primero pagá", "danger")),
      beat("Entra una moneda: cambia de estado.", set("r", ""), send("moneda", [[270, 26], "m.right"], "warning"), fade("m.bottom>c.top", 0), link("m.bottom", "a.top", "success"), set("s", "abierto", "success")),
      beat("El mismo empujón, otra respuesta.", light("a", "success"), set("r", "adelante", "success"), keep("a"))
    ]
  },
  "composite-tree": {
    label: "Diagrama: una caja tiene un libro de 20 y otra caja con dos lápices de 5; se le pregunta el precio a la grande y responde 30",
    draws: ["compuesto"],
    boxes: { r: [112, 6, 96, 40, "caja grande", "t:="], l: [30, 74, 88, 40, "libro", "20"], c: [190, 74, 96, 40, "caja chica", "u:="], x: [160, 142, 70, 36, "lápiz 5"], y: [244, 142, 70, 36, "lápiz 5"] },
    beats: [
      beat("Una caja con un libro y otra caja.", show("r", "primaryBright"), show("l c"), together(link("r.bottom", "l.top", "textMuted", false), link("r.bottom", "c.top", "textMuted", false)), show("x y"), together(link("c.bottom", "x.top", "textMuted", false), link("c.bottom", "y.top", "textMuted", false))),
      beat("Le preguntan el precio a la grande.", light("r")),
      beat("Ella pregunta a los de adentro.", light("l", "success"), light("c", "warning")),
      beat("La chica hace lo mismo con los suyos: 10.", light("x y", "success"), set("u", "10", "success")),
      beat("Y la grande junta: 20 + 10 = 30.", set("t", "30", "success"), keep("r"))
    ]
  },
  "template-steps": {
    label: "Diagrama: la receta fija tiene tres pasos, hervir, preparar y servir; té y café comparten el primero y el último y cambian el del medio",
    draws: ["plantilla"],
    boxes: { ...row("p", [18, 14, 86, 40, 13], ["hervir", "preparar", "servir"]), t: [66, 112, 86, 44, "té", "un saquito"], c: [168, 112, 86, 44, "café", "un filtro"] },
    note: "el orden lo pone la receta, no la hija",
    beats: [
      beat("La receta tiene el orden escrito.", show("p1 p2 p3", "primaryBright"), link("p1.right", "p2.left"), link("p2.right", "p3.left")),
      beat("El paso del medio queda abierto.", light("p2", "warning")),
      beat("Té lo completa a su manera.", show("t", "accent"), link("t.top", [148, 58], "accent")),
      beat("Café lo completa a la suya.", show("c", "warning"), link("c.top", [172, 58], "warning")),
      beat("Hervir y servir se escribieron una sola vez.", keep("p1 p3"))
    ]
  },
  "chain-pass": {
    label: "Diagrama: un reclamo de 900 pasa por la cajera, que resuelve hasta 100, la encargada, hasta 500, y llega a la dueña, que lo resuelve",
    draws: ["cadena"],
    boxes: { ...row("p", [12, 66, 90, 58, 13], [["cajera", "hasta 100"], ["encargada", "hasta 500"], ["dueña", "sin tope"]]) },
    note: "cada uno resuelve o pasa al siguiente",
    beats: [
      beat("Tres personas, en cadena.", show("p1 p2 p3"), link("p1.right", "p2.left"), link("p2.right", "p3.left")),
      beat("Llega un reclamo por 900.", send("900", [[57, 24], "p1.top"], "warning"), light("p1", "danger")),
      beat("No le alcanza: lo pasa.", send("900", [[57, 40], [160, 40]], "warning"), light("p2", "danger")),
      beat("Tampoco: lo pasa otra vez.", send("900", [[160, 40], [263, 40]], "warning"), light("p3", "success")),
      beat("La dueña lo resuelve, y ahí termina.", keep("p3"))
    ]
  },
  "iterator-walk": {
    label: "Diagrama: un recorredor entrega de a uno los temas de una lista sin mostrar cómo están guardados: A, B, C y después avisa que no hay más",
    draws: ["iterador"],
    boxes: { c: [186, 20, 124, 96, "colección", "", "", ""], ...row("t", [196, 62, 30, 30, 6], ["A", "B", "C"]), i: [92, 46, 72, 50, "recorredor", "n:="], p: [8, 46, 60, 50, "vos", "v:="] },
    beats: [
      beat("Una colección que guarda a su manera.", show("c", "primaryBright"), show("t1 t2 t3")),
      beat("Un recorredor sabe cuál sigue.", show("i", "accent"), show("p")),
      beat("Le pedís el siguiente: A.", light("t1", "success"), set("n", "va por A", "accent"), send("A", [[128, 116], [38, 116]], "success"), set("v", "A", "success")),
      beat("Otra vez: B. Y otra: C.", light("t2", "success"), set("n", "va por B", "accent"), set("v", "B", "success"), light("t3", "success"), set("n", "va por C", "accent"), set("v", "C", "success")),
      beat("¿Hay más? No. Nunca viste cómo guarda.", set("n", "no hay más", "warning"), keep("i", "accent"))
    ]
  }
} satisfies Record<string, Scene>;
