/**
 * Diagnostic imaging pack (domain "medical"): terms, modality sentence patterns,
 * case-conference language and paper-summary language.
 *
 * - All cases and reports are invented for teaching. No real patient data.
 * - IPA: `ipa_source` says how each transcription was checked.
 *     "oxford"      both BrE and NAmE compared with Oxford Learner's Dictionaries (24/12/2026)
 *     "oxford-bre"  only the BrE form could be compared; NAmE follows Oxford's /oʊ/ convention
 *     "unverified"  written from dictionary conventions but not yet compared; the UI says so
 */
import { STAGE_CONFIG } from "../lib/curriculum/levels";
import type { SeedLesson, SeedUnit, SeedVocab } from "./seed-data";

export const MED_B1 = "b1-med-imaging-basics";
export const MED_C1 = "c1-med-reporting";

export const radiologyUnits: SeedUnit[] = [
  {
    id: MED_B1,
    stage: "B1",
    order_index: 10,
    title: "Imaging basics: modalities, anatomy, findings",
    title_vi: "Chẩn đoán hình ảnh cơ bản",
    description: "Từ vựng X-quang, CT, MRI, siêu âm; giải phẫu; mẫu câu mô tả dấu hiệu. Ca bệnh đều là hư cấu.",
    skill_weights: STAGE_CONFIG.B1.weights,
    domain: "medical",
  },
  {
    id: MED_C1,
    stage: "C1_C2",
    order_index: 10,
    title: "Radiology reporting, case conferences and papers",
    title_vi: "Báo cáo, hội chẩn và tóm tắt bài báo",
    description: "Viết phần Impression, trình bày ca trong hội chẩn, tóm tắt bài báo khoa học. Ca bệnh đều là hư cấu.",
    skill_weights: STAGE_CONFIG.C1_C2.weights,
    domain: "medical",
  },
];

const L = {
  modalities: "b1-med-l1-modalities",
  anatomy: "b1-med-l2-anatomy",
  findings: "b1-med-l3-describing-findings",
  report: "c1-med-l1-report-impression",
  conference: "c1-med-l2-case-conference",
  paper: "c1-med-l3-paper-summary",
} as const;

export const radiologyLessons: SeedLesson[] = [
  {
    id: L.modalities,
    unit_id: MED_B1,
    order_index: 1,
    kind: "vocab",
    title: "X-ray, CT, MRI, ultrasound: say what you see",
    objective: "Gọi đúng tên kỹ thuật, mặt cắt và dùng 1 mẫu câu chuẩn cho mỗi kỹ thuật.",
    primary_skill: "reading",
    est_minutes: 15,
    content: {
      input: {
        text: "The chest radiograph shows a right lower lobe opacity.\nThe CT scan was performed with intravenous contrast. Axial images demonstrate a hypodense lesion in the liver.\nOn MRI, the lesion is hyperintense on T2-weighted images.\nUltrasound shows a well-defined anechoic cyst with posterior acoustic enhancement.",
        translation_vi: "Phim X-quang ngực cho thấy một vùng mờ thuỳ dưới phổi phải.\nChụp CT có tiêm thuốc cản quang tĩnh mạch. Ảnh cắt ngang cho thấy một tổn thương giảm tỷ trọng ở gan.\nTrên MRI, tổn thương tăng tín hiệu trên ảnh T2.\nSiêu âm cho thấy một nang trống âm, bờ rõ, có tăng âm phía sau.",
        context: "Ca minh hoạ hư cấu.",
      },
      grammar_points: [
        { rule: "X-ray: density words", explanation_vi: "X-quang mô tả bằng opacity/lucency (mờ/sáng). Động từ: shows, demonstrates.", examples: ["The radiograph shows a left basal opacity.", "There is a lucency in the distal radius, consistent with a fracture."] },
        { rule: "CT: attenuation words", explanation_vi: "CT dùng hypodense / isodense / hyperdense (giảm / đồng / tăng tỷ trọng) và đơn vị Hounsfield.", examples: ["A 2 cm hypodense lesion is seen in segment VI.", "The lesion measures 15 HU before contrast."] },
        { rule: "MRI: signal words", explanation_vi: "MRI dùng hypointense / isointense / hyperintense (giảm / đồng / tăng tín hiệu) và luôn nói chuỗi xung nào.", examples: ["The lesion is hyperintense on T2-weighted images.", "There is restricted diffusion on DWI."] },
        { rule: "Ultrasound: echo words", explanation_vi: "Siêu âm dùng anechoic / hypoechoic / hyperechoic (trống âm / giảm âm / tăng âm).", examples: ["A well-defined anechoic cyst is noted.", "The liver is diffusely hyperechoic, suggesting steatosis."] },
      ],
      comprehension: [
        { question: "Which word belongs to MRI?", options: ["hyperdense", "hyperintense", "hyperechoic"], answer_index: 1 },
        { question: "'Anechoic' describes a structure on…", options: ["CT", "ultrasound", "X-ray"], answer_index: 1 },
        { question: "Choose the natural sentence.", options: ["The CT shows a hypodense lesion.", "The CT shows a hypoechoic lesion.", "The CT shows a hyperintense lesion."], answer_index: 0 },
      ],
      accent_notes: ["Radiograph: BrE /ˈreɪdiəʊɡrɑːf/, AmE /ˈreɪdioʊɡræf/ (chưa đối chiếu từ điển)."],
    },
  },
  {
    id: L.anatomy,
    unit_id: MED_B1,
    order_index: 2,
    kind: "listening",
    title: "Anatomy and directions",
    objective: "Nghe và viết đúng tên cơ quan, hướng giải phẫu (anterior, posterior, medial…).",
    primary_skill: "listening",
    est_minutes: 12,
    content: {
      input: {
        text: "The liver, gallbladder and pancreas are unremarkable. The spleen is normal in size. Both kidneys are normal. There is no free fluid. A small left pleural effusion is noted.",
        translation_vi: "Gan, túi mật và tuỵ không có gì bất thường. Lách kích thước bình thường. Hai thận bình thường. Không có dịch tự do. Có ít dịch màng phổi trái.",
        context: "Đoạn báo cáo siêu âm bụng hư cấu.",
      },
      dictation: ["The spleen is normal in size.", "There is no free fluid.", "A small left pleural effusion is noted."],
      comprehension: [
        { question: "Which organ has an abnormal finding?", options: ["the spleen", "the left pleural space", "the kidneys"], answer_index: 1 },
        { question: "'Unremarkable' means…", options: ["not seen", "no abnormality", "needs follow-up"], answer_index: 1 },
      ],
      speaking_prompts: ["The liver and gallbladder are unremarkable.", "There is a small left pleural effusion."],
    },
  },
  {
    id: L.findings,
    unit_id: MED_B1,
    order_index: 3,
    kind: "writing",
    title: "Describing a finding: size, site, shape, margin",
    objective: "Viết 1 câu mô tả dấu hiệu theo thứ tự: kích thước, vị trí, hình dạng, bờ, đặc điểm.",
    primary_skill: "writing",
    est_minutes: 15,
    content: {
      grammar_points: [
        { rule: "Size → site → description", explanation_vi: "Thứ tự thường dùng: There is a [kích thước] [bờ/đậm độ] [tổn thương] in/at [vị trí].", examples: ["There is a 12 mm well-defined nodule in the right upper lobe.", "A 3 cm heterogeneous mass is seen in the left kidney."] },
        { rule: "Negatives in reports", explanation_vi: "Dùng 'No … is seen' / 'There is no …' để loại trừ, thay cho 'don't have'.", examples: ["No pneumothorax is seen.", "There is no evidence of fracture."] },
        { rule: "Comparison", explanation_vi: "So sánh với phim trước: compared with the prior study, interval increase/decrease, unchanged.", examples: ["Compared with the prior study of 3 May, the nodule is unchanged.", "There has been interval decrease in the effusion."] },
      ],
      writing_task: {
        prompt: "Fictional case: a CT shows a 2 cm round, well-defined, hypodense lesion in the right lobe of the liver, unchanged from last year. Write 2–3 report sentences (findings only).",
        min_words: 25,
        criteria: ["Đúng thứ tự kích thước – vị trí – mô tả", "Dùng thuật ngữ CT (hypodense…)", "Có câu so sánh với phim trước"],
      },
    },
  },
  {
    id: L.report,
    unit_id: MED_C1,
    order_index: 1,
    kind: "reading",
    title: "Findings vs Impression: hedging with care",
    objective: "Tách Findings và Impression; dùng đúng mức chắc chắn (consistent with / suggestive of / cannot be excluded).",
    primary_skill: "reading",
    est_minutes: 15,
    content: {
      input: {
        text: "FINDINGS: There is a 2.4 cm spiculated mass in the right upper lobe with ipsilateral hilar lymphadenopathy. No pleural effusion. No pneumothorax.\nIMPRESSION: Right upper lobe spiculated mass with hilar lymphadenopathy, highly suspicious for primary lung malignancy. Tissue sampling is recommended.",
        translation_vi: "MÔ TẢ: Khối tua gai 2,4 cm thuỳ trên phổi phải kèm hạch rốn phổi cùng bên. Không tràn dịch màng phổi. Không tràn khí màng phổi.\nKẾT LUẬN: Khối tua gai thuỳ trên phổi phải kèm hạch rốn phổi, rất nghi ngờ ung thư phổi nguyên phát. Đề nghị lấy mẫu mô.",
        context: "Báo cáo hư cấu dùng để học.",
      },
      grammar_points: [
        { rule: "Certainty scale", explanation_vi: "Từ chắc đến ít chắc: diagnostic of > consistent with > suggestive of / likely > possible > cannot be excluded.", examples: ["Findings are consistent with acute appendicitis.", "A small infarct cannot be excluded."] },
        { rule: "Recommendation", explanation_vi: "Khuyến nghị lịch sự, khách quan: '… is recommended', 'Suggest clinical correlation'.", examples: ["Follow-up CT in 3 months is recommended.", "Correlation with tumour markers is suggested."] },
      ],
      comprehension: [
        { question: "Where does the radiologist give a diagnosis?", options: ["Findings", "Impression", "Both equally"], answer_index: 1 },
        { question: "Which phrase is the least certain?", options: ["consistent with", "highly suspicious for", "cannot be excluded"], answer_index: 2 },
        { question: "'Ipsilateral' means…", options: ["same side", "opposite side", "both sides"], answer_index: 0 },
      ],
    },
  },
  {
    id: L.conference,
    unit_id: MED_C1,
    order_index: 2,
    kind: "speaking",
    title: "Presenting at a case conference (hội chẩn)",
    objective: "Trình bày một ca trong 60 giây: bệnh sử ngắn, hình ảnh, chẩn đoán phân biệt, đề xuất.",
    primary_skill: "speaking",
    est_minutes: 20,
    content: {
      input: {
        text: "This is a fictional 58-year-old man with two weeks of right upper quadrant pain. Ultrasound showed a 4 cm heterogeneous liver lesion. On multiphase CT, it shows arterial hyperenhancement with washout in the portal venous phase. Given the background of cirrhosis, the leading diagnosis is hepatocellular carcinoma. The differential includes a hypervascular metastasis. We would like the team's view on biopsy versus treatment.",
        translation_vi: "Đây là ca hư cấu: nam 58 tuổi, đau hạ sườn phải 2 tuần. Siêu âm thấy tổn thương gan 4 cm không đồng nhất. CT đa pha: ngấm thuốc mạnh thì động mạch, thải thuốc thì tĩnh mạch cửa. Trên nền xơ gan, chẩn đoán hàng đầu là ung thư biểu mô tế bào gan. Chẩn đoán phân biệt gồm di căn giàu mạch. Chúng tôi muốn hỏi ý kiến nhóm về sinh thiết hay điều trị.",
        context: "Ca hư cấu. Cấu trúc: bệnh nhân → hình ảnh → chẩn đoán → câu hỏi cho nhóm.",
      },
      grammar_points: [
        { rule: "Signposting", explanation_vi: "Dẫn dắt người nghe: 'To summarise…', 'The key finding is…', 'Our question for the team is…'.", examples: ["The key finding is arterial hyperenhancement with washout.", "Our question for the team is whether to biopsy."] },
        { rule: "Agreeing and disagreeing politely", explanation_vi: "Bất đồng lịch sự trong hội chẩn.", examples: ["I see your point, but the washout makes HCC more likely.", "Could we also consider a metastasis?"] },
      ],
      speaking_prompts: ["The key finding is arterial hyperenhancement with washout.", "The leading diagnosis is hepatocellular carcinoma.", "Our question for the team is whether to biopsy.", "Tell me how you would present this case in three sentences."],
      roleplay: { scenario: "Hội chẩn đa chuyên khoa về ca u gan hư cấu ở trên.", tutor_role: "Bác sĩ ngoại gan mật, hỏi lại về dấu hiệu hình ảnh", learner_goal: "Trình bày ca trong 3–4 câu và trả lời 1 câu hỏi phản biện." },
    },
  },
  {
    id: L.paper,
    unit_id: MED_C1,
    order_index: 3,
    kind: "writing",
    title: "Summarising a research paper",
    objective: "Tóm tắt một bài báo trong 80–120 từ: mục tiêu, phương pháp, kết quả, hạn chế.",
    primary_skill: "writing",
    est_minutes: 25,
    content: {
      input: {
        text: "Fictional abstract. Purpose: To assess the diagnostic accuracy of low-dose CT for detecting renal stones. Methods: In this retrospective cohort of 412 adults, low-dose CT was compared with standard-dose CT, which served as the reference standard. Two radiologists read the images independently. Results: Low-dose CT had a sensitivity of 95% and a specificity of 97%, with a mean dose reduction of 70%. Inter-observer agreement was excellent. Conclusion: Low-dose CT is an accurate alternative, although small stones under 3 mm may be missed. Limitations include the single-centre design.",
        translation_vi: "Tóm tắt hư cấu. Mục tiêu: đánh giá độ chính xác chẩn đoán của CT liều thấp trong phát hiện sỏi thận. Phương pháp: nghiên cứu hồi cứu 412 người lớn, so sánh CT liều thấp với CT liều chuẩn (chuẩn tham chiếu). Hai bác sĩ đọc độc lập. Kết quả: độ nhạy 95%, độ đặc hiệu 97%, giảm liều trung bình 70%. Mức đồng thuận giữa người đọc rất tốt. Kết luận: CT liều thấp là lựa chọn thay thế chính xác, dù có thể bỏ sót sỏi dưới 3 mm. Hạn chế: thiết kế một trung tâm.",
        context: "Bài báo hư cấu, số liệu dùng để luyện tập.",
      },
      grammar_points: [
        { rule: "Reporting verbs + tense", explanation_vi: "Tóm tắt dùng quá khứ cho phương pháp/kết quả, hiện tại cho kết luận: 'The authors compared… They found… This suggests…'.", examples: ["The authors compared low-dose with standard-dose CT.", "They found a sensitivity of 95%.", "This suggests that low-dose CT is a reasonable alternative."] },
        { rule: "Stating limitations", explanation_vi: "Nêu hạn chế khách quan.", examples: ["The study is limited by its retrospective, single-centre design.", "The findings may not generalise to children."] },
      ],
      comprehension: [
        { question: "What was the reference standard?", options: ["low-dose CT", "standard-dose CT", "ultrasound"], answer_index: 1 },
        { question: "Which is a limitation stated by the authors?", options: ["single-centre design", "small dose reduction", "poor agreement"], answer_index: 0 },
      ],
      writing_task: {
        prompt: "Summarise the fictional abstract above in 80–120 words for a journal club. Include the aim, method, main result and one limitation, in your own words.",
        min_words: 80,
        criteria: ["Có đủ mục tiêu – phương pháp – kết quả – hạn chế", "Dùng động từ tường thuật (compared, found, suggest)", "Diễn đạt lại, không chép nguyên câu"],
      },
    },
  },
];

type Src = "oxford" | "oxford-bre" | "unverified";
function t(
  lesson_id: string,
  headword: string,
  pos: string,
  ipa_bre: string | null,
  ipa_ame: string | null,
  meaning_vi: string,
  collocation: string,
  example_en: string,
  src: Src = "unverified",
  cefr: SeedVocab["cefr"] = lesson_id.startsWith("c1") ? "C1" : "B1",
): SeedVocab {
  return { unit_id: lesson_id.startsWith("c1") ? MED_C1 : MED_B1, lesson_id, headword, pos, ipa_bre, ipa_ame, meaning_vi, example_en, example_vi: null, cefr, domain: "medical", collocation, ipa_source: src };
}

const M = L.modalities, A = L.anatomy, F = L.findings, R = L.report, C = L.conference, P = L.paper;

export const radiologyVocab: SeedVocab[] = [
  // ---- Modalities, technique (B1 lesson 1)
  t(M, "radiology", "n", "/ˌreɪdiˈɒlədʒi/", "/ˌreɪdiˈɑːlədʒi/", "chẩn đoán hình ảnh (chuyên ngành)", "diagnostic radiology; interventional radiology", "She works in the radiology department."),
  t(M, "radiologist", "n", "/ˌreɪdiˈɒlədʒɪst/", "/ˌreɪdiˈɑːlədʒɪst/", "bác sĩ chẩn đoán hình ảnh", "consultant radiologist; reporting radiologist", "The radiologist reviewed the images.", "oxford"),
  t(M, "radiograph", "n", "/ˈreɪdiəʊɡrɑːf/", "/ˈreɪdioʊɡræf/", "phim X-quang", "chest radiograph; plain radiograph", "The chest radiograph is normal."),
  t(M, "radiography", "n", "/ˌreɪdiˈɒɡrəfi/", "/ˌreɪdiˈɑːɡrəfi/", "kỹ thuật chụp X-quang", "plain radiography; digital radiography", "Plain radiography is the first test."),
  t(M, "tomography", "n", "/təˈmɒɡrəfi/", "/təˈmɑːɡrəfi/", "chụp cắt lớp", "computed tomography (CT)", "Computed tomography was performed."),
  t(M, "magnetic resonance imaging", "n", "/mæɡˈnetɪk ˈrezənəns ˈɪmɪdʒɪŋ/", "/mæɡˈnetɪk ˈrezənəns ˈɪmɪdʒɪŋ/", "chụp cộng hưởng từ (MRI)", "undergo magnetic resonance imaging", "Magnetic resonance imaging showed no abnormality."),
  t(M, "ultrasound", "n", "/ˈʌltrəsaʊnd/", "/ˈʌltrəsaʊnd/", "siêu âm", "abdominal ultrasound; ultrasound-guided biopsy", "An abdominal ultrasound was requested.", "oxford"),
  t(M, "mammography", "n", "/mæˈmɒɡrəfi/", "/mæˈmɑːɡrəfi/", "chụp X-quang tuyến vú", "screening mammography", "Screening mammography is offered every two years."),
  t(M, "fluoroscopy", "n", "/flʊəˈrɒskəpi/", "/flʊˈrɑːskəpi/", "chiếu X-quang (soi huỳnh quang)", "under fluoroscopy; fluoroscopy time", "The catheter was placed under fluoroscopy."),
  t(M, "contrast medium", "n", "/ˈkɒntrɑːst ˈmiːdiəm/", "/ˈkɑːntræst ˈmiːdiəm/", "thuốc cản quang / chất tương phản", "intravenous contrast medium; contrast reaction", "No contrast medium was given."),
  t(M, "gadolinium", "n", "/ˌɡædəˈlɪniəm/", "/ˌɡædəˈlɪniəm/", "gadolinium (thuốc tương phản MRI)", "gadolinium-based contrast agent", "Images were acquired after gadolinium."),
  t(M, "scanner", "n", "/ˈskænə(r)/", "/ˈskænər/", "máy chụp (CT/MRI)", "CT scanner; 3 T scanner", "The new scanner reduces radiation dose."),
  t(M, "transducer", "n", "/trænzˈdjuːsə(r)/", "/trænzˈduːsər/", "đầu dò siêu âm", "linear transducer; high-frequency transducer", "A high-frequency transducer was used."),
  t(M, "Doppler", "n", "/ˈdɒplə(r)/", "/ˈdɑːplər/", "siêu âm Doppler", "colour Doppler; Doppler flow", "Colour Doppler shows internal vascularity."),
  t(M, "sequence", "n", "/ˈsiːkwəns/", "/ˈsiːkwəns/", "chuỗi xung (MRI)", "T2-weighted sequence; diffusion sequence", "The lesion is bright on the T2 sequence."),
  t(M, "slice", "n", "/slaɪs/", "/slaɪs/", "lát cắt", "slice thickness; thin slices", "Thin slices were reconstructed."),
  t(M, "axial", "adj", "/ˈæksiəl/", "/ˈæksiəl/", "(mặt cắt) ngang", "axial images; axial plane", "Axial images show a small cyst."),
  t(M, "coronal", "adj", "/kəˈrəʊnl/", "/kəˈroʊnl/", "(mặt cắt) đứng ngang", "coronal reconstruction", "Coronal reconstructions confirm the finding."),
  t(M, "sagittal", "adj", "/ˈsædʒɪtl/", "/ˈsædʒɪtl/", "(mặt cắt) đứng dọc", "sagittal plane; sagittal T1", "The sagittal view shows the whole spine."),
  t(M, "attenuation", "n", "/əˌtenjuˈeɪʃn/", "/əˌtenjuˈeɪʃn/", "độ suy giảm (tỷ trọng trên CT)", "low attenuation; fat attenuation", "The lesion has fat attenuation."),
  t(M, "hypodense", "adj", "/ˌhaɪpəʊˈdens/", "/ˌhaɪpoʊˈdens/", "giảm tỷ trọng (CT)", "hypodense lesion", "A hypodense lesion is seen in the liver."),
  t(M, "hyperdense", "adj", "/ˌhaɪpəˈdens/", "/ˌhaɪpərˈdens/", "tăng tỷ trọng (CT)", "hyperdense haematoma", "There is a hyperdense subdural collection."),
  t(M, "hyperintense", "adj", "/ˌhaɪpərɪnˈtens/", "/ˌhaɪpərɪnˈtens/", "tăng tín hiệu (MRI)", "hyperintense on T2", "The lesion is hyperintense on T2-weighted images."),
  t(M, "hypointense", "adj", "/ˌhaɪpəʊɪnˈtens/", "/ˌhaɪpoʊɪnˈtens/", "giảm tín hiệu (MRI)", "hypointense on T1", "It is hypointense on T1."),
  t(M, "echogenic", "adj", "/ˌekəʊˈdʒenɪk/", "/ˌekoʊˈdʒenɪk/", "tăng âm, sinh âm (siêu âm)", "echogenic focus", "An echogenic focus with shadowing suggests a stone."),
  t(M, "hypoechoic", "adj", "/ˌhaɪpəʊeˈkəʊɪk/", "/ˌhaɪpoʊeˈkoʊɪk/", "giảm âm (siêu âm)", "hypoechoic nodule", "A hypoechoic thyroid nodule is noted."),
  t(M, "anechoic", "adj", "/ˌæneˈkəʊɪk/", "/ˌæneˈkoʊɪk/", "trống âm (siêu âm)", "anechoic cyst", "A simple anechoic cyst is seen."),
  t(M, "enhancement", "n", "/ɪnˈhɑːnsmənt/", "/ɪnˈhænsmənt/", "sự ngấm thuốc / tăng âm phía sau", "rim enhancement; arterial enhancement", "There is rim enhancement after contrast."),
  t(M, "artefact", "n", "/ˈɑːtɪfækt/", "/ˈɑːrtɪfækt/", "nhiễu ảnh (AmE: artifact)", "motion artefact; metal artefact", "Motion artefact limits assessment."),
  t(M, "radiation dose", "n", "/ˌreɪdiˈeɪʃn dəʊs/", "/ˌreɪdiˈeɪʃn doʊs/", "liều bức xạ", "reduce the radiation dose; low-dose CT", "Children need the lowest possible radiation dose."),
  t(M, "Hounsfield unit", "n", "/ˈhaʊnzfiːld ˈjuːnɪt/", "/ˈhaʊnzfiːld ˈjuːnɪt/", "đơn vị Hounsfield (HU)", "measure 20 Hounsfield units", "The cyst measures 5 Hounsfield units."),
  t(M, "diffusion restriction", "n", "/dɪˈfjuːʒn rɪˈstrɪkʃn/", "/dɪˈfjuːʒn rɪˈstrɪkʃn/", "hạn chế khuếch tán (MRI)", "show diffusion restriction", "Diffusion restriction confirms an acute infarct."),

  // ---- Anatomy and direction (B1 lesson 2)
  t(A, "lung", "n", "/lʌŋ/", "/lʌŋ/", "phổi", "right lung; lung base", "The lungs are clear."),
  t(A, "pleura", "n", "/ˈplʊərə/", "/ˈplʊrə/", "màng phổi", "parietal pleura", "The pleura is thickened."),
  t(A, "pleural effusion", "n", "/ˈplʊərəl ɪˈfjuːʒn/", "/ˈplʊrəl ɪˈfjuːʒn/", "tràn dịch màng phổi", "small left pleural effusion", "A small left pleural effusion is noted."),
  t(A, "mediastinum", "n", "/ˌmiːdiəˈstaɪnəm/", "/ˌmiːdiəˈstaɪnəm/", "trung thất", "widened mediastinum", "The mediastinum is not widened."),
  t(A, "hilum", "n", "/ˈhaɪləm/", "/ˈhaɪləm/", "rốn (phổi, thận)", "hilar lymph nodes", "Both hila are normal."),
  t(A, "diaphragm", "n", "/ˈdaɪəfræm/", "/ˈdaɪəfræm/", "cơ hoành", "raised right hemidiaphragm", "Free air is seen under the diaphragm.", "oxford"),
  t(A, "liver", "n", "/ˈlɪvə(r)/", "/ˈlɪvər/", "gan", "liver segment; fatty liver", "The liver is normal in size."),
  t(A, "gallbladder", "n", "/ˈɡɔːlblædə(r)/", "/ˈɡɔːlblædər/", "túi mật", "gallbladder wall thickening", "The gallbladder contains several stones."),
  t(A, "pancreas", "n", "/ˈpæŋkriəs/", "/ˈpæŋkriəs/", "tuỵ", "pancreatic duct; head of the pancreas", "The pancreas is partly obscured by bowel gas.", "oxford"),
  t(A, "spleen", "n", "/spliːn/", "/spliːn/", "lách", "enlarged spleen", "The spleen measures 11 cm."),
  t(A, "kidney", "n", "/ˈkɪdni/", "/ˈkɪdni/", "thận", "left kidney; kidney stone", "Both kidneys are normal in size."),
  t(A, "bladder", "n", "/ˈblædə(r)/", "/ˈblædər/", "bàng quang", "urinary bladder; bladder wall", "The bladder is well distended."),
  t(A, "bowel", "n", "/ˈbaʊəl/", "/ˈbaʊəl/", "ruột", "small bowel; bowel obstruction", "There is no bowel obstruction."),
  t(A, "appendix", "n", "/əˈpendɪks/", "/əˈpendɪks/", "ruột thừa", "normal appendix; inflamed appendix", "The appendix is not visualised."),
  t(A, "aorta", "n", "/eɪˈɔːtə/", "/eɪˈɔːrtə/", "động mạch chủ", "abdominal aorta", "The abdominal aorta is of normal calibre.", "oxford"),
  t(A, "vertebra", "n", "/ˈvɜːtɪbrə/", "/ˈvɜːrtɪbrə/", "đốt sống (số nhiều: vertebrae)", "lumbar vertebra; vertebral body", "There is a fracture of the L1 vertebra.", "oxford"),
  t(A, "spinal cord", "n", "/ˈspaɪnl kɔːd/", "/ˈspaɪnl kɔːrd/", "tuỷ sống", "spinal cord compression", "The spinal cord is normal in signal."),
  t(A, "ventricle", "n", "/ˈventrɪkl/", "/ˈventrɪkl/", "não thất; tâm thất", "lateral ventricles; left ventricle", "The lateral ventricles are not dilated."),
  t(A, "thyroid", "n", "/ˈθaɪrɔɪd/", "/ˈθaɪrɔɪd/", "tuyến giáp", "thyroid nodule; thyroid gland", "A thyroid ultrasound was performed."),
  t(A, "lymph node", "n", "/ˈlɪmf nəʊd/", "/ˈlɪmf noʊd/", "hạch bạch huyết", "enlarged lymph node", "No enlarged lymph nodes are seen."),
  t(A, "femur", "n", "/ˈfiːmə(r)/", "/ˈfiːmər/", "xương đùi", "neck of femur", "There is a fracture of the left femur."),
  t(A, "soft tissue", "n", "/ˌsɒft ˈtɪʃuː/", "/ˌsɔːft ˈtɪʃuː/", "mô mềm", "soft tissue swelling", "There is soft tissue swelling around the ankle."),
  t(A, "anterior", "adj", "/ænˈtɪəriə(r)/", "/ænˈtɪriər/", "phía trước", "anterior wall; anterior to", "The mass lies anterior to the trachea.", "oxford"),
  t(A, "posterior", "adj", "/pɒˈstɪəriə(r)/", "/pɑːˈstɪriər/", "phía sau", "posterior segment; posterior to", "There is a posterior rib fracture.", "oxford"),
  t(A, "medial", "adj", "/ˈmiːdiəl/", "/ˈmiːdiəl/", "phía trong (gần đường giữa)", "medial meniscus", "There is a tear of the medial meniscus."),
  t(A, "lateral", "adj", "/ˈlætərəl/", "/ˈlætərəl/", "phía ngoài; (phim) nghiêng", "lateral view; lateral aspect", "A lateral view was also obtained."),
  t(A, "superior", "adj", "/suːˈpɪəriə(r)/", "/suːˈpɪriər/", "phía trên", "superior pole", "A cyst is seen in the superior pole of the kidney."),
  t(A, "inferior", "adj", "/ɪnˈfɪəriə(r)/", "/ɪnˈfɪriər/", "phía dưới", "inferior vena cava", "The inferior vena cava is patent."),
  t(A, "proximal", "adj", "/ˈprɒksɪməl/", "/ˈprɑːksɪməl/", "đầu gần", "proximal humerus", "There is a fracture of the proximal humerus."),
  t(A, "distal", "adj", "/ˈdɪstl/", "/ˈdɪstl/", "đầu xa", "distal radius", "The distal radius is intact."),
  t(A, "bilateral", "adj", "/ˌbaɪˈlætərəl/", "/ˌbaɪˈlætərəl/", "hai bên", "bilateral effusions", "There are bilateral pleural effusions."),
  t(A, "ipsilateral", "adj", "/ˌɪpsɪˈlætərəl/", "/ˌɪpsɪˈlætərəl/", "cùng bên", "ipsilateral lymph nodes", "Ipsilateral axillary nodes are enlarged."),

  // ---- Describing findings (B1 lesson 3)
  t(F, "lesion", "n", "/ˈliːʒn/", "/ˈliːʒn/", "tổn thương", "focal lesion; space-occupying lesion", "A focal liver lesion is seen.", "oxford"),
  t(F, "nodule", "n", "/ˈnɒdjuːl/", "/ˈnɑːdʒuːl/", "nốt", "pulmonary nodule; solid nodule", "A 6 mm solid nodule is noted.", "oxford"),
  t(F, "mass", "n", "/mæs/", "/mæs/", "khối", "soft tissue mass; palpable mass", "There is a 3 cm mass in the left breast."),
  t(F, "opacity", "n", "/əʊˈpæsəti/", "/oʊˈpæsəti/", "vùng mờ (X-quang/CT)", "patchy opacity; ground-glass opacity", "There is a patchy opacity at the right base."),
  t(F, "lucency", "n", "/ˈluːsnsi/", "/ˈluːsnsi/", "vùng sáng (thấu quang)", "lucent line; periapical lucency", "A lucency is seen around the screw."),
  t(F, "cyst", "n", "/sɪst/", "/sɪst/", "nang", "simple cyst; renal cyst", "A simple renal cyst needs no follow-up."),
  t(F, "calcification", "n", "/ˌkælsɪfɪˈkeɪʃn/", "/ˌkælsɪfɪˈkeɪʃn/", "vôi hoá", "coarse calcification; microcalcifications", "There are scattered microcalcifications."),
  t(F, "well-defined", "adj", "/ˌwel dɪˈfaɪnd/", "/ˌwel dɪˈfaɪnd/", "bờ rõ", "well-defined margins", "The lesion is round and well-defined."),
  t(F, "ill-defined", "adj", "/ˌɪl dɪˈfaɪnd/", "/ˌɪl dɪˈfaɪnd/", "bờ không rõ", "ill-defined opacity", "An ill-defined opacity is present."),
  t(F, "spiculated", "adj", "/ˈspɪkjuleɪtɪd/", "/ˈspɪkjuleɪtɪd/", "bờ tua gai", "spiculated margin", "A spiculated mass is highly suspicious."),
  t(F, "heterogeneous", "adj", "/ˌhetərəˈdʒiːniəs/", "/ˌhetərəˈdʒiːniəs/", "không đồng nhất", "heterogeneous enhancement", "The mass shows heterogeneous enhancement.", "oxford"),
  t(F, "homogeneous", "adj", "/ˌhɒməˈdʒiːniəs/", "/ˌhoʊməˈdʒiːniəs/", "đồng nhất", "homogeneous echotexture", "The liver has a homogeneous echotexture.", "oxford-bre"),
  t(F, "diffuse", "adj", "/dɪˈfjuːs/", "/dɪˈfjuːs/", "lan toả", "diffuse thickening", "There is diffuse wall thickening."),
  t(F, "focal", "adj", "/ˈfəʊkl/", "/ˈfoʊkl/", "khu trú", "focal lesion; focal thickening", "No focal lesion is identified."),
  t(F, "measure", "v", "/ˈmeʒə(r)/", "/ˈmeʒər/", "có kích thước, đo", "measures 2 × 3 cm", "The nodule measures 8 mm."),
  t(F, "unchanged", "adj", "/ʌnˈtʃeɪndʒd/", "/ʌnˈtʃeɪndʒd/", "không thay đổi", "unchanged from the prior study", "The nodule is unchanged since 2024."),
  t(F, "interval change", "n", "/ˈɪntəvl tʃeɪndʒ/", "/ˈɪntərvl tʃeɪndʒ/", "thay đổi so với lần chụp trước", "no interval change", "There is no interval change."),
  t(F, "fracture", "n", "/ˈfræktʃə(r)/", "/ˈfræktʃər/", "gãy xương", "displaced fracture; hairline fracture", "There is a non-displaced fracture of the fifth metatarsal.", "oxford"),
  t(F, "dislocation", "n", "/ˌdɪsləˈkeɪʃn/", "/ˌdɪsloʊˈkeɪʃn/", "trật khớp", "shoulder dislocation", "There is an anterior shoulder dislocation."),
  t(F, "effusion", "n", "/ɪˈfjuːʒn/", "/ɪˈfjuːʒn/", "tràn dịch", "joint effusion; pericardial effusion", "A small joint effusion is present."),
  t(F, "free fluid", "n", "/ˌfriː ˈfluːɪd/", "/ˌfriː ˈfluːɪd/", "dịch tự do", "a small amount of free fluid", "There is no free fluid in the pelvis."),
  t(F, "pneumothorax", "n", "/ˌnjuːməʊˈθɔːræks/", "/ˌnuːmoʊˈθɔːræks/", "tràn khí màng phổi", "tension pneumothorax", "No pneumothorax is seen."),

  // ---- Report and impression (C1 lesson 1)
  t(R, "finding", "n", "/ˈfaɪndɪŋ/", "/ˈfaɪndɪŋ/", "dấu hiệu, kết quả (mô tả)", "incidental finding; key finding", "The main finding is a right lower lobe consolidation."),
  t(R, "impression", "n", "/ɪmˈpreʃn/", "/ɪmˈpreʃn/", "phần kết luận của báo cáo", "in the impression; final impression", "Keep the impression short and actionable."),
  t(R, "incidental", "adj", "/ˌɪnsɪˈdentl/", "/ˌɪnsɪˈdentl/", "tình cờ phát hiện", "incidental finding; incidentaloma", "An incidental adrenal nodule is noted."),
  t(R, "consolidation", "n", "/kənˌsɒlɪˈdeɪʃn/", "/kənˌsɑːlɪˈdeɪʃn/", "đông đặc (phổi)", "lobar consolidation", "Right lower lobe consolidation is consistent with pneumonia."),
  t(R, "ground-glass opacity", "n", "/ˌɡraʊnd ˈɡlɑːs əʊˈpæsəti/", "/ˌɡraʊnd ˈɡlæs oʊˈpæsəti/", "tổn thương kính mờ", "peripheral ground-glass opacities", "There are bilateral peripheral ground-glass opacities."),
  t(R, "atelectasis", "n", "/ˌætəˈlektəsɪs/", "/ˌætəˈlektəsɪs/", "xẹp phổi", "basal atelectasis", "Linear atelectasis is seen at both bases."),
  t(R, "pneumonia", "n", "/njuːˈməʊniə/", "/nuːˈmoʊniə/", "viêm phổi", "community-acquired pneumonia", "Findings are consistent with pneumonia.", "oxford-bre"),
  t(R, "emphysema", "n", "/ˌemfɪˈsiːmə/", "/ˌemfɪˈsiːmə/", "khí phế thũng", "centrilobular emphysema", "There is upper-lobe emphysema."),
  t(R, "haemorrhage", "n", "/ˈhemərɪdʒ/", "/ˈhemərɪdʒ/", "xuất huyết (AmE: hemorrhage)", "intracranial haemorrhage", "There is no intracranial haemorrhage.", "oxford"),
  t(R, "haematoma", "n", "/ˌhiːməˈtəʊmə/", "/ˌhiːməˈtoʊmə/", "khối máu tụ (AmE: hematoma)", "subdural haematoma", "A small subdural haematoma is present."),
  t(R, "infarct", "n", "/ˈɪnfɑːkt/", "/ˈɪnfɑːrkt/", "ổ nhồi máu", "acute infarct; lacunar infarct", "An acute infarct is seen in the left MCA territory."),
  t(R, "ischaemia", "n", "/ɪˈskiːmiə/", "/ɪˈskiːmiə/", "thiếu máu cục bộ (AmE: ischemia)", "bowel ischaemia", "Bowel ischaemia cannot be excluded."),
  t(R, "oedema", "n", "/ɪˈdiːmə/", "/ɪˈdiːmə/", "phù (AmE: edema)", "vasogenic oedema; pulmonary oedema", "There is surrounding vasogenic oedema.", "oxford"),
  t(R, "stenosis", "n", "/stəˈnəʊsɪs/", "/stəˈnoʊsɪs/", "hẹp", "high-grade stenosis", "There is a 70% stenosis of the internal carotid artery."),
  t(R, "aneurysm", "n", "/ˈænjərɪzəm/", "/ˈænjərɪzəm/", "phình mạch", "abdominal aortic aneurysm", "An abdominal aortic aneurysm measures 5.6 cm.", "oxford"),
  t(R, "thrombosis", "n", "/θrɒmˈbəʊsɪs/", "/θrɑːmˈboʊsɪs/", "huyết khối", "deep vein thrombosis", "There is no deep vein thrombosis."),
  t(R, "embolism", "n", "/ˈembəlɪzəm/", "/ˈembəlɪzəm/", "tắc mạch (thuyên tắc)", "pulmonary embolism", "There is no pulmonary embolism.", "oxford"),
  t(R, "metastasis", "n", "/məˈtæstəsɪs/", "/məˈtæstəsɪs/", "di căn (số nhiều: metastases)", "liver metastases; bone metastasis", "Multiple liver metastases are seen."),
  t(R, "malignant", "adj", "/məˈlɪɡnənt/", "/məˈlɪɡnənt/", "ác tính", "malignant lesion", "Malignant features include spiculation.", "oxford"),
  t(R, "benign", "adj", "/bɪˈnaɪn/", "/bɪˈnaɪn/", "lành tính", "benign features; probably benign", "The appearance is benign.", "oxford"),
  t(R, "tumour", "n", "/ˈtjuːmə(r)/", "/ˈtuːmər/", "u, khối u (AmE: tumor)", "primary tumour; tumour size", "The tumour abuts the portal vein.", "oxford"),
  t(R, "abscess", "n", "/ˈæbses/", "/ˈæbses/", "áp xe", "liver abscess; drain an abscess", "A rim-enhancing collection suggests an abscess.", "oxford"),
  t(R, "inflammation", "n", "/ˌɪnfləˈmeɪʃn/", "/ˌɪnfləˈmeɪʃn/", "viêm", "fat stranding from inflammation", "Fat stranding indicates inflammation."),
  t(R, "cirrhosis", "n", "/səˈrəʊsɪs/", "/səˈroʊsɪs/", "xơ gan", "liver cirrhosis; background cirrhosis", "The liver has a nodular contour suggesting cirrhosis.", "oxford-bre"),
  t(R, "hepatomegaly", "n", "/ˌhepətəʊˈmeɡəli/", "/ˌhepətoʊˈmeɡəli/", "gan to", "mild hepatomegaly", "There is mild hepatomegaly."),
  t(R, "splenomegaly", "n", "/ˌspliːnəʊˈmeɡəli/", "/ˌspliːnoʊˈmeɡəli/", "lách to", "massive splenomegaly", "Splenomegaly suggests portal hypertension."),
  t(R, "cardiomegaly", "n", "/ˌkɑːdiəʊˈmeɡəli/", "/ˌkɑːrdioʊˈmeɡəli/", "tim to", "mild cardiomegaly", "There is mild cardiomegaly."),
  t(R, "hydronephrosis", "n", "/ˌhaɪdrəʊnɪˈfrəʊsɪs/", "/ˌhaɪdroʊnɪˈfroʊsɪs/", "thận ứ nước", "moderate hydronephrosis", "There is moderate left hydronephrosis."),
  t(R, "lymphadenopathy", "n", "/lɪmˌfædəˈnɒpəθi/", "/lɪmˌfædəˈnɑːpəθi/", "bệnh lý hạch, hạch to", "hilar lymphadenopathy", "There is no lymphadenopathy."),
  t(R, "ascites", "n", "/əˈsaɪtiːz/", "/əˈsaɪtiːz/", "cổ trướng", "moderate ascites", "There is moderate ascites."),
  t(R, "degenerative", "adj", "/dɪˈdʒenərətɪv/", "/dɪˈdʒenərətɪv/", "thoái hoá", "degenerative changes", "Mild degenerative changes are seen in the lumbar spine."),
  t(R, "differential diagnosis", "n", "/ˌdɪfəˈrenʃl ˌdaɪəɡˈnəʊsɪs/", "/ˌdɪfəˈrenʃl ˌdaɪəɡˈnoʊsɪs/", "chẩn đoán phân biệt", "the differential diagnosis includes…", "The differential diagnosis includes lymphoma."),
  t(R, "exclude", "v", "/ɪkˈskluːd/", "/ɪkˈskluːd/", "loại trừ", "cannot be excluded; exclude a fracture", "A small fracture cannot be excluded."),
  t(R, "correlate", "v", "/ˈkɒrəleɪt/", "/ˈkɔːrəleɪt/", "đối chiếu", "correlate clinically; correlate with", "Please correlate with the clinical findings."),
  t(R, "follow-up", "n", "/ˈfɒləʊ ʌp/", "/ˈfɑːloʊ ʌp/", "theo dõi, tái khám", "follow-up CT; at follow-up", "Follow-up CT in 3 months is recommended."),
  t(R, "biopsy", "n", "/ˈbaɪɒpsi/", "/ˈbaɪɑːpsi/", "sinh thiết", "ultrasound-guided biopsy", "Biopsy is recommended.", "oxford"),

  // ---- Case conference (C1 lesson 2)
  t(C, "case conference", "n", null, null, "hội chẩn", "present at a case conference", "The case was discussed at the case conference."),
  t(C, "multidisciplinary", "adj", "/ˌmʌltiˌdɪsəˈplɪnəri/", "/ˌmʌltiˈdɪsəpləneri/", "đa chuyên khoa", "multidisciplinary team meeting (MDT)", "The multidisciplinary team agreed on surgery."),
  t(C, "leading diagnosis", "n", null, null, "chẩn đoán hàng đầu", "the leading diagnosis is…", "The leading diagnosis is hepatocellular carcinoma."),
  t(C, "washout", "n", "/ˈwɒʃaʊt/", "/ˈwɑːʃaʊt/", "thải thuốc (CT/MRI đa pha)", "portal venous washout", "The lesion shows washout in the portal venous phase."),
  t(C, "hyperenhancement", "n", null, null, "ngấm thuốc mạnh", "arterial phase hyperenhancement", "There is arterial phase hyperenhancement."),
  t(C, "staging", "n", "/ˈsteɪdʒɪŋ/", "/ˈsteɪdʒɪŋ/", "phân giai đoạn", "staging CT; TNM staging", "Staging CT shows no distant spread."),
  t(C, "management", "n", "/ˈmænɪdʒmənt/", "/ˈmænɪdʒmənt/", "hướng xử trí, điều trị", "change management; management options", "Imaging changed the management plan."),

  // ---- Paper summary (C1 lesson 3)
  t(P, "retrospective", "adj", "/ˌretrəˈspektɪv/", "/ˌretrəˈspektɪv/", "hồi cứu", "retrospective study; retrospective review", "This was a retrospective study of 412 adults."),
  t(P, "prospective", "adj", "/prəˈspektɪv/", "/prəˈspektɪv/", "tiến cứu", "prospective cohort", "A prospective study is needed."),
  t(P, "cohort", "n", "/ˈkəʊhɔːt/", "/ˈkoʊhɔːrt/", "nhóm thuần tập", "study cohort; cohort study", "The cohort included 412 patients."),
  t(P, "sensitivity", "n", "/ˌsensəˈtɪvəti/", "/ˌsensəˈtɪvəti/", "độ nhạy", "high sensitivity; sensitivity of 95%", "The test had a sensitivity of 95%."),
  t(P, "specificity", "n", "/ˌspesɪˈfɪsəti/", "/ˌspesɪˈfɪsəti/", "độ đặc hiệu", "specificity of 97%", "Specificity was 97%."),
  t(P, "reference standard", "n", null, null, "chuẩn tham chiếu", "serve as the reference standard", "Standard-dose CT served as the reference standard."),
  t(P, "inter-observer agreement", "n", null, null, "mức đồng thuận giữa người đọc", "excellent inter-observer agreement", "Inter-observer agreement was excellent."),
  t(P, "limitation", "n", "/ˌlɪmɪˈteɪʃn/", "/ˌlɪmɪˈteɪʃn/", "hạn chế", "a major limitation; limitations include…", "A key limitation is the small sample size."),
  t(P, "methodology", "n", "/ˌmeθəˈdɒlədʒi/", "/ˌmeθəˈdɑːlədʒi/", "phương pháp luận", "study methodology", "The methodology is clearly described."),
  t(P, "abstract", "n", "/ˈæbstrækt/", "/ˈæbstrækt/", "bản tóm tắt (bài báo)", "read the abstract; submit an abstract", "The abstract summarises the main result."),
];
