/**
 * Sound system unit (A1–A2) of the roadmap: the 41 sounds of General American, word stress, final sounds
 * and linking, and a listening lesson. The charts come from the pronunciation module, so both places teach
 * the same model; RP appears only as a note. Sounds are never respelled with Vietnamese letters.
 * `npm run ipa:check` also compares this unit with the CMU dictionary.
 */
import { STAGE_CONFIG } from "../lib/curriculum/levels";
import type { IpaSound } from "../lib/curriculum/types";
import type { PronSound } from "../lib/pronunciation/types";
import { sounds } from "./pronunciation/sounds";
import type { SeedLesson, SeedUnit } from "./seed-data";

export const SOUND_UNIT = "a1-u0-sound-system";

const IPA_NOTE = "IPA theo giọng Mỹ (General American), đã so từng từ với từ điển phát âm CMU. Phần ghi RP (giọng Anh) chưa được đối chiếu.";

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const group = (s: PronSound): IpaSound["group"] => (s.kind === "vowel" ? (s.symbol.endsWith("ː") ? "long_vowel" : "short_vowel") : s.kind === "r-vowel" ? "r_vowel" : s.kind);
const chart = (...kinds: PronSound["kind"][]): IpaSound[] =>
  sounds
    .filter((s) => kinds.includes(s.kind))
    .map((s) => ({
      symbol: s.symbol,
      group: group(s),
      example: s.example.word_or_phrase,
      example_ipa: s.example.ipa_ga,
      tip_vi: `Môi: ${lowerFirst(s.articulation.lips)}\nLưỡi: ${lowerFirst(s.articulation.tongue)}\nHơi: ${lowerFirst(s.articulation.airflow)}\nDễ sai: ${lowerFirst(s.example.vn_pitfall)}`,
      ...(s.example.ipa_rp_note ? { rp: s.example.ipa_rp_note } : {}),
    }));

/** 10 vowels and 2 r-coloured vowels. */
export const VOWELS = chart("vowel", "r-vowel");
export const DIPHTHONGS = chart("diphthong");
export const CONSONANTS = chart("consonant");

export const soundUnits: SeedUnit[] = [
  {
    id: SOUND_UNIT,
    stage: "A1_A2",
    order_index: 0,
    title: "The sounds of English (IPA)",
    title_vi: "Âm tiếng Anh và bảng IPA",
    description: "Đủ 41 âm của giọng Mỹ (12 nguyên âm, 5 nguyên âm đôi, 24 phụ âm), trọng âm từ, âm cuối và nối âm, nghe rồi chọn từ.",
    skill_weights: STAGE_CONFIG.A1_A2.weights,
    domain: null,
  },
];

export const soundLessons: SeedLesson[] = [
  {
    id: "a1-u0-l1-vowels",
    unit_id: SOUND_UNIT,
    order_index: 1,
    kind: "ipa",
    title: "12 vowels",
    objective: "Nhận ra 12 nguyên âm của giọng Mỹ, đặc biệt phân biệt âm căng và âm lỏng (sheep, ship).",
    primary_skill: "listening",
    est_minutes: 15,
    content: {
      ipa_chart: VOWELS,
      listen_choose: [
        { audio_text: "sheep", options: ["ship", "sheep"], answer_index: 1, ipa: ["/ʃɪp/", "/ʃiːp/"] },
        { audio_text: "full", options: ["full", "fool"], answer_index: 0, ipa: ["/fʊl/", "/fuːl/"] },
        { audio_text: "cut", options: ["cat", "cut"], answer_index: 1, ipa: ["/kæt/", "/kʌt/"] },
        { audio_text: "bed", options: ["bad", "bed"], answer_index: 1, ipa: ["/bæd/", "/bed/"] },
        { audio_text: "hurt", options: ["heart", "hurt"], answer_index: 1, ipa: ["/hɑːrt/", "/hɜːrt/"] },
      ],
      speaking_prompts: ["See, sit, bed, cat.", "Food, book, cup, bird."],
      accent_notes: ["/iː/ và /ɪ/ khác nhau ở vị trí lưỡi và độ căng, không chỉ ở độ dài.", "Giọng Anh RP dùng thêm /ɒ/ trong hot, got, doctor; giọng Mỹ dùng /ɑː/.", IPA_NOTE],
    },
  },
  {
    id: "a1-u0-l2-diphthongs",
    unit_id: SOUND_UNIT,
    order_index: 2,
    kind: "ipa",
    title: "5 diphthongs",
    objective: "Phát âm 5 nguyên âm đôi bằng cách trượt rõ từ âm đầu sang âm sau.",
    primary_skill: "listening",
    est_minutes: 12,
    content: {
      ipa_chart: DIPHTHONGS,
      listen_choose: [
        { audio_text: "boy", options: ["buy", "boy"], answer_index: 1, ipa: ["/baɪ/", "/bɔɪ/"] },
        { audio_text: "late", options: ["late", "let"], answer_index: 0, ipa: ["/leɪt/", "/let/"] },
        { audio_text: "coat", options: ["caught", "coat"], answer_index: 1, ipa: ["/kɔːt/", "/koʊt/"] },
        { audio_text: "town", options: ["tone", "town"], answer_index: 1, ipa: ["/toʊn/", "/taʊn/"] },
      ],
      speaking_prompts: ["My day was fine.", "I go home now."],
      accent_notes: ["RP đọc /əʊ/ ở chỗ giọng Mỹ đọc /oʊ/: go, no, home, phone.", "Trong near, hair, pure, giọng Mỹ có /r/: /nɪr/, /her/, /pjʊr/. RP không đọc /r/ ở đây, nên bảng âm RP có thêm các âm /ɪə eə ʊə/ và tổng số là 44.", IPA_NOTE],
    },
  },
  {
    id: "a1-u0-l3-consonants",
    unit_id: SOUND_UNIT,
    order_index: 3,
    kind: "ipa",
    title: "24 consonants",
    objective: "Phát âm 24 phụ âm, chú ý /θ ð/, /ʃ/–/s/, /r/–/l/ và âm bật hơi.",
    primary_skill: "speaking",
    est_minutes: 18,
    content: {
      ipa_chart: CONSONANTS,
      listen_choose: [
        { audio_text: "think", options: ["sink", "think"], answer_index: 1, ipa: ["/sɪŋk/", "/θɪŋk/"] },
        { audio_text: "three", options: ["tree", "three"], answer_index: 1, ipa: ["/triː/", "/θriː/"] },
        { audio_text: "she", options: ["see", "she"], answer_index: 1, ipa: ["/siː/", "/ʃiː/"] },
        { audio_text: "right", options: ["light", "right"], answer_index: 1, ipa: ["/laɪt/", "/raɪt/"] },
        { audio_text: "very", options: ["berry", "very"], answer_index: 1, ipa: ["/ˈberi/", "/ˈveri/"] },
      ],
      speaking_prompts: ["I think this is the right answer.", "She sees three trees."],
      accent_notes: ["Giọng Mỹ đọc /r/ sau nguyên âm (car, doctor). RP chỉ đọc /r/ này khi từ sau bắt đầu bằng nguyên âm.", IPA_NOTE],
    },
  },
  {
    id: "a1-u0-l4-word-stress",
    unit_id: SOUND_UNIT,
    order_index: 4,
    kind: "ipa",
    title: "Word stress",
    objective: "Nghe và đánh dấu được âm tiết nhấn; biết ký hiệu ˈ (nhấn chính) và ˌ (nhấn phụ).",
    primary_skill: "listening",
    est_minutes: 12,
    content: {
      grammar_points: [
        { rule: "Ký hiệu trọng âm", explanation_vi: "Dấu ˈ đặt TRƯỚC âm tiết nhấn chính, ˌ trước âm tiết nhấn phụ. Âm tiết không nhấn ngắn và nhẹ, thường là /ə/. Trọng âm là độ dài và cao độ, không phải thanh điệu cố định.", examples: ["doctor /ˈdɑːktər/ → DOC-tor", "hospital /ˈhɑːspɪtl/ → HOS-pi-tal", "radiology /ˌreɪdiˈɑːlədʒi/ → ra-di-O-lo-gy"] },
        { rule: "Đuôi từ quyết định trọng âm", explanation_vi: "-tion, -sion, -ic, -ical, -ity, -logy, -graphy: nhấn ngay trước đuôi.", examples: ["information → in-for-MA-tion", "photography → pho-TO-gra-phy", "electricity → e-lec-TRI-ci-ty"] },
        { rule: "Từ hai âm tiết", explanation_vi: "Nhiều danh từ nhấn âm 1 (TEACH-er, PA-tient); nhiều động từ nhấn âm 2 (be-GIN, ex-PLAIN).", examples: ["a REcord (n) / to reCORD (v)", "a PREsent (n) / to preSENT (v)"] },
      ],
      listen_choose: [
        { audio_text: "photograph", options: ["PHO-to-graph", "pho-TO-graph"], answer_index: 0 },
        { audio_text: "photography", options: ["PHO-to-gra-phy", "pho-TO-gra-phy"], answer_index: 1 },
        { audio_text: "hospital", options: ["HOS-pi-tal", "hos-PI-tal"], answer_index: 0 },
        { audio_text: "diagnosis", options: ["DI-ag-no-sis", "di-ag-NO-sis"], answer_index: 1 },
        { audio_text: "banana", options: ["BA-na-na", "ba-NA-na"], answer_index: 1 },
      ],
      speaking_prompts: ["Photograph, photography, photographer.", "The doctor is in the hospital."],
      accent_notes: ["Một số từ khác trọng âm giữa giọng Mỹ và RP: address (khi là danh từ, giọng Mỹ thường nhấn A-ddress, RP nhấn a-DDRESS).", IPA_NOTE],
    },
  },
  {
    id: "a1-u0-l5-final-sounds-linking",
    unit_id: SOUND_UNIT,
    order_index: 5,
    kind: "ipa",
    title: "Final sounds and linking",
    objective: "Giữ âm cuối (/s/, /t/, /d/, /k/, /v/, /l/) và nối âm cuối với nguyên âm đầu từ sau.",
    primary_skill: "speaking",
    est_minutes: 15,
    content: {
      input: { text: "Turn‿it‿off. Pick‿it‿up. I‿need‿an‿X-ray. She works‿in‿a big hospital.", translation_vi: "Tắt nó đi. Nhặt nó lên. Tôi cần chụp X-quang. Cô ấy làm việc ở một bệnh viện lớn.", context: "Dấu ‿ đánh dấu chỗ nối âm: phụ âm cuối nối sang nguyên âm đầu từ sau." },
      grammar_points: [
        { rule: "Đừng nuốt âm cuối", explanation_vi: "Âm cuối tiếng Việt chỉ chặn hơi, không có /s z f v/ hay cụm phụ âm, nên người Việt hay bỏ các âm này. Trong tiếng Anh, âm cuối phân biệt nghĩa. Nguyên âm trước âm cuối hữu thanh dài hơn: bag dài hơn back.", examples: ["price /praɪs/ – prize /praɪz/", "white /waɪt/ – wide /waɪd/", "back /bæk/ – bag /bæɡ/"] },
        { rule: "Đuôi -s và -ed", explanation_vi: "-s: /s/ sau âm vô thanh (works), /z/ sau âm hữu thanh (lives), /ɪz/ sau /s z ʃ ʒ tʃ dʒ/ (watches). -ed: /t/ (worked), /d/ (lived), chỉ /ɪd/ sau /t d/ (wanted).", examples: ["works /wɜːrks/, lives /lɪvz/, watches /ˈwɑːtʃɪz/", "worked /wɜːrkt/, lived /lɪvd/, needed /ˈniːdɪd/"] },
        { rule: "Nối âm", explanation_vi: "Phụ âm cuối của từ trước chuyển sang đầu từ sau khi từ sau bắt đầu bằng nguyên âm. Không ngắt hơi ở chỗ có dấu ‿. Chính tả không đổi.", examples: ["an‿apple [ən‿ˈæpl]", "look‿at‿it [ˈlʊk‿əɾ‿ɪt]", "turn‿it‿off [ˌtɜːrn‿ɪɾ‿ˈɔːf]"] },
      ],
      listen_choose: [
        { audio_text: "wide", options: ["white", "wide"], answer_index: 1, ipa: ["/waɪt/", "/waɪd/"] },
        { audio_text: "back", options: ["back", "bag"], answer_index: 0, ipa: ["/bæk/", "/bæɡ/"] },
        { audio_text: "prize", options: ["price", "prize"], answer_index: 1, ipa: ["/praɪs/", "/praɪz/"] },
      ],
      dictation: ["She works in a big hospital.", "I need an X-ray.", "He lived in Hanoi."],
      speaking_prompts: ["Turn it off.", "Pick it up.", "She works in a big hospital."],
      accent_notes: ["Trong giọng Mỹ, /t/ giữa hai nguyên âm thường thành âm vỗ [ɾ]: get it [ˈɡeɾ‿ɪt]. Nói /t/ rõ vẫn đúng.", IPA_NOTE],
    },
  },
  {
    id: "a1-u0-l6-listening-reception",
    unit_id: SOUND_UNIT,
    order_index: 6,
    kind: "listening",
    title: "Listening: at the hospital reception",
    objective: "Nghe hiểu ý chính và thông tin cụ thể (tên, giờ, phòng) trong hội thoại ngắn.",
    primary_skill: "listening",
    est_minutes: 12,
    content: {
      input: {
        text: "A: Good morning. Can I help you?\nB: Yes, I have an appointment for an ultrasound at nine thirty.\nA: What's your name, please?\nB: Lan Nguyen. N-G-U-Y-E-N.\nA: Thank you. Please go to room fourteen on the second floor.\nB: Do I need to drink water first?\nA: Yes, please drink one litre of water before the scan.",
        translation_vi: "A: Chào buổi sáng. Tôi giúp gì được ạ?\nB: Vâng, tôi có lịch siêu âm lúc 9 giờ 30.\nA: Xin cho biết tên?\nB: Lan Nguyễn. N-G-U-Y-E-N.\nA: Cảm ơn. Mời chị lên phòng 14, tầng hai.\nB: Tôi có cần uống nước trước không?\nA: Có, chị uống một lít nước trước khi siêu âm nhé.",
        context: "Hội thoại hư cấu. Nghe trước, chưa xem lời thoại.",
      },
      comprehension: [
        { question: "What time is the appointment?", options: ["9:13", "9:30", "10:30"], answer_index: 1 },
        { question: "Which room?", options: ["40", "14", "4"], answer_index: 1 },
        { question: "What must she do before the scan?", options: ["eat breakfast", "drink water", "take a tablet"], answer_index: 1 },
      ],
      dictation: ["Please go to room fourteen.", "I have an appointment at nine thirty."],
      accent_notes: ["Số 14, fourteen /ˌfɔːrˈtiːn/, nhấn âm tiết sau và /t/ bật hơi. Số 40, forty /ˈfɔːrti/, nhấn âm tiết đầu và /t/ thường vỗ [ɾ].", IPA_NOTE],
    },
  },
];
