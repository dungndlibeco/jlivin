# Jlivin

Website Jlivin (Next.js), dữ liệu và đăng nhập dùng Supabase, chạy bằng Docker ở cổng 4567. Trang quản trị: `/admin`.

## Chạy lần đầu

```sh
git clone https://github.com/dungndlibeco/jlivin.git
cd jlivin
cp .env.example .env   # rồi điền SUPABASE_SECRET_KEY, ADMIN_EMAILS, ADMIN_ACCESS_KEY
docker compose up -d --build
```

- Mở `http://<ip-máy-chủ>:4567`, hoặc trỏ Cloudflare Tunnel về `http://localhost:4567`.
- Để trống 3 khóa trên thì web vẫn chạy với danh mục có sẵn trong code, nhưng không dùng được trang quản trị và mã thành viên.
- Đăng nhập trang quản trị cần HTTPS (Cloudflare Tunnel đã có sẵn).
- Thêm `https://<tên-miền>/auth/callback` vào Redirect URLs của Supabase.
- File `.env` không được commit.

## Cập nhật

- Windows: chạy `update.bat`.
- Linux: `git pull --ff-only && docker compose up -d --build`

Đổi biến `NEXT_PUBLIC_*` thì phải build lại; đổi các biến còn lại chỉ cần `docker compose up -d`.

## Tài liệu khác

- [README-CLOUDFLARE.md](README-CLOUDFLARE.md): cách deploy lên Cloudflare Workers, không cần khi chạy Docker.
- [docs/lich-su-supabase.md](docs/lich-su-supabase.md): ghi chú cấu hình Supabase, email OTP và dữ liệu.
