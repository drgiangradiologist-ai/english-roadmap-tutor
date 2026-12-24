import { describe, expect, it } from "vitest";
import { lessons, vocab } from "@/content/seed-data";
import { AVAILABLE_DOMAINS } from "@/content/domains";
import { vocabKey } from "@/content/vocab-key";
import { gradeLesson, requiredParts } from "@/lib/curriculum/lesson-parts";
import { normalizeWords, wordAccuracy } from "@/lib/curriculum/text-diff";
import type { LessonRow } from "@/lib/curriculum/types";
import { PLACEMENT_ITEMS, publicPlacementItems, shuffleForDisplay, toOriginalIndex, type ChoiceItem } from "@/lib/placement/questions";
import { scorePlacement } from "@/lib/placement/scoring";
import { LEGACY_VOCAB_KEYS } from "../demo/lib/legacy-vocab";
import { migrate, parseImport, type DemoState } from "../demo/lib/store";

const L = (id: string) => lessons.find((l) => l.id === id) as unknown as LessonRow;

describe("word matching", () => {
  it("treats digits and number words the same", () => {
    expect(wordAccuracy("I leave at eight.", "I leave at 8")).toBe(1);
    expect(normalizeWords("21 patients")).toEqual(["twenty", "one", "patients"]);
  });
  it("expands contractions", () => {
    expect(wordAccuracy("I am a doctor.", "I'm a doctor")).toBe(1);
    expect(wordAccuracy("She can't come.", "she cannot come")).toBe(1);
  });
});

describe("placement", () => {
  it("has items for every level including C2", () => {
    const levels = new Set(PLACEMENT_ITEMS.map((i) => i.level));
    for (const l of ["A1", "A2", "B1", "B2", "C1", "C2"]) expect(levels.has(l as never)).toBe(true);
  });
  it("shuffled display index maps back to the original answer", () => {
    const seed = "test-seed-123";
    const shown = shuffleForDisplay(publicPlacementItems(), seed);
    const original = PLACEMENT_ITEMS.filter((i): i is ChoiceItem => i.section !== "translation");
    let moved = 0;
    for (const item of original) {
      const display = shown.find((s) => s.id === item.id)! as { options: string[] };
      const correctText = item.options[item.answer_index];
      const displayIdx = display.options.indexOf(correctText);
      if (displayIdx !== item.answer_index) moved++;
      expect(toOriginalIndex(item.id, displayIdx, seed)).toBe(item.answer_index);
    }
    expect(moved).toBeGreaterThan(0);
  });
  it("reports the writing section as not evaluated when nothing was graded", () => {
    const r = scorePlacement([], []);
    expect(r.sections.translation).toBeNull();
  });
});

describe("lesson completion", () => {
  const lesson = L("a1-u1-l1-ship-sheep");
  it("requires every part", () => {
    expect(requiredParts(lesson)).toEqual(["listen_choose", "dictation", "speaking"]);
    const g = gradeLesson(lesson, { dictation: lesson.content.dictation });
    expect(g.ok).toBe(false);
    if (!g.ok) expect(g.missing).toEqual(["listen_choose", "speaking"]);
  });
  it("allows skipping speaking when there is no microphone, and says so", () => {
    const listen = lesson.content.listen_choose!.map((q) => q.answer_index);
    const g = gradeLesson(lesson, { listen_choose_answers: listen, dictation: lesson.content.dictation, speaking_skipped: true });
    expect(g.ok && g.skipped).toEqual(["speaking"]);
    expect(g.ok && g.passed).toBe(true);
  });
  it("does not pass under 70%", () => {
    const n = lesson.content.dictation!.length;
    const listen = lesson.content.listen_choose!.map((q) => (q.answer_index === 0 ? 1 : 0));
    const g = gradeLesson(lesson, { listen_choose_answers: listen, dictation: Array(n).fill("wrong words here"), speaking_scores: [1, 1, 1] });
    expect(g.ok && g.passed).toBe(false);
  });
  it("needs every comprehension answer", () => {
    const l = L("a1-u1-l2-to-be");
    expect(gradeLesson(l, { comprehension_answers: [0] }).ok).toBe(false);
  });
});

describe("demo data", () => {
  it("vocab ids are stable and unique", () => {
    const ids = vocab.map(vocabKey);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("legacy keys still exist in the seed", () => {
    const ids = new Set(vocab.map(vocabKey));
    for (const k of LEGACY_VOCAB_KEYS) expect(ids.has(k)).toBe(true);
  });
  it("migrates v1 index refs without losing anything", () => {
    const old = {
      profile: null,
      progress: [{ user_id: "demo", lesson_id: "a1-u1-l1-ship-sheep", status: "completed", score: 0.9, skill_scores: {}, attempts: 1, completed_at: "x" }],
      cards: [
        { id: "c1", card_type: "vocab", ref: "v1", front: "sheep", back: "", due_at: "2026-01-01" },
        { id: "c2", card_type: "error", ref: "e-1", front: "x", back: "", due_at: "2026-01-01" },
      ],
      errors: [],
    } as unknown as DemoState;
    const m = migrate(old);
    expect(m.version).toBe(2);
    expect(m.cards[0].ref).toBe("a1-u1-introductions:sheep:n");
    expect(m.cards[1].ref).toBe("e-1");
    expect(m.progress).toHaveLength(1);
  });
  it("rejects files that are not progress backups", () => {
    expect(() => parseImport("{}")).toThrow();
    expect(() => parseImport("not json")).toThrow();
    const ok = parseImport(JSON.stringify({ app: "english-roadmap-tutor-demo", state: { profile: null, progress: [], cards: [], errors: [] } }));
    expect(ok.version).toBe(2);
  });
  it("only offers domains that have content", () => {
    expect(AVAILABLE_DOMAINS).toEqual(["medical"]);
  });
});
