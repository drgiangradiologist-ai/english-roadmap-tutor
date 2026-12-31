import { describe, expect, it } from "vitest";
import { vocabB2, vocabB2Raw } from "@/content/vocab-b2";
import { applyGrade, addDays, dailyDeck, daysBetween, filterCards, isHard, newLeftToday, shuffle, stats, toDay, type CardProgress, type ProgressMap } from "@/lib/flashcards/srs";
import { gradeCurrent, isFinished, isLocked, move, shuffleRest, startSession } from "@/lib/flashcards/session";
import { pickVoice } from "@/lib/flashcards/speech";
import { emptyFlashcards, FlashcardStateSchema } from "@/lib/flashcards/storage";
import { GROUPS, VocabEntrySchema } from "@/lib/flashcards/types";
import type { ReviewGrade } from "@/lib/srs/sm2";
import { migrate, parseImport, type DemoState } from "../demo/lib/store";

const T = "2026-12-24";

describe("B2 word files", () => {
  it.each(GROUPS)("%s: every entry is valid", (g) => {
    expect(vocabB2Raw[g].length).toBeGreaterThanOrEqual(5);
    vocabB2Raw[g].forEach((e, i) => {
      const r = VocabEntrySchema.safeParse(e);
      expect(r.success, `${g}.json, mục ${i + 1} (${e.word}): ${r.error?.issues.map((x) => `${x.path.join(".")} ${x.message}`).join("; ")}`).toBe(true);
    });
  });
  it("has no duplicate word inside a group", () => {
    const ids = vocabB2.map((c) => c.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });
});

describe("review schedule", () => {
  const gaps = (...grades: ReviewGrade[]) => {
    let p: CardProgress | null = null;
    let day = T;
    return grades.map((g) => {
      p = applyGrade(p, "x", g, day);
      const gap = daysBetween(day, p.nextReviewDate);
      day = p.nextReviewDate;
      return gap;
    });
  };
  it("spaces a card further apart each time, faster for easy cards", () => {
    expect(gaps("good", "good", "good", "good")).toEqual([1, 3, 8, 20]);
    const [hard, good, easy] = (["hard", "good", "easy"] as const).map((g) => gaps(g, g, g, g));
    for (const i of [1, 2, 3]) {
      expect(hard[i], `lần ${i + 1}`).toBeLessThan(good[i]);
      expect(good[i], `lần ${i + 1}`).toBeLessThan(easy[i]);
    }
  });
  it("continues a card saved by the previous version from its old interval", () => {
    // Stage 3 of the old 1-3-7-14-30 schedule: last interval 7 days, no ease saved.
    const old: CardProgress = { id: "x", stage: 3, last: "known", nextReviewDate: T, introducedOn: "2026-11-01", reviewedOn: "2026-12-17" };
    expect(applyGrade(old, "x", "good", T)).toMatchObject({ stage: 4, last: "known", interval: 18, introducedOn: "2026-11-01", lapses: 0 });
    expect(applyGrade({ ...old, stage: 9 }, "x", "good", T).interval).toBe(75);
  });
  it("counts a lapse only when a known card is forgotten", () => {
    const again = applyGrade(null, "x", "again", T);
    expect(again).toMatchObject({ lapses: 0, ease: 2.5 });
    const forgotten = applyGrade(applyGrade(again, "x", "good", T), "x", "again", T);
    expect(forgotten.lapses).toBe(1);
    expect(applyGrade(forgotten, "x", "again", T).lapses).toBe(1);
    expect(isHard(again)).toBe(false);
    expect(isHard(forgotten)).toBe(true);
    expect(isHard({ ...forgotten, interval: 45 })).toBe(false);
  });
  it("goes back to the start and stays due today after 'again'", () => {
    const p = applyGrade({ id: "x", stage: 4, last: "known", nextReviewDate: T, introducedOn: "2026-11-01", reviewedOn: "2026-12-10" }, "x", "again", T);
    expect(p).toMatchObject({ stage: 0, nextReviewDate: T, introducedOn: "2026-11-01" });
    expect(applyGrade(p, "x", "good", T).nextReviewDate).toBe("2026-12-25");
  });
  it("does not advance a known card that is not due yet", () => {
    const p = applyGrade(null, "x", "good", T);
    expect(applyGrade(p, "x", "good", T)).toEqual(p);
  });
  it("uses local calendar days across month and year ends", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(toDay(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });
});

describe("decks", () => {
  const [a, b, c] = vocabB2;
  const progress: ProgressMap = {
    [a.id]: applyGrade(null, a.id, "good", "2026-12-20"),
    [b.id]: applyGrade(null, b.id, "again", T),
    [c.id]: applyGrade(null, c.id, "good", T),
  };
  it("filters and counts", () => {
    expect(filterCards(vocabB2, progress, "due", T).map((x) => x.id)).toEqual([b.id, a.id]);
    expect(stats(vocabB2, progress, T)).toEqual({ total: vocabB2.length, known: 2, due: 2, fresh: vocabB2.length - 3 });
  });
  it("puts due cards first and respects the daily limit of new words", () => {
    expect(newLeftToday(progress, 8, T)).toBe(6);
    const deck = dailyDeck(vocabB2, progress, 8, T);
    expect(deck.slice(0, 2).map((x) => x.id)).toEqual([b.id, a.id]);
    expect(deck).toHaveLength(8);
    expect(new Set(deck.slice(2).map((x) => x.group)).size).toBe(6);
  });
  it("shuffle keeps every card", () => {
    expect(shuffle([1, 2, 3, 4], () => 0).sort()).toEqual([1, 2, 3, 4]);
  });
});

describe("study session", () => {
  it("puts an 'again' card at the end of the queue", () => {
    const r = gradeCurrent(startSession(["a", "b"]), {}, "again", T);
    expect(r.session.entries.map((e) => e.id)).toEqual(["a", "b", "a"]);
    expect(r.session.index).toBe(1);
    expect(r.card).toMatchObject({ id: "a", last: "again" });
  });
  it("comes back to skipped cards before finishing", () => {
    let s = move(startSession(["a", "b"]), 1);
    s = gradeCurrent(s, {}, "good", T).session;
    expect(s.index).toBe(0);
    expect(isFinished(gradeCurrent(s, {}, "good", T).session)).toBe(true);
  });
  it("replaces a mistaken grade instead of adding to it", () => {
    const first = gradeCurrent(startSession(["a", "b"]), {}, "again", T);
    const fixed = gradeCurrent(move(first.session, -1), { a: first.card! }, "good", T);
    expect(fixed.session.entries.map((e) => e.id)).toEqual(["a", "b"]);
    expect(fixed.card).toEqual(applyGrade(null, "a", "good", T));
  });
  it("locks an entry whose card was graded again later", () => {
    let s = gradeCurrent(startSession(["a"]), {}, "again", T).session;
    s = { ...gradeCurrent(s, {}, "good", T).session, index: 0 };
    expect(isLocked(s)).toBe(true);
    expect(gradeCurrent(s, {}, "good", T).card).toBeNull();
  });
  it("shuffles only what is left", () => {
    const s = gradeCurrent(startSession(["a", "b", "c", "d"]), {}, "good", T).session;
    const m = shuffleRest(s, () => 0);
    expect(m.entries.slice(0, 2)).toEqual(s.entries.slice(0, 2));
    expect(m.entries.map((e) => e.id)).toEqual(["a", "b", "d", "c"]);
  });
});

describe("voices", () => {
  const v = (lang: string, name: string) => ({ lang, name });
  it("picks the chosen accent, also with Android's underscore", () => {
    const list = [v("en-AU", "Karen"), v("en_US", "Basic"), v("en-US", "Google US English"), v("en-GB", "Daniel")];
    expect(pickVoice(list, "AmE")?.name).toBe("Google US English");
    expect(pickVoice(list, "BrE")?.name).toBe("Daniel");
    expect(pickVoice([v("vi-VN", "An")], "BrE")).toBeNull();
  });
});

describe("demo storage", () => {
  const old = { version: 2, profile: null, progress: [], cards: [], errors: [], grammar: [] } as DemoState;
  const file = (state: unknown) => JSON.stringify({ app: "english-roadmap-tutor-demo", state });
  it("keeps data saved before flashcards existed and keeps flashcards through backup", () => {
    expect(migrate(old).flashcards).toBeUndefined();
    const flashcards = { ...emptyFlashcards(), progress: { x: applyGrade(null, "x", "good", T) } };
    expect(FlashcardStateSchema.safeParse(flashcards).success).toBe(true);
    expect(parseImport(file({ ...old, flashcards })).flashcards).toEqual(flashcards);
  });
  it("rejects a damaged flashcard section", () => {
    expect(() => parseImport(file({ ...old, flashcards: { progress: 1 } }))).toThrow(/flashcard/);
  });
});
