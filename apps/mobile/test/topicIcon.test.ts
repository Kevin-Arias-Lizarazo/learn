import { describe, expect, it } from "vitest";
import { LEARN_PATH } from "../../../packages/content/src/index";
import { iconKindFor } from "../src/logic/topicIcons";

describe("topic icons", () => {
  it("gives each topic of the paradigms section its own icon", () => {
    const stage = LEARN_PATH.stages.find((item) => item.id === "stage-paradigms")!;
    const kinds = stage.topics.map((topic) => iconKindFor(topic.id, topic.title));
    expect(new Set(kinds).size, kinds.join(", ")).toBe(stage.topics.length);
  });

  it("keeps the loop icon for the loops topic", () => {
    expect(iconKindFor("pseudo-bucles", "Bucles")).toBe("loop");
    expect(iconKindFor("x", "Repetir con PARA")).toBe("loop");
  });
});
