# Jlivin — Full source code
Ngày đóng gói: 30/12/2026

Có hai bản mã nguồn hoàn chỉnh, giữ riêng để không nhầm hệ thống đăng nhập:

- `01-current-website/`: mã nguồn bản website đang chạy (Site version 13, commit a4880a9e013dcbbab3e1728cfcf4873ee534b642). Sử dụng hệ thống ChatGPT Sites, Cloudflare Workers, D1 và R2. Trang quản trị: /admin.
- `02-cloudflare-supabase/`: bản chuyển đổi để triển khai vào tài khoản Cloudflare của anh, kết nối Supabase Auth/DB/Storage. Đọc README-CLOUDFLARE.md, .env.example và .dev.vars.example để cài đặt và deploy. Chưa triển khai Worker production riêng và chưa gắn jlivin.com.

Cả hai bản đã cập nhật catalog revision 8, gồm bốn tên căn hộ:
- One-bedroom Apartment with City View
- One-bedroom Apartment with Pool View
- One-bedroom Apartment with Balcony
- One-bedroom Apartment with Window

## Chạy bằng Docker (cổng 4567)

Dùng cho bản `02-cloudflare-supabase/` (bản `01` cần D1/R2 của Cloudflare nên không chạy trong container này).

```sh
cd 02-cloudflare-supabase
cp .env.example .env   # rồi điền SUPABASE_SECRET_KEY, ADMIN_EMAILS, ADMIN_ACCESS_KEY
docker compose up -d --build
```

- Cập nhật trên máy Windows: chạy `02-cloudflare-supabase\update.bat` (kéo code mới rồi build và chạy lại container).
- Mở `http://<ip-máy-chủ>:4567`. File `.env` không được commit.
- Đổi biến `NEXT_PUBLIC_*` thì phải build lại; đổi các biến còn lại chỉ cần `docker compose up -d`.
- Đăng nhập trang quản trị cần HTTPS (cookie `Secure`): đặt reverse proxy (Nginx, Caddy, Cloudflare Tunnel) phía trước, giữ nguyên header `Host` và gửi `X-Forwarded-Proto`.
- Thêm `https://<tên-miền>/auth/callback` vào Redirect URLs của Supabase.

## Nội dung gói

Bao gồm mã frontend/backend, API, quản trị, tài nguyên tĩnh, cấu hình, dependency lockfiles và các migration/script có trong từng bản. Không gồm node_modules, thư mục build, Git history hoặc thông tin đăng nhập/secret runtime. Không bao gồm bản sao dữ liệu người dùng, dữ liệu live D1/Supabase, hay ảnh tải riêng lên R2/Supabase Storage qua Studio; cần backup riêng nếu chuyển những dữ liệu đó.
