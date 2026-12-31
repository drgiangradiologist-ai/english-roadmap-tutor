# Audit và kế hoạch tái cấu trúc (31/12/2026)

Phạm vi: toàn bộ `src/`, `demo/`, `scripts/`, `tests/`, `supabase/`. Audit làm trên commit `00c3a12`, viết xong trước khi sửa code.
Mốc ban đầu: 136 test đạt, typecheck và lint sạch, không lỗi console hay hydration, không trang nào tràn ngang ở 360 px và 1280 px. Lỗi còn lại nằm ở hành vi lúc chạy.

## 1. Lỗi kỹ thuật

Cột "Bằng chứng": **chạy** = tái hiện bằng Playwright trên bản build gốc; **đọc** = thấy khi đọc code.

| # | Mức | Lỗi | Bằng chứng | Nơi |
|---|---|---|---|---|
| 1 | Nghiêm trọng | JSON trong `localStorage` bị hỏng thì app coi như người mới, lần lưu kế tiếp **ghi đè toàn bộ tiến độ** | chạy: 1 thẻ còn 0 thẻ, không có bản giữ lại | `demo/lib/store.ts` `load()` |
| 2 | Nghiêm trọng | Một thẻ flashcard sai định dạng làm **mất tiến độ của mọi thẻ** (phát âm cũng vậy) | chạy: 3 bản ghi còn 0 | `store.ts`, `*/storage.ts` |
| 3 | Cao | Ôn hơn 20 thẻ: bấm "Tải lại" không nạp thẻ tiếp theo | chạy: còn 10 thẻ đến hạn, màn hình vẫn báo xong | `review-deck.tsx` |
| 4 | Cao | Trình duyệt hết chỗ lưu thì nút chấm bị khoá mãi | chạy | `review-deck.tsx`, `LessonMaterial.tsx` |
| 5 | Cao | Lỗi mạng hoặc lỗi máy chủ khi chấm thẻ vẫn chuyển sang thẻ sau, không báo | đọc | `review-deck.tsx` |
| 6 | Cao | Rời trang khi đang nói: **micro vẫn bật** | chạy: có `start`, không có `stop`/`abort` | `useSpeechRecognition.ts` |
| 7 | Vừa | Nút 🔊 không nhận giọng Mỹ trên Android (`en_US`) | chạy: `NO VOICE` | `AudioButton.tsx` |
| 8 | Vừa | Âm thanh từ nút 🔊 đọc tiếp sau khi rời trang | chạy: không có `cancel` | `AudioButton.tsx` |
| 9 | Vừa | Điện thoại nhỏ: hai nút chấm che 185 px mặt sau của thẻ | chạy ở 360×640 | `StudySession.tsx` |
| 10 | Vừa | Bộ lọc và từ khoá mất sau khi mở một bài rồi quay lại | chạy | `GrammarHub.tsx`, `DeckDashboard.tsx` |
| 11 | Thấp | Trang trắng trong lúc đọc dữ liệu; không có error boundary hay trang 404 riêng | đọc | `demo/app/*` |

Hiệu ứng lật 3D: nút trên mặt sau bấm trúng đích, mặt ẩn đã `inert`. Lỗi duy nhất tìm thấy là lỗi 9.

## 2. Trùng lặp

**Code**

| Cụm | Bản trùng | Hướng gộp |
|---|---|---|
| Phiên lật thẻ | `StudySession`, `PronDeck`, `ReviewDeck` | một `StudySession` cho mọi loại thẻ |
| Lịch ôn | SM-2 và thang 1-3-7-14-30 | một thuật toán `srs/sm2.ts` |
| Đọc văn bản | `AudioButton` và `useSpeech` | `useSpeech` và `speakText` dùng chung bộ chọn giọng |
| Lưu tiến độ | `useFlashcards` và `usePronunciation`; hai `browserStore` | `useStoredState`, `localStore` |
| Trang demo và trang bản đầy đủ | Lộ trình, Sổ lỗi, bài đang mở | component dùng chung |
| Mảnh giao diện | thanh tiến độ (4 chỗ), thẻ chủ điểm, nhãn trạng thái, nút chọn đáp án | `components/ui.tsx` |
| Hằng số | ngưỡng 70% khai báo ở 3 nơi, kiểu `Accent` ở 2 nơi | một nguồn |
| Tệp thừa | 5 SVG mẫu của Next trong `public/` | xoá |

**Dữ liệu**: không có ID trùng, không có câu ví dụ trùng.

| Loại | Chi tiết |
|---|---|
| Từ có ở cả thẻ B2 và bài Lộ trình, cùng nghĩa (8) | eventually, end up, give up, significant, flexible, implication, exclude, limitation: bị xếp **hai lịch ôn riêng** |
| Cùng chữ, khác nghĩa (2) | measure, abstract: giữ cả hai |
| Hai từ loại (2) | decline, estimate: giữ cả hai |
| Nghĩa tiếng Việt giống hệt (6 cụm) | conduct/carry out · convince/persuade/convincing · tendency/trend · evident/obvious · completely/entirely · particularly/in particular |

**Nội dung thiếu**: 378/378 thẻ B2 không có bản dịch câu ví dụ, không có ghi chú phân biệt, không có chủ đề.

## 3. Điểm nghẽn sư phạm và UX

| Vấn đề | Hệ quả |
|---|---|
| Ba hàng đợi ôn riêng (Ôn tập, Từ vựng, Phát âm) | không biết hôm nay cần làm gì |
| Chấm "Đã thuộc" được khi chưa lật thẻ | không có Active Recall |
| Chỉ hai mức nhớ | lịch ôn không phân biệt thẻ khó và dễ |
| Mở một bài là mọi từ của bài đến hạn ngay (gói Y khoa: 139 từ) | dồn thẻ, dễ bỏ cuộc |
| Ngữ pháp "Đã nắm" không bao giờ được nhắc lại | quên |
| Ngữ pháp, từ vựng, phát âm không nối với nhau | học rời rạc, không có bài tổng hợp |
| Bảy mục trên thanh dưới, chữ 10 px | khó đọc, khó bấm |

## 4. Kiến trúc và luồng mới

```
Hôm nay ─► Ôn thẻ (mọi nguồn) ─► Ngữ pháp ─► Phát âm ─► Bài Lộ trình ─► Luyện tổng hợp
              RETRIEVE            NOTICE + UNDERSTAND                      PRODUCE

Bài ngữ pháp ◄── câu ví dụ có cấu trúc đó ──► Thẻ từ ──► tra nhanh quy tắc
      ▲                                          │
      └────────── Luyện tập (điền từ, sửa lỗi câu, nhận diện cấu trúc, nghe) ◄┘
Câu sai ─► Sổ lỗi + thẻ ôn ─► Hôm nay
```

```
src/
  content/     links.ts (mục đích giao tiếp, nhóm phát âm, bài ↔ chủ điểm) · integrity.ts
  lib/         storage.ts · srs/{sm2,queue}.ts · today/{plan,overview}.ts · practice/questions.ts · search.ts
  components/  ui.tsx · study/ (phiên học, thẻ 3D) · today/ · review/ · practice/ · search/ · roadmap/
```

Thanh chính còn 6 mục: Hôm nay, Lộ trình, Ngữ pháp, Từ vựng, Phát âm, Luyện tập. Mọi địa chỉ cũ vẫn mở được; Luyện nói, Luyện viết, Ôn tập nằm trong nhóm Luyện tập.

## 5. Giữ dữ liệu cũ

- Khoá lưu, tên trường và `version: 2` không đổi. Chỉ **thêm trường không bắt buộc**: thẻ có `interval`, `ease`, `lapses`; bài phát âm có `practiced_on`.
- Thẻ cũ thiếu các trường này được suy ra từ `stage` khi chấm lần sau (1, 3, 7, 14, 30 ngày; hệ số 2,5). Ngày ôn đã hẹn giữ nguyên.
- `last` vẫn chỉ là `again` hoặc `known`, nên một tab cũ còn mở vẫn đọc được dữ liệu mới.
- Đọc từng bản ghi một: bản ghi hỏng bị bỏ qua, các bản ghi khác giữ nguyên. Dữ liệu gốc không đọc được chép sang khoá `…-broken` trước khi ghi.
- Tệp sao lưu cũ vẫn nhập được. Bản đầy đủ không cần migration SQL mới.

## 6. Kết quả sau khi sửa

Chạy lại cùng các tình huống trên bản build mới (bản demo, Chromium; điện thoại giả lập từ 320 px, máy tính 1280 px):

| # | Trước | Sau |
|---|---|---|
| 1 | 0 thẻ, mất bản gốc | bản gốc nằm nguyên ở khoá `ert-demo-v1-broken` |
| 2 | 3 bản ghi còn 0 | chỉ bỏ bản ghi hỏng, các bản ghi khác còn nguyên |
| 3 | kẹt sau 20 thẻ | ôn hết 45 thẻ đến hạn, chia thành nhiều lượt |
| 4, 5 | nút bị khoá, hoặc sang thẻ sau mà không báo | báo lỗi, đứng yên ở thẻ đó, chấm lại được |
| 6 | chỉ có `start` | `start` rồi `abort` khi rời trang |
| 7, 8 | `NO VOICE`, đọc tiếp khi đã rời trang | chọn được giọng `en_US`, dừng khi rời trang |
| 9 | nút chấm che 185 px | mọi nút trên hai mặt thẻ bấm trúng ở 320×568, 360×640, 390×844, 1280×900 |
| 10 | bộ lọc mất | giữ nguyên khi quay lại |
| 11 | trang trắng, không có trang lỗi | skeleton, trang lỗi có nút thử lại, trang 404 |

Trùng nghĩa tiếng Việt: `npm run data:audit` còn liệt kê các cụm như `conduct` / `carry out`. Đây là từ đồng nghĩa thật; mỗi thẻ đã có ghi chú phân biệt nên giữ cả hai.

Chưa sửa: bản đầy đủ ghi cảnh báo `unstable value Date.now()` trong log máy chủ. Cảnh báo có sẵn từ bản gốc, phát ra từ thư viện Supabase khi đọc phiên đăng nhập; các trang vẫn mở bình thường.
