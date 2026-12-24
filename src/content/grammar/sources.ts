/**
 * Which reference pages each lesson was compared with (25/12/2026), and what those pages did not cover.
 *   "checked"  the lesson's main structures were found in the sources
 *   "partial"  at least one main structure was not found, so it is still unconfirmed
 * `unconfirmed` lists points the sources did not mention. That does not mean they are wrong.
 */
export interface GrammarReview {
  status: "checked" | "partial";
  sources: { title: string; url: string }[];
  unconfirmed: string[];
}

const BC = "https://learnenglish.britishcouncil.org/free-resources/grammar";
const OWL = "https://owl.purdue.edu/owl";
const bc = (title: string, path: string) => ({ title: `British Council: ${title}`, url: `${BC}/${path}` });
const ref = (title: string, page: string) => bc(title, `english-grammar-reference/${page}`);
const owl = (title: string, path: string) => ({ title: `Purdue OWL: ${title}`, url: `${OWL}/${path}` });
const unc = (title: string, page: string) => ({ title: `UNC Writing Center: ${title}`, url: `https://writingcenter.unc.edu/tips-and-tools/${page}/` });
const mw = (title: string, path: string) => ({ title: `Merriam-Webster: ${title}`, url: `https://www.merriam-webster.com/grammar/${path}` });

const PARTICIPLES = bc("Participle clauses", "c1/participle-clauses");
const TIME_CLAUSES = ref("Verbs in time clauses and if clauses", "verbs-time-clauses-if-clauses");
const FUTURE = ref("Talking about the future", "talking-about-future");
const FUTURE_FORMS = bc("Future forms", "b1-b2/future-forms-will-be-going-present-continuous");
const FUTURE_PERFECT = bc("Future continuous and future perfect", "b1-b2/future-continuous-future-perfect");
const PAST = ref("Talking about the past", "talking-about-past");
const PAST_PERFECT = bc("Past perfect", "b1-b2/past-perfect");
const PAST_CONTINUOUS = bc("Past continuous and past simple", "a1-a2/past-continuous-past-simple");
const PERFECT_FORMS = bc("Present perfect simple and continuous", "b1-b2/present-perfect-simple-continuous");
const QUANTIFIERS = ref("Quantifiers", "quantifiers");
const NEGATIVE_INVERSION = bc("Inversion after negative adverbials", "c1/inversion-after-negative-adverbials");
const EMPHASIS = bc("Cleft sentences, inversion and auxiliaries", "c1/emphasis-cleft-sentences-inversion-auxiliaries");
const UNREAL = bc("Unreal time", "c1/unreal-time");
const REPETITION = bc("Avoiding repetition in a text", "c1/avoiding-repetition-text");
const REPORT_PATTERNS = bc("Patterns with reporting verbs", "c1/patterns-reporting-verbs");
const PRESENTS = bc("Advanced present simple and continuous", "c1/advanced-present-simple-continuous");
const CLAUSES = ref("Clause structure and verb patterns", "clause-structure-verb-patterns");
const AGREEMENT = owl("Subject/verb agreement", "general_writing/grammar/subject_verb_agreement.html");
const PARALLEL = owl("Parallel structure", "general_writing/mechanics/parallel_structure.html");
const FLOW = unc("Flow", "flow");

export const grammarReviews: Record<string, GrammarReview> = {
  "g-parts-of-speech": {
    status: "checked",
    sources: [ref("Adverbials of manner", "adverbials-manner"), ref("Where adverbials go in a sentence", "where-adverbials-go-sentence")],
    unconfirmed: ["hard và hardly khác nghĩa", "bored và boring", "very/really đứng trước tính từ, trạng từ"],
  },
  "g-simple-sentence": {
    status: "checked",
    sources: [CLAUSES, ref("Double object verbs", "double-object-verbs"), ref("Where adverbials go in a sentence", "where-adverbials-go-sentence")],
    unconfirmed: ["Nơi chốn đứng trước thời gian", "Không dùng although… but, because… so"],
  },
  "g-questions": {
    status: "checked",
    sources: [bc("Question forms", "a1-a2/question-forms"), bc("Reported speech: questions", "b1-b2/reported-speech-questions")],
    unconfirmed: ["Giới từ đứng cuối câu hỏi"],
  },
  "g-imperatives": {
    status: "partial",
    sources: [CLAUSES],
    unconfirmed: ["Phủ định với Don't", "Let's và Let's not", "Vị trí của please"],
  },
  "g-there-is": {
    status: "checked",
    sources: [bc("Using there is and there are", "a1-a2/using-there-there-are"), AGREEMENT],
    unconfirmed: ["There was/were và There will be"],
  },
  "g-present-simple": {
    status: "checked",
    sources: [bc("Present simple", "a1-a2/present-simple"), ref("Present simple", "present-simple"), ref("Where adverbials go in a sentence", "where-adverbials-go-sentence")],
    unconfirmed: ["Danh sách đầy đủ các đuôi thêm -es", "Trạng từ tần suất đứng sau to be"],
  },
  "g-present-continuous": { status: "checked", sources: [PRESENTS, FUTURE_FORMS], unconfirmed: ["Chính tả khi thêm -ing"] },
  "g-past-simple": {
    status: "checked",
    sources: [ref("Past simple", "past-simple"), PAST_CONTINUOUS, bc("Past habits: used to, would and the past simple", "b1-b2-grammar/past-habits-used-to-would-past-simple")],
    unconfirmed: ["Chính tả và ba cách đọc đuôi -ed"],
  },
  "g-will": { status: "checked", sources: [FUTURE, FUTURE_FORMS], unconfirmed: ["Shall I / Shall we", "Vị trí của probably"] },
  "g-going-to": { status: "checked", sources: [FUTURE, FUTURE_FORMS, PAST], unconfirmed: ["gonna", "Rút gọn going to go"] },
  "g-present-perfect-basic": {
    status: "checked",
    sources: [ref("Present perfect", "present-perfect"), bc("Just, yet, still and already", "b1-b2/present-perfect-just-yet-still-already"), PERFECT_FORMS],
    unconfirmed: ["Khác biệt Anh–Anh và Anh–Mỹ"],
  },
  "g-basic-modals": {
    status: "checked",
    sources: [bc("Modals: permission and obligation", "b1-b2/modals-permission-obligation"), bc("Past ability", "b1-b2/past-ability"), FUTURE],
    unconfirmed: ["should dùng cho lời khuyên"],
  },
  "g-comparison": {
    status: "checked",
    sources: [ref("Comparative and superlative adjectives", "comparative-superlative-adjectives"), bc("Modifying comparatives", "b1-b2/modifying-comparatives"), REPETITION],
    unconfirmed: ["elder và older", "in hay of sau so sánh nhất"],
  },
  "g-gerund-infinitive": {
    status: "partial",
    sources: [bc("Verbs followed by -ing or infinitive", "a1-a2/verbs-followed-ing-or-infinitive"), bc("Verbs followed by -ing or infinitive to change meaning", "b1-b2/verbs-followed-ing-or-infinitive-change-meaning")],
    unconfirmed: ["Giới từ + V-ing, look forward to + V-ing", "make/let + người + V", "to V chỉ mục đích"],
  },
  "g-twelve-tenses": {
    status: "partial",
    sources: [PAST_CONTINUOUS, PAST_PERFECT, PERFECT_FORMS, FUTURE_PERFECT],
    unconfirmed: ["Quá khứ hoàn thành tiếp diễn", "Tương lai hoàn thành tiếp diễn", "by và until"],
  },
  "g-sequence-of-tenses": {
    status: "checked",
    sources: [TIME_CLAUSES, PAST_PERFECT, FUTURE_PERFECT, UNREAL],
    unconfirmed: ["It is the first time + hiện tại hoàn thành", "when trong câu hỏi gián tiếp vẫn dùng will"],
  },
  "g-conditionals": {
    status: "checked",
    sources: [bc("Conditionals: zero, first and second", "b1-b2/conditionals-zero-first-second"), bc("Conditionals: third and mixed", "b1-b2/conditionals-third-mixed"), TIME_CLAUSES, bc("Inversion and conditionals", "c1/inversion-conditionals")],
    unconfirmed: ["in case khác if", "provided that, otherwise", "unless không đi với phủ định"],
  },
  "g-passive": {
    status: "checked",
    sources: [ref("Active and passive voice", "active-passive-voice"), bc("Advanced passives review", "c1/advanced-passives-review"), { title: "Oxford Learner's Dictionaries: have", url: "https://www.oxfordlearnersdictionaries.com/definition/english/have_1" }],
    unconfirmed: ["be made to V"],
  },
  "g-relative-clauses": {
    status: "partial",
    sources: [ref("Relative pronouns and relative clauses", "relative-pronouns-relative-clauses"), unc("Relative clauses", "relative-clauses")],
    unconfirmed: ["Rút gọn bằng V3 và to V", "Nên dùng that sau all, everything, so sánh nhất"],
  },
  "g-reported-speech": {
    status: "checked",
    sources: [bc("Reported speech: statements", "b1-b2/reported-speech-statements"), bc("Reported speech: questions", "b1-b2/reported-speech-questions"), bc("Reported speech: reporting verbs", "b1-b2/reported-speech-reporting-verbs"), REPORT_PATTERNS],
    unconfirmed: ["say khác tell", "Chỉ dùng whether trước to V"],
  },
  "g-subject-verb-agreement": {
    status: "partial",
    sources: [AGREEMENT, QUANTIFIERS],
    unconfirmed: ["a number of và the number of", "data số ít hay số nhiều", "Danh từ tập hợp ở số nhiều trong tiếng Anh–Anh"],
  },
  "g-articles": {
    status: "checked",
    sources: [bc("Articles: a, an, the", "a1-a2-grammar/articles-a-an-the"), bc("Articles: the or no article", "a1-a2-grammar/articles-the-or-no-article"), unc("Articles", "articles")],
    unconfirmed: ["Mạo từ với tên bệnh và bộ phận cơ thể", "in the hospital trong tiếng Anh–Mỹ"],
  },
  "g-quantifiers": {
    status: "checked",
    sources: [QUANTIFIERS, bc("Few, a few, little and a bit of", "a1-a2-grammar/quantifiers-few-a-few-little-a-bit"), bc("Countable and uncountable nouns", "a1-a2/nouns-countable-uncountable")],
    unconfirmed: ["fewer và less", "almost khác most"],
  },
  "g-inversion": {
    status: "checked",
    sources: [NEGATIVE_INVERSION, bc("Inversion and conditionals", "c1/inversion-conditionals"), EMPHASIS],
    unconfirmed: ["Không đảo khi Only bổ nghĩa cho chủ ngữ", "Đảo ngữ với cụm chỉ nơi chốn", "So do I / Neither do I"],
  },
  "g-cleft": { status: "partial", sources: [EMPHASIS], unconfirmed: ["Câu chẻ bắt đầu bằng All, The reason, The thing", "Động từ hòa hợp với phần được nhấn"] },
  "g-subjunctive": {
    status: "partial",
    sources: [REPORT_PATTERNS, UNREAL, bc("Wishes: wish and if only", "b1-b2/wishes-wish-if-only")],
    unconfirmed: ["It is essential/vital that + nguyên mẫu", "Thêm should sau recommend that", "hope khác wish"],
  },
  "g-participle-clauses": { status: "checked", sources: [PARTICIPLES], unconfirmed: ["Các cụm được chấp nhận dù khác chủ ngữ (Generally speaking, Given…)"] },
  "g-parallelism": {
    status: "checked",
    sources: [PARALLEL, unc("Parallelism", "parallelism"), mw("Conjunctions", "what-is-a-conjunction"), REPETITION],
    unconfirmed: ["Vị trí của both, either, not only", "rather than"],
  },
  "g-linkers": {
    status: "partial",
    sources: [bc("Contrasting ideas (C1)", "c1/contrasting-ideas"), bc("Contrasting ideas (B1–B2)", "b1-b2/contrasting-ideas-although-despite-others"), owl("Commas vs. semicolons", "general_writing/punctuation/commas/commas_vs_semicolons.html")],
    unconfirmed: ["albeit", "thereby + V-ing", "On the contrary khác By contrast", "besides khác beside"],
  },
  "g-ellipsis-substitution": {
    status: "partial",
    sources: [bc("Ellipsis", "c1/ellipsis"), REPETITION, ref("One and ones", "one-ones")],
    unconfirmed: ["think so, hope not", "So do I / Neither do I", "one không thay danh từ không đếm được"],
  },
  "g-nominalisation": {
    status: "partial",
    sources: [owl("Nominalizations and subject position", "multilingual/multilingual_students/nominalizations_and_subject_position.html"), FLOW],
    unconfirmed: ["Đổi mệnh đề sang due to / because of + danh từ", "Giới từ đi kèm (reduction in, effect on…)"],
  },
  "g-compound-adjectives": {
    status: "partial",
    sources: [owl("Hyphen use", "general_writing/punctuation/hyphen_use.html"), mw("The unit modifier", "spelling-using-compound-words-guide/the-unit-modifier"), mw("Never hyphenate an -ly adverb", "6-common-hypercorrections-and-how-to-avoid-them/hyphenating-ly-adverbs")],
    unconfirmed: ["Tính từ + danh từ-ed (thin-walled)", "Cách viết tuổi (two-year-old)"],
  },
};
