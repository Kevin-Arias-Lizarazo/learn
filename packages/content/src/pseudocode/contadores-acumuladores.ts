import type { Topic } from "@learn/shared";

/** Contadores y acumuladores */
export const contadoresYAcumuladores: Topic = {
  id: "pseudo-contadores-acumuladores",
  title: "Contadores y acumuladores",
  description: "Variables que cuentan eventos y juntan totales en cada vuelta.",
  lessons: [
    {
      id: "pseudo-contadores-acumuladores-1",
      title: "Qué es un contador",
      summary:
        "Un contador es una variable que empieza en 0 y aumenta de a uno cuando pasa algo. Un acumulador también empieza en 0, pero suma valores distintos en cada vuelta.",
      cards: [
        {
          title: "Contar con una variable",
          text: "Un contador es una variable que empieza en 0 y aumenta de a uno cuando pasa algo. Mirá cómo parte de 0 y suma 1 en un paso.",
          code: [
            "INICIO",
            "  cont <- 0",
            "  cont <- cont + 1",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["1"],
          visual: "counter",
          teaches: ["contador-bucle", "variables", "asignacion", "expresiones-aritmeticas"]
        },
        {
          title: "Acumular un total",
          text: "Un acumulador junta valores que pueden ser distintos: empieza en 0 y en cada vuelta suma un valor nuevo. Al terminar guarda el total juntado.",
          visual: "accumulator",
          teaches: ["acumulador-bucle"]
        },
        {
          title: "Inicializar y actualizar",
          text: "Inicializá antes del bucle y actualizá adentro. Mirá cómo el contador crece una vez por vuelta.",
          code: [
            "INICIO",
            "  cont <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    cont <- cont + 1",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["4"],
          visual: "assignment-update",
          teaches: [
            "contador-bucle",
            "para-bucle",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ],
      soundscape: "memory",
      difficulty: 86,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-1-e1",
          prompt: "¿Qué es un contador?",
          options: [
            "Un texto que muestra la pantalla al final",
            "Un bucle que se repite sin terminar",
            "Una variable que aumenta cuando pasa algo",
            "Una variable que nunca cambia de valor"
          ],
          correctIndex: 2,
          explanation:
            "Un contador es una variable que se inicializa y aumenta cada vez que ocurre el evento que querés contar. El error típico es confundirlo con un bucle o con una salida.",
          concept: "contador-bucle",
          requires: ["variables"]
        },
        {
          kind: "predict_output",
          id: "pseudo-contadores-acumuladores-1-e2",
          prompt: "¿A cuánto llega el contador después del PARA con condición?",
          code: [
            "INICIO",
            "  cont <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    SI i > 2 ENTONCES",
            "      cont <- cont + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation:
            "Solo i = 3 e i = 4 cumplen i > 2, así que el contador sube dos veces. El error típico es poner el aumento fuera del SI y contar las cuatro vueltas.",
          concept: "contador-bucle",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-1-e3",
          prompt: "¿Dónde se inicializa un contador?",
          options: [
            "Después de mostrar el resultado",
            "En ninguna parte, ya viene con valor",
            "Solo adentro del SI cuando pasa algo",
            "Antes de empezar el bucle"
          ],
          correctIndex: 3,
          explanation:
            "El contador se pone en 0 antes de entrar al bucle para que no se pierda la cuenta anterior. El error típico es inicializarlo adentro del bucle o recién al final.",
          concept: "contador-bucle",
          requires: ["condicion-si"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-contadores-acumuladores-1-e4",
          prompt:
            "Si la persona escribe \"8\", completá la línea que suma uno cuando el dato es mayor que 5:",
          codeTemplate: [
            "INICIO",
            "  cont <- 0",
            "  LEER a",
            "  SI a > 5 ENTONCES",
            "    cont <- ___",
            "  FIN SI",
            "  ESCRIBIR cont",
            "FIN"
          ],
          blanks: [{ options: ["a", "cont", "cont + 1"], correctIndex: 2 }],
          explanation:
            "Cuando a > 5 se cumple, el contador suma uno con cont + 1. El error típico es guardar el valor de a o dejar el contador como estaba.",
          concept: "contador-bucle",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "s1-acumulador",
      title: "Acumuladores en cada vuelta",
      summary:
        "Un acumulador es una variable que se inicializa antes del bucle y se actualiza en cada vuelta para juntar un total. Al terminar el bucle guarda la suma o el total recolectado.",
      cards: [
        {
          title: "Seguir el acumulador",
          text: "Anotá el valor del acumulador antes del bucle y en cada vuelta. Mirá cómo suma crece hasta el total.",
          code: [
            "INICIO",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 5 HACER",
            "    suma <- suma + i",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          output: ["15"],
          visual: "accumulator",
          teaches: [
            "acumulador-bucle",
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Antes y después del bucle",
          text: "Antes del bucle el acumulador vale 0; al terminar guarda el total. Si se muestra adentro, ves una línea por vuelta en vez del total.",
          visual: "accumulator",
          teaches: ["acumulador-bucle"]
        },
        {
          title: "Un valor nuevo por vuelta",
          text: "En cada vuelta, suma <- suma + i calcula el valor con lo que suma ya tenía y lo guarda de nuevo. Por eso suma crece en lugar de reiniciarse.",
          visual: "assignment-update",
          teaches: ["acumulador-bucle", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "memory",
      difficulty: 87,
      exercises: [
        {
          kind: "predict_output",
          id: "s1-l4-e2",
          prompt: "¿Qué total suma el acumulador del PARA?",
          code: [
            "INICIO",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    suma <- suma + i",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          acceptedOutputs: ["6"],
          explanation:
            "El bucle suma 1 + 2 + 3 y el acumulador termina en 6. El error típico es inicializar suma en 1 o sumar una vuelta de más y obtener otro total.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-acumulador-e5",
          prompt:
            "En el algoritmo con suma <- 0 y PARA i <- 1 HASTA 3 HACER suma <- suma + i, ¿qué valor tiene suma después de la segunda vuelta?",
          options: ["3", "2", "1", "6"],
          correctIndex: 0,
          explanation:
            "Después de la primera vuelta suma vale 1 y en la segunda suma 1 + 2 = 3. El error típico es saltar al total final 6 o quedarse con el valor de i.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle"
          ]
        },
        {
          kind: "fill_blank",
          id: "s1-acumulador-e3",
          prompt: "Completá la línea que suma cada vuelta al acumulador:",
          codeTemplate: [
            "INICIO",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    suma <- ___",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [{ options: ["suma + i", "0", "i - suma"], correctIndex: 0 }],
          explanation:
            "Cada vuelta suma i al valor que ya tenía suma y por eso el total es 10. El error típico es reiniciar suma en 0 en cada vuelta y perder lo acumulado.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "predict_output",
          id: "s1-acumulador-e4",
          prompt: "¿Qué valor final muestra total al sumar 2 en cada vuelta?",
          code: [
            "INICIO",
            "  total <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    total <- total + 2",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          acceptedOutputs: ["8"],
          explanation:
            "El acumulador suma 2 en cada una de las cuatro vueltas, así que termina en 8. El error típico es sumar el contador i en lugar del valor que aparece en la línea.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    },
    {
      id: "pseudo-contadores-acumuladores-3",
      title: "Escribir contadores",
      summary:
        "Para escribir un contador o acumulador se inicializa antes del bucle, se actualiza adentro y se muestra después de cerrar.",
      cards: [
        {
          title: "Armar el patrón",
          text: "Un contador o acumulador se escribe en tres lugares: se inicializa antes del bucle, se actualiza adentro y se muestra después de cerrar.",
          visual: "counter",
          teaches: ["escritura-contador", "contador-bucle", "acumulador-bucle"]
        },
        {
          title: "Actualizar adentro",
          text: "El aumento va dentro del bucle, en el lugar donde corresponde. Mirá cómo el contador llega a 2 y el bucle se detiene.",
          code: [
            "INICIO",
            "  cont <- 0",
            "  MIENTRAS cont < 2 HACER",
            "    cont <- cont + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["2"],
          visual: "assignment-update",
          teaches: [
            "escritura-contador",
            "contador-bucle",
            "mientras-bucle",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Mostrar después",
          text: "El resultado se muestra después de cerrar el bucle, no adentro. Si mostrás cont adentro de un PARA de tres vueltas, ves tres líneas en vez del total.",
          visual: "accumulator",
          teaches: ["escritura-contador"]
        }
      ],
      soundscape: "machine",
      difficulty: 88,
      exercises: [
        {
          kind: "fill_blank",
          id: "pseudo-contadores-acumuladores-3-e5",
          prompt: "Completá la línea que suma cada vuelta en el MIENTRAS:",
          codeTemplate: [
            "INICIO",
            "  suma <- 0",
            "  n <- 1",
            "  MIENTRAS n <= 4 HACER",
            "    suma <- ___",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [{ options: ["suma + n", "0", "n - suma"], correctIndex: 0 }],
          explanation:
            "En cada vuelta suma se actualiza con suma + n y al final el acumulador vale 10. El error típico es reiniciar suma en 0 o restarle n en lugar de sumarlo.",
          concept: "escritura-contador",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "mientras-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "order_steps",
          id: "pseudo-contadores-acumuladores-3-e2",
          prompt: "Ordená el algoritmo que cuenta tres vueltas y muestra el contador:",
          steps: [
            "INICIO",
            "cont <- 0",
            "PARA i <- 1 HASTA 3 HACER",
            "cont <- cont + 1",
            "FIN PARA",
            "ESCRIBIR cont",
            "FIN"
          ],
          explanation:
            "Primero se inicializa cont, después el PARA con su aumento adentro, y al final se muestra el total fuera del bucle. El error típico es mostrar cont adentro del bucle o inicializarlo tarde.",
          concept: "escritura-contador",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-3-e6",
          prompt:
            "¿Qué error tiene INICIO, cont <- 0, PARA i <- 1 HASTA 3 HACER, cont <- cont + 1, ESCRIBIR cont, FIN PARA, FIN?",
          options: [
            "Falta inicializar cont antes del PARA",
            "Muestra cont adentro del bucle y no el total final",
            "El aumento va fuera del bucle",
            "Sobra FIN PARA al final del algoritmo"
          ],
          correctIndex: 1,
          explanation:
            "ESCRIBIR está adentro del PARA, así que muestra una línea por vuelta en lugar del total 3. El error típico es confundir el resultado final con la salida de cada vuelta.",
          concept: "escritura-contador",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-3-e4",
          prompt:
            "¿Qué pasa si inicializás cont <- 0 adentro de un PARA de cuatro vueltas y después sumás uno?",
          options: [
            "El contador no se puede mostrar porque se creó adentro del PARA",
            "cont termina valiendo 4 igual",
            "cont termina valiendo 1, no 4",
            "cont termina valiendo 0 siempre"
          ],
          correctIndex: 2,
          explanation:
            "Cada vuelta reinicia cont en 0 y después suma uno, así que al terminar queda en 1. El error típico es inicializar adentro del bucle y perder la cuenta anterior.",
          concept: "escritura-contador",
          requires: ["variables", "asignacion", "para-bucle", "contador-bucle"]
        }
      ]
    },
    {
      id: "pseudo-contadores-acumuladores-4",
      title: "Usar contadores",
      summary:
        "Un contador sube solo cuando ocurre el evento que querés contar; para eso el aumento va dentro del SI que detecta el caso.",
      cards: [
        {
          title: "Contar solo cuando pasa",
          text: "Un contador sube solo cuando ocurre lo que querés contar. El aumento va dentro del SI que detecta ese caso, no en todas las vueltas.",
          visual: "counter",
          teaches: ["uso-contador", "contador-bucle"]
        },
        {
          title: "Contador y acumulador",
          text: "No son lo mismo: el contador suma 1 por evento y el acumulador suma valores distintos. Elegí según qué querés saber.",
          visual: "accumulator",
          teaches: ["uso-contador", "acumulador-bucle"]
        },
        {
          title: "Ejemplo completo",
          text: "Un contador también puede subir solo en algunos casos. Mirá cómo este programa cuenta los pares del 1 al 4.",
          code: [
            "INICIO",
            "  cont <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    SI i MOD 2 == 0 ENTONCES",
            "      cont <- cont + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["2"],
          visual: "assignment-update",
          teaches: [
            "uso-contador",
            "contador-bucle",
            "para-bucle",
            "asignacion",
            "condicion-si",
            "operador-mod",
            "comparaciones",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ],
      soundscape: "crossroads",
      difficulty: 89,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-contadores-acumuladores-4-e1",
          prompt: "¿Cuántas veces aumenta el contador dentro del MIENTRAS?",
          code: [
            "INICIO",
            "  cont <- 0",
            "  n <- 1",
            "  MIENTRAS n <= 5 HACER",
            "    SI n > 3 ENTONCES",
            "      cont <- cont + 1",
            "    FIN SI",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR cont",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation:
            "n recorre 1 a 5 y el contador sube solo con 4 y 5, así que termina en 2. El error típico es olvidar el aumento del contador o actualizar n fuera del bucle.",
          concept: "uso-contador",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "mientras-bucle",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-contadores-acumuladores-4-e2",
          prompt:
            "Si la persona escribe \"7\", completá la línea que suma uno solo cuando n es positivo:",
          codeTemplate: [
            "INICIO",
            "  cont <- 0",
            "  LEER n",
            "  SI n > 0 ENTONCES",
            "    ___",
            "  FIN SI",
            "  ESCRIBIR cont",
            "FIN"
          ],
          blanks: [{ options: ["ESCRIBIR cont", "cont <- 0", "cont <- cont + 1"], correctIndex: 2 }],
          explanation:
            "El contador aumenta con cont <- cont + 1 únicamente dentro del SI. El error típico es reiniciarlo en 0 o mostrar el valor en lugar de actualizarlo.",
          concept: "uso-contador",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-4-e3",
          prompt: "¿Cuándo conviene un contador y cuándo un acumulador?",
          options: [
            "Contador para sumar valores y acumulador para contar eventos",
            "Los dos se usan solo sin bucles dentro del algoritmo",
            "Los dos sirven solo para mostrar textos en pantalla",
            "Contador para contar eventos y acumulador para sumar valores"
          ],
          correctIndex: 3,
          explanation:
            "El contador suma 1 por cada evento y el acumulador suma valores que pueden variar. El error típico es intercambiarlos y usar cada uno para lo que no corresponde.",
          concept: "uso-contador",
          requires: ["contador-bucle", "acumulador-bucle"]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-4-e4",
          prompt:
            "En el ejemplo que cuenta pares con MOD dentro del PARA, ¿dónde va cont <- cont + 1?",
          options: [
            "Dentro del SI, para contar solo las vueltas pares",
            "Antes del PARA, para contar todas las vueltas",
            "Después del ESCRIBIR, para mostrar el total",
            "En el encabezado del PARA, junto al contador i"
          ],
          correctIndex: 0,
          explanation:
            "El aumento va dentro del SI para que solo cuente cuando se cumple la condición de par. El error típico es ponerlo en cada vuelta y contar todos los números.",
          concept: "uso-contador",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "operador-mod",
            "comparaciones",
            "condicion-si",
            "para-bucle",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-contadores-acumuladores-5",
      title: "Contar y acumular juntos",
      summary:
        "Esta fase mezcla bucles, condiciones, contadores y acumuladores en un mismo programa.",
      cards: [
        {
          title: "Dos variables, dos trabajos",
          text: "Podés usar un contador y un acumulador en el mismo bucle: uno cuenta eventos y el otro suma valores. Inicializá los dos antes de entrar al bucle.",
          visual: "accumulator",
          teaches: ["contar-acumular", "contador-bucle", "acumulador-bucle"]
        },
        {
          title: "Ejemplo completo",
          text: "Un mismo bucle puede llevar un contador y un acumulador a la vez. Mirá qué muestra cada uno al terminar.",
          code: [
            "INICIO",
            "  cont <- 0",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    cont <- cont + 1",
            "    suma <- suma + i",
            "  FIN PARA",
            "  ESCRIBIR \"Cuenta: \", cont, \" y suma: \", suma",
            "FIN"
          ],
          output: ["Cuenta: 3 y suma: 6"],
          visual: "counter",
          teaches: [
            "contar-acumular",
            "contador-bucle",
            "acumulador-bucle",
            "para-bucle",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Separar lo que contás de lo que sumás",
          text: "Antes de escribir el código decidí qué contás y qué sumás. Si mezclás las dos ideas en una sola variable, el resultado deja de tener sentido.",
          visual: "variable-box",
          teaches: ["contar-acumular"]
        }
      ],
      soundscape: "network",
      difficulty: 90,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-contadores-acumuladores-5-e1",
          prompt: "¿Qué línea final arma el contador y el acumulador juntos?",
          code: [
            "INICIO",
            "  cont <- 0",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 5 HACER",
            "    SI i > 3 ENTONCES",
            "      cont <- cont + 1",
            "      suma <- suma + i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR \"Cuenta: \", cont, \" Suma: \", suma",
            "FIN"
          ],
          acceptedOutputs: ["Cuenta: 2 Suma: 9"],
          explanation:
            "Los valores que cumplen i > 3 son 4 y 5: el contador llega a 2 y el acumulador suma 9. El error típico es acumular todos los números y no solo los que entran al SI.",
          concept: "contar-acumular",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-contadores-acumuladores-5-e2",
          prompt: "Completá la línea que acumula solo los números mayores que 3:",
          codeTemplate: [
            "INICIO",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 5 HACER",
            "    SI i > 3 ENTONCES",
            "      ___",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [{ options: ["suma <- suma + i", "suma <- 0", "ESCRIBIR suma"], correctIndex: 0 }],
          explanation:
            "Dentro del SI, suma acumula el valor de i con suma <- suma + i, y 4 + 5 da 9. El error típico es poner suma <- 0 y perder lo acumulado en cada vuelta.",
          concept: "contar-acumular",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-5-e3",
          prompt: "¿Qué problema hay si usás la misma variable para contar y para sumar?",
          options: [
            "Se muestran dos veces los mismos mensajes",
            "Mezcla dos totales distintos en un solo valor",
            "El programa se queda en un bucle infinito",
            "No pasa nada, los dos usos son equivalentes"
          ],
          correctIndex: 1,
          explanation:
            "Una variable no puede guardar a la vez la cantidad de eventos y la suma de sus valores. El error típico es reutilizar la misma variable y perder la separación entre cuenta y total.",
          concept: "contar-acumular",
          requires: ["contador-bucle", "acumulador-bucle"]
        },
        {
          kind: "mc",
          id: "pseudo-contadores-acumuladores-5-e4",
          prompt: "En un bucle que cuenta aprobados y suma sus notas, ¿qué hace cada variable?",
          options: [
            "Las dos variables cuentan aprobados al mismo tiempo",
            "El contador suma notas y el acumulador cuenta aprobados",
            "El contador cuenta aprobados y el acumulador suma notas",
            "Las dos variables suman notas y no cuentan nada"
          ],
          correctIndex: 2,
          explanation:
            "El contador aumenta de a uno por cada aprobado y el acumulador añade la nota de cada uno. El error típico es intercambiar los roles y mezclar cantidad con total.",
          concept: "contar-acumular",
          requires: ["contador-bucle", "acumulador-bucle"]
        },
        {
          kind: "write_code",
          id: "pseudo-contadores-acumuladores-5-e5",
          prompt: "Leé cuántos gastos hay y después cada gasto. Mostrá la suma de todos.",
          tests: [
            { inputs: ["3", "10", "20", "5"], output: ["35"] },
            { inputs: ["1", "8"], output: ["8"] },
            { inputs: ["4", "1", "1", "1", "1"], output: ["4"] }
          ],
          solution: [
            "INICIO",
            "  LEER cantidad",
            "  total <- 0",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER gasto",
            "    total <- total + gasto",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          explanation: "El total arranca en 0 antes del bucle y suma un gasto por vuelta. El error típico es ponerlo en 0 adentro y quedarse solo con el último gasto.",
          concept: "acumulador-bucle",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
