import { beforeEach, describe, expect, it, vi } from "vitest";
import { demoFlashcardStore, demoPronunciationStore, exportState, load, loadBroken, parseImport, save } from "../demo/lib/store";
import { browserStore } from "@/lib/flashcards/storage";
import { readPronunciation } from "@/lib/pronunciation/storage";

const KEY = "ert-demo-v1";
/** Exactly what the version before the refactoring wrote. */
const oldCard = (id: string) => ({ id, stage: 2, last: "known", nextReviewDate: "2026-12-30", introducedOn: "2026-12-20", reviewedOn: "2026-12-27" });
const oldState = (flashcards: Record<string, unknown> = { "verbs:assess": oldCard("verbs:assess") }) => ({
  version: 2,
  profile: null,
  progress: [{ user_id: "demo", lesson_id: "a1-u1-l1-ship-sheep", status: "completed", score: 0.9, skill_scores: {}, attempts: 1, completed_at: "2026-12-01T00:00:00Z" }],
  cards: [{ id: "c1", card_type: "vocab", ref: "a1-ship", front: "ship", back: "tàu", due_at: "2026-12-30T00:00:00Z", ease_factor: 2.5, interval_days: 3, repetitions: 2, lapses: 0 }],
  errors: [],
  grammar: [],
  flashcards: { settings: { newPerDay: 12, accent: "BrE" }, progress: flashcards },
  pronunciation: { settings: { accent: "BrE", rate: 0.8, layers: { ipa: true, stress: true, linking: false, intonation: false } }, lessons: { "sound-1": { best_score: 0.8, checks: [], note: "ghi chú" } }, cards: {} },
});

let store: Map<string, string>;
beforeEach(() => {
  store = new Map();
  const localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
  vi.stubGlobal("localStorage", localStorage);
  vi.stubGlobal("window", { localStorage });
});

describe("saved progress from the version before the refactoring", () => {
  it("is read without losing anything", () => {
    store.set(KEY, JSON.stringify(oldState()));
    expect(load().progress).toHaveLength(1);
    expect(load().cards[0]).toMatchObject({ repetitions: 2, interval_days: 3 });
    expect(demoFlashcardStore.load()).toEqual({ settings: { newPerDay: 12, accent: "BrE" }, progress: { "verbs:assess": oldCard("verbs:assess") } });
    expect(demoPronunciationStore.load().lessons["sound-1"]).toEqual({ best_score: 0.8, checks: [], note: "ghi chú" });
    expect(loadBroken()).toBeNull();
  });
  it("survives export and import", () => {
    store.set(KEY, JSON.stringify(oldState()));
    expect(parseImport(exportState())).toEqual(load());
  });
  it("keeps every other part when one part is saved", () => {
    store.set(KEY, JSON.stringify(oldState()));
    demoFlashcardStore.save({ ...demoFlashcardStore.load(), settings: { newPerDay: 5, accent: "AmE" } });
    expect(load().cards).toHaveLength(1);
    expect(demoPronunciationStore.load().settings.rate).toBe(0.8);
  });
});

describe("damaged data", () => {
  it("sets unreadable JSON aside before the next save replaces it", () => {
    const raw = JSON.stringify(oldState()).slice(0, -5);
    store.set(KEY, raw);
    save({ ...load(), profile: null });
    expect(load().cards).toEqual([]);
    expect(loadBroken()).toBe(raw);
  });
  it("does not replace the copy with a smaller one", () => {
    const raw = JSON.stringify(oldState()).slice(0, -5);
    store.set(KEY, raw);
    load();
    store.set(KEY, "{");
    load();
    expect(loadBroken()).toBe(raw);
  });
  it.each(["null", "[]", "3", '"text"'])("treats %s as no saved state", (raw) => {
    store.set(KEY, raw);
    expect(load().cards).toEqual([]);
  });
  it("drops one damaged card and keeps the others", () => {
    store.set(KEY, JSON.stringify(oldState({ a: oldCard("a"), bad: { ...oldCard("bad"), nextReviewDate: "soon" }, b: oldCard("b") })));
    const s = demoFlashcardStore.load();
    expect(Object.keys(s.progress)).toEqual(["a", "b"]);
    demoFlashcardStore.save(s);
    expect(loadBroken()).toContain('"soon"');
  });
  it("keeps cards and lessons when only the settings are damaged", () => {
    const { state, dropped } = readPronunciation({ ...oldState().pronunciation, settings: { rate: "fast" } });
    expect(state.lessons["sound-1"].note).toBe("ghi chú");
    expect(state.settings.accent).toBe("AmE");
    expect(dropped).toBe(0);
  });
  it("protects the full app's own key the same way", () => {
    const raw = JSON.stringify({ settings: { newPerDay: 8, accent: "AmE" }, progress: { a: oldCard("a"), bad: 1 } });
    store.set("ert-flashcards-v1", raw);
    expect(Object.keys(browserStore.load().progress)).toEqual(["a"]);
    expect(store.get("ert-flashcards-v1-broken")).toBe(raw);
  });
});
