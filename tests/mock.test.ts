import { describe, expect, it } from "vitest";
import { mockCorrections, mockTutorTurn, writingChecklist } from "@/lib/ai/mock";
import { TutorTurnSchema } from "@/lib/ai/schemas";

const fixes = (text: string) => mockCorrections(text).map((c) => `${c.original} → ${c.correction}`);

describe("demo grader: no false positives after auxiliaries", () => {
  it.each([
    "Can she work today?",
    "Does he go to work by bus?",
    "Will it rain tomorrow?",
    "He doesn't like coffee.",
    "She can speak English.",
    "Did he have breakfast?",
    "I want him to go home.",
  ])("%s → no corrections", (sentence) => {
    expect(mockCorrections(sentence)).toEqual([]);
  });

  it("still flags a missing -s when there is no auxiliary", () => {
    expect(fixes("He go to work by bus.")).toEqual(["He go → He goes"]);
  });
});

describe("demo grader: multiple errors", () => {
  it("I has two child and he are doctor.", () => {
    expect(fixes("I has two child and he are doctor.")).toEqual([
      "I has → I have",
      "two child → two children",
      "he are doctor → he is a doctor",
    ]);
  });
  it("never returns more than 3 corrections", () => {
    expect(mockCorrections("i has two child and he are doctor and she go home and we is happy").length).toBeLessThanOrEqual(3);
  });
});

describe("demo tutor wording", () => {
  it("does not claim a sentence is fine when nothing was detected", () => {
    const t = mockTutorTurn("Can she work today?", "x");
    expect(t.corrections).toEqual([]);
    expect(t.reply).not.toMatch(/ổn rồi|câu ổn|correct|perfect/i);
    expect(t.reply).toMatch(/chỉ kiểm tra được/);
    expect(TutorTurnSchema.safeParse(t).success).toBe(true);
  });
});

describe("demo writing checklist", () => {
  it("has no /5 scores and no rewrites", () => {
    const c = writingChecklist("My name is Minh. I am a doctor. I live in Hanoi because I like the city.", 15);
    expect(c).not.toHaveProperty("scores");
    expect(c).not.toHaveProperty("rewrite_natural");
    expect(c).not.toHaveProperty("rewrite_formal");
    expect(c.checklist.map((x) => x.id)).toEqual(["length", "sentences", "linkers", "variety", "punctuation"]);
    expect(c.checklist.every((x) => x.ok)).toBe(true);
    expect(c.score).toBe(1);
  });
  it("a text repeating one word fails and scores below the 70% pass mark", () => {
    const c = writingChecklist(Array(30).fill("doctor").join(" "), 25);
    expect(c.checklist.find((x) => x.id === "variety")?.ok).toBe(false);
    expect(c.checklist.find((x) => x.id === "sentences")?.ok).toBe(false);
    expect(c.score).toBeLessThan(0.7);
  });
  it("counts linkers and sentences", () => {
    const c = writingChecklist("I woke up late. Suddenly it started to rain, so I took a taxi. However, I was late.", 80);
    expect(c.checklist.find((x) => x.id === "linkers")?.detail).toMatch(/suddenly/);
    expect(c.checklist.find((x) => x.id === "length")?.ok).toBe(false);
  });
});
