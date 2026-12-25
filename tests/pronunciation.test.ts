import { describe, expect, it } from "vitest";
import { getPronTopic, pronCards, pronLessons, pronPacks, pronTopics, sounds } from "@/content/pronunciation";
import { ANNOTATED, chunksOf, CLEAN, segments, stripMarks } from "@/lib/pronunciation/marks";
import { emptyPronunciation, PronunciationStateSchema, statusOf } from "@/lib/pronunciation/storage";
import { PRON_LEVELS, PRON_TIERS, PronLessonSchema, PronPackSchema, PronSoundSchema, PronTopicSchema } from "@/lib/pronunciation/types";
import { migrate, parseImport, type DemoState } from "../demo/lib/store";

const allExamples = [...sounds.map((s) => s.example), ...pronLessons.flatMap((l) => [...l.examples, ...l.minimal_pairs.flatMap((p) => [p.a, p.b])])];

describe("pronunciation content", () => {
  it.each(pronLessons.map((l) => [l.id, l] as const))("%s matches the schema", (_, lesson) => {
    const r = PronLessonSchema.safeParse(lesson);
    expect(r.success, r.error?.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")).toBe(true);
    expect(getPronTopic(lesson.id), "lesson without a topic").toBeDefined();
    for (const id of lesson.shadowing) expect(lesson.examples.map((e) => e.id)).toContain(id);
    if (lesson.sounds !== "all") for (const s of lesson.sounds) expect(sounds.map((x) => x.symbol)).toContain(s);
  });
  it("has valid sounds, topics and packs with unique ids", () => {
    for (const s of sounds) expect(PronSoundSchema.safeParse(s).error?.issues ?? []).toEqual([]);
    for (const t of pronTopics) expect(PronTopicSchema.safeParse(t).error?.issues ?? []).toEqual([]);
    for (const p of pronPacks) expect(PronPackSchema.safeParse(p).error?.issues ?? []).toEqual([]);
    for (const list of [allExamples.map((e) => e.id), pronTopics.map((t) => t.id), pronTopics.map((t) => t.slug), pronLessons.map((l) => l.id), pronLessons.flatMap((l) => l.drills.map((d) => d.id))]) {
      expect(list.filter((x, i) => list.indexOf(x) !== i)).toEqual([]);
    }
  });
  it("covers every tier with a lesson and every level with a topic", () => {
    for (const t of PRON_TIERS) expect(pronLessons.some((l) => getPronTopic(l.id)?.tier === t), t).toBe(true);
    for (const l of PRON_LEVELS) expect(pronTopics.some((t) => t.level === l), l).toBe(true);
  });
  it("does not always put the right answer in the same place", () => {
    for (const l of pronLessons) expect(new Set(l.drills.map((d) => d.answer_index)).size, l.id).toBeGreaterThan(1);
  });
  it("never respells English with Vietnamese sounds", () => {
    const text = JSON.stringify([sounds, pronLessons]);
    expect(text.match(/(đọc|nghe|nói) (như|na ná|gần như) (là )?['“‘][^'”’]+/gi) ?? []).toEqual([]);
  });
});

describe("marked spelling", () => {
  it("splits into chunks and gives back the plain text", () => {
    const mark = "If °you're ↘↗ˈrea·dy, | we °can go‿ʷ↘ˈou(t).";
    expect(stripMarks(mark)).toBe("If you're ready, we can go out.");
    expect(chunksOf(mark).map(stripMarks)).toEqual(["If you're ready,", "we can go out."]);
  });
  it("shows exactly the plain text when every layer is off", () => {
    for (const e of allExamples) expect(segments(e.stress_or_linking_mark, CLEAN).map((s) => s.text).join("")).toBe(e.word_or_phrase);
  });
  it("styles only the layers that are on", () => {
    const kinds = (on: Partial<typeof ANNOTATED>) => new Set(segments("°Do ↗ˈnex(t)‿day | ok", { ...CLEAN, ...on }).map((s) => s.kind));
    expect(kinds({ stress: true })).toEqual(new Set(["text", "sign", "stressed"]));
    expect(kinds({ intonation: true })).toEqual(new Set(["text", "tone", "pause"]));
    expect(kinds({ linking: true })).toEqual(new Set(["text", "weak", "sign", "elided"]));
  });
});

describe("pronunciation progress", () => {
  const old = { version: 2, profile: null, progress: [], cards: [], errors: [], grammar: [] } as DemoState;
  const file = (state: unknown) => JSON.stringify({ app: "english-roadmap-tutor-demo", state });
  it("needs 70% to count as mastered", () => {
    expect(statusOf(undefined)).toBe("new");
    expect(statusOf({ best_score: 0.6, checks: [], note: "" })).toBe("learning");
    expect(statusOf({ best_score: 0.75, checks: [], note: "" })).toBe("mastered");
  });
  it("survives backup and keeps older saves working", () => {
    expect(migrate(old).pronunciation).toBeUndefined();
    const pronunciation = { ...emptyPronunciation(), lessons: { "p-th": { best_score: 1, checks: [0], note: "x" } } };
    expect(PronunciationStateSchema.safeParse(pronunciation).success).toBe(true);
    expect(parseImport(file({ ...old, pronunciation })).pronunciation).toEqual(pronunciation);
    expect(() => parseImport(file({ ...old, pronunciation: { lessons: 1 } }))).toThrow(/phát âm/);
  });
  it("offers every lesson example as a flip card", () => {
    expect(pronCards.length).toBe(pronLessons.reduce((n, l) => n + l.examples.length, 0));
  });
});
