/**
 * How the modules point at each other. Ids only: the lessons themselves stay in their own files,
 * and `npm run data:audit` reports any id that no longer exists or any lesson left out.
 */

/** Grammar topics by what the learner wants to say. Every topic is in exactly one group. */
export const PURPOSES = [
  { id: "describe", title: "Giới thiệu, mô tả người và vật", icon: "🧍", topics: ["g-parts-of-speech", "g-simple-sentence", "g-there-is", "g-articles", "g-relative-clauses", "g-compound-adjectives"] },
  { id: "routine", title: "Nói về thói quen, sở thích, việc đang làm", icon: "🔁", topics: ["g-present-simple", "g-present-continuous", "g-gerund-infinitive", "g-subject-verb-agreement"] },
  { id: "past", title: "Kể chuyện đã qua và kinh nghiệm", icon: "📖", topics: ["g-past-simple", "g-present-perfect-basic", "g-twelve-tenses", "g-sequence-of-tenses"] },
  { id: "request", title: "Hỏi, nhờ, khuyên, hướng dẫn", icon: "🙋", topics: ["g-questions", "g-imperatives", "g-basic-modals"] },
  { id: "future", title: "Nói về dự định, điều kiện, giả định", icon: "🔮", topics: ["g-will", "g-going-to", "g-conditionals", "g-subjunctive"] },
  { id: "compare", title: "So sánh và nói số lượng", icon: "⚖️", topics: ["g-comparison", "g-quantifiers"] },
  { id: "report", title: "Thuật lại, nêu kết quả và quy trình", icon: "📋", topics: ["g-reported-speech", "g-passive", "g-nominalisation"] },
  { id: "argue", title: "Nối ý, nhấn mạnh, viết gọn", icon: "✒️", topics: ["g-linkers", "g-inversion", "g-cleft", "g-participle-clauses", "g-parallelism", "g-ellipsis-substitution"] },
] as const;

/** Pronunciation lessons by the skill they train. Every lesson is in exactly one group. */
export const PRON_FOCUS = [
  { id: "sounds", title: "IPA và từng âm", hint: "Khẩu hình của môi, lưỡi và luồng hơi", icon: "👄", bg: "bg-sky", topics: ["p-ipa-key", "p-marks", "p-i-vowels", "p-front-central", "p-schwa", "p-back-vowels", "p-r-vowels", "p-diphthongs", "p-stops-voicing", "p-th", "p-sibilants", "p-l-r-n"] },
  { id: "endings", title: "Âm cuối và cụm phụ âm", hint: "Chỗ người Việt hay nuốt mất", icon: "🔚", bg: "bg-rosy", topics: ["p-final-codas", "p-s-ed-endings", "p-clusters"] },
  { id: "word-stress", title: "Trọng âm từ", hint: "Đặt đúng âm tiết mạnh", icon: "🎯", bg: "bg-lemon", topics: ["p-word-stress", "p-suffix-stress", "p-compound-stress"] },
  { id: "sentence-stress", title: "Trọng âm câu và nhịp", hint: "Từ nào đọc rõ, từ nào đọc lướt", icon: "🥁", bg: "bg-peach", topics: ["p-rhythm", "p-weak-forms", "p-focus-stress"] },
  { id: "connected", title: "Nối âm, nuốt âm", hint: "Vì sao người bản xứ nghe nhanh", icon: "🔗", bg: "bg-mint", topics: ["p-linking", "p-elision-assimilation", "p-flap-t"] },
  { id: "intonation", title: "Ngữ điệu và cụm ý", hint: "Lên, xuống và ngắt câu đúng chỗ", icon: "🎵", bg: "bg-lilac", topics: ["p-intonation", "p-thought-groups"] },
  { id: "practice", title: "Luyện tổng hợp và Y khoa", hint: "Dùng lại mọi thứ trong câu dài", icon: "🎧", bg: "bg-white", topics: ["p-listen-drills", "p-med-imaging-terms", "p-med-conference"] },
] as const;

/** Where to go deeper after a roadmap lesson. */
export const LESSON_LINKS: Record<string, { grammar?: string[]; pronunciation?: string[] }> = {
  "a1-u0-l1-vowels": { pronunciation: ["p-ipa-key", "p-i-vowels", "p-front-central"] },
  "a1-u0-l2-diphthongs": { pronunciation: ["p-diphthongs"] },
  "a1-u0-l3-consonants": { pronunciation: ["p-stops-voicing", "p-th", "p-sibilants"] },
  "a1-u0-l4-word-stress": { pronunciation: ["p-word-stress", "p-suffix-stress"] },
  "a1-u0-l5-final-sounds-linking": { pronunciation: ["p-final-codas", "p-s-ed-endings", "p-linking"] },
  "a1-u0-l6-listening-reception": { grammar: ["g-questions"], pronunciation: ["p-linking"] },
  "a1-u1-l1-ship-sheep": { pronunciation: ["p-i-vowels"] },
  "a1-u1-l2-to-be": { grammar: ["g-simple-sentence", "g-questions", "g-articles"] },
  "a1-u1-l3-write-intro": { grammar: ["g-present-simple", "g-simple-sentence"] },
  "b1-u1-l1-past-story": { grammar: ["g-past-simple", "g-twelve-tenses"] },
  "b1-u1-l2-linking-phrasal": { grammar: ["g-relative-clauses"], pronunciation: ["p-linking"] },
  "b1-u1-l3-write-story": { grammar: ["g-past-simple", "g-sequence-of-tenses"] },
  "b2-u1-l1-implied-meaning": { grammar: ["g-cleft"] },
  "b2-u1-l2-paraphrase": { grammar: ["g-passive", "g-nominalisation"] },
  "b2-u1-l3-argument-paragraph": { grammar: ["g-linkers", "g-parallelism"] },
  "c1-u1-l1-hedging": { grammar: ["g-basic-modals", "g-reported-speech"] },
  "c1-u1-l2-register-shift": { grammar: ["g-nominalisation", "g-passive"] },
  "c1-u1-l3-precision-editing": { grammar: ["g-cleft"], pronunciation: ["p-focus-stress", "p-intonation"] },
  "b1-med-l1-modalities": { grammar: ["g-there-is"], pronunciation: ["p-med-imaging-terms"] },
  "b1-med-l2-anatomy": { pronunciation: ["p-med-imaging-terms", "p-suffix-stress"] },
  "b1-med-l3-describing-findings": { grammar: ["g-compound-adjectives", "g-comparison"] },
  "c1-med-l1-report-impression": { grammar: ["g-basic-modals", "g-subjunctive"] },
  "c1-med-l2-case-conference": { pronunciation: ["p-med-conference", "p-thought-groups"] },
  "c1-med-l3-paper-summary": { grammar: ["g-reported-speech", "g-passive"] },
};

/**
 * Words that are both a B2 card and a word of a roadmap lesson.
 * "same": one schedule is enough, so the review queue shows only one of the two cards.
 * "different": the two cards teach different meanings (measure as a verb and as a noun), so both stay.
 */
export const B2_LESSON_OVERLAP: Record<string, "same" | "different"> = {
  eventually: "same",
  "end up": "same",
  "give up": "same",
  significant: "same",
  flexible: "same",
  implication: "same",
  exclude: "same",
  limitation: "same",
  measure: "different",
  abstract: "different",
};
