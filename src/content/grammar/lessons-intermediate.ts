import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier B1–B2. */
export const intermediateLessons: GrammarLessonInput[] = [
  {
    id: "g-conditionals",
    bigPicture: {
      purpose: "Câu điều kiện nối một điều kiện (vế if) với kết quả. Thì của động từ cho biết điều đó luôn đúng, có thể xảy ra, chỉ là tưởng tượng, hay đã lỡ mất.",
      diagram: {
        root: "Điều kiện này có thật không?",
        branches: [
          { label: "Loại 0: luôn đúng", note: "If + hiện tại, hiện tại" },
          { label: "Loại 1: có thể xảy ra", note: "If + hiện tại, will + V" },
          { label: "Loại 2: tưởng tượng ở hiện tại", note: "If + quá khứ đơn, would + V" },
          { label: "Loại 3: đã lỡ trong quá khứ", note: "If + had V3, would have V3" },
          { label: "Hỗn hợp", note: "quá khứ khác đi, hiện tại khác đi" },
        ],
      },
    },
    timelines: [
      { title: "Loại 1: có thể xảy ra", example: "If you move, the image will be blurry.", now: 35, marks: [{ kind: "point", from: 58, label: "If you move: có thể xảy ra", tone: "second" }, { kind: "point", from: 80, label: "will be blurry: kết quả sau đó", tone: "result" }] },
      { title: "Loại 2: trái với hiện tại", example: "If I had more time, I would study every day.", marks: [{ kind: "span", from: 48, to: 72, label: "had more time: tưởng tượng, thực tế không có", tone: "second", unreal: true }, { kind: "span", from: 60, to: 90, label: "would study: kết quả tưởng tượng", tone: "result", unreal: true }] },
      { title: "Loại 3: trái với quá khứ", example: "If we had seen it earlier, we would have treated it.", marks: [{ kind: "point", from: 15, label: "had seen: điều đã không xảy ra", tone: "second", unreal: true }, { kind: "point", from: 38, label: "would have treated: kết quả cũng không xảy ra", tone: "result", unreal: true }] },
      { title: "Hỗn hợp: quá khứ khác đi, bây giờ khác đi", example: "If I had slept well, I wouldn't be tired now.", marks: [{ kind: "point", from: 25, label: "had slept: quá khứ không có thật", tone: "second", unreal: true }, { kind: "point", from: 60, label: "wouldn't be tired: kết quả ở hiện tại", tone: "result", unreal: true }] },
    ],
    forms: [
      { title: "Loại 0", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "If + S + V (hiện tại đơn), S + V (hiện tại đơn)", example: "If you heat ice, it melts." },
        { kind: "Phủ định", pattern: "If + S + don't/doesn't + V, S + V", example: "If I don't sleep, I feel terrible." },
        { kind: "Nghi vấn", pattern: "Do/Does + S + V + if …?", example: "Does it hurt if I press here?" },
      ] },
      { title: "Loại 1", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "If + S + V (hiện tại đơn), S + will/can/may + V", example: "If you feel pain, I will stop the scan." },
        { kind: "Phủ định", pattern: "If + S + don't/doesn't + V, S + won't + V", example: "If you don't move, it won't take long." },
        { kind: "Nghi vấn", pattern: "What will + S + V + if …?", example: "What will you do if the test is positive?" },
      ] },
      { title: "Loại 2", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "If + S + V2/ed (were), S + would/could/might + V", example: "If I were you, I would see a doctor." },
        { kind: "Phủ định", pattern: "If + S + didn't + V, S + wouldn't + V", example: "If it didn't hurt, I wouldn't worry." },
        { kind: "Nghi vấn", pattern: "What would + S + V + if …?", example: "What would you do if you had a day off?" },
      ] },
      { title: "Loại 3", level: "B2", rows: [
        { kind: "Khẳng định", pattern: "If + S + had + V3, S + would/could have + V3", example: "If I had known, I would have called you." },
        { kind: "Phủ định", pattern: "If + S + hadn't + V3, S + wouldn't have + V3", example: "If he hadn't come early, we wouldn't have found it." },
        { kind: "Nghi vấn", pattern: "Would + S + have + V3 + if …?", example: "Would you have come if I had asked?" },
      ] },
      { title: "Hỗn hợp (quá khứ → hiện tại)", level: "B2", rows: [{ kind: "Cấu trúc", pattern: "If + S + had + V3, S + would + V (now)", example: "If she had taken the job, she would be in Hanoi now." }] },
    ],
    usages: [
      { level: "A2", title: "Loại 0: quy luật, hướng dẫn", explanation: "If gần nghĩa với when. Vế chính có thể là câu mệnh lệnh.", examples: [
        { en: "If the light is red, don't open the door.", vi: "Nếu đèn đỏ thì đừng mở cửa.", register: "Neutral" },
      ] },
      { level: "B1", title: "Loại 1: việc có thể xảy ra", explanation: "Dùng để dặn dò, cảnh báo, hứa. Đây là loại dùng nhiều nhất với bệnh nhân.", examples: [
        { en: "If you hold your breath, the image will be clear.", vi: "Nếu anh/chị nín thở, ảnh sẽ rõ.", register: "Spoken" },
        { en: "If symptoms persist, further imaging may be needed.", vi: "Nếu triệu chứng kéo dài, có thể cần chụp thêm.", register: "Written" },
      ] },
      { level: "B1", title: "Loại 2: tưởng tượng, lời khuyên", explanation: "Điều trái với hiện tại hoặc rất khó xảy ra. If I were you là lời khuyên lịch sự.", examples: [
        { en: "If I spoke English well, I would present at the conference.", vi: "Nếu tôi nói tiếng Anh tốt, tôi sẽ báo cáo ở hội nghị.", register: "Spoken" },
      ] },
      { level: "B2", title: "Loại 3: tiếc nuối, rút kinh nghiệm", explanation: "Điều đã không xảy ra trong quá khứ và kết quả cũng không có thật.", examples: [
        { en: "If the earlier scan had been available, the change would have been obvious.", vi: "Nếu có phim chụp trước đó thì sự thay đổi đã rất rõ.", register: "Academic" },
      ] },
      { level: "B2", title: "Từ thay thế if", explanation: "unless = if… not; provided (that), as long as = miễn là; in case = phòng khi; otherwise = nếu không thì.", examples: [
        { en: "You can go home, provided that you rest.", vi: "Bạn có thể về nhà, miễn là bạn nghỉ ngơi.", register: "Neutral" },
        { en: "Please stay still; otherwise, we will have to repeat the scan.", vi: "Xin nằm yên, nếu không chúng tôi sẽ phải chụp lại.", register: "Spoken" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "Vế if không dùng will", detail: "If it rains (không phải If it will rain). Ngoại lệ: will chỉ sự sẵn lòng trong lời đề nghị lịch sự, If you will follow me, please.", examTrap: true },
      { level: "B1", title: "were cho mọi ngôi ở loại 2", detail: "Văn viết trang trọng dùng If I/he/she/it were. Khi nói thân mật, nhiều người dùng was; riêng If I were you gần như cố định." },
      { level: "B1", title: "Dấu phẩy", detail: "Vế if đứng trước thì có dấu phẩy; đứng sau thì không: I will stop if you feel pain." },
      { level: "B2", title: "unless đã mang nghĩa phủ định", detail: "Unless you rest (không phải Unless you don't rest) = If you don't rest.", examTrap: true },
      { level: "C1", title: "Bỏ if bằng đảo ngữ", detail: "Should you need…, Were I…, Had we known… Xem bài Đảo ngữ." },
    ],
    contrasts: [
      {
        a: { label: "Loại 1", meaning: "Có thật, có thể xảy ra", example: "If the patient is allergic, we will do the scan without contrast." },
        b: { label: "Loại 2", meaning: "Giả định, khó xảy ra hoặc trái hiện tại", example: "If I were allergic, I would tell the doctor." },
        takeaway: "Hỏi 'chuyện này có thể xảy ra thật không?'. Có: loại 1. Chỉ tưởng tượng: loại 2.",
      },
      {
        a: { label: "if", meaning: "Chỉ làm khi điều kiện xảy ra", example: "I'll take an umbrella if it rains." },
        b: { label: "in case", meaning: "Làm trước để phòng xa", example: "I'll take an umbrella in case it rains." },
        takeaway: "in case = đề phòng, việc chuẩn bị xảy ra trước.",
      },
    ],
    tips: [
      "If và will không đứng chung một vế. Thấy if thì will chuyển sang vế kia.",
      "Càng xa thực tế, động từ càng lùi về quá khứ: is → were → had been.",
      "Loại 3 có hai chữ 'ha': had V3 ở vế if, have V3 ở vế chính.",
    ],
    vietlishWarnings: [
      { wrong: "If you will move, the image will be blurry.", correct: "If you move, the image will be blurry.", why: "Vế if của loại 1 dùng hiện tại đơn.", vietlish: "Tiếng Việt nói 'nếu anh sẽ…' hoặc 'nếu… thì sẽ…' nên dễ thêm will vào cả hai vế." },
      { wrong: "If I would have time, I would help you.", correct: "If I had time, I would help you.", why: "would thuộc về vế kết quả, vế if dùng quá khứ đơn." },
      { wrong: "If you feel dizzy, so tell me.", correct: "If you feel dizzy, tell me.", why: "Tiếng Anh không cần từ nối thứ hai.", vietlish: "Dịch 'nếu… thì…' thành if… so…" },
      { wrong: "Unless you don't rest, you will get worse.", correct: "Unless you rest, you will get worse.", why: "unless đã có nghĩa phủ định." },
    ],
    quickChecks: [
      { type: "choice", prompt: "If you ___ pain, I will stop the scan.", options: ["will feel", "feel", "felt"], answerIndex: 1, explanation: "Loại 1: vế if dùng hiện tại đơn, vế chính dùng will + V." },
      { type: "fill", prompt: "If I ___ (be) you, I would ask for a second opinion.", hint: "dạng trang trọng của be ở loại 2", answers: ["were"], explanation: "Loại 2 với be: were cho mọi ngôi, nhất là trong If I were you." },
      { type: "choice", prompt: "Bệnh nhân có thể dị ứng thuốc cản quang, chuyện thường gặp. Chọn câu phù hợp nhất:", options: ["If the patient is allergic, we will scan without contrast.", "If the patient were allergic, we would scan without contrast.", "If the patient had been allergic, we would have scanned without contrast."], answerIndex: 0, explanation: "Chuyện có thật, có thể xảy ra nên dùng loại 1. Loại 2 đúng ngữ pháp nhưng cho thấy người nói coi đó là giả định." },
      { type: "fill", prompt: "If we had seen the lesion earlier, we would have ___ (start) treatment sooner.", hint: "V3 của start", answers: ["started"], explanation: "Loại 3: would have + V3." },
      { type: "choice", prompt: "You can't go in ___ you have a pass.", options: ["unless", "in case", "provided that"], answerIndex: 0, explanation: "Không có thẻ thì không được vào: unless = if you don't have." },
    ],
  },
  {
    id: "g-passive",
    bigPicture: {
      purpose: "Câu bị động đặt người hoặc vật chịu tác động lên đầu câu, dùng khi không biết, không cần nói, hoặc không muốn nói ai làm.",
      diagram: {
        root: "Chủ ngữ + be + V3",
        branches: [
          { label: "Bị động thường", note: "The scan was performed." },
          { label: "Sau động từ khuyết thiếu", note: "It must be repeated." },
          { label: "Bị động kép", note: "He is said to be an expert." },
          { label: "have + vật + V3", note: "I had my eyes tested." },
        ],
      },
    },
    forms: [
      { title: "Bị động cơ bản", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "S + be (chia theo thì) + V3 (+ by …)", example: "The images are stored on a server." },
        { kind: "Phủ định", pattern: "S + be + not + V3", example: "Contrast was not given." },
        { kind: "Nghi vấn", pattern: "Be + S + V3?", example: "Was the patient informed?" },
      ] },
      { title: "Sau động từ khuyết thiếu", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "S + can/must/should/will + be + V3", example: "The scan should be repeated." },
        { kind: "Phủ định", pattern: "S + modal + not + be + V3", example: "Metal objects must not be worn." },
        { kind: "Nghi vấn", pattern: "Modal + S + be + V3?", example: "Can it be treated?" },
      ] },
      { title: "Bị động kép (câu tường thuật)", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "It + be + said/believed/thought + that + mệnh đề", example: "It is believed that stress plays a role." },
        { kind: "Cấu trúc", pattern: "S + be + said/believed + to V (cùng thời)", example: "Stress is believed to play a role." },
        { kind: "Cấu trúc", pattern: "S + be + said/believed + to have + V3 (xảy ra trước)", example: "He is said to have left the country." },
      ] },
      { title: "Nhờ hoặc thuê người khác làm", level: "B2", rows: [{ kind: "Cấu trúc", pattern: "S + have/get + vật + V3", example: "She had her chest X-rayed." }] },
    ],
    usages: [
      { level: "B1", title: "Không biết hoặc không cần nói ai làm", explanation: "Trọng tâm là sự việc, nên thường bỏ by + người làm.", examples: [
        { en: "My motorbike was stolen last night.", vi: "Xe máy của tôi bị trộm tối qua.", register: "Spoken" },
        { en: "The hospital was built in 2010.", vi: "Bệnh viện được xây năm 2010.", register: "Neutral" },
      ] },
      { level: "B2", title: "Mô tả quy trình, phương pháp", explanation: "Phần Methods và báo cáo kỹ thuật dùng nhiều bị động vì trọng tâm là việc đã làm.", examples: [
        { en: "Images were reviewed by two radiologists.", vi: "Hình ảnh được hai bác sĩ chẩn đoán hình ảnh đọc.", register: "Academic" },
        { en: "Contrast was administered intravenously.", vi: "Thuốc cản quang được tiêm tĩnh mạch.", register: "Written" },
      ] },
      { level: "B2", title: "Bị động kép: nêu ý kiến chung", explanation: "Giữ khoảng cách với thông tin: người ta nói, người ta cho rằng.", examples: [
        { en: "The drug is thought to reduce pain.", vi: "Người ta cho rằng thuốc này giúp giảm đau.", register: "Academic" },
      ] },
      { level: "C1", title: "Nối ý trong đoạn văn", explanation: "Đưa thông tin đã biết lên đầu câu để đoạn văn liền mạch.", examples: [
        { en: "A lesion was found in the liver. It was later confirmed to be benign.", vi: "Người ta phát hiện một tổn thương ở gan. Sau đó tổn thương được xác nhận là lành tính.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "Nội động từ không có bị động", detail: "happen, occur, die, arrive, appear, disappear, exist không có dạng be + V3 bị động: The accident happened at noon.", examTrap: true },
      { level: "B1", title: "Tiếp diễn dùng being", detail: "The patient is being examined. (đang được khám)" },
      { level: "B2", title: "make đổi thành be made to V", detail: "They made him wait → He was made to wait. Câu chủ động không có to, câu bị động có to.", examTrap: true },
      { level: "B2", title: "get + V3", detail: "Thân mật, thường nói việc bất ngờ hoặc không vui: He got injured. Tránh trong văn học thuật." },
    ],
    contrasts: [
      {
        a: { label: "Chủ động", meaning: "Nhấn người làm", example: "Dr Lan reviewed the images." },
        b: { label: "Bị động", meaning: "Nhấn việc hoặc đối tượng", example: "The images were reviewed." },
        takeaway: "Người đọc cần biết ai làm: chủ động. Chỉ cần biết việc đã làm: bị động.",
      },
      {
        a: { label: "I cut my hair.", meaning: "Tự tôi cắt", example: "I cut my hair at home." },
        b: { label: "I had my hair cut.", meaning: "Người khác cắt cho tôi", example: "I had my hair cut yesterday." },
        takeaway: "Tiếng Việt nói 'tôi đi cắt tóc' cho cả hai; tiếng Anh phải phân biệt.",
      },
      {
        a: { label: "It is said that he is rich.", meaning: "Chủ ngữ giả it + mệnh đề", example: "It is said that he is rich." },
        b: { label: "He is said to be rich.", meaning: "Chủ ngữ thật + to V", example: "He is said to be rich." },
        takeaway: "Hai câu cùng nghĩa; câu sau gọn hơn.",
      },
    ],
    tips: [
      "Bị động luôn có đủ hai mảnh: be và V3. Thiếu một mảnh là sai.",
      "be nhận thì của câu chủ động: reviewed → were reviewed; will review → will be reviewed.",
      "Thử hỏi 'ai làm việc đó với nó?'. Không hỏi được (happen, die) thì không có bị động.",
    ],
    vietlishWarnings: [
      { wrong: "The accident was happened yesterday.", correct: "The accident happened yesterday.", why: "happen là nội động từ, không có bị động.", vietlish: "Nghĩ theo 'tai nạn đã được xảy ra', 'bị xảy ra'." },
      { wrong: "I was cut my hair.", correct: "I had my hair cut.", why: "Nhờ người khác làm dùng have + vật + V3.", vietlish: "Dịch từng chữ 'tôi được cắt tóc'." },
      { wrong: "She was sicked.", correct: "She is sick.", why: "sick là tính từ, chỉ cần to be.", vietlish: "'Bị ốm' không phải câu bị động trong tiếng Anh." },
      { wrong: "The report written by Dr Lan yesterday.", correct: "The report was written by Dr Lan yesterday.", why: "Thiếu be nên câu không có động từ chính." },
    ],
    quickChecks: [
      { type: "choice", prompt: "The images ___ by two doctors last week.", options: ["reviewed", "were reviewed", "are reviewing"], answerIndex: 1, explanation: "Hình ảnh chịu tác động, thời điểm last week: were + V3." },
      { type: "fill", prompt: "The scan must ___ repeated.", hint: "một từ", answers: ["be"], explanation: "Sau động từ khuyết thiếu: be + V3." },
      { type: "choice", prompt: "Câu nào đúng?", options: ["What was happened?", "What happened?", "What did happened?"], answerIndex: 1, explanation: "happen không có bị động, và khi what là chủ ngữ thì không cần did." },
      { type: "choice", prompt: "People say that he left the country. = He is said ___ the country.", options: ["to leave", "to have left", "that he left"], answerIndex: 1, explanation: "Việc rời đi xảy ra trước lúc nói nên dùng to have + V3." },
      { type: "fill", prompt: "I had my blood pressure ___ (check) this morning.", hint: "V3", answers: ["checked"], explanation: "have + vật + V3: nhờ người khác đo." },
    ],
  },
];
