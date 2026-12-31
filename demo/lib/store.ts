"use client";
import { lessons as seedLessons, units as seedUnits, vocab as seedVocab } from "@/content/seed-data";
import { vocabKey } from "@/content/vocab-key";
import type { Correction } from "@/lib/ai/schemas";
import type { LearnerProfileRow, LessonRow, ProgressRow, UnitRow, VocabRow } from "@/lib/curriculum/types";
import { GRAMMAR_STATUSES, type GrammarProgressRow } from "@/lib/grammar/types";
import { FlashcardStateSchema, readFlashcards, type FlashcardState, type FlashcardStore } from "@/lib/flashcards/storage";
import { PronunciationStateSchema, readPronunciation, type PronunciationState, type PronunciationStore } from "@/lib/pronunciation/storage";
import { NEW_CARD_STATE, type SrsState } from "@/lib/srs/sm2";
import { brokenCopy, keepBroken, type Read } from "@/lib/storage";
import { LEGACY_VOCAB_KEYS } from "./legacy-vocab";

/** Browser-only persistence for the static demo (localStorage). Mirrors the DB tables. */
export interface DemoCard extends SrsState {
  id: string;
  card_type: "vocab" | "error";
  ref: string;
  front: string;
  back: string;
  due_at: string;
}
export interface DemoError {
  id: string;
  error_type: Correction["error_type"];
  original: string;
  correction: string;
  explanation: string;
  rule: string | null;
  source: string;
  occurrences: number;
  last_seen_at: string;
  resolved: boolean;
}
export interface DemoState {
  /** Missing on data saved before 2026-12-24 (version 1). */
  version?: number;
  profile: LearnerProfileRow | null;
  progress: ProgressRow[];
  cards: DemoCard[];
  errors: DemoError[];
  /** Grammar module progress. Missing on data saved before the module existed. */
  grammar?: GrammarProgressRow[];
  /** B2 flashcard progress. Missing until the learner first uses that page. */
  flashcards?: FlashcardState;
  /** Pronunciation module progress. Missing until the learner first uses that page. */
  pronunciation?: PronunciationState;
}

/** Storage key stays the same forever so saved progress is never lost; the shape is versioned instead. */
const KEY = "ert-demo-v1";
export const STATE_VERSION = 2;

export const units = seedUnits as unknown as UnitRow[];
export const lessons = seedLessons as unknown as LessonRow[];
export const vocab: VocabRow[] = seedVocab.map((v) => ({ ...v, ipa_source: v.ipa_source ?? "unverified", id: vocabKey(v) }));

const empty = (): DemoState => ({ version: STATE_VERSION, profile: null, progress: [], cards: [], errors: [], grammar: [] });

/** Upgrades saved data in place. Version 1 cards pointed at vocab by array index ("v12"). */
export function migrate(raw: DemoState): DemoState {
  const list = <T>(x: T[] | undefined): T[] => (Array.isArray(x) ? x : []);
  const state: DemoState = { ...empty(), ...raw, cards: list(raw.cards), progress: list(raw.progress), errors: list(raw.errors), grammar: list(raw.grammar) };
  if ((raw.version ?? 1) < 2) {
    state.cards = state.cards.map((c) => {
      const m = c.card_type === "vocab" ? /^v(\d+)$/.exec(c.ref) : null;
      const key = m ? LEGACY_VOCAB_KEYS[Number(m[1])] : undefined;
      return key ? { ...c, ref: key } : c;
    });
  }
  state.version = STATE_VERSION;
  return state;
}

export function load(): DemoState {
  if (typeof window === "undefined") return empty();
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
    if (raw === null) return empty();
    const parsed = JSON.parse(raw) as DemoState | null;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not a saved state");
    const state = migrate(parsed);
    if (parsed.version !== state.version) save(state);
    return state;
  } catch {
    // Unreadable data is set aside: the next save would otherwise erase it for good.
    if (raw) keepBroken(KEY, raw);
    return empty();
  }
}

/** Saved data that could not be read, for the learner to download. */
export const loadBroken = () => brokenCopy(KEY);

/** The saved text as it is, whether or not it can be read. */
export function rawState(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function save(state: DemoState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function reset() {
  localStorage.removeItem(KEY);
}

/** Progress file for backup / moving to another browser. */
export function exportState(): string {
  return JSON.stringify({ app: "english-roadmap-tutor-demo", exported_at: new Date().toISOString(), state: load() }, null, 2);
}

/** Parses and validates a progress file. Throws a Vietnamese message when the file is not usable. */
export function parseImport(text: string): DemoState {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Tệp không phải JSON hợp lệ.");
  }
  const d = data as { app?: unknown; state?: Partial<DemoState> };
  const s = d?.state;
  if (d?.app !== "english-roadmap-tutor-demo" || !s || typeof s !== "object") throw new Error("Đây không phải tệp tiến độ của English Roadmap Tutor.");
  if (!Array.isArray(s.progress) || !Array.isArray(s.cards) || !Array.isArray(s.errors)) throw new Error("Tệp thiếu dữ liệu tiến độ, thẻ ôn hoặc sổ lỗi.");
  if (s.profile !== null && (typeof s.profile !== "object" || !s.profile || typeof (s.profile as { stage?: unknown }).stage !== "string")) throw new Error("Hồ sơ người học trong tệp không hợp lệ.");
  if (!s.progress.every((p) => p && typeof p.lesson_id === "string" && typeof p.status === "string")) throw new Error("Dữ liệu tiến độ bài học không hợp lệ.");
  if (!s.cards.every((c) => c && typeof c.ref === "string" && typeof c.due_at === "string")) throw new Error("Dữ liệu thẻ ôn không hợp lệ.");
  if (s.grammar !== undefined && !(Array.isArray(s.grammar) && s.grammar.every((g) => g && typeof g.topic_id === "string" && (GRAMMAR_STATUSES as readonly string[]).includes(g.status)))) throw new Error("Dữ liệu tiến độ ngữ pháp không hợp lệ.");
  if (s.flashcards !== undefined && !FlashcardStateSchema.safeParse(s.flashcards).success) throw new Error("Dữ liệu flashcard từ vựng không hợp lệ.");
  if (s.pronunciation !== undefined && !PronunciationStateSchema.safeParse(s.pronunciation).success) throw new Error("Dữ liệu tiến độ phát âm không hợp lệ.");
  return migrate(s as DemoState);
}

export function importState(state: DemoState) {
  save(migrate(state));
}

/** One part of the demo state as a store of its own, so backup, restore and delete include it. */
function part<K extends "flashcards" | "pronunciation", T extends DemoState[K] & object>(key: K, read: (raw: unknown, state: DemoState) => Read<T>) {
  return {
    load(): T {
      const all = load();
      const { state, dropped } = read(all[key], all);
      if (dropped) keepBroken(KEY, JSON.stringify(all));
      return state;
    },
    save(value: T) {
      save({ ...load(), [key]: value });
    },
  };
}
export const demoFlashcardStore: FlashcardStore = part("flashcards", (raw, s) => readFlashcards(raw, s.profile?.accent));
export const demoPronunciationStore: PronunciationStore = part("pronunciation", (raw) => readPronunciation(raw));

let counter = 0;
export function uid(prefix: string) {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

export function addCard(state: DemoState, card: Omit<DemoCard, keyof SrsState | "id" | "due_at">) {
  if (state.cards.some((c) => c.ref === card.ref)) return;
  state.cards.push({ ...card, ...NEW_CARD_STATE, id: uid("c"), due_at: new Date().toISOString() });
}

export function recordErrors(state: DemoState, corrections: Correction[], source: string) {
  for (const c of corrections) {
    const fp = `${c.error_type}|${c.original.trim().toLowerCase()}|${c.correction.trim().toLowerCase()}`;
    let e = state.errors.find((x) => `${x.error_type}|${x.original.trim().toLowerCase()}|${x.correction.trim().toLowerCase()}` === fp);
    if (e) {
      e.occurrences += 1;
      e.last_seen_at = new Date().toISOString();
      e.resolved = false;
    } else {
      e = { id: uid("e"), error_type: c.error_type, original: c.original.trim(), correction: c.correction.trim(), explanation: c.explanation, rule: c.rule, source, occurrences: 1, last_seen_at: new Date().toISOString(), resolved: false };
      state.errors.push(e);
    }
    addCard(state, { card_type: "error", ref: e.id, front: `Sửa lỗi (${c.error_type}): "${c.original}"`, back: `${c.correction}\n— ${c.explanation}` });
  }
}
