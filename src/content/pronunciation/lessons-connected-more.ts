import type { PronLesson } from "@/lib/pronunciation/types";
import { ex, pair } from "./build";
import * as src from "./sources";

/** Tier 4 rhythm and focus, plus the mixed listening round of tier 5. */
export const moreConnectedLessons: PronLesson[] = [
  {
    id: "p-rhythm",
    intro_vi: "Trong tiếng Việt, tiếng nào cũng dài gần như nhau. Trong tiếng Anh, từ nội dung dài và rõ, từ chức năng ngắn và nhẹ. Sự chênh lệch đó tạo ra nhịp.",
    sounds: ["ə"],
    rules: [
      { title: "Nhịp rơi vào từ nội dung", detail_vi: "Danh từ, động từ chính, tính từ, trạng từ và từ phủ định giữ nhịp. Từ chức năng chen vào khoảng giữa các nhịp." },
      { title: "Thêm từ nhẹ, số nhịp không đổi", detail_vi: "Dogs chase cats và The dogs have been chasing the cats đều có ba nhịp mạnh. Câu sau dài hơn một chút, nhưng không dài gấp đôi." },
      { title: "Đều nhịp là cảm giác, không phải máy đếm", detail_vi: "Khi đo bằng máy, khoảng cách giữa các nhịp không đều tuyệt đối. Hãy tập độ chênh giữa mạnh và nhẹ, đừng nói theo máy gõ nhịp cứng nhắc." },
    ],
    registers: { clear_vi: "Khi trình bày: nhịp chậm hơn, thêm chỗ nghỉ, nhưng từ chức năng vẫn nhẹ.", natural_vi: "Khi trò chuyện: nhiều từ nhẹ dồn vào giữa hai nhịp, nên cần dạng yếu và nối âm." },
    examples: [
      ex({ id: "rhy-dogs", word_or_phrase: "Dogs chase cats.", ipa_ga: "/dɔːɡz tʃeɪs kæts/", ipa_rp_note: "dogs /dɒɡz/", stress_or_linking_mark: "ˈDogs ˈchase ↘ˈcats.", vn_pitfall: "Bỏ /z/, /s/, /ts/ cuối từ.", context_note: "Ba từ, ba nhịp. Dùng làm mốc cho câu sau.", meaning_vi: "Chó đuổi mèo." }),
      ex({ id: "rhy-dogs-long", word_or_phrase: "The dogs have been chasing the cats.", ipa_ga: "/ðə dɔːɡz hæv bɪn ˈtʃeɪsɪŋ ðə kæts/", ipa_ga_natural: "[ðə ˈdɔːɡz əv bɪn ˈtʃeɪsɪŋ ðə ˈkæts]", ipa_rp_note: "dogs /dɒɡz/; been mạnh /biːn/.", stress_or_linking_mark: "°The ˈdogs‿°(h)ave °been ˈcha·sing °the ↘ˈcats.", vn_pitfall: "Đọc have been mạnh như chasing.", context_note: "Vẫn ba nhịp: dogs, chas-, cats.", meaning_vi: "Mấy con chó đuổi mèo từ nãy giờ." }),
      ex({ id: "rhy-meet", word_or_phrase: "I'll meet you at the station at ten.", ipa_ga: "/aɪl miːt juː æt ðə ˈsteɪʃn æt ten/", ipa_ga_natural: "[aɪl ˈmiːtʃə ət̚ ðə ˈsteɪʃn ət̚ ˈten]", stress_or_linking_mark: "I'll ˈmeet °you‿ʷ°at °the ˈsta·tion‿°at ↘ˈten.", vn_pitfall: "Nhấn you và hai lần at.", context_note: "Hẹn gặp. Ba nhịp: meet, sta-, ten.", meaning_vi: "Tôi sẽ gặp bạn ở ga lúc mười giờ." }),
      ex({ id: "rhy-could-have", word_or_phrase: "She could have told us about the delay.", ipa_ga: "/ʃiː kʊd hæv toʊld ʌs əˈbaʊt ðə dɪˈleɪ/", ipa_ga_natural: "[ʃi kəɾ əv ˈtoʊld əs əˈbaʊt̚ ðə dɪˈleɪ]", ipa_rp_note: "told /təʊld/", stress_or_linking_mark: "She °could‿°(h)ave ˈtold‿°us‿a·ˈbout °the de·↘ˈlay.", vn_pitfall: "Nhấn could và have, bỏ /d/ trong told.", context_note: "Phàn nàn nhẹ. Cụm could have us dồn vào giữa hai nhịp.", meaning_vi: "Đáng ra cô ấy có thể báo cho chúng tôi về việc trễ." }),
      ex({ id: "rhy-decision", word_or_phrase: "It was one of the hardest decisions of my career.", ipa_ga: "/ɪt wʌz wʌn əv ðə ˈhɑːrdɪst dɪˈsɪʒnz əv maɪ kəˈrɪr/", ipa_ga_natural: "[ɪt̚ wəz ˈwʌn ə ðə ˈhɑːrdɪst dɪˈsɪʒnz | əv maɪ kəˈrɪr]", ipa_rp_note: "hardest /ˈhɑːdɪst/; career /kəˈrɪə(r)/.", stress_or_linking_mark: "It °was ˈone‿°of °the ˈhar·dest de·ˈci·sions | °of my ca·↘ˈreer.", vn_pitfall: "Đọc of thành /ɔf/ mạnh; nhấn âm tiết đầu của career.", context_note: "Kể về nghề nghiệp trong phỏng vấn.", meaning_vi: "Đó là một trong những quyết định khó nhất trong sự nghiệp của tôi.", ipa_source: "oxford" }),
    ],
    minimal_pairs: [],
    drills: [
      { id: "rhy-d1", kind: "listen", prompt_vi: "Nghe câu. Câu có mấy nhịp mạnh?", audio_text: "I'll meet you at the station at ten.", options: ["Ba", "Năm", "Tám"], answer_index: 0, explain_vi: "meet, station, ten." },
      { id: "rhy-d2", kind: "read", prompt_vi: "Trong The report was on the desk, từ nào giữ nhịp?", options: ["the, was, on", "report, was", "report, desk"], answer_index: 2, explain_vi: "Hai danh từ là từ nội dung." },
      { id: "rhy-d3", kind: "read", prompt_vi: "Đổi She works thành She has been working thì điều gì đổi?", options: ["Thêm hai nhịp mạnh", "Thêm âm tiết nhẹ, nhịp chính vẫn ở work", "Trọng âm chuyển sang been"], answer_index: 1, explain_vi: "has và been là trợ động từ, đọc nhẹ." },
      { id: "rhy-d4", kind: "read", prompt_vi: "Từ nào thường được nhấn dù ngắn?", options: ["not", "of", "at"], answer_index: 0, explain_vi: "Từ phủ định mang nghĩa quan trọng nên được nhấn." },
    ],
    shadowing: ["rhy-dogs", "rhy-dogs-long", "rhy-meet", "rhy-could-have"],
    self_check: ["Tôi gõ ba nhịp cho cả hai câu về dogs và cats.", "Từ chức năng của tôi ngắn hơn hẳn từ nội dung.", "Tôi vẫn giữ âm cuối ở các từ mang nhịp."],
    sources: [src.RHYTHM, src.KU_GROUPS],
  },
  {
    id: "p-focus-stress",
    intro_vi: "Cùng một câu, dời trọng âm là đổi thông điệp. Đây là công cụ để đính chính và đối chiếu mà không cần thêm từ.",
    sounds: [],
    rules: [
      { title: "Mặc định: từ nội dung cuối cụm", detail_vi: "Khi cả câu đều mới, trọng âm chính rơi vào từ nội dung cuối cùng của cụm." },
      { title: "Thông tin mới thắng thông tin cũ", detail_vi: "Điều đã nhắc rồi thì hạ xuống, điều vừa thêm vào thì nhấn: I bought a car. A NEW car." },
      { title: "Đối chiếu và đính chính", detail_vi: "Nhấn đúng từ bị nhầm, kể cả từ chức năng: It's UNDER the desk, not ON it. Mọi từ phía sau hạ giọng." },
      { title: "Nhấn bằng cao độ và độ dài", detail_vi: "Nâng cao và kéo dài nguyên âm của âm tiết nhấn, rồi hạ hẳn. Nói to cả từ không đủ rõ." },
    ],
    registers: { clear_vi: "Khi đính chính thông tin quan trọng: nhấn từ đúng, nghỉ, rồi nêu từ sai với not.", natural_vi: "Khi trò chuyện: thường chỉ nói lại phần đúng với giọng cao hơn, không cần nhắc phần sai." },
    examples: [
      ex({ id: "foc-tea", word_or_phrase: "I ordered tea, not coffee.", ipa_ga: "/aɪ ˈɔːrdərd tiː nɑːt ˈkɔːfi/", ipa_ga_natural: "[aɪʲ ˈɔːrdərd ˈtiː | ˌnɑːt̚ ˈkɔːfi]", ipa_rp_note: "ordered /ˈɔːdəd/; not /nɒt/; coffee /ˈkɒfi/.", stress_or_linking_mark: "I‿ʲˈor·dered ↘ˈtea, | not ↘ˈco·ffee.", vn_pitfall: "Nhấn ordered và not ngang với tea, coffee.", context_note: "Đính chính ở quán. Hai từ đối chiếu cùng nhận trọng âm.", meaning_vi: "Tôi gọi trà, không phải cà phê." }),
      ex({ id: "foc-she", word_or_phrase: "She wrote the report, not me.", ipa_ga: "/ʃiː roʊt ðə rɪˈpɔːrt nɑːt miː/", ipa_ga_natural: "[ˈʃiː ˌroʊt̚ ðə rɪˌpɔːrt | ˌnɑːt̚ ˈmiː]", ipa_rp_note: "wrote /rəʊt/; report /rɪˈpɔːt/; not /nɒt/.", stress_or_linking_mark: "↘ˈShe wrote °the re·ˌport, | not ↘ˈme.", vn_pitfall: "Vẫn nhấn report theo thói quen cuối cụm.", context_note: "Đại từ được nhấn vì là phần đối chiếu.", meaning_vi: "Cô ấy viết báo cáo, không phải tôi." }),
      ex({ id: "foc-left-kidney", word_or_phrase: "It's the left kidney, not the right.", ipa_ga: "/ɪts ðə left ˈkɪdni nɑːt ðə raɪt/", ipa_ga_natural: "[ɪts ðə ˈleft ˌkɪdni | ˌnɑːt̚ ðə ˈraɪt]", ipa_rp_note: "not /nɒt/", stress_or_linking_mark: "It's °the ↘ˈleft ˌkid·ney, | not °the ↘ˈright.", vn_pitfall: "Nhấn kidney nên mất điểm cần đính chính; bỏ /ft/ của left.", context_note: "Đính chính bên trái, phải. Giữ rõ /t/ của left và right.", meaning_vi: "Là thận trái, không phải thận phải." }),
      ex({ id: "foc-new-info", word_or_phrase: "We need a plan, a realistic plan.", ipa_ga: "/wiː niːd ə plæn ə ˌriːəˈlɪstɪk plæn/", ipa_ga_natural: "[wi ˈniːd ə ˈplæn | ə ˌriːəˈlɪstɪk ˌplæn]", stress_or_linking_mark: "We ˈneed‿°a ↘ˈplan, | °a ˌre·a·↘ˈlis·tic plan.", vn_pitfall: "Nhấn plan cả hai lần.", context_note: "plan lần hai là thông tin cũ nên hạ xuống.", meaning_vi: "Chúng ta cần một kế hoạch, một kế hoạch khả thi." }),
      ex({ id: "foc-did", word_or_phrase: "I did send the email.", ipa_ga: "/aɪ dɪd send ðiː ˈiːmeɪl/", ipa_ga_natural: "[aɪ ˈdɪd ˌsend ði ˌiːmeɪl]", stress_or_linking_mark: "I ↘ˈdid send the‿ʲˌe·mail.", vn_pitfall: "Đọc did nhẹ nên mất ý khẳng định lại.", context_note: "Phản bác khi ai đó nghĩ bạn chưa gửi.", meaning_vi: "Tôi có gửi email rồi mà.", ipa_source: "oxford" }),
    ],
    minimal_pairs: [
      pair("foc-red-car", "Cùng câu, khác điều được đính chính", ["I want the red car.", "/aɪ wɑːnt ðə red kɑːr/", "chiếc màu đỏ, không phải màu khác", { stress_or_linking_mark: "I want °the ↘ˈred car.", ipa_rp_note: "want /wɒnt/; car /kɑː(r)/." }], ["I want the red car.", "/aɪ wɑːnt ðə red kɑːr/", "chiếc ô tô, không phải thứ khác màu đỏ", { stress_or_linking_mark: "I want °the red ↘ˈcar.", ipa_rp_note: "want /wɒnt/; car /kɑː(r)/." }], "Nhấn cả red và car nên không rõ đang đối chiếu gì.", "Giọng máy đọc hai câu giống nhau; hãy tự nói và ghi âm để so."),
    ],
    drills: [
      { id: "foc-d1", kind: "read", prompt_vi: "Có người hỏi: Is the meeting on Monday? Bạn đính chính: It's on Tuesday. Nhấn từ nào?", options: ["It's", "on", "Tuesday"], answer_index: 2, explain_vi: "Tuesday thay cho Monday." },
      { id: "foc-d2", kind: "read", prompt_vi: "I didn't say HE took it. Người nói ngụ ý gì?", options: ["Người khác đã lấy", "Anh ấy mượn chứ không lấy", "Tôi chỉ viết ra thôi"], answer_index: 0, explain_vi: "Nhấn he: phần bị phủ nhận là ai lấy." },
      { id: "foc-d3", kind: "read", prompt_vi: "The lesion is in the left lobe. Người nghe ghi nhầm thành right. Bạn nhấn từ nào khi nhắc lại?", options: ["lesion", "left", "lobe"], answer_index: 1, explain_vi: "Nhấn đúng chỗ bị nhầm." },
      { id: "foc-d4", kind: "read", prompt_vi: "A: I bought a phone. B: What kind? A: A second-hand phone. Từ nào hạ giọng?", options: ["phone", "second-hand", "Không từ nào"], answer_index: 0, explain_vi: "phone đã được nhắc nên là thông tin cũ." },
    ],
    shadowing: ["foc-tea", "foc-left-kidney", "foc-new-info", "foc-did"],
    self_check: ["Tôi dời được trọng âm mà không nói to cả câu.", "Mọi từ sau trọng âm chính đều hạ giọng.", "Người nghe chỉ ra đúng từ tôi muốn đối chiếu."],
    sources: [src.PROMINENCE, src.KU_GROUPS],
  },
  {
    id: "p-listen-drills",
    intro_vi: "Mười câu nghe trộn các cặp dễ nhầm của tầng 2 và 3. Nghe tối đa hai lần rồi chọn, đừng đoán theo nghĩa.",
    sounds: "all",
    rules: [
      { title: "Biết trước cần nghe điểm nào", detail_vi: "Đọc các lựa chọn, tìm chỗ khác nhau (nguyên âm, âm đầu, âm cuối hay số âm tiết), rồi chỉ nghe đúng chỗ đó." },
      { title: "Âm cuối nghe qua nguyên âm", detail_vi: "Nguyên âm trước /b d ɡ v z/ dài hơn trước /p t k f s/. Nếu không nghe rõ phụ âm cuối, hãy nghe độ dài." },
      { title: "Sai thì quay lại bài gốc", detail_vi: "Mỗi câu gắn với một cặp âm đã học. Sai hai câu cùng loại thì ôn lại bài đó trước khi làm lại." },
    ],
    registers: { clear_vi: "Lần đầu: tốc độ 0,8× và từ đứng riêng.", natural_vi: "Khi đúng 8 câu trở lên: chuyển sang 1× rồi nghe các câu ví dụ." },
    examples: [
      ex({ id: "mix-bet-bat", word_or_phrase: "I bet the bat is black.", ipa_ga: "/aɪ bet ðə bæt ɪz blæk/", ipa_ga_natural: "[aɪ ˈbet̚ ðə ˈbæɾ ɪz ˈblæk]", stress_or_linking_mark: "I ˈbet °the ˈbat‿is ↘ˈblack.", vn_pitfall: "Đọc bet và bat như nhau.", context_note: "Câu luyện tai cho /e/ và /æ/.", meaning_vi: "Tôi cá là con dơi màu đen." }),
      ex({ id: "mix-vet-wet", word_or_phrase: "The vet got wet.", ipa_ga: "/ðə vet ɡɑːt wet/", ipa_ga_natural: "[ðə ˈvet̚ ɡɑːt̚ ˈwet]", ipa_rp_note: "got /ɡɒt/", stress_or_linking_mark: "°The ˈvet got ↘ˈwet.", vn_pitfall: "Dùng cùng một âm đầu cho vet và wet.", context_note: "/v/ có răng chạm môi; /w/ tròn môi, không chạm.", meaning_vi: "Bác sĩ thú y bị ướt." }),
      ex({ id: "mix-thin-tin", word_or_phrase: "a thin tin box", ipa_ga: "/ə θɪn tɪn bɑːks/", ipa_rp_note: "box /bɒks/", stress_or_linking_mark: "°a ˈthin ˈtin ˌbox", vn_pitfall: "Đọc thin và tin giống nhau.", context_note: "/θ/ hơi liên tục, /t/ bật hơi một lần.", meaning_vi: "một chiếc hộp thiếc mỏng" }),
      ex({ id: "mix-rope-robe", word_or_phrase: "a rope and a robe", ipa_ga: "/ə roʊp ænd ə roʊb/", ipa_ga_natural: "[ə ˈroʊp ən ə ˈroʊb]", ipa_rp_note: "rope /rəʊp/; robe /rəʊb/.", stress_or_linking_mark: "°a ˈrope‿°and‿°a ˈrobe", vn_pitfall: "Bỏ /p/ và /b/ cuối nên hai từ trùng nhau.", context_note: "Nguyên âm trong robe dài hơn.", meaning_vi: "một sợi dây và một chiếc áo choàng" }),
    ],
    minimal_pairs: [
      pair("mix-p-bet-bat", "/e/ và /æ/", ["bet", "/bet/", "cá cược"], ["bat", "/bæt/", "con dơi, gậy bóng chày"], "Miệng mở chưa đủ ở bat.", "Hàm hạ thấp hơn hẳn ở /æ/."),
      pair("mix-p-vet-wet", "/v/ và /w/", ["vet", "/vet/", "bác sĩ thú y"], ["wet", "/wet/", "ướt"], "Tròn môi ở cả hai.", "Nhìn gương: răng trên phải chạm môi dưới ở vet."),
      pair("mix-p-rope-robe", "/p/ và /b/ cuối từ", ["rope", "/roʊp/", "dây thừng", { ipa_rp_note: "/rəʊp/" }], ["robe", "/roʊb/", "áo choàng", { ipa_rp_note: "/rəʊb/" }], "Bỏ phụ âm cuối.", "Nghe độ dài nguyên âm: robe dài hơn."),
    ],
    drills: [
      { id: "mix-d1", kind: "listen", prompt_vi: "Nguyên âm: bạn nghe thấy từ nào?", audio_text: "bat", options: ["bet", "bat", "but"], answer_index: 1, explain_vi: "/æ/: miệng mở rộng." },
      { id: "mix-d2", kind: "listen", prompt_vi: "Nguyên âm: bạn nghe thấy từ nào?", audio_text: "live", options: ["live", "leave"], answer_index: 0, explain_vi: "/ɪ/ lỏng, không phải /iː/ căng." },
      { id: "mix-d3", kind: "listen", prompt_vi: "Âm đầu: bạn nghe thấy từ nào?", audio_text: "wet", options: ["vet", "bet", "wet"], answer_index: 2, explain_vi: "/w/: môi tròn, không có ma sát." },
      { id: "mix-d4", kind: "listen", prompt_vi: "Âm đầu: bạn nghe thấy từ nào?", audio_text: "thin", options: ["tin", "thin", "sin"], answer_index: 1, explain_vi: "/θ/: hơi liên tục qua đầu lưỡi và răng." },
      { id: "mix-d5", kind: "listen", prompt_vi: "Âm cuối: bạn nghe thấy từ nào?", audio_text: "robe", options: ["robe", "rope", "row"], answer_index: 0, explain_vi: "Nguyên âm dài, kết thúc bằng /b/." },
      { id: "mix-d6", kind: "listen", prompt_vi: "Âm cuối: bạn nghe thấy từ nào?", audio_text: "place", options: ["plays", "play", "place"], answer_index: 2, explain_vi: "Nguyên âm ngắn hơn và /s/ vô thanh." },
      { id: "mix-d7", kind: "listen", prompt_vi: "Âm đầu: bạn nghe thấy từ nào?", audio_text: "right", options: ["light", "right", "night"], answer_index: 1, explain_vi: "/r/: đầu lưỡi không chạm lợi." },
      { id: "mix-d8", kind: "listen", prompt_vi: "Số âm tiết: bạn nghe thấy từ nào?", audio_text: "support", options: ["support", "sport"], answer_index: 0, explain_vi: "Hai âm tiết, nhấn sau." },
      { id: "mix-d9", kind: "listen", prompt_vi: "Đuôi từ: bạn nghe thấy từ nào?", audio_text: "wanted", options: ["want", "wants", "wanted"], answer_index: 2, explain_vi: "Hai âm tiết, đuôi /ɪd/." },
      { id: "mix-d10", kind: "listen", prompt_vi: "Trọng âm: bạn nghe thấy số nào?", audio_text: "forty", options: ["14", "40"], answer_index: 1, explain_vi: "Nhấn âm tiết đầu: forty." },
    ],
    shadowing: ["mix-bet-bat", "mix-vet-wet", "mix-rope-robe"],
    self_check: ["Tôi đúng ít nhất 8 trên 10 câu ở tốc độ 1×.", "Tôi biết mình còn yếu ở cặp âm nào.", "Tôi chọn dựa vào âm nghe được, không dựa vào nghĩa."],
    sources: [src.CONSONANTS, src.DEVOICING, src.VN_FINALS],
  },
];
