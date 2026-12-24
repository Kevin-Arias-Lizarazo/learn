import { describe, expect, it } from "vitest";
import {
  CELEBRATION_KIND_MS,
  LEVELS,
  MAX_CONFETTI,
  buildCelebration,
  celebrationAt,
  celebrationKind,
  celebrationXpText,
  confettiCount,
  levelForXp,
  levelUp,
  starsForScore,
  streakMessage,
  streakStage
} from "../src/logic/rewards";

describe("levels derived from total XP", () => {
  it("starts at level 1 with 0 XP and exposes the full table", () => {
    expect(LEVELS[0]).toMatchObject({ level: 1, minXp: 0 });
    expect(LEVELS.map((entry) => entry.level)).toEqual(
      LEVELS.map((_, index) => index + 1)
    );
    for (let i = 1; i < LEVELS.length; i += 1) {
      expect(LEVELS[i]!.minXp).toBeGreaterThan(LEVELS[i - 1]!.minXp);
      expect(LEVELS[i]!.name).not.toBe(LEVELS[i - 1]!.name);
    }
  });

  it("places every threshold exactly at the start of its level", () => {
    LEVELS.forEach((definition, index) => {
      const info = levelForXp(definition.minXp);
      expect(info.level).toBe(index + 1);
      expect(info.name).toBe(definition.name);
      expect(info.minXp).toBe(definition.minXp);
      expect(info.xpIntoLevel).toBe(0);
      expect(info.progress).toBe(index === LEVELS.length - 1 ? 1 : 0);
      expect(info.isMax).toBe(index === LEVELS.length - 1);
    });
  });

  it("keeps the previous level just below each threshold and reports progress to the next", () => {
    for (let i = 1; i < LEVELS.length; i += 1) {
      const threshold = LEVELS[i]!.minXp;
      const below = levelForXp(threshold - 1);
      expect(below.level).toBe(i);
      expect(below.nextXp).toBe(threshold);
      expect(below.nextName).toBe(LEVELS[i]!.name);
      expect(below.xpToNext).toBe(1);
      expect(below.progress).toBeGreaterThan(0.9);
      expect(below.progress).toBeLessThan(1);
    }

    const start = levelForXp(0);
    expect(start).toMatchObject({
      level: 1,
      name: LEVELS[0]!.name,
      nextXp: LEVELS[1]!.minXp,
      nextName: LEVELS[1]!.name,
      xpIntoLevel: 0,
      xpToNext: LEVELS[1]!.minXp,
      isMax: false
    });
    expect(levelForXp(50).progress).toBeCloseTo(0.5);
  });

  it("caps at the last level and clamps negative XP", () => {
    const max = levelForXp(999_999);
    expect(max.level).toBe(LEVELS.length);
    expect(max.nextXp).toBeNull();
    expect(max.nextName).toBeNull();
    expect(max.xpToNext).toBeNull();
    expect(max.progress).toBe(1);
    expect(max.isMax).toBe(true);

    const negative = levelForXp(-40);
    expect(negative.level).toBe(1);
    expect(negative.xpIntoLevel).toBe(0);
    expect(negative.progress).toBe(0);
  });

  it("detects a level-up only when the phase crosses a threshold", () => {
    expect(levelUp(90, 110)?.level).toBe(2);
    expect(levelUp(90, 110)?.name).toBe(LEVELS[1]!.name);
    expect(levelUp(110, 120)).toBeNull();
    expect(levelUp(250, 250)).toBeNull();
    expect(levelUp(300, 200)).toBeNull();
    expect(levelUp(0, 999_999)?.level).toBe(LEVELS.length);
  });
});

describe("stars by score", () => {
  it("gives 3 stars from 90%, 2 from 75%, 1 from 70% and none below passing", () => {
    expect(starsForScore(0, 0)).toBe(0);
    expect(starsForScore(4, 4)).toBe(3);
    expect(starsForScore(9, 10)).toBe(3);
    expect(starsForScore(8, 10)).toBe(2);
    expect(starsForScore(7, 10)).toBe(1);
    expect(starsForScore(6, 10)).toBe(0);
    expect(starsForScore(69, 100)).toBe(0);
    expect(starsForScore(70, 100)).toBe(1);
    expect(starsForScore(89, 100)).toBe(2);
    expect(starsForScore(90, 100)).toBe(3);
  });

  it("clamps out-of-range counts", () => {
    expect(starsForScore(-2, 4)).toBe(0);
    expect(starsForScore(10, 4)).toBe(3);
    expect(starsForScore(4, 0)).toBe(0);
  });
});

describe("celebration plan", () => {
  const passedPhase = buildCelebration({
    kind: "phase",
    passed: true,
    correctCount: 4,
    totalExercises: 4,
    xpEarned: 40,
    streakDays: 4,
    unlocked: "Se desbloqueó la fase «Variables»"
  });

  it("picks a bigger scene for a topic or a whole section", () => {
    expect(celebrationKind({})).toBe("phase");
    expect(celebrationKind({ topicCompleted: true })).toBe("topic");
    expect(celebrationKind({ sectionCompleted: true })).toBe("section");
    expect(celebrationKind({ topicCompleted: true, sectionCompleted: true })).toBe("section");
  });

  it("runs an ordered, contiguous 3-4 s phase celebration", () => {
    expect(passedPhase.kind).toBe("phase");
    expect(passedPhase.passed).toBe(true);
    expect(passedPhase.stars).toBe(3);
    expect(passedPhase.xpEarned).toBe(40);
    expect(passedPhase.confetti).toBeGreaterThan(0);
    expect(passedPhase.confetti).toBeLessThanOrEqual(MAX_CONFETTI);
    expect(passedPhase.total).toBeGreaterThanOrEqual(3000);
    expect(passedPhase.total).toBeLessThanOrEqual(4000);
    expect(passedPhase.steps[0]!.start).toBe(0);
    for (let i = 1; i < passedPhase.steps.length; i += 1) {
      expect(passedPhase.steps[i]!.start).toBe(passedPhase.steps[i - 1]!.end);
      expect(passedPhase.steps[i]!.end).toBeGreaterThan(passedPhase.steps[i]!.start);
    }
    expect(passedPhase.steps[passedPhase.steps.length - 1]!.end).toBe(passedPhase.total);
    expect(passedPhase.steps.map((step) => step.id)).toEqual([
      "planet",
      "stars",
      "xp",
      "streak",
      "unlocked",
      "actions"
    ]);
  });

  it("makes topic and section celebrations bigger than a phase, still bounded", () => {
    const topic = buildCelebration({
      kind: "topic",
      passed: true,
      correctCount: 4,
      totalExercises: 4,
      xpEarned: 30,
      streakDays: 7,
      unlocked: "Se desbloqueó el tema «Bucles»"
    });
    const section = buildCelebration({
      kind: "section",
      passed: true,
      correctCount: 4,
      totalExercises: 4,
      xpEarned: 30,
      streakDays: 30,
      unlocked: "Se desbloqueó Pseudocódigo"
    });

    expect(topic.total).toBeGreaterThan(passedPhase.total);
    expect(section.total).toBeGreaterThan(topic.total);
    expect(topic.confetti).toBeGreaterThan(passedPhase.confetti);
    expect(section.confetti).toBeGreaterThanOrEqual(topic.confetti);
    expect(topic.confetti).toBeLessThanOrEqual(MAX_CONFETTI);
    expect(section.confetti).toBeLessThanOrEqual(MAX_CONFETTI);
    expect(topic.steps.map((step) => step.id)).toContain("achievement");
    expect(section.steps.map((step) => step.id)).toContain("achievement");
    for (const plan of [topic, section]) {
      expect(plan.steps[plan.steps.length - 1]!.end).toBe(plan.total);
      expect(plan.total).toBeGreaterThanOrEqual(CELEBRATION_KIND_MS.phase.min);
    }
  });

  it("shows no invented XP on a replay that earned 0", () => {
    const replay = buildCelebration({
      kind: "phase",
      passed: true,
      correctCount: 4,
      totalExercises: 4,
      xpEarned: 0,
      streakDays: 1,
      unlocked: null
    });
    expect(replay.xpEarned).toBe(0);
    expect(replay.steps.map((step) => step.id)).toContain("xp");
    expect(celebrationXpText(0)).toBe("Sin XP nueva esta vez");
    expect(celebrationXpText(0)).not.toContain("XP nueva: 0");
    expect(celebrationXpText(40)).toBe("+40 XP");
  });

  it("turns a failing result into a calm plan with next actions only", () => {
    const failed = buildCelebration({
      kind: "phase",
      passed: false,
      correctCount: 2,
      totalExercises: 4,
      xpEarned: 20,
      streakDays: 2,
      unlocked: null
    });
    expect(failed.passed).toBe(false);
    expect(failed.calm).toBe(true);
    expect(failed.stars).toBe(0);
    expect(failed.confetti).toBe(0);
    expect(failed.total).toBe(0);
    expect(failed.steps.map((step) => step.id)).toEqual(["actions"]);
    expect(confettiCount("phase", false)).toBe(0);
    expect(confettiCount("topic", false)).toBe(0);
    expect(confettiCount("section", false)).toBe(0);
  });

  it("reveals steps over time and skips straight to the final state", () => {
    const first = celebrationAt(passedPhase, 0);
    expect(first.stepIndex).toBe(0);
    expect(first.visible).toEqual(["planet"]);
    expect(first.done).toBe(false);

    const planet = passedPhase.steps[0]!;
    const stars = passedPhase.steps[1]!;
    const beforeStars = celebrationAt(passedPhase, planet.end - 1);
    expect(beforeStars.visible).toEqual(["planet"]);
    const atStars = celebrationAt(passedPhase, planet.end);
    expect(atStars.visible).toEqual(["planet", "stars"]);
    expect(atStars.stepIndex).toBe(1);

    const actions = passedPhase.steps.find((step) => step.id === "actions")!;
    const justBeforeActions = celebrationAt(passedPhase, actions.start - 1);
    expect(justBeforeActions.visible).not.toContain("actions");
    expect(justBeforeActions.done).toBe(false);
    const atActions = celebrationAt(passedPhase, actions.start);
    expect(atActions.visible).toContain("actions");

    const final = celebrationAt(passedPhase, passedPhase.total);
    expect(final.done).toBe(true);
    expect(final.stepIndex).toBe(passedPhase.steps.length - 1);
    expect(final.visible).toEqual(passedPhase.steps.map((step) => step.id));
    expect(celebrationAt(passedPhase, passedPhase.total + 500).done).toBe(true);

    const skipped = celebrationAt(passedPhase, 10, true);
    expect(skipped.done).toBe(true);
    expect(skipped.elapsed).toBe(passedPhase.total);
    expect(skipped.visible).toEqual(passedPhase.steps.map((step) => step.id));
    expect(skipped.stepIndex).toBe(passedPhase.steps.length - 1);

    expect(celebrationAt(passedPhase, -50).elapsed).toBe(0);
    expect(celebrationAt(passedPhase, 0).done).toBe(false);
    expect(stars.start).toBe(planet.end);
  });
});

describe("streak stages", () => {
  it("grows the flame at 3, 7, 14 and 30 days", () => {
    const at0 = streakStage(0);
    expect(at0).toMatchObject({ stage: 0, growth: 0, nextAt: 3 });
    expect(at0.label).not.toMatch(/perdiste|fracaso|mal/i);

    const pairs: [number, number][] = [
      [2, 3],
      [6, 7],
      [13, 14],
      [29, 30]
    ];
    for (const [before, at] of pairs) {
      const a = streakStage(before);
      const b = streakStage(at);
      expect(b.growth).toBeGreaterThan(a.growth);
      expect(b.stage).toBeGreaterThan(a.stage);
    }

    expect(streakStage(1).growth).toBeGreaterThan(0);
    expect(streakStage(3).nextAt).toBe(7);
    expect(streakStage(7).nextAt).toBe(14);
    expect(streakStage(14).nextAt).toBe(30);
    expect(streakStage(30).nextAt).toBeNull();
    expect(streakStage(120).growth).toBe(1);
    expect(streakStage(-3)).toEqual(streakStage(0));
    expect(streakStage(3).growth).toBeGreaterThanOrEqual(0);
    expect(streakStage(3).growth).toBeLessThanOrEqual(1);
  });

  it("does not shame the learner after losing the streak", () => {
    expect(streakMessage(0)).toBe("Sin racha: cuando quieras, arrancamos.");
    expect(streakMessage(0)).not.toMatch(/perdiste|fracaso|mal/i);
    expect(streakMessage(1)).toBe("1 día de racha");
    expect(streakMessage(5)).toBe("5 días de racha");
    expect(streakMessage(-1)).toBe(streakMessage(0));
  });
});
