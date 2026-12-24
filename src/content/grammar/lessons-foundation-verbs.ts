import type { GrammarLessonInput } from "../../lib/grammar/types";

/** Tier A1–A2: remaining tenses, modals, verb patterns. */
export const foundationVerbLessons: GrammarLessonInput[] = [
  {
    id: "g-present-continuous",
    bigPicture: {
      purpose: "Hiện tại tiếp diễn nói về việc đang diễn ra ngay lúc này, việc tạm thời quanh hiện tại, hoặc lịch hẹn đã sắp xếp.",
      diagram: { root: "am/is/are + V-ing", branches: [
        { label: "Ngay lúc này", note: "The patient is waiting." },
        { label: "Tạm thời", note: "I'm staying with a friend this week." },
        { label: "Lịch hẹn đã chốt", note: "We're meeting at 3." },
      ] },
    },
    timelines: [
      { title: "Đang diễn ra", example: "The patient is waiting outside.", marks: [{ kind: "span", from: 48, to: 72, label: "is waiting: bắt đầu trước và chưa kết thúc" }] },
      { title: "Lịch hẹn tương lai", example: "I'm seeing the dentist tomorrow.", now: 40, marks: [{ kind: "point", from: 75, label: "tomorrow: cuộc hẹn đã sắp xếp" }] },
    ],
    forms: [{ title: "am/is/are + V-ing", level: "A1", rows: [
      { kind: "Khẳng định", pattern: "S + am/is/are + V-ing", example: "She is reading the report." },
      { kind: "Phủ định", pattern: "S + am/is/are + not + V-ing", example: "The machine isn't working." },
      { kind: "Nghi vấn", pattern: "Am/Is/Are + S + V-ing?", example: "Are you feeling OK?" },
    ] }],
    usages: [
      { level: "A1", title: "Ngay lúc nói", explanation: "Hay đi với now, right now, at the moment; Look! và Listen! cũng là dấu hiệu.", examples: [
        { en: "I'm starting the scan now.", vi: "Tôi bắt đầu chụp bây giờ.", register: "Spoken" },
        { en: "Please wait. The doctor is speaking to a patient.", vi: "Xin chờ một chút. Bác sĩ đang nói chuyện với bệnh nhân.", register: "Spoken" },
      ] },
      { level: "A2", title: "Tạm thời quanh hiện tại", explanation: "Không nhất thiết đang làm đúng lúc nói.", examples: [
        { en: "He is taking antibiotics this week.", vi: "Tuần này anh ấy đang uống kháng sinh.", register: "Neutral" },
      ] },
      { level: "A2", title: "Lịch hẹn đã sắp xếp", explanation: "Có thời gian tương lai, thường có người khác liên quan.", examples: [
        { en: "I'm meeting Dr Lan on Friday.", vi: "Thứ Sáu tôi gặp bác sĩ Lan.", register: "Spoken" },
      ] },
      { level: "B1", title: "Xu hướng đang thay đổi", explanation: "Với get, become, increase, improve.", examples: [
        { en: "The number of cases is increasing.", vi: "Số ca đang tăng.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "Động từ trạng thái không dùng tiếp diễn", detail: "know, like, want, need, understand, believe: I understand, không nói I'm understanding.", examTrap: true },
      { level: "A1", title: "Chính tả V-ing", detail: "write → writing (bỏ e), sit → sitting (gấp đôi phụ âm), lie → lying." },
      { level: "B1", title: "have có hai nghĩa", detail: "Sở hữu: I have a car (không tiếp diễn). Ăn uống, trải qua: I'm having lunch." },
    ],
    contrasts: [
      { a: { label: "I work here.", meaning: "Lâu dài, nói chung", example: "I work at a clinic." }, b: { label: "I'm working.", meaning: "Lúc này, tạm thời", example: "I can't talk, I'm working." }, takeaway: "every day: hiện tại đơn. now: tiếp diễn." },
      { a: { label: "What do you do?", meaning: "Hỏi nghề nghiệp", example: "What do you do? — I'm a nurse." }, b: { label: "What are you doing?", meaning: "Hỏi đang làm gì", example: "What are you doing? — I'm cooking." }, takeaway: "Hai câu rất giống nhau nhưng hỏi hai chuyện khác nhau." },
    ],
    tips: ["Hai mảnh ghép: be và -ing. Thiếu một mảnh là sai.", "Chụp một bức ảnh trong đầu: việc nào đang chuyển động trong ảnh thì dùng -ing."],
    vietlishWarnings: [
      { wrong: "I waiting for the bus.", correct: "I am waiting for the bus.", why: "Thiếu be.", vietlish: "'Tôi đang chờ': 'đang' chỉ là một từ, còn tiếng Anh cần cả be và -ing." },
      { wrong: "I am understanding you.", correct: "I understand you.", why: "understand là động từ trạng thái." },
      { wrong: "She is work now.", correct: "She is working now.", why: "Sau is cần V-ing." },
      { wrong: "I am usually getting up at six.", correct: "I usually get up at six.", why: "Thói quen dùng hiện tại đơn." },
    ],
    quickChecks: [
      { type: "fill", prompt: "Quiet, please. The baby is ___ (sleep).", hint: "V-ing", answers: ["sleeping"], explanation: "Đang diễn ra: is + V-ing." },
      { type: "choice", prompt: "I ___ what you mean.", options: ["am knowing", "know", "knowing"], answerIndex: 1, explanation: "know là động từ trạng thái, không dùng tiếp diễn." },
      { type: "choice", prompt: "Listen! Someone ___.", options: ["calls", "is calling", "calling"], answerIndex: 1, explanation: "Listen! cho biết việc đang xảy ra." },
      { type: "choice", prompt: "She ___ at a hospital, but this month she ___ from home.", options: ["works / is working", "is working / works", "works / work"], answerIndex: 0, explanation: "Lâu dài: works. Tạm thời tháng này: is working." },
    ],
  },
  {
    id: "g-past-simple",
    bigPicture: {
      purpose: "Quá khứ đơn kể về việc đã kết thúc ở một thời điểm trong quá khứ. Người nghe biết hoặc đoán được lúc nào.",
      diagram: { root: "V-ed / V2", branches: [
        { label: "Một việc đã xong", note: "I fell yesterday." },
        { label: "Chuỗi việc", note: "He came in, sat down and smiled." },
        { label: "Thói quen cũ", note: "I smoked for ten years." },
      ] },
    },
    timelines: [
      { title: "Một việc đã xong", example: "I fell off my motorbike yesterday.", marks: [{ kind: "point", from: 35, label: "fell: xong trong quá khứ" }] },
      { title: "Chuỗi việc", example: "He sat down, opened his bag and took out a letter.", marks: [{ kind: "point", from: 18, label: "sat down" }, { kind: "point", from: 28, label: "opened", tone: "second" }, { kind: "point", from: 38, label: "took out", tone: "result" }] },
    ],
    forms: [
      { title: "Động từ thường", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "S + V-ed / V2", example: "The pain started last night." },
        { kind: "Phủ định", pattern: "S + didn't + V", example: "I didn't sleep well." },
        { kind: "Nghi vấn", pattern: "Did + S + V?", example: "Did you take your medicine?" },
      ] },
      { title: "to be", level: "A1", rows: [
        { kind: "Khẳng định", pattern: "I/He/She/It was · You/We/They were", example: "I was tired." },
        { kind: "Phủ định", pattern: "S + wasn't/weren't", example: "They weren't at home." },
        { kind: "Nghi vấn", pattern: "Was/Were + S + …?", example: "Were you born here?" },
      ] },
    ],
    usages: [
      { level: "A2", title: "Việc đã xong, có thời điểm", explanation: "yesterday, last week, in 2020, two days ago, when I was a child.", examples: [
        { en: "She had an operation two years ago.", vi: "Cô ấy đã phẫu thuật hai năm trước.", register: "Neutral" },
        { en: "When did you last eat?", vi: "Lần cuối anh/chị ăn là khi nào?", register: "Spoken" },
      ] },
      { level: "A2", title: "Kể chuyện theo thứ tự", explanation: "Dùng first, then, after that, finally.", examples: [
        { en: "First I felt dizzy, then I fell.", vi: "Đầu tiên tôi thấy chóng mặt, rồi tôi ngã.", register: "Spoken" },
      ] },
      { level: "B2", title: "Phần phương pháp, kết quả của bài báo", explanation: "Kể việc nghiên cứu đã làm và đã tìm thấy.", examples: [
        { en: "We included 120 patients in the study.", vi: "Chúng tôi đưa 120 bệnh nhân vào nghiên cứu.", register: "Academic" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "Động từ bất quy tắc", detail: "go → went, have → had, feel → felt, fall → fell. Xem cheat sheet Tổng hợp." },
      { level: "A2", title: "Chính tả -ed", detail: "stop → stopped, study → studied, live → lived; play → played." },
      { level: "A2", title: "Đọc đuôi -ed", detail: "Có ba cách đọc: /t/ như worked, /d/ như lived, /ɪd/ sau âm t hoặc d như started, needed.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "Quá khứ đơn", meaning: "Có thời điểm, đã kết thúc", example: "I saw him yesterday." }, b: { label: "Hiện tại hoàn thành", meaning: "Không nêu thời điểm, còn liên quan", example: "I have seen him before." }, takeaway: "Hỏi 'khi nào?' mà trả lời được thì dùng quá khứ đơn." },
      { a: { label: "used to + V", meaning: "Trước đây thường, nay không còn", example: "I used to smoke." }, b: { label: "be used to + V-ing/N", meaning: "Quen với", example: "I am used to working at night." }, takeaway: "Có be thì là 'quen với', theo sau là V-ing." },
    ],
    tips: ["did đã gánh quá khứ, động từ chính được nghỉ: did go, không phải did went.", "ago luôn đứng sau khoảng thời gian: two days ago."],
    vietlishWarnings: [
      { wrong: "Yesterday I go to the clinic.", correct: "Yesterday I went to the clinic.", why: "Có yesterday thì động từ phải ở quá khứ.", vietlish: "Tiếng Việt chỉ cần 'hôm qua', động từ không đổi." },
      { wrong: "I didn't went to work.", correct: "I didn't go to work.", why: "Sau didn't dùng nguyên mẫu." },
      { wrong: "He was fall down.", correct: "He fell down.", why: "Không thêm was trước động từ thường.", vietlish: "Nghĩ 'đã' = was." },
      { wrong: "Before two days I was sick.", correct: "Two days ago I was sick.", why: "'Cách đây' là … ago.", vietlish: "Dịch từng chữ 'trước đây hai ngày'." },
    ],
    quickChecks: [
      { type: "fill", prompt: "The pain ___ (begin) last night.", hint: "V2 của begin", answers: ["began"], explanation: "begin – began – begun; last night dùng V2." },
      { type: "choice", prompt: "Did you ___ breakfast?", options: ["had", "have", "has"], answerIndex: 1, explanation: "Sau did là nguyên mẫu." },
      { type: "choice", prompt: "They ___ at the meeting yesterday.", options: ["wasn't", "weren't", "didn't"], answerIndex: 1, explanation: "at the meeting đi với be; they dùng weren't." },
      { type: "choice", prompt: "I ___ him three days ago.", options: ["have met", "meet", "met"], answerIndex: 2, explanation: "three days ago là thời điểm đã qua: met." },
      { type: "choice", prompt: "Đuôi -ed của từ nào đọc là /ɪd/?", options: ["worked", "lived", "needed"], answerIndex: 2, explanation: "Sau âm /t/ hoặc /d/, đuôi -ed đọc là /ɪd/." },
    ],
  },
  {
    id: "g-will",
    bigPicture: {
      purpose: "will dùng cho quyết định đưa ra ngay lúc nói, lời hứa, đề nghị giúp đỡ và dự đoán về tương lai.",
      diagram: { root: "will + V", branches: [
        { label: "Quyết định tức thì", note: "I'll call the doctor." },
        { label: "Lời hứa, đề nghị", note: "I'll help you." },
        { label: "Dự đoán", note: "It will rain, I think." },
      ] },
    },
    timelines: [{ title: "Quyết định lúc nói, làm sau đó", example: "I'll open the window.", now: 45, marks: [{ kind: "point", from: 45, label: "lúc nói: vừa quyết định", tone: "second" }, { kind: "point", from: 65, label: "will open: việc xảy ra sau" }] }],
    forms: [{ title: "will + động từ nguyên mẫu", level: "A2", rows: [
      { kind: "Khẳng định", pattern: "S + will ('ll) + V", example: "The nurse will help you." },
      { kind: "Phủ định", pattern: "S + will not (won't) + V", example: "It won't hurt." },
      { kind: "Nghi vấn", pattern: "Will + S + V?", example: "Will it take long?" },
    ] }],
    usages: [
      { level: "A2", title: "Quyết định ngay lúc nói", explanation: "Trước đó chưa có kế hoạch.", examples: [
        { en: "The phone's ringing. I'll get it.", vi: "Điện thoại reo kìa. Để tôi nghe.", register: "Spoken" },
      ] },
      { level: "A2", title: "Hứa, trấn an, đề nghị giúp", explanation: "Rất hữu ích khi nói với bệnh nhân.", examples: [
        { en: "Don't worry. I'll explain everything.", vi: "Đừng lo. Tôi sẽ giải thích mọi thứ.", register: "Spoken" },
        { en: "We will contact you when the results are ready.", vi: "Chúng tôi sẽ liên hệ khi có kết quả.", register: "Written" },
      ] },
      { level: "A2", title: "Dự đoán theo ý kiến", explanation: "Đi với I think, I'm sure, probably, maybe.", examples: [
        { en: "I think you'll feel better tomorrow.", vi: "Tôi nghĩ ngày mai bạn sẽ thấy khỏe hơn.", register: "Spoken" },
      ] },
      { level: "B1", title: "Kết quả trong câu điều kiện loại 1", explanation: "will nằm ở vế chính, không ở vế if.", examples: [
        { en: "If you rest, you will recover faster.", vi: "Nếu nghỉ ngơi, bạn sẽ hồi phục nhanh hơn.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "Sau when, if, before, after, until không dùng will", detail: "I'll call you when I arrive, không nói when I will arrive.", examTrap: true },
      { level: "A2", title: "Shall I…? / Shall we…?", detail: "Dùng để đề nghị, nhất là trong tiếng Anh–Anh: Shall I open the window?" },
      { level: "B1", title: "Vị trí của probably", detail: "Đứng sau will nhưng trước won't: He will probably come. He probably won't come.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "will", meaning: "Vừa quyết định", example: "I'm thirsty. I'll buy some water." }, b: { label: "be going to", meaning: "Đã định từ trước", example: "I'm going to buy a car this year." }, takeaway: "Quyết định lúc nói: will. Kế hoạch có sẵn: going to." },
      { a: { label: "will", meaning: "Chắc chắn hơn", example: "It will rain." }, b: { label: "might", meaning: "Có thể", example: "It might rain." }, takeaway: "Không chắc thì đừng dùng will." },
    ],
    tips: ["will không đổi theo chủ ngữ, không thêm -s, không có to phía sau.", "Nghe điện thoại, mở cửa, xách đồ giúp: phản xạ đầu tiên là I'll…"],
    vietlishWarnings: [
      { wrong: "I will to call you.", correct: "I will call you.", why: "Sau will là nguyên mẫu không to." },
      { wrong: "When I will finish, I will call you.", correct: "When I finish, I will call you.", why: "Sau when dùng hiện tại đơn.", vietlish: "'Khi tôi (sẽ) xong tôi sẽ gọi' khiến người học dùng will hai lần." },
      { wrong: "She will busy tomorrow.", correct: "She will be busy tomorrow.", why: "busy là tính từ nên cần be.", vietlish: "Dịch từng chữ 'sẽ bận'." },
      { wrong: "He wills come.", correct: "He will come.", why: "will không thêm -s." },
    ],
    quickChecks: [
      { type: "choice", prompt: "That bag looks heavy. I ___ you.", options: ["help", "'ll help", "'m helping"], answerIndex: 1, explanation: "Đề nghị giúp ngay lúc nói: will." },
      { type: "fill", prompt: "Don't worry, it will ___ over soon.", hint: "động từ to be", answers: ["be"], explanation: "Sau will dùng nguyên mẫu: be." },
      { type: "choice", prompt: "I'll call you when I ___ home.", options: ["will get", "get", "got"], answerIndex: 1, explanation: "Sau when nói về tương lai dùng hiện tại đơn." },
      { type: "choice", prompt: "Dạng phủ định viết gọn của will not là:", options: ["willn't", "won't", "wouldn't"], answerIndex: 1, explanation: "will not → won't." },
    ],
  },
  {
    id: "g-going-to",
    bigPicture: {
      purpose: "be going to nói về dự định đã có trước lúc nói, hoặc dự đoán dựa trên dấu hiệu nhìn thấy ngay bây giờ.",
      diagram: { root: "am/is/are + going to + V", branches: [
        { label: "Dự định có sẵn", note: "I'm going to study tonight." },
        { label: "Dấu hiệu trước mắt", note: "Look! He's going to fall." },
      ] },
    },
    timelines: [
      { title: "Dự định có từ trước", example: "I'm going to change my job.", now: 50, marks: [{ kind: "point", from: 28, label: "đã quyết định trước đó", tone: "second" }, { kind: "point", from: 78, label: "change my job: việc sẽ làm" }] },
    ],
    forms: [{ title: "am/is/are going to + V", level: "A2", rows: [
      { kind: "Khẳng định", pattern: "S + am/is/are + going to + V", example: "I'm going to put a pillow under your knees." },
      { kind: "Phủ định", pattern: "S + am/is/are + not + going to + V", example: "We aren't going to use contrast." },
      { kind: "Nghi vấn", pattern: "Am/Is/Are + S + going to + V?", example: "Are you going to stay long?" },
    ] }],
    usages: [
      { level: "A2", title: "Dự định, kế hoạch", explanation: "Người nói đã nghĩ đến từ trước.", examples: [
        { en: "I'm going to take the exam in June.", vi: "Tôi định thi vào tháng Sáu.", register: "Spoken" },
      ] },
      { level: "A2", title: "Báo trước việc sắp làm", explanation: "Cách nói tự nhiên để bệnh nhân biết bước tiếp theo.", examples: [
        { en: "I'm going to move the table now.", vi: "Bây giờ tôi sẽ di chuyển bàn chụp.", register: "Spoken" },
      ] },
      { level: "A2", title: "Dự đoán có dấu hiệu", explanation: "Có bằng chứng thấy được lúc này.", examples: [
        { en: "Look at those clouds. It's going to rain.", vi: "Nhìn mây kìa. Trời sắp mưa rồi.", register: "Spoken" },
      ] },
      { level: "B1", title: "Dự định trong quá khứ không thành", explanation: "was/were going to + V.", examples: [
        { en: "I was going to call you, but I forgot.", vi: "Tôi đã định gọi cho bạn nhưng quên mất.", register: "Spoken" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "gonna chỉ dùng khi nói", detail: "gonna là cách đọc nhanh của going to. Không viết trong email công việc hay bài luận." },
      { level: "A2", title: "going to go có thể rút gọn", detail: "I'm going to go to Hue thường nói gọn thành I'm going to Hue." },
      { level: "A2", title: "Đừng quên be", detail: "I going to… là lỗi rất hay gặp trong bài thi.", examTrap: true },
    ],
    contrasts: [
      { a: { label: "be going to", meaning: "Dự định, có thể chưa sắp xếp", example: "I'm going to see a dentist." }, b: { label: "Hiện tại tiếp diễn", meaning: "Đã đặt lịch, có giờ hẹn", example: "I'm seeing the dentist at 3 p.m." }, takeaway: "Trong đầu: going to. Trong lịch hẹn: V-ing." },
      { a: { label: "be going to", meaning: "Dự đoán có dấu hiệu", example: "It's going to rain. Look!" }, b: { label: "will", meaning: "Dự đoán theo ý kiến", example: "I think it will rain next week." }, takeaway: "Thấy bằng chứng: going to. Chỉ nghĩ vậy: will." },
    ],
    tips: ["going to = 'định' hoặc 'sắp'; will = 'sẽ', 'để tôi'.", "Đếm đủ bốn mảnh: be + going + to + động từ gốc."],
    vietlishWarnings: [
      { wrong: "I going to buy a car.", correct: "I am going to buy a car.", why: "Thiếu be.", vietlish: "'Tôi định mua xe' không có từ nào tương ứng với am." },
      { wrong: "She is going to works tonight.", correct: "She is going to work tonight.", why: "Sau to là động từ nguyên mẫu." },
      { wrong: "I will going to visit her.", correct: "I am going to visit her.", why: "Không ghép will với going to." },
    ],
    quickChecks: [
      { type: "choice", prompt: "Be careful! You ___ fall.", options: ["are going to", "going to", "will to"], answerIndex: 0, explanation: "Có dấu hiệu trước mắt: are going to." },
      { type: "fill", prompt: "What ___ you going to do tonight?", hint: "động từ to be", answers: ["are"], explanation: "Câu hỏi: Wh- + are + you + going to + V?" },
      { type: "choice", prompt: "Đã có kế hoạch từ tháng trước:", options: ["I'll visit Hue, I think.", "I'm going to visit Hue next week.", "I visit Hue next week."], answerIndex: 1, explanation: "Dự định có sẵn dùng be going to." },
      { type: "choice", prompt: "She isn't going to ___ the job.", options: ["takes", "taking", "take"], answerIndex: 2, explanation: "Sau going to dùng nguyên mẫu." },
    ],
  },
  {
    id: "g-basic-modals",
    bigPicture: {
      purpose: "Động từ khuyết thiếu đứng trước động từ chính để thêm nghĩa: có thể, nên, phải, được phép.",
      diagram: { root: "Bạn muốn nói gì?", branches: [
        { label: "Khả năng", note: "can, could" },
        { label: "Xin phép, nhờ", note: "can, could, may" },
        { label: "Lời khuyên", note: "should" },
        { label: "Bắt buộc, cấm", note: "must, have to, mustn't" },
      ] },
    },
    forms: [
      { title: "can, could, should, must, may", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "S + modal + V", example: "You should rest." },
        { kind: "Phủ định", pattern: "S + modal + not + V", example: "You shouldn't drive." },
        { kind: "Nghi vấn", pattern: "Modal + S + V?", example: "Can you hear me?" },
      ] },
      { title: "have to", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "S + have to / has to + V", example: "She has to work tonight." },
        { kind: "Phủ định", pattern: "S + don't/doesn't have to + V", example: "You don't have to pay." },
        { kind: "Nghi vấn", pattern: "Do/Does + S + have to + V?", example: "Do I have to fast?" },
      ] },
    ],
    usages: [
      { level: "A1", title: "Khả năng: can / can't", explanation: "Quá khứ dùng could / couldn't.", examples: [
        { en: "Can you lift your arm?", vi: "Anh/chị nâng tay lên được không?", register: "Spoken" },
        { en: "I couldn't sleep last night.", vi: "Đêm qua tôi không ngủ được.", register: "Spoken" },
      ] },
      { level: "A2", title: "Xin phép và nhờ vả", explanation: "could lịch sự hơn can; may trang trọng khi xin phép.", examples: [
        { en: "Could you sign here, please?", vi: "Anh/chị ký vào đây giúp tôi nhé?", register: "Spoken" },
        { en: "May I come in?", vi: "Tôi vào được không?", register: "Spoken" },
      ] },
      { level: "A2", title: "Lời khuyên: should", explanation: "Nhẹ hơn must.", examples: [
        { en: "You should drink more water.", vi: "Bạn nên uống nhiều nước hơn.", register: "Neutral" },
      ] },
      { level: "A2", title: "Bắt buộc và cấm", explanation: "must, have to: phải. mustn't: cấm.", examples: [
        { en: "All visitors must wear a badge.", vi: "Mọi khách đến phải đeo thẻ.", register: "Written" },
        { en: "You mustn't wear metal in the MRI room.", vi: "Không được mang đồ kim loại trong phòng MRI.", register: "Spoken" },
      ] },
      { level: "B1", title: "Mức độ chắc chắn: may, might", explanation: "Dùng khi chưa chắc.", examples: [
        { en: "You may feel a little warm.", vi: "Có thể anh/chị sẽ thấy hơi ấm.", register: "Neutral" },
      ] },
    ],
    exceptions: [
      { level: "A2", title: "mustn't khác don't have to", detail: "mustn't = cấm. don't have to = không cần, làm cũng được.", examTrap: true },
      { level: "A2", title: "must không có quá khứ", detail: "Dùng had to: I had to wait two hours.", examTrap: true },
      { level: "B1", title: "could và was able to", detail: "Khả năng chung trong quá khứ: could swim. Làm được trong một lần cụ thể: was able to escape." },
    ],
    contrasts: [
      { a: { label: "must", meaning: "Người nói thấy cần, hoặc nội quy viết", example: "I must call my mother." }, b: { label: "have to", meaning: "Quy định, hoàn cảnh bên ngoài", example: "I have to be at work by 7." }, takeaway: "Khi nói hằng ngày, have to phổ biến hơn." },
      { a: { label: "should", meaning: "Nên, lời khuyên", example: "You should see a doctor." }, b: { label: "must", meaning: "Phải, mức độ mạnh", example: "You must stop smoking." }, takeaway: "Khuyên thì should; bắt buộc thì must." },
    ],
    tips: ["Modal rất 'lười': không thêm -s, không cần do, không cần to.", "don't have to = khỏi phải. mustn't = không được."],
    vietlishWarnings: [
      { wrong: "She can speaks English.", correct: "She can speak English.", why: "Sau can dùng nguyên mẫu." },
      { wrong: "You must to rest.", correct: "You must rest.", why: "Sau must không có to." },
      { wrong: "You mustn't come if you are busy. (ý: không cần đến)", correct: "You don't have to come if you are busy.", why: "mustn't nghĩa là cấm.", vietlish: "'Không phải đến' bị ghép từng chữ thành must + not." },
      { wrong: "I can to help you.", correct: "I can help you.", why: "Sau can không có to.", vietlish: "Người học nghĩ 'có thể để giúp' nên thêm to." },
    ],
    quickChecks: [
      { type: "choice", prompt: "He can ___ three languages.", options: ["speaks", "speak", "to speak"], answerIndex: 1, explanation: "Sau can là nguyên mẫu không to." },
      { type: "choice", prompt: "Ngày mai là ngày nghỉ. You ___ get up early.", options: ["mustn't", "don't have to", "can't"], answerIndex: 1, explanation: "Không cần dậy sớm (nhưng muốn thì vẫn được): don't have to." },
      { type: "fill", prompt: "Yesterday I ___ to wait for an hour.", hint: "quá khứ của have to", answers: ["had"], explanation: "Quá khứ của must/have to là had to." },
      { type: "choice", prompt: "Lời khuyên nhẹ nhàng:", options: ["You must sleep now!", "You should get some sleep.", "You mustn't sleep."], answerIndex: 1, explanation: "should dùng cho lời khuyên." },
    ],
  },
  {
    id: "g-gerund-infinitive",
    bigPicture: {
      purpose: "Khi hai động từ đi liền nhau, động từ thứ nhất quyết định động từ thứ hai là to V hay V-ing.",
      diagram: { root: "Động từ 1 + Động từ 2", branches: [
        { label: "+ to V", note: "want, need, decide, hope, plan" },
        { label: "+ V-ing", note: "enjoy, finish, avoid, mind, keep" },
        { label: "Cả hai, nghĩa gần như nhau", note: "like, love, start, begin" },
        { label: "Cả hai, khác nghĩa", note: "stop, remember, try" },
      ] },
    },
    forms: [
      { title: "Động từ + to V", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "S + want/need/decide/hope + to V", example: "I want to learn English." },
        { kind: "Phủ định", pattern: "S + decide/try + not to V", example: "Try not to cough." },
        { kind: "Nghi vấn", pattern: "Do/Does + S + want + to V?", example: "Do you want to sit down?" },
      ] },
      { title: "Động từ + V-ing", level: "A2", rows: [
        { kind: "Khẳng định", pattern: "S + enjoy/finish/avoid/mind + V-ing", example: "I enjoy reading." },
        { kind: "Nghi vấn", pattern: "Do you mind + V-ing?", example: "Do you mind waiting?" },
        { kind: "Cấu trúc", pattern: "giới từ + V-ing", example: "Thank you for coming." },
      ] },
    ],
    usages: [
      { level: "A2", title: "to V: mong muốn, kế hoạch", explanation: "Thường hướng về việc chưa làm.", examples: [
        { en: "I hope to pass the exam.", vi: "Tôi hy vọng thi đậu.", register: "Neutral" },
      ] },
      { level: "A2", title: "to V chỉ mục đích", explanation: "Trả lời câu hỏi 'để làm gì?'.", examples: [
        { en: "I came to collect my results.", vi: "Tôi đến để lấy kết quả.", register: "Spoken" },
      ] },
      { level: "A2", title: "V-ing: sở thích, việc đang có", explanation: "Cũng dùng sau go: go swimming, go shopping.", examples: [
        { en: "She enjoys teaching young doctors.", vi: "Cô ấy thích dạy các bác sĩ trẻ.", register: "Neutral" },
        { en: "Please avoid eating before the scan.", vi: "Xin tránh ăn trước khi chụp.", register: "Written" },
      ] },
      { level: "B1", title: "V-ing làm chủ ngữ", explanation: "Động từ theo sau chia số ít.", examples: [
        { en: "Smoking damages your lungs.", vi: "Hút thuốc làm hại phổi.", register: "Written" },
      ] },
    ],
    exceptions: [
      { level: "B1", title: "stop", detail: "stop smoking = bỏ hút thuốc. stop to smoke = dừng lại để hút thuốc.", examTrap: true },
      { level: "B1", title: "remember", detail: "remember to call = nhớ phải gọi. remember calling = nhớ là đã gọi.", examTrap: true },
      { level: "B1", title: "look forward to + V-ing", detail: "to ở đây là giới từ: I look forward to hearing from you.", examTrap: true },
      { level: "A2", title: "make và let", detail: "make/let + người + V (không to): Let me check. It makes me feel sick." },
    ],
    contrasts: [
      { a: { label: "like", meaning: "Thích nói chung", example: "I like swimming." }, b: { label: "would like to V", meaning: "Muốn, lịch sự", example: "I would like to book an appointment." }, takeaway: "would like luôn đi với to V." },
      { a: { label: "to + V", meaning: "Mục đích có động từ", example: "I went out to buy milk." }, b: { label: "for + danh từ", meaning: "Mục đích là danh từ", example: "I went out for a coffee." }, takeaway: "Có động từ: to. Chỉ có danh từ: for." },
    ],
    tips: ["to V nhìn về phía trước (muốn, định, hy vọng). V-ing nhìn vào việc đang có hoặc đã làm (thích, xong, nhớ).", "Sau giới từ (for, of, in, about, without) luôn là V-ing."],
    vietlishWarnings: [
      { wrong: "I want learn English.", correct: "I want to learn English.", why: "want + to V.", vietlish: "'Tôi muốn học' không có từ nối giữa hai động từ." },
      { wrong: "I came here for study.", correct: "I came here to study.", why: "Mục đích có động từ dùng to V.", vietlish: "Dịch 'để' thành for." },
      { wrong: "I enjoy to read.", correct: "I enjoy reading.", why: "enjoy + V-ing." },
      { wrong: "Thank you for help me.", correct: "Thank you for helping me.", why: "Sau giới từ for dùng V-ing." },
    ],
    quickChecks: [
      { type: "fill", prompt: "She decided ___ (stay) at home.", hint: "to V hoặc V-ing", answers: ["to stay"], explanation: "decide + to V." },
      { type: "fill", prompt: "Have you finished ___ (eat)?", hint: "to V hoặc V-ing", answers: ["eating"], explanation: "finish + V-ing." },
      { type: "choice", prompt: "He had chest problems, so he stopped ___.", options: ["to smoke", "smoking", "smoke"], answerIndex: 1, explanation: "Bỏ hẳn việc hút thuốc: stop + V-ing." },
      { type: "choice", prompt: "I went to the pharmacy ___ some medicine.", options: ["for buy", "to buy", "buying"], answerIndex: 1, explanation: "Mục đích có động từ: to V." },
      { type: "choice", prompt: "I'm interested in ___ more.", options: ["learn", "to learn", "learning"], answerIndex: 2, explanation: "Sau giới từ in dùng V-ing." },
    ],
  },
];
