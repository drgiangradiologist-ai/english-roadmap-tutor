# English Roadmap Tutor

Web app học tiếng Anh theo lộ trình CEFR **A1–A2 → B1 → B2 → C1–C2**, với AI Tutor bị ràng buộc bởi dữ liệu giáo trình chuẩn hoá, chấm lỗi trọng tâm, Error Vault và ôn tập ngắt quãng (SRS).

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Supabase (Postgres + Auth + Storage, RLS) · Zod · Anthropic Claude API (structured outputs) · Vitest.

---

## 1. Chạy thử

```bash
npm install
cp .env.example .env.local          # điền Supabase URL/keys, ANTHROPIC_API_KEY
# Tạo schema + seed trên Supabase (một trong hai cách):
supabase db push && psql "$DATABASE_URL" -f supabase/seed.sql
#   hoặc dán lần lượt supabase/migrations/0001_init.sql rồi supabase/seed.sql vào SQL Editor
npm run dev                          # http://localhost:3000
```

- Bật **Email (magic link)** trong Supabase Auth và thêm `http://localhost:3000/auth/callback` vào Redirect URLs.
- Không có `ANTHROPIC_API_KEY` (hoặc `AI_PROVIDER=mock`) → tutor chạy chế độ demo theo quy tắc, vẫn đi qua đúng schema và ghi DB.
- `TTS_PROVIDER=browser` (mặc định) dùng Web Speech API của trình duyệt, miễn phí, không lưu gì. Đặt `google` + `GOOGLE_TTS_API_KEY` + `SUPABASE_SERVICE_ROLE_KEY` để dùng TTS đám mây có cache.

| Lệnh | Việc |
|---|---|
| `npm run dev` / `build` / `start` | Phát triển / build / chạy production |
| `npm test` | Unit test: SRS, hàng chờ ôn, việc hôm nay, luyện tập, tìm kiếm, lưu trữ, xếp lớp, mở khoá lộ trình, guardrail AI, seed, TTS hash, ngữ pháp |
| `npm run typecheck` · `npm run lint` | Kiểm tra kiểu · ESLint |
| `npm run data:audit` | Kiểm tra dữ liệu học: thiếu trường, trùng ID, trùng ví dụ, trùng nghĩa, liên kết hỏng |
| `npm run check` | Test, kiểu, lint và build bản demo |
| `npm run seed:generate` | Validate `src/content/seed-data.ts` bằng Zod rồi sinh `supabase/seed.sql` |

## 2. Cấu trúc thư mục

```
supabase/
  migrations/0001_init.sql   # enum, 10 bảng, index, RLS, trigger, RPC record_error, bucket 'tts'
  seed.sql                   # SINH TỰ ĐỘNG từ src/content/seed-data.ts (không sửa tay)
scripts/generate-seed.ts     # validate + sinh seed.sql
src/
  proxy.ts                   # refresh session Supabase, chặn trang/API khi chưa đăng nhập
  content/
    seed-data.ts             # 4 unit (A1–A2, B1, B2, C1–C2) × 3 bài, 35 từ vựng có IPA BrE/AmE
    validate.ts              # kiểm tra IPA, trọng số, đáp án, khoá ngoại của seed
  lib/
    env.ts                   # cấu hình server-only (Zod) — import từ client sẽ fail build
    api.ts                   # authedJson(): xác thực + validate body cho mọi API route
    data.ts                  # loader phía server (profile, curriculum)
    supabase/{server,browser}.ts
    curriculum/
      types.ts               # kiểu + LessonContentSchema (Zod) cho lessons.content
      levels.ts              # thứ tự chặng, tỷ trọng kỹ năng, chính sách ngôn ngữ tutor
      text-diff.ts           # căn chỉnh từ (dictation, phát âm) — tất định, không dùng AI
    placement/{questions,scoring}.ts   # ngân hàng câu hỏi (đáp án chỉ ở server) + chấm xếp lớp
    progress/unlock.ts       # cây lộ trình, luật mở khoá, mức làm chủ kỹ năng
    storage.ts               # đọc/ghi localStorage an toàn: bỏ bản ghi hỏng, giữ bản gốc ở khoá "…-broken"
    srs/sm2.ts               # thuật toán SM-2, dùng cho mọi loại thẻ
    srs/queue.ts             # một hàng chờ ôn từ ba nguồn thẻ (B2, phát âm, bài Lộ trình và Sổ lỗi)
    today/{plan,overview}.ts # chọn 4 việc hôm nay
    practice/questions.ts    # tạo câu hỏi: điền từ, sửa câu sai, nhận diện cấu trúc, nghe
    search.ts                # tìm chung từ vựng, ngữ pháp, phát âm (không dấu, IPA)
    guardrails/rate-limit.ts # giới hạn theo user/phút/ngày dựa trên session_logs
    tts/hash.ts              # khoá cache sha256(text|voice|speed)
    ai/
      prompts.ts             # system prompt (server-only, tĩnh để cache)
      schemas.ts             # Zod schema cho mọi output AI + enforce* (tối đa 3 lỗi…)
      client.ts              # callStructured(): rate limit → parse → retry strict 1 lần → fallback an toàn → log
      context.ts             # tóm tắt trạng thái: level, unit, lesson, top-5 lỗi lặp, IPA đã kiểm chứng
      vault.ts               # lưu lỗi vào Error Vault + tạo thẻ SRS
      mock.ts                # tutor demo theo quy tắc khi không có API key
  app/
    page.tsx · login/ · auth/callback/
    (app)/onboarding         # mục tiêu, thời lượng, giọng, chuyên ngành + bài xếp lớp 4 phần
    (app)/today              # trang chính: việc hôm nay, nút "Học tiếp ngay", tiến độ từng kỹ năng
    (app)/roadmap            # cây 4 chặng, trạng thái khoá, mức làm chủ
    (app)/lesson/[lessonId]  # 2 pane: học liệu (IPA, audio, đọc, dictation, nói, viết) + AI Tutor
    (app)/speaking           # STT trình duyệt, so khớp từ, shadowing 0.6–1.0×, đóng vai
    (app)/writing            # Writing Coach: điểm tiêu chí, 2 bản viết lại, lưu lỗi
    (app)/review             # mọi thẻ đến hạn trong một phiên + Sổ lỗi lọc theo loại lỗi
    (app)/practice           # luyện tổng hợp 4 dạng, lối vào Luyện nói, Luyện viết, Ôn tập
    (app)/search             # tìm chung (phím /)
    api/{tutor,writing,pronunciation,placement,progress,overview,grammar,tts,srs/review}/route.ts
  components/
    ui.tsx · ErrorScreen.tsx # thanh tiến độ, skeleton, trạng thái rỗng, báo lỗi
    StoresProvider.tsx       # tiến độ thẻ và phát âm, giữ nguyên khi đổi trang
    study/                   # phiên học dùng chung: thẻ lật 3D, nút chấm, phím tắt, chế độ tập trung
    today/ · review/ · practice/ · search/ · roadmap/ · lesson/   # trang dùng chung cho bản đầy đủ và bản demo
    flashcards/ · grammar/ · pronunciation/
tests/
```

## 3. Kiến trúc: 3 lớp tách bạch

1. **Curriculum Engine** (`units`, `lessons`, `vocab_items`, `audio_cache`): dữ liệu chuẩn hoá, chỉ đọc với learner (RLS), chỉ ghi bằng service role/migration. Nội dung soạn trong `seed-data.ts`, được Zod kiểm tra trước khi sinh SQL.
2. **Assessment & SRS Engine** (`learner_profiles`, `user_progress`, `srs_cards`, `error_vault`): toàn bộ điểm số, mở khoá và lịch ôn do **code tất định** quyết định (`scoring.ts`, `unlock.ts`, `sm2.ts`, `text-diff.ts`), không do LLM. Điểm hoàn thành bài được **chấm lại ở server** từ bằng chứng (đáp án đọc hiểu, bản chép chính tả).
3. **AI Tutor Layer** (`lib/ai/*`): chỉ dạy theo ngữ cảnh phiên, trả JSON có cấu trúc; server validate rồi mới ghi `error_vault`/`srs_cards`.

**Luật mở khoá:** chặng ≤ chặng xếp lớp được mở (chặng thấp hơn để ôn); chặng sau mở khi ≥80% bài chặng trước đạt ≥70%; trong unit, bài N+1 mở khi bài N hoàn thành. Kiểm tra cả ở server (mở URL bài bị khoá sẽ bị chuyển về lộ trình).

**Tỷ trọng kỹ năng** (`levels.ts`): A1–A2 Nghe 30/Nói 25/Đọc 25/Viết 20 · B1 25/30/25/20 · B2 Đọc 30/Nghe 25/Viết 25/Nói 20 · C1–C2 đề xuất 20/25/25/30 (spec để mở). Mức làm chủ kỹ năng là trung bình có trọng số theo chặng.

**Ngôn ngữ tutor:** A1–A2 giải thích tiếng Việt ngắn · B1 song ngữ · B2+ ưu tiên tiếng Anh.

## 4. Risk guardrails đã cài

| Rủi ro | Cách chặn |
|---|---|
| Ảo giác IPA/quy tắc | IPA chỉ lấy từ DB (`ipa_bre`, `ipa_ame`, `ipa_source`); prompt cấm đoán IPA, phải nói "chưa có dữ liệu". Khác biệt BrE/AmE hiển thị song song + `accent_notes` + trường `accent_note`. Cấm trích nguồn. Seed có kiểm tra định dạng IPA. |
| Quá tải, nản | `enforceTutorLimits()` cắt cứng ≤3 lỗi (khử trùng lặp, bỏ sửa vô nghĩa), đúng 1 `next_task`. Writing Coach từ chối chấm khi bài < 60% số từ yêu cầu (không viết thay). Bản dịch input ẩn tới khi người học bấm. |
| Chi phí, độ trễ | Model nhẹ (`AI_MODEL_LIGHT`, mặc định Claude Haiku 5.5) cho chấm xếp lớp, phát âm, tutor A1–B1; model chính (Claude Opus 5.5) cho Writing Coach và tutor B2+, effort `low`/`medium`. Ngữ cảnh = tóm tắt trạng thái + 6 lượt gần nhất. System prompt tĩnh có `cache_control`. Bỏ qua gọi AI khi phát âm khớp 100%. Rate limit theo user (phút/ngày), timeout 25s, 1 lần retry SDK. TTS cache theo hash. |
| Lỗi parse JSON | Structured outputs + Zod `safeParse` lần 2 ở server → retry 1 lần với chỉ dẫn strict → fallback text an toàn (bài của người học được giữ nguyên). Mỗi lần gọi ghi `session_logs` với status `ok/retried/fallback/rate_limited`. |
| Từ chối/nghẽn upstream | `stop_reason: refusal` → fallback; với Opus 5.5 bật `fallbacks: "default"` phía server (beta `server-side-fallback-2026-07-01`). 429/timeout/5xx → không gọi dồn, trả fallback. |
| Bảo mật & riêng tư | Supabase Auth magic link; RLS `user_id = auth.uid()` trên mọi bảng người dùng; curriculum chỉ đọc; `session_logs` chỉ append. API key, system prompt, đáp án xếp lớp chỉ ở server (`server-only`). STT chạy trong trình duyệt nên **không upload/lưu audio thô**; cột `users.audio_consent` dành sẵn nếu sau này cần lưu. Nội dung người học được bọc `<<< >>>` và prompt coi là dữ liệu (chống prompt injection). Redirect sau đăng nhập chỉ cho phép đường dẫn nội bộ. |

## 5. Mở rộng nội dung

Thêm unit/bài/từ vào `src/content/seed-data.ts` → `npm run seed:generate` → chạy lại `supabase/seed.sql` (idempotent, `on conflict do update`). Từ vựng chuyên ngành gắn `domain: "medical" | "work" | "academic"` chỉ hiện khi người học bật bộ đó. **Trước khi phát hành, đối chiếu từng IPA với từ điển** (Oxford Learner's / Cambridge) — seed hiện ghi rõ nguồn là "curated, verify before release"; cụm từ nhiều chữ (phrasal verbs, collocations) cố ý để IPA trống.

### Nội dung hiện có (24/12/2026)

- `src/content/ipa-module.ts`: unit "Âm tiếng Anh và bảng IPA" theo giọng Mỹ, gồm đủ 41 âm (12 nguyên âm, 5 nguyên âm đôi, 24 phụ âm; bảng âm lấy từ `src/content/pronunciation/sounds.ts`), trọng âm từ, âm cuối và nối âm, bài nghe hội thoại.
- `src/content/radiology-pack.ts`: bộ chẩn đoán hình ảnh (chỉ hiện khi bật chuyên ngành Y khoa): 139 thuật ngữ có IPA, nghĩa, collocation, ví dụ; 6 bài gồm mẫu câu X-quang/CT/MRI/siêu âm, báo cáo Findings/Impression, hội chẩn, tóm tắt bài báo. Mọi ca bệnh đều hư cấu.
- Kiểu bài "Nghe rồi chọn từ" (`listen_choose`) và bảng âm (`ipa_chart`) trong `LessonContent`.
- Trạng thái IPA ở `ipa_source`: `oxford` (đã đối chiếu Oxford Learner's Dictionaries cả BrE và NAmE), `oxford-bre` (mới đối chiếu BrE), `unverified` (chưa đối chiếu, giao diện ghi "IPA chưa kiểm chứng").
- Sau khi sửa nội dung: `npm run seed:generate`, rồi chạy `supabase/migrations/0002_vocab_collocation.sql` (thêm cột `collocation`) và `supabase/seed.sql`.

### Phân hệ Ngữ pháp A1–C1

- **Nội dung** ở `src/content/grammar/`: `topics.ts` (danh mục đủ chủ điểm), `lessons-foundation*.ts` (A1–A2), `lessons-intermediate*.ts` (B1–B2), `lessons-advanced*.ts` (C1) (bài soạn đủ 8 phần), `cheat-sheets.ts`. Chủ điểm chưa có bài tự hiện nhãn "Sắp có".
- **Thêm bài:** thêm một mục có `id` trùng với `topics.ts` vào file bài của tầng tương ứng rồi chạy `npm test`. Schema ở `src/lib/grammar/types.ts` bắt buộc đủ 8 phần và 3–5 câu Quick Check; bài về thì phải có trục thời gian. Không cần chạy `seed:generate`.
- **Nguồn đối chiếu:** `sources.ts` ghi trang tham khảo của từng bài và từng cheat sheet, trạng thái (`checked` / `partial`) và các điểm chưa tìm thấy trong nguồn; giao diện hiện ở cuối bài và dưới mỗi bảng. Sửa quy tắc trong bài thì đối chiếu lại và cập nhật file này.
- **Trang bài** chia 4 bước: Nhận ra, Hiểu, Nhớ lại, Dùng; lỗi hay gặp chỉ hiện câu đúng khi bấm mở. Bài ngữ pháp nối với thẻ từ vựng qua trường `grammar` của thẻ.
- **Tiến độ:** Quick Check đúng từ 70% thì chuyển sang "Đã nắm", thấp hơn thì "Đang ôn"; người học cũng tự đổi được. Câu sai vào Sổ lỗi và thẻ SRS. Bản demo lưu ở trường `grammar` trong khóa `ert-demo-v1`; bản đầy đủ dùng bảng `grammar_progress` (chạy `supabase/migrations/0003_grammar_progress.sql`).
- **Hỏi trợ lý:** `TutorPane` gửi `grammarId`, server tự tra nội dung bài để đưa vào ngữ cảnh. Khi không có AI, trợ lý chỉ trích nội dung bài và nói rõ giới hạn đó.
- **Giao diện tối:** nút ở thanh trên cùng, lưu ở khóa riêng `ert-theme`; mặc định là sáng. Bảng màu tối định nghĩa trong `src/app/globals.css`.

### Flashcard từ vựng B2 (trang `/vocabulary`)

Bảy tệp JSON trong `src/content/vocab-b2/`, mỗi nhóm từ loại một tệp: `verbs`, `nouns`, `adjectives`, `adverbs`, `connectors`, `phrasal-verbs`, `prepositional-phrases`.

**Thêm từ:** mở tệp của nhóm, thêm một mục vào cuối danh sách (nhớ dấu phẩy sau mục trước), rồi chạy `npm test` và `npm run data:audit`. Hai lệnh báo đúng mục nào sai, trùng ID, trùng ví dụ hoặc trùng nghĩa.

```json
{
  "word": "alleviate",
  "pattern": "alleviate + N",
  "ipa_us": "/əˈliːvieɪt/",
  "ipa_uk": "/əˈliːvieɪt/",
  "meaning_vi": "làm giảm bớt",
  "example": "This drug helps to alleviate pain.",
  "example_vi": "Thuốc này giúp làm giảm đau.",
  "note": "alleviate: làm nhẹ bớt (đau, triệu chứng). cure: chữa khỏi hẳn.",
  "topic": "health",
  "grammar": ["g-gerund-infinitive"],
  "collocations": ["alleviate symptoms"],
  "family": ["n. alleviation"],
  "emoji": "💊"
}
```

| Trường | Ghi chú |
|---|---|
| `word`, `ipa_us`, `ipa_uk`, `meaning_vi`, `example`, `example_vi` | Bắt buộc. IPA nằm giữa hai dấu `/`. `example_vi` là bản dịch tự nhiên của cả câu. |
| `topic` | Bắt buộc: `health`, `work`, `study`, `society`, `daily`, `mind` hoặc `argument`. |
| `grammar` | Bắt buộc: ID các chủ điểm ngữ pháp thấy trong câu ví dụ, rõ nhất đứng đầu. |
| `note` | Phân biệt với từ dễ nhầm. Bắt buộc khi thẻ khác có cùng nghĩa tiếng Việt. |
| `target` | Chỉ cần khi từ trong câu ví dụ ở dạng bất quy tắc hoặc bị tách: `"underwent"`, `"pick … up"`. |
| `pattern`, `collocations`, `family` | Tuỳ chọn. `family` viết dạng `"n. recovery"` (n / v / adj / adv / prep). Bỏ trống thì thẻ tự ẩn phần đó. |
| `ipa_source` | Ghi `"oxford"` khi đã đối chiếu cả hai giọng với Oxford Learner's Dictionaries, `"oxford-bre"` khi mới đối chiếu giọng Anh, `"cmu"` khi mới so giọng Mỹ với từ điển phát âm CMU. Bỏ trống thì thẻ ghi "IPA chưa kiểm chứng". |
| `emoji`, `image` | `image` là địa chỉ ảnh `https://…` và được ưu tiên; ảnh lỗi thì thẻ dùng `emoji`. Emoji có trong `illustrations.ts` hiện bản 3D, còn lại hiện emoji thường. |
| `id` | Chỉ cần khi sửa chính tả `word` mà muốn giữ tiến độ cũ: ghi id cũ, ví dụ `"verbs:alleviate"`. |

- **Nội dung hiện có:** 378 mục (84 động từ, 103 danh từ, 67 tính từ, 31 phó từ, 26 từ nối, 41 cụm động từ, 26 giới từ cố định). Trình độ B2 do người soạn đánh giá, chưa đối chiếu danh sách CEFR chính thức.
- **Màu từng nhóm:** trường `tone` trong `GROUP_CONFIG` (`src/lib/flashcards/types.ts`), bảng màu ở `[data-tone]` trong `src/app/globals.css`.
- **Nhịp ôn** (`src/lib/flashcards/srs.ts`, tính bằng SM-2 trong `src/lib/srs/sm2.ts`): lật thẻ rồi mới chấm được. "Quên" xếp thẻ vào cuối phiên và hẹn lại trong ngày; "Khó", "Nhớ", "Dễ" giãn ngày ôn theo mức nhớ, số ngày ghi ngay trên nút. Thẻ chưa đến hạn mà chấm nhớ thì giữ nguyên lịch. Thẻ lưu từ trước 31/12/2026 tiếp tục từ mốc cũ (1, 3, 7, 14, 30 ngày).
- **Phím tắt khi học:** Space lật, 1–4 chấm, ← → đổi thẻ, A nghe, Esc thoát.
- **Từ mới mỗi ngày** tính chung cho thẻ B2 và từ của bài Lộ trình. Từ có ở cả hai nơi với cùng nghĩa (`B2_LESSON_OVERLAP` trong `src/content/links.ts`) chỉ ôn một thẻ.
- **Lưu tiến độ:** bản demo lưu ở trường `flashcards` trong khóa `ert-demo-v1` (xuất/nhập JSON có kèm); bản đầy đủ hiện lưu trong trình duyệt ở khóa `ert-flashcards-v1`, chưa đồng bộ Supabase.
- Ảnh 3D: Microsoft Fluent Emoji (giấy phép MIT).

### Phân hệ Phát âm A1–C1 (trang `/pronunciation`)

- **Tài liệu:** `docs/pronunciation/README.md` (ma trận chương trình, schema, dữ liệu mẫu, đặc tả giao diện). Các bảng trong đó, `schema.json` và `seed.json` sinh bằng `npm run pron:docs`, không sửa tay.
- **Nội dung** ở `src/content/pronunciation/`: `topics.ts` (danh mục 5 tầng), `sounds.ts` (41 âm giọng Mỹ), `lessons-*.ts` (bài học), `packs/` (gói chuyên ngành). Chủ điểm chưa có bài tự hiện nhãn "Sắp có".
- **Thêm bài:** thêm một mục có `id` trùng với `topics.ts` rồi chạy `npm test`. **Thêm gói chuyên ngành:** tạo file trong `packs/` và đăng ký ở `pronPacks` trong `index.ts`.
- **Đối chiếu IPA:** `npm run ipa:check -- <đường dẫn cmudict.dict>` so từng từ của `ipa_ga`, và IPA trong các bài âm của Lộ trình, với từ điển CMU. Dạng tự nhiên `[ ]` và ghi chú RP không nằm trong phép so này.
- **Lưu tiến độ:** bản demo lưu ở trường `pronunciation` trong khóa `ert-demo-v1`; bản đầy đủ lưu trong trình duyệt ở khóa `ert-pronunciation-v1`, chưa đồng bộ Supabase. Bản ghi âm chỉ nằm trong bộ nhớ của trang.

## 6. Giới hạn hiện tại của MVP

- Chấm phát âm dựa trên văn bản STT của trình duyệt (Chrome/Edge), không phân tích âm vị từ audio; được trình bày là "gợi ý".
- Điểm viết/nói gửi từ client lên `/api/progress` được tin và kẹp 0–1 (phù hợp app tự học; nếu cần chống gian lận, ký điểm ở server).
- Rate limit dùng truy vấn đếm `session_logs`; lưu lượng lớn nên chuyển sang Redis/Upstash.

Triển khai bản đầy đủ: xem `DEPLOY.md`.

## 7. Bản demo tĩnh (GitHub Pages)

`demo/` là bản chạy hoàn toàn trong trình duyệt, dùng lại các engine trong `src/lib` và các component trong `src/components`. Mọi lệnh gọi `fetch("/api/...")` được `demo/lib/local-api.ts` trả lời ngay trong trình duyệt: tutor chấm theo quy tắc (`src/lib/ai/mock.ts`), tiến độ, thẻ SRS và sổ lỗi lưu trong `localStorage`. Bản demo không có AI thật, không đăng nhập, không có server.

```bash
npm run demo:dev                                         # chạy thử local
DEMO_BASE_PATH=/english-roadmap-tutor npm run demo:build # xuất ra demo/out
```

Mỗi lần push lên `main`, workflow `.github/workflows/pages.yml` sẽ chạy test, build và deploy lên GitHub Pages.

## Bản một file (mở không cần máy chủ)

`npm run demo:single` tạo `demo/out-single/index.html`: toàn bộ bản demo trong một file, bấm đúp là mở. Mã nằm ở `demo/single/` (định tuyến bằng `#/...`) và `scripts/build-single-file.mjs`. Tiến độ lưu riêng với bản trên GitHub Pages; dùng Xuất/Nhập tiến độ ở trang chủ để chuyển.
