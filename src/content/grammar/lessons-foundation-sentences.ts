import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier A1–A2: word classes, sentence patterns, comparison. */
export const foundationSentenceLessons: GrammarLessonInput[] = [
  {
    id: "g-parts-of-speech",
    bigPicture: {
      purpose: "Từ loại cho biết một từ làm việc gì trong câu, nhờ đó bạn biết đặt nó ở đâu và chọn đúng dạng.",
      diagram: { root: "4 từ loại chính", branches: [
        { label: "Danh từ (noun)", note: "người, vật, ý tưởng: doctor, image, pain" },
        { label: "Động từ (verb)", note: "hành động, trạng thái: work, have, know" },
        { label: "Tính từ (adjective)", note: "tả danh từ: clear, small, sick" },
        { label: "Trạng từ (adverb)", note: "tả động từ, tính từ: slowly, very" },
      ] },
    },
    forms: [
      { title: "Vị trí trong câu", level: "A1", rows: [
        { kind: "Cấu trúc", pattern: "a/the + tính từ + danh từ", example: "a small room" },
        { kind: "Cấu trúc", pattern: "S + be + tính từ", example: "The room is small." },
        { kind: "Cấu trúc", pattern: "S + động từ (+ O) + trạng từ", example: "She speaks English slowly." },
        { kind: "Cấu trúc", pattern: "very/really + tính từ hoặc trạng từ", example: "The image is very clear." },
      ] },
      { title: "Tính từ → trạng từ", level: "A2", rows: [
        { kind: "Cấu trúc", pattern: "tính từ + -ly", example: "slow → slowly · careful → carefully · easy → easily" },
        { kind: "Cấu trúc", pattern: "bất quy tắc", example: "good → well · fast → fast · hard → hard" },
      ] },
    ],
    usages: [
      { level: "A1", title: "Tính từ tả người, vật", explanation: "Đứng trước danh từ hoặc sau to be. Tính từ không thêm -s ở số nhiều.", examples: [
        { en: "I need a clean gown.", vi: "Tôi cần một áo choàng sạch.", register: "Spoken" },
        { en: "The rooms are small.", vi: "Các phòng đều nhỏ.", register: "Neutral" },
      ] },
      { level: "A2", title: "Trạng từ tả cách làm", explanation: "Trả lời câu hỏi 'làm như thế nào?'. Thường đứng sau động từ hoặc sau tân ngữ.", examples: [
        { en: "Please breathe slowly.", vi: "Xin hãy thở chậm.", register: "Spoken" },
        { en: "Read the instructions carefully.", vi: "Hãy đọc kỹ hướng dẫn.", register: "Written" },
      ] },
      { level: "A2", title: "Một từ, nhiều từ loại", explanation: "Nhìn vị trí để biết từ loại: sau a/the là danh từ, sau chủ ngữ là động từ.", examples: [
        { en: "I work at a clinic. The work is hard.", vi: "Tôi làm việc ở một phòng khám. Công việc vất vả.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "Tận cùng -ly nhưng là tính từ", detail: "friendly, lonely, lovely là tính từ: a friendly nurse. Không nói She speaks friendly.", examTrap: true },
      { level: "A2", title: "hard và hardly khác nghĩa", detail: "He works hard (chăm chỉ). He hardly works (hầu như không làm).", examTrap: true },
      { level: "A2", title: "Sau look, feel, sound, taste, smell dùng tính từ", detail: "You look tired. Không nói You look tiredly." },
    ],
    contrasts: [
      { a: { label: "good (tính từ)", meaning: "Tả danh từ", example: "Her English is good." }, b: { label: "well (trạng từ)", meaning: "Tả động từ", example: "She speaks English well." }, takeaway: "Tả cái gì: good. Tả làm thế nào: well." },
      { a: { label: "bored", meaning: "Người cảm thấy chán", example: "I am bored." }, b: { label: "boring", meaning: "Vật, việc gây chán", example: "The film is boring." }, takeaway: "-ed: cảm giác của người. -ing: tính chất của việc." },
    ],
    tips: ["Tiếng Việt: áo xanh. Tiếng Anh nói ngược lại: blue shirt. Tính từ luôn đi trước danh từ.", "Hỏi 'làm thế nào?' thì nghĩ đến đuôi -ly."],
    vietlishWarnings: [
      { wrong: "I have a car new.", correct: "I have a new car.", why: "Tính từ đứng trước danh từ.", vietlish: "Dịch theo trật tự 'xe mới'." },
      { wrong: "She speaks English very good.", correct: "She speaks English very well.", why: "Tả động từ speak nên cần trạng từ well.", vietlish: "Tiếng Việt dùng một chữ 'tốt' cho cả hai." },
      { wrong: "I very like coffee.", correct: "I like coffee very much.", why: "very không đứng trước động từ.", vietlish: "Dịch từng chữ 'tôi rất thích cà phê'." },
      { wrong: "They are kinds people.", correct: "They are kind people.", why: "Tính từ không có số nhiều." },
    ],
    quickChecks: [
      { type: "choice", prompt: "Please drive ___.", options: ["careful", "carefully", "care"], answerIndex: 1, explanation: "Tả động từ drive nên dùng trạng từ carefully." },
      { type: "choice", prompt: "Câu nào đúng?", options: ["It is a room big.", "It is a big room.", "It is big a room."], answerIndex: 1, explanation: "a + tính từ + danh từ." },
      { type: "fill", prompt: "He plays the guitar ___ (good).", hint: "đổi sang trạng từ", answers: ["well"], explanation: "Trạng từ của good là well." },
      { type: "choice", prompt: "You look ___. Are you OK?", options: ["tired", "tiredly", "tire"], answerIndex: 0, explanation: "Sau look (trông có vẻ) dùng tính từ." },
    ],
  },
  {
    id: "g-simple-sentence",
    bigPicture: {
      purpose: "Câu đơn tiếng Anh luôn có chủ ngữ và một động từ, theo trật tự S + V + O. Thiếu một trong hai là câu chưa hoàn chỉnh.",
      diagram: { root: "S + V + …", branches: [
        { label: "S + V", note: "The baby is sleeping." },
        { label: "S + V + O", note: "I need help." },
        { label: "S + be + tính từ/danh từ", note: "She is tired." },
        { label: "S + V + O + nơi chốn + thời gian", note: "I met him at work yesterday." },
      ] },
    },
    forms: [
      { title: "Với động từ thường", level: "A1", rows: [
        { kind: "Khẳng định", pattern: "S + V + O", example: "I drink coffee." },
        { kind: "Phủ định", pattern: "S + don't/doesn't + V + O", example: "I don't drink coffee." },
        { kind: "Nghi vấn", pattern: "Do/Does + S + V + O?", example: "Do you drink coffee?" },
      ] },
      { title: "Với to be", level: "A1", rows: [
        { kind: "Khẳng định", pattern: "S + am/is/are + tính từ / danh từ / nơi chốn", example: "The door is open." },
        { kind: "Phủ định", pattern: "S + am/is/are + not + …", example: "The door is not open." },
        { kind: "Nghi vấn", pattern: "Am/Is/Are + S + …?", example: "Is the door open?" },
      ] },
      { title: "Hai tân ngữ", level: "A2", rows: [
        { kind: "Cấu trúc", pattern: "S + give/send/show + người + vật", example: "She gave me the results." },
        { kind: "Cấu trúc", pattern: "S + give/send/show + vật + to + người", example: "She gave the results to me." },
      ] },
    ],
    usages: [
      { level: "A1", title: "Nói ai làm gì", explanation: "Người làm đứng trước động từ, vật chịu tác động đứng sau.", examples: [
        { en: "The nurse helps the patient.", vi: "Điều dưỡng giúp bệnh nhân.", register: "Neutral" },
      ] },
      { level: "A1", title: "Thêm nơi chốn và thời gian", explanation: "Trật tự tự nhiên: nơi chốn trước, thời gian sau. Thời gian cũng có thể đứng đầu câu.", examples: [
        { en: "I work at the hospital every day.", vi: "Tôi làm việc ở bệnh viện mỗi ngày.", register: "Neutral" },
        { en: "On Mondays, we have a meeting.", vi: "Thứ Hai chúng tôi có cuộc họp.", register: "Spoken" },
      ] },
      { level: "A2", title: "Nối hai câu đơn", explanation: "Dùng and, but, or, so để nối hai câu đủ S + V.", examples: [
        { en: "He was tired, so he went home.", vi: "Anh ấy mệt nên đã về nhà.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "A1", title: "Thời tiết, giờ giấc cần chủ ngữ it", detail: "It is raining. It is 8 o'clock. Không bỏ it.", examTrap: true },
      { level: "A2", title: "Không tách động từ và tân ngữ", detail: "I like English very much, không nói I like very much English.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "She is a doctor.", meaning: "be: chủ ngữ là ai, thế nào", example: "She is a doctor." }, b: { label: "She has a doctor.", meaning: "have: sở hữu, có", example: "She has a good doctor." }, takeaway: "'Là' dùng be, 'có' dùng have." },
      { a: { label: "because", meaning: "Chỉ dùng một từ nối", example: "Because it rained, I stayed home." }, b: { label: "so", meaning: "Nêu kết quả", example: "It rained, so I stayed home." }, takeaway: "Có because thì không có so trong cùng câu." },
    ],
    tips: ["Ai – làm gì – cái gì – ở đâu – khi nào: năm ô này gần như luôn theo đúng thứ tự.", "Viết xong, kiểm tra nhanh: câu có chủ ngữ chưa, có động từ chưa?"],
    vietlishWarnings: [
      { wrong: "Is raining.", correct: "It is raining.", why: "Câu tiếng Anh cần chủ ngữ.", vietlish: "Tiếng Việt nói 'Đang mưa' không cần chủ ngữ." },
      { wrong: "Although he was tired, but he worked.", correct: "Although he was tired, he worked.", why: "Một cặp mệnh đề chỉ cần một từ nối.", vietlish: "Dịch 'tuy… nhưng…'." },
      { wrong: "My mother she is a teacher.", correct: "My mother is a teacher.", why: "Không lặp lại chủ ngữ bằng đại từ." },
      { wrong: "I at home.", correct: "I am at home.", why: "Thiếu động từ to be.", vietlish: "'Tôi ở nhà': chữ 'ở' đã bao gồm nghĩa của be." },
    ],
    quickChecks: [
      { type: "choice", prompt: "Câu nào đúng trật tự?", options: ["I yesterday met him at work.", "I met him at work yesterday.", "I met at work him yesterday."], answerIndex: 1, explanation: "S + V + O + nơi chốn + thời gian." },
      { type: "fill", prompt: "___ is cold today.", hint: "chủ ngữ cho thời tiết", answers: ["It"], explanation: "Nói về thời tiết dùng chủ ngữ it." },
      { type: "choice", prompt: "Because I was sick, ___.", options: ["so I stayed home", "I stayed home", "stayed home"], answerIndex: 1, explanation: "Đã có because thì bỏ so, và mệnh đề vẫn cần chủ ngữ I." },
      { type: "choice", prompt: "She sent ___.", options: ["me an email", "an email me", "to me an email"], answerIndex: 0, explanation: "send + người + vật, hoặc send + vật + to + người." },
    ],
  },
  {
    id: "g-questions",
    bigPicture: {
      purpose: "Để hỏi, tiếng Anh đưa trợ động từ hoặc to be lên trước chủ ngữ. Từ hỏi như what, where đứng đầu câu.",
      diagram: { root: "Bạn cần câu trả lời gì?", branches: [
        { label: "Có / Không", note: "Do you smoke? Are you OK?" },
        { label: "Thông tin", note: "Where does it hurt?" },
        { label: "Hỏi về chủ ngữ", note: "Who called me?" },
      ] },
    },
    forms: [
      { title: "Câu hỏi Yes/No", level: "A1", rows: [
        { kind: "Nghi vấn", pattern: "Am/Is/Are + S + …?", example: "Are you ready?" },
        { kind: "Nghi vấn", pattern: "Do/Does/Did + S + V?", example: "Did you eat this morning?" },
        { kind: "Nghi vấn", pattern: "Can/Will/Should + S + V?", example: "Can you lie down?" },
      ] },
      { title: "Câu hỏi Wh-", level: "A1", rows: [
        { kind: "Nghi vấn", pattern: "Wh- + be + S?", example: "Where is the lift?" },
        { kind: "Nghi vấn", pattern: "Wh- + do/does/did + S + V?", example: "When did the pain start?" },
      ] },
      { title: "Hỏi về chủ ngữ", level: "A2", rows: [{ kind: "Nghi vấn", pattern: "Who/What + V (không có do/does/did)", example: "Who works here?" }] },
    ],
    usages: [
      { level: "A1", title: "Hỏi xác nhận", explanation: "Trả lời ngắn bằng đúng trợ động từ trong câu hỏi.", examples: [
        { en: "Do you have any allergies? — Yes, I do.", vi: "Anh/chị có dị ứng gì không? — Có.", register: "Spoken" },
      ] },
      { level: "A1", title: "Hỏi thông tin", explanation: "what (gì), where (ở đâu), when (khi nào), who (ai), why (tại sao), how (thế nào).", examples: [
        { en: "Where does it hurt?", vi: "Anh/chị đau ở đâu?", register: "Spoken" },
        { en: "Why are you here today?", vi: "Hôm nay anh/chị đến khám vì sao?", register: "Spoken" },
      ] },
      { level: "A2", title: "How + tính từ, trạng từ", explanation: "how long (bao lâu), how often (bao lâu một lần), how many/much (bao nhiêu), how old (bao nhiêu tuổi).", examples: [
        { en: "How long have you had this pain?", vi: "Anh/chị bị đau thế này bao lâu rồi?", register: "Spoken" },
        { en: "How often do you exercise?", vi: "Bạn tập thể dục thường xuyên thế nào?", register: "Neutral" },
      ] },
      { level: "B1", title: "Câu hỏi lịch sự, gián tiếp", explanation: "Sau Could you tell me…, trật tự trở về S + V như câu thường.", examples: [
        { en: "Could you tell me where the lift is?", vi: "Xin cho hỏi thang máy ở đâu?", register: "Spoken" },
      ] },
    ],
    exceptions: [
      { level: "A1", title: "Sau do/does/did là động từ nguyên mẫu", detail: "Did you go? Không nói Did you went?", examTrap: true },
      { level: "A2", title: "Who làm chủ ngữ không cần do", detail: "Who called you? (Ai gọi bạn?) nhưng Who did you call? (Bạn gọi ai?)", examTrap: true },
      { level: "A2", title: "Giới từ thường đứng cuối câu hỏi", detail: "Who are you waiting for? What are you looking at?" },
    ],
    contrasts: [
      { a: { label: "How many", meaning: "Danh từ đếm được", example: "How many patients are there?" }, b: { label: "How much", meaning: "Danh từ không đếm được, giá tiền", example: "How much water do you drink?" }, takeaway: "Đếm được từng cái: many. Không đếm được: much." },
      { a: { label: "What is he like?", meaning: "Tính cách, đặc điểm", example: "What is he like? — He's kind." }, b: { label: "What does he like?", meaning: "Sở thích", example: "What does he like? — Football." }, takeaway: "is … like: như thế nào. does … like: thích gì." },
    ],
    tips: ["Công thức QASV: Question word, Auxiliary (trợ động từ), Subject, Verb.", "Đã có did thì động từ chính không còn dấu vết quá khứ."],
    vietlishWarnings: [
      { wrong: "You are from where?", correct: "Where are you from?", why: "Từ hỏi đứng đầu câu.", vietlish: "Dịch theo 'Bạn đến từ đâu?', từ hỏi ở cuối." },
      { wrong: "Why you are late?", correct: "Why are you late?", why: "Cần đảo are lên trước you.", vietlish: "'Tại sao bạn đến muộn?' không đảo trật tự." },
      { wrong: "Did you slept well?", correct: "Did you sleep well?", why: "Sau did dùng nguyên mẫu." },
      { wrong: "How long time do you work here?", correct: "How long have you worked here?", why: "how long đã có nghĩa 'bao lâu', và việc kéo dài đến nay dùng hiện tại hoàn thành." },
    ],
    quickChecks: [
      { type: "fill", prompt: "Where ___ she live?", hint: "do / does", answers: ["does"], explanation: "she đi với does, live ở nguyên mẫu." },
      { type: "choice", prompt: "Câu nào đúng?", options: ["When the pain started?", "When did the pain start?", "When did the pain started?"], answerIndex: 1, explanation: "Wh- + did + S + động từ nguyên mẫu." },
      { type: "choice", prompt: "___ told you that?", options: ["Who", "Who did", "Whom did"], answerIndex: 0, explanation: "Who là chủ ngữ nên không cần did." },
      { type: "choice", prompt: "How ___ sugar do you take?", options: ["many", "much", "long"], answerIndex: 1, explanation: "sugar không đếm được nên dùng much." },
    ],
  },
  {
    id: "g-imperatives",
    bigPicture: {
      purpose: "Câu mệnh lệnh dùng để hướng dẫn, yêu cầu, khuyên hoặc cảnh báo. Câu bắt đầu ngay bằng động từ nguyên mẫu, không có chủ ngữ.",
      diagram: { root: "Động từ nguyên mẫu", branches: [
        { label: "Làm", note: "Breathe in." },
        { label: "Đừng làm", note: "Don't move." },
        { label: "Cùng làm", note: "Let's start." },
        { label: "Lịch sự", note: "Please sit down." },
      ] },
    },
    forms: [
      { title: "Nói với người nghe", level: "A1", rows: [
        { kind: "Khẳng định", pattern: "V (+ O)", example: "Hold your breath." },
        { kind: "Phủ định", pattern: "Don't + V", example: "Don't touch the machine." },
      ] },
      { title: "Rủ cùng làm", level: "A1", rows: [
        { kind: "Khẳng định", pattern: "Let's + V", example: "Let's take a break." },
        { kind: "Phủ định", pattern: "Let's not + V", example: "Let's not wait." },
      ] },
      { title: "Yêu cầu lịch sự", level: "A2", rows: [{ kind: "Nghi vấn", pattern: "Could/Can you + V, please?", example: "Could you turn onto your side, please?" }] },
    ],
    usages: [
      { level: "A1", title: "Hướng dẫn từng bước", explanation: "Dùng với first, then, after that. Rất hay gặp khi hướng dẫn bệnh nhân.", examples: [
        { en: "Take a deep breath. Now hold it.", vi: "Hít sâu vào. Giờ nín thở.", register: "Spoken" },
        { en: "Press the button to call the nurse.", vi: "Bấm nút để gọi điều dưỡng.", register: "Written" },
      ] },
      { level: "A1", title: "Cảnh báo, cấm", explanation: "Dùng Don't hoặc Never + V.", examples: [
        { en: "Don't move during the scan.", vi: "Đừng cử động trong khi chụp.", register: "Spoken" },
      ] },
      { level: "A2", title: "Giảm sắc thái ra lệnh", explanation: "Thêm please, hoặc đổi sang Could you…? khi nói với người lạ, bệnh nhân.", examples: [
        { en: "Could you remove your watch, please?", vi: "Anh/chị tháo đồng hồ giúp tôi nhé?", register: "Spoken" },
      ] },
      { level: "B1", title: "Mệnh lệnh + and/or: điều kiện ngắn", explanation: "Vế sau nêu kết quả.", examples: [
        { en: "Rest and you'll feel better.", vi: "Nghỉ ngơi đi rồi bạn sẽ thấy khỏe hơn.", register: "Spoken" },
      ] },
    ],
    exceptions: [
      { level: "A1", title: "Với tính từ cần be", detail: "Be careful. Be quiet. Don't be late.", examTrap: true },
      { level: "A2", title: "Vị trí của please", detail: "Đầu hoặc cuối câu: Please sit down. / Sit down, please. Ở cuối thì có dấu phẩy." },
    ],
    contrasts: [
      { a: { label: "Don't move.", meaning: "Yêu cầu trực tiếp", example: "Don't move." }, b: { label: "Please try not to move.", meaning: "Nhẹ nhàng, lịch sự hơn", example: "Please try not to move." }, takeaway: "Khẩn cấp thì nói ngắn; còn lại nên thêm please." },
      { a: { label: "Let's go.", meaning: "Rủ người nghe cùng làm", example: "Let's go." }, b: { label: "Let me go.", meaning: "Xin để tôi làm", example: "Let me check your name." }, takeaway: "Let's = chúng ta cùng. Let me = để tôi." },
    ],
    tips: ["Bỏ you đi, giữ lại động từ gốc: You sit down → Sit down.", "Bộ ba phòng chụp: Breathe in – Hold it – Breathe normally."],
    vietlishWarnings: [
      { wrong: "You don't move, please.", correct: "Please don't move.", why: "Câu mệnh lệnh không cần chủ ngữ you.", vietlish: "Dịch 'Anh đừng cử động nhé'." },
      { wrong: "Not move.", correct: "Don't move.", why: "Phủ định cần don't.", vietlish: "Dịch từng chữ 'không cử động'." },
      { wrong: "Let's to start.", correct: "Let's start.", why: "Sau let's dùng động từ nguyên mẫu không to." },
      { wrong: "Don't careless.", correct: "Don't be careless.", why: "careless là tính từ nên cần be." },
    ],
    quickChecks: [
      { type: "choice", prompt: "___ your breath, please.", options: ["Holding", "Hold", "To hold"], answerIndex: 1, explanation: "Mệnh lệnh bắt đầu bằng động từ nguyên mẫu." },
      { type: "fill", prompt: "Please ___ not eat before the test.", hint: "một từ, tạo phủ định", answers: ["do"], explanation: "Phủ định: do not (don't) + V." },
      { type: "choice", prompt: "Don't ___ afraid.", options: ["be", "is", "are"], answerIndex: 0, explanation: "afraid là tính từ nên cần be nguyên mẫu." },
      { type: "choice", prompt: "Cách nói lịch sự nhất với bệnh nhân:", options: ["Lie down!", "You lie down.", "Could you lie down, please?"], answerIndex: 2, explanation: "Could you…, please? nhẹ nhàng hơn câu mệnh lệnh trực tiếp." },
    ],
  },
  {
    id: "g-there-is",
    bigPicture: {
      purpose: "There is/are cho biết có người hoặc vật nào đó tồn tại ở một nơi. Dùng khi nhắc đến nó lần đầu.",
      diagram: { root: "Nói 'có'", branches: [
        { label: "Ở đâu đó có…", note: "There is a pharmacy near here." },
        { label: "Ai đó có… (sở hữu)", note: "I have a car." },
      ] },
    },
    forms: [
      { title: "Hiện tại", level: "A1", rows: [
        { kind: "Khẳng định", pattern: "There is + danh từ số ít / không đếm được", example: "There is a chair in the room." },
        { kind: "Khẳng định", pattern: "There are + danh từ số nhiều", example: "There are two beds." },
        { kind: "Phủ định", pattern: "There isn't a/any · There aren't any + N", example: "There aren't any seats." },
        { kind: "Nghi vấn", pattern: "Is there a/any…? · Are there any…?", example: "Is there a toilet on this floor?" },
      ] },
      { title: "Quá khứ và tương lai", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "There was/were + N", example: "There was a problem with the machine." },
        { kind: "Khẳng định", pattern: "There will be + N", example: "There will be a loud noise." },
      ] },
    ],
    usages: [
      { level: "A1", title: "Chỉ vị trí, chỉ đường", explanation: "Đi với in, on, near, next to.", examples: [
        { en: "There's a lift next to the reception desk.", vi: "Có thang máy cạnh quầy lễ tân.", register: "Spoken" },
      ] },
      { level: "A2", title: "Báo trước việc sẽ xảy ra", explanation: "Hữu ích khi trấn an bệnh nhân.", examples: [
        { en: "There will be a loud noise, but it won't hurt.", vi: "Sẽ có tiếng ồn lớn nhưng không đau.", register: "Spoken" },
      ] },
      { level: "B1", title: "Nêu điều thấy trên hình ảnh", explanation: "Mẫu câu mở đầu quen thuộc khi mô tả hình ảnh, biểu đồ.", examples: [
        { en: "There is a small nodule in the right lung.", vi: "Có một nốt nhỏ ở phổi phải.", register: "Academic" },
        { en: "There is no evidence of fracture.", vi: "Không thấy dấu hiệu gãy xương.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "Khi liệt kê nhiều thứ", detail: "Khi nói, người ta thường dùng There is / There's nếu vật đầu tiên là số ít: There is a bed and two chairs. Văn viết trang trọng có thể dùng There are." },
      { level: "A1", title: "Danh từ không đếm được đi với is", detail: "There is some water. There is a lot of information.", examTrap: true },
      { level: "A2", title: "no thay cho not any", detail: "There are no seats = There aren't any seats. Không dùng not và no cùng lúc." },
    ],
    contrasts: [
      { a: { label: "There is", meaning: "Tồn tại ở một nơi", example: "There is a book on the desk." }, b: { label: "have / has", meaning: "Ai đó sở hữu", example: "She has a book." }, takeaway: "'Trong phòng có': there is. 'Tôi có': I have." },
      { a: { label: "There is", meaning: "Nhắc đến lần đầu", example: "There is a clinic here." }, b: { label: "It is", meaning: "Nói tiếp về vật đã biết", example: "It is open until 5 p.m." }, takeaway: "Giới thiệu bằng there is, sau đó dùng it." },
    ],
    tips: ["Chủ ngữ của tiếng Việt là nơi chốn ('Trong phòng có…') thì tiếng Anh dùng There is/are.", "Một cái: is. Nhiều cái: are. Nước, thông tin, thời gian: is."],
    vietlishWarnings: [
      { wrong: "In the room has two beds.", correct: "There are two beds in the room.", why: "Nơi chốn không làm chủ ngữ của have.", vietlish: "Dịch từng chữ 'Trong phòng có hai giường'." },
      { wrong: "There is many people.", correct: "There are many people.", why: "people là số nhiều." },
      { wrong: "There have a problem.", correct: "There is a problem.", why: "Sau there dùng be, không dùng have.", vietlish: "Nghĩ 'có' = have." },
      { wrong: "There aren't no seats.", correct: "There aren't any seats.", why: "Không dùng hai từ phủ định." },
    ],
    quickChecks: [
      { type: "choice", prompt: "There ___ three patients in the waiting room.", options: ["is", "are", "have"], answerIndex: 1, explanation: "three patients là số nhiều nên dùng are." },
      { type: "fill", prompt: "Is ___ a pharmacy near here?", hint: "một từ", answers: ["there"], explanation: "Câu hỏi: Is there a…?" },
      { type: "choice", prompt: "Dịch 'Trong túi có một chìa khóa':", options: ["In the bag has a key.", "There is a key in the bag.", "The bag there is a key."], answerIndex: 1, explanation: "There is + vật + nơi chốn." },
      { type: "choice", prompt: "There ___ some information on the website.", options: ["is", "are", "were"], answerIndex: 0, explanation: "information không đếm được nên dùng is." },
    ],
  },
  {
    id: "g-comparison",
    bigPicture: {
      purpose: "So sánh hơn đặt hai đối tượng cạnh nhau; so sánh nhất chọn ra một đối tượng đứng đầu trong nhóm từ ba trở lên.",
      diagram: { root: "Tính từ dài hay ngắn?", branches: [
        { label: "Ngắn: thêm đuôi", note: "small – smaller – the smallest" },
        { label: "Dài: thêm từ", note: "accurate – more accurate – the most accurate" },
        { label: "Bất quy tắc", note: "good – better – the best" },
        { label: "Bằng nhau", note: "as clear as" },
      ] },
    },
    forms: [
      { title: "So sánh hơn", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "S + be + tính từ ngắn-er + than …", example: "This room is bigger than that one." },
        { kind: "Khẳng định", pattern: "S + be + more + tính từ dài + than …", example: "MRI is more expensive than X-ray." },
        { kind: "Phủ định", pattern: "S + be + not as + tính từ + as …", example: "It is not as painful as you think." },
        { kind: "Nghi vấn", pattern: "Be + S + tính từ-er / more … + than …?", example: "Is it faster than the old one?" },
      ] },
      { title: "So sánh nhất", level: "A2", rows: [{ kind: "Khẳng định", pattern: "the + tính từ ngắn-est / the most + tính từ dài (+ in/of …)", example: "She is the youngest doctor in the team." }] },
      { title: "So sánh bằng", level: "A2", rows: [{ kind: "Cấu trúc", pattern: "as + tính từ + as", example: "He is as tall as his father." }] },
    ],
    usages: [
      { level: "A2", title: "So hai đối tượng", explanation: "Dùng than. Nhấn mạnh bằng much, a lot; nói ít bằng a little.", examples: [
        { en: "Today I feel much better than yesterday.", vi: "Hôm nay tôi thấy khỏe hơn hôm qua nhiều.", register: "Spoken" },
      ] },
      { level: "A2", title: "Chọn nhất trong nhóm", explanation: "Dùng in với nơi chốn, tổ chức; of với nhóm vật, người, thời gian.", examples: [
        { en: "It is the busiest day of the week.", vi: "Đó là ngày bận nhất trong tuần.", register: "Neutral" },
      ] },
      { level: "B1", title: "So sánh với lần khảo sát trước", explanation: "Dùng khi theo dõi thay đổi.", examples: [
        { en: "The lesion is slightly larger than before.", vi: "Tổn thương hơi lớn hơn trước.", register: "Academic" },
      ] },
      { level: "B2", title: "Càng… càng…", explanation: "The + so sánh hơn + S + V, the + so sánh hơn + S + V.", examples: [
        { en: "The earlier we find it, the better.", vi: "Phát hiện càng sớm càng tốt.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "Chính tả", detail: "big → bigger (gấp đôi phụ âm), easy → easier (y đổi thành i), large → larger (đã có e)." },
      { level: "A2", title: "Không dùng more với -er", detail: "more better là sai; chỉ nói better hoặc much better.", examTrap: true },
      { level: "B1", title: "So sánh cùng loại với nhau", detail: "The density of the liver is higher than that of the spleen: so độ đậm với độ đậm, dùng that of.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "So sánh hơn", meaning: "Hai đối tượng, có than", example: "A is smaller than B." }, b: { label: "So sánh nhất", meaning: "Từ ba đối tượng, có the", example: "A is the smallest of the three." }, takeaway: "than đi với -er/more; the đi với -est/most." },
      { a: { label: "older", meaning: "Tuổi, dùng được với than", example: "He is older than me." }, b: { label: "elder", meaning: "Anh chị trong nhà, đứng trước danh từ", example: "my elder brother" }, takeaway: "elder không đi với than." },
    ],
    tips: ["Một âm tiết: thêm -er/-est. Từ ba âm tiết: thêm more/most. Hai âm tiết tận cùng -y: đổi thành -ier/-iest.", "Mỗi tính từ chỉ đội một mũ: hoặc more, hoặc -er."],
    vietlishWarnings: [
      { wrong: "This image is more clear than that one.", correct: "This image is clearer than that one.", why: "clear là tính từ ngắn nên thường thêm -er." },
      { wrong: "Today is hot more than yesterday.", correct: "Today is hotter than yesterday.", why: "Đuôi -er gắn vào tính từ.", vietlish: "Dịch theo trật tự 'nóng hơn'." },
      { wrong: "She is most careful person here.", correct: "She is the most careful person here.", why: "So sánh nhất cần the.", vietlish: "Tiếng Việt không có mạo từ nên hay quên the." },
      { wrong: "He is taller me.", correct: "He is taller than me.", why: "So sánh hơn cần than." },
    ],
    quickChecks: [
      { type: "fill", prompt: "This scanner is ___ (fast) than the old one.", hint: "so sánh hơn", answers: ["faster"], explanation: "fast là tính từ ngắn: faster than." },
      { type: "choice", prompt: "It is ___ exam of the year.", options: ["the more difficult", "the most difficult", "most difficult"], answerIndex: 1, explanation: "Nhất trong năm: the most + tính từ dài." },
      { type: "choice", prompt: "I feel ___ today.", options: ["more better", "much better", "more good"], answerIndex: 1, explanation: "better đã là so sánh hơn, nhấn mạnh bằng much." },
      { type: "fill", prompt: "He is as old ___ my father.", hint: "một từ", answers: ["as"], explanation: "So sánh bằng: as + tính từ + as." },
    ],
  },
];
