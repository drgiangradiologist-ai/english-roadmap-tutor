import type { PronLesson } from "@/lib/pronunciation/types";
import { ex, pair } from "./build";
import * as src from "./sources";

/** Tier 3: codas and word stress. */
export const wordLessons: PronLesson[] = [
  {
    id: "p-final-codas",
    intro_vi: "Đây là chỗ người Việt mất điểm dễ hiểu nhiều nhất. Âm cuối có thể rất nhẹ, nhưng không được mất.",
    sounds: ["p", "b", "t", "d", "k", "ɡ", "s", "z"],
    rules: [
      { title: "Độ dài nguyên âm báo trước âm cuối", detail_vi: "Nguyên âm dài hơn rõ trước phụ âm hữu thanh (bag, prize) và ngắn hơn trước phụ âm vô thanh (back, price). Đây là dấu hiệu chính để người nghe phân biệt." },
      { title: "Âm tắc cuối: chặn là đủ", detail_vi: "/p t k b d ɡ/ cuối câu thường chỉ chặn hơi mà không bật ra. Lưỡi hoặc môi vẫn phải vào đúng vị trí. Đừng thêm nguyên âm vào sau." },
      { title: "Âm xát cuối: phải nghe thấy hơi", detail_vi: "/s z f v θ ʃ/ không thể chặn, nên luôn có tiếng xát. Bỏ âm này là mất cả thông tin ngữ pháp: số nhiều, sở hữu, ngôi thứ ba." },
    ],
    registers: { clear_vi: "Nơi ồn hoặc khi đọc tên, số: bật nhẹ âm tắc cuối (back, bag) để người nghe chắc chắn.", natural_vi: "Khi trò chuyện: chặn hơi mà không bật. Trước nguyên âm thì nối sang từ sau, không chặn." },
    examples: [
      ex({ id: "coda-bag", word_or_phrase: "bag", ipa_ga: "/bæɡ/", stress_or_linking_mark: "bag", vn_pitfall: "Đọc nguyên âm ngắn và âm cuối vô thanh nên thành back.", context_note: "Kéo dài nguyên âm, rồi chặn nhẹ.", meaning_vi: "cái túi" }),
      ex({ id: "coda-five", word_or_phrase: "five", ipa_ga: "/faɪv/", stress_or_linking_mark: "five", vn_pitfall: "Bỏ /v/, hoặc khép hai môi thành âm tắc.", context_note: "Răng trên phải chạm môi dưới ở cuối từ.", meaning_vi: "số năm" }),
      ex({ id: "coda-asked", word_or_phrase: "asked", ipa_ga: "/æskt/", ipa_ga_natural: "[æst]", ipa_rp_note: "/ɑːskt/", stress_or_linking_mark: "as(k)ed", vn_pitfall: "Đọc thành hai âm tiết, hoặc bỏ cả cụm cuối.", context_note: "Có thể nuốt /k/, nhưng giữ /st/ để còn dấu hiệu quá khứ.", meaning_vi: "đã hỏi" }),
      ex({ id: "coda-lungs", word_or_phrase: "lungs", ipa_ga: "/lʌŋz/", stress_or_linking_mark: "lungs", vn_pitfall: "Bỏ /z/ nên mất số nhiều.", context_note: "Both lungs are clear: đuôi /z/ cho biết là hai phổi.", meaning_vi: "hai lá phổi" }),
      ex({ id: "coda-big-bag", word_or_phrase: "He has a big black bag.", ipa_ga: "/hiː hæz ə bɪɡ blæk bæɡ/", ipa_ga_natural: "[hi ˈhæz ə ˈbɪɡ̚ ˈblæk̚ ˈbæɡ̚]", stress_or_linking_mark: "He ˈhas‿°a ˈbig ˈblack ↘ˈbag.", vn_pitfall: "Thêm nguyên âm sau big, black, bag.", context_note: "Dấu ̚ nghĩa là chặn mà không bật. Tập giữ chặn rồi chuyển thẳng sang từ sau.", meaning_vi: "Anh ấy có một cái túi đen to." }),
    ],
    minimal_pairs: [
      pair("coda-bag-back", "/ɡ/ và /k/ cuối từ", ["bag", "/bæɡ/", "cái túi"], ["back", "/bæk/", "lưng, trở lại"], "Hai từ có độ dài bằng nhau.", "Nghe độ dài của /æ/, đừng chờ tiếng bật cuối."),
      pair("coda-prize-price", "/z/ và /s/ cuối từ", ["prize", "/praɪz/", "giải thưởng"], ["price", "/praɪs/", "giá"], "Bỏ cả hai âm cuối nên hai từ trùng nhau.", "Kéo dài prize, rút ngắn price."),
      pair("coda-seed-seat", "/d/ và /t/ cuối từ", ["seed", "/siːd/", "hạt giống"], ["seat", "/siːt/", "chỗ ngồi"], "Đọc /iː/ dài bằng nhau.", "Độ dài nguyên âm quan trọng hơn tiếng bật."),
      pair("coda-leave-leaf", "/v/ và /f/ cuối từ", ["leave", "/liːv/", "rời đi"], ["leaf", "/liːf/", "chiếc lá"], "Khép môi ở cuối thay vì để răng chạm môi.", "Cả hai đều phải nghe thấy hơi xát."),
    ],
    drills: [
      { id: "coda-d1", kind: "listen", prompt_vi: "Bạn nghe thấy từ nào?", audio_text: "back", options: ["back", "bag"], answer_index: 0, explain_vi: "Nguyên âm ngắn báo hiệu âm cuối vô thanh." },
      { id: "coda-d2", kind: "listen", prompt_vi: "Bạn nghe thấy từ nào?", audio_text: "prize", options: ["price", "prize"], answer_index: 1, explain_vi: "Nguyên âm dài và âm cuối rung /z/." },
      { id: "coda-d3", kind: "read", prompt_vi: "Dấu hiệu chính để phân biệt bag và back là gì?", options: ["Độ dài của nguyên âm", "Độ to của /b/", "Tiếng bật cuối từ"], answer_index: 0, explain_vi: "Âm tắc cuối thường không bật, nên người nghe dựa vào độ dài nguyên âm." },
      { id: "coda-d4", kind: "read", prompt_vi: "asked có mấy âm tiết?", options: ["Một", "Hai"], answer_index: 0, explain_vi: "/æskt/: đuôi -ed sau /k/ chỉ là /t/." },
    ],
    shadowing: ["coda-asked", "coda-big-bag"],
    self_check: ["Người nghe đoán đúng khi tôi nói riêng bag hoặc back.", "Tôi không thêm nguyên âm sau âm cuối.", "Tôi nghe thấy /s/ hoặc /z/ trong bản ghi của mình ở mọi từ số nhiều."],
    sources: [src.DEVOICING, src.VN_FINALS, src.VN_ERRORS],
  },
  {
    id: "p-suffix-stress",
    intro_vi: "Với từ dài, hậu tố thường quyết định chỗ nhấn. Biết vài đuôi là đoán đúng được hàng trăm từ học thuật.",
    sounds: ["ə"],
    rules: [
      { title: "Nhấn ngay trước đuôi", detail_vi: "-tion, -sion, -ic, -ical, -ity, -ify, -graphy, -logy, -ial, -ian, -ious: nhấn âm tiết đứng ngay trước. Ngoại lệ hay gặp: politics, Catholic, television." },
      { title: "Nhấn vào chính đuôi", detail_vi: "-ee, -eer, -ese, -ette, -ique: nhấn đuôi (engineer, Japanese, technique). Ngoại lệ: committee, coffee." },
      { title: "Động từ đuôi -ate", detail_vi: "Nhấn âm tiết cách đuôi một âm: communicate, estimate. Danh từ và tính từ cùng chữ có đuôi đọc nhẹ /ət/: an estimate." },
      { title: "Đuôi không làm đổi trọng âm", detail_vi: "-er, -ful, -less, -hood, -dom giữ nguyên trọng âm của từ gốc." },
    ],
    registers: { clear_vi: "Khi trình bày: kéo dài và nâng giọng ở âm tiết nhấn. Nhấn đúng một âm tiết hiệu quả hơn đọc rõ cả từ.", natural_vi: "Các âm tiết còn lại rút ngắn và chuyển sang /ə/. Nhấn sai chỗ làm người nghe tra nhầm từ, kể cả khi từng âm đều đúng." },
    examples: [
      ex({ id: "suffix-photograph", word_or_phrase: "photograph", ipa_ga: "/ˈfoʊtəɡræf/", ipa_ga_natural: "[ˈfoʊɾəɡræf]", ipa_rp_note: "/ˈfəʊtəɡrɑːf/", stress_or_linking_mark: "ˈpho·to·graph", vn_pitfall: "Nhấn âm tiết cuối.", context_note: "Từ gốc của nhóm, dùng để so với hai từ sau.", meaning_vi: "bức ảnh" }),
      ex({ id: "suffix-photography", word_or_phrase: "photography", ipa_ga: "/fəˈtɑːɡrəfi/", ipa_rp_note: "/fəˈtɒɡrəfi/", stress_or_linking_mark: "pho·ˈto·gra·phy", vn_pitfall: "Giữ trọng âm của photograph.", context_note: "Đuôi -graphy: giống radiography, mammography.", meaning_vi: "nhiếp ảnh" }),
      ex({ id: "suffix-photographic", word_or_phrase: "photographic", ipa_ga: "/ˌfoʊtəˈɡræfɪk/", ipa_ga_natural: "[ˌfoʊɾəˈɡræfɪk]", ipa_rp_note: "/ˌfəʊtəˈɡræfɪk/", stress_or_linking_mark: "ˌpho·to·ˈgra·phic", vn_pitfall: "Nhấn âm tiết đầu như photograph.", context_note: "Đuôi -ic: nhấn ngay trước.", meaning_vi: "thuộc nhiếp ảnh" }),
      ex({ id: "suffix-ability", word_or_phrase: "ability", ipa_ga: "/əˈbɪləti/", ipa_ga_natural: "[əˈbɪləɾi]", stress_or_linking_mark: "a·ˈbi·li·ty", vn_pitfall: "Nhấn âm tiết đầu theo từ able.", context_note: "Đuôi -ity: giống density, capacity.", meaning_vi: "khả năng" }),
      ex({ id: "suffix-communicate", word_or_phrase: "communicate", ipa_ga: "/kəˈmjuːnɪkeɪt/", stress_or_linking_mark: "co·ˈmmu·ni·cate", vn_pitfall: "Nhấn đuôi -cate vì nghe thấy âm đôi /eɪ/.", context_note: "Danh từ communication chuyển trọng âm sang -ca-.", meaning_vi: "giao tiếp" }),
      ex({ id: "suffix-communication", word_or_phrase: "communication", ipa_ga: "/kəˌmjuːnɪˈkeɪʃn/", stress_or_linking_mark: "co·ˌmmu·ni·ˈca·tion", vn_pitfall: "Giữ trọng âm của communicate.", context_note: "Đuôi -tion: nhấn ngay trước.", meaning_vi: "sự giao tiếp" }),
      ex({ id: "suffix-engineer", word_or_phrase: "engineer", ipa_ga: "/ˌendʒɪˈnɪr/", ipa_rp_note: "/ˌendʒɪˈnɪə(r)/", stress_or_linking_mark: "ˌen·gi·ˈneer", vn_pitfall: "Nhấn âm tiết đầu theo từ engine.", context_note: "Đuôi -eer tự nhận trọng âm.", meaning_vi: "kỹ sư" }),
    ],
    minimal_pairs: [
      pair("suffix-record", "Danh từ và động từ cùng chữ", ["record", "/ˈrekərd/", "hồ sơ (danh từ)", { stress_or_linking_mark: "ˈre·cord", tts_text: "a record", ipa_rp_note: "/ˈrekɔːd/" }], ["record", "/rɪˈkɔːrd/", "ghi lại (động từ)", { stress_or_linking_mark: "re·ˈcord", tts_text: "to record", ipa_rp_note: "/rɪˈkɔːd/" }], "Nhấn giống nhau cho cả danh từ và động từ.", "Dời trọng âm làm đổi cả nguyên âm, không chỉ độ to."),
    ],
    drills: [
      { id: "suffix-d1", kind: "listen", prompt_vi: "Trọng âm rơi vào đâu?", audio_text: "photography", options: ["PHO-to-gra-phy", "pho-TO-gra-phy", "pho-to-GRA-phy"], answer_index: 1, explain_vi: "-graphy: nhấn ngay trước đuôi." },
      { id: "suffix-d2", kind: "read", prompt_vi: "Từ nào nhấn vào chính hậu tố?", options: ["volunteer", "musician", "electric"], answer_index: 0, explain_vi: "-eer tự nhận trọng âm. Hai từ kia nhấn ngay trước đuôi." },
      { id: "suffix-d3", kind: "read", prompt_vi: "Áp quy tắc -ity: chọn cách nhấn đúng của electricity.", options: ["e-LEC-tri-ci-ty", "e-lec-TRI-ci-ty", "e-lec-tri-CI-ty"], answer_index: 1, explain_vi: "Nhấn âm tiết ngay trước -ity, ở đây là tri(c)." },
      { id: "suffix-d4", kind: "listen", prompt_vi: "Bạn nghe thấy từ nào?", audio_text: "photographic", options: ["photograph", "photography", "photographic"], answer_index: 2, explain_vi: "Nhấn phụ ở âm tiết một, nhấn chính ở âm tiết ba." },
      { id: "suffix-d5", kind: "read", prompt_vi: "Từ nào là ngoại lệ của quy tắc -ic?", options: ["politics", "economic", "scientific"], answer_index: 0, explain_vi: "politics nhấn âm tiết đầu: /ˈpɑːlətɪks/." },
    ],
    shadowing: ["suffix-photograph", "suffix-photography", "suffix-photographic", "suffix-communication"],
    self_check: ["Tôi nhìn đuôi từ và chỉ được âm tiết nhấn trước khi nghe.", "Khi trọng âm dời chỗ, nguyên âm của tôi cũng đổi theo.", "Tôi gõ tay đúng vào âm tiết nhấn khi nói bộ ba photograph."],
    sources: [src.SUFFIX_STRESS, src.WORD_STRESS],
  },
];
