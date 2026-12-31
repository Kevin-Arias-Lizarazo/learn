import type { Topic } from "@learn/shared";

/** Clases y objetos */
export const clases: Topic = {
  id: "obj-clases",
  title: "Clases y objetos",
  description: "El molde y las cosas que se hacen con él.",
  lessons: [
    {
      id: "obj-clases-1",
      title: "El molde",
      summary: "Una clase describe cómo son los objetos que se crean con ella.",
      cards: [
        {
          title: "Uno no alcanza",
          text: "Con OBJETO escribías una sola cosa. Si necesitás veinte perros, no vas a escribir veinte veces lo mismo: hace falta un molde.",
          visual: "class-mold",
          teaches: ["clase-molde", "instancia"]
        },
        {
          title: "Ese molde es una clase",
          text: "Una clase dice qué datos tienen y qué saben hacer sus objetos. Cada objeto que sale del molde tiene sus propios valores.",
          visual: "class-mold",
          teaches: ["clase-molde", "instancia"]
        },
        {
          title: "Cómo se ve",
          text: "La clase Perro dice que cada perro tiene nombre y edad. NUEVO usa el molde y crea un objeto, que acá se llama rocco.",
          code: [
            "CLASE Perro",
            "  nombre <- \"sin nombre\"",
            "  edad <- 0",
            "FIN CLASE",
            "INICIO",
            "  rocco <- NUEVO Perro()",
            "  ESCRIBIR rocco.edad",
            "FIN"
          ],
          output: ["0"],
          teaches: ["clase-molde", "instancia"]
        }
      ],
      soundscape: "machine",
      difficulty: 251,
      exercises: [
        {
          kind: "mc",
          id: "obj-clases-1-e1",
          prompt: "El plano de una casa y las diez casas construidas con él. ¿Qué sería la clase?",
          options: [
            "La primera casa",
            "El plano",
            "Las diez casas juntas",
            "El barrio donde están"
          ],
          correctIndex: 1,
          explanation: "El plano describe cómo son las casas, pero no es una casa. El error típico es elegir la primera, que ya es un objeto.",
          concept: "clase-molde",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-clases-1-e2",
          prompt: "En rocco <- NUEVO Perro(), ¿qué es rocco?",
          options: [
            "Otra clase, parecida a Perro",
            "El nombre de un dato de Perro",
            "Una copia del molde sin datos",
            "Un objeto creado con la clase Perro"
          ],
          correctIndex: 3,
          explanation: "NUEVO crea un objeto y rocco es el nombre con que lo usás. El error típico es confundir el objeto con la clase.",
          concept: "instancia",
          requires: ["asignacion"]
        },
        {
          kind: "fill_blank",
          id: "obj-clases-1-e3",
          prompt: "Completá para crear una lámpara a partir de su clase:",
          codeTemplate: [
            "CLASE Lampara",
            "  color <- \"blanco\"",
            "FIN CLASE",
            "INICIO",
            "  mesa <- ___ Lampara()",
            "  ESCRIBIR mesa.color",
            "FIN"
          ],
          blanks: [
            {
              options: ["CLASE", "NUEVO", "LEER"],
              correctIndex: 1
            }
          ],
          explanation: "NUEVO usa el molde para crear un objeto. El error típico es escribir CLASE, que describe el molde pero no crea nada.",
          concept: "instancia",
          requires: [
            "clase-molde",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "leer-entrada",
            "asignacion"
          ]
        }
      ]
    },
    {
      id: "obj-clases-2",
      title: "Crear y llenar",
      summary: "Cada objeto se crea con NUEVO y recibe sus propios valores.",
      cards: [
        {
          title: "Dos objetos del mismo molde",
          text: "Podés usar NUEVO todas las veces que quieras. Cada vez aparece un objeto distinto, con los datos que marca la clase.",
          visual: "class-mold",
          teaches: ["instancia", "clase-molde"]
        },
        {
          title: "Darles sus valores",
          text: "Con el punto llegás a un dato del objeto y le guardás un valor. Cambiar a nina no toca a rocco.",
          code: [
            "CLASE Perro",
            "  nombre <- \"sin nombre\"",
            "  edad <- 0",
            "FIN CLASE",
            "INICIO",
            "  rocco <- NUEVO Perro()",
            "  nina <- NUEVO Perro()",
            "  rocco.nombre <- \"Rocco\"",
            "  nina.nombre <- \"Nina\"",
            "  ESCRIBIR rocco.nombre",
            "  ESCRIBIR nina.nombre",
            "FIN"
          ],
          output: ["Rocco", "Nina"],
          teaches: ["instancia"]
        },
        {
          title: "Lo que no tocaste",
          text: "Los datos que no cambiaste siguen con el valor que puso la clase. Por eso conviene que ese valor inicial tenga sentido.",
          teaches: ["instancia"]
        }
      ],
      soundscape: "machine",
      difficulty: 252,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-clases-2-e1",
          prompt: "Solo se cambió un precio. ¿Qué muestra?",
          code: [
            "CLASE Producto",
            "  precio <- 10",
            "FIN CLASE",
            "INICIO",
            "  pan <- NUEVO Producto()",
            "  leche <- NUEVO Producto()",
            "  leche.precio <- 25",
            "  ESCRIBIR pan.precio + leche.precio",
            "FIN"
          ],
          acceptedOutputs: ["35"],
          explanation: "pan conserva el 10 de la clase y leche vale 25. El error típico es creer que el cambio alcanza a los dos y responder 50.",
          concept: "instancia",
          requires: [
            "clase-molde",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "obj-clases-2-e2",
          prompt: "Ordená para crear un gato, ponerle nombre y mostrarlo:",
          steps: [
            "CLASE Gato",
            "nombre <- \"michi\"",
            "FIN CLASE",
            "INICIO",
            "felix <- NUEVO Gato()",
            "felix.nombre <- \"Félix\"",
            "ESCRIBIR felix.nombre",
            "FIN"
          ],
          explanation: "Primero el molde, después el objeto, después su nombre. El error típico es usar el objeto antes de crearlo.",
          concept: "instancia",
          requires: [
            "clase-molde",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "obj-clases-2-e3",
          prompt: "Usaste NUEVO Perro() tres veces. ¿Cuántas clases y cuántos objetos hay?",
          options: [
            "Una clase y tres objetos",
            "Tres clases y un objeto",
            "Tres clases y tres objetos",
            "Una clase y un objeto"
          ],
          correctIndex: 0,
          explanation: "El molde es uno solo y se usó tres veces. El error típico es contar una clase por cada objeto.",
          concept: "instancia",
          requires: []
        }
      ]
    },
    {
      id: "obj-clases-3",
      title: "Clase no es objeto",
      summary: "La clase describe; el objeto existe y tiene valores.",
      cards: [
        {
          title: "Una describe, el otro es",
          text: "\"Los perros tienen edad\" habla de la clase. \"Rocco tiene 3 años\" habla de un objeto. Son dos planos distintos.",
          visual: "class-mold",
          teaches: ["clase-o-objeto"]
        },
        {
          title: "Mayúscula y minúscula",
          text: "Para no confundirlos, en este curso las clases empiezan con mayúscula y los objetos con minúscula: Perro es la clase, rocco es el objeto.",
          teaches: ["clase-o-objeto"]
        },
        {
          title: "Una clase sola no hace nada",
          text: "Este programa describe un reloj pero nunca crea uno. No hay ningún reloj, así que solo se ve el aviso.",
          code: [
            "CLASE Reloj",
            "  hora <- 12",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR \"Todavía no hay relojes\"",
            "FIN"
          ],
          output: ["Todavía no hay relojes"],
          teaches: ["clase-o-objeto"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 253,
      exercises: [
        {
          kind: "mc",
          id: "obj-clases-3-e1",
          prompt: "¿Cuál de estas frases habla de un objeto y no de una clase?",
          options: [
            "Un auto tiene una cantidad de kilómetros",
            "Todos los autos pueden frenar",
            "El auto de Marta tiene 80.000 kilómetros",
            "Un auto se describe con marca y color"
          ],
          correctIndex: 2,
          explanation: "Es la única que habla de un auto concreto con su valor. El error típico es elegir una descripción general.",
          concept: "clase-o-objeto",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-clases-3-e2",
          prompt: "Alguien escribe la clase Alumno y pregunta por qué no aparece ningún alumno. ¿Qué falta?",
          options: [
            "Escribir la clase otra vez",
            "Ponerle mayúscula al nombre",
            "Agregarle más datos a la clase",
            "Crear alguno con NUEVO"
          ],
          correctIndex: 3,
          explanation: "La clase solo describe cómo serían. El error típico es creer que con escribir el molde ya existen los objetos.",
          concept: "clase-o-objeto",
          requires: ["instancia"]
        },
        {
          kind: "mc",
          id: "obj-clases-3-e3",
          prompt: "En este curso, ¿qué te dice que Mesa va con mayúscula y mesa1 con minúscula?",
          options: [
            "Que Mesa es más importante que mesa1",
            "Que Mesa es la clase y mesa1 un objeto",
            "Que mesa1 está mal escrito",
            "Que las dos son clases distintas"
          ],
          correctIndex: 1,
          explanation: "Es una costumbre para distinguir el molde de lo que sale de él. El error típico es leerlo como una cuestión de ortografía.",
          concept: "clase-o-objeto",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-clases-3-e4",
          prompt: "Completá para mostrar el piso del ascensor que se creó:",
          codeTemplate: [
            "CLASE Ascensor",
            "  piso <- 1",
            "FIN CLASE",
            "INICIO",
            "  norte <- NUEVO Ascensor()",
            "  norte.piso <- 7",
            "  ESCRIBIR ___.piso",
            "FIN"
          ],
          blanks: [
            {
              options: ["norte", "Ascensor", "piso"],
              correctIndex: 0
            }
          ],
          explanation: "El valor 7 lo tiene el objeto norte. El error típico es preguntárselo a la clase, que solo describe.",
          concept: "clase-o-objeto",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        }
      ]
    },
    {
      id: "obj-clases-4",
      title: "Qué va en la clase",
      summary: "Una clase guarda solo lo que el problema necesita.",
      cards: [
        {
          title: "Mirar y elegir",
          text: "Una persona tiene mil datos: altura, sueños, talle. Para un turno médico alcanza con nombre, teléfono y cobertura.",
          teaches: ["elegir-datos"]
        },
        {
          title: "Depende del problema",
          text: "La misma persona, en un gimnasio, necesita peso y rutina. No hay una clase Persona correcta para todo: hay una para cada problema.",
          visual: "class-mold",
          teaches: ["elegir-datos"]
        },
        {
          title: "Datos y acciones",
          text: "Los sustantivos del enunciado suelen ser clases o datos; los verbos, acciones. \"Una tarjeta tiene saldo y se carga\" ya te da media clase.",
          code: [
            "CLASE Tarjeta",
            "  saldo <- 0",
            "  ACCION cargar(monto)",
            "    saldo <- saldo + monto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  sube <- NUEVO Tarjeta()",
            "  sube.cargar(500)",
            "  ESCRIBIR sube.saldo",
            "FIN"
          ],
          output: ["500"],
          teaches: ["elegir-datos"]
        }
      ],
      soundscape: "memory",
      difficulty: 254,
      exercises: [
        {
          kind: "mc",
          id: "obj-clases-4-e1",
          prompt: "Hacés un programa para prestar bicicletas. ¿Qué dato de la bicicleta NO hace falta?",
          options: [
            "Si está prestada o libre",
            "El número que la identifica",
            "La marca de los pedales",
            "La estación donde está"
          ],
          correctIndex: 2,
          explanation: "Ese dato no ayuda a prestarla. El error típico es guardar todo \"por las dudas\" y llenar la clase de cosas sin uso.",
          concept: "elegir-datos",
          requires: ["operadores-logicos"]
        },
        {
          kind: "mc",
          id: "obj-clases-4-e2",
          prompt: "\"El socio paga la cuota.\" En esa frase, ¿qué es \"paga\"?",
          options: ["Una acción", "Una clase", "Un dato", "Un objeto"],
          correctIndex: 0,
          explanation: "Es un verbo: algo que el socio hace. El error típico es convertir cada palabra del enunciado en una clase.",
          concept: "elegir-datos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-clases-4-e3",
          prompt: "¿Qué muestra esta parada de colectivos?",
          code: [
            "CLASE Parada",
            "  esperando <- 4",
            "  ACCION subir(cuantos)",
            "    esperando <- esperando - cuantos",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  plaza <- NUEVO Parada()",
            "  plaza.subir(3)",
            "  ESCRIBIR \"Esperan \", plaza.esperando",
            "FIN"
          ],
          acceptedOutputs: ["Esperan 1"],
          explanation: "De los 4 suben 3 y queda 1. El error típico es responder con cuántos subieron.",
          concept: "elegir-datos",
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
      id: "obj-clases-5",
      title: "Muchos objetos en una lista",
      summary: "Los objetos se pueden guardar en una lista y recorrer.",
      cards: [
        {
          title: "Una lista de objetos",
          text: "Una lista puede guardar objetos, igual que guarda números. En cada posición hay uno, con sus propios datos. Si escribís NUEVO entre los corchetes, el objeto se crea ahí mismo.",
          visual: "list-boxes",
          teaches: ["lista-objetos"]
        },
        {
          title: "Recorrerla",
          text: "El bucle pasa por cada objeto. alumnos[i] es un alumno entero, y con el punto llegás a su nota.",
          code: [
            "CLASE Alumno",
            "  nota <- 0",
            "FIN CLASE",
            "INICIO",
            "  eva <- NUEVO Alumno()",
            "  eva.nota <- 9",
            "  tomi <- NUEVO Alumno()",
            "  tomi.nota <- 5",
            "  alumnos <- [eva, tomi]",
            "  PARA i <- 1 HASTA LONGITUD(alumnos) HACER",
            "    ESCRIBIR alumnos[i].nota",
            "  FIN PARA",
            "FIN"
          ],
          output: ["9", "5"],
          teaches: ["lista-objetos"]
        },
        {
          title: "Una clase, cualquier cantidad",
          text: "Con dos alumnos o con dos mil, la clase y el bucle son los mismos. Esa es la gracia de tener un molde.",
          visual: "list-traverse",
          teaches: ["lista-objetos"]
        }
      ],
      soundscape: "network",
      difficulty: 255,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-clases-5-e1",
          prompt: "Se suman los kilos de cada caja. ¿Qué muestra?",
          code: [
            "CLASE Caja",
            "  kilos <- 2",
            "FIN CLASE",
            "INICIO",
            "  pesada <- NUEVO Caja()",
            "  pesada.kilos <- 8",
            "  carga <- [NUEVO Caja(), pesada, NUEVO Caja()]",
            "  total <- 0",
            "  PARA i <- 1 HASTA LONGITUD(carga) HACER",
            "    total <- total + carga[i].kilos",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation: "Dos cajas pesan 2 y una pesa 8. El error típico es contar tres cajas de 2 y responder 6.",
          concept: "lista-objetos",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-clases-5-e2",
          prompt: "Completá para mostrar el nombre de cada planta de la lista:",
          codeTemplate: [
            "CLASE Planta",
            "  nombre <- \"helecho\"",
            "FIN CLASE",
            "INICIO",
            "  balcon <- [NUEVO Planta(), NUEVO Planta()]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR ___",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [
            {
              options: ["balcon.nombre", "nombre[i]", "balcon[i].nombre"],
              correctIndex: 2
            }
          ],
          explanation: "Primero se elige la posición y después el dato. El error típico es pedirle el nombre a la lista entera.",
          concept: "lista-objetos",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "mc",
          id: "obj-clases-5-e3",
          prompt: "En equipo[2].dorsal, ¿qué es equipo[2]?",
          options: [
            "El número de camiseta 2",
            "El objeto que está en la posición 2",
            "La clase del segundo equipo",
            "La cantidad de jugadores"
          ],
          correctIndex: 1,
          explanation: "Los corchetes eligen un objeto y el punto, uno de sus datos. El error típico es confundir la posición con el valor del dato.",
          concept: "lista-objetos",
          requires: ["posicion-lista"]
        },
        {
          kind: "write_code",
          id: "obj-clases-5-e4",
          prompt: "Escribí la clase Planta, con altura en 0. Creá una en la variable rosa, leé un número, guardalo en su altura y mostrala.",
          mustUse: ["CLASE", "NUEVO"],
          tests: [
            { inputs: ["12"], output: ["12"] },
            { inputs: ["40"], output: ["40"] }
          ],
          solution: [
            "CLASE Planta",
            "  altura <- 0",
            "FIN CLASE",
            "INICIO",
            "  rosa <- NUEVO Planta()",
            "  LEER h",
            "  rosa.altura <- h",
            "  ESCRIBIR rosa.altura",
            "FIN"
          ],
          explanation: "La clase es el molde, y NUEVO crea el objeto. El error típico es escribir Planta.altura, que le habla al molde y no a la rosa.",
          concept: "clase-molde",
          requires: ["mensaje", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "instancia"]
        }
      ]
    }
  ]
};
