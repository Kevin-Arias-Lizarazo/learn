/**
 * Stage 1: Logic and pseudocode. The first rung of the path.
 * Difficulty grows lesson by lesson; exercise mix goes from recognition
 * (mc) to production (fill_blank, order_steps, predict_output).
 */
export const stage1 = {
  id: "stage-1",
  title: "Pseudocódigo",
  description: "La lógica antes que el lenguaje: algoritmos con INICIO/FIN, LEER, ESCRIBIR y decisiones.",
  lessons: [
    {
      id: "s1-l1",
      title: "Tu primer algoritmo",
      summary:
        "Un algoritmo es una secuencia finita de pasos ordenados que resuelve un problema. En pseudocódigo lo escribimos entre INICIO y FIN. ESCRIBIR muestra un mensaje y LEER recibe un dato del usuario.",
      difficulty: 1,
      exercises: [
        {
          kind: "mc",
          id: "s1-l1-e1",
          prompt: "¿Cuál de estas describe mejor un algoritmo?",
          options: [
            "Un programa escrito en un lenguaje como Python",
            "Una secuencia finita y ordenada de pasos que resuelve un problema",
            "Una lista de tareas sin orden específico",
            "Un diagrama de la computadora"
          ],
          correctIndex: 1,
          explanation:
            "Un algoritmo no depende de un lenguaje: es la secuencia de pasos. El programa es la implementación de un algoritmo en un lenguaje concreto.",
          concept: "definicion-algoritmo"
        },
        {
          kind: "mc",
          id: "s1-l1-e2",
          prompt: "¿Qué hace ESCRIBIR \"Hola\" en pseudocódigo?",
          options: [
            "Guarda el texto Hola en una variable",
            "Pide al usuario que escriba Hola",
            "Muestra el texto Hola en la pantalla",
            "Compara Hola con otro texto"
          ],
          correctIndex: 2,
          explanation:
            "ESCRIBIR muestra información en la pantalla (salida). Lo contrario es LEER, que recibe datos del usuario (entrada).",
          concept: "escribir-salida"
        },
        {
          kind: "fill_blank",
          id: "s1-l1-e3",
          prompt: "Completa el algoritmo que saluda al usuario por su nombre:",
          codeTemplate: ["INICIO", "  ESCRIBIR \"¿Cómo te llamás?\"", "  ___ nombre", "  ESCRIBIR \"Hola, \", nombre", "FIN"],
          blanks: [{ options: ["LEER", "ESCRIBIR", "SUMAR"], correctIndex: 0 }],
          explanation:
            "Para recibir el nombre del usuario usamos LEER: toma lo que la persona teclea y lo guarda en la variable nombre.",
          concept: "leer-entrada"
        },
        {
          kind: "order_steps",
          id: "s1-l1-e4",
          prompt: "Ordená los pasos de un algoritmo que pregunta tu edad y la muestra:",
          steps: ["INICIO", "LEER edad", "ESCRIBIR \"Tu edad es: \", edad", "FIN"],
          explanation:
            "Todo algoritmo empieza con INICIO y termina con FIN. Entre medio, los pasos van en el orden en que se ejecutan: primero se lee el dato, después se usa.",
          concept: "estructura-algoritmo"
        }
      ]
    },
    {
      id: "s1-l2",
      title: "Variables y asignación",
      summary:
        "Una variable es un nombre que guarda un valor que puede cambiar. Se asigna con <-: edad <- 15 pone 15 dentro de edad. De ahí en más, usar edad es usar 15 (o lo que valga después).",
      difficulty: 2,
      exercises: [
        {
          kind: "mc",
          id: "s1-l2-e1",
          prompt: "Después de ejecutar edad <- 15, edad <- edad + 1, ¿cuánto vale edad?",
          options: ["15", "16", "1", "No se puede: edad no puede cambiar"],
          correctIndex: 1,
          explanation:
            "La asignación sobrescribe: edad pasa a valer 15, luego se calcula 15 + 1 = 16 y se guarda de nuevo en edad.",
          concept: "asignacion-sobrescribe"
        },
        {
          kind: "predict_output",
          id: "s1-l2-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: ["x <- 3", "x <- x * 2", "ESCRIBIR x"],
          acceptedOutputs: ["6"],
          explanation: "x vale 3, luego 3 * 2 = 6. ESCRIBIR muestra 6.",
          concept: "asignacion-sobrescribe"
        },
        {
          kind: "fill_blank",
          id: "s1-l2-e3",
          prompt: "Completa: guardar el doble de un número en otra variable:",
          codeTemplate: ["INICIO", "  LEER n", "  doble <- ___", "  ESCRIBIR doble", "FIN"],
          blanks: [{ options: ["n * 2", "doble * 2", "ESCRIBIR n"], correctIndex: 0 }],
          explanation: "El doble de n se calcula con n * 2 y se guarda en la variable doble.",
          concept: "expresiones-aritmeticas"
        },
        {
          kind: "order_steps",
          id: "s1-l2-e4",
          prompt: "Ordená el algoritmo que intercambia los valores de a y b usando una variable auxiliar:",
          steps: ["temp <- a", "a <- b", "b <- temp"],
          explanation:
            "Para intercambiar sin perder datos: guardá a en temp, copiá b en a y por último recuperá el valor original de a desde temp.",
          concept: "variables-auxiliares"
        }
      ]
    },
    {
      id: "s1-l3",
      title: "Decisiones: SI / SI NO",
      summary:
        "Con SI <condición> ... SI NO ... FIN SI el algoritmo elige un camino. La condición es verdadera o falsa: SI edad >= 18 ejecuta el bloque del SI cuando se cumple y el del SI NO cuando no.",
      difficulty: 3,
      exercises: [
        {
          kind: "mc",
          id: "s1-l3-e1",
          prompt: "Con edad <- 20, ¿qué bloque se ejecuta en SI edad >= 18 ... SI NO ... FIN SI?",
          options: ["El bloque del SI", "El bloque del SI NO", "Ambos bloques", "Ninguno"],
          correctIndex: 0,
          explanation:
            "20 >= 18 es verdadero, así que se ejecuta el bloque del SI. El SI NO solo corre cuando la condición es falsa.",
          concept: "condicion-si"
        },
        {
          kind: "predict_output",
          id: "s1-l3-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: ["n <- 7", "SI n MOD 2 == 0 ENTONCES", "  ESCRIBIR \"par\"", "SI NO", "  ESCRIBIR \"impar\"", "FIN SI"],
          acceptedOutputs: ["impar"],
          explanation: "7 dividido por 2 deja resto 1, así que MOD devuelve 1 y 1 == 0 es falso: corre el SI NO.",
          concept: "operador-mod"
        },
        {
          kind: "fill_blank",
          id: "s1-l3-e3",
          prompt: "Completa el control de acceso por edad:",
          codeTemplate: [
            "INICIO",
            "  LEER edad",
            "  ___ edad >= 18 ENTONCES",
            "    ESCRIBIR \"Ingresá\"",
            "  SI NO",
            "    ESCRIBIR \"No podés entrar\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["SI", "MIENTRAS", "PARA"], correctIndex: 0 }],
          explanation: "La estructura condicional en este pseudocódigo se escribe SI <condición> ENTONCES.",
          concept: "condicion-si"
        },
        {
          kind: "order_steps",
          id: "s1-l3-e4",
          prompt: "Ordená la lógica que dice si un año es bisiesto (divisible por 4 y no por 100, o divisible por 400):",
          steps: ["LEER anio", "SI (anio MOD 4 == 0 Y anio MOD 100 != 0) O anio MOD 400 == 0 ENTONCES", "ESCRIBIR \"bisiesto\"", "SI NO", "ESCRIBIR \"no bisiesto\"", "FIN SI"],
          explanation:
            "Primero se lee el dato, después se evalúa la condición completa (con Y y O) y por último se escribe el resultado correspondiente.",
          concept: "condiciones-compuestas"
        }
      ]
    },
    {
      id: "s1-l4",
      title: "Repeticiones: MIENTRAS y PARA",
      summary:
        "MIENTRAS <condición> repite un bloque mientras la condición sea verdadera. PARA i <- 1 HASTA n repite n veces con un contador. Los bucles con condición que nunca cambia son infinitos: el clásico error.",
      difficulty: 4,
      exercises: [
        {
          kind: "mc",
          id: "s1-l4-e1",
          prompt: "¿Cuándo se detiene un MIENTRAS?",
          options: [
            "Cuando el bloque se ejecutó una vez",
            "Cuando su condición se vuelve falsa",
            "Cuando su condición se vuelve verdadera",
            "Nunca se detiene"
          ],
          correctIndex: 1,
          explanation:
            "MIENTRAS evalúa la condición antes de cada vuelta: si es falsa, el bucle termina y el algoritmo sigue después de FIN MIENTRAS.",
          concept: "mientras-bucle"
        },
        {
          kind: "predict_output",
          id: "s1-l4-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: ["suma <- 0", "PARA i <- 1 HASTA 3 HACER", "  suma <- suma + i", "FIN PARA", "ESCRIBIR suma"],
          acceptedOutputs: ["6"],
          explanation: "El bucle suma 1 + 2 + 3. La variable suma acumula: 0, 1, 3, 6.",
          concept: "acumulador-bucle"
        },
        {
          kind: "fill_blank",
          id: "s1-l4-e3",
          prompt: "Completa la cuenta regresiva del 3 al 1:",
          codeTemplate: ["INICIO", "  PARA i <- 3 HASTA 1 PASO ___ HACER", "    ESCRIBIR i", "  FIN PARA", "FIN"],
          blanks: [{ options: ["-1", "1", "0"], correctIndex: 0 }],
          explanation: "Para contar hacia atrás el paso es negativo: -1 hace que i baje 3, 2, 1.",
          concept: "para-paso"
        },
        {
          kind: "order_steps",
          id: "s1-l4-e4",
          prompt: "Ordená el esqueleto de un MIENTRAS que pide números hasta que llegue un 0:",
          steps: ["LEER n", "MIENTRAS n != 0 HACER", "ESCRIBIR \"dato recibido\"", "LEER n", "FIN MIENTRAS"],
          explanation:
            "Se lee el primer dato antes del bucle (lectura previa) y se vuelve a leer dentro, antes de FIN MIENTRAS: así el valor nuevo se reevalúa en la condición.",
          concept: "lectura-previa"
        }
      ]
    }
  ]
} as const;
