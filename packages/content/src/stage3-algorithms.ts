/**
 * Algorithms — Big-O, search and sort (authored preview).
 * Currently NOT used by the learning path: this section is planned on the
 * roadmap until its lessons are finished and wired into the dependency graph.
 */
export const stage3 = {
  id: "stage-algorithms",
  title: "Algoritmia",
  description: "Complejidad (Big-O), búsqueda y ordenamiento: cómo escala un algoritmo.",
  dependsOn: ["stage-pseudocode"],
  lessons: [
    {
      id: "s3-l1",
      title: "Complejidad: Big-O",
      summary:
        "Big-O describe cómo crece el trabajo de un algoritmo cuando crecen los datos. O(1) es constante, O(log n) divide el problema, O(n) recorre todo, O(n²) compara todo contra todo.",
      difficulty: 7,
      exercises: [
        {
          kind: "mc",
          id: "s3-l1-e1",
          prompt: "Un bucle que recorre una vez cada elemento de un vector de n elementos es:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          correctIndex: 2,
          explanation: "El trabajo crece en proporción directa a n: un paso por elemento. Eso es O(n), complejidad lineal.",
          concept: "big-o-lineal"
        },
        {
          kind: "mc",
          id: "s3-l1-e2",
          prompt: "Dos bucles anidados que cada uno recorre n elementos:",
          options: ["O(n)", "O(n log n)", "O(n²)", "O(2n)"],
          correctIndex: 2,
          explanation: "Por cada uno de los n elementos externos se hacen n pasos internos: n * n = n².",
          concept: "big-o-cuadratica"
        },
        {
          kind: "predict_output",
          id: "s3-l1-e3",
          prompt: "¿Cuántas veces imprime este algoritmo (¿cuánto escala con n)? ¿Cuál es su Big-O?",
          code: ["// n = 4", "PARA i <- 1 HASTA n HACER", "  PARA j <- i HASTA n HACER", "    ESCRIBIR i, j", "  FIN PARA", "FIN PARA"],
          acceptedOutputs: ["O(n^2)", "O(n²)", "O(n2)", "n^2", "n²"],
          explanation:
            "El bucle interno va desde i hasta n: en total n + (n-1) + ... + 1 = n(n+1)/2 pasos, que escala como n².",
          concept: "big-o-cuadratica"
        }
      ]
    },
    {
      id: "s3-l2",
      title: "Búsqueda binaria",
      summary:
        "La búsqueda binaria encuentra un valor en un vector ordenado comparando con el del medio y descartando la mitad que no puede contenerlo. Cada paso parte el problema a la mitad: O(log n).",
      difficulty: 8,
      exercises: [
        {
          kind: "mc",
          id: "s3-l2-e1",
          prompt: "¿Qué condición necesita la búsqueda binaria para funcionar?",
          options: [
            "Que el vector tenga tamaño par",
            "Que el vector esté ordenado",
            "Que los valores sean números",
            "Que no haya valores repetidos"
          ],
          correctIndex: 1,
          explanation:
            "Descartar mitades solo funciona si el orden dice de qué lado puede estar el valor. Sin orden, la búsqueda binaria no garantiza nada.",
          concept: "busqueda-binaria-requisito"
        },
        {
          kind: "order_steps",
          id: "s3-l2-e2",
          prompt: "Ordená los pasos de una ronda de búsqueda binaria:",
          steps: [
            "medio <- (inicio + fin) DIV 2",
            "SI v[medio] == buscado ENTONCES devolver medio",
            "SI v[medio] < buscado ENTONCES inicio <- medio + 1",
            "SI NO fin <- medio - 1",
            "MIENTRAS inicio <= fin"
          ],
          explanation:
            "Se calcula el medio, se compara: si es igual, listo; si el buscado es mayor, se busca en la mitad derecha (inicio = medio + 1); si es menor, en la izquierda (fin = medio - 1). El bucle sigue mientras quede rango.",
          concept: "busqueda-binaria-pasos"
        }
      ]
    }
  ]
} as const;
