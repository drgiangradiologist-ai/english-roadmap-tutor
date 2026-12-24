import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier C1. */
export const advancedLessons: GrammarLessonInput[] = [
  {
    id: "g-inversion",
    bigPicture: {
      purpose: "Đảo ngữ đưa một cụm phủ định hoặc giới hạn lên đầu câu rồi đảo trợ động từ lên trước chủ ngữ, để nhấn mạnh hoặc tạo giọng văn trang trọng.",
      diagram: {
        root: "Cụm nhấn mạnh + trợ động từ + S + V",
        branches: [
          { label: "Phủ định", note: "Never, Rarely, Under no circumstances" },
          { label: "Giới hạn với only", note: "Only then, Only when, Only by" },
          { label: "Vừa… thì…", note: "Hardly… when, No sooner… than" },
          { label: "Thay cho if", note: "Should, Were, Had" },
        ],
      },
    },
    forms: [
      { title: "Sau trạng ngữ phủ định, giới hạn", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "Never/Rarely/Seldom + trợ động từ + S + V", example: "Rarely do we see such a clear image." },
        { kind: "Cấu trúc", pattern: "Not only + trợ động từ + S + V, but S (also) + V", example: "Not only does it save time, but it also reduces errors." },
        { kind: "Cấu trúc", pattern: "Only when/after + mệnh đề + trợ động từ + S + V", example: "Only when the swelling went down did the fracture become visible." },
      ] },
      { title: "Hai việc nối nhau rất nhanh", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "Hardly/Scarcely + had + S + V3 + when + quá khứ đơn", example: "Hardly had the scan started when the alarm rang." },
        { kind: "Cấu trúc", pattern: "No sooner + had + S + V3 + than + quá khứ đơn", example: "No sooner had we sat down than the phone rang." },
      ] },
      { title: "Điều kiện bỏ if", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "Loại 1: Should + S + V", example: "Should you have any questions, please contact us." },
        { kind: "Cấu trúc", pattern: "Loại 2: Were + S (+ to V)", example: "Were the lesion larger, surgery would be considered." },
        { kind: "Cấu trúc", pattern: "Loại 3: Had + S + V3", example: "Had we known, we would have acted sooner." },
        { kind: "Phủ định", pattern: "not đứng sau chủ ngữ, không rút gọn", example: "Had it not been for your help, we would have failed." },
      ] },
    ],
    timelines: [
      { title: "Hardly… when, No sooner… than", example: "Hardly had the scan started when the alarm rang.", marks: [{ kind: "point", from: 24, label: "had started: xảy ra trước", tone: "second" }, { kind: "point", from: 32, label: "rang: xảy ra ngay sau đó" }] },
      { title: "Had + S + V3: quá khứ không có thật", example: "Had we known, we would have acted sooner.", marks: [{ kind: "point", from: 18, label: "Had we known: thực tế đã không biết", tone: "second", unreal: true }, { kind: "point", from: 40, label: "would have acted: kết quả không xảy ra", tone: "result", unreal: true }] },
    ],
    usages: [
      { level: "B2", title: "So/Neither + trợ động từ + S", explanation: "Dạng đảo ngữ quen thuộc nhất, dùng để đồng tình ngắn gọn.", examples: [{ en: "I don't like night shifts. — Neither do I.", vi: "Tôi không thích trực đêm. — Tôi cũng vậy.", register: "Spoken" }] },
      { level: "C1", title: "Nhấn mạnh trong bài viết, bài nói", explanation: "Một đoạn chỉ nên có một câu đảo ngữ; dùng dày sẽ gượng.", examples: [
        { en: "Never before have we had access to so much data.", vi: "Chưa bao giờ chúng ta có nhiều dữ liệu đến vậy.", register: "Written" },
        { en: "Only by comparing prior studies can we assess growth.", vi: "Chỉ khi so sánh với các lần chụp trước, chúng ta mới đánh giá được mức tăng kích thước.", register: "Academic" },
      ] },
      { level: "C1", title: "Quy định, cảnh báo trang trọng", explanation: "Hay gặp trong nội quy và hướng dẫn an toàn.", examples: [{ en: "Under no circumstances should metal objects be brought into the MRI room.", vi: "Trong mọi trường hợp không được mang vật kim loại vào phòng MRI.", register: "Written" }] },
      { level: "C1", title: "Thư từ trang trọng", explanation: "Should you… lịch sự hơn If you…", examples: [{ en: "Should you require further information, please do not hesitate to contact me.", vi: "Nếu cần thêm thông tin, xin vui lòng liên hệ với tôi.", register: "Written" }] },
    ],
    exceptions: [
      { level: "C1", title: "Only when, Not until: đảo ở mệnh đề chính", detail: "Only when he arrived did we start. Không đảo trong mệnh đề ngay sau only when.", examTrap: true },
      { level: "C1", title: "Only + chủ ngữ thì không đảo", detail: "Only the surgeon knows the answer. Ở đây only bổ nghĩa cho chủ ngữ, không phải trạng ngữ.", examTrap: true },
      { level: "C1", title: "No sooner đi với than, Hardly đi với when", detail: "No sooner là so sánh hơn nên cần than. Hardly và Scarcely đi với when.", examTrap: true },
      { level: "C1", title: "Cụm chỉ nơi chốn", detail: "Với động từ chỉ vị trí, di chuyển, đảo cả động từ chính, không thêm do/does: On the left is the liver. Không đảo khi chủ ngữ là đại từ: Here it is." },
    ],
    contrasts: [
      {
        a: { label: "Câu thường", meaning: "Trung tính", example: "We have never seen such a case." },
        b: { label: "Đảo ngữ", meaning: "Nhấn mạnh, trang trọng", example: "Never have we seen such a case." },
        takeaway: "Thông tin giống nhau, chỉ khác độ nhấn và văn phong.",
      },
      {
        a: { label: "Not until", meaning: "Đảo ngữ", example: "Not until 2020 did we buy the scanner." },
        b: { label: "It was not until… that", meaning: "Câu chẻ, không đảo", example: "It was not until 2020 that we bought the scanner." },
        takeaway: "Đã có It was… that thì giữ trật tự bình thường.",
      },
    ],
    tips: [
      "Coi cụm phủ định ở đầu câu như một từ hỏi: phần sau có trật tự giống câu hỏi, nhưng không có dấu hỏi.",
      "Bộ ba thay if là S–W–H: Should (loại 1), Were (loại 2), Had (loại 3).",
      "soonER … than: có -er thì đi với than.",
    ],
    vietlishWarnings: [
      { wrong: "Never I have seen this before.", correct: "Never have I seen this before.", why: "Never đứng đầu câu thì phải đảo trợ động từ.", vietlish: "'Chưa bao giờ tôi thấy…' trong tiếng Việt giữ nguyên trật tự nên dễ quên đảo." },
      { wrong: "Not only it saves time but also reduces cost.", correct: "Not only does it save time, but it also reduces cost.", why: "Cần trợ động từ does; saves trở về save." },
      { wrong: "Only when did he arrive we started.", correct: "Only when he arrived did we start.", why: "Đảo ở mệnh đề chính, không đảo trong mệnh đề when." },
      { wrong: "Hadn't we known, we would have failed.", correct: "Had we not known, we would have failed.", why: "Trong điều kiện đảo ngữ, not đứng sau chủ ngữ." },
    ],
    quickChecks: [
      { type: "choice", prompt: "Rarely ___ this condition in children.", options: ["we see", "do we see", "we do see"], answerIndex: 1, explanation: "Rarely đứng đầu câu nên đảo: do + we + see." },
      { type: "fill", prompt: "No sooner had the patient left ___ the results arrived.", hint: "một từ nối", answers: ["than"], explanation: "No sooner… than; Hardly… when." },
      { type: "choice", prompt: "Viết lại 'If we had known' ở dạng trang trọng, bỏ if:", options: ["Had we known", "Have we known", "Were we known"], answerIndex: 0, explanation: "Điều kiện loại 3 bỏ if: Had + S + V3." },
      { type: "choice", prompt: "Câu nào đúng?", options: ["Only when did the swelling go down we saw the fracture.", "Only when the swelling went down did we see the fracture.", "Only when the swelling went down we saw the fracture."], answerIndex: 1, explanation: "Only when + mệnh đề thường, rồi đảo ở mệnh đề chính: did we see." },
      { type: "fill", prompt: "___ you need any help, please call the front desk.", hint: "thay cho if, loại 1", answers: ["Should"], explanation: "Should + S + V thay cho If + S + V ở loại 1." },
    ],
  },
  {
    id: "g-nominalisation",
    bigPicture: {
      purpose: "Danh từ hóa biến một hành động hay tính chất (động từ, tính từ) thành danh từ, giúp câu cô đọng, khách quan và dễ nối với câu trước.",
      diagram: {
        root: "enlarge → enlargement",
        branches: [
          { label: "Động từ → danh từ", note: "compare → comparison" },
          { label: "Tính từ → danh từ", note: "accurate → accuracy" },
          { label: "Mệnh đề → cụm danh từ", note: "The lesion grew → The growth of the lesion" },
        ],
      },
    },
    forms: [
      { title: "Hậu tố hay gặp", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "V + -tion/-sion/-ation", example: "reduce → reduction · evaluate → evaluation" },
        { kind: "Cấu trúc", pattern: "V + -ment/-al/-ance", example: "assess → assessment · remove → removal · perform → performance" },
        { kind: "Cấu trúc", pattern: "Adj + -ity/-ness/-cy", example: "dense → density · weak → weakness · accurate → accuracy" },
        { kind: "Cấu trúc", pattern: "Không đổi dạng", example: "to increase → an increase · to change → a change" },
      ] },
      { title: "Từ mệnh đề sang cụm danh từ", level: "C1", rows: [
        { kind: "Cấu trúc", pattern: "S + V + O → The + N + of + O", example: "They removed the tumour → The removal of the tumour" },
        { kind: "Cấu trúc", pattern: "S + V + trạng từ → tính từ + N", example: "It improved rapidly → a rapid improvement" },
        { kind: "Cấu trúc", pattern: "because + mệnh đề → due to + cụm danh từ", example: "because the patient moved → due to patient movement" },
      ] },
    ],
    usages: [
      { level: "B2", title: "Tiêu đề và nhãn ngắn gọn", explanation: "Tiêu đề bài báo, biểu đồ, mục báo cáo hầu như là cụm danh từ.", examples: [{ en: "Evaluation of chest pain in adults", vi: "Đánh giá đau ngực ở người lớn", register: "Academic" }] },
      { level: "C1", title: "Nối với câu trước", explanation: "Gói ý của câu trước vào this/such + danh từ rồi nói tiếp.", examples: [{ en: "The nodule doubled in size. This increase suggests active disease.", vi: "Nốt tăng gấp đôi kích thước. Sự tăng này gợi ý bệnh đang tiến triển.", register: "Academic" }] },
      { level: "C1", title: "Giọng khách quan", explanation: "Đưa việc lên đầu, không cần nêu người làm.", examples: [{ en: "Comparison with previous studies is recommended.", vi: "Khuyến nghị so sánh với các lần khảo sát trước.", register: "Written" }] },
      { level: "C1", title: "Khi nói, nên dùng động từ", explanation: "Danh từ hóa làm lời nói nặng nề. Với bệnh nhân, hãy dùng câu có động từ.", examples: [{ en: "We'll compare this with your last scan.", vi: "Chúng tôi sẽ so sánh với lần chụp trước của anh/chị.", register: "Spoken" }] },
    ],
    exceptions: [
      { level: "C1", title: "Đừng lạm dụng", detail: "We conducted an investigation of… thường nên viết gọn: We investigated… Chỉ danh từ hóa khi cần nối ý hoặc cô đọng." },
      { level: "C1", title: "Danh từ đếm được hay không", detail: "an improvement, a reduction đếm được; information, evidence, progress không đếm được nên không có -s và không đi với a/an.", examTrap: true },
      { level: "B2", title: "Giới từ đi kèm thay đổi", detail: "increase/reduction IN (số lượng, kích thước), comparison WITH, effect ON, response TO, damage TO.", examTrap: true },
    ],
    contrasts: [
      {
        a: { label: "because + mệnh đề", meaning: "Theo sau là S + V", example: "The image is blurred because the patient moved." },
        b: { label: "because of / due to + cụm danh từ", meaning: "Theo sau là danh từ", example: "The image is blurred because of patient movement." },
        takeaway: "Có động từ chia thì: because. Chỉ có cụm danh từ: because of, due to.",
      },
      {
        a: { label: "affect (động từ)", meaning: "ảnh hưởng đến", example: "Motion affects image quality." },
        b: { label: "effect (danh từ)", meaning: "sự ảnh hưởng", example: "Motion has an effect on image quality." },
        takeaway: "affect = Action (hành động), effect = End result (kết quả).",
      },
    ],
    tips: [
      "Ba bước: tìm động từ chính, đổi sang danh từ, đổi trạng từ thành tính từ.",
      "Công thức nối câu học thuật: This + danh từ hóa + động từ (This finding suggests…).",
    ],
    vietlishWarnings: [
      { wrong: "The reduce of pain was significant.", correct: "The reduction in pain was significant.", why: "Sau the cần danh từ, và reduction đi với in.", vietlish: "'Sự giảm' chỉ thêm chữ 'sự', còn tiếng Anh phải đổi đuôi từ." },
      { wrong: "There are many evidences.", correct: "There is a lot of evidence.", why: "evidence không đếm được.", vietlish: "'Nhiều bằng chứng' khiến người học thêm -s." },
      { wrong: "Because of the patient moved, the image is blurred.", correct: "Because the patient moved, the image is blurred.", why: "because of không đi với mệnh đề có động từ chia thì." },
    ],
    quickChecks: [
      { type: "fill", prompt: "The ___ (remove) of the tumour took two hours.", hint: "danh từ của remove", answers: ["removal"], explanation: "remove → removal." },
      { type: "choice", prompt: "There was a significant reduction ___ pain.", options: ["of", "in", "on"], answerIndex: 1, explanation: "reduction in + thứ giảm đi (pain, size, risk)." },
      { type: "choice", prompt: "The scan was repeated ___ patient movement.", options: ["because", "due to", "although"], answerIndex: 1, explanation: "patient movement là cụm danh từ nên dùng due to." },
      { type: "choice", prompt: "Chọn câu cô đọng, trang trọng nhất cho 'It improved rapidly':", options: ["There was a rapid improvement.", "There was a rapidly improve.", "It was a rapidly improvement."], answerIndex: 0, explanation: "improve → improvement, trạng từ rapidly → tính từ rapid." },
    ],
  },
];
