import { describe, expect, it } from "vitest";
import { enforceTutorLimits, TutorTurnSchema, type TutorTurn } from "@/lib/ai/schemas";
import { mockTutorTurn } from "@/lib/ai/mock";
import { STAGE_CONFIG, STAGE_ORDER } from "@/lib/curriculum/levels";
import { alignWords, wordAccuracy } from "@/lib/curriculum/text-diff";
import type { LessonRow, ProgressRow, UnitRow } from "@/lib/curriculum/types";
import { validateSeed } from "@/content/validate";
import { lessons as seedLessons, units as seedUnits } from "@/content/seed-data";
import { PLACEMENT_ITEMS, publicPlacementItems, type ChoiceItem } from "@/lib/placement/questions";
import { scorePlacement } from "@/lib/placement/scoring";
import { buildRoadmap, computeSkillMastery, nextLessonFrom } from "@/lib/progress/unlock";
import { NEW_CARD_STATE, reviewCard } from "@/lib/srs/sm2";
import { ttsCacheKey } from "@/lib/tts/hash";

const units = seedUnits as unknown as UnitRow[];
const lessons = seedLessons as unknown as LessonRow[];

describe("curriculum", () => {
  it("stage weights follow the spec and sum to 100", () => {
    expect(STAGE_CONFIG.A1_A2.weights).toEqual({ listening: 30, speaking: 25, reading: 25, writing: 20 });
    expect(STAGE_CONFIG.B1.weights).toEqual({ listening: 25, speaking: 30, reading: 25, writing: 20 });
    expect(STAGE_CONFIG.B2.weights).toEqual({ listening: 25, speaking: 20, reading: 30, writing: 25 });
    for (const s of STAGE_ORDER) {
      const w = STAGE_CONFIG[s].weights;
      expect(w.listening + w.speaking + w.reading + w.writing).toBe(100);
    }
  });
  it("seed data is consistent (one unit per stage, valid IPA and content)", () => {
    expect(validateSeed()).toEqual([]);
  });
});

describe("SRS (SM-2)", () => {
  const now = new Date("2026-01-01T00:00:00Z");
  it("grows intervals on success", () => {
    const a = reviewCard(NEW_CARD_STATE, "good", now);
    const b = reviewCard(a, "good", now);
    const c = reviewCard(b, "good", now);
    expect([a.interval_days, b.interval_days]).toEqual([1, 3]);
    expect(c.interval_days).toBeGreaterThan(b.interval_days);
  });
  it("resets on lapse and never drops ease below 1.3", () => {
    let s = reviewCard(reviewCard(NEW_CARD_STATE, "good", now), "good", now);
    for (let i = 0; i < 10; i++) s = reviewCard(s, "again", now);
    expect(s.repetitions).toBe(0);
    expect(s.interval_days).toBe(1);
    expect(s.ease_factor).toBeGreaterThanOrEqual(1.3);
    expect(s.lapses).toBe(10);
  });
});

describe("text diff", () => {
  it("detects missing final words and substitutions", () => {
    const ops = alignWords("I live in a big city.", "I leave in big city");
    expect(ops.filter((o) => o.op === "substitute")).toHaveLength(1);
    expect(ops.filter((o) => o.op === "missing")).toHaveLength(1);
    expect(wordAccuracy("I live in a big city.", "i live in a big city")).toBe(1);
  });
});

describe("placement", () => {
  const choiceItems = PLACEMENT_ITEMS.filter((i): i is ChoiceItem => i.section !== "translation");
  it("never leaks answers to the browser", () => {
    for (const item of publicPlacementItems()) {
      expect(item).not.toHaveProperty("answer_index");
      expect(item).not.toHaveProperty("reference");
    }
  });
  it("all correct → C2 (C1–C2 stage)", () => {
    const r = scorePlacement(choiceItems.map((i) => ({ item_id: i.id, choice_index: i.answer_index, time_ms: 1000 })), []);
    expect(r.level).toBe("C2");
    expect(r.stage).toBe("C1_C2");
  });
  it("only A1/A2 correct → A2, writing can lift one level at most", () => {
    const answers = choiceItems.map((i) => ({ item_id: i.id, choice_index: ["A1", "A2"].includes(i.level) ? i.answer_index : null, time_ms: 1000 }));
    expect(scorePlacement(answers, []).level).toBe("A2");
    expect(scorePlacement(answers, [{ item_id: "t2", score: 1, estimated_level: "C2" }]).level).toBe("B1");
  });
  it("reflex answers after the time limit do not count", () => {
    const answers = choiceItems.map((i) => ({ item_id: i.id, choice_index: i.answer_index, time_ms: i.section === "reflex" ? 20000 : 1000 }));
    expect(scorePlacement(answers, []).sections.reflex).toBe(0);
  });
  it("blank test → A1", () => {
    expect(scorePlacement([], []).level).toBe("A1");
  });
});

describe("roadmap unlocking", () => {
  const prog = (lesson_id: string, score = 0.9): ProgressRow => ({ user_id: "u", lesson_id, status: "completed", score, skill_scores: { reading: score, writing: score }, attempts: 1, completed_at: "x" });

  it("A1 starter: only first A1 lesson available, later stages locked", () => {
    const r = buildRoadmap("A1_A2", units, lessons, []);
    expect(r[0].unlocked).toBe(true);
    expect(r[1].unlocked).toBe(false);
    expect(r[0].units[0].id).toBe("a1-u0-sound-system");
    expect(r[0].units[0].lessons.map((l) => l.state)).toEqual(["available", "locked", "locked", "locked", "locked", "locked"]);
    expect(nextLessonFrom(r, "A1_A2")?.id).toBe("a1-u0-l1-vowels");
  });
  it("a stage with saved progress stays open even if new lessons are added", () => {
    const p = [{ user_id: "u", lesson_id: "b1-u1-l1-past-story", status: "in_progress" as const, score: null, skill_scores: {}, attempts: 1, completed_at: null }];
    const r = buildRoadmap("A1_A2", units, lessons, p);
    expect(r[1].unlocked).toBe(true);
  });
  it("B2 placement opens A1–B2, keeps C1 locked", () => {
    const r = buildRoadmap("B2", units, lessons, []);
    expect(r.map((s) => s.unlocked)).toEqual([true, true, true, false]);
    expect(nextLessonFrom(r, "B2")?.id).toBe("b2-u1-l1-implied-meaning");
  });
  it("passing ≥80% of a stage unlocks the next one", () => {
    const a1 = lessons.filter((l) => l.unit_id.startsWith("a1"));
    const r = buildRoadmap("A1_A2", units, lessons, a1.map((l) => prog(l.id)));
    expect(r[1].unlocked).toBe(true);
    const low = buildRoadmap("A1_A2", units, lessons, a1.map((l) => prog(l.id, 0.5)));
    expect(low[1].unlocked).toBe(false);
  });
  it("skill mastery is weighted per stage", () => {
    const m = computeSkillMastery(lessons, units, [prog("a1-u1-l1-ship-sheep", 0.8)]);
    expect(m.reading).toBe(80);
    expect(m.listening).toBe(0);
  });
});

describe("AI guardrails", () => {
  it("caps corrections at 3, removes duplicates and no-op fixes", () => {
    const c = (o: string, f: string) => ({ error_type: "grammar" as const, original: o, correction: f, explanation: "x", rule: "r" });
    const turn: TutorTurn = {
      reply: "ok",
      corrections: [c("a", "b"), c("a", "b"), c("same", "same"), c("c", "d"), c("e", "f"), c("g", "h")],
      next_task: { type: "speak", instruction: "do one thing" },
      learner_attempted: true,
      srs_suggestions: [1, 2, 3, 4, 5].map((i) => ({ front: `${i}`, back: `${i}` })),
      accent_note: null,
    };
    const out = enforceTutorLimits(turn);
    expect(out.corrections.map((x) => x.original)).toEqual(["a", "c", "e"]);
    expect(out.srs_suggestions).toHaveLength(3);
  });
  it("mock tutor output satisfies the schema", () => {
    const t = mockTutorTurn("he go to work and i doctor", "objective");
    expect(TutorTurnSchema.safeParse(t).success).toBe(true);
    expect(t.corrections.length).toBeLessThanOrEqual(3);
  });
});

describe("TTS cache key", () => {
  it("is stable across whitespace and depends on voice and speed", () => {
    const k = ttsCacheKey("Hello  world ", "en-US-Neural2-F", 1);
    expect(k).toBe(ttsCacheKey("Hello world", "en-US-Neural2-F", 1.0));
    expect(k).not.toBe(ttsCacheKey("Hello world", "en-GB-Neural2-A", 1));
    expect(k).not.toBe(ttsCacheKey("Hello world", "en-US-Neural2-F", 0.75));
    expect(k).toMatch(/^[a-f0-9]{64}$/);
  });
});
