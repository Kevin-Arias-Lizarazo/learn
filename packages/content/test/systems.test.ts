import { describe, it, expect } from "vitest";
import { LEARN_PATH } from "../src/index.js";
import { stageLessons, type Exercise, type Lesson, type Topic } from "@learn/shared";

const stage = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
const phases: Lesson[] = stageLessons(stage);
const topics: Topic[] = stage.topics;

/** The 10 topics of the systems section, in the order the spec lists them. */
const TOPIC_TITLES = [
  "Qué es un sistema",
  "Entradas, proceso y salidas",
  "Partes y relaciones",
  "Límites y entorno",
  "Retroalimentación",
  "Subsistemas y jerarquía",
  "Propiedades",
  "Tipos de sistemas",
  "Modelar un sistema",
  "El software como sistema"
];

/** Every learner-visible text of an exercise: prompt, options, blanks, steps, templates and feedback. */
function exerciseTexts(exercise: Exercise): string[] {
  const texts: string[] = [exercise.prompt, exercise.explanation];
  if (exercise.kind === "mc") texts.push(...exercise.options);
  if (exercise.kind === "fill_blank") {
    texts.push(...exercise.codeTemplate);
    for (const blank of exercise.blanks) texts.push(...blank.options);
  }
  if (exercise.kind === "order_steps") texts.push(...exercise.steps);
  if (exercise.kind === "predict_output") texts.push(...exercise.code);
  if (exercise.kind === "write_code") texts.push(...(exercise.starter ?? []), ...exercise.solution);
  return texts;
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function optionGroups(exercise: Exercise): string[][] {
  if (exercise.kind === "mc") return [exercise.options];
  if (exercise.kind === "fill_blank") return exercise.blanks.map((b) => b.options);
  return [];
}

/**
 * Technical words of the section and the phase whose card defines them.
 * A word may not appear in cards or exercises of an earlier phase.
 */
const GLOSSARY: ReadonlyArray<{ term: string; pattern: RegExp; definedIn: string }> = [
  { term: "sistema", pattern: /\bsistemas?\b/i, definedIn: "tgs-l1" },
  { term: "partes", pattern: /\bpartes?\b/i, definedIn: "tgs-l1" },
  { term: "relacionarse", pattern: /\brelaci[oó]n(an|a|es|ada|adas|ado|ados)?\b/i, definedIn: "tgs-l1" },
  { term: "objetivo", pattern: /\bobjetivos?\b/i, definedIn: "tgs-l1" },
  { term: "dependencia", pattern: /\bdependencia\b/i, definedIn: "tgs-que-es-un-sistema-3" },
  { term: "entrada", pattern: /\bentradas?\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "proceso", pattern: /\bprocesos?\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "salida", pattern: /\bsalidas?\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "transformar", pattern: /\btransform(a|an|ar|ado|ada)\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "materia", pattern: /\bmateria\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "energía", pattern: /\benerg[ií]a\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "información", pattern: /\binformaci[oó]n\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "flujo", pattern: /\bflujos?\b/i, definedIn: "tgs-entradas-proceso-salidas-1" },
  { term: "ciclo", pattern: /\bciclos?\b/i, definedIn: "tgs-entradas-proceso-salidas-3" },
  { term: "estructura", pattern: /\bestructuras?\b/i, definedIn: "tgs-partes-y-relaciones-1" },
  { term: "componente", pattern: /\bcomponentes?\b/i, definedIn: "tgs-partes-y-relaciones-1" },
  { term: "conexión", pattern: /\bconexi[oó]n(es)?\b/i, definedIn: "tgs-partes-y-relaciones-1" },
  { term: "límite", pattern: /l[ií]mites?/i, definedIn: "tgs-l4" },
  { term: "entorno", pattern: /\bentornos?\b/i, definedIn: "tgs-l4" },
  { term: "retroalimentación", pattern: /retroalimentaci[oó]n/i, definedIn: "tgs-retroalimentacion-1" },
  { term: "lazo", pattern: /\blazos?\b/i, definedIn: "tgs-retroalimentacion-1" },
  { term: "retroalimentación negativa", pattern: /retroalimentaci[oó]n\s+negativa/i, definedIn: "tgs-retroalimentacion-3" },
  { term: "retroalimentación positiva", pattern: /retroalimentaci[oó]n\s+positiva/i, definedIn: "tgs-retroalimentacion-3" },
  { term: "subsistema", pattern: /\bsubsistemas?\b/i, definedIn: "tgs-subsistemas-jerarquia-1" },
  { term: "nivel", pattern: /\bnivel(es)?\b/i, definedIn: "tgs-subsistemas-jerarquia-1" },
  { term: "jerarquía", pattern: /jerarqu[ií]a/i, definedIn: "tgs-subsistemas-jerarquia-3" },
  { term: "propiedad", pattern: /\bpropiedad(es)?\b/i, definedIn: "tgs-propiedades-1" },
  { term: "sinergia", pattern: /\bsinergia\b/i, definedIn: "tgs-propiedades-1" },
  { term: "emergencia", pattern: /\b(emergencia|emergente|emerge)\b/i, definedIn: "tgs-propiedades-2" },
  { term: "entropía", pattern: /entrop[ií]a/i, definedIn: "tgs-propiedades-3" },
  { term: "homeostasis", pattern: /\bhomeostasis\b/i, definedIn: "tgs-propiedades-4" },
  { term: "rango", pattern: /\brangos?\b/i, definedIn: "tgs-propiedades-4" },
  { term: "equifinalidad", pattern: /\bequifinalidad\b/i, definedIn: "tgs-propiedades-5" },
  { term: "condiciones iniciales", pattern: /condiciones iniciales/i, definedIn: "tgs-propiedades-5" },
  { term: "estado final", pattern: /\bestado final\b/i, definedIn: "tgs-propiedades-5" },
  { term: "abierto", pattern: /\babiert[oa]s?\b/i, definedIn: "tgs-propiedades-5" },
  { term: "cerrado", pattern: /\bcerrad[oa]s?\b/i, definedIn: "tgs-tipos-de-sistemas-1" },
  { term: "aislado", pattern: /\baislad[oa]s?\b/i, definedIn: "tgs-tipos-de-sistemas-1" },
  { term: "frontera", pattern: /\bfronteras?\b/i, definedIn: "tgs-l4" },
  { term: "caja negra", pattern: /cajas?\s+negra/i, definedIn: "tgs-tipos-de-sistemas-3" },
  { term: "datos", pattern: /\bdato(s)?\b/i, definedIn: "tgs-tipos-de-sistemas-3" },
  { term: "programa", pattern: /\bprogram(a|as|ar|arlo|arla|ado|ando)\b/i, definedIn: "tgs-l5" },
  { term: "modelo", pattern: /\bmodel(o|os|ar|ando)\b/i, definedIn: "tgs-modelar-un-sistema-2" },
  { term: "mapa", pattern: /\bmapas?\b/i, definedIn: "tgs-modelar-un-sistema-2" },
  { term: "decisión", pattern: /\bdecisi[oó]n(es)?\b/i, definedIn: "tgs-modelar-un-sistema-2" },
  { term: "software", pattern: /\bsoftware\b/i, definedIn: "tgs-l3" },
  { term: "lógica", pattern: /l[oó]gica/i, definedIn: "tgs-l3" },
  { term: "módulo", pattern: /\bm[oó]dulos?\b/i, definedIn: "tgs-l3" },
  { term: "función", pattern: /\bfunci[oó]n(es)?\b/i, definedIn: "tgs-l3" }
];

describe("systems section (TGS) topics and phases", () => {
  it("has exactly the 10 spec topics in order, with 5 phases each (50 phases)", () => {
    expect(topics).toHaveLength(10);
    expect(topics.map((topic) => topic.title)).toEqual(TOPIC_TITLES);
    for (const topic of topics) {
      expect(topic.lessons, topic.title).toHaveLength(5);
      expect(topic.id.length, topic.title).toBeGreaterThan(0);
      expect(topic.description.length, topic.title).toBeGreaterThan(0);
    }
    expect(phases).toHaveLength(50);
  });

  it("keeps tgs-l1 as the first phase and unique short phase titles and ids", () => {
    expect(phases[0]!.id).toBe("tgs-l1");
    expect(phases[0]!.title).toBe("¿Qué es un sistema?");
    const titles = phases.map((phase) => phase.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.length, title).toBeLessThanOrEqual(45);
    }
    const ids = phases.map((phase) => phase.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives each phase 3 or 4 cards (40 words max, with teaches and visual) and 3 or 4 exercises", () => {
    for (const phase of phases) {
      expect(phase.cards, phase.id).toBeDefined();
      expect(phase.cards!.length, phase.id).toBeGreaterThanOrEqual(3);
      expect(phase.cards!.length, phase.id).toBeLessThanOrEqual(4);
      expect(phase.soundscape, phase.id).toBeTruthy();
      expect(phase.exercises.length, phase.id).toBeGreaterThanOrEqual(3);
      expect(phase.exercises.length, phase.id).toBeLessThanOrEqual(4);
      for (const card of phase.cards!) {
        expect(card.teaches.length, `${phase.id}: ${card.title}`).toBeGreaterThan(0);
        expect(card.visual, `${phase.id}: ${card.title}`).toBeTruthy();
        expect(card.text.trim().split(/\s+/).length, `${phase.id}: ${card.title}`).toBeLessThanOrEqual(40);
      }
    }
    const difficulties = phases.map((phase) => phase.difficulty);
    expect(Math.min(...difficulties)).toBe(1);
    expect(Math.max(...difficulties)).toBe(50);
    for (let i = 1; i < difficulties.length; i++) {
      expect(difficulties[i]!, phases[i]!.id).toBeGreaterThanOrEqual(difficulties[i - 1]!);
    }
  });

  it("never repeats a prompt or an option set across the 50 phases", () => {
    const prompts = new Map<string, string>();
    const optionSets = new Map<string, string>();
    for (const phase of phases) {
      for (const exercise of phase.exercises) {
        const key = normalize(exercise.prompt);
        expect(prompts.get(key), `${phase.id}/${exercise.id} repeats prompt of ${prompts.get(key)}`).toBeUndefined();
        prompts.set(key, `${phase.id}/${exercise.id}`);
        for (const group of optionGroups(exercise)) {
          const setKey = group.map(normalize).sort().join(" | ");
          const owner = optionSets.get(setKey);
          if (owner !== undefined) {
            expect(owner, `${phase.id}/${exercise.id} repeats options of ${owner}`).toBe(`${phase.id}/${exercise.id}`);
          }
          optionSets.set(setKey, `${phase.id}/${exercise.id}`);
        }
      }
    }
  });

  it("spreads the correct answer over all positions", () => {
    const mcPositions = [0, 0, 0, 0];
    let mcCount = 0;
    const blankPositions = [0, 0, 0];
    let blankCount = 0;
    for (const phase of phases) {
      for (const exercise of phase.exercises) {
        if (exercise.kind === "mc") {
          expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
          mcPositions[exercise.correctIndex] = (mcPositions[exercise.correctIndex] ?? 0) + 1;
          mcCount++;
        }
        if (exercise.kind === "fill_blank") {
          for (const blank of exercise.blanks) {
            expect(blank.correctIndex, exercise.id).toBeLessThan(blank.options.length);
            blankPositions[blank.correctIndex] = (blankPositions[blank.correctIndex] ?? 0) + 1;
            blankCount++;
          }
        }
      }
    }
    expect(mcCount).toBeGreaterThanOrEqual(60);
    for (let position = 0; position < 4; position++) {
      const share = mcPositions[position]! / mcCount;
      expect(share, `mc position ${position}: ${mcPositions.join("/")}`).toBeGreaterThanOrEqual(0.15);
      expect(share, `mc position ${position}: ${mcPositions.join("/")}`).toBeLessThanOrEqual(0.35);
    }
    expect(blankCount).toBeGreaterThanOrEqual(40);
    for (let position = 0; position < 3; position++) {
      const share = blankPositions[position]! / blankCount;
      expect(share, `blank position ${position}: ${blankPositions.join("/")}`).toBeGreaterThanOrEqual(0.12);
      expect(share, `blank position ${position}: ${blankPositions.join("/")}`).toBeLessThanOrEqual(0.55);
    }
  });

  it("defines every technical word in a card before any exercise or earlier card uses it", () => {
    const indexOf = new Map(phases.map((phase, index) => [phase.id, index]));
    for (const entry of GLOSSARY) {
      const definedAt = indexOf.get(entry.definedIn);
      expect(definedAt, `unknown phase ${entry.definedIn} for "${entry.term}"`).toBeDefined();
      const definingPhase = phases[definedAt!]!;
      const definedInCard = definingPhase.cards!.some(
        (card) => entry.pattern.test(card.title) || entry.pattern.test(card.text)
      );
      expect(definedInCard, `no card in ${definingPhase.id} defines "${entry.term}"`).toBe(true);
      for (const phase of phases.slice(0, definedAt!)) {
        for (const card of phase.cards!) {
          const text = `${card.title}: ${card.text}`;
          expect(
            entry.pattern.test(text),
            `"${entry.term}" appears in card "${text}" of ${phase.id} before it is defined in ${definingPhase.id}`
          ).toBe(false);
        }
        for (const exercise of phase.exercises) {
          for (const text of exerciseTexts(exercise)) {
            expect(
              entry.pattern.test(text),
              `"${entry.term}" appears in ${phase.id}/${exercise.id} ("${text}") before it is defined in ${definingPhase.id}`
            ).toBe(false);
          }
        }
      }
    }
  });

  it("keeps the review fixes: closed vs isolated, equifinality, non-additive synergy, modelling order and short answers", () => {
    const byId = (id: string) => phases.find((p) => p.id === id)!;
    const allExercises = phases.flatMap((p) => p.exercises);
    const ex = (id: string) => allExercises.find((e) => e.id === id)!;
    const cardText = (id: string) => byId(id).cards!.map((c) => c.text).join(" ");

    // closed (no matter, energy may cross) vs isolated (neither)
    expect(cardText("tgs-tipos-de-sistemas-1")).toMatch(/sistema aislado/i);
    expect(cardText("tgs-tipos-de-sistemas-1")).toMatch(/no intercambia materia/i);
    const predictAislado = allExercises.find(
      (e) => e.kind === "predict_output" && e.acceptedOutputs.includes("aislado")
    );
    expect(predictAislado, "a short answer asks for aislado").toBeTruthy();
    const threeTypes = allExercises.filter(
      (e) =>
        e.kind === "fill_blank" &&
        e.blanks.length === 3 &&
        e.blanks.some((b) => b.options[b.correctIndex] === "Aislado")
    );
    expect(threeTypes.length, "a fill-in distinguishes the three types").toBeGreaterThanOrEqual(1);

    // equifinality: open systems, initial conditions and paths
    expect(cardText("tgs-propiedades-5")).toMatch(/condiciones iniciales/i);
    expect(cardText("tgs-propiedades-5")).toMatch(/sistemas abiertos/i);
    expect(JSON.stringify(ex("tgs-propiedades-4-e3"))).not.toMatch(/cosecha por varios caminos/i);

    // synergy uses a non-additive example
    expect(cardText("tgs-propiedades-1")).not.toMatch(/empujan el mismo carro/i);
    expect(JSON.stringify(ex("tgs-propiedades-1-e1"))).not.toMatch(/empujan el mismo carro/i);
    expect(cardText("tgs-propiedades-1")).toMatch(/heladera/i);

    // boundary before flow when analysing or modelling a system
    const steps = (ex("tgs-l5-e3") as { kind: string; steps: string[] }).steps;
    expect(steps.findIndex((step) => /l[ií]mite/i.test(step))).toBeLessThan(
      steps.findIndex((step) => /entradas, proceso y salidas/i.test(step))
    );
    const modelOrder = ex("tgs-modelar-un-sistema-5-e1");
    if (modelOrder.kind !== "mc") throw new Error("expected mc");
    const rightOrder = modelOrder.options[modelOrder.correctIndex]!;
    expect(rightOrder.search(/l[ií]mite/i)).toBeLessThan(rightOrder.search(/flujo/i));
    const l5Cards = byId("tgs-l5").cards!;
    const limitCardIndex = l5Cards.findIndex((c) => /l[ií]mite/i.test(`${c.title} ${c.text}`));
    const flowCardIndex = l5Cards.findIndex((c) => /flujo/i.test(`${c.title} ${c.text}`));
    expect(limitCardIndex).toBeGreaterThanOrEqual(0);
    expect(limitCardIndex).toBeLessThan(flowCardIndex);
    const software4Cards = byId("tgs-software-como-sistema-4").cards!;
    const limitIdx = software4Cards.findIndex((c) => /l[ií]mite/i.test(`${c.title} ${c.text}`));
    const flowIdx = software4Cards.findIndex((c) => /flujo/i.test(`${c.title} ${c.text}`));
    expect(limitIdx).toBeGreaterThanOrEqual(0);
    expect(limitIdx).toBeLessThan(flowIdx);

    // short answers accept synonyms and singular/plural variants of the same concept
    const outputs = (id: string) => (ex(id) as { acceptedOutputs: string[] }).acceptedOutputs;
    expect(outputs("tgs-que-es-un-sistema-2-e4")).toEqual(
      expect.arrayContaining(["objetivo", "meta", "proposito", "finalidad"])
    );
    expect(outputs("tgs-limites-y-entorno-2-e4")).toEqual(
      expect.arrayContaining(["límite", "limite", "frontera"])
    );
    expect(outputs("tgs-entradas-proceso-salidas-2-e4")).toEqual(
      expect.arrayContaining(["entrada", "entradas"])
    );
    expect(outputs(predictAislado!.id)).toContain("aislado");
  });

  it("never reuses a retired exercise id and avoids English UI words", () => {
    const ids = new Set(phases.flatMap((p) => p.exercises.map((e) => e.id)));
    for (const retired of [
      "tgs-tipos-de-sistemas-1-e2",
      "tgs-tipos-de-sistemas-1-e3",
      "tgs-tipos-de-sistemas-2-e2",
      "tgs-tipos-de-sistemas-2-e3",
      "tgs-tipos-de-sistemas-2-e4",
      "tgs-tipos-de-sistemas-5-e4",
      "tgs-l3-e4"
    ]) {
      expect(ids.has(retired), retired).toBe(false);
    }
    for (const phase of phases) {
      const learnerText = [
        ...phase.cards!.flatMap((card) => [card.title, card.text]),
        ...phase.exercises.flatMap((exercise) => exerciseTexts(exercise))
      ].join(" ");
      expect(learnerText, phase.id).not.toMatch(/\bdelivery\b/i);
      expect(learnerText, phase.id).not.toMatch(/\bplay\b/i);
    }
  });
});
