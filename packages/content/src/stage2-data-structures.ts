/**
 * Data structures (authored preview).
 * Currently NOT used by the learning path: this section is planned on the
 * roadmap until its lessons are finished and wired into the dependency graph.
 */
export const stage2 = {
  id: "stage-data-structures",
  title: "Estructuras de datos",
  description: "Cómo organizar la información: vectores, listas y sus recorridos.",
  dependsOn: ["planned-algorithms"],
  lessons: [
    {
      id: "s2-l1",
      title: "Vectores (arreglos)",
      summary:
        "Un vector guarda varios valores bajo un nombre, accesibles por índice. En pseudocódigo los índices arrancan en 1: numeros[1] es el primer elemento. Su tamaño es su longitud.",
      difficulty: 5,
      exercises: [
        {
          kind: "mc",
          id: "s2-l1-e1",
          prompt: "Con numeros <- [10, 20, 30], ¿qué es numeros[2]?",
          options: ["10", "20", "30", "Un error"],
          correctIndex: 1,
          explanation: "En este pseudocódigo los índices empiezan en 1, así que numeros[2] es el segundo valor: 20.",
          concept: "vector-indice"
        },
        {
          kind: "predict_output",
          id: "s2-l1-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: ["v <- [4, 8, 15]", "total <- 0", "PARA i <- 1 HASTA 3 HACER", "  total <- total + v[i]", "FIN PARA", "ESCRIBIR total"],
          acceptedOutputs: ["27"],
          explanation: "El bucle recorre el vector sumando cada elemento: 4 + 8 + 15 = 27.",
          concept: "recorrido-vector"
        },
        {
          kind: "fill_blank",
          id: "s2-l1-e3",
          prompt: "Completa el recorrido que muestra cada elemento:",
          codeTemplate: ["INICIO", "  v <- [5, 6, 7]", "  PARA i <- 1 HASTA ___ HACER", "    ESCRIBIR v[i]", "  FIN PARA", "FIN"],
          blanks: [{ options: ["LONGITUD(v)", "3 * v", "v[3]"], correctIndex: 0 }],
          explanation: "LONGITUD(v) da el tamaño del vector: el bucle va del índice 1 al último.",
          concept: "longitud-vector"
        },
        {
          kind: "order_steps",
          id: "s2-l1-e4",
          prompt: "Ordená el algoritmo que busca un valor x en un vector y avisa si está:",
          steps: [
            "encontrado <- FALSO",
            "PARA i <- 1 HASTA LONGITUD(v) HACER",
            "SI v[i] == x ENTONCES",
            "encontrado <- VERDADERO",
            "FIN PARA",
            "SI encontrado ENTONCES ESCRIBIR \"está\" SI NO ESCRIBIR \"no está\" FIN SI"
          ],
          explanation:
            "Se arranca asumiendo que no está (bandera en FALSO), se recorre el vector marcando la bandera al hallar el valor y al final se decide según la bandera.",
          concept: "busqueda-lineal-basica"
        }
      ]
    },
    {
      id: "s2-l2",
      title: "Acumuladores y contadores",
      summary:
        "Un contador suma 1 en cada vuelta (veces <- veces + 1); un acumulador suma valores (suma <- suma + x). Ambos necesitan valor inicial 0 antes del bucle.",
      difficulty: 6,
      exercises: [
        {
          kind: "mc",
          id: "s2-l2-e1",
          prompt: "¿Qué le pasa a un acumulador si no se inicializa antes del bucle?",
          options: [
            "Nada, se inicializa solo",
            "Empieza con un valor desconocido y el total sale mal",
            "El bucle no arranca",
            "Se inicializa en 1 automáticamente"
          ],
          correctIndex: 1,
          explanation:
            "Sumar sobre un valor desconocido arruina el total. Antes del bucle: suma <- 0.",
          concept: "inicializacion-acumulador"
        },
        {
          kind: "predict_output",
          id: "s2-l2-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: ["cont <- 0", "PARA i <- 1 HASTA 10 HACER", "  SI i MOD 2 == 0 ENTONCES", "    cont <- cont + 1", "  FIN SI", "FIN PARA", "ESCRIBIR cont"],
          acceptedOutputs: ["5"],
          explanation: "Cuenta los pares entre 1 y 10: 2, 4, 6, 8, 10. Son 5.",
          concept: "contador-condicional"
        }
      ]
    }
  ]
} as const;
