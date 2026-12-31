import type { Topic } from "@learn/shared";

/** Pensar en funcional */
export const pensar: Topic = {
  id: "func-pensar",
  title: "Pensar en funcional",
  description: "Usar estas ideas en programas de verdad.",
  lessons: [
    {
      id: "func-pensar-1",
      title: "Centro puro, bordes finos",
      summary: "Se decide en el centro con funciones puras y se actúa en los bordes.",
      cards: [
        {
          title: "Primero decidir, después hacer",
          text: "El centro responde \"hay que avisar a estas tres personas\". El borde manda los avisos. Decidir y hacer no se mezclan.",
          visual: "pure-core",
          teaches: ["nucleo-puro"]
        },
        {
          title: "El plan como dato",
          text: "avisos devuelve a quién avisar. No manda nada. Se puede probar con una lista cualquiera.",
          code: [
            "FUNCION avisos(dias)",
            "  RETORNAR FILTRAR(dias, (d) -> d <= 3)",
            "FIN FUNCION",
            "INICIO",
            "  faltan <- [10, 2, 3, 30]",
            "  plan <- avisos(faltan)",
            "  ESCRIBIR \"mandar \", LONGITUD(plan), \" avisos\"",
            "FIN"
          ],
          output: ["mandar 2 avisos"],
          teaches: ["nucleo-puro"]
        },
        {
          title: "Bordes aburridos",
          text: "Si el borde solo hace lo que dice el plan, casi no puede fallar por lógica. Toda la inteligencia está donde es fácil probarla.",
          teaches: ["nucleo-puro"]
        }
      ],
      soundscape: "network",
      difficulty: 346,
      exercises: [
        {
          kind: "mc",
          id: "func-pensar-1-e1",
          prompt: "Un programa decide a quién cobrarle y cobra. ¿Qué parte ponés en el centro puro?",
          options: [
            "El cobro con la tarjeta",
            "El aviso por correo",
            "La decisión de a quién cobrarle",
            "La lectura de la base de datos"
          ],
          correctIndex: 2,
          explanation: "Decidir es calcular; cobrar toca el mundo. El error típico es dejar la decisión metida adentro del cobro.",
          concept: "nucleo-puro",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-pensar-1-e2",
          prompt: "El centro arma el plan de riego. ¿Qué muestra el borde?",
          code: [
            "FUNCION aRegar(humedad)",
            "  RETORNAR FILTRAR(humedad, (h) -> h < 30)",
            "FIN FUNCION",
            "INICIO",
            "  macetas <- [12, 55, 29, 30]",
            "  ESCRIBIR \"regar \", LONGITUD(aRegar(macetas))",
            "FIN"
          ],
          acceptedOutputs: ["regar 2"],
          explanation: "12 y 29 están por debajo de 30. El error típico es incluir la de 30, que no es menor.",
          concept: "nucleo-puro",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-pensar-1-e3",
          prompt: "¿Qué ventaja tiene que el centro devuelva un plan en vez de actuar?",
          options: [
            "Se puede revisar antes de hacer nada",
            "Se ejecuta más rápido",
            "No hace falta ningún borde",
            "El plan se cumple solo"
          ],
          correctIndex: 0,
          explanation: "Es un dato: se mira, se prueba, se corrige. El error típico es olvidar que alguien tiene que ejecutarlo.",
          concept: "nucleo-puro",
          requires: []
        }
      ]
    },
    {
      id: "func-pensar-2",
      title: "Calcular solo lo necesario",
      summary: "La evaluación perezosa hace la cuenta recién cuando alguien la pide.",
      cards: [
        {
          title: "Cocinar a pedido",
          text: "Un restaurante no cocina toda la carta a la mañana: cocina lo que piden. Algunos lenguajes hacen lo mismo con las cuentas.",
          visual: "lazy-take",
          teaches: ["evaluacion-perezosa"]
        },
        {
          title: "Guardar la receta",
          text: "Una función sin llamar es una cuenta pendiente: se hace solo si llega a usarse. Los paréntesis vacíos dicen que no recibe nada.",
          code: [
            "FUNCION caro(n)",
            "  ESCRIBIR \"calculando \", n",
            "  RETORNAR n * n",
            "FIN FUNCION",
            "INICIO",
            "  pendientes <- [() -> caro(3), () -> caro(4)]",
            "  uno <- pendientes[1]",
            "  ESCRIBIR uno()",
            "FIN"
          ],
          output: ["calculando 3", "9"],
          teaches: ["evaluacion-perezosa"]
        },
        {
          title: "Listas sin fin",
          text: "Si solo se calcula lo pedido, hasta se puede describir una lista infinita, como \"todos los pares\", y tomar los primeros cinco.",
          teaches: ["evaluacion-perezosa"]
        }
      ],
      soundscape: "engine",
      difficulty: 347,
      exercises: [
        {
          kind: "mc",
          id: "func-pensar-2-e1",
          prompt: "Hay 1.000 fotos con un filtro lento y la pantalla muestra 6. Con evaluación perezosa, ¿cuántas se procesan?",
          options: ["1.000", "6", "500", "Ninguna"],
          correctIndex: 1,
          explanation: "Solo se hace lo que alguien pide ver. El error típico es suponer que siempre se procesa la lista completa.",
          concept: "evaluacion-perezosa",
          requires: []
        },
        {
          kind: "mc",
          id: "func-pensar-2-e2",
          prompt: "¿Cómo es posible trabajar con una lista infinita?",
          options: [
            "Porque la computadora nunca se llena",
            "Porque se guarda entera en el disco",
            "Porque se repiten los mismos valores",
            "Porque se calcula solo la parte pedida"
          ],
          correctIndex: 3,
          explanation: "Nunca se intenta armar completa. El error típico es imaginarla ya guardada en algún lado.",
          concept: "evaluacion-perezosa",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-pensar-2-e3",
          prompt: "Se piden cuadrados hasta juntar dos mayores que 10. ¿Cuántos se calcularon?",
          code: [
            "INICIO",
            "  n <- 1",
            "  hechos <- 0",
            "  juntos <- 0",
            "  MIENTRAS juntos < 2 HACER",
            "    hechos <- hechos + 1",
            "    SI n * n > 10 ENTONCES",
            "      juntos <- juntos + 1",
            "    FIN SI",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR hechos",
            "FIN"
          ],
          acceptedOutputs: ["5"],
          explanation: "Son 1, 4, 9, 16 y 25: con 25 ya hay dos. El error típico es contar solo los que sirvieron y olvidar los que hubo que probar.",
          concept: "evaluacion-perezosa",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-pensar-3",
      title: "Repartir el trabajo",
      summary: "Si nadie cambia datos compartidos, se puede trabajar en paralelo.",
      cards: [
        {
          title: "Dos cajas, una fila",
          text: "Dos cajeros cobran a la vez si cada uno tiene su caja. Si comparten la misma y la tocan juntos, las cuentas se mezclan.",
          visual: "parallel-split",
          teaches: ["paralelo"]
        },
        {
          title: "Partes y unión",
          text: "Se parte la lista, cada uno reduce su parte y al final se juntan los resultados. Con la suma da lo mismo que hacerlo todo junto.",
          code: [
            "INICIO",
            "  a <- REDUCIR([10, 20], (t, n) -> t + n, 0)",
            "  b <- REDUCIR([30, 40], (t, n) -> t + n, 0)",
            "  ESCRIBIR a + b",
            "FIN"
          ],
          output: ["100"],
          teaches: ["paralelo"]
        },
        {
          title: "No todo se puede partir",
          text: "Si un paso necesita el resultado del anterior, no hay forma de hacerlos a la vez. Partir ayuda cuando las partes no dependen entre sí.",
          teaches: ["paralelo"]
        }
      ],
      soundscape: "machine",
      difficulty: 348,
      exercises: [
        {
          kind: "mc",
          id: "func-pensar-3-e1",
          prompt: "¿Por qué las funciones puras se pueden correr a la vez sin problemas?",
          options: [
            "Porque ninguna cambia datos de las otras",
            "Porque son siempre más cortas",
            "Porque se ejecutan en orden alfabético",
            "Porque no devuelven resultados"
          ],
          correctIndex: 0,
          explanation: "Cada una trabaja con lo que recibió. El error típico es atribuirlo a la velocidad y no a la falta de datos compartidos.",
          concept: "paralelo",
          requires: []
        },
        {
          kind: "mc",
          id: "func-pensar-3-e2",
          prompt: "¿Cuál de estas tareas NO se puede repartir para hacer a la vez?",
          options: [
            "Achicar 500 fotos sueltas",
            "Contar las palabras de 80 libros",
            "Pasos que usan el resultado anterior",
            "Traducir 30 carteles"
          ],
          correctIndex: 2,
          explanation: "El segundo paso tiene que esperar al primero. El error típico es creer que con más trabajadores todo va más rápido.",
          concept: "paralelo",
          requires: ["operadores-logicos"]
        },
        {
          kind: "predict_output",
          id: "func-pensar-3-e3",
          prompt: "Cada parte busca su mayor y después se comparan. ¿Qué muestra?",
          code: [
            "FUNCION mayor(a, b)",
            "  SI a > b ENTONCES",
            "    RETORNAR a",
            "  FIN SI",
            "  RETORNAR b",
            "FIN FUNCION",
            "INICIO",
            "  a <- [7, 40]",
            "  b <- [25, 31]",
            "  x <- REDUCIR(a, mayor, a[1])",
            "  y <- REDUCIR(b, mayor, b[1])",
            "  ESCRIBIR mayor(x, y)",
            "FIN"
          ],
          acceptedOutputs: ["40"],
          explanation: "Los mayores de cada parte son 40 y 31, y gana 40. El error típico es sumar los dos resultados como si fuera una suma repartida.",
          concept: "paralelo",
          requires: [
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "comparaciones",
            "posicion-lista"
          ]
        }
      ]
    },
    {
      id: "func-pensar-4",
      title: "Cuándo conviene",
      summary: "Es una herramienta: brilla en unas cosas y estorba en otras.",
      cards: [
        {
          title: "Donde brilla",
          text: "Transformar datos, calcular, validar, armar informes. Entra algo, sale algo, y nada cambia en el camino.",
          visual: "function-pipeline",
          teaches: ["cuando-funcional"]
        },
        {
          title: "Donde cuesta",
          text: "Un juego con mil cosas que se mueven, o un programa que casi todo el tiempo lee y escribe. Ahí el estado es el corazón del problema.",
          teaches: ["cuando-funcional"]
        },
        {
          title: "Mezclar es normal",
          text: "Muchos programas usan funciones puras para los cálculos y otras formas para la pantalla y los datos guardados. Nadie te pide elegir una sola.",
          visual: "paradigm-mix",
          teaches: ["cuando-funcional"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 349,
      exercises: [
        {
          kind: "mc",
          id: "func-pensar-4-e1",
          prompt: "¿Para cuál de estas tareas encaja mejor el estilo funcional?",
          options: [
            "Mover cien naves en un juego",
            "Controlar las luces de un edificio",
            "Atender los clics de una pantalla",
            "Calcular los impuestos de una lista de ventas"
          ],
          correctIndex: 3,
          explanation: "Entra una lista y sale un resultado. El error típico es pensar que cualquier tarea se beneficia por igual.",
          concept: "cuando-funcional",
          requires: []
        },
        {
          kind: "mc",
          id: "func-pensar-4-e2",
          prompt: "En tu equipo el código usa bucles y anda bien. Aprendiste REDUCIR. ¿Qué hacés?",
          options: [
            "Cambiar todos los bucles hoy mismo",
            "Usarlo donde deje el código más claro",
            "No usarlo nunca en ese código",
            "Usarlo solo en funciones largas"
          ],
          correctIndex: 1,
          explanation: "La claridad decide. El error típico es reescribir lo que ya funciona solo para usar la herramienta nueva.",
          concept: "cuando-funcional",
          requires: ["reducir"]
        },
        {
          kind: "fill_blank",
          id: "func-pensar-4-e3",
          prompt: "El cálculo va en una función pura. Completá el borde para mostrar el total de las ventas 70 y 30:",
          codeTemplate: [
            "FUNCION total(ventas)",
            "  RETORNAR REDUCIR(ventas, (t, v) -> t + v, 0)",
            "FIN FUNCION",
            "INICIO",
            "  ___",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "ESCRIBIR total([70, 30])",
                "x <- total([70, 30])",
                "ESCRIBIR total([70])"
              ],
              correctIndex: 0
            }
          ],
          explanation: "El borde pide el cálculo y lo muestra. El error típico es calcular, guardar el valor y olvidarse de mostrarlo.",
          concept: "cuando-funcional",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-pensar-5",
      title: "El informe de ventas",
      summary: "Un programa completo: filtrar, transformar, reducir y mostrar.",
      cards: [
        {
          title: "El pedido",
          text: "\"De las ventas de más de 100, aplicá 10% de comisión y decime el total. Si no hay ninguna, avisá.\" Cuatro ideas, cuatro piezas.",
          visual: "problem-breakdown",
          teaches: ["disenar-funcional"]
        },
        {
          title: "Las piezas juntas",
          text: "comision es una función chica. comisiones arma la cadena. El borde muestra.",
          code: [
            "FUNCION comision(v)",
            "  RETORNAR v / 10",
            "FIN FUNCION",
            "FUNCION comisiones(ventas)",
            "  grandes <- FILTRAR(ventas, (v) -> v > 100)",
            "  SI LONGITUD(grandes) == 0 ENTONCES",
            "    RETORNAR NADA",
            "  FIN SI",
            "  RETORNAR REDUCIR(TRANSFORMAR(grandes, comision), (t, c) -> t + c, 0)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR comisiones([50, 200, 300])",
            "  ESCRIBIR comisiones([20]) == NADA",
            "FIN"
          ],
          output: ["50", "verdadero"],
          teaches: ["disenar-funcional"]
        },
        {
          title: "Lo que lograste",
          text: "Cada pieza se prueba sola, nada cambia por sorpresa y el programa se lee como el pedido. De eso se trata pensar en funcional.",
          visual: "pure-core",
          teaches: ["disenar-funcional"]
        }
      ],
      soundscape: "orbit",
      difficulty: 350,
      exercises: [
        {
          kind: "mc",
          id: "func-pensar-5-e1",
          prompt: "Un informe filtra ventas, calcula la comisión de cada una y las suma. La comisión pasa de 10% a 15%. ¿Qué tocás?",
          options: [
            "La función que filtra",
            "El borde que muestra",
            "La función de la comisión",
            "Todas las funciones"
          ],
          correctIndex: 2,
          explanation: "Solo cambia cómo se calcula cada una. El error típico es reescribir toda la cadena por un cambio chico.",
          concept: "disenar-funcional",
          requires: []
        },
        {
          kind: "order_steps",
          id: "func-pensar-5-e2",
          prompt: "Ordená: elegir las notas aprobadas, pasarlas a porcentaje y mostrar el total:",
          steps: [
            "INICIO",
            "notas <- [4, 8, 10]",
            "aprobadas <- FILTRAR(notas, (n) -> n >= 6)",
            "porcentajes <- TRANSFORMAR(aprobadas, (n) -> n * 10)",
            "ESCRIBIR REDUCIR(porcentajes, (t, p) -> t + p, 0)",
            "FIN"
          ],
          explanation: "Filtrar, transformar y reducir, cada uno con la lista del anterior. El error típico es reducir antes de convertir.",
          concept: "disenar-funcional",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "func-pensar-5-e3",
          prompt: "La lista dice cuántas camas libres tiene cada habitación. Se cobran 50 por cada habitación con lugar. ¿Qué muestra?",
          code: [
            "FUNCION ingreso(libres, precio)",
            "  RETORNAR LONGITUD(libres) * precio",
            "FIN FUNCION",
            "INICIO",
            "  camas <- [2, 0, 1, 3]",
            "  libres <- FILTRAR(camas, (c) -> c > 0)",
            "  ESCRIBIR ingreso(libres, 50)",
            "FIN"
          ],
          acceptedOutputs: ["150"],
          explanation: "Hay tres habitaciones con camas, y 3 por 50 es 150. El error típico es sumar las camas y responder 300.",
          concept: "disenar-funcional",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-pensar-5-e4",
          prompt: "Cada hora se paga 20. Completá para mostrar el total a pagar:",
          codeTemplate: [
            "INICIO",
            "  horas <- [3, 5]",
            "  pagos <- TRANSFORMAR(horas, (h) -> h * 20)",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "REDUCIR(horas, (t, p) -> t + p, 0)",
                "LONGITUD(pagos)",
                "REDUCIR(pagos, (t, p) -> t + p, 0)"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Se reducen los pagos, no las horas. El error típico es usar la lista de antes de transformar.",
          concept: "disenar-funcional",
          requires: [
            "funcion-anonima",
            "transformar-lista",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "func-pensar-5-e5",
          prompt: "Escribí la función totalGrandes(ventas), que suma solo las ventas mayores que 100. Sin bucles.",
          starter: [
            "INICIO",
            "  LEER v",
            "  ESCRIBIR totalGrandes([v, 50, 200])",
            "  ESCRIBIR totalGrandes([10])",
            "FIN"
          ],
          mustUse: ["FILTRAR", "REDUCIR"],
          avoid: ["PARA", "MIENTRAS"],
          tests: [
            { inputs: ["300"], output: ["500", "0"] },
            { inputs: ["100"], output: ["200", "0"] }
          ],
          solution: [
            "FUNCION totalGrandes(ventas)",
            "  grandes <- FILTRAR(ventas, (v) -> v > 100)",
            "  RETORNAR REDUCIR(grandes, (t, v) -> t + v, 0)",
            "FIN FUNCION",
            "INICIO",
            "  LEER v",
            "  ESCRIBIR totalGrandes([v, 50, 200])",
            "  ESCRIBIR totalGrandes([10])",
            "FIN"
          ],
          explanation: "Filtrar y sumar son dos pasos separados. El error típico es no pensar en la lista sin grandes: arrancar en 0 ya lo resuelve.",
          concept: "disenar-funcional",
          requires: ["filtrar-lista", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "funcion", "fin-funcion", "retornar", "listas", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
