import type { PronPack } from "@/lib/pronunciation/types";
import { ex, pair } from "../build";
import * as src from "../sources";

/** Diagnostic imaging pack. Every sentence is invented for teaching; no real patient data. */
export const medicalImagingPack: PronPack = {
  id: "medical-imaging",
  label_vi: "Chẩn đoán hình ảnh",
  topics: [
    { id: "p-med-imaging-terms", slug: "y-khoa-thuat-ngu-hinh-anh", tier: "practice", level: "B2", domain: "medical", title: "Diagnostic imaging: key terms", title_vi: "Y khoa: thuật ngữ chẩn đoán hình ảnh", outcome: "Nói đúng trọng âm các thuật ngữ thường gặp và đọc được một câu kết luận.", priority_error: "Đọc thuật ngữ theo cách đọc tiếng Pháp hoặc Latinh, nhấn âm tiết cuối." },
    { id: "p-med-conference", slug: "y-khoa-trinh-bay-ca", tier: "practice", level: "C1", domain: "medical", title: "Presenting a case", title_vi: "Y khoa: trình bày ca trong hội chẩn", outcome: "Trình bày ca trong 60 giây theo cụm ý, nhấn đúng dấu hiệu chính.", priority_error: "Đọc cả câu một hơi, không làm nổi dấu hiệu quan trọng." },
  ],
  lessons: [
    {
      id: "p-med-imaging-terms",
      intro_vi: "Thuật ngữ y khoa theo cùng quy tắc trọng âm và schwa với từ thường. Nhấn đúng chỗ giúp đồng nghiệp hiểu ngay cả khi vài âm chưa chuẩn.",
      sounds: ["ʒ", "dʒ", "ə"],
      rules: [
        { title: "Đuôi thuật ngữ", detail_vi: "-graphy, -logy, -logist: nhấn ngay trước đuôi (radiography, radiology, radiologist). -scopy, -tomy cũng vậy. -gram không kéo trọng âm: mammogram nhấn âm tiết đầu." },
        { title: "Chữ câm và chữ dễ nhầm", detail_vi: "pneumonia: p câm. ph đọc /f/. diaphragm: g câm. biopsy bắt đầu bằng /baɪ/." },
        { title: "Phủ định phải rõ", detail_vi: "Trong câu kết luận, từ no và not mang nghĩa quyết định. Nhấn rõ, không nuốt." },
      ],
      registers: { clear_vi: "Đọc kết quả qua điện thoại, hội chẩn trực tuyến: nói chậm, tách bên trái/phải, con số và phủ định.", natural_vi: "Trao đổi tại phòng đọc phim: dùng dạng yếu và nối âm bình thường, nhưng vẫn giữ trọng âm của thuật ngữ." },
      examples: [
        ex({ id: "med-radiologist", word_or_phrase: "radiologist", ipa_ga: "/ˌreɪdiˈɑːlədʒɪst/", ipa_rp_note: "/ˌreɪdiˈɒlədʒɪst/", stress_or_linking_mark: "ˌra·di·ˈo·lo·gist", vn_pitfall: "Nhấn âm tiết đầu, bỏ /st/ cuối.", context_note: "Giới thiệu nghề: I'm a radiologist.", meaning_vi: "bác sĩ chẩn đoán hình ảnh", ipa_source: "oxford" }),
        ex({ id: "med-lesion", word_or_phrase: "lesion", ipa_ga: "/ˈliːʒn/", stress_or_linking_mark: "ˈle·sion", vn_pitfall: "Thay /ʒ/ bằng /z/ hoặc /ʃ/.", context_note: "Từ trung tính cho tổn thương, chưa nói lành hay ác.", meaning_vi: "tổn thương", ipa_source: "oxford" }),
        ex({ id: "med-nodule", word_or_phrase: "nodule", ipa_ga: "/ˈnɑːdʒuːl/", ipa_rp_note: "/ˈnɒdjuːl/: /dj/ thay cho /dʒ/.", stress_or_linking_mark: "ˈno·dule", vn_pitfall: "Bỏ /l/ cuối.", context_note: "a thyroid nodule, a pulmonary nodule.", meaning_vi: "nốt", ipa_source: "oxford" }),
        ex({ id: "med-aneurysm", word_or_phrase: "aneurysm", ipa_ga: "/ˈænjərɪzəm/", stress_or_linking_mark: "ˈa·neu·ry·sm", vn_pitfall: "Nhấn -neu- theo cách đọc tiếng Pháp.", context_note: "Bốn âm tiết: đuôi -sm tự thành một âm tiết /zəm/.", meaning_vi: "phình mạch", ipa_source: "oxford" }),
        ex({ id: "med-biopsy", word_or_phrase: "biopsy", ipa_ga: "/ˈbaɪɑːpsi/", ipa_rp_note: "/ˈbaɪɒpsi/", stress_or_linking_mark: "ˈbi·op·sy", vn_pitfall: "Nhấn -op- và bỏ /p/.", context_note: "Biopsy is recommended.", meaning_vi: "sinh thiết", ipa_source: "oxford" }),
        ex({ id: "med-no-fracture", word_or_phrase: "There is no evidence of fracture.", ipa_ga: "/ðer ɪz noʊ ˈevɪdəns əv ˈfræktʃər/", ipa_ga_natural: "[ðerz ˈnoʊʷ ˈevɪdəns əv ˈfræktʃər]", ipa_rp_note: "/ðeər ɪz nəʊ ˈevɪdəns əv ˈfræktʃə/", stress_or_linking_mark: "There‿is ˈno‿ʷˈe·vi·dence‿°of ↘ˈfrac·ture.", vn_pitfall: "Đọc no nhẹ nên mất ý phủ định.", context_note: "Câu mẫu trong phần kết luận.", meaning_vi: "Không thấy dấu hiệu gãy xương." }),
        ex({ id: "med-consistent", word_or_phrase: "The findings are most consistent with pneumonia.", ipa_ga: "/ðə ˈfaɪndɪŋz ɑːr moʊst kənˈsɪstənt wɪð nuːˈmoʊnjə/", ipa_ga_natural: "[ðə ˈfaɪndɪŋz ər ˈmoʊs kənˈsɪstənt | wɪð nuˈmoʊnjə]", ipa_rp_note: "pneumonia /njuːˈməʊniə/; most /məʊst/.", stress_or_linking_mark: "°The ˈfin·dings‿°are ˈmos(t) con·ˈsis·tent | with pneu·↘ˈmo·nia.", vn_pitfall: "Đọc chữ p trong pneumonia; bỏ /z/ trong findings.", context_note: "Mức chắc chắn cao nhưng chưa khẳng định tuyệt đối.", meaning_vi: "Hình ảnh phù hợp nhất với viêm phổi." }),
      ],
      minimal_pairs: [
        pair("med-mass-mask", "/s/ và /sk/ cuối từ", ["mass", "/mæs/", "khối"], ["mask", "/mæsk/", "khẩu trang", { ipa_rp_note: "/mɑːsk/" }], "Bỏ cụm cuối nên hai từ trùng nhau.", "Phân biệt bằng chỗ chặn ở cuống lưỡi sau /s/."),
        pair("med-vein-vain", "Khác chữ, cùng âm", ["vein", "/veɪn/", "tĩnh mạch"], ["vain", "/veɪn/", "vô ích"], "Bỏ /n/ sau nguyên âm đôi.", "Hai từ đọc giống hệt nhau; giữ /n/ cuối."),
      ],
      drills: [
        { id: "med-d1", kind: "listen", prompt_vi: "Trọng âm của radiologist rơi vào đâu?", audio_text: "radiologist", options: ["RA-di-o-lo-gist", "ra-di-O-lo-gist", "ra-di-o-LO-gist"], answer_index: 1, explain_vi: "Nhấn ngay trước -logist; ra có nhấn phụ." },
        { id: "med-d2", kind: "read", prompt_vi: "Chữ nào câm trong pneumonia?", options: ["m", "n", "p"], answer_index: 2, explain_vi: "Cụm pn- đầu từ đọc /n/." },
        { id: "med-d3", kind: "read", prompt_vi: "There is no evidence of fracture. Từ nào không được đọc nhẹ?", options: ["is", "no", "of"], answer_index: 1, explain_vi: "no đổi hẳn nghĩa kết luận." },
        { id: "med-d4", kind: "listen", prompt_vi: "Bạn nghe thấy từ nào?", audio_text: "mass", options: ["mass", "mask"], answer_index: 0, explain_vi: "Kết thúc bằng /s/ kéo dài, không có chỗ chặn." },
      ],
      shadowing: ["med-radiologist", "med-no-fracture", "med-consistent"],
      self_check: ["Tôi nhấn đúng năm thuật ngữ trong bài mà không nhìn chú thích.", "Người nghe luôn nhận ra no trong câu kết luận.", "Tôi giữ được âm cuối trong nodule, lesion, findings."],
      sources: [src.SUFFIX_STRESS, src.VN_FINALS],
    },
    {
      id: "p-med-conference",
      intro_vi: "Ca minh họa dưới đây là hư cấu. Trình bày ca theo năm bước: người bệnh, dấu hiệu chính, chẩn đoán nghĩ tới nhiều nhất, điều chưa loại trừ được, câu hỏi cho hội chẩn.",
      sounds: [],
      rules: [
        { title: "Mỗi câu một thông tin chính", detail_vi: "Nhấn từ mang dấu hiệu hoặc kết luận. Tuổi, vị trí, kích thước là các cụm ý ngắn, nghỉ nhẹ ở giữa." },
        { title: "Nghỉ trước dấu hiệu chính", detail_vi: "The key finding is, nghỉ, rồi mới nêu tổn thương. Khoảng nghỉ báo cho người nghe chuẩn bị." },
        { title: "Mức chắc chắn nằm ở trọng âm", detail_vi: "can't exclude phải nghe rõ là phủ định. Khi cần chắc chắn, nói cannot." },
        { title: "Câu hỏi cuối cũng phải chốt", detail_vi: "Our question is whether to biopsy là câu kể nên xuống giọng, dù nội dung là câu hỏi." },
      ],
      registers: { clear_vi: "Hội chẩn đông người hoặc trực tuyến: cụm ngắn, đọc đủ phụ âm cuối, nhắc lại bên trái hoặc phải và kích thước.", natural_vi: "Trao đổi nhanh với đồng nghiệp: gộp cụm, dùng dạng yếu, nhưng phủ định và số đo vẫn rõ." },
      examples: [
        ex({ id: "conf-patient", word_or_phrase: "This is a fifty-eight-year-old man with right upper quadrant pain.", ipa_ga: "/ðɪs ɪz ə ˈfɪfti eɪt jɪr oʊld mæn wɪð raɪt ˈʌpər ˈkwɑːdrənt peɪn/", ipa_ga_natural: "[ˈðɪs ɪz ə ˌfɪfti ˈeɪt̚ jɪr oʊld ˈmæn | wɪð ˌraɪɾ ˌʌpər ˈkwɑːdrənt ˌpeɪn]", ipa_rp_note: "year /jɪə(r)/; old /əʊld/; quadrant /ˈkwɒdrənt/.", stress_or_linking_mark: "ˈThis‿is‿°a ˌfif·ty-ˈeight-year-old ↘↗ˈman | with ˌright‿ˌu·pper ↘ˈqua·drant ˌpain.", vn_pitfall: "Thêm s vào year; bỏ /d/ trong old.", context_note: "Câu mở đầu, ca hư cấu. Trong tính từ ghép, year không có s.", meaning_vi: "Đây là người bệnh nam 58 tuổi, đau hạ sườn phải." }),
        ex({ id: "conf-finding", word_or_phrase: "The key finding is a four-centimeter lesion in the liver.", ipa_ga: "/ðə kiː ˈfaɪndɪŋ ɪz ə fɔːr ˈsentɪmiːtər ˈliːʒn ɪn ðə ˈlɪvər/", ipa_ga_natural: "[ðə ˈkiː ˌfaɪndɪŋ ɪz | ə ˌfɔːr ˌsentɪmiːɾər ˈliːʒn | ɪn ðə ˈlɪvər]", ipa_rp_note: "four /fɔː(r)/; centimetre /ˈsentɪmiːtə(r)/; liver /ˈlɪvə(r)/.", stress_or_linking_mark: "°The ˈkey ˌfin·ding‿is | °a ˌfour-ˈcen·ti·me·ter ↘↗ˈle·sion | in °the ↘ˈli·ver.", vn_pitfall: "Không nghỉ sau is; đọc /ʒ/ trong lesion thành /z/.", context_note: "Nêu dấu hiệu, kích thước, vị trí theo đúng thứ tự.", meaning_vi: "Dấu hiệu chính là một tổn thương 4 cm trong gan." }),
        ex({ id: "conf-diagnosis", word_or_phrase: "The leading diagnosis is a primary liver tumor.", ipa_ga: "/ðə ˈliːdɪŋ ˌdaɪəɡˈnoʊsɪs ɪz ə ˈpraɪmeri ˈlɪvər ˈtuːmər/", ipa_ga_natural: "[ðə ˈliːdɪŋ ˌdaɪəɡˈnoʊsɪs | ɪz ə ˈpraɪmeri ˈlɪvər ˌtuːmər]", ipa_rp_note: "diagnosis /ˌdaɪəɡˈnəʊsɪs/; primary /ˈpraɪməri/; tumour /ˈtjuːmə(r)/.", stress_or_linking_mark: "°The ˈlea·ding ˌdi·ag·↘↗ˈno·sis | is‿°a ˈpri·ma·ry ↘ˈli·ver ˌtu·mor.", vn_pitfall: "Nhấn đầu diagnosis; nhấn cuối tumor.", context_note: "liver tumor là danh từ ghép nên nhấn liver.", meaning_vi: "Chẩn đoán nghĩ tới nhiều nhất là u gan nguyên phát." }),
        ex({ id: "conf-exclude", word_or_phrase: "We can't exclude a metastasis.", ipa_ga: "/wiː kænt ɪkˈskluːd ə məˈtæstəsɪs/", ipa_ga_natural: "[wi ˈkænt ɪkˈskluːd ə məˈtæstəsɪs]", ipa_rp_note: "can't /kɑːnt/", stress_or_linking_mark: "We ˈcan't‿ex·ˈclude‿°a me·↘ˈtas·ta·sis.", vn_pitfall: "Đọc can't nhẹ nên thành can; nhấn đầu metastasis.", context_note: "Khi đường truyền kém, nói cannot. Số nhiều metastases kết thúc bằng /iːz/.", meaning_vi: "Chúng tôi chưa loại trừ được di căn." }),
        ex({ id: "conf-question", word_or_phrase: "Our question for the team is whether to biopsy.", ipa_ga: "/ˈaʊər ˈkwestʃən fɔːr ðə tiːm ɪz ˈweðər tuː ˈbaɪɑːpsi/", ipa_ga_natural: "[ɑːr ˈkwestʃən fər ðə ˈtiːm | ɪz ˈweðər tə ˈbaɪɑːpsi]", ipa_rp_note: "for yếu /fə/; biopsy /ˈbaɪɒpsi/.", stress_or_linking_mark: "Our ˈques·tion °for °the ↘↗ˈteam | is ˈwhe·ther °to ↘ˈbi·op·sy.", vn_pitfall: "Lên giọng ở cuối vì nghĩ đây là câu hỏi.", context_note: "Kết thúc phần trình bày, mời thảo luận.", meaning_vi: "Câu hỏi của chúng tôi cho hội chẩn là có nên sinh thiết không." }),
      ],
      minimal_pairs: [
        pair("conf-metastasis", "Số ít và số nhiều", ["metastasis", "/məˈtæstəsɪs/", "một ổ di căn", { stress_or_linking_mark: "me·ˈtas·ta·sis", ipa_source: "oxford" }], ["metastases", "/məˈtæstəsiːz/", "nhiều ổ di căn", { stress_or_linking_mark: "me·ˈtas·ta·ses", ipa_source: "oxford" }], "Đọc hai đuôi giống nhau.", "Đuôi /ɪs/ ngắn, đuôi /iːz/ dài và rung. Tương tự: diagnosis, diagnoses."),
      ],
      drills: [
        { id: "conf-d1", kind: "listen", prompt_vi: "Một ổ hay nhiều ổ?", audio_text: "metastases", options: ["Một ổ", "Nhiều ổ"], answer_index: 1, explain_vi: "Đuôi /iːz/: số nhiều." },
        { id: "conf-d2", kind: "read", prompt_vi: "Nên nghỉ ở đâu trong The key finding is a four-centimeter lesion?", options: ["Sau is", "Sau four", "Sau key"], answer_index: 0, explain_vi: "Nghỉ ngay trước dấu hiệu để làm nổi nó." },
        { id: "conf-d3", kind: "read", prompt_vi: "Chọn câu an toàn nhất khi đường truyền kém.", options: ["We can exclude it.", "We can't exclude it.", "We cannot exclude it."], answer_index: 2, explain_vi: "cannot có hai âm tiết nên khó nhầm với can." },
        { id: "conf-d4", kind: "read", prompt_vi: "Our question is whether to biopsy. Cuối câu nên thế nào?", options: ["Lên giọng", "Xuống giọng", "Giữ ngang"], answer_index: 1, explain_vi: "Về ngữ pháp đây là câu kể." },
      ],
      shadowing: ["conf-patient", "conf-finding", "conf-diagnosis", "conf-exclude", "conf-question"],
      self_check: ["Tôi trình bày cả năm câu trong khoảng 60 giây.", "Mỗi cụm của tôi có một trọng âm chính.", "Người nghe nhắc lại đúng kích thước, vị trí và điều chưa loại trừ."],
      sources: [src.KU_GROUPS, src.INTONATION, src.PROMINENCE],
    },
  ],
};
