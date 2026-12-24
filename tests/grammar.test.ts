import { beforeEach, describe, expect, it, vi } from "vitest";
import { cheatSheets, getGrammarLesson, grammarLessons, grammarTopics } from "@/content/grammar";
import { grammarReviews, sheetReviews } from "@/content/grammar/sources";
import { validateGrammar } from "@/content/grammar/validate";
import { TutorTurnSchema } from "@/lib/ai/schemas";
import { applyScore, applyStatus, gradeQuickCheck, isCorrect, type QuickAnswer } from "@/lib/grammar/progress";
import { filterTopics, fold } from "@/lib/grammar/search";
import { GRAMMAR_SUGGESTIONS, mockGrammarTurn, renderGrammarContext } from "@/lib/grammar/tutor";
import type { GrammarStatus } from "@/lib/grammar/types";
import { exportState, load, migrate, parseImport, save, type DemoState } from "../demo/lib/store";

const cond = getGrammarLesson("g-conditionals")!;
const rightAnswers = (l = cond): QuickAnswer[] => l.quickChecks.map((q) => (q.type === "choice" ? q.answerIndex : q.answers[0]));

describe("grammar content", () => {
  it("matches the schema and is internally consistent", () => {
    expect(validateGrammar()).toEqual([]);
  });
  it("has a full lesson for every topic in the catalogue", () => {
    expect(grammarTopics.filter((t) => !getGrammarLesson(t.id)).map((t) => t.id)).toEqual([]);
  });
  it("says for every lesson and cheat sheet which sources it was compared with", () => {
    expect(Object.keys(grammarReviews).sort()).toEqual(grammarTopics.map((t) => t.id).sort());
    expect(Object.keys(sheetReviews).sort()).toEqual(cheatSheets.map((c) => c.id).sort());
    for (const [id, r] of [...Object.entries(grammarReviews), ...Object.entries(sheetReviews)]) {
      expect(r.sources.length, id).toBeGreaterThan(0);
      expect(r.sources.every((s) => URL.canParse(s.url)), id).toBe(true);
      if (r.status === "partial") expect(r.unconfirmed.length, id).toBeGreaterThan(0);
    }
  });
  it("has module-wide sheets for irregular verbs and prepositions", () => {
    expect(cheatSheets.filter((c) => c.scope === "ALL").map((c) => c.id)).toEqual(["irregular-verbs", "adj-prep", "verb-prep"]);
  });
  it("every quick check can be answered fully right", () => {
    for (const l of grammarLessons) expect(gradeQuickCheck(l, rightAnswers(l)), l.id).toMatchObject({ ok: true, score: 1, passed: true, mistakes: [] });
  });
});

describe("quick check grading", () => {
  it("ignores case, spaces and final punctuation in typed answers", () => {
    const q = { type: "fill" as const, prompt: "___ x", answers: ["does not"], explanation: "e" };
    expect(isCorrect(q, "  Doesn’t. ")).toBe(true);
    expect(isCorrect(q, "do not")).toBe(false);
    expect(isCorrect(q, "...")).toBe(false);
  });
  it("needs every answer", () => {
    expect(gradeQuickCheck(cond, [0]).ok).toBe(false);
    expect(gradeQuickCheck(cond, rightAnswers().map((a, i) => (i ? a : null))).ok).toBe(false);
    expect(gradeQuickCheck(cond, rightAnswers().map((a, i) => (i === 1 ? "  " : a))).ok).toBe(false);
  });
  it("turns wrong answers into full-sentence corrections", () => {
    const g = gradeQuickCheck(cond, rightAnswers().map((a, i) => (i ? a : 0)));
    expect(g.ok && g.score).toBe(0.8);
    expect(g.ok && g.mistakes).toMatchObject([{ error_type: "grammar", original: "If you will feel pain, I will stop the scan.", correction: "If you feel pain, I will stop the scan." }]);
  });
  it("passing masters the topic; failing later returns it to review but keeps the best score", () => {
    const a = applyScore(undefined, "g-x", 0.8, "t1");
    expect(a).toMatchObject({ status: "mastered", best_score: 0.8, attempts: 1 });
    expect(applyScore(a, "g-x", 0.4, "t2")).toMatchObject({ status: "reviewing", best_score: 0.8, last_score: 0.4, attempts: 2 });
    expect(applyStatus(a, "g-x", "new", "t3")).toMatchObject({ status: "new", best_score: 0.8 });
  });
});

describe("filter and search", () => {
  const run = (f: Partial<Parameters<typeof filterTopics>[3]>, statusOf: (id: string) => GrammarStatus = () => "new") =>
    filterTopics(grammarTopics, getGrammarLesson, statusOf, { tier: null, status: null, query: "", ...f }).map((t) => t.id);
  it("finds Vietnamese names without diacritics", () => {
    expect(fold("Đảo ngữ")).toBe("dao ngu");
    expect(run({ query: "dao ngu" })).toContain("g-inversion");
    expect(run({ query: "Bị động" })).toContain("g-passive");
  });
  it("finds structures", () => {
    expect(run({ query: "unless" })).toEqual(["g-conditionals"]);
    expect(run({ query: "have + V3" })).toContain("g-present-perfect-basic");
    expect(run({ query: "zzz" })).toEqual([]);
  });
  it("filters by tier and status", () => {
    expect(run({ tier: "C1" }).length).toBe(grammarTopics.filter((t) => t.tier === "C1").length);
    expect(run({ status: "mastered" }, (id) => (id === "g-passive" ? "mastered" : "new"))).toEqual(["g-passive"]);
  });
});

describe("tutor context", () => {
  it("answers each suggestion with that part of the lesson", () => {
    const needles = [cond.forms[0].rows[0].pattern, cond.usages[0].examples[0].en, cond.contrasts[0].takeaway, cond.vietlishWarnings[0].wrong, cond.tips[0]];
    GRAMMAR_SUGGESTIONS.forEach((s, i) => {
      const t = mockGrammarTurn(s, cond);
      expect(t.reply, s).toContain(needles[i]);
      expect(t.corrections).toEqual([]);
      expect(TutorTurnSchema.safeParse(t).success).toBe(true);
    });
  });
  it("admits it cannot answer a free question", () => {
    expect(mockGrammarTurn("Tại sao người Anh lại nói như vậy?", cond).reply).toContain("chưa có AI thật");
  });
  it("checks English sentences and never calls them correct", () => {
    expect(mockGrammarTurn("If she go home, I will call.", cond).corrections[0].correction).toBe("she goes");
    const ok = mockGrammarTurn("If you move, the image will be blurry.", cond);
    expect(ok.corrections).toEqual([]);
    expect(ok.reply).toContain("chưa có nghĩa là câu đã đúng");
  });
  it("gives the real tutor the lesson data", () => {
    expect(renderGrammarContext(cond)).toContain("If + S + had + V3");
  });
});

describe("demo storage", () => {
  beforeEach(() => {
    const m = new Map<string, string>();
    const localStorage = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
    vi.stubGlobal("window", {});
    vi.stubGlobal("localStorage", localStorage);
    return () => vi.unstubAllGlobals();
  });
  const old = { version: 2, profile: null, progress: [{ lesson_id: "a", status: "completed" }], cards: [], errors: [] } as unknown as DemoState;
  it("keeps progress saved before the grammar module existed", () => {
    localStorage.setItem("ert-demo-v1", JSON.stringify(old));
    const s = load();
    expect(s.progress).toEqual(old.progress);
    expect(s.grammar).toEqual([]);
  });
  it("exports and imports grammar progress, and rejects a broken list", () => {
    save(migrate({ ...old, grammar: [applyScore(undefined, "g-passive", 1, "t")] }));
    expect(parseImport(exportState()).grammar).toHaveLength(1);
    expect(() => parseImport(JSON.stringify({ app: "english-roadmap-tutor-demo", state: { ...old, grammar: [{ topic_id: "g-x", status: "??" }] } }))).toThrow(/ngữ pháp/);
  });
});
