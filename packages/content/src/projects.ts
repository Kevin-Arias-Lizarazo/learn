import type { Project, SceneStep } from "@learn/shared";

/** So many seconds, one by one. */
const pass = (seconds: number): SceneStep[] => Array.from({ length: seconds }, () => ({ send: { type: "second" } }));
const touch = (piece: string): SceneStep => ({ send: { type: "touch", piece, x: 5, y: 5 } });
const call = (value: string): SceneStep => ({ send: { type: "write", piece: "nombre", value } });
const says = (text: string): SceneStep => ({ see: { aviso: { text } } });

/**
 * Problems to solve with an empty editor, once their section is finished. The
 * statement works the solution out on paper: the challenge is turning it into code.
 * A section can have as many as needed.
 */
export const projects: Project[] = [
  {
    id: "proy-frenado",
    stageId: "stage-pseudocode",
    title: "¿Frena a tiempo?",
    statement: [
      "Un auto va a 20 metros por segundo. De golpe, el conductor ve un árbol caído a 70 metros. ¿Llega a frenar?",
      "Primero está la reacción. Una persona tarda 1 segundo en pisar el freno, y en ese tiempo el auto sigue igual. Recorre su velocidad por 1 segundo: 20 metros.",
      "Después viene el frenado. Los metros que hacen falta para detenerse son la velocidad al cuadrado, dividida por el doble de lo que frena el auto. Este baja 5 metros por segundo en cada segundo: la cuenta es 20 × 20 = 400, dividido 2 × 5 = 10: 40 metros.",
      "En total son 20 + 40 = 60 metros. Son menos que 70, así que frena a tiempo. Si fueran 70 justos, ya lo tocó: choca.",
      "Escribí un programa que lea, en este orden, la velocidad, cuánto frena el auto y a cuántos metros está el árbol. Mostrá los metros que recorre y, en otra línea, Frena a tiempo o Choca."
    ],
    tests: [
      { inputs: ["20", "5", "70"], output: ["60", "Frena a tiempo"] },
      { inputs: ["20", "5", "60"], output: ["60", "Choca"] },
      { inputs: ["30", "5", "100"], output: ["120", "Choca"] },
      { inputs: ["10", "10", "16"], output: ["15", "Frena a tiempo"] }
    ],
    solution: [
      "INICIO",
      "  LEER velocidad",
      "  LEER freno",
      "  LEER distancia",
      "  reaccion <- velocidad * 1",
      "  frenado <- velocidad * velocidad / (2 * freno)",
      "  total <- reaccion + frenado",
      "  ESCRIBIR total",
      "  SI total < distancia ENTONCES",
      "    ESCRIBIR \"Frena a tiempo\"",
      "  SI NO",
      "    ESCRIBIR \"Choca\"",
      "  FIN SI",
      "FIN"
    ],
    requires: ["leer-entrada", "expresiones-aritmeticas", "parentesis-precedencia", "condicion-si", "comparaciones"]
  },
  {
    id: "proy-raiz",
    stageId: "stage-algorithms",
    title: "La raíz por mitades",
    statement: [
      "Una raíz cuadrada se puede calcular sin calculadora: se prueba un número, se ve si se pasa y se descarta la mitad que no sirve.",
      "Buscamos el número entero más grande que, multiplicado por sí mismo, no se pasa de n. Probemos con n = 50. La respuesta está entre 0 y 50.",
      "Miramos el medio, 25. Como 25 × 25 = 625 se pasa, todo lo que va de 25 en adelante se descarta. Queda de 0 a 24. El medio es 12, y 144 también se pasa. Queda de 0 a 11. Si el medio no es entero, como acá, se redondea hacia abajo.",
      "El medio es 5, y 25 no se pasa: 5 es la mejor respuesta hasta ahora, pero puede haber una mayor. Queda de 6 a 11. El medio es 8, y 64 se pasa. Queda de 6 a 7. El medio es 6, y 36 no se pasa: la mejor ahora es 6. Queda solo el 7, y 49 no se pasa.",
      "No queda nada por mirar, y recién ahí se termina, aunque antes haya aparecido un número justo. La respuesta es 7, y miramos 6 números: 25, 12, 5, 8, 6 y 7.",
      "Escribí un programa que lea n y haga eso mismo. Mostrá la raíz y, en otra línea, cuántos números miró."
    ],
    mustUse: ["DIV"],
    tests: [
      { inputs: ["50"], output: ["7", "6"] },
      { inputs: ["0"], output: ["0", "1"] },
      { inputs: ["1"], output: ["1", "2"] },
      { inputs: ["144"], output: ["12", "7"] },
      { inputs: ["100"], output: ["10", "7"] },
      { inputs: ["1000000"], output: ["1000", "20"] }
    ],
    solution: [
      "INICIO",
      "  LEER n",
      "  desde <- 0",
      "  hasta <- n",
      "  raiz <- 0",
      "  mirados <- 0",
      "  MIENTRAS desde <= hasta HACER",
      "    medio <- (desde + hasta) DIV 2",
      "    mirados <- mirados + 1",
      "    SI medio * medio <= n ENTONCES",
      "      raiz <- medio",
      "      desde <- medio + 1",
      "    SI NO",
      "      hasta <- medio - 1",
      "    FIN SI",
      "  FIN MIENTRAS",
      "  ESCRIBIR raiz",
      "  ESCRIBIR mirados",
      "FIN"
    ],
    requires: ["busqueda-binaria", "division-entera", "mientras-bucle", "condicion-si"]
  },
  {
    id: "proy-kiosco",
    stageId: "stage-structures",
    title: "El kiosco",
    statement: [
      "Marta anota en un cuaderno cuánto le queda de cada cosa. Cuando alguien compra, busca la línea, tacha el número y escribe el nuevo. Se cansó y quiere un programa.",
      "A la mañana carga lo que hay. Por ejemplo, 2 productos: agua 5 y pan 3.",
      "Después llegan las ventas. Digamos que son 4. Piden 2 aguas: hay 5, así que se venden y quedan 3. Piden 4 panes: hay 3, no alcanza, y no se vende ninguno. Piden 1 café: no lo tiene. Piden 3 aguas: hay 3 justas, se venden y quedan 0. El agua sigue anotada: si piden otra, la respuesta es No alcanza.",
      "Por cada venta, el programa contesta Vendido, No alcanza o No hay ese producto. Al cerrar, muestra cuántas unidades quedan en total: 0 aguas y 3 panes, 3. Los nombres cuentan tal como se escriben: Té y té son dos cosas distintas.",
      "Escribí el programa. Los datos llegan así: cuántos productos hay y, de cada uno, el nombre y la cantidad. Después, cuántas ventas hay y, de cada una, el nombre y la cantidad pedida."
    ],
    mustUse: ["MAPA"],
    tests: [
      { inputs: ["2", "agua", "5", "pan", "3", "4", "agua", "2", "pan", "4", "café", "1", "agua", "3"], output: ["Vendido", "No alcanza", "No hay ese producto", "Vendido", "3"] },
      { inputs: ["1", "mate", "10", "2", "mate", "10", "mate", "1"], output: ["Vendido", "No alcanza", "0"] },
      { inputs: ["3", "a", "1", "b", "2", "c", "3", "0"], output: ["6"] },
      { inputs: ["1", "té", "4", "1", "Té", "1"], output: ["No hay ese producto", "4"] }
    ],
    solution: [
      "INICIO",
      "  stock <- MAPA()",
      "  LEER productos",
      "  PARA i <- 1 HASTA productos HACER",
      "    LEER nombre",
      "    LEER cantidad",
      "    PONER(stock, nombre, cantidad)",
      "  FIN PARA",
      "  LEER ventas",
      "  PARA i <- 1 HASTA ventas HACER",
      "    LEER nombre",
      "    LEER pedido",
      "    SI TIENE(stock, nombre) ENTONCES",
      "      hay <- OBTENER(stock, nombre)",
      "      SI pedido <= hay ENTONCES",
      "        PONER(stock, nombre, hay - pedido)",
      "        ESCRIBIR \"Vendido\"",
      "      SI NO",
      "        ESCRIBIR \"No alcanza\"",
      "      FIN SI",
      "    SI NO",
      "      ESCRIBIR \"No hay ese producto\"",
      "    FIN SI",
      "  FIN PARA",
      "  nombres <- CLAVES(stock)",
      "  quedan <- 0",
      "  PARA i <- 1 HASTA LONGITUD(nombres) HACER",
      "    quedan <- quedan + OBTENER(stock, nombres[i])",
      "  FIN PARA",
      "  ESCRIBIR quedan",
      "FIN"
    ],
    requires: ["mapa", "clave-ausente", "recorrer-mapa"]
  },
  {
    id: "proy-luz",
    stageId: "stage-paradigms",
    title: "La boleta de luz",
    statement: [
      "La luz se cobra por tramos: cuanto más se gasta, más cara es cada unidad. Mucha gente cree que al pasar de tramo todo sale más caro, pero no: solo lo que se pasa.",
      "Las primeras 100 unidades cuestan 2 cada una. Las que van de la 101 a la 200, 3 cada una. De la 201 en adelante, 5.",
      "Una casa que gasta 250 paga: 100 × 2 = 200 por el primer tramo, 100 × 3 = 300 por el segundo, y 50 × 5 = 250 por las que sobran. En total, 750. Una que gasta 80 no llega ni al segundo: 80 × 2 = 160.",
      "El edificio tiene varias casas. Hay que calcular lo de cada una y sumar todo. Con esas dos: 750, 160 y un total de 910.",
      "Escribí una función costo(unidades) con la regla de los tramos, y usala en el programa. Los datos son cuántas casas hay y cuánto gastó cada una. Mostrá lo que paga cada casa, una por línea, y al final el total."
    ],
    mustUse: ["FUNCION", "RETORNAR"],
    tests: [
      { inputs: ["2", "250", "80"], output: ["750", "160", "910"] },
      { inputs: ["3", "100", "101", "200"], output: ["200", "203", "500", "903"] },
      { inputs: ["1", "0"], output: ["0", "0"] },
      { inputs: ["2", "201", "1000"], output: ["505", "4500", "5005"] }
    ],
    solution: [
      "FUNCION costo(unidades)",
      "  SI unidades <= 100 ENTONCES",
      "    RETORNAR unidades * 2",
      "  FIN SI",
      "  SI unidades <= 200 ENTONCES",
      "    RETORNAR 200 + (unidades - 100) * 3",
      "  FIN SI",
      "  RETORNAR 500 + (unidades - 200) * 5",
      "FIN FUNCION",
      "INICIO",
      "  LEER casas",
      "  total <- 0",
      "  PARA i <- 1 HASTA casas HACER",
      "    LEER gasto",
      "    paga <- costo(gasto)",
      "    ESCRIBIR paga",
      "    total <- total + paga",
      "  FIN PARA",
      "  ESCRIBIR total",
      "FIN"
    ],
    requires: ["partir-en-funciones", "programa-por-funciones"]
  },
  {
    id: "proy-tanque",
    stageId: "stage-objects",
    title: "El tanque de agua",
    statement: [
      "En la terraza hay un tanque. Se llena con una bomba y se vacía cuando alguien abre una canilla. Dos cosas no pueden pasar nunca: tener más agua que la que cabe y tener menos que cero.",
      "Pensemos en uno de 100 litros, que arranca vacío. Cargan 70: entran los 70. Cargan 50 más: solo hay lugar para 30, así que entran 30 y el tanque queda lleno, con 100.",
      "Ahora abren la canilla y piden 40: salen 40 y quedan 60. Piden 90: solo hay 60, salen 60 y queda vacío.",
      "Cada vez, el tanque contesta cuántos litros entraron o salieron de verdad: 70, 30, 40 y 60. Al final se muestra cuánto quedó: 0.",
      "Escribí la clase Tanque, que recibe su capacidad al construirse y guarda sus litros en privado, para que nadie se salte las reglas. Tiene las acciones cargar(l), sacar(l) y nivel(). Los datos son la capacidad, cuántos movimientos hay y, de cada uno, la palabra carga o saca y los litros."
    ],
    mustUse: ["CLASE", "PRIVADO"],
    tests: [
      { inputs: ["100", "4", "carga", "70", "carga", "50", "saca", "40", "saca", "90"], output: ["70", "30", "40", "60", "0"] },
      { inputs: ["50", "1", "saca", "10"], output: ["0", "0"] },
      { inputs: ["20", "3", "carga", "20", "carga", "1", "saca", "5"], output: ["20", "0", "5", "15"] },
      { inputs: ["10", "0"], output: ["0"] }
    ],
    solution: [
      "CLASE Tanque",
      "  PRIVADO capacidad",
      "  PRIVADO litros <- 0",
      "  CONSTRUIR(c)",
      "    capacidad <- c",
      "  FIN CONSTRUIR",
      "  ACCION cargar(l)",
      "    lugar <- capacidad - litros",
      "    SI l > lugar ENTONCES",
      "      l <- lugar",
      "    FIN SI",
      "    litros <- litros + l",
      "    RETORNAR l",
      "  FIN ACCION",
      "  ACCION sacar(l)",
      "    SI l > litros ENTONCES",
      "      l <- litros",
      "    FIN SI",
      "    litros <- litros - l",
      "    RETORNAR l",
      "  FIN ACCION",
      "  ACCION nivel()",
      "    RETORNAR litros",
      "  FIN ACCION",
      "FIN CLASE",
      "INICIO",
      "  LEER capacidad",
      "  tanque <- NUEVO Tanque(capacidad)",
      "  LEER movimientos",
      "  PARA i <- 1 HASTA movimientos HACER",
      "    LEER que",
      "    LEER l",
      "    SI que == \"carga\" ENTONCES",
      "      ESCRIBIR tanque.cargar(l)",
      "    SI NO",
      "      ESCRIBIR tanque.sacar(l)",
      "    FIN SI",
      "  FIN PARA",
      "  ESCRIBIR tanque.nivel()",
      "FIN"
    ],
    requires: ["constructor", "dato-privado", "regla-interna", "accion-devuelve"]
  },
  {
    id: "proy-mediciones",
    stageId: "stage-functional",
    title: "La medición rara",
    statement: [
      "En el laboratorio miden cinco veces cuánto tarda en caer una bolita. Nunca da igual, así que se usa el promedio. El problema es que a veces alguien se distrae y una medición sale cualquier cosa.",
      "Miremos estas cinco: 50, 52, 48, 50 y 100. Suman 300, y el promedio es 300 ÷ 5 = 60. Las buenas rondan los 50, pero la rara arrastró el promedio.",
      "La regla del laboratorio es sacar las que están a más de 20 del promedio, por arriba o por abajo. Una que está a 20 justos se queda, y siempre queda alguna. Del 100 al 60 hay 40: se saca. El 48 está a 12: se queda. Las demás también.",
      "Quedan 50, 52, 48 y 50. Suman 200, y el promedio nuevo es 200 ÷ 4 = 50. Ese es el resultado.",
      "Escribí un programa que lea las cinco mediciones y muestre el primer promedio, cuántas quedaron y el promedio nuevo, uno por línea. Hacelo con funciones y listas, sin bucles. Una función que calcule el promedio de una lista te sirve dos veces."
    ],
    mustUse: ["FUNCION", "FILTRAR", "REDUCIR"],
    avoid: ["PARA", "MIENTRAS"],
    tests: [
      { inputs: ["50", "52", "48", "50", "100"], output: ["60", "4", "50"] },
      { inputs: ["10", "10", "10", "10", "10"], output: ["10", "5", "10"] },
      { inputs: ["0", "40", "40", "40", "40"], output: ["32", "4", "40"] },
      { inputs: ["30", "50", "50", "50", "70"], output: ["50", "5", "50"] },
      { inputs: ["10", "50", "50", "50", "50"], output: ["42", "4", "50"] }
    ],
    solution: [
      "FUNCION promedio(l)",
      "  RETORNAR REDUCIR(l, (total, n) -> total + n, 0) / LONGITUD(l)",
      "FIN FUNCION",
      "FUNCION cerca(centro)",
      "  RETORNAR (n) -> n >= centro - 20 Y n <= centro + 20",
      "FIN FUNCION",
      "INICIO",
      "  LEER a",
      "  LEER b",
      "  LEER c",
      "  LEER d",
      "  LEER e",
      "  todas <- [a, b, c, d, e]",
      "  primero <- promedio(todas)",
      "  buenas <- FILTRAR(todas, cerca(primero))",
      "  ESCRIBIR primero",
      "  ESCRIBIR LONGITUD(buenas)",
      "  ESCRIBIR promedio(buenas)",
      "FIN"
    ],
    requires: ["reducir", "clausura", "con-anonimas", "funciones-chicas"]
  },
  {
    id: "proy-envios",
    stageId: "stage-patterns",
    title: "Envíos a medida",
    statement: [
      "Una tienda manda paquetes de tres formas, y el programa que calcula el precio se volvió un nudo de SI adentro de SI. Cada mes agregan una forma nueva y se rompe algo. Vas a escribirlo de nuevo, ordenado.",
      "En moto cuesta 100 fijos más 10 por kilómetro. Por correo, 300 siempre, sin importar la distancia. Si lo retiran en el local, 0.",
      "Encima se pueden sumar extras. El envoltorio de regalo agrega 50. El seguro agrega 20. Se puede llevar uno, los dos o ninguno.",
      "Un paquete en moto a 8 kilómetros cuesta 100 + 80 = 180. Con regalo, 230. Con regalo y seguro, 250.",
      "La tienda pide una sola condición: que agregar una forma de envío o un extra sea escribir algo nuevo, sin tocar las cuentas de los demás.",
      "Escribí el programa. Los datos son la forma (moto, correo o retiro), los kilómetros, y sí o no para el regalo y para el seguro. Mostrá el precio final."
    ],
    mustUse: ["CLASE", "CONSTRUIR"],
    tests: [
      { inputs: ["moto", "8", "sí", "sí"], output: ["250"] },
      { inputs: ["correo", "40", "no", "no"], output: ["300"] },
      { inputs: ["retiro", "0", "sí", "no"], output: ["50"] },
      { inputs: ["moto", "0", "no", "sí"], output: ["120"] },
      { inputs: ["correo", "5", "sí", "sí"], output: ["370"] }
    ],
    solution: [
      "CLASE Moto",
      "  km",
      "  CONSTRUIR(k)",
      "    km <- k",
      "  FIN CONSTRUIR",
      "  ACCION precio()",
      "    RETORNAR 100 + km * 10",
      "  FIN ACCION",
      "FIN CLASE",
      "CLASE Correo",
      "  ACCION precio()",
      "    RETORNAR 300",
      "  FIN ACCION",
      "FIN CLASE",
      "CLASE Retiro",
      "  ACCION precio()",
      "    RETORNAR 0",
      "  FIN ACCION",
      "FIN CLASE",
      "CLASE Extra",
      "  base",
      "  suma",
      "  CONSTRUIR(b, s)",
      "    base <- b",
      "    suma <- s",
      "  FIN CONSTRUIR",
      "  ACCION precio()",
      "    RETORNAR base.precio() + suma",
      "  FIN ACCION",
      "FIN CLASE",
      "FUNCION elegir(forma, km)",
      "  SI forma == \"moto\" ENTONCES",
      "    RETORNAR NUEVO Moto(km)",
      "  FIN SI",
      "  SI forma == \"correo\" ENTONCES",
      "    RETORNAR NUEVO Correo()",
      "  FIN SI",
      "  RETORNAR NUEVO Retiro()",
      "FIN FUNCION",
      "INICIO",
      "  LEER forma",
      "  LEER km",
      "  LEER regalo",
      "  LEER seguro",
      "  envio <- elegir(forma, km)",
      "  SI regalo == \"sí\" ENTONCES",
      "    envio <- NUEVO Extra(envio, 50)",
      "  FIN SI",
      "  SI seguro == \"sí\" ENTONCES",
      "    envio <- NUEVO Extra(envio, 20)",
      "  FIN SI",
      "  ESCRIBIR envio.precio()",
      "FIN"
    ],
    requires: ["fabrica-elige", "estrategia-codigo", "decorador-codigo"]
  },
  {
    id: "proy-piedra",
    stageId: "stage-interfaces",
    title: "La piedra mascota",
    statement: [
      "En 1975 alguien vendió piedras como mascotas, en una cajita con agujeros para que respiraran. Se hizo millonario. Te toca hacer la tuya, que por lo menos tiene hambre.",
      "En una ventana van cuatro piezas, con estos nombres: piedra, un Dibujo que dice 🪨; aviso, un Texto; nombre, un Campo para bautizarla; y comida, un Boton. Lo demás de la ventana lo decidís vos.",
      "Al tocar piedra, el azar elige qué dice aviso: nada, o que sigue siendo una piedra. Las respuestas las inventás vos y nadie te las corrige. Acariciarla no le saca el hambre.",
      "El hambre son los segundos que pasaron sin comer. Al tocar comida vuelve a cero, y aviso dice Ñam. A los 5 segundos sin comer, aviso dice el nombre y te mira fijo: Roca te mira fijo. A los 10, dice Roca se fue, piedra deja de verse y la ventana olvida \"segundo\".",
      "Si nadie la bautizó, se llama La piedra: La piedra te mira fijo. Cuando se va, no vuelve. Si igual tocan comida, aviso dice Ñam (se la comió el gato) y los segundos ya no cambian nada."
    ],
    scenes: [
      {
        steps: [
          { see: { piedra: { type: "dibujo", text: "🪨" } } },
          call("Roca"),
          ...pass(5),
          says("Roca te mira fijo"),
          touch("comida"),
          says("Ñam")
        ]
      },
      {
        steps: [
          ...pass(9),
          { see: { piedra: { visible: true }, aviso: { text: "La piedra te mira fijo" } } },
          ...pass(1),
          { see: { piedra: { visible: false }, aviso: { text: "La piedra se fue" } } },
          touch("comida"),
          ...pass(10),
          { see: { piedra: { visible: false }, aviso: { text: "Ñam" } } }
        ]
      },
      {
        steps: [
          ...pass(4),
          touch("comida"),
          ...pass(4),
          says("Ñam"),
          ...pass(1),
          says("La piedra te mira fijo"),
          call("Tita"),
          ...pass(5),
          { see: { piedra: { visible: false }, aviso: { text: "Tita se fue" } } }
        ]
      },
      {
        chance: [0, 0.99],
        steps: [...pass(3), touch("piedra"), ...pass(1), touch("piedra"), ...pass(1), says("La piedra te mira fijo")]
      }
    ],
    solution: [
      "IMPORTAR pantalla",
      "IMPORTAR azar",
      'ventana <- NUEVO pantalla.Ventana("Mi piedra")',
      'piedra <- NUEVO pantalla.Dibujo("🪨")',
      'aviso <- NUEVO pantalla.Texto("Felicitaciones, tenés una piedra")',
      'nombre <- NUEVO pantalla.Campo("¿Cómo se llama?")',
      'comida <- NUEVO pantalla.Boton("Darle de comer")',
      "ventana.agregar(piedra)",
      "ventana.agregar(aviso)",
      "ventana.agregar(nombre)",
      "ventana.agregar(comida)",
      "",
      "hambre <- 0",
      'respuestas <- ["...", "Sigue siendo una piedra", "Creés que se movió. No se movió"]',
      "",
      "FUNCION acariciar(evento) USA aviso, respuestas",
      "  aviso.texto <- azar.elegir(respuestas)",
      "FIN FUNCION",
      "",
      "FUNCION alimentar(evento) USA aviso, hambre",
      "  hambre <- 0",
      '  aviso.texto <- "Ñam"',
      "FIN FUNCION",
      "",
      "FUNCION esperar(evento) USA ventana, piedra, aviso, nombre, hambre",
      "  hambre <- hambre + 1",
      "  quien <- nombre.valor",
      '  SI quien == "" ENTONCES',
      '    quien <- "La piedra"',
      "  FIN SI",
      "  SI hambre == 5 ENTONCES",
      '    aviso.texto <- quien + " te mira fijo"',
      "  FIN SI",
      "  SI hambre == 10 ENTONCES",
      '    aviso.texto <- quien + " se fue"',
      "    piedra.visible <- falso",
      '    ventana.olvidar("segundo", esperar)',
      "  FIN SI",
      "FIN FUNCION",
      "",
      'piedra.cuando("tocar", acariciar)',
      'comida.cuando("tocar", alimentar)',
      'ventana.cuando("segundo", esperar)',
      "ventana.abrir()"
    ],
    ending: [
      "Una IA puede hacer esta ventana en segundos. Esta la hiciste vos: elegiste qué contesta la piedra, sabés qué línea la hace irse y podés cambiarla ahora mismo.",
      "Desde acá no se corrige más. Queda guardada para que la cambies como quieras."
    ],
    requires: [
      "campo-vacio",
      "valor-del-campo",
      "modulo-azar",
      "evento-segundo",
      "estado-entre-toques",
      "esconder-pieza",
      "olvidar-al-terminar"
    ]
  }
];
