import { describe, expect, it } from "vitest";
import { hasWindow } from "@learn/shared";
import { stageInterfaces } from "../src/interfaces/index.js";
import { checkSection } from "./helpers/section.js";

const lessons = stageInterfaces.topics.flatMap((topic) => topic.lessons);

/** What the programs do in their windows is in interfaces-a and interfaces-b. */
checkSection({
  stage: stageInterfaces,
  titles: [
    "Tu primera ventana",
    "Cuando lo tocan",
    "Cambiar lo que se ve",
    "Qué trae el evento",
    "Que elija la suerte",
    "El tiempo pasa solo",
    "Moverse y esconderse",
    "Dejar de responder",
    "Dibujar con el dedo"
  ],
  firstDifficulty: 401,
  // 421 to 425 wait for "Lo que alguien escribe".
  difficulties: [...Array.from({ length: 20 }, (_, at) => 401 + at), ...Array.from({ length: 25 }, (_, at) => 426 + at)],
  pieces: [
    [/IMPORTAR/, "importar-modulo"],
    [/\.cuando\(/, "registrar-funcion"],
    [/addEventListener/, "listener"],
    [/ USA /, "usa"],
    [/evento\.\w/, "evento-datos"],
    [/azar\./, "modulo-azar"],
    [/azar\.entre/, "azar-entre"],
    [/\breloj\./, "modulo-reloj"],
    [/\(\\"segundo/, "evento-segundo"],
    [/\.mover\(/, "mover-pieza"],
    [/\.visible/, "esconder-pieza"],
    [/\.olvidar\(/, "olvidar-funcion"],
    [/removeEventListener/, "olvidar-en-javascript"],
    [/Lienzo/, "lienzo"],
    [/\.linea\(/, "linea-lienzo"],
    [/\.limpiar\(/, "limpiar-lienzo"]
  ],
  prose: true,
  windows: true
});

describe("the code of a card of Interfaces", () => {
  const shown = lessons.flatMap((lesson) => lesson.cards!.flatMap(({ title, code, output }) => (code ? [{ title, code, output }] : [])));

  it("is a program with what it prints, a JSON, JavaScript or a function alone; what opens a window is always to try", () => {
    for (const { title, code, output } of shown) {
      expect(hasWindow(code), title).toBe(false);
      if (output) continue;
      const text = code.join("\n");
      if (/^FUNCION \w+\(\w*\) USA /.test(text)) continue;
      if (!/addEventListener/.test(text)) expect(() => JSON.parse(text), title).not.toThrow();
    }
  });
});
