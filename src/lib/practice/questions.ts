import type { Correction } from "../ai/schemas";
import { normalizeWords } from "../curriculum/text-diff";
import { confusable, splitExample } from "../flashcards/cloze";
import { isDue, isHard, shuffle, type Day, type ProgressMap } from "../flashcards/srs";
import type { VocabCard } from "../flashcards/types";
import type { GrammarLesson, GrammarTopic } from "../grammar/types";
import type { PronLesson } from "../pronunciation/types";

/** Exercises that mix what the other pages teach. All are built from content that is already there. */
export const PRACTICE_KINDS = ["cloze", "correct", "structure", "listen"] as const;
export type PracticeKind = (typeof PRACTICE_KINDS)[number];

interface Choice {
  options: string[];
  answer: number;
  explain: string;
}
export type Question =
  /** Put the right word into a sentence. */
  | ({ kind: "cloze"; id: string; card: VocabCard; parts: { text: string; target: boolean }[] } & Choice)
  /** Rewrite a sentence with a typical mistake. */
  | { kind: "correct"; id: string; topic: GrammarTopic; index: number; wrong: string; correct: string; explain: string }
  /** Name the structure used in a flashcard sentence. */
  | ({ kind: "structure"; id: string; card: VocabCard; topic: GrammarTopic } & Choice)
  /** Hear a word or sentence, then choose. */
  | ({ kind: "listen"; id: string; lessonId: string; prompt: string; audio: string } & Choice);

export const ROUND = 8;

type Rng = () => number;

/** Shuffled options with the place of the right one. */
function choices(right: string, wrong: string[], rng: Rng): Pick<Choice, "options" | "answer"> {
  const options = shuffle([right, ...wrong], rng);
  return { options, answer: options.indexOf(right) };
}

/** Words worth practising first: due or often forgotten, then the other words met so far, then new ones. */
function byNeed(cards: VocabCard[], progress: ProgressMap, today: Day, rng: Rng): VocabCard[] {
  const rank = (c: VocabCard) => (isDue(progress[c.id], today) || isHard(progress[c.id]) ? 0 : progress[c.id] ? 1 : 2);
  return shuffle(cards, rng).sort((a, b) => rank(a) - rank(b));
}

export function clozeQuestions(cards: VocabCard[], progress: ProgressMap, today: Day, n: number, rng: Rng = Math.random): Question[] {
  const out: Question[] = [];
  for (const card of byNeed(cards, progress, today, rng)) {
    if (out.length === n) break;
    const parts = splitExample(card);
    // Same group, so the wrong options have the right word class; words that would also fit are left out.
    const others = shuffle(cards.filter((c) => c.group === card.group && !confusable(card, c)), rng);
    if (!parts.some((p) => p.target) || others.length < 3) continue;
    const picked = [...others.filter((c) => c.topic === card.topic), ...others.filter((c) => c.topic !== card.topic)].slice(0, 3);
    out.push({ kind: "cloze", id: `cloze-${card.id}`, card, parts, ...choices(card.word, picked.map((c) => c.word), rng), explain: `Nghĩa: ${card.meaning_vi}.${card.note ? ` Phân biệt: ${card.note}` : ""}` });
  }
  return out;
}

/** Remarks for the reader in brackets are not part of the sentence. */
const bare = (s: string) => s.replace(/\s*\([^)]*\)\s*$/, "").trim();

/** The mistake as an exercise, or null when it has several right answers. */
export function mistakeOf(lesson: GrammarLesson, index: number): { wrong: string; correct: string; why: string } | null {
  const m = lesson.vietlishWarnings[index];
  if (!m || m.correct.includes(" / ")) return null;
  return { wrong: bare(m.wrong), correct: bare(m.correct), why: m.why };
}

export const sameSentence = (a: string, b: string) => normalizeWords(a).join(" ") === normalizeWords(b).join(" ");

/** A practice mistake as an entry of the error list. Looked up by id, so the client cannot store its own text. */
export function mistakeCorrection(lesson: GrammarLesson, index: number): Correction | null {
  const m = mistakeOf(lesson, index);
  return m && { error_type: "grammar", original: m.wrong, correction: m.correct, explanation: m.why, rule: lesson.title };
}

/** `studied` topics come first: a mistake is worth correcting once its rule has been met. */
export function correctQuestions(lessons: GrammarLesson[], studied: ReadonlySet<string>, n: number, rng: Rng = Math.random): Question[] {
  const all = lessons.flatMap((l) =>
    l.vietlishWarnings.flatMap((_, index) => {
      const m = mistakeOf(l, index);
      // Some mistakes are only about spelling or commas, which the comparison ignores.
      return m && !sameSentence(m.wrong, m.correct) ? [{ kind: "correct" as const, id: `correct-${l.id}-${index}`, topic: l, index, wrong: m.wrong, correct: m.correct, explain: m.why }] : [];
    }),
  );
  return shuffle(all, rng).sort((a, b) => Number(studied.has(b.topic.id)) - Number(studied.has(a.topic.id))).slice(0, n);
}

/** Structures that can be recognised in one sentence. Others (articles, agreement, sequence of tenses) are in nearly every sentence. */
export const VISIBLE = ["g-questions", "g-imperatives", "g-there-is", "g-present-continuous", "g-will", "g-present-perfect-basic", "g-basic-modals", "g-comparison", "g-gerund-infinitive", "g-conditionals", "g-passive", "g-reported-speech", "g-quantifiers", "g-inversion", "g-linkers"];

export function structureQuestions(cards: VocabCard[], topics: GrammarTopic[], studied: ReadonlySet<string>, n: number, rng: Rng = Math.random): Question[] {
  const visible = topics.filter((t) => VISIBLE.includes(t.id));
  const pool = shuffle(cards.filter((c) => VISIBLE.includes(c.grammar[0])), rng).sort((a, b) => Number(studied.has(b.grammar[0])) - Number(studied.has(a.grammar[0])));
  const out: Question[] = [];
  const used: Record<string, number> = {};
  for (const card of pool) {
    if (out.length === n) break;
    const topic = visible.find((t) => t.id === card.grammar[0])!;
    // At most two of the same structure in a round.
    if ((used[topic.id] ?? 0) >= 2) continue;
    used[topic.id] = (used[topic.id] ?? 0) + 1;
    const wrong = shuffle(visible.filter((t) => !card.grammar.includes(t.id)), rng).slice(0, 3);
    out.push({ kind: "structure", id: `structure-${card.id}`, card, topic, ...choices(topic.title_vi, wrong.map((t) => t.title_vi), rng), explain: topic.summary });
  }
  return shuffle(out, rng);
}

export function listenQuestions(lessons: PronLesson[], studied: ReadonlySet<string>, n: number, rng: Rng = Math.random): Question[] {
  const all = lessons.flatMap((l) => l.drills.flatMap((d) => (d.kind === "listen" && d.audio_text ? [{ kind: "listen" as const, id: `listen-${d.id}`, lessonId: l.id, prompt: d.prompt_vi, audio: d.audio_text, options: d.options, answer: d.answer_index, explain: d.explain_vi }] : [])));
  return shuffle(all, rng).sort((a, b) => Number(studied.has(b.lessonId)) - Number(studied.has(a.lessonId))).slice(0, n);
}
