import type { Topic } from "@learn/shared";

/** Partes y relaciones */
export const partesYRelaciones: Topic = {
  id: "tgs-partes-y-relaciones",
  title: "Partes y relaciones",
  description: "Las partes de un sistema y cómo se conectan entre sí.",
  lessons: [
    {
      id: "tgs-l2",
      title: "Partes de un sistema",
      summary:
        "Dentro de un sistema hay subsistemas (sistemas más chicos que lo componen), componentes y retroalimentación (la salida que vuelve para ajustar el funcionamiento). Un termostato es el ejemplo típico: mide, actúa y vuelve a medir para corregir el rumbo.",
      cards: [
        {
          title: "Subsistemas",
          text: "Un sistema se arma con subsistemas, que son sistemas más chicos con su propio objetivo. La escuela es un sistema y el registro de notas es uno de sus subsistemas.",
          visual: "nested-subsystems",
          teaches: ["subsistemas"]
        },
        {
          title: "La salida vuelve",
          text: "Un termostato mide la temperatura y enciende o apaga la calefacción. La salida vuelve como entrada para corregir el rumbo: eso es retroalimentación.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "Jerarquía",
          text: "Un subsistema puede contener componentes. En software: la app es el sistema, los módulos son subsistemas y las funciones son componentes. Cada nivel cumple su parte.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas", "subsistemas"]
        },
        {
          title: "Una ayuda en tu app",
          text: "Si escribís mal tu correo, la app te avisa y vos lo corregís. El aviso es una salida que provoca una entrada nueva: eso también es retroalimentación.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        }
      ],
      soundscape: "machine",
      difficulty: 2,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l2-e1",
          prompt: "En una escuela, el sistema de notas es…",
          options: [
            "El entorno de la escuela",
            "Un subsistema de la escuela",
            "La salida de la escuela",
            "El objetivo de la escuela"
          ],
          correctIndex: 1,
          explanation:
            "Un subsistema es un sistema dentro de otro, con su propio objetivo (registrar y calcular notas) que aporta al objetivo mayor (enseñar).",
          concept: "subsistemas",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l2-e2",
          prompt: "Un termostato mide la temperatura y enciende/apaga la calefacción. ¿Qué propiedad de los sistemas es?",
          options: ["Objetivo", "Subsistema", "Retroalimentación", "Jerarquía"],
          correctIndex: 2,
          explanation:
            "La salida (temperatura actual) vuelve como entrada para corregir el funcionamiento: eso es retroalimentación, y es la base del control en cualquier sistema, también en software.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-l2-e5",
          prompt:
            "Un termostato marca 18 °C y su objetivo es 20 °C. Enciende la calefacción y vuelve a medir. ¿Qué es esa nueva medición que vuelve a entrar?",
          options: [
            "Una entrada nueva que sirve para corregir el rumbo",
            "Una salida que no afecta al sistema",
            "Un subsistema de la calefacción",
            "El objetivo del termostato"
          ],
          correctIndex: 0,
          explanation:
            "La salida (la temperatura medida) vuelve a entrar como entrada para decidir si sigue calentando: eso es retroalimentación. Sirve para acercar el sistema a su objetivo.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "order_steps",
          id: "tgs-l2-e4",
          prompt: "Ordená de mayor a menor estos niveles de un sistema:",
          steps: ["Sistema", "Subsistema", "Componente"],
          explanation:
            "Jerarquía típica: el sistema contiene subsistemas, y cada subsistema contiene componentes. En software: la app (sistema) tiene módulos (subsistemas) que tienen funciones (componentes).",
          concept: "jerarquia-sistemas",
          requires: ["subsistemas", "definicion-sistema"]
        }
      ]
    }
  ]
};
