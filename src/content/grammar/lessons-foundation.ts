import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier A1–A2. */
export const foundationLessons: GrammarLessonInput[] = [
  {
    id: "g-present-simple",
    bigPicture: {
      purpose: "Thì hiện tại đơn nói về những điều đúng nói chung hoặc lặp đi lặp lại, không phải việc đang xảy ra ngay lúc này.",
      diagram: {
        root: "Hiện tại đơn",
        branches: [
          { label: "Thói quen", note: "I start work at 7 a.m." },
          { label: "Sự thật", note: "Bones absorb X-rays." },
          { label: "Trạng thái", note: "I know this patient." },
          { label: "Lịch trình", note: "The clinic opens at 8." },
        ],
      },
    },
    timelines: [
      { title: "Thói quen lặp lại", example: "I usually go to work by motorbike.", marks: [{ kind: "repeat", from: 8, to: 95, label: "go to work: lặp lại trước, trong và sau hiện tại" }] },
      { title: "Sự thật, trạng thái", example: "She works at a medical centre.", marks: [{ kind: "span", from: 5, to: 97, label: "works: đúng trong cả một giai đoạn dài" }] },
    ],
    forms: [
      {
        title: "Động từ thường",
        level: "A1",
        rows: [
          { kind: "Khẳng định", pattern: "I/You/We/They + V · He/She/It + V-s/es", example: "She works at a hospital." },
          { kind: "Phủ định", pattern: "S + don't/doesn't + V", example: "He doesn't work on Sundays." },
          { kind: "Nghi vấn", pattern: "Do/Does + S + V?", example: "Does it hurt?" },
        ],
      },
      {
        title: "Động từ to be",
        level: "A1",
        rows: [
          { kind: "Khẳng định", pattern: "I am · You/We/They are · He/She/It is", example: "I am a radiologist." },
          { kind: "Phủ định", pattern: "S + am/is/are + not", example: "The image isn't clear." },
          { kind: "Nghi vấn", pattern: "Am/Is/Are + S …?", example: "Are you allergic to contrast?" },
        ],
      },
    ],
    usages: [
      { level: "A1", title: "Thói quen, việc lặp lại", explanation: "Hay đi với always, usually, often, sometimes, never, every day. Trạng từ đứng trước động từ thường, đứng sau to be.", examples: [
        { en: "I usually go to work at 7 a.m.", vi: "Tôi thường đi làm lúc 7 giờ sáng.", register: "Neutral" },
        { en: "She is always on time.", vi: "Cô ấy luôn đúng giờ.", register: "Spoken" },
      ] },
      { level: "A1", title: "Sự thật và trạng thái", explanation: "Điều đúng lâu dài; các động từ chỉ trạng thái như know, like, need, want.", examples: [
        { en: "Water boils at 100 degrees Celsius.", vi: "Nước sôi ở 100 độ C.", register: "Neutral" },
        { en: "Do you need any help?", vi: "Bạn có cần giúp gì không?", register: "Spoken" },
      ] },
      { level: "A2", title: "Lịch trình cố định trong tương lai", explanation: "Giờ tàu xe, lịch làm việc, lịch họp có sẵn.", examples: [{ en: "The next bus leaves at 9:15.", vi: "Chuyến xe buýt tiếp theo khởi hành lúc 9 giờ 15.", register: "Neutral" }] },
      { level: "B1", title: "Mô tả nội dung tài liệu, hình ảnh", explanation: "Khi nói bức ảnh, bảng, bài báo cho thấy điều gì, dùng hiện tại đơn.", examples: [{ en: "This image shows a small fracture.", vi: "Hình này cho thấy một đường gãy nhỏ.", register: "Academic" }] },
    ],
    exceptions: [
      { level: "A1", title: "Quy tắc thêm -es và -ies", detail: "Tận cùng -s, -ss, -sh, -ch, -x, -o thêm -es: watches, goes. Phụ âm + y đổi thành -ies: studies; nguyên âm + y chỉ thêm -s: plays." },
      { level: "A1", title: "have → has", detail: "Dạng bất quy tắc: She has two children. Nhưng sau does lại là have: Does she have any children?", examTrap: true },
      { level: "A2", title: "Sau when, if, until, as soon as không dùng will", detail: "Dù nói về tương lai vẫn dùng hiện tại đơn: I'll call you when I finish.", examTrap: true },
    ],
    contrasts: [
      {
        a: { label: "Hiện tại đơn", meaning: "Nói chung, lặp lại", example: "I work at a hospital." },
        b: { label: "Hiện tại tiếp diễn", meaning: "Ngay lúc này, tạm thời", example: "I'm working from home this week." },
        takeaway: "Hỏi 'thường xuyên hay lúc này?'. Thường xuyên: V-s/es. Lúc này: am/is/are + V-ing.",
      },
      {
        a: { label: "do (trợ động từ)", meaning: "Giúp đặt câu hỏi, phủ định; không dịch", example: "Do you smoke?" },
        b: { label: "do (động từ chính)", meaning: "Làm", example: "I do my homework at night." },
        takeaway: "Một câu có thể có cả hai: What do you do?",
      },
    ],
    tips: [
      "Chỉ một chữ s: nếu does đã 'giữ' s thì động từ chính trả s lại. She works, nhưng Does she work?",
      "He, she, it: động từ thêm s (hoặc es) cho đủ bộ.",
    ],
    vietlishWarnings: [
      { wrong: "She work at a hospital.", correct: "She works at a hospital.", why: "Chủ ngữ he/she/it cần -s/-es.", vietlish: "Động từ tiếng Việt không đổi theo chủ ngữ nên người học hay quên -s." },
      { wrong: "I am go to work by motorbike.", correct: "I go to work by motorbike.", why: "Không đặt to be trước động từ thường ở hiện tại đơn." },
      { wrong: "He doesn't works here.", correct: "He doesn't work here.", why: "Sau doesn't, động từ trở về nguyên mẫu." },
      { wrong: "She very busy.", correct: "She is very busy.", why: "Trước tính từ cần to be.", vietlish: "Dịch từng chữ 'Cô ấy rất bận' nên thiếu is." },
    ],
    quickChecks: [
      { type: "choice", prompt: "My sister ___ in a pharmacy.", options: ["work", "works", "is work"], answerIndex: 1, explanation: "My sister = she, nên động từ thêm -s." },
      { type: "fill", prompt: "The nurse ___ not work on Sundays.", hint: "do / does", answers: ["does"], explanation: "The nurse là ngôi thứ ba số ít nên dùng does not." },
      { type: "choice", prompt: "Câu nào đúng?", options: ["Does he has a fever?", "Do he have a fever?", "Does he have a fever?"], answerIndex: 2, explanation: "Does đi với he, và sau does động từ ở nguyên mẫu: have." },
      { type: "choice", prompt: "I ___ late for work.", options: ["never am", "am never", "never"], answerIndex: 1, explanation: "Trạng từ tần suất đứng sau to be: am never." },
      { type: "fill", prompt: "I'll call you when the scan ___ (finish).", hint: "chia động từ finish", answers: ["finishes"], explanation: "Sau when nói về tương lai vẫn dùng hiện tại đơn; the scan = it nên là finishes." },
    ],
  },
  {
    id: "g-present-perfect-basic",
    bigPicture: {
      purpose: "Hiện tại hoàn thành là cây cầu nối quá khứ với hiện tại: việc xảy ra trước đây nhưng vẫn còn liên quan đến bây giờ.",
      diagram: {
        root: "have/has + V3",
        branches: [
          { label: "Trải nghiệm", note: "ever, never" },
          { label: "Kết quả hiện tại", note: "just, already, yet" },
          { label: "Kéo dài đến nay", note: "for, since" },
        ],
      },
    },
    timelines: [
      { title: "Trải nghiệm: không cần nói lúc nào", example: "I have been to Singapore twice.", marks: [{ kind: "repeat", from: 12, to: 55, label: "have been: vào lúc nào đó trước hiện tại" }] },
      { title: "Kéo dài đến nay", example: "I have worked here since 2020.", marks: [{ kind: "point", from: 20, label: "2020: điểm bắt đầu (since)", tone: "second" }, { kind: "span", from: 20, to: 60, label: "have worked: kéo dài đến bây giờ" }] },
      { title: "So với quá khứ đơn", example: "I worked there in 2015.", marks: [{ kind: "point", from: 25, label: "worked: đã xong, có thời điểm rõ, không nối đến hiện tại", tone: "second" }] },
    ],
    forms: [
      {
        title: "have/has + quá khứ phân từ (V3)",
        level: "A2",
        rows: [
          { kind: "Khẳng định", pattern: "I/You/We/They have + V3 · He/She/It has + V3", example: "The patient has arrived." },
          { kind: "Phủ định", pattern: "S + haven't/hasn't + V3", example: "I haven't seen the report yet." },
          { kind: "Nghi vấn", pattern: "Have/Has + S + V3?", example: "Have you ever had surgery?" },
        ],
      },
    ],
    usages: [
      { level: "A2", title: "Trải nghiệm trong đời", explanation: "Dùng ever trong câu hỏi, never trong câu phủ định. Không nói thời điểm.", examples: [
        { en: "Have you ever had an MRI scan?", vi: "Anh/chị đã từng chụp MRI chưa?", register: "Spoken" },
        { en: "I have never been to Japan.", vi: "Tôi chưa bao giờ đến Nhật.", register: "Neutral" },
      ] },
      { level: "A2", title: "Việc vừa xong, kết quả còn thấy", explanation: "just (vừa mới), already (đã… rồi), yet (chưa; đứng cuối câu hỏi và câu phủ định).", examples: [
        { en: "I've just finished my shift.", vi: "Tôi vừa hết ca trực.", register: "Spoken" },
        { en: "Has the doctor called yet?", vi: "Bác sĩ đã gọi chưa?", register: "Spoken" },
      ] },
      { level: "B1", title: "Kéo dài từ quá khứ đến nay", explanation: "for + khoảng thời gian, since + mốc bắt đầu.", examples: [{ en: "She has worked here for five years.", vi: "Cô ấy đã làm ở đây được năm năm.", register: "Neutral" }] },
      { level: "B2", title: "Tổng kết nghiên cứu đến nay", explanation: "Trong bài báo, dùng khi nói các nghiên cứu đã có mà không nêu năm cụ thể.", examples: [{ en: "Several studies have examined this question.", vi: "Một số nghiên cứu đã xem xét câu hỏi này.", register: "Academic" }] },
    ],
    exceptions: [
      { level: "A2", title: "Không đi với thời điểm đã xong", detail: "yesterday, last week, in 2019, two days ago → dùng quá khứ đơn: I saw him yesterday.", examTrap: true },
      { level: "B1", title: "gone hay been", detail: "He has gone to the ward (đã đi, chưa về). He has been to the ward (đã đi và đã về).", examTrap: true },
      { level: "B1", title: "Anh–Anh và Anh–Mỹ", detail: "Với just, already, yet, người Mỹ khi nói hay dùng quá khứ đơn: Did you eat yet? Người Anh thường nói Have you eaten yet?" },
    ],
    contrasts: [
      {
        a: { label: "Hiện tại hoàn thành", meaning: "Không nêu thời điểm, còn liên quan hiện tại", example: "I have lost my badge." },
        b: { label: "Quá khứ đơn", meaning: "Có thời điểm, đã kết thúc", example: "I lost my badge yesterday." },
        takeaway: "Có mốc thời gian đã qua thì dùng quá khứ đơn.",
      },
      {
        a: { label: "for", meaning: "Khoảng thời gian", example: "for three days" },
        b: { label: "since", meaning: "Mốc bắt đầu", example: "since Monday" },
        takeaway: "Trả lời 'bao lâu': for. Trả lời 'từ khi nào': since.",
      },
    ],
    tips: [
      "Since = Starting point (điểm bắt đầu). For = Full length (cả khoảng).",
      "Nghe thấy 'ago' hoặc 'yesterday' thì cất have/has đi.",
    ],
    vietlishWarnings: [
      { wrong: "I have seen this patient yesterday.", correct: "I saw this patient yesterday.", why: "yesterday là thời điểm đã xong nên dùng quá khứ đơn.", vietlish: "'Đã' trong tiếng Việt dùng cho cả hai thì, nên dễ chọn nhầm have + V3." },
      { wrong: "I work here since 2020.", correct: "I have worked here since 2020.", why: "Việc bắt đầu trong quá khứ và còn tiếp tục cần have/has + V3.", vietlish: "Dịch từng chữ 'Tôi làm ở đây từ 2020'." },
      { wrong: "She has worked here since five years.", correct: "She has worked here for five years.", why: "five years là khoảng thời gian nên dùng for." },
      { wrong: "He has went home.", correct: "He has gone home.", why: "Sau have/has là V3 (gone), không phải V2 (went)." },
    ],
    quickChecks: [
      { type: "choice", prompt: "I ___ him two days ago.", options: ["have seen", "saw", "have saw"], answerIndex: 1, explanation: "two days ago là thời điểm đã xong nên dùng quá khứ đơn: saw." },
      { type: "fill", prompt: "She has worked here ___ 2018.", hint: "for / since", answers: ["since"], explanation: "2018 là mốc bắt đầu nên dùng since." },
      { type: "choice", prompt: "___ you ever had an operation?", options: ["Did", "Have", "Are"], answerIndex: 1, explanation: "ever + had (V3) hỏi về trải nghiệm: Have you ever had…?" },
      { type: "fill", prompt: "The patient has ___ (take) the tablets already.", hint: "V3 của take", answers: ["taken"], explanation: "take – took – taken; sau has dùng V3." },
      { type: "choice", prompt: "Câu nào có nghĩa 'Anh ấy đã đi xuống khoa và chưa về'?", options: ["He has been to the ward.", "He has gone to the ward.", "He went to the ward every day."], answerIndex: 1, explanation: "has gone: đã đi và chưa về; has been: đã đi và đã về." },
    ],
  },
];
