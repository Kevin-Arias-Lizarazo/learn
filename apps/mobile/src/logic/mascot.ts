/**
 * Robot mascot state: moods, transitions and per-situation Spanish lines.
 * Pure so the machine and the "never twice in a row" rule stay testable.
 */

export const MASCOT_MOODS = [
  "idle",
  "thinking",
  "happy",
  "celebrating",
  "encouraging",
  "sleeping"
] as const;

export type MascotMood = (typeof MASCOT_MOODS)[number];

/** Long pause before the mascot dozes off. */
export const LONG_PAUSE_MS = 12000;

export type MascotEvent =
  | { type: "activity" }
  | { type: "reading" }
  | { type: "answer"; correct: boolean }
  | { type: "celebrate" }
  | { type: "pause"; elapsedMs: number };

/**
 * Mood transition machine. A wrong answer always goes to "encouraging" (there
 * is no sad or mocking mood) and long pauses lead to "sleeping".
 */
export function nextMood(current: MascotMood, event: MascotEvent): MascotMood {
  switch (event.type) {
    case "activity":
      return "idle";
    case "reading":
      return "thinking";
    case "answer":
      return event.correct ? "happy" : "encouraging";
    case "celebrate":
      return "celebrating";
    case "pause":
      return event.elapsedMs >= LONG_PAUSE_MS ? "sleeping" : current;
  }
}

export const MASCOT_LINE_SITUATIONS = [
  "welcome",
  "reading",
  "correct",
  "wrong",
  "phaseComplete",
  "topicComplete",
  "sectionComplete",
  "examPassed",
  "examFailed",
  "reviewEmpty",
  "levelUp",
  "idle"
] as const;

export type MascotSituation = (typeof MASCOT_LINE_SITUATIONS)[number];

/** Mood used by each screen situation. */
export function moodForSituation(situation: MascotSituation): MascotMood {
  switch (situation) {
    case "reading":
      return "thinking";
    case "correct":
      return "happy";
    case "wrong":
    case "examFailed":
      return "encouraging";
    case "phaseComplete":
    case "topicComplete":
    case "sectionComplete":
    case "examPassed":
    case "levelUp":
      return "celebrating";
    case "welcome":
    case "reviewEmpty":
    case "idle":
      return "idle";
  }
}

/**
 * Short lines in rioplatense voseo, one pool per situation. They never reveal
 * an answer and every pool has at least two options to avoid repetition.
 */
export const MASCOT_LINES: Record<MascotSituation, readonly string[]> = {
  welcome: [
    "¡Hola! Soy Orbit, tu copiloto en este viaje.",
    "Vamos a aprender paso a paso, sin apuro.",
    "Te acompaño por el camino: cuando quieras arrancamos."
  ],
  reading: [
    "Leé con calma; cuando quieras seguimos.",
    "Tomate tu tiempo para mirar el dibujo.",
    "Podés releer esta tarjeta las veces que quieras."
  ],
  correct: [
    "¡Muy bien! La tenés clara.",
    "¡Eso! Sumás confianza.",
    "¡Buen trabajo! Seguí así."
  ],
  wrong: [
    "Tranqui, errar también enseña.",
    "Buen intento. Este concepto vuelve en el repaso.",
    "Sin apuro: mirá la explicación y seguimos."
  ],
  phaseComplete: [
    "¡Buen trabajo! Un paso más.",
    "¡Listo! Una fase más en el recorrido."
  ],
  topicComplete: [
    "¡Qué viaje! Se abrió el tema que sigue.",
    "¡Qué grande! Cerraste todo este tema."
  ],
  sectionComplete: [
    "¡Lo lograste! Mirá lo que se abrió en el mapa.",
    "¡Exploraste todo este planeta!"
  ],
  examPassed: [
    "¡Aprobaste! Ese esfuerzo valió la pena.",
    "¡Examen superado! Se abrió lo que sigue."
  ],
  examFailed: [
    "No pasa nada: practicá el tema más flojo y volvé a intentarlo.",
    "Ahora sabés qué repasar. Probá otra vez cuando quieras."
  ],
  reviewEmpty: [
    "No hay nada para repasar. Cuando falles algo, lo traemos acá.",
    "Todo al día. Descansá o seguí con otra fase."
  ],
  levelUp: [
    "¡Se viene una nueva órbita!",
    "¡Nivel nuevo! Tu nave sube un poco más."
  ],
  idle: [
    "Mirá el mapa cuando quieras.",
    "Acá voy a estar para acompañarte."
  ]
};

/**
 * Pick a line for a situation without repeating the previous one. `turn`
 * rotates through the pool deterministically so consecutive calls vary.
 */
export function pickLine(
  situation: MascotSituation,
  previous: string | null = null,
  turn = 0
): string {
  const pool = MASCOT_LINES[situation];
  const candidates = previous ? pool.filter((line) => line !== previous) : [...pool];
  const usable = candidates.length > 0 ? candidates : [...pool];
  const safeTurn = Number.isFinite(turn) && turn > 0 ? Math.floor(turn) : 0;
  return usable[safeTurn % usable.length] ?? pool[0]!;
}
