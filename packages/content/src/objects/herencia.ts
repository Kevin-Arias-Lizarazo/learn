import type { Topic } from "@learn/shared";

/** Herencia */
export const herencia: Topic = {
  id: "obj-herencia",
  title: "Herencia",
  description: "Escribir lo común una vez y agregar lo propio.",
  lessons: [
    {
      id: "obj-herencia-1",
      title: "Es un",
      summary: "Una clase puede heredar los datos y las acciones de otra.",
      cards: [
        {
          title: "Lo que se repite",
          text: "Perro y Gato tienen nombre y comen. Copiar eso en las dos clases es repetir. Mejor escribirlo una vez, en Animal.",
          visual: "inherit-tree",
          teaches: ["herencia"]
        },
        {
          title: "HEREDA",
          text: "Gato HEREDA Animal quiere decir: un gato es un animal y tiene todo lo que tiene un animal. La clase Gato puede quedar casi vacía.",
          code: [
            "CLASE Animal",
            "  hambre <- 5",
            "  ACCION comer()",
            "    hambre <- hambre - 2",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Gato HEREDA Animal",
            "FIN CLASE",
            "INICIO",
            "  michi <- NUEVO Gato()",
            "  michi.comer()",
            "  ESCRIBIR michi.hambre",
            "FIN"
          ],
          output: ["3"],
          teaches: ["herencia"]
        },
        {
          title: "Madre e hija",
          text: "Animal es la clase madre y Gato, la hija. La hija recibe de la madre; la madre no recibe nada de la hija.",
          visual: "inherit-tree",
          teaches: ["herencia"]
        }
      ],
      soundscape: "network",
      difficulty: 281,
      exercises: [
        {
          kind: "mc",
          id: "obj-herencia-1-e1",
          prompt: "Moto HEREDA Vehiculo, y Vehiculo tiene la acción frenar. ¿Una moto sabe frenar?",
          options: [
            "No, porque Moto no la escribió",
            "Sí, la recibe de Vehiculo",
            "Solo si se la copia a mano",
            "Solo la primera moto que se crea"
          ],
          correctIndex: 1,
          explanation: "Heredar es recibir los datos y las acciones de la madre. El error típico es buscar la acción solo en la clase hija.",
          concept: "herencia",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-herencia-1-e2",
          prompt: "La guitarra usa lo que heredó. ¿Qué muestra?",
          code: [
            "CLASE Instrumento",
            "  volumen <- 3",
            "  ACCION amplificar()",
            "    volumen <- volumen + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Guitarra HEREDA Instrumento",
            "  cuerdas <- 6",
            "FIN CLASE",
            "INICIO",
            "  criolla <- NUEVO Guitarra()",
            "  criolla.amplificar()",
            "  ESCRIBIR criolla.volumen + criolla.cuerdas",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation: "Tiene volumen por herencia (4 después de amplificar) y sus 6 cuerdas. El error típico es olvidar que amplificar también se hereda.",
          concept: "herencia",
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
          kind: "fill_blank",
          id: "obj-herencia-1-e3",
          prompt: "Completá para que Colectivo reciba lo de Transporte:",
          codeTemplate: [
            "CLASE Transporte",
            "  pasajeros <- 0",
            "  ACCION subir()",
            "    pasajeros <- pasajeros + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Colectivo ___ Transporte",
            "FIN CLASE",
            "INICIO",
            "  linea <- NUEVO Colectivo()",
            "  linea.subir()",
            "  ESCRIBIR linea.pasajeros",
            "FIN"
          ],
          blanks: [
            {
              options: ["HEREDA", "NUEVO", "CLASE"],
              correctIndex: 0
            }
          ],
          explanation: "HEREDA conecta la clase hija con la madre. El error típico es usar NUEVO, que crea objetos y no relaciona clases.",
          concept: "herencia",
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
        }
      ]
    },
    {
      id: "obj-herencia-2",
      title: "Agregar lo propio",
      summary: "La clase hija suma datos y acciones que la madre no tiene.",
      cards: [
        {
          title: "Lo común y lo distinto",
          text: "Los dos comen, pero solo el perro ladra. Lo común va en la madre y lo particular, en cada hija.",
          visual: "inherit-tree",
          teaches: ["extender-clase"]
        },
        {
          title: "Una app con premium",
          text: "Premium es un usuario que además descarga. No hubo que tocar Usuario para agregarlo.",
          code: [
            "CLASE Usuario",
            "  nombre <- \"Mora\"",
            "  ACCION entrar()",
            "    RETORNAR \"Hola \" + nombre",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Premium HEREDA Usuario",
            "  ACCION descargar()",
            "    RETORNAR nombre + \" descarga\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  mora <- NUEVO Premium()",
            "  ESCRIBIR mora.entrar()",
            "  ESCRIBIR mora.descargar()",
            "FIN"
          ],
          output: ["Hola Mora", "Mora descarga"],
          teaches: ["extender-clase"]
        },
        {
          title: "No funciona hacia arriba",
          text: "Un usuario común no sabe descargar. Lo que se agrega en la hija no llega a la madre ni a las hermanas.",
          teaches: ["extender-clase"]
        }
      ],
      soundscape: "network",
      difficulty: 282,
      exercises: [
        {
          kind: "mc",
          id: "obj-herencia-2-e1",
          prompt: "Perro agrega ladrar(). ¿Qué pasa si se lo pedís a un Gato, su clase hermana?",
          options: [
            "Ladra, porque son hermanos",
            "Maúlla en su lugar",
            "Da error: Gato no sabe ladrar",
            "Le pide a Perro que ladre"
          ],
          correctIndex: 2,
          explanation: "Las hermanas comparten lo de la madre, no lo que agrega cada una. El error típico es creer que todo se comparte en la familia.",
          concept: "extender-clase",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-herencia-2-e2",
          prompt: "Todos los empleados tienen legajo; solo quien maneja tiene registro. ¿Dónde va cada dato?",
          options: [
            "Legajo en Empleado y registro en Chofer",
            "Los dos en Empleado, por las dudas",
            "Los dos en Chofer, que es más completo",
            "Registro en Empleado y legajo en Chofer"
          ],
          correctIndex: 0,
          explanation: "Lo que tienen todos va arriba. El error típico es subir a la madre algo que solo usa una hija.",
          concept: "extender-clase",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-herencia-2-e3",
          prompt: "La hija agrega un recargo. ¿Qué muestra?",
          code: [
            "CLASE Envio",
            "  costo <- 200",
            "  ACCION precio()",
            "    RETORNAR costo",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE EnvioUrgente HEREDA Envio",
            "  recargo <- 150",
            "  ACCION precioUrgente()",
            "    RETORNAR ESTE.precio() + recargo",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  regalo <- NUEVO EnvioUrgente()",
            "  ESCRIBIR regalo.precioUrgente()",
            "FIN"
          ],
          acceptedOutputs: ["350"],
          explanation: "Usa el precio heredado, 200, y le suma su recargo. El error típico es responder solo con el recargo.",
          concept: "extender-clase",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-herencia-3",
      title: "Reemplazar una acción",
      summary: "Una clase hija puede cambiar una acción heredada.",
      cards: [
        {
          title: "Heredar no obliga",
          text: "Un pingüino es un ave, pero no vuela. Si la acción heredada no le sirve, la hija escribe la suya con el mismo nombre.",
          visual: "override-action",
          teaches: ["redefinir-accion"]
        },
        {
          title: "Gana la más cercana",
          text: "Cuando un objeto recibe un mensaje, primero busca en su propia clase; si no está, sube a la madre. NUEVO Pinguino().mover() crea el objeto y le manda el mensaje en la misma línea.",
          code: [
            "CLASE Ave",
            "  ACCION mover()",
            "    RETORNAR \"volando\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pinguino HEREDA Ave",
            "  ACCION mover()",
            "    RETORNAR \"nadando\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Gorrion HEREDA Ave",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Pinguino().mover()",
            "  ESCRIBIR NUEVO Gorrion().mover()",
            "FIN"
          ],
          output: ["nadando", "volando"],
          teaches: ["redefinir-accion"]
        },
        {
          title: "La madre no cambia",
          text: "Ave sigue diciendo \"volando\". Solo los pingüinos responden distinto.",
          visual: "override-action",
          teaches: ["redefinir-accion"]
        }
      ],
      soundscape: "machine",
      difficulty: 283,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-herencia-3-e1",
          prompt: "Solo una clase cambió la acción. ¿Qué muestra?",
          code: [
            "CLASE Tarifa",
            "  ACCION cobrar(viajes)",
            "    RETORNAR viajes * 100",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE TarifaEstudiante HEREDA Tarifa",
            "  ACCION cobrar(viajes)",
            "    RETORNAR viajes * 50",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  lucio <- NUEVO TarifaEstudiante()",
            "  ESCRIBIR lucio.cobrar(4)",
            "FIN"
          ],
          acceptedOutputs: ["200"],
          explanation: "Se usa la acción de TarifaEstudiante, que reemplaza a la heredada. El error típico es cobrar la tarifa de la madre.",
          concept: "redefinir-accion",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-herencia-3-e2",
          prompt: "Un objeto recibe un mensaje. ¿Dónde busca primero la acción?",
          options: [
            "En la clase madre",
            "En su propia clase",
            "En el programa principal",
            "En todas a la vez"
          ],
          correctIndex: 1,
          explanation: "Si la encuentra ahí, no sigue subiendo. El error típico es pensar que la madre tiene prioridad por estar arriba.",
          concept: "redefinir-accion",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-herencia-3-e3",
          prompt: "El postre sin azúcar reemplaza la acción heredada. Completá su nombre:",
          codeTemplate: [
            "CLASE Postre",
            "  ACCION sabor()",
            "    RETORNAR \"dulce\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE SinAzucar HEREDA Postre",
            "  ACCION ___",
            "    RETORNAR \"suave\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO SinAzucar().sabor()",
            "FIN"
          ],
          blanks: [
            {
              options: ["gusto()", "dulce()", "sabor()"],
              correctIndex: 2
            }
          ],
          explanation: "Tiene que llamarse igual para reemplazarla. El error típico es ponerle otro nombre: agrega una acción y la vieja sigue ahí.",
          concept: "redefinir-accion",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "estructura-algoritmo",
            "escribir-salida",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-herencia-4",
      title: "Nacer con la madre",
      summary: "La clase hija usa el constructor de la madre si no escribe el suyo.",
      cards: [
        {
          title: "También se hereda",
          text: "Si la hija no tiene CONSTRUIR, se usa el de la madre. Al crear la hija hay que darle los datos que la madre pide.",
          visual: "inherit-tree",
          teaches: ["constructor-heredado"]
        },
        {
          title: "Un docente es una persona",
          text: "Docente no dice cómo nacer. NUEVO Docente(\"Inés\") usa el constructor de Persona.",
          code: [
            "CLASE Persona",
            "  nombre",
            "  CONSTRUIR(como)",
            "    nombre <- como",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE Docente HEREDA Persona",
            "  ACCION firmar()",
            "    RETORNAR \"Prof. \" + nombre",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ines <- NUEVO Docente(\"Inés\")",
            "  ESCRIBIR ines.firmar()",
            "FIN"
          ],
          output: ["Prof. Inés"],
          teaches: ["constructor-heredado"]
        },
        {
          title: "O el suyo propio",
          text: "Si la hija necesita más datos, escribe su propio CONSTRUIR. En este curso llena ahí también los atributos heredados; muchos lenguajes permiten pedírselo al constructor de la madre.",
          code: [
            "CLASE Persona",
            "  nombre",
            "  CONSTRUIR(como)",
            "    nombre <- como",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE Medica HEREDA Persona",
            "  area",
            "  CONSTRUIR(como, cual)",
            "    nombre <- como",
            "    area <- cual",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  vera <- NUEVO Medica(\"Vera\", \"pediatría\")",
            "  ESCRIBIR vera.nombre, \", \", vera.area",
            "FIN"
          ],
          output: ["Vera, pediatría"],
          teaches: ["constructor-heredado"]
        }
      ],
      soundscape: "machine",
      difficulty: 284,
      exercises: [
        {
          kind: "mc",
          id: "obj-herencia-4-e1",
          prompt: "Fruta pide un peso al crearse y Pera HEREDA Fruta sin constructor propio. ¿Cómo creás una pera?",
          options: [
            "NUEVO Pera()",
            "NUEVO Fruta(Pera)",
            "Pera(180) sin NUEVO",
            "NUEVO Pera(180)"
          ],
          correctIndex: 3,
          explanation: "Pera usa el constructor de Fruta, que pide un dato. El error típico es olvidarlo porque no se ve escrito en Pera.",
          concept: "constructor-heredado",
          requires: ["instancia", "herencia"]
        },
        {
          kind: "predict_output",
          id: "obj-herencia-4-e2",
          prompt: "El monto llega por el constructor de la madre. ¿Qué muestra?",
          code: [
            "CLASE Ticket",
            "  monto",
            "  CONSTRUIR(valor)",
            "    monto <- valor",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE TicketConPropina HEREDA Ticket",
            "  ACCION total()",
            "    RETORNAR monto + monto / 10",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  cena <- NUEVO TicketConPropina(300)",
            "  ESCRIBIR cena.total()",
            "FIN"
          ],
          acceptedOutputs: ["330"],
          explanation: "El monto llega por el constructor heredado y se le suma el 10%. El error típico es pensar que monto quedó sin valor.",
          concept: "constructor-heredado",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "herencia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-herencia-4-e3",
          prompt: "La hija tiene su propio constructor. Completá para que no quede sin nombre:",
          codeTemplate: [
            "CLASE Planeta",
            "  nombre",
            "  CONSTRUIR(como)",
            "    nombre <- como",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE PlanetaConLunas HEREDA Planeta",
            "  lunas",
            "  CONSTRUIR(como, cuantas)",
            "    ___",
            "    lunas <- cuantas",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  marte <- NUEVO PlanetaConLunas(\"Marte\", 2)",
            "  ESCRIBIR marte.nombre, \" tiene \", marte.lunas",
            "FIN"
          ],
          blanks: [
            {
              options: ["lunas <- como", "nombre <- como", "como <- nombre"],
              correctIndex: 1
            }
          ],
          explanation: "Al escribir su constructor, la hija se hace cargo de todos los datos. El error típico es llenar solo los nuevos.",
          concept: "constructor-heredado",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "herencia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        }
      ]
    },
    {
      id: "obj-herencia-5",
      title: "Es un o tiene un",
      summary: "No todo lo que se parece debe heredar.",
      cards: [
        {
          title: "La prueba de la frase",
          text: "¿\"Un auto ES UN motor\"? No: TIENE UN motor. ¿\"Un gato ES UN animal\"? Sí. La frase te dice qué relación usar.",
          visual: "has-a",
          teaches: ["es-o-tiene"]
        },
        {
          title: "Heredar para ahorrar sale caro",
          text: "Que Reloj tenga una acción útil para Cocina no justifica que Cocina herede de Reloj. Heredaría también todo lo que no tiene sentido.",
          teaches: ["es-o-tiene"]
        },
        {
          title: "Bien usada",
          text: "Un taxi es un auto: todo lo del auto le corresponde. Y tiene un marcador, el aparato que cuenta las fichas del viaje: es otro objeto.",
          code: [
            "CLASE Auto",
            "  ruedas <- 4",
            "FIN CLASE",
            "CLASE Marcador",
            "  fichas <- 12",
            "FIN CLASE",
            "CLASE Taxi HEREDA Auto",
            "  marcador <- NUEVO Marcador()",
            "FIN CLASE",
            "INICIO",
            "  movil <- NUEVO Taxi()",
            "  ESCRIBIR movil.ruedas, \" ruedas y \", movil.marcador.fichas, \" fichas\"",
            "FIN"
          ],
          output: ["4 ruedas y 12 fichas"],
          teaches: ["es-o-tiene"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 285,
      exercises: [
        {
          kind: "mc",
          id: "obj-herencia-5-e1",
          prompt: "¿Cuál de estas parejas conviene resolver con herencia?",
          options: [
            "Enfermera y Persona",
            "Hospital y Camilla",
            "Camilla y Rueda",
            "Hospital y Persona"
          ],
          correctIndex: 0,
          explanation: "Una enfermera es una persona. El error típico es usar herencia porque dos cosas aparecen juntas.",
          concept: "es-o-tiene",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-herencia-5-e2",
          prompt: "Alguien hace que Biblioteca herede de Libro \"para tener el título\". ¿Qué está mal?",
          options: [
            "Que Libro debería heredar de Biblioteca",
            "Que falta escribir el constructor",
            "Una biblioteca no es un libro: tiene libros",
            "Nada: así se ahorra escribir un dato"
          ],
          correctIndex: 2,
          explanation: "La relación es \"tiene\", así que va una lista de libros. El error típico es heredar solo para no repetir un atributo.",
          concept: "es-o-tiene",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-herencia-5-e3",
          prompt: "Una cartera tiene un espejo. Completá como corresponde:",
          codeTemplate: [
            "CLASE Espejo",
            "  ACCION reflejar()",
            "    RETORNAR \"te queda bien\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cartera",
            "  espejo <- ___",
            "FIN CLASE",
            "INICIO",
            "  roja <- NUEVO Cartera()",
            "  ESCRIBIR roja.espejo.reflejar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["NUEVO Espejo()", "HEREDA Espejo", "NUEVO Cartera()"],
              correctIndex: 0
            }
          ],
          explanation: "Como lo tiene, lo guarda entre sus datos. El error típico es querer heredar de algo que solo es una parte.",
          concept: "es-o-tiene",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "write_code",
          id: "obj-herencia-5-e4",
          prompt: "Escribí la clase Gato, que hereda de Animal y cambia hablar() para que devuelva miau.",
          starter: [
            "CLASE Animal",
            "  patas <- 4",
            "  ACCION hablar()",
            "    RETORNAR \"...\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  g <- NUEVO Gato()",
            "  LEER cuantas",
            "  g.patas <- cuantas",
            "  ESCRIBIR \"Con \", g.patas, \" patas dice \", g.hablar()",
            "FIN"
          ],
          mustUse: ["HEREDA"],
          tests: [
            { inputs: ["4"], output: ["Con 4 patas dice miau"] },
            { inputs: ["3"], output: ["Con 3 patas dice miau"] }
          ],
          solution: [
            "CLASE Animal",
            "  patas <- 4",
            "  ACCION hablar()",
            "    RETORNAR \"...\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Gato HEREDA Animal",
            "  ACCION hablar()",
            "    RETORNAR \"miau\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  g <- NUEVO Gato()",
            "  LEER cuantas",
            "  g.patas <- cuantas",
            "  ESCRIBIR \"Con \", g.patas, \" patas dice \", g.hablar()",
            "FIN"
          ],
          explanation: "Gato recibe las patas sin escribirlas y solo cambia lo suyo. El error típico es copiar todo Animal en vez de heredar.",
          concept: "redefinir-accion",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "objeto", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
