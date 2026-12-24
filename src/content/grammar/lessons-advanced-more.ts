import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier C1: emphasis, mood, compression and cohesion. */
export const advancedMoreLessons: GrammarLessonInput[] = [
  {
    id: "g-cleft",
    bigPicture: {
      purpose: "Câu chẻ tách một câu thành hai phần để hướng sự chú ý vào đúng một thông tin, thường nhằm đối lập hoặc đính chính.",
      diagram: { root: "The scan revealed the tear.", branches: [
        { label: "It was … that", note: "It was the scan that revealed the tear." },
        { label: "What … was", note: "What the scan revealed was a tear." },
        { label: "All … is", note: "All we need is one more image." },
      ] },
    },
    forms: [
      { title: "It-cleft", level: "B2", rows: [
        { kind: "Khẳng định", pattern: "It + is/was + phần nhấn + that/who + …", example: "It was the nurse who noticed the error." },
        { kind: "Phủ định", pattern: "It + isn't/wasn't + phần nhấn + that/who + …", example: "It wasn't the drug that caused the rash." },
        { kind: "Nghi vấn", pattern: "Is/Was + it + phần nhấn + that/who + …?", example: "Was it yesterday that the pain started?" },
      ] },
      { title: "Wh-cleft", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "What + S + V + is/was + phần nhấn", example: "What we need is a second opinion." },
        { kind: "Cấu trúc", pattern: "What + S + do/did + is/was + (to) V", example: "What we did was (to) repeat the scan." },
        { kind: "Cấu trúc", pattern: "The reason (why) … is that … / The thing that … is …", example: "The reason I'm calling is that your results are ready." },
      ] },
      { title: "All-cleft", level: "C1", rows: [{ kind: "Cấu trúc", pattern: "All + S + V + is/was + phần nhấn", example: "All he wanted was some sleep." }] },
    ],
    usages: [
      { level: "B2", title: "Đính chính, đối lập", explanation: "Ngầm nói 'không phải cái khác'.", examples: [
        { en: "It's my left knee that hurts, not my right.", vi: "Đầu gối trái của tôi mới đau, không phải bên phải.", register: "Spoken" },
      ] },
      { level: "C1", title: "Dẫn vào ý chính khi nói", explanation: "What I'd like to do is… cho người nghe thời gian chuẩn bị.", examples: [
        { en: "What I'd like to do today is go through your results.", vi: "Hôm nay tôi muốn cùng anh/chị xem qua kết quả.", register: "Spoken" },
      ] },
      { level: "C1", title: "Nhấn phát hiện trong bài viết", explanation: "Dùng tiết kiệm, một lần cho một luận điểm.", examples: [
        { en: "It is the rate of growth, rather than the size, that matters.", vi: "Điều quan trọng là tốc độ phát triển, không phải kích thước.", register: "Academic" },
      ] },
    ],
    exceptions: [
      { level: "C1", title: "Động từ sau who/that theo phần được nhấn", detail: "It is the images that are unclear (không phải is). Nhưng to be ngay sau It luôn ở số ít.", examTrap: true },
      { level: "C1", title: "that hay when, where", detail: "It was in 2020 that we met. Khi nhấn thời gian hoặc nơi chốn, người bản xứ cũng dùng when, where; trong bài viết và bài thi, that là lựa chọn an toàn." },
      { level: "C1", title: "Đại từ được nhấn", detail: "Trang trọng: It was I who called. Khi nói: It was me who called." },
    ],
    contrasts: [
      { a: { label: "It-cleft", meaning: "Phần nhấn ở đầu", example: "It was stress that caused it." }, b: { label: "Wh-cleft", meaning: "Phần nhấn ở cuối", example: "What caused it was stress." }, takeaway: "Muốn đính chính: it-cleft. Muốn dẫn dắt rồi mới nói ý chính: wh-cleft." },
      { a: { label: "It was the doctor who called.", meaning: "Câu chẻ: chính bác sĩ, không phải ai khác", example: "It was the doctor who called." }, b: { label: "He is the doctor who called.", meaning: "Mệnh đề quan hệ: bác sĩ nào", example: "He is the doctor who called." }, takeaway: "Bỏ It was… who mà câu vẫn đúng (The doctor called) thì đó là câu chẻ." },
    ],
    tips: ["Thử bỏ 'It is/was' và 'that': phần còn lại phải ghép được thành câu bình thường.", "Có dùng 'chính… mới…' trong tiếng Việt thì nghĩ đến It was… that."],
    vietlishWarnings: [
      { wrong: "Is the doctor who decides.", correct: "It is the doctor who decides.", why: "Câu chẻ cần chủ ngữ giả it.", vietlish: "'Chính là bác sĩ quyết định' không có từ nào tương ứng với it." },
      { wrong: "What we need it is more time.", correct: "What we need is more time.", why: "Mệnh đề What… đã là chủ ngữ, không thêm it.", vietlish: "'Cái chúng ta cần đó là thêm thời gian'." },
      { wrong: "It was yesterday I met him that.", correct: "It was yesterday that I met him.", why: "that đứng ngay sau phần được nhấn." },
    ],
    quickChecks: [
      { type: "fill", prompt: "___ was the noise that woke me up.", hint: "chủ ngữ giả", answers: ["It"], explanation: "It-cleft: It was… that…" },
      { type: "choice", prompt: "___ surprised me was his calm voice.", options: ["That", "What", "It"], answerIndex: 1, explanation: "Wh-cleft: What surprised me was…" },
      { type: "choice", prompt: "It is the side effects that ___ me.", options: ["worries", "worry", "is worrying"], answerIndex: 1, explanation: "Động từ theo the side effects (số nhiều): worry." },
      { type: "choice", prompt: "Câu nào nhấn 'on Monday'?", options: ["It was on Monday that he fell.", "It was he that fell on Monday.", "What he did on Monday was fall."], answerIndex: 0, explanation: "Phần được nhấn đứng giữa It was và that." },
    ],
  },
  {
    id: "g-subjunctive",
    bigPicture: {
      purpose: "Thức giả định diễn tả điều được yêu cầu, đề nghị, mong muốn hoặc không có thật, tức là chưa phải sự thật.",
      diagram: { root: "Chưa phải sự thật", branches: [
        { label: "Đề nghị, yêu cầu", note: "recommend that he be…" },
        { label: "Cần thiết", note: "It is essential that she rest." },
        { label: "Ước, nuối tiếc", note: "I wish I knew. I wish I had known." },
        { label: "Như thể", note: "as if he were a doctor" },
      ] },
    },
    timelines: [
      { title: "wish + quá khứ đơn: trái hiện tại", example: "I wish I had more time.", marks: [{ kind: "span", from: 50, to: 72, label: "had more time: hiện tại không có thật", unreal: true }] },
      { title: "wish + had V3: trái quá khứ", example: "I wish I had asked earlier.", marks: [{ kind: "point", from: 25, label: "had asked: thực tế đã không hỏi", unreal: true }, { kind: "point", from: 60, label: "I wish: bây giờ thấy tiếc", tone: "second" }] },
    ],
    forms: [
      { title: "Động từ nguyên mẫu sau that", level: "C1", rows: [
        { kind: "Khẳng định", pattern: "S + recommend/suggest/insist/request + that + S + V (nguyên mẫu)", example: "We recommend that she see a specialist." },
        { kind: "Phủ định", pattern: "… that + S + not + V", example: "They asked that he not drive." },
        { kind: "Cấu trúc", pattern: "It is essential/vital/important + that + S + V (nguyên mẫu)", example: "It is vital that the patient be informed." },
      ] },
      { title: "wish / if only", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "Hiện tại: S + wish + S + V2 / were", example: "I wish I were taller." },
        { kind: "Cấu trúc", pattern: "Quá khứ: S + wish + S + had + V3", example: "I wish I had studied harder." },
        { kind: "Cấu trúc", pattern: "Mong người khác thay đổi: S + wish + S + would + V", example: "I wish he would stop smoking." },
      ] },
      { title: "as if, it's time, would rather", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "as if/as though + S + V2 / were", example: "She talks as if she knew everything." },
        { kind: "Cấu trúc", pattern: "It's (high) time + S + V2", example: "It's time we went home." },
        { kind: "Cấu trúc", pattern: "S + would rather + S khác + V2", example: "I'd rather you didn't smoke here." },
      ] },
    ],
    usages: [
      { level: "C1", title: "Khuyến nghị trong báo cáo, thư từ", explanation: "Động từ giữ nguyên mẫu cho mọi ngôi.", examples: [
        { en: "We recommend that the scan be repeated in six months.", vi: "Chúng tôi khuyến nghị chụp lại sau sáu tháng.", register: "Written" },
      ] },
      { level: "B2", title: "Mong ước, tiếc nuối", explanation: "if only mạnh hơn wish.", examples: [
        { en: "If only I had brought my old images!", vi: "Giá mà tôi mang theo phim cũ!", register: "Spoken" },
      ] },
      { level: "C1", title: "Thành ngữ cố định", explanation: "Học thuộc cả cụm.", examples: [
        { en: "If need be, we can call an interpreter.", vi: "Nếu cần, chúng tôi có thể gọi phiên dịch.", register: "Neutral" },
        { en: "Be that as it may, the risk remains.", vi: "Dù vậy đi nữa, nguy cơ vẫn còn.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "C1", title: "Không phải lúc nào cũng bắt buộc", detail: "Sau recommend, insist vẫn gặp động từ chia bình thường (that she sees), và tiếng Anh–Anh hay thêm should (that she should see). Văn trang trọng ưu tiên nguyên mẫu." },
      { level: "C1", title: "suggest, insist có hai nghĩa", detail: "Đề nghị: He suggested that she rest. Cho thấy, khẳng định sự thật: The scan suggests that she has pneumonia (chia thì bình thường).", examTrap: true },
      { level: "B2", title: "hope không phải wish", detail: "Điều có thể xảy ra dùng hope: I hope you feel better soon, không dùng wish.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "wish + quá khứ đơn", meaning: "Trái với hiện tại", example: "I wish I spoke French." }, b: { label: "wish + had V3", meaning: "Trái với quá khứ", example: "I wish I had learned French." }, takeaway: "Giống câu điều kiện: hiện tại lùi về V2, quá khứ lùi về had V3." },
      { a: { label: "It's time to V", meaning: "Đến lúc làm", example: "It's time to go." }, b: { label: "It's time + S + V2", meaning: "Đáng lẽ đã phải làm rồi", example: "It's time you went to bed." }, takeaway: "Câu thứ hai có ý trách nhẹ hoặc thúc giục." },
    ],
    tips: ["Sau recommend that…, hình dung có chữ should bị ẩn: that he (should) be.", "wish luôn 'lùi một bước' so với sự thật."],
    vietlishWarnings: [
      { wrong: "I recommend that he to see a doctor.", correct: "I recommend that he see a doctor.", why: "Sau recommend that + chủ ngữ là động từ nguyên mẫu, không có to." },
      { wrong: "I wish I can help you.", correct: "I wish I could help you.", why: "wish cần lùi thì: can → could.", vietlish: "'Ước gì tôi có thể giúp' không có dấu hiệu lùi thì." },
      { wrong: "I wish you will be better soon.", correct: "I hope you will be better soon.", why: "Điều có thể xảy ra dùng hope.", vietlish: "'Chúc' và 'mong' đều bị dịch thành wish." },
      { wrong: "The report suggests that he have a fracture.", correct: "The report suggests that he has a fracture.", why: "suggest nghĩa là 'cho thấy' thì chia bình thường." },
    ],
    quickChecks: [
      { type: "fill", prompt: "It is essential that every patient ___ (be) informed.", hint: "nguyên mẫu", answers: ["be"], explanation: "It is essential that + S + V nguyên mẫu: be." },
      { type: "choice", prompt: "I wish I ___ you yesterday.", options: ["called", "had called", "would call"], answerIndex: 1, explanation: "Trái với quá khứ: had + V3." },
      { type: "choice", prompt: "It's high time we ___ the old machine.", options: ["replace", "replaced", "will replace"], answerIndex: 1, explanation: "It's (high) time + S + quá khứ đơn." },
      { type: "choice", prompt: "The CT suggests that the patient ___ appendicitis.", options: ["have", "has", "had had"], answerIndex: 1, explanation: "suggest ở đây nghĩa là 'cho thấy' nên chia thì bình thường." },
      { type: "choice", prompt: "The doctor insisted that he ___ alcohol.", options: ["not drink", "not drinks", "not to drink"], answerIndex: 0, explanation: "Yêu cầu, phủ định: that + S + not + V nguyên mẫu." },
    ],
  },
  {
    id: "g-participle-clauses",
    bigPicture: {
      purpose: "Mệnh đề phân từ rút gọn một mệnh đề trạng ngữ khi hai vế có cùng chủ ngữ, giúp câu văn gọn và trang trọng hơn.",
      diagram: { root: "Hai vế cùng chủ ngữ", branches: [
        { label: "V-ing", note: "chủ động, cùng lúc hoặc lý do" },
        { label: "V3", note: "bị động, trạng thái" },
        { label: "Having + V3", note: "chủ động, xảy ra trước" },
        { label: "Having been + V3", note: "bị động, xảy ra trước" },
      ] },
    },
    timelines: [{ title: "Having + V3: xong việc này rồi mới đến việc kia", example: "Having reviewed the images, she called the surgeon.", marks: [{ kind: "point", from: 20, label: "having reviewed: xảy ra trước" }, { kind: "point", from: 38, label: "called: xảy ra sau", tone: "second" }] }],
    forms: [
      { title: "Chủ động", level: "C1", rows: [
        { kind: "Khẳng định", pattern: "V-ing …, S + V", example: "Feeling dizzy, he sat down." },
        { kind: "Khẳng định", pattern: "Having + V3 …, S + V", example: "Having finished work, she went home." },
        { kind: "Phủ định", pattern: "Not + V-ing / Not having + V3 …, S + V", example: "Not knowing the way, I asked for help." },
      ] },
      { title: "Bị động", level: "C1", rows: [
        { kind: "Khẳng định", pattern: "V3 …, S + V", example: "Treated early, the condition is rarely serious." },
        { kind: "Khẳng định", pattern: "Having been + V3 …, S + V", example: "Having been warned, he was careful." },
      ] },
      { title: "Giữ liên từ cho rõ nghĩa", level: "C1", rows: [{ kind: "Cấu trúc", pattern: "When/While/After/Before/If + V-ing hoặc V3", example: "When compared with the previous scan, the nodule is stable." }] },
    ],
    usages: [
      { level: "C1", title: "Lý do", explanation: "Thay cho because, as.", examples: [
        { en: "Being allergic to iodine, she could not have the injection.", vi: "Vì dị ứng i-ốt, cô ấy không thể tiêm.", register: "Written" },
      ] },
      { level: "C1", title: "Kết quả, đứng cuối câu", explanation: "Dấu phẩy + V-ing, hoặc thereby + V-ing.", examples: [
        { en: "The mass compresses the airway, causing shortness of breath.", vi: "Khối này chèn ép đường thở, gây khó thở.", register: "Academic" },
      ] },
      { level: "C1", title: "Điều kiện, so sánh trong báo cáo", explanation: "Các cụm quen thuộc: compared with, given, based on.", examples: [
        { en: "Given the patient's age, surgery was not advised.", vi: "Xét tuổi của bệnh nhân, phẫu thuật không được khuyến nghị.", register: "Academic" },
      ] },
      { level: "B2", title: "with + O + V-ing/V3", explanation: "Dùng khi hai vế khác chủ ngữ.", examples: [
        { en: "He lay still with his arms raised.", vi: "Anh ấy nằm yên, hai tay giơ lên.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "C1", title: "Phân từ treo (dangling participle)", detail: "Chủ ngữ của câu chính phải là người làm hành động V-ing. Sai: Looking at the scan, the tumour was clear (khối u không 'nhìn').", examTrap: true },
      { level: "C1", title: "Cụm được chấp nhận dù khác chủ ngữ", detail: "Generally speaking, Judging by, Considering, Assuming (that), Given." },
      { level: "C1", title: "Không rút gọn bằng V-ing khi việc đầu đã xong hẳn", detail: "Muốn nói rõ trước sau thì dùng Having + V3: Having read the letter, he left.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "V-ing", meaning: "Cùng lúc hoặc nối ngay", example: "Opening the door, he saw her." }, b: { label: "Having + V3", meaning: "Xong rồi mới đến", example: "Having opened the file, he read it twice." }, takeaway: "Cần nhấn 'xong việc trước đã': Having + V3." },
      { a: { label: "V-ing", meaning: "Chủ ngữ tự làm", example: "Using MRI, we found the tear." }, b: { label: "V3", meaning: "Chủ ngữ chịu tác động", example: "Used correctly, MRI is very safe." }, takeaway: "Hỏi chủ ngữ của câu chính: 'nó làm' hay 'nó được làm'?" },
    ],
    tips: ["Kiểm tra bằng cách đặt chủ ngữ câu chính vào trước phân từ: 'The tumour was looking at the scan'? Vô lý thì câu sai.", "V-ing chủ động, V3 bị động, Having là 'trước đó'."],
    vietlishWarnings: [
      { wrong: "Looking at the image, a fracture is seen.", correct: "Looking at the image, we can see a fracture.", why: "Người nhìn phải là chủ ngữ của câu chính.", vietlish: "'Nhìn vào hình, thấy có gãy xương' lược chủ ngữ được, tiếng Anh thì không." },
      { wrong: "Because feeling tired, she left.", correct: "Feeling tired, she left.", why: "Không dùng because trước phân từ (có thể nói Because she felt tired)." },
      { wrong: "Having not eaten, he felt weak. (kém tự nhiên)", correct: "Not having eaten, he felt weak.", why: "not thường đứng trước having." },
    ],
    quickChecks: [
      { type: "choice", prompt: "___ the report, she signed it.", options: ["Having read", "Having been read", "Read"], answerIndex: 0, explanation: "Cô ấy đọc xong rồi mới ký, chủ động: Having + V3." },
      { type: "choice", prompt: "___ from the side, the bone looks normal.", options: ["Seeing", "Seen", "Having seen"], answerIndex: 1, explanation: "Xương được nhìn (bị động): Seen." },
      { type: "choice", prompt: "Câu nào KHÔNG mắc lỗi phân từ treo?", options: ["Walking home, the rain started.", "Walking home, I got wet.", "Walking home, my phone rang."], answerIndex: 1, explanation: "Người đi bộ là I, trùng với chủ ngữ câu chính." },
      { type: "fill", prompt: "The vessel was blocked, ___ (cause) severe pain.", hint: "V-ing hoặc V3", answers: ["causing"], explanation: "Kết quả, chủ động: causing." },
    ],
  },
  {
    id: "g-parallelism",
    bigPicture: {
      purpose: "Các thành phần được liệt kê, so sánh hoặc nối bằng cặp liên từ phải có cùng dạng ngữ pháp, để câu cân đối và dễ đọc.",
      diagram: { root: "Cùng vai trò, cùng dạng", branches: [
        { label: "Liệt kê", note: "fast, safe and painless" },
        { label: "Cặp liên từ", note: "both … and, not only … but also" },
        { label: "So sánh", note: "Reading is easier than writing." },
      ] },
    },
    forms: [
      { title: "Liệt kê", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "N, N and N", example: "pain, swelling and redness" },
        { kind: "Cấu trúc", pattern: "V, V and V (cùng dạng)", example: "We reviewed, compared and reported the images." },
        { kind: "Cấu trúc", pattern: "to V, (to) V and (to) V", example: "to rest, eat well and exercise" },
      ] },
      { title: "Cặp liên từ", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "both A and B · either A or B · neither A nor B", example: "The test is both quick and cheap." },
        { kind: "Cấu trúc", pattern: "not only A but also B", example: "It affects not only the lungs but also the heart." },
        { kind: "Cấu trúc", pattern: "A rather than B", example: "We decided to wait rather than (to) operate." },
      ] },
      { title: "So sánh", level: "C1", rows: [{ kind: "Cấu trúc", pattern: "A + V + than/as + that/those of B", example: "The risk of CT is higher than that of ultrasound." }] },
    ],
    usages: [
      { level: "B2", title: "Mục tiêu, danh sách công việc", explanation: "Mọi gạch đầu dòng nên bắt đầu bằng cùng một từ loại.", examples: [
        { en: "Our goals are to reduce waiting time, improve safety and train staff.", vi: "Mục tiêu của chúng tôi là giảm thời gian chờ, nâng cao an toàn và đào tạo nhân viên.", register: "Written" },
      ] },
      { level: "C1", title: "Nối hai luận điểm", explanation: "Đặt cặp liên từ ngay trước hai phần cùng dạng.", examples: [
        { en: "The method is not only accurate but also inexpensive.", vi: "Phương pháp này không chỉ chính xác mà còn rẻ.", register: "Academic" },
      ] },
      { level: "C1", title: "Tạo nhịp khi nói trước đám đông", explanation: "Lặp cùng một cấu trúc ba lần dễ nhớ.", examples: [
        { en: "We listened, we learned and we improved.", vi: "Chúng tôi lắng nghe, học hỏi và cải thiện.", register: "Spoken" },
      ] },
    ],
    exceptions: [
      { level: "C1", title: "Vị trí của both, either, not only", detail: "Sai: It not only is fast but also cheap. Đúng: It is not only fast but also cheap.", examTrap: true },
      { level: "C1", title: "Giới từ dùng chung hay lặp lại", detail: "Dùng chung cho tất cả (in the liver, spleen and kidneys) hoặc lặp cho từng phần, không nửa nọ nửa kia." },
      { level: "C1", title: "So sánh cùng loại", detail: "The liver in adults is larger than that in children, không phải larger than children.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "Không song song", meaning: "Khó đọc", example: "She likes reading, to swim and music." }, b: { label: "Song song", meaning: "Cân đối", example: "She likes reading, swimming and listening to music." }, takeaway: "Viết các phần thẳng hàng dọc để kiểm tra." },
      { a: { label: "both … and", meaning: "Cả hai, động từ số nhiều", example: "Both the CT and the MRI are normal." }, b: { label: "either … or", meaning: "Một trong hai, theo danh từ gần nhất", example: "Either the CT or the MRI is enough." }, takeaway: "Cặp liên từ còn quyết định cách chia động từ." },
    ],
    tips: ["Tìm chữ and, or, but, than rồi nhìn sang hai bên: hai bên phải 'mặc đồng phục'.", "Bỏ từng phần và đọc lại: She likes to swim, She likes music… phần nào lệch sẽ lộ ra."],
    vietlishWarnings: [
      { wrong: "He is kind, patient and works carefully.", correct: "He is kind, patient and careful.", why: "Ba phần đều nên là tính từ.", vietlish: "Tiếng Việt không đổi dạng từ nên khó nhận ra chỗ lệch." },
      { wrong: "I enjoy to read and cooking.", correct: "I enjoy reading and cooking.", why: "Cả hai theo sau enjoy nên đều là V-ing." },
      { wrong: "The price here is lower than the hospital.", correct: "The price here is lower than that at the hospital.", why: "So giá với giá, không so giá với bệnh viện.", vietlish: "'Giá ở đây thấp hơn bệnh viện' nghe tự nhiên trong tiếng Việt." },
    ],
    quickChecks: [
      { type: "choice", prompt: "The treatment is safe, simple and ___.", options: ["effectively", "effective", "it has effect"], answerIndex: 1, explanation: "Ba tính từ song song: safe, simple, effective." },
      { type: "choice", prompt: "Câu nào đúng?", options: ["She not only speaks English but also French.", "She speaks not only English but also French.", "Not only she speaks English but also French."], answerIndex: 1, explanation: "not only và but also đứng ngay trước hai danh từ: English, French." },
      { type: "fill", prompt: "You can improve by reading, listening and ___ (practise).", hint: "cùng dạng", answers: ["practising", "practicing"], explanation: "Sau by, ba động từ đều ở dạng V-ing." },
      { type: "choice", prompt: "The density of the lesion is lower than ___ the liver.", options: ["of", "that of", "those of"], answerIndex: 1, explanation: "that thay cho the density (số ít)." },
    ],
  },
  {
    id: "g-linkers",
    bigPicture: {
      purpose: "Từ nối cho người đọc biết hai ý liên hệ thế nào. Chọn sai loại ngữ pháp của từ nối là lỗi phổ biến nhất ở trình độ cao.",
      diagram: { root: "Sau từ nối là gì?", branches: [
        { label: "Mệnh đề (S + V)", note: "although, whereas, while, since" },
        { label: "Danh từ / V-ing", note: "despite, due to, notwithstanding" },
        { label: "Câu mới, có dấu phẩy", note: "However, Nevertheless, Consequently" },
        { label: "Tính từ, trạng từ", note: "albeit" },
      ] },
    },
    forms: [
      { title: "Liên từ + mệnh đề", level: "B2", rows: [{ kind: "Cấu trúc", pattern: "although/whereas/while/since + S + V, S + V", example: "Although the pain was mild, he saw a doctor." }] },
      { title: "Giới từ + danh từ / V-ing", level: "B2", rows: [{ kind: "Cấu trúc", pattern: "despite/in spite of/due to/owing to + N / V-ing", example: "Despite the mild pain, he saw a doctor." }] },
      { title: "Trạng từ nối câu", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "Câu 1. However/Nevertheless/Consequently, câu 2.", example: "The test was negative. Nevertheless, we kept her overnight." },
        { kind: "Cấu trúc", pattern: "Câu 1; however, câu 2.", example: "The test was negative; however, symptoms persisted." },
      ] },
      { title: "Từ nối cô đọng", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "…, albeit + tính từ / trạng từ / cụm giới từ", example: "The change was real, albeit small." },
        { kind: "Cấu trúc", pattern: "…, thereby + V-ing", example: "The drug widens the vessels, thereby improving blood flow." },
      ] },
    ],
    usages: [
      { level: "B2", title: "Nhượng bộ", explanation: "Thừa nhận một ý rồi đưa ý mạnh hơn.", examples: [
        { en: "Although MRI takes longer, it gives more detail.", vi: "Dù MRI mất nhiều thời gian hơn, nó cho nhiều chi tiết hơn.", register: "Neutral" },
        { en: "The sample was small. Nevertheless, the results are promising.", vi: "Mẫu nhỏ. Tuy vậy, kết quả rất hứa hẹn.", register: "Academic" },
      ] },
      { level: "C1", title: "Đối lập hai đối tượng", explanation: "whereas, by contrast.", examples: [
        { en: "CT uses X-rays, whereas ultrasound uses sound waves.", vi: "CT dùng tia X, còn siêu âm dùng sóng âm.", register: "Academic" },
      ] },
      { level: "C1", title: "Kết quả", explanation: "therefore, consequently, hence, thus. Khi nói chỉ cần so.", examples: [
        { en: "The patient moved; consequently, the images were blurred.", vi: "Bệnh nhân cử động, do đó hình bị mờ.", register: "Written" },
      ] },
      { level: "C1", title: "Nói cụ thể, làm rõ ý", explanation: "namely, that is, in other words, in particular.", examples: [
        { en: "Two organs were affected, namely the liver and the spleen.", vi: "Hai cơ quan bị ảnh hưởng, cụ thể là gan và lách.", register: "Academic" },
      ] },
    ],
    exceptions: [
      { level: "B2", title: "However không nối hai câu bằng dấu phẩy", detail: "Sai: He was tired, however he worked. Dùng dấu chấm, dấu chấm phẩy, hoặc đổi sang but.", examTrap: true },
      { level: "B2", title: "despite không có of", detail: "despite the rain hoặc in spite of the rain; không nói despite of.", examTrap: true },
      { level: "C1", title: "Mơ hồ của since và while", detail: "since: vì hoặc từ khi; while: trong khi hoặc trong lúc. Trong bài báo, nếu dễ hiểu nhầm thì dùng because, whereas." },
      { level: "C1", title: "On the contrary khác By contrast", detail: "On the contrary bác bỏ ý vừa nêu. By contrast so sánh hai thứ khác nhau.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "although", meaning: "+ S + V", example: "Although it was late, we stayed." }, b: { label: "despite", meaning: "+ N / V-ing", example: "Despite the late hour, we stayed." }, takeaway: "Có động từ chia: although. Muốn giữ mệnh đề với despite: despite the fact that…" },
      { a: { label: "because", meaning: "+ S + V", example: "because he was ill" }, b: { label: "because of / due to", meaning: "+ N", example: "because of his illness" }, takeaway: "Nhìn phía sau từ nối trước khi chọn." },
    ],
    tips: ["Trước khi viết từ nối, hỏi: phía sau là câu, là danh từ, hay là một câu hoàn toàn mới?", "Một đoạn văn tốt không cần câu nào cũng bắt đầu bằng từ nối; ý rõ thì bỏ."],
    vietlishWarnings: [
      { wrong: "Although he was ill, but he came.", correct: "Although he was ill, he came.", why: "Chỉ dùng một từ nối.", vietlish: "Cặp 'mặc dù… nhưng…'." },
      { wrong: "Despite he was ill, he came.", correct: "Despite being ill, he came.", why: "despite + N/V-ing." },
      { wrong: "Beside, the scan is expensive.", correct: "Besides, the scan is expensive.", why: "beside = bên cạnh (vị trí); besides = hơn nữa.", vietlish: "'Bên cạnh đó' bị dịch thành beside." },
      { wrong: "On the other side, it is cheaper.", correct: "On the other hand, it is cheaper.", why: "Cụm cố định là on the other hand.", vietlish: "Dịch từng chữ 'mặt khác'." },
    ],
    quickChecks: [
      { type: "choice", prompt: "___ the bad weather, the clinic stayed open.", options: ["Although", "Despite", "However"], answerIndex: 1, explanation: "the bad weather là cụm danh từ: despite." },
      { type: "choice", prompt: "The lesion is small; ___, it should be followed up.", options: ["although", "nevertheless", "despite"], answerIndex: 1, explanation: "Sau dấu chấm phẩy và trước dấu phẩy là trạng từ nối: nevertheless." },
      { type: "fill", prompt: "He is very careful, ___ his brother is careless.", hint: "từ nối đối lập, bắt đầu bằng w", answers: ["whereas", "while"], explanation: "Đối lập hai người, theo sau là mệnh đề: whereas (hoặc while)." },
      { type: "choice", prompt: "There was some improvement, ___ slow.", options: ["albeit", "despite", "whereas"], answerIndex: 0, explanation: "albeit đi trực tiếp với tính từ." },
      { type: "choice", prompt: "The valve closes, thereby ___ backflow.", options: ["prevents", "to prevent", "preventing"], answerIndex: 2, explanation: "thereby + V-ing." },
    ],
  },
  {
    id: "g-ellipsis-substitution",
    bigPicture: {
      purpose: "Tỉnh lược bỏ đi phần người nghe đã biết; thay thế dùng một từ ngắn (one, so, do so, those) cho phần đó. Cả hai giúp câu không lặp và liền mạch.",
      diagram: { root: "Tránh lặp lại", branches: [
        { label: "Bỏ hẳn (tỉnh lược)", note: "She can swim, but I can't." },
        { label: "Thay danh từ", note: "one, ones, that, those" },
        { label: "Thay động từ", note: "do, do so" },
        { label: "Thay cả mệnh đề", note: "I think so. I hope not." },
      ] },
    },
    forms: [
      { title: "Tỉnh lược", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "trợ động từ, bỏ phần sau", example: "I haven't finished, but she has." },
        { kind: "Cấu trúc", pattern: "to, bỏ động từ", example: "You can leave if you want to." },
        { kind: "Cấu trúc", pattern: "cụm rút gọn: when/if + V3 hoặc tính từ", example: "Take one tablet when needed. Call me if necessary." },
      ] },
      { title: "Thay thế danh từ", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "a/the/this + (tính từ) + one(s)", example: "This image is clearer than the old one." },
        { kind: "Cấu trúc", pattern: "that of (số ít) / those of (số nhiều)", example: "The results were similar to those of earlier studies." },
      ] },
      { title: "Thay thế động từ, mệnh đề", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "do so", example: "Patients who wish to leave may do so." },
        { kind: "Cấu trúc", pattern: "think/hope/believe/suppose + so", example: "Is it serious? — I don't think so." },
        { kind: "Cấu trúc", pattern: "So/Neither + trợ động từ + S", example: "She was late, and so was I." },
      ] },
    ],
    usages: [
      { level: "B2", title: "Trả lời tự nhiên khi nói", explanation: "Không lặp cả câu hỏi.", examples: [
        { en: "Will it hurt? — I hope not.", vi: "Có đau không? — Hy vọng là không.", register: "Spoken" },
      ] },
      { level: "C1", title: "So sánh số liệu trong bài viết", explanation: "that/those thay cho danh từ đã nêu.", examples: [
        { en: "The sensitivity of MRI is higher than that of CT.", vi: "Độ nhạy của MRI cao hơn của CT.", register: "Academic" },
      ] },
      { level: "C1", title: "Hướng dẫn, quy định trang trọng", explanation: "do so thay cho cả cụm động từ.", examples: [
        { en: "Anyone who needs to reschedule should do so by Friday.", vi: "Ai cần đổi lịch thì nên đổi trước thứ Sáu.", register: "Written" },
      ] },
      { level: "C1", title: "Văn phong báo cáo ngắn", explanation: "Báo cáo hình ảnh thường lược be và mạo từ.", examples: [
        { en: "No pleural effusion. Heart size normal.", vi: "Không có tràn dịch màng phổi. Kích thước tim bình thường.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "B2", title: "one không thay danh từ không đếm được", detail: "I prefer hot water to cold (water), không nói cold one.", examTrap: true },
      { level: "B2", title: "hope not, nhưng don't think so", detail: "I hope not (không nói I don't hope so). I don't think so phổ biến hơn I think not.", examTrap: true },
      { level: "C1", title: "do so chỉ thay cho hành động", detail: "Không dùng cho động từ trạng thái: She likes it and I do too (không phải do so).", examTrap: true },
    ],
    contrasts: [
      { a: { label: "one", meaning: "Một cái cùng loại, bất kỳ", example: "I need a pen. Do you have one?" }, b: { label: "it", meaning: "Chính cái đó", example: "I have a pen. It is blue." }, takeaway: "Cùng loại: one. Đúng vật đó: it." },
      { a: { label: "So do I", meaning: "Đồng tình với câu khẳng định", example: "I like tea. — So do I." }, b: { label: "Neither do I", meaning: "Đồng tình với câu phủ định", example: "I don't like tea. — Neither do I." }, takeaway: "Trợ động từ phải khớp với câu trước." },
    ],
    tips: ["Trợ động từ cuối câu là 'cái móc' giữ phần bị bỏ: I can't, she has, they did.", "Số ít: that of. Số nhiều: those of."],
    vietlishWarnings: [
      { wrong: "I like tea. — Me too like.", correct: "I like tea. — So do I. / Me too.", why: "So + trợ động từ + S, hoặc chỉ Me too.", vietlish: "Dịch từng chữ 'Tôi cũng thích'." },
      { wrong: "Is he a doctor? — I think.", correct: "Is he a doctor? — I think so.", why: "Cần so để thay cho cả mệnh đề.", vietlish: "Tiếng Việt trả lời 'Tôi nghĩ vậy'; chữ 'vậy' chính là so." },
      { wrong: "The price of this car is higher than that car.", correct: "The price of this car is higher than that of that car.", why: "So giá với giá: that of." },
      { wrong: "I don't like coffee. — So do I.", correct: "I don't like coffee. — Neither do I.", why: "Đồng tình với câu phủ định dùng neither." },
    ],
    quickChecks: [
      { type: "choice", prompt: "Is it going to rain? — I hope ___.", options: ["not", "don't", "no"], answerIndex: 0, explanation: "I hope not = hy vọng là không." },
      { type: "choice", prompt: "Our results differ from ___ of other groups.", options: ["that", "those", "ones"], answerIndex: 1, explanation: "Thay cho results (số nhiều): those of." },
      { type: "fill", prompt: "I haven't seen it. — Neither ___ I.", hint: "trợ động từ", answers: ["have"], explanation: "Trợ động từ khớp với haven't: Neither have I." },
      { type: "choice", prompt: "Those who want to stop may ___ at any time.", options: ["do so", "so do", "do it so"], answerIndex: 0, explanation: "do so thay cho stop." },
      { type: "choice", prompt: "This mask is dirty. Can I have a clean ___?", options: ["it", "one", "that"], answerIndex: 1, explanation: "Một cái khác cùng loại, có tính từ phía trước: one." },
    ],
  },
  {
    id: "g-compound-adjectives",
    bigPicture: {
      purpose: "Tính từ ghép gộp hai hay nhiều từ thành một tính từ đứng trước danh từ, thay cho cả một mệnh đề quan hệ.",
      diagram: { root: "a scan enhanced with contrast → a contrast-enhanced scan", branches: [
        { label: "Danh từ + V3", note: "contrast-enhanced, image-guided" },
        { label: "Trạng từ/tính từ + V3", note: "well-defined, ill-defined" },
        { label: "Danh từ/tính từ + V-ing", note: "life-threatening, slow-growing" },
        { label: "Số + danh từ số ít", note: "a six-month follow-up" },
        { label: "Tính từ + danh từ-ed", note: "thin-walled, left-sided" },
      ] },
    },
    forms: [
      { title: "Kết thúc bằng V3 (bị động)", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "N + V3", example: "an ultrasound-guided biopsy" },
        { kind: "Cấu trúc", pattern: "well/ill/poorly/newly + V3", example: "a well-defined mass" },
      ] },
      { title: "Kết thúc bằng V-ing (chủ động)", level: "C1", rows: [{ kind: "Cấu trúc", pattern: "N/Adj + V-ing", example: "a life-threatening condition · a fast-growing city" }] },
      { title: "Số và kích thước", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "số + danh từ số ít (+ tính từ)", example: "a ten-minute walk · a two-year-old child" },
        { kind: "Cấu trúc", pattern: "số + đơn vị viết tắt (thường không gạch nối)", example: "a 5 mm nodule" },
      ] },
      { title: "Tính từ + danh từ thêm -ed", level: "C1", rows: [{ kind: "Cấu trúc", pattern: "Adj + N-ed", example: "a thin-walled cyst · a left-handed player" }] },
    ],
    usages: [
      { level: "B1", title: "Tuổi, thời gian, khoảng cách", explanation: "Danh từ trong cụm luôn ở số ít.", examples: [
        { en: "She has a three-year-old daughter.", vi: "Cô ấy có con gái ba tuổi.", register: "Neutral" },
      ] },
      { level: "C1", title: "Mô tả hình ảnh", explanation: "Gói đặc điểm vào trước danh từ để báo cáo ngắn gọn.", examples: [
        { en: "There is a well-defined, thin-walled cyst in the left kidney.", vi: "Có một nang bờ rõ, thành mỏng ở thận trái.", register: "Academic" },
      ] },
      { level: "C1", title: "Thiết kế nghiên cứu", explanation: "Các cụm cố định trong bài báo.", examples: [
        { en: "This was a double-blind, placebo-controlled trial.", vi: "Đây là thử nghiệm mù đôi, có đối chứng giả dược.", register: "Academic" },
      ] },
    ],
    exceptions: [
      { level: "C1", title: "Sau động từ to be thường bỏ gạch nối", detail: "a well-known doctor nhưng The doctor is well known.", examTrap: true },
      { level: "C1", title: "Trạng từ -ly không có gạch nối", detail: "a highly effective drug, a poorly defined lesion: không viết highly-effective.", examTrap: true },
      { level: "B1", title: "year old khi đứng sau danh từ", detail: "He is ten years old (có -s, không gạch nối). a ten-year-old boy (không -s, có gạch nối).", examTrap: true },
      { level: "C1", title: "Gạch nối tránh hiểu nhầm", detail: "a small-bowel obstruction = tắc ruột non; không có gạch nối có thể bị hiểu là 'tắc ruột, mức độ nhỏ'." },
    ],
    contrasts: [
      { a: { label: "V-ing", meaning: "Danh từ tự gây ra, tự làm", example: "a time-saving method" }, b: { label: "V3", meaning: "Danh từ được làm", example: "a computer-aided diagnosis" }, takeaway: "Phương pháp tiết kiệm thời gian: saving. Chẩn đoán được máy tính hỗ trợ: aided." },
      { a: { label: "a two-hour delay", meaning: "Tính từ ghép, số ít", example: "There was a two-hour delay." }, b: { label: "two hours", meaning: "Cụm danh từ, số nhiều", example: "We waited two hours." }, takeaway: "Đứng trước danh từ thì bỏ -s và thêm gạch nối." },
    ],
    tips: ["Đọc ngược từ phải sang trái để hiểu: contrast-enhanced CT = CT được tăng cường bằng thuốc tương phản.", "Tính từ không có số nhiều, nên danh từ nằm trong tính từ ghép cũng mất -s."],
    vietlishWarnings: [
      { wrong: "a five-years-old boy", correct: "a five-year-old boy", why: "Danh từ trong tính từ ghép ở số ít.", vietlish: "Thấy số năm nên thêm -s theo quy tắc số nhiều thông thường." },
      { wrong: "a man 40 years old with a broken leg", correct: "a 40-year-old man with a broken leg", why: "Trong báo cáo, tuổi thường đặt trước danh từ dưới dạng tính từ ghép.", vietlish: "Giữ trật tự 'người đàn ông 40 tuổi'." },
      { wrong: "a lesion growing slow", correct: "a slow-growing lesion", why: "Đặc điểm cố định nên đặt trước danh từ dưới dạng tính từ ghép." },
      { wrong: "a clearly-defined border", correct: "a clearly defined border", why: "Trạng từ -ly không cần gạch nối." },
    ],
    quickChecks: [
      { type: "choice", prompt: "It is a ___ course.", options: ["six-weeks", "six-week", "six week's"], answerIndex: 1, explanation: "Số + danh từ số ít, có gạch nối: six-week." },
      { type: "fill", prompt: "Stroke can be a life-___ (threaten) condition.", hint: "V-ing hoặc V3", answers: ["threatening"], explanation: "Bệnh gây đe dọa (chủ động): life-threatening." },
      { type: "choice", prompt: "Cách viết nào đúng?", options: ["a highly-sensitive test", "a highly sensitive test", "a high sensitive test"], answerIndex: 1, explanation: "Trạng từ -ly + tính từ: không gạch nối." },
      { type: "choice", prompt: "'Sinh thiết dưới hướng dẫn CT' là:", options: ["a CT-guiding biopsy", "a CT-guided biopsy", "a guide-CT biopsy"], answerIndex: 1, explanation: "Sinh thiết được CT hướng dẫn (bị động): CT-guided." },
    ],
  },
];
