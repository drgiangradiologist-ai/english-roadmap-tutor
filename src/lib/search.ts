import { isDue, type Day, type ProgressMap } from "./flashcards/srs";
import type { VocabCard } from "./flashcards/types";
import { fold } from "./grammar/search";
import type { GrammarLesson, GrammarStatus, GrammarTopic } from "./grammar/types";
import type { PronStatus } from "./pronunciation/storage";
import type { PronLesson, PronTopic } from "./pronunciation/types";

export const KINDS = ["vocab", "grammar", "pron"] as const;
export type Kind = (typeof KINDS)[number];
export const STATUSES = ["new", "due", "known"] as const;
/** One scale for the whole app: not studied, to review now, known. */
export type Status = (typeof STATUSES)[number];

export type SearchItem = { id: string; level: string; status: Status; /** Folded words, best match first. */ words: string[]; ipa: string[] } & (
  | { kind: "vocab"; card: VocabCard }
  | { kind: "grammar"; topic: GrammarTopic }
  | { kind: "pron"; topic: PronTopic }
);

/** Characters that only occur in transcriptions. */
const IPA = /[ɑæɐəɚɜɝɛɪɔʊʌθðʃʒŋɹɾʔˈˌː]/;
/** Transcription without slashes, stress, length and syllable signs, and with the spellings of one sound unified. */
const plainIpa = (s: string) => s.toLowerCase().replace(/[/[\]\s.ˈˌː()‿]/g, "").replace(/ɡ/g, "g").replace(/ɹ/g, "r").replace(/ɝ/g, "ɜr").replace(/ɚ/g, "ər");

const words = (...texts: (string | undefined)[]) => fold(texts.filter(Boolean).join(" ")).split(/[^a-z0-9']+/).filter(Boolean);

export interface SearchSources {
  cards: VocabCard[];
  progress: ProgressMap;
  topics: GrammarTopic[];
  lessonOf: (id: string) => GrammarLesson | undefined;
  grammarStatus: (id: string) => GrammarStatus;
  pronTopics: PronTopic[];
  pronLessonOf: (id: string) => PronLesson | undefined;
  pronStatus: (id: string) => PronStatus;
  today: Day;
}

export function buildIndex(s: SearchSources): SearchItem[] {
  return [
    ...s.cards.map((c): SearchItem => ({
      kind: "vocab", id: c.id, card: c, level: "B2",
      status: isDue(s.progress[c.id], s.today) ? "due" : s.progress[c.id] ? "known" : "new",
      words: words(c.word, c.meaning_vi, c.pattern, ...(c.collocations ?? []), ...(c.family ?? []), c.note),
      ipa: [c.ipa_us, c.ipa_uk].filter((x) => x !== undefined).map(plainIpa),
    })),
    ...s.topics.map((t): SearchItem => {
      const l = s.lessonOf(t.id);
      const status = s.grammarStatus(t.id);
      return { kind: "grammar", id: t.id, topic: t, level: t.level, status: status === "mastered" ? "known" : status === "reviewing" ? "due" : "new", words: words(t.title_vi, t.title, ...t.keywords, t.summary, ...(l?.forms.flatMap((f) => [f.title, ...f.rows.map((r) => r.pattern)]) ?? [])), ipa: [] };
    }),
    ...s.pronTopics.map((t): SearchItem => {
      const l = s.pronLessonOf(t.id);
      const status = s.pronStatus(t.id);
      return { kind: "pron", id: t.id, topic: t, level: t.level, status: status === "mastered" ? "known" : status === "learning" ? "due" : "new", words: words(t.title_vi, t.title, t.outcome, t.priority_error, ...(l?.examples.map((e) => e.word_or_phrase) ?? [])), ipa: l ? [...(l.sounds === "all" ? [] : l.sounds), ...l.examples.map((e) => e.ipa_ga)].map(plainIpa) : [] };
    }),
  ];
}

export interface SearchFilter {
  query: string;
  kind: Kind | null;
  level: string | null;
  status: Status | null;
  /** Word group of the flashcards. */
  group: string | null;
}

/** Text: every word typed must begin a word of the item. A transcription (or /…/) is looked up in the transcriptions instead. */
export function search(index: SearchItem[], { query, kind, level, status, group }: SearchFilter): SearchItem[] {
  // A lone "/" is the start of a transcription.
  const raw = query.trim().replace(/^\/$/, "");
  const sounds = IPA.test(raw) || raw.startsWith("/") ? plainIpa(raw) : null;
  const typed = sounds ? [] : words(raw);
  const rank = (x: SearchItem): number | null => {
    if (sounds) return x.ipa.includes(sounds) ? 0 : x.ipa.some((i) => i.includes(sounds)) ? 1 : null;
    if (!typed.length) return raw ? null : 0;
    let worst = 0;
    for (const w of typed) {
      const at = x.words.findIndex((y) => y.startsWith(w));
      if (at < 0) return null;
      // The start of the item (its name) counts more than a word deep in its description.
      worst = Math.max(worst, at + (x.words[at] === w ? 0 : 0.5));
    }
    return worst;
  };
  return index
    .filter((x) => (!kind || x.kind === kind) && (!level || x.level === level) && (!status || x.status === status) && (!group || (x.kind === "vocab" && x.card.group === group)))
    .flatMap((x) => {
      const r = rank(x);
      return r === null ? [] : [{ x, r }];
    })
    .sort((a, b) => a.r - b.r)
    .map((y) => y.x);
}
