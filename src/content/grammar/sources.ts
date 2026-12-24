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

const te = (title: string, path: string) => ({ title: `Test-English: ${title}`, url: `https://test-english.com/explanation/${path}/` });
const oxford = (word: string, page: string) => ({ title: `Oxford Learner's Dictionaries: ${word}`, url: `https://www.oxfordlearnersdictionaries.com/definition/english/${page}` });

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
const PERFECT_CONTINUOUS = { title: "KPU Academic Grammar: perfect continuous tenses", url: "https://kpu.pressbooks.pub/academicgrammar/chapter/v-action-time-in-the-perfect-continuous-tenses-past-present-and-future/" };
const ADVANCED_AGREEMENT = te("Subject-verb agreement, advanced rules", "c1/subject-verb-agreement-advanced-rules");
const CLEFTS = te("Cleft sentences", "b2/cleft-sentences-adding-emphasis");
const STYLE_MANUAL = { title: "Australian Government Style Manual: subjunctive", url: "https://www.stylemanual.gov.au/blog/subjunctive-if-only-it-were-easy" };
const ALBEIT = oxford("albeit", "albeit");
const LINKING_WORDS = { title: "Southern Cross University: linking words", url: "https://www.scu.edu.au/media/scu-dep/current-students/learning-zone/quick-guides/connecting_your_ideas_linking_words.pdf" };
const IMPERATIVE = { title: "Test-English: the imperative", url: "https://test-english.com/grammar-points/a1/imperative-sit-dont-talk/" };
const OBJECT_PATTERNS = te("Verb + object + infinitive or -ing", "b2/verb-object-infinitive-gerund-verb-patterns");
const VERB_PREPOSITIONS = te("Verb + preposition", "b1/verb-preposition");
const QMUL_PREPOSITIONS = { title: "Queen Mary University of London: prepositions", url: "https://aeo.sllf.qmul.ac.uk/?p=1594" };
const COMPOUNDS = te("Compound adjectives", "b2/compound-adjectives-in-english");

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
    status: "checked",
    sources: [IMPERATIVE, CLAUSES],
    unconfirmed: ["Vị trí của please"],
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
    status: "checked",
    sources: [bc("Verbs followed by -ing or infinitive", "a1-a2/verbs-followed-ing-or-infinitive"), ref("-ing forms", "ing-forms"), ref("to-infinitives", "infinitives"), bc("Verbs followed by -ing or infinitive to change meaning", "b1-b2/verbs-followed-ing-or-infinitive-change-meaning"), OBJECT_PATTERNS, VERB_PREPOSITIONS],
    unconfirmed: [],
  },
  "g-twelve-tenses": {
    status: "checked",
    sources: [PAST_CONTINUOUS, PAST_PERFECT, PERFECT_FORMS, FUTURE_PERFECT, PERFECT_CONTINUOUS],
    unconfirmed: ["by và until"],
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
    sources: [ref("Active and passive voice", "active-passive-voice"), bc("Advanced passives review", "c1/advanced-passives-review"), oxford("have", "have_1"), OBJECT_PATTERNS],
    unconfirmed: [],
  },
  "g-relative-clauses": {
    status: "checked",
    sources: [ref("Relative pronouns and relative clauses", "relative-pronouns-relative-clauses"), unc("Relative clauses", "relative-clauses"), { title: "Queen Mary University of London: relative clauses", url: "https://aeo.sllf.qmul.ac.uk/grammar/relative-clauses/" }],
    unconfirmed: ["Rút gọn bằng to V (the first person to…)", "Nên dùng that sau all, everything, so sánh nhất"],
  },
  "g-reported-speech": {
    status: "checked",
    sources: [bc("Reported speech: statements", "b1-b2/reported-speech-statements"), bc("Reported speech: questions", "b1-b2/reported-speech-questions"), bc("Reported speech: reporting verbs", "b1-b2/reported-speech-reporting-verbs"), REPORT_PATTERNS],
    unconfirmed: ["say khác tell", "Chỉ dùng whether trước to V"],
  },
  "g-subject-verb-agreement": {
    status: "checked",
    sources: [AGREEMENT, ADVANCED_AGREEMENT, QUANTIFIERS],
    unconfirmed: ["the elderly đi với động từ số nhiều", "Phân số, phần trăm, most of theo danh từ sau of"],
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
  "g-cleft": { status: "checked", sources: [EMPHASIS, CLEFTS], unconfirmed: ["Động từ hòa hợp với phần được nhấn", "It was I và It was me"] },
  "g-subjunctive": {
    status: "checked",
    sources: [REPORT_PATTERNS, UNREAL, bc("Wishes: wish and if only", "b1-b2/wishes-wish-if-only"), STYLE_MANUAL],
    unconfirmed: ["hope khác wish", "Thành ngữ If need be, Be that as it may"],
  },
  "g-participle-clauses": { status: "checked", sources: [PARTICIPLES], unconfirmed: ["Các cụm được chấp nhận dù khác chủ ngữ (Generally speaking, Given…)"] },
  "g-parallelism": {
    status: "checked",
    sources: [PARALLEL, unc("Parallelism", "parallelism"), mw("Conjunctions", "what-is-a-conjunction"), REPETITION],
    unconfirmed: ["Vị trí của both, either, not only", "rather than"],
  },
  "g-linkers": {
    status: "checked",
    sources: [bc("Contrasting ideas (C1)", "c1/contrasting-ideas"), bc("Contrasting ideas (B1–B2)", "b1-b2/contrasting-ideas-although-despite-others"), LINKING_WORDS, ALBEIT, oxford("thereby", "thereby"), owl("Commas vs. semicolons", "general_writing/punctuation/commas/commas_vs_semicolons.html")],
    unconfirmed: ["On the contrary khác By contrast", "besides khác beside"],
  },
  "g-ellipsis-substitution": {
    status: "checked",
    sources: [bc("Ellipsis", "c1/ellipsis"), REPETITION, te("Ellipsis and substitution", "b2/ellipsis-and-substitution"), { title: "VOA Learning English: so and neither", url: "https://learningenglish.voanews.com/a/so-and-neither-short-responses-of-agreement/4878658.html" }],
    unconfirmed: ["do so chỉ thay cho hành động", "Lược be và mạo từ trong báo cáo ngắn"],
  },
  "g-nominalisation": {
    status: "checked",
    sources: [owl("Nominalizations and subject position", "multilingual/multilingual_students/nominalizations_and_subject_position.html"), FLOW, oxford("because of", "because-of"), QMUL_PREPOSITIONS],
    unconfirmed: ["Giới từ đi kèm, trừ comparison with (reduction in, effect on, response to…)"],
  },
  "g-compound-adjectives": {
    status: "partial",
    sources: [COMPOUNDS, owl("Hyphen use", "general_writing/punctuation/hyphen_use.html"), mw("The unit modifier", "spelling-using-compound-words-guide/the-unit-modifier"), mw("Never hyphenate an -ly adverb", "6-common-hypercorrections-and-how-to-avoid-them/hyphenating-ly-adverbs")],
    unconfirmed: ["Tính từ + danh từ-ed (thin-walled); nguồn chỉ có dạng số + danh từ-ed như one-eyed"],
  },
};

/** The same record for the cheat sheets, keyed by sheet id. */
export const sheetReviews: Record<string, GrammarReview> = {
  "core-tenses": { status: "checked", sources: [PRESENTS, ref("Past simple", "past-simple"), FUTURE, ref("Present perfect", "present-perfect")], unconfirmed: [] },
  "basic-modals": { status: "checked", sources: [bc("Modals: permission and obligation", "b1-b2/modals-permission-obligation"), bc("Past ability", "b1-b2/past-ability")], unconfirmed: ["should = nên"] },
  comparison: { status: "checked", sources: [ref("Comparative and superlative adjectives", "comparative-superlative-adjectives")], unconfirmed: [] },
  "to-v-ing": { status: "checked", sources: [bc("Verbs followed by -ing or infinitive", "a1-a2/verbs-followed-ing-or-infinitive"), bc("Verbs followed by -ing or infinitive to change meaning", "b1-b2/verbs-followed-ing-or-infinitive-change-meaning")], unconfirmed: ["need + to V", "start, begin đi với cả hai dạng"] },
  "twelve-tenses": { status: "checked", sources: [PRESENTS, PAST_CONTINUOUS, PAST_PERFECT, PERFECT_FORMS, FUTURE_PERFECT, PERFECT_CONTINUOUS], unconfirmed: [] },
  conditionals: { status: "checked", sources: [bc("Conditionals: zero, first and second", "b1-b2/conditionals-zero-first-second"), bc("Conditionals: third and mixed", "b1-b2/conditionals-third-mixed")], unconfirmed: [] },
  "passive-map": { status: "checked", sources: [ref("Active and passive voice", "active-passive-voice"), bc("Advanced passives review", "c1/advanced-passives-review")], unconfirmed: ["Không thấy ví dụ riêng cho từng thì; các dạng suy ra từ quy tắc be + V3"] },
  "reported-tenses": { status: "checked", sources: [bc("Reported speech: statements", "b1-b2/reported-speech-statements")], unconfirmed: ["can, may, must và các từ không đổi (would, could, should, might)"] },
  "reported-words": { status: "checked", sources: [bc("Reported speech: statements", "b1-b2/reported-speech-statements")], unconfirmed: ["last week, next week, here, today"] },
  agreement: { status: "checked", sources: [AGREEMENT, ADVANCED_AGREEMENT], unconfirmed: ["physics"] },
  "inversion-triggers": { status: "checked", sources: [NEGATIVE_INVERSION, bc("Inversion and conditionals", "c1/inversion-conditionals")], unconfirmed: [] },
  cleft: { status: "checked", sources: [EMPHASIS, CLEFTS], unconfirmed: [] },
  subjunctive: { status: "checked", sources: [REPORT_PATTERNS, UNREAL, STYLE_MANUAL], unconfirmed: [] },
  "advanced-linkers": { status: "checked", sources: [bc("Contrasting ideas (C1)", "c1/contrasting-ideas"), LINKING_WORDS, owl("Commas vs. semicolons", "general_writing/punctuation/commas/commas_vs_semicolons.html")], unconfirmed: ["Dạng từ đứng sau notwithstanding, unlike, owing to"] },
  "noun-suffixes": { status: "partial", sources: [owl("Nominalizations and subject position", "multilingual/multilingual_students/nominalizations_and_subject_position.html")], unconfirmed: ["Nguồn chỉ nêu các hậu tố; từng cụm y khoa chưa được tra riêng"] },
  "compound-adj": { status: "checked", sources: [COMPOUNDS, mw("The unit modifier", "spelling-using-compound-words-guide/the-unit-modifier")], unconfirmed: [] },
  "irregular-verbs": { status: "checked", sources: [ref("Irregular verbs", "irregular-verbs"), owl("Irregular verbs", "general_writing/grammar/irregular_verbs/index.html"), { title: "Vancouver Community College: irregular verbs by form", url: "https://learningcentre.vcc.ca/media/vcc-library/content-assets/learning-centre/worksheets/by-coursex2fprogram/english/Grammar-IrregularVerbsbyForm.pdf" }], unconfirmed: [] },
  "adj-prep": { status: "partial", sources: [bc("Adjectives and prepositions", "a1-a2/adjectives-prepositions"), te("Adjective + preposition", "b1/adjective-preposition"), QMUL_PREPOSITIONS], unconfirmed: ["surprised at", "aware of, full of", "sensitive to", "suitable for, late for", "satisfied with, busy with", "absent from", "sure about, anxious about"] },
  "verb-prep": { status: "checked", sources: [bc("Verbs and prepositions", "b1-b2/verbs-prepositions"), VERB_PREPOSITIONS, QMUL_PREPOSITIONS], unconfirmed: ["result in, result from", "complain of", "worry about, ask about"] },
};
