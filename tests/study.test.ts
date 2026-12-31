import { describe, expect, it } from "vitest";
import { getGrammarLesson, grammarLessons, grammarTopics } from "@/content/grammar";
import { getPronLesson, pronCards, pronLessons, pronTopics } from "@/content/pronunciation";
import { lessons, units } from "@/content/seed-data";
import { vocabB2 } from "@/content/vocab-b2";
import type { LearnerProfileRow, LessonRow, UnitRow } from "@/lib/curriculum/types";
import { confusable } from "@/lib/flashcards/cloze";
import { applyGrade, type ProgressMap } from "@/lib/flashcards/srs";
import type { GrammarProgressRow } from "@/lib/grammar/types";
import { clozeQuestions, correctQuestions, listenQuestions, mistakeCorrection, structureQuestions, VISIBLE } from "@/lib/practice/questions";
import { buildIndex, search, type SearchFilter } from "@/lib/search";
import { buildQueue, type DeckCard, type QueueInput } from "@/lib/srs/queue";
import { reviewCard } from "@/lib/srs/sm2";
import { buildOverview } from "@/lib/today/overview";
import { pickGrammar, pickPronunciation } from "@/lib/today/plan";

const T = "2026-12-24";
const at = (day: string) => `${day}T12:00:00.000Z`;
const word = (w: string) => vocabB2.find((c) => c.word === w)!;
const card = (id: string, x: Partial<DeckCard> = {}): DeckCard => ({ id, card_type: "vocab", front: id, back: "nghĩa", due_at: at("2026-12-20"), ease_factor: 2.5, interval_days: 0, repetitions: 0, lapses: 0, ...x });
const queue = (x: Partial<QueueInput> = {}) => buildQueue({ b2Cards: vocabB2, b2Progress: {}, pronCards, pronProgress: {}, srsCards: [], newPerDay: 8, offerB2: false, today: T, ...x });

describe("review queue", () => {
  it("is empty for a new learner, and offers B2 words only when asked", () => {
    expect(queue()).toEqual({ due: [], fresh: [], waiting: 0 });
    expect(queue({ offerB2: true }).fresh).toHaveLength(8);
  });
  it("shares the daily limit of new words between lessons and the B2 deck", () => {
    const srsCards = Array.from({ length: 5 }, (_, i) => card(`w${i}`));
    const q = queue({ srsCards, offerB2: true });
    expect(q.due).toEqual([]);
    expect(q.fresh.map((x) => x.kind)).toEqual(["srs", "srs", "srs", "srs", "srs", "b2", "b2", "b2"]);
    // A long lesson is spread over several days.
    const long = queue({ srsCards: Array.from({ length: 20 }, (_, i) => card(`w${i}`)) });
    expect([long.fresh.length, long.waiting]).toEqual([8, 12]);
  });
  it("counts words met today against the limit, whatever the grade", () => {
    const now = new Date(at(T));
    const met = (id: string, g: "again" | "good" | "easy") => {
      const { due_at, ...s } = reviewCard(card(id), g, now);
      return card(id, { ...s, due_at: due_at.toISOString() });
    };
    const srsCards = [met("a", "again"), met("b", "good"), met("c", "easy"), ...Array.from({ length: 10 }, (_, i) => card(`w${i}`))];
    expect(queue({ srsCards, b2Progress: { [vocabB2[0].id]: applyGrade(null, vocabB2[0].id, "good", T) } }).fresh).toHaveLength(4);
  });
  it("mixes the sources and puts forgotten cards first", () => {
    const [a, b] = vocabB2;
    const b2Progress: ProgressMap = { [a.id]: applyGrade(null, a.id, "good", "2026-12-10"), [b.id]: applyGrade(null, b.id, "again", T) };
    const p = pronCards[0];
    const srsCards = [card("e1", { card_type: "error" }), card("old", { repetitions: 2, interval_days: 3 }), card("later", { repetitions: 2, interval_days: 3, due_at: at("2027-01-02") })];
    const q = queue({ b2Progress, pronProgress: { [p.id]: applyGrade(null, p.id, "good", "2026-12-10") }, srsCards });
    expect(q.due.map((x) => x.id)).toEqual(["e1", b.id, "old", p.id, a.id]);
  });
  it("shows a word taught in two places once", () => {
    const b2 = word("flexible");
    const lesson = card("s1", { front: "Flexible" });
    // Not started in the B2 deck: the lesson card teaches it and the B2 card is not offered.
    const before = queue({ srsCards: [lesson], offerB2: true, newPerDay: 50, b2Progress: Object.fromEntries(vocabB2.filter((c) => c.group !== b2.group).map((c) => [c.id, applyGrade(null, c.id, "good", "2026-12-01")])) });
    expect(before.fresh.some((x) => x.id === "s1")).toBe(true);
    expect(before.fresh.some((x) => x.id === b2.id)).toBe(false);
    // Started there: the lesson card steps aside.
    const after = queue({ srsCards: [lesson], b2Progress: { [b2.id]: applyGrade(null, b2.id, "good", "2026-12-01") } });
    expect([...after.due, ...after.fresh].map((x) => x.id)).toEqual([b2.id]);
    // "measure" has a different meaning in each place, so both stay.
    const both = queue({ srsCards: [card("s2", { front: "measure", repetitions: 1, interval_days: 1 })], b2Progress: { [word("measure").id]: applyGrade(null, word("measure").id, "good", "2026-12-01") } });
    expect(both.due).toHaveLength(2);
  });
  it("ignores saved progress of cards that no longer exist", () => {
    expect(queue({ b2Progress: { gone: applyGrade(null, "gone", "good", "2026-12-01") } }).due).toEqual([]);
  });
});

describe("daily plan", () => {
  const row = (topic_id: string, status: GrammarProgressRow["status"], day: string): GrammarProgressRow => ({ topic_id, status, best_score: null, last_score: null, attempts: 1, updated_at: at(day) });
  it("starts at the learner's level and moves on", () => {
    expect(pickGrammar(grammarTopics, [], null, T).pick).toMatchObject({ topic: { level: "A1" }, why: "new" });
    const b1 = pickGrammar(grammarTopics, [], "B1", T).pick!;
    expect(b1.topic.level).toBe("B1");
    expect(pickGrammar(grammarTopics, [row(b1.topic.id, "mastered", "2026-12-23")], "B1", T).pick!.topic.id).not.toBe(b1.topic.id);
    // Above the last level there is: falls back to the hardest topics below it.
    expect(pickGrammar(grammarTopics, [], "C2", T).pick).not.toBeNull();
  });
  it("returns to what is being reviewed, but not twice on one day", () => {
    const again = pickGrammar(grammarTopics, [row("g-passive", "reviewing", "2026-12-22")], "A1", T);
    expect(again).toMatchObject({ pick: { topic: { id: "g-passive" }, why: "again" }, done: false });
    const done = pickGrammar(grammarTopics, [row("g-passive", "reviewing", T)], "A1", T);
    expect(done).toMatchObject({ pick: { why: "new" }, done: true });
  });
  it("still proposes something when everything is mastered", () => {
    const rows = grammarTopics.map((t, i) => row(t.id, "mastered", i === 3 ? "2026-10-01" : "2026-12-20"));
    expect(pickGrammar(grammarTopics, rows, "B2", T).pick).toMatchObject({ topic: { id: grammarTopics[3].id }, why: "refresh" });
  });
  it("picks a pronunciation lesson and sees today's drill", () => {
    const first = pickPronunciation(pronTopics, {}, "A1", T);
    expect(first).toMatchObject({ pick: { why: "new" }, done: false });
    const id = first.pick!.topic.id;
    const begun = { [id]: { best_score: 0.4, checks: [], note: "", practiced_on: "2026-12-23" } };
    expect(pickPronunciation(pronTopics, begun, "A1", T).pick).toMatchObject({ topic: { id }, why: "again" });
    expect(pickPronunciation(pronTopics, { [id]: { ...begun[id], practiced_on: T } }, "A1", T)).toMatchObject({ pick: { why: "new" }, done: true });
    // Records saved by the previous version have no date.
    expect(pickPronunciation(pronTopics, { [id]: { best_score: 0.4, checks: [], note: "" } }, "A1", T).pick!.topic.id).toBe(id);
  });
  it("works with and without a placement result", () => {
    const base = { units: units as unknown as UnitRow[], lessons: lessons as unknown as LessonRow[], progress: [], cards: [], errors: [], grammar: [] };
    expect(buildOverview({ ...base, profile: null })).toMatchObject({ profile: null, roadmap: null });
    const profile = { user_id: "u", level: "B2", stage: "B2", domains: [], daily_minutes: 15, skill_mastery: {} } as unknown as LearnerProfileRow;
    expect(buildOverview({ ...base, profile }).roadmap).toMatchObject({ next: { id: "b2-u1-l1-implied-meaning" }, done: 0 });
  });
});

describe("practice questions", () => {
  it("cloze: the options fit the word class and only one of them fits the meaning", () => {
    const qs = clozeQuestions(vocabB2, {}, T, vocabB2.length);
    expect(qs).toHaveLength(vocabB2.length);
    for (const q of qs) {
      if (q.kind !== "cloze") throw new Error("wrong kind");
      expect(new Set(q.options).size, q.id).toBe(4);
      expect(q.options[q.answer]).toBe(q.card.word);
      for (const o of q.options) if (o !== q.card.word) expect(vocabB2.some((c) => c.word === o && c.group === q.card.group && !confusable(q.card, c)), `${q.card.word} / ${o}`).toBe(true);
      expect(q.parts.map((p) => p.text).join("")).toBe(q.card.example);
    }
  });
  it("cloze: words that need it come first", () => {
    const due = vocabB2[100];
    const known = vocabB2[200];
    const qs = clozeQuestions(vocabB2, { [known.id]: applyGrade(null, known.id, "good", T), [due.id]: applyGrade(null, due.id, "good", "2026-12-01") }, T, 3);
    expect(qs.slice(0, 2).map((q) => q.id)).toEqual([`cloze-${due.id}`, `cloze-${known.id}`]);
  });
  it("correct: every sentence differs from its model, and a mistake can be looked up again", () => {
    const qs = correctQuestions(grammarLessons, new Set(["g-passive"]), 1000);
    expect(qs.length).toBeGreaterThan(100);
    expect(qs[0]).toMatchObject({ topic: { id: "g-passive" } });
    for (const q of qs) {
      if (q.kind !== "correct") throw new Error("wrong kind");
      expect(mistakeCorrection(getGrammarLesson(q.topic.id)!, q.index)).toMatchObject({ original: q.wrong, correction: q.correct, error_type: "grammar" });
      expect(q.wrong + q.correct, q.id).not.toMatch(/[()/]/);
    }
    expect(mistakeCorrection(grammarLessons[0], 99)).toBeNull();
  });
  it("structure: wrong options are not in the sentence", () => {
    const title = new Map(grammarTopics.map((t) => [t.title_vi, t.id]));
    expect(VISIBLE.every((id) => grammarTopics.some((t) => t.id === id))).toBe(true);
    for (let i = 0; i < 20; i++) {
      const qs = structureQuestions(vocabB2, grammarTopics, new Set(), 8);
      expect(qs).toHaveLength(8);
      for (const q of qs) {
        if (q.kind !== "structure") throw new Error("wrong kind");
        expect(new Set(q.options).size).toBe(4);
        expect(q.options.filter((o) => q.card.grammar.includes(title.get(o)!))).toEqual([q.topic.title_vi]);
      }
    }
  });
  it("listen: plays something and has an answer", () => {
    const qs = listenQuestions(pronLessons, new Set(), 1000);
    expect(qs.length).toBeGreaterThan(20);
    for (const q of qs) if (q.kind === "listen") expect(q.audio && q.options[q.answer], q.id).toBeTruthy();
  });
});

describe("search", () => {
  const due = word("barrier");
  const index = buildIndex({ cards: vocabB2, progress: { [due.id]: applyGrade(null, due.id, "good", "2026-12-01") }, topics: grammarTopics, lessonOf: getGrammarLesson, grammarStatus: (id) => (id === "g-passive" ? "mastered" : "new"), pronTopics, pronLessonOf: getPronLesson, pronStatus: () => "new", today: T });
  const find = (x: Partial<SearchFilter>) => search(index, { query: "", kind: null, level: null, status: null, group: null, ...x });
  it("ids are unique across the three kinds", () => {
    expect(new Set(index.map((x) => x.id)).size).toBe(index.length);
    const saved = [...vocabB2, ...pronCards].map((c) => c.id);
    expect(new Set(saved).size).toBe(saved.length);
  });
  it("finds English, Vietnamese without marks, and grammar", () => {
    expect(find({ query: "barrier" })[0].id).toBe(due.id);
    expect(find({ query: "rao can" }).some((x) => x.id === due.id)).toBe(true);
    expect(find({ query: "bị động", kind: "grammar" })[0].id).toBe("g-passive");
  });
  it("finds sounds by transcription", () => {
    expect(find({ query: "/θ/", kind: "pron" }).some((x) => x.id === "p-th")).toBe(true);
    const ipa = find({ query: due.ipa_us, kind: "vocab" });
    expect(ipa[0].id).toBe(due.id);
    expect(find({ query: "θ", kind: "vocab" }).every((x) => x.kind === "vocab" && /θ/.test(`${x.card.ipa_us}${x.card.ipa_uk}`))).toBe(true);
  });
  it("combines filters, and copes with odd input", () => {
    expect(find({ status: "due" }).map((x) => x.id)).toEqual([due.id]);
    expect(find({ status: "known" }).map((x) => x.id)).toEqual(["g-passive"]);
    expect(find({ level: "C1", kind: "vocab" })).toEqual([]);
    expect(find({ query: "zzzz" })).toEqual([]);
    expect(find({ query: "???" })).toEqual([]);
    expect(find({ query: "/" })).toHaveLength(find({}).length);
    expect(find({})).toHaveLength(index.length);
  });
});
