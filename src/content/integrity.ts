import { findTarget, senses } from "../lib/flashcards/cloze";
import type { VocabCard } from "../lib/flashcards/types";
import { grammarLessons, grammarTopics } from "./grammar";
import { validateGrammar } from "./grammar/validate";
import { B2_LESSON_OVERLAP, LESSON_LINKS, PRON_FOCUS, PURPOSES } from "./links";
import { pronCards, pronTopics } from "./pronunciation";
import { lessons, vocab } from "./seed-data";
import { validateSeed } from "./validate";
import { vocabB2 } from "./vocab-b2";

/** "error" breaks something and fails the check; "note" is a duplicate that is there on purpose. */
export interface Finding {
  level: "error" | "note";
  title: string;
  items: string[];
}

const norm = (s: string) => s.toLowerCase().normalize("NFC").replace(/[.,!?…"“”'’]/g, "").replace(/\s+/g, " ").trim();

/** Groups that hold more than one item under the same key. */
export function duplicates<T>(items: readonly T[], key: (x: T) => string, label: (x: T) => string): string[] {
  const seen = new Map<string, T[]>();
  for (const x of items) seen.set(key(x), [...(seen.get(key(x)) ?? []), x]);
  return [...seen].filter(([, xs]) => xs.length > 1).map(([k, xs]) => `${k}: ${xs.map(label).join(", ")}`);
}

const finding = (level: Finding["level"], title: string, items: string[]): Finding[] => (items.length ? [{ level, title, items }] : []);

/** Checks a set of vocabulary cards on its own, so it can also run on made-up data in the tests. */
export function auditCards(cards: readonly VocabCard[], grammarIds: ReadonlySet<string>): Finding[] {
  const meaning = (c: VocabCard) => senses(c).sort().join(", ");
  const twins = cards.filter((c) => !c.note && cards.some((x) => x.id !== c.id && x.word !== c.word && meaning(x) === meaning(c)));
  return [
    ...finding("error", "ID thẻ bị trùng (tiến độ của hai thẻ sẽ ghi đè nhau)", duplicates(cards, (c) => c.id, (c) => c.word)),
    ...finding("error", "Câu ví dụ dùng cho nhiều thẻ", duplicates(cards, (c) => norm(c.example), (c) => c.id)),
    ...finding("error", "Hai thẻ cùng nghĩa tiếng Việt mà không có ghi chú phân biệt", twins.map((c) => `${c.id} (${c.meaning_vi})`)),
    ...finding("error", "Không thấy từ trong câu ví dụ (cần thêm `target`)", cards.filter((c) => !findTarget(c)).map((c) => `${c.id}: ${c.example}`)),
    ...finding("error", "Chủ điểm ngữ pháp không tồn tại", cards.flatMap((c) => c.grammar.filter((g) => !grammarIds.has(g)).map((g) => `${c.id} → ${g}`))),
    ...finding("note", "Cùng một từ ở hai nhóm từ loại (giữ cả hai)", duplicates(cards, (c) => norm(c.word), (c) => c.group)),
    ...finding("note", "Nghĩa tiếng Việt giống hệt nhau (đã có ghi chú phân biệt)", duplicates(cards.filter((c) => c.note), meaning, (c) => c.word)),
  ];
}

/** Every id of `all` must be in exactly one group. */
export function auditGroups(name: string, groups: readonly { id: string; topics: readonly string[] }[], all: readonly string[]): Finding[] {
  const listed = groups.flatMap((g) => g.topics);
  return [
    ...finding("error", `${name}: bài chưa thuộc nhóm nào`, all.filter((id) => !listed.includes(id))),
    ...finding("error", `${name}: ID không tồn tại`, listed.filter((id) => !all.includes(id))),
    ...finding("error", `${name}: bài nằm ở nhiều nhóm`, duplicates(listed, (x) => x, (x) => x)),
  ];
}

/** Words taught both by a B2 card and by a roadmap lesson. */
export function auditOverlap(cards: readonly VocabCard[], lessonWords: readonly { headword: string }[], known: Record<string, "same" | "different">): Finding[] {
  const words = new Set(lessonWords.map((v) => norm(v.headword)));
  const both = [...new Set(cards.map((c) => norm(c.word)))].filter((w) => words.has(w));
  return [
    ...finding("error", "Từ có ở cả thẻ B2 và bài Lộ trình nhưng chưa khai báo trong B2_LESSON_OVERLAP", both.filter((w) => !known[w])),
    ...finding("error", "B2_LESSON_OVERLAP có từ không còn trùng", Object.keys(known).filter((w) => !both.includes(w))),
    ...finding("note", "Từ có ở cả thẻ B2 và bài Lộ trình (cùng nghĩa: chỉ ôn một thẻ)", both.filter((w) => known[w] === "same")),
    ...finding("note", "Từ có ở cả hai nơi nhưng khác nghĩa (giữ cả hai)", both.filter((w) => known[w] === "different")),
  ];
}

/** The whole content of the app. */
export function auditContent(): Finding[] {
  const grammarIds = grammarTopics.map((t) => t.id);
  const pronIds = pronTopics.map((t) => t.id);
  const lessonIds = new Set(lessons.map((l) => l.id));
  const sentences = grammarLessons.flatMap((l) => l.usages.flatMap((u) => u.examples.map((e) => ({ id: l.id, en: e.en }))));
  return [
    ...finding("error", "Dữ liệu Lộ trình", validateSeed()),
    ...finding("error", "Dữ liệu Ngữ pháp", validateGrammar()),
    ...auditCards(vocabB2, new Set(grammarIds)),
    ...auditOverlap(vocabB2, vocab, B2_LESSON_OVERLAP),
    ...finding("error", "Câu ví dụ ngữ pháp dùng ở nhiều bài", duplicates(sentences, (s) => norm(s.en), (s) => s.id)),
    ...finding("error", "Thẻ phát âm bị trùng", [...duplicates(pronCards, (c) => c.id, (c) => c.word_or_phrase), ...duplicates(pronCards, (c) => `${norm(c.word_or_phrase)} ${c.ipa_ga}`, (c) => c.id)]),
    ...auditGroups("Mục đích giao tiếp", PURPOSES, grammarIds),
    ...auditGroups("Nhóm phát âm", PRON_FOCUS, pronIds),
    ...finding("error", "Liên kết bài học trỏ sai", Object.entries(LESSON_LINKS).flatMap(([id, x]) => [...(lessonIds.has(id) ? [] : [id]), ...(x.grammar ?? []).filter((g) => !grammarIds.includes(g)), ...(x.pronunciation ?? []).filter((p) => !pronIds.includes(p))])),
  ];
}
