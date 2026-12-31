import type { Topic } from "@learn/shared";

/** Probar con casos */
export const probarCasos: Topic = {
  id: "algo-casos",
  title: "Probar con casos",
  description:
    "Casos normales, borde e inválidos: cómo se eligen, se leen y se comparan con el resultado esperado.",
  lessons: [
    {
      id: "algo-casos-1",
      title: "Qué es probar con casos",
      summary:
        "Probar un algoritmo es ejecutarlo con casos normales, borde e inválidos y comparar lo obtenido con el resultado esperado.",
      cards: [
        {
          title: "Tres clases de casos",
          text: "Probar un algoritmo es ejecutarlo con casos: normal (dato común), borde (límite), inválido (dato que no corresponde) y comparar lo obtenido con el resultado esperado.",
          visual: "test-cases",
          teaches: ["casos-prueba", "caso-normal", "caso-borde", "caso-invalido", "resultado-esperado"]
        },
        {
          title: "Para qué sirven",
          text: "Probar con casos no es buscar si el algoritmo te gusta: es revisar si da el resultado esperado en situaciones distintas. Un solo caso no alcanza para confiar.",
          visual: "test-cases",
          teaches: ["casos-prueba", "resultado-esperado"]
        },
        {
          title: "El mismo programa con dos entradas",
          text: "Entrada: 10. Con 20 el programa mostraría Mayor; fijate cómo cambia la rama según la edad.",
          code: [
            "INICIO",
            "  LEER edad",
            "  SI edad >= 18 ENTONCES",
            "    ESCRIBIR \"Mayor\"",
            "  SI NO",
            "    ESCRIBIR \"Menor\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["Menor"],
          visual: "test-cases",
          teaches: ["casos-prueba", "caso-normal", "caso-borde"]
        }
      ],
      soundscape: "orbit",
      difficulty: 106,
      exercises: [
        {
          kind: "mc",
          id: "algo-casos-1-e1",
          prompt: "¿Para qué sirve probar un algoritmo con casos normales, borde e inválidos?",
          options: ["Para cambiar el algoritmo hasta que muestre otra cosa", "Para comprobar que el caso normal funciona una vez", "Para saltar la revisión de las propiedades del algoritmo", "Para comparar lo que da con el resultado esperado"],
          correctIndex: 3,
          explanation:
            "Cada caso tiene un resultado esperado y la prueba compara lo obtenido con ese valor. El error típico es creer que probar es solo ejecutar una vez sin comparar.",
          concept: "casos-prueba",
          requires: ["resultado-esperado"]
        },
        {
          kind: "mc",
          id: "algo-casos-1-e2",
          prompt:
            "Un algoritmo que calcula una compra acepta de 1 a 10 productos. ¿Cuál es un caso borde?",
          options: ["Comprar 1 producto, justo en el límite", "Comprar 0 productos, fuera del rango", "Comprar 12 productos, fuera del rango", "Comprar 5 productos, un valor corriente"],
          correctIndex: 0,
          explanation:
            "El caso borde está justo en el límite que acepta el algoritmo, como 1 producto. El error típico es confundir el límite con un valor común o con uno inválido.",
          concept: "caso-borde",
          requires: ["caso-normal", "caso-invalido"]
        },
        {
          kind: "predict_output",
          id: "algo-casos-1-e3",
          prompt: "En un algoritmo que acepta n >= 0, para el borde n = 0, ¿qué texto muestra el algoritmo?",
          code: [
            "INICIO",
            "  n <- 0",
            "  SI n >= 0 ENTONCES",
            "    ESCRIBIR \"Válido\"",
            "  SI NO",
            "    ESCRIBIR \"Inválido\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["Válido"],
          explanation:
            "Cero cumple n >= 0, así que el algoritmo lo acepta y muestra Válido. El error típico es usar > en lugar de >= y rechazar justo el borde.",
          concept: "caso-borde",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-casos-2",
      title: "Leer un caso de prueba",
      summary:
        "Un caso de prueba tiene una entrada y un resultado esperado. Leerlo es ejecutar con esa entrada y comparar el resultado obtenido.",
      cards: [
        {
          title: "Entrada y esperado",
          text: "Un caso de prueba tiene una entrada y un resultado esperado. Para leerlo, ejecutá el algoritmo con esa entrada y compará lo que sale con lo esperado.",
          visual: "test-cases",
          teaches: ["leer-caso", "resultado-esperado"]
        },
        {
          title: "Anotar en tabla",
          text: "Anotá cada caso en una fila: entrada, resultado esperado y resultado obtenido. Entrada: 4; mirá la salida que se guarda para comparar.",
          code: [
            "INICIO",
            "  LEER a",
            "  ESCRIBIR a * 2",
            "FIN"
          ],
          output: ["8"],
          visual: "test-cases",
          teaches: ["leer-caso", "resultado-esperado", "casos-prueba"]
        },
        {
          title: "Si no coincide",
          text: "Si el resultado obtenido no coincide con el esperado, no lo ignores: anotá la entrada que lo hizo fallar y revisá el paso que puede estar mal.",
          visual: "test-cases",
          teaches: ["leer-caso"]
        }
      ],
      soundscape: "memory",
      difficulty: 107,
      exercises: [
        {
          kind: "mc",
          id: "algo-casos-2-e1",
          prompt:
            "Un caso de prueba dice entrada 3 y resultado esperado 9. El algoritmo muestra 6. ¿Qué significa?",
          options: ["El caso pasa porque el algoritmo mostró algo", "El caso falla porque 6 no coincide con 9", "El caso es inválido porque la entrada 3 no es un caso normal", "El caso pasa porque 6 está cerca de 9"],
          correctIndex: 1,
          explanation:
            "La prueba compara lo obtenido con lo esperado: 6 y 9 no coinciden, así que el caso falla. El error típico es conformarse con que el algoritmo muestre un número.",
          concept: "leer-caso",
          requires: ["casos-prueba", "resultado-esperado"]
        },
        {
          kind: "order_steps",
          id: "algo-casos-2-e2",
          prompt: 'Si la persona escribe "9", ordená la decisión que dice si es múltiplo de 3:',
          steps: [
            "INICIO",
            "LEER n",
            "resto <- n MOD 3",
            "SI resto == 0 ENTONCES",
            "ESCRIBIR \"Sí\"",
            "SI NO",
            "ESCRIBIR \"No\"",
            "FIN SI",
            "FIN"
          ],
          explanation:
            "Primero se guarda el número y el resto con MOD, después se evalúa el resto y se muestra la rama que corresponde. El error típico es mostrar Sí antes de revisar la condición.",
          concept: "leer-caso",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "leer-entrada",
            "comparaciones",
            "operador-mod",
            "condicion-si",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-casos-2-e3",
          prompt: "Completá la salida del caso inválido para n = 12:",
          codeTemplate: [
            "INICIO",
            "  n <- 12",
            "  SI n >= 1 Y n <= 10 ENTONCES",
            "    ESCRIBIR \"Dentro\"",
            "  SI NO",
            "    ESCRIBIR ___",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["\"Doce\"", "\"Fuera\"", "\"Dentro\""], correctIndex: 1 }],
          explanation:
            "Con 12 la condición es falsa y corre la rama del SI NO, que debe avisar que el valor queda fuera. El error típico es repetir Dentro y no distinguir el caso inválido.",
          concept: "leer-caso",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "comparaciones",
            "operadores-logicos",
            "condicion-si",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-casos-3",
      title: "Escribir casos de prueba",
      summary:
        "Para escribir buenos casos se elige una entrada normal, una borde y una inválida, cada una con su resultado esperado concreto.",
      cards: [
        {
          title: "Elegir los tres casos",
          text: "Para cada algoritmo elegí al menos un caso normal, uno borde y uno inválido. Así probás lo corriente, los límites y lo que no debería pasar.",
          visual: "test-cases",
          teaches: ["escribir-casos", "caso-normal", "caso-borde", "caso-invalido"]
        },
        {
          title: "Un caso, un esperado",
          text: "Cada caso de prueba tiene una entrada concreta y un resultado esperado concreto. No sirve escribir que debe andar: escribí el valor exacto que esperás.",
          visual: "test-cases",
          teaches: ["escribir-casos", "resultado-esperado"]
        },
        {
          title: "Ejemplo",
          text: "Un caso borde es la nota 6. Entrada: 6; fijate si el programa aprueba justo en el límite.",
          code: [
            "INICIO",
            "  LEER nota",
            "  SI nota >= 6 ENTONCES",
            "    ESCRIBIR \"Aprobado\"",
            "  SI NO",
            "    ESCRIBIR \"Desaprobado\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["Aprobado"],
          visual: "test-cases",
          teaches: ["escribir-casos"]
        }
      ],
      soundscape: "terminal",
      difficulty: 108,
      exercises: [
        {
          kind: "mc",
          id: "algo-casos-3-e1",
          prompt:
            "Para un algoritmo que reparte un total entre personas, ¿cuál es un caso inválido?",
          options: ["Repartir entre 2 personas", "Repartir entre 10 personas", "Repartir entre 0 personas", "Repartir entre 1 persona"],
          correctIndex: 2,
          explanation:
            "Repartir entre cero personas no tiene sentido y debe probarse como caso inválido. El error típico es probar solo repartos comunes y olvidar el límite que rompe el reparto.",
          concept: "escribir-casos",
          requires: ["caso-invalido"]
        },
        {
          kind: "mc",
          id: "algo-casos-3-e2",
          prompt:
            "Un algoritmo acepta claves de 8 a 12 letras. ¿Cuál es un caso borde?",
          options: ["Una clave de 7 letras, fuera del rango", "Una clave de 13 letras, fuera del rango", "Una clave de 10 letras, un largo común", "Una clave de 8 letras, justo el mínimo"],
          correctIndex: 3,
          explanation:
            "Ocho letras está justo en el mínimo que acepta el algoritmo, así que es el borde. El error típico es elegir el valor del medio o uno que queda fuera del rango.",
          concept: "escribir-casos",
          requires: ["caso-borde", "caso-normal", "caso-invalido"]
        },
        {
          kind: "fill_blank",
          id: "algo-casos-3-e3",
          prompt: "Completá la salida para el caso borde n = 0:",
          codeTemplate: [
            "INICIO",
            "  n <- 0",
            "  SI n > 0 ENTONCES",
            "    ESCRIBIR \"Positivo\"",
            "  SI NO",
            "    ESCRIBIR ___",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["\"Positivo\"", "\"No positivo\"", "\"Negativo\""], correctIndex: 1 }],
          explanation:
            "Cero no cumple n > 0, así que corre el SI NO y debe mostrar No positivo. El error típico es mostrar Positivo también en la rama falsa.",
          concept: "escribir-casos",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-casos-4",
      title: "Probar en la vida diaria",
      summary:
        "Cajeros, recetas y ascensores también se prueban con casos: uno normal, uno borde y uno que no debería pasar.",
      cards: [
        {
          title: "Probar un cajero",
          text: "Antes de usar un cajero nuevo probá una extracción normal, una por el saldo justo y una por más que el saldo. Las dos primeras deben funcionar y la última avisar.",
          visual: "test-cases",
          teaches: ["uso-casos", "caso-normal", "caso-borde", "caso-invalido"]
        },
        {
          title: "Probar una receta",
          text: "Si cambiás una receta probala con la porción normal, con el mínimo de ingredientes y con uno vencido. Mirá cuántas porciones muestra para 4.",
          code: [
            "INICIO",
            "  porciones <- 4",
            "  ESCRIBIR porciones * 2",
            "FIN"
          ],
          output: ["8"],
          visual: "test-cases",
          teaches: ["uso-casos"]
        },
        {
          title: "Probar un ascensor",
          text: "Un ascensor se prueba con un piso del medio, con el primero o el último y con un pedido de un piso que no existe. Cada prueba tiene su resultado esperado.",
          visual: "test-cases",
          teaches: ["uso-casos"]
        }
      ],
      soundscape: "network",
      difficulty: 109,
      exercises: [
        {
          kind: "mc",
          id: "algo-casos-4-e1",
          prompt:
            "Un algoritmo aplica un descuento desde 1000. ¿Cuál es el caso borde?",
          options: ["Una compra de 1000 justo en el límite", "Una compra de 1500 bien arriba del límite", "Una compra de 500 bien abajo del límite", "Una compra de 2000 muy lejos del límite"],
          correctIndex: 0,
          explanation:
            "La compra de 1000 está justo donde empieza el descuento y suele revelar errores de comparación. El error típico es probar solo montos altos y no el límite exacto.",
          concept: "uso-casos",
          requires: ["caso-borde", "caso-normal"]
        },
        {
          kind: "predict_output",
          id: "algo-casos-4-e2",
          prompt: "Con una compra de 1000, ¿qué descuento muestra el algoritmo?",
          code: [
            "INICIO",
            "  total <- 1000",
            "  SI total >= 1000 ENTONCES",
            "    descuento <- 100",
            "  SI NO",
            "    descuento <- 0",
            "  FIN SI",
            "  ESCRIBIR descuento",
            "FIN"
          ],
          acceptedOutputs: ["100"],
          explanation:
            "1000 cumple total >= 1000, así que el descuento queda en 100. El error típico es usar > y dejar el borde exacto sin descuento.",
          concept: "uso-casos",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "escribir-salida"
          ]
        },
        {
          kind: "order_steps",
          id: "algo-casos-4-e3",
          prompt: 'Si la persona pide "10" productos, ordená el aviso que dice si superan el límite de 8:',
          steps: [
            "INICIO",
            "LEER cantidad",
            "SI cantidad > 8 ENTONCES",
            "ESCRIBIR \"Excede\"",
            "SI NO",
            "ESCRIBIR \"Entra\"",
            "FIN SI",
            "FIN"
          ],
          explanation:
            "Se guarda la cantidad, se compara con el límite y se muestra el aviso del caso que corresponde. El error típico es escribir la salida antes de mirar la condición.",
          concept: "uso-casos",
          requires: [
            "estructura-algoritmo",
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-casos-5",
      title: "Casos y propiedades juntos",
      summary:
        "Un caso que falla ayuda a descubrir qué propiedad del algoritmo está mal y qué conviene revisar después.",
      cards: [
        {
          title: "Caso que revela una propiedad",
          text: "Un caso puede mostrar que falla una propiedad: si no termina con un caso borde falla la finitud; si da otro resultado falla la corrección. Probá cada caso y mirá qué propiedad falla.",
          visual: "test-cases",
          teaches: ["repaso-casos", "casos-prueba", "resultado-esperado"]
        },
        {
          title: "Ejemplo",
          text: "Si esperabas 1, 2 y 3, la salida no coincide y falla la corrección: el bucle empieza en 0.",
          code: [
            "INICIO",
            "  n <- 0",
            "  MIENTRAS n < 3 HACER",
            "    ESCRIBIR n",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["0", "1", "2"],
          visual: "test-cases",
          teaches: ["repaso-casos"]
        },
        {
          title: "Casos distintos",
          text: "No repitas el mismo caso con otro nombre: cambiá la entrada para cubrir otra situación. Un caso normal, uno borde y uno inválido alcanzan para empezar.",
          visual: "test-cases",
          teaches: ["repaso-casos", "caso-normal", "caso-borde", "caso-invalido"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 110,
      exercises: [
        {
          kind: "mc",
          id: "algo-casos-5-e1",
          prompt:
            "Un algoritmo da 0 tanto con el caso normal como con el borde. ¿Qué conviene revisar?",
          options: ["Agregar más casos normales iguales al primero", "Revisar si el límite cambia el resultado esperado", "Borrar el caso borde porque ya pasó el normal", "Cambiar el resultado esperado para que coincida"],
          correctIndex: 1,
          explanation:
            "El caso borde existe para comprobar si el límite se comporta como se espera. El error típico es aceptar que todo está bien solo porque el caso normal pasó.",
          concept: "repaso-casos",
          requires: ["caso-borde", "resultado-esperado"]
        },
        {
          kind: "mc",
          id: "algo-casos-5-e2",
          prompt:
            "Un algoritmo da envío gratis desde 5 productos. ¿Qué casos conviene probar?",
          options: ["Un solo caso con 5 productos alcanza para todo", "Solo casos normales, porque el envío es común", "Uno con 3 productos, uno con 5 y uno con 0", "Solo casos inválidos, porque detectan más fallas"],
          correctIndex: 2,
          explanation:
            "3 cubre un caso normal, 5 el borde del envío gratis y 0 un caso inválido. El error típico es probar un solo valor y dar por bueno todo el algoritmo.",
          concept: "repaso-casos",
          requires: ["caso-normal", "caso-borde", "caso-invalido"]
        },
        {
          kind: "predict_output",
          id: "algo-casos-5-e3",
          prompt: "Para 3 productos de 200, ¿qué mensaje muestra el algoritmo?",
          code: [
            "INICIO",
            "  precio <- 200",
            "  cantidad <- 3",
            "  total <- precio * cantidad",
            "  SI total >= 600 ENTONCES",
            "    ESCRIBIR \"Envío gratis\"",
            "  SI NO",
            "    ESCRIBIR \"Con envío\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["Envío gratis"],
          explanation:
            "El total es 600 y cumple el límite de envío gratis justo en el borde. El error típico es creer que 600 queda afuera por usar una comparación estricta.",
          concept: "repaso-casos",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "condicion-si",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "algo-casos-5-e4",
          prompt: "Un ascensor aguanta hasta 300 kilos. Leé el peso y mostrá Sube o Demasiado peso. Pensá qué pasa justo en 300.",
          tests: [
            { inputs: ["250"], output: ["Sube"] },
            { inputs: ["300"], output: ["Sube"] },
            { inputs: ["301"], output: ["Demasiado peso"] }
          ],
          solution: [
            "INICIO",
            "  LEER peso",
            "  SI peso <= 300 ENTONCES",
            "    ESCRIBIR \"Sube\"",
            "  SI NO",
            "    ESCRIBIR \"Demasiado peso\"",
            "  FIN SI",
            "FIN"
          ],
          explanation: "\"Hasta 300\" incluye al 300, por eso va <=. El error típico es probar solo con 250 y 400, y no ver el borde.",
          concept: "caso-borde",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "condicion-si", "comparaciones"]
        }
      ]
    }
  ]
};
