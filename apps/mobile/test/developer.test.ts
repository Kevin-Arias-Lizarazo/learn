import { describe, expect, it, vi } from "vitest";
import type { PathResponse } from "@learn/shared";
import { api, ApiError } from "../src/api";
import { choosePlace, developerError, levelOptions, SECTION_END, showsDeveloper } from "../src/logic/developer";

const path = {
  stages: ["a", "b"].map((stage) => ({
    stageId: stage,
    title: `Sección ${stage}`,
    topics: ["1", "2"].map((topic) => ({
      topicId: `${stage}${topic}`,
      title: `Tema ${stage}${topic}`,
      lessons: ["x", "y"].map((lesson) => ({ lessonId: `${stage}${topic}${lesson}`, title: `Nivel ${lesson}` }))
    }))
  }))
} as unknown as PathResponse;

const idsOf = (chosen: Parameters<typeof choosePlace>[1]) => {
  const { stage, topic, lesson } = choosePlace(path, chosen)!;
  return [stage.stageId, topic.topicId, lesson.lessonId];
};

describe("choosing a place", () => {
  it("starts at the first level and keeps what is chosen", () => {
    expect(idsOf({})).toEqual(["a", "a1", "a1x"]);
    expect(idsOf({ stageId: "b", topicId: "b2", lessonId: "b2y" })).toEqual(["b", "b2", "b2y"]);
  });

  it("goes to the first of the lists below when the one above changes", () => {
    expect(idsOf({ stageId: "b", topicId: "a2", lessonId: "a2y" })).toEqual(["b", "b1", "b1x"]);
    expect(idsOf({ stageId: "a", topicId: "a2", lessonId: "a1y" })).toEqual(["a", "a2", "a2x"]);
  });

  it("offers the end of the section after the levels of any topic", () => {
    const at = (lessonId?: string) => {
      const { topic, level } = choosePlace(path, { stageId: "b", topicId: "b2", lessonId })!;
      return { options: levelOptions(topic), level };
    };
    expect(at().options).toEqual([
      { id: "b2x", title: "1. Nivel x" },
      { id: "b2y", title: "2. Nivel y" },
      { id: SECTION_END, title: "Sección terminada" }
    ]);
    expect(at().level).toBe("b2x");
    expect(at("b2y").level).toBe("b2y");
    expect(at(SECTION_END).level).toBe(SECTION_END);
  });

  it("has no place without sections", () => {
    expect(choosePlace({ ...path, stages: [] }, {})).toBeNull();
  });
});

describe("developer entry and errors", () => {
  it("shows the menu row only when it can be used", () => {
    expect(showsDeveloper(null)).toBe(false);
    expect(showsDeveloper({ available: false, unlocked: false, testing: false })).toBe(false);
    expect(showsDeveloper({ available: true, unlocked: false, testing: false })).toBe(true);
    expect(showsDeveloper({ available: false, unlocked: true, testing: false })).toBe(true);
  });

  it("says that a refused code is wrong, without the reason, and tells it apart from no connection", () => {
    expect(developerError(new ApiError(403, "invalid code"))).toBe("Código incorrecto.");
    expect(developerError(new ApiError(500, "x"))).toBe("Error de API (500)");
    expect(developerError(new TypeError("Failed to fetch"))).toBe("No se pudo conectar con la API.");
  });
});

it("calls the four developer routes", async () => {
  const calls: unknown[] = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    calls.push([new URL(url).pathname, init.method ?? "GET", init.body ? JSON.parse(String(init.body)) : undefined]);
    return new Response("{}");
  });
  try {
    await api.getDeveloper();
    await api.unlockDeveloper("abc");
    await api.goToLevel("tgs-l1");
    await api.setTestProgress(false);
  } finally {
    vi.unstubAllGlobals();
  }
  expect(calls).toEqual([
    ["/developer", "GET", undefined],
    ["/developer/unlock", "POST", { code: "abc" }],
    ["/developer/go", "POST", { lessonId: "tgs-l1" }],
    ["/developer/progress", "POST", { testing: false }]
  ]);
});
