import { describe, expect, it } from "vitest";
import {
  LONG_PAUSE_MS,
  MASCOT_LINE_SITUATIONS,
  MASCOT_LINES,
  MASCOT_MOODS,
  moodForSituation,
  nextMood,
  pickLine
} from "../src/logic/mascot";

describe("mascot mood machine", () => {
  it("has no sad or mocking mood", () => {
    expect([...MASCOT_MOODS]).toEqual([
      "idle",
      "thinking",
      "happy",
      "celebrating",
      "encouraging",
      "sleeping"
    ]);
    expect(MASCOT_MOODS).not.toContain("sad");
    expect(MASCOT_MOODS).not.toContain("mocking");
  });

  it("moves through answer, celebration, reading and pause events", () => {
    expect(nextMood("idle", { type: "reading" })).toBe("thinking");
    expect(nextMood("thinking", { type: "answer", correct: true })).toBe("happy");
    expect(nextMood("happy", { type: "answer", correct: false })).toBe("encouraging");
    expect(nextMood("encouraging", { type: "answer", correct: false })).toBe("encouraging");
    expect(nextMood("encouraging", { type: "answer", correct: true })).toBe("happy");
    expect(nextMood("happy", { type: "celebrate" })).toBe("celebrating");
    expect(nextMood("celebrating", { type: "activity" })).toBe("idle");
  });

  it("falls asleep only after a long pause and wakes on activity", () => {
    expect(nextMood("idle", { type: "pause", elapsedMs: LONG_PAUSE_MS - 1 })).toBe("idle");
    expect(nextMood("thinking", { type: "pause", elapsedMs: LONG_PAUSE_MS - 1 })).toBe(
      "thinking"
    );
    expect(nextMood("idle", { type: "pause", elapsedMs: LONG_PAUSE_MS })).toBe("sleeping");
    expect(nextMood("sleeping", { type: "pause", elapsedMs: LONG_PAUSE_MS + 5000 })).toBe(
      "sleeping"
    );
    expect(nextMood("sleeping", { type: "activity" })).toBe("idle");
    expect(nextMood("sleeping", { type: "answer", correct: false })).toBe("encouraging");
  });

  it("maps every situation to a mood", () => {
    expect(moodForSituation("welcome")).toBe("idle");
    expect(moodForSituation("reading")).toBe("thinking");
    expect(moodForSituation("correct")).toBe("happy");
    expect(moodForSituation("wrong")).toBe("encouraging");
    expect(moodForSituation("phaseComplete")).toBe("celebrating");
    expect(moodForSituation("topicComplete")).toBe("celebrating");
    expect(moodForSituation("sectionComplete")).toBe("celebrating");
    expect(moodForSituation("examPassed")).toBe("celebrating");
    expect(moodForSituation("examFailed")).toBe("encouraging");
    expect(moodForSituation("levelUp")).toBe("celebrating");
    expect(moodForSituation("reviewEmpty")).toBe("idle");
    expect(moodForSituation("idle")).toBe("idle");
  });
});

describe("mascot lines", () => {
  it("has at least two varied, non-empty lines per situation", () => {
    for (const situation of MASCOT_LINE_SITUATIONS) {
      const pool = MASCOT_LINES[situation];
      expect(pool.length).toBeGreaterThanOrEqual(2);
      expect(new Set(pool).size).toBe(pool.length);
      for (const line of pool) {
        expect(line.trim().length).toBeGreaterThan(0);
        expect(line).not.toMatch(/respuesta correcta|opción correcta/i);
      }
    }
  });

  it("never repeats a line twice in a row and varies over turns", () => {
    for (const situation of MASCOT_LINE_SITUATIONS) {
      let previous: string | null = null;
      const seen = new Set<string>();
      for (let turn = 0; turn < 12; turn += 1) {
        const line = pickLine(situation, previous, turn);
        expect(MASCOT_LINES[situation]).toContain(line);
        expect(line).not.toBe(previous);
        seen.add(line);
        previous = line;
      }
      expect(seen.size).toBeGreaterThanOrEqual(2);
    }
  });

  it("is deterministic for a given turn and handles a missing previous line", () => {
    expect(pickLine("correct", null, 0)).toBe(pickLine("correct", null, 0));
    expect(pickLine("wrong", MASCOT_LINES.wrong[0]!, 0)).not.toBe(MASCOT_LINES.wrong[0]);
    expect(pickLine("idle", null, -1)).toBe(MASCOT_LINES.idle[0]);
  });
});
