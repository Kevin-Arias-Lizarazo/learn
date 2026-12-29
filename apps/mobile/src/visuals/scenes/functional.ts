import { beat, fade, keep, light, link, row, send, set, show, together, write, type Scene } from "./scene";

/** Functional programming section. */
export const FUNCTIONAL_SCENES = {
  "pure-substitute": {
    label: "Diagrama: en doble(3) + doble(3), cada llamada se cambia por su resultado, 6, y la cuenta queda 6 + 6, que da 12",
    draws: ["transparencia", "funcion-pura", "llamada-funcion", "expresiones-aritmeticas"],
    boxes: { a: [26, 40, 110, 42, "v1:=doble(3)"], b: [184, 40, 110, 42, "v2:=doble(3)"], r: [105, 120, 110, 42, "v3:="] },
    free: { plus: ["+", 160, 66, 16] },
    note: "la llamada y su resultado valen lo mismo",
    beats: [
      beat("Una cuenta con dos llamadas iguales.", show("a b"), write("plus")),
      beat("doble(3) siempre da 6: se puede reemplazar.", light("a"), set("v1", "6", "accent")),
      beat("La otra también, sin volver a mirar nada.", light("b"), set("v2", "6", "accent")),
      beat("Queda 6 + 6.", together(link("a.bottom", "r.left"), link("b.bottom", "r.right")), show("r"), set("v3", "12", "success"), keep("r"))
    ]
  },
  "pure-core": {
    label: "Diagrama: los datos entran por un borde que lee, pasan por un centro de funciones puras que calcula y salen por otro borde que muestra",
    draws: ["efectos-borde", "funcion-pura"],
    boxes: { i: [12, 66, 76, 52, "leer"], c: [122, 46, 80, 92, "calcular", "t1:="], o: [236, 66, 72, 52, "mostrar"] },
    note: "lo impuro queda en los bordes",
    beats: [
      beat("El centro solo calcula: es puro.", show("c", "success")),
      beat("Los bordes hablan con el mundo.", show("i o", "warning")),
      beat("Entra un 20 y pasa al centro.", light("i", "warning"), send("20", ["i.right", "c.left"], "warning"), set("t1", "20 → 24", "success")),
      beat("Sale el resultado, ya calculado.", send("24", ["c.right", "o.left"], "success"), light("o", "warning")),
      beat("El centro se puede probar solo, sin pantalla.", keep("c"))
    ]
  },
  "immutable-copy": {
    label: "Diagrama: la lista 3, 5, 8 no cambia; se arma otra igual pero con un 9 en el segundo lugar",
    draws: ["inmutable"],
    boxes: { ...row("a", [86, 30, 56, 40, 8], ["3", "5", "8"]), ...row("b", [86, 112, 56, 40, 8], ["n1:=", "n2:=", "n3:="]) },
    free: { la: ["original", 44, 54], lb: ["nueva", 44, 136] },
    note: "la original sigue igual",
    beats: [
      beat("Una lista que no se puede tocar.", show("a1 a2 a3"), write("la", "textMuted")),
      beat("Para cambiar algo se arma otra lista.", show("b1 b2 b3"), write("lb", "textMuted")),
      beat("Se copia lo que sigue igual.", together(send("3", ["a1.bottom", "b1.top"]), send("8", ["a3.bottom", "b3.top"])), together(set("n1", "3"), set("n3", "8"))),
      beat("Y en el segundo lugar va el valor nuevo.", send("9", [[290, 90], "b2.top"], "warning"), set("n2", "9", "warning"), light("b2", "warning")),
      beat("Quedan las dos: la vieja y la nueva.", keep("a1 a2 a3"))
    ]
  },
  "version-history": {
    label: "Diagrama: cada cambio crea una versión nueva de un texto; volver atrás es apuntar de nuevo a la versión anterior",
    draws: ["historial-versiones", "inmutable"],
    boxes: { ...row("v", [16, 34, 84, 48, 18], [["versión 1", "hola"], ["versión 2", "hola Ana"], ["versión 3", "chau Ana"]]), now: [118, 124, 84, 36, "ahora"] },
    note: "volver atrás es elegir otra versión",
    beats: [
      beat("Un texto, y sus cambios.", show("v1"), show("now", "accent"), link("now.top", "v1.bottom")),
      beat("Cambiarlo crea la versión 2.", show("v2"), fade("now.top>v1.bottom", 0), link("now.top", "v2.bottom")),
      beat("Otro cambio crea la 3.", show("v3"), fade("now.top>v2.bottom", 0), link("now.top", "v3.bottom")),
      beat("¿Deshacer? Se vuelve a mirar la 2.", fade("now.top>v3.bottom", 0), link("now.top", "v2.bottom", "success"), keep("v2"))
    ]
  },
  "function-value": {
    label: "Diagrama: la variable f guarda la función doble; al llamar f(4) se usa doble y sale 8; después f guarda triple y f(4) da 12",
    draws: ["funcion-valor", "llamada-funcion"],
    boxes: { f: [112, 58, 96, 60, "f", "w:=doble"] },
    note: "cambió la función guardada, no la llamada",
    beats: [
      beat("La variable f guarda una función: doble.", show("f", "primaryBright")),
      beat("Se la llama con 4.", send("f(4)", [[36, 88], "f.left"])),
      beat("Trabaja doble y sale 8.", light("f"), send("8", ["f.right", [288, 88]], "success")),
      beat("Ahora f guarda otra función: triple.", set("w", "triple", "warning"), light("f", "warning")),
      beat("La misma llamada da 12.", send("f(4)", [[36, 88], "f.left"]), send("12", ["f.right", [288, 88]], "warning", true))
    ]
  },
  "function-factory": {
    label: "Diagrama: la fábrica sumador recibe 10 y devuelve una función que recuerda ese 10; cuando esa función recibe 5, responde 15",
    draws: ["clausura", "devolver-funcion"],
    boxes: { m: [18, 26, 112, 50, "sumador"], g: [180, 26, 122, 74, "función nueva", "recuerda", "k:="] },
    note: "la función nueva lleva su dato con ella",
    beats: [
      beat("sumador fabrica funciones.", show("m", "primaryBright")),
      beat("Recibe un 10.", send("10", [[74, 150], "m.bottom"], "warning"), light("m", "warning")),
      beat("Devuelve una función que recuerda el 10.", link("m.right", "g.left", "warning"), show("g"), set("k", "10", "warning")),
      beat("Después le llega un 5.", send("5", [[150, 150], "g.bottom"]), light("g")),
      beat("Suma su 10 y responde 15.", send("15", ["g.bottom", [288, 150]], "success", true), keep("g"))
    ]
  },
  "map-each": {
    label: "Diagrama: los valores 2, 5 y 7 pasan uno por uno por la función doble y arman una lista nueva: 4, 10 y 14",
    draws: ["transformar-lista"],
    boxes: { ...row("a", [70, 10, 52, 34, 12], ["2", "5", "7"]), f: [70, 74, 180, 34, "doble"], ...row("b", [70, 138, 52, 34, 12], ["w1:=", "w2:=", "w3:="]) },
    beats: [
      beat("Una lista de tres y una función.", show("a1 a2 a3"), show("f", "primaryBright"), show("b1 b2 b3")),
      beat("El 2 pasa por la función: sale 4.", send("2", ["a1.bottom", [96, 58]]), light("f"), send("4", [[96, 122], "b1.top"], "success"), set("w1", "4", "success")),
      beat("El 5 también: sale 10.", send("5", ["a2.bottom", [160, 58]]), light("f"), send("10", [[160, 122], "b2.top"], "success"), set("w2", "10", "success")),
      beat("Y el 7: sale 14.", send("7", ["a3.bottom", [224, 58]]), light("f"), send("14", [[224, 122], "b3.top"], "success"), set("w3", "14", "success")),
      beat("Entraron tres y salieron tres.", keep("b1 b2 b3"))
    ]
  },
  "filter-gate": {
    label: "Diagrama: 12, 30 y 8 llegan a la pregunta si es mayor que 10; pasan 12 y 30, y 8 queda afuera",
    draws: ["filtrar-lista"],
    boxes: { ...row("a", [70, 10, 52, 34, 12], ["12", "30", "8"]), f: [70, 74, 180, 34, "¿es más que 10?"], ...row("b", [70, 138, 52, 34, 12], ["w1:=", "w2:="]) },
    beats: [
      beat("Una lista y una pregunta de sí o no.", show("a1 a2 a3"), show("f", "primaryBright"), show("b1 b2")),
      beat("12 es más que 10: pasa.", send("12", ["a1.bottom", [96, 58]]), light("f", "success"), send("12", [[96, 122], "b1.top"], "success"), set("w1", "12", "success")),
      beat("30 también pasa.", send("30", ["a2.bottom", [160, 58]]), light("f", "success"), send("30", [[160, 122], "b2.top"], "success"), set("w2", "30", "success")),
      beat("8 no: se queda afuera.", send("8", ["a3.bottom", [224, 58], [292, 58]], "danger"), light("f", "danger"), fade("a3")),
      beat("Entraron tres y salieron dos, sin cambios.", keep("b1 b2"))
    ]
  },
  "reduce-fold": {
    label: "Diagrama: un acumulado empieza en 0 y recibe 4, 5 y 2, uno por vez: 4, 9 y 11",
    draws: ["reducir"],
    boxes: { ...row("a", [70, 20, 52, 38, 12], ["4", "5", "2"]), acc: [110, 104, 100, 56, "acumulado", "t:=0"] },
    note: "muchos valores se vuelven uno",
    beats: [
      beat("Una lista y un acumulado que arranca en 0.", show("a1 a2 a3"), show("acc", "primaryBright")),
      beat("Entra el 4: 0 + 4 = 4.", send("4", ["a1.bottom", "acc.top"]), fade("a1"), set("t", "4", "accent")),
      beat("Entra el 5: 4 + 5 = 9.", send("5", ["a2.bottom", "acc.top"]), fade("a2"), set("t", "9", "accent")),
      beat("Entra el 2: 9 + 2 = 11.", send("2", ["a3.bottom", "acc.top"]), fade("a3"), set("t", "11", "success")),
      beat("No queda ninguno: el resultado es 11.", keep("acc"))
    ]
  },
  "compose-pipe": {
    label: "Diagrama: el 100 entra en descuento y sale 80; el 80 entra en envio y sale 95; las dos juntas forman una función nueva",
    draws: ["componer-funciones"],
    boxes: { all: [62, 34, 196, 100, "precioFinal", "", "", "", ""], f: [74, 74, 78, 42, "descuento"], g: [184, 74, 62, 42, "envio"] },
    note: "la salida de una es la entrada de la otra",
    beats: [
      beat("Dos funciones chicas.", show("f g")),
      beat("Entra 100 en la primera y sale 80.", send("100", [[30, 95], "f.left"]), light("f")),
      beat("El 80 entra en la segunda.", send("80", ["f.right", "g.left"], "warning"), light("g", "warning")),
      beat("Y sale 95.", send("95", ["g.right", [290, 95]], "success", true)),
      beat("Unidas, son una función nueva: precioFinal.", show("all", "primaryBright"))
    ]
  },
  "head-tail": {
    label: "Diagrama: la lista 4, 7, 2 se parte en su primero, 4, y el resto, 7 y 2; el resto es otra lista, más corta",
    draws: ["primero-resto"],
    boxes: { ...row("a", [70, 16, 52, 38, 12], ["w1:=4", "w2:=7", "w3:=2"]), h: [34, 110, 64, 46, "k:="], t: [150, 110, 142, 46, "", ""], ...row("r", [160, 116, 52, 34, 18], ["x1:=", "x2:="]) },
    free: { ph: ["primero", 66, 100], pt: ["resto", 221, 100] },
    note: "el resto es una lista más corta",
    beats: [
      beat("Una lista de tres.", show("a1 a2 a3")),
      beat("Se separa el primero: 4.", write("ph", "textMuted"), show("h", "accent"), together(set("w1", ""), send("4", ["a1.center", "h.right"])), set("k", "4", "accent")),
      beat("Lo demás es el resto: otra lista.", write("pt", "textMuted"), show("t", "warning"), show("r1 r2"), together(set("w2", ""), set("w3", ""), send("7", ["a2.center", "r1.center"], "warning"), send("2", ["a3.center", "r2.center"], "warning")), together(set("x1", "7"), set("x2", "2"))),
      beat("Con el resto se puede hacer lo mismo.", light("t", "warning"))
    ]
  },
  "maybe-value": {
    label: "Diagrama: una búsqueda responde un valor si encuentra, y si no encuentra responde NADA, que se cambia por un valor de reserva",
    draws: ["posible-valor", "valor-defecto"],
    boxes: { q: [14, 70, 80, 46, "buscar"], y: [142, 20, 76, 42, "foto"], n: [142, 124, 76, 42, "NADA"], d: [246, 124, 68, 42, "silueta"] },
    free: { ty: ["está", 106, 40], tn: ["no está", 92, 168] },
    beats: [
      beat("Una búsqueda puede terminar de dos maneras.", show("q", "primaryBright")),
      beat("Si está, responde el valor.", link("q.top", "y.left", "success"), write("ty", "success"), show("y", "success")),
      beat("Si no está, responde NADA.", link("q.bottom", "n.left", "danger"), write("tn", "danger"), show("n", "danger")),
      beat("NADA se cambia por un valor de reserva.", link("n.right", "d.left", "warning"), show("d", "warning")),
      beat("El programa sigue por cualquiera de los dos.", keep("y", "success"), keep("d", "warning"))
    ]
  },
  "two-tracks": {
    label: "Diagrama: un dato pasa por leer, validar y guardar; si falla en validar, salta a la vía de error y no pasa por guardar",
    draws: ["encadenar-fallos", "resultado-o-error"],
    boxes: { ...row("s", [24, 30, 78, 42, 19], ["leer", "validar", "guardar"]), e: [121, 126, 175, 38, "vía de error"] },
    beats: [
      beat("Tres pasos, uno detrás del otro.", show("s1 s2 s3"), link("s1.right", "s2.left"), link("s2.right", "s3.left")),
      beat("Si todo va bien, se recorren los tres.", light("s1", "success"), light("s2", "success"), light("s3", "success")),
      beat("Otro dato falla al validar.", light("s1", "success"), light("s2", "danger")),
      beat("Salta a la otra vía, sin pasar por guardar.", show("e", "danger"), link("s2.bottom", [160, 122], "danger"), fade("s3")),
      beat("El error llega entero al final.", keep("e", "danger"))
    ]
  },
  "lazy-take": {
    label: "Diagrama: hay cinco cálculos posibles y se piden dos resultados; solo se hacen los dos primeros y los demás quedan sin hacer",
    draws: ["evaluacion-perezosa"],
    boxes: { ...row("c", [20, 30, 52, 40, 5], ["w1:=¿?", "w2:=¿?", "w3:=¿?", "w4:=¿?", "w5:=¿?"]), ask: [104, 118, 112, 42, "necesito 2"] },
    note: "lo que nadie pide no se calcula",
    beats: [
      beat("Cinco cálculos anotados, ninguno hecho.", show("c1 c2 c3 c4 c5")),
      beat("Alguien necesita solo dos.", show("ask", "warning")),
      beat("Se hace el primero.", light("c1"), set("w1", "9", "success")),
      beat("Y el segundo. Con eso alcanza.", light("c2"), set("w2", "16", "success")),
      beat("Los otros tres no se hicieron nunca.", fade("c3 c4 c5", 0.35), keep("c1 c2"))
    ]
  },
  "parallel-split": {
    label: "Diagrama: una lista de cuatro pedidos se reparte entre dos trabajadores que calculan a la vez, y los resultados se juntan",
    draws: ["paralelo"],
    boxes: { l: [10, 68, 76, 50, "4 pedidos"], a: [122, 18, 82, 46, "A", "ta:="], b: [122, 122, 82, 46, "B", "tb:="], r: [240, 68, 70, 50, "total", "tr:="] },
    note: "sin datos compartidos no se molestan",
    beats: [
      beat("Cuatro pedidos y dos que calculan.", show("l a b")),
      beat("Cada uno recibe la mitad.", together(send("2", ["l.top", "a.left"]), send("2", ["l.bottom", "b.left"], "warning"))),
      beat("Trabajan al mismo tiempo.", together(light("a"), light("b", "warning")), together(set("ta", "30", "accent"), set("tb", "50", "warning"))),
      beat("Los resultados se juntan: 80.", show("r"), together(send("30", ["a.right", "r.top"]), send("50", ["b.right", "r.bottom"], "warning")), set("tr", "80", "success"), keep("r"))
    ]
  }
} satisfies Record<string, Scene>;
