"use client";
import { lessons as seedLessons, units as seedUnits, vocab as seedVocab } from "@/content/seed-data";
import type { Correction } from "@/lib/ai/schemas";
import type { LearnerProfileRow, LessonRow, ProgressRow, UnitRow, VocabRow } from "@/lib/curriculum/types";
import { NEW_CARD_STATE, type SrsState } from "@/lib/srs/sm2";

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
  profile: LearnerProfileRow | null;
  progress: ProgressRow[];
  cards: DemoCard[];
  errors: DemoError[];
}

const KEY = "ert-demo-v1";

export const units = seedUnits as unknown as UnitRow[];
export const lessons = seedLessons as unknown as LessonRow[];
export const vocab: VocabRow[] = seedVocab.map((v, i) => ({ ...v, id: `v${i}`, ipa_source: "seed" }));

export function load(): DemoState {
  if (typeof window === "undefined") return { profile: null, progress: [], cards: [], errors: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as DemoState;
  } catch {}
  return { profile: null, progress: [], cards: [], errors: [] };
}

export function save(state: DemoState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function reset() {
  localStorage.removeItem(KEY);
}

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
