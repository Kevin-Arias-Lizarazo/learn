import type { Topic } from "@learn/shared";

/** Crear objetos */
export const patCrear: Topic = {
  id: "pat-crear",
  title: "Crear objetos",
  description: "Quién fabrica los objetos y cómo.",
  lessons: [
    {
      id: "pat-crear-1",
      title: "Una fábrica",
      summary: "Una fábrica crea el objeto por vos: pedís lo que necesitás, no una clase.",
      cards: [
        {
          title: "Pedir sin saber",
          text: "Pedís \"algo para el mar\" y te dan un barco. No sabés cómo se llama la clase. En inglés se dice Factory.",
          visual: "factory-make",
          teaches: ["fabrica"]
        },
        {
          title: "La acción que crea",
          text: "Los NUEVO quedan juntos en un solo lugar. El resto del programa le pide a la fábrica.",
          code: [
            "CLASE Moto",
            "  ACCION llevar()",
            "    RETORNAR \"en 20 minutos\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Fabrica",
            "  ACCION envio()",
            "    RETORNAR NUEVO Moto()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  f <- NUEVO Fabrica()",
            "  e <- f.envio()",
            "  ESCRIBIR e.llevar()",
            "FIN"
          ],
          output: ["en 20 minutos"],
          teaches: ["fabrica"]
        },
        {
          title: "Qué se gana",
          text: "Si mañana los envíos van en bici, se cambia una línea de la fábrica. Con NUEVO Moto() en cuarenta lugares, se cambian cuarenta.",
          teaches: ["fabrica"]
        }
      ],
      soundscape: "machine",
      difficulty: 356,
      exercises: [
        {
          kind: "mc",
          id: "pat-crear-1-e1",
          prompt: "NUEVO Moto() está escrito en 40 lugares y ahora hay que usar Bici. ¿Qué habría ayudado?",
          options: [
            "Una fábrica que creara los envíos",
            "Escribir Moto con otro nombre",
            "Copiar la clase Moto cuarenta veces",
            "Un comentario en cada lugar"
          ],
          correctIndex: 0,
          explanation: "Habría un solo lugar para cambiar. El error típico es pensar que buscar y reemplazar es lo mismo: no todos los casos son iguales.",
          concept: "fabrica",
          requires: ["instancia"]
        },
        {
          kind: "fill_blank",
          id: "pat-crear-1-e2",
          prompt: "Completá para que la fábrica entregue un gato:",
          codeTemplate: [
            "CLASE Gato",
            "  ACCION hablar()",
            "    RETORNAR \"miau\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Refugio",
            "  ACCION adoptar()",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO Refugio()",
            "  g <- r.adoptar()",
            "  ESCRIBIR g.hablar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["NUEVO Gato()", "\"miau\"", "Gato"],
              correctIndex: 0
            }
          ],
          explanation: "La fábrica crea el objeto y lo devuelve. El error típico es devolver lo que el objeto diría, y no el objeto.",
          concept: "fabrica",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "pat-crear-1-e3",
          prompt: "¿Qué necesita saber quien le pide un objeto a una fábrica?",
          options: [
            "El nombre de la clase que se creó",
            "Los datos privados del objeto",
            "Qué puede hacer el objeto que recibe",
            "Cuántas clases tiene la fábrica"
          ],
          correctIndex: 2,
          explanation: "Lo usa por sus acciones. El error típico es preguntar por la clase y perder la ventaja.",
          concept: "fabrica",
          requires: []
        }
      ]
    },
    {
      id: "pat-crear-2",
      title: "Elegir según un dato",
      summary: "La fábrica decide qué clase usar con lo que le pasan.",
      cards: [
        {
          title: "Una sola pregunta, en un lugar",
          text: "El programa dice \"tarjeta\" o \"efectivo\". La fábrica tiene el SI y elige. Los demás reciben un medio de pago y lo usan.",
          visual: "factory-make",
          teaches: ["fabrica-elige"]
        },
        {
          title: "La misma acción",
          text: "Las dos clases cumplen lo mismo, así que quien recibe el objeto lo usa sin preguntar cuál es.",
          code: [
            "CLASE Tarjeta",
            "  ACCION recargo()",
            "    RETORNAR 10",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Efectivo",
            "  ACCION recargo()",
            "    RETORNAR 0",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION crearPago(tipo)",
            "  SI tipo == \"tarjeta\" ENTONCES",
            "    RETORNAR NUEVO Tarjeta()",
            "  FIN SI",
            "  RETORNAR NUEVO Efectivo()",
            "FIN FUNCION",
            "INICIO",
            "  p <- crearPago(\"tarjeta\")",
            "  ESCRIBIR 100 + p.recargo()",
            "FIN"
          ],
          output: ["110"],
          teaches: ["fabrica-elige"]
        },
        {
          title: "Agregar otro medio",
          text: "Se escribe la clase nueva y se suma un caso en la fábrica. Las pantallas que cobran no cambian.",
          teaches: ["fabrica-elige"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 357,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-crear-2-e1",
          prompt: "La fábrica elige el plan por la cantidad de horas. ¿Qué muestra?",
          code: [
            "CLASE Diario",
            "  ACCION precio()",
            "    RETORNAR 900",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE PorHora",
            "  ACCION precio()",
            "    RETORNAR 150",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION plan(horas)",
            "  SI horas > 6 ENTONCES",
            "    RETORNAR NUEVO Diario()",
            "  FIN SI",
            "  RETORNAR NUEVO PorHora()",
            "FIN FUNCION",
            "INICIO",
            "  p <- plan(6)",
            "  ESCRIBIR p.precio()",
            "FIN"
          ],
          acceptedOutputs: ["150"],
          explanation: "6 no es mayor que 6, así que toca PorHora. El error típico es no mirar el borde de la condición.",
          concept: "fabrica-elige",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "pat-crear-2-e2",
          prompt: "El mismo SI que elige el medio de pago está en ocho pantallas. ¿Qué pasa al agregar otro medio?",
          options: [
            "Se agrega solo en todas",
            "Solo cambia la primera pantalla",
            "No se puede agregar",
            "Hay que cambiar ocho lugares"
          ],
          correctIndex: 3,
          explanation: "Y alguno se puede olvidar. El error típico es copiar la elección en vez de dejarla en una fábrica.",
          concept: "fabrica-elige",
          requires: ["condicion-si"]
        },
        {
          kind: "fill_blank",
          id: "pat-crear-2-e3",
          prompt: "Completá la condición para que el lunes se use la clase Cerrado:",
          codeTemplate: [
            "CLASE Abierto",
            "  ACCION cartel()",
            "    RETORNAR \"pase\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cerrado",
            "  ACCION cartel()",
            "    RETORNAR \"vuelva mañana\"",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION local(dia)",
            "  SI ___ ENTONCES",
            "    RETORNAR NUEVO Cerrado()",
            "  FIN SI",
            "  RETORNAR NUEVO Abierto()",
            "FIN FUNCION",
            "INICIO",
            "  l <- local(\"lunes\")",
            "  ESCRIBIR l.cartel()",
            "FIN"
          ],
          blanks: [
            {
              options: ["dia != \"lunes\"", "dia == \"domingo\"", "dia == \"lunes\""],
              correctIndex: 2
            }
          ],
          explanation: "El dato elige la clase. El error típico es dar vuelta la condición y cerrar todos los demás días.",
          concept: "fabrica-elige",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "pat-crear-3",
      title: "Armar por pasos",
      summary: "Un armador junta las partes de a una y al final entrega el objeto.",
      cards: [
        {
          title: "La hamburguesa a gusto",
          text: "Pan, queso si querés, palta si querés. Vas diciendo y al final te la dan. En inglés se dice Builder.",
          visual: "builder-steps",
          teaches: ["armador"]
        },
        {
          title: "Contra la lista de datos",
          text: "NUEVO Viaje(\"Lima\", 2, falso, verdadero, 0) no dice qué es cada cosa. Con un armador, cada paso tiene nombre.",
          code: [
            "CLASE Viaje",
            "  detalle",
            "  CONSTRUIR(d)",
            "    detalle <- d",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE Armador",
            "  texto <- \"viaje\"",
            "  ACCION destino(d)",
            "    texto <- texto + \" a \" + d",
            "  FIN ACCION",
            "  ACCION conHotel()",
            "    texto <- texto + \", con hotel\"",
            "  FIN ACCION",
            "  ACCION listo()",
            "    RETORNAR NUEVO Viaje(texto)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Armador()",
            "  a.destino(\"Lima\")",
            "  a.conHotel()",
            "  v <- a.listo()",
            "  ESCRIBIR v.detalle",
            "FIN"
          ],
          output: ["viaje a Lima, con hotel"],
          teaches: ["armador"]
        },
        {
          title: "Cuándo vale la pena",
          text: "Cuando hay muchas partes opcionales, o cuando un objeto a medio hacer sería un problema. Con dos datos, un constructor alcanza.",
          teaches: ["armador"]
        }
      ],
      soundscape: "machine",
      difficulty: 358,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-crear-3-e1",
          prompt: "No se pidió hotel. ¿Qué muestra?",
          code: [
            "CLASE ArmadorReserva",
            "  detalle <- \"mesa\"",
            "  ACCION para(n)",
            "    detalle <- detalle + \" para \" + n",
            "  FIN ACCION",
            "  ACCION afuera()",
            "    detalle <- detalle + \" afuera\"",
            "  FIN ACCION",
            "  ACCION lista()",
            "    RETORNAR detalle",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO ArmadorReserva()",
            "  r.para(4)",
            "  ESCRIBIR r.lista()",
            "FIN"
          ],
          acceptedOutputs: ["mesa para 4"],
          explanation: "Solo aparece lo que se pidió: nadie llamó a afuera(). El error típico es incluir todos los pasos que la clase tiene.",
          concept: "armador",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "pat-crear-3-e2",
          prompt: "¿Para cuál de estos casos ayuda más un armador?",
          options: [
            "Un punto con dos números",
            "Un informe con diez partes opcionales",
            "Un saludo con un nombre",
            "Una lista vacía"
          ],
          correctIndex: 1,
          explanation: "Cada parte se agrega por su nombre. El error típico es usarlo para objetos que se crean con un par de datos.",
          concept: "armador",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-crear-3-e3",
          prompt: "Completá el paso que agrega el queso:",
          codeTemplate: [
            "CLASE ArmadorPizza",
            "  partes <- []",
            "  ACCION agregar(p)",
            "    AGREGAR(partes, p)",
            "  FIN ACCION",
            "  ACCION cuantas()",
            "    RETORNAR LONGITUD(partes)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  p <- NUEVO ArmadorPizza()",
            "  p.agregar(\"masa\")",
            "  ___",
            "  ESCRIBIR p.cuantas()",
            "FIN"
          ],
          blanks: [
            {
              options: ["p.cuantas()", "p.agregar(\"queso\")", "queso <- \"queso\""],
              correctIndex: 1
            }
          ],
          explanation: "Cada paso le suma algo al armador. El error típico es guardar el queso en una variable que nadie usa.",
          concept: "armador",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "pat-crear-4",
      title: "Uno solo para todos",
      summary: "Una instancia única se crea una vez y se comparte.",
      cards: [
        {
          title: "Un solo reloj",
          text: "En una estación hay un reloj oficial. Si cada andén tuviera el suyo, no coincidirían. En inglés este patrón se llama Singleton.",
          visual: "single-instance",
          teaches: ["instancia-unica"]
        },
        {
          title: "Cómo se comparte",
          text: "Acceso crea una al nacer y dame() entrega siempre esa. Otras versiones la crean con el primer pedido, como en el dibujo. El Singleton clásico, además, impide crear otra.",
          code: [
            "CLASE Config",
            "  volumen <- 5",
            "FIN CLASE",
            "CLASE Acceso",
            "  unica <- NUEVO Config()",
            "  ACCION dame()",
            "    RETORNAR unica",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  acceso <- NUEVO Acceso()",
            "  a <- acceso.dame()",
            "  b <- acceso.dame()",
            "  a.volumen <- 9",
            "  ESCRIBIR b.volumen",
            "FIN"
          ],
          output: ["9"],
          teaches: ["instancia-unica"]
        },
        {
          title: "El precio",
          text: "Cualquiera la cambia y todos lo sienten, sin que se vea quién fue. Además complica las pruebas. Muchas veces es mejor crear una y pasarla a quien la necesite.",
          teaches: ["instancia-unica"]
        }
      ],
      soundscape: "memory",
      difficulty: 359,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-crear-4-e1",
          prompt: "a y b son el mismo contador. ¿Qué muestra?",
          code: [
            "CLASE Contador",
            "  n <- 0",
            "  ACCION sumar()",
            "    n <- n + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  unico <- NUEVO Contador()",
            "  a <- unico",
            "  b <- unico",
            "  a.sumar()",
            "  b.sumar()",
            "  ESCRIBIR a.n",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Los dos nombres llevan al mismo objeto, que contó dos veces. El error típico es responder 1, como si fueran dos.",
          concept: "instancia-unica",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-crear-4-e2",
          prompt: "¿Qué desventaja tiene una instancia única que cualquiera puede cambiar?",
          options: [
            "Ocupa el doble de memoria",
            "No se puede leer desde dos partes",
            "Es difícil saber quién la cambió",
            "Hay que crearla en cada uso"
          ],
          correctIndex: 2,
          explanation: "El cambio llega a todos sin dejar rastro. El error típico es usarla como un cajón donde todos guardan cosas.",
          concept: "instancia-unica",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-crear-4-e3",
          prompt: "Una alternativa es crear uno y pasarlo a quien lo necesite. Completá:",
          codeTemplate: [
            "CLASE Config",
            "  idioma <- \"es\"",
            "FIN CLASE",
            "CLASE Menu",
            "  config",
            "  CONSTRUIR(c)",
            "    config <- c",
            "  FIN CONSTRUIR",
            "  ACCION idioma()",
            "    RETORNAR config.idioma",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Config()",
            "  m <- NUEVO Menu(___)",
            "  ESCRIBIR m.idioma()",
            "FIN"
          ],
          blanks: [
            {
              options: ["c", "\"es\"", "NUEVO Menu(c)"],
              correctIndex: 0
            }
          ],
          explanation: "Se ve a simple vista de qué depende Menu. El error típico es que cada clase la busque por su cuenta.",
          concept: "instancia-unica",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "pat-crear-5",
      title: "Copiar uno que ya está",
      summary: "A veces es más fácil copiar un objeto listo que armarlo de nuevo.",
      cards: [
        {
          title: "La plantilla de la invitación",
          text: "Para 50 invitaciones no escribís 50. Hacés una, la copiás y cambiás el nombre. Cambiar una copia no toca a las otras. En inglés este patrón se llama Prototype.",
          visual: "own-state",
          teaches: ["copiar-objeto"]
        },
        {
          title: "Copiar no es poner otro nombre",
          text: "Con b <- a hay un solo objeto con dos nombres. Para copiar, el objeto crea otro con sus mismos datos.",
          code: [
            "CLASE Tarjeta",
            "  texto",
            "  CONSTRUIR(t)",
            "    texto <- t",
            "  FIN CONSTRUIR",
            "  ACCION copia()",
            "    RETORNAR NUEVO Tarjeta(texto)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Tarjeta(\"Fiesta\")",
            "  b <- a.copia()",
            "  b.texto <- \"Fiesta de Leo\"",
            "  ESCRIBIR a.texto",
            "FIN"
          ],
          output: ["Fiesta"],
          teaches: ["copiar-objeto"]
        },
        {
          title: "Ojo con lo de adentro",
          text: "Si el objeto tiene una lista, copiar solo el nombre de la lista deja a los dos compartiéndola. Si cada uno necesita la suya, hay que copiar también lo de adentro.",
          teaches: ["copiar-objeto"]
        }
      ],
      soundscape: "engine",
      difficulty: 360,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-crear-5-e1",
          prompt: "Se cambia la copia. ¿Qué muestra?",
          code: [
            "CLASE Ficha",
            "  color",
            "  CONSTRUIR(c)",
            "    color <- c",
            "  FIN CONSTRUIR",
            "  ACCION copia()",
            "    RETORNAR NUEVO Ficha(color)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Ficha(\"rojo\")",
            "  b <- a.copia()",
            "  b.color <- \"azul\"",
            "  ESCRIBIR a.color, \" \", b.color",
            "FIN"
          ],
          acceptedOutputs: ["rojo azul"],
          explanation: "Son dos objetos, así que cada uno tiene su color. El error típico es creer que copiar los deja unidos.",
          concept: "copiar-objeto",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "predict_output",
          id: "pat-crear-5-e2",
          prompt: "Acá no se copió: es otro nombre. ¿Qué muestra?",
          code: [
            "CLASE Nota",
            "  texto <- \"hola\"",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Nota()",
            "  b <- a",
            "  b.texto <- \"chau\"",
            "  ESCRIBIR a.texto",
            "FIN"
          ],
          acceptedOutputs: ["chau"],
          explanation: "a y b son el mismo objeto. El error típico es esperar que la flecha haga una copia.",
          concept: "copiar-objeto",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "pat-crear-5-e3",
          prompt: "Copiás un equipo y la copia comparte la lista de jugadores. Agregás uno en la copia. ¿Qué pasa?",
          options: [
            "Aparece también en el original",
            "Aparece solo en la copia",
            "Se borra del original",
            "No aparece en ninguno"
          ],
          correctIndex: 0,
          explanation: "Hay una sola lista con dos dueños. El error típico es creer que copiar el objeto copia todo lo que tiene adentro.",
          concept: "copiar-objeto",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-crear-5-e4",
          prompt: "Las clases ya están. Escribí la función fabricar(tipo): si es \"mar\" devuelve un Barco nuevo; si no, un Camion nuevo.",
          starter: [
            "CLASE Barco",
            "  ACCION ir()",
            "    RETORNAR \"navega\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Camion",
            "  ACCION ir()",
            "    RETORNAR \"rueda\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER tipo",
            "  t <- fabricar(tipo)",
            "  ESCRIBIR t.ir()",
            "FIN"
          ],
          mustUse: ["FUNCION", "NUEVO"],
          tests: [
            { inputs: ["mar"], output: ["navega"] },
            { inputs: ["ruta"], output: ["rueda"] }
          ],
          solution: [
            "CLASE Barco",
            "  ACCION ir()",
            "    RETORNAR \"navega\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Camion",
            "  ACCION ir()",
            "    RETORNAR \"rueda\"",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION fabricar(tipo)",
            "  SI tipo == \"mar\" ENTONCES",
            "    RETORNAR NUEVO Barco()",
            "  FIN SI",
            "  RETORNAR NUEVO Camion()",
            "FIN FUNCION",
            "INICIO",
            "  LEER tipo",
            "  t <- fabricar(tipo)",
            "  ESCRIBIR t.ir()",
            "FIN"
          ],
          explanation: "La decisión de qué crear queda en un solo lugar. El error típico es devolver \"Barco\", que es un texto y no sabe ir().",
          concept: "fabrica-elige",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "funcion", "fin-funcion", "retornar", "comparaciones", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
