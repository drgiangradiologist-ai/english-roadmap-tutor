/**
 * Curriculum seed — one unit per CEFR stage (A1–A2, B1, B2, C1–C2).
 *
 * This file is the single source of truth for seed content. `npm run seed:generate`
 * validates it with Zod and writes supabase/seed.sql.
 *
 * IPA policy: transcriptions follow Oxford Learner's Dictionaries conventions
 * (BrE uses /əʊ/ and non-rhotic r; AmE uses /oʊ/ and rhotic r). Where BrE and AmE
 * differ, both are stored and the UI shows both. Every item must be checked against
 * a dictionary before a public release — see `ipa_source`.
 */
import { STAGE_CONFIG } from "../lib/curriculum/levels";
import type { LessonContent, LessonKind, Level, Skill, SkillWeights, Stage } from "../lib/curriculum/types";
import { soundLessons, soundUnits } from "./ipa-module";
import { radiologyLessons, radiologyUnits, radiologyVocab } from "./radiology-pack";

export interface SeedUnit {
  id: string;
  stage: Stage;
  order_index: number;
  title: string;
  title_vi: string;
  description: string;
  skill_weights: SkillWeights;
  domain: string | null;
}

export interface SeedLesson {
  id: string;
  unit_id: string;
  order_index: number;
  kind: LessonKind;
  title: string;
  objective: string;
  primary_skill: Skill;
  est_minutes: number;
  content: LessonContent;
}

export interface SeedVocab {
  unit_id: string;
  lesson_id: string | null;
  headword: string;
  pos: string;
  ipa_bre: string | null;
  ipa_ame: string | null;
  meaning_vi: string;
  example_en: string;
  example_vi: string | null;
  cefr: Level;
  domain: string | null;
  collocation?: string | null;
  /** How the IPA was checked: "oxford" | "oxford-bre" | "unverified" (default). */
  ipa_source?: "oxford" | "oxford-bre" | "unverified";
}

const coreUnits: SeedUnit[] = [
  {
    id: "a1-u1-introductions",
    stage: "A1_A2",
    order_index: 1,
    title: "Hello! Introducing yourself",
    title_vi: "Xin chào! Giới thiệu bản thân",
    description: "Âm /ɪ/ và /iː/, âm cuối, động từ to be ở hiện tại, câu hỏi và phủ định cơ bản.",
    skill_weights: STAGE_CONFIG.A1_A2.weights,
    domain: null,
  },
  {
    id: "b1-u1-telling-stories",
    stage: "B1",
    order_index: 1,
    title: "Telling a story about your day",
    title_vi: "Kể lại một câu chuyện trong ngày",
    description: "Quá khứ đơn và quá khứ tiếp diễn, phrasal verbs kể chuyện, nối âm, mệnh đề quan hệ.",
    skill_weights: STAGE_CONFIG.B1.weights,
    domain: null,
  },
  {
    id: "b2-u1-making-an-argument",
    stage: "B2",
    order_index: 1,
    title: "Making an argument: remote work",
    title_vi: "Lập luận: làm việc từ xa",
    description: "Paraphrase, câu chẻ (cleft sentences) để nhấn mạnh, đọc hiểu ý ngầm, viết đoạn có luận điểm.",
    skill_weights: STAGE_CONFIG.B2.weights,
    domain: null,
  },
  {
    id: "c1-u1-hedging-register",
    stage: "C1_C2",
    order_index: 1,
    title: "Hedging, stance and register",
    title_vi: "Rào đón, quan điểm và văn phong",
    description: "Ngôn ngữ rào đón (hedging), sắc thái ngữ dụng, chuyển văn phong thân mật ↔ trang trọng, biên tập chính xác.",
    skill_weights: STAGE_CONFIG.C1_C2.weights,
    domain: null,
  },
];

const coreLessons: SeedLesson[] = [
  // ------------------------------------------------------------------ A1–A2
  {
    id: "a1-u1-l1-ship-sheep",
    unit_id: "a1-u1-introductions",
    order_index: 1,
    kind: "ipa",
    title: "/ɪ/ vs /iː/: ship or sheep?",
    objective: "Nghe và phát âm phân biệt được /ɪ/ (lỏng, ngắn) và /iː/ (căng, dài) trong 6 cặp từ.",
    primary_skill: "listening",
    est_minutes: 10,
    content: {
      input: {
        text: "I live in a big city. I leave home at eight. I see a ship, not a sheep!",
        translation_vi: "Tôi sống ở một thành phố lớn. Tôi rời nhà lúc tám giờ. Tôi thấy một con tàu, không phải con cừu!",
      },
      minimal_pairs: [
        { a: "ship", b: "sheep", ipa_a: "/ʃɪp/", ipa_b: "/ʃiːp/", tip_vi: "/ɪ/: lưỡi thấp hơn và chùng, miệng thả lỏng. /iː/: lưỡi nâng cao ra trước, căng, môi kéo nhẹ sang hai bên." },
        { a: "live", b: "leave", ipa_a: "/lɪv/", ipa_b: "/liːv/", tip_vi: "Giữ âm cuối /v/: chạm răng trên vào môi dưới, đừng bỏ âm." },
        { a: "sit", b: "seat", ipa_a: "/sɪt/", ipa_b: "/siːt/", tip_vi: "Âm cuối /t/ phải bật nhẹ hoặc giữ, không nuốt mất." },
        { a: "fill", b: "feel", ipa_a: "/fɪl/", ipa_b: "/fiːl/", tip_vi: "Khác nhau ở vị trí lưỡi và độ căng, không chỉ ở độ dài. Cuối từ, đầu lưỡi chạm lợi cho /l/." },
        { a: "bit", b: "beat", ipa_a: "/bɪt/", ipa_b: "/biːt/", tip_vi: "Cùng âm cuối /t/; nguyên âm khác nhau ở vị trí lưỡi, độ căng, rồi mới tới độ dài." },
        { a: "hit", b: "heat", ipa_a: "/hɪt/", ipa_b: "/hiːt/", tip_vi: "/h/ chỉ là hơi thở nhẹ; /iː/ trong heat căng và dài hơn." },
      ],
      listen_choose: [
        { audio_text: "sheep", options: ["ship", "sheep"], answer_index: 1, ipa: ["/ʃɪp/", "/ʃiːp/"] },
        { audio_text: "live", options: ["live", "leave"], answer_index: 0, ipa: ["/lɪv/", "/liːv/"] },
        { audio_text: "seat", options: ["sit", "seat"], answer_index: 1, ipa: ["/sɪt/", "/siːt/"] },
        { audio_text: "fill", options: ["fill", "feel"], answer_index: 0, ipa: ["/fɪl/", "/fiːl/"] },
        { audio_text: "beat", options: ["bit", "beat"], answer_index: 1, ipa: ["/bɪt/", "/biːt/"] },
        { audio_text: "hit", options: ["hit", "heat"], answer_index: 0, ipa: ["/hɪt/", "/hiːt/"] },
      ],
      dictation: ["I live in a big city.", "I see a ship.", "Please take a seat."],
      speaking_prompts: ["I live in a big city.", "I leave home at eight.", "This is a ship. That is a sheep."],
      accent_notes: ["City: giọng Mỹ thường đọc /t/ thành âm vỗ [ɾ]: [ˈsɪɾi], đầu lưỡi gõ một lần rất nhanh vào lợi. RP giữ /t/ rõ."],
    },
  },
  {
    id: "a1-u1-l2-to-be",
    unit_id: "a1-u1-introductions",
    order_index: 2,
    kind: "grammar",
    title: "I am… / Are you…? / I'm not…",
    objective: "Giới thiệu tên, nghề nghiệp, nơi sống bằng 'to be'; đặt và trả lời câu hỏi Yes/No.",
    primary_skill: "speaking",
    est_minutes: 12,
    content: {
      input: {
        text: "A: Hello, I'm Lan. What's your name?\nB: Hi, Lan. My name is Minh. Nice to meet you.\nA: Nice to meet you too. Are you a teacher?\nB: No, I'm not. I'm a doctor. And you?\nA: I'm a student. I live in Hanoi.",
        translation_vi: "A: Xin chào, mình là Lan. Bạn tên gì? B: Chào Lan. Mình tên Minh. Rất vui được gặp bạn...",
      },
      grammar_points: [
        { rule: "I am (I'm) / You are (You're) / He/She is (He's/She's)", explanation_vi: "Dùng 'to be' để nói tên, nghề, quốc tịch. Không bỏ động từ: nói 'I am a doctor', không nói 'I doctor'.", examples: ["I'm a doctor.", "She is from Da Nang."] },
        { rule: "Negative: I'm not / You aren't / He isn't", explanation_vi: "Thêm 'not' sau 'to be'.", examples: ["I'm not a teacher.", "He isn't at home."] },
        { rule: "Question: Are you…? Is she…?", explanation_vi: "Đảo 'to be' lên trước chủ ngữ. Trả lời ngắn: Yes, I am. / No, I'm not.", examples: ["Are you a student? — Yes, I am.", "Is he a nurse? — No, he isn't."] },
        { rule: "Articles: a/an + job", explanation_vi: "Trước nghề nghiệp số ít cần 'a/an': a doctor, an engineer.", examples: ["I'm an engineer.", "She's a nurse."] },
      ],
      comprehension: [
        { question: "What is B's job?", options: ["Teacher", "Doctor", "Student"], answer_index: 1 },
        { question: "Where does A live?", options: ["Hanoi", "Hue", "Da Nang"], answer_index: 0 },
      ],
      speaking_prompts: ["Hello, I'm ___. Nice to meet you.", "Are you a teacher? — No, I'm not. I'm a ___."],
      roleplay: { scenario: "Meeting a new classmate on the first day of an English course.", tutor_role: "A friendly classmate named Alex", learner_goal: "Say your name, job and city, and ask Alex one Yes/No question." },
    },
  },
  {
    id: "a1-u1-l3-write-intro",
    unit_id: "a1-u1-introductions",
    order_index: 3,
    kind: "writing",
    title: "Write a short self-introduction",
    objective: "Viết 4–6 câu giới thiệu bản thân, dùng đúng 'to be' và mạo từ a/an.",
    primary_skill: "writing",
    est_minutes: 10,
    content: {
      writing_task: {
        prompt: "Write 4–6 sentences about yourself: your name, your job, where you live, and one thing you like.",
        min_words: 25,
        criteria: ["Uses am/is/are correctly", "Uses a/an before jobs", "Capital letters and full stops", "At least 4 sentences"],
      },
      dictation: ["My name is Minh.", "I am a doctor.", "I live in Hanoi."],
    },
  },

  // ------------------------------------------------------------------ B1
  {
    id: "b1-u1-l1-past-story",
    unit_id: "b1-u1-telling-stories",
    order_index: 1,
    kind: "reading",
    title: "A strange morning",
    objective: "Hiểu trình tự sự kiện trong một câu chuyện ngắn; phân biệt quá khứ đơn và quá khứ tiếp diễn.",
    primary_skill: "reading",
    est_minutes: 12,
    content: {
      input: {
        text: "Last Monday I was walking to the bus stop when it suddenly started to rain. I didn't have an umbrella, so I ran into a small café. While I was waiting for the rain to stop, I ran into an old friend from school. We hadn't seen each other for years! We talked for an hour, and in the end I missed my bus. Unfortunately, I was late for work, but eventually my boss laughed when I told her the story.",
        context: "Notice the two meanings of 'run into': enter quickly / meet by chance.",
      },
      grammar_points: [
        { rule: "Past continuous + when + past simple", explanation_vi: "Hành động đang diễn ra (was/were + V-ing) thì bị hành động ngắn xen vào (quá khứ đơn).", examples: ["I was walking to the bus stop when it started to rain."] },
        { rule: "While + past continuous", explanation_vi: "'While' thường đi với hành động kéo dài.", examples: ["While I was waiting, I met an old friend."] },
      ],
      comprehension: [
        { question: "Why did the writer go into the café?", options: ["To meet a friend", "Because it started to rain", "To buy breakfast"], answer_index: 1 },
        { question: "What does 'ran into an old friend' mean here?", options: ["Hit the friend", "Met the friend by chance", "Ran away from the friend"], answer_index: 1 },
        { question: "How did the boss react?", options: ["She was angry", "She laughed", "She didn't say anything"], answer_index: 1 },
      ],
      dictation: ["I was walking to the bus stop when it started to rain.", "In the end, I missed my bus."],
    },
  },
  {
    id: "b1-u1-l2-linking-phrasal",
    unit_id: "b1-u1-telling-stories",
    order_index: 2,
    kind: "speaking",
    title: "Linking sounds & storytelling phrasal verbs",
    objective: "Nối âm phụ âm–nguyên âm (ran‿into, end‿up) và kể lại 4–5 câu chuyện có phrasal verb.",
    primary_skill: "speaking",
    est_minutes: 12,
    content: {
      input: {
        text: "I ran‿into an‿old friend. We ended‿up talking for‿an hour. I almost gave‿up waiting for the bus.",
        translation_vi: "Dấu ‿ đánh dấu chỗ nối âm: phụ âm cuối của từ trước nối sang nguyên âm đầu của từ sau.",
      },
      grammar_points: [
        { rule: "Relative clauses with who/which/that", explanation_vi: "Dùng để thêm thông tin cho danh từ, giúp câu chuyện mạch lạc.", examples: ["I met a friend who I hadn't seen for years.", "We went to a café that was very quiet."] },
      ],
      speaking_prompts: ["I ran into an old friend.", "We ended up talking for an hour.", "Tell me about a time something unexpected happened on your way to work."],
      roleplay: { scenario: "Telling a colleague what happened on the way to work this morning.", tutor_role: "A curious colleague", learner_goal: "Tell a 4–5 sentence story using past continuous + past simple and at least one phrasal verb." },
      accent_notes: ["'Story': BrE /ˈstɔːri/, AmE /ˈstɔːri/ (AmE r rõ hơn trong nhiều giọng)."],
    },
  },
  {
    id: "b1-u1-l3-write-story",
    unit_id: "b1-u1-telling-stories",
    order_index: 3,
    kind: "writing",
    title: "Write a short story",
    objective: "Viết đoạn 80–100 từ kể lại một sự việc bất ngờ, có trình tự rõ ràng và từ nối.",
    primary_skill: "writing",
    est_minutes: 15,
    content: {
      writing_task: {
        prompt: "Write 80–100 words about an unexpected thing that happened to you. Use past simple and past continuous, and at least two linkers (suddenly, while, in the end, eventually, unfortunately).",
        min_words: 70,
        criteria: ["Clear sequence of events", "Past simple vs past continuous", "Linkers", "Phrasal verbs / collocations used naturally"],
      },
    },
  },

  // ------------------------------------------------------------------ B2
  {
    id: "b2-u1-l1-implied-meaning",
    unit_id: "b2-u1-making-an-argument",
    order_index: 1,
    kind: "reading",
    title: "Reading between the lines",
    objective: "Xác định luận điểm chính, ý ngầm của tác giả và tóm tắt bài đọc trong 2 câu.",
    primary_skill: "reading",
    est_minutes: 15,
    content: {
      input: {
        text: "Few would argue that remote work offers no benefits: employees save commuting time, and many report being more productive at home. Yet the evidence is more mixed than enthusiasts admit. Junior staff, in particular, often miss the informal learning that happens when they can simply turn to a colleague and ask a question. What companies rarely measure is this hidden cost. Flexible arrangements are clearly here to stay; the real question is whether their advantages outweigh the drawbacks for everyone, or only for those who already know how to do their jobs.",
      },
      comprehension: [
        { question: "What is the writer's overall stance?", options: ["Remote work should be banned", "Remote work has benefits but hidden costs, especially for junior staff", "Remote work only has benefits"], answer_index: 1 },
        { question: "What does 'enthusiasts' imply about some people?", options: ["They are neutral", "They may overstate the benefits", "They are against remote work"], answer_index: 1 },
        { question: "Which sentence is a cleft sentence used for emphasis?", options: ["Flexible arrangements are clearly here to stay.", "What companies rarely measure is this hidden cost.", "Employees save commuting time."], answer_index: 1 },
      ],
      grammar_points: [
        { rule: "Wh-cleft: What + clause + is/was + focus", explanation_vi: "Nhấn mạnh thông tin quan trọng bằng cách đưa nó về cuối câu.", examples: ["What companies rarely measure is this hidden cost.", "What I value most is flexibility."] },
        { rule: "It-cleft: It is/was + focus + that/who…", explanation_vi: "Nhấn mạnh một thành phần cụ thể.", examples: ["It is junior staff who lose the most.", "It was the lack of feedback that worried them."] },
      ],
    },
  },
  {
    id: "b2-u1-l2-paraphrase",
    unit_id: "b2-u1-making-an-argument",
    order_index: 2,
    kind: "vocab",
    title: "Paraphrasing without changing meaning",
    objective: "Paraphrase 5 câu bằng cách đổi từ loại, dùng từ đồng nghĩa phù hợp ngữ cảnh và đổi cấu trúc.",
    primary_skill: "writing",
    est_minutes: 12,
    content: {
      input: {
        text: "Original: Many employees are more productive at home.\nParaphrase 1 (word form): Many employees show greater productivity at home.\nParaphrase 2 (structure): Working from home makes many employees more productive.\nParaphrase 3 (cleft): What makes many employees more productive is working from home.",
      },
      speaking_prompts: ["Paraphrase: Remote work has some significant drawbacks.", "Paraphrase: The benefits outweigh the costs."],
      dictation: ["The advantages clearly outweigh the drawbacks.", "There is significant evidence on both sides."],
    },
  },
  {
    id: "b2-u1-l3-argument-paragraph",
    unit_id: "b2-u1-making-an-argument",
    order_index: 3,
    kind: "writing",
    title: "Write an argument paragraph",
    objective: "Viết đoạn 150–180 từ: luận điểm, 2 lý do có dẫn chứng, 1 phản biện và kết luận.",
    primary_skill: "writing",
    est_minutes: 20,
    content: {
      writing_task: {
        prompt: "Do the advantages of remote work outweigh its drawbacks? Write one paragraph (150–180 words) with a clear claim, two supported reasons, one counter-argument, and a concluding sentence.",
        min_words: 130,
        criteria: ["Clear claim (topic sentence)", "Reasons supported by examples/evidence", "Counter-argument acknowledged and answered", "Cohesion and paraphrase (no repetition of the prompt)"],
      },
      roleplay: { scenario: "A team meeting debating a return-to-office policy.", tutor_role: "A manager who prefers office work", learner_goal: "Defend a hybrid policy with two reasons and respond politely to one objection." },
    },
  },

  // ------------------------------------------------------------------ C1–C2
  {
    id: "c1-u1-l1-hedging",
    unit_id: "c1-u1-hedging-register",
    order_index: 1,
    kind: "reading",
    title: "Hedging: claiming exactly as much as the evidence allows",
    objective: "Nhận diện và dùng 6 phương tiện rào đón (modal, adverb, reporting verb, approximator) đúng mức độ chắc chắn.",
    primary_skill: "reading",
    est_minutes: 15,
    content: {
      input: {
        text: "The findings suggest that shorter meetings may improve decision quality, although the sample was arguably too small to be conclusive. It seems plausible that the effect is partly due to fatigue. A tentative implication is that teams could benefit from time limits; however, this would need to be tested in a larger study.",
      },
      grammar_points: [
        { rule: "Modal hedges: may, might, could, would", explanation_vi: "Giảm mức độ khẳng định khi bằng chứng chưa đủ mạnh.", examples: ["This may reflect a wider trend."] },
        { rule: "Reporting verbs: suggest, indicate, appear to", explanation_vi: "'Suggest' yếu hơn 'show'; 'indicate' ở giữa.", examples: ["The data suggest a link.", "The results appear to confirm the hypothesis."] },
        { rule: "Adverbs & adjectives: arguably, possibly, likely, tentative, plausible", explanation_vi: "Thể hiện quan điểm có cân nhắc, không tuyệt đối.", examples: ["It is arguably the most important factor.", "A plausible explanation is…"] },
      ],
      comprehension: [
        { question: "Which verb shows the weakest claim?", options: ["prove", "show", "suggest"], answer_index: 2 },
        { question: "Why does the writer say 'arguably too small'?", options: ["To show certainty", "To admit a limitation without overstating it", "To criticise the reader"], answer_index: 1 },
      ],
    },
  },
  {
    id: "c1-u1-l2-register-shift",
    unit_id: "c1-u1-hedging-register",
    order_index: 2,
    kind: "writing",
    title: "Register shift: chat message → formal email",
    objective: "Viết lại một tin nhắn thân mật thành email trang trọng, giữ nguyên ý, điều chỉnh mức độ lịch sự.",
    primary_skill: "writing",
    est_minutes: 15,
    content: {
      input: {
        text: "Informal: Hey, can't make it Thursday, something came up. Can we do next week? Sorry!\nFormal: Unfortunately, I will be unable to attend the meeting on Thursday due to an unforeseen commitment. Would it be possible to reschedule for next week? I apologise for any inconvenience.",
      },
      writing_task: {
        prompt: "Rewrite this message as a formal email to a senior colleague: 'Hi! The report's gonna be late, the data came in really late. Probably Monday? Sorry about that.' Then add one sentence that hedges your estimate appropriately.",
        min_words: 50,
        criteria: ["Appropriate formal register", "Meaning preserved", "Appropriate hedging of the new deadline", "Accuracy and concision"],
      },
    },
  },
  {
    id: "c1-u1-l3-precision-editing",
    unit_id: "c1-u1-hedging-register",
    order_index: 3,
    kind: "speaking",
    title: "Nuance in speech: softening disagreement",
    objective: "Phản biện lịch sự trong thảo luận chuyên môn bằng hedging và softeners mà không mất lập trường.",
    primary_skill: "speaking",
    est_minutes: 15,
    content: {
      speaking_prompts: [
        "I take your point, but I'm not entirely convinced that the data support that conclusion.",
        "That's a fair concern; however, I'd argue the benefits are likely to outweigh the risks.",
      ],
      roleplay: { scenario: "A project review where a colleague proposes cutting the testing phase.", tutor_role: "A confident project lead", learner_goal: "Disagree politely, hedge your claim, and propose a compromise." },
      accent_notes: ["'Data': BrE thường /ˈdeɪtə/; AmE dùng cả /ˈdeɪtə/ và /ˈdætə/. 'Data' có thể đi với động từ số nhiều (formal) hoặc số ít (thông dụng)."],
    },
  },
];

const coreVocab: SeedVocab[] = [
  // A1–A2
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l1-ship-sheep", headword: "ship", pos: "n", ipa_bre: "/ʃɪp/", ipa_ame: "/ʃɪp/", meaning_vi: "con tàu", example_en: "I see a big ship.", example_vi: "Tôi thấy một con tàu lớn.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l1-ship-sheep", headword: "sheep", pos: "n", ipa_bre: "/ʃiːp/", ipa_ame: "/ʃiːp/", meaning_vi: "con cừu", example_en: "The sheep is white.", example_vi: "Con cừu màu trắng.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l1-ship-sheep", headword: "live", pos: "v", ipa_bre: "/lɪv/", ipa_ame: "/lɪv/", meaning_vi: "sống", example_en: "I live in a big city.", example_vi: "Tôi sống ở một thành phố lớn.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l1-ship-sheep", headword: "leave", pos: "v", ipa_bre: "/liːv/", ipa_ame: "/liːv/", meaning_vi: "rời đi", example_en: "I leave home at eight.", example_vi: "Tôi rời nhà lúc tám giờ.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l1-ship-sheep", headword: "city", pos: "n", ipa_bre: "/ˈsɪti/", ipa_ame: "/ˈsɪti/", meaning_vi: "thành phố", example_en: "Hanoi is a big city.", example_vi: "Hà Nội là một thành phố lớn.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l2-to-be", headword: "hello", pos: "exclamation", ipa_bre: "/həˈləʊ/", ipa_ame: "/həˈloʊ/", meaning_vi: "xin chào", example_en: "Hello, I'm Lan.", example_vi: "Xin chào, mình là Lan.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l2-to-be", headword: "name", pos: "n", ipa_bre: "/neɪm/", ipa_ame: "/neɪm/", meaning_vi: "tên", example_en: "My name is Minh.", example_vi: "Tên tôi là Minh.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l2-to-be", headword: "meet", pos: "v", ipa_bre: "/miːt/", ipa_ame: "/miːt/", meaning_vi: "gặp", example_en: "Nice to meet you.", example_vi: "Rất vui được gặp bạn.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l2-to-be", headword: "teacher", pos: "n", ipa_bre: "/ˈtiːtʃə(r)/", ipa_ame: "/ˈtiːtʃər/", meaning_vi: "giáo viên", example_en: "Are you a teacher?", example_vi: "Bạn là giáo viên à?", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l2-to-be", headword: "doctor", pos: "n", ipa_bre: "/ˈdɒktə(r)/", ipa_ame: "/ˈdɑːktər/", meaning_vi: "bác sĩ", example_en: "I'm a doctor.", example_vi: "Tôi là bác sĩ.", cefr: "A1", domain: null },
  { unit_id: "a1-u1-introductions", lesson_id: "a1-u1-l3-write-intro", headword: "work", pos: "v", ipa_bre: "/wɜːk/", ipa_ame: "/wɜːrk/", meaning_vi: "làm việc", example_en: "I work in a hospital.", example_vi: "Tôi làm việc ở bệnh viện.", cefr: "A1", domain: null },

  // B1
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l1-past-story", headword: "suddenly", pos: "adv", ipa_bre: "/ˈsʌdənli/", ipa_ame: "/ˈsʌdənli/", meaning_vi: "đột nhiên", example_en: "Suddenly, it started to rain.", example_vi: "Đột nhiên trời bắt đầu mưa.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l1-past-story", headword: "unfortunately", pos: "adv", ipa_bre: "/ʌnˈfɔːtʃənətli/", ipa_ame: "/ʌnˈfɔːrtʃənətli/", meaning_vi: "không may là", example_en: "Unfortunately, I was late for work.", example_vi: "Không may là tôi đi làm muộn.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l1-past-story", headword: "eventually", pos: "adv", ipa_bre: "/ɪˈventʃuəli/", ipa_ame: "/ɪˈventʃuəli/", meaning_vi: "cuối cùng (sau một thời gian)", example_en: "Eventually, my boss laughed.", example_vi: "Cuối cùng sếp tôi cũng bật cười.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l2-linking-phrasal", headword: "run into", pos: "phr v", ipa_bre: null, ipa_ame: null, meaning_vi: "tình cờ gặp; chạy vào", example_en: "I ran into an old friend at the café.", example_vi: "Tôi tình cờ gặp một người bạn cũ ở quán cà phê.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l2-linking-phrasal", headword: "end up", pos: "phr v", ipa_bre: null, ipa_ame: null, meaning_vi: "rốt cuộc thì, cuối cùng lại", example_en: "We ended up talking for an hour.", example_vi: "Rốt cuộc chúng tôi nói chuyện cả tiếng.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l2-linking-phrasal", headword: "give up", pos: "phr v", ipa_bre: null, ipa_ame: null, meaning_vi: "bỏ cuộc, từ bỏ", example_en: "I almost gave up waiting for the bus.", example_vi: "Tôi suýt bỏ cuộc không đợi xe buýt nữa.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l3-write-story", headword: "make a decision", pos: "collocation", ipa_bre: null, ipa_ame: null, meaning_vi: "đưa ra quyết định (không dùng 'do a decision')", example_en: "I had to make a decision quickly.", example_vi: "Tôi phải đưa ra quyết định nhanh.", cefr: "B1", domain: null },
  { unit_id: "b1-u1-telling-stories", lesson_id: "b1-u1-l3-write-story", headword: "journey", pos: "n", ipa_bre: "/ˈdʒɜːni/", ipa_ame: "/ˈdʒɜːrni/", meaning_vi: "chuyến đi, hành trình", example_en: "The journey to work took two hours.", example_vi: "Chuyến đi làm mất hai tiếng.", cefr: "B1", domain: null },

  // B2
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l1-implied-meaning", headword: "evidence", pos: "n", ipa_bre: "/ˈevɪdəns/", ipa_ame: "/ˈevɪdəns/", meaning_vi: "bằng chứng (danh từ không đếm được)", example_en: "The evidence is more mixed than enthusiasts admit.", example_vi: "Bằng chứng phức tạp hơn những gì người ủng hộ thừa nhận.", cefr: "B2", domain: null },
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l1-implied-meaning", headword: "outweigh", pos: "v", ipa_bre: "/ˌaʊtˈweɪ/", ipa_ame: "/ˌaʊtˈweɪ/", meaning_vi: "lớn hơn, quan trọng hơn (về lợi/hại)", example_en: "The advantages outweigh the drawbacks.", example_vi: "Lợi ích lớn hơn bất lợi.", cefr: "B2", domain: null },
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l1-implied-meaning", headword: "drawback", pos: "n", ipa_bre: "/ˈdrɔːbæk/", ipa_ame: "/ˈdrɔːbæk/", meaning_vi: "nhược điểm, bất lợi", example_en: "Isolation is a major drawback of remote work.", example_vi: "Sự cô lập là bất lợi lớn của làm việc từ xa.", cefr: "B2", domain: null },
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l2-paraphrase", headword: "significant", pos: "adj", ipa_bre: "/sɪɡˈnɪfɪkənt/", ipa_ame: "/sɪɡˈnɪfɪkənt/", meaning_vi: "đáng kể, quan trọng", example_en: "There is a significant cost.", example_vi: "Có một chi phí đáng kể.", cefr: "B2", domain: null },
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l2-paraphrase", headword: "flexible", pos: "adj", ipa_bre: "/ˈfleksəbl/", ipa_ame: "/ˈfleksəbl/", meaning_vi: "linh hoạt", example_en: "Flexible arrangements are here to stay.", example_vi: "Các hình thức làm việc linh hoạt sẽ còn tồn tại lâu dài.", cefr: "B2", domain: null },
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l3-argument-paragraph", headword: "isolation", pos: "n", ipa_bre: "/ˌaɪsəˈleɪʃn/", ipa_ame: "/ˌaɪsəˈleɪʃn/", meaning_vi: "sự cô lập", example_en: "Some workers struggle with isolation.", example_vi: "Một số người lao động gặp khó khăn với sự cô lập.", cefr: "B2", domain: null },
  { unit_id: "b2-u1-making-an-argument", lesson_id: "b2-u1-l3-argument-paragraph", headword: "however", pos: "adv", ipa_bre: "/haʊˈevə(r)/", ipa_ame: "/haʊˈevər/", meaning_vi: "tuy nhiên", example_en: "However, the evidence is mixed.", example_vi: "Tuy nhiên, bằng chứng còn trái chiều.", cefr: "B2", domain: null },

  // C1–C2
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l1-hedging", headword: "arguably", pos: "adv", ipa_bre: "/ˈɑːɡjuəbli/", ipa_ame: "/ˈɑːrɡjuəbli/", meaning_vi: "có thể cho rằng (rào đón nhẹ)", example_en: "It is arguably the most important factor.", example_vi: "Có thể cho rằng đây là yếu tố quan trọng nhất.", cefr: "C1", domain: null },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l1-hedging", headword: "tentative", pos: "adj", ipa_bre: "/ˈtentətɪv/", ipa_ame: "/ˈtentətɪv/", meaning_vi: "dè dặt, tạm thời (chưa chắc chắn)", example_en: "A tentative conclusion can be drawn.", example_vi: "Có thể rút ra một kết luận dè dặt.", cefr: "C1", domain: null },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l1-hedging", headword: "plausible", pos: "adj", ipa_bre: "/ˈplɔːzəbl/", ipa_ame: "/ˈplɔːzəbl/", meaning_vi: "hợp lý, có vẻ đúng", example_en: "It seems plausible that fatigue plays a role.", example_vi: "Có vẻ hợp lý khi cho rằng sự mệt mỏi đóng vai trò.", cefr: "C1", domain: null },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l1-hedging", headword: "implication", pos: "n", ipa_bre: "/ˌɪmplɪˈkeɪʃn/", ipa_ame: "/ˌɪmplɪˈkeɪʃn/", meaning_vi: "hàm ý, hệ quả", example_en: "A tentative implication is that limits help.", example_vi: "Một hàm ý dè dặt là giới hạn thời gian có ích.", cefr: "C1", domain: null },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l2-register-shift", headword: "nuance", pos: "n", ipa_bre: "/ˈnjuːɑːns/", ipa_ame: "/ˈnuːɑːns/", meaning_vi: "sắc thái", example_en: "Register is about nuance, not just vocabulary.", example_vi: "Văn phong là chuyện sắc thái, không chỉ là từ vựng.", cefr: "C1", domain: null },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l2-register-shift", headword: "unforeseen", pos: "adj", ipa_bre: "/ˌʌnfɔːˈsiːn/", ipa_ame: "/ˌʌnfɔːrˈsiːn/", meaning_vi: "không lường trước", example_en: "Due to an unforeseen commitment, I cannot attend.", example_vi: "Do một việc không lường trước, tôi không thể tham dự.", cefr: "C1", domain: null },

  // Optional domain track (shown only when the learner enables "medical")
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l1-hedging", headword: "consistent with", pos: "phrase", ipa_bre: null, ipa_ame: null, meaning_vi: "phù hợp với (rào đón trong báo cáo y khoa)", example_en: "The findings are consistent with early pneumonia.", example_vi: "Các dấu hiệu phù hợp với viêm phổi giai đoạn sớm.", cefr: "C1", domain: "medical" },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l1-hedging", headword: "suggestive of", pos: "phrase", ipa_bre: null, ipa_ame: null, meaning_vi: "gợi ý đến (mức chắc chắn thấp hơn 'consistent with')", example_en: "The pattern is suggestive of a benign process.", example_vi: "Hình ảnh gợi ý đến một quá trình lành tính.", cefr: "C1", domain: "medical" },
  { unit_id: "c1-u1-hedging-register", lesson_id: "c1-u1-l2-register-shift", headword: "unremarkable", pos: "adj", ipa_bre: "/ˌʌnrɪˈmɑːkəbl/", ipa_ame: "/ˌʌnrɪˈmɑːrkəbl/", meaning_vi: "không có gì bất thường (trong báo cáo)", example_en: "The remainder of the examination is unremarkable.", example_vi: "Phần còn lại của khảo sát không có gì bất thường.", cefr: "C1", domain: "medical" },
];

export const units: SeedUnit[] = [...soundUnits, ...coreUnits, ...radiologyUnits];
export const lessons: SeedLesson[] = [...soundLessons, ...coreLessons, ...radiologyLessons];
export const vocab: SeedVocab[] = [...coreVocab, ...radiologyVocab];
