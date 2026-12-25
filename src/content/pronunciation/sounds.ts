import type { PronExample, PronSound } from "@/lib/pronunciation/types";
import { ex } from "./build";

/**
 * The General American inventory: 10 vowels, 2 r-vowels, 5 diphthongs, 24 consonants.
 * Articulation is described, never spelled with Vietnamese sounds.
 */
type Row = [symbol: string, id: string, word: string, ipa: string, meaning: string, lips: string, tongue: string, airflow: string, pitfall: string, spelling: string, extra?: Partial<PronExample>];
const make = (kind: PronSound["kind"], voiced: (symbol: string) => boolean) => ([symbol, id, word, ipa_ga, meaning_vi, lips, tongue, airflow, vn_pitfall, context_note, extra]: Row): PronSound => ({
  symbol,
  kind,
  voiced: voiced(symbol),
  articulation: { lips, tongue, airflow },
  example: ex({ id: `s-${id}`, word_or_phrase: word, ipa_ga, stress_or_linking_mark: word, vn_pitfall, context_note, meaning_vi, ...extra }),
});

const FREE = "Hơi ra tự do qua miệng, dây thanh rung.";
const vowels: Row[] = [
  ["iː", "i-long", "see", "/siː/", "nhìn thấy", "Kéo nhẹ sang hai bên, căng.", "Thân lưỡi nâng cao và đưa ra trước.", FREE, "Phát âm lỏng nên lẫn với /ɪ/.", "Hay viết là ee, ea, e, ie."],
  ["ɪ", "i-short", "sit", "/sɪt/", "ngồi", "Thả lỏng, không kéo.", "Thấp hơn và lùi hơn /iː/ một chút, lưỡi chùng.", FREE, "Dùng nguyên âm căng của /iː/ rồi chỉ đọc ngắn lại.", "Hay viết là i, đôi khi y (gym)."],
  ["e", "e", "bed", "/bed/", "cái giường", "Mở vừa, không tròn.", "Phía trước, cao vừa phải.", FREE, "Mở quá rộng nên lẫn với /æ/.", "Hay viết là e, ea (head)."],
  ["æ", "ae", "cat", "/kæt/", "con mèo", "Hàm hạ thấp, khóe miệng hơi kéo ngang.", "Phía trước và hạ thấp, đầu lưỡi sau răng dưới.", FREE, "Hàm hạ chưa đủ nên nghe thành /e/.", "Hay viết là a trong âm tiết đóng."],
  ["ʌ", "uh", "cup", "/kʌp/", "cái tách", "Thả lỏng, mở vừa.", "Nằm giữa miệng, hơi thấp.", FREE, "Đọc theo chữ u, làm tròn môi.", "Hay viết là u, o (son), ou (young)."],
  ["ɑː", "ah", "hot", "/hɑːt/", "nóng", "Hàm mở rộng, môi không tròn.", "Hạ thấp và lùi về sau.", FREE, "Tròn môi theo chữ o.", "Giọng Mỹ: o ngắn thường đọc /ɑː/.", { ipa_rp_note: "/hɒt/: môi hơi tròn, âm ngắn." }],
  ["ɔː", "aw", "saw", "/sɔː/", "đã nhìn thấy", "Tròn vừa phải.", "Lùi về sau, cao hơn /ɑː/.", FREE, "Thêm một âm lướt ở cuối thành /oʊ/.", "Hay viết là aw, au, al. Nhiều người Mỹ nhập âm này vào /ɑː/."],
  ["ʊ", "u-short", "book", "/bʊk/", "quyển sách", "Tròn nhẹ, thả lỏng.", "Lùi về sau, hơi cao, chùng.", FREE, "Chu môi căng như /uː/ rồi đọc ngắn.", "Hay viết là oo, u, ou (could)."],
  ["uː", "u-long", "food", "/fuːd/", "thức ăn", "Tròn và hơi đưa ra trước.", "Nâng cao phía sau, căng.", FREE, "Đọc chùng nên lẫn với /ʊ/.", "Hay viết là oo, u_e, ew, ue."],
  ["ə", "schwa", "about", "/əˈbaʊt/", "về, khoảng", "Thả lỏng hoàn toàn.", "Nằm nghỉ giữa miệng.", "Hơi nhẹ, dây thanh rung, rất ngắn.", "Đọc rõ theo mặt chữ.", "Chỉ có ở âm tiết không nhấn; mọi chữ nguyên âm đều có thể đọc /ə/.", { stress_or_linking_mark: "a·ˈbout" }],
];
const rVowels: Row[] = [
  ["ɜːr", "er-long", "bird", "/bɜːrd/", "con chim", "Hơi tròn.", "Thân lưỡi co lại, đầu lưỡi cong lên hoặc cụp xuống, không chạm vòm miệng.", "Dây thanh rung liên tục, chất /r/ có từ đầu đến cuối âm.", "Bỏ /r/, chỉ còn nguyên âm.", "Hay viết là ir, er, ur, or (work).", { ipa_rp_note: "/bɜːd/: không có /r/." }],
  ["ər", "er-weak", "doctor", "/ˈdɑːktər/", "bác sĩ", "Thả lỏng.", "Giống /ɜːr/ nhưng ngắn và nhẹ.", "Dây thanh rung, hơi nhẹ.", "Đọc rõ đuôi -or, -er thành âm tiết nhấn.", "Âm tiết không nhấn: -er, -or, -ar.", { stress_or_linking_mark: "ˈdoc·tor", ipa_rp_note: "/ˈdɒktə(r)/: chỉ có /r/ khi từ sau bắt đầu bằng nguyên âm." }],
];
const GLIDE = "Dây thanh rung liền mạch, nửa đầu mạnh hơn nửa sau.";
const diphthongs: Row[] = [
  ["eɪ", "ei", "late", "/leɪt/", "muộn", "Mở vừa rồi khép dần, hơi kéo ngang.", "Từ vị trí /e/ nâng dần lên /ɪ/.", GLIDE, "Dừng ở nửa đầu nên nghe thành let.", "Hay viết là a_e, ai, ay."],
  ["aɪ", "ai", "time", "/taɪm/", "thời gian", "Mở rộng rồi khép dần.", "Từ thấp nâng dần lên phía trước.", GLIDE, "Trượt xong thì bỏ phụ âm cuối: time, like, five.", "Hay viết là i_e, igh, y."],
  ["ɔɪ", "oi", "voice", "/vɔɪs/", "giọng nói", "Tròn rồi kéo ngang.", "Từ phía sau chuyển ra phía trước.", GLIDE, "Bỏ âm /s/ cuối sau khi trượt.", "Hay viết là oi, oy."],
  ["oʊ", "ou", "go", "/ɡoʊ/", "đi", "Tròn vừa rồi thu nhỏ dần.", "Từ giữa-sau nâng dần lên.", GLIDE, "Giữ môi yên nên thành một nguyên âm đơn.", "Hay viết là o, o_e, oa, ow.", { ipa_rp_note: "/ɡəʊ/: bắt đầu ở giữa miệng, môi chưa tròn." }],
  ["aʊ", "au", "now", "/naʊ/", "bây giờ", "Mở rộng rồi tròn dần.", "Từ thấp nâng dần về phía sau.", GLIDE, "Lẫn với /oʊ/ khi gặp chữ ow.", "Hay viết là ou, ow."],
];

const STOP = "Chặn kín hơi rồi thả.";
const RUB = "Hơi xát liên tục qua khe hẹp";
const consonants: Row[] = [
  ["p", "p", "pen", "/pen/", "cây bút", "Hai môi khép kín rồi mở.", "Nằm nghỉ.", `${STOP} Có luồng hơi mạnh ở đầu âm tiết nhấn.`, "Không bật hơi nên nghe thành /b/.", "Sau /s/ (spin) thì không bật hơi."],
  ["b", "b", "bad", "/bæd/", "tệ", "Hai môi khép kín rồi mở.", "Nằm nghỉ.", `${STOP} Dây thanh rung, không bật hơi.`, "Cuối từ đọc thành /p/ và rút ngắn nguyên âm.", "Chữ b câm trong lamb, debt."],
  ["t", "t", "tea", "/tiː/", "trà", "Theo nguyên âm đứng sau.", "Đầu lưỡi chạm lợi trên, sau răng.", `${STOP} Bật hơi ở đầu âm tiết nhấn.`, "Đặt lưỡi vào răng và không bật hơi.", "Giọng Mỹ: giữa hai nguyên âm, trước âm tiết không nhấn, thành âm vỗ [ɾ] (water)."],
  ["d", "d", "did", "/dɪd/", "đã làm", "Theo nguyên âm đứng sau.", "Đầu lưỡi chạm lợi trên.", `${STOP} Dây thanh rung.`, "Cuối từ đọc thành /t/ và rút ngắn nguyên âm.", "Đuôi -ed đọc /d/ sau âm hữu thanh."],
  ["k", "k", "key", "/kiː/", "chìa khóa", "Theo nguyên âm đứng sau.", "Cuống lưỡi chạm ngạc mềm.", `${STOP} Bật hơi ở đầu âm tiết nhấn.`, "Không bật hơi nên nghe thành /ɡ/.", "Hay viết là k, c, ck, ch (chemist)."],
  ["ɡ", "g", "get", "/ɡet/", "lấy", "Theo nguyên âm đứng sau.", "Cuống lưỡi chạm ngạc mềm.", `${STOP} Dây thanh rung.`, "Chỉ xát hơi mà không chặn kín.", "Hay viết là g, gg, gu (guess)."],
  ["f", "f", "fall", "/fɔːl/", "ngã", "Răng trên chạm nhẹ môi dưới.", "Nằm nghỉ.", `${RUB}, dây thanh không rung.`, "Bỏ khi đứng cuối từ: leaf, half.", "Hay viết là f, ph, gh (cough)."],
  ["v", "v", "van", "/væn/", "xe tải nhỏ", "Răng trên chạm nhẹ môi dưới.", "Nằm nghỉ.", `${RUB}, dây thanh rung.`, "Đọc thành /j/ (một số vùng), hoặc thành /f/ hay /p/ ở cuối từ.", "Cuối từ luôn viết -ve: five, live."],
  ["θ", "th-voiceless", "think", "/θɪŋk/", "nghĩ", "Hé nhẹ.", "Đầu lưỡi chạm mép răng trên hoặc ló nhẹ giữa hai răng.", `${RUB}, dây thanh không rung.`, "Chặn hơi thành âm tắc bật hơi, hoặc rút lưỡi thành /s/.", "Viết là th: think, health, month."],
  ["ð", "th-voiced", "this", "/ðɪs/", "này", "Hé nhẹ.", "Giống /θ/.", `${RUB}, dây thanh rung.`, "Đọc thành /d/ hoặc /z/.", "Viết là th, hay gặp ở từ chức năng: this, the, that."],
  ["s", "s", "six", "/sɪks/", "sáu", "Hơi kéo ngang.", "Đầu lưỡi gần lợi trên, chừa khe hẹp.", `${RUB}, dây thanh không rung.`, "Bỏ khi đứng cuối từ hoặc trong cụm.", "Hay viết là s, ss, c (city)."],
  ["z", "z", "zoo", "/zuː/", "sở thú", "Hơi kéo ngang.", "Giống /s/.", `${RUB}, dây thanh rung.`, "Đọc vô thanh thành /s/.", "Chữ s thường đọc /z/: is, days, please."],
  ["ʃ", "sh", "she", "/ʃiː/", "cô ấy", "Tròn, đưa ra trước.", "Thân lưỡi nâng lên sau lợi, khe rộng hơn /s/.", `${RUB}, dây thanh không rung.`, "Không tròn môi nên nghe thành /s/.", "Hay viết là sh, ti (station), ci (special)."],
  ["ʒ", "zh", "vision", "/ˈvɪʒn/", "thị lực", "Tròn, đưa ra trước.", "Giống /ʃ/.", `${RUB}, dây thanh rung.`, "Thay bằng /z/ hoặc /ʃ/.", "Hay viết là si, su: lesion, usual.", { stress_or_linking_mark: "ˈvi·sion" }],
  ["h", "h", "hat", "/hæt/", "cái mũ", "Theo nguyên âm đứng sau.", "Theo nguyên âm đứng sau.", "Hơi thở nhẹ qua thanh môn, dây thanh không rung.", "Xát quá mạnh ở họng.", "Chữ h câm trong hour, honest."],
  ["tʃ", "ch", "chin", "/tʃɪn/", "cái cằm", "Tròn nhẹ.", "Đầu lưỡi chặn sau lợi rồi hé ra.", "Chặn rồi xát ngay, bật hơi, dây thanh không rung.", "Chỉ chặn mà không xát.", "Hay viết là ch, tch, t(ure): picture."],
  ["dʒ", "j", "job", "/dʒɑːb/", "công việc", "Tròn nhẹ.", "Giống /tʃ/.", "Chặn rồi xát ngay, dây thanh rung.", "Bỏ phần chặn nên thành /z/, hoặc đọc vô thanh.", "Hay viết là j, g, dge.", { ipa_rp_note: "/dʒɒb/" }],
  ["m", "m", "man", "/mæn/", "người đàn ông", "Hai môi khép kín.", "Nằm nghỉ.", "Hơi ra qua mũi, dây thanh rung.", "Bỏ /m/ sau nguyên âm đôi: time, home.", "Hay viết là m, mm, mb (lamb)."],
  ["n", "n", "nine", "/naɪn/", "chín", "Theo nguyên âm.", "Đầu lưỡi chạm lợi trên.", "Hơi ra qua mũi, dây thanh rung.", "Bỏ /n/ sau nguyên âm đôi: nine, line; lẫn với /l/ theo phương ngữ.", "Hay viết là n, nn, kn (know)."],
  ["ŋ", "ng", "sing", "/sɪŋ/", "hát", "Theo nguyên âm.", "Cuống lưỡi chạm ngạc mềm.", "Hơi ra qua mũi, dây thanh rung.", "Thêm /ɡ/ hoặc /k/ vào sau.", "Viết là ng, hoặc n trước /k ɡ/ (think)."],
  ["l", "l", "feel", "/fiːl/", "cảm thấy", "Theo nguyên âm.", "Đầu lưỡi chạm lợi trên, hơi ra hai bên lưỡi.", "Dây thanh rung, không chặn hơi.", "Cuối từ bị bỏ hoặc thành /n/.", "Cuối từ, cuống lưỡi nâng thêm nên âm tối hơn: feel, school."],
  ["r", "r", "red", "/red/", "màu đỏ", "Tròn nhẹ.", "Đầu lưỡi cong lên nhưng không chạm đâu cả.", "Dây thanh rung, hơi ra đều, không rung lưỡi.", "Rung lưỡi, hoặc xát mạnh thành /z/.", "Giọng Mỹ đọc cả /r/ sau nguyên âm."],
  ["j", "y", "yes", "/jes/", "vâng", "Hơi kéo ngang.", "Thân lưỡi nâng gần ngạc cứng rồi hạ nhanh.", "Dây thanh rung, không xát.", "Xát mạnh thành /z/ hoặc /dʒ/.", "Có mặt ngầm trong use, few, music."],
  ["w", "w", "wet", "/wet/", "ướt", "Tròn nhỏ rồi mở nhanh.", "Cuống lưỡi nâng về ngạc mềm.", "Dây thanh rung, không xát.", "Cho răng chạm môi nên thành /v/.", "Hay viết là w, wh, qu (/kw/)."],
];
const VOICELESS = new Set(["p", "t", "k", "f", "θ", "s", "ʃ", "h", "tʃ"]);

export const sounds: PronSound[] = [
  ...vowels.map(make("vowel", () => true)),
  ...rVowels.map(make("r-vowel", () => true)),
  ...diphthongs.map(make("diphthong", () => true)),
  ...consonants.map(make("consonant", (s) => !VOICELESS.has(s))),
];
