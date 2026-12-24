import type { LessonCardVisual } from "@learn/shared";
import type { TimelineBeatInput } from "../logic/timeline";

export interface VisualSpec {
  id: LessonCardVisual;
  /** Accessibility description of the whole diagram. */
  label: string;
  beats: readonly TimelineBeatInput[];
}

/**
 * Staged story for every theory-card diagram: 3-5 beats, 5-9 seconds total.
 * Captions are Spanish (voseo) and say what is happening in the diagram;
 * they are read-only text and never animate.
 */
export const VISUAL_SPECS: Record<LessonCardVisual, VisualSpec> = {
  "parts-to-system": {
    id: "parts-to-system",
    label:
      "Diagrama: varias partes cumplen su función, se conectan entre sí y forman un sistema con un objetivo común",
    beats: [
      { caption: "Cuatro partes aparecen por separado.", duration: 1700, sfx: "drop" },
      { caption: "Cada parte cumple su función.", duration: 1800, sfx: "process" },
      { caption: "Se conectan entre sí con un objetivo común.", duration: 1800, sfx: "travel" },
      { caption: "Juntas forman un sistema.", duration: 1700, sfx: "arrive" }
    ]
  },
  "input-process-output": {
    id: "input-process-output",
    label:
      "Diagrama: un pedido entra como entrada, la cocina lo transforma en proceso, sale vapor y el plato sale como salida",
    beats: [
      { caption: "Un pedido llega como entrada.", duration: 1500, sfx: "travel" },
      { caption: "La cocina lo recibe y lo prepara.", duration: 1600, sfx: "process" },
      { caption: "Mientras se cocina, sale vapor.", duration: 1600, sfx: "tick" },
      { caption: "El plato sale como salida.", duration: 1600, sfx: "arrive" },
      { caption: "Cada pedido repite el proceso.", duration: 1500, sfx: "tick" }
    ]
  },
  "feedback-loop": {
    id: "feedback-loop",
    label:
      "Diagrama: un termostato mide la temperatura, ajusta la calefacción y el resultado vuelve como nueva entrada",
    beats: [
      { caption: "El termostato mide la temperatura.", duration: 1800, sfx: "tick" },
      { caption: "Compara con la deseada y ajusta la calefacción.", duration: 1900, sfx: "process" },
      { caption: "El resultado vuelve como nueva entrada.", duration: 1800, sfx: "travel" },
      { caption: "El lazo corrige hasta acercarse al objetivo.", duration: 1900, sfx: "arrive" }
    ]
  },
  "boundary-environment": {
    id: "boundary-environment",
    label:
      "Diagrama: un límite separa el sistema de su entorno; una entrada entra desde afuera y una salida vuelve afuera",
    beats: [
      { caption: "El límite separa el sistema del entorno.", duration: 1800, sfx: "process" },
      { caption: "Desde el entorno entra una entrada.", duration: 1800, sfx: "travel" },
      { caption: "El sistema la procesa adentro.", duration: 1800, sfx: "process" },
      { caption: "Hacia el entorno sale una salida.", duration: 1800, sfx: "arrive" }
    ]
  },
  "nested-subsystems": {
    id: "nested-subsystems",
    label:
      "Diagrama: un sistema mayor contiene subsistemas, y cada subsistema se divide en componentes",
    beats: [
      { caption: "Un sistema contiene subsistemas.", duration: 1900, sfx: "process" },
      { caption: "Cada subsistema se divide en componentes.", duration: 1900, sfx: "process" },
      { caption: "Cada componente cumple una tarea chica.", duration: 1900, sfx: "tick" },
      { caption: "Los niveles se conectan de adentro hacia afuera.", duration: 1900, sfx: "arrive" }
    ]
  },
  "software-system": {
    id: "software-system",
    label:
      "Diagrama: una app recibe datos del entorno, los procesa en funciones y muestra una salida en pantalla",
    beats: [
      { caption: "Entran datos desde el entorno.", duration: 1800, sfx: "travel" },
      { caption: "Las funciones los procesan dentro de la app.", duration: 1900, sfx: "process" },
      { caption: "La salida aparece en la pantalla.", duration: 1800, sfx: "arrive" },
      { caption: "El entorno rodea y alimenta a la app.", duration: 1900, sfx: "tick" }
    ]
  },
  "algorithm-steps": {
    id: "algorithm-steps",
    label:
      "Diagrama: un algoritmo es una serie de pasos ordenados que se ejecutan uno por uno hasta terminar",
    beats: [
      { caption: "Un algoritmo es una serie de pasos ordenados.", duration: 1700, sfx: "process" },
      { caption: "Se ejecuta el primer paso.", duration: 1750, sfx: "tick" },
      { caption: "Después el segundo, en orden.", duration: 1750, sfx: "tick" },
      { caption: "Uno por uno hasta terminar.", duration: 1800, sfx: "arrive" }
    ]
  },
  "screen-output": {
    id: "screen-output",
    label:
      "Diagrama: el algoritmo empieza con INICIO, muestra el texto Hola con ESCRIBIR y termina con FIN",
    beats: [
      { caption: "El algoritmo empieza con INICIO.", duration: 1600, sfx: "process" },
      { caption: 'ESCRIBIR "Hola" pide mostrar ese texto.', duration: 1700, sfx: "travel" },
      { caption: "La pantalla muestra el texto Hola.", duration: 1700, sfx: "arrive" },
      { caption: "FIN marca el final del algoritmo.", duration: 1800, sfx: "tick" }
    ]
  },
  "variable-box": {
    id: "variable-box",
    label:
      "Diagrama: una variable es una caja con nombre que guarda un valor y lo reemplaza cuando se asigna otro",
    beats: [
      { caption: "Una variable es una caja con nombre.", duration: 1800, sfx: "drop" },
      { caption: "Guarda un valor adentro, por ejemplo 5.", duration: 1900, sfx: "drop" },
      { caption: "Si le asignás 9, el valor anterior se reemplaza.", duration: 2000, sfx: "arrive" },
      { caption: "La caja conserva solo el último valor.", duration: 1900, sfx: "tick" }
    ]
  },
  "keyboard-input": {
    id: "keyboard-input",
    label:
      "Diagrama: el usuario escribe con el teclado, LEER captura el dato y lo guarda en una variable",
    beats: [
      { caption: "El usuario escribe un dato con el teclado.", duration: 1800, sfx: "tick" },
      { caption: "LEER espera y captura ese valor.", duration: 1800, sfx: "travel" },
      { caption: "El valor queda guardado en una variable.", duration: 1900, sfx: "drop" },
      { caption: "Después el programa lo puede usar.", duration: 1900, sfx: "arrive" }
    ]
  },
  "assignment-update": {
    id: "assignment-update",
    label:
      "Diagrama: en una asignación primero se calcula el lado derecho y después se guarda el resultado en la variable de la izquierda",
    beats: [
      { caption: "Una asignación guarda un valor en una variable.", duration: 1900, sfx: "drop" },
      { caption: "Si la variable ya tenía un valor, lo pisa.", duration: 1900, sfx: "tick" },
      { caption: "Primero se calcula lo de la derecha.", duration: 2000, sfx: "process" },
      { caption: "Después se guarda el resultado a la izquierda.", duration: 2000, sfx: "arrive" }
    ]
  },
  "swap-values": {
    id: "swap-values",
    label:
      "Diagrama: para intercambiar a y b se copia a en temp, luego b en a y por último temp en b; temp conserva el valor original",
    beats: [
      { caption: "Querés intercambiar los valores de a y b.", duration: 1900, sfx: "tick" },
      { caption: "temp <- a: guardás una copia de a en temp.", duration: 2000, sfx: "drop" },
      { caption: "a <- b: b se copia en a y pisa su valor.", duration: 2000, sfx: "travel" },
      { caption: "b <- temp: b recibe el 3 que guardó temp.", duration: 2100, sfx: "arrive" }
    ]
  },
  "true-false": {
    id: "true-false",
    label:
      "Diagrama: una condición compara dos valores y devuelve verdadero o falso según el resultado",
    beats: [
      { caption: "Una comparación devuelve verdadero o falso.", duration: 1800, sfx: "process" },
      { caption: "2 es mayor que 5: falso.", duration: 1800, sfx: "branch" },
      { caption: "5 es mayor que 2: verdadero.", duration: 1800, sfx: "tick" },
      { caption: "El programa decide según ese resultado.", duration: 2000, sfx: "arrive" }
    ]
  },
  "condition-branch": {
    id: "condition-branch",
    label:
      "Diagrama: una condición decide entre dos caminos; con n igual a 12 va por SÍ y con n igual a 4 va por NO",
    beats: [
      { caption: "Una condición pregunta: ¿n es mayor que 10?", duration: 2000, sfx: "process" },
      { caption: "Con n = 12 es verdadero: va por el camino SÍ.", duration: 2100, sfx: "branch" },
      { caption: "Con n = 4 es falso: va por el camino NO.", duration: 2100, sfx: "branch" },
      { caption: "En cada ejecución se toma un solo camino.", duration: 2000, sfx: "arrive" }
    ]
  },
  remainder: {
    id: "remainder",
    label:
      "Diagrama: el resto de una división es lo que sobra; 7 entre 2 deja resto 1 y 10 entre 2 deja resto 0",
    beats: [
      { caption: "El resto (MOD) es lo que sobra de una división.", duration: 1900, sfx: "process" },
      { caption: "7 dividido 2 da 3 y sobra 1.", duration: 1900, sfx: "tick" },
      { caption: "10 dividido 2 da 5 y sobra 0.", duration: 1900, sfx: "tick" },
      { caption: "Si el resto es 0, el número es par.", duration: 2100, sfx: "arrive" }
    ]
  },
  "loop-while": {
    id: "loop-while",
    label:
      "Diagrama: un bucle MIENTRAS pregunta la condición antes de cada vuelta y termina cuando se vuelve falsa",
    beats: [
      { caption: "Un bucle MIENTRAS repite mientras la condición sea verdadera.", duration: 2100, sfx: "process" },
      { caption: "Al empezar cada vuelta se pregunta si continuar.", duration: 2100, sfx: "branch" },
      { caption: "Cada vuelta ejecuta el cuerpo y suma 1 al contador.", duration: 2100, sfx: "tick" },
      { caption: "Cuando la condición se vuelve falsa, el bucle termina.", duration: 2100, sfx: "arrive" }
    ]
  },
  "loop-count": {
    id: "loop-count",
    label:
      "Diagrama: un bucle PARA repite una cantidad fija de veces con una variable de control que arranca en 1 y suma 1",
    beats: [
      { caption: "Un bucle PARA repite una cantidad fija de veces.", duration: 2000, sfx: "process" },
      { caption: "La variable de control arranca en 1.", duration: 2000, sfx: "tick" },
      { caption: "Se ejecuta el cuerpo y la variable suma 1.", duration: 2000, sfx: "tick" },
      { caption: "Cuando pasa el límite de 3, el bucle se detiene.", duration: 2000, sfx: "arrive" }
    ]
  },
  accumulator: {
    id: "accumulator",
    label:
      "Diagrama: un acumulador arranca en 0 y suma 4, 6 y 2 uno por uno hasta terminar en 12",
    beats: [
      { caption: "Un acumulador guarda una suma que crece.", duration: 1800, sfx: "process" },
      { caption: "Arranca en 0 antes del bucle.", duration: 1750, sfx: "drop" },
      { caption: "Llega 4 y el total pasa a 4.", duration: 1750, sfx: "tick" },
      { caption: "Llega 6 y el total pasa a 10.", duration: 1750, sfx: "tick" },
      { caption: "Llega 2 y el total termina en 12.", duration: 1750, sfx: "arrive" }
    ]
  }
};
