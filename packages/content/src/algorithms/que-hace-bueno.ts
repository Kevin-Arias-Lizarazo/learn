import type { Topic } from "@learn/shared";

/** Qué hace bueno a un algoritmo */
export const queHaceBueno: Topic = {
  id: "algo-bueno",
  title: "Qué hace bueno a un algoritmo",
  description:
    "Las tres propiedades de un buen algoritmo: preciso, finito y correcto, para reconocerlas y revisarlas.",
  lessons: [
    {
      id: "algo-bueno-1",
      title: "Tres propiedades de un algoritmo",
      summary:
        "Un algoritmo sirve si es preciso, finito y correcto. Si falla una de las tres propiedades, conviene corregirlo antes de usarlo.",
      cards: [
        {
          title: "Qué hace bueno a un algoritmo",
          text: "Un algoritmo sirve si cumple tres propiedades: es preciso porque cada paso dice exactamente qué hacer, es finito porque termina y es correcto porque da el resultado esperado.",
          visual: "algorithm-properties",
          teaches: ["algoritmo-preciso", "algoritmo-finito", "algoritmo-correcto", "buen-algoritmo"]
        },
        {
          title: "Preciso: sin dudas",
          text: "Preciso significa que cada paso dice exactamente qué hacer, sin dejar lugar a dos interpretaciones. Si dos personas lo siguen y obtienen cosas distintas, todavía no es preciso.",
          visual: "algorithm-properties",
          teaches: ["algoritmo-preciso"]
        },
        {
          title: "Finito y correcto",
          text: "Finito quiere decir que termina después de una cantidad limitada de pasos y correcto que da lo pedido. Mirá qué valor queda en pantalla.",
          code: [
            "INICIO",
            "  n <- 5",
            "  ESCRIBIR n * 2",
            "FIN"
          ],
          output: ["10"],
          visual: "algorithm-properties",
          teaches: ["algoritmo-finito", "algoritmo-correcto"]
        }
      ],
      soundscape: "orbit",
      difficulty: 101,
      exercises: [
        {
          kind: "mc",
          id: "algo-bueno-1-e1",
          prompt: "¿Cuál de estas descripciones corresponde a un algoritmo preciso y finito?",
          options: ["Una instrucción que cada persona completa distinto", "Un cálculo que cambia de resultado en cada intento", "Un ciclo que repite un saludo sin parar nunca", "Una receta con pasos claros y un final conocido"],
          correctIndex: 3,
          explanation:
            "La receta con pasos claros y un final conocido cumple precisión y finitud. El error típico es confundir un algoritmo con una idea vaga o con un ciclo que no termina.",
          concept: "buen-algoritmo",
          requires: ["algoritmo-preciso", "algoritmo-finito"]
        },
        {
          kind: "mc",
          id: "algo-bueno-1-e2",
          prompt:
            "Un algoritmo dice acomodar las cosas de forma linda y cada persona lo hace distinto. ¿Qué propiedad le falta?",
          options: ["Le falta precisión: cada paso admite dudas", "Le falta finitud: puede no terminar nunca", "Le falta corrección: el resultado no es el pedido", "Le falta corrección: da un resultado equivocado"],
          correctIndex: 0,
          explanation:
            "Si el paso se interpreta de varias maneras, falta precisión aunque el algoritmo termine. El error típico es creer que una frase vaga ya describe un paso.",
          concept: "buen-algoritmo",
          requires: ["algoritmo-preciso", "algoritmo-finito", "algoritmo-correcto"]
        },
        {
          kind: "predict_output",
          id: "algo-bueno-1-e3",
          prompt: "¿Qué número muestra este algoritmo al terminar?",
          code: ["INICIO", "  n <- 2", "  ESCRIBIR n * 3 + 1", "FIN"],
          acceptedOutputs: ["7"],
          explanation:
            "n vale 2; multiplica por 3 y suma 1, así que muestra 7 antes de llegar a FIN. El error típico es hacer solo la multiplicación y responder 6.",
          concept: "buen-algoritmo",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-bueno-2",
      title: "Leer las propiedades",
      summary:
        "Para leer un algoritmo se revisa cada paso buscando ambigüedades, vueltas sin salida y diferencias entre lo pedido y lo mostrado.",
      cards: [
        {
          title: "Leer si es preciso",
          text: "Para revisar la precisión, seguí cada paso tal como está escrito y fijate si alcanza con lo que dice. Si tenés que adivinar algo, todavía no es preciso.",
          visual: "algorithm-properties",
          teaches: ["leer-propiedades", "algoritmo-preciso"]
        },
        {
          title: "Finito en la práctica",
          text: "Un algoritmo es finito si cada vuelta acerca al final y no hay bucles que repitan sin terminar. Fijate cómo n crece hasta salir del bucle.",
          code: [
            "INICIO",
            "  n <- 2",
            "  MIENTRAS n < 4 HACER",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR n",
            "FIN"
          ],
          output: ["4"],
          visual: "algorithm-properties",
          teaches: ["leer-propiedades", "algoritmo-finito"]
        },
        {
          title: "Correcto según el problema",
          text: "Correcto no es mostrar cualquier cosa: es dar el resultado que el problema pide. Compará la salida con lo pedido.",
          code: [
            "INICIO",
            "  ESCRIBIR 2 + 2",
            "FIN"
          ],
          output: ["4"],
          visual: "algorithm-properties",
          teaches: ["leer-propiedades", "algoritmo-correcto"]
        }
      ],
      soundscape: "memory",
      difficulty: 102,
      exercises: [
        {
          kind: "mc",
          id: "algo-bueno-2-e1",
          prompt: "Leé este paso: agregar la cantidad necesaria de azúcar. ¿Qué propiedad falla?",
          options: ["La corrección: la mezcla queda salada siempre", "La precisión: no dice cuánta azúcar poner", "La corrección: el resultado no es el pedido", "La finitud: el paso no puede terminar nunca"],
          correctIndex: 1,
          explanation:
            "La cantidad necesaria no concreta cuánto poner, así que falta precisión. El error típico es creer que cualquier frase con la palabra necesaria ya es un paso claro.",
          concept: "leer-propiedades",
          requires: ["algoritmo-preciso"]
        },
        {
          kind: "order_steps",
          id: "algo-bueno-2-e2",
          prompt: "Ordená el algoritmo que muestra 4, 3, 2 y 1 y termina:",
          steps: [
            "INICIO",
            "n <- 4",
            "MIENTRAS n > 0 HACER",
            "ESCRIBIR n",
            "n <- n - 1",
            "FIN MIENTRAS",
            "FIN"
          ],
          explanation:
            "Primero se guarda el 4, después el bucle muestra el valor y lo baja de a uno hasta que la condición se vuelve falsa. El error típico es bajar n antes de mostrarlo y perder el primer número.",
          concept: "leer-propiedades",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida",
            "algoritmo-finito"
          ]
        },
        {
          kind: "mc",
          id: "algo-bueno-2-e3",
          prompt:
            "Un algoritmo pide mostrar 6 y su salida da 12. ¿Qué propiedad falla y por qué?",
          options: ["La precisión: los pasos están escritos de forma ambigua", "La finitud: el algoritmo repite pasos sin terminar", "La corrección: el resultado no coincide con lo pedido", "La precisión: cualquier salida distinta es un paso vago"],
          correctIndex: 2,
          explanation:
            "El algoritmo termina y tiene pasos claros, pero muestra 12 cuando se pedía 6. El error típico es culpar a la precisión cuando el problema está en el resultado.",
          concept: "leer-propiedades",
          requires: ["algoritmo-correcto", "algoritmo-preciso", "algoritmo-finito"]
        }
      ]
    },
    {
      id: "algo-bueno-3",
      title: "Escribir un algoritmo bueno",
      summary:
        "Para escribir un algoritmo bueno se eligen pasos concretos, se asegura que todo bucle termine y se compara la salida con el enunciado.",
      cards: [
        {
          title: "Pasos claros y finitos",
          text: "Escribí pasos concretos uno por línea y asegurate de que cada vuelta acerque el final. Mirá cómo baja n hasta cero.",
          code: [
            "INICIO",
            "  n <- 3",
            "  MIENTRAS n > 0 HACER",
            "    n <- n - 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR n",
            "FIN"
          ],
          output: ["0"],
          visual: "algorithm-properties",
          teaches: ["escritura-algoritmo-bueno", "algoritmo-preciso", "algoritmo-finito"]
        },
        {
          title: "Comparar con lo pedido",
          text: "Antes de cerrar el algoritmo, compará su salida con lo que pide el enunciado. Si muestra otra cosa no es correcto aunque funcione.",
          code: [
            "INICIO",
            "  ESCRIBIR \"Listo\"",
            "FIN"
          ],
          output: ["Listo"],
          visual: "algorithm-properties",
          teaches: ["escritura-algoritmo-bueno", "algoritmo-correcto"]
        },
        {
          title: "Revisar con un caso",
          text: "Probá el algoritmo con un valor concreto antes de darlo por bueno. Fijate si el paso cambia el valor como esperabas.",
          code: [
            "INICIO",
            "  n <- 3",
            "  ESCRIBIR n + 1",
            "FIN"
          ],
          output: ["4"],
          visual: "algorithm-properties",
          teaches: ["escritura-algoritmo-bueno"]
        }
      ],
      soundscape: "terminal",
      difficulty: 103,
      exercises: [
        {
          kind: "fill_blank",
          id: "algo-bueno-3-e1",
          prompt: "Completá la línea que muestra la cuenta regresiva 3, 2, 1:",
          codeTemplate: [
            "INICIO",
            "  n <- 3",
            "  MIENTRAS n > 0 HACER",
            "    ESCRIBIR ___",
            "    n <- n - 1",
            "  FIN MIENTRAS",
            "FIN"
          ],
          blanks: [{ options: ["n", "1", "0"], correctIndex: 0 }],
          explanation:
            "Dentro del bucle conviene mostrar n, que baja de 3 a 1 en cada vuelta. El error típico es mostrar un valor fijo o restar antes de mostrar y saltear el 3.",
          concept: "escritura-algoritmo-bueno",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "algo-bueno-3-e2",
          prompt:
            "El problema pide mostrar el doble de 5 y el algoritmo hace INICIO; ESCRIBIR 5; FIN. ¿Qué cambio lo hace correcto?",
          options: ["Agregar un bucle que repita dos veces", "Quitar el FIN para que no termine nunca", "Pedir otro número antes de mostrar", "Cambiar la salida para que muestre 10"],
          correctIndex: 3,
          explanation:
            "El doble de 5 es 10, así que la salida debe mostrar ese resultado. El error típico es repetir el número original o agregar vueltas que no cambian el valor.",
          concept: "escritura-algoritmo-bueno",
          requires: ["algoritmo-correcto", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "order_steps",
          id: "algo-bueno-3-e3",
          prompt: "Ordená el algoritmo que suma del 1 al 3 y muestra el total:",
          steps: [
            "INICIO",
            "suma <- 0",
            "PARA i <- 1 HASTA 3 HACER",
            "suma <- suma + i",
            "FIN PARA",
            "ESCRIBIR suma",
            "FIN"
          ],
          explanation:
            "El acumulador arranca en 0, el bucle suma cada contador del 1 al 3 y al final se muestra el total. El error típico es mostrar la suma antes de cerrar el bucle o inicializar el acumulador tarde.",
          concept: "escritura-algoritmo-bueno",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-bueno-4",
      title: "Un buen algoritmo en tu día",
      summary:
        "Cocinar, regar o repartir tareas también se puede pensar como algoritmo: pasos precisos, un final y un resultado útil.",
      cards: [
        {
          title: "Plan para regar plantas",
          text: "Mirá si la tierra está seca, regá si hace falta y esperá si no. El programa decide comparando la humedad con 5.",
          code: [
            "INICIO",
            "  humedad <- 2",
            "  SI humedad < 5 ENTONCES",
            "    ESCRIBIR \"Regar\"",
            "  SI NO",
            "    ESCRIBIR \"Esperar\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["Regar"],
          visual: "algorithm-properties",
          teaches: ["uso-algoritmo-bueno", "algoritmo-preciso", "algoritmo-finito", "algoritmo-correcto"]
        },
        {
          title: "Plan para servir agua",
          text: "Plan para repartir el agua: llená el primer vaso hasta la marca, después el segundo y así hasta el último. Es preciso porque dice exactamente cuánto va en cada vaso y cuándo parar.",
          visual: "algorithm-properties",
          teaches: ["uso-algoritmo-bueno"]
        },
        {
          title: "Cuando algo falla",
          text: "Si el plan no termina o da otro número, revisá el paso que falla. Acá la suma da lo esperado; si diera 5, habría que revisarla.",
          code: [
            "INICIO",
            "  x <- 2",
            "  ESCRIBIR x + 2",
            "FIN"
          ],
          output: ["4"],
          visual: "algorithm-properties",
          teaches: ["uso-algoritmo-bueno"]
        }
      ],
      soundscape: "network",
      difficulty: 104,
      exercises: [
        {
          kind: "mc",
          id: "algo-bueno-4-e1",
          prompt:
            "Para un cajero que debe dar el vuelto justo, ¿qué hace bueno a su algoritmo?",
          options: ["Que cada paso sea claro, termine y dé el vuelto justo", "Que calcule el vuelto sin revisar el resultado final", "Que use pocas palabras aunque no diga cuánto devolver", "Que repita el cobro varias veces sin detenerse"],
          correctIndex: 0,
          explanation:
            "El algoritmo del cajero debe ser preciso, finito y correcto para entregar el vuelto exacto. El error típico es valorar que se entienda la idea sin revisar el resultado.",
          concept: "uso-algoritmo-bueno",
          requires: ["algoritmo-preciso", "algoritmo-finito", "algoritmo-correcto"]
        },
        {
          kind: "mc",
          id: "algo-bueno-4-e2",
          prompt: "Una receta dice cocinar hasta que esté listo. ¿Qué propiedad conviene revisar?",
          options: ["Que sea correcto: el plato no queda como el pedido", "Que sea preciso: listo admite varias ideas", "Que sea finito: el fuego nunca se apaga solo", "Que sea correcto: no usa ingredientes frescos"],
          correctIndex: 1,
          explanation:
            "Listo es un criterio ambiguo que cada persona puede interpretar distinto, así que falta precisión. El error típico es creer que la receta ya es clara porque suena natural.",
          concept: "uso-algoritmo-bueno",
          requires: ["algoritmo-preciso"]
        },
        {
          kind: "predict_output",
          id: "algo-bueno-4-e3",
          prompt: "Con la temperatura en 18, ¿qué palabra muestra el algoritmo?",
          code: [
            "INICIO",
            "  temperatura <- 18",
            "  SI temperatura < 20 ENTONCES",
            "    ESCRIBIR \"Frío\"",
            "  SI NO",
            "    ESCRIBIR \"Templado\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["Frío"],
          explanation:
            "18 es menor que 20, así que la condición es verdadera y sigue el primer camino. El error típico es invertir la condición y leer la rama del SI NO.",
          concept: "uso-algoritmo-bueno",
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
      id: "algo-bueno-5",
      title: "Propiedades y pasos juntos",
      summary:
        "Esta fase junta las tres propiedades con algoritmos sencillos: reconocer qué falla, corregirlo y volver a probar.",
      cards: [
        {
          title: "Repaso de las tres propiedades",
          text: "Un buen algoritmo es preciso, finito y correcto. Mirá cómo suma dos valores y muestra el resultado.",
          code: [
            "INICIO",
            "  a <- 3",
            "  b <- 4",
            "  ESCRIBIR a + b",
            "FIN"
          ],
          output: ["7"],
          visual: "algorithm-properties",
          teaches: ["repaso-algoritmo-bueno", "buen-algoritmo"]
        },
        {
          title: "Detectar el problema",
          text: "Si el algoritmo no termina falla la finitud; si da otra cosa falla la corrección; si cada persona lo hace distinto falla la precisión. Mirá primero qué propiedad falla.",
          visual: "algorithm-properties",
          teaches: ["repaso-algoritmo-bueno", "algoritmo-finito"]
        },
        {
          title: "Corregir y volver a probar",
          text: "Al corregir un algoritmo cambiá solo lo necesario y volvé a probar con un caso. Mirá qué valor queda al final del bucle.",
          code: [
            "INICIO",
            "  n <- 1",
            "  MIENTRAS n < 3 HACER",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR n * 2",
            "FIN"
          ],
          output: ["6"],
          visual: "algorithm-properties",
          teaches: ["repaso-algoritmo-bueno"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 105,
      exercises: [
        {
          kind: "mc",
          id: "algo-bueno-5-e1",
          prompt:
            "Un algoritmo para contar hasta 5 usa un bucle que nunca cambia su variable. ¿Qué falla y cómo se arregla?",
          options: ["La corrección: hay que cambiar el valor que se muestra", "La precisión: hay que escribir más comentarios dentro", "La finitud: hay que cambiar la variable dentro del bucle", "La corrección: hay que mostrar el resultado al revés"],
          correctIndex: 2,
          explanation:
            "Si la variable no cambia, la condición sigue verdadera y el bucle no termina. El error típico es agregar salidas dentro del bucle sin arreglar el avance.",
          concept: "repaso-algoritmo-bueno",
          requires: ["algoritmo-finito", "mientras-bucle", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "algo-bueno-5-e2",
          prompt: 'Si la persona escribe "7", ordená la decisión que dice si es par o impar:',
          steps: [
            "INICIO",
            "LEER n",
            "SI n MOD 2 == 0 ENTONCES",
            "ESCRIBIR \"Par\"",
            "SI NO",
            "ESCRIBIR \"Impar\"",
            "FIN SI",
            "FIN"
          ],
          explanation:
            "Primero se guarda el número, después se evalúa el resto al dividir por 2 y se muestra solo la rama que corresponde. El error típico es poner la salida antes de evaluar la condición.",
          concept: "repaso-algoritmo-bueno",
          requires: [
            "estructura-algoritmo",
            "variables",
            "leer-entrada",
            "comparaciones",
            "operador-mod",
            "condicion-si",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-bueno-5-e3",
          prompt: "¿Qué total muestra el algoritmo después del bucle?",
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
            "El bucle da cuatro vueltas y suma 2 en cada una, así que total llega a 8. El error típico es sumar el contador i en lugar del 2 fijo.",
          concept: "repaso-algoritmo-bueno",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "algo-bueno-5-e4",
          prompt: "Leé un número y mostrá Par o Impar. Tiene que andar también con el 0.",
          tests: [
            { inputs: ["7"], output: ["Impar"] },
            { inputs: ["10"], output: ["Par"] },
            { inputs: ["0"], output: ["Par"] }
          ],
          solution: [
            "INICIO",
            "  LEER n",
            "  SI n MOD 2 == 0 ENTONCES",
            "    ESCRIBIR \"Par\"",
            "  SI NO",
            "    ESCRIBIR \"Impar\"",
            "  FIN SI",
            "FIN"
          ],
          explanation: "MOD 2 da el resto de dividir por 2, y en los pares es 0. El error típico es tratar el 0 aparte, cuando la misma cuenta ya lo resuelve.",
          concept: "algoritmo-correcto",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "condicion-si", "operador-mod", "comparaciones"]
        }
      ]
    }
  ]
};
