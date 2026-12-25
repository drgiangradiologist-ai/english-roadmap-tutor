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
  ],
};
