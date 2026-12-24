# Triển khai bản đầy đủ (gói miễn phí, dùng cá nhân)

Vercel Hobby (miễn phí, chỉ dùng cá nhân, không thương mại) + Supabase Free (500 MB, tự tạm dừng sau 1 tuần không dùng) + Claude API (trả theo lượt dùng).

**Khoá API chỉ đặt trong biến môi trường của Vercel.** Không bao giờ đặt `ANTHROPIC_API_KEY` hay `SUPABASE_SERVICE_ROLE_KEY` vào biến bắt đầu bằng `NEXT_PUBLIC_`, vì những biến đó được gửi xuống trình duyệt. Mã gọi Claude (`src/lib/ai/client.ts`) có `import "server-only"`, nên build sẽ lỗi nếu ai đó import nó vào mã chạy ở trình duyệt.

## 1. Supabase (khoảng 10 phút)
1. Tạo project tại supabase.com (chọn vùng Singapore cho gần Việt Nam).
2. SQL Editor → chạy lần lượt `supabase/migrations/0001_init.sql`, `supabase/migrations/0002_vocab_collocation.sql`, rồi `supabase/seed.sql`.
3. Authentication → URL Configuration: đặt Site URL là địa chỉ Vercel (bước 3), thêm `https://<địa-chỉ>/auth/callback` vào Redirect URLs.
4. Project Settings → API: ghi lại Project URL, anon key, service_role key.

## 2. Anthropic (khoảng 5 phút)
1. Tạo khoá tại console.anthropic.com → API Keys.
2. Billing → đặt hạn mức chi hằng tháng (ví dụ 5 USD) để không bao giờ bị tính quá.

## 3. Vercel (khoảng 10 phút)
1. Đăng nhập vercel.com bằng GitHub → Add New Project → chọn repo `english-roadmap-tutor` (thư mục gốc, không phải `demo/`).
2. Environment Variables (lấy tên từ `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (được phép công khai, đã có RLS bảo vệ)
   - `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY` (bí mật, chỉ máy chủ)
   - `AI_PROVIDER=anthropic`, `AI_MODEL_MAIN=claude-opus-5-5`, `AI_MODEL_LIGHT=claude-haiku-5-5`
   - Tuỳ chọn tiết kiệm: `AI_MODEL_MAIN=claude-haiku-5-5` (chấm bài viết rẻ hơn khoảng 10 lần, kém tinh tế hơn).
3. Deploy. Mỗi lần push lên `main`, Vercel tự build lại.

## 4. Kiểm tra sau khi chạy
- Đăng nhập bằng email → làm bài xếp lớp → mở một bài → gửi 1 câu cho Tutor.
- Anthropic Console → Usage: thấy lượt gọi. Supabase → Table editor → `session_logs` ghi model, trạng thái, số token.

## Chi phí ước tính (tháng 12/2026, 1 người học)
| Hạng mục | Ước tính |
|---|---|
| Vercel Hobby, Supabase Free | 0 USD |
| Tutor (Haiku 5.5, ~20 lượt/ngày) | ~0,25 USD/tháng |
| Chấm bài viết (Opus 5.5, ~1 bài/ngày) | ~1,2 USD/tháng (Haiku: ~0,1 USD) |

Giới hạn tốc độ mặc định: 10 lượt/phút, 200 lượt/ngày mỗi người (`RATE_LIMIT_*`).
