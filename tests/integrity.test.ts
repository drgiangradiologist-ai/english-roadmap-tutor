import { describe, expect, it } from "vitest";
import { auditCards, auditContent, auditGroups, auditOverlap } from "@/content/integrity";
import { vocabB2 } from "@/content/vocab-b2";
import { confusable, findTarget, senses, splitExample } from "@/lib/flashcards/cloze";
import type { VocabCard } from "@/lib/flashcards/types";

const card = (id: string, x: Partial<VocabCard> = {}): VocabCard => ({ id, group: "verbs", word: id, ipa_us: "/a/", ipa_uk: "/a/", meaning_vi: `nghĩa ${id}`, example: `They ${id} it.`, example_vi: "Câu dịch.", topic: "work", grammar: ["g-a"], ...x });
const grammar = new Set(["g-a"]);
const titles = (cards: VocabCard[]) => auditCards(cards, grammar).filter((f) => f.level === "error").map((f) => f.title);

describe("the app's own content", () => {
  it("has no broken link, duplicate id or unexplained duplicate", () => {
    expect(auditContent().filter((f) => f.level === "error")).toEqual([]);
  });
});

describe("audit on made-up data", () => {
  it("accepts clean and empty data", () => {
    expect(auditCards([], grammar)).toEqual([]);
    expect(auditCards([card("run"), card("jump")], grammar)).toEqual([]);
  });
  it("reports two cards that would share saved progress", () => {
    expect(titles([card("run"), card("run", { example: "We run fast." })])[0]).toMatch(/ID thẻ bị trùng/);
  });
  it("reports a repeated example whatever its punctuation and case", () => {
    expect(titles([card("run", { example: "They run and jump." }), card("jump", { example: "they run and jump" })])[0]).toMatch(/Câu ví dụ/);
  });
  it("wants a note when two words have the same meaning", () => {
    const same = { meaning_vi: "chạy (nhanh)" };
    expect(titles([card("run", same), card("sprint", { meaning_vi: "Chạy" })])).toHaveLength(1);
    expect(titles([card("run", { ...same, note: "x" }), card("sprint", { meaning_vi: "chạy", note: "y" })])).toEqual([]);
  });
  it("reports a missing word in the example and an unknown grammar topic", () => {
    expect(titles([card("run", { example: "They ran.", grammar: ["g-b"] })])).toHaveLength(2);
    expect(titles([card("run", { example: "They ran.", target: "ran" })])).toEqual([]);
  });
  it("reports lessons in no group, in two groups, and unknown ids", () => {
    expect(auditGroups("x", [{ id: "1", topics: ["a", "b"] }, { id: "2", topics: ["b", "z"] }], ["a", "b", "c"]).map((f) => f.items)).toEqual([["c"], ["z"], ["b: b, b"]]);
  });
  it("wants every word shared with a lesson to be classified", () => {
    expect(auditOverlap([card("run")], [{ headword: "Run" }], {})[0].items).toEqual(["run"]);
    expect(auditOverlap([card("run")], [{ headword: "Run" }], { run: "same" }).every((f) => f.level === "note")).toBe(true);
  });
});

describe("the word inside its example", () => {
  const text = (word: string, example: string, target?: string) => findTarget({ word, example, target })?.map((s) => example.slice(s.start, s.end));
  it.each([
    ["rely", "He relies on me.", ["relies"]],
    ["commit", "She committed a crime.", ["committed"]],
    ["rule out", "We ruled out a fracture.", ["ruled out"]],
    ["use", "Reuse is good, so use it.", ["use"]],
  ])("finds %s in “%s”", (word, example, found) => expect(text(word, example)).toEqual(found));
  it("uses the given form for irregular and split words", () => {
    expect(text("undergo", "She underwent surgery.")).toBeUndefined();
    expect(text("undergo", "She underwent surgery.", "underwent")).toEqual(["underwent"]);
    expect(text("pick up", "I'll pick you up at six.", "pick … up")).toEqual(["pick", "up"]);
  });
  it("cuts every real example without losing a character", () => {
    for (const c of vocabB2) expect(splitExample(c).map((p) => p.text).join("")).toBe(c.example);
  });
});

describe("confusable words", () => {
  const get = (id: string) => vocabB2.find((c) => c.id === id)!;
  it("ignores remarks in brackets", () => expect(senses({ meaning_vi: "loại trừ (khả năng); bỏ" })).toEqual(["loại trừ", "bỏ"]));
  it("sees shared meanings and compared words, in both directions", () => {
    expect(confusable(get("verbs:assess"), get("verbs:evaluate"))).toBe(true);
    expect(confusable(get("verbs:estimate"), get("verbs:assess"))).toBe(true);
    expect(confusable(get("verbs:assess"), get("verbs:absorb"))).toBe(false);
  });
});
