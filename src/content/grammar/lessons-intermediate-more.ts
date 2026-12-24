import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier B1–B2: tense system, clauses, articles and quantifiers. */
export const intermediateMoreLessons: GrammarLessonInput[] = [
  {
    id: "g-twelve-tenses",
    bigPicture: {
      purpose: "12 thì không phải 12 thứ rời rạc: đó là 3 thời (quá khứ, hiện tại, tương lai) ghép với 4 thể. Hiểu nghĩa của 4 thể là hiểu cả bảng.",
      diagram: { root: "3 thời × 4 thể", branches: [
        { label: "Đơn", note: "sự việc, thói quen: work / worked / will work" },
        { label: "Tiếp diễn (be + V-ing)", note: "đang dở dang tại một thời điểm" },
        { label: "Hoàn thành (have + V3)", note: "xong trước một thời điểm, còn liên quan" },
        { label: "Hoàn thành tiếp diễn (have been V-ing)", note: "kéo dài đến một thời điểm, nhấn vào quá trình" },
      ] },
    },
    timelines: [
      { title: "Quá khứ tiếp diễn và quá khứ đơn", example: "I was reading the images when the phone rang.", marks: [{ kind: "span", from: 15, to: 45, label: "was reading: đang dở dang" }, { kind: "point", from: 32, label: "rang: xen vào", tone: "second" }] },
      { title: "Quá khứ hoàn thành", example: "The patient had left when the doctor arrived.", marks: [{ kind: "point", from: 18, label: "had left: xảy ra trước" }, { kind: "point", from: 40, label: "arrived: xảy ra sau", tone: "second" }] },
      { title: "Hiện tại hoàn thành tiếp diễn", example: "I have been working since 7 a.m.", marks: [{ kind: "span", from: 20, to: 60, label: "have been working: kéo dài đến bây giờ" }] },
      { title: "Tương lai hoàn thành", example: "By 5 p.m., we will have scanned 40 patients.", now: 35, marks: [{ kind: "span", from: 35, to: 78, label: "scan: làm dần từ giờ đến 5 giờ" }, { kind: "point", from: 80, label: "5 p.m.: mốc mà việc đã xong", tone: "result" }] },
    ],
    forms: [
      { title: "Thể tiếp diễn", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "was/were + V-ing · will be + V-ing", example: "At 8 p.m. I will be driving home." },
        { kind: "Phủ định", pattern: "wasn't/weren't + V-ing · won't be + V-ing", example: "I wasn't listening." },
        { kind: "Nghi vấn", pattern: "Was/Were + S + V-ing? · Will + S + be + V-ing?", example: "What were you doing when it happened?" },
      ] },
      { title: "Thể hoàn thành", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "had + V3 · will have + V3", example: "The scan had finished before noon." },
        { kind: "Phủ định", pattern: "hadn't + V3 · won't have + V3", example: "I hadn't seen the report." },
        { kind: "Nghi vấn", pattern: "Had + S + V3? · Will + S + have + V3?", example: "Had you eaten before the test?" },
      ] },
      { title: "Thể hoàn thành tiếp diễn", level: "B2", rows: [
        { kind: "Khẳng định", pattern: "have/has/had been + V-ing · will have been + V-ing", example: "She had been waiting for two hours." },
        { kind: "Phủ định", pattern: "have/has/had + not + been + V-ing", example: "He hasn't been sleeping well." },
        { kind: "Nghi vấn", pattern: "Have/Has/Had + S + been + V-ing?", example: "How long have you been coughing?" },
      ] },
    ],
    usages: [
      { level: "B1", title: "Việc nền và việc xen vào", explanation: "Quá khứ tiếp diễn làm nền, quá khứ đơn là việc xảy ra ngắn gọn.", examples: [
        { en: "I was driving home when I felt the pain.", vi: "Tôi đang lái xe về thì thấy đau.", register: "Spoken" },
      ] },
      { level: "B1", title: "Việc xảy ra trước một việc khác trong quá khứ", explanation: "Dùng quá khứ hoàn thành cho việc xảy ra trước.", examples: [
        { en: "He had taken the medicine before he came in.", vi: "Anh ấy đã uống thuốc trước khi đến khám.", register: "Neutral" },
      ] },
      { level: "B2", title: "Nhấn vào quá trình kéo dài", explanation: "Hỏi bệnh sử hay dùng hiện tại hoàn thành tiếp diễn.", examples: [
        { en: "How long have you been having headaches?", vi: "Anh/chị bị đau đầu bao lâu nay rồi?", register: "Spoken" },
      ] },
      { level: "B2", title: "Hoàn tất trước một mốc tương lai", explanation: "Đi với by + thời điểm.", examples: [
        { en: "By next June, she will have completed her training.", vi: "Đến tháng Sáu tới, cô ấy sẽ hoàn thành khóa đào tạo.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "Động từ trạng thái tránh thể tiếp diễn", detail: "I have known him for years, không nói I have been knowing him.", examTrap: true },
      { level: "B1", title: "Không lạm dụng quá khứ hoàn thành", detail: "Nếu kể đúng thứ tự thời gian, hoặc đã có before/after, quá khứ đơn thường là đủ: He left before I arrived." },
      { level: "B2", title: "by và until", detail: "by = muộn nhất là, việc hoàn tất: finish by 5. until = kéo dài đến: work until 5.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "have worked", meaning: "Nhấn kết quả, số lượng", example: "I have read ten reports today." }, b: { label: "have been working", meaning: "Nhấn quá trình, thời gian", example: "I have been reading reports all day." }, takeaway: "Hỏi 'bao nhiêu': hoàn thành. Hỏi 'bao lâu': hoàn thành tiếp diễn." },
      { a: { label: "Hiện tại hoàn thành", meaning: "Trước bây giờ", example: "She has left." }, b: { label: "Quá khứ hoàn thành", meaning: "Trước một mốc quá khứ", example: "She had left when I called." }, takeaway: "has/have nhìn từ hiện tại; had nhìn từ một điểm trong quá khứ." },
    ],
    tips: ["Tiếp diễn = đang dở. Hoàn thành = đã xong trước mốc. Hoàn thành tiếp diễn = làm suốt đến mốc.", "Đọc tên thì từ trái sang phải là ra công thức: 'quá khứ' + 'hoàn thành' = had + V3."],
    vietlishWarnings: [
      { wrong: "When I arrived, the patient already left.", correct: "When I arrived, the patient had already left.", why: "Việc rời đi xảy ra trước nên dùng had + V3.", vietlish: "'Đã đi rồi' không cho biết việc nào xảy ra trước." },
      { wrong: "I am working here for ten years.", correct: "I have been working here for ten years.", why: "Kéo dài đến nay cần have been + V-ing.", vietlish: "Dịch 'Tôi đang làm ở đây mười năm'." },
      { wrong: "While I read, the phone was ringing once.", correct: "While I was reading, the phone rang once.", why: "Việc nền dùng tiếp diễn, việc ngắn dùng quá khứ đơn." },
    ],
    quickChecks: [
      { type: "choice", prompt: "I ___ dinner when you called.", options: ["cooked", "was cooking", "have cooked"], answerIndex: 1, explanation: "Đang nấu dở thì có điện thoại: quá khứ tiếp diễn." },
      { type: "fill", prompt: "By 2030, they will ___ finished the new building.", hint: "một từ", answers: ["have"], explanation: "Tương lai hoàn thành: will have + V3." },
      { type: "choice", prompt: "She was tired because she ___ all night.", options: ["had been working", "has been working", "works"], answerIndex: 0, explanation: "Quá trình kéo dài đến một mốc quá khứ: had been + V-ing." },
      { type: "choice", prompt: "I ___ five patients so far this morning.", options: ["have been seeing", "have seen", "saw have"], answerIndex: 1, explanation: "Nêu số lượng kết quả: have + V3." },
      { type: "choice", prompt: "Please send the form ___ Friday at the latest.", options: ["until", "by", "since"], answerIndex: 1, explanation: "Hạn chót: by." },
    ],
  },
  {
    id: "g-sequence-of-tenses",
    bigPicture: {
      purpose: "Khi câu có hai mệnh đề, thì của mệnh đề phụ phải khớp với mệnh đề chính để người đọc biết việc nào trước, việc nào sau.",
      diagram: { root: "Mệnh đề chính ở thì nào?", branches: [
        { label: "Tương lai", note: "phụ: hiện tại đơn / hiện tại hoàn thành" },
        { label: "Quá khứ", note: "phụ: quá khứ đơn / tiếp diễn / hoàn thành" },
        { label: "Hiện tại hoàn thành", note: "since + quá khứ đơn" },
      ] },
    },
    timelines: [
      { title: "Tương lai: when + hiện tại đơn", example: "I will call you when the results arrive.", now: 35, marks: [{ kind: "point", from: 60, label: "arrive: hiện tại đơn, nghĩa tương lai", tone: "second" }, { kind: "point", from: 72, label: "will call: xảy ra sau đó" }] },
      { title: "by the time + quá khứ", example: "By the time we arrived, the meeting had started.", marks: [{ kind: "point", from: 20, label: "had started: xong trước" }, { kind: "point", from: 40, label: "arrived: mốc", tone: "second" }] },
      { title: "since + quá khứ đơn", example: "I have felt better since I stopped smoking.", marks: [{ kind: "point", from: 22, label: "stopped: mốc bắt đầu", tone: "second" }, { kind: "span", from: 22, to: 60, label: "have felt better: kéo dài đến nay" }] },
    ],
    forms: [
      { title: "Mệnh đề chính ở tương lai", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "S + will + V + when/as soon as/before/until + S + hiện tại đơn", example: "We'll start as soon as you are ready." },
        { kind: "Cấu trúc", pattern: "S + will + V + after/when + S + have/has + V3", example: "You can go after the doctor has seen you." },
        { kind: "Cấu trúc", pattern: "By the time + S + hiện tại đơn, S + will have + V3", example: "By the time you wake up, we will have finished." },
      ] },
      { title: "Mệnh đề chính ở quá khứ", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "S + quá khứ đơn + while + S + was/were + V-ing", example: "She called while I was driving." },
        { kind: "Cấu trúc", pattern: "By the time + S + quá khứ đơn, S + had + V3", example: "By the time I got there, he had gone." },
        { kind: "Cấu trúc", pattern: "S + quá khứ đơn + after + S + had + V3", example: "He went home after he had signed the form." },
      ] },
      { title: "since", level: "B1", rows: [{ kind: "Cấu trúc", pattern: "S + have/has + V3 + since + S + quá khứ đơn", example: "It has been a year since we met." }] },
    ],
    usages: [
      { level: "B1", title: "Dặn dò việc tương lai", explanation: "Mệnh đề thời gian không dùng will.", examples: [
        { en: "Don't get up until I tell you.", vi: "Đừng ngồi dậy cho đến khi tôi bảo.", register: "Spoken" },
      ] },
      { level: "B2", title: "Kể trình tự trong quá khứ", explanation: "had + V3 cho biết việc xảy ra trước, dù viết ở vị trí nào.", examples: [
        { en: "The symptoms had resolved by the time imaging was performed.", vi: "Triệu chứng đã hết khi chụp hình được thực hiện.", register: "Academic" },
      ] },
      { level: "B2", title: "Sự thật vẫn đúng: không cần lùi thì", explanation: "Sau động từ chính ở quá khứ, điều luôn đúng có thể giữ hiện tại đơn.", examples: [
        { en: "The teacher explained that bone absorbs more radiation than soft tissue.", vi: "Giáo viên giải thích rằng xương hấp thụ nhiều tia hơn mô mềm.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "when là từ hỏi thì vẫn dùng will", detail: "I don't know when he will come (khi nào anh ấy đến). Đây là câu hỏi gián tiếp, không phải mệnh đề thời gian.", examTrap: true },
      { level: "B2", title: "It is the first time + hiện tại hoàn thành", detail: "This is the first time I have been here. Với was: It was the first time I had been there.", examTrap: true },
      { level: "B2", title: "would rather + S + quá khứ đơn", detail: "I'd rather you came tomorrow: nghĩa hiện tại hoặc tương lai dù động từ ở quá khứ." },
    ],
    contrasts: [
      { a: { label: "when", meaning: "Tại lúc", example: "When I arrived, they left. (rồi họ mới đi)" }, b: { label: "by the time", meaning: "Trước hoặc muộn nhất lúc", example: "By the time I arrived, they had left. (đã đi rồi)" }, takeaway: "by the time gần như luôn kéo theo thể hoàn thành." },
      { a: { label: "until", meaning: "Kéo dài đến khi", example: "Wait until the light goes off." }, b: { label: "as soon as", meaning: "Ngay khi", example: "Leave as soon as the light goes off." }, takeaway: "until: việc chính dừng lại ở mốc. as soon as: việc chính bắt đầu ở mốc." },
    ],
    tips: ["Trong mệnh đề thời gian, will 'nhường chỗ' cho hiện tại.", "Gạch chân by: thấy by the time là nghĩ ngay đến have/had + V3."],
    vietlishWarnings: [
      { wrong: "I'll tell you when I will know.", correct: "I'll tell you when I know.", why: "Mệnh đề thời gian không dùng will.", vietlish: "'Khi nào tôi biết tôi sẽ nói': dễ đặt will ở cả hai vế." },
      { wrong: "By the time I came, he left already.", correct: "By the time I came, he had already left.", why: "Việc xảy ra trước mốc quá khứ cần had + V3." },
      { wrong: "Since I have moved here, I have been happy.", correct: "Since I moved here, I have been happy.", why: "Mốc bắt đầu là một việc đã xong nên dùng quá khứ đơn.", vietlish: "'Từ khi tôi đã chuyển đến': 'đã' khiến người học chọn have + V3." },
    ],
    quickChecks: [
      { type: "choice", prompt: "We will start when the doctor ___.", options: ["will arrive", "arrives", "arrived"], answerIndex: 1, explanation: "Mệnh đề when nói về tương lai: hiện tại đơn." },
      { type: "choice", prompt: "By the time the ambulance came, he ___ consciousness.", options: ["regained", "had regained", "has regained"], answerIndex: 1, explanation: "Xảy ra trước mốc quá khứ: had + V3." },
      { type: "fill", prompt: "It has been two years since I ___ (leave) school.", hint: "chia động từ", answers: ["left"], explanation: "since + quá khứ đơn: left." },
      { type: "choice", prompt: "I wonder when she ___.", options: ["comes back", "will come back", "came"], answerIndex: 1, explanation: "when ở đây là từ hỏi (câu hỏi gián tiếp) nên dùng will cho tương lai." },
    ],
  },
  {
    id: "g-relative-clauses",
    bigPicture: {
      purpose: "Mệnh đề quan hệ thêm thông tin cho danh từ đứng ngay trước nó, để không phải viết hai câu rời.",
      diagram: { root: "Danh từ + …", branches: [
        { label: "who / that", note: "người: the nurse who helped me" },
        { label: "which / that", note: "vật: the scan which was done" },
        { label: "whose", note: "của: a patient whose leg was broken" },
        { label: "where / when", note: "nơi, lúc: the room where we met" },
        { label: "Rút gọn", note: "V-ing / V3 / to V" },
      ] },
    },
    forms: [
      { title: "Mệnh đề xác định (không dấu phẩy)", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "N + who/which/that + V …", example: "The man who called is my uncle." },
        { kind: "Cấu trúc", pattern: "N + (who/which/that) + S + V", example: "The book (that) I bought is useful." },
        { kind: "Cấu trúc", pattern: "N + whose + N + V", example: "I met a woman whose son is a doctor." },
      ] },
      { title: "Mệnh đề không xác định (có dấu phẩy)", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "Tên riêng/N đã rõ, who/which …, V", example: "Dr Lan, who trained in Hanoi, leads the team." },
        { kind: "Cấu trúc", pattern: "Cả câu, which + V …", example: "He was late, which annoyed everyone." },
      ] },
      { title: "Rút gọn", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "Chủ động: who/which + V → V-ing", example: "patients who wait outside → patients waiting outside" },
        { kind: "Cấu trúc", pattern: "Bị động: which + be + V3 → V3", example: "the images which were taken today → the images taken today" },
        { kind: "Cấu trúc", pattern: "the first/last/only + N + to V", example: "She was the first person to notice it." },
      ] },
    ],
    usages: [
      { level: "B1", title: "Xác định đang nói về ai, cái gì", explanation: "Bỏ mệnh đề đi thì người nghe không biết là cái nào.", examples: [
        { en: "The nurse who took my blood was very kind.", vi: "Điều dưỡng lấy máu cho tôi rất tử tế.", register: "Spoken" },
      ] },
      { level: "B2", title: "Thêm thông tin phụ", explanation: "Có hai dấu phẩy, bỏ đi câu vẫn đủ nghĩa.", examples: [
        { en: "MRI, which does not use X-rays, is preferred here.", vi: "MRI, vốn không dùng tia X, được ưu tiên trong trường hợp này.", register: "Academic" },
      ] },
      { level: "B2", title: "Rút gọn cho câu gọn", explanation: "Rất phổ biến trong báo cáo và bài báo.", examples: [
        { en: "Patients treated with this drug recovered faster.", vi: "Bệnh nhân được điều trị bằng thuốc này hồi phục nhanh hơn.", register: "Academic" },
        { en: "The lesion seen in the liver is benign.", vi: "Tổn thương thấy ở gan là lành tính.", register: "Written" },
      ] },
      { level: "C1", title: "Giới từ + which/whom", explanation: "Trang trọng; khi nói thì để giới từ ở cuối.", examples: [
        { en: "The method by which the data were collected is described below.", vi: "Phương pháp thu thập dữ liệu được mô tả dưới đây.", register: "Academic" },
      ] },
    ],
    exceptions: [
      { level: "B2", title: "Không dùng that sau dấu phẩy", detail: "Hanoi, which is the capital, … (không phải that). Cũng không dùng that ngay sau giới từ: in which.", examTrap: true },
      { level: "B1", title: "Khi nào được bỏ who/which/that", detail: "Chỉ bỏ khi nó là tân ngữ: the man (who) I met. Khi là chủ ngữ thì phải giữ: the man who met me.", examTrap: true },
      { level: "B2", title: "Nên dùng that", detail: "Sau all, everything, nothing và so sánh nhất: everything that he said; the best film that I have seen." },
    ],
    contrasts: [
      { a: { label: "Không dấu phẩy", meaning: "Chỉ một phần", example: "My brother who lives in Hue is a nurse. (tôi có nhiều anh em)" }, b: { label: "Có dấu phẩy", meaning: "Thông tin thêm", example: "My brother, who lives in Hue, is a nurse. (tôi chỉ có một anh)" }, takeaway: "Dấu phẩy làm đổi nghĩa, không chỉ là hình thức." },
      { a: { label: "where", meaning: "Theo sau là câu đủ S + V + O", example: "the hospital where I work" }, b: { label: "which", meaning: "Theo sau là câu thiếu chủ ngữ hoặc tân ngữ", example: "the hospital which I visited" }, takeaway: "Câu sau còn thiếu thành phần: which. Đã đủ: where." },
    ],
    tips: ["Người dùng who, vật dùng which; that dùng cho cả hai nhưng 'sợ' dấu phẩy và giới từ.", "Rút gọn: tự làm thì V-ing, bị tác động thì V3."],
    vietlishWarnings: [
      { wrong: "The man who he called me is my boss.", correct: "The man who called me is my boss.", why: "who đã là chủ ngữ nên không lặp lại he." },
      { wrong: "This is the book which I bought it.", correct: "This is the book which I bought.", why: "which đã thay cho it.", vietlish: "'Cuốn sách mà tôi đã mua nó' thêm 'nó' ở cuối." },
      { wrong: "The patient is waiting outside is my father.", correct: "The patient waiting outside is my father.", why: "Câu có hai động từ chính; cần who is waiting hoặc rút gọn còn waiting.", vietlish: "Tiếng Việt bỏ được chữ 'mà': 'Bệnh nhân đang chờ ngoài kia là bố tôi'." },
      { wrong: "Dr Lan, that is my teacher, is here.", correct: "Dr Lan, who is my teacher, is here.", why: "Sau dấu phẩy không dùng that." },
    ],
    quickChecks: [
      { type: "choice", prompt: "I have a friend ___ mother is a surgeon.", options: ["who", "whose", "which"], answerIndex: 1, explanation: "Chỉ sở hữu (mẹ của bạn ấy): whose." },
      { type: "choice", prompt: "Hue, ___ is an old city, is very quiet.", options: ["that", "which", "where"], answerIndex: 1, explanation: "Có dấu phẩy nên không dùng that; thiếu chủ ngữ nên dùng which." },
      { type: "fill", prompt: "The images ___ (take) yesterday were unclear.", hint: "rút gọn", answers: ["taken"], explanation: "Bị động: which were taken → taken." },
      { type: "choice", prompt: "Câu nào có thể bỏ that?", options: ["The car that hit him was red.", "The car that I drive is old.", "Cả hai câu"], answerIndex: 1, explanation: "Chỉ bỏ được khi that là tân ngữ: I drive that." },
      { type: "choice", prompt: "She was the first doctor ___ the change.", options: ["notice", "noticing", "to notice"], answerIndex: 2, explanation: "the first + N + to V." },
    ],
  },
  {
    id: "g-reported-speech",
    bigPicture: {
      purpose: "Câu tường thuật kể lại lời người khác bằng lời của mình. Vì góc nhìn thay đổi nên thì, đại từ và từ chỉ thời gian cũng đổi theo.",
      diagram: { root: "Kể lại lời nói", branches: [
        { label: "Câu kể", note: "He said (that) he was tired." },
        { label: "Câu hỏi", note: "She asked if I smoked." },
        { label: "Yêu cầu", note: "They told me to wait." },
      ] },
    },
    forms: [
      { title: "Câu kể", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "S + said (that) + S + V (lùi thì)", example: "“I feel dizzy.” → She said she felt dizzy." },
        { kind: "Khẳng định", pattern: "S + told + người + (that) + S + V (lùi thì)", example: "He told me he had a fever." },
        { kind: "Phủ định", pattern: "S + said (that) + S + didn't / wasn't / hadn't …", example: "She said she didn't smoke." },
      ] },
      { title: "Câu hỏi", level: "B1", rows: [
        { kind: "Nghi vấn", pattern: "Yes/No: S + asked + if/whether + S + V", example: "“Are you OK?” → He asked if I was OK." },
        { kind: "Nghi vấn", pattern: "Wh-: S + asked + wh- + S + V", example: "“Where do you live?” → She asked where I lived." },
      ] },
      { title: "Yêu cầu, lời khuyên", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "S + told/asked/advised + người + to V", example: "The doctor told me to rest." },
        { kind: "Phủ định", pattern: "S + told/asked/advised + người + not to V", example: "She told him not to move." },
      ] },
    ],
    usages: [
      { level: "B1", title: "Kể lại lời bệnh nhân, đồng nghiệp", explanation: "Dùng say, tell, ask; chi tiết các bước đổi thì có trong cheat sheet B1–B2.", examples: [
        { en: "The patient said the pain had started two days before.", vi: "Bệnh nhân nói cơn đau bắt đầu từ hai ngày trước.", register: "Neutral" },
      ] },
      { level: "B2", title: "Động từ tường thuật chính xác hơn", explanation: "report, deny, admit, suggest, complain of, explain giúp câu ngắn mà rõ ý.", examples: [
        { en: "The patient denied any chest pain.", vi: "Bệnh nhân cho biết không đau ngực.", register: "Written" },
        { en: "He suggested repeating the scan.", vi: "Anh ấy đề nghị chụp lại.", register: "Neutral" },
      ] },
      { level: "C1", title: "Dẫn nghiên cứu", explanation: "Dùng hiện tại hoặc quá khứ tùy cách nhìn; hiện tại cho thấy kết luận vẫn còn giá trị.", examples: [
        { en: "The authors argue that screening reduces mortality.", vi: "Các tác giả cho rằng tầm soát giúp giảm tử vong.", register: "Academic" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "Không cần lùi thì khi điều đó vẫn đúng", detail: "He said he lives in Hue (bây giờ vẫn ở đó). Lùi thì cũng không sai." },
      { level: "B2", title: "suggest không đi với to V", detail: "He suggested going / suggested that we go. Không nói suggested me to go.", examTrap: true },
      { level: "B1", title: "Câu hỏi tường thuật không đảo ngữ", detail: "She asked where I was, không phải where was I; và không có dấu hỏi.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "say", meaning: "Không cần người nghe", example: "She said she was busy." }, b: { label: "tell", meaning: "Phải có người nghe", example: "She told me she was busy." }, takeaway: "say something (to someone); tell someone something." },
      { a: { label: "if", meaning: "Thông dụng, khi nói", example: "He asked if I was ready." }, b: { label: "whether", meaning: "Trang trọng; dùng trước to V, or not", example: "I don't know whether to go." }, takeaway: "Trước to V và sau giới từ chỉ dùng whether." },
    ],
    tips: ["Ba thứ cần đổi: thì (lùi một bước), người (tôi → anh ấy), thời gian (yesterday → the day before).", "tell cần 'tai nghe': luôn có người đứng ngay sau."],
    vietlishWarnings: [
      { wrong: "He said me that he was tired.", correct: "He told me that he was tired.", why: "say không đi thẳng với người nghe.", vietlish: "'Anh ấy nói tôi rằng…' dùng chung một chữ 'nói'." },
      { wrong: "She asked me where did I live.", correct: "She asked me where I lived.", why: "Câu hỏi tường thuật có trật tự S + V, không dùng did." },
      { wrong: "The doctor suggested me to rest.", correct: "The doctor suggested that I rest.", why: "suggest + that-clause hoặc V-ing. Muốn dùng to V thì đổi sang advised me to rest." },
      { wrong: "He told that he was busy.", correct: "He said that he was busy.", why: "tell cần người nghe đứng sau." },
    ],
    quickChecks: [
      { type: "choice", prompt: "She ___ me that she was ill.", options: ["said", "told", "spoke"], answerIndex: 1, explanation: "Có người nghe (me) ngay sau: told." },
      { type: "choice", prompt: "“Do you smoke?” → He asked ___.", options: ["do I smoke", "if I smoked", "that I smoked"], answerIndex: 1, explanation: "Câu hỏi Yes/No: asked if + S + V lùi thì." },
      { type: "fill", prompt: "“I will call you.” → He said he ___ call me.", hint: "lùi thì của will", answers: ["would"], explanation: "will → would." },
      { type: "choice", prompt: "“Don't eat.” → The nurse told me ___.", options: ["to not eat it", "not to eat", "don't eat"], answerIndex: 1, explanation: "Yêu cầu phủ định: told + người + not to V." },
      { type: "choice", prompt: "She suggested ___ a specialist.", options: ["to see", "me to see", "seeing"], answerIndex: 2, explanation: "suggest + V-ing." },
    ],
  },
  {
    id: "g-subject-verb-agreement",
    bigPicture: {
      purpose: "Động từ phải khớp số ít hay số nhiều với chủ ngữ thật của câu, không phải với danh từ đứng gần nó nhất.",
      diagram: { root: "Tìm chủ ngữ thật", branches: [
        { label: "Có cụm giới từ xen giữa", note: "The results of the test are…" },
        { label: "Luôn số ít", note: "each, every, everyone, V-ing" },
        { label: "Theo danh từ gần nhất", note: "either… or, neither… nor" },
        { label: "Nhìn số ít mà số nhiều", note: "people, police, data (văn khoa học)" },
      ] },
    },
    forms: [
      { title: "Chủ ngữ bị ngăn cách", level: "B1", rows: [
        { kind: "Khẳng định", pattern: "N1 + of/in/with + N2 + V chia theo N1", example: "The quality of the images is good." },
        { kind: "Phủ định", pattern: "N1 + of/in/with + N2 + isn't/doesn't (theo N1)", example: "The list of names isn't complete." },
        { kind: "Nghi vấn", pattern: "Is/Are/Does/Do + N1 + of N2 …?", example: "Is the size of the lesions important?" },
      ] },
      { title: "Cặp liên từ", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "A and B + V số nhiều", example: "The liver and spleen are normal." },
        { kind: "Cấu trúc", pattern: "either/neither A (n)or B + V theo B", example: "Neither the nurse nor the doctors were there." },
        { kind: "Cấu trúc", pattern: "A + as well as/together with B + V theo A", example: "The patient, as well as his sons, was informed." },
      ] },
      { title: "a number of / the number of", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "A number of + N số nhiều + V số nhiều", example: "A number of cases have been reported." },
        { kind: "Cấu trúc", pattern: "The number of + N số nhiều + V số ít", example: "The number of cases has increased." },
      ] },
    ],
    usages: [
      { level: "B1", title: "Đại từ bất định và V-ing", explanation: "everyone, somebody, nothing, each, every và chủ ngữ V-ing đều đi với động từ số ít.", examples: [
        { en: "Everyone in the team knows the rule.", vi: "Mọi người trong nhóm đều biết quy định.", register: "Neutral" },
      ] },
      { level: "B2", title: "Khoảng cách, tiền, thời gian", explanation: "Coi như một khối nên dùng số ít.", examples: [
        { en: "Twenty minutes is enough.", vi: "Hai mươi phút là đủ.", register: "Spoken" },
      ] },
      { level: "B2", title: "Phân số, phần trăm, most of", explanation: "Theo danh từ sau of.", examples: [
        { en: "Most of the patients were women.", vi: "Phần lớn bệnh nhân là nữ.", register: "Academic" },
        { en: "Most of the fluid was removed.", vi: "Phần lớn dịch đã được rút.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "B2", title: "Danh từ tận cùng -s nhưng số ít", detail: "news, physics, measles, diabetes: Diabetes is common.", examTrap: true },
      { level: "C1", title: "data", detail: "Văn khoa học thường dùng số nhiều (The data show…); trong tiếng Anh hằng ngày, số ít cũng được chấp nhận." },
      { level: "B2", title: "Danh từ tập hợp", detail: "team, staff, family: tiếng Anh–Anh dùng số ít hoặc số nhiều; tiếng Anh–Mỹ thường dùng số ít (riêng staff hay gặp cả hai)." },
      { level: "B2", title: "the + tính từ chỉ nhóm người", detail: "The elderly are at higher risk: luôn số nhiều.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "a number of", meaning: "Nhiều, một số", example: "A number of patients are waiting." }, b: { label: "the number of", meaning: "Con số, số lượng", example: "The number of patients is rising." }, takeaway: "a: đếm người, số nhiều. the: nói về một con số, số ít." },
      { a: { label: "and", meaning: "Cộng lại", example: "He and his wife are here." }, b: { label: "as well as", meaning: "Chỉ chú thích thêm", example: "He, as well as his wife, is here." }, takeaway: "Chỉ and mới tạo chủ ngữ số nhiều." },
    ],
    tips: ["Lấy tay che phần từ of đến trước động từ, còn lại là chủ ngữ thật.", "Có chữ -one, -body, -thing, each, every thì động từ số ít."],
    vietlishWarnings: [
      { wrong: "The results of the test is normal.", correct: "The results of the test are normal.", why: "Chủ ngữ thật là results.", vietlish: "Động từ tiếng Việt không chia số nên người học chỉ nhìn danh từ gần nhất." },
      { wrong: "Everyone have to wait.", correct: "Everyone has to wait.", why: "everyone đi với động từ số ít.", vietlish: "'Mọi người' mang nghĩa số nhiều trong tiếng Việt." },
      { wrong: "People is friendly here.", correct: "People are friendly here.", why: "people là số nhiều." },
    ],
    quickChecks: [
      { type: "choice", prompt: "The size of the lesions ___ not changed.", options: ["have", "has", "are"], answerIndex: 1, explanation: "Chủ ngữ thật là size (số ít): has." },
      { type: "choice", prompt: "A number of studies ___ this.", options: ["supports", "support", "is supporting"], answerIndex: 1, explanation: "a number of + danh từ số nhiều đi với động từ số nhiều." },
      { type: "fill", prompt: "Neither the doctor nor the nurses ___ (be) at the meeting yesterday.", hint: "was / were", answers: ["were"], explanation: "Theo danh từ gần nhất: the nurses → were." },
      { type: "choice", prompt: "Each of the patients ___ a number.", options: ["has", "have", "having"], answerIndex: 0, explanation: "each luôn đi với động từ số ít." },
      { type: "choice", prompt: "The news ___ good today.", options: ["are", "is", "were"], answerIndex: 1, explanation: "news là danh từ không đếm được, dùng số ít." },
    ],
  },
  {
    id: "g-articles",
    bigPicture: {
      purpose: "Mạo từ cho người nghe biết bạn nói về một cái bất kỳ (a/an), cái đã xác định (the), hay nói chung (không mạo từ).",
      diagram: { root: "Người nghe biết là cái nào không?", branches: [
        { label: "Chưa biết, một cái", note: "a / an: I saw a doctor." },
        { label: "Đã biết", note: "the: The doctor was kind." },
        { label: "Nói chung", note: "không mạo từ: Doctors work hard." },
      ] },
    },
    forms: [
      { title: "a / an", level: "A2", rows: [
        { kind: "Cấu trúc", pattern: "a + âm phụ âm", example: "a scan · a university · a European country" },
        { kind: "Cấu trúc", pattern: "an + âm nguyên âm", example: "an image · an hour · an MRI · an X-ray" },
      ] },
      { title: "the", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "the + N đã nhắc đến hoặc đã xác định", example: "I had a scan. The scan was normal." },
        { kind: "Cấu trúc", pattern: "the + N + of/that/in …", example: "the results of the test" },
        { kind: "Cấu trúc", pattern: "the + so sánh nhất / số thứ tự / vật duy nhất", example: "the best · the first · the sun" },
      ] },
      { title: "Không mạo từ", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "N số nhiều hoặc không đếm được, nói chung", example: "Water is important. Children need sleep." },
        { kind: "Cấu trúc", pattern: "tên người, thành phố, phần lớn tên nước, môn học, bữa ăn", example: "Dr Lan lives in Hanoi, Vietnam." },
      ] },
    ],
    usages: [
      { level: "B1", title: "Nhắc lần đầu rồi nhắc lại", explanation: "Lần đầu a/an, lần sau the.", examples: [
        { en: "There is a mass in the liver. The mass is about 3 cm.", vi: "Có một khối ở gan. Khối này khoảng 3 cm.", register: "Written" },
      ] },
      { level: "B1", title: "Bộ phận cơ thể trong mô tả y khoa", explanation: "Dùng the cho cơ quan: the liver, the left lung. Khi nói với bệnh nhân dùng your.", examples: [
        { en: "The heart is normal in size.", vi: "Tim có kích thước bình thường.", register: "Academic" },
        { en: "Lift your right arm.", vi: "Nâng tay phải lên.", register: "Spoken" },
      ] },
      { level: "B2", title: "Nói về cả loài, cả loại", explanation: "Ba cách: số nhiều không mạo từ (phổ biến nhất), the + số ít (trang trọng), a/an + số ít.", examples: [
        { en: "The kidney filters blood.", vi: "Thận lọc máu.", register: "Academic" },
        { en: "Dogs are friendly animals.", vi: "Chó là loài vật thân thiện.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "Nhìn âm, không nhìn chữ", detail: "an hour (h câm), a university (đọc là /juː/), an MRI (đọc M là /em/).", examTrap: true },
      { level: "B1", title: "Tên nước có the", detail: "the USA, the UK, the Netherlands, the Philippines." },
      { level: "B2", title: "in hospital và in the hospital", detail: "Anh–Anh: in hospital = đang nằm viện; in the hospital = ở trong tòa nhà. Anh–Mỹ dùng in the hospital cho cả hai.", examTrap: true },
      { level: "B1", title: "Tên bệnh thường không có mạo từ", detail: "He has pneumonia / diabetes. Nhưng: a cold, a fever, a headache." },
    ],
    contrasts: [
      { a: { label: "a doctor", meaning: "Một bác sĩ bất kỳ", example: "You should see a doctor." }, b: { label: "the doctor", meaning: "Bác sĩ cả hai đều biết", example: "The doctor will see you now." }, takeaway: "Người nghe hỏi 'bác sĩ nào?' được thì dùng a." },
      { a: { label: "life", meaning: "Cuộc sống nói chung", example: "Life is short." }, b: { label: "the life of …", meaning: "Cuộc đời cụ thể", example: "the life of a doctor" }, takeaway: "Có of hoặc mệnh đề theo sau để xác định thì thường có the." },
    ],
    tips: ["Danh từ đếm được số ít không bao giờ đứng một mình: phải có a, the, my, this…", "Hỏi: 'Cái nào?'. Trả lời được: the. Không: a/an."],
    vietlishWarnings: [
      { wrong: "I am doctor.", correct: "I am a doctor.", why: "Nghề nghiệp số ít cần a/an.", vietlish: "'Tôi là bác sĩ' không có mạo từ." },
      { wrong: "The life is beautiful.", correct: "Life is beautiful.", why: "Nói chung thì không dùng the." },
      { wrong: "Patient has fever.", correct: "The patient has a fever.", why: "Danh từ đếm được số ít cần từ hạn định. (Ghi chú y khoa viết tắt có thể lược mạo từ.)", vietlish: "Dịch từng chữ 'Bệnh nhân có sốt'." },
      { wrong: "She is an university student.", correct: "She is a university student.", why: "university bắt đầu bằng âm /j/, là phụ âm." },
    ],
    quickChecks: [
      { type: "choice", prompt: "She waited for ___ hour.", options: ["a", "an", "the"], answerIndex: 1, explanation: "hour có h câm nên bắt đầu bằng âm nguyên âm: an." },
      { type: "choice", prompt: "I bought a book. ___ book is about anatomy.", options: ["A", "The", "Không mạo từ"], answerIndex: 1, explanation: "Nhắc lần thứ hai: the." },
      { type: "choice", prompt: "___ is bad for your health.", options: ["The smoking", "Smoking", "A smoking"], answerIndex: 1, explanation: "Nói chung về việc hút thuốc: không mạo từ." },
      { type: "fill", prompt: "He is ___ best surgeon in the hospital.", hint: "mạo từ", answers: ["the"], explanation: "So sánh nhất dùng the." },
      { type: "choice", prompt: "The patient needs ___ MRI.", options: ["a", "an", "không mạo từ"], answerIndex: 1, explanation: "M đọc là /em/, bắt đầu bằng âm nguyên âm: an MRI." },
    ],
  },
  {
    id: "g-quantifiers",
    bigPicture: {
      purpose: "Lượng từ nói về số lượng nhiều hay ít. Chọn từ nào tùy vào danh từ đếm được hay không đếm được.",
      diagram: { root: "Danh từ đếm được không?", branches: [
        { label: "Đếm được", note: "many, few, a few, several" },
        { label: "Không đếm được", note: "much, little, a little, a great deal of" },
        { label: "Cả hai", note: "some, any, a lot of, plenty of, enough, most, all" },
      ] },
    },
    forms: [
      { title: "Nhiều", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "a lot of / lots of + N (cả hai loại)", example: "We have a lot of patients today." },
        { kind: "Phủ định", pattern: "not many + N đếm được · not much + N không đếm được", example: "There isn't much time." },
        { kind: "Nghi vấn", pattern: "How many + N đếm được? · How much + N không đếm được?", example: "How much water do you drink?" },
      ] },
      { title: "Ít", level: "B1", rows: [
        { kind: "Cấu trúc", pattern: "a few + N đếm được · a little + N không đếm được (một ít, đủ dùng)", example: "I have a few questions." },
        { kind: "Cấu trúc", pattern: "few + N đếm được · little + N không đếm được (rất ít, gần như không)", example: "Few people know this." },
      ] },
      { title: "Có of hay không", level: "B2", rows: [
        { kind: "Cấu trúc", pattern: "most/some/many + N (nói chung)", example: "Most patients recover." },
        { kind: "Cấu trúc", pattern: "most/some/many + of + the/my/these + N", example: "Most of the patients recovered." },
      ] },
    ],
    usages: [
      { level: "A2", title: "some và any", explanation: "some trong câu khẳng định, lời mời, đề nghị; any trong câu phủ định và câu hỏi.", examples: [
        { en: "Would you like some water?", vi: "Anh/chị uống nước không?", register: "Spoken" },
        { en: "Do you have any allergies?", vi: "Anh/chị có dị ứng gì không?", register: "Spoken" },
      ] },
      { level: "B1", title: "Thái độ tích cực hay tiêu cực", explanation: "a few, a little nghe tích cực (có một ít); few, little nghe tiêu cực (thiếu).", examples: [
        { en: "We have a little time, so don't worry.", vi: "Chúng ta còn chút thời gian nên đừng lo.", register: "Spoken" },
        { en: "There is little evidence for this claim.", vi: "Có rất ít bằng chứng cho nhận định này.", register: "Academic" },
      ] },
      { level: "B2", title: "Từ trang trọng hơn", explanation: "a large number of (đếm được), a large amount of (không đếm được), numerous, considerable.", examples: [
        { en: "A large amount of fluid was seen.", vi: "Thấy một lượng lớn dịch.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "Danh từ không đếm được dễ nhầm", detail: "information, advice, evidence, equipment, furniture, research, news, luggage: không thêm -s. Muốn đếm: a piece of advice.", examTrap: true },
      { level: "B1", title: "any trong câu khẳng định", detail: "Nghĩa là 'bất kỳ': You can come any time." },
      { level: "B2", title: "fewer và less", detail: "fewer patients (đếm được), less time (không đếm được). Khi nói, nhiều người dùng less cho cả hai, nhưng bài thi thì phân biệt.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "few", meaning: "Rất ít, không đủ", example: "Few patients came." }, b: { label: "a few", meaning: "Một vài, có", example: "A few patients came." }, takeaway: "Thêm a là thêm hy vọng." },
      { a: { label: "most", meaning: "Phần lớn, nói chung", example: "Most people like music." }, b: { label: "most of the", meaning: "Phần lớn của một nhóm cụ thể", example: "Most of the people here are nurses." }, takeaway: "Sau of phải có the, my, these… Không nói most of people." },
    ],
    tips: ["Many đi với món đếm được; Much đi với món 'mênh mông' như nước, thời gian, tiền.", "Trong câu khẳng định khi nói, a lot of an toàn hơn much."],
    vietlishWarnings: [
      { wrong: "I need some informations.", correct: "I need some information.", why: "information không đếm được.", vietlish: "'Các thông tin', 'nhiều thông tin' khiến người học thêm -s." },
      { wrong: "Almost patients are old.", correct: "Most patients are old.", why: "almost là trạng từ (gần như), không đứng trực tiếp trước danh từ. Có thể nói almost all patients.", vietlish: "'Hầu hết' bị dịch thành almost." },
      { wrong: "Most of patients recovered.", correct: "Most of the patients recovered.", why: "Sau of cần the, hoặc bỏ of: Most patients." },
      { wrong: "I have much friends.", correct: "I have many friends.", why: "friends đếm được." },
    ],
    quickChecks: [
      { type: "choice", prompt: "Hurry up! We have very ___ time.", options: ["few", "little", "a little"], answerIndex: 1, explanation: "time (thời gian) không đếm được, và nghĩa là gần như hết: very little." },
      { type: "choice", prompt: "She gave me ___ useful advice.", options: ["a", "some", "many"], answerIndex: 1, explanation: "advice không đếm được nên không dùng a hay many." },
      { type: "fill", prompt: "How ___ tablets do you take a day?", hint: "much / many", answers: ["many"], explanation: "tablets đếm được: many." },
      { type: "choice", prompt: "___ the students passed.", options: ["Most", "Most of", "Almost"], answerIndex: 1, explanation: "Có the nên cần of: Most of the students." },
      { type: "choice", prompt: "There were ___ accidents than last year.", options: ["less", "fewer", "little"], answerIndex: 1, explanation: "accidents đếm được: fewer." },
    ],
  },
];
