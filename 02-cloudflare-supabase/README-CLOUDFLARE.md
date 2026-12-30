# Jlivin — Cloudflare Workers + Supabase

Bản chuyển đổi 29/12/2026, giữ nguyên website chính đang hoạt động. Worker thử nghiệm tên `jlivin-supabase-preview`. **Chưa có custom domain trong cấu hình** để tránh thay đổi DNS hoặc làm gián đoạn email.

## 1. Mã nguồn và cấu hình

- Giữ 9 hạng lưu trú đang hiển thị: 4 Đà Nẵng (2 DN7 và 2 DN1), 3 Hội An, 2 TP.HCM; Jwork sắp ra mắt; ảnh chân thực; giữ chức năng tiếng Anh/Việt/Hàn/Pháp/Nga/Trung.
- Cả 3 thẻ Jlivin/Jwork/Jexperience căn đều ảnh và nút.
- Dùng Vinext + Vite + Wrangler chạy trên Cloudflare Workers. Giữ App Router, API, Supabase Auth qua cookie và OTP, trang quản trị, mã thành viên, thư viện ảnh, mã chuyển đổi catalog revision 6 -> 7. Chuyển đổi catalog lúc đọc dữ liệu; không xóa bản ghi Supabase hay khách hiện tại.
- `config/supabase-public.json` chỉ chứa URL và publishable key của project Supabase hiện tại. Không chứa khóa bí mật. Secret server tuyệt đối không thêm vào NEXT_PUBLIC_ hoặc file Git.
- Cấu hình Worker chỉ có tên preview, không có route/domain production.

## 2. Build và kiểm thử bằng Worker runtime

Cài Node.js phù hợp Vite (Node.js >= 22.13) và dùng terminal tại thư mục này:

```sh
npm ci
npm run check:cloudflare
npm run typecheck
npm run build:cloudflare
npx wrangler deploy --config dist/server/wrangler.json --dry-run
npm run preview:cloudflare
```

Để thử dữ liệu thật tại local: sao chép `.dev.vars.example` thành `.dev.vars` trong thư mục dự án, nhập biến qua cơ chế bí mật local; **không commit hoặc gửi file đó**. Nếu dùng config build tại dist/server, đặt bản `.dev.vars` riêng trong dist/server/ sau khi build rồi chạy `npm run preview:cloudflare` (hoặc dùng UI Workers cho secrets). Không đóng gói file đó trong ZIP.

## 3. Triển khai thử nghiệm Cloudflare

Đăng nhập qua luồng OAuth chính thức tại terminal của máy anh:

```sh
npx wrangler login
npx wrangler whoami
npm run deploy:cloudflare
```

Chọn đúng tài khoản đang quản lý zone jlivin.com. Nếu Worker cùng tên đã tồn tại, kiểm tra trước khi deploy, không ghi đè không chủ ý. Không gắn tên miền production ở bước này.

Vào Cloudflare Dashboard → Workers & Pages → jlivin-supabase-preview → Settings → Variables and Secrets, thêm qua loại Secret:
- SUPABASE_SECRET_KEY (khóa secret server tại Supabase Project Settings → API Keys; không phải publishable key), giữ riêng từng môi trường.
- ADMIN_EMAILS (danh sách email admin đã xác thực, phân cách dấu phẩy).
- ADMIN_ACCESS_KEY (khóa quản trị mạnh, riêng biệt, không chia sẻ qua chat).
Không dán khóa bí mật vào README, commit, hoặc tin nhắn.

Khi Cloudflare cấp địa chỉ workers.dev, thêm đúng URL callback của preview vào Supabase Authentication → URL Configuration → Redirect URLs. Giữ Site URL và redirect cũ trong giai đoạn thử nghiệm; không cấu hình wildcard rộng. UI callback gửi tham số next; dùng các URL callback cần thiết, khai báo chính xác URL preview và đường dẫn cho đăng ký/đăng nhập/khôi phục. Có thể kiểm tra URL thực tế trong Network khi thử. Không thay template OTP hiện hành.

## 4. Điều kiện trước khi chuyển jlivin.com

1. Preview chạy HTTPS, trang chủ không cảnh báo dữ liệu fallback. Đối chiếu catalog, ảnh và bản dịch.
2. Dùng tài khoản QA được phép: đăng ký, nhận email 6 số, xác minh, đăng nhập bằng OTP/mật khẩu, tạo mã thành viên, đăng xuất. Kiểm thử mã sai/hết hạn, khôi phục mật khẩu và cập nhật.
3. Kiểm tra admin được phép/không được phép, API bảo mật, upload ảnh qua Supabase Storage. Kiểm tra các trang cá nhân hóa không cache.
4. Chỉ khi đạt: Cloudflare Workers & Pages → Worker → Settings → Domains & Routes → Add → Custom Domain → jlivin.com. Có thể thêm www.jlivin.com và chuyển hướng về apex. Chỉ thay DNS website khi đã kiểm tra không xung đột, giữ nguyên bản ghi auth.jlivin.com, MX, SPF, DKIM, DMARC.
5. Supabase URL Configuration: đặt Site URL về https://jlivin.com và thêm redirect chính thức tương ứng. Giữ preview URL cần thiết cho QA; thử lại email và HTTPS. Không tắt site cũ trước khi kiểm tra xong.

## 5. Trạng thái kiểm thử thực tế

- Vinext compatibility scanner: 100%, 12 mục hỗ trợ; không phát hiện vấn đề.
- TypeScript và build: PASS.
- Wrangler --dry-run: PASS; sinh bundle Worker và asset manifest, không gửi bản deploy.
- Workerd local: GET / và /auth trả 200; ảnh DN1 trả 200; API quản trị chưa đăng nhập trả 401. HTML có DN7, DN1, Jwork; cache-control private/no-store trên trang chính và auth.
- Supabase project đang ACTIVE_HEALTHY; site_content và member_codes đã bật RLS; anon/authenticated không có quyền đọc trực tiếp. Catalog revision 6 trong database được chuẩn hóa lên 7 khi đọc.
- Google OAuth chưa bật ở Supabase; do đó nút Google tạm ẩn tại preview. Chỉ đổi NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true và build lại khi cấu hình provider xong.
- **Chưa đăng nhập Cloudflare, chưa tạo Worker live; chưa cấu hình secret server; chưa kiểm thử email OTP end-to-end từ Cloudflare.** Trang chủ local hiện hiển thị fallback vì chưa cấu hình secret server.
- Không có thay đổi DNS, auth redirect, dữ liệu người dùng, hay gắn domain chính thức.
