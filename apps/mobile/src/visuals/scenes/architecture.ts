import { beat, fade, keep, light, link, row, send, set, show, together, write, type Scene } from "./scene";

/** Architecture section. */
export const ARCHITECTURE_SCENES = {
  "quality-tradeoff": {
    label: "Diagrama: guardar dos copias de los datos hace la lectura más rápida y la caída menos grave, pero sube el costo y obliga a mantenerlas iguales",
    draws: ["compromiso", "atributos-calidad"],
    boxes: {
      d: [100, 6, 120, 38, "guardar 2 copias"],
      a: [10, 72, 142, 38, "leer", "a:="],
      b: [10, 122, 142, 38, "si uno se cae", "b:="],
      c: [168, 72, 142, 38, "costo", "c:="],
      e: [168, 122, 142, 38, "mantener iguales", "e:="]
    },
    note: "toda decisión da algo y quita algo",
    beats: [
      beat("Una decisión: tener dos copias de los datos.", show("d", "primaryBright")),
      beat("¿Qué se gana?", show("a b"), together(set("a", "más rápido", "success"), set("b", "sigue andando", "success"))),
      beat("¿Y qué se paga?", show("c e"), together(set("c", "sube", "danger"), set("e", "más trabajo", "danger"))),
      beat("No hay opción gratis: se elige qué importa más.", keep("d", "primaryBright"))
    ]
  },
  "coupling-change": {
    label: "Diagrama: con módulos muy unidos, un cambio en precios obliga a tocar carrito, ticket e informes; con una puerta en el medio, el cambio queda adentro",
    draws: ["acoplamiento", "modulo"],
    boxes: { p: [14, 66, 84, 50, "precios"], g: [122, 66, 70, 50, "puerta"], a: [222, 10, 88, 40, "carrito"], b: [222, 71, 88, 40, "ticket"], c: [222, 132, 88, 40, "informes"] },
    beats: [
      beat("Tres módulos usan precios.", show("p", "primaryBright"), show("a b c"), together(link("a.left", "p.top"), link("b.left", "p.right"), link("c.left", "p.bottom"))),
      beat("Precios cambia por dentro, y los tres se rompen.", light("p", "warning"), light("a b c", "danger")),
      beat("Se pone una puerta: lo único que ven.", fade("a.left>p.top b.left>p.right c.left>p.bottom", 0), show("g", "success"), link("g.left", "p.right", "success"), together(link("a.left", "g.top", "success"), link("b.left", "g.right", "success"), link("c.left", "g.bottom", "success"))),
      beat("Precios vuelve a cambiar.", light("p", "warning")),
      beat("La puerta sigue igual: nadie más se entera.", keep("g"))
    ]
  },
  "dependency-cycle": {
    label: "Diagrama: ventas usa a stock, stock usa a compras y compras usa a ventas; al sacar lo común a un cuarto módulo la vuelta se corta",
    draws: ["ciclo-dependencias"],
    boxes: { v: [116, 6, 88, 38, "ventas"], s: [222, 76, 88, 38, "stock"], c: [10, 76, 88, 38, "compras"], p: [116, 140, 88, 38, "productos"] },
    beats: [
      beat("Tres módulos que se usan.", show("v s c"), link("v.right", "s.top"), link("s.left", "c.right")),
      beat("Compras usa a ventas: volvimos al principio.", link("c.top", "v.left", "danger")),
      beat("Tocar uno puede romper a los tres.", light("v s c", "danger")),
      beat("Lo que comparten se saca a otro módulo.", show("p", "success"), fade("c.top>v.left", 0), together(link("c.bottom", "p.left", "success"), link("s.bottom", "p.right", "success"))),
      beat("Ya no hay vuelta: las flechas terminan.", keep("p"))
    ]
  },
  "layers-call": {
    label: "Diagrama: un pedido baja de la pantalla a las reglas y de las reglas a los datos, y la respuesta sube por el mismo camino",
    draws: ["capas", "tres-capas"],
    boxes: { a: [80, 4, 160, 30, "pantalla"], b: [80, 80, 160, 30, "reglas"], c: [80, 156, 160, 30, "datos"] },
    beats: [
      beat("Tres capas, una sobre otra.", show("a b c")),
      beat("La pantalla le pide a las reglas.", light("a"), send("¿saldo?", [[118, 48], [118, 66]])),
      beat("Las reglas le piden a los datos.", light("b", "warning"), send("cuenta 7", [[118, 124], [118, 142]], "warning")),
      beat("La respuesta sube por el mismo camino.", light("c", "success"), send("500", [[202, 142], [202, 124]], "success"), send("$ 500", [[202, 66], [202, 48]], "success")),
      beat("La pantalla nunca habló con los datos.", keep("a", "accent"), keep("c"))
    ]
  },
  "layer-swap": {
    label: "Diagrama: la capa de datos pasa de archivo a base de datos; la capa de reglas y la pantalla siguen iguales",
    draws: ["cambio-capa", "capas"],
    boxes: { a: [80, 8, 160, 40, "pantalla"], b: [80, 72, 160, 40, "reglas"], c: [80, 136, 160, 40, "w:=archivo"] },
    beats: [
      beat("Hoy los datos están en un archivo.", show("a b c"), link("a.bottom", "b.top"), link("b.bottom", "c.top")),
      beat("El archivo quedó chico.", light("c", "danger")),
      beat("Se cambia solo esa capa.", set("w", "base de datos", "success"), light("c", "success")),
      beat("Las otras dos no se tocaron.", keep("a b", "accent"))
    ]
  },
  "invert-dependency": {
    label: "Diagrama: primero Pedidos depende de la base de datos; después los dos dependen de un contrato llamado Guardador, y la base se puede cambiar por otra",
    draws: ["invertir-dependencia", "contrato"],
    boxes: { p: [16, 20, 96, 46, "Pedidos"], m: [208, 20, 96, 46, "la base"], k: [104, 118, 112, 46, "CONTRATO", "Guardador"] },
    beats: [
      beat("Pedidos usa directamente la base.", show("p m"), link("p.right", "m.left", "danger")),
      beat("Si la base cambia, Pedidos se rompe.", light("m", "danger"), light("p", "danger")),
      beat("Aparece un contrato: qué hace falta guardar.", fade("p.right>m.left", 0), show("k", "primaryBright")),
      beat("Pedidos conoce solo el contrato.", link("p.bottom", "k.left")),
      beat("Y es la base quien tiene que cumplirlo.", link("m.bottom", "k.right", "success"), keep("k", "primaryBright"))
    ]
  },
  "ports-adapters": {
    label: "Diagrama: el centro con las reglas tiene enchufes; de un lado se conectan la web o el celular, del otro la base de datos o la memoria para pruebas",
    draws: ["puertos-adaptadores"],
    boxes: { c: [112, 48, 96, 92, "reglas", "", ""], w: [10, 34, 74, 38, "web"], m: [10, 116, 74, 38, "celular"], d: [236, 34, 74, 38, "base"], t: [236, 116, 74, 38, "memoria"] },
    note: "se cambia lo de afuera sin tocar el centro",
    beats: [
      beat("En el centro, las reglas del negocio.", show("c", "primaryBright")),
      beat("A un lado, quienes piden cosas.", show("w m"), together(link("w.right", [108, 72]), link("m.right", [108, 116]))),
      beat("Al otro, lo que el centro necesita.", show("d", "success"), link("d.left", [212, 72], "success")),
      beat("Para probar se enchufa memoria en vez de base.", show("t", "warning"), fade("d", 0.3), link("t.left", [212, 116], "warning"), keep("t", "warning"))
    ]
  },
  "client-server": {
    label: "Diagrama: el celular manda un pedido al servidor, el servidor consulta sus datos y devuelve una respuesta",
    draws: ["cliente-servidor", "pedido-respuesta"],
    boxes: { c: [12, 60, 84, 60, "cliente", "v:="], s: [184, 60, 84, 60, "servidor", "r:="] },
    beats: [
      beat("El celular es el cliente. Lejos, el servidor.", show("c", "accent"), show("s", "primaryBright")),
      beat("El cliente manda un pedido.", send("¿turnos?", [[56, 34], [224, 34]])),
      beat("El servidor lo atiende con sus datos.", light("s", "warning"), set("r", "buscando", "warning")),
      beat("Y manda una respuesta.", set("r", "listo", "success"), send("3 turnos", [[224, 146], [56, 146]], "success"), set("v", "3 turnos", "success")),
      beat("Siempre empieza el cliente.", keep("c", "accent"))
    ]
  },
  "keys-link": {
    label: "Diagrama: la tabla clientes tiene número 7, Ana; en la tabla pedidos hay dos filas con cliente 7, que llevan a Ana sin repetir sus datos",
    draws: ["clave-primaria", "clave-foranea"],
    boxes: {
      t1: [10, 24, 124, 32, "clientes: nro, nombre"], a: [10, 62, 124, 30, "7, Ana"], b: [10, 98, 124, 30, "8, Leo"],
      t2: [186, 24, 124, 32, "pedidos: nro, cliente"], x: [186, 62, 124, 30, "101, 7"], y: [186, 98, 124, 30, "102, 7"], z: [186, 134, 124, 30, "103, 8"]
    },
    note: "el número une las tablas sin repetir datos",
    beats: [
      beat("Cada cliente tiene un número único.", show("t1", "primaryBright"), show("a b")),
      beat("El pedido guarda solo ese número.", show("t2", "primaryBright"), show("x y z")),
      beat("¿De quién es el 101? Del cliente 7.", light("x", "warning"), link("x.left", "a.right", "warning")),
      beat("El 102 también. Ana está escrita una sola vez.", light("y", "warning"), link("y.left", "a.right", "warning"), keep("a"))
    ]
  },
  "transaction-undo": {
    label: "Diagrama: se sacan 30 de la cuenta A, falla antes de sumarlos a la B, y todo vuelve a como estaba: A con 100 y B con 50",
    draws: ["transaccion"],
    boxes: { a: [40, 50, 90, 60, "cuenta A", "x:=100"], b: [190, 50, 90, 60, "cuenta B", "y:=50"], t: [104, 130, 112, 36, "e:=empieza"] },
    beats: [
      beat("Hay que pasar 30 de A a B.", show("a b"), show("t", "primaryBright")),
      beat("Primer paso: se restan de A.", set("x", "70", "warning"), light("a", "warning")),
      beat("Falla antes de llegar a B.", send("30", ["a.right", [160, 80]], "danger"), light("b", "danger"), set("e", "falló", "danger")),
      beat("Se deshace todo: A vuelve a 100.", set("e", "se deshace", "warning"), set("x", "100", "success"), light("a", "success")),
      beat("O pasan las dos cosas, o ninguna.", keep("a b"))
    ]
  },
  "cache-hit": {
    label: "Diagrama: la primera vez la caché no tiene el dato y hay que ir a la base, que tarda; la segunda vez responde la caché, enseguida",
    draws: ["cache"],
    boxes: { p: [10, 64, 74, 50, "programa"], c: [128, 64, 74, 50, "caché", "k:=vacía"], b: [240, 64, 70, 50, "base"] },
    beats: [
      beat("Una memoria rápida delante de la base.", show("p c b")),
      beat("Primer pedido: la caché no lo tiene.", send("clima", ["p.right", "c.left"]), light("c", "danger")),
      beat("Se va hasta la base y se guarda una copia.", send("clima", ["c.right", "b.left"], "warning"), send("21°", ["b.left", "c.right"], "warning"), set("k", "21°", "success")),
      beat("Segundo pedido: responde la caché.", send("clima", ["p.right", "c.left"]), light("c", "success"), send("21°", ["c.left", "p.right"], "success")),
      beat("La base ni se enteró.", fade("b", 0.35), keep("c"))
    ]
  },
  "monolith-split": {
    label: "Diagrama: un programa con ventas, stock y envíos juntos; stock se separa en su propio servicio y ahora se comunican por la red",
    draws: ["microservicios", "monolito"],
    boxes: { big: [12, 24, 150, 132, "un solo programa", "", "", "", "", "", ""], v: [28, 58, 118, 26, "ventas"], s: [28, 90, 118, 26, "x:=stock"], e: [28, 122, 118, 26, "envíos"], o: [226, 78, 84, 50, "servicio", "y:="] },
    note: "se gana independencia y se paga con la red",
    beats: [
      beat("Tres módulos en un mismo programa.", show("big", "primaryBright"), show("v s e")),
      beat("Stock recibe muchísimo trabajo.", light("s", "danger")),
      beat("Se lo lleva a un programa propio.", show("o", "success"), together(set("x", ""), send("stock", ["s.center", "o.left"], "warning")), set("y", "stock", "success")),
      beat("Ahora se hablan por la red.", fade("s", 0.2), link("big.right", "o.left", "warning"), keep("o"))
    ]
  },
  "message-queue": {
    label: "Diagrama: la tienda deja tres pedidos en una cola y sigue; el que manda correos los toma de a uno, a su ritmo",
    draws: ["cola-mensajes"],
    boxes: { t: [8, 64, 66, 50, "tienda"], ...row("q", [100, 70, 38, 38, 5], ["a:=", "b:=", "c:="]), w: [250, 64, 64, 50, "correos"] },
    note: "nadie espera a nadie",
    beats: [
      beat("Una cola entre la tienda y los correos.", show("t q1 q2 q3 w")),
      beat("La tienda deja avisos y sigue vendiendo.", light("t"), set("c", "1", "accent"), set("b", "2", "accent"), set("a", "3", "accent")),
      beat("El de correos toma el primero.", together(set("c", ""), send("1", ["q3.center", "w.left"], "success")), light("w", "success")),
      beat("Y sigue con los otros, a su ritmo.", together(set("b", ""), send("2", ["q2.top", "w.top"], "success")), together(set("a", ""), send("3", ["q1.top", "w.top"], "success")), light("w", "success")),
      beat("Si se cae un rato, los avisos esperan.", keep("q1 q2 q3", "accent"))
    ]
  },
  "publish-subscribe": {
    label: "Diagrama: ventas publica se vendió algo; stock, correos e informes, que estaban suscriptos, reciben cada uno su copia",
    draws: ["publicar-suscribir"],
    boxes: { v: [8, 66, 76, 50, "ventas"], c: [116, 66, 76, 50, "canal"], s: [234, 10, 78, 40, "stock"], m: [234, 71, 78, 40, "correos"], i: [234, 132, 78, 40, "informes"] },
    beats: [
      beat("Tres se suscriben a un canal.", show("c", "primaryBright"), show("s m i"), together(link("c.top", "s.left"), link("c.right", "m.left"), link("c.bottom", "i.left"))),
      beat("Ventas publica un aviso. No sabe quién escucha.", show("v"), link("v.right", "c.left", "warning"), light("c", "warning")),
      beat("Cada suscripto recibe su copia.", together(light("s", "success"), light("m", "success"), light("i", "success"))),
      beat("Para sumar a otro, ventas no se toca.", keep("v", "accent"))
    ]
  },
  "retry-wait": {
    label: "Diagrama: un pedido falla; se reintenta esperando 1 segundo, después 2 y después 4, y el cuarto intento sale bien",
    draws: ["reintentos"],
    boxes: { p: [10, 60, 78, 50, "programa"], s: [232, 60, 78, 50, "servicio"], w: [116, 130, 88, 38, "w:=intento 1"] },
    beats: [
      beat("Un pedido a otro servicio falla.", show("p s w"), send("hola", ["p.right", "s.left"], "danger"), light("s", "danger")),
      beat("Espera 1 segundo y prueba otra vez.", set("w", "espera 1 s", "warning"), send("hola", ["p.right", "s.left"], "danger"), light("s", "danger")),
      beat("Falla. Ahora espera 2, y después 4.", set("w", "espera 2 s", "warning"), send("hola", ["p.right", "s.left"], "danger"), set("w", "espera 4 s", "warning")),
      beat("El servicio se recuperó: responde.", send("hola", ["p.right", "s.left"], "success"), light("s", "success"), set("w", "listo", "success")),
      beat("Esperar cada vez más le dio tiempo.", keep("s"))
    ]
  },
  "load-balance": {
    label: "Diagrama: un repartidor manda cada pedido a uno de tres servidores iguales; cuando uno se cae, reparte entre los otros dos",
    draws: ["balanceador"],
    boxes: { b: [96, 66, 84, 50, "repartidor"], s1: [232, 10, 78, 40, "A", "x:="], s2: [232, 71, 78, 40, "B", "y:="], s3: [232, 132, 78, 40, "C", "z:="] },
    beats: [
      beat("Tres servidores iguales y un repartidor.", show("b", "primaryBright"), show("s1 s2 s3"), together(link("b.top", "s1.left", "textMuted"), link("b.right", "s2.left", "textMuted"), link("b.bottom", "s3.left", "textMuted"))),
      beat("Llegan pedidos: uno para cada uno.", send("1", [[34, 91], "b.left"]), set("x", "1 pedido", "accent"), send("2", [[34, 91], "b.left"]), set("y", "1 pedido", "accent"), send("3", [[34, 91], "b.left"]), set("z", "1 pedido", "accent")),
      beat("El B se cae.", light("s2", "danger"), set("y", "caído", "danger"), fade("s2", 0.5)),
      beat("Los que siguen van a A y a C.", send("4", [[34, 91], "b.left"], "success"), set("x", "2 pedidos", "success"), send("5", [[34, 91], "b.left"], "success"), set("z", "2 pedidos", "success")),
      beat("La gente no se enteró.", keep("s1 s3"))
    ]
  }
} satisfies Record<string, Scene>;
