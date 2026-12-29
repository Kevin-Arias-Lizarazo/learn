import { beat, fade, keep, light, link, row, send, set, show, together, write, type Scene } from "./scene";

/** Requirements and processes section. */
export const REQUIREMENT_SCENES = {
  "need-to-feature": {
    label: "Diagrama: una necesidad, llego y no hay turnos, se convierte en un requerimiento, reservar antes, y después en una parte del programa, el botón reservar",
    draws: ["requerimiento", "feature"],
    boxes: {
      n: [10, 60, 88, 62, "necesidad", "llego y no", "hay turnos"],
      r: [116, 60, 88, 62, "requerimiento", "reservar", "antes de ir"],
      f: [222, 60, 88, 62, "feature", "botón", "Reservar"]
    },
    note: "primero la necesidad, después el botón",
    beats: [
      beat("Todo empieza con una necesidad de alguien.", show("n", "warning")),
      beat("De ahí sale lo que el sistema tiene que permitir.", light("n", "warning"), link("n.right", "r.left"), show("r", "accent")),
      beat("Y de ahí, la parte del programa que lo resuelve.", light("r"), link("r.right", "f.left", "success"), show("f", "success")),
      beat("Si el botón no ayuda a la necesidad, sobra.", keep("n", "warning"), keep("f"))
    ]
  },
  "five-whys": {
    label: "Diagrama: el pedido es una impresora más rápida; preguntando por qué cuatro veces se llega a la causa: el formulario pide datos que ya están cargados",
    draws: ["cinco-porques"],
    boxes: {
      a: [56, 4, 194, 30, "impresora más rápida"],
      b: [56, 40, 194, 30, "se junta mucha gente"],
      c: [56, 76, 194, 30, "cada trámite tarda"],
      d: [56, 112, 194, 30, "llenan tres hojas"],
      e: [56, 148, 194, 30, "piden datos repetidos"]
    },
    free: { q1: ["¿por qué?", 286, 40], q2: ["¿por qué?", 286, 76], q3: ["¿por qué?", 286, 112], q4: ["¿por qué?", 286, 148] },
    beats: [
      beat("El pedido: una impresora más rápida.", show("a", "warning")),
      beat("¿Por qué? Se junta gente en el mostrador.", write("q1", "accent"), show("b")),
      beat("¿Por qué? Cada trámite tarda.", write("q2", "accent"), show("c")),
      beat("¿Por qué? Hay que llenar tres hojas.", write("q3", "accent"), show("d")),
      beat("¿Por qué? Piden datos que ya tienen.", write("q4", "accent"), show("e", "success"), keep("e"))
    ]
  },
  "vague-to-clear": {
    label: "Diagrama: el requerimiento debe ser rápido se cambia por la lista aparece en menos de 2 segundos, que se puede comprobar",
    draws: ["ambiguedad", "medible"],
    boxes: { v: [40, 20, 240, 44, "t:=\"tiene que ser rápido\""], a: [40, 104, 74, 44, "Ana", "x:="], b: [123, 104, 74, 44, "Leo", "y:="], c: [206, 104, 74, 44, "Sol", "z:="] },
    note: "un número se puede comprobar",
    beats: [
      beat("Una frase que parece clara.", show("v", "warning")),
      beat("Cada persona entiende otra cosa.", show("a b c"), together(set("x", "1 s", "danger"), set("y", "10 s", "danger"), set("z", "1 min", "danger"))),
      beat("Se escribe con un número.", light("v", "success"), set("t", "la lista sale en 2 s o menos", "success")),
      beat("Ahora los tres entienden lo mismo.", together(set("x", "2 s", "success"), set("y", "2 s", "success"), set("z", "2 s", "success")), keep("a b c"))
    ]
  },
  "story-card": {
    label: "Diagrama: una tarjeta de historia se completa en tres partes: como paciente, quiero cancelar un turno, para que lo use otra persona",
    draws: ["historia-usuario"],
    boxes: { k: [50, 10, 220, 152, "", ""], w: [64, 24, 192, 36, "x:="], q: [64, 68, 192, 36, "y:="], p: [64, 112, 192, 36, "z:="] },
    beats: [
      beat("Una tarjeta con tres huecos.", show("k", "primaryBright"), show("w q p")),
      beat("Quién lo necesita.", light("w"), set("x", "Como paciente", "accent")),
      beat("Qué quiere hacer.", light("q", "warning"), set("y", "quiero cancelar un turno", "warning")),
      beat("Para qué le sirve.", light("p", "success"), set("z", "para que lo use otro", "success")),
      beat("Una persona, una acción y un motivo.", keep("k", "primaryBright"))
    ]
  },
  "given-when-then": {
    label: "Diagrama: dado un saldo de 100, cuando retiran 30, entonces quedan 70",
    draws: ["dado-cuando-entonces"],
    boxes: { g: [12, 40, 88, 60, "Dado", "saldo 100"], w: [116, 40, 88, 60, "Cuando", "retira 30"], t: [220, 40, 88, 60, "Entonces", "r:="] },
    note: "un ejemplo que se puede probar",
    beats: [
      beat("Dado: cómo está todo al empezar.", show("g")),
      beat("Cuando: lo que pasa.", show("w", "warning"), link("g.right", "w.left")),
      beat("Entonces: lo que se espera ver.", show("t", "success"), link("w.right", "t.left", "success"), set("r", "saldo 70", "success")),
      beat("Cualquiera puede comprobarlo.", keep("t"))
    ]
  },
  "process-shapes": {
    label: "Diagrama: un óvalo dice llega el pedido, un rectángulo dice preparar, un rombo pregunta si está completo y otro óvalo dice entregado; si no está completo se vuelve a preparar",
    draws: ["simbolos-mapa"],
    boxes: { a: [8, 64, 70, 40, "llega"], b: [98, 64, 70, 40, "preparar"], c: [186, 44, 80, 80, "¿completo?"], d: [216, 146, 96, 32, "entregado"] },
    shapes: { a: "oval", c: "diamond", d: "oval" },
    free: { y: ["sí", 244, 139], n: ["no", 160, 22] },
    beats: [
      beat("Óvalo: acá empieza.", show("a", "accent")),
      beat("Rectángulo: un paso, con su verbo.", link("a.right", "b.left"), show("b")),
      beat("Rombo: una pregunta que abre caminos.", link("b.right", "c.left"), show("c", "warning")),
      beat("Si no, se vuelve al paso anterior.", write("n", "danger"), link([226, 40], [226, 28], "danger", false), link([226, 28], [133, 28], "danger", false), link([133, 28], "b.top", "danger")),
      beat("Si sí, se llega al final: otro óvalo.", write("y", "success"), link("c.bottom", [226, 143], "success"), show("d", "success"))
    ]
  },
  "priority-groups": {
    label: "Diagrama: pedidos de una app de taxis se reparten en cuatro grupos: imprescindible, importante, deseable y esta vez no",
    draws: ["moscow"],
    boxes: { p: [104, 6, 112, 32, "x:="], a: [4, 98, 84, 64, "imprescindible", "v1:="], b: [92, 98, 72, 64, "importante", "v2:="], c: [168, 98, 70, 64, "deseable", "v3:="], d: [242, 98, 74, 64, "esta vez no", "v4:="] },
    note: "la pregunta: si falta esto, ¿salimos igual?",
    beats: [
      beat("Cuatro grupos para repartir pedidos.", show("a b c d"), show("p", "primaryBright")),
      beat("Decir dónde te buscan: sin eso no hay taxi.", set("x", "origen", "success"), link("p.left", "a.top", "success"), set("v1", "origen", "success")),
      beat("Pagar en la app: duele no tenerlo, pero se sale.", set("x", "pago", "accent"), link([140, 42], "b.top"), set("v2", "pago", "accent")),
      beat("Elegir la música suma. Compartir, otra vez será.", set("x", "música", "warning"), link([180, 42], "c.top", "warning"), set("v3", "música", "warning"), set("x", "compartir", "textMuted"), link("p.right", "d.top", "textMuted"), set("v4", "compartir", "textMuted")),
      beat("Se empieza por el primer grupo.", keep("a"))
    ]
  },
  "happy-and-other": {
    label: "Diagrama: el camino principal va de elegir a pagar y a retirar; si la tarjeta falla se sale por otro camino que ofrece otro medio y vuelve a pagar",
    draws: ["camino-principal", "camino-alternativo"],
    boxes: { ...row("s", [16, 30, 82, 44, 21], ["elegir", "pagar", "retirar"]), o: [119, 122, 82, 44, "otro medio"] },
    free: { no: ["falla", 134, 102] },
    beats: [
      beat("El camino principal: todo sale bien.", show("s1 s2 s3"), link("s1.right", "s2.left", "success"), link("s2.right", "s3.left", "success")),
      beat("Pero la tarjeta puede fallar.", light("s2", "danger"), write("no", "danger")),
      beat("Ese caso necesita su propio camino.", link([152, 78], [152, 118], "danger"), show("o", "warning")),
      beat("Se ofrece otro medio y se vuelve a pagar.", link([168, 118], [168, 78], "warning"), light("s2", "warning")),
      beat("Los dos caminos llegan a buen puerto.", keep("s3"))
    ]
  },
  "swim-lanes": {
    label: "Diagrama: un mapa con dos carriles; la clienta pide, la cocina prepara y la clienta retira",
    draws: ["carriles"],
    boxes: { la: [8, 12, 304, 72], lb: [8, 96, 304, 72], ha: [14, 22, 60, 52, "clienta"], hb: [14, 106, 60, 52, "cocina"], p: [82, 28, 76, 40, "pide"], c: [150, 112, 76, 40, "prepara"], r: [226, 28, 76, 40, "retira"] },
    beats: [
      beat("Cada carril es de alguien.", show("la lb ha hb")),
      beat("Arriba, la clienta: hace el pedido.", show("p", "accent")),
      beat("El trabajo pasa a la cocina.", link("p.bottom", "c.left", "warning"), show("c", "warning")),
      beat("Y vuelve a la clienta, que retira.", link("c.right", "r.bottom", "success"), show("r", "success")),
      beat("Donde cambia de carril suele haber esperas.", keep("c", "warning"))
    ]
  },
  "bottleneck": {
    label: "Diagrama: tres pasos en fila atienden 30, 10 y 25 por hora; el del medio frena a todos y el total es 10 por hora",
    draws: ["cuello-botella"],
    boxes: { ...row("s", [16, 50, 84, 60, 18], [["anotar", "30 / hora"], ["revisar", "m:=10 / hora"], ["entregar", "25 / hora"]]), t: [118, 134, 84, 38, "t:="] },
    beats: [
      beat("Tres pasos, cada uno con su ritmo.", show("s1 s2 s3"), link("s1.right", "s2.left"), link("s2.right", "s3.left")),
      beat("El del medio es el más lento.", light("s2", "danger")),
      beat("Por hora solo salen 10, aunque los otros puedan más.", show("t"), set("t", "salen 10", "danger")),
      beat("Mejorar ese paso mejora todo.", light("s2", "success"), set("m", "20 / hora", "success"), set("t", "salen 20", "success"), keep("t"))
    ]
  },
  "as-is-to-be": {
    label: "Diagrama: hoy el trámite tiene cuatro pasos, con dos esperas; el nuevo queda en dos pasos",
    draws: ["proceso-actual-futuro"],
    boxes: { ...row("a", [62, 30, 56, 38, 6], ["pedir", "esperar", "firmar", "esperar"]), ...row("b", [62, 110, 86, 38, 12], ["pedir online", "firmar"]) },
    free: { h: ["hoy", 32, 53], m: ["mañana", 32, 133] },
    note: "primero se dibuja lo que pasa de verdad",
    beats: [
      beat("Así es hoy, tal como pasa.", write("h", "textMuted"), show("a1 a2 a3 a4")),
      beat("Dos pasos son solo esperar.", light("a2 a4", "danger")),
      beat("Se dibuja cómo debería ser.", write("m", "textMuted"), show("b1 b2", "success")),
      beat("La diferencia entre los dos es el trabajo a hacer.", fade("a2 a4"), keep("b1 b2"))
    ]
  },
  "one-to-many": {
    label: "Diagrama: una clienta tiene tres pedidos; cada pedido es de una sola clienta",
    draws: ["relacion-datos", "entidad"],
    boxes: { c: [16, 66, 96, 56, "clienta", "Ana"], p1: [208, 12, 96, 44, "pedido 1", "pizza"], p2: [208, 72, 96, 44, "pedido 2", "sopa"], p3: [208, 132, 96, 44, "pedido 3", "pan"] },
    beats: [
      beat("Una clienta.", show("c", "primaryBright")),
      beat("Hace un pedido.", show("p1"), link("c.right", "p1.left")),
      beat("Y después otros dos.", show("p2 p3"), together(link("c.right", "p2.left"), link("c.right", "p3.left"))),
      beat("Una clienta, muchos pedidos.", light("p1 p2 p3")),
      beat("Pero cada pedido es de una sola clienta.", keep("c", "primaryBright"))
    ]
  },
  "order-states": {
    label: "Diagrama: un pedido pasa de creado a pagado y a enviado; desde creado se puede cancelar, pero desde enviado no",
    draws: ["estados"],
    boxes: { ...row("s", [16, 36, 82, 44, 21], ["creado", "pagado", "enviado"]), x: [16, 122, 82, 44, "cancelado"] },
    note: "no todo cambio está permitido",
    beats: [
      beat("Un pedido recién hecho está creado.", show("s1", "accent")),
      beat("Al pagar pasa a pagado.", link("s1.right", "s2.left"), show("s2", "accent")),
      beat("Al despacharlo, a enviado.", link("s2.right", "s3.left"), show("s3", "success")),
      beat("Antes de pagar se puede cancelar.", link("s1.bottom", "x.top", "danger"), show("x", "danger")),
      beat("De enviado no se vuelve a creado.", keep("s3"))
    ]
  },
  "value-effort": {
    label: "Diagrama: un cuadro con valor y esfuerzo; avisar por mensaje da mucho valor con poco esfuerzo y va primero",
    draws: ["valor-esfuerzo"],
    boxes: { q1: [72, 14, 112, 64, "?hacer ya", "a:="], q2: [192, 14, 112, 64, "?planificar", "b:="], q3: [72, 86, 112, 64, "?si sobra tiempo", "c:="], q4: [192, 86, 112, 64, "?no hacer", "d:="] },
    free: { v1: ["mucho", 38, 44], v2: ["valor", 38, 58], v3: ["poco", 38, 116], v4: ["valor", 38, 130], e1: ["poco esfuerzo", 128, 164], e2: ["mucho esfuerzo", 248, 164] },
    beats: [
      beat("Dos preguntas: cuánto sirve y cuánto cuesta.", show("q1 q2 q3 q4"), write("v1 v2 v3 v4 e1 e2", "textMuted")),
      beat("Avisar por mensaje: sirve mucho y cuesta poco.", set("a", "avisos", "success"), light("q1", "success")),
      beat("Pagar desde la app: sirve mucho y cuesta mucho.", set("b", "pagos", "warning"), light("q2", "warning")),
      beat("Otro color de fondo: cuesta poco y sirve poco.", set("c", "colores", "textMuted"), set("d", "juegos", "danger")),
      beat("Se empieza por arriba a la izquierda.", write("q1.1 q2.1 q3.1 q4.1"), keep("q1"))
    ]
  },
  "minimum-slice": {
    label: "Diagrama: un pedido grande tiene cinco partes; la primera versión lleva solo tres, que ya permiten usarlo de punta a punta",
    draws: ["producto-minimo"],
    boxes: { v: [14, 14, 178, 74, "", "", ""], ...row("a", [22, 32, 48, 42, 9], ["elegir", "pagar", "recibir"]), ...row("b", [204, 32, 48, 42, 8], ["puntos", "regalo"]), u: [58, 118, 90, 44, "personas", "usándolo"] },
    note: "chico, pero sirve de verdad",
    beats: [
      beat("Un pedido grande, en cinco partes.", show("a1 a2 a3 b1 b2")),
      beat("¿Cuáles hacen falta para comprar algo?", light("a1 a2 a3", "warning")),
      beat("Esas tres son la primera versión.", show("v", "success"), fade("b1 b2", 0.35)),
      beat("Alguien ya puede usarla.", link("v.bottom", "u.top", "success"), show("u", "success")),
      beat("Lo demás se decide con lo que aprendas.", keep("v"))
    ]
  },
  "trace-links": {
    label: "Diagrama: cada requerimiento se une a la parte que lo cumple y a su prueba; el tercero no tiene prueba y queda a la vista",
    draws: ["trazabilidad"],
    boxes: {
      r1: [12, 20, 84, 38, "reservar"], r2: [12, 74, 84, 38, "cancelar"], r3: [12, 128, 84, 38, "avisar"],
      f1: [124, 20, 84, 38, "pantalla 1"], f2: [124, 74, 84, 38, "pantalla 2"], f3: [124, 128, 84, 38, "mensajes"],
      t1: [236, 20, 72, 38, "prueba"], t2: [236, 74, 72, 38, "prueba"], t3: [236, 128, 72, 38, "h:=¿?"]
    },
    beats: [
      beat("Tres requerimientos.", show("r1 r2 r3")),
      beat("Cada uno, unido a lo que lo cumple.", show("f1 f2 f3"), together(link("r1.right", "f1.left"), link("r2.right", "f2.left"), link("r3.right", "f3.left"))),
      beat("Y a la prueba que lo comprueba.", show("t1 t2"), together(link("f1.right", "t1.left", "success"), link("f2.right", "t2.left", "success"))),
      beat("El tercero no tiene prueba: se ve enseguida.", show("t3", "danger"), light("t3", "danger"), keep("t3", "danger"))
    ]
  }
} satisfies Record<string, Scene>;
