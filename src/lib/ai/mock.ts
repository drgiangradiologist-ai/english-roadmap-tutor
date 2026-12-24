import type { Correction, PronunciationFeedback, TutorTurn } from "./schemas";
import type { DiffOp } from "../curriculum/text-diff";

/**
 * Offline, rule-based stand-ins used when no AI key is configured (local dev, CI, the
 * static demo). They check only a few common error patterns, and they must never
 * claim more than that: no "your sentence is fine", no invented scores, no fake rewrites.
 */

export const DEMO_SCOPE_NOTE =
  "Bản demo chỉ kiểm tra được vài mẫu lỗi: chia động từ ngôi thứ ba, động từ to be, danh từ số nhiều sau số đếm, mạo từ trước nghề nghiệp, viết hoa “I”, vài collocation và lỗi chính tả quen thuộc.";

const AUXILIARIES = new Set([
  "can", "could", "will", "would", "shall", "should", "may", "might", "must",
  "do", "does", "did", "don't", "doesn't", "didn't", "can't", "cannot", "won't", "wouldn't",
  "couldn't", "shouldn't", "mustn't", "let", "make", "makes", "made", "help", "helps", "to",
]);
const THIRD_PERSON = new Set(["he", "she", "it"]);
/** Base form → 3rd person singular for frequent verbs. */
const VERBS_3RD: Record<string, string> = {
  go: "goes", work: "works", live: "lives", like: "likes", have: "has", want: "wants", need: "needs",
  play: "plays", watch: "watches", study: "studies", do: "does", read: "reads", write: "writes",
  speak: "speaks", teach: "teaches", eat: "eats", drink: "drinks", come: "comes", take: "takes",
  get: "gets", know: "knows", think: "thinks", see: "sees", love: "loves", say: "says", make: "makes",
};
const JOBS = new Set(["doctor", "teacher", "student", "nurse", "engineer", "radiologist", "lawyer", "driver", "farmer", "worker"]);
const NUMBERS = new Set(["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "many", "several", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
const IRREGULAR_PLURAL: Record<string, string> = { child: "children", man: "men", woman: "women", person: "people", foot: "feet", tooth: "teeth", mouse: "mice" };
const REGULAR_COUNT_NOUNS = new Set(["book", "friend", "brother", "sister", "patient", "doctor", "student", "year", "day", "hour", "room", "car", "cat", "dog", "image", "scan", "lesson", "word"]);
const COLLOCATIONS: [RegExp, string, string][] = [
  [/\bdo (a|the) decision\b/i, "make a decision", "Collocation đúng là “make a decision”, không dùng “do”."],
  [/\bdo (a|the) mistake\b/i, "make a mistake", "Collocation đúng là “make a mistake”."],
  [/\bmake (my|your|his|her|the) homework\b/i, "do my homework", "Collocation đúng là “do homework”."],
  [/\bsay (a|the) lie\b/i, "tell a lie", "Collocation đúng là “tell a lie”."],
];
const MISSPELLINGS: Record<string, string> = { recieve: "receive", beleive: "believe", teh: "the", becuase: "because", freind: "friend", wich: "which", untill: "until", tommorow: "tomorrow", accomodation: "accommodation" };

interface Token {
  word: string; // original spelling
  lower: string;
  start: number;
  end: number;
}

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const re = /[A-Za-z0-9']+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) out.push({ word: m[0], lower: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length });
  return out;
}

/** True when the token sits right after a sentence boundary (so it starts a new clause). */
function startsSentence(text: string, t: Token): boolean {
  const before = text.slice(0, t.start).trimEnd();
  return before === "" || /[.!?]$/.test(before);
}

function keepCase(original: string, replacement: string): string {
  return /^[A-Z]/.test(original) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
}

function grammar(original: string, correction: string, explanation: string, rule: string): Correction {
  return { error_type: "grammar", original, correction, explanation, rule };
}

export function mockCorrections(text: string): Correction[] {
  const tokens = tokenize(text);
  const out: Correction[] = [];
  const used = new Set<number>(); // token indexes already covered by a correction
  const push = (c: Correction, idx: number[]) => {
    if (out.length >= 3 || idx.some((i) => used.has(i))) return;
    idx.forEach((i) => used.add(i));
    out.push(c);
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const next = tokens[i + 1];
    const prev = tokens[i - 1];
    const afterAux = prev && AUXILIARIES.has(prev.lower) && !startsSentence(text, t);

    // he/she/it + is/are + job (missing article and/or wrong be): "he are doctor" → "he is a doctor"
    if (THIRD_PERSON.has(t.lower) && next && (next.lower === "are" || next.lower === "is") && tokens[i + 2] && JOBS.has(tokens[i + 2].lower)) {
      const job = tokens[i + 2];
      push(grammar(text.slice(t.start, job.end), `${t.word} is a ${job.word}`, "Ngôi thứ ba số ít dùng “is”, và cần mạo từ “a” trước nghề nghiệp.", "to be + a/an + job"), [i, i + 1, i + 2]);
      continue;
    }
    // Subject + job with no verb: "I doctor" → "I am a doctor"
    if (["i", "you", "we", "they", "he", "she"].includes(t.lower) && next && JOBS.has(next.lower) && !afterAux) {
      const be = t.lower === "i" ? "am" : THIRD_PERSON.has(t.lower) ? "is" : "are";
      const plural = t.lower === "we" || t.lower === "they";
      push(grammar(text.slice(t.start, next.end), plural ? `${t.word} ${be} ${next.word}s` : `${t.word} ${be} a ${next.word}`, "Cần động từ “to be” (và mạo từ “a” với số ít) trước nghề nghiệp.", "to be + a/an + job"), [i, i + 1]);
      continue;
    }
    // Subject–be agreement
    if (next && ((t.lower === "i" && (next.lower === "is" || next.lower === "are")) || (THIRD_PERSON.has(t.lower) && next.lower === "are") || (["you", "we", "they"].includes(t.lower) && next.lower === "is"))) {
      const be = t.lower === "i" ? "am" : THIRD_PERSON.has(t.lower) ? "is" : "are";
      push(grammar(text.slice(t.start, next.end), `${t.word} ${be}`, `Với “${t.word}” dùng “${be}”.`, "subject–verb agreement (to be)"), [i, i + 1]);
      continue;
    }
    // "I has" → "I have"
    if (next && ["i", "you", "we", "they"].includes(t.lower) && next.lower === "has") {
      push(grammar(text.slice(t.start, next.end), `${t.word} have`, `Với “${t.word}” dùng “have”; “has” chỉ dùng cho he/she/it.`, "have vs has"), [i, i + 1]);
      continue;
    }
    // 3rd person -s, only when the verb is not governed by an auxiliary/modal: "he go" but not "Can she work", "Does he go"
    if (THIRD_PERSON.has(t.lower) && next && VERBS_3RD[next.lower] && !afterAux) {
      push(grammar(text.slice(t.start, next.end), `${t.word} ${VERBS_3RD[next.lower]}`, "Ở hiện tại đơn, ngôi thứ ba số ít (he/she/it) cần thêm -s/-es.", "present simple 3rd person -s"), [i, i + 1]);
      continue;
    }
    // Plural after a number: "two child" → "two children", "three book" → "three books"
    if (NUMBERS.has(t.lower) && next && (IRREGULAR_PLURAL[next.lower] || REGULAR_COUNT_NOUNS.has(next.lower))) {
      const plural = IRREGULAR_PLURAL[next.lower] ?? `${next.lower}s`;
      push(grammar(text.slice(t.start, next.end), `${t.word} ${keepCase(next.word, plural)}`, "Sau số đếm lớn hơn 1, danh từ đếm được phải ở dạng số nhiều.", "plural nouns after numbers"), [i, i + 1]);
      continue;
    }
  }

  for (const [re, fix, explanation] of COLLOCATIONS) {
    const m = text.match(re);
    if (m && out.length < 3) out.push({ error_type: "collocation", original: m[0], correction: fix, explanation, rule: "collocation" });
  }

  for (const t of tokens) {
    if (out.length >= 3) break;
    if (t.word === "i") out.push({ error_type: "spelling", original: "i", correction: "I", explanation: "Đại từ “I” luôn viết hoa.", rule: "capital I" });
    else if (MISSPELLINGS[t.lower]) out.push({ error_type: "spelling", original: t.word, correction: MISSPELLINGS[t.lower], explanation: "Sai chính tả.", rule: "spelling" });
    if (t.word === "i") break; // report lowercase i once
  }
  return out.slice(0, 3);
}

export function mockTutorTurn(message: string, objective: string): TutorTurn {
  const corrections = mockCorrections(message);
  const attempted = message.trim().split(/\s+/).length >= 3;
  let reply: string;
  if (!attempted) reply = `Bạn thử trả lời bằng tiếng Anh nhé (ít nhất một câu đầy đủ). Mục tiêu bài: ${objective}`;
  else if (corrections.length) reply = `Mình thấy ${corrections.length} lỗi thuộc nhóm bản demo kiểm tra được, sửa bên dưới. Có thể còn lỗi khác mà bản demo chưa nhận ra. ${DEMO_SCOPE_NOTE}`;
  else reply = `Bản demo không thấy lỗi nào trong các mẫu nó kiểm tra được. Như vậy chưa có nghĩa là câu đã đúng hoàn toàn. ${DEMO_SCOPE_NOTE}`;
  return {
    reply,
    corrections,
    next_task: {
      type: "speak",
      instruction: attempted
        ? corrections.length
          ? "Viết lại câu đã sửa, rồi đặt thêm 1 câu mới với cùng cấu trúc."
          : "Đặt thêm 1 câu mới theo mục tiêu bài, dùng một từ vựng của bài."
        : "Viết 1–2 câu tiếng Anh theo mục tiêu bài học.",
    },
    learner_attempted: attempted,
    srs_suggestions: corrections.map((c) => ({ front: c.original, back: c.correction })),
    accent_note: null,
  };
}

// ---------------------------------------------------------------------------
// Writing: a rule-based checklist. No /5 scores and no rewrites — the demo cannot
// judge content or produce a genuine rewrite, so it does not pretend to.
// ---------------------------------------------------------------------------

export const LINKERS = [
  "and", "but", "because", "so", "then", "however", "while", "when", "suddenly", "eventually", "in the end", "finally",
  "unfortunately", "therefore", "although", "moreover", "first", "after that", "for example", "on the other hand", "as a result", "in addition",
];
const STOPWORDS = new Set(["the", "a", "an", "and", "to", "of", "in", "i", "is", "it", "my", "on", "at", "for", "was", "with"]);

export interface WritingCheckItem {
  id: "length" | "sentences" | "linkers" | "variety" | "punctuation";
  label: string;
  ok: boolean;
  detail: string;
}
export interface WritingCheck {
  kind: "checklist";
  checklist: WritingCheckItem[];
  corrections: Correction[];
  summary: string;
  next_task: { type: "write"; instruction: string };
  /** Share of checklist items passed, 0..1 (used for lesson progress). */
  score: number;
}

export function countSentences(text: string): number {
  return text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).filter(Boolean).length >= 2).length;
}

export function findLinkers(text: string): string[] {
  const lower = ` ${text.toLowerCase().replace(/[^a-z\s']/g, " ").replace(/\s+/g, " ")} `;
  return LINKERS.filter((l) => lower.includes(` ${l} `));
}

export function writingChecklist(text: string, minWords: number): WritingCheck {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const sentences = countSentences(text);
  const neededSentences = Math.max(2, Math.round(minWords / 12));
  const linkers = findLinkers(text);
  const neededLinkers = minWords >= 70 ? 2 : 1;
  const content = words.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")).filter((w) => w && !STOPWORDS.has(w));
  const counts = new Map<string, number>();
  for (const w of content) counts.set(w, (counts.get(w) ?? 0) + 1);
  const [topWord, topCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
  const uniqueRatio = content.length ? counts.size / content.length : 0;
  const repetitive = content.length >= 5 && (uniqueRatio < 0.4 || topCount / content.length > 0.25);
  const sentenceStarts = text.split(/[.!?]+\s*/).map((s) => s.trim()).filter(Boolean);
  const capitalised = sentenceStarts.length > 0 && sentenceStarts.every((s) => /^[A-Z0-9"“]/.test(s));
  const endsWithStop = /[.!?]["”]?$/.test(text.trim());

  const checklist: WritingCheckItem[] = [
    { id: "length", label: "Đủ số từ", ok: words.length >= minWords, detail: `${words.length}/${minWords} từ` },
    { id: "sentences", label: "Đủ số câu", ok: sentences >= neededSentences, detail: `${sentences}/${neededSentences} câu` },
    { id: "linkers", label: "Có từ nối", ok: linkers.length >= neededLinkers, detail: linkers.length ? `Đã dùng: ${linkers.join(", ")}` : `Cần ít nhất ${neededLinkers} từ nối (ví dụ: because, however, then)` },
    { id: "variety", label: "Từ ngữ đa dạng, không lặp", ok: !repetitive, detail: repetitive ? `Từ “${topWord}” lặp ${topCount} lần` : "Không thấy một từ bị lặp quá nhiều" },
    { id: "punctuation", label: "Viết hoa đầu câu, có dấu kết câu", ok: capitalised && endsWithStop, detail: capitalised && endsWithStop ? "Đạt" : "Kiểm tra chữ hoa đầu câu và dấu chấm cuối câu" },
  ];
  const passed = checklist.filter((c) => c.ok).length;
  // A text that is mostly one repeated word cannot pass, whatever else it satisfies.
  const score = repetitive ? Math.min(0.4, passed / checklist.length) : passed / checklist.length;
  const corrections = mockCorrections(text);
  const firstFail = checklist.find((c) => !c.ok);
  return {
    kind: "checklist",
    checklist,
    corrections,
    summary: `Đạt ${passed}/${checklist.length} tiêu chí hình thức. Bản demo không chấm được nội dung, độ mạch lạc hay mức độ phù hợp của từ vựng, và không viết lại bài cho bạn. ${DEMO_SCOPE_NOTE}`,
    next_task: {
      type: "write",
      instruction: firstFail ? `Sửa bài để đạt tiêu chí “${firstFail.label}” (${firstFail.detail}).` : "Tự viết lại câu dài nhất theo cách khác, có thêm một từ nối mới.",
    },
    score: Math.round(score * 100) / 100,
  };
}

export function mockPronunciation(diff: DiffOp[]): PronunciationFeedback {
  const issues = diff
    .filter((d): d is Extract<DiffOp, { op: "substitute" | "missing" }> => d.op === "substitute" || d.op === "missing")
    .slice(0, 3)
    .map((d) => ({
      word: d.target,
      heard_as: d.op === "substitute" ? d.actual : null,
      tip: d.op === "missing" ? "Hệ thống không nhận ra từ này. Có thể bạn nói nhỏ hoặc nuốt âm cuối, hãy nói rõ hơn." : "Hệ thống nghe thành từ khác. Hãy chú ý nguyên âm và âm cuối của từ này.",
    }));
  return {
    summary: issues.length
      ? `Có ${issues.length} từ hệ thống nhận diện chưa khớp. Đây là kết quả của bộ nhận diện giọng nói, không phải đánh giá phát âm của chuyên gia.`
      : "Bộ nhận diện giọng nói nhận ra đủ các từ. Như vậy chưa chắc phát âm đã chuẩn, chỉ là máy hiểu được bạn.",
    issues,
    next_task: { type: "speak", instruction: "Nghe mẫu ở tốc độ 0.75× rồi nói đuổi (shadowing) 2 lần." },
  };
}
