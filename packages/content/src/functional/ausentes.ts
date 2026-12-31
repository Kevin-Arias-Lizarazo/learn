import type { Topic } from "@learn/shared";

/** Datos que pueden faltar */
export const ausentes: Topic = {
  id: "func-ausentes",
  title: "Datos que pueden faltar",
  description: "Responder con claridad cuando no hay resultado.",
  lessons: [
    {
      id: "func-ausentes-1",
      title: "Puede no haber respuesta",
      summary: "Una búsqueda puede no encontrar nada, y hay que decirlo.",
      cards: [
        {
          title: "Dos finales posibles",
          text: "Buscás un contacto: está o no está. Las dos cosas son normales. Una buena función avisa cuál de las dos pasó.",
          teaches: ["posible-valor"]
        },
        {
          title: "NADA",
          text: "NADA significa \"no hay valor\". Es distinto de 0 y de un texto vacío. Se puede comparar con == para saber si pasó.",
          code: [
            "FUNCION buscarPrecio(cod)",
            "  SI cod == \"A1\" ENTONCES",
            "    RETORNAR 250",
            "  FIN SI",
            "  RETORNAR NADA",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR buscarPrecio(\"A1\")",
            "  ESCRIBIR buscarPrecio(\"Z9\") == NADA",
            "FIN"
          ],
          output: ["250", "verdadero"],
          teaches: ["posible-valor"]
        },
        {
          title: "No inventes un número",
          text: "Devolver 0 cuando no se encuentra parece cómodo, pero después alguien vende algo gratis. NADA no se confunde con un precio.",
          visual: "black-box",
          teaches: ["posible-valor"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 341,
      exercises: [
        {
          kind: "mc",
          id: "func-ausentes-1-e1",
          prompt: "Una función busca la edad de un socio que no existe. ¿Qué respuesta es más honesta?",
          options: ["0", "-1", "NADA", "99"],
          correctIndex: 2,
          explanation: "Dice que no hay dato. El error típico es devolver un número que después se usa como si fuera una edad real.",
          concept: "posible-valor",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-ausentes-1-e2",
          prompt: "Se busca un turno que no está. ¿Qué muestra?",
          code: [
            "FUNCION turno(nombre)",
            "  SI nombre == \"Eva\" ENTONCES",
            "    RETORNAR 9",
            "  FIN SI",
            "  RETORNAR NADA",
            "FIN FUNCION",
            "INICIO",
            "  t <- turno(\"Leo\")",
            "  SI t == NADA ENTONCES",
            "    ESCRIBIR \"sin turno\"",
            "  SI NO",
            "    ESCRIBIR t",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["sin turno"],
          explanation: "Leo no está, así que la función devuelve NADA. El error típico es esperar que muestre 9 o un 0.",
          concept: "posible-valor",
          requires: [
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
          id: "func-ausentes-1-e3",
          prompt: "¿Qué problema trae sumar un valor sin mirar si es NADA?",
          options: [
            "El programa falla al hacer la cuenta",
            "La suma da el doble",
            "NADA se toma siempre como 0",
            "El valor se borra de la lista"
          ],
          correctIndex: 0,
          explanation: "No hay ningún número para sumar. El error típico es suponer que NADA se comporta como un cero.",
          concept: "posible-valor",
          requires: []
        }
      ]
    },
    {
      id: "func-ausentes-2",
      title: "Un valor de reserva",
      summary: "Si no hay dato, se usa uno acordado de antemano.",
      cards: [
        {
          title: "Plan B",
          text: "Si no elegiste foto de perfil, la app muestra una silueta. Es un valor por defecto: aparece solo si falta el tuyo.",
          visual: "maybe-value",
          teaches: ["valor-defecto"]
        },
        {
          title: "Una función para eso",
          text: "oSino devuelve el valor si está, y la reserva si es NADA. Escribís la pregunta una sola vez.",
          code: [
            "FUNCION oSino(valor, reserva)",
            "  SI valor == NADA ENTONCES",
            "    RETORNAR reserva",
            "  FIN SI",
            "  RETORNAR valor",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR oSino(NADA, \"silueta\")",
            "  ESCRIBIR oSino(\"gato\", \"silueta\")",
            "FIN"
          ],
          output: ["silueta", "gato"],
          teaches: ["valor-defecto"]
        },
        {
          title: "Que tenga sentido",
          text: "Un volumen por defecto está bien. Una alergia por defecto, no: si falta ese dato, hay que preguntar.",
          teaches: ["valor-defecto"]
        }
      ],
      soundscape: "machine",
      difficulty: 342,
      exercises: [
        {
          kind: "predict_output",
          id: "func-ausentes-2-e1",
          prompt: "El volumen guardado es 0. ¿Qué muestra?",
          code: [
            "FUNCION oSino(valor, reserva)",
            "  SI valor == NADA ENTONCES",
            "    RETORNAR reserva",
            "  FIN SI",
            "  RETORNAR valor",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR oSino(0, 50)",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation: "0 es un valor: la persona lo eligió. El error típico es tratarlo como si faltara y poner 50.",
          concept: "valor-defecto",
          requires: [
            "posible-valor",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-ausentes-2-e2",
          prompt: "¿En cuál de estos casos NO conviene un valor por defecto?",
          options: [
            "El idioma de la aplicación",
            "El grupo sanguíneo de un paciente",
            "El brillo de la pantalla",
            "El color del perfil"
          ],
          correctIndex: 1,
          explanation: "Inventar ese dato puede ser grave. El error típico es poner valores de reserva en todos lados para que nada falle.",
          concept: "valor-defecto",
          requires: ["operadores-logicos"]
        },
        {
          kind: "fill_blank",
          id: "func-ausentes-2-e3",
          prompt: "Si no hay apodo se usa el nombre. Completá:",
          codeTemplate: [
            "FUNCION mostrar(apodo, nombre)",
            "  SI ___ ENTONCES",
            "    RETORNAR nombre",
            "  FIN SI",
            "  RETORNAR apodo",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR mostrar(NADA, \"Lucía\"), \" \", mostrar(\"Luli\", \"Lucía\")",
            "FIN"
          ],
          blanks: [
            {
              options: ["apodo != NADA", "nombre == NADA", "apodo == NADA"],
              correctIndex: 2
            }
          ],
          explanation: "Se pregunta si falta el apodo. El error típico es dar vuelta la condición y mostrar NADA.",
          concept: "valor-defecto",
          requires: [
            "posible-valor",
            "estructura-algoritmo",
            "escribir-salida",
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
      id: "func-ausentes-3",
      title: "Responder siempre",
      summary: "Una función total tiene respuesta para cualquier entrada válida.",
      cards: [
        {
          title: "El hueco escondido",
          text: "promedio de una lista vacía divide por 0. La función promete responder para toda lista, pero hay una con la que falla.",
          visual: "test-cases",
          teaches: ["funcion-total"]
        },
        {
          title: "Tapar el hueco",
          text: "Se decide qué responder en ese caso. Con NADA, quien llama sabe que no hubo promedio.",
          code: [
            "FUNCION promedio(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR NADA",
            "  FIN SI",
            "  RETORNAR SUMAR(l) / LONGITUD(l)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR promedio([4, 8])",
            "  ESCRIBIR promedio([]) == NADA",
            "FIN"
          ],
          output: ["6", "verdadero"],
          teaches: ["funcion-total"]
        },
        {
          title: "Pedir menos también sirve",
          text: "Otra salida es no aceptar esa entrada: quien llama se asegura antes de que la lista tenga valores. Lo importante es que esté dicho.",
          teaches: ["funcion-total"]
        }
      ],
      soundscape: "engine",
      difficulty: 343,
      exercises: [
        {
          kind: "mc",
          id: "func-ausentes-3-e1",
          prompt: "¿Con qué entrada falla una función que da el primer valor de una lista?",
          options: [
            "Con una lista de un valor",
            "Con una lista desordenada",
            "Con una lista de textos",
            "Con la lista vacía"
          ],
          correctIndex: 3,
          explanation: "No hay primero que devolver. El error típico es probar solo con listas que tienen algo.",
          concept: "funcion-total",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-ausentes-3-e2",
          prompt: "Se pide el primer valor de una lista vacía y el de una con un valor. ¿Qué muestra?",
          code: [
            "FUNCION primera(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR NADA",
            "  FIN SI",
            "  RETORNAR PRIMERO(l)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR primera([]) == NADA, \" \", primera([5]) == NADA",
            "FIN"
          ],
          acceptedOutputs: ["verdadero falso"],
          explanation: "La vacía responde NADA y la de un valor responde un número. El error típico es creer que las dos dan NADA.",
          concept: "funcion-total",
          requires: [
            "funcion-anonima",
            "reducir",
            "posible-valor",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas",
            "primero-resto"
          ]
        },
        {
          kind: "mc",
          id: "func-ausentes-3-e3",
          prompt: "dividir(a, b) falla cuando b es 0. ¿Cuál es una buena salida?",
          options: [
            "Devolver NADA y decirlo en su descripción",
            "Devolver 0 sin avisar",
            "Dejar que falle sin decir nada",
            "Cambiar b por 1 a escondidas"
          ],
          correctIndex: 0,
          explanation: "Quien llama sabe qué puede recibir. El error típico es devolver un número inventado que parece un resultado.",
          concept: "funcion-total",
          requires: ["posible-valor"]
        }
      ]
    },
    {
      id: "func-ausentes-4",
      title: "Decir qué salió mal",
      summary: "NADA dice que falta; un resultado con mensaje dice por qué.",
      cards: [
        {
          title: "No alcanza con \"no\"",
          text: "\"No se pudo pagar\" no ayuda. \"Saldo insuficiente\" o \"tarjeta vencida\", sí. El error también es información.",
          visual: "test-cases",
          teaches: ["resultado-o-error"]
        },
        {
          title: "Un par: cómo salió y qué hay",
          text: "La función devuelve una lista de dos: primero \"ok\" o \"error\", después el valor o el motivo.",
          code: [
            "FUNCION retirar(saldo, monto)",
            "  SI monto > saldo ENTONCES",
            "    RETORNAR [\"error\", \"saldo insuficiente\"]",
            "  FIN SI",
            "  RETORNAR [\"ok\", saldo - monto]",
            "FIN FUNCION",
            "INICIO",
            "  r <- retirar(100, 500)",
            "  ESCRIBIR r[1], \": \", r[2]",
            "FIN"
          ],
          output: ["error: saldo insuficiente"],
          teaches: ["resultado-o-error"]
        },
        {
          title: "Mirar antes de usar",
          text: "Quien llama mira primero r[1]. Si es \"ok\", usa r[2] como valor. Si es \"error\", muestra el motivo.",
          teaches: ["resultado-o-error"]
        }
      ],
      soundscape: "terminal",
      difficulty: 344,
      exercises: [
        {
          kind: "predict_output",
          id: "func-ausentes-4-e1",
          prompt: "Se valida una edad. ¿Qué muestra?",
          code: [
            "FUNCION validar(edad)",
            "  SI edad < 0 ENTONCES",
            "    RETORNAR [\"error\", \"edad negativa\"]",
            "  FIN SI",
            "  RETORNAR [\"ok\", edad]",
            "FIN FUNCION",
            "INICIO",
            "  a <- validar(-3)",
            "  b <- validar(20)",
            "  ESCRIBIR a[2], \" / \", b[1]",
            "FIN"
          ],
          acceptedOutputs: ["edad negativa / ok"],
          explanation: "De la primera se muestra el motivo, y de la segunda, cómo salió. El error típico es confundir la posición 1 con la 2.",
          concept: "resultado-o-error",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "parentesis-precedencia",
            "listas",
            "posicion-lista",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-ausentes-4-e2",
          prompt: "Completá para usar el valor solo si salió bien:",
          codeTemplate: [
            "FUNCION mitad(n)",
            "  SI n MOD 2 != 0 ENTONCES",
            "    RETORNAR [\"error\", \"es impar\"]",
            "  FIN SI",
            "  RETORNAR [\"ok\", n / 2]",
            "FIN FUNCION",
            "INICIO",
            "  r <- mitad(8)",
            "  SI ___ ENTONCES",
            "    ESCRIBIR r[2] + 1",
            "  FIN SI",
            "FIN"
          ],
          blanks: [
            {
              options: ["r[2] == \"ok\"", "r[1] == \"ok\"", "r[1] == \"error\""],
              correctIndex: 1
            }
          ],
          explanation: "La primera posición dice cómo salió. El error típico es buscar el \"ok\" en el valor.",
          concept: "resultado-o-error",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "operador-mod",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "posicion-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-ausentes-4-e3",
          prompt: "¿Cuándo conviene un par con motivo en vez de NADA?",
          options: [
            "Cuando nunca puede fallar",
            "Cuando el resultado es un número",
            "Cuando quien llama necesita saber por qué falló",
            "Cuando la función es muy corta"
          ],
          correctIndex: 2,
          explanation: "Con el motivo se puede corregir. El error típico es devolver NADA y dejar a la persona adivinando.",
          concept: "resultado-o-error",
          requires: ["posible-valor"]
        }
      ]
    },
    {
      id: "func-ausentes-5",
      title: "Seguir o cortar",
      summary: "En una cadena, el primer error se salta los pasos que siguen.",
      cards: [
        {
          title: "Dos vías",
          text: "Si todo va bien, el dato pasa por cada paso. Al primer error cambia de vía y los demás pasos no se hacen.",
          visual: "two-tracks",
          teaches: ["encadenar-fallos"]
        },
        {
          title: "Una función que decide",
          text: "seguir recibe un resultado y el próximo paso. Si es \"ok\", lo aplica. Si es \"error\", lo deja pasar sin tocarlo.",
          code: [
            "FUNCION seguir(r, paso)",
            "  SI r[1] == \"error\" ENTONCES",
            "    RETORNAR r",
            "  FIN SI",
            "  RETORNAR paso(r[2])",
            "FIN FUNCION",
            "INICIO",
            "  a <- seguir([\"ok\", 5], (n) -> [\"ok\", n * 2])",
            "  b <- seguir([\"error\", \"vacío\"], (n) -> [\"ok\", n * 2])",
            "  ESCRIBIR a[2]",
            "  ESCRIBIR b[2]",
            "FIN"
          ],
          output: ["10", "vacío"],
          teaches: ["encadenar-fallos"]
        },
        {
          title: "Una sola pregunta",
          text: "Sin seguir, tendrías un SI después de cada paso. Con ella, la pregunta está escrita una vez y la cadena se lee limpia.",
          teaches: ["encadenar-fallos"]
        }
      ],
      soundscape: "network",
      difficulty: 345,
      exercises: [
        {
          kind: "mc",
          id: "func-ausentes-5-e1",
          prompt: "En la cadena leer, validar, cobrar, facturar, falla validar. ¿Qué pasos se hacen después?",
          options: ["Cobrar y facturar", "Solo facturar", "Validar otra vez", "Ninguno"],
          correctIndex: 3,
          explanation: "El error pasa de largo hasta el final. El error típico es cobrar igual, con datos que no eran válidos.",
          concept: "encadenar-fallos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-ausentes-5-e2",
          prompt: "El primer paso falla. ¿Qué muestra?",
          code: [
            "FUNCION seguir(r, paso)",
            "  SI r[1] == \"error\" ENTONCES",
            "    RETORNAR r",
            "  FIN SI",
            "  RETORNAR paso(r[2])",
            "FIN FUNCION",
            "FUNCION positivo(n)",
            "  SI n > 0 ENTONCES",
            "    RETORNAR [\"ok\", n]",
            "  FIN SI",
            "  RETORNAR [\"error\", \"no es positivo\"]",
            "FIN FUNCION",
            "INICIO",
            "  r <- seguir(positivo(-1), (n) -> [\"ok\", n + 100])",
            "  ESCRIBIR r[2]",
            "FIN"
          ],
          acceptedOutputs: ["no es positivo"],
          explanation: "El segundo paso no se hace y el motivo llega entero. El error típico es sumar igual y responder 99.",
          concept: "encadenar-fallos",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "parentesis-precedencia",
            "listas",
            "posicion-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-ausentes-5-e3",
          prompt: "En una cadena, la función seguir revisa si hubo un error antes de cada paso. ¿Qué gana quien lee el código?",
          options: [
            "Sabe que ningún paso puede fallar",
            "Ve los pasos sin un SI después de cada uno",
            "Puede cambiar el orden sin pensar",
            "Se ahorra escribir los pasos"
          ],
          correctIndex: 1,
          explanation: "La decisión está en un solo lugar. El error típico es creer que los errores desaparecen: solo quedan ordenados.",
          concept: "encadenar-fallos",
          requires: ["condicion-si"]
        },
        {
          kind: "write_code",
          id: "func-ausentes-5-e4",
          prompt: "Escribí la función dividir(a, b): si b es 0 devuelve [\"error\", \"no se puede\"]; si no, [\"ok\", a / b].",
          starter: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  r <- dividir(a, b)",
            "  ESCRIBIR r[1]",
            "  ESCRIBIR r[2]",
            "FIN"
          ],
          mustUse: ["FUNCION"],
          tests: [
            { inputs: ["10", "2"], output: ["ok", "5"] },
            { inputs: ["8", "0"], output: ["error", "no se puede"] }
          ],
          solution: [
            "FUNCION dividir(a, b)",
            "  SI b == 0 ENTONCES",
            "    RETORNAR [\"error\", \"no se puede\"]",
            "  FIN SI",
            "  RETORNAR [\"ok\", a / b]",
            "FIN FUNCION",
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  r <- dividir(a, b)",
            "  ESCRIBIR r[1]",
            "  ESCRIBIR r[2]",
            "FIN"
          ],
          explanation: "Quien llama siempre recibe una respuesta con la misma forma. El error típico es dividir primero y preguntar después.",
          concept: "resultado-o-error",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "funcion", "fin-funcion", "retornar", "listas", "posicion-lista", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
