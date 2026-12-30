# Jlivin — Cloudflare Workers + Supabase

Xem [README-CLOUDFLARE.md](README-CLOUDFLARE.md) để triển khai và kiểm thử Cloudflare. Thông tin bên dưới là lịch sử bản Next.js/Vercel trước đây, không phải trạng thái triển khai Cloudflare.

# Jlivin — Vercel Preview + Supabase OTP

**Cập nhật danh mục 29/12/2026:** 2 căn hộ Jlivin My Khe Beach (DN7), 2 hạng phòng Jlivin An Thuong (DN1), gỡ DN3/DN8 khỏi danh mục Đà Nẵng, chuẩn hóa chữ Jlivin, ảnh minh họa Jwork / Coming soon. Hội An và TP.HCM giữ nguyên. Phiên bản mã nguồn này chưa được triển khai lại lên Vercel Preview; URL preview bên dưới là bản OTP trước đó.

Bản Next.js độc lập đã triển khai thử nghiệm trên Vercel Preview. Giữ logo jlivin, nhãn Jlivin · Jwork · Jexperience, giao diện và danh mục hiện có, 6 ngôn ngữ, GetYourGuide, WhatsApp và Admin. Website ChatGPT Sites vẫn chạy riêng, không đổi DNS.

## 1. Supabase Free đã được chuẩn bị

- Project: **jlivin**, khu vực Singapore, trạng thái ACTIVE_HEALTHY; chi phí tạo project 0 USD/tháng.
- Dashboard: https://supabase.com/dashboard/project/dvblfoojtpgrjnzzloze
- Schema trong `supabase/001_jlivin.sql` đã được áp dụng vào dự án trên và kiểm tra RLS, quyền đọc/ghi và quyền RPC. KHÔNG chạy lại migration trên project này; file SQL dành cho project mới nếu cần.
- Kiểm thử cấp mã/xử lý trùng email và từ chối tài khoản chưa xác minh đã đạt; mã thử nghiệm được rollback. Bản sao dữ liệu thật đã được nhập và đối chiếu: 19 dịch vụ (11 phòng/căn hộ, 1 Jwork và 7 tour), 2 mã thành viên khớp email/mã/trạng thái/thời điểm; chưa có tài khoản Supabase thật được liên kết. 40 ảnh tĩnh đã đủ trong mã nguồn, 12 URL ảnh ngoài được giữ nguyên, không có ảnh R2 tải lên trong danh mục nguồn. Website cũ vẫn chạy và là nguồn chính cho đến lúc chuyển.
- Cấu hình URL và publishable key của project có sẵn trong `.env.example`. Secret key server chưa được điền. API Auth thực phản hồi 200, email/password đã bật, xác minh email bắt buộc, Google chưa bật; truy vấn dữ liệu mã thành viên từ khóa công khai đã bị từ chối HTTP 401. npm run typecheck và npm run build đã thành công với cấu hình URL và publishable key thực. Không đưa key bí mật vào ZIP, chat hoặc code.
- SMTP và callback đã được cấu hình; Preview OTP đã triển khai. Cần hoàn thiện Google OAuth, secret key server, admin và kiểm thử end-to-end trước khi chuyển website live.

### Cấu hình xác thực cần hoàn thiện

- Cấu hình Authentication > Providers > Email: bật email/password, xác thực email; không tắt xác thực để né bước gửi thư. Cấu hình SMTP riêng để khách thực nhận email (dịch vụ gửi mail có thể phát sinh chi phí); SMTP mặc định chỉ gửi tới thành viên tổ chức và không cho tùy chỉnh email template trên project Free mới. Tham khảo https://supabase.com/docs/guides/auth/auth-smtp.
- Bật Google trong Authentication > Providers. Tạo OAuth web client trong Google Cloud Console (https://console.cloud.google.com/apis/credentials) cho thương hiệu Jlivin, loại Web application, audience External, quyền email/profile/openid; Authorized redirect URI: `https://dvblfoojtpgrjnzzloze.supabase.co/auth/v1/callback`. Điền OAuth Client ID và Secret trực tiếp tại dashboard Supabase. Không gửi bí mật qua chat. Trong phiên chuẩn bị, Google Cloud Console chưa truy cập được, chưa tạo OAuth client.
- **SMTP:** Resend, miền gửi riêng `auth.jlivin.com`, email `no-reply@auth.jlivin.com`. Miền đã xác minh; các email gửi thử trước đó đã được xác nhận nhận trong Gmail. SMTP sử dụng host `smtp.resend.com`, port 465 và username `resend`. API key chỉ lưu ở cấu hình SMTP Supabase, không nằm trong mã nguồn.
- **Mẫu OTP:** Authentication > Emails: Confirm signup, Magic link/sign-in code, Reset password đều sử dụng `{{ .Token }}`, không dùng liên kết magic link làm cơ chế xác thực chính. Giao diện `/auth` hỗ trợ đăng ký, xác minh mã 6 chữ số, đăng nhập bằng OTP hoặc mật khẩu và khôi phục mật khẩu; giới hạn gửi lại 60 giây ở giao diện. Việc xác thực và rate limit thực tế do Supabase xử lý.
- **Vercel Preview đã triển khai:** https://jlivin-a9ib3m6yl-quangtran201083-1869.vercel.app/auth (trạng thái READY, HTTP 200, trang đăng nhập tải đúng; yêu cầu gửi OTP từ UI đã nhận được email xác nhận mới trong Gmail). Preview vẫn được Deployment Protection bảo vệ.
- **Authentication > URL Configuration:** Site URL là `https://jlivin-a9ib3m6yl-quangtran201083-1869.vercel.app`; 5 URL chính xác cho `/auth/callback`, callback với next tới trang thành viên và reset, `/auth/confirm`, `/auth/reset` đã lưu trên dashboard. Cập nhật URL cho mỗi deployment mới hoặc domain chính thức.
- Chưa xác nhận tất cả các bước xác minh mã, đăng ký mới, đăng nhập sau reset và Google OAuth. Không thay đổi domain/DNS hoặc deployment production.

## 2. Biến môi trường

Copy `.env.example` thành `.env.local`. URL và publishable key đã điền. Nhập Supabase secret key, danh sách email quản trị cụ thể và mật khẩu quản trị mới mạnh. Key bí mật, mật khẩu chỉ đặt trong môi trường server Vercel; không commit. `ADMIN_EMAILS` là danh sách cách nhau dấu phẩy. Không dùng mật khẩu Gmail của khách.

```sh
npm ci
npm run typecheck
npm run dev
npm run build
```

## 3. Dữ liệu và đồng bộ cuối trước khi chuyển

Bản sao 19 dịch vụ và 2 mã đã nằm trong Supabase. KHÔNG chạy lại lệnh nhập ban đầu vào project hiện tại: hàm import chỉ chấp nhận database trống để tránh ghi đè. Khi chuyển chính thức, đối chiếu lại dữ liệu nguồn và đích; nhập bổ sung bản ghi mới, xử lý xung đột, giữ nguyên mã đã liên kết hoặc đã cấp trên Supabase. Không xóa dữ liệu hiện tại để chạy lại import.

1. Cập nhật xong các chỉnh sửa trên website cũ. Đăng nhập Admin Studio (website cũ), **Cài đặt website → Tải dữ liệu chuyển nền tảng (JSON)**. Giữ tệp xuất riêng tư; nó chứa email và mã thành viên, không chứa mật khẩu. Không đưa vào Git, ZIP hay thư mục public.
2. Khi chuẩn bị chuyển chính thức, tạm ngừng chỉnh nội dung/cấp mã mới trong một cửa sổ chuyển đổi đã thống nhất để không mất thay đổi.
3. Với project hiện tại, đối chiếu bản xuất cuối với dữ liệu hiện hữu và thực hiện đồng bộ có kiểm tra xung đột; sao chép mọi ảnh R2 phát sinh qua Storage trước khi cập nhật catalog. Nếu cần phục hồi sang project mới hoàn toàn trống, mới chạy `node --env-file=.env.local scripts/import-legacy.mjs /path/to/jlivin-migration-private.json`. Script kiểm tra trùng email/mã, sao chép ảnh R2 đã tải lên sang Supabase Storage, sau đó nhập nội dung và mã thành viên trong một transaction; không ghi đè.
4. Khách cũ tạo tài khoản với email đã xác minh trùng email trong bản sao lưu; mã cũ và trạng thái hoạt động được giữ nguyên. Không di chuyển mật khẩu hay phiên đăng nhập ChatGPT (khách cần đăng nhập lại). Mã cấp trước của Admin cũng được gắn theo email đã xác minh.

## 4. Kiểm thử Preview và chuyển production khi được chủ sở hữu phê duyệt

- Vercel Hobby chỉ dành cho phi thương mại, không dùng làm website kinh doanh. Đã triển khai Preview phi thương mại theo yêu cầu; vẫn giữ website cũ chạy, chưa gắn domain hay nâng cấp Vercel.
- Khi sử dụng gói phù hợp cho kinh doanh, import repository Next.js này vào Vercel, thêm các biến môi trường ở trên (Production/Preview thích hợp), triển khai preview rồi kiểm tra kỹ:
  - đăng ký email, xác thực, quên mật khẩu và Google login;
  - mã tạo tự động, mã tạo trước, vô hiệu hóa, đúng người và liên kết mã cũ;
  - admin allowlist, bảo vệ API, upload ảnh (4 MB/ảnh qua Vercel), lưu và đọc nội dung;
  - 6 ngôn ngữ, hiển thị phòng/tour, nút WhatsApp và liên kết GetYourGuide.
- Chỉ chuyển domain thực tế và khách hàng sau khi test end-to-end và xuất/import dữ liệu mới nhất. Giữ website cũ làm phương án khôi phục cho tới khi xác nhận đã chuyển đổi thành công.

## 5. Giới hạn bản chuẩn bị

Không có thanh toán hoặc tồn phòng thời gian thực; đây vẫn là website đặt yêu cầu trực tiếp. SMTP thật đã cấu hình, Gmail đã nhận email OTP thử; Google OAuth chưa cấu hình, secret key và admin credentials không kèm ZIP. URL và publishable key của project đã có. Preview dùng URL và publishable key; xác thực OTP gửi được từ UI, chưa xác minh toàn bộ luồng. Nếu mất cấu hình, trang công khai dùng catalog ban đầu và hiển thị thông báo. Đã sao chép và đối chiếu danh mục và mã thành viên nguồn; chưa di chuyển tài khoản xác thực, chưa kết nối server bằng secret key, chưa hoàn tất kiểm tra end-to-end đăng nhập, đã có deployment Vercel Preview. Không chứa email/mã thành viên thật hoặc bí mật trong ZIP.
