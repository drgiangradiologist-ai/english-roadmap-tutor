/**
 * Sound system module (A1–A2): the 44 sounds of English (BrE model used by Oxford Learner's
 * Dictionaries, with AmE notes), word stress, final sounds and linking, and a listening lesson.
 * Example-word transcriptions follow Oxford conventions but were not compared word by word;
 * the lessons say so.
 */
import { STAGE_CONFIG } from "../lib/curriculum/levels";
import type { IpaSound } from "../lib/curriculum/types";
import type { SeedLesson, SeedUnit } from "./seed-data";

export const SOUND_UNIT = "a1-u0-sound-system";

const UNVERIFIED_NOTE = "IPA của từ ví dụ viết theo quy ước Oxford, chưa đối chiếu từng từ với từ điển.";

export const MONOPHTHONGS: IpaSound[] = [
  { symbol: "iː", group: "long_vowel", example: "see", example_ipa: "/siː/", tip_vi: "Dài, kéo môi sang hai bên như cười." },
  { symbol: "ɪ", group: "short_vowel", example: "sit", example_ipa: "/sɪt/", tip_vi: "Ngắn, thả lỏng, không kéo môi. Không phải 'i' tiếng Việt." },
  { symbol: "e", group: "short_vowel", example: "bed", example_ipa: "/bed/", tip_vi: "Gần 'e' tiếng Việt, miệng mở vừa." },
  { symbol: "æ", group: "short_vowel", example: "cat", example_ipa: "/kæt/", tip_vi: "Mở miệng rộng, giữa 'a' và 'e'." },
  { symbol: "ɑː", group: "long_vowel", example: "father", example_ipa: "/ˈfɑːðə(r)/", tip_vi: "'a' dài, lưỡi hạ thấp, miệng mở to.", ame: "AmE: /ˈfɑːðər/." },
  { symbol: "ɒ", group: "short_vowel", example: "hot", example_ipa: "/hɒt/", tip_vi: "BrE: 'o' ngắn, môi hơi tròn.", ame: "AmE không có /ɒ/: hot = /hɑːt/." },
  { symbol: "ɔː", group: "long_vowel", example: "saw", example_ipa: "/sɔː/", tip_vi: "'o' dài, môi tròn." },
  { symbol: "ʊ", group: "short_vowel", example: "book", example_ipa: "/bʊk/", tip_vi: "'u' ngắn, môi tròn nhẹ, thả lỏng." },
  { symbol: "uː", group: "long_vowel", example: "food", example_ipa: "/fuːd/", tip_vi: "'u' dài, môi tròn và chu ra." },
  { symbol: "ʌ", group: "short_vowel", example: "cup", example_ipa: "/kʌp/", tip_vi: "Gần 'ă' tiếng Việt, ngắn." },
  { symbol: "ɜː", group: "long_vowel", example: "bird", example_ipa: "/bɜːd/", tip_vi: "Giống 'ơ' kéo dài.", ame: "AmE có âm r: /bɜːrd/." },
  { symbol: "ə", group: "short_vowel", example: "about", example_ipa: "/əˈbaʊt/", tip_vi: "Âm 'ơ' rất nhẹ, chỉ ở âm tiết không nhấn. Âm phổ biến nhất tiếng Anh." },
];

export const DIPHTHONGS: IpaSound[] = [
  { symbol: "eɪ", group: "diphthong", example: "day", example_ipa: "/deɪ/", tip_vi: "Trượt từ 'e' sang 'i': 'ây'." },
  { symbol: "aɪ", group: "diphthong", example: "my", example_ipa: "/maɪ/", tip_vi: "Trượt 'a' → 'i': 'ai'." },
  { symbol: "ɔɪ", group: "diphthong", example: "boy", example_ipa: "/bɔɪ/", tip_vi: "'o' → 'i': 'oi'." },
  { symbol: "əʊ", group: "diphthong", example: "go", example_ipa: "/ɡəʊ/", tip_vi: "BrE: 'ơ' → 'u'. Đừng đọc thành 'ô' phẳng.", ame: "AmE: /oʊ/, go = /ɡoʊ/." },
  { symbol: "aʊ", group: "diphthong", example: "now", example_ipa: "/naʊ/", tip_vi: "'a' → 'u': 'ao'." },
  { symbol: "ɪə", group: "diphthong", example: "near", example_ipa: "/nɪə(r)/", tip_vi: "BrE: 'i' → 'ơ': 'ia'.", ame: "AmE: /nɪr/, có âm r." },
  { symbol: "eə", group: "diphthong", example: "hair", example_ipa: "/heə(r)/", tip_vi: "BrE: 'e' → 'ơ'.", ame: "AmE: /her/." },
  { symbol: "ʊə", group: "diphthong", example: "pure", example_ipa: "/pjʊə(r)/", tip_vi: "BrE: 'u' → 'ơ'. Nhiều người Anh nay đọc /ɔː/.", ame: "AmE: /pjʊr/." },
];

export const CONSONANTS: IpaSound[] = [
  { symbol: "p", group: "consonant", example: "pen", example_ipa: "/pen/", tip_vi: "Bật hơi mạnh ở đầu từ (đặt tay trước miệng thấy luồng hơi)." },
  { symbol: "b", group: "consonant", example: "bad", example_ipa: "/bæd/", tip_vi: "Như 'b' tiếng Việt nhưng không bật hơi." },
  { symbol: "t", group: "consonant", example: "tea", example_ipa: "/tiː/", tip_vi: "Bật hơi; khác 't' tiếng Việt (không bật hơi).", ame: "AmE: giữa hai nguyên âm thường thành âm vỗ: city ≈ 'xi-đi'." },
  { symbol: "d", group: "consonant", example: "did", example_ipa: "/dɪd/", tip_vi: "Đầu lưỡi chạm lợi trên, không phải 'đ' tiếng Việt." },
  { symbol: "k", group: "consonant", example: "cat", example_ipa: "/kæt/", tip_vi: "Bật hơi ở đầu từ." },
  { symbol: "ɡ", group: "consonant", example: "get", example_ipa: "/ɡet/", tip_vi: "Như 'g' trong 'gà'." },
  { symbol: "f", group: "consonant", example: "fall", example_ipa: "/fɔːl/", tip_vi: "Răng trên chạm môi dưới, thổi hơi." },
  { symbol: "v", group: "consonant", example: "van", example_ipa: "/væn/", tip_vi: "Như /f/ nhưng rung cổ. Ở cuối từ (live, five) đừng bỏ." },
  { symbol: "θ", group: "consonant", example: "think", example_ipa: "/θɪŋk/", tip_vi: "Đầu lưỡi giữa hai răng, thổi hơi, không rung. Không đọc thành 't' hay 's'." },
  { symbol: "ð", group: "consonant", example: "this", example_ipa: "/ðɪs/", tip_vi: "Như /θ/ nhưng rung cổ. Không đọc thành 'd' hay 'z'." },
  { symbol: "s", group: "consonant", example: "see", example_ipa: "/siː/", tip_vi: "Như 'x' tiếng Việt. Ở cuối từ phải giữ (bus, works)." },
  { symbol: "z", group: "consonant", example: "zoo", example_ipa: "/zuː/", tip_vi: "Như /s/ nhưng rung cổ (đuôi -s sau âm hữu thanh: dogs /dɒɡz/)." },
  { symbol: "ʃ", group: "consonant", example: "she", example_ipa: "/ʃiː/", tip_vi: "Môi chu ra, như 's' nặng tiếng Việt." },
  { symbol: "ʒ", group: "consonant", example: "vision", example_ipa: "/ˈvɪʒn/", tip_vi: "Như /ʃ/ nhưng rung cổ (measure, usual)." },
  { symbol: "h", group: "consonant", example: "hat", example_ipa: "/hæt/", tip_vi: "Chỉ là hơi thở nhẹ, nhẹ hơn 'h' tiếng Việt." },
  { symbol: "tʃ", group: "consonant", example: "chin", example_ipa: "/tʃɪn/", tip_vi: "'ch' bật hơi, môi chu ra." },
  { symbol: "dʒ", group: "consonant", example: "June", example_ipa: "/dʒuːn/", tip_vi: "Như /tʃ/ nhưng rung cổ (job, large)." },
  { symbol: "m", group: "consonant", example: "man", example_ipa: "/mæn/", tip_vi: "Như 'm' tiếng Việt; ở cuối từ phải ngậm môi." },
  { symbol: "n", group: "consonant", example: "no", example_ipa: "/nəʊ/", tip_vi: "Như 'n' tiếng Việt.", ame: "AmE: no = /noʊ/." },
  { symbol: "ŋ", group: "consonant", example: "sing", example_ipa: "/sɪŋ/", tip_vi: "Như 'ng'; không thêm /ɡ/ sau." },
  { symbol: "l", group: "consonant", example: "leg", example_ipa: "/leɡ/", tip_vi: "Đầu lưỡi chạm lợi. Ở cuối từ (feel, school) vẫn phải có, không bỏ." },
  { symbol: "r", group: "consonant", example: "red", example_ipa: "/red/", tip_vi: "Lưỡi cong lên, không chạm vòm miệng, không rung như 'r' tiếng Việt.", ame: "AmE đọc cả r sau nguyên âm (car /kɑːr/); BrE thì không." },
  { symbol: "j", group: "consonant", example: "yes", example_ipa: "/jes/", tip_vi: "Như 'd' miền Nam / 'y' trong 'yêu'." },
  { symbol: "w", group: "consonant", example: "wet", example_ipa: "/wet/", tip_vi: "Môi tròn rồi mở nhanh, như 'qu' trong 'quê'." },
];

export const soundUnits: SeedUnit[] = [
  {
    id: SOUND_UNIT,
    stage: "A1_A2",
    order_index: 0,
    title: "The sounds of English (IPA)",
    title_vi: "Âm tiếng Anh và bảng IPA",
    description: "Đủ 44 âm (12 nguyên âm đơn, 8 nguyên âm đôi, 24 phụ âm), trọng âm từ, âm cuối và nối âm, nghe rồi chọn từ.",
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
    title: "12 single vowels",
    objective: "Nhận ra 12 nguyên âm đơn, đặc biệt phân biệt âm ngắn và âm dài.",
    primary_skill: "listening",
    est_minutes: 15,
    content: {
      ipa_chart: MONOPHTHONGS,
      listen_choose: [
        { audio_text: "sheep", options: ["ship", "sheep"], answer_index: 1, ipa: ["/ʃɪp/", "/ʃiːp/"] },
        { audio_text: "full", options: ["full", "fool"], answer_index: 0, ipa: ["/fʊl/", "/fuːl/"] },
        { audio_text: "cut", options: ["cat", "cut"], answer_index: 1, ipa: ["/kæt/", "/kʌt/"] },
        { audio_text: "bed", options: ["bad", "bed"], answer_index: 1, ipa: ["/bæd/", "/bed/"] },
        { audio_text: "hurt", options: ["heart", "hurt"], answer_index: 1, ipa: ["/hɑːt/", "/hɜːt/"] },
      ],
      speaking_prompts: ["See, sit, bed, cat.", "Food, book, cup, bird."],
      accent_notes: ["AmE không có /ɒ/: hot, got, doctor dùng /ɑː/.", UNVERIFIED_NOTE],
    },
  },
  {
    id: "a1-u0-l2-diphthongs",
    unit_id: SOUND_UNIT,
    order_index: 2,
    kind: "ipa",
    title: "8 diphthongs",
    objective: "Phát âm 8 nguyên âm đôi bằng cách trượt rõ từ âm đầu sang âm sau.",
    primary_skill: "listening",
    est_minutes: 12,
    content: {
      ipa_chart: DIPHTHONGS,
      listen_choose: [
        { audio_text: "boy", options: ["buy", "boy"], answer_index: 1, ipa: ["/baɪ/", "/bɔɪ/"] },
        { audio_text: "late", options: ["late", "let"], answer_index: 0, ipa: ["/leɪt/", "/let/"] },
        { audio_text: "coat", options: ["caught", "coat"], answer_index: 1, ipa: ["/kɔːt/", "/kəʊt/"] },
        { audio_text: "town", options: ["tone", "town"], answer_index: 1, ipa: ["/təʊn/", "/taʊn/"] },
      ],
      speaking_prompts: ["My day was fine.", "I go home now."],
      accent_notes: ["/əʊ/ (BrE) = /oʊ/ (AmE): go, no, home, phone.", "BrE /ɪə eə ʊə/ ở AmE thành /ɪr er ʊr/: near, hair, pure.", UNVERIFIED_NOTE],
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
      accent_notes: ["AmE đọc /r/ sau nguyên âm (car, doctor), BrE thì không.", UNVERIFIED_NOTE],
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
        { rule: "Ký hiệu trọng âm", explanation_vi: "Dấu ˈ đặt TRƯỚC âm tiết nhấn chính, ˌ trước âm tiết nhấn phụ. Âm tiết không nhấn thường là /ə/.", examples: ["doctor /ˈdɒktə(r)/ → DOC-tor", "hospital /ˈhɒspɪtl/ → HOS-pi-tal", "radiology /ˌreɪdiˈɒlədʒi/ → ra-di-O-lo-gy"] },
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
      accent_notes: ["Một số từ khác trọng âm giữa BrE và AmE: address (BrE a-DDRESS, AmE thường A-ddress khi là danh từ).", UNVERIFIED_NOTE],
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
        { rule: "Đừng nuốt âm cuối", explanation_vi: "Người Việt hay bỏ âm cuối vì tiếng Việt kết thúc âm tiết nhẹ. Trong tiếng Anh, âm cuối phân biệt nghĩa: rice/rise, white/wide, bag/back.", examples: ["price /praɪs/ – prize /praɪz/", "white /waɪt/ – wide /waɪd/", "back /bæk/ – bag /bæɡ/"] },
        { rule: "Đuôi -s và -ed", explanation_vi: "-s: /s/ sau âm vô thanh (works), /z/ sau âm hữu thanh (lives), /ɪz/ sau s, z, ʃ, tʃ, dʒ (watches). -ed: /t/ (worked), /d/ (lived), /ɪd/ sau t, d (wanted).", examples: ["works /wɜːks/, lives /lɪvz/, watches /ˈwɒtʃɪz/", "worked /wɜːkt/, lived /lɪvd/, wanted /ˈwɒntɪd/"] },
        { rule: "Nối âm", explanation_vi: "Phụ âm cuối + nguyên âm đầu từ sau → đọc liền: 'turn it off' nghe như 'tur-ni-toff'.", examples: ["an apple → a-napple", "look at it → loo-ka-tit"] },
      ],
      listen_choose: [
        { audio_text: "wide", options: ["white", "wide"], answer_index: 1, ipa: ["/waɪt/", "/waɪd/"] },
        { audio_text: "back", options: ["back", "bag"], answer_index: 0, ipa: ["/bæk/", "/bæɡ/"] },
        { audio_text: "prize", options: ["price", "prize"], answer_index: 1, ipa: ["/praɪs/", "/praɪz/"] },
      ],
      dictation: ["She works in a big hospital.", "I need an X-ray.", "He lived in Hanoi."],
      speaking_prompts: ["Turn it off.", "Pick it up.", "She works in a big hospital."],
      accent_notes: ["AmE: 'get it' thường nghe như 'ge-dit' (âm /t/ vỗ).", UNVERIFIED_NOTE],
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
      accent_notes: ["Fourteen /ˌfɔːˈtiːn/ nhấn âm sau, forty /ˈfɔːti/ nhấn âm đầu: dựa vào trọng âm để nghe đúng số.", UNVERIFIED_NOTE],
    },
  },
];
